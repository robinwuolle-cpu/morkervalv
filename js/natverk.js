/* Mörkervalv · natverk.js — ping-mätare, WebRTC arena/duell/dungeon
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* ===== Ping-mätare i minimapen bredvid tiden (Robin 2026-12-13 00:07/00:16) =====
   Mäter verklig rundtur mot RTDB via room.ping() varannan sekund, glidande
   medel så värdet inte hoppar. Grön <80, gul <150, röd över. "— ms" om
   RTDB inte är ansluten. Värdet ritas av minimap-wrappern nere i minimapen — vid öppen RTC-länk
   visar samma plats RTC-rundturen i stället (v585). */
(function(){
 try{
  const el={textContent:'— ms',style:{color:'#a89c88'}};
  window.__pingVal={text:'— ms',color:'#a89c88'};
  let avg=null,busy=false;
  const tick=async()=>{
   if(busy||document.hidden)return;
   if(!document.body.classList.contains('playing'))return;
   if(typeof room==='undefined'||!room||!room.ping){avg=null;el.textContent='— ms';el.style.color='#a89c88';window.__pingVal={text:el.textContent,color:el.style.color};return}
   busy=true;
   let v=null;try{v=await room.ping()}catch(e){}
   busy=false;
   if(v===null||!isFinite(v)){avg=null;el.textContent='— ms';el.style.color='#a89c88';window.__pingVal={text:el.textContent,color:el.style.color};return}
   avg=avg===null?v:avg*.6+v*.4;
   const ms=Math.round(avg);
   el.textContent=ms+' ms';
   el.style.color=ms<80?'#7ee787':ms<150?'#ffd76a':'#ff8a8a';
   window.__pingVal={text:el.textContent,color:el.style.color};
  };
  setInterval(tick,2000);setTimeout(tick,800);
  window.__pingState=()=>({avg,text:el.textContent,color:el.style.color});
 }catch(e){}
})();

/* ===== Ingen runring (Robin 2026-12-15) + ingen aura vid simning =====
   Runringen under egen figur och andra spelare (v504) är borttagen på
   Robins val. Kvar: vid simning döljs auran (lk.au strippas ur looken)
   och kommer tillbaka på land. */
(function(){
 try{
  const prev=drawHero;
  drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
   const l=lk||{};
   let look=lk;
   if(l.sw&&!l.mo&&l.au){look=Object.assign({},l);delete look.au;}
   return prev.call(this,x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref);
  };
 }catch(e){}
})();

/* ===== Roll/dash synlig för andra spelare (Robin 2026-12-15) =====
   lk.rl fanns i lkFull men LKF uppdaterades aldrig vid rollstart, så
   andra spelare såg nästan aldrig rullen. Uppdatera LKF vid start, under
   rullen (så förloppet syns) och vid slut; presence skickar lk vid
   ändring. Block/parering syntes redan via lk.pb. */
(function(){
 try{
  const prev=roll;
  roll=function(){
   const was=P.roll,r=prev.apply(this,arguments);
   try{
    if(!was&&P.roll){
     LKF=lkFull();
     const m=(P.roll.m||.38)*1000;
     [90,180].forEach(d=>{if(d<m)setTimeout(()=>{try{if(hero)LKF=lkFull()}catch(e){}},d)});
     setTimeout(()=>{try{if(hero)LKF=lkFull()}catch(e){}},m+30);
    }
   }catch(e){}
   return r;
  };
 }catch(e){}
})();

/* ===== WebRTC arena/duell + dungeon/grupp (Robin godkände 2026-12-13, dungeon 2026-12-14) =====
   Accelerationslager ovanpå Firebase, inte ersättning: positioner + combat-events
   går direkt peer-till-peer när datakanalen fungerar, Firebase-presence/events
   fortsätter parallellt som fallback. Misslyckad länk = dagens lagg, aldrig
   försvunna spelare. Arena/duell: 1 länk mot motståndaren. Dungeon: mesh mot
   gruppmedlemmar (max 5, alltså max 4 länkar) i samma dungeon-zon (Valvets djup
   dung1-5 inkl. Mytisk+/Rift samt VD-dungeonerna). Signaling via Firebase-events
   (topic 'rtc', identitet via bryggans by-kontroll), gratis STUN, ingen TURN
   (~20-35 % av mobilspelare får då ingen direktlänk och stannar på Firebase).
   Invasion (Robin 2026-12-15): inne i röda cirkeln mesh mot andra spelare
   i cirkeln (närmaste, max 8 länkar totalt), lämnar man cirkeln kopplas
   länkarna ner. Samma positioner/combat som dungeon.
   Öppen värld (Robin 2026-12-23, v669): mesh mot närmaste spelarna i
   samma zon (max 8 totalt, 1600 px in / 1900 px ut-hysteres, party i
   samma zon prioriteras oavsett avstånd). Positioner avståndsstyrt
   16/33/50 ms, stilla hjärtslag 250 ms. Firebase kvar som fallback.
   Combat-events på reliable-kanalen: PvP-träffar (arena/duell), heal/spx
   (sköld/HoT) riktade till en länkad gruppmedlem, samt mob-events (skada/kill/
   hån) som kopia till länkarna med dedupe mot Firebase-kopian (_rs i onMob).
   Mottagarkontrollerna är exakt desamma som Firebase-vägen (onPvp/onHeal/onSpx/
   onMob med healSenderOk m.fl.) — datakanalen är ingen genväg runt dem.
   Stäng av med ?nortc=1. Mätning: ms-värdet i minimapen (v585, samma
   plats/stil som Firebase-pingen) + localStorage. */
(function(){
 try{
  if(typeof RTCPeerConnection==='undefined')return;
  if(/[?&]nortc=1/.test(location.search))return;
  const STUN=[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun.l.google.com:19302'}];
  const links=new Map(),pendingOffers=new Map();
  let attached=false,mobSeq=0;
  const stats=(()=>{try{return JSON.parse(localStorage.getItem('mv_rtc_stats')||'{}')}catch(e){return{}}})();
  const saveStats=()=>{try{localStorage.setItem('mv_rtc_stats',JSON.stringify(stats))}catch(e){}};
  const bump=k=>{stats[k]=(stats[k]||0)+1;saveStats()};
  const open=L=>!!(L&&L.posCh&&L.posCh.readyState==='open');
  const evOpen=L=>!!(L&&L.evCh&&L.evCh.readyState==='open');
  /* v585 · ingen separat indikator: RTC-rundturen (värsta öppna länken)
     publiceras till minimapens ms-plats, samma utseende som pingen.
     Utan färsk pong (6 s) faller minimapen tillbaka på Firebase-pingen. */
  window.__rtcVal=null;
  function ind(){
   /* median av öppna länkar = typisk direktlänk (värsta länken av 8
      blåste upp siffran trots att närmaste spelarna var snabba) */
   const rs=[];
   for(const L of links.values())if(open(L)&&L.rtt!=null&&Date.now()-(L.rttAt||0)<6000)rs.push(L.rtt);
   const n=rs.length;
   if(!n){window.__rtcVal=null;return}
   rs.sort((a,b)=>a-b);const rtt=rs[(n-1)>>1];
   const ms=Math.round(rtt);
   window.__rtcVal={ms,color:ms<80?'#7ee787':ms<150?'#ffd76a':'#ff8a8a',at:Date.now(),n,total:links.size};
  }
  const emit=(L,d)=>{try{if(typeof room!=='undefined'&&room)room.emit('rtc',Object.assign({to:L.opp,sid:L.sid},d)).catch(()=>{})}catch(e){}};
  function cleanup(L){
   if(L.pc){try{L.pc.close()}catch(e){}}
   L.pc=null;L.posCh=null;L.evCh=null;L.sid=null;L.rtt=null;L.rttAt=0;L.pendingIce=[];L.remoteSet=false;L.seenSeq=new Set();
  }
  function wire(L,ch,kind){
   ch.onmessage=e=>{
    let d;try{d=JSON.parse(e.data)}catch(err){return}
    if(!d||links.get(L.opp)!==L)return;
    if(kind==='pos'){
     /* samma kontroller som onPeers: känd peer, samma zon, giltig position */
     const q=(typeof peers!=='undefined')&&peers.get(L.opp);
     const pvOk=typeof PV!=='undefined'&&PV.on&&q&&q._pres&&q._pres.pv&&q._pres.pv.i===PV.inst;
     const duOk=typeof DU!=='undefined'&&DU.on&&q&&q._pres&&q._pres.du&&q._pres.du.mid===DU.mid;
     if(!q||typeof Z==='undefined'||!Z||(q.z!==Z.z&&!pvOk&&!duOk))return;
     if(!Number.isFinite(d.x)||!Number.isFinite(d.y))return;
     const cx=Math.max(-2000,Math.min(14000,d.x)),cy=Math.max(-2000,Math.min(14000,d.y));
     q.tx=cx;q.ty=cy;
     if(Number.isFinite(d.f))q.f=d.f;
     if(Number.isFinite(d.hp))q.hp=Math.max(0,Math.min(1,d.hp));
     if(Number.isFinite(d.sw)&&d.sw!==q.lsw){q.lsw=d.sw;q.swing=.25}
     q.dead=!!d.d;q.seenAt=performance.now();
     if(typeof peerSample==='function')peerSample(q,{x:cx,y:cy,ts:Number.isFinite(d.ts)?d.ts:undefined});
    }else{
     if(d.k==='ping'){if(evOpen(L))try{L.evCh.send(JSON.stringify({k:'pong',t:d.t}))}catch(e){}return}
     if(d.k==='pong'){const v=Date.now()-d.t;if(v>=0&&v<10000){L.rtt=L.rtt==null?v:L.rtt*.6+v*.4;L.rttAt=Date.now()}ind();return}
     if(typeof d.seq==='number'){if(L.seenSeq.has(d.seq))return;L.seenSeq.add(d.seq);if(L.seenSeq.size>300)L.seenSeq=new Set([...L.seenSeq].slice(-150))}
     if(d.k==='pvp'){
      /* samma mottagarkontroller som Firebase-vägen: onPvp gör alla grindar */
      if(typeof onPvp==='function')onPvp({data:{to:(typeof myLab!=='undefined'?myLab:'me'),d:d.d,shieldReply:d.shieldReply===true,ax:d.ax,ay:d.ay},peer:L.opp,sameTab:false});
     }else if(d.k==='ev'&&d.data&&typeof d.data==='object'){
      /* identiteten är bunden via signaleringen (bryggans by-kontroll mot
         peer-noden); by sätts från peer-noden så healSenderOk:s kontroll
         körs exakt som på Firebase-vägen */
      const q=(typeof peers!=='undefined')&&peers.get(L.opp);
      const m={data:d.data,peer:L.opp,sameTab:false,by:q?q.by:undefined};
      if(d.topic==='heal'&&typeof onHeal==='function')onHeal(m);
      else if(d.topic==='spx'&&typeof onSpx==='function')onSpx(m);
      else if(d.topic==='mob'&&typeof onMob==='function')onMob(m);
      else if(d.topic==='duel'&&typeof DU!=='undefined'&&DU.onEvent)DU.onEvent(m);
     }
    }
   };
   ch.onopen=()=>{ind();if(kind==='pos')bump('ok')};
   ch.onclose=()=>ind();
  }
  async function makeOffer(L,restart){
   if(!L.pc||!L.initiator||links.get(L.opp)!==L)return;
   L.lastOffer=Date.now();
   try{
    const offer=await L.pc.createOffer(restart?{iceRestart:true}:undefined);
    await L.pc.setLocalDescription(offer);
    emit(L,{k:'offer',sdp:L.pc.localDescription});
   }catch(e){}
  }
  function start(peerId,ctx){
   const old=links.get(peerId);if(old)cleanup(old);
   const L={opp:peerId,ctx,pc:null,posCh:null,evCh:null,sid:Math.random().toString(36).slice(2,10),
    initiator:String(typeof myLab!=='undefined'?myLab:'')<String(peerId),
    rtt:null,lastTry:Date.now(),lastOffer:0,pendingIce:[],remoteSet:false,seq:0,seenSeq:new Set()};
   links.set(peerId,L);
   bump('try');
   L.pc=new RTCPeerConnection({iceServers:STUN,iceCandidatePoolSize:4,bundlePolicy:'max-bundle'}); /* pool = snabbare länkuppbyggnad */
   /* kanaler före offer (iOS-krav) — bara initiatorn skapar, svararen får dem */
   if(L.initiator){
    L.posCh=L.pc.createDataChannel('pos',{ordered:false,maxRetransmits:0});
    L.evCh=L.pc.createDataChannel('ev',{ordered:true});
    wire(L,L.posCh,'pos');wire(L,L.evCh,'ev');
   }
   L.pc.ondatachannel=e=>{if(e.channel.label==='pos'){L.posCh=e.channel;wire(L,L.posCh,'pos')}else if(e.channel.label==='ev'){L.evCh=e.channel;wire(L,L.evCh,'ev')}ind()};
   L.pc.onicecandidate=e=>{if(e.candidate)emit(L,{k:'ice',cand:e.candidate})};
   L.pc.oniceconnectionstatechange=()=>{
    if(!L.pc||links.get(L.opp)!==L)return;
    const st=L.pc.iceConnectionState;
    if(st==='failed'){bump('fail');if(L.initiator)makeOffer(L,true)}
    else if(st==='disconnected'){setTimeout(()=>{if(L.pc&&L.pc.iceConnectionState==='disconnected'&&L.initiator)makeOffer(L,true)},3000)}
    ind();
   };
   if(L.initiator)makeOffer(L,false);
   else if(pendingOffers.has(peerId)){const m=pendingOffers.get(peerId);pendingOffers.delete(peerId);onSignal(m)}
   ind();
  }
  async function onSignal(m){
   const d=m.data||{};
   if(m.sameTab||d.to!==(typeof myLab!=='undefined'?myLab:null))return;
   const L=links.get(m.peer);
   if(!L||!L.pc){if(d.k==='offer')pendingOffers.set(m.peer,m);return}
   try{
    if(d.k==='offer'&&!L.initiator){
     L.sid=d.sid||L.sid;
     await L.pc.setRemoteDescription(d.sdp);L.remoteSet=true;
     for(const c of L.pendingIce)try{await L.pc.addIceCandidate(c)}catch(e){}
     L.pendingIce=[];
     const ans=await L.pc.createAnswer();
     await L.pc.setLocalDescription(ans);
     emit(L,{k:'answer',sdp:L.pc.localDescription});
    }else if(d.k==='answer'&&L.initiator){
     await L.pc.setRemoteDescription(d.sdp);L.remoteSet=true;
     for(const c of L.pendingIce)try{await L.pc.addIceCandidate(c)}catch(e){}
     L.pendingIce=[];
    }else if(d.k==='ice'&&d.cand){
     if(L.remoteSet)try{await L.pc.addIceCandidate(d.cand)}catch(e){}
     else L.pendingIce.push(d.cand);
    }
   }catch(e){}
  }
  /* PvP-träffar via reliable-kanalen när den är öppen, annars Firebase som förut */
  if(typeof pvpHit==='function'){
   const _pvpHit=pvpHit;
   pvpHit=function(q,d){
    const L=q&&links.get(q.id);
    if(L&&evOpen(L)){
     try{
      if(typeof notePvpHit==='function')notePvpHit(q.id);
      const shielded=!!(q.lk?.ds||(q.lk?.combatFx&&(typeof combatFx!=='undefined'&&(combatFx.immune|combatFx.absorb))));
      L.evCh.send(JSON.stringify({k:'pvp',d:Math.round(d),shieldReply:shielded,ax:Math.round(P.x),ay:Math.round(P.y),seq:++L.seq}));
      return;
     }catch(e){}
    }
    return _pvpHit.apply(this,arguments);
   };
  }
  /* combat-events via reliable-kanalen. Anropas innerst i bryggans emit, så
     alla räknar-wrappers (mätare/hot/raidlogg) ovanför redan har kört.
     heal/spx riktade till länkad medlem: bara RTC (som PvP-träffar).
     mob är broadcast: RTC-kopia till länkarna + Firebase som förut för alla
     andra i zonen; mottagaren dedupe:ar på _rs så skadan aldrig dubblas. */
  window.__rtcSend=(topic,data)=>{
   try{
    if(!data||typeof data!=='object')return false;
    if(topic==='heal'||topic==='spx'){
     const L=data.to&&links.get(data.to);
     if(L&&evOpen(L)){L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));return true}
     return false;
    }
    /* Marshmallow Duel (v635, Robin: duellen ska ha RTC): riktade träffar
       (hit/bothit med to) går bara via RTC när länken är öppen, annars
       Firebase som förut. Broadcast (pick/tnt/mine/shot) stannar på
       Firebase så alla i matchen får dem. */
    if(topic==='duel'&&data.to){
     const L=links.get(data.to);
     if(L&&evOpen(L)){L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));return true}
     return false;
    }
    if(topic==='mob'&&typeof Z!=='undefined'&&Z&&data.z===Z.z){
     let sent=false;
     for(const L of links.values())if((L.ctx==='dungeon'||L.ctx==='invasion'||L.ctx==='world'||L.ctx==='bg')&&evOpen(L)){
      if(!sent)data._rs=++mobSeq;
      try{L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));sent=true}catch(e){}
     }
    }
   }catch(e){}
   return false;
  };
  /* vilka länkar ska finnas just nu: arenamotståndare/duell + gruppmedlemmar
     i samma dungeon-zon */
  const inDungeon=z=>!!z&&((typeof isDung==='function'&&isDung(z))||(typeof vdz==='function'&&vdz(z))||(typeof isRaidZ==='function'&&isRaidZ(z))); /* raid-instans: samma party-mesh som dungeon; q.z===Z.z nedan garanterar samma instans */
  const desired=()=>{
   const want=new Map();
   try{
    if(typeof AR!=='undefined'&&AR.m&&!AR.m.bot&&AR.m.opp&&AR.m.state!=='done')want.set(AR.m.opp,'arena');
    else if(typeof P!=='undefined'&&P.duel&&P.duel.with)want.set(P.duel.with,'arena');
    if(typeof PV!=='undefined'&&PV.on&&typeof P!=='undefined'&&P.party&&Array.isArray(P.party.mem)&&P.party.mem.length>1){
     for(const x of P.party.mem){
      if(!x||x.p===myLab||want.has(x.p))continue;
      const q=(typeof peers!=='undefined')&&peers.get(x.p);
      if(q&&!q.bot&&q._pres&&q._pres.pv&&q._pres.pv.i===PV.inst)want.set(x.p,'provning');
      if(want.size>=4)break;
     }
    }
    /* Marshmallow Duel: mesh mot matchens spelare (max 5 länkar) */
    if(typeof DU!=='undefined'&&DU.on&&typeof peers!=='undefined'){
     for(const f of DU.fighters){
      if(!f.peer||want.has(f.peer))continue;
      const q=peers.get(f.peer);
      if(q&&!q.bot&&q._pres&&q._pres.du&&q._pres.du.mid===DU.mid)want.set(f.peer,'duel');
      if(want.size>=5)break;
     }
    }
    if(typeof Z!=='undefined'&&Z&&inDungeon(Z.z)&&typeof P!=='undefined'&&P.party&&Array.isArray(P.party.mem)&&P.party.mem.length>1){
     for(const x of P.party.mem){
      if(!x||x.p===myLab||want.has(x.p))continue;
      const q=(typeof peers!=='undefined')&&peers.get(x.p);
      if(q&&!q.bot&&q.z===Z.z)want.set(x.p,'dungeon');
      if(want.size>=4)break;
     }
    }
    /* invasionens röda cirkel: mesh mot spelare inne i cirkeln.
       Hysteres 640 in / 700 ut så länkarna inte fladdrar på kanten. */
    if(typeof Z!=='undefined'&&Z&&typeof P!=='undefined'&&typeof peers!=='undefined'){
     const c=(typeof window!=='undefined'&&window.__invCircle)?window.__invCircle():null;
     if(c&&c.z===Z.z){
      const had=[...links.values()].some(L=>L.ctx==='invasion');
      const dMe=Math.hypot(P.x-c.x,P.y-c.y);
      if(dMe<=(had?c.r+60:c.r)){
       const cand=[];
       for(const q of peers.values()){
        if(!q||q.bot||q.z!==Z.z||want.has(q.id))continue;
        const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
        if(!Number.isFinite(px)||!Number.isFinite(py))continue;
        const dc=Math.hypot(px-c.x,py-c.y),lim=links.has(q.id)?c.r+60:c.r;
        if(dc<=lim)cand.push({id:q.id,d:Math.hypot(px-P.x,py-P.y)});
       }
       cand.sort((a,b)=>a.d-b.d);
       for(const x of cand){if(want.size>=8)break;want.set(x.id,'invasion')}
      }
     }
    }
    /* slagfältet (punkt 8): mesh mot närmaste i SAMMA match — q.z==='bg'
       gäller bara samma instans (annan match har effektiv zon bg#<id>),
       grupp först, max 8 länkar, 1600 in / 1900 ut som öppen värld.
       PvP-träffar går via pvpHit-wrappen, positioner via pos-kanalen,
       Firebase kvar som fallback. */
    if(typeof Z!=='undefined'&&Z&&Z.z==='bg'&&typeof P!=='undefined'&&typeof peers!=='undefined'){
     const cand=[];
     const partyIds=new Set((P.party&&Array.isArray(P.party.mem))?P.party.mem.map(x=>x&&x.p):[]);
     for(const q of peers.values()){
      if(!q||q.bot||q.dummy||q.fake||q.z!=='bg'||want.has(q.id))continue;
      const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
      if(!Number.isFinite(px)||!Number.isFinite(py))continue;
      const d=Math.hypot(px-P.x,py-P.y),lim=links.has(q.id)?1900:1600;
      if(d<=lim||partyIds.has(q.id))cand.push({id:q.id,d,party:partyIds.has(q.id)?0:1});
     }
     cand.sort((a,b)=>a.party-b.party||a.d-b.d);
     for(const x of cand){if(want.size>=8)break;want.set(x.id,'bg')}
    }
    /* öppen värld: närmaste i samma zon, max 8 totalt. Dungeon/raid/
       provning/duell/arena har egna mesh ovan och fylls inte här. */
    if(want.size<8&&typeof Z!=='undefined'&&Z&&typeof P!=='undefined'&&typeof peers!=='undefined'
       &&!inDungeon(Z.z)&&Z.z!=='bg'&&!(typeof DU!=='undefined'&&DU.on)&&!(typeof PV!=='undefined'&&PV.on)
       &&!(typeof AR!=='undefined'&&AR.m)){
     const cand=[];
     const partyIds=new Set((P.party&&Array.isArray(P.party.mem))?P.party.mem.map(x=>x&&x.p):[]);
     for(const q of peers.values()){
      if(!q||q.bot||q.dummy||q.fake||q.z!==Z.z||want.has(q.id))continue;
      const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
      if(!Number.isFinite(px)||!Number.isFinite(py))continue;
      const d=Math.hypot(px-P.x,py-P.y),lim=links.has(q.id)?1900:1600;
      if(d<=lim||partyIds.has(q.id))cand.push({id:q.id,d,party:partyIds.has(q.id)?0:1});
     }
     cand.sort((a,b)=>a.party-b.party||a.d-b.d);
     for(const x of cand){if(want.size>=8)break;want.set(x.id,'world')}
    }
   }catch(e){}
   return want;
  };
  setInterval(()=>{
   try{
    if(!attached&&typeof room!=='undefined'&&room&&room.on){room.on('rtc',onSignal,()=>{});attached=true}
    const want=desired(),can=typeof myLab!=='undefined'&&myLab&&myLab!=='me';
    for(const [id,L] of [...links])if(!want.has(id)){cleanup(L);links.delete(id)}
    if(can)for(const [id,ctx] of want){
     const L=links.get(id);
     if(!L)start(id,ctx);
     else{
      L.ctx=ctx;
      if(!open(L)&&L.initiator&&Date.now()-L.lastOffer>1500)makeOffer(L,false); /* offer kan ha kommit innan motparten var redo */
      else if(!open(L)&&Date.now()-L.lastTry>20000)start(id,ctx); /* nytt försök om länken aldrig kom upp */
     }
    }
    ind();
   }catch(e){}
  },250);
  /* positioner avståndsstyrt till varje öppen länk (v669): tick 16 ms,
     närmaste (<900 px) varje tick, <1600 px var 33:e, längre var 50:e.
     Stilla (samma paket) = hjärtslag 250 ms i stället för 33 ms-ström —
     mindre radio/batteri och snabbare där det syns. Firebase-presence
     fortsätter parallellt som fallback för olänkade. */
  let lastPosS='',lastPosAt=0;
  setInterval(()=>{
   if(!links.size||typeof P==='undefined'||typeof Z==='undefined'||!Z||typeof hero==='undefined'||!hero)return;
   let s=null;
   if(typeof DU!=='undefined'&&DU.on){const me=DU.fighters.find(f=>f.me);
    if(me)s=JSON.stringify({x:Math.round(me.x),y:Math.round(me.y),f:me.dir,
     hp:Math.max(0,me.hp)/100,sw:Math.round(me.wk),d:me.dead?1:0,ts:Math.round(performance.now())})}
   if(!s&&typeof PV!=='undefined'&&PV.on&&PV.p)s=JSON.stringify({x:Math.round(PV.p.x),y:Math.round(PV.p.y),f:PV.p.dir,
    hp:1,sw:Math.round(PV.p.wk),d:PV.p.dead>0?1:0,ts:Math.round(performance.now())});
   if(!s)s=JSON.stringify({x:Math.round(P.x),y:Math.round(P.y),f:Math.round(P.face*100)/100,
    hp:Math.round(Math.max(0,P.hp)/S.mhp*100)/100,sw:P.swc,d:P.dead>0?1:0,ts:Math.round(performance.now())});
   const now=performance.now();
   /* ts ändras varje tick: jämför utan ts för stilla-detektering */
   const core=s.replace(/,"ts":\d+/,'');
   const moved=core!==lastPosS;
   if(!moved&&now-lastPosAt<250)return;
   for(const L of links.values())if(open(L)){
    let rate=16;
    if((L.ctx==='world'||L.ctx==='bg')&&typeof peers!=='undefined'){const q=peers.get(L.opp);
     if(q){const d=Math.hypot((Number.isFinite(q.tx)?q.tx:q.x)-P.x,(Number.isFinite(q.ty)?q.ty:q.y)-P.y);
      rate=d<900?16:d<1600?33:50}}
    if(moved&&now-(L.posAt||0)<rate)continue;
    L.posAt=now;
    try{L.posCh.send(s)}catch(e){}
   }
   if(moved){lastPosS=core;lastPosAt=now}
  },16);
  setInterval(()=>{for(const L of links.values())if(evOpen(L))try{L.evCh.send(JSON.stringify({k:'ping',t:Date.now()}))}catch(e){}},500); /* färskare ms-siffra, litet paket */
  document.addEventListener('visibilitychange',()=>{
   if(document.visibilityState==='visible')for(const L of links.values())if(!open(L)&&L.initiator)makeOffer(L,true);
  });
  window.__rtc=()=>{
   const ls=[...links.values()].map(L=>({opp:L.opp,ctx:L.ctx,open:open(L),evOpen:evOpen(L),rtt:L.rtt,initiator:L.initiator,
    ice:L.pc?L.pc.iceConnectionState:null,conn:L.pc?L.pc.connectionState:null}));
   const first=ls[0]||{};
   return {opp:first.opp||null,open:ls.some(l=>l.open),evOpen:ls.some(l=>l.evOpen),rtt:first.rtt!=null?first.rtt:null,
    initiator:!!first.initiator,stats,ice:first.ice||null,conn:first.conn||null,links:ls};
  };
 }catch(e){}
})();


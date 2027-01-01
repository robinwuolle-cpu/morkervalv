/* Mörkervalv · multiplayer.js — multiplayer + sparning
   Utbruten ur js/3-strid.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/3-strid.js; flytta inte script-taggen. */
/* =================== multiplayer + saving =================== */
let room=null,saveRef=null,dirty=0,saving=false,lastJ='',myLab='me';
const peers=new Map();
function onHeal(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero||P.dead>0)return;const q=healSenderOk(m);if(!q)return;const f=Math.max(0,Math.min(.8,num(d.f)));heal(f);pop(P.x,P.y-90,q.n+' läkte dig','#7dff9a')}
async function cloud(){
 const cl=window.claude;if(!cl||!cl.use)return null;
 try{room=await cl.use('room');if(room){room.onPeers(onPeers,()=>{room=null;peers.clear()});
  room.onReconnect?.(()=>{if(startVaultArrival()){presT=-Infinity;pushPresence(performance.now())}});
  room.on('pvp',onPvp,()=>{});room.on('pvpkill',onPvpKill,()=>{});room.on('trade',onTrade,()=>{});room.on('mob',onMob,()=>{});room.on('party',onParty,()=>{});room.on('social',onSocial,()=>{});room.on('chat',onChat,()=>{});room.on('fx',onFx,()=>{});
  room.on('heal',onHeal,()=>{});
  room.on('rdmg',m=>{if(leaderNow&&Z&&Z.z==='raid'&&!m.sameTab&&!B.dead&&riOk(m.data&&m.data.ri)){const d=Math.max(0,Math.min(60000,num(m.data&&m.data.d)));B.hp-=d;BM.hit=.12}},()=>{})}}catch(e){room=null}
 try{const user=await cl.use('user');uid=user?await user.id():null;try{canGM=!!(user&&user.canEdit&&await user.canEdit())}catch(e){canGM=false}const gb=$('#bGm');if(gb)gb.hidden=!canGM;db=await cl.use('db');if(db&&uid){const col=db.collection('data/users/'+uid);saveRef=col.doc('roster');
  const to=()=>new Promise(r=>setTimeout(()=>r(null),10000));const [a,b]=await Promise.all([Promise.race([saveRef.get(),to()]),Promise.race([col.doc('hjalte').get(),to()])]);
  let list=[],del=[],ids=[];if(a&&a.exists){const d=a.data()||{};if(Array.isArray(d.c))list=d.c.map(fixHero).filter(Boolean);del=Array.isArray(d.del)?d.del.map(String):[];ids=Array.isArray(d.ids)?d.ids.map(String).slice(0,8):[];if(Array.isArray(d.stash))stash=fixList(d.stash,24)}
  for(const id of ids){try{const s=await Promise.race([col.doc('h-'+id.replace(/[^A-Za-z0-9_.~:@+-]/g,'')).get(),to()]);if(s&&s.exists){const h=fixHero(s.data().hero);if(h)list.push(h)}}catch(e){}}
  if(b&&b.exists){const d=b.data();const h=d&&fixHero(d.hero);if(h){h.id='gammal';list.push(h)}}return{list,del}}}catch(e){}
 return null}
/* mjuk rörelse för andra spelare: tidsstämplade punkter som spelas upp med en liten fördröjning */
function peerSample(q,s){const ar=performance.now();let t=ar;if(typeof s.ts==='number'&&Number.isFinite(s.ts)){const off=ar-s.ts;q.off=q.off==null?off:Math.min(off,q.off+(ar-(q.offT||ar))*.02);q.offT=ar;t=s.ts+q.off;if(!Number.isFinite(t))t=ar}
 const sm=q.sm||(q.sm=[]),l=sm[sm.length-1];if(l&&l.x===s.x&&l.y===s.y){l.h=t;return}if(l&&t<=l.t)return;
 if(l&&Math.hypot(s.x-l.x,s.y-l.y)>500){sm.length=0;q.x=s.x;q.y=s.y}sm.push({t,x:s.x,y:s.y,h:t});if(sm.length>14)sm.shift()}
function peerInterp(q,dt){if(!Number.isFinite(q.x)||!Number.isFinite(q.y)){q.x=Number.isFinite(q.tx)?q.tx:0;q.y=Number.isFinite(q.ty)?q.ty:0}const sm=q.sm;if(!sm||!sm.length){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;return}
 const n=sm.length,now=performance.now();let gap=150;if(n>1){gap=0;for(let i=1;i<n;i++)gap+=sm[i].t-sm[i-1].t;gap/=n-1}
 const rt=now-Math.max(28,Math.min(240,gap+18)); /* v669: RTC 16 ms + extrapolation nedan tål kortare buffert = mindre upplevd lagg; Firebase-gap ger större buffert automatiskt */let x,y;
 if(rt<=sm[0].t){x=sm[0].x;y=sm[0].y}
 else{const l=sm[n-1];if(rt>=l.t){x=l.x;y=l.y;const p=sm[n-2];if(p&&rt-l.t<170&&l.t-p.t<450&&l.h===l.t){const f=Math.min(1.6,(rt-l.t)/(l.t-p.t||1));x=l.x+(l.x-p.x)*f;y=l.y+(l.y-p.y)*f;const ed=Math.hypot(x-l.x,y-l.y);if(ed>90){x=l.x+(x-l.x)*90/ed;y=l.y+(y-l.y)*90/ed}}}
  else for(let i=n-2;i>=0;i--){const a=sm[i],b=sm[i+1];if(rt>=a.t){const f=(rt-a.t)/((b.t-a.t)||1);x=a.x+(b.x-a.x)*f;y=a.y+(b.y-a.y)*f;break}}}
 if(Math.hypot(x-q.x,y-q.y)>500){q.x=x;q.y=y}else{const k=Math.min(1,dt*45);q.x+=(x-q.x)*k;q.y+=(y-q.y)*k}}
/* v221 · peer-bubbla med bildminiatyr: si = första bild-URL:en i avsändarens bubbeltext.
   Valideras med chatImgs (samma regler som i loggen) så en ful presence inte kan
   plantera vilken URL som helst. Bildlös text nollställer miniatyren. */
function peerSay(q,s,now){const nsi=typeof s.si==='string'?chatImgs(s.si)[0]||null:null;if((typeof s.s==='string'&&s.s&&s.s!==q.say)||nsi!==q.sayImg){q.say=typeof s.s==='string'?clean(s.s).slice(0,60):'';q.sayImg=nsi;q.bub=now}}
const lostPeers=new Map();
let vaultArrivalId=0;
function startVaultArrival(){
 if(!hero||!Z||P.dead>0)return false;
 P.vaultArrival={id:++vaultArrivalId,z:Z.z,x:P.x,y:P.y,at:performance.now()/1000};
 return true;
}
function onPeers(ch){const now=performance.now(),seen=new Set(),connected=new Set();
 /* v635 · offline-fix (Robin 21:09: många syns som offline, Tomten x4 vid
    portalerna): seenAt sattes till now för ALLA peers i listan vid varje
    onPeers-fire, så en frusen/spök-peer aldrig blev äldre än senaste
    uppdateringen från någon annan — offline-markeringen (7 s) slog aldrig
    till på stale noder och duplikat av samma konto blev kvar. Nu förankras
    seenAt i nodens verkliga ålder (rx från bryggan): ingen presence på
    >7 s = offline, >20 s = spöknod som tas bort utan avsked, och äldre
    duplikat av samma konto+namn+zon (away/stale) döljs när en färsk
    session finns. */
 const _dupNew=new Map();
 for(const p of ch.peers){if(p.sameTab||p.kind==='agent'||!p.by||!p.presence)continue;
  const k=p.by+'|'+(p.presence.n||'')+'|'+(p.presence.z||'');
  if(!_dupNew.has(k)||(p.rx||0)>_dupNew.get(k).rx)_dupNew.set(k,{peer:p.peer,rx:p.rx||0})}
 // Ett ordnat spelavslut använder samma avskedsanimation som bruten kontakt.
 for(const peer of ch.peers)if(peer.presence?.exit!==1)connected.add(peer.peer);
 for(const p of ch.peers){if(p.sameTab){myLab=p.peer;continue}if(p.kind==='agent')continue;
  /* v551 · ghost av sig sjalv (Robin 09:33): gammal session med samma
     konto far ny peer-id vid omladdning och blev kvar som offline-kopia
     bredvid spelaren med dubbel namnplatta/hp-bar. Eget konto ar aldrig
     en peer — hoppa over och stada ev. befintlig post. */
  if(uid&&(p.by===uid||p.presence?.u===uid)){peers.delete(p.peer);lostPeers.delete(p.peer);continue}
  const _age=p.rx?Date.now()-p.rx:0;
  if(_age>20000){seen.add(p.peer);peers.delete(p.peer);lostPeers.delete(p.peer);continue}
  {const _dn=p.by&&p.presence?_dupNew.get(p.by+'|'+(p.presence.n||'')+'|'+(p.presence.z||'')):null;
   if(_dn&&_dn.peer!==p.peer&&(_age>7000||p.presence.lk?.away)){seen.add(p.peer);peers.delete(p.peer);lostPeers.delete(p.peer);continue}}const _old0=peers.get(p.peer);const s=Object.assign({},_old0&&_old0._pres,p.presence||{}); /* v494: smala rörelsepaket slås ihop med senaste fulla presence */
  /* steg 2 (e) D-R1: Number.isFinite på x/y (typeof släpper igenom NaN/Infinity, som
     förgiftar interpolationen). En känd peer med trasig position/zon behåller senast
     goda läge i stället för att kastas bort (och därmed sparkas ur gruppen av ledaren);
     en ny peer utan giltig position kan inte placeras och hoppas över tills den har en. */
  const old=peers.get(p.peer);
  if(!ZN[s.z]){if(old&&connected.has(p.peer))seen.add(p.peer);continue} /* exit: låt peer tas bort + avskedsanimation */
  const posOk=Number.isFinite(s.x)&&Number.isFinite(s.y);
  if(!posOk&&!old)continue;
  seen.add(p.peer);
  const cx=posOk?Math.max(-2000,Math.min(14000,s.x)):old.x,cy=posOk?Math.max(-2000,Math.min(14000,s.y)):old.y;
  const wasDead=old&&(old.bz||old.z)===s.z?old.dead:null;let q=old;if(!q||(q.bz||q.z)!==s.z){q={id:p.peer,vaultArrivalId:q?.vaultArrivalId,x:cx,y:cy,px:cx,py:cy,wk:0,swing:0,lsw:Number.isFinite(s.sw)?s.sw:0,say:'',sayImg:null,bub:-1e9};peers.set(p.peer,q)}
  q._pres=s;q.seenAt=now-Math.min(Math.max(_age,0),60000);q.by=p.by||(typeof s.u==='string'?s.u.slice(0,80):null);q.bz=s.z;
  /* raid-instans: peer i samma raidzon men annan instans får effektiv zon
     '<zon>#<id>' så alla q.z===Z.z-kontroller (ritning/boss/heal/aggro)
     räknar den som inte här; online-listan visar baszonens namn. */
  q.ri=typeof s.ri==='string'?s.ri.slice(0,40):'';
  q.z=((isRaidZ(s.z)||s.z==='bg')&&q.ri&&!(((typeof raidInst!=='undefined'&&raidInst&&raidInst.z===s.z&&raidInst.id===q.ri)||(typeof bgInst!=='undefined'&&bgInst&&bgInst.id===q.ri))))?q.ri:s.z; /* raid- + slagfältsinstans: annan instans = effektiv zon '<zon>#<id>' */
  if(q.z!==s.z&&!ZN[q.z]){ZN[q.z]=(ZN[s.z]||s.z)+' · annan instans';if(typeof PCOL!=='undefined'&&PCOL[s.z])PCOL[q.z]=PCOL[s.z]}q.bt=typeof s.bt==='string'?s.bt.slice(0,60):'';q.tx=cx;q.ty=cy;if(posOk)peerSample(q,Object.assign({},s,{x:cx,y:cy}));q.n=clean(s.n).slice(0,16)||'Vandrare';q.c=CL[s.c]?s.c:'krigare';q.r=RC[s.r]?s.r:'bask';q.fa=FA(q.r);{const nl=Number.isFinite(s.l)?Math.max(1,Math.min(60,s.l|0)):(q.l||1);if(q.l&&nl>q.l&&q.z===(Z&&Z.z))fxAdd({k:'pillar',x:q.x,y:q.y,t:1.6,m:1.6});q.l=nl}
  q.f=Number.isFinite(s.f)?s.f:(q.f||0);q.hp=Number.isFinite(s.hp)?Math.max(0,Math.min(1,s.hp)):(q.hp!=null?q.hp:1);q.dead=!!s.d;peerDeathSeen(q);if(wasDead===false&&q.dead&&q.by&&typeof bNoteDeath==='function')bNoteDeath(q.by);q.pv=!!s.pv;const wasAway=q.lk?.away;q.lk=fixLook(s.lk);
  if(q.lk.away&&!wasAway){q.awayAt=now/1000;q.backAt=null;}
  const returned=lostPeers.delete(p.peer);
  const arrival=Number.isSafeInteger(s.va)&&s.va>0&&q.vaultArrivalId!==s.va;
  if(arrival)q.vaultArrivalId=s.va;
  if((arrival||returned)&&Z?.z===q.z&&!q.dead){
   q.vaultArrival={x:q.x,y:q.y,z:q.z,at:now/1000};
  }else if(wasAway&&!q.lk.away){
   q.backAt=now/1000;q.backX=cx;q.backY=cy;
  }
  q.gn=clean(s.gn).slice(0,20);q.gid=typeof s.gid==='string'?s.gid.slice(0,40):'';q.lf=LFGA[s.lf]?s.lf:'';q.ar=Number.isFinite(s.ar)?Math.max(0,Math.min(4000,s.ar|0)):(q.ar!=null?q.ar:1500);
  const iv=s.iv&&typeof s.iv==='object'?s.iv:{};q.iv={gs:num(iv.gs)|0,sp:clean(iv.sp).slice(0,20),gu:clean(iv.gu).slice(0,20),ac:num(iv.ac)|0,ar:num(iv.ar,1500)|0,eq:(Array.isArray(iv.eq)?iv.eq:[]).slice(0,8).filter(e=>Array.isArray(e)&&SLN[e[0]]).map(e=>[e[0],clean(e[1]).slice(0,30),Math.max(0,Math.min(4,num(e[2])|0)),num(e[3])|0])};
  q.mt=Array.isArray(s.mt)?s.mt.slice(0,4).map(v=>Math.max(0,num(v))):null;q.ra=raIn(s.ra);q.dr=drIn(s.dr);q.drs=s.drs?1:0;q.b=s.b&&typeof s.b==='object'?{h:num(s.b.h),m:num(s.b.m),x:num(s.b.x),y:num(s.b.y),tg:String(s.b.tg||''),k:num(s.b.k),dd:s.b.dd?1:0,st:Math.max(0,Math.min(3,num(s.b.st)|0)),df:Math.max(0,Math.min(2,num(s.b.df)|0)),pt:num(s.b.pt),ao:(Array.isArray(s.b.ao)?s.b.ao:[]).slice(0,12).map(a=>({i:String(a&&a.i||''),x:num(a&&a.x),y:num(a&&a.y),t:num(a&&a.t)}))}:null;
  q.bgs=s.bgs&&typeof s.bgs==='object'&&Array.isArray(s.bgs.p)?{p:s.bgs.p.slice(0,3).map(x=>({o:x&&typeof x.o==='string'?x.o.slice(0,60):'',v:Math.max(0,Math.min(100,num(x&&x.v)))})).concat([{o:'',v:0},{o:'',v:0},{o:'',v:0}]).slice(0,3),s:(s.bgs.s&&typeof s.bgs.s==='object'&&!Array.isArray(s.bgs.s)?Object.fromEntries(Object.entries(s.bgs.s).slice(0,8).map(([k,v])=>[String(k).slice(0,60),Math.max(0,Math.min(400,num(v)))])):{}),w:typeof s.bgs.w==='string'?s.bgs.w.slice(0,60):'',k:num(s.bgs.k)}:null;
  q.dm=s.dm&&typeof s.dm==='object'?{l:Math.max(0,Math.min(30,num(s.dm.l)|0)),a:clean(s.dm.a).slice(0,20),t:Math.max(0,num(s.dm.t)),lim:Math.max(0,num(s.dm.lim))}:null;
  if(Number.isFinite(s.sw)&&s.sw!==q.lsw){q.lsw=s.sw;q.swing=.25}
  peerSay(q,s,now)}
 for(const k of [...peers.keys()])if(!seen.has(k)){
  const q=peers.get(k);
  if(!connected.has(k)&&q.z===Z?.z&&!q.dead&&!q.bot){
   if(lostPeers.size>=24)lostPeers.delete(lostPeers.keys().next().value);
   lostPeers.set(k,{x:q.x,y:q.y,z:q.z,cls:q.c,race:q.r,face:q.f,look:q.lk,at:now/1000});
  }
  peers.delete(k);if(P.party){if(P.party.lead===myLab&&P.party.mem.some(x=>x.p===k)){P.party.mem=P.party.mem.filter(x=>x.p!==k);partyBroadcast();if(P.party.mem.length<=1)P.party=null}else if(P.party.lead===k){P.party=null;msg('Gruppledaren lämnade, gruppen upplöstes')}}if(P.duel&&P.duel.with===k)P.duel=null}}
function onPvp(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||P.dead>0||!hero)return;const q=peers.get(m.peer);if(!q||q.z!==Z.z)return;
 /* v677: ingen träff från tomma luften — angriparens uppgivna läge och det läge vi ser måste vara inom rimlig räckvidd (max spell 500 + laggmarginal) */
 if(Number.isFinite(d.ax)&&Number.isFinite(d.ay)&&Math.hypot(d.ax-P.x,d.ay-P.y)>900)return;
 if(Math.hypot(q.x-P.x,q.y-P.y)>1200)return;
 if(P.duel&&!P.duel.ar&&P.duel.t0&&Date.now()-P.duel.t0>DUEL_MS)P.duel=null; /* utgången duell ger ingen grindförbi */
 const duel=P.duel&&P.duel.with===m.peer;
 /* Icke-duell: pvpOn (inkl. fristad)/fraktion/bg-grinden nedan är oförändrad. Duell är
    samtyckt och får därför gå förbi pvpOn/fraktion, men flyr man in i en fristad där
    duellen inte startade skyddar fristaden (arenaduell ar undantagen). */
 if(duel&&!P.duel.ar&&!P.duel.safe0&&safeAt(P.x,P.y))return;
 if(!duel&&!gwOn(q)&&!laEnemy(q)){if(!pvpOn()||!q.pv)return;if(!inArena(P.x,P.y)&&!arenaZone()&&(Z.z==='bg'?!bgEnemy(q):q.fa===FA(hero.race)))return}
 const beforeHP=P.hp,beforeShield=buffV('absorb'),wasImmune=buffV('immune');
 P.unav=0; /* d.ub ignoreras helt: avsändaren får inte stänga av parering/undvik/block */const died=hurtP(Math.max(0,Math.min(800,num(d.d))),true,m.peer);P.unav=0;
 if(!died&&P._hurtLanded&&typeof d.dk==='string')applyPvPDeb(d.dk,Math.max(0,Math.min(10,num(d.dd))),Math.max(0,Math.min(400,num(d.dp))),m.peer,num(d.ax,P.x),num(d.ay,P.y));
 if(d.shieldReply===true&&room&&num(d.d)>0){
  const loss=Math.max(0,beforeHP-P.hp);
  if(loss>0||wasImmune||beforeShield>buffV('absorb'))
   room.emit('fx',{to:m.peer,z:Z.z,shieldLoss:loss>0?Math.max(1,Math.round(loss)):0,shieldAbs:Math.max(0,Math.round(beforeShield-buffV('absorb')))}).catch(()=>{});
 }
 if(died&&!duel&&gwOn(q)){gwScore();room.emit('social',{to:m.peer,op:'gwk'}).catch(()=>{})}if(died&&!duel&&laEnemy(q)){laResult(false);room.emit('social',{to:m.peer,op:'lak'}).catch(()=>{})}if(died&&!duel){room.emit('pvpkill',{to:m.peer,ar:hero.ar}).catch(()=>{});if(inArena(P.x,P.y)){const E=1/(1+10**((q.ar-hero.ar)/400));hero.ar=Math.max(0,Math.round(hero.ar-32*E));msg('Arenarating: '+hero.ar)}}}
function onPvpKill(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;killMsg('pvpkill',m)} /* betalning i killClaim: observerad död + egen träff + engång/cooldown */
let presT=0,presK='',ivT=0,ivC=null,presFullT=0,presLast=null,presLkK='';
function pushPresence(now){if(!room)return;const _mv=!presLast||presLast.z!==Z.z||presLast.ri!==((raidInst&&raidInst.z===Z.z)?raidInst.id:(typeof bgInst!=='undefined'&&bgInst&&Z.z==='bg')?bgInst.id:'')||Math.hypot(P.x-presLast.x,P.y-presLast.y)>1||presLast.sw!==P.swc||presLast.d!==(P.dead>0?1:0)||presLast.s!==P.say;if(now-presT<(_mv?33:160))return; /* v497: 33 ms vid rörelse, zonrummet tar trafiken */presT=now;if(!ivC||now-ivT>5000){ivT=now;ivC=inspectData()}
 const o={z:Z.z,ri:(raidInst&&raidInst.z===Z.z)?raidInst.id:(typeof bgInst!=='undefined'&&bgInst&&Z.z==='bg')?bgInst.id:undefined,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,x:Math.round(P.x),y:Math.round(P.y),f:Math.round(P.face*100)/100,hp:Math.round(Math.max(0,P.hp)/S.mhp*100)/100,sw:P.swc,s:P.say,si:P.sayImg||undefined,d:P.dead>0?1:0,pv:pvpOn()?1:0,lk:LKF,gn:hero.guild?hero.guild.n:'',gid:hero.guild?hero.guild.id:'',ar:hero.ar,iv:ivC,u:uid||'',b:null,bgs:null,lf:LFG||undefined};
 const arrival=P.vaultArrival;
 if(arrival?.z===Z.z&&performance.now()/1000-arrival.at<VAULT_ARRIVAL_TIME)o.va=arrival.id;
 if(MTR.last&&performance.now()-MTR.last<60000)o.mt=[Math.round(MTR.d),Math.round(MTR.h),Math.round(MTR.th),Math.round((MTR.last-MTR.t0)/100)];if(Z.z==='raid'){const _rs=raState();if(_rs)o.ra=_rs}if(Z.z==='drake'){const _ds=drState();if(_ds)o.dr=_ds;if(P.db.stun&&P.db.stun.dr)o.drs=1}if(isDung(Z.z)&&P.dm)o.dm={l:P.dm.lvl|0,a:String(P.dm.aff||'').slice(0,20),t:Math.round(P.dm.t0)||0,lim:Math.round(P.dm.lim)||0};if(Z.z==='raid'&&leaderNow&&B.mhp)o.b={h:Math.round(B.hp),m:B.mhp,x:Math.round(B.x),y:Math.round(B.y),tg:B.tg,k:B.k,dd:B.dead,st:B.st,df:B.df,pt:B.pt,ao:B.ao.slice(0,12)};
 if(Z.z==='bg'){o.bt=bgTeam();if(bgL)o.bgs=bgS}
 const k=JSON.stringify(o);if(k===presK&&now-(pushPresence._hb||0)<5000)return;presK=k;pushPresence._hb=now;o.ts=Math.round(now);
 /* v494: fullt paket (namn/klass/utrustning/klan) högst 1 ggr/s eller vid zonbyte;
    däremellan smalt rörelsepaket — mottagaren slår ihop med senaste fulla.
    Samma sändtakt vid rörelse men ~1/3 mindre data per paket. */
 const _full=!presLast||presLast.z!==o.z||presLast.ri!==(o.ri||'')||now-presFullT>1000;presLast={x:P.x,y:P.y,z:o.z,ri:o.ri||'',sw:P.swc,d:o.d,s:P.say};
 /* Dataminskning steg 4 (v622, Robin 2026-12-15): lk (utseende, ~200 byte)
    följer bara med det smala zonpaketet när den ändrats sedan senast
    skickade — mottagaren slår ihop med senaste fulla presence, och fullt
    paket (1 ggr/s + zonbyte) bär alltid lk. Ändring (stealth, mount,
    utrustning, away) syns alltså direkt i nästa paket som förut. */
 const _lkK=JSON.stringify(o.lk||null);
 if(_full){presFullT=now;presLkK=_lkK;room.presence(o).catch(()=>{})}
 else{const m={z:o.z,ri:o.ri,x:o.x,y:o.y,f:o.f,hp:o.hp,sw:o.sw,s:o.s,si:o.si,d:o.d,pv:o.pv,ts:o.ts};if(_lkK!==presLkK){presLkK=_lkK;m.lk=o.lk}if(o.va)m.va=o.va;if(o.mt)m.mt=o.mt;if(o.ra)m.ra=o.ra;if(o.dr)m.dr=o.dr;if(o.drs)m.drs=o.drs;if(o.dm)m.dm=o.dm;if(o.b)m.b=o.b;if(o.bt)m.bt=o.bt;if(o.bgs)m.bgs=o.bgs;room.presence(m).catch(()=>{})}}
const RKEY='morkervalv-hjaltar';let roster=[],rosterDel=[],pendingW=0,heroW={},rosterJ='';
function persistRoster(){if(!hero)return;const i=roster.findIndex(h=>h.id===hero.id);if(i>=0)roster[i]=hero;else roster.unshift(hero)}
const hdoc=id=>'h-'+String(id).replace(/[^A-Za-z0-9_.~:@+-]/g,'');
async function writeRoster(){const data={c:JSON.parse(JSON.stringify(roster.slice(0,8))),del:rosterDel.slice(-50),stash:JSON.parse(JSON.stringify(stash))};try{localStorage.setItem(RKEY,JSON.stringify(data))}catch(e){}
 if(!saveRef)return;if(saving){pendingW=1;return}saving=true;
 try{const col=db.collection('data/users/'+uid);for(const h of roster.slice(0,8)){const j=JSON.stringify(h);if(heroW[h.id]!==j){await col.doc(hdoc(h.id)).set({hero:JSON.parse(j)});heroW[h.id]=j}}
  const idx={ids:roster.slice(0,8).map(h=>h.id),del:data.del,stash:data.stash,v:4};const ij=JSON.stringify(idx);if(ij!==rosterJ){await saveRef.set(idx);rosterJ=ij}}
 catch(e){if(e&&e.code==='invalid_argument')saveRef=null}saving=false;if(pendingW){pendingW=0;writeRoster()}}
const okZ=z=>z==='stad'||WILD.includes(z)||/^hus:\d+$/.test(String(z));
function locNow(){return Z&&!GM.on&&!GM.test&&!P.boat&&okZ(Z.z)?{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)}:hero.loc||null}
setInterval(()=>{if(!hero||!Z)return;const l=locNow();if(l&&(!hero.loc||hero.loc.z!==l.z||Math.hypot(l.x-hero.loc.x,l.y-hero.loc.y)>96)){hero.loc=l;dirty=1}},5000);
async function save(){if(!hero)return;hero.loc=locNow();const _t=hero.t;hero.t=0;const j=JSON.stringify(hero);hero.t=_t;if(j===lastJ&&!stashDirty)return;stashDirty=0;lastJ=j;hero.t=Date.now();persistRoster();await writeRoster()}
setInterval(()=>{if(dirty||stashDirty){dirty=0;save()}},6000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});


function tameCandidate(){let best=null,bd=240;for(const m of mobs){if(m.dead||!MT[m.t].beast||m.rare||m.wb)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m}}return best}

/* Mörkervalv · socialt.js — chatt, party, klan, vänner, duell, auktion, handel
   Utbruten ur js/3-strid.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/3-strid.js; flytta inte script-taggen. */
/* =================== chat, emotes =================== */
const CHN={a:'Allmän',h:'Handel',p:'Grupp',g:'Klan',w:'Viska',s:'System',n:'Nära'},CHC={a:'#f3ead8',h:'#ffcf6a',p:'#8fd0ff',g:'#7dff9a',w:'#ff9ce8',s:'#f2d04a',n:'#ffb27a'};
const chatLog=[];let chatCh='a',whisperTo='',whisperName='';
function addChat(ch,n,t){chatLog.push({ch,n,t,at:performance.now()});if(chatLog.length>80)chatLog.shift();renderChatLog()}
/* v220 · bild-URL:er i chatten — http(s)-URL som slutar på bildändelse (även med query-string).
   Bara http/https, aldrig javascript:/data:. URL:en valideras med new URL + protokollkoll;
   bilden byggs med DOM-noder (aldrig innerHTML) så länktexten kan inte injicera HTML. */
const IMGRE=/https?:\/\/[^\s<>"']+?\.(?:png|jpe?g|gif|webp)(?:[?#][^\s<>"']*)?(?=[\s<>"'.,;:!?)]|$)/gi;
function chatImgs(t){const out=[];IMGRE.lastIndex=0;let m;while((m=IMGRE.exec(t))&&out.length<2){const u=m[0].replace(/[.,;:!?)]+$/,'');try{const p=new URL(u);if(p.protocol==='http:'||p.protocol==='https:')out.push(p.href)}catch(e){}}return out}
/* v221 · URL:en skrivs aldrig ut — chatNoImgs stryker bild-URL:er ur den visade texten
   (lagrad text orörd). Kvarvarande text städas: dubbla mellanslag + mellanslag före skiljetecken. */
function chatNoImgs(t){return t.replace(IMGRE,'').replace(/\s{2,}/g,' ').replace(/\s+([.,;:!?])/g,'$1').trim()}
function renderChatLog(){const c=$('#clog');if(!c)return;const open=!chatF.hidden,now=performance.now();const L=chatLog.slice(open?-30:-12);
 c.replaceChildren(...L.map(l=>{const d=el('div');const b=el('b',{textContent:'['+CHN[l.ch]+'] '+l.n+': '});b.style.color=CHC[l.ch];d.append(b);const txt=chatNoImgs(l.t);if(txt)d.append(document.createTextNode(txt));
 for(const u of chatImgs(l.t)){const im=el('img',{src:u,loading:'lazy',className:'cimg',alt:'Bild från chatten'});im.onerror=()=>im.remove();d.append(im)}return d}));c.classList.toggle('open',open);c.scrollTop=c.scrollHeight}
setInterval(()=>{if(chatLog.length)renderChatLog()},3000);
function sendChat(t){t=clean(t).slice(0,120);if(!t||!hero)return;if(t[0]==='/'){const c=t.slice(1).split(' ')[0].toLowerCase();const map={dansa:'dans',dans:'dans',vinka:'vinka',sitt:'sitt',skratta:'skratta',buga:'buga'};if(map[c]){emote(map[c]);return}}
 if(chatCh==='p'&&!P.party){msg('Du är inte i en grupp');return}if(chatCh==='g'&&!hero.guild){msg('Du är inte med i en klan');return}if(chatCh==='w'&&!whisperTo){msg('Välj vem du viskar till');return}
 if(chatCh==='a'||chatCh==='n'){P.say=chatNoImgs(t).slice(0,60);P.sayImg=chatImgs(t)[0]||null;P.bub=performance.now()}
 addChat(chatCh,hero.name+(chatCh==='w'?' → '+whisperName:''),t);
 if(room)room.emit('chat',{ch:chatCh,t,n:hero.name,z:Z.z,pid:P.party?P.party.id:'',g:hero.guild?hero.guild.id:'',to:whisperTo}).catch(()=>{})}
function onChat(m){if(m.sameTab||!hero)return;if(!nearOk(m))return;ttsChat(m);const d=m.data||{},ch=d.ch;const t=clean(d.t).slice(0,120),n=clean(d.n).slice(0,16)||'Någon';if(!t||!CHN[ch]||ch==='s')return;
 if(ch==='a'&&(!Z||d.z!==Z.z))return;if(ch==='p'&&(!P.party||d.pid!==P.party.id))return;if(ch==='g'&&(!hero.guild||d.g!==hero.guild.id))return;if(ch==='w'&&d.to!==myLab)return;
 if(ch==='w'){whisperTo=m.peer;whisperName=n}addChat(ch,n,t)}
function emote(k){if(!EMO[k])return;P.em={k,t:performance.now()};P.sayImg=null;if(k==='skratta'){P.say='Haha!';P.bub=performance.now()}if(k==='vinka'){P.say='Hej!';P.bub=performance.now()}}
/* =================== party =================== */
let pinv=null;
/* steg 2 (d) E3/D-R10: spåra utestående inbjudningar/förfrågningar så att acc/st bara
   accepteras som svar på något vi själva skickat (eller en jreq vi fått), med timeout.
   pinv/jreq-panelerna är samtycket; utan spårning kunde vem som helst tvinga sig in i
   en grupp (acc), tvinga på någon en grupp (st) eller upplösa den (dis). */
const PINV_TTL=300000; /* 5 min: en ärlig inbjudan ska hinna besvaras, sen dör den */
const pSentInv=new Map(),pSentJreq=new Map(),pSentAcc=new Map(),pRecvJreq=new Map();
function pTrack(map,key,val){const now=Date.now();for(const [k,v] of map)if(v.until<now)map.delete(k);map.set(key,Object.assign({until:now+PINV_TTL},val||{}))}
function pTracked(map,key){const v=map.get(key);if(!v)return null;if(v.until<Date.now()){map.delete(key);return null}return v}
/* steg 2 (c) D-R7/D-R5: vem får läka/skydda mig via nätverket? Bara en känd peer i samma
   zon, inom spelstegens max healrange (630 px: allyheal/healParty/pfList-far; spAlly
   450*1,4=630) + 120 px slack för presence-/interpolationsfördröjning och rörelse,
   som är i samma grupp eller samma raidzon (raid/raid2/drake) och inte är fiende.
   Botar/dockor skickar aldrig heal/spx via nätet (bothealern läker lokalt med heal(),
   spelaren läker bot/docka via emit-interceptorerna) så de bryts inte av detta. */
const HEAL_R=630,HEAL_SLACK=120,HEAL_RAIDZ=['raid','raid2','drake'];
function healSenderOk(m){const q=peers.get(m.peer);if(!q||q.bot||q.dummy||q.dead||!Z||q.z!==Z.z)return null;
 if(m.by&&q.by&&m.by!==q.by)return null; /* händelsens auth-uid ska vara peerens ägare */
 const x=Number.isFinite(q.tx)?q.tx:q.x,y=Number.isFinite(q.ty)?q.ty:q.y;
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x-P.x,y-P.y)>HEAL_R+HEAL_SLACK)return null;
 const grp=!!(P.party&&P.party.mem.some(v=>v.p===m.peer));
 if(!grp&&!HEAL_RAIDZ.includes(Z.z))return null;
 try{if(enemyPeer(q))return null}catch(e){}
 return q}
function partyInvite(q){if(!room){msg('Kräver uppkoppling');return}if(P.party&&P.party.lead!==myLab){msg('Bara gruppledaren kan bjuda in');return}if(P.party&&P.party.mem.length>=5){msg('Gruppen är full');return}
 if(!P.party)P.party={id:myLab+'-'+Date.now().toString(36),lead:myLab,mem:[{p:myLab,n:hero.name}]};pTrack(pSentInv,q.id,{pid:P.party.id});room.emit('party',{to:q.id,op:'inv',pid:P.party.id,n:hero.name}).catch(()=>{});msg('Bjöd in '+q.n+' i gruppen')}
/* Fas B (b): gå med i en väns/gildemedlems grupp + resa dit */
function isFrGu(q){return!!(q&&(q.by&&hero.fr.some(f=>f.u===q.by)||(q.gn&&hero.guild&&q.gn===hero.guild.n)))}
function partyJoinReq(q){if(!room){msg('Kräver uppkoppling');return}pTrack(pSentJreq,q.id);room.emit('party',{to:q.id,op:'jreq',n:hero.name}).catch(()=>{});msg('Frågade '+q.n+' om att få gå med i gruppen')}
function peerTravel(q){if(performance.now()-P.lastAct<5000){msg('Inte i strid');return}const bz=q.bz||q.z;if(bz==='bg')travel('bg',{bgInst:q.ri||undefined});else if(isRaidZ(bz)||isDung(bz))travel(bz);else travel(bz,{x:q.x+40,y:q.y})}
function partyBroadcast(){if(!P.party||!room)return;for(const m of P.party.mem)if(m.p!==myLab)room.emit('party',{to:m.p,op:'st',pid:P.party.id,lead:P.party.lead,mem:P.party.mem}).catch(()=>{})}
function partyLeave(){if(!P.party)return;pSentInv.clear();pSentAcc.clear();if(room){if(P.party.lead===myLab){for(const m of P.party.mem)if(m.p!==myLab)room.emit('party',{to:m.p,op:'dis',pid:P.party.id}).catch(()=>{})}else room.emit('party',{to:P.party.lead,op:'lv',pid:P.party.id}).catch(()=>{})}P.party=null;msg('Du lämnade gruppen')}
function onParty(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;
 if(d.op==='inv'){if(P.party&&P.party.mem.length>1){room.emit('party',{to:m.peer,op:'no'}).catch(()=>{});return}pinv={from:m.peer,pid:String(d.pid).slice(0,60),n:clean(d.n).slice(0,16),until:Date.now()+PINV_TTL};openPnl('pinv')}
 else if(d.op==='acc'){if(!P.party||P.party.lead!==myLab||d.pid!==P.party.id||P.party.mem.length>=5)return;
  /* acc bara som svar på vår inbjudan till just den peeren, eller på en jreq från den */
  const inv=pTracked(pSentInv,m.peer);if(!(inv&&inv.pid===P.party.id)&&!pTracked(pRecvJreq,m.peer))return;
  pSentInv.delete(m.peer);pRecvJreq.delete(m.peer);
  if(!P.party.mem.some(x=>x.p===m.peer))P.party.mem.push({p:m.peer,n:clean(d.n).slice(0,16)});partyBroadcast();msg(clean(d.n)+' gick med i gruppen')}
 else if(d.op==='st'){if(m.peer!==d.lead||d.lead===myLab)return;const pid=String(d.pid||'').slice(0,60);if(!pid)return;
  const mem=(Array.isArray(d.mem)?d.mem:[]).slice(0,5).map(x=>({p:String(x&&x.p),n:clean(x&&x.n).slice(0,16)}));
  if(mem.length<2||!mem.some(x=>x.p===myLab)||!mem.some(x=>x.p===d.lead)||mem.some(x=>!x.p||x.p==='undefined')||new Set(mem.map(x=>x.p)).size!==mem.length)return;
  /* st är legitim bara som uppdatering av gruppen vi redan är med i (samma pid+ledare)
     eller som svar på acc vi själva skickade till ledaren för just den gruppen */
  const mine=!!(P.party&&P.party.id===pid&&P.party.lead===d.lead),acc=pTracked(pSentAcc,m.peer);
  if(!mine&&!(acc&&acc.pid===pid))return;if(acc&&acc.pid===pid)pSentAcc.delete(m.peer);
  P.party={id:pid,lead:String(d.lead),mem}}
 else if(d.op==='lv'){if(P.party&&P.party.lead===myLab&&d.pid===P.party.id&&P.party.mem.some(x=>x.p===m.peer)){P.party.mem=P.party.mem.filter(x=>x.p!==m.peer);partyBroadcast();if(P.party.mem.length<=1)P.party=null}}
 else if(d.op==='dis'){/* bara ledaren kan upplösa/sparka (kick skickar också dis, från ledaren) */
  if(P.party&&P.party.id===d.pid&&m.peer===P.party.lead){P.party=null;pSentInv.clear();pSentAcc.clear();msg('Gruppen upplöstes')}}
 else if(d.op==='jreq'){if(P.party&&P.party.lead!==myLab){room.emit('party',{to:m.peer,op:'jno'}).catch(()=>{});return}pTrack(pRecvJreq,m.peer);jreq={from:m.peer,n:clean(d.n).slice(0,16),until:Date.now()+PINV_TTL};openPnl('jreq')}
 else if(d.op==='jno'){if(pTracked(pSentJreq,m.peer)){pSentJreq.delete(m.peer);msg('Tackade nej till att du går med i gruppen')}}
 else if(d.op==='no'){if(pTracked(pSentInv,m.peer)){pSentInv.delete(m.peer);msg('Personen är redan i en grupp')}}}
PANELS.pinv=T2=>{T2.textContent='Gruppinbjudan';if(!pinv){askDone();return}pnlB.append(Pp(pinv.n+' bjuder in dig i en grupp. I grupp delar ni erfarenhet och har en egen chattkanal.',''),el('div',{className:'row'},
 Bt('Gå med',()=>{if(pinv.until&&pinv.until<Date.now()){pinv=null;askDone();msg('Inbjudan har gått ut');return}pTrack(pSentAcc,pinv.from,{pid:pinv.pid});if(room)room.emit('party',{to:pinv.from,op:'acc',pid:pinv.pid,n:hero.name})?.catch(()=>{});P.party=null;pinv=null;askDone()},'gold'),Bt('Nej tack',()=>{pinv=null;askDone()})))};
let jreq=null;
PANELS.jreq=T2=>{T2.textContent='Gruppförfrågan';if(!jreq){askDone();return}pnlB.append(Pp(jreq.n+' vill gå med i din grupp.',''),el('div',{className:'row'},
 Bt('Bjud in',()=>{const q=peers.get(jreq.from),n=jreq.n;jreq=null;askDone();if(q)partyInvite(q);else msg(n+' är inte här längre')},'gold'),Bt('Nej tack',()=>{pRecvJreq.delete(jreq.from);if(room)room.emit('party',{to:jreq.from,op:'jno'})?.catch(()=>{});jreq=null;askDone()})))};
/* =================== guild (db) =================== */
let gUnsub=null,gData=null,gInv=null;
const guildLv=()=>gData?Math.min(20,Math.floor(Math.sqrt((gData.xp||0)/300))+1):0;
function guildSub(){if(gUnsub){gUnsub();gUnsub=null}gData=null;if(!db||!uid||!hero||!hero.guild)return;const gid=hero.guild.id;
 gUnsub=db.doc('guilds/'+gid).onSnapshot(s=>{if(!hero||!hero.guild||hero.guild.id!==gid)return;if(!s.exists){gData=null;/* död klanreferens (klanen raderad/upplöst): rensa så skapa-formuläret visas igen i stället för evigt "Hämtar klanen…" (Robin v717) */if(!s.metadata||!s.metadata.fromCache){hero.guild=null;dirty=1;try{save()}catch(e){}msg('Din gamla klan finns inte längre — grunda en ny här');if(pnlK==='soc'&&socTab==='guild')renderPnl()}return}const d=s.data()||{};const m={};for(const k in (d.m||{})){const v=d.m[k];if(v&&typeof v==='object')m[k]={n:clean(v.n).slice(0,16),r:v.r==='Mästare'?'Mästare':'Medlem',t:num(v.t)}}
  gData={n:clean(d.n).slice(0,20),o:String(d.o||''),m,xp:Math.max(0,num(d.xp)),g:Math.max(0,num(d.g)|0),bank:fixList(d.bank,40),up:Object.fromEntries(Object.keys(GUP).map(k=>[k,!!(d.up&&d.up[k])])),log:(Array.isArray(d.log)?d.log:[]).slice(-30).map(x=>clean(x).slice(0,90)),gq:d.gq&&typeof d.gq==='object'?{wk:String(d.gq.wk||''),k:Math.max(0,num(d.gq.k)|0)}:null};
  if(!m[uid]&&s.metadata&&!s.metadata.fromCache){hero.guild=null;gData=null;msg('Du är inte längre med i klanen');dirty=1}if(pnlK==='soc'&&socTab==='guild')renderPnl()},()=>{gUnsub=null})}
let guildCreating=false,guildDraft='',guildMsg='';
async function guildCreate(name){name=clean(name).slice(0,20);
 const fail=t=>{msg(t);return t};
 if(guildCreating)return fail('Grundar redan — vänta lite');
 if(hero&&hero.guild)return fail('Du är redan med i klanen '+hero.guild.n);
 if(name.length<3)return fail('Namnet måste ha minst 3 tecken');
 if(!db||!uid)return fail('Klaner kräver att du är inloggad (inte offline/gäst utan uppkoppling)');
 if(hero.gold<100)return fail('Det kostar 100 guld — du har '+hero.gold+', det saknas '+(100-hero.gold));
 guildCreating=true;
 /* permission-denied (Robin v718, online): reglerna kräver o == auth.uid.
    Hämta färsk auth-uid precis före skrivning (inloggning kan ha bytts
    sedan boot) och försök en gång till med nytt id vid denied. */
 try{const u=await cl.use('user');const fresh=u&&await u.id();if(fresh)uid=fresh}catch(e){}
 const attempt=async()=>{const id='g'+nid();await db.doc('guilds/'+id).set({n:name,o:uid,m:{[uid]:{n:hero.name,r:'Mästare',t:Date.now()}},xp:0,g:0,bank:[]});return id};
 try{let id;try{id=await attempt()}catch(e){if(!e||e.code!=='permission-denied')throw e;try{const u=await cl.use('user');const fresh=u&&await u.id();if(fresh)uid=fresh}catch(e2){}id=await attempt()}
 hero.gold-=100;hero.guild={id,n:name};guildSub();msg('Klanen '+name+' är grundad!');save();renderPnl();return null}catch(e){console.warn('guildCreate',e);const denied=e&&e.code==='permission-denied';return fail('Det gick inte att skapa klanen: '+((e&&e.code)||(e&&e.message)||'okänt fel')+(denied?'. Firestore-reglerna nekade skrivningen trots inloggning — reglerna i Firebase Console måste tillåta create på guilds med o = din uid (se firestore.rules).':'. Är du inloggad? Försök igen.'))}finally{guildCreating=false}}
async function guildJoin(id,n){if(!db||!uid)return;try{await db.doc('guilds/'+id).update({m:{[uid]:{n:hero.name,r:'Medlem',t:Date.now()}}});hero.guild={id,n};guildSub();msg('Välkommen till '+n+'!');save()}catch(e){msg('Det gick inte att gå med')}}
async function guildLeave(){if(!hero.guild||!db)return;const id=hero.guild.id;try{await db.doc('guilds/'+id).update({m:{[uid]:null}})}catch(e){}hero.guild=null;guildSub();msg('Du lämnade klanen');save();renderPnl()}
async function guildMod(fn){if(!db||!hero.guild)return false;const ref=db.doc('guilds/'+hero.guild.id);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return false}const s=await ref.get();if(!s.exists)return false;const d=s.data();const patch=fn(d);if(!patch)return false;await ref.update(patch);return true}catch(e){msg('Försök igen');return false}}
async function guildAddGold(gid,v){if(!db||!uid)return;const ref=db.doc('guilds/'+gid);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired)return;const s=await ref.get();if(s.exists)await ref.update({g:Math.max(0,num(s.data().g))+v})}catch(e){}}
setInterval(()=>{if(gxBuf>0&&hero&&hero.guild&&db){const v=gxBuf;gxBuf=0;guildMod(d=>({xp:Math.max(0,num(d.xp))+v}))}},60000);
/* =================== friends, duel, inspect, social events =================== */
/* Steg 2 (klient-fuskskydd): duell kräver samtycke åt båda hållen. dOut = utmaning JAG
   skickat (dacc accepteras bara mot den, inom DUEL_REQ_MS); dreq = utmaning jag fått
   (samma zon, högst 900 px — samma radie som duellen avbryts vid — och timeout).
   lak/pvpkill betalas bara för en död jag själv sett i presence (peerDeathSeen) efter
   att jag träffat avsändaren, en gång per observerad död + cooldown per avsändare.
   Meddelandet ensamt bevisar ingenting; presence är fortfarande avsändarstyrd, så en
   samarbetande alt eller fejkad död-flagga stoppas inte här — det kräver serverregler. */
const DUEL_REQ_MS=60000,DUEL_MS=300000,DUEL_R=900;
let dreq=null,dOut=null;const dReqCd=new Map(),pvpHits=new Map(),killPend=new Map(),killClaimed=new Map(),killCd=new Map();
const duelNear=q=>!!(q&&Z&&q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=DUEL_R);
function duelChallenge(q){if(!room||!q)return false;if(P.duel){msg('Du är redan i en duell');return false}
 if(!duelNear(q)){msg('Ni måste vara nära varandra i samma zon för att duellera');return false}
 dOut={to:q.id,n:q.n,at:Date.now()};room.emit('social',{to:q.id,op:'duel',n:hero.name}).catch(()=>{});return true}
function duelStart(id,n){P.duel={with:id,n:n,t0:Date.now(),safe0:safeAt(P.x,P.y)?1:0};dOut=null;dreq=null}
function duelWin(){if(!P.duel)return;msg('Du vann duellen mot '+P.duel.n+'!');cntAdd('duels');P.duel=null;snd('lvl')}
function duelTick(){if(!P.duel)return;if(P.duel.ar)return; /* arenaduell styrs av arEnd/arTick — spawnen är 1200 px isär, över DUEL_R, så avståndsgrinden får inte avbryta den */
 const q=peers.get(P.duel.with),now=Date.now();
 if(!q||q.z!==Z.z||Math.hypot(q.x-P.x,q.y-P.y)>DUEL_R){P.duel=null;msg('Duellen avbröts');return}
 if(P.duel.t0&&now-P.duel.t0>DUEL_MS){P.duel=null;msg('Duellen avbröts (tiden gick ut)');return}
 if(P.duel.endPend){if(q.dead||q.hp<=.01)duelWin();else if(now-P.duel.endPend>3000)P.duel.endPend=0}}
function notePvpHit(id){if(id)pvpHits.set(id,Date.now())}
/* Anropas från onPeers för varje peer: stämplar observerad död (alive->dead) och
   löser väntande lak/pvpkill som kom före presence-uppdateringen med döden. */
function peerDeathSeen(q){if(q.dead&&!q._pd)q.deadAt=Date.now();q._pd=!!q.dead;
 if(q.deadAt)for(const k of[...killPend.keys()]){const e=killPend.get(k);if(e.peer===q.id&&killClaim(e.kind,e.peer,e.data)!=='pend')killPend.delete(k)}}
function killClaim(kind,peer,d){const q=peers.get(peer),now=Date.now();
 if(!q||q.z!==Z.z)return false;
 if(kind==='lak'&&!laEnemy(q))return false;
 const hit=pvpHits.get(peer);if(!hit||now-hit>36000)return false; /* jag måste ha träffat avsändaren nyss */
 if(!q.deadAt||now-q.deadAt>10000)return'pend'; /* döden kanske inte hunnit synas i presence än */
 if(q.deadAt-hit>30000||hit-q.deadAt>2000)return false; /* träffen ska höra till den här döden */
 const key=kind+'|'+peer;
 if(killClaimed.get(key)===q.deadAt)return false; /* en gång per observerad död */
 if(now-(killCd.get(key)||0)<(kind==='lak'?5000:10000))return false;
 killClaimed.set(key,q.deadAt);killCd.set(key,now);
 if(kind==='lak'){laResult(true);return true}
 hero.honor+=15;hero.pvpk++;if(!hero.pvw||hero.pvw.w!==weekKey())hero.pvw={w:weekKey(),k:0};hero.pvw.k++;topK='';topWrite();MON=null;
 msg('Du besegrade '+q.n+' · +15 ära');
 if(inArena(P.x,P.y)){const opp=Math.max(0,Math.min(4000,num(q.ar,1500)));const E=1/(1+10**((opp-hero.ar)/400));hero.ar=Math.round(hero.ar+32*(1-E));msg('Seger! Arenarating: '+hero.ar)}
 if(q.by)claimBounty(q.by);dirty=1;return true}
function killMsg(kind,m){const r=killClaim(kind,m.peer,m.data||{});
 if(r==='pend')killPend.set(kind+'|'+m.peer,{kind:kind,peer:m.peer,data:m.data||{},at:Date.now()})}
setInterval(()=>{const now=Date.now();for(const[k,e]of[...killPend])if(now-e.at>6000||killClaim(e.kind,e.peer,e.data)!=='pend')killPend.delete(k)},500);
/* steg 2 (d) D-R10: guildinbjudan visas bara om avsändaren verkligen är med i guilden.
   Presence (gn/gid) ska stämma med inbjudan och medlemskapet verifieras mot guild-
   dokumentet (eller gData om vi själva är med i samma guild) med avsändarens auth-uid
   (m.by, som RTDB-reglerna binder till inloggningen) — inte mot namn i meddelandet. */
const ginvSeen=new Map();
async function ginvCheck(m,d){const gid=String(d.gid||''),gn=clean(d.gn).slice(0,20),n=clean(d.n).slice(0,16);
 if(!/^[A-Za-z0-9_-]{1,40}$/.test(gid)||!gn)return;
 const q=peers.get(m.peer);if(!q||q.bot||q.dummy||q.gn!==gn||(q.gid&&q.gid!==gid))return;
 const by=m.by||q.by;if(!by||(m.by&&q.by&&m.by!==q.by))return;
 let docN=gn;
 if(hero.guild&&hero.guild.id===gid&&gData&&gData.m&&gData.m[by])docN=gData.n||gn;
 else{if(!db)return;const now=Date.now();for(const [k,t] of ginvSeen)if(now-t>60000)ginvSeen.delete(k);
  const key=m.peer+':'+gid;if(now-(ginvSeen.get(key)||0)<5000||ginvSeen.size>=30)return;ginvSeen.set(key,now);
  try{const s=await db.doc('guilds/'+gid).get();if(!s.exists)return;const gd=s.data()||{};if(!(gd.m&&gd.m[by]))return;docN=clean(gd.n).slice(0,20)||gn}catch(e){return}}
 if(!hero)return;gInv={gid,gn:docN,n,until:Date.now()+300000};openPnl('ginv')}
function onSocial(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;if(d.op==='lak'){killMsg('lak',m);return}if(d.op==='gwk'){const q=peers.get(m.peer);if(q&&gwOn(q)){onGwKill();msg('Seger i klankriget!')}return}
 if(d.op==='ginv'){ginvCheck(m,d)}
 else if(d.op==='duel'){const q=peers.get(m.peer),now=Date.now();
  if(P.duel){if(room)room.emit('social',{to:m.peer,op:'dno'}).catch(()=>{});return}
  if(!duelNear(q)||P.dead>0)return; /* annan zon / för långt bort: ingen popup */
  if(dreq&&now-dreq.at<=DUEL_REQ_MS&&dreq.from!==m.peer)return; /* en väntande utmaning i taget */
  if(now-(dReqCd.get(m.peer)||0)<10000)return; /* popup-spam från samma avsändare */
  dReqCd.set(m.peer,now);dreq={from:m.peer,n:q.n,at:now};openPnl('dreq')}
 else if(d.op==='dacc'){const q=peers.get(m.peer);
  if(P.duel||!dOut||dOut.to!==m.peer||Date.now()-dOut.at>DUEL_REQ_MS||!duelNear(q))return; /* bara svar på MIN utmaning */
  duelStart(m.peer,q.n);msg('Duell mot '+P.duel.n+'! Den som först når 1 liv förlorar')}
 else if(d.op==='dend'){if(!P.duel||P.duel.ar||P.duel.with!==m.peer)return;const q=peers.get(m.peer);
  /* Motståndaren ska synas vid ~1 liv (presence-hp är andel, avrundad till 0,00/0,01)
     eller död. Annars vänta max 3 s på presence (duelTick) — fullt liv = ingen vinst. */
  if(q&&(q.dead||q.hp<=.01))duelWin();else P.duel.endPend=Date.now()}
 else if(d.op==='dno'){if(dOut&&dOut.to===m.peer){dOut=null;msg('Personen är upptagen')}}}
function duelLost(){if(!P.duel)return;if(room)room.emit('social',{to:P.duel.with,op:'dend'}).catch(()=>{});msg('Du förlorade duellen mot '+P.duel.n);P.duel=null}
PANELS.ginv=T2=>{T2.textContent='Klaninbjudan';if(!gInv){askDone();return}pnlB.append(Pp(gInv.n+' bjuder in dig till klanen '+gInv.gn+'.',''),el('div',{className:'row'},Bt('Gå med',()=>{if(hero.guild){msg('Lämna din klan först');return}const g2=gInv;gInv=null;askDone();guildJoin(g2.gid,g2.gn)},'gold'),Bt('Nej tack',()=>{gInv=null;askDone()})))};
PANELS.dreq=T2=>{T2.textContent='Duell';if(!dreq){askDone();return}pnlB.append(Pp(dreq.n+' utmanar dig på duell. Ingen dör, den som når 1 liv förlorar.',''),el('div',{className:'row'},Bt('Anta',()=>{const r=dreq;if(!r||Date.now()-r.at>DUEL_REQ_MS||P.duel||!duelNear(peers.get(r.from))){dreq=null;askDone();msg('Utmaningen har gått ut eller motståndaren är för långt bort');return}if(room)room.emit('social',{to:r.from,op:'dacc'})?.catch(()=>{});duelStart(r.from,r.n);askDone();msg('Duell! Kämpa!')},'gold'),Bt('Nej tack',()=>{if(room)room.emit('social',{to:dreq.from,op:'dno'})?.catch(()=>{});dreq=null;askDone()})))};
function gearScore(){let s=0;for(const k of SLOTS){const it=hero.eq[k];if(it)s+=Math.round(it.lv*(1+it.r*.25)+(it.up||0)*3)}return s}
function inspectData(){return{gs:gearScore(),sp:specOf()?specOf().n:'',gu:hero.guild?hero.guild.n:'',ac:achPts(),ar:hero.ar,eq:SLOTS.map(k=>{const it=hero.eq[k];return it?[k,iname(it).slice(0,30),it.r,it.lv]:null}).filter(Boolean)}}
PANELS.plr=T2=>{const q=peers.get(plrSel);if(!q){T2.textContent='Spelare';pnlB.append(Pp('Spelaren är inte här längre.'));return}T2.textContent=dispName(q.n,q.lk.ti);const iv=q.iv||{};
 pnlB.append(Pp(RC[q.r].n+' '+CL[q.c].n+' · nivå '+q.l+' · '+FAN[q.fa]+(iv.gu?' · <'+iv.gu+'>':'')+(iv.sp?' · '+iv.sp:''),''));
 const bts=[Bt('Handla',()=>{closePnl();tradeReq(q)}),Bt('Bjud in i grupp',()=>partyInvite(q)),...(isFrGu(q)?[Bt('Gå med i grupp',()=>partyJoinReq(q),'gold')]:[]),...(q.z!==Z.z?[Bt('Res dit',()=>peerTravel(q),'gold')]:[]),Bt('Utmana till duell',()=>{if(duelChallenge(q))msg('Utmanade '+q.n)}),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()})];
 if(hero.guild)bts.push(Bt('Bjud in i klan',()=>{if(!room)return;room.emit('social',{to:q.id,op:'ginv',gid:hero.guild.id,gn:hero.guild.n,n:hero.name}).catch(()=>{});msg('Bjöd in '+q.n+' till klanen')}));
 if(q.by&&!hero.fr.some(f=>f.u===q.by))bts.push(Bt('Lägg till vän',()=>{hero.fr.push({u:q.by,n:q.n});msg(q.n+' är nu din vän');dirty=1;renderPnl()}));
 pnlB.append(el('div',{className:'row'},...bts));
 pnlB.append(H3('Inspektera · gearscore '+(iv.gs||0)),kv([['Arenarating',iv.ar||1500],['Prestationspoäng',iv.ac||0]]),el('div',{className:'list',style:'margin-top:8px'},...(iv.eq||[]).map(e=>LI(e[1],SLN[e[0]]+' · nivå '+e[3],RAR[e[2]]?RAR[e[2]].c:''))));
 if(q.by&&db){const inp=el('input',{type:'number',inputMode:'numeric',min:10,value:'100',style:'width:120px'});pnlB.append(H3('Sätt pris på huvudet'),Pp('Den som besegrar '+q.n+' i PvP får guldet.'),el('div',{className:'row'},inp,Bt('Sätt pris',()=>placeBounty(q,Math.max(10,num(inp.value)|0)),'red')))}};
/* =================== bounty (db) =================== */
let bList=[],bLoadT=0;
async function placeBounty(q,amt){if(!db||!uid||!q.by)return;if(hero.gold<amt){msg('Inte nog med guld');return}const ref=db.doc('bounty/b'+hash(q.by));
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;await ref.set({tn:q.n,g:(d?Math.max(0,num(d.g)|0):0)+amt,t:Date.now()});hero.gold-=amt;msg('Pris satt på '+q.n+': '+amt+' guld');save()}catch(e){msg('Det gick inte')}}
/* Lokalt dödsbevis: tidpunkt då målets död observerades här via presence (onPeers).
   claimBounty kräver ett färskt bevis — ett förfalskat pvpkill-event räcker inte.
   Beviset säger inte vem som dödade (presence har ingen killer), så samarbete med
   målet självt kan inte stoppas klient-side; det kräver serverregler (steg 3). */
const bProof=new Map();
function bNoteDeath(by){if(by){bProof.set(String(by),Date.now());if(bProof.size>64)bProof.delete(bProof.keys().next().value)}}
async function claimBounty(by){if(!db||!uid||!by)return;const start=Date.now();let t=bProof.get(String(by));
 /* pvpkill kommer oftast före presence-uppdateringen med dead-flaggan: vänta kort på beviset */
 for(let i=0;!(t&&t>=start-10000)&&i<24;i++){await new Promise(r=>setTimeout(r,250));t=bProof.get(String(by))}
 if(!(t&&t>=start-10000))return;
 const ref=db.doc('bounty/b'+hash(by));try{const s0=await ref.get();if(!s0.exists)return;const a=await ref.acquire({holder:uid+':'+nid(),ttlMs:4000});if(!a.acquired)return;const s=await ref.get();if(!s.exists)return;const g2=Math.max(0,num(s.data().g)|0);await ref.delete();bProof.delete(String(by));hero.gold+=g2;msg('Du tog priset på huvudet: '+g2+' guld!');snd('coin');save()}catch(e){}}
function bountyList(box){if(!db){box.append(Pp('Prislistan kräver inloggning.'));return}if(performance.now()-bLoadT>15000){bLoadT=performance.now();db.collection('bounty').limit(30).get().then(s=>{bList=s.docs.map(d=>{const v=d.data()||{};return{n:clean(v.tn).slice(0,16),g:Math.max(0,num(v.g)|0)}}).filter(x=>x.g>0).sort((a,b)=>b.g-a.g);if(pnlK==='pvpv')renderPnl()}).catch(()=>{})}
 if(!bList.length)box.append(Pp('Inga priser just nu. Sätt ett pris via en spelares alternativ.'));else box.append(el('div',{className:'list'},...bList.map(b=>LI(b.n,b.g+' guld','#ff7a7a'))))}
/* =================== fort (helv) =================== */
let fortD=null;
async function fortLoad(){if(!db)return null;try{const s=await db.doc('fort/helv').get();fortD=s.exists?{g:String(s.data().g||''),gn:clean(s.data().gn).slice(0,20),t:num(s.data().t)}:null}catch(e){}fortMine=!!(fortD&&hero&&hero.guild&&fortD.g===hero.guild.id);recalc();return fortD}
async function fortTax(){const f=await fortLoad();if(!f||!f.g||(hero.guild&&hero.guild.id===f.g)||hero.gold<5)return;hero.gold-=5;guildAddGold(f.g,5);msg('Tull till '+f.gn+': 5 guld');dirty=1}
function fortStart(){if(!hero.guild){msg('Du behöver en klan');return}if(!db){msg('Kräver inloggning');return}if(fortD&&fortD.g===hero.guild.id){msg('Din klan äger redan fortet');return}chan={k:'fort',t:30,m:30,x:P.x,y:P.y};msg('Erövrar fortet… stå kvar i 30 sekunder')}
async function fortDone(){try{await db.doc('fort/helv').set({g:hero.guild.id,gn:hero.guild.n,t:Date.now()});msg(hero.guild.n+' äger nu Askfortet!');cntAdd('fort');fortLoad()}catch(e){msg('Det gick inte')}}
/* =================== battleground =================== */
let bgL=null,bgS=null,bgLast=null;
const bgTeam=()=>P.party?P.party.id:myLab;
const bgEnemy=q=>!!q&&!inParty(q.id)&&(q.bt||q.id)!==bgTeam();
const bgOk=b=>!!(b&&Array.isArray(b.p)&&b.p.length===3&&b.p.every(x=>x&&typeof x==='object')&&b.s&&typeof b.s==='object');
const bgOut=L=>({p:L.p.map(x=>({o:String(x.o||'').slice(0,60),v:Math.round(x.v)})),s:Object.fromEntries(Object.entries(L.s).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([k,v])=>[k,Math.floor(v)])),w:L.w,k:L.k});
function bgUpdate(dt){const ps=[{t:bgTeam(),x:P.x,y:P.y,dead:P.dead>0}];for(const q of peers.values())if(q.z==='bg')ps.push({id:q.id,t:q.bt||q.id,x:q.x,y:q.y,dead:q.dead});
 const lid=[myLab,...ps.slice(1).map(p=>p.id)].filter(id=>!String(id).startsWith('bot:')).sort()[0];
 if(lid===myLab){if(!bgL)bgL=bgOk(bgS)&&bgS.k?{p:bgS.p.map(x=>({o:x.o,v:+x.v||0})),s:Object.assign({},bgS.s),w:bgS.w,k:bgS.k,wt:10}:{p:[0,0,0].map(()=>({o:'',v:0})),s:{},w:'',k:Date.now(),wt:0};
  if(bgL.w){bgL.wt-=dt;if(bgL.wt<=0)bgL={p:[0,0,0].map(()=>({o:'',v:0})),s:{},w:'',k:Date.now(),wt:0}}
  else{Z.bgp.forEach((pt,i)=>{const c={};for(const p of ps){if(p.dead)continue;if(Math.hypot(p.x-pt.x,p.y-pt.y)<3.5*T)c[p.t]=(c[p.t]||0)+1}
    const e=Object.entries(c).sort((x,y)=>y[1]-x[1]);if(!e.length||(e[1]&&e[1][1]===e[0][1]))return;const t=e[0][0],X=bgL.p[i];
    if(X.o===t)X.v=Math.min(100,X.v+20*dt);else if(X.v>0)X.v=Math.max(0,X.v-20*dt);else{X.o=t;X.v=20*dt}});
   for(const X of bgL.p)if(X.o&&X.v>=100)bgL.s[X.o]=(bgL.s[X.o]||0)+dt*2;
   for(const k in bgL.s)if(bgL.s[k]>=300){bgL.w=k;bgL.wt=15;break}}
  bgS=bgOut(bgL)}
 else{bgL=null;const q=[...peers.values()].find(q=>q.id===lid);if(q&&bgOk(q.bgs))bgS=q.bgs;else bgS=null}
 if(bgS&&bgS.w&&bgS.k!==bgLast){if(bgLast!==null||true){bgLast=bgS.k;if(bgS.w===bgTeam()){hero.honor+=60;cntAdd('bgw');msg('Seger på Slagfältet! +60 ära');snd('lvl')}else{hero.honor+=20;msg('Förlust. +20 ära')}dirty=1}}}
/* =================== leaderboards, achievements =================== */
let topK='',topData={},topLoadT={};
const achPts=()=>hero?hero.ach.reduce((s,id)=>{const a=ACH.find(x=>x[0]===id);return s+(a?a[3]:0)},0):0;
function checkAch(){for(const a of ACH){if(hero.ach.includes(a[0]))continue;let ok=false;try{ok=a[4](hero)}catch(e){}if(ok){hero.ach.push(a[0]);msg('Prestation: '+a[1]+' (+'+a[3]+')');snd('lvl');dirty=1}}}
async function topWrite(){if(!db||!uid||!hero)return;const d={u:uid,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,g:hero.gold,pv:hero.pvpk,ar:hero.ar,a1:hero.ar1&&(hero.ar1.w+hero.ar1.l)>0?hero.ar1.r|0:0,ap:hero.ar1?hero.ar1.pve|0:0,ac:achPts(),rt:hero.cnt.rt||0,rf:hero.riftBest||0,rs:hero.x10&&hero.x10.rsk===monthKey()?hero.x10.rsb|0:0,rsk:monthKey(),tw:hero.x11?hero.x11.twb|0:0,la:hero.x11?hero.x11.lar|0:0,ks:hero.cnt.ksRec|0,pw:pvpWeek(),pwk:weekKey(),gu:hero.guild?hero.guild.n:''};const k=JSON.stringify(d);if(k===topK)return;topK=k;d.t=Date.now();try{await db.doc('top/h'+hash(uid+':'+hero.id)).set(d)}catch(e){}}
setInterval(()=>{if(hero)topWrite()},120000);
function topLoad(f){if(!db)return;if(performance.now()-(topLoadT[f]||-1e9)<20000)return;topLoadT[f]=performance.now();
 const q=f==='rt'?db.collection('top').where('rt','>',0).orderBy('rt','asc').limit(20):db.collection('top').orderBy(f,'desc').limit(20);
 q.get().then(s=>{topData[f]=s.docs.map(d=>{const v=d.data()||{};return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}});if(pnlK==='soc'&&socTab==='top')renderPnl()}).catch(()=>{topData[f]=[]})}
const TOPF={l:'Nivå',g:'Guld',pv:'PvP-segrar',ar:'Arenarating',ac:'Prestationer',rt:'Snabbaste raid',rf:'Högsta rift'};
PANELS.soc=T2=>{T2.textContent='Socialt';pnlB.append(tabs(socTab,[['van','Vänner'],['grp','Grupp'],['guild','Klan'],['top','Topplista'],['ach','Prestationer']],k=>socTab=k));
 if(socTab==='van'){if(!hero.fr.length)pnlB.append(Pp('Inga vänner ännu. Gå fram till en spelare och välj "Lägg till vän".'));
  pnlB.append(el('div',{className:'list'},...hero.fr.map(f=>{const q=[...peers.values()].find(x=>x.by===f.u);return LI(f.n,q?'Online · '+ZN[q.z]:'Offline',q?'#7dff9a':'#7a6a5a',...(q?[Bt('Res dit',()=>{if(performance.now()-P.lastAct<5000){msg('Inte i strid');return}if((q.bz||q.z)==='bg'){travel('bg',{bgInst:q.ri||undefined})}else if(q.z==='raid'||isDung(q.z)){travel(q.z)}else travel(q.z,{x:q.x+40,y:q.y});closePnl()},'gold'),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()})]:[]),Bt('Ta bort',()=>{hero.fr=hero.fr.filter(x=>x!==f);dirty=1;renderPnl()}))})))}
 else if(socTab==='grp'){if(!P.party)pnlB.append(Pp('Du är inte i en grupp. Gå fram till en spelare och välj "Bjud in i grupp". Upp till 5 i en grupp, ni delar erfarenhet.'));
  else{pnlB.append(el('div',{className:'list'},...P.party.mem.map(x=>{const q=peers.get(x.p);return LI(x.n+(x.p===P.party.lead?' · ledare':''),x.p===myLab?'Du':q?ZN[q.z]+' · nivå '+q.l:'Inte här','',...(P.party.lead===myLab&&x.p!==myLab?[Bt('Sparka',()=>{P.party.mem=P.party.mem.filter(y=>y!==x);if(room)room.emit('party',{to:x.p,op:'dis',pid:P.party.id}).catch(()=>{});partyBroadcast();if(P.party.mem.length<=1)P.party=null;renderPnl()})]:[]))})),el('div',{className:'row'},Bt('Lämna gruppen',()=>{partyLeave();renderPnl()},'red')))}}
 else if(socTab==='guild'){if(!hero.guild){const inp=el('input',{maxLength:20,placeholder:'Klanens namn',value:guildDraft,enterkeyhint:'done'});inp.addEventListener('input',()=>guildDraft=inp.value);
   const go=async()=>{guildDraft=inp.value;guildMsg='Grundar klanen…';renderPnl();const err=await guildCreate(guildDraft);guildMsg=err||'';if(!err)guildDraft='';else try{addChat('s','System',err)}catch(e){}renderPnl()};
   inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
   pnlB.append(Pp('Du är inte med i en klan. Grunda en egen för 100 guld (du har '+hero.gold+' guld), eller be någon bjuda in dig.'+(hero.gold<100?' Du behöver '+(100-hero.gold)+' guld till.':'')),inp);
   /* feltexten MÅSTE stå i panelen: msg() ligger i HUD (z5) bakom panelen (z35) och syns aldrig medan panelen är öppen — Robin såg ingenting hända i v717 */
   if(guildMsg)pnlB.append(el('p',{textContent:guildMsg,style:'color:#ff9a6a;font-weight:700;margin:8px 0'}));
   pnlB.append(el('div',{className:'row'},Bt(guildCreating?'Grundar…':'Grunda klan · 100 guld',go,'gold',!db||guildCreating)));
   if(!db||!uid)pnlB.append(Pp('Klaner kräver att du är inloggad.'));return}
  if(!gData){pnlB.append(Pp('Hämtar klanen <'+hero.guild.n+'>…'),el('div',{className:'row'},Bt('Klanen laddas inte — kontrollera',async()=>{try{const s=await db.doc('guilds/'+hero.guild.id).get();const d=s.exists?s.data()||{}:null;if(!d||!(d.m&&d.m[uid])){hero.guild=null;gData=null;dirty=1;save();guildMsg='Den gamla klanen fanns inte längre (eller du är inte medlem) — grunda en ny här.';renderPnl()}else guildSub()}catch(e){guildMsg='Det gick inte att kontrollera klanen: '+((e&&e.code)||'okänt fel');renderPnl()}})));guildSub();return}const mem=Object.entries(gData.m),lv=guildLv(),isO=gData.o===uid;
  pnlB.append(H3('<'+gData.n+'> · nivå '+lv),Pp('+'+Math.min(10,lv)+' % erfarenhet för alla medlemmar. Klanens guld: '+gData.g+(fortD&&fortD.g===hero.guild.id?' · äger Askfortet (+5 % skada i Brandgapet)':'')));
  pnlB.append(H3('Medlemmar ('+mem.length+')'),el('div',{className:'list'},...mem.map(([u,v])=>{const on=[...peers.values()].some(q=>q.by===u)||u===uid;return LI(v.n+' · '+v.r,on?'Online':'Offline',on?'#7dff9a':'',...(isO&&u!==uid?[Bt('Sparka',()=>{db.doc('guilds/'+hero.guild.id).update({m:{[u]:null}}).catch(()=>{})})]:[]))})));
  const gi=el('input',{type:'number',inputMode:'numeric',min:1,value:'50',style:'width:110px'});pnlB.append(H3('Klanbanken'),el('div',{className:'row',style:'margin-top:0'},gi,Bt('Sätt in guld',async()=>{const v=Math.max(1,num(gi.value)|0);if(hero.gold<v)return;if(await guildMod(d=>({g:Math.max(0,num(d.g))+v,log:glogAdd(d,'satte in '+v+' guld')}))){hero.gold-=v;dirty=1;renderPnl()}}),Bt('Ta ut guld',async()=>{const v=Math.max(1,num(gi.value)|0);if(!isO){msg('Bara klanledaren kan ta ut guld');return}let ok=0;if(await guildMod(d=>{if(num(d.g)<v)return null;ok=1;return{g:num(d.g)-v,log:glogAdd(d,'tog ut '+v+' guld')}})&&ok){hero.gold+=v;dirty=1;renderPnl()}})));
  pnlB.append(Pp('Tryck på ett föremål i klanbanken för att ta ut det, eller i väskan för att sätta in det.'),bagGrid(async it=>{sel=null;if(hero.bag.length>=BAG){msg('Väskan är full');return}let got=null;if(await guildMod(d=>{const b=fixList(d.bank,40);const i=b.findIndex(x=>x.id===it.id);if(i<0)return null;got=b.splice(i,1)[0];return{bank:b,log:glogAdd(d,'tog '+got.n)}})&&got){hero.bag.push(got);dirty=1;save()}},null,gData.bank,40));
  pnlB.append(H3('Väska'),bagGrid(async it=>{sel=null;if(it.s==='pet'&&false)return;const copy=JSON.parse(JSON.stringify(it));hero.bag=hero.bag.filter(x=>x.id!==it.id);if(!(await guildMod(d=>{const b=fixList(d.bank,40);if(b.length>=40)return null;b.push(copy);return{bank:b,log:glogAdd(d,'satte in '+copy.n)}}))){hero.bag.push(it);msg('Det gick inte')}dirty=1;save();renderPnl()}));
  pnlB.append(el('div',{className:'row'},Bt('Lämna klanen',guildLeave,'red')))}
 else if(socTab==='top'){pnlB.append(tabs(topTab,Object.entries(TOPF),k=>topTab=k));if(!db){pnlB.append(Pp('Topplistan kräver inloggning.'));return}topLoad(topTab);const L=topData[topTab];
  if(!L){pnlB.append(Pp('Hämtar…'));return}if(!L.length)pnlB.append(Pp('Ingen på listan ännu.'));
  pnlB.append(el('div',{className:'list'},...L.map((r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:topTab==='rt'?Math.floor(r.v/60000)+':'+String(Math.floor(r.v/1000)%60).padStart(2,'0'):topTab==='l'?Math.floor(r.v):topTab==='ap'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))})))))}
 else{pnlB.append(Pp('Poäng: '+achPts()+' · '+hero.ach.length+'/'+ACH.length+' klara'),el('div',{className:'list'},...ACH.map(a=>{const ok=hero.ach.includes(a[0]);return LI(a[1]+' · '+a[3],a[2],ok?'#f2d04a':'#7a6a5a')})))}};

/* =================== auction house (db) =================== */
let db=null,uid=null,ahList=[],ahUnsub=null,ahLoad=1,ahKey='',ahMat='jarn';
/* Dataminskning steg 3 (v621, Robin 2026-12-15): auktionshus-lyssnaren
   (upp till 400 dokument, varje ändring globalt) står bara på när panelen
   är öppen eller spelaren är i Kronstad (marknadsstånden + sålt-notiser).
   ahList behålls cachad så panelen visar senaste listan direkt vid öppning
   medan färska data hämtas; ahSeen gör att sålt-notiser ändå kommer. */
function ahStop(){if(ahUnsub){try{ahUnsub()}catch(e){}ahUnsub=null}}
function ahInit(){if(!db||!uid||ahUnsub)return;ahUnsub=db.collection('ah').limit(400).onSnapshot(s=>{const first=ahLoad;ahLoad=0;if(first)ahKey='-';
 ahList=s.docs.map(d=>{const v=d.data()||{};const mt=v.mt&&MATN[v.mt.m]?{m:v.mt.m,q:Math.max(1,Math.min(999,num(v.mt.q)|0))}:null;return{id:d.id,s:String(v.s||''),sn:clean(v.sn).slice(0,16)||'Någon',it:mt?null:fixItem(v.it),mt,p:Math.max(1,Math.min(1e7,num(v.p,1)|0)),t:num(v.t),sold:!!v.sold}}).filter(l=>l.it||l.mt);ahNotify(first);
 const k=JSON.stringify(ahList);if(k===ahKey)return;ahKey=k;updatePlots();if(pnlK==='ah'&&ahTab!=='salj')renderPnl()},()=>{ahUnsub=null;ahLoad=0;if(pnlK==='ah')renderPnl()})}
function updatePlots(){const z=ZONES.stad;if(!z)return;for(const p of z.plots)p.seller='';const sellers=[...new Set(ahList.filter(l=>!l.sold).map(l=>l.s))];for(const s of sellers){const i=hash(s)%z.plots.length;for(let k=0;k<z.plots.length;k++){const p=z.plots[(i+k)%z.plots.length];if(!p.seller){p.seller=s;p.sn=(ahList.find(l=>l.s===s)||{}).sn||'Någon';break}}}}
const lname=l=>l.mt?l.mt.q+' × '+MATN[l.mt.m]:iname(l.it);
PANELS.ah=T2=>{T2.textContent=ahSeller?'Marknadsstånd':'Auktionshuset';
 if(!db||!uid){pnlB.append(Pp('Auktionshuset behöver att du är inloggad på Claude och har sidan delad med dig som deltagare.',''));return}
 ahInit();pnlB.append(Pp('Guld: '+hero.gold+' · huset tar 5 % av försäljningen. Dina varor syns också i ett stånd på Marknaden i Kronstad.'));
 if(!ahSeller)pnlB.append(tabs(ahTab,[['kop','Köp'],['salj','Sälj'],['mina','Mina auktioner'],['ord','Köpordrar']],k=>ahTab=k));
 if(ahLoad){pnlB.append(Pp('Hämtar auktioner…'));return}
 if(ahTab==='kop'||ahSeller){
  pnlB.append(ahSearch());if(!ahSeller)pnlB.append(tabs(ahSlot,[['alla','Alla'],...SLOTS.map(k=>[k,SLN[k]]),['pet','Husdjur'],['mat','Material']],k=>ahSlot=k));
  const L=ahList.filter(l=>ahMatch(l)&&!l.sold&&l.s!==uid&&(!ahSeller||l.s===ahSeller)&&(ahSeller||ahSlot==='alla'||(ahSlot==='mat'?!!l.mt:l.it&&l.it.s===ahSlot))).sort((a,b)=>b.t-a.t).slice(0,60);
  if(ahSeller){const mine=ahSeller===uid;pnlB.append(H3((ahList.find(l=>l.s===ahSeller)||{}).sn+'s stånd'));if(mine)pnlB.append(Pp('Det här är ditt stånd.'))}
  if(!L.length)pnlB.append(Pp('Inget till salu just nu.'));
  pnlB.append(el('div',{className:'list'},...L.map(l=>LI(lname(l),l.mt?'Material':SLN[l.it.s]+' · nivå '+l.it.lv+' · '+(statLines(l.it).join(', ')||'')+' · säljs av '+l.sn,l.mt?'#c9f2a0':RAR[l.it.r].c,Bt(l.p+' guld',()=>ahBuy(l),'gold',hero.gold<l.p)))))}
 else if(ahTab==='salj'){
  pnlB.append(H3('Sälj ett föremål ur väskan'),bagGrid());
  if(sel){const it=sel;const inp=el('input',{type:'number',inputMode:'numeric',min:1,value:String(Math.max(it.v*2,10)),style:'width:130px'});pnlB.append(itemDetail(it,[inp,Bt('Lägg ut',()=>ahSell({it},Math.max(1,Math.min(1e7,num(inp.value)|0))),'gold')]))}
  const ms=Object.keys(MATN).filter(k=>hero.mat[k]>0);pnlB.append(H3('Sälj material'));
  if(!ms.length)pnlB.append(Pp('Du har inga material.'));else{if(!ms.includes(ahMat))ahMat=ms[0];const sl=el('select',{style:'min-height:44px;font-size:16px;background:#0f0a0a;color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:0 8px'});for(const k of ms){const o=el('option',{value:k,textContent:MATN[k]+' ('+hero.mat[k]+')'});if(k===ahMat)o.selected=true;sl.append(o)}sl.onchange=()=>{ahMat=sl.value};
   const qi=el('input',{type:'number',inputMode:'numeric',min:1,value:'5',style:'width:80px'}),pi=el('input',{type:'number',inputMode:'numeric',min:1,value:'50',style:'width:100px'});
   pnlB.append(el('div',{className:'row',style:'margin-top:0'},sl,el('span',{textContent:'Antal'}),qi,el('span',{textContent:'Pris'}),pi,Bt('Lägg ut',()=>{const q=Math.max(1,num(qi.value)|0);if((hero.mat[ahMat]||0)<q){msg('Du har inte så många');return}ahSell({mt:{m:ahMat,q}},Math.max(1,Math.min(1e7,num(pi.value)|0)))},'gold')));ahHistShow('m:'+ahMat)}}
 else if(ahTab==='ord')pOrders();
 else{const mine=ahList.filter(l=>l.s===uid);if(!mine.length)pnlB.append(Pp('Du har inget ute på auktion.'));
  pnlB.append(el('div',{className:'list'},...mine.map(l=>LI(lname(l),l.sold?'Såld för '+l.p+' guld':'Till salu för '+l.p+' guld',l.mt?'#c9f2a0':RAR[l.it.r].c,l.sold?Bt('Hämta '+Math.floor(l.p*.95)+' guld',()=>ahCollect(l),'gold'):Bt('Ta tillbaka',()=>ahCancel(l))))))}};
let ahBusy=0;
async function ahBuy(l){if(ahBusy)return;if(hero.gold<l.p){msg('Inte nog med guld');return}if(l.it&&hero.bag.length>=BAG){msg('Väskan är full');return}ahBusy=1;const ref=db.collection('ah').doc(l.id);
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Någon annan köper just nu');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.sold){msg('Redan såld');return}
  const p=Math.max(1,num(d.p,1)|0);if(hero.gold<p)return;
  if(d.mt&&MATN[d.mt.m]){const q=Math.max(1,Math.min(999,num(d.mt.q)|0));await ref.update({sold:1,b:uid});hero.gold-=p;hero.mat[d.mt.m]=(hero.mat[d.mt.m]||0)+q;msg('Köpt: '+q+' '+MATN[d.mt.m]);ahHistAdd('m:'+d.mt.m,p/q)}
  else{const it=fixItem(d.it);if(!it)return;await ref.update({sold:1,b:uid});hero.gold-=p;it.id=nid();bagAdd(it);msg('Köpt: '+it.n);ahHistAdd('i:'+it.s+'|'+it.r,p)}save()}
 catch(e){msg('Köpet gick inte igenom')}finally{ahBusy=0;renderPnl()}}
async function ahSell(o,p){if(ahBusy)return;ahBusy=1;const doc={s:uid,sn:hero.name,p,t:Date.now(),sold:0,b:''};
 if(o.it){hero.bag=hero.bag.filter(x=>x.id!==o.it.id);doc.it=JSON.parse(JSON.stringify(o.it))}else{hero.mat[o.mt.m]-=o.mt.q;doc.mt=o.mt}sel=null;
 try{await db.collection('ah').doc().set(doc);msg('Utlagd för '+p+' guld');save()}
 catch(e){if(o.it)hero.bag.push(o.it);else hero.mat[o.mt.m]+=o.mt.q;msg(e&&e.code==='quota_exceeded'?'Auktionshuset är fullt':'Det gick inte att lägga ut')}finally{ahBusy=0;renderPnl()}}
async function ahCollect(l){if(ahBusy)return;ahBusy=1;try{const ref=db.collection('ah').doc(l.id);
 /* Unik hållare per försök: bryggans acquire släpper igenom samma holder-sträng,
    så holder=uid skulle låta samma konto på två enheter hämta dubbelt (E4). */
 const a=await ref.acquire({holder:uid+':'+nid(),ttlMs:4000});if(!a.acquired){msg('Försök igen');return}
 const s=await ref.get();const d=s.exists?s.data():null;if(!d||!d.sold||d.s!==uid)return;await ref.delete();const g2=Math.floor(Math.max(1,num(d.p,1)|0)*.95);hero.gold+=g2;msg('+'+g2+' guld');save()}catch(e){msg('Försök igen')}finally{ahBusy=0;renderPnl()}}
async function ahCancel(l){if(ahBusy)return;if(l.it&&hero.bag.length>=BAG){msg('Väskan är full');return}ahBusy=1;const ref=db.collection('ah').doc(l.id);
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.sold||d.s!==uid){msg('Den hann säljas');return}await ref.delete();
  if(d.mt&&MATN[d.mt.m])hero.mat[d.mt.m]=(hero.mat[d.mt.m]||0)+Math.max(1,num(d.mt.q)|0);else{const it=fixItem(d.it);if(it)hero.bag.push(it)}save()}
 catch(e){msg('Försök igen')}finally{ahBusy=0;renderPnl()}}

/* =================== trade (room events) =================== */
let TR=null,treq=null,trPend=null;
/* Engångs-nonce per handel: req-sändaren skapar den, acc/offer/ok/x måste bära den,
   och den bränns vid avslut/avbrott. ok-hashen binder nonce + båda parterna + erbjudandena.
   OBS: detta stänger replay och oombedd acc, men INTE duplicering helt — mottagaren kan
   inte bevisa att givaren ägde bag-föremålen/guldet (q.iv visar bara eq, inte bag).
   En förfalskad klient kan fortfarande erbjuda påhittade föremål i en handel som
   mottagaren själv godkänner. Ägarskapsbevis kräver server-sidan (steg 3). */
const trDone=new Map(),trSeen=new Set();
const TR_TTL=180000,TR_REQ_TTL=60000;
function trNonce(){try{const a=new Uint8Array(12);crypto.getRandomValues(a);return[...a].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return nid()+nid()}}
function trPrune(){const n=Date.now();for(const[k,t]of trDone)if(n-t>TR_TTL*2)trDone.delete(k);while(trSeen.size>512)trSeen.delete(trSeen.values().next().value)}
function trNew(peer,name,tn){return{with:peer,name,mine:{ids:[],gold:0},theirs:{items:[],gold:0},myOk:'',thOk:'',tn,exp:Date.now()+TR_TTL}}
function tradeReq(q){if(!room){msg('Handel kräver att ni är uppkopplade');return}if(TR){msg('Du handlar redan');return}trPrune();const tn=trNonce();trPend={to:q.id,tn,exp:Date.now()+TR_REQ_TTL};
 room.emit('trade',{to:q.id,op:'req',n:hero.name,tn}).then(()=>msg('Frågade '+q.n+' om handel')).catch(()=>{if(trPend&&trPend.tn===tn)trPend=null;msg('Du får inte handla här')})}
function trSend(op,extra){if(room&&TR)room.emit('trade',Object.assign({to:TR.with,op,tn:TR.tn},extra||{})).catch(()=>{})}
function trOffer(){if(!TR)return;TR.myOk='';TR.thOk='';TR.exp=Date.now()+TR_TTL;trSend('offer',{items:TR.mine.ids.map(id=>hero.bag.find(i=>i.id===id)).filter(Boolean),gold:TR.mine.gold})}
function trHash(){const a={i:TR.mine.ids.slice().sort(),g:TR.mine.gold},b={i:TR.theirs.items.map(x=>x.id).sort(),g:TR.theirs.gold};return JSON.stringify({tn:TR.tn,p:[myLab,TR.with].sort(),o:myLab<TR.with?[a,b]:[b,a]})}
function trTry(){if(!TR)return;if(Date.now()>TR.exp){tradeCancel();msg('Handeln gick ut på tid');return}const h=trHash();if(TR.myOk===h&&TR.thOk===h){const mine=TR.mine.ids.map(id=>hero.bag.find(i=>i.id===id));if(mine.some(x=>!x)||hero.gold<TR.mine.gold||hero.bag.length-mine.length+TR.theirs.items.length>BAG){tradeCancel();msg('Handeln avbröts');return}
 const q=peers.get(TR.with),giver=(q&&q.by)||TR.with;
 hero.bag=hero.bag.filter(i=>!TR.mine.ids.includes(i.id));hero.gold+=TR.theirs.gold-TR.mine.gold;for(const it of TR.theirs.items){trSeen.add(giver+'|'+it.id);const c=fixItem(it);if(c){c.id=nid();bagAdd(c)}}msg('Handeln med '+TR.name+' är klar');trDone.set(TR.tn,Date.now());trPend=null;TR=null;closePnl();recalc();save()}}
function tradeCancel(silent){if(TR){trSend('x');trDone.set(TR.tn,Date.now())}TR=null;trPend=null;if(!silent){pnlK=null;pnl.hidden=true}}
function onTrade(m){const d=m.data||{};if(!d||d.to!==myLab||m.sameTab||!hero)return;const q=peers.get(m.peer);const tn=typeof d.tn==='string'?d.tn.slice(0,64):'';trPrune();
 if(d.op==='req'){if(TR||!tn||trDone.has(tn)||(treq&&treq.exp>Date.now()&&treq.from!==m.peer)){room.emit('trade',{to:m.peer,op:'x',tn}).catch(()=>{});return}treq={from:m.peer,n:clean(d.n).slice(0,16)||'Någon',tn,exp:Date.now()+TR_REQ_TTL};openPnl('treq')}
 else if(d.op==='acc'){/* bara svar på en req JAG skickade till just den här peer, med samma nonce, inom tid */
  if(TR||!trPend||trPend.to!==m.peer||!tn||tn!==trPend.tn||trPend.exp<Date.now()||trDone.has(tn))return;
  trPend=null;TR=trNew(m.peer,q?q.n:'Någon',tn);openPnl('trade')}
 else if(d.op==='x'&&!TR&&trPend&&trPend.to===m.peer&&tn===trPend.tn){trPend=null;msg('Handeln avböjdes')}
 else if(!TR||TR.with!==m.peer||tn!==TR.tn||trDone.has(tn))return;
 else if(Date.now()>TR.exp){trDone.set(TR.tn,Date.now());TR=null;if(pnlK==='trade'){pnlK=null;pnl.hidden=true}msg('Handeln gick ut på tid')}
 else if(d.op==='offer'){const items=(Array.isArray(d.items)?d.items:[]).slice(0,4).map(fixItem).filter(Boolean);const ids=items.map(x=>x.id);const giver=(q&&q.by)||m.peer;
  /* Ärlig ribba: q.iv.eq visar bara utrustade föremål (slot/namn/sällsynthet/nivå), inte väskan,
     så bag-föremål kan inte verifieras mot den utan att bryta normal handel. Det som KAN
     kontrolleras: inga dubbletter i samma erbjudande och inget föremåls-id som samma givare
     redan lämnat över i en avslutad handel (exakt replay). Nytt id varje gång går inte att stoppa här. */
  if(new Set(ids).size!==ids.length||ids.some(id=>trSeen.has(giver+'|'+id))){msg('Handeln avbröts: ogiltigt erbjudande');tradeCancel();return}
  TR.theirs={items,gold:Math.max(0,Math.min(100000000,num(d.gold)|0))};TR.myOk='';TR.thOk='';TR.exp=Date.now()+TR_TTL;if(pnlK==='trade')renderPnl()}
 else if(d.op==='ok'){TR.thOk=String(d.h||'');TR.exp=Date.now()+TR_TTL;if(pnlK==='trade')renderPnl();trTry()}
 else if(d.op==='x'){trDone.set(TR.tn,Date.now());TR=null;if(pnlK==='trade'){pnlK=null;pnl.hidden=true}msg('Handeln avbröts')}}
PANELS.treq=T2=>{T2.textContent='Handel';if(!treq){askDone();return}pnlB.append(Pp(treq.n+' vill handla med dig.',''),el('div',{className:'row'},
 Bt('Handla',()=>{const f=treq;treq=null;if(!f||f.exp<Date.now()||trDone.has(f.tn)){msg('Handelsförfrågan har gått ut');askDone();return}if(room)room.emit('trade',{to:f.from,op:'acc',tn:f.tn})?.catch(()=>{});TR=trNew(f.from,f.n,f.tn);askDone();openPnl('trade')},'gold'),
 Bt('Nej tack',()=>{if(room)room.emit('trade',{to:treq.from,op:'x',tn:treq.tn})?.catch(()=>{});treq=null;askDone()})))};
PANELS.trade=T2=>{if(!TR){closePnl();return}T2.textContent='Handel med '+TR.name;const h=trHash();
 pnlB.append(H3('Du ger (högst 4 föremål)'),bagGrid(it=>{const i=TR.mine.ids.indexOf(it.id);if(i>=0)TR.mine.ids.splice(i,1);else if(TR.mine.ids.length<4)TR.mine.ids.push(it.id);sel=null;trOffer()},it=>!TR.mine.ids.includes(it.id)));
 const gi=el('input',{type:'number',inputMode:'numeric',min:0,value:String(TR.mine.gold),style:'width:130px'});gi.onchange=()=>{TR.mine.gold=Math.max(0,Math.min(hero.gold,num(gi.value)|0));trOffer();renderPnl()};
 pnlB.append(el('div',{className:'row'},el('span',{textContent:'Guld:'}),gi),H3(TR.name+' ger'));
 if(!TR.theirs.items.length&&!TR.theirs.gold)pnlB.append(Pp('Inget ännu.'));
 pnlB.append(el('div',{className:'list'},...TR.theirs.items.map(it=>LI(iname(it),SLN[it.s]+' · nivå '+it.lv+' · '+statLines(it).join(', '),RAR[it.r].c)),...(TR.theirs.gold?[LI(TR.theirs.gold+' guld','','#f2d04a')]:[])));
 pnlB.append(Pp((TR.myOk===h?'Du har godkänt. ':'')+(TR.thOk===h?TR.name+' har godkänt.':'Väntar på att båda godkänner.'),'small','margin-top:10px'));
 pnlB.append(el('div',{className:'row'},Bt('Godkänn',()=>{TR.myOk=trHash();trSend('ok',{h:TR.myOk});renderPnl();trTry()},'gold',TR.myOk===h),Bt('Avbryt',()=>tradeCancel(),'red')))};

/* =================== chat form =================== */
const chatF=$('#chat'),chatIn=$('#chatIn');
function placeChat(){if(!document.body.classList.contains('pc')){chatF.style.left=chatF.style.width=chatF.style.bottom='';return}const w=$('.chw');if(!w)return;const r=w.getBoundingClientRect();chatF.style.left=Math.round(r.left)+'px';chatF.style.width=Math.round(Math.max(r.width,300))+'px';chatF.style.bottom=Math.round(innerHeight-r.top+4)+'px'}
function closeChat(){chatF.hidden=true;chatIn.blur();renderChatLog()}
function openChat(){chatF.hidden=false;chatIn.value='';const s=$('#chSel');s.value=chatCh;renderChatLog();placeChat();requestAnimationFrame(placeChat);chatIn.focus()}
addEventListener('resize',()=>{if(!chatF.hidden)placeChat()});
chatIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeChat()}});
$('#bChat').addEventListener('click',()=>{if(chatF.hidden)openChat();else closeChat()});/* v211: closeChat() blurrar chatIn; gamla grenen dolde chatten utan blur — samma fastnade-fokus-fälla som väskan */
$('#chSel').addEventListener('change',e=>{chatCh=e.target.value;if(chatCh==='w'&&!whisperTo)msg('Viska: välj en spelare och tryck "Viska"')});
for(const b of document.querySelectorAll('#emoRow button'))b.addEventListener('click',()=>emote(b.dataset.e));
chatF.addEventListener('submit',e=>{e.preventDefault();const s=chatIn.value;chatIn.value='';if(!clean(s)){closeChat();return}sendChat(s);closeChat()});
$('#chClose').addEventListener('click',closeChat);


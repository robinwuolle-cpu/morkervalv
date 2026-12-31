/* Mörkervalv · Firebase-brygga
   Ersätter Claudes window.claude.use('room' | 'db' | 'user') med Firebase:
   - user: Firebase Authentication (Google eller gäst)
   - db:   Cloud Firestore (samma doc/collection-anrop som spelet redan använder)
   - room: Realtime Database (närvaro + händelser i realtid)
   Måste laddas FÖRE spelets egna skript. */
(function(){
'use strict';
const CFG=window.MV_FIREBASE||{};
const ADMINS=(window.MV_ADMINS||[]).map(s=>String(s).toLowerCase());
const SDK='https://www.gstatic.com/firebasejs/10.12.2/';
let ok,fail;const ready=new Promise((a,b)=>{ok=a;fail=b});
window.claude={use:async name=>{try{const c=await ready;return c[name]||null}catch(e){return null}}};

/* Firestore tål inte undefined eller listor i listor: objekt och listor sparas som JSON-text */
const PFX='\u0001J';
const enc=o=>{const r={};for(const k in o){const v=o[k];if(v===undefined||typeof v==='function')continue;r[k]=v!==null&&typeof v==='object'?PFX+JSON.stringify(v):v}return r};
const dec=o=>{if(!o)return o;const r={};for(const k in o){const v=o[k];if(typeof v==='string'&&v.startsWith(PFX)){try{r[k]=JSON.parse(v.slice(PFX.length))}catch(e){r[k]=null}}else r[k]=v}return r};
const isObj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const deep=(a,b)=>{const r=isObj(a)?Object.assign({},a):{};for(const k in b){const v=b[k];if(v===undefined)continue;r[k]=isObj(v)&&isObj(r[k])?deep(r[k],v):v}return r};
const clone=v=>v===undefined?undefined:JSON.parse(JSON.stringify(v));

function loginUI(F,auth){return new Promise(res=>{
 const css='#mvLogin{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#3a1414,#0b0606);font-family:system-ui,sans-serif;color:#f3ead8}#mvLogin .b{width:min(380px,90vw);text-align:center;padding:22px;border:2px solid #8a6a3a;border-radius:14px;background:#140c0aee}#mvLogin h1{font:800 30px Georgia,serif;color:#e9b85a;margin:0 0 6px;letter-spacing:1px}#mvLogin p{margin:6px 0 14px;opacity:.85;line-height:1.4}#mvLogin button{display:block;width:100%;margin:8px 0;padding:13px;border-radius:10px;border:1px solid #c9a26a;font:700 16px system-ui;cursor:pointer}#mvLogin .g{background:#e9b85a;color:#2a1608}#mvLogin .a{background:#2a1a14;color:#f3ead8}#mvLogin .e{color:#ff9c9c;min-height:1.2em;font-size:14px}';
 const st=document.createElement('style');st.textContent=css;document.head.append(st);
 const box=document.createElement('div');box.id='mvLogin';box.innerHTML='<div class="b"><h1>MÖRKERVALV</h1><p>Logga in för att spela online med andra. Som gäst sparas hjälten på den här enheten.</p><button class="g" type="button">Logga in med Google</button><button class="a" type="button">Spela som gäst</button><div class="e"></div></div>';
 const err=t=>{box.querySelector('.e').textContent=t};
 box.querySelector('.g').onclick=async()=>{err('');const p=new F.au.GoogleAuthProvider();try{await F.au.signInWithPopup(auth,p)}catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))try{await F.au.signInWithRedirect(auth,p);return}catch(e2){}err('Inloggningen avbröts')}};
 box.querySelector('.a').onclick=async()=>{err('');try{await F.au.signInAnonymously(auth)}catch(e){err('Gästläget är inte påslaget')}};
 let shown=false;F.au.onAuthStateChanged(auth,u=>{if(u){if(shown)box.remove();res(u)}else if(!shown){shown=true;(document.body||document.documentElement).append(box)}});
})}

async function boot(){
 if(!CFG.apiKey||!CFG.projectId){console.warn('Mörkervalv: ingen Firebase-konfiguration, spelar offline');ok({});return}
 const F=window.MV_FB_MOCK||{app:await import(SDK+'firebase-app.js'),au:await import(SDK+'firebase-auth.js'),fs:await import(SDK+'firebase-firestore.js'),rd:await import(SDK+'firebase-database.js')};
 const app=F.app.initializeApp(CFG),auth=F.au.getAuth(app),fdb=F.fs.getFirestore(app),rdb=F.rd.getDatabase(app);
 const u=await loginUI(F,auth);const UID=u.uid,MAIL=String(u.email||'').toLowerCase();
 const caps={};
 /* ---------- user ---------- */
 caps.user={id:async()=>(auth.currentUser&&auth.currentUser.uid)||UID,name:async()=>u.displayName||'',canEdit:async()=>{if(MAIL&&ADMINS.includes(MAIL))return true;try{const d=await caps.db.doc('meta/admins').get();const v=d&&d.exists?d.data():null;return !!(v&&Array.isArray(v.uids)&&v.uids.includes(UID))}catch(e){return false}},signOut:()=>F.au.signOut(auth).then(()=>location.reload())};
 /* ---------- db ---------- */
 const fs=F.fs;
 const snapOf=s=>({id:s.id,exists:typeof s.exists==='function'?s.exists():!!s.exists,data:()=>{const d=s.data();return d?dec(d):undefined}});
 function docRef(path){const r=fs.doc(fdb,path);const me={id:path.split('/').pop(),path,
   get:async()=>snapOf(await fs.getDoc(r)),
   set:async d=>{await fs.setDoc(r,enc(clone(d)||{}))},
   update:async d=>{await fs.runTransaction(fdb,async tx=>{const s=await tx.get(r);const ex=typeof s.exists==='function'?s.exists():s.exists;if(!ex)throw new Error('not-found');tx.set(r,enc(deep(dec(s.data()),clone(d))))})},
   delete:async()=>{await fs.deleteDoc(r)},
   onSnapshot:(cb,er)=>fs.onSnapshot(r,s=>{try{cb(snapOf(s))}catch(e){console.error(e)}},e=>{if(er)er(e)}),
   acquire:async o=>{const lk=fs.doc(fdb,'locks/'+path.replace(/\//g,'~'));const h=String(o&&o.holder||UID),ttl=Math.max(500,Math.min(60000,+(o&&o.ttlMs)||4000));
    try{return await fs.runTransaction(fdb,async tx=>{const s=await tx.get(lk);const ex=typeof s.exists==='function'?s.exists():s.exists;const d=ex?s.data():null;if(d&&d.u>Date.now()&&d.h!==h)return{acquired:false};tx.set(lk,{h,u:Date.now()+ttl});return{acquired:true}})}catch(e){return{acquired:false}}}};return me}
 function query(path,cons){const me={
   where:(f,op,v)=>query(path,cons.concat([fs.where(f,op,v)])),
   orderBy:(f,dir)=>query(path,cons.concat([fs.orderBy(f,dir==='desc'?'desc':'asc')])),
   limit:n=>query(path,cons.concat([fs.limit(n)])),
   get:async()=>{const s=await fs.getDocs(fs.query(fs.collection(fdb,path),...cons));return{docs:s.docs.map(snapOf),size:s.size,empty:s.empty}},
   onSnapshot:(cb,er)=>fs.onSnapshot(fs.query(fs.collection(fdb,path),...cons),s=>{try{cb({docs:s.docs.map(snapOf),size:s.size,empty:s.empty})}catch(e){console.error(e)}},e=>{if(er)er(e)}),
   doc:id=>docRef(path+'/'+(id||Math.random().toString(36).slice(2)+Date.now().toString(36))),
   add:async d=>{const r=me.doc();await r.set(d);return r}};return me}
 caps.db={doc:p=>docRef(String(p)),collection:p=>query(String(p),[])};
 /* ---------- room ---------- */
 const rd=F.rd,ROOM='rooms/main',PEER='p'+Math.random().toString(36).slice(2,10),JOIN=Date.now();
 /* Synk steg 2 (v497): rum per zon. Snabba presence-paket (33 ms vid rörelse)
    går till zonrummet rooms/z-<zon> — klienten prenumererar bara på sin egen
    zon och slipper positionstrafik från alla andra zoner. I rooms/main ligger
    en långsam global beacon (smalt paket varannan sekund, inspect högst
    var 10:e sekund — dataminskning v620, Robin 2026-12-15) så att
    online-lista, grupp/klan, chatt/viska (events stannar globalt) och äldre
    klienter som bara läser rooms/main fortfarande ser alla — ingen försvinner
    för någon, äldre klienter ser bara nya spelare röra sig ryckigare.
    Zonrummets namn passar befintliga RTDB-regler (rooms/$room/peers/$peer). */
 const peersRef=rd.ref(rdb,ROOM+'/peers'),meRef=rd.ref(rdb,ROOM+'/peers/'+PEER);
 const mainMap=new Map(),zoneMap=new Map();let peerCbs=[],peerT=0,lastPres={};
 let curZone=null,zoneMeRef=null,zoneUnsubs=[],lastMainT=0,lastMainZone=undefined,lastMainFullT=0,lastFullPres=null,lastLk=null;
 const zoneRoom=z=>'rooms/z-'+String(z).replace(/[^A-Za-z0-9_-]/g,'_');
 const decPres=v=>{if(!v||!v.p)return{};if(v._dec)return v._dec;return v._dec=dec({p:v.p}).p};/* v534: parsa bara vid ändrad nod, inte alla peers varje fire */
 /* Slå ihop global beacon + zonpaket. Nyare paket läggs ovanpå äldre, så ett
    zonbyte (beacon skrivs direkt) vinner över ett gammalt zonpaket. Zonpost
    med annan ägare (by) än beacon ignoreras — annars kunde någon skapa en
    zonpost med andras peer-id och kapa identiteten i idOk nedan. */
 const mergedPeer=k=>{const a=mainMap.get(k);let b=zoneMap.get(k);if(a&&b&&a.by&&b.by&&a.by!==b.by)b=null;if(!a&&!b)return null;
  const pres=!a?Object.assign({},decPres(b)):!b?Object.assign({},decPres(a)):(b._rx||0)>=(a._rx||0)?Object.assign({},decPres(a),decPres(b)):Object.assign({},decPres(b),decPres(a));
  return{peer:k,by:(a&&a.by)||(b&&b.by)||null,kind:'viewer',presence:pres,sameTab:false,rx:Math.max(a&&a._rx||0,b&&b._rx||0)}};
 const peerList=()=>[{peer:PEER,by:UID,kind:'viewer',presence:lastPres,sameTab:true,rx:Date.now()},
  ...[...new Set([...mainMap.keys(),...zoneMap.keys()])].filter(k=>k!==PEER).map(mergedPeer).filter(Boolean)];
 const firePeers=()=>{if(peerT)return;peerT=setTimeout(()=>{peerT=0;const ch={peers:peerList()};for(const f of peerCbs)try{f(ch)}catch(e){console.error(e)}},16)}; /* v494: mindre mottagarfördröjning (var 60 ms) */
 const subPeers=(ref,map)=>[rd.onChildAdded(ref,s=>{map.set(s.key,Object.assign(s.val()||{},{_rx:Date.now()}));firePeers()}),
  rd.onChildChanged(ref,s=>{map.set(s.key,Object.assign(s.val()||{},{_rx:Date.now()}));firePeers()}),
  rd.onChildRemoved(ref,s=>{map.delete(s.key);firePeers()})].filter(f=>typeof f==='function');
 const meFull=()=>({by:UID,p:enc({p:lastPres}).p,t:rd.serverTimestamp()});
 const meWrite=()=>{rd.set(meRef,meFull()).catch(()=>{});lastMainT=lastMainFullT=performance.now();lastMainZone=lastPres.ri?lastPres.z+'#'+lastPres.ri:lastPres.z;
  if(zoneMeRef)rd.set(zoneMeRef,meFull()).catch(()=>{})};
 function setZone(z){if(z===curZone)return;
  for(const u of zoneUnsubs)try{u()}catch(e){}zoneUnsubs=[];zoneMap.clear();
  if(zoneMeRef)rd.remove(zoneMeRef).catch(()=>{});
  curZone=z||null;zoneMeRef=null;
  if(curZone){const zr=rd.ref(rdb,zoneRoom(curZone)+'/peers');zoneMeRef=rd.ref(rdb,zoneRoom(curZone)+'/peers/'+PEER);
   try{rd.onDisconnect(zoneMeRef).remove()}catch(e){}
   zoneUnsubs=subPeers(zr,zoneMap);
   rd.set(zoneMeRef,meFull()).catch(()=>{})}
  firePeers()}
 await meWrite();rd.onDisconnect(meRef).remove();
 subPeers(peersRef,mainMap);
 // Vid återanslutning publiceras den färska närvaron innan andra ser spelaren igen.
 const reconnectCbs=new Set();
 let wasConnected=false,connected=false;
 if(rd.onValue)rd.onValue(rd.ref(rdb,'.info/connected'),s=>{
  const online=s.val()===true;
  if(online&&!connected){
   try{rd.onDisconnect(meRef).remove();if(zoneMeRef)rd.onDisconnect(zoneMeRef).remove()}catch(e){}
   if(wasConnected)for(const cb of reconnectCbs)try{cb()}catch(e){console.error(e)}
   wasConnected=true;
   meWrite();
  }
  connected=online;
 });
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')meWrite()});
 let presQ=null,presT=0,presL=0;
 /* 33 ms vid rörelse i zonen; är det trångt (>12 i zonen) 66 ms så mottagarna
    inte dränks — datamängden per spelare är då som i v494. */
 /* 9 Nätverkssparläge: stillastående spelare (samma läge/hp) skickar
    presence var 250:e ms i stället för 33, dold flik var 1000:e.
    Rörelse/strid/zonbyte går direkt som förut (33/66 ms). */
 let presIdle=0;
 /* v669 avståndsstyrd presence: Firebase-paketet går till alla i zonen,
    så takten styrs av närmaste spelaren — nära (<900 px) 33 ms även i
    folkmassa (var 66), mellan 50 ms, långt borta/ensam 100 ms (rörelsen
    syns knappt där, RTC bär ändå närmaste på 16 ms). Närmaste-avståndet
    cachas 250 ms så zonkartan inte skannas per paket. */
 let nearD=1e9,nearT=0;
 const presMs=()=>{if(document.hidden)return 1000;if(presIdle)return 250;
  const now=performance.now();
  if(now-nearT>250){nearT=now;nearD=1e9;
   if(lastPres&&Number.isFinite(lastPres.x))for(const [k,v] of zoneMap){if(k===PEER)continue;
    const q=decPres(v);if(q&&Number.isFinite(q.x)&&Number.isFinite(q.y)){
     const d=Math.hypot(q.x-lastPres.x,q.y-lastPres.y);if(d<nearD)nearD=d}}}
  return nearD<900?33:nearD<1600?50:100};
 window.__presMs=()=>({ms:presMs(),near:Math.round(nearD)});
 const beaconPacket=fullB=>{const b=lastPres,o={};for(const k of['z','ri','n','c','r','l','x','y','f','hp','sw','s','si','d','pv','gn','gid','ar','lf','u','mt','ra','dr','drs','b','bt','bgs','dm','va','ts'])if(b[k]!==undefined)o[k]=b[k];if(fullB)o.lk=lastLk||b.lk;if(fullB&&b.iv)o.iv=b.iv;return o};/* 7 smartare nätverk: utseende (lk) i beacon bara var 10:e s, zonpaketet bär det löpande */
 const flushPres=()=>{presT=0;presL=performance.now();if(!presQ)return;const p=presQ;presQ=null;
  const z=p&&p.z?(p.ri?p.z+'#'+p.ri:p.z):null;if(z!==curZone)setZone(z); /* raid-instans: eget zonrum rooms/z-<zon>_<id> */
  const node={by:UID,p:enc({p}).p,t:rd.serverTimestamp()};try{if(window.perfNet)perfNet(JSON.stringify(node.p).length)}catch(e){}
  if(zoneMeRef)rd.update(zoneMeRef,node).catch(()=>{});
  const now=performance.now();
  if(!z||z!==lastMainZone||now-lastMainT>=2000){const fullB=now-lastMainFullT>=10000;lastMainT=now;lastMainZone=z;if(fullB)lastMainFullT=now;rd.update(meRef,{by:UID,p:enc({p:beaconPacket(fullB)}).p,t:rd.serverTimestamp()}).catch(()=>{})}};
 const topicSubs={};
 /* Dataminskning steg 1 (Robin 2026-12-23, punkt 12): events som bara
    rör den egna zonen (strid, monster, effekter, raid/drake-bossar)
    går till zonrummet rooms/z-<zon>/ev i stället för globala
    rooms/main/ev — mobilen slipper ladda ner varje annan zons
    stridstrafik. Globalt kvar: chat/social/party/trade/adm/rtc
    (signaling), arenakö (arq/arm/ara/arw), duellkö (duq/dum/duel)
    och hrr (party-rop kan gälla annan zon). Övergång: vi LYSSNAR
    fortfarande globalt på zontopics så äldre klienters events når
    fram; nya klienter skriver bara till zonrummet (äldre klienter
    missar nya zon-events tills de laddar om — uppdateringsrutan
    ser till att det sker). Dedupe via eid. */
 const ZONE_TOPICS=new Set(['fx','pvp','pvpkill','mob','mpos','mhp','heal','spx',
  'hvis','iceh','hpool','hpoolt','hrk','hrm','hrx','hksr','hkcb','hkih','hkcl','hkph',
  'rad','ral','rdmg','drd','drt','drac']);
 const evStats={zone:0,global:0,zoneRx:0,globalRx:0};window.__evStats=evStats;
 const seenEv=new Map();
 const evSeen=eid=>{if(!eid)return false;const now=Date.now();
  if(seenEv.has(eid))return true;seenEv.set(eid,now);
  if(seenEv.size>600)for(const[k,t]of seenEv)if(now-t>60000)seenEv.delete(k);
  return false};
 let zoneEvUnsubs=[];
 function topicListen(topic,roomPath,since){
  const path=(roomPath||ROOM)+'/ev/'+topic;
  if(rd.get&&rd.endAt&&rd.limitToFirst)rd.get(rd.query(rd.ref(rdb,path),rd.orderByChild('t'),rd.endAt(Date.now()-60000),rd.limitToFirst(100))).then(s=>{s.forEach(c=>{rd.remove(c.ref).catch(()=>{})})}).catch(()=>{});
  const q=rd.query(rd.ref(rdb,path),rd.orderByChild('t'),rd.startAt(since||JOIN-2000));
  /* H-R2: t är avsändarens klocka. Framtidsdaterade händelser avvisas (rimlig
     klockskew tillåts), annars återuppspelas de för varje ny spelare tills t passerats. */
  /* Steg 3 (H-R1): p sätts av avsändaren, men by tvingas av reglerna till avsändarens auth.uid.
     En händelse godtas bara om peer-noden p (som bara dess ägare kan skriva) har samma by.
     Okänd peer (join-race) får en ny chans efter 1,5 s, sedan kastas händelsen.
     Beacon-noden i rooms/main är facit för by; zonposten används bara om beacon saknas. */
  const idOk=v=>{if(!v||typeof v.p!=='string'||typeof v.by!=='string')return false;if(v.p===PEER)return v.by===UID;const pe=mainMap.get(v.p)||zoneMap.get(v.p);return !!pe&&pe.by===v.by};
  const unsub=rd.onChildAdded(q,s=>{const v=s.val()||{};if(!v.t||v.t<JOIN-2000||v.t>Date.now()+5*60000)return;
   if(evSeen(v.eid))return;
   if(roomPath&&roomPath!==ROOM)evStats.zoneRx++;else evStats.globalRx++;
   const deliver=()=>{let data=null;try{data=JSON.parse(v.d)}catch(e){}const m={data,peer:v.p,sameTab:v.p===PEER,by:v.by};for(const f of topicSubs[topic]||[])try{f(m)}catch(e){console.error(e)}};
   if(idOk(v))deliver();else if(v.p!==PEER&&!mainMap.has(v.p)&&!zoneMap.has(v.p))setTimeout(()=>{if(idOk(v))deliver()},1500)});
  return typeof unsub==='function'?unsub:null}
 function zoneEvListen(){
  for(const u of zoneEvUnsubs)try{u()}catch(e){}
  zoneEvUnsubs=[];
  if(!curZone)return;
  /* bara färska events från zoninträdet — ingen repris av gammal strid */
  const since=Date.now()-2000;
  for(const topic of Object.keys(topicSubs))
   if(ZONE_TOPICS.has(topic)){
    const u=topicListen(topic,zoneRoom(curZone),since);
    if(u)zoneEvUnsubs.push(u)}}
 const _setZoneEv=setZone;
 setZone=function(z){const before=curZone;_setZoneEv(z);
  if(curZone!==before)zoneEvListen()};
 caps.room={
  emit:async(topic,data)=>{/* raid-instans: stämpla ri på zon-events och raid-topics så andra instanser kan filtrera bort dem */
   try{const ri=window.__ri;if(ri&&data&&typeof data==='object'&&!data.ri&&((data.z&&data.z===ri.z)||['ral','rad','rdmg','drd','drt','drac'].includes(topic)))data=Object.assign({},data,{ri:ri.id})}catch(e){}
   try{if(window.__rtcSend&&window.__rtcSend(topic,data))return}catch(e){}
   const evZone=ZONE_TOPICS.has(topic)?(curZone||(data&&data.z?(data.ri?data.z+'#'+data.ri:data.z):null)):null;
   const roomPath=evZone?zoneRoom(evZone):ROOM;
   if(evZone)evStats.zone++;else evStats.global++;
   const r=rd.push(rd.ref(rdb,roomPath+'/ev/'+topic));
   await rd.set(r,{d:JSON.stringify(data===undefined?null:data),p:PEER,by:UID,t:Date.now(),
    eid:PEER+':'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)});
   setTimeout(()=>rd.remove(r).catch(()=>{}),8000)},
  on:(topic,fn,er)=>{const first=!topicSubs[topic];
   if(first){topicSubs[topic]=[];topicListen(topic);
    if(ZONE_TOPICS.has(topic)&&curZone){
     const u=topicListen(topic,zoneRoom(curZone),Date.now()-2000);
     if(u)zoneEvUnsubs.push(u)}}
   topicSubs[topic].push(fn);
   return()=>{topicSubs[topic]=topicSubs[topic].filter(f=>f!==fn)}},
  presence:async p=>{p=clone(p)||{};presIdle=(lastPres&&p.x!==undefined&&Math.abs((p.x||0)-(lastPres.x||0))<2&&Math.abs((p.y||0)-(lastPres.y||0))<2&&p.hp===lastPres.hp&&p.z===lastPres.z)?1:0;if(p.n!==undefined)lastFullPres=p;if(p.lk)lastLk=p.lk;lastPres=Object.assign({},lastFullPres,p);if(!p.va)delete lastPres.va;if(presQ&&presQ.lk&&!p.lk)p.lk=presQ.lk;presQ=p;if(!presT)presT=setTimeout(flushPres,Math.max(0,presMs()-(performance.now()-presL)))},
  onPeers:(fn,er)=>{peerCbs.push(fn);firePeers();return()=>{peerCbs=peerCbs.filter(f=>f!==fn)}},
  onReconnect:fn=>{reconnectCbs.add(fn);return()=>reconnectCbs.delete(fn)},
  /* Ping (v498): verklig rundtur mot RTDB. En liten skrivning på den egna
     peer-noden (pg = servertid) vars promise löses när servern kvitterat —
     det är en äkta round-trip, inte en gissning. Liten payload, anropas
     varannan sekund av ping-mätaren. null om RTDB inte är ansluten. */
  ping:async()=>{if(!connected)return null;const t0=performance.now();
   try{await Promise.race([rd.update(meRef,{pg:rd.serverTimestamp()}),
     new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),4000))]);
    return performance.now()-t0}catch(e){return null}},
  leave:()=>{rd.remove(meRef);if(zoneMeRef)rd.remove(zoneMeRef)}};
 /* städa bort gamla händelser och spöken då och då */
 setInterval(()=>{const now=Date.now();for(const [k,v] of mainMap)if(k!==PEER&&now-(v._rx||now)>150000){mainMap.delete(k);rd.remove(rd.ref(rdb,ROOM+'/peers/'+k)).catch(()=>{})}
  for(const [k,v] of zoneMap)if(k!==PEER&&now-(v._rx||now)>150000)zoneMap.delete(k);
  firePeers();meWrite()},30000);
 ok(caps)}
/* uppdateringsruta: version.json på servern jämförs med spelets BUILD */
function verCheck(){if(document.hidden)return;/* 9: ingen versionskoll i dold flik */fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{try{if(j&&typeof BUILD!=='undefined'&&(+j.v|0)>BUILD&&typeof showUpd==='function')showUpd(+j.v|0,String(j.note||'').slice(0,200))}catch(e){}}).catch(()=>{})}
setTimeout(verCheck,20000);setInterval(verCheck,5*60000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')verCheck()});
boot().catch(e=>{console.error('Mörkervalv: Firebase kunde inte starta',e);ok({})});
})();

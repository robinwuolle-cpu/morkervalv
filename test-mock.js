/* Minnesbaserad låtsas-Firebase för test: samma funktionsnamn som SDK:n, och samma begränsningar som Firestore (inga undefined, inga listor i listor) */
(function(){
const valid=(v,inArr)=>{if(v===undefined)throw new Error('Function setDoc() called with invalid data. Unsupported field value: undefined');if(Array.isArray(v)){if(inArr)throw new Error('Nested arrays are not supported');v.forEach(x=>valid(x,true))}else if(v&&typeof v==='object')for(const k in v)valid(v[k],false)};
const MP=new URLSearchParams(location.search).get('mp')==='1';
const MP_UID=new URLSearchParams(location.search).get('uid')||'gast123';
const MP_ID=Math.random().toString(36).slice(2,10);
let mpBc=null,mpApplying=false;
const mpSend=m=>{if(mpBc&&!mpApplying){try{mpBc.postMessage(Object.assign({o:MP_ID},m))}catch(e){}}};
const FS=new Map();const fsSubs=[];const LOG=window.MV_MOCK_LOG=[];
const notify=()=>{for(const s of fsSubs.slice())s()};
const snap=(path)=>{const d=FS.get(path);return{id:path.split('/').pop(),exists:()=>d!==undefined,data:()=>d===undefined?undefined:JSON.parse(JSON.stringify(d))}};
const fs={getFirestore:()=>({}),doc:(db,p)=>({p}),collection:(db,p)=>({c:p}),
 getDoc:async r=>snap(r.p),setDoc:async(r,d)=>{valid(d);if(/^raidlock\//.test(r.p)&&FS.has(r.p)){const e=new Error('Missing or insufficient permissions.');e.code='permission-denied';throw e}if(window.MV_MOCK_FAIL&&window.MV_MOCK_FAIL(r.p)){const e=new Error('offline');e.code='unavailable';throw e}FS.set(r.p,JSON.parse(JSON.stringify(d)));LOG.push('set '+r.p);mpSend({k:'fs',p:r.p,v:d});notify()},deleteDoc:async r=>{FS.delete(r.p);mpSend({k:'fs',p:r.p,v:null});notify()},
 runTransaction:async(db,fn)=>{const tx={get:async r=>snap(r.p),set:(r,d)=>{valid(d);FS.set(r.p,JSON.parse(JSON.stringify(d)));LOG.push('tx '+r.p);mpSend({k:'fs',p:r.p,v:d})}};const res=await fn(tx);notify();return res},
 where:(f,op,v)=>({k:'w',f,op,v}),orderBy:(f,d)=>({k:'o',f,d}),limit:n=>({k:'l',n}),query:(c,...cons)=>({c:c.c,cons}),
 getDocs:async q=>run(q),onSnapshot:(r,cb,er)=>{const f=()=>{if(r.p)cb(snap(r.p));else cb(run(r.c?{c:r.c,cons:r.cons||[]}:r))};fsSubs.push(f);setTimeout(f,0);return()=>{const i=fsSubs.indexOf(f);if(i>=0)fsSubs.splice(i,1)}}};
function run(q){const pre=q.c+'/';let L=[...FS.keys()].filter(k=>k.startsWith(pre)&&!k.slice(pre.length).includes('/')).map(k=>({k,d:FS.get(k)}));
 for(const c of q.cons||[]){if(c.k==='w'){const ops={'==':(a,b)=>a===b,'!=':(a,b)=>a!==b,'>':(a,b)=>a>b,'<':(a,b)=>a<b,'>=':(a,b)=>a>=b,'<=':(a,b)=>a<=b};L=L.filter(x=>ops[c.op](x.d[c.f],c.v))}else if(c.k==='o'){L=L.filter(x=>x.d[c.f]!==undefined).sort((a,b)=>(a.d[c.f]>b.d[c.f]?1:-1)*(c.d==='desc'?-1:1))}else if(c.k==='l')L=L.slice(0,c.n)}
 const docs=L.map(x=>snap(x.k));return{docs,size:docs.length,empty:!docs.length}}
/* realtidsdatabas */
const RT={};window.__RT=RT;
const peerRule=(p,nv,old)=>{if(!/^rooms\/[^/]+\/peers\/[^/]+$/.test(p))return;const uid=user&&user.uid;if(!uid||nv.by!==uid||(old&&old.by!==uid))throw new Error('PERMISSION_DENIED');};const rtSubs=[];let pid=0;
const getP=p=>p.split('/').filter(Boolean).reduce((o,k)=>o&&o[k],RT);
const setP=(p,v)=>{const ks=p.split('/').filter(Boolean);let o=RT;for(let i=0;i<ks.length-1;i++){o[ks[i]]=o[ks[i]]||{};o=o[ks[i]]}const k=ks[ks.length-1];const had=k in o;if(v===null){delete o[k]}else o[k]=JSON.parse(JSON.stringify(v));return had};
const TS={'.sv':'ts'};const fix=v=>{if(v&&v['.sv'])return Date.now();if(v&&typeof v==='object'){const r={};for(const k in v)r[k]=fix(v[k]);return r}return v};
function rtChanged(path,kind){for(const s of rtSubs.slice())s(path,kind)}
const rd={getDatabase:()=>({}),ref:(db,p)=>({p,key:p.split('/').pop()}),serverTimestamp:()=>TS,
 set:async(r,v)=>{peerRule(r.p,fix(v),getP(r.p));const had=setP(r.p,fix(v));mpSend({k:'rt',p:r.p,v:fix(v)});rtChanged(r.p,had?'changed':'added')},update:async(r,v)=>{const old=getP(r.p),nv=Object.assign({},old||{},fix(v));peerRule(r.p,nv,old);setP(r.p,nv);mpSend({k:'rt',p:r.p,v:nv});rtChanged(r.p,old?'changed':'added')},
 remove:async r=>{if(getP(r.p)===undefined)return;setP(r.p,null);mpSend({k:'rt',p:r.p,v:null});rtChanged(r.p,'removed')},push:r=>{const k=(MP?MP_ID:'k')+(++pid).toString().padStart(8,'0');return{p:r.p+'/'+k,key:k}},
 onDisconnect:()=>({remove:()=>{}}),query:(r,...c)=>({p:r.p,c}),orderByChild:f=>({f}),startAt:v=>({s:v}),
 onChildAdded:(r,cb)=>sub(r,'added',cb),onChildChanged:(r,cb)=>sub(r,'changed',cb),onChildRemoved:(r,cb)=>sub(r,'removed',cb),
 get:async r=>({key:r.p.split('/').pop(),val:()=>{const v=getP(r.p);return v===undefined?null:JSON.parse(JSON.stringify(v))}}),
 onValue:(r,cb)=>{const fire=()=>cb({val:()=>r.p==='.info/connected'?true:(()=>{const v=getP(r.p);return v===undefined?null:JSON.parse(JSON.stringify(v))})()});setTimeout(fire,0);return()=>{}}};
function sub(r,kind,cb){const base=r.p;if(kind==='added'){const cur=getP(base)||{};for(const k in cur)setTimeout(()=>cb({key:k,val:()=>JSON.parse(JSON.stringify(cur[k]))}),0)}
 const f=(p,k)=>{if(k!==kind)return;if(!p.startsWith(base+'/'))return;const rest=p.slice(base.length+1);if(rest.includes('/'))return;const v=getP(p);cb({key:rest,val:()=>v===undefined?null:JSON.parse(JSON.stringify(v))})};rtSubs.push(f);return()=>{const i=rtSubs.indexOf(f);if(i>=0)rtSubs.splice(i,1)}}
/* auth */
let authCb=null,user=MP?{uid:MP_UID,email:null,displayName:''}:null;
const au={getAuth:()=>({}),GoogleAuthProvider:function(){},onAuthStateChanged:(a,cb)=>{authCb=cb;setTimeout(()=>cb(user),0)},
 signInAnonymously:async()=>{user={uid:MP_UID,email:null,displayName:''};authCb&&authCb(user)},signInWithPopup:async()=>{user={uid:'google1',email:'robin@example.com',displayName:'Robin'};authCb&&authCb(user)},signInWithRedirect:async()=>{},signOut:async()=>{user=null}};
window.MV_FB_MOCK={app:{initializeApp:c=>({c})},au,fs,rd};
window.MV_MOCK={FS,RT,rtSet:(p,v)=>rd.set({p},v),rtRemove:p=>rd.remove({p}),rtForce:(p,v)=>{const had=setP(p,fix(v));rtChanged(p,had?'changed':'added')}};
window.MV_FIREBASE={apiKey:'test',projectId:'test'};window.MV_ADMINS=['robin@example.com'];
/* Tvåklient-mock (punkt 5): ?mp=1&uid=<egen> i två sidor samma origin delar
   RTDB + Firestore via BroadcastChannel — samma peerRule/by-kontroll och
   samma eventvägar som riktiga Firebase, men utan nätverk/server. Varje
   mutation sänds till den andra sidan och appliceras där (med notify/
   rtChanged så prenumerationer fyrar). Ny sida ber om snapshot (hello)
   och får hela FS+RT. Det här bevisar klienternas synklogik mot varandra;
   riktig tvåenhetstest (nätverk, NAT/WebRTC, iPhone) återstår hos Robin. */
if(MP&&typeof BroadcastChannel!=='undefined'){
 mpBc=new BroadcastChannel('mv-mock-mp');
 mpBc.onmessage=e=>{
  const m=e.data||{};if(!m||m.o===MP_ID)return;
  mpApplying=true;
  try{
   if(m.k==='hello'){mpApplying=false;mpSend({k:'snap',to:m.o,fs:[...FS.entries()],rt:JSON.parse(JSON.stringify(RT))});return}
   if(m.k==='snap'&&m.to===MP_ID){
    for(const [p,v] of m.fs||[])if(!FS.has(p))FS.set(p,v);
    const walk=(o,pre)=>{for(const k in o||{}){const p=pre+'/'+k;if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k])&&('by'in o[k]||'d'in o[k]||'p'in o[k])){if(getP(p)===undefined){const had=setP(p,o[k]);rtChanged(p,had?'changed':'added')}}else walk(o[k],p)}};
    walk(m.rt,'');notify();
   }
   else if(m.k==='fs'){if(m.v===null)FS.delete(m.p);else FS.set(m.p,JSON.parse(JSON.stringify(m.v)));notify()}
   else if(m.k==='rt'){const had=getP(m.p)!==undefined;setP(m.p,m.v);rtChanged(m.p,m.v===null?'removed':had?'changed':'added')}
  }catch(err){}
  mpApplying=false;
 };
 setTimeout(()=>mpSend({k:'hello'}),50);
 window.__mpId=MP_ID;
}
})();

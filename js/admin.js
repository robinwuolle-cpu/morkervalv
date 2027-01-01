/* Mörkervalv · admin.js — admins, /kommandon, zonredigering
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== admins och /kommandon =================== */
let admReady=0,ADMU=new Set(),admSel=null,admOn=0,admT=0,admRef=null;
const isAdmin=()=>!!canGM||(!!uid&&ADMU.has(uid));
function admLoad(){if(!db||admRef)return;try{admRef=db.doc('meta/admins');const f=d=>{const u=d&&Array.isArray(d.uids)?d.uids.map(String):[];ADMU=new Set(u);admReady=1;if(canGM&&uid&&!ADMU.has(uid)){const names=d&&d.names&&typeof d.names==='object'?d.names:{};names[uid]=hero?hero.name:'Admin';admRef.set({uids:[...ADMU,uid],names}).catch(()=>{})}};
 if(admRef.onSnapshot)admRef.onSnapshot(s=>f(s&&s.exists?s.data():null),()=>{});else admRef.get().then(s=>f(s&&s.exists?s.data():null)).catch(()=>{})}catch(e){admRef=null}}
function admTick(){if(!hero)return;if(!admOn&&room&&room.on){admOn=1;try{room.on('adm',onAdm,()=>{})}catch(e){}}if(db&&!admRef)admLoad()}
setInterval(admTick,2000);
const findPeer=n=>{n=String(n||'').toLowerCase();if(!n)return null;let best=null;for(const q of peers.values()){const nm=(q.n||'').toLowerCase();if(nm===n)return q;if(!best&&nm.startsWith(n))best=q}return best};
function admSend(cmd,to,extra){if(!room){msg('Kräver uppkoppling');return}room.emit('adm',Object.assign({cmd,to:to||'*'},extra||{})).catch(()=>msg('Kunde inte skicka'))}
function admSetList(add,q){if(!admRef||!q||!q.by){msg('Hittar inte spelarens konto');return}admRef.get().then(s=>{const d=s&&s.exists?s.data():{};const u=new Set((d.uids||[]).map(String)),names=d.names||{};if(add){u.add(q.by);names[q.by]=q.n}else{u.delete(q.by);delete names[q.by]}return admRef.set({uids:[...u],names})}).then(()=>{msg(q.n+(add?' är nu admin':' är inte längre admin'));admSend('info',q.id,{t:add?'Du är nu admin. Skriv /hjälp för kommandon.':'Du är inte längre admin.'})}).catch(()=>msg('Bara admins kan ändra admin-listan'))}
function onAdm(m){const d=m.data||{};if(!hero||m.sameTab)return;if(!m.by||!ADMU.has(String(m.by)))return;if(d.to!=='*'&&d.to!==myLab)return;const who=(peers.get(m.peer)||{}).n||'Admin',t=clean(d.t).slice(0,200);
 if(d.cmd==='ann'){addChat('s','Admin '+who,t);msg('📢 '+t)}
 else if(d.cmd==='info'){addChat('s','Admin '+who,t);msg(t)}
 else if(d.cmd==='summon'){const z=String(d.z||''),x=num(d.x),y=num(d.y);if(ZN[z]||z==='stad'){msg(who+' kallar dig till sig');if(Z.z!==z)travel(z,{x,y});else{P.x=x+30;P.y=y;P.px=P.x;P.py=P.y}}}
 else if(d.cmd==='kick'){msg('Du blev utsparkad av en admin'+(t?': '+t:''));setTimeout(()=>{try{toStart()}catch(e){}},600)}
 else if(d.cmd==='gold'){const n=Math.max(-1e6,Math.min(1e6,num(d.n)|0));hero.gold=Math.max(0,hero.gold+n);msg(who+' gav dig '+n+' guld');dirty=1}
 else if(d.cmd==='heal'){P.hp=S.mhp;P.mp=S.mmp;msg(who+' läkte dig')}
 else if(d.cmd==='lvl'){const n=Math.max(1,Math.min(60,num(d.n)|0));hero.lvl=n;hero.xp=0;recalc();P.hp=S.mhp;msg('En admin satte din nivå till '+n);dirty=1}}
const ADMH=[['/invasion grant|add|remove|status|revoke <namn> [poäng]','Demoninvasionens belöningar (GM)'],['/hjälp','Visar kommandona'],['/admins','Visar alla admins'],['/admin lägg <namn>','Gör spelaren till admin'],['/admin ta <namn>','Tar bort admin'],['/ann <text>','Meddelande till alla'],['/tp <namn>','Teleportera dig till spelaren'],['/kalla <namn>','Kalla spelaren till dig'],['/kick <namn> [orsak]','Skicka spelaren till startskärmen'],['/guld <antal> [namn]','Ge guld (till dig eller spelaren)'],['/nivå <nivå> [namn]','Sätt nivå'],['/läk [namn]','Läk fullt'],['/gud','Odödlig på/av'],['/fart <1–5>','Ändra din fart']];
function admCmd(c,args){const a=args.split(' ').filter(Boolean),self=()=>!a.length;
 if(c==='hjälp'||c==='help'){for(const [k,d] of ADMH)addChat('s','Admin',k+' · '+d);openChat();return}
 if(c==='admins'){admRef&&admRef.get().then(s=>{const d=s&&s.exists?s.data():{};const n=d.names||{};addChat('s','Admins',(d.uids||[]).map(u=>n[u]||u.slice(0,6)).join(', ')||'Inga')});return}
 if(c==='admin'){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet här');return}admSetList(a[0]==='lägg'||a[0]==='add',q);return}
 if(c==='ann'){const t=args.trim();if(!t)return;admSend('ann','*',{t});addChat('s','Admin '+hero.name,t);return}
 if(c==='tp'){const q=findPeer(args);if(!q){msg('Hittar ingen spelare med det namnet');return}if(q.z!==Z.z)travel(q.z,{x:q.x+30,y:q.y});else{P.x=q.x+30;P.y=q.y;P.px=P.x;P.py=P.y}msg('Teleporterade till '+q.n);return}
 if(c==='kalla'||c==='summon'){const q=findPeer(args);if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('summon',q.id,{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)});msg('Kallade '+q.n);return}
 if(c==='kick'){const q=findPeer(a[0]);if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('kick',q.id,{t:a.slice(1).join(' ')});msg('Sparkade '+q.n);return}
 if(c==='guld'||c==='gold'){const n=num(a[0])|0;if(a.length>1){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('gold',q.id,{n});msg('Gav '+q.n+' '+n+' guld')}else{hero.gold=Math.max(0,hero.gold+n);dirty=1;msg('+'+n+' guld')}return}
 if(c==='nivå'||c==='lvl'||c==='level'){const n=Math.max(1,Math.min(60,num(a[0])|0));if(a.length>1){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('lvl',q.id,{n});msg('Satte '+q.n+' till nivå '+n)}else{hero.lvl=n;hero.xp=0;recalc();P.hp=S.mhp;dirty=1;msg('Nivå '+n)}return}
 if(c==='läk'||c==='heal'){if(self()){P.hp=S.mhp;P.mp=S.mmp;msg('Läkt')}else{const q=findPeer(args);if(q){admSend('heal',q.id);msg('Läkte '+q.n)}}return}
 if(c==='gud'||c==='god'){P.god=!P.god;msg('Odödlig: '+(P.god?'på':'av'));return}
 if(c==='nilriket'){if(typeof nilAdminStart==='function')nilAdminStart();return}
 if(c==='fart'||c==='speed'){const n=Math.max(1,Math.min(5,num(a[0])||1));admSpeed=n;recalc();msg('Fart ×'+n);return}
 msg('Okänt kommando. Skriv /hjälp')}
let admSpeed=1;
const _v11StA=v11St;v11St=function(o){_v11StA(o);if(admSpeed>1&&isAdmin())o.spd*=admSpeed};
const _sendChatA=sendChat;sendChat=function(t){const s=clean(t);if(s[0]==='/'&&hero){const sp=s.indexOf(' '),c=(sp<0?s.slice(1):s.slice(1,sp)).toLowerCase(),args=sp<0?'':s.slice(sp+1);
  const ADMC=['hjälp','help','admins','admin','ann','tp','kalla','summon','kick','guld','gold','nivå','lvl','level','läk','heal','gud','god','fart','speed','nilriket'];
  if(ADMC.includes(c)){if(!isAdmin()){if(c==='hjälp'||c==='help'){addChat('s','Hjälp','/dansa /vinka /sitt /skratta /buga');return}msg('Bara admins kan använda det kommandot');return}admCmd(c,args);return}}
 return _sendChatA(t)};
PANELS.adm=T2=>{const q=peers.get(admSel);T2.textContent='Admin'+(q?' · '+q.n:'');if(!q){pnlB.append(Pp('Spelaren är inte här längre.'));return}
 pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},Bt('Teleportera dit',()=>{closePnl();admCmd('tp',q.n)}),Bt('Kalla hit',()=>admCmd('kalla',q.n)),Bt('Läk',()=>admCmd('läk',q.n)),Bt('Ge 1000 guld',()=>admCmd('guld','1000 '+q.n)),Bt('Kicka',()=>admCmd('kick',q.n),'red'),
  ADMU.has(q.by)?Bt('Ta bort admin',()=>admSetList(false,q),'red'):Bt('Gör till admin',()=>admSetList(true,q),'gold')),
  Pp('Demoninvasion (GM):','small'),
  el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},
   Bt('Invasion: status',()=>window.gmInvasion&&gmInvasion('status',q.n)),
   Bt('Invasion: ge demonhund',()=>window.gmInvasion&&gmInvasion('grant',q.n),'gold'),
   Bt('Invasion: +5 poäng',()=>window.gmInvasion&&gmInvasion('add',q.n,5)),
   Bt('Invasion: −5 poäng',()=>window.gmInvasion&&gmInvasion('remove',q.n,5)),
   Bt('Invasion: återkalla',()=>window.gmInvasion&&gmInvasion('revoke',q.n),'red')),
  Pp('Skriv /hjälp i chatten för alla kommandon.','small'))};

/* =================== zonredigering för admins: väggar, golv, vatten, trappor, broar, facklor, flytta portaler =================== */
const ZE={on:false,tool:'vagg',br:1,undo:[],drag:null,dirty:false,down:false,last:''};
const ZET=[['vagg','Vägg'],['golv','Golv'],['vatten','Vatten'],['trappa','Trappa'],['bro','Bro'],['fackla','Fackla'],['flytta','Flytta'],['radera','Ta bort']];
const zeKey=z=>'zone_'+String(z).replace(/[^a-z0-9_]/gi,'_');
function zeMini(Zn){const N=Zn.N,mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d'),d=c.createImageData(N,N);const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const pl=Zn.pal;
 const F=hx(pl.f[0]).map(v=>Math.min(255,v*(pl.fog<.5?1:2.2))),Wc=hx(pl.w[0]).map(v=>v*.6),Hc=[150,60,50],Wa=[40,90,120];
 for(let i=0;i<N*N;i++){const o=i*4,col=Zn.M[i]===2?Hc:Zn.M[i]===3?Wa:Zn.M[i]?Wc:F;d.data[o]=col[0];d.data[o+1]=col[1];d.data[o+2]=col[2];d.data[o+3]=255}c.putImageData(d,0,0);Zn.mm=mm}
/* lagrade ändringar läses in och läggs på zonen */
const ZEDATA={},ZESUB={};
function zeApply(Zn,d){if(!Zn||!d)return;const N=Zn.N;Zn.zeOrig=Zn.zeOrig||{};
 for(const k in Zn.zeOrig){Zn.M[+k]=Zn.zeOrig[k]}Zn.zeOrig={};
 if(typeof d.t==='string'&&d.t)for(const p of d.t.split(',')){const [a,b]=p.split(':');const i=a|0,v=b|0;if(i<0||i>=N*N||![0,1,3].includes(v))continue;const x=i%N,y=i/N|0;if(x<1||y<1||x>=N-1||y>=N-1)continue;if(!(i in Zn.zeOrig))Zn.zeOrig[i]=Zn.M[i];Zn.M[i]=v}
 Zn.zeObj=(Array.isArray(d.ad)?d.ad:[]).slice(0,600).filter(o=>o&&['trappa','bro','fackla'].includes(o.k)).map(o=>({k:o.k,x:num(o.x),y:num(o.y),r:(num(o.r)|0)&3}));
 Zn.torches=(Zn.torches||[]).filter(t=>!t.ze);for(const o of Zn.zeObj)if(o.k==='fackla')Zn.torches.push({x:o.x,y:o.y,post:1,ze:1});
 Zn.zeRm=new Set((Array.isArray(d.rm)?d.rm:[]).map(String));
 for(const m of Array.isArray(d.mv)?d.mv:[]){const L=Zn[m.t];if(!Array.isArray(L)||!['portals','st','wps','torches','decor','camps','chests','nodes','fish'].includes(m.t))continue;const o=L[m.i|0];if(!o)continue;if(o._ox==null){o._ox=o._mvx!=null?o._mvx:o.x;o._oy=o._mvy!=null?o._mvy:o.y}o.x=num(m.x);o.y=num(m.y);if(m.t==='camps'&&Zn.cs&&Zn.cs[o.id])delete Zn.cs[o.id]}
 for(const t of ['decor','torches','chests','nodes'])if(Array.isArray(Zn[t]))for(let i=0;i<Zn[t].length;i++){const o=Zn[t][i];const rmv=Zn.zeRm.has(t+':'+i);if(rmv&&o._rx==null){o._rx=o.x;o.x=-1e6}else if(!rmv&&o._rx!=null){o.x=o._rx;o._rx=null}}
 zeMini(Zn)}
function zeLoad(Zn){if(!Zn||!db||ZESUB[Zn.z])return;try{const ref=db.doc('maps/'+zeKey(Zn.z));ZESUB[Zn.z]=ref;const f=s=>{const d=s&&s.exists?s.data():null;ZEDATA[Zn.z]=d;if(d)zeApply(Zn,d)};if(ref.onSnapshot)ref.onSnapshot(f,()=>{});else ref.get().then(f).catch(()=>{})}catch(e){}}
const _postGenZE=postGen;postGen=function(Zn){const r=_postGenZE(Zn);try{if(r&&!String(r.z).startsWith('hus:')&&!String(r.z).startsWith('hem:')&&!r.gm){if(ZEDATA[r.z])zeApply(r,ZEDATA[r.z]);setTimeout(()=>zeLoad(r),0)}}catch(e){}return r};
setInterval(()=>{if(Z&&db&&!ZESUB[Z.z]&&!Z.gm&&!String(Z.z).startsWith('hus:')&&!String(Z.z).startsWith('hem:'))zeLoad(Z)},3000);
/* rita trappor och broar på golvet */
function zeDrawObj(o,tm){g.save();g.translate(o.x,o.y);g.rotate(o.r*Math.PI/2);const s=T*.5;
 if(o.k==='trappa'){for(let i=0;i<4;i++){const y=-s+i*s/2;g.fillStyle=shadeC('#8d8070',-.06*i);g.fillRect(-s,y,s*2,s/2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-s,y,s*2,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-s,y+s/2-3,s*2,3)}g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(-s,-s,s*2,s*2)}
 else if(o.k==='bro'){for(let i=0;i<5;i++){const x=-s+i*s*2/5;g.fillStyle=i%2?'#7a4a2a':'#8a5a32';g.fillRect(x+1,-s,s*2/5-2,s*2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,-s,2,s*2)}g.fillStyle='#4a2c18';g.fillRect(-s,-s,s*2,4);g.fillRect(-s,s-4,s*2,4)}
 g.restore()}
const _v5FloorZE=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_v5FloorZE(x0,x1,y0,y1,tm);if(Z&&Z.zeObj)for(const o of Z.zeObj)if(o.k!=='fackla'&&o.x>(x0-1)*T&&o.x<(x1+2)*T&&o.y>(y0-1)*T&&o.y<(y1+2)*T)zeDrawObj(o,tm);
 if(ZE.on&&Z){g.save();const N=Z.N;g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();for(let x=Math.max(0,x0);x<=x1+1;x++){g.moveTo(x*T,y0*T);g.lineTo(x*T,(y1+1)*T)}for(let y=Math.max(0,y0);y<=y1+1;y++){g.moveTo(x0*T,y*T);g.lineTo((x1+1)*T,y*T)}g.stroke();
  if(mouseW&&lastIn==='mouse'){const w=gmWorld(mouseW.cx,mouseW.cy),tx=Math.floor(w.x/T),ty=Math.floor(w.y/T),b=ZE.br-1;g.strokeStyle='#ffd34d';g.lineWidth=2;g.strokeRect((tx-b)*T,(ty-b)*T,(2*b+1)*T,(2*b+1)*T)}
  g.fillStyle='rgba(255,211,77,.9)';for(const L of ['portals','st','wps'])for(const o of Z[L]||[]){g.beginPath();g.arc(o.x,o.y,6,0,7);g.fill()}g.restore()}};
/* verktyg */
function zeSetTile(tx,ty,v){const N=Z.N;if(tx<1||ty<1||tx>=N-1||ty>=N-1)return;const i=ty*N+tx;if(Z.M[i]===2||Z.M[i]===v)return;ZE.cur.push(['t',i,Z.M[i]]);Z.zeOrig=Z.zeOrig||{};if(!(i in Z.zeOrig))Z.zeOrig[i]=Z.M[i];Z.M[i]=v;ZE.dirty=true;ZE.miniT=1}
function zeAt(w){let best=null,bd=40;for(const t of ['portals','st','wps','torches','camps','chests','nodes','fish','decor']){const L=Z[t];if(!Array.isArray(L))continue;for(let i=0;i<L.length;i++){const o=L[i];if(o.x<-1e5)continue;const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<bd){bd=d;best={t,i,o}}}}
 if(Z.zeObj)for(let i=0;i<Z.zeObj.length;i++){const o=Z.zeObj[i];const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<bd){bd=d;best={t:'zeObj',i,o}}}return best}
function zeApplyTool(w,first){const tx=Math.floor(w.x/T),ty=Math.floor(w.y/T),key=tx+','+ty;if(!first&&key===ZE.last&&ZE.tool!=='flytta')return;ZE.last=key;const b=ZE.br-1,cx=(tx+.5)*T,cy=(ty+.5)*T;
 if(ZE.tool==='vagg'||ZE.tool==='golv'||ZE.tool==='vatten'){const v=ZE.tool==='vagg'?1:ZE.tool==='golv'?0:3;for(let y=ty-b;y<=ty+b;y++)for(let x=tx-b;x<=tx+b;x++)zeSetTile(x,y,v);return}
 if(!first)return;
 if(ZE.tool==='trappa'||ZE.tool==='bro'||ZE.tool==='fackla'){Z.zeObj=Z.zeObj||[];const ex=Z.zeObj.find(o=>o.k===ZE.tool&&Math.hypot(o.x-cx,o.y-cy)<4);if(ex&&ZE.tool!=='fackla'){ZE.cur.push(['r',ex,ex.r]);ex.r=(ex.r+1)&3;ZE.dirty=true;return}
  const o={k:ZE.tool,x:cx,y:cy,r:0};Z.zeObj.push(o);ZE.cur.push(['a',o]);if(o.k==='fackla')Z.torches.push({x:cx,y:cy,post:1,ze:1});if(o.k==='bro'||o.k==='trappa')zeSetTile(tx,ty,0);ZE.dirty=true;return}
 if(ZE.tool==='radera'){const h=zeAt(w);if(!h)return;if(h.t==='zeObj'){Z.zeObj.splice(h.i,1);if(h.o.k==='fackla')Z.torches=Z.torches.filter(t=>!(t.ze&&t.x===h.o.x&&t.y===h.o.y));ZE.cur.push(['d',h.o]);ZE.dirty=true;return}
  if(['decor','torches','chests','nodes'].includes(h.t)){h.o._rx=h.o.x;h.o.x=-1e6;Z.zeRm=Z.zeRm||new Set();Z.zeRm.add(h.t+':'+h.i);ZE.cur.push(['x',h]);ZE.dirty=true;return}msg('Portaler och stationer kan flyttas men inte tas bort');return}
 if(ZE.tool==='flytta'){const h=zeAt(w);if(h&&h.t!=='zeObj'||h&&h.t==='zeObj'){ZE.drag=Object.assign(h,{ox:h.o.x,oy:h.o.y})}}}
function zeEndStroke(){if(ZE.drag){const h=ZE.drag;ZE.drag=null;if(h.o.x!==h.ox||h.o.y!==h.oy){ZE.cur.push(['m',h]);ZE.dirty=true}}if(ZE.cur&&ZE.cur.length){ZE.undo.push(ZE.cur);if(ZE.undo.length>80)ZE.undo.shift()}ZE.cur=[];if(ZE.miniT){ZE.miniT=0;zeMini(Z)}zeUI()}
function zeUndo(){const ops=ZE.undo.pop();if(!ops)return;for(const op of ops.reverse()){if(op[0]==='t')Z.M[op[1]]=op[2];else if(op[0]==='a'){Z.zeObj=Z.zeObj.filter(o=>o!==op[1]);if(op[1].k==='fackla')Z.torches=Z.torches.filter(t=>!(t.ze&&t.x===op[1].x&&t.y===op[1].y))}else if(op[0]==='d'){Z.zeObj.push(op[1]);if(op[1].k==='fackla')Z.torches.push({x:op[1].x,y:op[1].y,post:1,ze:1})}else if(op[0]==='r')op[1].r=op[2];else if(op[0]==='m'){op[1].o.x=op[1].ox;op[1].o.y=op[1].oy}else if(op[0]==='x'){op[1].o.x=op[1].o._rx;op[1].o._rx=null;Z.zeRm&&Z.zeRm.delete(op[1].t+':'+op[1].i)}}ZE.dirty=true;zeMini(Z);zeUI()}
function zeSerialize(){const N=Z.N,t=[];if(Z.zeOrig)for(const k in Z.zeOrig){const i=+k;if(Z.M[i]!==Z.zeOrig[k])t.push(i+':'+Z.M[i])}
 const mv=[];for(const L of ['portals','st','wps','torches','camps','chests','nodes','fish','decor'])(Z[L]||[]).forEach((o,i)=>{if(o.ze||o.x<-1e5)return;if(o._ox==null&&o._mvx==null)return;const ox=o._ox!=null?o._ox:o._mvx,oy=o._ox!=null?o._oy:o._mvy;if(o.x!==ox||o.y!==oy)mv.push({t:L,i,x:Math.round(o.x),y:Math.round(o.y)})});
 return{v:1,t:t.join(','),mv,ad:(Z.zeObj||[]).map(o=>({k:o.k,x:Math.round(o.x),y:Math.round(o.y),r:o.r})),rm:[...(Z.zeRm||[])],by:hero.name,at:Date.now()}}
function zeSave(){if(!db){msg('Kräver inloggning');return}const d=zeSerialize();db.doc('maps/'+zeKey(Z.z)).set(d).then(()=>{ZE.dirty=false;ZEDATA[Z.z]=d;msg('Zonen sparad · alla spelare ser ändringarna');if(room)room.emit('adm',{cmd:'zone',to:'*',z:Z.z}).catch(()=>{});zeUI()}).catch(()=>msg('Kunde inte spara · är du admin?'))}
function zeReset(){if(!confirmReset){confirmReset=1;msg('Tryck Återställ igen för att ta bort alla ändringar i zonen');setTimeout(()=>confirmReset=0,3000);return}confirmReset=0;if(!db)return;db.doc('maps/'+zeKey(Z.z)).set({v:1,t:'',mv:[],ad:[],rm:[],by:hero.name,at:Date.now()}).then(()=>{msg('Zonen återställd · ladda om för att se originalet');ZE.dirty=false}).catch(()=>msg('Kunde inte återställa'))}
let confirmReset=0;
/* verktygsrad */
function zeUI(){let bar=$('#zeBar');if(!ZE.on){if(bar)bar.remove();return}if(!bar){bar=el('div',{id:'zeBar'});document.body.append(bar)}
 const B=(t,f,on,cls)=>{const b=el('button',{type:'button',className:'btn'+(on?' gold':'')+(cls?' '+cls:''),textContent:t});b.onclick=e=>{e.stopPropagation();f()};return b};
 bar.replaceChildren(el('b',{textContent:'Redigera '+(ZN[Z.z]||Z.z)}),...ZET.map(([k,n])=>B(n,()=>{ZE.tool=k;zeUI()},ZE.tool===k)),B('Pensel '+ZE.br,()=>{ZE.br=ZE.br%3+1;zeUI()}),B('Ångra',zeUndo),B(ZE.dirty?'Spara •':'Spara',zeSave,false,ZE.dirty?'gold':''),B('Återställ',zeReset,false,'red'),B('Klar',()=>zeToggle(false)),
  el('small',{textContent:{vagg:'Klicka och dra för att bygga väggar',golv:'Klicka och dra för att göra golv',vatten:'Klicka och dra för att göra vatten',trappa:'Klicka för trappa · klicka igen för att vrida',bro:'Klicka för bro över vatten · klicka igen för att vrida',fackla:'Klicka för att sätta en fackla',flytta:'Dra portaler, stationer, waypoints, kistor, läger med mera',radera:'Klicka på en trappa, bro, fackla, dekor eller kista för att ta bort'}[ZE.tool]||''}))}
function zeToggle(on){if(on&&!isAdmin()){msg('Bara admins kan redigera zoner');return}if(on&&(String(Z.z).startsWith('hus:')||String(Z.z).startsWith('hem:')||Z.gm)){msg('Den här platsen kan inte redigeras');return}if(!on&&ZE.dirty){msg('Du har osparade ändringar · tryck Spara eller Klar igen');ZE.dirty=false;return}ZE.on=on;ZE.undo=[];ZE.cur=[];closePnl();zeUI();if(on)msg('Redigeringsläge · WASD för att gå runt')}
/* mus och touch i redigeringsläget */
addEventListener('pointerdown',e=>{if(!ZE.on||!hero||e.target!==cv)return;if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(_){}ZE.down=true;ZE.cur=[];ZE.last='';zeApplyTool(gmWorld(e.clientX,e.clientY),true)},true);
addEventListener('pointermove',e=>{if(!ZE.on||e.target!==cv&&!ZE.down)return;if(e.pointerType==='mouse')mouseW={cx:e.clientX,cy:e.clientY};if(!ZE.down)return;e.stopImmediatePropagation();const w=gmWorld(e.clientX,e.clientY);if(ZE.drag){ZE.drag.o.x=Math.round(w.x);ZE.drag.o.y=Math.round(w.y);if(ZE.drag.o._ox==null&&ZE.drag.t!=='zeObj'){ZE.drag.o._mvx=ZE.drag.ox;ZE.drag.o._mvy=ZE.drag.oy}}else zeApplyTool(w,false)},true);
const zeUp=e=>{if(!ZE.on||!ZE.down)return;ZE.down=false;e.stopImmediatePropagation();zeEndStroke()};addEventListener('pointerup',zeUp,true);addEventListener('pointercancel',zeUp,true);
addEventListener('keydown',e=>{if(!ZE.on||typing())return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();zeUndo()}if(e.key==='Escape')zeToggle(false)},true);
/* kommandot /redigera och admin-meddelanden om ändrade zoner */
const _admCmdZE=admCmd;admCmd=function(c,args){if(c==='redigera'||c==='edit'){zeToggle(!ZE.on);return}return _admCmdZE(c,args)};
ADMH.push(['/redigera','Redigera zonen du står i (väggar, trappor, flytta portaler)']);
const _sendChatZE=sendChat;sendChat=function(t){const s=clean(t);if(/^\/(redigera|edit)\b/i.test(s)){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}zeToggle(!ZE.on);return}return _sendChatZE(t)};
const _onAdmZE=onAdm;onAdm=function(m){const d=m.data||{};if(d.cmd==='zone'&&m.by&&ADMU.has(String(m.by))&&!m.sameTab){const z=String(d.z||'');if(ZONES[z]&&ZESUB[z]&&ZESUB[z].get)ZESUB[z].get().then(s=>{const v=s&&s.exists?s.data():null;ZEDATA[z]=v;if(v)zeApply(ZONES[z],v)}).catch(()=>{});return}return _onAdmZE(m)};

/* admin: /drop <namn> [nivå|antal] – skapa föremål, material, husdjur, riddjur */
const dNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const DRR=[['vanlig',0],['magisk',1],['sallsynt',2],['rare',2],['epic',3],['legendarisk',4],['leg',4],['legendary',4],['mythic',5]];
function admMk(s,b,r,lv,n){const rr=RAR[r],it={id:nid(),s,b,r,lv:Math.max(1,Math.min(60,lv|0)),dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0,n:b,v:0};
 baseStats(it,(.9+Math.random()*.2)*rr.m);
 for(let i=0;i<rr.a;i++)affRoll(it,pickAff(s),r)
 const low=b.toLowerCase();it.n=n||(r===3?PRE[Math.random()*PRE.length|0]+' '+low+' av '+SUF[Math.random()*SUF.length|0]:r>=1?PRE[Math.random()*PRE.length|0]+' '+low:r===4?LEG[s][Math.random()*LEG[s].length|0]:b);
 if(r>=4&&s==='vapen')it.fx=Object.keys(FXN)[Math.random()*4|0];if(r>=4)it.pw=randPw();it.v=value(it);return it}
function dropCat(){const C=[],cls=hero.cls;
 for(const s of SLOTS){if(s==='pet')continue;
  for(const b of SL[s])C.push({n:b,t:'Föremål',g:(lv,r)=>admMk(s,b,r==null?3:r,lv)});
  for(const n of (LEG[s]||[]))C.push({n,t:'Legendary',g:lv=>admMk(s,s==='vapen'&&CLW[cls]?CLW[cls][0]:SL[s][0],4,lv,n)})}
 for(const k in SETS)for(const s of SETSLOTS){const b=SL[s][0];C.push({n:setName(k,cls)+' '+b.toLowerCase(),t:'Set',g:lv=>mkSet(k,s,Math.max(1,lv),cls)})}
 C.push({n:'Odödlighetens mantel',t:'Mythic',g:()=>mkImmortal()});
 for(const k in PETS)C.push({n:PETS[k].n,t:'Husdjur',g:()=>mkPet(k)});
 for(const k in MOUNTS)C.push({n:MOUNTS[k].n,t:'Riddjur',m:k});
 for(const k in MATN)C.push({n:MATN[k],t:'Material',mat:k});
 C.push({n:'Läkedryck',t:'Dryck',pot:1},{n:'Guld',t:'Guld',gold:1},{n:'Ära',t:'Ära',hon:1});
 return C}
function dropFind(q){const C=dropCat(),x=dNorm(q);if(!x)return{list:[]};
 const ex=C.filter(c=>dNorm(c.n)===x);if(ex.length)return{hit:ex[0]};
 const st=C.filter(c=>dNorm(c.n).startsWith(x)),inc=C.filter(c=>!st.includes(c)&&dNorm(c.n).includes(x));const all=[...st,...inc];
 return all.length===1?{hit:all[0]}:{list:all}}
function admDrop(args){let w=String(args||'').trim().split(/\s+/).filter(Boolean);
 if(w[0]&&dNorm(w[0])==='item')w.shift();
 if(!w.length){addChat('s','Admin','/drop <namn> [nivå eller antal] · t.ex. /drop svärd 20, /drop legendarisk yxa, /drop gravsång, /drop järnmalm 50, /drop häst');openChat();return}
 let N=null;if(w.length>1&&/^\d+$/.test(w[w.length-1]))N=+w.pop();
 let r=null;w=w.filter(t=>{const m=DRR.find(d=>d[0]===dNorm(t));if(m){r=m[1];return false}return true});
 const q=w.join(' ');const f=q?dropFind(q):{list:[]};
 if(!f.hit){if(!f.list.length){msg('Hittar inget som heter "'+q+'"');return}addChat('s','Admin','Flera träffar: '+f.list.slice(0,10).map(c=>c.n).join(', ')+(f.list.length>10?' …':''));openChat();return}
 const c=f.hit,a=()=>Math.random()*6.28;
 if(c.mat){const n=Math.max(1,Math.min(9999,N||10));hero.mat[c.mat]=(hero.mat[c.mat]||0)+n;msg('+'+n+' '+c.n);snd('coin');dirty=1;return}
 if(c.pot){const n=Math.max(1,Math.min(99,N||5));hero.pots+=n;msg('+'+n+' läkedrycker');dirty=1;return}
 if(c.hon){const n=Math.max(1,Math.min(1e6,N||500));hero.honor+=n;msg('+'+n+' ära');dirty=1;return}
 if(c.gold){const n=Math.max(1,Math.min(1e7,N||1000));loot.push({x:P.x+40,y:P.y+10,k:'guld',v:n});msg(n+' guld på marken');return}
 if(c.m){if(hero.mounts.includes(c.m)){msg('Du har redan '+c.n);return}hero.mounts.push(c.m);dirty=1;msg('Nytt riddjur: '+c.n);snd('coin');return}
 const lv=N||hero.lvl;let it=c.g(lv,r);if(r!=null&&c.t==='Legendary')it.r=3;
 it=fixItem(it)||it;const g=a();loot.push({x:P.x+Math.cos(g)*40,y:P.y+Math.sin(g)*25+20,k:'sak',it});
 fxAdd({k:'ring',x:P.x,y:P.y+20,r:50,c:RAR[it.r].c,t:.5,m:.5});snd('coin');msg('Släppte '+it.n+' (nivå '+it.lv+', '+RAR[it.r].n.toLowerCase()+')')}
ADMH.push(['/drop <namn> [nivå|antal]','Skapa föremål, material, husdjur eller riddjur (t.ex. /drop legendarisk svärd 30)']);
const _sendChatDR=sendChat;sendChat=function(t){const s=clean(t);const m=/^\/(drop|ge|item)\b\s*(.*)$/i.exec(s);if(m&&hero){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}admDrop(m[2]);return}return _sendChatDR(t)};


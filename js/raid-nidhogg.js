/* Mörkervalv · raid-nidhogg.js — Nidhöggs näste + fackelraiden
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== raid: Nidhöggs näste =================== */
Object.assign(ZN,{drake:'Nidhöggs näste'});Object.assign(ZLV,{drake:[60,60]});Object.assign(PCOL,{drake:'#ff6a2a'});
PAL.drake=Object.assign({},PAL.vulkan,{fog:.5});WSUB.drake='Raid · Nidhögg';
if(WM.vulkan)WM.drake=[WM.vulkan[0]-90,WM.vulkan[1]-70];WL.push(['vulkan','drake']);
TI.nid={t:'Nidhöggs bane',c:'#ff6a2a',req:'Fäll Nidhögg',ok:h=>(h.cnt.nid||0)>=1};
const DRC={x:32,y:28};
GEN11.drake=(Z,R,carve,P2)=>{Z.M.fill(1);for(let x=3;x<=14;x++)carve(x,28,2);carve(32,28,19);carve(7,28,3);
 Z.portals=[{...P2(4.5,28.5),to:'vulkan'}];Z.sx=8.5*T;Z.sy=28.5*T;Z.safe={x:7.5,y:28.5,r:2.6};Z.drHome={x:(DRC.x+9.5)*T,y:(DRC.y+.5)*T};Z.drC={x:(DRC.x+.5)*T,y:(DRC.y+.5)*T};
 for(let k=0;k<20;k++){const a=k/20*6.28;Z.torches.push({x:(DRC.x+.5+Math.cos(a)*18)*T,y:(DRC.y+.5+Math.sin(a)*18)*T,post:1})}};
{const _gzDR=genZone;genZone=function(z){const Zn=_gzDR(z);try{if(z==='vulkan'){const s=openSpot(Zn,(Zn.C+7.5)*T,(Zn.C+6.5)*T);if(s)Zn.portals.push({x:s.x,y:s.y,to:'drake'})}}catch(e){}return Zn}}
{const _trDR=travel;travel=function(to,o){if(to==='drake'&&hero&&hero.lvl<58&&!isAdmin()){msg('Nidhöggs näste kräver nivå 58');return}return _trDR(to,o)}}

/* ---------- tillstånd ---------- */
const DRN='Nidhögg',DRP={hp:117647,ring:.4,cone:.65,ice:.35,penta:.09,slime:.035,claw:.13,flame:.05};
const DR={init:0,lead:false,ep:0,graceUntil:0,graceStart:0,hp:1,mhp:1,x:0,y:0,f:Math.PI,tg:'',ph:0,fly:0,flyT:0,dd:0,k:0,pt:0,rt:0,ev:[],eid:0,thr:{},tau:'',tauT:0,cd:{},en:0,mo:'',moT:0,emp:0};
const DM={x:0,y:0,r:58,raidb:1,drb:1,boss:1,hp:1,mhp:1,lv:62,db:{},t:3,hit:0,dead:1,f:Math.PI,fly:0,ph:0,wk:0};
let drRemote=null,drLastK=null,drLastPh=-1,drOn=0,drMeleeCd=0,drStack=0,drStackT=0,drFree=0,drAlt=0,drSeenRemote=0,drMaxEpSeen=0;const DEV=new Map();
const drPlayers=()=>{const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:myRole()}];for(const q of peers.values())if(q.z==='drake')a.push({id:q.id,x:q.x,y:q.y,dead:!!q.dead,ro:(q.lk&&q.lk.ro)||'dmg'});return a};
const drTargetable=()=>!DM.dead&&!DM.fly&&DM.mhp>1&&DM.ph>0;
function drReset(n){Object.assign(DR,{mhp:Math.round(DRP.hp*3.4),x:Z.drHome.x,y:Z.drHome.y,f:Math.PI,tg:'',ph:0,fly:0,flyT:0,dd:0,pt:0,ev:[],thr:{},tau:'',tauT:0,cd:{},en:0,mo:'',moT:0,emp:0,init:1});DR.hp=DR.mhp;DR.ep=(DR.ep||0)+1}
function drOut(){return{h:Math.round(DR.hp),m:DR.mhp,x:Math.round(DR.x),y:Math.round(DR.y),f:Math.round(DR.f*100)/100,tg:DR.tg,ph:DR.ph,fl:DR.fly,dd:DR.dd,k:DR.k,pt:DR.pt,en:DR.en,mo:DR.mo,ep:DR.ep||0,ev:DR.ev.slice(-30)}}
function drIn(s){if(!s||typeof s!=='object')return null;const n=v=>Number.isFinite(+v)?+v:0;
 return{h:n(s.h),m:n(s.m),x:n(s.x),y:n(s.y),f:n(s.f),tg:String(s.tg||'').slice(0,60),ph:Math.max(0,Math.min(5,n(s.ph)|0)),fl:s.fl?1:0,dd:s.dd?1:0,k:n(s.k),pt:n(s.pt),en:s.en?1:0,ep:Math.max(0,Math.min(1e6,n(s.ep)|0)),mo:String(s.mo||'').slice(0,60),
  ev:(Array.isArray(s.ev)?s.ev:[]).slice(0,34).filter(e=>e&&typeof e==='object').map(e=>({i:String(e.i||'').slice(0,40),k:String(e.k||'').slice(0,8),x:n(e.x),y:n(e.y),t:n(e.t),d:n(e.d),a:n(e.a),r:n(e.r),id:String(e.id||'').slice(0,60)}))}}
const drState=()=>DR.lead&&DR.init?drOut():drRemote;
/* (e) boss-nollställning: en ny ledare utan fjärrstate nollställde bossen direkt.
   Nu: (1) alla i draken sänder sitt senast kända state (pushPresence sänder
   drState() även som följare), (2) den som tappar ledarskapet sparar sitt
   live-state som drRemote innan det skrivs över, (3) en ny ledare tar det
   bästa kända fjärrstatet från vilken peer som helst (ep = nollställnings-
   generation, sedan lägst liv = färskast inom generationen), (4) finns inget
   state alls väntar ledaren en grace-period innan drReset — aldrig direkt
   vid övertagande/inträde. Wipe (alla döda) och tom arena nollställer
   fortfarande, via drLead som förut. */
const DR_GRACE=10000,DR_GRACE_ALONE=2000,DR_GRACE_MAX=60000;
const drValid=s=>!!s&&typeof s==='object'&&s.m>0;
const drBetter=(a,b)=>{if(!drValid(a))return false;if(!drValid(b))return true;if((a.ep||0)!==(b.ep||0))return(a.ep||0)>(b.ep||0);return a.h<b.h};
function drNoteSeen(s){if(drValid(s)){drSeenRemote=1;drMaxEpSeen=Math.max(drMaxEpSeen,s.ep||0)}}
function drBestRemote(lid){let best=null;
 const consider=s=>{drNoteSeen(s);if(drBetter(s,best))best=s};
 const lq=[...peers.values()].find(q=>q.id===lid);if(lq&&lq.dr)consider(lq.dr);
 consider(drRemote);
 for(const q of peers.values())if(q.z==='drake'&&q.id!==lid&&q.dr)consider(q.dr);
 return best}
function drAdoptRemote(s){Object.assign(DR,{hp:s.h,mhp:s.m,x:s.x,y:s.y,f:s.f,ph:s.ph,fly:s.fl,dd:s.dd,k:s.k,pt:s.pt,en:s.en,mo:'',ev:[],cd:{},rt:20,init:1,flyT:s.fl?12:0,ep:s.ep||0,graceUntil:0,graceStart:0});drNoteSeen(s)}

/* ---------- ledaren styr bossen ---------- */
function drEv(k,o){DR.ev.push(Object.assign({i:(++DR.eid)+'-'+String(myLab).slice(-4),k,t:1.6,d:0,x:0,y:0,a:0,r:0,id:''},o))}
function drSched(ps,dt){const alive=ps.filter(p=>!p.dead),cdm=DR.en?.6:1,ph=DR.ph,C=Z.drC;
 const tick=(k,every,first,fn)=>{if(DR.cd[k]==null)DR.cd[k]=first;DR.cd[k]-=dt;if(DR.cd[k]<=0){DR.cd[k]=every*cdm;fn()}};
 const pick=(n,noTank)=>{let a=alive.filter(p=>!noTank||p.id!==DR.tg);if(!a.length)a=alive;return a.slice().sort(()=>Math.random()-.5).slice(0,n)};
 const ground=ph===1||ph===3||ph===5;
 if(ground){
  tick('ring',ph===5?7:ph===3?8:9,5,()=>{for(const p of pick(ph===5?4:3,true))drEv('ring',{x:Math.round(p.x),y:Math.round(p.y),t:1.8,r:72})});
  tick('cone',ph===5?9:11,8,()=>{let far=null,fd=-1;for(const p of alive){const d=Math.hypot(p.x-DR.x,p.y-DR.y);if(d>fd){fd=d;far=p}}if(far){const a=Math.atan2(far.y-DR.y,far.x-DR.x);DR.f=a;drEv('cone',{x:Math.round(DR.x),y:Math.round(DR.y),a:Math.round(a*100)/100,t:1.7,r:330})}});
  tick('slime',ph===1?15:ph===3?12:10,10,()=>{for(const p of pick(ph===1?1:2,true))drEv('slime',{x:Math.round(p.x),y:Math.round(p.y),t:1.1,d:14,r:64})});
  if(ph>=3){tick('stun',ph===5?25:30,10,()=>{const p=pick(1,true)[0];if(p)drEv('stun',{id:p.id,t:1.5,x:Math.round(p.x),y:Math.round(p.y)})});
   tick('morph',ph===5?30:36,20,()=>{const o=pick(1,false)[0];if(o&&!DR.mo){DR.mo=o.id;DR.moT=12;drEv('morph',{id:o.id,t:.6,d:12})}})}
  if(ph===1||ph===3)tick('penta13',ph===1?20:16,12,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}));
  if(ph===5){tick('penta5',18,6,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}));
   tick('smoke5',40,15,()=>drEv('smoke',{t:.5,d:12}));tick('adds5',30,12,()=>drEv('adds',{t:.5}))}}
 else{// i luften
  tick('ice',DR.en?.7:1.1,1.5,()=>{for(let i=0;i<2;i++){const a=Math.random()*6.28,r=Math.random()*17*T;drEv('ice',{x:Math.round(C.x+Math.cos(a)*r),y:Math.round(C.y+Math.sin(a)*r),t:2,r:58})}});
  tick('iceP',4,2.5,()=>{for(const p of alive)drEv('ice',{x:Math.round(p.x),y:Math.round(p.y),t:2,r:58})});
  tick('flame',DR.en?.35:.5,1.2,()=>{const fx2=DR.x+Math.cos(DR.f)*90,fy2=DR.y+Math.sin(DR.f)*60;drEv('flame',{x:Math.round(fx2),y:Math.round(fy2),t:.45,d:6,r:54})});
  tick('penta',ph===4?8:11,ph===4?3:6,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}))}}
function drLead(dt,ps){const now=Date.now(),alive=ps.filter(p=>!p.dead);
 if(DR.dd){DR.rt-=dt;if(DR.rt<=0)drReset(ps.length);return}
 // dra igång striden
 if(!DR.ph){let near=false;for(const p of alive)if(Math.hypot(p.x-DR.x,p.y-DR.y)<430)near=true;if(near||DR.hp<DR.mhp){DR.ph=1;DR.pt=now;DR.cd={}}else return}
 // wipe: hela gruppen död
 if(ps.length&&ps.every(p=>p.dead)){DR.wipeT=(DR.wipeT||0)+dt;if(DR.wipeT>1.5){DR.wipeT=0;drReset(ps.length);return}}else DR.wipeT=0;
 // wipe: ingen lever i salen
 const inArena=alive.filter(p=>Math.hypot(p.x-Z.drC.x,p.y-Z.drC.y)<20*T);DR.emp=inArena.length?0:DR.emp+dt;if(DR.emp>8){drReset(ps.length);return}
 if(!DR.en&&now-DR.pt>8*60e3){DR.en=1}
 // faser
 const f=DR.hp/DR.mhp;
 if(DR.ph===1&&f<=.7){DR.ph=2;DR.fly=1;DR.flyT=25;DR.cd={};drEv('adds',{t:1.5})}
 else if(DR.ph===3&&f<=.35){DR.ph=4;DR.fly=1;DR.flyT=20;DR.cd={};drEv('smoke',{t:.5,d:18});drEv('adds',{t:2})}
 if(DR.fly){DR.flyT-=dt;const C=Z.drC,a=now/3200;DR.x+=(C.x+Math.cos(a)*400-DR.x)*Math.min(1,dt*1.5);DR.y+=(C.y+Math.sin(a*2)*230-DR.y)*Math.min(1,dt*1.5);DR.f=Math.atan2(Math.cos(a*2)*460,-Math.sin(a)*400);
  if(DR.flyT<=0){DR.fly=0;DR.ph=DR.ph===2?3:5;DR.cd={}}}
 else{// mål: hån > hot > närmast
  let tg=null;if(DR.tau&&DR.tauT>now){tg=alive.find(p=>p.id===DR.tau)}
  if(!tg){let best=-1;for(const p of alive){const t2=DR.thr[p.id]||0;if(t2>best){best=t2;tg=p}}}
  if(!tg||!(DR.thr[tg.id]>0)){let bd=1e9;for(const p of alive){const d=Math.hypot(p.x-DR.x,p.y-DR.y);if(d<bd){bd=d;tg=p}}}
  DR.tg=tg?tg.id:'';if(tg){const d=Math.hypot(tg.x-DR.x,tg.y-DR.y);if(!DR.ev.some(e=>e.k==='cone'&&e.t>0))DR.f=Math.atan2(tg.y-DR.y,tg.x-DR.x);if(d>115){const sp=(DR.en?150:95)*dt,nx=DR.x+(tg.x-DR.x)/d*sp,ny=DR.y+(tg.y-DR.y)/d*sp;if(!blocked(nx,ny,30)){DR.x=nx;DR.y=ny}}}}
 if(DR.mo){DR.moT-=dt;if(DR.moT<=0)DR.mo=''}
 drSched(ps,dt);
 for(const e of DR.ev)e.t=Math.round((e.t-dt)*100)/100;DR.ev=DR.ev.filter(e=>e.t>-(e.d||0)-.4);
 if(DR.hp<=0){DR.hp=0;DR.dd=1;DR.k=now;DR.rt=90;DR.ev=[];DR.fly=0;DR.mo=''}}

/* ---------- varje klient ---------- */
function drTrue(frac,tag){if(P.dead>0||!S)return;const mit=1-S.def/(S.def+60);let d=frac*S.mhp/Math.max(.02,mit);if(DM.en)d*=2.5;hurtP(d);if(tag)pop(P.x,P.y-70,tag,'#ff8a5a')}
function drSegD(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,l=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((px-ax)*vx+(py-ay)*vy)/l));return Math.hypot(px-ax-vx*t,py-ay-vy*t)}
function drStar(e){const p=[];for(let i=0;i<5;i++){const a=e.a+i*Math.PI*2/5-Math.PI/2;p.push([e.x+Math.cos(a)*e.r,e.y+Math.sin(a)*e.r])}return[0,2,4,1,3,0].map(i=>p[i])}
function drUpdate(dt,now){if(!Z.drHome)return;drTick();
 const ps=drPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0],lead=lid===myLab;
 if(lead&&!DR.lead){DR.lead=true;DR.graceUntil=0;DR.graceStart=0;const rs=drBestRemote(lid);
  if(rs&&(!DR.init||drBetter(rs,{h:DR.hp,m:DR.mhp,ep:DR.ep||0})))drAdoptRemote(rs)}
 if(lead&&!DR.init){const rs=drBestRemote(lid);
  if(rs)drAdoptRemote(rs);
  else{if(!DR.graceUntil){DR.graceStart=now;DR.graceUntil=now+(ps.length<=1?DR_GRACE_ALONE:DR_GRACE)}
   if(now>=DR.graceUntil&&(!drSeenRemote||now>=DR.graceStart+DR_GRACE_MAX)){DR.ep=drMaxEpSeen||0;drReset(ps.length);DR.graceUntil=0;DR.graceStart=0}}}
 if(!lead){if(DR.lead&&DR.init)drRemote=drOut();DR.lead=false;DR.graceUntil=0;DR.graceStart=0;const rs=drBestRemote(lid);if(rs)drRemote=rs}
 if(DR.lead&&DR.init)drLead(dt,ps);
 const s=drState();if(!s||!s.m){DM.dead=1;return}
 DM.dead=s.dd?1:0;DM.mhp=s.m;if(DR.lead||Math.abs(DM.hp-s.h)>s.m*.02||DM.hp<s.h)DM.hp=s.h;DM.ph=s.ph;DM.en=s.en;DM.mo=s.mo;
 const pfly=DM.fly;DM.fly=s.fl;drAlt+=((s.fl?1:0)-drAlt)*Math.min(1,dt*1.6);
 const ox=DM.x,oy=DM.y;if(DR.lead){DM.x=DR.x;DM.y=DR.y}else{DM.x+=(s.x-DM.x)*Math.min(1,dt*6);DM.y+=(s.y-DM.y)*Math.min(1,dt*6);if(Math.hypot(s.x-DM.x,s.y-DM.y)>400){DM.x=s.x;DM.y=s.y}}
 DM.mv=Math.hypot(DM.x-ox,DM.y-oy)>.3||DM.fly;DM.wk+=dt*(DM.mv?4:0);DM.f+=Math.atan2(Math.sin(s.f-DM.f),Math.cos(s.f-DM.f))*Math.min(1,dt*5);DM.hit-=dt;DM.lunge=(DM.lunge||0)-dt;
 if(drLastK===null)drLastK=s.k||0;
 if(s.dd&&s.k&&s.k!==drLastK){drLastK=s.k;drReward()}
 if(s.ph!==drLastPh){if(drLastPh>0&&s.ph===0&&!s.dd){msg('Gruppen föll · Nidhögg återfår allt sitt liv');DEV.clear();mobs=mobs.filter(m=>!m.drAdd);drStack=0}if(drLastPh>=0&&!s.dd){if(s.ph===1)startCin(DRN,'Ni vågar störa mig i mitt näste? Jag gnager på världens rötter – och nu på era ben!',DM.x,DM.y,3);
   else if(s.ph===2)msg('Nidhögg lyfter! Se upp för istappar från taket');else if(s.ph===3)msg('Nidhögg landar – mörkret vaknar');else if(s.ph===4)msg('Nidhögg fyller salen med rök!');else if(s.ph===5)msg('Nidhögg är vansinnig – sista fasen!')}drLastPh=s.ph}
 if(s.en&&!DR._enMsg){DR._enMsg=1;msg('Nidhögg blir rasande!')}if(!s.en)DR._enMsg=0;
 // närstrid mot målet
 if(!s.dd&&s.ph&&!s.fl&&P.dead<=0){drMeleeCd-=dt;
  if(s.tg===myLab&&Math.hypot(DM.x-P.x,DM.y-P.y)<160&&drMeleeCd<=0){drMeleeCd=1.8;DM.lunge=.3;drStack=Math.min(10,drStack+1);drStackT=12;
   fxAdd({k:'arc',x:DM.x,y:DM.y,a:Math.atan2(P.y-DM.y,P.x-DM.x),r:170,t:.3,m:.3,boss:1});drClaw(drStack);
   pop(P.x,P.y-96,'Brännande klor ×'+drStack,'#ff6a2a');{const th0=(HRD[hrDf()]||HRD[0]).stk,th=th0||5;if(!th0){if(drStack===4)msg('Brännande klor ×4 · byt tank eller håll avstånd en stund!')}else if(drStack===th-1){msg('Brännande klor ×'+drStack+' · BYT TANK nu!');try{hrRop(0)}catch(e){}}else if(drStack>=th)msg('Brännande klor ×'+drStack+' · dödlig skada!')}}}
 if(drStack){drStackT-=dt;if(drStackT<=0){drStack=0}}
 // händelser
 for(const e of (s.ev||[])){if(!DEV.has(e.i))DEV.set(e.i,Object.assign({},e,{at:now+Math.max(0,e.t)*1000,done:0,tk:0}))}
 for(const [i,e] of DEV){const end=e.at+(e.d||0)*1000;
  if(now>end+3000){DEV.delete(i);continue}
  if(!e.done&&now>=e.at){e.done=1;drFire(e)}
  if(e.done&&now<end&&P.dead<=0){e.tk-=dt;if(e.tk<=0){e.tk=.5;
   if(e.k==='penta'){const pts=drStar(e);for(let j=0;j<5;j++)if(drSegD(P.x,P.y,pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1])<26){drTrue(DRP.penta);applyPDeb('burn');break}}
   if(e.k==='slime'&&Math.hypot(P.x-e.x,P.y-e.y)<e.r){drTrue(DRP.slime);P.db.slow={t:1,dps:0,tk:.5}}
   if(e.k==='flame'&&Math.hypot(P.x-e.x,(P.y-e.y)/.62)<e.r){drTrue(DRP.flame);applyPDeb('burn')}}}}
 // fastfrusen: andra spelare bryter loss dig
 if(P.db.stun&&P.db.stun.dr){let help=0;for(const q of peers.values())if(q.z==='drake'&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<75)help=1;if(help){drFree+=dt;if(drFree>=3){fxMark(P,'clean');delete P.db.stun;drFree=0;msg('Du bröts loss!');fxAdd({k:'boom',x:P.x,y:P.y,r:60,t:.4,m:.4,c:'frost'})}}}else drFree=0}
function drFire(e){const d=Math.hypot(P.x-e.x,P.y-e.y),alive=P.dead<=0;
 if(e.k==='flame'){const hx=DM.x+Math.cos(DM.f)*60,hy=DM.y-60-drAlt*150;fxAdd({k:'beam',x1:hx,y1:hy,x2:e.x,y2:e.y,c:'#ff8a2e',t:.35,m:.35});if(typeof gP==='function')for(let i=0;i<10;i++){const t=Math.random();gP({x:hx+(e.x-hx)*t+(Math.random()-.5)*14,y:hy+(e.y-hy)*t,vx:(Math.random()-.5)*40,vy:20,t:.4,c:Math.random()<.5?'#ffcf6a':'#ff6a1e',s:3,glow:1})}fxAdd({k:'boom',x:e.x,y:e.y,r:50,t:.35,m:.35});return}
 if(e.k==='ring'){fxAdd({k:'boom',x:e.x,y:e.y,r:e.r+10,t:.45,m:.45});if(alive&&d<e.r)drTrue(DRP.ring)}
 else if(e.k==='cone'){if(alive&&d<e.r){const a=Math.atan2(P.y-e.y,P.x-e.x);if(Math.abs(Math.atan2(Math.sin(a-e.a),Math.cos(a-e.a)))<.5){drTrue(DRP.cone,'Eldandning');applyPDeb('burn')}}}
 else if(e.k==='ice'){fxAdd({k:'boom',x:e.x,y:e.y,r:e.r,t:.4,m:.4,c:'frost'});if(alive&&d<e.r){drTrue(DRP.ice);applyPDeb('slow')}}
 else if(e.k==='stun'){if(e.id===myLab&&alive){P.db.stun={t:20,dps:0,tk:.5,dr:1};msg('Nidhöggs blick förstenar dig i 20 s · gruppen kan bryta loss dig genom att stå bredvid');pop(P.x,P.y-90,'Förstenad!','#ffcf3a')}else{const q=peers.get(e.id);if(q)msg((q.n||'En spelare')+' är förstenad · ställ dig bredvid för att bryta loss')}}
 else if(e.k==='adds'){if(alive)for(let i=0;i<2;i++){const a=Math.random()*6.28;const m=mkMobFrom(3,60,P.x+Math.cos(a)*240,P.y+Math.sin(a)*240,{local:1});m.night=0;m.drAdd=1;m.mhp*=30;m.hp=m.mhp;m.dmg*=14;m.tint='#ff5a1a';m.r*=.85;m.aggro=1;mobs.push(m)}msg('Drakungar kläcks!')}
 else if(e.k==='smoke')msg('Röken fyller salen…');
 else if(e.k==='morph'){const q=e.id===myLab?null:peers.get(e.id);msg('Nidhögg tar skepnad av '+(e.id===myLab?'dig':(q&&q.n)||'någon i gruppen')+'!')}}
function drHit(d){if(!drTargetable())return;DM.hit=.12;const th=d*(myRole()==='tank'?4:thrClsMul(hero&&hero.cls));if(DR.lead){DR.hp-=d;DR.thr[myLab]=(DR.thr[myLab]||0)+th}else if(room){room.emit('drd',{d:Math.round(d),th:Math.round(th)}).catch(()=>{});DM.hp-=d}}
function drTick(){if(!drOn&&room&&room.on){drOn=1;try{
 room.on('drd',m=>{if(!DR.lead||!Z||Z.z!=='drake'||m.sameTab||DR.dd||DR.fly||!DR.ph||!riOk(m.data&&m.data.ri))return;const d=Math.max(0,Math.min(2e5,num(m.data&&m.data.d))),th=Math.max(0,Math.min(1e6,num(m.data&&m.data.th)));DR.hp-=d;DR.thr[m.peer]=(DR.thr[m.peer]||0)+th},()=>{});
 room.on('drt',m=>{if(!DR.lead||!Z||Z.z!=='drake'||m.sameTab||!riOk(m.data&&m.data.ri))return;DR.tau=m.peer;DR.tauT=Date.now()+6000;let mx=0;for(const k in DR.thr)mx=Math.max(mx,DR.thr[k]);DR.thr[m.peer]=mx*1.2+100},()=>{})}catch(e){}}}
{const _tauDR=taunt;taunt=function(){const r=_tauDR();if(Z&&Z.z==='drake'&&drTargetable()&&Math.hypot(DM.x-P.x,DM.y-P.y)<320){if(DR.lead){DR.tau=myLab;DR.tauT=Date.now()+6000;let mx=0;for(const k in DR.thr)mx=Math.max(mx,DR.thr[k]);DR.thr[myLab]=mx*1.2+100}else if(room)room.emit('drt',{}).catch(()=>{});msg('Du hånar Nidhögg!')}return r}}
/* Steg 3 (N1): raidmekanik-meddelanden godtas bara från en känd spelare i samma zon, med cooldown per avsändare,
   högst ett hksr per avsändare och blodsugning (id), och för hkih inom räckhåll. */
const N1T=new Map();
function n1Ok(m,topic,cd,perId,near){const q=peers.get(m.peer);if(!q||q.z!==Z.z||q.dead)return false;if(near&&Math.hypot(q.x-P.x,q.y-P.y)>near)return false;const now=performance.now();
 if(N1T.size>400)N1T.clear();
 if(perId){const k=topic+':'+m.peer+':'+String(m.data&&m.data.id);if(N1T.has(k))return false;N1T.set(k,now)}
 if(cd){const k=topic+':'+m.peer;if(now-(N1T.get(k)||-1e9)<cd)return false;N1T.set(k,now)}return true}
function drReward(){if(Z.z!=='drake')return;cntAdd('nid');hero.cnt.nid=(hero.cnt.nid||0);msg('Nidhögg har fallit!');bossFx(DM.x,DM.y,true);gainMat('orb',5);bpXp(80);hero.gold+=800;pop(P.x,P.y-90,'+5 legendariska orber · +800 guld','#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});
 const ilv=Math.max(60,hero.lvl)+4,drops=[mkItem(ilv,.99,hero.cls,undefined,true),mkItem(ilv,.5,hero.cls,undefined,true),raidSetDrop('r',ilv)];if(Math.random()<.15)drops.push(raidSetDrop('l',ilv));if(Math.random()<.3)drops.push(mkPet('drake'));if(Math.random()<.15)drops.push(mkImmortal());
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:DM.x+Math.cos(a)*70,y:DM.y+50+Math.sin(a)*40,k:'sak',it})}dirty=1;save()}

/* ---------- koppling mot spelet ---------- */
{const _updDR=update;update=function(dt,now){_updDR(dt,now);if(hero&&Z&&Z.z==='drake')drUpdate(dt,performance.now())}}
{const _tgDR=targets;targets=function(){if(Z&&Z.z==='drake')return drTargetable()?[DM,...mobs]:mobs;return _tgDR()}}
{const _hbDR=hitBoss;hitBoss=function(d){if(Z&&Z.z==='drake'){drHit(d);return}return _hbDR(d)}}
{const _trDR2=travel;travel=function(to,o){const r=_trDR2(to,o);if(to==='drake'){DEV.clear();drRemote=null;DR.init=0;DR.lead=false;DM.dead=1;drLastK=null;drLastPh=-1;drStack=0;DR.graceUntil=0;DR.graceStart=0;DR.ep=0;drSeenRemote=0;drMaxEpSeen=0}return r}}

/* ---------- ritning: drake ---------- */
function drawNid(x,y,f,tm,o){o=o||{};const K=(o.k||2.5)*(o.rage?1.1:1),fly=o.alt||0,mv=o.mv,hit=o.hit>0,tw=Math.PI/2-f,sT=Math.sin(tw),cT=Math.cos(tw),Q=.45;
 const body=hit?'#ffb0a0':'#82161f',dark=hit?'#e07a70':'#3a0710',belly=hit?'#ffe0b0':'#d9a441',horn='#efe4d0',mem='#b0222c',HE=!(typeof GQ==='function')||GQ();
 g.save();g.translate(x,y);
 // skugga
 g.fillStyle='rgba(0,0,0,'+(.45-.2*fly)+')';g.beginPath();g.ellipse(0,6,(70+30*fly)*K/2.5,(22+8*fly)*K/2.5,0,0,7);g.fill();
 g.translate(0,-fly*150);g.scale(K,K);
 const Pp=(fw,sd,h)=>{const X=fw*sT-sd*cT,D=fw*cT+sd*sT;return[X,-h+D*Q,D]};
 const parts=[],add=(z,fn)=>parts.push({z,fn}),lw=1.6/K*2.2;
 const cap=(a,b,w,col)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+lw*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();
  if(HE&&w>3.5&&col!==horn){g.save();g.translate(0,w*.16);g.strokeStyle=shadeC(col,-.32);g.globalAlpha*=.55;g.lineWidth=w*.42;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore();g.save();g.translate(0,-w*.2);g.strokeStyle=shadeC(col,.34);g.globalAlpha*=.6;g.lineWidth=w*.26;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore()}};
 const ball=(p,r,col)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);if(HE){const gb=g.createRadialGradient(p[0]-r*.35,p[1]-r*.45,r*.1,p[0],p[1],r);gb.addColorStop(0,shadeC(col,.35));gb.addColorStop(.6,col);gb.addColorStop(1,shadeC(col,-.35));cbF(gb,lw)}else cbF(col,lw)};
 const run=mv?tm*7:0,bob=fly?Math.sin(tm*3)*2:mv?Math.abs(Math.sin(run))*1.2:Math.sin(tm*1.6)*.6,bh=24+bob,lunge=(o.lunge>0?6:0);
 // ben
 if(fly<.6)[[11,-7],[11,7],[-12,-8],[-12,8]].forEach(([fw,sd],i)=>{const ph=mv?Math.sin(run+(i%2?Math.PI:0)*((i>>1)?-1:1))*5:0,tuck=fly*14,top=Pp(fw,sd,bh-4),knee=Pp(fw+ph*.4-3,sd*1.15,bh*.5+tuck*.6),foot=Pp(fw+ph-tuck*.3,sd*1.1,Math.max(0,-ph*.2)+1+tuck);
  add(foot[2]-1,()=>{cap(top,knee,8,i<2?body:dark);cap(knee,foot,6.5,i<2?body:dark);for(const c of [-1.6,0,1.6]){const t2=Pp(fw+ph-tuck*.3+3.5,sd*1.1+c,1+tuck);cap(foot,t2,1.6,horn)}})});
 // svans
 {const n=9,pts=[];for(let i=0;i<=n;i++){const u=i/n,fw=-15-u*48,sd=Math.sin(tm*1.8-u*3)*u*10*(mv?1.3:1),h=bh-2-u*(fly?4:16)+Math.sin(u*3.1)*4;pts.push(Pp(fw,sd,h))}
  for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];add((a[2]+b[2])/2-.5,()=>{cap(a,b,10-i*.9,i%2?body:shadeC(body,-.08));if(i%2===0){const m2=[(a[0]+b[0])/2,(a[1]+b[1])/2];g.beginPath();g.moveTo(m2[0]-2.5,m2[1]-3);g.lineTo(m2[0],m2[1]-9+i*.4);g.lineTo(m2[0]+2.5,m2[1]-3);g.closePath();cbF(horn,lw*.8)}})}
  const e=pts[n],e2=pts[n-1];add(e[2],()=>{const a=Math.atan2(e[1]-e2[1],e[0]-e2[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);g.beginPath();g.moveTo(-2,-4);g.lineTo(9,0);g.lineTo(-2,4);g.closePath();cbF(dark,lw);g.restore()})}
 // vingar
 const flap=fly?Math.sin(tm*4.5):Math.sin(tm*1.3)*.25+(mv?Math.sin(tm*3)*.15:0),spread=.55+.45*Math.max(fly,.15);
 for(const sd of [-1,1]){const S2=sd,root=Pp(5,S2*7,bh+7),elb=Pp(-1,S2*(24+18*spread),bh+30+flap*16),wri=Pp(-10,S2*(40+26*spread),bh+24+flap*24),
   fing=[Pp(-30,S2*(42+22*spread),bh+2+flap*14),Pp(-26,S2*(28+14*spread),bh-2+flap*8),Pp(-16,S2*16,bh+2)],z=(root[2]+wri[2])/2;
  add(z,()=>{g.beginPath();g.moveTo(root[0],root[1]);g.lineTo(elb[0],elb[1]);g.lineTo(wri[0],wri[1]);let prev=wri;for(const p of fing){g.quadraticCurveTo((prev[0]+p[0])/2+2,(prev[1]+p[1])/2+5,p[0],p[1]);prev=p}g.lineTo(root[0],root[1]);g.closePath();
   const gr=g.createLinearGradient(root[0],root[1],fing[0][0],fing[0][1]);gr.addColorStop(0,hit?'#ffd0c0':shadeC(mem,-.35));gr.addColorStop(.55,hit?'#ffd0c0':mem);gr.addColorStop(1,hit?'#ffe0d0':shadeC(mem,.28));g.globalAlpha*=.92;cbF(gr,lw);g.globalAlpha/=.92;
   if(HE){g.save();g.clip();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(wri[0],wri[1],2,wri[0],wri[1],40);lg.addColorStop(0,'rgba(255,140,60,.28)');lg.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=lg;g.fillRect(wri[0]-45,wri[1]-45,90,90);g.globalCompositeOperation='source-over';
    g.strokeStyle='rgba(40,4,10,.35)';g.lineWidth=lw*.45;for(let k=0;k<fing.length;k++){const p=fing[k],q2=fing[k+1]||root;for(let s3=1;s3<3;s3++){const u=s3/3;g.beginPath();g.moveTo(wri[0]+(p[0]-wri[0])*u,wri[1]+(p[1]-wri[1])*u);g.quadraticCurveTo((p[0]+q2[0])/2,(p[1]+q2[1])/2+3,wri[0]+(q2[0]-wri[0])*u,wri[1]+(q2[1]-wri[1])*u);g.stroke()}}g.restore()}
   g.strokeStyle='rgba(30,4,8,.6)';g.lineWidth=lw*.9;for(const p of fing){g.beginPath();g.moveTo(wri[0],wri[1]);g.lineTo(p[0],p[1]);g.stroke()}
   cap(root,elb,4.2,dark);cap(elb,wri,3.4,dark);g.beginPath();g.moveTo(wri[0]-2,wri[1]);g.lineTo(wri[0]+2*S2,wri[1]-7);g.lineTo(wri[0]+2,wri[1]+1);g.closePath();cbF(horn,lw*.8)})}
 // kropp
 add(0,()=>{const pts=[Pp(-16,-8,bh),Pp(16,-9,bh+3),Pp(16,9,bh+3),Pp(-16,8,bh)],r=10;g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=r*2+lw*2;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.closePath();g.stroke();g.fillStyle=body;g.fill();g.strokeStyle=body;g.lineWidth=r*2;g.stroke();g.lineJoin='miter';
  const bl=[Pp(-13,-6,bh-8),Pp(14,-6,bh-6),Pp(14,6,bh-6),Pp(-13,6,bh-8)];g.fillStyle=belly;g.globalAlpha*=.9;g.beginPath();g.moveTo(bl[0][0],bl[0][1]);for(const q of bl)g.lineTo(q[0],q[1]);g.closePath();g.fill();g.globalAlpha/=.9;
  if(HE){g.save();g.strokeStyle='rgba(30,2,6,.35)';g.lineWidth=lw*.5;for(let i=-14;i<=14;i+=3.5)for(const sd2 of [-5,0,5]){const q=Pp(i,sd2,bh+5+Math.abs(sd2)*-.2);g.beginPath();g.arc(q[0],q[1],1.9,Math.PI*.15,Math.PI*.85);g.stroke()}
   g.globalCompositeOperation='lighter';const hc=Pp(10,0,bh-2),hp2=.5+.5*Math.sin(tm*2.2),gg=g.createRadialGradient(hc[0],hc[1],1,hc[0],hc[1],14);gg.addColorStop(0,'rgba(255,150,40,'+(.35+.25*hp2)+')');gg.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gg;g.beginPath();g.arc(hc[0],hc[1],14,0,7);g.fill();g.restore()}
  for(let i=-12;i<=14;i+=5){const s0=Pp(i,0,bh+10);g.beginPath();g.moveTo(s0[0]-2.6,s0[1]+1);g.lineTo(s0[0]+1,s0[1]-7);g.lineTo(s0[0]+2.6,s0[1]+1);g.closePath();cbF(horn,lw*.8)}});
 // hals och huvud
 const nb=Pp(14,0,bh+4),nm=Pp(22+lunge*.5,0,bh+14),hd=Pp(30+lunge,0,bh+22-lunge*.6),sn=Pp(42+lunge,0,bh+18-lunge*.6),jaw=Pp(40+lunge,0,bh+13-lunge*.3);
 add(hd[2]+.5,()=>{cap(nb,nm,11,body);cap(nm,hd,9.5,body);for(const p of [nm,Pp(26+lunge*.7,0,bh+19)]){g.beginPath();g.moveTo(p[0]-2,p[1]-4);g.lineTo(p[0]-1,p[1]-10);g.lineTo(p[0]+2,p[1]-4);g.closePath();cbF(horn,lw*.8)}
  const open=o.br?1:o.lunge>0?.6:.15;const jw=Pp(40+lunge,0,bh+13-lunge*.3-open*4);cap(hd,jw,6,dark);
  cap(hd,sn,8.5,body);ball(hd,7.4,body);
  for(const s2 of [-1,1]){const hb=Pp(27+lunge,s2*4.5,bh+27-lunge*.6),ht=Pp(17+lunge,s2*7,bh+33),hm=Pp(22+lunge,s2*7,bh+33);g.beginPath();g.moveTo(hb[0]-1.8,hb[1]);g.quadraticCurveTo(hm[0],hm[1]-3,ht[0],ht[1]);g.lineTo(hb[0]+1.8,hb[1]+.6);g.closePath();cbF(horn,lw*.9)}
  for(const s2 of [-1,1]){const e=Pp(36+lunge,s2*4.2,bh+23-lunge*.6);if(e[2]>hd[2]-3){g.save();g.shadowColor=o.rage?'#ff0600':'#ff8a1e';g.shadowBlur=HE?14:8;g.fillStyle=o.rage?'#ff1405':'#ffd34d';g.beginPath();g.ellipse(e[0],e[1],2.2,1.3,0,0,7);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.ellipse(e[0]+.4,e[1]-.2,.8,.5,0,0,7);g.fill();g.restore();if(HE){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,140,40,.25)';g.beginPath();g.arc(e[0],e[1],5,0,7);g.fill();g.restore()}}}
  if(HE&&open>.3){g.save();g.fillStyle=horn;for(let k=0;k<4;k++){const tp=Pp(33+lunge+k*2.2,0,bh+14-lunge*.3-open*1.5);g.beginPath();g.moveTo(tp[0]-.8,tp[1]-1);g.lineTo(tp[0],tp[1]+1.8);g.lineTo(tp[0]+.8,tp[1]-1);g.fill()}if(o.br){g.globalCompositeOperation='lighter';const mp=Pp(40+lunge,0,bh+15-lunge*.3),mg=g.createRadialGradient(mp[0],mp[1],1,mp[0],mp[1],10);mg.addColorStop(0,'rgba(255,230,140,.9)');mg.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=mg;g.beginPath();g.arc(mp[0],mp[1],10,0,7);g.fill()}g.restore()}
  const ns=Pp(44+lunge,0,bh+19-lunge*.6);g.fillStyle='#1a0406';g.beginPath();g.arc(ns[0],ns[1],1,0,7);g.fill();
  if(o.rage){for(let j=0;j<4;j++){const v=(tm+j*.25)%1;g.fillStyle='rgba(255,235,219,'+(.38*(1-v))+')';g.beginPath();g.arc(ns[0]+Math.sin(tm*5+j)*v*6,ns[1]-v*16,1+v*4,0,7);g.fill()}}
  if(Math.sin(tm*1.3)>.9&&!o.br){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,40,.5)';g.beginPath();g.arc(ns[0]+3*sT,ns[1]-2,2.5+Math.random()*2,0,7);g.fill();g.globalCompositeOperation='source-over'}});
 parts.sort((a,b)=>a.z-b.z);for(const p of parts)p.fn();
 g.restore()}

/* ---------- ritning: markeringar, rök, HUD ---------- */
const drNowE=()=>{const now=performance.now(),a=[];for(const e of DEV.values())a.push(e);return{now,a}};
function drFloor(){if(!Z||Z.z!=='drake')return;const {now,a}=drNowE(),tm=now/1000;g.save();
 for(const e of a){if(e.k!=='flame')continue;const end=e.at+(e.d||0)*1000;if(now<e.at){const p=1-(e.at-now)/450;g.fillStyle='rgba(255,120,30,'+(.15+.2*p)+')';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.62*p,0,0,7);g.fill();continue}if(now>end)continue;const fade=Math.min(1,(end-now)/1200,(now-e.at)/200);g.save();g.globalAlpha=fade;const gr=g.createRadialGradient(e.x,e.y,4,e.x,e.y,e.r);gr.addColorStop(0,'rgba(255,200,80,.75)');gr.addColorStop(.6,'rgba(255,90,20,.5)');gr.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.62,0,0,7);g.fill();g.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const fx3=e.x+Math.cos(k*1.3+e.x)*e.r*.55,fy3=e.y+Math.sin(k*1.7)*e.r*.3,fh=10+6*Math.sin(tm*12+k*2+e.x);g.fillStyle='rgba(255,'+(140+k*15)+',40,.8)';g.beginPath();g.moveTo(fx3-4,fy3);g.quadraticCurveTo(fx3,fy3-fh*2,fx3+4,fy3);g.fill()}g.restore()}
 for(const e of a){const left=(e.at-now)/1000,end=e.at+(e.d||0)*1000,on=now>=e.at&&now<end,warn=now<e.at;
  if(e.k==='ring'&&warn){const p=1-Math.max(0,left)/1.8;g.fillStyle='rgba(255,40,30,'+(.12+.2*p)+')';g.strokeStyle='rgba(255,70,50,.85)';g.lineWidth=2.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,90,60,.35)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill()}
  if(e.k==='cone'&&warn){const p=1-Math.max(0,left)/1.7;g.save();g.translate(e.x,e.y);g.scale(1,.62);g.fillStyle='rgba(255,110,20,'+(.12+.22*p)+')';g.strokeStyle='rgba(255,140,40,.9)';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.arc(0,0,e.r,e.a-.5,e.a+.5);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,160,60,.3)';g.beginPath();g.moveTo(0,0);g.arc(0,0,e.r*p,e.a-.5,e.a+.5);g.closePath();g.fill();g.restore()}
  if(e.k==='cone'&&now>=e.at&&now<e.at+700){const q=(now-e.at)/700;g.save();g.translate(e.x,e.y);g.scale(1,.62);g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const aa=e.a+(Math.random()-.5),rr=e.r*(q*.6+Math.random()*.5);g.fillStyle=i%3?'rgba(255,120,30,.45)':'rgba(255,230,120,.5)';g.beginPath();g.arc(Math.cos(aa)*rr,Math.sin(aa)*rr,10+Math.random()*16,0,7);g.fill()}g.restore()}
  if(e.k==='ice'&&warn){const p=1-Math.max(0,left)/2;g.fillStyle='rgba(20,40,60,'+(.2+.35*p)+')';g.beginPath();g.ellipse(e.x,e.y,e.r*(.4+.6*p),e.r*.6*(.4+.6*p),0,0,7);g.fill();g.strokeStyle='rgba(160,220,255,.7)';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.stroke()}
  if(e.k==='ice'&&!warn&&now<e.at+2500){g.globalAlpha=1-(now-e.at)/2500;g.fillStyle='#cfefff';for(let i=0;i<5;i++){const aa=i*1.3+e.x;g.beginPath();g.moveTo(e.x+Math.cos(aa)*6,e.y+Math.sin(aa)*4);g.lineTo(e.x+Math.cos(aa)*22,e.y+Math.sin(aa)*12-6);g.lineTo(e.x+Math.cos(aa+.3)*8,e.y+Math.sin(aa+.3)*5);g.fill()}g.globalAlpha=1}
  if(e.k==='penta'&&(warn||on)){const pts=drStar(e);g.save();g.translate(e.x,e.y);g.scale(1,.62);g.translate(-e.x,-e.y);
   g.strokeStyle=warn?'rgba(255,60,30,'+(.35+.35*Math.sin(tm*12))+')':'rgba(255,90,20,.9)';g.lineWidth=warn?3:5;g.beginPath();g.arc(e.x,e.y,e.r,0,7);g.stroke();
   g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.stroke();
   if(on){g.globalCompositeOperation='lighter';for(let j=0;j<5;j++){const A=pts[j],B=pts[j+1];for(let k=0;k<14;k++){const u=(k+((tm*3+j)%1))/14,fx2=A[0]+(B[0]-A[0])*u,fy=A[1]+(B[1]-A[1])*u,h=12+Math.sin(tm*20+k*2+j)*6;g.fillStyle=k%2?'rgba(255,120,20,.55)':'rgba(255,220,90,.5)';g.beginPath();g.ellipse(fx2,fy-h*.5,7,h,0,0,7);g.fill()}}g.globalCompositeOperation='source-over'}
   g.restore()}
  if(e.k==='slime'){if(warn){const p=1-Math.max(0,left)/1.1,sx=DM.x+(e.x-DM.x)*p,sy=DM.y-60+(e.y-DM.y+60)*p-Math.sin(p*Math.PI)*120;g.fillStyle='#6aff3a';g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.arc(sx,sy,9,0,7);g.fill();g.stroke();g.strokeStyle='rgba(120,255,80,.6)';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.stroke()}
   else if(on){const fade=Math.min(1,(end-now)/1500);g.globalAlpha=fade;const gr=g.createRadialGradient(e.x,e.y,4,e.x,e.y,e.r);gr.addColorStop(0,'rgba(140,255,80,.75)');gr.addColorStop(.7,'rgba(60,200,40,.55)');gr.addColorStop(1,'rgba(30,120,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();
    for(let k=0;k<4;k++){const bp=(tm*.8+k*.25)%1,bx=e.x+Math.cos(k*2.1+e.x)*e.r*.5,by=e.y+Math.sin(k*2.1)*e.r*.3;g.strokeStyle='rgba(200,255,160,'+(1-bp)*.8+')';g.lineWidth=1.2;g.beginPath();g.arc(bx,by,2+bp*6,0,7);g.stroke()}g.globalAlpha=1}}
  if(e.k==='stun'&&warn){const q=e.id===myLab?P:peers.get(e.id);if(q){g.strokeStyle='rgba(255,207,58,'+(.5+.4*Math.sin(tm*14))+')';g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,40,24,0,0,7);g.stroke()}}}
 g.restore()}
{const _flDR=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flDR(x0,x1,y0,y1,tm);try{drFloor()}catch(e){}}}
function drCrystal(x,y,tm,prog){g.save();g.translate(x,y);g.globalAlpha=.75;const c='#ffcf3a';for(const [ox,h,w] of [[-12,46,12],[0,60,14],[12,44,12],[-5,34,10],[7,38,10]]){g.beginPath();g.moveTo(ox-w/2,2);g.lineTo(ox-w/2+2,-h+8);g.lineTo(ox,-h);g.lineTo(ox+w/2-2,-h+8);g.lineTo(ox+w/2,2);g.closePath();g.fillStyle='rgba(255,200,80,.45)';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke()}
 g.globalAlpha=1;if(prog>0){g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(0,-30,34,-Math.PI/2,-Math.PI/2+prog*6.28);g.stroke()}g.restore()}
function drEnts(ents,tm){if(Z.z!=='drake')return;const s=drState();
 if(!DM.dead&&DM.mhp>1){if(DM.mo){const q=DM.mo===myLab?null:peers.get(DM.mo),lk=q?q.lk:LKF,c=q?q.c:hero.cls,r=q?q.r:hero.race;ents.push({y:DM.y,d:()=>{g.save();g.shadowColor='#ff3a1a';g.shadowBlur=10;drawHero(DM.x,DM.y,c,r,lk,DM.f,DM.wk,DM.lunge>0?.2:0,0,0,false,tm,DM);g.restore()}})}
  else{const br=(s&&s.ev||[]).some(e=>e.k==='cone'&&e.t>0&&e.t<1.7);ents.push({y:DM.y+(drAlt>.3?400:0),d:()=>drawNid(DM.x,DM.y,DM.f,tm,{alt:drAlt,rage:DM.en,mv:DM.mv,hit:DM.hit,lunge:DM.lunge,br})})}}
 if(P.db.stun&&P.db.stun.dr)ents.push({y:P.y+1,d:()=>drCrystal(P.x,P.y,tm,drFree/3)});
 for(const q of peers.values())if(q.z==='drake'&&q.drs)ents.push({y:q.y+1,d:()=>drCrystal(q.x,q.y,tm,0)})}
function drOverlay(){if(!Z||Z.z!=='drake')return;const {now,a}=drNowE(),tm=now/1000;
 // fallande istappar
 g.save();g.translate(-camX,-camY);for(const e of a){if(e.k!=='ice')continue;const left=(e.at-now)/1000;if(left>0&&left<.55){const h=left/.55*520;g.save();g.translate(e.x,e.y-h);g.beginPath();g.moveTo(-9,-46);g.lineTo(9,-46);g.lineTo(0,0);g.closePath();g.fillStyle='#dff6ff';g.fill();g.strokeStyle='#5aa0c8';g.lineWidth=2;g.stroke();g.restore()}}
 // namn ovanför draken
 if(!DM.dead&&DM.mhp>1&&!DM.mo)tag(DM.x,DM.y-170-drAlt*150,DRN+(DM.en?' · RASANDE':''),'#ff6a2a',null,'800 16px Cinzel,serif');
 if(!DM.dead&&DM.mo){const q=peers.get(DM.mo);tag(DM.x,DM.y-90,DM.mo===myLab?hero.name:(q&&q.n)||'?','#f3ead8')}
 g.restore();
 // rök
 let sm=0;for(const e of a)if(e.k==='smoke'&&now>=e.at&&now<e.at+e.d*1000)sm=Math.max(sm,Math.min(1,(now-e.at)/2000,(e.at+e.d*1000-now)/2000));
 if(sm>0){const px=P.x-camX,py=P.y-camY-30,gr=g.createRadialGradient(px,py,60,px,py,320);gr.addColorStop(0,'rgba(40,36,34,0)');gr.addColorStop(.5,'rgba(40,36,34,'+(.75*sm)+')');gr.addColorStop(1,'rgba(30,26,24,'+(.95*sm)+')');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const x=((i*173+tm*26*(i%2?1:-1))%(W+400)+W+400)%(W+400)-200,y=(i*131+Math.sin(tm*.4+i)*50)%H,r=140+i*14,gr2=g.createRadialGradient(x,y,0,x,y,r);gr2.addColorStop(0,'rgba(90,84,80,'+(.22*sm)+')');gr2.addColorStop(1,'rgba(90,84,80,0)');g.fillStyle=gr2;g.fillRect(x-r,y-r,r*2,r*2)}}
 // bossmätare
 if(DM.mhp>1&&(DM.ph>0||DM.dead)){const mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.24,200):Math.min(W*.36,340),x=(W-w)/2,y=mob?62:26,f=Math.max(0,DM.hp/DM.mhp);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,15,4);g.fill();const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#ff3a1a');gr.addColorStop(1,'#ffb02a');g.fillStyle=gr;g.fillRect(x,y,w*f,9);
  g.strokeStyle='#ffffff55';for(const q of [.7,.35]){g.beginPath();g.moveTo(x+w*q,y);g.lineTo(x+w*q,y+9);g.stroke()}
  g.font='800 12px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const ph=['','Fas 1','Fas 2 · i luften','Fas 3','Fas 4 · i luften','Fas 5'][DM.ph]||'';const t2=DM.dead?DRN+' är fälld':DRN+' · '+Math.ceil(f*100)+' % · '+ph+(DM.en?' · RASERI':'');g.strokeText(t2,W/2,y+26);g.fillStyle=DM.en?'#ff5a3a':'#ffd9a0';g.fillText(t2,W/2,y+26);
  if(drStack){const t3='Brännande klor ×'+drStack;g.strokeText(t3,W/2,y+42);g.fillStyle=drStack>=((HRD[hrDf()]||HRD[0]).stk||5)-1?'#ff3a1a':'#ffb02a';g.fillText(t3,W/2,y+42)}}}
{const _wDR=drawWeather;drawWeather=function(){_wDR();try{drOverlay()}catch(e){repErr&&repErr('drOverlay '+e.message,'')}}}

/* =================== raid: facklor som kallar fram bossar =================== */
const RTK=[6,7,8,9],RTC=['#e8e1cf','#8fd0ff','#a77de0','#ff3a2a'];// facklor från vänster och medurs
const RA={init:0,lead:false,ep:0,graceUntil:0,graceStart:0,df:0,ts:[0,0,0,0],rit:0,bs:[],kl:[],emp:0,rs:0,aid:0};
let raRemote=null,raOn=0,raMeleeCd={},raAddT=12,raSeenRemote=0,raMaxEpSeen=0;const raSeenK=new Set(),raAoe=new Map(),RAM={};
function raGrp(){if(typeof Z==='undefined'||!Z||Z.z!=='raid'||typeof peers==='undefined')return 9;let n=1;for(const q of peers.values())if(q.z==='raid'&&!q.dummy&&!String(q.id).startsWith('bot:'))n+=1;if(typeof BOTS!=='undefined')for(const b of BOTS)if(!b.dead)n+=1;return n}
const raSolo=()=>({a:1,d:1}); /* Robin 05:04: ingen gruppskalning i raiden – samma boss oavsett hur många ni är */
const raMul=n=>{const o=raSolo();return{hp:Math.pow(10,n-1),dmg:Math.pow(3,n-1)*o.d,arm:(1+.25*(n-1))*o.a}};
{const _gzRA=genZone;genZone=function(z){const Zn=_gzRA(z);if(z==='raid'){Zn.rtorch=[];for(let i=0;i<4;i++){const a=RTK[i]/12*Math.PI*2,x=(20.5+Math.cos(a)*13)*T,y=(20.5+Math.sin(a)*13)*T;Zn.rtorch.push({x,y,i});Zn.torches=Zn.torches.filter(t=>Math.hypot(t.x-x,t.y-y)>4)}}return Zn}}
const raPlayers=()=>{const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:myRole()}];for(const q of peers.values())if(q.z==='raid')a.push({id:q.id,x:q.x,y:q.y,dead:!!q.dead,ro:(q.lk&&q.lk.ro)||(q.bot&&q.role)||'dmg'});if(typeof BOTS!=='undefined'&&Z&&Z.z==='raid')for(const b of BOTS)if(!a.some(x=>x.id===b.id))a.push({id:b.id,x:b.x,y:b.y,dead:!!b.dead,ro:b.role==='heal'?'heal':b.role});return a};
function raOut(){return{df:RA.df,ts:RA.ts.slice(),rit:Math.round(RA.rit*10)/10,bs:RA.bs.map(b=>({i:b.i,h:Math.round(b.hp),m:b.mhp,x:Math.round(b.x),y:Math.round(b.y),tg:b.tg,n:b.n,ao:b.ao.slice(0,8)})),kl:RA.kl.slice(-6),rs:Math.round(RA.rs),ep:RA.ep||0}}
function raIn(s){if(!s||typeof s!=='object'||!Array.isArray(s.ts))return null;const n=v=>Number.isFinite(+v)?+v:0;
 return{df:Math.max(0,Math.min(2,n(s.df)|0)),ts:[0,1,2,3].map(i=>Math.max(0,Math.min(3,n(s.ts[i])|0))),rit:n(s.rit),rs:n(s.rs),ep:Math.max(0,Math.min(1e6,n(s.ep)|0)),
  bs:(Array.isArray(s.bs)?s.bs:[]).slice(0,4).filter(b=>b&&typeof b==='object').map(b=>({i:Math.max(0,Math.min(3,n(b.i)|0)),h:n(b.h),m:n(b.m),x:n(b.x),y:n(b.y),tg:String(b.tg||'').slice(0,60),n:Math.max(1,Math.min(4,n(b.n)|0)),
   ao:(Array.isArray(b.ao)?b.ao:[]).slice(0,10).filter(a=>a&&typeof a==='object').map(a=>({i:String(a.i||'').slice(0,30),x:n(a.x),y:n(a.y),t:n(a.t)}))})),
  kl:(Array.isArray(s.kl)?s.kl:[]).slice(0,8).filter(k=>k&&typeof k==='object').map(k=>({i:Math.max(0,Math.min(3,n(k.i)|0)),n:Math.max(1,Math.min(4,n(k.n)|0)),k:n(k.k),df:Math.max(0,Math.min(2,n(k.df)|0))}))}}
const raState=()=>RA.lead&&RA.init?raOut():raRemote;
/* (e) raid-parallellen till draken: samma grace + delat fjärrstate. En ny
   raidledare utan raRemote började med tom bs (bossarna försvann tills
   facklorna tändes igen). Wipe/tom arena/allt-klart nollställer fortfarande,
   via raLead som förut — varje sådan nollställning höjer ep. */
const RA_GRACE=10000,RA_GRACE_ALONE=2000,RA_GRACE_MAX=60000;
const raValid=s=>!!s&&typeof s==='object'&&Array.isArray(s.ts);
const raTsSum=s=>s.ts.reduce((a,v)=>a+(v||0),0);
const raHpTot=s=>(s.bs||[]).reduce((a,b)=>a+(b.h||0),0);
const raBetter=(a,b)=>{if(!raValid(a))return false;if(!raValid(b))return true;if((a.ep||0)!==(b.ep||0))return(a.ep||0)>(b.ep||0);if((a.kl||[]).length!==(b.kl||[]).length)return(a.kl||[]).length>(b.kl||[]).length;if(raTsSum(a)!==raTsSum(b))return raTsSum(a)>raTsSum(b);return raHpTot(a)<raHpTot(b)};
function raNoteSeen(s){if(raValid(s)){raSeenRemote=1;raMaxEpSeen=Math.max(raMaxEpSeen,s.ep||0)}}
function raBestRemote(lid){let best=null;
 const consider=s=>{raNoteSeen(s);if(raBetter(s,best))best=s};
 const lq=[...peers.values()].find(q=>q.id===lid);if(lq&&lq.ra)consider(lq.ra);
 consider(raRemote);
 for(const q of peers.values())if(q.z==='raid'&&q.id!==lid&&q.ra)consider(q.ra);
 return best}
function raAdoptRemote(s){Object.assign(RA,{df:s.df,ts:s.ts.slice(),rit:s.rit,kl:s.kl.slice(),init:1,ep:s.ep||0,graceUntil:0,graceStart:0,bs:s.bs.map(b=>({i:b.i,n:b.n,hp:b.h,mhp:b.m,x:b.x,y:b.y,tg:b.tg,aocd:3,ao:[],aid:0}))});raNoteSeen(s)}
function raSummon(ps){const list=[0,1,2,3].filter(i=>RA.ts[i]===1),n=list.length,M=raMul(n),df=DIFF[RA.df];
 for(const i of list){const rb=RB[i],t=Z.rtorch[i],mhp=Math.round(6000*3.6*rb.hp /* fast liv, ingen skalning efter antal spelare */*df.hp*M.hp);RA.ts[i]=2;
  RA.bs.push({i,n,hp:mhp,mhp,x:t.x+(20.5*T-t.x)*.35,y:t.y+(20.5*T-t.y)*.35,tg:'',aocd:3,ao:[],aid:0})}}
function raLead(dt,ps){const alive=ps.filter(p=>!p.dead);
 if(RA.rit>0){RA.rit-=dt;if(RA.rit<=0){RA.rit=0;raSummon(ps)}}
 // wipe: hela gruppen död
 if(RA.bs.length&&ps.length&&ps.every(p=>p.dead)){RA.wipeT=(RA.wipeT||0)+dt;if(RA.wipeT>1.5){RA.wipeT=0;RA.ep=(RA.ep||0)+1;for(const b of RA.bs)RA.ts[b.i]=0;RA.bs=[];RA.emp=0}}else RA.wipeT=0;
 if(RA.bs.length){const inA=alive.filter(p=>Math.hypot(p.x-20.5*T,p.y-20.5*T)<15*T);RA.emp=inA.length?0:RA.emp+dt;if(RA.emp>10){RA.ep=(RA.ep||0)+1;for(const b of RA.bs)RA.ts[b.i]=0;RA.bs=[];RA.emp=0}}
 // allt klart → återställ efter en stund
 if(RA.ts.every(v=>v===3)){RA.rs+=dt;if(RA.rs>120){RA.ep=(RA.ep||0)+1;RA.ts=[0,0,0,0];RA.rs=0}}else RA.rs=0;
 for(const b of RA.bs){const rb=RB[b.i];let best=null,bd=900;for(const p of alive){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=p}}
  {const tk=alive.find(q=>q.ro==='tank'&&Math.hypot(q.x-b.x,q.y-b.y)<900);if(tk){best=tk;bd=Math.hypot(tk.x-b.x,tk.y-b.y)}else if(typeof RTH!=='undefined'&&RTH[b.i]){let mx=0,mi=null;for(const p of alive){const v=RTH[b.i][p.id]||0;if(v>mx){mx=v;mi=p}}if(mi){best=mi;bd=Math.hypot(mi.x-b.x,mi.y-b.y)}}} /* Robin 04:33: raidbossen går på tanken (spelare eller bot) i stället för närmaste */
  if(b.tauT&&b.tauT>Date.now()){const tb=alive.find(q=>q.id===b.tau);if(tb){best=tb;bd=Math.hypot(tb.x-b.x,tb.y-b.y)}} /* hån: bossen går på tankbotten */
  b.tg=best?best.id:'';
  const enr=b.hp<b.mhp*.3,ph2=b.i===3&&b.hp<b.mhp*.6;
  if(best&&bd>85){const sp=(enr?100:70)*dt,nx=b.x+(best.x-b.x)/bd*sp,ny=b.y+(best.y-b.y)/bd*sp;let push=1;for(const o of RA.bs)if(o!==b&&Math.hypot(o.x-nx,o.y-ny)<80)push=0;if(push&&!blocked(nx,ny,30)){b.x=nx;b.y=ny}}
  b.aocd-=dt;if(b.aocd<=0){b.aocd=enr?3.5:ph2?4.5:rb.aoe;for(const p of alive.slice(0,6))b.ao.push({i:b.i+'-'+(++b.aid)+'-'+String(myLab).slice(-3),x:Math.round(p.x),y:Math.round(p.y),t:1.6})}
  for(const a of b.ao)a.t=Math.round((a.t-dt)*100)/100;b.ao=b.ao.filter(a=>a.t>-.3)}
 for(const b of RA.bs)if(b.hp<=0){RA.ts[b.i]=3;RA.kl.push({i:b.i,n:b.n,k:Date.now()+b.i,df:RA.df});if(RA.kl.length>8)RA.kl.shift()}
 RA.bs=RA.bs.filter(b=>b.hp>0)}
function raLight(i){if(!Z||Z.z!=='raid')return;const s=raState();if(s&&s.ts[i]!==0){msg(s.ts[i]===3?RB[i].n+' är redan besegrad · den kommer inte tillbaka förrän raiden återställs':RB[i].n+' är redan framkallad');return}
 if(RA.lead){RA.ts[i]=1;RA.rit=6}else if(room)room.emit('ral',{i}).catch(()=>{});msg('Facklan för '+RB[i].n+' tänds · ritualen börjar');snd('coin')}
function raHit(d,m){if(!m||m.ri==null)return;m.hit=.12;const b=RA.lead?RA.bs.find(x=>x.i===m.ri):null;if(RA.lead){if(b)b.hp-=d/raMul(b.n).arm}else if(room){room.emit('rad',{i:m.ri,d:Math.round(d)}).catch(()=>{});m.hp-=d/raMul(m.n||1).arm}}
function raTick(){if(!raOn&&room&&room.on){raOn=1;try{
 room.on('ral',m=>{if(!RA.lead||!Z||Z.z!=='raid'||m.sameTab||!riOk(m.data&&m.data.ri))return;const i=num(m.data&&m.data.i)|0;if(i>=0&&i<4&&RA.ts[i]===0){RA.ts[i]=1;RA.rit=6}},()=>{});
 room.on('rad',m=>{if(!RA.lead||!Z||Z.z!=='raid'||m.sameTab||!riOk(m.data&&m.data.ri))return;const i=num(m.data&&m.data.i)|0,d=Math.max(0,Math.min(5e6,num(m.data&&m.data.d)));const b=RA.bs.find(x=>x.i===i);if(b){b.hp-=d/raMul(b.n).arm;const mm=RAM[i];if(mm)mm.hit=.12}},()=>{})}catch(e){}}}
function raReward(k){const i=k.i,n=k.n,df=k.df,rb=RB[i];cntAdd('rboss');const ilv=Math.max(26,hero.lvl)+DIFF[df].ilv+6*(n-1);
 msg(rb.n+' har fallit!'+(n>1?' ('+n+' bossar samtidigt · starkare loot)':''));bossFx(RAM[i]?RAM[i].x:P.x,RAM[i]?RAM[i].y:P.y,true);
 const orbs=((i===3?2:1)+df)*n*n;gainMat('orb',orbs);bpXp(40*n);pop(P.x,P.y-90,'+'+orbs+' legendarisk'+(orbs>1?'a orber':' orb'),'#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});
 const boost=Math.min(.99,.35+df*.1+.15*(n-1)),drops=[];for(let j=0;j<n;j++)drops.push(mkItem(ilv,boost,hero.cls,undefined,true));drops.push(raidSetDrop('r',ilv));if(Math.random()<[.1,.2,.35][df])drops.push(raidSetDrop('l',ilv));
 if(i===3){hero.raids++;cntAdd('raids');if(df===1)cntAdd('raidH');if(df===2)cntAdd('raidM');const gd=250*(1+df)*n;hero.gold+=gd;pop(P.x,P.y-60,'+'+gd+' guld','#f2d04a');drops.push(raidSetDrop('r',ilv));
  if(Math.random()<.3*n)drops.push(mkPet(['drake','spokkatt','kraka'][Math.random()*3|0]));if(Math.random()<(.25+df*.1)*n){drops.push(mkImmortal());setTimeout(()=>msg('Odödlighetens mantel föll!'),2700)}storyProg('raid')}
 const bx=RAM[i]?RAM[i].x:P.x,by=RAM[i]?RAM[i].y:P.y;for(const it of drops){const a=Math.random()*6.28;loot.push({x:bx+Math.cos(a)*50,y:by+40+Math.sin(a)*30,k:'sak',it})}dirty=1;save()}
raidUpdate=function(dt,now){if(!Z.rtorch)return;raTick();BM.dead=1;BM.mhp=1;
 const ps=raPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0],lead=lid===myLab;
 if(lead&&!RA.lead){RA.lead=true;RA.graceUntil=0;RA.graceStart=0;const rs=raBestRemote(lid);
  if(rs&&(!RA.init||raBetter(rs,{df:RA.df,ts:RA.ts.slice(),rit:RA.rit,kl:RA.kl.slice(),bs:RA.bs.map(b=>({h:b.hp,m:b.mhp})),ep:RA.ep||0})))raAdoptRemote(rs)}
 if(lead&&!RA.init){const rs=raBestRemote(lid);
  if(rs)raAdoptRemote(rs);
  else{if(!RA.graceUntil){RA.graceStart=now;RA.graceUntil=now+(ps.length<=1?RA_GRACE_ALONE:RA_GRACE)}
   if(now>=RA.graceUntil&&(!raSeenRemote||now>=RA.graceStart+RA_GRACE_MAX)){RA.ep=raMaxEpSeen||0;RA.init=1;RA.graceUntil=0;RA.graceStart=0}}}
 if(!lead){if(RA.lead&&RA.init)raRemote=raOut();RA.lead=false;RA.graceUntil=0;RA.graceStart=0;const rs=raBestRemote(lid);if(rs)raRemote=rs}
 if(RA.lead&&RA.init)raLead(dt,ps);
 const s=raState();if(!s)return;
 // klientbossar
 const live=new Set();let cin=0;for(const b of s.bs){live.add(b.i);let m=RAM[b.i];if(!m){m=RAM[b.i]={x:b.x,y:b.y,r:46,boss:1,raidb:1,ri:b.i,st:b.i,t:RB[b.i].t,hp:b.h,mhp:b.m,lv:30,db:{},hit:0,lunge:0,ph:0,el:0,dead:0,n:b.n};if(!cin&&RA._ready){cin=1;const nn=s.bs.map(x=>RB[x.i].n),ln=s.bs.length>1?'Ni kallade på oss alla. Dumt.':BOSSL[b.i];startCin(nn.join(' & '),ln,b.x,b.y,2.5)}}
  m.dead=0;m.n=b.n;m.mhp=b.m;if(RA.lead||m.hp>b.h||Math.abs(m.hp-b.h)>b.m*.02)m.hp=b.h;m.tg=b.tg;
  if(RA.lead){m.x=b.x;m.y=b.y}else{m.x+=(b.x-m.x)*Math.min(1,dt*8);m.y+=(b.y-m.y)*Math.min(1,dt*8)}m.hit-=dt;m.lunge-=dt;
  const rb=RB[b.i],M=raMul(b.n),dmul=DIFF[s.df].dmg*rb.dmg*M.dmg,enr=b.h<b.m*.3;
  if(P.dead<=0){raMeleeCd[b.i]=(raMeleeCd[b.i]||0)-dt;if(b.tg===myLab&&Math.hypot(m.x-P.x,m.y-P.y)<105&&losClear(m.x,m.y,P.x,P.y)&&raMeleeCd[b.i]<=0){raMeleeCd[b.i]=b.i<=2&&enr?1.6/1.4:1.6;m.lunge=.25;fxAdd({k:'arc',x:m.x,y:m.y,a:Math.atan2(P.y-m.y,P.x-m.x),r:110,t:.25,m:.25,boss:1});(b.i<=2?gvHurt:hurtP)((b.i===2?(myRole()==='tank'?90+Math.random()*50:150+Math.random()*70):b.i===0?(myRole()==='tank'?70+Math.random()*50:120+Math.random()*69):b.i===1?(myRole()==='tank'?80+Math.random()*50:130+Math.random()*70):70*(enr?1.4:1))*dmul*(typeof hkMul==='function'?hkMul(b):1))}}
  for(const a of b.ao)if(!raAoe.has(a.i))raAoe.set(a.i,{x:a.x,y:a.y,at:now+Math.max(0,a.t)*1000,done:0,deb:rb.deb,dm:dmul,c:RTC[b.i],bi:b.i,bz:String(a.i).includes('-bz')?1:0});
  if(rb.adds&&P.dead<=0){raAddT-=dt;if(raAddT<=0){raAddT=12;for(let j=0;j<2;j++){const a=Math.random()*6.28,mm=mkMobFrom(2,30,P.x+Math.cos(a)*220,P.y+Math.sin(a)*220,{local:1});mm.mhp*=DIFF[s.df].hp*b.n;mm.hp=mm.mhp;mobs.push(mm)}msg('Skuggor dyker upp!')}}}
 {let wiped=0;for(const k in RAM)if(!live.has(+k)){if(s.ts[+k]===0)wiped=1;RAM[k].dead=1;delete RAM[k]}if(wiped){msg('Gruppen föll · bossarna försvinner och facklorna slocknar');raAoe.clear()}}
 for(const [i,a] of raAoe){if(!a.done&&now>=a.at){a.done=1;fxAdd({k:'boom',x:a.x,y:a.y,r:80,t:.45,m:.45,c:a.deb?'frost':''});if(typeof raAoeHit==='function'&&raAoeHit(a,i)){}else if(P.dead<=0&&Math.hypot(P.x-a.x,P.y-a.y)<78&&losClear(a.x,a.y,P.x,P.y)){(a.bi===0?gvHurt((220+Math.random()*100)*a.dm):hurtP(85*a.dm));if(a.deb)applyPDeb(a.deb)}}if(now-a.at>3000)raAoe.delete(i)}
 // belöningar
 for(const k of s.kl){const key=k.i+':'+k.k;if(raSeenK.has(key))continue;raSeenK.add(key);if(RA._ready)raReward(k)}RA._ready=1;
 // ritual: kort filmsekvens när bossarna kommer
 if(s.rit>0&&!RA._ritMsg){RA._ritMsg=1;msg('Ritualen börjar · fler facklor kan tändas i '+Math.ceil(s.rit)+' s')}if(!(s.rit>0))RA._ritMsg=0};
{const _tgRA=targets;targets=function(){if(Z&&Z.z==='raid'){const a=Object.values(RAM).filter(m=>!m.dead);return a.length?[...a,...mobs]:mobs}return _tgRA()}}
{const _hbRA=hitBoss;hitBoss=function(d,m){if(Z&&Z.z==='raid'){raHit(d,m);return}return _hbRA(d,m)}}
{const _trRA=travel;travel=function(to,o){const r=_trRA(to,o);if(to==='raid'){raRemote=null;RA.init=0;RA.lead=false;RA.bs=[];RA.ts=[0,0,0,0];RA.rit=0;RA._ready=0;raSeenK.clear();raAoe.clear();for(const k in RAM)delete RAM[k];RA.graceUntil=0;RA.graceStart=0;RA.ep=0;raSeenRemote=0;raMaxEpSeen=0}return r}}
{const _a10RA=act10;act10=function(){const r=_a10RA();if(r)return r;if(Z&&Z.z==='raid'&&Z.rtorch){const s=raState();for(const t of Z.rtorch)if(Math.hypot(t.x-P.x,t.y-P.y)<80){const st=s?s.ts[t.i]:0;if(st===0)return{k:'v10',l:'Tänd facklan · '+RB[t.i].n,f:()=>raLight(t.i)}}}return null}}
addEventListener('pointerdown',e=>{if(!hero||!Z||Z.z!=='raid'||!Z.rtorch||e.target!==cv||P.dead>0)return;if(e.pointerType==='mouse'&&e.button!==0)return;const w=gmWorld(e.clientX,e.clientY);
 for(const t of Z.rtorch)if(Math.hypot(w.x-t.x,w.y-(t.y-30))<42){if(Math.hypot(P.x-t.x,P.y-t.y)<190){e.preventDefault();e.stopImmediatePropagation();raLight(t.i)}return}},true);
/* ---------- ritning ---------- */
function drawRTorch(t,tm,st,rit){const c=RTC[t.i];g.save();g.translate(t.x,t.y);
 g.strokeStyle=st===0?'rgba(200,180,150,.25)':c;g.globalAlpha=st===3?.35:1;g.lineWidth=2;g.beginPath();g.ellipse(0,2,34,15,0,0,7);g.stroke();
 for(let k=0;k<6;k++){const a=k/6*6.28+tm*(st===1?2:.3);g.fillStyle=st===0?'rgba(200,180,150,.3)':c;g.fillRect(Math.cos(a)*34-2,2+Math.sin(a)*15-2,4,4)}g.globalAlpha=1;
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,2,12,5,0,0,7);g.fill();g.fillStyle='#2e2018';g.fillRect(-4,-44,8,46);g.fillStyle='#5a4028';g.beginPath();g.moveTo(-14,-50);g.lineTo(14,-50);g.lineTo(9,-40);g.lineTo(-9,-40);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=1.5;g.stroke();
 g.translate(0,-50);
 if(st===1||st===2){const f=Math.sin(tm*18+t.x)*2,big=st===2?1.5:1.1;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(0,-10,2,0,-10,46*big);gr.addColorStop(0,c+'aa');gr.addColorStop(1,c+'00');g.fillStyle=gr;g.beginPath();g.arc(0,-10,46*big,0,7);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(-10*big,0);g.quadraticCurveTo(0,-34*big-f*2,10*big,0);g.fill();g.fillStyle='#fff6d0';g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(0,-18*big-f,5,0);g.fill();g.globalCompositeOperation='source-over'}
 else if(st===3){g.fillStyle='rgba(140,140,150,.5)';for(let k=0;k<3;k++){const p=(tm*.4+k/3)%1;g.globalAlpha=1-p;g.beginPath();g.arc(Math.sin(tm+k)*4,-p*40,4+p*6,0,7);g.fill()}g.globalAlpha=1}
 else{g.fillStyle='#1a1210';g.beginPath();g.ellipse(0,0,9,3,0,0,7);g.fill()}
 g.restore()}
{const _flRA=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flRA(x0,x1,y0,y1,tm);try{if(Z&&Z.z==='raid'&&Z.rtorch){const s=raState();if(s&&s.rit>0){const cx=20.5*T,cy=20.5*T;g.save();g.globalCompositeOperation='lighter';for(const t of Z.rtorch)if(s.ts[t.i]===1){g.strokeStyle=RTC[t.i];g.lineWidth=3+Math.sin(tm*10)*1.5;g.globalAlpha=.7;g.beginPath();g.moveTo(t.x,t.y);g.lineTo(cx,cy);g.stroke()}
  g.globalAlpha=.6;g.strokeStyle='#c45cff';g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,90+Math.sin(tm*4)*8,44,0,0,7);g.stroke();g.restore()}
  for(const [,a] of raAoe){if(a.done||a.bz)continue;const p=Math.max(0,Math.min(1,1-(a.at-performance.now())/1600));g.fillStyle='rgba(255,40,40,'+(.1+.25*p)+')';g.strokeStyle=a.c||'#ff4040';g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78,46,0,0,7);g.fill();g.stroke()}}}catch(e){}}}
function raEnts(ents,tm){if(Z.z!=='raid'||!Z.rtorch)return;const s=raState();for(const t of Z.rtorch)ents.push({y:t.y,d:()=>drawRTorch(t,tm,s?s.ts[t.i]:0)});for(const m of Object.values(RAM))if(!m.dead)ents.push({y:m.y,d:()=>drawMob(m,tm)})}
function raOverlay(){if(!Z||Z.z!=='raid'||!Z.rtorch)return;const s=raState();g.save();g.translate(-camX,-camY);
 for(const t of Z.rtorch){const st=s?s.ts[t.i]:0;tag(t.x,t.y-112,(t.i+1)+'. '+RB[t.i].n,st===3?'#8a8a8a':RTC[t.i],null,'800 13px Cinzel,serif');if(st===0&&Math.hypot(t.x-P.x,t.y-P.y)<220)tag(t.x,t.y-96,'Tänd facklan för att kalla fram','#cfc3a8')}
 for(const m of Object.values(RAM))if(!m.dead){const w=110,f=Math.max(0,m.hp/m.mhp),y=m.y-m.r*2-30;g.fillStyle='#000c';g.fillRect(m.x-w/2-2,y-2,w+4,9);g.fillStyle=RTC[m.ri];g.fillRect(m.x-w/2,y,w*f,5);tag(m.x,y-6,RB[m.ri].n+(m.n>1?' · ×'+m.n:''),RTC[m.ri])}
 g.restore();
 if(!s)return;const mob=!document.body.classList.contains('pc');let y=mob?62:26;g.font='800 '+(mob?10:12)+'px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';
 if(s.rit>0){const t2='Ritualen · '+Math.ceil(s.rit)+' s · tänd fler facklor för att kalla fram fler bossar samtidigt';g.strokeText(t2,W/2,y+10);g.fillStyle='#e7a6ff';g.fillText(t2,W/2,y+10);y+=24}
 for(const b of s.bs){const w=mob?Math.min(W*.22,180):Math.min(W*.3,280),x=(W-w)/2,f=Math.max(0,(RAM[b.i]?RAM[b.i].hp:b.h)/b.m);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.fill();g.fillStyle=RTC[b.i];g.fillRect(x,y,w*f,7);
  const t2=RB[b.i].n+' · '+DIFF[s.df].n+' · '+Math.ceil(f*100)+' %'+(b.n>1?' · '+b.n+' samtidigt':'');g.strokeText(t2,W/2,y+(mob?18:22));g.fillStyle='#ffd9a0';g.fillText(t2,W/2,y+(mob?18:22));y+=mob?26:34}
 if(s.ts.every(v=>v===3)){const t2='Alla bossar är fällda · raiden återställs om '+Math.max(0,Math.ceil(120-(s.rs||0)))+' s';g.strokeText(t2,W/2,y+10);g.fillStyle='#ffd9a0';g.fillText(t2,W/2,y+10)}}
{const _wRA=drawWeather;drawWeather=function(){_wRA();try{raOverlay()}catch(e){}}}
PANELS.raidd=T2=>{T2.textContent='Raidens väktare';const s=raState()||{df:0,ts:[0,0,0,0]};
 pnlB.append(Pp('Varje fackla i salen kallar fram en boss. Börja från första facklan till vänster. Tänd en fackla genom att gå fram till den och trycka Space eller knappen, eller klicka på den. När en fackla tänds börjar en ritual på 6 sekunder. Tänds fler facklor under ritualen kommer alla de bossarna samtidigt.',''));
 pnlB.append(H3('Flera bossar samtidigt'),el('div',{className:'list'},...[1,2,3,4].map(n=>{const M=raMul(n);return LI(n+(n>1?' bossar':' boss'),n===1?'Normal styrka':'×'+M.hp.toLocaleString('sv')+' liv · '+Math.round((M.arm-1)*100)+' % mer rustning · slår ×'+M.dmg+' hårdare · '+n*n+'× orber och '+n+' föremål var','#ffd9a0')})));
 pnlB.append(H3('Bossarna'),el('div',{className:'list'},...RB.map((b,i)=>LI((i+1)+'. '+b.n,['Fackla ej tänd','Ritual pågår','I strid','Besegrad'][s.ts[i]],RTC[i]))),Pp('En besegrad boss kommer inte tillbaka förrän alla fyra är fällda och raiden har återställts (2 minuter).','small','margin-top:6px'));
 const busy=s.ts.some(v=>v!==0);pnlB.append(H3('Svårighetsgrad'),Pp(RA.lead?'Du leder raiden. Svårighetsgraden kan bytas när inga facklor är tända.':'Bara raidens ledare kan byta svårighetsgrad.'),el('div',{className:'row'},...DIFF.map((d,i)=>Bt(d.n+(i?' · ×'+d.hp+' liv':''),()=>{if(!RA.lead||RA.ts.some(v=>v!==0))return;RA.df=i;msg('Svårighetsgrad: '+d.n);renderPnl()},i===s.df?'gold':'',!RA.lead||busy))))};

/* admin: teleportera var som helst via kartan */
{const _ztA=zoneTp;zoneTp=function(px,py){if(!isAdmin())return _ztA(px,py);if(P.dead>0)return;const s=openSpot(Z,px,py)||(!blocked(px,py,P.r)?{x:px,y:py}:null);if(!s){msg('Där går det inte att stå');return}closePnl();fxAdd({k:'puff',x:P.x,y:P.y,c:'#4ad0ff',t:.6,m:.6});P.x=s.x;P.y=s.y;P.px=P.x;P.py=P.y;MM=null;fxAdd({k:'ring',x:P.x,y:P.y,r:70,c:'#4ad0ff',t:.6,m:.6});snd('coin')}}
{const _wtA=worldTp;worldTp=function(z){if(!isAdmin())return _wtA(z);if(z===Z.z){msg('Du är redan här · klicka på zonkartan för att flytta dig inom zonen');return}closePnl();if(z==='dung1'){P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};travel('dung1',{keepDm:1})}else travel(z);msg('Admin: teleporterade till '+ZN[z])}}
{const _mapA=PANELS.map;PANELS.map=T2=>{_mapA(T2);try{if(mapTab==='zon'&&Z.exits){const c=pnlB.querySelector('canvas'),x=c&&c.getContext('2d');if(x&&c.width===640){const k=640/Z.N;for(const e of Z.exits){const g2=wGate(Z,e.d),px=(e.d==='w'?3:e.d==='e'?Z.N-3:g2.x+.5)*k,py=(e.d==='n'?3:e.d==='s'?Z.N-3:g2.y+.5)*k,t=(e.d==='n'?'↑ ':e.d==='s'?'↓ ':e.d==='w'?'← ':'→ ')+ZN[e.to];x.font='800 16px Cinzel,serif';x.textAlign=e.d==='w'?'left':e.d==='e'?'right':'center';x.lineWidth=5;x.strokeStyle='#000';x.strokeText(t,px,py+(e.d==='n'?14:e.d==='s'?-6:5));x.fillStyle=PCOL[e.to]||'#fff';x.fillText(t,px,py+(e.d==='n'?14:e.d==='s'?-6:5))}}}}catch(e){}if(isAdmin()&&mapTab!=='wp'){pnlB.append(el('div',{className:'row'},Bt('🏝️ GM Island',()=>{closePnl();travel('gmo')},'gold')));pnlB.append(Pp(mapTab==='zon'?'Admin: klicka var som helst på kartan för att teleportera dit direkt.':'Admin: klicka på vilken zon som helst för att resa dit direkt, utan waypoints eller nivåkrav.','small','text-align:center;color:#4ad0ff'))}}}

/* Mörkervalv · nilriket.js — Nilrikets arena-event (Robin 2026-12-23)
   Klockan 12:00 och 21:00 (lokal tid) spawnar en skattkista mitt i
   Nilrikets arena + en jättestor boss (Solväktaren Ra). Kistan tar
   10 sekunder att öppna (kanalisering); tar du skada avbryts öppningen.
   Cirkeln runt kistan ligger i arenan, som redan är PvP-zon (inArena),
   så andra spelare kan slå dig medan du öppnar. Eventet varar 30 min.
   Kistans status synkas via Firestore event/nilriket (acquire-lås som
   demoninvasionen) så bara en spelare kan plundra den; bossens liv
   delas via befintliga camp/cid-synken (shareDmg/onMob).
   Admin kan starta eventet direkt med /nilriket (för test). */
(function(){
'use strict';
const NIL={doc:null,unsub:null,said:{},warned:{},chanHp:0,err:'',bossSeen:'',portal:null};
const NIL_ZN=12; /* zombies ur portalen när Ra dör (Robin 2026-12-23) */
const CX=210.5*T,CY=210.5*T,CR=33*T; /* arenans centrum + eventcirkeln lika stor som arenamuren (AR=34, inre r=33 = egyptArena.r, Robin 2026-12-23) */
const DUR=30*6e4;
function nilWin(now){now=now||Date.now();const d=new Date(now);
 for(const h of[12,21]){const s=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,0,0,0).getTime();
  if(now>=s&&now<s+DUR)return{on:1,k:'n'+s,st:s,end:s+DUR,h};
  if(now<s)return{on:0,next:s,h}}
 const s=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12,0,0,0).getTime();
 return{on:0,next:s,h:12}}
/* manuellt admin-startat event ligger i synkdokumentet (mk/mend) */
function nilManual(){const d=NIL.doc;if(d&&d.mk&&d.mend>Date.now())return{on:1,k:d.mk,st:d.mend-DUR,end:d.mend,manual:1};return null}
const nilCur=()=>nilManual()||nilWin();
const nilOn=()=>nilCur().on===1;
const nilChestGone=w=>!!(NIL.doc&&NIL.doc.k===w.k&&NIL.doc.chest);
window.__nil={win:nilWin,cur:nilCur,on:nilOn,state:()=>({doc:NIL.doc,err:NIL.err,portal:NIL.portal})};
/* ---------- synk: event/nilriket ---------- */
const nilRef=()=>db?db.doc('event/nilriket'):null;
function nilSub(){if(NIL.unsub||!db)return;try{NIL.unsub=nilRef().onSnapshot(s=>{
 const prev=NIL.doc;NIL.doc=s.exists?s.data():null;nilOnDoc(prev,NIL.doc)},()=>{NIL.unsub=null})}catch(e){}}
let nilChain=Promise.resolve();
function nilWrite(fn){const ref=nilRef();if(!ref||!uid)return Promise.resolve(false);
 const run=()=>ref.acquire({holder:uid,ttlMs:4000}).then(a=>{if(!a.acquired)return false;
  return ref.get().then(s=>{const d=s.exists?s.data():null;
   const nd=fn(d?JSON.parse(JSON.stringify(d)):null);
   if(!nd)return false;nd.t=Date.now();return ref.set(nd).then(()=>true)})}).catch(()=>false);
 nilChain=nilChain.then(run,run);return nilChain}
function nilOnDoc(prev,d){if(!d||!hero)return;const w=nilCur();
 if(w.on&&d.k===w.k&&d.chest&&!(prev&&prev.k===d.k&&prev.chest)){
  if(chan&&chan.k==='nilchest'){chan=null;msg('Kistan plundrades av '+clean(d.by||'någon annan')+'!')}
  else if(Z&&Z.z==='egypt')msg('Nilrikets kista plundrades av '+clean(d.by||'någon annan'))}}
/* ---------- kistan ---------- */
function nilStartOpen(){const w=nilCur();if(!w.on||P.dead>0||chan)return;
 if(Z.z!=='egypt'||Math.hypot(P.x-CX,P.y-CY)>125){msg('Gå fram till kistan i arenans mitt');return}
 if(nilChestGone(w)){msg('Kistan är redan plundrad');return}
 chan={k:'nilchest',t:10,m:10,x:P.x,y:P.y,key:w.k};NIL.chanHp=P.hp;
 P.face=Math.atan2(CY-P.y,CX-P.x);try{snd('cast')}catch(e){}
 msg('Öppnar Nilrikets kista… stå stilla i 10 sekunder. Skada avbryter!')}
window.nilChestDone=function(){const w=nilCur();
 if(!w.on||Z.z!=='egypt'){msg('Eventet är över — kistan försvann');return}
 const claim=()=>{const g2=3000+(Math.random()*2000|0);hero.gold+=g2;
  gainMat('orb',3);cntAdd('chests');cntAdd('nilchest');
  const it=mkItem(60,.65,hero.cls,undefined,true);
  if(!bagAdd(it))loot.push({x:CX,y:CY+40,k:'sak',it});
  if(Math.random()<.25)loot.push({x:CX,y:CY+40,k:'sak',it:mkPet(['drake','spokkatt','kraka'][Math.random()*3|0])});
  pop(CX,CY-70,'+'+g2+' guld · +3 orber','#f2d04a');
  msg('Du plundrade Nilrikets kista! +'+g2+' guld, +3 orber och '+it.n);
  fxAdd({k:'ring',x:CX,y:CY,r:120,c:'#f2d04a',t:.8,m:.8});
  fxAdd({k:'pillar',x:CX,y:CY,t:1.6,m:1.6});snd('lvl');dirty=1;save()};
 if(!db||!uid){NIL.doc=Object.assign({},NIL.doc,{k:w.k,chest:1,by:hero.n});claim();return}
 nilWrite(d=>{if(d&&d.k===w.k&&d.chest)return null; /* någon hann före */
  return Object.assign({},d,{k:w.k,chest:1,by:hero.n,byUid:uid})})
  .then(ok=>{if(ok)claim();else msg('Någon hann före — kistan är redan plundrad')})};
const _findActN=findAct;
findAct=function(){const w=nilCur();
 if(w.on&&Z&&Z.z==='egypt'&&!nilChestGone(w)&&P.dead<=0&&!chan&&
    Math.hypot(P.x-CX,P.y-CY)<125)
  return{k:'nilchest',show:1,l:'Öppna Nilrikets kista (10 s)',f:nilStartOpen};
 return _findActN()};
const _doActN=doAct;
doAct=function(){if(ACT&&ACT.k==='nilchest'){nilStartOpen();return}return _doActN()};
/* ---------- bossen: Solväktaren Ra, jättestor sfinxvakt ---------- */
function nilBoss(w){const cid='nil:'+w.k;
 const ex=mobs.find(m=>m.cid===cid&&!m.dead);if(ex)return ex;
 const st=Z.cs[cid];if(st&&st.dead&&Date.now()<st.dead)return null;
 if(Math.hypot(P.x-CX,P.y-CY)>1400)return null; /* spawna när någon är i närheten */
 const m=mkMobFrom(11,62,CX,CY-9*T,{cid,rare:'Solväktaren Ra',boss:1});
 m.r=174; /* 3x större (Robin 2026-12-23): var 58 */ m.mhp=Math.round(m.mhp*2);m.hp=m.mhp;m.nilboss=1;m.aggro=1;NIL.bossSeen=w.k;
 if(st&&st.hp!=null&&Date.now()-st.hpT<60000){if(st.hp<=0)return null;m.hp=Math.min(m.mhp,st.hp)}
 mobs.push(m);bossFx(m.x,m.y,true);snd('boss');
 pop(m.x,m.y-570,'Solväktaren Ra','#ff5a3a');return m}
const _mobAIN=mobAI;
mobAI=function(m,dt){if(m.nilboss&&!m.dead){
  /* leash till arenan: lämnar aldrig cirkeln/arenan */
  if(Math.hypot(m.x-CX,m.y-CY)>30*T){m.hx=CX;m.hy=CY-9*T;m.aggro=0}
  m.nilT=(m.nilT==null?5:m.nilT)-dt;
  if(m.aggro&&P.dead<=0&&m.nilT<=0){m.nilT=6+Math.random()*2;
   if(Math.random()<.5)urTel({k:'ring',x:m.x,y:m.y,r:440,m:1.5,dmg:m.dmg*.8,who:'Solväktaren Ra',what:'Solvåg'});
   else urTel({k:'circle',x:P.x,y:P.y,r:130,m:1.5,dmg:m.dmg*.9,who:'Solväktaren Ra',what:'Solstråle'});
   pop(m.x,m.y-570,'Solens vrede!','#ffb347')}}
 return _mobAIN(m,dt)};
/* ---------- zombieportalen: öppnas där Ra dör ---------- */
function nilOpenPortal(w,x,y){if(NIL.portal&&NIL.portal.k===w.k)return;
 /* håll portalen inne i arenan */
 const d=Math.hypot(x-CX,y-CY),max=26*T;
 if(d>max){x=CX+(x-CX)/d*max;y=CY+(y-CY)/d*max}
 NIL.portal={k:w.k,x,y,t:0,spawned:0,next:0};
 fxAdd({k:'ring',x,y,r:220,c:'#7dff9a',t:1,m:1});
 fxAdd({k:'pillar',x,y,t:1.6,m:1.6});try{snd('boss')}catch(e){}
 pop(x,y-240,'Zombieportal!','#7dff9a');
 msg('En portal öppnas där Solväktaren Ra föll — zombies väller ut!')}
function nilPortalTick(dt,w){const po=NIL.portal;if(!po)return;
 if(!w.on||po.k!==w.k){NIL.portal=null;
  for(const m of mobs)if(m.nilz&&!m.dead){m.dead=1;fxAdd({k:'puff',x:m.x,y:m.y,c:'#6f8f4a',t:.6,m:.6})}
  return}
 po.t+=dt;
 if(Z.z!=='egypt'||po.spawned>=NIL_ZN)return;
 po.next-=dt;if(po.next>0)return;po.next=1.2;
 const i=po.spawned++,cid='nilz:'+w.k+':'+i;
 if(mobs.some(m=>m.cid===cid))return;
 const st=Z.cs[cid];if(st&&st.dead&&Date.now()<st.dead)return; /* redan död (synkad) */
 const a=i*2.39996; /* gyllene vinkeln: jämn spridning runt portalen */
 const m=mkMobFrom(1,60,po.x+Math.cos(a)*70,po.y+Math.sin(a)*46,{cid});
 m.mhp=Math.round(m.mhp*3);m.hp=m.mhp;m.dmg*=1.5;
 m.rare='Zombie';m.tint='#5a7a3a';m.r=20;m.nilz=1;m.aggro=1;m.hx=po.x;m.hy=po.y;
 if(st&&st.hp!=null&&Date.now()-st.hpT<60000){if(st.hp<=0)return;m.hp=Math.min(m.mhp,st.hp)}
 mobs.push(m);fxAdd({k:'puff',x:m.x,y:m.y,c:'#7dff9a',t:.6,m:.6})}
const _killN=kill;
kill=function(m){const was=m.nilboss&&!m.dead,bx=m.x,by=m.y;_killN(m);
 if(was){gainMat('orb',3);cntAdd('nilboss');
  msg('Solväktaren Ra har fallit! +3 orber');dirty=1;
  nilOpenPortal(nilCur(),bx,by)}};
/* ---------- ritning: cirkel + kista (i golvpasset via invPortal) ---------- */
const _invPortalN=invPortal;
invPortal=function(tm){_invPortalN(tm);
 if(!Z||Z.z!=='egypt')return;const w=nilCur();if(!w.on)return;
 g.save();
 /* PvP-cirkeln runt kistan */
 g.strokeStyle='rgba(255,90,58,'+(.65+Math.sin(tm*3)*.25)+')';g.lineWidth=5;
 g.setLineDash([18,12]);g.beginPath();g.ellipse(CX,CY,CR,CR,0,0,7);g.stroke();
 g.setLineDash([]);g.fillStyle='rgba(255,90,58,.07)';
 g.beginPath();g.ellipse(CX,CY,CR,CR,0,0,7);g.fill();
 if(NIL.portal&&NIL.portal.k===w.k){const po=NIL.portal,open=Math.min(1,po.t/1.2);
  g.save();g.translate(po.x,po.y);
  const pr=95*open,ph=190*open;
  g.fillStyle='rgba(20,60,30,.55)';g.beginPath();g.ellipse(0,-ph/2,pr,ph/2,0,0,7);g.fill();
  for(let i=0;i<3;i++){g.strokeStyle='rgba(125,255,154,'+(.85-i*.25)+')';g.lineWidth=6-i*1.5;
   g.setLineDash([26,16]);g.lineDashOffset=-tm*(60+i*35)*(i%2?-1:1);
   g.beginPath();g.ellipse(0,-ph/2,pr-i*16,ph/2-i*22,0,0,7);g.stroke()}
  g.setLineDash([]);
  for(let i=0;i<10;i++){const aa=tm*2.2+i*2.39996,rr=pr*(.35+.55*((i*37)%10)/10);
   g.fillStyle='rgba(160,255,180,.8)';g.beginPath();
   g.arc(Math.cos(aa)*rr,-ph/2+Math.sin(aa)*ph*.42,3.2,0,7);g.fill()}
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,4,pr*.9,pr*.3,0,0,7);g.fill();
  g.font='800 17px Cinzel,serif';g.textAlign='center';g.lineWidth=4;
  g.strokeStyle='rgba(0,0,0,.75)';
  const ps=po.spawned>=NIL_ZN?'Zombieportalen stängs…':'Zombieportal · '+(NIL_ZN-po.spawned)+' kvar';
  g.strokeText(ps,0,-ph-24);g.fillStyle='#a8ffb8';g.fillText(ps,0,-ph-24);
  g.restore()}
 if(!nilChestGone(w)){
  g.translate(CX,CY);g.scale(2.3,2.3);
  g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,3,18,6,0,0,7);g.fill();
  g.fillStyle='#6b4226';g.fillRect(-15,-17,30,17);
  g.fillStyle='#8a5a32';g.beginPath();g.roundRect(-16,-26,32,11,4);g.fill();
  g.fillStyle='#d9a441';g.fillRect(-15,-17,30,3);g.fillRect(-2.5,-20,5,8);
  g.fillStyle='#ffe9a0';g.beginPath();g.arc(0,-14,2.2+Math.sin(tm*4)*.6,0,7);g.fill();
  g.scale(1/2.3,1/2.3);
  g.font='800 17px Cinzel,serif';g.textAlign='center';g.lineWidth=4;
  g.strokeStyle='rgba(0,0,0,.75)';
  const left=Math.max(0,Math.ceil((w.end-Date.now())/6e4));
  const s='Nilrikets kista · PvP · '+left+' min kvar';
  g.strokeText(s,0,-78);g.fillStyle='#ffd97a';g.fillText(s,0,-78);
  if(chan&&chan.k==='nilchest'){const p=1-chan.t/chan.m;
   g.strokeStyle='#ffd34d';g.lineWidth=5;g.beginPath();
   g.arc(0,-14,44,-Math.PI/2,-Math.PI/2+p*Math.PI*2);g.stroke()}}
 g.restore()};
/* ---------- tick ---------- */
const _v6UpdateN=v6Update;
v6Update=function(dt,now){_v6UpdateN(dt,now);try{nilTick(dt,now)}catch(e){NIL.err=String(e&&e.message||e)}};
function nilTick(dt,now){nilSub();if(!hero||!Z)return;const w=nilCur();
 /* 5-minutersvarning + startutrop, en gång per tillfälle */
 if(!w.on&&w.next&&w.next-Date.now()<5*6e4&&!NIL.warned[w.next]){
  NIL.warned[w.next]=1;
  msg('Nilrikets arena-event börjar om 5 minuter (klockan '+(w.h===12?'12:00':'21:00')+')');
  try{addChat('a','System','🏺 Om 5 minuter: kista + Solväktaren Ra i Nilrikets arena. Kistan tar 10 s att öppna — skada avbryter, och cirkeln är PvP!')}catch(e){}}
 if(w.on&&!NIL.said[w.k]){NIL.said[w.k]=1;
  msg('Nilrikets arena-event! Kista + Solväktaren Ra i arenans mitt');
  try{addChat('a','System','🏺 Nilrikets arena-event har börjat! En kista och den jättestora Solväktaren Ra väntar i arenans mitt. Kistan tar 10 s att öppna, skada avbryter, cirkeln är PvP. Eventet varar 30 min.')}catch(e){}
  if(Z.z==='egypt')snd('boss')}
 /* kanalisering avbryts av skada (även DoT/PvP som går förbi hurtP) */
 if(chan&&chan.k==='nilchest'){
  if(!w.on||chan.key!==w.k){chan=null;msg('Eventet är över — öppningen avbröts')}
  else if(P.hp<NIL.chanHp-.01){chan=null;msg('Öppningen avbröts — du tog skada!')}
  else NIL.chanHp=Math.max(NIL.chanHp,P.hp)}
 if(w.on&&Z.z==='egypt'&&P.dead<=0)nilBoss(w);
 /* Ra död via synk (annan klient dödade): öppna portalen här också,
    men bara om vi sett honom levande detta event */
 if(w.on&&NIL.bossSeen===w.k&&(!NIL.portal||NIL.portal.k!==w.k)){
  const bm=mobs.find(m=>m.nilboss),st=Z.cs['nil:'+w.k];
  if((bm&&bm.dead)||(st&&st.dead&&Date.now()<st.dead))
   nilOpenPortal(w,bm?bm.x:CX,bm?bm.y:CY-9*T)}
 nilPortalTick(dt,w);
 /* event slut: bossen försvinner med eventet */
 if(!w.on)for(const m of mobs)if(m.nilboss&&!m.dead){
  m.dead=1;fxAdd({k:'puff',x:m.x,y:m.y,c:'#c9a35e',t:.6,m:.6})}}
/* admin: /nilriket startar eventet direkt (test) */
window.nilAdminStart=function(){if(typeof isAdmin!=='function'||!isAdmin()){msg('Bara admins kan starta Nilrikets event');return}
 const k='m'+Date.now(),mend=Date.now()+DUR;
 NIL.doc=Object.assign({},NIL.doc,{mk:k,mend});
 nilWrite(d=>Object.assign({},d,{mk:k,mend,chest:0,by:''}));
 msg('Nilrikets arena-event startat (30 min)')};
})();

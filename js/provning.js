/* Mörkervalv · Valvets prövning (v594, Muse)
   Integrerad 2D-plattformszon. Bygger vidare på ChatGPT:s fristående
   plattformsmotor (valvets-provning.html) men körs inne i spelet:
   portal i Kronstad -> sidovy, befintlig karaktärsrenderare (drawHero),
   progression i hero.pv (sparas med hjältens vanliga save/Firebase).
   Arkitektur: LEVELS[] är datadriven — nya banor (ruiner, eldgrottan,
   flytande öar, isberget, veckoutmaningar, ghost/multiplayer) läggs som
   nya poster med samma fält. Belöningar är små och dagstakade i hero.pv
   så de inte kan dupliceras genom omladdning; inga värdefulla belöningar
   ges enbart på klientdata. Firebase-regler orörda. */
(function(){
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const PV={on:false,level:null,p:null,cam:{x:0,y:0},t:0,deaths:0,cp:0,done:false,winT:0,keys:{},touch:{},padPrev:{},ret:null,parts:[],shake:0,msg:'',msgT:0,reward:null,ghost:[],ghostRec:[],ghostT:0};
window.PV=PV;

/* ---------- banor (datadrivna, förberedda för fler) ---------- */
function L1(){
 const P=[]; // plattformar {x,y,w,h,kind,mv:{dx,dy,per,ph},fall}
 const G=(x,y,w,kind)=>P.push({x,y,w,h:90,kind:kind||'mark'});
 const F=(x,y,w,kind)=>P.push({x,y,w,h:22,kind:kind||'sten'});
 const M=(x,y,w,dx,dy,per)=>P.push({x,y,w,h:20,kind:'tra',mv:{dx,dy,per,ph:(x%628)/100},ox:x,oy:y,px:x,py:y});
 const D=(x,y,w)=>P.push({x,y,w,h:18,kind:'fall',fall:0,oy:y});
 // Sektion 1: Förtrollade skogen, mjuk start
 G(-200,470,900);F(760,390,150);F(980,320,140);G(1180,470,520);
 F(1450,380,130);D(1640,350,110);D(1800,320,110);G(1960,470,460);
 // checkpoint 1 vid 2150
 M(2480,400,120,0,-110,3.2);F(2680,300,150,'ruin');F(2900,360,130);
 G(3080,470,420); // spikar på marken här
 F(3560,380,140);M(3760,340,120,170,0,3.6);F(4080,330,150,'ruin');
 G(4280,470,380); // checkpoint 2 vid 4400, pendelyxa
 D(4720,390,110);D(4890,340,110);D(5060,300,110);F(5240,330,160,'ruin');
 M(5460,380,120,0,-130,3.0);F(5660,270,140);G(5860,470,420); // checkpoint 3 vid 6000
 F(6340,380,130);M(6520,330,120,190,-60,3.4);F(6880,300,140,'ruin');
 D(7080,350,110);D(7250,320,110);G(7420,470,700);
 // andra halvan: svårare, mot målet
 M(8180,400,120,190,0,3.4);F(8560,320,140,'ruin');D(8760,350,110);D(8930,310,110);
 G(9100,470,520);F(9680,380,130);M(9860,330,120,0,-140,2.9);F(10060,250,140,'ruin');
 D(10260,320,110);D(10430,360,110);G(10600,470,1300); // mål vid 11600
 // hemlig väg: höga plattformar över sektion 2 med kista
 F(3150,250,120,'tra');F(3340,190,120,'tra');F(4400,240,120,'tra');F(4590,180,120,'tra');
 return {id:'skog',n:'Förtrollade skogen',len:12100,goal:11600,spawn:{x:80,y:400},
  plats:P,
  spikes:[{x:3220,y:470,w:90},{x:5960,y:470,w:80},{x:7560,y:470,w:70},{x:9480,y:470,w:70},{x:10900,y:470,w:80}],
  axes:[{x:4580,y:300,len:130,per:2.6},{x:6950,y:210,len:140,per:2.3},{x:9580,y:300,len:120,per:2.4},{x:11200,y:300,len:140,per:2.2}],
  rocks:[{x:2050,y:120,per:3.4},{x:5300,y:110,per:3.0},{x:6600,y:100,per:2.8},{x:9200,y:110,per:2.7},{x:10800,y:100,per:2.6}],
  mobs:[{x:1350,y:470,a:1220,b:1620,sp:55},{x:3200,y:470,a:3120,b:3450,sp:70},
        {x:4550,y:470,a:4480,b:4640,sp:80},{x:6150,y:470,a:6080,b:6240,sp:90},
        {x:7600,y:470,a:7480,b:7780,sp:95},{x:9500,y:470,a:9380,b:9600,sp:100},{x:11100,y:470,a:10700,b:11450,sp:105}],
  cps:[2150,4400,9250],
  chests:[{id:'skog1',x:3380,y:150},{id:'skog2',x:4630,y:140}],
  falls:[900,4200,7100,8800,10750]};
}
const LEVELS=[{id:'skog',n:'Förtrollade skogen',make:L1},
 {id:'ruiner',n:'Underjordiska ruiner',locked:true},
 {id:'eld',n:'Eldgrottan',locked:true},
 {id:'oar',n:'Flytande öar',locked:true},
 {id:'is',n:'Isberget',locked:true}];
PV.LEVELS=LEVELS;

/* ---------- progression i hero.pv ---------- */
function pvData(){if(!hero.pv||typeof hero.pv!=='object')hero.pv={};
 const d=hero.pv;d.best=d.best||{};d.runs=d.runs||0;d.deaths=d.deaths||0;
 d.first=d.first||0;d.chests=Array.isArray(d.chests)?d.chests:[];d.rd=d.rd||'';return d}
PV.data=pvData;

/* ---------- portal i Kronstad + travel-intercept ---------- */
try{ZN.provning='Valvets prövning';PCOL.provning='#7dffc8'}catch(e){}
const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);
 try{const z=r&&r.M?r:Zn;if(z&&z.z==='stad'&&!z.pvPortal){z.pvPortal=1;
  const s=(typeof openSpot==='function'&&openSpot(z,33.5*T,44.5*T))||{x:33.5*T,y:44.5*T};
  z.portals.push({x:s.x,y:s.y,to:'provning'});
  z.labels.push({x:s.x,y:s.y-72,t:'Valvets prövning · hinderbana'})}}catch(e){}
 return r};
const _tr=travel;travel=function(to,o){if(to==='provning'){pvEnter();return}return _tr.apply(this,arguments)};

function pvEnter(){if(PV.on||!hero)return;
 PV.ret={x:P.x,y:P.y};PV.on=true;PV.level=LEVELS[0].make();
 PV.t=0;PV.deaths=0;PV.cp=0;PV.done=false;PV.winT=0;PV.reward=null;PV.ghostRec=[];PV.ghostT=0;
 const d=pvData();PV.ghost=(d.ghost&&d.ghost[PV.level.id])||[];
 PV.p={x:PV.level.spawn.x,y:PV.level.spawn.y,vx:0,vy:0,w:28,h:52,dir:1,ground:false,
  coyote:0,buf:0,jumps:0,dashT:0,dashCd:0,block:false,inv:0,wk:0,landT:0,dead:0};
 PV.cam.x=0;PV.cam.y=0;PV.parts=[];
 document.body.classList.add('pv-on');pvUI(true);
 try{msg('Valvets prövning · Förtrollade skogen')}catch(e){}
 try{snd('portal')}catch(e){}}
PV.enter=pvEnter;
function pvExit(){if(!PV.on)return;PV.on=false;document.body.classList.remove('pv-on');pvUI(false);
 portalCd=1.2;if(PV.ret){P.x=PV.ret.x;P.y=PV.ret.y+40}
 try{msg('Tillbaka i Kronstad')}catch(e){}try{save()}catch(e){}}
PV.exit=pvExit;

/* ---------- UI-overlay (HUD + touch) ---------- */
let ui=null;
function pvUI(show){if(!ui){ui=document.createElement('div');ui.id='pvUI';
 ui.innerHTML='<style>#pvUI{position:fixed;inset:0;z-index:60;pointer-events:none;font-family:inherit}'
 +'#pvHud{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);background:rgba(10,24,18,.72);border:1px solid #7dffc866;border-radius:12px;padding:6px 14px;color:#eafff2;font-weight:700;text-shadow:0 1px 3px #000;white-space:nowrap}'
 +'#pvExit{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:10px;pointer-events:auto;background:rgba(10,24,18,.8);border:1px solid #7dffc8;border-radius:12px;color:#eafff2;padding:10px 14px;font-weight:700}'
 +'.pvBtn{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);width:64px;height:64px;border-radius:50%;background:rgba(10,24,18,.55);border:2px solid #7dffc899;color:#eafff2;font-size:26px;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}'
 +'body.pv-on>*:not(#pvUI):not(#cv){visibility:hidden!important}'
 +'@media (orientation:portrait){.pvBtn{width:62px;height:62px}#pvHud{left:8px;transform:none;max-width:58vw;white-space:normal;font-size:13px}}'
 +'</style><div id="pvHud"></div><button id="pvExit">✕ Kronstad</button>'
 +'<button class="pvBtn" data-k="left" style="left:14px">◀</button>'
 +'<button class="pvBtn" data-k="right" style="left:92px">▶</button>'
 +'<button class="pvBtn" data-k="block" style="right:164px;font-size:20px">🛡</button>'
 +'<button class="pvBtn" data-k="dash" style="right:92px;font-size:20px">💨</button>'
 +'<button class="pvBtn" data-k="jump" style="right:14px">↑</button>';
 document.body.appendChild(ui);
 ui.querySelector('#pvExit').onclick=()=>pvExit();
 ui.querySelectorAll('.pvBtn').forEach(b=>{const k=b.dataset.k;
  const on=e=>{e.preventDefault();PV.touch[k]=true;if(k==='jump')PV.p&&(PV.p.buf=.12)};
  const off=e=>{e.preventDefault();PV.touch[k]=false};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);
  b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off)});
 const touch=('ontouchstart'in window)||navigator.maxTouchPoints>0;
 ui.querySelectorAll('.pvBtn').forEach(b=>b.style.display=touch?'':'none');
 }
 ui.style.display=show?'':'none'}

/* ---------- input ---------- */
addEventListener('keydown',e=>{if(!PV.on)return;
 const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',ShiftLeft:'dash',ShiftRight:'dash',KeyF:'block',KeyS:'block',ArrowDown:'block'};
 if(e.code==='Escape'){pvExit();return}
 if(m[e.code]){e.preventDefault();if(m[e.code]==='jump'&&!PV.keys.jump&&PV.p)PV.p.buf=.12;PV.keys[m[e.code]]=true}});
addEventListener('keyup',e=>{const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',ShiftLeft:'dash',ShiftRight:'dash',KeyF:'block',KeyS:'block',ArrowDown:'block'};
 if(m[e.code])PV.keys[m[e.code]]=false});
addEventListener('blur',()=>{PV.keys={};PV.touch={}});
function padInput(){let gp=null;try{const ps=navigator.getGamepads?navigator.getGamepads():[];
 for(const q of ps)if(q&&q.connected){gp=q;break}}catch(e){}
 if(!gp)return{dir:0,jump:false,dash:false,block:false};
 const ax=gp.axes[0]||0,b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
 const dir=(ax>.25||b(15)?1:0)-(ax<-.25||b(14)?1:0);
 const jump=b(0),dash=b(1),block=b(2);
 if(jump&&!PV.padPrev.jump&&PV.p)PV.p.buf=.12;
 PV.padPrev={jump,dash,block};
 return{dir,jump,dash,block}}

/* ---------- fysik ---------- */
const GRAV=1500,MAXV=275;
function platPos(pl,t){if(pl.mv){const s=Math.sin(t*6.283/pl.mv.per+pl.mv.ph);
  return{x:pl.ox+pl.mv.dx*s,y:pl.oy+pl.mv.dy*s}}return{x:pl.x,y:pl.y+(pl.fallY||0)}}
function pvDie(why){const p=PV.p;if(p.inv>0||PV.done)return;
 if(p.block&&why!=='fall'){p.inv=1;p.vx=-p.dir*260;p.vy=-260;PV.shake=.25;
  try{snd('block')}catch(e){}pvSay('Blockerat!');return}
 PV.deaths++;p.dead=.6;p.vx=p.vy=0;PV.shake=.35;try{snd('hurt')}catch(e){}}
function pvSay(s){PV.msg=s;PV.msgT=2.2}
function pvRespawn(){const p=PV.p,L=PV.level;
 const cx=PV.cp>0?L.cps[PV.cp-1]:L.spawn.x;
 p.x=cx;p.y=300;p.vx=p.vy=0;p.jumps=0;p.inv=1;p.dead=0;
 for(const pl of L.plats)if(pl.kind==='fall'){pl.fall=0;pl.fallY=0;pl.gone=0}
 PV.cam.x=Math.max(0,cx-300)}
function pvStep(dt){const L=PV.level,p=PV.p;if(!L||!p)return;
 if(PV.done){PV.winT+=dt;pvParts(dt);return}
 PV.t+=dt;PV.msgT=Math.max(0,PV.msgT-dt);PV.shake=Math.max(0,PV.shake-dt);
 // ghost-inspelning (personligt rekord, förberett för ghost racing)
 PV.ghostT+=dt;if(PV.ghostT>.12){PV.ghostT=0;PV.ghostRec.push([Math.round(p.x),Math.round(p.y)])}
 if(p.dead>0){p.dead-=dt;if(p.dead<=0)pvRespawn();return}
 const pad=padInput();
 const dir=((PV.keys.right||PV.touch.right)?1:0)-((PV.keys.left||PV.touch.left)?1:0)||pad.dir;
 const jumpHeld=!!(PV.keys.jump||PV.touch.jump||pad.jump);
 p.block=!!(PV.keys.block||PV.touch.block||pad.block)&&p.ground;
 if(dir&&!p.block)p.dir=dir;
 // rörliga plattformar: bär spelaren
 for(const pl of L.plats){const pos=platPos(pl,PV.t);
  if(pl.mv){const dx=pos.x-pl.px,dy=pos.y-pl.py;
   if(p.stand===pl){p.x+=dx;p.y+=dy}pl.px=pos.x;pl.py=pos.y}
  pl.cx=pos.x;pl.cy=pos.y}
 // acceleration/inbromsning
 const target=p.block?0:dir*MAXV,rate=p.ground?(dir?2600:3000):1700;
 p.vx+=clamp(target-p.vx,-rate*dt,rate*dt);
 // dash/roll
 p.dashCd=Math.max(0,p.dashCd-dt);
 if((PV.keys.dash||PV.touch.dash||pad.dash)&&p.dashCd<=0&&p.dashT<=0){
  p.dashT=.18;p.dashCd=.8;p.vx=p.dir*540;try{snd('roll')}catch(e){}}
 if(p.dashT>0){p.dashT-=dt;p.vy=Math.min(p.vy,60)}
 // hopp: coyote + buffer + dubbelhopp + variabel höjd
 p.coyote=p.ground?.1:Math.max(0,p.coyote-dt);p.buf=Math.max(0,p.buf-dt);
 if(p.buf>0&&(p.ground||p.coyote>0)){p.vy=-625;p.jumps=1;p.ground=false;p.coyote=0;p.buf=0;
  try{snd('jump')}catch(e){}pvDust(p.x+14,p.y+p.h,6)}
 else if(p.buf>0&&p.jumps===1){p.vy=-565;p.jumps=2;p.buf=0;
  try{snd('jump')}catch(e){}pvRing(p.x+14,p.y+p.h)}
 if(p.jumpHeldPrev&&!jumpHeld&&p.vy<-240)p.vy=-240;p.jumpHeldPrev=jumpHeld
 p.vy=Math.min(900,p.vy+GRAV*dt*(p.dashT>0?.25:1));
 p.inv=Math.max(0,p.inv-dt);p.landT=Math.max(0,p.landT-dt);
 const wasGround=p.ground,fallV=p.vy;
 // X-axel
 p.x+=p.vx*dt;p.x=clamp(p.x,0,L.len);
 for(const pl of L.plats){if(pl.gone)continue;
  if(p.x<pl.cx+pl.w&&p.x+p.w>pl.cx&&p.y<pl.cy+pl.h&&p.y+p.h>pl.cy){
   if(pl.h<=24)continue; // tunna plattformar är envägs uppifrån
   if(p.vx>0)p.x=pl.cx-p.w;else if(p.vx<0)p.x=pl.cx+pl.w;p.vx=0}}
 // Y-axel
 const prevB=p.y+p.h;p.y+=p.vy*dt;p.ground=false;const stand0=p.stand;p.stand=null;
 for(const pl of L.plats){if(pl.gone)continue;
  if(p.x+p.w>pl.cx+2&&p.x<pl.cx+pl.w-2){
   if(p.vy>=0&&prevB<=pl.cy+14&&p.y+p.h>=pl.cy){
    p.y=pl.cy-p.h;if(!wasGround&&fallV>420){p.landT=.18;pvDust(p.x+14,pl.cy,8)}
    p.vy=0;p.ground=true;p.jumps=0;p.stand=pl;
    if(pl.kind==='fall'&&!pl.fall)pl.fall=.001;
   }else if(p.vy<0&&pl.h>24&&p.y<pl.cy+pl.h&&p.y+p.h>pl.cy+pl.h-14&&prevB-p.h>=pl.cy+pl.h-14){
    p.y=pl.cy+pl.h;p.vy=0}}}
 // fallande plattformar
 for(const pl of L.plats)if(pl.kind==='fall'&&pl.fall){
  pl.fall+=dt;if(pl.fall>.55){pl.fallY=(pl.fallY||0)+dt*420;if(pl.fall>1.4)pl.gone=1}}
 if(p.ground)p.wk+=Math.abs(p.vx)*dt*.055;
 // checkpoints
 L.cps.forEach((cx,i)=>{if(p.x>=cx&&PV.cp<i+1){PV.cp=i+1;pvSay('Checkpoint '+(i+1)+' / 3');
  try{snd('coin')}catch(e){}}});
 // hemliga kistor (en gång per hjälte)
 const d=pvData();
 for(const c of L.chests){if(!d.chests.includes(c.id)&&Math.abs(p.x+14-c.x)<42&&Math.abs(p.y+26-c.y)<60){
  d.chests.push(c.id);hero.gold+=75;dirty=1;pvSay('Hemlig kista! +75 guld');try{snd('coin')}catch(e){}try{save()}catch(e){}}}
 // faror
 if(p.y>760)pvDie('fall');
 for(const s of L.spikes)if(p.x+p.w>s.x+6&&p.x<s.x+s.w-6&&p.y+p.h>s.y-16&&p.y+p.h<s.y+30)pvDie('spik');
 for(const a of L.axes){const ang=Math.sin(PV.t*6.283/a.per)*.95;
  const ax=a.x+Math.sin(ang)*a.len,ay=a.y+Math.cos(ang)*a.len;
  if(Math.hypot(p.x+14-ax,p.y+26-ay)<46)pvDie('yxa')}
 for(const r of L.rocks){const ph=(PV.t+r.x)%r.per,ry=ph<.7?r.y:r.y+(ph-.7)*620;
  r.cy=ry;if(ph>=.7&&ry<560&&Math.abs(p.x+14-r.x)<30&&Math.abs(p.y+20-ry)<42)pvDie('sten')}
 for(const m of L.mobs){if(m.dead)continue;
  m.x+=m.sp*(m.dir||1)*dt;if(m.x<m.a){m.x=m.a;m.dir=1}if(m.x>m.b){m.x=m.b;m.dir=-1}
  if(Math.abs(p.x+14-m.x)<34&&p.y+p.h>m.y-44&&p.y<m.y){
   if(p.vy>180&&p.y+p.h<m.y-18){m.dead=1;p.vy=-520;p.jumps=1;pvSay('Trampad!');try{snd('hit')}catch(e){}}
   else pvDie('monster')}}
 // mål
 if(p.x>=L.goal&&!PV.done)pvFinish();
 // kamera mjuk
 const tx=clamp(p.x-330+ p.dir*60,0,Math.max(0,L.len-700));
 PV.cam.x+=(tx-PV.cam.x)*Math.min(1,dt*4.5);
 PV.cam.y+=(clamp(p.y-Math.max(300,H*.55),-220,240)-PV.cam.y)*Math.min(1,dt*3.5);
 pvParts(dt);
 const hud=ui&&ui.querySelector('#pvHud');
 if(hud){const best=d.best[L.id];
  hud.textContent='🌿 '+L.n+' · ⏱ '+PV.t.toFixed(1)+' s · 💀 '+PV.deaths+
   (best?' · Rekord '+best.toFixed(1)+' s':'')+' · Checkpoint '+PV.cp+'/3'}}
function pvFinish(){PV.done=true;PV.winT=0;const L=PV.level,d=pvData();
 const t=Math.round(PV.t*10)/10;d.runs++;d.deaths+=PV.deaths;
 if(!d.first)d.first=Date.now();
 const isBest=!d.best[L.id]||t<d.best[L.id];
 if(isBest){d.best[L.id]=t;d.ghost=d.ghost||{};d.ghost[L.id]=PV.ghostRec.slice(0,900)}
 // Belöning: liten och dagstakad (en gång/dag) — kan inte dupliceras
 // genom omladdning eftersom flaggan sparas i hero innan utbetalning.
 let rew=null;const today=new Date().toISOString().slice(0,10);
 if(d.rd!==today){d.rd=today;const gold=120+hero.lvl*2,xp=40+hero.lvl*2;
  hero.gold+=gold;try{gainXp(xp)}catch(e){}
  rew={gold,xp};dirty=1}
 if(!hero.unl.includes('ti:valvmastare')){hero.unl.push('ti:valvmastare');
  rew=rew||{};rew.title='Valvmästaren';dirty=1}
 PV.reward={t,isBest,rew};
 try{snd('lvl')}catch(e){}try{save()}catch(e){}
 // Förberedd topplista: skriver bara egen tid till egen doc om db finns.
 try{if(typeof db!=='undefined'&&db&&typeof uid!=='undefined'&&uid)
  db.doc('provning/'+uid+'_'+hero.id).set({n:hero.name,lv:hero.lvl,best:d.best,runs:d.runs,t:Date.now()})}catch(e){}}
function pvDust(x,y,n){const q=typeof GQ==='function'?GQ():1;if(q<1)return;
 for(let i=0;i<n;i++)PV.parts.push({x,y,vx:(Math.random()-.5)*90,vy:-Math.random()*60,t:.5,c:'rgba(220,240,200,'})}
function pvRing(x,y){for(let i=0;i<10;i++){const a=i/10*6.28;
 PV.parts.push({x,y,vx:Math.cos(a)*90,vy:Math.sin(a)*30,t:.4,c:'rgba(160,255,220,'})}}
function pvParts(dt){for(const q of PV.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt}
 PV.parts=PV.parts.filter(q=>q.t>0).slice(-160)}

/* ---------- rendering ---------- */
function pvDraw(now){const L=PV.level,p=PV.p,tm=now/1000;
 const vw=W,vh=H;g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 const shx=PV.shake?(Math.random()-.5)*10*PV.shake:0,shy=PV.shake?(Math.random()-.5)*8*PV.shake:0;
 // himmel + solstrimmor
 const sky=g.createLinearGradient(0,0,0,vh);sky.addColorStop(0,'#1d3a4a');
 sky.addColorStop(.55,'#3d6b5a');sky.addColorStop(1,'#9fc98a');
 g.fillStyle=sky;g.fillRect(0,0,vw,vh);
 g.fillStyle='rgba(255,240,180,.9)';g.beginPath();g.arc(vw*.78,86,34,0,7);g.fill();
 g.save();g.globalAlpha=.10;g.fillStyle='#fff3b0';
 for(let i=0;i<5;i++){const x=((i*260-PV.cam.x*.05)%(vw+300)+vw+300)%(vw+300)-150;
  g.beginPath();g.moveTo(x,0);g.lineTo(x+70,0);g.lineTo(x+230,vh);g.lineTo(x+90,vh);g.fill()}
 g.restore();
 // parallax: berg/ruiner, träd i tre lager
 pvLayer(.12,'#2c4f4a',190,1.6,tm);pvLayer(.28,'#23443a',250,1.15,tm);pvLayer(.5,'#183528',320,.8,tm);
 // vattenfall
 for(const fx of L.falls){const x=fx-PV.cam.x;if(x<-120||x>vw+120)continue;
  const grd=g.createLinearGradient(x,120,x,470);grd.addColorStop(0,'rgba(180,230,255,.0)');
  grd.addColorStop(.3,'rgba(180,230,255,.55)');grd.addColorStop(1,'rgba(220,250,255,.75)');
  g.fillStyle=grd;g.fillRect(x-16,120,32,350);
  g.fillStyle='rgba(255,255,255,.5)';
  for(let i=0;i<6;i++){const yy=140+((tm*260+i*57)%320);g.fillRect(x-12+(i%3)*9,yy,3,26)}
  g.beginPath();g.ellipse(x,478,52,10,0,0,7);g.fillStyle='rgba(200,240,255,.35)';g.fill()}
 g.save();g.translate(-PV.cam.x+shx,-PV.cam.y+shy);
 // plattformar: mossa/sten/trä/ruin, rundade former — inga nakna fyrkanter
 for(const pl of L.plats){if(pl.gone)continue;const x=pl.cx,y=pl.cy;
  if(x+pl.w<PV.cam.x-60||x>PV.cam.x+vw+60)continue;
  const shake=pl.kind==='fall'&&pl.fall&&pl.fall<.55?Math.sin(tm*70)*1.6:0;
  g.save();g.translate(shake,0);
  const body=pl.kind==='tra'?'#6a4a2c':pl.kind==='ruin'?'#5d6258':pl.kind==='fall'?'#7a6a4a':'#4d5a42';
  g.fillStyle=body;pvRound(x,y,pl.w,pl.h,10);g.fill();
  g.fillStyle='rgba(0,0,0,.22)';pvRound(x,y+pl.h*.55,pl.w,pl.h*.45,10);g.fill();
  g.fillStyle='#6fae4e';pvRound(x-2,y-4,pl.w+4,13,7);g.fill();
  g.fillStyle='#8fd06a';pvRound(x-2,y-6,pl.w+4,7,4);g.fill();
  g.strokeStyle='#a5d477';g.lineWidth=1.6;
  for(let gx=x+6;gx<x+pl.w-4;gx+=15){const sw=Math.sin(tm*2.2+gx*.05)*2.4;
   g.beginPath();g.moveTo(gx,y-4);g.quadraticCurveTo(gx+sw,y-11,gx+sw*1.6,y-15-(gx%5));g.stroke()}
  if(pl.kind==='ruin'){g.strokeStyle='rgba(30,34,28,.55)';g.lineWidth=2;
   for(let gx=x+18;gx<x+pl.w-8;gx+=34){g.beginPath();g.moveTo(gx,y+8);g.lineTo(gx,y+pl.h-4);g.stroke()}}
  if(pl.kind==='tra'){g.strokeStyle='rgba(40,24,10,.6)';
   g.beginPath();g.moveTo(x+4,y+pl.h/2);g.lineTo(x+pl.w-4,y+pl.h/2);g.stroke()}
  // rötter under markplattformar
  if(pl.h>40){g.strokeStyle='rgba(52,38,24,.8)';g.lineWidth=4;
   for(let gx=x+26;gx<x+pl.w-10;gx+=74){g.beginPath();g.moveTo(gx,y+16);
    g.quadraticCurveTo(gx-12,y+44,gx-20,y+78);g.stroke()}}
  g.restore()}
 // spikar
 for(const s of L.spikes){g.fillStyle='#cfd6d2';
  for(let x=s.x;x<s.x+s.w;x+=14){g.beginPath();g.moveTo(x,s.y);g.lineTo(x+7,s.y-26);
   g.lineTo(x+14,s.y);g.fill()}g.fillStyle='#8a4a3a';g.fillRect(s.x,s.y-3,s.w,4)}
 // pendelyxor
 for(const a of L.axes){const ang=Math.sin(PV.t*6.283/a.per)*.95;
  const ax=a.x+Math.sin(ang)*a.len,ay=a.y+Math.cos(ang)*a.len;
  g.strokeStyle='#3a2c1c';g.lineWidth=5;g.beginPath();g.moveTo(a.x,a.y-90);g.lineTo(ax,ay);g.stroke();
  g.save();g.translate(ax,ay);g.rotate(ang);
  g.fillStyle='#c9d4dc';g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(38,-16,34,22);
  g.quadraticCurveTo(14,34,0,30);g.quadraticCurveTo(-14,34,-34,22);
  g.quadraticCurveTo(-38,-16,0,-34);g.fill();
  g.fillStyle='#7a4a2c';g.fillRect(-4,-40,8,74);g.restore()}
 // fallande stenar + varningsskugga
 for(const r of L.rocks){const ph=(PV.t+r.x)%r.per;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(r.x,466,26,6,0,0,7);g.fill();
  if(ph>=.7&&(r.cy||0)<560){g.fillStyle='#6d6a62';g.beginPath();
   g.arc(r.x,r.cy,21,0,7);g.fill();g.fillStyle='#8b877c';g.beginPath();
   g.arc(r.x-6,(r.cy||0)-6,9,0,7);g.fill()}}
 // checkpoints
 L.cps.forEach((cx,i)=>{const on=PV.cp>i;
  g.fillStyle='#5a4630';g.fillRect(cx-3,392,6,78);
  g.fillStyle=on?'#7dff8a':'#d9b052';g.beginPath();g.moveTo(cx+3,394);
  g.lineTo(cx+40,406+Math.sin(tm*4+i)*3);g.lineTo(cx+3,420);g.fill();
  if(on){g.fillStyle='rgba(140,255,170,.25)';g.beginPath();g.arc(cx,430,44,0,7);g.fill()}});
 // hemliga kistor
 const d=pvData();
 for(const c of L.chests){if(d.chests.includes(c.id))continue;pvChest(c.x,c.y,0,tm)}
 // monster (patrullerande skogsvarelser)
 for(const m of L.mobs){if(m.dead)continue;const bob=Math.abs(Math.sin(tm*7+m.x*.02))*3;
  g.save();g.translate(m.x,m.y-bob);g.scale(m.dir||1,1);
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,bob,24,5,0,0,7);g.fill();
  g.fillStyle='#3f6b35';g.beginPath();g.ellipse(0,-24,25,21,0,0,7);g.fill();
  g.fillStyle='#578a45';g.beginPath();g.ellipse(4,-32,17,14,0,0,7);g.fill();
  g.fillStyle='#d8e8b0';for(let i=-1;i<2;i++){g.beginPath();
   g.moveTo(i*11-4,-46);g.lineTo(i*11,-58);g.lineTo(i*11+4,-46);g.fill()}
  g.fillStyle='#fff';g.beginPath();g.arc(11,-34,5,0,7);g.fill();
  g.fillStyle='#1a2416';g.beginPath();g.arc(13,-34,2.4,0,7);g.fill();
  g.strokeStyle='#2c4d24';g.lineWidth=5;g.beginPath();
  g.moveTo(-10,-6);g.lineTo(-12,0);g.moveTo(12,-6);g.lineTo(14,0);g.stroke();
  g.restore()}
 // mål: stor skattkista + portalbåge
 pvChest(L.goal+30,430,PV.done?Math.min(1,PV.winT*1.4):0,tm,1.7);
 g.strokeStyle='rgba(255,220,130,.8)';g.lineWidth=4;
 g.beginPath();g.arc(L.goal+30,430,86,Math.PI,0);g.stroke();
 // ghost (personligt rekord)
 if(PV.ghost&&PV.ghost.length){const gi=Math.min(PV.ghost.length-1,Math.floor(PV.t/.12));
  const gp=PV.ghost[gi];if(gp){g.save();g.globalAlpha=.32;
   pvHero(gp[0]+14,gp[1]+52,1,0,tm,true);g.restore()}}
 // spelaren: befintlig renderare, utrustning/transmog/frisyr/skägg
 if(p.dead<=0||PV.done){const squash=p.landT>0?.86:1;
  g.save();g.translate(p.x+14,p.y+p.h);g.scale(1.18,1.18*squash);
  if(p.dashT>0)g.rotate(p.dir*.5);
  else if(!p.ground)g.rotate(clamp(p.vy,-600,900)*.00016*p.dir);
  g.translate(-(p.x+14),-(p.y+p.h));
  if(p.inv>0&&Math.floor(tm*14)%2)g.globalAlpha=.45;
  pvHero(p.x+14,p.y+p.h,p.dir,p.wk,tm,false);
  g.restore();
  if(p.block){g.strokeStyle='rgba(160,220,255,.85)';g.lineWidth=3;
   g.beginPath();g.arc(p.x+14,p.y+26,40,p.dir>0?-.9:Math.PI-.9,p.dir>0?.9:Math.PI+.9);g.stroke()}}
 // partiklar + eldflugor
 for(const q of PV.parts){g.fillStyle=q.c+Math.max(0,q.t)+')';
  g.beginPath();g.arc(q.x,q.y,3,0,7);g.fill()}
 g.restore();
 const q=typeof GQ==='function'?GQ():1,n=q>=2?34:q>=1?20:8;
 for(let i=0;i<n;i++){const x=(i*173-PV.cam.x*.7+Math.sin(tm*.8+i)*22)%(vw+40);
  const y=90+(i*83)%Math.max(120,vh-180)+Math.cos(tm+i)*9;
  g.fillStyle='rgba(255,238,150,'+(.35+.35*Math.sin(tm*2.4+i))+')';
  g.beginPath();g.arc(x<0?x+vw+40:x,y,2,0,7);g.fill()}
 // meddelande
 if(PV.msgT>0){g.font='800 22px Cinzel,serif';g.textAlign='center';
  g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.65)';
  g.strokeText(PV.msg,vw/2,92);g.fillStyle='#eaffd8';g.fillText(PV.msg,vw/2,92);g.textAlign='left'}
 if(PV.done)pvWinPanel(vw,vh,tm);
 g.restore()}
function pvHero(x,feetY,dir,wk,tm,ghost){
 const lk=Object.assign({},LK,{ap:hero.app});delete lk.mo;delete lk.fo;
 delete lk.st;delete lk.em;delete lk.cp;delete lk.rl;delete lk.sk;delete lk.sw;
 const p=PV.p,air=p&&!p.ground&&!ghost;if(!ghost){P._backAt=tm-10;P._backBlend=1;P._backTick=tm}
 // springanimation via wk; i luften fryst benställning + lutning i pvDraw
 drawHero(x,feetY,hero.cls,hero.race,lk,dir>0?0:Math.PI,air?wk+.9:wk,0,0,0,0,tm,ghost?p:P)}
function pvRound(x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();
 g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
 g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function pvLayer(f,col,baseY,sc,tm){const vw=W,vh=H;g.fillStyle=col;
 const gap=170*sc,off=(PV.cam.x*f)%gap;
 for(let x=-gap-off;x<vw+gap;x+=gap){const i=Math.round((x+PV.cam.x*f)/gap);
  const h=(150+((i*37)%70))*sc,y=vh*.28+baseY*.55;
  g.fillRect(x+gap/2-7*sc,y-h*.35,14*sc,vh-y+h*.35);
  g.beginPath();g.ellipse(x+gap/2,y-h*.42,58*sc,74*sc,0,0,7);g.fill();
  g.beginPath();g.ellipse(x+gap/2-38*sc,y-h*.3,38*sc,48*sc,0,0,7);g.fill();
  g.beginPath();g.ellipse(x+gap/2+38*sc,y-h*.3,38*sc,48*sc,0,0,7);g.fill()}}
function pvChest(x,y,open,tm,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);
 if(open>0){const grd=g.createRadialGradient(0,-26,4,0,-26,90);
  grd.addColorStop(0,'rgba(255,230,150,'+(.85*open)+')');grd.addColorStop(1,'rgba(255,230,150,0)');
  g.fillStyle=grd;g.beginPath();g.arc(0,-26,90,0,7);g.fill();
  for(let i=0;i<14;i++){const a=i/14*6.28+tm*2,r=26+open*54;
   g.fillStyle='#ffe98a';g.beginPath();g.arc(Math.cos(a)*r,-30+Math.sin(a)*r*.55,2.6,0,7);g.fill()}}
 g.fillStyle='#7a4a22';pvRound(-30,-34,60,36,6);g.fill();
 g.fillStyle='#96602e';pvRound(-30,-34,60,12,6);g.fill();
 g.save();g.translate(-30,-34);g.rotate(-open*1.9);
 g.fillStyle='#8a5628';pvRound(0,-16,60,18,8);g.fill();
 g.fillStyle='#c9963c';g.fillRect(0,-16,60,5);g.restore();
 g.fillStyle='#f3c45d';g.fillRect(-5,-38,10,16);
 g.fillStyle='#fff0aa';g.beginPath();g.arc(0,-29,3.4,0,7);g.fill();
 g.restore()}
function pvWinPanel(vw,vh,tm){const r=PV.reward||{};
 g.fillStyle='rgba(6,18,12,.66)';g.fillRect(0,0,vw,vh);
 const w=Math.min(480,vw-32),x=(vw-w)/2,y=vh/2-128;
 g.fillStyle='rgba(16,36,26,.94)';pvRound(x,y,w,256,18);g.fill();
 g.strokeStyle='#7dffc8';g.lineWidth=2;pvRound(x,y,w,256,18);g.stroke();
 g.textAlign='center';g.fillStyle='#ffe98a';g.font='800 30px Cinzel,serif';
 g.fillText('Prövningen avklarad!',vw/2,y+52);
 g.fillStyle='#eafff2';g.font='700 19px system-ui';
 g.fillText('Tid '+((r.t||0).toFixed(1))+' s'+(r.isBest?' · nytt rekord!':'')+' · Fall '+PV.deaths,vw/2,y+90);
 let ly=y+126;
 if(r.rew&&r.rew.gold){g.fillText('Skattkistan: +'+r.rew.gold+' guld · +'+r.rew.xp+' EXP',vw/2,ly);ly+=32}
 else{g.fillStyle='#b8d8c4';g.font='600 16px system-ui';
  g.fillText('Dagens belöning redan hämtad — kör för rekordet!',vw/2,ly);ly+=32}
 if(r.rew&&r.rew.title){g.fillStyle='#ffe98a';g.font='800 20px Cinzel,serif';
  g.fillText('Ny titel: '+r.rew.title,vw/2,ly);ly+=34}
 g.fillStyle='#b8d8c4';g.font='600 16px system-ui';
 g.fillText('Tryck R för nytt försök · Esc för Kronstad',vw/2,y+228);
 g.textAlign='left'}
addEventListener('keydown',e=>{if(PV.on&&PV.done&&e.code==='KeyR'){PV.on=false;pvEnter()}});

/* ---------- koppla in i spel-loopen ---------- */
const _upd=update;update=function(dt,now){if(PV.on){pvStep(Math.min(dt,.033));return}
 return _upd.apply(this,arguments)};
const _dr=draw;draw=function(now){if(PV.on){pvDraw(now);return}
 return _dr.apply(this,arguments)};
PV.step=pvStep;PV.draw=pvDraw;PV.finish=pvFinish;
})();

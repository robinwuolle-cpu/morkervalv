/* Mörkervalv · nyar.js — nyårsevent (Robin 2026-12-23):
   31 december vid midnatt, nollslaget: flygande exploderande
   raketer över hela världen + festival på Kronstads torg.
   Festival 31 dec 22:00 – 1 jan 02:00 lokal tid, varje år.
   Raketer sporadiskt under festivalen, intensivt 00:00–00:12,
   nedräkning sista minuten (stora siffror sista 10 sekunderna).
   Admin förhandsvisar med /nyar (nedräkning 10 s → nollslag).
   Tomtebloss vid torget en gång per nyår (guld + gnistspår). */
(function(){
'use strict';
const CX=36.5*T,CY=39.5*T;
let force=null,wasFest=null,wasMid=null,previewMid=0;
function festWin(now){now=now||Date.now();const y=new Date(now).getFullYear();
 for(const yy of[y-1,y]){const s=new Date(yy,11,31,22,0,0,0).getTime(),
   e=new Date(yy+1,0,1,2,0,0,0).getTime();
  if(now>=s&&now<e)return true}return false}
function midWin(now){now=now||Date.now();const y=new Date(now).getFullYear();
 for(const yy of[y-1,y]){const s=new Date(yy+1,0,1,0,0,0,0).getTime();
  if(now>=s&&now<s+12*60000)return true}return false}
function toMid(now){now=now||Date.now();const y=new Date(now).getFullYear();
 let m=new Date(y+1,0,1,0,0,0,0).getTime();
 if(now>m)m=new Date(y+2,0,1,0,0,0,0).getTime();
 return m-now}
const festOn=()=>force!=null?force:festWin();
const midOn=()=>force!=null?(previewMid&&Date.now()<previewMid+90000):midWin();
const here=()=>festOn()&&typeof Z!=='undefined'&&Z&&Z.z==='stad';
window.__nyar={fest:festOn,win:festWin,mid:midOn,toMid,rockets:()=>rockets(Date.now()),
 force:v=>{force=v;if(v)previewMid=Date.now()+10000}};
const COLS=['#ffd34d','#ff5a7a','#7dffc8','#8fd0ff','#c45cff','#ff9a4a','#ffffff'];
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- raketer: deterministiskt schema ur väggklockan,
   samma himmel för alla klienter ---------- */
function rockets(now){
 const intense=midOn(),fest=festOn();
 if(!intense&&!fest)return[];
 const interval=intense?520:4200;
 const slot=Math.floor(now/interval),out=[];
 for(let s=slot-3;s<=slot;s++){
  const seed=s*7+(intense?100000:0);
  const t0=s*interval+rnd(seed)*interval*.7;
  const age=(now-t0)/1000;
  if(age<0||age>3.4)continue;
  out.push({seed,age,xf:.08+rnd(seed+1)*.84,
   rise:.9+rnd(seed+2)*.5,shape:(rnd(seed+3)*5)|0,
   col:COLS[(rnd(seed+4)*COLS.length)|0],
   col2:COLS[(rnd(seed+5)*COLS.length)|0]})}
 return out}
function drawFireworks(now){
 const rs=rockets(now);if(!rs.length)return;
 const q=(typeof GQ==='function')?GQ():1;
 g.save();
 for(const r of rs){
  const lx=camX+r.xf*W,gy=camY+H+30;
  const peakY=camY+H*(.2+rnd(r.seed+6)*.24);
  if(r.age<r.rise){ /* raketen flyger upp med gnistspår */
   const k=r.age/r.rise,e=1-Math.pow(1-k,2);
   const y=gy+(peakY-gy)*e,x=lx+Math.sin(k*9+r.seed)*14;
   g.strokeStyle='rgba(255,220,150,.85)';g.lineWidth=2.4;
   g.beginPath();g.moveTo(x,y+26);g.lineTo(x,y);g.stroke();
   g.fillStyle='#fff3c8';g.beginPath();g.arc(x,y,3.4,0,7);g.fill();
   for(let i=0;i<7;i++){const p=((now/90)+i/7)%1;
    g.fillStyle='rgba(255,'+(170+((i*37)%70))+',80,'+(1-p)+')';
    g.beginPath();g.arc(x+(rnd(r.seed+i)-.5)*16,y+8+p*44,2.2,0,7);g.fill()}
   continue}
  /* explosionen */
  const a=(r.age-r.rise)/2.6;if(a>1)continue;
  const R=(150+rnd(r.seed+7)*130)*(1-Math.pow(1-Math.min(1,a*1.6),3));
  const n=q<=0?26:q===1?40:64;
  g.globalCompositeOperation='source-over';
  for(let i=0;i<n;i++){
   let dx,dy;
   if(r.shape===1){ /* hjärta */
    const t=i/n*6.283;
    dx=16*Math.pow(Math.sin(t),3)/17;
    dy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17}
   else if(r.shape===2){ /* stjärna: varannan kort/lång */
    const t=i/n*6.283,rr=i%2?.45:1;
    dx=Math.cos(t)*rr;dy=Math.sin(t)*rr}
   else{const t=i/n*6.283;dx=Math.cos(t);dy=Math.sin(t)}
   const droop=r.shape===3?a*a*90:0;      /* pil (willow) faller */
   const px=lx+dx*R,py=peakY+dy*R*.82+droop+a*a*36;
   const tw=.78+.22*Math.sin(now/60+i*2.3);
   g.globalAlpha=Math.max(0,1-a*a)*tw;
   g.fillStyle=i%3?r.col:r.col2;
   g.beginPath();g.arc(px,py,r.shape===3?5:6.5,0,7);g.fill();
   if(a<.5){g.strokeStyle=r.col;g.globalAlpha=(0.5-a)*.7;g.lineWidth=2.6;
    g.beginPath();g.moveTo(lx+dx*R*.55,peakY+dy*R*.45);
    g.lineTo(px,py);g.stroke()}}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  if(a<.16){const fg=g.createRadialGradient(lx,peakY,0,lx,peakY,R*.8);
   fg.addColorStop(0,'rgba(255,250,220,'+(0.5-a*3)+')');
   fg.addColorStop(1,'rgba(255,250,220,0)');
   g.fillStyle=fg;g.beginPath();g.arc(lx,peakY,R*.8,0,7);g.fill()}}
 g.restore()}
/* ---------- festivalen på torget ---------- */
function lantern(x,y,tm,i){
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,4,16,5,0,0,7);g.fill();
 g.fillStyle='#3a2a18';g.fillRect(-3,-104,6,104);
 g.strokeStyle='#3a2a18';g.lineWidth=4;g.beginPath();
 g.moveTo(0,-104);g.quadraticCurveTo(16,-112,26,-100);g.stroke();
 const sway=Math.sin(tm*1.6+i*1.7)*4;
 g.translate(26+sway,-100);
 g.strokeStyle='#2a1c0e';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,10);g.stroke();
 const col=COLS[i%COLS.length];
 const gl=g.createRadialGradient(0,26,0,0,26,44);
 gl.addColorStop(0,col);gl.addColorStop(1,'rgba(0,0,0,0)');
 g.globalAlpha=.5+.16*Math.sin(tm*5+i);g.fillStyle=gl;
 g.beginPath();g.arc(0,26,44,0,7);g.fill();g.globalAlpha=1;
 g.fillStyle=col;g.beginPath();g.ellipse(0,26,13,17,0,0,7);g.fill();
 g.strokeStyle='rgba(60,30,10,.65)';g.lineWidth=2.6;
 for(const dx of[-8,0,8]){g.beginPath();g.moveTo(dx,11);
  g.quadraticCurveTo(dx*1.25,26,dx,41);g.stroke()}
 g.fillStyle='#d9a441';g.fillRect(-7,7,14,5);g.fillRect(-7,40,14,5);
 g.restore()}
function stall(x,y,tm,i){
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,6,74,12,0,0,7);g.fill();
 g.fillStyle='#6a4a2c';g.fillRect(-58,-52,116,54);
 g.strokeStyle='#3a2513';g.lineWidth=2;g.strokeRect(-58,-52,116,54);
 const col=COLS[i%COLS.length];
 for(let k=0;k<6;k++){g.fillStyle=k%2?'#f3e6c8':col;
  g.beginPath();g.moveTo(-66+k*22,-52);g.lineTo(-55+k*22,-86);
  g.lineTo(-33+k*22,-86);g.lineTo(-44+k*22,-52);g.closePath();g.fill()}
 g.fillStyle='#8a5a30';g.fillRect(-58,-30,116,8);
 for(let k=0;k<5;k++){g.fillStyle=COLS[(i+k)%COLS.length];
  g.beginPath();g.arc(-40+k*20,-38,6.5,0,7);g.fill()}
 g.fillStyle='#ffe9a8';g.font='800 13px Georgia,serif';g.textAlign='center';
 g.fillText(['🎆 Raketer','✨ Tomtebloss','🥂 Nyårsmust','🎩 Hattar'][i%4],0,-58);
 g.restore()}
if(typeof v5Ents==='function'){const _ve=v5Ents;
 v5Ents=function(ents,vis,tm){_ve(ents,vis,tm);if(!here())return;
  for(let i=0;i<10;i++){const a=i/10*6.283+.3;
   const x=CX+Math.cos(a)*7.2*T,y=CY+Math.sin(a)*5.4*T;
   if(vis({x,y},160))ents.push({y,d:()=>lantern(x,y,tm,i)})}
  /* vimpelgirlander mellan lyktorna */
  ents.push({y:CY-5.6*T,d:()=>{g.save();g.lineWidth=2;
   for(let i=0;i<10;i++){const a1=i/10*6.283+.3,a2=(i+1)/10*6.283+.3;
    const x1=CX+Math.cos(a1)*7.2*T+26,y1=CY+Math.sin(a1)*5.4*T-100;
    const x2=CX+Math.cos(a2)*7.2*T+26,y2=CY+Math.sin(a2)*5.4*T-100;
    g.strokeStyle='rgba(40,30,20,.8)';g.beginPath();g.moveTo(x1,y1);
    g.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+36,x2,y2);g.stroke();
    for(let k=1;k<7;k++){const p=k/7;
     const qx=(1-p)*(1-p)*x1+2*(1-p)*p*(x1+x2)/2+p*p*x2;
     const qy=(1-p)*(1-p)*y1+2*(1-p)*p*((y1+y2)/2+36)+p*p*y2;
     g.fillStyle=COLS[(i+k)%COLS.length];
     g.beginPath();g.moveTo(qx-7,qy);g.lineTo(qx+7,qy);g.lineTo(qx,qy+15);
     g.closePath();g.fill()}}
   g.restore()}});
  for(const[dx,dy,i]of[[-8.6,-3.4,0],[8.6,-3.4,1],[-8.6,3.8,2],[8.6,3.8,3]]){
   const x=CX+dx*T,y=CY+dy*T;
   if(vis({x,y},220))ents.push({y:y+8,d:()=>stall(x,y,tm,i)})}
  /* nyårsklocka + skylt */
  if(vis({x:CX,y:CY-4*T},420))ents.push({y:CY-4*T,d:()=>{
   g.save();g.translate(CX,CY-4.6*T);
   g.fillStyle='#4a3a5e';g.fillRect(-16,-118,32,118);
   g.fillStyle='#2e2440';g.beginPath();g.moveTo(-24,-118);g.lineTo(0,-156);
   g.lineTo(24,-118);g.closePath();g.fill();
   g.fillStyle='#f3e6c8';g.beginPath();g.arc(0,-92,21,0,7);g.fill();
   g.strokeStyle='#8a6a34';g.lineWidth=3;g.stroke();
   const d=new Date(),ha=(d.getHours()%12+d.getMinutes()/60)/12*6.283-1.57,
    ma=(d.getMinutes()+d.getSeconds()/60)/60*6.283-1.57;
   g.strokeStyle='#2a1c05';g.lineWidth=3.4;g.beginPath();g.moveTo(0,-92);
   g.lineTo(Math.cos(ha)*11,-92+Math.sin(ha)*11);g.stroke();
   g.lineWidth=2.2;g.beginPath();g.moveTo(0,-92);
   g.lineTo(Math.cos(ma)*17,-92+Math.sin(ma)*17);g.stroke();
   g.fillStyle='#ffd97a';g.font='800 21px Georgia,serif';g.textAlign='center';
   g.shadowColor='#000';g.shadowBlur=5;
   g.fillText('🎆 Nyårsfestival 🎆',0,26);g.shadowBlur=0;g.restore()}})}}
/* tomtebloss: interact vid torget, en gång per nyår */
const sparkId=()=>{const d=new Date();
 return 'nyar'+(d.getMonth()===0?d.getFullYear()-1:d.getFullYear())};
if(typeof findAct==='function'){const _fa=findAct;
 findAct=function(){const a=_fa.apply(this,arguments);
  try{if(here()&&P.dead<=0&&hero&&!hero.ch.includes(sparkId())
      &&Math.hypot(P.x-CX,P.y-CY)<190)
   return{k:'nyarbloss',show:1,l:'✨ Tänd ett tomtebloss',f:()=>{
    hero.ch.push(sparkId());
    const gold=150+hero.lvl*8;hero.gold+=gold;
    if(typeof cntAdd==='function')cntAdd('nyar');
    if(typeof fxAdd==='function'){
     fxAdd({k:'ring',x:P.x,y:P.y,r:110,c:'#ffd34d',t:.9,m:.9});
     fxAdd({k:'pillar',x:P.x,y:P.y,t:1.4,m:1.4})}
    try{snd('lvl')}catch(e){}
    msg('✨ Gott nytt år! Tomteblosset gnistrar — +'+gold+' guld');
    dirty=1;save()}}}catch(e){}
  return a}}
if(typeof doAct==='function'){const _da=doAct;
 doAct=function(){if(typeof ACT!=='undefined'&&ACT&&ACT.k==='nyarbloss'){ACT.f();return}
  return _da.apply(this,arguments)}}
/* ---------- himmel, nedräkning, nollslag ---------- */
if(typeof draw==='function'){const _dr=draw;
 draw=function(nowMs){_dr(nowMs);try{
  if(typeof Z==='undefined'||!Z||typeof hero==='undefined'||!hero)return;
  g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-camX*DPR*ZOOM,-camY*DPR*ZOOM);
  const now=Date.now();
  if(festOn()||midOn()){ /* nyårsnatt: mörk himmel så raketerna syns */
   g.save();g.fillStyle=midOn()?'rgba(6,6,34,.58)':'rgba(6,6,34,.44)';
   g.fillRect(camX-40,camY-40,W+80,H+80);g.restore();
   drawFireworks(now)}
  /* nedräkning */
  let left=null;
  if(force!=null&&previewMid&&now<previewMid)left=previewMid-now;
  else if(festWin(now)&&toMid(now)<61000)left=toMid(now);
  if(left!=null&&left>0){
   const sec=Math.ceil(left/1000);
   g.save();g.textAlign='center';
   const big=sec<=10;
   g.font='800 '+(big?92:30)+'px Georgia,serif';
   g.lineWidth=7;g.strokeStyle='rgba(0,0,0,.75)';
   const txt=big?String(sec):'🎆 Nedräkning: '+sec+' sekunder till nollslaget 🎆';
   const y=camY+(big?H*.34:64);
   g.strokeText(txt,camX+W/2,y);
   g.fillStyle=big?'#ffd34d':'#ffe9a8';g.fillText(txt,camX+W/2,y);
   g.restore()}g.restore()}catch(e){}}}
if(typeof v6Update==='function'){const _vu=v6Update;
 v6Update=function(dt,now){_vu(dt,now);try{
  const fest=festOn(),mid=midOn();
  if(wasFest===false&&fest){
   msg('🎆 Nyårsfestivalen har börjat på Kronstads torg!');
   try{addChat('a','System','🎆 Nyårsfestival på Kronstads torg! Lyktor, marknadsstånd och tomtebloss — och vid midnatt, nollslaget, exploderar raketer över hela världen. Gott nytt år!')}catch(e){}
   try{snd('lvl')}catch(e){}}
  if(wasMid===false&&mid){
   msg('🎆 GOTT NYTT ÅR! 🎆');
   try{addChat('a','System','🎆 NOLLSLAGET! Gott nytt år, hjältar — raketerna exploderar över Mörkervalv!')}catch(e){}
   try{snd('lvl')}catch(e){}}
  wasFest=fest;wasMid=mid}catch(e){}}}
/* admin: /nyar förhandsvisar festival + nedräkning + nollslag */
if(typeof sendChat==='function'){const _sc=sendChat;
 sendChat=function(t){const s=String(t||'').trim().toLowerCase();
  if(s==='/nyar'){if(typeof isAdmin==='function'&&isAdmin()){
    force=force==null?!festWin():!force;
    if(force)previewMid=Date.now()+10000;
    msg('🎆 Nyårsfestivalen '+(force?'PÅ (förhandsvisning — nedräkning 10 s till nollslaget)':'AV')+' lokalt')}
   else msg('Bara admins kan förhandsvisa nyårsfestivalen');return}
  return _sc(t)}}
})();

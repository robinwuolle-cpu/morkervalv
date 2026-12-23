/* Mörkervalv · nyar.js — nyårsevent (Robin 2026-12-23):
   31 december vid midnatt, nollslaget: flygande exploderande
   raketer över hela världen + festival på Kronstads torg.
   Raketerna smäller I SPELVÄRLDEN (Robin 2026-12-23 22:14):
   fasta avfyrningsplatser på marken, raketen stiger därifrån och
   explosionen sitter på en världsposition — går man därifrån
   stannar den kvar och försvinner ur bild, ingen skärmoverlay.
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
const midOn=()=>force!=null?(previewMid&&Date.now()>=previewMid&&Date.now()<previewMid+90000):midWin();
const here=()=>festOn()&&typeof Z!=='undefined'&&Z&&Z.z==='stad';
window.__nyar={fest:festOn,win:festWin,mid:midOn,toMid,rockets:()=>rockets(Date.now()),sites:()=>sites(),
 force:v=>{force=v;if(v)previewMid=Date.now()+10000}};
const COLS=['#ffd34d','#ff5a7a','#7dffc8','#8fd0ff','#c45cff','#ff9a4a','#ffffff'];
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- ljud: explosion + glitter (Robin 2026-12-23 22:51) ----------
   Knallen och glitterknastret spelas som positionsljud från
   explosionens världsposition (ex,ey): pan efter riktning,
   volym efter avstånd till spelaren (hörs svagt upp till
   ~1500 px, så raketer strax utanför bild också hörs).
   Går genom spelets ljudmotor (sndAt): SETG.sfx av/på,
   kompressor, ekorum och termisk ljudbudget gäller som vanligt.
   Varje raket låter en gång per klient (heard) — deterministiskt
   schema gör att alla i zonen hör samma smäll samtidigt. */
const heard=new Map();
function fwSnd(r,ex,ey,kind){
 const key=r.site.id+':'+r.seed+':'+kind;
 if(heard.has(key))return;heard.set(key,Date.now());
 if(heard.size>140){const cut=Date.now()-20000;
  for(const[k,t]of heard)if(t<cut)heard.delete(k)}
 if(typeof sndAt!=='function'||typeof P==='undefined'||!P)return;
 const dx=ex-P.x,dy=ey-P.y,d=Math.hypot(dx,dy);
 const v=Math.max(0,1-d/1500);if(v<=.02)return;
 try{sndAt(kind==='boom'?'fwboom':'fwglitter',ex,ey,
  {pan:Math.max(-.85,Math.min(.85,dx/520)),
   v:v*(kind==='boom'?1:.8),shape:r.shape})}catch(e){}}
if(typeof SFX!=='undefined'&&typeof aNoise==='function'&&typeof aTone==='function'){
 SFX.fwboom=(t,o)=>{const v=(o&&o.v)||1,pan=o&&o.pan;
  /* skarp knall + djup duns + eko över världen */
  aNoise(t,.09,{ft:'highpass',f:1800,q:.7,v:.5*v,pan});
  aNoise(t,1.15,{ft:'lowpass',f:520,f2:55,q:.6,v:.55*v,a:.008,pan,rv:.45});
  aTone(t,64,.95,{v:.42*v,f2:27,pan,rv:.3});
  aNoise(t+.04,.5,{f:2600,f2:900,q:1.2,v:.16*v,pan,rv:.35});
  /* första glitterknastret direkt efter smällen */
  for(let i=0;i<9;i++)aNoise(t+.18+Math.random()*.75,.045,
   {ft:'highpass',f:3200+Math.random()*2600,q:2,
    v:(.05+Math.random()*.07)*v,pan:pan+(Math.random()-.5)*.25,rv:.4})};
 SFX.fwglitter=(t,o)=>{const v=(o&&o.v)||1,pan=o&&o.pan;
  /* glittret som faller: små knaster + tunna gnisttoner;
     pilformen (shape 3) knastrar längre, som den faller längre */
  const willow=o&&o.shape===3,n=willow?22:14,span=willow?2.4:1.5;
  for(let i=0;i<n;i++){const d=Math.random()*span;
   aNoise(t+d,.05,{ft:'highpass',f:2800+Math.random()*3400,q:2.4,
    v:(.04+Math.random()*.09)*v*(1-d/(span*1.6)),
    pan:pan+(Math.random()-.5)*.35,rv:.5});
   if(i%4===0)aTone(t+d,2400+Math.random()*2400,.16,{v:.018*v,pan,rv:.6})}};
 if(typeof GAP!=='undefined')Object.assign(GAP,{fwboom:170,fwglitter:260})}
window.__nyar.heard=()=>[...heard.keys()];
/* ---------- raketer i spelvärlden (Robin 2026-12-23 22:14) ----------
   Inga skärmkoordinater: varje raket skjuts från en fast
   avfyrningsplats på marken (deterministiskt rutnät per zon +
   plattor runt Kronstads torg), stiger till en höjd över platsen
   och exploderar där. Samma plats + samma schema för alla
   klienter i zonen (väggklocka + plats-id), så två spelare ser
   samma raket på samma ställe. Kameran styr bara vad som syns. */
const GRID=15*T;
function zoneSeed(){let h=7;const z=(Z&&Z.z)||'';
 for(let i=0;i<z.length;i++)h=(h*31+z.charCodeAt(i))>>>0;return h}
function padOk(x,y){if(!Z||!Z.M)return false;
 const tx=Math.floor(x/T),ty=Math.floor(y/T);
 return tx>=1&&ty>=1&&tx<Z.N-1&&ty<Z.N-1&&Z.M[ty*Z.N+tx]===0}
function sites(){
 if(typeof Z==='undefined'||!Z||Z.inside)return[];
 const out=[],h=zoneSeed(),ox=h%GRID,oy=(h>>8)%GRID;
 /* platser vars explosion kan synas: marken får ligga under
    bildkanten (explosionen sitter 225–335 px ovanför platsen) */
 const gx0=Math.floor((camX-360-ox)/GRID),gx1=Math.floor((camX+W+360-ox)/GRID);
 const gy0=Math.floor((camY-260-oy)/GRID),gy1=Math.floor((camY+H+760-oy)/GRID);
 for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){
  const id=((gx*73856093)^(gy*19349663)^h)>>>0;
  const x=ox+gx*GRID+(rnd(id)-.5)*6*T,y=oy+gy*GRID+(rnd(id+1)-.5)*6*T;
  if(padOk(x,y))out.push({x,y,id,pad:0})}
 if(Z.z==='stad')for(let i=0;i<8;i++){const a=i/8*6.283+.39;
  const x=CX+Math.cos(a)*10.5*T,y=CY+Math.sin(a)*7*T;
  if(x>camX-360&&x<camX+W+360&&y>camY-260&&y<camY+H+760)
   out.push({x,y,id:(900001+i*7919)>>>0,pad:1})}
 return out}
function rockets(now){
 const intense=midOn(),fest=festOn();
 if(!intense&&!fest)return[];
 const period=intense?3.2:26,out=[];
 for(const site of sites()){
  const phase=rnd(site.id+5)*period;
  const t=now/1000+phase,cycle=Math.floor(t/period),age=t-cycle*period;
  if(age>3.4&&age<period-.45)continue;
  const seed=(site.id%100000)*131+cycle*17+(intense?100000:0);
  out.push({site,seed,age:age>3.4?age-period:age,
   rise:.95+rnd(seed+2)*.45,alt:225+rnd(seed+6)*110,
   drift:(rnd(seed+8)-.5)*80,shape:(rnd(seed+3)*5)|0,
   col:COLS[(rnd(seed+4)*COLS.length)|0],
   col2:COLS[(rnd(seed+5)*COLS.length)|0]})}
 /* tak på samtidiga explosioner (mobilvärme): närmast kamerans
    mitt vinner; stubintändningar (age<0) ritas alltid */
 const q=(typeof GQ==='function')?GQ():1;
 const cap=intense?(q<=0?3:5):2;
 const live=out.filter(r=>r.age>=0)
  .sort((a,b)=>Math.hypot(a.site.x-camX-W/2,a.site.y-camY-H/2)
               -Math.hypot(b.site.x-camX-W/2,b.site.y-camY-H/2));
 const keep=new Set(live.slice(0,cap));
 return out.filter(r=>r.age<0||keep.has(r))}
function drawPad(x,y,pad){
 g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,3,20,6,0,0,7);g.fill();
 g.fillStyle='#6a4a2c';g.fillRect(-15,-13,30,14);
 g.strokeStyle='#3a2513';g.lineWidth=2;g.strokeRect(-15,-13,30,14);
 g.strokeStyle='#8a6a34';g.beginPath();g.moveTo(-15,-6);g.lineTo(15,-6);g.stroke();
 g.save();g.rotate(-.16);g.fillStyle='#4a3a5e';g.fillRect(-4,-34,8,24);
 g.fillStyle='#c8102e';g.beginPath();g.moveTo(-4,-34);g.lineTo(0,-44);
 g.lineTo(4,-34);g.closePath();g.fill();g.restore();
 if(pad){g.fillStyle='#ffd34d';g.font='800 11px Georgia,serif';
  g.textAlign='center';g.fillText('🎆',0,16)}
 g.restore()}
function drawFireworks(now){
 const ss=sites();if(!ss.length)return;
 for(const s of ss)drawPad(s.x,s.y,s.pad);
 const rs=rockets(now);if(!rs.length)return;
 const q=(typeof GQ==='function')?GQ():1;
 g.save();
 for(const r of rs){
  const sx=r.site.x,sy=r.site.y,ex=sx+r.drift,ey=sy-r.alt;
  if(r.age<0){ /* stubinen tänds vid plattan */
   const p=1+r.age/.45;
   g.fillStyle='rgba(255,210,110,'+(.4+.6*p)+')';
   g.beginPath();g.arc(sx+6,sy-16,2.5+p*3,0,7);g.fill();
   for(let i=0;i<5;i++){g.fillStyle='rgba(255,170,60,'+(1-p*.5)+')';
    g.beginPath();g.arc(sx+6+(rnd(r.seed+i)-.5)*22*p,
     sy-16-rnd(r.seed+i+9)*16*p,1.8,0,7);g.fill()}
   continue}
  if(r.age<r.rise){ /* raketen stiger från plattan, skugga på marken */
   const k=r.age/r.rise,e=1-Math.pow(1-k,2);
   const y=sy+(ey-sy)*e,x=sx+(ex-sx)*e+Math.sin(k*9+r.seed)*10;
   g.fillStyle='rgba(0,0,0,'+(.32-.2*e)+')';g.beginPath();
   g.ellipse(x,sy+3,15-8*e,4.5-2*e,0,0,7);g.fill();
   g.strokeStyle='rgba(255,220,150,.85)';g.lineWidth=2.4;
   g.beginPath();g.moveTo(x,y+26);g.lineTo(x,y);g.stroke();
   g.fillStyle='#fff3c8';g.beginPath();g.arc(x,y,3.4,0,7);g.fill();
   for(let i=0;i<7;i++){const p=((now/90)+i/7)%1;
    g.fillStyle='rgba(255,'+(170+((i*37)%70))+',80,'+(1-p)+')';
    g.beginPath();g.arc(x+(rnd(r.seed+i)-.5)*16,y+8+p*44,2.2,0,7);g.fill()}
   /* rökpuffar kvar längs banan från plattan */
   for(let i=0;i<4;i++){const pk=k*(.25+i*.2);if(pk<=0)continue;
    const pe=1-Math.pow(1-pk,2);
    g.fillStyle='rgba(200,190,210,'+(.16*(1-k)+.05)+')';
    g.beginPath();g.arc(sx+(ex-sx)*pe,sy+(ey-sy)*pe,5+pk*13,0,7);g.fill()}
   continue}
  /* explosionen på världspositionen (ex,ey) */
  const a=(r.age-r.rise)/2.6;if(a>1)continue;
  /* ljud i världen, även om explosionen är strax utanför bild:
     knall vid smällen, glitterknaster när gnistorna faller */
  if(a<.08)fwSnd(r,ex,ey,'boom');
  else if(a>.28&&a<.5)fwSnd(r,ex,ey,'glitter');
  if(ex<camX-340||ex>camX+W+340||ey<camY-340||ey>camY+H+340)continue;
  const R=(125+rnd(r.seed+7)*95)*(1-Math.pow(1-Math.min(1,a*1.6),3));
  /* ljuspool på marken under explosionen */
  g.save();g.globalAlpha=Math.max(0,1-a)*.34;g.fillStyle=r.col;
  g.beginPath();g.ellipse(ex,sy+4,R*.95,R*.3,0,0,7);g.fill();g.restore();
  const n=q<=0?26:q===1?40:64;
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
   const px=ex+dx*R,py=ey+dy*R*.82+droop+a*a*70;
   const tw=.78+.22*Math.sin(now/60+i*2.3);
   g.globalAlpha=Math.max(0,1-a*a)*tw;
   g.fillStyle=i%3?r.col:r.col2;
   g.beginPath();g.arc(px,py,r.shape===3?5:6.5,0,7);g.fill();
   if(a<.5){g.strokeStyle=r.col;g.globalAlpha=(0.5-a)*.7;g.lineWidth=2.6;
    g.beginPath();g.moveTo(ex+dx*R*.55,ey+dy*R*.45);
    g.lineTo(px,py);g.stroke()}}
  g.globalAlpha=1;
  if(a<.16){const fg=g.createRadialGradient(ex,ey,0,ex,ey,R*.8);
   fg.addColorStop(0,'rgba(255,250,220,'+(0.5-a*3)+')');
   fg.addColorStop(1,'rgba(255,250,220,0)');
   g.fillStyle=fg;g.beginPath();g.arc(ex,ey,R*.8,0,7);g.fill()}}
 g.restore()}
/* nyårsnatt + raketer i världspasset: efter dimman (v5Light)
   så explosionerna lyser, men förankrade i världen och under
   namnplattor/HUD som ritas senare i draw() */
if(typeof v5Light==='function'){const _vl=v5Light;
 v5Light=function(){_vl();try{
  if(typeof Z==='undefined'||!Z||typeof hero==='undefined'||!hero)return;
  if(!festOn()&&!midOn())return;
  g.save();g.fillStyle=midOn()?'rgba(6,6,34,.5)':'rgba(6,6,34,.38)';
  g.fillRect(0,0,W,H);g.restore();
  g.save();g.translate(-camX,-camY);drawFireworks(Date.now());g.restore()}
  catch(e){}}}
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

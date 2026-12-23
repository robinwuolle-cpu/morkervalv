/* Mörkervalv · vagn.js — häst och vagn mellan zoner (Robin
   2026-12-23, punkt 11). Lindbyn↔Kronstad-vagnen fanns redan;
   nu får varje vildzon en vagnstation vid zonens centrum och
   Kronstads vagn kör till alla zoner. Resan är SYNLIG: en
   animerad färd med häst, vagn, kusk och landskap som rullar
   förbi (färg efter destinationszonen), framsteg och möjlighet
   att hoppa över efter en stund. Lindbyn-resan går via den
   befintliga quest-vagnen (lvUse) så låsningen där gäller. */
(function(){
'use strict';
const DEST=['stad','lindbyn','aska','frost','helv','trask','oken','sjunken','himmel','vulkan','borg','egypt'];
const SKY={stad:['#2a3a5e','#c98a5a'],lindbyn:['#7a5a7e','#ffc46a'],aska:['#4a2a1a','#e88a4a'],
 frost:['#274a6b','#d8f0fa'],helv:['#1a0505','#8a2c10'],trask:['#1c2e22','#5a7a4a'],
 oken:['#7a4a1a','#ffd98a'],sjunken:['#0a2a3a','#4fd0d0'],himmel:['#3a5a8a','#ffffff'],
 vulkan:['#2a0a05','#ff6a2a'],borg:['#1c3a5e','#bfe8ff'],egypt:['#8a5a1a','#ffe9a8']};
let riding=false,panel=null;
const stationOf=z=>{
 if(z==='stad'&&typeof LVAGN!=='undefined')return{x:LVAGN.stad()[0],y:LVAGN.stad()[1]};
 if(z==='lindbyn'&&typeof LVAGN!=='undefined')return{x:LVAGN.lind()[0],y:LVAGN.lind()[1]};
 const zn=(typeof getZone==='function')?getZone(z):null;
 return zn&&zn.vagn?zn.vagn:null};
/* station i varje vildzon, på gångbar mark nära centrum */
if(typeof postGen==='function'){const _pg=postGen;
 postGen=function(Zn){const r=_pg.apply(this,arguments);
  try{const z=r&&r.M?r:Zn;
   if(z&&typeof WILD!=='undefined'&&WILD.includes(z.z)&&!z.vagn){
    const s=(typeof openSpot==='function'&&
      (openSpot(z,(z.C+9)*T,(z.C+4)*T)||openSpot(z,z.C*T,z.C*T)))
      ||{x:(z.C+9)*T,y:(z.C+4)*T};
    z.vagn={x:s.x,y:s.y};
    z.labels.push({x:s.x,y:s.y-86,t:'🐴 Vagnstation'})}}catch(e){}
  return r}}
/* rita häst+vagn+kusk vid stationen (lvDraw från Lindbyn-vagnen) */
if(typeof v5Ents==='function'){const _ve=v5Ents;
 v5Ents=function(ents,vis,tm){_ve(ents,vis,tm);
  try{if(!Z||!WILD.includes(Z.z)||!Z.vagn)return;
   const v=Z.vagn;if(!vis(v,220))return;
   ents.push({y:v.y+6,d:()=>{if(typeof lvDraw==='function')lvDraw(v.x,v.y,performance.now(),1);
    /* skylt */
    g.save();g.fillStyle='#4a2f1a';g.fillRect(v.x+64,v.y-58,6,58);
    g.fillStyle='#6a4a2c';g.fillRect(v.x+40,v.y-84,58,28);
    g.strokeStyle='#3a2513';g.lineWidth=2;g.strokeRect(v.x+40,v.y-84,58,28);
    g.fillStyle='#ffe9a8';g.font='800 13px Georgia,serif';g.textAlign='center';
    g.fillText('VAGN',v.x+69,v.y-65);g.restore()}})}catch(e){}}}
/* ---------- destinationspanel ---------- */
function closePanel(){if(panel){panel.remove();panel=null}}
function openPanel(){
 if(riding||typeof hero==='undefined'||!hero||!Z)return;
 closePanel();
 const cur=Z.z;
 panel=document.createElement('div');panel.id='vagnPanel';
 panel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9500;'
  +'width:min(520px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;'
  +'background:rgba(24,18,10,.97);border:2px solid #d9a441;border-radius:16px;'
  +'padding:16px 18px;color:#f3e6c8;box-shadow:0 14px 44px rgba(0,0,0,.65)';
 const rows=DEST.filter(z=>z!==cur).map(z=>{
  const lv=(typeof ZLV!=='undefined'&&ZLV[z])?(' · nivå '+ZLV[z][0]+'–'+ZLV[z][1]):'';
  const warn=(typeof ZLV!=='undefined'&&ZLV[z]&&hero.lvl<ZLV[z][0]-4)?' ⚠️ farligt för din nivå':'';
  return '<button data-z="'+z+'" style="display:flex;justify-content:space-between;gap:8px;width:100%;'
   +'margin:5px 0;padding:12px 14px;min-height:50px;border-radius:11px;border:1px solid rgba(217,164,65,.45);'
   +'background:rgba(255,255,255,.05);color:#f3e6c8;font-size:15px;font-weight:700;cursor:pointer;text-align:left">'
   +'<span>🐴 '+(ZN[z]||z)+'</span><span style="color:#cbb98a;font-weight:400">'+lv+warn+'</span></button>'}).join('');
 panel.innerHTML='<div style="font-size:13px;color:#d9a441;letter-spacing:.06em">VAGNSTATION · '
  +(ZN[cur]||cur).toUpperCase()+'</div>'
  +'<div style="font-size:20px;font-weight:800;margin:2px 0">Vart ska vagnen köra dig?</div>'
  +'<div style="font-size:13px;color:#cbb98a;margin-bottom:8px">Kusken kör gratis — resan tar en liten stund och går att hoppa över.</div>'
  +rows
  +'<button id="vagnX" style="margin-top:10px;width:100%;padding:12px;min-height:48px;border-radius:11px;'
  +'border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:15px;cursor:pointer">Inte än</button>';
 document.body.append(panel);
 panel.querySelector('#vagnX').onclick=closePanel;
 panel.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{
  const to=b.dataset.z;closePanel();ride(to)});
}
/* ---------- den synliga resan ---------- */
function ride(to){
 if(riding||!Z)return;
 if(to==='lindbyn'&&typeof lvUse==='function'&&Z.z==='stad'){lvUse();return}
 if(Z.z==='lindbyn'&&typeof lvLocked==='function'&&lvLocked()){
  try{msg('Du lämnar Lindbyn med vagnen till Kronstad när byns uppdrag är klara.')}catch(e){}return}
 const from=Z.z;riding=true;
 const steps=Math.max(1,Math.abs(DEST.indexOf(to)-DEST.indexOf(from)));
 const dur=Math.min(11000,4200+steps*900);
 const ov=document.createElement('div');ov.id='vagnRide';
 ov.style.cssText='position:fixed;inset:0;z-index:9600;background:#120c05;overflow:hidden';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';
 const skip=document.createElement('button');skip.textContent='Hoppa över resan ▸';
 skip.style.cssText='position:absolute;right:16px;bottom:16px;padding:12px 18px;min-height:48px;'
  +'border-radius:11px;border:1px solid rgba(255,233,168,.6);background:rgba(24,18,10,.75);'
  +'color:#ffe9a8;font-size:15px;cursor:pointer;opacity:0;transition:opacity .4s';
 ov.append(cv,skip);document.body.append(ov);
 try{snd('quest')}catch(e){}
 const t0=performance.now();let done=false;
 const sky=SKY[to]||SKY.stad;
 function finish(){
  if(done)return;done=true;cancelAnimationFrame(raf);
  try{const st=stationOf(to);P._wagon=1;
   travel(to,st?{x:st.x+80,y:st.y+46}:null);P._wagon=0;
   dirty=1;save()}catch(e){P._wagon=0}
  ov.style.transition='opacity .5s';ov.style.opacity='0';
  setTimeout(()=>{ov.remove();riding=false;
   try{msg('🐴 Framme i '+(ZN[to]||to)+'! Vagnstationen står här när du vill vidare.')}catch(e){}},520)}
 skip.onclick=finish;
 setTimeout(()=>{skip.style.opacity='1'},1600);
 let raf=0;
 function frame(now){
  if(done)return;
  const t=(now-t0)/dur;
  if(t>=1){finish();return}
  const dpr=Math.min(2,devicePixelRatio||1);
  const W2=cv.clientWidth,H2=cv.clientHeight;
  if(cv.width!==Math.round(W2*dpr)){cv.width=W2*dpr;cv.height=H2*dpr}
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  const gr=c.createLinearGradient(0,0,0,H2);
  gr.addColorStop(0,sky[0]);gr.addColorStop(.72,sky[1]);gr.addColorStop(1,'#2e2416');
  c.fillStyle=gr;c.fillRect(0,0,W2,H2);
  /* sol/måne + stjärnor */
  c.fillStyle='rgba(255,240,200,.9)';c.beginPath();
  c.arc(W2*.8,H2*.2,26,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.7)';
  for(let i=0;i<50;i++){const sx=(i*173-t*40)%W2;
   c.globalAlpha=.3+.5*Math.abs(Math.sin(now/700+i));
   c.fillRect(sx<0?sx+W2:sx,(i*61)%(H2*.4),2,2)}
  c.globalAlpha=1;
  const ground=H2*.78,scroll=t*2600;
  /* berg + träd i parallax */
  for(const[par,col,base,amp]of[[.15,'rgba(30,26,40,.75)',ground-70,90],
      [.35,'rgba(24,36,24,.9)',ground-26,54]]){
   c.fillStyle=col;c.beginPath();c.moveTo(0,ground);
   for(let x=0;x<=W2;x+=24){
    const wx=x+scroll*par;
    c.lineTo(x,base-amp*Math.abs(Math.sin(wx*.004+par*9)))}
   c.lineTo(W2,ground);c.closePath();c.fill()}
  /* mark + väg */
  c.fillStyle='#3a5a2e';c.fillRect(0,ground,W2,H2-ground);
  c.fillStyle='#8a6f4a';c.beginPath();
  c.moveTo(0,ground+16);c.lineTo(W2,ground+10);
  c.lineTo(W2,H2);c.lineTo(0,H2);c.closePath();c.fill();
  c.strokeStyle='rgba(60,44,24,.65)';c.lineWidth=3;c.setLineDash([26,30]);
  c.lineDashOffset=scroll;c.beginPath();
  c.moveTo(0,ground+44);c.lineTo(W2,ground+38);c.stroke();c.setLineDash([]);
  /* träd/stolpar som rullar förbi */
  for(let i=0;i<9;i++){
   const x=W2-((scroll*.85+i*230)%(W2+230))+115;
   if(x<-60||x>W2+60)continue;
   c.fillStyle='#2c1c0e';c.fillRect(x,ground-64,7,64);
   c.fillStyle='#24401e';c.beginPath();
   c.moveTo(x-24,ground-56);c.lineTo(x+3,ground-118);c.lineTo(x+30,ground-56);
   c.closePath();c.fill()}
  /* häst + vagn (samma figur som stationen, uppförstorad) */
  const hx=W2*.42,hy=ground+34+Math.sin(now/90)*1.6;
  c.save();c.translate(hx,hy);c.scale(-1,1); /* hästen först, åt färdriktningen */
  const leg=Math.sin(now/85);
  c.strokeStyle='#4a2f1a';c.lineWidth=6;c.lineCap='round';
  for(const[lx,ph]of[[-118,0],[-104,2.6],[-72,3.4],[-60,5.2]]){
   c.beginPath();c.moveTo(lx,-26);
   c.lineTo(lx+Math.sin(now/85+ph)*17,4);c.stroke()}
  c.fillStyle='#7a4a26';c.beginPath();c.ellipse(-88,-40,42,20,0,0,7);c.fill();
  c.beginPath();c.moveTo(-118,-48);c.quadraticCurveTo(-140,-72,-152,-88);
  c.lineTo(-136,-94);c.quadraticCurveTo(-116,-72,-102,-54);c.closePath();c.fill();
  c.beginPath();c.ellipse(-154,-90,19,10,-.5,0,7);c.fill();
  c.fillStyle='#2b1a0e';c.beginPath();c.arc(-158,-94,3,0,7);c.fill();
  c.strokeStyle='#2b1a0e';c.lineWidth=6;c.beginPath();
  c.moveTo(-140,-94);c.quadraticCurveTo(-118,-76,-104,-58);c.stroke();
  c.save();c.translate(-48,-44);c.rotate(.7+Math.sin(now/160)*.25);
  c.fillStyle='#2b1a0e';c.beginPath();c.ellipse(14,0,18,6,0,0,7);c.fill();c.restore();
  c.strokeStyle='#8a5a30';c.lineWidth=4;c.beginPath();
  c.moveTo(-60,-42);c.lineTo(6,-40);c.stroke();
  /* vagn med kapell + hjälte + kusk */
  c.fillStyle='#8a5a30';c.strokeStyle='#3a2513';c.lineWidth=3;
  c.fillRect(-6,-64,116,50);c.strokeRect(-6,-64,116,50);
  c.strokeStyle='#5a3a1e';c.lineWidth=2;
  for(let k=8;k<110;k+=16){c.beginPath();c.moveTo(k,-64);c.lineTo(k,-14);c.stroke()}
  c.fillStyle='#e9dcc0';c.beginPath();c.moveTo(-2,-64);
  c.quadraticCurveTo(52,-116,106,-64);c.closePath();c.fill();
  c.strokeStyle='#b8a88a';c.stroke();
  c.fillStyle='#c98a5a';c.beginPath();c.arc(58,-76,11,0,7);c.fill(); /* hjälten kikar ut */
  c.fillStyle='#3e5a7a';c.fillRect(-24,-84,20,28);
  c.fillStyle='#e2b994';c.beginPath();c.arc(-14,-94,10,0,7);c.fill();
  c.fillStyle='#5a3a1e';c.beginPath();c.ellipse(-14,-102,15,4.5,0,0,7);c.fill();
  c.fillRect(-22,-112,16,10);
  c.strokeStyle='#6b4a2a';c.lineWidth=2.4;c.beginPath();
  c.moveTo(-20,-76);c.lineTo(-128,-66);c.stroke();
  for(const[wx,r]of[[16,21],[88,21]]){
   c.strokeStyle='#3a2513';c.lineWidth=5;c.beginPath();c.arc(wx,-4,r,0,7);c.stroke();
   c.lineWidth=3;for(let k=0;k<6;k++){const a=k/6*6.283+now/130;
    c.beginPath();c.moveTo(wx,-4);c.lineTo(wx+Math.cos(a)*r,-4+Math.sin(a)*r);c.stroke()}}
  c.restore();
  /* damm bakom hjulen */
  c.fillStyle='rgba(200,170,120,.35)';
  for(let i=0;i<8;i++){const p=((now/300)+i/8)%1;
   c.beginPath();c.arc(hx-130-p*90,hy-6-p*22,5+p*13,0,7);c.fill()}
  /* rubrik + framsteg */
  c.textAlign='center';c.shadowColor='rgba(0,0,0,.75)';c.shadowBlur=10;
  c.fillStyle='#ffe9a8';c.font='800 '+Math.min(34,W2/18)+'px Georgia,serif';
  c.fillText('🐴 '+(ZN[from]||from)+' → '+(ZN[to]||to),W2/2,52);
  c.font='15px Georgia,serif';c.fillStyle='#f3e6c8';
  c.fillText(t<.25?'Vagnen rullar ut…':t<.75?'Hästen travar genom landskapet…':'Snart framme…',W2/2,78);
  c.shadowBlur=0;
  const bw=Math.min(520,W2*.8),bx=(W2-bw)/2,by=H2-34;
  c.fillStyle='rgba(0,0,0,.5)';c.fillRect(bx,by,bw,12);
  c.fillStyle='#d9a441';c.fillRect(bx,by,bw*Math.min(1,t),12);
  c.strokeStyle='rgba(255,233,168,.7)';c.strokeRect(bx,by,bw,12);
  raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)}
/* ---------- interaktion ---------- */
if(typeof findAct==='function'){const _fa=findAct;
 findAct=function(){const a=_fa.apply(this,arguments);
  try{if(P.dead>0||riding||!Z)return a;
   if(WILD.includes(Z.z)&&Z.vagn
      &&Math.hypot(P.x-Z.vagn.x,P.y-Z.vagn.y)<135)
    return{k:'vagn',show:1,l:'🐴 Åk vagn till annan zon',f:openPanel};
   if(Z.z==='stad'&&typeof LVAGN!=='undefined'){
    const v=LVAGN.stad();
    if(Math.hypot(P.x-v[0],P.y-v[1])<135)
     return{k:'vagn',show:1,l:'🐴 Åk vagn (alla zoner)',f:openPanel}}
  }catch(e){}
  return a}}
if(typeof doAct==='function'){const _da=doAct;
 doAct=function(){if(typeof ACT!=='undefined'&&ACT&&ACT.k==='vagn'){ACT.f();return}
  return _da.apply(this,arguments)}}
window.__vagn={open:openPanel,ride,stationOf,riding:()=>riding};
})();

/* Mörkervalv · atmosfar.js — ljus, väder, partiklar, golv, gränssnitt
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== grafik: ljus, väder, partiklar, animationer och gränssnitt =================== */
const GFX={lv:2,ftA:16,lowT:0,hiT:0,lastNow:0,wp:[],dec:[],amb:[],crit:[],lights:[],alive:new Set(),z:'',gust:0,gustT:0,gustTo:0,wet:0,flash:0,boltT:12,card:null,seen:new Set(),hurtT:0,lvlT:0,lvl0:0,swc0:0,abEl:'',abElT:0,camX0:0,camY0:0,stepT:0,mdT:0,foot:{},bloomC:null,fogC:null,beamC:{},redC:null,grainC:null,px:{}};
let GFX_EX='';
const isPC=()=>document.body.classList.contains('pc');
// kvalitet: 0 låg, 1 medel, 2 hög, 3 ultra. Auto = medel på mobil, hög på dator, sänks om spelet hackar
var GQ=function(){if(typeof SETG==='undefined')return 1;const m=SETG.fxm;if(m==='lo'||SETG.lowfx)return 0;if(m==='ul')return 3;if(m==='hi')return 2;if(m==='me')return 1;return Math.min(PTIER[pTier()].i,isPC()?2:1)};/* adaptiva partiklar: Auto följer FPS-nivån, tak som förut per enhet */
function gfxDPR(){if(typeof SETG==='undefined')return 2;if(SETG.lowfx)return 1.25;if(SETG.bsp==='pa')return 1.5;if(SETG.fxm==='ul')return 3;
 /* Surfplatta (Robin 2026-12-15) + gammal laptop (2026-12-22): i Auto
    takas DPR efter canvaspixlar på ALLA enheter — touch ~2,8 Mpx
    (Pad 6 1440x900/DPR2 ritade 5,2 Mpx), PC/laptop ~2,0 Mpx (Windows-
    skalning 125-150 % ritade full fysisk upplösning). Mobilens lilla
    canvas når aldrig taket, manuella nivåer (hi/me) behåller DPR 2
    som förut. Medium-nivån i Auto (<45 fps) sänker dessutom DPR till
    max 1,5 redan där. */
 let cap=2;
 try{if(typeof pMode==='function'&&pMode()==='auto'){
  const px=innerWidth*innerHeight,budget=navigator.maxTouchPoints>0?2.8e6:2.0e6;
  if(px>0)cap=Math.min(cap,Math.max(1,Math.sqrt(budget/px)));
  if(pTier()==='me')cap=Math.min(cap,1.5);
  if(typeof thermDPRCap==='function')cap=Math.min(cap,thermDPRCap());/* termisk regulator */
 }}catch(e){}
 return cap}
const GCAP=[0,140,300,450];
const ghash=(x,y)=>(((x*73856093)^(y*19349663))>>>0);
const GZTH={aska:{g:'#ffcf8a',ga:.07,amb:'leaf',crit:'fjaril',rays:1,out:1},frost:{g:'#9fd8ff',ga:.1,amb:'snow',crit:'fagel',snow:1,out:1},borg:{g:'#a8d8ff',ga:.1,amb:'snow',snow:1,out:1},helv:{g:'#ff6a3a',ga:.1,amb:'ember',lava:1,out:1},vulkan:{g:'#ff7a2a',ga:.1,amb:'ember',lava:1,out:1},drake:{g:'#ff5a2a',ga:.1,amb:'ember',lava:1,dung:1},trask:{g:'#8fd07a',ga:.09,amb:'firefly',crit:'eldfluga',fog:1,fogA:.25,out:1},oken:{g:'#ffcf7a',ga:.09,amb:'sand',crit:'fagel',sand:1,out:1},sjunken:{g:'#5ad0c8',ga:.1,amb:'bubble',rays:1,out:1},himmel:{g:'#efe6ff',ga:.05,amb:'cloud',crit:'fagel',out:1,wind:1},stad:{g:'#ffe0b0',ga:.05,amb:'leaf',crit:'duva',out:1},gmo:{g:'#a0f0ff',ga:.05,crit:'fjaril',amb:'leaf',out:1},bg:{g:'#ffd0a0',ga:.06,amb:'dust',out:1},larena:{g:'#ffd0a0',ga:.05,amb:'dust'}};
function gTheme(){const z=Z&&Z.z;if(!z)return{};if(Z.inside)return{g:'#ffd9a0',ga:.05,amb:'dust',dung:1};if(GZTH[z])return GZTH[z];if(/^dung|^raid|^torn/.test(z))return{g:'#8a9aff',ga:.08,amb:'dust',dung:1,fog:1};return{g:'#ffffff',ga:0,amb:'leaf',crit:'fjaril',out:1}}
const gOut=()=>{const t=gTheme();return!!t.out&&!Z.inside}
// cachade bilder
function gBeam(c){if(GFX.beamC[c])return GFX.beamC[c];const s=document.createElement('canvas');s.width=32;s.height=256;const x=s.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,32,256);
 const gh=x.createLinearGradient(0,0,32,0);gh.addColorStop(0,'rgba(0,0,0,1)');gh.addColorStop(.5,'rgba(0,0,0,0)');gh.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=gh;x.fillRect(0,0,32,256);return GFX.beamC[c]=s}
function gFog(){if(GFX.fogC)return GFX.fogC;const s=document.createElement('canvas');s.width=s.height=256;const x=s.getContext('2d');let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;
 for(let i=0;i<26;i++){const cx=R()*256,cy=R()*256,rr=30+R()*70;for(const ox of [-256,0,256])for(const oy of [-256,0,256]){const gr=x.createRadialGradient(cx+ox,cy+oy,0,cx+ox,cy+oy,rr);gr.addColorStop(0,'rgba(220,220,230,.22)');gr.addColorStop(1,'rgba(220,220,230,0)');x.fillStyle=gr;x.fillRect(cx+ox-rr,cy+oy-rr,rr*2,rr*2)}}return GFX.fogC=s}
function gRed(){const w=Math.round(W),h=Math.round(H);if(GFX.redC&&GFX.redC.width===w&&GFX.redC.height===h)return GFX.redC;const s=document.createElement('canvas');s.width=w;s.height=h;const x=s.getContext('2d'),gr=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.7);gr.addColorStop(0,'rgba(140,0,0,0)');gr.addColorStop(1,'rgba(160,0,10,.85)');x.fillStyle=gr;x.fillRect(0,0,w,h);return GFX.redC=s}
function gGrain(){if(GFX.grainC)return GFX.grainC;const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=120+Math.random()*100;d.data[i]=v;d.data[i+1]=v*.85;d.data[i+2]=v*.6;d.data[i+3]=40}x.putImageData(d,0,0);return GFX.grainC=s}

/* ---------- partiklar ---------- */
function gP(o){const q=GQ();/* slash/ring/rune/plus = vapen-/spelläsbarhet, skalas aldrig; övrig dekor följer partikelnivån */if(o.k!=='slash'&&o.k!=='ring'&&o.k!=='rune'&&o.k!=='plus'&&!pKeep())return;if(GFX.wp.length>=Math.round((GCAP[q]||110)*[1,.7,.45,.25][typeof thermLvl==='function'?thermLvl():0]))return;/* 6 partikelbudget efter värme */const p=poolGet('wp');p.vx=0;p.vy=0;p.g=0;p.t=.6;p.m=.6;p.s=3;p.c='#fff';p.k='dot';p.r=0;p.vr=0;p.lt=0;Object.assign(p,o);GFX.wp.push(p)}
function gLight(x,y,r,c,a){if(GFX.lights.length>=[24,16,10,6][typeof thermLvl==='function'?thermLvl():0])return;/* 6 ljusbudget */const o=poolGet('lights');o.x=x;o.y=y;o.r=r;o.c=c;o.a=a;GFX.lights.push(o)}
function gDec(o){const q=GQ();if(!q)return;if(o.k!=='corpse'&&!pKeep())return;if(GFX.dec.length>(q>=2?60:30))poolRel('dec',GFX.dec.shift());const d=poolGet('dec');d.t=10;d.m=10;d.a=0;d.r=10;Object.assign(d,o);GFX.dec.push(d)}
function gElFx(x,y,el,n){const E=ELC[el]||ELC.phys,R=Math.random;n=Math.max(1,pCount(n||6));
 for(let i=0;i<n;i++){const a=R()*6.28,sp=40+R()*110;
  if(el==='fire')gP({x,y,vx:Math.cos(a)*sp*.5,vy:-40-R()*90,t:.5+R()*.4,c:E[R()<.5?0:1],s:2+R()*2,glow:1});
  else if(el==='frost')gP({x,y,vx:Math.cos(a)*sp,vy:-60-R()*60,g:420,t:.6,c:E[R()<.5?0:1],k:'shard',s:3+R()*3,r:a,vr:(R()-.5)*12});
  else if(el==='poison'||el==='nature')gP({x,y,vx:Math.cos(a)*sp*.5,vy:-50-R()*60,g:380,t:.7,c:E[1],k:el==='nature'?'leaf':'drop',s:2.5+R()*1.5,r:a,vr:(R()-.5)*8});
  else if(el==='shadow'||el==='fel')gP({x:x+(R()-.5)*20,y,vx:(R()-.5)*30,vy:-30-R()*40,t:.9,c:E[1],s:4+R()*3,glow:1,k:'wisp'});
  else if(el==='holy')gP({x:x+(R()-.5)*24,y,vx:(R()-.5)*20,vy:-50-R()*50,t:.8,c:E[R()<.5?0:1],s:2+R()*2,glow:1,k:'star'});
  else if(el==='arcane'){if(i===0)gP({x,y,t:.45,c:E[1],k:'rune',s:30});gP({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.6,t:.4,c:E[0],s:2,glow:1})}
  else if(el==='blood')gP({x,y,vx:Math.cos(a)*sp*.6,vy:-60-R()*70,g:500,t:.6,c:E[2],k:'drop',s:2.4});
  else gP({x,y,vx:Math.cos(a)*sp*.6,vy:-40-R()*60,g:380,t:.5,c:E[2],k:'sq',s:2+R()*2})}}
function gStep(dt){for(const p of GFX.wp){p.t-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.k==='wisp'){p.vx*=.97;p.x+=Math.sin(p.t*9)*.4}}poolSweep('wp',GFX.wp,p=>p.t>0);
 for(const d of GFX.dec)d.t-=dt;poolSweep('dec',GFX.dec,d=>d.t>0)}
function gDrawP(tm){if(!GFX.wp.length)return;g.save();
 for(const p of GFX.wp){const a=Math.max(0,Math.min(1,p.t/p.m*1.6));if(p.glow){g.globalCompositeOperation='lighter';g.globalAlpha=a*.9;const r=p.s*4;g.drawImage(spr(p.c),p.x-r,p.y-r,r*2,r*2);g.globalCompositeOperation='source-over';continue}
  g.globalAlpha=a;g.fillStyle=p.c;g.strokeStyle=p.c;
  if(p.k==='shard'){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.beginPath();g.moveTo(0,-p.s);g.lineTo(p.s*.4,0);g.lineTo(0,p.s);g.lineTo(-p.s*.4,0);g.closePath();g.fill();g.restore()}
  else if(p.k==='leaf'){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.beginPath();g.ellipse(0,0,p.s*1.4,p.s*.6,0,0,7);g.fill();g.restore()}
  else if(p.k==='drop'){g.beginPath();g.ellipse(p.x,p.y,p.s*.7,p.s,0,0,7);g.fill()}
  else if(p.k==='star'){g.globalCompositeOperation='lighter';g.lineWidth=1.3;const s=p.s*1.6*a;g.beginPath();g.moveTo(p.x-s,p.y);g.lineTo(p.x+s,p.y);g.moveTo(p.x,p.y-s);g.lineTo(p.x,p.y+s);g.stroke();g.globalCompositeOperation='source-over'}
  else if(p.k==='rune'){const r=p.s*(1.2-p.t/p.m*.5);g.lineWidth=2;g.save();g.translate(p.x,p.y);g.scale(1,.6);g.beginPath();g.arc(0,0,r,0,7);g.stroke();for(let i=0;i<6;i++){const aa=i/6*6.28+tm*2;g.fillRect(Math.cos(aa)*r-2,Math.sin(aa)*r-2,4,4)}g.restore()}
  else if(p.k==='ring'){const r=p.s*(1.25-p.t/p.m);g.lineWidth=2.5;g.beginPath();g.ellipse(p.x,p.y,r,r*.55,0,0,7);g.stroke()}
  else if(p.k==='plus'){g.font='900 '+Math.round(p.s*4)+'px sans-serif';g.textAlign='center';g.fillText('+',p.x,p.y)}
  else if(p.k==='slash'){g.lineWidth=2.6*a;g.lineCap='round';g.beginPath();g.moveTo(p.x-Math.cos(p.r)*p.s,p.y-Math.sin(p.r)*p.s*.6);g.lineTo(p.x+Math.cos(p.r)*p.s,p.y+Math.sin(p.r)*p.s*.6);g.stroke()}
  else if(p.k==='bubble'){g.lineWidth=1.4;g.beginPath();g.arc(p.x,p.y,p.s*(1+(1-p.t/p.m)*.5),0,7);g.stroke()}
  else if(p.k==='splash'){const r=p.s*(1.3-p.t/p.m);g.lineWidth=1.2;g.beginPath();g.ellipse(p.x,p.y,r,r*.45,0,0,7);g.stroke()}
  else g.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
 g.restore()}

/* ---------- golvet: pölar, snö, fotspår, lik, vatten, lava, telegrafer ---------- */
// Spegla bara det som är ovanför ytan. Klipp varje våg mot vattnets rutor.
let waterMirror,waterWaves;
function drawWaterReflection(tm,q){
 const look=worldHeroLook(LKF),swim=look.sw&&!look.mo&&!look.gx&&look.rl==null&&!look.em&&!look.fo;
 if(look.mo||look.fo||look.ins||(!swim&&q<2))return;
 const x=P.x,y=P.y,line=y-(swim?14*(RC[hero.race]?.sh||1):0);
 const tx=Math.floor(x/T),ty=Math.floor(line/T);
 if(!swim&&Z.M[Math.floor((y+T*.55)/T)*Z.N+tx]!==3)return;
 if(!waterMirror){
  const canvas=document.createElement('canvas');canvas.width=160;canvas.height=112;
  waterMirror=canvas.getContext('2d');
  waterWaves=canvas.cloneNode().getContext('2d');
 }
 const screen=g;
 try{
  g=waterMirror;g.clearRect(0,0,160,112);g.save();
  g.translate(80,0);g.scale(1,-1);
  drawPhonePoseHero(0,y-line,hero.cls,hero.race,{...look,au:null,reflection:1},P._baseFacing??P.face,P.walk,P.swing,P.spin,0,false,tm,null);
 }finally{waterMirror.restore();g=screen}
 g.save();g.beginPath();
 for(let row=ty;row<=Math.floor((line+112)/T);row++)for(let col=tx-2;col<=tx+2;col++){
  if(col>=0&&col<Z.N&&Z.M[row*Z.N+col]===3)g.rect(col*T,row*T,T,T);
 }
 g.clip();
 const step=q>1?2:4;
 waterWaves.clearRect(0,0,160,112);
 for(let v=0;v<108;v+=step){
  const wave=Math.sin(v*.34-tm*4)+.48*Math.sin(v*.72+tm*3);
  waterWaves.globalAlpha=.48*(1-v/110);
  waterWaves.drawImage(waterMirror.canvas,0,v,160,step,wave*Math.min(1.6,v*.05),v,160,step);
 }
 g.drawImage(waterWaves.canvas,x-80,line,160,104);
 g.restore();
}
function gfxFloor(x0,x1,y0,y1,tm){const q=GQ();if(!q||!Z||!Z.M)return;const N=Z.N,M=Z.M,th=gTheme(),w=weather();
 // lik, blod, fotspår, sprickor
 for(const d of GFX.dec){const a=Math.min(1,d.t/Math.min(2.5,d.m));g.globalAlpha=a;
  if(d.k==='foot'){g.save();g.translate(d.x,d.y);g.rotate(d.a);g.fillStyle=d.c||'rgba(60,70,90,.35)';g.beginPath();g.ellipse(0,0,3.8,2.2,0,0,7);g.fill();g.restore()}
  else if(d.k==='blood'){g.fillStyle=d.c||'rgba(90,8,12,.55)';g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.45,0,0,7);g.fill();g.beginPath();g.ellipse(d.x+d.r*.8,d.y+1,d.r*.3,d.r*.15,0,0,7);g.fill()}
  else if(d.k==='corpse'){g.fillStyle='rgba(20,10,10,.45)';g.beginPath();g.ellipse(d.x,d.y,d.r*1.2,d.r*.45,0,0,7);g.fill();g.fillStyle=d.c;g.globalAlpha=a*.55;g.beginPath();g.ellipse(d.x-d.r*.2,d.y-2,d.r*.8,d.r*.32,.2,0,7);g.fill();g.strokeStyle='#e8e1cfaa';g.lineWidth=1.6;g.beginPath();g.moveTo(d.x-d.r*.5,d.y-1);g.lineTo(d.x+d.r*.3,d.y-4);g.moveTo(d.x+d.r*.1,d.y+1);g.lineTo(d.x+d.r*.6,d.y-2);g.stroke()}
  else if(d.k==='crack'){g.strokeStyle='rgba(20,12,8,.7)';g.lineWidth=2;g.beginPath();for(let i=0;i<6;i++){const aa=d.a+i*1.05;g.moveTo(d.x,d.y);g.lineTo(d.x+Math.cos(aa)*d.r,d.y+Math.sin(aa)*d.r*.5)}g.stroke()}}
 g.globalAlpha=1;
 // pölar efter regn, snödrivor
 const wetA=GFX.wet,snowy=th.snow||(w&&w.k==='sno');
 if(wetA>.05||snowy){for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(M[ty*N+tx]!==0)continue;const h=ghash(tx,ty);
  if(wetA>.05&&h%19===0){const cx=(tx+.5)*T+(h%13-6),cy=(ty+.5)*T+(h%7-3),rw=18+h%14;g.globalAlpha=wetA*.55;g.fillStyle='#1a2a3a';g.beginPath();g.ellipse(cx,cy,rw,rw*.42,0,0,7);g.fill();g.globalAlpha=wetA*.35;g.strokeStyle='#cfe8ff';g.lineWidth=1;const rp=((tm*.8+h%10/10)%1);g.beginPath();g.ellipse(cx,cy,rw*rp,rw*.42*rp,0,0,7);g.stroke();g.fillStyle='#9fc8ff';g.globalAlpha=wetA*.25;g.beginPath();g.ellipse(cx-rw*.3,cy-2,rw*.35,2,0,0,7);g.fill()}
  if(snowy&&h%11===0){const cx=(tx+.5)*T+(h%17-8),cy=(ty+.5)*T+(h%9-4),rw=14+h%18;g.globalAlpha=.3;g.fillStyle='#f4f8ff';g.beginPath();g.ellipse(cx,cy,rw,rw*.38,0,0,7);g.fill();g.globalAlpha=.25;g.fillStyle='#c8d8f0';g.beginPath();g.ellipse(cx+2,cy+2,rw*.8,rw*.25,0,0,7);g.fill()}}g.globalAlpha=1}
 // vatten: skum vid kanterna och glitter; lava: bubblor
 const lava=!!th.lava;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(M[ty*N+tx]!==3)continue;const sx=tx*T,sy=ty*T,h=ghash(tx,ty);
  if(lava){g.globalCompositeOperation='lighter';g.globalAlpha=.18+.1*Math.sin(tm*2+h%9);g.drawImage(spr('#ff6a1e'),sx-T*.2,sy-T*.2,T*1.4,T*1.4);g.globalCompositeOperation='source-over';g.globalAlpha=1;
   if(Math.random()<.012*q)gP({x:sx+Math.random()*T,y:sy+Math.random()*T,vy:-6,t:.8,m:.8,c:'#ffb04a',k:'bubble',s:2+Math.random()*3});if(Math.random()<.006*q)gP({x:sx+Math.random()*T,y:sy+T*.5,vx:(Math.random()-.5)*20,vy:-70-Math.random()*60,g:60,t:1,c:'#ffcf6a',s:2,glow:1});continue}
  if(q<1)continue;const land=(dx,dy)=>{const v=M[(ty+dy)*N+tx+dx];return v!==3&&v!=null};g.strokeStyle='rgba(255,255,255,'+(.3+.15*Math.sin(tm*2+h))+')';g.lineWidth=2;
  const wv=k=>Math.sin(tm*2.4+k+h)*2.5;
  if(ty>0&&land(0,-1)){g.beginPath();g.moveTo(sx,sy+3+wv(0));g.quadraticCurveTo(sx+T/2,sy+6+wv(1),sx+T,sy+3+wv(2));g.stroke()}
  if(ty<N-1&&land(0,1)){g.beginPath();g.moveTo(sx,sy+T-4+wv(3));g.quadraticCurveTo(sx+T/2,sy+T-7+wv(4),sx+T,sy+T-4+wv(5));g.stroke()}
  if(tx>0&&land(-1,0)){g.beginPath();g.moveTo(sx+3+wv(6),sy);g.quadraticCurveTo(sx+6+wv(7),sy+T/2,sx+3+wv(8),sy+T);g.stroke()}
  if(tx<N-1&&land(1,0)){g.beginPath();g.moveTo(sx+T-3+wv(9),sy);g.quadraticCurveTo(sx+T-6+wv(1),sy+T/2,sx+T-3+wv(2),sy+T);g.stroke()}
  if(Math.random()<.01*q)gP({x:sx+Math.random()*T,y:sy+Math.random()*T,t:.5,m:.5,c:'#ffffff',k:'star',s:2})}
 if(!lava&&!P.dead&&!P.boat&&!P.lh)drawWaterReflection(tm,q);
 // telegrafer fylls upp
 try{const now=performance.now();if(Z.z==='drake'&&typeof DEV!=='undefined')for(const e of DEV.values()){if(now>=e.at)continue;const tot=(e.k==='ring'?1.8:e.k==='ice'?2:0);if(!tot)continue;const p=Math.max(0,Math.min(1,1-(e.at-now)/1000/tot));g.fillStyle=e.k==='ice'?'rgba(160,220,255,.22)':'rgba(255,60,30,.25)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill()}
  if(Z.z==='raid'&&typeof raAoe!=='undefined')for(const a of raAoe.values()){if(a.done||a.bz||now>=a.at)continue;const p=Math.max(0,Math.min(1,1-(a.at-now)/1600));g.strokeStyle=a.c||'#ff3a2a';g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78,47,0,0,7);g.stroke();g.fillStyle=(a.c||'#ff3a2a')+'44';g.beginPath();g.ellipse(a.x,a.y,78*p,47*p,0,0,7);g.fill()}}catch(e){}}

/* ---------- världen ovanpå: partiklar, kritter, projektilspår, lootstrålar ---------- */
function gfxWorld(tm){const q=GQ();if(!q)return;
 // projektilspår
 try{if(typeof shots!=='undefined')for(const s of shots){if(!s._tr||s._tr.length<2)continue;const e=typeof shotEl==='function'?shotEl(s):null,c=e&&ELC[e]?ELC[e][1]:'#e8f0ff';g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=1;i<s._tr.length;i++){const a=i/s._tr.length;g.globalAlpha=a*.55;g.strokeStyle=c;g.lineWidth=(e?6:2.5)*a;g.beginPath();g.moveTo(s._tr[i-1][0],s._tr[i-1][1]);g.lineTo(s._tr[i][0],s._tr[i][1]);g.stroke()}g.restore()}}catch(e){}
 gDrawP(tm);
 // kritter
 for(const c of GFX.crit){g.save();g.translate(c.x,c.y-c.h);const fl=Math.sin(tm*(c.flee?26:14)+c.ph);
  if(c.k==='fjaril'){g.fillStyle=c.c;for(const s of [-1,1]){g.beginPath();g.ellipse(s*3*Math.abs(fl),0,4*Math.abs(fl)+.5,3,s*.4,0,7);g.fill()}g.fillStyle='#2a1a10';g.fillRect(-.6,-2.5,1.2,5)}
  else if(c.k==='fagel'||c.k==='duva'){const col=c.k==='duva'?'#8a8a94':'#2a2a30';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(-8,-fl*4);g.quadraticCurveTo(-3,-2,0,0);g.quadraticCurveTo(3,-2,8,-fl*4);g.stroke();if(c.h<4){g.fillStyle=col;g.beginPath();g.ellipse(0,0,5,3.2,0,0,7);g.fill();g.beginPath();g.arc(c.vx<0?-4:4,-2.5,2.2,0,7);g.fill()}}
  else if(c.k==='eldfluga'){g.globalCompositeOperation='lighter';g.globalAlpha=.5+.5*Math.sin(tm*4+c.ph);g.drawImage(spr('#d8ff6a'),-10,-10,20,20)}
  g.restore()}
 // ljuskällor från vapen samlas här och ritas i ljuspasset
}
{const _dl=drawLoot;drawLoot=function(l){_dl(l);if(!l||l.k!=='sak'||!l.it||GQ()<1)return;const r=l.it.r|0;if(r<2)return;const tm=performance.now()/1000;let c=RAR[r].c;if(r>=5)c='hsl('+((tm*90)%360)+',80%,70%)';
 g.save();g.translate(l.x,l.y);g.globalCompositeOperation='lighter';const h=150+r*45,w=10+r*5,pul=.55+.25*Math.sin(tm*3+l.x);g.globalAlpha=pul;g.drawImage(gBeam(r>=5?'#e7a6ff':c),-w/2,-h,w,h);g.globalAlpha=pul*.7;g.drawImage(spr(r>=5?'#e7a6ff':c),-26,-14,52,28);
 g.globalCompositeOperation='source-over';g.globalAlpha=.8;g.strokeStyle=c;g.lineWidth=1.5;const rr=14+((tm*1.2)%1)*14;g.globalAlpha=1-((tm*1.2)%1);g.beginPath();g.ellipse(0,0,rr,rr*.45,0,0,7);g.stroke();g.restore();
 if(Math.random()<.08)gP({x:l.x+(Math.random()-.5)*w,y:l.y-Math.random()*h*.6,vy:-30,t:.8,c,s:2,glow:1});gLight(l.x,l.y-20,70+r*15,c,.35)}}

/* ---------- ljus och atmosfär (skärmen) ---------- */
function gfxLight(){const q=GQ();if(!q||!Z)return;const th=gTheme(),tm=performance.now()/1000;
 g.save();g.translate(-camX,-camY);g.globalCompositeOperation='lighter';
 const night=gOut()&&isNight();if(th.dung||night){g.globalAlpha=night?.2:.14;g.drawImage(spr('#ffcf8a'),P.x-200,P.y-30-160,400,320)}
 for(const f of fx){if(f.k!=='boom'&&f.k!=='shock'&&f.k!=='pillar')continue;const p=f.t/f.m,c=f.c==='frost'?'#7fd0ff':typeof f.c==='string'&&f.c.startsWith('#')?f.c:'#ff8a2a',r=(f.r||60)*2.4;g.globalAlpha=p*.5;g.drawImage(spr(c),f.x-r,f.y-r*.8,r*2,r*1.6)}
 for(const l of GFX.lights){g.globalAlpha=l.a||.4;g.drawImage(spr(l.c),l.x-l.r,l.y-l.r*.8,l.r*2,l.r*1.6)}
 g.restore();poolClear('lights',GFX.lights);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 // bloom (hög kvalitet): förminskad kopia av bilden ovanpå med 'screen'
 if(q>=3){/* bloom bara Ultra (2026-12-22): Auto-PC (q<=2) slipper fullskärmspasset */try{const cw=cv.width,ch=cv.height,bw=Math.max(32,cw>>3),bh=Math.max(18,ch>>3);if(!GFX.bloomC||GFX.bloomC.width!==bw||GFX.bloomC.height!==bh){GFX.bloomC=document.createElement('canvas');GFX.bloomC.width=bw;GFX.bloomC.height=bh}
  const bx=GFX.bloomC.getContext('2d');bx.globalCompositeOperation='copy';bx.filter='brightness(.75) contrast(2.2)';bx.drawImage(cv,0,0,bw,bh);bx.filter='none';
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.32;g.imageSmoothingEnabled=true;g.drawImage(GFX.bloomC,0,0,cw,ch);g.restore()}catch(e){}}
 // färgton per zon + dygnet. 2: på Low/Medium (eller termisk nivå>=1)
 // slås de två fullskärmspassen ihop till ETT soft-light-pass med
 // dygnsfärgen (starkast) och summerad alpha — en fullskärmsfill mindre
 // per frame. High/Ultra ritar exakt som förut.
 {let dc=null,da=0,dop='soft-light';
  if(gOut()){const p=dayPhase();if(p>.5&&p<.62){dc='#ff8a3a';da=Math.sin((p-.5)/.12*Math.PI)*.35}else if(p>=.62&&p<.97){dc='#3a4a8a';da=.22*Math.min(1,(p-.62)/.04,(.97-p)/.04);dop='multiply'}else if(p>=.97||p<.06){dc='#ff9ab0';const u=p>=.97?(p-.97)/.09:(p+.03)/.09;da=Math.sin(Math.min(1,u)*Math.PI)*.3}}
  const za=th.ga?Math.min(.5,th.ga*3):0,merge=q<=1||(typeof thermLvl==='function'&&thermLvl()>=1);
  if(merge){const c=dc&&da>.01?dc:(za?th.g:null),a=Math.min(.55,za+(dc?da:0));
   if(c&&a>.01){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()}}
  else{
   if(za){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=za;g.fillStyle=th.g;g.fillRect(0,0,W,H);g.restore()}
   if(dc&&da>.01){g.save();g.globalCompositeOperation=dop;g.globalAlpha=da;g.fillStyle=dc;g.fillRect(0,0,W,H);g.restore()}}}
 // volymetrisk dimma
 if(th.fog||th.dung){const fc=gFog(),ox=(((-camX*.6+tm*9)%256)+256)%256,oy=(((-camY*.6+tm*3)%256)+256)%256,fa=th.fogA??(th.dung?.5:.6);g.save();g.globalAlpha=fa;for(let x=ox-256;x<W;x+=256)for(let y=oy-256;y<H;y+=256)g.drawImage(fc,x,y);
  if(q>=2&&!(typeof thermLvl==='function'&&thermLvl()>=2)){const ox2=(((-camX*.85-tm*6)%256)+256)%256;g.globalAlpha=fa*.58;for(let x=ox2-256;x<W;x+=256)for(let y=oy-256;y<H;y+=256)g.drawImage(fc,x,y+40)}g.restore()}
 // ljusstrålar (skog, ruiner, dungeons)
 if((th.rays&&gOut()&&!isNight())||th.dung){g.save();g.globalCompositeOperation='lighter';const n=q>=2?5:3,col=th.dung?'#bcc8ff':th.rays&&Z.z==='sjunken'?'#9ff0e8':'#ffe6b0',bm=gBeam(col);
  for(let i=0;i<n;i++){const base=((i*347-camX*(th.dung?.9:.35))%(W+500)+W+500)%(W+500)-250,wd=50+(i*37)%70,a=(.05+.035*Math.sin(tm*.6+i*1.7))*(th.dung?1.2:1);g.globalAlpha=a;g.save();g.translate(base,-20);g.rotate(-.38);g.drawImage(bm,-wd/2,0,wd,H*1.5);g.restore()}g.restore()}
 // omgivningspartiklar
 gAmbDraw(tm);
 // vindstråk
 if(GFX.gust>.3&&gOut()){g.save();g.strokeStyle='rgba(255,255,255,'+((GFX.gust-.3)*.35)+')';g.lineWidth=1.2;for(let i=0;i<(q>=2?8:5);i++){const y=(i*97+Math.sin(i)*40)%H,x=((tm*520+i*233)%(W+300))-150;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40,y-6,x+90,y+Math.sin(tm*3+i)*6);g.stroke()}g.restore()}
 // blixt
 if(GFX.flash>0){g.save();g.globalAlpha=Math.min(.7,GFX.flash*.7);g.fillStyle='#eef4ff';g.fillRect(0,0,W,H);g.restore()}
 // rött i kanterna när du har lite liv
 if(hero&&P.dead<=0&&S&&P.hp<S.mhp*.35){const k=1-P.hp/(S.mhp*.35);g.save();g.globalAlpha=Math.min(.9,.2+k*(.6+.25*Math.sin(tm*6)));g.drawImage(gRed(),0,0,W,H);g.restore()}}
function gAmbDraw(tm){const q=GQ();if(!q||!GFX.amb.length)return;g.save();
 for(const a of GFX.amb){const al=Math.min(1,a.t*2,(a.m-a.t+.01)*3);g.globalAlpha=al*a.al;
  if(a.k==='leaf'){g.save();g.translate(a.x,a.y);g.rotate(a.r);g.scale(1,Math.sin(tm*3+a.ph));g.fillStyle=a.c;g.beginPath();g.ellipse(0,0,4,2,0,0,7);g.fill();g.restore()}
  else if(a.k==='ember'||a.k==='firefly'){g.globalCompositeOperation='lighter';const s=a.k==='firefly'?(.5+.5*Math.sin(tm*3+a.ph))*14:8;g.drawImage(spr(a.c),a.x-s,a.y-s,s*2,s*2);g.globalCompositeOperation='source-over'}
  else if(a.k==='snow'){g.fillStyle='#fff';g.beginPath();g.arc(a.x,a.y,a.s,0,7);g.fill()}
  else if(a.k==='sand'){g.strokeStyle=a.c;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x+14,a.y+1);g.stroke()}
  else if(a.k==='bubble'){g.strokeStyle='#bff0ff';g.lineWidth=1;g.beginPath();g.arc(a.x,a.y,a.s,0,7);g.stroke()}
  else if(a.k==='cloud'){g.drawImage(spr('#ffffff'),a.x-a.s*4,a.y-a.s*2,a.s*8,a.s*4)}
  else{g.fillStyle=a.c;g.fillRect(a.x,a.y,a.s,a.s)}}
 g.restore()}
function gAmbStep(dt){const q=GQ(),th=gTheme(),k=th.amb,R=Math.random;const want=!k?0:Math.round((q?[0,16,32,46][q]:16)*pScale()*(k==='cloud'?.25:1));
 const dx=camX-GFX.camX0,dy=camY-GFX.camY0;GFX.camX0=camX;GFX.camY0=camY;const jump=Math.abs(dx)>300||Math.abs(dy)>300;
 while(GFX.amb.length<want){const col={leaf:['#c8762a','#9a5a1a','#d8a03a','#6a8a2a'][R()*4|0],ember:R()<.5?'#ff9a2e':'#ffcf6a',firefly:'#d8ff6a',sand:'rgba(240,210,150,.6)',dust:'rgba(230,220,200,.5)',snow:'#fff',bubble:'#bff0ff',cloud:'#fff'}[k];
  const a2=poolGet('amb');a2.k=k;a2.x=R()*W;a2.y=k==='ember'||k==='bubble'?H+10:R()*H;a2.vx=0;a2.vy=0;a2.t=0;a2.m=4+R()*6;a2.c=col;a2.s=1+R()*2.4;a2.r=R()*6;a2.ph=R()*6;a2.al=k==='dust'?.5:k==='cloud'?.18:.85;GFX.amb.push(a2)}
 while(GFX.amb.length>want)poolRel('amb',GFX.amb.pop());
 for(const a of GFX.amb){a.t+=dt;const gst=GFX.gust*80;
  if(a.k==='leaf'){a.x+=(25+gst+Math.sin(a.t*2+a.ph)*20)*dt;a.y+=(28+Math.sin(a.t*3)*10)*dt;a.r+=dt*2}
  else if(a.k==='ember'){a.y-=(30+a.s*10)*dt;a.x+=(Math.sin(a.t*2+a.ph)*12+gst*.3)*dt}
  else if(a.k==='firefly'){a.x+=Math.sin(a.t*.7+a.ph)*18*dt;a.y+=Math.cos(a.t*.9+a.ph)*12*dt}
  else if(a.k==='snow'){a.y+=(25+a.s*12)*dt;a.x+=(Math.sin(a.t+a.ph)*10+gst*.5)*dt}
  else if(a.k==='sand'){a.x+=(160+gst*2)*dt;a.y+=Math.sin(a.t*3)*5*dt}
  else if(a.k==='bubble'){a.y-=(20+a.s*8)*dt;a.x+=Math.sin(a.t*3+a.ph)*8*dt}
  else if(a.k==='cloud'){a.x+=(8+gst*.2)*dt}
  else{a.x+=Math.sin(a.t*.5+a.ph)*6*dt;a.y+=(Math.cos(a.t*.4+a.ph)*5-3)*dt}
  if(!jump){a.x-=dx*.7;a.y-=dy*.7}
  if(a.t>a.m||a.x<-40||a.x>W+40||a.y<-40||a.y>H+40){a.t=0;a.m=4+R()*6;a.x=R()*W;a.y=a.k==='ember'||a.k==='bubble'?H+5:a.k==='snow'||a.k==='leaf'?-5:R()*H;if(a.k==='sand'||a.k==='cloud')a.x=-20}}}

/* ---------- uppdatering varje bildruta ---------- */
let gfxPrev=new Set();
function gfxUpdate(dt){if(!hero||!Z)return;const now=performance.now(),rdt=GFX.lastNow?Math.min(.1,(now-GFX.lastNow)/1000):dt;GFX.lastNow=now;
 // stabil bildfrekvens: sänk effekterna automatiskt om spelet hackar
 GFX.ftA=GFX.ftA*.95+rdt*1000*.05;/* adaptiva partiklar: FPS-nivån styrs av pTick (js/partiklar.js), GFX.lv används inte längre */
 const q=GQ(),th=gTheme(),w=weather(),R=Math.random;
 if(GFX.z!==Z.z){GFX.z=Z.z;poolClear('wp',GFX.wp);poolClear('dec',GFX.dec);poolClear('crit',GFX.crit);gfxPrev=new Set();GFX.seen=new Set();GFX.wet=0}
 gStep(dt);gAmbStep(rdt);
 GFX.hurtT=Math.max(0,GFX.hurtT-rdt);GFX.lvlT=Math.max(0,GFX.lvlT-rdt);GFX.abElT-=rdt;if(GFX.abElT<=0)GFX.abEl='';GFX.flash=Math.max(0,GFX.flash-rdt*3);
 if(GFX.lvl0&&hero.lvl>GFX.lvl0)GFX.lvlT=4;GFX.lvl0=hero.lvl;
 // vind
 GFX.gustT-=rdt;if(GFX.gustT<=0){GFX.gustT=5+R()*8;GFX.gustTo=gOut()?(th.wind||(w&&(w.k==='vind'||w.storm))?.5+R()*.5:R()<.4?R()*.8:0):0}GFX.gust+=(GFX.gustTo-GFX.gust)*Math.min(1,rdt*.8);
 // regn: blöta pölar, plask och blixtar
 const rain=w&&w.k==='regn';GFX.wet=Math.max(0,Math.min(1,GFX.wet+(rain?rdt/20:-rdt/60)));
 if(q&&rain){for(let i=0;i<q*2;i++){const x=camX+R()*W,y=camY+R()*H,tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]===0||Z.M[ty*Z.N+tx]===3)gP({x,y,t:.35,m:.35,c:'rgba(200,225,255,.7)',k:'splash',s:5+R()*4})}}
 if(gOut()&&(rain||(w&&w.storm))){GFX.boltT-=rdt;if(GFX.boltT<=0){GFX.boltT=9+R()*16;GFX.flash=1;try{const x=camX+R()*W,y=camY+R()*H*.7,pts=[];const sx=x+(R()-.5)*200,sy=y-520;for(let k=0;k<=10;k++){const t=k/10;pts.push([sx+(x-sx)*t+(R()-.5)*40*(1-t),sy+(y-sy)*t])}bolts.push({pts,t:.55})}catch(e){}setTimeout(gThunder,500+R()*1000)}}
 // fotspår i snö, sand och på blött golv
 if(q&&(th.snow||th.sand||(w&&w.k==='sno')||GFX.wet>.3)){const list=[[P,P.x,P.y,P.dead>0||(LKF&&LKF.mo)]];for(const p of peers.values())if(p.z===Z.z&&!p.dummy)list.push([p,p.x,p.y,p.dead||(p.lk&&p.lk.mo)]);
  for(const [o,x,y,skip] of list){if(skip)continue;const f=GFX.foot[o.id||'me']||(GFX.foot[o.id||'me']={x,y,s:1});const d=Math.hypot(x-f.x,y-f.y);if(d>400){f.x=x;f.y=y;continue}if(d>20){const a=Math.atan2(y-f.y,x-f.x);f.s=-f.s;const tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]===0)gDec({k:'foot',x:x+Math.cos(a+1.57)*4*f.s,y:y+2+Math.sin(a+1.57)*2*f.s,a,t:9,m:9,c:th.sand?'rgba(120,90,50,.3)':th.snow||(w&&w.k==='sno')?'rgba(90,110,150,.35)':'rgba(20,30,40,.25)'});f.x=x;f.y=y}}}
 // ridning: damm bakom hovarna, gnistor bakom flygande riddjur
 if(q&&LKF&&LKF.mo&&P.dead<=0){const o=GFX.foot.mount||(GFX.foot.mount={x:P.x,y:P.y});const d=Math.hypot(P.x-o.x,P.y-o.y);GFX.mdT-=rdt;if(d>2&&GFX.mdT<=0){GFX.mdT=.07;const fly=MOUNTS[LKF.mo]&&MOUNTS[LKF.mo].fly,a=Math.atan2(P.y-o.y,P.x-o.x);if(fly)gP({x:P.x-Math.cos(a)*20,y:P.y-30,vx:-Math.cos(a)*30,vy:10,t:.6,c:'#cfe8ff',s:2.4,glow:1});else{fxAdd({k:'dust',x:P.x-Math.cos(a)*22+(R()-.5)*10,y:P.y+2,t:.55,m:.55});if(R()<.3)fxAdd({k:'dust',x:P.x-Math.cos(a)*30,y:P.y+4,t:.7,m:.7})}}o.x=P.x;o.y=P.y}
 // projektilspår
 try{if(typeof shots!=='undefined')for(const s of shots){const tr=s._tr||(s._tr=[]);if(tr.length>=(q>=2?8:5)){const p=tr.shift();p[0]=s.x;p[1]=s.y-(s.h||18);tr.push(p)}else tr.push([s.x,s.y-(s.h||18)])}}catch(e){}
 // anfall per vapentyp
 if(P.swc!==GFX.swc0){if(GFX.swc0&&q)gAttackFx();GFX.swc0=P.swc}
 // dödsanimationer och lik
 const cur=new Set();for(const m of mobs){if(!m.dead&&m.hp>0){cur.add(m);m._gx=m.x;m._gy=m.y}}
 for(const m of gfxPrev)if(!cur.has(m)&&(m.dead||m.hp<=0))gDeath(m);gfxPrev=cur;
 // kritter
 gCritStep(rdt,th);
 // bossnamnskylt
 gCardCheck();if(GFX.card){GFX.card.t+=rdt;if(GFX.card.t>GFX.card.m)GFX.card=null}}
function gThunder(){try{if(!AC||!SETG.sfx)return;const t=AC.currentTime,len=1.6,b=AC.createBuffer(1,AC.sampleRate*len,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=180;const gn=AC.createGain();gn.gain.value=.35;s.connect(f);f.connect(gn);gn.connect(AC.destination);s.start(t)}catch(e){}}
function gDeath(m){const q=GQ();if(!q)return;const x=m._gx??m.x,y=m._gy??m.y,col=m.tint||(MT[m.t]&&MT[m.t].col)||'#a08070',big=m.boss||m.wb||m.raidb||m.rare,R=Math.random;
 const n=big?28:q>=2?14:8;for(let i=0;i<n;i++){const a=R()*6.28,sp=40+R()*(big?220:120);gP({x:x+(R()-.5)*m.r,y:y-m.r*(R()*1.4),vx:Math.cos(a)*sp*.6,vy:-40-R()*90,g:-30,t:.8+R()*.5,c:i%3?col:'#ffffff',s:2+R()*2.5,k:'sq'})}
 if(big){fxAdd({k:'boom',x,y,r:110,t:.6,m:.6});addShake(8,x,y);for(let i=0;i<10;i++)gP({x,y:y-30,vx:(R()-.5)*260,vy:-R()*200,g:200,t:1,c:'#ffcf6a',s:3,glow:1})}
 gDec({k:'corpse',x,y:y+2,r:Math.max(10,m.r),c:col,t:big?18:10,m:big?18:10})}
function gAttackFx(){const w=(LKF&&LKF.w)||CL[hero.cls].w,a=P.face,hx=P.x+Math.cos(a)*42,hy=P.y-14+Math.sin(a)*22,R=Math.random,el=GFX.abEl||weaponEl();
 if(w==='Yxa'||w==='Klubba'){if(R()<.5)gDec({k:'crack',x:hx,y:hy+12,a:R()*6,r:18+R()*10,t:2.5,m:2.5});for(let i=0;i<5;i++)fxAdd({k:'dust',x:hx+(R()-.5)*30,y:hy+12,t:.5,m:.5})}
 else if(w==='Dolk'||w==='Glaiv'){for(const s of [-1,1])gP({x:hx,y:hy-6,t:.18,m:.18,k:'slash',r:a+s*.8,s:16,c:'#f4f8ff'})}
 else if(w==='Båge'){gP({x:P.x+Math.cos(a)*14,y:P.y-30,t:.3,m:.3,k:'ring',s:12,c:'#fff3c0'});gP({x:P.x+Math.cos(a)*14,y:P.y-30,t:.3,c:'#fff3c0',s:3,glow:1})}
 else if(w==='Stav'){const E=ELC[el]||ELC.arcane;gP({x:P.x,y:P.y+2,t:.5,m:.5,k:'rune',s:22,c:E[1]});gP({x:P.x+Math.cos(a)*16,y:P.y-36,t:.35,c:E[0],s:4,glow:1})}
 else{for(let i=0;i<3;i++)gP({x:hx,y:hy-10,vx:Math.cos(a)*120+(R()-.5)*60,vy:-40-R()*60,g:300,t:.3,c:'#fff3c0',s:2})}}
function weaponEl(){const w=hero&&hero.eq.vapen;if(!w)return'';return w.en==='eld'?'fire':w.en==='frost'?'frost':w.en==='liv'?'nature':''}
function gCritStep(dt,th){const q=GQ(),R=Math.random;if(!th.crit||!gOut()||(isNight()&&th.crit!=='eldfluga')){poolClear('crit',GFX.crit);return}
 const want=Math.round((q>=2?6:3)*pScale());while(GFX.crit.length>want)poolRel('crit',GFX.crit.pop());while(GFX.crit.length<want){const a=R()*6.28,d=250+R()*300,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.7,tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]!==0)break;
  const c2=poolGet('crit');c2.k=th.crit;c2.x=x;c2.y=y;c2.h=th.crit==='fjaril'?16+R()*14:th.crit==='eldfluga'?20+R()*20:0;c2.vx=0;c2.vy=0;c2.ph=R()*6;c2.t=0;c2.flee=0;c2.c=['#ffd34d','#7fd0ff','#ff8ab0','#ffffff'][R()*4|0];GFX.crit.push(c2)}
 for(const c of GFX.crit){c.t+=dt;const d=Math.hypot(P.x-c.x,P.y-c.y);
  if(!c.flee&&d<120){c.flee=1;const a=Math.atan2(c.y-P.y,c.x-P.x);c.vx=Math.cos(a)*(c.k==='fjaril'?90:200);c.vy=-60}
  if(c.flee){c.x+=c.vx*dt;c.y+=c.vy*dt*.4;c.h+=(c.k==='fjaril'?40:120)*dt}
  else{c.x+=Math.sin(c.t*.8+c.ph)*(c.k==='fjaril'?30:c.k==='eldfluga'?14:0)*dt;c.y+=Math.cos(c.t*.6+c.ph)*(c.k==='fjaril'?18:8)*dt;if(c.k==='duva'||c.k==='fagel')c.h=c.h>0?Math.max(0,c.h-30*dt):0}}
 poolSweep('crit',GFX.crit,c=>c.h<300&&Math.hypot(P.x-c.x,P.y-c.y)<900)}
function gCardCheck(){if(GFX.card||(typeof CIN!=='undefined'&&CIN))return;const sub={drake:'Världsrotens gnagare'};
 const show=(key,n,s,c)=>{if(GFX.seen.has(key))return;GFX.seen.add(key);GFX.card={n,s,c,t:0,m:3.4};snd&&snd('elite')};
 if(Z.z==='drake'&&typeof DM!=='undefined'&&DM.ph>0&&!DM.dead)return show('nid','NIDHÖGG',sub.drake,'#ff6a2a');
 if(typeof RAM!=='undefined')for(const k in RAM){const m=RAM[k];if(m&&!m.dead&&RB[m.ri])return show('rb'+m.ri,RB[m.ri].n.toUpperCase(),'Ärkedemonens väktare',RTC[m.ri])}
 for(const m of mobs)if((m.boss||m.wb)&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<650){const n=m.name||m.nm||(MT[m.t]&&MT[m.t].n)||'Boss';return show('m'+(m.cid||n),n.toUpperCase(),m.wb?'Världsboss':'Boss','#ff8a1e')}}
function gCardDraw(){const c=GFX.card;if(!c)return;const t=c.t,a=Math.min(1,t*3,(c.m-t)*2.5),bar=H*.1*Math.min(1,t*4,(c.m-t)*4);
 g.save();g.fillStyle='#000';g.globalAlpha=.85;g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);g.globalAlpha=a;g.textAlign='center';
 const fs=Math.round(Math.min(W*.085,58)),y=H*.42,sl=Math.min(1,t*1.6);g.font='900 '+fs+'px Cinzel,serif';g.lineWidth=8;g.strokeStyle='#000';g.shadowColor=c.c;g.shadowBlur=24;g.strokeText(c.n,W/2,y);g.fillStyle='#fff2d8';g.fillText(c.n,W/2,y);g.shadowBlur=0;
 g.strokeStyle=c.c;g.lineWidth=2;const lw=W*.22*sl;g.beginPath();g.moveTo(W/2-lw,y+fs*.32);g.lineTo(W/2+lw,y+fs*.32);g.stroke();
 g.font='700 '+Math.round(fs*.36)+'px Cinzel,serif';g.lineWidth=4;g.strokeStyle='#000';g.strokeText('— '+c.s+' —',W/2,y+fs*.75);g.fillStyle=c.c;g.fillText('— '+c.s+' —',W/2,y+fs*.75);g.restore()}

/* ---------- parallax bakom kartan, stjärnor ---------- */
function gParallax(){const q=GQ();if(q<2||!Z||Z.pal.sky||GM.on)return;const th=gTheme(),tm=performance.now()/1000,key=Z.z+(th.dung?'d':'o');
 let L=GFX.px[key];if(!L){L=GFX.px[key]=[];let r=ghash(Z.z.length*31,7)%9999+1;const RR=()=>(r=(r*16807)%2147483647)/2147483647;
  for(const [k,h,col] of th.dung?[[0,.5,'#14101a'],[1,.35,'#1c1622']]:[[0,.42,'#1a2030'],[1,.3,'#22283a']]){const c=document.createElement('canvas');c.width=1024;c.height=300;const x=c.getContext('2d');x.fillStyle=col;x.beginPath();x.moveTo(0,300);let y=300-h*300*RR();for(let i=0;i<=32;i++){y=Math.max(20,Math.min(290,y+(RR()-.5)*90*(th.dung?1.6:1)));x.lineTo(i*32,th.dung&&i%2?y-40:y)}x.lineTo(1024,300);x.closePath();x.fill();L.push(c)}}
 const sky=g.createLinearGradient(0,0,0,H);if(th.dung){sky.addColorStop(0,'#07060a');sky.addColorStop(1,'#120c10')}else if(isNight()){sky.addColorStop(0,'#050814');sky.addColorStop(1,'#141a2a')}else{sky.addColorStop(0,'#1a2638');sky.addColorStop(1,'#2a2a30')}
 g.fillStyle=sky;g.fillRect(0,0,W,H);
 if(!th.dung&&isNight()){g.fillStyle='#fff';for(let i=0;i<60;i++){const x=((i*263-camX*.05)%W+W)%W,y=((i*149-camY*.05)%(H*.7)+H*.7)%(H*.7);g.globalAlpha=.3+.5*Math.abs(Math.sin(tm*1.3+i));g.fillRect(x,y,1.6,1.6)}g.globalAlpha=1}
 L.forEach((c,i)=>{const f=i?.25:.12,ox=((-camX*f)%1024+1024)%1024,y=H*.35-camY*f*.3;for(let x=ox-1024;x<W;x+=1024)g.drawImage(c,x,y,1024,300)})}

/* ---------- krokar ---------- */
{const _d=draw;draw=function(now){const q=GQ();try{g.imageSmoothingEnabled=true;g.imageSmoothingQuality=q>=2?'high':'medium';g.lineJoin='round'}catch(e){}
 if(q>=2&&hero&&Z&&!Z.pal.sky){const of=g.fillRect;g.fillRect=function(x,y,w,h){g.fillRect=of;of.call(g,x,y,w,h);try{gParallax()}catch(e){}};try{_d(now)}finally{g.fillRect=of}}else _d(now);
 // skärpedjup i fotoläget
 if(document.body.classList.contains('photo')){try{const cw=cv.width,ch=cv.height;g.save();g.setTransform(1,0,0,1,0,0);for(const [y0,hh,b] of [[0,.12,5],[.12,.1,2.5],[.78,.1,2.5],[.88,.12,5]]){g.filter='blur('+b+'px)';g.drawImage(cv,0,ch*y0,cw,ch*hh,0,ch*y0,cw,ch*hh)}g.filter='none';g.restore()}catch(e){}}}}
{const _f=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_f(x0,x1,y0,y1,tm);try{gfxFloor(x0,x1,y0,y1,tm)}catch(e){}}}
{const _w=v5World;v5World=function(tm){_w(tm);try{gfxWorld(tm)}catch(e){}}}
{const _l=v5Light;v5Light=function(){_l();try{gfxLight()}catch(e){}}}
{const _w=drawWeather;drawWeather=function(){_w.apply(this,arguments);try{gCardDraw()}catch(e){}}}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);try{gfxUpdate(dt||0)}catch(e){}}}
{const _dd=drawDecor;const SW=/trad|gran|barr|pil|korall|julgran/;drawDecor=function(d,tm){const k=GFX.gust*.22+Math.sin(tm*1.7+d.ph)*.02*GFX.gust;if(GQ()&&gOut()&&Math.abs(k)>.004&&SW.test(d.k)){g.save();g.translate(d.x,d.y);g.transform(1,0,-k,1,0,0);g.translate(-d.x,-d.y);try{_dd(d,tm)}finally{g.restore()}}else _dd(d,tm)}}
{const _ua=useAb;useAb=function(i,tg){try{const ab=abList()[i];if(ab){GFX.abEl=ab.el||(ICON[ab.n]||[])[0]||'';GFX.abElT=.8}}catch(e){}return _ua.apply(this,arguments)}}
{const _hm=hitMob;hitMob=function(m,d,o){const n0=txt.length,r=_hm.apply(this,arguments);try{const q=GQ();if(m&&q&&!(o&&o.dot)){const el=(o&&(o.el||o.e))||GFX.abEl||weaponEl();
 for(let i=n0;i<txt.length;i++){const t=txt[i];if(!/^\d+!?$/.test(t.s))continue;const cr=t.s.endsWith('!');if(el&&ELC[el]&&!cr)t.c=ELC[el][0];t.x+=(Math.random()-.5)*14;if(cr&&+t.s.slice(0,-1)>S.dmg*3){addShake(6,m.x,m.y)} /* ingen hitstop vid stor krit (Robin 2026-12-15) */}
 if(el&&ELC[el])gElFx(m.x,m.y-(m.r||14),el,q>=2?7:4);else if(Math.random()<.3){gElFx(m.x,m.y-(m.r||14),'phys',3);if(Math.random()<.4)gDec({k:'blood',x:m.x+(Math.random()-.5)*20,y:m.y+3,r:5+Math.random()*7,t:8,m:8,c:/Skelett|Spöke|Ande/.test((MT[m.t]||{}).n||'')?'rgba(200,200,180,.35)':'rgba(90,8,12,.55)'})}}}catch(e){}return r}}
{const _h=hurtP;hurtP=function(d,pvp,src){const hp0=P.hp,r=_h.apply(this,arguments);try{const lost=hp0-P.hp;if(lost>0){GFX.hurtT=.25;if(S&&lost>S.mhp*.12)addShake(Math.min(9,3+lost/S.mhp*18))}}catch(e){}return r}}
// Aktiv läkning markeras i combat-effects.js och delas med andra spelare.
if(typeof drFire==='function'){const _df=drFire;drFire=function(e){_df(e);try{if(Math.hypot(P.x-e.x,P.y-e.y)<500){const k={ring:4,ice:3,cone:6,penta:4,adds:2}[e.k];if(k)addShake(k,e.x,e.y)}}catch(er){}}}
// figurer: lutning i fart, andning, träffreaktion, galopp, uttryck, glimtar, legendariska vapen, setrunor
function gfxExpr(ref){if(ref===P){if(GFX.lvlT>0)return'glad';if(P.dead<=0&&performance.now()-Math.max(P.lastAct||-1e9,P.swingT||-1e9)<2500)return'arg';return(LKF&&(LKF.em==='skratta'||LKF.em==='jubla'||LKF.em==='dans'))?'glad':''}
 if(ref&&ref.lk){if(ref.lk.em==='skratta'||ref.lk.em==='jubla'||ref.lk.em==='dans')return'glad';if(ref.swing>-1.5)return'arg'}return''}
function gRunes(x,y,set,tm){const so=SETC[set];if(!so)return;const c=so.t||so.a;g.save();g.translate(x,y+2);g.scale(1,.42);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.15*Math.sin(tm*3);g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.arc(0,0,30,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,22,0,7);g.stroke();
 g.fillStyle=c;for(let i=0;i<6;i++){const a=i/6*6.28+tm*.8;g.save();g.translate(Math.cos(a)*26,Math.sin(a)*26);g.rotate(a);g.fillRect(-2,-4,4,8);g.fillRect(-4,-1,8,2);g.restore()}g.restore()}
{const _dh=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const q=GQ();
 if(!ref||!q||dead||(lk&&(lk._ghost||lk.fo))){GFX_EX='';return _dh.apply(this,arguments)}
 if(ref._gt!==tm){const dx=x-(ref._gx??x),dy=y-(ref._gy??y),dtm=Math.max(.001,tm-(ref._gt??tm));ref._gv=Math.min(600,Math.hypot(dx,dy)/dtm)||0;ref._gdx=dx;ref._gx=x;ref._gy=y;ref._gt=tm}
 const mov=(ref._gv||0)>30,mtd=!!(lk&&lk.mo);GFX_EX=gfxExpr(ref);
 if(lk&&lk.set&&q>=1&&ref!==P&&peers.get(ref.id)!==ref)gRunes(x,y,lk.set,tm);
 g.save();const lean=mov&&!mtd&&!lk?.sw?Math.max(-.03,Math.min(.03,(ref._gdx||0)*.008)):0;let sx=1,sy=1,by=0;
 if(!mov&&!mtd&&!lk?.sw&&!(sw>0))sy=1+Math.sin(tm*2.4+(x%7))*.018;if(sw>0&&!mtd){const k=Math.min(1,sw/.27);sx=1+.06*k;sy=1-.05*k}if(mtd&&mov&&!(MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly))by=-Math.abs(Math.sin(tm*11))*3;
 const jit=ref===P&&GFX.hurtT>0?(Math.random()-.5)*4*GFX.hurtT/.25:0;g.translate(x+jit,y+by);g.rotate(lean);g.scale(sx,sy);g.translate(-x,-y);
 try{_dh.apply(this,arguments)}finally{g.restore();GFX_EX=''}
 if(!lk||!q)return;const side=Math.cos(f)>=0?1:-1,R=Math.random;
 if((lk.gl|0)&1){const vt=lk.gv?+lk.gv[0]||0:2.5,c=lk.wf&&FXC&&FXC[lk.wf]?FXC[lk.wf][0]:lk.gv?VG_C[vt]||'#ff9a2e':'#ff9a2e';if(vt>1&&R()<.05*vt*q)gP({x:x+side*12+(R()-.5)*10,y:y-30-R()*20,vy:-30,t:.7,c,s:1.6+vt*.3,glow:1});if(vt)gLight(x+side*10,y-30,28+vt*6,c,.05+vt*.04)}
 const best=Math.max(lk.ar|0,lk.hr|0,lk.xr|0,lk.hdr|0);if(best>=2&&R()<.02*q*best)gP({x:x+(R()-.5)*20,y:y-12-R()*34,t:.45,m:.45,c:RAR[best].c,k:'star',s:2.2})}}
{const _dm=drawMob;drawMob=function(m,tm){const q=GQ();if(!q)return _dm(m,tm);const boss=m.boss||m.wb||m.raidb;
 if(boss&&m.mhp>0&&m.hp/m.mhp<.3&&!m.dead){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(tm*6);const r=(m.r||40)*4;g.drawImage(spr('#ff2a0a'),m.x-r,m.y-r*.9,r*2,r*1.5);g.restore();if(Math.random()<.25)gP({x:m.x+(Math.random()-.5)*m.r*2,y:m.y-Math.random()*m.r*2,vy:-40,t:1,c:'rgba(40,30,30,.6)',s:6,k:'sq'})}
 if(m.hit>0&&!m.wb){g.save();const k=Math.min(1,m.hit/.12);g.translate(m.x+(Math.random()-.5)*3*k,m.y);g.scale(1+.1*k,1-.08*k);g.translate(-m.x,-m.y);try{_dm(m,tm)}finally{g.restore()}}else _dm(m,tm)}}
if(typeof drawNid==='function'){const _dn=drawNid;drawNid=function(x,y,f,tm,o){_dn(x,y,f,tm,o);try{if(!GQ()||!Z||Z.z!=='drake'||Math.abs(x-DM.x)>2)return;const alt=(o&&o.alt)||0,hy=y-60-alt*150,ph=DM.ph|0,en=DM.en;
 if(ph>=3||en){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(ph>=5||en?.45:.25)+.1*Math.sin(tm*5);g.drawImage(spr(en?'#ff2a0a':'#ff6a1e'),x-200,hy-120,400,240);g.restore();
  const n=ph>=5||en?3:1;for(let i=0;i<n;i++)if(Math.random()<.6)gP({x:x+(Math.random()-.5)*160,y:hy+(Math.random()-.5)*60,vx:(Math.random()-.5)*30,vy:-60-Math.random()*80,t:.9,c:Math.random()<.5?'#ffcf6a':'#ff6a1e',s:3,glow:1});
  if(ph>=3){g.save();g.strokeStyle='rgba(255,170,60,'+(.5+.3*Math.sin(tm*4))+')';g.lineWidth=2.2;g.shadowColor='#ff6a1e';g.shadowBlur=10;for(let i=0;i<4;i++){const cx=x-50+i*32,cy=hy+((i*37)%30)-10;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+8,cy+10);g.lineTo(cx+2,cy+18);g.lineTo(cx+12,cy+28);g.stroke()}g.restore()}}}catch(e){}}}
if(typeof drawWorldMap2==='function'){const _wm=drawWorldMap2;drawWorldMap2=function(x,Wd,Hd){_wm(x,Wd,Hd);try{const tm=performance.now()/1000;x.save();
 x.globalAlpha=.35;const p=x.createPattern(gGrain(),'repeat');x.fillStyle=p;x.fillRect(0,0,Wd,Hd);
 x.globalAlpha=1;for(let i=0;i<6;i++){const cx=((i*233+tm*12)%(Wd+300))-150,cy=(i*157)%Hd,r=80+(i*29)%70,gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(60,35,10,.08)');gr.addColorStop(1,'rgba(60,35,10,0)');x.fillStyle=gr;x.fillRect(cx-r,cy-r,r*2,r*2)}
 const v=x.createRadialGradient(Wd/2,Hd/2,Math.min(Wd,Hd)*.35,Wd/2,Hd/2,Math.max(Wd,Hd)*.72);v.addColorStop(0,'rgba(60,30,10,0)');v.addColorStop(1,'rgba(60,30,10,.65)');x.fillStyle=v;x.fillRect(0,0,Wd,Hd);
 x.strokeStyle='rgba(80,50,20,.25)';x.lineWidth=1;x.beginPath();x.moveTo(Wd/2,0);x.lineTo(Wd/2,Hd);x.moveTo(0,Hd/2);x.lineTo(Wd,Hd/2);x.stroke();x.restore()}catch(e){}}}

/* ---------- färgning av rustning ---------- */
const DYES=[['Ingen',''],['Karmosin','#8a1a22'],['Kunglig blå','#23407a'],['Skogsgrön','#2e5a2a'],['Nattsvart','#1e1a22'],['Snövit','#d8d4cc'],['Guld','#b8902a'],['Purpur','#5a2a7a'],['Turkos','#1f6a6e'],['Rost','#8a4a1e'],['Rosa','#b0507a'],['Silver','#8a94a4']];
{const _lk=look;look=function(){const o=_lk();if(hero&&/^#[0-9a-f]{6}$/i.test(hero.dye||''))o.dy=hero.dye;return o}}
{const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&/^#[0-9a-f]{6}$/i.test(l.dy||''))o.dy=l.dy;return o}}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&/^#[0-9a-f]{6}$/i.test(h.dye||''))n.dye=h.dye;return n}}
PANELS.dye=T2=>{T2.textContent='Färgning';pnlB.append(Pp('Färga din rustning i valfri färg. Gratis, och du kan byta när du vill. Alla andra spelare ser färgen. Set-rustningar behåller sina egna färger.'));
 pnlB.append(el('div',{className:'row',style:'flex-wrap:wrap;gap:8px'},...DYES.map(([n,c])=>{const b=Bt(n,()=>{hero.dye=c;LK=look();try{LKF=lkFull()}catch(e){}dirty=1;save();msg(c?'Rustningen färgades '+n.toLowerCase():'Färgningen togs bort');renderPnl()},(hero.dye||'')===c?'gold':'');if(c){b.style.borderLeft='14px solid '+c}return b})))};
{const _mn=PANELS.meny;PANELS.meny=T2=>{_mn(T2);try{const v=[...pnlB.querySelectorAll('.mg')].find(x=>x.textContent==='Hjälten'),grid=v&&v.nextElementSibling;if(grid)grid.append(el('button',{type:'button',className:'mt',on:()=>{openPnl('dye')}},el('i',{textContent:'🎨'}),el('span',{textContent:'Färgning'})))}catch(e){}}}

/* ---------- gränssnitt: ramar, ikoner, övergångar ---------- */
{const st=document.createElement('style');st.textContent=`
#pnl:not([hidden]){animation:gPnlIn .2s cubic-bezier(.2,.9,.3,1.2)}
@keyframes gPnlIn{from{opacity:0;scale:.97;translate:0 12px}to{opacity:1;scale:1;translate:0 0}}
#pnl{box-shadow:0 20px 60px #000,inset 0 0 0 1px #c9a26a66,inset 0 0 0 4px #00000066,inset 0 0 0 5px #8a6a3a55}
.ab::before{content:"";position:absolute;inset:-2px;border-radius:50%;pointer-events:none;z-index:2;background:conic-gradient(from calc(var(--cd)*360deg),rgba(255,226,150,.95) 0 7deg,transparent 7deg);-webkit-mask:radial-gradient(circle,transparent 62%,#000 64%);mask:radial-gradient(circle,transparent 62%,#000 64%);opacity:1;transition:opacity .2s}
.ab[style*="--cd: 0;"]::before,.ab[style*="--cd:0;"]::before{opacity:0}
.ab.ready{animation:gReady .5s ease-out}@keyframes gReady{0%{box-shadow:0 0 0 2px #000,0 0 0 0 #ffe08a}50%{box-shadow:0 0 0 2px #000,0 0 26px 8px #ffe08a}100%{box-shadow:0 0 0 2px #000,0 0 0 0 #ffe08a00}}
.mb,.mt,.btn{transition:transform .08s,filter .15s}.mb:active,.mt:active,.btn:active{transform:scale(.94);filter:brightness(1.25)}
.mt{box-shadow:inset 0 1px #ffffff1a,inset 0 0 0 1px #c9a26a33}`;document.head.append(st)}

/* släng saker, 2 min återupplivning i raider, botar följer dina värden */
let binSel=null;
function binBtn(it,worn){const ask=binSel===it.id;return Bt(ask?'Säker? Tryck igen':'🗑 Släng',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!ask){binSel=it.id;renderPnl();return}binSel=null;if(worn)hero.eq[it.s]=null;else hero.bag=hero.bag.filter(x=>x.id!==it.id);sel=null;recalc();LK=look();try{LKF=lkFull()}catch(e){}dirty=1;msg(it.n+' slängdes');renderPnl()},ask?'red':'')}
const RAIDZ=['raid','raid2','drake'];
{const _dieR=die;die=function(pvp){_dieR(pvp);if(Z&&RAIDZ.includes(Z.z)){P.dead=120;msg('Du har fallit i raiden · du återuppstår om 2 minuter')}}}
{const _wR=drawWeather;drawWeather=function(){_wR.apply(this,arguments);try{if(P.dead>0&&hero&&Z&&RAIDZ.includes(Z.z)){const t=Math.ceil(P.dead),t2=(typeof raidFight==='function'&&raidFight())?'Du återuppstår när striden är över':'Du återuppstår om '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');g.save();g.setTransform(1,0,0,1,0,0);const fy=g.canvas.height*.53;g.font='800 '+Math.round(g.canvas.height*.055)+'px Cinzel,serif';g.textAlign='center';g.lineWidth=Math.max(4,g.canvas.height*.008);g.strokeStyle='#000';g.strokeText(t2,g.canvas.width/2,fy);g.fillStyle='#ffd9a0';g.fillText(t2,g.canvas.width/2,fy);g.restore()}}catch(e){}}}
{let bt=0;const _uBS=update;update=function(dt,now){_uBS.apply(this,arguments);bt-=dt||0;if(bt<=0){bt=2;try{if(typeof BOTS!=='undefined'&&BOTS.length)botStats()}catch(e){}}}}

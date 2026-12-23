/* Mörkervalv · 5-grafik */
/* =================== drawing =================== */
let camX=0,camY=0;
/* HUD-ytor (skärmpixlar) som etiketter i världen inte ska ritas under; fylls av fitHud() i 12-hudfit.js */
let HUDR=[],bmDeadT=0;const LBL=[];
function underHud(wx,wy){const n=HUDR.length;if(!n)return false;const sx=(wx-camX)*ZOOM,sy=(wy-camY)*ZOOM;for(let i=0;i<n;i++){const r=HUDR[i];if(sx>r.left-50&&sx<r.right+50&&sy>r.top-6&&sy<r.bottom+16)return true}return false}
/* Förgenererade markmaterial: högst 48 olika plattor, en bildritning per ruta. */
const cityWalls={w:['#a78e75','#9e856d','#ae9378','#9c846e'],top:'#d0b596',face:'#745744'};
const cityRoofs=['#52769c','#496e96','#5079a1','#4b7198'];
const zoneMaterials=new Map();
function zoneFloor(z,p,v,sx,sy,tx,ty){
 const variant=(Math.imul(tx+97,73856093)^Math.imul(ty+67,19349663))&3;
 const key=z+':'+p.f[v]+':'+variant;
 let tile=zoneMaterials.get(key);
 if(!tile){
  tile=document.createElement('canvas');tile.width=tile.height=T;
  const c=tile.getContext('2d');
  let seed=1+variant+v*4;
  const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  c.fillStyle=p.f[v];c.fillRect(0,0,T,T);
  if(z==='stad'){
   for(let row=0;row<3;row++){
    const offset=(row%2)*8,y=row*16;
    for(let x=-offset;x<T;x+=16){
     const shade=c.createLinearGradient(0,y,0,y+15);
     const light=(176+rnd()*33)|0;
     shade.addColorStop(0,'rgb('+light+','+(light-11)+','+(light-23)+')');
     shade.addColorStop(1,'rgb('+(light-26)+','+(light-43)+','+(light-60)+')');
     c.fillStyle='#87725f';c.fillRect(x,y,16,16);
     c.fillStyle=shade;c.beginPath();c.roundRect(x+1,y+1,14,14,2);c.fill();
    }
   }
  }else{
   const marsh=z==='trask';
   for(let i=0;i<5;i++){
    const x=rnd()*T,y=rnd()*T,r=5+rnd()*9;
    const stain=c.createRadialGradient(x,y,0,x,y,r);
    stain.addColorStop(0,marsh?(i%2?'#74864a66':'#48675d88'):(i%2?'#9c79555e':'#56412f8c'));
    stain.addColorStop(1,'transparent');
    c.fillStyle=stain;c.fillRect(x-r,y-r,r*2,r*2);
   }
   for(let i=0;i<5;i++){
    const x=4+rnd()*(T-8),y=8+rnd()*(T-10);
    c.strokeStyle=marsh?(i%2?'#87935b':'#59663c'):(i%2?'#aa8862':'#75694a');
    c.beginPath();c.moveTo(x-3,y-3);c.quadraticCurveTo(x-1,y-2,x,y);
    c.quadraticCurveTo(x+1,y-3,x+3,y-(marsh?8:4));c.stroke();
   }
   if(marsh){
    c.fillStyle='#799d8c57';c.beginPath();c.ellipse(17,30,8,2,0,0,Math.PI*2);c.fill();
   }
  }
  for(let i=0;i<90;i++){
   c.fillStyle=z==='stad'?(i%3?'#fff5da38':'#654d3d28'):(i%3?'#eadfc824':'#090b0a42');
   c.fillRect(rnd()*T,rnd()*T,1+rnd()*2,1+rnd());
  }
  zoneMaterials.set(key,tile);
 }
 g.drawImage(tile,sx,sy);
}
function marshBank(sx,sy,tx,ty){
 const {N,M}=Z;
 if(tx<0||ty<0||tx>=N||ty>=N)return;
 const i=ty*N+tx;
 const edges=[tx>0&&M[i-1]===0,tx<N-1&&M[i+1]===0,ty>0&&M[i-N]===0,ty<N-1&&M[i+N]===0];
 if(!edges.some(Boolean))return;
 g.fillStyle='#82966d55';
 if(edges[0])g.fillRect(sx,sy,4,T);
 if(edges[1])g.fillRect(sx+T-4,sy,4,T);
 if(edges[2])g.fillRect(sx,sy,T,4);
 if(edges[3])g.fillRect(sx,sy+T-4,T,4);
}
function cityRoofDetail(sx,sy,v){
 for(let row=0;row<6;row++){
  const y=sy-30+row*8;
  g.fillStyle='#c0d8ed80';g.fillRect(sx,y+1,T,1);
  g.fillStyle='#29445f99';g.fillRect(sx,y+7,T,1);
  for(let x=row%2?7:14;x<T;x+=14){
   g.fillStyle=(v+row)%2?'#19274080':'#a6b0bd35';g.fillRect(sx+x,y+2,1,5);
  }
 }
}
function floorTile(sx,sy,tx,ty){const v=Z.V[ty*Z.N+tx];let p=Z.pal,z=Z.z;if(Z.TH){z=GTH[Z.TH[ty*Z.N+tx]]||'aska';p=PAL[z]||p}if((Z.z==='stad'||Z.z==='aska'||Z.z==='trask')&&(z==='stad'||z==='aska'||z==='trask')){
  zoneFloor(z,p,v,sx,sy,tx,ty);
  return;
 }g.fillStyle=p.f[v];g.fillRect(sx,sy,T,T);
 if(z==='hus'){g.strokeStyle='#2e1e12';g.lineWidth=1.5;for(let k=0;k<4;k++){g.beginPath();g.moveTo(sx,sy+k*12+1);g.lineTo(sx+T,sy+k*12+1);g.stroke()}g.beginPath();const o=((tx*3+ty)%4)*12;for(let k=0;k<4;k++){const xx=sx+((o+k*29)%T);g.moveTo(xx,sy+k*12+1);g.lineTo(xx,sy+k*12+13)}g.stroke();g.fillStyle='#ffffff08';g.fillRect(sx,sy+2,T,3)}
 else if(z==='stad'){g.strokeStyle='#2a221d';g.lineWidth=2;g.strokeRect(sx+2,sy+2,T/2-3,T/2-3);g.strokeRect(sx+T/2+1,sy+2,T/2-3,T/2-3);g.strokeRect(sx+2+(v&1)*8,sy+T/2+1,T-8,T/2-3);}
 else if(z==='frost'){if(v>=2){g.fillStyle='#c8dcea33';g.fillRect(sx+8+v*3,sy+10,6,3);g.fillRect(sx+28,sy+30-v,4,3)}}
 else if(z==='helv'){if(v===3){g.strokeStyle='#ff5a1e88';g.lineWidth=2;g.beginPath();g.moveTo(sx+6,sy+14);g.lineTo(sx+20,sy+24);g.lineTo(sx+30,sy+20);g.stroke()}}
 else if(z==='trask'){if(v>=2){g.fillStyle='#3a5a2a55';g.beginPath();g.arc(sx+14+v*4,sy+20,5,0,7);g.arc(sx+30,sy+34,4,0,7);g.fill()}}
 else if(z==='oken'){g.strokeStyle='#8a6a4455';g.lineWidth=1.5;g.beginPath();g.moveTo(sx,sy+12+v*4);g.quadraticCurveTo(sx+24,sy+6+v*4,sx+48,sy+12+v*4);g.stroke()}
 else if(z==='sjunken'){if(v===3){g.fillStyle='#ff7a8a55';g.fillRect(sx+12,sy+20,3,8);g.fillRect(sx+16,sy+18,3,10)}if(v===1){g.fillStyle='#5aa6a644';g.fillRect(sx+30,sy+10,8,3)}}
 else if(z==='himmel'){if(v===2){g.fillStyle='#ffffff55';g.beginPath();g.arc(sx+24,sy+24,10,0,7);g.fill()}}
 else if(z==='bg'){if(v>=2){g.strokeStyle='#4a6a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(sx+12,sy+30);g.lineTo(sx+14,sy+22);g.moveTo(sx+16,sy+30);g.lineTo(sx+19,sy+23);g.stroke()}}
 else if(z==='raid'){if((tx+ty)%5===0){g.strokeStyle='#c45cff33';g.lineWidth=1.5;g.beginPath();g.arc(sx+24,sy+24,9,0,7);g.stroke()}}
 else{if(v===3){g.strokeStyle='#17110f';g.lineWidth=1.5;g.beginPath();g.moveTo(sx+8,sy+12);g.lineTo(sx+20,sy+22);g.lineTo(sx+18,sy+34);g.stroke()}
  if(v===2&&(tx+ty)%3===0){g.fillStyle='#4a423a';g.fillRect(sx+30,sy+28,7,2);g.beginPath();g.arc(sx+30,sy+29,2,0,7);g.arc(sx+37,sy+29,2,0,7);g.fill()}}}
function waterTile(sx,sy,tx,ty,tm){const city=Z.z==='stad';g.fillStyle=city?'#387d89':(Z.canal&&Z.canal.has(ty*Z.N+tx))?'#1f4a5a':(Z.pal.wat||'#1f4a5a');g.fillRect(sx,sy,T,T);if(Z.z==='trask')marshBank(sx,sy,tx,ty);/* 5: vågorna är per-ruta-strokes; på Low/Medium en våg, termisk>=2 inga,
   och fasen kvantiseras till 15 Hz så samma ruta inte räknas om varje frame */
 const _wq=typeof GQ==='function'?GQ():2,_wt=typeof thermLvl==='function'?thermLvl():0;
 if(_wt>=2)return;g.strokeStyle=city?'#d8fbf474':Z.z==='trask'?'#9cb9a72c':'#ffffff22';g.lineWidth=1.5;
 const o=Math.sin(Math.floor(tm*15)/15*1.6+tx*.7+ty*1.3)*5;g.beginPath();g.moveTo(sx+6,sy+16+o);g.quadraticCurveTo(sx+18,sy+12+o,sx+30,sy+16+o);
 if(_wq>=2){g.moveTo(sx+18,sy+34-o);g.quadraticCurveTo(sx+30,sy+30-o,sx+42,sy+34-o)}g.stroke()}
function wallTile(sx,sy,tx,ty,tm){const N=Z.N,M=Z.M,i=ty*N+tx,v=Z.V[i],p=Z.TH?(PAL[GTH[Z.TH[i]]]||Z.pal):Z.z==='stad'?cityWalls:Z.pal,house=M[i]===2,bv=ty+1<N?M[i+N]:1,below=bv===1||bv===2,av=ty>0?M[i-N]:1,above=av===1||av===2;
 if(p.sky){g.fillStyle=(tx+ty)%2?'#ece8ff':'#e6e1fb';g.fillRect(sx,sy,T,T);if(v===0){g.fillStyle='#ffffffcc';g.beginPath();g.arc(sx+16+Math.sin(tm*.3+tx)*6,sy+24,12,0,7);g.arc(sx+30+Math.sin(tm*.3+tx)*6,sy+22,10,0,7);g.fill()}if(!below){g.fillStyle='#8a7fb0';g.fillRect(sx,sy+T-6,T,6)}return}
 if(!below){g.fillStyle=house?(Z.z==='stad'?'#eddbbd':'#4a3a2e'):p.face;g.fillRect(sx,sy+T-(house?30:18),T,house?30:18);g.fillStyle='#00000055';g.fillRect(sx,sy+T-4,T,4);
  if(house){if((tx+ty)%3===0){g.fillStyle=isNight()?'#ffe08a':'#ffc86a';g.fillRect(sx+16,sy+T-24,14,12);g.fillStyle='#3a2a1e';g.fillRect(sx+22,sy+T-24,2,12)}else if((tx+ty)%3===1){g.fillStyle='#2a1c14';g.fillRect(sx+4,sy+T-28,T-8,2)}}}
 if(house){const roof=Z.z==='stad'?cityRoofs[v]:['#7a2c22','#74291f','#7e3024','#782b21'][v];g.fillStyle=roof;g.fillRect(sx,sy-30,T,T);if(Z.z==='stad')cityRoofDetail(sx,sy,v);else{g.strokeStyle='#4a1a14';g.lineWidth=1.5;for(let k=0;k<3;k++){g.beginPath();g.moveTo(sx,sy-30+k*16+8);g.lineTo(sx+T,sy-30+k*16+8);g.stroke()}}if(!above){g.fillStyle=Z.z==='stad'?'#d9a441':JUL?'#f3f3f3':'#9a4434';g.fillRect(sx,sy-30,T,JUL&&Z.z!=='stad'?6:3)}return}
 g.fillStyle=p.w[v];g.fillRect(sx,sy-18,T,T);g.fillStyle=p.top;if(!above)g.fillRect(sx,sy-18,T,3);
 g.strokeStyle='#00000040';g.lineWidth=1.5;g.beginPath();g.moveTo(sx,sy+6);g.lineTo(sx+T,sy+6);g.moveTo(sx+(v&1?16:30),sy-18);g.lineTo(sx+(v&1?16:30),sy+6);g.stroke()}
function drawTorch(t,tm){g.save();g.translate(t.x,t.y);const f=Math.sin(tm*20+t.x)*1.5;
 if(t.post){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,9,4,0,0,7);g.fill();g.fillStyle='#3b2a20';g.fillRect(-3,-34,6,36);g.fillStyle='#6b5230';g.fillRect(-9,-38,18,6);g.translate(0,-38)}
 else{g.fillStyle='#4a3628';g.fillRect(-2,-6,4,10);g.translate(0,-6)}
 g.fillStyle=Z.z==='raid'?'#c45cff':Z.z==='frost'||Z.z==='sjunken'?'#7fc8ff':Z.z==='trask'?'#9be07a':'#ff8c2a';g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(0,-20-f*2,6,0);g.fill();g.fillStyle='#ffe08a';g.beginPath();g.moveTo(-3,0);g.quadraticCurveTo(0,-11-f,3,0);g.fill();g.restore()}
function drawShrine(s,tm){const p=Math.sin(tm*2.5)*.5+.5;g.save();g.translate(s.x,s.y);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,4,30,11,0,0,7);g.fill();
 g.fillStyle='#4f4238';g.beginPath();g.moveTo(-26,4);g.lineTo(26,4);g.lineTo(18,-12);g.lineTo(-18,-12);g.closePath();g.fill();g.fillStyle='#5f5045';g.fillRect(-18,-16,36,5);
 const gr=g.createLinearGradient(0,-62,0,-14);gr.addColorStop(0,'#ff6b7d');gr.addColorStop(1,'#7e0a1c');g.fillStyle=gr;
 g.beginPath();g.moveTo(0,-64-p*4);g.lineTo(11,-36);g.lineTo(0,-16);g.lineTo(-11,-36);g.closePath();g.fill();g.restore()}
function drawPortal(p,tm){const c=PCOL[p.to]||'#ffffff';g.save();g.translate(p.x,p.y);
 g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(0,4,30,10,0,0,7);g.fill();
 g.fillStyle='#4a3d35';g.fillRect(-30,-70,8,74);g.fillRect(22,-70,8,74);g.fillRect(-32,-78,64,10);
 const gr=g.createRadialGradient(0,-34,2,0,-34,30);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,c);gr.addColorStop(1,c+'22');g.fillStyle=gr;g.beginPath();g.ellipse(0,-34,20,32,0,0,7);g.fill();
 g.strokeStyle='#ffffffaa';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.ellipse(0,-34,6+k*6,10+k*9,0,tm*3+k*2,tm*3+k*2+2.4);g.stroke()}g.restore()}
const STC={gmp:'#5ab0ff',ah:'#d9a441',bank:'#e8c46a',smith:'#8d949c',alch:'#5fbf7a',vendor:'#c97a3a',pvpv:'#b3122a',barber:'#c45c9a',kock:'#e8e1cf',juvel:'#3a7aff',fortr:'#a45cff',story:'#e7a6ff',board:'#8a6a44',qm:'#4a8a3a',dmaster:'#5a4a3a',wp:'#5ab0ff',tomte:'#d02a2a',qg:'#f2d04a',raidd:'#c45cff'};
function drawStation(s,tm){const col=STC[s.k]||'#d9a441';g.save();g.translate(s.x,s.y);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,2,12,5,0,0,7);g.fill();
 if(s.k==='board'){g.fillStyle='#4a3628';g.fillRect(-3,-40,6,42);g.fillStyle='#8a6a44';g.fillRect(-20,-52,40,28);g.fillStyle='#f3ead8';g.fillRect(-15,-48,12,10);g.fillRect(2,-46,12,14);g.restore();return}
 if(s.k==='wp'){g.fillStyle='#5a5a66';g.beginPath();g.moveTo(-10,2);g.lineTo(10,2);g.lineTo(6,-44);g.lineTo(-6,-44);g.closePath();g.fill();g.fillStyle='#5ab0ff';g.shadowColor='#5ab0ff';g.shadowBlur=12+Math.sin(tm*3)*4;g.fillRect(-2,-36,4,18);g.shadowBlur=0;g.restore();return}
 if(s.k==='smith'){g.fillStyle='#2b2b30';g.fillRect(16,-14,26,10);g.fillRect(22,-6,14,8)}
 if(s.k==='alch'){g.fillStyle='#3a2a20';g.fillRect(-44,-18,22,18);g.fillStyle='#5fbf7a';g.beginPath();g.arc(-33,-22,6,0,7);g.fill()}
 if(s.k==='kock'){g.fillStyle='#2b2220';g.beginPath();g.arc(28,-8,10,0,Math.PI);g.fill();g.fillStyle='#ff8a2e';g.fillRect(22,-2,12,4)}
 g.fillStyle='#2b2220';g.fillRect(-7,-11,5,11);g.fillRect(2,-11,5,11);g.fillStyle=col;g.beginPath();g.roundRect(-11,-34,22,26,6);g.fill();
 g.fillStyle=s.k==='tomte'?'#f0c8a8':'#d9b48f';g.beginPath();g.arc(0,-40,8,0,7);g.fill();
 if(s.k==='tomte'){g.fillStyle='#f3f3f3';g.beginPath();g.moveTo(-7,-37);g.lineTo(7,-37);g.lineTo(0,-24);g.fill();g.fillStyle='#d02a2a';g.beginPath();g.moveTo(-9,-44);g.lineTo(9,-44);g.lineTo(12,-58);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(12,-58,3,0,7);g.fill()}
 else if(s.k==='story'){g.fillStyle='#6a2f8f';g.beginPath();g.moveTo(-10,-42);g.lineTo(10,-42);g.lineTo(-2,-64);g.closePath();g.fill()}
 else{g.fillStyle='#5a3a22';g.beginPath();g.arc(0,-43,8,Math.PI,0);g.fill()}
 const q=s.k==='qg'&&Q.some(x=>x.z===s.zq&&!hero.qd.includes(x.id)&&(hero.qa[x.id]==null||hero.qa[x.id]>=x.c));const story=s.k==='story'&&STORY[hero.story]&&STORY[hero.story].ty!=='done'&&hero.sb>=STORY[hero.story].c;
 g.fillStyle=story?'#e7a6ff':'#ffd34d';g.font='800 18px Cinzel,serif';g.textAlign='center';g.fillText(s.k==='qg'||s.k==='story'?(q||story?'?':'!'):'!',0,-56+Math.sin(tm*3)*2);g.restore()}
/* v222 · Färjan: öppen träbåt uppifrån (efter referensbilden) + brygga */
function drawBoat(b,tm){g.save();g.translate(b.x,b.y);g.rotate(b.hd||0);
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(-58,0,26,10,0,0,7);g.fill();g.beginPath();g.ellipse(-70,0,16,7,0,0,7);g.fill();
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,4,66,32,0,0,7);g.fill();
 g.fillStyle='#5a3d24';g.beginPath();g.moveTo(-62,0);g.quadraticCurveTo(-30,-34,30,-30);g.lineTo(62,0);g.lineTo(30,30);g.quadraticCurveTo(-30,34,-62,0);g.fill();
 g.fillStyle='#7a5a34';g.beginPath();g.moveTo(-58,0);g.quadraticCurveTo(-28,-28,28,-24);g.lineTo(56,0);g.lineTo(28,24);g.quadraticCurveTo(-28,28,-58,0);g.fill();
 g.strokeStyle='#4a3018';g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(-58+k*22,-22+Math.abs(k)*3);g.lineTo(-58+k*22,22-Math.abs(k)*3);g.stroke()}
 g.fillStyle='#8a6a44';g.fillRect(-34,-22,10,44);g.fillRect(-6,-24,10,48);g.fillRect(22,-22,10,44);
 g.strokeStyle='#3a2412';g.lineWidth=3;g.beginPath();g.moveTo(-62,0);g.quadraticCurveTo(-30,-34,30,-30);g.lineTo(62,0);g.lineTo(30,30);g.quadraticCurveTo(-30,34,-62,0);g.closePath();g.stroke();
 g.fillStyle='#3a2a1a';g.fillRect(-56,-1,2,22);g.fillStyle=['#d9a441','#4fd0d0','#ff8ab0'][b.i||0]||'#d9a441';g.beginPath();g.moveTo(-54,-22);g.lineTo(-40,-18+Math.sin(tm*3)*2);g.lineTo(-54,-14);g.closePath();g.fill();
 g.restore()}
function drawDock(d,tm){g.save();g.translate(d.x,d.y);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,4,34,12,0,0,7);g.fill();
 g.fillStyle='#6b4a2a';g.fillRect(-30,-8,60,16);
 g.strokeStyle='#4a3018';g.lineWidth=1.5;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k*12,-8);g.lineTo(k*12,8);g.stroke()}
 g.fillStyle='#3a2a1a';g.fillRect(-2,-34,4,28);
 g.fillStyle='#d9a441';g.beginPath();g.moveTo(2,-34);g.lineTo(16,-30+Math.sin(tm*3+d.x)*2);g.lineTo(2,-26);g.closePath();g.fill();
 g.restore()}
function drawNode(n,tm){if(performance.now()<n.cd)return;g.save();g.translate(n.x,n.y);
 if(n.ore){const vc={jarn:'#b07a5a',silver:'#dfe8f2',mork:'#a45cff'}[n.m];g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,18,6,0,0,7);g.fill();g.fillStyle='#4a4038';g.beginPath();g.moveTo(-18,2);g.lineTo(-12,-16);g.lineTo(2,-22);g.lineTo(16,-12);g.lineTo(18,2);g.closePath();g.fill();
  g.fillStyle=vc;for(const [x,y] of [[-8,-10],[2,-14],[8,-6],[-2,-4]]){g.beginPath();g.arc(x,y,2.6,0,7);g.fill()}}
 else{const fc={lakeort:'#ff6b7b',frostblomma:'#9fe0ff',eldrot:'#ff9a2e'}[n.m];g.strokeStyle='#3f8f4f';g.lineWidth=2;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(k*4,-8,k*6,-14+Math.abs(k)*2+Math.sin(tm*2+k)*1);g.stroke()}g.fillStyle=fc;for(let k=-1;k<=1;k++){g.beginPath();g.arc(k*7,-15+Math.abs(k)*2,3,0,7);g.fill()}}
 g.restore()}
const cityFlowerBoxes=[[34.7,37.8],[38.3,37.8],[12.8,17.4],[20.8,17.4]].map(([x,y],ph)=>({x:x*T,y:y*T,ph}));
function drawCityFlowers(d,tm){
 g.save();g.translate(d.x,d.y);
 g.fillStyle='rgba(62,44,32,.24)';g.beginPath();g.ellipse(3,5,23,5,0,0,7);g.fill();
 const pot=g.createLinearGradient(0,-8,0,8);
 pot.addColorStop(0,'#d58c60');pot.addColorStop(1,'#9b5038');
 g.fillStyle=pot;g.beginPath();g.roundRect(-22,-7,44,13,3);g.fill();
 g.fillStyle='#e7a477';g.fillRect(-23,-8,46,3);
 g.fillStyle='#3c6638';g.beginPath();g.ellipse(0,-9,21,6,0,0,7);g.fill();
 const petals=['#ff92ab','#ffd768','#b7b0f6','#fff0d6'];
 for(let i=0;i<8;i++){
  const x=i*4.8-17,y=-15+(i%3)*1.8,bend=Math.sin(tm*1.6+i+d.ph)*1.2;
  g.strokeStyle=i%2?'#8daa58':'#4d8840';g.lineWidth=1.6;g.beginPath();
  g.moveTo(x,-7);g.quadraticCurveTo(x-3,-11,x+bend,y);g.stroke();
  g.fillStyle=petals[(i+(d.ph|0))&3];g.beginPath();g.ellipse(x+bend,y,3.8,2.7,.1,0,7);g.fill();
  g.fillStyle='#fff0a1';g.fillRect(x+bend-.6,y-.7,1.3,1.3);
 }
 g.restore();
}
function drawDecor(d,tm){if(Z.z==='stad'&&d.k==='blomster'){drawCityFlowers(d,tm);return}if(d.k==='staty'||d.k==='blomster'||d.k==='baner'){drawCityDecor(d,tm);return}g.save();g.translate(d.x,d.y);g.scale(d.s,d.s);const sw=Math.sin(tm*1.2+d.ph)*.04;g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,2,14,5,0,0,7);g.fill();
 const k=d.k;
 if(k==='dodtrad'){g.rotate(sw);g.strokeStyle='#2a201a';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(0,-40);g.moveTo(0,-26);g.lineTo(-14,-40);g.moveTo(0,-32);g.lineTo(12,-46);g.stroke()}
 else if(k==='gran'||k==='barr'||k==='julgran'){g.fillStyle='#3a2a1e';g.fillRect(-3,-10,6,12);g.rotate(sw);const c=k==='gran'?'#2a4a3a':'#2f5a2a';for(let i=0;i<3;i++){g.fillStyle=Z.z==='stad'&&k==='barr'?['#406a3d','#557e47','#6d9252'][i]:c;g.beginPath();g.moveTo(-18+i*4,-8-i*14);g.lineTo(18-i*4,-8-i*14);g.lineTo(0,-30-i*14);g.fill();if(k==='gran'){g.fillStyle='#e8eef5';g.fillRect(-10+i*3,-22-i*14,20-i*6,3)}}
  if(k==='julgran'){const cols=['#ff3b3b','#ffd34d','#3a7aff','#7dff9a'];for(let i=0;i<10;i++){g.fillStyle=cols[i%4];g.globalAlpha=.6+.4*Math.sin(tm*4+i);g.beginPath();g.arc(Math.sin(i*2.4)*(12-i),-12-i*5,2.4,0,7);g.fill()}g.globalAlpha=1;g.fillStyle='#ffd34d';g.beginPath();g.arc(0,-62,4,0,7);g.fill()}}
 else if(k==='sten'){g.fillStyle='#3a1a14';g.beginPath();g.moveTo(-14,2);g.lineTo(-8,-18);g.lineTo(6,-22);g.lineTo(14,2);g.fill();g.fillStyle='#ff5a1e';g.globalAlpha=.4+.3*Math.sin(tm*3+d.ph);g.fillRect(-3,-12,4,10);g.globalAlpha=1}
 else if(k==='pil'){g.fillStyle='#3a2a1e';g.fillRect(-3,-30,6,32);g.rotate(sw*2);g.strokeStyle='#4a6a2a';g.lineWidth=2;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(0,-30);g.quadraticCurveTo(i*8,-34,i*9,-6);g.stroke()}}
 else if(k==='kaktus'){g.fillStyle='#4a7a3a';g.beginPath();g.roundRect(-5,-36,10,38,5);g.roundRect(-16,-26,7,14,3);g.roundRect(9,-30,7,14,3);g.fill()}
 else if(k==='korall'){g.rotate(sw*2);g.strokeStyle='#ff7a8a';g.lineWidth=3;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(i*6,-14,i*10,-22-Math.abs(i)*2);g.stroke()}}
 else if(k==='kristall'){g.fillStyle='#c9b8ff';g.shadowColor='#c9b8ff';g.shadowBlur=10;g.beginPath();g.moveTo(-6,0);g.lineTo(0,-30);g.lineTo(6,0);g.fill();g.beginPath();g.moveTo(4,0);g.lineTo(12,-18);g.lineTo(14,0);g.fill();g.shadowBlur=0}
 else if(k==='palm'){g.strokeStyle='#7a5a34';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(4,-24,8,-40);g.stroke();g.strokeStyle='#3f7a3a';g.lineWidth=3.4;for(let i=0;i<6;i++){const a=-.4-i*.5;g.beginPath();g.moveTo(8,-40);g.quadraticCurveTo(8+Math.cos(a)*18,-40+Math.sin(a)*12-6,8+Math.cos(a)*28,-40+Math.sin(a)*18+8);g.stroke()}g.fillStyle='#8a6a2a';g.beginPath();g.arc(5,-37,3.4,0,7);g.arc(11,-36,3,0,7);g.fill()}
 else if(k==='pyramid'){g.fillStyle='#b98d4a';g.beginPath();g.moveTo(-34,2);g.lineTo(0,-52);g.lineTo(34,2);g.closePath();g.fill();g.fillStyle='#d8b26e';g.beginPath();g.moveTo(0,-52);g.lineTo(34,2);g.lineTo(0,2);g.closePath();g.fill();g.fillStyle='#ffd34d';g.beginPath();g.moveTo(-5,-45);g.lineTo(0,-52);g.lineTo(5,-45);g.closePath();g.fill();g.strokeStyle='rgba(90,60,25,.55)';g.lineWidth=1.4;for(let i=1;i<5;i++){g.beginPath();g.moveTo(-34+i*7,2-i*10);g.lineTo(34-i*7,2-i*10);g.stroke()}g.fillStyle='#3a2812';g.fillRect(-4,-14,8,16)}
 else if(k==='sfinx'){g.fillStyle='#c9a35e';g.beginPath();g.ellipse(0,-10,34,13,0,0,7);g.fill();g.fillRect(18,-16,26,8);g.fillRect(18,-8,26,6);g.beginPath();g.arc(14,-30,11,0,7);g.fill();g.fillStyle='#2d5aa8';g.beginPath();g.moveTo(3,-38);g.lineTo(25,-38);g.lineTo(29,-18);g.lineTo(20,-18);g.lineTo(14,-30);g.lineTo(8,-18);g.lineTo(-1,-18);g.closePath();g.fill();g.fillStyle='#ffd34d';for(let i=0;i<4;i++)g.fillRect(2+i*6,-38,3,20);g.fillStyle='#2a1c0c';g.fillRect(17,-32,3,3);g.fillRect(10,-32,3,3)}
 else if(k==='obelisk'){g.fillStyle='#c9a35e';g.beginPath();g.moveTo(-6,2);g.lineTo(-4,-44);g.lineTo(0,-54);g.lineTo(4,-44);g.lineTo(6,2);g.closePath();g.fill();g.fillStyle='#e8c87e';g.beginPath();g.moveTo(0,-54);g.lineTo(4,-44);g.lineTo(6,2);g.lineTo(0,2);g.closePath();g.fill();g.fillStyle='#ffd34d';g.beginPath();g.moveTo(-4,-44);g.lineTo(0,-54);g.lineTo(4,-44);g.closePath();g.fill();g.fillStyle='#2d5aa8';for(let i=0;i<4;i++)g.fillRect(-2.4,-38+i*9,4.8,4);g.fillStyle='#8a6a34';g.fillRect(-9,0,18,4)}
 else if(k==='pumpa'){g.fillStyle='#ff8a1e';g.beginPath();g.ellipse(0,-8,12,9,0,0,7);g.fill();g.fillStyle='#2a1a0a';g.fillRect(-6,-11,3,3);g.fillRect(3,-11,3,3);g.fillStyle='#ffd34d';g.globalAlpha=.6+.4*Math.sin(tm*5);g.fillRect(-4,-6,8,2);g.globalAlpha=1}
 g.restore()}
function drawChest(c){g.save();g.translate(c.x,c.y);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,16,5,0,0,7);g.fill();g.fillStyle='#6b4226';g.fillRect(-14,-16,28,16);g.fillStyle='#8a5a32';g.beginPath();g.roundRect(-15,-24,30,10,4);g.fill();g.fillStyle='#d9a441';g.fillRect(-2,-18,4,6);g.fillRect(-14,-16,28,2);g.restore()}
function drawFishSpot(f,tm){if(performance.now()<f.cd)return;g.save();g.translate(f.x,f.y);g.strokeStyle='#bfe8ff88';g.lineWidth=1.5;const r=(tm*20)%16;g.beginPath();g.ellipse(0,0,6+r,3+r/2,0,0,7);g.stroke();g.fillStyle='#ff3b3b';g.fillRect(-2,-4+Math.sin(tm*3)*1.5,4,4);g.restore()}
function drawPlot(p,tm){g.save();g.translate(p.x,p.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,2,26,7,0,0,7);g.fill();g.fillStyle='#5a3a22';g.fillRect(-22,-26,4,28);g.fillRect(18,-26,4,28);g.fillStyle='#6b4a2e';g.fillRect(-24,-8,48,10);
 const c=p.seller?['#b3122a','#2d4aa8','#3f8f4f','#d9a441'][hash(p.seller)%4]:'#5a4a3e';for(let i=0;i<6;i++){g.fillStyle=i%2?c:'#f3ead8';g.beginPath();g.moveTo(-26+i*9,-26);g.lineTo(-17+i*9,-26);g.lineTo(-17+i*9,-20);g.lineTo(-26+i*9,-18);g.fill()}
 if(p.seller){g.fillStyle='#d9a441';g.fillRect(-10,-14,6,6);g.fillStyle='#7d97ff';g.fillRect(2,-14,6,6)}g.restore()}
function drawFort(tm){const f=Z.fort;g.save();g.translate(f.x,f.y);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,4,70,20,0,0,7);g.fill();g.fillStyle='#4a2a20';for(const x of [-56,40])g.fillRect(x,-70,16,72);g.fillRect(-56,-30,112,30);g.fillStyle='#3a1a14';for(let i=-56;i<56;i+=14)g.fillRect(i,-38,8,8);
 g.fillStyle='#3b2a20';g.fillRect(-2,-110,4,80);const own=fortD&&fortD.g,col=own?['#b3122a','#2d4aa8','#3f8f4f','#d9a441','#7a3ab0'][hash(fortD.g)%5]:'#8a8a8a';g.fillStyle=col;g.beginPath();g.moveTo(2,-108);g.lineTo(30+Math.sin(tm*4)*3,-100);g.lineTo(2,-90);g.fill();g.restore()}
function drawBgPoint(pt,i,tm){const X=bgOk(bgS)?bgS.p[i]:{o:'',v:0},v=Math.max(0,Math.min(100,+X.v||0)),mine=X.o===bgTeam(),c=v>=100?(mine?'#3a7aff':'#d02a2a'):X.o&&v>0?(mine?'#8fb4ff':'#ff8a8a'):'#d9d2c4';g.save();g.translate(pt.x,pt.y);g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(0,0,3.5*T,3.5*T*.5,0,0,7);g.stroke();
 g.fillStyle=c+'33';g.beginPath();g.ellipse(0,0,3.5*T*Math.abs(v)/100,3.5*T*.5*Math.abs(v)/100,0,0,7);g.fill();g.fillStyle='#3b2a20';g.fillRect(-3,-70,6,72);g.fillStyle=c;g.beginPath();g.moveTo(3,-68);g.lineTo(32+Math.sin(tm*4)*3,-60);g.lineTo(3,-52);g.fill();g.restore()}
function drawCp(k,t,x,y,tm,L,fc,c){if(k==='varg'||k==='bjorn'){drawPetAnimal(k,x,y,tm,fc==null?1:fc,c?c.mv:1,c?c.face:null);return}g.save();if(k==='imp'){g.translate(x,y-18+Math.sin(tm*4)*3);g.scale(.7,.7);g.fillStyle='#c0392b';g.beginPath();g.roundRect(-8,-18,16,16,5);g.fill();g.beginPath();g.arc(0,-24,7,0,7);g.fill();g.fillStyle='#e8d8b0';g.beginPath();g.moveTo(-5,-29);g.lineTo(-9,-37);g.lineTo(-2,-30);g.moveTo(5,-29);g.lineTo(9,-37);g.lineTo(2,-30);g.fill();g.fillStyle='#ff8a2e';g.shadowColor='#ff8a2e';g.shadowBlur=10;g.beginPath();g.arc(L*10,-12,3,0,7);g.fill();g.shadowBlur=0;g.restore();return}
 g.restore();const m={x,y,t,r:MT[t].r*.85,hit:0,ph:x,lunge:0,el:0,db:{}};drawMob(m,tm)}

const ACOL={Brynja:'#8d949c','Läderrustning':'#7a4a2a',Pansar:'#b9bfc6'};
const CAPEC=['#5a3a2a','#2d4aa8','#38bdf8','#b08a1e','#c0531a','#e7a6ff'];
const SETC={n:{a:'#6a4a2e',t:'#c9a26a',h:'#7a5a3a'},g:{a:'#4a0c14',t:'#d9a441',h:'#2a0a0e'},r:{a:'#1c1228',t:null,h:'#120a1a'},l:{a:'#2a1606',t:'#ffb347',h:'#1a0e04'}};
function drawAura(k,tm){const a=AU[k];if(!a)return;g.save();
 if(k==='runor'){g.strokeStyle=a.c;g.lineWidth=2;g.globalAlpha*=.85;g.beginPath();g.ellipse(0,0,27,11,0,0,7);g.stroke();g.fillStyle=a.c;for(let i=0;i<6;i++){const an=tm*1.2+i*1.047;g.fillRect(Math.cos(an)*27-2,Math.sin(an)*11-3,4,6)}}
 else if(k==='flammor'){for(let i=0;i<8;i++){const an=i*.785+tm*.5,x=Math.cos(an)*22,y=Math.sin(an)*9,h=8+Math.sin(tm*12+i*2)*4;g.fillStyle=i%2?'#ff8a2e':'#ffd34d';g.beginPath();g.moveTo(x-4,y);g.quadraticCurveTo(x,y-h*2,x+4,y);g.fill()}}
 else if(k==='skugg'){for(let i=0;i<6;i++){const t=(tm*.6+i/6)%1,an=i*1.05;g.fillStyle='rgba(110,50,170,'+(.5*(1-t))+')';g.beginPath();g.arc(Math.cos(an)*16,Math.sin(an)*6-t*40,6+t*8,0,7);g.fill()}}
 else if(k==='ljus'){const gr=g.createLinearGradient(0,-170,0,0);gr.addColorStop(0,'rgba(255,240,180,0)');gr.addColorStop(1,'rgba(255,240,180,.45)');g.fillStyle=gr;g.fillRect(-16,-170,32,170);g.strokeStyle='#ffe9a0';g.lineWidth=2;g.beginPath();g.ellipse(0,0,22,9,0,0,7);g.stroke()}
 else if(k==='frost'){g.fillStyle='rgba(190,232,255,.25)';g.beginPath();g.ellipse(0,0,30,12,0,0,7);g.fill();g.fillStyle='#ffffff';for(let i=0;i<6;i++){const t=(tm*.4+i/6)%1;g.globalAlpha=1-t;g.fillRect(Math.sin(i*2.1)*20,-60+t*60,2,2)}}
 else{for(let i=0;i<10;i++){const an=tm*2+i*.628,tw=Math.sin(tm*6+i)*.5+.5;g.fillStyle='rgba(242,208,74,'+tw+')';g.fillRect(Math.cos(an)*24-1.5,Math.sin(an)*10-1.5,3,3)}}
 g.restore()}
function drawMount(k,L,wk,tm){const m=MOUNTS[k];if(!m)return;const b=Math.sin(wk*1.5)*3;g.save();g.scale(L,1);
 if(k==='grip'){/* Gripen sidovy (Robin 2026-12-13): orn fram, lejon bak, fjader-vinge */
  const f=Math.sin(tm*7),cream='#f3ead8',tan=m.c,tanD=shadeC(tan,-.28);
  const cap2=(a,b,w,col)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+3.4;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
  const fea=(a,b,w,col,tip)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
   g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(a[0]+dx*.45+nx*w,a[1]+dy*.45+ny*w,b[0],b[1]);g.quadraticCurveTo(a[0]+dx*.45-nx*w,a[1]+dy*.45-ny*w,a[0],a[1]);g.closePath();cbF(col,1.5);
   if(tip){g.beginPath();g.moveTo(a[0]+dx*.74+nx*w*.55,a[1]+dy*.74+ny*w*.55);g.quadraticCurveTo(b[0],b[1],a[0]+dx*.74-nx*w*.55,a[1]+dy*.74-ny*w*.55);g.closePath();g.fillStyle=tip;g.fill()}};
  /* bortre vingen, morkare */
  for(let i=0;i<4;i++)fea([-2-i*3,-26-i*2],[-26-i*3,-38-f*9+i*4],3.4,'#cbb384','#8a6a42');
  /* svans med tofs */
  cap2([-19,-21],[-31,-16+Math.sin(tm*2.4)*2],3.6,tan);fea([-31,-16+Math.sin(tm*2.4)*2],[-35,-25+Math.sin(tm*2.4)*2],3.2,'#5a3d22','#3c2814');
  /* bakben lejon + tass */
  cap2([-12,-14],[-13,-4],7,tan);g.beginPath();g.ellipse(-11,-3,5,3,0,0,7);cbF(tan,1.5);
  /* kropp: lejonbak, ornbrost */
  g.beginPath();g.ellipse(-4,-20,19,10.5,0,0,7);cbF(tan,2);
  g.beginPath();g.ellipse(11,-21,11,10,0,0,7);cbF(cream,2);
  g.strokeStyle='rgba(160,128,78,.8)';g.lineWidth=1.3;for(let r=0;r<3;r++)for(let j=0;j<3;j++){g.beginPath();g.arc(8+j*5,-27+r*5,2.8,.15*Math.PI,.85*Math.PI);g.stroke()}
  /* framben ornklor */
  cap2([12,-14],[13,-7],6,cream);cap2([13,-7],[14,-2],3.6,'#d9a441');
  for(const cs of [-1,0,1]){g.beginPath();g.moveTo(14,-2);g.quadraticCurveTo(18,-3+cs*2.4,20,-.5+cs*3);g.quadraticCurveTo(17,.6+cs*2.4,14,.6);g.closePath();cbF('#3a2c1c',1.1)}
  /* nara vingen: fjadrar i solfjader + tackfjall */
  const sh=[2,-28],el=[-6,-42-f*8],wr=[-15,-40-f*11];
  for(let i=0;i<5;i++){const u=i/4;fea([el[0]+(wr[0]-el[0])*u,el[1]+(wr[1]-el[1])*u],[-27-u*7,-24-f*7+u*5],3.7-u*.5,i%2?'#e8d5ae':cream,'#a67c4a')}
  for(let i=0;i<4;i++){const u=i/3;fea([sh[0]+(el[0]-sh[0])*u,sh[1]+(el[1]-sh[1])*u],[-19-u*4,-17-f*5+u*3],3.4,i%2?cream:'#e8d5ae','#a67c4a')}
  cap2(sh,el,6.4,cream);cap2(el,wr,4.4,cream);
  for(let i=0;i<6;i++){const u=i/5;g.beginPath();g.arc(sh[0]+(wr[0]-sh[0])*u,sh[1]+(wr[1]-sh[1])*u+2.5,3.1-u*.7,0,7);cbF(i%2?'#e8d5ae':cream,1.1)}
  /* filt + sadel */
  g.beginPath();g.moveTo(-8,-29);g.lineTo(8,-29);g.lineTo(7,-18);g.lineTo(-7,-18);g.closePath();cbF('#8a2432',1.6);
  g.strokeStyle='#d9a441';g.lineWidth=1.6;g.beginPath();g.moveTo(-7,-18);g.lineTo(7,-18);g.stroke();
  cbRR(-7,-33,14,5.4,2.4);cbF('#6b3a22',1.6);cbRR(-5.4,-33.8,10.8,3.4,1.8);cbF('#8a5230',1.2);
  g.beginPath();g.arc(6.4,-33.4,2.1,0,7);cbF('#6b3a22',1.3);g.beginPath();g.arc(6.4,-33.4,1,0,7);cbF('#d9a441',.8);
  /* hals + huvud orn */
  cap2([14,-24],[20,-33],8.6,cream);
  for(let j=0;j<3;j++)fea([15+j*2,-26+j],[13+j*2,-19+j],2.5,j%2?'#e2d2ae':cream,'#c9a86a');
  g.beginPath();g.arc(21,-35,6.6,0,7);cbF(cream,2);
  fea([18,-40],[14.5,-47],1.9,cream,'#c9a86a');
  g.beginPath();g.moveTo(24,-39);g.quadraticCurveTo(31,-38,33,-34);g.quadraticCurveTo(31,-30.5,27,-29.5);g.quadraticCurveTo(24,-31,24,-39);g.closePath();cbF('#d9a441',1.7);
  g.beginPath();g.moveTo(33,-34);g.quadraticCurveTo(31,-30.5,28,-29.8);g.quadraticCurveTo(30,-32,33,-34);g.closePath();g.fillStyle='#4a3418';g.fill();
  g.beginPath();g.arc(23.5,-36.5,2,0,7);cbF('#e8a51e',1.1);
  g.fillStyle='#14100a';g.beginPath();g.arc(24.2,-36.5,1.05,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(23.7,-37.1,.42,0,7);g.fill();
  g.strokeStyle='#8a6a42';g.lineWidth=1.9;g.lineCap='round';g.beginPath();g.moveTo(20.5,-39.6);g.lineTo(25.8,-38.2);g.stroke();
  g.restore();return}
 if(k==='manta'){const f=Math.sin(tm*4);g.fillStyle=m.c;g.beginPath();g.moveTo(26,-20);g.quadraticCurveTo(0,-44-f*10,-26,-18);g.quadraticCurveTo(0,-30,-26,-18);g.lineTo(-40,-14);g.lineTo(-26,-22);g.quadraticCurveTo(0,-4+f*10,26,-20);g.fill();g.fillStyle=m.m;g.fillRect(16,-24,3,3);g.fillRect(16,-18,3,3);g.fillStyle='#6b3a22';g.fillRect(-7,-30,14,5);g.restore();return}
 if(k==='snoleopard'){g.fillStyle=m.c;for(const [x,o] of [[-14,b],[-6,-b],[8,b],[15,-b]])g.fillRect(x-2,-12,4,12+o*.6);g.beginPath();g.ellipse(0,-18,20,8,0,0,7);g.fill();g.beginPath();g.arc(20,-24,7,0,7);g.fill();g.beginPath();g.moveTo(16,-29);g.lineTo(17,-36);g.lineTo(20,-30);g.moveTo(21,-30);g.lineTo(24,-36);g.lineTo(25,-28);g.fill();g.fillStyle=m.m;for(let i=-12;i<12;i+=6)g.fillRect(i,-22,3,3);g.strokeStyle=m.c;g.lineWidth=4;g.beginPath();g.moveTo(-18,-18);g.quadraticCurveTo(-34,-24+Math.sin(tm*3)*4,-30,-36);g.stroke();g.fillStyle='#5ab0ff';g.fillRect(23,-26,2,2);g.fillStyle='#6b3a22';g.fillRect(-7,-28,14,5);g.restore();return}
 const body=k==='skelett'?'#cfc8b4':m.c;g.fillStyle=body;const rap=k==='raptor'||k==='askodla';
 if(rap){g.fillRect(-6,-14,5,14+b);g.fillRect(4,-14,5,14-b)}else for(const [x,o] of [[-16,b],[-8,-b],[8,b],[16,-b]])g.fillRect(x-2,-14,4,14+o*.6);
 if(k==='skelett'){g.strokeStyle='#e8e1cf';g.lineWidth=3;g.beginPath();g.ellipse(0,-20,20,8,0,0,7);g.stroke();for(let i=-12;i<=12;i+=6){g.beginPath();g.moveTo(i,-27);g.lineTo(i,-13);g.stroke()}}
 else{g.beginPath();g.ellipse(0,-20,21,9,0,0,7);g.fill()}
 if(rap){if(k==='askodla'){g.fillStyle='#ff8a2e';for(let i=0;i<3;i++){g.beginPath();g.moveTo(-10+i*8,-28);g.quadraticCurveTo(-8+i*8,-38-Math.sin(tm*14+i)*4,-6+i*8,-28);g.fill()}g.fillStyle=m.c}g.beginPath();g.moveTo(14,-24);g.lineTo(24,-38);g.lineTo(36,-36);g.lineTo(36,-30);g.lineTo(22,-30);g.closePath();g.fill();g.fillStyle=m.m;for(let i=-12;i<12;i+=6)g.fillRect(i,-27,3,8);g.strokeStyle=m.c;g.lineWidth=5;g.beginPath();g.moveTo(-18,-20);g.quadraticCurveTo(-32,-22,-40,-16+b);g.stroke();g.fillStyle='#ffd34d';g.fillRect(30,-35,2,2)}
 else{g.fillStyle=k==='skelett'?'#e8e1cf':m.c;g.beginPath();g.moveTo(14,-24);g.lineTo(22,-40);g.lineTo(32,-38);g.lineTo(34,-31);g.lineTo(24,-28);g.closePath();g.fill();
  g.fillStyle=m.m;g.beginPath();g.moveTo(13,-25);g.lineTo(20,-43);g.lineTo(17,-27);g.fill();
  if(k==='varg'){g.fillStyle='#ff5a1e';for(let i=0;i<4;i++){g.beginPath();g.moveTo(-14+i*8,-28);g.quadraticCurveTo(-12+i*8,-38-Math.sin(tm*14+i)*4,-10+i*8,-28);g.fill()}}
  g.fillStyle=k==='hast'?'#111':k==='skelett'?'#4fd0ff':'#ffd34d';g.fillRect(27,-37,2.5,2.5);
  g.strokeStyle=m.m;g.lineWidth=4;g.beginPath();g.moveTo(-20,-22);g.quadraticCurveTo(-30,-18+b,-28,-6);g.stroke();if(k==='krigshast'){g.fillStyle=m.m;g.fillRect(-16,-26,32,6);g.fillStyle='#8d949c';g.beginPath();g.moveTo(20,-40);g.lineTo(32,-38);g.lineTo(30,-32);g.lineTo(22,-34);g.fill()}}
 g.fillStyle='#6b3a22';g.fillRect(-7,-30,14,5);g.restore()}
function drawForm(fo,L,wk,sw,hurt,tm){const b=Math.sin(wk)*3;g.save();g.scale(L,1);
 if(fo===1){g.fillStyle=hurt>0?'#fff':'#6b4a2e';for(const [x,o] of [[-14,b],[-6,-b],[8,b],[16,-b]])g.fillRect(x-3,-14,7,14+o*.5);g.beginPath();g.ellipse(0,-24,24,15,0,0,7);g.fill();g.beginPath();g.arc(22,-30,10,0,7);g.fill();g.beginPath();g.arc(18,-40,4,0,7);g.arc(27,-39,4,0,7);g.fill();g.fillStyle='#3a2414';g.beginPath();g.arc(30,-28,4,0,7);g.fill();g.fillStyle='#111';g.fillRect(24,-33,2.5,2.5);
  if(sw>0){g.strokeStyle='#fff';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(32,-30+i*5);g.lineTo(46,-36+i*5);g.stroke()}}}
 else{g.fillStyle=hurt>0?'#fff':'#2a2030';for(const [x,o] of [[-12,b],[-5,-b],[7,b],[13,-b]])g.fillRect(x-2,-10,4,10+o*.6);g.beginPath();g.ellipse(0,-15,18,7,0,0,7);g.fill();g.beginPath();g.arc(18,-19,6.5,0,7);g.fill();g.beginPath();g.moveTo(14,-23);g.lineTo(15,-30);g.lineTo(18,-24);g.moveTo(19,-24);g.lineTo(22,-30);g.lineTo(23,-22);g.fill();
  g.strokeStyle='#2a2030';g.lineWidth=3;g.beginPath();g.moveTo(-17,-16);g.quadraticCurveTo(-30,-24+Math.sin(tm*4)*4,-26,-34);g.stroke();g.fillStyle='#7dff6a';g.shadowColor='#7dff6a';g.shadowBlur=6;g.fillRect(20,-21,2.5,2);g.shadowBlur=0;
  if(sw>0){g.strokeStyle='#fff';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(26,-20+i*4);g.lineTo(38,-24+i*4);g.stroke()}}}
 g.restore()}
function drawPet(k,x,y,tm,L){g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,2,7,3,0,0,7);g.fill();
 if(k!=='spokkatt')g.translate(0,-30+Math.sin(tm*3+x*.01)*4);g.scale(L,1);const w=Math.sin(tm*14);
 if(k==='drake'){g.fillStyle='#c0392b';g.beginPath();g.ellipse(0,0,8,5,0,0,7);g.fill();g.beginPath();g.arc(8,-4,4,0,7);g.fill();g.fillStyle='#8a1a12';g.beginPath();g.moveTo(-2,-2);g.lineTo(-10,-10-w*5);g.lineTo(4,-3);g.fill();g.strokeStyle='#c0392b';g.lineWidth=2;g.beginPath();g.moveTo(-7,1);g.quadraticCurveTo(-14,3,-15,-3);g.stroke();g.fillStyle='#ffd34d';g.fillRect(9,-6,1.5,1.5);if(Math.sin(tm*1.3)>.92){g.fillStyle='#ff8a2e';g.fillRect(13,-4,4,2)}}
 else if(k==='spokkatt'){g.globalAlpha*=.6+Math.sin(tm*2)*.15;g.fillStyle='#bcd0ff';g.beginPath();g.ellipse(0,-7,9,5,0,0,7);g.fill();g.beginPath();g.arc(8,-11,4.5,0,7);g.fill();g.beginPath();g.moveTo(5,-14);g.lineTo(6,-19);g.lineTo(8,-15);g.moveTo(9,-15);g.lineTo(11,-19);g.lineTo(12,-14);g.fill();g.strokeStyle='#bcd0ff';g.lineWidth=2;g.beginPath();g.moveTo(-8,-8);g.quadraticCurveTo(-16,-14,-12,-20);g.stroke();g.fillRect(-5,-4,2,4);g.fillRect(4,-4,2,4)}
 else if(k==='lykta'){g.fillStyle='#4a3628';g.fillRect(-1,-14,2,4);g.fillStyle='#ffcf5a';g.shadowColor='#ffb347';g.shadowBlur=16;g.beginPath();g.roundRect(-5,-10,10,13,3);g.fill();g.shadowBlur=0;g.strokeStyle='#4a3628';g.lineWidth=1.5;g.strokeRect(-5,-10,10,13)}
 else{g.fillStyle='#2a2a33';g.beginPath();g.ellipse(0,0,6,4,0,0,7);g.fill();g.beginPath();g.arc(6,-2,3,0,7);g.fill();g.fillStyle='#d9a441';g.beginPath();g.moveTo(8,-2);g.lineTo(12,-1);g.lineTo(8,0);g.fill();g.fillStyle='#2a2a33';g.beginPath();g.moveTo(-1,-1);g.lineTo(-6,-2-w*8);g.lineTo(3,-1);g.fill()}
 g.restore()}
function drawShoulders(t,col,pts){for(const [px,py] of pts||[[-11,-30],[11,-30]]){g.save();g.translate(px,py);
 if(t==='Skallaxlar'){g.fillStyle='#e8e1cf';g.beginPath();g.arc(0,0,6,0,7);g.fill();g.fillStyle='#1a1010';g.fillRect(-3,-1,2,2);g.fillRect(1,-1,2,2);g.fillStyle=col;g.fillRect(-6,4,12,2)}
 else if(t==='Kristallaxlar'){g.fillStyle=col;g.shadowColor=col;g.shadowBlur=8;g.beginPath();g.moveTo(-6,3);g.lineTo(-3,-12);g.lineTo(0,-2);g.lineTo(3,-14);g.lineTo(6,3);g.closePath();g.fill();g.shadowBlur=0}
 else if(t==='Pälskrage'){g.fillStyle='#d8cfc0';g.beginPath();g.arc(0,1,6.5,0,7);g.fill();g.fillStyle=col;g.fillRect(-5,4,10,2)}
 else{g.fillStyle=col;g.beginPath();g.ellipse(0,0,7,5,0,Math.PI,0);g.fill();g.fillRect(-7,0,14,3);g.fillStyle='#00000040';g.fillRect(-7,2,14,1.5)}
 g.restore()}}
const WINGC=['#ff3a2a','#ff7a1e','#7dff4a','#c45cff','#ffd34d'];
const WF=[[54,-31],[55,-15],[47,-2],[33,7]],WW=[34,-40];
const WPAL={demon:{core:'#fff6c8',mid:'#ffb02a',edge:'#ff3a10',sp:'#2a1a1a',hi:'#d8dde6',spk:'#e8ecf2'},
 angel:{core:'#ffffff',mid:'#ffe8b0',edge:'#d8a050',sp:'#e8e0d0',hi:'#ffffff',spk:'#f6efe0'},
 drake:{core:'#eaffd0',mid:'#7dff5a',edge:'#1a9a3a',sp:'#16240e',hi:'#9ac08a',spk:'#cfe8c0'},
 skugga:{core:'#f0dcff',mid:'#a46aff',edge:'#3a0a8a',sp:'#140a20',hi:'#8a7aa8',spk:'#c8b8e8'},
 kristall:{core:'#ffffff',mid:'#9fe8ff',edge:'#2a8ad8',sp:'#2a4a68',hi:'#e8faff',spk:'#dff6ff'},
 ben:{core:'#f4fbff',mid:'#bfe8ff',edge:'#4a7aa8',sp:'#cfc3a8',hi:'#f3ead8',spk:'#e8dcc8'}};
const hexA=(c,a)=>{const n=parseInt(c.slice(1,7),16);return'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a.toFixed(3)+')'};
function drawWings(t,tm,boost,mv,ws,K){K=K||{sides:[-1,1],kx:{'-1':-1,'1':1},ox:{'-1':0,'1':0},glow:1};t=Math.max(1,t|0);
 const C=WPAL[ws]||WPAL.demon,ts=Math.min(10,t),s=(.8+ts*.13)*1.15,sp=mv?6:1.8,fl=Math.sin(tm*sp)*(mv?.14:.07),pul=.75+Math.sin(tm*3)*.25,ga=g.globalAlpha,lo=SETG.lowfx,bw=boost?1.35:1,nF=lo?7:9+Math.min(6,ts);
 g.save();g.translate(-1,-31);
 if(K.glow){const gk=(Math.abs(K.kx['-1'])+Math.abs(K.kx['1']))/2;g.save();g.scale(Math.max(.35,gk),1);g.globalCompositeOperation='lighter';g.globalAlpha=ga*.32*pul*bw;const R=56*s;g.drawImage(spr(C.mid),-R*1.25,-R*1.3,R*2.5,R*2.2);g.restore()}
 const SP=[[0,0],[7,-20],[16,-40],[30,-56],[46,-60]];// ryggrad: rot → armbåge → spets
 const spAt=u=>{const f=u*(SP.length-1),i=Math.min(SP.length-2,f|0),k=f-i;return[SP[i][0]+(SP[i+1][0]-SP[i][0])*k,SP[i][1]+(SP[i+1][1]-SP[i][1])*k]};
 for(const sd of K.sides){g.save();g.translate(K.ox[sd]||0,0);g.scale(K.kx[sd]*s,s);g.rotate(-.06-fl);
  // fjädrar av ljus/eld
  g.globalCompositeOperation='lighter';
  for(let j=0;j<2;j++)for(let i=0;i<nF;i++){const u=(i+(j?.5:0))/(nF-1);if(u>1)continue;const b=spAt(Math.min(1,u*.96+.02)),sw=Math.sin(tm*2.2+i*.9+sd)*.07+(mv?Math.sin(tm*sp+i*.5)*.08:0),
    a=1.5-u*.62+sw+fl*.6,len=(28+58*Math.pow(u,.8))*(j?.7:1)*(.82+.36*((i*37+j*11)%10)/10)*(1+Math.sin(tm*6+i*1.7)*.06)*bw,wd=(3.6+4.4*u)*(j?.75:1),ex=Math.cos(a),ey=Math.sin(a),nx=-ey,ny=ex,
    tx=b[0]+ex*len-len*.05,ty=b[1]+ey*len+len*.18,cx=b[0]+ex*len*.55+nx*len*.1,cy=b[1]+ey*len*.55+ny*len*.1;
   const al=(j?.32:.42)*pul*bw;
   if(lo){g.fillStyle=hexA(C.mid,al*.7)}else{const gr=g.createLinearGradient(b[0],b[1],tx,ty);gr.addColorStop(0,hexA(C.core,Math.min(1,al*1.15)));gr.addColorStop(.3,hexA(C.mid,al*.8));gr.addColorStop(.7,hexA(C.edge,al*.4));gr.addColorStop(1,hexA(C.edge,0));g.fillStyle=gr}
   g.beginPath();g.moveTo(b[0]+nx*wd*.5,b[1]+ny*wd*.5);g.quadraticCurveTo(cx+nx*wd,cy+ny*wd,tx,ty);g.quadraticCurveTo(cx-nx*wd*.6,cy-ny*wd*.6,b[0]-nx*wd*.5,b[1]-ny*wd*.5);g.closePath();g.fill();
   if(!lo&&!j){g.strokeStyle=hexA(C.core,.55*pul);g.lineWidth=.9/s;g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo(cx,cy,b[0]+ex*len*.8+nx*len*.06,b[1]+ey*len*.8+ny*len*.06);g.stroke()}}
  g.globalCompositeOperation='source-over';
  // ryggrad med taggar
  g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=5.2/s+2.6;g.beginPath();g.moveTo(SP[0][0],SP[0][1]);for(const q of SP)g.lineTo(q[0],q[1]);g.stroke();
  g.strokeStyle=C.sp;g.lineWidth=2.6;g.stroke();g.strokeStyle=hexA(C.hi,.7);g.lineWidth=.9;g.beginPath();g.moveTo(SP[1][0],SP[1][1]-.8);for(let i=2;i<SP.length;i++)g.lineTo(SP[i][0],SP[i][1]-.8);g.stroke();
  for(let i=1;i<=6;i++){const u=i/7,b=spAt(u),n=spAt(Math.min(1,u+.05)),a=Math.atan2(n[1]-b[1],n[0]-b[0])-1.25,L=4+3*Math.sin(u*3.1)+(ts>=5?2:0);
   g.beginPath();g.moveTo(b[0]-1.2,b[1]);g.lineTo(b[0]+Math.cos(a)*L,b[1]+Math.sin(a)*L);g.lineTo(b[0]+1.4,b[1]+.6);g.closePath();g.fillStyle=C.spk;g.fill();g.strokeStyle=OL;g.lineWidth=.7;g.stroke()}
  {const e=SP[SP.length-1];g.beginPath();g.moveTo(e[0]-2,e[1]-1.5);g.quadraticCurveTo(e[0]+6,e[1]-3,e[0]+10,e[1]+3);g.lineTo(e[0]+1,e[1]+2);g.closePath();g.fillStyle=C.spk;g.fill();g.strokeStyle=OL;g.lineWidth=.8;g.stroke()}
  {const e=SP[2];g.beginPath();g.moveTo(e[0]-1.5,e[1]);g.lineTo(e[0]-3,e[1]-9-(ts>=3?3:0));g.lineTo(e[0]+2,e[1]-1);g.closePath();g.fillStyle=C.spk;g.fill();g.strokeStyle=OL;g.lineWidth=.8;g.stroke()}
  g.restore()}
 // gnistor
 if(!lo){g.globalCompositeOperation='lighter';const n=8+ts*3;for(let i=0;i<n;i++){const sd2=i%2?1:-1;if(!K.sides.includes(sd2))continue;const ph=(tm*.5+i*.37)%1,x=(K.ox[sd2]||0)+K.kx[sd2]*(6+(i*13)%58)*s,y=(-30+(i*11)%60)*s-ph*50;g.globalAlpha=ga*(1-ph)*.9;g.fillStyle=i%3?C.mid:C.core;g.fillRect(x-1,y-1,2,2.4)}}
 g.globalCompositeOperation='source-over';g.globalAlpha=ga;g.restore()}
function wfx(k,pts,tm){const C=FXC[k];if(!C)return;g.save();const ga=g.globalAlpha;for(let i=0;i<pts.length;i++){const px=pts[i][0],py=pts[i][1],t=(tm*1.5+i*.37)%1;
 if(k==='eld'){g.fillStyle=t<.5?C[1]:C[0];g.globalAlpha=ga*(1-t);g.fillRect(px-1.5,py-1.5-t*10,3,3)}
 else if(k==='is'){g.globalAlpha=ga*.4;g.fillStyle='#bfe8ff';g.beginPath();g.arc(px,py,4,0,7);g.fill();g.globalAlpha=ga*(1-t);g.fillStyle='#fff';g.fillRect(px-1,py-1+t*5,2,2)}
 else if(k==='blixt'){if(Math.random()<.35){g.globalAlpha=ga;g.strokeStyle=Math.random()<.5?C[0]:C[1];g.lineWidth=1.5;g.beginPath();g.moveTo(px,py);g.lineTo(px+(Math.random()-.5)*10,py+(Math.random()-.5)*10);g.lineTo(px+(Math.random()-.5)*16,py+(Math.random()-.5)*16);g.stroke()}}
 else{g.globalAlpha=ga*.6*(1-t);g.fillStyle='#8a5acf';g.beginPath();g.arc(px,py-t*8,3+t*5,0,7);g.fill()}}g.restore()}
const _shadeCC=new Map();function shadeC(c,k){if(typeof c!=='string'||c[0]!=='#'||c.length<7)return c;const _ck=c+'|'+k,_cv=_shadeCC.get(_ck);if(_cv)return _cv;const _r=shadeC0(c,k);if(_shadeCC.size>4000)_shadeCC.clear();_shadeCC.set(_ck,_r);return _r}
function shadeC0(c,k){const n=parseInt(c.slice(1,7),16);let r=n>>16,gg=n>>8&255,b=n&255;if(k<0){r*=1+k;gg*=1+k;b*=1+k}else{r+=(255-r)*k;gg+=(255-gg)*k;b+=(255-b)*k}return'#'+((1<<24)|(Math.round(r)<<16)|(Math.round(gg)<<8)|Math.round(b)).toString(16).slice(1)}
const OL='#140c0a';let FIGHI=1,FIGLOD=0;/* v532: FIGHI 0 vid GQ<=1 -> hoppa högdager/skugg-strokes i lemmar. FIGLOD (2026-12-22 steg 4): 1 vid GQ<=1 -> figur-LOD, platt torso utan gradient/figur */
const CHIBI_GRAD=false;
function fs(fill,lw){g.fillStyle=fill;g.fill();g.strokeStyle=OL;g.lineWidth=(lw||1.1)*1.75;g.stroke()}
function limb(x1,y1,a1,l1,a2,l2,w,col,paint=true){const kx=x1+Math.sin(a1)*l1,ky=y1+Math.cos(a1)*l1,fx2=kx+Math.sin(a2)*l2,fy=ky+Math.cos(a2)*l2;if(!paint)return[fx2,fy,kx,ky];g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+2.2;g.beginPath();g.moveTo(x1,y1);g.lineTo(kx,ky);g.lineTo(fx2,fy);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();if(!FIGHI)return[fx2,fy,kx,ky];g.lineWidth=w*.32;g.strokeStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(x1+w*.22,y1);g.lineTo(kx+w*.22,ky);g.lineTo(fx2+w*.22,fy);g.stroke();g.strokeStyle='rgba(0,0,0,.22)';g.beginPath();g.moveTo(x1-w*.25,y1);g.lineTo(kx-w*.25,ky);g.lineTo(fx2-w*.25,fy);g.stroke();return[fx2,fy,kx,ky]}
function limbTo(x,y,target,w,color,paint=true){
 const end=gxInv(g.getTransform(),target.x,target.y);
 const ex=(x+end.x)/2+(end.x-x)*.12,ey=(y+end.y)/2+4;
 return limb(x,y,Math.atan2(ex-x,ey-y),Math.hypot(ex-x,ey-y),
  Math.atan2(end.x-ex,end.y-ey),Math.hypot(end.x-ex,end.y-ey),w,color,paint);
}
/* animationer: plocka örter, bryta malm, fiska */
function gxInv(m,x,y){const det=m.a*m.d-m.b*m.c||1,X=x-m.e,Y=y-m.f;return{x:(m.d*X-m.c*Y)/det,y:(-m.b*X+m.a*Y)/det}}
function gxTool(GX,hx,hy,a,tm,gph,lk,T0){const gt=Array.isArray(lk.gt)?lk.gt:[30,10];let tip=null;
 g.save();g.translate(hx,hy);
 if(GX==='mine'){g.rotate(Math.atan2(Math.cos(a),Math.sin(a)));g.lineCap='round';g.strokeStyle=OL;g.lineWidth=3.6;g.beginPath();g.moveTo(-3,0);g.lineTo(21,0);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=2.2;g.stroke();
  g.beginPath();g.moveTo(17,-1.5);g.quadraticCurveTo(21,-12,13,-17);g.lineTo(23,-9);g.quadraticCurveTo(25,0,23,9);g.lineTo(13,15);g.quadraticCurveTo(21,10,17,1.5);g.closePath();fs('#9aa2ac',1.1);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(20,-6,1.4,10)}
 else if(GX==='fish'||GX==='reel'){const bend=GX==='reel'?.35+Math.sin(tm*16)*.08:0;g.rotate(-1.05+bend*.5);g.lineCap='round';g.strokeStyle=OL;g.lineWidth=3;g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(18,-bend*10,38,bend*14);g.stroke();g.strokeStyle='#a0703a';g.lineWidth=1.7;g.stroke();
  g.fillStyle='#3a2a1a';g.beginPath();g.arc(2,3,2.4,0,7);g.fill();if(g.getTransform){const m=g.getTransform();tip={x:m.a*38+m.c*bend*14+m.e,y:m.b*38+m.d*bend*14+m.f}}}
 else if(GX==='herb'){const ph=(tm*1.1)%1;if(ph>.5){g.strokeStyle='#3f9f3f';g.lineWidth=1.3;g.beginPath();g.moveTo(0,0);g.lineTo(2,-7);g.stroke();g.fillStyle='#ff8ad0';g.beginPath();g.arc(2,-8,2.2,0,7);g.fill()}}
 g.restore();
 if(!T0||!g.setTransform)return;g.save();g.setTransform(T0);const bx=gt[0],by=gt[1];
 if(GX==='fish'||GX==='reel'){const reel=GX==='reel',bob=reel?3+Math.sin(tm*22)*2.5:Math.sin(tm*2.6)*1.6;
  if(tip){const t=gxInv(T0,tip.x,tip.y);g.strokeStyle='rgba(235,235,235,.85)';g.lineWidth=1;g.beginPath();g.moveTo(t.x,t.y);g.quadraticCurveTo((t.x+bx)/2,Math.max(t.y,by)+(reel?0:18),bx,by-4+bob);g.stroke()}
  for(let i=0;i<2;i++){const r=((tm*(reel?1.6:.7)+i*.5)%1);g.strokeStyle='rgba(200,235,255,'+(1-r)*.7+')';g.lineWidth=1.2;g.beginPath();g.ellipse(bx,by+2,5+r*(reel?20:12),2+r*(reel?7:4),0,0,7);g.stroke()}
  if(!(reel&&Math.sin(tm*22)>.6)){g.fillStyle='#e8e8e8';g.beginPath();g.arc(bx,by-3+bob,3.2,0,Math.PI);g.fill();g.fillStyle='#e02a2a';g.beginPath();g.arc(bx,by-3+bob,3.2,Math.PI,7);g.fill();g.strokeStyle=OL;g.lineWidth=.8;g.beginPath();g.arc(bx,by-3+bob,3.2,0,7);g.stroke()}
  if(reel)for(let i=0;i<4;i++){const r=(tm*2.2+i*.25)%1;g.fillStyle='rgba(220,245,255,'+(1-r)+')';g.beginPath();g.arc(bx+Math.cos(i*1.7)*r*12,by-2-Math.sin(r*Math.PI)*10,1.6,0,7);g.fill()}}
 else if(GX==='mine'){if(gph>.72&&gph<.92){const k=(gph-.72)/.2;g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const an=-Math.PI/2+(i-4)*.32+Math.sin(i*7.3)*.15,r=4+k*(16+i%3*6);g.strokeStyle='rgba(255,'+(200+i*5)+',90,'+(1-k)+')';g.lineWidth=1.5;g.beginPath();g.moveTo(bx+Math.cos(an)*r*.6,by-12+Math.sin(an)*r*.6);g.lineTo(bx+Math.cos(an)*r,by-12+Math.sin(an)*r);g.stroke()}
   g.globalCompositeOperation='source-over';g.fillStyle='rgba(120,110,100,'+(1-k)+')';for(let i=0;i<5;i++){const an=-Math.PI/2+(i-2)*.6;g.fillRect(bx+Math.cos(an)*k*22-1.5,by-10+Math.sin(an)*k*14+k*k*18,3,3)}}}
 else if(GX==='herb'){for(let i=0;i<4;i++){const r=(tm*.8+i*.25)%1,sx=Math.sin(tm*2+i*2)*7;g.fillStyle='rgba('+(i%2?'120,220,110':'255,170,220')+','+(1-r)+')';g.beginPath();g.ellipse(bx+sx+(i-1.5)*5,by-6-r*28,2.4,1.3,tm*3+i,0,7);g.fill()}}
 g.restore()}
const poseEase=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const VAULT_EXIT_TIME=2.7,VAULT_ARRIVAL_TIME=1.65;
function drawMapScroll(x,y,width){
 g.save();g.translate(x,y);g.rotate(-.07);
 const left=-width/2,right=width/2;
 g.beginPath();g.moveTo(left,-8);g.quadraticCurveTo(0,-10,right,-8);
 g.lineTo(right,6);g.quadraticCurveTo(0,8,left,6);g.closePath();fs('#eed19a',.85);
 if(width>10){
  g.strokeStyle='#886243';g.lineWidth=.85;g.beginPath();g.moveTo(left+3,4);
  g.lineTo(-3,-2);g.lineTo(1,1);g.lineTo(right-4,-4);g.stroke();
  g.strokeStyle='#a64538';g.beginPath();g.moveTo(2,-4);g.lineTo(6,0);g.moveTo(6,-4);g.lineTo(2,0);g.stroke();
 }
 for(const edge of [left,right]){g.beginPath();g.roundRect(edge-1.6,-9,3.2,17,1.4);fs('#c19463',.7)}
 g.restore();
}
function drawChatGear(wb,wr,lk,c,so,stc,tm,stow=null){
 const lift=stow??1;
 /* Mobilpose (Robin 2026-12-14): vapen+skold stuvade pa ryggen med nya
    figuren — skolden centrerad bakom torson (bara kanten sticker fram
    framifran, hela syns bakifran), svardet diagonalt over ryggen med
    hjaltet over axeln. Forut svavade skolden som en gra klump vid sidan
    och vapnet doldes bakom haret. Kartposen (stow satt) orord. */
 if(stow===null){
  if(lk.sh){
   g.save();g.translate(-1,-23);g.scale(.8,.8);
   drawEquipmentShield(lk,so,stc,c.col,tm,-1,null);
   g.restore();
  }
  g.save();g.translate(-4,-30);g.rotate(-2.35);g.scale(.72,.72);
  if(wb==='Båge')g.rotate(Math.PI/2);
  if(!lk.nw)h2weapon(wb,wr,lk,tm,c,null);
  g.restore();
  if(lk.d2!=null&&wb==='Dolk'&&!lk.nw){g.save();g.translate(4,-30);g.rotate(-.79);g.scale(-.72,.72);h2weapon('Dolk',Math.max(0,lk.d2-1),{...lk,wf:lk.d2f,wv:lk.d2v},tm,c,null);g.restore();}
  return;
 }
 g.save();g.translate(13-24*lift,-9-19*lift);
 g.rotate(.93-3.03*lift);g.scale(.72,.72);
 if(wb==='Båge')g.rotate(Math.PI/2);
 if(!lk.nw)h2weapon(wb,wr,lk,tm,c,null);
 g.restore();
 if(lk.sh){
  g.save();g.translate(-10,-15-10*lift);g.scale(.78,.78);
  drawEquipmentShield(lk,so,stc,c.col,tm,-1,null);
  g.restore();
 }
}
function drawChatPhone(x,y,typing,tm,arm,glove,geo){
 /* Mobilpose armar omgjorda (Robin 2026-12-14 00:15: "armarna var
    inte bra"): bada armarna ritas har som riktiga armar — overarmar
    langs sidorna med armbagar nere vid hoften, underarmar som moter
    mobilen framfor magen, hander som greppar mobilens kanter med
    fingrar over framkanten och tummar pa skarmens nedre horn.
    Forut: tunna streck diagonalt over brostet och mobilen svavande
    bredvid handen. Lift flyttar mobil+hander fran ficklage till
    brosthojd; tap = tummarna skriver. */
 const {nearX,farX,sv,lift,armFar}=geo;
 const e=poseEase(lift);
 const tap=typing?Math.pow(Math.max(0,Math.sin(tm*11)),2):0;
 const tap2=typing?Math.pow(Math.max(0,Math.sin(tm*11+2.4)),2):0;
 const px=3+8*sv,py=-13-8.5*e+(typing?Math.sin(tm*11)*.18:0);
 const tilt=.16*sv;
 const hw=4.7-2.6*sv;const handN=[px+hw,py+4.4],handF=[px-hw-.6,py+4.8];
 const elbN=[nearX+1.2+.6*sv,-15-4.5*e],elbF=[farX-3.6-1.2*sv,-15.4-3.6*e];
 const shoN=[nearX-.4,-29.5],shoF=[farX-.6,-29.5];
 const seg=(a,b,w1,w2,col)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
  g.beginPath();
  g.moveTo(a[0]+nx*w1/2,a[1]+ny*w1/2);g.lineTo(b[0]+nx*w2/2,b[1]+ny*w2/2);
  g.lineTo(b[0]-nx*w2/2,b[1]-ny*w2/2);g.lineTo(a[0]-nx*w1/2,a[1]-ny*w1/2);
  g.closePath();fs(col,1);
  g.beginPath();g.arc(a[0],a[1],w1/2,0,7);g.fillStyle=col;g.fill();
  g.beginPath();g.arc(b[0],b[1],w2/2,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=1.1;g.lineCap='round';
  g.beginPath();g.moveTo(a[0]+nx*w1*.22,a[1]+ny*w1*.22);g.lineTo(b[0]+nx*w2*.22,b[1]+ny*w2*.22);g.stroke();
 };
 const cuff=(a,b,col)=>{
  const t=.82,cx=a[0]+(b[0]-a[0])*t,cy=a[1]+(b[1]-a[1])*t;
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
  g.beginPath();g.moveTo(cx+nx*2.5,cy+ny*2.5);g.lineTo(cx-nx*2.5,cy-ny*2.5);
  g.strokeStyle=col;g.lineWidth=2;g.lineCap='round';g.stroke();
 };
 const armDraw=(sho,elb,hand,col,cuffCol)=>{
  seg(sho,elb,5.1,4.3,col);
  seg(elb,hand,4.4,3.4,col);
  cuff(elb,hand,cuffCol);
 };
 const handDraw=(hand,side,tapV,front)=>{
  g.save();g.translate(hand[0],hand[1]);g.rotate(tilt+side*.25);
  g.beginPath();g.ellipse(side*1.1,.6,2.9,3.4,side*.3,0,7);fs(glove,.9);
  /* fingrar over mobilens framkant */
  g.lineCap='round';
  for(let i=0;i<3;i++){
   g.strokeStyle=OL;g.lineWidth=2.5;
   g.beginPath();g.moveTo(side*2.6,-2.4+i*2.1);g.lineTo(side*.4,-2.8+i*2.1);g.stroke();
   g.strokeStyle=glove;g.lineWidth=1.6;
   g.beginPath();g.moveTo(side*2.6,-2.4+i*2.1);g.lineTo(side*.4,-2.8+i*2.1);g.stroke();
  }
  if(front){/* tumme pa skarmens nedre horn, tappar vid skrivning */
   const ty=-.6+tapV*1.5;
   g.strokeStyle=OL;g.lineWidth=2.7;
   g.beginPath();g.moveTo(side*1.8,2.6);g.quadraticCurveTo(-side*1.2,1.6, -side*2.4,ty);g.stroke();
   g.strokeStyle=glove;g.lineWidth=1.8;
   g.beginPath();g.moveTo(side*1.8,2.6);g.quadraticCurveTo(-side*1.2,1.6,-side*2.4,ty);g.stroke();
  }
  g.restore();
 };
 /* Bada armarna forst, sedan mobilen, handerna overst: i trekvarts-
    profil tackte nara underarmen annars hela skarmen (Robin 00:24). */
 armDraw(shoF,elbF,handF,armFar,shadeC(armFar,-.3));
 handDraw(handF,-1,tap2,false);
 armDraw(shoN,elbN,handN,arm,shadeC(arm,-.3));
 g.save();
 g.translate(px,py);g.rotate(tilt);g.scale(1-.42*sv,1);
 g.shadowColor='#85ddff';g.shadowBlur=6;
 g.fillStyle='#0a1119';g.strokeStyle='#a78451';g.lineWidth=1.1;
 g.beginPath();g.roundRect(-4.3,-7.6,8.6,15.2,1.6);g.fill();g.stroke();
 g.shadowBlur=0;
 g.fillStyle=typing?'#a5e6ff':'#85ddff';g.fillRect(-3.3,-6.4,6.6,11.4);
 g.fillStyle='rgba(10,40,60,.55)';
 g.fillRect(-2.6,-5.2,4.6,1.1);g.fillRect(-2.6,-3.2,3.4,1.1);g.fillRect(-1.4,-1.2,3.4,1.1);
 g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-3.3,-6.4,1.6,11.4);
 g.restore();
 handDraw(handN,1,tap,true);
 handDraw(handF,-1,tap2,true);
}
// Kontakt, stöd, frånskjut och återföring för ett helt löpsteg.
const HERO_RUN_KEYS=[
 [0,.82,.22,-.16],
 [.14,.39,.24,.02],
 [.29,-.29,-.18,.15],
 [.43,-.97,-.78,.6],
 [.57,-.62,-2.16,-.5],
 [.72,.39,-1.69,-.36],
 [.86,1.14,-.48,-.17],
 [1,.82,.22,-.16]
];
function heroRunStep(phase){
 const t=((phase%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/(2*Math.PI);
 let i=1;
 while(i<HERO_RUN_KEYS.length-1&&t>HERO_RUN_KEYS[i][0])i++;
 const from=HERO_RUN_KEYS[i-1],to=HERO_RUN_KEYS[i],u=(t-from[0])/(to[0]-from[0]);
 return [from[1]+(to[1]-from[1])*u,from[2]+(to[2]-from[2])*u,from[3]+(to[3]-from[3])*u];
}
function swimRipples(tm,moving,face){
 g.save();g.translate(0,-14);g.lineWidth=1;
 for(let i=0;i<3;i++){
  const t=(tm*(moving?.92:.52)+i/3)%1;
  const r=15+t*(moving?27:18),trail=moving?t*19:0;
  g.save();g.translate(-Math.cos(face)*trail,-Math.sin(face)*trail*.5);
  g.globalAlpha*=.62*(1-t)*(1-t);
  g.strokeStyle='#c0f5ff';
  g.beginPath();g.ellipse(0,0,r,r*.23,0,.08,Math.PI-.07);g.stroke();
  g.strokeStyle='#78cbdc';
  g.beginPath();g.ellipse(0,0,r,r*.23,0,Math.PI+.18,6.12);g.stroke();
  g.restore();
 }
 g.restore();
}
function drawHero(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const c=CL[cls]||CL.krigare,rc=RC[race]||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1;g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.ins&&!dead){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.6+.25*Math.sin(tm*6);
  g.drawImage(spr('#ff2a2a'),-80,-180,160,200);g.restore();g.scale(2,2);
 }
 if(lk.au&&!dead&&!lk.sw&&lk.au!=='runor')drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo||lk.fo?24:12,4.5,0,0,7);if(!lk.sw&&!lk.reflection)g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 if(ref&&!lk.phone&&!dead){
  const dt=tm-(ref._baseFacingAt??tm);
  if(ref._baseFacing==null||dt<0||dt>1)ref._baseFacing=f;
  else{
   const turn=f-ref._baseFacing;
   ref._baseFacing+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*20);
  }
  ref._baseFacingAt=tm;
  f=ref._baseFacing;
 }
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 // movement state
 let mv=false;if(ref){const now=tm;if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=now}mv=now-(ref._mvt||-9)<.12}
 const resting=lk.rest,mapAge=lk.mapAge,juggle=lk.juggle,bagPose=lk.bagPose;
 const relaxed=resting&&!lk.vault;
 const mapStow=mapAge==null?null:poseEase(mapAge/.24);
 const mapReach=mapStow==null?0:poseEase((mapAge-.27)/.32);
 const mapUnroll=mapStow==null?0:poseEase((mapAge-.55)/.31);
 const phone=lk.phone&&!dead&&!lk.gx&&!lk.rl&&!lk.pb&&!lk.sw&&!(sw>0)&&!(spin>0);
 /* Mobilpose alltid lite pa sidan (Robin 2026-12-14 00:24): trekvarts-
    profil oavsett riktning peers ser, sa telefon+hander alltid syns.
    Forut tvingade wrappern i 11-start.js ren profil (+-0,42) dar
    telefonen gomdes vid hoften; nu normaliseras vinkeln har i
    drawHero sa alla anropare (peer, egen, direkt) far samma pose.
    Sidan valjs efter ursprunglig facing (cos-tecken) sa figuren
    vander sig at det hall den redan tittade. */
 if(phone)f=Math.cos(f)<0?Math.PI-.95:.95;
 const em=phone?'':lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.22);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);if(em==='buga')g.rotate(L*.42);
 const swimming=!!lk.sw&&!lk.mo&&!dead&&!lk.gx&&lk.rl==null&&!em;
 const cc=dead?'':lk.cc;
 const rolling=lk.rl!=null&&!lk.mo&&!dead;
 const tuck=rolling?Math.sin(Math.PI*Math.max(0,Math.min(1,lk.rl))):0;
 let special=0;
 const action=lk.pa||(lk.tau?'tau':'');
 if(ref){
  if(action!==ref._baseAction||tm<(ref._baseActionAt??tm)){
   ref._baseAction=action;ref._baseActionAt=tm;
  }
  const span={gs:.5,kon:.8,hl:1.3,hj:.45,tau:1.1}[action];
  if(span&&!dead&&!lk.mo&&!swimming){
   const progress=Math.max(0,Math.min(1,(tm-ref._baseActionAt)/span));
   special=Math.sin(Math.PI*progress);
  }
 }
 const spell=ref&&!dead&&!phone&&!swimming&&lk.sm?.[0]===cls?SpellMotion.sample(ref,lk.sm,tm):null;
 if(spell)SpellMotion.canvas(g,spell,Math.PI/2-f,14,SETG.lowfx);
 const mounted=!!(lk.mo&&!dead),sit=(em==='sitt'||(lk.gx==='herb'&&!dead))&&!mounted,sk=!!lk.sk&&!mounted&&!dead,run=mv&&!phone&&!rolling&&!swimming&&!spell&&!special&&!lk.pb&&!cc&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,RL=run?.27*Math.min(1,Math.abs(Math.cos(f))*1.4):sk?-.65*Math.min(1,Math.abs(Math.cos(f))*1.4):0;
 let mountFront=null,mountTransform=null;
 if(mounted){
  if(fly)g.translate(0,-30+Math.sin(tm*3)*4);
  if(lk.ml)mountGlow(lk.ml,tm);
  if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);
  else{
   const turn=Math.PI/2-f;
   mountFront=drawMount3(lk.mo,Math.atan2(Math.sin(turn),Math.cos(turn)),wk,tm,mv,ref);
   mountTransform=g.getTransform();
  }
  g.translate(0,lk.mo==='hast'?-8:-20);
 }
 if(rc.sh)g.scale(rc.sh>1?1.03:1.1,rc.sh);
 const depth=Math.sin(f),back=depth<-.55&&!mounted,fa=Math.atan2(depth,Math.abs(Math.cos(f))+.0001);
 const sv=Math.abs(Math.cos(f)),front=depth>.55&&!mounted,fz=mounted?0:Math.abs(depth),ka=.3+.7*(1-fz);
 if(swimming){
  if(!lk.reflection)swimRipples(tm,mv,f);
  g.beginPath();g.rect(-100,-160,200,150);g.clip();
  g.translate(0,8+Math.sin(tm*5)*1.5);
 }
 g.scale(L*(1.02+.14*fz),1);{const bb=(lk.ap||[])[5]|0;if(bb===1)g.scale(.9,1.04);else if(bb===2)g.scale(1.14,.98);if(fem)g.scale(.92,1)}
 const tier=lk.set==='l'?TIER[cls]:null;
 const so=tier?{a:tier.a,t:tier.t,h:tier.h}:lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null;
 const gearFlash=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const dual=lk.d2!=null&&wb==='Dolk'&&cls==='rogue',wr2=dual?Math.max(0,Math.min(5,lk.d2-1)):0; /* dubbla dolkar (Robin 2026-12-14): lk.d2 = andra dolkens rarity+1 */
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const ph=wk,armBeat=Math.cos(ph);
 const yaw360=Math.PI/2-f,stride=run?1:0,width360=1.08*(1.02+.14*fz),headY=-52,hy=5+.9*(headY-3.4);
 const dawnHelm=cls==='paladin'&&lk.hs==='l'&&lk.h==='Hjälm';
 const model=Hero360.model(ap,rc.skin,dawnHelm?{...lk,dawnHelm:true}:lk,yaw360,ph,stride,!!(resting&&!lk.vault)||em==='sova'||em==='skratta'||dead,hurt,att);
 const runNear=run?heroRunStep(ph):null,runFar=run?heroRunStep(ph+Math.PI):null;
 const thigh=7.6,shin=7.7;
 const reach=step=>Math.cos(step[0]*ka)*thigh+Math.cos(step[1]*ka)*shin;
 const support=run?Math.max(0,Math.max(reach(runNear),reach(runFar))-10):0;
 const halfStep=((ph%Math.PI)+Math.PI)%Math.PI/Math.PI;
 const flight=Math.sin(Math.PI*Math.max(0,Math.min(1,(halfStep-.69)/.31)));
 const bob=sit?6:resting?6*resting:run?-support-flight*(2.25+.8*sv):mv?-Math.abs(Math.sin(ph))*1.8:Math.sin(tm*2.2)*.55;
 const lean=run?.045+armBeat*.014:mv?.08:0,lunge=att&&melee?Math.sin(Math.min(1,p*1.6)*Math.PI)*3:0;
 g.translate(lunge,cc==='freeze'?0:bob);
 if(sk)g.translate(0,8);
 if(rolling){
  const roll=tuck;
  g.save();g.strokeStyle='rgba(255,235,203,'+(.24*roll)+')';g.lineWidth=1.4;
  for(let i=0;i<4;i++){g.beginPath();g.moveTo(-9,-12-i*7);g.lineTo(-18-17*roll,-10-i*7);g.stroke()}
  g.restore();
  g.translate(0,-2*roll);g.rotate((.08+.27*sv)*roll);g.scale(1,1-.12*roll);
 }
 if(lk.pb&&!dead){g.translate(0,2);g.scale(1,.93)}
 if(ref?.leap&&!mounted&&!dead)g.scale(1,.94);
 if(spell){g.translate(spell.motion.lean*spell.weight*8,-spell.weight*2);g.rotate(spell.motion.yaw*spell.weight*.13)}
 const M0=g.getTransform();
 const breathe=resting?1:1+Math.sin(tm*2.2)*.015;
 // colours
 // Class-specific plate families; existing equipment and animation state remain unchanged.
 const plateClass=(cls==='paladin'||cls==='warrior')&&lk.a==='Pansar';
 const plateRank=Math.min(2,Math.floor((lk.ar||0)/2));
 const platePalette=plateClass?(cls==='paladin'?[['#aab9c8','#c5a45c'],['#355b92','#e9c16b'],['#eee5cf','#ffce55']]:[['#50545a','#96918a'],['#442c32','#b64b42'],['#24232b','#ff8438']])[plateRank]:null;
 const plateMark=(x,y,s=1)=>{if(!platePalette)return;g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=platePalette[1];g.fillStyle=platePalette[1];g.lineWidth=.85;g.beginPath();if(cls==='paladin'){g.arc(0,0,1.8,0,Math.PI*2);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*2.4,Math.sin(a)*2.4);g.lineTo(Math.cos(a)*3.5,Math.sin(a)*3.5);g.stroke()}}else{g.moveTo(-2.8,-3);g.lineTo(0,1);g.lineTo(2.8,-3);g.lineTo(1.7,2);g.lineTo(0,3.4);g.lineTo(-1.7,2);g.closePath();g.fill()}g.restore()};
 const ac=lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?(platePalette?platePalette[0]:ACOL[lk.a]):'#5e4b3c',acS=shadeC(ac,-.32),acH=shadeC(ac,.22),robe=lk.a==='Klädnad'&&!so;
 const pants=robe?shadeC(ac,-.45):shadeC(ac,-.55),bootc=so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.22),hcol=HC[ap[1]],hs=ap[0],hcolS=shadeC(hcol,-.35),hcolH=shadeC(hcol,.35);
 const glove=lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:skin;
 const gl=lk.gl|0,GW=b=>{if(gl&b&&!SETG.lowfx){g.shadowColor='#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3}};
 const xt=lk.x||(lk.a==='Pansar'?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6')),PD=(x,y)=>{
  if(tier){h2tierPauld(tier,x,y,Math.sign(x),gearFlash,tm);return}
  if(!xt)return;
  g.save();GW(4);h2pauld(xt,platePalette&&lk.x?platePalette[0]:xcol,x,y,sv,gearFlash,tm,lk.xr>=4,lk.x&&typeof lkDesign==='function'?lkDesign(lk,'axlar',xt,lk.xr):null);if(platePalette&&lk.x&&!gearFlash){g.strokeStyle=platePalette[1];g.lineWidth=1;g.beginPath();g.moveTo(x-3,y+1);g.lineTo(x,y-2-plateRank);g.lineTo(x+3,y+1);g.stroke();if(plateRank===2&&cls==='warrior'){g.fillStyle=platePalette[1];g.beginPath();g.moveTo(x-2,y-2);g.lineTo(x,y-7);g.lineTo(x+2,y-2);g.fill()}}g.restore();
 };
 const cyl=(c0,x0,x1)=>{if(!CHIBI_GRAD)return c0;const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,shadeC(c0,-.4));q.addColorStop(.42,c0);q.addColorStop(.7,shadeC(c0,.3));q.addColorStop(1,shadeC(c0,-.18));return q};
 if(RL){g.translate(0,-13);g.rotate(RL);g.translate(0,13)}
 // ---------- wings ----------
 if(lk.wg){const sp=Math.sin(tm*20)*.15;g.fillStyle='#173a1a';g.strokeStyle='#7dff6a';g.lineWidth=1.5;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*3-2,-30);g.quadraticCurveTo(sd*30-4,-62-sp*20,sd*40-4,-28);g.lineTo(sd*27-4,-32);g.lineTo(sd*29-4,-16);g.lineTo(sd*16-4,-26);g.closePath();g.fill();g.stroke()}}
 const backLayer=()=>{if(lk.wt&&!lk.wg&&!dead){g.save();g.setTransform(M0);const cr=Math.cos(RL),sr=Math.sin(RL),ax=-cr+18*sr,ay=-13-sr-18*cr;g.translate(ax-(1-fz)*5,ay);g.scale(.6+.4*fz,1);g.translate(1,31);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws);g.restore()}};
 if(!back)backLayer();
 const capeOverBody=poseEase((-depth-.08)/.54);
 const capeBehindBody=poseEase((1-depth)/.35)*(1-capeOverBody);
 const drawCape=alpha=>{
  if(lk.m==null||alpha<=0)return;
  g.save();g.globalAlpha*=alpha;g.setTransform(M0);
  if(RL){g.translate(0,-13);g.rotate(RL);g.translate(0,13)}
  const wv=Math.sin(tm*(mv?12:2))*(mv?2.5:1);
  const trail=-(mv?12:8)*sv;
  const halfWidth=4.2+3.7*fz;
  const hemX=trail+wv*.35,hemY=-3+wv*.55;
  const color=tier?shadeC(tier.a,tier.k==='robe'||cls==='paladin'?-.05:-.15):
   so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];
  const cloth=g.createLinearGradient(-halfWidth+trail,0,halfWidth,0);
  if(lk.im){
   const hue=(tm*60)%360;
   cloth.addColorStop(0,'hsl('+hue+',80%,60%)');
   cloth.addColorStop(.5,'hsl('+((hue+120)%360)+',80%,72%)');
   cloth.addColorStop(1,'hsl('+((hue+240)%360)+',80%,52%)');
   g.shadowColor='#e7a6ff';g.shadowBlur=14;
  }else{
   GW(64);cloth.addColorStop(0,shadeC(color,-.32));
   cloth.addColorStop(.52,color);cloth.addColorStop(1,shadeC(color,.21));
  }
  g.beginPath();g.moveTo(-halfWidth,-33);g.lineTo(halfWidth,-33);
  g.quadraticCurveTo(halfWidth+trail*.28,-18,hemX+halfWidth+2,hemY);
  g.quadraticCurveTo(hemX,hemY+3,hemX-halfWidth-2,hemY-1);
  g.quadraticCurveTo(-halfWidth+trail*.5,-18,-halfWidth,-33);g.closePath();
  fs(gearFlash||cloth);g.shadowBlur=0;
  g.strokeStyle='rgba(0,0,0,.24)';g.lineWidth=.9;
  for(const fold of [-.5,.4]){
   g.beginPath();g.moveTo(fold*halfWidth,-30);
   g.quadraticCurveTo(fold*(halfWidth+2)+trail*.4,-16,hemX+fold*(halfWidth+1),hemY-.8);g.stroke();
  }
  g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.2;
  g.beginPath();g.moveTo(hemX-halfWidth-2,hemY-1);
  g.quadraticCurveTo(hemX,hemY+3,hemX+halfWidth+2,hemY);g.stroke();
  if(lk.im)for(let k=0;k<3;k++){
   const t=(tm*.8+k/3)%1;
   g.fillStyle='rgba(255,230,255,'+(1-t)+')';g.fillRect(trail-6+k*6,-4-t*24,2,2);
  }
  g.restore();
 };
 drawCape(capeBehindBody);
 /* Inga vapen i mobilposen (Robin 2026-12-14 07:54): skold/vapen
    stuvade pa ryggen syntes som taggar vid sidorna + hjalt/orb over
    axeln. Phone undertrycker ryggstuvningen helt (aven om resting/
    juggle/bag/map skulle vara aktiv samtidigt); de poserna utan
    phone behaller sin stuvning som forut. */
 if(!phone&&(resting||juggle||bagPose||mapStow!=null)&&!back)drawChatGear(wb,wr,lk,c,so,stc,tm,mapStow);
  g.save();g.scale(L/(1.02+.14*fz),1);model.behind(tm);g.restore();
 const tail360=()=>{if(ap[7]){g.save();g.scale(L,1);drawTail(ap[7],hcol,tm,mv,yaw360);g.restore()}};
 if(depth>=0)tail360();
 // ---------- legs ----------
 const hipY=-11;
 const drawFoot=(leg,angle,far=false,old=false)=>{
  const bare=lk.b==null&&!so;
  if(!bare){
   const [x,y,kx,ky]=leg;
   const cuff=[x+(kx-x)*.55,y+(ky-y)*.55];
   GW(32);h2cap(cuff,[x,y],4.6,far?shadeC(bootc,-.25):bootc,gearFlash);
   g.fillStyle=gearFlash||shadeC(bootc,.3);g.save();g.translate(cuff[0],cuff[1]);g.rotate(Math.atan2(y-ky,x-kx)-Math.PI/2);g.fillRect(-2.3,-.75,4.6,1.5);if(platePalette){g.fillStyle=platePalette[1];g.fillRect(-2.3,-.4,4.6,.8);}g.restore();
   if(lk.b!=null&&typeof cbDesignOrn==='function'&&typeof lkDesign==='function')
    cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),cuff[0],cuff[1]+2.5,.5,lk.b>=1?RAR[lk.b].c:'#e2b04d',gearFlash);
  }
  /* Fot rakt fram/bak: förkorta längs tåriktningen och dra tillbaka
     mot hälen, annars försvinner stöveln upp under kjolen bakifrån
     och hälen når aldrig marken. ff=0 i profil/sittande = oförändrat. */
  const ff=old?0:Math.min(1,Math.abs(Math.sin(angle))),backFoot=depth<-.5;
  g.save();g.translate(leg[0],leg[1]);g.rotate(angle);g.translate(-(backFoot?1.2:2)*ff,0);g.scale(old?1-fz*.32:1.18-(backFoot?.38:.5)*ff,old?1:1.18+(backFoot?.22:-.08)*ff);
  drawEquipmentFoot(bare?skin:far?shadeC(bootc,-.25):bootc,skin,bare,gearFlash);
  g.restore();g.shadowBlur=0;
 };
 const handTargets=relaxed?[-12,-20].map((x,i)=>{
  const matrix=g.getTransform(),px=x*resting,py=-22+(17+i)*resting;
  return {x:matrix.a*px+matrix.c*py+matrix.e,y:matrix.b*px+matrix.d*py+matrix.f};
 }):(juggle||bagPose)?.hands.map(([x,y])=>M0.transformPoint({x,y}))||lk.vaultGrip;
 let ll=[0,0],rl=[0,0];g.save();if(RL){g.translate(0,-13);g.rotate(-RL);g.translate(0,13)}
 /* Rollback till v544 (Robin 12:14): ridbenet som nar galoppen satt —
    ett ben, ingen omritning efter mountens framre pass. hipY var -8 i
    v544 (v550 QA hojde till -11 till fots) och fotskalan den gamla. */
 if(mounted)drawFoot(limb(1,-8,.9,7,.2,7,4.2,pants),0,false,true);
 else if(resting){
  for(const [x,a1,l1,a2,l2,col] of [[-2,relaxed?1.42:1.9,8,relaxed?1.52:.35,5,shadeC(pants,-.2)],[2,1.2,9,1.65,11,pants]]){
   const thigh=lk.vaultRise?4.4+(l1-4.4)*resting:l1;
   const shin=lk.vaultRise?4.6+(l2-4.6)*resting:l2;
   drawFoot(limb(x,hipY,a1*resting,thigh,a2*resting,shin,4.7,col),0,x<0);
  }
 }
 else if(sit){drawFoot(limb(-2,hipY,1.5,7,0,7,4.2,shadeC(pants,-.2)),0,true);drawFoot(limb(2,hipY,1.4,7,.1,7,4.2,pants),0)}
 else{
  const legA=o=>mv?Math.sin(ph+o)*.9:0,kneeB=o=>mv?Math.max(0,-Math.sin(ph+o+.9))*1.15:.04;
  const atkS=att&&melee?Math.sin(p*Math.PI)*.35:0;
  for(const [sd,o,col,step] of [[-1,Math.PI,shadeC(pants,-.25),runFar],[1,0,pants,runNear]]){
   const a1=step?step[0]:sk?(sd>0?1.35:.6):legA(o)+(sd>0?atkS:-atkS*.6)+tuck*.8;
   const a2=step?step[1]:sk?(sd>0?1.5:-1.5):a1-kneeB(o)-tuck*1.3;
   /* Fötter upp/ned (Robin 2026-12-13 13:07, frames UPP/NED 1-8):
      UPP 5-7 + NED 4-7 var på rätt spår — fötterna under kroppen,
      staggrade i djupled. Övriga faser spretade utåt eftersom stegets
      framåt-rörelse projicerades i skärm-x även rakt fram/bak
      (ka=.3 + höft ±6.7), lyftförkortningen låg på STÖDbenet
      (sin(ph)) i stället för svingbenet, och tån pekade i sidled.
      Nu: benets x-stride skalas med sidledskomponenten (profil
      oförändrad, fram/bak ~0), höften smalare fram/bak, lyftet
      följer knäböjen (svingbenet tuckas, stödbenet når marken),
      framåt/bakåt i steget blir djupförskjutning i y, och tån
      pekar i färdriktningen (nedåt mot betraktaren, uppåt bort). */
   const lift=step?Math.max(0,Math.min(1,(-step[1]-.3)/1.4))*fz*fz:0;
   const legKa=.08+.92*Math.pow(sv,1.5),hipX=sd*(2.6+fz*2.3);
   let r;
   if(step){
    const l1=thigh*(1-.23*lift),l2=shin*(1-.42*lift);
    const kneeFwd=Math.sin(step[0])*thigh,shinFwd=Math.sin(step[1])*shin;
    const dyF=depth*(depth<0?.045:.1)*fz;
    const kx=hipX+Math.sin(a1*legKa)*l1,ky=hipY+Math.cos(a1*legKa)*l1+kneeFwd*dyF;
    const fx=kx+Math.sin(a2*legKa)*l2,fy=ky+Math.cos(a2*legKa)*l2+shinFwd*dyF;
    r=limb(hipX,hipY,Math.atan2(kx-hipX,ky-hipY),Math.hypot(kx-hipX,ky-hipY),
     Math.atan2(fx-kx,fy-ky),Math.hypot(fx-kx,fy-ky),5.4,col);
   }else r=limb(hipX,hipY,a1*ka,6.4,a2*ka,6.6*(1-fz*.3*Math.min(1,a1-a2)),5.4,col);
   const toeA=Math.atan2(depth*fz,Math.max(sv,.001));
   drawFoot(r,step?toeA+step[2]*legKa+depth*lift*.3:toeA-a2*ka*.6,sd<0);if(sd>0)rl=r;else ll=r}}
 g.restore();
 if(relaxed){g.translate(0,hipY);g.rotate(-.37*resting);g.translate(0,-hipY)}
 g.translate(0,5);g.scale(1.08,.9);g.translate(0,-3.4);
 // ---------- back arm ----------
 const shY=-31,armSw=mv?Math.sin(ph)*.6:Math.sin(tm*2.2)*.05;
 let backA1=sk?-.95:run?.43+armBeat*.72:-armSw+.15,backA2=sk?-.95:run?backA1+.95:backA1-.35;
 if(att&&ranged){backA1=-Math.PI/2-fa+(p<.2?0:-.5*Math.min(1,(p-.2)*4));backA2=backA1+.2}
 if(att&&staff&&p<.6){backA1=-Math.PI/2-fa+.3;backA2=backA1}
 if(spin>0){backA1=-1.6;backA2=-1.6}if(em==='jubla'){backA1=Math.PI-.5+Math.sin(tm*10)*.15;backA2=backA1}
 if(swimming){backA1=1.5+Math.sin(tm*7+Math.PI)*.85;backA2=backA1+.45}
 if(spell){const m=spell.motion.arms,w=spell.weight;backA1+=(m[3]-backA1)*w;backA2+=(m[3]+m[4]-backA2)*w}
 if(special&&(action==='gs'||action==='hl'||action==='tau')){backA1=.3+2.25*special;backA2=.8+1.6*special}
 if(lk.sh&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!att&&!spell&&!special&&!spin&&!em&&!sk&&!swimming&&!dead&&L>0){
  const guard=sv*sv;
  backA1+=(.95-backA1)*guard;backA2+=(1.5-backA2)*guard;
 }
 if(lk.pb&&!dead){backA1=1.22;backA2=2.1}
 if(cc==='freeze'){backA1=.12;backA2=.18}
 if(resting){backA1=-.42;backA2=-.26}
 if(mapStow!=null){backA1=-.22-.38*mapReach;backA2=-.21-2.36*mapReach}
 let a1,a2,wa;// a in "limb" convention: 0 = straight down, +ve = forward
 if(phone&&back){a1=.16;a2=.55;backA1=-.16;backA2=-.55}
 else if(phone){const lift=lk.phoneLift??1;a1=.14+1.05*lift;a2=.5+1.58*lift;if(lk.signal){a1=2.05+Math.sin(tm*9)*.28;a2=2.74}}
 else if(spin>0){a1=Math.PI/2;a2=Math.PI/2;wa=spin*28}
 else if(att&&melee){const k=p<.28?p/.28:p<.62?(p-.28)/.34:1;const wind=3.7,hit=.75;let s;if(p<.28)s=.35+(wind-.35)*k*k;else if(p<.62){const e=1-Math.pow(1-k,3);s=wind+(hit-wind)*e}else s=hit+(.35-hit)*((p-.62)/.38);a1=s+(-fa)*.35;a2=a1-.25;wa=null}
 else if(att&&ranged){a1=Math.PI/2-fa;a2=a1}
 else if(att&&staff){const k=Math.min(1,p/.25);a1=.4+(Math.PI/2-fa*.7-.4+.25)*k;a2=a1-.2*k}
 else if(em==='jubla'){a1=Math.PI-.4+Math.sin(tm*10+1)*.15;a2=a1}
 else if(em==='peka'){a1=1.45;a2=1.5}
 else if(em==='salut'){a1=2.5;a2=-2.7}
 else if(sk){a1=-1.6;a2=-2.1;if(melee)wa=Math.PI+.5}
 else if(run&&melee){a1=.52-armBeat*.26;a2=1.42-armBeat*.16;wa=-1.05+armBeat*.08}
 else if(run){a1=.38-armBeat*.58;a2=a1+1.08}
 else{a1=armSw*-1+.12;a2=a1+(melee?.65:.4);if(ranged){a1=.2+armSw*-.6;a2=.55}if(staff){a1=1.15+armSw*-.4;a2=.95}}
 /* Dubbla dolkar: egen primary-attack-animation — snabba alternerande
    hugg, hoger dolk forsta halvan av svinget, vanster andra halvan,
    den andra armen cockad bakat under tiden. Idle/gang: bada dolkarna
    redo framfor kroppen, armarna pumpar mot varandra i gang. */
 if(dual&&!phone&&!swimming&&!spell&&!special&&!cc&&!lk.pb&&!em&&!sk&&!(spin>0)&&!mounted){
  const wind=3.35-1.15*fz,stab=q=>q<.3?.35+(wind-.35)*(q/.3)*(q/.3):q<.65?wind+(.55-wind)*(1-Math.pow(1-(q-.3)/.35,3)):.55+(2.6-.55)*((q-.65)/.35);
  if(att&&melee){
   if(p<.5){a1=stab(p*2);backA1=wind-Math.sin(p*Math.PI)*.2}
   else{backA1=stab((p-.5)*2);a1=wind-Math.sin((p-.5)*Math.PI)*.2}
   a1+=(-fa)*.35;backA1+=(-fa)*.35;a2=a1-.25;backA2=backA1-.25;wa=null;
  }else if(run){a1=1.05-armBeat*.55;a2=a1+.75;backA1=1.05+armBeat*.55;backA2=backA1+.75;wa=-.5}
  else if(mv){a1=1+armSw*.7;a2=a1+.8;backA1=1-armSw*.7;backA2=backA1+.8;wa=-.35}
  else{a1=1+Math.sin(tm*2.2)*.04;a2=a1+.85;backA1=1-Math.sin(tm*2.2)*.04;backA2=backA1+.85;wa=-.35}
 }
 const GX=!dead&&!mounted&&lk.gx?lk.gx:'';let gph=0;
 if(GX==='herb'){a1=.95+Math.sin(tm*7)*.22;a2=a1+.75}
 else if(GX==='mine'){gph=(tm/.65)%1;const s2=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1;a1=s2;a2=s2-.25}
 else if(GX==='fish'||GX==='reel'){a1=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05);a2=1.75}
 if(swimming){a1=1.52+Math.sin(tm*7)*.85;a2=a1+.45}
 if(spell){const m=spell.motion.arms,w=spell.weight;a1+=(m[0]-a1)*w;a2+=(m[0]+m[1]-a2)*w}
 if(special&&(action==='kon'||action==='hj'||action==='tau')){
  a1=.35+1.85*special;a2=.8+1.5*special;wa=-.95-special*.63;
 }
 if(lk.pb&&!dead){a1=.48;a2=1.2;wa=-.92}
 if(cc==='freeze'){a1=.08;a2=.22}
 if(resting){a1=-.53;a2=-.38}
 if(lk.vaultBrush){a1=.1-.5*lk.vaultBrush;a2=.4+2.35*lk.vaultBrush}
 if(mapStow!=null){
  const pocket=poseEase((mapAge-.12)/.14);
  a1=.35-.68*pocket+1.04*mapReach;
  a2=.55-.43*pocket+2.42*mapReach;
 }
 const carry=!resting&&!dead&&!att&&!(spin>0)&&!phone&&!swimming&&!rolling&&!sk&&!em&&!GX&&!spell&&!special&&!cc&&!lk.pb;
 const carryAngle=depth*1.1-(run?.92:.36)*sv;
 const playerRef=ref&&(ref===P||(typeof peers!=='undefined'&&peers.get(ref.id)===ref));
 const busy=att||spin>0||hurt>0||spell||special||lk.pb||cc||(playerRef&&ref===P&&typeof inFight==='function'&&inFight()===2);
 const eligible=playerRef&&carry&&!mounted&&!sit&&!juggle&&!bagPose&&mapStow==null&&!lk.vault&&!lk.nw&&!lk.reflection;
 let stow=0;if(playerRef&&!lk.reflection){if(ref._backAt==null||tm<ref._backAt||busy)ref._backAt=tm;const dt=Math.max(0,Math.min(.1,tm-(ref._backTick??tm)));ref._backTick=tm;const goal=eligible&&tm-ref._backAt>=5?1:0;ref._backBlend=busy||!eligible?0:Math.max(0,Math.min(1,(ref._backBlend||0)+Math.sign(goal-(ref._backBlend||0))*Math.min(Math.abs(goal-(ref._backBlend||0)),dt/.8)));stow=ref._backBlend;}
 if(mounted&&!lk.nw)stow=1;
 const reachBack=poseEase(Math.min(1,stow*2)),freeBack=poseEase(Math.max(0,stow*2-1));

 if(carry){
  a1-=depth*.25;a2-=depth*.38;
  if(melee&&!dual)wa=carryAngle+(run?Math.sin(ph)*.09:0);
 }
 if(stow>0&&!mounted){const mix=(a,b,t)=>a+(b-a)*t;const reach=reachBack*(1-freeBack);const swg=mv&&!run?Math.sin(ph)*.55:0;a1=mix(mix(a1,run?-.35-armBeat*.45:-swg,freeBack),2.6,reach);a2=mix(mix(a2,run?.45-armBeat*.45:.28+Math.max(0,-swg)*.3,freeBack),3.1,reach);backA1=mix(backA1,run?.35+armBeat*.45:swg,freeBack);backA2=mix(backA2,run?.65+armBeat*.45:.28+Math.max(0,swg)*.3,freeBack);}
 // Projektera höger och vänster axel separat från figurens spegling.
 const fixedPose=phone||resting||juggle||bagPose||mapStow!=null||em==='vinka';
 const rightNear=fixedPose||L>0;
 let shoulder=fixedPose?3.6+fz*4.5:3.6*sv-7.5*depth;if(stow>=.5&&!mounted&&!fixedPose)shoulder-=depth*2.2;
 let farX=-shoulder,nearX=shoulder;
 /* Overlay per frame (Robin 2026-12-13 12:41, numrerade gångframes 1-72):
    varje axels djup = sidodjup (höger axel cos(f), vänster -cos(f)) plus
    gångvridningen — höger axel går bakåt när sin(ph)>0, vänster framåt,
    och tvärtom i andra halvan av steget. Djup > 0 ritas arm+axelskydd
    EFTER torson, djup < 0 FÖRE torson, så lagerordningen skiftar mjukt
    med riktning+fas och rotationen känns i varje frame:
    1-16 (0-60°) höger arm framför torson/synlig, 18 (80° fas 2) vänster
    (betraktarens vänster = höger axel) bakom kroppen, 19 (80° fas 3)
    betraktarens höger axel bakom kroppen. Axlarna förskjuts också i
    skärmled med vridningen (framåt axel mot färdriktningen). */
 const stowWalk=stow>=.5&&mv&&!mounted&&!fixedPose&&!dead&&!swimming&&!em;
 let nearFront=false,farFront=false,nearShY=shY,farShY=shY;
 if(stowWalk){
  const tw=Math.sin(ph),dR=Math.cos(f)-tw*depth*.45,dL=-Math.cos(f)+tw*depth*.45;
  const dNear=rightNear?dR:dL,dFar=rightNear?dL:dR;
  nearFront=dNear>0;farFront=dFar>0;
  const dxNear=(rightNear?-1:1)*tw*Math.cos(f)*2;
  nearX+=L*dxNear;farX-=L*dxNear;
  /* Axelrullning: axeln mot betraktaren sitter lite lägre, bakåtaxeln lite
     högre — förstärker den roterande känslan mellan frames. */
  nearShY=shY+Math.max(-1,Math.min(1,dNear))*1.1;
  farShY=shY+Math.max(-1,Math.min(1,dFar))*1.1;
 }
 let rideLag=0,rideTurn=0;
 if(mounted&&ref){const dt=Math.max(0,Math.min(.08,tm-(ref._rideArmAt??tm))),old=ref._rideArmSpeed??(mv?1:0),speed=old+((mv?1:0)-old)*Math.min(1,dt*9),turn=Math.atan2(Math.sin(f-(ref._rideArmF??f)),Math.cos(f-(ref._rideArmF??f)));ref._rideArmLag=(ref._rideArmLag||0)*Math.exp(-dt*7)-(speed-old)*.9;ref._rideArmTurn=(ref._rideArmTurn||0)*Math.exp(-dt*8)+turn*.35;ref._rideArmSpeed=speed;ref._rideArmF=f;ref._rideArmAt=tm;rideLag=Math.max(-.32,Math.min(.32,ref._rideArmLag));rideTurn=Math.max(-.25,Math.min(.25,ref._rideArmTurn));}
 else if(ref){ref._rideArmAt=null;ref._rideArmSpeed=null;ref._rideArmLag=0;ref._rideArmTurn=0;ref._rideArmF=f;}
 const drawArm=(x,near,paint=true,shYv=shY)=>{
  const right=near===rightNear;
  const color=near?(robe?ac:acH):shadeC(robe?ac:acS,-.1);
  const width=near?3.8:3.6;
  if(mounted&&(lk.mo==='hast'||lk.mo==='skelett'||lk.mo==='demonhund')){const reach=7+5*sv,tx=x*.48+reach,ty=-10+depth*2,ex=x+sv*2.5,ey=-20;return limb(x,shYv,Math.atan2(ex-x,ey-shYv),Math.hypot(ex-x,ey-shYv),Math.atan2(tx-ex,ty-ey),Math.hypot(tx-ex,ty-ey),width,color,paint);}
  if(mounted&&right&&!phone){const a=(-.12+rideLag)*sv;return limb(x,shYv,a,7,a+.04+rideTurn,7-Math.abs(rideTurn)*3,width,color,paint);}
  if(handTargets)return limbTo(x,shYv,handTargets[near?1:0],width,color,paint);
  // Dämpa rörelsen i sidled framifrån och bakifrån så handen inte hoppar när speglingen byts.
  const projected=ka*(fixedPose?1:sv);
  if(stow>=.5&&!mounted&&mv&&!fixedPose){const beat=(right?-1:1)*armBeat,foreshorten=Math.abs(depth),lift=beat*foreshorten;return limb(x,shYv,(right?a1:backA1)*projected,7-lift*1.35,(right?a2:backA2)*projected,7-lift*1.55,width,color,paint);}
  return limb(x,shYv,(right?a1:backA1)*projected,resting?(near?11:10):7,
   (right?a2:backA2)*projected,resting?(near?12:11):7,width,color,paint);
 };
 const drawGlove=(hand,far)=>{
  const color=far?shadeC(glove,-.15):glove;
  const [x,y,ex,ey]=hand;
  if(lk.hd||lk.a==='Pansar'){
   const cuff=[ex+(x-ex)*.45,ey+(y-ey)*.45];
   h2cap(cuff,[x,y],5.3,shadeC(color,-.15),gearFlash);
   if(lk.hd&&typeof cbDesignOrn==='function'&&typeof lkDesign==='function')
    cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),cuff[0],cuff[1],.5,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',gearFlash);
  }
  g.save();g.translate(x,y);g.rotate(Math.atan2(y-ey,x-ex));
  g.beginPath();g.ellipse(lk.hd?.65:0,0,lk.hd?3.65:3.55,lk.hd?3.05:2.85,0,0,7);fs(gearFlash||color,1.1);
  if(platePalette&&lk.hd&&!gearFlash){g.strokeStyle=platePalette[1];g.lineWidth=.7;g.beginPath();g.moveTo(-1,-2);g.lineTo(1,0);g.lineTo(-1,2);g.stroke();}g.restore();
 };
 const shieldHeld=lk.sh&&stow<.5&&!dead&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming;
 // Sköldens normal pekar snett framåt från vänster underarm.
 // Beräkna i skärmkoordinater så speglingen inte vänder motivet eller lutningen.
 const shieldBehind=depth<-.55;
 const drawHeldShield=hand=>{
  if(!shieldHeld)return;
  const [x,y,ex,ey]=hand;
  const forwardX=L*sv;
  const normalZ=.8*depth-.6*forwardX;
  const normalX=.8*forwardX+.6*depth;
  const rear=poseEase((-depth-.1)/.8);
  const face=.19+.81*Math.max(0,normalZ)+.13*rear;
  const rim=normalX*3.1;
  const reach=depth*(3.4+2.6*rear)+forwardX*3;
  g.save();
  g.translate(x+(ex-x)*.28+L*reach,y+(ey-y)*.28-3);
  g.scale(L,1);
  g.rotate(.09*depth-.12*forwardX+(lk.pb?.12*forwardX:0));
  if(lk.sh===2)g.scale(hs===1&&depth<0?.54:.72,.72); /* langt har bakifran: tornskoldens taggar innanfor harfallet */
  g.transform(face,-normalX*.10,0,.96,0,0);
  if(Math.abs(rim)>.2){
   g.save();
   g.translate(-rim/face,0);
   drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash||'#433643');
   g.restore();
  }
  drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash);
  g.restore();
 };

 const drawRightHandGear=(hand,sx2,left=false)=>{
  const [hx2,hy2]=hand;
 // trail for melee
 const pp=dual?(left?(p-.5)*2:p*2):p;if(att&&melee&&!phone&&pp>.25&&pp<.78){/* ingen svingbage i mobilposen (Robin 07:54) */g.save();g.globalCompositeOperation='lighter';const tc=(left?lk.d2f:lk.wf)?FXC[left?lk.d2f:lk.wf][0]:(left?wr2:wr)>=2?RAR[left?wr2:wr].c:'#e8f0ff';const r0=dual?21:27,aS=Math.PI/2-(dual?2.7:3.7)-(-fa)*.35,aN=Math.PI/2-(left?backA1:a1);g.globalAlpha=Math.sin((pp-.25)/.53*Math.PI)*(dual?.3:.42);
  const gr=g.createRadialGradient(sx2,shY,8,sx2,shY,r0+14);gr.addColorStop(0,tc+'00');gr.addColorStop(.7,tc+'66');gr.addColorStop(1,tc);g.fillStyle=gr;g.beginPath();g.arc(sx2,shY,r0+9,Math.min(aS,aN)-.05,Math.max(aS,aN)+.05,false);g.arc(sx2,shY,r0-2,Math.max(aS,aN)+.05,Math.min(aS,aN)-.05,true);g.closePath();g.fill();g.restore()}
 if(stow<.5&&!lk.nw&&!GX&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming){
  g.save();g.translate(hx2,hy2);GW(16);
  /* Alla vapen som svärdet (Robin 2026-12-13 14:44, helt nöjd med
     svärdets overlay, exakt likadant på övriga vapen med svärdet som
     referens): samma lagerprincip i bärläge + primary attack för
     Yxa/Klubba/Dolk/Glaiv/Båge/Stav — vapenarm+vapen bakom
     torso/mantel/huvud i bakre halvan (omritningen efter torson
     borttagen nedan), vinkeln styrs i skärmled på vapenhandens sida
     med samma lutning (gaussisk sänkning runt 252°) och samma
     fasstyrda attackvinkel för närstridsvapnen. Båge/Stav behåller
     sin karaktär: bågen står upprätt längs sidan (lemmarna lodräta,
     liten fasgungning i attack), staven med orben uppåt längs sidan
     och mildare fasvinkel. Ridning/skills/spells/special/pb/spin
     orörda, precis som för svärdet. */
  const overlayW=!sk&&!spell&&!special&&!lk.pb&&!(spin>0);
  let rot;
  if(mounted)rot=Math.atan2(1,(-.38+rideLag*.5)*sv)+rideTurn*.25;
  else if(ranged)rot=(att?fa:carry?carryAngle*.4:.95*(1-fz)+.15*fz)+Math.PI/2;
  else if(staff)rot=(att?-(Math.PI/2-a1)*.2:carry?-.85+depth*.5:-.85)-Math.PI/2;
  else if(left)rot=att?-1.1+Math.max(0,pp)*1.4:-.9; /* vanster blad upp-ut, syns utanfor silhuetten fram/bak */
  else rot=wa??(att?-(a2*ka)+Math.PI/2:(-(a2*ka)+Math.PI/2-.25)*(1-fz)+(Math.PI/2+.2)*fz);
  if(!mounted){const original=rot;const rear=poseEase((-depth-.05)/.75);/* Svärd bakom kroppen (Robin 2026-12-13 13:55+14:06, frames 41-56):
   i bakre halvan lutar bladet diagonalt utåt längs sidan (som 57-60)
   och hela svärd+vapenarm ligger bakom torso/mantel/huvud — bara
   delen utanför silhuetten syns. Målet räknas i skärmled och
   översätts till speglade lokala koordinater; övergången sker
   gradvis (rear /0.75) så 37-40 -> 41-56 -> 57-60 hänger ihop. */
   /* Bladvinkeln 49-52 (Robin 2026-12-13 14:13, 240-260°): .6 rad
      lutning pekade för mycket åt höger där. Lutningen sänks mjukt
      runt 252° (gaussisk sänkning, .6 -> ~.37) så bladet står mer
      upprätt längs sidan i 49-56 och sveper tillbaka mot diagonalen
      i 45-48 och 57-60 utan pop. */
   const lean=.6-.25*Math.exp(-Math.pow(Math.atan2(Math.sin(f-4.4),Math.cos(f-4.4))/.55,2));
   /* Attack bakom kroppen (Robin 2026-12-13 14:31, attackframes 41-56):
      med bara omritningen borttagen försvann bladet nästan helt bakom
      manteln (spets vänster om skölden, knopp höger) och poppade fram
      som lång horisontell klinga vid 57. I bakre halvan styrs bladet
      därför i skärmled på vapenhandens sida: rest uppåt-höger i
      vindup, svep ned mot horisontellt i träff, tillbaka i återgång.
      Samma skärmsida på båda sidor om norr (260° bakom kroppen,
      280° framför) så 53-56 -> 57-60 hänger ihop utan pop, och
      rear-vikten gör 37-40 -> 41-56 gradvis. Kroppen täcker
      fortfarande överlappet 41-56; bara bladet utanför silhuetten
      syns, plus svingbågen runt kroppen. */
   const ap2=dual?(left?(p-.5)*2:p*2):p;const attTheta=ap2<.28?-1.15+.6*(ap2/.28):ap2<.62?-.55+.75*((ap2-.28)/.34):.2-.95*((ap2-.62)/.38);
   /* Korta vapen (Dolk/Glaiv) och bågen försvann helt bakom kroppen
      220-260° med svärdets lutning — större lutning så spetsen/lemmen
      sticker fram utanför silhuetten längs sidan, som svärdsbladet.
      Stavens attack likaså: orben ska synas bredvid huvudet. */
   const leanK=(wb==='Dolk'||wb==='Glaiv')?1.8:ranged?1.5:1;
   let theta=att?(ranged?-Math.PI/2+lean*1.5+(p<.18?-.18:.22*Math.min(1,(p-.18)*4)):staff?-Math.PI/2+lean*1.6+attTheta*.35:attTheta+((wb==='Dolk'||wb==='Glaiv')?.3:0)):-Math.PI/2+lean*leanK;
   if(left)theta=-Math.PI-theta; /* vanster dolk lutar at andra hallet bakifran */
   const safe=Math.atan2(Math.sin(theta),L*Math.cos(theta));const weight=overlayW?rear*(att?.9:1):0;rot=original+Math.atan2(Math.sin(safe-original),Math.cos(safe-original))*weight;}
  g.rotate(rot);
  const bowDraw=ranged&&att?(p<.18?1:Math.max(0,1-(p-.18)*6)):0;
  // Idle north: the body fully occludes the held sword; reveal smoothly on turning.
  if(!mv&&!att&&!spell&&!special&&!sk&&!lk.pb&&!mounted&&!em&&!(spin>0)&&depth<0)g.globalAlpha*=poseEase((depth+0.995)/0.12);
  h2weapon(left?'Dolk':wb,left?wr2:wr,left?{...lk,wf:lk.d2f,wv:lk.d2v}:lk,tm,c,gearFlash,bowDraw);
  g.restore();
 }
 if(GX)gxTool(GX,hx2,hy2,a2*ka,tm,gph,lk,GX0);
 };
 const backEquipment=()=>{if(phone||stow<.5)return;/* inga vapen i mobilposen (Robin 07:54): tacker ridning (stow=1) och stow-blendens avklingning nar posen startar */const bx=-sv*9,dx=L*depth*21,dy=27,sway=mv?Math.sin(ph)*.035:0;g.save();g.translate(bx-dx*.55,-36);g.rotate(Math.atan2(dy,dx)+sway);g.scale(Math.hypot(dx,dy)/35,.78);h2weapon(wb,wr,lk,tm,c,gearFlash);g.restore();if(dual){g.save();g.translate(bx+dx*.55,-36);g.rotate(Math.atan2(dy,-dx)-sway);g.scale(Math.hypot(dx,dy)/35,.78);h2weapon('Dolk',wr2,{...lk,wf:lk.d2f,wv:lk.d2v},tm,c,gearFlash);g.restore();}if(lk.sh){g.save();g.translate(bx,-26.5);g.rotate(sway);g.scale(L*(hs===1&&depth<0?.52:.74)*Math.max(.12,Math.abs(depth)),.74);drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash);g.restore();}};
 /* Ryggutrustning (Robin 2026-12-13): när vapen/sköld sitter på ryggen ritas BÅDA
    armarna före torson — framifrån täcker bröstet armen (bara delen utanför
    silhuetten syns), bakifrån ritas ryggutrustningen efter torso+armar så skölden
    täcker armarna där de överlappar. I profil avgör depth samma sak dynamiskt.
    Strid med utrustningen i händerna (stow<.5) behåller gamla ordningen exakt. */
 const stowedBack=stow>=.5&&!dead&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming&&!em;
 let fh=null,hx2=0,hy2=0,bh=null;
 const drawNearArm=early=>{if(phone&&!back){fh=[nearX,-20];hx2=fh[0];hy2=fh[1];PD(nearX,nearShY+1.5);return}fh=drawArm(nearX,true,true,nearShY);hx2=fh[0];hy2=fh[1];
  if(rightNear)drawRightHandGear(fh,nearX);else if(dual)drawRightHandGear(fh,nearX,true);
  drawGlove(fh,false);if(!early||stowWalk)PD(nearX,nearShY+1.5);
  if(!rightNear)drawHeldShield(fh);};
 const drawFarArm=()=>{bh=phone&&!back?null:drawArm(farX,false,true,farShY);
  if(bh){
   if(rightNear){
    if(att&&staff&&p<.6){
     g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-p/.6;
     g.drawImage(spr(c.gc||'#8fb0ff'),bh[0]-14,bh[1]-14,28,28);g.restore();
    }
    if(dual)drawRightHandGear(bh,farX,true);
    drawGlove(bh,true);
   }else{
    drawRightHandGear(bh,farX);
    drawGlove(bh,true);
   }
  }
  if(!stowedBack||stowWalk)PD(farX,farShY+1.5);
  if(bh&&rightNear)drawHeldShield(bh);};
 if(depth>=0)backEquipment();
 /* Bakifrån (Robin 05:52): skölden ritas EFTER sköldarmen, inte före.
    Före-fixet ritade den hållna skölden först och armen/handsken ovanpå,
    så armen syntes genom/över skölden när stow ännu inte slagit till
    (eller i bakåtvända vinklar). Nu täcker sköldens ytterface armen;
    torson täcker fortfarande sköldens innerkant bakifrån. */
 if(!stowWalk||!farFront)drawFarArm();
 if(stowedBack&&(!stowWalk||!nearFront))drawNearArm(true);
 // ---------- torso ----------
 g.save();g.translate(0,-22);g.rotate(lean+(att&&melee?(p<.3?-.18:Math.min(.2,(p-.3)*.8)):0));g.scale(.72+.28*Math.abs(depth),breathe*(robe&&run?1-.25*sv:1));g.translate(0,22);
 // Long chest silhouette, independent of movement and combat pose.
 if(lk.a||so){
  const w=10.8+2.6*sv, hem=mounted||sit||resting?-5:-4.5, trim=so?stc:lk.ar>=1?RAR[lk.ar].c:shadeC(ac,.35);
  g.save();g.beginPath();g.moveTo(-7,-23);g.lineTo(7,-23);g.quadraticCurveTo(8,-10,w,hem);g.quadraticCurveTo(0,hem+1.5,-w,hem);g.quadraticCurveTo(-8,-10,-7,-23);g.closePath();fs(gearFlash||cyl(ac,-w,w),1.2);
  g.save();g.clip();for(const k of [-.65,-.25,.25,.65]){g.beginPath();g.moveTo(k*7,-22);g.lineTo(k*w,hem);g.strokeStyle=shadeC(ac,-.3);g.lineWidth=.8;g.stroke();}
  if(lk.a==='Pansar'||lk.a==='Brynja'){for(let y=-10;y<hem-1;y+=4){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(0,y+1.4,w,y);g.strokeStyle=shadeC(ac,-.35);g.lineWidth=.8;g.stroke();}}
  g.restore();g.strokeStyle=trim;g.lineWidth=1.2;g.beginPath();g.moveTo(-w,hem-.7);g.quadraticCurveTo(0,hem+.8,w,hem-.7);g.stroke();g.restore();
 }
 if(!lk.a&&!so&&!gearFlash){g.save();g.scale(L/width360,1/.9);Hero360.torso(yaw360,ph,stride);g.restore()}else if(back){
  const edge=robe?11:7,hem=robe?-4:-13;
  g.beginPath();g.moveTo(-7.5,-33);g.quadraticCurveTo(0,-36,7.5,-33);
  g.quadraticCurveTo(8,-23,edge,hem);g.quadraticCurveTo(0,hem+3,-edge,hem);
  g.quadraticCurveTo(-8,-23,-7.5,-33);g.closePath();
  const cloth=g.createLinearGradient(-edge,0,edge,0);
  cloth.addColorStop(0,acS);cloth.addColorStop(.53,ac);cloth.addColorStop(1,shadeC(ac,-.18));
  GW(8);fs(hurt>0?'#ffffff':cloth);g.shadowBlur=0;
 }else if(robe){g.beginPath();g.moveTo(-8,-33);g.lineTo(8,-33);g.quadraticCurveTo(10,-20,11+(mv?Math.sin(ph)*1.5:0),-4);g.quadraticCurveTo(0,-1,-11+(mv?-Math.sin(ph)*1.5:0),-4);g.quadraticCurveTo(-10,-20,-8,-33);g.closePath();GW(8);fs(hurt>0?'#ffffff':cyl(ac,-11,11));g.shadowBlur=0;
  g.beginPath();g.moveTo(-8,-33);g.quadraticCurveTo(-10,-20,-11,-4);g.lineTo(-5,-3);g.quadraticCurveTo(-5,-20,-3,-33);g.closePath();g.fillStyle=hurt>0?'#ffffff':acS;g.fill();
  g.strokeStyle=shadeC(ac,.4);g.lineWidth=1.2;g.beginPath();g.moveTo(2,-33);g.lineTo(3,-4);g.stroke();g.strokeStyle='#d9a441';g.lineWidth=1.4;g.beginPath();g.moveTo(-10.6,-4.8);g.quadraticCurveTo(0,-1.6,10.6,-4.8);g.stroke();g.fillStyle=shadeC(ac,-.45);g.fillRect(-8.4,-17.5,16.8,2.6);g.fillStyle='#d9a441';g.fillRect(-1.2,-17.8,2.6,3.2);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45+Math.sin(tm*3)*.3;g.fillStyle=c.bc||'#9fd0ff';g.fillRect(1.6,-11,1.6,3);g.fillRect(2.2,-26,1.4,2.4);g.restore()}
 else{g.beginPath();g.moveTo(-7.5,-34);g.quadraticCurveTo(0,-36,7.5,-34);g.lineTo(6.5,-14);g.quadraticCurveTo(0,-12.5,-6.5,-14);g.closePath();if(lk.set==='r'||lk.set==='l'){g.shadowColor=stc;g.shadowBlur=10}else GW(8);fs(hurt>0?'#ffffff':cyl(ac,-7.5,7.5));g.shadowBlur=0;
  g.beginPath();g.moveTo(-7.5,-34);g.lineTo(-6.5,-14);g.lineTo(-2,-13.5);g.quadraticCurveTo(-3,-24,-2.5,-34.5);g.closePath();g.fillStyle=hurt>0?'#ffffff':acS;g.fill();
  g.strokeStyle=shadeC(ac,-.5);g.lineWidth=.9;g.beginPath();g.moveTo(-6,-26.5);g.quadraticCurveTo(0,-23,6,-26.5);g.moveTo(-4.5,-21.5);g.lineTo(4.5,-21.5);g.moveTo(-4,-18.5);g.lineTo(4,-18.5);g.stroke();g.fillStyle=shadeC(ac,-.25);g.beginPath();g.roundRect(-4,-36,8,2.6,1);g.fill();g.fillStyle='rgba(255,255,255,.26)';g.beginPath();g.ellipse(3.2,-29.5,1.5,3.4,.25,0,7);g.fill();
  if(lk.a==='Brynja'&&!so){g.fillStyle='#ffffff38';for(let yy=-31;yy<-15;yy+=3)for(let xx=-5;xx<7;xx+=3)g.fillRect(xx+(yy%2?1:0),yy,1.3,1.3)}
  if(lk.a==='Läderrustning'&&!so){g.strokeStyle='#2a180c';g.lineWidth=1.6;g.beginPath();g.moveTo(-6,-33);g.lineTo(6,-17);g.stroke();g.fillStyle='#c9a26a';g.fillRect(-1,-26,2.5,2.5)}
  if(lk.a==='Pansar'&&!so){g.fillStyle='#ffffff40';g.beginPath();g.ellipse(2,-27,3,6,.2,0,7);g.fill();g.strokeStyle='#5a6068';g.lineWidth=1;g.beginPath();g.moveTo(-6,-23);g.lineTo(6,-23);g.stroke()}
  if(so){g.strokeStyle=stc;g.lineWidth=2;g.beginPath();g.moveTo(0,-34);g.lineTo(0,-15);g.moveTo(-6,-26);g.lineTo(6,-26);g.stroke();if(lk.set==='g'){g.fillStyle=stc;g.beginPath();g.moveTo(-4,-32);g.lineTo(0,-38);g.lineTo(4,-32);g.fill()}}
  else if(lk.a&&lk.ar>=1){g.strokeStyle=RAR[lk.ar].c;g.lineWidth=1.5;g.beginPath();g.moveTo(-7,-34);g.lineTo(-6,-15);g.moveTo(7,-34);g.lineTo(6,-15);g.stroke()}
  for(const i of [-1,0,1]){g.save();g.translate(i*4.4,-13.5);g.rotate(mv?Math.sin(ph+i)*.12:i*.06);g.beginPath();g.moveTo(-2.3,0);g.lineTo(2.3,0);g.lineTo(2,5);g.quadraticCurveTo(0,6,-2,5);g.closePath();fs(cyl(shadeC(ac,-.08),-2.3,2.3),.8);g.restore()}g.fillStyle='#2a1a10';g.fillRect(-7,-16,14,3);g.fillStyle='#4a2e1a';g.beginPath();g.roundRect(4.2,-15.5,3.4,4,1);fs('#4a2e1a',.7);g.fillStyle=stc||'#d9a441';g.fillRect(-1.5,-16.5,3.5,4);g.fillStyle='#fff6';g.fillRect(-1,-16,1,3)}
 
 if(!back&&!gearFlash){
  if(lk.a&&!tier&&typeof lkDesign==='function'&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'rustning',lk.a,lk.ar),0,-25,.78,lk.ar>=1?RAR[lk.ar].c:'#e2b04d',null);
  if(platePalette&&!tier&&(typeof lkDesign!=='function'||lkDesign(lk,'rustning',lk.a,lk.ar)===0)){plateMark(0,-27,.8+plateRank*.2);g.strokeStyle=platePalette[1];g.lineWidth=.8;g.beginPath();g.moveTo(-5,-19);g.lineTo(0,-17);g.lineTo(5,-19);g.stroke();}
  if(tier)h2emblem(tier,0,-24,.72+.28*fz,null,tm);
  else if(lk.a==='Brynja'){
   g.beginPath();g.moveTo(-4.5,-33);g.lineTo(4.5,-33);g.lineTo(4,-16);g.lineTo(-4,-16);g.closePath();fs(c.col,1);
   g.strokeStyle='#d9a441';g.lineWidth=.85;g.beginPath();g.arc(0,-25,2,0,7);g.stroke();
  }else if(lk.a==='Klädnad'){
   g.strokeStyle=stc||'#d9a441';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,-33);g.lineTo(0,-22);g.lineTo(5,-33);g.moveTo(0,-22);g.lineTo(0,-16);g.stroke();
  }
 }
 g.restore();
 drawCape(capeOverBody);
 /* Langt har bakifran: over manteln, under armar/axelskydd/
    ryggskold+vapen (Robin 2026-12-15 21:46 frames 11-18 fel overlay:
    harfallet lag over allt). Samma huvudtransform som face() nedan. */
 if(depth<0){g.save();g.translate(0,headY);g.scale(L/width360,1/.9);model.rearHair(tm);g.restore()}
 if(depth<0)tail360(); /* svansen over manteln bakifran, annars dold av den */
 /* Svärd bakom kroppen också (Robin 2026-12-13 14:06, frames 41-56):
    omritningen här lade svärdet över torso+mantel igen (bara bakom
    huvudet). I bärläge med svärd står första ritningen kvar — vapenarm
    + svärd ritades före torso/mantel/huvud i drawFarArm, så kroppen
    täcker överlappet och bara det utanför silhuetten syns längs sidan.
    Samma i primary attack (Robin 14:31, attackframes 41-56): svärdet
    låg horisontellt tvärs genom kroppen/manteln 49-56; nu täcker
    kroppen överlappet även i attack och svingbågen (ritad i första
    passet, radie utanför silhuetten) läses fortfarande runt kroppen.
    Alla vapen likadant (Robin 14:44): omritningen gäller nu bara
    skills/spells/special/pb/spin, som för svärdet. */
 if(depth<-.15&&stow<.5&&!mounted&&bh&&!rightNear&&!(!sk&&!spell&&!special&&!lk.pb&&!(spin>0)))drawRightHandGear(bh,farX);
 /* Framför-torson-axlarna (overlay per frame) ritas här, efter torson men
    före ryggutrustningen bakifrån, så ryggskölden fortfarande täcker
    armarnas innerkant där de överlappar den. */
 if(stowWalk&&farFront)drawFarArm();
 if(stowWalk&&nearFront)drawNearArm(true);
 /* Axelskydden före ryggutrustningen när den sitter på ryggen, så skölden
    täcker deras innerkant i stället för att de ritas över skölden.
    I gång-stow följer varje axelskydd sin arms lager i stället. */
 if(stowedBack&&!stowWalk){PD(farX,shY+1.5);PD(nearX,shY+1.5);}
 if(depth<0)backEquipment();
 // Samma ansikte används i samtliga poser, även porträtt och spegling.
 g.save();g.translate(0,headY);g.scale(L/width360,1/.9);
 if(resting)g.rotate(-.07*resting*L);
 if(mapStow!=null)g.rotate(.15*mapReach*L);
 if(phone)g.rotate(.14*L);
 if(bagPose)g.rotate((.12*bagPose.lift-.18*bagPose.reach)*L);
 if(em==='vinka')g.rotate(.09*Math.sin(tm*6));
 if(em==='skratta')g.translate(0,-Math.abs(Math.sin(tm*10))*1.6);
 if(swimming)g.rotate(.045*Math.sin(tm*7)*L);
 
 if(spell)g.rotate(spell.motion.lean*spell.weight*.16*L);
 if(att&&melee)g.rotate((p<.3?-.08:.06)*L);
 if(swimming){g.fillStyle=skin;g.beginPath();g.moveTo(-4.5,14);g.lineTo(4.5,14);g.lineTo(6.5,26);g.lineTo(-6.5,26);g.closePath();g.fill()}
 if(ap[6]){g.save();g.scale(L*1.65,1.6);g.scale(L,1);drawHorns(ap[6],yaw360,-1);g.restore()}
 model.face(tm);
 if(dawnHelm)Hero360.dawnHelm(yaw360);
 g.scale(L*1.65,1.6);
 if(lk.h&&!dawnHelm){
  GW(2);const hc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;
  const yaw=Math.atan2(sv,depth),face=cbRot(0,yaw,11);
  g.save();g.translate(0,lk.h==='Hjälm'?-1.4:lk.h==='Huva'?.2:1.7);g.scale(lk.h==='Huva'?.72:.88,lk.h==='Huva'?.76:.84);
  if(lk.h==='Hjälm'&&back&&hs!==1){const bandH=hs===2||hs===5?12:hs===0?7:9;cbRR(-11.5,-6,23,bandH,[0,0,7,7]);cbF(gearFlash||(hs===3||hs===4?skinS:hcol),1.5);
   if(hs===3&&!gearFlash){cbRR(-2.2,-6,4.4,bandH,[0,0,2,2]);cbF(hcol,1)}}
  cbHat2(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hc,tm,lk,face,Math.abs(depth),sv,sv,yaw,gearFlash);
  g.restore()
 }
 if(ap[6]){g.save();g.scale(L,1);drawHorns(ap[6],yaw360,1);g.restore()}
 g.restore();
 // ---------- front arm + weapon ----------
 if(em==='vinka'){if(back)backLayer();limb(4,shY,Math.PI+.5+Math.sin(tm*12)*.4,7,Math.PI+.2+Math.sin(tm*12)*.4,7,3.8,robe?ac:acH);PD(3.6+fz*4.5,-29.5);if(mountFront){g.save();g.setTransform(mountTransform);mountFront();g.restore()}g.restore();return}
 if(sit&&!mounted&&!dead){g.save();g.lineCap='round';for(const sd of[-1,1]){g.strokeStyle=OL;g.lineWidth=7.4;g.beginPath();g.moveTo(sd*3,-10);g.quadraticCurveTo(sd*11,-9,sd*6,-4.5);g.stroke();g.strokeStyle=sd<0?shadeC(pants,-.2):pants;g.lineWidth=5.2;g.stroke();g.fillStyle=bootc;g.beginPath();g.ellipse(sd*7,-4,4.6,2.6,sd*.3,0,7);g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}g.restore()}
 if(!stowedBack)drawNearArm(false);
 else{
  /* ridning: händerna framför kroppen (armarna bakom torson, händerna synliga) */
  if(mounted&&fh&&depth>=0){if(bh)drawGlove(bh,true);drawGlove(fh,false);}}
 if(lk.hd==='Klor'&&!phone){/* klor ar vapen — syns inte i mobilposen (Robin 07:54) */g.strokeStyle='#e8e1cf';g.lineWidth=1.2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(hx2+2,hy2+i*2);g.lineTo(hx2+8,hy2+i*3);g.stroke()}}
 if(back)backLayer();
 if(mapAge>=.29){
  const width=3+mapUnroll*(hx2-(bh?.[0]??-12)-5);
  drawMapScroll(hx2-2-width/2,hy2-3,width);
 }
 if(cc==='stun'){
  g.save();g.setTransform(M0);g.fillStyle='#ffda65';
  for(let i=0;i<3;i++){const angle=tm*6+i*2.094;g.beginPath();g.arc(Math.cos(angle)*12,hy-19+Math.sin(angle)*3,1.8,0,7);g.fill()}
  g.restore();
 }
 if(cc==='freeze'){
  g.save();g.setTransform(M0);g.fillStyle='#9bdbff40';g.beginPath();g.ellipse(0,-23,14,25,0,0,7);g.fill();g.restore();
 }
 if(phone){
  if(!back)drawChatPhone(hx2,hy2,lk.phone===2,tm,ac,glove,{nearX,farX,sv,lift:lk.phoneLift??1,armFar:acS});
  if(lk.phone===2){
   g.save();g.setTransform(M0);g.fillStyle='#1a1412';g.strokeStyle='#8d7252';g.lineWidth=.8;
   g.beginPath();g.roundRect(-9,hy-29,18,8,4);g.fill();g.stroke();
   for(let i=0;i<3;i++){g.fillStyle=i===Math.floor(tm*4)%3?'#aaf0ff':'#e0cba9';g.beginPath();g.arc((i-1)*4,hy-25,1,0,7);g.fill()}
   g.restore();
  }
 }
 if(mountFront){g.save();g.setTransform(mountTransform);mountFront();g.restore()}
 if(bagPose){
  g.save();g.setTransform(M0);
  drawBagProp(bagPose,tm);
  g.restore();
 }
 if(juggle){
  g.save();g.setTransform(M0);
  for(const {x,y,color,alpha} of juggle.balls){
   if(alpha<=0)continue;
   g.globalAlpha*=alpha;
   g.beginPath();g.arc(x,y,3.8,0,7);fs(color,1);
   g.beginPath();g.arc(x-1,y-1.3,1.15,0,7);g.fillStyle='#fff9';g.fill();
   g.globalAlpha/=alpha;
  }
  g.restore();
 }
 g.restore()}
// Behåll renderaren med chattposen när de nyare figurstilarna laddas.
const drawPhonePoseHero=drawHero;
function drawTypingDots(x,y,look,tm){
 g.save();g.translate(x,y-(look.mo?95:77));
 g.beginPath();g.roundRect(-12,-5,24,11,4);fs('#211923',1);
 for(let i=0;i<3;i++){
  const lift=Math.max(0,Math.sin(tm*11-i*1.35));
  g.fillStyle=lift>.55?'#bceaff':'#7893aa';g.beginPath();g.arc((i-1)*6,-2*lift,1.65,0,7);g.fill();
 }
 g.restore();
}
const BAG_CLOSE_TIME=.72;
function bagSearchPose(age,closing){
 const opened=age-(closing??0);
 const lift=poseEase(opened/.48)*(closing==null?1:1-poseEase(closing/BAG_CLOSE_TIME));
 const elapsed=Math.max(0,age-.55),cycle=1.55,phase=elapsed%cycle;
 const item=closing==null&&age>=.55?Math.floor(elapsed/cycle)%3:-1;
 const reach=item<0?0:poseEase((phase-.16)/.27)*(1-poseEase((phase-.99)/.31));
 const rummage=item<0?0:Math.sin(phase*34)*(1-poseEase(phase/.22));
 const swing=Math.sin(Math.PI*lift);
 const x=8-8*lift,y=-13-12*lift-6*swing;
 const propX=x+8+reach*19,propY=y-5-reach*20;
 return {x,y,lift,item,reach,rummage,propX,propY,hands:[[x-13*lift,y-3],
  [propX,propY+3+4*rummage]]};
}
function drawBagProp(pose,tm){
 const {x,y,lift,item,reach,rummage,propX,propY,id}=pose;
 g.save();g.translate(x,y);g.rotate(.26*(1-lift)+rummage*.045);g.scale(.3+.98*lift,.3+.98*lift);
 g.globalAlpha*=lift;
 g.beginPath();g.moveTo(-9,-5);g.quadraticCurveTo(-17,5,-12,16);
 g.quadraticCurveTo(0,23,12,16);g.quadraticCurveTo(17,5,9,-5);g.closePath();
 const cloth=g.createLinearGradient(-14,0,14,0);
 cloth.addColorStop(0,'#64412f');cloth.addColorStop(.45,'#bc8855');cloth.addColorStop(1,'#805136');
 fs(cloth,1.5);
 g.strokeStyle='#e2b87b';g.lineWidth=.85;g.setLineDash([1.5,1.4]);
 g.beginPath();g.moveTo(-8,3);g.quadraticCurveTo(-14,12,-7,16);g.stroke();g.setLineDash([]);
 g.beginPath();g.ellipse(0,-4,10,3.8,0,0,7);fs('#382624',1.4);
 g.strokeStyle='#d5a862';g.lineWidth=1.3;g.beginPath();g.moveTo(-11,1);g.quadraticCurveTo(0,5,11,1);g.stroke();
 g.restore();
 if((!id&&item<0)||reach<.13)return;
 g.save();g.translate(propX,propY);g.scale(1.38,1.38);g.globalAlpha*=poseEase(reach/.3);
 if(id){
  if(id===2){
   g.scale(.74,.74);
   drawEquipmentShield({sh:4},null,null,'#d9b670',tm,1,null);
  }else{
   g.font='16px sans-serif';g.textAlign='center';g.textBaseline='middle';
   g.fillText(menuGestureIcons[id-1],0,-1);
  }
 }else if(item===1){
  g.rotate(-1.3);g.scale(.56,.56);
  h2weapon('Svärd',0,{},tm,CL.krigare,null);
 }else{
  const rabbit=item===0,fur=rabbit?'#e7d6bc':'#77b3ce';
  if(rabbit){
   for(const ear of [-1,1]){
    g.beginPath();g.ellipse(ear*2.7,-8,2,6,ear*.19,0,7);fs(fur,.8);
   }
  }else{
   const flap=Math.sin(tm*18)*2;
   g.beginPath();g.ellipse(-5,2+flap,6,2.4,.4,0,7);fs('#4489a8',.8);
  }
  g.beginPath();g.ellipse(0,1,6.1,5.2,0,0,7);fs(fur,1);
  g.beginPath();g.arc(2,-3,4.2,0,7);fs(fur,1);
  g.fillStyle='#211921';g.beginPath();g.arc(3.6,-4,1,0,7);g.fill();
  if(!rabbit){g.beginPath();g.moveTo(5,-3);g.lineTo(9,-1);g.lineTo(5,0);g.closePath();fs('#e6ab55',.7)}
 }
 g.restore();
}
function drawBagHero(x,y,cls,race,look,tm,age,closing){
 const bagPose=bagSearchPose(age,closing);
 drawPhonePoseHero(x,y,cls,race,{...look,bagPose,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
const MENU_GESTURES={
 'Mest använt':{id:1,icon:'✦'},Hjälten:{id:2,icon:'🛡️'},Äventyr:{id:3,icon:'🧭'},
 'PvP och socialt':{id:4,icon:'⚔️'},'Yrken och belöningar':{id:5,icon:'🔨'},
 Verktyg:{id:6,icon:'🔧'},Övrigt:{id:7,icon:'✨'}
};
const menuGestureIcons=Object.values(MENU_GESTURES).map(({icon})=>icon);
const MENU_GESTURE_TIME=1.65;
function menuBagPose(id,age){
 const lift=poseEase(age/.28)*(1-poseEase((age-1.3)/.35));
 const reach=poseEase((age-.37)/.28)*(1-poseEase((age-1.03)/.26));
 const x=8-8*lift,y=-13-12*lift;
 const propX=x+6+reach*23,propY=y-3-reach*18;
 const rummage=Math.sin(age*32)*(1-poseEase((age-.31)/.17))*lift;
 return {id,x,y,lift,reach,rummage,propX,propY,hands:[[x-13*lift,y-3],[propX,propY+4+3*rummage]]};
}
function drawMenuHero(x,y,cls,race,look,tm,id,age){
 const motion=menuBagPose(id,age);
 drawPhonePoseHero(x,y,cls,race,{...look,bagPose:motion,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
function drawMapHero(x,y,cls,race,look,f,hurt,tm,age){
 const pose={...look,mapAge:Math.max(0,age),phone:0,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:''};
 drawPhonePoseHero(x,y,cls,race,pose,Math.cos(f)<0?Math.PI-.42:.42,0,0,0,hurt,false,tm,null);
}
const JUGGLE_CATCH_TIME=1;
function jugglePose(time,age){
 const hands=[[-13,-28],[13,-28]];
 const balls=['#ff7369','#ffd362','#75dbff'].map((color,i)=>{
  const phase=(Math.max(0,time)+i*1.6/3)%1.6;
  const side=phase<.8?-1:1,beat=phase%.8;
  const flight=Math.min(1,beat/.66);
  let x=side*(11-24*flight),y=-32-164*flight*(1-flight);
  if(age==null){
   if(beat>=.66){
    y+=3*Math.sin(Math.PI*(beat-.66)/.14);
    hands[side<0?1:0]=[x,y+4];
   }
   return {x,y,color,alpha:1};
  }
  const end=i===0?-13:13,catchAt=[.27,.41,.69][i];
  const pocket=poseEase((age-catchAt)/.23);
  if(age>=catchAt-.09&&age<catchAt+.23)hands[i===0?0:1]=[end*(1-.54*pocket),-28+14*pocket];
  const bounce=i===2?.44:0;
  if(age<bounce){
   const progress=poseEase(age/bounce);
   x*=1-progress;y+=(-66-y)*progress;
  }else if(age<catchAt){
   if(bounce){x=0;y=-66}
   const progress=(age-bounce)/(catchAt-bounce);
   x+=(end-x)*progress;
   y+=(-32-y)*progress**2;
   if(bounce)y-=8*Math.sin(Math.PI*progress);
  }else{
   x=end*(1-.54*pocket);y=-32+14*pocket;
  }
  return {x,y,color,alpha:1-pocket};
 });
 return {hands,balls};
}
function drawJugglingHero(x,y,cls,race,look,tm,started,returned){
 const juggle=jugglePose((returned??tm)-started,returned==null?null:tm-returned);
 drawPhonePoseHero(x,y,cls,race,{...look,juggle,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
function worldHeroLook(look){
 return look.m==null?look:{...look,m:undefined};
}
/* v546 · offline-markering (Robin 06:20): frusen/borttabbad peer far en
   streckad silhuettkontur runt figuren med varannan rod och gra
   streck, sa det syns att personen ar offline. peerOffline: away-flaggan
   (borttabbad) eller ingen presence pa 7 s. Stillastaende online
   skickar identisk presence dedupad till hjartslag var 5:e s, sa
   troeskeln maste ligga over 5 s; borttagning sker vid 20 s. */
function peerOffline(q){return !q.bot&&!q.dummy&&(!!q.lk?.away||(q.seenAt&&performance.now()-q.seenAt>7000))}
/* v626 · offline-randen borttagen helt (Robins val 2026-12-15
   15:21): ingen varningsrand och ingen gra toning pa offline/
   urtabbade peers langre, bara "· offline" i namnplattan.
   Silhuettmasken (v546/v551/v625) ar raderad; peers ritas som
   vanligt. */
function drawPeerHeroInner(q,tm){
 const look=worldHeroLook(q.lk);
 const ready=!q.dead&&!look.phone&&!look.map&&!look.fo&&!look.mo&&!look.sw&&!look.cc&&!look.gx&&!look.pb&&!look.sm&&look.rl==null&&!(q.swing>0);
 if(drawVaultArrival(q.vaultArrival,q.x,q.y,q.c,q.r,look,q.f,tm,ready&&!look.away))return;
 if(ready&&look.away){
  drawJugglingHero(q.x,q.y,q.c,q.r,look,tm,q.awayAt??tm);
  return;
 }
 if(!ready||Math.hypot(q.tx-q.backX,q.ty-q.backY)>2)q.backAt=null;
 if(q.backAt!=null&&tm-q.backAt<JUGGLE_CATCH_TIME){
  drawJugglingHero(q.x,q.y,q.c,q.r,look,tm,q.awayAt??q.backAt,q.backAt);
  return;
 }
 drawHero(q.x,q.y,q.c,q.r,look,q.f,q.wk,q.swing,q.spin||0,0,q.dead,tm,q);
}
function drawPeerHero(q,tm){drawPeerHeroInner(q,tm)}
function drawVaultMouth(opening,age){
 if(opening<=0)return 0;
 const width=29*opening,height=9*opening;
 const rim=g.createRadialGradient(0,3,1,0,3,36);
 rim.addColorStop(0,'#1a051a');rim.addColorStop(.58,'#671947');rim.addColorStop(1,'#e06a69');
 g.save();
 g.beginPath();g.ellipse(0,3,width,height,0,0,7);
 g.fillStyle=rim;g.fill();g.strokeStyle='#ffae91';g.lineWidth=1.5;g.stroke();
 g.globalAlpha*=opening*.75;
 for(let i=0;i<5;i++){
  const angle=i*2.4-age*4;
  g.fillStyle=i%2?'#f68c8e':'#ffe0ab';
  g.fillRect(Math.cos(angle)*width*1.1,3+Math.sin(angle)*height*1.4,1.6,1.6);
 }
 g.restore();
 return height;
}
function drawVaultArrival(arrival,x,y,cls,race,look,f,tm,ready){
 if(!arrival)return false;
 const age=tm-arrival.at;
 if(age<0||age>=VAULT_ARRIVAL_TIME)return false;
 const climb=poseEase((age-.12)/.77),land=poseEase((age-.89)/.2);
 const opening=poseEase(age/.18)*(1-poseEase((age-1.11)/.42));
 const closeEnough=Math.hypot(x-arrival.x,y-arrival.y)<14;
 if(!ready||!closeEnough)arrival.poseInterrupted=true;
 const poseActive=!arrival.poseInterrupted;
 g.save();g.translate(arrival.x,arrival.y);
 const height=drawVaultMouth(opening,-age);
 if(poseActive){
  const side=Math.cos(f)<0?-1:1;
  const grip=poseEase((age-.13)/.24)*(1-poseEase((age-.65)/.25));
  const transform=g.getTransform();
  const handAt=(px)=>{
   const py=5;
   return {x:transform.a*px+transform.c*py+transform.e,y:transform.b*px+transform.d*py+transform.f};
  };
  const brush=Math.sin(Math.PI*poseEase((age-1.02)/.43));
  const pose={...look,phone:0,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:'',
   rest:Math.max(.001,(1-land)*.66),vault:1,vaultRise:1,vaultBrush:brush,
   vaultGrip:grip>.03?[handAt(-side*(8+9*grip)),handAt(side*(8+9*grip))]:null};
  if(climb<1){g.beginPath();g.rect(-100,-160,200,163+height*.48);g.clip()}
  if(age>.17){
   const blend=poseEase((age-1.42)/.23);
   g.translate((x-arrival.x)*blend,(y-arrival.y)*blend+67*(1-climb)-4*Math.sin(Math.PI*land));
   g.rotate(side*(-.18*climb*(1-land)));
   const turn=(side<0?Math.PI-.42:.42)-f;
   const face=f+(1-blend)*Math.atan2(Math.sin(turn),Math.cos(turn));
   drawPhonePoseHero(0,0,cls,race,blend>.75?look:pose,face,0,0,0,0,false,tm,null);
  }
  if(age>1.06&&age<1.46){
   const dust=(age-1.06)/.4;
   g.fillStyle='#dbc3a1';g.globalAlpha*=.6*(1-dust);
   for(let i=0;i<4;i++){g.beginPath();g.arc(side*(9+i*3+dust*9),-25+i*2+9*dust,1.3,0,7);g.fill()}
  }
 }
 g.restore();
 return poseActive;
}
function drawHeroHelmet(shell,trim,flash,crest){
 g.save();
 g.beginPath();g.arc(0,0,11,Math.PI,0);g.lineTo(11,3);g.lineTo(-11,3);g.closePath();
 g.fillStyle=shell||'#9aa2ac';g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();
 g.fillStyle=trim||'#c9a26a';g.fillRect(-11,1,22,2.4);
 g.fillRect(-1.2,-11,2.4,12);
 if(crest){g.strokeStyle=crest;g.lineWidth=2.4;g.beginPath();g.arc(0,-2,12.5,Math.PI*1.08,Math.PI*1.92);g.stroke()}
 g.restore();
}
function drawLostPeer(q,age,tm){
 const opening=poseEase(age/.25)*(1-poseEase((age-2.32)/.38));
 const fall=poseEase((age-.19)/.32);
 const pull=.26*poseEase((age-.52)/.36)+.74*poseEase((age-1.11)/.55);
 g.save();g.translate(q.x,q.y);
 const height=drawVaultMouth(opening,age);
 {const lk={...worldHeroLook(q.look),au:null,wg:0,pe:null,away:0};
  g.save();g.globalAlpha*=Math.max(0,.95*(1-age/VAULT_EXIT_TIME));
  drawHero(0,0,q.cls,q.race,lk,q.face,0,0,0,0,false,tm,null);
  g.restore();}
 const helmet=q.look.h==='Hjälm',dropAt=1.13;
 const dx=Math.cos(q.face)<0?-1:1;
 const grip=poseEase((age-.42)/.24)*(1-poseEase((age-1.22)/.32));
 const transform=g.getTransform();
 const handAt=(side)=>{
  const x=side*dx*(9+8*grip),y=5+4*(1-grip);
  return {x:transform.a*x+transform.c*y+transform.e,y:transform.b*x+transform.d*y+transform.f};
 };
 if(pull<1){
  const look={...worldHeroLook(q.look),phone:0,bag:0,map:0,menuAct:null,typing:0,away:0,rest:fall, vault:1,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:'',au:null,wg:0,wt:0,st:0,gl:0,pe:null,cp:null,ins:0};
  if(helmet&&age>=dropAt)look.h=null;
  g.save();
  g.beginPath();g.rect(-100,-160,200,163+height*.48);g.clip();
  if(grip>.02)look.vaultGrip=[handAt(-1),handAt(1)];
  g.translate(dx*(5*fall-5*pull),3*fall+74*pull);
  g.rotate(dx*(-.29*fall+.35*pull));
  drawPhonePoseHero(0,0,q.cls,q.race,look,dx<0?Math.PI-.33:.33,0,0,0,0,false,tm,null);
  g.restore();
 }
 if(helmet&&age>=dropAt&&age<2.31){
  const elapsed=age-dropAt,bounce=(elapsed-.61)/.3;
  const drop=poseEase((elapsed-.92)/.32);
  const y=elapsed<.61?-29+31*(elapsed/.61)**2:2-12*Math.sin(Math.PI*Math.min(1,bounce))+25*drop;
  const set=SETC[q.look.set],shell=set?set.a:'#9aa2ac',trim=set?(set.t||CL[q.cls]?.col):q.look.hr>=1?RAR[q.look.hr]?.c:null;
  g.save();g.beginPath();g.rect(-100,-160,200,164+height*.55);g.clip();
  g.translate(13*(1-drop),y);g.rotate(.24+elapsed*2.2);g.scale(.83,.83);
  drawHeroHelmet(shell,trim,0,q.look.set==='g'?trim:null);
  g.restore();
 }
 g.restore();
}
/* Jättedraken (världsboss) i 18 vinklar (Robin 2026-12-15, familj 5):
   samma projektion som monster familj 1–4 — blickriktningen kvantiseras
   till 18 steg à 20°, delarna (lon framåt/lat sidled/h höjd, mark-
   kompression 0,45) djupsorteras, ögon bara mot betraktaren.
   Svävande som förut (inga ben), vingflax + eldandning behållna. */
function drawDragon(m,tm,fl){
 const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),w=Math.sin(tm*3),hov=w*4;
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*.45-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const hw=(a,b)=>Math.hypot(a*cf,b*sf);
 const c=fl?'#fff':'#8a1a2a',cd=fl?'#fff':'#5a0e18',cl=fl?'#fff':'#96222f',bone=fl?'#fff':'#e8d8b0';
 g.save();g.translate(m.x,m.y);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,4,hw(70,52),18,0,0,7);g.fill();
 g.translate(0,-hov);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(p[0],p[1],Math.abs(rx),Math.abs(ry),0,0,7);g.fill()};
 const seg=(a,b,wd,col)=>{g.strokeStyle=col;g.lineCap='round';g.lineWidth=wd;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* vingar på ryggsidan: bakom kroppen framifrån, täcker den bakifrån */
 for(const sd of[-1,1])part(D(-12,sd*55),()=>{
  const flap=w*16,pts=[[-2,sd*12,58],[-24,sd*62,104+flap],[-42,sd*112,66+flap*.6],
   [-48,sd*88,62],[-40,sd*96,42],[-46,sd*62,50],[-34,sd*40,40],[-16,sd*16,44]]
   .map(p=>P(p[0],p[1],p[2]));
  g.fillStyle=cd;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  g.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);
  for(let i=3;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);
  g.closePath();g.fill();
  seg(pts[0],pts[2],5,cd);
  tri(P(-42,sd*112,66+flap*.6),P(-50,sd*120,80+flap*.6),P(-36,sd*106,64+flap*.6),bone); /* vingklo */
 });
 /* svans med spade */
 part(D(-70,0),()=>{
  const sway=Math.sin(tm*2.2)*7;
  seg(P(-42,0,40),P(-76,sway*.6,30+w*5),12,c);
  seg(P(-76,sway*.6,30+w*5),P(-102,sway,46+w*6),8,c);
  tri(P(-100,sway,40+w*6),P(-116,sway,52+w*6),P(-98,sway,54+w*6),cd);
 });
 /* kropp + buk + ryggtaggar */
 part(0,()=>{
  seg(P(-38,0,42),P(34,0,44),47,c);
  ell(P(30,0,43),hw(24,20),23,c);            /* bringa */
  ell(P(-34,0,42),hw(22,18),21,c);           /* bakdel */
  seg(P(-28,0,31),P(28,0,32),17,cl);         /* buk */
  for(let i=0;i<6;i++){const lon=-36+i*14;   /* ryggtaggar */
   tri(P(lon-5,0,62),P(lon,0,74),P(lon+6,0,62),cd)}
 });
 /* hals + huvud */
 part(D(70,0)+1,()=>{
  seg(P(34,0,48),P(70,0,70),33,c);           /* hals */
  seg(P(44,0,42),P(72,0,62),18,cl);          /* halsbuk */
  const order=D(76,7)<D(76,-7)?[1,-1]:[-1,1];
  const hornD=sd=>tri(P(78,sd*6,84),P(64,sd*10,100),P(86,sd*5,82),bone);
  hornD(order[0]);
  ell(P(84,0,76),hw(19,14),14,c);            /* skalle */
  hornD(order[1]);
  ell(P(99,0,72),hw(12,8.5),8.5,c);          /* nosparti */
  ell(P(96,0,65),hw(10,6.5),4.5,cd);         /* underkäke */
  for(const sd of[-1,1]){                    /* betar */
   tri(P(102,sd*5,68),P(104,sd*5,60),P(106,sd*5,68),bone);
   tri(P(94,sd*6,64),P(95,sd*6,71),P(97,sd*6,64),bone);}
  if(D(108,0)>-4)ell(P(108,0,74),hw(3.5,2.6),2.4,'#2a060c'); /* nos */
  for(const sd of[-1,1])if(D(90,sd*8)>-2){   /* ögon mot betraktaren */
   const e=P(90,sd*8,80);g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=10;
   g.fillRect(e[0]-2,e[1]-1.5,4,3);g.shadowBlur=0;}
  if(Math.sin(tm*1.7)>.85){                  /* eldandning längs blickriktningen */
   g.fillStyle='rgba(255,140,40,.8)';g.beginPath();
   const a=P(106,0,70),b=P(162,-18,86),c2=P(162,18,54);
   g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill();
   g.fillStyle='rgba(255,210,90,.85)';g.beginPath();
   const b2=P(146,-9,80),c3=P(146,9,60);
   g.moveTo(a[0],a[1]);g.lineTo(b2[0],b2[1]);g.lineTo(c3[0],c3[1]);g.closePath();g.fill();}
 });
 parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn();
 g.restore();
}
/* Monster i 18 vinklar (Robin 2026-12-15): icke-humanoida basmonster
   (gast, frostvarg, lavagolem, skorpion, stormörn) projiceras i 20°-steg
   med djupsorterade delar i stället för bara vänster/höger-flip.
   Koordinater: lon = framåt längs blickriktningen, lat = sidled, h = höjd.
   Skärm: x = lon·cos f − lat·sin f, y = (lon·sin f + lat·cos f)·0,45 − h.
   Djup D = lon·sin f + lat·cos f (större = närmare betraktaren). */
function drawMob18(m,tm,col,fl,w){
 const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const F=fl?'#ffffff':col,DK=fl?'#e8e8e8':shadeC(col,-.3),LT=fl?'#ffffff':shadeC(col,.28);
 const atk=m.lunge>0?1:0,ph=tm*9+(m.ph||0);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,c,rot)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,rot||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col2)=>{g.fillStyle=col2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* bossvingar bakom kroppen, projicerade i sidled */
 if((m.boss&&!m.raidb)||(m.raidb&&m.st===3))for(const sd of [-1,1])part(-9,()=>{
  g.fillStyle=fl?'#fff':'#3a0610';const a=P(-4,sd*8,30),b=P(-10,sd*36,52+w*3),c2=P(-6,sd*42,20),d=P(-4,sd*24,28);
  g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill()});
 if(m.t===2){ /* gast */
  const hov=-8+w*3,bob=Math.sin(tm*2.4+(m.ph||0))*1.5;
  g.translate(0,hov+bob);
  for(const sd of [-1,1])part(D(0,sd*10),()=>{ /* dimmiga armar */
   g.globalAlpha=.55;seg(P(0,sd*8,19),P(6+atk*5,sd*13,14+Math.sin(ph+sd)*2),4,F);g.globalAlpha=1});
  part(0,()=>{
   const hw=11*(.5+.5*Math.abs(sf)),topY=-36,hemY=-3;
   g.globalAlpha=.78;g.fillStyle=F;g.beginPath();
   g.moveTo(-hw,hemY);
   g.lineTo(-hw,topY+hw);
   g.quadraticCurveTo(-hw,topY,0,topY);
   g.quadraticCurveTo(hw,topY,hw,topY+hw);
   g.lineTo(hw,hemY);
   for(let i=4;i>=0;i--){const x=-hw+i*(hw*2/4);g.lineTo(x,hemY+((i%2)?-3.5:0)+Math.sin(ph+i*1.3)*1.2)}
   g.closePath();g.fill();g.globalAlpha=1;
   /* ansikte bara mot betraktaren; i profil ett öga vid framkanten */
   const ec=m.raidb&&m.st===1?'#ffffff':'#0a1240';
   if(sf>-.2)for(const sd of [-1,1]){
    const ex=cf*4.5+sd*3.8*Math.abs(sf);
    if(Math.abs(ex)<hw-1.5)ell([ex,-25],2.4,3.4,ec)}
   if(sf>.55)ell([cf*4.5,-19],2,atk?3.2:2.2,ec);
   if(m.raidb&&m.st===1){g.fillStyle='#bfe8ff';
    g.beginPath();g.moveTo(-8,topY+4);g.lineTo(-4,topY-7);g.lineTo(0,topY+2);
    g.lineTo(4,topY-7);g.lineTo(8,topY+4);g.closePath();g.fill()}
  });
 }
 else if(m.t===4){ /* frostvarg */
  const sw2=Math.sin(ph),lift=Math.max(0,Math.cos(ph));
  for(const [lon,lat,off] of [[10,-4.5,0],[10,4.5,Math.PI],[-10,-4.5,Math.PI],[-10,4.5,0]])
   part(D(lon,lat),()=>{const s=Math.sin(ph+off),lf=Math.max(0,Math.cos(ph+off))*3;
    seg(P(lon,lat,12),P(lon+s*4,lat,lf),3.6,D(lon,lat)<0?DK:F);
    ell(P(lon+s*4+1.5,lat,lf+.8),2.6,1.4,D(lon,lat)<0?DK:F)});
  part(D(-16,0),()=>{ /* svans */
   g.strokeStyle=F;g.lineCap='round';g.lineWidth=4;g.beginPath();
   const a=P(-14,0,17),b=P(-22,Math.sin(ph*.5)*2,20),c2=P(-24,Math.sin(ph*.5)*3,27);
   g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.stroke();
   circ(c2,2.6,LT)});
  part(0,()=>{ /* kropp: kapsel bröst–höft + buk */
   seg(P(-11,0,15),P(11,0,15),15,F);
   seg(P(-8,0,11),P(9,0,11),8,LT);
   circ(P(12,0,16),8,F); /* mankfluff */
   for(let i=0;i<4;i++){const lon=-8+i*5.5; /* frosttaggar längs ryggen */
    tri(P(lon-2,0,21),P(lon,0,27),P(lon+2.5,0,21),LT)}
  });
  const hl=17+atk*4;
  part(D(hl,0)+.5,()=>{ /* huvud */
   for(const sd of [-1,1])if(D(hl,sd*3.5)<D(hl,0))tri(P(hl-3,sd*3.5,25),P(hl-1,sd*3.5,32),P(hl+2,sd*3.5,25),DK);
   circ(P(hl,0,21),6.8,F);
   ell(P(hl+6,0,19),5,3.6,LT); /* nos */
   circ(P(hl+10.5,0,20),1.8,'#1a2430');
   if(atk){g.fillStyle='#7a1a22';const j=P(hl+6,0,15.5);ell(j,4,2.2,'#7a1a22');
    g.fillStyle='#fff';for(let i=0;i<3;i++){const tp=P(hl+4+i*2.6,0,17.6);tri([tp[0]-1,tp[1]],[tp[0]+1,tp[1]],[tp[0],tp[1]+2.6],'#fff')}}
   for(const sd of [-1,1])if(D(hl,sd*3.5)>D(hl,0))tri(P(hl-3,sd*3.5,25),P(hl-1,sd*3.5,32),P(hl+2,sd*3.5,25),F);
   for(const sd of [-1,1])if(D(hl+3,sd*3.8)>2)circ(P(hl+3,sd*3.8,23),1.5,'#4fb6ff');
  });
 }
 else if(m.t===5){ /* lavagolem */
  for(const sd of [-1,1])part(D(0,sd*6),()=>{ /* ben + fötter */
   const s=Math.sin(ph+(sd>0?Math.PI:0))*3;
   seg(P(s,sd*6,13),P(s,sd*6,2),8.5,D(0,sd*6)<0?DK:F);
   ell(P(s+2,sd*6,1.5),5,2.2,D(0,sd*6)<0?DK:F)});
  for(const sd of [-1,1])part(D(0,sd*16),()=>{ /* armar med stenknogar */
   const s=atk?0:Math.sin(ph+(sd>0?0:Math.PI))*3,fl2=atk?9:0,fh=atk?8:14;
   seg(P(0,sd*14,34),P(s*.5+fl2*.5,sd*17,24),9,D(0,sd*16)<0?DK:F);
   seg(P(s*.5+fl2*.5,sd*17,24),P(s+fl2,sd*16,fh),8,D(0,sd*16)<0?DK:F);
   circ(P(s+fl2,sd*16,fh-2),6,D(0,sd*16)<0?DK:F);
   g.strokeStyle='#ff7a1e';g.lineWidth=1.6;const fp=P(s+fl2,sd*16,fh-2);
   g.beginPath();g.moveTo(fp[0]-3,fp[1]-2);g.lineTo(fp[0]+1,fp[1]+1);g.lineTo(fp[0]+4,fp[1]-3);g.stroke()});
  part(0,()=>{ /* torso: bred fram/bak, smal i profil */
   const hw=14*(.55+.45*Math.abs(sf));
   const tl=P(0,-14,38),tr=P(0,14,38),br=P(0,11,12),bl=P(0,-11,12);
   const cx=(tl[0]+tr[0])/2;
   g.fillStyle=F;g.beginPath();
   g.moveTo(cx-hw,tl[1]);g.lineTo(cx+hw,tr[1]);g.lineTo(cx+hw*.8,br[1]);g.lineTo(cx-hw*.8,bl[1]);
   g.closePath();g.fill();
   g.fillStyle=fl?'#fff':shadeC(col,.14);g.beginPath(); /* axelplatta */
   g.moveTo(cx-hw,tl[1]);g.lineTo(cx+hw,tl[1]);g.lineTo(cx+hw*.9,tl[1]+5);g.lineTo(cx-hw*.9,tl[1]+5);
   g.closePath();g.fill();
   if(Math.abs(sf)>.25){ /* lavsprickor på framsidan, svagare bakifrån */
    g.strokeStyle=sf>0?'#ff7a1e':'rgba(255,122,30,.45)';g.lineWidth=2;g.beginPath();
    const cl2=p=>[Math.max(cx-hw*.78,Math.min(cx+hw*.78,p[0])),p[1]];
    const a=cl2(P(7,-6,32)),b=cl2(P(7,0,24)),c2=cl2(P(7,6,29)),d=cl2(P(7,-3,17)),e=cl2(P(7,4,15));
    g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);
    g.moveTo(d[0],d[1]);g.lineTo(e[0],e[1]);g.stroke();
    circ(b,2.4,'#ffd34d')}
  });
  part(D(0,0)+.5,()=>{ /* huvudblock */
   const hw=8*(.55+.45*Math.abs(sf)),hc=P(atk*2,0,44);
   g.fillStyle=F;g.beginPath();g.roundRect(hc[0]-hw,hc[1]-7,hw*2,14,3);g.fill();
   g.fillStyle=DK;g.fillRect(hc[0]-hw,hc[1]-7,hw*2,3.5); /* ögonbrynsskugga */
   if(sf>-.2)for(const sd of [-1,1]){const ex=hc[0]+cf*4+sd*3.4*Math.abs(sf);
    if(Math.abs(ex-hc[0])<hw-1.4){g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=6;
    g.fillRect(ex-1.6,hc[1]-1.2,3.2,2.4);g.shadowBlur=0}}
   if(sf>.55){g.strokeStyle='#2a1408';g.lineWidth=2;const mo=P(7,0,40);
    g.beginPath();g.moveTo(mo[0]-4,mo[1]);g.lineTo(mo[0]+4,mo[1]);g.stroke()}
  });
 }
 else if(m.t===7){ /* skorpion */
  for(const sd of [-1,1])for(let i=0;i<3;i++){const lon=-8+i*8;
   part(D(lon,sd*12),()=>{const s=Math.sin(ph+i*2.1+(sd>0?Math.PI:0))*2.5;
    seg(P(lon,sd*6,8),P(lon+s,sd*13,11),2.6,D(lon,sd*12)<0?DK:F);
    seg(P(lon+s,sd*13,11),P(lon+s+1,sd*16,0),2.2,D(lon,sd*12)<0?DK:F)})}
  const tailD=D(-16,0);
  part(tailD,()=>{ /* svans över ryggen med gadd */
   const pts=[[-12,10],[-19,15],[-21,24],[-15,32],[-8+(atk?7:0),atk?26:34]];
   g.strokeStyle=F;g.lineCap='round';
   for(let i=0;i<pts.length-1;i++){g.lineWidth=5-i*.7;g.beginPath();
    const a=P(pts[i][0],0,pts[i][1]),b=P(pts[i+1][0],0,pts[i+1][1]);
    g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
   const tip=P(pts[4][0],0,pts[4][1]);
   tri([tip[0]-2,tip[1]-2],[tip[0]+2,tip[1]-2],[tip[0]+(atk?5:1),tip[1]+6],'#7dd04a');
   circ(tip,2.4,'#7dd04a')});
  part(0,()=>{ /* kropp med segment */
   seg(P(-12,0,9),P(10,0,9),13,F);
   seg(P(-9,0,12),P(8,0,12),7,LT);
   g.strokeStyle=DK;g.lineWidth=1.6;
   for(let i=0;i<3;i++){const a=P(-6+i*6,-5,13),b=P(-6+i*6,5,13);
    g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-3,b[0],b[1]);g.stroke()}
   for(const sd of [-1,1])if(D(12,sd*2.5)>1)circ(P(12,sd*2.5,12),1.3,'#1a1208');
  });
  for(const sd of [-1,1])part(D(16,sd*10),()=>{ /* klor */
   const snap=atk?3:0;
   seg(P(9,sd*6,9),P(16,sd*10,10),4.5,D(16,sd*10)<0?DK:F);
   const c0=P(19+snap,sd*11,11);
   ell(c0,6,4.4,D(16,sd*10)<0?DK:LT,Math.atan2(sf*K,cf));
   tri(P(23+snap,sd*13,13),P(29+snap,sd*14,15),P(24+snap,sd*11,11),F);
   tri(P(23+snap,sd*9,9),P(29+snap,sd*8,7),P(24+snap,sd*11,11),F)});
 }
 else if(m.t===9){ /* stormörn */
  const hov=-16+w*4,flap=Math.sin(tm*10+(m.ph||0));
  g.translate(0,hov);
  for(const sd of [-1,1])part(D(-2,sd*18),()=>{ /* vingar */
   const tip=P(-6,sd*31,24+flap*9),mid=P(-2,sd*17,27+flap*6),base=P(2,sd*4,22);
   g.fillStyle=D(-2,sd*18)<0?DK:F;g.beginPath();
   g.moveTo(base[0],base[1]);g.quadraticCurveTo(mid[0],mid[1]-6,tip[0],tip[1]);
   const sc1=P(-8,sd*20,18+flap*5),sc2=P(-6,sd*10,17);
   g.quadraticCurveTo(sc1[0],sc1[1],sc2[0],sc2[1]);
   g.quadraticCurveTo(P(-3,sd*5,16)[0],P(-3,sd*5,16)[1],base[0],base[1]);
   g.closePath();g.fill();
});
  part(D(-13,0),()=>{ /* stjärtfjädrar */
   for(let i=-2;i<=2;i++)tri(P(-8,i*2,20),P(-17,i*4.5,16-Math.abs(i)),P(-9,i*3.4,17),i%2?DK:F)});
  part(0,()=>{ /* kropp */
   seg(P(-8,0,20),P(8,0,21),11,F);
   seg(P(-4,0,17),P(7,0,17),6,LT);
   if(atk)for(const sd of [-1,1]){ /* klor framåt vid attack */
    seg(P(4,sd*3,16),P(11,sd*5,10),2.4,'#d9a441');
    tri(P(11,sd*5,10),P(15,sd*6,7),P(12,sd*4,9),'#2a2018')}
  });
  part(D(11,0)+.5,()=>{ /* huvud + näbb + tofs */
   for(let i=-1;i<=1;i++)tri(P(8,i*2,27),P(5,i*3,33),P(11,i*2,27),LT);
   circ(P(11,0,24),5.2,F);
   tri(P(14,-2,25),P(21,0,23),P(14,2,21),'#d9a441');
   for(const sd of [-1,1])if(D(13,sd*3)>1)circ(P(13,sd*3,25.5),1.4,'#1a1010');
  });
 }
 else if(m.t===10){ /* vit orm med armar och faraos hatt (Robin) */
  part(D(-14,0),()=>{g.strokeStyle=F;g.lineCap='round';for(let i=0;i<4;i++){g.lineWidth=9-i*1.6;g.beginPath();const a=P(-6-i*6,Math.sin(ph+i*1.4)*4,5),b=P(-12-i*6,Math.sin(ph+(i+1)*1.4)*4,4);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
  part(0,()=>{seg(P(-8,0,6),P(2,0,16),13,F);seg(P(2,0,16),P(6,0,30),10,F);seg(P(-4,0,8),P(4,0,24),6,LT);
   g.strokeStyle='rgba(180,160,110,.7)';g.lineWidth=1.4;for(let i=0;i<3;i++){g.beginPath();const a=P(0+i*2,-5,14+i*6),b=P(0+i*2,5,14+i*6);g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+3,b[0],b[1]);g.stroke()}});
  for(const sd of [-1,1])part(D(4,sd*12),()=>{const s=Math.sin(ph+(sd>0?0:Math.PI))*3,fl2=atk?8:0;
   seg(P(4,sd*5,26),P(8+s*.5+fl2*.5,sd*12,20),4.6,D(4,sd*12)<0?DK:F);
   seg(P(8+s*.5+fl2*.5,sd*12,20),P(10+s+fl2,sd*13,13),4,D(4,sd*12)<0?DK:F);
   circ(P(10+s+fl2,sd*13,12),3.4,D(4,sd*12)<0?DK:F)});
  part(D(8,0)+.5,()=>{ell(P(8,0,36),8,6.4,F);ell(P(14,0,34),5.4,3.8,LT);
   if(atk){g.strokeStyle='#c22';g.lineWidth=1.8;const tp=P(19,0,33);g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0]+cf*6,tp[1]+2);g.moveTo(tp[0]+cf*6,tp[1]+2);g.lineTo(tp[0]+cf*9,tp[1]-1);g.moveTo(tp[0]+cf*6,tp[1]+2);g.lineTo(tp[0]+cf*9,tp[1]+5);g.stroke();
    g.fillStyle='#fff';for(const sd of [-1,1]){const tp2=P(16,sd*2.4,31);tri([tp2[0]-1.4,tp2[1]],[tp2[0]+1.4,tp2[1]],[tp2[0],tp2[1]+4],'#fff')}}
   for(const sd of [-1,1])if(D(11,sd*3.6)>1)circ(P(11,sd*3.6,38),1.7,'#d9a441');
   /* faraos hatt: blå/guld nemes med uraeus */
   const hc=P(6,0,42);g.fillStyle='#2d5aa8';g.beginPath();g.moveTo(hc[0]-9,hc[1]+2);g.lineTo(hc[0]+9,hc[1]+2);g.lineTo(hc[0]+12,hc[1]+16);g.lineTo(hc[0]+5,hc[1]+16);g.lineTo(hc[0],hc[1]+4);g.lineTo(hc[0]-5,hc[1]+16);g.lineTo(hc[0]-12,hc[1]+16);g.closePath();g.fill();
   g.fillStyle='#ffd34d';for(let i=-2;i<=2;i++)g.fillRect(hc[0]+i*4-1.2,hc[1]+2,2.4,13);
   circ([hc[0]+cf*7,hc[1]-2],2.6,'#ffd34d');circ([hc[0]+cf*7,hc[1]-5],1.7,'#ffd34d')});
 }
 else if(m.t===11){ /* sfinxvakt: lejonkropp, faraohuvud */
  for(const [lon,lat,off] of [[10,-5,0],[10,5,Math.PI],[-10,-5,Math.PI],[-10,5,0]])
   part(D(lon,lat),()=>{const s=Math.sin(ph+off),lf=Math.max(0,Math.cos(ph+off))*2.5;
    seg(P(lon,lat,13),P(lon+s*3,lat,lf),5,D(lon,lat)<0?DK:F);ell(P(lon+s*3+2,lat,lf+1),3.6,1.8,D(lon,lat)<0?DK:F)});
  part(D(-16,0),()=>{g.strokeStyle=F;g.lineCap='round';g.lineWidth=4;g.beginPath();const a=P(-14,0,16),b=P(-22,Math.sin(ph*.5)*2,22);g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],b[0],b[1]-6);g.stroke();circ([b[0],b[1]-7],3,DK)});
  part(0,()=>{seg(P(-11,0,16),P(11,0,16),17,F);seg(P(-8,0,12),P(9,0,12),9,LT);circ(P(12,0,18),9,F)});
  part(D(15,0)+.5,()=>{const hp=P(15,0,28);circ(hp,7.6,fl?'#fff':'#d8b26e');
   const hc=[hp[0],hp[1]-6];g.fillStyle='#2d5aa8';g.beginPath();g.moveTo(hc[0]-8,hc[1]);g.lineTo(hc[0]+8,hc[1]);g.lineTo(hc[0]+11,hc[1]+15);g.lineTo(hc[0]+4,hc[1]+15);g.lineTo(hc[0],hc[1]+3);g.lineTo(hc[0]-4,hc[1]+15);g.lineTo(hc[0]-11,hc[1]+15);g.closePath();g.fill();
   g.fillStyle='#ffd34d';for(let i=-1;i<=1;i++)g.fillRect(hc[0]+i*5-1.2,hc[1],2.4,13);
   for(const sd of [-1,1])if(D(17,sd*3.4)>1)circ(P(17,sd*3.4,29),1.5,'#1a1208')});
 }
 else if(m.t===12){ /* faraopräst */
  part(0,()=>{const hw=11*(.55+.45*Math.abs(sf));g.fillStyle=F;g.beginPath();g.moveTo(-hw,0);g.lineTo(-hw*.7,-30);g.lineTo(hw*.7,-30);g.lineTo(hw,0);g.closePath();g.fill();
   g.fillStyle='#ffd34d';g.fillRect(-hw*.7,-30,hw*1.4,4);g.fillRect(-2,-26,4,24)});
  for(const sd of [-1,1])part(D(2,sd*11),()=>{seg(P(0,sd*8,26),P(6+(atk?6:0),sd*12,16),4.6,D(2,sd*11)<0?DK:F);circ(P(6+(atk?6:0),sd*12,15),3.2,D(2,sd*11)<0?DK:F)});
  part(D(2,0)+.5,()=>{circ(P(2,0,38),6.8,fl?'#fff':'#d8a878');
   const hc=P(2,0,44);g.fillStyle='#7a1a2a';g.beginPath();g.moveTo(hc[0]-7,hc[1]+2);g.lineTo(hc[0]+7,hc[1]+2);g.lineTo(hc[0]+5,hc[1]-11);g.lineTo(hc[0]-5,hc[1]-11);g.closePath();g.fill();
   g.fillStyle='#ffd34d';g.fillRect(hc[0]-7,hc[1],14,3);circ([hc[0],hc[1]-13],2.4,'#ffd34d');
   for(const sd of [-1,1])if(D(4,sd*3)>1)circ(P(4,sd*3,39),1.4,'#1a0a1a')});
 }
 parts.sort((a,b)=>a[0]-b[0]);for(const [,fn] of parts)fn();
}
function drawMob(m,tm){if(m.ev)invSmoke(m.x,m.y,m.r*1.6,tm);if(m.wb){drawDragon(m,tm,m.hit>0);return}const b=MT[m.t],fl=m.hit>0,col=m.tint||(m.raidb?['#e8e1cf','#bfe8ff','#8a5acf','#b3122a'][m.st||0]:b.col);g.save();g.translate(m.x,m.y);const s=m.r/MT[m.t].r*(m.t===3?1.3:1);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,2,m.r,m.r*.38,0,0,7);g.fill();
 if(m.el){g.strokeStyle=m.rare?'#ff8a1e':'#f2d04a';g.lineWidth=2;g.beginPath();g.ellipse(0,2,m.r+5,m.r*.45+3,0,0,7);g.stroke()}
 if(m.db&&(m.db.freeze||m.db.stun)){g.strokeStyle=m.db.freeze?'#bfe8ff':'#ffd34d';g.lineWidth=2;g.beginPath();g.ellipse(0,-m.r*1.2,m.r*.9,m.r*1.4,0,0,7);g.stroke()}
 g.scale(s,s);const L=faceX(m)<m.x?-1:1,w=Math.sin(tm*7+m.ph);
 const _n18=(m.t===2||m.t===4||m.t===5||m.t===7||m.t===9||m.t>=10)&&!(typeof SETG!=='undefined'&&SETG.oldFig);
 const _f18=_n18?Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/(Math.PI/9))*(Math.PI/9):0;
 const lg=m.lunge>0?(_n18?Math.cos(_f18)*6:L*6):0;g.translate(lg,m.lunge>0&&_n18?Math.sin(_f18)*2.7:0);
 if(_n18){drawMob18(m,tm,col,fl,w);
  if(m.rare&&!m.raidb){g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(-6,-58);g.lineTo(-3,-64);g.lineTo(0,-59);g.lineTo(3,-64);g.lineTo(6,-58);g.fill()}
  g.restore();return}
 if((m.boss&&!m.raidb)||(m.raidb&&m.st===3)){g.fillStyle=fl?'#fff':'#3a0610';for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*8,-30);g.quadraticCurveTo(sd*34,-52+w*3,sd*40,-22);g.lineTo(sd*26,-30);g.lineTo(sd*30,-14);g.closePath();g.fill()}}
 const F=fl?'#fff':col;
 if(m.t===0){g.strokeStyle=F;g.lineWidth=3;g.beginPath();g.moveTo(-4,0);g.lineTo(-3,-12+w);g.moveTo(4,0);g.lineTo(3,-12-w);g.moveTo(0,-12);g.lineTo(0,-28);g.stroke();
  g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-7,-24+i*4);g.lineTo(7,-24+i*4);g.stroke()}g.beginPath();g.moveTo(-2,-26);g.lineTo(L*14,-20+w*2);g.stroke();
  g.fillStyle=F;g.beginPath();g.arc(0,-34,7,0,7);g.fill();g.fillStyle='#1a0a0a';g.fillRect(-4,-36,3,3);g.fillRect(1,-36,3,3);if(m.raidb){g.fillStyle='#d9a441';g.beginPath();g.moveTo(-7,-40);g.lineTo(-4,-48);g.lineTo(0,-42);g.lineTo(4,-48);g.lineTo(7,-40);g.fill()}}
 else if(m.t===1||m.t===8){g.fillStyle=fl?'#fff':m.t===8?'#2a5a5a':'#3d4a2b';g.fillRect(-6,-10,5,10);g.fillRect(1,-10,5,10);g.fillStyle=F;g.beginPath();g.ellipse(L*2,-20,11,13,L*.3,0,7);g.fill();
  g.strokeStyle=F;g.lineWidth=4;g.beginPath();g.moveTo(L*4,-24);g.lineTo(L*18,-20+w*2);g.moveTo(L*2,-18);g.lineTo(L*16,-14-w*2);g.stroke();g.beginPath();g.arc(L*7,-35,7,0,7);g.fill();g.fillStyle=m.t===8?'#bfe8ff':'#ffe14d';g.fillRect(L*9-1,-37,2.5,2.5);if(m.t===8){g.strokeStyle='#3f8f4f';g.lineWidth=2;g.beginPath();g.moveTo(-6,-26);g.lineTo(-8,-10);g.stroke()}}
 else if(m.t===2){g.translate(0,-8+w*3);g.globalAlpha=.75;g.fillStyle=F;g.beginPath();g.moveTo(-11,4);for(let i=0;i<=4;i++)g.lineTo(-11+i*5.5,(i%2?-2:4)+w);g.lineTo(11,-20);g.arc(0,-22,11,0,Math.PI,true);g.closePath();g.fill();g.globalAlpha=1;g.fillStyle=m.raidb&&m.st===1?'#ffffff':'#0a1240';g.beginPath();g.ellipse(-4,-24,2.5,3.5,0,0,7);g.ellipse(4,-24,2.5,3.5,0,0,7);g.fill();if(m.raidb&&m.st===1){g.fillStyle='#bfe8ff';g.beginPath();g.moveTo(-9,-30);g.lineTo(-5,-42);g.lineTo(0,-32);g.lineTo(5,-42);g.lineTo(9,-30);g.fill()}}
 else if(m.t===4){g.fillStyle=F;g.beginPath();g.ellipse(0,-14,16,8,0,0,7);g.fill();g.fillRect(-12,-10,3,10+w);g.fillRect(-5,-10,3,10-w);g.fillRect(4,-10,3,10+w);g.fillRect(10,-10,3,10-w);
  g.beginPath();g.ellipse(L*16,-20,7,6,0,0,7);g.fill();g.beginPath();g.moveTo(L*13,-25);g.lineTo(L*15,-31);g.lineTo(L*18,-25);g.fill();g.fillStyle='#4fb6ff';g.fillRect(L*19-1,-22,2.5,2.5);g.strokeStyle=F;g.lineWidth=3;g.beginPath();g.moveTo(-L*15,-16);g.quadraticCurveTo(-L*24,-20+w*3,-L*22,-26);g.stroke()}
 else if(m.t===5){g.fillStyle=F;g.beginPath();g.roundRect(-14,-36,28,28,5);g.fill();g.fillRect(-12,-10,9,10);g.fillRect(3,-10,9,10);g.beginPath();g.roundRect(-22,-32,9,20,3);g.roundRect(13,-32,9,20,3);g.fill();g.beginPath();g.roundRect(-8,-48,16,13,3);g.fill();
  g.strokeStyle='#ff7a1e';g.lineWidth=2;g.beginPath();g.moveTo(-8,-30);g.lineTo(0,-22);g.lineTo(6,-28);g.moveTo(-4,-16);g.lineTo(4,-12);g.stroke();g.fillStyle='#ffd34d';g.fillRect(-5,-44,3,3);g.fillRect(2,-44,3,3)}
 else if(m.t===6){const sq=1+Math.sin(tm*4+m.ph)*.08;g.scale(1/sq,sq);g.fillStyle=F;g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(-18,-28,0,-30);g.quadraticCurveTo(18,-28,16,0);g.closePath();g.fill();g.fillStyle='#2a3a1a';g.beginPath();g.arc(-6,-18,3,0,7);g.arc(6,-18,3,0,7);g.fill();g.fillStyle='#9be07a';g.globalAlpha=.6;g.beginPath();g.arc(10,-8,3,0,7);g.arc(-12,-6,2,0,7);g.fill();g.globalAlpha=1}
 else if(m.t===7){g.fillStyle=F;g.beginPath();g.ellipse(0,-8,14,7,0,0,7);g.fill();for(let i=-1;i<=1;i++){g.fillRect(-10+i*2,-4,2,6+w*(i%2?1:-1));g.fillRect(8+i*2,-4,2,6-w*(i%2?1:-1))}g.beginPath();g.ellipse(L*14,-10,6,4,0,0,7);g.fill();g.beginPath();g.moveTo(L*18,-12);g.lineTo(L*26,-18);g.lineTo(L*22,-8);g.fill();
  g.strokeStyle=F;g.lineWidth=4;g.beginPath();g.moveTo(-L*12,-8);g.quadraticCurveTo(-L*22,-26,-L*6,-30+w*2);g.stroke();g.fillStyle='#7dd04a';g.beginPath();g.arc(-L*6,-30+w*2,3,0,7);g.fill()}
 else if(m.t===9){g.translate(0,-16+w*4);g.fillStyle=F;for(const sd of [-1,1]){g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(sd*16,-24-w*10,sd*30,-10+w*4);g.lineTo(sd*10,-4);g.fill()}g.beginPath();g.ellipse(0,-6,8,6,0,0,7);g.fill();g.beginPath();g.arc(L*8,-12,5,0,7);g.fill();g.fillStyle='#d9a441';g.beginPath();g.moveTo(L*12,-13);g.lineTo(L*18,-11);g.lineTo(L*12,-9);g.fill();g.fillStyle='#1a1010';g.fillRect(L*9-1,-14,2,2)}
 else{g.fillStyle=fl?'#fff':'#5a0710';g.fillRect(-7,-12,6,12);g.fillRect(1,-12,6,12);g.fillStyle=F;g.beginPath();g.roundRect(-11,-32,22,22,7);g.fill();g.beginPath();g.arc(0,-37,8,0,7);g.fill();
  g.fillStyle='#e8d8b0';g.beginPath();g.moveTo(-6,-42);g.lineTo(-12,-54);g.lineTo(-3,-44);g.moveTo(6,-42);g.lineTo(12,-54);g.lineTo(3,-44);g.fill();
  g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=6;g.fillRect(-5,-39,3,2);g.fillRect(2,-39,3,2);g.shadowBlur=0;g.strokeStyle='#5a0710';g.lineWidth=3;g.beginPath();g.moveTo(-L*10,-16);g.quadraticCurveTo(-L*22,-14+w*4,-L*20,-28);g.stroke()}
 if(m.rare&&!m.raidb){g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(-6,-58);g.lineTo(-3,-64);g.lineTo(0,-59);g.lineTo(3,-64);g.lineTo(6,-58);g.fill()}
 g.restore()}
/* 3 Sprite-cache figurer + 4 statiskt dekorlager (Robin 2026-12-22):
   på Low/Medium eller termisk>=1 ritas monster/dekor en gång till
   offscreen-canvas per utseende/riktning/gångfas (kvantiserad) och
   blitas sedan. Cache 256 resp. 192 — större än max synliga figurer
   (monster-tak 32) så folkmassor aldrig bygger om varje frame.
   High/Ultra ritar vektor som förut. Hjälte/peers (1+få) orörda. */
const MOB_SPR=new Map(),DEC_SPR=new Map();
function _sprGet(map,key,w,h,render){
 let c=map.get(key);
 if(c){map.delete(key);map.set(key,c);return c}
 c=document.createElement('canvas');c.width=w;c.height=h;
 const main=g;g=c.getContext('2d');try{render()}finally{g=main}
 map.set(key,c);while(map.size>(map===MOB_SPR?256:192))map.delete(map.keys().next().value);
 return c;
}
const _drawMobRaw=drawMob;
drawMob=function(m,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak||m.wb||m.ev||m.r>40)return _drawMobRaw(m,tm);
 const b=MT[m.t],col=m.tint||(m.raidb?['#e8e1cf','#bfe8ff','#8a5acf','#b3122a'][m.st||0]:b.col);
 const ang=Math.atan2(faceY(m)-m.y,faceX(m)-m.x),dir=Math.round(ang/(Math.PI/9));
 const wq=Math.round(Math.sin(tm*7+m.ph)*2)/2; /* gångfas 5 lägen */
 const key=[m.t,col,m.hit>0?1:0,m.rare?1:0,m.el?1:0,m.boss?1:0,m.raidb?1:0,m.st||0,dir,wq,Math.round(m.r/4),m.db&&(m.db.freeze||m.db.stun)?1:0,FIGLOD,typeof SETG!=='undefined'&&SETG.oldFig?1:0].join('|');
 const c=_sprGet(MOB_SPR,key,192,192,()=>{
  const a=dir*Math.PI/9,clone=Object.assign({},m,{x:96,y:140,aggro:1,tgx:96+Math.cos(a)*100,tgy:140+Math.sin(a)*100,lunge:0});
  const tmQ=(Math.asin(Math.max(-1,Math.min(1,wq)))-m.ph)/7;
  _drawMobRaw(clone,tmQ);
 });
 const lg=m.lunge>0?Math.cos(dir*Math.PI/9)*6:0;
 g.drawImage(c,m.x-96+lg,m.y-140+(m.lunge>0?Math.sin(dir*Math.PI/9)*2.7:0));
};
const _drawDecorRaw=drawDecor;
drawDecor=function(d,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak)return _drawDecorRaw(d,tm);
 const sway=Math.round(Math.sin(tm*1.2+d.ph)*2)/2;
 const key=[d.k,Math.round((d.s||1)*4),Z.z,sway].join('|');
 const c=_sprGet(DEC_SPR,key,192,192,()=>{
  const clone=Object.assign({},d,{x:96,y:150});
  const tmQ=(Math.asin(Math.max(-1,Math.min(1,sway)))-d.ph)/1.2;
  _drawDecorRaw(clone,tmQ);
 });
 g.drawImage(c,d.x-96,d.y-150);
};

/* 3 Byggnads-/väggcache: wallTile (hus/murar) cachas per zon/variant/
   granne/natt och blitas i radloopen — djupordningen mot figurer behålls
   eftersom bliten sker på samma ställe som direkt ritning gjorde. */
const WALL_SPR=new Map();
function drawWallCached(sx,sy,tx,ty,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak||Z.pal.sky)return wallTile(sx,sy,tx,ty,tm);
 const N=Z.N,M=Z.M,i=ty*N+tx;
 const key=[Z.z,M[i],Z.V[i],Z.TH?Z.TH[i]:'',ty+1<N?M[i+N]:1,ty>0?M[i-N]:1,(tx+ty)%3,typeof isNight==='function'&&isNight()?1:0,typeof JUL!=='undefined'&&JUL?1:0].join('|');
 let c=WALL_SPR.get(key);
 if(c){WALL_SPR.delete(key);WALL_SPR.set(key,c)}
 else{c=document.createElement('canvas');c.width=T;c.height=T+36;const main=g;g=c.getContext('2d');g.translate(0,36);
  try{wallTile(0,0,tx,ty,tm)}finally{g=main}
  WALL_SPR.set(key,c);while(WALL_SPR.size>256)WALL_SPR.delete(WALL_SPR.keys().next().value)}
 g.drawImage(c,sx,sy-36);
}
function drawLoot(l){g.save();g.translate(l.x,l.y);
 if(l.k==='guld'){g.fillStyle='#8a6a1e';g.beginPath();g.ellipse(0,0,7,3,0,0,7);g.fill();g.fillStyle='#f2d04a';g.beginPath();g.ellipse(-2,-2,5,2.5,0,0,7);g.ellipse(3,-1,4,2,0,0,7);g.fill()}
 else if(l.k==='dryck'){g.fillStyle='#c22';g.beginPath();g.arc(0,-6,6,0,7);g.fill();g.fillStyle='#ddd';g.fillRect(-2,-16,4,5)}
 else{const c=RAR[l.it.r].c;if(l.it.r>=1){const gr=g.createLinearGradient(0,-90,0,0);gr.addColorStop(0,c+'00');gr.addColorStop(1,c+'66');g.fillStyle=gr;g.fillRect(-6,-90,12,90)}g.fillStyle='#0008';g.beginPath();g.ellipse(0,2,15,5,0,0,7);g.fill();drawItemIcon(g,l.it,0,-14,34)}
 g.restore()}
function wrapT(s,max){const w=s.split(' '),out=[];let cur='';for(const x of w){const t=cur?cur+' '+x:x;if(g.measureText(t).width>max&&cur){out.push(cur);cur=x}else cur=t}if(cur)out.push(cur);return out.slice(0,3)}
/* v221 · pratbubbla med bildminiatyr: imgU = bild-URL eller null. Miniatyren (max 64x64)
   ligger överst i bubblan, texten under. Bilden cachas (max 50 URL:er) och ritas först
   när den laddats (spelet ritar om varje bildruta, så den dyker upp av sig själv).
   Trasig bild = ingen miniatyr; tom text + ingen miniatyr = ingen bubbla alls. */
const sayImgC={};
function sayImgEl(u){let im=sayImgC[u];if(!im){if(Object.keys(sayImgC).length>=50)delete sayImgC[Object.keys(sayImgC)[0]];im=new Image();im.onerror=()=>{im._e=1};sayImgC[u]=im;im.src=u}return im}
function bubble(x,y,s,imgU){g.font='600 13px "Alegreya Sans",sans-serif';let tw=0,th=0,im=null;
 if(imgU){im=sayImgEl(imgU);if(!im._e&&im.complete&&im.naturalWidth>0){const sc=Math.min(64/im.naturalWidth,64/im.naturalHeight);tw=Math.round(im.naturalWidth*sc);th=Math.round(im.naturalHeight*sc)}}
 const ls=s?wrapT(s,170):[];const twd=ls.length?Math.max(...ls.map(l=>g.measureText(l).width)):0;
 const w=Math.max(twd,tw)+16,h=ls.length*16+10+th+(th&&ls.length?6:0);
 if(!ls.length&&!th)return;
 g.fillStyle='#f3ead8';g.beginPath();g.roundRect(x-w/2,y-h,w,h,8);g.fill();g.beginPath();g.moveTo(x-5,y);g.lineTo(x+5,y);g.lineTo(x,y+6);g.fill();
 if(th)g.drawImage(im,x-tw/2,y-h+5,tw,th);
 g.fillStyle='#1a1010';g.textAlign='center';ls.forEach((l,i)=>g.fillText(l,x,y-h+19+th+(th?6:0)+i*16))}
/* 11 Textcache: namnplattor ritas en gång per namn/färg/font och blitas;
   fillText+measure per frame för varje skylt försvinner. Cache 256. */
const TAG_C=new Map();
function tag(x,y,name,col,hp,font){const f=font||'700 13px "Alegreya Sans",sans-serif',key=name+'|'+col+'|'+f;
 let c=TAG_C.get(key);
 if(c){TAG_C.delete(key);TAG_C.set(key,c)}
 else{g.font=f;const w=Math.ceil(g.measureText(name).width)+4;c=document.createElement('canvas');c.width=w;c.height=20;
  const x2=c.getContext('2d');x2.font=f;x2.textAlign='center';x2.fillStyle='#000';x2.fillText(name,w/2+1,15);x2.fillStyle=col;x2.fillText(name,w/2,14);
  TAG_C.set(key,c);while(TAG_C.size>256)TAG_C.delete(TAG_C.keys().next().value)}
 g.drawImage(c,x-c.width/2,y-14);
 if(hp!=null){g.fillStyle='#000a';g.fillRect(x-18,y+4,36,4);g.fillStyle='#d23';g.fillRect(x-18,y+4,36*hp,4)}}
/* 11 Gradientcache: ljushålens radialgradient återanvänds per radie/alpha
   (centrerad i origo + translate) i stället för ny gradient per fackla/frame. */
const HOLE_G=new Map();
function hole(x,y,r,a){const sx=(x-camX)/FS,sy=(y-camY)/FS,rr=r/FS;if(sx<-rr||sy<-rr||sx>fog.width+rr||sy>fog.height+rr)return;
 const key=Math.round(rr/4)+'|'+Math.round(a*20);let gr=HOLE_G.get(key);
 if(!gr){gr=fg.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.55,'rgba(0,0,0,'+a*.7+')');gr.addColorStop(1,'rgba(0,0,0,0)');HOLE_G.set(key,gr);if(HOLE_G.size>64)HOLE_G.delete(HOLE_G.keys().next().value)}
 fg.save();fg.translate(sx,sy);fg.fillStyle=gr;fg.beginPath();fg.arc(0,0,rr,0,7);fg.fill();fg.restore()}
/* weather */
let WX=[];
function weather(){if(!Z||Z.inside)return null;const z=Z.z,r=hash(z+Math.floor(Date.now()/180000))%100;
 if(z==='frost')return{k:'sno',storm:r<30};if(z==='helv')return{k:'aska'};if(z==='trask')return r<50?{k:'regn'}:{k:'dimma'};if(z==='oken')return r<25?{k:'sand',storm:1}:null;if(z==='aska')return r<20?{k:'regn'}:null;
 if(z==='sjunken')return{k:'bubblor'};if(z==='himmel')return{k:'vind'};return null}
function weatherTick(dt){const w=weather();const n=w&&w.k!=='dimma'?(w.storm?170:90):0;while(WX.length<n)WX.push({x:Math.random()*W,y:Math.random()*H,v:Math.random()});if(WX.length>n)WX.length=n;if(!w)return;
 for(const p of WX){if(w.k==='sno'){p.y+=(30+p.v*40)*dt*(w.storm?3:1);p.x+=(Math.sin(p.y*.02+p.v*6)*20+(w.storm?160:0))*dt}else if(w.k==='regn'){p.y+=620*dt;p.x+=90*dt}else if(w.k==='aska'){p.y+=22*dt;p.x+=Math.sin(p.y*.03+p.v*6)*12*dt}else if(w.k==='sand'){p.x+=520*dt;p.y+=Math.sin(p.x*.02)*30*dt}else if(w.k==='bubblor'){p.y-=40*(.5+p.v)*dt;p.x+=Math.sin(p.y*.05)*10*dt}else{p.x+=320*(.5+p.v)*dt}
  if(p.y>H+10)p.y=-10;if(p.y<-10)p.y=H+10;if(p.x>W+10)p.x=-10;if(p.x<-10)p.x=W+10}}
function drawWeather(){const w=weather();if(!w)return;g.save();
 if(w.k==='dimma'){g.fillStyle='rgba(180,200,170,.18)';g.fillRect(0,0,W,H)}else if(w.k==='sand'){g.fillStyle='rgba(200,160,100,.22)';g.fillRect(0,0,W,H)}else if(w.storm&&w.k==='sno'){g.fillStyle='rgba(220,235,250,.14)';g.fillRect(0,0,W,H)}
 for(const p of WX){if(w.k==='sno'){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(p.x,p.y,2+p.v*2,2+p.v*2)}else if(w.k==='regn'){g.strokeStyle='rgba(170,200,230,.5)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-5,p.y-14);g.stroke()}
  else if(w.k==='aska'){g.fillStyle='rgba(255,140,60,'+(.3+p.v*.5)+')';g.fillRect(p.x,p.y,2,2)}else if(w.k==='sand'){g.fillStyle='rgba(230,190,120,.6)';g.fillRect(p.x,p.y,6,1.5)}else if(w.k==='bubblor'){g.strokeStyle='rgba(200,240,255,.5)';g.beginPath();g.arc(p.x,p.y,2+p.v*3,0,7);g.stroke()}else{g.strokeStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-30,p.y);g.stroke()}}g.restore()}
const nmCol=q=>P.party&&P.party.mem.some(x=>x.p===q.id)?'#8fd0ff':enemyPeer(q)?'#ff7a7a':q.lk.ti?TI[q.lk.ti].c:PCN[q.c];
/* v216 · dungeon-pop-in: campTick spawnar ett lägers monster redan när spelaren är
   inom 900 px, men i en dungeon syns bara ~340 px runt spelaren (mörkerhålet) —
   lägren ligger ~350 px isär, så flera monster korsar in i ljuset i samma tick och
   dyker upp som ett kluster mitt i mörkret. mobFade tonar in monstret 0→1 över
   0,8 s från första gången det är inom 360 px (strax utanför ljuskanten), i stället
   för att det poppar. Utanför dungeons: 1 (ingen ändring). tm är sekunder. */
function mobFade(m,tm){if(!isDung(Z.z))return 1;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>360)return 1;if(m.fade0==null)m.fade0=tm;return Math.min(1,Math.max(0,(tm-m.fade0)/.8))}
function drawCitySunbeams(tm){
 const drift=Math.sin(tm*.22)*W*.018;
 g.save();g.translate(W*.04,-H*.17);g.rotate(-.43);
 for(let i=0;i<4;i++){
  const cx=W*(.06+i*.145)+drift*(i%2?1:-1),half=W*(.023+(i%3)*.008);
  const beam=g.createLinearGradient(cx-half,0,cx+half,0);
  beam.addColorStop(0,'rgba(255,235,172,0)');
  beam.addColorStop(.52,'rgba(255,235,172,'+(i%2?.13:.19)+')');
  beam.addColorStop(1,'rgba(255,235,172,0)');
  g.fillStyle=beam;g.beginPath();g.moveTo(cx-half*.46,0);g.lineTo(cx+half*.46,0);
  g.lineTo(cx+half,H*1.65);g.lineTo(cx-half,H*1.65);g.fill();
 }
 g.restore();
}
/* Steg 3 (Robin 2026-12-22): golv-prerender. Statiska golvrutor (v===0)
   ritas en gång till 8x8-chunkar (384 px) och blitas sedan, i stället
   för ~570 floorTile-anrop/frame på stor skärm. Bara på Low/Medium
   (GQ<=1) där det behövs — High/Ultra ritar direkt som förut, så ingen
   skärpeförlust där. Vatten (animerat) och himmelväggar ritas alltid
   direkt. Nyckeln innehåller hash av chunkens M/V/TH så ändrade rutor
   (dörrar, väggar) ritar om chunken. Max 64 chunkar (~9 Mpx) i cache,
   äldsta åker ut. Överlägg (v5Floor/v6Floor m.m.) ligger kvar ovanpå. */
const FLOOR_CH=new Map();let FLOOR_CH_Z='';
function floorChunks(x0,x1,y0,y1){
 const N=Z.N,M=Z.M,CS=8;
 if(FLOOR_CH_Z!==Z.z){FLOOR_CH.clear();FLOOR_CH_Z=Z.z}
 for(let cy=Math.floor(y0/CS);cy<=Math.floor(y1/CS);cy++)for(let cx=Math.floor(x0/CS);cx<=Math.floor(x1/CS);cx++){
  let h=2166136261;
  for(let ty=cy*CS;ty<Math.min(N,(cy+1)*CS);ty++)for(let tx=cx*CS;tx<Math.min(N,(cx+1)*CS);tx++){
   const i=ty*N+tx;h=Math.imul(h^(M[i]+1),16777619);h=Math.imul(h^(Z.V[i]+1),16777619);
   if(Z.TH)h=Math.imul(h^(Z.TH[i]+1),16777619);
  }
  const key=cx+','+cy+','+(h>>>0);
  let c=FLOOR_CH.get(key);
  if(c){FLOOR_CH.delete(key);FLOOR_CH.set(key,c)}
  else{
   c=document.createElement('canvas');c.width=c.height=CS*T;
   const main=g;g=c.getContext('2d');g.translate(-cx*CS*T,-cy*CS*T);
   try{for(let ty=cy*CS;ty<Math.min(N,(cy+1)*CS);ty++)for(let tx=cx*CS;tx<Math.min(N,(cx+1)*CS);tx++)
     if(M[ty*N+tx]===0)floorTile(tx*T,ty*T,tx,ty)}finally{g=main}
   FLOOR_CH.set(key,c);
   while(FLOOR_CH.size>64)FLOOR_CH.delete(FLOOR_CH.keys().next().value);
  }
  g.drawImage(c,cx*CS*T,cy*CS*T);
 }
}
function draw(now){const tm=now/1000;FIGHI=(typeof GQ!=='function'||GQ()>=2)?1:0;FIGLOD=FIGHI?0:1;
 /* nollställ canvasläget varje bildruta: en obalanserad save/scale i någon
    animation får aldrig växa vidare och zooma sönder bilden (Robin 17:46) */
 g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);g.globalAlpha=1;g.shadowBlur=0;
 g.globalCompositeOperation='source-over';g.setLineDash([]);
 camFrame(now); /* mjuk kamera js/kamera.js: dämpad följning + framförhållning, shake ovanpå */
 g.fillStyle=Z.pal.sky?'#e6e1fb':'#0b0809';g.fillRect(0,0,W,H);g.save();g.translate(-camX,-camY);
 const N=Z.N,M=Z.M,x0=Math.max(0,Math.floor(camX/T)-1),x1=Math.min(N-1,Math.ceil((camX+W)/T)),y0=Math.max(0,Math.floor(camY/T)-1),y1=Math.min(N-1,Math.ceil((camY+H)/T)+1);
 if(typeof GQ==='function'&&GQ()<=1){floorChunks(x0,x1,y0,y1);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===3)waterTile(tx*T,ty*T,tx,ty,tm);else if(Z.pal.sky&&v!==0)wallTile(tx*T,ty*T,tx,ty,tm)}}
 else for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===0)floorTile(tx*T,ty*T,tx,ty);else if(v===3)waterTile(tx*T,ty*T,tx,ty,tm);else if(Z.pal.sky)wallTile(tx*T,ty*T,tx,ty,tm)}
 v5Floor(x0,x1,y0,y1,tm);v6Floor(tm);invPortal(tm);
 if(Z.z==='stad'){g.strokeStyle='#b3122a55';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.arc(36.5*T,57.5*T,9*T-6,0,7);g.stroke();g.setLineDash([])}
 if(Z.bgp)Z.bgp.forEach((p,i)=>drawBgPoint(p,i,tm));
 for(const l of loot)drawLoot(l);
 /* laddningsbar ovanför spelaren vid kanalisering (samma läge som den gamla bågen, men en riktig bar):
    namn + HP ligger redan ovanför huvudet, så baren sitter strax ovanför axlarna i stället för att krocka. */
 if(chan){const cp=Math.max(0,Math.min(1,1-chan.t/chan.m)),cw=56,cx=P.x-cw/2,cy=P.y-80;g.fillStyle='#000b';g.fillRect(cx-1,cy-1,cw+2,7);g.fillStyle=chan.k==='fort'?'#ff7a5a':chan.k==='tp'?'#5ab0ff':'#c9f2a0';g.fillRect(cx,cy,cw*cp,5)}
 for(const f of fx)if(f.k==='dust'){const p=f.t/f.m;g.fillStyle=(Z.z==='oken'?'rgba(210,180,120,':'rgba(170,150,120,')+p*.45+')';g.beginPath();g.arc(f.x,f.y-(1-p)*8,4+(1-p)*9,0,7);g.fill()}
 for(const f of fx)if(f.k==='ring'){g.strokeStyle=f.c;g.globalAlpha=f.t/f.m;g.lineWidth=4;const rr=f.r*(1.15-f.t/f.m*.75);g.beginPath();g.ellipse(f.x,f.y,rr,rr*.5,0,0,7);g.stroke();g.globalAlpha=1}
 if(Z.z==='raid'){for(const [,a] of aoeSeen){if(a.done)continue;const p=Math.max(0,Math.min(1,1-(a.at-now)/1600));g.fillStyle=a.deb?'rgba(150,210,255,'+(.15+p*.25)+')':telFill(.15+p*.25);g.beginPath();g.ellipse(a.x,a.y,78,39,0,0,7);g.fill();g.strokeStyle=a.deb?'#bfe8ff':telStroke();g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78*p,39*p,0,0,7);g.stroke()}}
 const vis=(o,m)=>o.x>camX-m&&o.x<camX+W+m&&o.y>camY-m&&o.y<camY+H+m+40;
 const ents=draw._ents||(draw._ents=[]);ents.length=0;/* 12: återanvänd array per frame */
 for(const m of mobs)if(vis(m,m.wb?200:60))ents.push({y:m.y,d:()=>{const a=mobFade(m,tm);if(a<=0)return;g.save();g.globalAlpha=a;drawMob(m,tm);g.restore()}});
 for(const n of Z.npcs)if(vis(n,80)&&!npcAsleep(n))ents.push({y:n.y,d:()=>drawHero(n.x,n.y,n.cls,n.race,n.lk,n.f,n.wk,0,0,0,false,tm,n)});
 if(Z.z==='raid'&&!BM.dead)ents.push({y:BM.y,d:()=>drawMob(BM,tm)});if(Z.z==='drake')drEnts(ents,tm);if(Z.z==='raid')raEnts(ents,tm);
 for(const q of peers.values())if(q.z===Z.z&&!stealthHiddenPeer(q)){if(q.lk.pe&&vis({x:q.px,y:q.py},90))ents.push({y:q.py,d:()=>drawPet(q.lk.pe,q.px,q.py,tm,q.px<q.x?1:-1)});if(q.lk.cp&&q.cpx!=null&&vis({x:q.cpx,y:q.cpy},90))ents.push({y:q.cpy,d:()=>drawCp(q.lk.cp[0],q.lk.cp[1],q.cpx,q.cpy,tm,1)})}
 if(hero.pet)ents.push({y:P.py,d:()=>drawPet(hero.pet,P.px,P.py,tm,P.px<P.x?1:-1)});
 if(P.cp)ents.push({y:P.cp.y,d:()=>{const c=P.cp,l=Math.max(0,c.lunge||0)*90;drawCp(c.k,c.t,c.x+Math.cos(c.face||0)*l,c.y+Math.sin(c.face||0)*l*.6,tm,1,Math.cos(c.face||0)>=0?1:-1,c)}});
 for(const q of peers.values())if(q.z===Z.z&&vis(q,110)&&!stealthHiddenPeer(q))ents.push({y:q.y,d:()=>drawPeerHero(q,tm)});
 for(const [id,q] of lostPeers){
  const age=tm-q.at;
  if(age>=VAULT_EXIT_TIME||age<0){lostPeers.delete(id);continue}
  if(q.z===Z.z&&vis(q,80)&&!(q.look&&q.look.st))ents.push({y:q.y,d:()=>{try{drawLostPeer(q,age,tm)}catch(e){lostPeers.delete(id);throw e}}});
 }
 if(typeof BOATS!=='undefined')for(const b of BOATS)if(b.z===Z.z&&vis(b,140))ents.push({y:b.y-40,d:()=>drawBoat(b,tm)});
 /* v469 · bryggan/hamnen ritas ALLTID före karaktärerna (Robin): figuren
   ska stå ovanpå däcket i alla lägen, aldrig under plankor/skylt/lyktor */
 if(Z.docks)for(const d of Z.docks)if(vis(d,300))ents.push({y:-1e9,d:()=>drawDock(d,tm)});
 if(!GM.on)ents.push({y:P.y,d:()=>{
  const look=worldHeroLook(LKF);
  const ready=!(P.dead>0||P.hurt>0||P.swing>0||P.spin>0||P.lh||look.rl!=null||look.pb||look.fo||look.mo||look.sw||look.phone||look.map||look.gx||look.cc||look.sm);
  if(P.vaultArrival?.z===Z.z&&drawVaultArrival(P.vaultArrival,P.x,P.y,hero.cls,hero.race,look,P.face,tm,ready))return;
  const tab=P.tabJuggle;
  if(tab&&(tab.z!==Z.z||!ready||Math.hypot(P.x-tab.x,P.y-tab.y)>2||tm-tab.backAt>=JUGGLE_CATCH_TIME))P.tabJuggle=null;
  if(P.tabJuggle&&tab.backAt!=null){
   drawJugglingHero(P.x,P.y,hero.cls,hero.race,look,tm,tab.awayAt,tab.backAt);
   return;
  }
  drawHero(P.x,P.y-(P.lh||0),hero.cls,hero.race,look,P.face,P.walk,P.swing,P.spin,P.hurt,P.dead>0,tm,P);
 }});
 if(Z.shrine)ents.push({y:Z.shrine.y,d:()=>drawShrine(Z.shrine,tm)});if(Z.fort&&vis(Z.fort,200))ents.push({y:Z.fort.y,d:()=>drawFort(tm)});
 for(const p of Z.portals)if(vis(p,80))ents.push({y:p.y,d:()=>drawPortal(p,tm)});
 for(const s of Z.st)if(vis(s,80))ents.push({y:s.y,d:()=>drawStation(s,tm)});
 for(const w of Z.wps)if(w.z!=='stad'&&vis(w,60))ents.push({y:w.y,d:()=>drawStation({k:'wp',x:w.x,y:w.y},tm)});
 for(const c of Z.chests)if(!hero.ch.includes(c.id)&&Math.hypot(c.x-P.x,c.y-P.y)<320)ents.push({y:c.y,d:()=>drawChest(c)});
 for(const f of Z.fish)if(vis(f,40))ents.push({y:f.y-30,d:()=>drawFishSpot(f,tm)});
 for(const p of Z.plots)if(vis(p,60))ents.push({y:p.y,d:()=>drawPlot(p,tm)});
 if(Z.z==='stad')for(const box of cityFlowerBoxes){
  const tile=Math.floor(box.y/T)*N+Math.floor(box.x/T);
  if(M[tile]===0&&vis(box,48))ents.push({y:box.y,d:()=>drawCityFlowers(box,tm)});
 }
 for(const d of Z.decor)if(vis(d,80))ents.push({y:d.y,d:()=>drawDecor(d,tm)});
 for(const n of Z.nodes)if(vis(n,40))ents.push({y:n.y,d:()=>drawNode(n,tm)});
 for(const t of Z.torches)if(vis(t,60))ents.push({y:t.y,d:()=>drawTorch(t,tm)});
 v5Ents(ents,vis,tm);v6Ents(ents,vis,tm);v10Under(tm);ents.sort((a,b)=>a.y-b.y);let ei=0;
 const drawEnt=e=>{try{e.d()}catch(err){try{g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-camX*DPR*ZOOM,-camY*DPR*ZOOM);g.globalAlpha=1;g.shadowBlur=0;g.setLineDash([])}catch(_){}if(typeof frameErr==='function')frameErr(err)}};
 while(ei<ents.length&&ents[ei].y<y0*T)drawEnt(ents[ei++]);
 for(let ty=y0;ty<=y1;ty++){if(!Z.pal.sky)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===1||v===2)drawWallCached(tx*T,ty*T,tx,ty,tm)}while(ei<ents.length&&ents[ei].y<(ty+1)*T)drawEnt(ents[ei++])}
 while(ei<ents.length)drawEnt(ents[ei++]);v10Over(tm);v11Over();
 for(const s of shots){if(s.k==='pil'){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.strokeStyle='#d8c3a0';g.lineWidth=2;g.beginPath();g.moveTo(-14,0);g.lineTo(8,0);g.stroke();g.fillStyle='#ccc';g.beginPath();g.moveTo(11,0);g.lineTo(5,-3);g.lineTo(5,3);g.fill();g.restore()}
  else if(s.k==='glaiv'){g.save();g.translate(s.x,s.y);g.rotate(tm*20);g.strokeStyle='#7dff6a';g.shadowColor='#7dff6a';g.shadowBlur=12;g.lineWidth=3;g.beginPath();g.arc(0,0,10,0,4.5);g.stroke();g.restore()}
  else{const big=s.k==='eld'||s.k==='big';g.fillStyle=s.k==='eld'?'#ff9a2e':s.c;g.shadowColor=s.k==='eld'?'#ff5a1e':s.gc;g.shadowBlur=16;g.beginPath();g.arc(s.x,s.y,big?9:5,0,7);g.fill();g.shadowBlur=0}}
 for(const f of fx){const p=f.t/f.m;
  if(f.k==='arc'){const ax=f.boss?f.x:P.x,ay=(f.boss?f.y:P.y)-18;g.fillStyle=f.boss?'rgba(255,60,40,'+p*.45+')':'rgba(255,230,210,'+p*.35+')';g.beginPath();g.moveTo(ax,ay);g.arc(ax,ay,f.r,f.a-1.1,f.a+1.1);g.closePath();g.fill()}
  else if(f.k==='boom'){const r=f.r*(1.1-p*.6);const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,r);if(f.c==='frost'){gr.addColorStop(0,'rgba(230,250,255,'+p+')');gr.addColorStop(.5,'rgba(120,200,255,'+p*.8+')');gr.addColorStop(1,'rgba(40,90,160,0)')}else{gr.addColorStop(0,'rgba(255,230,150,'+p+')');gr.addColorStop(.5,'rgba(255,110,30,'+p*.8+')');gr.addColorStop(1,'rgba(150,20,10,0)')}g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,r,0,7);g.fill()}
  else if(f.k==='puff'){g.globalAlpha=p*.8;g.fillStyle=f.c;for(let i=0;i<6;i++){const a=i*1.05,d=(1-p)*26;g.fillRect(f.x+Math.cos(a)*d-2,f.y-14+Math.sin(a)*d*.6-2,4,4)}g.globalAlpha=1}
  else if(f.k==='beam'){g.strokeStyle=f.c;g.globalAlpha=p;g.lineWidth=6*p+2;g.shadowColor=f.c;g.shadowBlur=14;g.beginPath();g.moveTo(f.x1,f.y1);g.lineTo(f.x2,f.y2);g.stroke();g.shadowBlur=0;g.globalAlpha=1}
  else if(f.k==='spark'){g.fillStyle=f.c;g.globalAlpha=p;g.fillRect(f.x-1.5,f.y-1.5,3,3);g.globalAlpha=1}
  else if(f.k==='pillar'){const w=34+(1-p)*30,gr=g.createLinearGradient(0,f.y-460,0,f.y);gr.addColorStop(0,'rgba(255,214,107,0)');gr.addColorStop(1,'rgba(255,214,107,'+p*.85+')');g.fillStyle=gr;g.fillRect(f.x-w/2,f.y-460,w,460);g.fillStyle='rgba(255,240,190,'+p*.9+')';g.fillRect(f.x-w/6,f.y-460,w/3,460);for(let i=0;i<8;i++){const t=(1-p+i/8)%1;g.fillRect(f.x+Math.sin(i*2.3)*w*.6,f.y-t*300,3,3)}}
  else if(f.k==='ember'){g.fillStyle='rgba(255,150,50,'+p+')';g.fillRect(f.x-1.5,f.y-1.5-(1-p)*10,3,3)}}
 v5World(tm);v6World(tm);
 for(const b of bolts){const a=Math.max(0,b.t/.55);g.strokeStyle='rgba(255,255,255,'+a+')';g.shadowColor='#9fd0ff';g.shadowBlur=20;g.lineWidth=4*a+1;g.beginPath();b.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.shadowBlur=0}
 g.restore();
 const night=isNight(),wth=weather(),city=Z.z==='stad';let fa=Z.inside?0:city?(night?.40:.045):Z.pal.fog*(safeAt(P.x,P.y)&&wild()?.75:1)+(night&&!Z.pal.sky?.04:0)+(wth&&wth.storm?.08:0);fa=Math.min(.97,fa);if(SETG.bright)fa*=.45;
 fg.globalCompositeOperation='source-over';fg.clearRect(0,0,fog.width,fog.height);fg.fillStyle=Z.pal.sky?'rgba(60,40,110,'+fa+')':city&&night?'rgba(18,26,54,'+fa+')':'rgba(6,3,6,'+fa+')';fg.fillRect(0,0,fog.width,fog.height);
 fg.globalCompositeOperation='destination-out';hole(P.x,P.y-20,P.dead>0?160:(wth&&wth.storm?260:340),1);
 for(const t of Z.torches)hole(t.x,t.y-14,170+Math.sin(tm*13+t.x)*8,.95);
 for(const q of peers.values())if(q.z===Z.z&&q.x>camX-260&&q.x<camX+W+260&&q.y>camY-260&&q.y<camY+H+260){hole(q.x,q.y-20,230,.9);if(q.lk.pe==='lykta')hole(q.px,q.py-30,160,.85)}
 if(hero.pet==='lykta')hole(P.px,P.py-30,170,.9);if(hero.aura==='ljus')hole(P.x,P.y-60,150,.7);
 for(const s of shots)if(s.k!=='pil')hole(s.x,s.y,s.k==='eld'||s.k==='big'?140:80,.9);
 for(const f of fx)if(f.k==='boom')hole(f.x,f.y,220,f.t/f.m);
 for(const l of loot)if(l.k==='sak'&&l.it.r>=2)hole(l.x,l.y-30,90,.7);
 for(const p of Z.portals)hole(p.x,p.y-34,200,.9);for(const w of Z.wps)hole(w.x,w.y-30,120,.7);
 if(Z.shrine)hole(Z.shrine.x,Z.shrine.y-30,220,.9);for(const m of mobs)if(m.wb)hole(m.x,m.y-40,260,.8);
 g.imageSmoothingEnabled=true;if(!GM.on)g.drawImage(fog,0,0,W,H);
 if(city&&!night&&!GM.on){
  const sun=g.createLinearGradient(0,0,W,H);
  sun.addColorStop(0,'rgba(255,230,167,.15)');sun.addColorStop(.8,'rgba(255,230,167,0)');
  g.fillStyle=sun;g.fillRect(0,0,W,H);
  drawCitySunbeams(tm);
 }
 g.globalCompositeOperation='lighter';const tc=Z.z==='raid'?'196,92,255':Z.z==='frost'||Z.z==='sjunken'?'110,180,255':Z.z==='trask'?'140,230,120':'255,140,40';
 for(const t of Z.torches){const sx=t.x-camX,sy=t.y-14-camY;if(sx<-150||sy<-150||sx>W+150||sy>H+150)continue;const gr=g.createRadialGradient(sx,sy,0,sx,sy,120);gr.addColorStop(0,'rgba('+tc+','+(city&&!night?.07:.22)+')');gr.addColorStop(1,'rgba('+tc+',0)');g.fillStyle=gr;g.fillRect(sx-120,sy-120,240,240)}g.globalCompositeOperation='source-over';
 v5Light();trackArrows();drawWeather();
 g.save();g.translate(-camX,-camY);
 for(const lb of Z.labels)if(vis(lb,200)&&!underHud(lb.x,lb.y))tag(lb.x,lb.y,lb.t,'#f3d9a0',null,'800 16px Cinzel,serif');
 for(const p of Z.portals)if(vis(p,120)&&!underHud(p.x,p.y-88))tag(p.x,p.y-88,ZN[p.to],PCOL[p.to]||'#fff',null,'800 14px Cinzel,serif');
 for(const s of Z.st)if(vis(s,120)&&!underHud(s.x,s.y-66))tag(s.x,s.y-66,s.n,'#f2d04a');
 for(const p of Z.plots)if(p.seller&&vis(p,120)&&!underHud(p.x,p.y-34))tag(p.x,p.y-34,p.sn,'#f3ead8');
 if(Z.fort&&vis(Z.fort,200))tag(Z.fort.x,Z.fort.y-118,'Askfortet'+(fortD&&fortD.gn?' · '+fortD.gn:''),'#ffb08a',null,'800 15px Cinzel,serif');
 if(Z.bgp)Z.bgp.forEach(p=>{if(vis(p,200))tag(p.x,p.y-80,p.n,'#f3ead8',null,'800 14px Cinzel,serif')});
 for(const n of Z.npcs)if(vis(n,120)&&!underHud(n.x,n.y-104)){tag(n.x,n.y-104,n.n,n.k==='vakt'?'#c8d4e0':'#cfc3a8');if(now-n.bub<6000)bubble(n.x,n.y-118,n.say)}
 const _tags=[];
 for(const m of mobs){if(!vis(m,200))continue;const _fa=mobFade(m,tm);if(_fa<=0)continue;
  /* upptäcktsindikator: bara den osynliga spelaren själv ser den (P.stealth
     är lokal) — ring runt monster på väg mot upptäcktsradien 2 m (~67 px),
     gul på avstånd, röd under 100 px när upptäckten är nära. */
  if(P.stealth&&!m.dead&&!m.dummy){const _dd=Math.hypot(m.x-P.x,m.y-P.y);if(_dd<175){const _k=Math.max(0,Math.min(1,(175-_dd)/108));g.save();g.globalAlpha=.35+.6*_k;g.strokeStyle=_dd<100?'#ff3a3a':'#ffd34d';g.lineWidth=2+_k*1.5;g.beginPath();g.ellipse(m.x,m.y+2,(m.r||14)+12+Math.sin(tm*6)*2,((m.r||14)+12)*.45,0,0,7);g.stroke();g.font='800 15px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText('?',m.x,m.y-(m.r||14)*2-34);g.fillStyle=_dd<100?'#ff6a6a':'#ffd34d';g.fillText('?',m.x,m.y-(m.r||14)*2-34);g.restore()}}g.save();g.globalAlpha=_fa;const top=m.wb?m.y-150:m.y-Math.min(m.r*5,540)-14; /* tak: jättebossar (Ra r=174) */
  /* HP-platta i världen (Robin 2026-12-14): alla levande monster visar
     namn + nivå + HP-bar, även på fullt liv — förut syntes baren bara på
     skadade/elit och namnet bara på rare/elit, så vanliga monster såg
     plattlösa ut. Arenabotar har egen platta i drawMob-wrappern och
     osynliga monster ska inte avslöjas av en platta. Plattor som
     krockar flyttas uppåt i steg. */
  if(!m.dead&&!m.arb&&!m.ai&&!m.stealth){const w=m.wb?160:Math.min(230,Math.max(46,m.r*2.6));
   g.fillStyle='#000c';g.fillRect(m.x-w/2-1,top-1,w+2,8);
   g.fillStyle=m.el?'#f2d04a':'#c8102e';g.fillRect(m.x-w/2,top,w*Math.max(0,Math.min(1,m.hp/m.mhp)),6);
   let _ty=top-6;for(let _i=0;_i<4;_i++){if(!_tags.some(q=>Math.abs(q.x-m.x)<95&&Math.abs(q.y-_ty)<16))break;_ty-=16}
   _tags.push({x:m.x,y:_ty});
   if(m.rare)tag(m.x,_ty,m.rare+' '+m.lv,m.wb?'#ff5a3a':'#ff8a1e');
   else if(m.el)tag(m.x,_ty,'Mäster-'+MT[m.t].n.toLowerCase()+' '+m.lv,'#f2d04a');
   else tag(m.x,_ty,MT[m.t].n+' '+m.lv,'#f3ead8',null,'700 12px "Alegreya Sans",sans-serif')}
  {const ks=Object.keys(m.db).filter(k=>BFI[k]);if(ks.length){const sz=12,w=ks.length*(sz+2)-2,yy=top-24;ks.forEach((k,i)=>{const d=m.db[k];if(!d._m||d.t>d._m)d._m=d.t;bfDraw(g,m.x-w/2+sz/2+i*(sz+2),yy,sz,{k,t:d.t,max:d._m})})}}g.restore();}
 /* v208 · loot-labels: samlas här (urval/dekollision/underHud/LBL/_ly/_lw som förut) men
    RITAS i overlay-passet efter namnplattor och stridstexter — se lootLbl-loopen nedan.
    Nedtrycknings-hacket är borttaget: y=l.y+8 alltid, så labeln hoppar inte när hjälten
    går över itemet. Namnplattan sitter ~135 px ovanför (P.y-127), så ingen krock där. */
 LBL.length=0;const lootLbl=draw._ll||(draw._ll=[]);lootLbl.length=0;{const LL=draw._LL||(draw._LL=[]);LL.length=0;for(const l of loot)if(l.k==='sak'&&l.it&&Math.hypot(l.x-P.x,l.y-P.y)<280)LL.push(l);/* 12: ingen filter-allokering */if(LL.length>14)LL.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));for(const l of loot)if(l.k==='sak')l._ly=null;for(const l of LL.slice(0,14)){g.font='700 12px "Alegreya Sans",sans-serif';g.textAlign='center';const w=g.measureText(l.it.n).width+10;let y=l.y+8;
  for(let i=0,gd=0;i<LBL.length&&gd<300;i+=3,gd++){if(Math.abs(LBL[i]-l.x)<(LBL[i+1]+w)/2&&Math.abs(LBL[i+2]-y)<18){y=LBL[i+2]+18;i=-3}}
  if(underHud(l.x,y+13)){l._ly=null;continue}l._ly=y;l._lw=w;LBL.push(l.x,w,y);lootLbl.push({x:l.x,w,y,c:RAR[l.it.r].c,n:l.it.n})}}
 /* v449 · namnskylten lägre, närmare huvudet; utan klan kollapsar raden så namnet sitter intill hp-baren */
 for(const q0 of peers.values()){if(q0.z!==Z.z||stealthHiddenPeer(q0)||!vis(q0,120)||underHud(q0.x,q0.y-90))continue;const q=npStill(q0);const oy=q0.lk.mo?(MOUNTS[q0.lk.mo]&&MOUNTS[q0.lk.mo].fly?50:20):0;tag(q.x,q.y-(q0.gn?105:92)-oy,dispName(q0.n,q0.lk.ti)+' · '+q0.l+(peerOffline(q0)?' · offline':''),peerOffline(q0)?'#e63a3a':nmCol(q0));hpBar(q.x,q.y-85-oy,q0.hp);if(q0.gn)tag(q.x,q.y-90-oy,'<'+q0.gn+'>','#9fe39a',null,'600 11px "Alegreya Sans",sans-serif');if(now-q0.bub<6000)bubble(q.x,q.y-(q0.gn?118:105)-oy,q0.say,q0.sayImg)}
 {const oy=P.mounted?(flying()?50:20):0,Pn=npStill(P);tag(Pn.x,Pn.y-(hero.guild?105:92)-oy,dispName(hero.name,hero.title),hero.title?TI[hero.title].c:'#f3ead8');hpBar(Pn.x,Pn.y-85-oy,P.hp/S.mhp);if(hero.guild)tag(Pn.x,Pn.y-90-oy,'<'+hero.guild.n+'>','#9fe39a',null,'600 11px "Alegreya Sans",sans-serif');if(now-P.bub<6000)bubble(P.x,P.y-(hero.guild?118:105)-oy,P.say,P.sayImg)}
 const numberScale=SETG.combatText===0?.85:SETG.combatText===2?1.35:1;
 for(const t of txt){
  const number=/^[+-]?\d+(?:!| HP)?$/.test(t.s),crit=/^\d+!$/.test(t.s);
  const age=1-t.t,pulse=1+Math.max(0,crit?.22-age:0);
  const size=number?Math.round((crit?24:19)*numberScale*pulse*(t.sm||1)):16;
  g.globalAlpha=Math.min(1,t.t*2);
  g.font='800 '+size+'px '+(crit?'Cinzel,serif':'"Alegreya Sans",sans-serif');
  g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000e';
  g.strokeText(t.s,t.x,t.y);g.fillStyle=crit?'#ffd34d':t.c;g.fillText(t.s,t.x,t.y);
  g.globalAlpha=1;
 }
 /* v208 · loot-labels som overlay överst: samma platta/färg/typsnitt som förut, men ritas
    sist i världspasset (efter figurer, namnplattor och stridstexter) så itemtexten alltid
    ligger ovanpå hjälten i stället för att tryckas ner under honom. LBL/_ly/_lw (tryckytan
    i js/10-v11.js:246) sattes i samlingssteget ovan och matchar denna y. */
 for(const lb of lootLbl){g.font='700 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.fillStyle='#000c';g.fillRect(lb.x-lb.w/2,lb.y,lb.w,17);g.fillStyle=lb.c;g.fillText(lb.n,lb.x,lb.y+13)}
 g.restore();
 if(!BM.dead)bmDeadT=0;else if(!bmDeadT)bmDeadT=now;const bmA=BM.dead?Math.max(0,1-(now-bmDeadT-3000)/800):1;
 if(Z.z==='raid'&&BM.mhp>1&&bmA>0){g.save();g.globalAlpha=bmA;const s=bossState()||{},w=Math.min(W*.26,250),x=(W-w)/2,y=26,f=Math.max(0,BM.hp/BM.mhp);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.fill();const gr=g.createLinearGradient(0,y,0,y+7);gr.addColorStop(0,'#ff5a6a');gr.addColorStop(1,'#7a0614');g.fillStyle=gr;g.fillRect(x,y,w*f,7);g.strokeStyle='#c9a26a';g.lineWidth=1;g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.stroke();
  g.font='800 12px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const bt=BM.dead?RB[s.st||0].n+' är fälld':RB[s.st||0].n+' · '+DIFF[s.df||0].n+' · '+Math.ceil(f*100)+' %'+(BM.hp<BM.mhp*.3?' · rasande':'');g.strokeText(bt,W/2,y-7);g.fillStyle='#f3d9a0';g.fillText(bt,W/2,y-7);g.restore()}
 if(joy){const jx=joy.ox/ZOOM,jy=joy.oy/ZOOM,k=1/ZOOM;g.strokeStyle='#f1d9a666';g.lineWidth=3;g.beginPath();g.arc(jx,jy,56*k,0,7);g.stroke();g.fillStyle='#f1d9a650';g.beginPath();g.arc(jx+joy.dx*k,jy+joy.dy*k,26*k,0,7);g.fill()}
 if(P.dead>0){g.fillStyle='rgba(90,0,10,'+Math.min(.55,(3-P.dead)*.4)+')';g.fillRect(0,0,W,H);g.font='800 34px Cinzel,serif';g.textAlign='center';g.fillStyle='#e8c0a0';g.fillText(P.pvpDeath?'Besegrad':'Du har fallit',W/2,H*.42)}
 else if(P.hurt>0){g.fillStyle='rgba(160,0,20,'+P.hurt+')';g.fillRect(0,0,W,H)}
 if(flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(.75,flash)+')';g.fillRect(0,0,W,H)}
 v6Screen(tm);v7Screen();const _mw=(typeof thermLvl==='function'&&thermLvl()>=1)||(typeof GQ==='function'&&GQ()<=1);if(now-(draw._miniT||0)>(_mw?200:80)){draw._miniT=now;mini()}}/* 7: minimap 80->200 ms på svag/termisk enhet */
const mc=$('#mini').getContext('2d');
/* Minimapens mittpunkt: spelarens läge P */
function miniPos(){return{x:P.x,y:P.y}}
function mini(){const s=208,mp=miniPos(),tx=mp.x/T,ty=mp.y/T,span=40,k=s/span;mc.imageSmoothingEnabled=false;mc.fillStyle='#285a78';mc.fillRect(0,0,s,s);
/* v206 · utanför zonen: hav i stället för svart tomrum (Robin 21:11). #285a78 = rgb(40,90,120) = Wa, samma färg
   som zonens vattenrutor får i minimapen (1-grund.js:133, 6-v5.js:247, zeMini i 10-v11.js:945). Gäller även touch — ritningsfix. */
 mc.drawImage(Z.mm,tx-span/2,ty-span/2,span,span,0,0,s,s);if(invOn()&&!EV.done){const a=invCenter();if(a)invMark(mc,(a.x/T-tx)*k+s/2,(a.y/T-ty)*k+s/2,a.r/T*k)}
 const dot=(x,y,c,r)=>{const dx=(x/T-tx)*k+s/2,dy=(y/T-ty)*k+s/2;if(dx<-12||dx>s+12||dy<-12||dy>s+12)return;mc.fillStyle=c;mc.beginPath();mc.arc(dx,dy,r,0,7);mc.fill()};trackMini(dot);if(Z.doors)for(const d of Z.doors)dot(d.x,d.y,'#f2d04a',4);
 for(const p of Z.portals)dot(p.x,p.y,PCOL[p.to]||'#fff',8);for(const st2 of Z.st)dot(st2.x,st2.y,'#f2d04a',5);for(const w of Z.wps)dot(w.x,w.y,'#5ab0ff',5);
 for(const m of mobs)if(!m.stealth)dot(m.x,m.y,m.wb?'#ff2050':m.rare?'#ff8a1e':'#e0303f',m.wb?10:m.rare?6:4);
 /* v469 · båtarna på minimapen (Robin): ikon i samma zon, klämd till kanten
    om båten är utanför minimapens vy så man ser åt vilket håll den är */
 if(typeof BOATS!=='undefined')for(const b of BOATS){if(b.z!==Z.z)continue;
  const bx=Math.max(12,Math.min(s-12,(b.x/T-tx)*k+s/2)),by=Math.max(12,Math.min(s-12,(b.y/T-ty)*k+s/2));
  mc.beginPath();mc.arc(bx,by,11,0,7);mc.fillStyle='rgba(253,246,224,.92)';mc.fill();
  mc.strokeStyle=['#d9a441','#2a8a9a','#d05a8a'][b.i||0]||'#5a3a1a';mc.lineWidth=2.5;mc.stroke();
  mc.font='13px sans-serif';mc.textAlign='center';mc.textBaseline='middle';
  mc.fillText(b.dwell?'⚓':'⛵',bx,by+1);mc.textBaseline='alphabetic'}if(Z.z==='raid'&&!BM.dead)dot(BM.x,BM.y,'#ff2050',9);for(const q of peers.values())if(q.z===Z.z&&!stealthHiddenPeer(q))dot(q.x,q.y,nmCol(q)==='#8fd0ff'?'#8fd0ff':enemyPeer(q)?'#ff5a5a':'#7dff9a',6);dot(mp.x,mp.y,'#ffffff',6)}
let hudK='',hudT=0;
function hud(force){const now=performance.now();const _hw=(typeof thermLvl==='function'&&thermLvl()>=1)||(typeof GQ==='function'&&GQ()<=1);if(!force&&now-hudT<(_hw?250:150))return;hudT=now;/* 7: HUD 150->250 ms svag/termisk */
 const setT=(sel,v)=>{const e=$(sel);if(e&&e._hv!==v){e._hv=v;e.textContent=v}},setW=(sel,v)=>{const e=$(sel),w=Math.round(v)+'%';if(e&&e._hw2!==w){e._hw2=w;e.style.width=w}};/* DOM-skrivning bara vid ändring */
 const z=Z.z==='stad'?(inArena(P.x,P.y)?'Arenan · PvP':'Kronstad'):Z.z==='egypt'&&inArena(P.x,P.y)?'Nilrikets arena · PvP':ZLV[Z.z]?ZN[Z.z]+(safeAt(P.x,P.y)?' · lägret':' · nv '+lvAt(P.x,P.y)):ZN[Z.z];let n=0;for(const q of peers.values())if(q.z===Z.z&&!q.dummy&&!q.bot)n++;let tot=0;for(const q of peers.values())if(!q.dummy&&!q.bot)tot++;/* 12 */
 $('#hud').classList.toggle('low-health',P.dead<=0&&P.hp>0&&P.hp<S.mhp*.25);
 setW('#hpI',Math.max(0,P.hp/S.mhp*100));setT('#hpT',Math.ceil(Math.max(0,P.hp))+' / '+Math.round(S.mhp));
 setW('#mpI',Math.max(0,P.mp/S.mmp*100));setT('#mpT',String(Math.floor(P.mp)));setT('#lvB',String(hero.lvl));setT('#nmT',hero.name);drawPortrait();
 setT('#lvT','Nivå '+hero.lvl+(isNight()?' · natt':''));setW('#xpB',hero.lvl>=60?100:Math.min(100,hero.xp/need(hero.lvl)*100));setT('#goldT',hero.gold+' guld'+(hero.sp||talPts()>talUsed()?' · ✦ poäng':''));
 setT('#zone',z);setT('#potN',String(hero.pots));
 setT('#online',tot?(n?n+' här':'0 här')+' · '+tot+' online':(navigator.onLine===false?'Offline · sparas lokalt':'Ensam här'));
 const abs=abList();for(let i=0;i<5;i++){const b=$('#bA'+i),a=abs[i];if(!a){b.hidden=true;continue}b.hidden=false;const locked=hero.lvl<a.lvl||a.t==='nospec';const bsc=i===0&&a.t==='basic'; // plats 1 kan ha en vanlig förmåga (t.ex. Heligt ljus) – då gäller P.acd[0], inte grundattackens P.scd
  const cd=bsc?Math.max(0,P.scd)/.9:Math.max(0,P.acd[i]||0)/Math.max(.1,a.cd||1);
  const cdS=bsc?Math.max(0,P.scd):Math.max(0,P.acd[i]||0);b.querySelector('span').textContent=locked?(a.t==='nospec'?'Spec':'Nv '+a.lvl):(a.t==='gate'&&P.gate?'↩':cdS>1?String(Math.ceil(cdS)):'');if(!locked)hudCd(i,b,cdS);const bi=abIcon(a.n);if(b.dataset.ic!==a.n){b.dataset.ic=a.n;b.style.backgroundImage=bi}b.style.setProperty('--cd',Math.min(1,cd));b.classList.toggle('dim',locked||P.mp<(a.mp||0)||!!P.db.silence);b.title=a.n}
 {const r=$('#bRoll'),c=Math.max(0,P.rollCd||0);r.style.setProperty('--cd',Math.min(1,c/1.1));hudCd(5,r,c)}
 const chips=[];for(const k in P.db)chips.push([DEBN[k],DEBC[k]]);for(const k in P.buffs)if(buffV(k)&&k!=='wings')chips.push([{dmg:'Mer skada',def:'Stenhud',haste:'Snabb',dr:'Sköld',absorb:P.buffs.absorb?.name||'Absorptionssköld',immune:'Immun',dodge:'Undanglidning',crit:'Kritisk',pimm:'Viljestark'}[k]||k,'#9fe39a']);if(P.hot)chips.push(['Föryngring','#7dff9a']);if(hero.food&&hero.food.until>Date.now())chips.push(['Mätt','#e8c46a']);if(P.duel)chips.push(['Duell: '+P.duel.n,'#ff9ce8']);
 const ck=JSON.stringify(chips);if(ck!==hud.ck){hud.ck=ck;$('#dbuf').replaceChildren(...chips.map(([t,c])=>{const e=el('span',{textContent:t});e.style.borderColor=c;e.style.color=c;return e}))}
 const pf=[];if(P.party)for(const m of P.party.mem){if(m.p===myLab)continue;const q=peers.get(m.p);pf.push([(q?ROLI[peerRole(q)]+' ':'')+m.n,q?q.hp:0,q&&q.z!==Z.z?ZN[q.z]:''])}
 const pk=JSON.stringify(pf);if(pk!==hud.pk){hud.pk=pk;$('#party').replaceChildren(...pf.map(([nm,hp,zz])=>el('div',null,el('b',{textContent:nm+(zz?' · '+zz:'')}),el('i',{style:'width:'+Math.round(hp*100)+'%'}))))}
 const qt=[];for(const id in hero.qa){const q=Q.find(x=>x.id===id);if(q)qt.push(q.n+' '+hero.qa[id]+'/'+q.c)}const s=STORY[hero.story];if(s&&s.ty!=='done')qt.unshift('Berättelse: '+s.n+' '+hero.sb+'/'+s.c);if(hero.tut>=TUT.length&&(hero.jr|0)<JR.length)qt.unshift('Resa: '+JR[hero.jr|0].n);/* v197: följt dagligt mål (hero.dqf) överst */if(hero.dqf>=0&&hero.dq&&hero.dq.ix.includes(hero.dqf)&&!hero.dq.done.includes(hero.dqf)){const dq=DAILY[hero.dqf],dp=qProg(dq,hero.dq,dq.k);qt.unshift('Dagligt: '+dq.n+' '+Math.min(dp,dq.c)+'/'+dq.c)}try{dqTrack(qt)}catch(e){}
 const qk=qt.slice(0,4).join('|');if(qk!==hud.qk){hud.qk=qk;$('#qtrack').replaceChildren(...qt.slice(0,4).map(t=>el('div',{textContent:t})))}
 /* Robin 2026-12-14: quest-trackern döljs i arena och under invasion/ockupation i zonen */
 const hideHud=String(Z.z).startsWith('ar1:')||Z.z==='larena'||(Z.z==='stad'&&inArena(P.x,P.y))||(typeof invOn==='function'&&invOn())||(typeof __occHere==='function'&&__occHere());
 if(hideHud!==hud.hideHud){hud.hideHud=hideHud;$('#qtrack').style.display=hideHud?'none':''}
 let ban='';const wb=worldBoss();if(wb){const st=ZONES[wb.z]&&ZONES[wb.z].cs[wb.camp.id];if(!(st&&st.dead&&Date.now()<st.dead))ban='Jättedraken i '+ZN[wb.z]+' · '+Math.max(0,Math.ceil(25-wb.min))+' min kvar'}
 if(P.dm&&P.dm.lvl&&!P.dm.done){const left=Math.max(0,P.dm.lim-(Date.now()-P.dm.t0));ban='Mytisk+ '+P.dm.lvl+' · '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+' · '+(AFF.find(a=>a.k===P.dm.aff)||{n:''}).n}
 ban=v6Ban(ban);if(Z.z==='bg'&&bgS)ban=bgOk(bgS)?(bgS.w?(bgS.w===bgTeam()?'Seger! ':'Förlust · ')+'ny match snart':(()=>{const me=bgS.s[bgTeam()]|0,op=Math.max(0,...Object.entries(bgS.s).filter(e=>e[0]!==bgTeam()).map(e=>e[1]|0));return 'Ditt lag '+me+' · Bästa motståndare '+op+' (300 vinner)'})()):ban;
 if(ban!==hud.ban){hud.ban=ban;const e=$('#banner');e.textContent=ban;e.hidden=!ban}
 musicTick(.15)}
/* music & sound */
let musT=0,musGain=null;
function music(){if(!AC)return;if(!musGain){musGain=AC.createGain();musGain.connect(AC.destination)}musGain.gain.value=SETG.mus?.045:0}
const SCALES={stad:[0,2,4,7,9],aska:[0,3,5,7,10],frost:[0,2,3,7,8],helv:[0,1,5,6,10],trask:[0,3,5,6,10],oken:[0,1,4,5,7],sjunken:[0,2,5,7,9],himmel:[0,2,4,7,11],vulkan:[0,1,3,5,7,8],borg:[0,2,3,7,9],bg:[0,2,4,5,7],raid:[0,1,3,6,8]};
function musicTick(dt){if(!AC||!SETG.mus||!Z)return;if(!musGain)music();musT-=dt;if(musT>0)return;musT=1.4+Math.random()*2;const sc=SCALES[Z.z]||SCALES[isDung(Z.z)?'raid':'aska'],base=isNight()?110:146.8;
 try{const t=AC.currentTime,note=(f,du,v,type)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.4);gn.gain.exponentialRampToValueAtTime(.001,t+du);o.connect(gn).connect(musGain);o.start(t);o.stop(t+du+.1)};
  const st=sc[Math.random()*sc.length|0]+12*(Math.random()<.5?1:2);note(base*2**(st/12),2.4,.5,'triangle');if(Math.random()<.3)note(base/2*2**(sc[0]/12),3.5,.4,'sine')}catch(e){}}
function snd(k){if(!AC||!SETG.sfx)return;try{const t=AC.currentTime;const tone=(fq,s0,du,type,vol,f2)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(fq,t+s0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s0+du);gn.gain.setValueAtTime(0,t+s0);gn.gain.linearRampToValueAtTime(vol,t+s0+.01);gn.gain.exponentialRampToValueAtTime(.001,t+s0+du);o.connect(gn).connect(AC.destination);o.start(t+s0);o.stop(t+s0+du+.05)};
 if(k==='lvl')[523,659,784,1047].forEach((fq,i)=>tone(fq,i*.09,.6,'triangle',.12));else if(k==='boss'){tone(70,0,1.4,'sawtooth',.22);tone(55,.05,1.6,'square',.1);[392,494,587].forEach((fq,i)=>tone(fq,.5+i*.12,.8,'triangle',.1))}
 else if(k==='swing')tone(300,0,.08,'square',.025,120);else if(k==='cast')tone(400,0,.25,'sine',.06,900);else if(k==='hurt')tone(160,0,.12,'sawtooth',.05,80);else if(k==='ready'){tone(880,0,.12,'sine',.035);tone(1320,.06,.15,'sine',.03)}else if(k==='coin'){tone(1200,0,.08,'square',.03);tone(1600,.06,.1,'square',.03)}else tone(110,0,.6,'sawtooth',.14)}catch(e){}}


/* namnskyltar står still (Robin 14:15): positionen jämnas ut och avrundas till hela pixlar, så små ryck syns inte */
function npStill(o){const r=o._np||(o._np={x:o.x,y:o.y});const dx=o.x-r.x,dy=o.y-r.y;if(Math.abs(dx)>60||Math.abs(dy)>60){r.x=o.x;r.y=o.y}else{r.x+=Math.abs(dx)<1.2?0:dx*.3;r.y+=Math.abs(dy)<1.2?0:dy*.3}return{x:Math.round(r.x),y:Math.round(r.y)}}

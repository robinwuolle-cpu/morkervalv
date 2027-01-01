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

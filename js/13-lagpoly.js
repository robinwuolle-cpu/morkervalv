/* Lågpoly-utseende för Kronstad: platta, ljusa trianglar, kantiga träd och färgglada tak.
   Ändrar BARA hur staden ritas. Kartan, NPC:erna, hus, stånd, portaler och uppdrag är orörda.
   Gamla utseendet: lägg ?gammalstad=1 efter adressen, eller ta bort skriptraden för 13-lagpoly.js i index.html. */
(function(){
const LP=window.LP={on:!/[?&]gammalstad=1/.test(location.search)};
if(!LP.on||typeof floorTile!=='function'||typeof wallTile!=='function'||typeof PAL==='undefined')return;
const hash=(a,b,c)=>{let x=Math.imul((a|0)+101,374761393)^Math.imul((b|0)+977,668265263)^Math.imul((c|0)+13,1274126177);x=Math.imul(x^(x>>>13),1274126177);return((x^(x>>>16))>>>0)/4294967296};
const col=(c,k)=>'rgb('+Math.min(255,c[0]*k|0)+','+Math.min(255,c[1]*k|0)+','+Math.min(255,c[2]*k|0)+')';
const tri=(a,b,c,d,e,f,fill)=>{g.fillStyle=fill;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineTo(e,f);g.closePath();g.fill()};
const STONE=[[218,210,192],[206,198,180]],GRASS=[[190,216,114],[178,208,106]],WATER=[78,186,228],HILL=[[200,222,122],[186,212,112]];
const ROOF=[[230,106,86],[242,160,78],[88,142,214],[94,172,186]];
/* ljusare palett för kartor, minikarta och dis */
Object.assign(PAL.stad,{f:['#d9d0bc','#d4cab5','#ddd4c0','#d0c7b2'],w:['#cfc7b3','#cbc3af','#d3cbb7','#c8c0ac'],top:'#efe9d6',face:'#b9b09a',fog:.1});
const isW=v=>v===1||v===2;
const grassAt=(tx,ty)=>{if(Math.hypot(tx-36.5,ty-37)<13||Math.hypot(tx-36.5,ty-57.5)<12||(ty>=8&&ty<=24&&tx>=7&&tx<=65))return 0;return hash(tx>>2,ty>>2,5)>.42?1:0};
const _floor=floorTile;
floorTile=function(sx,sy,tx,ty){
 if(Z.z!=='stad')return _floor.apply(this,arguments);
 const gr=grassAt(tx,ty),pal=gr?GRASS:STONE,a=pal[hash(tx,ty,1)<.5?0:1],k1=.95+hash(tx,ty,2)*.1,k2=.95+hash(tx,ty,3)*.1;
 g.fillStyle=col(a,(k1+k2)/2);g.fillRect(sx,sy,T,T);
 if(hash(tx,ty,4)<.5){tri(sx,sy,sx+T,sy,sx,sy+T,col(a,k1+.03));tri(sx+T,sy,sx+T,sy+T,sx,sy+T,col(a,k2-.03))}
 else{tri(sx,sy,sx+T,sy,sx+T,sy+T,col(a,k1+.03));tri(sx,sy,sx+T,sy+T,sx,sy+T,col(a,k2-.03))}};
const _water=waterTile;
waterTile=function(sx,sy,tx,ty,tm){
 if(Z.z!=='stad')return _water.apply(this,arguments);
 const k1=.94+hash(tx,ty,6)*.1,k2=.94+hash(tx,ty,7)*.1,sh=Math.sin(tm*1.6+tx*.7+ty*1.3)>.7?.1:0;
 g.fillStyle=col(WATER,(k1+k2)/2);g.fillRect(sx,sy,T,T);
 tri(sx,sy,sx+T,sy,sx,sy+T,col(WATER,k1+sh));tri(sx+T,sy,sx+T,sy+T,sx,sy+T,col(WATER,k2-.04+sh))};
/* hus som ligger på en kakel */
const houseAt=(tx,ty)=>{for(let i=0;i<HOUSES.length;i++){const h=HOUSES[i];if(tx>=h[0]&&tx<h[0]+h[2]&&ty>=h[1]&&ty<h[1]+h[3])return i}return -1};
/* "djup" kakel = mer än 2 rutor från öppen mark (blir gräsbevuxen kulle utanför muren) */
function deepOf(){if(Z.lpD&&Z.lpD.M===Z.M)return Z.lpD.a;const N=Z.N,M=Z.M,a=new Uint8Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(M[y*N+x]!==1)continue;let near=false;for(let j=-2;j<=2&&!near;j++)for(let i=-2;i<=2;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=N||Y>=N)continue;const v=M[Y*N+X];if(v===0||v===3||v===2){near=true;break}}a[y*N+x]=near?0:1}
 Z.lpD={M:Z.M,a};return a}
function pine(px,py,s,h){const c1=[96,168,92],c2=[132,192,96];
 tri(px-5*s,py,px+5*s,py,px,py+10*s,col([120,84,56],1));
 for(let k=0;k<3;k++){const w=(20-k*5)*s,y0=py-k*13*s,y1=y0-22*s;tri(px-w,y0,px,y1,px,y0,col(c2,1.04));tri(px,y1,px+w,y0,px,y0,col(c1,.92))}}
const _wall=wallTile;
wallTile=function(sx,sy,tx,ty,tm){
 if(Z.z!=='stad')return _wall.apply(this,arguments);
 const N=Z.N,M=Z.M,i=ty*N+tx,house=M[i]===2,bv=ty+1<N?M[i+N]:1,below=isW(bv),av=ty>0?M[i-N]:1,above=isW(av);
 if(house){const hi=houseAt(tx,ty),rc=ROOF[(hi<0?hash(tx,ty,9)*4|0:(hi*7+3)%4)],lx=tx>0&&M[i-1]===2,rx=tx<N-1&&M[i+1]===2;
  if(!below){g.fillStyle=col([244,236,214],1);g.fillRect(sx,sy+T-30,T,30);tri(sx,sy+T-30,sx+T,sy+T-30,sx,sy+T,col([250,244,224],1));tri(sx+T,sy+T-30,sx+T,sy+T,sx,sy+T,col([226,216,192],1));
   g.fillStyle='rgba(120,96,70,.35)';g.fillRect(sx,sy+T-4,T,4);
   const m3=(tx+ty)%3;if(m3===0){g.fillStyle='#8a6a44';g.fillRect(sx+10,sy+T-27,28,18);g.fillStyle=isNight()?'#ffe08a':'#7cc6ea';g.fillRect(sx+12,sy+T-25,24,14);g.fillStyle='#8a6a44';g.fillRect(sx+23,sy+T-25,2,14)}
   else if(m3===1){g.fillStyle='#b99a74';g.fillRect(sx+6,sy+T-28,T-12,2)}}
  g.fillStyle=col(rc,1);g.fillRect(sx,sy-30,T,T);
  tri(sx,sy-30,sx+T,sy-30,sx,sy-30+T,col(rc,1.08));tri(sx+T,sy-30,sx+T,sy-30+T,sx,sy-30+T,col(rc,.9));
  g.fillStyle='rgba(0,0,0,.12)';for(let k=0;k<2;k++)g.fillRect(sx,sy-30+14+k*20,T,2);
  if(!above){g.fillStyle='#fff3d6';g.fillRect(sx,sy-30,T,4)}
  if(!lx){g.fillStyle='rgba(255,255,255,.2)';g.fillRect(sx,sy-30,3,T)}
  if(!rx){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(sx+T-3,sy-30,3,T)}
  return}
 const deep=deepOf()[i];
 if(deep){const a=HILL[hash(tx,ty,1)<.5?0:1],k1=.94+hash(tx,ty,2)*.12,k2=.94+hash(tx,ty,3)*.12;
  g.fillStyle=col(a,1);g.fillRect(sx,sy-18,T,T+18);
  if(hash(tx,ty,4)<.5){tri(sx,sy-18,sx+T,sy-18,sx,sy+T,col(a,k1+.04));tri(sx+T,sy-18,sx+T,sy+T,sx,sy+T,col(a,k2-.04))}else{tri(sx,sy-18,sx+T,sy-18,sx+T,sy+T,col(a,k1+.04));tri(sx,sy-18,sx+T,sy+T,sx,sy+T,col(a,k2-.04))}
  const r=hash(tx,ty,8);if(r>.7)pine(sx+T/2+(hash(tx,ty,11)-.5)*20,sy+T-14,.8+hash(tx,ty,12)*.5,r);return}
 /* stadsmur i ljus sten */
 if(!below){g.fillStyle=col([200,192,176],1);g.fillRect(sx,sy+T-18,T,18);tri(sx,sy+T-18,sx+T,sy+T-18,sx,sy+T,col([210,202,186],1));tri(sx+T,sy+T-18,sx+T,sy+T,sx,sy+T,col([184,176,160],1));g.fillStyle='rgba(90,70,50,.25)';g.fillRect(sx,sy+T-4,T,4)}
 const a=[226,219,200],k1=.96+hash(tx,ty,2)*.08,k2=.96+hash(tx,ty,3)*.08;
 g.fillStyle=col(a,1);g.fillRect(sx,sy-18,T,T);
 tri(sx,sy-18,sx+T,sy-18,sx,sy+T-18,col(a,k1+.03));tri(sx+T,sy-18,sx+T,sy+T-18,sx,sy+T-18,col(a,k2-.04));
 if(!above){g.fillStyle='#fffaf0';g.fillRect(sx,sy-18,T,3)}
 g.strokeStyle='rgba(120,100,80,.22)';g.lineWidth=1.5;g.beginPath();g.moveTo(sx,sy+6);g.lineTo(sx+T,sy+6);g.stroke()};
/* ingen smutsig kornighet över staden (men behåll den i andra zoner) */
const _v5=v5Floor;
v5Floor=function(){if(Z.z!=='stad')return _v5.apply(this,arguments);const gp=grungeP;grungeP=null;try{return _v5.apply(this,arguments)}finally{if(gp)grungeP=gp}};
})();

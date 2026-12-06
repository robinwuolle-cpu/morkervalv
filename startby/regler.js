/* Startbyn: kollision och rörelse. Inget DOM, så det kan testas i Node. */
(function(root){
'use strict';
const CELL=.2,HALF=22,N=Math.round(HALF*2/CELL);
/* Spärrkarta ur geometrin: allt mellan knähöjd och bröst spärrar. Granarnas kronor ("barr") räknas inte, bara stammen. */
function blockMap(model,posed){
 const grid=new Uint8Array(N*N),mark=(x,z)=>{const i=Math.floor((x+HALF)/CELL),j=Math.floor((z+HALF)/CELL);if(i>=0&&j>=0&&i<N&&j<N)grid[j*N+i]=1};
 model.parts.forEach((part,k)=>{if(part.name==='Mark'||part.name==='Moln')return;part.prims.forEach((p,q)=>{
  const mat=model.materials[p.material];if(mat&&mat.name.startsWith('barr'))return;const P=posed[k][q].pos,I=p.idx;
  for(let t=0;t<I.length;t+=3){const v=[0,1,2].map(c=>[P[I[t+c]*3],P[I[t+c]*3+1],P[I[t+c]*3+2]]);
   if(Math.max(v[0][1],v[1][1],v[2][1])<.25||Math.min(v[0][1],v[1][1],v[2][1])>1.2)continue;
   const len=Math.max(...[[0,1],[1,2],[2,0]].map(([a,b])=>Math.hypot(v[a][0]-v[b][0],v[a][2]-v[b][2]))),n=Math.min(80,Math.ceil(len/(CELL*.7))||1);
   for(let a=0;a<=n;a++)for(let b=0;a+b<=n;b++){const u=a/n,w=b/n,s=1-u-w,y=v[0][1]*s+v[1][1]*u+v[2][1]*w;
    if(y>=.25&&y<=1.2)mark(v[0][0]*s+v[1][0]*u+v[2][0]*w,v[0][2]*s+v[1][2]*u+v[2][2]*w)}}})});
 return grid}
function blocked(grid,x,z,r){
 if(Math.abs(x)>HALF-.6||Math.abs(z)>HALF-.6)return true;
 const i0=Math.floor((x-r+HALF)/CELL),i1=Math.floor((x+r+HALF)/CELL),j0=Math.floor((z-r+HALF)/CELL),j1=Math.floor((z+r+HALF)/CELL);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(!grid[j*N+i])continue;
  const cx=Math.max(i*CELL-HALF,Math.min(x,(i+1)*CELL-HALF)),cz=Math.max(j*CELL-HALF,Math.min(z,(j+1)*CELL-HALF));
  if((x-cx)**2+(z-cz)**2<r*r)return true}
 return false}
/* flytta i små steg och glid längs väggar */
function move(grid,pos,dx,dz,r){const n=Math.ceil(Math.hypot(dx,dz)/(CELL*.5))||1;let [x,z]=pos;
 for(let i=0;i<n;i++){if(!blocked(grid,x+dx/n,z,r))x+=dx/n;if(!blocked(grid,x,z+dz/n,r))z+=dz/n}
 return[x,z]}
/* träffar ett slag målet? facing = vinkel runt y, 0 = +z */
function hits(pos,facing,target,reach){const dx=target[0]-pos[0],dz=target[1]-pos[1],d=Math.hypot(dx,dz);
 return d<=reach&&(d<.01||(dx*Math.sin(facing)+dz*Math.cos(facing))/d>.45)}
const API={blockMap,blocked,move,hits,CELL,HALF};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.MVBY=API;
})(this);

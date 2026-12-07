/* Zon i 3D: ritar spelets egen zon (rutnät, monster, hjälte, andra spelare) utifrån data från huvudspelet.
   Spelet styr allt (rörelse, strid, plundring); den här sidan är bara vyn. Körs som iframe (zon.html) över spelets canvas. */
(async function(){
'use strict';
const G=window.MVGLB,$=s=>document.querySelector(s),say=t=>{$('#msg').textContent=t};
addEventListener('error',e=>say('Fel: '+e.message+' ('+(e.filename||'').split('/').pop()+':'+e.lineno+')'));addEventListener('unhandledrejection',e=>say('Fel: '+(e.reason&&e.reason.message||e.reason)));
const cv=$('#view'),gl=cv.getContext('webgl2',{antialias:true,stencil:false});
if(!gl){say('Webbläsaren saknar WebGL 2.');return}
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;
uniform mat4 vp,model;out vec3 vn;out vec3 vw;out vec2 vuv;out vec3 vc;
void main(){vec4 w=model*vec4(p,1.);vw=w.xyz;vn=mat3(model)*n;vuv=uv;vc=c;gl_Position=vp*w;}`;
const FS=`#version 300 es
precision highp float;
in vec3 vn;in vec3 vw;in vec2 vuv;in vec3 vc;
uniform sampler2D tex;uniform vec3 emissive,tint,eye,center,sun,fogc,amb0,amb1;uniform vec2 fogr;uniform int kind;out vec4 o;
void main(){
 if(kind==2){float d=length(vw.xz-center.xz)/.75;o=vec4(.03,.02,.04,.45*(1.-smoothstep(.4,1.,d)));return;}
 vec3 N=normalize(vn);if(dot(N,eye-vw)<0.)N=-N;
 vec3 base=pow(texture(tex,vuv).rgb,vec3(2.2))*vc;
 float key=max(dot(N,sun),0.);
 vec3 amb=mix(amb0,amb1,N.y*.5+.5);
 vec3 rgb=pow(base*(amb+vec3(.85,.62,.45)*key)+emissive+tint,vec3(1./2.2));
 float fog=smoothstep(fogr.x,fogr.y,length(vw.xz-center.xz));
 o=vec4(mix(rgb,fogc,fog),1.);}`;
const SVS=`#version 300 es
out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,0.,1.);}`;
const SFS=`#version 300 es
precision highp float;in vec2 q;uniform float pitch,aspect;uniform vec3 top,hor;out vec4 o;
void main(){vec3 d=normalize(vec3(q.x*.365*aspect,q.y*.365,-1.));float c=cos(pitch),s=sin(pitch);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
 float h=d.y;vec3 col=mix(hor,top,smoothstep(-.02,.45,h));
 vec2 g=vec2(atan(d.x,-d.z),h)*90.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
 if(r>.985&&h>.1)col+=vec3(.9,.5,.3)*(1.-smoothstep(.05,.2,length(fract(g)-.5)));
 o=vec4(col,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
const link=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p};
const pr=link(VS,FS),skyPr=link(SVS,SFS),skyVao=gl.createVertexArray();gl.useProgram(pr);
const U={};for(const n of ['vp','model','tex','emissive','tint','eye','center','sun','fogc','amb0','amb1','fogr','kind'])U[n]=gl.getUniformLocation(pr,n);
const SU={pitch:gl.getUniformLocation(skyPr,'pitch'),aspect:gl.getUniformLocation(skyPr,'aspect'),top:gl.getUniformLocation(skyPr,'top'),hor:gl.getUniformLocation(skyPr,'hor')};
const white=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,white);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));

async function open(url){const r=await fetch(url+'?v=5');if(!r.ok)throw new Error(url+' ('+r.status+')');
 const model=G.parse(await r.arrayBuffer()),posed=G.pose(model,null,0);
 const textures=await Promise.all(model.images.map(async im=>{const bmp=await createImageBitmap(new Blob([im.bytes],{type:im.mime}));
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp);gl.generateMipmap(gl.TEXTURE_2D);return t}));
 const gpu=model.parts.map((part,i)=>part.prims.map((p,k)=>{const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const attr=(loc,data,n)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0);return b};
  const pos=attr(0,posed[i][k].pos,3),nrm=attr(1,posed[i][k].nrm,3);attr(2,Float32Array.from(p.uv),2);attr(3,Float32Array.from(p.col),p.colN);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.idx,gl.STATIC_DRAW);gl.bindVertexArray(null);
  const m=model.materials[p.material];return{vao,pos,nrm,n:p.idx.length,tex:textures[m.image],emissive:m.emissive}}));
 return{model,posed,gpu}}
function refresh(obj,posed){posed.forEach((part,i)=>part.forEach((p,k)=>{const g=obj.gpu[i][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)}))}

/* en rigg per figur (hjälten och andra spelare): egna noder så att alla kan ha egen pose */
function makeRig(obj){const nodes=obj.model.nodes,id=n=>nodes.findIndex(x=>x.name===n);return{obj,nodes,id,rest:nodes.map(n=>({t:n.t.slice(),r:n.r.slice()})),rootNode:id('Paladin'),UPPER:['Bal','Huvud','Arm_V','Arm_H','Hammare'].filter(n=>id(n)>=0)}}
const qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
const SCALE=.98,ID4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
/* kvaternioner för kroppsvridning och lutning */
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qv=(q,v)=>{const u=q,c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],d=[u[1]*c[2]-u[2]*c[1],u[2]*c[0]-u[0]*c[2],u[0]*c[1]-u[1]*c[0]];return[v[0]+2*(q[3]*c[0]+d[0]),v[1]+2*(q[3]*c[1]+d[1]),v[2]+2*(q[3]*c[2]+d[2])]};
const HIP=[0,.32,0],SHOULDER=[0,.8,0];
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
function animate(R,state){const nodes=R.nodes,id=R.id,rest=R.rest,rootNode=R.rootNode,UPPER=R.UPPER,hero=R.obj;
const swingAround=(name,pivot,a)=>{const i=id(name);if(i<0)return;const t=rest[i].t,y=t[1]-pivot[1],z=t[2]-pivot[2],c=Math.cos(a),s=Math.sin(a);
 nodes[i].t=[t[0],pivot[1]+y*c-z*s,pivot[2]+y*s+z*c];nodes[i].r=qx(a)};
 const t=state.time,w=state.walk,st=state.stride,s=Math.sin(st)*w,c=Math.cos(st)*w,idle=1-w;
 rest.forEach((r,i)=>{nodes[i].t=r.t.slice();nodes[i].r=r.r.slice()});
 /* anfall med yxan: .35 s lutar den bakåt, sedan snabbt hugg framåt, sedan återgång */
 let atk=0,chop=0,yaw=0,lean=0,lunge=0;
 if(state.attack>=0){const u=state.attack;atk=1;
  if(u<.35){const e=ease(u/.35);chop=-.9*e;yaw=-.42*e;lean=-.14*e;lunge=.5*e}
  else if(u<.5){const e=1-Math.pow(1-(u-.35)/.15,2);chop=mix(-.9,1.35,e);yaw=mix(-.42,.5,e);lean=mix(-.14,.26,e);lunge=mix(.5,1,e)}
  else{const e=ease((u-.5)/.5);chop=mix(1.35,0,e);yaw=mix(.5,0,e);lean=mix(.26,0,e);lunge=1-e}}
 swingAround('Ben_V',rest[id('Ben_V')].t,s*.8-.45*lunge);swingAround('Ben_H',rest[id('Ben_H')].t,-s*.8+.3*lunge);
 /* händerna och yxan bärs som ett stycke */
 const a=atk?chop:-s*.18+.03+Math.sin(t*1.7)*.03*idle;
 for(const n of ['Arm_V','Arm_H','Hammare'])swingAround(n,SHOULDER,a);
 const headYaw=-yaw*.6+Math.sin(st)*w*.08+Math.sin(t*.8)*.08*idle,headPitch=-lean*.4*atk+Math.sin(t*1.3)*.03*idle+.03*w;
 nodes[id('Huvud')].r=qm(qy(headYaw),qx(headPitch));
 const bob=Math.abs(c)*.05+Math.sin(t*2.2)*.012*idle-.05*lunge;
 for(const n of UPPER)nodes[id(n)].t[1]+=bob;
 const tw=qm(qy(yaw+s*.14),qx(lean+.06*w+Math.sin(t*2.2)*.01*idle));
 for(const n of UPPER){const o=nodes[id(n)],v=qv(tw,[o.t[0]-HIP[0],o.t[1]-HIP[1],o.t[2]-HIP[2]]);o.t=[HIP[0]+v[0],HIP[1]+v[1],HIP[2]+v[2]+.12*lunge];o.r=qm(tw,o.r)}
 const root=nodes[rootNode];root.t=[state.pos[0],0,state.pos[1]];root.r=qy(state.facing);root.s=[SCALE,SCALE,SCALE];
 hero.posed=G.pose(hero.model,null,0);refresh(hero,hero.posed)}


const UNIT=48,CH=24;
/* teman per zon (färger i sRGB 0..255); okända zoner får en neutral standard */
const THEMES={aska:{f:[[70,58,52],[78,64,56],[64,53,48],[84,66,56]],ember:[240,110,40],wt:[116,88,74],ws:[66,50,46],w:[255,120,44],sky:[[.07,.04,.08],[.62,.26,.12]],fog:[.30,.13,.10],amb0:[.34,.26,.30],amb1:[.58,.46,.50],fr:[34,100]}};
let TH=THEMES.aska,MAP=null,chunks=[],props=null,PAINT=null;
const lin=c=>c.map(v=>Math.pow(v/255,2.2));
const hash=(a,b,c)=>{let x=Math.imul((a|0)+101,374761393)^Math.imul((b|0)+977,668265263)^Math.imul((c|0)+13,1274126177);x=Math.imul(x^(x>>>13),1274126177);return((x^(x>>>16))>>>0)/4294967296};
function Buf(){return{p:[],n:[],u:[],c:[]}}
function tri(B,a,b,c,col){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
 for(const v of [a,b,c]){B.p.push(v[0],v[1],v[2]);B.n.push(nx,ny,nz);B.u.push(0,0);B.c.push(col[0],col[1],col[2])}}
const quad=(B,a,b,c,d,col)=>{tri(B,a,b,c,col);tri(B,a,c,d,col)};
function box(B,cx,y0,cz,sx,sy,sz,col){const x0=cx-sx/2,x1=cx+sx/2,z0=cz-sz/2,z1=cz+sz/2,y1=y0+sy,sd=lin([0,0,0]);
 const k=(f)=>col.map(v=>v*f);
 quad(B,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],col);quad(B,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],k(.8));quad(B,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],k(.7));
 quad(B,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],k(.75));quad(B,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],k(.65))}
function cone(B,cx,y0,cz,r,h,col,n){n=n||5;const top=[cx,y0+h,cz];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;tri(B,[cx+Math.cos(a)*r,y0,cz+Math.sin(a)*r],[cx+Math.cos(b)*r,y0,cz+Math.sin(b)*r],top,col.map(v=>v*(.75+.25*Math.cos(a))))}}
function upload(B){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const a=(loc,d,n)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,Float32Array.from(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0)};
 a(0,B.p,3);a(1,B.n,3);a(2,B.u,2);a(3,B.c,3);gl.bindVertexArray(null);return{vao,n:B.p.length/3}}
/* rutnätet blir lågpoly: golv som två trianglar, kantvägg som spetsiga stenar */
function buildMap(N,M){for(const c of chunks)gl.deleteVertexArray(c.vao);chunks=[];
 const at=(x,y)=>x<0||y<0||x>=N||y>=N?1:M[y*N+x],wall=t=>t===1||t===2,F=TH.f.map(lin),WT=lin(TH.wt),WS=lin(TH.ws),WA=lin(TH.w),EM=lin(TH.ember);
 for(let cy=0;cy<N;cy+=CH)for(let cx=0;cx<N;cx+=CH){const B=Buf();
  for(let y=cy;y<Math.min(N,cy+CH);y++)for(let x=cx;x<Math.min(N,cx+CH);x++){const t=M[y*N+x],h=hash(x,y,1),h2=hash(x,y,2);
   if(t===3){quad(B,[x,-.18,y+1],[x+1,-.18,y+1],[x+1,-.18,y],[x,-.18,y],WA.map(v=>v*(.85+.3*h)));continue}
   if(!wall(t)){const f=F[(h*4)|0],k=.88+.2*h2,col=f.map(v=>v*k),j=(hash(x,y,3)-.5)*.14,j2=(hash(x,y,4)-.5)*.14;
    tri(B,[x,j,y+1],[x+1,j2,y+1],[x+1,j,y],col);tri(B,[x,j,y+1],[x+1,j,y],[x,j2,y],col.map(v=>v*1.06));
    if(h2>.985){const e=EM.map(v=>v*(.7+.6*h));box(B,x+.5,0,y+.5,.14,.05,.14,e)}continue}
   const nb=[at(x,y-1),at(x+1,y),at(x,y+1),at(x-1,y)];if(nb.every(wall)&&at(x-1,y-1)>0&&at(x+1,y-1)>0&&at(x-1,y+1)>0&&at(x+1,y+1)>0&&!(nb[0]===3||nb[1]===3||nb[2]===3||nb[3]===3)&&wall(at(x-1,y-1))&&wall(at(x+1,y-1))&&wall(at(x-1,y+1))&&wall(at(x+1,y+1)))continue;
   const H=.8+h*1.5+(h2>.8?.8:0),ap=[x+.5+(h2-.5)*.4,H+.45+h*.5,y+.5+(h-.5)*.4],col=WT.map(v=>v*(.85+.3*h2)),sd=WS.map(v=>v*(.8+.3*h));
   const c=[[x,H,y],[x+1,H,y],[x+1,H,y+1],[x,H,y+1]];
   for(let i=0;i<4;i++)tri(B,c[i],c[(i+1)%4],ap,col.map(v=>v*(i%2?1.0:.82)));
   if(nb[0]!==1&&nb[0]!==2)quad(B,[x+1,0,y],[x,0,y],[x,H,y],[x+1,H,y],sd);
   if(!wall(nb[1]))quad(B,[x+1,0,y+1],[x+1,0,y],[x+1,H,y],[x+1,H,y+1],sd.map(v=>v*.85));
   if(!wall(nb[2]))quad(B,[x,0,y+1],[x+1,0,y+1],[x+1,H,y+1],[x,H,y+1],sd.map(v=>v*1.1));
   if(!wall(nb[3]))quad(B,[x,0,y],[x,0,y+1],[x,H,y+1],[x,H,y],sd.map(v=>v*.75))}
  if(B.p.length){const g=upload(B);g.cx=cx+CH/2;g.cy=cy+CH/2;chunks.push(g)}}}
function buildProps(st){const B=Buf(),w=lin([226,226,230]);
 for(const n of st.nodes||[]){if(!n.a)continue;const x=n.x/UNIT,z=n.y/UNIT;
  if(n.o){box(B,x,0,z,.5,.34,.5,lin([96,110,140]));box(B,x+.08,.34,z-.04,.28,.4,.28,lin([150,176,220]))}
  else{cone(B,x,0,z,.4,.7,lin([86,150,70]),5);cone(B,x+.28,0,z+.12,.26,.5,lin([120,190,80]),4);box(B,x-.2,0,z-.2,.14,.2,.14,lin([230,90,110]))}}
 for(const c of st.chests||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.9,.5,.6,lin([130,84,48]));box(B,x,.5,z,.92,.18,.62,lin([226,176,66]))}
 for(const c of st.torches||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.14,1.7,.14,lin([88,62,44]));cone(B,x,1.7,z,.26,.5,lin([255,170,60]),5)}
 for(const c of st.wps||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,1.1,.3,1.1,lin([150,150,160]));cone(B,x,.3,z,.5,1.8,lin([100,190,255]),6)}
 for(const c of st.portals||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x-1.3,0,z,.6,3.4,.6,lin([110,100,130]));box(B,x+1.3,0,z,.6,3.4,.6,lin([110,100,130]));box(B,x,3.2,z,3.2,.5,.6,lin([110,100,130]));box(B,x,.1,z,2,3,.1,lin([170,90,255]))}
 for(const c of st.st||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.14,2,.14,lin([88,62,44]));box(B,x,1.5,z,1.0,.6,.1,lin([226,214,170]))}
 if(props)gl.deleteVertexArray(props.vao);props=B.p.length?upload(B):null}

/* modeller: hjälte och spelare delar paladinen; monster har en modell per typ som ritas med egen matris */
let hero,mobM={};
try{say('Laddar …');const L=await Promise.all([open('startby/paladin.glb'),open('startby/mob_skelett.glb'),open('startby/mob_vandod.glb'),open('startby/mob_gast.glb')]);hero=L[0];mobM=[L[1],L[2],L[3]]}
catch(e){console.error(e);say('Kunde inte ladda: '+e.message);return}
const MOBI=t=>mobM[t>=0&&t<3?t:0];
const R0=makeRig(hero),HS={pos:[0,0],facing:0,walk:0,stride:0,attack:-1,time:0,sw:null,init:false};
const PEERS=new Map(),LB=new Map();let ST=null,ZOOM=1,pend=new Set();
const lbl=$('#lbls');
const label=(id,cls)=>{let e=LB.get(id);if(!e){e={d:document.createElement('div'),vis:false};e.d.className='lb '+cls;lbl.append(e.d);LB.set(id,e)}return e};
const pops=[];

addEventListener('message',async e=>{const m=e.data;if(!m||e.source!==parent)return;
 if(m.t==='map'){TH=THEMES[m.z]||TH;MAP={z:m.z,N:m.N};buildMap(m.N,m.M);say('')}
 else if(m.t==='st'){ST=m;ST.at=performance.now();if(!HS.init&&m.hero){HS.pos=[m.hero.x/UNIT,m.hero.y/UNIT];HS.init=true}}
 else if(m.t==='props')buildProps(m)
 else if(m.t==='pop')pops.push({x:m.x/UNIT,z:m.y/UNIT,y:2.2,t:0,txt:m.txt,c:m.c||'#fff'})});
parent.postMessage({t:'ready'},location.origin);

async function addPeer(p){if(pend.has(p.id))return;pend.add(p.id);try{const o=await open('startby/paladin.glb');PEERS.set(p.id,{rig:makeRig(o),state:{pos:[p.x/UNIT,p.y/UNIT],facing:0,walk:0,stride:0,attack:-1,time:0},sw:p.sw,tx:p.x/UNIT,tz:p.y/UNIT})}catch(e){console.warn(e)}pend.delete(p.id)}
const MV=new Map();
function stepAll(dt){if(!ST)return;const h=ST.hero;
 if(h){const tx=h.x/UNIT,tz=h.y/UNIT,dx=tx-HS.pos[0],dz=tz-HS.pos[1],d=Math.hypot(dx,dz);HS.pos=Math.hypot(dx,dz)>6?[tx,tz]:[HS.pos[0]+dx*Math.min(1,dt*28),HS.pos[1]+dz*Math.min(1,dt*28)];
  HS.facing+=Math.atan2(Math.sin(Math.PI/2-h.f-HS.facing),Math.cos(Math.PI/2-h.f-HS.facing))*Math.min(1,dt*16);
  HS.walk+=((d/Math.max(dt,.001)>1.2?1:0)-HS.walk)*Math.min(1,dt*10);HS.stride+=d*3.4;HS.time+=dt;
  if(HS.sw!==null&&h.sw!==HS.sw&&HS.attack<0)HS.attack=0;HS.sw=h.sw;if(HS.attack>=0){HS.attack+=dt/.45;if(HS.attack>=1)HS.attack=-1}}
 animate(R0,HS);
 const ids=new Set();for(const q of ST.peers||[]){ids.add(q.id);const p=PEERS.get(q.id);if(!p){if(PEERS.size+pend.size<8)addPeer({id:q.id,x:q.x,y:q.y,sw:q.sw});continue}
  p.tx=q.x/UNIT;p.tz=q.y/UNIT;p.n=q.n;p.f=q.f;if(q.sw!==p.sw){p.sw=q.sw;if(p.state.attack<0)p.state.attack=0}}
 for(const [id,p] of PEERS){if(!ids.has(id)){PEERS.delete(id);const l=LB.get('p'+id);if(l){l.d.remove();LB.delete('p'+id)}continue}
  const st=p.state,dx=(p.tx-st.pos[0])*Math.min(1,dt*24),dz=(p.tz-st.pos[1])*Math.min(1,dt*24),d=Math.hypot(dx,dz);st.pos=[st.pos[0]+dx,st.pos[1]+dz];st.time+=dt;
  if(d>1e-3){const w=Math.atan2(dx,dz);st.facing+=Math.atan2(Math.sin(w-st.facing),Math.cos(w-st.facing))*Math.min(1,dt*12)}
  st.walk+=((d/Math.max(dt,.001)>1.2?1:0)-st.walk)*Math.min(1,dt*10);st.stride+=d*3.4;if(st.attack>=0){st.attack+=dt/.55;if(st.attack>=1)st.attack=-1}animate(p.rig,st)}
 for(const q of pops){q.t+=dt;q.y+=dt*1.1}for(let i=pops.length-1;i>=0;i--)if(pops[i].t>1.2){const l=LB.get('o'+i);pops.splice(i,1)}}

const shadowVao=gl.createVertexArray(),shadowBuf=gl.createBuffer();gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferData(gl.ARRAY_BUFFER,72,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
const TAN=Math.tan(.35),SUN=(()=>{const v=[-.45,.6,.5],l=Math.hypot(...v);return v.map(x=>x/l)})();
let pitch=.82,wide=false;$('#cam').addEventListener('click',()=>{wide=!wide;$('#cam').textContent=wide?'Uppifrån':'Panorama'});
const mobMat=(x,y,z,a,k)=>{const c=Math.cos(a)*k,s=Math.sin(a)*k;return[c,0,-s,0,0,k,0,0,s,0,c,0,x,y,z,1]};
function draw(now){
 const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.05,.03,.05,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 pitch+=((wide?.22:.82)-pitch)*.09;
 const asp=w/h,dist=(17+(.82-pitch)*12)*ZOOM*Math.max(1,.8/asp),t=[HS.pos[0],.8+(.82-pitch)*5,HS.pos[1]],c=Math.cos(pitch),s=Math.sin(pitch),eye=[t[0],t[1]+s*dist,t[2]+c*dist];
 const up=[0,c,-s],back=[0,s,c],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],f=1/TAN,near=.5,far=260;
 const V=[1,up[0],back[0],0,0,up[1],back[1],0,0,up[2],back[2],0,-eye[0],-dot(up,eye),-dot(back,eye),1],P=[f/asp,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0],VP=G.mul(P,V);
 gl.disable(gl.DEPTH_TEST);gl.useProgram(skyPr);gl.uniform1f(SU.pitch,pitch);gl.uniform1f(SU.aspect,asp);gl.uniform3fv(SU.top,TH.sky[0]);gl.uniform3fv(SU.hor,TH.sky[1]);gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(pr);gl.uniform3fv(U.sun,SUN);gl.uniformMatrix4fv(U.vp,false,VP);gl.uniform3fv(U.eye,eye);gl.uniform3fv(U.center,t);gl.uniform1i(U.tex,0);gl.uniform3fv(U.fogc,TH.fog);gl.uniform3fv(U.amb0,TH.amb0);gl.uniform3fv(U.amb1,TH.amb1);gl.uniform2fv(U.fogr,TH.fr);
 gl.uniform3f(U.tint,0,0,0);gl.uniform3f(U.emissive,0,0,0);gl.uniform1i(U.kind,0);gl.activeTexture(gl.TEXTURE0);
 gl.uniformMatrix4fv(U.model,false,ID4);gl.bindTexture(gl.TEXTURE_2D,white);
 for(const k of chunks)if(Math.hypot(k.cx-t[0],k.cy-t[2])<CH*1.2+TH.fr[1]){gl.bindVertexArray(k.vao);gl.drawArrays(gl.TRIANGLES,0,k.n)}
 if(props){gl.bindVertexArray(props.vao);gl.drawArrays(gl.TRIANGLES,0,props.n)}
 const paint=obj=>{for(const part of obj.gpu)for(const g of part){gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}};
 gl.uniform3f(U.emissive,0,0,0);
 const blobs=[HS.pos];
 if(ST&&ST.hero&&!ST.hero.dead)paint(hero);
 for(const p of PEERS.values()){paint(p.rig.obj);blobs.push(p.state.pos)}
 /* monster: en matris per instans */
 const tm=now/1000,lab=[];
 for(const m of (ST&&ST.mobs)||[]){if(m.d)continue;const x=m.x/UNIT,z=m.y/UNIT;let e=MV.get(m.i);if(!e){e={x,z,f:0,mv:0};MV.set(m.i,e)}
  const dx=x-e.x,dz=z-e.z,dd=Math.hypot(dx,dz);e.mv+=((dd>.002?1:0)-e.mv)*.2;
  let tf=dd>.004?Math.atan2(dx,dz):e.f;if(m.h>0||m.a){const hx=HS.pos[0]-x,hz=HS.pos[1]-z;tf=Math.atan2(hx,hz)}
  e.f+=Math.atan2(Math.sin(tf-e.f),Math.cos(tf-e.f))*.25;e.x=x;e.z=z;e.seen=now;
  const obj=MOBI(m.t),k=(m.r/13)*(m.e?1.3:1)*.9,bob=m.t===2?.25+Math.sin(tm*2.2+m.i)*.12:Math.abs(Math.sin(tm*9+m.i))*.1*e.mv;
  gl.uniformMatrix4fv(U.model,false,mobM===undefined?ID4:mobMat(x,bob,z,e.f,k));
  gl.uniform3f(U.tint,m.h>0?.5:0,0,m.e?.12:0);paint(obj);blobs.push([x,z,k]);
  if(m.hp<m.mhp||m.e)lab.push([m,x,z])}
 gl.uniformMatrix4fv(U.model,false,ID4);gl.uniform3f(U.tint,0,0,0);
 if(MV.size>400)for(const [k,e] of MV)if(now-e.seen>5000)MV.delete(k);
 /* skuggor */
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1i(U.kind,2);gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);
 for(const b of blobs){const x=b[0],z=b[1],r=.8*(b[2]||1),y=.03;gl.uniform3fv(U.center,[x,0,z]);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x-r,y,z-r,x+r,y,z+r,x+r,y,z-r]));gl.drawArrays(gl.TRIANGLES,0,6)}
 gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform1i(U.kind,0);gl.uniform3fv(U.center,t);gl.bindVertexArray(null);
 /* DOM-etiketter */
 const W=cv.clientWidth,H=cv.clientHeight,used=new Set(),put=(id,cls,x,y,z,txt,hp)=>{const X=[x,y,z],cw=VP[3]*X[0]+VP[7]*X[1]+VP[11]*X[2]+VP[15];const e=label(id,cls);used.add(id);if(cw<=0){e.d.style.display='none';return}
  e.d.style.display='block';if(e.t!==txt){e.t=txt;e.d.textContent=txt}if(hp!==undefined){e.d.style.setProperty('--hp',(hp*100).toFixed(0)+'%')}
  e.d.style.transform=`translate(${((VP[0]*X[0]+VP[4]*X[1]+VP[8]*X[2]+VP[12])/cw+1)/2*W|0}px,${(1-(VP[1]*X[0]+VP[5]*X[1]+VP[9]*X[2]+VP[13])/cw)/2*H|0}px) translate(-50%,-100%)`};
 for(const [id,p] of PEERS)put('p'+id,'pl',p.state.pos[0],2.5,p.state.pos[1],p.n||'');
 for(const [m,x,z] of lab.slice(0,24))put('m'+m.i,'mb'+(m.e?' el':''),x,2.4*(m.r/13)*(m.e?1.3:1)*.9+.2,z,(m.n||'')+' '+(m.l||''),Math.max(0,m.hp/m.mhp));
 pops.forEach((q,i)=>put('o'+i,'po',q.x,q.y,q.z===undefined?q.z:q.z,q.txt));
 pops.forEach((q,i)=>{const e=LB.get('o'+i);if(e){e.d.style.color=q.c;e.d.style.opacity=Math.max(0,1-q.t/1.2)}});
 for(const [id,e] of LB)if(!used.has(id)){e.d.remove();LB.delete(id)}}
let last=performance.now();
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;stepAll(dt);draw(now);requestAnimationFrame(frame)}
document.body.classList.add('ready');say('');requestAnimationFrame(frame);
})();

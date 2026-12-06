/* Startbyn: spelbart provområde. Fristående från huvudspelet: ingen inloggning, inget sparas. */
(async function(){
'use strict';
const G=window.MVGLB,K=window.MVBY,$=s=>document.querySelector(s),say=t=>{$('#msg').textContent=t};
const cv=$('#view'),gl=cv.getContext('webgl2',{antialias:true,stencil:false});
if(!gl){say('Webbläsaren saknar WebGL 2.');return}
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;
uniform mat4 vp;out vec3 vn;out vec3 vw;out vec2 vuv;out vec3 vc;
void main(){vn=n;vw=p;vuv=uv;vc=c;gl_Position=vp*vec4(p,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 vn;in vec3 vw;in vec2 vuv;in vec3 vc;
uniform sampler2D tex;uniform vec3 emissive,eye,center;uniform int kind;out vec4 o;
void main(){
 if(kind==1){o=vec4(1.,.82,.35,.5);return;}
 if(kind==2){float d=length(vw.xz-center.xz)/.75;o=vec4(0.,0.,0.,.45*(1.-smoothstep(.4,1.,d)));return;}
 vec3 N=normalize(vn);if(dot(N,eye-vw)<0.)N=-N;
 vec3 base=pow(texture(tex,vuv).rgb,vec3(2.2))*vc;
 float key=max(dot(N,normalize(vec3(-.45,.8,.5))),0.),fill=max(dot(N,normalize(vec3(.7,.2,-.4))),0.);
 vec3 rgb=pow(base*(.3+.2*N.y+.85*key+.25*fill)+emissive,vec3(1./2.2));
 float fog=smoothstep(14.,30.,length(vw.xz-center.xz));
 o=vec4(mix(rgb,vec3(.09,.11,.15),fog),1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
const U={};for(const n of ['vp','tex','emissive','eye','center','kind'])U[n]=gl.getUniformLocation(pr,n);

async function open(url){const r=await fetch(url);if(!r.ok)throw new Error(url+' ('+r.status+')');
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

let town,hero;
try{say('Laddar startbyn …');[town,hero]=await Promise.all([open('startby/karta.glb'),open('startby/paladin.glb')])}
catch(e){console.error(e);say('Kunde inte ladda: '+e.message+'. Sidan måste öppnas från webben, inte som lokal fil.');return}
const grid=K.blockMap(town.model,town.posed);

/* paladinens delar och viloläge */
const nodes=hero.model.nodes,id=n=>nodes.findIndex(x=>x.name===n),rest=nodes.map(n=>({t:n.t.slice(),r:n.r.slice()}));
const rootNode=id('Paladin'),SCALE=1.15,RADIUS=.45,SPEED=4.2;
const qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
function swingAround(name,pivot,a){const i=id(name),t=rest[i].t,y=t[1]-pivot[1],z=t[2]-pivot[2],c=Math.cos(a),s=Math.sin(a);
 nodes[i].t=[t[0],pivot[1]+y*c-z*s,pivot[2]+y*s+z*c];nodes[i].r=qx(a)}
const state={pos:[1.2,4.9],facing:0,walk:0,stride:0,attack:-1,hitDone:true,hits:0,time:0};

/* träningsdockor */
const dummies=town.model.parts.map((p,i)=>({p,i})).filter(x=>x.p.name.startsWith('Traningsdocka')).map(x=>{const n=town.model.nodes[x.p.node];return{part:x.i,node:x.p.node,pos:[n.t[0],n.t[2]],rest:n.r.slice(),wobble:0}});
function reposeDummy(d){const n=town.model.nodes[d.node],a=Math.sin(d.wobble*22)*d.wobble*.5,q=qx(a),r=d.rest;
 n.r=[q[3]*r[0]+q[0]*r[3]+q[1]*r[2]-q[2]*r[1],q[3]*r[1]-q[0]*r[2]+q[1]*r[3]+q[2]*r[0],q[3]*r[2]+q[0]*r[1]-q[1]*r[0]+q[2]*r[3],q[3]*r[3]-q[0]*r[0]-q[1]*r[1]-q[2]*r[2]];
 const one={model:Object.assign({},town.model,{parts:[town.model.parts[d.part]]})},posed=G.pose(one.model,null,0)[0];
 posed.forEach((p,k)=>{const g=town.gpu[d.part][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)})}

function animate(){
 const w=state.walk,s=Math.sin(state.stride)*w,bob=Math.abs(Math.cos(state.stride))*.06*w+Math.sin(state.time*2.2)*.012*(1-w);
 rest.forEach((r,i)=>{nodes[i].t=r.t.slice();nodes[i].r=r.r.slice()});
 swingAround('Ben_V',rest[id('Ben_V')].t,s*.75);swingAround('Ben_H',rest[id('Ben_H')].t,-s*.75);
 swingAround('Arm_V',rest[id('Arm_V')].t,-s*.5);swingAround('Skold',rest[id('Arm_V')].t,-s*.35);
 let a=s*.3;
 if(state.attack>=0){const u=state.attack;a=u<.4?-2.5*(u/.4):u<.6?-2.5+2.1*((u-.4)/.2):-.4*(1-(u-.6)/.4)}
 const shoulder=rest[id('Arm_H')].t;swingAround('Arm_H',shoulder,a);swingAround('Hammare',shoulder,a);
 swingAround('Mantel',rest[id('Mantel')].t,.08+.35*w+Math.sin(state.time*5)*.04);
 for(const n of ['Bal','Huvud','Axel_V','Axel_H','Arm_V','Arm_H','Hammare','Skold','Mantel'])nodes[id(n)].t[1]+=bob;
 const root=nodes[rootNode];root.t=[state.pos[0],0,state.pos[1]];root.r=qy(state.facing);root.s=[SCALE,SCALE,SCALE];
 hero.posed=G.pose(hero.model,null,0);refresh(hero,hero.posed)}

/* ---------- styrning ---------- */
const keys=new Set();let stick=null,zoom=1,pinch=null;
const MAP={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'l',arrowleft:'l',d:'r',arrowright:'r'};
function strike(){if(state.attack<0){state.attack=0;state.hitDone=false}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(MAP[k]){keys.add(MAP[k]);e.preventDefault()}if(k===' '){strike();e.preventDefault()}});
addEventListener('keyup',e=>keys.delete(MAP[e.key.toLowerCase()]));
addEventListener('blur',()=>{keys.clear();stick=null;pinch=null;ptrs.clear();knob()});
const ptrs=new Map();
function knob(){const k=$('#stick');k.hidden=!stick;if(!stick)return;k.style.left=stick.x0+'px';k.style.top=stick.y0+'px';k.firstElementChild.style.transform=`translate(${stick.dx*40}px,${stick.dy*40}px)`}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptrs.size===1)stick={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0};else{stick=null;pinch=null}knob()});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&d>0)zoom=Math.max(.6,Math.min(2.2,zoom*pinch/d));pinch=d}
 else if(stick&&stick.id===e.pointerId){let dx=(e.clientX-stick.x0)/50,dy=(e.clientY-stick.y0)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}stick.dx=dx;stick.dy=dy;knob()}});
const release=e=>{ptrs.delete(e.pointerId);pinch=null;if(stick&&stick.id===e.pointerId)stick=null;knob()};
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.6,Math.min(2.2,zoom*Math.exp(e.deltaY*.001)))},{passive:false});
$('#hit').addEventListener('pointerdown',e=>{e.preventDefault();strike()});
$('#hit').addEventListener('click',e=>{if(e.detail===0)strike()});

function step(dt){
 state.time+=dt;
 let x=(keys.has('r')?1:0)-(keys.has('l')?1:0),z=(keys.has('d')?1:0)-(keys.has('u')?1:0);
 if(stick&&Math.hypot(stick.dx,stick.dy)>.15){x=stick.dx;z=stick.dy}
 const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}
 let moving=0;
 if(l>0){const want=Math.atan2(x,z);let d=Math.atan2(Math.sin(want-state.facing),Math.cos(want-state.facing));state.facing+=d*Math.min(1,dt*14);
  const slow=state.attack>=0?.35:1,next=K.move(grid,state.pos,x*SPEED*slow*dt,z*SPEED*slow*dt,RADIUS),went=Math.hypot(next[0]-state.pos[0],next[1]-state.pos[1]);
  state.pos=next;moving=went>1e-4?Math.min(1,l):0;state.stride+=went*3.4}
 state.walk+=(moving-state.walk)*Math.min(1,dt*10);
 if(state.attack>=0){state.attack+=dt/.55;
  if(!state.hitDone&&state.attack>=.55){state.hitDone=true;for(const d of dummies)if(K.hits(state.pos,state.facing,d.pos,2.1)){d.wobble=1;state.hits++;$('#score').textContent='Träffar: '+state.hits}}
  if(state.attack>=1)state.attack=-1}
 for(const d of dummies)if(d.wobble>0){d.wobble=Math.max(0,d.wobble-dt*1.4);reposeDummy(d)}
 const p=state.pos,place=Math.hypot(p[0],p[1]+10)<5.5?'Gryningskapellet':Math.hypot(p[0],p[1]-1)<6.5?'Solbrunnens torg':p[0]<-3&&p[0]>-12&&p[1]>5&&p[1]<15?'Träningsplanen':p[1]>16.5?'Södra porten':'Startbyn';
 if($('#place').textContent!==place)$('#place').textContent=place;
 animate()}

/* ---------- rendering ---------- */
const shadowVao=gl.createVertexArray(),shadowBuf=gl.createBuffer();gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferData(gl.ARRAY_BUFFER,72,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
const PITCH=.88,TAN=Math.tan(.35);
function draw(){
 const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.09,.11,.15,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 const asp=w/h,dist=17*zoom*Math.max(1,.8/asp),t=[state.pos[0],.8,state.pos[1]],c=Math.cos(PITCH),s=Math.sin(PITCH),eye=[t[0],t[1]+s*dist,t[2]+c*dist];
 const up=[0,c,-s],back=[0,s,c],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],f=1/TAN,near=.5,far=90;
 const V=[1,up[0],back[0],0,0,up[1],back[1],0,0,up[2],back[2],0,-eye[0],-dot(up,eye),-dot(back,eye),1],P=[f/asp,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
 gl.uniformMatrix4fv(U.vp,false,G.mul(P,V));gl.uniform3fv(U.eye,eye);gl.uniform3fv(U.center,t);gl.uniform1i(U.tex,0);
 const paint=obj=>{for(const part of obj.gpu)for(const g of part){gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}};
 gl.uniform1i(U.kind,0);paint(town);
 const [x,z]=state.pos,r=.8,y=.03;gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x-r,y,z-r,x+r,y,z+r,x+r,y,z-r]));
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1i(U.kind,2);gl.drawArrays(gl.TRIANGLES,0,6);
 /* gyllene silhuett när paladinen är skymd bakom något */
 gl.depthFunc(gl.GREATER);gl.uniform1i(U.kind,1);paint(hero);
 gl.disable(gl.BLEND);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.uniform1i(U.kind,0);paint(hero);
 gl.bindVertexArray(null)}

let last=performance.now();
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;step(dt);draw();requestAnimationFrame(frame)}
document.body.classList.add('ready');say('');requestAnimationFrame(frame);
window.MVSpel={state,dummies,strike,grid};
})();

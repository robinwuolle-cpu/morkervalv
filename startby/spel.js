/* Startbyn: spelbart provområde. Fristående från huvudspelet: ingen inloggning, inget sparas. */
(async function(){
'use strict';
const G=window.MVGLB,K=window.MVBY,$=s=>document.querySelector(s),say=t=>{$('#msg').textContent=t};
addEventListener('error',e=>say('Fel: '+e.message+' ('+(e.filename||'').split('/').pop()+':'+e.lineno+')'));addEventListener('unhandledrejection',e=>say('Fel: '+(e.reason&&e.reason.message||e.reason)));
const cv=$('#view'),gl=cv.getContext('webgl2',{antialias:true,stencil:false});
if(!gl){say('Webbläsaren saknar WebGL 2.');return}
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;
uniform mat4 vp,light;out vec3 vn;out vec3 vw;out vec2 vuv;out vec3 vc;out vec4 vl;
void main(){vn=n;vw=p;vuv=uv;vc=c;vl=light*vec4(p,1.);gl_Position=vp*vec4(p,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vn;in vec3 vw;in vec2 vuv;in vec3 vc;in vec4 vl;
uniform sampler2D tex;uniform sampler2DShadow shadow;uniform vec3 emissive,eye,center,sun;uniform int kind;out vec4 o;
void main(){
 if(kind==3){o=vec4(1.);return;}
 if(kind==1){o=vec4(1.,.82,.35,.5);return;}
 if(kind==2){float d=length(vw.xz-center.xz)/.75;o=vec4(.05,.1,.25,.4*(1.-smoothstep(.4,1.,d)));return;}
 vec3 N=normalize(vn);if(dot(N,eye-vw)<0.)N=-N;
 vec3 base=pow(texture(tex,vuv).rgb,vec3(2.2))*vc;
 vec3 q=vl.xyz/vl.w*.5+.5;float lit=1.;
 if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(shadow,vec3(q.xy+vec2(i,j)/2048.,q.z-.0025));lit=s/9.;}
 float key=max(dot(N,sun),0.)*lit;
 vec3 amb=mix(vec3(.30,.34,.40),vec3(.40,.52,.72),N.y*.5+.5);
 vec3 rgb=pow(base*(amb+vec3(.80,.74,.58)*key)+emissive,vec3(1./2.2));
 float fog=smoothstep(34.,105.,length(vw.xz-center.xz));
 o=vec4(mix(rgb,vec3(.66,.87,.88),fog*.9),1.);}`;
/* himmel: toning och stjärnor, räknat från siktlinjens höjdvinkel */
const SVS=`#version 300 es
out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,0.,1.);}`;
const SFS=`#version 300 es
precision highp float;in vec2 q;uniform float pitch,aspect;out vec4 o;
void main(){vec3 d=normalize(vec3(q.x*.365*aspect,q.y*.365,-1.));
 float c=cos(pitch),s=sin(pitch);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
 float h=d.y;vec3 col=mix(vec3(.72,.90,.86),vec3(.10,.55,.70),smoothstep(-.02,.09,h));col=mix(col,vec3(.03,.17,.36),smoothstep(.07,.34,h));
 vec2 g=vec2(atan(d.x,-d.z),h)*90.;vec2 id=floor(g);float r=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);
 if(r>.975&&h>.07)col+=vec3(.8)*(1.-smoothstep(.05,.2,length(fract(g)-.5)));
 o=vec4(col,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
const link=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p};
const pr=link(VS,FS),skyPr=link(SVS,SFS),skyVao=gl.createVertexArray();gl.useProgram(pr);
const U={};for(const n of ['vp','light','tex','shadow','emissive','eye','center','sun','kind'])U[n]=gl.getUniformLocation(pr,n);
const SU={pitch:gl.getUniformLocation(skyPr,'pitch'),aspect:gl.getUniformLocation(skyPr,'aspect')};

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

let town,hero;
try{say('Laddar startbyn …');[town,hero]=await Promise.all([open('startby/karta.glb'),open('startby/paladin'+((new URLSearchParams(location.search).get('tema')||'').replace(/[^a-z]/g,'')?'_'+new URLSearchParams(location.search).get('tema').replace(/[^a-z]/g,''):'')+'.glb')])}
catch(e){console.error(e);say('Kunde inte ladda: '+e.message+'. Sidan måste öppnas från webben, inte som lokal fil.');return}
const grid=K.blockMap(town.model,town.posed);
/* inbäddat läge (?inb=1): byn ligger över Kronstads spel; stationer ur stationer.json, tangenter och slag kommer från huvudspelet */
const EMB=/[?&]inb=1/.test(location.search);let SLOTS=null;
if(EMB){document.body.classList.add('inb');try{SLOTS=await (await fetch('startby/stationer.json?v=2')).json()}catch(e){say('Kunde inte läsa stationer: '+e.message)}}
const lbl=$('#lbls'),LB=[];
if(SLOTS)for(const s of [...SLOTS.st,...SLOTS.portals.map(p=>({n:p.n,x:p.x,z:p.z})),...SLOTS.doors]){const d=document.createElement('div');d.className='lb';d.textContent=s.n;lbl.append(d);LB.push({d,x:s.x,z:s.z})}

/* paladinens delar och viloläge */
const SCALE=.98,RADIUS=.45,SPEED=4.2;
/* en rigg per figur (hjälten och andra spelare): egna noder så att alla kan ha egen pose */
function makeRig(obj){const nodes=obj.model.nodes,id=n=>nodes.findIndex(x=>x.name===n);return{obj,nodes,id,rest:nodes.map(n=>({t:n.t.slice(),r:n.r.slice()})),rootNode:id('Paladin'),UPPER:['Bal','Huvud','Arm_V','Arm_H','Hammare'].filter(n=>id(n)>=0)}}
const R0=makeRig(hero);
const qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
const state={pos:[1.2,4.9],facing:0,walk:0,stride:0,attack:-1,hitDone:true,hits:0,time:0};

/* träningsdockor */
const dummies=town.model.parts.map((p,i)=>({p,i})).filter(x=>x.p.name.startsWith('Traningsdocka')).map(x=>{const n=town.model.nodes[x.p.node];return{part:x.i,node:x.p.node,pos:[n.t[0],n.t[2]],rest:n.r.slice(),wobble:0}});
function reposeDummy(d){const n=town.model.nodes[d.node],a=Math.sin(d.wobble*22)*d.wobble*.5,q=qx(a),r=d.rest;
 n.r=[q[3]*r[0]+q[0]*r[3]+q[1]*r[2]-q[2]*r[1],q[3]*r[1]-q[0]*r[2]+q[1]*r[3]+q[2]*r[0],q[3]*r[2]+q[0]*r[1]-q[1]*r[0]+q[2]*r[3],q[3]*r[3]-q[0]*r[0]-q[1]*r[1]-q[2]*r[2]];
 const one={model:Object.assign({},town.model,{parts:[town.model.parts[d.part]]})},posed=G.pose(one.model,null,0)[0];
 posed.forEach((p,k)=>{const g=town.gpu[d.part][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)})}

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

/* ---------- styrning ---------- */
const keys=new Set();let stick=null,zoom=1,pinch=null;
const MAP={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'l',arrowleft:'l',d:'r',arrowright:'r'};
function strike(){if(state.attack<0){state.attack=0;state.hitDone=false;if(EMB)parent.postMessage({t:'atk'},location.origin)}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(EMB&&!MAP[k]){parent.postMessage({t:'fwd',type:'keydown',key:e.key,code:e.code},location.origin);return}if(MAP[k]){keys.add(MAP[k]);e.preventDefault()}if(k===' '){strike();e.preventDefault()}});
addEventListener('keyup',e=>{if(EMB&&!MAP[e.key.toLowerCase()])parent.postMessage({t:'fwd',type:'keyup',key:e.key,code:e.code},location.origin);keys.delete(MAP[e.key.toLowerCase()])});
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
addEventListener('message',e=>{const m=e.data;if(!m||e.source!==parent)return;
 if(m.t==='key'){const k=String(m.key||'').toLowerCase();if(MAP[k]){if(m.d)keys.add(MAP[k]);else keys.delete(MAP[k])}if(k===' '&&m.d)strike()}
 else if(m.t==='hit')strike();else if(m.t==='peers'){peerList=(m.list||[]).slice(0,40);syncPeers()}else if(m.t==='clear')keys.clear()});
let lastSend=0;function tell(now){if(!EMB||now-lastSend<40)return;lastSend=now;parent.postMessage({t:'pos',x:state.pos[0],z:state.pos[1],f:state.facing},location.origin)}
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
 animate(R0,state);stepPeers(dt)}

/* ---------- andra spelare (kommer från huvudspelet som {id,n,x,z,sw,dead}) ---------- */
const PEERS=new Map(),MAXP=8;let peerList=[];const pending=new Set();
async function addPeer(p){if(pending.has(p.id)||PEERS.has(p.id))return;pending.add(p.id);
 try{const o=await open('startby/paladin.glb'),rig=makeRig(o),lab=document.createElement('div');lab.className='lb pl';lab.textContent=p.n;lbl.append(lab);
  PEERS.set(p.id,{rig,lab,n:p.n,sw:p.sw,state:{pos:[p.x,p.z],facing:0,walk:0,stride:0,attack:-1,time:0},tx:p.x,tz:p.z})}catch(e){console.warn(e)}pending.delete(p.id)}
function syncPeers(){const ids=new Set(peerList.map(p=>p.id));
 for(const [id,p] of PEERS)if(!ids.has(id)){p.lab.remove();PEERS.delete(id)}
 for(const q of peerList){const p=PEERS.get(q.id);if(!p){if(PEERS.size+pending.size<MAXP)addPeer(q);continue}
  p.tx=q.x;p.tz=q.z;p.dead=q.dead;if(p.n!==q.n){p.n=q.n;p.lab.textContent=q.n}if(q.sw!==p.sw){p.sw=q.sw;if(p.state.attack<0)p.state.attack=0}}}
function stepPeers(dt){for(const p of PEERS.values()){const st=p.state,k=Math.min(1,dt*24),dx=(p.tx-st.pos[0])*k,dz=(p.tz-st.pos[1])*k,d=Math.hypot(dx,dz);
  if(Math.hypot(p.tx-st.pos[0],p.tz-st.pos[1])>12){st.pos=[p.tx,p.tz]}else{st.pos=[st.pos[0]+dx,st.pos[1]+dz]}
  st.time+=dt;if(d>1e-3){const want=Math.atan2(dx,dz);st.facing+=Math.atan2(Math.sin(want-st.facing),Math.cos(want-st.facing))*Math.min(1,dt*12)}
  st.walk+=((d/dt>.6?1:0)-st.walk)*Math.min(1,dt*10);st.stride+=d*3.4;
  if(st.attack>=0){st.attack+=dt/.55;if(st.attack>=1)st.attack=-1}animate(p.rig,st)}}

/* ---------- rendering ---------- */
const shadowVao=gl.createVertexArray(),shadowBuf=gl.createBuffer();gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferData(gl.ARRAY_BUFFER,72,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
const TAN=Math.tan(.35);
let pitch=.82,wide=false;
$('#cam').addEventListener('click',()=>{wide=!wide;$('#cam').textContent=wide?'Uppifrån':'Panorama'});

/* solskuggor: staden ritas en gång från solens håll */
const SUN=(()=>{const v=[-.55,.72,.42],l=Math.hypot(...v);return v.map(x=>x/l)})();
const LIGHT=(()=>{const b=SUN,cr=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],un=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)},r=un(cr([0,1,0],b)),u=cr(b,r),R=34,D=60;
 return[r[0]/R,u[0]/R,-b[0]/D,0,r[1]/R,u[1]/R,-b[1]/D,0,r[2]/R,u[2]/R,-b[2]/D,0,0,0,0,1]})();
const shadowTex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadowTex);
gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,2048,2048,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.activeTexture(gl.TEXTURE0);
const fb=gl.createFramebuffer();
function bakeShadows(){
 /* skuggkartan får inte vara bunden som textur medan den ritas */
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowTex,0);gl.drawBuffers([gl.NONE]);
 gl.viewport(0,0,2048,2048);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.useProgram(pr);gl.uniform1i(U.kind,3);gl.uniform1i(U.tex,0);gl.uniform1i(U.shadow,1);gl.uniformMatrix4fv(U.vp,false,LIGHT);gl.uniformMatrix4fv(U.light,false,LIGHT);
 town.model.parts.forEach((part,i)=>{if(part.name==='Mark'||part.name==='Moln')return;for(const g of town.gpu[i]){gl.bindVertexArray(g.vao);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}});
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,shadowTex);gl.activeTexture(gl.TEXTURE0)}
bakeShadows();
function draw(){
 const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.09,.11,.15,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 pitch+=((wide?.22:.82)-pitch)*.09;
 const asp=w/h,dist=(17+(.82-pitch)*12)*zoom*Math.max(1,.8/asp),t=[state.pos[0],.8+(.82-pitch)*5,state.pos[1]],c=Math.cos(pitch),s=Math.sin(pitch),eye=[t[0],t[1]+s*dist,t[2]+c*dist];
 const up=[0,c,-s],back=[0,s,c],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],f=1/TAN,near=.5,far=260;
 const V=[1,up[0],back[0],0,0,up[1],back[1],0,0,up[2],back[2],0,-eye[0],-dot(up,eye),-dot(back,eye),1],P=[f/asp,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
 if(PEERS.size){const M=G.mul(P,V),W=cv.clientWidth,H=cv.clientHeight;for(const p of PEERS.values()){const X=[p.state.pos[0],2.5,p.state.pos[1]],cw=M[3]*X[0]+M[7]*X[1]+M[11]*X[2]+M[15];if(cw<=0){p.lab.style.display='none';continue}p.lab.style.display='block';p.lab.style.transform=`translate(${((M[0]*X[0]+M[4]*X[1]+M[8]*X[2]+M[12])/cw+1)/2*W|0}px,${(1-(M[1]*X[0]+M[5]*X[1]+M[9]*X[2]+M[13])/cw)/2*H|0}px) translate(-50%,-100%)`}}
 if(LB.length){const M=G.mul(P,V),W=cv.clientWidth,H=cv.clientHeight;for(const l of LB){const near=Math.hypot(l.x-state.pos[0],l.z-state.pos[1])<15;let ok=near;if(ok){const X=[l.x,2.9,l.z],cw=M[3]*X[0]+M[7]*X[1]+M[11]*X[2]+M[15];if(cw<=0)ok=false;else{const nx=(M[0]*X[0]+M[4]*X[1]+M[8]*X[2]+M[12])/cw,ny=(M[1]*X[0]+M[5]*X[1]+M[9]*X[2]+M[13])/cw;l.d.style.transform=`translate(${((nx+1)/2*W).toFixed(0)}px,${((1-ny)/2*H).toFixed(0)}px) translate(-50%,-100%)`}}if(l.show!==ok){l.show=ok;l.d.style.display=ok?'block':'none'}}}
 gl.disable(gl.DEPTH_TEST);gl.useProgram(skyPr);gl.uniform1f(SU.pitch,pitch);gl.uniform1f(SU.aspect,asp);gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(pr);gl.uniform3fv(U.sun,SUN);gl.uniform1i(U.shadow,1);gl.uniformMatrix4fv(U.light,false,LIGHT);
 gl.uniformMatrix4fv(U.vp,false,G.mul(P,V));gl.uniform3fv(U.eye,eye);gl.uniform3fv(U.center,t);gl.uniform1i(U.tex,0);
 const paint=obj=>{for(const part of obj.gpu)for(const g of part){gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}};
 gl.uniform1i(U.kind,0);paint(town);for(const p of PEERS.values())paint(p.rig.obj);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1i(U.kind,2);gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);
 for(const [x,z] of [state.pos,...[...PEERS.values()].map(p=>p.state.pos)]){const r=.8,y=.03;gl.uniform3fv(U.center,[x,0,z]);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x-r,y,z-r,x+r,y,z+r,x+r,y,z-r]));gl.drawArrays(gl.TRIANGLES,0,6)}
 gl.uniform3fv(U.center,t);
 /* gyllene silhuett när paladinen är skymd bakom något */
 gl.depthFunc(gl.GREATER);gl.uniform1i(U.kind,1);paint(hero);
 gl.disable(gl.BLEND);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.uniform1i(U.kind,0);paint(hero);
 gl.bindVertexArray(null)}

let last=performance.now();
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;step(dt);draw();tell(now);requestAnimationFrame(frame)}
document.body.classList.add('ready');say('');requestAnimationFrame(frame);
window.MVSpel={state,dummies,strike,grid,gl};
})();

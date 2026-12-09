/* Startbyn: spelbart provområde. Fristående från huvudspelet: ingen inloggning, inget sparas. */
(async function(){
'use strict';
const G=window.MVGLB,K=window.MVBY,$=s=>document.querySelector(s),say=t=>{$('#msg').textContent=t};
addEventListener('error',e=>say('Fel: '+e.message+' ('+(e.filename||'').split('/').pop()+':'+e.lineno+')'));addEventListener('unhandledrejection',e=>say('Fel: '+(e.reason&&e.reason.message||e.reason)));
const cv=$('#view');
let gl=cv.getContext('webgl2',{antialias:true,stencil:false});
if(!gl)gl=cv.getContext('webgl2',{antialias:false,stencil:false});/* vissa mobila GPU:er vägrar antialias-kontext — försök utan */
if(!gl){say('Webbläsaren saknar WebGL 2.');try{parent.postMessage({t:'nogl'},location.origin)}catch(e){}return}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();say('WebGL tappade grafiken — ladda om sidan.')});
cv.addEventListener('webglcontextrestored',()=>location.reload());
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;
uniform mat4 vp,light,model;out vec3 vn;out vec3 vw;out vec2 vuv;out vec3 vc;out vec4 vl;
void main(){vec4 w=model*vec4(p,1.);vn=mat3(model)*n;vw=w.xyz;vuv=uv;vc=c;vl=light*w;gl_Position=vp*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vn;in vec3 vw;in vec2 vuv;in vec3 vc;in vec4 vl;
uniform sampler2D tex;uniform sampler2DShadow shadow;uniform vec3 emissive,eye,center,sun,mul;uniform vec4 fxc,fxq;uniform vec2 fxh;uniform int kind;out vec4 o;
void main(){
 if(kind==3){o=vec4(1.);return;}
 if(kind==1){o=vec4(1.,.82,.35,.5);return;}
 if(kind==2){float d=length(vw.xz-center.xz)/.75;o=vec4(.05,.1,.25,.4*(1.-smoothstep(.4,1.,d)));return;}
 if(kind==5){vec2 dd=vw.xz-fxq.xy;float d=length(dd)/fxq.z;float a=smoothstep(.6,.86,d)*(1.-smoothstep(.93,1.,d));
  if(fxh.y>0.){float an=atan(dd.x,dd.y);float df=abs(atan(sin(an-fxq.w),cos(an-fxq.w)));a*=1.-smoothstep(fxh.y*.8,fxh.y,df);a*=step(d,1.);}else a=max(a,(1.-smoothstep(0.,1.,d))*.2*step(d,1.));
  o=vec4(fxc.rgb,a*fxh.x);return;}
 if(kind==6){o=fxc;return;}
 vec3 N=normalize(vn);if(dot(N,eye-vw)<0.)N=-N;
 vec3 base=pow(texture(tex,vuv).rgb,vec3(2.2))*vc*mul;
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
const U={};for(const n of ['vp','light','model','mul','tex','shadow','emissive','eye','center','sun','kind','fxh','fxc','fxq'])U[n]=gl.getUniformLocation(pr,n);
gl.uniformMatrix4fv(U.model,false,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);gl.uniform3f(U.mul,1,1,1);
const SU={pitch:gl.getUniformLocation(skyPr,'pitch'),aspect:gl.getUniformLocation(skyPr,'aspect')};

async function open(url){const r=await fetch(url+'?v=5');if(!r.ok)throw new Error(url+' ('+r.status+')');
 const model=G.parse(await r.arrayBuffer()),posed=G.pose(model,null,0);
 const textures=await Promise.all(model.images.map(async im=>{const bmp=await createImageBitmap(new Blob([im.bytes],{type:im.mime}));
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bmp);gl.generateMipmap(gl.TEXTURE_2D);return t}));
 const gpu=model.parts.map((part,i)=>part.prims.map((p,k)=>{const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const attr=(loc,data,n)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0);return b};
  const pos=attr(0,posed[i][k].pos,3),nrm=attr(1,posed[i][k].nrm,3);attr(2,Float32Array.from(p.uv),2);attr(3,Float32Array.from(p.col),p.colN);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.idx,gl.STATIC_DRAW);gl.bindVertexArray(null);
  const m=model.materials[p.material];return{vao,pos,nrm,n:p.idx.length,tex:textures[m.image],emissive:m.emissive,name:m.name}}));
 return{model,posed,gpu}}
function refresh(obj,posed){posed.forEach((part,i)=>part.forEach((p,k)=>{const g=obj.gpu[i][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)}))}

let town,hero;
try{say('Laddar startbyn …');[town,hero]=await Promise.all([open('startby/karta.glb'),open('startby/paladin'+((new URLSearchParams(location.search).get('tema')||'').replace(/[^a-z]/g,'')?'_'+new URLSearchParams(location.search).get('tema').replace(/[^a-z]/g,''):'')+'.glb')])}
catch(e){console.error(e);say('Kunde inte ladda: '+e.message+'. Sidan måste öppnas från webben, inte som lokal fil.');return}
const grid=K.blockMap(town.model,town.posed);
/* inbäddat läge (?inb=1): byn ligger över Kronstads spel; stationer ur stationer.json, tangenter och slag kommer från huvudspelet */
const EMB=/[?&]inb=1/.test(location.search);let SLOTS=null;
if(EMB){document.body.classList.add('inb');try{SLOTS=await (await fetch('startby/stationer.json?v=4')).json()}catch(e){say('Kunde inte läsa stationer: '+e.message)}}
const lbl=$('#lbls'),LB=[];
if(SLOTS)for(const s of [...SLOTS.st,...SLOTS.portals.map(p=>({n:p.n,x:p.x,z:p.z})),...SLOTS.doors]){const d=document.createElement('div');d.className='lb';d.textContent=s.n;lbl.append(d);LB.push({d,x:s.x,z:s.z})}
const chanEl=document.createElement('div');chanEl.className='lb cb';lbl.append(chanEl);/* laddningsbar ovanför hjälten vid kanalisering (tp/hemsten m.fl.) */

/* paladinens delar och viloläge */
const SCALE=.98,RADIUS=.45,SPEED=4.2;
const R0=MVRIG.makeRig(hero),makeRig=MVRIG.makeRig;

const ID4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],WC=new Map();
function getW(key){if(!WC.has(key)){WC.set(key,null);open('startby/vapen_'+key+'.glb').then(o=>WC.set(key,o)).catch(e=>console.warn(e))}return WC.get(key)}
const RP=R=>MVRIG.paint(gl,U,R,getW,ID4);
const qx=MVRIG.qx,qy=MVRIG.qy;
const state={pos:[1.2,4.9],facing:0,walk:0,stride:0,attack:-1,hitDone:true,hits:0,time:0,roll:-1,skid:0,alt:0,gather:null};
/* svingens längd per vapenklass (2D: 0,27 s för alla, js/3-strid.js P.swing=.25) — riggens atkDur, fallback .55 om gammal rigg cachats */
const atkDur=c=>(typeof MVRIG!=='undefined'&&MVRIG.atkDur?MVRIG.atkDur(c):.55);

/* träningsdockor */
const dummies=town.model.parts.map((p,i)=>({p,i})).filter(x=>x.p.name.startsWith('Traningsdocka')).map(x=>{const n=town.model.nodes[x.p.node];return{part:x.i,node:x.p.node,pos:[n.t[0],n.t[2]],rest:n.r.slice(),wobble:0}});
function reposeDummy(d){const n=town.model.nodes[d.node],a=Math.sin(d.wobble*22)*d.wobble*.5,q=qx(a),r=d.rest;
 n.r=[q[3]*r[0]+q[0]*r[3]+q[1]*r[2]-q[2]*r[1],q[3]*r[1]-q[0]*r[2]+q[1]*r[3]+q[2]*r[0],q[3]*r[2]+q[0]*r[1]-q[1]*r[0]+q[2]*r[3],q[3]*r[3]-q[0]*r[0]-q[1]*r[1]-q[2]*r[2]];
 const one={model:Object.assign({},town.model,{parts:[town.model.parts[d.part]]})},posed=G.pose(one.model,null,0)[0];
 posed.forEach((p,k)=>{const g=town.gpu[d.part][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)})}

const animate=(R,st)=>MVRIG.animate(R,st,G,refresh);
/* Besvärjelse-effekter i byn (samma former som i zon.js, men i byns meter-koordinater;
   lk-fälten kz/hj/dj är redan omräknade till meter av js/14-stad3d.js lk3()). */
function rawVaoSpel(pos){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
 gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.disableVertexAttribArray(3);gl.vertexAttrib3f(1,0,1,0);gl.vertexAttrib2f(2,0,0);gl.vertexAttrib3f(3,1,1,1);gl.bindVertexArray(null);return{vao,n:pos.length/3}}
const FXG={disc:rawVaoSpel([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),
 box:rawVaoSpel((()=>{const v=[],f=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),h=.5;f([-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h]);f([h,-h,-h],[-h,-h,-h],[-h,h,-h],[h,h,-h]);f([-h,h,h],[h,h,h],[h,h,-h],[-h,h,-h]);f([-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h]);f([h,-h,h],[h,-h,-h],[h,h,-h],[h,h,h]);f([-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h]);return v})()),
 sph:rawVaoSpel((()=>{const v=[],P=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],T=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],nm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l*.5)};
  for(const [a,b,c] of T){const A=P[a],B=P[b],C=P[c],ab=nm(A.map((x,i)=>x+B[i])),bc=nm(B.map((x,i)=>x+C[i])),ca=nm(C.map((x,i)=>x+A[i])),a_=A.map(x=>x*.5),b_=B.map(x=>x*.5),c_=C.map(x=>x*.5);v.push(...a_,...ab,...ca,...ab,...b_,...bc,...ca,...bc,...c_,...ab,...bc,...ca)}return v})())};
const FX=[],SH=[],GZ3D=[];const DJSEEN=new Map(),HJSEEN=new Map();let LOOKLK=null,CASTT=0,CHAN=null;
const CHC={mine:'#c9f2a0',herb:'#c9f2a0',fish:'#5ab0ff',tp:'#5ab0ff',fort:'#ff7a5a',mtp:'#5ab0ff'};/* laddningsbarens färg per handling (samma som 2D-bågen, js/5-grafik.js) */
const hexc=h=>{h=String(h||'#ffffff');if(h[0]!=='#'||h.length<7)return[1,1,1];return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const mTRS=(p,sx,sy,sz)=>[sx,0,0,0,0,sy,0,0,0,0,sz,0,p[0],p[1],p[2],1];
const mRotY=(a,p,sx,sy,sz)=>{const c=Math.cos(a),s=Math.sin(a);return[c*sx,0,-s*sx,0,0,sy,0,0,s*sz,0,c*sz,0,p[0],p[1],p[2],1]};
function mLine(a,b,th){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1e-3,z=d.map(v=>v/L);let r=[z[2],0,-z[0]];const rl=Math.hypot(...r);r=rl<1e-4?[1,0,0]:r.map(v=>v/rl);const u=[z[1]*r[2]-z[2]*r[1],z[2]*r[0]-z[0]*r[2],z[0]*r[1]-z[1]*r[0]];
 return[r[0]*th,r[1]*th,r[2]*th,0,u[0]*th,u[1]*th,u[2]*th,0,z[0]*L,z[1]*L,z[2]*L,0,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,1]}
function addFx(e){if(FX.length>80)FX.shift();FX.push(Object.assign({age:0,dur:Math.max(.12,e.dur||.4),col:hexc(e.c)},e))}
function drawFxSpel(now,dt){
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);
 const GOLD=[1,.85,.45];
 const col=(c,a)=>gl.uniform4f(U.fxc,c[0],c[1],c[2],a);
 const bind=g=>{gl.bindVertexArray(g.vao)};
 const disc=(x,z,R,c,a)=>{gl.uniform1i(U.kind,5);gl.uniformMatrix4fv(U.model,false,mTRS([x,.07,z],R,1,R));gl.uniform4f(U.fxq,x,z,R,0);gl.uniform2f(U.fxh,a,0);col(c,1);bind(FXG.disc);gl.drawArrays(gl.TRIANGLES,0,6)};
 const ball=(x,y,z,R,c,a)=>{gl.uniform1i(U.kind,6);col(c,a);gl.uniformMatrix4fv(U.model,false,mTRS([x,y,z],R,R,R));bind(FXG.sph);gl.drawArrays(gl.TRIANGLES,0,FXG.sph.n)};
 /* stavspetsens glöd vid normal attack (2D: glöd vid övre handen + skott från spetsen, js/10-v11.js:2209): färgen tas från senaste skottet, annars magikerns #9fb8ff */
 const tipCol=()=>{for(let i=SH.length-1;i>=0;i--){const s=SH[i];if(s.k!=='pil'&&s.k!=='glaiv')return s.col}return[.62,.72,1]};
 const tipGlow=(rig,atk,col)=>{if(rig.cls!=='staff'||atk<0||atk>=.6||!rig.tip)return;const g=atk<.35?.5+.5*(atk/.35):Math.max(.3,1-(atk-.35)/.25);ball(rig.tip[0],rig.tip[1],rig.tip[2],.5,col||tipCol(),.8*g)};
 const pillar=(x,z,R,h,c,a)=>{gl.uniform1i(U.kind,6);col(c,a);gl.uniformMatrix4fv(U.model,false,mTRS([x,h/2,z],R,h,R));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)};
 for(let i=FX.length-1;i>=0;i--){const e=FX[i];e.age+=dt;if(e.age>=e.dur){FX.splice(i,1);continue}const u=e.age/e.dur,k=e.k,x=e.x,z=e.z;
  if(k==='ring'||k==='shock'||k==='circle'||k==='decal'||k==='tile'||k==='arc'){const R=Math.max(.5,e.r||1)*(k==='decal'?1:.35+.65*Math.min(1,u*2.2));disc(x,z,R,e.col,1-u)}
  else if(k==='boom'||k==='puff'){const R=Math.max(.3,e.r||1)*(k==='puff'?.8:1)*(.3+.7*Math.min(1,u*2.5));ball(x,k==='puff'?.6+u*1.2:.9,z,R*2,e.col,.55*(1-u)*(1-u))}
  else if(k==='pillar')pillar(x,z,(e.r||1)*(1-u*.4),6,e.col,.6*(1-u));
  else if(k==='beam'||k==='streak'){gl.uniform1i(U.kind,6);col(e.col,(k==='beam'?.8:.7)*(1-u));gl.uniformMatrix4fv(U.model,false,mLine([e.x1!==undefined?e.x1:x,1.2,e.z1!==undefined?e.z1:z],[e.x2!==undefined?e.x2:x,1.2,e.z2!==undefined?e.z2:z],k==='beam'?.14*(1-u*.6):.07));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}}
 for(const s of SH){const c=s.col;
  if(s.k==='pil'){col(c,.95);gl.uniformMatrix4fv(U.model,false,mLine([s.x,1.1,s.z],[s.x+(s.vx||0)*.035,1.1,s.z+(s.vy||0)*.035],.07));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}
  else if(s.k==='glaiv'){col(c,.9);gl.uniformMatrix4fv(U.model,false,mTRS([s.x,1.1,s.z],.55,.08,.55));bind(FXG.disc);gl.drawArrays(gl.TRIANGLES,0,6)}
  else{bind(FXG.sph);col(c,.95);gl.uniformMatrix4fv(U.model,false,mTRS([s.x,1.1,s.z],.28,.28,.28));gl.drawArrays(gl.TRIANGLES,0,FXG.sph.n);col(c,.55);gl.uniformMatrix4fv(U.model,false,mLine([s.x,1.1,s.z],[s.x-(s.vx||0)*.035,1.1,s.z-(s.vy||0)*.035],.05));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}}
 /* lk-overlays: ds / st / wg / pa / kz / hj / dj / tau (abs och cp finns inte i lk) */
 const one=(lk,pos,facing)=>{
  if(!lk)return;
  if(lk.ds)ball(pos[0],1.1,pos[1],1.15,GOLD,.26+.08*Math.sin(now*.006));
  if(lk.st)ball(pos[0],1.0,pos[1],1.05,[.12,.1,.18],.18);
  if(lk.wg)for(const s of [-1,1]){gl.uniform1i(U.kind,6);col([.45,.1,.15],.85);gl.uniformMatrix4fv(U.model,false,mRotY(facing+s*.55,[pos[0]+Math.cos(facing+s*1.2)*.5,1.7,pos[1]+Math.sin(facing+s*1.2)*.5],.07,1.0,.45));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}
  if(lk.pa==='kon')disc(pos[0],pos[1],1.7,GOLD,.4);
  if(lk.pa==='hl'){pillar(pos[0],pos[1],.55,7,GOLD,.5);disc(pos[0],pos[1],1.2,GOLD,.3)}
  if(lk.pa==='gs')disc(pos[0],pos[1],1.35,GOLD,.4);
  if(lk.tau){disc(pos[0],pos[1],1.9,[1,.35,.2],.3);pillar(pos[0],pos[1],.16,6,[1,.35,.2],.3)}
  if(Array.isArray(lk.kz)&&lk.kz.length===4){const k=lk.kz;disc(k[0],k[1],Math.max(.5,k[2]),GOLD,.35*Math.min(1,k[3]/2+.2))}
  if(Array.isArray(lk.hj)&&lk.hj.length===3){const key=lk.hj.join(','),t0=HJSEEN.get(key)||(HJSEEN.set(key,now),now),p=(now-t0)/450;
   if(p<.75){const y=3.2-1.9*(p/.75);gl.uniform1i(U.kind,6);col(GOLD,.95);gl.uniformMatrix4fv(U.model,false,mTRS([lk.hj[0],y,lk.hj[1]],.3,.65,.16));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36);disc(lk.hj[0],lk.hj[1],Math.max(.4,lk.hj[2]||.3),GOLD,.3)}
   else if(p<1.4)disc(lk.hj[0],lk.hj[1],.5+(p-.75)*1.8,GOLD,.5*(1.4-p)/.65);
   else HJSEEN.delete(key)}
  if(Array.isArray(lk.dj)&&lk.dj.length===4){const key=lk.dj.join(','),t0=DJSEEN.get(key)||(DJSEEN.set(key,now),now),p=(now-t0)/450,j=lk.dj;
   if(p<1){for(let i=0;i<3;i++){const pp=Math.max(0,p-i*.08),x=j[0]+(j[2]-j[0])*pp,z=j[1]+(j[3]-j[1])*pp;ball(x,1.2+Math.sin(pp*Math.PI)*.7,z,.3-i*.07,GOLD,.9-i*.25)}}
   else if(p<1.6)disc(j[2],j[3],.5+(p-1)*2.2,GOLD,.5*(1.6-p)/.6);
   else DJSEEN.delete(key)}
 };
 one(LOOKLK,state.pos,state.facing);tipGlow(R0,state.attack);
 for(const p of PEERS.values()){one(p.lk||{},p.state.pos,p.state.facing);tipGlow(p.rig,p.state.attack,[.62,.72,1])}
 for(let i=GZ3D.length-1;i>=0;i--){const z=GZ3D[i];z.age+=dt;if(z.age>z.dur){GZ3D.splice(i,1);continue}disc(z.x,z.z,Math.max(.5,z.r),hexc(z.c),z.heal?.3:.38)}
 gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform1i(U.kind,0);gl.uniformMatrix4fv(U.model,false,ID4);gl.bindVertexArray(null)}


/* ---------- styrning ---------- */
const keys=new Set();let stick=null,zoom=1,pinch=null,pinchOn=false,pinch0=0,pinchT0=0,pinchId=null,pinchBX=0,pinchBY=0;
const MAP={w:'u',arrowup:'u',s:'d',arrowdown:'d',a:'l',arrowleft:'l',d:'r',arrowright:'r'};
function strike(){if(state.attack<0){state.attack=0;state.hitDone=false;if(EMB)parent.postMessage({t:'atk'},location.origin)}}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(EMB&&!MAP[k]){parent.postMessage({t:'fwd',type:'keydown',key:e.key,code:e.code},location.origin);return}if(MAP[k]){keys.add(MAP[k]);e.preventDefault()}if(k===' '){strike();e.preventDefault()}});
addEventListener('keyup',e=>{if(EMB&&!MAP[e.key.toLowerCase()])parent.postMessage({t:'fwd',type:'keyup',key:e.key,code:e.code},location.origin);keys.delete(MAP[e.key.toLowerCase()])});
addEventListener('blur',()=>{keys.clear();stick=null;pinch=null;pinchOn=false;pinchId=null;ptrs.clear();knob()});
const ptrs=new Map();
function knob(){const k=$('#stick');k.hidden=!stick;if(!stick)return;k.style.left=stick.x0+'px';k.style.top=stick.y0+'px';k.firstElementChild.style.transform=`translate(${stick.dx*40}px,${stick.dy*40}px)`}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptrs.size===1){stick={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0};pinchOn=false;pinch=null}
 /* andra fingret: döda inte styrspaken direkt — ett tryck som missar en knapp (t.ex. Rolla) får inte göra något.
    Ingen zoom alls i stan (EMB): nyp kopplas bara in i fristående läge, och då först när båda fingrarna
    varit nere >150 ms, avståndet ändrats >24 px och det andra fingret rört sig >12 px. */
 else if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch0=Math.hypot(a[0]-b[0],a[1]-b[1]);pinch=pinch0;pinchT0=performance.now();pinchOn=false;pinchId=e.pointerId;pinchBX=e.clientX;pinchBY=e.clientY}
 knob()});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
 const moveStick=()=>{let dx=(e.clientX-stick.x0)/50,dy=(e.clientY-stick.y0)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}stick.dx=dx;stick.dy=dy;knob()};
 if(ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),q=ptrs.get(pinchId),m2=q?Math.hypot(q[0]-pinchBX,q[1]-pinchBY):0;
  if(pinchOn){if(pinch&&d>0)zoom=Math.max(.6,Math.min(2.2,zoom*pinch/d));pinch=d}
  else if(!EMB&&performance.now()-pinchT0>150&&Math.abs(d-pinch0)>24&&m2>12){pinchOn=true;pinch=d;stick=null;knob()}
  else if(stick&&stick.id===e.pointerId)moveStick()}
 else if(stick&&stick.id===e.pointerId)moveStick()});
const release=e=>{ptrs.delete(e.pointerId);pinch=null;pinchOn=false;if(e.pointerId===pinchId)pinchId=null;if(stick&&stick.id===e.pointerId)stick=null;knob()};
cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
cv.addEventListener('wheel',e=>{if(EMB)return;/* ingen zoom alls i stan */e.preventDefault();zoom=Math.max(.6,Math.min(2.2,zoom*Math.exp(e.deltaY*.001)))},{passive:false});
addEventListener('message',e=>{const m=e.data;if(!m||e.source!==parent)return;
 if(m.t==='key'){const k=String(m.key||'').toLowerCase();if(MAP[k]){if(m.d)keys.add(MAP[k]);else keys.delete(MAP[k])}if(k===' '&&m.d)strike()}
 else if(m.t==='hit')strike();else if(m.t==='look'){MVRIG.look(R0,m.lk);LOOKLK=m.lk}else if(m.t==='peers'){peerList=(m.list||[]).slice(0,40);syncPeers()}else if(m.t==='fx')for(const e of m.l)addFx(e)
 else if(m.t==='sh'){SH.length=0;for(const q of m.l)SH.push(Object.assign({col:hexc(q.c)},q))}
 else if(m.t==='gz'){GZ3D.length=0;for(const z of m.l||[])GZ3D.push(Object.assign({age:0},z))}
 else if(m.t==='chan'){CHAN=m.ch||null}else if(m.t==='cast'){if(state.attack<0)CASTT=.45}else if(m.t==='swing'){if(state.attack<0){state.attack=0;state.hitDone=true}}else if(m.t==='clear')keys.clear()});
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
 if(!window.__hold)state.walk+=(moving-state.walk)*Math.min(1,dt*10);
 if(state.attack>=0&&!window.__hold){state.attack+=dt/atkDur(R0.cls);
  if(!state.hitDone&&state.attack>=(R0.cls==='staff'?.4:.55)){state.hitDone=true;for(const d of dummies)if(K.hits(state.pos,state.facing,d.pos,2.1)){d.wobble=1;state.hits++;$('#score').textContent='Träffar: '+state.hits}}
  if(state.attack>=1){state.attack=-1;state.alt=state.alt?0:1}}
 for(const d of dummies)if(d.wobble>0){d.wobble=Math.max(0,d.wobble-dt*1.4);reposeDummy(d)}
 /* rullning/skid från 2D-lagret (lkFull via {t:'look'} var 50:e ms i js/14-stad3d.js): bara pose i 3D.
    Utlösningen fungerar redan: Shift vidarebefordras från iframen till 2D (spel.js keydown -> {t:'fwd'} -> js/3-strid.js roll()),
    och gamepad B rullar via padPoll i js/7-v6.js (den är inte avstängd i Kronstad, bara joy/atkHeld är det). */
 state.roll=(LOOKLK&&typeof LOOKLK.rl==='number')?Math.min(1,LOOKLK.rl):-1;
 state.skid+=(((LOOKLK&&LOOKLK.sk)?1:0)-(state.skid||0))*Math.min(1,dt*14);
 state.gather=(LOOKLK&&LOOKLK.gx)||null; /* samlingspose (riggen, lk.gx) */
 const p=state.pos,place=Math.hypot(p[0],p[1]+10)<5.5?'Gryningskapellet':Math.hypot(p[0],p[1]-1)<6.5?'Solbrunnens torg':p[0]<-3&&p[0]>-12&&p[1]>5&&p[1]<15?'Träningsplanen':p[1]>16.5?'Södra porten':'Startbyn';
 if($('#place').textContent!==place)$('#place').textContent=place;
 animate(R0,state);stepPeers(dt)}

/* ---------- andra spelare (kommer från huvudspelet som {id,n,x,z,sw,dead}) ---------- */
const PEERS=new Map(),MAXP=8;let peerList=[];const pending=new Set();
async function addPeer(p){if(pending.has(p.id)||PEERS.has(p.id))return;pending.add(p.id);
 try{const o=await open('startby/paladin.glb'),rig=makeRig(o),lab=document.createElement('div');lab.className='lb pl';lab.textContent=p.n;lbl.append(lab);
  PEERS.set(p.id,{rig,lab,n:p.n,sw:p.sw,state:{pos:[p.x,p.z],facing:0,walk:0,stride:0,attack:-1,time:0,roll:-1,skid:0,alt:0,gather:null},tx:p.x,tz:p.z})}catch(e){console.warn(e)}pending.delete(p.id)}
function syncPeers(){const ids=new Set(peerList.map(p=>p.id));
 for(const [id,p] of PEERS)if(!ids.has(id)){p.lab.remove();PEERS.delete(id)}
 for(const q of peerList){const p=PEERS.get(q.id);if(!p){if(PEERS.size+pending.size<MAXP)addPeer(q);continue}
  p.tx=q.x;p.tz=q.z;p.dead=q.dead;p.lk=q.lk;{const key=JSON.stringify(q.lk||0);if(key!==p.rig.lkKey)MVRIG.look(p.rig,q.lk||null)}if(p.n!==q.n){p.n=q.n;p.lab.textContent=q.n}if(q.sw!==p.sw){p.sw=q.sw;if(p.state.attack<0)p.state.attack=0}
  p.state.roll=(q.lk&&typeof q.lk.rl==='number')?Math.min(1,q.lk.rl):-1;
  p.state.skid+=(((q.lk&&q.lk.sk)?1:0)-(p.state.skid||0))*.3;p.state.gather=(q.lk&&q.lk.gx)||null;}}
function stepPeers(dt){for(const p of PEERS.values()){const st=p.state,k=Math.min(1,dt*24),dx=(p.tx-st.pos[0])*k,dz=(p.tz-st.pos[1])*k,d=Math.hypot(dx,dz);
  if(Math.hypot(p.tx-st.pos[0],p.tz-st.pos[1])>12){st.pos=[p.tx,p.tz]}else{st.pos=[st.pos[0]+dx,st.pos[1]+dz]}
  st.time+=dt;if(d>1e-3){const want=Math.atan2(dx,dz);st.facing+=Math.atan2(Math.sin(want-st.facing),Math.cos(want-st.facing))*Math.min(1,dt*12)}
  st.walk+=((d/dt>.6?1:0)-st.walk)*Math.min(1,dt*10);st.stride+=d*3.4;
  if(st.attack>=0){st.attack+=dt/atkDur(p.rig.cls);if(st.attack>=1){st.attack=-1;st.alt=st.alt?0:1}}animate(p.rig,st)}}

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
function draw(dt){
 const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.09,.11,.15,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 pitch+=((wide?.22:.82)-pitch)*.09;
 const asp=w/h,dist=(17+(.82-pitch)*12)*zoom*Math.max(1,.8/asp),t=[state.pos[0],.8+(.82-pitch)*5,state.pos[1]],c=Math.cos(pitch),s=Math.sin(pitch),eye=[t[0],t[1]+s*dist,t[2]+c*dist];
 const up=[0,c,-s],back=[0,s,c],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],f=1/TAN,near=.5,far=260;
 const V=[1,up[0],back[0],0,0,up[1],back[1],0,0,up[2],back[2],0,-eye[0],-dot(up,eye),-dot(back,eye),1],P=[f/asp,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
 if(PEERS.size){const M=G.mul(P,V),W=cv.clientWidth,H=cv.clientHeight;for(const p of PEERS.values()){const X=[p.state.pos[0],2.5,p.state.pos[1]],cw=M[3]*X[0]+M[7]*X[1]+M[11]*X[2]+M[15];if(cw<=0){p.lab.style.display='none';continue}p.lab.style.display='block';p.lab.style.transform=`translate(${((M[0]*X[0]+M[4]*X[1]+M[8]*X[2]+M[12])/cw+1)/2*W|0}px,${(1-(M[1]*X[0]+M[5]*X[1]+M[9]*X[2]+M[13])/cw)/2*H|0}px) translate(-50%,-100%)`}}
 if(LB.length){const M=G.mul(P,V),W=cv.clientWidth,H=cv.clientHeight;for(const l of LB){const near=Math.hypot(l.x-state.pos[0],l.z-state.pos[1])<15;let ok=near;if(ok){const X=[l.x,2.9,l.z],cw=M[3]*X[0]+M[7]*X[1]+M[11]*X[2]+M[15];if(cw<=0)ok=false;else{const nx=(M[0]*X[0]+M[4]*X[1]+M[8]*X[2]+M[12])/cw,ny=(M[1]*X[0]+M[5]*X[1]+M[9]*X[2]+M[13])/cw;l.d.style.transform=`translate(${((nx+1)/2*W).toFixed(0)}px,${((1-ny)/2*H).toFixed(0)}px) translate(-50%,-100%)`}}if(l.show!==ok){l.show=ok;l.d.style.display=ok?'block':'none'}}}
 if(CHAN){const M=G.mul(P,V),W=cv.clientWidth,H=cv.clientHeight,X=[state.pos[0],2.9,state.pos[1]],cw=M[3]*X[0]+M[7]*X[1]+M[11]*X[2]+M[15];
  if(cw<=0)chanEl.style.display='none';else{chanEl.style.display='block';if(chanEl.textContent!==(CHAN.l||''))chanEl.textContent=CHAN.l||'';
   chanEl.style.setProperty('--hp',Math.round(Math.max(0,Math.min(1,CHAN.p||0))*100)+'%');chanEl.style.setProperty('--cc',CHC[CHAN.k]||'#c9f2a0');
   chanEl.style.transform=`translate(${((M[0]*X[0]+M[4]*X[1]+M[8]*X[2]+M[12])/cw+1)/2*W|0}px,${(1-(M[1]*X[0]+M[5]*X[1]+M[9]*X[2]+M[13])/cw)/2*H|0}px) translate(-50%,-100%)`}}
 else chanEl.style.display='none';
 gl.disable(gl.DEPTH_TEST);gl.useProgram(skyPr);gl.uniform1f(SU.pitch,pitch);gl.uniform1f(SU.aspect,asp);gl.bindVertexArray(skyVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(pr);gl.uniform3fv(U.sun,SUN);gl.uniform1i(U.shadow,1);gl.uniformMatrix4fv(U.light,false,LIGHT);
 gl.uniformMatrix4fv(U.vp,false,G.mul(P,V));gl.uniform3fv(U.eye,eye);gl.uniform3fv(U.center,t);gl.uniform1i(U.tex,0);
 const paint=obj=>{for(const part of obj.gpu)for(const g of part){gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)}};
 gl.uniform1i(U.kind,0);paint(town);for(const p of PEERS.values())RP(p.rig);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1i(U.kind,2);gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);
 for(const [x,z] of [state.pos,...[...PEERS.values()].map(p=>p.state.pos)]){const r=.8,y=.03;gl.uniform3fv(U.center,[x,0,z]);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x-r,y,z-r,x+r,y,z+r,x+r,y,z-r]));gl.drawArrays(gl.TRIANGLES,0,6)}
 gl.uniform3fv(U.center,t);
 /* gyllene silhuett när paladinen är skymd bakom något */
 gl.depthFunc(gl.GREATER);gl.uniform1i(U.kind,1);RP(R0);
 gl.disable(gl.BLEND);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.uniform1i(U.kind,0);RP(R0);
 drawFxSpel(performance.now(),dt||.016);
 gl.bindVertexArray(null)}

let last=performance.now();
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;step(dt);draw(dt);tell(now);requestAnimationFrame(frame)}
document.body.classList.add('ready');say('');requestAnimationFrame(frame);
window.MVSpel={R0,state,dummies,strike,grid,gl};
})();

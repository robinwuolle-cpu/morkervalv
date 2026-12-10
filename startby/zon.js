/* Zon i 3D: ritar spelets egen zon (rutnät, monster, hjälte, andra spelare) utifrån data från huvudspelet.
   Spelet styr allt (rörelse, strid, plundring); den här sidan är bara vyn. Körs som iframe (zon.html) över spelets canvas. */
(async function(){
'use strict';
const G=window.MVGLB,$=s=>document.querySelector(s),say=t=>{$('#msg').textContent=t};
addEventListener('error',e=>say('Fel: '+e.message+' ('+(e.filename||'').split('/').pop()+':'+e.lineno+')'));addEventListener('unhandledrejection',e=>say('Fel: '+(e.reason&&e.reason.message||e.reason)));
const cv=$('#view');
let gl=cv.getContext('webgl2',{antialias:true,stencil:false});
if(!gl)gl=cv.getContext('webgl2',{antialias:false,stencil:false});/* vissa mobila GPU:er vägrar antialias-kontext — försök utan */
if(!gl){say('Webbläsaren saknar WebGL 2.');try{parent.postMessage({t:'nogl'},location.origin)}catch(e){}return}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();say('WebGL tappade grafiken — ladda om sidan.')});
cv.addEventListener('webglcontextrestored',()=>location.reload());
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec3 c;
uniform mat4 vp,model;out vec3 vn;out vec3 vw;out vec2 vuv;out vec3 vc;
void main(){vec4 w=model*vec4(p,1.);vw=w.xyz;vn=mat3(model)*n;vuv=uv;vc=c;gl_Position=vp*w;}`;
const FS=`#version 300 es
precision highp float;
in vec3 vn;in vec3 vw;in vec2 vuv;in vec3 vc;
uniform sampler2D tex;uniform vec3 emissive,tint,eye,center,sun,fogc,amb0,amb1,mul;uniform vec2 fogr,fxh;uniform vec4 fxc,fxq;uniform int kind;out vec4 o;
void main(){
 if(kind==5){vec2 dd=vw.xz-fxq.xy;float d=length(dd)/fxq.z;float a=smoothstep(.6,.86,d)*(1.-smoothstep(.93,1.,d));
  if(fxh.y>0.){float an=atan(dd.x,dd.y);float df=abs(atan(sin(an-fxq.w),cos(an-fxq.w)));float m=(1.-smoothstep(fxh.y*.8,fxh.y,df))*step(d,1.);a=a*m+(1.-smoothstep(0.,1.,d))*.15*m;}else a=max(a,(1.-smoothstep(0.,1.,d))*.2*step(d,1.));
  o=vec4(fxc.rgb,a*fxh.x);return;}
 if(kind==6){o=fxc;return;}
 if(kind==2){float d=length(vw.xz-center.xz)/.75;o=vec4(.03,.02,.04,.45*(1.-smoothstep(.4,1.,d)));return;}
 vec3 N=normalize(vn);if(dot(N,eye-vw)<0.)N=-N;
 vec3 base=pow(texture(tex,vuv).rgb,vec3(2.2))*vc*mul;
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
const U={};for(const n of ['fxh','fxc','fxq','vp','model','mul','tex','emissive','tint','eye','center','sun','fogc','amb0','amb1','fogr','kind'])U[n]=gl.getUniformLocation(pr,n);
gl.uniform3f(U.mul,1,1,1);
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
  const m=model.materials[p.material];return{vao,pos,nrm,n:p.idx.length,tex:textures[m.image],emissive:m.emissive,name:m.name}}));
 return{model,posed,gpu}}
function refresh(obj,posed){posed.forEach((part,i)=>part.forEach((p,k)=>{const g=obj.gpu[i][k];gl.bindBuffer(gl.ARRAY_BUFFER,g.pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.pos);gl.bindBuffer(gl.ARRAY_BUFFER,g.nrm);gl.bufferSubData(gl.ARRAY_BUFFER,0,p.nrm)}))}

/* en rigg per figur (hjälten och andra spelare): egna noder så att alla kan ha egen pose */
const qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
const SCALE=.98,makeRig=MVRIG.makeRig;
const ID4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],WC=new Map();
function getW(key){if(!WC.has(key)){WC.set(key,null);open('startby/vapen_'+key+'.glb').then(o=>WC.set(key,o)).catch(e=>console.warn(e))}return WC.get(key)}
const RP=R=>MVRIG.paint(gl,U,R,getW,ID4);
const animate=(R,st)=>MVRIG.animate(R,st,G,refresh);

const UNIT=48,CH=24;
/* teman per zon (färger i sRGB 0..255); okända zoner får en neutral standard */
const THEMES={arena:{f:[[218,194,144],[210,184,134],[224,200,150],[204,178,128]],ember:[170,140,96],wt:[196,160,112],ws:[158,124,88],w:[90,150,200],sky:[[.28,.5,.82],[.86,.82,.7]],fog:[.80,.74,.62],amb0:[.46,.43,.43],amb1:[.72,.68,.64],fr:[28,80],wh:[2.6,3.2]},aska:{f:[[70,58,52],[78,64,56],[64,53,48],[84,66,56]],ember:[240,110,40],wt:[116,88,74],ws:[66,50,46],w:[255,120,44],sky:[[.07,.04,.08],[.62,.26,.12]],fog:[.30,.13,.10],amb0:[.34,.26,.30],amb1:[.58,.46,.50],fr:[34,100]},frost:{f:[[198,208,220],[188,200,214],[206,216,226],[180,192,208]],ember:[140,190,255],wt:[150,170,200],ws:[110,130,160],w:[120,180,230],sky:[[.55,.7,.9],[.9,.93,1]],fog:[.78,.83,.92],amb0:[.5,.55,.62],amb1:[.75,.8,.88],fr:[28,80],wh:[2.6,3.2]},dung:{f:[[52,46,42],[58,50,44],[48,42,40],[62,54,46]],ember:[255,140,40],wt:[96,84,74],ws:[64,56,50],w:[255,120,44],sky:[[.02,.02,.03],[.16,.1,.08]],fog:[.12,.09,.08],amb0:[.3,.24,.28],amb1:[.5,.4,.44],fr:[34,100]},urskog:{f:[[31,44,24],[34,48,26],[29,41,22],[36,51,28]],ember:[150,255,140],wt:[47,106,52],ws:[23,58,28],w:[120,180,120],sky:[[.04,.10,.05],[.45,.55,.30]],fog:[.14,.20,.11],amb0:[.30,.36,.28],amb1:[.55,.62,.48],fr:[28,80],wh:[2.2,3.0],tree:1}};
THEMES.ar1=Object.assign({},THEMES.arena,{sky:[[.78,.68,.50],[.93,.87,.70]]});/* Kolosseum: sandhimmel i stället för arenatemats blå topp — THEMES.arena delas med bg/larena, som behåller sin himmel */
/* de åtta nya dungeonerna: teman från VD[k].pal (js/11-start.js) — f/wt/ws/fog från paletten, himmel/vatten/glöd valda per dungeon */
THEMES.askgrav={f:[[42,35,32],[46,38,34],[39,32,28],[49,40,36]],ember:[255,150,60],wt:[94,74,62],ws:[58,46,40],w:[170,120,70],sky:[[.08,.05,.05],[.55,.42,.32]],fog:[.16,.14,.13],amb0:[.30,.26,.26],amb1:[.55,.48,.46],fr:[28,80]};
THEMES.isgrotta={f:[[30,42,54],[32,48,60],[28,38,50],[34,50,64]],ember:[160,210,255],wt:[207,230,248],ws:[74,106,136],w:[120,180,230],sky:[[.09,.13,.18],[.85,.92,1]],fog:[.12,.16,.21],amb0:[.45,.52,.60],amb1:[.70,.78,.88],fr:[28,80]};
THEMES.smedja={f:[[42,22,18],[48,26,20],[38,20,16],[52,28,22]],ember:[255,110,30],wt:[138,58,30],ws:[74,30,20],w:[255,120,44],sky:[[.09,.03,.02],[.55,.28,.14]],fog:[.16,.09,.07],amb0:[.32,.24,.22],amb1:[.58,.42,.36],fr:[28,80]};
THEMES.pyramid={f:[[90,74,46],[96,78,48],[86,70,42],[102,84,52]],ember:[255,210,120],wt:[216,184,112],ws:[138,112,70],w:[210,180,110],sky:[[.16,.13,.08],[.85,.78,.55]],fog:[.35,.29,.18],amb0:[.42,.38,.30],amb1:[.70,.64,.50],fr:[28,80]};
THEMES.leviatan={f:[[18,40,44],[20,44,48],[16,36,42],[22,48,52]],ember:[80,220,200],wt:[58,138,138],ws:[30,74,80],w:[60,140,160],sky:[[.03,.08,.09],[.25,.50,.50]],fog:[.07,.16,.17],amb0:[.28,.36,.38],amb1:[.50,.62,.64],fr:[28,80]};
THEMES.stormtron={f:[[42,46,68],[46,50,74],[40,44,64],[50,54,80]],ember:[200,200,255],wt:[216,220,255],ws:[90,96,136],w:[120,140,220],sky:[[.08,.09,.16],[.70,.75,.95]],fog:[.16,.18,.27],amb0:[.38,.42,.52],amb1:[.62,.66,.78],fr:[28,80]};
THEMES.eldhjarta={f:[[44,20,16],[50,24,18],[40,18,14],[56,26,20]],ember:[255,90,20],wt:[192,74,26],ws:[90,30,16],w:[255,110,30],sky:[[.08,.02,.02],[.60,.30,.12]],fog:[.17,.08,.06],amb0:[.32,.24,.22],amb1:[.60,.44,.36],fr:[28,80]};
THEMES.iskrypta={f:[[26,34,50],[28,38,56],[24,32,46],[30,40,60]],ember:[170,210,255],wt:[188,220,255],ws:[58,84,120],w:[140,190,255],sky:[[.05,.07,.13],[.75,.85,1]],fog:[.10,.13,.20],amb0:[.40,.48,.58],amb1:[.66,.74,.86],fr:[28,80]};
let TH=THEMES.aska,MAP=null,chunks=[],props=null,PAINT=null;
const gateOpenT=new Map();/* när en grind öppnas: tidpunkt per grind (x) då öppningen började, för lyftanimationen i buildProps */
const lin=c=>c.map(v=>Math.pow(v/255,2.2));
const hash=(a,b,c)=>{let x=Math.imul((a|0)+101,374761393)^Math.imul((b|0)+977,668265263)^Math.imul((c|0)+13,1274126177);x=Math.imul(x^(x>>>13),1274126177);return((x^(x>>>16))>>>0)/4294967296};
function Buf(){return{p:[],n:[],u:[],c:[]}}
function tri(B,a,b,c,col){if(!col)col=[1,1,1];/* saknad färg får aldrig döda hela 3D-vyn (jfr dragonGeo v140) */const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
 for(const v of [a,b,c]){B.p.push(v[0],v[1],v[2]);B.n.push(nx,ny,nz);B.u.push(0,0);B.c.push(col[0],col[1],col[2])}}
const quad=(B,a,b,c,d,col)=>{tri(B,a,b,c,col);tri(B,a,c,d,col)};
function box(B,cx,y0,cz,sx,sy,sz,col){const x0=cx-sx/2,x1=cx+sx/2,z0=cz-sz/2,z1=cz+sz/2,y1=y0+sy,sd=lin([0,0,0]);
 const k=(f)=>col.map(v=>v*f);
 quad(B,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],col);quad(B,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],k(.8));quad(B,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],k(.7));
 quad(B,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],k(.75));quad(B,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],k(.65))}
function cone(B,cx,y0,cz,r,h,col,n){n=n||5;const top=[cx,y0+h,cz];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;tri(B,[cx+Math.cos(a)*r,y0,cz+Math.sin(a)*r],[cx+Math.cos(b)*r,y0,cz+Math.sin(b)*r],top,col.map(v=>v*(.75+.25*Math.cos(a))))}}
function upload(B){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const a=(loc,d,n)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,Float32Array.from(d),gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,0,0)};
 a(0,B.p,3);a(1,B.n,3);a(2,B.u,2);a(3,B.c,3);gl.bindVertexArray(null);return{vao,n:B.p.length/3}}
/* Kolosseum: korridoren öster/väster (grind + spawnrum) får ingen läktare/publik.
   Samma vinkelvillkor som 2D-publiken (js/11-start.js arStands) plus spawnrummens
   rektanglar (inkl. väggar) — annars byggs läktarsteg in i rummen där spelarna spawnar. */
const arCor=a=>Math.abs(Math.cos(a))>.93&&Math.abs(Math.sin(a))<.25;
const arRoom=(x,z)=>(x>0.7&&x<4.3||x>25.7&&x<29.3)&&z>12.7&&z<18.6;
/* Kolosseum (ar1): solid stenmur runt arenan + trappad läktare med sittande publik.
   Radier i rutor från centrum (15,15) — samma som 2D (js/11-start.js arStands/GEN11.ar1):
   läktare 10,35–14,5, mur 15,0–16,2. Muren stänger sikten ut i voiden; läktaren ersätter
   de spetsiga väggstenarna i läktarringen (de ritas som golv i buildMap när isAr).
   Korridoren öster/väster (grind + spawnrum) lämnas öppen, samma villkor som 2D-publiken. */
function arRimCrowd(B){
 const C=15,SEG=48,TAU=Math.PI*2;
 const pt=(a,r,y)=>[C+Math.cos(a)*r,y,C+Math.sin(a)*r];
 const bad=(a,r)=>arCor(a)||arRoom(C+Math.cos(a)*r,C+Math.sin(a)*r);
 const ring=(r0,r1,y,col,skip)=>{for(let i=0;i<SEG;i++){const a0=i/SEG*TAU,a1=(i+1)/SEG*TAU,am=(a0+a1)/2;if(skip&&(bad(am,r0)||bad(am,r1)||bad(a0,r0)||bad(a1,r1)))continue;quad(B,pt(a0,r0,y),pt(a1,r0,y),pt(a1,r1,y),pt(a0,r1,y),col)}};
 const cyl=(r,y0,y1,col,skip)=>{for(let i=0;i<SEG;i++){const a0=i/SEG*TAU,a1=(i+1)/SEG*TAU,am=(a0+a1)/2;if(skip&&(bad(am,r)||bad(a0,r)||bad(a1,r)))continue;quad(B,pt(a0,r,y0),pt(a1,r,y0),pt(a1,r,y1),pt(a0,r,y1),col)}};
 /* yttermur: massiv stenring, botten under golvnivå så ingen springa syns */
 const WS=lin(TH.ws),WT=lin(TH.wt);
 cyl(15.0,-.6,4.2,WS);cyl(16.2,-.6,4.2,WS.map(v=>v*.8));ring(15.0,16.2,4.2,WT);
 /* mark utanför muren: utan den ser man ner i voiden när kameran hamnar utanför muren
    (hjälten i spawnrum/korridor). Ringen räcker till r=120 — även Uppifrån-kamerans
    flacka siktlinjer landar på den (harness: förklädet träffas som längst vid r≈120). */
 ring(16.2,120,-.05,lin(TH.f[0]));
 /* läktare: fem trappsteg som stiger utåt, 0,35 per steg */
 const R0=10.35,SW=(14.5-R0)/5;
 for(let k=0;k<5;k++){const r0=R0+k*SW,r1=r0+SW,h=.35*(k+1),top=lin(k%2?[122,100,80]:[138,114,88]);
  ring(r0,r1,h,top,true);cyl(r0,0,h,lin([90,74,60]),true)}
 cyl(14.5,0,1.75,lin([90,74,60]),true);/* ytterkant på översta steget */
 /* publik: sittande figurer (kropp + huvud, 20 trianglar var) på steg 0–3, samma radier som 2D */
 const TUN=[[138,58,42],[58,90,138],[106,106,58],[90,58,106],[138,106,58]].map(lin),SKIN=[[216,176,136],[200,152,120],[232,200,160]].map(lin);
 for(let k=0;k<4;k++){const r=R0+(k+.5)*SW,n=Math.round(2*Math.PI*r/1.3),y=.35*(k+1);
  for(let i=0;i<n;i++){const a=i/n*TAU+k*.3;if(arCor(a))continue;const x=C+Math.cos(a)*r,z=C+Math.sin(a)*r;if(arRoom(x,z))continue;const bh=.5+hash(i,k,7)*.12;
   box(B,x,y,z,.42,bh,.34,TUN[(hash(i,k,9)*5)|0]);box(B,x,y+bh,z,.24,.26,.24,SKIN[(hash(i,k,8)*3)|0])}}}
/* rutnätet blir lågpoly: golv som två trianglar, kantvägg som spetsiga stenar */
function buildMap(N,M){for(const c of chunks)gl.deleteVertexArray(c.vao);chunks=[];
 const at=(x,y)=>x<0||y<0||x>=N||y>=N?1:M[y*N+x],wall=t=>t===1||t===2,F=TH.f.map(lin),WT=lin(TH.wt),WS=lin(TH.ws),WA=lin(TH.w),EM=lin(TH.ember);
 const jC=(x,y)=>(hash(x,y,3)-.5)*.14;/* golvhörnens höjd — samma för båda rutorna som delar hörnet, så inga sprickor uppstår mellan golvplattor */
 const hAt=(x,y)=>{const a=hash(x,y,1),b=hash(x,y,2);return TH.wh?TH.wh[0]+a*(TH.wh[1]-TH.wh[0]):.8+a*1.5+(b>.8?.8:0)};/* vägghöjd för en ruta (samma formel som H nedan) — används till kjolar mellan väggar */
 const isAr=MAP&&String(MAP.z||'').startsWith('ar1');/* Kolosseum: läktare+mur byggs separat (arRimCrowd) */
 for(let cy=0;cy<N;cy+=CH)for(let cx=0;cx<N;cx+=CH){const B=Buf();
  for(let y=cy;y<Math.min(N,cy+CH);y++)for(let x=cx;x<Math.min(N,cx+CH);x++){const t=M[y*N+x],h=hash(x,y,1),h2=hash(x,y,2);
   if(t===3){quad(B,[x,-.18,y+1],[x+1,-.18,y+1],[x+1,-.18,y],[x,-.18,y],WA.map(v=>v*(.85+.3*h)));continue}
   const dC=Math.hypot(x+.5-15,y+.5-15),stand=isAr&&dC>10.2&&dC<=14.9&&!arCor(Math.atan2(y+.5-15,x+.5-15))&&!arRoom(x+.5,y+.5);/* läktarringen: fb-blockerat golv i 2D (GEN11.ar1, d 10,2–14,9) — ritas som golv i 3D, läktare+publik byggs i arRimCrowd i stället för spetsiga stenar. Korridor/rum undantas så rummens väggar och grindceller behåller sina stenar */
   if(!wall(t)||stand){const f=F[(h*4)|0],k=.88+.2*h2,col=f.map(v=>v*k);
    tri(B,[x,jC(x,y+1),y+1],[x+1,jC(x+1,y+1),y+1],[x+1,jC(x+1,y),y],col);tri(B,[x,jC(x,y+1),y+1],[x+1,jC(x+1,y),y],[x,jC(x,y),y],col.map(v=>v*1.06));
    if(h2>.985){const e=EM.map(v=>v*(.7+.6*h));box(B,x+.5,0,y+.5,.14,.05,.14,e)}continue}
   const nb=[at(x,y-1),at(x+1,y),at(x,y+1),at(x-1,y)];if(nb.every(wall)&&at(x-1,y-1)>0&&at(x+1,y-1)>0&&at(x-1,y+1)>0&&at(x+1,y+1)>0&&!(nb[0]===3||nb[1]===3||nb[2]===3||nb[3]===3)&&wall(at(x-1,y-1))&&wall(at(x+1,y-1))&&wall(at(x-1,y+1))&&wall(at(x+1,y+1))){let deep=true;for(let dy=-3;dy<=3&&deep;dy++)for(let dx=-3;dx<=3;dx++)if(!wall(at(x+dx,y+dy))){deep=false;break}if(deep)continue;/* bara djupt inne i väggmassan (7x7 vägg) hoppar vi över toppen — underplattan täcker där, och nära spelbar yta ritas toppen så inga hål syns */}
   const H=TH.wh?TH.wh[0]+h*(TH.wh[1]-TH.wh[0]):.8+h*1.5+(h2>.8?.8:0),ap=[x+.5+(h2-.5)*.4,H+.45+h*.5,y+.5+(h-.5)*.4],col=WT.map(v=>v*(.85+.3*h2)),sd=WS.map(v=>v*(.8+.3*h));
   const c=[[x,H,y],[x+1,H,y],[x+1,H,y+1],[x,H,y+1]];
   if(TH.tree){const tx=x+.5+(h2-.5)*.3,tz=y+.5+(h-.5)*.3,glade=nb.filter(t=>!wall(t)).length>=2;/* gran på mossig vall, halvhöjd: stam + tre barrkransar + snöspets, som 2D-granen (js/5-grafik.js). Glänta vid hörn/korsningar/bossrum — ingen gran där väggen gränsar till öppet på två sidor; banken ritas ändå så kartan hålls tät */
    quad(B,c[0],c[1],c[2],c[3],col);/* bankens ovansida — utan den syns rakt igenom vallen mellan granarna */
    if(!glade){box(B,tx,H,tz,.14,.35,.14,lin([74,52,32]));
    cone(B,tx,H+.28,tz,.62,.55,col.map(v=>v*.92),6);
    cone(B,tx,H+.68,tz,.47,.48,col.map(v=>v*1.02),6);
    cone(B,tx,H+1.05,tz,.31,.43,col.map(v=>v*1.12),6);
    cone(B,tx,H+1.38,tz,.13,.23,lin([232,238,245]),5)}}
   else for(let i=0;i<4;i++)tri(B,c[i],c[(i+1)%4],ap,col.map(v=>v*(i%2?1.0:.82)));
   if(nb[0]!==1&&nb[0]!==2)quad(B,[x+1,0,y],[x,0,y],[x,H,y],[x+1,H,y],sd);
   if(!wall(nb[1]))quad(B,[x+1,0,y+1],[x+1,0,y],[x+1,H,y],[x+1,H,y+1],sd.map(v=>v*.85));
   if(!wall(nb[2]))quad(B,[x,0,y+1],[x+1,0,y+1],[x+1,H,y+1],[x,H,y+1],sd.map(v=>v*1.1));
   if(!wall(nb[3]))quad(B,[x,0,y],[x,0,y+1],[x,H,y+1],[x,H,y],sd.map(v=>v*.75));
   {let hn;if(wall(nb[0])&&(hn=hAt(x,y-1))<H)quad(B,[x+1,hn,y],[x,hn,y],[x,H,y],[x+1,H,y],sd);/* kjol mellan väggar av olika höjd — bara den högre ritar, så inga dubbla ytor */
    if(wall(nb[1])&&(hn=hAt(x+1,y))<H)quad(B,[x+1,hn,y+1],[x+1,hn,y],[x+1,H,y],[x+1,H,y+1],sd.map(v=>v*.85));
    if(wall(nb[2])&&(hn=hAt(x,y+1))<H)quad(B,[x,hn,y+1],[x+1,hn,y+1],[x+1,H,y+1],[x,H,y+1],sd.map(v=>v*1.1));
    if(wall(nb[3])&&(hn=hAt(x-1,y))<H)quad(B,[x,hn,y],[x,hn,y+1],[x,H,y+1],[x,H,y],sd.map(v=>v*.75));}}
  {const x1=Math.min(N,cx+CH),y1=Math.min(N,cy+CH);quad(B,[cx,-.3,cy],[x1,-.3,cy],[x1,-.3,y1],[cx,-.3,y1],F[0]);/* underplatta under hela chunken — tätar varenda springa under kartan så himlen aldrig syns igenom */}
  if(B.p.length){const g=upload(B);g.cx=cx+CH/2;g.cy=cy+CH/2;chunks.push(g)}}
 if(isAr){const B=Buf();arRimCrowd(B);if(B.p.length){const g=upload(B);g.cx=15;g.cy=15;chunks.push(g)}}
 /* marken fortsätter utanför öppna kanter (grannzonen ligger där — 2D ritar den i wNbDraw,
    js/10-v11.js). Utan den slutar världen tvärt vid kanten och man ser himlen där grannen
    borde vara. Kanterna hittas i M (wCarveGates öppnar dem); slutna kanter får ingen
    förlängning. En chunk per kant så avståndsutgallringen i draw() fungerar (centrum på kanten). */
 const APRON=32,apTile=(B,x,y)=>{const h=hash(x,y,1),h2=hash(x,y,2),f=F[(h*4)|0],k=.88+.2*h2,col=f.map(v=>v*k);
  tri(B,[x,jC(x,y+1),y+1],[x+1,jC(x+1,y+1),y+1],[x+1,jC(x+1,y),y],col);tri(B,[x,jC(x,y+1),y+1],[x+1,jC(x+1,y),y],[x,jC(x,y),y],col.map(v=>v*1.06))};
 const apRun=row=>{const runs=[];let s=-1;for(let i=0;i<=N;i++){const open=i<N&&row(i)===0;if(open&&s<0)s=i;if(!open&&s>=0){if(i-s>=3)runs.push([s,i-1]);s=-1}}return runs};
 const apEdge=(x0,x1,y0,y1,cx,cy)=>{const B=Buf();for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)apTile(B,x,y);if(B.p.length){const g=upload(B);g.cx=cx;g.cy=cy;chunks.push(g)}};
 for(const [s,e] of apRun(i=>M[i]))apEdge(s,e,-APRON,-1,(s+e)/2,-APRON/2);/* norr */
 for(const [s,e] of apRun(i=>M[(N-1)*N+i]))apEdge(s,e,N,N+APRON-1,(s+e)/2,N+APRON/2);/* söder */
 for(const [s,e] of apRun(i=>M[i*N]))apEdge(-APRON,-1,s,e,-APRON/2,(s+e)/2);/* väster */
 for(const [s,e] of apRun(i=>M[i*N+N-1]))apEdge(N,N+APRON-1,s,e,N+APRON/2,(s+e)/2);/* öster */}
function buildProps(st){const B=Buf(),w=lin([226,226,230]);
 for(const n of st.nodes||[]){if(!n.a)continue;const x=n.x/UNIT,z=n.y/UNIT;
  if(n.o){box(B,x,0,z,.5,.34,.5,lin([96,110,140]));box(B,x+.08,.34,z-.04,.28,.4,.28,lin([150,176,220]))}
  else{cone(B,x,0,z,.4,.7,lin([86,150,70]),5);cone(B,x+.28,0,z+.12,.26,.5,lin([120,190,80]),4);box(B,x-.2,0,z-.2,.14,.2,.14,lin([230,90,110]))}}
 for(const c of st.chests||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.9,.5,.6,lin([130,84,48]));box(B,x,.5,z,.92,.18,.62,lin([226,176,66]))}
 for(const c of st.torches||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.14,1.7,.14,lin([88,62,44]));cone(B,x,1.7,z,.26,.5,lin([255,170,60]),5)}
 for(const c of st.wps||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,1.1,.3,1.1,lin([150,150,160]));cone(B,x,.3,z,.5,1.8,lin([100,190,255]),6)}
 for(const c of st.portals||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x-1.3,0,z,.6,3.4,.6,lin([110,100,130]));box(B,x+1.3,0,z,.6,3.4,.6,lin([110,100,130]));box(B,x,3.2,z,3.2,.5,.6,lin([110,100,130]));box(B,x,.1,z,2,3,.1,lin([170,90,255]))}
 for(const g of st.gates||[]){const z=(g.y0+g.y1+1)/2,len=g.y1-g.y0+1,x=g.x+.5;if(g.closed){gateOpenT.delete(g.x);box(B,x,0,z,.35,3.4,len,lin([70,66,74]));for(let k=0;k<len*3;k++)box(B,x+.22,0,g.y0+.2+k/3,.08,3.4,.08,lin([150,140,120]))}else{let t0=gateOpenT.get(g.x);if(t0===undefined){t0=performance.now();gateOpenT.set(g.x,t0)}const k=Math.min(1,(performance.now()-t0)/900),lift=k*3.4;if(k<1){const h=3.4-lift;box(B,x,lift,z,.35,h,len,lin([70,66,74]));for(let k2=0;k2<len*3;k2++)box(B,x+.22,lift,g.y0+.2+k2/3,.08,h,.08,lin([150,140,120]))}box(B,x,3.0,z,.5,.5,len+.4,lin([120,112,100]));box(B,x,0,g.y0-.15,.5,3.2,.3,lin([120,112,100]));box(B,x,0,g.y1+1.15,.5,3.2,.3,lin([120,112,100]))}}
 for(const c of st.st||[]){const x=c.x/UNIT,z=c.y/UNIT;box(B,x,0,z,.14,2,.14,lin([88,62,44]));box(B,x,1.5,z,1.0,.6,.1,lin([226,214,170]))}
 if(props)gl.deleteVertexArray(props.vao);props=B.p.length?upload(B):null}

/* effektgeometri: platt ruta (ringar), kub (strålar, pelare) och låg-poly-sfär (smällar, skott) */
function rawVao(pos){const vao=gl.createVertexArray();gl.bindVertexArray(vao);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pos),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
 gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.disableVertexAttribArray(3);gl.vertexAttrib3f(1,0,1,0);gl.vertexAttrib2f(2,0,0);gl.vertexAttrib3f(3,1,1,1);gl.bindVertexArray(null);return{vao,n:pos.length/3}}
const FXG={disc:rawVao([-1,0,-1,1,0,-1,1,0,1,-1,0,-1,1,0,1,-1,0,1]),
 box:rawVao((()=>{const v=[],f=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),h=.5;f([-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h]);f([h,-h,-h],[-h,-h,-h],[-h,h,-h],[h,h,-h]);f([-h,h,h],[h,h,h],[h,h,-h],[-h,h,-h]);f([-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h]);f([h,-h,h],[h,-h,-h],[h,h,-h],[h,h,h]);f([-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h]);return v})()),
 sph:rawVao((()=>{const v=[],P=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],T=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],nm=a=>{const l=Math.hypot(...a);return a.map(x=>x/l*.5)};
  for(const [a,b,c] of T){const A=P[a],B=P[b],C=P[c],ab=nm(A.map((x,i)=>x+B[i])),bc=nm(B.map((x,i)=>x+C[i])),ca=nm(C.map((x,i)=>x+A[i])),a_=A.map(x=>x*.5),b_=B.map(x=>x*.5),c_=C.map(x=>x*.5);v.push(...a_,...ab,...ca,...ab,...b_,...bc,...ca,...bc,...c_,...ab,...bc,...ca)}return v})())};
const FX=[],SH=[],PART=[];const GZ3D=[];let WALLS=[];const DJSEEN=new Map(),HJSEEN=new Map();const hexc=h=>{h=String(h||'#ffffff');if(h[0]!=='#'||h.length<7)return[1,1,1];return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const mTRS=(p,sx,sy,sz)=>[sx,0,0,0,0,sy,0,0,0,0,sz,0,p[0],p[1],p[2],1];
function mLine(a,b,th){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1e-3,z=d.map(v=>v/L);let r=[z[2],0,-z[0]];const rl=Math.hypot(...r);r=rl<1e-4?[1,0,0]:r.map(v=>v/rl);const u=[z[1]*r[2]-z[2]*r[1],z[2]*r[0]-z[0]*r[2],z[0]*r[1]-z[1]*r[0]];
 return[r[0]*th,r[1]*th,r[2]*th,0,u[0]*th,u[1]*th,u[2]*th,0,z[0]*L,z[1]*L,z[2]*L,0,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,1]}
const mRotY=(a,p,sx,sy,sz)=>{const c=Math.cos(a),s=Math.sin(a);return[c*sx,0,-s*sx,0,0,sy,0,0,s*sz,0,c*sz,0,p[0],p[1],p[2],1]};
function addFx(e){if(FX.length>80)FX.shift();/* 2D:s boom utan färg är orange eld (js/5-grafik.js), inte vit — och 'frost' är isblå, inte vit (hexc kan bara #rrggbb) */
 const c=e.c==='frost'?'#7fd0ff':(!e.c&&e.k==='boom'?'#ff6a1e':e.c);FX.push(Object.assign({age:0,dur:Math.max(.12,e.dur||.4),col:hexc(c)},e));
 if(e.dr)spark(e.x2/UNIT,.7,(e.y2+20)/UNIT,10,[1,.55,.15])/* Nidhögg-flamma: gnistor där strålen träffar marken */}
function spark(x,y,z,n,col){if(PART.length>120)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=2+Math.random()*3;PART.push({p:[x,y,z],v:[Math.cos(a)*s,2+Math.random()*3,Math.sin(a)*s],t:0,d:.35+Math.random()*.2,col})}}
function drawFx(now,dt){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);
 const bind=g=>{gl.bindVertexArray(g.vao)},col=(c,a)=>gl.uniform4f(U.fxc,c[0],c[1],c[2],a);
 for(let i=FX.length-1;i>=0;i--){const e=FX[i];e.age+=dt;if(e.age>=e.dur){FX.splice(i,1);continue}const u=e.age/e.dur,k=e.k,x=e.x/UNIT,z=e.y/UNIT;
  if(k==='ring'||k==='shock'||k==='circle'||k==='decal'||k==='tile'||k==='arc'){const R=Math.max(.5,(e.r||50)/UNIT)*(k==='decal'?1:.35+.65*Math.min(1,u*2.2));
   gl.uniform1i(U.kind,5);gl.uniformMatrix4fv(U.model,false,mTRS([x,.06,z],R,1,R));gl.uniform4f(U.fxq,x,z,R,k==='arc'?(Math.PI/2-(e.a||0)):0);gl.uniform2f(U.fxh,1-u,k==='arc'?1.0:0);col(e.col,1);bind(FXG.disc);gl.drawArrays(gl.TRIANGLES,0,6)}
  else if(k==='boom'||k==='puff'){const R=Math.max(.3,(e.r||(k==='puff'?30:50))/UNIT)*(k==='puff'?.8:1)*(.3+.7*Math.min(1,u*2.5));gl.uniform1i(U.kind,6);col(e.col,.55*(1-u)*(1-u));gl.uniformMatrix4fv(U.model,false,mTRS([x,k==='puff'?.6+u*1.2:.9,z],R*2,R*2,R*2));bind(FXG.sph);gl.drawArrays(gl.TRIANGLES,0,FXG.sph.n)}
  else if(k==='pillar'){gl.uniform1i(U.kind,6);col(e.col,.6*(1-u));gl.uniformMatrix4fv(U.model,false,mTRS([x,3,z],(e.r||30)/UNIT*(1-u*.4),6,(e.r||30)/UNIT*(1-u*.4)));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}
  else if(k==='beam'){gl.uniform1i(U.kind,6);col(e.col,.8*(1-u));
   /* Nidhögg-flamma (dr:1): strålen börjar i drakens mun (DRAG3D) i stället för 1,2 över marken — annars ser andedräkten ut att komma från golvet när draken flyger */
   let a=[e.x1/UNIT,1.2,(e.y1+20)/UNIT],b=[e.x2/UNIT,1.2,(e.y2+20)/UNIT],th=.14*(1-u*.6);
   if(e.dr&&DRAG3D){const m=DRAG3D;a=[m.x+Math.sin(m.a)*1.6*m.k,m.y+1.9*m.k,m.z+Math.cos(m.a)*1.6*m.k];b=[e.x2/UNIT,.6,(e.y2+20)/UNIT];th=.3*(1-u*.5)}
   gl.uniformMatrix4fv(U.model,false,mLine(a,b,th));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}
  else if(k==='streak'){gl.uniform1i(U.kind,6);col(e.col,.7*(1-u));gl.uniformMatrix4fv(U.model,false,mLine([e.x1/UNIT,1.2,(e.y1+20)/UNIT],[e.x2/UNIT,1.2,(e.y2+20)/UNIT],.07));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}}
 gl.uniform1i(U.kind,6);bind(FXG.sph);
 for(const s of SH){const c=s.col,sx=s.x/UNIT,sz=s.y/UNIT;
  if(s.k==='pil'){col(c,.95);gl.uniformMatrix4fv(U.model,false,mLine([sx,1.1,sz],[sx+s.vx*.035/UNIT,1.1,sz+s.vy*.035/UNIT],.07));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}
  else if(s.k==='glaiv'){col(c,.9);gl.uniformMatrix4fv(U.model,false,mTRS([sx,1.1,sz],.55,.08,.55));bind(FXG.disc);gl.drawArrays(gl.TRIANGLES,0,6)}
  else{bind(FXG.sph);col(c,.95);gl.uniformMatrix4fv(U.model,false,mTRS([sx,1.1,sz],.28,.28,.28));gl.drawArrays(gl.TRIANGLES,0,FXG.sph.n);col(c,.55);gl.uniformMatrix4fv(U.model,false,mLine([sx,1.1,sz],[sx-s.vx*.035/UNIT,1.1,sz-s.vy*.035/UNIT],.05));bind(FXG.box);gl.drawArrays(gl.TRIANGLES,0,36)}}
 bind(FXG.box);
 for(let i=PART.length-1;i>=0;i--){const q=PART[i];q.t+=dt;if(q.t>q.d){PART.splice(i,1);continue}q.v[1]-=14*dt;q.p=[q.p[0]+q.v[0]*dt,Math.max(.05,q.p[1]+q.v[1]*dt),q.p[2]+q.v[2]*dt];col(q.col,1-q.t/q.d);gl.uniformMatrix4fv(U.model,false,mTRS(q.p,.09,.09,.09));gl.drawArrays(gl.TRIANGLES,0,36)}
 gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform1i(U.kind,0);gl.uniformMatrix4fv(U.model,false,ID4);gl.bindVertexArray(null)}

/* modeller: hjälte och spelare delar paladinen; monster har en modell per typ som ritas med egen matris */
let hero,mobM={};
try{say('Laddar …');const L=await Promise.all([open('startby/paladin.glb'),open('startby/mob_skelett.glb'),open('startby/mob_vandod.glb'),open('startby/mob_gast.glb')]);hero=L[0];mobM=[L[1],L[2],L[3]]}
catch(e){console.error(e);say('Kunde inte ladda: '+e.message);return}
/* monster utan egen GLB (typ 3-9) byggs procedurellt av lådor/koner i samma stil som kartan.
   Färgerna är MT-färgerna från js/2-regler.js. Modellerna är ~1-2,5 m höga, fötter vid y=0, framåt = +z. */
const MT_COL={3:[179,18,42],4:[207,227,242],5:[74,42,32],6:[95,138,58],7:[192,138,58],8:[79,160,160],9:[232,224,255],10:[111,110,114],11:[90,58,34],12:[168,120,74],13:[74,54,38],14:[36,36,46],15:[184,170,152],16:[122,90,58],17:[200,168,120],18:[74,68,64],19:[207,227,242],20:[191,232,255],21:[216,236,255],22:[238,244,248],23:[179,18,42],24:[90,42,24],25:[255,154,74],26:[58,20,16],27:[216,200,154],28:[176,122,42],29:[232,200,120],30:[232,192,64],31:[63,138,138],32:[58,122,74],33:[106,208,208],34:[232,154,138],35:[232,224,255],36:[224,240,255],37:[208,216,255],38:[232,238,248],39:[74,32,16],40:[192,58,16],41:[208,32,26],42:[58,26,20],43:[188,216,236],44:[200,224,255],45:[223,239,255],46:[154,200,255]};
/* form per MT-index — speglar MT[t].look i js/11-start.js (vdMob): 0/1/2 = GLB-modellerna (skelett/vandöd/gast),
   3-14 = mobGeo-grenarna nedan. Färgen tas alltid från MT_COL[t] (egen färg per monstertyp, inte per form).
   OBS: om Claude ändrar en look i vdMob måste motsvarande siffra här ändras också. */
const MOBSHAPE={15:0,16:1,17:2,18:10,19:4,20:2,21:0,22:11,23:3,24:5,25:2,26:10,27:1,28:7,29:2,30:0,31:8,32:6,33:2,34:0,35:9,36:2,37:0,38:14,39:5,40:12,41:3,42:14,43:4,44:0,45:14,46:2};
const mobGeo=t=>{const s=MOBSHAPE[t]||t;/* form = look, färg = egen MT-färg */const B=Buf(),C=h=>lin(h),L=MT_COL[t]||[200,200,200],D=L.map(v=>Math.round(v*.62)),E=L.map(v=>Math.min(255,Math.round(v*1.25)));
 const bx=(x,y,z,sx,sy,sz,c)=>box(B,x,y,z,sx,sy,sz,c),cn=(x,y,z,r,h,c)=>cone(B,x,y,z,r,h,c,5);
 if(s===3){bx(-.18,0,0,.2,.45,.2,C(D));bx(.18,0,0,.2,.45,.2,C(D));bx(0,.4,0,.62,1.25,.4,C(L));bx(0,1.5,0,.42,.42,.42,C(L));cn(-.24,1.65,0,.11,.42,C([40,10,10]));cn(.24,1.65,0,.11,.42,C([40,10,10]));bx(-.42,.85,0,.16,.8,.16,C(D));bx(.42,.85,0,.16,.8,.16,C(D));bx(-.55,1.3,-.28,.5,.55,.06,C([90,10,16]));bx(.55,1.3,-.28,.5,.55,.06,C([90,10,16]));bx(0,1.66,.22,.12,.08,.06,C(E))}
 else if(s===4){bx(-.38,0,-.32,.13,.42,.13,C(D));bx(.38,0,-.32,.13,.42,.13,C(D));bx(-.38,0,.32,.13,.42,.13,C(D));bx(.38,0,.32,.13,.42,.13,C(D));bx(0,.38,0,.5,.5,1.15,C(L));bx(0,.62,.62,.34,.34,.42,C(L));bx(0,.68,.86,.16,.12,.2,C(L));cn(-.13,.9,.55,.06,.16,C(D));cn(.13,.9,.55,.06,.16,C(D));bx(0,.55,-.68,.12,.12,.5,C(D))}
 else if(s===5){bx(-.25,0,0,.3,.6,.3,C(D));bx(.25,0,0,.3,.6,.3,C(D));bx(0,.55,0,1.0,1.65,.7,C(L));bx(0,2.0,0,.5,.45,.5,C(L));bx(-.62,1.0,0,.3,1.1,.3,C(D));bx(.62,1.0,0,.3,1.1,.3,C(D));bx(0,1.5,.36,.3,.12,.06,C([255,110,30]));bx(0,.9,.36,.12,.9,.06,C([255,110,30]));bx(0,2.2,.26,.16,.1,.06,C([255,110,30]))}
 else if(s===6){bx(-.3,0,-.4,.14,.26,.14,C(D));bx(.3,0,-.4,.14,.26,.14,C(D));bx(-.3,0,.4,.14,.26,.14,C(D));bx(.3,0,.4,.14,.26,.14,C(D));bx(0,.25,0,.55,.45,1.5,C(L));bx(0,.3,.85,.42,.26,.5,C(L));bx(0,.28,-.85,.16,.18,.8,C(D));cn(0,.68,-.2,.09,.18,C(E));cn(0,.68,.2,.09,.18,C(E))}
 else if(s===7){bx(-.32,0,-.25,.12,.35,.12,C(D));bx(.32,0,-.25,.12,.35,.12,C(D));bx(-.32,0,.25,.12,.35,.12,C(D));bx(.32,0,.25,.12,.35,.12,C(D));bx(0,.35,0,.7,.35,.9,C(L));cn(0,.6,-.5,.14,.7,C(D));bx(0,1.25,-.55,.16,.16,.16,C([60,20,10]));bx(-.48,.3,.45,.3,.14,.14,C(E));bx(.48,.3,.45,.3,.14,.14,C(E))}
 else if(s===8){bx(-.16,0,0,.18,.45,.18,C(D));bx(.16,0,0,.18,.45,.18,C(D));bx(0,.4,0,.55,1.05,.38,C(L));bx(0,1.35,0,.4,.4,.4,C(L));bx(-.38,.85,0,.15,.7,.15,C(D));bx(.38,.85,0,.15,.7,.15,C(D));bx(0,.8,.3,.14,.14,.5,C(D))}
 else if(s===10){bx(-.3,0,-.35,.13,.42,.13,C(D));bx(.3,0,-.35,.13,.42,.13,C(D));bx(-.3,0,.35,.13,.42,.13,C(D));bx(.3,0,.35,.13,.42,.13,C(D));bx(0,.4,0,.5,.5,1.15,C(L));bx(0,.62,.62,.34,.34,.42,C(L));bx(0,.68,.88,.15,.12,.2,C(L));cn(-.13,.92,.55,.06,.18,C(D));cn(.13,.92,.55,.06,.18,C(D));bx(0,.55,-.7,.14,.14,.55,C([90,90,96]));bx(0,.5,-.95,.17,.17,.12,C([168,166,170]))}
 else if(s===11){bx(-.35,0,-.45,.2,.55,.2,C(D));bx(.35,0,-.45,.2,.55,.2,C(D));bx(-.35,0,.45,.2,.55,.2,C(D));bx(.35,0,.45,.2,.55,.2,C(D));bx(0,.5,0,.72,.72,1.25,C(L));bx(0,.88,-.28,.55,.42,.5,C(L));bx(0,.95,.68,.45,.42,.42,C(L));bx(0,.86,.95,.24,.18,.22,C(L));cn(-.2,1.2,.6,.09,.14,C(D));cn(.2,1.2,.6,.09,.14,C(D));bx(0,.62,-.72,.12,.12,.14,C(D))}
 else if(s===12){bx(-.22,0,-.35,.09,.6,.09,C(D));bx(.22,0,-.35,.09,.6,.09,C(D));bx(-.22,0,.35,.09,.6,.09,C(D));bx(.22,0,.35,.09,.6,.09,C(D));bx(0,.55,0,.45,.45,1.0,C(L));bx(0,.85,.45,.18,.5,.18,C(L));bx(0,1.15,.55,.28,.28,.35,C(L));bx(0,1.1,.82,.14,.12,.22,C(L));cn(-.12,1.35,.5,.05,.5,C([216,200,160]));cn(.12,1.35,.5,.05,.5,C([216,200,160]));bx(-.2,1.5,.5,.22,.05,.05,C([216,200,160]));bx(.2,1.5,.5,.22,.05,.05,C([216,200,160]));bx(0,.62,-.55,.12,.14,.08,C([240,232,216]))}
 else if(s===13){bx(-.28,0,-.4,.12,.8,.12,C(D));bx(.28,0,-.4,.12,.8,.12,C(D));bx(-.28,0,.4,.12,.8,.12,C(D));bx(.28,0,.4,.12,.8,.12,C(D));bx(0,.75,0,.62,.65,1.3,C(L));bx(0,1.05,-.3,.5,.38,.5,C(L));bx(0,1.15,.55,.25,.6,.25,C(L));bx(0,1.5,.72,.35,.3,.5,C(L));bx(0,1.42,1.0,.22,.22,.3,C(L));bx(-.28,1.85,.62,.55,.07,.42,C([200,180,136]));bx(.28,1.85,.62,.55,.07,.42,C([200,180,136]));bx(0,1.3,.42,.1,.5,.1,C([58,42,28]))}
 else if(s===14){bx(0,.3,0,.32,.35,.55,C(L));bx(0,.55,.28,.24,.24,.24,C(L));bx(0,.53,.48,.08,.06,.2,C([216,176,64]));bx(-.55,.42,0,.7,.06,.5,C(D));bx(.55,.42,0,.7,.06,.5,C(D));bx(0,.28,-.45,.2,.05,.45,C(D))}
 else{bx(-.12,0,0,.12,.5,.12,C(D));bx(.12,0,0,.12,.5,.12,C(D));bx(0,.5,0,.45,.8,.45,C(L));bx(0,1.2,.25,.3,.3,.3,C(L));bx(0,1.28,.45,.1,.1,.22,C([255,190,60]));bx(-.55,1.0,0,.9,.08,.45,C(E));bx(.55,1.0,0,.9,.08,.45,C(E));bx(0,.55,-.35,.3,.08,.5,C(D))}
 return upload(B)};
for(let t=3;t<47;t++){const s=MOBSHAPE[t]||t;if(s>=3)mobM[t]=mobGeo(t)}/* typ 15-46: nya dungeonerna — form<3 ritas av GLB-modellen (0 skelett, 1 vandöd, 2 gast) via MOBI */
/* Nidhögg: egen drakmodell (vingar, lång hals, svans, horn) i stället för demon-typen t:3.
   Samma skala som mobGeo (~2,7 m hög, fötter vid y=0, framåt = +z); DM:s r:58 ger k≈4, alltså ~11 m. */
const dragonGeo=()=>{const B=Buf(),C=h=>lin(h),L=[179,18,42],D=L.map(v=>Math.round(v*.55)),E=[255,110,30],M=[120,20,30],H=[232,220,200],G=[217,164,65];
 const bx=(x,y,z,sx,sy,sz,c)=>box(B,x,y,z,sx,sy,sz,c),cn=(x,y,z,r,h,c)=>cone(B,x,y,z,r,h,c,5);
 /* ben med klor */
 bx(-.3,0,.5,.22,.7,.22,C(D));bx(.3,0,.5,.22,.7,.22,C(D));bx(-.3,0,-.6,.22,.7,.22,C(D));bx(.3,0,-.6,.22,.7,.22,C(D));
 cn(-.3,.02,.68,.05,.18,C(H));cn(.3,.02,.68,.05,.18,C(H));cn(-.3,.02,-.78,.05,.18,C(H));cn(.3,.02,-.78,.05,.18,C(H));
 /* kropp + bukplåtar + ryggtaggar + svansspets */
 bx(0,.55,0,.8,.8,1.6,C(L));bx(0,.5,.3,.6,.5,1.2,C(E));bx(0,.55,-1,.5,.5,.8,C(D));bx(0,.6,-1.7,.35,.35,.7,C(D));bx(0,.65,-2.2,.22,.22,.5,C(D));
 bx(0,.44,-.15,.5,.06,.14,C(G));bx(0,.44,.2,.5,.06,.14,C(G));
 cn(0,1.3,-.3,.1,.35,C(D));cn(0,1.0,-.9,.1,.3,C(D));cn(0,.9,-1.5,.09,.28,C(D));
 tri(B,[0,.76,-2.45],[.18,.76,-2.75],[0,.76,-3.0],C(D));tri(B,[0,.76,-2.45],[0,.76,-3.0],[-.18,.76,-2.75],C(D));
 /* hals och huvud: horn (två par + noshorn), tänder, ögonbryn */
 bx(0,1.2,.7,.4,.5,.5,C(L));bx(0,1.55,.95,.32,.45,.4,C(L));bx(0,1.85,1.25,.55,.4,.6,C(L));bx(0,1.9,1.6,.3,.22,.35,C(D));
 cn(-.18,2.2,1.05,.09,.5,C(H));cn(.18,2.2,1.05,.09,.5,C(H));cn(-.22,1.95,.95,.07,.45,C(H));cn(.22,1.95,.95,.07,.45,C(H));cn(0,2.2,1.38,.06,.32,C(H));
 bx(-.12,1.84,1.62,.05,.12,.05,C(H));bx(0,1.84,1.68,.05,.12,.05,C(H));bx(.12,1.84,1.62,.05,.12,.05,C(H));
 bx(-.16,2,1.52,.08,.06,.06,C([255,190,60]));bx(.16,2,1.52,.08,.06,.06,C([255,190,60]));
 bx(-.16,2.09,1.5,.1,.05,.08,C(D));bx(.16,2.09,1.5,.1,.05,.08,C(D));
 cn(0,1.35,-.3,.12,.35,C(D));cn(0,1.38,.1,.12,.35,C(D));cn(0,1.35,.5,.12,.35,C(D));
 /* vingar: membran i två paneler + arm + vingspets (speglad lindning så båda vingarna lyses uppifrån) */
 for(const s of [-1,1]){const P=(x,y,z)=>[s*x,y,z],wt=(a,b,c,col)=>{if(s>0)tri(B,a,b,c,col);else tri(B,a,c,b,col)};
  wt(P(.12,1.5,.3),P(1.0,1.62,.05),P(1.95,1.5,-.4),C(M));
  wt(P(.12,1.5,.3),P(1.95,1.5,-.4),P(.55,1.42,-.95),C(M).map(v=>v*.8));
  bx(s*.25,1.35,.1,.3,.25,.3,C(D));bx(s*.55,1.56,.18,.9,.09,.09,C(D));bx(s*1.45,1.56,-.1,.9,.09,.09,C(D));
  cn(s*1.95,1.52,-.4,.06,.25,C(H))}
 return upload(B)};
const DRAGON=dragonGeo();
const DRS=.6;/* Nidhögg 40 % mindre visuellt (Robin 2026-12-09) — bara 3D-skalan; 2D:s r:58 och kollision ändras inte */
let DRAG3D=null;/* drakens läge/mun i 3D (för eldstrålen) — sätts i monsterritningen */
const MOBI=t=>{if(!(t>=0))return mobM[0];const s=MOBSHAPE[t]||t;if(s<3)return mobM[s]||mobM[0];return mobM[t]||mobM[0]};
/* GLB-monster (skelett/vandöd/gast) får sin dungeonfärg via U.mul: (variant/bas)^2,2 i linjärt rum.
   GLB-texturerna bär basfärgerna (skelett #e8e1cf, vandöd #6f8f4a, gast #9aa6d6 — MT i js/2-regler.js);
   i 2D färgas samma typer via m.tint (js/11-start.js drawMob). Sätter även mul=1 för bastyperna,
   så en GLB-mobb aldrig ärver föregående procedurella boss-mobbs BOSSMUL. */
const GLBBASE={0:[232,225,207],1:[111,143,74],2:[154,166,214]};
const GLBTINT={};for(const t in MOBSHAPE){const s=MOBSHAPE[t];if(s<3&&MT_COL[t]){const b=GLBBASE[s];GLBTINT[t]=MT_COL[t].map((v,i)=>Math.pow(v/b[i],2.2))}}
const BOSSMUL={10:[.72,.72,.8],11:[1.15,1.05,.95],12:[1.7,1.75,1.9],13:[1.12,1.02,.9],14:[1.35,1.1,1.7]};/* bossfärger i Urskogens hjärta: Gråfäll mörkare, Silverhorn vit/glödande, Svartvinge lila */
const R0=makeRig(hero),HS=window.__HS={pos:[0,0],facing:0,walk:0,stride:0,attack:-1,time:0,sw:null,init:false,roll:-1,skid:0,alt:0,gather:null,chan:null};
const PEERS=new Map(),LB=new Map();let ST=null,ZOOM=1,pend=new Set();
const CHC={mine:'#c9f2a0',herb:'#c9f2a0',fish:'#5ab0ff',tp:'#5ab0ff',fort:'#ff7a5a',mtp:'#5ab0ff'};/* laddningsbarens färg per handling (samma som 2D-bågen, js/5-grafik.js) */
const lbl=$('#lbls');
const label=(id,cls)=>{let e=LB.get(id);if(!e){e={d:document.createElement('div'),vis:false};e.d.className='lb '+cls;lbl.append(e.d);LB.set(id,e)}return e};
const pops=[];

addEventListener('message',async e=>{const m=e.data;if(!m||e.source!==parent)return;
 if(m.t==='map'){TH=THEMES[m.th||m.z]||TH;MAP={z:m.z,N:m.N};buildMap(m.N,m.M);say('')}
 else if(m.t==='st'){ST=m;ST.at=performance.now();SH.length=0;for(const q of m.shots||[])SH.push(Object.assign({col:hexc(q.c)},q));if(!HS.init&&m.hero){HS.pos=[m.hero.x/UNIT,m.hero.y/UNIT];HS.init=true}}
 else if(m.t==='props'){buildProps(m);WALLS=m.walls||[]}
 else if(m.t==='gz'){GZ3D.length=0;for(const z of m.l||[])GZ3D.push(Object.assign({age:0},z))}
 else if(m.t==='ban'){const b=$('#ban');b.replaceChildren(...(m.l||[]).map(([t,c,f])=>{const d=document.createElement('div');d.textContent=t;d.style.color=c;d.style.fontSize=f+'px';return d}))}
 else if(m.t==='swing'){if(HS.attack<0)HS.attack=0}
 else if(m.t==='fx')for(const e of m.l)addFx(e)
 else if(m.t==='smoke'){const s=document.getElementById('smoke');if(s)s.style.opacity=Math.max(0,Math.min(1,m.v||0))}
 else if(m.t==='pop')pops.push({x:m.x/UNIT,z:m.y/UNIT,y:2.2,t:0,txt:m.txt,c:m.c||'#fff'})});
parent.postMessage({t:'ready'},location.origin);

async function addPeer(p){if(pend.has(p.id))return;pend.add(p.id);try{const o=await open('startby/paladin.glb');PEERS.set(p.id,{rig:makeRig(o),state:{pos:[p.x/UNIT,p.y/UNIT],facing:0,walk:0,stride:0,attack:-1,time:0,roll:-1,skid:0,alt:0},sw:p.sw,tx:p.x/UNIT,tz:p.y/UNIT})}catch(e){console.warn(e)}pend.delete(p.id)}
const MV=new Map();
/* svingens längd per vapenklass (2D: 0,27 s för alla, js/3-strid.js P.swing=.25) — riggens atkDur, fallback .45 om gammal rigg cachats */
const atkDur=c=>(typeof MVRIG!=='undefined'&&MVRIG.atkDur?MVRIG.atkDur(c):.45);
function stepAll(dt){if(!ST)return;const h=ST.hero;
 if(h){const tx=h.x/UNIT,tz=h.y/UNIT,dx=tx-HS.pos[0],dz=tz-HS.pos[1],d=Math.hypot(dx,dz);HS.pos=Math.hypot(dx,dz)>6?[tx,tz]:[HS.pos[0]+dx*Math.min(1,dt*28),HS.pos[1]+dz*Math.min(1,dt*28)];
  HS.facing+=Math.atan2(Math.sin(Math.PI/2-h.f-HS.facing),Math.cos(Math.PI/2-h.f-HS.facing))*Math.min(1,dt*16);
  HS.walk+=((d/Math.max(dt,.001)>1.2?1:0)-HS.walk)*Math.min(1,dt*10);HS.stride+=d*3.4;HS.time+=dt;
  if(HS.sw!==null&&h.sw!==HS.sw&&HS.attack<0)HS.attack=0;HS.sw=h.sw;if(HS.attack>=0){HS.attack+=dt/atkDur(R0.cls);if(HS.attack>=1){HS.attack=-1;HS.alt=HS.alt?0:1}}}
 if(h){const key=MVRIG.lookKey(h.lk);if(key!==R0.lkKey)MVRIG.look(R0,h.lk||null);if(HS.hp!==undefined&&h.hp<HS.hp-.5){HS.hurt=1;$('#hurt').style.opacity=.55}HS.hp=h.hp}
 HS.lh=(HS.lh||0)+(((h&&(h.lh||0))/UNIT||0)-(HS.lh||0))*Math.min(1,dt*20);if(h&&h.cast)HS.castT=.45;HS.castT=Math.max(0,(HS.castT||0)-dt);HS.cast=HS.castT>0?1-HS.castT/.45:-1;
 /* rullning/skid från 2D (lk.rl/lk.sk i lkFull, js/2-regler.js:256, skickas via t:'st' i js/15-zon3d.js):
    bara pose i 3D – 2D styr fart, kollision och immunitet. lk.sk är bara 1/odefinierat, så den mjukas in/ut. */
 HS.roll=(h&&h.lk&&typeof h.lk.rl==='number')?Math.min(1,h.lk.rl):-1;
 HS.skid+=(((h&&h.lk&&h.lk.sk)?1:0)-(HS.skid||0))*Math.min(1,dt*14);
 HS.gather=(h&&h.lk&&h.lk.gx)||null;HS.chan=(h&&h.ch)||null; /* samlingspose (riggen, lk.gx) + laddningsbar (hero.ch) */
 if(HS.roll>=0&&Math.random()<.5)spark(HS.pos[0],.12,HS.pos[1],1,[.72,.66,.55]); /* damm under volten, som i 2D (js/7-v6.js v6Update) */
 HS.spell=h&&!h.dead&&!h.lk?.mo?SpellMotion.sample(HS,h.lk?.sm,HS.time):null;
 HS.hurt=Math.max(0,(HS.hurt||0)-dt*3);$('#hurt').style.opacity=Math.max(0,$('#hurt').style.opacity-dt*2.5);animate(R0,HS);
 const ids=new Set();for(const q of ST.peers||[]){ids.add(q.id);const p=PEERS.get(q.id);if(!p){if(PEERS.size+pend.size<8)addPeer({id:q.id,x:q.x,y:q.y,sw:q.sw});continue}
  p.tx=q.x/UNIT;p.tz=q.y/UNIT;p.n=q.n;p.f=q.f;p.lk=q.lk;{const key=MVRIG.lookKey(q.lk);if(key!==p.rig.lkKey)MVRIG.look(p.rig,q.lk||null)}if(q.hp!==undefined){if(p.hpr!==undefined&&q.hp<p.hpr-.001){p.hit=.28;spark(p.tx,1.1,p.tz,7,[1,.85,.5])}p.hpr=q.hp}if(q.sw!==p.sw){p.sw=q.sw;if(p.state.attack<0)p.state.attack=0}
  /* botar (Arenakämpen, m.lk.rl i js/11-start.js abRoll/arBotAI) och medspelare rullar/glider likadant */
  p.state.roll=(q.lk&&typeof q.lk.rl==='number')?Math.min(1,q.lk.rl):-1;
  p.state.skid+=(((q.lk&&q.lk.sk)?1:0)-(p.state.skid||0))*Math.min(1,dt*14);p.castT=q.cast?.45:Math.max(0,(p.castT||0)-dt);p.state.cast=p.castT>0?1-p.castT/.45:-1;p.state.gather=(q.lk&&q.lk.gx)||null;}
 for(const [id,p] of PEERS){if(!ids.has(id)){PEERS.delete(id);const l=LB.get('p'+id);if(l){l.d.remove();LB.delete('p'+id)}continue}
  const st=p.state,dx=(p.tx-st.pos[0])*Math.min(1,dt*24),dz=(p.tz-st.pos[1])*Math.min(1,dt*24),d=Math.hypot(dx,dz);st.pos=[st.pos[0]+dx,st.pos[1]+dz];st.time+=dt;
  st.spell=!p.lk?.mo?SpellMotion.sample(st,p.lk?.sm,st.time):null;
  if(d>1e-3){const w=Math.atan2(dx,dz);st.facing+=Math.atan2(Math.sin(w-st.facing),Math.cos(w-st.facing))*Math.min(1,dt*12)}
  st.walk+=((d/Math.max(dt,.001)>1.2?1:0)-st.walk)*Math.min(1,dt*10);st.stride+=d*3.4;if(st.attack>=0){st.attack+=dt/atkDur(p.rig.cls);if(st.attack>=1){st.attack=-1;st.alt=st.alt?0:1}}animate(p.rig,st)}
 for(const q of pops){q.t+=dt;q.y+=dt*1.1}for(let i=pops.length-1;i>=0;i--)if(pops[i].t>1.2){const l=LB.get('o'+i);pops.splice(i,1)}}

/* Besvärjelser som 2D ritar direkt på canvasen (inte via fx) eller som bara finns i lk:
   Gudomlig sköld (ds), absorb-skjöld (abs), smyg (st), vingar (wg), paladin-poser (pa),
   Konsekrering (kz), Domens slag (dj), Rättvisans hammare (hj), Hån (tau), markzoner (gz),
   magiska murar (walls) och tämjt djur/demon (cp). Bara visualisering; 2D bestämmer. */
function drawSpells(now,dt){
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);
 const GOLD=[1,.85,.45];
 const col=(c,a)=>gl.uniform4f(U.fxc,c[0],c[1],c[2],a);
 const disc=(x,z,R,c,a)=>{gl.uniform1i(U.kind,5);gl.uniformMatrix4fv(U.model,false,mTRS([x,.07,z],R,1,R));gl.uniform4f(U.fxq,x,z,R,0);gl.uniform2f(U.fxh,a,0);col(c,1);gl.bindVertexArray(FXG.disc.vao);gl.drawArrays(gl.TRIANGLES,0,6)};
 const ball=(x,y,z,R,c,a)=>{gl.uniform1i(U.kind,6);col(c,a);gl.uniformMatrix4fv(U.model,false,mTRS([x,y,z],R,R,R));gl.bindVertexArray(FXG.sph.vao);gl.drawArrays(gl.TRIANGLES,0,FXG.sph.n)};
 /* stavspetsens glöd vid normal attack (2D: glöd vid övre handen + skott från spetsen, js/10-v11.js:2209): färgen tas från senaste skottet, annars magikerns #9fb8ff */
 const tipCol=()=>{for(let i=SH.length-1;i>=0;i--){const s=SH[i];if(s.k!=='pil'&&s.k!=='glaiv')return s.col}return[.62,.72,1]};
 const tipGlow=(rig,atk,col)=>{if(rig.cls!=='staff'||atk<0||atk>=.6||!rig.tip)return;const g=atk<.35?.5+.5*(atk/.35):Math.max(.3,1-(atk-.35)/.25);ball(rig.tip[0],rig.tip[1],rig.tip[2],.5,col||tipCol(),.8*g)};
 const pillar=(x,z,R,h,c,a)=>{gl.uniform1i(U.kind,6);col(c,a);gl.uniformMatrix4fv(U.model,false,mTRS([x,h/2,z],R,h,R));gl.bindVertexArray(FXG.box.vao);gl.drawArrays(gl.TRIANGLES,0,36)};
 const spellFx=state=>{
  if(!state.spell)return;
  const {motion,progress:p,weight:w}=state.spell, [x,z]=state.pos, c=motion.rgb;
  if(motion.shape==='halo')ball(x,1.05,z,1.1+p*.5,c,w*.39);
  if(motion.shape==='crown')pillar(x,z,.22+w*.36,2.5+p*3,c,w*.52);
  if(motion.shape!=='ray'&&motion.shape!=='streak')disc(x,z,.5+p*1.7,c,w*.5);
  for(let i=0;i<6;i++){
   const line=motion.shape==='ray'||motion.shape==='streak';
   const a=state.facing+(line?(motion.shape==='streak'?Math.PI:0):i/6*Math.PI*2+p*2);
   const r=line?.55+i*.23+p*.65:.6+p*(motion.shape==='arc'?1.6:1);
   const y=line?1.12+(i%3)*.11:motion.shape==='cross'?.45+p*1.9:1+p*.55;
   const bx=x+Math.sin(a)*r,bz=z+Math.cos(a)*r;
   ball(bx,y,bz,.12+w*.12,c,w*.82);
   if(motion.shape==='cross'){
    ball(bx,y+.2,bz,.09,c,w*.75);
    ball(bx+.15,y,bz,.09,c,w*.75);
    ball(bx-.15,y,bz,.09,c,w*.75);
   }
  }
 };
 const one=(lk,pos,facing)=>{
  if(!lk)return;
  if(lk.ds)ball(pos[0],1.1,pos[1],1.15,GOLD,.26+.08*Math.sin(now*.006));
  if(lk.st)ball(pos[0],1.0,pos[1],1.05,[.12,.1,.18],.18);
  if(lk.wg)for(const s of [-1,1]){gl.uniform1i(U.kind,6);col([.45,.1,.15],.85);gl.uniformMatrix4fv(U.model,false,mRotY(facing+s*.55,[pos[0]+Math.cos(facing+s*1.2)*.5,1.7,pos[1]+Math.sin(facing+s*1.2)*.5],.07,1.0,.45));gl.bindVertexArray(FXG.box.vao);gl.drawArrays(gl.TRIANGLES,0,36)}
  if(lk.pa==='kon'){disc(pos[0],pos[1],1.7,GOLD,.4);if(PART.length<120&&Math.random()<.5)spark(pos[0],1.4,pos[1],1,GOLD)}
  if(lk.pa==='hl'){pillar(pos[0],pos[1],.55,7,GOLD,.5);disc(pos[0],pos[1],1.2,GOLD,.3)}
  if(lk.pa==='gs')disc(pos[0],pos[1],1.35,GOLD,.4);
  if(lk.tau){disc(pos[0],pos[1],1.9,[1,.35,.2],.3);pillar(pos[0],pos[1],.16,6,[1,.35,.2],.3)}
  if(Array.isArray(lk.kz)&&lk.kz.length===4){const k=lk.kz;disc(k[0]/UNIT,k[1]/UNIT,Math.max(.5,k[2]/UNIT),GOLD,.35*Math.min(1,k[3]/2+.2))}
  if(Array.isArray(lk.hj)&&lk.hj.length===3){const key=lk.hj.join(','),t0=HJSEEN.get(key)||(HJSEEN.set(key,now),now),p=(now-t0)/450;
   if(p<.75){const y=3.2-1.9*(p/.75);gl.uniform1i(U.kind,6);col(GOLD,.95);gl.uniformMatrix4fv(U.model,false,mTRS([lk.hj[0]/UNIT,y,lk.hj[1]/UNIT],.3,.65,.16));gl.bindVertexArray(FXG.box.vao);gl.drawArrays(gl.TRIANGLES,0,36);disc(lk.hj[0]/UNIT,lk.hj[1]/UNIT,Math.max(.4,(lk.hj[2]||14)/UNIT),GOLD,.3)}
   else if(p<1.4)disc(lk.hj[0]/UNIT,lk.hj[1]/UNIT,.5+(p-.75)*1.8,GOLD,.5*(1.4-p)/.65);
   else HJSEEN.delete(key)}
  if(Array.isArray(lk.dj)&&lk.dj.length===4){const key=lk.dj.join(','),t0=DJSEEN.get(key)||(DJSEEN.set(key,now),now),p=(now-t0)/450,j=lk.dj;
   if(p<1){for(let i=0;i<3;i++){const pp=Math.max(0,p-i*.08),x=(j[0]+(j[2]-j[0])*pp)/UNIT,z=(j[1]+(j[3]-j[1])*pp)/UNIT;ball(x,1.2+Math.sin(pp*Math.PI)*.7,z,.3-i*.07,GOLD,.9-i*.25)}}
   else if(p<1.6)disc(j[2]/UNIT,j[3]/UNIT,.5+(p-1)*2.2,GOLD,.5*(1.6-p)/.6);
   else DJSEEN.delete(key)}
 };
 const h=ST&&ST.hero;
 if(h){one(h.lk||{},HS.pos,HS.facing);spellFx(HS);tipGlow(R0,HS.attack);if(h.abs)ball(HS.pos[0],1.05,HS.pos[1],1.0,[1,.93,.62],.2);
  if(h.cp){const c=h.cp.k==='imp'?[.75,.22,.16]:h.cp.k==='beast'?[.55,.42,.25]:[.6,.6,.65];ball(h.cp.x/UNIT,.5,h.cp.y/UNIT,.35,c,.9)}}
 for(const p of PEERS.values()){one(p.lk||{},p.state.pos,p.state.facing);spellFx(p.state);tipGlow(p.rig,p.state.attack,[.62,.72,1])}
 for(let i=GZ3D.length-1;i>=0;i--){const z=GZ3D[i];z.age+=dt;if(z.age>z.dur){GZ3D.splice(i,1);continue}
  /* Kon (eldandning, Krossande slag, boss-kon) som sektor + pentagram (stjärnlinjer) + linje
     (rusning/hornstöt) som platt remsa — cirkelskiva vore fel form. Konens halvvinkel (sp)
     kommer från avsändaren (boss .75, Krossande slag .8, Nidhögg .5); utan sp gäller .5. */
  if(z.k==='cone'){const R=Math.max(.5,z.r/UNIT);gl.uniform1i(U.kind,5);gl.uniformMatrix4fv(U.model,false,mTRS([z.x/UNIT,.07,z.y/UNIT],R,1,R));gl.uniform4f(U.fxq,z.x/UNIT,z.y/UNIT,R,Math.PI/2-(z.a||0));gl.uniform2f(U.fxh,.3+.12*Math.sin(now*.012),z.sp||.5);col(hexc(z.c),1);gl.bindVertexArray(FXG.disc.vao);gl.drawArrays(gl.TRIANGLES,0,6)}
  else if(z.k==='star'){const pts=[];for(let j=0;j<5;j++){const an=(z.a||0)+j*Math.PI*2/5-Math.PI/2;pts.push([z.x/UNIT+Math.cos(an)*z.r/UNIT,z.y/UNIT+Math.sin(an)*z.r/UNIT])}const ord=[0,2,4,1,3,0];gl.uniform1i(U.kind,6);col(hexc(z.c),.55+.2*Math.sin(now*.012));for(let j=0;j<5;j++){gl.uniformMatrix4fv(U.model,false,mLine([pts[ord[j]][0],.08,pts[ord[j]][1]],[pts[ord[j+1]][0],.08,pts[ord[j+1]][1]],.12));gl.bindVertexArray(FXG.box.vao);gl.drawArrays(gl.TRIANGLES,0,36)}}
  else if(z.k==='line'){const mx=(z.x+Math.cos(z.a||0)*(z.len||0)/2)/UNIT,mz=(z.y+Math.sin(z.a||0)*(z.len||0)/2)/UNIT;gl.uniform1i(U.kind,6);col(hexc(z.c),.35+.15*Math.sin(now*.012));gl.uniformMatrix4fv(U.model,false,mRotY(-(z.a||0),[mx,.08,mz],Math.max(.25,(z.len||0)/2/UNIT),1,Math.max(.1,(z.w||0)/UNIT)));gl.bindVertexArray(FXG.disc.vao);gl.drawArrays(gl.TRIANGLES,0,6)}
  else disc(z.x/UNIT,z.y/UNIT,Math.max(.5,z.r/UNIT),hexc(z.c),z.heal?.3:.38);
  if(!z.k&&PART.length<120&&Math.random()<.4){const a=Math.random()*6.28,r=Math.random()*z.r/UNIT;spark(z.x/UNIT+Math.cos(a)*r,.6,z.y/UNIT+Math.sin(a)*r,1,hexc(z.c))}}
 for(const w of WALLS){const c=w.k==='thorn'?[.55,.85,.35]:w.k==='holy'?[1,.85,.3]:[.7,.5,1];gl.uniform1i(U.kind,6);col(c,.3);gl.uniformMatrix4fv(U.model,false,mTRS([w.x/UNIT,.8,w.y/UNIT],.85,1.6,.85));gl.bindVertexArray(FXG.box.vao);gl.drawArrays(gl.TRIANGLES,0,36)}
 gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform1i(U.kind,0);gl.uniformMatrix4fv(U.model,false,ID4);gl.bindVertexArray(null)}

const shadowVao=gl.createVertexArray(),shadowBuf=gl.createBuffer();gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferData(gl.ARRAY_BUFFER,72,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
const TAN=Math.tan(.35),SUN=(()=>{const v=[-.45,.6,.5],l=Math.hypot(...v);return v.map(x=>x/l)})();
let pitch=.82,wide=false;$('#cam').addEventListener('click',()=>{wide=!wide;$('#cam').textContent=wide?'Uppifrån':'Panorama'});
const mobMat=(x,y,z,a,k)=>{const c=Math.cos(a)*k,s=Math.sin(a)*k;return[c,0,-s,0,0,k,0,0,s,0,c,0,x,y,z,1]};
function draw(now){
 const ddt=Math.min(.05,Math.max(0,(now-(draw.t||now))/1000));draw.t=now;
 const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 gl.viewport(0,0,w,h);gl.clearColor(.05,.03,.05,1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 pitch+=((wide?.22:.82)-pitch)*.09;
 const asp=w/h;let dist=(17+(.82-pitch)*12)*ZOOM*Math.max(1,.8/asp);
 /* Kolosseum: håll kameran innanför muren (radie <=16 från (15,15)) — annars hamnar ögat
    utanför muren och man ser ner i voiden där det inte finns någon mark. Ögat ligger rakt
    söder om hjälten, så största dist med radie<=16 löses ur (dz+c*dist)^2=256-dx^2. */
 if(MAP&&String(MAP.z||'').startsWith('ar1')){const dx=HS.pos[0]-15,dz=HS.pos[1]-15,rr=256-dx*dx;
  if(rr>0){const dMax=(Math.sqrt(rr)-dz)/Math.cos(pitch);if(dist>dMax)dist=Math.max(6,dMax)}}
 const t=[HS.pos[0],.8+(.82-pitch)*5,HS.pos[1]],c=Math.cos(pitch),s=Math.sin(pitch),eye=[t[0],t[1]+s*dist,t[2]+c*dist];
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
 if(ST&&ST.hero&&!ST.hero.dead){gl.uniform3f(U.tint,(HS.hurt||0)*.6,0,0);RP(R0);gl.uniform3f(U.tint,0,0,0)}
 for(const p of PEERS.values()){p.hit=Math.max(0,(p.hit||0)-ddt);gl.uniform3f(U.tint,p.hit>0?.65:0,p.hit>0?.5:0,p.hit>0?.4:0);RP(p.rig);gl.uniform3f(U.tint,0,0,0);blobs.push(p.state.pos)}
 /* monster: en matris per instans */
 const tm=now/1000,lab=[];
 for(const m of (ST&&ST.mobs)||[]){if(m.d)continue;const x=m.x/UNIT,z=m.y/UNIT;let e=MV.get(m.i);if(!e){e={x,z,f:0,mv:0};MV.set(m.i,e)}
  const dx=x-e.x,dz=z-e.z,dd=Math.hypot(dx,dz);if(e.hp!==undefined&&m.hp<e.hp){e.hit=.28;spark(x,1.1,z,7,[1,.85,.5])}e.hp=m.hp;e.hit=Math.max(0,(e.hit||0)-ddt);const rc=e.hit>0?Math.sin(e.hit/.28*Math.PI)*.22:0;const awx=x-HS.pos[0],awz=z-HS.pos[1],awl=Math.hypot(awx,awz)||1;e.mv+=((dd>.002?1:0)-e.mv)*.2;
  let tf=dd>.004?Math.atan2(dx,dz):e.f;if(m.h>0||m.a){const hx=HS.pos[0]-x,hz=HS.pos[1]-z;tf=Math.atan2(hx,hz)}if((m.dr||m.fb)&&typeof m.f==='number')tf=Math.PI/2-m.f;
  e.f+=Math.atan2(Math.sin(tf-e.f),Math.cos(tf-e.f))*.25;e.x=x;e.z=z;e.seen=now;
  const mk=MOBSHAPE[m.t]||m.t,/* form (look) — gast hovrar, korp/fågel hovrar, flygande bossar (flyT/alt) lyfter */
  obj=m.dr?DRAGON:MOBI(m.t),k=(m.r/13)*(m.e?1.3:1)*.9*(m.dr?DRS:1),bob=mk===2?.25+Math.sin(tm*2.2+m.i)*.12:Math.abs(Math.sin(tm*9+m.i))*.1*e.mv,alt=m.dr?(m.alt||0)*3.2+(m.alt>0?Math.sin(tm*1.5+m.i)*.15:0):(mk===14?.65+Math.sin(tm*2+m.i)*.12:0)+(m.alt?1.3:0);/* korpen hovrar; Svartvinge och flygande bossar lyfter extra vid halva livet (flyT, js/11-start.js) */
  if(m.dr)DRAG3D={x,z,a:e.f,y:bob+alt,k};
  const pose=EnemyMotion.pose(m.motion), power=pose?.power||0;
  const reach=power*(pose?.lean||0)*k, rise=power*(pose?.lift||0)*k;
  const facing=e.f, px=x+awx/awl*rc+Math.sin(facing)*reach, pz=z+awz/awl*rc+Math.cos(facing)*reach;
  gl.uniformMatrix4fv(U.model,false,mobMat(px,bob+alt+rise,pz,facing,k*(1+rc*.25+power*(pose?.spread||0))));
  if(pose&&power>.35&&!(e.motionPower>.35))spark(x,.75*k,z,5,pose.rgb);
  e.motionPower=power;
  gl.uniform3f(U.tint,e.hit>0?.65:(m.h>0?.35:0),e.hit>0?.5:0,e.hit>0?.4:(m.e?.12:0));
 if(obj.vao){gl.uniform1i(U.kind,0);gl.bindTexture(gl.TEXTURE_2D,white);const bm=m.b?BOSSMUL[m.t]:0;gl.uniform3f(U.mul,bm?bm[0]:1,bm?bm[1]:1,bm?bm[2]:1);gl.uniform3f(U.emissive,0,0,0);gl.bindVertexArray(obj.vao);gl.drawArrays(gl.TRIANGLES,0,obj.n)}
 else{const tc=GLBTINT[m.t];gl.uniform3f(U.mul,tc?tc[0]:1,tc?tc[1]:1,tc?tc[2]:1);paint(obj)}
 blobs.push([x,z,k]);
  lab.push([m,x,z])/* HP-bar över alla monster, inte bara skadade/eliter — namn bara vid skada/elit/boss, se etikettloopen nedan */}
 gl.uniformMatrix4fv(U.model,false,ID4);gl.uniform3f(U.tint,0,0,0);
 for(const [k,e] of MV)if(now-e.seen>5000)MV.delete(k);
 drawFx(now,ddt);drawSpells(now,ddt);
 /* skuggor */
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1i(U.kind,2);gl.bindVertexArray(shadowVao);gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);
 for(const b of blobs){const x=b[0],z=b[1],r=.8*(b[2]||1),y=.03;gl.uniform3fv(U.center,[x,0,z]);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array([x-r,y,z-r,x-r,y,z+r,x+r,y,z+r,x-r,y,z-r,x+r,y,z+r,x+r,y,z-r]));gl.drawArrays(gl.TRIANGLES,0,6)}
 gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform1i(U.kind,0);gl.uniform3fv(U.center,t);gl.bindVertexArray(null);
 /* DOM-etiketter */
 const W=cv.clientWidth,H=cv.clientHeight,used=new Set(),put=(id,cls,x,y,z,txt,hp,col)=>{const X=[x,y,z],cw=VP[3]*X[0]+VP[7]*X[1]+VP[11]*X[2]+VP[15];const e=label(id,cls);used.add(id);if(cw<=0){e.d.style.display='none';return}
  e.d.style.display='block';if(e.t!==txt){e.t=txt;e.d.textContent=txt}if(hp!==undefined){e.d.style.setProperty('--hp',(hp*100).toFixed(0)+'%')}if(col!==undefined)e.d.style.setProperty('--cc',col);
  e.d.style.transform=`translate(${((VP[0]*X[0]+VP[4]*X[1]+VP[8]*X[2]+VP[12])/cw+1)/2*W|0}px,${(1-(VP[1]*X[0]+VP[5]*X[1]+VP[9]*X[2]+VP[13])/cw)/2*H|0}px) translate(-50%,-100%)`};
 /* skadade/eliter/bossar först (namn + bar), sedan övriga (bara bar) — max 24 etiketter */
 lab.sort((a,b)=>((b[0].hp<b[0].mhp||b[0].e||b[0].b)?1:0)-((a[0].hp<a[0].mhp||a[0].e||a[0].b)?1:0));
 for(const [id,p] of PEERS)put('p'+id,p.hpr!==undefined?'mb':'pl',p.state.pos[0],2.5,p.state.pos[1],p.n||'',p.hpr);
 for(const [m,x,z] of lab.slice(0,24))put('m'+m.i,'mb'+(m.e?' el':''),x,(m.dr?2.7*(m.r/13)*.9*DRS+.4:2.4*(m.r/13)*(m.e?1.3:1)*.9+.2)+(m.dr?(m.alt||0)*3.2:0)+(m.alt&&!m.dr?1.3:0),z,(m.hp<m.mhp||m.e||m.b)?(m.n||'')+' '+(m.l||''):'',Math.max(0,m.hp/m.mhp));
 if(HS.chan)put('ch','cb',HS.pos[0],2.95,HS.pos[1],HS.chan.l||'',Math.max(0,Math.min(1,HS.chan.p||0)),CHC[HS.chan.k]||'#c9f2a0');
 pops.forEach((q,i)=>put('o'+i,'po',q.x,q.y,q.z===undefined?q.z:q.z,q.txt));
 pops.forEach((q,i)=>{const e=LB.get('o'+i);if(e){e.d.style.color=q.c;e.d.style.opacity=Math.max(0,1-q.t/1.2)}});
 for(const [id,e] of LB)if(!used.has(id)){e.d.remove();LB.delete(id)}}
let last=performance.now();
function frame(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;stepAll(dt);draw(now);requestAnimationFrame(frame)}
document.body.classList.add('ready');say('');requestAnimationFrame(frame);
})();

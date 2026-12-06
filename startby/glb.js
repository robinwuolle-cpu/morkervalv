/* Mörkervalv Studio · GLB-läsare, matematik och pose. Inget DOM här, så filen kan testas i Node. */
(function(root){
'use strict';
const COMP={5120:[Int8Array,1,127],5121:[Uint8Array,1,255],5122:[Int16Array,2,32767],5123:[Uint16Array,2,65535],5125:[Uint32Array,4,4294967295],5126:[Float32Array,4,1]};
const SIZE={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};
const BLOCKED=['KHR_draco_mesh_compression','EXT_meshopt_compression','KHR_meshopt_compression','KHR_texture_basisu'];
const fail=m=>{throw new Error(m)};

/* ---------- matriser (kolumnvis, som glTF) ---------- */
const ident=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
function mul(a,b){const r=new Array(16);for(let c=0;c<4;c++)for(let w=0;w<4;w++)r[c*4+w]=a[w]*b[c*4]+a[4+w]*b[c*4+1]+a[8+w]*b[c*4+2]+a[12+w]*b[c*4+3];return r}
function trs(t,q,s){const [x,y,z,w]=q;return[
 (1-2*(y*y+z*z))*s[0],2*(x*y+z*w)*s[0],2*(x*z-y*w)*s[0],0,
 2*(x*y-z*w)*s[1],(1-2*(x*x+z*z))*s[1],2*(y*z+x*w)*s[1],0,
 2*(x*z+y*w)*s[2],2*(y*z-x*w)*s[2],(1-2*(x*x+y*y))*s[2],0,
 t[0],t[1],t[2],1]}
/* normalmatris: kofaktorerna av övre 3x3 (rätt även vid ojämn skala och spegling) */
function normalMat(m){const a=m[0],b=m[1],c=m[2],d=m[4],e=m[5],f=m[6],g=m[8],h=m[9],i=m[10];
 const r=[e*i-f*h,f*g-d*i,d*h-e*g,c*h-b*i,a*i-c*g,b*g-a*h,b*f-c*e,c*d-a*f,a*e-b*d];
 if(a*r[0]+b*r[1]+c*r[2]<0)for(let k=0;k<9;k++)r[k]=-r[k];return r}
function slerp(a,b,t){let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}
 let k0=1-t,k1=t;if(d<.9995){const th=Math.acos(d),n=Math.sin(th);k0=Math.sin((1-t)*th)/n;k1=Math.sin(t*th)/n}
 return norm4([0,1,2,3].map(i=>a[i]*k0+b[i]*s*k1))}
function norm4(q){const l=Math.hypot(...q)||1;return q.map(v=>v/l)}

/* ---------- filen ---------- */
function split(buf){
 const dv=new DataView(buf);
 if(buf.byteLength>=12&&dv.getUint32(0,true)===0x46546C67){
  if(dv.getUint32(4,true)!==2)fail('Bara glTF 2.0 stöds.');
  if(dv.getUint32(8,true)>buf.byteLength)fail('Filen är avhuggen.');
  let o=12,json=null,bin=null;
  while(o+8<=buf.byteLength){const len=dv.getUint32(o,true),type=dv.getUint32(o+4,true);if(o+8+len>buf.byteLength)fail('Filen är avhuggen.');
   const part=buf.slice(o+8,o+8+len);if(type===0x4E4F534A)json=JSON.parse(new TextDecoder().decode(part));else if(type===0x004E4942)bin=part;o+=8+len}
  if(!json)fail('GLB-filen saknar JSON-del.');return{json,bin}}
 let json;try{json=JSON.parse(new TextDecoder().decode(buf))}catch(e){fail('Filen är varken GLB eller glTF.')}
 return{json,bin:null}}

function dataUri(u){const m=/^data:([^,]*?)(;base64)?,(.*)$/s.exec(u);if(!m)fail('Filen pekar på externa filer. Exportera som GLB i stället.');
 const s=m[2]?atob(m[3]):decodeURIComponent(m[3]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return{bytes:a,mime:m[1]}}

function parse(buf){
 const {json:j,bin}=split(buf);
 if(!j.asset||String(j.asset.version)[0]!=='2')fail('Bara glTF 2.0 stöds.');
 const bad=(j.extensionsRequired||[]).filter(e=>BLOCKED.includes(e));if(bad.length)fail('Komprimering som inte stöds än: '+bad.join(', ')+'. Exportera utan komprimering.');
 const warn=[];
 const buffers=(j.buffers||[]).map((b,i)=>b.uri?dataUri(b.uri).bytes:(i===0&&bin?new Uint8Array(bin):fail('Buffert saknas i filen.')));
 const view=i=>{const v=j.bufferViews[i],b=buffers[v.buffer],o=v.byteOffset||0;if(o+v.byteLength>b.length)fail('Trasig fil: en buffertvy går utanför datan.');return{bytes:b.subarray(o,o+v.byteLength),stride:v.byteStride||0}};
 function read(i){const a=j.accessors[i];if(!a)fail('Trasig fil: accessor saknas.');if(a.sparse)fail('Sparse accessors stöds inte än.');
  const [T,bytes,max]=COMP[a.componentType]||fail('Okänd datatyp.'),n=SIZE[a.type]||fail('Okänd accessortyp.');
  const asFloat=a.componentType===5126||a.normalized,out=new (asFloat?Float32Array:Uint32Array)(a.count*n);
  if(a.bufferView==null)return{data:out,n,count:a.count};
  const v=view(a.bufferView),stride=v.stride||bytes*n,start=a.byteOffset||0;
  if(a.count&&start+stride*(a.count-1)+bytes*n>v.bytes.length)fail('Trasig fil: data saknas för en accessor.');
  const dv=new DataView(v.bytes.buffer,v.bytes.byteOffset,v.bytes.byteLength);
  const get={5120:o=>dv.getInt8(o),5121:o=>dv.getUint8(o),5122:o=>dv.getInt16(o,true),5123:o=>dv.getUint16(o,true),5125:o=>dv.getUint32(o,true),5126:o=>dv.getFloat32(o,true)}[a.componentType];
  for(let k=0;k<a.count;k++)for(let c=0;c<n;c++){let x=get(start+k*stride+c*bytes);if(a.normalized&&a.componentType!==5126)x=Math.max(x/max,-1);out[k*n+c]=x}
  return{data:out,n,count:a.count}}

 const images=(j.images||[]).map(im=>{if(im.bufferView!=null)return{bytes:view(im.bufferView).bytes,mime:im.mimeType||''};if(im.uri&&im.uri.startsWith('data:'))return dataUri(im.uri);warn.push('En textur ligger i en separat fil och visas inte.');return null});
 const materials=(j.materials||[]).map((m,i)=>{const p=m.pbrMetallicRoughness||{},t=p.baseColorTexture;
  return{name:m.name||'Material '+(i+1),color:p.baseColorFactor||[1,1,1,1],image:t&&j.textures[t.index]?j.textures[t.index].source:null,sampler:t&&j.textures[t.index]?(j.samplers||[])[j.textures[t.index].sampler]||{}:{},uvSet:t?t.texCoord||0:0,
   emissive:m.emissiveFactor||[0,0,0],doubleSided:!!m.doubleSided,alphaMode:m.alphaMode||'OPAQUE',cutoff:m.alphaCutoff==null?.5:m.alphaCutoff}});

 const meshes=(j.meshes||[]).map(me=>me.primitives.map(pr=>{const A=pr.attributes,mode=pr.mode==null?4:pr.mode;
  if(mode<4){warn.push('Punkter och linjer i modellen visas inte.');return null}
  if(A.POSITION==null)return null;
  if(pr.targets)warn.push('Morph targets visas inte än.');
  const pos=read(A.POSITION),count=pos.count;
  let idx=pr.indices!=null?Uint32Array.from(read(pr.indices).data):Uint32Array.from({length:count},(_,i)=>i);
  if(mode!==4){const t=[];for(let i=0;i+2<idx.length;i++){if(mode===5)t.push(idx[i],idx[i+1+i%2],idx[i+2-i%2]);else t.push(idx[0],idx[i+1],idx[i+2])}idx=Uint32Array.from(t)}
  idx=idx.subarray(0,idx.length-idx.length%3);
  for(let i=0;i<idx.length;i++)if(idx[i]>=count)fail('Trasig geometri: ett index pekar utanför vertexlistan.');
  for(let i=0;i<pos.data.length;i++)if(!Number.isFinite(pos.data[i]))fail('Trasig geometri: ogiltiga koordinater.');
  const opt=k=>A[k]!=null?read(A[k]):null,mat=pr.material==null?null:pr.material;
  const uv=opt('TEXCOORD_'+(mat!=null&&materials[mat]?materials[mat].uvSet:0)),col=opt('COLOR_0');
  return{count,pos:pos.data,idx,nrm:A.NORMAL!=null?read(A.NORMAL).data:smoothNormals(pos.data,idx),hasNormals:A.NORMAL!=null,
   uv:uv&&uv.data,col:col&&col.data,colN:col?col.n:0,joints:opt('JOINTS_0')&&read(A.JOINTS_0).data,weights:opt('WEIGHTS_0')&&read(A.WEIGHTS_0).data,material:mat}}).filter(Boolean));

 const nodes=(j.nodes||[]).map((n,i)=>({name:n.name||'Del '+(i+1),children:n.children||[],mesh:n.mesh==null?null:n.mesh,skin:n.skin==null?null:n.skin,
  t:n.translation||[0,0,0],r:n.rotation||[0,0,0,1],s:n.scale||[1,1,1],matrix:n.matrix||null}));
 const skins=(j.skins||[]).map(s=>({joints:s.joints,inverse:s.inverseBindMatrices!=null?read(s.inverseBindMatrices).data:null}));
 const animations=(j.animations||[]).map((a,i)=>{let duration=0;const channels=a.channels.map(c=>{const sm=a.samplers[c.sampler],path=c.target.path;
   if(c.target.node==null||!['translation','rotation','scale'].includes(path))return null;
   const times=read(sm.input).data,values=read(sm.output);duration=Math.max(duration,times[times.length-1]||0);
   return{node:c.target.node,path,times,values:values.data,interp:sm.interpolation||'LINEAR'}}).filter(Boolean);
  return{name:a.name||'Animation '+(i+1),channels,duration}});

 const sc=(j.scenes||[])[j.scene||0];
 const child=new Set(nodes.flatMap(n=>n.children));
 const roots=sc?sc.nodes||[]:nodes.map((_,i)=>i).filter(i=>!child.has(i));
 const model={nodes,meshes,materials,images,skins,animations,roots,warnings:[...new Set(warn)],fileSize:buf.byteLength};
 model.parts=[];const seen=new Set();
 (function walk(list){for(const i of list){if(seen.has(i))continue;seen.add(i);const n=nodes[i];if(!n)fail('Trasig fil: en nod saknas.');
  if(n.mesh!=null){const prims=meshes[n.mesh]||fail('Trasig fil: ett mesh saknas.');model.parts.push({node:i,name:n.name,prims,
   vertices:prims.reduce((s,p)=>s+p.count,0),triangles:prims.reduce((s,p)=>s+p.idx.length/3,0)})}
  walk(n.children)}})(roots);
 model.visited=seen;
 if(!model.parts.length)fail('Filen innehåller ingen synlig geometri.');
 return model}

function smoothNormals(p,idx){const n=new Float32Array(p.length);
 for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
  const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
  const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const k of [a,b,c]){n[k]+=x;n[k+1]+=y;n[k+2]+=z}}
 for(let i=0;i<n.length;i+=3){const l=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=l;n[i+1]/=l;n[i+2]/=l}
 return n}

/* ---------- animation och pose ---------- */
function sample(c,time){const T=c.times,n=c.path==='rotation'?4:3,cub=c.interp==='CUBICSPLINE';
 const val=k=>{const o=cub?k*n*3+n:k*n;return Array.from(c.values.subarray(o,o+n))};
 if(time<=T[0])return val(0);if(time>=T[T.length-1])return val(T.length-1);
 let lo=0,hi=T.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(T[m]<=time)lo=m;else hi=m}
 if(c.interp==='STEP')return val(lo);
 const d=T[hi]-T[lo],u=(time-T[lo])/d;
 if(cub){const u2=u*u,u3=u2*u,p0=val(lo),p1=val(hi);const r=p0.map((v,i)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*d*c.values[lo*n*3+2*n+i]+(-2*u3+3*u2)*p1[i]+(u3-u2)*d*c.values[hi*n*3+i]);return n===4?norm4(r):r}
 return n===4?slerp(val(lo),val(hi),u):val(lo).map((v,i)=>v+(c.values[hi*n+i]-v)*u)}

function worldMatrices(model,anim,time){
 const over=new Map();
 if(anim!=null&&model.animations[anim])for(const c of model.animations[anim].channels){if(!over.has(c.node))over.set(c.node,{});over.get(c.node)[c.path]=sample(c,time)}
 const W=new Array(model.nodes.length),done=new Set();
 (function walk(list,P){for(const i of list){if(done.has(i))continue;done.add(i);const n=model.nodes[i],o=over.get(i);
  const L=n.matrix&&!o?n.matrix:trs(o&&o.translation||n.t,o&&o.rotation||n.r,o&&o.scale||n.s);W[i]=mul(P,L);walk(n.children,W[i])}})(model.roots,ident());
 return W}

/* Världspositioner och normaler per del, med skinning på processorn */
function pose(model,anim,time){
 const W=worldMatrices(model,anim,time);
 return model.parts.map(part=>{const node=model.nodes[part.node],skin=node.skin!=null?model.skins[node.skin]:null;
  const jm=skin&&skin.joints.map((jn,k)=>mul(W[jn]||ident(),skin.inverse?Array.from(skin.inverse.subarray(k*16,k*16+16)):ident()));
  const jn=jm&&jm.map(normalMat),R=W[part.node],RN=normalMat(R);
  return part.prims.map(p=>{const pos=new Float32Array(p.count*3),nrm=new Float32Array(p.count*3),skinned=jm&&p.joints&&p.weights;
   const M=new Array(16),N=new Array(9);
   for(let v=0;v<p.count;v++){let m=R,nm=RN;
    if(skinned){M.fill(0);N.fill(0);let sum=0;for(let k=0;k<4;k++){const w=p.weights[v*4+k];if(!w)continue;const J=p.joints[v*4+k],a=jm[J],b=jn[J];if(!a)continue;sum+=w;for(let q=0;q<16;q++)M[q]+=a[q]*w;for(let q=0;q<9;q++)N[q]+=b[q]*w}
     if(sum>0){if(Math.abs(sum-1)>1e-4)for(let q=0;q<16;q++)M[q]/=sum;m=M;nm=N}}
    const x=p.pos[v*3],y=p.pos[v*3+1],z=p.pos[v*3+2],a=p.nrm[v*3],b=p.nrm[v*3+1],c=p.nrm[v*3+2];
    pos[v*3]=m[0]*x+m[4]*y+m[8]*z+m[12];pos[v*3+1]=m[1]*x+m[5]*y+m[9]*z+m[13];pos[v*3+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
    const nx=nm[0]*a+nm[3]*b+nm[6]*c,ny=nm[1]*a+nm[4]*b+nm[7]*c,nz=nm[2]*a+nm[5]*b+nm[8]*c,l=Math.hypot(nx,ny,nz)||1;
    nrm[v*3]=nx/l;nrm[v*3+1]=ny/l;nrm[v*3+2]=nz/l}
   return{pos,nrm}})})}

function bounds(posed){const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
 for(const part of posed)for(const p of part)for(let i=0;i<p.pos.length;i++){const a=i%3,v=p.pos[i];if(v<min[a])min[a]=v;if(v>max[a])max[a]=v}
 return{min,max}}

/* unika kanter för wireframe */
function edges(idx){const seen=new Set(),out=[];for(let i=0;i<idx.length;i+=3)for(let k=0;k<3;k++){const a=idx[i+k],b=idx[i+(k+1)%3],key=a<b?a+'_'+b:b+'_'+a;if(!seen.has(key)){seen.add(key);out.push(a,b)}}return Uint32Array.from(out)}

/* stråle mot triangel (Möller–Trumbore), båda sidor */
function rayTri(o,d,p,a,b,c){const ax=p[a*3],ay=p[a*3+1],az=p[a*3+2],e1x=p[b*3]-ax,e1y=p[b*3+1]-ay,e1z=p[b*3+2]-az,e2x=p[c*3]-ax,e2y=p[c*3+1]-ay,e2z=p[c*3+2]-az;
 const px=d[1]*e2z-d[2]*e2y,py=d[2]*e2x-d[0]*e2z,pz=d[0]*e2y-d[1]*e2x,det=e1x*px+e1y*py+e1z*pz;if(Math.abs(det)<1e-12)return null;
 const tx=o[0]-ax,ty=o[1]-ay,tz=o[2]-az,u=(tx*px+ty*py+tz*pz)/det;if(u<0||u>1)return null;
 const qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,v=(d[0]*qx+d[1]*qy+d[2]*qz)/det;if(v<0||u+v>1)return null;
 const t=(e2x*qx+e2y*qy+e2z*qz)/det;return t>0?t:null}
function pick(model,posed,o,d,hidden){let best=null,bt=Infinity;
 model.parts.forEach((part,i)=>{if(hidden&&hidden.has(i))return;part.prims.forEach((p,k)=>{const P=posed[i][k].pos,I=p.idx;for(let q=0;q<I.length;q+=3){const t=rayTri(o,d,P,I[q],I[q+1],I[q+2]);if(t!=null&&t<bt){bt=t;best=i}}})});
 return best}

function stats(model){const used=new Set();for(const p of model.parts)for(const pr of p.prims)if(pr.material!=null)used.add(pr.material);
 return{triangles:model.parts.reduce((s,p)=>s+p.triangles,0),vertices:model.parts.reduce((s,p)=>s+p.vertices,0),parts:model.parts.length,
  materials:model.materials.length,usedMaterials:used.size,textures:model.images.length,animations:model.animations.length,fileSize:model.fileSize,
  joints:model.skins.reduce((s,k)=>s+k.joints.length,0)}}

const API={parse,pose,bounds,edges,pick,stats,sample,rayTri,mul,trs,ident};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.MVGLB=API;
})(this);

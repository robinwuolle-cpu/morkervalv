/* Gemensam rigg för paladinen (byn och zonerna): pose, animationer, utrustning och vapen.
   Rörelser: spring (vapnet i ena handen vid sidan), slag (ena foten fram, framåtlut, svep; en- eller tvåhandsvapen), träffad (rekyl). */
(function(){
'use strict';
const qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)],qy=a=>[0,Math.sin(a/2),0,Math.cos(a/2)];
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qv=(q,v)=>{const c=[q[1]*v[2]-q[2]*v[1],q[2]*v[0]-q[0]*v[2],q[0]*v[1]-q[1]*v[0]],d=[q[1]*c[2]-q[2]*c[1],q[2]*c[0]-q[0]*c[2],q[0]*c[1]-q[1]*c[0]];return[v[0]+2*(q[3]*c[0]+d[0]),v[1]+2*(q[3]*c[1]+d[1]),v[2]+2*(q[3]*c[2]+d[2])]};
const qmat=(q,p,s)=>{const x=q[0],y=q[1],z=q[2],w=q[3],xx=x*x,yy=y*y,zz=z*z,xy=x*y,xz=x*z,yz=y*z,wx=w*x,wy=w*y,wz=w*z;
 return[s*(1-2*(yy+zz)),s*2*(xy+wz),s*2*(xz-wy),0,s*2*(xy-wz),s*(1-2*(xx+zz)),s*2*(yz+wx),0,s*2*(xz+wy),s*2*(yz-wx),s*(1-2*(xx+yy)),0,p[0],p[1],p[2],1]};
const HIP=[0,.32,0],SH=[0,.8,0],SCALE=.98,ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const RC=['#c8c8c8','#3ade4a','#b45cff','#ff8a1e','#ff3a3a'].map(hex);
const WCLS={'Svärd':['svard','1h'],'Yxa':['yxa','1h'],'Klubba':['klubba','1h'],'Dolk':['dolk','dagger'],'Båge':['bage','bow'],'Stav':['stav','staff'],'Glaiv':['glaiv','2h']};
const ARM={'Pansar':[190,196,214],'Brynja':[150,164,190],'Läderrustning':[146,100,62],'Klädnad':[108,74,168]};
const HELM={'Huva':[96,66,140],'Spetshatt':[82,56,134]};
const SHT=[null,[98,128,190],[150,162,178],[84,150,92],[214,172,72],[120,122,134],[222,214,196],[242,190,72]];
const BASE={p_chest:[212,150,98],p_helm:[60,94,104],p_horn:[238,230,226],p_ring:[238,142,38],v_ed:[228,234,246],v_skold:[98,128,190]};
const div=(m,t)=>t.map((v,i)=>v/m[i]);
/* tid per klass: arm = handens bågvinkel (vind-upp, slag), wa = vapnets lutning (vila, vind-upp, slag; 0 = rakt upp, 1.57 = framåt) */
const CL={'1h':{arm:[1.6,-1.2],wa:[.35,-.9,2.1],run:.35},'dagger':{arm:[.9,-1.0],wa:[.5,-.4,1.7],run:.5},'2h':{arm:[1.7,-1.1],wa:[.25,-1.0,2.2],run:.25,two:1},
 'staff':{arm:[2.0,-.5],wa:[.12,-.5,1.3],run:.12,two:1},'bow':{arm:[0,0],wa:[0,0,0],run:0},'none':{arm:[1.4,-1.1],wa:[0,0,0],run:0}};
function makeRig(obj){const nodes=obj.model.nodes,id=n=>nodes.findIndex(x=>x.name===n),pi=n=>obj.model.parts.findIndex(p=>p.name===n);
 const R={obj,nodes,id,rest:nodes.map(n=>({t:n.t.slice(),r:n.r.slice()})),rootNode:id('Paladin'),UPPER:['Bal','Huvud','Arm_V','Arm_H','Grip','GripV','Hatt'].filter(n=>id(n)>=0),gi:pi('Grip'),gv:pi('GripV'),weapons:[]};
 look(R,null);return R}
function look(R,lk){R.mul=new Map();R.hidePart=new Set(['Grip','GripV','Hatt']);R.hideMat=new Set();R.wmul=new Map();R.smul=new Map();
 const w=lk?WCLS[lk.w]:WCLS['Svärd'];R.wk=w?w[0]:null;R.cls=w?w[1]:'none';
 if(lk&&lk.wr>0)R.wmul.set('v_ed',div(BASE.v_ed,RC[Math.min(4,lk.wr)]).map(v=>v*1.0));
 R.shield=lk&&lk.sh?Math.min(7,lk.sh|0):0;if(R.shield&&SHT[R.shield])R.smul.set('v_skold',div(BASE.v_skold,SHT[R.shield]));
 if(lk){const a=ARM[lk.a];if(a)R.mul.set('p_chest',div(BASE.p_chest,a));if(lk.ar>0)R.mul.set('p_ring',div(BASE.p_ring,RC[Math.min(4,lk.ar)]));
  const h=HELM[lk.h];if(h){R.mul.set('p_helm',div(BASE.p_helm,h));R.hideMat.add('p_horn')}if(lk.h==='Spetshatt')R.hidePart.delete('Hatt');
  if(lk.hr>0&&!h)R.mul.set('p_horn',div(BASE.p_horn,RC[Math.min(4,lk.hr)]))}
 R.lkKey=JSON.stringify(lk||0)}
function animate(R,state,G,refresh){const nodes=R.nodes,id=R.id,rest=R.rest,UPPER=R.UPPER,obj=R.obj,C=CL[R.cls]||CL['1h'];
 const set=(name,a,t0)=>{const i=id(name);if(i<0)return;const t=rest[i].t,v=t0||[0,0,0];nodes[i].t=[t[0]+v[0],t[1]+v[1],t[2]+v[2]];nodes[i].r=qx(a)};
 const t=state.time,w=state.walk,st=state.stride,s=Math.sin(st)*w,c=Math.cos(st)*w,idle=1-w,hurt=state.hurt||0;
 rest.forEach((r,i)=>{nodes[i].t=r.t.slice();nodes[i].r=r.r.slice()});
 /* k: −1 = fullt upp-vind, +1 = slagets slut; lunge = hur långt fotsteget är */
 let atk=0,k=0,lunge=0;
 if(state.attack>=0){const u=state.attack;atk=1;
  if(u<.35){const e=ease(u/.35);k=-e;lunge=.55*e}
  else if(u<.5){const e=1-Math.pow(1-(u-.35)/.15,2);k=mix(-1,1,e);lunge=mix(.55,1,e)}
  else{const e=ease((u-.5)/.5);k=mix(1,0,e);lunge=1-e}}
 const yaw=k<0?.42*k:.5*k,lean=(k<0?.12*k:.4*k)-.45*hurt;
 /* ben: foten fram vid slag, vanlig gång annars */
 const leg=(n,a)=>{const i=id(n);if(i<0)return;const tt=rest[i].t,y=tt[1]-HIP[1],z=tt[2]-HIP[2],cc=Math.cos(a),ss=Math.sin(a);nodes[i].t=[tt[0],HIP[1]+y*cc-z*ss,HIP[2]+y*ss+z*cc];nodes[i].r=qx(a)};
 leg('Ben_V',s*.8-.9*lunge);leg('Ben_H',-s*.8+.4*lunge);
 const arc=k<0?mix(0,C.arm[0],-k):mix(0,C.arm[1],k);
 let wa=mix(C.wa[0],C.run,w);if(atk)wa=k<0?mix(wa,C.wa[1],-k):mix(wa,C.wa[2],k);
 wa+=.35*hurt;
 /* höger hand (vapnet) */
 let aR=atk?arc:.03-s*.06+Math.sin(t*1.7)*.02*idle,aL=atk?0:-s*.55+Math.sin(t*1.7)*.03*idle;
 /* besvarjelse (state.cast 0..1, satts av 3D-vyn nar 2D skickar cast): bada armarna upp, vapnet lodratt */
 if(state.cast>=0){const ce=Math.sin(Math.min(1,state.cast)*Math.PI);aR=mix(aR,-2.3,ce);aL=mix(aL,-1.9,ce);wa=mix(wa,.15,ce)}
 let offR=null,offL=null;
 if(C.two){aL=aR;const d=[Math.sin(0),Math.cos(wa),Math.sin(wa)];offL=[.84,.34*d[1],.34*d[2]]}
 else if(R.cls==='bow'){aL=0;offL=[.2,.3,.5];aR=0;const pull=atk?(k<0?-k:1-k):0;offR=[-.5*pull,.28*pull+.06,.12+.1*pull];if(atk)offL=[.2,.3,.52-.05*k*(k>0?1:0)]}
 set('Arm_H',aR,offR);set('Grip',aR,offR);set('Arm_V',aL,offL);set('GripV',aL,offL);
 const headYaw=-yaw*.6+Math.sin(st)*w*.08+Math.sin(t*.8)*.08*idle,headPitch=-lean*.4*atk+Math.sin(t*1.3)*.03*idle+.03*w+.5*hurt;
 nodes[id('Huvud')].r=qm(qy(headYaw),qx(headPitch));if(id('Hatt')>=0){nodes[id('Hatt')].r=nodes[id('Huvud')].r.slice()}
 const bob=Math.abs(c)*.05+Math.sin(t*2.2)*.012*idle-.05*lunge-.04*hurt;
 for(const n of UPPER)nodes[id(n)].t[1]+=bob;
 const tw=qm(qy(yaw+s*.14),qx(lean+.06*w+Math.sin(t*2.2)*.01*idle));
 for(const n of UPPER){const o=nodes[id(n)],v=qv(tw,[o.t[0]-HIP[0],o.t[1]-HIP[1],o.t[2]-HIP[2]]);o.t=[HIP[0]+v[0],HIP[1]+v[1],HIP[2]+v[2]+.14*lunge-.06*hurt];o.r=qm(tw,o.r)}
 const root=nodes[R.rootNode];root.t=[state.pos[0],state.lh||0,state.pos[1]];root.r=qy(state.facing);root.s=[SCALE,SCALE,SCALE];
 obj.posed=G.pose(obj.model,null,0);refresh(obj,obj.posed);
 /* vapen och sköld: matris ur handens läge (markör) och vapnets egen lutning */
 const mk=pi=>{if(pi<0)return null;const p=obj.posed[pi][0].pos;return[(p[0]+p[3]+p[6])/3,(p[1]+p[4]+p[7])/3,(p[2]+p[5]+p[8])/3]};
 const body=qm(qy(state.facing),tw);R.weapons.length=0;
 const hR=mk(R.gi),hL=mk(R.gv);
 if(R.wk&&R.cls==='bow'&&hL)R.weapons.push({key:R.wk,m:qmat(qm(body,qy(-.12)),hL,SCALE),mul:R.wmul});
 else if(R.wk&&hR)R.weapons.push({key:R.wk,m:qmat(qm(body,qx(wa)),hR,SCALE),mul:R.wmul});
 if(R.shield&&R.cls!=='bow'&&!C.two&&hL){const o=qv(body,[-.05,0,.1]);R.weapons.push({key:'skold',m:qmat(qm(body,qy(-.55)),[hL[0]+o[0]*SCALE,hL[1]+o[1]*SCALE,hL[2]+o[2]*SCALE],SCALE),mul:R.smul})}}
/* ritar figuren och dess vapen; U = uniformplatser (model, mul, emissive), getW(key) ger laddad vapenmodell eller undefined */
function paint(gl,U,R,getW,ID4,tint){const one=(obj,mul,hideP,hideM)=>{obj.model.parts.forEach((part,i)=>{if(hideP&&hideP.has(part.name))return;obj.gpu[i].forEach(g=>{if(hideM&&hideM.has(g.name))return;
   const m=mul&&mul.get(g.name);gl.uniform3f(U.mul,m?m[0]:1,m?m[1]:1,m?m[2]:1);gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)})})};
 gl.uniformMatrix4fv(U.model,false,ID4);one(R.obj,R.mul,R.hidePart,R.hideMat);
 for(const w of R.weapons){const o=getW(w.key);if(!o)continue;gl.uniformMatrix4fv(U.model,false,w.m);one(o,w.mul);}
 gl.uniformMatrix4fv(U.model,false,ID4);gl.uniform3f(U.mul,1,1,1)}
window.MVRIG={makeRig,look,animate,paint,SCALE,qx,qy,qm,qv};
})();

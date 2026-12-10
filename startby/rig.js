/* Gemensam rigg för paladinen (byn och zonerna): pose, animationer, utrustning och vapen.
   Rörelser: spring (vapnet i ena handen vid sidan), slag (ena foten fram, framåtlut, svep; en- eller tvåhandsvapen), träffad (rekyl),
   rullning (state.roll 0..1: framåtvolt runt tväraxeln, ihopdragen + litet hopp mitt i volten),
   glidning/skid (state.skid 0..1: låg framåtlut, sänkt överkropp, ena foten fram, andra släpar – ingen volt). */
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
const WCLS={'Svärd':['svard','1h'],'Yxa':['yxa','1h'],'Klubba':['klubba','1h'],'Dolk':['dolk','quick'],'Båge':['bage','bow'],'Stav':['stav','staff'],'Glaiv':['glaiv','quick']};
const ARM={'Pansar':[190,196,214],'Brynja':[150,164,190],'Läderrustning':[146,100,62],'Klädnad':[108,74,168]};
const HELM={'Huva':[96,66,140],'Spetshatt':[82,56,134]};
const SHT=[null,[98,128,190],[150,162,178],[84,150,92],[214,172,72],[120,122,134],[222,214,196],[242,190,72]];
const BASE={p_chest:[212,150,98],p_helm:[60,94,104],p_horn:[238,230,226],p_ring:[238,142,38],v_ed:[228,234,246],v_skold:[98,128,190],p_skin:[220,158,106],p_axel:[96,96,110],p_handske:[110,82,60],p_mantel:[120,40,40]};
const div=(m,t)=>t.map((v,i)=>v/m[i]);
/* gamma-medveten färgning (som GLBTINT i zon.js): texturen lagras i sRGB och shadern lyfter till linjärt —
   mul måste vara (mål/bas)^2.2 för att slutresultatet ska bli målfärgen, annars blir mörka färger urvattnade */
const gdiv=(m,t)=>t.map((v,i)=>Math.pow(v/m[i],2.2));
/* mantelns färger per raritet, samma som CAPEC i 2D (js/5-grafik.js:87) */
const CAPEC=['#5a3a2a','#2d4aa8','#b08a1e','#c0531a'].map(hex);
/* tid per klass: arm = handens bågvinkel (vind-upp, slag), wa = vapnets lutning (vila, vind-upp, slag; 0 = rakt upp, 1.57 = framåt),
   dur = svingens längd i sekunder i 3D (2D-svingen är 0,27 s för alla klasser, P.swing=.25, js/3-strid.js:17).
   Riggens armvinkel: arm<0 = handen framåt (mer negativt = högre upp), arm>0 = handen bakåt.
   Stav är en stöt, inte en klubbsving (som 2D, js/10-v11.js armP 'staff'): handen upp-framåt i vind-upp,
   framåt i axelhöjd i slaget, med staven pekande framåt; i vila hålls staven framåt-ned, redo.
   Dolk/glaiv är 'quick' i 2D (dubbelstöt, u=.7+1.05*|sin(2πp)|) — inte ett tungt hugg; 'dagger'/'2h' ligger kvar som oanvända fallbacks. */
const CL={'1h':{arm:[1.6,-1.2],wa:[.35,-.9,2.1],run:.35,dur:.30},'dagger':{arm:[.9,-1.0],wa:[.5,-.4,1.7],run:.5,dur:.27},'2h':{arm:[1.7,-1.1],wa:[.25,-1.0,2.2],run:.25,two:1,dur:.34},
 'quick':{arm:[-.6,-1.8],wa:[.6,-.2,1.0],run:.5,quick:1,dur:.27},
 'staff':{arm:[-2.1,-1.3],wa:[.25,-.5,1.3],run:.45,two:1,dur:.30},'bow':{arm:[0,0],wa:[0,0,0],run:0,dur:.30},'none':{arm:[1.4,-1.1],wa:[0,0,0],run:0,dur:.30}};
function makeRig(obj){const nodes=obj.model.nodes,id=n=>nodes.findIndex(x=>x.name===n),pi=n=>obj.model.parts.findIndex(p=>p.name===n);
 const R={obj,nodes,id,rest:nodes.map(n=>({t:n.t.slice(),r:n.r.slice()})),rootNode:id('Paladin'),UPPER:['Bal','Huvud','Arm_V','Arm_H','Grip','GripV','Hatt'].filter(n=>id(n)>=0),gi:pi('Grip'),gv:pi('GripV'),weapons:[]};
 look(R,null);return R}
const lookKey=lk=>JSON.stringify(lk||0,(key,value)=>key==='sm'?undefined:value);
function look(R,lk){R.mul=new Map();R.hidePart=new Set(['Grip','GripV','Hatt']);R.hideMat=new Set();R.wmul=new Map();R.smul=new Map();
 const w=lk?WCLS[lk.w]:WCLS['Svärd'];R.wk=w?w[0]:null;R.cls=w?w[1]:'none';
 if(lk&&lk.wr>0)R.wmul.set('v_ed',div(BASE.v_ed,RC[Math.min(4,lk.wr)]).map(v=>v*1.0));
 R.shield=lk&&lk.sh?Math.min(7,lk.sh|0):0;if(R.shield&&SHT[R.shield])R.smul.set('v_skold',div(BASE.v_skold,SHT[R.shield]));
 if(lk){const skin=/^#[0-9a-fA-F]{6}$/.test(lk.sc||'')?hex(lk.sc):[224,184,150];
  R.mul.set('p_skin',gdiv(BASE.p_skin,skin));
  const a=ARM[lk.a];
  if(a){R.mul.set('p_chest',div(BASE.p_chest,a));if(lk.ar>0)R.mul.set('p_ring',div(BASE.p_ring,RC[Math.min(4,lk.ar)]))}
  else{R.mul.set('p_chest',gdiv(BASE.p_chest,skin));R.hideMat.add('p_ring')}
  const h=HELM[lk.h];
  if(lk.h){if(h){R.mul.set('p_helm',div(BASE.p_helm,h));R.hideMat.add('p_horn')}if(lk.h==='Spetshatt')R.hidePart.delete('Hatt');
   if(lk.hr>0&&!h)R.mul.set('p_horn',div(BASE.p_horn,RC[Math.min(4,lk.hr)]))}
  else{R.mul.set('p_helm',gdiv(BASE.p_helm,skin));R.hideMat.add('p_horn')}
  if(lk.b==null)R.hideMat.add('p_boot');
  if(lk.x){if(lk.xr>0)R.mul.set('p_axel',gdiv(BASE.p_axel,RC[Math.min(4,lk.xr)]))}else R.hideMat.add('p_axel');
  if(lk.hd){if(lk.hdr>0)R.mul.set('p_handske',gdiv(BASE.p_handske,RC[Math.min(4,lk.hdr)]))}else R.hideMat.add('p_handske');
  if(lk.m!=null)R.mul.set('p_mantel',gdiv(BASE.p_mantel,CAPEC[Math.min(3,lk.m)]));else R.hideMat.add('p_mantel')}
 R.lkKey=lookKey(lk)}
function animate(R,state,G,refresh){const nodes=R.nodes,id=R.id,rest=R.rest,UPPER=R.UPPER,obj=R.obj,C=CL[R.cls]||CL['1h'];
 const set=(name,a,t0)=>{const i=id(name);if(i<0)return;const t=rest[i].t,v=t0||[0,0,0];nodes[i].t=[t[0]+v[0],t[1]+v[1],t[2]+v[2]];nodes[i].r=qx(a)};
 const t=state.time,w=state.walk,st=state.stride,s=Math.sin(st)*w,c=Math.cos(st)*w,idle=1-w,hurt=state.hurt||0;
 /* rullning (state.roll 0..1, -1 = ingen) och glidning/skid (state.skid 0..1, 0 = ingen):
    roll = framåtvolt runt tväraxeln (lokala X), skid = låg framåtlutad glidning utan volt */
 const roll=(typeof state.roll==='number'&&state.roll>=0)?Math.min(1,state.roll):-1;
 const rollE=roll<0?0:Math.sin(roll*Math.PI); /* 0..1..0: hopphöjd + ihopdragen kropp mitt i volten */
 const rollA=roll<0?0:roll*Math.PI*2; /* hela volten framåt */
 const skid=(typeof state.skid==='number'&&state.skid>0)?Math.min(1,state.skid):0;
 rest.forEach((r,i)=>{nodes[i].t=r.t.slice();nodes[i].r=r.r.slice()});
 /* k: −1 = fullt upp-vind, +1 = slagets slut; lunge = hur långt fotsteget är.
    alt (state.alt, bara 1h): vartannat hugg i 2D är ett vågrätt tvärhugg (armP 'melee' + alt) i stället
    för hugg uppifrån — armen hålls framåt och svepet kommer från bålvridningen, se yaw nedan. */
 let atk=0,k=0,lunge=0;
 if(state.attack>=0&&roll<0){const u=state.attack;atk=1;
  if(u<.35){const e=ease(u/.35);k=-e;lunge=.55*e}
  else if(u<.5){const e=1-Math.pow(1-(u-.35)/.15,2);k=mix(-1,1,e);lunge=mix(.55,1,e)}
  else{const e=ease((u-.5)/.5);k=mix(1,0,e);lunge=1-e}}
 const alt=atk&&state.alt===1&&R.cls==='1h';
 let yaw=k<0?.42*k:.5*k,lean=(k<0?.12*k:.4*k)-.45*hurt+.5*skid;
 if(alt){yaw=k*.8;lean=.15*k-.45*hurt+.5*skid} /* tvärhugg: bålen vrider, armen hålls framåt */
 else if(R.cls==='bow'&&atk){yaw=0;lean=.1*k-.45*hurt+.5*skid} /* båge: sikta rakt fram, ingen vridning */
 else if(R.cls==='staff'&&atk){yaw=k*.15} /* stöt: kroppen fyrkantig, framåtlut räcker */
 else if(C.quick&&atk){yaw=k*.2} /* dubbelstöt: rakt fram, ingen vridning */
 /* ben: foten fram vid slag, vanlig gång annars; vid skid: framfoten långt fram, bakfoten släpar;
    under volten dras benen in (ihopdragen kropp) och följer med rotationen runt höften */
 const leg=(n,a)=>{const i=id(n);if(i<0)return;const tt=rest[i].t,y=tt[1]-HIP[1],z=tt[2]-HIP[2],cc=Math.cos(a),ss=Math.sin(a);nodes[i].t=[tt[0],HIP[1]+y*cc-z*ss,HIP[2]+y*ss+z*cc];nodes[i].r=qx(a)};
 const legV=mix(mix(s*.8-.9*lunge,-1.1,skid),-1.2,rollE),legH=mix(mix(-s*.8+.4*lunge,.9,skid),-.9,rollE);
 leg('Ben_V',legV+rollA);leg('Ben_H',legH+rollA);
 const arc=k<0?mix(0,C.arm[0],-k):mix(0,C.arm[1],k);
 let wa=mix(C.wa[0],C.run,w);if(atk)wa=k<0?mix(wa,C.wa[1],-k):mix(wa,C.wa[2],k);
 wa+=.35*hurt;
 /* höger hand (vapnet); stav i vila: armen framåt-ned (som 2D: u=.45 i vila) — i riggen är arm<0 framåt */
 let aR=atk?arc:(R.cls==='staff'?-.5:.03)-s*.06+Math.sin(t*1.7)*.02*idle,aL=atk?0:-s*.55+Math.sin(t*1.7)*.03*idle;
 /* dubbelstöt (dolk/glaiv, som 2D 'quick'): armen sticker fram två gånger per sving, u=.7+1.05*|sin(2πp)| */
 if(C.quick&&atk){const qk=Math.abs(Math.sin(state.attack*Math.PI*2));aR=mix(C.arm[0],C.arm[1],qk);wa=mix(C.wa[0],C.wa[2],qk)}
 /* tvärhugg (alt): armen hålls framåt vågrätt, bladet framåt — svepet kommer från bålvridningen */
 if(alt){aR=-1.3;wa=1.2}
 /* besvarjelse (state.cast 0..1, satts av 3D-vyn nar 2D skickar cast): bada armarna upp, vapnet lodratt */
 if(state.cast>=0){const ce=Math.sin(Math.min(1,state.cast)*Math.PI);aR=mix(aR,-2.3,ce);aL=mix(aL,-1.9,ce);wa=mix(wa,.15,ce)}
 let offR=null,offL=null;
 if(C.two){aL=aR;const d=[Math.sin(0),Math.cos(wa),Math.sin(wa)];offL=[.84,.34*d[1],.34*d[2]]}
 else if(R.cls==='bow'){aL=0;offL=[.2,.3,.5];aR=0;const pull=atk?(k<0?-k:1-k):0;offR=[-.5*pull,.28*pull+.06,.12+.1*pull];if(atk)offL=[.2,.3,.52-.05*k*(k>0?1:0)]}
 /* andra handen vid närstrid (som 2D armP: sköldarmen upp framåt vid hugg, vid dubbelstöt pumpar båda armarna) */
 if(atk&&!C.two&&R.cls!=='bow')aL=C.quick?aR:-1.0;
 if(state.spell&&roll<0){
  const {motion,weight,progress}=state.spell;
  const swing=motion.pose==='sweep'?2*progress-1:1;
  aR=mix(aR,-motion.arms[0],weight);
  aL=mix(aL,-motion.arms[3],weight);
  wa=mix(wa,motion.pose==='guard'?.38:motion.pose==='slam'?1.5:0,weight);
  lean+=motion.lean*weight;
  yaw+=motion.yaw*weight*swing;
 }
 /* under volten dras armarna in mot bröstet; vid skid sveps de bakåt */
 if(roll>=0){aR=mix(aR,-1,rollE);aL=mix(aL,-1,rollE)}
 else if(skid>0){aR=mix(aR,.8,skid);aL=mix(aL,.8,skid)}
 /* samling (state.gather 'mine'|'herb'|'fish'|'reel', satt av 3D-vyn från lk.gx i 2D): egen pose i stället
    för attack — vapnet hålls kvar i handen. Hackcykeln är 0,65 s som i 2D (hackljudet, js/10-v11.js:295). */
 let crouch=0;const gth=(typeof state.gather==='string'&&state.gather)?state.gather:null;
 if(gth&&roll<0&&!atk){const cyc=per=>((state.time||0)/per)%1;
  if(gth==='mine'){const ph=cyc(.65),swn=ph<.45?ease(ph/.45):1-ease((ph-.45)/.55);
   aR=mix(-.5,-2.3,swn);aL=aR;wa=mix(2.1,-.9,swn);lean+=.25*(1-swn);
   const d=[0,Math.cos(wa),Math.sin(wa)];offL=[.84,.34*d[1],.34*d[2]]}
  else if(gth==='herb'){const ph=cyc(.9),rc=Math.sin(ph*Math.PI*2);
   aR=-1.0+.3*rc;aL=-.7+.2*rc;wa=.9;lean+=.35;crouch=1}
  else if(gth==='fish'){const ph=cyc(1.6);
   aR=-1.15+.12*Math.sin(ph*Math.PI*2);aL=-.3;wa=1.1;lean+=.12}
  else if(gth==='reel'){const ph=cyc(.5);
   aR=-1.25+.4*Math.abs(Math.sin(ph*Math.PI));aL=-.6;wa=1.2;lean-=.12}}
 set('Arm_H',aR,offR);set('Grip',aR,offR);set('Arm_V',aL,offL);set('GripV',aL,offL);
 const headYaw=-yaw*.6+Math.sin(st)*w*.08+Math.sin(t*.8)*.08*idle,headPitch=-lean*.4*atk+Math.sin(t*1.3)*.03*idle+.03*w+.5*hurt;
 nodes[id('Huvud')].r=qm(qy(headYaw),qx(headPitch));if(id('Hatt')>=0){nodes[id('Hatt')].r=nodes[id('Huvud')].r.slice()}
 const bob=Math.abs(c)*.05+Math.sin(t*2.2)*.012*idle-.05*lunge-.04*hurt-.07*skid-.06*crouch;
 for(const n of UPPER)nodes[id(n)].t[1]+=bob;
 /* volten läggs i överkroppens vridning (runt höften, lokala X = tväraxeln), så huvudet, bålen,
    armarna och vapnet följer med; benen fick samma vridning via leg() ovan */
 const tw=qm(qy(yaw+s*.14),qx(lean+.06*w+Math.sin(t*2.2)*.01*idle+rollA));
 /* ihopdragen kropp mitt i volten (tuck): överkroppen dras mot höften, annars slår huvudet/hornen i marken */
 const tuck=1-.45*rollE;
 for(const n of UPPER){const o=nodes[id(n)],v=qv(tw,[o.t[0]-HIP[0],o.t[1]-HIP[1],o.t[2]-HIP[2]]);o.t=[HIP[0]+v[0]*tuck,HIP[1]+v[1]*tuck,HIP[2]+v[2]*tuck+.14*lunge-.06*hurt];o.r=qm(tw,o.r)}
 const root=nodes[R.rootNode];root.t=[state.pos[0],(state.lh||0)+rollE*.55,state.pos[1]];root.r=qy(state.facing);root.s=[SCALE,SCALE,SCALE];
 obj.posed=G.pose(obj.model,null,0);refresh(obj,obj.posed);
 /* vapen och sköld: matris ur handens läge (markör) och vapnets egen lutning */
 const mk=pi=>{if(pi<0)return null;const p=obj.posed[pi][0].pos;return[(p[0]+p[3]+p[6])/3,(p[1]+p[4]+p[7])/3,(p[2]+p[5]+p[8])/3]};
 const body=qm(qy(state.facing),tw);R.weapons.length=0;
 const hR=mk(R.gi),hL=mk(R.gv);
 if(R.wk&&R.cls==='bow'&&hL)R.weapons.push({key:R.wk,m:qmat(qm(body,qy(-.12)),hL,SCALE),mul:R.wmul});
 else if(R.wk&&hR)R.weapons.push({key:R.wk,m:qmat(qm(body,qx(wa)),hR,SCALE),mul:R.wmul});
 if(R.shield&&R.cls!=='bow'&&!C.two&&hL){const o=qv(body,[-.05,0,.1]);R.weapons.push({key:'skold',m:qmat(qm(body,qy(-.55)),[hL[0]+o[0]*SCALE,hL[1]+o[1]*SCALE,hL[2]+o[2]*SCALE],SCALE),mul:R.smul})}
 /* stavspetsens världsläge (blaljus-kuben sitter 1.45 ovanför handen i vapen_stav.glb): 3D-vyerna ritar magiglöd här vid attack */
 R.tip=null;if(R.wk==='stav'&&R.weapons.length){const wm=R.weapons[0].m;R.tip=[wm[12]+1.45*wm[4],wm[13]+1.45*wm[5],wm[14]+1.45*wm[6]]}}
/* ritar figuren och dess vapen; U = uniformplatser (model, mul, emissive), getW(key) ger laddad vapenmodell eller undefined */
function paint(gl,U,R,getW,ID4,tint){const one=(obj,mul,hideP,hideM)=>{obj.model.parts.forEach((part,i)=>{if(hideP&&hideP.has(part.name))return;obj.gpu[i].forEach(g=>{if(hideM&&hideM.has(g.name))return;
   const m=mul&&mul.get(g.name);gl.uniform3f(U.mul,m?m[0]:1,m?m[1]:1,m?m[2]:1);gl.bindVertexArray(g.vao);gl.bindTexture(gl.TEXTURE_2D,g.tex);gl.uniform3fv(U.emissive,g.emissive);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0)})})};
 gl.uniformMatrix4fv(U.model,false,ID4);one(R.obj,R.mul,R.hidePart,R.hideMat);
 for(const w of R.weapons){const o=getW(w.key);if(!o)continue;gl.uniformMatrix4fv(U.model,false,w.m);one(o,w.mul);}
 gl.uniformMatrix4fv(U.model,false,ID4);gl.uniform3f(U.mul,1,1,1)}
window.MVRIG={makeRig,look,lookKey,animate,paint,SCALE,qx,qy,qm,qv,atkDur:cls=>(CL[cls]&&CL[cls].dur)||.30};
})();

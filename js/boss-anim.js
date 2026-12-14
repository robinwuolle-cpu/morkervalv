/* Mörkervalv · boss-anim
   Fighting-animationer för bossar (Robin 2026-12-14).
   - Raidbossarna i Ärkedemonens sal + Isdrottningens palats får egna
     artikulerade figurer med idle/andning, gång, attack (vindup + slag),
     specialförmåga (arms-up/cast-pose driven av EnemyMotion-cue + vchan),
     träff-reaktion och dödsfall.
   - Dungeonbossar (VD/Urskogen/Valvets djup), världsboss och övriga bossar
     behåller sina figurer men får samma tillståndsanimation som transform:
     andning, gångstuds/lutning, attackutfall med båge, cast-ring + levitation,
     träffknuff, raseri-skakning och dödsfall.
   - Nidhögg är omgjord till röd drake i 16 riktningar (drawNidDragon).
   Ingen mekanik/balans ändras: allt läses från befintliga fält
   (lunge, acd, hit, vchan, rage, hp) och EnemyMotion-cues. */
(function(){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const COL={grav:'#9ad08a',frost:'#9fdcff',sjal:'#c48aff',ark:'#ff5a3a',vakt:'#bfe8ff',vav:'#8fd0ff',drott:'#dff2ff'};

/* ---------- tillstånd per boss ---------- */
function baState(m,tm){
 let s=m._ba;
 if(!s){s=m._ba={px:m.x,py:m.y,pt:tm,spd:0,walk:(m.ph||0),atk:-9,hit:-9,phit:0,wind:0,cast:0,seed:(m.ph||0)*1.7};}
 const dt=clamp(tm-s.pt,0,.1);s.pt=tm;
 const dx=m.x-s.px,dy=m.y-s.py;s.px=m.x;s.py=m.y;
 const inst=dt>0?Math.hypot(dx,dy)/dt:0;
 s.spd=lerp(s.spd,Math.min(inst,420),dt>0?.35:0);
 if(s.spd>14)s.walk+=dt*(3.2+s.spd*.028);
 /* attack: lunge sätts i slaget; vindup läses från acd/raMeleeCd före slaget */
 if(m.lunge>0&&tm-s.atk>.55)s.atk=tm;
 let wind=0;
 try{
  const dP=(typeof P!=='undefined'&&P)?Math.hypot(P.x-m.x,P.y-m.y):999;
  if(m.aggro&&dP<150&&m.acd>0&&m.acd<.42)wind=1-m.acd/.42;
  if(m.ri!=null&&typeof raMeleeCd!=='undefined'&&raMeleeCd[m.ri]>0&&raMeleeCd[m.ri]<.42&&dP<150)wind=Math.max(wind,1-raMeleeCd[m.ri]/.42);
 }catch(e){}
 s.wind=lerp(s.wind,wind,dt>0?.5:1);
 /* specialförmåga: kanalisering eller EnemyMotion-cue (telegraf) */
 let cast=0,kind='';
 if(m.vchan>0||m.chan>0){cast=1;kind='channel';}
 try{
  if(typeof enemyMotion==='function'){const c=enemyMotion(m);
   if(c&&(c[0]==='channel'||c[0]==='area'||c[0]==='line'||c[0]==='heal'||c[0]==='shot')){cast=Math.max(cast,.35+.65*c[1]);kind=c[0];}}
 }catch(e){}
 s.cast=lerp(s.cast,cast,dt>0?.3:1);s.castKind=kind;
 if(m.hit>0&&s.phit<=0)s.hit=tm;
 s.phit=m.hit||0;
 return s;
}
function baPose(m,tm){
 const s=baState(m,tm);
 const L=(typeof faceX==='function'?(faceX(m)<m.x?-1:1):1);
 const atkP=tm-s.atk<.6?clamp((tm-s.atk)/.6,0,1):-1;
 const hitP=tm-s.hit<.35?clamp((tm-s.hit)/.35,0,1):-1;
 const enrage=!!(m.rage||m.enr||(m.mhp>0&&m.hp/m.mhp<.3&&m.hp>0));
 return {s,L,tm,spd:s.spd,moving:s.spd>14,walk:s.walk,wind:s.wind,cast:s.cast,castKind:s.castKind,
  atkP,hitP,enrage,breath:Math.sin(tm*1.9+s.seed),seed:s.seed,
  hpFrac:m.mhp>0?clamp(m.hp/m.mhp,0,1):1};
}
/* slagkurva: 0..0.18 vindup bakåt, 0.18..0.45 slag framåt, sedan återgång */
function strikeCurve(p){
 if(p<0)return 0;
 if(p<.18)return -ease(p/.18);
 if(p<.45)return lerp(-1,1,ease((p-.18)/.27));
 return lerp(1,0,ease((p-.45)/.55));
}

/* ---------- rit-hjälpare, high-end (Robin 2026-12-14: höj grafiken) ----------
   Gradientmaterial, avsmalnande lemmar med rim-ljus, bevel-plattor, aura,
   partiklar och markglöd. Kvalitet följer spelets GQ() (0 låg .. 3 ultra):
   låg = inga partiklar/enkel aura, medel = färre, hög/ultra = fullt. */
function baQ(){try{return typeof GQ==='function'?GQ():2}catch(e){return 2}}
function rgbOf(c){if(!c||c[0]!=='#')return null;let h=c.slice(1);
 if(h.length===3)h=h.split('').map(x=>x+x).join('');
 const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function shade(c,k){const v=rgbOf(c);if(!v)return c;
 const f=x=>Math.max(0,Math.min(255,Math.round(k>0?x+(255-x)*k:x*(1+k))));
 return 'rgb('+f(v[0])+','+f(v[1])+','+f(v[2])+')';}
function rgba(c,a){const v=rgbOf(c);return v?'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')':c;}
/* avsmalnande lem: gradient tvärs över, mörk undersida, ljus rim på ovansidan */
function seg(a,b,w,col){
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
 const nx=-dy/len,ny=dx/len,w1=w*.58,w2=w*.42;
 const pts=[[a[0]+nx*w1,a[1]+ny*w1],[b[0]+nx*w2,b[1]+ny*w2],
            [b[0]-nx*w2,b[1]-ny*w2],[a[0]-nx*w1,a[1]-ny*w1]];
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<4;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath();
 if(rgbOf(col)){const gr=g.createLinearGradient(a[0]+nx*w,a[1]+ny*w,a[0]-nx*w,a[1]-ny*w);
  gr.addColorStop(0,shade(col,.38));gr.addColorStop(.45,col);gr.addColorStop(1,shade(col,-.42));
  g.fillStyle=gr;}else g.fillStyle=col;
 g.fill();g.strokeStyle=OL;g.lineWidth=1.8;g.lineJoin='round';g.stroke();
 /* rim-ljus längs ovankanten */
 g.save();g.globalAlpha=.5;g.strokeStyle=shade(col,.65);g.lineWidth=Math.max(1,w*.14);
 g.lineCap='round';g.beginPath();
 g.moveTo(a[0]+nx*w1*.82,a[1]+ny*w1*.82);g.lineTo(b[0]+nx*w2*.82,b[1]+ny*w2*.82);g.stroke();g.restore();
 /* rundade leder */
 g.beginPath();g.arc(a[0],a[1],w1*.92,0,7);g.fillStyle=shade(col,.12);g.fill();
 g.beginPath();g.arc(b[0],b[1],w2*.92,0,7);g.fillStyle=shade(col,-.05);g.fill();
}
function ball(p,r,col){
 if(rgbOf(col)){const gr=g.createRadialGradient(p[0]-r*.38,p[1]-r*.42,r*.15,p[0],p[1],r*1.05);
  gr.addColorStop(0,shade(col,.55));gr.addColorStop(.55,col);gr.addColorStop(1,shade(col,-.45));
  g.fillStyle=gr;}else g.fillStyle=col;
 g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();
 g.strokeStyle=OL;g.lineWidth=1.8;g.stroke();
 g.save();g.globalAlpha=.55;g.fillStyle='#ffffff';g.beginPath();
 g.ellipse(p[0]-r*.36,p[1]-r*.44,r*.30,r*.17,-.6,0,7);g.fill();g.restore();
}
/* platta med vertikal gradient, bevel-ljus upptill och skugga nedtill */
function poly(pts,col,lw){
 let mn=1e9,mx=-1e9;for(const q of pts){mn=Math.min(mn,q[1]);mx=Math.max(mx,q[1]);}
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath();
 if(rgbOf(col)&&mx>mn){const gr=g.createLinearGradient(0,mn,0,mx);
  gr.addColorStop(0,shade(col,.34));gr.addColorStop(.5,col);gr.addColorStop(1,shade(col,-.40));
  g.fillStyle=gr;}else g.fillStyle=col;
 g.fill();g.strokeStyle=OL;g.lineWidth=lw||2;g.lineJoin='round';g.stroke();
 g.save();g.clip();g.globalAlpha=.35;g.strokeStyle=shade(col,.7);g.lineWidth=2.4;
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]+1.4);
 for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]+1.4);g.stroke();
 g.globalAlpha=.28;g.strokeStyle=shade(col,-.65);
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]-1.4);
 for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]-1.4);g.stroke();g.restore();
}
function joint(p,a,len){return [p[0]+Math.sin(a)*len,p[1]+Math.cos(a)*len];}
function glow(p,r,col,a){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;
 const gr=g.createRadialGradient(p[0],p[1],1,p[0],p[1],r);
 gr.addColorStop(0,rgba(col,1));gr.addColorStop(.45,rgba(col,.45));gr.addColorStop(1,rgba(col,0));
 g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();g.restore();}
/* mjuk markskugga + färgad glödpool (reflektion) under bossen */
function shadow(rx,a,col){
 g.save();
 const gr=g.createRadialGradient(0,3,2,0,3,rx);
 gr.addColorStop(0,'rgba(0,0,0,'+(a==null?.55:a)+')');
 gr.addColorStop(.7,'rgba(0,0,0,'+((a==null?.55:a)*.55)+')');
 gr.addColorStop(1,'rgba(0,0,0,0)');
 g.fillStyle=gr;g.beginPath();g.ellipse(0,3,rx,rx*.36,0,0,7);g.fill();
 if(col&&baQ()>=1){g.globalCompositeOperation='lighter';
  const gr2=g.createRadialGradient(0,3,2,0,3,rx*1.25);
  gr2.addColorStop(0,rgba(col,.30));gr2.addColorStop(1,rgba(col,0));
  g.fillStyle=gr2;g.beginPath();g.ellipse(0,3,rx*1.25,rx*.44,0,0,7);g.fill();}
 g.restore();
}
/* aura bakom figuren: radial glöd + roterande strålar/flammor */
function aura(col,r,tm,power,cy){
 const q=baQ();if(q<1&&power<.5)return;
 const a=.16+.30*power+(power>.5?.12*Math.sin(tm*6):0);
 g.save();g.globalCompositeOperation='lighter';
 const gr=g.createRadialGradient(0,cy,4,0,cy,r);
 gr.addColorStop(0,rgba(col,a));gr.addColorStop(.6,rgba(col,a*.45));gr.addColorStop(1,rgba(col,0));
 g.fillStyle=gr;g.beginPath();g.ellipse(0,cy,r,r*1.12,0,0,7);g.fill();
 if(q>=2){g.globalAlpha=.045+.13*power;g.fillStyle=col;
  for(let i=0;i<9;i++){const ang=tm*.55+i*(Math.PI*2/9);
   const sway=Math.sin(tm*2.4+i*1.7)*.14;
   g.beginPath();g.moveTo(Math.cos(ang)*r*.42,cy+Math.sin(ang)*r*.5);
   g.lineTo(Math.cos(ang+sway)*r*.92,cy+Math.sin(ang+sway)*r*1.04);
   g.lineTo(Math.cos(ang+.30)*r*.42,cy+Math.sin(ang+.30)*r*.5);g.closePath();g.fill();}}
 g.restore();
}
/* deterministiska partiklar runt bossen (glöd/snö/själar), inga allokeringar */
function bossParticles(col,tm,seed,h,power,kind){
 const q=baQ();if(q<1)return;
 const n=q>=3?26:q===2?18:9;
 g.save();g.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){
  const hs=Math.sin(i*127.1+seed*311.7)*43758.5453,fr=hs-Math.floor(hs);
  const sp=.10+fr*.14,u=(tm*sp+fr*7)%1;
  const x=Math.sin(fr*40+tm*(.7+fr)+i)*52*(0.4+fr);
  const y=-u*h*.95+Math.sin(tm*2+i*2.3)*4;
  const al=(1-u)*(.25+.55*power),sz=1.2+fr*2.6*(kind==='soul'?1.7:1);
  g.globalAlpha=al;g.fillStyle=col;
  if(kind==='snow'){g.strokeStyle=col;g.lineWidth=1.1;g.beginPath();
   g.moveTo(x-sz,y);g.lineTo(x+sz,y);g.moveTo(x,y-sz);g.lineTo(x,y+sz);
   g.moveTo(x-sz*.7,y-sz*.7);g.lineTo(x+sz*.7,y+sz*.7);
   g.moveTo(x+sz*.7,y-sz*.7);g.lineTo(x-sz*.7,y+sz*.7);g.stroke();}
  else{g.beginPath();g.arc(x,y,sz,0,7);g.fill();
   if(kind==='soul'){g.globalAlpha=al*.5;g.beginPath();
    g.ellipse(x,y+sz*2.2,sz*.7,sz*1.8,0,0,7);g.fill();}}
 }
 g.restore();
}
/* fasetter/linjer på en yta (is, klänning, vinge) */
function facets(pts,col,n,seed){
 g.save();g.globalAlpha=.35;g.strokeStyle=col;g.lineWidth=1.3;
 for(let i=0;i<n;i++){const a=pts[i%pts.length],b=pts[(i+2)%pts.length];
  g.beginPath();g.moveTo(a[0],a[1]);
  g.quadraticCurveTo((a[0]+b[0])/2+Math.sin(seed+i*2.1)*7,(a[1]+b[1])/2,a[0]*.3+b[0]*.7,b[1]);g.stroke();}
 g.restore();
}
function gem(p,r,col,tm){
 glow(p,r*3.2,col,.55+.25*Math.sin(tm*4));
 poly([[p[0],p[1]-r],[p[0]+r*.75,p[1]],[p[0],p[1]+r],[p[0]-r*.75,p[1]]],col,1.2);
 g.save();g.globalAlpha=.8;g.fillStyle='#fff';g.beginPath();
 g.arc(p[0]-r*.25,p[1]-r*.3,r*.22,0,7);g.fill();g.restore();
}
function castRing(r,col,tm,power){
 if(power<=.03)return;
 g.save();g.globalCompositeOperation='lighter';
 glow([0,2],r*1.15,col,.30*power);
 g.globalAlpha=.35+.6*power;g.strokeStyle=col;g.lineWidth=3;
 g.beginPath();g.ellipse(0,2,r,r*.36,0,0,7);g.stroke();
 g.lineWidth=1.6;g.beginPath();g.ellipse(0,2,r*.72,r*.26,0,0,7);g.stroke();
 g.lineWidth=1.2;g.globalAlpha*=.7;
 g.beginPath();g.ellipse(0,2,r*.45,r*.16,0,0,7);g.stroke();
 for(let i=0;i<12;i++){const a=tm*1.6+i*Math.PI/6,x=Math.cos(a)*r,y=2+Math.sin(a)*r*.36;
  g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.fillStyle=i%3?'#ffffff':col;
  g.globalAlpha=.5+.5*power;g.fillRect(-2.6,-2.6,5.2,5.2);g.restore();}
 for(let i=0;i<16;i++){const a=-tm*1.1+i*Math.PI/8;
  g.save();g.globalAlpha=.55*power;g.strokeStyle=col;g.lineWidth=1.6;
  g.beginPath();g.moveTo(Math.cos(a)*r*.8,2+Math.sin(a)*r*.29);
  g.lineTo(Math.cos(a)*r*.92,2+Math.sin(a)*r*.33);g.stroke();g.restore();}
 g.restore();
}
function swoosh(cx,cy,r,a0,a1,col,power){
 if(power<=.03)return;
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 for(let i=0;i<4;i++){const f=i/3;
  g.globalAlpha=.30*power*(1-f*.7);g.strokeStyle=i===0?'#ffffff':col;
  g.lineWidth=r*(.11-f*.055);
  g.beginPath();g.arc(cx,cy,r*(1-f*.05),a0+(a1-a0)*f*.35,a1);g.stroke();}
 g.globalAlpha=.8*power;g.fillStyle='#ffffff';
 g.beginPath();g.arc(cx+Math.cos(a1)*r,cy+Math.sin(a1)*r,r*.045,0,7);g.fill();
 g.restore();
}

/* Gemensam humanoid rigg. o: {h:höjd, lean, bob, armF,elbF,armB,elbB, legSwing, crouch, headTilt, float} */
function rig(o){
 const h=o.h,hipY=-h*.47+o.crouch*8+(o.float||0),bob=o.bob||0;
 const hip=[o.lean*6,hipY+bob];
 const chest=[hip[0]+o.lean*h*.16,hip[1]-h*.31];
 const neck=[chest[0]+o.lean*h*.05,chest[1]-h*.10];
 const head=[neck[0]+(o.headTilt||0)*6,neck[1]-h*.10];
 const shF=[chest[0]+h*.045,chest[1]+h*.02],shB=[chest[0]-h*.045,chest[1]+h*.02];
 const elbF=joint(shF,o.armF,h*.21),handF=joint(elbF,o.armF+o.elbF,h*.20);
 const elbB=joint(shB,o.armB,h*.21),handB=joint(elbB,o.armB+o.elbB,h*.20);
 const sw=o.legSwing||0;
 const kneeF=joint([hip[0]+3,hip[1]],sw-.25,h*.26),footF=joint(kneeF,sw*.6+.15,h*.26);
 const kneeB=joint([hip[0]-3,hip[1]],-sw-.25,h*.26),footB=joint(kneeB,-sw*.6+.15,h*.26);
 return {hip,chest,neck,head,shF,shB,elbF,handF,elbB,handB,kneeF,footF,kneeB,footB,h};
}
function poseAngles(P,base){
 /* base: {armF,elbF,armB,elbB} viloläge. Returnerar vinklar för riggen. */
 const sc=strikeCurve(P.atkP);
 const wind=P.atkP>=0?0:P.wind;
 let armF=base.armF,elbF=base.elbF,armB=base.armB,elbB=base.elbB;
 let lean=base.lean||0,crouch=0,bob=0,float=0,legSwing=0,headTilt=0;
 if(P.moving){legSwing=Math.sin(P.walk)*.75;bob=-Math.abs(Math.sin(P.walk))*4;lean+=.14;
  armF+=Math.sin(P.walk)*.45;armB-=Math.sin(P.walk)*.45;}
 else{bob=P.breath*1.6;armF+=Math.sin(P.tm*1.9+P.seed)*.06;armB-=Math.sin(P.tm*1.9+P.seed)*.06;}
 if(wind>0){armF=lerp(armF,2.75,ease(wind));elbF=lerp(elbF,-.5,ease(wind));lean-= .16*wind;crouch=wind*.6;headTilt=-wind*.5;}
 if(P.atkP>=0){
  if(sc<0){armF=lerp(armF,2.75,-sc);elbF=lerp(elbF,-.5,-sc);lean+=.16*sc;crouch=-sc*.6;}
  else{armF=lerp(2.75,.15,ease(sc));elbF=lerp(-.5,.25,ease(sc));lean+=.30*sc;crouch=(1-sc)*.3;bob-=sc*2;}
  armB=lerp(armB,-.7,Math.abs(sc));headTilt=sc*.6;
 }
 if(P.cast>.03){const c=ease(P.cast);
  armF=lerp(armF,2.9,c);elbF=lerp(elbF,-.35,c);
  armB=lerp(armB,2.55,c);elbB=lerp(elbB,-.5,c);
  lean-=.10*c;float=-7*c;headTilt=-.7*c;crouch=0;}
 if(P.hitP>=0){const hp=Math.sin(Math.PI*P.hitP);
  lean-=.22*hp;headTilt-=hp;armF+=hp*.8;armB-=hp*.8;bob+=hp*2;}
 if(P.enrage){lean+=Math.sin(P.tm*13)*.02;bob+=Math.sin(P.tm*17)*.8;}
 return {armF,elbF,armB,elbB,lean,crouch,bob,float,legSwing,headTilt,sc};
}
function cape(R,col,tm,windAmt,len,wid){
 const sway=Math.sin(tm*2.2)*4+(windAmt||0)*10;
 const pts=[[R.chest[0]-6,R.chest[1]-4],[R.chest[0]+4,R.chest[1]-2],
  [R.hip[0]-wid-sway,R.hip[1]+len*.55],[R.hip[0]-wid*.4-sway*.6,R.hip[1]+len],
  [R.hip[0]+2,R.hip[1]+len*.8]];
 poly(pts,col,2);
 g.save();g.clip(); /* veck: ljusa/mörka band som följer sway */
 for(let i=0;i<4;i++){const u=i/3;
  g.globalAlpha=.20;g.strokeStyle=i%2?'#ffffff':'#000000';g.lineWidth=5;
  g.beginPath();g.moveTo(lerp(R.chest[0]-4,R.chest[0]+2,u),R.chest[1]);
  g.quadraticCurveTo(R.hip[0]-wid*(1-u)*.8-sway*.7,R.hip[1]+len*.5,
   lerp(R.hip[0]-wid*.4-sway*.6,R.hip[0]+2,u),R.hip[1]+len*(.8+u*.2));g.stroke();}
 g.restore();
 g.save();g.globalAlpha=.65;g.strokeStyle=shade(col,.55);g.lineWidth=2.2;
 g.beginPath();g.moveTo(pts[2][0],pts[2][1]);g.lineTo(pts[3][0],pts[3][1]);g.lineTo(pts[4][0],pts[4][1]);g.stroke();g.restore();
}
function sword(hand,ang,len,col,guard){
 const tip=joint(hand,ang,len),base=joint(hand,ang,8);
 const perp0=ang+Math.PI/2;
 poly([[base[0]+Math.sin(perp0)*3.4,base[1]+Math.cos(perp0)*3.4],
  [joint(hand,ang,len*.82)[0]+Math.sin(perp0)*2.6,joint(hand,ang,len*.82)[1]+Math.cos(perp0)*2.6],tip,
  [joint(hand,ang,len*.82)[0]-Math.sin(perp0)*2.6,joint(hand,ang,len*.82)[1]-Math.cos(perp0)*2.6],
  [base[0]-Math.sin(perp0)*3.4,base[1]-Math.cos(perp0)*3.4]],col,1.6);
 g.save();g.globalAlpha=.75;g.strokeStyle=shade(col,.7);g.lineWidth=1.6;
 g.beginPath();g.moveTo(base[0],base[1]);g.lineTo(joint(hand,ang,len*.9)[0],joint(hand,ang,len*.9)[1]);g.stroke();
 g.globalAlpha=.9;g.strokeStyle='#ffffff';g.lineWidth=1.1;
 g.beginPath();g.moveTo(base[0]+Math.sin(perp0)*3,base[1]+Math.cos(perp0)*3);
 g.lineTo(tip[0],tip[1]);g.stroke();g.restore();
 seg(base,tip,1.2,col);
 const perp=ang+Math.PI/2;
 seg(joint(hand,perp,0),[hand[0]+Math.sin(perp)*11,hand[1]+Math.cos(perp)*11],4,guard);
 seg([hand[0]-Math.sin(perp)*11,hand[1]-Math.cos(perp)*11],hand,4,guard);
 ball(joint(hand,ang+Math.PI,7),4.5,guard);gem(hand,3.4,'#9ad08a',0);
 return tip;
}
function axe(hand,ang,len,haft,blade){
 const tip=joint(hand,ang,len);
 seg(joint(hand,ang+Math.PI,10),tip,5,haft);
 const p=ang+Math.PI/2;
 poly([[tip[0],tip[1]-20],[tip[0]+Math.sin(p)*34,tip[1]+Math.cos(p)*34-12],
  [tip[0]+Math.sin(p)*38,tip[1]+Math.cos(p)*38+18],[tip[0],tip[1]+22]],blade,2);
 poly([[tip[0],tip[1]-12],[tip[0]-Math.sin(p)*18,tip[1]-Math.cos(p)*18-4],
  [tip[0]-Math.sin(p)*20,tip[1]-Math.cos(p)*20+10],[tip[0],tip[1]+14]],blade,2);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.8;
 g.strokeStyle='#ffb37a';g.lineWidth=2.4;g.beginPath();
 g.moveTo(tip[0]+Math.sin(p)*34,tip[1]+Math.cos(p)*34-12);
 g.quadraticCurveTo(tip[0]+Math.sin(p)*44,tip[1]+Math.cos(p)*44+3,
  tip[0]+Math.sin(p)*38,tip[1]+Math.cos(p)*38+18);g.stroke();
 g.strokeStyle='#ff8a3a';g.lineWidth=1.8;
 for(let i=0;i<3;i++){const rx=tip[0]+Math.sin(p)*(14+i*7),ry=tip[1]+Math.cos(p)*(14+i*7)-6+i*8;
  g.beginPath();g.moveTo(rx,ry);g.lineTo(rx+5,ry+6);g.lineTo(rx,ry+12);g.stroke();}
 g.restore();gem(tip,4,'#ff5a3a',0);
 return tip;
}
function staff(hand,ang,len,wood,orb,tm,power){
 const tip=joint(hand,ang,len);
 seg(joint(hand,ang+Math.PI,26),tip,4.5,wood);
 glow(tip,26+20*power,orb,.4+.55*power);
 gem(tip,8+2.5*power,orb,tm);
 for(let i=0;i<3;i++){const a=tm*2.6+i*2.1;
  ball([tip[0]+Math.cos(a)*17,tip[1]+Math.sin(a)*17],2.4,'#ffffff');}
 g.save();g.strokeStyle=orb;g.lineWidth=2;g.globalAlpha=.8;
 g.beginPath();g.arc(tip[0],tip[1],12+3*Math.sin(tm*4),tm*2,tm*2+4.2);g.stroke();g.restore();
 return tip;
}

/* ---------- de sju raidbossarna ---------- */
function drawGrav(m,P){
 const k=clamp(m.r/46,.55,1.15),h=168,fl=m.hit>0;
 const A=poseAngles(P,{armF:.55,elbF:-.7,armB:-.25,elbB:-.9,lean:.05});
 g.save();shadow(46*k,null,COL.grav);castRing(58*k,COL.grav,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.grav,86,P.tm,P.cast+P.enrage*.5,-88);bossParticles(COL.grav,P.tm,P.seed,180,P.cast,'soul');
 const bone=fl?'#ffffff':'#e8e1cf',dark=fl?'#fff':'#4a5548',armor=fl?'#fff':'#6a7a68';
 const R=rig(Object.assign({h},A));
 cape(R,fl?'#fff':'#22301f',P.tm,P.moving?.6:0,86,30);
 /* ben */
 seg([R.hip[0]-3,R.hip[1]],R.kneeB,12,dark);seg(R.kneeB,R.footB,9,bone);
 seg([R.hip[0]+3,R.hip[1]],R.kneeF,12,dark);seg(R.kneeF,R.footF,9,bone);
 poly([[R.footF[0]-4,R.footF[1]],[R.footF[0]+13,R.footF[1]],[R.footF[0]+10,R.footF[1]-6],[R.footF[0]-4,R.footF[1]-6]],dark);
 poly([[R.footB[0]-4,R.footB[1]],[R.footB[0]+13,R.footB[1]],[R.footB[0]+10,R.footB[1]-6],[R.footB[0]-4,R.footB[1]-6]],dark);
 /* bakre arm + sköld */
 seg(R.shB,R.elbB,12,armor);seg(R.elbB,R.handB,9,bone);
 g.save();g.translate(R.handB[0],R.handB[1]);g.rotate(.15+A.lean);
 poly([[-4,-34],[22,-28],[24,8],[10,36],[-6,22],[-10,-12]],fl?'#fff':'#54624e');
 poly([[0,-26],[17,-21],[18,6],[9,27],[-2,16],[-5,-10]],fl?'#fff':'#77876f',1.5);
 ball([8,-2],6,'#d9a441');
 g.save();g.strokeStyle=COL.grav;g.lineWidth=1.8;g.globalAlpha=.85;
 g.beginPath();g.arc(8,-2,12,0,7);g.stroke();
 for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();
  g.moveTo(8+Math.cos(a)*12,-2+Math.sin(a)*12);g.lineTo(8+Math.cos(a)*17,-2+Math.sin(a)*17);g.stroke();}
 g.restore();g.restore();
 /* kedja från axeln till skölden */
 g.save();g.strokeStyle='#8a8f96';g.lineWidth=2;
 for(let i=0;i<7;i++){const u=i/6,x=lerp(R.shB[0],R.handB[0],u),y=lerp(R.shB[1],R.handB[1],u)+Math.sin(u*Math.PI)*9;
  g.beginPath();g.ellipse(x,y,3.4,2.2,u*3,0,7);g.stroke();}g.restore();
 /* torso: rustning + revben */
 poly([[R.hip[0]-15,R.hip[1]+4],[R.hip[0]+15,R.hip[1]+4],[R.chest[0]+17,R.chest[1]-8],[R.chest[0]-15,R.chest[1]-8]],armor);
 for(let i=0;i<3;i++){const y=R.chest[1]+6+i*11;g.strokeStyle=bone;g.lineWidth=3.4;g.beginPath();
  g.moveTo(R.chest[0]-11,y);g.quadraticCurveTo(R.chest[0]+2,y+6,R.chest[0]+13,y-2);g.stroke();}
 ball([R.chest[0]+2,R.chest[1]+8],5,COL.grav);glow([R.chest[0]+2,R.chest[1]+8],20,COL.grav,.5);
 /* axelskydd */
 ball(R.shB,12,armor);ball(R.shF,13,armor);
 poly([[R.shF[0]-4,R.shF[1]-12],[R.shF[0]+8,R.shF[1]-24],[R.shF[0]+13,R.shF[1]-8]],'#d9a441');
 /* främre arm + svärd */
 seg(R.shF,R.elbF,13,armor);seg(R.elbF,R.handF,9,bone);
 const wang=A.armF+A.elbF+2.55;
 sword(R.handF,wang,86,fl?'#fff':'#cfd8dc','#d9a441');
 if(P.atkP>=.18&&P.atkP<.6)swoosh(R.chest[0]+10,R.chest[1]+6,96,-1.9,.7,COL.grav,Math.sin(Math.PI*(P.atkP-.18)/.42));
 ball(R.handF,6,bone);
 /* huvud + krona */
 ball(R.head,18,bone);
 poly([[R.head[0]+4,R.head[1]+8],[R.head[0]+14,R.head[1]+10],[R.head[0]+12,R.head[1]+17],[R.head[0]+2,R.head[1]+15]],bone,1.5);
 g.fillStyle='#10160f';g.beginPath();g.ellipse(R.head[0]+7,R.head[1]-2,4,5,0,0,7);g.fill();
 glow([R.head[0]+7,R.head[1]-2],11,COL.grav,.85);ball([R.head[0]+7,R.head[1]-2],2.2,'#d8ffb0');
 g.strokeStyle='#10160f';g.lineWidth=1.6;for(let i=0;i<3;i++){g.beginPath();
  g.moveTo(R.head[0]+6+i*4,R.head[1]+11);g.lineTo(R.head[0]+6+i*4,R.head[1]+16);g.stroke();}
 poly([[R.head[0]-14,R.head[1]-9],[R.head[0]-11,R.head[1]-27],[R.head[0]-3,R.head[1]-15],
  [R.head[0]+3,R.head[1]-31],[R.head[0]+9,R.head[1]-15],[R.head[0]+15,R.head[1]-25],[R.head[0]+15,R.head[1]-8]],'#d9a441');
 gem([R.head[0]+3,R.head[1]-18],4,COL.grav,P.tm);
 gem([R.head[0]-9,R.head[1]-13],2.8,'#d9a441',P.tm);gem([R.head[0]+13,R.head[1]-13],2.8,'#d9a441',P.tm);
 /* glödande sprickor i rustningen */
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle=COL.grav;g.lineWidth=1.7;g.globalAlpha=.8;
 g.beginPath();g.moveTo(R.chest[0]-9,R.chest[1]-4);g.lineTo(R.chest[0]-3,R.chest[1]+8);
 g.lineTo(R.chest[0]-8,R.chest[1]+20);g.stroke();g.restore();
 if(P.cast>.03)for(let i=0;i<3;i++){const a=P.tm*2.4+i*2.1;
  glow([Math.cos(a)*52,-70+Math.sin(a*1.3)*26],16,COL.grav,.7*P.cast);}
 g.restore();
}
function drawFrostQueen(m,P){
 const k=clamp(m.r/46,.55,1.15),h=172,fl=m.hit>0;
 const A=poseAngles(P,{armF:.8,elbF:-.5,armB:-.5,elbB:-.7,lean:-.02});
 A.float-=10+Math.sin(P.tm*1.7+P.seed)*4;A.legSwing=0;
 g.save();shadow(42*k,.32,COL.frost);castRing(56*k,COL.frost,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.frost,84,P.tm,P.cast,-92);bossParticles('#dff2ff',P.tm,P.seed,190,P.cast,'snow');
 const ice=fl?'#fff':'#bfe8ff',deep=fl?'#fff':'#5a8fc0',pale=fl?'#fff':'#eaf7ff';
 const R=rig(Object.assign({h},A));
 /* klänning / spökhem */
 g.save();g.globalAlpha=.92;
 const hem=[];for(let i=0;i<=6;i++){const u=i/6;hem.push([lerp(-40,42,u),-6-Math.sin(u*Math.PI)*8+Math.sin(P.tm*2.6+i*1.4)*5+A.float]);}
 poly([[R.chest[0]-14,R.chest[1]-6],[R.chest[0]+15,R.chest[1]-6],[R.hip[0]+24,R.hip[1]+16]]
  .concat(hem.slice().reverse()).concat([[R.hip[0]-24,R.hip[1]+16]]),ice);
 g.globalAlpha=.5;poly([[R.chest[0]-6,R.chest[1]],[R.chest[0]+9,R.chest[1]],[R.hip[0]+14,R.hip[1]+30],[R.hip[0]-10,R.hip[1]+30]],pale,1);
 g.restore();
 /* bakre arm */
 seg(R.shB,R.elbB,11,deep);seg(R.elbB,R.handB,8,pale);ball(R.handB,5,pale);
 /* torso */
 poly([[R.hip[0]-13,R.hip[1]+6],[R.hip[0]+13,R.hip[1]+6],[R.chest[0]+14,R.chest[1]-10],[R.chest[0]-13,R.chest[1]-10]],deep);
 poly([[R.chest[0]-13,R.chest[1]-10],[R.chest[0]+14,R.chest[1]-10],[R.chest[0]+6,R.chest[1]+16],[R.chest[0]-6,R.chest[1]+16]],ice,1.5);
 gem([R.chest[0]+1,R.chest[1]+2],6,COL.frost,P.tm);
 facets([[R.chest[0]-14,R.chest[1]],[R.chest[0]+15,R.chest[1]],[R.hip[0]+24,R.hip[1]+40],[R.hip[0]-24,R.hip[1]+40]],'#ffffff',6,P.seed);
 for(let i=0;i<4;i++){const a=P.tm*1.3+i*Math.PI/2;
  gem([Math.cos(a)*46,-96+Math.sin(a*1.4)*34],4.5,COL.frost,P.tm+i);}
 /* främre arm + stav */
 seg(R.shF,R.elbF,11,deep);seg(R.elbF,R.handF,8,pale);
 staff(R.handF,A.armF+A.elbF+2.9,96,'#7ab8e8',COL.frost,P.tm,P.cast);
 ball(R.handF,5,pale);
 if(P.atkP>=.18&&P.atkP<.6)swoosh(R.chest[0]+8,R.chest[1],92,-2,.6,COL.frost,Math.sin(Math.PI*(P.atkP-.18)/.42));
 /* hår + huvud + iskrona */
 poly([[R.head[0]-13,R.head[1]-8],[R.head[0]-20,R.head[1]+44+Math.sin(P.tm*2)*4],[R.head[0]-6,R.head[1]+30],
  [R.head[0]-4,R.head[1]-12]],pale,1.5);
 ball(R.head,17,pale);
 g.fillStyle='#1a3a5a';g.beginPath();g.ellipse(R.head[0]+6,R.head[1]-1,2.6,3.6,0,0,7);g.fill();
 glow([R.head[0]+6,R.head[1]-1],10,COL.frost,.8);
 for(let i=-2;i<=2;i++)poly([[R.head[0]+i*7-3,R.head[1]-11],[R.head[0]+i*7,R.head[1]-26-Math.abs(2-Math.abs(i))*5],
  [R.head[0]+i*7+3,R.head[1]-11]],ice,1.5);
 if(P.cast>.03||P.moving)for(let i=0;i<5;i++){const u=((P.tm*.5+i*.2)%1);
  g.save();g.globalAlpha=(1-u)*.8;g.fillStyle='#eaf7ff';
  g.beginPath();g.arc(Math.sin(i*7+P.tm)*40,-20-u*90,2.4,0,7);g.fill();g.restore();}
 g.restore();
}
function drawSoul(m,P){
 const k=clamp(m.r/46,.55,1.15),h=170,fl=m.hit>0;
 const A=poseAngles(P,{armF:.9,elbF:-.3,armB:-.7,elbB:-.4,lean:.08});
 A.float-=12+Math.sin(P.tm*1.5+P.seed)*5;A.legSwing=0;
 g.save();shadow(44*k,.36,COL.sjal);castRing(60*k,COL.sjal,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.sjal,92,P.tm,.35+P.cast,-90);bossParticles(COL.sjal,P.tm,P.seed,190,.4+P.cast,'soul');
 const body=fl?'#fff':'#54357e',dark=fl?'#fff':'#2c1a47',glowC=COL.sjal;
 const R=rig(Object.assign({h},A));
 /* trasig mantel */
 const hem=[];for(let i=0;i<=7;i++){const u=i/7;
  hem.push([lerp(-44,40,u),-4-Math.abs(Math.sin(u*Math.PI*3.5))*22+Math.sin(P.tm*3+i*1.7)*6+A.float]);}
 poly([[R.chest[0]-18,R.chest[1]-12],[R.chest[0]+17,R.chest[1]-10],[R.hip[0]+26,R.hip[1]+18]]
  .concat(hem.slice().reverse()).concat([[R.hip[0]-26,R.hip[1]+18]]),dark);
 /* tentakelarmar */
 const tent=(sh,hand,ph)=>{
  g.lineCap='round';
  for(const [w,col] of [[16,OL],[12,body]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();
   g.moveTo(sh[0],sh[1]);
   g.quadraticCurveTo((sh[0]+hand[0])/2+Math.sin(P.tm*3+ph)*12,(sh[1]+hand[1])/2+14,hand[0],hand[1]);g.stroke();}
  for(let i=-1;i<=1;i++){const tip=[hand[0]+14+Math.sin(P.tm*5+ph+i)*5,hand[1]+i*11+Math.cos(P.tm*4+ph+i)*4];
   seg(hand,tip,4,body);ball(tip,3,glowC);}
 };
 tent(R.shB,R.handB,2.2);
 /* torso */
 poly([[R.hip[0]-15,R.hip[1]+8],[R.hip[0]+15,R.hip[1]+8],[R.chest[0]+17,R.chest[1]-12],[R.chest[0]-16,R.chest[1]-12]],body);
 glow([R.chest[0]+2,R.chest[1]+10],26,glowC,.55+.25*Math.sin(P.tm*3));
 ball([R.chest[0]+2,R.chest[1]+10],6,'#e6d0ff');
 tent(R.shF,R.handF,0);
 if(P.atkP>=.18&&P.atkP<.6)swoosh(R.chest[0]+6,R.chest[1]+4,100,-2,.8,glowC,Math.sin(Math.PI*(P.atkP-.18)/.42));
 /* huva + ansikte */
 poly([[R.head[0]-17,R.head[1]+12],[R.head[0]-14,R.head[1]-16],[R.head[0]+6,R.head[1]-24],
  [R.head[0]+19,R.head[1]-6],[R.head[0]+15,R.head[1]+14],[R.head[0]+2,R.head[1]+6]],dark);
 g.fillStyle='#0a0616';g.beginPath();g.ellipse(R.head[0]+5,R.head[1]+1,10,12,0,0,7);g.fill();
 glow([R.head[0]+9,R.head[1]-3],12,glowC,.9);ball([R.head[0]+9,R.head[1]-3],2.6,'#f0e0ff');
 ball([R.head[0]+1,R.head[1]-3],2,'#c48aff');
 const mouth=P.cast>.2||P.atkP>=0?1:.4;
 g.save();g.globalAlpha=.85;g.fillStyle=glowC;g.beginPath();
 g.ellipse(R.head[0]+8,R.head[1]+8,3.4,5.5*mouth,0,0,7);g.fill();g.restore();
 /* rök som rullar ut under manteln */
 if(baQ()>=1)for(let i=0;i<5;i++){const u=((P.tm*.22+i*.2)%1);
  glow([Math.sin(i*2.4+P.tm)*34*(0.5+u),-8-u*26],20+u*22,COL.sjal,.20*(1-u));}
 g.save();g.strokeStyle='#9a8ab8';g.lineWidth=2;
 for(let i=0;i<6;i++){const u=i/5;g.beginPath();
  g.ellipse(lerp(R.chest[0]-13,R.hip[0]+12,u),lerp(R.chest[1]+2,R.hip[1]+16,u)+Math.sin(u*Math.PI)*7,3.2,2.1,u*3,0,7);g.stroke();}
 g.restore();
 /* kretsande själar */
 const n=P.cast>.03?5:3;
 for(let i=0;i<n;i++){const a=P.tm*(1.1+P.cast)+i*(6.28/n);
  const p=[Math.cos(a)*56,-86+Math.sin(a*1.7)*30];
  glow(p,15,glowC,.65);ball(p,4.2,'#e6d0ff');
  g.save();g.globalAlpha=.5;g.strokeStyle=glowC;g.lineWidth=3;g.beginPath();
  g.moveTo(p[0],p[1]+4);g.quadraticCurveTo(p[0]-Math.cos(a)*12,p[1]+14,p[0]-Math.cos(a)*20,p[1]+24);g.stroke();g.restore();}
 g.restore();
}
function drawArch(m,P){
 const k=clamp(m.r/46,.55,1.2),h=182,fl=m.hit>0;
 const A=poseAngles(P,{armF:.5,elbF:-.8,armB:-.35,elbB:-1,lean:.06});
 g.save();shadow(52*k,null,COL.ark);castRing(64*k,COL.ark,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.ark,104,P.tm,.3+P.cast+P.enrage*.5,-96);bossParticles('#ff8a3a',P.tm,P.seed,205,.35+P.cast,'ember');
 const skin=fl?'#fff':'#b3122a',dark=fl?'#fff':'#5a0710',horn='#e8d8b0';
 const R=rig(Object.assign({h},A));
 /* vingar */
 const flap=Math.sin(P.tm*(P.cast>.03?5:2.2)+P.seed)*(P.cast>.03?.5:.22)+(P.atkP>=0?.3:0);
 for(const sd of [-1,1]){const root=[R.chest[0]-4,R.chest[1]-14];
  const tip=[root[0]-58*1+sd*8,root[1]-72-flap*36],mid=[root[0]-30,root[1]-34-flap*18];
  g.save();g.globalAlpha=sd<0?.75:.95;
  poly([root,mid,tip,[root[0]-46,root[1]-6-flap*10],[root[0]-30,root[1]+16],[root[0]-12,root[1]+2]],dark);
  g.strokeStyle=skin;g.lineWidth=3;g.beginPath();g.moveTo(root[0],root[1]);
  g.quadraticCurveTo(mid[0],mid[1],tip[0],tip[1]);g.stroke();
  g.globalAlpha*=.65;g.lineWidth=2;
  for(let i=1;i<=3;i++){g.beginPath();g.moveTo(root[0],root[1]);
   g.quadraticCurveTo(mid[0]-i*4,mid[1]+i*13,root[0]-46+i*7,root[1]-6-flap*10+i*11);g.stroke();}
  g.restore();}
 /* svans */
 g.lineCap='round';
 for(const [w,col] of [[11,OL],[7,dark]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();
  g.moveTo(R.hip[0]-8,R.hip[1]+4);
  g.quadraticCurveTo(R.hip[0]-52,R.hip[1]+16+Math.sin(P.tm*2.4)*7,R.hip[0]-66,R.hip[1]-22+Math.sin(P.tm*2.4+1)*9);g.stroke();}
 poly([[R.hip[0]-66,R.hip[1]-30+Math.sin(P.tm*2.4+1)*9],[R.hip[0]-54,R.hip[1]-16+Math.sin(P.tm*2.4+1)*9],
  [R.hip[0]-74,R.hip[1]-12+Math.sin(P.tm*2.4+1)*9]],dark);
 /* ben + hovar */
 seg([R.hip[0]-4,R.hip[1]],R.kneeB,13,dark);seg(R.kneeB,R.footB,10,skin);
 seg([R.hip[0]+4,R.hip[1]],R.kneeF,13,dark);seg(R.kneeF,R.footF,10,skin);
 poly([[R.footF[0]-5,R.footF[1]],[R.footF[0]+15,R.footF[1]],[R.footF[0]+8,R.footF[1]-8],[R.footF[0]-5,R.footF[1]-7]],horn);
 poly([[R.footB[0]-5,R.footB[1]],[R.footB[0]+15,R.footB[1]],[R.footB[0]+8,R.footB[1]-8],[R.footB[0]-5,R.footB[1]-7]],horn);
 /* bakre arm med klor */
 seg(R.shB,R.elbB,13,dark);seg(R.elbB,R.handB,10,skin);
 for(let i=-1;i<=1;i++)seg(R.handB,[R.handB[0]+13,R.handB[1]+i*8],3.6,horn);
 /* torso */
 poly([[R.hip[0]-17,R.hip[1]+6],[R.hip[0]+17,R.hip[1]+6],[R.chest[0]+21,R.chest[1]-12],[R.chest[0]-19,R.chest[1]-12]],skin);
 poly([[R.chest[0]-19,R.chest[1]-12],[R.chest[0]+21,R.chest[1]-12],[R.chest[0]+12,R.chest[1]+18],[R.chest[0]-10,R.chest[1]+18]],dark,1.5);
 poly([[R.hip[0]-17,R.hip[1]-8],[R.hip[0]+17,R.hip[1]-8],[R.hip[0]+15,R.hip[1]+8],[R.hip[0]-15,R.hip[1]+8]],'#2a1a12',1.5);
 ball([R.hip[0]+1,R.hip[1]],6,'#d9a441');
 g.strokeStyle=dark;g.lineWidth=3;g.beginPath();g.arc(R.chest[0]+8,R.chest[1]+2,11,.2,2.4);g.stroke();
 g.beginPath();g.arc(R.chest[0]-9,R.chest[1]+2,10,.6,2.8);g.stroke();
 g.strokeStyle='#ff8a3a';g.lineWidth=2.4;g.save();g.shadowColor='#ff5a1e';g.shadowBlur=8;
 g.beginPath();g.moveTo(R.chest[0]-6,R.chest[1]-4);g.lineTo(R.chest[0]+2,R.chest[1]+8);
 g.lineTo(R.chest[0]-2,R.chest[1]+20);g.lineTo(R.chest[0]+7,R.chest[1]+30);g.stroke();g.restore();
 /* muskler + fler lavalinjer */
 g.save();g.strokeStyle=shade(skin,-.35);g.lineWidth=2.6;g.globalAlpha=.8;
 g.beginPath();g.arc(R.chest[0]+11,R.chest[1]+4,8,.3,2.2);g.stroke();
 g.beginPath();g.arc(R.hip[0]+2,R.hip[1]-16,9,.2,2.6);g.stroke();g.restore();
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffab4d';g.lineWidth=2;g.globalAlpha=.85;
 g.beginPath();g.moveTo(R.chest[0]+13,R.chest[1]-8);g.lineTo(R.chest[0]+8,R.chest[1]+6);
 g.lineTo(R.chest[0]+14,R.chest[1]+22);g.stroke();g.restore();
 ball(R.shB,14,dark);ball(R.shF,15,dark);
 for(const sh of [R.shB,R.shF])poly([[sh[0]-5,sh[1]-12],[sh[0]+4,sh[1]-27],[sh[0]+12,sh[1]-9]],horn);
 /* främre arm + yxa */
 seg(R.shF,R.elbF,14,dark);seg(R.elbF,R.handF,11,skin);
 axe(R.handF,A.armF+A.elbF+2.7,98,'#3a2418',fl?'#fff':'#aab6c4');
 if(P.atkP>=.18&&P.atkP<.6)swoosh(R.chest[0]+10,R.chest[1]+4,112,-2,.75,COL.ark,Math.sin(Math.PI*(P.atkP-.18)/.42));
 ball(R.handF,7,skin);
 /* huvud + horn */
 ball(R.head,19,skin);
 poly([[R.head[0]-8,R.head[1]-10],[R.head[0]-26,R.head[1]-34],[R.head[0]-2,R.head[1]-16]],horn);
 poly([[R.head[0]+8,R.head[1]-12],[R.head[0]+22,R.head[1]-38],[R.head[0]+15,R.head[1]-10]],horn);
 poly([[R.head[0]+8,R.head[1]+9],[R.head[0]+18,R.head[1]+11],[R.head[0]+15,R.head[1]+18],[R.head[0]+5,R.head[1]+16]],dark,1.5);
 glow([R.head[0]+8,R.head[1]-2],13,'#ff8a1e',.95);ball([R.head[0]+8,R.head[1]-2],2.8,'#ffd34d');
 g.fillStyle='#fff';for(let i=0;i<3;i++)poly([[R.head[0]+9+i*5,R.head[1]+11],[R.head[0]+11+i*5,R.head[1]+17],
  [R.head[0]+13+i*5,R.head[1]+11]],'#fff',.8);
 if(P.cast>.03)glow([R.chest[0]+4,R.chest[1]-6],54,COL.ark,.4*P.cast);
 g.restore();
}
function drawFrostWolf(m,P){
 const k=clamp(m.r/21,.7,1.6),fl=m.hit>0;
 g.save();shadow(52*k,null,COL.vakt);castRing(58*k,COL.vakt,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.vakt,76,P.tm,P.cast,-52);bossParticles('#dff2ff',P.tm,P.seed,110,P.cast,'snow');
 const fur=fl?'#fff':'#dfeef8',dark=fl?'#fff':'#7aa8c8',ice=fl?'#fff':'#bfe8ff';
 const sc=strikeCurve(P.atkP),wind=P.atkP>=0?0:P.wind;
 const bob=P.moving?-Math.abs(Math.sin(P.walk))*4:P.breath*1.4;
 const crouch=(wind*.7+(sc<0?-sc*.7:0))*8;
 const bodyY=-58+bob+crouch,lean=(P.moving?.06:0)+(sc>0?sc*.22:-wind*.1);
 const chest=[26,bodyY],hip=[-30,bodyY+3];
 /* svans */
 g.lineCap='round';
 for(const [w,col] of [[15,OL],[10,dark]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();
  g.moveTo(hip[0]-6,hip[1]-4);
  g.quadraticCurveTo(hip[0]-34,hip[1]-16+Math.sin(P.tm*2.6)*6,hip[0]-44,hip[1]+8+Math.sin(P.tm*2.6+1)*7);g.stroke();}
 /* ben: trav */
 const legs=[[20,0],[14,Math.PI],[-24,Math.PI],[-30,0]];
 legs.forEach(([lx,ph],i)=>{
  const sw=P.moving?Math.sin(P.walk+ph)*17:0,lift=P.moving?Math.max(0,Math.cos(P.walk+ph))*9:0;
  const top=[lx,bodyY+12],knee=[lx+sw*.5,-28-lift*.4],foot=[lx+sw,-lift+(i%2?2:0)];
  seg(top,knee,12,i%2?dark:fur);seg(knee,foot,9,i%2?dark:fur);
  poly([[foot[0]-4,foot[1]],[foot[0]+11,foot[1]],[foot[0]+8,foot[1]-5],[foot[0]-4,foot[1]-5]],dark,1.5);
 });
 /* kropp */
 g.save();g.translate(0,bodyY);g.rotate(lean*.4);
 g.beginPath();g.ellipse(0,0,46,24,0,0,7);g.fillStyle=fur;g.fill();g.strokeStyle=OL;g.lineWidth=2.4;g.stroke();
 g.beginPath();g.ellipse(4,10,34,13,0,0,7);g.fillStyle=dark;g.globalAlpha=.55;g.fill();g.globalAlpha=1;
 /* päls på bringan + man */
 for(let i=0;i<6;i++){const x=18+i*6;poly([[x,-14],[x+9,-26-i],[x+11,-10]],dark,1.2);}
 /* isspikar + rustning */
 for(let i=0;i<5;i++){const x=-32+i*16;poly([[x-7,-18],[x,-40-Math.sin(i)*5],[x+8,-17]],ice,1.5);}
 poly([[-16,-22],[14,-24],[20,-4],[-10,-2]],fl?'#fff':'#5a7a9a',1.5);
 gem([2,-13],5.5,COL.vakt,P.tm);
 g.restore();
 /* huvud: bett vid attack */
 const bite=P.atkP>=0?Math.max(0,sc):0;
 const head=[chest[0]+26+bite*22-wind*8,bodyY-18+bite*10-wind*6+crouch*.4];
 seg(chest,[head[0]-8,head[1]+8],20,fur);
 poly([[head[0]-14,head[1]-12],[head[0]-10,head[1]-28],[head[0]-1,head[1]-13]],dark);
 poly([[head[0]+2,head[1]-14],[head[0]+8,head[1]-29],[head[0]+13,head[1]-12]],dark);
 ball(head,16,fur);
 const jaw=P.cast>.2?.8:bite*.9+.15;
 poly([[head[0]+8,head[1]-7],[head[0]+34,head[1]-2],[head[0]+30,head[1]+5],[head[0]+8,head[1]+5]],fur);
 poly([[head[0]+8,head[1]+6],[head[0]+30,head[1]+6+jaw*9],[head[0]+12,head[1]+13]],dark,1.5);
 g.fillStyle='#fff';for(let i=0;i<3;i++)poly([[head[0]+16+i*6,head[1]+4],[head[0]+18+i*6,head[1]+10],
  [head[0]+20+i*6,head[1]+4]],'#fff',.8);
 ball([head[0]+31,head[1]-1],4,'#20303f');
 glow([head[0]+8,head[1]-6],11,COL.vakt,.9);ball([head[0]+8,head[1]-6],2.6,'#eaf7ff');
 if(P.cast>.03){ /* frostandedräkt */
  g.save();g.globalAlpha=.5*P.cast;g.fillStyle=ice;g.beginPath();
  g.moveTo(head[0]+30,head[1]+2);g.lineTo(head[0]+30+90*P.cast,head[1]-16);
  g.lineTo(head[0]+30+90*P.cast,head[1]+24);g.closePath();g.fill();g.restore();}
 /* andedräkt i kylan + klor */
 if(baQ()>=1){const u=(P.tm*.45)%1;
  glow([head[0]+40+u*26,head[1]+4+u*6],10+u*16,'#dff2ff',.30*(1-u));}
 if(P.atkP>=.18&&P.atkP<.6)swoosh(30,bodyY,74,-1.4,.8,COL.vakt,Math.sin(Math.PI*(P.atkP-.18)/.42));
 g.restore();
}
function drawWeaver(m,P){
 const k=clamp(m.r/18,.7,1.7),fl=m.hit>0;
 g.save();shadow(50*k,null,COL.vav);castRing(56*k,COL.vav,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.vav,72,P.tm,P.cast,-46);bossParticles('#bfe8ff',P.tm,P.seed,105,P.cast,'snow');
 const body=fl?'#fff':'#6ab8d8',dark=fl?'#fff':'#2a5a7a',ice=fl?'#fff':'#dff2ff';
 const sc=strikeCurve(P.atkP),wind=P.atkP>=0?0:P.wind;
 const bob=P.moving?-Math.abs(Math.sin(P.walk*1.4))*3:P.breath*1.6;
 const cy=-46+bob+(wind*.6+(sc<0?-sc*.6:0))*7-(P.cast>.03?8*P.cast:0);
 /* åtta ben */
 for(let side=0;side<2;side++)for(let i=0;i<4;i++){
  const hip=[-16+i*11,cy+6],ph=i*1.7+side*Math.PI;
  const step=P.moving?Math.sin(P.walk*1.4+ph)*10:Math.sin(P.tm*1.6+ph)*2.5;
  const dir=side?1:-1;
  const knee=[hip[0]+dir*(20+i*3)+step*.4,cy-20-Math.abs(Math.sin(P.walk*1.4+ph))*(P.moving?8:2)];
  const foot=[hip[0]+dir*(34+i*5)+step,0];
  seg(hip,knee,7.5,side?body:dark);seg(knee,foot,5.5,side?body:dark);
 }
 /* bakkropp */
 g.beginPath();g.ellipse(-26,cy-4,30,24,-.35,0,7);g.fillStyle=dark;g.fill();g.strokeStyle=OL;g.lineWidth=2.4;g.stroke();
 g.save();g.strokeStyle=ice;g.lineWidth=2.4;g.globalAlpha=.8;
 for(let i=0;i<3;i++){g.beginPath();g.arc(-26,cy-4,10+i*7,Math.PI*.7,Math.PI*1.75);g.stroke();}
 g.restore();
 for(let i=0;i<4;i++)poly([[-44+i*12,cy-24],[-38+i*12,cy-42],[-32+i*12,cy-22]],ice,1.5);
 gem([-26,cy-6],6,COL.vav,P.tm);
 g.save();g.globalCompositeOperation='lighter';g.strokeStyle=COL.vav;g.lineWidth=1.8;g.globalAlpha=.8;
 g.beginPath();g.moveTo(-44,cy+8);g.quadraticCurveTo(-26,cy+18,-8,cy+6);g.stroke();g.restore();
 if(baQ()>=1){g.save();g.globalAlpha=.35;g.strokeStyle='#eaf7ff';g.lineWidth=1.2;
  for(let i=0;i<5;i++){g.beginPath();g.moveTo(-46+i*22,0);
   g.quadraticCurveTo(-34+i*22,-7,-24+i*22,0);g.stroke();}g.restore();}
 /* framkropp + huvud */
 g.beginPath();g.ellipse(10,cy,22,17,0,0,7);g.fillStyle=body;g.fill();g.strokeStyle=OL;g.lineWidth=2.4;g.stroke();
 const lunge=sc>0?sc*16:0;
 const head=[34+lunge-wind*6,cy-8+(sc>0?sc*7:0)];
 ball(head,14,body);
 /* bettänder */
 const jaw=P.cast>.2?.7:(sc>0?sc:.2);
 for(const sd of [-1,1]){
  seg([head[0]+8,head[1]+sd*6],[head[0]+24,head[1]+sd*(8+jaw*9)],5,dark);
  poly([[head[0]+24,head[1]+sd*(8+jaw*9)],[head[0]+31,head[1]+sd*(4+jaw*4)],[head[0]+20,head[1]+sd*(13+jaw*9)]],ice,1.2);
 }
 for(let i=0;i<4;i++){const ex=head[0]+4+(i%2)*7,ey=head[1]-6+Math.floor(i/2)*8;
  glow([ex,ey],8,COL.vav,.85);ball([ex,ey],2.2,'#eaf7ff');}
 if(P.cast>.03){ /* vävtråd */
  g.save();g.globalAlpha=.75*P.cast;g.strokeStyle='#eaf7ff';g.lineWidth=2.2;
  for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(head[0]+26,head[1]+i*5);
   g.quadraticCurveTo(head[0]+70,head[1]+i*22+Math.sin(P.tm*6+i)*6,head[0]+112*P.cast,head[1]+i*30);g.stroke();}
  g.restore();}
 if(P.atkP>=.18&&P.atkP<.6)swoosh(18,cy,70,-1.5,.8,COL.vav,Math.sin(Math.PI*(P.atkP-.18)/.42));
 g.restore();
}
function drawIceQueen(m,P){
 const k=clamp(m.r/40,.68,1.2),h=176,fl=m.hit>0;
 const A=poseAngles(P,{armF:.7,elbF:-.6,armB:-.45,elbB:-.8,lean:-.01});
 g.save();shadow(44*k,null,COL.drott);castRing(58*k,COL.drott,P.tm,P.cast);
 g.scale(P.L*k,k);aura(COL.drott,88,P.tm,P.cast,-94);bossParticles('#eaf7ff',P.tm,P.seed,195,P.cast,'snow');
 const ice=fl?'#fff':'#a8d8f0',deep=fl?'#fff':'#3a6a9a',pale=fl?'#fff':'#f2faff',gold='#d9a441';
 const R=rig(Object.assign({h},A));
 /* ismantel */
 cape(R,deep,P.tm,P.moving?.7:.2,104,36);
 for(let i=0;i<4;i++)poly([[R.chest[0]-16-i*3,R.chest[1]+18+i*22],[R.chest[0]-30-i*4,R.chest[1]+30+i*22],
  [R.chest[0]-12-i*2,R.chest[1]+38+i*22]],ice,1.2);
 /* ben under delad klänning */
 seg([R.hip[0]-3,R.hip[1]],R.kneeB,12,deep);seg(R.kneeB,R.footB,9,pale);
 seg([R.hip[0]+3,R.hip[1]],R.kneeF,12,deep);seg(R.kneeF,R.footF,9,pale);
 poly([[R.footF[0]-4,R.footF[1]],[R.footF[0]+13,R.footF[1]],[R.footF[0]+9,R.footF[1]-6],[R.footF[0]-4,R.footF[1]-6]],deep);
 poly([[R.footB[0]-4,R.footB[1]],[R.footB[0]+13,R.footB[1]],[R.footB[0]+9,R.footB[1]-6],[R.footB[0]-4,R.footB[1]-6]],deep);
 /* klänning */
 poly([[R.hip[0]-14,R.hip[1]-2],[R.hip[0]+14,R.hip[1]-2],[R.hip[0]+26,R.hip[1]+58],[R.hip[0]+8,R.hip[1]+46],
  [R.hip[0]-2,R.hip[1]+62],[R.hip[0]-24,R.hip[1]+52]],ice);
 /* bakre arm */
 seg(R.shB,R.elbB,11,deep);seg(R.elbB,R.handB,8,pale);ball(R.handB,5,pale);
 /* torso */
 poly([[R.hip[0]-13,R.hip[1]+4],[R.hip[0]+13,R.hip[1]+4],[R.chest[0]+15,R.chest[1]-11],[R.chest[0]-14,R.chest[1]-11]],deep);
 poly([[R.chest[0]-14,R.chest[1]-11],[R.chest[0]+15,R.chest[1]-11],[R.chest[0]+7,R.chest[1]+18],[R.chest[0]-7,R.chest[1]+18]],ice,1.5);
 gem([R.chest[0]+1,R.chest[1]+1],6.5,COL.drott,P.tm);
 facets([[R.hip[0]-14,R.hip[1]],[R.hip[0]+14,R.hip[1]],[R.hip[0]+24,R.hip[1]+54],[R.hip[0]-22,R.hip[1]+50]],'#ffffff',6,P.seed);
 for(let i=0;i<5;i++){const a=P.tm*1.1+i*1.26;
  gem([Math.cos(a)*50,-88+Math.sin(a*1.5)*40],4,COL.drott,P.tm+i);}
 /* päls/iskrage */
 for(let i=0;i<5;i++)poly([[R.chest[0]-14+i*7,R.chest[1]-13],[R.chest[0]-10+i*7,R.chest[1]-24],
  [R.chest[0]-6+i*7,R.chest[1]-12]],pale,1.2);
 ball(R.shB,10,ice);ball(R.shF,11,ice);
 /* främre arm + spira */
 seg(R.shF,R.elbF,11,deep);seg(R.elbF,R.handF,8,pale);
 staff(R.handF,A.armF+A.elbF+2.95,92,gold,COL.drott,P.tm,P.cast);
 ball(R.handF,5,pale);
 if(P.atkP>=.18&&P.atkP<.6)swoosh(R.chest[0]+8,R.chest[1]+2,96,-2,.65,COL.drott,Math.sin(Math.PI*(P.atkP-.18)/.42));
 /* hår + huvud + tiara */
 poly([[R.head[0]-12,R.head[1]-9],[R.head[0]-19,R.head[1]+52+Math.sin(P.tm*2.2)*4],[R.head[0]-5,R.head[1]+34],
  [R.head[0]-3,R.head[1]-12]],pale,1.5);
 ball(R.head,17,pale);
 g.fillStyle='#1a3a5a';g.beginPath();g.ellipse(R.head[0]+6,R.head[1]-1,2.6,3.6,0,0,7);g.fill();
 glow([R.head[0]+6,R.head[1]-1],10,COL.drott,.85);
 poly([[R.head[0]-13,R.head[1]-9],[R.head[0]-6,R.head[1]-24],[R.head[0]+1,R.head[1]-13],
  [R.head[0]+7,R.head[1]-27],[R.head[0]+13,R.head[1]-10]],gold);
 ball([R.head[0]+1,R.head[1]-14],3.4,COL.drott);
 if(P.cast>.03)for(let i=0;i<6;i++){const a=P.tm*2+i*1.05;
  glow([Math.cos(a)*48,-92+Math.sin(a)*26],13,COL.drott,.65*P.cast);}
 g.restore();
}
const RAID_DRAW={grav:drawGrav,frost:drawFrostQueen,sjal:drawSoul,ark:drawArch,
 vakt:drawFrostWolf,vav:drawWeaver,drott:drawIceQueen};
function raidKind(m){
 if(m.raidb&&m.st!=null&&m.ri!=null)return ['grav','frost','sjal','ark'][m.st]||null;
 if(m.cid==='raid2:b0')return 'vakt';
 if(m.cid==='raid2:b1')return 'vav';
 if(m.cid==='raid2:b2')return 'drott';
 return null;
}
const isBoss=m=>!!(m&&(m.boss||m.raidb||m.vb||m.ub||m.wb));

/* ---------- dödsfall ---------- */
const corpses=[];
function spawnCorpse(m,tm){
 if(!m||corpses.length>6)return;
 const kind=raidKind(m);
 corpses.push({kind,x:m.x,y:m.y,r:m.r,t:m.t,st:m.st,ri:m.ri,cid:m.cid,raidb:m.raidb,boss:1,
  tint:m.tint,vtint:m.vtint,ph:m.ph||0,hit:0,lunge:0,dead:0,db:{},hp:0,mhp:m.mhp||1,
  tgx:(typeof faceX==='function'?faceX(m):m.x+1),aggro:1,_ba:m._ba,born:tm,seed:(m.ph||0)*1.7});
}
function drawCorpses(tm){
 for(let i=corpses.length-1;i>=0;i--){const c=corpses[i];if(c.kind==='nid')continue;const age=tm-c.born;
  if(age>1.6){corpses.splice(i,1);continue;}
  const fall=ease(clamp(age/.55,0,1)),fade=1-ease(clamp((age-.8)/.8,0,1));
  g.save();g.globalAlpha*=fade;
  g.translate(c.x,c.y);g.rotate((c.tgx<c.x?-1:1)*fall*1.25);g.translate(0,fall*6);
  g.translate(-c.x,-c.y);
  const P=baPose(c,tm);P.cast=0;P.atkP=-1;P.wind=0;P.moving=false;P.spd=0;
  if(c.kind&&RAID_DRAW[c.kind]){g.save();g.translate(c.x,c.y);RAID_DRAW[c.kind](c,P);g.restore();}
  else if(innerDrawMob)innerDrawMob(c,tm);
  /* själen stiger */
  const sy=c.y-c.r*2.2-age*46;
  glow([c.x+Math.sin(age*5+c.seed)*8,sy],26,'#cfe8ff',.55*fade);
  ball([c.x+Math.sin(age*5+c.seed)*8,sy],5,'#eaf7ff');
  g.restore();
 }
}

/* ---------- generisk bossbehandling (dungeon/världsboss) ---------- */
function genericBoss(m,tm,inner){
 const P=baPose(m,tm),sc=strikeCurve(P.atkP);
 const col=m.vtint||m.tint||(typeof MT!=='undefined'&&MT[m.t]?MT[m.t].col:'#ff8a5a');
 g.save();
 g.save();g.translate(m.x,m.y);shadow(m.r*1.9,null,col);
 aura(col,m.r*2.6,tm,P.cast+(P.enrage?.45:.12),-m.r*1.25);
 bossParticles(col,tm,P.seed,m.r*3.4,P.cast+(P.enrage?.4:0),
  /#bfe|#dff|#9fd|#a8d/i.test(col)?'snow':'ember');g.restore();
 castRingAt(m,P,col,tm);
 const bob=P.moving?-Math.abs(Math.sin(P.walk))*m.r*.14:P.breath*m.r*.045;
 const lift=P.cast>.03?-m.r*.35*P.cast:0;
 const hitKnock=P.hitP>=0?-P.L*Math.sin(Math.PI*P.hitP)*m.r*.28:0;
 const atkPush=sc>0?P.L*sc*m.r*.5:(sc<0?P.L*sc*m.r*.22:-P.L*P.wind*m.r*.18);
 const shake=P.enrage?Math.sin(tm*31)*1.4:0;
 g.translate(m.x+hitKnock+atkPush+shake,m.y+bob+lift);
 g.rotate(P.L*((P.moving?.07:0)+(sc>0?sc*.16:-P.wind*.08)+(P.hitP>=0?-Math.sin(Math.PI*P.hitP)*.14:0)));
 const squash=1+(P.moving?Math.sin(P.walk*2)*.045:P.breath*.02)+(sc>0?-sc*.05:0);
 g.scale(2-squash>0?1/Math.sqrt(squash):1,squash);
 g.translate(-m.x,-m.y);
 try{inner(m,tm);}finally{g.restore();}
 if(P.atkP>=.18&&P.atkP<.6){
  g.save();g.translate(m.x,m.y-m.r*1.1);g.scale(P.L,1);
  swoosh(0,0,m.r*2.5,-2.1,.75,col,Math.sin(Math.PI*(P.atkP-.18)/.42));g.restore();}
 if(P.cast>.03&&Math.random()<.5&&typeof gP==='function'){
  try{gP({x:m.x+(Math.random()-.5)*m.r*2.4,y:m.y-Math.random()*m.r,vy:-46,t:.8,c:col,s:2.6,glow:1,k:'rune'});}catch(e){}}
}
function castRingAt(m,P,col,tm){
 if(P.cast<=.03)return;
 g.save();g.translate(m.x,m.y);castRing(m.r*2.1,col,tm,P.cast);g.restore();
}

/* ---------- inkoppling ---------- */
let innerDrawMob=null,lastPoll=0,dmWasAlive=false;
function pollDeaths(tm){
 if(tm-lastPoll<.12)return;lastPoll=tm;
 try{
  if(typeof RAM!=='undefined')for(const k in RAM){const m=RAM[k];
   if(m&&!m._baDead&&m.hp<=0){m._baDead=1;spawnCorpse(m,tm);}}
 }catch(e){}
 try{
  if(typeof DM!=='undefined'&&DM&&typeof Z!=='undefined'&&Z&&Z.z==='drake'){
   const alive=!DM.dead&&DM.mhp>1&&DM.ph>0;
   if(alive)dmWasAlive=true;
   else if(dmWasAlive&&DM.dead){dmWasAlive=false;
    /* liket ägs av NA i 11-start (8 s, fade) — inget andra lik här */}
  }
 }catch(e){}
}
if(typeof drawMob==='function'){
 innerDrawMob=drawMob;
 drawMob=function(m,tm){
  if(!m||m.ai||m.arb||m.dk||!isBoss(m))return innerDrawMob(m,tm);
  const kind=raidKind(m);
  if(kind&&RAID_DRAW[kind]&&!m.dead){
   const P=baPose(m,tm);
   g.save();g.translate(m.x,m.y);
   try{RAID_DRAW[kind](m,P);}finally{g.restore();}
   /* namnplatta/HP ritas av anroparen som förut; elite-ring + frys/stun-markering: */
   if(m.db&&(m.db.freeze||m.db.stun)){g.save();
    g.strokeStyle=m.db.freeze?'#bfe8ff':'#ffd34d';g.lineWidth=2;
    g.beginPath();g.ellipse(m.x,m.y-m.r*1.6,m.r*1.15,m.r*1.9,0,0,7);g.stroke();g.restore();}
   return;
  }
  return genericBoss(m,tm,innerDrawMob);
 };
}
if(typeof kill==='function'){
 const _kill=kill;
 kill=function(m){
  const was=m&&!m.dead;
  const r=_kill.apply(this,arguments);
  try{if(was&&isBoss(m)&&!m.dk)spawnCorpse(m,performance.now()/1000);}catch(e){}
  return r;
 };
}

/* ---------- Nidhögg som röd drake, 16 riktningar (Robin 2026-12-14) ----------
   Procedural canvas-drake efter Robins sprite-ark: röd kropp, mörklila
   vingar, gul buk. Facing kvantiseras till 16 vinklar (22,5° steg) för
   sprite-känsla i 360°.
   Tillstånd per fas (Robin 2026-12-14, utifrån bossens faser i koden):
   - rest    fas 0: ligger ner och vilar före pull (huvud på marken,
             vingar draperade, svans krullad, långsam andning, zzz)
   - wake    fas 0→1: reser sig och vrålar när striden drar igång
   - combat  fas 1/3/5 mark: låg stridsställning, vingar halvutslagna,
             svanspisk, bett (lunge) + klosvep
   - breath  eldandning (cone): reser halsen, andas in, bröstet glöder
   - gaze    förstenande blick (stun, fas 3+): huvud högt, ögon glöder
   - takeoff lyft till fas 2/4, flight + eldstråle nedåt (flame)
   - land    landning fas 2→3 / 4→5: vingar bromsar, ben sträcks ner,
             damm + huk vid nedslag
   - daze    omtöcknad efter landning (drakungar fällda, +25 % skada):
             huvud svajar, tunga ute, stjärnor, vingar hänger
   - smoke   rökfas (fas 4 i luften, fas 5 på marken): rök virvlar
   - rage    raseri (enrage): ånga ur näsborrarna, glödande ögon/taggar
   - dying   dödsstörtning (fas 5, ≤~5 % liv): skriker, störtar i spiral
             mot mitten med röksvans, crash = nedslaget med damm/sprickor
   - dead    död/lik: faller på sidan, tunga ute, X-ögon, glöd stiger
   Skepnad (morph, fas 3+) ritas som hjältefiguren av spelet; här läggs
   bara ett lila skimmer runt den. Mekanik/balans/faser orörda — allt
   läses från DM/drState()/DEV/NA som redan finns. */
let nidLastDir=0;
function drawNidDragon(x,y,f,tm,o){
 o=o||{};
 const step=Math.PI/8;
 let di=Math.round(f/step)%16; if(di<0)di+=16;
 nidLastDir=di;
 const fq=di*step; /* kvantiserad facing: 16 sprites */
 const alt=clamp(o.alt||0,0,1), mv=!!o.mv, hit=o.hit>0, rage=!!o.rage;
 const dead=!!o.dead||o.corpse!=null;
 const deadAmt=dead?ease(clamp((o.deadT==null?9:o.deadT)/.8,0,1)):0;
 const A=n=>clamp(o[n]||0,0,1);
 const rest=A('rest')*(1-deadAmt), wake=A('wake'), combat=A('combat'),
   breath=A('breath'), gaze=A('gaze'), land=A('land'), touch=A('touch'),
   daze=A('daze'), smoke=A('smoke'), dying=A('dying'), crash=A('crash');
 const K=(o.k||2.5)*(rage?1.08:1);
 let spread=ease(clamp(alt*1.15,0,1));           /* 0=ihopfälld, 1=utslagen */
 spread=Math.max(spread,combat*.38,wake*.9,land,dying*.9,crash);
 spread=lerp(spread,.07,rest); spread=lerp(spread,.3,daze*.8);
 spread=lerp(spread,.14,deadAmt);
 const flying=alt>.55, takeoff=alt>.04&&alt<=.55&&!land;
 const flapSpd=dying?13:land?5.5:flying?7.5:takeoff?10:1.6;
 const flapAmp=dying?.85:land?.75:flying?.55:takeoff?.8:wake?.7:combat?.22:.10;
 const run=mv&&alt<.3&&!rest?tm*8:0;
 const breathRate=rest?.9:daze?6:rage?3.4:1.7;
 const bob=dead?0:flying?Math.sin(tm*3.2)*2.2
   :mv&&alt<.3&&!rest?Math.abs(Math.sin(run))*1.6
   :Math.sin(tm*breathRate)*(rest?.55:daze?.4:.8);
 let bh=lerp(21,10.5,rest)-combat*2-daze*4-crash*6-touch*5
   +wake*Math.sin(clamp(wake,0,1)*Math.PI)*3+bob;
 bh=lerp(bh,11,deadAmt);
 const lunge=o.lunge>0?7:0;
 const recoil=hit?-2.5:0;
 const body=hit?'#ffb3a0':'#c81e2b', bodyD=hit?'#e07a70':'#7d0f1d';
 const wing=hit?'#8a6aa8':'#2e1a47', wingL=hit?'#b79ad0':'#4a2566';
 const belly=hit?'#ffe9b0':'#f2c94c', horn='#f5ead2';
 const tw=Math.PI/2-fq, sT=Math.sin(tw), cT=Math.cos(tw), Q=.45;
 g.save();g.translate(x,y);
 /* markskugga */
 g.fillStyle='rgba(0,0,0,'+(.45-.22*alt)+')';
 g.beginPath();g.ellipse(0,7,(86+46*alt+rest*18)*K/2.5,(25+10*alt)*K/2.5,0,0,7);g.fill();
 if(baQ()>=1&&!dead)glow([0,4],90*K/2.5,'#ff5a1e',.10+.05*Math.sin(tm*2.4));
 /* damm vid vaknande/landning/nedslag (under kroppen) */
 const dust=Math.max(wake*.8,touch,crash);
 if(dust>.03&&baQ()>=1){g.save();
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+Math.sin(i*7.1)*.2,
    rr=(46+dust*70)*(0.7+((i*37)%10)/22);
   g.fillStyle='rgba(190,165,135,'+(.42*dust*Math.max(.15,1-rr/170))+')';
   g.beginPath();g.ellipse(Math.cos(a)*rr*K/2.5,6+Math.sin(a)*rr*.34*K/2.5,
    (7+dust*13)*K/2.5,(4+dust*6)*K/2.5,0,0,7);g.fill();}
  if(crash>.1){g.strokeStyle='rgba(30,16,10,'+(.75*crash)+')';g.lineWidth=2.6;
   for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.4;
    g.beginPath();g.moveTo(Math.cos(a)*30*K/2.5,6+Math.sin(a)*10*K/2.5);
    g.lineTo(Math.cos(a)*(110+((i*53)%50))*K/2.5,6+Math.sin(a)*38*K/2.5);g.stroke();}}
  g.restore();}
 g.translate(0,-alt*150);g.scale(K,K);
 if(deadAmt>0)g.rotate(deadAmt*.10*(sT>=0?1:-1));
 const Pp=(fw,sd,h)=>{const X=(fw+recoil)*sT-sd*cT,D=(fw+recoil)*cT+sd*sT;return[X,-h+D*Q,D]};
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 /* huvudpose per tillstånd */
 const pant=daze*(.45+.3*Math.sin(tm*6));
 const open=dead?.35:Math.max(o.br&&!breath?1:0,breath*.85,wake,dying,
   gaze*.3,pant,o.lunge>0?.65:0,rest*.04,.12);
 const headDip=(o.br&&flying?7:0)+crash*5;
 let headFw=28+lunge, headH=bh+9-headDip, headSd=0;
 headFw=lerp(headFw,23,rest);        headH=lerp(headH,bh-1,rest);
 headFw=lerp(headFw,25,wake);        headH=lerp(headH,bh+21,wake);
 headFw=lerp(headFw,31,combat);      headH=lerp(headH,bh+6,combat);
 headFw=lerp(headFw,23,breath);      headH=lerp(headH,bh+22,breath);
 headFw=lerp(headFw,26,gaze);        headH=lerp(headH,bh+24,gaze);
 headFw=lerp(headFw,32,land);        headH=lerp(headH,bh+7,land);
 headFw=lerp(headFw,27,daze);        headH=lerp(headH,bh+2,daze);
 headSd+=daze*Math.sin(tm*2.2)*4.5+dying*Math.sin(tm*7)*3;
 headFw=lerp(headFw,26,deadAmt);     headH=lerp(headH,bh+0,deadAmt);
 headSd+=deadAmt*6;
 const neckB=Pp(11,0,bh+3);
 const neckM=Pp(lerp(20+lunge*.5,headFw-7,.55),headSd*.5,
   lerp(bh+7-headDip*.4,headH-2,.6));
 const head=Pp(headFw,headSd,headH);
 const snout=Pp(headFw+13,headSd,headH-3);
 const jaw=Pp(headFw+11,headSd,headH-8-open*4);
 /* svans: krullad i vila, piskar i strid, slak omtöcknad, vild i störtdyk */
 {const n=8,pts=[];
  const lashSpd=dying?9:combat?4.2:daze?.8:2;
  const lashAmp=dying?16:combat?13:daze?3:mv?11:7;
  for(let i=0;i<=n;i++){const u=i/n;
   const curl=rest*u*u*30+deadAmt*u*u*16;
   pts.push(Pp(-15-u*46+rest*u*u*40+deadAmt*u*u*22,
     Math.sin(tm*lashSpd-u*3.2)*u*lashAmp*(1-rest*.8)+curl,
     bh-1-u*(flying?2:dead?12:14)+Math.sin(u*3)*3
       +(flying?Math.sin(tm*3.2-u*2)*3:0)-rest*u*6-daze*u*5));}
  for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];
   add((a[2]+b[2])/2-1,()=>{seg(a,b,9.5-i*1.0,i%2?body:shade(body,-.10));
    if(i%2===0&&!dead){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];
     poly([[m[0]-2.4,m[1]-2],[m[0],m[1]-8+i*.5],[m[0]+2.4,m[1]-2]],bodyD,1);}});}
  const e=pts[n],e2=pts[n-1];
  add(e[2],()=>{const a=Math.atan2(e[1]-e2[1],e[0]-e2[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);
   poly([[-2,-4.5],[10,0],[-2,4.5],[1,0]],wing,1.2);g.restore();});}
 /* ben: invikta i vila, sträckta vid landning, spretiga omtöcknad/död */
 const legPos=[[10,-7],[10,7],[-12,-8],[-12,8]];
 legPos.forEach(([fw,sd],i)=>{
  const ph=mv&&alt<.3&&!rest?Math.sin(run+(i%2?Math.PI:0)+((i>>1)?Math.PI*.9:0))*6:0;
  const tuck=alt*10*(1-land*.65), dangle=flying?Math.sin(tm*3.2+i*1.4)*2:0;
  const splay=1+rest*.55+daze*.5+deadAmt*.35+combat*.18;
  const top=Pp(fw,sd,bh-3);
  let knee=Pp(fw+ph*.35-2.5-tuck*.5,sd*1.18*splay,bh*.52+tuck*.55);
  let footFw=fw+ph-tuck*.9+dangle*.4, footSd=sd*1.12*splay,
    footH=dead?1:Math.max(.5,-ph*.25)+tuck;
  let foot=Pp(footFw,footSd,footH);
  if(rest>.03){ /* tassar invikta under kroppen */
   knee=Pp(lerp(fw+ph*.35-2.5,fw+(i<2?5:-5),rest),sd*lerp(1.18,1.55,rest),
     lerp(bh*.52,4.5,rest));
   footFw=lerp(fw+ph,fw+(i<2?11:-11),rest);footSd=sd*lerp(1.12,1.3,rest);footH=1;
   foot=Pp(footFw,footSd,footH);}
  if(land>.03){ /* ben rakt ner, redo för nedslag */
   knee=Pp(lerp(fw-2.5,fw+1,land),sd*1.18,lerp(bh*.52,bh*.45,land));
   footFw=lerp(fw-tuck*.9,fw+3,land);footSd=sd*1.15;footH=Math.max(.5,tuck*.3);
   foot=Pp(footFw,footSd,footH);}
  const col=sd*sT>0?body:bodyD;
  const swipe=o.lunge>0&&i<2&&sd>0&&!rest;
  add(foot[2]-.5,()=>{
   if(swipe){const sp=Pp(fw+16,sd,bh-1);seg(top,sp,7.5,col);
    for(const c of[-2,0,2])seg(sp,Pp(fw+22,sd+c,bh-7),1.8,horn);}
   else{seg(top,knee,8,col);seg(knee,foot,6,col);
    for(const c of[-1.8,0,1.8])seg(foot,
      Pp(footFw+4,footSd+c,Math.max(.5,footH-1)),1.6,horn);}});});
 /* vingar: draperade i vila, halvutslagna i strid, bromsar vid landning,
    hänger omtöcknad/död, flaxar vilt i störtdyk (asymmetriskt) */
 const droop=Math.max(rest,daze*.85,deadAmt,crash*.7);
 for(const sd of[-1,1]){
  const flap=Math.sin(tm*flapSpd+(dying?sd*1.3:0))*flapAmp;
  const root=Pp(3,sd*6,bh+7);
  const elbF=Pp(-6,sd*lerp(13,18,droop),bh+lerp(34,7,droop));
  const elbS=Pp(-6,sd*42,bh+30+flap*22);
  const elb=[lerp(elbF[0],elbS[0],spread),lerp(elbF[1],elbS[1],spread),lerp(elbF[2],elbS[2],spread)];
  const tipF=Pp(-22,sd*lerp(15,20,droop),bh+lerp(23,-2,droop));
  const tipS=Pp(-37,sd*64,bh+13+flap*34);
  const tip=[lerp(tipF[0],tipS[0],spread),lerp(tipF[1],tipS[1],spread),lerp(tipF[2],tipS[2],spread)];
  const mem1=Pp(lerp(-24,-53,spread),sd*lerp(lerp(8,13,droop),54,spread),
    bh+lerp(lerp(1,-3,droop),flap*18,spread));
  const mem2=Pp(lerp(-20,-43,spread),sd*lerp(lerp(8,12,droop),32,spread),
    bh+lerp(lerp(-1,-4,droop),-2+flap*9,spread));
  const mem3=Pp(-13,sd*7,bh-1);
  const z=(root[2]+tip[2])/2+(sd*sT>0?.4:-.4);
  add(z,()=>{
   g.beginPath();g.moveTo(root[0],root[1]);
   g.quadraticCurveTo((root[0]+elb[0])/2-3,(root[1]+elb[1])/2,elb[0],elb[1]);
   g.quadraticCurveTo((elb[0]+tip[0])/2,(elb[1]+tip[1])/2-5,tip[0],tip[1]);
   g.quadraticCurveTo((tip[0]+mem1[0])/2,(tip[1]+mem1[1])/2+13,mem1[0],mem1[1]);
   g.quadraticCurveTo((mem1[0]+mem2[0])/2,(mem1[1]+mem2[1])/2+11,mem2[0],mem2[1]);
   g.quadraticCurveTo((mem2[0]+mem3[0])/2,(mem2[1]+mem3[1])/2+7,mem3[0],mem3[1]);
   g.closePath();
   const gr=g.createLinearGradient(root[0],root[1],tip[0],tip[1]);
   gr.addColorStop(0,wingL);gr.addColorStop(.5,wing);gr.addColorStop(1,shade(wing,-.35));
   g.fillStyle=gr;g.fill();g.strokeStyle=OL;g.lineWidth=1.8;g.lineJoin='round';g.stroke();
   g.save();g.clip();
   g.strokeStyle=rage?'rgba(255,90,40,.55)':'rgba(120,70,180,.4)';g.lineWidth=1.3;
   for(const p of[mem1,mem2,mem3]){g.beginPath();g.moveTo(tip[0],tip[1]);
    g.quadraticCurveTo((tip[0]+p[0])/2,(tip[1]+p[1])/2+4,p[0],p[1]);g.stroke();}
   if(baQ()>=1){g.globalCompositeOperation='lighter';
    const lg=g.createRadialGradient(elb[0],elb[1],2,elb[0],elb[1],44);
    lg.addColorStop(0,'rgba(150,80,255,.20)');lg.addColorStop(1,'rgba(150,80,255,0)');
    g.fillStyle=lg;g.fillRect(elb[0]-46,elb[1]-46,92,92);}
   g.restore();
   seg(root,elb,4.2,bodyD);seg(elb,tip,2.9,bodyD);
   poly([[elb[0]-2,elb[1]],[elb[0]+2*sd,elb[1]-7],[elb[0]+2,elb[1]+1]],horn,1);});
 }
 /* kropp: lång och låg, gul buk */
 add(0,()=>{
  seg(Pp(-15,0,bh),Pp(12,0,bh+2),17,body);
  seg(Pp(-12,0,bh-6),Pp(11,0,bh-4),10.5,belly);
  g.save();g.strokeStyle='rgba(120,70,10,.5)';g.lineWidth=1.2;
  for(let i=-10;i<=10;i+=4){const a=Pp(i,-4.5,bh-8),b=Pp(i,4.5,bh-8);
   g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+2.5,b[0],b[1]);g.stroke();}
  g.restore();
  for(let i=-13;i<=11;i+=4.5){const p=Pp(i,0,bh+9);
   poly([[p[0]-2.4,p[1]+1],[p[0]+.8,p[1]-(rage?8.5:6.5)],[p[0]+2.4,p[1]+1]],
     rage?'#ff7a3a':bodyD,1);}
  if(baQ()>=1&&!dead){const hc=Pp(9,0,bh-2);
   glow(hc,15+breath*12,'#ff8a2a',
     .35+.2*Math.sin(tm*breathRate)+(o.br?.3:0)+breath*.45);}
 });
 /* hals + huvud */
 add(head[2]+.6,()=>{
  seg(neckB,neckM,11,body);seg(neckM,head,9,body);
  seg(Pp(13,0,bh-2),Pp(headFw-5,headSd*.6,headH-8),7,belly);
  /* tunga ute omtöcknad/död */
  if(daze>.1||deadAmt>.1){const tp=Pp(headFw+12,headSd+2,headH-11-open*3);
   seg(jaw,tp,3.2,'#e56a8a');ball(tp,2.2,'#e56a8a');}
  seg(head,jaw,5.5,bodyD);
  if(open>.25){g.fillStyle=horn;
   for(let k=0;k<4;k++){const tp=Pp(headFw+3+k*2.4,headSd,headH-5.5-open);
    g.beginPath();g.moveTo(tp[0]-.8,tp[1]-1);g.lineTo(tp[0],tp[1]+2);g.lineTo(tp[0]+.8,tp[1]-1);g.fill();}}
  seg(head,snout,8,body);ball(head,6.8,body);
  for(const sd of[-1,1]){
   const hb=Pp(headFw-3,headSd+sd*3.6,headH+5),ht=Pp(headFw-14,headSd+sd*6,headH+10);
   g.beginPath();g.moveTo(hb[0]-1.7,hb[1]);
   g.quadraticCurveTo((hb[0]+ht[0])/2,(hb[1]+ht[1])/2-3,ht[0],ht[1]);
   g.lineTo(hb[0]+1.7,hb[1]+.8);g.closePath();
   g.fillStyle=horn;g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke();
   const fb=Pp(headFw-4,headSd+sd*5,headH),ft=Pp(headFw-11,headSd+sd*10,headH+4);
   poly([[fb[0],fb[1]],[ft[0],ft[1]],[fb[0]-2,fb[1]+5]],wing,1);}
  /* ögon: stängda i vila, glödande blick, snurriga omtöcknad, X död */
  for(const sd of[-1,1]){const e=Pp(headFw+5,headSd+sd*3.8,headH+1);
   if(e[2]<head[2]-3.2)continue;
   if(dead){g.strokeStyle='#2a0a0a';g.lineWidth=1.6;
    g.beginPath();g.moveTo(e[0]-2,e[1]-2);g.lineTo(e[0]+2,e[1]+2);
    g.moveTo(e[0]+2,e[1]-2);g.lineTo(e[0]-2,e[1]+2);g.stroke();}
   else if(rest>.5){g.strokeStyle='#2a0a0a';g.lineWidth=1.7;g.lineCap='round';
    g.beginPath();g.moveTo(e[0]-2.4,e[1]);g.quadraticCurveTo(e[0],e[1]+1.4,e[0]+2.4,e[1]);g.stroke();}
   else if(daze>.5){g.strokeStyle='#2a0a0a';g.lineWidth=1.3;
    g.beginPath();for(let k=0;k<=12;k++){const a=k/12*Math.PI*4+tm*3,r=k/12*2.6;
     const px=e[0]+Math.cos(a)*r,py=e[1]+Math.sin(a)*r*.7;
     k?g.lineTo(px,py):g.moveTo(px,py);}g.stroke();}
   else{g.save();g.shadowColor=rage||gaze?'#ff0600':'#ff8a1e';
    g.shadowBlur=baQ()>=1?12+gaze*16:6;
    g.fillStyle=rage?'#ff1405':'#ffd34d';
    g.beginPath();g.ellipse(e[0],e[1],2.1+gaze*1.1,1.4+gaze*.9,0,0,7);g.fill();
    g.fillStyle='#1a0505';g.beginPath();g.ellipse(e[0]+.5,e[1],.7,1.2,0,0,7);g.fill();
    g.restore();
    if(gaze>.1){ /* förstenande blick: blek strålkägla framåt */
     const t1=Pp(headFw+62,headSd+sd*16,headH-6),t2=Pp(headFw+62,headSd+sd*2,headH+8);
     g.save();g.globalCompositeOperation='lighter';
     g.fillStyle='rgba(255,215,90,'+(.13*gaze)+')';
     g.beginPath();g.moveTo(e[0],e[1]);g.lineTo(t1[0],t1[1]);g.lineTo(t2[0],t2[1]);
     g.closePath();g.fill();g.restore();}}}
  const ns=Pp(headFw+15,headSd,headH-2);
  g.fillStyle='#1a0406';g.beginPath();g.arc(ns[0],ns[1],1.1,0,7);g.fill();
  if(o.br&&!dead)glow(Pp(headFw+11,headSd,headH-6),11,'#ffcf5a',.8);
  else if(!dead&&rest<.5&&Math.sin(tm*1.4)>.92)glow(ns,5,'#ff7a2a',.5);
  /* ånga ur näsborrarna: raseri + vaknande */
  if((rage||wake>.2)&&!dead&&baQ()>=1)for(let j=0;j<3;j++){
   const u=(tm*1.4+j/3)%1;
   g.fillStyle='rgba(255,235,219,'+(.34*(1-u)*Math.max(rage?1:0,wake))+')';
   g.beginPath();g.arc(ns[0]+Math.sin(tm*5+j)*u*7,ns[1]-u*17,1+u*4.5,0,7);g.fill();}
 });
 parts.sort((a,b)=>a.z-b.z);for(const p of parts)p.fn();
 /* zzz i vila */
 if(rest>.4&&baQ()>=1){g.save();g.fillStyle='#cfe4ff';g.textAlign='center';
  for(let j=0;j<3;j++){const u=(tm*.45+j/3)%1;
   g.globalAlpha=rest*.85*(1-u);g.font='800 '+(7+u*7)+'px sans-serif';
   g.fillText('z',head[0]+8+u*10,head[1]-12-u*26);}
  g.restore();}
 /* stjärnor omtöcknad */
 if(daze>.1){g.save();
  for(let i=0;i<4;i++){const a=tm*3+i*1.57,sx=head[0]+Math.cos(a)*17,
    sy=head[1]-15+Math.sin(a)*5;
   g.fillStyle=i%2?'#ffe14a':'#fff3a0';g.globalAlpha=daze;
   g.beginPath();for(let j=0;j<10;j++){const r=j%2?1.8:4.6,aa=j*Math.PI/5+tm*4;
    g.lineTo(sx+Math.cos(aa)*r,sy+Math.sin(aa)*r);}g.closePath();g.fill();}
  g.restore();}
 /* rök som virvlar runt kroppen (rökfas) */
 if(smoke>.05&&baQ()>=1){g.save();
  for(let i=0;i<9;i++){const u=(tm*.35+i/9)%1,a=i*2.4+tm*.7;
   const px=Math.cos(a)*(34+u*26),py=-bh+6-u*34+Math.sin(a)*8;
   g.fillStyle='rgba(70,64,62,'+(.22*smoke*(1-u))+')';
   g.beginPath();g.arc(px,py,6+u*13,0,7);g.fill();}
  g.restore();}
 /* röksvans i dödsstörtning */
 if(dying>.05&&baQ()>=1){g.save();
  for(let i=0;i<8;i++){const u=(tm*1.6+i/8)%1,p=Pp(-18-u*52,Math.sin(i*5.3)*7,bh+u*16);
   g.fillStyle='rgba(60,54,52,'+(.42*dying*(1-u))+')';
   g.beginPath();g.arc(p[0],p[1],4+u*11,0,7);g.fill();
   if(i%2)glow(p,5,'#ff7a2a',.4*dying*(1-u));}
  g.restore();}
 /* vrålringar vid vaknande */
 if(wake>.05&&baQ()>=1){g.save();g.strokeStyle='rgba(255,170,80,'+(.5*wake)+')';
  for(let j=0;j<2;j++){const u=((1-wake)+j*.35)%1;
   g.lineWidth=2.2*(1-u)+.6;g.beginPath();
   g.ellipse(head[0]+14,head[1]-2,10+u*44,(10+u*44)*.55,0,0,7);g.stroke();}
  g.restore();}
 /* special: eldstråle rakt nedåt i luften (som på arket) */
 if(o.br&&flying&&!dead){
  const m=Pp(headFw+12,headSd,headH-7);
  const gy=alt*150/K;
  g.save();g.globalCompositeOperation='lighter';
  const wob=Math.sin(tm*26)*1.5;
  const gr=g.createLinearGradient(m[0],m[1],m[0]+wob,gy);
  gr.addColorStop(0,'rgba(255,246,200,.95)');gr.addColorStop(.4,'rgba(255,190,60,.85)');
  gr.addColorStop(1,'rgba(255,90,20,.55)');
  g.strokeStyle=gr;g.lineCap='round';
  g.lineWidth=7;g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(m[0]+wob,gy);g.stroke();
  g.strokeStyle='rgba(255,255,240,.9)';g.lineWidth=2.6;
  g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(m[0]+wob,gy);g.stroke();
  glow([m[0]+wob,gy],26,'#ffb03a',.85);
  for(let i=0;i<7;i++){const u=(tm*2.2+i/7)%1;
   glow([m[0]+wob*u+(Math.sin(i*7.3)*8)*u,m[1]+(gy-m[1])*u],5+u*7,'#ff9a2e',.5*(1-u));}
  g.restore();
 }
 /* raseri-glöd + stigande glöd från liket */
 if(rage&&!dead&&baQ()>=1)for(let i=0;i<5;i++){
  const u=(tm*.9+i*.2)%1;
  glow([Math.sin(i*9.1+tm)*34,-bh-u*36],4+u*5,'#ff5a1e',.4*(1-u));}
 if(dead&&baQ()>=1)for(let i=0;i<6;i++){
  const u=(tm*.5+i/6)%1;
  glow([Math.sin(i*8.7+tm*.8)*30,-8-u*42],3+u*4,'#ff8a3a',.45*(1-u));}
 g.restore();
}

/* Fas-derivering: läs DM/drState()/DEV/NA (finns i spelet, ej i ark) */
const nidTr={ph:-1,fly:0,alt:0,wakeT:-9,landT:-9,touchT:-9};
function nidPose(x,y,f,tm,o){
 const p=Object.assign({},o);
 try{
  if(o.corpse!=null||o.dead){
   if(p.deadT==null&&typeof NA!=='undefined'&&NA.deadT)
    p.deadT=Math.max(0,(performance.now()-NA.deadT)/1000);
   return p;}
  if(typeof Z==='undefined'||!Z||Z.z!=='drake'||typeof DM==='undefined'||!DM)
   return p;
  const s=(typeof drState==='function')?drState():null;
  const ph=s?s.ph:(DM.ph||0), fl=s?!!s.fl:!!DM.fly;
  const alt=o.alt||0, now=performance.now();
  if(nidTr.ph===0&&ph===1)nidTr.wakeT=tm;
  if(nidTr.fly&&!fl&&ph>0)nidTr.landT=tm;
  if(nidTr.alt>=.12&&alt<.12&&tm-nidTr.landT<2.5)nidTr.touchT=tm;
  nidTr.ph=ph;nidTr.fly=fl?1:0;nidTr.alt=alt;
  const evs=(s&&s.ev)||[];
  const has=(k,cond)=>evs.some(e=>e.k===k&&(!cond||cond(e)));
  p.rest=ph===0?1:0;
  p.wake=clamp(1-(tm-nidTr.wakeT)/1.5,0,1);
  p.daze=s&&s.dz?1:0;
  p.dying=s&&s.dy?1:0;
  p.combat=(ph===1||ph===3||ph===5)&&!fl&&!p.daze&&!p.dying?1:0;
  p.breath=has('cone',e=>e.t>0)?clamp(1.15-(evs.find(e=>e.k==='cone'&&e.t>0).t)/1.7,0,1):0;
  if(p.breath>0)p.br=true;
  if(fl&&has('flame',e=>e.t>-.2))p.br=true; /* eldstråle i luften */
  p.gaze=has('stun',e=>e.t>0)?1:0;
  p.smoke=(ph===4&&fl)||has('smoke',e=>e.t<=0&&(e.d||0)+e.t>0)?.85:0;
  p.crash=has('crash',e=>e.t>-.6)?1:0;
  if(p.crash)p.dying=1;
  p.land=(!fl&&alt>.03&&tm-nidTr.landT<3)?clamp(.45+.55*(1-alt),0,1)
    :clamp(1-(tm-nidTr.landT)/.9,0,1)*.6;
  if(fl)p.land=0;
  p.touch=clamp(1-(tm-nidTr.touchT)/.55,0,1);
  if(p.dying){p.land=0;p.combat=0;}
  p.rage=!!(o.rage||(s&&s.en)||DM.en);
 }catch(e){}
 return p;
}
/* Nidhögg: röd drake i 16 riktningar + klosvep vid närstrid.
   NA-effekterna från 11-start (squash vid lyft/landning, lik-alpha)
   återskapas här eftersom den här wrappern ersätter 11-starts. */
if(typeof drawNid==='function'){
 drawNid=function(x,y,f,tm,o){
  o=o||{};
  const p=nidPose(x,y,f,tm,o);
  g.save();
  try{
   if(typeof NA!=='undefined'&&NA.sq>0&&o.corpse==null){
    const q=Math.sin(Math.min(1,NA.sq)*Math.PI*.5)*Math.min(1,NA.sq);
    g.translate(x,y);g.scale(1+q*.1,1-q*.16);g.translate(-x,-y);}
   if(o.corpse!=null)g.globalAlpha*=clamp(o.corpse,0,1);
   /* EnemyMotion-lean/lift som 11-starts wrapper gjorde */
   try{if(typeof enemyMotion==='function'&&typeof EnemyMotion!=='undefined'
     &&typeof DM!=='undefined'&&o.corpse==null){
    const pose=EnemyMotion.pose(enemyMotion(DM));
    if(pose){const reach=pose.lean*pose.power*24;
     g.translate(Math.cos(f)*reach,Math.sin(f)*reach-pose.lift*pose.power*40);}}}catch(e){}
   drawNidDragon(x,y,f,tm,p);
  }finally{g.restore();}
  try{
   if(o.lunge>0){const q=clamp(1-o.lunge/.3,0,1);
    if(q>.15&&q<.85){g.save();g.translate(x+Math.cos(f)*86,y-44+Math.sin(f)*40);
     g.rotate(f);swoosh(0,0,86,-1.5,1.1,'#ff8a3a',Math.sin(Math.PI*(q-.15)/.7));g.restore();}}
  }catch(e){}
 };
}
/* Skepnad (morph): hjältefiguren får lila skimmer så fasen syns */
if(typeof drEnts==='function'){
 const _drEntsNid=drEnts;
 drEnts=function(ents,tm){
  _drEntsNid(ents,tm);
  try{
   if(typeof Z!=='undefined'&&Z&&Z.z==='drake'&&typeof DM!=='undefined'
     &&DM&&!DM.dead&&DM.mo){
    ents.push({y:DM.y+2,d:()=>{g.save();
     g.globalCompositeOperation='lighter';
     for(let i=0;i<3;i++){const u=(tm*.8+i/3)%1;
      g.strokeStyle='rgba(190,110,255,'+(.55*(1-u))+')';g.lineWidth=2.4;
      g.beginPath();g.ellipse(DM.x,DM.y-34-u*26,30+u*22,12+u*9,0,0,7);g.stroke();}
     glow([DM.x,DM.y-46],52,'#b46aff',.30+.12*Math.sin(tm*5));
     g.restore();}});}
  }catch(e){}
 };
}

if(typeof v6World==='function'){
 const _v6=v6World;
 v6World=function(tm){const r=_v6.apply(this,arguments);
  try{pollDeaths(tm);drawCorpses(tm);}catch(e){}
  return r;};
}
globalThis.BossAnim={draw:RAID_DRAW,pose:baPose,kind:raidKind,corpses,spawnCorpse,drawNidDragon,nidPose,nidDir:()=>nidLastDir};
})();

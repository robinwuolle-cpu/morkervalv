/* Mörkervalv · julfestival.js — Nilrikets arena blir festivalområde
   (Robin 2026-12-23): den 24 december prick klockan 00:01 förvandlas
   arenan enligt den traditionella jultomtehistorien om shamaner och
   röd flugsvamp — jättestor julgran i mitten, renar med röd näsa,
   släde, julklappar, shaman-tomte med trumma, flugsvampsring,
   ljusslingor, snö på marken och snöfall. Festivalen pågår
   24 dec 00:01 till 27 dec 00:00 lokal tid varje år.
   Admin kan förhandsvisa med /jul (växlar på/av lokalt för test).
   Julklapparna under granen kan öppnas en gång per dag och klapp.
   Flugsvamparna i ringen kan ätas (interact) för magi (1 timme, sväv 60 s):
   jätte/mini/djurform/tomteform/snögubbe/regnbåge/sväv/studs.
   Julmusik i arenan: shaman-tomtens trumma (118 bpm, i takt med
   armarna), bjällror, drone och bjällerklang-melodi ersätter
   zonmusiken i arenan och tonar ut med avståndet från mitten. */
(function(){
'use strict';
const CX=210.5*T,CY=210.5*T,CR=33*T;
let force=null,wasOn=null;
function julWin(now){now=now||Date.now();const y=new Date(now).getFullYear();
 const s=new Date(y,11,24,0,1,0,0).getTime(),e=new Date(y,11,27,0,0,0,0).getTime();
 return now>=s&&now<e}
const julOn=()=>force!=null?force:julWin();
const here=()=>julOn()&&typeof Z!=='undefined'&&Z&&Z.z==='egypt';
window.__jul={on:julOn,win:julWin,force:v=>{force=v}};
const COLS=['#ff3b3b','#ffd34d','#3a7aff','#7dff9a','#ff7ad9','#ffb347'];
/* deterministisk pseudo-slump ur index (samma festival för alla) */
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- julklapparna under granen ---------- */
const GIFTS=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2+.26,r=(3.2+(i%3)*1.5)*T;
 GIFTS.push({i,x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r*.72+34,c:COLS[i%6],c2:COLS[(i+3)%6],s:.8+rnd(i)*.7})}
const giftId=i=>'jul'+new Date().getFullYear()+'-'+dayKey().split('-').slice(1).join('-')+':'+i;
const giftOpen=i=>hero&&hero.ch.includes(giftId(i));
function openGift(gf){if(!here()||giftOpen(gf.i))return;
 hero.ch.push(giftId(gf.i));cntAdd('gift');cntAdd('julgift');
 const g2=250+hero.lvl*15+(Math.random()*400|0);hero.gold+=g2;
 let extra='';const roll=Math.random();
 if(roll<.18){gainMat('orb',1);extra=' och +1 orb'}
 else if(roll<.55){const it=mkItem(Math.max(10,hero.lvl),.45,hero.cls);
  if(bagAdd(it))extra=' och '+it.n;else loot.push({x:gf.x,y:gf.y+26,k:'sak',it})}
 pop(gf.x,gf.y-70,'+'+g2+' guld','#f2d04a');
 msg('🎁 Julklapp från shaman-tomten! +'+g2+' guld'+extra);
 fxAdd({k:'ring',x:gf.x,y:gf.y,r:90,c:'#ffd34d',t:.7,m:.7});
 fxAdd({k:'pillar',x:gf.x,y:gf.y,t:1.2,m:1.2});try{snd('lvl')}catch(e){}
 dirty=1;save()}
const _findActJ=findAct;
findAct=function(){if(here()&&P.dead<=0&&!chan){
  let best=null,bd=110;
  for(const gf of GIFTS){if(giftOpen(gf.i))continue;
   const d=Math.hypot(P.x-gf.x,P.y-gf.y);if(d<bd){bd=d;best=gf}}
  let bs=null,bsd=125;
  for(const sh of SHROOMS){if(sh.eaten&&performance.now()-sh.eaten<20000)continue;
   const d=Math.hypot(P.x-sh.x,P.y-sh.y);if(d<bsd){bsd=d;bs=sh}}
  if(bs&&(!best||bsd<bd))return{k:'julsvamp',show:1,l:'Ät flugsvampen 🍄',f:()=>eatShroom(bs)};
  if(best)return{k:'julgift',show:1,l:'Öppna julklappen 🎁',f:()=>openGift(best)}}
 return _findActJ()};
const _doActJ=doAct;
doAct=function(){if(ACT&&(ACT.k==='julgift'||ACT.k==='julsvamp')){ACT.f();return}return _doActJ()};
/* ---------- flugsvampseffekter (Robin 2026-12-23): klicka/ät en
   flugsvamp i ringen så händer något magiskt i 1 timme (svävande 60 s) —
   jätteform, miniform, djurform, tomteform, snögubbeform,
   regnbåge, svävande eller studsande. Effekten syns för andra
   spelare via lk.jm (djurformen via vanliga lk.fo). ---------- */
const SHROOMS=[];
for(let i=0;i<26;i++){const a=i/26*6.283+.12,r=(27.5+(i%3)*1.9)*T;
 if(Math.abs(a-Math.PI/2)<.14||Math.abs(a-3*Math.PI/2)<.14)continue;
 SHROOMS.push({i,x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r,s:.75+rnd(i+20)*1.15,eaten:0})}
let eff=null;
const EFFN={jatte:'Jätteform! Du är enorm i 1 timme 🍄',
 mini:'Miniform! Pytteliten och snabb i 1 timme 🍄',
 djur:'Djurform! Shamanens magi förvandlar dig 🐾',
 tomte:'Tomteform! Ho ho ho i 1 timme 🎅',
 sno:'Snögubbeform! Kall och tålig i 1 timme ⛄',
 regn:'Regnbågsmagi! Regnbåge, glitter och färgspår i 1 timme 🌈',
 svav:'Du svävar och flyger över väggar i 60 sekunder! 🎈',
 studs:'Studsform! Boing boing i 1 timme 🍄'};
function clearEff(){if(!eff)return;
 if(eff.form&&P.form===eff.form){P.form=eff.prevForm||0;try{recalc()}catch(e){}}
 eff=null}
function applyEff(k){clearEff();
 const dur=k==='svav'?60:3600;eff={k,until:performance.now()+dur*1000,prevForm:P.form,form:0};
 if(k==='jatte')setBuff('dmg',1.3,dur);
 else if(k==='mini')setBuff('haste',1.5,dur);
 else if(k==='djur'){eff.form=Math.random()<.5?1:2;P.form=eff.form;P.mounted=false;try{recalc()}catch(e){}}
 else if(k==='sno')setBuff('dr',.7,dur);
 else if(k==='regn')setBuff('dmg',1.15,dur);
 else if(k==='studs')setBuff('haste',1.25,dur);
 msg(EFFN[k]);
 pop(P.x,P.y-110,EFFN[k].split('!')[0]+'!','#ff8a9a');
 fxAdd({k:'ring',x:P.x,y:P.y,r:110,c:'#ff5a6a',t:.8,m:.8});
 fxAdd({k:'pillar',x:P.x,y:P.y,t:1.2,m:1.2});
 for(let i=0;i<14;i++)fxAdd({k:'puff',x:P.x+(Math.random()-.5)*70,
  y:P.y-20-Math.random()*70,c:COLS[i%6],t:.9,m:.9});
 try{snd('lvl')}catch(e){}}
function eatShroom(sh){if(!here()||P.dead>0)return;
 sh.eaten=performance.now();
 const ks=Object.keys(EFFN).filter(k=>!eff||eff.k!==k);
 applyEff(ks[Math.random()*ks.length|0])}
window.__jul.eff=()=>eff;window.__jul.fly=()=>!!(eff&&eff.k==='svav'&&performance.now()<eff.until);window.__jul.eat=applyEff;window.__jul.shrooms=SHROOMS;
/* effekten över nätverket: lk.jm = skala (jätte/mini) eller formnamn */
const _lkFullJ=lkFull;
lkFull=function(){const o=_lkFullJ();
 if(eff&&performance.now()<eff.until){
  if(eff.k==='jatte')o.jm=2.3;else if(eff.k==='mini')o.jm=.45;
  else o.jm=eff.k}
 return o};
const _fixLookJ=fixLook;
fixLook=function(l){const o=_fixLookJ(l);
 if(l&&typeof l==='object'){
  if(typeof l.jm==='number'&&l.jm>=.3&&l.jm<=2.6)o.jm=l.jm;
  else if(['tomte','sno','regn','svav','studs','djur'].includes(l.jm))o.jm=l.jm}
 return o};
/* tomte-/snögubbefigur + skalning/sväv/studs/regnbåge i alla ritvägar */
/* 18 vinklar (Robin 2026-12-23): psi = PI/2-f som hero360, delar
   projiceras med rot(lon,R) — ansikte fram, säck/svans bak, armar/
   ben på sidorna, så figuren vrider sig runt hela varvet. */
const psiOf=f=>{let t=Math.PI/2-f;return Math.atan2(Math.sin(t),Math.cos(t))};
function santaFig(f,wk,sw,hurt,tm){const psi=psiOf(f),sT=Math.sin(psi),cP=Math.cos(psi);
 const rot=(lon,R)=>{const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}};
 const bw=.6+.4*Math.abs(cP),front=cP>-.25;
 g.save();g.translate(0,Math.abs(Math.sin(wk))*-3);
 shadow(0,3,26);
 const sack=()=>{const r=rot(Math.PI,24);g.fillStyle='#7a4a26';
  g.beginPath();g.ellipse(r.x,-58,13*bw+3,18,.2*sT,0,7);g.fill();
  g.fillStyle='#8a5a30';g.beginPath();g.ellipse(r.x-3,-66,6,8,0,0,7);g.fill()};
 const arm=sd=>{const r=rot(sd*Math.PI/2,20);if(r.z<-.55)return;
  const swg=sd>0&&sw>0?-34:Math.sin(wk)*9*sd;
  g.strokeStyle=hurt>0?'#fff':'#c81e2e';g.lineWidth=11;g.lineCap='round';
  g.beginPath();g.moveTo(r.x*.8,-68);g.lineTo(r.x+sd*8,-44+swg);g.stroke();
  g.fillStyle='#f0c8a0';g.beginPath();g.arc(r.x+sd*9,-42+swg,6,0,7);g.fill()};
 if(rot(Math.PI,1).z<0)sack();
 arm(-1);
 /* ben/stövlar projicerade */
 g.fillStyle='#2a1a10';
 for(const sd of[-1,1]){const r=rot(sd*Math.PI/2,11),st=Math.sin(wk)*sd*7*Math.abs(cP);
  g.fillRect(r.x-6+st,-16,12,14);g.fillRect(r.x-7+st+sT*4,-5,16,6)}
 /* kappa: bred fram/bak, smal i profil */
 g.fillStyle=hurt>0?'#fff':'#c81e2e';g.beginPath();
 g.moveTo(-24*bw,0);g.quadraticCurveTo(-30*bw,-52,-13*bw,-76);g.lineTo(13*bw,-76);
 g.quadraticCurveTo(30*bw,-52,24*bw,0);g.quadraticCurveTo(0,7,-24*bw,0);g.fill();
 g.fillStyle='#f3ead8';g.fillRect(-24*bw,-9,48*bw,8);
 if(front){const r=rot(0,4);g.fillRect(r.x-4,-76,8,68)}
 g.fillStyle='#2a1a10';g.fillRect(-22*bw,-38,44*bw,9);
 if(front){const r=rot(0,22);g.fillStyle='#ffd34d';
  g.fillRect(r.x-6,-39,12,11);g.fillStyle='#2a1a10';g.fillRect(r.x-2,-36,4,5)}
 if(rot(Math.PI,1).z>=0)sack();
 arm(1);
 /* huvud: skägg runt om, ansikte bara framåt */
 const hx=sT*5;
 g.fillStyle='#f3ead8';g.beginPath();g.ellipse(hx,-88,19*bw+3,25,0,0,7);g.fill();
 if(cP>-.6){g.fillStyle='#f0c8a0';g.beginPath();
  g.ellipse(hx+sT*4,-99,14*bw+2,12,0,0,7);g.fill()}
 if(front){const n=rot(0,15);g.fillStyle='#e86a5a';
  g.beginPath();g.arc(n.x,-94,5,0,7);g.fill();
  g.fillStyle='#2a1a10';
  for(const sd of[-1,1]){const e=rot(sd*.42,14);
   if(e.z>0){g.beginPath();g.arc(e.x,-102,2.2,0,7);g.fill()}}
  g.fillStyle='rgba(240,140,130,.7)';
  for(const sd of[-1,1]){const e=rot(sd*.85,14);
   if(e.z>.2){g.beginPath();g.arc(e.x,-95,4.2,0,7);g.fill()}}}
 /* luva: toppen faller bakåt */
 const tip=rot(Math.PI,30);
 g.fillStyle='#c81e2e';g.beginPath();
 g.moveTo(hx-13*bw,-106);g.quadraticCurveTo(hx-8,-140,hx+6,-143);
 g.quadraticCurveTo(tip.x,-142,tip.x,-118+Math.sin(tm*5)*2);
 g.quadraticCurveTo(hx+10,-112,hx+13*bw,-104);g.lineTo(hx-13*bw,-106);g.fill();
 g.fillStyle='#f3ead8';g.fillRect(hx-14*bw-2,-110,32*bw+4,8);
 g.beginPath();g.arc(tip.x,-115+Math.sin(tm*5)*2,6.5,0,7);g.fill();
 g.restore()}
function snowFig(f,wk,sw,hurt,tm){const psi=psiOf(f),sT=Math.sin(psi),cP=Math.cos(psi);
 const rot=(lon,R)=>{const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}};
 const bw=.62+.38*Math.abs(cP),front=cP>-.25;
 g.save();g.translate(0,Math.abs(Math.sin(wk))*-2.5);
 shadow(0,3,28);
 const wh=hurt>0?'#ffd9d9':'#f4faff',sh=hurt>0?'#ffb3b3':'#c9ddef';
 const arm=sd=>{const r=rot(sd*Math.PI/2,18);if(r.z<-.55)return;
  const ey=-58+(sd>0?(sw>0?-26:Math.sin(wk)*8):-Math.sin(wk)*8);
  g.strokeStyle='#5f3d24';g.lineWidth=4.5;g.lineCap='round';
  g.beginPath();g.moveTo(r.x,-60);g.lineTo(r.x+sd*20,ey);g.stroke();
  g.beginPath();g.moveTo(r.x+sd*13,ey+2);g.lineTo(r.x+sd*20,ey-8);g.stroke();
  g.beginPath();g.moveTo(r.x+sd*16,ey+1);g.lineTo(r.x+sd*26,ey-3);g.stroke()};
 arm(-1);
 g.fillStyle=wh;g.beginPath();g.ellipse(0,-20,27*bw+4,21,0,0,7);g.fill();
 g.fillStyle=sh;g.beginPath();g.ellipse(sT*6,-13,19*bw+3,12,0,0,7);g.fill();
 g.fillStyle=wh;g.beginPath();g.ellipse(0,-55,20*bw+3,18,0,0,7);g.fill();
 g.beginPath();g.arc(sT*3,-86,15,0,7);g.fill();
 if(front){g.fillStyle='#2a2a3a';const r=rot(0,18);
  for(const y of[-62,-52,-42]){g.beginPath();g.arc(r.x*.4,y,2.8,0,7);g.fill()}}
 /* halsduk + svans bak */
 g.fillStyle='#c81e2e';g.fillRect(-15*bw-2,-76,30*bw+4,9);
 const sc=rot(Math.PI,14);
 g.fillRect(sc.x-4,-68,9,20+Math.sin(tm*4)*2);
 g.fillStyle='#ffd34d';g.fillRect(sc.x-4,-52,9,4);
 arm(1);
 /* ansikte fram, morot pekar dit näsan pekar */
 if(front){g.fillStyle='#2a2a3a';
  for(const sd of[-1,1]){const e=rot(sd*.45,13);
   if(e.z>0){g.beginPath();g.arc(e.x,-90,2.4,0,7);g.fill()}}
  const n=rot(0,13),nl=8+16*Math.max(0,cP);
  g.fillStyle='#ff7a1a';g.beginPath();
  g.moveTo(n.x,-85);g.lineTo(n.x+sT*nl+ (Math.abs(sT)<.3?nl*.7:0),-82);
  g.lineTo(n.x,-80);g.closePath();g.fill();
  g.strokeStyle='#2a2a3a';g.lineWidth=2;g.beginPath();
  g.arc(n.x*.6,-80,7,.3,2.4);g.stroke()}
 /* hatt */
 const hx=sT*3;g.fillStyle='#2a2a3a';
 g.fillRect(hx-13*bw-2,-104,26*bw+4,5);g.fillRect(hx-9*bw-1,-122,18*bw+2,19);
 g.fillStyle='#c81e2e';g.fillRect(hx-9*bw-1,-108,18*bw+2,5);
 g.restore()}
function animalFig(fo,f,wk,sw,hurt,tm){const psi=psiOf(f),sT=Math.sin(psi),cP=Math.cos(psi);
 const rot=(lon,R)=>{const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}};
 const bear=fo!==2,b=bear?1:.72;
 g.save();shadow(0,3,26*b);
 const col=hurt>0?'#fff':bear?'#6b4a2e':'#2a2030',dark=bear?'#3a2414':'#17121f';
 /* svans bak */
 const tl=rot(Math.PI,24*b);
 g.strokeStyle=col;g.lineWidth=(bear?5:3.5)*b;g.lineCap='round';
 g.beginPath();g.moveTo(tl.x*.8,-22*b);
 g.quadraticCurveTo(tl.x,-(bear?18:30)*b+Math.sin(tm*4)*3*b,tl.x+sT*4,-(bear?12:38)*b);g.stroke();
 /* ben: fyra, projicerade, gångfas */
 g.fillStyle=col;
 const legs=[[.9,1],[.45,-1],[-.45,1],[-.9,-1]];
 for(const[lon,ph]of legs){const r=rot(lon,20*b),st=Math.sin(wk)*ph*5*b*Math.abs(cP);
  g.fillRect(r.x-3.5*b+st,-15*b,7*b,15*b+Math.sin(wk)*ph*2*b)}
 /* kropp: lång i profil, rund fram/bak */
 const bl=(14+14*Math.abs(sT))*b;
 g.beginPath();g.ellipse(0,-24*b,bl,15*b,0,0,7);g.fill();
 g.fillStyle=dark;g.globalAlpha=.35;
 g.beginPath();g.ellipse(-sT*4*b,-17*b,bl*.7,8*b,0,0,7);g.fill();g.globalAlpha=1;
 /* huvud fram */
 const hd=rot(0,24*b),hx=hd.x,hy=-32*b;
 g.fillStyle=col;g.beginPath();g.arc(hx,hy,(bear?11:7.5)*b,0,7);g.fill();
 for(const sd of[-1,1]){const e=rot(sd*.55,24*b);
  if(bear){g.beginPath();g.arc(e.x,hy-10*b,4.5*b,0,7);g.fill()}
  else{g.beginPath();g.moveTo(e.x-3*b,hy-5*b);g.lineTo(e.x,hy-13*b);
   g.lineTo(e.x+3.5*b,hy-5*b);g.closePath();g.fill()}}
 if(cP>-.5){const sn=rot(0,33*b);
  g.fillStyle=bear?'#8a6242':dark;
  g.beginPath();g.ellipse(sn.x,hy+3*b,6*b,4.5*b,0,0,7);g.fill();
  g.fillStyle='#111';g.beginPath();g.arc(sn.x+sT*3*b,hy+1*b,2.2*b,0,7);g.fill();
  for(const sd of[-1,1]){const e=rot(sd*.5,30*b);
   if(e.z>.1){g.fillStyle=bear?'#111':'#7dff6a';
    g.beginPath();g.arc(e.x,hy-3*b,1.8*b,0,7);g.fill()}}}
 if(sw>0){const sn=rot(0,36*b);g.strokeStyle='#fff';g.lineWidth=2;
  for(let i=0;i<3;i++){g.beginPath();g.moveTo(sn.x,hy-4*b+i*5*b);
   g.lineTo(sn.x+sT*14*b+(Math.abs(sT)<.3?10*b:0),hy-9*b+i*5*b);g.stroke()}}
 g.restore()}
const _drawHeroJ=drawHero;
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const jm=lk&&lk.jm;
 if(!jm||dead||(lk&&lk.mo))return _drawHeroJ.apply(this,arguments);
 if(jm==='tomte'||jm==='sno'){g.save();g.translate(x,y);
  (jm==='tomte'?santaFig:snowFig)(f,wk,sw,hurt,tm);g.restore();return}
 if(jm==='djur'){g.save();g.translate(x,y);
  animalFig(lk.fo||1,f,wk,sw,hurt,tm);g.restore();return}
 if(typeof jm==='number'){g.save();g.translate(x,y);g.scale(jm,jm);
  try{return _drawHeroJ.call(this,0,0,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref)}
  finally{g.restore()}}
 if(jm==='svav'){const bob=-46+Math.sin(tm*2.6)*7;
  g.save();g.fillStyle='rgba(30,50,90,.3)';
  g.beginPath();g.ellipse(x,y+2,17,5,0,0,7);g.fill();g.restore();
  const r=_drawHeroJ.call(this,x,y+bob,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref);
  g.save();for(let i=0;i<6;i++){const a=tm*3+i*1.047;
   g.fillStyle=COLS[i%6];g.globalAlpha=.7;
   g.beginPath();g.arc(x+Math.cos(a)*30,y+bob-34+Math.sin(a*1.6)*20,3,0,7);g.fill()}
  g.restore();return r}
 if(jm==='studs'){const b=Math.abs(Math.sin(tm*7));
  g.save();g.translate(x,y-b*20);g.scale(1+(1-b)*.16,1-(1-b)*.2);
  try{return _drawHeroJ.call(this,0,0,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref)}
  finally{g.restore()}}
 if(jm==='regn'){const r=_drawHeroJ.apply(this,arguments);
  g.save();
  /* regnbågsring på marken + båge över huvudet */
  g.lineWidth=4;for(let i=0;i<6;i++){g.strokeStyle=COLS[i];g.globalAlpha=.55;
   g.beginPath();g.ellipse(x,y+2,44-i*4,(44-i*4)*.42,0,tm*1.5+i*.5,tm*1.5+i*.5+4.2);g.stroke()}
  g.lineWidth=6;g.lineCap='round';
  for(let i=0;i<6;i++){g.strokeStyle=COLS[i];g.globalAlpha=.8;
   g.beginPath();g.arc(x,y-6,82-i*7,Math.PI*1.02,Math.PI*1.98);g.stroke()}
  /* färgspår bakom + stigande glitter + stjärnor */
  for(let i=0;i<22;i++){const ph=(tm*.9+i/22)%1,a=i*2.4;
   g.fillStyle=COLS[i%6];g.globalAlpha=(1-ph)*.9;
   g.beginPath();g.arc(x+Math.cos(a)*34*(1-ph*.4),y-6-ph*96,2+3*(1-ph),0,7);g.fill()}
  for(let i=0;i<10;i++){const a=tm*2.6+i*.628,sx=x+Math.cos(a)*46,sy=y-50+Math.sin(a*1.7)*34;
   g.fillStyle=COLS[i%6];g.globalAlpha=.95;g.beginPath();
   for(let k2=0;k2<8;k2++){const rr=k2%2?2:6,aa=k2*Math.PI/4+tm*3;
    const px=sx+Math.cos(aa)*rr,py=sy+Math.sin(aa)*rr;
    k2?g.lineTo(px,py):g.moveTo(px,py)}
   g.closePath();g.fill()}
  g.globalAlpha=1;g.restore();return r}
 return _drawHeroJ.apply(this,arguments)};
/* ---------- golv: snö över hela arenan (invPortal = golvpasset) ---------- */
const _invPortalJ=invPortal;
invPortal=function(tm){if(here()){
  g.save();
  /* snötäcke */
  const gr=g.createRadialGradient(CX,CY,40,CX,CY,CR);
  gr.addColorStop(0,'rgba(226,238,250,.94)');gr.addColorStop(.75,'rgba(205,224,243,.94)');gr.addColorStop(1,'rgba(178,203,230,.94)');
  g.fillStyle=gr;g.beginPath();g.ellipse(CX,CY,CR,CR,0,0,7);g.fill();
  /* glittrande snökristaller + drivor */
  for(let i=0;i<260;i++){const a=rnd(i)*6.283,r=Math.sqrt(rnd(i+900))*CR*.98;
   const x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r;
   g.fillStyle='rgba(255,255,255,'+(.35+.55*Math.abs(Math.sin(tm*2+i)))+')';
   g.beginPath();g.arc(x,y,1.6+rnd(i+7)*2.2,0,7);g.fill()}
  for(let i=0;i<46;i++){const a=rnd(i+300)*6.283,r=(.25+.72*rnd(i+400))*CR;
   const x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r,w=26+rnd(i+500)*54;
   g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(x,y,w,w*.3,0,0,7);g.fill();
   g.fillStyle='rgba(170,200,235,.35)';g.beginPath();g.ellipse(x+3,y+4,w*.8,w*.22,0,0,7);g.fill()}
  /* dansring runt granen: röd/guld matta med runor */
  g.strokeStyle='rgba(179,18,42,.85)';g.lineWidth=14;
  g.beginPath();g.ellipse(CX,CY+30,7.6*T,7.6*T*.72,0,0,7);g.stroke();
  g.strokeStyle='#d9a441';g.lineWidth=3;g.setLineDash([16,12]);g.lineDashOffset=-tm*24;
  g.beginPath();g.ellipse(CX,CY+30,7.6*T,7.6*T*.72,0,0,7);g.stroke();g.setLineDash([]);
  for(let i=0;i<24;i++){const a=i/24*6.283+tm*.05;
   g.fillStyle=COLS[i%6];g.beginPath();
   g.arc(CX+Math.cos(a)*7.6*T,CY+30+Math.sin(a)*7.6*T*.72,4.5,0,7);g.fill()}
  /* renarnas landningsbana österut: ljusrad */
  for(let i=0;i<14;i++){const x=CX+(10+i*1.55)*T;
   for(const s of[-1,1]){g.fillStyle=COLS[(i+(s>0?3:0))%6];
    g.globalAlpha=.55+.45*Math.sin(tm*5+i*1.3);
    g.beginPath();g.arc(x,CY+3.4*T+s*1.7*T,5,0,7);g.fill()}}
  g.globalAlpha=1;g.restore()}
 _invPortalJ(tm)};
/* ---------- figurer & dekor (djupsorterat via v5Ents) ---------- */
function shadow(x,y,w){g.fillStyle='rgba(30,50,90,.28)';
 g.beginPath();g.ellipse(x,y,w,w*.3,0,0,7);g.fill()}
function gift(x,y,s,c,c2,opened,tm){g.save();g.translate(x,y);g.scale(s,s);
 shadow(0,3,20);
 g.fillStyle=opened?'#8a7a68':c;g.fillRect(-16,-20,32,20);
 g.fillStyle=opened?'#6a5a4a':c2;g.fillRect(-3,-20,6,20);
 if(opened){g.save();g.translate(-14,-22);g.rotate(-.7);
  g.fillStyle='#8a7a68';g.fillRect(-16,-7,32,7);g.restore()}
 else{g.fillStyle=c2;g.fillRect(-18,-27,36,8);g.fillRect(-3,-27,6,8);
  g.strokeStyle=c2;g.lineWidth=3;
  for(const sd of[-1,1]){g.beginPath();g.ellipse(sd*7,-31,7,4.5,sd*.6,0,7);g.stroke()}
  g.fillStyle='rgba(255,230,150,'+(.5+.5*Math.sin(tm*4+x))+')';
  g.beginPath();g.arc(0,-31,3,0,7);g.fill()}
 g.restore()}
function mushroom(x,y,s,tm,ph){g.save();g.translate(x,y);g.scale(s,s);
 shadow(0,3,26);
 g.fillStyle='#f3e6cf';g.beginPath();
 g.moveTo(-8,0);g.quadraticCurveTo(-6,-26,-4,-34);g.lineTo(5,-34);
 g.quadraticCurveTo(8,-24,9,0);g.closePath();g.fill();
 g.fillStyle='rgba(190,160,120,.6)';g.fillRect(-8,-12,17,4);
 const sway=Math.sin(tm*1.4+ph)*.03;g.rotate(sway);
 g.fillStyle='#c81e2e';g.beginPath();
 g.moveTo(-30,-30);g.quadraticCurveTo(-28,-62,0,-64);
 g.quadraticCurveTo(28,-62,30,-30);g.quadraticCurveTo(0,-20,-30,-30);g.fill();
 g.fillStyle='#e83a4a';g.beginPath();
 g.moveTo(-30,-30);g.quadraticCurveTo(-20,-52,0,-54);
 g.quadraticCurveTo(20,-52,30,-30);g.quadraticCurveTo(0,-24,-30,-30);g.fill();
 g.fillStyle='#fff8ec';
 for(let i=0;i<9;i++){const a=rnd(ph*10+i)*6.28,r=6+rnd(i+ph)*20;
  g.beginPath();g.ellipse(Math.cos(a)*r,-40-Math.abs(Math.sin(a))*14+rnd(i)*6,
   3+rnd(i+3)*3.4,2.2+rnd(i+5)*2,0,0,7);g.fill()}
 /* glödande sporer */
 for(let i=0;i<5;i++){const a=tm*.7+i*1.256+ph;
  g.fillStyle='rgba(255,190,120,'+(.4+.4*Math.sin(tm*3+i+ph))+')';
  g.beginPath();g.arc(Math.cos(a)*30,-44+Math.sin(a*1.7)*14,2.4,0,7);g.fill()}
 g.restore()}
function tree(tm){const x=CX,y=CY+46;g.save();g.translate(x,y);
 shadow(0,8,190);
 /* stam */
 g.fillStyle='#4a2f1c';g.fillRect(-17,-120,34,126);
 g.fillStyle='#5f3d24';g.fillRect(-17,-120,12,126);
 /* jättegran: 7 lager */
 const layers=7;
 for(let i=0;i<layers;i++){const f=i/(layers-1);
  const w=250-f*196,top=-150-f*430,bot=top+128;
  const sway=Math.sin(tm*1.1+i*.7)*3*(f+.3);
  g.fillStyle=['#14532d','#17603a','#1b6e42','#1f7a48','#23854f','#279156','#2b9d5d'][i];
  g.beginPath();g.moveTo(-w,bot);
  for(let k=0;k<=8;k++){const px=-w+2*w*k/8;
   g.lineTo(px,bot-((k%2)?26:0)+Math.sin(k*2.1+i)*5)}
  g.lineTo(sway,top);g.closePath();g.fill();
  /* snö på grenarna */
  g.fillStyle='rgba(244,250,255,.85)';
  for(let k=0;k<7;k++){const px=-w*.85+1.7*w*k/6+sway*(k/6);
   g.beginPath();g.ellipse(px,bot-16-Math.abs(k-3)*7,17-f*7,5,0,0,7);g.fill()}
  /* ljusslinga + kulor */
  for(let k=0;k<14;k++){const p=k/13,px=-w*.92+1.84*w*p+sway*p;
   const py=bot-34+Math.sin(p*Math.PI*3+tm*2+i)*9-Math.abs(p-.5)*44;
   g.fillStyle=COLS[(k+i)%6];
   g.globalAlpha=.55+.45*Math.sin(tm*6+k*1.7+i*2.3);
   g.beginPath();g.arc(px,py,5.2-f*1.6,0,7);g.fill();
   g.globalAlpha=.35;g.beginPath();g.arc(px,py,11-f*3,0,7);g.fill();g.globalAlpha=1}
  for(let k=0;k<6;k++){const p=(k+.5)/6,px=-w*.8+1.6*w*p;
   const py=bot-58-Math.abs(p-.5)*70;
   g.fillStyle=COLS[(k*2+i+1)%6];g.beginPath();g.arc(px,py,8-f*2.5,0,7);g.fill();
   g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(px-2.5,py-2.5,2.4,0,7);g.fill()}}
 /* guldgirlang spiral */
 g.strokeStyle='rgba(255,205,80,.9)';g.lineWidth=3.4;g.beginPath();
 for(let i=0;i<=90;i++){const p=i/90,a=p*Math.PI*7+tm*.35;
  const w=235-p*190,px=Math.cos(a)*w*.92,py=-168-p*400+Math.sin(a)*13;
  i?g.lineTo(px,py):g.moveTo(px,py)}
 g.stroke();
 /* toppstjärna */
 const sy=-618+Math.sin(tm*2)*4;
 g.save();g.translate(0,sy);g.rotate(Math.sin(tm*1.3)*.12);
 g.fillStyle='rgba(255,215,90,.35)';g.beginPath();g.arc(0,0,52+Math.sin(tm*4)*7,0,7);g.fill();
 g.fillStyle='#ffd34d';g.beginPath();
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?17:42;
  const px=Math.cos(a)*r,py=Math.sin(a)*r;i?g.lineTo(px,py):g.moveTo(px,py)}
 g.closePath();g.fill();
 g.fillStyle='#fff3c0';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.restore();
 g.restore()}
function shamanSanta(tm){const x=CX-6.4*T,y=CY+4.6*T;
 g.save();g.translate(x,y+Math.sin(tm*2.2)*2.5);
 shadow(0,4,44);
 /* kappa med flugsvampsmönster */
 g.fillStyle='#a31621';g.beginPath();
 g.moveTo(-30,2);g.quadraticCurveTo(-34,-58,-14,-84);g.lineTo(14,-84);
 g.quadraticCurveTo(34,-58,30,2);g.quadraticCurveTo(0,10,-30,2);g.fill();
 g.fillStyle='#fff8ec';
 for(let i=0;i<10;i++){const px=-22+rnd(i+40)*44,py=-14-rnd(i+50)*58;
  g.beginPath();g.ellipse(px,py,4+rnd(i)*3,3,0,0,7);g.fill()}
 g.fillStyle='#f3ead8';g.fillRect(-30,-8,60,9); /* pälsbräm */
 g.fillStyle='#2a1a10';g.fillRect(-24,-40,48,9);
 g.fillStyle='#ffd34d';g.fillRect(-6,-41,12,11);
 /* armar + trumma */
 const beat=Math.sin(tm*6.2);
 g.strokeStyle='#a31621';g.lineWidth=13;g.lineCap='round';
 g.beginPath();g.moveTo(-16,-72);g.lineTo(-34,-46+beat*7);g.stroke();
 g.beginPath();g.moveTo(16,-72);g.lineTo(34,-46-beat*7);g.stroke();
 g.fillStyle='#8a5a32';g.beginPath();g.ellipse(0,-34,27,17,0,0,7);g.fill();
 g.fillStyle='#f3e6cf';g.beginPath();g.ellipse(0,-38,27,15,0,0,7);g.fill();
 g.strokeStyle='#c81e2e';g.lineWidth=3;g.beginPath();g.ellipse(0,-38,17,9,0,0,7);g.stroke();
 g.fillStyle='#c81e2e';g.beginPath();g.arc(0,-38,4.5,0,7);g.fill();
 g.strokeStyle='#5f3d24';g.lineWidth=4;
 g.beginPath();g.moveTo(-34,-46+beat*7);g.lineTo(-12,-40+beat*3);g.stroke();
 g.beginPath();g.moveTo(34,-46-beat*7);g.lineTo(12,-40-beat*3);g.stroke();
 /* huvud: skägg, näsa, ögon */
 g.fillStyle='#f3ead8';g.beginPath();g.ellipse(0,-96,24,30,0,0,7);g.fill();
 g.fillStyle='#f0c8a0';g.beginPath();g.ellipse(0,-108,17,15,0,0,7);g.fill();
 g.fillStyle='#e86a5a';g.beginPath();g.arc(0,-103,5.5,0,7);g.fill();
 g.fillStyle='#2a1a10';
 for(const s of[-1,1]){g.beginPath();g.arc(s*7,-112,2.4,0,7);g.fill();
  g.fillStyle='#f3ead8';g.fillRect(s*7-6,-119,12,4);g.fillStyle='#2a1a10'}
 g.fillStyle='rgba(240,140,130,.65)';
 for(const s of[-1,1]){g.beginPath();g.arc(s*12,-104,4.6,0,7);g.fill()}
 /* flugsvampshatt */
 g.fillStyle='#c81e2e';g.beginPath();
 g.moveTo(-34,-118);g.quadraticCurveTo(-30,-152,0,-154);
 g.quadraticCurveTo(30,-152,34,-118);g.quadraticCurveTo(0,-108,-34,-118);g.fill();
 g.fillStyle='#fff8ec';
 for(let i=0;i<8;i++){g.beginPath();
  g.ellipse(-24+rnd(i+80)*48,-128-rnd(i+90)*18,4+rnd(i)*3,2.8,0,0,7);g.fill()}
 g.fillStyle='#f3ead8';g.fillRect(-34,-121,68,8);
 /* renhorn + bjällror */
 g.strokeStyle='#8a6a42';g.lineWidth=4.5;
 for(const s of[-1,1]){g.beginPath();g.moveTo(s*22,-140);
  g.quadraticCurveTo(s*40,-158,s*44,-178);g.stroke();
  g.beginPath();g.moveTo(s*34,-156);g.lineTo(s*48,-162);g.stroke();
  g.beginPath();g.moveTo(s*40,-168);g.lineTo(s*54,-170);g.stroke();
  g.fillStyle='#ffd34d';g.beginPath();g.arc(s*44,-176,5,0,7);g.fill()}
 g.restore();
 /* namn + replik */
 const lines=['Ho ho ho! Trumman kallar renarna!','Röd flugsvamp, vit snö — så föddes tomten!','Öppna en julklapp under granen!','Dansa runt granen, äventyrare!'];
 const li=Math.floor(tm/6)%lines.length;
 g.save();g.textAlign='center';
 g.font='800 17px Cinzel,serif';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.75)';
 g.strokeText('Shaman-tomten',x,y-196);g.fillStyle='#ffd97a';g.fillText('Shaman-tomten',x,y-196);
 g.font='700 14px "Alegreya Sans",sans-serif';
 const tw=g.measureText(lines[li]).width+22;
 g.fillStyle='rgba(20,14,10,.82)';g.beginPath();
 g.roundRect(x-tw/2,y-238,tw,30,9);g.fill();
 g.beginPath();g.moveTo(x-7,y-208);g.lineTo(x+7,y-208);g.lineTo(x,y-196);g.fill();
 g.fillStyle='#fff3d9';g.fillText(lines[li],x,y-218);
 g.restore()}
function reindeer(x,y,s,tm,ph,lead){g.save();g.translate(x,y+Math.sin(tm*3+ph)*2);
 g.scale(-s,s);shadow(0,4,52); /* nosen västerut, bort från släden */
 /* ben */
 g.strokeStyle='#6a4a2e';g.lineWidth=7;g.lineCap='round';
 for(const[lx,sw]of[[-26,1],[-14,-1],[20,-1],[32,1]]){
  const lift=Math.max(0,Math.sin(tm*5+ph+sw))*7;
  g.beginPath();g.moveTo(lx,-26);g.lineTo(lx+sw*3,-lift);g.stroke();
  g.fillStyle='#3a2a1c';g.fillRect(lx+sw*3-4,-lift-3,9,5)}
 /* kropp */
 g.fillStyle='#8a5f3a';g.beginPath();g.ellipse(0,-44,46,25,0,0,7);g.fill();
 g.fillStyle='#a3744a';g.beginPath();g.ellipse(-4,-52,38,18,0,0,7);g.fill();
 g.fillStyle='#f3ead8';g.beginPath();g.ellipse(8,-34,30,13,0,0,7);g.fill();
 /* sele med bjällror */
 g.strokeStyle='#a31621';g.lineWidth=7;
 g.beginPath();g.moveTo(24,-66);g.lineTo(30,-28);g.stroke();
 g.beginPath();g.moveTo(-30,-62);g.lineTo(-24,-30);g.stroke();
 for(let i=0;i<5;i++){g.fillStyle='#ffd34d';g.beginPath();
  g.arc(27,-60+i*8,3.6,0,7);g.fill()}
 /* svans */
 g.fillStyle='#f3ead8';g.beginPath();g.ellipse(-46,-52,9,13,.5,0,7);g.fill();
 /* hals + huvud */
 g.strokeStyle='#8a5f3a';g.lineWidth=17;
 g.beginPath();g.moveTo(36,-54);g.lineTo(56,-82);g.stroke();
 g.fillStyle='#96683f';g.beginPath();g.ellipse(66,-88,21,14,.35,0,7);g.fill();
 g.fillStyle='#b08254';g.beginPath();g.ellipse(80,-82,12,9,.35,0,7);g.fill();
 /* öra */
 g.fillStyle='#8a5f3a';g.beginPath();g.ellipse(50,-98,11,6,-.7,0,7);g.fill();
 /* horn */
 g.strokeStyle='#c9a876';g.lineWidth=4.6;
 for(const[o,sc]of[[0,1],[-9,.8]]){g.save();g.translate(54+o,-100);g.scale(sc,sc);
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-4,-26,6,-46);g.stroke();
  g.beginPath();g.moveTo(-2,-16);g.lineTo(-16,-24);g.stroke();
  g.beginPath();g.moveTo(1,-30);g.lineTo(-12,-42);g.stroke();
  g.beginPath();g.moveTo(4,-42);g.lineTo(16,-54);g.stroke();g.restore()}
 /* öga + RÖD NÄSA (glöder!) */
 g.fillStyle='#241610';g.beginPath();g.arc(64,-92,3.2,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(65,-93,1.2,0,7);g.fill();
 const glow=lead?1:.75;
 g.fillStyle='rgba(255,40,40,'+(.3*glow+.18*Math.sin(tm*5+ph))+')';
 g.beginPath();g.arc(90,-80,17*glow+Math.sin(tm*5+ph)*2.5,0,7);g.fill();
 g.fillStyle='#e81e2e';g.beginPath();g.arc(90,-80,7.5,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(87,-83,2.4,0,7);g.fill();
 g.restore()}
function sleigh(tm){const x=CX+15.5*T,y=CY+3.4*T;
 g.save();g.translate(x,y+Math.sin(tm*2.4)*2);
 shadow(0,6,150);
 /* medar */
 g.strokeStyle='#d9a441';g.lineWidth=6;g.lineCap='round';
 for(const oy of[0,14]){g.beginPath();g.moveTo(-118,oy);
  g.quadraticCurveTo(120,oy+4,142,oy-26);g.stroke()}
 g.lineWidth=5;
 for(const px of[-80,-30,25,80]){g.beginPath();g.moveTo(px,2);g.lineTo(px+6,-34);g.stroke()}
 /* slädkropp */
 g.fillStyle='#a31621';g.beginPath();
 g.moveTo(-112,-34);g.quadraticCurveTo(-122,-86,-84,-96);g.lineTo(84,-96);
 g.quadraticCurveTo(122,-88,112,-34);g.quadraticCurveTo(0,-18,-112,-34);g.fill();
 g.fillStyle='#c81e2e';g.beginPath();
 g.moveTo(-112,-62);g.quadraticCurveTo(0,-44,112,-62);
 g.quadraticCurveTo(0,-30,-112,-62);g.fill();
 g.strokeStyle='#ffd34d';g.lineWidth=4;
 g.beginPath();g.moveTo(-108,-88);g.quadraticCurveTo(0,-72,108,-88);g.stroke();
 for(let i=0;i<9;i++){g.fillStyle=COLS[i%6];
  g.globalAlpha=.6+.4*Math.sin(tm*6+i*1.4);
  g.beginPath();g.arc(-88+i*22,-58+Math.sin(i)*5,4.6,0,7);g.fill()}
 g.globalAlpha=1;
 /* säck + klappar i släden */
 g.fillStyle='#7a4a26';g.beginPath();g.ellipse(-52,-112,44,36,0,0,7);g.fill();
 g.fillStyle='#96683f';g.beginPath();g.ellipse(-58,-122,32,24,0,0,7);g.fill();
 g.strokeStyle='#5f3d24';g.lineWidth=5;
 g.beginPath();g.moveTo(-74,-140);g.quadraticCurveTo(-52,-152,-32,-138);g.stroke();
 gift(28,-88,1.15,'#1b6e42','#ffd34d',false,tm);
 gift(72,-84,.95,'#3a7aff','#ff7ad9',false,tm+2);
 gift(2,-104,.85,'#ff3b3b','#fff8ec',false,tm+4);
 /* lykta fram */
 g.strokeStyle='#5f3d24';g.lineWidth=4;
 g.beginPath();g.moveTo(104,-92);g.lineTo(126,-118);g.stroke();
 g.fillStyle='rgba(255,205,80,.4)';g.beginPath();g.arc(128,-112,24+Math.sin(tm*7)*3,0,7);g.fill();
 g.fillStyle='#ffd34d';g.beginPath();g.arc(128,-112,9,0,7);g.fill();
 g.strokeStyle='#8a6a2a';g.lineWidth=3;g.strokeRect(119,-124,18,24);
 g.restore();
 /* renlag: 8 renar i två rader framför släden (västerut mot granen) */
 const team=[];
 for(let i=0;i<8;i++){const col=i>>1,row=i%2;
  team.push({x:CX+(12.6-col*3.1)*T,y:CY+3.4*T+(row?1.55:-1.55)*T,s:1.02-col*.05,lead:i<2})}
 /* tömmar */
 g.save();g.strokeStyle='rgba(122,32,42,.85)';g.lineWidth=3.4;
 for(const r of team){g.beginPath();g.moveTo(x-104,y-62);
  g.quadraticCurveTo((x+r.x)/2,y-40,r.x-34*r.s,r.y-58*r.s);g.stroke()}
 g.restore();
 return team}
function candyCane(x,y,s,flip){g.save();g.translate(x,y);g.scale(flip*s,s);
 shadow(0,3,16);
 g.lineCap='round';g.strokeStyle='#fff8ec';g.lineWidth=13;
 g.beginPath();g.moveTo(0,0);g.lineTo(0,-86);
 g.quadraticCurveTo(0,-112,24,-112);g.quadraticCurveTo(44,-112,42,-90);g.stroke();
 g.strokeStyle='#c81e2e';g.lineWidth=13;g.setLineDash([13,15]);g.lineDashOffset=6;
 g.beginPath();g.moveTo(0,0);g.lineTo(0,-86);
 g.quadraticCurveTo(0,-112,24,-112);g.quadraticCurveTo(44,-112,42,-90);g.stroke();
 g.setLineDash([]);g.restore()}
function bonfire(x,y,tm,ph){g.save();g.translate(x,y);shadow(0,4,44);
 g.fillStyle='#5a5a66';
 for(let i=0;i<8;i++){const a=i/8*6.283;
  g.beginPath();g.ellipse(Math.cos(a)*34,Math.sin(a)*11,10,7,0,0,7);g.fill()}
 g.strokeStyle='#4a2f1c';g.lineWidth=9;g.lineCap='round';
 for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(-Math.sin(a)*30,0);
  g.lineTo(Math.sin(a)*30,-16);g.stroke()}
 for(let i=0;i<3;i++){const h=54-i*13+Math.sin(tm*9+ph+i*2)*8,w=26-i*6;
  g.fillStyle=['rgba(255,110,30,.85)','rgba(255,170,50,.9)','rgba(255,225,140,.95)'][i];
  g.beginPath();g.moveTo(-w,-8);
  g.quadraticCurveTo(-w*.4,-h*.6,Math.sin(tm*7+ph+i)*6,-h);
  g.quadraticCurveTo(w*.4,-h*.6,w,-8);g.quadraticCurveTo(0,2,-w,-8);g.fill()}
 for(let i=0;i<7;i++){const p=(tm*.5+i/7+ph)%1;
  g.fillStyle='rgba(255,190,90,'+(1-p)+')';
  g.beginPath();g.arc(Math.sin(i*3.7+tm*2)*16,-20-p*80,2.6,0,7);g.fill()}
 g.restore()}
function lightPole(x,y,tm,ph){g.save();g.translate(x,y);shadow(0,3,14);
 g.fillStyle='#4a2f1c';g.fillRect(-3.5,-118,7,118);
 g.fillStyle='#1b6e42';g.beginPath();g.moveTo(-17,-96);g.lineTo(17,-96);g.lineTo(0,-138);g.fill();
 g.fillStyle='#f4faff';g.beginPath();g.ellipse(0,-112,12,4,0,0,7);g.fill();
 g.fillStyle=COLS[Math.floor(ph)%6];
 g.globalAlpha=.6+.4*Math.sin(tm*6+ph);
 g.beginPath();g.arc(0,-140,6,0,7);g.fill();g.globalAlpha=1;
 g.restore();return{x,y:y-118}}
const _v5EntsJ=v5Ents;
v5Ents=function(ents,vis,tm){_v5EntsJ(ents,vis,tm);if(!here())return;
 /* flugsvampsring (ätna svampar växer tillbaka på 20 s) */
 for(const sh of SHROOMS){
  const grow=sh.eaten?Math.min(1,(performance.now()-sh.eaten)/20000):1;
  const sc=sh.s*(.25+.75*grow);
  if(vis(sh,160))ents.push({y:sh.y,d:()=>mushroom(sh.x,sh.y,sc,tm,sh.i*1.37)})}
 /* ljusstolpar + slingor mellan dem */
 const poles=[];
 for(let i=0;i<16;i++){const a=i/16*6.283+.196,r=24.5*T;
  const x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r;
  poles.push({x,y});
  if(vis({x,y},180))ents.push({y,d:()=>lightPole(x,y,tm,i)})}
 ents.push({y:CY-24.5*T-1,d:()=>{ /* slingorna ritas bakom allt i ringen */
  g.save();g.lineWidth=2.6;
  for(let i=0;i<16;i++){const p1=poles[i],p2=poles[(i+1)%16];
   const mx=(p1.x+p2.x)/2,my=(p1.y+p2.y)/2+52;
   g.strokeStyle='rgba(40,60,40,.8)';g.beginPath();
   g.moveTo(p1.x,p1.y-118);g.quadraticCurveTo(mx,my-118,p2.x,p2.y-118);g.stroke();
   for(let k=1;k<9;k++){const p=k/9;
    const qx=(1-p)*(1-p)*p1.x+2*(1-p)*p*mx+p*p*p2.x;
    const qy=(1-p)*(1-p)*(p1.y-118)+2*(1-p)*p*(my-118)+p*p*(p2.y-118);
    g.fillStyle=COLS[(k+i)%6];g.globalAlpha=.55+.45*Math.sin(tm*7+k*1.6+i);
    g.beginPath();g.arc(qx,qy+5,4.4,0,7);g.fill()}}
  g.globalAlpha=1;g.restore()}});
 /* polkagrisar vid fyra portar */
 for(const[dx,dy,fl]of[[0,-32,1],[0,32,-1],[-32,0,1],[32,0,-1]])
  for(const s of[-1,1]){const x=CX+(dx+(dy?s*2.6:0))*T,y=CY+(dy+(dx?s*2.6:0))*T;
   if(vis({x,y},160))ents.push({y,d:()=>candyCane(x,y,1.15,fl*s)})}
 /* brasor */
 for(const[dx,dy]of[[-13,-9],[13,-9],[-13,10],[13,10]]){
  const x=CX+dx*T,y=CY+dy*T;
  if(vis({x,y},180))ents.push({y,d:()=>bonfire(x,y,tm,dx+dy)})}
 /* julklappar */
 for(const gf of GIFTS)if(vis(gf,120))
  ents.push({y:gf.y,d:()=>gift(gf.x,gf.y,gf.s,gf.c,gf.c2,giftOpen(gf.i),tm)});
 /* extra klapphögar */
 for(let i=0;i<8;i++){const a=i/8*6.283+.7,r=9.5*T;
  const x=CX+Math.cos(a)*r,y=CY+Math.sin(a)*r*.8+40;
  if(vis({x,y},140))ents.push({y,d:()=>{gift(x,y,.9,COLS[i%6],COLS[(i+2)%6],false,tm+i);
   gift(x+34,y+8,.7,COLS[(i+3)%6],COLS[i%6],false,tm+i*2)}})}
 /* släde + renar */
 if(vis({x:CX+12*T,y:CY+3.4*T},900)){
  ents.push({y:CY+3.4*T+30,d:()=>{const team=sleigh(tm);
   for(const r of team)reindeer(r.x,r.y,r.s,tm,r.x*.01,r.lead)}})}
 /* shaman-tomten */
 if(vis({x:CX-6.4*T,y:CY+4.6*T},300))
  ents.push({y:CY+4.6*T,d:()=>shamanSanta(tm)});
 /* JÄTTEGRANEN i mitten */
 if(vis({x:CX,y:CY},760))ents.push({y:CY+46,d:()=>tree(tm)});
 /* skylt */
 if(vis({x:CX,y:CY-32*T},300))ents.push({y:CY-32*T,d:()=>{
  g.save();g.textAlign='center';
  g.font='800 26px Cinzel,serif';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';
  const s='🎄 Nilrikets julfestival 🎄';
  g.strokeText(s,CX,CY-30.5*T);g.fillStyle='#ffd97a';g.fillText(s,CX,CY-30.5*T);
  g.restore()}})};
/* ---------- snöfall + startutrop ---------- */
const _v11OverJ=v11Over;
v11Over=function(){_v11OverJ();if(!here())return;
 const tm=performance.now()/1000;
 g.save();g.fillStyle='#fff';
 for(let i=0;i<150;i++){const sp=34+rnd(i+60)*46;
  const x=CX-34*T+((rnd(i)*68*T+tm*(14+rnd(i+9)*22))%(68*T));
  const y=CY-34*T+((rnd(i+30)*68*T+tm*sp)%(68*T));
  if(x<camX-20||x>camX+W+20||y<camY-20||y>camY+H+20)continue;
  g.globalAlpha=.45+.5*rnd(i+77);
  g.beginPath();g.arc(x+Math.sin(tm*1.6+i)*9,y,1.8+rnd(i+3)*2.6,0,7);g.fill()}
 g.globalAlpha=1;g.restore()};
const _v6UpdateJ=v6Update;
v6Update=function(dt,now){_v6UpdateJ(dt,now);
 if(eff){if(now>eff.until){clearEff();
   msg('🍄 Flugsvampens magi släpper — du är dig själv igen')}
  else if(eff.k==='tomte'&&P.dead<=0&&hero)
   P.hp=Math.min(S.mhp,P.hp+S.mhp*.01*dt)}
 const on=julOn();
 if(wasOn===false&&on){ /* prick 00:01 — festivalen börjar! */
  msg('🎄 Nilrikets arena har förvandlats till julfestival!');
  try{addChat('a','System','🎄 Klockan 00:01 den 24 december: Nilrikets arena är nu ett festivalområde! Jättejulgran i mitten, shaman-tomten trummar, renar med röd näsa och släde, röd flugsvamp och julklappar under granen. God jul!')}catch(e){}
  try{snd('lvl')}catch(e){}}
 wasOn=on};

/* ---------- julmusik: shaman-tomtens trumma + bjällerklang ----------
   Ersätter zonmusiken (Nilrikets hijaz) inne i arenan under
   festivalen. Trumman går i 118 bpm — samma takt som tomtens
   armar (sin(tm*6.2) = två slag per period). Melodin är
   bjällerklangsmotivet (public domain) på flöjt + bjällror,
   över shaman-drone och ramtrumma. Volym/pan efter avstånd
   till tomten/mitten; tonar ut utanför arenamuren. Respekterar
   musikinställningen och går genom samma ljudmotor (AUD.mus). */
const JM={nextT:0,bar:0,vol:0,on:false};
const JM_ROOT=146.83; /* D3 */
const JM_CH=[0,0,0,0,7,7,0,9]; /* D D D D G G D A */
const JM_MEL=[ /* [slag, halvtoner från D4, längd i slag] per takt */
 [[0,4,1],[1,4,1],[2,4,2]],
 [[0,4,1],[1,4,1],[2,4,2]],
 [[0,4,1],[1,9,1],[2,0,1],[3,2,1]],
 [[0,4,4]],
 [[0,7,1],[1,7,1],[2,7,1],[3,7,1]],
 [[0,7,1],[1,4,1],[2,4,1],[3,4,1]],
 [[0,4,1],[1,2,1],[2,2,1],[3,4,1]],
 [[0,2,2],[2,9,2]]];
function julMusDist(){if(!P)return 1e9;return Math.hypot(P.x-CX,P.y-CY)}
function julMusVol(){const d=julMusDist();return Math.max(0,Math.min(1,1-Math.max(0,d-CR)/(12*T)))}
const _musicTickJ=(typeof musicTick==='function')?musicTick:null;
if(_musicTickJ)musicTick=function(dt){
 const v=here()?julMusVol():0;
 JM.on=v>0;
 if(!JM.on||!AC||!SETG.mus||!hero){JM.nextT=0;return _musicTickJ(dt)}
 if(typeof auInit!=='function'||!auInit())return _musicTickJ(dt);
 auVol();
 const t=AC.currentTime;
 if(JM.nextT>t+.4)return;
 if(JM.nextT<t){JM.nextT=t+.06;JM.bar=0}
 const beat=60/118,bar=beat*4,T0=JM.nextT,b=JM.bar%8;
 const sx=CX-6.4*T,sy=CY+4.6*T; /* shaman-tomten */
 const pan=Math.max(-.7,Math.min(.7,(sx-P.x)/650));
 const sd=Math.hypot(sx-P.x,sy-P.y);
 const dv=v*Math.max(.35,1-sd/1600); /* trumman närmare = starkare */
 const fight=(typeof inFight==='function')?inFight():0;
 const dens=[1,.8,.6,.4][typeof thermLvl==='function'?thermLvl():0];
 const nf=o=>JM_ROOT*2*(2**(o/12)); /* D4 + halvtoner */
 try{
  /* drone: grundton + kvint, shaman-surr */
  const cr=JM_CH[b];
  [cr-12,cr-5].forEach((o,i)=>aTone(T0,JM_ROOT*(2**(o/12)),bar*1.05,
   {type:'sawtooth',v:.028*v,a:bar*.3,sus:.6,lp:420,det:i*7-3,bus:AUD.mus,rv:.35}));
  /* ramtrumma: slag på varje fjärdedel, accent 1+3, spökåttondelar */
  for(let i=0;i<4;i++){const tt=T0+i*beat,acc=i%2===0;
   aTone(tt,acc?98:88,.34,{v:(acc?.34:.24)*dv,f2:46,fd:.14,pan,bus:AUD.mus,rv:.18});
   aNoise(tt,.13,{ft:'lowpass',f:520,q:.8,v:(acc?.16:.1)*dv,pan,bus:AUD.mus});
   if(dens>.5)aTone(tt+beat/2,76,.2,{v:.07*dv,f2:44,fd:.1,pan,bus:AUD.mus});
   if(fight)for(let k=0;k<2;k++)aTone(tt+beat*(k?.75:.25),82,.16,{v:.09*dv,f2:44,fd:.08,pan,bus:AUD.mus})}
  /* bjällror på offbeat, renarnas harness */
  for(let i=0;i<8;i++){if(i%2===0&&b%2)continue;if(Math.random()>dens)continue;
   const tt=T0+i*beat/2;
   aNoise(tt,.09,{f:7200,q:2.2,v:.05*v,pan:pan*.6,bus:AUD.mus,rv:.3});
   aTone(tt,5230*(1+(i%3)*.06),.16,{v:.016*v,pan:pan*.6,bus:AUD.mus,rv:.35})}
  /* melodi: flöjt (dubblerad, lätt detune) + bjällra på tonen */
  for(const[bt,o,du]of JM_MEL[b]){const tt=T0+bt*beat,f=nf(o);
   aTone(tt,f,beat*du*.96,{type:'triangle',v:.085*v,a:.03,pan:pan*.4,bus:AUD.mus,rv:.5});
   aTone(tt,f*2,beat*du*.7,{v:.02*v,a:.02,det:5,pan:pan*.4,bus:AUD.mus,rv:.55});
   aNoise(tt,.07,{f:7600,q:2,v:.03*v,pan:pan*.4,bus:AUD.mus,rv:.3})}
  /* kantele-plock: pentatonisk arpeggio, glesare vid värme */
  if(dens>.5)[0,4,7,11].forEach((o,i)=>{if((b+i)%3)return;
   aTone(T0+(i+.5)*beat,nf(cr+o+12),beat*.9,{type:'triangle',v:.028*v,a:.008,pan:-pan*.5,bus:AUD.mus,rv:.5})});
  /* körsurr "ho" på takt 1 i loopen */
  if(b===0)[0,7,12].forEach(o=>aTone(T0,JM_ROOT*(2**(o/12)),bar*.9,
   {type:'sawtooth',v:.016*v,a:bar*.25,sus:.5,lp:650,pan,bus:AUD.mus,rv:.6}));
 }catch(e){}
 JM.vol=v;JM.nextT=T0+bar;JM.bar++};
window.__jul.mus=()=>({on:JM.on,bar:JM.bar,vol:Math.round(JM.vol*100)/100,nextT:JM.nextT});

/* admin: /jul växlar festivalen lokalt för förhandsvisning */
const _sendChatJ=sendChat;
sendChat=function(t){const s=String(t||'').trim().toLowerCase();
 if(s==='/jul'){if(typeof isAdmin==='function'&&isAdmin()){
   force=force==null?!julWin():!force;
   msg('🎄 Julfestivalen '+(force?'PÅ (förhandsvisning)':'AV')+' lokalt')}
  else msg('Bara admins kan förhandsvisa julfestivalen');return}
 return _sendChatJ(t)};
})();

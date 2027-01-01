/* Mörkervalv · magi-vagn.js — andedräkt/Isblock, Arkan explosion, Eldklot, vagnen, hero-sprite-cache, GM-panel-laddning
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* =================== andedräkt i kyla + Isblock (Robin 2026-12-13) ===================
   Andedräkt: ångpuffar framför ansiktet i frostzonen, i takt med idle-andningen,
   alla riktningar (bakifrån driver puffen ut bredvid huvudet).
   Isblock (magiker, spellboken nivå 20, 20 mana, cd 60 s): fryser kastaren i ett
   transparent isblock i 4 s — immun mot allt, alla debuffs/DoTs/CC rensas vid kast,
   kan inte röra sig eller kasta under blocket, avbryts inte av skada.
   Andra spelare ser blocket via lk.ib (sekunder kvar) i presence. */
function ibOn(){return typeof P!=='undefined'&&P.ibUntil&&performance.now()<P.ibUntil}
function ibLeft(){return ibOn()?(P.ibUntil-performance.now())/1000:0}
{const _caIB=castAb;castAb=function(ab){
 if(ab&&ab.n==='Isblock'&&hero&&hero.cls==='magiker'){
  if(Object.keys(P.db).length)fxMark(P,'clean');
  P.db={};if(P.ice&&typeof iceEndP==='function')iceEndP(true);
  if(typeof HK!=='undefined'&&HK.ins>0)HK.ins=0;
  P.mounted=false;chan=null;P.stealth=false;P.roll=null;
  setBuff('immune',1,4);P.ibUntil=performance.now()+4000;
  pop(P.x,P.y-92,'Isblock','#bfe8ff');
  try{emit(P.x,P.y-6,16,{e:'frost',sp:70,life:.8,size:5,up:60,jit:26})}catch(e){}
  if(typeof sndAt==='function'){sndAt('iceblock');setTimeout(()=>{try{sndAt('icemelt')}catch(e){}},3450)}
  try{LKF=lkFull()}catch(e){}
  setTimeout(()=>{try{LKF=lkFull()}catch(e){}},4060);
  return;
 }
 return _caIB.apply(this,arguments)}}
{const _uaIB=useAb;useAb=function(i,tg){if(ibOn())return;return _uaIB.apply(this,arguments)}}
{const _atIB=attack;attack=function(){if(ibOn())return;return _atIB.apply(this,arguments)}}
{const _skIB=skill;skill=function(){if(ibOn())return;return _skIB.apply(this,arguments)}}
{const _upIB=update;update=function(dt){
 if(!ibOn())return _upIB.apply(this,arguments);
 const x=P.x,y=P.y,f=P.face,w=P.walk;
 const r=_upIB.apply(this,arguments);
 P.x=x;P.y=y;P.face=f;P.walk=w;P.skid=null;
 return r}}
{const _lkIB=lkFull;lkFull=function(){const o=_lkIB.apply(this,arguments);try{if(ibOn())o.ib=Math.round(ibLeft()*20)/20}catch(e){}return o}}
{const _flIB=fixLook;fixLook=function(l){const o=_flIB(l);try{if(l&&typeof l.ib==='number'&&l.ib>0)o.ib=Math.min(4,l.ib)}catch(e){}return o}}
function drawBreath(x,y,f,tm){
 const cyc=2.6,ph=(tm+((x*7+y*13)%97)*.011)%cyc;
 if(ph>1.25)return;
 const dx=Math.cos(f),dy=Math.sin(f)*.42,px=-Math.sin(f),py=Math.cos(f)*.35;
 const back=Math.sin(f)<-.35,side=dx>=0?1:-1;
 const mx=x+dx*8,my=y-44+Math.sin(f)*3;
 g.save();
 for(let i=0;i<4;i++){
  const age=(ph-i*.15)/.95;if(age<0||age>1)continue;
  const drift=6+age*16,sideOff=back?age*8*side:Math.sin(age*5+i)*1.6;
  const cx=mx+dx*drift+px*sideOff,cy=my+dy*drift+py*sideOff-age*2;
  const r=(2+age*6.4)*(back?.62:1),a=.44*Math.sin(Math.PI*Math.min(1,age*1.12))*(back?.38:1);
  const gr=g.createRadialGradient(cx,cy,0,cx,cy,r);
  gr.addColorStop(0,'rgba(240,250,255,'+a+')');
  gr.addColorStop(.6,'rgba(145,195,232,'+(a*.85)+')');
  gr.addColorStop(1,'rgba(190,225,250,0)');
  g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
 }
 g.restore();
}
function drawIceBlock(x,y,left,tm){
 const age=Math.max(0,4-left);
 const grow=Math.min(1,age/.5),ge=grow*grow*(3-2*grow);
 const melt=left<.55?Math.max(0,left/.55):1;
 const H=86*ge*(.8+.2*melt),W=26*(.72+.28*ge)*(.88+.12*melt);
 const crack=left<1.3?1-left/1.3:0;
 g.save();g.translate(x,y);
 // frost på marken + pöl vid upptining
 g.fillStyle='rgba(190,230,255,'+(.28*ge)+')';
 g.beginPath();g.ellipse(0,2,W*1.45,7,0,0,7);g.fill();
 if(melt<1){g.fillStyle='rgba(130,200,245,'+(.4*(1-melt))+')';
  g.beginPath();g.ellipse(0,3,W*(1.2+(1-melt)*.9),6+(1-melt)*3,0,0,7);g.fill()}
 // isskärvor som växer upp runt fötterna
 for(let i=0;i<7;i++){
  const sx=(i-3)*7.5,sy=2-Math.abs(i-3)*1.2,sh=(10+((i*37)%13))*ge*(.7+.3*melt);
  g.fillStyle=i%2?'rgba(170,225,255,.75)':'rgba(120,200,245,.7)';
  g.beginPath();g.moveTo(sx-4,sy);g.lineTo(sx+(i%2?2:-2),sy-sh);g.lineTo(sx+4,sy);g.closePath();g.fill();
 }
 if(H>4){
  const pts=[[-W,2],[-W*.92,-H*.45],[-W*.74,-H*.8],[-W*.48,-H],[-W*.16,-H*.9],[W*.14,-H*1.02],[W*.44,-H*.87],[W*.74,-H*.96],[W*.92,-H*.58],[W,2]];
  const shape=()=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
   for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);
   g.quadraticCurveTo(0,6,-W,2);g.closePath()};
  const gr=g.createLinearGradient(0,-H,0,2);
  gr.addColorStop(0,'rgba(205,242,255,'+(.42*melt)+')');
  gr.addColorStop(.55,'rgba(150,215,250,'+(.3*melt)+')');
  gr.addColorStop(1,'rgba(95,175,235,'+(.38*melt)+')');
  shape();g.fillStyle=gr;g.fill();
  // mörkare högerfacett + ljus vänsterkant
  g.save();shape();g.clip();
  g.fillStyle='rgba(70,140,205,'+(.22*melt)+')';
  g.beginPath();g.moveTo(W*.18,-H);g.lineTo(W,-H*.55);g.lineTo(W,2);g.lineTo(W*.3,2);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,'+(.2*melt)+')';
  g.beginPath();g.moveTo(-W*.8,-H*.75);g.lineTo(-W*.45,-H*.92);g.lineTo(-W*.55,-H*.2);g.lineTo(-W*.85,-H*.1);g.closePath();g.fill();
  // inre fasettlinjer
  g.strokeStyle='rgba(235,250,255,'+(.4*melt)+')';g.lineWidth=1.1;
  for(const [x1,y1,x2,y2] of [[-W*.48,-H,-W*.3,-H*.35],[W*.14,-H*1.02,W*.05,-H*.4],[W*.74,-H*.96,W*.5,-H*.3],[-W*.92,-H*.45,-W*.35,-H*.55],[W*.92,-H*.58,W*.4,-H*.62]]){
   g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
  // frostfläckar
  for(let i=0;i<6;i++){
   const fx=((i*53)%37-18)/18*W*.8,fy=-H*(.18+((i*29)%60)/80),fr=4+((i*17)%6);
   const fg=g.createRadialGradient(fx,fy,0,fx,fy,fr);
   fg.addColorStop(0,'rgba(255,255,255,'+(.34*melt)+')');fg.addColorStop(1,'rgba(255,255,255,0)');
   g.fillStyle=fg;g.beginPath();g.arc(fx,fy,fr,0,7);g.fill();
  }
  // sprickor mot slutet
  if(crack>0){
   g.strokeStyle='rgba(255,255,255,'+((.25+.65*crack)*(.2+.8*melt))+')';g.lineWidth=1.2;g.lineCap='round';
   const branches=[
    [[0,-H*.55],[-W*.3,-H*.68],[-W*.55,-H*.62],[-W*.8,-H*.74]],
    [[0,-H*.55],[W*.28,-H*.7],[W*.52,-H*.66],[W*.78,-H*.8]],
    [[0,-H*.55],[-W*.18,-H*.38],[-W*.4,-H*.3]],
    [[0,-H*.55],[W*.2,-H*.36],[W*.45,-H*.42],[W*.7,-H*.34]],
    [[-W*.3,-H*.68],[-W*.38,-H*.85]],
    [[W*.28,-H*.7],[W*.36,-H*.88]],
    [[0,-H*.55],[W*.04,-H*.78],[-W*.06,-H*.95]],
    [[-W*.18,-H*.38],[-W*.12,-H*.18]]];
   branches.forEach((b,bi)=>{
    if(crack<bi*.11)return;
    const k=Math.min(1,(crack-bi*.11)/.5);
    g.beginPath();g.moveTo(b[0][0],b[0][1]);
    const segs=b.length-1,upto=k*segs;
    for(let s=1;s<b.length;s++){
     if(upto>=s)g.lineTo(b[s][0],b[s][1]);
     else{const t=upto-(s-1);g.lineTo(b[s-1][0]+(b[s][0]-b[s-1][0])*t,b[s-1][1]+(b[s][1]-b[s-1][1])*t);break}
    }
    g.stroke();
   });
  }
  g.restore();
  shape();g.strokeStyle='rgba(225,248,255,'+(.9*melt)+')';g.lineWidth=2;g.stroke();
  // glittrande iskristaller
  for(let i=0;i<7;i++){
   const sx=((i*41)%31-15)/15*W*.85,sy=-H*(.15+((i*23)%70)/85);
   const tw=.35+.65*Math.abs(Math.sin(tm*2.6+i*1.7));
   g.strokeStyle='rgba(255,255,255,'+(.75*tw*melt)+')';g.lineWidth=1.1;
   const r=2.6*tw+1;
   g.beginPath();g.moveTo(sx-r,sy);g.lineTo(sx+r,sy);g.moveTo(sx,sy-r);g.lineTo(sx,sy+r);g.stroke();
  }
  // droppar vid upptining
  if(melt<1)for(let i=0;i<5;i++){
   const dx=(i-2)*W*.42,ph=((tm*1.4+i*.23)%1);
   g.fillStyle='rgba(170,225,255,'+(.8*(1-ph))+')';
   g.beginPath();g.ellipse(dx,-H*.35+ph*(H*.35),1.6,2.6,0,0,7);g.fill();
  }
 }
 g.restore();
}
{const _dhIB=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const r=_dhIB.apply(this,arguments);
 try{
  if(!dead&&lk){
   if(lk.ib>0)drawIceBlock(x,y,lk.ib,tm);
   else if(typeof Z!=='undefined'&&Z&&Z.z==='frost'&&!lk.mo&&!lk.sw&&!lk.st&&!lk.mon)drawBreath(x,y,f,tm);
  }
 }catch(e){}
 return r}}
if(typeof SFX!=='undefined'){
 SFX.iceblock=t=>{aNoise(t,.55,{ft:'highpass',f:2400,f2:5200,q:1.2,v:.22,a:.02,rv:.35});
  [0,.09,.2,.34].forEach((d,i)=>aTone(t+d,1560-i*260,.28,{type:'sine',v:.05,a:.01,rv:.5}));
  aTone(t,196,.7,{type:'sine',v:.1,f2:98,rv:.4});aNoise(t+.4,.5,{ft:'lowpass',f:900,f2:300,v:.14,rv:.3})};
 SFX.icemelt=t=>{[0,.12,.26].forEach((d,i)=>aNoise(t+d,.16,{ft:'highpass',f:3200+i*700,q:2,v:.13,rv:.4}));
  aTone(t+.3,1175,.4,{type:'sine',v:.04,a:.02,rv:.55});aTone(t+.42,1568,.5,{type:'sine',v:.035,a:.02,rv:.6})};
 Object.assign(GAP,{iceblock:600,icemelt:600});
}

/* =================== Arkan explosion (Robin 2026-12-13) ===================
   Magiker, spellboken nivå 6 (fanns redan: 14 mana/cd 6/radie 120/m1,5).
   Nu enligt Robin: självcentrerad AoE, dimensionsboll som formas runt
   kastaren och exploderar, 120–250 skada, ingen cooldown utöver global.
   Mana 18 (bas, skalas som andra spells): Frostbult kostar 10/cd 3 mot ett
   mål, gamla AE 14/cd 6 — med bara global cd (1 s) måste manan bromsa
   spammet. På nivå 60 ≈ 41 mana/kast mot ~22 mana/s regen, så ~25 kast
   från full pool. Skadan 120–250 gäller nivå 60 och skalar nedåt med
   nivån (25 % + 75 %·nivå/60) så den inte raderar allt på nivå 6. */
const AE_R=140,AE_FORM=.28;
let aeQ=[];
function aeDmg(){const f=.25+.75*Math.min(1,(hero?hero.lvl:60)/60);return (120+Math.random()*130)*f*(S?S.abm:1)}
function aeBoom(x,y){
 fxAdd({k:'ring',x,y,r:AE_R,c:'#c45cff',t:.45,m:.45});
 try{emit(x,y-30,26,{e:'arcane',sp:230,life:.55,size:5,jit:30,up:40})}catch(e){}
 try{addShake(4,x,y)}catch(e){}
 if(typeof sndAt==='function')try{sndAt('arcanboom',x,y)}catch(e){}
 for(const m of sphMobs(x,y,AE_R))if(!m.dead&&Math.hypot(m.x-x,m.y-y)<AE_R+m.r&&losClear(x,y,m.x,m.y))hitMob(m,aeDmg(),{nocrit:1});
 for(const q of pvpTargets())if(Math.hypot(q.x-x,q.y-y)<AE_R&&losClear(x,y,q.x,q.y))pvpHit(q,aeDmg());
}
{const _caAE=castAb;castAb=function(ab){
 if(ab&&ab.n==='Arkan explosion'&&hero&&hero.cls==='magiker'){
  actBreak();
  fxAdd({k:'dimball',x:P.x,y:P.y,r:AE_R,t:.85,m:.85,follow:1});
  aeQ.push({t:AE_FORM});
  if(typeof sndAt==='function')try{sndAt('arcanform',P.x,P.y)}catch(e){}
  /* peers ser bollen via lk.ae i presence (som Isblockets lk.ib): ett unikt
     kast-id som ligger i lk under hela bollens liv (.85 s). Presence
     forceras direkt vid kastet — annars kan 160 ms-takten stillastående
     äta halva formeringen (0,28 s) hos peers. Ett extra paket per kast,
     spellen kan ändå bara kastas 1 ggr/s (global cd). Äldre klienter
     tappar bara det okända fältet i fixLook och ser som förut. */
  try{
   P.aeSeq=(P.aeSeq||0)+1;
   if(!P.aeBase)P.aeBase=1+Math.floor(Math.random()*900000);
   P.aeId=P.aeBase*1000+(P.aeSeq%1000);P.aeUntil=performance.now()+850;
   LKF=lkFull();presT=-Infinity;pushPresence(performance.now());
  }catch(e){}
  return;
 }
 return _caAE.apply(this,arguments)}}
{const _lkAE=lkFull;lkFull=function(){const o=_lkAE.apply(this,arguments);try{if(P.aeId&&performance.now()<P.aeUntil)o.ae=P.aeId}catch(e){}return o}}
{const _flAE=fixLook;fixLook=function(l){const o=_flAE(l);try{if(l&&Number.isSafeInteger(l.ae)&&l.ae>0)o.ae=l.ae}catch(e){}return o}}
{const _upAE=update;update=function(dt){
 const r=_upAE.apply(this,arguments);
 if(aeQ.length){
  for(const q of aeQ)q.t-=dt;
  const ready=aeQ.filter(q=>q.t<=0);aeQ=aeQ.filter(q=>q.t>0);
  if(P.dead<=0)for(const q of ready)aeBoom(P.x,P.y);
 }
 return r}}
function drawDimBall(f,tm){
 const age=f.m-f.t;
 if(f.aeQ){f.x=f.aeQ.x;f.y=f.aeQ.y;
  if(age>=AE_FORM&&!f.aeBoom){f.aeBoom=1;
   try{emit(f.x,f.y-30,26,{e:'arcane',sp:230,life:.55,size:5,jit:30,up:40})}catch(e){}
   try{addShake(4,f.x,f.y)}catch(e){}
   if(typeof sndAt==='function')try{sndAt('arcanboom',f.x,f.y)}catch(e){}}}
 const x=f.follow?P.x:f.x,y=f.follow?P.y:f.y,cy=y-34;
 g.save();
 if(age<AE_FORM){
  const p=age/AE_FORM,e=p*p*(3-2*p),R=14+42*e;
  // markring som drar ihop sig mot bollen
  g.strokeStyle='rgba(196,92,255,'+(.25+.45*p)+')';g.lineWidth=2.5;
  g.beginPath();g.ellipse(x,y,AE_R*(1-p*.55),AE_R*.5*(1-p*.55),0,0,7);g.stroke();
  // dimensionsbollen: genomskinlig sfär med virvlande skal
  const gr=g.createRadialGradient(x-R*.35,cy-R*.4,R*.1,x,cy,R);
  gr.addColorStop(0,'rgba(240,216,255,'+(.1+.25*e)+')');
  gr.addColorStop(.65,'rgba(150,80,255,'+(.12+.3*e)+')');
  gr.addColorStop(1,'rgba(90,40,200,'+(.05+.35*e)+')');
  g.fillStyle=gr;g.beginPath();g.arc(x,cy,R,0,7);g.fill();
  g.strokeStyle='rgba(220,170,255,'+(.35+.55*e)+')';g.lineWidth=2;
  g.shadowColor='#b47cff';g.shadowBlur=16*e;
  g.beginPath();g.arc(x,cy,R,0,7);g.stroke();g.shadowBlur=0;
  // virvlande bågar (dimensionsskal som roterar)
  for(let i=0;i<3;i++){
   const a0=tm*(2.2+i*.7)+i*2.1,rr=R*(.55+.18*i);
   g.strokeStyle='rgba(240,216,255,'+(.25+.5*e)+')';g.lineWidth=2.2-i*.4;
   g.beginPath();g.ellipse(x,cy,rr,rr*(.42+.16*i),a0*.35,a0,a0+2.4);g.stroke();
  }
  // kärna som laddas
  const cg=g.createRadialGradient(x,cy,0,x,cy,R*.42);
  cg.addColorStop(0,'rgba(255,255,255,'+(.35+.6*e)+')');
  cg.addColorStop(1,'rgba(196,92,255,0)');
  g.fillStyle=cg;g.beginPath();g.arc(x,cy,R*.42,0,7);g.fill();
  // gnistor som sugs in mot bollen
  for(let i=0;i<10;i++){
   const a=i*2.4+tm*3.2,d=R+26*(1-p)+((i*37)%17);
   g.fillStyle='rgba(220,170,255,'+(.3+.6*p)+')';
   g.beginPath();g.arc(x+Math.cos(a)*d,cy+Math.sin(a)*d*.72,1.8,0,7);g.fill();
  }
 }else{
  const p=Math.min(1,(age-AE_FORM)/(.85-AE_FORM)),fade=1-p;
  // blixtsfär som expanderar och tunnas ut
  const R=56+(AE_R-56)*Math.sqrt(p);
  const gr=g.createRadialGradient(x,cy,0,x,cy,R);
  gr.addColorStop(0,'rgba(255,255,255,'+(.75*fade)+')');
  gr.addColorStop(.45,'rgba(196,92,255,'+(.5*fade)+')');
  gr.addColorStop(1,'rgba(106,58,255,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,cy,R,0,7);g.fill();
  // chockring ut till skaderadien
  g.strokeStyle='rgba(220,170,255,'+(.9*fade)+')';g.lineWidth=5*fade+1;
  g.shadowColor='#b47cff';g.shadowBlur=18*fade;
  g.beginPath();g.ellipse(x,y,AE_R*Math.sqrt(p),AE_R*.5*Math.sqrt(p),0,0,7);g.stroke();
  g.shadowBlur=0;
  // dimensionsskärvor utåt
  for(let i=0;i<14;i++){
   const a=i/14*Math.PI*2+.3,d=30+p*(AE_R-24),sx=x+Math.cos(a)*d,sy=cy+Math.sin(a)*d*.62;
   g.strokeStyle='rgba(240,216,255,'+(.85*fade)+')';g.lineWidth=2;
   g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+Math.cos(a)*13,sy+Math.sin(a)*8);g.stroke();
  }
 }
 g.restore();
}
{const _voAE=v11Over;v11Over=function(){const r=_voAE.apply(this,arguments);
 try{const tm=performance.now()/1000;for(const f of fx)if(f.k==='dimball')drawDimBall(f,tm)}catch(e){}
 return r}}
{const _dhAE=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const r=_dhAE.apply(this,arguments);
 try{
  /* nytt lk.ae hos en peer i samma zon = bollen formas nu: spawna en
     dimball som följer peeren (interpolerad position) hela .85 s, så
     formering + explosion får samma timing som hos kastaren. */
  if(!dead&&lk&&lk.ae&&ref&&ref!==P&&peers.get(ref.id)===ref&&ref.z===Z.z&&ref._aeSeen!==lk.ae){
   ref._aeSeen=lk.ae;
   if(Math.hypot(ref.x-P.x,ref.y-P.y)<1400){
    fxAdd({k:'dimball',x:ref.x,y:ref.y,r:AE_R,t:.85,m:.85,aeQ:ref});
    if(typeof sndAt==='function')try{sndAt('arcanform',ref.x,ref.y)}catch(e){}
   }
  }
 }catch(e){}
 return r}}
if(typeof SFX!=='undefined'){
 SFX.arcanform=t=>{aNoise(t,.3,{ft:'bandpass',f:600,f2:2600,q:6,v:.16,a:.05,rv:.3});
  aTone(t,220,.3,{type:'sine',v:.07,f2:660,a:.04,rv:.3})};
 SFX.arcanboom=t=>{aNoise(t,.55,{ft:'lowpass',f:2600,f2:140,q:.8,v:.4,a:.01,rv:.35});
  aTone(t,110,.6,{type:'triangle',v:.22,f2:38,rv:.3});
  [0,7,12].forEach((s,i)=>aTone(t+i*.02,660*2**(s/12),.5,{type:'sawtooth',v:.03,lp:2400,a:.01,rv:.5}))};
 Object.assign(GAP,{arcanform:250,arcanboom:300});
}

/* =================== Eldklot: brinnande mark (Robin 2026-12-13) ===================
   Där Eldklot exploderar blir marken brinnande i 4 s (samma radie 95 som
   explosionen). Skada 90–167 TOTALT på nivå 60 för den som står kvar hela
   tiden: 4 tick, en per sekund (vid 1/2/3/4 s), varje tick rullar
   (90–167)/4. Skalar nedåt med nivån som Arkan explosion
   (25 % + 75 %·nivå/60) och med S.abm. Ingen crit, ingen miss, ingen
   skadevarians ovanpå (dot-flaggan i hitMob).
   Egna zoner som överlappar varandra slås ihop (förnyar tiden i stället
   för att stapla skada på samma fläck — Eldklot har bara 0,9 s cd).
   Andra spelare ser marken via den synkade projektilen: peerens eldskott
   (s.rm i js/4-system.js) skapar en ren visuell zon hos mottagaren,
   skadan görs av kastarens klient (mobs + pvpHit), precis som explosionen. */
const EM_R=95,EM_DUR=4,EM=[];
function emDmg(){const f=.25+.75*Math.min(1,(hero?hero.lvl:60)/60);return (90+Math.random()*77)/4*f*(S?S.abm:1)}
function eldMark(x,y,mine){
 if(!Z||!Number.isFinite(x)||!Number.isFinite(y))return;
 const old=EM.find(z=>z.mine===!!mine&&z.z===Z.z&&Math.hypot(z.x-x,z.y-y)<60);
 if(old){old.t=EM_DUR;old.tk=Math.min(old.tk,1);return}
 if(EM.length>14)EM.splice(0,EM.length-14);
 EM.push({x,y,r:EM_R,t:EM_DUR,m:EM_DUR,tk:1,mine:!!mine,z:Z.z,sd:Math.random()*100});
 try{emit(x,y-6,10,{e:'fire',sp:120,life:.5,size:6,jit:44,up:70})}catch(e){}
}
{const _upEM=update;update=function(dt){
 const r=_upEM.apply(this,arguments);
 try{
  for(let i=EM.length-1;i>=0;i--){const z=EM[i];
   if(!Z||z.z!==Z.z){EM.splice(i,1);continue}
   z.t-=dt;
   if(z.mine){z.tk-=dt;
    while(z.tk<=0&&(z.ticks||0)<4){z.tk+=1;z.ticks=(z.ticks||0)+1;
     for(const m of sphMobs(z.x,z.y,z.r))if(!m.dead&&Math.hypot(m.x-z.x,m.y-z.y)<z.r+m.r&&losClear(z.x,z.y,m.x,m.y))hitMob(m,emDmg(),{nocrit:1,dot:1});
     for(const q of sphPeers(z.x,z.y,z.r))if(enemyPeer(q)&&Math.hypot(q.x-z.x,q.y-z.y)<z.r&&losClear(z.x,z.y,q.x,q.y))pvpHit(q,emDmg());
    }}
   if(z.t<=0)EM.splice(i,1);
  }
 }catch(e){}
 return r}}
function drawEldMark(z,tm){
 const age=z.m-z.t,fade=Math.min(1,age*5,z.t/.7),r=z.r;
 g.save();g.translate(z.x,z.y);g.globalAlpha=Math.max(0,fade);
 // förkolnad mark + glöd
 g.save();g.scale(1,.62);
 const sc=g.createRadialGradient(0,0,r*.15,0,0,r);
 sc.addColorStop(0,'rgba(30,14,8,.72)');sc.addColorStop(.72,'rgba(46,20,10,.55)');sc.addColorStop(1,'rgba(46,20,10,0)');
 g.fillStyle=sc;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.globalCompositeOperation='lighter';
 const gl=g.createRadialGradient(0,0,r*.1,0,0,r);
 gl.addColorStop(0,'rgba(255,150,40,.5)');gl.addColorStop(.65,'rgba(255,90,20,.28)');gl.addColorStop(1,'rgba(255,60,10,0)');
 g.fillStyle=gl;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 // glödande sprickor i marken
 g.strokeStyle='rgba(255,170,60,.85)';g.lineWidth=2;g.shadowColor='#ff7a1a';g.shadowBlur=8;
 for(let i=0;i<7;i++){const an=i*.9+z.sd;g.beginPath();let px=Math.cos(an)*r*.16,py=Math.sin(an)*r*.16;g.moveTo(px,py);
  for(let k=1;k<4;k++){const rr=r*(.16+k*.24),w=Math.sin(i*5.3+k*2.7+z.sd)*.22;px=Math.cos(an+w)*rr;py=Math.sin(an+w)*rr;g.lineTo(px,py)}g.stroke()}
 g.shadowBlur=0;g.restore();
 // flammor som slickar uppåt (stridseffekt: skalas aldrig bort, bara antalet gnistor)
 g.globalCompositeOperation='lighter';
 const n=24;
 for(let i=0;i<n;i++){
  const an=i/n*6.283+Math.sin(i*3.1+z.sd)*.35,rr=r*(.14+.76*((i*.618+z.sd*.01)%1));
  const fx2=Math.cos(an)*rr,fy=Math.sin(an)*rr*.62,ph=(tm*1.9+i*.31+z.sd)%1;
  const h=(15+27*Math.sin(ph*Math.PI))*(0.55+0.45*fade),w=3.5+2.6*Math.sin(ph*Math.PI),sw=Math.sin(tm*9+i*2.3)*5;
  const fg=g.createLinearGradient(fx2,fy,fx2,fy-h);
  fg.addColorStop(0,'rgba(255,95,15,.82)');fg.addColorStop(.55,'rgba(255,165,45,.55)');fg.addColorStop(1,'rgba(255,225,140,0)');
  g.fillStyle=fg;g.beginPath();
  g.moveTo(fx2-w,fy);
  g.bezierCurveTo(fx2-w,fy-h*.38,fx2-w*.25+sw*.6,fy-h*.68,fx2+sw,fy-h);
  g.bezierCurveTo(fx2+w*.3+sw*.5,fy-h*.66,fx2+w,fy-h*.34,fx2+w,fy);
  g.closePath();g.fill();
  // ljus kärna
  const ch=h*.52,cw=w*.45;
  g.fillStyle='rgba(255,232,160,.75)';g.beginPath();
  g.moveTo(fx2-cw,fy);
  g.bezierCurveTo(fx2-cw,fy-ch*.4,fx2+sw*.4,fy-ch*.75,fx2+sw*.65,fy-ch);
  g.bezierCurveTo(fx2+cw,fy-ch*.4,fx2+cw,fy-ch*.2,fx2+cw,fy);
  g.closePath();g.fill();
 }
 // gnistor som stiger
 const en=Math.max(4,Math.round(12*(typeof pScale==='function'?pScale():1)));
 for(let i=0;i<en;i++){
  const ph=(tm*.7+i/en+z.sd*.13)%1,an=i*2.4+z.sd,rr=r*.75*((i*.37)%1);
  g.fillStyle='rgba(255,205,110,'+(.85*(1-ph))+')';
  g.beginPath();g.arc(Math.cos(an)*rr+Math.sin(tm*3+i)*6,Math.sin(an)*rr*.62-ph*64,1.8,0,7);g.fill();
 }
 // rök som driver upp
 g.globalCompositeOperation='source-over';
 for(let i=0;i<5;i++){
  const ph=(tm*.32+i/5+z.sd*.07)%1,an=i*1.7+z.sd,rr=r*.45*((i*.43)%1);
  const sx=Math.cos(an)*rr+ph*22,sy=Math.sin(an)*rr*.62-14-ph*58,sr=10+ph*22;
  const sg=g.createRadialGradient(sx,sy,0,sx,sy,sr);
  sg.addColorStop(0,'rgba(52,44,40,'+(.34*(1-ph)*fade)+')');sg.addColorStop(1,'rgba(52,44,40,0)');
  g.fillStyle=sg;g.beginPath();g.arc(sx,sy,sr,0,7);g.fill();
 }
 g.restore();
}
{const _flEM=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flEM.apply(this,arguments);
 try{for(const z of EM)if(z.t>0&&Z&&z.z===Z.z)drawEldMark(z,tm)}catch(e){}}}

/* ================= Vagnen (Robin 2026-12-16) =================
   Lindbyn har ingen portal. När byns 21 uppdrag är klara kommer en häst och vagn till södra utfarten;
   kusken ger sista uppdraget "Vagnen till Kronstad" och kör dig dit när du accepterar. Efter det går vagnen
   fram och tillbaka. I Kronstad står en vagn (där portalen var) som kör till Lindbyn.
   Hjältar som börjar i Lindbyn (lstart) kan inte lämna byn på annat sätt förrän vagnresan är gjord. */
const LVAGN={lind:()=>[105.5*T,116.5*T],stad:()=>[46.5*T,32.5*T]} /* flyttad från statyn (Robin 2026-12-16) */;
function lvDone(){return hero&&hero.lq&&hero.lq.s>=LQ.length}
function lvRode(){return hero&&hero.lq&&hero.lq.w===1}
function lvHere(){if(!Z)return null;if(Z.z==='lindbyn'&&lvDone())return LVAGN.lind();if(Z.z==='stad')return LVAGN.stad();return null}
function lvLocked(){return hero&&hero.lstart&&!lvRode()}
let lvRiding=0;
function lvRide(to){if(lvRiding)return;lvRiding=1;
 const ov=document.createElement('div');ov.id='lvRide';
 ov.style.cssText='position:fixed;inset:0;z-index:9500;background:#120c05;opacity:0;transition:opacity .6s;display:flex;align-items:center;justify-content:center;flex-direction:column;color:#f3e6c8;font:700 20px Georgia,serif;text-align:center;pointer-events:all';
 ov.innerHTML='<div style="font-size:46px;margin-bottom:10px">🐴🛒</div><div>'+(to==='stad'?'Vagnen skramlar ut ur Lindbyn…<br><span style="font-size:15px;color:#cbb98a">mot Kronstad</span>':'Vagnen rullar genom skogen…<br><span style="font-size:15px;color:#cbb98a">mot Lindbyn</span>')+'</div>';
 document.body.append(ov);requestAnimationFrame(()=>ov.style.opacity='1');try{snd('quest')}catch(e){}
 setTimeout(()=>{try{P._wagon=1;const d=to==='stad'?LVAGN.stad():LVAGN.lind();travel(to,{x:d[0]+70,y:d[1]+40});P._wagon=0;dirty=1;save()}catch(e){P._wagon=0}
  setTimeout(()=>{ov.style.opacity='0';setTimeout(()=>{ov.remove();lvRiding=0;msg(to==='stad'?'Välkommen till Kronstad! Vagnen tar dig tillbaka till Lindbyn när du vill.':'Välkommen tillbaka till Lindbyn.')},650)},500)},1500)}
function lvDialog(){if(!lqBox){lqDialog('__none__')}
 if(!lqBox){lqBox=document.createElement('div');lqBox.id='lqBox';document.body.appendChild(lqBox)}
 lqBox.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9000;max-height:92vh;overflow:auto;box-sizing:border-box;width:min(560px,92vw);background:rgba(24,18,10,.96);border:2px solid #d9a441;border-radius:14px;padding:16px 18px;color:#f3e6c8;font-family:inherit;box-shadow:0 8px 30px rgba(0,0,0,.6)';
 lqBox.innerHTML='<div style="font-size:13px;color:#d9a441;letter-spacing:.06em">UPPDRAG · LINDBYN – AVSKED</div>'
  +'<div style="font-size:19px;font-weight:700;margin:2px 0">Vagnen till Kronstad</div><div style="font-size:13px;color:#cbb98a;margin-bottom:8px">Kusken Arvid</div>'
  +'<div style="font-size:15px;line-height:1.45">Hoppa upp, väktare! Borgmästaren har betalat resan. Det är en halv dags färd genom skogen till Kronstad — vargarna håller sig undan nu när Gråtand är borta. Vagnen går tillbaka hit när du vill hälsa på.</div>'
  +'<div style="margin-top:10px;font-size:14px;color:#ffe9a8">🎯 Åk vagnen till Kronstad</div>'
  +'<div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">'
  +'<button id="lqClose" style="min-height:46px;padding:10px 18px;border-radius:10px;border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:15px">Inte än</button>'
  +'<button id="lqOk" style="min-height:46px;min-width:140px;padding:10px 22px;border-radius:10px;border:0;background:#d9a441;color:#2a1c05;font-weight:700;font-size:15px">Acceptera</button></div>';
 lqBox.style.display='block';
 lqBox.querySelector('#lqClose').onclick=()=>{lqBox.style.display='none'};
 lqBox.querySelector('#lqOk').onclick=()=>{lqBox.style.display='none';hero.lq.w=1;dirty=1;save();msg('Uppdrag klart: Vagnen till Kronstad');lvRide('stad')}}
function lvUse(){if(!Z)return;if(Z.z==='stad'){lvRide('lindbyn');return}
 if(Z.z==='lindbyn'){if(!lvRode())lvDialog();else lvRide('stad')}}
/* interaktion vid vagnen */
{const _faV=findAct;findAct=function(){const a=_faV.apply(this,arguments);try{if(P.dead>0)return a;const v=lvHere();
 if(v&&Math.hypot(P.x-v[0],P.y-v[1])<(a&&a.k==='mon'?95:120))return{k:'v10',lqc:1,l:Z.z==='stad'?'Åk vagn till Lindbyn':lvRode()?'Åk vagn till Kronstad':'Prata med kusken',f:lvUse}}catch(e){}return a}}
cv.addEventListener('pointerdown',e=>{try{const v=lvHere();if(!v||lvRiding)return;const r=cv.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*W+camX,wy=(e.clientY-r.top)/r.height*H+camY;
 if(Math.hypot(wx-v[0],wy-v[1])<60){e.stopPropagation();e.preventDefault();if(Math.hypot(P.x-v[0],P.y-v[1])<160)lvUse();else msg('Gå fram till vagnen')}}catch(err){}},true);
/* inga andra vägar ut ur Lindbyn för nya hjältar förrän vagnresan är gjord */
{const _trV=travel;travel=function(to,o){try{if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))&&lvLocked()&&!P._wagon&&!(typeof GM!=='undefined'&&GM.on)&&!(typeof isAdmin==='function'&&isAdmin())
  &&!(to==='lindbyn'||String(to).startsWith('lindhus:'))){msg(lvDone()?'Kusken väntar vid vagnen — prata med honom för att åka till Kronstad.':'Du lämnar Lindbyn med vagnen när byns uppdrag är klara.');return}}catch(e){}
 return _trV.apply(this,arguments)}}
/* questtracker + pil: efter de 21 uppdragen pekar de mot vagnen */
{const _ltV=lqTarget;lqTarget=function(){if(!lqCur()&&Z&&Z.z==='lindbyn'&&lvDone()&&!lvRode())return LVAGN.lind();return _ltV.apply(this,arguments)}}
{const _luV=lqUi;lqUi=function(){_luV.apply(this,arguments);try{if(!hero||!Z||lqCur()||!lqTrack)return;
 const uiOpen=(typeof pnlK!=='undefined'&&pnlK)||(lqBox&&lqBox.style.display==='block');
 if(Z.z!=='lindbyn'||!lvDone()||lvRode()||uiOpen){return}
 const v=LVAGN.lind(),dx=v[0]-P.x,dy=v[1]-P.y,d=Math.hypot(dx,dy);lqTrack.style.display='block';
 lqTrack.innerHTML='<b style="color:#d9a441">🌿 Lindbyn · avsked</b><br>Vagnen till Kronstad<br><span style="color:#ffe9a8">Prata med kusken vid vagnen (södra utfarten)</span><br>'
  +(d<110?'<span style="color:#7ad06a">● Du är framme</span>':'<span style="display:inline-block;color:#7ad06a;font-size:16px;transform:rotate('+Math.atan2(dy,dx).toFixed(2)+'rad)">➜</span> <span style="color:#cbb98a">'+Math.round(d/T)+' m</span>')}catch(e){}}}
/* rita häst + vagn + kusk */
function lvDraw(x,y,now,kusk){g.save();g.translate(x,y);g.scale(1.5,1.5);const bob=Math.sin(now/500)*.8,tail=Math.sin(now/380)*.25;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(-4,12,52,10,0,0,Math.PI*2);g.fill();
 /* häst (vänster) */
 g.save();g.translate(-34,0);
 g.strokeStyle='#4a2f1a';g.lineWidth=3.2;g.lineCap='round';
 for(const [lx,ph] of [[-10,0],[-5,1],[7,.5],[11,1.5]]){g.beginPath();g.moveTo(lx,0);g.lineTo(lx+Math.sin(now/600+ph)*.6,11);g.stroke()}
 g.fillStyle='#7a4a26';g.beginPath();g.ellipse(0,-3+bob*.3,15,8,0,0,Math.PI*2);g.fill();
 g.beginPath();g.moveTo(-10,-6);g.quadraticCurveTo(-16,-14,-20,-20+bob);g.lineTo(-14,-22+bob);g.quadraticCurveTo(-8,-14,-4,-9);g.closePath();g.fill(); /* hals */
 g.beginPath();g.ellipse(-21,-20+bob,7,4,-.5,0,Math.PI*2);g.fill(); /* huvud */
 g.fillStyle='#2b1a0e';g.beginPath();g.arc(-21,-22+bob,1,0,Math.PI*2);g.fill();
 g.strokeStyle='#2b1a0e';g.lineWidth=2.5;g.beginPath();g.moveTo(-16,-22+bob);g.quadraticCurveTo(-10,-16,-6,-10);g.stroke(); /* man */
 g.save();g.translate(14,-5);g.rotate(.6+tail);g.fillStyle='#2b1a0e';g.beginPath();g.ellipse(4,0,6,2,0,0,Math.PI*2);g.fill();g.restore(); /* svans */
 g.strokeStyle='#8a5a30';g.lineWidth=1.4;g.beginPath();g.moveTo(4,-6);g.lineTo(26,-6);g.stroke(); /* skakel/sele */
 g.restore();
 /* vagn */
 g.fillStyle='#8a5a30';g.strokeStyle='#3a2513';g.lineWidth=2;g.fillRect(-10,-20,40,18);g.strokeRect(-10,-20,40,18);
 g.strokeStyle='#5a3a1e';g.lineWidth=1.3;for(let k=-2;k<30;k+=8){g.beginPath();g.moveTo(k,-20);g.lineTo(k,-2);g.stroke()}
 g.fillStyle='#e9dcc0';g.beginPath();g.moveTo(-8,-20);g.quadraticCurveTo(10,-40,28,-20);g.closePath();g.fill();g.strokeStyle='#b8a88a';g.lineWidth=1.2;g.stroke(); /* kapell */
 const wheel=(wx,r)=>{g.strokeStyle='#3a2513';g.lineWidth=2.6;g.beginPath();g.arc(wx,2,r,0,Math.PI*2);g.stroke();g.lineWidth=1.3;for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.beginPath();g.moveTo(wx,2);g.lineTo(wx+Math.cos(a)*r,2+Math.sin(a)*r);g.stroke()}};
 wheel(-2,8);wheel(24,8);
 if(kusk){ /* kusk på bocken */
  g.fillStyle='#3e5a7a';g.fillRect(-15,-26,8,10);g.fillStyle='#e2b994';g.beginPath();g.arc(-11,-30,4,0,Math.PI*2);g.fill();
  g.fillStyle='#5a3a1e';g.beginPath();g.ellipse(-11,-33,6,1.8,0,0,Math.PI*2);g.fill();g.fillRect(-14,-37,6,4); /* hatt */
  g.strokeStyle='#6b4a2a';g.lineWidth=1;g.beginPath();g.moveTo(-14,-22);g.lineTo(-40,-16);g.stroke()} /* tömmar */
 g.restore()}
{const _dV=draw;draw=function(now){_dV(now);try{const v=lvHere();if(!v||!hero)return;const x=v[0]-camX,y=v[1]-camY;if(x<-120||x>W+120||y<-120||y>H+120)return;
 g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);lvDraw(x,y,now,1);
 if(Z.z==='lindbyn'&&!lvRode()){const pu=.5+.5*Math.sin(now/260);g.fillStyle='#ffe14d';g.font='900 30px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=4;g.fillText('!',x-16,y-70-4*pu);g.shadowBlur=0}
 if(Math.hypot(P.x-v[0],P.y-v[1])<140){g.fillStyle='#ffe9a8';g.font='bold 12px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=4;
  g.fillText(Z.z==='stad'?'Vagn till Lindbyn':lvRode()?'Vagn till Kronstad':'Kusken Arvid',x,y+40);g.shadowBlur=0}
 g.restore()}catch(e){}}}
/* inloggning/byte av hjälte får alltid resa (spärren gäller bara när man spelar) */
{const _bgV=begin;begin=function(){P._wagon=1;try{return _bgV.apply(this,arguments)}finally{P._wagon=0}}}

/* 2 Hero sprite-cache (Robin 2026-12-22): hjältar/peers/NPC/botar ritas
   vektor för vektor varje frame. På svag/termisk enhet cachas enkla
   tillstånd (stå/gå, inga mounts/former/poser/spells) per utseende/
   riktning/gångfas, cache 512 > folkmassa. Komplexa tillstånd och
   High/Ultra ritar vektor som förut — ingen visuell ändring där. */
const HERO_SPR=new Map();
const _drawHeroRaw=drawHero;
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 lk=lk||{};
 /* Fix v668: cachen ligger ytterst, så allt wrappers ritar (Isblock,
    andedräkt, Arkan, combat-visuals, typing) måste gå vektorvägen.
    Preview-canvas (g.canvas!==cv) och oldFig likaså. */
 if(!weak||dead||hurt||sw>0||spin>0||lk.mo||lk.fo||lk.phone||lk.sw||lk.rl!=null||lk.pb||lk.au||lk.em||lk.sm||lk.pa||lk.tau||lk.ins||lk.st||lk.cc||lk.map||lk.gx||lk.sk||lk.reflection||lk.ib||lk.ae||lk.ice||lk.typing||lk.mon||lk.bag||lk.set
  ||(typeof cv!=='undefined'&&g.canvas!==cv)||(typeof SETG!=='undefined'&&SETG.oldFig)
  ||(ref&&(ref.leap||(ref.db&&Object.keys(ref.db).length)))
  ||(typeof Z!=='undefined'&&Z&&Z.z==='frost'))
  return _drawHeroRaw(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref);
 /* stabil nyckel: bara utseende, inga volatila fält (typing/hj/fz...) */
 const ap=Array.isArray(lk.ap)?lk.ap.join(','):'';
 const dir=Math.round(f/(Math.PI/9)),wq=Math.round(((wk%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI/4));
 const key=[cls,race,dir,wq,lk.h||'',lk.hr||0,lk.hv!=null?lk.hv:-1,lk.a||'',lk.ar||0,lk.av!=null?lk.av:-1,lk.x||'',lk.xr||0,lk.xv!=null?lk.xv:-1,lk.w||'',lk.wr||0,lk.wv!=null?lk.wv:-1,lk.sh||0,lk.sv!=null?lk.sv:-1,lk.shr||0,lk.d2||0,lk.d2v!=null?lk.d2v:-1,lk.hd||'',lk.hdr||0,lk.hdv!=null?lk.hdv:-1,lk.b!=null?lk.b:-1,lk.bv!=null?lk.bv:-1,lk.m!=null?lk.m:-1,ap,lk.ro||'',FIGLOD].join('|');
 let c=HERO_SPR.get(key);
 if(c){HERO_SPR.delete(key);HERO_SPR.set(key,c)}
 else{c=document.createElement('canvas');c.width=256;c.height=256;const main=g;g=c.getContext('2d');
  /* seeda ref så gångcykeln stegar (mv=true) i stället för idle-glid;
     riktning låst till kvantiserad vinkel, tm verklig */
  if(ref){ref._lwk=wq*Math.PI/4-1;ref._mvt=tm;ref._sf=dir*Math.PI/9;ref._sft=tm}
  try{_drawHeroRaw(128,205,cls,race,lk,dir*Math.PI/9,wq*Math.PI/4,0,0,0,false,tm,ref)}finally{g=main}
  HERO_SPR.set(key,c);while(HERO_SPR.size>96)HERO_SPR.delete(HERO_SPR.keys().next().value)}
 g.drawImage(c,x-128,y-205);
};
window.__heroSpr=HERO_SPR; /* probe */

/* 6 Snabbare start: GM-panelen (27 kB) laddas bara för admins, efter
   start, i stället för i varje spelares första laddning. */
(function(){let tried=0;const iv=setInterval(()=>{try{
 if(window.__gmPanelLoaded){clearInterval(iv);return}
 if(typeof isAdmin==='function'&&isAdmin()){window.__gmPanelLoaded=1;clearInterval(iv);
  const sc=document.createElement('script');sc.src='js/gmpanel.js?v=668';document.head.append(sc)}
 else if(++tried>30)clearInterval(iv);
}catch(e){clearInterval(iv)}},2000)})();

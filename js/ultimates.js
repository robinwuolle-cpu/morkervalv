/* Mörkervalv · ultimates (Robin 2026-12-25)
   Klass-ultimates för de fem spelbara klasserna, balanserade mot spelets
   befintliga siffror (nivå 60: grundskada ~140 + gear; Meteor 3x cd30,
   Dödsstöt/Pyroblast 4x enkelmål; gamla generiska ulten 8x r220 + 25 %
   läkning + skadebuff var starkare än allt annat):
   - Mage "Teleport": INGEN uppladdning (Robins krav). Teleporterar dit
     nosen pekar (P.face), stoppas av väggar (move-steg, ingen vägg-
     genomgång), 520 px (~15 m — 40 m hade korsat halva zonen och brutit
     arena/dungeon/PvP), 9 s cooldown delad med spellbokens Teleport,
     som också blir framåt-teleport utan sikte. Ultknappen (U/stjärnan)
     och spellboken delar samma förmåga.
   - Warrior "Jordbävning": stamp, sprickor i marken 7 m (230 px),
     2,6x skada AoE (~780-900 vid nivå-60-skada ~300) + 1,2 s bedövning (bossar
     immuna som vanligt), skärmshake. Laddas som ulten förut.
   - Rogue "Virvelslice": snurrar och sveper alla riktningar, 2,6x
     skada AoE 185 px i tre svep (totalt ~780-900 vid nivå 60), bryter
     osynlighet som ett anfall. Laddas som ulten förut.
   - Priest "Välsignelsens ring": zon där priest står (200 px, 15 s).
     Alla allierade i ringen: +25 % armor (def), +2 % crit, +1 % hit
     och läkning var 5:e sekund (20 hp bas, skalar med nivå/läkning).
     Buffen ligger kvar 3 s efter att man lämnat ringen. Laddas.
   - Paladin "Gudomligt sken": 10 % större + gudomlig glöd i 8 s,
     bränner fiender inom 175 px för 0,42x/s (totalt ~3,4x över 8 s
     plus bränn-DoT — mer än Robins 400 eftersom den tickar långsamt
     och fiender kan gå ur skenet) och läker allierade lite. Laddas.
   BALANS: skadan är multiplikatorer av din egen skada (dmgNow*abm),
   så Robins 780/400 landar rätt vid typisk nivå-60-skada och skalar
   med gear/nivå i stället för att vara platt (platt 780 hade varit
   enormt på nivå 20 och värdelöst med endgame-gear). Mästarprovet
   ger +25 % i stället för gamla +50 % (nya ulten är redan stark).
   Gamla klasser (DH/Hunter/Warlock/Druid) behåller generiska ulten.
   Animationer: spell-motion-poser + egna markeffekter (sprickor,
   svepbågar, ring, glöd) ritade i v5Floor/world-passet, partiklar med
   tak, ljud via sndAt (positionsljud, inställningar respekteras).
   Andra spelare ser namn + effekt via peer-spells (psSend) och
   priest-zonen/paladin-skenet via spx-broadcast; priest-buffen
   skickas till allierade i ringen och klampas hos mottagaren. */
(function(){
'use strict';
const MAST=()=>{try{return X11().mast?1.25:1}catch(e){return 1}};
Object.assign(ULTN,{krigare:'Jordbävning',rogue:'Virvelslice',prast:'Välsignelsens ring',paladin:'Gudomligt sken',magiker:'Teleport'});
if(typeof ICON!=='undefined'){ICON['Jordbävning']=['earth','quake'];ICON['Virvelslice']=['phys','whirl'];
 ICON['Välsignelsens ring']=['holy','sun'];ICON['Gudomligt sken']=['holy','sun'];ICON['Teleport']=['arcane','bolt']}
/* ---------- Mage: teleport framåt, ingen uppladdning ---------- */
const TP_DIST=520,TP_CD=9;
let tpCdUntil=0;
const tpLeft=()=>Math.max(0,(tpCdUntil-performance.now())/1000);
function mageTeleport(){
 if(!hero||hero.cls!=='magiker'||P.dead>0)return false;
 if(tpLeft()>0){msg('Teleport: '+Math.ceil(tpLeft())+' s kvar');return false}
 const a=P.face,x0=P.x,y0=P.y;
 actBreak();
 for(let s=0;s<TP_DIST;s+=20)move(P,Math.cos(a)*20,Math.sin(a)*20);
 P.px=P.x;P.py=P.y;P.face=a;
 tpCdUntil=performance.now()+TP_CD*1000*(S?S.cdm:1);
 try{tpFx(x0,y0,P.x,P.y,'arcane',1)}catch(e){}
 setBuff('dodge',1,.4);
 for(const m of mobs)if(m.aggro&&Math.random()<.5)m.aggro=0;
 try{playSpellMotion('Teleport')}catch(e){}
 try{sndAt('portal',P.x,P.y)}catch(e){}
 pop(P.x,P.y-90,'Teleport','#b1a0ff');
 ultRingSync();
 return true;
}
/* spellbokens Teleport = samma framåt-teleport (inget sikte, ingen laddning) */
try{const t=(AB.magiker||[]).find(a=>a.n==='Teleport');
 if(t){t.aim=0;t.range=TP_DIST;t.cd=TP_CD;t.mp=14;t.d='Teleporterar dig dit nosen pekar. Ingen uppladdning, '+TP_CD+' s nedkylning. Stoppas av väggar.'}}catch(e){}
{const _caU=castAb;castAb=function(ab){
 if(ab&&ab.n==='Teleport'&&hero&&hero.cls==='magiker')return mageTeleport()?undefined:false;
 return _caU.apply(this,arguments)}}
/* abList sätter cone på blink/tele — Teleport ska inte siktas */
{const _alU=abList;abList=function(){return _alU().map(a=>a&&a.n==='Teleport'?Object.assign({},a,{cone:false,aim:0,aimT:0,fixedArea:false}):a)}}
/* ---------- gemensamt ---------- */
const UFX=[]; /* markeffekter: sprickor/svep/ring/sken */
function ultFx(o){o.t=o.m;UFX.push(o);if(UFX.length>24)UFX.shift()}
function ultAnnounce(name,e){
 pop(P.x,P.y-110,name,'#ffd34d');
 try{playSpellMotion(name)}catch(err){}
 try{if(typeof psSend==='function')psSend({n:name,t:'ult',e:e||'phys'},P.x,P.y,P.x,P.y)}catch(err){}
}
function ultSpend(){const x=X11();x.ult=0;ultRingSync();cntAdd('ult');dirty=1}
/* ---------- Warrior: Jordbävning ---------- */
function ultWarrior(){
 const R=230,mult=2.6*MAST();
 P.swing=.5;P.swc++;
 ultFx({k:'cracks',x:P.x,y:P.y,r:R,m:1.6,seed:Math.random()*10});
 fxAdd({k:'shock',x:P.x,y:P.y,r:R,c:'#e2a36a',t:.55,m:.55},{k:'boom',x:P.x,y:P.y,r:R*.8,t:.6,m:.6});
 try{emit(P.x,P.y-6,34,{e:'earth',sp:260,life:.8,size:11,jit:70,up:60,smoke:1,add:false,flat:1})}catch(e){}
 addShake(12);
 try{sndAt('boom',P.x,P.y);sndAt('thunder',P.x,P.y)}catch(e){}
 area(R,mult*S.abm,'#e2a36a','stun',1.2);
 ultAnnounce('Jordbävning','earth');
}
/* ---------- Rogue: Virvelslice ---------- */
let sliceT=0,sliceN=0;
function ultRogue(){
 P.spin=.75;P.swing=.5;P.swc++;
 sliceT=.72;sliceN=3;
 ultFx({k:'slices',x:P.x,y:P.y,r:185,m:.75,seed:Math.random()*10,ref:P});
 try{emit(P.x,P.y-24,26,{e:'phys',sp:300,life:.5,size:6,jit:40,up:20})}catch(e){}
 try{sndAt('swing',P.x,P.y)}catch(e){}
 ultAnnounce('Virvelslice','phys');
}
function sliceTick(dt){
 if(sliceN<=0)return;
 sliceT-=dt;
 const should=Math.ceil(sliceT/.24);
 if(should<sliceN){
  sliceN=should;
  area(185,(2.6/3)*MAST()*S.abm,'#ff6378');
  try{sndAt('swing',P.x,P.y)}catch(e){}
 }
}
/* ---------- Priest: Välsignelsens ring ---------- */
const PR={r:200,dur:15};
let prZone=null; /* {x,y,t,tk,z} egen zon */
const prVisuals=[]; /* andras zoner (bara visning) */
function priestHealAmt(){return Math.round(20*(0.5+hero.lvl/60)*(S?S.healm:1)*MAST())}
function priestBuffSelf(dur){
 const was=buffV('ultpriest')>0;
 setBuff('ultpriest',1,dur);
 if(!was)recalc();
}
function priestApplyAllies(){
 if(!prZone)return;
 const amt=priestHealAmt();
 if(Math.hypot(P.x-prZone.x,P.y-prZone.y)<PR.r&&P.dead<=0){
  priestBuffSelf(6);
  const before=P.hp;P.hp=Math.min(S.mhp,P.hp+amt);
  if(P.hp>before)pop(P.x,P.y-70,'+'+Math.round(P.hp-before),'#7dff9a');
 }
 for(const q of peers.values()){
  if(q.z!==Z.z||q.dead||q.bot||q.dummy||enemyPeer(q))continue;
  if(Math.hypot(q.x-prZone.x,q.y-prZone.y)>=PR.r)continue;
  if(room)room.emit('spx',{to:q.id,k:'ultpriest',amt,d:6}).catch(()=>{});
  pop(q.x,q.y-70,'+','#7dff9a',0,'other');
 }
 for(const b of (typeof BOTS!=='undefined'?BOTS:[])){
  if(b.dead||Math.hypot(b.x-prZone.x,b.y-prZone.y)>=PR.r)continue;
  b.ultPriestUntil=performance.now()+6000;
  if(b.hp!=null&&b.mhp)b.hp=Math.min(b.mhp,b.hp+amt);
 }
 cntAdd('heals');
}
function ultPriest(){
 prZone={x:P.x,y:P.y,t:PR.dur,tk:0,z:Z.z};
 ultFx({k:'prring',x:P.x,y:P.y,r:PR.r,m:PR.dur,seed:1});
 fxAdd({k:'pillar',x:P.x,y:P.y,t:1.1,m:1.1},{k:'ring',x:P.x,y:P.y,r:PR.r,c:'#ffe9a0',t:.6,m:.6});
 try{emit(P.x,P.y-10,30,{e:'holy',sp:150,life:.9,size:7,jit:60,up:90})}catch(e){}
 try{sndAt('heal',P.x,P.y)}catch(e){}
 if(room)room.emit('spx',{to:'*',k:'przone',z:Z.z,x:Math.round(P.x),y:Math.round(P.y),r:PR.r,d:PR.dur}).catch(()=>{});
 priestApplyAllies();
 ultAnnounce('Välsignelsens ring','holy');
}
function priestTick(dt){
 if(prZone){
  prZone.t-=dt;prZone.tk-=dt;
  if(prZone.tk<=0){prZone.tk=5;if(prZone.z===Z.z)priestApplyAllies()}
  if(prZone.t<=0)prZone=null;
 }
 for(let i=prVisuals.length-1;i>=0;i--){prVisuals[i].t-=dt;if(prVisuals[i].t<=0)prVisuals.splice(i,1)}
 /* buffens statändring slår igenom/av vid gain/expiry */
 const on=buffV('ultpriest')>0;
 if(on!==priestTick._on){priestTick._on=on;try{recalc()}catch(e){}}
}
/* mottagare: priest-buff + zonvisning (klampat, bara allierade) */
let prOn=0;
function prSpxInit(){
 if(prOn||!room||!room.on)return;prOn=1;
 try{room.on('spx',m=>{
  const d=m.data||{};if(m.sameTab||!hero||P.dead>0)return;
  if(d.k==='przone'&&d.to==='*'&&d.z===Z.z){
   prVisuals.push({x:num(d.x),y:num(d.y),r:Math.max(80,Math.min(260,num(d.r)||PR.r)),t:Math.max(1,Math.min(20,num(d.d)||PR.dur)),m:PR.dur});
   return;
  }
  if(d.k!=='ultpriest'||d.to!==myLab)return;
  const q=typeof healSenderOk==='function'?healSenderOk(m):null;
  if(!q||enemyPeer(q))return;
  const amt=Math.max(0,Math.min(Math.round(S.mhp*.06),num(d.amt)|0));
  priestBuffSelf(Math.max(1,Math.min(8,num(d.d)||6)));
  if(amt>0){const before=P.hp;P.hp=Math.min(S.mhp,P.hp+amt);
   if(P.hp>before)pop(P.x,P.y-70,'+'+Math.round(P.hp-before),'#7dff9a')}
  pop(P.x,P.y-96,'Välsignelsens ring','#ffe9a0');
 },()=>{})}catch(e){}
}
/* ---------- Paladin: Gudomligt sken ---------- */
let palT=0,palTk=0;
function ultPaladin(){
 palT=8*MAST();palTk=0;
 setBuff('ultpal',1,palT);
 fxAdd({k:'pillar',x:P.x,y:P.y,t:1.2,m:1.2},{k:'ring',x:P.x,y:P.y,r:175,c:'#ffe9a0',t:.6,m:.6});
 try{emit(P.x,P.y-20,36,{e:'holy',sp:220,life:.9,size:8,jit:40,up:80})}catch(e){}
 try{sndAt('heal',P.x,P.y);sndAt('boss',P.x,P.y)}catch(e){}
 if(room)room.emit('spx',{to:'*',k:'palsken',z:Z.z,x:Math.round(P.x),y:Math.round(P.y),d:palT}).catch(()=>{});
 ultAnnounce('Gudomligt sken','holy');
}
const palVisuals=[];
function palTick(dt){
 if(palT>0){
  palT-=dt;palTk-=dt;
  if(palTk<=0){
   palTk=1;
   const D=dmgNow()*S.abm*.42*MAST();
   for(const m of sphMobs(P.x,P.y,175))
    if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<175+m.r&&losClear(P.x,P.y,m.x,m.y)){
     hitMob(m,D,{dot:1});if(!m.dead)applyDeb(m,'burn',2,D*.3)}
   for(const q of sphPeers(P.x,P.y,175))
    if(enemyPeer(q)&&Math.hypot(q.x-P.x,q.y-P.y)<175&&losClear(P.x,P.y,q.x,q.y))
     pvpHit(q,D,{k:'burn',dd:2,dps:D*.3});
   /* allierade i skenet läks lite */
   const amt=Math.round(S.mhp*.012*S.healm);
   if(P.hp<S.mhp)P.hp=Math.min(S.mhp,P.hp+amt);
   for(const q of peers.values())
    if(q.z===Z.z&&!q.dead&&!q.bot&&!enemyPeer(q)&&Math.hypot(q.x-P.x,q.y-P.y)<175&&room)
     room.emit('heal',{to:q.id,f:Math.min(.8,.012*S.healm)}).catch(()=>{});
   try{emit(P.x,P.y-16,10,{e:'holy',sp:170,life:.6,size:6,jit:50,up:60})}catch(e){}
  }
 }
 for(let i=palVisuals.length-1;i>=0;i--){palVisuals[i].t-=dt;if(palVisuals[i].t<=0)palVisuals.splice(i,1)}
}
let palOn=0;
function palSpxInit(){
 if(palOn||!room||!room.on)return;palOn=1;
 try{room.on('spx',m=>{
  const d=m.data||{};if(m.sameTab||d.k!=='palsken'||d.to!=='*'||d.z!==Z.z)return;
  const q=m.peer?peers.get(m.peer):null;
  palVisuals.push({x:num(d.x),y:num(d.y),t:Math.max(1,Math.min(12,num(d.d)||8)),m:8,ref:q&&q.z===Z.z?q:null});
 },()=>{})}catch(e){}
}
/* paladin 10 % större + glöd, synligt för andra via lk.jm-skalan */
{const _lkU=lkFull;lkFull=function(){const o=_lkU.apply(this,arguments);
 try{if(palT>0&&o.jm==null)o.jm=1.1}catch(e){}
 return o}}
/* ---------- ultUse: ersätt generiska ulten för de fem klasserna ---------- */
const ULT_CLS={krigare:ultWarrior,rogue:ultRogue,prast:ultPriest,paladin:ultPaladin};
{const _ultU=ultUse;ultUse=function(){
 if(!hero||P.dead>0||layEdit||CIN)return;
 try{if(typeof AR!=='undefined'&&AR.m&&AR.m.state==='wait'&&typeof arIn==='function'&&arIn()){msg('Vänta på grindarna');return}}catch(e){}
 if(hero.cls==='magiker'){mageTeleport();return}
 const fn=ULT_CLS[hero.cls];
 if(!fn)return _ultU.apply(this,arguments);
 const x=X11();
 if(x.ult<100){msg(ULTN[hero.cls]+' laddas: '+Math.floor(x.ult)+' %');return}
 ultSpend();
 actBreak();
 fn();
}}
/* mage: ultknappens ring visar teleport-cooldown, inte laddning */
{const _ringU=ultRingSync;ultRingSync=function(){
 _ringU();
 try{
  if(!hero||hero.cls!=='magiker')return;
  const b=document.querySelector('#bAtk');if(!b)return;
  const left=tpLeft(),frac=left>0?1-left/TP_CD:1;
  b.style.setProperty('--ult',frac.toFixed(2));
  b.classList.toggle('ultfull',left<=0);
  const ub=document.querySelector('#bUlt');
  if(ub){ub.style.setProperty('--cd',(left>0?left/TP_CD:0).toFixed(2));ub.classList.toggle('full',left<=0)}
 }catch(e){}
}}
/* ---------- tick + markeffekter ---------- */
{const _uU=update;update=function(dt,now){
 _uU(dt,now);
 try{sliceTick(dt);priestTick(dt);palTick(dt);prSpxInit();palSpxInit();
  for(let i=UFX.length-1;i>=0;i--){UFX[i].t-=dt;if(UFX[i].t<=0)UFX.splice(i,1)}
  if(hero&&hero.cls==='magiker'&&tpLeft()>0)ultRingSync();
 }catch(e){}
}}
function drawPrRing(x,y,r,tm,alpha){
 g.save();g.globalAlpha=alpha;
 const gr=g.createRadialGradient(x,y,4,x,y,r);
 gr.addColorStop(0,'rgba(255,250,220,.30)');gr.addColorStop(.75,'rgba(255,233,160,.16)');gr.addColorStop(1,'rgba(255,233,160,.04)');
 g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*.6,0,0,7);g.fill();
 g.strokeStyle='rgba(255,233,160,.95)';g.lineWidth=3;
 g.beginPath();g.ellipse(x,y,r,r*.6,0,0,7);g.stroke();
 g.lineWidth=1.5;g.strokeStyle='rgba(255,250,220,.8)';
 g.beginPath();g.ellipse(x,y,r*.82,r*.5,tm*.4,0,7);g.stroke();
 g.globalCompositeOperation='lighter';
 for(let k=0;k<12;k++){const p=(tm*.6+k/12)%1,an=k*2.4,rr=r*(.25+.65*((k*37)%10)/10);
  g.fillStyle='rgba(255,250,220,'+((1-p)*.85)+')';
  g.beginPath();g.arc(x+Math.cos(an)*rr,y+Math.sin(an)*rr*.6-p*46,2.6,0,7);g.fill()}
 g.restore();
}
{const _flU=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){
 _flU(x0,x1,y0,y1,tm);
 try{
  if(prZone&&prZone.z===Z.z)drawPrRing(prZone.x,prZone.y,PR.r,tm,Math.min(1,prZone.t));
  for(const v of prVisuals)drawPrRing(v.x,v.y,v.r,tm,Math.min(1,v.t));
  if(palT>0){
   g.save();g.globalCompositeOperation='lighter';
   const gr=g.createRadialGradient(P.x,P.y-20,6,P.x,P.y-20,175);
   gr.addColorStop(0,'rgba(255,250,220,.42)');gr.addColorStop(.6,'rgba(255,217,122,.20)');gr.addColorStop(1,'rgba(255,217,122,0)');
   g.fillStyle=gr;g.beginPath();g.ellipse(P.x,P.y,175,105,0,0,7);g.fill();
   g.strokeStyle='rgba(255,233,160,'+(.55+.3*Math.sin(tm*5))+')';g.lineWidth=3;
   g.beginPath();g.ellipse(P.x,P.y,175,105,0,0,7);g.stroke();g.restore();
  }
  for(const v of palVisuals){
   const vx=v.ref&&peers.get(v.ref.id)===v.ref?v.ref.x:v.x;
   const vy=v.ref&&peers.get(v.ref.id)===v.ref?v.ref.y:v.y;
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,v.t);
   const gr=g.createRadialGradient(vx,vy-20,6,vx,vy-20,175);
   gr.addColorStop(0,'rgba(255,250,220,.40)');gr.addColorStop(1,'rgba(255,217,122,0)');
   g.fillStyle=gr;g.beginPath();g.ellipse(vx,vy,175,105,0,0,7);g.fill();g.restore();
  }
  for(const f of UFX){
   const age=1-f.t/f.m;
   if(f.k==='cracks'){
    g.save();g.globalAlpha=Math.min(1,f.t/.5);
    for(let i=0;i<14;i++){
     const a=f.seed+i/14*Math.PI*2+Math.sin(i*7.3)*.2;
     const len=f.r*(.55+.45*((i*37)%10)/10)*Math.min(1,age*3);
     g.strokeStyle='rgba(40,22,10,.9)';g.lineWidth=4.5;
     g.beginPath();g.moveTo(f.x,f.y);
     let cx=f.x,cy=f.y;
     for(let s2=1;s2<=4;s2++){
      const d=len*s2/4,off=Math.sin(f.seed*9+i*3+s2*2.1)*16*(s2/4);
      cx=f.x+Math.cos(a)*d-Math.sin(a)*off;
      cy=f.y+Math.sin(a)*d*.72+Math.cos(a)*off*.72;
      g.lineTo(cx,cy);
     }
     g.stroke();
     g.strokeStyle='rgba(255,140,50,'+(.75*(1-age))+')';g.lineWidth=2;
     g.beginPath();g.moveTo(f.x,f.y);g.lineTo(cx,cy);g.stroke();
    }
    g.strokeStyle='rgba(226,163,106,'+(.8*(1-age))+')';g.lineWidth=5;
    g.beginPath();g.ellipse(f.x,f.y,f.r*Math.min(1,age*2.2),f.r*.62*Math.min(1,age*2.2),0,0,7);g.stroke();
    g.restore();
   }else if(f.k==='slices'){
    const rx=f.ref?P.x:f.x,ry=f.ref?P.y:f.y;
    g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<4;i++){
     const a0=tm*26+i*1.57,r=60+age*125;
     g.strokeStyle=i%2?'rgba(255,99,120,'+(.85*(1-age))+')':'rgba(255,255,255,'+(.9*(1-age))+')';
     g.lineWidth=6-i;g.shadowColor='#ff6378';g.shadowBlur=12;
     g.beginPath();g.ellipse(rx,ry-16,r,r*.42,0,a0,a0+2.4);g.stroke();
    }
    g.restore();
   }
  }
 }catch(e){}
}}
/* test/admin: /ult ger full laddning (bara admin) */
{const _scU=sendChat;sendChat=function(t){
 if(typeof t==='string'&&t.trim()==='/ult'){
  if(typeof isAdmin==='function'&&isAdmin()){X11().ult=100;tpCdUntil=0;ultRingSync();msg('⭐ Ultimat redo (test)')}
  else msg('Bara admins kan ladda ultimat för test');
  return;
 }
 return _scU.apply(this,arguments)}}
window.__ULT={tpLeft,mageTeleport,prZone:()=>prZone,palT:()=>palT,priestHealAmt};
})();

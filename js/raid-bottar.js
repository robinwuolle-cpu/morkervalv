/* Mörkervalv · raid-bottar.js — threat/roller, bottar, raidboss-mekanik, heal-synlighet
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* ===================== v245 · Threat, roller, ryggbonus och bottarnas positioner (Robin 02:06–02:08) =====================
   - Tank 3,5× threat (spelare) / 4,5× (bot), DPS 1×, healer 0,6× på skada, rogue 0,75× (threat-reduktion). Läkning på andra ger också threat (0,5 × läkt).
   - Byte av mål kräver 130 % av nuvarande måls threat (förut 110 %) → svårt men möjligt för DPS att ta över.
   - Ett monster som ingen har slagit går på healern om det finns en i gruppen nära.
   - Bossar/elites/rares slår tanken svagare (×0,6) och alla andra hårdare (×1,4).
   - Ryggträff: +25 % skada mot boss/elite/rare när du (eller en bot) står bakom den (>120° från dit den tittar).
   - Bottar: tank-boten vänder bossen bort från gruppen, DPS-bottarna går till bossens rygg. Monster kan nu också
     slå på bottarna efter threat (förut slog de bara på spelaren). */
const THR_SW=1.3,isBig=m=>!!(m&&(m.boss||m.wb||m.rare||m.el||m.elite||m.raidb));
function roleMulDmg(role){return role==='tank'?.6:1.4}
// 1) mål-byte 130 % även i gruppens threat (thrPick)
// 2) bottarnas threat i eget fält bth; bottens skada räknas inte längre som spelarens threat
function thrBot(m,id,v){if(!m.bth)m.bth={};m.bth[id]=(m.bth[id]||0)+v}
function backMul(m,ax,ay){if(!isBig(m)||m.tgx==null)return 1;const fa=Math.atan2(m.tgy-m.y,m.tgx-m.x),aa=Math.atan2(ay-m.y,ax-m.x);let d=Math.abs(fa-aa)%6.2832;if(d>Math.PI)d=6.2832-d;return d>2.1?1.25:1}
let backPopT=0;
{const _hmB=hitMob;hitMob=function(m,d,o){try{if(m&&!m.dead&&!(o&&(o.noMeter||o.dot||o.pet))){const k=backMul(m,P.x,P.y);if(k>1){d*=k;const n=performance.now();if(n-backPopT>2200){backPopT=n;pop(m.x,m.y-m.r*2-22,'Ryggträff +25 %','#ffd34d')}}}}catch(e){}return _hmB.call(this,m,d,o)}}
{const _bhT=botHitTarget;botHitTarget=function(b,m,d){if(!m||m.dead||m===DM||m.drb||m.raidb)return _bhT.apply(this,arguments);const l0=m.lth||0;d*=backMul(m,b.x,b.y);const r=_bhT.call(this,b,m,d);m.lth=l0;thrBot(m,b.id,d*(b.role==='tank'?6:b.role==='heal'?.6:1));return r}}
// 3) läkning på andra ger threat (spelaren); healer-bottar får threat medan de läker i strid
// v-fix (Robin 04:12): läkningens threat delas på alla monster i strid (som i WoW) och är halverad för healer-rollen;
// förut fick VARJE monster halva läkningen som threat, så healern drog allt från tank-boten.
function thrHealOut(v){if(!Z||!(v>0))return;const L=[];for(const m of sphMobsOnly(P.x,P.y,600))if(!m.dead&&m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)<600)L.push(m);if(!L.length)return;
 const per=v*.5*(myRole()==='heal'?.5:1)/L.length;for(const m of L)m.lth=(m.lth||0)+per}
// 4) målval inkl. bottar + bossens "blick" (tgx/tgy) för ryggbonusen
function thrPickAll(m){const now=performance.now(),cand=[];
 if(P.dead<=0)cand.push(['me',m.lth||0]);
 for(const b of BOTS)if(!b.dead&&Math.hypot(b.x-m.x,b.y-m.y)<900)cand.push([b.id,(m.bth&&m.bth[b.id])||0]);
 if(P.party)for(const x of P.party.mem){const q=peers.get(x.p);if(!q||q.bot||q.z!==Z.z||q.dead||Math.hypot(q.x-m.x,q.y-m.y)>700)continue;cand.push([x.p,(m.pth&&m.pth[x.p])||0])}
 if(!cand.length)return null;
 if(m.tauntL>now&&P.dead<=0)return 'me';
 if(m.tauntB&&m.tauntBT>now&&cand.some(c=>c[0]===m.tauntB))return (m.tq=m.tauntB);
 let best=cand[0];for(const c of cand)if(c[1]>best[1])best=c;
 const cur=cand.find(c=>c[0]===m.tq);if(cur&&best[0]!==cur[0]&&best[1]<cur[1]*THR_SW+1)best=cur;
 m.tq=best[0];return best[0]}
{const _aiT=mobAI;mobAI=function(m,dt){if(!m||m.dead||m.pet||m.ai||m.raidb||m.dummy)return _aiT.apply(this,arguments);
 // healern drar ett monster som ingen har slagit
 if(m.aggro&&!m._ag){m._ag=1;let tot=(m.lth||0);for(const k in m.bth||{})tot+=m.bth[k];for(const k in m.pth||{})tot+=m.pth[k];
  if(!(tot>0)){const tb=BOTS.find(b=>b.role==='tank'&&!b.dead&&Math.hypot(b.x-m.x,b.y-m.y)<900);if(tb){thrBot(m,tb.id,600);m.tq=tb.id}else if(myRole()==='tank'&&P.dead<=0)m.lth=250;else if(myRole()==='heal'&&P.dead<=0)m.lth=5;else{const hb=BOTS.find(b=>b.role==='heal'&&!b.dead&&Math.hypot(b.x-m.x,b.y-m.y)<600);if(hb)thrBot(m,hb.id,5)}}}
 if(!m.aggro)m._ag=0;
 const k=m.aggro?thrPickAll(m):'me';const b=k&&k!=='me'?BOTS.find(x=>x.id===k):null;
 if(b){const sx=P.x,sy=P.y,sg=P.god,ss=P.stealth,sd=P.dead,sp=P.party,a0=m.acd;P.x=b.x;P.y=b.y;P.god=true;P.stealth=false;P.dead=0;P.party=null;
  try{_aiT.apply(this,arguments)}finally{P.x=sx;P.y=sy;P.god=sg;P.stealth=ss;P.dead=sd;P.party=sp}
  m.tgx=b.x;m.tgy=b.y;if(m.acd>a0&&!m.dead){const d=(m.dmg||5)*(b.mhp/Math.max(1,S.mhp))*(isBig(m)?roleMulDmg(b.role):1)*(b.role==='tank'?.75:1);botHurt(b,d)}return}
 const r=_aiT.apply(this,arguments);
 if(m.aggro){const q=m.tk?peers.get(m.tk):null;if(q&&!q.bot){m.tgx=q.x;m.tgy=q.y}else{m.tgx=P.x;m.tgy=P.y}}else m.tgx=null;return r}}
// 5) bossar/elites slår tanken svagare och alla andra hårdare
function grpHasTank(){if(BOTS.some(b=>b.role==='tank'&&!b.dead))return true;if(P.party)for(const x of P.party.mem){const q=peers.get(x.p);if(q&&q.z===Z.z&&!q.dead&&q.lk&&q.lk.ro==='tank')return true}return false}
/* om gruppen har en tank och du ändå har aggro som icke-tank: ett bossslag tar minst ~22 % av livet (elite ~14 %) → död på 4–5 slag.
   Solo (ingen tank i gruppen) gäller bara ×1,4, så att dungeons utan full grupp fortfarande går. */
{const _hpR=hurtP;hurtP=function(d,pvp,src){const m=!pvp&&typeof FA_MOB!=='undefined'&&FA_MOB&&isBig(FA_MOB)?FA_MOB:null;if(!m)return _hpR.apply(this,arguments);
 const role=myRole();d*=roleMulDmg(role);const h0=P.hp;const r=_hpR.call(this,d,pvp,src,arguments[3]);
 try{if(role!=='tank'&&P.dead<=0&&!P.god&&grpHasTank()){const took=h0-P.hp;if(took>0){const want=S.mhp*(m.boss||m.wb||m.raidb?.22:.14);if(took<want){P.hp-=want-took;if(P.hp<=0){P.hp=0;die(false)}}}}}catch(e){}return r}}
// 6) bottarnas positioner i strid
function grpCenter(skip){let x=0,y=0,n=0;if(P.dead<=0){x+=P.x;y+=P.y;n++}for(const b of BOTS)if(b!==skip&&!b.dead&&b.role!=='tank'){x+=b.x;y+=b.y;n++}return n?{x:x/n,y:y/n}:{x:P.x,y:P.y}}
{const _btP=botTick;botTick=function(dt){if(!BOTS.length||!hero)return _btP.apply(this,arguments);const snap=BOTS.map(b=>[b.x,b.y]);const r=_btP.apply(this,arguments);
 try{const en=botEnemy();if(en&&!en.dead){const now=performance.now();
  for(let i=0;i<BOTS.length;i++){const b=BOTS[i];if(b.dead||b.dodge>0||(b.role!=='tank'&&b.role!=='dps'))continue;let tx,ty;
   if(b.role==='tank'){const G=grpCenter(b),dx=en.x-G.x,dy=en.y-G.y,l=Math.hypot(dx,dy)||1,rr=(en.r||16)+34;tx=en.x+dx/l*rr;ty=en.y+dy/l*rr;
    // plantera sig när monstret redan vänt ryggen mot gruppen — annars kitar tanken
    // monstret bort från gruppen i jakt på exakt motsatt punkt. Ankaret är fast
    // (hysteres: släpps först när monstret lämnat ankaret eller bytt mål en stund).
    {const bx=b.x-en.x,by=b.y-en.y,bl=Math.hypot(bx,by)||1;
     const planted=b._plantEn===en&&b._plant&&Math.hypot(en.x-b._plant.x,en.y-b._plant.y)<150;
     if(planted&&(en.tq===b.id||now-(b._plantT||0)<1200)){tx=b._plant.x;ty=b._plant.y;if(en.tq===b.id)b._plantT=now}
     else if(en.tq===b.id&&bl<rr+34&&(bx*dx+by*dy)/(bl*l)>.4){b._plantEn=en;b._plantT=now;b._plant={x:tx,y:ty}}
     else b._plantEn=null}
    if(blocked(tx,ty,12)){for(const rot of[.7,-.7,1.4,-1.4,2.2,-2.2]){const cs=Math.cos(rot),sn=Math.sin(rot),ux=dx/l*cs-dy/l*sn,uy=dx/l*sn+dy/l*cs;if(!blocked(en.x+ux*rr,en.y+uy*rr,12)){tx=en.x+ux*rr;ty=en.y+uy*rr;break}}}
    // hån: dra till sig monster inom 450 px som jagar någon annan (pack, inte bara
    // huvudmålet — rogue-öppning/AoE drog adds som tanken aldrig hånade). Cooldown
    // 4 s per tank-bot så det inte blir gratis taunt-spam; Hån-förmågan (8 s) finns kvar.
    // v637 (Robin 21:48 höj tankens aggro): bot-tank 6x threat, auto-Hån 450 px/4 s, startthreat 600 inom 900 px.
    if(!(b._autoTau>now)){let did=0;for(const mm of sphMobsOnly(b.x,b.y,450)){if(mm.dead||mm.dummy||!mm.aggro||mm.tq===b.id||mm.tauntBT>now)continue;if(Math.hypot(mm.x-b.x,mm.y-b.y)>=450)continue;let mx=mm.lth||0;for(const k in mm.bth||{})mx=Math.max(mx,mm.bth[k]);for(const k in mm.pth||{})mx=Math.max(mx,mm.pth[k]);if(mx<=((mm.bth&&mm.bth[b.id])||0))continue;thrBot(mm,b.id,0);mm.bth[b.id]=Math.max(mm.bth[b.id],mx*THR_SW+50);mm.tauntB=b.id;mm.tauntBT=now+3000;did=1}if(did){b._autoTau=now+4000;pop(b.x,b.y-80,'Hån!','#ff8a5a')}}}
   else{ // melee-dps i ryggen på monstret (Robin 2026-12-15: alla monster, inte bara bossar)
    if(b.c==='magiker')continue; // range-dps håller sig bakom gruppen (10-v11)
    if(en.tq===b.id)continue; // monstret tittar på dig — slåss där du står
    const tb=BOTS.find(x=>x.role==='tank'&&!x.dead);
    const ax=tb?tb.x:(en.tgx!=null?en.tgx:grpCenter(b).x),ay=tb?tb.y:(en.tgy!=null?en.tgy:grpCenter(b).y);
    let dx=en.x-ax,dy=en.y-ay;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const melee=BOTS.filter(x=>!x.dead&&x.role==='dps'&&x.c!=='magiker');
    const mi=Math.max(0,melee.indexOf(b)),rot=(mi-(melee.length-1)/2)*.55;
    const cs=Math.cos(rot),sn=Math.sin(rot),bx=dx*cs-dy*sn,by=dx*sn+dy*cs;
    const rr=(en.r||16)+30;tx=en.x+bx*rr;ty=en.y+by*rr;
    if(blocked(tx,ty,12)){const o=openSpot(Z,tx,ty);if(o){tx=o.x;ty=o.y}}}
   b.x=snap[i][0];b.y=snap[i][1];
   // dödzon på stridsplatsen: nära nog = stå stilla och titta på monstret,
   // annars jagar boten en punkt som flyttar sig med monstret/tanken och skakar
   if(Math.hypot(tx-b.x,ty-b.y)<15)b.f=Math.atan2(en.y-b.y,en.x-b.x);
   else if(!botMove(b,tx,ty,b.role==='tank'?230:200,dt))b.f=Math.atan2(en.y-b.y,en.x-b.x)}}}catch(e){}
 return r}}
// 7) healer-bottar får threat i strid, och spelarens läkning på andra ger threat (room.emit heal/hot/sköld)
{const _uT=update;update=function(dt,now){_uT(dt,now);try{
  for(const b of BOTS){if(b.dead||b.role!=='heal')continue;for(const m of sphMobsOnly(b.x,b.y,600))if(!m.dead&&m.aggro&&Math.hypot(m.x-b.x,m.y-b.y)<600)thrBot(m,b.id,S.mhp*.04*dt)}
  if(room&&!room._thr){room._thr=1;const em=room.emit.bind(room);room.emit=(t,d)=>{try{if(d&&d.to&&String(d.to)!==String(myLab)){if(t==='heal')thrHealOut(num(d.f)*S.mhp);else if(t==='spx'&&d.k==='hot')thrHealOut(num(d.v)*num(d.d||4));else if(t==='spx'&&d.k==='abs')thrHealOut(num(d.v)*.5)}}catch(e){}return em(t,d)}}
 }catch(e){}}}
/* v246 · Bottarna undviker förvarningar (Robin 02:20): röda cirklar/ringar, linjer och konor i UTG.
   - Står en bot i en förvarning går den till närmaste punkt utanför (+ marginal), snabbare än vanligt.
   - Bottarna väljer aldrig en stridsplats inne i en förvarning (tank/DPS-platsen flyttas ut).
   - Bottar som ändå står i förvarningen när den smäller tar skada (förut var de immuna). */
const UR_SAFE=36;
function urDanger(o){return o&&o.t>0&&!o.done&&o.k!=='glade'}
function urEscape(o,x,y){const m=UR_SAFE;
 if(o.k==='circle'||o.k==='ring'){const aspect=o.round?1:.62;let dx=x-o.x,dy=(y-o.y)/aspect;let d=Math.hypot(dx,dy);if(d<1){dx=1;dy=0;d=1}const R=o.r+m;return{x:o.x+dx/d*R,y:o.y+dy/d*R*aspect}}
 if(o.k==='line'){const ux=Math.cos(o.a),uy=Math.sin(o.a),rx=x-o.x,ry=y-o.y,pe=-rx*uy+ry*ux,s=pe>=0?1:-1,need=(o.w+m)*s-pe;return{x:x+(-uy)*need,y:y+ux*need}}
 if(o.k==='cone'){const d=Math.hypot(x-o.x,y-o.y),a=Math.atan2(y-o.y,x-o.x);let da=Math.atan2(Math.sin(a-o.a),Math.cos(a-o.a));
  const ea=o.a+(da>=0?1:-1)*(o.sp+.35),side={x:o.x+Math.cos(ea)*Math.max(d,60),y:o.y+Math.sin(ea)*Math.max(d,60)},out={x:o.x+Math.cos(a)*(o.r+m),y:o.y+Math.sin(a)*(o.r+m)};
  return Math.hypot(side.x-x,side.y-y)<Math.hypot(out.x-x,out.y-y)?side:out}
 return{x,y}}
// Samla de olika stridssystemens markeringar en gång före bottarnas rörelse.
let botHazards=[];
function botHazardSnapshot(now){
 const hazards=UTG.filter(o=>urDanger(o)&&o.dmg);
 for(const o of TEL){
  if(!urDanger(o)||!o.dmg)continue;
  if(o.k==='line')hazards.push({...o,round:1});
  else hazards.push({...o,k:'circle',round:1});
 }
 if(Z.z==='raid')for(const o of raAoe.values()){
  if(!o.done&&o.at>now)hazards.push({k:'circle',round:1,x:o.x,y:o.y,r:78});
 }
 if(Z.z==='drake')for(const o of DEV.values()){
  if(!o.done&&o.at>now&&(o.k==='ring'||o.k==='ice'||o.k==='slime')){
   hazards.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r});
  }
 }
 return hazards;
}
function botInsideHazard(o,x,y){
 if(o.round&&o.k==='circle')return Math.hypot(o.x-x,o.y-y)<o.r;
 return urInside(o,x,y);
}
function urDangerAt(x,y){return botHazards.find(o=>botInsideHazard(o,x,y))||null}
function urSafeSpot(x,y){
 let p={x,y};
 for(let k=0;k<6;k++){const o=urDangerAt(p.x,p.y);if(!o)return p;p=urEscape(o,p.x,p.y)}
 return p;
}
{const run=botTick;botTick=function(dt){
 if(!BOTS.length||!hero)return run.apply(this,arguments);
 botHazards=botHazardSnapshot(performance.now());
 try{
  for(const b of BOTS){
   b.dodge=0;
   if(b.dead||!urDangerAt(b.x,b.y))continue;
   const safe=urSafeSpot(b.x,b.y);
   b.dodge=1;
   const target=blocked(safe.x,safe.y,10)?openSpot(Z,safe.x,safe.y):safe;
   if(target)botMove(b,target.x,target.y,350,dt);
  }
  return run.apply(this,arguments);
 }finally{botHazards=[]}
}}
{const moveBot=botMove;botMove=function(b,tx,ty,sp,dt){
 if(urDangerAt(tx,ty)){const safe=urSafeSpot(tx,ty);tx=safe.x;ty=safe.y}
 return moveBot.call(this,b,tx,ty,sp,dt);
}}
// förvarningen smäller: bottar inne i den tar skada (som spelaren, skalat efter botens liv och roll)
{const _utU=urTick;urTick=function(dt){try{if(BOTS.length)for(const o of UTG){if(o.done||o.t-dt>0||!o.dmg)continue;for(const b of BOTS){if(b.dead||!urInside(o,b.x,b.y))continue;if(!losClear(o.x,o.y,b.x,b.y))continue;botHurt(b,o.dmg*(b.mhp/Math.max(1,S.mhp))*(b.role==='tank'?.6:1))}}}catch(e){}return _utU.apply(this,arguments)}}

/* Spell choreography follows successful player casts in both renderers. */
let spellMotionId=0;
function playSpellMotion(name) {
 if(!SpellMotion.get(hero.cls,name))return;
 P.spellMotion={token:[hero.cls,name,++spellMotionId],heroId:hero.id,at:performance.now()};
 LKF=lkFull();
}
{
 const base=lkFull;
 lkFull=function(){
  const look=base.apply(this,arguments), spell=P.spellMotion;
  if(spell&&spell.heroId===hero.id&&spell.token[0]===hero.cls&&performance.now()-spell.at<1000)look.sm=spell.token;
  return look;
 };
 const sanitize=fixLook;
 fixLook=function(look){
  const out=sanitize.apply(this,arguments), token=SpellMotion.read(look?.sm);
  if(token)out.sm=token;
  return out;
 };
 const use=useAb;
 useAb=function(i,target){
  const ability=hero&&abList()[i], before=P.swc;
  const result=use.apply(this,arguments);
  if(ability&&P.swc!==before)playSpellMotion(ability.n);
  return result;
 };
 const ult=ultUse;
 ultUse=function(){
  const charged=hero&&X11().ult>=100;
  const result=ult.apply(this,arguments);
  if(charged&&X11().ult<100)playSpellMotion(ULTN[hero.cls]);
  return result;
 };
}

/* Enemy poses read existing attacks and telegraph durations. */
function enemyCue(m,kind,seconds){
 if(m&&!m.dead&&seconds>0)m.motionCue={kind,duration:seconds*1000,start:performance.now()};
}
function enemyMotion(m,now=performance.now()){
 if(!m||m.dead||m.ai||m.dummy)return null;
 if(m===DM&&Z.z==='drake'){
  const cast=hrState()?.c;
  if(cast)return ['channel',1-cast.t/cast.m];
  for(const e of DEV.values()){
   if(e.done||e.at<=now)continue;
   if(e.k==='cone')return ['line',Math.max(0,1-(e.at-now)/1700)];
   if(e.k==='penta'||e.k==='ring')return ['area',Math.max(0,1-(e.at-now)/2600)];
  }
 }
 if(m.raidb&&m.ri!=null&&Z.z==='raid'){
  const state=raState(), cast=state?.hr?.c;
  if(cast?.b===m.ri)return ['channel',1-cast.t/cast.m];
  const next=state?.bs?.find(b=>b.i===m.ri)?.ao?.find(a=>a.t>0);
  if(next)return ['area',Math.max(0,1-next.t/1.6)];
 }
 if(m.vchan>0){
  const cue=m.motionCue;
  const p=cue?.kind==='channel'?(now-cue.start)/cue.duration:.35;
  return ['channel',Math.min(.98,Math.max(0,p))];
 }
 const cue=m.motionCue;
 if(cue&&now-cue.start<cue.duration)return [cue.kind,Math.max(0,(now-cue.start)/cue.duration)];
 if(m.lunge>0)return [m.role==='ranged'?'shot':'strike',Math.max(0,1-m.lunge/.25)];
 return null;
}
{
 const telegraph=urTel;
 urTel=function(o){
  if(FA_MOB)enemyCue(FA_MOB,o.k==='line'||o.k==='cone'?'line':FA_MOB.ranged?'shot':o.k==='glade'?'heal':'area',o.m||1.4);
  return telegraph.apply(this,arguments);
 };
 const mech=bossMech;
 bossMech=function(m,dt){
  const before=TEL.length, result=mech.apply(this,arguments);
  if(TEL.length>before){
   const attack=TEL[before];
   enemyCue(m,attack.k==='line'?'line':'area',attack.m);
  }
  return result;
 };
 const mechanics=vdBoss;
 vdBoss=function(m){
  const before=m.vchan;
  const result=mechanics.apply(this,arguments);
  if(m.vchan>0&&!(before>0))enemyCue(m,'channel',m.vchan);
  return result;
 };
 const healEnemy=healTick;
 healTick=function(m){
  const before=fx.length, result=healEnemy.apply(this,arguments);
  if(fx.length>before)enemyCue(m,'heal',.55);
  return result;
 };
 const dragon=drawNid;
 drawNid=function(x,y,f,tm,state){
  const pose=EnemyMotion.pose(enemyMotion(DM));
  if(!pose)return dragon.apply(this,arguments);
  const reach=pose.lean*pose.power*24;
  const motion=Object.assign({},state,{alt:(state.alt||0)+pose.lift*pose.power*.32});
  g.save();
  try{
   g.translate(Math.cos(f)*reach,Math.sin(f)*reach);
   return dragon.call(this,x,y,f,tm,motion);
  }finally{g.restore()}
 };
 const draw=drawMob;
 drawMob=function(m,tm){
  const pose=EnemyMotion.pose(enemyMotion(m));
  if(!pose)return draw.apply(this,arguments);
  const {power,lean,lift,spread,color}=pose, dir=faceX(m)<m.x?-1:1;
  g.save();
  try{
   g.translate(m.x,m.y);
   g.strokeStyle=color;
   g.lineWidth=1.5+power*2;
   const alpha=g.globalAlpha;
   g.globalAlpha*=power*.58;
   g.beginPath();
   g.ellipse(0,0,m.r*(.75+power*.65),m.r*(.21+power*.12),0,0,Math.PI*2);
   g.stroke();
   g.globalAlpha=alpha;
   g.translate(0,-m.r*lift*power);
   g.rotate(dir*lean*power*.55);
   g.scale(1+spread*power,1-spread*power*.45);
   g.translate(-m.x,-m.y);
   return draw.apply(this,arguments);
  }finally{g.restore()}
 };
}
// ===== DPS-bottar (Robin 04:15): inte bara mages – de turas om att bli Rogue, Warrior (DPS) och Paladin (Vedergällning) =====
{
 const DPSC=[{cls:'rogue',lk:{h:'Huva',a:'Läderrustning',w:'Dolk'}},{cls:'krigare',lk:{h:'Hjälm',a:'Brynja',w:'Yxa'}},{cls:'paladin',lk:{h:'Hjälm',a:'Pansar',w:'Klubba',sh:1}},{cls:'magiker',lk:{h:'Spetshatt',a:'Klädnad',w:'Stav'}}];
 let dpsI=0;
 {const _ba=botAdd;botAdd=function(role){if(role!=='dps')return _ba.apply(this,arguments);const n0=BOTS.length,old=BOTDEF.dps;const c=DPSC[dpsI++%DPSC.length];
  BOTDEF.dps=Object.assign({},old,{cls:c.cls,lk:c.lk});try{return _ba.apply(this,arguments)}finally{BOTDEF.dps=old;const b=BOTS[n0];if(b&&b.role==='dps'){b.n='Bot-'+CL[c.cls].n+BOTS.filter(x=>x.role==='dps'&&x.c===c.cls).length;try{botStats()}catch(e){}}}}}
 // närstrid för rogue/krigare/paladin-DPS, egna förmågor
 {const _kit=botAbKit;botAbKit=function(b){if(b.role!=='dps'||b.c==='magiker')return _kit.apply(this,arguments);const lv=hero.lvl|0,k=[];
  if(b.c==='rogue'){k.push({n:'Ryggstöt',cd:.8,kind:'hit',m:2.2,rng:60});if(lv>=10)k.push({n:'Klingstorm',cd:12,kind:'aoe',r:90,m:1.75});if(lv>=8)k.push({n:'Njurstöt',cd:15,kind:'hit',m:1.5,rng:60,deb:'stun',dd:2})}
  else if(b.c==='krigare'){k.push({n:'Slag',cd:.9,kind:'hit',m:2.1,rng:60});if(lv>=10)k.push({n:'Dödsstöt',cd:9,kind:'hit',m:2.75,rng:60});if(lv>=6)k.push({n:'Åskknall',cd:6,kind:'aoe',r:90,m:1.1})}
  else{k.push({n:'Slag',cd:.9,kind:'hit',m:2.1,rng:60});if(lv>=10)k.push({n:'Gudomlig storm',cd:10,kind:'aoe',r:100,m:2});if(lv>=15)k.push({n:'Domens slag',cd:8,kind:'hit',m:2.25,rng:60})}
  return k}}
}
// ===== Gruppramen blockerade spaken (Robin 04:19): med många bottar täckte #partyF vänstra sidan där man drar för att gå.
// På pekskärm släpper ramen igenom tryck och är kompaktare. (Läkning väljer då den som behöver det mest automatiskt.)
{const st=document.createElement('style');st.textContent=`@media (pointer:coarse){#partyF{pointer-events:none;width:132px;gap:2px}#partyF *{pointer-events:none}#partyF>div{padding-top:1px;padding-bottom:1px}}`;document.head.appendChild(st)}
// ===== Raidbossen slår tank-boten synligt (Robin 04:41): samma närstrid som mot spelaren (var 1,6 s, båge + utfall) =====
{const BMC={};const _rt=raTick;raTick=function(){const r=_rt.apply(this,arguments);try{if(!Z||Z.z!=='raid'||typeof BOTS==='undefined')return r;const now=performance.now();
 for(const b of RA.bs){const m=RAM[b.i];if(m){const tt=b.tg===myLab?P:(BOTS.find(x=>x.id===b.tg)||peers.get(b.tg));if(tt){m.tgx=tt.x;m.tgy=tt.y;m.aggro=1}}}
 if(!RA.lead)return r;
 for(const b of RA.bs){const m=RAM[b.i],t=BOTS.find(x=>x.id===b.tg);if(!m||!t||t.dead)continue;if(Math.hypot(m.x-t.x,m.y-t.y)>110)continue;
  if((BMC[b.i]||0)>now)continue;const enr0=b.hp<b.mhp*.3;BMC[b.i]=now+(b.i<=2&&enr0?1600/1.4:1600);m.lunge=.25;fxAdd({k:'arc',x:m.x,y:m.y,a:Math.atan2(t.y-m.y,t.x-m.x),r:110,t:.25,m:.25,boss:1});
  botHurt(t,(b.i===2?(t.role==='tank'?90+Math.random()*50:150+Math.random()*70):b.i===0?(t.role==='tank'?70+Math.random()*50:120+Math.random()*69):b.i===1?(t.role==='tank'?80+Math.random()*50:130+Math.random()*70):70*(t.role==='tank'?.6:1.4)*(enr0?1.4:1))*(t.mhp/Math.max(1,S.mhp)))}}catch(e){}return r}}
// ===== Billigare läkning (Robin 04:48): healern gick OOM efter 3–4 läkningar (Läkande ljus kostade ~17 % av manan).
// Läkningar kostar nu högst 7 % av maxmanan (Heligt ljus 4 %, Försoning 10 %). Gäller alla klassers läkande förmågor. =====
{
 const HRX=/läk|heligt ljus|helande|förnyelse|vård|bön|livets|försoning|välsignelse|hymn|föryngring|vildväxt|botgöring|helig nova|kedjeläkning/i;
 const CAP={'Heligt ljus':.04,'Försoning':.10,'Hymn':.10};
 const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{const mm=(S&&S.mmp)||400;return l.map(a=>{if(!a||!a.mp||!(a.t==='allyheal'||a.t==='hot'||a.t==='chainheal'||a.t==='grpheal'||a.ringHeal||HRX.test(a.n||'')))return a;const cap=Math.round(mm*(CAP[a.n]||.07));return a.mp>cap?Object.assign({},a,{mp:cap}):a})}catch(e){return l}};
}

// ===== Gravvaktaren (raidboss 0) enligt Robin 05:15 =====
// Ringar 220–320, närstrid tank 70–120 / övriga 120–189, Själsstorm var 13–24 s, raseri <30 %: går och slår ×1,4,
// mål: tank → mest skada → närmast. Virvelvind: växande röd ring (3 s), snurrar 2 s, träffar 2 gånger 430–529.
// När han dör blir han 5 skelett med 499 liv var.
const RTH={};
{const _hm=hitMob;hitMob=function(m,d,o){try{if(m&&m.raidb&&m.ri!=null&&d>0){(RTH[m.ri]=RTH[m.ri]||{})[myLab]=(RTH[m.ri][myLab]||0)+d*(typeof THRM!=='undefined'?THRM[myRole()]:1)*(typeof thrClsMul==='function'?thrClsMul(hero&&hero.cls):1)}}catch(e){}return _hm.apply(this,arguments)}}
{const _bh=botHitTarget;botHitTarget=function(b,m,d){try{if(m&&m.raidb&&m.ri!=null&&d>0){(RTH[m.ri]=RTH[m.ri]||{})[b.id]=(RTH[m.ri][b.id]||0)+d*(b.role==='tank'?6:b.role==='heal'?.6:1)}}catch(e){}return _bh.apply(this,arguments)}}
const GWW={};let gvSkel=0,gvSeen=0;
const GW_R=170;
{const _rt=raTick;raTick=function(){const r=_rt.apply(this,arguments);try{if(!Z||Z.z!=='raid'){for(const k in RTH)delete RTH[k];return r}const now=performance.now(),b=RA.bs.find(x=>x.i===0),m=RAM[0];
 if(b&&m){gvSeen=1;gvSkel=0;const w=GWW[0]=GWW[0]||{next:now+15000+Math.random()*8000};
  if(RA.lead){
   if(!w.cast&&now>=w.next){w.cast=now;w.spin=now+3000;w.end=now+5000;w.h=[now+3500,now+4500];w.x=m.x;w.y=m.y;pop(m.x,m.y-m.r*2-40,'Virvelvind!','#ff5a3a');try{snd('warn')}catch(e){}}
   if(w.cast){w.x=m.x;w.y=m.y;
    while(w.h.length&&now>=w.h[0]){w.h.shift();const dmg=430+Math.random()*99;fxAdd({k:'ring',x:m.x,y:m.y,r:GW_R,c:'#ff3a2a',t:.4,m:.4});
     if(P.dead<=0&&Math.hypot(P.x-m.x,P.y-m.y)<=GW_R)gvHurt(dmg);
     for(const t of BOTS)if(!t.dead&&Math.hypot(t.x-m.x,t.y-m.y)<=GW_R)botHurt(t,dmg*(t.mhp/Math.max(1,S.mhp)))}
    if(now>=w.end){w.cast=0;w.next=now+15000+Math.random()*8000}}}
 }else if(gvSeen&&!gvSkel&&RA.ts&&RA.ts[0]===3){gvSkel=1;gvSeen=0;delete GWW[0];const w=GWW._last||{x:P.x,y:P.y};
  if(RA.lead){for(let i=0;i<5;i++){const a=i/5*6.283;const s=mkMobFrom(0,Math.max(1,hero.lvl),w.x+Math.cos(a)*70,w.y+Math.sin(a)*70,{});s.mhp=s.hp=499;s.n='Gravskelett';s.aggro=1;mobs.push(s)}
   pop(w.x,w.y-80,'Gravvaktaren faller sönder i 5 skelett!','#e8e1cf')}}
 if(m)GWW._last={x:m.x,y:m.y}}catch(e){}return r}}
// ritning: växande röd ring under kastet, snurrande ring under virvelvinden
{const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{const w=GWW[0],m=RAM[0];if(w&&w.cast&&m){const now=performance.now();g.save();
  if(now<w.spin){const k=(now-w.cast)/3000;g.strokeStyle='rgba(255,40,30,.9)';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y,GW_R,GW_R*.62,0,0,7);g.stroke();
   g.fillStyle='rgba(255,40,30,.22)';g.beginPath();g.ellipse(m.x,m.y,GW_R*k,GW_R*.62*k,0,0,7);g.fill()}
  else{const a=tm*12;g.strokeStyle='rgba(255,90,40,.95)';g.lineWidth=5;for(let i=0;i<3;i++){g.beginPath();g.ellipse(m.x,m.y,GW_R*(.55+i*.2),GW_R*.62*(.55+i*.2),0,a+i*2,a+i*2+2.2);g.stroke()}
   g.fillStyle='rgba(255,40,30,.28)';g.beginPath();g.ellipse(m.x,m.y,GW_R,GW_R*.62,0,0,7);g.fill()}
  g.restore()}}catch(e){}return r}}
// ===== Läkande ljus (Robin 05:32): inget sikte, 15 % → 7 % → 3,5 %, nedkylning 2 s, 150 mana =====
{const LL=a=>{if(!a||a.n!=='Läkande ljus')return a;const o=Object.assign({},a,{t:'chainheal',jumps:3,fseq:[.15,.07,.035],f:.15,cd:2,mp:150,mpFix:1,
  d:'Läker den som behöver det mest och studsar till 2 kamrater i närheten: 15 %, 7 % och 3,5 % av livet'});delete o.aimT;delete o.allyAim;delete o.ground;return Object.assign(o,{aim:1,autoHeal:1,range:630,r:630})};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(LL)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(LL)}catch(e){return l}}}
 try{if(typeof mpCost==='function'){const _mc=mpCost;mpCost=function(ab){return ab&&ab.mpFix?ab.mp:_mc.apply(this,arguments)}}}catch(e){}}
// ===== Välsignelse (Robin 05:34): automatiskt mål (den som behöver det mest) + gult ljus från himlen som pulserar i 4 s =====
{
 const VS=a=>{if(!a||a.n!=='Välsignelse')return a;const o=Object.assign({},a);delete o.aimT;delete o.allyAim;delete o.ground;return Object.assign(o,{aim:1,autoHeal:1,range:630,r:630})};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(VS)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(VS)}catch(e){return l}}}
 const BEAMS=[];
 const posOf=id=>id==='me'?(P.dead>0?null:P):((typeof BOTS!=='undefined'&&BOTS.find(b=>b.id===id))||peers.get(id)||null);
 {const _ua=useAb;useAb=function(i,tg){const ab=abList()[i];if(!ab||ab.n!=='Välsignelse')return _ua.apply(this,arguments);
  let id='me';try{if(allyF&&allyF!=='me'&&posOf(allyF))id=allyF;else{const q=spAlly(450,true);id=!q||q.self?'me':q.id}}catch(e){}
  const a0=P.acd[i],o=allyF;allyF=id;let r;try{r=_ua.call(this,i)}finally{allyF=o}
  if(P.acd[i]>a0+.05){BEAMS.push({id,t0:performance.now(),dur:4000,sp:[]});try{if(room)room.emit('hvis',{k:'vb',z:Z.z,to:id==='me'?String(myLab):String(id)}).catch(()=>{})}catch(e){}}return r}}
 window.VSBEAMS=BEAMS;
 {const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{const now=performance.now();
  for(let i=BEAMS.length-1;i>=0;i--){const B=BEAMS[i],k=(now-B.t0)/B.dur;const t=posOf(B.id);if(k>=1||!t){BEAMS.splice(i,1);continue}
   const x=t.x,y=t.y,top=y-420,pul=.65+.35*Math.sin(now/120),fade=Math.min(1,k*6,(1-k)*5),w=26+8*pul;g.save();g.globalCompositeOperation='lighter';
   // pelare av ljus
   let gr=g.createLinearGradient(x,top,x,y);gr.addColorStop(0,'rgba(255,240,170,0)');gr.addColorStop(.35,'rgba(255,225,120,'+(.35*fade*pul)+')');gr.addColorStop(1,'rgba(255,245,190,'+(.7*fade)+')');
   g.fillStyle=gr;g.beginPath();g.moveTo(x-w*.55,top);g.lineTo(x+w*.55,top);g.lineTo(x+w,y-6);g.lineTo(x-w,y-6);g.closePath();g.fill();
   // inre kärna
   gr=g.createLinearGradient(x,top,x,y);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,235,'+(.8*fade)+')');g.fillStyle=gr;g.fillRect(x-4-3*pul,top,8+6*pul,y-top-6);
   // pulserande ring på marken
   for(let j=0;j<2;j++){const ph=((now/700)+j*.5)%1;g.strokeStyle='rgba(255,215,90,'+((1-ph)*.8*fade)+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y,18+ph*46,(18+ph*46)*.45,0,0,7);g.stroke()}
   g.fillStyle='rgba(255,230,140,'+(.35*fade*pul)+')';g.beginPath();g.ellipse(x,y,30,13,0,0,7);g.fill();
   // fallande gnistor
   if(B.sp.length<18&&Math.random()<.5)B.sp.push({x:x+(Math.random()-.5)*w*1.4,y:top+Math.random()*80,v:160+Math.random()*140});
   const dt=1/60;g.fillStyle='rgba(255,250,200,'+fade+')';for(let s=B.sp.length-1;s>=0;s--){const p=B.sp[s];p.y+=p.v*dt;if(p.y>y-4){B.sp.splice(s,1);continue}g.fillRect(p.x-1.5,p.y-1.5,3,3)}
   g.restore()}}catch(e){}return r}}
}
// ===== Bottar springer ut ur Gravvaktarens virvelvind (Robin 05:45) =====
{const _bw=botTick;botTick=function(dt){const snap=BOTS.map(b=>[b.x,b.y]);const r=_bw.apply(this,arguments);try{const w=GWW[0],m=RAM[0];if(!w||!w.cast||!m||!BOTS.length)return r;const now=performance.now();if(now>=w.end)return r;
  const safe=GW_R+45,step=210*(dt||.016);
  BOTS.forEach((b,i)=>{if(b.dead)return;const sp=snap[i];if(sp&&Math.hypot(sp[0]-m.x,sp[1]-m.y)<GW_R+45){b.x=sp[0];b.y=sp[1]}});
  for(const b of BOTS){if(b.dead)continue;let dx=b.x-m.x,dy=b.y-m.y,d=Math.hypot(dx,dy);if(d>=safe)continue;
   if(d<1){const a=Math.random()*6.283;dx=Math.cos(a);dy=Math.sin(a);d=1}
   const mv=Math.min(step,safe-d);const nx=b.x+dx/d*mv,ny=b.y+dy/d*mv;
   if(typeof blocked!=='function'||!blocked(nx,ny,b.r||14)){b.x=nx;b.y=ny}else{const px=b.x-dy/d*mv,py=b.y+dx/d*mv;if(typeof blocked!=='function'||!blocked(px,py,b.r||14)){b.x=px;b.y=py}}}
 }catch(e){}return r}}
// ===== Bottar rullar och blockerar (Robin 05:48) =====
{ const bRollStart=(b,a)=>{const now=performance.now();if(b.dead||b.rl||(b.rlCd||0)>now)return false;b.rl={a,t:0,m:.38};b.rlCd=now+2200;b.rlImm=now+900;b.lk.rl=0;b.f=a;try{sndAt('swing',b.x,b.y)}catch(e){}return true};
  const melee=b=>b.role==='tank'||b.c==='krigare'||b.c==='paladin'||b.c==='rogue';
  {const _bh=botHurt;botHurt=function(b,d){if(!b||b.dead)return _bh.apply(this,arguments);const now=performance.now();
    if(b.rlImm&&now<b.rlImm){pop(b.x,b.y-70,'Undvek!','#bfe8ff',0,'other');return}
    if((b.blkCd||0)<now&&d>0&&Math.random()<(melee(b)?.35:.2)){b.blkCd=now+3000;b.blkT=now+1000;b.lk.pb=1;b._pbS=null;pop(b.x,b.y-74,'Blockerat!','#ffe38a',0,'other');try{fxAdd({k:'ring',x:b.x,y:b.y,r:60,c:'#ffe38a',t:.4,m:.4});sndAt('swing',b.x,b.y)}catch(e){}
     return _bh.call(this,b,d*.3)}
    return _bh.apply(this,arguments)}}
  {const _bt=botTick;botTick=function(dt){const r=_bt.apply(this,arguments);try{const now=performance.now(),s=dt||.016;
    for(const b of BOTS){if(b.blkT&&now>b.blkT){b.blkT=0;delete b.lk.pb}
     if(b.dead){b.rl=null;delete b.lk.rl;continue}
     // farlig mark: virvelvinden och raidringar → rulla ut
     if(!b.rl){let dx=0,dy=0,hot=0;const w=GWW[0],m=RAM[0];
      if(w&&w.cast&&m&&now<w.end){const d=Math.hypot(b.x-m.x,b.y-m.y);if(d<GW_R+20){hot=1;dx=b.x-m.x;dy=b.y-m.y}}
      if(!hot&&Z&&Z.z==='raid'&&typeof raAoe!=='undefined')for(const a of raAoe.values()){if(a.done||a.at-now>1400)continue;if(Math.hypot(b.x-a.x,(b.y-a.y)*1.6)<84){hot=1;dx=b.x-a.x;dy=b.y-a.y;break}}
      if(hot){if(Math.hypot(dx,dy)<1){dx=Math.random()-.5;dy=Math.random()-.5}bRollStart(b,Math.atan2(dy,dx))}}
     if(b.rl){const q=b.rl;q.t+=s;const k=1-q.t/q.m,st=440*Math.max(.25,k)*s,nx=b.x+Math.cos(q.a)*st,ny=b.y+Math.sin(q.a)*st;
      if(typeof blocked!=='function'||!blocked(nx,ny,14)){b.x=nx;b.y=ny}b.lk.rl=Math.min(1,q.t/q.m);if(q.t>=q.m){b.rl=null;delete b.lk.rl}}}
   }catch(e){}return r}}
}
// ===== Gravvaktaren och Frostdrottningen går mot mitten vid 3–7 % liv och dör där (Robin 06:45, 06:55) =====
{const _rl=raLead;raLead=function(dt,ps){const cx=20.5*T,cy=20.5*T,sav=[];
  try{for(const b of RA.bs){if(b.i>2)continue;if(b.gvThr==null)b.gvThr=.03+Math.random()*.04;
    if(!b.gvDie&&b.hp<=b.mhp*b.gvThr){b.gvDie=1;if(b.i===2&&typeof hrEv==='function')hrEv('hkm',{t:6});const m=RAM[b.i];pop(m?m.x:b.x,(m?m.y:b.y)-140,RB[b.i].n+' vacklar mot mitten…','#e8e1cf');try{snd('warn')}catch(e){}}
    if(b.gvDie){sav.push([b,b.x,b.y]);b.hp=Math.max(1,b.hp);b.aocd=99;b.ao=[];b.bzN=Infinity;b.bzW=0;if(b.i===0){const w=GWW[0];if(w){w.cast=0;w.h=[];w.next=Infinity}}}}}catch(e){}
  const r=_rl.apply(this,arguments);
  try{for(const [b,sx,sy] of sav){if(!RA.bs.includes(b))continue;b.x=sx;b.y=sy;b.tg='';const d=Math.hypot(cx-b.x,cy-b.y),sp=55*(dt||.016);
    if(d<=sp+2){b.x=cx;b.y=cy;b.hp=0;RA.ts[b.i]=3;RA.kl.push({i:b.i,n:b.n,k:Date.now()+b.i,df:RA.df});if(RA.kl.length>8)RA.kl.shift();RA.bs=RA.bs.filter(x=>x!==b);if(b.i===0)GWW._last={x:cx,y:cy}}
    else{b.x+=(cx-b.x)/d*sp;b.y+=(cy-b.y)/d*sp}
    const m=RAM[b.i];if(m){m.tgx=cx;m.tgy=cy}}}catch(e){}return r}}

// ===== Frostdrottningen (Robin 06:55): frysringar → isblock 12 s (−5 % liv/s, 4 slag krossar), Blizzard med fallande isblock =====
const ICE_MS=12000,ICE_HITS=4;
function iceLk(){try{LKF=lkFull()}catch(e){}}
function iceP(){const now=performance.now();P.ice={until:now+ICE_MS,h:0,nt:now+1000};P.db.freeze={t:ICE_MS/1000+.5,dps:0,tk:.5};P.roll=null;
 pop(P.x,P.y-110,'Fast i ett isblock! Kamraterna måste slå sönder det','#bfe8ff');try{snd('warn')}catch(e){}iceLk()}
function iceEndP(broke){if(!P.ice)return;P.ice=null;delete P.db.freeze;if(broke){pop(P.x,P.y-100,'Isen brast!','#dff6ff');fxAdd({k:'boom',x:P.x,y:P.y-30,r:70,t:.45,m:.45,c:'frost'});try{snd('ready')}catch(e){}}iceLk()}
function iceHitP(){if(!P.ice)return;P.ice.h++;fxAdd({k:'ring',x:P.x,y:P.y-30,r:46,c:'#dff6ff',t:.3,m:.3});if(P.ice.h>=ICE_HITS)iceEndP(true);else pop(P.x,P.y-100,'Is '+P.ice.h+'/'+ICE_HITS,'#bfe8ff')}
function iceB(b){const now=performance.now();b.ice={until:now+ICE_MS,h:0,nt:now+1000};b.rl=null;delete b.lk.rl;b.lk.ice=1;b.lk.ich=0;pop(b.x,b.y-100,b.n+' är fast i is!','#bfe8ff')}
function iceEndB(b,broke){if(!b.ice)return;b.ice=null;delete b.lk.ice;delete b.lk.ich;if(broke){pop(b.x,b.y-100,'Isen brast!','#dff6ff');fxAdd({k:'boom',x:b.x,y:b.y-30,r:70,t:.45,m:.45,c:'frost'})}}
function iceHitB(b){if(!b.ice)return;b.ice.h++;b.lk.ich=b.ice.h;fxAdd({k:'ring',x:b.x,y:b.y-30,r:46,c:'#dff6ff',t:.3,m:.3});if(b.ice.h>=ICE_HITS)iceEndB(b,true)}
function raAoeHit(a,id){if(a.bi!==1&&!a.bz)return false;const now=performance.now();
 const inR=(x,y,r)=>Math.hypot(x-a.x,(y-a.y)*1.7)<r;
 if(a.bz){fxAdd({k:'boom',x:a.x,y:a.y,r:60,t:.45,m:.45,c:'frost'});
  if(P.dead<=0&&!P.ice&&inR(P.x,P.y,58)&&!rollImm()){gvHurt((400+Math.random()*100)*(a.dm||1));if(P.dead<=0){P.db.freeze={t:3,dps:0,tk:.5};pop(P.x,P.y-110,'Fastfrusen 3 s','#bfe8ff')}}
  for(const t of BOTS){if(t.dead||!inR(t.x,t.y,58)||(t.rlImm&&now<t.rlImm))continue;botHurt(t,(400+Math.random()*100)*(a.dm||1)*(t.mhp/Math.max(1,S.mhp)));if(!t.dead&&!t.ice)t.stz=now+3000}}
 else{if(P.dead<=0&&!P.ice&&inR(P.x,P.y,80)&&!rollImm()&&!buffV('immune'))iceP();
  for(const t of BOTS)if(!t.dead&&!t.ice&&inR(t.x,t.y,80)&&!(t.rlImm&&now<t.rlImm))iceB(t)}
 return true}
{let iceOn=0;
 const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{const now=performance.now();
  if(!iceOn&&typeof room!=='undefined'&&room&&room.on){iceOn=1;try{room.on('iceh',m=>{const d=m.data||{};if(d.to!==myLab||m.sameTab)return;iceHitP()},()=>{})}catch(e){}}
  if(P.ice){if(P.dead>0||!Z||Z.z!=='raid'){P.ice=null;iceLk()}else{P.db.freeze={t:Math.max(.3,(P.ice.until-now)/1000),dps:0,tk:.5};
   if(now>=P.ice.nt){P.ice.nt+=1000;const d=S.mhp*.05;P.hp-=d;pop(P.x,P.y-70,'-'+Math.round(d),'#9fdcff');if(P.hp<=0){P.hp=0;P.ice=null;die(false);iceLk()}}
   if(P.ice&&now>=P.ice.until)iceEndP(false)}}}catch(e){}return r}
 // spelarens slag krossar is på bottar och andra spelare
 const _a=attack;attack=function(){const c0=P.cd||0;const r=_a.apply(this,arguments);try{if((P.cd||0)>c0&&Z&&Z.z==='raid'){let best=null,bd=110;
   for(const b of BOTS){if(!b.ice||b.dead)continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best={b}}}
   for(const q of peers.values()){if(q.bot||!q.lk||!q.lk.ice||q.z!==Z.z)continue;const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;best={q}}}
   if(best&&best.b)iceHitB(best.b);else if(best&&best.q){try{room.emit('iceh',{to:best.q.id}).catch(()=>{})}catch(e){}fxAdd({k:'ring',x:best.q.x,y:best.q.y-30,r:46,c:'#dff6ff',t:.3,m:.3})}}}catch(e){}return r}
 // bottar: frusna står still, andra (dps/healer först) går och slår sönder isen
 const _bt=botTick;botTick=function(dt){const now=performance.now(),hold=[],pre=new Map(BOTS.map(b=>[b,[b.x,b.y]]));
  for(const b of BOTS){if(b.ice&&b.dead)iceEndB(b,false);if(!b.dead&&(b.ice||(b.stz||0)>now)){hold.push([b,b.x,b.y]);b.cd=Math.max(b.cd||0,.3);b.gcd=Math.max(b.gcd||0,.3);b.rl=null;delete b.lk.rl}}
  const r=_bt.apply(this,arguments);
  try{for(const [b,x,y] of hold){b.x=x;b.y=y;b.swing=0;b.wk=0}
   const s=dt||.016;
   for(const b of BOTS){if(!b.ice||b.dead)continue;if(now>=b.ice.nt){b.ice.nt+=1000;const d=b.mhp*.05;b.hp-=d;pop(b.x,b.y-70,'-'+Math.round(d),'#9fdcff',0,'other');if(b.hp<=0){b.hp=0;b.dead=1;b.resp=10;msg(b.n+' dog');iceEndB(b,false)}}if(b.ice&&now>=b.ice.until)iceEndB(b,false)}
   const tg=[];if(P.ice&&P.dead<=0)tg.push({x:P.x,y:P.y,hit:iceHitP,me:1});
   for(const b of BOTS)if(b.ice&&!b.dead)tg.push({x:b.x,y:b.y,hit:()=>iceHitB(b),bot:b});
   if(Z&&Z.z==='raid')for(const q of peers.values())if(!q.bot&&q.lk&&q.lk.ice&&q.z===Z.z&&!q.dead)tg.push({x:q.x,y:q.y,hit:()=>{try{room.emit('iceh',{to:q.id}).catch(()=>{})}catch(e){}}});
   if(tg.length){const free=BOTS.filter(b=>!b.dead&&!b.ice&&!((b.stz||0)>now)&&!b.rl);let help=free.filter(b=>b.role!=='tank');if(!help.length)help=free;
    for(const b of help){const pp=pre.get(b);if(pp){b.x=pp[0];b.y=pp[1]}let t=null,bd=1e9;for(const c of tg){if(c.bot===b)continue;const d=Math.hypot(c.x-b.x,c.y-b.y);if(d<bd){bd=d;t=c}}if(!t)continue;
     if(bd>50){const st=Math.min(bd-45,230*s),nx=b.x+(t.x-b.x)/bd*st,ny=b.y+(t.y-b.y)/bd*st;if(typeof blocked!=='function'||!blocked(nx,ny,14)){b.x=nx;b.y=ny}b.f=Math.atan2(t.y-b.y,t.x-b.x);b.wk=(b.wk||0)+s*8}
     else{b.f=Math.atan2(t.y-b.y,t.x-b.x);if((b.iceCd||0)<=now){b.iceCd=now+800;b.swing=.25;t.hit();try{sndAt('swing',b.x,b.y)}catch(e){}}}}}
  }catch(e){}return r}
 // Blizzard: ledaren låter isblock regna ner (var 18–25 s, 4 vågor × 4 block)
 const _rl=raLead;raLead=function(dt,ps){const r=_rl.apply(this,arguments);try{const now=performance.now();const b=RA.bs.find(x=>x.i===1);if(!b||b.gvDie)return r;
   if(b.bzN==null)b.bzN=now+12000+Math.random()*6000;
   if(now>=b.bzN){b.bzN=now+18000+Math.random()*7000;b.bzW=4;b.bzT=0;const m=RAM[1];pop(m?m.x:b.x,(m?m.y:b.y)-150,'Blizzard!','#bfe8ff');try{snd('warn')}catch(e){}}
   if(b.bzW>0&&now>=(b.bzT||0)){b.bzW--;b.bzT=now+900;const al=ps.filter(p=>!p.dead);
    for(let k=0;k<4;k++){let x,y;if(k<2&&al.length){const p=al[Math.random()*al.length|0];x=p.x+(Math.random()-.5)*60;y=p.y+(Math.random()-.5)*40}else{const a=Math.random()*6.283,d=60+Math.random()*300;x=b.x+Math.cos(a)*d;y=b.y+Math.sin(a)*d*.7}
     b.ao.push({i:b.i+'-bz'+(++b.aid)+'-'+String(myLab).slice(-3),x:Math.round(x),y:Math.round(y),t:1.4})}}}catch(e){}return r}
 // nätverk: isblocket syns för andra
 const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);if(P.ice){o.ice=1;o.ich=P.ice.h}return o};
 const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.ice){o.ice=1;o.ich=Math.max(0,Math.min(4,l.ich|0))}return o};
 // ritning: isblock runt frusna och fallande isblock
 const iceDraw=(x,y,h,tm)=>{g.save();const w=34,top=y-104,bot=y+14;g.fillStyle='rgba(150,215,255,.42)';g.strokeStyle='rgba(225,247,255,.95)';g.lineWidth=2;
   g.beginPath();g.moveTo(x-w,bot);g.lineTo(x-w-4,top+16);g.lineTo(x-w+10,top);g.lineTo(x+w-6,top+4);g.lineTo(x+w+4,top+22);g.lineTo(x+w,bot);g.closePath();g.fill();g.stroke();
   g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(x-w+6,top+14);g.lineTo(x-w+14,top+8);g.lineTo(x-w+12,bot-20);g.lineTo(x-w+5,bot-14);g.closePath();g.fill();
   g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;for(let i=0;i<h;i++){const sx=x+(i%2?10:-12),sy=top+20+i*18;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(i%2?-14:12),sy+12);g.lineTo(sx+(i%2?-4:4),sy+26);g.stroke()}
   g.globalAlpha=.5+.3*Math.sin(tm*5);g.strokeStyle='#bfe8ff';g.lineWidth=3;g.beginPath();g.ellipse(x,bot,w+10,12,0,0,7);g.stroke();g.globalAlpha=1;
   g.font='800 12px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t=(ICE_HITS-h)+' slag';g.strokeText(t,x,top-8);g.fillStyle='#dff6ff';g.fillText(t,x,top-8);g.restore()};
 const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{if(!Z||Z.z!=='raid')return r;const now=performance.now();
   if(P.ice)iceDraw(P.x,P.y,P.ice.h,tm);
   for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.ice||q.dead)continue;const b=q.bot?BOTS.find(x=>x.id===q.id):null;iceDraw(b?b.x:q.x,b?b.y:q.y,b&&b.ice?b.ice.h:(q.lk.ich|0),tm)}
   for(const a of raAoe.values()){if(!a.bz||a.done)continue;const left=a.at-now,p=Math.max(0,Math.min(1,1-left/1400));g.save();
    g.fillStyle='rgba(120,190,255,'+(.12+.3*p)+')';g.strokeStyle='rgba(200,235,255,.9)';g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,58,34,0,0,7);g.fill();g.stroke();
    g.fillStyle='rgba(20,40,80,'+(.15+.35*p)+')';g.beginPath();g.ellipse(a.x,a.y,58*p,34*p,0,0,7);g.fill();
    if(left<700){const fy=a.y-30-(left/700)*420,s=26;g.translate(a.x,fy);g.rotate(left/200);g.fillStyle='rgba(185,230,255,.92)';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(-s,-s*.6);g.lineTo(0,-s);g.lineTo(s,-s*.5);g.lineTo(s*.8,s*.6);g.lineTo(-s*.4,s);g.lineTo(-s,s*.3);g.closePath();g.fill();g.stroke()}
    g.restore()}}catch(e){}return r}
}
// ===== Själaslukaren (Robin 11:02–11:06): blodpölar, vansinne med ormyngel, Sista måltiden, bottar kan mekaniken =====
const HKS=[],HKPOOL=[],HKMSEEN=new Set();
function hkBotDmg(b,d,lbl){if(!b||b.dead)return;b.hp-=d;pop(b.x,b.y-70,'-'+Math.round(d),'#ff7a7a',0,'other');if(b.hp<=0){b.hp=0;b.dead=1;b.resp=10;b.mad=0;b.cb=0;delete b.lk.ins;msg(b.n+' dog'+(lbl?' ('+lbl+')':''))}}
function hkHealBoss(a){if(!(a>0))return;if(RA.lead){const b=hkB();if(b&&!b.gvDie)b.hp=Math.min(b.mhp,b.hp+a)}else if(room)room.emit('hkph',{a:Math.round(a)}).catch(()=>{})}
function hkTgt(id){id=String(id);if(id===String(myLab))return P;const b=BOTS.find(x=>x.id===id);if(b)return b;return peers.get(id)||null}
function hkMad(id){const t=hkTgt(id);if(!t)return;const b=BOTS.find(x=>x.id===String(id));if(b&&!b.dead){b.mad=10;b.madTk=1;b.madB=0;b.lk.ins=1;b.rl=null;delete b.lk.rl}
 if(String(id)===String(myLab))HK.bites=0;
 for(let k=0;k<4;k++){const a=k*1.571+.5,d=190+k*40;HKS.push({x:t.x+Math.cos(a)*d,y:t.y+Math.sin(a)*d*.7,id:String(id),t:9,ph:k*1.7,f:0})}
 pop(t.x,t.y-160,'Vansinne! Ormyngel är på väg','#ff5a5a')}
function hkCbBot(ids){for(const id of ids){const b=BOTS.find(x=>x.id===String(id));if(b&&!b.dead){b.cb=20;b.cbTk=1;hkBotDmg(b,b.mhp*.1,'Smittat blod');pop(b.x,b.y-100,'Smittat blod','#d06aff')}}}
function hkSipBots(id){hkBeamsStart();try{for(const [k,a] of raAoe)if(a.bi===2&&!a.done)raAoe.delete(k)}catch(e){}for(const b of BOTS){if(b.dead)continue;b.stz=performance.now()+8000;if(b.pb>0){if(RA.lead)hkSiphonResult(true,id);else if(room)room.emit('hksr',{p:1,id}).catch(()=>{});pop(b.x,b.y-110,'Giftblod skadar bossen!','#9aff6a')}
 else{if(RA.lead)hkSiphonResult(false,id);else if(room)room.emit('hksr',{p:0,id}).catch(()=>{});b.drain=8;b.drTk=1;pop(b.x,b.y-110,'Blodsugning!','#ff3a4a')}}}
// blodpölar i stället för ringar
{const _rh=raAoeHit;raAoeHit=function(a,id){if(a.bi===2&&!a.bz){const inR=(x,y,r)=>Math.hypot(x-a.x,(y-a.y)*1.7)<r;fxAdd({k:'boom',x:a.x,y:a.y,r:70,t:.45,m:.45,c:'#ff7a1a'});
  if(P.dead<=0&&inR(P.x,P.y,80))gvHurt((250+Math.random()*100)*(a.dm||1));
  for(const t of BOTS)if(!t.dead&&inR(t.x,t.y,80)&&!(t.rlImm&&performance.now()<t.rlImm))botHurt(t,(250+Math.random()*100)*(a.dm||1)*(t.mhp/Math.max(1,S.mhp)));
  HKPOOL.push({x:a.x,y:a.y,t:10});return true}return _rh(a,id)}}
// Robin 12:16: eld och giftmoln hamnar aldrig ovanpå varandra
function hkAway(o,list,dist){for(let n=0;n<4;n++){let moved=0;for(const c of list){if(c===o)continue;const dx=o.x-c.x,dy=(o.y-c.y)*1.4,d=Math.hypot(dx,dy);if(d<dist){const a=d>1?Math.atan2(dy,dx):Math.random()*6.283;const nx=c.x+Math.cos(a)*dist,ny=c.y+Math.sin(a)*dist/1.4;if(typeof blocked==='function'&&blocked(nx,ny,20)){const a2=a+1.6;o.x=c.x+Math.cos(a2)*dist;o.y=c.y+Math.sin(a2)*dist/1.4}else{o.x=nx;o.y=ny}moved=1}}if(!moved)break}return o}
const hkInPool=(x,y)=>HKPOOL.some(p=>Math.hypot(x-p.x,(y-p.y)*1.7)<72);
const hkInCloud=(x,y)=>HK.clouds.some(c=>Math.hypot(x-c.x,(y-c.y)/.62)<70);
{let netOn=0,poolTk=1,mealTk=1;
 const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{const s=dt||.016,now=performance.now();
  const on=hero&&Z&&Z.z==='raid';if(!on){HKS.length=0;HKPOOL.length=0;HK.meal=0;return r}
  if(!netOn&&typeof room!=='undefined'&&room&&room.on){netOn=1;try{room.on('hkph',m=>{if(m.sameTab||!RA.lead)return;const b=hkB();const a=Math.min(20000,Math.max(0,+((m.data||{}).a)||0));if(b&&!b.gvDie)b.hp=Math.min(b.mhp,b.hp+a)},()=>{})}catch(e){}}
  // Sista måltiden
  const h=typeof hrState==='function'?hrState():null;if(h)for(const e of h.ev)if(e.k==='hkm'&&!HKMSEEN.has(e.i)){HKMSEEN.add(e.i);HK.meal=1;msg('Sista måltiden! Själaslukaren suger liv av alla utan Giftblod');try{snd('warn')}catch(er){}}
  const m2=typeof RAM!=='undefined'?RAM[2]:null;if(HK.meal&&(!m2||m2.dead||m2.hp<=0))HK.meal=0;
  if(HK.meal){mealTk-=s;if(mealTk<=0){mealTk=1;if(P.dead<=0&&!(HK.pb>0))hrTrue(.02,'Sista måltiden',false);for(const b of BOTS)if(!b.dead&&!(b.pb>0))hkBotDmg(b,b.mhp*.02,'Sista måltiden')}}
  // eld: flytta nya nedslag bort från giftmoln
  if(HK.clouds.length)for(const a of raAoe.values())if(a.bi===2&&!a.bz&&!a.done&&!a.hkAdj){a.hkAdj=1;hkAway(a,HK.clouds,175)}
  // blodpölar
  for(const p of HKPOOL)p.t-=s;for(let i=HKPOOL.length-1;i>=0;i--)if(HKPOOL[i].t<=0)HKPOOL.splice(i,1);
  poolTk-=s;if(poolTk<=0){poolTk=1;if(P.dead<=0&&hkInPool(P.x,P.y))hrTrue(.03,'Brinner',false);
   for(const b of BOTS)if(!b.dead&&hkInPool(b.x,b.y))hkBotDmg(b,b.mhp*.03,'Eld')}
  // den vansinniga (du) undviker elden
  if(HK.ins>0&&P.dead<=0){const p=HKPOOL.find(q=>Math.hypot(P.x-q.x,(P.y-q.y)*1.7)<86);if(p){const dx=P.x-p.x,dy=P.y-p.y,d=Math.hypot(dx,dy)||1,nx=P.x+dx/d*220*s,ny=P.y+dy/d*220*s;if(!blocked(nx,ny,12)){P.x=nx;P.y=ny}}}
  // ormyngel
  for(let i=HKS.length-1;i>=0;i--){const o=HKS[i];o.t-=s;o.ph+=s*10;const t=hkTgt(o.id);if(!t||o.t<=0||t.dead>0||t.dead===1){HKS.splice(i,1);continue}
   const d=Math.hypot(t.x-o.x,t.y-o.y);o.f=Math.atan2(t.y-o.y,t.x-o.x);
   if(d>24){const st=Math.min(d,165*s);o.x+=Math.cos(o.f)*st;o.y+=Math.sin(o.f)*st}
   else{const dmg=20+Math.random()*20;HK.clouds.push(hkAway({x:o.x,y:o.y,t:15},HKPOOL,175));fxAdd({k:'puff',x:o.x,y:o.y,c:'#5aa04a',t:.5,m:.5});HKS.splice(i,1);
    if(t===P){P.hp-=dmg;pop(P.x,P.y-80,'Bett -'+Math.round(dmg),'#9aff6a');HK.bites=(HK.bites||0)+1;if(P.hp<=0){P.hp=0;die(false)}else if(HK.bites>=4&&HK.ins>0){HK.ins=.001;HK.madStun=1}}
    else{const b=BOTS.find(x=>x===t);if(b){hkBotDmg(b,dmg,'Ormbett');b.madB=(b.madB||0)+1;if(b.madB>=4&&b.mad>0){b.mad=0;delete b.lk.ins;b.stz=now+3000;pop(b.x,b.y-110,'Bedövad!','#ffd34d')}}}}}
  if(HK.madStun&&!(HK.ins>0)){HK.madStun=0;P.db.stun={t:3,dps:0,tk:.5};pop(P.x,P.y-110,'Bedövad av ormynglen!','#ffd34d')}
  // bottarnas gift/smitta/dränering
  for(const b of BOTS){if(b.dead){b.cb=0;b.pb=0;b.drain=0;if(b.mad){b.mad=0;delete b.lk.ins}continue}
   if(hkInCloud(b.x,b.y)&&!(b.pb>0)){b.pb=60;b.pbTk=3;pop(b.x,b.y-100,'Giftblod','#9aff6a')}
   if(b.pb>0){b.pb-=s;b.pbTk=(b.pbTk||3)-s;if(b.pbTk<=0){b.pbTk=3;hkBotDmg(b,b.mhp*.02,'Giftblod')}}
   if(b.drain>0){const bf=b.drain;b.drain-=s;if(Math.floor(bf)!==Math.floor(b.drain))hkBotDmg(b,b.mhp*.06,'Blodsugning')}
   if(b.cb>0){b.cb-=s;b.cbTk-=s;if(b.cbTk<=0){b.cbTk=1;hkBotDmg(b,b.mhp*.02,'Smittat blod');for(const o of BOTS)if(o!==b&&!o.dead&&!(o.cb>0)&&Math.hypot(o.x-b.x,o.y-b.y)<90&&Math.random()<.25){o.cb=20;o.cbTk=1;pop(o.x,o.y-100,'Smittat blod','#d06aff')}
     if(P.dead<=0&&!(HK.cb>0)&&Math.hypot(P.x-b.x,P.y-b.y)<90&&Math.random()<.25){HK.cb=20;HK.cbTk=1;msg('Smittat blod sprider sig till dig! Gå bort från de andra')}}}}
 }catch(e){}return r}
 // bottarna: vansinne, undvik pölar/smittade/vansinniga, hämta giftblod
 const _bt=botTick;botTick=function(dt){const s=dt||.016,now=performance.now(),pre=new Map(BOTS.map(b=>[b,[b.x,b.y]]));
  const hold=BOTS.filter(b=>!b.dead&&b.mad>0);for(const b of hold){b.cd=Math.max(b.cd||0,.3);b.gcd=Math.max(b.gcd||0,.3)}
  const r=_bt.apply(this,arguments);
  try{if(!Z||Z.z!=='raid'||!hkB()&&!HK.meal&&!HKPOOL.length&&!HK.clouds.length)return r;
   const allies=b=>{const l=[];if(P.dead<=0)l.push({x:P.x,y:P.y,me:1});for(const o of BOTS)if(o!==b&&!o.dead)l.push({x:o.x,y:o.y,b:o});for(const q of peers.values())if(!q.bot&&!q.dead&&q.z===Z.z)l.push({x:q.x,y:q.y,q});return l};
   const go=(b,tx,ty,sp)=>{const pp=pre.get(b);if(pp){b.x=pp[0];b.y=pp[1]}const d=Math.hypot(tx-b.x,ty-b.y);if(d<2)return;const st=Math.min(d,sp*s),nx=b.x+(tx-b.x)/d*st,ny=b.y+(ty-b.y)/d*st;if(typeof blocked!=='function'||!blocked(nx,ny,14)){b.x=nx;b.y=ny}b.f=Math.atan2(ty-b.y,tx-b.x);b.wk=(b.wk||0)+s*8};
   const sipSoon=RA.lead&&RA.hk?RA.hk.sip:30;
   const madOnes=[];if(HK.ins>0&&P.dead<=0)madOnes.push(P);for(const b of BOTS)if(b.mad>0&&!b.dead)madOnes.push(b);for(const q of peers.values())if(!q.bot&&q.lk&&q.lk.ins&&!q.dead&&q.z===Z.z)madOnes.push(q);
   for(const b of BOTS){if(b.dead||b.ice||(b.stz||0)>now)continue;
    if(b.mad>0){b.mad-=s;let t=null,bd=1e9;for(const a of allies(b)){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<bd){bd=d;t=a}}
     const fp=HKPOOL.find(q=>Math.hypot(b.x-q.x,(b.y-q.y)*1.7)<86);if(fp){const dx=b.x-fp.x,dy=b.y-fp.y,d=Math.hypot(dx,dy)||1;go(b,b.x+dx/d*60,b.y+dy/d*60,200)}
     else if(t){let tx=t.x,ty=t.y;const ahead=HKPOOL.find(q=>{const mx=b.x+(t.x-b.x)*.3,my=b.y+(t.y-b.y)*.3;return Math.hypot(mx-q.x,(my-q.y)*1.7)<90});if(ahead){const a=Math.atan2(t.y-b.y,t.x-b.x)+1.2;tx=b.x+Math.cos(a)*80;ty=b.y+Math.sin(a)*80}
      if(bd>50)go(b,tx,ty,150);else{const pp=pre.get(b);if(pp){b.x=pp[0];b.y=pp[1]}b.f=Math.atan2(t.y-b.y,t.x-b.x)}b.madTk-=s;if(bd<70&&b.madTk<=0){b.madTk=1.2;b.swing=.27;
      if(t.me)hrTrue(.05,b.n+' (vansinnig)',false);else if(t.b)hkBotDmg(t.b,t.b.mhp*.05,'Vansinne');else if(t.q&&room)room.emit('hkih',{to:t.q.id}).catch(()=>{})}}
     if(b.mad<=0){b.mad=0;delete b.lk.ins}continue}
    // stå inte i en blodpöl
    const pool=HKPOOL.find(p=>Math.hypot(b.x-p.x,(b.y-p.y)*1.7)<80);if(pool){let dx=b.x-pool.x,dy=b.y-pool.y,d=Math.hypot(dx,dy)||1;go(b,b.x+dx/d*60,b.y+dy/d*60,200);continue}
    // håll avstånd från vansinniga
    let mad=null,md=1e9;for(const m of madOnes){const d=Math.hypot(m.x-b.x,m.y-b.y);if(d<md){md=d;mad=m}}
    if(mad&&md<130&&b.role!=='tank'){const dx=b.x-mad.x,dy=b.y-mad.y,d=md||1;go(b,b.x+dx/d*60,b.y+dy/d*60,190);continue}
    // smittad: gå bort från gruppen
    if(b.cb>0&&b.role!=='tank'){let n=null,nd=1e9;for(const a of allies(b)){const d=Math.hypot(a.x-b.x,a.y-b.y);if(d<nd){nd=d;n=a}}if(n&&nd<140){const dx=b.x-n.x,dy=b.y-n.y,d=nd||1;go(b,b.x+dx/d*60,b.y+dy/d*60,180);continue}}
    // hämta giftblod (tanken bara strax före Blodsugning eller under Sista måltiden)
    const need=!(b.pb>15)&&HK.clouds.length&&(b.role!=='tank'||sipSoon<15||HK.meal);
    if(need){let c=null,cd=1e9;for(const k of HK.clouds){const d=Math.hypot(k.x-b.x,k.y-b.y);if(d<cd){cd=d;c=k}}if(c&&cd>30){go(b,c.x,c.y,200);continue}}}
  }catch(e){}return r};
 // ritning: pölar på marken, ormyngel
 const _vf=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){const r=_vf.apply(this,arguments);try{if(!Z||Z.z!=='raid')return r;for(const p of HKPOOL){const a=Math.min(1,p.t/1.5,(10-p.t)*4);g.save();g.globalAlpha=a;
   const gr=g.createRadialGradient(p.x,p.y,4,p.x,p.y,74);gr.addColorStop(0,'rgba(60,20,5,.9)');gr.addColorStop(.75,'rgba(40,12,4,.7)');gr.addColorStop(1,'rgba(20,6,2,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y,74,43,0,0,7);g.fill();
   g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(p.x,p.y,4,p.x,p.y,70);gl.addColorStop(0,'rgba(255,140,30,'+(.35+.15*Math.sin(tm*7+p.x))+')');gl.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gl;g.beginPath();g.ellipse(p.x,p.y,70,40,0,0,7);g.fill();
   for(let k=0;k<9;k++){const ang=k*.698+p.x*.01,rr=(k%3)*20+8,fx0=p.x+Math.cos(ang)*rr*1.4,fy0=p.y+Math.sin(ang)*rr*.8,ph=(tm*2.2+k*.37)%1,h=22+14*Math.sin(tm*9+k)+(k%2)*10;
    const fg=g.createLinearGradient(fx0,fy0,fx0,fy0-h);fg.addColorStop(0,'rgba(255,90,10,.85)');fg.addColorStop(.5,'rgba(255,180,40,.6)');fg.addColorStop(1,'rgba(255,240,150,0)');g.fillStyle=fg;
    g.beginPath();g.moveTo(fx0-7,fy0);g.quadraticCurveTo(fx0-6,fy0-h*.5,fx0+Math.sin(tm*6+k)*4,fy0-h);g.quadraticCurveTo(fx0+6,fy0-h*.5,fx0+7,fy0);g.closePath();g.fill();
    g.fillStyle='rgba(255,200,90,'+(1-ph)*.8+')';g.fillRect(fx0+Math.sin(k+tm)*6,fy0-h-ph*30,2,2)}
   g.restore()}}catch(e){}return r};
 const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{if(!Z||Z.z!=='raid')return r;for(const o of HKS){g.save();g.translate(o.x,o.y);g.rotate(o.f);g.strokeStyle='#3d7a2e';g.lineCap='round';g.lineWidth=7;g.beginPath();for(let k=0;k<6;k++){const xx=-k*7,yy=Math.sin(o.ph-k*.9)*4;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();g.strokeStyle='#7ed65a';g.lineWidth=3;g.stroke();g.fillStyle='#5aa04a';g.beginPath();g.ellipse(3,0,6,4.5,0,0,7);g.fill();g.fillStyle='#ffe14d';g.fillRect(5,-2.5,1.6,1.6);g.fillRect(5,1,1.6,1.6);g.restore()}}catch(e){}return r};
}

// ===== Blodsugning syns: alla bedövas 8 s och en stråle går från var och en till bossen (Robin 11:15) =====
// röd stråle = har Giftblod (bossen läker inte, tar skada) · grön stråle = bossen läker av personen
const HKBEAM=[];
function hkBeamsStart(){const until=performance.now()+8000;HKBEAM.length=0;
 if(P.dead<=0)HKBEAM.push({me:1,until,pois:HK.pb>0});
 for(const b of BOTS)if(!b.dead)HKBEAM.push({b,until,pois:b.pb>0});
 if(Z)for(const q of peers.values())if(!q.bot&&!q.dead&&q.z===Z.z)HKBEAM.push({q,until,pois:!!(q.lk&&q.lk.hkpb)})}
{const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);if(HK.pb>0)o.hkpb=1;return o};
 const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.hkpb)o.hkpb=1;return o};
 let lastPb=0;const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{const has=HK.pb>0?1:0;if(has!==lastPb){lastPb=has;LKF=lkFull()}}catch(e){}return r};
 const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{if(!HKBEAM.length||!Z||Z.z!=='raid')return r;const now=performance.now(),m=RAM[2];
  for(let i=HKBEAM.length-1;i>=0;i--)if(now>HKBEAM[i].until||!m||m.dead)HKBEAM.splice(i,1);if(!m)return r;
  const bx=m.x,by=m.y-70;
  for(const e of HKBEAM){const t=e.me?P:e.b||e.q;if(!t||(e.b&&e.b.dead))continue;const x=t.x,y=t.y-40,left=(e.until-now)/8000,fade=Math.min(1,left*6,(1-left)*8);
   const c=e.pois?[255,50,70]:[90,255,110];const col=a=>'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')';
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=fade;g.lineCap='round';
   const mx=(x+bx)/2,my=(y+by)/2-40+Math.sin(tm*3+x)*12;
   g.strokeStyle=col(.25);g.lineWidth=14+4*Math.sin(tm*8);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,bx,by);g.stroke();
   g.strokeStyle=col(.85);g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,bx,by);g.stroke();
   g.fillStyle=col(.95);for(let k=0;k<6;k++){const u=(tm*.9+k/6)%1,px=(1-u)*(1-u)*x+2*(1-u)*u*mx+u*u*bx,py=(1-u)*(1-u)*y+2*(1-u)*u*my+u*u*by;g.beginPath();g.arc(px,py,3.5,0,7);g.fill()}
   g.strokeStyle=col(.7);g.lineWidth=2;g.beginPath();g.ellipse(x,t.y+4,26+3*Math.sin(tm*6),10,0,0,7);g.stroke();
   g.restore()}}catch(e){}return r}}
// ===== Raider: ingen återupplivning förrän gruppen är ur strid (Robin 11:39) =====
function raidFight(){try{if(!Z||!RAIDZ.includes(Z.z))return false;
  // lever någon i gruppen? annars är striden förlorad och alla får återuppstå
  let alive=P.dead<=0;if(!alive)for(const b of BOTS)if(!b.dead){alive=true;break}
  if(!alive)for(const q of peers.values())if(!q.bot&&!q.dead&&q.z===Z.z){alive=true;break}
  if(!alive)return false;
  if(Z.z==='raid'){if(RA.lead&&RA.init){for(const b of RA.bs)if(b.hp>0)return true}else if(raRemote&&raRemote.bs){for(const b of raRemote.bs)if(b.h>0)return true}}
  if(Z.z==='drake'){if(DR.lead&&DR.init){if(DR.hp>0&&DR.hp<DR.mhp)return true}else if(drRemote&&drRemote.h>0&&drRemote.h<drRemote.m)return true}
  for(const m of mobs)if(!m.dead&&m.hp>0&&(m.boss||m.wb||m.raidb)&&m.hp<m.mhp)return true;
  return false}catch(e){return false}}
{const _d=die;die=function(){const r=_d.apply(this,arguments);try{if(Z&&RAIDZ.includes(Z.z)){P.dead=5;msg('Du har fallit · du återuppstår när gruppen är ur strid')}}catch(e){}return r}
 const _u=update;update=function(dt){try{if(P.dead>0&&Z&&RAIDZ.includes(Z.z)&&raidFight())P.dead=Math.max(P.dead,1.5)}catch(e){}return _u.apply(this,arguments)}}
// ===== Gryningsväktarens huva (Robin 12:18): brun tyghuva med guldkant, mörkt ansikte, lysande ögon och en silvrig gryningssol =====
const DWDEF={kind:'helm',wings:1,crest:'sun',nose:1,hood:['#8a7258','#5e4a36','#33281d'],helm:['#d4dae2','#8e98a6','#4a525e'],visor:'slit',eye:'#bfe4ff',lining:'#8a1420',red:'#a8142a',diamond:1,bands:1,sun:1,big:1};
{const DAWN_A=TIER.paladin.a;const _ch=cbHat2;cbHat2=function(h,col,hrc,tm,lk,face,fz,sT,sP,psi,W){
  if(!(lk&&(lk.dh||lk.set==='l'&&col===DAWN_A)))return _ch.apply(this,arguments);
  const V=window.DAWNV||DWDEF;
  if(V.kind==='helm'){try{dawnHelm(V,tm,face,fz,W,psi);return}catch(e){}}
  try{const fx=face.x,vis=face.z>-.25,lean=fx*.25;g.save();
   // huvans skal
   g.beginPath();g.moveTo(-15,12);g.quadraticCurveTo(-17,-6,-10,-17);g.quadraticCurveTo(-3+lean,-27,lean*1.6,-31);g.quadraticCurveTo(3+lean,-27,10,-17);g.quadraticCurveTo(17,-6,15,12);g.quadraticCurveTo(0,16,-15,12);g.closePath();
   if(W)g.fillStyle=W;else{const gr=g.createLinearGradient(-15,-30,15,12);gr.addColorStop(0,V.hood[0]);gr.addColorStop(.55,V.hood[1]);gr.addColorStop(1,V.hood[2]);g.fillStyle=gr}
   g.fill();g.strokeStyle=OL;g.lineWidth=1.8;g.stroke();
   // veck i tyget
   if(!W){g.strokeStyle='rgba(30,22,14,.45)';g.lineWidth=1;g.beginPath();g.moveTo(-9,-14);g.quadraticCurveTo(-12,0,-11,10);g.moveTo(9,-14);g.quadraticCurveTo(12,0,11,10);g.stroke();
    g.strokeStyle='rgba(255,235,200,.25)';g.beginPath();g.moveTo(-6+lean,-24);g.quadraticCurveTo(-11,-12,-12,2);g.stroke()}
   if(vis){const w=Math.max(.35,Math.abs(fz))*V.big,cx=fx*.85;
    // ansiktsöppningen: mörk, spetsig upptill, guldkant
    g.beginPath();g.moveTo(cx,-16);g.quadraticCurveTo(cx+10*w,-10,cx+8.5*w,2);g.quadraticCurveTo(cx+6*w,10,cx,12);g.quadraticCurveTo(cx-6*w,10,cx-8.5*w,2);g.quadraticCurveTo(cx-10*w,-10,cx,-16);g.closePath();
    const open=new Path2D();open.moveTo(cx,-16);open.quadraticCurveTo(cx+10*w,-10,cx+8.5*w,2);open.quadraticCurveTo(cx+6*w,10,cx,12);open.quadraticCurveTo(cx-6*w,10,cx-8.5*w,2);open.quadraticCurveTo(cx-10*w,-10,cx,-16);open.closePath();
    // röd foderkant innanför guldet
    g.fillStyle=W||V.lining;g.fill(open);
    if(!W){g.save();g.clip(open);g.translate(cx,0);g.scale(.84,.86);g.translate(-cx,0);
     // djup: mörk insida som går bakåt
     if(V.depth){g.fillStyle='#000';g.fill(open);const dz=V.depth>1?.66:.8;g.translate(cx,V.depth>1?2.5:1.5);g.scale(dz,dz);g.translate(-cx,0)}
     // hjälmen innanför: stålansikte med visir
     const hg=g.createLinearGradient(cx-8*w,-14,cx+8*w,10);hg.addColorStop(0,V.helm[0]);hg.addColorStop(.5,V.helm[1]);hg.addColorStop(1,V.helm[2]);g.fillStyle=hg;g.fill(open);g.strokeStyle='#2a2e36';g.lineWidth=1;g.stroke(open);
     g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(cx-5*w,-12);g.quadraticCurveTo(cx-7*w,-4,cx-6*w,3);g.stroke();
     g.fillStyle='#0b0a0d';g.beginPath();g.roundRect(cx-7*w,-6,14*w,4,1.6);g.fill();// visirspringa
     if(V.visor==='T'){g.fillRect(cx-1.3*w,-3,2.6*w,10)}else{g.strokeStyle='#3a404a';g.lineWidth=.8;g.beginPath();g.moveTo(cx,-2);g.lineTo(cx,9);g.stroke()}
     g.fillStyle='#2a2e36';for(const s of [-1,1])for(let k=0;k<3;k++)g.fillRect(cx+s*(2.2+k*1.5)*w-.4,6,.8,2);// andhål
     g.restore();
     // huvans skugga faller över hjälmen uppifrån och från kanterna
     if(V.depth>1){// tjock tygkant som sticker fram: insidan av kanten i skugga, ljus fals
      g.save();g.clip(open);g.lineWidth=5.5;const rg=g.createLinearGradient(0,-16,0,12);rg.addColorStop(0,shadeC(V.hood[2],-.5));rg.addColorStop(1,V.hood[2]);g.strokeStyle=rg;g.stroke(open);
      g.lineWidth=1;g.strokeStyle='rgba(255,240,210,.28)';g.translate(cx,0);g.scale(.8,.86);g.translate(-cx,0);g.stroke(open);g.restore()}
     if(V.depth){g.save();g.clip(open);const sg=g.createLinearGradient(0,-16,0,8);sg.addColorStop(0,'rgba(0,0,0,.92)');sg.addColorStop(.45,'rgba(0,0,0,.35)');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.fill(open);
      g.lineWidth=3.2;g.strokeStyle='rgba(0,0,0,.75)';g.stroke(open);g.restore()}}
    g.strokeStyle=W||'#e0b440';g.lineWidth=2.2;g.stroke(open);g.strokeStyle=W||'#fff0a8';g.lineWidth=.7;g.stroke(open);
    if(!W){// lysande ögon i visiret
     const pl=.75+.25*Math.sin(tm*2.4);g.save();g.shadowColor=V.eye;g.shadowBlur=8;g.globalAlpha*=pl;g.fillStyle=V.eye;
     const dk=V.depth>1?.66:V.depth?.8:1,ey=V.depth>1?-.2:V.depth?-1.7:-3.6;g.shadowBlur=V.depth?14:8;const es=V.depth>1?1.35:1;for(const s of [-1,1]){g.beginPath();g.ellipse(cx+s*3.2*w*dk,ey,(1.6*w+.3)*dk*es,.9*dk*es,s*.15,0,7);g.fill();g.fill()}g.restore();
     // röd diamant i pannan
     if(V.diamond){g.fillStyle='#c41a2a';g.strokeStyle='#e0b440';g.lineWidth=.8;g.beginPath();g.moveTo(cx,-23);g.lineTo(cx+2.2*w,-20);g.lineTo(cx,-17.2);g.lineTo(cx-2.2*w,-20);g.closePath();g.fill();g.stroke();
     g.fillStyle='rgba(255,200,200,.7)';g.fillRect(cx-.6*w,-21.6,1,1)}
     // silvrig gryningssol
     if(V.sun){const sy=3.2;g.save();g.translate(cx,sy);g.scale(.7,.7);g.strokeStyle='#e6ebf2';g.lineWidth=.9;for(let i=0;i<7;i++){const a=Math.PI+i/6*Math.PI;g.beginPath();g.moveTo(Math.cos(a)*2.6*w,Math.sin(a)*2.6);g.lineTo(Math.cos(a)*4.6*w,Math.sin(a)*4.4);g.stroke()}
     g.beginPath();g.ellipse(0,0,2.4*w,2.2,0,Math.PI,0);g.closePath();const sg=g.createLinearGradient(0,-2,0,1);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#9aa4b4');g.fillStyle=sg;g.fill();g.strokeStyle='#5a6270';g.lineWidth=.6;g.stroke();g.fillStyle='#c8d0dc';g.fillRect(-4.2*w,0,8.4*w,.9);g.restore()}}}
   else if(!W){// bakifrån: guldsöm
    g.strokeStyle='#e0b440';g.lineWidth=1.4;g.beginPath();g.moveTo(lean*1.6,-30);g.quadraticCurveTo(0,-8,0,13);g.stroke()}
   // röda broderade band på sidorna och nertill
   if(!W&&V.bands){g.strokeStyle=V.red;g.lineWidth=2;g.beginPath();g.moveTo(-14.2,9.5);g.quadraticCurveTo(0,13.5,14.2,9.5);g.stroke();
    g.lineWidth=1.3;for(const sd of [-1,1]){if(vis&&sd*fx>.4)continue;g.beginPath();g.moveTo(sd*12.5,-9);g.quadraticCurveTo(sd*15,0,sd*13.6,8);g.stroke();
     g.fillStyle='#e0b440';for(let k=0;k<3;k++){g.beginPath();g.arc(sd*(13.2+k*.5),-5+k*5,.8,0,7);g.fill()}}}
   // guldkant nertill
   g.strokeStyle=W||'#e0b440';g.lineWidth=2;g.beginPath();g.moveTo(-15,12);g.quadraticCurveTo(0,16,15,12);g.stroke();
   g.restore()}catch(e){return _ch.apply(this,arguments)}}}

// Gryningsväktarens guldhjälm (förslag, Robin 12:30): öppet ansikte, kindskydd, vingar och solkam
function dawnHelm(V,tm,face,fz,W,psi){const fx=face.x,vis=face.z>-.25,G=W||null;g.save();
 const gold=(x0,y0,x1,y1)=>{if(G)return G;const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.35,'#f2cf5a');gr.addColorStop(.7,'#c8952a');gr.addColorStop(1,'#7a5414');return gr};
 // vingar följer huvudets vridning: fästet sitter på huvudets sida, längden förkortas när vingen pekar mot/från oss
 const wing=sd=>{const r=cbRot(sd*Math.PI/2,psi||0,1),ax=r.x*11.5,sx=Math.sign(r.x)||sd,fs=Math.max(.28,Math.abs(r.x)),ws=V.wings;g.save();g.translate(ax,-8);g.scale(sx*fs,1);
   for(let k=2;k>=0;k--){const L=(13+k*3.5)*ws,a=-.55-k*.32;g.save();g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L*.45,-4.2,L,-1);g.quadraticCurveTo(L*.55,2.6,0,2.4);g.closePath();g.fillStyle=gold(0,-4,L,3);g.fill();g.strokeStyle=OL;g.lineWidth=1.1/Math.max(.5,fs);g.stroke();
    if(!G){g.strokeStyle='rgba(120,80,20,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(2,.6);g.lineTo(L*.85,-.6);g.stroke()}g.restore()}g.restore();return r.z};
 const wz=sd=>cbRot(sd*Math.PI/2,psi||0,1).z;
 if(V.wings)for(const sd of [-1,1])if(wz(sd)<0)wing(sd);
 // plym
 if(V.plume&&!G){g.save();g.strokeStyle=V.plume;g.lineCap='round';for(let k=0;k<5;k++){g.lineWidth=2.4;g.beginPath();g.moveTo(0,-19);g.quadraticCurveTo(-6+k*.6,-24-k,-12-k*1.2,-12+k*2.4+Math.sin(tm*3+k)*.8);g.stroke()}g.restore()}
 // kupol
 g.beginPath();g.moveTo(-13.4,-1);g.quadraticCurveTo(-14,-17,0,-20.5);g.quadraticCurveTo(14,-17,13.4,-1);g.closePath();g.fillStyle=gold(-12,-20,12,0);g.fill();g.strokeStyle=OL;g.lineWidth=1.6;g.stroke();
 if(!G){g.strokeStyle='rgba(255,255,230,.7)';g.lineWidth=1.2;g.beginPath();const hx=Math.max(-3,Math.min(3,fx*.25));g.moveTo(-8+hx,-15);g.quadraticCurveTo(-11+hx,-9,-11+hx,-3);g.stroke()}
 // solkam
 if(V.crest==='sun'){g.save();g.translate(0,-18.5);g.scale(Math.max(.35,Math.abs(face.z)),1);for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.42,L=i===2?11:8;g.beginPath();g.moveTo(Math.cos(a-.24)*3,Math.sin(a-.24)*3);g.lineTo(Math.cos(a)*L,Math.sin(a)*L);g.lineTo(Math.cos(a+.24)*3,Math.sin(a+.24)*3);g.closePath();g.fillStyle=G||(i===2?'#fff2b0':'#f2cf5a');g.fill();g.strokeStyle=OL;g.lineWidth=.7;g.stroke()}g.restore()}
 else if(V.crest==='ridge'){g.beginPath();g.moveTo(-1.6,-20);g.quadraticCurveTo(0,-27,1.6,-20);g.closePath();g.fillStyle=gold(0,-27,0,-19);g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke()}
 if(V.wings)for(const sd of [-1,1])if(wz(sd)>=0)wing(sd);
 if(vis){const w=Math.max(.35,Math.abs(fz)),cx=fx*.85;
  // pannband med ädelsten
  g.beginPath();g.moveTo(cx-11*w,-7);g.quadraticCurveTo(cx,-9.5,cx+11*w,-7);g.lineTo(cx+11*w,-4);g.quadraticCurveTo(cx,-6.2,cx-11*w,-4);g.closePath();g.fillStyle=G||'#a8761e';g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke();
  if(!G){g.fillStyle=V.gem||'#c41a2a';g.beginPath();g.moveTo(cx,-9.5);g.lineTo(cx+2*w,-6.6);g.lineTo(cx,-3.8);g.lineTo(cx-2*w,-6.6);g.closePath();g.fill();g.strokeStyle='#fff0a8';g.lineWidth=.7;g.stroke()}
  // näsbåge
  if(V.nose){g.beginPath();g.moveTo(cx-1.3*w,-4.8);g.lineTo(cx+1.3*w,-4.8);g.lineTo(cx+.8*w,3);g.lineTo(cx,4.4);g.lineTo(cx-.8*w,3);g.closePath();g.fillStyle=gold(cx,-5,cx,4);g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke()}
  // kindskydd
  for(const sd of [-1,1]){const rr=cbRot(sd*1.25,psi||0,1);if(rr.z<-.05)continue;const ex=cx+sd*11.6*w;g.beginPath();g.moveTo(ex,-5);g.lineTo(cx+sd*(13.6)*Math.max(.6,w),-3);g.lineTo(cx+sd*13*Math.max(.6,w),7);g.quadraticCurveTo(cx+sd*10*w,11,cx+sd*6*w,9.5);g.quadraticCurveTo(cx+sd*8.2*w,4,ex,-5);g.closePath();g.fillStyle=gold(ex,-5,ex,10);g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}}
 else{// bakifrån: nackskydd
  g.beginPath();g.moveTo(-13.4,-2);g.quadraticCurveTo(0,2,13.4,-2);g.lineTo(12,9);g.quadraticCurveTo(0,12,-12,9);g.closePath();g.fillStyle=gold(0,-2,0,11);g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke()}
 g.restore()}

// Gryningsväktarens hjälm syns så fort paladinen bär hjälmen ur det legendariska setet, även utan 4 delar (Robin 12:54)
{const _lk=look;look=function(){const o=_lk.apply(this,arguments);try{const it=hero&&hero.eq&&hero.eq.hjalm;if(o&&hero.cls==='paladin'&&it&&it.set==='l'&&!(hero.tm&&hero.tm.hjalm))o.dh=1}catch(e){}return o}}
{const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.dh)o.dh=1;return o}}

// ===== Missad heal blir en gyllene ljuspöl i 3 s (Robin 13:07) =====
// första som går in (spelare, bott eller healern själv – Robin 13:13; aldrig fiender) som går in i pölen får hela healen; healern får 5 % mana tillbaka vid träff
const HPOOL=[];let hpoolN=0,hpoolOn=0;
function hpoolMana(){if(!S||!hero)return;const v=S.mmp*.05;P.mp=Math.min(S.mmp,P.mp+v);pop(P.x,P.y-96,'+'+Math.round(v)+' mana','#7ab8ff')}
function hpoolDrop(x,y,f){const id=String(myLab).slice(-5)+'-'+(++hpoolN);HPOOL.push({id,x,y,f,t0:performance.now(),mine:1,z:Z&&Z.z});pop(x,y-40,'Ljuspöl','#ffe38a');
 if(typeof room!=='undefined'&&room)room.emit('hpool',{i:id,x:Math.round(x),y:Math.round(y),f:Math.round(f*1000)/1000}).catch(()=>{})}
function hpoolTake(p,who){const i=HPOOL.indexOf(p);if(i<0)return;HPOOL.splice(i,1);fxAdd({k:'pillar',x:p.x,y:p.y,t:.6,m:.6});
 // Robin 13:26: en ljuspöl räknas som en miss – ingen mana tillbaka när den tas
 if(typeof room!=='undefined'&&room)room.emit('hpoolt',{i:p.id}).catch(()=>{})}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{const now=performance.now();
  if(!hpoolOn&&typeof room!=='undefined'&&room&&room.on){hpoolOn=1;try{
   room.on('hpool',m=>{const d=m.data||{};if(m.sameTab||!Z)return;const q=peers.get(m.peer);/* steg 2: känd avsändare i samma zon, finit pöl nära kastaren (siktad heal), annars kan vem som helst lägga en 80 %-pöl på offret från ingenstans */if(!q||q.bot||q.dummy||q.dead||q.z!==Z.z||enemyPeer(q)||!Number.isFinite(d.x)||!Number.isFinite(d.y)||Math.hypot(d.x-q.x,d.y-q.y)>750)return;if(HPOOL.length>20||HPOOL.some(o=>o.by===m.peer&&performance.now()-o.t0<1500))return;HPOOL.push({id:String(d.i).slice(0,24),x:d.x,y:d.y,f:Math.max(0,Math.min(.8,+d.f||0)),t0:performance.now(),mine:0,z:Z.z,by:m.peer})},()=>{});
   room.on('hpoolt',m=>{const d=m.data||{};const p=HPOOL.find(o=>o.id===String(d.i));if(!p)return;const i=HPOOL.indexOf(p);if(i>=0)HPOOL.splice(i,1)},()=>{})}catch(e){}}
  for(let i=HPOOL.length-1;i>=0;i--){const p=HPOOL[i];if(now-p.t0>6000||!Z||p.z!==Z.z){HPOOL.splice(i,1);continue}
   const inP=(x,y)=>Math.hypot(x-p.x,(y-p.y)*1.5)<36;
   if(P.dead<=0&&inP(P.x,P.y)&&now-p.t0>120){heal(p.f);pop(P.x,P.y-90,'Ljuspöl','#ffe38a');hpoolTake(p,'me');continue}
   let took=0;for(const b of BOTS){if(b.dead||!inP(b.x,b.y))continue;botHeal(b,p.f);hpoolTake(p,b);took=1;break}}
 }catch(e){}return r}}
// bottar som behöver liv går till en ljuspöl
{const _bt=botTick;botTick=function(dt){const pre=HPOOL.length?new Map(BOTS.map(b=>[b,[b.x,b.y]])):null;const r=_bt.apply(this,arguments);try{if(!pre)return r;const s=dt||.016,now=performance.now();
  const used=new Set();for(const b of BOTS){if(b.dead||b.ice||(b.stz||0)>now||b.mad>0||b.hp>b.mhp*.85)continue;let best=null,bd=380;for(const p of HPOOL){if(used.has(p))continue;const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=p}}
   if(!best)continue;used.add(best);const pp=pre.get(b);if(pp){b.x=pp[0];b.y=pp[1]}const d=Math.hypot(best.x-b.x,best.y-b.y)||1,st=Math.min(d,240*s),nx=b.x+(best.x-b.x)/d*st,ny=b.y+(best.y-b.y)/d*st;if(typeof blocked!=='function'||!blocked(nx,ny,14)){b.x=nx;b.y=ny}b.f=Math.atan2(best.y-b.y,best.x-b.x);b.wk=(b.wk||0)+s*8}
 }catch(e){}return r}}
// ritning: gyllene ljuspöl med sken uppåt, plustecken och krympande tidsring
{const _vf=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){const r=_vf.apply(this,arguments);try{if(!HPOOL.length)return r;const now=performance.now();for(const p of HPOOL){const k=1-(now-p.t0)/6000,a=Math.min(1,(now-p.t0)/150,k*6);g.save();g.globalAlpha=a;
  const gr=g.createRadialGradient(p.x,p.y,2,p.x,p.y,38);gr.addColorStop(0,'rgba(255,245,190,.95)');gr.addColorStop(.6,'rgba(255,205,80,.55)');gr.addColorStop(1,'rgba(255,180,40,0)');g.fillStyle=gr;g.beginPath();g.ellipse(p.x,p.y,38,24,0,0,7);g.fill();
  g.strokeStyle='rgba(255,236,150,.9)';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y,34,21,0,-Math.PI/2,-Math.PI/2+Math.PI*2*k);g.stroke();g.restore()}}catch(e){}return r}}
{const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{if(!HPOOL.length)return r;const now=performance.now();for(const p of HPOOL){const k=1-(now-p.t0)/6000,a=Math.min(1,(now-p.t0)/150,k*6);g.save();g.globalAlpha=a;g.globalCompositeOperation='lighter';
  const lg=g.createLinearGradient(p.x,p.y,p.x,p.y-70);lg.addColorStop(0,'rgba(255,220,120,.55)');lg.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=lg;g.beginPath();g.moveTo(p.x-22,p.y);g.lineTo(p.x-12,p.y-70);g.lineTo(p.x+12,p.y-70);g.lineTo(p.x+22,p.y);g.closePath();g.fill();
  g.globalCompositeOperation='source-over';for(let j=0;j<3;j++){const ph=((now-p.t0)/1000*.9+j/3)%1,px=p.x+Math.sin(j*2.1+tm)*12,py=p.y-6-ph*46,s=5;g.globalAlpha=a*(1-ph);g.fillStyle='#fff2a8';g.strokeStyle='#a87a10';g.lineWidth=1;
   g.fillRect(px-s,py-1.4,s*2,2.8);g.fillRect(px-1.4,py-s,2.8,s*2);g.strokeRect(px-s,py-1.4,s*2,2.8);g.strokeRect(px-1.4,py-s,2.8,s*2);g.fillRect(px-s+.5,py-1,s*2-1,2);g.fillRect(px-1,py-s+.5,2,s*2-1)}
  g.restore()}}catch(e){}return r}}
// ===== Egna muspekare på dator (Robin 13:11–13:13) =====
// hacka över malmåder, ört över blommor, svärd över monster, hand med guldmynt hos handlare, pratbubbla med ! hos questgivare,
// pratbubbla hos NPC, hand över kistor, virvel vid portaler, nyckel vid banken, bok hos lärare, grönt plus över kamrat med heal redo,
// rött svärd över fiendespelare, grå pekare när det är utom räckhåll, och en egen guldpil som vanlig pekare
const CUR=(()=>{const S=32,mk=(draw,hx,hy)=>{const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.lineJoin='round';x.lineCap='round';draw(x);
  const d=document.createElement('canvas');d.width=d.height=S;const y=d.getContext('2d');y.filter='grayscale(1)';y.globalAlpha=.5;y.drawImage(c,0,0);
  return{n:'url('+c.toDataURL()+') '+hx+' '+hy+',auto',g:'url('+d.toDataURL()+') '+hx+' '+hy+',auto'}};
 const OLc='#1a120c',st=(x,w)=>{x.strokeStyle=OLc;x.lineWidth=w||2;x.stroke()};
 const P2=(x,pts)=>{x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.closePath()};
 const sword=(x,blade,edge)=>{x.save();x.translate(4,4);x.rotate(Math.PI/4);P2(x,[[0,-2.6],[19,-2.6],[23,0],[19,2.6],[0,2.6]]);x.fillStyle=blade;x.fill();st(x,2);if(edge){x.strokeStyle=edge;x.lineWidth=1;x.beginPath();x.moveTo(2,0);x.lineTo(19,0);x.stroke()}
  x.fillStyle='#d9a441';x.fillRect(19,-6,3,12);x.strokeStyle=OLc;x.lineWidth=1.5;x.strokeRect(19,-6,3,12);x.fillStyle='#6a3a1c';x.fillRect(22,-1.8,6,3.6);x.strokeRect(22,-1.8,6,3.6);x.fillStyle='#d9a441';x.beginPath();x.arc(29.5,0,2.2,0,7);x.fill();st(x,1.4);x.restore()};
 const bubble=(x,fill,txt,tc)=>{x.beginPath();x.moveTo(6,4);x.lineTo(28,4);x.quadraticCurveTo(31,4,31,7);x.lineTo(31,19);x.quadraticCurveTo(31,22,28,22);x.lineTo(14,22);x.lineTo(8,29);x.lineTo(9,22);x.lineTo(6,22);x.quadraticCurveTo(3,22,3,19);x.lineTo(3,7);x.quadraticCurveTo(3,4,6,4);x.closePath();x.fillStyle=fill;x.fill();st(x,2);
  x.fillStyle=tc;x.font='900 15px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,17,13.5)};
 const hand=(x,c)=>{x.fillStyle=c||'#f0c8a0';x.beginPath();x.moveTo(9,30);x.lineTo(7,19);x.quadraticCurveTo(5,15,8,15);x.lineTo(10,19);x.lineTo(10,7);x.quadraticCurveTo(10,4,12.5,4);x.quadraticCurveTo(15,4,15,7);x.lineTo(15,14);x.lineTo(15,5);x.quadraticCurveTo(15,2,17.5,2);x.quadraticCurveTo(20,2,20,5);x.lineTo(20,14);x.lineTo(20,7);x.quadraticCurveTo(20,4.5,22.3,4.5);x.quadraticCurveTo(24.6,4.5,24.6,7);x.lineTo(24.6,16);x.lineTo(24.6,11);x.quadraticCurveTo(24.6,9,26.6,9);x.quadraticCurveTo(28.6,9,28.6,11);x.lineTo(28.6,22);x.quadraticCurveTo(28,30,20,30);x.closePath();x.fill();st(x,1.8)};
 return{
  arrow:mk(x=>{P2(x,[[2,2],[2,24],[8,18.5],[12.5,28],[16.5,26],[12,17],[20,17]]);const gr=x.createLinearGradient(2,2,18,26);gr.addColorStop(0,'#fff2b0');gr.addColorStop(1,'#c8902a');x.fillStyle=gr;x.fill();st(x,2.2)},2,2),
  sword:mk(x=>sword(x,'#d8e2ee','#ffffff'),3,3),
  pvp:mk(x=>{x.save();x.shadowColor='#ff2a2a';x.shadowBlur=4;sword(x,'#ff8a8a','#ffd0d0');x.restore()},3,3),
  pick:mk(x=>{x.save();x.translate(16,16);x.rotate(-Math.PI/4);x.fillStyle='#7a4a24';x.fillRect(-2,-2,4,17);x.strokeStyle=OLc;x.lineWidth=1.6;x.strokeRect(-2,-2,4,17);
   x.beginPath();x.moveTo(-13,-3);x.quadraticCurveTo(0,-11,13,-3);x.lineTo(12,-1);x.quadraticCurveTo(0,-6,-12,-1);x.closePath();x.fillStyle='#b8c2ce';x.fill();st(x,1.8);x.restore()},6,6),
  herb:mk(x=>{x.strokeStyle='#2f6a24';x.lineWidth=2.4;x.beginPath();x.moveTo(8,29);x.quadraticCurveTo(12,18,22,6);x.stroke();
   for(const [lx,ly,a] of [[12,20,-.9],[16,14,.9],[19,9,-.7]]){x.save();x.translate(lx,ly);x.rotate(a);x.beginPath();x.ellipse(5,0,6,2.8,0,0,7);x.fillStyle='#6ad04a';x.fill();st(x,1.4);x.restore()}
   x.fillStyle='#ff7ab0';x.beginPath();x.arc(23,5,3.4,0,7);x.fill();st(x,1.3);x.fillStyle='#ffe14d';x.beginPath();x.arc(23,5,1.2,0,7);x.fill()},8,28),
  coin:mk(x=>{hand(x);for(const [cx,cy] of [[8,9],[12,6],[10,3]]){x.beginPath();x.ellipse(cx,cy,5,2.6,0,0,7);x.fillStyle='#ffd34d';x.fill();st(x,1.3)}},10,4),
  grab:mk(x=>hand(x),14,4),
  quest:mk(x=>bubble(x,'#ffe14d','!','#5a3a00'),4,4),
  turnin:mk(x=>bubble(x,'#ffe14d','?','#5a3a00'),4,4),
  talk:mk(x=>bubble(x,'#f3ead8','···','#3a2a1a'),4,4),
  portal:mk(x=>{for(let i=0;i<3;i++){x.beginPath();x.arc(16,16,13-i*4,i,i+4.6);x.strokeStyle=['#7a4aff','#a87aff','#e0c8ff'][i];x.lineWidth=3.2;x.stroke()}x.beginPath();x.arc(16,16,13,0,7);x.strokeStyle='rgba(26,18,12,.6)';x.lineWidth=1;x.stroke()},16,16),
  key:mk(x=>{x.beginPath();x.arc(9,9,6,0,7);x.fillStyle='#ffd34d';x.fill();st(x,2);x.beginPath();x.arc(9,9,2.2,0,7);x.fillStyle='#5a3a00';x.fill();
   P2(x,[[13,13],[28,28],[25,31],[23,29],[25,27],[22.5,24.5],[20.5,26.5],[18.5,24.5],[20.5,22.5],[10.5,16]]);x.fillStyle='#ffd34d';x.fill();st(x,1.8)},4,4),
  book:mk(x=>{P2(x,[[3,9],[16,12],[29,9],[29,27],[16,30],[3,27]]);x.fillStyle='#f3ead8';x.fill();st(x,2);x.beginPath();x.moveTo(16,12);x.lineTo(16,30);st(x,1.5);x.strokeStyle='#8a7a60';x.lineWidth=1;for(let i=0;i<3;i++){x.beginPath();x.moveTo(6,15+i*4);x.lineTo(13,16+i*4);x.moveTo(19,16+i*4);x.lineTo(26,15+i*4);x.stroke()}},4,4),
  plus:mk(x=>{P2(x,[[12,3],[20,3],[20,12],[29,12],[29,20],[20,20],[20,29],[12,29],[12,20],[3,20],[3,12],[12,12]]);x.fillStyle='#5aff7a';x.fill();st(x,2.2)},16,16)}})();
const CURST={vendor:'coin',ah:'coin',qm:'coin',homeshop:'coin',hbut:'coin',kock:'coin',juvel:'coin',bank:'key',qg:'quest',board:'quest',story:'talk',tomte:'talk',
 fortr:'book',runor:'book',smith:'book',alch:'book',pvpv:'talk',barber:'talk',dmaster:'talk',raidd:'talk',gmbot:'talk',wp:'portal',gmp:'portal',ghp:'portal',homep:'portal'};
{let lastT=0,lastC='';const setC=c=>{if(c!==lastC){lastC=c;cv.style.cursor=c}};
 const healReady=()=>{try{const L=abList();for(let i=0;i<L.length;i++){const a=L[i];if(a&&(a.allyAim||a.t==='allyheal')&&!(P.acd[i]>0)&&hero.lvl>=(a.lvl||1))return true}}catch(e){}return false};
 const pick=w=>{const d=(o,r)=>Math.hypot(o.x-w.x,o.y-w.y)<r,far=(o,r)=>Math.hypot(o.x-P.x,o.y-P.y)>r;
  for(const m of sphMobsOnly(w.x,w.y,10+1.8*sphMaxR())){if(m.dead||m.hp<=0||m.friendly||m.pet)continue;if(Math.hypot(m.x-w.x,(m.y-(m.r||14)*1.2)-w.y)<(m.r||14)*1.6+10){let rg=260;try{rg=Math.max(70,(cs().rng||60)+60)}catch(e){}return CUR.sword[far(m,rg)?'g':'n']}}
  for(const q of sphPeers(w.x,w.y+28,26)){if(q.z!==Z.z||q.dead||!Number.isFinite(q.x))continue;if(Math.hypot(q.x-w.x,(q.y-28)-w.y)<26){if(enemyPeer(q))return CUR.pvp[far(q,300)?'g':'n'];if(healReady())return CUR.plus[far(q,450)?'g':'n'];break}}
  for(const n of Z.nodes||[])if(d(n,30))return CUR[n.ore?'pick':'herb'][(performance.now()<n.cd||far(n,140))?'g':'n'];
  for(const c of Z.chests||[])if(d(c,30)&&!(hero.ch||[]).includes(c.id))return CUR.grab[far(c,160)?'g':'n'];
  for(const s of Z.st||[])if(d(s,40)){let k=CURST[s.k]||'talk';
   if(s.k==='qg'&&typeof Q!=='undefined'){let ready=0,avail=0;for(const q of Q){if(q.z!==s.zq)continue;const a=hero.qa[q.id];if(a!=null){if(a>=q.c)ready=1}else if(!hero.qd.includes(q.id)&&(typeof qUnlocked!=='function'||qUnlocked(q)))avail=1}k=ready?'turnin':avail?'quest':'talk'}
   return CUR[k][far(s,200)?'g':'n']}
  for(const n of Z.npcs||[])if(d(n,30))return CUR.talk[far(n,180)?'g':'n'];
  for(const p of (Z.portals||[]).concat(Z.doors||[],Z.wps||[]))if(d(p,40))return CUR.portal[far(p,200)?'g':'n'];
  return CUR.arrow.n};
 cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!hero||!Z||(typeof GM!=='undefined'&&GM.on))return;if(AIM){setC('crosshair');return}
  const now=performance.now();if(now-lastT<60){if(lastC)cv.style.cursor=lastC;return}lastT=now;let c=CUR.arrow.n;try{c=pick(gmWorld(e.clientX,e.clientY))}catch(er){}setC(c);cv.style.cursor=c})}
// ===== Alla heals når 40 % längre (Robin 13:34) =====
{const _sa=spAlly;spAlly=function(range,self){return _sa.call(this,(range||450)*1.4,self)}
 /* räckvidden för siktade heals är höjd direkt i HL, Försoning och HS_ALLY (364/364/630) */}

// Själaslukaren lägger inga eldringar under Blodsugningen (Robin 13:42)
{const _rl=raLead;raLead=function(dt,ps){const r=_rl.apply(this,arguments);try{const b=RA.bs.find(x=>x.i===2);if(b&&RA.hk&&RA.hk.sip>81.5){b.aocd=Math.max(b.aocd||0,1);b.ao=b.ao.filter(a=>String(a.i).includes('-bz'))}}catch(e){}return r}}
// ===== Raidtopplista (Robin 13:45): topp 10 snabbaste kill, mest skada och mest läkning per boss, synlig för hela servern =====
// Firestore: raidlb/<boss> = {fast:[{t,ns,nb,df,d}], dmg:[{n,c,v,ps,t,df,d}], heal:[…]} – sorteras på tid resp. skada/läkning per sekund
const RLB_BOSS=[['raid_0','Gravvaktaren'],['raid_1','Frostdrottningen'],['raid_2','Själaslukaren'],['raid_3','Ärkedemonen'],['drake','Nidhögg'],['raid2_b0','Frostväktaren'],['raid2_b1','Isvävaren'],['raid2_b2','Isdrottningen']];
const RLB={f:null,cast:0,bot:0,inBot:0,tk:0,sel:'raid_0',data:{},sub:null};
function rlbStart(){if(RLB.f||!hero)return;const b=rlbNow();if(b)RLB.f={key:b.key,i:b.i,m:b.m,df:b.df,z:Z.z,t0:Date.now(),dmg:0,heal:0,bots:{}}}
function rlbAddDmg(d){if(RLB.bot||!(d>0))return;rlbStart();if(RLB.f)RLB.f.dmg+=d}
function rlbAddHeal(v){if(!RLB.f||!(v>0))return;if(RLB.cast)RLB.f.heal+=v;else if(RLB.inBot){const hb=BOTS.find(b=>b.role==='heal'&&!b.dead);if(hb){const e=RLB.f.bots[hb.id]=RLB.f.bots[hb.id]||{n:hb.n,c:hb.c,l:hb.lvl||hero.lvl,dmg:0,heal:0};e.heal+=v}}}
{const _rh=raHit;raHit=function(d,m){const r=_rh.apply(this,arguments);rlbAddDmg(+d||0);return r}}
{const _dh=drHit;drHit=function(d){const r=_dh.apply(this,arguments);rlbAddDmg(+d||0);return r}}
{const _hm=hitMob;hitMob=function(m,d,o){const h0=m&&m.hp;const r=_hm.apply(this,arguments);try{if(m&&Z&&Z.z==='raid2'&&m.boss&&!RLB.bot&&h0>m.hp)rlbAddDmg(h0-m.hp)}catch(e){}return r}}
{const _bh=botHitTarget;botHitTarget=function(b,m,d){RLB.bot++;try{return _bh.apply(this,arguments)}finally{RLB.bot--;try{if(b&&m&&(m.ri!=null||m.raidb||m===DM||m.drb||(m.boss&&Z&&Z.z==='raid2'))&&d>0){rlbStart();if(RLB.f){const e=RLB.f.bots[b.id]=RLB.f.bots[b.id]||{n:b.n,c:b.c,l:b.lvl||hero.lvl,dmg:0,heal:0};e.dmg+=d}}}catch(e){}}}}
// bottarnas läkning (Robin 13:51: räkna med bottar) – det som läks under bottarnas tur tillskrivs healerbotten
{const _bt=botTick;botTick=function(){RLB.inBot++;try{return _bt.apply(this,arguments)}finally{RLB.inBot--}}}
// läkning räknas bara medan spelaren själv kastar (inte när andra läker en)
{const _ua=useAb;useAb=function(){RLB.cast++;try{return _ua.apply(this,arguments)}finally{RLB.cast--}}}
{const _he=heal;heal=function(f){const h0=P.hp;const r=_he.apply(this,arguments);try{rlbAddHeal(P.hp-h0)}catch(e){}return r}}
{const _bh=botHeal;botHeal=function(b,f){const h0=b&&b.hp;const r=_bh.apply(this,arguments);try{if(b)rlbAddHeal(b.hp-h0)}catch(e){}return r}}
function rlbHook(){if(!room||room._rlb)return;room._rlb=1;const em=room.emit.bind(room);room.emit=(t,d)=>{try{if(t==='heal'&&d&&d.to&&!String(d.to).startsWith('bot:'))rlbAddHeal((+d.f||0)*S.mhp)}catch(e){}return em(t,d)}}
function rlbNow(){if(!Z)return null;
 if(Z.z==='raid'){const s=raState();if(!s||!s.bs)return null;const b=s.bs.find(b=>b.h>0&&b.h<b.m);return b?{key:'raid_'+b.i,i:b.i,df:s.df||0}:null}
 if(Z.z==='drake'){const s=drState();return s&&s.h>0&&s.h<s.m?{key:'drake',df:s.df||0}:null}
 if(Z.z==='raid2'){for(const m of mobs)if(m.boss&&!m.dead&&m.hp>0&&m.hp<m.mhp&&String(m.cid||'').startsWith('raid2:'))return{key:'raid2_'+String(m.cid).split(':')[1],m,df:0}}
 return null}
function rlbEnd(){const F=RLB.f;if(!F)return null;if(P.dead>0&&!BOTS.some(b=>!b.dead)&&![...peers.values()].some(q=>!q.bot&&!q.dead&&Z&&q.z===Z.z))return'wipe';const full=x=>{if(!x){F.fullT=0;return null}const n=Date.now();if(!F.fullT)F.fullT=n;return n-F.fullT>10000?'wipe':null};
 if(!Z||Z.z!==F.z)return'wipe';
 if(F.z==='raid'){const s=RA.lead?{bs:RA.bs.map(b=>({i:b.i,h:b.hp,m:b.mhp})),kl:RA.kl}:raRemote;if(!s)return null;if(s.bs&&s.bs.some(b=>b.i===F.i&&b.h>0))return null;return(s.kl||[]).some(k=>k.i===F.i&&num(k.k)>=F.t0-5000)?'kill':'wipe'}
 if(F.z==='drake'){const s=drState();if(!s)return null;if(s.h<=0||s.dd)return'kill';return full(s.h>=s.m-1)}
 if(F.z==='raid2'){const m=F.m;if(!m||m.dead||m.hp<=0)return'kill';return full(m.hp>=m.mhp-1)}
 return null}
async function rlbSubmit(F,secs){if(!db||!hero)return;try{const lead=F.z==='raid'?RA.lead:F.z==='drake'?DR.lead:(!P.party||P.party.lead===myLab);
  const r=db.collection('raidlb').doc(F.key),s=await r.get(),d=s.exists?s.data():{};const now=Date.now(),cut=(a,k,dir)=>a.sort((x,y)=>dir*(num(x[k])-num(y[k]))).slice(0,10);
  const o={fast:Array.isArray(d.fast)?d.fast.slice():[],dmg:Array.isArray(d.dmg)?d.dmg.slice():[],heal:Array.isArray(d.heal)?d.heal.slice():[],kc:Array.isArray(d.kc)?d.kc.slice():[],wf:d.wf&&typeof d.wf==='object'?d.wf:null};
  // flest kills: varje spelare räknar upp sig själv (Robin 14:46)
  {const e=o.kc.find(x=>x.n===hero.name);if(e){e.k=num(e.k)+1;e.c=hero.cls;e.l=hero.lvl;e.d=now}else o.kc.push({n:hero.name,c:hero.cls,l:hero.lvl,k:1,d:now});o.kc.sort((a,b)=>num(b.k)-num(a.k));o.kc=o.kc.slice(0,50)}
  if(lead){const ns=[hero.name];if(P.party)for(const m of P.party.mem)if(m.p!==myLab&&m.n)ns.push(String(m.n).slice(0,20));if(!o.wf)o.wf={t:Math.round(secs*10)/10,ns:ns.slice(0,6),cs:[hero.cls].concat(P.party?P.party.mem.filter(m=>m.p!==myLab).map(m=>{const q=peers.get(m.p);return q&&q.c||''}):[],BOTS.map(b=>b.c)).slice(0,10),nb:BOTS.length,df:F.df,d:now};
  o.fast.push({t:Math.round(secs*10)/10,ns:ns.slice(0,6),cs:[hero.cls].concat(P.party?P.party.mem.filter(m=>m.p!==myLab).map(m=>{const q=peers.get(m.p);return q&&q.c||''}):[],BOTS.map(b=>b.c)).slice(0,10),nb:BOTS.filter(b=>!b.dead||1).length,df:F.df,d:now});o.fast=cut(o.fast,'t',1)}
  if(F.dmg>0){o.dmg.push({n:hero.name,c:hero.cls,l:hero.lvl,v:Math.round(F.dmg),ps:Math.round(F.dmg/secs),t:Math.round(secs),df:F.df,d:now});o.dmg=cut(o.dmg,'ps',-1)}
  if(F.heal>0){o.heal.push({n:hero.name,c:hero.cls,l:hero.lvl,v:Math.round(F.heal),ps:Math.round(F.heal/secs),t:Math.round(secs),df:F.df,d:now});o.heal=cut(o.heal,'ps',-1)}
  for(const e of Object.values(F.bots||{})){if(e.dmg>0)o.dmg.push({n:e.n,c:e.c,l:e.l,bot:1,v:Math.round(e.dmg),ps:Math.round(e.dmg/secs),t:Math.round(secs),df:F.df,d:now});if(e.heal>0)o.heal.push({n:e.n,c:e.c,l:e.l,bot:1,v:Math.round(e.heal),ps:Math.round(e.heal/secs),t:Math.round(secs),df:F.df,d:now})}
  o.dmg=cut(o.dmg,'ps',-1);o.heal=cut(o.heal,'ps',-1);
  await r.set(o);RLB.data[F.key]=o;
  const rank=a=>a.findIndex(e=>e.d===now&&!e.bot&&(!e.n||e.n===hero.name))+1;const rf=lead?rank(o.fast):0,rd=F.dmg>0?rank(o.dmg):0,rh=F.heal>0?rank(o.heal):0;
  const bits=[];if(rf)bits.push('snabbast #'+rf);if(rd)bits.push('skada #'+rd);if(rh)bits.push('läkning #'+rh);if(bits.length)msg('Raidtopplistan: '+bits.join(' · ')+'!')}catch(e){}}
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{RLB.tk-=dt||0;if(RLB.tk>0||!hero)return r;RLB.tk=.4;if(typeof room!=='undefined'&&room)rlbHook();
  if(!RLB.f)rlbStart();
  else{const e=rlbEnd();if(e){const F=RLB.f;RLB.f=null;if(e==='kill'){const secs=Math.max(1,(Date.now()-F.t0)/1000);if(F.dmg>0||F.heal>0||Object.keys(F.bots||{}).length)rlbSubmit(F,secs)}}}}catch(e){}return r}}
// panel
const RLBAV={};function rlbAvatar(c){if(RLBAV[c])return RLBAV[c];const cv2=document.createElement('canvas');cv2.width=cv2.height=56;const pc=cv2.getContext('2d'),old=g;g=pc;
 try{const col=(CL[c]&&CL[c].col)||'#8a7a6a',gr=pc.createRadialGradient(28,22,3,28,28,32);gr.addColorStop(0,col+'aa');gr.addColorStop(1,'#120c0a');pc.fillStyle=gr;pc.fillRect(0,0,56,56);
  const A=(typeof ABCL!=='undefined'&&ABCL[c])||{w:'Stav',h:'Huva',a:'Klädnad'};const lk={ap:fixAp(defAp('bask')),w:A.w,h:A.h,a:A.a,sh:A.sh};pc.setTransform(1.9,0,0,1.9,28,30+62*1.9);drawHero(0,0,c,'bask',lk,Math.PI/2,0,0,0,0,false,0)}catch(e){}finally{g=old}
 return RLBAV[c]=cv2.toDataURL()}
const rlbRow=(e,i,main,col,sub)=>el('div',{className:'li',style:'display:flex;align-items:center;gap:10px'},el('img',{src:rlbAvatar(e.c),width:40,height:40,style:'border-radius:8px;border:1.5px solid '+(i===0?col:'#5a4a3a')+';flex:none'}),
 el('div',{style:'flex:1;min-width:0'},el('b',{textContent:main,style:'color:'+(i===0?col:'')}),el('small',{style:'display:block',textContent:sub})));
const fmtSec=s=>{s=Math.round(num(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},DFN=['Normal','Heroisk','Mytisk'];
function rlbLoad(k){if(!db)return;try{db.collection('raidlb').doc(k).get().then(s=>{RLB.data[k]=s.exists?s.data():{};if(pnlK==='raidlb')renderPnl()}).catch(()=>{})}catch(e){}}
PANELS.raidlb=T2=>{T2.textContent='Raidtopplista';const k=RLB.sel;if(!(k in RLB.data)){RLB.data[k]=null;rlbLoad(k)}
 pnlB.append(el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px'},...RLB_BOSS.map(([bk,bn])=>{const b=Bt(bn,()=>{RLB.sel=bk;renderPnl()},bk===k?'gold':'');b.classList.add('rlbtab');return b})));
 const d=RLB.data[k];if(d===null){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 const cn=c=>(typeof CL!=='undefined'&&CL[c]&&CL[c].n)||c||'';
 const sec=(title,a,row)=>{pnlB.append(H3(title));if(!a||!a.length){pnlB.append(Pp('Ingen har tagit en plats här än.','small'));return}pnlB.append(el('div',{className:'list'},...a.slice(0,10).map((e,i)=>row(e,i))))};
 if(d.wf){const e=d.wf;pnlB.append(H3('World first'));const r=LI('🏆 '+(e.ns||[]).join(', ')+(e.nb?' + '+e.nb+' bottar':''),'Första gången '+(RLB_BOSS.find(b=>b[0]===k)||[,''])[1]+' föll · '+new Date(num(e.d)).toLocaleDateString('sv-SE')+' · på '+fmtSec(e.t)+' · '+(DFN[e.df|0]||''),'#ffd34d');if(Array.isArray(e.cs)&&e.cs.length)r.append(el('div',{style:'display:flex;gap:3px;margin-top:4px'},...e.cs.filter(Boolean).map(c=>el('img',{src:rlbAvatar(c),width:24,height:24,title:cn(c),style:'border-radius:5px;border:1px solid #8a6a3a'}))));pnlB.append(r)}
 else{pnlB.append(H3('World first'),Pp('Ingen har fällt den här bossen än – world first väntar!','small'))}
 sec('Snabbaste kill',d.fast,(e,i)=>{const r=LI((i+1)+'. '+fmtSec(e.t),(e.ns||[]).join(', ')+(e.nb?' + '+e.nb+' bottar':'')+' · '+(DFN[e.df|0]||''),i===0?'#ffd34d':'');if(Array.isArray(e.cs)&&e.cs.length){const w=el('div',{style:'display:flex;gap:3px;margin-top:4px'},...e.cs.filter(Boolean).map(c=>el('img',{src:rlbAvatar(c),width:24,height:24,title:cn(c),style:'border-radius:5px;border:1px solid #5a4a3a'})));r.append(w)}return r});
 sec('Flest kills',d.kc,(e,i)=>rlbRow(e,i,(i+1)+'. '+e.n+' · '+num(e.k)+' kill'+(num(e.k)===1?'':'s'),'#ffd34d',cn(e.c)+(e.l?' · nivå '+e.l:'')));
 sec('Mest skada (per sekund)',d.dmg,(e,i)=>rlbRow(e,i,(i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv')+'/s','#ff8a6a',cn(e.c)+(e.l?' · nivå '+e.l:'')+(e.bot?' · bott':'')+' · totalt '+num(e.v).toLocaleString('sv')+' på '+fmtSec(e.t)+' · '+(DFN[e.df|0]||'')));
 sec('Mest läkning (per sekund)',d.heal,(e,i)=>rlbRow(e,i,(i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv')+'/s','#7dff9a',cn(e.c)+(e.l?' · nivå '+e.l:'')+(e.bot?' · bott':'')+' · totalt '+num(e.v).toLocaleString('sv')+' på '+fmtSec(e.t)+' · '+(DFN[e.df|0]||'')));
 pnlB.append(Pp('Varje spelare skickar in sin egen skada och läkning när bossen dör. Gruppledaren skickar in tiden.','small','margin-top:8px'))};
{const _h=PANELS.hof;PANELS.hof=T2=>{_h(T2);try{pnlB.prepend(el('div',{style:'margin-bottom:8px'},Bt('🏆 Raidtopplista',()=>openPnl('raidlb'),'gold')))}catch(e){}}}
// knapp under menyknappen vid minikartan (Robin 13:46)
{const st=document.createElement('style');st.textContent='#rlbBtn{position:fixed;z-index:31;border-radius:10px;border:1.5px solid #8a6a3a;background:linear-gradient(#5a1a16,#2a0c0a);box-shadow:0 0 0 1.5px #000,0 4px 12px #000a;padding:0;display:grid;place-items:center;cursor:pointer}#rlbBtn svg{width:58%;height:58%;fill:#ffd34d;stroke:#1a120c;stroke-width:1.2}#rlbBtn[hidden]{display:none!important}';document.head.append(st);
 const b=el('button',{id:'rlbBtn',type:'button',title:'Raidtopplista',hidden:true,on:()=>pnlK==='raidlb'?closePnl():openPnl('raidlb')});b.innerHTML='<svg viewBox="0 0 24 24"><path d="M7 3h10v3h3v3a4 4 0 0 1-4 4h-.4A5 5 0 0 1 13 15.6V18h3v3H8v-3h3v-2.4A5 5 0 0 1 8.4 13H8a4 4 0 0 1-4-4V6h3zM6 8v1a2 2 0 0 0 2 2V8zm12 0h-2v3a2 2 0 0 0 2-2z"/></svg>';document.body.append(b);
 const place=()=>{const mb=$('#bMenu');if(!mb||!hero){b.hidden=true;return}const r=mb.getBoundingClientRect();if(!r.width||getComputedStyle(mb).display==='none'||mb.offsetParent===null){b.hidden=true;return}b.hidden=false;b.style.width=r.width+'px';b.style.height=r.height+'px';b.style.left=Math.round(r.left)+'px';b.style.top=Math.round(r.bottom+6)+'px'};
 setInterval(place,500);addEventListener('resize',place)}
// ===== Ärkedemonens sal: mindre dimma (Robin 14:42) =====
try{GZTH.raid=Object.assign({g:'#8a9aff',ga:.08,amb:'dust',dung:1,fog:1},GZTH.raid||{},{fogA:.16})}catch(e){}
// ===== Ingen hamnar i eller bakom väggar (Robin 14:42) =====
// bottar och spelaren minns sin senaste lediga plats; hamnar de i en vägg (bossens knuffar, rullningar, flykt …) flyttas de tillbaka dit
{const reach=()=>{const zn=Z;if(!zn||!zn.M||!zn.N)return null;if(zn._rch&&zn._rchV===zn.M)return zn._rch;const N=zn.N,tx=Math.floor(P.x/T),ty=Math.floor(P.y/T);if(tx<1||ty<1||tx>=N-1||ty>=N-1||solidT(tx,ty))return null;
  const R=new Uint8Array(N*N),q=[ty*N+tx];R[q[0]]=1;while(q.length){const i=q.pop(),x=i%N,y=(i/N)|0;for(const j of [i-1,i+1,i-N,i+N]){const jx=j%N,jy=(j/N)|0;if(jx<1||jy<1||jx>=N-1||jy>=N-1||R[j]||solidT(jx,jy))continue;R[j]=1;q.push(j)}}
  zn._rch=R;zn._rchV=zn.M;return R};
 const inReach=o=>{if(!Z||!RAIDZ.includes(Z.z))return true;const R=reach();if(!R)return true;const N=Z.N,tx=Math.floor(o.x/T),ty=Math.floor(o.y/T);if(tx<0||ty<0||tx>=N||ty>=N)return false;return R[ty*N+tx]===1};
 const okP=o=>{try{return!blocked(o.x,o.y,o.r||12)&&inReach(o)}catch(e){return true}};
 const fix=o=>{if(!o||!Number.isFinite(o.x))return;if(okP(o)){o._okx=o.x;o._oky=o.y;return}if(o._okx!=null&&okP({x:o._okx,y:o._oky,r:o.r})){o.x=o._okx;o.y=o._oky}else{const s=typeof openSpot==='function'&&Z?openSpot(Z,o===P?o.x:P.x,o===P?o.y:P.y+30):null;if(s){o.x=s.x;o.y=s.y;o._okx=s.x;o._oky=s.y}}};
 const _bt=botTick;botTick=function(){const r=_bt.apply(this,arguments);try{for(const b of BOTS)if(!b.dead)fix(b)}catch(e){}return r};
 const _u=update;update=function(){const r=_u.apply(this,arguments);try{if(hero&&P.dead<=0&&!P.leap&&!P.mounted&&Z&&RAIDZ.includes(Z.z))fix(P)}catch(e){}return r}}
// ===== Undanglidning (Robin 15:08–15:11): snabb glidning som i boxning, 2 laddningar, kort odödlighet med blått skimmer =====
{const GL_N=2,GL_T=4;P.rch=GL_N;P.rchT=0;
 roll=function(){if(!hero||P.dead>0||P.roll||P.leap||(P.rollCd||0)>0||P.db.freeze||P.db.stun||CIN)return;
  if((P.rch|0)<1){P.rchBad=performance.now();return}
  let mx=0,my=0;if(joy){mx=joy.dx;my=joy.dy}if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;if(keys.has('w')||keys.has('arrowup'))my-=1;if(keys.has('s')||keys.has('arrowdown'))my+=1;
  const a=Math.hypot(mx,my)>.1?Math.atan2(my,mx):P.face,now=performance.now();P.skid=null;P.roll={t:0,m:.28,a,sp:600};P.rollCd=.3;P.rch--;if(P.rchT<=0)P.rchT=GL_T;
  P.face=a;P.rollImm=now+250;P.rollSpd=now+500;if(P.db.slow||P.db.freeze)fxMark(P,'clean');delete P.db.slow;delete P.db.freeze;P.swingT=now;stealthBreak('roll');if(P.em&&P.em.k==='sitt')P.em=null;snd('swing');
  emit(P.x,P.y-6,6,{e:'earth',sp:70,life:.35,size:6,smoke:1,add:false,flat:1})};
 const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(hero&&(P.rch|0)<GL_N){P.rchT-=dt||0;if(P.rchT<=0){P.rch=(P.rch|0)+1;P.rchT=P.rch<GL_N?GL_T:0}}}catch(e){}return r};
 // efterbilder och blått skimmer runt den som glider (alla figurer med lk.rl)
 let inG=0;const _dh=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
  if(inG||!lk||lk.rl==null||dead)return _dh.apply(this,arguments);
  try{if(ref){const tr=ref._gtr||(ref._gtr=[]);if(!tr.length||Math.hypot(tr[tr.length-1].x-x,tr[tr.length-1].y-y)>9)tr.push({x,y});while(tr.length>4)tr.shift();ref._gtt=tm;
    inG=1;const ga=g.globalAlpha;for(let i=0;i<tr.length-1;i++){g.globalAlpha=ga*(.12+i*.07);_dh.call(this,tr[i].x,tr[i].y,cls,race,lk,f,wk,0,0,0,0,tm,null)}g.globalAlpha=ga;inG=0}}catch(e){inG=0}
  const r=_dh.apply(this,arguments);
  try{const imm=ref===P?rollImm():lk.rl<.85;if(imm&&!(typeof SETG!=="undefined"&&SETG.lowfx)){g.save();g.globalCompositeOperation='lighter';const gg=g.createRadialGradient(x,y-40,4,x,y-40,46);gg.addColorStop(0,'rgba(170,215,255,.32)');gg.addColorStop(1,'rgba(120,180,255,0)');g.fillStyle=gg;g.beginPath();g.ellipse(x,y-40,32,52,0,0,7);g.fill();g.restore()}}catch(e){}
  return r};
 // två laddningsprickar under livsmätaren
 const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{if(!hero||P.dead>0||(P.rch|0)>=GL_N&&!(P.rchBad&&performance.now()-P.rchBad<500))return r;const bad=P.rchBad&&performance.now()-P.rchBad<500,x0=Math.round(P.x),y0=Math.round(P.y-97);
  for(let i=0;i<GL_N;i++){const cx=x0+(i-(GL_N-1)/2)*11,full=i<(P.rch|0);g.beginPath();g.arc(cx,y0,3.6,0,7);g.fillStyle='rgba(0,0,0,.6)';g.fill();
   if(full){g.beginPath();g.arc(cx,y0,2.6,0,7);g.fillStyle='#9fd8ff';g.fill()}else if(i===(P.rch|0)){const k=1-Math.max(0,P.rchT)/GL_T;g.beginPath();g.moveTo(cx,y0);g.arc(cx,y0,2.6,-Math.PI/2,-Math.PI/2+k*Math.PI*2);g.closePath();g.fillStyle='rgba(159,216,255,.55)';g.fill()}
   g.strokeStyle=bad?'#ff4a4a':'#e8f4ff';g.lineWidth=1;g.beginPath();g.arc(cx,y0,3.6,0,7);g.stroke()}}catch(e){}return r}}
// ===== Delad världsbild för monster (Robin 2026-12-23: alla ska se samma,
// ingen ska slåss mot luft) =====
// En ägare per monster styr det och skickar position/liv/attack ~8 ggr/s;
// alla andra kopierar ägarens läge. Ägarskap: den som monstret jagar/närmast
// spelaren vinner, med hysteres så ägandet inte fladdrar mellan två spelare.
// Även vandrande (icke-aggro) lägermonster delas, och monster utan läger
// (invasion/demoner/event/dungeon-adds) får ett delat id av ägaren så de
// syns hos alla i stället för att någon slåss mot ingenting.
{const MS={t:0,on:0,seq:0,prev:new Map()};
 const campById=id=>{try{let c=(Z.camps||[]).find(c=>c.id===id);if(c)return c;const wb=worldBoss();if(wb&&wb.z===Z.z&&wb.camp.id===id)return wb.camp;for(const s of sbCamps())if(s.z===Z.z&&s.camp.id===id)return s.camp;for(const v of v11Camps())if(v.id===id)return v}catch(e){}return null};
 const _ai=mobAI;mobAI=function(m,dt){const r=m.rem;if(m.cid&&r&&performance.now()-r.t<1200){
   m.acd-=dt;m.hit-=dt;m.lunge-=dt;
   const ex=r.x+(r.vx||0)*Math.min(.25,(performance.now()-r.t)/1000),ey=r.y+(r.vy||0)*Math.min(.25,(performance.now()-r.t)/1000);
   if(Math.hypot(ex-m.x,ey-m.y)>300){m.x=ex;m.y=ey}else{const k=Math.min(1,dt*14);m.x+=(ex-m.x)*k;m.y+=(ey-m.y)*k}
   m.aggro=r.ag?1:m.aggro;
   const q=peers.get(r.o);if(q){m.tgx=q.x;m.tgy=q.y}return}
  if(r){m.rem=null;delete m.tgx;delete m.tgy;
   /* kopia av annans monster utan läger: försvinner när ägaren tystnar,
      i stället för att börja jaga fel spelare lokalt */
   if(m.remOnly){m.gone=1;m.dead=1;return}}
  return _ai.apply(this,arguments)};
 const _u=update;update=function(dt){const res=_u.apply(this,arguments);try{if(!hero||!Z||typeof room==='undefined'||!room)return res;
  if(!MS.on&&room.on){MS.on=1;try{room.on('mpos',msg=>{const d=msg.data||{};if(msg.sameTab||!Z||d.z!==Z.z||!riOk(d.ri)||!Array.isArray(d.a))return;const q=peers.get(msg.peer);if(!q)return;const now=performance.now();
    for(const e of d.a.slice(0,24)){if(!Array.isArray(e))continue;const cid=String(e[0]||'').slice(0,48),x=num(e[1]),y=num(e[2]),h=num(e[3]),lg=e[4]?1:0,dd=num(e[5]);if(!cid||!Number.isFinite(x)||!Number.isFinite(y))continue;
     if((Z.cs[cid]&&Z.cs[cid].dead&&Date.now()<Z.cs[cid].dead))continue;
     let m=mobs.find(o=>o.cid===cid&&!o.dead);
     if(!m){if(Math.hypot(x-P.x,y-P.y)>1500||mobs.length>=48)continue;const c=campById(cid);
      try{
       if(c)m=mkMobFrom(c.t,c.lv||lvAt(c.x,c.y),x,y,{cid:c.id,rare:c.rare,boss:c.boss,wb:c.wb});
       else{ /* eventmonster utan läger: bygg från paketet (typ/nivå/flaggor/maxliv) */
        const t=Math.max(0,Math.min(MT.length-1,num(e[6])|0)),lv=Math.max(1,Math.min(70,num(e[7])|0||1)),fl=num(e[8])|0;
        m=mkMobFrom(t,lv,x,y,{cid,rare:(fl&2)?'':undefined,boss:(fl&4)?1:undefined,wb:(fl&8)?1:undefined,el:(fl&1)?1:undefined});
        if(fl&2)m.rare=m.rare||MT[t].n;if(num(e[9])>0){m.mhp=num(e[9]);m.hp=m.mhp}
        m.remOnly=1}
       m.hp=Math.max(1,Math.min(m.mhp,h>0?h:m.mhp));m.hx=x;m.hy=y;mobs.push(m)}catch(er){continue}}
     /* ägarskap med hysteres: jag styr bara om jag är klart närmare;
        en färsk ägare behåller monstret om inte avsändaren är klart närmare */
     const myD=Math.hypot(m.x-P.x,m.y-P.y),ag=e[12]?1:0;
     if(m.aggro&&!m.rem&&P.dead<=0&&myD<dd-60)continue;
     if(m.rem&&m.rem.o!==msg.peer&&now-m.rem.t<700&&dd>(m.rem.dd||1e9)-60)continue;
     const was=m.rem;m.rem={x,y,vx:num(e[10]),vy:num(e[11]),o:msg.peer,t:now,dd,ag};
     if(h>0)m.hp=Math.max(1,Math.min(m.mhp,h)); /* ägarens liv är facit, även uppåt (reset/läkning) */
     if(ag)m.aggro=1;
     if(lg&&!(was&&was.lg))m.lunge=Math.max(m.lunge||0,.25);m.rem.lg=lg}},()=>{})}catch(er){}}
  MS.t-=dt||0;if(MS.t>0)return res;MS.t=.12;if(P.dead>0)return res;
  if(![...peers.values()].some(q=>!q.bot&&q.z===Z.z&&Math.hypot(q.x-P.x,q.y-P.y)<1800))return res;
  const cand=[];
  for(const m of sphMobsOnly(P.x,P.y,900)){
   if(m.dead||m.dummy||m.ai||m.pet||m.arb||m.raidb)continue;
   if(m.rem&&performance.now()-m.rem.t<1200)continue; /* annans monster */
   const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>900)continue;
   if(!m.cid){ /* lokalt eventmonster: ge delat id så alla ser det */
    if(!m.aggro&&d>500)continue;
    m.cid='x:'+String(myLab||'me').slice(0,24)+':'+(++MS.seq);m.remOnly=0}
   cand.push({m,d})}
  cand.sort((a,b)=>(b.m.aggro?1:0)-(a.m.aggro?1:0)||a.d-b.d);
  const a=[];
  for(const {m,d} of cand.slice(0,24)){
   const pv=MS.prev.get(m.cid);const vx=pv?Math.max(-400,Math.min(400,(m.x-pv[0])/.12)):0,vy=pv?Math.max(-400,Math.min(400,(m.y-pv[1])/.12)):0;
   MS.prev.set(m.cid,[m.x,m.y]);
   const fl=(m.el?1:0)|(m.rare?2:0)|(m.boss?4:0)|(m.wb?8:0);
   a.push([m.cid,Math.round(m.x),Math.round(m.y),Math.round(m.hp),m.lunge>.05?1:0,Math.round(d),m.t,m.lv,fl,Math.round(m.mhp),Math.round(vx),Math.round(vy),m.aggro?1:0])}
  if(MS.prev.size>120){const ks=[...MS.prev.keys()];for(const k of ks.slice(0,MS.prev.size-80))MS.prev.delete(k)}
  if(a.length)room.emit('mpos',{z:Z.z,ri:(raidInst&&raidInst.z===Z.z)?raidInst.id:undefined,a}).catch(()=>{})}catch(e){}return res}}
// ===== Andra spelare syns i båten (Robin 15:26) =====
// den som sitter i båten skickar vilken båt och var i den; andra placerar honom där i stället för att visa simning
{const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);try{if(P.boat){delete o.sw;o.bo=[P.boat.i|0,Math.round(P.boat.ox||0),Math.round(P.boat.oy||0)]}}catch(e){}return o};
 const _fl=fixLook;fixLook=function(l){const o=_fl(l);try{if(l&&Array.isArray(l.bo)&&l.bo.length===3){const i=l.bo[0]|0;if(i>=0&&i<4){o.bo=[i,Math.max(-30,Math.min(30,+l.bo[1]||0)),Math.max(-30,Math.min(30,+l.bo[2]||0))];delete o.sw}}}catch(e){}return o};
 let lastB='';const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{
  const k=P.boat?P.boat.i+':'+Math.round(P.boat.ox/4)+':'+Math.round(P.boat.oy/4):'';if(k!==lastB){lastB=k;LKF=lkFull()}
  if(typeof BOATS!=='undefined')for(const q of peers.values()){const bo=q.lk&&q.lk.bo;if(!bo||!Z||q.z!==Z.z)continue;const b=BOATS[bo[0]];if(!b||b.z!==Z.z)continue;q.x=b.x+bo[1];q.y=b.y+bo[2]}}catch(e){}return r}}

// ===== Andras läkmarkeringar syns (Robin 15:29): Försonings zon och Välsignelses ljuspelare skickas till andra i zonen =====
{let on=0;const _u=update;update=function(){const r=_u.apply(this,arguments);try{if(on||typeof room==='undefined'||!room||!room.on)return r;on=1;
 room.on('hvis',m=>{const d=m.data||{};if(m.sameTab||!Z||d.z!==Z.z||!riOk(d.ri))return;const q=peers.get(m.peer);if(q&&enemyPeer(q))return;
  if(d.k==='fsz'&&window.FSZQ){const FSZ=window.FSZQ,x=num(d.x),y=num(d.y),rr=Math.max(20,Math.min(300,num(d.r)));if(FSZ.length<12){FSZ.push({x,y,r:rr,f:0,t0:performance.now(),nx:1e15,n:0,z:Z.z,rem:1});try{forsStart(x,y,rr,false)}catch(e){}}}
  else if(d.k==='hb'){try{hlBurst5(num(d.x),num(d.y),1)}catch(e){}}
  else if(d.k==='tc'){const x=num(d.x),y=num(d.y),rr=Math.max(20,Math.min(200,num(d.r)));window.TCQ=(window.TCQ||[]).filter(o=>performance.now()-o.t<900);window.TCQ.push({x,y,r:rr,t:performance.now(),by:m.peer,big:!!d.big})}
  else if(d.k==='vb'&&window.VSBEAMS){const to=String(d.to||'');const id=to===String(myLab)?'me':to;if(id==='me'||peers.get(id))window.VSBEAMS.push({id,t0:performance.now(),dur:4000,sp:[]})}},()=>{})}catch(e){}return r}}
// ===== Monstrens liv stämmer överens (Robin 15:31) =====
// var 0,4 s skickas livet för skadade lägermonster nära en; mottagaren tar det lägsta, så alla ser samma liv
{let on=0,t=0;const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{if(!hero||!Z||typeof room==='undefined'||!room)return r;
 if(!on&&room.on){on=1;try{room.on('mhp',m=>{const d=m.data||{};if(m.sameTab||!Z||d.z!==Z.z||!riOk(d.ri)||!Array.isArray(d.a))return;for(const e of d.a.slice(0,24)){if(!Array.isArray(e))continue;const cid=String(e[0]||'').slice(0,40),h=num(e[1]);const mob=mobs.find(o=>o.cid===cid&&!o.dead);if(mob){fxMobRead(mob,e);if(h>0&&h<mob.hp-.5)mob.hp=h}}},()=>{})}catch(e){}}
 t-=dt||0;if(t>0)return r;t=.4;if(![...peers.values()].some(q=>!q.bot&&q.z===Z.z&&Math.hypot(q.x-P.x,q.y-P.y)<1800))return r;
 const a=[];for(const m of sphMobsOnly(P.x,P.y,1000)){if(!m.cid||m.dead||(m.hp>=m.mhp&&!combatMask(m)&&!fxPacket(m))||Math.hypot(m.x-P.x,m.y-P.y)>1000)continue;a.push(fxMobSend(m));if(a.length>=24)break}
 if(a.length)room.emit('mhp',{z:Z.z,a}).catch(()=>{})}catch(e){}return r}}

// ===== Andras läkning-över-tid syns (Robin 15:32): grön cirkel med stigande plustecken runt den som läks =====
{const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);try{if(P.hot&&P.hot.t>0)o.ho=1}catch(e){}return o};
 const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.ho)o.ho=1;return o};
 let lastH=0;const _u=update;update=function(){const r=_u.apply(this,arguments);try{const h=P.hot&&P.hot.t>0?1:0;if(h!==lastH){lastH=h;LKF=lkFull()}}catch(e){}return r};
 const _dh=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const r=_dh.apply(this,arguments);try{if(lk&&lk.ho&&!dead&&ref&&ref!==P){const a=.35+.15*Math.sin(tm*3);g.save();g.translate(x,y);g.scale(1,.5);
   g.strokeStyle='rgba(125,255,154,'+a+')';g.lineWidth=2;g.beginPath();g.arc(0,0,26,0,7);g.stroke();g.strokeStyle='rgba(255,233,160,'+(a*.7)+')';g.lineWidth=1.2;g.beginPath();g.arc(0,0,20,0,7);g.stroke();g.restore();
   if(Math.random()<.12&&typeof gP==='function')gP({x:x+(Math.random()-.5)*24,y:y-8-Math.random()*30,vy:-40,t:.8,c:Math.random()<.5?'#7dff9a':'#fff3b0',k:'plus',s:2,glow:1})}}catch(e){}return r}}

// ===== Healsikte (Robin 15:39): räckviddsring runt en själv medan man siktar en heal, andras siktcirkel syns när de släpper =====
{const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{
  /* Robin 15:46: den gamla blå räckviddsringen används – den följer healens nya räckvidd (364/630) */
  // andras siktcirkel ritas exakt som den man själv ser när man siktar (drawPlusRing + bågen från spelaren), tonas ut efter släppet
  const q=window.TCQ;if(q&&q.length){const now=performance.now();for(const o of q){const k=1-(now-o.t)/900;if(k<=0)continue;const al=Math.min(1,k*1.6);
   const c=peers.get(o.by);if(c&&c.z===Z.z){g.save();g.strokeStyle='rgba(120,255,150,.7)';g.globalAlpha=.7*al;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(c.x,c.y-10);g.quadraticCurveTo((c.x+o.x)/2,Math.min(c.y,o.y)-60,o.x,o.y);g.stroke();g.setLineDash([]);g.restore()}
   drawPlusRing(o.x,o.y,Math.max(40,o.r),tm,al,o.big?14:8)}}}catch(e){}return r}}

/* ---------- v328 Nidhögg-rework: omtöckning, dödsstörtning, botar, animationer ---------- */

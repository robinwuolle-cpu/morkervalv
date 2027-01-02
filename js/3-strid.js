/* Mörkervalv · 3-strid */
/* =================== combat =================== */
function targets(){return Z.z==='raid'?(BM.dead?mobs:[BM,...mobs]):mobs}
const enemyPeer=q=>q.z===Z.z&&!q.dead&&((P.duel&&P.duel.with===q.id)||gwOn(q)||laEnemy(q)||(pvpOn()&&q.pv&&(inArena(P.x,P.y)||arenaZone()||(Z.z==='bg'?bgEnemy(q):q.fa!==FA(hero.race)))));
const pvpTargets=()=>[...peers.values()].filter(enemyPeer);
function nearest(range){return closestHostile(range)}
function closestHostile(range){let b=null,bd=range;for(const m of sphMobs(P.x,P.y,range)){if(m.dead||m.stealth)continue;const d=Math.hypot(m.x-P.x,m.y-P.y)-m.r;if(d<bd&&losClear(P.x,P.y,m.x,m.y)){bd=d;b=m}}
 for(const q of sphPeers(P.x,P.y,range)){if(!enemyPeer(q)||stealthHiddenPeer(q))continue;const d=Math.hypot(q.x-P.x,q.y-P.y)-14;if(d<bd&&losClear(P.x,P.y,q.x,q.y)){bd=d;b=q}}return b}
function aim(range){const t=nearest(range);if(t)P.face=Math.atan2(t.y-P.y,t.x-P.x);P.lock=.35;return t}
const shotLife=1.1;
function shotSpeed(k){return k==='pil'?640:k==='eld'?380:k==='glaiv'?520:k==='big'?560:480}
function shotRange(k){return 16+shotSpeed(k)*shotLife}
function shoot(a,k,d,c,gc,deb){const sp=shotSpeed(k),o=poolGet('shots');o.x=P.x+Math.cos(a)*16;o.y=P.y-10+Math.sin(a)*16;o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp;o.k=k;o.d=d;o.l=shotLife;o.a=a;o.c=c||'#9fb8ff';o.gc=gc||'#5a7dff';o.deb=deb;shots.push(o)}
/* PvP-motstånd (Robin 2026-12-23, del 1): full Gladiator nivå 60 = 8x78=624
   gav 88,6 % skademinskning med gamla res/(res+80) — obligatoriskt set.
   Ny kurva: minskning = min(38 %, res/(res+700)). Fullt set 38 % (tak),
   hybrid 4 Gladiator (312) 30,8 %, 2 delar 18,2 %, 1 del 10 % — hybrid
   med raidskada/liv är fullt konkurrenskraftig, Gladiator är ett val. */
const pvpResMul=res=>1-Math.min(.38,Math.max(0,res||0)/(Math.max(0,res||0)+700));
function pvpHit(q,d,deb){if(!room)return;combatHit();stealthBreak('attack');notePvpHit(q.id);const shielded=!!(q.lk?.ds||(q.lk?.combatFx&(combatFx.immune|combatFx.absorb)));
 if(!shielded)pop(q.x,q.y-60,Math.round(d)+'','#ffb0f0');
 const o={to:q.id,d:Math.round(d),shieldReply:shielded,ax:Math.round(P.x),ay:Math.round(P.y)};
 if(deb&&deb.k){o.dk=deb.k;o.dd=+deb.dd||0;o.dp=Math.round(deb.dps||0)}
 room.emit('pvp',o).catch(()=>{})}
/* PvP CC/DoT på spelare (Robin 2026-12-23): förut skickades ALDRIG deb till
   peers — stun/freeze/fear/DoT landade bara på monster. Nu landar de med
   PvP-regler hos mottagaren (avsändaren kan inte fuska längre tider):
   - Hård CC (stun/freeze/fear): 60 % av PvE-tiden, tak stun/freeze 2,5 s
     resp. fear 3 s före 60 % (max ~1,5-1,8 s). Gemensam diminishing
     returns: 1:a 100 %, 2:a 50 %, 3:e 25 %, 4:e immun, fönster 15 s.
   - Fear: springer bort från angriparen, kan inte kasta (Gudomlig
     sköld/Isblock undantagna som vid stun).
   - DoT (poison/burn): max 8 s, dps tak 3,5 % av mottagarens maxliv/s,
     tickar var 0,5 s genom hurtP (försvar+PvP-motstånd+sköld gäller,
     ingen dodge/block/parry på tickar), död räknas som PvP-död/duell.
   - slow/silence: 70 % tid, tak 4 s resp. 2,5 s.
   CC/DoT landar bara om träffen landade (inte vid dodge/parry/immun). */
function applyPvPDeb(k,dd,dps,src,ax,ay){
 if(P.dead>0||buffV('pimm')||buffV('immune')||CIN)return false;
 const hard=k==='stun'||k==='freeze'||k==='fear';
 if(hard){
  const now=performance.now();let dr=P._dr;
  if(!dr||now>dr.until){dr=P._dr={n:0,until:0}}
  if(dr.n>=3){pop(P.x,P.y-84,'Immun (CC)','#ffe9a0');return false}
  const f=[1,.5,.25][dr.n];dr.n++;dr.until=now+15000;
  const cap=k==='fear'?3:2.5,t=Math.min(Math.max(0,dd||0),cap)*.6*f;
  if(t<.15)return false;
  P.db[k]={t,dps:0,tk:.5,pvp:1,src,fx:ax,fy:ay};
 }else if(k==='poison'||k==='burn'){
  const t=Math.min(Math.max(0,dd||0),8);if(t<=0)return false;
  P.db[k]={t,dps:Math.min(Math.max(0,dps||0),S.mhp*.035),tk:.5,pvp:1,src};
 }else if(k==='slow'||k==='silence'){
  const t=Math.min(Math.max(0,dd||0),k==='slow'?4:2.5)*.7;if(t<.15)return false;
  if(P.db[k]&&P.db[k].t>t)return false;
  P.db[k]={t,dps:0,tk:.5,pvp:1,src};
 }else return false;
 combatHit();stealthBreak('damage');pop(P.x,P.y-84,DEBN[k]||k,DEBC[k]||'#fff');return true}
function heal(f){const v=S.mhp*f;P.hp=Math.min(S.mhp,P.hp+v);pop(P.x,P.y-60,'+'+Math.round(v),'#7dff9a')}
function setBuff(k,v,dur){P.buffs[k]={v,until:performance.now()+dur*1000}}
const dmgNow=()=>S.dmg*(buffV('dmg')||1)*ABX;
function area(r,mult,col,deb,dd,center=P){fxAdd({k:'ring',x:center.x,y:center.y,r,c:col,t:.4,m:.4});for(const m of sphMobs(center.x,center.y,r))if(!m.dead&&Math.hypot(m.x-center.x,m.y-center.y)<r+m.r&&losClear(center.x,center.y,m.x,m.y)){hitMob(m,dmgNow()*mult);if(deb)applyDeb(m,deb,dd,dmgNow()*.25)}for(const q of sphPeers(center.x,center.y,r))if(enemyPeer(q)&&Math.hypot(q.x-center.x,q.y-center.y)<r&&losClear(center.x,center.y,q.x,q.y))pvpHit(q,dmgNow()*mult,deb?{k:deb,dd,dps:dmgNow()*.25}:null)}
function cs(){const c=CL[hero.cls];if(hero.cls==='druid'&&P.form===1)return Object.assign({},c,{st:'m',rng:62,cd:.55});if(hero.cls==='druid'&&P.form===2)return Object.assign({},c,{st:'m',rng:54,cd:.3});return c}
/* Osynlighet, WoW-modellen (Robin 2026-12-14 21:15): cooldown 5 s, går inte
   att kasta i combat. Combat i världen = monster-aggro på spelaren ELLER
   landad träff senaste 5 s åt något håll; i arena/duell/slagfält bara landad
   träff (target räknas inte, så osynlig direkt vid arenastart fungerar).
   Slag i luften/missar/spells utan träff sätter inte i combat och bryter
   inte osynligheten — bara träffar som landar (hitMob/pvpHit/hurtP/DoT).
   Vanish är undantaget: fungerar i combat, 2 min cooldown, första 3 s
   bryter varken skada eller upptäckt på nära håll den, all aggro tappas.
   P.stCdUntil är facit även om förmågan flyttas från knappraden; P.acd på
   knappen sätts också så nedkylningen syns. */
function pvpCombatCtx(){try{return !!(Z&&(arenaZone()||Z.z==='larena'||Z.z==='bg'||inArena(P.x,P.y)||P.duel))}catch(e){return false}}
function aggroOnMe(){if(pvpCombatCtx())return false;
 for(const m of mobs){if(m.dead||m.dummy||m.arb||!m.aggro)continue;
  if(Math.hypot(m.x-P.x,m.y-P.y)>800)continue;
  if(m.raidb){try{const b=(typeof RA!=='undefined'&&RA.bs||[]).find(x=>typeof RAM!=='undefined'&&RAM[x.i]===m);
   if(b&&b.tg!==myLab&&!(m.lth>0))continue}catch(e){}}
  return true}
 return false}
function inCombat(){return performance.now()<(P.cmbUntil||0)||aggroOnMe()}
function combatTick(){if(!hero||P.dead>0){P._inCombat=false;return}
 const c=inCombat();if(P._inCombat===undefined){P._inCombat=c;return}
 if(c===!!P._inCombat)return;P._inCombat=c;
 pop(P.x,P.y-96,c?'I combat':'Lämnar combat',c?'#ff8a6a':'#9fe39a')}
function combatHit(){P.cmbUntil=performance.now()+5000;P.lastAct=performance.now();combatTick()}
function stealthCdLeft(){return Math.max(0,((P.stCdUntil||0)-performance.now())/1000)}
function stealthCdSec(){try{const a=abList().find(a=>a&&a.t==='stealth');if(a&&a.cd)return a.cd*(S&&S.cdm||1)}catch(e){}return 5}
function stealthSetCd(sec){P.stCdUntil=performance.now()+sec*1000;try{const i=abList().findIndex(a=>a&&a.t==='stealth');if(i>=0)P.acd[i]=Math.max(P.acd[i]||0,sec)}catch(e){}}
function vanishGrace(){return performance.now()<(P.vanishUntil||0)}
function stealthBreak(reason){if(!P.stealth)return false;
 if(vanishGrace()&&(reason==='damage'||reason==='proximity'))return false;
 P.stealth=false;P.vanishUntil=0;stealthSetCd(stealthCdSec());return true}
function stealthEnter(vanish){P.stealth=true;
 if(vanish){P.vanishUntil=performance.now()+3000;P.cmbUntil=0;
  for(const m of mobs)if(!m.arb){m.aggro=0;m.lth=0}
  combatTick()}
 fxAdd({k:'puff',x:P.x,y:P.y,c:'#2a2a3a',t:.6,m:.6})}
function castStealth(){if(P.stealth){stealthBreak('toggle');pop(P.x,P.y-72,'Synlig','#d6d6e6');return}
 if(stealthCdLeft()>0){msg('Osynlighet: '+Math.ceil(stealthCdLeft())+' s kvar');return false}
 if(inCombat()){msg('Du är i combat');return false}
 stealthEnter(false);pop(P.x,P.y-72,'Osynlig','#d6d6e6')}
function castVanish(){stealthEnter(true);pop(P.x,P.y-72,'Vanish','#d6d6e6')}
/* allierad = grupp eller klan, men aldrig en aktuell motståndare (duell/arena/
   klankrig) — motståndare ser ingenting av en osynlig peer, allierade ser
   figuren svagt (alpha .3 i drawHero) med namnplatta. */
function stealthAlly(q){try{if(!q)return false;
 if(P.duel&&P.duel.with===q.id)return false; /* duellmotståndare ser ingenting, även klan/grupp */
 try{if(typeof laEnemy==='function'&&laEnemy(q))return false}catch(e){}
 try{if(typeof gwOn==='function'&&gwOn(q))return false}catch(e){}
 return!!((typeof inParty==='function'&&inParty(q.id))||(q.gn&&hero&&hero.guild&&q.gn===hero.guild.n))}catch(e){return false}}
function stealthHiddenPeer(q){if(!(q&&q.lk&&q.lk.st&&!q.dead&&!stealthAlly(q)))return false;
 /* inom 2 m (~67 px) ses den osynliga ändå (Robin 2026-12-14) — samma
    radie som bryter osynligheten i stealthTick, så figuren/namnplattan
    dyker upp direkt även innan motståndarens klient hunnit bryta den. */
 if(q.lk.st===2)return true; /* Vanish-nåd: ses inte ens inom 2 m första 3 s */
 try{if(Math.hypot(q.x-P.x,q.y-P.y)<67)return false}catch(e){}
 return true}
/* upptäckt på nära håll (Robin 2026-12-14): inom 2 m (~67 px, hjälten
   ~60 px ≈ 1,8 m) ses den osynliga av monster och motståndare och
   osynligheten bryts. AoE/skada bryter via hurtP som förut. */
function stealthTick(){if(!P.stealth||P.dead>0)return;
 for(const m of mobs){if(m.dead||m.dummy)continue;if(Math.hypot(m.x-P.x,m.y-P.y)<67){if(stealthBreak('proximity')){pop(P.x,P.y-72,'Upptäckt!','#ffd34d');m.aggro=1}return}}
 for(const q of peers.values()){if(enemyPeer(q)&&Math.hypot(q.x-P.x,q.y-P.y)<67){if(stealthBreak('proximity'))pop(P.x,P.y-72,'Upptäckt!','#ffd34d');return}}}
function actBreak(){P.swingT=performance.now(); /* Robin 2026-12-16: ett slag i luften ger inte strid – P.lastAct sätts bara av träff (combatHit) eller skada *//* osynlighet bryts först när träffen landar (hitMob/pvpHit), inte av slag i luften */if(!(hero&&ELEM(hero.mount)))P.mounted=false;if(P.em&&P.em.k==='sitt')P.em=null}
function attack(tg){if(P.cd>0||P.dead>0||P.db.freeze||P.db.stun||P.db.fear)return;const c=cs();
 /* siktad ranged-attack = fri sikte som cone-spells (castCone): skottet går exakt
    mot siktpunkten, utan snap till närmaste fiende och utan vägran på tom mark.
    Träff eller miss avgörs av projektilens bana (js/4-system.js: vägg, monster
    m.r+8, PvP-spelare 20) — siktar du bredvid missar du, siktar du på träffar du,
    och den som står först i banan tar träffen. Cooldown tas alltid, som vid ett
    cone-kast. Båge (pil) och stav (bolt) siktas likadant. Siktpunkt på spelaren
    (död zon, t.ex. släppt spak/finger tillbaka till mitten) = skjut rakt framåt
    i P.face i stället för atan2(0,0) rakt österut. Närstrid (st 'm') och anrop
    utan siktpunkt (håll/mus-höger/canvas-tryck) går gamla vägen via aim(). */
 let aimed=false;
 if(tg&&c.st!=='m'){const cl=clampAim({range:c.rng},tg.x,tg.y);if(Math.hypot(cl.x-P.x,cl.y-P.y)>12)P.face=Math.atan2(cl.y-P.y,cl.x-P.x);P.lock=.35;aimed=true}
 const MM=mountMul(),dual=typeof dualOK==='function'&&dualOK();P.cd=c.cd*(dual?1.4:1)*MM.s/((buffV('haste')||1)*S.haste);const mult=P.stealth?2:1;const wasStealth=P.stealth;P._atkHit=0;actBreak();if(!aimed)aim(c.rng+40);P.swing=dual?.34:.25;P.swc++;let D=dmgNow()*mult*MM.d;const Dbase=D;const nw=performance.now();P.cmb=nw-(P.cmbT||0)<900?((P.cmb||0)%3)+1:1;P.cmbT=nw;const fin=P.cmb===3;if(fin){D*=1.6;pop(P.x,P.y-80,'Kombo!','#ffb84a');addShake(3)}snd('swing');
 if(c.st==='m'){fxAdd({k:'arc',x:P.x,y:P.y,a:P.face,r:c.rng+10,t:.2,m:.2});const inArc=(x,y,r)=>Math.hypot(x-P.x,y-P.y)<c.rng+r&&Math.abs(angDiff(Math.atan2(y-P.y,x-P.x),P.face))<1.2;
  for(const m of sphMobs(P.x,P.y,c.rng))if(!m.dead&&inArc(m.x,m.y,m.r)&&losClear(P.x,P.y,m.x,m.y)){hitMob(m,D);if(fin&&!m.dead&&!m.boss&&!m.wb&&!m.raidb){const a=Math.atan2(m.y-P.y,m.x-P.x);for(let i=0;i<6;i++)move(m,Math.cos(a)*7,Math.sin(a)*7,1);m.hit=.2}}if(fin){fxAdd({k:'shock',x:P.x+Math.cos(P.face)*30,y:P.y+Math.sin(P.face)*15,r:70,c:'#ffd9a0',t:.3,m:.3})} /* ingen hitstop (Robin 2026-12-15) */for(const q of sphPeers(P.x,P.y,c.rng))if(enemyPeer(q)&&inArc(q.x,q.y,14)&&losClear(P.x,P.y,q.x,q.y))pvpHit(q,D*(.85+Math.random()*.3));
  /* Dubbla dolkar: andra hugget direkt efter, 40 % skada (kombo-bonusen
     ligger bara pa huvudhugget). Cooldown 35 % langre ovan. */
  if(dual){fxAdd({k:'arc',x:P.x,y:P.y,a:P.face+.5,r:c.rng+6,t:.18,m:.18});
   for(const m of sphMobs(P.x,P.y,c.rng))if(!m.dead&&inArc(m.x,m.y,m.r)&&losClear(P.x,P.y,m.x,m.y))hitMob(m,Dbase*.4);
   for(const q of sphPeers(P.x,P.y,c.rng))if(enemyPeer(q)&&inArc(q.x,q.y,14)&&losClear(P.x,P.y,q.x,q.y))pvpHit(q,Dbase*.4*(.85+Math.random()*.3))}}
 else{shoot(P.face,c.st,D,c.bc,c.gc);if(fin){shoot(P.face-.14,c.st,D*.6,c.bc,c.gc);shoot(P.face+.14,c.st,D*.6,c.bc,c.gc)}}
 if(wasStealth&&P._atkHit)pop(P.x,P.y-72,'Bakhåll!','#d6d6e6')}
function skill(ab,tg){if(P.scd>0||P.dead>0)return;if(P.db.silence){msg('Du är tystad');return}const c0=CL[hero.cls],k=hero.cls,c=ab?Object.assign({},c0,{sc:ab.mp}):c0;if(P.mp<c.sc){msg('Inte nog med mana');P.scd=.4;return}
 let t=null;if(k==='warlock'){if(ab&&ab.aimT){t=aimedEnemy(ab,tg);if(!t){msg('Inget mål där');P.scd=.3;return}}else{t=nearest(440);if(!t){msg('Inget mål inom räckhåll');P.scd=.3;return}}}
 if(k==='rogue'&&ab&&ab.aimT){t=aimedEnemy(ab,tg);if(!t){msg('Inget mål där');P.scd=.3;return}}
 const mult=P.stealth?2:1;actBreak();P.mp-=c.sc;P.scd=(ab?ab.cd:.9)*S.cdm;if(ab&&ab.cone){const tp=tg||aimDefault(ab);if(Math.hypot(tp.x-P.x,tp.y-P.y)>12)P.face=Math.atan2(tp.y-P.y,tp.x-P.x);P.lock=.35}else aim(500);P.swing=.3;P.swc++;snd('cast');const D=dmgNow()*S.abm;
 if(k==='krigare'){P.spin=.45;area(125,1.8*S.abm,'#ffb1a1')}
 else if(k==='paladin'){heal(.086*S.healm);area(115,1.4*S.abm,'#ffd97a')}
 else if(k==='druid'){heal(.25*S.healm);area(140,1.5*S.abm,'#9be07a')}
 else if(k==='rogue'){if(!(ab&&ab.aimT))t=nearest(330);if(t){const a=Math.atan2(t.y-P.y,t.x-P.x),rr=(t.r||14)+18,nx=t.x+Math.cos(a)*rr,ny=t.y+Math.sin(a)*rr;fxAdd({k:'puff',x:P.x,y:P.y,c:'#2a2a3a',t:.5,m:.5});if(!blocked(nx,ny,P.r)){P.x=nx;P.y=ny}P.face=a+Math.PI;P.lock=.5;if(t.id)pvpHit(t,D*3*mult);else hitMob(t,D*3*mult)}
  else{for(let i=0;i<6;i++)move(P,Math.cos(P.face)*20,Math.sin(P.face)*20)}}
 else if(k==='dh'){P.wg=.7;const hit=new Set(),a=P.face,ox=P.x,oy=P.y;for(let i=0;i<10;i++){move(P,Math.cos(a)*20,Math.sin(a)*20);for(const m of sphMobs(P.x,P.y,50))if(!m.dead&&!hit.has(m)&&Math.hypot(m.x-P.x,m.y-P.y)<50+m.r&&losClear(P.x,P.y,m.x,m.y)){hit.add(m);hitMob(m,D*2)}for(const q of sphPeers(P.x,P.y,50))if(enemyPeer(q)&&!hit.has(q)&&Math.hypot(q.x-P.x,q.y-P.y)<50&&losClear(P.x,P.y,q.x,q.y)){hit.add(q);pvpHit(q,D*2)}}
  fxAdd({k:'beam',x1:ox,y1:oy-18,x2:P.x,y2:P.y-18,c:'#7dff6a',t:.35,m:.35})}
 else if(k==='warlock'){const d=D*2.4;fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:t.x,y2:t.y-20,c:'#c77dff',t:.45,m:.45});if(t.id)pvpHit(t,d);else hitMob(t,d);heal(d*.5/S.mhp)}
 else if(k==='jagare'){for(let i=-2;i<=2;i++)shoot(P.face+i*.17,'pil',D*.9)}
 else shoot(P.face,'eld',D*1.95)} /* Eldklot 2,3->1,95 (Robin 2026-12-23): AoE-explosion+brinnande mark var starkaste grundförmågan; manakostnaden är nu nivåskalad i stället för maxmana-skalad (mpCost) */
function abList(){return abBase().map((x,i)=>{
 const ab=abMod(x,i);
 if(!ab)return ab;
 if(['Meteor','Eldsregn','Orkan'].includes(ab.n))return {...ab,aim:1,ground:1,placedRing:true,range:420};
 if(ab.t==='target'||ab.t==='dot'||ab.n==='Helig eld')return {...ab,aimT:1,range:ab.range||440};
 if(ab.t==='blink')return {...ab,cone:true,range:220};
 const radius=ab.taunt||ab.t==='taunt'?230:ab.t==='grpheal'?630:ab.t==='tame'?240:
  ab.t==='basic'?({krigare:125,druid:140})[hero.cls]:
  !ab.ground&&['ring','thunder','nova'].includes(ab.t)?ab.r:0;
 if(radius)return {...ab,aim:1,fixedArea:true,r:radius,range:radius};
 if(!ab.cone&&!ab.aim&&!ab.aimT&&ab.n!=='Dolkkast'&&['shot','volley','beam'].includes(ab.t))
  return {...ab,cone:true,autoDirection:true,range:ab.len||shotRange(ab.k2||'big')};
 return ab;
})}
/* klassförmågans sikte (steg 1, siktade range-spells): cone = riktningsstyrt kast, formen väljs i drawSkillGuide,
   aimT = markmål (närmaste fiende vid punkten). självcentrerade ringar använder fixedArea. */
const SKILLKIND={jagare:{cone:.4,range:500},magiker:{cone:.25,range:500},dh:{cone:.5,range:200},warlock:{aimT:1,range:440},rogue:{aimT:1,range:330}};
function abBase(){const a=[Object.assign({n:CL[hero.cls].sk,lvl:1,mp:CL[hero.cls].sc,cd:.9},SKILLKIND[hero.cls]||{})];for(const x of AB[hero.cls])a.push(x);const sp=specOf();a.push(sp?Object.assign({lvl:10,spec:1},SAB[sp.k]):{n:'Välj spec',lvl:10,t:'nospec',mp:0,cd:0});if(UT[hero.cls])a.push(UT[hero.cls]);a[0].t='basic';return a}
function useAb(i,tg){if(!hero||P.dead>0||P.leap)return;const ab=abList()[i];if(!ab)return;const gs=ab.n==='Gudomlig sköld'||ab.n==='Isblock'; /* Robin 2026-12-12: Gudomlig sköld kastas även stunnad/fryst/tystad och rensar allt; Isblock likadant (2026-12-13) */
 if((P.db.freeze||P.db.stun||P.db.fear)&&!gs)return;if(hero.lvl<ab.lvl){msg(ab.n+' låses upp på nivå '+ab.lvl);return}if(ab.t==='nospec'){msg('Välj en spec under Talanger i väskan');return}
 if(ab.t==='basic'){ABX=ab.dmx||1;try{skill(ab,tg)}finally{ABX=1}return}if(P.db.silence&&!gs){msg('Du är tystad');return}if(P.acd[i]>0&&!(ab.t==='stealth'&&P.stealth))return;if(P.mp<ab.mp){msg('Inte nog med mana');return}
 if(ab.t==='gate'){const c2=castGate();P.mp-=ab.mp;P.acd[i]=c2*S.cdm;snd('cast');return}
 let ok;ABX=1;try{ok=ab.aim?castAim(ab,tg||aimDefault(ab)):ab.aimT?castAimTarget(ab,tg):ab.cone?castCone(ab,tg||aimHome(ab)):castAb(ab)}finally{ABX=1}if(ok===false)return;P.mp-=ab.mp;P.acd[i]=ab.t==='stealth'?0:ab.cd*S.cdm;/* osynlighetens 5 s startar när den bryts (stealthBreak) */if(!ab.aim&&!ab.aimT&&!ab.cone)fxAdd({k:'decal',x:P.x,y:P.y,r:34,c:(ELC[(ICON[ab.n]||['arcane'])[0]]||ELC.arcane)[1],t:.6,m:.6,rune:1});P.swing=.3;P.swc++;snd('cast')}
function castAb(ab,tg){const mult=P.stealth?2:1,D=dmgNow()*S.abm*mult;let t;
 switch(ab.t){
 case 'buff':if(ab.n==='Gudomlig sköld'){if(Object.keys(P.db).length)fxMark(P,'clean');P.db={};if(P.ice&&typeof iceEndP==='function')iceEndP(true);if(typeof HK!=='undefined'&&HK.ins>0)HK.ins=0}setBuff(ab.k,ab.v,ab.dur);if(ab.heal)heal(ab.heal*S.healm);if(ab.wings)setBuff('wings',1,ab.dur);fxAdd({k:'ring',x:P.x,y:P.y,r:70,c:'#ffd97a',t:.5,m:.5});pop(P.x,P.y-74,ab.n,'#ffd97a');return;
 case 'ring':actBreak();area(ab.r,ab.m*S.abm*mult,(ELC[(ICON[ab.n]||['phys'])[0]]||ELC.phys)[1],ab.deb,ab.dd);return;
 case 'target':case 'dot':t=tg||nearest(ab.range);if(!t){msg('Inget mål');return false}actBreak();P.face=Math.atan2(t.y-P.y,t.x-P.x);
  if(ab.hammer)justiceHammerFx(t);else fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:t.x,y2:t.y-20,c:(typeof psBeamCol==='function'?psBeamCol(ab):ab.deb?DEBC[ab.deb]:'#ffffff'),t:.3,m:.3});
  if(t.id){pvpHit(t,D*ab.m,ab.deb?{k:ab.deb,dd:ab.dd,dps:D*ab.m*(ab.t==='dot'?.6:.25)}:null);return}if(ab.bonusDeb&&t.db&&t.db[ab.bonusDeb])hitMob(t,D*ab.m*1.5);else hitMob(t,D*(ab.t==='dot'?.4:ab.m));if(ab.deb&&!t.dead){
   const old=t.db?.[ab.deb];applyDeb(t,ab.deb,ab.dd,D*ab.m*(ab.t==='dot'?.6:.25));
   const deb=t.db?.[ab.deb];
   const tag=ab.n==='Rötter'?'root':ab.n==='Förbannelse'?'curse':ab.n==='Garrott'?'bleed':null;
   if(tag&&deb&&deb!==old)fxTags.set(deb,tag);
  }return;
 case 'shot':actBreak();if(!ab.cone)aim(500);shoot(P.face,'big',D*ab.m,CL[hero.cls].bc||'#ffd97a',CL[hero.cls].gc||'#ff8a2e',ab.deb?{k:ab.deb,dd:ab.dd,dps:D*.3}:null);return;
 case 'volley':actBreak();if(!ab.cone)aim(500);for(let i=0;i<ab.n2;i++)shoot(P.face+(i-(ab.n2-1)/2)*ab.spread,ab.k2,D*ab.m,CL[hero.cls].bc,CL[hero.cls].gc);return;
 case 'beam':{actBreak();if(!ab.cone)aim(ab.len);const x2=P.x+Math.cos(P.face)*ab.len,y2=P.y+Math.sin(P.face)*ab.len;fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2,y2:y2-20,c:(typeof psBeamCol==='function'?psBeamCol(ab,'#7dff6a'):'#7dff6a'),t:.5,m:.5});
  const segD=(px,py)=>{const vx=x2-P.x,vy=y2-P.y,l2=vx*vx+vy*vy,tt=Math.max(0,Math.min(1,((px-P.x)*vx+(py-P.y)*vy)/l2));return Math.hypot(P.x+vx*tt-px,P.y+vy*tt-py)};
  const mx=(P.x+x2)/2,my=(P.y+y2)/2,qr=ab.len/2+30;for(const m of sphMobs(mx,my,qr))if(!m.dead&&segD(m.x,m.y)<30+m.r&&losClear(P.x,P.y,m.x,m.y))hitMob(m,D*ab.m);for(const q of sphPeers(mx,my,qr))if(enemyPeer(q)&&segD(q.x,q.y)<30&&losClear(P.x,P.y,q.x,q.y))pvpHit(q,D*ab.m);return}
 case 'blink':fxAdd({k:'puff',x:P.x,y:P.y,c:'#9fb8ff',t:.5,m:.5});for(let i=0;i<11;i++)move(P,Math.cos(P.face)*20,Math.sin(P.face)*20);fxAdd({k:'puff',x:P.x,y:P.y,c:'#9fb8ff',t:.5,m:.5});return;
 case 'stealth':return castStealth();
 case 'vanish':castVanish();return;
 case 'hot':P.hot={t:ab.dur,f:ab.f*S.healm/ab.dur};fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#7dff9a',t:.5,m:.5});return;
 case 'allyheal':{let best=null,bh=.95;for(const q of sphPeers(P.x,P.y,630)){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;if(Math.hypot(q.x-P.x,q.y-P.y)>630)continue;if(q.hp<bh){bh=q.hp;best=q}}
  if(best&&room&&(P.hp/S.mhp>bh)){room.emit('heal',{to:best.id,f:Math.min(.8,ab.f*S.healm)}).catch(()=>{});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:best.x,y2:best.y-20,c:'#7dff9a',t:.5,m:.5});pop(best.x,best.y-70,'Läkt','#7dff9a',0,'other');cntAdd('heals')}
  else heal(ab.f*S.healm);return}
 case 'tame':{const best=tameCandidate();
  if(best){if(best.hp/best.mhp>.6){msg('Skada djuret under 60 % liv först');return false}best.dead=1;if(best.cid){(Z.cs[best.cid]=Z.cs[best.cid]||{}).dead=Date.now()+60000;if(room)room.emit('mob',{z:Z.z,c:best.cid,k:1,x:0}).catch(()=>{})}
   hero.beast=best.t;hero.tamed=1;hero.useTamed=1;P.cp={k:'beast',t:best.t,x:best.x,y:best.y,acd:0};msg('Du tämjde '+MT[best.t].n.toLowerCase()+'!');dirty=1;return}
  if(hero.tamed&&hero.beast>=0){hero.useTamed=1;P.cp={k:'beast',t:hero.beast,x:P.x,y:P.y,acd:0};msg('Ditt tämjda djur är här');return}msg('Inget vilddjur i närheten');return false}
 case 'summon':P.cp={k:'imp',t:0,x:P.x,y:P.y,acd:0};fxAdd({k:'puff',x:P.x+30,y:P.y,c:'#c77dff',t:.6,m:.6});msg('En demon lyder dig');return}}
/* siktade range-spells: närmaste fiende vid en siktpunkt (inom r), för aimT-förmågor */
function nearPoint(t,r,range=Infinity){
 let best=null,bd=r;
 function consider(q,radius){
  if(q.dead||q.lk?.st)return;
  if(range!==Infinity&&Math.hypot(q.x-P.x,q.y-P.y)>=range+radius)return;
  const d=Math.hypot(q.x-t.x,q.y-t.y)-radius;
  if(d<bd&&losClear(P.x,P.y,q.x,q.y)){bd=d;best=q}
 }
 for(const m of sphMobs(t.x,t.y,r))consider(m,m.r);
 for(const q of sphPeers(t.x,t.y,r))if(enemyPeer(q))consider(q,14);
 return best;
}
/* aimT: markmål — förmågan träffar närmaste fiende vid siktpunkten; ingen där = misslyckat kast (ingen mana/cooldown) */
function aimedEnemy(ab,t){
 const home=!t||t.x===P.x&&t.y===P.y;
 return nearPoint(home?P:clampAim(ab,t.x,t.y),home?ab.range:130,ab.range);
}
function castAimTarget(ab,t){const best=aimedEnemy(ab,t);if(!best){msg('Inget mål där');return false}return castAb(ab,best)}
/* ---------- siktad normalattack: aim-läge på attack-knappen ---------- */
/* får normalattacken siktas just nu? Samma princip som padAimOk för spells: pågående
   cooldown / frys / bedövning / hopp = ingen aim — trycket går gamla vägen (atkHeld)
   i stället för att öppna ett siktläge. Mana/silence gäller inte normala attacker
   (de kostar ingen mana och tystas inte) — de blockerar bara spells. I 3D syns siktet
   */
function atkAimOk(){if(AIM)return false;if(!hero||P.dead>0||P.db.freeze||P.db.stun||P.leap)return false;if(typeof GM!=='undefined'&&GM.on)return false;if(cs().st==='m')return false;if(P.cd>0)return false;return true}
function atkAimStart(e){if(!atkAimOk())return false;try{bAtk.setPointerCapture(e.pointerId)}catch(_){}const r=bAtk.getBoundingClientRect();AIM={atk:1,id:e.pointerId,ox:r.left+r.width/2,oy:r.top+r.height/2,v:null,dragging:1,t:null};bAtk.classList.add('aiming');return true}
function atkAimStartKb(){if(!atkAimOk())return false;AIM={atk:1,kb:1,v:null,dragging:1,t:null};return true}
function atkPadAimStart(){if(!atkAimOk())return false;AIM={atk:1,btn:0,pad:1,v:null,dragging:1,t:null};bAtk.classList.add('aiming');return true}
function atkAimCancel(){if(!AIM||!AIM.atk)return;AIM=null;if(typeof bAtk!=='undefined'&&bAtk)bAtk.classList.remove('aiming')}
function atkAimFire(a){const c=cs();if(c.st==='m')return;if(typeof chan!=='undefined'&&chan)return;if(typeof CIN!=='undefined'&&CIN)return;if(P.roll)return;const ab={range:c.rng,cone:1};attack(aimReleaseT(ab,a))}/* center under karaktären = rakt framåt (attackens död zon) */
/* cone: riktningskona — förmågan kastas i siktets riktning (P.face sätts från siktpunkten, inget auto-sikte) */
function castCone(ab,t){const c=clampAim(ab,t.x,t.y);if(Math.hypot(c.x-P.x,c.y-P.y)>12)P.face=Math.atan2(c.y-P.y,c.x-P.x);P.lock=.35;return castAb(ab)}/* siktpunkt under karaktären: behåll P.face */
/* Rasförmågan borttagen 2026-12-16 (rensning; dold sedan v376). */
function applyDeb(m,k,dur,dps,src){if(m.dead||m.wb&&(k==='stun'||k==='freeze'||k==='fear'))return;m.db=m.db||{};m.db[k]={t:dur,dps:dps||0,tk:.5,src:src||''}}
function applyPDeb(k){if(P.dead>0||buffV('pimm')||buffV('immune')||rollImm()||CIN)return;const d={poison:[5,.025],burn:[3,.04],slow:[3,0],freeze:[1.2,0],silence:[3,0],stun:[1,0]}[k];if(!d)return;combatHit();stealthBreak('damage');P.db[k]={t:d[0],dps:d[1]*S.mhp,tk:.5};pop(P.x,P.y-84,DEBN[k],DEBC[k])}
function potion(){if(P.dead>0)return;if(hero.pots<=0){msg('Inga läkedrycker kvar');return}if(P.hp>=S.mhp){msg('Du har redan fullt liv');return}
 hero.pots--;P.hp=Math.min(S.mhp,P.hp+S.mhp*.45);fxAdd({k:'ring',x:P.x,y:P.y,r:50,c:'#ff4d4d',t:.4,m:.4});dirty=1}
function missCh(m){return Math.min(.2,Math.max(0,(m.lv-hero.lvl)*.02-((S&&S.hit)||0)))}
/* v190: monster som får stryk ropar in närliggande monster (bara vildmarken).
   CALLR=520: samma som aggro-jaktradien (js/4-system.js mobAI) — ett inkallat
   monster startar jakten innanför sin egen leash och vänder aldrig direkt hem;
   större än synradien 310, mindre än chase-radien 650 (v174). CALLMAX=3:
   ett läger har 4–6 monster, tre extra fördubblar striden utan svärm.
   CALLCD=12 s per monster, bara efter lyckat rop (≥1 inkallad). Kedja: ett
   inkallat monster (m.called) ropar aldrig — kedjedjup exakt 1. Eliter får
   kallas in men ropar aldrig själva. Boss/rare/världsboss/arenabot/docka/
   raid/torn ropas aldrig in och ropar aldrig. Ingen ändrad skada/HP — bara
   antalet monster i striden. */
const CALLR=520,CALLMAX=3,CALLCD=12000;
function callReinforce(m){
 if(!m||m.dead||m.called||m.el||m.boss||m.rare||m.wb||m.dummy||m.arb||m.tw||m.drAdd||m.urAdd||m.vm||m.raidb||m.raid2)return;
 if(!Z||WILD.indexOf(Z.z)<0||P.dead>0||safeAt(P.x,P.y))return;
 const now=performance.now();
 if(m.callT!=null&&now-m.callT<CALLCD)return;
 let near=[];
 for(const o of mobs){
  if(o===m||o.dead||o.aggro||o.called||o.boss||o.rare||o.wb||o.dummy||o.arb||o.tw||o.drAdd||o.urAdd||o.vm||o.raidb||o.raid2)continue;
  const d=Math.hypot(o.x-m.x,o.y-m.y);
  if(d<=CALLR)near.push([d,o]);
 }
 if(!near.length)return;
 near.sort((a,b)=>a[0]-b[0]);
 let n=0;
 for(const dd of near){if(n>=CALLMAX)break;const o=dd[1];o.aggro=1;o.called=1;n++}
 m.callT=now;
 pop(m.x,m.y-m.r*2-30,'Ropar på hjälp!','#ff8a5a');
 fxAdd({k:'ring',x:m.x,y:m.y,r:140,c:'#ff8a5a',t:.6,m:.6});
}
function hitMob(m,d,o){if(m.dead)return;o=o||{};if(!o.dot&&Math.random()<missCh(m)){pop(m.x,m.y-m.r*2+8,'Miss','#bbb',0,o.noMeter?'other':undefined);return}combatHit();P._atkHit=1;if(!o.dot&&!o.pet)stealthBreak('attack');const crit=!o.nocrit&&(buffV('crit')||Math.random()<S.crit);if(!o.dot)d*=(.85+Math.random()*.3);if(crit)d*=2;if(crit&&!o.dot){critFx(m,d)} /* Robin 2026-12-15: ingen hitstop vid krit — kändes som slowmotion */
 pop(m.x,m.y-m.r*2+8,Math.round(d)+(crit?'!':''),o.dot?'#d68aff':crit?'#ffd34d':'#ffffff',o.dot?0.7:0,o.noMeter?'other':undefined);for(let i=0;i<(crit?5:2);i++)fxAdd({k:'spark',x:m.x+(Math.random()-.5)*16,y:m.y-14,vx:(Math.random()-.5)*160,vy:-Math.random()*140,t:.35,m:.35,c:crit?'#ffd34d':'#fff3c0'});
 const w=hero.eq.vapen;if(w&&w.en&&!o.dot){if(w.en==='eld'&&Math.random()<.15)applyDeb(m,'burn',3,S.dmg*.2);if(w.en==='frost'&&Math.random()<.15)applyDeb(m,'slow',2);if(w.en==='liv')P.hp=Math.min(S.mhp,P.hp+d*.04)}
 dlogH(m,d,crit,o);legHit(m,d,crit,o);if(m.raidb){hitBoss(d,m);return}
 if(m.sh>0){const ab=Math.min(m.sh,d*.7);m.sh-=ab;d-=ab;if(m.sh<=0)pop(m.x,m.y-60,'Skölden bröts!','#7fd0ff',0,o.noMeter?'other':undefined)}m.hp-=d;m.myDmg+=d;m.hit=.12;m.aggro=1;shareDmg(m,d);if(hero.cls==='warlock'&&!o.pet)P.hp=Math.min(S.mhp,P.hp+d*.05);if(!m.wb&&!m.boss&&!o.dot){const a=Math.atan2(m.y-P.y,m.x-P.x);move(m,Math.cos(a)*7,Math.sin(a)*7,1)}if(m.hp<=0)kill(m);else callReinforce(m)}
function kill(m){if(m.dead)return;m.dead=1;gibs(m);splitMob(m);legKill(m);fxAdd({k:'puff',x:m.x,y:m.y,c:MT[m.t].col,t:.5,m:.5});
 if(m.cid){(Z.cs[m.cid]=Z.cs[m.cid]||{}).dead=Date.now()+respawnMs(m.cid);flushDmg();if(room)room.emit('mob',{z:Z.z,c:m.cid,k:1,x:Math.round(m.xp)}).catch(()=>{})}reward(m,0)}
function reward(m,shared){if(m.rewarded)return;m.rewarded=1;const lowShare=shared&&m.myDmg<m.mhp*.1;
 gainXp(Math.round(m.xp*(lowShare?.5:1)));hero.kills++;cntAdd('kills');gxBuf++;riftKill(m);evKill(m);bpXp(1);if(m.el&&!m.boss&&!m.rare&&Math.random()<.03){gainMat('orb',1);pop(m.x,m.y-50,'+1 orb','#ff8a1e')}questKill(m);
 const rk=ZREP[Z.z];if(rk)addRep(rk,m.wb?200:m.rare||m.boss?50:m.el?15:5);
 if(MT[m.t].beast&&Math.random()<.6){hero.mat.lader=(hero.mat.lader||0)+1;pop(m.x,m.y-40,'+1 läder','#c9f2a0');profUp('flan',1)}
 if(m.rare){cntAdd('rares');storyProg('rare')}if(m.wb){cntAdd('wb');gainMat('orb',3);msg('Jättedraken är besegrad! +3 orber')}
 if(m.wb||m.boss)bossFx(m.x,m.y,true);else if(m.el)bossFx(m.x,m.y,false);
 if(m.aff==='brinn'){fxAdd({k:'boom',x:m.x,y:m.y,r:90,t:.45,m:.45});if(Math.hypot(P.x-m.x,P.y-m.y)<90&&losClear(m.x,m.y,P.x,P.y))hurtP(m.dmg*1.2)}
 if(m.rg)riftDone();else if(m.boss&&isDung(Z.z)&&!(P.dm&&P.dm.rift))dungDone();
 const night=isNight()?.05:0;const n=m.wb?6:m.boss?5:m.rare?4:m.el?3:1,boost=(m.wb?.5:m.boss?.4:m.rare?.35:m.el?.15:0)+night+(P.dm&&P.dm.lvl?.02*P.dm.lvl:0);
 for(let i=0;i<n;i++){const j=()=>(Math.random()-.5)*(m.r*2+20);
  if(Math.random()<.65)loot.push({x:m.x+j(),y:m.y+j(),k:'guld',v:Math.max(1,Math.round((2+m.lv*3)*(.5+Math.random())*(m.wb?5:1)))});
  if(Math.random()<.1)loot.push({x:m.x+j(),y:m.y+j(),k:'dryck'});
  if(Math.random()<(m.el?.9:m.t>=3?.3:.14))loot.push({x:m.x+j(),y:m.y+j(),k:'sak',it:mkItem(m.lv,boost,hero.cls,undefined,!!(m.boss||m.wb))})}
 if(Math.random()<(m.wb?.2:m.rare||m.boss?.1:m.el?.06:.004))loot.push({x:m.x,y:m.y,k:'sak',it:mkPet(['drake','spokkatt','kraka'][Math.random()*3|0])});
 if(m.rare==='Krampus'&&Math.random()<.5)loot.push({x:m.x,y:m.y,k:'sak',it:Object.assign(mkItem(Math.max(10,hero.lvl),.99,null,'hjalm'),{b:'Spetshatt',n:'Tomteluva'})});
 if(m.rare==='Pumpkungen'&&Math.random()<.5)loot.push({x:m.x,y:m.y,k:'sak',it:Object.assign(mkItem(Math.max(10,hero.lvl),.99,null,'hjalm'),{b:'Hjälm',n:'Pumphuvudet'})});
 dirty=1}
let gxBuf=0;
function gainXp(x){x*=mentorXp()*(hero.race==='human'||hero.race==='bask'?1.1:1)*(S&&S.xpm||1)*(1+.01*Math.min(10,guildLv()))*(gData&&gData.up&&gData.up.alt?1.05:1);
 if(hero.lvl>=60)return;/* maxnivå: ingen paragon-XP längre */
 hero.xp+=x;while(hero.lvl<60&&hero.xp>=need(hero.lvl)){hero.xp-=need(hero.lvl);hero.lvl++;hero.sp+=5;recalc();P.hp=S.mhp;P.mp=S.mmp;fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});fxAdd({k:'ring',x:P.x,y:P.y,r:140,c:'#ffd66b',t:.8,m:.8});snd('lvl');msg('Nivå '+hero.lvl+'! +5 statpoäng');storyProg('lvl');save()}}
function addRep(k,v){const before=repLv(hero.rep[k]||0);hero.rep[k]=Math.min(99999,(hero.rep[k]||0)+v);const after=repLv(hero.rep[k]);if(after>before)msg(REP[k]+': '+REPL[after][1])}
function profUp(k,v){hero.prof[k]=Math.min(100,Math.round((hero.prof[k]+v)*10)/10)}
let slow=0,flash=0,bolts=[],AC=null;
function bossFx(x,y,big){flash=big?.9:.45; /* Robin 2026-12-15: ingen slowmotion vid boss/elitdöd — blixt/flash/ljud kvar */bolts=[];for(let i=0;i<(big?3:1);i++){const pts=[];const sx=x+(Math.random()-.5)*240,sy=y-520;for(let k=0;k<=10;k++){const t=k/10;pts.push([sx+(x-sx)*t+(Math.random()-.5)*36*(1-t),sy+(y-sy)*t])}bolts.push({pts,t:.55})}snd(big?'boss':'elite')}
/* Riddjur (Robin 2026-12-13): träff som ryttare kan ge DAZED — ramla av + 3 s slow 50 %, stjärnor.
   Chans 25 % + upp till 35 % extra efter skadans andel av maxliv (tak 60 %). Bara på marken
   (flygande riddjur kan inte dazeas — ingen falldöd), bara när skada faktiskt landar (sköld/dodge
   skyddar), immun 10 s efteråt. Till fots händer inget. Elementriddjur (admin) undantagna som förut. */
function mountDaze(dd){if(!P.mounted||dd<=0||ELEM(hero.mount)||flying())return;const now=performance.now();if(now<(P.dazeImm||0))return;
 const ch=.25+Math.min(.35,dd/Math.max(1,S.mhp)*2);if(Math.random()>=ch)return;
 P.mounted=false;P.dazeImm=now+10000;P.db.dazed={t:3,dps:0,tk:.5};
 pop(P.x,P.y-84,'Dazed!','#ffd34d');msg('Dazed! Du ramlade av riddjuret');fxAdd({k:'ring',x:P.x,y:P.y-30,r:34,c:'#ffd34d',t:.6,m:.6});try{snd('hurt')}catch(e){}landSafe()}
function hurtP(d,pvp,src,dot){P._hurtLanded=false;if(P.dead>0||CIN)return 0;
 if(buffV('immune')){if(d>0&&!P.god)pop(P.x,P.y-54,'Immune','#ffe9a0');return 0}
 if(P.god)return 0;if(!dot){const pm=parryMul(pvp);if(!pm)return 0;d*=pm}if(!dot&&rollImm()){const nw=performance.now();if(nw-(P._undT||0)>250){P._undT=nw;fxMark(P,'dodge');pop(P.x,P.y-52,'Undvek!','#9fd8ff');try{snd('swing')}catch(e){}}return 0}P.lastAct=performance.now();if(P.em)P.em=null;
 if(!dot&&(buffV('dodge')||Math.random()<S.dodge)){fxMark(P,'dodge');pop(P.x,P.y-52,'Undvek','#bfe8ff');return 0}
 combatHit();stealthBreak('damage');
 let dd=d*(dot?1:(1-S.def/(S.def+60)))*(.85+Math.random()*.3); /* DoT-tickar går förbi försvar (redan takade + PvP-motstånd nedan), annars dubbelminskning = verkningslös DoT */if(!dot&&S.block&&Math.random()<S.block){dd*=.5;fxMark(P,'block');pop(P.x,P.y-64,'Blockerat','#d9d9d9')}
 if(pvp)dd*=pvpResMul(S.res);P._hurtLanded=dd>0;const dr=buffV('dr');if(dr)dd*=dr;const df=buffV('def');if(df)dd/=df;
 const shield=buffV('absorb');
 if(shield>0&&dd>0){
  const used=Math.min(shield,dd);
  P.buffs.absorb.v-=used;dd-=used;
  if(P.buffs.absorb.v<=0)delete P.buffs.absorb;
  pop(P.x,P.y-54,'Absorberat '+Math.ceil(used),'#ffe9a0'); /* Robin 2026-12-12: alltid Absorberat X, aldrig Immune vid sköld */
  if(dd===0)return 0;
 }
 if(P.duel&&pvp&&src===P.duel.with&&P.hp-dd<=1){P.hp=1;duelLost();return 0}
 mountDaze(dd);P.hp-=dd;dlogT(dd,pvp);P.hurt=.2;pop(P.x,P.y-52,'-'+(dd>0?Math.max(1,Math.round(dd)):0)+' HP','#ff3a3a');snd('hurt');
 if(P.hp<=0){const cape=hero.eq.mantel;if(cape&&cape.imm&&performance.now()>P.immCd){P.immCd=performance.now()+300000;P.hp=S.mhp*.35;fxAdd({k:'ring',x:P.x,y:P.y,r:120,c:'#e7a6ff',t:.9,m:.9});msg('Odödlighetens mantel räddade dig!');return 0}die(pvp);return 1}return 0}
function die(pvp){stealthBreak('death');P.hp=0;P.dead=3;P.pvpDeath=!!pvp;P.db={};P.cp=null;cancelChan();cntAdd('deaths');let lost=0;if(!pvp&&Z.z!=='raid'&&!isDung(Z.z)){lost=Math.floor(hero.gold*.1);hero.gold-=lost}msg(pvp?'Du blev besegrad':'Du har fallit'+(lost?' och tappat '+lost+' guld':''));dirty=1}
function respawn(){P.dead=0;if(Z.z==='bg'){const b=Z.base[hash(bgTeam())%2?'h':'a'];P.x=b.x;P.y=b.y}else if(Z.z==='helv'&&P.pvpDeath)travel('stad');else{P.x=Z.sx;P.y=Z.sy}P.hp=S.mhp;P.mp=S.mmp;mobs=mobs.filter(m=>m.cid||m.ev);poolClear('shots',shots); /* Robin 2026-12-13: Mal'Zareth/demonerna försvinner inte när spelaren dör */0;save()}
function bagAdd(it){if(hero.bag.length>=BAG)return false;hero.bag.push(it);collect(it);return true}
function collect(it){if(!it||it.s==='pet'||it.s==='ring')return;const k=it.s+'|'+it.b+'|'+it.r;if(!hero.coll.includes(k)){hero.coll.push(k);if(hero.coll.length>400)hero.coll.shift()}}
function pick(l){if(l.k==='guld'){l.v=Math.round(l.v*goldMul());hero.gold+=l.v;pop(l.x,l.y-20,'+'+l.v+' guld','#f2d04a');snd('coin')}
 else if(l.k==='dryck'){hero.pots++;pop(l.x,l.y-20,'Läkedryck','#ff7b7b')}
 else{if(!bagAdd(l.it)){if(performance.now()-fullMsg>4000){fullMsg=performance.now();msg('Väskan är full')}return false}pop(l.x,l.y-30,l.it.n,RAR[l.it.r].c);if(l.it.r>=2)msg('Hittade: '+l.it.n);if(pnlK==='inv')renderPnl()}
 dirty=1;return true}

/* =================== travel, gathering, world objects =================== */
function travel(to,o){o=o||{};v10Travel(to);const from=Z&&Z.z;
 if(isRaidZ(to)){if(from!==to||!raidInst||raidInst.z!==to){raidInst={z:to,id:raidInstId(to)};try{msg((ZN[to]||to)+' · egen instans '+raidInst.id.split('#')[1]+(P.party?' · partyt hamnar i samma':' · solo'))}catch(e){}}}else raidInst=null;
 try{window.__ri=raidInst}catch(e){}
 if(isDung(to)&&!isDung(from)&&!P.dm)P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};if(!isDung(to)&&P.dm&&!o.keepDm)P.dm=null;
 Z=getZone(to);P.vaultArrival=null;P.x=o.x||Z.sx;P.y=o.y||Z.sy;if(to==='bg'){const b=Z.base[FA(hero.race)];P.x=b.x;P.y=b.y}
 P.skid=null;P.auto=null;P.roll=null;P.leap=null;P.lh=0;GZ=[];TRAIL=[];P.px=P.x;P.py=P.y;if(P.cp){P.cp.x=P.x;P.cp.y=P.y}mobs=[];poolClear('shots',shots);loot=[];poolClear('fx',fx);poolClear('txt',txt);P.town=null;portalCd=1.2;cancelChan();closePnl();
 if(to==='raid'){lastK=null;aoeSeen.clear();remoteB=null;B.init=0;B.st=0;leaderNow=false;BM.dead=1}
 if(to==='bg'){bgLast=null}
 if(to==='helv')fortTax();
 storyProg('zone');hud(true);resize()}
function cancelChan(){chan=null}
function startGather(n){const pk=n.ore?'gruv':'ort',req=NEEDP[n.tier];if(hero.prof[pk]<req){msg('Kräver '+(n.ore?'gruvdrift':'örtkunskap')+' '+req);return}chan={k:'node',n,t:1.3,m:1.3,x:P.x,y:P.y}}
function finishGather(n){const pk=n.ore?'gruv':'ort',req=NEEDP[n.tier],sk=hero.prof[pk];const amt=1+(Math.random()*2|0)+(sk>req+30?1:0);gainMat(n.m,amt);
 const gain=sk<req+40?1:.3;profUp(pk,gain);n.cd=performance.now()+90000;pop(n.x,n.y-30,'+'+amt+' '+MATN[n.m],'#c9f2a0');gainXp(3+n.tier*4);cntAdd('gather');
 if(n.ore&&Math.random()<.12){const gk=Object.keys(GEMS)[Math.random()*4|0];gainMat(gk,1);pop(n.x,n.y-50,'+1 '+GEMS[gk].n,GEMS[gk].c);profUp('juvel',.5)}dirty=1}
function gainMat(k,v){hero.mat[k]=(hero.mat[k]||0)+v;questMat(k,v)}
function startFish(f){chan={k:'fish',f,t:3,m:3,x:P.x,y:P.y};if(f)try{f.bb=fishBobber()}catch(e){}}
function finishFish(f){const ok=Math.random()<.55+hero.prof.fiske/250;f.cd=performance.now()+20000;cntAdd('fish');profUp('fiske',ok?1:.4);if(!ok){pop(P.x,P.y-60,'Den slank undan','#8fd0ff');return}gainMat(f.f,1);pop(P.x,P.y-60,'+1 '+MATN[f.f],'#8fd0ff');gainXp(6);dirty=1}
function openChest(c){if(hero.ch.includes(c.id))return;hero.ch.push(c.id);cntAdd('chests');const g2=Math.round(c.lv*20*(.7+Math.random()*.6));hero.gold+=g2;pop(c.x,c.y-40,'+'+g2+' guld','#f2d04a');
 const it=mkItem(c.lv,.3,hero.cls);if(!bagAdd(it))loot.push({x:c.x,y:c.y+30,k:'sak',it});else msg('Kistan innehöll: '+it.n);if(Math.random()<.1)loot.push({x:c.x,y:c.y+30,k:'sak',it:mkPet(['drake','spokkatt','kraka'][Math.random()*3|0])});fxAdd({k:'ring',x:c.x,y:c.y,r:60,c:'#f2d04a',t:.6,m:.6});snd('coin');dirty=1}
function wpTravel(w){if(!hero.wps.includes(w.id))return;const zone=getZone(w.z);const wp=zone.wps.find(x=>x.id===w.id);if(!wp)return;travel(w.z,{x:wp.x+40,y:wp.y+30})}
/* =================== quests, story, daily, reputation =================== */
function questKill(m){for(const id in hero.qa){const q=Q.find(x=>x.id===id);if(!q||q.z!==Z.z)continue;if((q.ty==='kill'&&q.t===m.t)||q.ty==='killz'||(q.ty==='rare'&&m.rare))hero.qa[id]=Math.min(q.c,hero.qa[id]+1)}storyProg('kill',m)}
function questMat(k,v){for(const id in hero.qa){const q=Q.find(x=>x.id===id);if(q&&q.ty==='mat'&&q.t===k&&Z&&q.z===Z.z)hero.qa[id]=Math.min(q.c,hero.qa[id]+v)}}
function questDone(q){const lvl=q.lv||Math.max(hero.lvl,ZLV[q.z]?ZLV[q.z][0]:1);delete hero.qa[q.id];if(!hero.qd.includes(q.id))hero.qd.push(q.id);gainXp(Math.round(need(Math.min(59,lvl))*.14));const g2=lvl*12;hero.gold+=g2;addRep(ZREP[q.z]||'vakt',250);cntAdd('quests');bpXp(20);
 const last=q.ch>=24;if(last||Math.random()<.35){const it=mkItem(lvl,last?.6:.2,hero.cls);if(bagAdd(it))msg('Du fick: '+it.n)}if(last){gainMat('orb',1);msg('🏆 '+ZN[q.z]+' klart — du är zonens väktare! +1 legendarisk orb')}
 msg('Uppdrag klart: '+q.n+' · +'+g2+' guld');snd('lvl');dirty=1}
function storyProg(ev,m){const s=STORY[hero.story];if(!s||s.ty==='done')return;let p=hero.sb;
 if(s.ty==='killz'&&ev==='kill'&&Z.z===s.z)p++;else if(s.ty==='kill'&&ev==='kill'&&m&&m.t===s.t)p++;else if(s.ty==='lvl'&&hero.lvl>=s.c)p=s.c;else if(s.ty==='dung'&&ev==='dung')p++;else if(s.ty==='rare'&&ev==='rare')p++;else if(s.ty==='zone'&&Z&&Z.z===s.z)p=1;else if(s.ty==='raid'&&ev==='raid')p++;
 if(p!==hero.sb){hero.sb=Math.min(s.c,p);if(hero.sb>=s.c)msg('Berättelsen: gå tillbaka till Ilvara')}}
function ensureDaily(){const d=dayKey(),w=weekKey();const pick=(n,len,seed)=>{const a=[];let s=hash(seed);while(a.length<n){const v=s%len;if(!a.includes(v))a.push(v);s=hash(s+'x')}return a};
 if(!hero.dq||hero.dq.d!==d){hero.dq={d,ix:pick(3,DAILY.length,d+hero.id),b:Object.assign({},hero.cnt),done:[]};hero.dq.b.pvpk=hero.pvpk||0}
 if(!hero.wq||hero.wq.d!==w){hero.wq={d:w,ix:pick(2,WEEKLY.length,w+hero.id),b:Object.assign({},hero.cnt),done:[]};hero.wq.b.pvpk=hero.pvpk||0}}
const qProg=(q,o,k)=>{const base=k==='pvpk'?(o.b.pvpk||0):(o.b[k]||0);const now=k==='pvpk'?hero.pvpk:(hero.cnt[k]||0);return Math.max(0,now-(k==='pvpk'?(o.b.pvpkH||o.b.pvpk||0):base))};

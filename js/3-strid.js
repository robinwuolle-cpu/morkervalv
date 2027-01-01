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
 const mult=P.stealth?2:1;actBreak();P.mp-=c.sc;P.scd=(ab?ab.cd:.9)*S.cdm;if(ab&&ab.cone){const tp=tg||aimDefault(ab);P.face=Math.atan2(tp.y-P.y,tp.x-P.x);P.lock=.35}else aim(500);P.swing=.3;P.swc++;snd('cast');const D=dmgNow()*S.abm;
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
function atkAimFire(a){const c=cs();if(c.st==='m')return;if(typeof chan!=='undefined'&&chan)return;if(typeof CIN!=='undefined'&&CIN)return;if(P.roll)return;const ab={range:c.rng},v=a.v||a.lv,t=v?clampAim(ab,P.x+v.x*ab.range,P.y+v.y*ab.range):aimDefault(ab);attack(t)}
/* cone: riktningskona — förmågan kastas i siktets riktning (P.face sätts från siktpunkten, inget auto-sikte) */
function castCone(ab,t){const c=clampAim(ab,t.x,t.y);P.face=Math.atan2(c.y-P.y,c.x-P.x);P.lock=.35;return castAb(ab)}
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
/* =================== input =================== */
const keys=new Set();let joy=null,atkHeld=0,atkPtr=null;
/* v211 · typing() ignorerar inputs som inte syns: efter stängning av en panel (B/Escape/✕) kunde fokus stanna kvar
   i en sökruta inne i den nu dolda panelen — activeElement var fortfarande INPUT så typing() var true för alltid
   och nästa B-tryck svaldes av huvudhanterarens early return (väskan öppnades aldrig igen förrän man klickade
   någonstans). Dolda element har inga client-rects (.panel[hidden]{display:none}), så synliga fält (chatten,
   namnfältet) påverkas inte. Samma fälla slog ut ALLA enkel-tangenter (P/C/L/U/m.fl.) — de delar typing(). */
const typing=()=>{const a=document.activeElement;return!!(a&&(a.tagName==='INPUT'||a.tagName==='SELECT')&&a.isConnected&&a.getClientRects().length)};
addEventListener('keydown',e=>{if(!hero||typing())return;const k=e.key.toLowerCase();keys.add(k);
 if(k==='j'&&!e.repeat&&!atkAimStartKb())atkHeld=1;if(k===' ')e.preventDefault();if(GM.on)return;if(k==='q'||k==='1')aimMouse(0);if(k==='2')aimMouse(1);if(k==='3')aimMouse(2);if(k==='4')aimMouse(3);if(k==='5')aimMouse(4);if(k==='e'||k==='h')potion();if(k==='i'||k==='b')toggleInv();if(k==='o')openPnl('soc');if(k==='f')doAct();if(k==='x')toggleMount();if(k==='g')toggleForm();if(k==='shift')roll();if(k==='v')openPnl('emo');if(k==='escape'&&PHOTO)setPhoto(false);if(k==='m')openPnl('map');if(k==='enter'){e.preventDefault();openChat()}if(k==='escape'){if(AIM&&AIM.atk&&AIM.kb)atkAimCancel();closePnl()}});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys.delete(k);if(k==='j'){if(AIM&&AIM.atk&&AIM.kb){const a=AIM;AIM=null;atkAimFire(a)}atkHeld=0}});
/* v215 · B/I stänger väskan ALLTID (Robins buggrapport 22:00: varken B eller ✕ stängde live):
   B/I-grenen körs nu före fokus-grinden — väskan stängs oavsett var fokus ligger, även i chatten
   (bevisat live i headless Chrome: med chatten fokuserad skrevs 'b' i chatten och väskan blev kvar).
   När väskan är stängd gör lyssnaren inget, så 'b' skrivs som vanligt i chatten. ✕-klicket slogs
   dessutom ut av uppdateringsrutan #updBox (helskärms-overlay, z-index 80) som dyker upp vid varje
   versionsbyte och snor alla klick — se index.html: #updBox har nu pointer-events:none (dialogen
   .updIn har auto). Känd tradeoff: med väskan öppen stänger 'b'/'i' väskan i stället för att skrivas
   i chatten. Escape stänger här också vilken panel som helst när fokus är inne i den. */
addEventListener('keydown',e=>{if(!hero||GM.on)return;const k=e.key.toLowerCase();
 if((k==='b'||k==='i')&&!e.ctrlKey&&!e.metaKey&&pnlK==='inv'){e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();closePnl();return}
 if(!pnl||pnl.hidden||!pnl.contains(document.activeElement))return;
 if(k==='escape'){e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();closePnl()}},true);
addEventListener('blur',()=>{keys.clear();atkHeld=0;joy=null;atkAimCancel()});
cv.addEventListener('pointerdown',e=>{if(!hero||GM.on)return;e.preventDefault();if(!joy&&tapLoot(e))return;if(e.clientX<innerWidth*.45&&!joy)joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,dx:0,dy:0};else if(atkPtr===null){atkPtr=e.pointerId;atkHeld=1}});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const d=Math.hypot(dx,dy);if(d>56){dx*=56/d;dy*=56/d}joy.dx=dx;joy.dy=dy}});
const endPtr=e=>{if(joy&&e.pointerId===joy.id)joy=null;if(e.pointerId===atkPtr){atkPtr=null;atkHeld=0}};
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);cv.addEventListener('contextmenu',e=>e.preventDefault());
const bAtk=$('#bAtk');
bAtk.addEventListener('pointerdown',e=>{e.preventDefault();if(typeof FG!=='undefined'&&FG&&!(typeof hrKickAvail==='function'&&hrKickAvail())){reelHeld=true;bAtk.classList.add('on');return}if(atkPress())return;if(atkAimStart(e))return;atkHeld=1;bAtk.classList.add('on')});
bAtk.addEventListener('pointermove',e=>{if(!AIM||!AIM.atk||AIM.id!==e.pointerId)return;let dx=e.clientX-AIM.ox,dy=e.clientY-AIM.oy;const d=Math.hypot(dx,dy);if(d<12){AIM.v=null;return}const f=Math.min(1,d/90);AIM.v={x:dx/d*f,y:dy/d*f}});
for(const ev of ['pointerup','pointercancel','pointerleave'])bAtk.addEventListener(ev,e=>{if(AIM&&AIM.atk&&AIM.id===e.pointerId){const a=AIM;AIM=null;bAtk.classList.remove('aiming');if(ev==='pointerup')atkAimFire(a);return}atkHeld=0;if(typeof reelHeld!=='undefined')reelHeld=false;bAtk.classList.remove('on')});
/* attack-knappen blir interaktionsknapp när något går att interagera med (fiske, vein, avbryt ...) —
   samma tryck som på attack-knappen utför då interaktionen i stället för ett anfall, och den gamla
   pill-knappen (#act) visas inte längre. Avbryt (raid) har företräde framför övriga interaktioner. */
const atkSVG=bAtk.innerHTML;let ATKMODE='atk',atkModeCur='',atkLabCur='';
const ATKICON={fish:'🎣',npc:'💬',door:'🚪',chest:'📦',wp:'🌀',peer:'👤',fort:'🏰',mon:'👋',v10:'✦'};
function atkIconFor(a){if(!a)return'';if(a.k==='node')return a.n&&a.n.ore?'⛏️':'🌿';if(a.k==='fish')return'🎣';if(a.k==='reel')return'🎣';
 if(a.k==='st'){const s=a.s||{};return{gmp:'🌀',ah:'🏪',vendor:'🏪',smith:'⚒️',alch:'⚗️',bank:'🏦',barber:'💇',kock:'🍳',juvel:'💎',fortr:'🔮',story:'💬',board:'📜',qm:'🎖️',pvpv:'⚔️',wp:'🌀',qg:'📜',dmaster:'🌀',raidd:'⚙️',tomte:'🎅'}[s.k]||'🏪'}
 if(a.k==='v10'){const l=a.l||'';if(l.indexOf('Tänd facklan')===0)return'🔥';if(l.indexOf('Undersök runstenen')===0)return'🗿';if(l.indexOf('Svårighetsgrad')===0)return'⚙️';return'✦'}
 return ATKICON[a.k]||'✦'}
/* avbryt är redo: bossen kastar, du är nära nog och avbryt är inte på cooldown */
function hrKickAvail(){try{if(typeof hrInZ!=='function'||typeof hrState!=='function'||!hrInZ())return false;const h=hrState();if(!h||!h.c)return false;if((typeof hrKcd!=='undefined'?hrKcd:0)>0)return false;if(P.dead>0)return false;const b=typeof hrCastPos==='function'?hrCastPos(h.c):null;return!!(b&&Math.hypot(b.x-P.x,b.y-P.y)<=520)}catch(e){return false}}
function atkIsAtk(){return ATKMODE==='atk'}
/* ett tryck på attack-knappen: true = trycket gick till interaktionen, false = vanligt anfall */
function atkPress(){if(typeof skipCin==='function'&&skipCin())return true;if(ATKMODE==='act'){doAct();return true}if(ATKMODE==='kick'){if(typeof hrKick==='function')hrKick();return true}return false}
function updAtkBtn(){if(!hero||!bAtk)return;let mode='atk',lab='',ico='';
 /* under CIN (zontext/bossdialog) blir attack-knappen skip-knapp: samma tryck som
    skippar via atkPress() visar ⏭ + "Hoppa över" i stället för svärdet */
 if(typeof CIN!=='undefined'&&CIN){mode='skip';lab='Hoppa över';ico='⏭'}else if(hrKickAvail()){mode='kick';lab='AVBRYT';ico='✋'}else if(ACT){mode='act';lab=ACT.l||'';ico=atkIconFor(ACT)}
 actB.hidden=true;/* pillen ersätts av attack-knappen */
 if(mode===atkModeCur&&lab===atkLabCur)return;atkModeCur=mode;atkLabCur=lab;if(mode!=='skip')ATKMODE=mode;
 if(mode==='atk'){bAtk.classList.remove('iact','ikick');bAtk.innerHTML=atkSVG;bAtk.setAttribute('aria-label','Attack');bAtk.title='Attack';if(typeof KBK!=='undefined')KBK.bAtk='H-klick'}
 else{bAtk.classList.add(mode==='kick'?'ikick':'iact');bAtk.classList.remove(mode==='kick'?'iact':'ikick');
  bAtk.replaceChildren(el('span',{className:'ai',textContent:ico}),el('span',{className:'al',textContent:lab}));
  bAtk.setAttribute('aria-label',lab);bAtk.title=lab;if(typeof KBK!=='undefined')KBK.bAtk=mode==='kick'?'6':mode==='skip'?'A':'F'}}
$('#bPot').addEventListener('pointerdown',e=>{e.preventDefault();potion()});
$('#bBag').addEventListener('click',()=>toggleInv());$('#bSoc').addEventListener('click',()=>pnlK==='soc'?closePnl():openPnl('soc'));$('#bMap').addEventListener('click',()=>pnlK==='map'?closePnl():openPnl('map'));

/* context action (button at the top) */
const actB=$('#act');let ACT=null,actK='';
const STL={gmp:'Kartportalen · GM-världar',ah:'Öppna auktionshuset',bank:'Öppna banken',smith:'Smedjan',alch:'Brygga hos alkemisten',vendor:'Handla hos handlaren',pvpv:'Gladiatormästaren',barber:'Barberaren och transmog',kock:'Laga mat hos kocken',juvel:'Juveleraren',fortr:'Förtrollerskan',story:'Prata med Ilvara',board:'Dagliga uppdrag',qm:'Kvartermästaren',dmaster:'Valvets djup och Mytisk+',wp:'Använd waypointstenen',tomte:'Prata med Tomten',qg:'Uppdrag',raidd:'Raidens svårighetsgrad'};
/* fiske vid vatten utan utplacerat fiskeställe: står du på en landruta intill en
   vattenruta (M===3) skapas ett fiskeställe på strandrutan där du står — samma
   minispel, samma cooldown (20 s per ställe, sätts i fishEnd) och samma fångst
   per zon som generatorns ställen (trask=ål, stad=gädda, annars djuphavsfisk).
   Stället återanvänds så länge du står kvar (samma ruta) och ritas som de andra
   (drawFishSpot). Zoner utan vatten (dungeons, interiörer, raid, frost, oken,
   aska, helv, himmel) får inget — där finns inga vattenrutor att stå intill. */
function wildFish(now){
 if(!Z||!Z.M)return null;
 const tx=Math.floor(P.x/T),ty=Math.floor(P.y/T),dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 let shore=null,maxD=55;
 /* fiske fritt längs vattnet: står du på en strandruta (land intill vatten, även
    diagonalt) fiskar du där du står — inte vid närmaste utplacerade orb */
 if(at(tx,ty)===0){for(const [dx,dy] of dirs)if(at(tx+dx,ty+dy)===3){shore=[tx,ty];break}}
 if(!shore){
  /* vadar i vattnet: närmaste landruta intill vatten inom räckhåll (120 px) */
  if(at(tx,ty)!==3)return null;
  let best=null,bd=1e9;
  for(let y=ty-4;y<=ty+4;y++)for(let x=tx-4;x<=tx+4;x++){
   if(at(x,y)!==0)continue;
   let w=false;for(const [dx,dy] of dirs)if(at(x+dx,y+dy)===3){w=true;break}
   if(!w)continue;
   const d=Math.hypot((x+.5)*T-P.x,(y+.5)*T-P.y);
   if(d<bd){bd=d;best=[x,y]}
  }
  if(!best||bd>120)return null;
  shore=best;maxD=120;
 }
 const sx=(shore[0]+.5)*T,sy=(shore[1]+.5)*T;
 /* återanvänd ett ställe som redan finns på samma ruta (utplacerat eller vilt) */
 for(const f of Z.fish)if(Math.hypot(f.x-sx,f.y-sy)<30)return now>=f.cd&&Math.hypot(f.x-P.x,f.y-P.y)<maxD?f:null;
 const f={x:sx,y:sy,f:Z.z==='trask'?'al':(Z.z==='stad'||Z.z==='lindbyn')?'gadda':'djupfisk',cd:0}; /* Lindbyns damm ger gädda (Ylvas brygd) */
 Z.fish.push(f);
 return Math.hypot(f.x-P.x,f.y-P.y)<maxD?f:null;
}
/* under fiskespelet (FG) blir attack-knappen "Håll in" — håll inne för att bromsa kroken i det gröna fältet; annars skulle A starta om kastet i stället för att hålla kvar */
function findAct(){if(P.dead>0||chan)return null;if(typeof FG!=='undefined'&&FG&&FG.f)return{k:'reel',l:'Håll in'};const now=performance.now();if(Z.mon&&Math.hypot(Z.mon.x-P.x,Z.mon.y-P.y)<130)return{k:'mon',l:'Salutera monumentet'};if(P.boat)return{k:'boatOff',l:'Gå iland'};{const b=typeof boatNear==='function'?boatNear():null;if(b)return{k:'boat',l:'Gå ombord på '+BOAT_ROUTES[b.i].n}}{const a10=act10();if(a10)return a10}
 if(Z.doors)for(const d of sphStatic(Z.doors,P.x,P.y,52))if(Math.hypot(d.x-P.x,d.y-P.y)<52)return{k:'door',d,l:d.l};
 for(const s of sphStatic(Z.st,P.x,P.y,70))if(Math.hypot(s.x-P.x,s.y-P.y)<70)return{k:'st',s,l:s.k==='qg'?'Uppdrag hos '+s.n:STL[s.k]};
 for(const w of sphStatic(Z.wps,P.x,P.y,60))if(Math.hypot(w.x-P.x,w.y-P.y)<60)return{k:'wp',l:'Använd waypointen'};
 for(const c of sphStatic(Z.chests,P.x,P.y,55))if(!hero.ch.includes(c.id)&&Math.hypot(c.x-P.x,c.y-P.y)<55)return{k:'chest',c,l:'Öppna den dolda kistan'};
 /* vildfiske först: vid en strand fiskar du där du står (stället skapas på din
    ruta) — utplacerade orbar används bara som fallback när vildfiske inte triggar */
 {const wf=wildFish(now);if(wf)return{k:'fish',f:wf,l:'Fiska'}}
 for(const f of sphStatic(Z.fish,P.x,P.y,55))if(now>=f.cd&&Math.hypot(f.x-P.x,f.y-P.y)<55)return{k:'fish',f,l:'Fiska'};
 for(const n of sphStatic(Z.npcs,P.x,P.y,60))if(!npcAsleep(n)&&Math.hypot(n.x-P.x,n.y-P.y)<60)return{k:'npc',n,l:'Prata med '+n.n};
 for(const n of sphStatic(Z.nodes,P.x,P.y,40))if(now>=n.cd&&Math.hypot(n.x-P.x,n.y-P.y)<40)return{k:'node',n,l:(n.ore?'Bryt ':'Plocka ')+MATN[n.m].toLowerCase()};
 for(const p of sphStatic(Z.plots,P.x,P.y,55))if(p.seller&&Math.hypot(p.x-P.x,p.y-P.y)<55)return{k:'plot',p,l:'Titta i '+p.sn+'s stånd'};
 if(Z.fort&&Math.hypot(Z.fort.x-P.x,Z.fort.y-P.y)<130)return{k:'fort',l:hero.guild?'Erövra Askfortet':'Askfortet (kräver klan)'};
 let bq=null,bd=95;for(const q of sphPeers(P.x,P.y,95)){if(q.z!==Z.z||q.dead||q.dummy||q.bot||stealthHiddenPeer(q))continue;const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;bq=q}}
 if(bq)return{k:'peer',q:bq,l:bq.n+' · alternativ'};return null}
function doAct(){if(typeof PV!=='undefined'&&PV.on)return; /* hinderbanan: inget interact (Space hoppar) */const a=ACT;if(!a)return;if(a.k==='mon'){salute();return}if(a.k==='v10'){a.f();return}if(a.k==='st'){if(a.s.k==='qg')qgZone=a.s.zq;openPnl(a.s.k)}else if(a.k==='node')startGather(a.n);else if(a.k==='fish')startFish(a.f);else if(a.k==='reel'){/* håll in via knapp/A/mellanslag (reelHeld) — inget tryck här */}else if(a.k==='chest')openChest(a.c);else if(a.k==='wp')openPnl('wp');
 else if(a.k==='peer'){plrSel=a.q.id;openPnl('plr')}else if(a.k==='npc')npcSay(a.n,performance.now());else if(a.k==='plot'){ahSeller=a.p.seller;ahTab='kop';openPnl('ah')}else if(a.k==='fort')fortStart();else if(a.k==='door')useDoor(a.d);else if(a.k==='boat'){if(typeof boardBoat==='function')boardBoat()}else if(a.k==='boatOff'){if(typeof disembarkBoat==='function')disembarkBoat()}}
actB.addEventListener('click',doAct);
let qgZone='aska',plrSel=null,ahSeller='';

/* =================== panels =================== */
const pnl=$('#pnl'),pnlB=$('#pnlB');let pnlK=null,sel=null,invTab='eq',ahTab='kop',ahSlot='alla',smTab='smide',barbTab='ut',socTab='van',bankTab='bank',topTab='l';let bagF=Math.PI/2,bagDrag=null;
function openPnl(k){pnlK=k;sel=null;if(k==='barber')barbAp=null;pnl.hidden=false;renderPnl()}
function closePnl(){if(pnlK==='trade'&&TR)tradeCancel(true);if(pnlK==='ah')ahSeller='';if(pnl&&document.activeElement&&pnl.contains(document.activeElement))document.activeElement.blur();pnlK=null;pnl.hidden=true}
function toggleInv(){if(pnlK==='inv')closePnl();else openPnl('inv')}
$('#pnlX').addEventListener('click',closePnl);
const iname=it=>it.n+(it.lp?' '+'★'.repeat(it.lp):'')+(it.up?' +'+it.up:'');
function statLines(it){return['dmg','def','hp','mp','res','crit','block','hit','dodge'].filter(k=>itemStat(it,k)).map(k=>'+'+itemStat(it,k)+(PCT.includes(k)?' % ':' ')+STN[k])}
/* v206 · symbol per föremålstyp i väskcellerna (Robin 21:07): hjälm/skor/svärd osv. */
const ITSYM={hjalm:'🪖',axlar:'🎽',mantel:'🧥',rustning:'🛡️',handskar:'🧤',stovlar:'👢',ring:'💍',skold:'🛡️',pet:'🐾',dolk2:'🗡️'};
const ITWSYM={Svärd:'⚔️',Yxa:'🪓',Klubba:'🔨',Dolk:'🗡️',Båge:'🏹',Stav:'🪄',Glaiv:'🌀'};
const itSym=it=>it.s==='vapen'?(ITWSYM[it.b]||'⚔️'):(ITSYM[it.s]||'');
function cell(it,label,onSel,off){const b=el('button',{type:'button',className:'cell'+(sel&&it&&sel.id===it.id?' sel':'')+(off?' off':'')});
 if(it){b.append(itemIconEl(it,40),el('span',{className:'cellBase',textContent:it.b+(it.up?' +'+it.up:''),style:'font-weight:700;color:'+RAR[it.r].c}),el('small',{className:'cellStat',textContent:it.s==='pet'?it.n:statLines(it)[0]||''}));if(label)b.append(el('small',{className:'slotLab',textContent:label}));if(it.lk)b.append(el('span',{className:'lkd',textContent:'🔒'}));if(isUpg(it))b.append(el('span',{className:'upg',textContent:'▲',title:'Bättre än det du bär'}));b.style.borderColor=RAR[it.r].c+'88';b.onclick=()=>{sel=it;if(onSel)onSel(it);renderPnl()}}
 else{b.append(el('small',{className:'slotLab',textContent:label||''}));b.disabled=true}return b}
function bagGrid(onSel,mark,list,size){list=list||hero.bag;size=size||BAG;const cells=[];for(let i=0;i<size;i++)cells.push(cell(list[i],'',onSel,mark&&list[i]&&mark(list[i])));return el('div',{className:'grid bag'},...cells)}
function tabs(cur,list,set){return el('div',{className:'tabs'},...list.map(([k,l])=>el('button',{type:'button',textContent:l,ariaPressed:String(cur===k),on:()=>{set(k);sel=null;renderPnl()}})))}
function kv(pairs){return el('div',{className:'kv'},...pairs.flatMap(([a,b])=>[el('span',{textContent:a}),el('span',{textContent:String(b)})]))}
const Bt=(t,on,cls,dis)=>el('button',{className:'btn'+(cls?' '+cls:''),type:'button',textContent:t,on,disabled:!!dis});
const LI=(title,sub,col,...btns)=>el('div',{className:'li'},el('div',null,el('b',{textContent:title,style:col?'color:'+col:''}),el('small',{textContent:sub||''})),btns.length?el('span',{style:'display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'},...btns):null);
const Pp=(t,cls,st)=>el('p',{className:cls===undefined?'small':cls,textContent:t,style:st||''});
const H3=t=>el('h3',{textContent:t});
const bar=(v,c)=>el('div',{className:'xp',style:'height:8px;margin:4px 0'},el('i',{style:'width:'+Math.max(0,Math.min(100,v*100))+'%;background:'+(c||'var(--gold)')}));
const PANELS={};
function renderPnl(){if(!hero||!pnlK)return;pnlB.replaceChildren();const T2=$('#pnlT');const f=PANELS[pnlK];if(f)f(T2);else closePnl();pnl.classList.toggle('bagPnl',pnlK==='inv'&&invTab==='eq');pnl.classList.toggle('spbPnl',pnlK==='spb');pnl.classList.toggle('invPnl',pnlK==='inv')}
function itemCardBody(it){const d=el('div');
 const _ih=el('div',{style:'display:flex;gap:10px;align-items:center'});_ih.append(itemIconEl(it,64));
 const _it=el('div');_it.append(el('p',{textContent:iname(it),style:'font-weight:700;font-size:18px;color:'+RAR[it.r].c}),Pp(RAR[it.r].n+' '+(SLN[it.s]||'Sköld').toLowerCase()+' ('+it.b.toLowerCase()+') · nivå '+it.lv+(it.pvp?' · PvP':'')));_ih.append(_it);d.append(_ih);
 if(it.s==='pet')d.append(Pp('Ett husdjur som följer dig. Kan handlas och säljas tills du lär dig det.',''));
 for(const l of statLines(it))d.append(Pp(l,''));if(it.fx)d.append(Pp('Vapeneffekt: '+FXN[it.fx],'','color:'+FXC[it.fx][0]));
 if(it.en)d.append(Pp('Förtrollning: '+{eld:'Eld (brännskada)',frost:'Frost (saktar ner)',liv:'Livsstöld',skydd:'Skydd (+10 % försvar)'}[it.en],'','color:#c77dff'));
 if(it.so)d.append(Pp('Socklar: '+it.so.map(x=>x?GEMS[x].n:'tom').join(', '),'','color:#8fd0ff'));
 if(it.set)d.append(Pp('Set: '+setName(it.set,hero.cls)+' ('+(setCount()[it.set]||0)+'/'+(it.set==='l'?8:5)+' på dig) · 4 delar ger ett nytt utseende.','small','color:#9fe39a'));if(it.r>=4&&it.s!=='pet'&&it.s!=='ring')d.append(Pp('Lyser på din gubbe när du bär det.','small','color:#ff9a2e'));if(it.imm)d.append(Pp('Odödlig: överlever ett dödligt slag var femte minut.','','color:#e7a6ff'));
 if(it.s==='vapen'&&!CLW[hero.cls].includes(it.b))d.append(Pp(CL[hero.cls].n+' kan inte bära '+it.b.toLowerCase()+'.','small','color:#ff8a8a'));
 return d}
function itemDetail(it,buttons){const d=el('div',{className:'det'});if(!it){d.append(Pp('Tryck på ett föremål för att se det.'));return d}
 d.append(itemCardBody(it));
 const cur=hero.eq[it.s];if(cur&&cur.id!==it.id)d.append(Pp('Bär nu: '+iname(cur)+' ('+(statLines(cur).join(', ')||'inget')+')'));
 if(buttons&&buttons.length)d.append(el('div',{className:'row'},...buttons));if(pnlK==='inv'&&it.s!=='pet')d.append(el('div',{className:'row'},Bt(it.lk?'Lås upp':'Lås (kan inte säljas)',()=>{if(it.lk)delete it.lk;else it.lk=1;dirty=1;renderPnl()})));return d}
function itemActBtns(it,worn){return[Bt(worn?'Ta av':'Ta på',()=>equipToggle(it)),binBtn(it,worn),Bt(nearVendor()?'Sälj · '+it.v+' guld':'Sälj hos Handlaren',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!nearVendor()){startSellTrip(it);return}if(worn)hero.eq[it.s]=null;else hero.bag=hero.bag.filter(x=>x.id!==it.id);hero.gold+=it.v;sel=null;recalc();LK=look();dirty=1;renderPnl()},'red')]}
function itemCompare(it){const d=el('div',{className:'det'});const w=hero.eq[it.s];
 const card=(tag,itm)=>{const c=el('div',{className:'icard'});c.append(el('div',{className:'tag',textContent:tag}));if(itm)c.append(itemCardBody(itm));else c.append(Pp('Inget utrustat i denna plats.',''));return c};
 d.append(el('div',{className:'cmp2'},card('På dig',w&&w.id!==it.id?w:null),card('Detta',it)));

 d.append(el('div',{className:'row'},...itemActBtns(it,false)));
 if(pnlK==='inv'&&it.s!=='pet')d.append(el('div',{className:'row'},Bt(it.lk?'Lås upp':'Lås (kan inte säljas)',()=>{if(it.lk)delete it.lk;else it.lk=1;dirty=1;renderPnl()})));
 return d}
function equipToggle(it){const worn=hero.eq[it.s]&&hero.eq[it.s].id===it.id;if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq[it.s]=null;hero.bag.push(it)}else{if(it.s==='vapen'&&!CLW[hero.cls].includes(it.b)){msg('Din klass kan inte bära det');return}const old=hero.eq[it.s];hero.eq[it.s]=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);collect(it)}recalc();LK=look();dirty=1;renderPnl()}
const SETG=(()=>{try{return Object.assign({mus:1,sfx:1,d3:0},JSON.parse(localStorage.getItem('mv-set')||'{}'))}catch(e){return{mus:1,sfx:1,d3:0}}})();
const saveSet=()=>{try{localStorage.setItem('mv-set',JSON.stringify(SETG))}catch(e){}};
PANELS.inv=T2=>{T2.textContent=dispName(hero.name,hero.title)+' · '+hero.lvl;
 const values=[['Skada',Math.round(S.dmg)],['Försvar',S.def],['Liv',S.mhp],['Mana',S.mmp],['PvP-mot.',S.res]];
 if(invTab!=='eq')pnlB.append(el('div',{className:'stats'},...values.map(([label,value])=>el('div',null,el('b',{textContent:value}),label))));
 pnlB.append(tabs(invTab,[['eq','Utrustning'],['tal','Talanger'+(hero.sp||talPts()>talUsed()?' •':'')],['trad','Förmågeträd'+(skPts()>skUsed()?' •':'')],['mat','Material'],['quest','Uppdrag'],['stil','Stil'],['inst','Inställningar']],k=>invTab=k));
 if(invTab==='eq'){
  const slot=k=>{
   const it=hero.eq[k],label=SLN[k]||'Sköld',b=cell(it,label);
   b.classList.add('cslot');
   b.setAttribute('aria-label',label+': '+(it?iname(it):'tom'));
   if(!it)b.append(slotGhostEl(k,40));
   return b;
  };
  const bcv=el('canvas',{id:'bagCv',width:420,height:480});bcv.style.cssText='width:100%;max-width:340px;aspect-ratio:7/8;display:block;margin:0 auto;touch-action:none;cursor:grab';
  bcv.addEventListener('pointerdown',e=>{e.preventDefault();bagDrag={x:e.clientX,f:bagF};try{bcv.setPointerCapture(e.pointerId)}catch(_){}});
  bcv.addEventListener('pointermove',e=>{if(!bagDrag)return;bagF=bagDrag.f-(e.clientX-bagDrag.x)*.025;bagDraw()});
  const bup=()=>{bagDrag=null};bcv.addEventListener('pointerup',bup);bcv.addEventListener('pointercancel',bup);
  const stats=el('dl',{className:'charStats',ariaLabel:'Karaktärens värden'},...values.map(([label,value])=>
   el('div',null,el('dt',{textContent:label}),el('dd',{textContent:value}))));
  const mid=el('div',{className:'cmid'},bcv,stats,el('div',{className:'rotB'},Bt('⟲',()=>{bagF+=Math.PI/8;bagDraw()}),Bt('Framifrån',()=>{bagF=Math.PI/2;bagDraw()}),Bt('⟳',()=>{bagF-=Math.PI/8;bagDraw()})));
  const L=el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),R=el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen',...(hero.cls==='krigare'||hero.cls==='paladin'||hero.eq.skold?['skold']:[]),...(hero.cls==='rogue'||hero.eq.dolk2?['dolk2']:[])].map(slot));
  const bagL=el('div',{className:'bagL'},H3('Karaktär'),el('div',{className:'cpaper'},L,mid,R));
  const bagR=el('div',{className:'bagR'},H3('Väska '+hero.bag.length+'/'+BAG),bagSearch(),bagGrid(),el('div',{className:'row',style:'margin-top:6px'},Bt('Rarity',()=>bagSort('r')),Bt('Plats',()=>bagSort('s')),Bt('Uppgr. först',()=>bagSort('u'))));
  pnlB.append(el('div',{className:'bag2'},bagL,bagR));
  const loop=()=>{if(!bcv.isConnected)return;bagDraw();requestAnimationFrame(loop)};requestAnimationFrame(loop);
  if(sel&&sel.s==='pet'){const it=sel,has=hero.pets.includes(it.pk);pnlB.append(itemDetail(it,[Bt(has?'Du har redan den':'Lär dig husdjuret',()=>{hero.pets.push(it.pk);hero.pet=it.pk;hero.bag=hero.bag.filter(x=>x.id!==it.id);sel=null;msg(PETS[it.pk].n+' följer dig nu');dirty=1;renderPnl()},'gold',has),binBtn(it,false),Bt(nearVendor()?'Sälj · '+it.v+' guld':'Sälj hos Handlaren',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!nearVendor()){startSellTrip(it);return}hero.bag=hero.bag.filter(x=>x.id!==it.id);hero.gold+=it.v;sel=null;dirty=1;renderPnl()},'red')]))}
  else if(sel){const worn=hero.eq[sel.s]&&hero.eq[sel.s].id===sel.id;const it=sel;
   pnlB.append(worn?itemDetail(it,itemActBtns(it,true)):itemCompare(it))}else pnlB.append(itemDetail(null));
  pnlB.append(Pp('Guld: '+hero.gold+' · läkedrycker: '+hero.pots+' · ära: '+hero.honor+' · '+FAN[FA(hero.race)],'small','margin-top:10px'));
 }else if(invTab==='tal')pTal();else if(invTab==='trad'){hero.sk=hero.sk||{};pSkill()}
 else if(invTab==='stil'){pStil();pStil6()}
 else if(invTab==='quest')pQuestLog();
 else if(invTab==='inst'){
  pnlB.append(H3('Ljud'),el('div',{className:'row',style:'margin-top:0'},Bt('Musik: '+(SETG.mus?'på':'av'),()=>{SETG.mus=SETG.mus?0:1;saveSet();music();renderPnl()}),Bt('Ljudeffekter: '+(SETG.sfx?'på':'av'),()=>{SETG.sfx=SETG.sfx?0:1;saveSet();renderPnl()})));
  {const fm=SETG.fxm||'auto';pnlB.append(H3('Grafik'),el('div',{className:'row',style:'margin-top:0'},Bt('Partiklar: '+({auto:'Auto',lo:'Low',me:'Medium',hi:'High',ul:'Ultra'}[fm]||'Auto')+(fm==='auto'?' (just nu '+PTIER[pTier()].n+' '+Math.round(pScale()*100)+' %)':' '+Math.round(PTIER[fm].s*100)+' %'),()=>{const n={auto:'ul',ul:'hi',hi:'me',me:'lo',lo:'auto'}[fm]||'auto';SETG.fxm=n;pReset();pSetLow();saveSet();resize();renderPnl()}),Bt('Batterisparläge: '+({auto:'Auto',pa:'På',av:'Av'}[SETG.bsp||'auto']),()=>{SETG.bsp={auto:'pa',pa:'av',av:'auto'}[SETG.bsp||'auto'];saveSet();resize();msg({auto:'Batterispar Auto: 30 fps när du står still, har en meny öppen eller bildrutan är tung (gammal laptop)',pa:'Batterispar På: alltid 30 fps och lägre upplösning',av:'Batterispar Av: alltid 60 fps'}[SETG.bsp]);renderPnl()}),Bt('Visa FPS: '+(SETG.fps?'på':'av'),()=>{SETG.fps=SETG.fps?0:1;saveSet();renderPnl()}),Bt('3D-grafik: '+(SETG.d3?'på':'av'),()=>{SETG.d3=SETG.d3?0:1;saveSet();msg(SETG.d3?'3D-grafik på':'3D-grafik av — 2D-läge');renderPnl()})),Pp('Auto anpassar partikelmängden efter FPS (Ultra 100 % vid 55+, High 75 %, Medium 50 %, Low 25 % under 30) och återställer den gradvis. Viktiga stridseffekter visas alltid. Low sparar batteri. 3D-grafik är av som standard — slå på den här för att se världen i 3D igen.','small'))}
  pnlB.append(el('div',{className:'row'},Bt('Grafikläge: '+({sval:'Sval',bal:'Balanserad',max:'Max',anp:'Anpassad'}[gfxPreset()]),()=>{gfxPresetSet({sval:'bal',bal:'max',max:'sval',anp:'bal'}[gfxPreset()]);msg({sval:'Sval: 30 fps, låg upplösning, minst värme',bal:'Balanserad: termiska regulatorn styr',max:'Max: högsta kvalitet låst'}[gfxPreset()]);renderPnl()}),Bt('Prestandamätare: '+(SETG.perf?'på':'av'),()=>{SETG.perf=SETG.perf?0:1;if(SETG.perf)SETG.fps=1;saveSet();renderPnl()}),Bt('Större text/knappar: '+(SETG.a11y?'på':'av'),()=>{SETG.a11y=SETG.a11y?0:1;saveSet();a11ySync();renderPnl()}),Bt('Färgblindssäkra markeringar: '+(SETG.cb?'på':'av'),()=>{SETG.cb=SETG.cb?0:1;saveSet();a11ySync();renderPnl()})));
  const combatText=SETG.combatText??1;
  pnlB.append(Bt('Stridssiffror · '+['Små','Normala','Stora'][combatText],()=>{
   SETG.combatText=(combatText+1)%3;saveSet();renderPnl();
  }));
  pnlB.append(H3('Lägg spelet på hemskärmen'),Pp('Android (Chrome): öppna menyn med tre prickar och välj "Lägg till på startskärmen". iPhone (Safari): tryck på dela-knappen och välj "Lägg till på hemskärmen". Spelet öppnas då i helskärm som en app.',''));
  pnlB.append(H3('Kontroller'),Pp('Vänster tumme: gå. Höger tumme: attack och fem förmågor. Dra från en förmåga med blått eller guld ljus för att sikta (teleport, murar, hopp) och släpp för att kasta. Ett snabbt tryck kastar framåt. Dator: WASD, mellanslag, 1–5 (siktar mot muspekaren), T, E, F, I, O, M, R, Enter.',''));
  pnlB.append(el('div',{className:'row'},Bt('Byt hjälte',toStart)));
 }else{
  pnlB.append(H3('Material'),el('div',{className:'kv'},...Object.keys(MATN).flatMap(k=>{const sp=el('span',{style:'display:flex;align-items:center;gap:6px'});sp.append(thingIconEl('mat',k,28),document.createTextNode(MATN[k]));return[sp,el('span',{textContent:String(hero.mat[k]||0)})]})));
  pnlB.append(H3('Yrken (max 100)'),kv([['Gruvdrift',hero.prof.gruv],['Örtkunskap',hero.prof.ort],['Smide',hero.prof.smide],['Alkemi',hero.prof.alkemi],['Fiske',hero.prof.fiske],['Matlagning',hero.prof.matlag],['Flå',hero.prof.flan],['Juvelslipning',hero.prof.juvel],['Förtrollning',hero.prof.fortr]].map(([a,b])=>[a,Math.floor(b)])));
  pnlB.append(Pp('Glödängarna kräver 1, Rimdalen 25 och Brandgapet med zonerna bortom 60 i gruvdrift eller örtkunskap. Vilddjur ger läder automatiskt.'));
  pnlB.append(H3('Elixir och mat'));const now=performance.now(),fo=hero.food&&hero.food.until>Date.now()?hero.food:null;
  if(fo)pnlB.append(Pp('Mätt: '+FOODD[fo.k]+' i '+Math.ceil((fo.until-Date.now())/60000)+' min till','','color:#9fe39a'));
  const _fb=(kind,key,label,on,dis)=>{const b=Bt(label,on,'',dis);b.prepend(thingIconEl(kind,key,26));return b};
  pnlB.append(el('div',{className:'row',style:'margin-top:0'},
   _fb('elix','frost','Frostelixir ('+hero.elix.frost+')'+(P.bF>now?' · aktiv':''),()=>{hero.elix.frost--;P.bF=performance.now()+300000;recalc();msg('+25 % försvar i 5 minuter');dirty=1;renderPnl()},!hero.elix.frost),
   _fb('elix','eld','Eldelixir ('+hero.elix.eld+')'+(P.bE>now?' · aktiv':''),()=>{hero.elix.eld--;P.bE=performance.now()+300000;recalc();msg('+25 % skada i 5 minuter');dirty=1;renderPnl()},!hero.elix.eld),
   ...FOODK.map(k=>_fb('food',k,FOODN[k]+' ('+(hero.elix[k]||0)+')',()=>{hero.elix[k]--;hero.food={k,until:Date.now()+900000};recalc();msg('Mums! Effekten varar i 15 minuter');dirty=1;renderPnl()},!hero.elix[k]))));
  pnlB.append(H3('Meriter'),kv([['Dödade monster',hero.kills],['Ära',hero.honor],['PvP-segrar',hero.pvpk],['Arenarating',hero.ar],['Fällda Ärkedemoner',hero.raids],['Mytisk+ nyckel',hero.key],['Prestationspoäng',achPts()]]));
 }};
function pTal(){const sp=specOf(),s=hero.st;hero.sk=hero.sk||{};
 pnlB.append(H3('Klassbonus'),el('div',{className:'list'},LI(CLP[hero.cls].n,CLP[hero.cls].d,'')));
 if(hero.cls==='jagare'){pnlB.append(H3('Ditt djur'),el('div',{className:'tabs'},...[['varg','Varg · snabba bett'],['bjorn','Björn · tunga slag']].concat(hero.tamed&&hero.beast>=0?[['tamd',MT[hero.beast].n+' (tämjd)']]:[]).map(([k,n])=>el('button',{type:'button',textContent:n,ariaPressed:String(k==='tamd'?!!hero.useTamed:(!hero.useTamed&&(hero.pk||'varg')===k)),on:()=>{if(k==='tamd')hero.useTamed=1;else{hero.useTamed=0;hero.pk=k}P.cp=null;dirty=1;renderPnl()}}))))}
 const SN={str:['Styrka','Mer närstridsskada'],agi:['Smidighet','Kritisk chans och undvika'],int:['Intellekt','Mer magiskada och mana'],sta:['Uthållighet','Mer liv']};
 pnlB.append(H3('Statpoäng · '+hero.sp+' kvar (5 per nivå)'),el('div',{className:'list'},...Object.keys(SN).map(k=>LI(SN[k][0]+': '+s[k],SN[k][1],'',Bt('+1',()=>{if(hero.sp<1)return;hero.sp--;s[k]++;recalc();dirty=1;renderPnl()},'',hero.sp<1),Bt('+5',()=>{const n=Math.min(5,hero.sp);hero.sp-=n;s[k]+=n;recalc();dirty=1;renderPnl()},'',hero.sp<1)))));
 pnlB.append(kv([['Kritisk chans',Math.round(S.crit*100)+' %'],['Undvika',Math.round(S.dodge*100)+' %'],['Blockera',Math.round(S.block*100)+' %'],['Träffchans',Math.round(((S&&S.hit)||0)*100)+' %']]));
 pnlB.append(Bt('Återställ statpoäng · 100 guld',()=>{if(hero.gold<100){msg('Inte nog med guld');return}hero.gold-=100;const t=s.str+s.agi+s.int+s.sta;s.str=s.agi=s.int=s.sta=0;hero.sp+=t;recalc();dirty=1;renderPnl()},'',hero.gold<100));
 pnlB.append(H3('Specialisering'));
 if(hero.lvl<10)pnlB.append(Pp('Du väljer specialisering på nivå 10.'));
 else pnlB.append(el('div',{className:'list'},...SPEC[hero.cls].map(x=>LI(x.n+' · '+ROLEN[x.r],'Ger förmågan '+SAB[x.k].n+(x.r==='heal'?' som läker dina vänner':'')+'. '+{dmg:'+10 % skada',tank:'+20 % liv och +15 % försvar',heal:'+30 % läkning',speed:'+10 % attackfart'}[x.r],x.k===hero.tal.spec?'#f2d04a':'',
   Bt(x.k===hero.tal.spec?'Vald':hero.tal.spec?'Byt · 50 guld':'Välj',()=>{if(hero.tal.spec&&hero.gold<50){msg('Inte nog med guld');return}if(hero.tal.spec)hero.gold-=50;hero.tal={spec:x.k,p:{}};P.cp=null;recalc();msg('Du är nu '+x.n);dirty=1;renderPnl()},x.k===hero.tal.spec?'gold':'',x.k===hero.tal.spec)))));
 if(sp){const left=talPts()-talUsed();pnlB.append(H3('Talanger · '+left+' poäng kvar (1 var femte nivå)'));
  const L=[...TALT,TAL4[sp.r]];pnlB.append(el('div',{className:'list'},...L.map((t,i)=>{const r=talR(i);return LI(sp.n+': '+t.n+' '+r+'/3',t.d,'',Bt('+1',()=>{if(talPts()-talUsed()<1||r>=3)return;hero.tal.p[sp.k+':'+i]=r+1;recalc();dirty=1;renderPnl()},'',left<1||r>=3))})));
  pnlB.append(Bt('Återställ talanger · 50 guld',()=>{if(hero.gold<50){msg('Inte nog med guld');return}hero.gold-=50;hero.tal.p={};recalc();dirty=1;renderPnl()},'',hero.gold<50||!talUsed()))}
 pnlB.append(H3('Förmågor'),el('div',{className:'list'},...abList().map((a,i)=>LI((i+1)+'. '+a.n,(hero.lvl<a.lvl?'Låses upp på nivå '+a.lvl+' · ':'')+abDesc(a,i),hero.lvl<a.lvl?'#7a6a5a':''))))}
function abDesc(a,i){if(i===0)return CL[hero.cls].d+' · '+a.mp+' mana';if(a.t==='nospec')return 'Välj en specialisering först';const p=a.mp+' mana · '+a.cd+' s';
 const d={buff:{dmg:'Mer skada',haste:'Snabbare attacker',dr:'Tar mindre skada',immune:'Immun mot all skada',dodge:'Undviker alla attacker',crit:'Alla träffar blir kritiska'}[a.k]+' i '+a.dur+' s',ring:(a.ground?(a.dur?'Storm du placerar på marken, skadar och saktar ner i '+a.dur+' s':'Placera på marken, skadar alla i området'):'Skadar alla runt dig')+(a.deb?' och gör dem '+DEBN[a.deb].toLowerCase():''),target:'Kraftigt slag mot ett mål'+(a.deb?', '+DEBN[a.deb].toLowerCase():''),dot:'Skada över tid ('+(DEBN[a.deb]||'').toLowerCase()+')',shot:'Kraftig projektil',volley:a.n2+' projektiler',beam:'Skadar allt i en linje',blink:'Teleporterar dig framåt',stealth:'Bli osynlig · 5 s nedkylning · går inte att kasta i combat · gång −20 % · första slaget dubbel skada · bryts av landad träff, rullning eller upptäckt inom 2 m',vanish:'Försvinn mitt i strid · 2 min nedkylning · första 3 s bryter inte skada den · all aggro tappas · övergår i osynlighet',hot:'Läker dig över tid',allyheal:'Läker den skadade vän som står närmast, annars dig',tame:'Tämj ett skadat vilddjur, eller kalla på ditt djur',summon:'Frammanar en demon som slåss för dig',grpheal:'Läker dig och hela gruppen runt dig'+(a.dr?' och ger dig skydd':'')}[a.t]||'';return d+(a.taunt?' · Hån: fienderna runt dig anfaller dig':'')+' · '+p}
let stShowM=0;
let stLkF=null;function stilLayout(getLk){stLkF=getLk||null;const mk=pnlB.querySelector('.stmark');if(!mk)return;const left=el('div',{className:'stleft'}),right=el('div',{className:'stright'}),wrap=el('div',{className:'stwrap'},left,right);
 let n=mk.nextSibling;while(n){const nx=n.nextSibling;left.append(n);n=nx}mk.replaceWith(wrap);
 const cv=el('canvas',{width:560,height:680});right.append(cv,el('div',{className:'row',style:'justify-content:center;margin-top:6px'},Bt(stShowM?'Utan riddjur':'Visa på riddjur',()=>{stShowM=!stShowM;renderPnl()},'',!mountsOK().length)));
 const loop=()=>{if(!cv.isConnected)return;try{stilDraw(cv)}catch(e){}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function stilDraw(cv){const pc=cv.getContext('2d'),old=g,tm=performance.now()/1000;g=pc;try{pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,cv.width,cv.height);
 const lk=Object.assign({},stLkF?stLkF():lkFull(),{mo:undefined,fo:undefined,st:undefined,em:undefined,sk:undefined,rl:undefined});const mo=stShowM&&mountsOK().includes(hero.mount)?hero.mount:'';if(mo)lk.mo=mo;
 const wt=lk.wt||0,hs=wt?52*(.8+Math.min(10,wt)*.13)*1.15*.85+8:30,K=Math.min(5.6,(cv.width/2-12)/hs,(cv.height*.8-60)/(wt?(44*(.8+Math.min(10,wt)*.13)*1.15*.85+45):75))*(mo?.8:1),f=Math.PI/2+Math.sin(tm*.5)*1.1+tm*.0;
 pc.setTransform(K,0,0,K,0,0);const cx=cv.width/2/K,cy=cv.height*.8/K;
 if(hero.pet){g.save();g.translate(cx+34,cy+4);drawPet(hero.pet,0,0,tm,-1);g.restore()}
 drawHero(cx,cy,hero.cls,hero.race,lk,f,0,0,0,0,false,tm,null);
 pc.setTransform(1,0,0,1,0,0);const ty=cv.height*.8-(mo?96:74)*K;pc.font='800 34px Cinzel,serif';pc.textAlign='center';pc.lineWidth=7;pc.strokeStyle='#000';const nm=dispName(hero.name,hero.title);pc.strokeText(nm,cv.width/2,Math.max(70,ty));pc.fillStyle=hero.title?TI[hero.title].c:'#f3ead8';pc.fillText(nm,cv.width/2,Math.max(70,ty));
 if(hero.guild){pc.font='700 26px "Alegreya Sans",sans-serif';pc.lineWidth=5;pc.strokeText('<'+hero.guild.n+'>',cv.width/2,Math.max(30,ty)-36);pc.fillStyle='#7dff9a';pc.fillText('<'+hero.guild.n+'>',cv.width/2,Math.max(30,ty)-36)}}finally{g=old}}
function stPick(title,opts,cur,apply,total,have){let i=Math.max(0,opts.findIndex(o=>o.k===cur));const o=opts[i],n=opts.length;
 const go=d=>()=>{if(n<2)return;i=(i+d+n)%n;apply(opts[i].k);try{LKF=lkFull()}catch(e){}dirty=1;renderPnl()};
 const nb=(t,d)=>el('button',{type:'button',className:'btn',textContent:t,on:go(d),disabled:n<2,style:'min-width:44px;font-size:22px;padding:0 10px'});
 const mid=el('div',{className:'stmid'});if(o.ic)mid.append(thingIconEl(o.ic[0],o.ic[1],44));
 mid.append(el('div',{className:'stn',textContent:o.n,style:'color:'+o.c}),el('small',{textContent:(o.s?o.s+' · ':'')+(i+1)+' / '+n+(total?' · '+have+' av '+total+' upplåsta':'')}));
 pnlB.append(H3(title),el('div',{className:'stpick'},nb('‹',-1),mid,nb('›',1)))}
const tiOK=()=>Object.keys(TI).filter(k=>hero.unl.includes('ti:'+k)&&(k!=='gm'||(typeof isAdmin==='function'&&isAdmin())));
const mountsOK=()=>hero.mounts.filter(k=>MOUNTS[k]&&(!ELEM(k)||(typeof isAdmin==='function'&&isAdmin())));
function pStil(){pnlB.append(el('div',{className:'stmark'}));const row=(name,col,req,ok,active,on)=>LI(name,ok?'Upplåst':req,col,Bt(active?'Vald':'Välj',on,active?'gold':'',!ok));
 const set=(k,v)=>()=>{hero[k]=v;dirty=1;renderPnl()};
 const mOK=mountsOK();
 stPick('Titel',[{k:'',n:hero.name,c:'#f3ead8',s:'Ingen titel'},...tiOK().map(k=>({k,n:dispName(hero.name,k),c:TI[k].c}))],hero.title||'',v=>hero.title=v,Object.keys(TI).length-1,tiOK().length);
 stPick('Aura',[{k:'',n:'Ingen aura',c:'#a89c88'},...Object.keys(AU).filter(k=>hero.unl.includes('au:'+k)).map(k=>({k,n:AU[k].n,c:AU[k].c,ic:['aura',k]}))],hero.aura||'',v=>hero.aura=v,Object.keys(AU).length,Object.keys(AU).filter(k=>hero.unl.includes('au:'+k)).length);
 stPick('Riddjur · R eller hästknappen',mOK.length?mOK.map(k=>({k,n:MOUNTS[k].n,c:'#f3ead8',ic:['mount',k],s:(MOUNTS[k].fly?'Flyger':'')+(ELEM(k)?(MOUNTS[k].fly?' · ':'')+'Bara admins':'')})):[{k:'',n:'Inga riddjur än',c:'#a89c88',s:'Du får en häst på nivå 5'}],mOK.includes(hero.mount)?hero.mount:(mOK[0]||''),v=>{if(v){hero.mount=v;if(P.mounted){P.mounted=false;toggleMount()}}},Object.keys(MOUNTS).filter(k=>!ELEM(k)).length+(mOK.some(ELEM)?2:0),mOK.length);
 stPick('Husdjur',[{k:'',n:'Inget husdjur',c:'#a89c88'},...hero.pets.filter(k=>PETS[k]).map(k=>({k,n:PETS[k].n,c:'#f3ead8',ic:['pet',k]}))],hero.pet||'',v=>hero.pet=v,Object.keys(PETS).length,hero.pets.filter(k=>PETS[k]).length);
 const sc=setCount();pnlB.append(H3('Set'),kv(Object.keys(SETS).map(k=>[setName(k,hero.cls)+' set',(sc[k]||0)+'/'+(k==='l'?8:5)])),Pp('Set ger inga bonusar längre – 4 delar ger ett nytt utseende. Nybörjarens set köper du hos handlaren, Gladiatorns för ära och '+RSET[hero.cls]+' set får du i raiden. '+LSET[hero.cls]+' set smids av legendariska orber i smedjan.','small','margin-top:6px'));
 }
function pQuestLog(){ensureDaily();const s=STORY[hero.story];pnlB.append(H3('Berättelsen'),LI(s.n,s.ty==='done'?'Klar':'Framsteg '+hero.sb+'/'+s.c+' · läs under Berättelsen','#e7a6ff',Bt('Läs',()=>openPnl('story'),'gold')));
 const ids=Object.keys(hero.qa);pnlB.append(H3('Aktiva uppdrag ('+ids.length+'/6)'));if(!ids.length)pnlB.append(Pp('Inga. Uppdragsgivare står vid lägret i varje zon.'));
 pnlB.append(el('div',{className:'list'},...ids.map(id=>{const q=Q.find(x=>x.id===id);return LI(q.n+' · '+ZN[q.z],q.d+' '+hero.qa[id]+'/'+q.c,hero.qa[id]>=q.c?'#9fe39a':'',Bt('Avbryt',()=>{delete hero.qa[id];dirty=1;renderPnl()}))})));
 pnlB.append(H3('Zonkedjor — vägen till hjälte'));
 for(const z of Object.keys(QARC)){const L=qChain(z),dn=L.filter(q=>hero.qd.includes(q.id)).length,nx=L.find(q=>!hero.qd.includes(q.id));
  pnlB.append(LI(ZN[z]+' · '+dn+'/'+L.length,dn>=L.length?'🏆 Zonens väktare':'Nästa: '+(nx?nx.ch+'. '+nx.n+' · nivå '+nx.lv:''),dn>=L.length?'#9fe39a':''))}
 pnlB.append(Pp('Lindbyn har sin egen kedja med 21 steg.','small'));
 pnlB.append(H3('Dagliga och veckouppdrag'),Pp('Hämtas på anslagstavlan i Kronstad.'))}
function dailyRows(o,list,kind,extra){return o.ix.map(i=>{const q=list[i],k=q.k,cur=k==='pvpk'?hero.pvpk:(hero.cnt[k]||0),p=Math.max(0,cur-(o.b[k]||0)),done=o.done.includes(i);
 return LI(q.n,done?'Hämtad':Math.min(p,q.c)+'/'+q.c,done?'#7a6a5a':p>=q.c?'#9fe39a':'',Bt(done?'Klar':'Hämta',()=>{if(done||p<q.c)return;o.done.push(i);const lv=hero.lvl;if(kind==='d'){hero.gold+=lv*30;gainXp(need(Math.min(59,lv))*.15);addRep('vakt',100);cntAdd('dailies');bpXp(30);msg('+'+lv*30+' guld')}else{hero.gold+=lv*100;hero.honor+=50;gainMat('orb',3);bagAdd(mkItem(lv,.5,hero.cls));msg('+'+lv*100+' guld, 50 ära, 3 orber och ett föremål')}snd('coin');dirty=1;renderPnl()},'gold',done||p<q.c),extra?extra(i,q,p,done):null)})}
/* v197: finns det något dagligt mål kvar att hämta i dag? */
function dailyTodo(){ensureDaily();return!!(hero.dq&&hero.dq.done.length<hero.dq.ix.length)}
/* v197: Följ-knapp till dagliga mål — ett följt mål syns överst i spårningen (#qtrack) */
function dqFollowBtn(i,q,p,done){if(done)return null;const on=hero.dqf===i;
 return Bt(on?'Följer ✓':'Följ',()=>{hero.dqf=on?-1:i;dirty=1;renderPnl()},on?'gold':'')}
PANELS.daily=T2=>{T2.textContent='Dagens mål';ensureDaily();const lv=hero.lvl;
 pnlB.append(Pp('Tre nya mål varje dag. Belöning per mål: +'+lv*30+' guld · +15 % erfarenhet · +100 rykte hos Kronstads vakt · +30 säsongspoäng.',''));
 pnlB.append(el('div',{className:'list'},...dailyRows(hero.dq,DAILY,'d',dqFollowBtn)));
 pnlB.append(el('div',{className:'row'},Bt('Öppna anslagstavlan',()=>openPnl('board'),'gold'),Bt('Dölj i dag',()=>{hero.dqHide=dayKey();dirty=1;closePnl()})));
 pnlB.append(Pp('Målen hämtas på anslagstavlan i Kronstad. Tryck på Följ för att se målet överst i spårningen.','small','margin-top:8px'))};
PANELS.board=T2=>{T2.textContent='Anslagstavlan';ensureDaily();pnlB.append(H3('Dagens uppdrag'),el('div',{className:'list'},...dailyRows(hero.dq,DAILY,'d')),H3('Veckans uppdrag'),el('div',{className:'list'},...dailyRows(hero.wq,WEEKLY,'w')),Pp('Nya dagliga uppdrag varje dag och nya veckouppdrag varje måndag.','small','margin-top:8px'))};
/* v209: berättelse-cinematicen spelas aldrig automatiskt — den pausade spelet vid zonbesök.
   Nytt kapitel visas som toast (storyAdvance/dqCheck), texten läses här i efterhand, och varje
   kapitels cinematic kan spelas härifrån max en gång (hero.cinSeen, sparas via fixHero). */
function cinSeen(id){return !!(hero&&hero.cinSeen&&hero.cinSeen[id])}
function playStoryCin(id){if(!hero)return false;if(cinSeen(id)){msg('Cinematicen är redan visad');return false}
 let name,text,x,y,dur;if(id.slice(0,2)==='ch'){const i=+id.slice(2),c=STORY[i];if(!c)return false;name='Ärkemagikern Ilvara';text=c.txt.replace(/^Ilvara: /,'');const st3=Z&&Z.st?Z.st.find(s=>s.k==='story'):null;x=st3?st3.x:P.x;y=st3?st3.y:P.y;dur=5}
 else if(id.slice(0,3)==='dg:'){const D=VD[id.slice(3)];if(!D)return false;name=D.giver;text=D.q.intro+' Portalen till '+D.n+' finns här i '+ZN[D.host]+'.';x=P.x;y=P.y;dur=9}
 else return false;hero.cinSeen=hero.cinSeen||{};hero.cinSeen[id]=1;dirty=1;closePnl();try{startCin(name,text,x,y,dur)}catch(e){}return true}
PANELS.story=T2=>{T2.textContent='Berättelsen';const s=STORY[hero.story];pnlB.append(el('p',{textContent:s.txt,style:'font-style:italic;font-size:17px'}));
 if(s.ty!=='done'){pnlB.append(Pp('Kapitel '+(hero.story+1)+': '+s.n+' · '+hero.sb+'/'+s.c),bar(hero.sb/s.c,'#e7a6ff'));
  pnlB.append(el('div',{className:'row'},Bt(cinSeen('ch'+hero.story)?'Visad ✓':'Visa cinematic',()=>playStoryCin('ch'+hero.story),'',cinSeen('ch'+hero.story)),hero.sb>=s.c?Bt('Fortsätt berättelsen',()=>{const lv=hero.lvl;gainXp(need(Math.min(59,lv))*.4);hero.gold+=lv*40;bagAdd(mkItem(lv,.4,hero.cls));hero.story++;hero.sb=0;storyProg('check');msg('Kapitel klart! +'+lv*40+' guld');snd('lvl');dirty=1;playStoryCin('ch'+hero.story)},'gold'):null))}
 if(hero.story>0){pnlB.append(H3('Tidigare kapitel'));for(let i=0;i<hero.story;i++){const c=STORY[i];pnlB.append(LI('Kapitel '+(i+1)+': '+c.n,c.txt.replace(/^Ilvara: /,''),'#e7a6ff',Bt(cinSeen('ch'+i)?'Visad ✓':'Visa',()=>playStoryCin('ch'+i),'',cinSeen('ch'+i))))}}
 const dgs=Object.keys(hero.dgq||{}).filter(k=>VD[k]);if(dgs.length){pnlB.append(H3('Dungeonberättelser'));for(const k of dgs){const D=VD[k];pnlB.append(LI(D.giver+' · '+D.n,D.q.intro,D.col||'#e7a6ff',Bt(cinSeen('dg:'+k)?'Visad ✓':'Visa',()=>playStoryCin('dg:'+k),'',cinSeen('dg:'+k))))}}};
PANELS.qg=T2=>{const z=qgZone,L=qChain(z),arc=QARC[z];T2.textContent='Uppdrag · '+ZN[z];
 const doneN=L.filter(q=>hero.qd.includes(q.id)).length;
 pnlB.append(Pp((arc?arc.tema+' ':'')+'Kedja: '+doneN+'/'+L.length+' klara. Ett uppdrag i taget — nästa låses upp när det förra är inlämnat.','small'));
 pnlB.append(bar(L.length?doneN/L.length:0,'#d9a441'));
 const rows=[];
 for(const q of L){const done=hero.qd.includes(q.id),act=hero.qa[q.id]!=null,p=hero.qa[q.id]||0;
  if(done)continue;
  if(act){rows.push(LI(q.ch+'. '+q.n+' · nivå '+q.lv,(q.txt?q.txt+' ':'')+q.d+' '+p+'/'+q.c,p>=q.c?'#9fe39a':'',Bt(p>=q.c?'Lämna in':'Pågår',()=>{if(p>=q.c){questDone(q);renderPnl()}},'gold',p<q.c)));continue}
  if(qUnlocked(q)){rows.push(LI(q.ch+'. '+q.n+' · nivå '+q.lv,(q.txt?q.txt+' ':'')+q.d,'#e7c46a',Bt('Acceptera',()=>{if(Object.keys(hero.qa).length>=6){msg('Du kan ha 6 uppdrag samtidigt');return}if(!qUnlocked(q)){msg('Klara förra uppdraget i kedjan först');return}hero.qa[q.id]=0;msg('Nytt uppdrag: '+q.n);dirty=1;renderPnl()},'gold')));break}
  break}
 if(!rows.length)pnlB.append(Pp(doneN>=L.length?'🏆 Hela kedjan klar — du är '+ZN[z]+'s väktare.':'Inget nytt uppdrag just nu.',''));
 else pnlB.append(el('div',{className:'list'},...rows));
 if(doneN<L.length)pnlB.append(Pp('🔒 '+(L.length-doneN-rows.length)+' uppdrag kvar i kedjan efter detta. Belöning: erfarenhet, guld, rykte och ibland ett föremål. Sista uppdraget ger alltid föremål + 1 legendarisk orb.','small','margin-top:8px'))};
PANELS.qm=T2=>{T2.textContent='Kvartermästaren';pnlB.append(Pp('Rykte får du genom att döda monster och göra uppdrag i fraktionens zoner. Dagliga uppdrag ger rykte hos Kronstads vakt.'));
 for(const k in REP){const v=hero.rep[k]||0,l=repLv(v),next=REPL[l+1];pnlB.append(H3(REP[k]+' · '+REPL[l][1]),bar(next?(v-REPL[l][0])/(next[0]-REPL[l][0]):1,'#7dd04a'),Pp(next?v+' / '+next[0]+' till '+next[1]:'Max'));
  pnlB.append(el('div',{className:'list'},...QMI[k].map(o=>{const ok=l>=o.lv,price=[0,0,500,1500,5000][o.lv],own=(o.m&&hero.mounts.includes(o.m))||(o.tr&&X10().tr.includes(o.tr));return LI(o.n,(ok?'':'Kräver '+REPL[o.lv][1]+' · ')+price+' guld','',Bt(own?'Ägd':'Köp',()=>{if(!ok||hero.gold<price)return;if(o.tr)trailGive(o.tr);else if(o.m){hero.mounts.push(o.m);hero.mount=o.m}else{const it=o.it();it.v=value(it);if(!bagAdd(it)){msg('Väskan är full');return}}hero.gold-=price;msg('Köpte '+o.n);dirty=1;renderPnl()},'gold',!ok||hero.gold<price||own))})))}};
PANELS.dmaster=T2=>{T2.textContent='Valvväktaren';const a=curAff();pnlB.append(Pp('Valvets djup har tre våningar. Gravkungen väntar längst ner. Ta med en grupp om du kan.',''));
 pnlB.append(el('div',{className:'list'},LI('Normal','Monster på din nivå. Ingen tidsgräns.','',Bt('Gå ner',()=>{P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};travel('dung1',{keepDm:1})},'gold')),
  LI('Mytisk+ '+hero.key,'Monster +'+(12*hero.key)+' % liv. 15 minuter. Veckans effekt: '+a.n+' – '+a.d+'. Klarar du i tid uppgraderas nyckeln.','#ff8a1e',Bt('Starta',()=>{P.dm={lvl:hero.key,aff:a.k,t0:Date.now(),lim:900000};travel('dung1',{keepDm:1});msg('Mytisk+ '+hero.key+' · klockan tickar!')},'gold'))))};
function dungDone(){cntAdd('dung');gainMat('orb',1);pop(P.x,P.y-90,'+1 legendarisk orb','#ff8a1e');if(Z.z==='dung3')storyProg('dung');const dm=P.dm;if(dm&&dm.lvl>0&&!dm.done&&!dm.rift){dm.done=1;const ok=Date.now()-dm.t0<=dm.lim;if(ok){hero.key=Math.min(30,hero.key+1);cntAdd('mplus');msg('Mytisk+ '+dm.lvl+' klarad i tid! Nyckeln är nu '+hero.key);for(let i=0;i<2;i++)bagAdd(mkItem(hero.lvl+Math.floor(dm.lvl/2),.4,hero.cls))}else{hero.key=Math.max(2,hero.key-1);msg('Tiden tog slut. Nyckeln sjönk till '+hero.key)}}else msg(Z.z==='dung5'?'Askdrottningen är besegrad!':'Gravkungen är besegrad!');dirty=1}
PANELS.tomte=T2=>{T2.textContent='Tomten';const ok=hero.gift!==dayKey();pnlB.append(el('p',{textContent:ok?'Ho ho ho! God jul, '+hero.name+'! Här är dagens julklapp.':'Kom tillbaka i morgon för en ny julklapp!',style:'font-style:italic;font-size:17px'}));
 if(ok)pnlB.append(el('div',{className:'row'},Bt('Öppna julklappen',()=>{hero.gift=dayKey();cntAdd('gift');const g2=100+hero.lvl*10;hero.gold+=g2;bagAdd(mkItem(hero.lvl,.3,hero.cls));if(Math.random()<.15)bagAdd(Object.assign(mkItem(Math.max(10,hero.lvl),.99,null,'hjalm'),{b:'Spetshatt',n:'Tomteluva'}));msg('+'+g2+' guld och en julklapp i väskan');snd('lvl');dirty=1;renderPnl()},'gold')));pnlB.append(Pp('Krampus härjar i Glödängarna under julen. Han kan släppa en tomteluva.','small','margin-top:8px'))};
PANELS.raidd=T2=>{T2.textContent='Raidens väktare';const s=bossState()||{st:0,df:0};pnlB.append(Pp('Raiden har fyra bossar i rad: '+RB.map(b=>b.n).join(', ')+'. Nästa boss kommer 15 sekunder efter att den förra fallit. Varje boss släpper alltid legendariska orber till alla i raiden (Ärkedemonen 2, +1 på Heroisk och +2 på Mytisk).',''));
 pnlB.append(kv([['Nuvarande boss',RB[s.st||0].n],['Svårighetsgrad',DIFF[s.df||0].n]]));
 pnlB.append(H3('Svårighetsgrad'),Pp(leaderNow?'Du leder raiden. Du kan byta innan första bossen har tagit skada.':'Bara raidens ledare kan byta svårighetsgrad.'),el('div',{className:'row'},...DIFF.map((d,i)=>Bt(d.n+(i?' · ×'+d.hp+' liv':''),()=>{if(!leaderNow||B.st!==0||B.hp<B.mhp)return;B.df=i;initBoss(raidPlayers().length);msg('Svårighetsgrad: '+d.n);renderPnl()},i===(s.df||0)?'gold':'',!leaderNow||B.st!==0||B.hp<B.mhp))),Pp('Heroisk och Mytisk ger bättre utrustning och större chans till Odödlighetens mantel.','small','margin-top:8px'))};
PANELS.wp=T2=>{T2.textContent='Waypoints';const inCombat=performance.now()-P.lastAct<5000;pnlB.append(Pp(inCombat?'Du kan inte resa mitt i strid.':'Rör vid waypointstenar i zonerna för att låsa upp dem.'));
 for(const z of ['stad',...WILD]){const zone=getZone(z);const ws=zone.wps;if(!ws.length)continue;pnlB.append(H3(ZN[z]),el('div',{className:'row',style:'margin-top:0'},...ws.map((w,i)=>{const ok=hero.wps.includes(w.id);return Bt(ok?(i===0?'Lägret':'Sten '+(i+1)):'Låst',()=>{if(!ok||inCombat)return;chan={k:'tp',w,t:2.5,m:2.5,x:P.x,y:P.y};closePnl();msg('Reser…')},ok?'':'',!ok||inCombat)})))}};
PANELS.bank=T2=>{T2.textContent='Banken';pnlB.append(tabs(bankTab,[['bank','Min bank'],['stash','Kontoförråd']],k=>bankTab=k));const isStash=bankTab==='stash',list=isStash?stash:hero.bank,cap=isStash?24:48;
 pnlB.append(Pp(isStash?'Kontoförrådet delas mellan alla dina hjältar.':'Tryck på ett föremål i väskan för att lägga in det, eller i banken för att ta ut det.'));
 pnlB.append(H3((isStash?'Förråd ':'Bank ')+list.length+'/'+cap),bagGrid(it=>{if(hero.bag.length>=BAG){msg('Väskan är full');sel=null;return}const i=list.indexOf(it);if(i>=0)list.splice(i,1);hero.bag.push(it);sel=null;dirty=1;if(isStash)stashDirty=1},null,list,cap));
 pnlB.append(H3('Väska'),bagGrid(it=>{if(list.length>=cap){msg('Fullt');sel=null;return}hero.bag=hero.bag.filter(x=>x.id!==it.id);list.push(it);sel=null;dirty=1;if(isStash)stashDirty=1}))};
let stash=[],stashDirty=0;
const COOK=[{n:'Grillad gädda',cost:{gadda:2},k:'liv',d:'+10 % liv i 15 min',req:1},{n:'Ålstuvning',cost:{al:2},k:'skada',d:'+8 % skada i 15 min',req:20},{n:'Djuphavsgryta',cost:{djupfisk:2,lakeort:1},k:'regen',d:'Snabb återhämtning i 15 min',req:40}];
PANELS.kock=T2=>{T2.textContent='Kocken';pnlB.append(Pp('Matlagning: '+Math.floor(hero.prof.matlag)+'. Fisk får du genom att fiska vid vatten, till exempel dammen i Kronstad.'));
 pnlB.append(el('div',{className:'list'},...COOK.map(r=>{const ok=hero.prof.matlag>=r.req&&canPay(r.cost);return LI(r.n,r.d+' · '+costTxt(r.cost)+(hero.prof.matlag<r.req?' · kräver '+r.req:''),'',Bt('Laga',()=>{pay(r.cost);hero.elix[r.k]=(hero.elix[r.k]||0)+1;skillUp('matlag',r.req);cntAdd('craft');msg('Lagade '+r.n+' (ät den i väskan)');dirty=1;renderPnl()},'gold',!ok))})))};
PANELS.juvel=T2=>{T2.textContent='Juveleraren';const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet');
 pnlB.append(Pp('Juvelslipning: '+Math.floor(hero.prof.juvel)+'. Ädelstenar hittar du ibland när du bryter malm. Rare- och Epic-föremål kan få en sockel, Legendary två.'));
 pnlB.append(kv(Object.keys(GEMS).map(k=>[GEMS[k].n+' (+'+GEMS[k].v+' '+STN[GEMS[k].k]+')',hero.mat[k]||0])));
 pnlB.append(H3('Välj föremål'),el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
 if(sel&&pool.includes(sel)){const it=sel,max=it.r>=4?2:it.r>=2?1:0,so=it.so||[];const bt=[];
  if(so.length<max)bt.push(Bt('Gör sockel · 150 guld',()=>{if(hero.gold<150)return;hero.gold-=150;it.so=[...so,''];profUp('juvel',2);cntAdd('craft');recalc();dirty=1;renderPnl()},'gold',hero.gold<150));
  if(so.includes(''))for(const gk in GEMS)if(hero.mat[gk])bt.push(Bt('Sätt in '+GEMS[gk].n,()=>{const i=it.so.indexOf('');if(i<0)return;it.so[i]=gk;hero.mat[gk]--;profUp('juvel',2);recalc();dirty=1;renderPnl()}));
  if(!max)pnlB.append(Pp('Bara Epic- och Legendary-föremål kan få socklar.','small','color:#ff8a8a'));pnlB.append(itemDetail(it,bt))}
 pnlB.append(H3('Tillverka'),LI('Ädelstensring','1 valfri ädelsten och 4 silvermalm ('+(hero.mat.silver||0)+')','',Bt('Tillverka',()=>{const gk=Object.keys(GEMS).find(k=>hero.mat[k]);if(!gk||(hero.mat.silver||0)<4||hero.bag.length>=BAG)return;hero.mat[gk]--;hero.mat.silver-=4;const it=mkItem(Math.max(10,hero.lvl),.1+hero.prof.juvel/300,null,'ring');if(it.r<3)it.r=3;it.so=[gk];it.n=GEMS[gk].n+'ring';it.v=value(it);bagAdd(it);profUp('juvel',3);cntAdd('craft');msg('Tillverkade '+it.n);dirty=1;renderPnl()},'gold',!Object.keys(GEMS).some(k=>hero.mat[k])||(hero.mat.silver||0)<4)))};
const ENCH=[{k:'eld',n:'Eld',slot:'vapen',cost:{stoft:6},d:'15 % chans att bränna fienden'},{k:'frost',n:'Frost',slot:'vapen',cost:{stoft:6},d:'15 % chans att sakta ner fienden'},{k:'liv',n:'Livsstöld',slot:'vapen',cost:{stoft:10,kristall:1},d:'Läker 4 % av skadan du gör'},{k:'skydd',n:'Skydd',slot:'rustning',cost:{stoft:8},d:'+10 % försvar på rustningen'}];
PANELS.fortr=T2=>{T2.textContent='Förtrollerskan';pnlB.append(Pp('Förtrollning: '+Math.floor(hero.prof.fortr)+'. Plocka isär Uncommon-föremål till stoft och förtrolla din utrustning.'),kv([['Magiskt stoft',hero.mat.stoft||0],['Magisk kristall',hero.mat.kristall||0]]));
 pnlB.append(H3('Plocka isär (tryck på ett Uncommon-föremål i väskan)'),bagGrid(it=>{if(it.lk){msg('Föremålet är låst');sel=null;return}if(it.r<1||it.s==='pet'){msg('Bara Uncommon-föremål');sel=null;return}hero.bag=hero.bag.filter(x=>x.id!==it.id);const n=it.r+(Math.random()*2|0);gainMat('stoft',n);if(it.r>=4)gainMat('kristall',1);profUp('fortr',1);msg('+'+n+' stoft'+(it.r>=4?' och en kristall':''));sel=null;dirty=1},it=>it.r<1||it.s==='pet'));
 pnlB.append(H3('Förtrolla'),el('div',{className:'list'},...ENCH.map(e=>{const it=hero.eq[e.slot];return LI(e.n+' · '+SLN[e.slot],e.d+' · '+costTxt(e.cost)+(it?'':' · bär inget '+SLN[e.slot].toLowerCase()),'',Bt('Förtrolla',()=>{if(!it||!canPay(e.cost))return;pay(e.cost);it.en=e.k;profUp('fortr',3);cntAdd('craft');recalc();LK=look();msg(iname(it)+' är förtrollat: '+e.n);dirty=1;renderPnl()},'gold',!it||!canPay(e.cost)))})))};
let tmPrev=null;const tmLook=()=>{if(!tmPrev)return lkFull();const sv=hero.tm[tmPrev.s];hero.tm[tmPrev.s]=tmPrev.o;let lk;try{lk=Object.assign({},lkFull(),look())}finally{if(sv==null)delete hero.tm[tmPrev.s];else hero.tm[tmPrev.s]=sv}return lk};
PANELS.barber=T2=>{T2.textContent='Barberaren';pnlB.append(tabs(barbTab,[['ut','Utseende'],['tm','Transmog']],k=>barbTab=k));
 if(barbTab==='ut'){if(!barbAp)barbAp=hero.app.slice();const c2=el('canvas',{width:240,height:200,style:'width:120px;height:100px;display:block;margin:0 auto'});pnlB.append(c2);drawPrevOn(c2,hero.cls,hero.race,Object.assign({},LK,{ap:barbAp}));
  pnlB.append(apControls(barbAp,()=>renderPnl()));pnlB.append(el('div',{className:'row'},Bt('Spara · 50 guld',()=>{if(hero.gold<50){msg('Inte nog med guld');return}hero.gold-=50;hero.app=barbAp.slice();barbAp=null;dirty=1;msg('Snyggt!');closePnl()},'gold'),Bt('Avbryt',()=>{barbAp=null;closePnl()})));return}
 pnlB.append(el('div',{className:'stmark'}),Pp('Transmog låter föremålen du bär se ut som andra föremål du någon gång haft. Tryck på ett utseende för att förhandsvisa, sedan Använd · 20 guld.'));
 if(tmPrev){const [b0]=tmPrev.o.split('|');pnlB.append(el('div',{className:'row'},Pp('Förhandsvisar: '+SLN[tmPrev.s]+' som '+b0,''),Bt('Använd · 20 guld',()=>{if(hero.gold<20){msg('Inte nog med guld');return}hero.gold-=20;hero.tm[tmPrev.s]=tmPrev.o;tmPrev=null;LK=look();LKF=lkFull();dirty=1;msg('Nytt utseende!');renderPnl()},'gold'),Bt('Avbryt',()=>{tmPrev=null;renderPnl()})))}
 for(const s of ['vapen','hjalm','axlar','rustning','handskar','stovlar','mantel']){const opts=hero.coll.filter(c=>c.startsWith(s+'|')).map(c=>c.slice(s.length+1));if(!opts.length)continue;
  pnlB.append(H3(SLN[s]+(hero.tm[s]?' · '+hero.tm[s].split('|')[0]:'')),el('div',{className:'tabs'},Bt('Eget',()=>{tmPrev=null;delete hero.tm[s];LK=look();LKF=lkFull();dirty=1;renderPnl()},!hero.tm[s]&&!(tmPrev&&tmPrev.s===s)?'gold':''),...opts.slice(-12).map(o=>{const [b,r]=o.split('|');const btn=Bt(b,()=>{tmPrev=hero.tm[s]===o?null:{s,o};renderPnl()},(tmPrev?tmPrev.s===s&&tmPrev.o===o:hero.tm[s]===o)?'gold':'');if(tmPrev&&tmPrev.s===s&&tmPrev.o===o)btn.style.outline='2px solid #fff';btn.style.color=RAR[+r].c;return btn})))}stilLayout(tmLook)};
function pVendor(T2){T2.textContent='Handlaren';
 pnlB.append(Pp('Guld: '+hero.gold+' · läkedrycker: '+hero.pots));
 const junk=hero.bag.filter(i=>i.r===0&&i.s!=='pet'&&!i.lk);
 pnlB.append(el('div',{className:'row'},Bt('Sälj ur väskan',()=>{sellSel=null;openPnl('sell')},'gold'),Bt('Köp läkedryck · 20 guld',()=>{if(hero.gold<20){msg('Inte nog med guld');return}hero.gold-=20;hero.pots++;dirty=1;renderPnl()},'gold'),Bt('Sälj alla vanliga ('+junk.length+')',()=>{let s=0;for(const i of junk)s+=i.v;hero.bag=hero.bag.filter(i=>!junk.includes(i));hero.gold+=s;msg('+'+s+' guld');dirty=1;renderPnl()},'',!junk.length)));
 pnlB.append(H3('Nybörjarens set · 40 guld per del'),el('div',{className:'row',style:'margin-top:0'},...SETSLOTS.map(k=>Bt(SLN[k],()=>{if(hero.gold<40){msg('Inte nog med guld');return}if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.gold-=40;bagAdd(mkSet('n',k,Math.max(5,Math.min(12,hero.lvl)),hero.cls));msg('Köpte '+SLN[k].toLowerCase()+' ur Nybörjarens set');dirty=1;renderPnl()}))));
 pnlB.append(H3('Stallet'),el('div',{className:'list'},...['skelett','raptor','grip'].map(k=>{const m=MOUNTS[k],own=hero.mounts.includes(k),lvOk=!m.lvl||hero.lvl>=m.lvl;return LI(m.n+(m.fly?' · flyger':''),own?'Du äger den':m.d,'',Bt(own?'Ägd':m.cost+' guld',()=>{if(own||!lvOk||hero.gold<m.cost)return;hero.gold-=m.cost;hero.mounts.push(k);hero.mount=k;msg('Nytt riddjur: '+m.n);dirty=1;renderPnl()},'gold',own||!lvOk||hero.gold<m.cost))})));
 pnlB.append(H3('Husdjur'),LI('Flygande lykta','Lyser upp mörkret runt dig','',Bt('500 guld',()=>{if(hero.gold<500)return;if(!bagAdd(mkPet('lykta'))){msg('Väskan är full');return}hero.gold-=500;msg('Lyktan ligger i väskan');dirty=1;renderPnl()},'gold',hero.gold<500)))}
PANELS.vendor=pVendor;
let barbAp=null;
function drawPrevOn(c2,cls2,race2,lk,pf,zm){const pc=c2.getContext('2d'),old=g,z=zm||1,K=2.25*c2.width/240*z;g=pc;pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,c2.width,c2.height);pc.setTransform(K,0,0,K,53*K*(1/z-1),93*K*(1/z-1));try{drawHero(53,86,cls2,race2,lk,pf==null?Math.PI/2:pf,0,0,0,0,false,performance.now()/1000)}finally{g=old}}
function bagDraw(){const c=$('#bagCv');if(!c||!hero)return;try{drawPrevOn(c,hero.cls,hero.race,charLook(),bagF)}catch(e){}}
function setGen(ap,j){ap[9]=j;if(j===1){ap[2]=0;if(!ap[0]||ap[0]===4)ap[0]=1}}
function genButtons(ap,onCh){return el('div',{className:'tabs'},...GEN.map((v,j)=>{const b=el('button',{type:'button',textContent:v,on:()=>{setGen(ap,j);onCh()}});b.setAttribute('aria-pressed',String((ap[9]|0)===j));return b}))}
function apControls(ap,onCh){const wrap=el('div');const row=(label,list,i,sw)=>{wrap.append(el('h3',{className:'small',textContent:label,style:'margin:10px 0 6px'}),el('div',{className:'tabs'},...list.map((v,j)=>{const b=el('button',{type:'button',on:()=>{ap[i]=j;onCh()}});b.setAttribute('aria-pressed',String((ap[i]|0)===j));if(sw){b.style.cssText='width:40px;min-height:40px;padding:0;background:'+v;b.setAttribute('aria-label',label+' '+(j+1))}else b.textContent=v;return b})))};
 if(!ap.noGen){wrap.append(el('h3',{className:'small',textContent:'Kön',style:'margin:10px 0 6px'}),genButtons(ap,onCh))}row('Frisyr',HS,0);row('Hårfärg',HC,1,1);if((ap[9]|0)!==1)row('Skägg',BD,2);row('Krigsmålning',TP,3);row('Ögon',EC,4,1);row('Kropp',BOD,5);row('Horn',HRN,6);row('Svans',TAIL,7);row('Ärr',SCAR,8);return wrap}
const SMR=[{n:'Järnsmide',req:1,ilv:6,cost:{jarn:6}},{n:'Silversmide',req:25,ilv:14,cost:{silver:6,jarn:2}},{n:'Mörkstålssmide',req:60,ilv:25,cost:{mork:6,silver:2}},{n:'Mästersmide',req:85,ilv:45,cost:{mork:10,rubin:1}}];
const ALR=[{n:'Läkedrycker ×2',req:1,cost:{lakeort:2},f:()=>{hero.pots+=2}},{n:'Frostelixir (+25 % försvar)',req:20,cost:{frostblomma:2},f:()=>{hero.elix.frost++}},{n:'Eldelixir (+25 % skada)',req:45,cost:{eldrot:2,frostblomma:1},f:()=>{hero.elix.eld++}}];
const costTxt=c=>Object.keys(c).map(k=>c[k]+' '+MATN[k].toLowerCase()+' ('+(hero.mat[k]||0)+')').join(', ');
const canPay=c=>Object.keys(c).every(k=>(hero.mat[k]||0)>=c[k]);
const pay=c=>{for(const k in c)hero.mat[k]-=c[k]};
function skillUp(k,req){const s=hero.prof[k];hero.prof[k]=Math.min(100,Math.round((s+(s<req+30?3:1))*10)/10)}
let smSlot='vapen';
const UPC=[100,95,90,80,70,60,50,40,30,20];
let smSlotL='vapen';
const LSETC=()=>LSET[hero.cls]||'Titanens',legLv=()=>Math.min(65,Math.max(30,hero.lvl+3)),LCOST=s=>({orb:s==='vapen'||s==='rustning'?3:2,mork:4}),WCOST=t=>({orb:100*2**(t-1)});
function wingPrev(c2,t){const pc2=c2.getContext('2d'),old=g;g=pc2;try{pc2.setTransform(1,0,0,1,0,0);pc2.clearRect(0,0,c2.width,c2.height);const k2=1.3*Math.min(1,1.45/(.75+Math.min(10,t)*.14));pc2.setTransform(k2,0,0,k2,0,0);drawHero(120/k2,188/k2,hero.cls,hero.race,Object.assign({},LKF,{wt:t,mo:undefined,fo:undefined,st:undefined,em:undefined}),Math.PI/2,0,0,0,0,false,performance.now()/1000)}catch(e){}finally{g=old}}
function legendify(it){const m=RAR[4].m/RAR[it.r].m;for(const k of ['dmg','def','hp','mp','res','crit','block','hit','dodge'])it[k]=Math.round((it[k]||0)*m);for(let i=it.r;i<4;i++)affRoll(it,pickAff(it.s),3);if(!it.set&&LEG[it.s])it.n=LEG[it.s][Math.random()*LEG[it.s].length|0];if(it.s==='vapen'&&!it.fx)it.fx=Object.keys(FXN)[Math.random()*4|0];it.r=4}
function pLeg(){const t=hero.wing|0,sc=setCount().l||0;
 pnlB.append(Pp('Legendariska orber: '+(hero.mat.orb||0)+'. Varje raidboss släpper alltid orber (Ärkedemonen fler, och mer på Heroisk och Mytisk). De används till uppgraderingar och lysande vingar.'));
 if(0)pnlB.append(H3('Setbonus · '+sc+'/8 på dig'),el('div',{className:'list'},...[[2,SETS.l.b2],[4,SETS.l.bonus],[6,SETS.l.b6],[8,SETS.l.b8]].map(([n,d])=>LI(n+' delar',d,sc>=n?'#ff8a1e':'#7a6a5a'))));
 const c=LCOST(smSlotL),lv=legLv(),b=smSlotL==='vapen'?CLW[hero.cls][0]:SL[smSlotL][0],ok=canPay(c)&&hero.gold>=300;
 pnlB.append(Pp('Legendariska set faller endast från bossar.'));
 pnlB.append(H3('Uppgradera befintlig gear'),Pp('Upphöj ett befintligt legendariskt föremål upp till ★★★. Legendariska föremål får nytt namn och sken — stjärnorna ger ingen extra styrka. Set, socklar, förtrollningar och +nivåer behålls.','small'));
 {const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet'&&!i.imm&&i.r>=4);pnlB.append(el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
  if(sel&&pool.includes(sel)){const it=sel,leg=it.r>=4,lp=it.lp|0;
   if(leg&&lp>=3)pnlB.append(itemDetail(it,[Pp('Max ★★★','')]));
   else{const oc=leg?2:[4,3,2,2][it.r],gc=leg?300*(lp+1):200,ok=(hero.mat.orb||0)>=oc&&hero.gold>=gc;
    pnlB.append(itemDetail(it,[Pp((leg?'Upphöj till '+'★'.repeat(lp+1):'Gör legendariskt')+': '+oc+' orber ('+(hero.mat.orb||0)+') · '+gc+' guld',''),Bt(leg?'Upphöj':'Gör legendariskt',()=>{if(!leg||(hero.mat.orb||0)<oc||hero.gold<gc)return;hero.mat.orb-=oc;hero.gold-=gc;if(leg)it.lp=lp+1;it.v=value(it);collect(it);recalc();LK=look();skillUp('smide',60);cntAdd('craft');msg(iname(it)+'!');snd('lvl');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});dirty=1;renderPnl()},'gold',!ok)]))}}}
 pnlB.append(H3('Demonvingar · '+(t?'nivå '+t:'inga ännu')));const cw=el('canvas',{width:240,height:200,style:'width:180px;height:150px;display:block;margin:0 auto'});pnlB.append(cw);wingPrev(cw,Math.min(30,t+1));
 pnlB.append(Pp((t?'Nu: +'+2*t+' % på alla värden. Förhandsvisning av nivå '+(t+1)+'. ':'')+'Varje nivå ger +2 % på alla värden (skada, liv, mana, försvar och PvP-motstånd). Vingarna växer och glöder starkare för varje nivå. Priset dubblas varje gång.','small'));
 if(t<30){const n=t+1,wc=WCOST(n),ok2=canPay(wc);pnlB.append(LI(t?'Förstärk vingarna till nivå '+n:'Skapa demonvingar',costTxt(wc),'#ff5a2a',Bt(t?'Förstärk':'Skapa',()=>{if(!canPay(wc)||(hero.wing|0)!==t)return;pay(wc);hero.wing=n;hero.wingHide=false;recalc();msg(n===1?'Demonvingar växer ur din rygg!':'Vingarna växer · nivå '+n);snd('boss');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6},{k:'boom',x:P.x,y:P.y,r:90,t:.45,m:.45});dirty=1;renderPnl()},'gold',!ok2)))}}
PANELS.smith=T2=>{T2.textContent='Smedjan';pnlB.append(tabs(smTab,[['smide','Smide'],['leg','Legendariskt'],['lader','Läder'],['upp','Uppgradera']],k=>smTab=k));
 if(smTab==='smide'){pnlB.append(Pp('Smide: '+Math.floor(hero.prof.smide)+' · högre färdighet ger bättre chans till Epic-utrustning.'));
  pnlB.append(H3('Vad ska smidas?'),tabs(smSlot,['vapen','hjalm','axlar','rustning','handskar','stovlar'].map(k=>[k,SLN[k]]),k=>smSlot=k));
  pnlB.append(el('div',{className:'list'},...SMR.map(r=>{const ok=hero.prof.smide>=r.req&&canPay(r.cost);return LI(r.n+' · nivå '+r.ilv,costTxt(r.cost)+(hero.prof.smide<r.req?' · kräver smide '+r.req:''),'',Bt('Smid',()=>{if(hero.bag.length>=BAG){msg('Väskan är full');return}pay(r.cost);const it=mkItem(r.ilv,.05+hero.prof.smide/400,hero.cls,smSlot);bagAdd(it);skillUp('smide',r.req);cntAdd('craft');msg('Smidde: '+it.n);dirty=1;renderPnl()},'gold',!ok))})))}
 else if(smTab==='leg'){pLeg();pMountUp()}
 else if(smTab==='lader'){pnlB.append(Pp('Läder får du när du dödar vilddjur. Flå: '+Math.floor(hero.prof.flan)),LI('Läderutrustning · nivå '+hero.lvl,'6 läder ('+(hero.mat.lader||0)+')','',Bt('Tillverka',()=>{if(hero.bag.length>=BAG||(hero.mat.lader||0)<6)return;hero.mat.lader-=6;const it=mkItem(hero.lvl,.08+hero.prof.flan/300,hero.cls,['rustning','handskar','stovlar','axlar'][Math.random()*4|0]);bagAdd(it);profUp('flan',2);cntAdd('craft');msg('Tillverkade: '+it.n);dirty=1;renderPnl()},'gold',(hero.mat.lader||0)<6)))}
 else{const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet');pnlB.append(Pp('Uppgradera ett föremål upp till +10. Varje nivå ger +8 % på alla värden. Från +4 kan ett misslyckande sänka nivån.'),el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
  if(sel&&pool.includes(sel)){const it=sel,up=it.up||0;if(up>=10)pnlB.append(itemDetail(it,[Pp('Max nivå','')]));else{const ore=it.lv<14?'jarn':it.lv<25?'silver':'mork',gc=Math.round(40*(up+1)*(1+it.lv/20)),ch=UPC[up];
   pnlB.append(itemDetail(it,[Pp('+'+(up+1)+': '+ch+' % chans · '+gc+' guld · 2 '+MATN[ore].toLowerCase()+' ('+(hero.mat[ore]||0)+')',''),Bt('Uppgradera',()=>{if(hero.gold<gc||(hero.mat[ore]||0)<2)return;hero.gold-=gc;hero.mat[ore]-=2;if(Math.random()*100<ch){it.up=up+1;if(it.up>=7)cntAdd('up7');msg(iname(it)+'!');snd('lvl');fxAdd({k:'ring',x:P.x,y:P.y,r:80,c:'#ffd34d',t:.6,m:.6})}else if(up>=4){it.up=up-1;msg('Misslyckades! Föremålet tappade en nivå');snd('hurt')}else{msg('Misslyckades');snd('hurt')}skillUp('smide',1);recalc();dirty=1;renderPnl()},'gold',hero.gold<gc||(hero.mat[ore]||0)<2)]))}}}};
PANELS.alch=T2=>{T2.textContent='Alkemisten';pnlB.append(Pp('Alkemi: '+Math.floor(hero.prof.alkemi)));
 pnlB.append(el('div',{className:'list'},...ALR.map(r=>{const ok=hero.prof.alkemi>=r.req&&canPay(r.cost);return LI(r.n,costTxt(r.cost)+(hero.prof.alkemi<r.req?' · kräver alkemi '+r.req:''),'',Bt('Brygg',()=>{pay(r.cost);r.f();skillUp('alkemi',r.req);cntAdd('craft');msg('Bryggde: '+r.n);dirty=1;renderPnl()},'gold',!ok))})));
 pnlB.append(Pp('Elixiren dricker du i väskan under Material.','small','margin-top:8px'))};
PANELS.pvpv=T2=>{T2.textContent='Gladiatormästaren';const lv=Math.max(10,hero.lvl);pnlB.append(el('div',{className:'row',style:'font:800 18px Cinzel,serif;color:var(--gold);margin:2px 0 6px'},'Din ära: '+hero.honor),Pp('Ära får du genom att vinna slagfält (+60, förlust +20) och besegra spelare i PvP (+15).'),Pp('Arenarating: '+hero.ar+' (säsong '+hero.arS+') · '+FAN[FA(hero.race)]+'. I Brandgapet kan du bara anfalla den andra fraktionen. På Slagfältet slåss din grupp mot alla andra, oavsett fraktion. I arenan får alla slåss mot alla.'));
 pnlB.append(el('div',{className:'row'},Bt('Gå till Slagfältet',()=>travel('bg'),'gold')));
 pnlB.append(H3('PvP-utrustning'),el('div',{className:'list'},...SLOTS.map(k=>LI('Gladiatorns '+(k==='vapen'?CL[hero.cls].w:SL[k][0]).toLowerCase()+' · nivå '+lv,PVPCOST[k]+' ära',RAR[3].c,Bt('Köp',()=>{if(hero.honor<PVPCOST[k]){msg('Du behöver '+(PVPCOST[k]-hero.honor)+' ära till · du har '+hero.honor);return}if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.honor-=PVPCOST[k];bagAdd(mkPvp(k,lv,hero.cls));msg('Köpte PvP-utrustning');dirty=1;renderPnl()},hero.honor<PVPCOST[k]?'':'gold')))));
 const own=hero.mounts.includes('varg');pnlB.append(H3('Riddjur'),LI('Demonvarg',own?'Du äger den':'300 ära','#ff7a5a',Bt(own?'Ägd':'Köp',()=>{if(hero.honor<300){msg('Du behöver '+(300-hero.honor)+' ära till · du har '+hero.honor);return}hero.honor-=300;hero.mounts.push('varg');hero.mount='varg';msg('Nytt riddjur: Demonvarg');dirty=1;renderPnl()},own||hero.honor<300?'':'gold',own)));
 pnlB.append(H3('Prislistan'));bountyList(pnlB)};

/* =================== chat, emotes =================== */
const CHN={a:'Allmän',h:'Handel',p:'Grupp',g:'Klan',w:'Viska',s:'System',n:'Nära'},CHC={a:'#f3ead8',h:'#ffcf6a',p:'#8fd0ff',g:'#7dff9a',w:'#ff9ce8',s:'#f2d04a',n:'#ffb27a'};
const chatLog=[];let chatCh='a',whisperTo='',whisperName='';
function addChat(ch,n,t){chatLog.push({ch,n,t,at:performance.now()});if(chatLog.length>80)chatLog.shift();renderChatLog()}
/* v220 · bild-URL:er i chatten — http(s)-URL som slutar på bildändelse (även med query-string).
   Bara http/https, aldrig javascript:/data:. URL:en valideras med new URL + protokollkoll;
   bilden byggs med DOM-noder (aldrig innerHTML) så länktexten kan inte injicera HTML. */
const IMGRE=/https?:\/\/[^\s<>"']+?\.(?:png|jpe?g|gif|webp)(?:[?#][^\s<>"']*)?(?=[\s<>"'.,;:!?)]|$)/gi;
function chatImgs(t){const out=[];IMGRE.lastIndex=0;let m;while((m=IMGRE.exec(t))&&out.length<2){const u=m[0].replace(/[.,;:!?)]+$/,'');try{const p=new URL(u);if(p.protocol==='http:'||p.protocol==='https:')out.push(p.href)}catch(e){}}return out}
/* v221 · URL:en skrivs aldrig ut — chatNoImgs stryker bild-URL:er ur den visade texten
   (lagrad text orörd). Kvarvarande text städas: dubbla mellanslag + mellanslag före skiljetecken. */
function chatNoImgs(t){return t.replace(IMGRE,'').replace(/\s{2,}/g,' ').replace(/\s+([.,;:!?])/g,'$1').trim()}
function renderChatLog(){const c=$('#clog');if(!c)return;const open=!chatF.hidden,now=performance.now();const L=chatLog.slice(open?-30:-12);
 c.replaceChildren(...L.map(l=>{const d=el('div');const b=el('b',{textContent:'['+CHN[l.ch]+'] '+l.n+': '});b.style.color=CHC[l.ch];d.append(b);const txt=chatNoImgs(l.t);if(txt)d.append(document.createTextNode(txt));
 for(const u of chatImgs(l.t)){const im=el('img',{src:u,loading:'lazy',className:'cimg',alt:'Bild från chatten'});im.onerror=()=>im.remove();d.append(im)}return d}));c.classList.toggle('open',open);c.scrollTop=c.scrollHeight}
setInterval(()=>{if(chatLog.length)renderChatLog()},3000);
function sendChat(t){t=clean(t).slice(0,120);if(!t||!hero)return;if(t[0]==='/'){const c=t.slice(1).split(' ')[0].toLowerCase();const map={dansa:'dans',dans:'dans',vinka:'vinka',sitt:'sitt',skratta:'skratta',buga:'buga'};if(map[c]){emote(map[c]);return}}
 if(chatCh==='p'&&!P.party){msg('Du är inte i en grupp');return}if(chatCh==='g'&&!hero.guild){msg('Du är inte med i en klan');return}if(chatCh==='w'&&!whisperTo){msg('Välj vem du viskar till');return}
 if(chatCh==='a'||chatCh==='n'){P.say=chatNoImgs(t).slice(0,60);P.sayImg=chatImgs(t)[0]||null;P.bub=performance.now()}
 addChat(chatCh,hero.name+(chatCh==='w'?' → '+whisperName:''),t);
 if(room)room.emit('chat',{ch:chatCh,t,n:hero.name,z:Z.z,pid:P.party?P.party.id:'',g:hero.guild?hero.guild.id:'',to:whisperTo}).catch(()=>{})}
function onChat(m){if(m.sameTab||!hero)return;if(!nearOk(m))return;ttsChat(m);const d=m.data||{},ch=d.ch;const t=clean(d.t).slice(0,120),n=clean(d.n).slice(0,16)||'Någon';if(!t||!CHN[ch]||ch==='s')return;
 if(ch==='a'&&(!Z||d.z!==Z.z))return;if(ch==='p'&&(!P.party||d.pid!==P.party.id))return;if(ch==='g'&&(!hero.guild||d.g!==hero.guild.id))return;if(ch==='w'&&d.to!==myLab)return;
 if(ch==='w'){whisperTo=m.peer;whisperName=n}addChat(ch,n,t)}
function emote(k){if(!EMO[k])return;P.em={k,t:performance.now()};P.sayImg=null;if(k==='skratta'){P.say='Haha!';P.bub=performance.now()}if(k==='vinka'){P.say='Hej!';P.bub=performance.now()}}
/* =================== party =================== */
let pinv=null;
/* steg 2 (d) E3/D-R10: spåra utestående inbjudningar/förfrågningar så att acc/st bara
   accepteras som svar på något vi själva skickat (eller en jreq vi fått), med timeout.
   pinv/jreq-panelerna är samtycket; utan spårning kunde vem som helst tvinga sig in i
   en grupp (acc), tvinga på någon en grupp (st) eller upplösa den (dis). */
const PINV_TTL=300000; /* 5 min: en ärlig inbjudan ska hinna besvaras, sen dör den */
const pSentInv=new Map(),pSentJreq=new Map(),pSentAcc=new Map(),pRecvJreq=new Map();
function pTrack(map,key,val){const now=Date.now();for(const [k,v] of map)if(v.until<now)map.delete(k);map.set(key,Object.assign({until:now+PINV_TTL},val||{}))}
function pTracked(map,key){const v=map.get(key);if(!v)return null;if(v.until<Date.now()){map.delete(key);return null}return v}
/* steg 2 (c) D-R7/D-R5: vem får läka/skydda mig via nätverket? Bara en känd peer i samma
   zon, inom spelstegens max healrange (630 px: allyheal/healParty/pfList-far; spAlly
   450*1,4=630) + 120 px slack för presence-/interpolationsfördröjning och rörelse,
   som är i samma grupp eller samma raidzon (raid/raid2/drake) och inte är fiende.
   Botar/dockor skickar aldrig heal/spx via nätet (bothealern läker lokalt med heal(),
   spelaren läker bot/docka via emit-interceptorerna) så de bryts inte av detta. */
const HEAL_R=630,HEAL_SLACK=120,HEAL_RAIDZ=['raid','raid2','drake'];
function healSenderOk(m){const q=peers.get(m.peer);if(!q||q.bot||q.dummy||q.dead||!Z||q.z!==Z.z)return null;
 if(m.by&&q.by&&m.by!==q.by)return null; /* händelsens auth-uid ska vara peerens ägare */
 const x=Number.isFinite(q.tx)?q.tx:q.x,y=Number.isFinite(q.ty)?q.ty:q.y;
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x-P.x,y-P.y)>HEAL_R+HEAL_SLACK)return null;
 const grp=!!(P.party&&P.party.mem.some(v=>v.p===m.peer));
 if(!grp&&!HEAL_RAIDZ.includes(Z.z))return null;
 try{if(enemyPeer(q))return null}catch(e){}
 return q}
function partyInvite(q){if(!room){msg('Kräver uppkoppling');return}if(P.party&&P.party.lead!==myLab){msg('Bara gruppledaren kan bjuda in');return}if(P.party&&P.party.mem.length>=5){msg('Gruppen är full');return}
 if(!P.party)P.party={id:myLab+'-'+Date.now().toString(36),lead:myLab,mem:[{p:myLab,n:hero.name}]};pTrack(pSentInv,q.id,{pid:P.party.id});room.emit('party',{to:q.id,op:'inv',pid:P.party.id,n:hero.name}).catch(()=>{});msg('Bjöd in '+q.n+' i gruppen')}
/* Fas B (b): gå med i en väns/gildemedlems grupp + resa dit */
function isFrGu(q){return!!(q&&(q.by&&hero.fr.some(f=>f.u===q.by)||(q.gn&&hero.guild&&q.gn===hero.guild.n)))}
function partyJoinReq(q){if(!room){msg('Kräver uppkoppling');return}pTrack(pSentJreq,q.id);room.emit('party',{to:q.id,op:'jreq',n:hero.name}).catch(()=>{});msg('Frågade '+q.n+' om att få gå med i gruppen')}
function peerTravel(q){if(performance.now()-P.lastAct<5000){msg('Inte i strid');return}const bz=q.bz||q.z;if(bz==='bg')travel('bg',{bgInst:q.ri||undefined});else if(isRaidZ(bz)||isDung(bz))travel(bz);else travel(bz,{x:q.x+40,y:q.y})}
function partyBroadcast(){if(!P.party||!room)return;for(const m of P.party.mem)if(m.p!==myLab)room.emit('party',{to:m.p,op:'st',pid:P.party.id,lead:P.party.lead,mem:P.party.mem}).catch(()=>{})}
function partyLeave(){if(!P.party)return;pSentInv.clear();pSentAcc.clear();if(room){if(P.party.lead===myLab){for(const m of P.party.mem)if(m.p!==myLab)room.emit('party',{to:m.p,op:'dis',pid:P.party.id}).catch(()=>{})}else room.emit('party',{to:P.party.lead,op:'lv',pid:P.party.id}).catch(()=>{})}P.party=null;msg('Du lämnade gruppen')}
function onParty(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;
 if(d.op==='inv'){if(P.party&&P.party.mem.length>1){room.emit('party',{to:m.peer,op:'no'}).catch(()=>{});return}pinv={from:m.peer,pid:String(d.pid).slice(0,60),n:clean(d.n).slice(0,16),until:Date.now()+PINV_TTL};openPnl('pinv')}
 else if(d.op==='acc'){if(!P.party||P.party.lead!==myLab||d.pid!==P.party.id||P.party.mem.length>=5)return;
  /* acc bara som svar på vår inbjudan till just den peeren, eller på en jreq från den */
  const inv=pTracked(pSentInv,m.peer);if(!(inv&&inv.pid===P.party.id)&&!pTracked(pRecvJreq,m.peer))return;
  pSentInv.delete(m.peer);pRecvJreq.delete(m.peer);
  if(!P.party.mem.some(x=>x.p===m.peer))P.party.mem.push({p:m.peer,n:clean(d.n).slice(0,16)});partyBroadcast();msg(clean(d.n)+' gick med i gruppen')}
 else if(d.op==='st'){if(m.peer!==d.lead||d.lead===myLab)return;const pid=String(d.pid||'').slice(0,60);if(!pid)return;
  const mem=(Array.isArray(d.mem)?d.mem:[]).slice(0,5).map(x=>({p:String(x&&x.p),n:clean(x&&x.n).slice(0,16)}));
  if(mem.length<2||!mem.some(x=>x.p===myLab)||!mem.some(x=>x.p===d.lead)||mem.some(x=>!x.p||x.p==='undefined')||new Set(mem.map(x=>x.p)).size!==mem.length)return;
  /* st är legitim bara som uppdatering av gruppen vi redan är med i (samma pid+ledare)
     eller som svar på acc vi själva skickade till ledaren för just den gruppen */
  const mine=!!(P.party&&P.party.id===pid&&P.party.lead===d.lead),acc=pTracked(pSentAcc,m.peer);
  if(!mine&&!(acc&&acc.pid===pid))return;if(acc&&acc.pid===pid)pSentAcc.delete(m.peer);
  P.party={id:pid,lead:String(d.lead),mem}}
 else if(d.op==='lv'){if(P.party&&P.party.lead===myLab&&d.pid===P.party.id&&P.party.mem.some(x=>x.p===m.peer)){P.party.mem=P.party.mem.filter(x=>x.p!==m.peer);partyBroadcast();if(P.party.mem.length<=1)P.party=null}}
 else if(d.op==='dis'){/* bara ledaren kan upplösa/sparka (kick skickar också dis, från ledaren) */
  if(P.party&&P.party.id===d.pid&&m.peer===P.party.lead){P.party=null;pSentInv.clear();pSentAcc.clear();msg('Gruppen upplöstes')}}
 else if(d.op==='jreq'){if(P.party&&P.party.lead!==myLab){room.emit('party',{to:m.peer,op:'jno'}).catch(()=>{});return}pTrack(pRecvJreq,m.peer);jreq={from:m.peer,n:clean(d.n).slice(0,16),until:Date.now()+PINV_TTL};openPnl('jreq')}
 else if(d.op==='jno'){if(pTracked(pSentJreq,m.peer)){pSentJreq.delete(m.peer);msg('Tackade nej till att du går med i gruppen')}}
 else if(d.op==='no'){if(pTracked(pSentInv,m.peer)){pSentInv.delete(m.peer);msg('Personen är redan i en grupp')}}}
PANELS.pinv=T2=>{T2.textContent='Gruppinbjudan';if(!pinv){askDone();return}pnlB.append(Pp(pinv.n+' bjuder in dig i en grupp. I grupp delar ni erfarenhet och har en egen chattkanal.',''),el('div',{className:'row'},
 Bt('Gå med',()=>{if(pinv.until&&pinv.until<Date.now()){pinv=null;askDone();msg('Inbjudan har gått ut');return}pTrack(pSentAcc,pinv.from,{pid:pinv.pid});if(room)room.emit('party',{to:pinv.from,op:'acc',pid:pinv.pid,n:hero.name})?.catch(()=>{});P.party=null;pinv=null;askDone()},'gold'),Bt('Nej tack',()=>{pinv=null;askDone()})))};
let jreq=null;
PANELS.jreq=T2=>{T2.textContent='Gruppförfrågan';if(!jreq){askDone();return}pnlB.append(Pp(jreq.n+' vill gå med i din grupp.',''),el('div',{className:'row'},
 Bt('Bjud in',()=>{const q=peers.get(jreq.from),n=jreq.n;jreq=null;askDone();if(q)partyInvite(q);else msg(n+' är inte här längre')},'gold'),Bt('Nej tack',()=>{pRecvJreq.delete(jreq.from);if(room)room.emit('party',{to:jreq.from,op:'jno'})?.catch(()=>{});jreq=null;askDone()})))};
/* =================== guild (db) =================== */
let gUnsub=null,gData=null,gInv=null;
const guildLv=()=>gData?Math.min(20,Math.floor(Math.sqrt((gData.xp||0)/300))+1):0;
function guildSub(){if(gUnsub){gUnsub();gUnsub=null}gData=null;if(!db||!uid||!hero||!hero.guild)return;const gid=hero.guild.id;
 gUnsub=db.doc('guilds/'+gid).onSnapshot(s=>{if(!hero||!hero.guild||hero.guild.id!==gid)return;if(!s.exists){gData=null;/* död klanreferens (klanen raderad/upplöst): rensa så skapa-formuläret visas igen i stället för evigt "Hämtar klanen…" (Robin v717) */if(!s.metadata||!s.metadata.fromCache){hero.guild=null;dirty=1;try{save()}catch(e){}msg('Din gamla klan finns inte längre — grunda en ny här');if(pnlK==='soc'&&socTab==='guild')renderPnl()}return}const d=s.data()||{};const m={};for(const k in (d.m||{})){const v=d.m[k];if(v&&typeof v==='object')m[k]={n:clean(v.n).slice(0,16),r:v.r==='Mästare'?'Mästare':'Medlem',t:num(v.t)}}
  gData={n:clean(d.n).slice(0,20),o:String(d.o||''),m,xp:Math.max(0,num(d.xp)),g:Math.max(0,num(d.g)|0),bank:fixList(d.bank,40),up:Object.fromEntries(Object.keys(GUP).map(k=>[k,!!(d.up&&d.up[k])])),log:(Array.isArray(d.log)?d.log:[]).slice(-30).map(x=>clean(x).slice(0,90)),gq:d.gq&&typeof d.gq==='object'?{wk:String(d.gq.wk||''),k:Math.max(0,num(d.gq.k)|0)}:null};
  if(!m[uid]&&s.metadata&&!s.metadata.fromCache){hero.guild=null;gData=null;msg('Du är inte längre med i klanen');dirty=1}if(pnlK==='soc'&&socTab==='guild')renderPnl()},()=>{gUnsub=null})}
let guildCreating=false,guildDraft='',guildMsg='';
async function guildCreate(name){name=clean(name).slice(0,20);
 const fail=t=>{msg(t);return t};
 if(guildCreating)return fail('Grundar redan — vänta lite');
 if(hero&&hero.guild)return fail('Du är redan med i klanen '+hero.guild.n);
 if(name.length<3)return fail('Namnet måste ha minst 3 tecken');
 if(!db||!uid)return fail('Klaner kräver att du är inloggad (inte offline/gäst utan uppkoppling)');
 if(hero.gold<100)return fail('Det kostar 100 guld — du har '+hero.gold+', det saknas '+(100-hero.gold));
 guildCreating=true;
 /* permission-denied (Robin v718, online): reglerna kräver o == auth.uid.
    Hämta färsk auth-uid precis före skrivning (inloggning kan ha bytts
    sedan boot) och försök en gång till med nytt id vid denied. */
 try{const u=await cl.use('user');const fresh=u&&await u.id();if(fresh)uid=fresh}catch(e){}
 const attempt=async()=>{const id='g'+nid();await db.doc('guilds/'+id).set({n:name,o:uid,m:{[uid]:{n:hero.name,r:'Mästare',t:Date.now()}},xp:0,g:0,bank:[]});return id};
 try{let id;try{id=await attempt()}catch(e){if(!e||e.code!=='permission-denied')throw e;try{const u=await cl.use('user');const fresh=u&&await u.id();if(fresh)uid=fresh}catch(e2){}id=await attempt()}
 hero.gold-=100;hero.guild={id,n:name};guildSub();msg('Klanen '+name+' är grundad!');save();renderPnl();return null}catch(e){console.warn('guildCreate',e);const denied=e&&e.code==='permission-denied';return fail('Det gick inte att skapa klanen: '+((e&&e.code)||(e&&e.message)||'okänt fel')+(denied?'. Firestore-reglerna nekade skrivningen trots inloggning — reglerna i Firebase Console måste tillåta create på guilds med o = din uid (se firestore.rules).':'. Är du inloggad? Försök igen.'))}finally{guildCreating=false}}
async function guildJoin(id,n){if(!db||!uid)return;try{await db.doc('guilds/'+id).update({m:{[uid]:{n:hero.name,r:'Medlem',t:Date.now()}}});hero.guild={id,n};guildSub();msg('Välkommen till '+n+'!');save()}catch(e){msg('Det gick inte att gå med')}}
async function guildLeave(){if(!hero.guild||!db)return;const id=hero.guild.id;try{await db.doc('guilds/'+id).update({m:{[uid]:null}})}catch(e){}hero.guild=null;guildSub();msg('Du lämnade klanen');save();renderPnl()}
async function guildMod(fn){if(!db||!hero.guild)return false;const ref=db.doc('guilds/'+hero.guild.id);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return false}const s=await ref.get();if(!s.exists)return false;const d=s.data();const patch=fn(d);if(!patch)return false;await ref.update(patch);return true}catch(e){msg('Försök igen');return false}}
async function guildAddGold(gid,v){if(!db||!uid)return;const ref=db.doc('guilds/'+gid);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired)return;const s=await ref.get();if(s.exists)await ref.update({g:Math.max(0,num(s.data().g))+v})}catch(e){}}
setInterval(()=>{if(gxBuf>0&&hero&&hero.guild&&db){const v=gxBuf;gxBuf=0;guildMod(d=>({xp:Math.max(0,num(d.xp))+v}))}},60000);
/* =================== friends, duel, inspect, social events =================== */
/* Steg 2 (klient-fuskskydd): duell kräver samtycke åt båda hållen. dOut = utmaning JAG
   skickat (dacc accepteras bara mot den, inom DUEL_REQ_MS); dreq = utmaning jag fått
   (samma zon, högst 900 px — samma radie som duellen avbryts vid — och timeout).
   lak/pvpkill betalas bara för en död jag själv sett i presence (peerDeathSeen) efter
   att jag träffat avsändaren, en gång per observerad död + cooldown per avsändare.
   Meddelandet ensamt bevisar ingenting; presence är fortfarande avsändarstyrd, så en
   samarbetande alt eller fejkad död-flagga stoppas inte här — det kräver serverregler. */
const DUEL_REQ_MS=60000,DUEL_MS=300000,DUEL_R=900;
let dreq=null,dOut=null;const dReqCd=new Map(),pvpHits=new Map(),killPend=new Map(),killClaimed=new Map(),killCd=new Map();
const duelNear=q=>!!(q&&Z&&q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=DUEL_R);
function duelChallenge(q){if(!room||!q)return false;if(P.duel){msg('Du är redan i en duell');return false}
 if(!duelNear(q)){msg('Ni måste vara nära varandra i samma zon för att duellera');return false}
 dOut={to:q.id,n:q.n,at:Date.now()};room.emit('social',{to:q.id,op:'duel',n:hero.name}).catch(()=>{});return true}
function duelStart(id,n){P.duel={with:id,n:n,t0:Date.now(),safe0:safeAt(P.x,P.y)?1:0};dOut=null;dreq=null}
function duelWin(){if(!P.duel)return;msg('Du vann duellen mot '+P.duel.n+'!');cntAdd('duels');P.duel=null;snd('lvl')}
function duelTick(){if(!P.duel)return;if(P.duel.ar)return; /* arenaduell styrs av arEnd/arTick — spawnen är 1200 px isär, över DUEL_R, så avståndsgrinden får inte avbryta den */
 const q=peers.get(P.duel.with),now=Date.now();
 if(!q||q.z!==Z.z||Math.hypot(q.x-P.x,q.y-P.y)>DUEL_R){P.duel=null;msg('Duellen avbröts');return}
 if(P.duel.t0&&now-P.duel.t0>DUEL_MS){P.duel=null;msg('Duellen avbröts (tiden gick ut)');return}
 if(P.duel.endPend){if(q.dead||q.hp<=.01)duelWin();else if(now-P.duel.endPend>3000)P.duel.endPend=0}}
function notePvpHit(id){if(id)pvpHits.set(id,Date.now())}
/* Anropas från onPeers för varje peer: stämplar observerad död (alive->dead) och
   löser väntande lak/pvpkill som kom före presence-uppdateringen med döden. */
function peerDeathSeen(q){if(q.dead&&!q._pd)q.deadAt=Date.now();q._pd=!!q.dead;
 if(q.deadAt)for(const k of[...killPend.keys()]){const e=killPend.get(k);if(e.peer===q.id&&killClaim(e.kind,e.peer,e.data)!=='pend')killPend.delete(k)}}
function killClaim(kind,peer,d){const q=peers.get(peer),now=Date.now();
 if(!q||q.z!==Z.z)return false;
 if(kind==='lak'&&!laEnemy(q))return false;
 const hit=pvpHits.get(peer);if(!hit||now-hit>36000)return false; /* jag måste ha träffat avsändaren nyss */
 if(!q.deadAt||now-q.deadAt>10000)return'pend'; /* döden kanske inte hunnit synas i presence än */
 if(q.deadAt-hit>30000||hit-q.deadAt>2000)return false; /* träffen ska höra till den här döden */
 const key=kind+'|'+peer;
 if(killClaimed.get(key)===q.deadAt)return false; /* en gång per observerad död */
 if(now-(killCd.get(key)||0)<(kind==='lak'?5000:10000))return false;
 killClaimed.set(key,q.deadAt);killCd.set(key,now);
 if(kind==='lak'){laResult(true);return true}
 hero.honor+=15;hero.pvpk++;if(!hero.pvw||hero.pvw.w!==weekKey())hero.pvw={w:weekKey(),k:0};hero.pvw.k++;topK='';topWrite();MON=null;
 msg('Du besegrade '+q.n+' · +15 ära');
 if(inArena(P.x,P.y)){const opp=Math.max(0,Math.min(4000,num(q.ar,1500)));const E=1/(1+10**((opp-hero.ar)/400));hero.ar=Math.round(hero.ar+32*(1-E));msg('Seger! Arenarating: '+hero.ar)}
 if(q.by)claimBounty(q.by);dirty=1;return true}
function killMsg(kind,m){const r=killClaim(kind,m.peer,m.data||{});
 if(r==='pend')killPend.set(kind+'|'+m.peer,{kind:kind,peer:m.peer,data:m.data||{},at:Date.now()})}
setInterval(()=>{const now=Date.now();for(const[k,e]of[...killPend])if(now-e.at>6000||killClaim(e.kind,e.peer,e.data)!=='pend')killPend.delete(k)},500);
/* steg 2 (d) D-R10: guildinbjudan visas bara om avsändaren verkligen är med i guilden.
   Presence (gn/gid) ska stämma med inbjudan och medlemskapet verifieras mot guild-
   dokumentet (eller gData om vi själva är med i samma guild) med avsändarens auth-uid
   (m.by, som RTDB-reglerna binder till inloggningen) — inte mot namn i meddelandet. */
const ginvSeen=new Map();
async function ginvCheck(m,d){const gid=String(d.gid||''),gn=clean(d.gn).slice(0,20),n=clean(d.n).slice(0,16);
 if(!/^[A-Za-z0-9_-]{1,40}$/.test(gid)||!gn)return;
 const q=peers.get(m.peer);if(!q||q.bot||q.dummy||q.gn!==gn||(q.gid&&q.gid!==gid))return;
 const by=m.by||q.by;if(!by||(m.by&&q.by&&m.by!==q.by))return;
 let docN=gn;
 if(hero.guild&&hero.guild.id===gid&&gData&&gData.m&&gData.m[by])docN=gData.n||gn;
 else{if(!db)return;const now=Date.now();for(const [k,t] of ginvSeen)if(now-t>60000)ginvSeen.delete(k);
  const key=m.peer+':'+gid;if(now-(ginvSeen.get(key)||0)<5000||ginvSeen.size>=30)return;ginvSeen.set(key,now);
  try{const s=await db.doc('guilds/'+gid).get();if(!s.exists)return;const gd=s.data()||{};if(!(gd.m&&gd.m[by]))return;docN=clean(gd.n).slice(0,20)||gn}catch(e){return}}
 if(!hero)return;gInv={gid,gn:docN,n,until:Date.now()+300000};openPnl('ginv')}
function onSocial(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;if(d.op==='lak'){killMsg('lak',m);return}if(d.op==='gwk'){const q=peers.get(m.peer);if(q&&gwOn(q)){onGwKill();msg('Seger i klankriget!')}return}
 if(d.op==='ginv'){ginvCheck(m,d)}
 else if(d.op==='duel'){const q=peers.get(m.peer),now=Date.now();
  if(P.duel){if(room)room.emit('social',{to:m.peer,op:'dno'}).catch(()=>{});return}
  if(!duelNear(q)||P.dead>0)return; /* annan zon / för långt bort: ingen popup */
  if(dreq&&now-dreq.at<=DUEL_REQ_MS&&dreq.from!==m.peer)return; /* en väntande utmaning i taget */
  if(now-(dReqCd.get(m.peer)||0)<10000)return; /* popup-spam från samma avsändare */
  dReqCd.set(m.peer,now);dreq={from:m.peer,n:q.n,at:now};openPnl('dreq')}
 else if(d.op==='dacc'){const q=peers.get(m.peer);
  if(P.duel||!dOut||dOut.to!==m.peer||Date.now()-dOut.at>DUEL_REQ_MS||!duelNear(q))return; /* bara svar på MIN utmaning */
  duelStart(m.peer,q.n);msg('Duell mot '+P.duel.n+'! Den som först når 1 liv förlorar')}
 else if(d.op==='dend'){if(!P.duel||P.duel.ar||P.duel.with!==m.peer)return;const q=peers.get(m.peer);
  /* Motståndaren ska synas vid ~1 liv (presence-hp är andel, avrundad till 0,00/0,01)
     eller död. Annars vänta max 3 s på presence (duelTick) — fullt liv = ingen vinst. */
  if(q&&(q.dead||q.hp<=.01))duelWin();else P.duel.endPend=Date.now()}
 else if(d.op==='dno'){if(dOut&&dOut.to===m.peer){dOut=null;msg('Personen är upptagen')}}}
function duelLost(){if(!P.duel)return;if(room)room.emit('social',{to:P.duel.with,op:'dend'}).catch(()=>{});msg('Du förlorade duellen mot '+P.duel.n);P.duel=null}
PANELS.ginv=T2=>{T2.textContent='Klaninbjudan';if(!gInv){askDone();return}pnlB.append(Pp(gInv.n+' bjuder in dig till klanen '+gInv.gn+'.',''),el('div',{className:'row'},Bt('Gå med',()=>{if(hero.guild){msg('Lämna din klan först');return}const g2=gInv;gInv=null;askDone();guildJoin(g2.gid,g2.gn)},'gold'),Bt('Nej tack',()=>{gInv=null;askDone()})))};
PANELS.dreq=T2=>{T2.textContent='Duell';if(!dreq){askDone();return}pnlB.append(Pp(dreq.n+' utmanar dig på duell. Ingen dör, den som når 1 liv förlorar.',''),el('div',{className:'row'},Bt('Anta',()=>{const r=dreq;if(!r||Date.now()-r.at>DUEL_REQ_MS||P.duel||!duelNear(peers.get(r.from))){dreq=null;askDone();msg('Utmaningen har gått ut eller motståndaren är för långt bort');return}if(room)room.emit('social',{to:r.from,op:'dacc'})?.catch(()=>{});duelStart(r.from,r.n);askDone();msg('Duell! Kämpa!')},'gold'),Bt('Nej tack',()=>{if(room)room.emit('social',{to:dreq.from,op:'dno'})?.catch(()=>{});dreq=null;askDone()})))};
function gearScore(){let s=0;for(const k of SLOTS){const it=hero.eq[k];if(it)s+=Math.round(it.lv*(1+it.r*.25)+(it.up||0)*3)}return s}
function inspectData(){return{gs:gearScore(),sp:specOf()?specOf().n:'',gu:hero.guild?hero.guild.n:'',ac:achPts(),ar:hero.ar,eq:SLOTS.map(k=>{const it=hero.eq[k];return it?[k,iname(it).slice(0,30),it.r,it.lv]:null}).filter(Boolean)}}
PANELS.plr=T2=>{const q=peers.get(plrSel);if(!q){T2.textContent='Spelare';pnlB.append(Pp('Spelaren är inte här längre.'));return}T2.textContent=dispName(q.n,q.lk.ti);const iv=q.iv||{};
 pnlB.append(Pp(RC[q.r].n+' '+CL[q.c].n+' · nivå '+q.l+' · '+FAN[q.fa]+(iv.gu?' · <'+iv.gu+'>':'')+(iv.sp?' · '+iv.sp:''),''));
 const bts=[Bt('Handla',()=>{closePnl();tradeReq(q)}),Bt('Bjud in i grupp',()=>partyInvite(q)),...(isFrGu(q)?[Bt('Gå med i grupp',()=>partyJoinReq(q),'gold')]:[]),...(q.z!==Z.z?[Bt('Res dit',()=>peerTravel(q),'gold')]:[]),Bt('Utmana till duell',()=>{if(duelChallenge(q))msg('Utmanade '+q.n)}),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()})];
 if(hero.guild)bts.push(Bt('Bjud in i klan',()=>{if(!room)return;room.emit('social',{to:q.id,op:'ginv',gid:hero.guild.id,gn:hero.guild.n,n:hero.name}).catch(()=>{});msg('Bjöd in '+q.n+' till klanen')}));
 if(q.by&&!hero.fr.some(f=>f.u===q.by))bts.push(Bt('Lägg till vän',()=>{hero.fr.push({u:q.by,n:q.n});msg(q.n+' är nu din vän');dirty=1;renderPnl()}));
 pnlB.append(el('div',{className:'row'},...bts));
 pnlB.append(H3('Inspektera · gearscore '+(iv.gs||0)),kv([['Arenarating',iv.ar||1500],['Prestationspoäng',iv.ac||0]]),el('div',{className:'list',style:'margin-top:8px'},...(iv.eq||[]).map(e=>LI(e[1],SLN[e[0]]+' · nivå '+e[3],RAR[e[2]]?RAR[e[2]].c:''))));
 if(q.by&&db){const inp=el('input',{type:'number',inputMode:'numeric',min:10,value:'100',style:'width:120px'});pnlB.append(H3('Sätt pris på huvudet'),Pp('Den som besegrar '+q.n+' i PvP får guldet.'),el('div',{className:'row'},inp,Bt('Sätt pris',()=>placeBounty(q,Math.max(10,num(inp.value)|0)),'red')))}};
/* =================== bounty (db) =================== */
let bList=[],bLoadT=0;
async function placeBounty(q,amt){if(!db||!uid||!q.by)return;if(hero.gold<amt){msg('Inte nog med guld');return}const ref=db.doc('bounty/b'+hash(q.by));
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;await ref.set({tn:q.n,g:(d?Math.max(0,num(d.g)|0):0)+amt,t:Date.now()});hero.gold-=amt;msg('Pris satt på '+q.n+': '+amt+' guld');save()}catch(e){msg('Det gick inte')}}
/* Lokalt dödsbevis: tidpunkt då målets död observerades här via presence (onPeers).
   claimBounty kräver ett färskt bevis — ett förfalskat pvpkill-event räcker inte.
   Beviset säger inte vem som dödade (presence har ingen killer), så samarbete med
   målet självt kan inte stoppas klient-side; det kräver serverregler (steg 3). */
const bProof=new Map();
function bNoteDeath(by){if(by){bProof.set(String(by),Date.now());if(bProof.size>64)bProof.delete(bProof.keys().next().value)}}
async function claimBounty(by){if(!db||!uid||!by)return;const start=Date.now();let t=bProof.get(String(by));
 /* pvpkill kommer oftast före presence-uppdateringen med dead-flaggan: vänta kort på beviset */
 for(let i=0;!(t&&t>=start-10000)&&i<24;i++){await new Promise(r=>setTimeout(r,250));t=bProof.get(String(by))}
 if(!(t&&t>=start-10000))return;
 const ref=db.doc('bounty/b'+hash(by));try{const s0=await ref.get();if(!s0.exists)return;const a=await ref.acquire({holder:uid+':'+nid(),ttlMs:4000});if(!a.acquired)return;const s=await ref.get();if(!s.exists)return;const g2=Math.max(0,num(s.data().g)|0);await ref.delete();bProof.delete(String(by));hero.gold+=g2;msg('Du tog priset på huvudet: '+g2+' guld!');snd('coin');save()}catch(e){}}
function bountyList(box){if(!db){box.append(Pp('Prislistan kräver inloggning.'));return}if(performance.now()-bLoadT>15000){bLoadT=performance.now();db.collection('bounty').limit(30).get().then(s=>{bList=s.docs.map(d=>{const v=d.data()||{};return{n:clean(v.tn).slice(0,16),g:Math.max(0,num(v.g)|0)}}).filter(x=>x.g>0).sort((a,b)=>b.g-a.g);if(pnlK==='pvpv')renderPnl()}).catch(()=>{})}
 if(!bList.length)box.append(Pp('Inga priser just nu. Sätt ett pris via en spelares alternativ.'));else box.append(el('div',{className:'list'},...bList.map(b=>LI(b.n,b.g+' guld','#ff7a7a'))))}
/* =================== fort (helv) =================== */
let fortD=null;
async function fortLoad(){if(!db)return null;try{const s=await db.doc('fort/helv').get();fortD=s.exists?{g:String(s.data().g||''),gn:clean(s.data().gn).slice(0,20),t:num(s.data().t)}:null}catch(e){}fortMine=!!(fortD&&hero&&hero.guild&&fortD.g===hero.guild.id);recalc();return fortD}
async function fortTax(){const f=await fortLoad();if(!f||!f.g||(hero.guild&&hero.guild.id===f.g)||hero.gold<5)return;hero.gold-=5;guildAddGold(f.g,5);msg('Tull till '+f.gn+': 5 guld');dirty=1}
function fortStart(){if(!hero.guild){msg('Du behöver en klan');return}if(!db){msg('Kräver inloggning');return}if(fortD&&fortD.g===hero.guild.id){msg('Din klan äger redan fortet');return}chan={k:'fort',t:30,m:30,x:P.x,y:P.y};msg('Erövrar fortet… stå kvar i 30 sekunder')}
async function fortDone(){try{await db.doc('fort/helv').set({g:hero.guild.id,gn:hero.guild.n,t:Date.now()});msg(hero.guild.n+' äger nu Askfortet!');cntAdd('fort');fortLoad()}catch(e){msg('Det gick inte')}}
/* =================== battleground =================== */
let bgL=null,bgS=null,bgLast=null;
const bgTeam=()=>P.party?P.party.id:myLab;
const bgEnemy=q=>!!q&&!inParty(q.id)&&(q.bt||q.id)!==bgTeam();
const bgOk=b=>!!(b&&Array.isArray(b.p)&&b.p.length===3&&b.p.every(x=>x&&typeof x==='object')&&b.s&&typeof b.s==='object');
const bgOut=L=>({p:L.p.map(x=>({o:String(x.o||'').slice(0,60),v:Math.round(x.v)})),s:Object.fromEntries(Object.entries(L.s).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([k,v])=>[k,Math.floor(v)])),w:L.w,k:L.k});
function bgUpdate(dt){const ps=[{t:bgTeam(),x:P.x,y:P.y,dead:P.dead>0}];for(const q of peers.values())if(q.z==='bg')ps.push({id:q.id,t:q.bt||q.id,x:q.x,y:q.y,dead:q.dead});
 const lid=[myLab,...ps.slice(1).map(p=>p.id)].filter(id=>!String(id).startsWith('bot:')).sort()[0];
 if(lid===myLab){if(!bgL)bgL=bgOk(bgS)&&bgS.k?{p:bgS.p.map(x=>({o:x.o,v:+x.v||0})),s:Object.assign({},bgS.s),w:bgS.w,k:bgS.k,wt:10}:{p:[0,0,0].map(()=>({o:'',v:0})),s:{},w:'',k:Date.now(),wt:0};
  if(bgL.w){bgL.wt-=dt;if(bgL.wt<=0)bgL={p:[0,0,0].map(()=>({o:'',v:0})),s:{},w:'',k:Date.now(),wt:0}}
  else{Z.bgp.forEach((pt,i)=>{const c={};for(const p of ps){if(p.dead)continue;if(Math.hypot(p.x-pt.x,p.y-pt.y)<3.5*T)c[p.t]=(c[p.t]||0)+1}
    const e=Object.entries(c).sort((x,y)=>y[1]-x[1]);if(!e.length||(e[1]&&e[1][1]===e[0][1]))return;const t=e[0][0],X=bgL.p[i];
    if(X.o===t)X.v=Math.min(100,X.v+20*dt);else if(X.v>0)X.v=Math.max(0,X.v-20*dt);else{X.o=t;X.v=20*dt}});
   for(const X of bgL.p)if(X.o&&X.v>=100)bgL.s[X.o]=(bgL.s[X.o]||0)+dt*2;
   for(const k in bgL.s)if(bgL.s[k]>=300){bgL.w=k;bgL.wt=15;break}}
  bgS=bgOut(bgL)}
 else{bgL=null;const q=[...peers.values()].find(q=>q.id===lid);if(q&&bgOk(q.bgs))bgS=q.bgs;else bgS=null}
 if(bgS&&bgS.w&&bgS.k!==bgLast){if(bgLast!==null||true){bgLast=bgS.k;if(bgS.w===bgTeam()){hero.honor+=60;cntAdd('bgw');msg('Seger på Slagfältet! +60 ära');snd('lvl')}else{hero.honor+=20;msg('Förlust. +20 ära')}dirty=1}}}
/* =================== leaderboards, achievements =================== */
let topK='',topData={},topLoadT={};
const achPts=()=>hero?hero.ach.reduce((s,id)=>{const a=ACH.find(x=>x[0]===id);return s+(a?a[3]:0)},0):0;
function checkAch(){for(const a of ACH){if(hero.ach.includes(a[0]))continue;let ok=false;try{ok=a[4](hero)}catch(e){}if(ok){hero.ach.push(a[0]);msg('Prestation: '+a[1]+' (+'+a[3]+')');snd('lvl');dirty=1}}}
async function topWrite(){if(!db||!uid||!hero)return;const d={u:uid,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,g:hero.gold,pv:hero.pvpk,ar:hero.ar,a1:hero.ar1&&(hero.ar1.w+hero.ar1.l)>0?hero.ar1.r|0:0,ap:hero.ar1?hero.ar1.pve|0:0,ac:achPts(),rt:hero.cnt.rt||0,rf:hero.riftBest||0,rs:hero.x10&&hero.x10.rsk===monthKey()?hero.x10.rsb|0:0,rsk:monthKey(),tw:hero.x11?hero.x11.twb|0:0,la:hero.x11?hero.x11.lar|0:0,ks:hero.cnt.ksRec|0,pw:pvpWeek(),pwk:weekKey(),gu:hero.guild?hero.guild.n:''};const k=JSON.stringify(d);if(k===topK)return;topK=k;d.t=Date.now();try{await db.doc('top/h'+hash(uid+':'+hero.id)).set(d)}catch(e){}}
setInterval(()=>{if(hero)topWrite()},120000);
function topLoad(f){if(!db)return;if(performance.now()-(topLoadT[f]||-1e9)<20000)return;topLoadT[f]=performance.now();
 const q=f==='rt'?db.collection('top').where('rt','>',0).orderBy('rt','asc').limit(20):db.collection('top').orderBy(f,'desc').limit(20);
 q.get().then(s=>{topData[f]=s.docs.map(d=>{const v=d.data()||{};return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}});if(pnlK==='soc'&&socTab==='top')renderPnl()}).catch(()=>{topData[f]=[]})}
const TOPF={l:'Nivå',g:'Guld',pv:'PvP-segrar',ar:'Arenarating',ac:'Prestationer',rt:'Snabbaste raid',rf:'Högsta rift'};
PANELS.soc=T2=>{T2.textContent='Socialt';pnlB.append(tabs(socTab,[['van','Vänner'],['grp','Grupp'],['guild','Klan'],['top','Topplista'],['ach','Prestationer']],k=>socTab=k));
 if(socTab==='van'){if(!hero.fr.length)pnlB.append(Pp('Inga vänner ännu. Gå fram till en spelare och välj "Lägg till vän".'));
  pnlB.append(el('div',{className:'list'},...hero.fr.map(f=>{const q=[...peers.values()].find(x=>x.by===f.u);return LI(f.n,q?'Online · '+ZN[q.z]:'Offline',q?'#7dff9a':'#7a6a5a',...(q?[Bt('Res dit',()=>{if(performance.now()-P.lastAct<5000){msg('Inte i strid');return}if((q.bz||q.z)==='bg'){travel('bg',{bgInst:q.ri||undefined})}else if(q.z==='raid'||isDung(q.z)){travel(q.z)}else travel(q.z,{x:q.x+40,y:q.y});closePnl()},'gold'),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()})]:[]),Bt('Ta bort',()=>{hero.fr=hero.fr.filter(x=>x!==f);dirty=1;renderPnl()}))})))}
 else if(socTab==='grp'){if(!P.party)pnlB.append(Pp('Du är inte i en grupp. Gå fram till en spelare och välj "Bjud in i grupp". Upp till 5 i en grupp, ni delar erfarenhet.'));
  else{pnlB.append(el('div',{className:'list'},...P.party.mem.map(x=>{const q=peers.get(x.p);return LI(x.n+(x.p===P.party.lead?' · ledare':''),x.p===myLab?'Du':q?ZN[q.z]+' · nivå '+q.l:'Inte här','',...(P.party.lead===myLab&&x.p!==myLab?[Bt('Sparka',()=>{P.party.mem=P.party.mem.filter(y=>y!==x);if(room)room.emit('party',{to:x.p,op:'dis',pid:P.party.id}).catch(()=>{});partyBroadcast();if(P.party.mem.length<=1)P.party=null;renderPnl()})]:[]))})),el('div',{className:'row'},Bt('Lämna gruppen',()=>{partyLeave();renderPnl()},'red')))}}
 else if(socTab==='guild'){if(!hero.guild){const inp=el('input',{maxLength:20,placeholder:'Klanens namn',value:guildDraft,enterkeyhint:'done'});inp.addEventListener('input',()=>guildDraft=inp.value);
   const go=async()=>{guildDraft=inp.value;guildMsg='Grundar klanen…';renderPnl();const err=await guildCreate(guildDraft);guildMsg=err||'';if(!err)guildDraft='';else try{addChat('s','System',err)}catch(e){}renderPnl()};
   inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
   pnlB.append(Pp('Du är inte med i en klan. Grunda en egen för 100 guld (du har '+hero.gold+' guld), eller be någon bjuda in dig.'+(hero.gold<100?' Du behöver '+(100-hero.gold)+' guld till.':'')),inp);
   /* feltexten MÅSTE stå i panelen: msg() ligger i HUD (z5) bakom panelen (z35) och syns aldrig medan panelen är öppen — Robin såg ingenting hända i v717 */
   if(guildMsg)pnlB.append(el('p',{textContent:guildMsg,style:'color:#ff9a6a;font-weight:700;margin:8px 0'}));
   pnlB.append(el('div',{className:'row'},Bt(guildCreating?'Grundar…':'Grunda klan · 100 guld',go,'gold',!db||guildCreating)));
   if(!db||!uid)pnlB.append(Pp('Klaner kräver att du är inloggad.'));return}
  if(!gData){pnlB.append(Pp('Hämtar klanen <'+hero.guild.n+'>…'),el('div',{className:'row'},Bt('Klanen laddas inte — kontrollera',async()=>{try{const s=await db.doc('guilds/'+hero.guild.id).get();const d=s.exists?s.data()||{}:null;if(!d||!(d.m&&d.m[uid])){hero.guild=null;gData=null;dirty=1;save();guildMsg='Den gamla klanen fanns inte längre (eller du är inte medlem) — grunda en ny här.';renderPnl()}else guildSub()}catch(e){guildMsg='Det gick inte att kontrollera klanen: '+((e&&e.code)||'okänt fel');renderPnl()}})));guildSub();return}const mem=Object.entries(gData.m),lv=guildLv(),isO=gData.o===uid;
  pnlB.append(H3('<'+gData.n+'> · nivå '+lv),Pp('+'+Math.min(10,lv)+' % erfarenhet för alla medlemmar. Klanens guld: '+gData.g+(fortD&&fortD.g===hero.guild.id?' · äger Askfortet (+5 % skada i Brandgapet)':'')));
  pnlB.append(H3('Medlemmar ('+mem.length+')'),el('div',{className:'list'},...mem.map(([u,v])=>{const on=[...peers.values()].some(q=>q.by===u)||u===uid;return LI(v.n+' · '+v.r,on?'Online':'Offline',on?'#7dff9a':'',...(isO&&u!==uid?[Bt('Sparka',()=>{db.doc('guilds/'+hero.guild.id).update({m:{[u]:null}}).catch(()=>{})})]:[]))})));
  const gi=el('input',{type:'number',inputMode:'numeric',min:1,value:'50',style:'width:110px'});pnlB.append(H3('Klanbanken'),el('div',{className:'row',style:'margin-top:0'},gi,Bt('Sätt in guld',async()=>{const v=Math.max(1,num(gi.value)|0);if(hero.gold<v)return;if(await guildMod(d=>({g:Math.max(0,num(d.g))+v,log:glogAdd(d,'satte in '+v+' guld')}))){hero.gold-=v;dirty=1;renderPnl()}}),Bt('Ta ut guld',async()=>{const v=Math.max(1,num(gi.value)|0);if(!isO){msg('Bara klanledaren kan ta ut guld');return}let ok=0;if(await guildMod(d=>{if(num(d.g)<v)return null;ok=1;return{g:num(d.g)-v,log:glogAdd(d,'tog ut '+v+' guld')}})&&ok){hero.gold+=v;dirty=1;renderPnl()}})));
  pnlB.append(Pp('Tryck på ett föremål i klanbanken för att ta ut det, eller i väskan för att sätta in det.'),bagGrid(async it=>{sel=null;if(hero.bag.length>=BAG){msg('Väskan är full');return}let got=null;if(await guildMod(d=>{const b=fixList(d.bank,40);const i=b.findIndex(x=>x.id===it.id);if(i<0)return null;got=b.splice(i,1)[0];return{bank:b,log:glogAdd(d,'tog '+got.n)}})&&got){hero.bag.push(got);dirty=1;save()}},null,gData.bank,40));
  pnlB.append(H3('Väska'),bagGrid(async it=>{sel=null;if(it.s==='pet'&&false)return;const copy=JSON.parse(JSON.stringify(it));hero.bag=hero.bag.filter(x=>x.id!==it.id);if(!(await guildMod(d=>{const b=fixList(d.bank,40);if(b.length>=40)return null;b.push(copy);return{bank:b,log:glogAdd(d,'satte in '+copy.n)}}))){hero.bag.push(it);msg('Det gick inte')}dirty=1;save();renderPnl()}));
  pnlB.append(el('div',{className:'row'},Bt('Lämna klanen',guildLeave,'red')))}
 else if(socTab==='top'){pnlB.append(tabs(topTab,Object.entries(TOPF),k=>topTab=k));if(!db){pnlB.append(Pp('Topplistan kräver inloggning.'));return}topLoad(topTab);const L=topData[topTab];
  if(!L){pnlB.append(Pp('Hämtar…'));return}if(!L.length)pnlB.append(Pp('Ingen på listan ännu.'));
  pnlB.append(el('div',{className:'list'},...L.map((r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:topTab==='rt'?Math.floor(r.v/60000)+':'+String(Math.floor(r.v/1000)%60).padStart(2,'0'):topTab==='l'?Math.floor(r.v):topTab==='ap'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))})))))}
 else{pnlB.append(Pp('Poäng: '+achPts()+' · '+hero.ach.length+'/'+ACH.length+' klara'),el('div',{className:'list'},...ACH.map(a=>{const ok=hero.ach.includes(a[0]);return LI(a[1]+' · '+a[3],a[2],ok?'#f2d04a':'#7a6a5a')})))}};

/* =================== auction house (db) =================== */
let db=null,uid=null,ahList=[],ahUnsub=null,ahLoad=1,ahKey='',ahMat='jarn';
/* Dataminskning steg 3 (v621, Robin 2026-12-15): auktionshus-lyssnaren
   (upp till 400 dokument, varje ändring globalt) står bara på när panelen
   är öppen eller spelaren är i Kronstad (marknadsstånden + sålt-notiser).
   ahList behålls cachad så panelen visar senaste listan direkt vid öppning
   medan färska data hämtas; ahSeen gör att sålt-notiser ändå kommer. */
function ahStop(){if(ahUnsub){try{ahUnsub()}catch(e){}ahUnsub=null}}
function ahInit(){if(!db||!uid||ahUnsub)return;ahUnsub=db.collection('ah').limit(400).onSnapshot(s=>{const first=ahLoad;ahLoad=0;if(first)ahKey='-';
 ahList=s.docs.map(d=>{const v=d.data()||{};const mt=v.mt&&MATN[v.mt.m]?{m:v.mt.m,q:Math.max(1,Math.min(999,num(v.mt.q)|0))}:null;return{id:d.id,s:String(v.s||''),sn:clean(v.sn).slice(0,16)||'Någon',it:mt?null:fixItem(v.it),mt,p:Math.max(1,Math.min(1e7,num(v.p,1)|0)),t:num(v.t),sold:!!v.sold}}).filter(l=>l.it||l.mt);ahNotify(first);
 const k=JSON.stringify(ahList);if(k===ahKey)return;ahKey=k;updatePlots();if(pnlK==='ah'&&ahTab!=='salj')renderPnl()},()=>{ahUnsub=null;ahLoad=0;if(pnlK==='ah')renderPnl()})}
function updatePlots(){const z=ZONES.stad;if(!z)return;for(const p of z.plots)p.seller='';const sellers=[...new Set(ahList.filter(l=>!l.sold).map(l=>l.s))];for(const s of sellers){const i=hash(s)%z.plots.length;for(let k=0;k<z.plots.length;k++){const p=z.plots[(i+k)%z.plots.length];if(!p.seller){p.seller=s;p.sn=(ahList.find(l=>l.s===s)||{}).sn||'Någon';break}}}}
const lname=l=>l.mt?l.mt.q+' × '+MATN[l.mt.m]:iname(l.it);
PANELS.ah=T2=>{T2.textContent=ahSeller?'Marknadsstånd':'Auktionshuset';
 if(!db||!uid){pnlB.append(Pp('Auktionshuset behöver att du är inloggad på Claude och har sidan delad med dig som deltagare.',''));return}
 ahInit();pnlB.append(Pp('Guld: '+hero.gold+' · huset tar 5 % av försäljningen. Dina varor syns också i ett stånd på Marknaden i Kronstad.'));
 if(!ahSeller)pnlB.append(tabs(ahTab,[['kop','Köp'],['salj','Sälj'],['mina','Mina auktioner'],['ord','Köpordrar']],k=>ahTab=k));
 if(ahLoad){pnlB.append(Pp('Hämtar auktioner…'));return}
 if(ahTab==='kop'||ahSeller){
  pnlB.append(ahSearch());if(!ahSeller)pnlB.append(tabs(ahSlot,[['alla','Alla'],...SLOTS.map(k=>[k,SLN[k]]),['pet','Husdjur'],['mat','Material']],k=>ahSlot=k));
  const L=ahList.filter(l=>ahMatch(l)&&!l.sold&&l.s!==uid&&(!ahSeller||l.s===ahSeller)&&(ahSeller||ahSlot==='alla'||(ahSlot==='mat'?!!l.mt:l.it&&l.it.s===ahSlot))).sort((a,b)=>b.t-a.t).slice(0,60);
  if(ahSeller){const mine=ahSeller===uid;pnlB.append(H3((ahList.find(l=>l.s===ahSeller)||{}).sn+'s stånd'));if(mine)pnlB.append(Pp('Det här är ditt stånd.'))}
  if(!L.length)pnlB.append(Pp('Inget till salu just nu.'));
  pnlB.append(el('div',{className:'list'},...L.map(l=>LI(lname(l),l.mt?'Material':SLN[l.it.s]+' · nivå '+l.it.lv+' · '+(statLines(l.it).join(', ')||'')+' · säljs av '+l.sn,l.mt?'#c9f2a0':RAR[l.it.r].c,Bt(l.p+' guld',()=>ahBuy(l),'gold',hero.gold<l.p)))))}
 else if(ahTab==='salj'){
  pnlB.append(H3('Sälj ett föremål ur väskan'),bagGrid());
  if(sel){const it=sel;const inp=el('input',{type:'number',inputMode:'numeric',min:1,value:String(Math.max(it.v*2,10)),style:'width:130px'});pnlB.append(itemDetail(it,[inp,Bt('Lägg ut',()=>ahSell({it},Math.max(1,Math.min(1e7,num(inp.value)|0))),'gold')]))}
  const ms=Object.keys(MATN).filter(k=>hero.mat[k]>0);pnlB.append(H3('Sälj material'));
  if(!ms.length)pnlB.append(Pp('Du har inga material.'));else{if(!ms.includes(ahMat))ahMat=ms[0];const sl=el('select',{style:'min-height:44px;font-size:16px;background:#0f0a0a;color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:0 8px'});for(const k of ms){const o=el('option',{value:k,textContent:MATN[k]+' ('+hero.mat[k]+')'});if(k===ahMat)o.selected=true;sl.append(o)}sl.onchange=()=>{ahMat=sl.value};
   const qi=el('input',{type:'number',inputMode:'numeric',min:1,value:'5',style:'width:80px'}),pi=el('input',{type:'number',inputMode:'numeric',min:1,value:'50',style:'width:100px'});
   pnlB.append(el('div',{className:'row',style:'margin-top:0'},sl,el('span',{textContent:'Antal'}),qi,el('span',{textContent:'Pris'}),pi,Bt('Lägg ut',()=>{const q=Math.max(1,num(qi.value)|0);if((hero.mat[ahMat]||0)<q){msg('Du har inte så många');return}ahSell({mt:{m:ahMat,q}},Math.max(1,Math.min(1e7,num(pi.value)|0)))},'gold')));ahHistShow('m:'+ahMat)}}
 else if(ahTab==='ord')pOrders();
 else{const mine=ahList.filter(l=>l.s===uid);if(!mine.length)pnlB.append(Pp('Du har inget ute på auktion.'));
  pnlB.append(el('div',{className:'list'},...mine.map(l=>LI(lname(l),l.sold?'Såld för '+l.p+' guld':'Till salu för '+l.p+' guld',l.mt?'#c9f2a0':RAR[l.it.r].c,l.sold?Bt('Hämta '+Math.floor(l.p*.95)+' guld',()=>ahCollect(l),'gold'):Bt('Ta tillbaka',()=>ahCancel(l))))))}};
let ahBusy=0;
async function ahBuy(l){if(ahBusy)return;if(hero.gold<l.p){msg('Inte nog med guld');return}if(l.it&&hero.bag.length>=BAG){msg('Väskan är full');return}ahBusy=1;const ref=db.collection('ah').doc(l.id);
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Någon annan köper just nu');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.sold){msg('Redan såld');return}
  const p=Math.max(1,num(d.p,1)|0);if(hero.gold<p)return;
  if(d.mt&&MATN[d.mt.m]){const q=Math.max(1,Math.min(999,num(d.mt.q)|0));await ref.update({sold:1,b:uid});hero.gold-=p;hero.mat[d.mt.m]=(hero.mat[d.mt.m]||0)+q;msg('Köpt: '+q+' '+MATN[d.mt.m]);ahHistAdd('m:'+d.mt.m,p/q)}
  else{const it=fixItem(d.it);if(!it)return;await ref.update({sold:1,b:uid});hero.gold-=p;it.id=nid();bagAdd(it);msg('Köpt: '+it.n);ahHistAdd('i:'+it.s+'|'+it.r,p)}save()}
 catch(e){msg('Köpet gick inte igenom')}finally{ahBusy=0;renderPnl()}}
async function ahSell(o,p){if(ahBusy)return;ahBusy=1;const doc={s:uid,sn:hero.name,p,t:Date.now(),sold:0,b:''};
 if(o.it){hero.bag=hero.bag.filter(x=>x.id!==o.it.id);doc.it=JSON.parse(JSON.stringify(o.it))}else{hero.mat[o.mt.m]-=o.mt.q;doc.mt=o.mt}sel=null;
 try{await db.collection('ah').doc().set(doc);msg('Utlagd för '+p+' guld');save()}
 catch(e){if(o.it)hero.bag.push(o.it);else hero.mat[o.mt.m]+=o.mt.q;msg(e&&e.code==='quota_exceeded'?'Auktionshuset är fullt':'Det gick inte att lägga ut')}finally{ahBusy=0;renderPnl()}}
async function ahCollect(l){if(ahBusy)return;ahBusy=1;try{const ref=db.collection('ah').doc(l.id);
 /* Unik hållare per försök: bryggans acquire släpper igenom samma holder-sträng,
    så holder=uid skulle låta samma konto på två enheter hämta dubbelt (E4). */
 const a=await ref.acquire({holder:uid+':'+nid(),ttlMs:4000});if(!a.acquired){msg('Försök igen');return}
 const s=await ref.get();const d=s.exists?s.data():null;if(!d||!d.sold||d.s!==uid)return;await ref.delete();const g2=Math.floor(Math.max(1,num(d.p,1)|0)*.95);hero.gold+=g2;msg('+'+g2+' guld');save()}catch(e){msg('Försök igen')}finally{ahBusy=0;renderPnl()}}
async function ahCancel(l){if(ahBusy)return;if(l.it&&hero.bag.length>=BAG){msg('Väskan är full');return}ahBusy=1;const ref=db.collection('ah').doc(l.id);
 try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.sold||d.s!==uid){msg('Den hann säljas');return}await ref.delete();
  if(d.mt&&MATN[d.mt.m])hero.mat[d.mt.m]=(hero.mat[d.mt.m]||0)+Math.max(1,num(d.mt.q)|0);else{const it=fixItem(d.it);if(it)hero.bag.push(it)}save()}
 catch(e){msg('Försök igen')}finally{ahBusy=0;renderPnl()}}

/* =================== trade (room events) =================== */
let TR=null,treq=null,trPend=null;
/* Engångs-nonce per handel: req-sändaren skapar den, acc/offer/ok/x måste bära den,
   och den bränns vid avslut/avbrott. ok-hashen binder nonce + båda parterna + erbjudandena.
   OBS: detta stänger replay och oombedd acc, men INTE duplicering helt — mottagaren kan
   inte bevisa att givaren ägde bag-föremålen/guldet (q.iv visar bara eq, inte bag).
   En förfalskad klient kan fortfarande erbjuda påhittade föremål i en handel som
   mottagaren själv godkänner. Ägarskapsbevis kräver server-sidan (steg 3). */
const trDone=new Map(),trSeen=new Set();
const TR_TTL=180000,TR_REQ_TTL=60000;
function trNonce(){try{const a=new Uint8Array(12);crypto.getRandomValues(a);return[...a].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return nid()+nid()}}
function trPrune(){const n=Date.now();for(const[k,t]of trDone)if(n-t>TR_TTL*2)trDone.delete(k);while(trSeen.size>512)trSeen.delete(trSeen.values().next().value)}
function trNew(peer,name,tn){return{with:peer,name,mine:{ids:[],gold:0},theirs:{items:[],gold:0},myOk:'',thOk:'',tn,exp:Date.now()+TR_TTL}}
function tradeReq(q){if(!room){msg('Handel kräver att ni är uppkopplade');return}if(TR){msg('Du handlar redan');return}trPrune();const tn=trNonce();trPend={to:q.id,tn,exp:Date.now()+TR_REQ_TTL};
 room.emit('trade',{to:q.id,op:'req',n:hero.name,tn}).then(()=>msg('Frågade '+q.n+' om handel')).catch(()=>{if(trPend&&trPend.tn===tn)trPend=null;msg('Du får inte handla här')})}
function trSend(op,extra){if(room&&TR)room.emit('trade',Object.assign({to:TR.with,op,tn:TR.tn},extra||{})).catch(()=>{})}
function trOffer(){if(!TR)return;TR.myOk='';TR.thOk='';TR.exp=Date.now()+TR_TTL;trSend('offer',{items:TR.mine.ids.map(id=>hero.bag.find(i=>i.id===id)).filter(Boolean),gold:TR.mine.gold})}
function trHash(){const a={i:TR.mine.ids.slice().sort(),g:TR.mine.gold},b={i:TR.theirs.items.map(x=>x.id).sort(),g:TR.theirs.gold};return JSON.stringify({tn:TR.tn,p:[myLab,TR.with].sort(),o:myLab<TR.with?[a,b]:[b,a]})}
function trTry(){if(!TR)return;if(Date.now()>TR.exp){tradeCancel();msg('Handeln gick ut på tid');return}const h=trHash();if(TR.myOk===h&&TR.thOk===h){const mine=TR.mine.ids.map(id=>hero.bag.find(i=>i.id===id));if(mine.some(x=>!x)||hero.gold<TR.mine.gold||hero.bag.length-mine.length+TR.theirs.items.length>BAG){tradeCancel();msg('Handeln avbröts');return}
 const q=peers.get(TR.with),giver=(q&&q.by)||TR.with;
 hero.bag=hero.bag.filter(i=>!TR.mine.ids.includes(i.id));hero.gold+=TR.theirs.gold-TR.mine.gold;for(const it of TR.theirs.items){trSeen.add(giver+'|'+it.id);const c=fixItem(it);if(c){c.id=nid();bagAdd(c)}}msg('Handeln med '+TR.name+' är klar');trDone.set(TR.tn,Date.now());trPend=null;TR=null;closePnl();recalc();save()}}
function tradeCancel(silent){if(TR){trSend('x');trDone.set(TR.tn,Date.now())}TR=null;trPend=null;if(!silent){pnlK=null;pnl.hidden=true}}
function onTrade(m){const d=m.data||{};if(!d||d.to!==myLab||m.sameTab||!hero)return;const q=peers.get(m.peer);const tn=typeof d.tn==='string'?d.tn.slice(0,64):'';trPrune();
 if(d.op==='req'){if(TR||!tn||trDone.has(tn)||(treq&&treq.exp>Date.now()&&treq.from!==m.peer)){room.emit('trade',{to:m.peer,op:'x',tn}).catch(()=>{});return}treq={from:m.peer,n:clean(d.n).slice(0,16)||'Någon',tn,exp:Date.now()+TR_REQ_TTL};openPnl('treq')}
 else if(d.op==='acc'){/* bara svar på en req JAG skickade till just den här peer, med samma nonce, inom tid */
  if(TR||!trPend||trPend.to!==m.peer||!tn||tn!==trPend.tn||trPend.exp<Date.now()||trDone.has(tn))return;
  trPend=null;TR=trNew(m.peer,q?q.n:'Någon',tn);openPnl('trade')}
 else if(d.op==='x'&&!TR&&trPend&&trPend.to===m.peer&&tn===trPend.tn){trPend=null;msg('Handeln avböjdes')}
 else if(!TR||TR.with!==m.peer||tn!==TR.tn||trDone.has(tn))return;
 else if(Date.now()>TR.exp){trDone.set(TR.tn,Date.now());TR=null;if(pnlK==='trade'){pnlK=null;pnl.hidden=true}msg('Handeln gick ut på tid')}
 else if(d.op==='offer'){const items=(Array.isArray(d.items)?d.items:[]).slice(0,4).map(fixItem).filter(Boolean);const ids=items.map(x=>x.id);const giver=(q&&q.by)||m.peer;
  /* Ärlig ribba: q.iv.eq visar bara utrustade föremål (slot/namn/sällsynthet/nivå), inte väskan,
     så bag-föremål kan inte verifieras mot den utan att bryta normal handel. Det som KAN
     kontrolleras: inga dubbletter i samma erbjudande och inget föremåls-id som samma givare
     redan lämnat över i en avslutad handel (exakt replay). Nytt id varje gång går inte att stoppa här. */
  if(new Set(ids).size!==ids.length||ids.some(id=>trSeen.has(giver+'|'+id))){msg('Handeln avbröts: ogiltigt erbjudande');tradeCancel();return}
  TR.theirs={items,gold:Math.max(0,Math.min(100000000,num(d.gold)|0))};TR.myOk='';TR.thOk='';TR.exp=Date.now()+TR_TTL;if(pnlK==='trade')renderPnl()}
 else if(d.op==='ok'){TR.thOk=String(d.h||'');TR.exp=Date.now()+TR_TTL;if(pnlK==='trade')renderPnl();trTry()}
 else if(d.op==='x'){trDone.set(TR.tn,Date.now());TR=null;if(pnlK==='trade'){pnlK=null;pnl.hidden=true}msg('Handeln avbröts')}}
PANELS.treq=T2=>{T2.textContent='Handel';if(!treq){askDone();return}pnlB.append(Pp(treq.n+' vill handla med dig.',''),el('div',{className:'row'},
 Bt('Handla',()=>{const f=treq;treq=null;if(!f||f.exp<Date.now()||trDone.has(f.tn)){msg('Handelsförfrågan har gått ut');askDone();return}if(room)room.emit('trade',{to:f.from,op:'acc',tn:f.tn})?.catch(()=>{});TR=trNew(f.from,f.n,f.tn);askDone();openPnl('trade')},'gold'),
 Bt('Nej tack',()=>{if(room)room.emit('trade',{to:treq.from,op:'x',tn:treq.tn})?.catch(()=>{});treq=null;askDone()})))};
PANELS.trade=T2=>{if(!TR){closePnl();return}T2.textContent='Handel med '+TR.name;const h=trHash();
 pnlB.append(H3('Du ger (högst 4 föremål)'),bagGrid(it=>{const i=TR.mine.ids.indexOf(it.id);if(i>=0)TR.mine.ids.splice(i,1);else if(TR.mine.ids.length<4)TR.mine.ids.push(it.id);sel=null;trOffer()},it=>!TR.mine.ids.includes(it.id)));
 const gi=el('input',{type:'number',inputMode:'numeric',min:0,value:String(TR.mine.gold),style:'width:130px'});gi.onchange=()=>{TR.mine.gold=Math.max(0,Math.min(hero.gold,num(gi.value)|0));trOffer();renderPnl()};
 pnlB.append(el('div',{className:'row'},el('span',{textContent:'Guld:'}),gi),H3(TR.name+' ger'));
 if(!TR.theirs.items.length&&!TR.theirs.gold)pnlB.append(Pp('Inget ännu.'));
 pnlB.append(el('div',{className:'list'},...TR.theirs.items.map(it=>LI(iname(it),SLN[it.s]+' · nivå '+it.lv+' · '+statLines(it).join(', '),RAR[it.r].c)),...(TR.theirs.gold?[LI(TR.theirs.gold+' guld','','#f2d04a')]:[])));
 pnlB.append(Pp((TR.myOk===h?'Du har godkänt. ':'')+(TR.thOk===h?TR.name+' har godkänt.':'Väntar på att båda godkänner.'),'small','margin-top:10px'));
 pnlB.append(el('div',{className:'row'},Bt('Godkänn',()=>{TR.myOk=trHash();trSend('ok',{h:TR.myOk});renderPnl();trTry()},'gold',TR.myOk===h),Bt('Avbryt',()=>tradeCancel(),'red')))};

/* =================== chat form =================== */
const chatF=$('#chat'),chatIn=$('#chatIn');
function placeChat(){if(!document.body.classList.contains('pc')){chatF.style.left=chatF.style.width=chatF.style.bottom='';return}const w=$('.chw');if(!w)return;const r=w.getBoundingClientRect();chatF.style.left=Math.round(r.left)+'px';chatF.style.width=Math.round(Math.max(r.width,300))+'px';chatF.style.bottom=Math.round(innerHeight-r.top+4)+'px'}
function closeChat(){chatF.hidden=true;chatIn.blur();renderChatLog()}
function openChat(){chatF.hidden=false;chatIn.value='';const s=$('#chSel');s.value=chatCh;renderChatLog();placeChat();requestAnimationFrame(placeChat);chatIn.focus()}
addEventListener('resize',()=>{if(!chatF.hidden)placeChat()});
chatIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeChat()}});
$('#bChat').addEventListener('click',()=>{if(chatF.hidden)openChat();else closeChat()});/* v211: closeChat() blurrar chatIn; gamla grenen dolde chatten utan blur — samma fastnade-fokus-fälla som väskan */
$('#chSel').addEventListener('change',e=>{chatCh=e.target.value;if(chatCh==='w'&&!whisperTo)msg('Viska: välj en spelare och tryck "Viska"')});
for(const b of document.querySelectorAll('#emoRow button'))b.addEventListener('click',()=>emote(b.dataset.e));
chatF.addEventListener('submit',e=>{e.preventDefault();const s=chatIn.value;chatIn.value='';if(!clean(s)){closeChat();return}sendChat(s);closeChat()});
$('#chClose').addEventListener('click',closeChat);

/* =================== multiplayer + saving =================== */
let room=null,saveRef=null,dirty=0,saving=false,lastJ='',myLab='me';
const peers=new Map();
function onHeal(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero||P.dead>0)return;const q=healSenderOk(m);if(!q)return;const f=Math.max(0,Math.min(.8,num(d.f)));heal(f);pop(P.x,P.y-90,q.n+' läkte dig','#7dff9a')}
async function cloud(){
 const cl=window.claude;if(!cl||!cl.use)return null;
 try{room=await cl.use('room');if(room){room.onPeers(onPeers,()=>{room=null;peers.clear()});
  room.onReconnect?.(()=>{if(startVaultArrival()){presT=-Infinity;pushPresence(performance.now())}});
  room.on('pvp',onPvp,()=>{});room.on('pvpkill',onPvpKill,()=>{});room.on('trade',onTrade,()=>{});room.on('mob',onMob,()=>{});room.on('party',onParty,()=>{});room.on('social',onSocial,()=>{});room.on('chat',onChat,()=>{});room.on('fx',onFx,()=>{});
  room.on('heal',onHeal,()=>{});
  room.on('rdmg',m=>{if(leaderNow&&Z&&Z.z==='raid'&&!m.sameTab&&!B.dead&&riOk(m.data&&m.data.ri)){const d=Math.max(0,Math.min(60000,num(m.data&&m.data.d)));B.hp-=d;BM.hit=.12}},()=>{})}}catch(e){room=null}
 try{const user=await cl.use('user');uid=user?await user.id():null;try{canGM=!!(user&&user.canEdit&&await user.canEdit())}catch(e){canGM=false}const gb=$('#bGm');if(gb)gb.hidden=!canGM;db=await cl.use('db');if(db&&uid){const col=db.collection('data/users/'+uid);saveRef=col.doc('roster');
  const to=()=>new Promise(r=>setTimeout(()=>r(null),10000));const [a,b]=await Promise.all([Promise.race([saveRef.get(),to()]),Promise.race([col.doc('hjalte').get(),to()])]);
  let list=[],del=[],ids=[];if(a&&a.exists){const d=a.data()||{};if(Array.isArray(d.c))list=d.c.map(fixHero).filter(Boolean);del=Array.isArray(d.del)?d.del.map(String):[];ids=Array.isArray(d.ids)?d.ids.map(String).slice(0,8):[];if(Array.isArray(d.stash))stash=fixList(d.stash,24)}
  for(const id of ids){try{const s=await Promise.race([col.doc('h-'+id.replace(/[^A-Za-z0-9_.~:@+-]/g,'')).get(),to()]);if(s&&s.exists){const h=fixHero(s.data().hero);if(h)list.push(h)}}catch(e){}}
  if(b&&b.exists){const d=b.data();const h=d&&fixHero(d.hero);if(h){h.id='gammal';list.push(h)}}return{list,del}}}catch(e){}
 return null}
/* mjuk rörelse för andra spelare: tidsstämplade punkter som spelas upp med en liten fördröjning */
function peerSample(q,s){const ar=performance.now();let t=ar;if(typeof s.ts==='number'&&Number.isFinite(s.ts)){const off=ar-s.ts;q.off=q.off==null?off:Math.min(off,q.off+(ar-(q.offT||ar))*.02);q.offT=ar;t=s.ts+q.off;if(!Number.isFinite(t))t=ar}
 const sm=q.sm||(q.sm=[]),l=sm[sm.length-1];if(l&&l.x===s.x&&l.y===s.y){l.h=t;return}if(l&&t<=l.t)return;
 if(l&&Math.hypot(s.x-l.x,s.y-l.y)>500){sm.length=0;q.x=s.x;q.y=s.y}sm.push({t,x:s.x,y:s.y,h:t});if(sm.length>14)sm.shift()}
function peerInterp(q,dt){if(!Number.isFinite(q.x)||!Number.isFinite(q.y)){q.x=Number.isFinite(q.tx)?q.tx:0;q.y=Number.isFinite(q.ty)?q.ty:0}const sm=q.sm;if(!sm||!sm.length){const k=Math.min(1,dt*10);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;return}
 const n=sm.length,now=performance.now();let gap=150;if(n>1){gap=0;for(let i=1;i<n;i++)gap+=sm[i].t-sm[i-1].t;gap/=n-1}
 const rt=now-Math.max(28,Math.min(240,gap+18)); /* v669: RTC 16 ms + extrapolation nedan tål kortare buffert = mindre upplevd lagg; Firebase-gap ger större buffert automatiskt */let x,y;
 if(rt<=sm[0].t){x=sm[0].x;y=sm[0].y}
 else{const l=sm[n-1];if(rt>=l.t){x=l.x;y=l.y;const p=sm[n-2];if(p&&rt-l.t<170&&l.t-p.t<450&&l.h===l.t){const f=Math.min(1.6,(rt-l.t)/(l.t-p.t||1));x=l.x+(l.x-p.x)*f;y=l.y+(l.y-p.y)*f;const ed=Math.hypot(x-l.x,y-l.y);if(ed>90){x=l.x+(x-l.x)*90/ed;y=l.y+(y-l.y)*90/ed}}}
  else for(let i=n-2;i>=0;i--){const a=sm[i],b=sm[i+1];if(rt>=a.t){const f=(rt-a.t)/((b.t-a.t)||1);x=a.x+(b.x-a.x)*f;y=a.y+(b.y-a.y)*f;break}}}
 if(Math.hypot(x-q.x,y-q.y)>500){q.x=x;q.y=y}else{const k=Math.min(1,dt*45);q.x+=(x-q.x)*k;q.y+=(y-q.y)*k}}
/* v221 · peer-bubbla med bildminiatyr: si = första bild-URL:en i avsändarens bubbeltext.
   Valideras med chatImgs (samma regler som i loggen) så en ful presence inte kan
   plantera vilken URL som helst. Bildlös text nollställer miniatyren. */
function peerSay(q,s,now){const nsi=typeof s.si==='string'?chatImgs(s.si)[0]||null:null;if((typeof s.s==='string'&&s.s&&s.s!==q.say)||nsi!==q.sayImg){q.say=typeof s.s==='string'?clean(s.s).slice(0,60):'';q.sayImg=nsi;q.bub=now}}
const lostPeers=new Map();
let vaultArrivalId=0;
function startVaultArrival(){
 if(!hero||!Z||P.dead>0)return false;
 P.vaultArrival={id:++vaultArrivalId,z:Z.z,x:P.x,y:P.y,at:performance.now()/1000};
 return true;
}
function onPeers(ch){const now=performance.now(),seen=new Set(),connected=new Set();
 /* v635 · offline-fix (Robin 21:09: många syns som offline, Tomten x4 vid
    portalerna): seenAt sattes till now för ALLA peers i listan vid varje
    onPeers-fire, så en frusen/spök-peer aldrig blev äldre än senaste
    uppdateringen från någon annan — offline-markeringen (7 s) slog aldrig
    till på stale noder och duplikat av samma konto blev kvar. Nu förankras
    seenAt i nodens verkliga ålder (rx från bryggan): ingen presence på
    >7 s = offline, >20 s = spöknod som tas bort utan avsked, och äldre
    duplikat av samma konto+namn+zon (away/stale) döljs när en färsk
    session finns. */
 const _dupNew=new Map();
 for(const p of ch.peers){if(p.sameTab||p.kind==='agent'||!p.by||!p.presence)continue;
  const k=p.by+'|'+(p.presence.n||'')+'|'+(p.presence.z||'');
  if(!_dupNew.has(k)||(p.rx||0)>_dupNew.get(k).rx)_dupNew.set(k,{peer:p.peer,rx:p.rx||0})}
 // Ett ordnat spelavslut använder samma avskedsanimation som bruten kontakt.
 for(const peer of ch.peers)if(peer.presence?.exit!==1)connected.add(peer.peer);
 for(const p of ch.peers){if(p.sameTab){myLab=p.peer;continue}if(p.kind==='agent')continue;
  /* v551 · ghost av sig sjalv (Robin 09:33): gammal session med samma
     konto far ny peer-id vid omladdning och blev kvar som offline-kopia
     bredvid spelaren med dubbel namnplatta/hp-bar. Eget konto ar aldrig
     en peer — hoppa over och stada ev. befintlig post. */
  if(uid&&(p.by===uid||p.presence?.u===uid)){peers.delete(p.peer);lostPeers.delete(p.peer);continue}
  const _age=p.rx?Date.now()-p.rx:0;
  if(_age>20000){seen.add(p.peer);peers.delete(p.peer);lostPeers.delete(p.peer);continue}
  {const _dn=p.by&&p.presence?_dupNew.get(p.by+'|'+(p.presence.n||'')+'|'+(p.presence.z||'')):null;
   if(_dn&&_dn.peer!==p.peer&&(_age>7000||p.presence.lk?.away)){seen.add(p.peer);peers.delete(p.peer);lostPeers.delete(p.peer);continue}}const _old0=peers.get(p.peer);const s=Object.assign({},_old0&&_old0._pres,p.presence||{}); /* v494: smala rörelsepaket slås ihop med senaste fulla presence */
  /* steg 2 (e) D-R1: Number.isFinite på x/y (typeof släpper igenom NaN/Infinity, som
     förgiftar interpolationen). En känd peer med trasig position/zon behåller senast
     goda läge i stället för att kastas bort (och därmed sparkas ur gruppen av ledaren);
     en ny peer utan giltig position kan inte placeras och hoppas över tills den har en. */
  const old=peers.get(p.peer);
  if(!ZN[s.z]){if(old&&connected.has(p.peer))seen.add(p.peer);continue} /* exit: låt peer tas bort + avskedsanimation */
  const posOk=Number.isFinite(s.x)&&Number.isFinite(s.y);
  if(!posOk&&!old)continue;
  seen.add(p.peer);
  const cx=posOk?Math.max(-2000,Math.min(14000,s.x)):old.x,cy=posOk?Math.max(-2000,Math.min(14000,s.y)):old.y;
  const wasDead=old&&(old.bz||old.z)===s.z?old.dead:null;let q=old;if(!q||(q.bz||q.z)!==s.z){q={id:p.peer,vaultArrivalId:q?.vaultArrivalId,x:cx,y:cy,px:cx,py:cy,wk:0,swing:0,lsw:Number.isFinite(s.sw)?s.sw:0,say:'',sayImg:null,bub:-1e9};peers.set(p.peer,q)}
  q._pres=s;q.seenAt=now-Math.min(Math.max(_age,0),60000);q.by=p.by||(typeof s.u==='string'?s.u.slice(0,80):null);q.bz=s.z;
  /* raid-instans: peer i samma raidzon men annan instans får effektiv zon
     '<zon>#<id>' så alla q.z===Z.z-kontroller (ritning/boss/heal/aggro)
     räknar den som inte här; online-listan visar baszonens namn. */
  q.ri=typeof s.ri==='string'?s.ri.slice(0,40):'';
  q.z=((isRaidZ(s.z)||s.z==='bg')&&q.ri&&!(((typeof raidInst!=='undefined'&&raidInst&&raidInst.z===s.z&&raidInst.id===q.ri)||(typeof bgInst!=='undefined'&&bgInst&&bgInst.id===q.ri))))?q.ri:s.z; /* raid- + slagfältsinstans: annan instans = effektiv zon '<zon>#<id>' */
  if(q.z!==s.z&&!ZN[q.z]){ZN[q.z]=(ZN[s.z]||s.z)+' · annan instans';if(typeof PCOL!=='undefined'&&PCOL[s.z])PCOL[q.z]=PCOL[s.z]}q.bt=typeof s.bt==='string'?s.bt.slice(0,60):'';q.tx=cx;q.ty=cy;if(posOk)peerSample(q,Object.assign({},s,{x:cx,y:cy}));q.n=clean(s.n).slice(0,16)||'Vandrare';q.c=CL[s.c]?s.c:'krigare';q.r=RC[s.r]?s.r:'bask';q.fa=FA(q.r);{const nl=Number.isFinite(s.l)?Math.max(1,Math.min(60,s.l|0)):(q.l||1);if(q.l&&nl>q.l&&q.z===(Z&&Z.z))fxAdd({k:'pillar',x:q.x,y:q.y,t:1.6,m:1.6});q.l=nl}
  q.f=Number.isFinite(s.f)?s.f:(q.f||0);q.hp=Number.isFinite(s.hp)?Math.max(0,Math.min(1,s.hp)):(q.hp!=null?q.hp:1);q.dead=!!s.d;peerDeathSeen(q);if(wasDead===false&&q.dead&&q.by&&typeof bNoteDeath==='function')bNoteDeath(q.by);q.pv=!!s.pv;const wasAway=q.lk?.away;q.lk=fixLook(s.lk);
  if(q.lk.away&&!wasAway){q.awayAt=now/1000;q.backAt=null;}
  const returned=lostPeers.delete(p.peer);
  const arrival=Number.isSafeInteger(s.va)&&s.va>0&&q.vaultArrivalId!==s.va;
  if(arrival)q.vaultArrivalId=s.va;
  if((arrival||returned)&&Z?.z===q.z&&!q.dead){
   q.vaultArrival={x:q.x,y:q.y,z:q.z,at:now/1000};
  }else if(wasAway&&!q.lk.away){
   q.backAt=now/1000;q.backX=cx;q.backY=cy;
  }
  q.gn=clean(s.gn).slice(0,20);q.gid=typeof s.gid==='string'?s.gid.slice(0,40):'';q.lf=LFGA[s.lf]?s.lf:'';q.ar=Number.isFinite(s.ar)?Math.max(0,Math.min(4000,s.ar|0)):(q.ar!=null?q.ar:1500);
  const iv=s.iv&&typeof s.iv==='object'?s.iv:{};q.iv={gs:num(iv.gs)|0,sp:clean(iv.sp).slice(0,20),gu:clean(iv.gu).slice(0,20),ac:num(iv.ac)|0,ar:num(iv.ar,1500)|0,eq:(Array.isArray(iv.eq)?iv.eq:[]).slice(0,8).filter(e=>Array.isArray(e)&&SLN[e[0]]).map(e=>[e[0],clean(e[1]).slice(0,30),Math.max(0,Math.min(4,num(e[2])|0)),num(e[3])|0])};
  q.mt=Array.isArray(s.mt)?s.mt.slice(0,4).map(v=>Math.max(0,num(v))):null;q.ra=raIn(s.ra);q.dr=drIn(s.dr);q.drs=s.drs?1:0;q.b=s.b&&typeof s.b==='object'?{h:num(s.b.h),m:num(s.b.m),x:num(s.b.x),y:num(s.b.y),tg:String(s.b.tg||''),k:num(s.b.k),dd:s.b.dd?1:0,st:Math.max(0,Math.min(3,num(s.b.st)|0)),df:Math.max(0,Math.min(2,num(s.b.df)|0)),pt:num(s.b.pt),ao:(Array.isArray(s.b.ao)?s.b.ao:[]).slice(0,12).map(a=>({i:String(a&&a.i||''),x:num(a&&a.x),y:num(a&&a.y),t:num(a&&a.t)}))}:null;
  q.bgs=s.bgs&&typeof s.bgs==='object'&&Array.isArray(s.bgs.p)?{p:s.bgs.p.slice(0,3).map(x=>({o:x&&typeof x.o==='string'?x.o.slice(0,60):'',v:Math.max(0,Math.min(100,num(x&&x.v)))})).concat([{o:'',v:0},{o:'',v:0},{o:'',v:0}]).slice(0,3),s:(s.bgs.s&&typeof s.bgs.s==='object'&&!Array.isArray(s.bgs.s)?Object.fromEntries(Object.entries(s.bgs.s).slice(0,8).map(([k,v])=>[String(k).slice(0,60),Math.max(0,Math.min(400,num(v)))])):{}),w:typeof s.bgs.w==='string'?s.bgs.w.slice(0,60):'',k:num(s.bgs.k)}:null;
  q.dm=s.dm&&typeof s.dm==='object'?{l:Math.max(0,Math.min(30,num(s.dm.l)|0)),a:clean(s.dm.a).slice(0,20),t:Math.max(0,num(s.dm.t)),lim:Math.max(0,num(s.dm.lim))}:null;
  if(Number.isFinite(s.sw)&&s.sw!==q.lsw){q.lsw=s.sw;q.swing=.25}
  peerSay(q,s,now)}
 for(const k of [...peers.keys()])if(!seen.has(k)){
  const q=peers.get(k);
  if(!connected.has(k)&&q.z===Z?.z&&!q.dead&&!q.bot){
   if(lostPeers.size>=24)lostPeers.delete(lostPeers.keys().next().value);
   lostPeers.set(k,{x:q.x,y:q.y,z:q.z,cls:q.c,race:q.r,face:q.f,look:q.lk,at:now/1000});
  }
  peers.delete(k);if(P.party){if(P.party.lead===myLab&&P.party.mem.some(x=>x.p===k)){P.party.mem=P.party.mem.filter(x=>x.p!==k);partyBroadcast();if(P.party.mem.length<=1)P.party=null}else if(P.party.lead===k){P.party=null;msg('Gruppledaren lämnade, gruppen upplöstes')}}if(P.duel&&P.duel.with===k)P.duel=null}}
function onPvp(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||P.dead>0||!hero)return;const q=peers.get(m.peer);if(!q||q.z!==Z.z)return;
 /* v677: ingen träff från tomma luften — angriparens uppgivna läge och det läge vi ser måste vara inom rimlig räckvidd (max spell 500 + laggmarginal) */
 if(Number.isFinite(d.ax)&&Number.isFinite(d.ay)&&Math.hypot(d.ax-P.x,d.ay-P.y)>900)return;
 if(Math.hypot(q.x-P.x,q.y-P.y)>1200)return;
 if(P.duel&&!P.duel.ar&&P.duel.t0&&Date.now()-P.duel.t0>DUEL_MS)P.duel=null; /* utgången duell ger ingen grindförbi */
 const duel=P.duel&&P.duel.with===m.peer;
 /* Icke-duell: pvpOn (inkl. fristad)/fraktion/bg-grinden nedan är oförändrad. Duell är
    samtyckt och får därför gå förbi pvpOn/fraktion, men flyr man in i en fristad där
    duellen inte startade skyddar fristaden (arenaduell ar undantagen). */
 if(duel&&!P.duel.ar&&!P.duel.safe0&&safeAt(P.x,P.y))return;
 if(!duel&&!gwOn(q)&&!laEnemy(q)){if(!pvpOn()||!q.pv)return;if(!inArena(P.x,P.y)&&!arenaZone()&&(Z.z==='bg'?!bgEnemy(q):q.fa===FA(hero.race)))return}
 const beforeHP=P.hp,beforeShield=buffV('absorb'),wasImmune=buffV('immune');
 P.unav=0; /* d.ub ignoreras helt: avsändaren får inte stänga av parering/undvik/block */const died=hurtP(Math.max(0,Math.min(800,num(d.d))),true,m.peer);P.unav=0;
 if(!died&&P._hurtLanded&&typeof d.dk==='string')applyPvPDeb(d.dk,Math.max(0,Math.min(10,num(d.dd))),Math.max(0,Math.min(400,num(d.dp))),m.peer,num(d.ax,P.x),num(d.ay,P.y));
 if(d.shieldReply===true&&room&&num(d.d)>0){
  const loss=Math.max(0,beforeHP-P.hp);
  if(loss>0||wasImmune||beforeShield>buffV('absorb'))
   room.emit('fx',{to:m.peer,z:Z.z,shieldLoss:loss>0?Math.max(1,Math.round(loss)):0,shieldAbs:Math.max(0,Math.round(beforeShield-buffV('absorb')))}).catch(()=>{});
 }
 if(died&&!duel&&gwOn(q)){gwScore();room.emit('social',{to:m.peer,op:'gwk'}).catch(()=>{})}if(died&&!duel&&laEnemy(q)){laResult(false);room.emit('social',{to:m.peer,op:'lak'}).catch(()=>{})}if(died&&!duel){room.emit('pvpkill',{to:m.peer,ar:hero.ar}).catch(()=>{});if(inArena(P.x,P.y)){const E=1/(1+10**((q.ar-hero.ar)/400));hero.ar=Math.max(0,Math.round(hero.ar-32*E));msg('Arenarating: '+hero.ar)}}}
function onPvpKill(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero)return;killMsg('pvpkill',m)} /* betalning i killClaim: observerad död + egen träff + engång/cooldown */
let presT=0,presK='',ivT=0,ivC=null,presFullT=0,presLast=null,presLkK='';
function pushPresence(now){if(!room)return;const _mv=!presLast||presLast.z!==Z.z||presLast.ri!==((raidInst&&raidInst.z===Z.z)?raidInst.id:(typeof bgInst!=='undefined'&&bgInst&&Z.z==='bg')?bgInst.id:'')||Math.hypot(P.x-presLast.x,P.y-presLast.y)>1||presLast.sw!==P.swc||presLast.d!==(P.dead>0?1:0)||presLast.s!==P.say;if(now-presT<(_mv?33:160))return; /* v497: 33 ms vid rörelse, zonrummet tar trafiken */presT=now;if(!ivC||now-ivT>5000){ivT=now;ivC=inspectData()}
 const o={z:Z.z,ri:(raidInst&&raidInst.z===Z.z)?raidInst.id:(typeof bgInst!=='undefined'&&bgInst&&Z.z==='bg')?bgInst.id:undefined,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,x:Math.round(P.x),y:Math.round(P.y),f:Math.round(P.face*100)/100,hp:Math.round(Math.max(0,P.hp)/S.mhp*100)/100,sw:P.swc,s:P.say,si:P.sayImg||undefined,d:P.dead>0?1:0,pv:pvpOn()?1:0,lk:LKF,gn:hero.guild?hero.guild.n:'',gid:hero.guild?hero.guild.id:'',ar:hero.ar,iv:ivC,u:uid||'',b:null,bgs:null,lf:LFG||undefined};
 const arrival=P.vaultArrival;
 if(arrival?.z===Z.z&&performance.now()/1000-arrival.at<VAULT_ARRIVAL_TIME)o.va=arrival.id;
 if(MTR.last&&performance.now()-MTR.last<60000)o.mt=[Math.round(MTR.d),Math.round(MTR.h),Math.round(MTR.th),Math.round((MTR.last-MTR.t0)/100)];if(Z.z==='raid'){const _rs=raState();if(_rs)o.ra=_rs}if(Z.z==='drake'){const _ds=drState();if(_ds)o.dr=_ds;if(P.db.stun&&P.db.stun.dr)o.drs=1}if(isDung(Z.z)&&P.dm)o.dm={l:P.dm.lvl|0,a:String(P.dm.aff||'').slice(0,20),t:Math.round(P.dm.t0)||0,lim:Math.round(P.dm.lim)||0};if(Z.z==='raid'&&leaderNow&&B.mhp)o.b={h:Math.round(B.hp),m:B.mhp,x:Math.round(B.x),y:Math.round(B.y),tg:B.tg,k:B.k,dd:B.dead,st:B.st,df:B.df,pt:B.pt,ao:B.ao.slice(0,12)};
 if(Z.z==='bg'){o.bt=bgTeam();if(bgL)o.bgs=bgS}
 const k=JSON.stringify(o);if(k===presK&&now-(pushPresence._hb||0)<5000)return;presK=k;pushPresence._hb=now;o.ts=Math.round(now);
 /* v494: fullt paket (namn/klass/utrustning/klan) högst 1 ggr/s eller vid zonbyte;
    däremellan smalt rörelsepaket — mottagaren slår ihop med senaste fulla.
    Samma sändtakt vid rörelse men ~1/3 mindre data per paket. */
 const _full=!presLast||presLast.z!==o.z||presLast.ri!==(o.ri||'')||now-presFullT>1000;presLast={x:P.x,y:P.y,z:o.z,ri:o.ri||'',sw:P.swc,d:o.d,s:P.say};
 /* Dataminskning steg 4 (v622, Robin 2026-12-15): lk (utseende, ~200 byte)
    följer bara med det smala zonpaketet när den ändrats sedan senast
    skickade — mottagaren slår ihop med senaste fulla presence, och fullt
    paket (1 ggr/s + zonbyte) bär alltid lk. Ändring (stealth, mount,
    utrustning, away) syns alltså direkt i nästa paket som förut. */
 const _lkK=JSON.stringify(o.lk||null);
 if(_full){presFullT=now;presLkK=_lkK;room.presence(o).catch(()=>{})}
 else{const m={z:o.z,ri:o.ri,x:o.x,y:o.y,f:o.f,hp:o.hp,sw:o.sw,s:o.s,si:o.si,d:o.d,pv:o.pv,ts:o.ts};if(_lkK!==presLkK){presLkK=_lkK;m.lk=o.lk}if(o.va)m.va=o.va;if(o.mt)m.mt=o.mt;if(o.ra)m.ra=o.ra;if(o.dr)m.dr=o.dr;if(o.drs)m.drs=o.drs;if(o.dm)m.dm=o.dm;if(o.b)m.b=o.b;if(o.bt)m.bt=o.bt;if(o.bgs)m.bgs=o.bgs;room.presence(m).catch(()=>{})}}
const RKEY='morkervalv-hjaltar';let roster=[],rosterDel=[],pendingW=0,heroW={},rosterJ='';
function persistRoster(){if(!hero)return;const i=roster.findIndex(h=>h.id===hero.id);if(i>=0)roster[i]=hero;else roster.unshift(hero)}
const hdoc=id=>'h-'+String(id).replace(/[^A-Za-z0-9_.~:@+-]/g,'');
async function writeRoster(){const data={c:JSON.parse(JSON.stringify(roster.slice(0,8))),del:rosterDel.slice(-50),stash:JSON.parse(JSON.stringify(stash))};try{localStorage.setItem(RKEY,JSON.stringify(data))}catch(e){}
 if(!saveRef)return;if(saving){pendingW=1;return}saving=true;
 try{const col=db.collection('data/users/'+uid);for(const h of roster.slice(0,8)){const j=JSON.stringify(h);if(heroW[h.id]!==j){await col.doc(hdoc(h.id)).set({hero:JSON.parse(j)});heroW[h.id]=j}}
  const idx={ids:roster.slice(0,8).map(h=>h.id),del:data.del,stash:data.stash,v:4};const ij=JSON.stringify(idx);if(ij!==rosterJ){await saveRef.set(idx);rosterJ=ij}}
 catch(e){if(e&&e.code==='invalid_argument')saveRef=null}saving=false;if(pendingW){pendingW=0;writeRoster()}}
const okZ=z=>z==='stad'||WILD.includes(z)||/^hus:\d+$/.test(String(z));
function locNow(){return Z&&!GM.on&&!GM.test&&!P.boat&&okZ(Z.z)?{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)}:hero.loc||null}
setInterval(()=>{if(!hero||!Z)return;const l=locNow();if(l&&(!hero.loc||hero.loc.z!==l.z||Math.hypot(l.x-hero.loc.x,l.y-hero.loc.y)>96)){hero.loc=l;dirty=1}},5000);
async function save(){if(!hero)return;hero.loc=locNow();const _t=hero.t;hero.t=0;const j=JSON.stringify(hero);hero.t=_t;if(j===lastJ&&!stashDirty)return;stashDirty=0;lastJ=j;hero.t=Date.now();persistRoster();await writeRoster()}
setInterval(()=>{if(dirty||stashDirty){dirty=0;save()}},6000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});


function tameCandidate(){let best=null,bd=240;for(const m of mobs){if(m.dead||!MT[m.t].beast||m.rare||m.wb)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m}}return best}

/* Mörkervalv · 4-system */
/* =================== update =================== */
let unlT=1,slowT=0;
function petFollow(o,face,dt){const tx=o.x-Math.cos(face)*34,ty=o.y+6;if(Math.hypot(tx-o.px,ty-o.py)>400){o.px=tx;o.py=ty}const k=Math.min(1,dt*3.5);o.px+=(tx-o.px)*k;o.py+=(ty-o.py)*k}
function checkUnlocks(){const u=hero.unl;if(hero.title==='gm'&&typeof admReady!=='undefined'&&admReady&&!isAdmin())hero.title='';const add=(k,t)=>{if(!u.includes(k)){u.push(k);msg('Upplåst: '+t);dirty=1}};
 for(const k in AU)if(AU[k].ok(hero))add('au:'+k,'auran '+AU[k].n);for(const k in TI)if(TI[k].ok(hero))add('ti:'+k,'titeln '+TI[k].t);
 const giveM=(k,t)=>{if(!hero.mounts.includes(k)){hero.mounts.push(k);if(!hero.mount)hero.mount=k;msg(t);dirty=1}};
 if(hero.lvl>=5){giveM('hast','Du fick en häst! Tryck på hästknappen eller R för att rida.');if(typeof isAdmin==='function'&&isAdmin()){giveM('eld','Admin: eldriddjur upplåst');giveM('moln','Admin: molnriddjur upplåst')}if(!hero.mounts.includes(hero.mount))hero.mount='hast';}
 if(hero.raids>=1)giveM('varg','Du fick en demonvarg!');for(const it of [...Object.values(hero.eq),...hero.bag])if(it)collect(it);checkAch();storyProg('check');ensureDaily();wbNotice()}
function toggleMount(){if(!hero||P.dead>0)return;if(P.mounted){P.mounted=false;if(flying()===false&&blocked(P.x,P.y,P.r)){}return}if(!hero.mounts.length){msg('Du får en häst på nivå 5');return}if(performance.now()-P.lastAct<5000&&!ELEM(hero.mount)){msg('Du är i strid');return}
 {const ok=mountsOK();if(!ok.length){msg('Du får en häst på nivå 5');return}if(!ok.includes(hero.mount))hero.mount=ok[0]}if(P.form){P.form=0;recalc()}P.mounted=true;fxAdd({k:'puff',x:P.x,y:P.y,c:'#c9b38a',t:.5,m:.5})}
function toggleForm(){if(!hero||hero.cls!=='druid'||P.dead>0)return;P.form=(P.form+1)%3;P.mounted=false;recalc();fxAdd({k:'puff',x:P.x,y:P.y,c:'#9be07a',t:.5,m:.5});msg(['Normal form','Björnform · tålig','Kattform · snabb'][P.form])}
$('#bMount').addEventListener('click',()=>toggleMount());$('#bForm').addEventListener('click',()=>toggleForm());
function landSafe(){if(!blocked(P.x,P.y,P.r))return;for(let r=1;r<20;r++)for(let a=0;a<8;a++){const x=P.x+Math.cos(a*.785)*r*T*.5,y=P.y+Math.sin(a*.785)*r*T*.5;if(!blocked(x,y,P.r)){P.x=x;P.y=y;return}}P.x=Z.sx;P.y=Z.sy}
function mobAI(m,dt){const b=MT[m.t],db=m.db;m.acd-=dt;m.hit-=dt;m.lunge-=dt;
 for(const k in db){const e=db[k];e.t-=dt;if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;hitMob(m,e.dps*.5,{dot:1,nocrit:1,noMeter:e.src==='bot'?1:0});if(m.dead)return}}if(e.t<=0)delete db[k]}
 if(m.aff==='blod'&&m.hp<m.mhp)m.hp=Math.min(m.mhp,m.hp+m.mhp*.02*dt);
 if(db.stun||db.freeze)return;const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1,sp=m.sp*(db.slow?.5:1);
 if(db.fear){move(m,-dx/d*sp*dt,-dy/d*sp*dt,1);return}
 const aggroR=P.stealth?67:m.aggro?520:310; /* 2 m: samma upptäcktsradie som stealthTick */
 /* flykt: djur (beast) under 20 % HP springer från dig i stället för att slåss till döden */
 if(b.beast&&!m.boss&&!m.wb&&!m.raidb&&!m.rare&&m.hp<m.mhp*.2&&P.dead<=0&&d<aggroR){move(m,-dx/d*sp*1.3*dt,-dy/d*sp*1.3*dt,1);return}
 /* enrage: bossar/rare/världsbossar under 20 % HP slår 30 % hårdare (en gång) */
 if((m.boss||m.wb||m.raidb||m.rare)&&!m.enr&&m.hp<m.mhp*.2){m.enr=1;m.dmg=Math.round(m.dmg*1.3);pop(m.x,m.y-m.r*2-30,'Rasar!','#ff3a3a');fxAdd({k:'ring',x:m.x,y:m.y,r:m.r+16,c:'#ff3a3a',t:.5,m:.5})}
 if(P.dead<=0&&d<aggroR&&!safeAt(P.x,P.y)){m.aggro=1;
  /* boss-intro: första gången en boss/rare/världsboss aggrar visas namnet + ljud */
  if((m.boss||m.wb||m.rare)&&!m.intro){m.intro=1;const nm=m.rare||(m.wb?'Världsboss':MT[m.t].n);pop(m.x,m.y-m.r*2-40,nm,'#ff5a3a');msg(nm+' har vaknat!');try{snd('boss')}catch(e){}}if(d>m.r+P.r+4)mobPathStep(m,P.x,P.y,sp,dt); /* runt väggar som bottarna (v607) */else if(m.acd<=0&&losClear(m.x,m.y,P.x,P.y)){m.acd=m.wb?1.4:1.1;m.lunge=.2;const died=hurtP(m.dmg);if(!died&&b.deb&&Math.random()<b.deb[1])applyPDeb(b.deb[0])}
  if(m.wb&&losClear(m.x,m.y,P.x,P.y)&&Math.random()<dt*.25){pop(m.x,m.y-m.r*2-30,'Eldstorm!','#ff8a5a');urTel({k:'circle',x:P.x,y:P.y,r:90,m:1.4,dmg:m.dmg*.6})}}
 else{m.aggro=0;const hd=Math.hypot(m.hx-m.x,m.hy-m.y);if(hd>260){mobPathStep(m,m.hx,m.hy,sp*.6,dt);return}
  m.wt-=dt;if(m.wt<=0){m.wt=1.5+Math.random()*2;m.wa=Math.random()*6.28;m.idle=Math.random()<.4}if(!m.idle)move(m,Math.cos(m.wa)*sp*.35*dt,Math.sin(m.wa)*sp*.35*dt,1)}}
function cpUpdate(dt){if(hero&&hero.cls==='jagare'&&!P.cp&&P.dead<=0&&!GM.on){const tb=hero.useTamed&&hero.tamed&&hero.beast>=0;P.cp={k:tb?'beast':(hero.pk==='bjorn'?'bjorn':'varg'),t:tb?hero.beast:0,x:P.x-30,y:P.y+20,acd:0}}const c=P.cp;if(!c)return;if(c.lunge>0)c.lunge-=dt;c.acd-=dt;const imp=c.k==='imp';let best=null,bd=300;for(const m of sphMobs(c.x,c.y,300)){if(m.dead||m.vmon)continue;const d=Math.hypot(m.x-c.x,m.y-c.y);if(d<bd&&Math.hypot(m.x-P.x,m.y-P.y)<520&&losClear(P.x,P.y,m.x,m.y)){bd=d;best=m}}
 const tx=best?best.x:P.x-Math.cos(P.face)*40+20,ty=best?best.y:P.y+20,d=Math.hypot(tx-c.x,ty-c.y);const reach=imp?240:best?(best.r+20):30;
 c.mv=0;if(d>reach){const sp=(imp?200:c.k==='bjorn'?220:260)*dt*(hero.cls==='jagare'?1.2:1);c.x+=(tx-c.x)/d*Math.min(sp,d-reach+1);c.y+=(ty-c.y)/d*Math.min(sp,d-reach+1);c.mv=1;c.face=Math.atan2(ty-c.y,tx-c.x)}
 if(Math.hypot(c.x-P.x,c.y-P.y)>700){c.x=P.x;c.y=P.y}c.wk=(c.wk||0)+dt*8;
 let pq=null;if(!best&&!imp&&pvpOn()){let pd=260;for(const q of sphPeers(c.x,c.y,260)){if(!enemyPeer(q))continue;const dd=Math.hypot(q.x-c.x,q.y-c.y);if(dd<pd&&Math.hypot(q.x-P.x,q.y-P.y)<520&&losClear(P.x,P.y,q.x,q.y)){pd=dd;pq=q}}if(pq){const dq=Math.hypot(pq.x-c.x,pq.y-c.y);if(dq>30){const sp=240*dt;c.x+=(pq.x-c.x)/dq*Math.min(sp,dq-29);c.y+=(pq.y-c.y)/dq*Math.min(sp,dq-29)}}}
 if(pq&&Math.hypot(pq.x-c.x,pq.y-c.y)<40&&c.acd<=0){c.acd=1.1;c.lunge=.2;pvpHit(pq,dmgNow()*.25);emit(pq.x,pq.y-16,6,{e:'blood',sp:110,life:.3,size:5})}
 if(best&&d<=reach+4&&c.acd<=0){const br=c.k==='bjorn';c.acd=imp?1.4:br?1.6:.9;const bst=!imp&&hero.tal.spec==='bestar';let dmg=dmgNow()*(imp?.32:bst?.8:.5)*(br?1.7:1);if(imp){fxAdd({k:'beam',x1:c.x,y1:c.y-14,x2:best.x,y2:best.y-14,c:'#ff8a2e',t:.25,m:.25})}
  else{c.n=(c.n||0)+1;c.lunge=.2;c.face=Math.atan2(best.y-c.y,best.x-c.x);const big=c.n%5===0;if(big){dmg*=2;applyDeb(best,'poison',4,dmg*.15);fxAdd({k:'shock',x:best.x,y:best.y,r:60,c:'#ff3a4a',t:.3,m:.3});}emit(best.x,best.y-14,big?14:5,{e:'blood',sp:big?160:90,life:.35,size:big?7:5})}
  hitMob(best,dmg,{nocrit:0,pet:1});if(br&&!best.dead&&c.n%3===0)applyDeb(best,'stun',1,0)}}
function update(dt,now){/* padPoll får aldrig döda hela updaten: ett udda/felaktigt gamepad-objekt (t.ex. Backbone i Safari) kastade tidigare här och stoppade all rörelse, all strid och arenans nedräkning — felet loggas i stället (repErr) och spelet fortsätter */
 try{padPoll()}catch(e){if(typeof repErr==='function')repErr('padPoll: '+(e&&e.message||e),'walk')}v10Upd(dt,now);v11Upd(dt);
 const c=CL[hero.cls];
 P.cd-=dt;P.scd-=dt;P.swing-=dt;P.spin-=dt;P.hurt-=dt;P.lock-=dt;portalCd-=dt;for(let i=0;i<5;i++)P.acd[i]-=dt;
 if((P.bE&&now>P.bE)||(P.bF&&now>P.bF)){if(now>P.bE)P.bE=0;if(now>P.bF)P.bF=0;recalc()}
 if(hero.food&&hero.food.until<Date.now()){hero.food=null;recalc()}
 for(const k in P.db){const e=P.db[k];e.t-=dt;if(e.dps&&P.dead<=0){e.tk-=dt;if(e.tk<=0){e.tk=.5;combatHit();stealthBreak('damage');
   if(e.pvp){hurtP(e.dps*.5,true,e.src,true);if(P.dead>0)break} /* PvP-DoT tickar genom hurtP: motstånd/sköld/duell/PvP-död gäller */
   else{P.hp-=e.dps*.5;pop(P.x+(Math.random()-.5)*20,P.y-50,'-'+Math.round(e.dps*.5)+' HP','#ff3a3a');if(P.hp<=0){die(false);break}}}}if(e.t<=0)delete P.db[k]}
 if(P.hot&&P.dead<=0){P.hot.t-=dt;P.hp=Math.min(S.mhp,P.hp+S.mhp*P.hot.f*dt);if(P.hot.t<=0)P.hot=null}
 if(P.dead>0){P.dead-=dt;if(P.dead<=0)respawn()}
 else{
  let mx=0,my=0;if(joy){mx=joy.dx/56;my=joy.dy/56}
  if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;if(keys.has('w')||keys.has('arrowup'))my-=1;if(keys.has('s')||keys.has('arrowdown'))my+=1;
  /* CIN (bossintro) låser gången medan den visas */
  if(P.auto){if(Math.hypot(mx,my)>.25)autoCancel();else{const ad=autoStep();if(ad){mx=ad[0];my=ad[1]}}}if(CIN){mx=0;my=0}
  if(P.db.fear&&P.dead<=0&&!CIN){const fx=P.db.fear.fx!=null?P.db.fear.fx:P.x-1,fy=P.db.fear.fy!=null?P.db.fear.fy:P.y;let dx=P.x-fx,dy=P.y-fy;const dl=Math.hypot(dx,dy)||1;mx=dx/dl;my=dy/dl} /* fear: springer bort från angriparen */
  const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
  /* säkerhet mot fastfrysning: frys/bedövning får stoppa dig en stund, aldrig för alltid — håller du inmatningen i över ~3,5 s trots låsningen bryts den (skydd mot kedje-frys när monster anfaller om och om igen) */
  if((P.db.freeze||P.db.stun)&&l>.12){P._ccT=(P._ccT||0)+dt;if(P._ccT>3.5){delete P.db.freeze;delete P.db.stun;P._ccT=0}}else P._ccT=0;
  const fly=flying();
  if(P.skid){const k=P.skid;k.t-=dt;const v=k.v*Math.max(0,k.t/k.m),ox=P.x,oy=P.y;move(P,Math.cos(k.a)*v*dt,Math.sin(k.a)*v*dt);if(Math.hypot(P.x-ox,P.y-oy)<.05){P.skid=null;P.runT=0}P.dustT-=dt;if(P.dustT<=0){P.dustT=.04;const Ls=Math.cos(P.face)<0?-1:1,hx=P.x-Ls*18*Math.min(1,Math.abs(Math.cos(P.face))*1.4+.15);fxAdd({k:'dust',x:P.x+Math.cos(k.a)*10+(Math.random()-.5)*8,y:P.y+2,t:.55,m:.55},{k:'dust',x:hx+(Math.random()-.5)*4,y:P.y+1,t:.45,m:.45});emit(hx,P.y-1,2,{e:'earth',sp:70,life:.3,size:3})}if(k.t<=0){P.skid=null;P.runT=0;if(l>.12)P.face=Math.atan2(my,mx)}}
  else if(l>.45&&!fly&&!P.mounted&&!P.leap&&!P.roll&&!P.db.freeze&&!P.db.stun&&!P.db.fear&&(P.runT||0)>.25&&now-(P.lastMv||0)<450&&Math.abs(angDiff(Math.atan2(my,mx),P.mvA||0))>2&&!blocked(P.x+Math.cos(P.mvA)*24,P.y+Math.sin(P.mvA)*24,P.r)){P.skid={t:.42,m:.42,a:P.mvA,v:185*S.spd*.95};P.runT=0;P.face=P.mvA;snd('swing')}
  if(!P.skid&&l<=.12&&now-(P.lastMv||0)>450)P.runT=0;
  if(!P.skid&&!P.roll&&l>.12&&!P.db.freeze&&!P.db.stun&&!P.leap&&!P.boat){if(l>.45){P.runT=(P.runT||0)+dt;P.mvA=Math.atan2(my,mx);P.lastMv=now}const wth=weather();const spd=185*(P.mounted?(fly?1.9:1.6)*(1+.06*(hero.mtl|0)):1)*(P.rollSpd&&performance.now()<P.rollSpd?1.7:1)*(P.form===2?1.15:1)*S.spd*(P.db.slow?.6:1)*(P.db.dazed?.5:1)*(P.stealth&&!P.mounted?.8:1)*(wth&&wth.storm?.9:1);P.dustT-=dt;if(P.mounted&&!fly&&P.dustT<=0){P.dustT=.06;fxAdd({k:'dust',x:P.x-Math.cos(P.face)*22+(Math.random()-.5)*10,y:P.y+2,t:.6,m:.6})}else if(!P.mounted&&!fly&&P.dustT<=0){P.dustT=.17;fxAdd({k:'dust',x:P.x-Math.cos(P.face)*8+(Math.random()-.5)*6,y:P.y+2,t:.45,m:.45})}
   move(P,mx*spd*dt,my*spd*dt);if(P.lock<=0)P.face=Math.atan2(my,mx);P.walk+=dt*11*Math.min(1,l);if(P.em&&P.em.k!=='dans'||P.em&&now-P.em.t>4000)P.em=null}
  if(!fly&&P.wasFly)landSafe();P.wasFly=fly;
  if(atkHeld&&!chan&&!P.leap&&!CIN&&!P.roll)attack();
  const rg=1+(S.regen||0);P.mp=Math.min(S.mmp,P.mp+dt*((2+hero.lvl*.25)*(rg+(S.mpr||0))+(hero.cls==='magiker'?S.mmp*.01:0)));P.hp=Math.min(S.mhp,P.hp+dt*(.5+hero.lvl*.08)*(hero.cls==='druid'?2:1)*rg);
  if(Z.shrine&&Math.hypot(P.x-Z.shrine.x,P.y-Z.shrine.y)<80){P.hp=Math.min(S.mhp,P.hp+S.mhp*.5*dt);P.mp=Math.min(S.mmp,P.mp+S.mmp*.5*dt)}
  if(portalCd<=0&&!fly&&!P.boat)for(const p of Z.portals)if(Math.hypot(P.x-p.x,P.y-p.y)<26){travel(p.to,isDung(p.to)?{keepDm:1}:null);return} /* v237 · ombord: båten seglar genom centrumportalen — ingen teleport */
  for(const w of Z.wps)if(!hero.wps.includes(w.id)&&Math.hypot(P.x-w.x,P.y-w.y)<70){hero.wps.push(w.id);msg('Ny waypoint upplåst: '+ZN[w.z]);dirty=1}
  const zk=Z.z==='stad'?(inArena(P.x,P.y)?'arena':'stad'):safeAt(P.x,P.y)?'safe':'wild';
  if(zk!==P.town){const prev=P.town;P.town=zk;if(prev){if(zk==='arena')msg('Arenan · PvP är på');else if(prev==='arena')msg('Du lämnade arenan');else if(zk==='wild'&&!String(Z.z).startsWith('ar1:')&&Z.z!=='larena')msg(Z.z==='helv'?'Brandgapet · PvP mot '+FAN[FA(hero.race)==='a'?'h':'a']:isDung(Z.z)?ZN[Z.z]:ZN[Z.z]+' · nivå '+lvAt(P.x,P.y));else if(zk==='safe')msg('Lägret · här är du trygg')}}
  if(chan){if(Math.hypot(P.x-chan.x,P.y-chan.y)>6||P.hurt>0)chan=null;else{chan.t-=dt;if(chan.k==='fort'){for(const q of peers.values())if(q.z==='helv'&&!q.dead&&q.gn&&(!hero.guild||q.gn!==hero.guild.n)&&Math.hypot(q.x-P.x,q.y-P.y)<300){chan=null;msg('En fiende stör erövringen!');break}}
   if(chan&&chan.t<=0){const ch=chan;chan=null;if(ch.k==='node')finishGather(ch.n);else if(ch.k==='fish')finishFish(ch.f);else if(ch.k==='tp')wpTravel(ch.w);else if(ch.k==='fort')fortDone();else if(ch.k==='mtp')finishMtp(ch.to);else if(ch.k==='nilchest'&&typeof nilChestDone==='function')nilChestDone()}}}
 }
 campT-=dt;if(campT<=0){campT=.5;campTick();flushDmg()}
 for(const m of mobs){if(!m.dead)mobAI(m,dt)}stealthTick();combatTick();
 sphRebuild(); /* spatial grid på färska positioner före separation/projektiler/loot (js/spatial.js) */
 if(SPH.small)for(let i=0;i<mobs.length;i++)for(let j=i+1;j<mobs.length;j++){const a=mobs[i],b=mobs[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=a.r+b.r-d;if(o>0){move(a,-dx/d*o/2,-dy/d*o/2,1);move(b,dx/d*o/2,dy/d*o/2,1)}}
 else for(const a of mobs)for(const b of sphMobsOnly(a.x,a.y,a.r,24)){if(b._spi<=a._spi)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=a.r+b.r-d;if(o>0){move(a,-dx/d*o/2,-dy/d*o/2,1);move(b,dx/d*o/2,dy/d*o/2,1)}}
/* gå igenom monster: spelaren blockeras aldrig av monster — i stället knuffas monstret åt sidan
   (aldrig spelaren). Bossar, världsbossar och arenabotar knuffas inte, men spelaren går igenom
   dem ändå eftersom spelarens egen move() aldrig kollar monster. Medspelare blockerar inte heller. */
if(P.dead<=0&&!flying())for(const m of sphMobsOnly(P.x,P.y,P.r,24)){if(m.dead||m.boss||m.wb||m.raidb||m.arb)continue;const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy),min=(m.r||13)+P.r;
 if(d<min){const a=d>.01?Math.atan2(dy,dx):P.face;move(m,Math.cos(a)*(min-d),Math.sin(a)*(min-d),1)}}
 if(Z.z==='raid')raidUpdate(dt,now);if(Z.z==='bg')bgUpdate(dt);
 if(Z.npcs.length)npcUpdate(dt,now);cpUpdate(dt);
 for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;let hit=solid(s.x,s.y+10);
  if(s.rm){if(!hit)for(const m of sphMobsOnly(s.x,s.y+12,6,32))if(!m.dead&&Math.hypot(m.x-s.x,m.y-12-s.y)<m.r+6){hit=1;break}if(hit||s.l<=0){s.l=-1;if(s.k==='eld'){fxAdd({k:'boom',x:s.x,y:s.y,r:95,t:.45,m:.45,rm:1});if(typeof eldMark==='function')eldMark(s.x,s.y,0)}else emit(s.x,s.y,8,{e:shotEl(s)||'phys',sp:120,life:.3,size:5})}continue}
  if(hit&&s.k!=='eld')emit(s.x,s.y,8,{e:shotEl(s)||'phys',sp:120,life:.3,size:5});
  if(!hit)for(const m of sphMobs(s.x,s.y+12,8,32)){if(!m.dead&&Math.hypot(m.x-s.x,m.y-12-s.y)<m.r+8){hit=1;if(s.k!=='eld'){hitMob(m,s.d);if(s.deb&&!m.dead)applyDeb(m,s.deb.k,s.deb.dd,s.deb.dps)}break}}
  if(!hit)for(const q of sphPeers(s.x,s.y+20,20,32)){if(enemyPeer(q)&&Math.hypot(q.x-s.x,q.y-20-s.y)<20){hit=1;if(s.k!=='eld')pvpHit(q,s.d*(.85+Math.random()*.3),s.deb);break}}
  if(hit||s.l<=0){s.l=-1;if(s.k==='eld'){fxAdd({k:'boom',x:s.x,y:s.y,r:95,t:.45,m:.45});if(typeof eldMark==='function')eldMark(s.x,s.y,1);for(const m of sphMobs(s.x,s.y,95,32))if(!m.dead&&Math.hypot(m.x-s.x,m.y-s.y)<95+m.r&&losClear(s.x,s.y,m.x,m.y))hitMob(m,s.d);for(const q of sphPeers(s.x,s.y,95,32))if(enemyPeer(q)&&Math.hypot(q.x-s.x,q.y-s.y)<95&&losClear(s.x,s.y,q.x,q.y))pvpHit(q,s.d)}}
  else if((s.k==='eld'||s.k==='big')&&Math.random()<.5)fxAdd({k:'ember',x:s.x,y:s.y,t:.4,m:.4})}
 poolSweep('shots',shots,s=>s.l>0);mobs=mobs.filter(m=>!m.dead);
 for(const l of sphLoot(P.x,P.y,30,8)){if(P.dead<=0&&Math.hypot(l.x-P.x,l.y-P.y)<30&&pick(l))l.gone=1}
 loot=loot.filter(l=>!l.gone);if(loot.length>80)loot.splice(0,loot.length-80);
 for(const f of fx){f.t-=dt;if(f.k==='spark'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=400*dt}}poolSweep('fx',fx,f=>f.t>0);
 for(const t of txt){t.t-=dt*.9;t.y-=dt*(t.vy||34);if(t.y0!=null&&t.y<t.y0-(t.cap||46))t.y=t.y0-(t.cap||46);if(t.vx)t.x+=t.vx*dt}poolSweep('txt',txt,t=>t.t>0);
 for(const q of peers.values()){if(q.z!==Z.z)continue;const ox=q.x,oy=q.y;peerInterp(q,dt);const mv=Math.hypot(q.x-ox,q.y-oy);q.wk+=mv*.12;q.swing-=dt;if(mv>1&&!stealthHiddenPeer(q)&&Math.random()<(q.lk.mo?.4:.1*pScale())&&!(q.lk.mo&&MOUNTS[q.lk.mo]&&MOUNTS[q.lk.mo].fly))fxAdd({k:'dust',x:q.x,y:q.y+2,t:.6,m:.6});petFollow(q,q.f,dt);
  if(q.lk.cp){q.cpx=q.cpx==null?q.x:q.cpx+(q.x+30-q.cpx)*Math.min(1,dt*3);q.cpy=q.cpy==null?q.y:q.cpy+(q.y+16-q.cpy)*Math.min(1,dt*3)}}
 if(P.duel)duelTick(); /* avstånd/zon + timeout + väntande dend (js/3-strid.js) */
 P.wg-=dt;
 if(hero.pet)petFollow(P,P.face,dt);unlT-=dt;if(unlT<=0){unlT=2;checkUnlocks()}LKF=lkFull();
 const a=findAct(),ak=a?a.l:'';ACT=a;if(ak!==actK){actK=ak;actB.hidden=!a;actB.textContent=ak}
 try{updAtkBtn()}catch(e){}/* attack-knappen blir interaktionsknapp när ACT finns (js/3-strid.js) */
 v5Update(dt,now);v6Update(dt,now);doorTick();pushPresence(now);hud();weatherTick(dt)}


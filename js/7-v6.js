/* Mörkervalv · 7-v6 */
/* =================== v6: combat feel, content, social, tech =================== */
let hitStop=0,PHOTO=false,CIN=null,EV={k:-1,kills:0,boss:0,done:0},evT=0,riftT=0,SHD=[],TRAIL=[],trailT=0,trailDT=0,GZ=[],stepPh=0,lastBossSt=-1,wbSeen=-1,evWarned=-1,monT=0,MON=null;
/* ---------- 1 roll ---------- */
function roll(){if(!hero||P.dead>0||P.roll||P.leap||(P.rollCd||0)>0||P.db.freeze||P.db.stun||CIN)return;let mx=0,my=0;if(joy){mx=joy.dx;my=joy.dy}if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;if(keys.has('w')||keys.has('arrowup'))my-=1;if(keys.has('s')||keys.has('arrowdown'))my+=1;
 const a=Math.hypot(mx,my)>.1?Math.atan2(my,mx):P.face,now=performance.now();P.skid=null;P.roll={t:0,m:.38,a};P.rollCd=1.1;P.face=a;P.rollImm=now+1000;P.rollSpd=now+680;delete P.db.slow;delete P.db.freeze;P.lastAct=now;P.stealth=false;if(P.em&&P.em.k==='sitt')P.em=null;snd('swing');emit(P.x,P.y-6,10,{e:'earth',sp:90,life:.45,size:8,smoke:1,add:false,flat:1})}
const rollImm=()=>!!P.rollImm&&performance.now()<P.rollImm;
/* ---------- 3 gibs ---------- */
function gibs(m){if(SETG.lowfx)return;const c=m.raidb?'#b3122a':(m.tint||MT[m.t].col);emit(m.x,m.y-m.r,10+(m.el?8:0),{col:c,sp:230,life:.75,size:5,smoke:1,add:false,g:700,up:170,drag:1});emit(m.x,m.y-m.r,6,{col:'#7a0a14',sp:170,life:.6,size:4,smoke:1,add:false,g:650,up:120,drag:1});addShake(m.boss||m.wb?8:m.el?3:1,m.x,m.y)}
/* ---------- 4 elite affixes ---------- */
const EAF={skold:{n:'Sköldad',c:'#7fd0ff'},tele:{n:'Teleporterande',c:'#c45cff'},frys:{n:'Frysande',c:'#bfe8ff'},dela:{n:'Delande',c:'#7dff6a'}};
function splitMob(m){if(m.af!=='dela'||m.split)return;for(let i=0;i<2;i++){const a=Math.random()*6.28,c=mkMobFrom(m.t,m.lv,m.x+Math.cos(a)*24,m.y+Math.sin(a)*24,{local:1,split:1});c.split=1;c.mhp*=.35;c.hp=c.mhp;c.r*=.75;c.xp*=.3;c.aggro=1;if(m.ev)c.ev=1;mobs.push(c)}}
/* ---------- 5 rifts ---------- */
function riftKill(m){const d=P.dm;if(!d||!d.rift||d.done||m.rg)return;d.k+=m.el?4:1;if(d.k>=d.need&&!d.gd){d.gd=1;spawnSpecial(5,'Riftväktaren',{rg:1},'Riftväktaren','Du har stört valvets ordning. Nu möter du mig!')}}
function spawnSpecial(t,name,flags,cn,line){for(let i=0;i<30;i++){const a=Math.random()*6.28,r=200+Math.random()*120,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(!invTileFree(Math.floor(x/T),Math.floor(y/T))||blocked(x,y,30)||(Z.z!=='stad'&&safeAt(x,y)))continue;const m=mkMobFrom(t,isDung(Z.z)?dungLv():Math.max(5,hero.lvl)+2,x,y,{boss:1,rare:name,local:1});Object.assign(m,flags);m.aggro=1;mobs.push(m);bossFx(x,y,true);startCin(cn,line,x,y,3);return m}}
function riftDone(){const d=P.dm;if(!d||d.done)return;d.done=1;const t=Date.now()-d.t0,ok=t<=d.lim,lv=d.lvl;cntAdd('rifts');
 if(ok){hero.riftLv=Math.max(hero.riftLv||1,lv+(t<d.lim/2?2:1));hero.riftBest=Math.max(hero.riftBest||0,lv);riftSeasonBest(lv);const g2=lv*120,o=1+Math.floor(lv/5);hero.gold+=g2;gainMat('orb',o);for(let i=0;i<2;i++)bagAdd(mkItem(hero.lvl+Math.floor(lv/3),.35+lv*.01,hero.cls));msg('Rift '+lv+' klar på '+Math.floor(t/60000)+':'+String(Math.floor(t/1000)%60).padStart(2,'0')+'! +'+g2+' guld, +'+o+' orb');bpXp(50)}
 else{hero.riftLv=Math.max(1,(hero.riftLv||1)-1);msg('Tiden tog slut. Riften sjönk till '+hero.riftLv)}snd('lvl');dirty=1;save()}
/* ---------- 6 legendary powers ---------- */
const PWS={kedja:{n:'Kedjeblixt',d:'Kritiska träffar slår blixt i upp till 3 fiender till'},vamp:{n:'Blodtörst',d:'Läker dig med 3 % av skadan du gör'},is:{n:'Iskyla',d:'15 % chans att frysa fienden'},aska:{n:'Askexplosion',d:'Fiender exploderar när de dör'},skugga:{n:'Skuggklon',d:'Kritiska träffar kallar en skugga som hugger igen'}};
const randPw=()=>{const k=Object.keys(PWS);return k[Math.random()*k.length|0]};
function legHit(m,d,crit,o){if(o.dot||o.leg||!S||!S.pw)return;const pw=S.pw;if(pw.vamp)P.hp=Math.min(S.mhp,P.hp+d*.03*pw.vamp);if(pw.is&&!m.boss&&!m.wb&&!m.raidb&&Math.random()<.15)applyDeb(m,'freeze',1,0);
 if(crit&&pw.kedja){let n=0,last=m;for(const t of targets()){if(t===m||t.dead||n>=3)continue;if(Math.hypot(t.x-last.x,t.y-last.y)<170&&losClear(last.x,last.y,t.x,t.y)){fxAdd({k:'beam',x1:last.x,y1:last.y-20,x2:t.x,y2:t.y-20,c:'#9fd8ff',t:.25,m:.25});hitMob(t,d*.5,{leg:1,nocrit:1});last=t;n++}}}
 if(crit&&pw.skugga&&SHD.length<6)SHD.push({m,t:.28,d:d*.6})}
function legKill(m){if(!S||!S.pw||!S.pw.aska||m.raidb)return;fxAdd({k:'boom',x:m.x,y:m.y,r:80,t:.4,m:.4});const D=dmgNow()*.8;for(const t of targets())if(!t.dead&&t!==m&&Math.hypot(t.x-m.x,t.y-m.y)<80+t.r&&losClear(m.x,m.y,t.x,t.y))hitMob(t,D,{leg:1,nocrit:1})}
/* ---------- 7 world events ---------- */
const evOn=()=>((Date.now()/6e4)%60)<30,evKey=()=>Math.floor(Date.now()/36e5),evZone=()=>WILD[hash('inv'+evKey())%WILD.length],invOn=()=>!!Z&&Z.z===evZone()&&evOn(); /* Robin 2026-12-13: ny invasion varje heltimme, varar 30 min (evKey = timblock, invasion = blockets första 30 min). Slumpmässig vildzon deterministisk per timme, samma för alla — aldrig Kronstad, aldrig Lindbyn */
let invCache=null;
/* Robin 2026-12-13: portal/kristaller/demoner ska sta pa gangbar mark, aldrig
   inne i berg/vagg/vatten. Deterministisk narmaste markpunkt (zonen genereras
   fran seed) sa alla klienter far exakt samma lage. */
function invTileFree(tx,ty){return tx>0&&ty>0&&tx<Z.N-1&&ty<Z.N-1&&Z.M[ty*Z.N+tx]===0&&!(Z.fb&&Z.fb.has(ty*Z.N+tx))&&!(Z.wl&&Z.wl.size>0&&wallAt(ty*Z.N+tx))}
function invGroundOk(x,y){const tx=Math.floor(x/T),ty=Math.floor(y/T);
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(!invTileFree(tx+dx,ty+dy))return false;
 return !blocked(x,y,24)}
function invGround(x,y){if(invGroundOk(x,y))return{x,y};
 const tx=Math.floor(x/T),ty=Math.floor(y/T);
 for(const[clear,maxR]of[[1,8],[0,24]])for(let r=1;r<=maxR;r++){let best=null,bd=1e18;
  for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;
   const cx=(tx+dx+.5)*T,cy=(ty+dy+.5)*T;
   if(clear?!invGroundOk(cx,cy):!invTileFree(tx+dx,ty+dy))continue;
   const d=(cx-x)*(cx-x)+(cy-y)*(cy-y);if(d<bd){bd=d;best={x:cx,y:cy}}}
  if(best)return best}
 return{x,y}}
function invCenter(){if(invCache&&invCache.z===Z.z&&invCache.k===evKey())return invCache;const n=Z.N*T;for(let i=0;i<180;i++){const x=n*(.22+.56*(hash('ix'+evKey()+':'+i)%1000)/1000),y=n*(.22+.56*(hash('iy'+evKey()+':'+i)%1000)/1000);if(invGroundOk(x,y)&&!safeAt(x,y))return invCache={z:Z.z,k:evKey(),x,y,r:640} /* Robin 2026-12-13: större invasionsarea, demonerna stod på varandra */}const g=invGround(n/2,n/2);return invCache={z:Z.z,k:evKey(),x:g.x,y:g.y,r:640}}
function invMark(ctx,x,y,r){ctx.save();ctx.fillStyle='rgba(220,25,55,.20)';ctx.strokeStyle='#ff4055';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore()}
function invSmoke(x,y,r,tm){g.save();for(let i=0;i<7;i++){const p=(tm*.55+i/7)%1,xx=x+Math.sin(i*2.4+tm*.8)*r*.8,yy=y-p*r*1.6,rr=r*(.25+p*.5),gr=g.createRadialGradient(xx,yy,0,xx,yy,rr);gr.addColorStop(0,'rgba(151,57,211,'+(.35*(1-p))+')');gr.addColorStop(1,'rgba(90,20,150,0)');g.fillStyle=gr;g.fillRect(xx-rr,yy-rr,rr*2,rr*2)}g.restore()}
function invPortal(tm){if(!invOn()||EV.done)return;const a=invCenter();if(!a)return;g.save();invSmoke(a.x,a.y,65,tm);g.translate(a.x,a.y-25);g.fillStyle='#160b28';g.strokeStyle='#9b4ce8';g.lineWidth=6;g.beginPath();g.ellipse(0,-25,27,48,0,0,7);g.fill();g.stroke();for(let i=0;i<3;i++){g.strokeStyle='rgba(190,100,255,.55)';g.lineWidth=2;g.beginPath();g.ellipse(0,-25,12+i*5,24+i*7,0,tm*1.5+i,tm*1.5+i+4);g.stroke()}g.restore()}
function evKill(m){if(!m.ev)return;if(EV.k!==evKey())return;bpXp(2);if(m.evb){EV.done=1;const lv=hero.lvl;hero.gold+=lv*60;gainMat('orb',2);bagAdd(mkItem(lv,.4,hero.cls));cntAdd('inv');msg('Invasionen är slagen! +'+lv*60+' guld och 2 orber');snd('lvl');dirty=1;return}
 EV.kills++;evPend++;if(evTotal()>=25&&!EV.boss){EV.boss=1;spawnSpecial(3,"Mal'Zareth",{ev:1,evb:1},"Mal'Zareth",ZN[evZone()]+' ska brinna!')}}
/* ---------- 8 season pass ---------- */
TI.sasong={t:'Säsongshjälte',c:'#7fd0ff',req:'Säsongsbanans premiumnivå 15',ok:h=>h.unl.includes('ti:sasong')};
function bpEnsure(){const s=monthKey();if(!hero.bp||hero.bp.s!==s)hero.bp={s,xp:0,cl:[],pr:0};return hero.bp}
function bpXp(v){if(!hero)return;const b=bpEnsure(),before=Math.floor(b.xp/100);b.xp=Math.min(3000,b.xp+v);const after=Math.floor(b.xp/100);if(after>before&&after<=30)pop(P.x,P.y-96,'Säsongsnivå '+after+'!','#7fd0ff')}
function bpRew(i,p){if(!p)return i%5===0?{orb:i===30?5:2}:{gold:50*i};return i===15?{title:'sasong'}:i===30?{wing:'kristall'}:i%3===0?{orb:1}:{gold:100*i}}
const rewTxt=r=>r.gold?r.gold+' guld':r.orb?r.orb+' orb'+(r.orb>1?'er':''):r.title?'Titeln Säsongshjälte':r.wing?'Kristallvingar':r.pots?r.pots+' läkedrycker':r.mat?r.q+' '+MATN[r.mat].toLowerCase():r.item?'Ett föremål':'';
function giveRew(r){if(r.gold)hero.gold+=r.gold;if(r.orb)gainMat('orb',r.orb);if(r.pots)hero.pots+=r.pots;if(r.mat)gainMat(r.mat,r.q);if(r.item)bagAdd(mkItem(hero.lvl,.3,hero.cls));if(r.title&&!hero.unl.includes('ti:'+r.title))hero.unl.push('ti:'+r.title);if(r.wing){hero.wsk=hero.wsk||[];if(!hero.wsk.includes(r.wing))hero.wsk.push(r.wing)}snd('coin');dirty=1}
/* ---------- 9 login calendar ---------- */
const dayNum=()=>Math.floor((Date.now()/6e4-new Date().getTimezoneOffset())/1440);
const LOGR=[{gold:100},{pots:3},{gold:250},{mat:'stoft',q:5},{gold:500},{item:1},{orb:5}];
function loginCheck(){const dn=dayNum();if(!hero.lg)hero.lg={d:0,st:0,c:0};const L=hero.lg;if(L.d!==dn){L.st=L.d===dn-1?L.st+1:1;L.d=dn;dirty=1}
 /* v197: spara förra sessionens sista spar-tidpunkt (save() i begin() skriver över hero.t direkt efter) */
 awaySince=hero.t||0;
 giftTick()}
/* v205: startkön (v197) är borttagen — Dagens mål, Medan du var borta och
   Inloggningsbelöning öppnas inte längre automatiskt vid inloggning (Robin
   2026-12-09). Panelerna nås via menyn; belöningen har dessutom 🎁-knappen
   uppe till höger (giftTick). Patch notes + uppdateringsrutan är orörda. */
let awaySince=0;
/* v205: 🎁-markeringen för ohämtad inloggningsbelöning — knappen uppe till
   höger syns bara när dagens belöning inte är hämtad. Synkas av slow11 (2 ggr/s). */
function giftTick(){const b=$('#bGift');if(!b)return;b.hidden=!hero||!hero.lg||hero.lg.c===dayNum()}
/* v197: nya guildloggsrader sedan sist. Guildloggen (gData.log, max 30 rader)
   har inga tidsstämplar — bara datum — så ett vattenmärke (hero.glog =
   senaste sedda raden) avgör vad som är nytt. Hittas inte märket längre
   (loggen har rullat över 30 rader) visas inget nytt: hellre tyst än fel. */
function awayGuildNew(){
 if(!hero.guild||!gData||!Array.isArray(gData.log))return[];
 const log=gData.log,wm=hero.glog||'';
 if(wm){const ix=log.lastIndexOf(wm);if(ix>=0)return log.slice(ix+1);return[]}
 const d0=awaySince?new Date(awaySince).toLocaleDateString('sv-SE'):'';
 return d0?log.filter(e=>String(e).slice(0,10)>d0):log.slice(-3)}
/* v197: "medan du var borta" — bara belagda händelser, inget påhittat:
   sålda auktioner som väntar på hämtning (ahList, Firestore), nya
   guildloggsrader (gData.log) och aktiva uppdrag som är klara att lämna
   in (hero.qa). Uppdrag som redan lämnats in medan du var borta går
   INTE att belägga — hero.qd saknar tidsstämplar — och visas därför inte. */
function awayRows(){
 const rows=[];
 if(!ahLoad&&typeof uid!=='undefined'&&uid){
  const mine=ahList.filter(l=>l.s===uid&&l.sold);
  if(mine.length){const g2=mine.reduce((a,l)=>a+Math.floor(Math.max(1,num(l.p,1)|0)*.95),0);
   rows.push({t:'Auktionshuset',s:mine.length+' sålda '+(mine.length===1?'auktion':'auktioner')+' att hämta · +'+g2+' guld',b:['Hämta i auktionshuset',()=>openPnl('ah')]})}}
 if(hero.guild&&gData&&Array.isArray(gData.log)){
  const nw=awayGuildNew();
  for(const e of nw.slice(0,3))rows.push({t:'Klanen '+(gData.n||''),s:e});
  if(nw.length>3)rows.push({t:'Klanen '+(gData.n||''),s:'+'+(nw.length-3)+' till i klanloggen · se Socialt'})}
 for(const id of Object.keys(hero.qa)){const q=Q.find(x=>x.id===id);
  if(q&&hero.qa[id]>=q.c)rows.push({t:q.n,s:'Klar att lämna in · '+ZN[q.z],b:['Visa uppdrag',()=>{invTab='quest';openPnl('inv')}]})}
 return rows}
PANELS.away=T2=>{T2.textContent='Medan du var borta';const rows=awayRows();
 if(awaySince)pnlB.append(Pp('Sedan '+new Date(awaySince).toLocaleString('sv-SE')+'.',''));
 if(!rows.length)pnlB.append(Pp('Inget nytt sedan sist.',''));
 pnlB.append(el('div',{className:'list'},...rows.map(r=>LI(r.t,r.s,'',r.b?Bt(r.b[0],r.b[1],'gold'):null))));
 if(hero.guild&&!gData&&db)pnlB.append(Pp('Klandata hämtas fortfarande — klanloggen syns under Socialt.','small','margin-top:8px'));
 if(db&&uid&&ahLoad)pnlB.append(Pp('Auktionshuset hämtas fortfarande — sålda auktioner syns under Auktionshuset.','small','margin-top:8px'));
 if(hero.guild&&gData&&Array.isArray(gData.log)&&gData.log.length){hero.glog=gData.log[gData.log.length-1];dirty=1}};
/* ---------- 10 + mounts (fire/cloud) ---------- */
MOUNTS.eld={n:'Eldriddjur',c:'#ff6a1e',m:'#ffd34d',d:'Fyra gånger så hårda men fyra gånger så långsamma attacker'};MOUNTS.moln={n:'Molnriddjur',c:'#e8eef8',m:'#9fd0ff',d:'Fyra gånger så snabba men fyra gånger så svaga attacker'};
const ELEM=k=>k==='eld'||k==='moln';
function mountMul(){if(!P.mounted||!hero||!ELEM(hero.mount)||!(typeof isAdmin==='function'&&isAdmin()))return{d:1,s:1};return hero.mount==='eld'?{d:4,s:4}:{d:.25,s:.25}}
function mountGlow(l,tm){const c=['#7fd0ff','#7dff9a','#c45cff','#ff8a1e','#ffd34d'][Math.min(4,(l-1)>>1)],p=.7+Math.sin(tm*3)*.3;g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=Math.min(1,.3*p+l*.04);g.drawImage(spr(c),-44,-44,88,56);if(l>=5&&!SETG.lowfx)for(let i=0;i<5;i++){const ph=(tm*1.4+i*.2)%1;g.globalAlpha=(1-ph)*.8;g.fillStyle=c;g.fillRect(-18+i*9,-ph*16,2,3)}g.restore()}
/* ---------- 11 appearance ---------- */
const BOD=['Normal','Smal','Kraftig'],HRN=['Inga horn','Små horn','Bagghorn','Demonhorn'],TAIL=['Ingen svans','Demonsvans','Rävsvans'],SCAR=['Inget ärr','Över ögat','På kinden'];
function drawTail(k,hc,tm,mv){const sw=Math.sin(tm*(mv?9:2.5))*.25;g.save();g.translate(-4,-14);g.rotate(sw);
 if(k===1){g.strokeStyle='#3a0a0e';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-8,4,-14,-2,-16,-10);g.stroke();g.fillStyle='#7a1018';g.beginPath();g.moveTo(-16,-10);g.lineTo(-21,-15);g.lineTo(-13,-13.5);g.lineTo(-19,-7.5);g.closePath();g.fill()}
 else{g.fillStyle=hc;g.beginPath();g.moveTo(0,-1.5);g.bezierCurveTo(-6,0,-14,0,-17,-9);g.bezierCurveTo(-15,-13,-11,-12,-10,-8);g.bezierCurveTo(-8,-3,-4,-2,0,2);g.closePath();g.fill();g.strokeStyle='#140c0a';g.lineWidth=.9;g.stroke();g.fillStyle='#f3ead8';g.beginPath();g.arc(-15.6,-10.2,2.6,0,7);g.fill()}g.restore()}
function drawHorns(k){g.lineCap='round';if(k===1){for(const sx of [-1,1]){g.beginPath();g.moveTo(sx*3-1,-10);g.lineTo(sx*4.5-1,-15.5);g.lineTo(sx*5.8-1,-9.5);g.closePath();fs('#e8dcc8',.8)}}
 else if(k===2){for(const sx of [-1,1]){g.beginPath();g.arc(sx*7.6,-6,4,Math.PI*1.1,Math.PI*2.6);g.strokeStyle='#140c0a';g.lineWidth=3.8;g.stroke();g.strokeStyle='#c9b48a';g.lineWidth=2.4;g.stroke()}}
 else{for(const sx of [-1,1]){g.beginPath();g.moveTo(sx*3,-9.5);g.quadraticCurveTo(sx*9.5,-16,sx*7.2,-26.5);g.quadraticCurveTo(sx*6.6,-17,sx*5.8,-8.5);g.closePath();fs('#2a1214',.8);g.fillStyle='#b3122a';g.beginPath();g.moveTo(sx*7.7,-22);g.lineTo(sx*7.2,-26.5);g.lineTo(sx*6.5,-22);g.fill()}}}
/* ---------- 12 wing skins ---------- */
const WSK={demon:{n:'Demonvingar',req:'Från början',ok:()=>true},drake:{n:'Drakvingar',req:'Fäll världsbossen',ok:h=>(h.cnt.wb||0)>=1},angel:{n:'Änglavingar',req:'Slutför berättelsen',ok:h=>h.story>=8},ben:{n:'Benvingar',req:'Döda 1 000 monster',ok:h=>(h.cnt.kills||0)>=1000},skugga:{n:'Skuggvingar',req:'Vinn 25 PvP-strider',ok:h=>h.pvpk>=25},kristall:{n:'Kristallvingar',req:'Säsongsbanans premiumnivå 30',ok:h=>(h.wsk||[]).includes('kristall')}};
const WSKIN={demon:{fire:1},drake:{c:'#4aff7a',st:['#2a5a1a','#16300e','#0c1a08','#060d04'],bo:['#0a1006','#3a4a26'],fire:1},skugga:{c:'#9a5aff',st:['#3a1a6a','#1a0a30','#0c0518','#05020a'],mem:.75},kristall:{c:'#9fe8ff',st:['#e8faff','#9fd8f0','#5aa0c8','#2a6080'],mem:.55,bo:['#2a6080','#dff6ff']},ben:{c:'#bfe8ff',st:['#bfe8ff','#3a4a5a','#1a2028','#0a0c10'],mem:.12,bo:['#3a3028','#e8dcc8'],bw:1.35},angel:{c:'#ffe9a0',feather:1}};
/* ---------- 13 emotes + photo ---------- */
EMO.jubla='Jubla';EMO.peka='Peka';EMO.sova='Sova';
function setPhoto(on){PHOTO=on;document.body.classList.toggle('photo',on);$('#photoX').hidden=!on;closePnl();resize()}
/* ---------- 14 guild hall, 15 home ---------- */
const GUP={alt:{n:'Altare',d:'+5 % erfarenhet för alla medlemmar',c:500},ban:{n:'Krigsbaner',d:'+3 % skada för alla medlemmar',c:1000},kalla:{n:'Helande källa',d:'Läker alla i klanhallen',c:1500}};
const HOMEF={bed:['bed',4,4,1,200,'Säng'],rug:['rug',8,8,4,150,'Matta'],fire:['fire',13,4,2,400,'Eldstad'],chand:['chand',10,7,1,600,'Ljuskrona'],shelf:['shelf',6,4,2,250,'Bokhylla'],table:['table',9,6,2,200,'Bord'],chest:['chest',15,9,1,300,'Kista'],display:['display',11,10,2,500,'Vitrinskåp']};
const TROPH=[['raid','Ärkedemonens horn',h=>h.raids>=1,'#b3122a'],['wb','Drakskalle',h=>(h.cnt.wb||0)>=1,'#e8dcc8'],['dung','Gravkungens krona',h=>(h.cnt.dung||0)>=1,'#d9a441'],['rift','Riftsten',h=>(h.riftBest||0)>=10,'#c45cff'],['pvp','Gladiatorsköld',h=>h.pvpk>=10,'#ff6b6b'],['inv','Demonfurstens svärd',h=>(h.cnt.inv||0)>=1,'#ff8a1e']];
function genRoom(z,name,furn,st,npcs){const N=20,M=new Uint8Array(N*N).fill(1),V=new Uint8Array(N*N),R=rng(hash(z));for(let k=0;k<N*N;k++)V[k]=R()*4|0;for(let y=4;y<=11;y++)for(let x=3;x<=16;x++)M[y*N+x]=0;M[12*N+9]=0;M[12*N+10]=0;
 const Zi={z,N,M,V,pal:PAL.hus,inside:1,torches:[{x:5.5*T,y:4*T-2},{x:14.5*T,y:4*T-2},{x:3*T+4,y:8*T},{x:17*T-4,y:8*T}],portals:[],nodes:[],st:st||[],labels:[],npcs:npcs||[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:10,safe:null,fb:new Set(),furn:[],wl:new Map(),sx:10*T,sy:10.2*T,doors:[]};
 const back=ZONES.stad&&ZONES.stad.st.find(s=>s.k===(z==='ghall'?'ghp':'homep'));Zi.doors.push({x:10*T,y:12.4*T,to:'stad',ox:back?back.x:36.5*T,oy:back?back.y+50:40*T,l:'Gå ut',out:1});
 for(const f of furn){const [k,x,y,w]=f;Zi.furn.push({k,x,y,w:w||1});if(!['rug','chand','chair'].includes(k))for(let j=0;j<(w||1);j++)Zi.fb.add(y*N+x+j)}
 ZN[z]=name;const mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d');c.fillStyle='#1a120c';c.fillRect(0,0,N,N);c.fillStyle='#8a6a48';c.fillRect(3,4,14,8);c.fillRect(9,12,2,1);Zi.mm=mm;return Zi}
function genHall(){return genRoom('ghall','Klanhallen',[['rug',7,7,6],['chand',10,6],['table',5,9,2],['table',13,9,2],['fire',9,4,2]],[{k:'ghp',x:15.5*T,y:5.5*T,n:'Klanledaren'}])}
function genHome(z){const fs2=(hero&&hero.home||[]).filter(k=>HOMEF[k]).map(k=>HOMEF[k].slice(0,4));return genRoom(z,'Ditt hem',fs2,[{k:'homeshop',x:16*T,y:6*T,n:'Snickaren'},{k:'hbut',x:5*T,y:6*T,n:'Butiksdisken'}])}
function postGen(Zn){if(Zn.z==='stad'&&!Zn.v6){Zn.v6=1;Zn.st.push({k:'ghp',x:33*T,y:27.5*T,n:'Klanhallen'},{k:'homep',x:40*T,y:27.5*T,n:'Hemporten'});Zn.mon={x:36.5*T,y:25*T};Zn.fb=new Set([24*Zn.N+36,24*Zn.N+37]);
  for(const [x,y] of [[30,20],[43,20],[24,38],[49,38],[30,47],[43,47]])Zn.decor.push({x:x*T,y:y*T,k:'staty',s:1,ph:x});for(const [x,y] of [[33.5,33],[39.5,33],[33.5,40],[39.5,40],[26,30],[47,30],[26,43],[47,43]])Zn.decor.push({x:x*T,y:y*T,k:'blomster',s:1,ph:x+y});
  for(const [x0,y0,w,h] of HOUSES)for(let x=x0+1;x<x0+w-1;x+=3)Zn.decor.push({x:(x+.5)*T,y:(y0+h)*T-1,k:'baner',s:1,ph:x});}return Zn}
/* ---------- 16 auction house ---------- */
let ahSeen=null,AHH={},boList=null,boT=0,boMat='jarn';
function ahNotify(first){const mine=ahList.filter(l=>l.s===uid&&l.sold);if(!ahSeen){ahSeen=new Set(mine.map(l=>l.id));if(mine.length&&hero)msg('Du har '+mine.length+' sålda auktioner att hämta');return}for(const l of mine)if(!ahSeen.has(l.id)){ahSeen.add(l.id);msg('Såld: '+lname(l)+' för '+l.p+' guld · hämta i auktionshuset');snd('coin')}}
function ahHistAdd(key,p){if(!db)return;const ref=db.doc('ahh/h'+hash(key));ref.get().then(s=>{const a=s.exists&&Array.isArray(s.data().p)?s.data().p.map(v=>num(v)).slice(-9):[];a.push(Math.round(p));return ref.set({p:a,t:Date.now()})}).catch(()=>{});delete AHH[key]}
function ahHistShow(key){const h=AHH[key];if(h===undefined){AHH[key]=null;if(db)db.doc('ahh/h'+hash(key)).get().then(s=>{AHH[key]=s.exists&&Array.isArray(s.data().p)?s.data().p.map(v=>num(v)):[];if(pnlK==='ah')renderPnl()}).catch(()=>{AHH[key]=[]})}
 pnlB.append(Pp(!h?'Prishistorik: hämtar…':!h.length?'Prishistorik: inga försäljningar än':'Senaste försäljningar: snitt '+Math.round(h.reduce((a,b)=>a+b,0)/h.length)+' guld · lägst '+Math.min(...h)+' · högst '+Math.max(...h)+' ('+h.length+' st)','small','color:#9fe39a'))}
function boLoad(){if(!db||performance.now()-boT<10000)return;boT=performance.now();db.collection('ahbo').limit(200).get().then(s=>{boList=s.docs.map(d=>{const v=d.data()||{};return{id:d.id,b:String(v.b||''),bn:clean(v.bn).slice(0,16),m:MATN[v.m]?v.m:'jarn',q:Math.max(1,Math.min(999,num(v.q)|0)),p:Math.max(1,Math.min(1e5,num(v.p)|0)),f:!!v.f}});if(pnlK==='ah')renderPnl()}).catch(()=>{boList=[]})}
function pOrders(){boLoad();pnlB.append(Pp('Lägg en köporder på material. Guldet hålls av huset tills någon fyller ordern. Säljaren får guldet minus 5 %.'));
 const sl=el('select',{style:'min-height:44px;font-size:16px;background:#0f0a0a;color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:0 8px'});for(const k in MATN){const o=el('option',{value:k,textContent:MATN[k]});if(k===boMat)o.selected=true;sl.append(o)}sl.onchange=()=>{boMat=sl.value};
 const qi=el('input',{type:'number',inputMode:'numeric',min:1,value:'10',style:'width:80px'}),pi=el('input',{type:'number',inputMode:'numeric',min:1,value:'10',style:'width:90px'});
 pnlB.append(el('div',{className:'row',style:'margin-top:0'},sl,el('span',{textContent:'Antal'}),qi,el('span',{textContent:'Pris/st'}),pi,Bt('Lägg order',async()=>{const q=Math.max(1,num(qi.value)|0),p=Math.max(1,num(pi.value)|0);if(hero.gold<q*p){msg('Inte nog med guld');return}hero.gold-=q*p;try{await db.collection('ahbo').doc().set({b:uid,bn:hero.name,m:boMat,q,p,t:Date.now(),f:0});msg('Köporder lagd');boT=0;boLoad();save()}catch(e){hero.gold+=q*p;msg('Det gick inte')}renderPnl()},'gold')));
 if(!boList){pnlB.append(Pp('Hämtar ordrar…'));return}
 const mine=boList.filter(o=>o.b===uid),other=boList.filter(o=>o.b!==uid&&!o.f);
 pnlB.append(H3('Andras köpordrar'));if(!other.length)pnlB.append(Pp('Inga öppna ordrar.'));
 pnlB.append(el('div',{className:'list'},...other.slice(0,40).map(o=>LI(o.q+' × '+MATN[o.m],o.p+' guld/st · '+o.q*o.p+' totalt · av '+o.bn+' · du har '+(hero.mat[o.m]||0),'#c9f2a0',Bt('Fyll',()=>boFill(o),'gold',(hero.mat[o.m]||0)<o.q)))));
 pnlB.append(H3('Mina köpordrar'));if(!mine.length)pnlB.append(Pp('Du har inga köpordrar.'));
 pnlB.append(el('div',{className:'list'},...mine.map(o=>LI(o.q+' × '+MATN[o.m],o.f?'Fylld · hämta materialet':'Öppen · '+o.p+' guld/st',o.f?'#9fe39a':'',Bt(o.f?'Hämta':'Ta bort',()=>boClose(o),o.f?'gold':'')))))}
let boBusy=0;
async function boFill(o){if(boBusy||(hero.mat[o.m]||0)<o.q)return;boBusy=1;const ref=db.collection('ahbo').doc(o.id);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.f){msg('Ordern är redan fylld');return}await ref.update({f:1,s:uid});hero.mat[o.m]-=o.q;const g2=Math.floor(o.q*o.p*.95);hero.gold+=g2;msg('Ordern fylld · +'+g2+' guld');ahHistAdd('m:'+o.m,o.p);save()}catch(e){msg('Det gick inte')}finally{boBusy=0;boT=0;boLoad();renderPnl()}}
async function boClose(o){if(boBusy)return;boBusy=1;const ref=db.collection('ahbo').doc(o.id);try{const a=await ref.acquire({holder:uid,ttlMs:4000});if(!a.acquired){msg('Försök igen');return}const s=await ref.get();const d=s.exists?s.data():null;if(!d||d.b!==uid)return;await ref.delete();if(d.f)gainMat(d.m,Math.max(1,num(d.q)|0));else hero.gold+=Math.max(1,num(d.q)|0)*Math.max(1,num(d.p)|0);msg(d.f?'Materialet ligger hos dig':'Ordern borttagen, guldet tillbaka');save()}catch(e){msg('Det gick inte')}finally{boBusy=0;boT=0;boLoad();renderPnl()}}
/* ---------- upgrades in bag, selling trip ---------- */
const iScore=it=>it?itemStat(it,'dmg')*3+itemStat(it,'def')*2+itemStat(it,'hp')+itemStat(it,'mp')+itemStat(it,'res')*(Z&&pvpOn()?2:1)+itemStat(it,'crit')*10+itemStat(it,'block')*10+itemStat(it,'hit')*8+itemStat(it,'dodge')*8+(it.r>=4?20:0):0;
function isUpg(it){if(!it||it.s==='pet'||!hero||!SLOTS.includes(it.s))return false;const cur=hero.eq[it.s];if(cur&&cur.id===it.id)return false;if(it.s==='vapen'&&!CLW[hero.cls].includes(it.b))return false;return iScore(it)>iScore(cur)}
let sellSel=null,sellAsk='';
function startSellTrip(it){sellSel=it?it.id:null;closePnl();if(Z.z==='hus:3'){goToVendor();return}if(Z.z!=='stad'){fxAdd({k:'puff',x:P.x,y:P.y,c:'#5ab0ff',t:.6,m:.6});travel('stad');msg('Teleporterad till Kronstad')}goToVendor()}
function bfs(tx,ty){const N=Z.N,sx=Math.floor(P.x/T),sy=Math.floor(P.y/T);let gx=Math.floor(tx/T),gy=Math.floor(ty/T);if(solid((gx+.5)*T,(gy+.5)*T)){let best=null,bd=1e9;for(let y=gy-4;y<=gy+4;y++)for(let x=gx-4;x<=gx+4;x++){if(x<1||y<1||x>=N-1||y>=N-1||solid((x+.5)*T,(y+.5)*T))continue;const d=Math.hypot(x-gx,y-gy);if(d<bd){bd=d;best=[x,y]}}if(best){gx=best[0];gy=best[1]}}const prev=new Int32Array(N*N).fill(-1),q=[sy*N+sx];prev[sy*N+sx]=sy*N+sx;const ok=i=>{const x=i%N,y=i/N|0;return x>0&&y>0&&x<N-1&&y<N-1&&!solid((x+.5)*T,(y+.5)*T)};
 for(let h=0;h<q.length;h++){const i=q[h];if(i===gy*N+gx)break;for(const d of [1,-1,N,-N]){const j=i+d;if(prev[j]!==-1||(!ok(j)&&j!==gy*N+gx))continue;prev[j]=i;q.push(j)}}if(prev[gy*N+gx]===-1)return null;const path=[];let i=gy*N+gx;while(i!==sy*N+sx){path.unshift({x:(i%N+.5)*T,y:((i/N|0)+.5)*T});i=prev[i]}return path}
function goToVendor(){let tx,ty,door=null;if(Z.z==='hus:3'){const v=Z.st.find(s=>s.k==='vendor');tx=v.x;ty=v.y+40}else{door=Z.doors&&Z.doors[3];if(!door){msg('Hittar inte handlaren');return}tx=door.x;ty=door.y+20}const p=bfs(tx,ty);if(!p){msg('Hittar ingen väg');P.auto=null;return}P.auto={path:p,i:0,door};$('#autoX').hidden=false;msg('Går till handlaren…')}
function autoCancel(){P.auto=null;$('#autoX').hidden=true}
function autoStep(){const a=P.auto;if(!a)return null;if(!a.door&&Z.z==='hus:3'&&nearVendor()&&a.i>=a.path.length-2){autoCancel();openPnl('sell');return null}const w=a.path[a.i];if(!w){if(a.door){if(portalCd>0)return null;P.auto=null;useDoor(a.door);if(Z.z==='hus:3')goToVendor();return null}autoCancel();openPnl('sell');return null}const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy);if(d<14){a.i++;a.stD=undefined;a.stT=0;return autoStep()}
 /* fastnar inte på vägen (säljresan): ingen framgång mot noden på 0,9 s = hoppa över den (eller avbryt vid sista noden) */
 const now=performance.now();if(a.stD===undefined||d<a.stD-.5){a.stD=d;a.stT=now}else if(now-a.stT>900){if(a.i>=a.path.length-1){autoCancel();return null}a.i++;a.stD=undefined;return autoStep()}
 return[dx/d,dy/d]}
PANELS.sell=T2=>{T2.textContent='Sälj';const near=nearVendor();if(!near){pnlB.append(Pp('Du måste vara hos Handlaren för att sälja.'),el('div',{className:'row'},Bt('Gå till Handlaren',()=>startSellTrip(null),'gold')));return}
 const it=sellSel&&hero.bag.find(x=>x.id===sellSel);if(it){pnlB.append(itemDetail(it,[Bt(it.lk?'Låst':'Sälj det här · '+it.v+' guld',()=>{if(it.lk)return;hero.bag=hero.bag.filter(x=>x.id!==it.id);hero.gold+=it.v;sellSel=null;msg('+'+it.v+' guld');snd('coin');dirty=1;renderPnl()},'gold')]))}
 pnlB.append(H3('Sälj allt av en sort'),Pp('Utrustade, låsta och odödliga föremål och husdjur säljs aldrig.','small'));
 pnlB.append(el('div',{className:'list'},...[0,1,2,3,4].map(r=>{const L=hero.bag.filter(x=>x.r===r&&x.s!=='pet'&&!x.imm&&!x.lk),sum=L.reduce((a,b)=>a+b.v,0),k='r'+r;return LI('Alla '+RAR[r].n.toLowerCase()+' ('+L.length+')',sum+' guld',RAR[r].c,Bt(sellAsk===k?'Säker?':'Sälj alla',()=>{if(r>=2&&sellAsk!==k){sellAsk=k;renderPnl();return}sellAsk='';hero.bag=hero.bag.filter(x=>!L.includes(x));hero.gold+=sum;msg('+'+sum+' guld');snd('coin');dirty=1;renderPnl()},sellAsk===k?'red':'',!L.length))})));
 pnlB.append(H3('Väska'),bagGrid(x=>{sellSel=x.id}))};
/* ---------- maps ---------- */
const WMAP={stad:[.5,.52],aska:[.28,.62],frost:[.72,.66],helv:[.26,.3],trask:[.1,.2],oken:[.18,.82],sjunken:[.5,.9],himmel:[.86,.86],vulkan:[.95,.64],borg:[.93,.42],raid:[.74,.3],bg:[.5,.15],dung1:[.32,.78]};
const WLINK=[['stad','aska'],['stad','frost'],['stad','helv'],['stad','raid'],['aska','frost'],['frost','helv'],['helv','trask'],['trask','oken'],['oken','sjunken'],['sjunken','himmel'],['himmel','vulkan'],['vulkan','borg'],['aska','dung1'],['stad','bg']];
let mapTab='zon';
function partyPos(){const out=[];if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);out.push({n:x.n,q})}return out}
PANELS.map=T2=>{T2.textContent='Karta';pnlB.append(tabs(mapTab,[['zon',ZN[Z.z]||'Zonen'],['varld','Världen'],['wp','Waypoints']],k=>mapTab=k));
 if(mapTab==='wp'){PANELS.wp(T2);T2.textContent='Karta';return}
 const c=el('canvas',{width:560,height:560,style:'width:100%;max-width:440px;aspect-ratio:1;display:block;margin:0 auto;border-radius:10px;border:1px solid #6b5230;background:#0b0809'}),x=c.getContext('2d');pnlB.append(c);const pp=partyPos();
 if(mapTab==='zon'){const N=Z.N,k=560/N;x.imageSmoothingEnabled=false;x.drawImage(Z.mm,0,0,560,560);const dot=(px,py,col,r,label)=>{x.fillStyle=col;x.beginPath();x.arc(px/T*k,py/T*k,r,0,7);x.fill();x.strokeStyle='#000';x.lineWidth=2;x.stroke();if(label){x.font='700 15px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText(label,px/T*k,py/T*k-r-4);x.fillStyle=col;x.fillText(label,px/T*k,py/T*k-r-4)}};
  for(const p of Z.portals)dot(p.x,p.y,PCOL[p.to]||'#fff',7,ZN[p.to]);for(const s2 of Z.st)dot(s2.x,s2.y,'#f2d04a',5);for(const w of Z.wps)dot(w.x,w.y,'#5ab0ff',5);if(Z.mon)dot(Z.mon.x,Z.mon.y,'#ffd34d',7,'Monumentet');
  for(const m of pp)if(m.q&&m.q.z===Z.z)dot(m.q.x,m.q.y,'#8fd0ff',8,m.n);dot(P.x,P.y,'#ffffff',9,'Du');
  pnlB.append(Pp(pp.length?'Gruppmedlemmar i andra zoner: '+(pp.filter(m=>!m.q||m.q.z!==Z.z).map(m=>m.n+' ('+(m.q?ZN[m.q.z]||'okänd':'offline')+')').join(', ')||'inga'):'Du är inte i en grupp. Gruppmedlemmar syns som blå prickar.','small','margin-top:6px'))}
 else{x.fillStyle='#1a1214';x.fillRect(0,0,560,560);x.strokeStyle='#6b5230';x.lineWidth=3;for(const [a,b] of WLINK){const A=WMAP[a],B=WMAP[b];x.beginPath();x.moveTo(A[0]*560,A[1]*560);x.lineTo(B[0]*560,B[1]*560);x.stroke()}
  const here=isDung(Z.z)?'dung1':Z.z.startsWith('hus:')||Z.z==='ghall'||Z.z.startsWith('hem:')?'stad':Z.z;
  for(const z in WMAP){const [u,v]=WMAP[z];x.fillStyle=PCOL[z]||'#c8a070';x.beginPath();x.arc(u*560,v*560,z===here?20:14,0,7);x.fill();x.strokeStyle=z===here?'#fff':'#000';x.lineWidth=z===here?4:2;x.stroke();x.font='800 16px Cinzel,serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#000';const nm=z==='dung1'?'Valvets djup':ZN[z];x.strokeText(nm,u*560,v*560+36);x.fillStyle='#f3ead8';x.fillText(nm,u*560,v*560+36)}
  const byZ={};for(const m of pp){if(!m.q)continue;let z=m.q.z;if(isDung(z))z='dung1';if(z.startsWith('hus:')||z==='ghall'||String(z).startsWith('hem:'))z='stad';(byZ[z]=byZ[z]||[]).push(m.n)}byZ[here]=['Du',...(byZ[here]||[])];
  for(const z in byZ){const w=WMAP[z];if(!w)continue;byZ[z].forEach((n,i)=>{x.font='700 14px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#000';const yy=w[1]*560-26-i*17;x.strokeText(n,w[0]*560,yy);x.fillStyle=n==='Du'?'#ffffff':'#8fd0ff';x.fillText(n,w[0]*560,yy)})}}};
/* ---------- PvP monument ---------- */
const pvpWeek=()=>hero&&hero.pvw&&hero.pvw.w===weekKey()?hero.pvw.k:0;
function monLoad(){if(performance.now()-monT<60000&&MON)return;monT=performance.now();let best=null;const loc=[];if(hero)loc.push({n:hero.name,pw:pvpWeek(),l:hero.lvl});for(const q of peers.values())loc.push({n:q.n,pw:0,l:q.l});
 const fall=()=>{const k=loc.filter(a=>a.pw>0).sort((a,b)=>b.pw-a.pw)[0];MON=k?{n:k.n,v:k.pw,pv:1}:(()=>{const t=loc.sort((a,b)=>b.l-a.l)[0];return t?{n:t.n,v:t.l,pv:0}:null})()};fall();
 if(!db)return;db.collection('top').orderBy('pw','desc').limit(25).get().then(s=>{const wk=weekKey();const L=s.docs.map(d=>d.data()||{}).filter(v=>v.pwk===wk&&num(v.pw)>0);if(L.length){MON={n:clean(L[0].n).slice(0,16),v:num(L[0].pw)|0,pv:1};return}return db.collection('top').orderBy('l','desc').limit(1).get().then(s2=>{const v=s2.docs[0]&&s2.docs[0].data();if(v&&!(MON&&MON.pv))MON={n:clean(v.n).slice(0,16),v:Math.floor(num(v.l)),pv:0}})}).catch(()=>{})}
function drawMonument(m,tm){g.save();g.translate(m.x,m.y);g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,6,70,20,0,0,7);g.fill();
 const st=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y,w,3)};st(-66,-12,132,18,'#8a8478');st(-56,-30,112,20,'#a09a8c');st(-48,-96,96,68,'#b8b2a4');g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-48,-96,26,68);
 g.fillStyle='#d9a441';g.fillRect(-42,-90,84,54);g.fillStyle='#6b4a1a';g.fillRect(-39,-87,78,48);g.fillStyle='#e8c070';g.fillRect(-38,-86,76,46);g.textAlign='center';g.fillStyle='#3a2414';g.font='800 8px Cinzel,serif';g.fillText('MÄSTARE',0,-76);
 if(MON){let fs3=13;g.font='800 '+fs3+'px Cinzel,serif';while(g.measureText(MON.n).width>72&&fs3>8){fs3--;g.font='800 '+fs3+'px Cinzel,serif'}g.fillStyle='#5a0a14';g.fillText(MON.n,0,-61);g.font='700 7px sans-serif';g.fillStyle='#3a2414';g.fillText(MON.pv?MON.v+' PvP-segrar i veckan':'Högst nivå: '+MON.v,0,-48)}
 g.save();g.translate(0,-96);const s2=1.9;g.scale(s2,s2);const gc='#c9c2b0',gd='#8a8478';g.fillStyle=gd;g.fillRect(-7,-14,5,14);g.fillRect(2,-14,5,14);g.beginPath();g.moveTo(-9,-36);g.lineTo(9,-36);g.lineTo(7,-14);g.lineTo(-7,-14);g.closePath();g.fillStyle=gc;g.fill();g.fillStyle=gd;g.fillRect(-9,-36,6,22);
 g.beginPath();g.ellipse(-10,-35,6,4,0,Math.PI,0);g.ellipse(10,-35,6,4,0,Math.PI,0);g.fillStyle=gc;g.fill();g.beginPath();g.arc(0,-43,7,0,7);g.fill();g.fillStyle=gd;g.fillRect(-7,-46,14,3);
 g.strokeStyle=gc;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(9,-34);g.lineTo(14,-50);g.stroke();g.lineWidth=3;g.strokeStyle='#e8e2d4';g.beginPath();g.moveTo(14,-48);g.lineTo(17,-86);g.stroke();g.strokeStyle='#d9a441';g.lineWidth=3;g.beginPath();g.moveTo(9,-50);g.lineTo(20,-48);g.stroke();
 g.strokeStyle=gc;g.lineWidth=4;g.beginPath();g.moveTo(-9,-34);g.lineTo(-16,-22);g.stroke();g.fillStyle=gd;g.beginPath();g.moveTo(-22,-30);g.lineTo(-12,-30);g.lineTo(-13,-14);g.lineTo(-17,-10);g.lineTo(-21,-14);g.closePath();g.fill();g.restore();
 if(!SETG.lowfx){g.globalCompositeOperation='lighter';g.globalAlpha=.35+Math.sin(tm*2)*.15;g.drawImage(spr('#ffd34d'),-60,-260,120,140);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.restore()}
/* ---------- epic city decor ---------- */
function drawCityDecor(d,tm){g.save();g.translate(d.x,d.y);
 if(d.k==='staty'){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,4,22,7,0,0,7);g.fill();g.fillStyle='#8a8478';g.fillRect(-16,-10,32,14);g.fillStyle='#a8a294';g.fillRect(-12,-40,24,32);g.fillStyle='#d9a441';g.fillRect(-12,-24,24,3);
  g.translate(0,-40);g.fillStyle='#c9c2b0';g.fillRect(-5,-12,4,12);g.fillRect(1,-12,4,12);g.beginPath();g.moveTo(-7,-30);g.lineTo(7,-30);g.lineTo(5,-12);g.lineTo(-5,-12);g.fill();g.beginPath();g.arc(0,-35,5.5,0,7);g.fill();g.fillRect(-12,-30,4,14);g.fillRect(8,-30,4,10);g.strokeStyle='#e8e2d4';g.lineWidth=2.4;g.beginPath();g.moveTo(10,-20);g.lineTo(10,8);g.stroke();g.fillStyle='#8a8478';g.beginPath();g.moveTo(-15,-28);g.lineTo(-7,-28);g.lineTo(-8,-14);g.lineTo(-11,-11);g.lineTo(-14,-14);g.fill()}
 else if(d.k==='blomster'){g.fillStyle='#6a5a48';g.fillRect(-18,-6,36,10);g.fillStyle='#2f5a2a';g.fillRect(-16,-10,32,6);const cs=['#ff6a8a','#ffd34d','#9fb8ff','#ffffff'];for(let i=0;i<8;i++){g.fillStyle=cs[(i+(d.ph|0))%4];g.beginPath();g.arc(-13+i*3.8,-10+Math.sin(i*1.7)*2,2,0,7);g.fill()}}
 else if(d.k==='baner'){const w=Math.sin(tm*2+d.ph)*1.5;g.fillStyle='#3a2a1e';g.fillRect(-1,-44,2,4);g.fillStyle='#1f3f8a';g.beginPath();g.moveTo(-7,-42);g.lineTo(7,-42);g.lineTo(7+w*.3,-18);g.lineTo(0+w,-23);g.lineTo(-7+w*.3,-18);g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=1.2;g.stroke();g.fillStyle='#d9a441';g.beginPath();g.moveTo(0,-37);g.lineTo(2.2,-32);g.lineTo(0,-27);g.lineTo(-2.2,-32);g.closePath();g.fill();g.fillRect(-.6,-37,1.2,10)}
 g.restore()}
function drawHallDecor(tm){if(Z.z!=='ghall')return;const up=gData&&gData.up||{},gc=hero&&hero.guild?['#b3122a','#2d4aa8','#3f8f4f','#d9a441','#7a3ab0'][hash(hero.guild.id)%5]:'#5a4a3e';
 for(const x of [5,8,12,15]){g.fillStyle=gc;const bx=x*T,by=4*T-30;g.beginPath();g.moveTo(bx-12,by);g.lineTo(bx+12,by);g.lineTo(bx+12,by+50);g.lineTo(bx,by+40);g.lineTo(bx-12,by+50);g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=2;g.stroke();if(up.ban){g.fillStyle='#d9a441';g.beginPath();g.moveTo(bx,by+10);g.lineTo(bx+6,by+20);g.lineTo(bx,by+30);g.lineTo(bx-6,by+20);g.fill()}}
 if(hero&&hero.guild)tag(10*T,3*T+6,'<'+hero.guild.n+'>','#f3d9a0',null,'800 18px Cinzel,serif');
 if(up.alt){const x=4.5*T,y=6*T;g.fillStyle='#5a5a66';g.fillRect(x-16,y-10,32,18);g.fillStyle='#ffd34d';g.globalCompositeOperation='lighter';g.globalAlpha=.5+Math.sin(tm*3)*.2;g.drawImage(spr('#ffd34d'),x-30,y-50,60,60);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(up.kalla){const x=10*T,y=9.5*T;g.fillStyle='#6a6a76';g.beginPath();g.ellipse(x,y,34,14,0,0,7);g.fill();g.fillStyle='#3a8ac8';g.beginPath();g.ellipse(x,y-2,28,10,0,0,7);g.fill();g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(spr('#7fd0ff'),x-40,y-40,80,60);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
function drawHomeDecor(tm){if(!Z.z.startsWith('hem:'))return;let i=0;for(const t of TROPH){if(!t[2](hero))continue;const x=(4+i*2.4)*T,y=4*T-6;i++;g.fillStyle='#4a3a2e';g.fillRect(x-12,y-6,24,10);g.fillStyle=t[3];g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(spr(t[3]),x-22,y-44,44,44);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle=t[3];g.beginPath();g.moveTo(x-7,y-6);g.lineTo(x,y-26);g.lineTo(x+7,y-6);g.closePath();g.fill()}}
/* ---------- 17 music ---------- */
const THEME={stad:{bpm:84,root:57,sc:[0,2,4,5,7,9,11],prog:[0,5,3,4]},aska:{bpm:76,root:52,sc:[0,2,3,5,7,8,10],prog:[0,5,3,6]},frost:{bpm:70,root:54,sc:[0,2,3,5,7,8,10],prog:[0,3,5,4]},helv:{bpm:96,root:50,sc:[0,1,3,5,7,8,10],prog:[0,1,5,1]},trask:{bpm:72,root:51,sc:[0,2,3,5,7,8,10],prog:[0,6,5,6]},oken:{bpm:88,root:53,sc:[0,1,4,5,7,8,10],prog:[0,1,0,6]},sjunken:{bpm:66,root:55,sc:[0,2,3,5,7,9,10],prog:[0,3,4,3]},himmel:{bpm:80,root:60,sc:[0,2,4,6,7,9,11],prog:[0,4,5,3]},vulkan:{bpm:96,root:45,sc:[0,1,3,5,7,8,10],prog:[0,5,1,0]},borg:{bpm:70,root:52,sc:[0,2,3,5,7,8,10],prog:[0,3,4,0]},raid:{bpm:120,root:48,sc:[0,1,3,5,6,8,10],prog:[0,1,0,6]},dung:{bpm:70,root:48,sc:[0,1,3,5,7,8,10],prog:[0,5,1,0]},bg:{bpm:110,root:50,sc:[0,2,3,5,7,8,10],prog:[0,5,6,4]},hus:{bpm:78,root:57,sc:[0,2,4,5,7,9,11],prog:[0,3,4,0]}};
const SEQ={next:0,step:0};let NOISE=null;
function noiseBuf(){if(NOISE||!AC)return NOISE;const b=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NOISE=b}
function mnote(f,t,du,v,type,dest){const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+Math.min(.08,du*.3));gn.gain.exponentialRampToValueAtTime(.0005,t+du);o.connect(gn).connect(dest);o.start(t);o.stop(t+du+.05)}
function mnoise(t,du,v,fq,type,dest){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=noiseBuf();f.type=type;f.frequency.value=fq;gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0005,t+du);s.connect(f).connect(gn).connect(dest);s.start(t);s.stop(t+du+.02)}
const midi=m=>440*2**((m-69)/12);
function musicTick(){if(!AC||!SETG.mus||!Z)return;if(!musGain)music();const key=Z.inside?'hus':isDung(Z.z)?'dung':Z.z,th=THEME[key]||THEME.aska;
 const combat=mobs.some(m=>m.aggro&&!m.dead)||(Z.z==='raid'&&!BM.dead)||invOn(),boss=(Z.z==='raid'&&!BM.dead)||mobs.some(m=>(m.boss||m.wb)&&m.aggro&&!m.dead),bpm=th.bpm*(boss?1.2:combat?1.08:1),six=60/bpm/4,now=AC.currentTime;
 if(SEQ.next<now)SEQ.next=now+.05;try{while(SEQ.next<now+.5){const st=SEQ.step,t=SEQ.next,bar=Math.floor(st/16)%4,pos=st%16,dg=th.prog[bar],ch=[0,2,4].map(i=>{const d=dg+i;return th.root+th.sc[d%7]+12*Math.floor(d/7)});
  if(pos===0)for(const n of ch)mnote(midi(n),t,six*16,.05,'triangle',musGain);
  if(pos===0||pos===8||(combat&&(pos===6||pos===14)))mnote(midi(ch[0]-12),t,six*3,.12,'sine',musGain);
  if(pos%2===0&&(combat||pos%4===0))mnote(midi(ch[(pos/2)%3]+12),t,six*2.2,.035,'triangle',musGain);
  if(combat){if(pos===0||pos===8||(boss&&(pos===4||pos===12))){const o=AC.createOscillator(),gn=AC.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);gn.gain.setValueAtTime(.25,t);gn.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(gn).connect(musGain);o.start(t);o.stop(t+.22)}
   if(pos%2===1)mnoise(t,.04,.04,7000,'highpass',musGain);if(boss&&(pos===4||pos===12))mnoise(t,.14,.12,1800,'bandpass',musGain)}
  SEQ.step++;SEQ.next+=six}}catch(e){}}
function stepSnd(){if(!AC||!SETG.sfx||!Z)return;try{const snow=Z.z==='frost'||weather()&&weather().k==='sno';mnoise(AC.currentTime,.06,.035,snow?2400:900,snow?'highpass':'lowpass',AC.destination)}catch(e){}}
/* ---------- 18 cinematics ---------- */
function startCin(name,text,x,y,dur){CIN={name,text:String(text||''),x,y,t:dur||3.5,m:dur||3.5,e:0}}
function cinCam(){if(!CIN)return{x:P.x,y:P.y};const k=CIN.e*CIN.e*(3-2*CIN.e);return{x:P.x+(CIN.x-P.x)*k,y:P.y+(CIN.y-P.y)*k}}
const BOSSL=['De döda vaktar sina hemligheter. Vänd om!','Er värme ska frysa till is.','Era själar smakar ljuvligt…','Jag är slutet. Böj er för Ärkedemonen!'];
/* ---------- 19 tutorial ---------- */
const TUT=['Dra med vänster tumme för att gå (dator: WASD)','Tryck på den röda knappen för att anfalla (dator: mellanslag)','Öppna väskan uppe till höger','Prata med Ärkemagikern Ilvara vid torget','Gå genom den orange portalen till Glödängarna','Döda 3 monster'];
let tutB={d:0,s:0,k:0};
function tutTick(dt){const t=hero.tut;const box=$('#tut');if(t==null||t>=TUT.length||PHOTO){if(!box.hidden)box.hidden=true;return}if(box.hidden)box.hidden=false;if(tutB.cls!==t){tutB.cls=t;$('#tutT').textContent=TUT[t];for(const id of ['#bAtk','#bBag'])$(id).classList.toggle('pulse',(t===1&&id==='#bAtk')||(t===2&&id==='#bBag'))}
 let done=false;if(t===0){tutB.d+=Math.hypot(P.x-(tutB.px||P.x),P.y-(tutB.py||P.y));tutB.px=P.x;tutB.py=P.y;done=tutB.d>260}else if(t===1){if(tutB.s0==null)tutB.s0=P.swc;done=P.swc-tutB.s0>=3}else if(t===2)done=pnlK==='inv';else if(t===3)done=pnlK==='story';else if(t===4)done=Z.z==='aska';else{if(tutB.k0==null)tutB.k0=hero.kills;done=hero.kills-tutB.k0>=3}
 if(done){hero.tut++;tutB={d:0};snd('coin');if(hero.tut>=TUT.length){hero.gold+=100;hero.pots+=3;msg('Guiden klar! +100 guld och 3 läkedrycker');for(const id of ['#bAtk','#bBag'])$(id).classList.remove('pulse')}dirty=1}}
function tutTarget(){const t=hero&&hero.tut;if(t===3&&Z.z==='stad')return Z.st.find(s=>s.k==='story');if(t===4&&Z.z==='stad')return Z.portals.find(p=>p.to==='aska');return null}
/* ---------- 20 gamepad + offline ---------- */
let padPrev=[],padJoy=false,padIdx=-1,padSeen=null,padAtk=false;
function padPick(){let best=null,bi=-1;try{const L=navigator.getGamepads?navigator.getGamepads():[];
 /* ta den kontroll som används just nu, inte bara index 0: på iOS kan flera enheter vara anslutna
    (t.ex. en Bluetooth-kontroll på bordet) och Backbone kan ligga på ett annat index.
    Normalisera buttons/axes här också (v138-härdningen): Safari kan exponera en gamepad vars
    buttons/axes saknas eller inte är arrayer — .some()/.map() på dem kastade tidigare och dödade update() */
 for(let i=0;i<L.length;i++){const p=L[i];if(!p||!p.connected)continue;const BT=Array.isArray(p.buttons)?p.buttons:[],AX=Array.isArray(p.axes)?p.axes:[];
  const act=BT.some(x=>x&&x.pressed)||Math.hypot(AX[0]||0,AX[1]||0)>.3||Math.hypot(AX[2]||0,AX[3]||0)>.3;
  if(act){best=p;bi=i;break}if(bi<0){best=p;bi=i}}}catch(e){}
 if(best&&bi!==padIdx){padIdx=bi;padPrev=Array.isArray(best.buttons)?best.buttons.map(x=>!!(x&&x.pressed)):[];
  /* knapp 0 (anfall, nivåstyrd) får inte snapshotsas som nedtryckt: annars sväljs det knapptryck som
     väckte kontrollen och hållen A ger ingen attack förrän man släpper och trycker igen.
     Kantstyrda knappar (B/X/Y/…) snapshotsas däremot som vanligt — annars ger ett byte av kontroll
     spökutlösningar av förmågor som råkar hållas in på den nya kontrollen. */
  if(padPrev.length)padPrev[0]=false}return best}
/* nollställ kontrollens tillstånd (vid frånkoppling, flikbyte eller när ingen kontroll finns):
   annars kan gubben fortsätta gå eller anfalla med en knapp som inte längre är nedtryckt */
function padClear(){if(typeof padAimCancel==='function')padAimCancel();if(padJoy){joy=null;padJoy=false}if(padAtk){atkHeld=0;padAtk=false}if(typeof reelHeld!=='undefined')reelHeld=false;padPrev=[];padIdx=-1}
/* ---------- siktbara förmågor med handkontroll: håll in knappen, sikta med höger spak, släpp för att kasta ---------- */
/* höger spak som siktvektor (samma konvention som touch-drag i js/6-v5.js: riktning * andel av räckvidden,
   fullt utslag = full räckvidd; under dödzonen .35 = inget utslag — målet blir då rakt framåt på full räckvidd) */
let padAimVecV=null,padAimHeldV=false;
function padAimVec(){return padAimVecV}
function padAimHeld(){return padAimHeldV}
/* siktets båge/cirkel ritas på 2D-canvasen som i 3D ligger under iframen och inte syns — i 3D kastas
   siktbara förmågor som förut (direkt framåt) i stället för att hamna i ett osynligt siktläge */
function padAim3d(){try{if(document.body&&document.body.classList.contains('stad3d'))return true;if(typeof zone3dOn==='function'&&zone3dOn())return true;if(typeof D3==='function'&&D3().vis)return true}catch(e){}return false}
/* får den här förmågan siktas just nu? Samma villkor som useAb ger felmeddelande för — då ska trycket
   i stället gå direkt till useAb så spelaren får beskedet (inte nog med mana / fel nivå / tystad) */
function padAimOk(i){if(typeof abList!=='function')return false;const ab=abList()[i];if(!ab||!(ab.aim||ab.aimT||ab.cone)||ab.lockMsg)return false;if(!hero||hero.lvl<ab.lvl)return false;
 if(P&&(P.dead>0||P.leap||(P.acd&&P.acd[i]>0)||(P.db&&(P.db.silence||P.db.freeze||P.db.stun))))return false;if(P&&typeof P.mp==='number'&&P.mp<ab.mp)return false;return true}
function padAimStart(slot,btn){if(AIM&&!AIM.pad)return false;/* touch drar redan ett sikte: låt det vara, knappen kastar direkt nedan */
 AIM={i:slot,btn:btn,pad:1,v:null,dragging:1,t:null};const b=typeof $==='function'?$('#bA'+slot):null;if(b)b.classList.add('aiming');return true}
function padAimCancel(){if(!AIM||!AIM.pad)return;const s=AIM.i;AIM=null;padAimHeldV=false;const b=typeof $==='function'?$('#bA'+s):null;if(b)b.classList.remove('aiming');const ba=typeof $==='function'?$('#bAtk'):null;if(ba)ba.classList.remove('aiming')}
function padAimFinish(){if(!AIM||!AIM.pad)return;const a=AIM;AIM=null;padAimHeldV=false;const b=typeof $==='function'?$('#bA'+a.i):null;if(b)b.classList.remove('aiming');const ba=typeof $==='function'?$('#bAtk'):null;if(ba)ba.classList.remove('aiming');
 if(a.atk){if(typeof atkAimFire==='function')atkAimFire(a);return}
 const ab=typeof abList==='function'?abList()[a.i]:null;if(!ab)return;/* ingen siktvektor just nu (spaken centrerad): ta senaste siktriktningen (a.lv) — aldrig P.face, som kan ha svängt till gångriktning/närmaste fiende sedan siktet började */
 const v=a.v||a.lv,t=v?clampAim(ab,P.x+v.x*ab.range,P.y+v.y*ab.range):aimHome(ab);useAb(a.i,t)}
function padPoll(){const gp=padPick();if(gp&&(!padSeen||padSeen.id!==gp.id||padSeen.idx!==padIdx))padSeen={id:gp.id||'Handkontroll',map:gp.mapping||'',idx:padIdx};
 if(!gp){padClear();return}if(!hero)return;
 /* vissa kontroller (t.ex. Backbone i Safari) saknar knappar/axlar som vanliga arrayer — normalisera så ett udda gamepad-objekt aldrig kastar och dödar update() */
 const BT=Array.isArray(gp.buttons)?gp.buttons:[],AX=Array.isArray(gp.axes)?gp.axes:[];
 /* Kronstad i 3D äger rörelse+anfall (js/14-stad3d.js): mata inte 2D-lagrets joy/atkHeld där, P parkeras om av sync() var 50:e ms */
 const stad3d=typeof D3==='function'&&D3().vis;
 const ax=AX[0]||0,ay=AX[1]||0,m=Math.hypot(ax,ay);if(m>.2){if(!stad3d){joy={id:'pad',ox:0,oy:0,dx:ax*56,dy:ay*56};padJoy=true}else if(padJoy){joy=null;padJoy=false}}else if(padJoy){joy=null;padJoy=false}
 const b=i=>!!(BT[i]&&BT[i].pressed),edge=i=>b(i)&&!padPrev[i];
 /* höger spak: spara siktvektorn till v5Update (AIM.v) — spaken sätter annars bara P.face (js/10-v11.js) */
 {const rx=AX[2]||0,ry=AX[3]||0,rm=Math.hypot(rx,ry);padAimVecV=rm>.35?{x:rx/rm*Math.min(1,rm),y:ry/rm*Math.min(1,rm)}:null}
 if(b(0)!==!!padPrev[0]){if(b(0)){if(typeof FG!=='undefined'&&FG&&!(typeof hrKickAvail==='function'&&hrKickAvail())){reelHeld=true;padAtk=false}else if(typeof atkPress==='function'&&atkPress())padAtk=false;else if(typeof atkPadAimStart==='function'&&atkPadAimStart())padAtk=false;else{atkHeld=stad3d?0:1;padAtk=!stad3d}}else{atkHeld=0;padAtk=false;if(typeof reelHeld!=='undefined')reelHeld=false;if(AIM&&AIM.pad&&AIM.atk)padAimFinish()}}
 /* B avbryter ett pågående siktläge i stället för att rulla */
 if(edge(1)){if(AIM&&AIM.pad)padAimCancel();else roll()}
 /* andra diskreta knappar mitt i ett siktläge avbryter det utan att kasta (menyn/riddjur/dryck/rasförmåga);
    A (anfall, håll in) avbryter inte — som på touch kan man slå medan man siktar */
 if(AIM&&AIM.pad&&[6,8,9,12,13].some(i=>edge(i)))padAimCancel();
 /* förmågeknappar (X/Y/LB/RB/RT = plats 0–4): siktbar förmåga = håll in för att sikta, släpp för att kasta */
 for(const [btn,slot] of [[2,0],[3,1],[4,2],[5,3],[7,4]]){
  if(edge(btn)){
   if(AIM&&AIM.pad&&AIM.i!==slot)padAimCancel();/* annan knapp mitt i siktet: avbryt utan att kasta */
   if(padAimOk(slot)&&!padAim3d())padAimStart(slot,btn);else useAb(slot);
  }else if(!b(btn)&&padPrev[btn]&&AIM&&AIM.pad&&AIM.i===slot&&AIM.btn===btn){
   padAimFinish();
  }
 }
 if(edge(6))useRacial();if(edge(13))potion();if(edge(9))toggleInv();if(edge(8))pnlK==='map'?closePnl():openPnl('map');if(edge(12))toggleMount();
 if(AIM&&AIM.pad)padAimHeldV=!!b(AIM.btn);
 padPrev=BT.map(x=>!!(x&&x.pressed))}
addEventListener('gamepadconnected',()=>{padIdx=-1;msg('Handkontroll ansluten')});
addEventListener('gamepaddisconnected',()=>{padClear();msg('Handkontrollen kopplades från')});
addEventListener('offline',()=>msg('Offline · spelet sparas på enheten'));addEventListener('online',()=>{msg('Uppkopplad igen');if(hero)save()});
/* ---------- panels ---------- */
PANELS.login=T2=>{T2.textContent='Inloggningsbelöning';const L=hero.lg||{st:1,c:0,d:dayNum()},day=((Math.max(1,L.st)-1)%7)+1,got=L.c===dayNum();
 pnlB.append(Pp('Logga in varje dag i rad för bättre belöningar. Dag 7 ger 5 legendariska orber. Missar du en dag börjar du om.',''),el('div',{className:'grid',style:'grid-template-columns:repeat(7,minmax(0,1fr))'},...LOGR.map((r,i)=>el('div',{className:'cell'+(i+1===day?' sel':''),style:i+1<day||(i+1===day&&got)?'opacity:.45':''},el('b',{textContent:'Dag '+(i+1)}),el('small',{textContent:rewTxt(r)})))));
 pnlB.append(el('div',{className:'row'},Bt(got?'Hämtad · kom tillbaka i morgon':'Hämta dag '+day,()=>{if(got)return;L.c=dayNum();giveRew(LOGR[day-1]);msg('Dag '+day+': '+rewTxt(LOGR[day-1]));renderPnl()},'gold',got)),Pp('Du har loggat in '+L.st+' dagar i rad.','small','margin-top:8px'))};
PANELS.bp=T2=>{const b=bpEnsure(),lv=Math.min(30,Math.floor(b.xp/100));T2.textContent='Säsong '+b.s;pnlB.append(Pp('Nivå '+lv+' av 30 · '+(b.xp%100)+'/100 · Säsongen byts varje månad. Du får säsongspoäng av monster, uppdrag, dagliga uppdrag, invasioner, riftar och raidbossar.',''),bar(lv>=30?1:(b.xp%100)/100,'#7fd0ff'));
 if(!b.pr)pnlB.append(el('div',{className:'row'},Bt('Lås upp premiumbanan · 3 000 guld',()=>{if(hero.gold<3000){msg('Inte nog med guld');return}hero.gold-=3000;b.pr=1;msg('Premiumbanan är upplåst!');snd('lvl');dirty=1;renderPnl()},'gold',hero.gold<3000)));
 const rows=[];for(let i=1;i<=30;i++){const f=bpRew(i,0),p=bpRew(i,1),cf=b.cl.includes('f'+i),cp=b.cl.includes('p'+i),ok=lv>=i;
  rows.push(LI('Nivå '+i,'Gratis: '+rewTxt(f)+' · Premium: '+rewTxt(p),ok?'#7fd0ff':'#7a6a5a',Bt(cf?'✓':'Gratis',()=>{if(!ok||cf)return;b.cl.push('f'+i);giveRew(f);renderPnl()},'gold',!ok||cf),Bt(cp?'✓':'Premium',()=>{if(!ok||cp||!b.pr)return;b.cl.push('p'+i);giveRew(p);renderPnl()},'gold',!ok||cp||!b.pr)))}
 pnlB.append(el('div',{className:'list',style:'margin-top:8px'},...rows))};
PANELS.emo=T2=>{T2.textContent='Emotes';const ks=Object.keys(EMO),box=el('div',{style:'position:relative;width:260px;height:260px;margin:4px auto'});
 ks.forEach((k,i)=>{const a=i/ks.length*Math.PI*2-Math.PI/2,b=el('button',{type:'button',className:'btn',textContent:EMO[k],style:'position:absolute;width:86px;left:'+(130+Math.cos(a)*92-43)+'px;top:'+(130+Math.sin(a)*92-22)+'px'});b.onclick=()=>{emote(k);closePnl()};box.append(b)});
 const ph=el('button',{type:'button',className:'btn gold',textContent:'Fotoläge',style:'position:absolute;left:87px;top:108px;width:86px'});ph.onclick=()=>setPhoto(true);box.append(ph);pnlB.append(box,Pp('Fotoläge döljer knapparna och zoomar in. Tryck på Avsluta fotoläge för att komma tillbaka.','small','text-align:center'))};
PANELS.ghp=T2=>{T2.textContent='Klanhallen';if(!hero.guild){pnlB.append(Pp('Du behöver vara med i en klan för att gå in i klanhallen. Grunda eller gå med i en under Socialt.'));return}
 const up=gData&&gData.up||{},isO=gData&&gData.o===uid;if(Z.z!=='ghall')pnlB.append(el('div',{className:'row'},Bt('Gå in i klanhallen',()=>travel('ghall'),'gold')));
 pnlB.append(H3('Uppgraderingar · klanguld: '+(gData?gData.g:0)),el('div',{className:'list'},...Object.keys(GUP).map(k=>LI(GUP[k].n,GUP[k].d+' · '+GUP[k].c+' klanguld'+(GUP[k].lv?' · klannivå '+GUP[k].lv:''),up[k]?'#9fe39a':'',Bt(up[k]?'Byggd':'Bygg',async()=>{if(up[k]||!isO)return;if(guildLv()<(GUP[k].lv||0)){msg('Kräver klannivå '+GUP[k].lv);return}let ok=0;if(await guildMod(d=>{const g0=num(d.g);if(g0<GUP[k].c)return null;ok=1;return{g:g0-GUP[k].c,up:Object.assign({},d.up||{},{[k]:1})}})&&ok)msg(GUP[k].n+' är byggd!');else msg('Klanen har inte nog med guld')},'gold',!!up[k]||!isO)))));
 if(!isO)pnlB.append(Pp('Bara klanledaren kan bygga. Alla kan sätta in guld i klanbanken under Socialt.','small','margin-top:8px'))};
PANELS.homep=T2=>{T2.textContent='Hemporten';pnlB.append(Pp('Ditt eget hus. Möblera det hos Snickaren och samla troféer från stora segrar.',''),el('div',{className:'row'},Bt('Gå hem',()=>travel('hem:'+hero.id),'gold')))};
PANELS.homeshop=T2=>{T2.textContent='Snickaren';hero.home=hero.home||[];pnlB.append(el('div',{className:'list'},...Object.keys(HOMEF).map(k=>{const f=HOMEF[k],own=hero.home.includes(k);return LI(f[5],own?'Står i ditt hem':f[4]+' guld','',Bt(own?'Köpt':'Köp',()=>{if(own||hero.gold<f[4])return;hero.gold-=f[4];hero.home.push(k);delete ZONES['hem:'+hero.id];const x=P.x,y=P.y;travel('hem:'+hero.id,{x,y});openPnl('homeshop');msg(f[5]+' är på plats');dirty=1},'gold',own||hero.gold<f[4]))})));
 pnlB.append(H3('Troféer'),el('div',{className:'list'},...TROPH.map(t=>LI(t[1],t[2](hero)?'I ditt hem':'Ännu inte förtjänad',t[2](hero)?t[3]:'#7a6a5a'))))};
const _dm=PANELS.dmaster;PANELS.dmaster=T2=>{_dm(T2);const lv=hero.riftLv||1;pnlB.append(H3('Riftar'),el('div',{className:'list'},LI('Rift '+lv,'Oändlig dungeon. Döda monster tills Riftväktaren dyker upp och fäll den inom 10 minuter. Klarar du det snabbt hoppar du upp två nivåer. Bästa: '+(hero.riftBest||0)+'.','#c45cff',Bt('Öppna rift',()=>{P.dm={lvl:lv,aff:'',t0:Date.now(),lim:600000,rift:1,k:0,need:40};travel('dung1',{keepDm:1});msg('Rift '+lv+' · 10 minuter')},'gold'))))};
const _board=PANELS.board;PANELS.board=T2=>{_board(T2);pnlB.prepend(el('div',{className:'row',style:'margin-top:0;margin-bottom:6px'},Bt('Inloggningsbelöning',()=>openPnl('login'),'gold'),Bt('Säsongsbana',()=>openPnl('bp'),'gold')))};
function pStil6(){hero.wsk=hero.wsk||[];if(!hero.wing)return;const cur=hero.wingHide?0:(hero.wingV&&hero.wingV<=hero.wing?hero.wingV:hero.wing);
 stPick('Vingar',[{k:0,n:'Dolda',c:'#a89c88'},...Array.from({length:hero.wing},(_,i)=>({k:i+1,n:'Nivå '+(i+1),c:'#ffb02a',s:i+1===hero.wing?'Högsta':''}))],cur,v=>{if(!v){hero.wingHide=true}else{hero.wingHide=false;hero.wingV=v===hero.wing?0:v}LKF=lkFull()},0,0);
 const ok=Object.keys(WSK).filter(k=>WSK[k].ok(hero));stPick('Vingskin',ok.map(k=>({k,n:WSK[k].n,c:(WPAL[k]||WPAL.demon).mid})),hero.ws||'demon',v=>{hero.ws=v;LKF=lkFull()},Object.keys(WSK).length,ok.length)}
function pMountUp(){const l=hero.mtl|0;pnlB.append(H3('Riddjur · nivå '+l+' av 10'),Pp('Välj eld- eller molnriddjur under Stil. Varje nivå ger +6 % fart och ett starkare sken. Priset stiger lite för varje nivå.','small'));if(l<10){const c={orb:MTLC[l]};pnlB.append(LI('Förstärk riddjuret till nivå '+(l+1),costTxt(c),'#7fd0ff',Bt('Förstärk',()=>{if(!canPay(c))return;pay(c);hero.mtl=l+1;msg('Riddjuret är nu nivå '+(l+1));snd('lvl');dirty=1;renderPnl()},'gold',!canPay(c))))}}
/* ---------- per-frame ---------- */
function v6Update(dt,now){
 P.rollCd=(P.rollCd||0)-dt;if(P.roll){const r=P.roll;r.t+=dt;const k=1-r.t/r.m;move(P,Math.cos(r.a)*(r.sp||440)*Math.max(.25,k)*dt,Math.sin(r.a)*(r.sp||440)*Math.max(.25,k)*dt);if(Math.random()<.5&&!SETG.lowfx)fxAdd({k:'dust',x:P.x,y:P.y+2,t:.45,m:.45});if(r.t>=r.m)P.roll=null}
 if(rollImm()){delete P.db.slow;delete P.db.freeze}
 {const ax=$('#autoX');if(ax.hidden!==!P.auto)ax.hidden=!P.auto}
 if(CIN){CIN.t-=dt;CIN.e=CIN.t>.7?Math.min(1,CIN.e+dt*1.6):Math.max(0,CIN.e-dt*1.6);if(CIN.t<=0)CIN=null}const cs=$('#cinSkip');if(cs&&cs.hidden!==!CIN)cs.hidden=!CIN;
 for(const s of SHD){s.t-=dt;if(s.t<=0&&!s.m.dead){fxAdd({k:'puff',x:s.m.x-20,y:s.m.y,c:'#7a4ab8',t:.4,m:.4},{k:'beam',x1:s.m.x-26,y1:s.m.y-26,x2:s.m.x,y2:s.m.y-14,c:'#b47cff',t:.2,m:.2});hitMob(s.m,s.d,{leg:1,nocrit:1})}}SHD=SHD.filter(s=>s.t>0&&!s.m.dead);
 /* v213 · eldspår borttaget: items lämnar inget eldspår längre — varken eld-fx eller spårskada */
 for(const z of GZ){z.t-=dt;z.tk-=dt;if(!SETG.lowfx)emit(z.x+(Math.random()-.5)*z.r*1.6,z.y-60-Math.random()*40,2,{e:z.e,sp:30,life:.6,size:6,up:-160,g:200});if(z.tk<=0){z.tk=.5;for(const m of sphMobs(z.x,z.y,z.r))if(!m.dead&&Math.hypot(m.x-z.x,m.y-z.y)<z.r+m.r&&losClear(z.x,z.y,m.x,m.y)){hitMob(m,z.D,{nocrit:1});if(z.deb&&!m.dead)applyDeb(m,z.deb,1.5,0)}for(const q of sphPeers(z.x,z.y,z.r))if(enemyPeer(q)&&Math.hypot(q.x-z.x,q.y-z.y)<z.r&&losClear(z.x,z.y,q.x,q.y))pvpHit(q,z.D)}}GZ=GZ.filter(z=>z.t>0);
 for(const m of mobs){if(!m.af||m.dead)continue;if(m.af==='tele'&&m.aggro){m.tt-=dt;if(m.tt<=0){m.tt=5;for(let i=0;i<10;i++){const a=Math.random()*6.28,x=P.x+Math.cos(a)*70,y=P.y+Math.sin(a)*70;if(!blocked(x,y,m.r)){fxAdd({k:'puff',x:m.x,y:m.y,c:'#c45cff',t:.5,m:.5});m.x=x;m.y=y;fxAdd({k:'puff',x,y,c:'#c45cff',t:.5,m:.5});break}}}}
  if(m.af==='frys'&&m.lunge>.15&&!m.fzc&&Math.hypot(m.x-P.x,m.y-P.y)<m.r+P.r+14){m.fzc=1;if(Math.random()<.35)applyPDeb('freeze')}if(m.lunge<=0)m.fzc=0}
 if(P.dm&&P.dm.rift&&!P.dm.gd&&!P.dm.done&&isDung(Z.z)){riftT-=dt;if(riftT<=0&&mobs.length<16){riftT=1.1;const ts=ZMOB[Z.z]||[0,1,2];for(let i=0;i<8;i++){const a=Math.random()*6.28,r=260+Math.random()*140,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(blocked(x,y,20)||safeAt(x,y))continue;const m=mkMobFrom(ts[Math.random()*ts.length|0],dungLv(),x,y,{local:1,el:Math.random()<.08});mobs.push(m);break}}}
 if(evOn()&&EV.k!==evKey()){EV={k:evKey(),kills:0,boss:0,done:0}}if(evOn()&&evWarned!==evKey()&&hero){evWarned=evKey();msg('Demoner invaderar '+ZN[evZone()]+'!');try{addChat('a','System','⚔️ Demoninvasion i '+ZN[evZone()]+'! Fäll 25 demoner tillsammans för att kalla fram Mal\'Zareth, fäll honom och stäng portalen.')}catch(e){}if(Z.z===evZone())startCin('Utroparen Ansgar','Till vapen! Demoner bryter in i '+ZN[evZone()]+'!',P.x,P.y-120,3)}
 if(invOn()){if(P.dead<=0){evT-=dt;if(evT<=0&&!EV.done&&!EV.boss&&mobs.filter(m=>m.ev).length<12){evT=1.3;for(let i=0;i<16;i++){const center=invCenter();if(!center)break;const a=Math.random()*6.28,r=170+Math.random()*430,x=center.x+Math.cos(a)*r,y=center.y+Math.sin(a)*r;if(!invTileFree(Math.floor(x/T),Math.floor(y/T))||blocked(x,y,24)||safeAt(x,y)||Math.hypot(x-P.x,y-P.y)<210)continue;const m=mkMobFrom([3,0,2,3][Math.random()*4|0],Math.max(3,hero.lvl),x,y,{local:1,el:Math.random()<.1});m.ev=1;m.tint='#382039';mobs.push(m);break}}}} /* Robin 2026-12-13: bossen/demonerna är kvar även när spelaren dör — rensa bara utanför invasionszonen */
 else if(mobs.some(m=>m.ev)&&!(typeof __occHere==='function'&&__occHere()))mobs=mobs.filter(m=>!m.ev); /* Robin 2026-12-13: ockupationens demoner/boss/kristaller (m.ev) rensades varje frame nar invOn var falsk -> bossen aterskapades varje frame med nollstalld attack-cooldown: hurt-ljud/blixt/skak i loop, kristallerna forsvann */
 if(Z.z==='raid'&&!BM.dead&&BM.mhp>1){const st=BM.st|0;if(st!==lastBossSt){lastBossSt=st;startCin(RB[st].n,BOSSL[st],BM.x,BM.y,3)}}else if(Z.z!=='raid')lastBossSt=-1;
 for(const m of mobs)if(m.wb&&wbSeen!==m.cid){wbSeen=m.cid;startCin('Jättedraken','Marken skakar när den gamla draken landar…',m.x,m.y,3.2)}
 if(Z.z==='ghall'&&gData&&gData.up&&gData.up.kalla&&P.dead<=0){P.hp=Math.min(S.mhp,P.hp+S.mhp*.08*dt);P.mp=Math.min(S.mmp,P.mp+S.mmp*.08*dt)}
 if(Z.z==='stad'&&Z.mon)monLoad();
 if(db&&uid&&!ahUnsub&&now-(v6Update.ah||0)>15000){v6Update.ah=now;ahInit()}
 const st2=Math.floor(P.walk/Math.PI);if(st2!==stepPh){stepPh=st2;if(!P.mounted&&P.dead<=0)stepSnd()}
 if(hero.pvw&&hero.pvw.w!==weekKey())hero.pvw={w:weekKey(),k:0};
 tutTick(dt);v7Update(dt,now)}
function v6Ban(ban){if(P.dm&&P.dm.rift&&!P.dm.done){const left=Math.max(0,P.dm.lim-(Date.now()-P.dm.t0));ban='Rift '+P.dm.lvl+' · '+(P.dm.gd?'Fäll Riftväktaren!':Math.min(P.dm.k,P.dm.need)+'/'+P.dm.need)+' · '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')}
 if(evOn()){const left=Math.max(0,Math.ceil(30-(Date.now()/6e4)%60));if(Z.z===evZone())ban='Demoninvasion i '+ZN[evZone()]+'! '+(EV.done?'Slagen':EV.boss?"Fäll Mal'Zareth!":Math.min(25,evTotal())+'/25 demoner tillsammans')+' · '+left+' min';else if(!ban)ban='Demoninvasion pågår i '+ZN[evZone()]+' · '+left+' min'}return ban}
function v6Floor(tm){if(Z.z!=='stad')return;if(invOn()){g.save();g.strokeStyle='#ffd66a';g.globalAlpha=.55+Math.sin(tm*3)*.2;g.lineWidth=4;g.setLineDash([14,10]);g.beginPath();g.arc(36.5*T,36.5*T,7*T,0,7);g.stroke();g.setLineDash([]);g.restore()}const cx=36.5*T,cy=36.5*T;g.save();g.globalAlpha=.55;for(let r=1;r<=3;r++){g.strokeStyle=r%2?'#8a7a5a':'#5a4a3a';g.lineWidth=6;g.beginPath();g.arc(cx,cy,r*T*1.6+T,0,7);g.stroke()}g.strokeStyle='#d9a44188';g.lineWidth=3;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(cx+Math.cos(a)*T*1.6,cy+Math.sin(a)*T*1.6);g.lineTo(cx+Math.cos(a)*T*5.8,cy+Math.sin(a)*T*5.8);g.stroke()}
 g.fillStyle='#6a5a4655';g.fillRect(35.2*T,18*T,2.6*T,13*T);g.fillRect(35.2*T,42*T,2.6*T,6*T);g.fillRect(16*T,35.2*T,13*T,2.6*T);g.fillRect(44*T,35.2*T,13*T,2.6*T);g.restore()}
function v6Ents(ents,vis,tm){if(Z.mon&&vis(Z.mon,200))ents.push({y:Z.mon.y,d:()=>drawMonument(Z.mon,tm)})}
function v6World(tm){drawHallDecor(tm);drawHomeDecor(tm);
 for(const z of GZ){const p=Math.min(1,z.t/.4);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35*p;g.fillStyle=(ELC[z.e]||ELC.frost)[1];g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.5,0,0,7);g.fill();g.globalAlpha=.8*p;g.strokeStyle=(ELC[z.e]||ELC.frost)[0];g.lineWidth=3;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.5,0,0,7);g.stroke();g.restore()}
 for(const m of mobs)if(m.af==='skold'&&m.sh>0&&!m.dead){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35+Math.sin(tm*4)*.1;g.strokeStyle='#7fd0ff';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y-m.r,m.r*1.5,m.r*1.6,0,0,7);g.stroke();g.restore()}}
function v6Screen(tm){g.save();g.translate(-camX,-camY);
 for(const m of mobs)if(m.af&&!m.dead&&Math.abs(m.x-P.x)<W&&Math.abs(m.y-P.y)<H){const top=m.y-m.r*2-24;tag(m.x,top-20,EAF[m.af].n,EAF[m.af].c,null,'700 11px "Alegreya Sans",sans-serif')}
 
 const zz=(x,y)=>{for(let i=0;i<3;i++){const ph=(tm*.6+i/3)%1;g.globalAlpha=1-ph;g.font='800 '+(10+i*3)+'px Cinzel,serif';g.fillStyle='#bfe8ff';g.fillText('z',x+10+ph*14+i*4,y-30-ph*26)}g.globalAlpha=1};if(LKF.em==='sova')zz(P.x,P.y);for(const q of peers.values())if(q.z===Z.z&&q.lk.em==='sova')zz(q.x,q.y);
 const tg=tutTarget();if(tg){const sx=tg.x,sy=tg.y-80,b=Math.sin(tm*6)*6;g.fillStyle='#ffd66a';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(sx,sy+b+14);g.lineTo(sx-10,sy+b);g.lineTo(sx+10,sy+b);g.closePath();g.fill();g.stroke()}
 g.restore();
 if(tg){const dx=tg.x-P.x,dy=tg.y-P.y;if(Math.abs(dx)>W/2-40||Math.abs(dy)>H/2-40){const a=Math.atan2(dy,dx),px=W/2+Math.cos(a)*Math.min(W*.38,160),py=H*.55+Math.sin(a)*Math.min(H*.32,110);g.save();g.translate(px,py);g.rotate(a);g.fillStyle='#ffd66a';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(16,0);g.lineTo(-8,-10);g.lineTo(-3,0);g.lineTo(-8,10);g.closePath();g.stroke();g.fill();g.restore()}}
 if(CIN){const k=Math.min(1,(CIN.m-CIN.t)/.4,CIN.t/.4),bh=H*.12*k;g.fillStyle='#000';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);if(k>.6){const chars=Math.floor((CIN.m-CIN.t)*45),full=CIN.text,mw=Math.min(W*(W<700?.9:.56),600);g.save();g.textAlign='center';g.textBaseline='alphabetic';g.font='600 16px "Alegreya Sans",sans-serif';
 const words=full.split(' '),lines=[];let cur='';for(const w of words){const t2=cur?cur+' '+w:w;if(g.measureText(t2).width>mw-32&&cur){lines.push(cur);cur=w}else cur=t2}if(cur)lines.push(cur);
 const lh=21,bw=mw,bh2=44+lines.length*lh,bx=W/2-bw/2,by=Math.max(bh+8,H*.2);g.globalAlpha=Math.min(1,(k-.6)/.3);g.fillStyle='rgba(14,9,7,.86)';g.beginPath();g.roundRect(bx,by,bw,bh2,12);g.fill();g.strokeStyle='#c9a26a';g.lineWidth=1.5;g.stroke();
 g.font='800 18px Cinzel,serif';g.fillStyle='#ffd66a';g.fillText(CIN.name,W/2,by+26);g.font='600 16px "Alegreya Sans",sans-serif';g.fillStyle='#f3ead8';let left=chars;lines.forEach((ln,i)=>{if(left<=0)return;g.fillText(ln.slice(0,left),W/2,by+50+i*lh);left-=ln.length+1});g.restore()}}}

SAB.frost=Object.assign({},SAB.frost,{aim:1,ground:1,range:420,dur:3,e:'frost'});SAB.balans=Object.assign({},SAB.balans,{aim:1,ground:1,range:400,dur:0,e:'arcane'});
Object.assign(PAL.stad,{f:['#5a5248','#57504a','#5d554b','#554e46'],w:['#8a8478','#857f73','#8f897c','#87817a'],top:'#c8c2b4',face:'#5a554c',fog:.3});
STL.ghp='Klanhallen';STL.homep='Hemporten';STL.homeshop='Snickaren';STC.ghp='#2d4aa8';STC.homep='#c97a3a';STC.homeshop='#8a6a44';
$('#bRoll').addEventListener('pointerdown',e=>{e.preventDefault();roll()});
/* skip för CIN/zontext/bossdialog — samma funktion används av #cinSkip-klicket och av attack-knappen/gamepad A (via atkPress i js/3-strid.js). Returnerar true om något skippades. */
function skipCin(){if(!CIN)return false;CIN=null;try{if(typeof raidBan!=='undefined')raidBan=null}catch(e){}return true}
$('#cinSkip').addEventListener('click',()=>{skipCin()});$('#bSea').addEventListener('click',()=>pnlK==='bp'?closePnl():openPnl('bp'));$('#bEmo').addEventListener('click',()=>pnlK==='emo'?closePnl():openPnl('emo'));
$('#photoX').addEventListener('click',()=>setPhoto(false));$('#autoX').addEventListener('click',autoCancel);$('#tutX').addEventListener('click',()=>{if(hero){hero.tut=99;for(const id of ['#bAtk','#bBag'])$(id).classList.remove('pulse');dirty=1}});


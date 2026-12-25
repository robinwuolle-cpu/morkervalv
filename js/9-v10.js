/* Mörkervalv · 9-v10 */
/* =================== v10: 40 förbättringar =================== */
/* ---------- data ---------- */
const PTREE={kraft:{n:'Kraft',d:'+0,5 % skada per poäng',mx:40},liv:{n:'Livskraft',d:'+1 % liv per poäng',mx:40},skydd:{n:'Skydd',d:'+1 % försvar per poäng',mx:40},krit:{n:'Precision',d:'+0,2 % kritisk chans per poäng',mx:25},fart:{n:'Snabbhet',d:'+0,4 % rörelsefart per poäng',mx:25},guld:{n:'Girighet',d:'+1 % guld per poäng',mx:40}};
const TRAILS={eld:{n:'Eldspår',c:['#ff8a1e','#ffd34d','#ff5a1e'],how:'Askväktarna · Vördad'},is:{n:'Isspår',c:['#bfe8ff','#ffffff','#8fd0ff'],how:'Frostjägarna · Vördad'},skugga:{n:'Skuggspår',c:['#6a3a9a','#2a0a3a','#c45cff'],how:'Halloween-bossen'},ljus:{n:'Ljusspår',c:['#fff3c0','#ffd97a','#ffffff'],how:'150 prestationspoäng'},blom:{n:'Blomspår',c:['#ff9ce8','#9be07a','#ffe38a'],how:'Påsk- eller midsommarbossen'},sno:{n:'Snöspår',c:['#ffffff','#cfe3f2','#e8f6ff'],how:'Julbocken'},stjarn:{n:'Stjärnspår',c:['#c9b8ff','#ffffff','#7d97ff'],how:'300 prestationspoäng'},album:{n:'Samlarens spår',c:['#ffd34d','#7dff9a','#7d97ff'],how:'Fyll hela samlingsalbumet'}};
const FOODK=['liv','skada','regen','fart','krit','xp','guld'];
const FOODN={liv:'Grillad gädda',skada:'Ålstuvning',regen:'Djuphavsgryta',fart:'Fiskpaj',krit:'Rökt ål med örter',xp:'Kungsgryta',guld:'Guldsoppa'};
const FOODD={liv:'+10 % liv',skada:'+8 % skada',regen:'snabb återhämtning',fart:'+10 % rörelsefart',krit:'+5 % kritisk chans',xp:'+10 % erfarenhet',guld:'+15 % guld'};
COOK.push({n:'Fiskpaj',cost:{gadda:3},k:'fart',d:'+10 % rörelsefart i 15 min',req:10},{n:'Rökt ål med örter',cost:{al:2,lakeort:2},k:'krit',d:'+5 % kritisk chans i 15 min',req:30},{n:'Kungsgryta',cost:{djupfisk:2,frostblomma:1},k:'xp',d:'+10 % erfarenhet i 15 min',req:50},{n:'Guldsoppa',cost:{djupfisk:3,eldrot:1},k:'guld',d:'+15 % guld i 15 min',req:60});
COOK.sort((a,b)=>a.req-b.req);
QMI.vakt.push({lv:4,n:'Kronstads sigill (unik ring)',it:()=>Object.assign(mkItem(60,.99,null,'ring'),{n:'Kronstads sigill',r:4})});
QMI.aska.push({lv:3,n:'Eldspår (unikt spår)',tr:'eld'});
QMI.jagare.push({lv:3,n:'Isspår (unikt spår)',tr:'is'});
QMI.djup.push({lv:4,n:'Djupets mantel (unik)',it:()=>Object.assign(mkItem(60,.99,null,'mantel'),{n:'Djupets mantel',r:4})});
const RID=[['Ju mer du tar, desto mer lämnar du efter dig. Vad är jag?',['Fotspår','Guld','Skuggor'],0],['Jag har tangenter men inga lås, och mellanslag men inga rum. Vad är jag?',['Ett slott','Ett tangentbord','En fängelsehåla'],1],['Vad blir blötare ju mer det torkar?',['En handduk','En svamp','Regnet'],0],['Jag talar utan mun och svarar utan öron. Vad är jag?',['Ett spöke','Ett eko','En korp'],1],['Vad har ett öga men kan inte se?',['En nål','En stormfågel','En cyklop'],0],['Vad går upp men aldrig ner?',['Solen','Åldern','Röken'],1],['Jag fyller ett rum men tar ingen plats. Vad är jag?',['Ljus','Luft','Guld'],0],['Vad har huvud och svans men ingen kropp?',['Ett mynt','En orm','En komet'],0],['Vad bryts så fort man säger dess namn?',['Tystnaden','Ett löfte','Glas'],0],['Jag har städer men inga hus, skogar men inga träd. Vad är jag?',['En karta','En öken','En dröm'],0],['Vad kan springa men aldrig gå, har en mun men aldrig talar?',['En flod','En varg','En vind'],0],['Vad är ditt men används mest av andra?',['Ditt namn','Ditt svärd','Ditt guld'],0]];
const HOL={pask:{n:'Påsk',boss:'Påskharen Stor-Lars',z:'frost',t:4,tr:'blom',d:'Påskharen Stor-Lars härjar i Rimdalen.'},midsommar:{n:'Midsommar',boss:'Midsommarvätten',z:'trask',t:6,tr:'blom',d:'Midsommarvätten lurar i Dimmyren.'},halloween:{n:'Halloween',boss:'Pumpkungen',z:'aska',t:1,tr:'skugga',d:'Pumpkungen spökar i Glödängarna.'},jul:{n:'Jul',boss:'Julbocken',z:'frost',t:4,tr:'sno',d:'Julbocken härjar i Rimdalen, Krampus i Glödängarna och Tomten delar ut klappar i Kronstad.'}};
const SB=[{id:'d',n:'Glödtitanen',z:'vulkan',t:5,h:20,dur:45,lv:60,o:3,per:'dag',when:'Varje dag 20.00–20.45'},{id:'w',n:'Världsormen Jörmund',z:'borg',t:4,h:19,dur:60,lv:60,o:8,per:'vecka',wd:0,when:'Söndagar 19.00–20.00'}];
const LFGA={dung:'Valvets djup',raid:'Raid',rift:'Rift / Mytisk+',wb:'Världsboss',pvp:'PvP',quest:'Uppdrag'};
const DEBI={poison:'G',burn:'B',slow:'S',freeze:'F',silence:'T',stun:'★',fear:'R'};
const NEWSV=11;
Object.assign(TI,{ap100:{t:'Samlaren',c:'#9fe39a',req:'Samla 100 prestationspoäng',ok:()=>achPts()>=100},ap250:{t:'Legendaren',pre:1,c:'#ff8a1e',req:'Samla 250 prestationspoäng',ok:()=>achPts()>=250},ap400:{t:'den Upphöjde',c:'#e7a6ff',req:'Samla 400 prestationspoäng',ok:()=>achPts()>=400},gata:{t:'Gåtlösaren',c:'#c9b8ff',req:'Lös 10 gåtor vid runstenar',ok:h=>!!h.x10&&h.x10.sec.length>=10},mentor:{t:'Mentorn',c:'#8fd0ff',req:'Samla 500 mentorpoäng',ok:h=>!!h.x10&&h.x10.mp>=500},varv:{t:'Värvaren',c:'#ffcf6a',req:'Värva 3 vänner',ok:h=>!!h.x10&&h.x10.refc>=3},firare:{t:'Högtidsfiraren',c:'#ff9ce8',req:'Fäll två olika högtidsbossar',ok:h=>!!h.x10&&h.x10.hol.length>=2},arkiv:{t:'Arkivarien',c:'#ffd34d',req:'Fyll halva samlingsalbumet',ok:()=>albumPct()>=50},riftm:{t:'Säsongens riftmästare',c:'#5ab0ff',req:'Klara rift 20 under en säsong',ok:h=>!!h.x10&&h.x10.rsb>=20},krigsherre:{t:'Krigsherren',pre:1,c:'#ff5a3a',req:'Vinn 25 strider i klankrig',ok:h=>(h.cnt.gwk||0)>=25}});
EMO.parera='Parera';
/* ---------- per-hero v10 data ---------- */
function fixX10(o){o=o&&typeof o==='object'?o:{};const A=(v,n)=>(Array.isArray(v)?v:[]).map(String).filter(x=>x.length<40).slice(0,n);const r={};
 r.pt={};for(const k in PTREE)r.pt[k]=Math.max(0,Math.min(PTREE[k].mx,num(o.pt&&o.pt[k])|0));
 r.sec=A(o.sec,80);r.ar=A(o.ar,200);r.as=A(o.as,60);r.zv=A(o.zv,40);r.ac=A(o.ac,40);r.hol=A(o.hol,10);r.tr=A(o.tr,20).filter(k=>TRAILS[k]);r.trs=TRAILS[o.trs]&&r.tr.includes(o.trs)?o.trs:'';
 r.pl={};if(o.pl&&typeof o.pl==='object')for(const k in o.pl)if(PETS[k]&&o.pl[k])r.pl[k]={l:Math.max(1,Math.min(30,num(o.pl[k].l,1)|0)),x:Math.max(0,num(o.pl[k].x)|0)};
 for(const k of ['mp','refc','nv','rsb','fish'])r[k]=Math.max(0,num(o[k])|0);for(const k of ['refBy','rsk','rsc','qk'])r[k]=String(o[k]||'').slice(0,12);return r}
const X10=()=>hero.x10||(hero.x10=fixX10({}));
/* ---------- 2 felrapporter ---------- */
const ERRS=(()=>{try{return JSON.parse(localStorage.getItem('mv_err')||'[]').slice(-30)}catch(e){return[]}})();let errSent=0;
function repErr(m,src){try{m=String(m||'').slice(0,300);if(!m||ERRS.some(e=>e.m===m&&Date.now()-e.t<6e5))return;const e={m,s:String(src||'').slice(0,120),t:Date.now(),z:Z?Z.z:'',v:'v10'};ERRS.push(e);if(ERRS.length>30)ERRS.shift();try{localStorage.setItem('mv_err',JSON.stringify(ERRS))}catch(_){}
 if(db&&uid&&errSent<8){errSent++;db.doc('errs/e'+Date.now().toString(36)+(Math.random()*1e6|0).toString(36)).set(Object.assign({n:hero?hero.name:'',c:hero?hero.cls:'',l:hero?hero.lvl:0},e)).catch(()=>{})}}catch(_){}}
addEventListener('error',e=>repErr(e.message,String(e.filename||'').split('/').pop()+':'+e.lineno+':'+e.colno));
addEventListener('unhandledrejection',e=>{const r=e.reason;repErr('Promise: '+(r&&r.message||r),'')});
/* ---------- 3 säkerhetskopior ---------- */
const BKK=()=>'mv_bak_'+hero.id;
function bakList(){try{return JSON.parse(localStorage.getItem(BKK())||'[]').filter(b=>b&&b.d&&typeof b.h==='string')}catch(e){return[]}}
function bakTick(){if(!hero)return;const d=dayKey(),L=bakList();if(L.length&&L[L.length-1].d===d)return;L.push({d,t:Date.now(),l:hero.lvl,g:hero.gold,h:JSON.stringify(hero)});while(L.length>3)L.shift();try{localStorage.setItem(BKK(),JSON.stringify(L))}catch(e){try{localStorage.setItem(BKK(),JSON.stringify(L.slice(-1)))}catch(_){}}}
function bakRestore(b){let h=null;try{h=fixHero(JSON.parse(b.h))}catch(e){}if(!h){msg('Säkerhetskopian går inte att läsa');return}h.id=hero.id;for(const k of Object.keys(hero))delete hero[k];Object.assign(hero,h);dirty=1;closePnl();msg('Återställer hjälten…');Promise.resolve(save()).catch(()=>{}).then(()=>setTimeout(()=>location.reload(),600))}
/* ---------- 4 fuskskydd ---------- */
let acLast=null;
function sane(){if(!hero)return;let bad=0;const cl=(v,a,b)=>{const n=Math.max(a,Math.min(b,Number.isFinite(v)?v:a));if(n!==v)bad++;return n};
 hero.gold=Math.floor(cl(hero.gold,0,2e9));hero.pots=cl(hero.pots|0,0,999);hero.wing=cl(hero.wing|0,0,40);hero.lvl=cl(hero.lvl|0,1,60);for(const k in hero.mat)hero.mat[k]=Math.floor(cl(hero.mat[k],0,1e6));
 if(acLast){const dg=hero.gold-acLast.g,dt=(Date.now()-acLast.t)/1000;if(dg>5e6+dt*5e4)repErr('Misstänkt guldökning +'+dg+' på '+Math.round(dt)+' s','fuskskydd')}acLast={g:hero.gold,t:Date.now()};if(bad)repErr('Orimliga värden rättades ('+bad+')','fuskskydd')}
/* ---------- 5 förladdning ---------- */
let preT=3;
function preloadTick(dt){preT-=dt;if(preT>0||!Z||chan||!(Z.z==='stad'||safeAt(P.x,P.y)))return;preT=5;const want=[];for(const p of Z.portals)if(p.to&&ZN[p.to]&&!ZONES[p.to])want.push(p.to);if(Z.z==='stad')for(const w of hero.wps){const z=String(w).split(':')[0];if(ZN[z]&&!ZONES[z])want.push(z)}
 if(!want.length)return;const z=want[0],go=()=>{try{if(!ZONES[z])getZone(z)}catch(e){repErr(e.message,'preload '+z)}};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:4000});else setTimeout(go,60)}
/* ---------- 7 parera ---------- */
let parCd=0;
function parry(){if(!hero||P.dead>0||parCd>0||CIN||layEdit)return;parCd=3;const n=performance.now();P.par={t0:n,until:n+650};P.swing=.25;P.swc=(P.swc||0)+1;snd('swing')}
function parryMul(pvp){const p=P.par;if(!p)return 1;const now=performance.now();if(now>p.until){P.par=null;return 1}
 if(now-p.t0<300){P.par=null;parCd=Math.min(parCd,.8);pop(P.x,P.y-74,'Parerat!','#ffe38a');addShake(6);fxAdd({k:'ring',x:P.x,y:P.y,r:72,c:'#ffe38a',t:.45,m:.45});snd('ready');cntAdd('parry');
  if(!pvp){let b=null,bd=120;for(const m of sphMobs(P.x,P.y,120)){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd&&losClear(P.x,P.y,m.x,m.y)){bd=d;b=m}}if(b){if(!b.wb&&!b.raidb)applyDeb(b,'stun',1.2);hitMob(b,S.dmg*1.5,{})}}return 0}
 pop(P.x,P.y-74,'Blockerat','#d9d9d9');return .3}
/* ---------- 8 bossfaser ---------- */
let TEL=[];
function bossMech(m,dt){if(!(m.boss||m.rare||m.wb)||m.dead||!m.aggro||P.dead>0||CIN)return;const f=m.hp/m.mhp,ph=f<.33?2:f<.66?1:0;
 if((m.bph||0)<ph){m.bph=ph;m.dmg*=1.2;m.sp*=1.1;pop(m.x,m.y-m.r*2-44,ph===1?'Fas 2!':'Sista fasen!','#ff5a3a');fxAdd({k:'ring',x:m.x,y:m.y,r:150,c:'#ff5a3a',t:.7,m:.7});addShake(8);snd('boss')}
 m.bmt=(m.bmt==null?3:m.bmt)-dt;if(m.bmt>0)return;m.bmt=Math.max(2.4,5.6-ph*1.4)+Math.random();
 if(Math.hypot(P.x-m.x,P.y-m.y)>650)return;const r=Math.random(),dm=m.dmg;
 if(r<.4||ph===0){const a=Math.atan2(P.y-m.y,P.x-m.x);TEL.push({k:'line',x:m.x,y:m.y,a,len:620,w:40,t:1.1,m:1.1,dmg:dm*2.2,c:'#ff3a2a'});if(ph>=2)for(const o of [.6,-.6])TEL.push({k:'line',x:m.x,y:m.y,a:a+o,len:620,w:40,t:1.3,m:1.3,dmg:dm*2,c:'#ff3a2a'})}
 else if(r<.75){for(let i=0;i<2+ph;i++)TEL.push({k:'pool',x:P.x+(i?(Math.random()-.5)*240:0),y:P.y+(i?(Math.random()-.5)*170:0),r:66,t:1.3,m:1.3,dmg:dm*1.8,c:'#ff8a1e'})}
 else TEL.push({k:'nova',x:m.x,y:m.y,r:190,t:1.6,m:1.6,dmg:dm*2.5,c:'#c45cff',src:m})}
function telTick(dt){if(!TEL.length)return;for(const t of TEL){if(t.src&&!t.src.dead){t.x=t.src.x;t.y=t.src.y}t.t-=dt;if(t.t<=0&&!t.done){t.done=1;let hit=false;
  if(t.k==='line'){const dx=P.x-t.x,dy=P.y-t.y,ca=Math.cos(t.a),sa=Math.sin(t.a),al=dx*ca+dy*sa,pe=Math.abs(-dx*sa+dy*ca);hit=al>-10&&al<t.len&&pe<t.w/2+P.r;fxAdd({k:'beam',x1:t.x,y1:t.y-10,x2:t.x+ca*t.len,y2:t.y+sa*t.len-10,c:'#ff5a3a',t:.35,m:.35})}
  else{hit=Math.hypot(P.x-t.x,P.y-t.y)<t.r+(t.k==='pool'?P.r*.5:0);fxAdd({k:'boom',x:t.x,y:t.y,r:t.r,c:t.k==='nova'?'frost':undefined,t:.4,m:.4})}
  if(hit&&P.dead<=0&&losClear(t.x,t.y,P.x,P.y))hurtP(t.dmg)}}TEL=TEL.filter(t=>t.t>-.05)}
function drawTel(){for(const t of TEL){if(t.done)continue;const p=Math.min(1,1-t.t/t.m);g.save();const tc=(typeof SETG!=='undefined'&&SETG.cb)?'#0072b2':t.c;g.fillStyle=tc;g.strokeStyle=(typeof SETG!=='undefined'&&SETG.cb)?'#f0e442':t.c;g.lineWidth=2;
 if(t.k==='line'){g.translate(t.x,t.y);g.rotate(t.a);g.globalAlpha=.16;g.fillRect(0,-t.w/2,t.len,t.w);g.globalAlpha=.45;g.fillRect(0,-t.w/2,t.len*p,t.w);g.globalAlpha=.85;g.strokeRect(0,-t.w/2,t.len,t.w)}
 else{g.globalAlpha=.14;g.beginPath();g.arc(t.x,t.y,t.r,0,7);g.fill();g.globalAlpha=.85;g.stroke();g.globalAlpha=.38;g.beginPath();g.arc(t.x,t.y,t.r*p,0,7);g.fill()}g.restore()}}
/* ---------- 9 skyttar och helare ---------- */
let ESH=[];
const _mkMob10=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){const m=_mkMob10(t,lv,x,y,o);if(o&&o.cid&&String(o.cid).startsWith('sb:')){m.mhp*=4;m.hp=m.mhp;m.r*=1.3;m.sb=1}
 else if(!m.el&&!m.rare&&!m.boss&&!m.wb&&!(o&&o.split)&&Z&&(ZLV[Z.z]||isDung(Z.z))){const r=m.cid?hash(m.cid+':roll')%100:Math.random()*100|0;if(r<11){m.role='ranged';m.mhp*=.75;m.hp=Math.min(m.hp,m.mhp)}else if(r<17){m.role='heal';m.mhp*=.85;m.hp=Math.min(m.hp,m.mhp);m.dmg*=.6}}return m};
const _mobAI10=mobAI;mobAI=function(m,dt){if(m.role!=='ranged')return _mobAI10(m,dt);const ox=m.x,oy=m.y,ac=m.acd;m.acd=99;_mobAI10(m,dt);m.acd=ac-dt;if(m.dead||!m.aggro||m.db.stun||m.db.freeze||P.dead>0)return;
 const dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy)||1;if(d<220){m.x=ox;m.y=oy;move(m,-dx/d*m.sp*.75*dt,-dy/d*m.sp*.75*dt,1)}else if(d<330){m.x=ox;m.y=oy}if(m.acd<=0&&d<430){m.acd=1.9;eshot(m)}};
function eshot(m){const a=Math.atan2(P.y-m.y,P.x-m.x),sp=270;ESH.push({x:m.x,y:m.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:2.2,d:m.dmg*.85,c:MT[m.t]?MT[m.t].col:'#fff'});m.lunge=.15}
function eshTick(dt){if(!ESH.length)return;for(const s of ESH){s.x+=s.vx*dt;s.y+=s.vy*dt;s.t-=dt;if(P.dead<=0&&Math.hypot(s.x-P.x,s.y-P.y)<P.r+9){s.t=0;hurtP(s.d)}else if(solid(s.x,s.y))s.t=0}ESH=ESH.filter(s=>s.t>0)}
function drawEsh(){for(const s of ESH){g.fillStyle=s.c;g.shadowColor=s.c;g.shadowBlur=SETG.lowfx?0:10;g.beginPath();g.arc(s.x,s.y-18,5,0,7);g.fill()}g.shadowBlur=0}
function healTick(m,dt){if(m.role!=='heal'||m.dead||!m.aggro)return;m.hcd=(m.hcd==null?2:m.hcd)-dt;if(m.hcd>0)return;m.hcd=3.2;let b=null,bf=.85;for(const o of mobs){if(o===m||o.dead||o.wb||o.raidb)continue;if(Math.hypot(o.x-m.x,o.y-m.y)>260)continue;const f=o.hp/o.mhp;if(f<bf){bf=f;b=o}}if(!b)return;const h=b.mhp*.12;b.hp=Math.min(b.mhp,b.hp+h);pop(b.x,b.y-b.r*2-24,'+'+Math.round(h),'#7dff6a',0,'other');fxAdd({k:'beam',x1:m.x,y1:m.y-20,x2:b.x,y2:b.y-20,c:'#7dff6a',t:.4,m:.4})}
/* ---------- 10 kritiska träffar, 11 statusikoner, 12 stridslogg ---------- */
function critFx(m,d){/* kritisk feedback visas alltid, även på Low */const big=d>S.dmg*3;addShake(big?7:3.5);fxAdd({k:'ring',x:m.x,y:m.y,r:big?60:36,c:'#ffd34d',t:.3,m:.3});if(big)pop(m.x,m.y-m.r*2-40,'KRITISK!','#ff8a1e')}
const vis10=o=>o.x>camX-90&&o.x<camX+W+90&&o.y>camY-90&&o.y<camY+H+140;
function drawMobIcons(){g.save();g.textAlign='center';g.font='800 9px "Alegreya Sans",sans-serif';for(const m of mobs){if(m.dead||!vis10(m))continue;const ks=m.db?Object.keys(m.db):[];if(ks.length){let x0=m.x-(ks.length-1)*7;const y=m.y-m.r*5-52;
  for(const k of ks){g.fillStyle='#000b';g.beginPath();g.arc(x0,y,6.5,0,7);g.fill();g.fillStyle=DEBC[k]||'#fff';g.beginPath();g.arc(x0,y,5.2,0,7);g.fill();g.fillStyle='#000';g.fillText(DEBI[k]||'',x0,y+3.2);x0+=14}}
 if(m.role||m.sb){g.font='800 13px "Alegreya Sans",sans-serif';g.lineWidth=3;g.strokeStyle='#000c';const s=m.role==='heal'?'✚':m.role==='ranged'?'➹':m.sb?'♛':'';if(s){g.fillStyle=m.role==='heal'?'#7dff6a':'#ffcf6a';g.strokeText(s,m.x+m.r+9,m.y-m.r*2-6);g.fillText(s,m.x+m.r+9,m.y-m.r*2-6)}g.font='800 9px "Alegreya Sans",sans-serif'}}g.restore()}
const DLOG=[];
function dlogH(m,d,crit,o){DLOG.push({t:performance.now(),k:0,v:Math.round(d),c:crit?1:0,s:o.dot?'effekt':o.pet?'husdjur':'',n:m.rare||(MT[m.t]?MT[m.t].n:'Fiende')});if(DLOG.length>300)DLOG.shift()}
function dlogT(d,pvp){DLOG.push({t:performance.now(),k:1,v:Math.round(d),c:0,s:pvp?'PvP':'',n:''});if(DLOG.length>300)DLOG.shift()}
PANELS.dlog=T2=>{T2.textContent='Stridslogg';const now=performance.now(),W6=DLOG.filter(e=>now-e.t<60000),dd=W6.filter(e=>!e.k),tk=W6.filter(e=>e.k),sum=a=>a.reduce((s,e)=>s+e.v,0),span=dd.length?Math.max(5,(now-dd[0].t)/1000):5;
 pnlB.append(kv([['Skada senaste minuten',sum(dd)],['Skada per sekund',Math.round(sum(dd)/span)],['Största träff',dd.reduce((a,e)=>Math.max(a,e.v),0)],['Kritiska träffar',dd.length?Math.round(dd.filter(e=>e.c).length/dd.length*100)+' %':'–'],['Skada tagen senaste minuten',sum(tk)]]));
 pnlB.append(el('div',{className:'row'},Bt('Uppdatera',()=>renderPnl()),Bt('Rensa',()=>{DLOG.length=0;renderPnl()})));
 pnlB.append(H3('Senaste händelserna'),DLOG.length?el('div',{className:'list'},...DLOG.slice(-40).reverse().map(e=>LI((e.k?'−':'')+e.v+(e.c?' · kritisk':''),e.k?'Du tog skada'+(e.s?' · '+e.s:''):e.n+(e.s?' · '+e.s:''),e.k?'#ff6b6b':e.c?'#ffd34d':'',el('small',{textContent:Math.round((now-e.t)/1000)+' s sedan'})))):Pp('Inga strider ännu.'))};
/* ---------- 13 nya zoner, 15 schemalagda bossar, 16 hemligheter, 20 högtider ---------- */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g2=Math.floor((b-f+1)/3),h=(19*a+b-d-g2+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
function holiday(){try{const o=localStorage.getItem('mv_hol');if(o&&HOL[o])return o}catch(e){}const d=new Date(),mo=d.getMonth(),da=d.getDate();if(mo===11)return'jul';if(mo===9)return'halloween';if(mo===5&&da>=18&&da<=28)return'midsommar';if(Math.abs(d-easter(d.getFullYear()))<8*864e5)return'pask';return''}
const _gz10=genZone;genZone=function(z){const Zn=_gz10(z);try{zoneV10(Zn)}catch(e){repErr(e.message,'zoneV10')}return Zn};
function zoneV10(Zn){const z=Zn.z;if(!WILD.includes(z))return;const R=rng(hash(z+':v10')),N=Zn.N,C=Zn.C;const spot=minD=>{for(let t=0;t<800;t++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(Zn.M[y*N+x]===0&&Math.hypot(x-C,y-C)>=minD)return[x,y]}return null};
 Zn.sec=[];for(let i=0;i<2;i++){const p=spot(30);if(p)Zn.sec.push({id:z+':s'+i,x:(p[0]+.5)*T,y:(p[1]+.5)*T,q:hash(z+':q'+i)%RID.length})}
 const h=holiday();if(h&&h!=='halloween'&&HOL[h].z===z){const p=spot(26);if(p)Zn.camps.push({id:z+':hol',x:(p[0]+.5)*T,y:(p[1]+.5)*T,t:HOL[h].t,lv:ZLV[z][1]+2,rare:HOL[h].boss,ev:1})}}
function sbWin(b){const now=Date.now(),d=new Date();d.setHours(b.h,0,0,0);if(b.per==='vecka')d.setDate(d.getDate()-((d.getDay()-b.wd+7)%7));const st=d.getTime(),per=(b.per==='vecka'?7:1)*864e5,len=b.dur*6e4;if(now>=st&&now<st+len)return{on:1,st,end:st+len};return{on:0,next:now<st?st:st+per}}
function sbCamps(){const out=[];for(const b of SB){const w=sbWin(b);if(!w.on)continue;const zn=getZone(b.z);if(!zn.camps.length)continue;const cp=zn.camps[hash('sb'+b.id)%zn.camps.length];out.push({z:b.z,camp:{id:'sb:'+b.id+':'+w.st,x:cp.x,y:cp.y,t:b.t,lv:b.lv,rare:b.n,boss:1}})}return out}
const sbSaid={};
function sbNotice(){for(const b of SB){const w=sbWin(b);if(w.on&&!sbSaid[b.id+w.st]){sbSaid[b.id+w.st]=1;const k='sb:'+b.id+':'+w.st,st=ZONES[b.z]&&ZONES[b.z].cs[k];if(st&&st.dead)continue;msg(b.n+' har vaknat i '+ZN[b.z]+'!');addChat('s','System',b.n+' har vaknat i '+ZN[b.z]+' · öppna Världsbossar i menyn för att resa dit')}}}
const fmtT=ms=>{ms=Math.max(0,ms);const m=Math.ceil(ms/6e4);return m>=1440?Math.floor(m/1440)+' d '+Math.floor(m%1440/60)+' h':m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
/* ---------- Fas B (a): boss/event-timer i HUD (#evTimer i .evt) ---------- */
/* Visar närmaste tidsbundna händelse: Jättedraken (varje timme), Meteor (2-timmarscykel),
   Glödtitanen (dagligen), Världsormen (söndagar), Morgrim (veckoåterställning när bytet är hämtat).
   Inget nytt schema — bara läsning av befintliga fönster (worldBoss/wevWin/sbWin/weekNo).
   Draken beräknas utan getZone (som worldBoss() anropar) så ticken varje sekund inte genererar zoner. */
function fmtCd(ms){ms=Math.max(0,ms);const s=Math.floor(ms/1000);if(s>=86400)return Math.floor(s/86400)+' d '+Math.floor(s%86400/3600)+' h';const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;return h>0?h+':'+String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0'):String(m).padStart(2,'0')+':'+String(ss).padStart(2,'0')}
function evTimerNext(){const now=Date.now(),out=[];
 const h=Math.floor(now/36e5),min=(now/6e4)%60,hStart=now-now%36e5;
 if(min<=25)out.push({t:hStart+25*6e4,ic:'🐉',n:'Jättedraken',z:WILD[hash('wb'+h)%WILD.length],on:1});
 else out.push({t:hStart+36e5,ic:'🐉',n:'Jättedraken',z:WILD[hash('wb'+(h+1))%WILD.length],on:0});
 const w=wevWin();if(w)out.push({t:w.end,ic:'☄️',n:'Meteor',z:w.z,on:1});
 else{const b=Math.floor(now/72e5),st=b*72e5+36e5,nh=now<st?b:b+1;out.push({t:now<st?st:(b+1)*72e5+36e5,ic:'☄️',n:'Meteor',z:WILD[hash('wev'+nh)%WILD.length],on:0})}
 for(const b of SB){const sw=sbWin(b);out.push(sw.on?{t:sw.end,ic:'🔥',n:b.n,z:b.z,on:1}:{t:sw.next,ic:'🔥',n:b.n,z:b.z,on:0})}
 try{const wk=weekNo();if(hero&&hero.cnt&&hero.cnt.rlk===wk)out.push({t:((wk+1)*7-3)*864e5,ic:'👑',n:'Morgrim',z:'borg',on:0,raid:1})}catch(e){}
 {const d=new Date(now);let done=0;for(const h of[12,21]){const s=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,0,0,0).getTime();
   if(now>=s&&now<s+18e5){out.push({t:s+18e5,ic:'🏺',n:'Nilrikets arena',z:'egypt',on:1});done=1;break}
   if(now<s){out.push({t:s,ic:'🏺',n:'Nilrikets arena',z:'egypt',on:0});done=1;break}}
  if(!done)out.push({t:new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12,0,0,0).getTime(),ic:'🏺',n:'Nilrikets arena',z:'egypt',on:0})}
 out.sort((a,b)=>a.t-b.t);return out[0]||null}
let evTimerLast='';
function evTimerTick(){if(!hero||!Z)return;const b=$('#evTimer');if(!b)return;
 /* Robin 2026-12-14: event-timern döljs i arena och under invasion/ockupation i zonen */
 if(String(Z.z).startsWith('ar1:')||Z.z==='larena'||(Z.z==='stad'&&inArena(P.x,P.y))||(typeof invOn==='function'&&invOn())||(typeof __occHere==='function'&&__occHere())){b.hidden=true;evTimerLast='';return}
 const e=evTimerNext();if(!e){b.hidden=true;evTimerLast='';return}
 const s=e.ic+' <b>'+e.n+'</b> · '+(ZN[e.z]||e.z)+' · '+(e.on?'<span class="evOn">AKTIV · '+fmtCd(e.t-Date.now())+' kvar</span>':'om '+fmtCd(e.t-Date.now()));
 if(s!==evTimerLast){evTimerLast=s;b.hidden=false;b.innerHTML=s}}
setInterval(evTimerTick,1000);
{const et=$('#evTimer');if(et)et.addEventListener('click',()=>openPnl('wboss'))}
PANELS.wboss=T2=>{T2.textContent='Världsbossar';const wb=worldBoss(),now=Date.now();const L=[];
 L.push(LI('Jättedraken','Varje timme, de första 25 minuterna · '+(wb?'Nu i '+ZN[wb.z]:'Vilar · nästa om '+fmtT(36e5-now%36e5)),wb?'#ff8a1e':'',Bt('Res dit',()=>{if(wb)worldTp(wb.z);else msg('Draken vilar just nu')},'gold',!wb)));
 {const d=new Date(),now2=Date.now();let on=0,nx=0;for(const h of[12,21]){const s=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,0,0,0).getTime();
   if(now2>=s&&now2<s+18e5){on=s+18e5;break}if(now2<s){nx=s;break}}
  if(!on&&!nx)nx=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12,0,0,0).getTime();
  L.push(LI('🏺 Nilrikets arena-event','Varje dag 12.00 och 21.00 i 30 min · kista (10 s att öppna, skada avbryter, PvP-cirkel) + jättebossen Solväktaren Ra',on?'#ff5a3a':'',Bt('Res dit',()=>worldTp('egypt'),'gold',!on)))}
 for(const b of SB){const w=sbWin(b);L.push(LI(b.n,b.when+' · '+ZN[b.z]+' · '+(w.on?'VAKEN · '+fmtT(w.end-now)+' kvar':'om '+fmtT(w.next-now))+' · +'+b.o+' orbar och ett legendariskt föremål',w.on?'#ff5a3a':'',Bt('Res dit',()=>worldTp(b.z),'gold',!w.on)))}
 const h=holiday();if(h)L.push(LI(HOL[h].boss,'Högtidsboss · '+HOL[h].n+' · '+ZN[HOL[h].z]+' · +2 orbar och '+TRAILS[HOL[h].tr].n,'#ff9ce8',Bt('Res dit',()=>worldTp(HOL[h].z),'gold')));
 pnlB.append(Pp('Världsbossar kräver ofta en grupp. Glödtitanen och Världsormen finns i de nya zonerna Eldfjället och Isborgen, som du når via Molntopparna.',''),el('div',{className:'list'},...L))};
let secSel=null;const secCd={};
function drawSec(tm){if(!Z.sec)return;const x=X10();for(const s of Z.sec){const d=Math.hypot(s.x-P.x,s.y-P.y);if(d>360)continue;const done=x.sec.includes(s.id),a=done?.35:Math.max(.12,1-d/360);g.save();g.globalAlpha=a;g.fillStyle='#3a3440';g.beginPath();g.moveTo(s.x-11,s.y+4);g.lineTo(s.x-8,s.y-30);g.quadraticCurveTo(s.x,s.y-42,s.x+8,s.y-30);g.lineTo(s.x+11,s.y+4);g.closePath();g.fill();g.strokeStyle=done?'#6a6a7a':'#9a7aff';g.lineWidth=1.5;g.stroke();
 if(!done){g.globalAlpha=a*(.55+.45*Math.sin(tm*3));g.strokeStyle='#c9b8ff';g.lineWidth=2;g.beginPath();g.moveTo(s.x-3,s.y-26);g.lineTo(s.x+3,s.y-18);g.lineTo(s.x-3,s.y-10);g.stroke()}g.restore()}}
PANELS.gata=T2=>{T2.textContent='Runstenen';const s=secSel;if(!s){closePnl();return}const r=RID[s.q];pnlB.append(Pp('Runorna glöder när du rör vid stenen. En röst viskar:',''),el('p',{textContent:'”'+r[0]+'”',style:'font:600 19px "Alegreya Sans",sans-serif;margin:10px 0;color:#e8dcff'}));
 const now=Date.now();if(secCd[s.id]>now){pnlB.append(Pp('Stenen är tyst. Försök igen om '+Math.ceil((secCd[s.id]-now)/6e4)+' min.',''));return}
 const order=[0,1,2].sort((a,b)=>hash(s.id+a)-hash(s.id+b));pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(160px,1fr))'},...order.map(i=>Bt(r[1][i],()=>secAns(s,i===r[2])))))};
function secAns(s,ok){if(!ok){secCd[s.id]=Date.now()+5*6e4;msg('Fel svar · stenen tystnar en stund');snd('hurt');renderPnl();return}const x=X10();if(x.sec.includes(s.id))return;x.sec.push(s.id);const gd=hero.lvl*40;hero.gold+=gd;gainMat('orb',1);if(Math.random()<.4)bagAdd(mkItem(hero.lvl,.5,hero.cls));cntAdd('secrets');msg('Rätt svar! Stenen öppnar sig · +'+gd+' guld och +1 orb');snd('lvl');fxAdd({k:'pillar',x:s.x,y:s.y,t:1.2,m:1.2});dirty=1;closePnl()}
function act10(){if(Z.sec){const x=X10();for(const s of sphStatic(Z.sec,P.x,P.y,62))if(!x.sec.includes(s.id)&&Math.hypot(s.x-P.x,s.y-P.y)<62)return{k:'v10',l:'Undersök runstenen',f:()=>{secSel=s;openPnl('gata')}}}return null}
/* ---------- 17 husdjur slåss ---------- */
function petLv(k){const x=X10();return x.pl[k]||(x.pl[k]={l:1,x:0})}
let petCd=0;
function petTick(dt){const raidZ=Z&&(Z.z==='raid'||Z.z==='drake');if(!hero.pet||!PETS[hero.pet]||P.dead>0||(!wild()&&!raidZ)||(safeAt(P.x,P.y)&&!raidZ))return;petCd-=dt;if(petCd>0)return;const pl=petLv(hero.pet);let b=null,bd=200;for(const m of sphMobs(P.px,P.py,200)){if(m.dead||m.vmon)continue;const d=Math.hypot(m.x-P.px,m.y-P.py);if(d<bd&&(m.aggro||d<120)&&losClear(P.x,P.y,m.x,m.y)){bd=d;b=m}}if(!b){petCd=.4;return}petCd=1.4;fxAdd({k:'beam',x1:P.px,y1:P.py-10,x2:b.x,y2:b.y-14,c:'#ffd97a',t:.22,m:.22});hitMob(b,S.dmg*(.1+.012*pl.l),{pet:1,nocrit:1})}
function petXp(v){const k=hero.pet;if(!k||!PETS[k])return;const pl=petLv(k);if(pl.l>=30)return;pl.x+=v;const need=20*pl.l;if(pl.x>=need){pl.x-=need;pl.l++;pop(P.px,P.py-40,PETS[k].n+' nivå '+pl.l+'!','#ffd97a');msg(PETS[k].n+' nådde nivå '+pl.l+' och slår hårdare');dirty=1}}
PANELS.pets=T2=>{T2.textContent='Husdjur';if(!hero.pets.length){pnlB.append(Pp('Du har inga husdjur än. De hittas som sällsynta byten och kan köpas hos handlaren.',''));return}
 pnlB.append(Pp('Ditt aktiva husdjur slåss nu vid din sida i vildmarken och går upp i nivå när du dödar monster. Högre nivå ger mer skada (max nivå 30).',''));
 pnlB.append(el('div',{className:'list'},...hero.pets.filter(k=>PETS[k]).map(k=>{const pl=petLv(k);return LI(PETS[k].n+' · nivå '+pl.l,(pl.l>=30?'Max nivå':pl.x+' / '+20*pl.l+' erfarenhet')+' · skada '+Math.round((.1+.012*pl.l)*100)+' % av din',hero.pet===k?'#ffd97a':'',Bt(hero.pet===k?'Följer dig':'Ta med',()=>{hero.pet=k;LK=look();dirty=1;renderPnl()},'gold',hero.pet===k))})))};
/* ---------- 18 fiskespel ---------- */
let FG=null;
const _ff10=finishFish;finishFish=function(f){fishStart(f)};
let reelHeld=false;
function fishBobber(){const fa=P.face,dx=Math.cos(fa),dy=Math.sin(fa);let best=null;for(let d=24;d<=170;d+=12){const x=P.x+dx*d,y=P.y+dy*d;if(at(Math.floor(x/T),Math.floor(y/T))===3)best={x,y};else if(best)break}if(best)return best;let bd=1e9;const tx0=Math.floor(P.x/T),ty0=Math.floor(P.y/T);for(let y=ty0-6;y<=ty0+6;y++)for(let x=tx0-6;x<=tx0+6;x++){if(at(x,y)!==3)continue;const cx=(x+.5)*T,cy=(y+.5)*T,dd=Math.hypot(cx-P.x,cy-P.y);if(dd<bd){bd=dd;best={x:cx,y:cy}}}return best||{x:P.x,y:P.y}}
function fishStart(f){const bb=(f&&f.bb)||fishBobber();if(f)delete f.bb;FG={f,pos:0,v:.85+hero.prof.fiske/400,zone:.3+Math.random()*.4,zw:.2,zv:(Math.random()<.5?-1:1)*.14,prog:0,need:4,t:10,x:P.x,y:P.y,bx:bb.x,by:bb.y};fishUI(true);snd('ready')}
function fishUI(on){let o=$('#fishG');if(!o){const tap=el('button',{type:'button',className:'btn gold',textContent:'Håll in!'});tap.addEventListener('pointerdown',e=>{e.preventDefault();reelHeld=true});for(const ev of ['pointerup','pointercancel','pointerleave'])tap.addEventListener(ev,()=>{reelHeld=false});o=el('div',{id:'fishG'},el('div',{className:'fgt',textContent:'Håll in när kroken är i det gröna fältet — fyll mätaren!'}),el('div',{className:'fgb'},el('i',{className:'fgh'}),el('i',{className:'fgz'}),el('b',{className:'fgm'})),el('div',{className:'fgs'}),tap,Bt('Släpp',()=>fishEnd(false)));document.body.append(o)}o.hidden=!on}
function fishTick(dt){if(!FG)return;FG.t-=dt;FG.pos+=FG.v*(reelHeld?0.15:1)*dt;if(FG.pos>1){FG.pos=1;FG.v=-Math.abs(FG.v)}if(FG.pos<0){FG.pos=0;FG.v=Math.abs(FG.v)}FG.zone+=FG.zv*dt;if(FG.zone<0||FG.zone>1-FG.zw){FG.zv*=-1;FG.zone=Math.max(0,Math.min(1-FG.zw,FG.zone))}
 const inn=FG.pos>=FG.zone-.02&&FG.pos<=FG.zone+FG.zw+.02;FG.prog=Math.max(0,Math.min(FG.need,FG.prog+(inn?dt:-.5*dt)));
 if(FG.prog>=FG.need){fishEnd(true);return}
 if(FG.t<=0||P.dead>0||Math.hypot(P.x-FG.x,P.y-FG.y)>50){fishEnd(false);return}const o=$('#fishG');if(o){o.querySelector('.fgz').style.cssText='left:'+(FG.zone*100).toFixed(1)+'%;width:'+(FG.zw*100)+'%';o.querySelector('.fgm').style.left=(FG.pos*100).toFixed(1)+'%';const fh=o.querySelector('.fgh');if(fh)fh.style.width=(FG.prog/FG.need*100).toFixed(1)+'%';o.querySelector('.fgs').textContent='Håll kvar '+FG.prog.toFixed(1)+' / '+FG.need+' s · '+Math.ceil(FG.t)+' s kvar'}}
function fishEnd(ok){const F=FG;FG=null;reelHeld=false;fishUI(false);if(!F)return;const f=F.f;f.cd=performance.now()+20000;cntAdd('fish');profUp('fiske',ok?1:.4);if(!ok){pop(P.x,P.y-60,'Den slank undan','#8fd0ff');dirty=1;return}
 const n=F.t>=4?2:1;gainMat(f.f,n);pop(P.x,P.y-60,'+'+n+' '+MATN[f.f]+(n>1?' · perfekt!':''),'#8fd0ff');gainXp(6*n);X10().fish+=n;if(Math.random()<.03+hero.prof.fiske/2000){gainMat('orb',1);pop(P.x,P.y-82,'En orb i fiskmagen!','#ff8a1e')}dirty=1}
/* ---------- 19 mat ---------- */
const goldMul=()=>{const f=hero.food&&hero.food.until>Date.now()?hero.food.k:'';return(f==='guld'?1.15:1)*(1+.01*X10().pt.guld)*(gData&&gData.up&&gData.up.skatt?1.05:1)};
function v10St(o){const x=X10(),pt=x.pt;o.dmg*=1+.005*pt.kraft;o.mhp=Math.round(o.mhp*(1+.01*pt.liv));o.def=Math.round(o.def*(1+.01*pt.skydd));o.crit=Math.min(.75,o.crit+.002*pt.krit);o.spd*=1+.004*pt.fart;
 const f=hero.food&&hero.food.until>Date.now()?hero.food.k:'';if(f==='fart')o.spd*=1.1;if(f==='krit')o.crit=Math.min(.75,o.crit+.05);if(f==='xp')o.xpm*=1.1;if(gwBonus()){o.block=Math.min(.6,o.block*1.2);o.mhp=Math.round(o.mhp*1.05)}}
/* ---------- 21 samlingsalbum ---------- */
const ALB={rare:{n:'Sällsynta fiender',all:()=>[...new Set([...Object.values(RARES).flat(),'Gravkungen','Askdrottningen','Jättedraken',...SB.map(b=>b.n)])],has:x=>x.ar},set:{n:'Setföremål',all:()=>Object.keys(SETS).flatMap(k=>SETSLOTS.map(s=>k+'|'+s)),has:x=>x.as,lab:k=>{const [a,b]=k.split('|');return(SETS[a].n||'Klassetets')+' '+SLN[b].toLowerCase()}},pet:{n:'Husdjur',all:()=>Object.keys(PETS),has:()=>hero.pets,lab:k=>PETS[k].n},mount:{n:'Riddjur och moln',all:()=>Object.keys(MOUNTS),has:()=>hero.mounts,lab:k=>MOUNTS[k].n},zone:{n:'Utforskade platser',all:()=>[...WILD,'dung1','dung2','dung3','dung4','dung5','raid','bg'],has:x=>x.zv,lab:k=>ZN[k]},sec:{n:'Lösta gåtor',all:()=>WILD.flatMap(z=>[z+':s0',z+':s1']),has:x=>x.sec,lab:k=>'Runsten i '+ZN[k.split(':')[0]]}};
function albCat(k){const c=ALB[k],all=c.all(),h=new Set(c.has(X10())),n=all.filter(a=>h.has(a)).length;return{all,h,n,p:all.length?Math.floor(n/all.length*100):0}}
function albumPct(){if(!hero)return 0;let n=0,t=0;for(const k in ALB){const c=albCat(k);n+=c.n;t+=c.all.length}return t?Math.floor(n/t*100):0}
function albAdd(k,v){const a=X10()[k];if(a&&!a.includes(v)){a.push(v);dirty=1}}
const _bagAdd10=bagAdd;bagAdd=function(it){const r=_bagAdd10(it);if(r&&it&&it.set&&hero)albAdd('as',it.set+'|'+it.s);return r};
let albTab='rare';
PANELS.album=T2=>{T2.textContent='Samlingsalbum · '+albumPct()+' %';pnlB.append(tabs(albTab,Object.keys(ALB).map(k=>[k,ALB[k].n]),k=>albTab=k));const c=albCat(albTab),x=X10();
 pnlB.append(bar(c.p/100,'#ffd34d'),Pp(c.n+' av '+c.all.length+' · '+c.p+' %'));
 const rw=[[50,2],[100,5]];pnlB.append(el('div',{className:'row'},...rw.map(([p,o])=>{const key=albTab+':'+p,got=x.ac.includes(key);return Bt(got?p+' %: hämtad':p+' %: +'+o+' orbar',()=>{if(got||c.p<p)return;x.ac.push(key);gainMat('orb',o);msg('Albumbelöning: +'+o+' legendariska orbar');if(Object.keys(ALB).every(k=>x.ac.includes(k+':100')))trailGive('album');dirty=1;renderPnl()},'gold',got||c.p<p)})));
 const lab=ALB[albTab].lab||(k=>k);pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},...c.all.map(k=>{const d=el('div',{className:'cell'+(c.h.has(k)?'':' off'),style:'min-height:44px;padding:6px'});
 if(c.h.has(k)){if(albTab==='pet')d.append(thingIconEl('pet',k,40));else if(albTab==='mount')d.append(thingIconEl('mount',k,40));
  else if(albTab==='set'){const[a,b]=k.split('|');d.append(itemIconEl({s:b,b:SL[b][0],r:SETS[a].r,n:setName(a,hero.cls)+' '+SL[b][0].toLowerCase(),set:a},40))}}
 d.append(el('span',{textContent:c.h.has(k)?lab(k):'???',style:'font-weight:700;color:'+(c.h.has(k)?'#ffd97a':'#776')}));return d})))};
/* ---------- 23 mästarträd (poäng från nivå, Robin 2026-12-13) ---------- */
const ptUsed=()=>Object.values(X10().pt).reduce((a,b)=>a+b,0);
PANELS.ptree=T2=>{T2.textContent='Mästarträd';const x=X10(),free=hero.lvl-ptUsed();pnlB.append(Pp('Varje nivå ger en poäng att lägga där du vill. Du är nivå '+hero.lvl+' och har '+Math.max(0,free)+' lediga poäng.',''));
 pnlB.append(el('div',{className:'list'},...Object.keys(PTREE).map(k=>{const p=PTREE[k],v=x.pt[k];return LI(p.n+' · '+v+'/'+p.mx,p.d,v?'#ffd97a':'',Bt('+1',()=>{if(hero.lvl-ptUsed()<=0||x.pt[k]>=p.mx)return;x.pt[k]++;recalc();dirty=1;renderPnl()},'gold',free<=0||v>=p.mx),Bt('+5',()=>{const n=Math.min(5,hero.lvl-ptUsed(),p.mx-x.pt[k]);if(n<=0)return;x.pt[k]+=n;recalc();dirty=1;renderPnl()},'',free<=0||v>=p.mx))})));
 const cost=1000*Math.max(1,hero.lvl);pnlB.append(el('div',{className:'row'},Bt('Återställ poängen · '+cost+' guld',()=>{if(hero.gold<cost||!ptUsed())return;hero.gold-=cost;for(const k in x.pt)x.pt[k]=0;recalc();dirty=1;renderPnl()},'red',hero.gold<cost||!ptUsed())))};
/* ---------- 25 riftsäsong ---------- */
function riftSeason(){const x=X10(),mk=monthKey();if(x.rsk&&x.rsk!==mk){const b=x.rsb||0;if(b>0&&x.rsc!==x.rsk){x.rsc=x.rsk;const o=b>=30?10:b>=20?6:b>=10?3:1;gainMat('orb',o);msg('Riftsäsongen '+x.rsk+' är slut · din bästa rift '+b+' gav +'+o+' orbar');dirty=1}x.rsb=0}x.rsk=mk}
function riftSeasonBest(lv){riftSeason();const x=X10();if(lv>x.rsb){x.rsb=lv;dirty=1}}
let rsData=null,rsT=0;
PANELS.rseason=T2=>{T2.textContent='Riftsäsong '+monthKey();const x=X10();riftSeason();pnlB.append(Pp('Varje kalendermånad är en säsong. Din bästa rift den här säsongen: '+(x.rsb||0)+'. När säsongen tar slut får du orbar efter din bästa rift (10: 3 orbar, 20: 6 orbar och titeln Säsongens riftmästare, 30: 10 orbar).',''));
 if(!db){pnlB.append(Pp('Topplistan kräver uppkoppling.'));return}if(!rsData||performance.now()-rsT>30000){rsT=performance.now();db.collection('top').orderBy('rs','desc').limit(60).get().then(s=>{const mk=monthKey();rsData=s.docs.map(d=>d.data()||{}).filter(v=>v.rsk===mk&&num(v.rs)>0).slice(0,20).map(v=>({n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v.rs)|0}));if(pnlK==='rseason')renderPnl()}).catch(()=>{rsData=[]})}
 if(!rsData){pnlB.append(Pp('Hämtar topplistan…'));return}pnlB.append(H3('Topp 20 den här säsongen'),rsData.length?el('div',{className:'list'},...rsData.map((r,i)=>LI((i+1)+'. '+r.n,CL[r.c].n+' · rift '+r.v,i<3?'#ffd34d':''))):Pp('Ingen har klarat en rift den här säsongen än.'))};
/* ---------- 26 spår ---------- */
let TRP=[];const lastPos=new Map();
function trailGive(k){if(!TRAILS[k])return;const x=X10();if(x.tr.includes(k))return;x.tr.push(k);if(!x.trs)x.trs=k;msg('Nytt spår: '+TRAILS[k].n+'!');dirty=1}
function trailTick(dt){const add=(x,y,k)=>{if(TRP.length>200||!pKeep())return;const c=TRAILS[k].c,p=poolGet('trp');p.x=x+(Math.random()-.5)*12;p.y=y+(Math.random()-.5)*5;p.t=.9;p.m=.9;p.c=c[Math.random()*c.length|0];TRP.push(p)};
 const chk=(id,x,y,k)=>{const lp=lastPos.get(id);if(!lp){lastPos.set(id,{x,y});return}const d=Math.hypot(x-lp.x,y-lp.y);if(d>200){lastPos.set(id,{x,y});return}if(d>13){add(x,y,k);lastPos.set(id,{x,y})}};
 const me=X10().trs;if(me&&TRAILS[me]&&P.dead<=0)chk('me',P.x,P.y,me);for(const q of peers.values())if(q.z===Z.z&&q.lk&&TRAILS[q.lk.tr])chk(q.id,q.x,q.y,q.lk.tr);
 for(const p of TRP){p.t-=dt;p.y-=dt*5}if(TRP.length)poolSweep('trp',TRP,p=>p.t>0)}
function drawTrails(){for(const p of TRP){const a=p.t/p.m;g.globalAlpha=a*.85;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,1.5+3*a,0,7);g.fill()}g.globalAlpha=1}
const _lkFull10=lkFull;lkFull=function(){const o=_lkFull10();const t=hero&&hero.x10&&hero.x10.trs;if(t)o.tr=t;return o};
const _fixLook10=fixLook;fixLook=function(l){const o=_fixLook10(l);if(l&&typeof l==='object'&&TRAILS[l.tr])o.tr=l.tr;return o};
/* ---------- 27 röstchatt ---------- */
let REC=null;
function micState(on){const b=$('#micB');if(b){b.classList.toggle('on',on);b.textContent=on?'● Lyssnar':'🎤'}}
function voiceSay(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){msg('Röstinmatning stöds inte i den här webbläsaren');return}if(REC){try{REC.stop()}catch(e){}REC=null;micState(false);return}
 let r;try{r=new SR()}catch(e){msg('Röstinmatning stöds inte här');return}r.lang='sv-SE';r.interimResults=false;r.maxAlternatives=1;REC=r;micState(true);
 r.onresult=e=>{const t=e.results&&e.results[0]&&e.results[0][0]?e.results[0][0].transcript:'';if(t){const old=chatCh;if(P.party)chatCh='p';sendChat(t);chatCh=old}};r.onend=()=>{REC=null;micState(false)};r.onerror=e=>{REC=null;micState(false);msg(e.error==='not-allowed'||e.error==='service-not-allowed'?'Mikrofonen är blockerad här':'Jag hörde inget')};try{r.start();msg('Prata nu · det du säger skickas till '+(P.party?'gruppen':'chatten'))}catch(e){REC=null;micState(false)}}
function ttsChat(m){try{if(!SETG.tts||m.sameTab||!window.speechSynthesis||!hero)return;const d=m.data||{};const ok=(d.ch==='p'&&P.party&&d.pid===P.party.id)||(d.ch==='w'&&d.to===myLab);if(!ok)return;const t=clean(d.t).slice(0,120),n=clean(d.n).slice(0,16);if(!t)return;const u=new SpeechSynthesisUtterance(n+' säger: '+t);u.lang='sv-SE';u.rate=1.05;speechSynthesis.speak(u)}catch(e){}}
/* ---------- 28 gruppsökare ---------- */
let LFG='';
PANELS.lfg=T2=>{T2.textContent='Gruppsökaren';pnlB.append(Pp(LFG?'Du söker grupp för: '+LFGA[LFG]+'. Andra spelare ser dig här.':'Välj vad du vill göra så syns du för andra som söker grupp.',''));
 pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},...Object.keys(LFGA).map(k=>Bt((LFG===k?'✓ ':'')+LFGA[k],()=>{LFG=LFG===k?'':k;pushPresence(performance.now()+1e6);renderPnl()},LFG===k?'gold':''))));
 const L=[...peers.values()].filter(q=>q.lf&&LFGA[q.lf]);pnlB.append(H3('Spelare som söker grupp ('+L.length+')'));
 if(!L.length){pnlB.append(Pp('Ingen söker grupp just nu. Sätt din egen status så hittar andra dig.'));return}
 pnlB.append(el('div',{className:'list'},...L.sort((a,b)=>(a.lf===LFG?-1:0)-(b.lf===LFG?-1:0)).map(q=>LI(ROLI[peerRole(q)]+' '+q.n+' · nivå '+q.l,ROLN[peerRole(q)]+' · '+(CL[q.c]?CL[q.c].n:'')+' · '+LFGA[q.lf]+' · '+(ZN[q.z]||''),q.lf===LFG?'#8fd0ff':'',Bt('Bjud in',()=>partyInvite(q),'gold'),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;const s=$('#chSel');if(s)s.value='w';closePnl();openChat()})))))};
/* ---------- 29 guildkrig ---------- */
let GW=null,gwUnsub=null,gwKey='';
const gkey=n=>'g'+hash(String(n).toLowerCase());
function gwSub(){const n=hero&&hero.guild?hero.guild.n:'';if(n===gwKey)return;gwKey=n;if(gwUnsub){try{gwUnsub()}catch(e){}gwUnsub=null}GW=null;if(!db||!n)return;try{gwUnsub=db.doc('gwar/'+gkey(n)).onSnapshot(s=>{const was=gwBonus();GW=s.exists?s.data()||null:null;if(was!==gwBonus()&&hero)recalc();if(pnlK==='gwar')renderPnl()},()=>{})}catch(e){}}
const GWBON=7*864e5;
const gwBonus=()=>!!(GW&&num(GW.bon)>Date.now());
function gwResult(d,last){const k=num(d.k)|0,dd=num(d.d)|0,won=k>dd;return{vs:'',until:0,k,d:dd,last,won:won?1:k===dd?0:-1,bon:won?Date.now()+GWBON:0,t:Date.now()}}
async function gwEndCheck(){if(!db||!GW||!GW.vs||!hero||!hero.guild||num(GW.until)>Date.now())return;const vs=GW.vs;try{await db.doc('gwar/'+gkey(hero.guild.n)).set(gwResult(GW,vs))}catch(e){}}
const gwOn=q=>!!(GW&&GW.vs&&q&&q.gn&&q.gn===GW.vs&&num(GW.until)>Date.now()&&Z&&ZLV[Z.z]&&!safeAt(P.x,P.y));
async function gwDeclare(vs){vs=clean(vs).slice(0,20);if(!db||!hero.guild){msg('Kräver klan och uppkoppling');return}if(!vs||vs.toLowerCase()===hero.guild.n.toLowerCase()){msg('Skriv namnet på en annan klan');return}if(GW&&GW.vs&&num(GW.until)>Date.now()){msg('Ni är redan i krig');return}
 const until=Date.now()+3*864e5,me=hero.guild.n,t=Date.now();try{const ob=s=>s&&s.exists?num((s.data()||{}).bon):0;const theirs=await db.doc('gwar/'+gkey(vs)).get();await db.doc('gwar/'+gkey(me)).set({vs,until,k:0,d:0,by:hero.name,t,bon:GW?num(GW.bon):0});await db.doc('gwar/'+gkey(vs)).set({vs:me,until,k:0,d:0,by:hero.name,t,bon:ob(theirs)});msg('Krig förklarat mot <'+vs+'> i 3 dagar!');if(room)room.emit('chat',{ch:'g',t:'Vi har förklarat krig mot <'+vs+'>!',n:hero.name,z:Z.z,pid:'',g:hero.guild.id,to:''}).catch(()=>{})}catch(e){msg('Det gick inte att förklara krig')}}
async function gwPeace(){if(!db||!hero.guild||!GW)return;const vs=GW.vs,me=hero.guild.n;try{await db.doc('gwar/'+gkey(me)).set(gwResult(GW,vs));await db.doc('gwar/'+gkey(vs)).set(gwResult({k:GW.d,d:GW.k},me));msg('Fred sluten med <'+vs+'>')}catch(e){msg('Det gick inte att sluta fred')}}
async function gwScore(){if(!db||!GW||!hero.guild)return;const vs=GW.vs;try{const ref=db.doc('gwar/'+gkey(vs)),s=await ref.get();if(s.exists){const d=s.data()||{};if(d.vs===hero.guild.n)await ref.set(Object.assign({},d,{k:(num(d.k)|0)+1}))}await db.doc('gwar/'+gkey(hero.guild.n)).set(Object.assign({},GW,{d:(num(GW.d)|0)+1}))}catch(e){}}
function onGwKill(){cntAdd('gwk');dirty=1}
PANELS.gwar=T2=>{T2.textContent='Klankrig';if(!hero.guild){pnlB.append(Pp('Gå med i eller grunda en klan för att kunna föra krig.',''));return}if(!db){pnlB.append(Pp('Klankrig kräver uppkoppling.',''));return}
 const on=GW&&GW.vs&&num(GW.until)>Date.now();pnlB.append(Pp('När två klaner är i krig kan medlemmarna attackera varandra var som helst i vildmarken (inte i städer och läger). Ett krig varar i 3 dagar. Klanen med flest segrar när kriget tar slut får segerbonus i 7 dagar: +20 % blockchans och +5 % liv. Den klan som håller Askfortet i Brandgapet får dessutom +5 % skada där.',''));
 if(on){pnlB.append(H3('I krig mot <'+GW.vs+'>'),kv([['Våra segrar',num(GW.k)|0],['Våra förluster',num(GW.d)|0],['Tid kvar',fmtT(num(GW.until)-Date.now())],['Förklarat av',clean(GW.by).slice(0,16)||'–']]),el('div',{className:'row'},Bt('Sluta fred',()=>gwPeace(),'red')));const en=[...peers.values()].filter(q=>q.gn===GW.vs);pnlB.append(H3('Fiender online ('+en.length+')'),en.length?el('div',{className:'list'},...en.map(q=>LI(q.n+' · nivå '+q.l,ZN[q.z]||'','#ff6b6b'))):Pp('Inga fiender syns just nu.'))}
 else{const inp=el('input',{placeholder:'Klanens namn',maxLength:20,className:'srch'});pnlB.append(H3('Förklara krig'),inp,el('div',{className:'row'},Bt('Förklara krig i 3 dagar',()=>gwDeclare(inp.value),'red')));if(GW&&GW.last)pnlB.append(Pp('Senaste kriget: mot <'+clean(GW.last).slice(0,20)+'> · '+(num(GW.k)|0)+' segrar, '+(num(GW.d)|0)+' förluster · '+(GW.won===1?'VINST':GW.won===0?'oavgjort':'förlust')))}
 if(gwBonus())pnlB.append(H3('Segerbonus aktiv'),Pp('+20 % blockchans och +5 % liv för hela klanen i '+fmtT(num(GW.bon)-Date.now())+' till.','','color:#ffd97a'))};
/* ---------- 30 butiker i hemmen ---------- */
PANELS.hbut=T2=>{T2.textContent='Din hembutik';pnlB.append(Pp('Allt du lägger ut i auktionshuset visas i din hembutik. Andra spelare kan besöka den genom att trycka på dig och välja ”Besök butik”.',''));
 pnlB.append(el('div',{className:'row'},Bt('Lägg ut varor',()=>{ahSeller='';ahTab='salj';openPnl('ah')},'gold'),Bt('Se din butik',()=>{if(!uid){msg('Kräver inloggning');return}ahSeller=uid;ahTab='kop';openPnl('ah')})))};
STL.hbut='Din hembutik';
const _plr10=PANELS.plr;PANELS.plr=T2=>{_plr10(T2);const q=peers.get(plrSel);if(q&&q.by&&db)pnlB.append(el('div',{className:'row'},Bt('Besök '+q.n+'s butik',()=>{ahSeller=q.by;ahTab='kop';openPnl('ah')},'gold')))};
/* ---------- 31 vänner online ---------- */
const ONL=new Set();let onlInit=false;
function friendTick(){if(!hero)return;const now=new Set();for(const q of peers.values())if(q.by)now.add(q.by);const came=[];for(const f of hero.fr){if(now.has(f.u)&&!ONL.has(f.u)){ONL.add(f.u);came.push(f.n)}else if(!now.has(f.u)&&ONL.has(f.u)){ONL.delete(f.u);if(onlInit)addChat('s','System',f.n+' loggade ut')}}
 if(came.length){if(onlInit){msg(came.join(', ')+' loggade in');for(const n of came)addChat('s','System',n+' loggade in')}else addChat('s','System','Vänner online: '+came.join(', '))}onlInit=true}
/* ---------- 32 mentor ---------- */
function mentorInfo(){if(!P.party)return null;let lo=hero.lvl,hi=hero.lvl,n=0;for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z)continue;n++;lo=Math.min(lo,q.l);hi=Math.max(hi,q.l)}return n?{lo,hi}:null}
const mentorXp=()=>{if(!hero||!P||!P.party)return 1;const i=mentorInfo();return i&&i.hi-hero.lvl>=15?1.3:1};
function mentorKill(){const i=mentorInfo();if(!i||hero.lvl-i.lo<15)return;const x=X10();x.mp++;if(x.mp%100===0){gainMat('orb',1);msg('Mentorbelöning: +1 legendarisk orb ('+x.mp+' mentorpoäng)')}}
/* ---------- 33 flytta och skala knappar ---------- */
const PADIDS=['bAtk','bA0','bA1','bA2','bA3','bA4','bRoll','bPot','bPar','bQk'];
let LAY={};try{LAY=JSON.parse(localStorage.getItem('mv_lay')||'{}')||{}}catch(e){LAY={}}
let layEdit=false;
function applyLay(){const s=num(LAY.s,1)||1;for(const id of PADIDS){const b=$('#'+id);if(!b)continue;const p=LAY[id];b.style.right=Array.isArray(p)?p[0]+'px':'';b.style.bottom=Array.isArray(p)?p[1]+'px':'';b.style.scale=s===1?'':String(s)}}
function saveLay(){try{localStorage.setItem('mv_lay',JSON.stringify(LAY))}catch(e){}}
function repairLay(){try{const seen={};let dup=false;for(const id of PADIDS){const p=LAY[id];if(!Array.isArray(p))continue;const k=p[0]+','+p[1];if(seen[k]){dup=true;break}seen[k]=1}if(dup){for(const id of PADIDS)delete LAY[id];saveLay()}}catch(e){}}
function layStart(){layEdit=true;closePnl();document.body.classList.add('layedit');$('#layX').hidden=false;msg('Dra knappar, minikarta, chatt och händelsebox dit du vill ha dem')}
function layStop(){layEdit=false;document.body.classList.remove('layedit');$('#layX').hidden=true;saveLay();saveLayP();msg('Knappar och paneler sparade')}
/* ---------- Fas B (c): flyttbara paneler (minikarta, chatt, händelsebox) ---------- */
/* Samma mönster som knapparna (LAY i mv_lay): positioner sparas i localStorage, här
   som [vänster, överkant] i px relativt #hud (som är fixed inset:0 = vyporten).
   Actionbarens knappar flyttas redan var för sig (PADIDS); här flyttas panelerna som enheter. */
const LAYP_IDS=['tr','chw','evt'];
let LAYP={};try{LAYP=JSON.parse(localStorage.getItem('mv_layp')||'{}')||{}}catch(e){LAYP={}}
function layPEl(id){return id==='tr'?document.querySelector('.tr'):id==='chw'?document.querySelector('.chw'):document.querySelector('.evt')}
function layPKey(el){return el.classList.contains('tr')?'tr':el.classList.contains('chw')?'chw':'evt'}
function saveLayP(){try{localStorage.setItem('mv_layp',JSON.stringify(LAYP))}catch(e){}}
/* left/top sätts med !important: body.pc .chw har left:8px!important i spelets CSS,
   och en vanlig inline-stil förlorar mot den — utan detta går chatten bara att dra vertikalt på PC */
function layPSet(b,l,t){b.style.setProperty('left',l+'px','important');b.style.setProperty('top',t+'px','important');b.style.right='auto';b.style.bottom='auto';b.style.transform='none'}
function applyLayP(){for(const id of LAYP_IDS){const b=layPEl(id);if(!b)continue;const p=LAYP[id];
 if(!Array.isArray(p)){b.style.left='';b.style.top='';b.style.right='';b.style.bottom='';b.style.transform='';continue}
 const l=Math.max(0,Math.min(innerWidth-b.offsetWidth,p[0])),t=Math.max(0,Math.min(innerHeight-b.offsetHeight,p[1]));
 layPSet(b,l,t)}}
/* ---------- 34 snabbanvändning ---------- */
const qkList=()=>FOODK.filter(k=>(hero.elix[k]||0)>0);
function qkCur(){const x=X10(),L=qkList();if(!L.length)return'';if(!L.includes(x.qk))x.qk=L[0];return x.qk}
function qkUse(){if(!hero||P.dead>0||layEdit)return;const k=qkCur();if(!k){msg('Ingen mat i väskan · laga mat hos kocken');return}hero.elix[k]--;hero.food={k,until:Date.now()+900000};recalc();msg(FOODN[k]+': '+FOODD[k]+' i 15 minuter');fxAdd({k:'ring',x:P.x,y:P.y,r:44,c:'#9be07a',t:.4,m:.4});dirty=1;qkDraw(true)}
function qkNext(){const L=qkList();if(!L.length){msg('Ingen mat i väskan');return}const x=X10();x.qk=L[(L.indexOf(x.qk)+1)%L.length];msg('Snabbval: '+FOODN[x.qk]);qkDraw(true)}
let qkK='';function qkDraw(force){const b=$('#bQk');if(!b||!hero)return;const k=qkCur(),s=k+(k?hero.elix[k]:0);if(s===qkK&&!force)return;qkK=s;b.querySelector('span').textContent=k?FOODN[k].split(' ').pop().slice(0,6):'Mat';b.querySelector('em').textContent=k?hero.elix[k]:0;b.style.opacity=k?'':'.55'}
/* ---------- 35 jämförelse, 36 sök ---------- */
const itemTxt=it=>((it.n||'')+' '+(it.b||'')+' '+(SLN[it.s]||'')+' '+(RAR[it.r]?RAR[it.r].n:'')+(it.set?' set':'')).toLowerCase();
let bagQ='',ahQ='';
function srchIn(get,set,ph){const i=el('input',{type:'search',placeholder:ph,value:get(),className:'srch',enterKeyHint:'search'});let tm=0;i.addEventListener('input',()=>{set(i.value);clearTimeout(tm);tm=setTimeout(()=>{const pos=i.selectionStart;renderPnl();const n=pnlB.querySelector('.srch');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}},400)});return i}
const bagSearch=()=>srchIn(()=>bagQ,v=>bagQ=v,'Sök i väskan…');
const ahSearch=()=>srchIn(()=>ahQ,v=>ahQ=v,'Sök i auktionshuset…');
const _bagGrid10=bagGrid;bagGrid=function(onSel,mark,list,size){if(!list&&pnlK==='inv'&&bagQ.trim()){const q=bagQ.trim().toLowerCase();return _bagGrid10(onSel,mark,hero.bag.filter(it=>itemTxt(it).includes(q)),size)}return _bagGrid10(onSel,mark,list,size)};
const ahMatch=l=>{const q=ahQ.trim().toLowerCase();if(!q)return true;const t=l.it?itemTxt(l.it):l.mt?String(MATN[l.mt]||l.mt).toLowerCase():'';return t.includes(q)};
/* ---------- 38 dela bild ---------- */
async function shareShot(){try{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');x.drawImage(cv,0,0);const s=c.width/1000,h=72*s;const gr=x.createLinearGradient(0,c.height-h*1.7,0,c.height);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.85)');x.fillStyle=gr;x.fillRect(0,c.height-h*1.7,c.width,h*1.7);
 x.textAlign='left';x.fillStyle='#ffd97a';x.font='800 '+Math.round(30*s)+'px Cinzel,serif';x.fillText(dispName(hero.name,hero.title),24*s,c.height-40*s);x.fillStyle='#e8dcc8';x.font='600 '+Math.round(18*s)+'px "Alegreya Sans",sans-serif';x.fillText(RC[hero.race].n+' '+CL[hero.cls].n+' · nivå '+hero.lvl+' · '+(ZN[Z.z]||''),24*s,c.height-15*s);x.textAlign='right';x.fillStyle='#d9a441';x.font='800 '+Math.round(22*s)+'px Cinzel,serif';x.fillText('MÖRKERVALV',c.width-24*s,c.height-17*s);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){msg('Kunde inte skapa bilden');return}const name='morkervalv-'+String(hero.name).replace(/[^A-Za-z0-9åäöÅÄÖ_-]/g,'')+'.png';let f=null;try{f=new File([blob],name,{type:'image/png'})}catch(e){}
 if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Mörkervalv',text:hero.name+' i Mörkervalv'});return}catch(e){if(e&&e.name==='AbortError')return}}
 const a=el('a',{href:URL.createObjectURL(blob),download:name});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},5000);msg('Bilden sparades')}catch(e){msg('Det gick inte att dela bilden här')}}
/* ---------- 39 värva vänner ---------- */
const REFURL='https://robinwuolle-cpu.github.io/morkervalv/';
const myRef=()=>uid?'MV'+(hash('ref:'+uid)%2176782336).toString(36).toUpperCase().padStart(6,'0'):'';
let refN=-1,refChk=false;
async function refRedeem(code){code=clean(code).toUpperCase().replace(/\s/g,'').slice(0,12);const x=X10();if(!db||!uid){msg('Kräver inloggning');return}if(x.refBy){msg('Du har redan använt en värvningskod');return}if(hero.lvl>20){msg('Koden kan bara lösas in upp till nivå 20');return}if(!/^MV[0-9A-Z]{6}$/.test(code)||code===myRef()){msg('Ogiltig kod');return}
 try{const ref=db.doc('refs/r'+hash('u:'+uid)),s=await ref.get();if(s.exists){x.refBy='används';dirty=1;msg('Ditt konto har redan använt en kod');renderPnl();return}await ref.set({u:uid,c:code,n:hero.name,t:Date.now()});x.refBy=code;hero.gold+=1000;gainMat('orb',2);msg('Välkommen! +1000 guld och +2 legendariska orbar');dirty=1;renderPnl()}catch(e){msg('Det gick inte att lösa in koden')}}
async function refCheck(){if(!db||!uid||!hero)return;try{const s=await db.collection('refs').where('c','==',myRef()).limit(60).get();const n=s.docs.length;refN=n;const cref=db.doc('refclaim/r'+hash('u:'+uid)),cs=await cref.get(),had=cs.exists?num((cs.data()||{}).n)|0:0;if(n>had){const k=n-had;await cref.set({u:uid,n,t:Date.now()});const x=X10();x.refc+=k;hero.gold+=2000*k;gainMat('orb',3*k);msg(k+(k>1?' vänner':' vän')+' har gått med via din kod! +'+2000*k+' guld och +'+3*k+' orbar');dirty=1}if(pnlK==='varva')renderPnl()}catch(e){}}
PANELS.varva=T2=>{T2.textContent='Värva vänner';const x=X10();if(!db||!uid){pnlB.append(Pp('Värvning kräver att du är inloggad.',''));return}const code=myRef();
 pnlB.append(Pp('Dela din kod. När en ny spelare löser in den får hen 1000 guld och 2 orbar, och du får 2000 guld och 3 orbar per värvad vän. Värva tre vänner för titeln Värvaren.',''),el('p',{textContent:code,style:'font:800 30px Cinzel,serif;letter-spacing:3px;color:#ffd97a;margin:8px 0'}),
  el('div',{className:'row'},Bt('Dela koden',async()=>{const t='Spela Mörkervalv med mig! Skapa en hjälte och skriv in min kod '+code+' under Värva vänner så får du 1000 guld och 2 orbar. '+REFURL;try{if(navigator.share){await navigator.share({title:'Mörkervalv',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);msg('Texten kopierades')}catch(e){msg('Koden: '+code)}},'gold'),Bt('Kolla värvningar',()=>refCheck())),Pp(refN>=0?'Värvade vänner: '+refN:'Tryck på Kolla värvningar för att se hur många du har värvat.'));
 pnlB.append(H3('Lös in en kod'));if(x.refBy)pnlB.append(Pp('Du har redan använt en värvningskod.'));else if(hero.lvl>20)pnlB.append(Pp('Koder kan bara lösas in upp till nivå 20.'));else{const inp=el('input',{placeholder:'MVXXXXXX',maxLength:12,className:'srch',autocapitalize:'characters'});pnlB.append(inp,el('div',{className:'row'},Bt('Lös in',()=>refRedeem(inp.value),'gold')))}};
/* ---------- 40 nyheter ---------- */
const NEWS=[['Version 10 · 40 nyheter',['Parera: tryck på sköldknappen precis innan en träff för att parera och bedöva fienden. Lite senare blockerar du 70 %.','Bossar har faser: röda linjer, eldpölar och lila novor visas på marken innan de slår. Spring ur dem!','Nya fiender: bågskyttar som håller avstånd och helare som läker sina vänner.','Kritiska träffar skakar skärmen, och fiender visar ikoner för gift, brand och andra effekter.','Stridslogg med skada per sekund under Meny.','Två nya zoner för nivå 55–60: Eldfjället och Isborgen (via Molntopparna).','Valvets djup har två nya våningar och en ny boss: Askdrottningen.','Schemalagda världsbossar: Glödtitanen varje kväll 20.00 och Världsormen på söndagar 19.00.','Runstenar med gåtor gömmer sig i varje zon.','Husdjur slåss med dig och går upp i nivå.','Fiske är nu ett minispel. Perfekt fångst ger dubbelt.','Fyra nya maträtter: fart, kritisk chans, erfarenhet och guld.','Högtidsbossar för påsk, midsommar, halloween och jul.','Samlingsalbum med belöningar, unika ryktesföremål, paragonträd, nya titlar för prestationspoäng, riftsäsonger med topplista och spår efter dig när du springer.','Röstinmatning till gruppchatten och uppläsning av gruppmeddelanden, gruppsökare, klankrig (vinnaren får +20 % block och +5 % liv i 7 dagar), hembutiker, vänaviseringar och mentorbonus (+30 % erfarenhet med en mycket högre gruppkamrat).','Flytta och förstora knapparna, snabbknapp för mat, jämförelse av föremål, sök i väskan och auktionshuset och ett ljust läge för solsken.','Dela bilder från fotoläget, värva vänner med en kod och den här nyhetssidan.','Bakom kulisserna: felrapporter, dagliga säkerhetskopior av din hjälte, fuskskydd, förladdning av zoner, GM-testläge och koden uppdelad i flera filer.']]];
PANELS.news=T2=>{T2.textContent='Nyheter';X10().nv=NEWSV;dirty=1;for(const [h,L] of NEWS)pnlB.append(H3(h),el('ul',{style:'margin:4px 0 0 18px;display:grid;gap:6px'},...L.map(t=>el('li',{textContent:t,style:'line-height:1.35'}))))};
/* ---------- GM: felrapporter ---------- */
let errList=null;
PANELS.errs=T2=>{T2.textContent='Felrapporter';if(!canGM){closePnl();return}pnlB.append(H3('På den här enheten'),ERRS.length?el('div',{className:'list'},...ERRS.slice().reverse().map(e=>LI(e.m,new Date(e.t).toLocaleString('sv-SE')+' · '+(e.z||'')+' · '+e.s,'#ff9c9c'))):Pp('Inga fel.'));
 if(!db)return;if(!errList){errList=[];db.collection('errs').orderBy('t','desc').limit(40).get().then(s=>{errList=s.docs.map(d=>d.data()||{});if(pnlK==='errs')renderPnl()}).catch(()=>{})}
 pnlB.append(H3('Från alla spelare'),errList.length?el('div',{className:'list'},...errList.map(e=>LI(clean(e.m).slice(0,200),new Date(num(e.t)).toLocaleString('sv-SE')+' · '+clean(e.n).slice(0,16)+' · '+clean(e.z).slice(0,12)+' · '+clean(e.s).slice(0,60),'#ff9c9c'))):Pp('Inga rapporter.'),el('div',{className:'row'},Bt('Uppdatera',()=>{errList=null;renderPnl()})))};
/* ---------- meny, inställningar, stil ---------- */
const _meny10=PANELS.meny;PANELS.meny=T2=>{_meny10(T2);const B=(t,f)=>{const b=el('button',{type:'button',className:'btn',textContent:t,style:'min-height:56px'});b.onclick=f;return b};
 pnlB.append(H3('Mer'),el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},B('Karaktär (C)',()=>{charTab='char';openPnl('char')}),typeof isAdmin==='function'&&isAdmin()?B('Redigera zon',()=>zeToggle(true)):null,B('Nyheter'+(X10().nv<NEWSV?' •':''),()=>openPnl('news')),B('Världsbossar',()=>openPnl('wboss')),B('Gruppsökare'+(LFG?' ✓':''),()=>openPnl('lfg')),B('Kontroller',()=>openPnl('ctrl')),B('Husdjur',()=>openPnl('pets')),B('Samlingsalbum',()=>openPnl('album')),B('Mästarträd'+(hero.lvl>ptUsed()?' •':''),()=>openPnl('ptree')),B('Riftsäsong',()=>openPnl('rseason')),B('Klankrig',()=>openPnl('gwar')),B('Stridslogg',()=>openPnl('dlog')),B('Värva vänner',()=>openPnl('varva'))))};
const _inv10=PANELS.inv;PANELS.inv=T2=>{_inv10(T2);if(invTab==='inst')instV10();else if(invTab==='stil')stilV10()};
function instV10(){const s=num(LAY.s,1)||1;pnlB.append(H3('Skärm och knappar'),el('div',{className:'row',style:'margin-top:0'},Bt('Ljust läge: '+(SETG.bright?'på':'av'),()=>{SETG.bright=SETG.bright?0:1;saveSet();document.body.classList.toggle('bright',!!SETG.bright);renderPnl()}),Bt('Knappstorlek: '+Math.round(s*100)+' %',()=>{const L=[1,1.15,1.3,.85,.92];LAY.s=L[(L.indexOf(s)+1)%L.length]||1;saveLay();applyLay();renderPnl()}),Bt('Flytta UI',()=>layStart()),Bt('Återställ layout',()=>{LAY={};LAYP={};saveLay();saveLayP();applyLay();applyLayP();renderPnl()})),Pp('Ljust läge gör spelet ljusare i solsken. Flytta UI: dra knappar, minikarta, chatt och händelsebox dit du vill och tryck på Klar.','small'));
 pnlB.append(H3('Röst'),el('div',{className:'row',style:'margin-top:0'},Bt('Läs upp grupp- och viskmeddelanden: '+(SETG.tts?'på':'av'),()=>{SETG.tts=SETG.tts?0:1;saveSet();renderPnl()})),Pp('Tryck på mikrofonen i chatten för att prata in ett meddelande till gruppen. Det fungerar bara om webbläsaren tillåter mikrofonen.','small'));
 const L=bakList();pnlB.append(H3('Säkerhetskopior'),Pp('Hjälten sparas automatiskt en gång per dag på den här enheten (de tre senaste dagarna).','small'),L.length?el('div',{className:'list'},...L.slice().reverse().map(b=>{const bt=Bt('Återställ',()=>{if(!bt.dataset.s){bt.dataset.s='1';bt.textContent='Säkert? Tryck igen';bt.classList.add('red');return}bakRestore(b)});return LI(b.d,'nivå '+b.l+' · '+(b.g|0)+' guld','',bt)})):Pp('Ingen kopia än.'));
 if(canGM){pnlB.append(H3('GM-testläge'),el('div',{className:'row',style:'margin-top:0;flex-wrap:wrap'},Bt('+1 nivå',()=>gmT(()=>{if(hero.lvl<60){hero.lvl++;hero.xp=0}})),Bt('+10 nivåer',()=>gmT(()=>{for(let i=0;i<10;i++){if(hero.lvl<60)hero.lvl++}hero.xp=0})),Bt('+100 000 guld',()=>gmT(()=>hero.gold+=1e5)),Bt('+100 orbar',()=>gmT(()=>gainMat('orb',100))),Bt('Legendariskt föremål',()=>gmT(()=>{if(!bagAdd(mkItem(hero.lvl,.99,hero.cls)))msg('Väskan är full')})),Bt('Mat x5 av allt',()=>gmT(()=>{for(const k of FOODK)hero.elix[k]=(hero.elix[k]||0)+5})),Bt('Gudaläge: '+(P.god?'på':'av'),()=>{P.god=!P.god;renderPnl()}),Bt('Högtid: '+(holiday()||'ingen'),()=>{const L2=['',...Object.keys(HOL)],c=holiday();let n=L2[(L2.indexOf(c)+1)%L2.length];try{if(n)localStorage.setItem('mv_hol',n);else localStorage.removeItem('mv_hol')}catch(e){}msg('Högtid: '+(n||'ingen')+' · gäller nya zoner efter omladdning');renderPnl()}),Bt('Felrapporter ('+ERRS.length+')',()=>openPnl('errs'))))}}
function gmT(f){if(!canGM)return;f();recalc();LK=look();dirty=1;msg('GM: klart');renderPnl()}
function stilV10(){const x=X10(),own=Object.keys(TRAILS).filter(k=>x.tr.includes(k));stPick('Spår när du springer',[{k:'',n:'Inget spår',c:'#a89c88'},...own.map(k=>({k,n:TRAILS[k].n,c:TRAILS[k].c[0]}))],x.trs||'',v=>{x.trs=v;LKF=lkFull()},Object.keys(TRAILS).length,own.length);stilLayout()}
/* ---------- kill, travel ---------- */
const _kill10=kill;kill=function(m){const was=m.dead;_kill10(m);if(!was&&m.dead&&hero)try{v10Kill(m)}catch(e){repErr(e.message,'v10Kill')}};
function v10Kill(m){const x=X10();if(m.rare&&!x.ar.includes(m.rare))x.ar.push(m.rare);if(hero.pet)petXp(m.boss||m.rare?10:m.el?3:1);mentorKill();
 if(m.cid&&String(m.cid).startsWith('sb:')){const b=SB.find(b=>m.cid.startsWith('sb:'+b.id+':'));if(b){gainMat('orb',b.o);bagAdd(mkItem(hero.lvl+2,.99,hero.cls));cntAdd('sb');msg(b.n+' har fallit! +'+b.o+' orbar och ett legendariskt föremål');snd('lvl')}}
 const h=holiday();if(h&&m.rare===HOL[h].boss){gainMat('orb',2);if(!x.hol.includes(h))x.hol.push(h);trailGive(HOL[h].tr);cntAdd('hol');msg(HOL[h].n+'-bossen är besegrad! +2 orbar')}dirty=1}
function v10Travel(to){TEL=[];ESH=[];if(FG)fishEnd(false);lastPos.clear();if(hero&&(WILD.includes(to)||isDung(to)||to==='raid'||to==='bg'))albAdd('zv',to)}
/* ---------- uppdatering och ritning ---------- */
let t10s=0,t10l=0,t10n=0,v10Err=0;
function v10Upd(dt,now){if(!hero||!Z)return;try{parCd-=dt;if(P.par&&performance.now()>P.par.until)P.par=null;telTick(dt);eshTick(dt);for(const m of mobs){if(!m.dead){bossMech(m,dt);healTick(m,dt)}}petTick(dt);fishTick(dt);trailTick(dt);preloadTick(dt);t10s-=dt;if(t10s<=0){t10s=.5;slow10()}}catch(e){if(v10Err++<3)repErr(e.message,'v10Upd')}}
function slow10(){const b=$('#bPar');if(b)b.style.setProperty('--cd',Math.max(0,parCd/3).toFixed(2));qkDraw();t10l-=.5;if(t10l>0)return;t10l=10;t10n++;
 friendTick();sbNotice();gwSub();gwEndCheck();riftSeason();if(t10n%3===1){sane();bakTick()}{const ap=achPts();if(ap>=150)trailGive('ljus');if(ap>=300)trailGive('stjarn')}
 if(!refChk&&db&&uid){refChk=true;refCheck()}
 const x=X10();if(x.nv<NEWSV){if(hero.lvl<3)x.nv=NEWSV;else if(!pnlK&&!CIN&&t10n>1)openPnl('news')}}
function v10Under(tm){if(!hero)return;try{drawTrails();drawSec(tm);drawTel()}catch(e){if(v10Err++<3)repErr(e.message,'v10Under')}}
function v10Over(tm){if(!hero)return;try{drawEsh();drawMobIcons()}catch(e){if(v10Err++<3)repErr(e.message,'v10Over')}}
/* ---------- knappar och tangenter ---------- */
{const pb=$('#bPar');if(pb)pb.addEventListener('pointerdown',e=>{e.preventDefault();parry()});
 const qb=$('#bQk');if(qb){let lt=0,long=false;qb.addEventListener('pointerdown',e=>{e.preventDefault();long=false;clearTimeout(lt);lt=setTimeout(()=>{long=true;qkNext()},450)});const end=()=>{clearTimeout(lt);if(!long)qkUse();long=true};qb.addEventListener('pointerup',end);qb.addEventListener('pointercancel',()=>{clearTimeout(lt);long=true})}
 const pad=$('#pad');if(pad){pad.addEventListener('pointerdown',e=>{if(!layEdit)return;const b=e.target.closest&&e.target.closest('.rb');if(!b||!PADIDS.includes(b.id))return;e.preventDefault();e.stopPropagation();const cs=getComputedStyle(b),R0=parseFloat(cs.right)||0,B0=parseFloat(cs.bottom)||0,sx=e.clientX,sy=e.clientY;
  const mv=ev=>{if(!layEdit)return;const nr=Math.max(0,Math.min(innerWidth-40,R0-(ev.clientX-sx))),nb=Math.max(0,Math.min(innerHeight-40,B0-(ev.clientY-sy)));b.style.right=nr+'px';b.style.bottom=nb+'px';LAY[b.id]=[Math.round(nr),Math.round(nb)]};const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true)};addEventListener('pointermove',mv);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)},true);
  for(const ev of ['click','pointerup'])pad.addEventListener(ev,e=>{if(layEdit&&e.target.closest&&e.target.closest('.rb')){e.stopPropagation();e.preventDefault()}},true)}
 /* Fas B (c): dra panelerna (.tr=minikarta+meny, .chw=chatt, .evt=händelsebox) i redigeringsläge */
 document.addEventListener('pointerdown',e=>{if(!layEdit)return;const t=e.target.closest&&e.target.closest('.tr,.chw,.evt');if(!t||e.target.closest('button,input,select,textarea'))return;e.preventDefault();e.stopPropagation();const r=t.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  const mv=ev=>{if(!layEdit)return;const l=Math.max(0,Math.min(innerWidth-r.width,ev.clientX-dx)),tp=Math.max(0,Math.min(innerHeight-r.height,ev.clientY-dy));layPSet(t,l,tp);LAYP[layPKey(t)]=[Math.round(l),Math.round(tp)]};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);saveLayP()};
  addEventListener('pointermove',mv);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)},true);
 for(const ev of ['click','pointerup'])document.addEventListener(ev,e=>{if(layEdit&&e.target.closest&&e.target.closest('.tr,.chw,.evt')&&!e.target.closest('button,input,select,textarea')){e.stopPropagation();e.preventDefault()}},true);
 const lx=$('#layX');if(lx)lx.addEventListener('click',layStop);const ps=$('#photoShare');if(ps)ps.addEventListener('click',shareShot);
 const ci=$('#chatIn');if(ci&&ci.after&&!$('#micB')){const mb=el('button',{type:'button',className:'btn',id:'micB',textContent:'🎤',ariaLabel:'Prata in ett meddelande'});mb.addEventListener('click',voiceSay);ci.after(mb)}
 addEventListener('keydown',e=>{if(!hero||typing())return;const k=e.key.toLowerCase();if(FG&&(k===' '||k==='f')){e.preventDefault();e.stopImmediatePropagation();reelHeld=true;return}if(k==='r')parry();if(k==='z')qkUse()},true);
 addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k===' '||k==='f')reelHeld=false},true);
 addEventListener('blur',()=>{reelHeld=false},true);
 repairLay();applyLay();applyLayP();document.body.classList.toggle('bright',!!SETG.bright)}


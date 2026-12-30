/* Mörkervalv · 11-start */
/* =================== start, characters =================== */
let cls='krigare',race='bask',app=fixAp(defAp('bask')),rReady=0;
let prevF=Math.PI/2,prevDrag=null;
function drawPrev(){drawPrevOn($('#prev'),cls,race,{w:CL[cls].w,ap:app},prevF)}
{const pv=$('#prev');if(pv){pv.style.touchAction='none';pv.style.cursor='grab';
 pv.addEventListener('pointerdown',e=>{e.preventDefault();prevDrag={x:e.clientX,f:prevF};try{pv.setPointerCapture(e.pointerId)}catch(_){}pv.style.cursor='grabbing'});
 pv.addEventListener('pointermove',e=>{if(!prevDrag)return;prevF=prevDrag.f-(e.clientX-prevDrag.x)*.025;drawPrev()});
 const up=()=>{prevDrag=null;pv.style.cursor='grab'};pv.addEventListener('pointerup',up);pv.addEventListener('pointercancel',up)}
 const rl=$('#rotL'),rr=$('#rotR'),rf=$('#rotF');if(rl)rl.onclick=()=>{prevF+=Math.PI/4;drawPrev()};if(rr)rr.onclick=()=>{prevF-=Math.PI/4;drawPrev()};if(rf)rf.onclick=()=>{prevF=Math.PI/2;drawPrev()}}
let mkOpen='';
function picker(){const cats=$('#mkCats');if(!cats)return;const C=Object.keys(CL).filter(c=>!CL[c].hidden),fem=(app[9]|0)===1;
 /* v458 kompakt skapa hjälte (Robin): Namn, Klass, Hår (stil+färg samma rad), Skägg bara man. Ras-raden bort. v459: Detaljer-raden bort helt (Robin) — målning/ögon/kropp/horn/svans/ärr får default för nya hjältar. */
 const CI={krigare:'⚔️',paladin:'🛡️',rogue:'🗡️',magiker:'🔮',prast:'✨'};
 const gen=$('#mkGen');if(gen)gen.replaceChildren(...GEN.map((v,j)=>{const b=el('button',{type:'button',textContent:v,on:()=>{setGen(app,j);picker()}});b.setAttribute('aria-pressed',String((app[9]|0)===j));return b}));
 const ar=(t,f)=>{const b=el('button',{type:'button',className:'ar',textContent:t,on:f});return b};
 const stepper=(label,list,i)=>el('span',{className:'mkStep'},ar('‹',()=>{app[i]=(app[i]-1+list.length)%list.length;picker()}),el('span',{textContent:list[app[i]|0]}),ar('›',()=>{app[i]=(app[i]+1)%list.length;picker()}));
 const catRow=(k,label,valNode,stepFn,bodyFn)=>{const open=mkOpen===k;
  const cl=el('button',{type:'button',className:'cl',on:()=>{mkOpen=open?'':k;picker()}},el('b',{textContent:label}),el('span',null,valNode,document.createTextNode(open?' ▴':' ▾')));cl.setAttribute('aria-expanded',String(open));
  const box=el('div',{className:'cat'+(open?' open':'')},el('div',{className:'catH'},cl,ar('‹',()=>stepFn(-1)),ar('›',()=>stepFn(1))));
  if(open)box.append(el('div',{className:'catB'},bodyFn()));return box};
 const clsBody=()=>{const d=el('div',{className:'cls',role:'radiogroup'});d.append(...C.map(k=>{const b=el('button',{type:'button',on:()=>{cls=k;mkOpen='';picker()}},el('span',{textContent:CI[k]||'★',style:'font-size:20px'}),el('b',{textContent:CL[k].n,style:'color:'+CL[k].col}),el('small',{textContent:CL[k].d}));b.setAttribute('aria-pressed',String(k===cls));return b}));return d};
 const dots=el('span',{className:'mkDots'},...HC.map((c,j)=>{const b=el('button',{type:'button',style:'background:'+c,on:()=>{app[1]=j;picker()}});b.setAttribute('aria-pressed',String((app[1]|0)===j));b.setAttribute('aria-label','Hårfärg '+(j+1));return b}));
 const rows=[
  catRow('cls','Klass',document.createTextNode((CI[cls]||'★')+' '+CL[cls].n),d=>{cls=C[(C.indexOf(cls)+d+C.length)%C.length];picker()},clsBody),
  el('div',{className:'mkRow'},el('b',{textContent:'Hår'}),stepper('Frisyr',HS,0),dots)];
 if(!fem)rows.push(el('div',{className:'mkRow'},el('b',{textContent:'Skägg'}),stepper('Skägg',BD,2)));
 cats.replaceChildren(...rows);
 $('#mkSum').textContent=GEN[app[9]|0]+' · '+CL[cls].n;drawPrev()}
(function prevLoop(){if(!$('#newF').hidden&&!$('#start').hidden)drawPrev();setTimeout(()=>requestAnimationFrame(prevLoop),40)})();
function mergeR(a,b){const m=new Map();for(const h of [...a,...b]){const o=m.get(h.id);if(!o||h.t>o.t)m.set(h.id,h)}return[...m.values()]}
function setRoster(list,del){rosterDel=[...new Set([...rosterDel,...del])];roster=list.filter(h=>!rosterDel.includes(h.id)).sort((x,y)=>y.t-x.t).slice(0,8)}
function showMk(on){$('#start').classList.toggle('mk',!!on);$('#newF').hidden=!on;$('#selP').hidden=!!on;$('#start').scrollTop=0;if(on){$('#nm').value='';mkOpen='';prevF=Math.PI/2;for(let i=3;i<=8;i++)app[i]=0;picker()}else renderRoster()}
function renderRoster(){const c=$('#cont');c.replaceChildren();$('#warn').hidden=roster.length<8;$('#bNew').hidden=true;
 const pm=$('#bPlayMain');if(pm){pm.hidden=!roster.length;if(roster.length){pm.innerHTML='Enter World<span class="pmSub">('+String(roster[0].name).replace(/[<>&]/g,'')+')</span>';pm.onclick=()=>begin(roster[0])}}
 $('#start').classList.add('hasHero');
 const CI={krigare:'⚔️',paladin:'🛡️',rogue:'🗡️',magiker:'🔮',prast:'✨'};
 const cards=roster.map(h=>{const del=el('button',{className:'del',type:'button',textContent:'✕',title:'Radera hjälten'});
  del.setAttribute('aria-label','Radera '+h.name);
  del.onclick=()=>{const m=$('#delModal');$('#delTxt').textContent='Är du säker på att du vill radera '+h.name+'? Det går inte att ångra.';m.hidden=false;
   $('#delNo').onclick=()=>{m.hidden=true};
   $('#delYes').onclick=()=>{m.hidden=true;roster=roster.filter(x=>x.id!==h.id);rosterDel.push(h.id);writeRoster();renderRoster()};
   m.onclick=e=>{if(e.target===m)m.hidden=true}};
  const col=(CL[h.cls]&&CL[h.cls].col)||'#c9a26a',zon=h.loc&&ZN[h.loc.z]?ZN[h.loc.z]:'';
  return el('div',{className:'rc',style:'border-left:3px solid '+col},el('span',{className:'ava',textContent:CI[h.cls]||'★',style:'border-color:'+col}),el('div',{className:'who'},el('b',{textContent:h.name}),el('small',{textContent:CL[h.cls].n+(zon?' · 📍 '+zon:'')})),el('span',{className:'lvb',textContent:'Nv '+h.lvl}),el('button',{className:'btn gold',type:'button',textContent:'Spela',on:()=>begin(h)}),del)});
 for(let i=roster.length;i<3;i++)cards.push(el('div',{className:'rc empty'},el('span',{className:'ava',textContent:'+'}),el('div',{className:'who'},el('b',{textContent:'Tom plats'}),el('small',{textContent:'En ny legend väntar'})),el('button',{className:'btn gold',type:'button',textContent:'Skapa karaktär',on:()=>{if(roster.length>=8){msg('Du har redan 8 hjältar');return}showMk(1)}})));
 c.append(el('h3',{className:'small',textContent:'Dina hjältar',style:'margin-bottom:6px'}),el('div',{className:'roster'},...cards))}
{let c=[],del=[];try{const r=JSON.parse(localStorage.getItem(RKEY)||'null');if(r){c=(Array.isArray(r.c)?r.c:[]).map(fixHero).filter(Boolean);del=Array.isArray(r.del)?r.del.map(String):[];if(Array.isArray(r.stash))stash=fixList(r.stash,24)}}catch(e){}
 try{const old=fixHero(JSON.parse(localStorage.getItem(KEY)||'null'));if(old){old.id='gammal';c.push(old)}}catch(e){}setRoster(mergeR(c,[]),del)}
picker();renderRoster();
{const bd=$('#bDice');if(bd)bd.onclick=()=>{const N=['Asta','Björn','Ebbe','Freja','Grim','Hilda','Ivar','Liv','Maja','Rune','Saga','Tor','Ulf','Ylva','Åsa','Örjan','Sigrid','Varg','Eira','Nils'];$('#nm').value=N[Math.floor(Math.random()*N.length)];$('#nm').focus()}}
$('#bNew').onclick=()=>{if(roster.length>=8){msg('Du har redan 8 hjältar');return}showMk(1)};$('#bBack').onclick=()=>showMk(0);
$('#bOut').hidden=!window.MV_FIREBASE;$('#bOut').onclick=async()=>{try{const u=await window.claude.use('user');if(u&&u.signOut)await u.signOut();else location.reload()}catch(e){location.reload()}};
cloud().then(r=>{rReady=1;if(r)setRoster(mergeR(roster,r.list),r.del);if(!hero&&!$('#start').classList.contains('mk')){renderRoster()}},()=>{rReady=1;if(!hero&&!$('#start').classList.contains('mk'))renderRoster()});
$('#newF').addEventListener('submit',e=>{e.preventDefault();const n=clean($('#nm').value).slice(0,16);if(!n){$('#nm').focus();return}if(roster.length>=8){msg('Du har redan 8 hjältar');return}$('#nm').value='';const h=newHero(n,cls,race);h.app=fixAp(app);begin(h)});
function begin(h){hero=h;P.lastAct=-1e9;P.bE=0;P.bF=0;P.dead=0;P.immCd=0;P.form=0;P.mounted=false;P.stealth=false;P.stCdUntil=0;P.vanishUntil=0;P.cmbUntil=0;P._inCombat=false;P.wg=0;P.buffs={};P.db={};P.acd=[0,0,0,0,0];P.cp=null;P.duel=null;P.party=null;P.dm=null;P.hot=null;P.em=null;P.lastAct=performance.now();lastK=null;gData=null;fortD=null;$('#bForm').hidden=h.cls!=='druid';try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();music()}catch(e){}ensureDaily();guildSub();fortLoad();if(hero.cls==='warlock'&&hero.tal.spec==='demono')P.cp={k:'imp',t:0,x:0,y:0,acd:0};LK=look();S=st();P.hp=S.mhp;P.mp=S.mmp;$('#start').hidden=true;document.body.classList.add('playing');lockLandscape();$('#bGm').hidden=!canGM;pfK='';P.leap=null;P.lh=0;P.gate=null;AIM=null;resize();lastJ='';{const l=hero.loc;if(l&&okZ(l.z)){const zn=getZone(l.z),zx=Math.max(T*1.5,Math.min((zn.N-1.5)*T,num(l.x))),zy=Math.max(T*1.5,Math.min((zn.N-1.5)*T,num(l.y)));travel(l.z,{x:zx,y:zy});if(blocked(P.x,P.y,P.r))landSafe()}else travel('stad')}P.px=P.x;P.py=P.y;if(P.cp){P.cp.x=P.x;P.cp.y=P.y}LKF=lkFull();P.roll=null;P.auto=null;CIN=null;startVaultArrival();loginCheck();checkUnlocks();save();msg('Välkommen tillbaka, '+hero.name+' · '+(ZN[Z.z]||'Kronstad'));
 try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function toStart(){if(TR)tradeCancel(true);if(P.party)partyLeave();topWrite();save();closePnl();if(gUnsub){gUnsub();gUnsub=null}hero=null;Z=null;mobs=[];poolClear('shots',shots);loot=[];document.body.classList.remove('playing');$('#start').hidden=false;showMk(0);
 if(room)room.presence({z:null,x:null,y:null,b:null,exit:1}).catch(()=>{});presK=''}
addEventListener('pagehide',event=>{
 if(!event.persisted&&hero&&room?.leave)room.leave().catch(()=>{});
});
let last=performance.now(),nextF=0,bspAct=0,bspIv=1000/60,fcA=8,cap30=0;/* steg 5: bildrutekostnad EMA + 30fps-auto-latch */
/* Batterisparläge (Robin 2026-12-16 "mobilen blir varm"): ritningen (fyllnad av ~1,3 Mpx canvas 60 ggr/s)
   är det som kostar, JS är litet. Auto på pekskärm: 60 fps när man rör sig/slåss, 30 fps när man står
   still eller har en meny öppen. På: alltid 30 fps + lägre upplösning. Av: alltid 60 fps. */
function bspMode(){try{return (typeof SETG!=='undefined'&&SETG.bsp)||'auto'}catch(e){return 'auto'}}
function frameIv(now){const m=bspMode();if(m==='av')return 1000/60;if(m==='pa')return 1000/30;
 /* Steg 5 (Robin 2026-12-22): jämn 30 fps slår pendlande 35-50 på gammal
    laptop. Auto: kostar update+draw ihållande >20 ms/frame kapas till
    30 fps (även PC); släpper först när kostnaden är <14 ms igen
    (hysteresis, ingen pendling). Manuellt val finns redan: Batterispar
    På = alltid 30. */
 if(fcA>20)cap30=1;else if(fcA<14)cap30=0;
 if(cap30)return 1000/30;
 if(!(navigator.maxTouchPoints>0))return 1000/60;
 try{if(joy||keys.size||atkHeld||(typeof inCombat==='function'&&hero&&inCombat())||(typeof chan!=='undefined'&&chan))bspAct=now}catch(e){bspAct=now}
 let menu=0;try{menu=(typeof pnlK!=='undefined'&&pnlK)||(typeof lqBox!=='undefined'&&lqBox&&lqBox.style.display==='block')}catch(e){}
 if(menu)return 1000/20;/* 8: meny-vila 20 fps (update/online fortsätter, bara ritningen vilar) */return now-bspAct<2500?1000/60:1000/30}
function frame(now){/* Surfplatta (Robin 2026-12-15): tak 60 fps på skärmar över 60 Hz
 (Pad 6 är 144 Hz) — loopen var okapad och försökte köra 144 fps, vilket
 ger värme/strypning och FPS-trösklarna förutsätter 60. Fasbevarande
 schema: nästa tidpunkt flyttas 16,67 ms i taget, för tidiga rAF hoppas
 över. På 60 Hz-skärm körs varje frame som förut. */
 if(nextF&&now<nextF-1.5){requestAnimationFrame(frame);return}
 bspIv=frameIv(now);if(nextF<now-bspIv)nextF=now;nextF+=bspIv;
 const rdt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;if(bspIv<20)perfTick(rdt);let dt=rdt; /* Robin 2026-12-15: hitstop/slowmotion borttagen — dt skalas aldrig ner vid krit/explosion/bossdöd */flash-=rdt*1.4;for(const b of bolts)b.t-=rdt;if(bolts.length&&bolts.every(b=>b.t<=0))bolts=[];if(hero&&Z){const fa=performance.now();try{const _t0=performance.now();if(GM.on){draw(now);gmOverlay(now)}else{update(dt,now);const _t1=performance.now();draw(now);if(typeof perfMark==='function'){perfMark('upd',_t1-_t0);perfMark('draw',performance.now()-_t1)}}const _t2=performance.now();v5Tick(rdt);if(typeof perfMark==='function')perfMark('hud',performance.now()-_t2)}catch(e){frameErr(e)}const fd=performance.now()-fa;fcA=fcA*.95+fd*.05;if(typeof thermTick==='function')thermTick(rdt,fcA);if(fd>400&&typeof repErr==='function')repErr('Lång frame '+Math.round(fd)+' ms · loot '+loot.length+' · väska '+hero.bag.length+'/'+BAG+' · zon '+(Z&&Z.z),'prestanda')}requestAnimationFrame(frame)}
/* =================== animerad lore: introfilm för nya hjältar, kan ses igen från menyn =================== */
const LORE=[
 {d:8.5,t:['Långt innan Kronstads murar restes fanns Valvet,','en port djupt under jorden, mellan vår värld och Avgrunden.']},
 {d:8,t:['De gamla kungarna byggde sina gyllene städer ovanpå porten.','De trodde att sten och guld kunde hålla mörkret borta.']},
 {d:8.5,t:['Men Ärkedemonen hörde deras girighet, och svarade.','Den gamla världen föll, och Sandhavet begravde den.']},
 {d:8,t:['Ur askan steg Nidhögg, draken som gnager på världens rötter.','I tusen år vaktade hon Valvets port.']},
 {d:8.5,t:['De överlevande byggde Kronstad på ruinerna.','Siaren Ilvara svor att hålla vakt över sigillen.']},
 {d:8.5,t:['Nu har sigillen spruckit. Kylan sprider sig från Rimdalen,','och demoner kryper upp ur Brandgapet.']},
 {d:9,t:['I sin sal väntar Ärkedemonens fyra väktare,','hungriga på själar.']},
 {d:10,t:['Kronstad behöver en hjälte.','Ilvara har kallat på dig.']}];
const LR={on:0,i:0,t:0,el:null,cv:null,cx:null,last:0,pt:[],stars:null};
function loreShow(){if(LR.on)return;LR.on=1;LR.i=0;LR.t=0;LR.pt=[];LR.outgoing=null;LR.wingAudioAt=null;LR.last=performance.now();
 const ov=el('div',{id:'loreOv',style:'position:fixed;inset:0;z-index:100001;background:#000;touch-action:none;user-select:none'});
 const cv=el('canvas',{style:'position:absolute;inset:0;width:100%;height:100%'});
 const sk=el('button',{type:'button',className:'btn',textContent:'Hoppa över',style:'position:absolute;right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));z-index:2;min-height:40px;opacity:.85'});
 sk.onclick=e=>{e.stopPropagation();loreEnd()};
 ov.addEventListener('pointerdown',e=>{if(e.target===sk)return;const sc=LORE[LR.i];if(!sc)return;if(LR.t<sc.d-1.2)LR.t=sc.d-1.2});
 ov.append(cv,sk);document.body.append(ov);LR.el=ov;LR.cv=cv;LR.cx=cv.getContext('2d');
 LR.stars=Array.from({length:160},()=>({x:Math.random(),y:Math.random()*.75,r:Math.random()*1.4+.3,p:Math.random()*6.28}));
 requestAnimationFrame(loreFrame)}
function loreEnd(){if(!LR.on)return;LR.on=0;LR.outgoing=null;if(LR.el){const e=LR.el;e.style.transition='opacity .6s';e.style.opacity='0';setTimeout(()=>e.remove(),650)}LR.el=null;}
// Målpunkt, åkriktning och zoom för varje scen. Det målade området har marginal för kameran.
const loreCamera=[
 [.50,.45,0,-.013,.09],[.45,.49,.038,0,.06],
 [.51,.49,-.02,.022,.09],[.53,.39,0,0,0],
 [.49,.52,.028,0,.07],[.50,.43,0,.018,.10],
 [.50,.47,0,.009,.065],[.57,.48,-.018,0,-.055]
];
const loreEase=x=>{const n=Math.max(0,Math.min(1,x));return n*n*(3-2*n)};
function loreFrame(now){if(!LR.on)return;const dt=Math.min(.05,(now-LR.last)/1000);LR.last=now;
 const cv=LR.cv,dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 const c=LR.cx;c.setTransform(dpr,0,0,dpr,0,0);LR.t+=dt;const sc=LORE[LR.i];if(!sc){loreEnd();return}
 if(LR.t>=sc.d){LR.i++;LR.t=0;LR.pt=[];if(!LORE[LR.i]){loreEnd();return}}
 const S=LORE[LR.i],t=LR.t,k=t/S.d;
 const [fx,fy,dx,dy,zoom]=loreCamera[LR.i];
 const travel=loreEase(k),z=1+(zoom<0?.075:.02)+zoom*travel;
 c.clearRect(0,0,w,h);c.save();
 c.translate(w*(fx+dx*travel),h*(fy+dy*travel));c.scale(z,z);c.translate(-w*fx,-h*fy);
 try{LSC[LR.i](c,w,h,t,k,dt)}catch(e){}
 for(const p of LR.pt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}LR.pt=LR.pt.filter(p=>p.l>0);
 for(const p of LR.pt){c.globalAlpha=Math.min(1,p.l)*p.a;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}
 c.restore();
 // Spara den sista rena bilden för en kort övertoning under nästa scens första bildrutor.
 if(S.d-t<=.075&&LR.i<LORE.length-1){
  if(!LR.outgoing)LR.outgoing=document.createElement('canvas');
  const plate=LR.outgoing;
  if(plate.width!==cv.width||plate.height!==cv.height){plate.width=cv.width;plate.height=cv.height}
  const pc=plate.getContext('2d');pc.clearRect(0,0,plate.width,plate.height);
  pc.drawImage(cv,0,0);LR.outgoingScene=LR.i;
 }
 if(LR.outgoing&&LR.outgoingScene===LR.i-1&&t<.85){
  c.globalAlpha=1-loreEase(t/.85);c.drawImage(LR.outgoing,0,0,w,h);c.globalAlpha=1;
 }
 const bar=h*.11;
 c.fillStyle='#000';c.fillRect(0,0,w,bar);c.fillRect(0,h-bar,w,bar);
 const fs=Math.max(13,Math.min(22,w/44)),textY=h-bar-fs*.75;
 const shade=c.createLinearGradient(0,textY-fs*3,0,h-bar);
 shade.addColorStop(0,'rgba(6,4,10,0)');shade.addColorStop(1,'rgba(6,4,10,.88)');
 c.fillStyle=shade;c.fillRect(0,textY-fs*3,w,h-bar-(textY-fs*3));
 c.font='600 '+fs+'px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.shadowColor='#080509';c.shadowBlur=6;c.fillStyle='#fff0d6';
 const out=loreEase((S.d-.15-t)/.8);
 S.t.forEach((ln,j)=>{
  c.globalAlpha=loreEase((t-.6-j*1.6)/1.05)*out;
  c.fillText(ln,w/2,textY-(1-j)*fs*1.35,w*.90);
 });
 c.shadowBlur=0;c.globalAlpha=1;
 const f=LR.i===0?1-loreEase(t/.85):LR.i===LORE.length-1?1-loreEase((S.d-t)/1.1):0;
 if(f>0){c.fillStyle='rgba(0,0,0,'+f+')';c.fillRect(0,0,w,h)}
 // framsteg
 c.fillStyle='rgba(255,220,160,.35)';c.fillRect(0,h-3,w*((LR.i+k)/LORE.length),3);
 requestAnimationFrame(loreFrame)}
function lSky(c,w,h,a,b,d){const g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,a);g2.addColorStop(.6,b);g2.addColorStop(1,d||b);c.fillStyle=g2;c.fillRect(-w*.1,-h*.1,w*1.2,h*1.2)}
function lStars(c,w,h,t,al){for(const s of LR.stars){c.globalAlpha=al*(.5+.5*Math.sin(t*2+s.p));c.fillStyle='#fff';c.beginPath();c.arc(s.x*w,s.y*h,s.r,0,7);c.fill()}c.globalAlpha=1}
function lGlow(c,x,y,r,col,a){const g2=c.createRadialGradient(x,y,0,x,y,r);g2.addColorStop(0,col);g2.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a==null?1:a;c.fillStyle=g2;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1}
function lPart(x,y,vx,vy,r,c,l,a){if(LR.pt.length<400)LR.pt.push({x,y,vx,vy,r,c,l,a:a==null?1:a})}
function lCity(c,w,h,base,col,tilt,sink){c.fillStyle=col;const tw=[[.08,.22,.05],[.16,.34,.04],[.24,.18,.07],[.33,.46,.05],[.41,.27,.06],[.5,.58,.06],[.58,.3,.05],[.66,.4,.05],[.74,.2,.07],[.83,.36,.04],[.9,.24,.06]];
 tw.forEach(([x,ht,wd],i)=>{const X=x*w,hh=ht*h*.62,ww=wd*w,s=(sink||0)*(.6+.4*Math.sin(i*2.3)),r=(tilt||0)*Math.sin(i*1.7);c.save();c.translate(X,base+s*h*.5);c.rotate(r);
  c.fillRect(-ww/2,-hh,ww,hh);c.beginPath();if(i%3===0){c.arc(0,-hh,ww*.55,Math.PI,0)}else{c.moveTo(-ww*.6,-hh);c.lineTo(0,-hh-ww*1.6);c.lineTo(ww*.6,-hh)}c.fill();c.restore()});
 c.fillRect(-w*.1,base,w*1.2,h)}
const LSC=[
 // 0: Valvet, porten under jorden
 (c,w,h,t)=>{lSky(c,w,h,'#05040c','#0d0820','#120a18');lStars(c,w,h,t,1);const gy=h*.62;
  c.fillStyle='#07050a';c.beginPath();c.moveTo(-w*.1,gy);for(let x=-w*.1;x<=w*1.1;x+=w/24)c.lineTo(x,gy-Math.sin(x*.013)*h*.03-Math.sin(x*.041)*h*.015);c.lineTo(w*1.1,h*1.1);c.lineTo(-w*.1,h*1.1);c.fill();
  const cx=w/2,cy=h*.56,R=Math.min(w,h)*.24,p=.7+.3*Math.sin(t*2);lGlow(c,cx,cy,R*2.2,'rgba(150,60,255,.55)',p);
  c.save();c.translate(cx,cy);c.scale(1,.32);c.strokeStyle='rgba(200,140,255,'+(.5+.4*p)+')';c.lineWidth=3;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.lineWidth=1.5;c.beginPath();c.arc(0,0,R*.78,0,7);c.stroke();
  c.rotate(t*.3);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle='rgba(230,190,255,.9)';c.fillRect(R*.86,-3,7,6)}c.restore();
  if(Math.random()<.5)lPart(cx+(Math.random()-.5)*R*1.4,cy,(Math.random()-.5)*8,-20-Math.random()*30,1.5+Math.random()*1.5,'#c08aff',2.5,.8)},
 // 1: de gyllene städerna
 (c,w,h,t)=>{lSky(c,w,h,'#3a1d3a','#e7924a','#f6c46a');lGlow(c,w*.5,h*.6,Math.max(w,h)*.5,'rgba(255,220,140,.9)',.9);c.fillStyle='#fff3c8';c.beginPath();c.arc(w*.5,h*.6,h*.09,0,7);c.fill();
  lCity(c,w,h,h*.72,'#4a2416');c.fillStyle='rgba(255,200,90,.85)';for(let i=0;i<40;i++){const x=((i*97)%100)/100*w,y=h*.72-((i*53)%40)/100*h*.5;if(Math.sin(t*3+i)>-.6)c.fillRect(x,y,3,4)}
  if(Math.random()<.3)lPart(Math.random()*w,h*.9,(Math.random()-.5)*6,-12,1.2,'#ffd88a',3,.6)},
 // 2: fallet
 (c,w,h,t,k)=>{lSky(c,w,h,'#1a0505','#7a1a0c','#c0461a');const sh=Math.sin(t*40)*Math.max(0,1-Math.abs(k-.35)*4)*4;c.save();c.translate(sh,0);
  lGlow(c,w*.5,h*.35,w*.45,'rgba(255,60,20,.5)',.8+.2*Math.sin(t*5));
  // demonens ögon i skyn
  const ea=Math.min(1,t/2);c.globalAlpha=ea;c.fillStyle='#ffdd55';[-1,1].forEach(s=>{c.save();c.translate(w*.5+s*w*.07,h*.24);c.rotate(s*.25);c.beginPath();c.ellipse(0,0,w*.035,h*.012,0,0,7);c.fill();c.restore()});c.globalAlpha=1;
  lCity(c,w,h,h*.72,'#1c0806',.25*k,k*.5);
  // sanden stiger
  const sy=h*(.98-k*.36);c.fillStyle='#b88a4a';c.beginPath();c.moveTo(-w*.1,sy);for(let x=-w*.1;x<=w*1.1;x+=w/30)c.lineTo(x,sy+Math.sin(x*.02+t)*h*.02);c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();c.restore();
  for(let i=0;i<3;i++)lPart(Math.random()*w,-10,(Math.random()-.3)*20,40+Math.random()*60,1+Math.random()*2,Math.random()<.5?'#ff7a3a':'#4a3a36',4,.8)},
 // 3: Nidhögg över månen
 (c,w,h,t,k)=>{lSky(c,w,h,'#020309','#0a1530','#101a2a');lStars(c,w,h,t,.8);const mx=w*.62,my=h*.36,mr=Math.min(w,h)*.2;lGlow(c,mx,my,mr*2.4,'rgba(200,220,255,.35)');
  c.fillStyle='#e8ecf4';c.beginPath();c.arc(mx,my,mr,0,7);c.fill();c.fillStyle='rgba(150,160,190,.35)';[[.3,-.2,.18],[-.35,.25,.12],[.1,.4,.1]].forEach(([a,b,r])=>{c.beginPath();c.arc(mx+a*mr,my+b*mr,r*mr,0,7);c.fill()});
  // draken
  const dx=w*(1.35-k*1.35),dy=h*(.42-Math.sin(k*3)*.06),S=Math.min(w,h)*.0033,fl=Math.sin(t*5);c.save();c.translate(dx,dy);c.scale(S,S);c.fillStyle='#05060a';
  c.beginPath();c.moveTo(60,0);c.quadraticCurveTo(20,-12,-30,-4);c.quadraticCurveTo(-80,4,-130,-10);c.quadraticCurveTo(-150,-16,-170,-4);c.quadraticCurveTo(-140,2,-90,14);c.quadraticCurveTo(-30,16,20,10);c.quadraticCurveTo(50,8,60,0);c.fill();
  c.beginPath();c.moveTo(60,0);c.lineTo(84,-8);c.lineTo(96,-2);c.lineTo(80,6);c.closePath();c.fill();c.beginPath();c.moveTo(82,-7);c.lineTo(92,-18);c.lineTo(86,-5);c.fill();
  [1,-1].forEach(s=>{c.beginPath();c.moveTo(10,-4);const wy=s>0?-90*fl-10:-60*fl+5;c.quadraticCurveTo(-10,wy-20,-30,wy-40*Math.abs(fl)-10);c.lineTo(-40,wy);c.lineTo(-55,wy*.8+10);c.lineTo(-70,wy*.5+10);c.quadraticCurveTo(-40,0,-20,2);c.closePath();c.globalAlpha=s>0?1:.75;c.fill()});
  c.globalAlpha=1;c.restore();
  c.fillStyle='#03040a';c.beginPath();c.moveTo(-w*.1,h*.86);for(let x=-w*.1;x<=w*1.1;x+=w/20)c.lineTo(x,h*(.8-Math.abs(Math.sin(x*.009))*.12));c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill()},
 // 4: Kronstad och Ilvara
 (c,w,h,t)=>{lSky(c,w,h,'#0b0f24','#2a2346','#3a2a3a');lStars(c,w,h,t,.7);
  c.fillStyle='#120e18';c.beginPath();c.ellipse(w*.55,h*.82,w*.6,h*.22,0,Math.PI,0);c.fill();
  for(let i=0;i<14;i++){const x=w*(.22+i*.047),bw=w*.035,bh=h*(.06+((i*7)%5)*.015),by=h*.66+Math.abs(i-6.5)*h*.012;c.fillStyle='#1c1622';c.fillRect(x,by-bh,bw,bh);c.beginPath();c.moveTo(x-3,by-bh);c.lineTo(x+bw/2,by-bh-bw*.7);c.lineTo(x+bw+3,by-bh);c.fill();c.fillStyle='rgba(255,190,90,'+(.6+.3*Math.sin(t*2+i))+')';c.fillRect(x+bw*.35,by-bh*.6,bw*.3,bh*.25)}
  c.fillStyle='#16121c';c.fillRect(w*.5,h*.42,w*.03,h*.22);c.beginPath();c.moveTo(w*.495,h*.42);c.lineTo(w*.515,h*.34);c.lineTo(w*.535,h*.42);c.fill();
  c.fillStyle='#050408';c.fillRect(-w*.1,h*.86,w*1.2,h*.3);
  // Ilvara
  const ix=w*.2,iy=h*.86,s=h*.0032;c.save();c.translate(ix,iy);c.scale(s,s);c.fillStyle='#050408';c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(-22,-60,-12,-100);c.quadraticCurveTo(0,-125,12,-100);c.quadraticCurveTo(22,-60,30+Math.sin(t*2)*3,0);c.fill();
  c.beginPath();c.arc(0,-108,11,0,7);c.fill();c.strokeStyle='#050408';c.lineWidth=4;c.beginPath();c.moveTo(14,-80);c.lineTo(40,-60);c.lineTo(42,-40);c.stroke();c.restore();
  lGlow(c,ix+42*s,iy-36*s,h*.12,'rgba(255,200,110,.9)',.8+.2*Math.sin(t*6));c.fillStyle='#ffe2a0';c.beginPath();c.arc(ix+42*s,iy-34*s,h*.008,0,7);c.fill();
  if(Math.random()<.3)lPart(Math.random()*w,h*(.5+Math.random()*.35),(Math.random()-.5)*12,(Math.random()-.5)*8,1.4,'#fff0a0',2.5,.7)},
 // 5: sigillen spricker, is och eld
 (c,w,h,t,k)=>{lSky(c,w,h,'#07050c','#120a1a','#0a0610');const gy=h*.45;c.fillStyle='#16101c';
  for(let i=0;i<16;i++){const x=w*(.1+i*.055),bh=h*(.05+((i*5)%4)*.02);c.fillRect(x,gy-bh,w*.04,bh)}c.fillStyle='#0c0810';c.fillRect(-w*.1,gy,w*1.2,h);
  // sprickor
  c.save();c.strokeStyle='rgba(190,110,255,.95)';c.shadowColor='#b060ff';c.shadowBlur=14;c.lineWidth=2.5;const L=Math.min(1,k*1.6);
  const br=(x,y,a,len,d)=>{if(d>4)return;const n=6;let px=x,py=y;c.beginPath();c.moveTo(px,py);for(let j=1;j<=n*L;j++){px+=Math.cos(a+Math.sin(j*3.1+d)*.5)*len/n;py+=Math.sin(a+Math.sin(j*3.1+d)*.5)*len/n;c.lineTo(px,py)}c.stroke();if(L>.4){br(px,py,a-.6,len*.6,d+1);br(px,py,a+.5,len*.55,d+1)}};
  br(w*.5,h*.95,-Math.PI/2,h*.3,0);c.restore();lGlow(c,w*.5,h*.95,h*.4,'rgba(150,60,255,.5)',.6+.3*Math.sin(t*3));
  // is till vänster
  c.fillStyle='rgba(170,220,255,.9)';for(let i=0;i<9;i++){const x=w*(.02+i*.035),hh=h*(.08+((i*3)%4)*.04)*Math.min(1,k*2);c.beginPath();c.moveTo(x,h);c.lineTo(x+w*.015,h-hh);c.lineTo(x+w*.03,h);c.fill()}lGlow(c,w*.12,h*.9,h*.35,'rgba(120,200,255,.5)');
  if(Math.random()<.5)lPart(Math.random()*w*.35,-5,10+Math.random()*10,30+Math.random()*20,1.5,'#e8f6ff',4,.9);
  // eld till höger
  lGlow(c,w*.88,h*.95,h*.4,'rgba(255,90,30,.7)',.7+.3*Math.sin(t*7));for(let i=0;i<3;i++)lPart(w*(.72+Math.random()*.3),h,(Math.random()-.5)*20,-60-Math.random()*60,1.5+Math.random()*2,Math.random()<.5?'#ffb040':'#ff5020',2,.9)},
 // 6: de fyra väktarna
 (c,w,h,t)=>{lSky(c,w,h,'#050306','#0e070c','#140810');const G=[['Gravvaktaren','#9ad08a'],['Frostdrottningen','#9fdcff'],['Själaslukaren','#c48aff'],['Ärkedemonen','#ff5a3a']];
  c.fillStyle='#0a060a';c.fillRect(-w*.1,h*.78,w*1.2,h*.4);
  G.forEach(([n,col],i)=>{const on=t-1-i*1.5;if(on<0)return;const x=w*(.17+i*.22),y=h*.74,a=Math.min(1,on/.6),fl=.8+.2*Math.sin(t*9+i*2);
   lGlow(c,x,y-h*.2,h*.33,col,.45*a*fl);
   // väktarens siluett
   const s=h*.0034*(i===3?1.25:1);c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=a;c.fillStyle='#030203';c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(-46,-70,-26,-110);c.lineTo(-40,-130);c.lineTo(-14,-122);c.quadraticCurveTo(0,-140,14,-122);c.lineTo(40,-130);c.lineTo(26,-110);c.quadraticCurveTo(46,-70,40,0);c.fill();
   if(i===3){c.beginPath();c.moveTo(-14,-128);c.quadraticCurveTo(-34,-160,-20,-176);c.quadraticCurveTo(-24,-150,-6,-130);c.fill();c.beginPath();c.moveTo(14,-128);c.quadraticCurveTo(34,-160,20,-176);c.quadraticCurveTo(24,-150,6,-130);c.fill()}
   c.fillStyle=col;c.shadowColor=col;c.shadowBlur=10;c.fillRect(-10,-118,6,3);c.fillRect(4,-118,6,3);c.restore();c.globalAlpha=1;
   // facklan
   c.fillStyle='#2a1a10';c.fillRect(x-w*.09,h*.6,4,h*.18);c.fillRect(x+w*.09-4,h*.6,4,h*.18);[x-w*.09+2,x+w*.09-2].forEach(fx=>{lGlow(c,fx,h*.59,h*.06,col,a*fl);if(Math.random()<.3*a)lPart(fx,h*.59,(Math.random()-.5)*6,-25,1.3,col,1,.8)});
   c.globalAlpha=a;c.font='800 '+Math.max(10,Math.min(16,w/60))+'px Cinzel,serif';c.textAlign='center';c.fillStyle=col;c.fillText(n,x,h*.2);c.globalAlpha=1})},
 // 7: hjälten i gryningen + titel
 (c,w,h,t)=>{lSky(c,w,h,'#1a1a3a','#c0605a','#ffb070');lGlow(c,w*.62,h*.7,Math.max(w,h)*.6,'rgba(255,200,120,.8)');
  c.save();c.globalAlpha=.18;c.fillStyle='#fff1c8';for(let i=0;i<9;i++){c.save();c.translate(w*.62,h*.72);c.rotate(-Math.PI/2+(i-4)*.17+Math.sin(t*.3)*.02);c.fillRect(-w*.01,0,w*.02,-Math.max(w,h));c.restore()}c.restore();
  c.fillStyle='#2a1a2a';c.beginPath();c.moveTo(-w*.1,h*.78);for(let x=-w*.1;x<=w*1.1;x+=w/16)c.lineTo(x,h*(.72-Math.abs(Math.sin(x*.006+1))*.08));c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();
  c.fillStyle='#08050a';c.beginPath();c.moveTo(-w*.1,h*.8);c.lineTo(w*.22,h*.8);c.quadraticCurveTo(w*.28,h*.82,w*.26,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();
  // hjälten
  const hx=w*.13,hy=h*.8,s=h*.0031;c.save();c.translate(hx,hy);c.scale(s,s);c.fillStyle='#08050a';
  c.beginPath();c.moveTo(-6,-92);c.quadraticCurveTo(-40-Math.sin(t*3)*8,-60,-60-Math.sin(t*2.4)*10,-14);c.lineTo(-20,-30);c.closePath();c.fill();
  c.fillRect(-12,-40,9,40);c.fillRect(3,-40,9,40);c.beginPath();c.moveTo(-16,-40);c.lineTo(-14,-90);c.lineTo(14,-90);c.lineTo(16,-40);c.fill();
  c.beginPath();c.ellipse(-18,-88,10,7,0,0,7);c.ellipse(18,-88,10,7,0,0,7);c.fill();c.beginPath();c.arc(0,-102,10,0,7);c.fill();
  c.lineWidth=6;c.strokeStyle='#08050a';c.beginPath();c.moveTo(16,-84);c.lineTo(30,-60);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(30,-60);c.lineTo(40,-140);c.stroke();
  c.strokeStyle='rgba(255,235,190,.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(31,-70);c.lineTo(40,-140);c.stroke();c.restore();
  if(Math.random()<.3)lPart(Math.random()*w,h*.6+Math.random()*h*.2,30+Math.random()*30,-5,1.2,'#ffe0b0',3,.6);
  // titel
  const ta=Math.max(0,Math.min(1,(t-4.8)/1.4));if(ta>0){const fs=Math.max(30,Math.min(78,w/10));c.globalAlpha=ta;c.font='800 '+fs+'px Cinzel,serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=18;c.fillStyle='#f6dca0';c.fillText('MÖRKERVALV',w*.56,h*.32);c.shadowBlur=0;
   c.font='600 '+Math.max(12,fs*.24)+'px Cinzel,serif';c.fillStyle='#fff1d8';c.globalAlpha=Math.max(0,Math.min(1,(t-6.2)/1.2));c.fillText('Din saga börjar nu',w*.56,h*.32+fs*.75);c.globalAlpha=1}}];
/* ===== lore-cinematic v2: rikare scener, samma text/ljud/timing ===== */
function lVig(c,w,h,a){const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.42,w/2,h/2,Math.max(w,h)*.75);
 g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(a||.5)+')');c.fillStyle=g;c.fillRect(0,0,w,h)}
function lMist(c,w,h,y,a,col){for(let i=0;i<3;i++){const yy=y+Math.sin(i*2.1)*h*.02;
 const g=c.createLinearGradient(0,yy-h*.05,0,yy+h*.05);g.addColorStop(0,'rgba(0,0,0,0)');
 g.addColorStop(.5,(col||'rgba(200,200,230,')+a+')');g.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=g;c.fillRect(-w*.1,yy-h*.05,w*1.2,h*.1)}}
function lRidge(c,w,h,base,amp,seed,col){c.fillStyle=col;c.beginPath();c.moveTo(-w*.1,h*1.1);
 for(let x=-w*.1;x<=w*1.1;x+=w/40){const y=base-Math.abs(Math.sin(x*.008+seed))*amp-Math.abs(Math.sin(x*.021+seed*2))*amp*.45;c.lineTo(x,y)}
 c.lineTo(w*1.1,h*1.1);c.closePath();c.fill()}
function lPines(c,w,h,base,seed,col,sc){c.fillStyle=col;let x=-20;
 for(let i=0;x<w+30;i++){const s=(.6+((i*37+seed*13)%50)/60)*(sc||1),th=h*.09*s,tw=th*.34;
  c.beginPath();c.moveTo(x,base);c.lineTo(x+tw/2,base-th);c.lineTo(x+tw,base);c.fill();
  c.fillRect(x+tw*.44,base-th*.12,tw*.12,th*.14);x+=tw*.72}}
function lTower(c,x,base,ww,hh,col,win,t,seed){c.fillStyle=col;c.fillRect(x-ww/2,base-hh,ww,hh);
 // krenelering
 const bw=ww/5;for(let i=0;i<5;i+=2)c.fillRect(x-ww/2+i*bw,base-hh-bw*.8,bw,bw*.8);
 // spetsigt tak ibland
 if(seed%3===0){c.beginPath();c.moveTo(x-ww*.62,base-hh);c.lineTo(x,base-hh-ww*1.5);c.lineTo(x+ww*.62,base-hh);c.fill()}
 if(win){for(let r=0;r<Math.floor(hh/26);r++)for(let q=0;q<2;q++){
  const on=Math.sin(t*1.5+seed*7+r*3+q*11)>-.75;if(!on)continue;
  c.fillStyle='rgba(255,196,96,'+(.55+.35*Math.sin(t*2+seed+r+q))+')';
  c.fillRect(x-ww*.28+q*ww*.36,base-hh+14+r*26,ww*.14,ww*.2)}}}
function lBirds(c,w,h,t,n,col){c.strokeStyle=col;c.lineWidth=2;c.lineCap='round';
 for(let i=0;i<n;i++){const bx=((i*173+t*(14+i*3))%(w*1.2))-w*.1,by=h*(.16+((i*29)%20)/100)+Math.sin(t*2+i)*4,s=5+((i*7)%5),f=Math.sin(t*7+i*2)*s*.6;
  c.beginPath();c.moveTo(bx-s,by-f);c.quadraticCurveTo(bx-s*.3,by,bx,by);c.quadraticCurveTo(bx+s*.3,by,bx+s,by-f);c.stroke()}}

// 0: Valvet — porten i bergets djup
LSC[0]=(c,w,h,t)=>{lSky(c,w,h,'#030208','#0a0618','#0d0714');lStars(c,w,h,t,.5);
 // bergväggar med skikt
 for(let L=0;L<3;L++){c.fillStyle=['#1a1226','#120b1c','#0a0614'][L];c.beginPath();
  c.moveTo(-w*.1,-h*.1);c.lineTo(w*(.3-L*.07),-h*.1);
  for(let y=0;y<=h;y+=h/14)c.lineTo(w*(.3-L*.07)-Math.sin(y*.02+L*2)*w*.03,y);
  c.lineTo(-w*.1,h*1.1);c.closePath();c.fill();
  c.beginPath();c.moveTo(w*1.1,-h*.1);c.lineTo(w*(.7+L*.07),-h*.1);
  for(let y=0;y<=h;y+=h/14)c.lineTo(w*(.7+L*.07)+Math.sin(y*.018+L)*w*.03,y);
  c.lineTo(w*1.1,h*1.1);c.closePath();c.fill()}
 // stalaktiter
 c.fillStyle='#06040c';for(let i=0;i<16;i++){const x=w*(.04+i*.06),len=h*(.06+((i*41)%30)/220),ww=w*.016;
  c.beginPath();c.moveTo(x-ww,0);c.lineTo(x,len);c.lineTo(x+ww,0);c.fill()}
 const cx=w/2,cy=h*.52,R=Math.min(w,h)*.3,p=.72+.28*Math.sin(t*1.8);
 lGlow(c,cx,cy,R*2.6,'rgba(140,60,255,.5)',p);
 // portens ljusöppning
 const g=c.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'rgba(240,220,255,.95)');
 g.addColorStop(.45,'rgba(180,110,255,.75)');g.addColorStop(.8,'rgba(90,30,180,.35)');g.addColorStop(1,'rgba(40,10,90,0)');
 c.fillStyle=g;c.save();c.translate(cx,cy);c.scale(.72,1);c.beginPath();c.arc(0,0,R,0,7);c.fill();c.restore();
 // stenbåge + runring
 c.save();c.translate(cx,cy);c.scale(.72,1);
 c.strokeStyle='#17102a';c.lineWidth=R*.16;c.beginPath();c.arc(0,0,R*1.04,0,7);c.stroke();
 c.strokeStyle='rgba(210,160,255,'+(.55+.4*p)+')';c.lineWidth=2.5;c.shadowColor='#b060ff';c.shadowBlur=12;
 c.beginPath();c.arc(0,0,R*.97,0,7);c.stroke();c.beginPath();c.arc(0,0,R*.82,0,7);c.stroke();
 c.rotate(t*.25);for(let i=0;i<16;i++){c.rotate(Math.PI/8);c.fillStyle='rgba(235,205,255,.95)';
  c.save();c.translate(R*.9,0);c.rotate(Math.PI/2);c.fillRect(-2,-6,4,12);c.fillRect(-5,-6,3,3);c.restore()}
 c.restore();
 // golv + ljusspill
 c.fillStyle='#04030a';c.fillRect(-w*.1,h*.84,w*1.2,h*.3);
 const gg=c.createRadialGradient(cx,h*.86,0,cx,h*.86,R*1.7);gg.addColorStop(0,'rgba(170,100,255,.4)');
 gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.save();c.translate(cx,h*.86);c.scale(1,.3);
 c.beginPath();c.arc(0,0,R*1.7,0,7);c.fill();c.restore();
 lMist(c,w,h,h*.8,.1);
 if(Math.random()<.7)lPart(cx+(Math.random()-.5)*R,(cy+R*.8),(Math.random()-.5)*10,-26-Math.random()*36,1.4+Math.random()*1.6,'#c89aff',2.8,.85);
 lVig(c,w,h,.55)};

// 1: de gyllene städerna
LSC[1]=(c,w,h,t)=>{lSky(c,w,h,'#2c1638','#c95a3a','#f6b95e');
 const sx=w*.5,sy=h*.62;lGlow(c,sx,sy,Math.max(w,h)*.55,'rgba(255,214,130,.95)',.95);
 c.fillStyle='#fff0c0';c.beginPath();c.arc(sx,sy,h*.085,0,7);c.fill();
 c.save();c.globalAlpha=.14;c.fillStyle='#ffe9b0';
 for(let i=0;i<7;i++){c.save();c.translate(sx,sy);c.rotate(-Math.PI/2+(i-3)*.22+Math.sin(t*.2)*.015);
  c.beginPath();c.moveTo(0,0);c.lineTo(-w*.03,-h*1.1);c.lineTo(w*.03,-h*1.1);c.fill();c.restore()}c.restore();
 lBirds(c,w,h,t,7,'rgba(40,16,30,.8)');
 // tre stadslager
 const layer=(base,col,sc,win,seed)=>{let x=-w*.02;
  for(let i=0;x<w*1.02;i++){const ww=w*(.035+((i*31+seed)%4)*.012)*sc,hh=h*(.12+((i*47+seed*3)%40)/160)*sc;
   if((i+seed)%4===2){c.fillStyle=col;c.fillRect(x,base-hh,ww,hh);
    c.beginPath();c.arc(x+ww/2,base-hh,ww*.62,Math.PI,0);c.fill();
    c.fillRect(x+ww/2-1.5,base-hh-ww*.62-8,3,9)}
   else lTower(c,x+ww/2,base,ww,hh,col,win,t,i+seed);
   x+=ww*.94}};
 layer(h*.74,'#7a3a34',.8,false,3);
 layer(h*.8,'#4c2118',1.05,true,7);
 layer(h*.9,'#2a120c',1.35,true,13);
 c.fillStyle='#1c0b06';c.fillRect(-w*.1,h*.9,w*1.2,h*.25);
 if(Math.random()<.4)lPart(Math.random()*w,h*.92,(Math.random()-.5)*8,-14-Math.random()*12,1.2,'#ffd88a',3,.55);
 lVig(c,w,h,.42)};

// 2: fallet
LSC[2]=(c,w,h,t,k)=>{lSky(c,w,h,'#120303','#5c1208','#a83a14');
 const sh=Math.sin(t*38)*Math.max(0,1-Math.abs(k-.35)*4)*4;c.save();c.translate(sh,0);
 lGlow(c,w*.5,h*.34,w*.5,'rgba(255,70,20,.55)',.8+.2*Math.sin(t*5));
 // demonens ansikte i röken
 const ea=Math.min(1,t/2.2);c.save();c.globalAlpha=ea;c.fillStyle='rgba(12,3,3,.92)';
 [-1,1].forEach(s=>{c.beginPath();c.moveTo(w*.5+s*w*.09,h*.16);
  c.quadraticCurveTo(w*.5+s*w*.22,h*.1,w*.5+s*w*.26,h*.24);
  c.quadraticCurveTo(w*.5+s*w*.17,h*.16,w*.5+s*w*.11,h*.26);c.fill()});c.restore();
 c.globalAlpha=ea;[-1,1].forEach(s=>{const ex=w*.5+s*w*.065,ey=h*.25;
  lGlow(c,ex,ey,w*.05,'rgba(255,180,40,.9)',ea);
  c.fillStyle='#ffdf6a';c.save();c.translate(ex,ey);c.rotate(s*.28);
  c.beginPath();c.ellipse(0,0,w*.032,h*.011,0,0,7);c.fill();c.restore()});c.globalAlpha=1;
 // brinnande stad, lutande torn
 let x=-w*.02;for(let i=0;x<w*1.02;i++){const ww=w*(.04+((i*29)%4)*.012),hh=h*(.14+((i*53)%36)/150);
  c.save();c.translate(x+ww/2,h*.76);c.rotate(Math.sin(i*1.7)*.14*k);c.translate(-(x+ww/2),-h*.76);
  lTower(c,x+ww/2,h*.76,ww,hh,'#180806',false,t,i);
  if(i%3===0){const fx=x+ww/2,fy=h*.76-hh;lGlow(c,fx,fy,h*.09,'rgba(255,110,30,.8)',.6+.4*Math.sin(t*9+i));
   c.fillStyle='rgba(255,170,60,.9)';c.beginPath();c.moveTo(fx-6,fy);
   c.quadraticCurveTo(fx+Math.sin(t*11+i)*5,fy-h*.07,fx+6,fy);c.fill()}
  c.restore();x+=ww*.95}
 // sanden stiger i dyner
 const sy=h*(1.0-k*.34);
 [['#8a5f30',0],['#a8793e',.045],['#c09a58',.09]].forEach(([col,off],li)=>{
  c.fillStyle=col;c.beginPath();c.moveTo(-w*.1,h*1.15);
  for(let xx=-w*.1;xx<=w*1.1;xx+=w/36)c.lineTo(xx,sy+off*h+Math.sin(xx*.012+t*.7+li*2)*h*.025+Math.sin(xx*.03)*h*.012);
  c.lineTo(w*1.1,h*1.15);c.fill()});
 c.restore();
 for(let i=0;i<4;i++)lPart(Math.random()*w,-10,(Math.random()-.3)*26,50+Math.random()*70,1+Math.random()*2,Math.random()<.55?'#ff8a3a':'#3a2a24',4,.85);
 lVig(c,w,h,.5)};

// Vindljuden börjar på dessa tider. Vingarna når botten vid ljudets attacktopp.
const loreWingCues=Array.from({length:6},(_,i)=>1.8+i*.85);
const loreWingAttack=.3;
function loreWingStroke(t){
 let stroke=0;
 for(const cue of loreWingCues){
  const age=t-cue;
  if(age<-.25||age>.58)continue;
  if(age<.06)stroke-=.84*Math.sin(Math.PI*(age+.25)/.31);
  else if(age<loreWingAttack)stroke+=loreEase((age-.06)/(loreWingAttack-.06));
  else stroke+=1-loreEase((age-loreWingAttack)/(.58-loreWingAttack));
 }
 return stroke;
}
// 3: Nidhögg över månen
LSC[3]=(c,w,h,t,k)=>{lSky(c,w,h,'#01020a','#081228','#0e1a30');lStars(c,w,h,t,.9);
 const mx=w*.6,my=h*.34,mr=Math.min(w,h)*.21;
 lGlow(c,mx,my,mr*2.6,'rgba(190,215,255,.4)');
 c.fillStyle='#e9edf6';c.beginPath();c.arc(mx,my,mr,0,7);c.fill();
 c.fillStyle='rgba(150,162,192,.4)';[[.3,-.2,.17],[-.36,.24,.12],[.08,.42,.1],[-.15,-.45,.08]].forEach(([a,b,r])=>{
  c.beginPath();c.arc(mx+a*mr,my+b*mr,r*mr,0,7);c.fill()});
 // drivande moln framför månen
 c.fillStyle='rgba(16,24,48,.55)';
 for(let i=0;i<4;i++){const cx2=((i*311+t*(6+i*2))%(w*1.3))-w*.15,cy2=h*(.2+i*.11);
  c.beginPath();c.ellipse(cx2,cy2,w*.13,h*.028,0,0,7);c.ellipse(cx2+w*.07,cy2+h*.012,w*.09,h*.022,0,0,7);c.fill()}
 lRidge(c,w,h,h*.86,h*.2,1.7,'#0a1226');
 // Kroppen färdas horisontellt i jämn fart, medan vingarna följer ljudet.
 const clock=LR.wingAudioAt!=null&&AC?.state==='running'&&t<LORE[3].d-1.2
  ?AC.currentTime-LR.wingAudioAt:t-.05;
 const stroke=loreWingStroke(clock);
 const scale=Math.min(w,h)*.0035;
 const entry=w+110*scale,exit=-185*scale;
 c.save();c.translate(entry+(exit-entry)*k,h*.46);c.scale(-scale,scale);
 const ink='#04050c';
 const wing=(sweep,beat,fill)=>{
  const reach=115-20*Math.abs(beat),tip=-58+86*beat;
  c.fillStyle=fill;c.beginPath();c.moveTo(20,-5);
  c.quadraticCurveTo(-3,-25+tip*.54,-reach*.57,tip-10);
  c.quadraticCurveTo(-reach*.83,tip-16,-reach+sweep,tip+12);
  c.quadraticCurveTo(-reach*.81,tip+5,-reach*.69,tip+36);
  c.quadraticCurveTo(-reach*.56,tip+21,-reach*.42,tip+48);
  c.quadraticCurveTo(-reach*.29,tip+35,-reach*.15,tip+58);
  c.quadraticCurveTo(4,17,20,-5);c.fill();
 };
 wing(13,loreWingStroke(clock-.075)*.84,'#080c19');
 c.fillStyle=ink;
 // Svansspetsen rör sig mjukt i luftströmmen.
 const tailMid=9*Math.sin(t*4.2-1.2),tailTip=15*Math.sin(t*4.2-2.4);
 c.beginPath();c.moveTo(62,-5);c.quadraticCurveTo(25,-19,-25,-7);
 c.bezierCurveTo(-91,1,-127,tailMid-18,-176,tailTip);
 c.quadraticCurveTo(-147,tailTip+8,-120,tailMid+10);
 c.quadraticCurveTo(-75,20,-18,15);c.quadraticCurveTo(35,14,62,7);c.fill();
 // Sluten nos och två bakåtsvepta horn ger en läsbar siluett.
 c.beginPath();c.moveTo(41,-10);c.quadraticCurveTo(55,-29,72,-25);
 c.lineTo(84,-19);c.quadraticCurveTo(98,-17,103,-10);
 c.quadraticCurveTo(100,-3,89,-1);c.lineTo(76,0);
 c.quadraticCurveTo(64,8,55,10);c.lineTo(41,-10);c.fill();
 c.beginPath();c.moveTo(65,-23);c.quadraticCurveTo(58,-33,45,-40);
 c.quadraticCurveTo(54,-24,57,-19);c.fill();
 c.beginPath();c.moveTo(76,-21);c.quadraticCurveTo(72,-30,65,-34);
 c.lineTo(69,-21);c.fill();
 // Indragna ben så att vingarna och huvudet dominerar siluetten.
 c.beginPath();c.moveTo(35,7);c.quadraticCurveTo(32,20,20,23);
 c.lineTo(9,21);c.lineTo(23,16);c.lineTo(25,7);c.fill();
 c.beginPath();c.moveTo(-44,8);c.lineTo(-53,23);c.lineTo(-68,21);
 c.lineTo(-57,15);c.lineTo(-57,6);c.fill();
 wing(0,stroke,ink);
 c.restore();
 lRidge(c,w,h,h*.94,h*.13,4.2,'#050914');
 lPines(c,w,h,h*1.0,3,'#03060f',1.15);
 lMist(c,w,h,h*.88,.08);
 lVig(c,w,h,.48)};

// 4: Kronstad och Ilvara
LSC[4]=(c,w,h,t)=>{lSky(c,w,h,'#080d22','#241d44','#38283e');lStars(c,w,h,t,.75);
 const mx=w*.82,my=h*.2,mr=Math.min(w,h)*.09;
 lGlow(c,mx,my,mr*2.4,'rgba(200,215,255,.35)');
 c.fillStyle='#dfe6f4';c.beginPath();c.arc(mx,my,mr,0,7);c.fill();
 c.fillStyle='#141a38';c.beginPath();c.arc(mx+mr*.42,my-mr*.18,mr*.86,0,7);c.fill();
 lRidge(c,w,h,h*.8,h*.14,2.6,'#141022');
 // staden på kullen
 c.fillStyle='#171126';c.beginPath();c.ellipse(w*.58,h*.88,w*.55,h*.24,0,Math.PI,0);c.fill();
 let x=w*.3;for(let i=0;x<w*.88;i++){const ww=w*.034,hh=h*(.07+((i*37)%5)*.022),
  by=h*.72+Math.abs(i-7)*h*.011;
  lTower(c,x+ww/2,by,ww,hh,'#1e1730',true,t,i+20);x+=ww*1.06}
 // huvudtornet
 lTower(c,w*.585,h*.7,w*.05,h*.3,'#241b3a',true,t,99);
 c.fillStyle='#241b3a';c.beginPath();c.moveTo(w*.552,h*.4);c.lineTo(w*.585,h*.3);c.lineTo(w*.618,h*.4);c.fill();
 lGlow(c,w*.585,h*.31,h*.07,'rgba(255,210,130,.8)',.7+.3*Math.sin(t*3));
 c.fillStyle='#ffe2a0';c.beginPath();c.arc(w*.585,h*.31,3,0,7);c.fill();
 c.fillStyle='#07050e';c.fillRect(-w*.1,h*.88,w*1.2,h*.25);
 lPines(c,w,h,h*.93,8,'#050310',.8);
 // Ilvara med kappa, stav och kristall
 const ix=w*.21,iy=h*.9,s=h*.0034;c.save();c.translate(ix,iy);c.scale(s,s);
 c.fillStyle='#04030a';
 c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-30,-66,-16,-108);
 c.quadraticCurveTo(-4,-132,10,-112);c.quadraticCurveTo(22,-72,34+Math.sin(t*2)*4,0);
 c.quadraticCurveTo(0,-8,-34,0);c.fill();
 c.beginPath();c.arc(-2,-116,12,0,7);c.fill();
 // huva
 c.beginPath();c.moveTo(-16,-108);c.quadraticCurveTo(-4,-140,12,-116);
 c.quadraticCurveTo(2,-124,-8,-118);c.quadraticCurveTo(-14,-114,-16,-108);c.fill();
 // arm mot staven
 c.strokeStyle='#04030a';c.lineWidth=7;c.lineCap='round';
 c.beginPath();c.moveTo(8,-88);c.quadraticCurveTo(26,-76,38,-64);c.stroke();
 // stav
 c.lineWidth=4.5;c.beginPath();c.moveTo(40,-128);c.lineTo(46,-2);c.stroke();
 // rimljus
 c.strokeStyle='rgba(190,170,255,.5)';c.lineWidth=2;
 c.beginPath();c.moveTo(12,-112);c.quadraticCurveTo(22,-72,32+Math.sin(t*2)*4,-4);c.stroke();
 c.restore();
 const gx=ix+40*s,gy=iy-132*s;
 lGlow(c,gx,gy,h*.15,'rgba(255,205,120,.95)',.8+.2*Math.sin(t*5));
 c.fillStyle='#fff0c0';c.save();c.translate(gx,gy);c.rotate(Math.PI/4);
 const cs=h*.016;c.fillRect(-cs/2,-cs/2,cs,cs);c.restore();
 if(Math.random()<.45)lPart(Math.random()*w,h*(.45+Math.random()*.4),(Math.random()-.5)*12,(Math.random()-.5)*9,1.4,'#ffe9a8',2.6,.7);
 lMist(c,w,h,h*.85,.07);
 lVig(c,w,h,.5)};

// 5: sigillen spricker — is och eld
LSC[5]=(c,w,h,t,k)=>{lSky(c,w,h,'#05040c','#100818','#0a0510');lStars(c,w,h,t,.6);
 // aurora till vänster
 c.save();c.globalAlpha=.16+.06*Math.sin(t*.8);
 for(let i=0;i<3;i++){const g=c.createLinearGradient(0,h*.06,0,h*.42);
  g.addColorStop(0,'rgba(90,255,190,0)');g.addColorStop(.5,'rgba(90,230,200,.8)');
  g.addColorStop(1,'rgba(120,90,255,0)');c.fillStyle=g;c.beginPath();
  const ribbonY=(j,edge)=>h*(.1+i*.05+Math.sin(j*w*.00063+t*.7+i)*.035+edge*.14*loreEase((14-j)/5));
  c.moveTo(-w*.06,ribbonY(0,0));
  for(let j=0;j<=14;j++)c.lineTo(w*(-.06+j*.045),ribbonY(j,0));
  for(let j=14;j>=0;j--)c.lineTo(w*(-.06+j*.045),ribbonY(j,1));
  c.closePath();
  c.fill()}c.restore();
 // stadssiluett i mitten
 let x=w*.34;for(let i=0;x<w*.68;i++){const ww=w*.036,hh=h*(.06+((i*41)%4)*.02);
  lTower(c,x+ww/2,h*.52,ww,hh,'#150f20',true,t,i+40);x+=ww*1.05}
 c.fillStyle='#0a0712';c.fillRect(-w*.1,h*.52,w*1.2,h*.6);
 // sprickan
 c.save();c.strokeStyle='rgba(205,130,255,.95)';c.shadowColor='#b060ff';c.shadowBlur=16;c.lineWidth=3;
 const L=Math.min(1,k*1.5);
 const br=(x2,y2,a,len,d)=>{if(d>4)return;const n=7;let px=x2,py=y2;
  c.beginPath();c.moveTo(px,py);
  for(let j=1;j<=n*L;j++){px+=Math.cos(a+Math.sin(j*3.1+d*2)*.45)*len/n;
   py+=Math.sin(a+Math.sin(j*3.1+d*2)*.45)*len/n;c.lineTo(px,py)}
  c.stroke();if(L>.35){br(px,py,a-.62,len*.58,d+1);br(px,py,a+.52,len*.52,d+1)}};
 br(w*.5,h*.55,Math.PI/2,h*.5,0);br(w*.5,h*.55,Math.PI/2-.7,h*.34,1);br(w*.5,h*.55,Math.PI/2+.7,h*.34,1);c.restore();
 lGlow(c,w*.5,h*.8,h*.45,'rgba(155,70,255,.55)',.65+.3*Math.sin(t*3));
 // iskristaller vänster
 for(let i=0;i<11;i++){const xx=w*(.015+i*.03),hh=h*(.16+((i*37)%40)/130)*Math.min(1,k*2+.2),ww=w*.02;
  const g=c.createLinearGradient(xx,h,xx,h-hh);g.addColorStop(0,'rgba(90,150,210,.85)');
  g.addColorStop(1,'rgba(215,245,255,.95)');c.fillStyle=g;
  c.beginPath();c.moveTo(xx-ww,h);c.lineTo(xx+(i%3-1)*ww*.4,h-hh);c.lineTo(xx+ww,h);c.fill();
  c.strokeStyle='rgba(240,252,255,.7)';c.lineWidth=1;
  c.beginPath();c.moveTo(xx,h);c.lineTo(xx+(i%3-1)*ww*.4,h-hh);c.stroke()}
 lGlow(c,w*.13,h*.92,h*.34,'rgba(120,200,255,.45)');
 if(Math.random()<.6)lPart(Math.random()*w*.36,-5,12+Math.random()*12,34+Math.random()*24,1.5,'#eaf7ff',4,.9);
 // vulkan + lava höger
 c.fillStyle='#140a0c';c.beginPath();c.moveTo(w*.7,h);c.lineTo(w*.845,h*.54);
 c.lineTo(w*.89,h*.58);c.lineTo(w*1.02,h);c.fill();
 c.strokeStyle='rgba(255,110,30,.9)';c.lineWidth=2.5;c.shadowColor='#ff6a1a';c.shadowBlur=10;
 c.beginPath();c.moveTo(w*.86,h*.58);c.quadraticCurveTo(w*.845,h*.76,w*.8,h*.95);c.stroke();
 c.beginPath();c.moveTo(w*.875,h*.6);c.quadraticCurveTo(w*.915,h*.8,w*.95,h*.98);c.stroke();
 c.shadowBlur=0;
 lGlow(c,w*.865,h*.58,h*.16,'rgba(255,100,25,.85)',.75+.25*Math.sin(t*7));
 lGlow(c,w*.88,h*.96,h*.36,'rgba(255,90,30,.6)',.7+.3*Math.sin(t*6));
 for(let i=0;i<3;i++)lPart(w*(.74+Math.random()*.28),h,(Math.random()-.5)*22,-64-Math.random()*64,1.5+Math.random()*2,Math.random()<.5?'#ffb040':'#ff5020',2,.9);
 lVig(c,w,h,.5)};

// 6: de fyra väktarna
const loreGuardianCue=[.85,2.2,3.55,4.9];
const loreTitleCue=4.6;
LSC[6]=(c,w,h,t)=>{lSky(c,w,h,'#040205','#0c060c','#120710');
 // pelarhall
 for(let i=0;i<6;i++){const x=w*(.04+i*.185);c.fillStyle='#0d0810';
  c.fillRect(x,h*.14,w*.035,h*.66);c.fillRect(x-w*.008,h*.14,w*.051,h*.035);
  c.fillRect(x-w*.008,h*.76,w*.051,h*.035)}
 c.fillStyle='#08050a';c.fillRect(-w*.1,h*.8,w*1.2,h*.35);
 const G=[['Gravvaktaren','#9ad08a'],['Frostdrottningen','#9fdcff'],['Själaslukaren','#c48aff'],['Ärkedemonen','#ff5a3a']];
 G.forEach(([n,col],i)=>{const on=t-loreGuardianCue[i];if(on<0)return;
  const x=w*(.145+i*.224),y=h*.8,a=loreEase(on/.65),fl=.82+.18*Math.sin(t*9+i*2);
  lGlow(c,x,y-h*.24,h*.36,col,.4*a*fl);
  // Ljus från sigillet fångar golvet och bakkanten på väktarens siluett.
  const wake=Math.exp(-on*2.7)*loreEase(on/.13);
  c.save();c.translate(x,y-h*.017);c.scale(1,.24);
  lGlow(c,0,0,h*.23,col,(.29+wake*.65)*a);
  c.strokeStyle=col;c.lineWidth=1.5;c.globalAlpha=(.28+wake*.6)*a;
  for(const radius of [h*.092,h*.115]){
   c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.stroke();
  }
  c.restore();
  const s=h*(i===3?.00315:.00355);c.save();c.translate(x,y);c.scale(s,s);
  c.globalAlpha=a;c.fillStyle='#020102';c.shadowColor=col;c.shadowBlur=16;
  if(i===0){ // gravriddare: hjälm, svärd i marken, sköld
   c.beginPath();c.moveTo(-30,0);c.lineTo(-26,-86);c.quadraticCurveTo(0,-100,26,-86);c.lineTo(30,0);c.fill();
   c.beginPath();c.arc(0,-104,15,0,7);c.fill();
   c.fillRect(-3,-132,6,20); // hjälmkam
   c.fillRect(34,-70,7,70);c.fillRect(26,-76,23,6); // svärd
   c.beginPath();c.moveTo(-52,-78);c.lineTo(-34,-78);c.lineTo(-36,-30);
   c.quadraticCurveTo(-43,-16,-50,-30);c.fill(); // sköld
  }else if(i===1){ // frostdrottning: krona av is, klänning
   c.beginPath();c.moveTo(-42,0);c.quadraticCurveTo(-20,-70,-12,-104);
   c.quadraticCurveTo(0,-116,12,-104);c.quadraticCurveTo(20,-70,42,0);
   c.quadraticCurveTo(0,-10,-42,0);c.fill();
   c.beginPath();c.arc(0,-116,12,0,7);c.fill();
   for(let q=-2;q<=2;q++){c.beginPath();c.moveTo(q*9-4,-124);
    c.lineTo(q*9,-148-Math.abs(q)*-6);c.lineTo(q*9+4,-124);c.fill()}
   c.strokeStyle='#020102';c.lineWidth=6;c.lineCap='round';
   c.beginPath();c.moveTo(-12,-92);c.lineTo(-40,-58);c.stroke();
   c.beginPath();c.moveTo(12,-92);c.lineTo(40,-58);c.stroke();
  }else if(i===2){ // själaslukaren: huva och tentakler
   c.beginPath();c.moveTo(-36,0);c.quadraticCurveTo(-42,-76,-18,-112);
   c.quadraticCurveTo(0,-132,18,-112);c.quadraticCurveTo(42,-76,36,0);
   for(let q=0;q<5;q++)c.quadraticCurveTo(28-q*14,-12-Math.sin(t*3+q)*5,20-q*14,0);
   c.fill();
   c.beginPath();c.ellipse(0,-108,13,16,0,0,7);c.fill();
   c.strokeStyle='#020102';c.lineWidth=7;c.lineCap='round';
   [-1,1].forEach(sd=>{c.beginPath();c.moveTo(sd*24,-70);
    c.quadraticCurveTo(sd*52,-56+Math.sin(t*2.6+sd)*8,sd*58,-30);c.stroke()});
  }else{ // ärkedemonen: horn och vingar
   [-1,1].forEach(sd=>{c.beginPath();c.moveTo(sd*14,-84);
    c.quadraticCurveTo(sd*74,-128,sd*96,-96);
    c.quadraticCurveTo(sd*76,-88,sd*84,-62);
    c.quadraticCurveTo(sd*62,-66,sd*64,-40);
    c.quadraticCurveTo(sd*42,-52,sd*26,-40);c.fill()});
   c.beginPath();c.moveTo(-34,0);c.lineTo(-28,-92);c.quadraticCurveTo(0,-108,28,-92);
   c.lineTo(34,0);c.fill();
   c.beginPath();c.arc(0,-112,16,0,7);c.fill();
   [-1,1].forEach(sd=>{c.beginPath();c.moveTo(sd*12,-122);
    c.quadraticCurveTo(sd*38,-152,sd*30,-178);
    c.quadraticCurveTo(sd*22,-148,sd*6,-130);c.fill()});
  }
  // ögon
  c.fillStyle=col;c.shadowColor=col;c.shadowBlur=12;
  const ey=i===1?-118:i===3?-114:-108;
  c.fillRect(-11,ey,7,3.5);c.fillRect(4,ey,7,3.5);
  c.restore();c.globalAlpha=1;
  // facklor
  [x-w*.085,x+w*.085].forEach(fx=>{c.fillStyle='#241408';c.fillRect(fx-2,h*.62,4,h*.18);
   lGlow(c,fx,h*.6,h*.07,col,a*fl);
   c.fillStyle=col;c.globalAlpha=a*.9;c.beginPath();
   c.moveTo(fx-4,h*.62);c.quadraticCurveTo(fx+Math.sin(t*12+fx)*3,h*.55,fx+4,h*.62);c.fill();
   c.globalAlpha=1;
   if(Math.random()<.3*a)lPart(fx,h*.6,(Math.random()-.5)*6,-26,1.3,col,1,.8)});
  c.globalAlpha=a;c.font='800 '+Math.max(10,Math.min(17,w/56))+'px Cinzel,serif';
  c.textAlign='center';c.fillStyle=col;c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=8;
  c.fillText(n,x,h*.19);c.shadowBlur=0;c.globalAlpha=1});
 lMist(c,w,h,h*.82,.06);
 lVig(c,w,h,.55)};

// 7: hjälten i gryningen + titel
LSC[7]=(c,w,h,t)=>{lSky(c,w,h,'#141434','#b85a52','#ffb070');
 const sx=w*.64,sy=h*.72;lGlow(c,sx,sy,Math.max(w,h)*.62,'rgba(255,205,125,.85)');
 c.fillStyle='#fff2cc';c.beginPath();c.arc(sx,sy,h*.07,0,7);c.fill();
 c.save();c.globalAlpha=.16;c.fillStyle='#fff1c8';
 for(let i=0;i<9;i++){c.save();c.translate(sx,sy);c.rotate(-Math.PI/2+(i-4)*.16+Math.sin(t*.3)*.02);
  c.beginPath();c.moveTo(0,0);c.lineTo(-w*.012,-Math.max(w,h));c.lineTo(w*.012,-Math.max(w,h));c.fill();c.restore()}
 c.restore();
 lBirds(c,w,h,t,9,'rgba(50,24,36,.85)');
 lRidge(c,w,h,h*.82,h*.12,5.4,'#3a2036');
 lRidge(c,w,h,h*.9,h*.09,2.2,'#1e1224');
 // klippan hjälten står på
 c.fillStyle='#0a0610';c.beginPath();c.moveTo(-w*.1,h*1.1);c.lineTo(-w*.1,h*.84);
 c.lineTo(w*.2,h*.84);c.quadraticCurveTo(w*.27,h*.88,w*.25,h*1.1);c.fill();
 lPines(c,w,h,h*.98,11,'#070410',.9);
 // hjälten: kappa, sköld, svärd i marken
 const hx=w*.11,hy=h*.84,s=h*.0034;c.save();c.translate(hx,hy);c.scale(s,s);
 c.fillStyle='#05030a';
 const wav=Math.sin(t*2.6)*7,wav2=Math.sin(t*2.1+1)*9;
 c.beginPath();c.moveTo(-8,-96);c.quadraticCurveTo(-46-wav,-70,-66-wav2,-22);
 c.quadraticCurveTo(-44,-30,-24,-34);c.quadraticCurveTo(-16,-60,-8,-96);c.fill(); // kappa
 c.beginPath();c.moveTo(-14,-44);c.lineTo(-15,0);c.lineTo(-4,0);c.lineTo(-2,-40);c.fill(); // ben
 c.beginPath();c.moveTo(3,-40);c.lineTo(5,0);c.lineTo(16,0);c.lineTo(14,-44);c.fill();
 c.beginPath();c.moveTo(-16,-44);c.quadraticCurveTo(-19,-74,-14,-94);
 c.lineTo(14,-94);c.quadraticCurveTo(19,-74,16,-44);
 c.quadraticCurveTo(0,-38,-16,-44);c.fill(); // torso
 c.beginPath();c.ellipse(-19,-90,12,8.5,-.3,0,7);c.ellipse(19,-90,12,8.5,.3,0,7);c.fill(); // axlar
 c.fillRect(-5,-100,10,8); // hals
 c.beginPath();c.arc(0,-108,11,0,7);c.fill(); // huvud
 c.beginPath();c.moveTo(-12,-112);c.quadraticCurveTo(0,-126,12,-112);
 c.lineTo(13,-106);c.lineTo(-13,-106);c.fill(); // hjälm
 c.beginPath();c.moveTo(-2,-122);c.quadraticCurveTo(-20,-118,-30,-104);
 c.quadraticCurveTo(-16,-108,-4,-114);c.fill(); // hjälmtofs
 c.strokeStyle='#05030a';c.lineCap='round';c.lineWidth=7;
 c.beginPath();c.moveTo(17,-86);c.quadraticCurveTo(30,-70,36,-56);c.stroke(); // arm till svärdet
 c.beginPath();c.moveTo(-17,-86);c.quadraticCurveTo(-28,-66,-30,-48);c.stroke();
 // sköld på ryggen/armen
 c.beginPath();c.moveTo(-44,-84);c.lineTo(-24,-84);c.lineTo(-26,-38);
 c.quadraticCurveTo(-34,-24,-42,-38);c.fill();
 // svärd planterat framför
 c.lineWidth=5;c.beginPath();c.moveTo(36,-58);c.lineTo(40,-6);c.stroke();
 c.lineWidth=4;c.beginPath();c.moveTo(26,-58);c.lineTo(46,-58);c.stroke();
 c.beginPath();c.arc(36,-63,4.5,0,7);c.fill();
 // rimljus från gryningen
 c.strokeStyle='rgba(255,220,160,.75)';c.lineWidth=2;
 c.beginPath();c.moveTo(15,-94);c.lineTo(17,-42);c.stroke();
 c.beginPath();c.arc(0,-106,11,-.9,.9);c.stroke();
 c.strokeStyle='rgba(255,240,200,.9)';c.lineWidth=1.6;
 c.beginPath();c.moveTo(38,-56);c.lineTo(41,-8);c.stroke();
 c.restore();
 if(Math.random()<.4)lPart(Math.random()*w,h*.55+Math.random()*.25,34+Math.random()*30,-4,1.2,'#ffe0b0',3,.55);
 // titel
 const ta=loreEase((t-loreTitleCue)/1.5);
 if(ta>0){const fs=Math.max(30,Math.min(80,w/9.5));
  c.globalAlpha=ta;c.textAlign='center';c.textBaseline='middle';
  c.font='800 '+fs+'px Cinzel,serif';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=20;
  const shimmer=loreEase((t-loreTitleCue)/1.75);
  const gleam=c.createLinearGradient(w*(shimmer-.18),0,w*(shimmer+.18),0);
  gleam.addColorStop(0,'rgba(255,224,158,0)');
  gleam.addColorStop(.5,'rgba(255,224,158,.19)');
  gleam.addColorStop(1,'rgba(255,224,158,0)');
  c.fillStyle=gleam;c.fillRect(w*.26,h*.31,w*.62,h*.015);
  const tg=c.createLinearGradient(0,h*.32-fs/2,0,h*.32+fs/2);
  tg.addColorStop(0,'#fff3d0');tg.addColorStop(.55,'#f0cd8a');tg.addColorStop(1,'#c9974e');
  c.fillStyle=tg;c.fillText('MÖRKERVALV',w*.57,h*.32);c.shadowBlur=0;
  // dekorlinjer
  const lw=w*.2,ly=h*.32+fs*.62;c.strokeStyle='rgba(246,220,160,'+(ta*.8)+')';c.lineWidth=1.5;
  c.beginPath();c.moveTo(w*.57-lw,ly);c.lineTo(w*.57-fs*.32,ly);
  c.moveTo(w*.57+fs*.32,ly);c.lineTo(w*.57+lw,ly);c.stroke();
  c.save();c.translate(w*.57,ly);c.rotate(Math.PI/4);c.fillStyle='#f6dca0';
  c.fillRect(-4,-4,8,8);c.restore();
  c.font='600 '+Math.max(12,fs*.23)+'px Cinzel,serif';c.fillStyle='#fff1d8';
  c.globalAlpha=Math.max(0,Math.min(1,(t-6)/1.2));
  c.fillText('Din saga börjar nu',w*.57,ly+fs*.42);c.globalAlpha=1}
 lVig(c,w,h,.4)};

// nya hjältar ser filmen en gång
// loren är det första man ser när spelet startar, före inloggning och val av hjälte
setTimeout(()=>{try{if(!hero)loreShow()}catch(e){}},150);
// knapp i menyn
{const _m=PANELS.meny;PANELS.meny=function(T2){_m.apply(this,arguments);const b=el('button',{type:'button',className:'btn',textContent:'Se loren',style:'min-height:56px;width:100%;margin-top:8px'});b.onclick=()=>{closePnl();loreShow()};pnlB.append(b)}}

/* =================== ljud 2: ny ljudmotor, ljudeffekter, miljöljud och musik =================== */
const AUD={ok:0,m:null,sfx:null,mus:null,amb:null,rev:null,nz:null,last:{},voices:[],ambZ:'',ambN:[],ambT:0,stepT:0,stepD:0,px:0,py:0,mT:0,bar:0,chord:0,comb:0,next:'',lootSeen:new WeakSet()};
function auInit(){if(AUD.ok||!AC)return AUD.ok;try{
 const c=AC.createDynamicsCompressor();c.threshold.value=-4;c.knee.value=0;c.ratio.value=16;c.attack.value=.004;c.release.value=.2;c.connect(AC.destination);
 AUD.m=AC.createGain();AUD.m.gain.value=.9;AUD.m.connect(c);
 AUD.sfx=AC.createGain();AUD.sfx.connect(AUD.m);AUD.mus=AC.createGain();AUD.mus.connect(AUD.m);AUD.amb=AC.createGain();AUD.amb.connect(AUD.m);
 // eko: genererat rumsljud
 const len=Math.floor(AC.sampleRate*2.2),ir=AC.createBuffer(2,len,AC.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
 const cv=AC.createConvolver();cv.buffer=ir;AUD.rev=AC.createGain();AUD.rev.gain.value=.55;AUD.rev.connect(cv);cv.connect(AUD.m);
 // brusbuffert
 const nl=AC.sampleRate*2;AUD.nz=AC.createBuffer(1,nl,AC.sampleRate);const nd=AUD.nz.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
 AUD.ok=1;auVol()}catch(e){AUD.ok=0}return AUD.ok}
function auVol(){if(!AUD.ok)return;const key=(SETG.sfx?1:0)+'/'+(SETG.mus?1:0);if(AUD.vk===key)return;AUD.vk=key;const t=AC.currentTime;AUD.sfx.gain.setTargetAtTime(SETG.sfx?2.2:0,t,.05);AUD.amb.gain.setTargetAtTime(SETG.sfx?.55:0,t,.3);AUD.mus.gain.setTargetAtTime(SETG.mus?.32:0,t,.3)}
// spärr mot för många ljud på en gång
function auGate(k,ms){const n=performance.now();if(AUD.last[k]&&n-AUD.last[k]<ms)return false;AUD.last[k]=n;AUD.voices=AUD.voices.filter(v=>v>n);const _cap=[26,18,12,8][typeof thermLvl==='function'?thermLvl():0];if(AUD.voices.length>_cap&&!['warn','hurt','boss','die','boom'].includes(k))return false;/* 5 ljudbudget efter värme, varningsljud prioriteras */AUD.voices.push(n+600);return true}
function auOut(o){let d=o.bus||AUD.sfx;if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));p.connect(d);d=p}if(o.rv){const s=AC.createGain();s.gain.value=o.rv;s.connect(AUD.rev);return[d,s]}return[d]}
function aTone(t,f,du,o){o=o||{};const os=AC.createOscillator(),g2=AC.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+(o.fd||du));if(o.det)os.detune.value=o.det;
 const v=o.v||.1,a=o.a||.005;g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(v,t+a);if(o.sus)g2.gain.setValueAtTime(v,t+du*o.sus);g2.gain.exponentialRampToValueAtTime(.0008,t+du);
 let n=g2;if(o.lp){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;g2.connect(fl);n=fl}os.connect(g2);for(const d of auOut(o))n.connect(d);os.start(t);os.stop(t+du+.05)}
function aNoise(t,du,o){o=o||{};const s=AC.createBufferSource();s.buffer=AUD.nz;s.playbackRate.value=o.rate||1;const fl=AC.createBiquadFilter();fl.type=o.ft||'bandpass';fl.frequency.setValueAtTime(o.f||1200,t);if(o.f2)fl.frequency.exponentialRampToValueAtTime(o.f2,t+du);fl.Q.value=o.q||1;
 const g2=AC.createGain(),v=o.v||.1,a=o.a||.004;g2.gain.setValueAtTime(0,t);g2.gain.linearRampToValueAtTime(v,t+a);if(o.sus)g2.gain.setValueAtTime(v,t+du*o.sus);g2.gain.exponentialRampToValueAtTime(.0008,t+du);
 s.connect(fl).connect(g2);for(const d of auOut(o))g2.connect(d);s.start(t,Math.random()*1.5);s.stop(t+du+.05)}
const aR=(a,b)=>a+Math.random()*(b-a);
// var ljudet kommer ifrån
function auPos(x,y){if(x==null||!P)return{pan:0,v:1};const dx=x-P.x,dy=y-P.y,d=Math.hypot(dx,dy);return{pan:Math.max(-.8,Math.min(.8,dx/500)),v:Math.max(0,1-d/900)}}
function cKind(){const c=hero?hero.cls:'krigare';return c==='krigare'||c==='paladin'?'tung':c==='rogue'||c==='dh'?'latt':c==='jagare'?'bage':'magi'}
function cElem(){const c=hero?hero.cls:'';return c==='magiker'?'arkan':c==='warlock'?'skugga':c==='druid'?'natur':c==='paladin'?'helig':c==='jagare'?'natur':'arkan'}
const SFX={
 swing(t){const w=hero&&hero.eq&&hero.eq.vapen?hero.eq.vapen.b:'',form=typeof P!=='undefined'?P.form:0;
  if(form===1){aNoise(t,.3,{ft:'lowpass',f:500,f2:180,q:1,v:.3,a:.02});aTone(t,90,.35,{type:'sawtooth',v:.12,f2:55,lp:400});return} /* björn: morrande klo */
  if(form===2){aNoise(t,.14,{f:2600,f2:5200,q:2,v:.16,a:.01});aNoise(t+.07,.12,{f:3000,f2:5600,q:2,v:.1,a:.01});return} /* katt: snabba klor */
  if(w==='Yxa'){aNoise(t,.26,{f:350,f2:900,q:1,v:.3,a:.05});aNoise(t+.16,.1,{ft:'lowpass',f:300,v:.14});return}
  if(w==='Klubba'){aNoise(t,.24,{f:300,f2:700,q:.8,v:.28,a:.05});aTone(t+.14,80,.16,{v:.12,f2:45});return}
  if(w==='Dolk'){aNoise(t,.1,{f:2200,f2:4800,q:2.5,v:.16,a:.01});aNoise(t+.08,.09,{f:2600,f2:5200,q:2.5,v:.09,a:.01});return}
  if(w==='Glaiv'){aNoise(t,.3,{f:900,f2:2600,q:3,v:.2,a:.04});aNoise(t+.12,.24,{f:2600,f2:900,q:3,v:.12,a:.03});return}
  if(w==='Båge'||cKind()==='bage'){aTone(t,aR(170,195),.2,{type:'triangle',v:.1,f2:110,fd:.16});aNoise(t,.04,{f:3200,q:3,v:.06});aNoise(t+.04,.3,{f:2400,f2:650,q:1.5,v:.06,a:.02});return}
  if(w==='Stav'||cKind()==='magi'){const e=cElem(),f=e==='skugga'?220:e==='natur'?330:e==='helig'?520:440;aTone(t,f,.3,{type:'sine',v:.055,f2:f*1.9,rv:.25});aNoise(t,.24,{f:f*6,f2:f*11,q:4,v:.03,a:.03,rv:.2});return}
  aNoise(t,.2,{f:700,f2:1900,q:1.6,v:.24,a:.03});aTone(t+.1,aR(2400,2900),.18,{v:.025,rv:.25})}, /* svärd: metalliskt svisch */
 hit(t,o){const v=o.v;aNoise(t,.09,{ft:'lowpass',f:aR(900,1300),q:.8,v:.22*v,pan:o.pan});aTone(t,aR(110,140),.14,{v:.16*v,f2:55,pan:o.pan});aNoise(t,.04,{f:aR(2500,3500),q:1.5,v:.06*v,pan:o.pan})},
 crit(t,o){const v=o.v;aNoise(t,.14,{ft:'lowpass',f:1600,q:.8,v:.3*v,pan:o.pan});aTone(t,95,.22,{v:.22*v,f2:40,pan:o.pan});[1320,1980,2640].forEach((f,i)=>aTone(t,f*aR(.98,1.02),.35-i*.06,{type:'sine',v:.05*v,pan:o.pan,rv:.3}))},
 dot(t,o){aNoise(t,.08,{f:1800,q:2,v:.03*o.v,pan:o.pan})},
 kill(t,o){const v=o.v,big=o.big;aNoise(t,big?.9:.35,{ft:'lowpass',f:big?600:1100,f2:big?120:250,q:.7,v:(big?.3:.16)*v,pan:o.pan,rv:big?.3:.1});aTone(t,big?110:aR(160,220),big?1:.3,{type:'triangle',v:.1*v,f2:big?35:70,pan:o.pan});if(big)SFX.boom(t+.05,o)},
 boom(t,o){const v=o?o.v:1;aNoise(t,1.1,{ft:'lowpass',f:400,f2:60,q:.6,v:.35*v,a:.01,rv:.35});aTone(t,70,.8,{v:.25*v,f2:30})},
 hurt(t){aNoise(t,.14,{ft:'lowpass',f:800,q:1,v:.4});aTone(t,aR(150,180),.18,{type:'sawtooth',v:.09,f2:90,lp:700})},
 die(t){aTone(t,220,2.2,{type:'sawtooth',v:.06,f2:55,lp:900,rv:.5,a:.05});aTone(t,329,2.4,{type:'triangle',v:.05,f2:82,rv:.5,a:.05});aNoise(t,1.6,{ft:'lowpass',f:500,f2:80,v:.15,rv:.4})},
 cast(t){if(AUD.noCast&&performance.now()<AUD.noCast)return;const e=cElem();
  if(e==='arkan'){[0,4,7,12].forEach((s,i)=>aTone(t+i*.035,660*2**(s/12),.5,{v:.035,rv:.4}));aNoise(t,.4,{f:5000,q:3,v:.04,a:.05,rv:.3})}
  else if(e==='skugga'){aTone(t,110,.6,{type:'sawtooth',v:.06,lp:500,f2:70,rv:.4});aNoise(t,.5,{f:400,f2:200,q:3,v:.08,a:.08,rv:.3})}
  else if(e==='natur'){[0,5,9].forEach((s,i)=>aTone(t+i*.05,520*2**(s/12),.45,{type:'triangle',v:.03,rv:.4}));aNoise(t,.35,{f:2600,f2:1200,q:1,v:.05,a:.05})}
  else if(e==='helig'){[0,4,7,11,14].forEach((s,i)=>aTone(t+i*.03,784*2**(s/12),.9,{v:.03,rv:.6,a:.02}))}
  else aTone(t,400,.3,{v:.05,f2:900})},
 fire(t){aNoise(t,.7,{ft:'lowpass',f:2200,f2:400,q:.5,v:.16,a:.05,rv:.2});aNoise(t+.05,.5,{f:900,q:.7,v:.08,a:.03})},
 heal(t){[0,4,7,12,16].forEach((s,i)=>aTone(t+i*.06,523*2**(s/12),.8,{v:.03,rv:.6}))},
 lvl(t){const q=AUD.next==='quest';AUD.next='';if(q){[0,4,7].forEach((s,i)=>aTone(t+i*.11,523*2**(s/12),.6,{type:'triangle',v:.08,rv:.4}));aTone(t+.33,1046,.9,{type:'triangle',v:.08,rv:.5});return}
  [[0,4,7],[5,9,12],[7,11,14],[12,16,19]].forEach((ch,i)=>ch.forEach(s=>aTone(t+i*.16,262*2**(s/12),i===3?1.8:.5,{type:'sawtooth',v:.03,lp:2400,rv:.5,a:.02})));
  aTone(t+.48,1046,1.6,{type:'triangle',v:.07,rv:.6});for(let i=0;i<10;i++)aTone(t+.5+i*.07,aR(1800,3600),.3,{v:.02,rv:.6});aNoise(t+.45,1.4,{f:6000,q:2,v:.04,a:.2,rv:.5})},
 coin(t){[0,.06,.11].forEach((d,i)=>{const f=aR(2600,3400);aTone(t+d,f,.25,{v:.04,pan:aR(-.2,.2)});aTone(t+d,f*1.5,.18,{v:.02})})},
 pick(t){aNoise(t,.08,{ft:'lowpass',f:900,v:.25});aTone(t,aR(700,800),.08,{type:'triangle',v:.08})},
 ready(t){aTone(t,1175,.35,{v:.035,rv:.3});aTone(t+.05,1760,.4,{v:.025,rv:.3})},
 boss(t){aNoise(t,1.6,{ft:'lowpass',f:900,f2:150,q:3,v:.15,a:.08,sus:.3,rv:.4});aTone(t,62,1.6,{type:'sawtooth',v:.06,lp:300,a:.08,rv:.3});aTone(t,93,1.6,{type:'sawtooth',v:.07,lp:400,a:.1});
  [[0,3,7]].forEach(ch=>ch.forEach(s=>aTone(t+.4,147*2**(s/12),1.8,{type:'sawtooth',v:.035,lp:1200,a:.2,rv:.5})));SFX.drum(t+.4,1)},
 elite(t){aNoise(t,.8,{ft:'lowpass',f:500,f2:200,q:4,v:.18,a:.05,rv:.3});aTone(t,98,.8,{type:'sawtooth',v:.05,lp:400})},
 drum(t,v){aTone(t,120,.4,{v:.25*(v||1),f2:40,fd:.12});aNoise(t,.15,{ft:'lowpass',f:400,v:.12*(v||1)})},
 thunder(t){aNoise(t,.08,{f:4000,q:.5,v:.25});aNoise(t+.03,1.6,{ft:'lowpass',f:900,f2:90,q:.5,v:.3,a:.02,rv:.4})},
 portal(t){aNoise(t,.9,{f:400,f2:3200,q:4,v:.08,a:.3,rv:.4});aTone(t,220,.9,{v:.04,f2:880,a:.3,rv:.4})},
 open(t){aNoise(t,.09,{f:2400,f2:1200,q:1.5,v:.1});aTone(t,520,.06,{type:'triangle',v:.02})},
 close(t){aNoise(t,.08,{f:1200,f2:2400,q:1.5,v:.1})},
 step(t,o){const z=Z?Z.z:'',lv=o.v;if(z==='frost'||z==='borg'){aNoise(t,.12,{f:aR(2500,3500),q:.7,v:.05*lv,a:.01});aNoise(t,.08,{ft:'lowpass',f:500,v:.04*lv})}
  else if(z==='oken'){aNoise(t,.14,{f:aR(1200,1800),q:.5,v:.035*lv,a:.02})}
  else if(z==='trask'||z==='sjunken'){aNoise(t,.14,{f:aR(600,900),q:3,v:.05*lv,a:.01})}
  else if(z==='stad'||z==='raid'||z==='drake'||isDung(z)){aNoise(t,.05,{ft:'lowpass',f:aR(1600,2000),v:.07*lv});aTone(t,aR(90,110),.05,{v:.04*lv})}
  else{aNoise(t,.09,{f:aR(1600,2200),q:.6,v:.035*lv,a:.01})}},
 sting(t,o){const r=o.r;if(r>=5){[0,7,12,16,19].forEach((s,i)=>aTone(t+i*.07,392*2**(s/12),1.6,{type:'triangle',v:.05,rv:.6}));aNoise(t,1.2,{f:7000,q:2,v:.04,a:.2,rv:.5})}
  else if(r===4)[0,4,7,12].forEach((s,i)=>aTone(t+i*.06,523*2**(s/12),.9,{v:.04,rv:.5}));else[0,7].forEach((s,i)=>aTone(t+i*.07,659*2**(s/12),.5,{v:.035,rv:.3}))},
 warn(t){[0,.22].forEach(d=>{aTone(t+d,740,.18,{type:'square',v:.03,lp:2000});aTone(t+d+.09,587,.18,{type:'square',v:.03,lp:2000})})}};
const GAP={swing:60,hit:45,crit:60,dot:120,kill:50,hurt:140,cast:80,coin:70,pick:80,ready:90,step:120,open:80,close:80,boss:600,elite:500,lvl:300,sting:150,warn:900,thunder:250,portal:400,heal:200,fire:120,die:1000,boom:200};
function sndAt(k,x,y,o){if(!AC||!SETG.sfx||!SFX[k])return;if(!auInit())return;if(!auGate(k,GAP[k]||50))return;try{if(AC.state==='suspended')AC.resume();const p=auPos(x,y);if(p.v<=0)return;SFX[k](AC.currentTime+.005,Object.assign({pan:p.pan,v:p.v},o||{}))}catch(e){}}
snd=function(k){sndAt(k)};

/* ===== v699: varje attack/spell låter olika och matchar vad den gör (Robin 2026-12-24) =====
   Ljudet väljs ur förmågans element (ab.e), typ (ab.t), debuff och namn — eld brinner,
   frost klingar is, skugga viskar lågt, heligt klockar, natur kvittrar, fel pulserar,
   gift bubblar, blod dunsar vått, jord mullrar, fysiskt klingar metall. */
(function(){
 const E={
  fire(t,v){aNoise(t,.55,{ft:'lowpass',f:2400,f2:350,q:.6,v:.2*v,a:.04,rv:.2});for(let i=0;i<5;i++)aNoise(t+.08+i*.07,.04,{f:aR(1800,4200),q:2,v:.05*v})},
  frost(t,v){[0,1,2].forEach(i=>aTone(t+i*.06,2400-i*450,.4,{v:.045*v,rv:.5}));aNoise(t,.45,{ft:'highpass',f:3200,f2:6000,q:1.2,v:.1*v,a:.03,rv:.4})},
  arcane(t,v){[0,4,7,12,16].forEach((s,i)=>aTone(t+i*.045,587*2**(s/12),.55,{v:.04*v,rv:.5}));aNoise(t,.4,{f:5200,f2:8000,q:4,v:.035*v,a:.06,rv:.4})},
  shadow(t,v){aTone(t,147,.7,{type:'sawtooth',v:.07*v,lp:520,f2:82,rv:.45,a:.06});aTone(t,155,.7,{type:'sawtooth',v:.05*v,lp:460,f2:87,rv:.45,a:.06});aNoise(t,.6,{f:500,f2:220,q:3,v:.07*v,a:.1,rv:.35})},
  holy(t,v){[0,4,7,12].forEach((s,i)=>aTone(t+i*.05,523*2**(s/12),1,{type:'sine',v:.04*v,rv:.65,a:.02}));aNoise(t,.7,{f:4200,f2:7000,q:2,v:.03*v,a:.12,rv:.5})},
  nature(t,v){[0,4,7,9,12].forEach((s,i)=>aTone(t+i*.06,440*2**(s/12),.5,{type:'triangle',v:.04*v,rv:.45}));aNoise(t,.45,{f:2800,f2:1500,q:.8,v:.045*v,a:.06})},
  fel(t,v){aTone(t,98,.65,{type:'sawtooth',v:.09*v,lp:700,f2:65,rv:.3});aTone(t+.12,196,.5,{type:'square',v:.03*v,lp:900,f2:130});aNoise(t,.5,{ft:'lowpass',f:1600,f2:300,q:1,v:.1*v,a:.03,rv:.25})},
  poison(t,v){for(let i=0;i<4;i++)aTone(t+i*.09,aR(500,750),.16,{type:'square',v:.025*v,lp:900,f2:aR(240,340)});aNoise(t,.4,{f:900,f2:500,q:2,v:.05*v,a:.05})},
  blood(t,v){aNoise(t,.22,{ft:'lowpass',f:700,f2:180,q:.8,v:.24*v});aTone(t,105,.3,{v:.16*v,f2:52});aTone(t+.18,aR(900,1200),.2,{v:.03*v,f2:500,rv:.3})},
  earth(t,v){aNoise(t,.7,{ft:'lowpass',f:420,f2:90,q:.7,v:.3*v,a:.02,rv:.3});aTone(t,62,.7,{v:.2*v,f2:34});for(let i=0;i<4;i++)aNoise(t+.1+i*.11,.06,{ft:'lowpass',f:aR(500,1000),v:.08*v})},
  phys(t,v){aNoise(t,.16,{f:900,f2:2400,q:2,v:.2*v,a:.02});aTone(t+.06,aR(2100,2600),.3,{v:.04*v,rv:.3});aNoise(t+.05,.1,{ft:'lowpass',f:1100,v:.12*v})}};
 const reg=(k,fn,gap)=>{SFX['sp_'+k]=(t,o)=>fn(t,o&&o.v!=null?o.v:1,o||{});GAP['sp_'+k]=gap||70};
 for(const k in E)reg(k,(t,v)=>E[k](t,v));
 reg('ring',(t,v,o)=>{E[o.e||'phys'](t,v);aNoise(t+.05,.5,{ft:'lowpass',f:900,f2:160,q:.7,v:.18*v,rv:.3});aTone(t,85,.5,{v:.13*v,f2:42})},90);
 reg('shot',(t,v,o)=>{E[o.e||'arcane'](t,v);aNoise(t,.3,{f:1600,f2:4200,q:2,v:.07*v,a:.03})});
 reg('volley',(t,v,o)=>{for(let i=0;i<4;i++){const tt=t+i*.07;E[o.e||'phys'](tt,v*.7)}},110);
 reg('beam',(t,v,o)=>{const f={fire:220,frost:880,arcane:660,shadow:165,holy:523,nature:392,fel:147}[o.e]||440;aTone(t,f,.65,{type:'sawtooth',v:.06*v,lp:1600,f2:f*1.5,rv:.3,a:.04});aNoise(t,.6,{f:f*8,q:3,v:.05*v,a:.05,rv:.25})},90);
 reg('dot',(t,v,o)=>{E[o.e||'poison'](t,v*.8);aTone(t+.15,320,.5,{type:'sine',v:.03*v,f2:180,rv:.3})});
 reg('strike',(t,v,o)=>{E[o.e||'phys'](t,v);aNoise(t+.04,.12,{ft:'lowpass',f:1300,v:.16*v})});
 reg('heal',(t,v)=>{[0,4,7,12,16,19].forEach((s,i)=>aTone(t+i*.07,523*2**(s/12),.9,{type:'sine',v:.035*v,rv:.65,a:.03}))},100);
 reg('chainheal',(t,v)=>{[0,7,12,19].forEach((s,i)=>{aTone(t+i*.16,659*2**(s/12),.7,{type:'sine',v:.04*v,rv:.6});aNoise(t+i*.16,.2,{f:3600,f2:5600,q:3,v:.03*v,a:.04})})},120);
 reg('grpheal',(t,v)=>{[0,4,7,12].forEach(s=>aTone(t,392*2**(s/12),1.6,{type:'sine',v:.035*v,rv:.7,a:.25,sus:.5}));[0,4,7].forEach(s=>aTone(t+.25,523*2**(s/12),1.4,{type:'triangle',v:.025*v,rv:.7,a:.25}))},140);
 reg('hot',(t,v,o)=>{E[o.e==='shadow'?'shadow':'nature'](t,v*.7);[0,7,12].forEach((s,i)=>aTone(t+.2+i*.14,587*2**(s/12),.7,{v:.025*v,rv:.55,a:.08}))},100);
 reg('shield',(t,v,o)=>{const f=o.e==='frost'?1046:o.e==='shadow'?392:o.e==='earth'?262:784;[0,7,12].forEach((s,i)=>aTone(t+i*.04,f*2**(s/12),1.1,{type:'sine',v:.04*v,rv:.6,a:.04}));aNoise(t,.8,{f:f*6,q:3,v:.035*v,a:.1,rv:.5})},110);
 reg('buff',(t,v,o)=>{if(o.k==='haste'){[0,7,12,19,24].forEach((s,i)=>aTone(t+i*.05,523*2**(s/12),.45,{type:'triangle',v:.04*v,rv:.4}))}
   else if(o.k==='crit'){aTone(t,1568,.5,{v:.05*v,rv:.4});aTone(t+.08,2093,.6,{v:.04*v,rv:.45})}
   else if(o.k==='dodge'){aNoise(t,.35,{f:1200,f2:3400,q:2,v:.14*v,a:.05})}
   else if(o.k==='dr'){aTone(t,130,.8,{type:'triangle',v:.14*v,f2:98,rv:.3});aNoise(t,.6,{ft:'lowpass',f:600,f2:250,v:.1*v,a:.06})}
   else{E[o.e||'arcane'](t,v);aTone(t,196,.7,{type:'sawtooth',v:.05*v,lp:800,f2:294,rv:.3})}},110);
 reg('shout',(t,v,o)=>{const f=o.e==='shadow'?110:o.e==='nature'?165:147;aTone(t,f,.55,{type:'sawtooth',v:.11*v,lp:900,f2:f*.8,rv:.45,a:.03});aTone(t,f*1.5,.5,{type:'sawtooth',v:.06*v,lp:1100,f2:f*1.2,rv:.45,a:.03});aNoise(t,.45,{f:700,f2:400,q:1.2,v:.12*v,a:.04,rv:.35})},160);
 reg('blink',(t,v)=>{aNoise(t,.3,{f:3400,f2:700,q:3,v:.13*v,a:.02,rv:.3});aTone(t,880,.35,{v:.04*v,f2:220,rv:.3});aNoise(t+.22,.28,{f:700,f2:3400,q:3,v:.1*v,a:.02,rv:.3})},120);
 reg('stealth',(t,v)=>{aNoise(t,.6,{f:1800,f2:500,q:2,v:.07*v,a:.15,rv:.4});aTone(t,440,.7,{type:'sine',v:.03*v,f2:220,rv:.5,a:.15})},160);
 reg('summon',(t,v)=>{aTone(t,98,1,{type:'sawtooth',v:.08*v,lp:600,f2:196,rv:.5,a:.1});aNoise(t,.9,{f:400,f2:1600,q:3,v:.08*v,a:.25,rv:.45});aTone(t+.55,392,.7,{type:'triangle',v:.04*v,rv:.5})},180);
 reg('trap',(t,v,o)=>{aNoise(t,.12,{f:2400,q:2,v:.12*v});aTone(t+.1,520,.25,{type:'triangle',v:.05*v,f2:390});E[o.e||'earth'](t+.18,v*.6)},130);
 reg('meteor',(t,v)=>{aNoise(t,.8,{f:500,f2:2600,q:2,v:.1*v,a:.3,rv:.3});aNoise(t+.65,1,{ft:'lowpass',f:1800,f2:120,q:.6,v:.38*v,rv:.4});aTone(t+.65,68,.9,{v:.26*v,f2:30});E.fire(t+.7,v)},220);
 reg('whirl',(t,v)=>{for(let i=0;i<3;i++)aNoise(t+i*.11,.2,{f:600+i*500,f2:1600+i*600,q:2,v:.18*v,a:.03})},100);
 reg('shadowstep',(t,v)=>{aNoise(t,.25,{f:2400,f2:600,q:2.5,v:.12*v,a:.02,rv:.3});aNoise(t+.16,.1,{f:2800,f2:5200,q:2.5,v:.15*v,a:.01})},90);
 reg('dash',(t,v)=>{aNoise(t,.4,{f:800,f2:3200,q:2.5,v:.18*v,a:.03});E.fel(t+.05,v*.7)},100);
 reg('arrows',(t,v)=>{for(let i=0;i<5;i++){aTone(t+i*.06,aR(175,200),.14,{type:'triangle',v:.06*v,f2:115});aNoise(t+i*.06+.02,.22,{f:2400,f2:700,q:1.5,v:.045*v,a:.02})}},110);
 reg('fireball',(t,v)=>{E.fire(t,v);aNoise(t+.1,.6,{ft:'lowpass',f:1500,f2:300,q:.7,v:.14*v,a:.08,rv:.25})},90);
 reg('drain',(t,v)=>{aTone(t,330,.8,{type:'sawtooth',v:.05*v,lp:900,f2:165,rv:.4,a:.05});aTone(t+.3,523,.7,{type:'sine',v:.035*v,f2:784,rv:.5,a:.1});aNoise(t,.7,{f:600,f2:300,q:3,v:.06*v,a:.1})},110);
 reg('holyfire',(t,v)=>{E.holy(t,v);E.fire(t+.05,v*.55)},90);
 const BASIC={'Virvelvind':'sp_whirl','Skuggsteg':'sp_shadowstep','Kaosrus':'sp_dash','Pilregn':'sp_arrows','Eldklot':'sp_fireball','Själsdränering':'sp_drain','Naturens vrede':'sp_nature','Helig eld':'sp_holyfire'};
 const NAMED={'Meteor':'sp_meteor','Eldsregn':'sp_meteor','Helvetesbrand':'sp_meteor','Isblock':'iceblock','Arkan explosion':'arcanboom','Konsekrering':'consec','Gudomlig sköld':'dshield','Rättvisans hammare':'hammer','Domens slag':'hammer'};
 function spellKey(ab){
  if(!ab)return null;const n=ab.n||'';
  if(NAMED[n])return NAMED[n];
  if(ab.t==='basic')return BASIC[n]||null; /* Heligt ljus har redan holylight */
  if(ab.trap||/fälla/i.test(n))return 'sp_trap';
  if(ab.t==='blink')return 'sp_blink';
  if(ab.t==='stealth'||ab.t==='vanish'||/bleknande|undanflykt|mörker|försvinna/i.test(n))return 'sp_stealth';
  if(ab.t==='summon'||ab.t==='tame')return 'sp_summon';
  if(ab.t==='taunt'||ab.g==='shout')return 'sp_shout';
  if(ab.t==='chainheal')return 'sp_chainheal';
  if(ab.t==='grpheal')return 'sp_grpheal';
  if(ab.t==='allyheal')return 'sp_heal';
  if(ab.t==='hot'||ab.t==='hotally')return 'sp_hot';
  if(ab.t==='absorb')return 'sp_shield';
  if(ab.t==='buff')return ab.k==='immune'?'dshield':'sp_buff';
  if(ab.t==='beam')return 'sp_beam';
  if(ab.t==='volley')return 'sp_volley';
  if(ab.t==='shot')return 'sp_shot';
  if(ab.t==='dot')return 'sp_dot';
  if(ab.t==='ring'||ab.t==='nova'||ab.t==='thunder')return 'sp_ring';
  if(ab.t==='target')return 'sp_strike';
  if(ab.e&&E[ab.e])return 'sp_'+ab.e;
  return null}
 window.spellSnd=function(ab){try{const k=spellKey(ab);if(!k)return false;AUD.noCast=performance.now()+120;
   const e=ab.e||(ab.deb==='burn'?'fire':ab.deb==='freeze'||ab.deb==='slow'?'frost':ab.deb==='poison'?'poison':ab.deb==='fear'?'shadow':null);
   sndAt(k,null,null,{e,k:ab.k});return true}catch(err){return false}};
 window.spellKeyOf=spellKey;
 /* spela först när kastet verkligen gick igenom (mana/cooldown ändrades) */
 if(typeof useAb==='function'){const _ua=useAb;useAb=function(i,tg){const ab=(typeof abList==='function')?abList()[i]:null;
   const mp0=P.mp,acd0=P.acd?P.acd[i]:0,scd0=P.scd;const r=_ua.apply(this,arguments);
   try{if(ab&&(P.mp<mp0||(P.acd&&P.acd[i]>acd0)||P.scd>scd0))spellSnd(ab)}catch(e){}return r}}
 if(typeof skill==='function'){const _sk2=skill;skill=function(ab,tg){const mp0=P.mp,scd0=P.scd;const r=_sk2.apply(this,arguments);
   try{if(P.mp<mp0||P.scd>scd0)spellSnd(ab||{n:CL[hero.cls].sk,t:'basic'})}catch(e){}return r}}
})();
// musik: ackord, bas och melodi per zon, med trummor i strid
/* v700: varje zon har egen musik som matchar zonen (Robin 2026-12-24) — skala, tempo,
   progression och instrumentarium (inst). Kronstad: majestätisk orgel + kör + kyrkklockor. */
const MZ={stad:{s:[0,2,4,5,7,9,11],r:146.8,p:[0,3,4,0],bpm:66,w:'triangle',inst:'katedral'},
 lindbyn:{s:[0,2,4,7,9],r:196,p:[0,3,4,3],bpm:84,w:'triangle',inst:'folk'},
 aska:{s:[0,2,3,5,7,8,10],r:146.8,p:[0,5,6,4],bpm:72,w:'triangle',inst:'aska'},
 frost:{s:[0,2,3,5,7,8,10],r:130.8,p:[0,3,5,4],bpm:58,w:'sine',inst:'is'},
 helv:{s:[0,1,3,5,7,8,10],r:123.5,p:[0,1,5,4],bpm:88,w:'sawtooth',inst:'demon'},
 trask:{s:[0,2,3,5,7,8,10],r:110,p:[0,5,3,6],bpm:62,w:'triangle',inst:'myr'},
 oken:{s:[0,1,4,5,7,8,10],r:138.6,p:[0,1,0,6],bpm:80,w:'triangle',inst:'sand'},
 sjunken:{s:[0,2,4,5,7,9,10],r:116.5,p:[0,6,3,4],bpm:56,w:'sine',inst:'djup'},
 himmel:{s:[0,2,4,6,7,9,11],r:164.8,p:[0,4,1,5],bpm:68,w:'sine',inst:'vindharpa'},
 vulkan:{s:[0,1,3,5,7,8,10],r:110,p:[0,6,5,1],bpm:92,w:'sawtooth',inst:'eldberg'},
 borg:{s:[0,2,3,5,7,8,11],r:130.8,p:[0,5,4,4],bpm:60,w:'sine',inst:'iskatedral'},
 egypt:{s:[0,1,4,5,7,8,11],r:123.5,p:[0,4,1,5],bpm:78,w:'triangle',inst:'nil'},
 bg:{s:[0,2,3,5,7,8,10],r:146.8,p:[0,6,5,4],bpm:104,w:'sawtooth',inst:'krig'},
 raid:{s:[0,1,3,5,6,8,10],r:98,p:[0,1,5,4],bpm:84,w:'sawtooth',inst:'demon'},
 drake:{s:[0,1,3,5,7,8,10],r:92.5,p:[0,5,1,4],bpm:96,w:'sawtooth',inst:'eldberg'},
 dung:{s:[0,1,3,5,7,8,10],r:103.8,p:[0,5,6,1],bpm:64,w:'sawtooth',inst:'valv'}};
function mzOf(){if(!Z)return MZ.stad;if(/^lindhus:/.test(Z.z))return MZ.lindbyn;return MZ[Z.z]||(isDung(Z.z)?MZ.dung:MZ.aska)}
function inFight(){if(!P||!hero)return 0;if(typeof BM!=='undefined'&&BM&&!BM.dead&&Z&&Z.z==='raid')return 2;if(typeof DM!=='undefined'&&DM&&!DM.dead&&Z&&Z.z==='drake')return 2;let n=0;if(typeof mobs!=='undefined')for(const m of sphMobsOnly(P.x,P.y,380)){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<380){if(m.boss||m.wb)return 2;n++}}return n>=2?1:0}
music=function(){auInit();auVol()};
musicTick=function(dt){if(!AC||!SETG.mus||!Z||!hero)return;if(!auInit())return;auVol();AUD.comb+=((inFight()>0?1:0)-AUD.comb)*Math.min(1,dt*.8);
 const t=AC.currentTime;if(AUD.mT>t+.4)return;if(AUD.mT<t)AUD.mT=t+.05;const M=mzOf(),night=isNight(),beat=60/M.bpm*(night?1.12:1),bar=beat*4,T0=AUD.mT,deg=M.p[AUD.bar%M.p.length],sc=M.s;
 const nf=i=>{const o=Math.floor(i/sc.length);return M.r*(night?.94:1)*2**((sc[((i%sc.length)+sc.length)%sc.length]+12*o)/12)},fight=inFight();
 try{const inst=M.inst||'folk',barNo=AUD.bar;
  const choir=(f,v,a)=>{aTone(T0,f,bar*1.05,{type:'sine',v,a:a||bar*.3,sus:.65,det:-7,bus:AUD.mus,rv:.65});
   aTone(T0,f,bar*1.05,{type:'sine',v:v*.8,a:a||bar*.3,sus:.65,det:7,bus:AUD.mus,rv:.65});
   aTone(T0,f,bar*1.05,{type:'sawtooth',v:v*.28,a:a||bar*.35,sus:.6,lp:650,bus:AUD.mus,rv:.6})};
  const organ=(f,v)=>{aTone(T0,f,bar*1.02,{type:'sawtooth',v,a:.08,sus:.85,lp:950,bus:AUD.mus,rv:.55});
   aTone(T0,f*2,bar*1.02,{type:'sine',v:v*.55,a:.08,sus:.85,bus:AUD.mus,rv:.5});
   aTone(T0,f/2,bar*1.02,{type:'triangle',v:v*.8,a:.06,sus:.85,bus:AUD.mus,rv:.4})};
  const bell=(t,f,v)=>{aTone(t,f,2.6,{type:'sine',v,rv:.7,a:.004});aTone(t,f*2.76,1.7,{type:'sine',v:v*.45,rv:.7});aTone(t,f*5.4,.8,{type:'sine',v:v*.16,rv:.6})};
  // pad/ackord i zonens instrument
  [0,2,4].forEach((s2,i)=>{const f=nf(deg+s2);
   if(inst==='katedral'||inst==='iskatedral'){organ(f,.045);choir(f*2,.026)}
   else if(inst==='demon'){choir(f,.04);aTone(T0,f*1.03,bar*1.05,{type:'sawtooth',v:.016,a:bar*.4,sus:.6,lp:500,bus:AUD.mus,rv:.6})}
   else if(inst==='vindharpa'||inst==='is'||inst==='djup')choir(f*2,.03)
   else aTone(T0,f,bar*1.05,{type:M.w==='sawtooth'?'sawtooth':'triangle',v:.05,a:bar*.35,sus:.6,lp:M.w==='sawtooth'?900:1600,det:i*6-6,bus:AUD.mus,rv:.4})});
  // bas: orgelpedal i katedral, hjärtslag i demon/eldberg/krig, plock i sand/nil/folk, annars mjuk
  if(inst==='katedral'||inst==='iskatedral'){aTone(T0,nf(deg)/2,bar*.98,{type:'sawtooth',v:.07,a:.06,sus:.85,lp:420,bus:AUD.mus,rv:.5});
   aTone(T0,nf(deg)/4,bar*.98,{type:'sine',v:.1,a:.06,sus:.85,bus:AUD.mus,rv:.45})}
  else if(inst==='demon'||inst==='eldberg'||inst==='krig'){for(let b=0;b<4;b++)aTone(T0+b*beat,b%2?82:98,.34,{v:.13,f2:42,fd:.14,bus:AUD.mus})}
  else if(inst==='sand'||inst==='nil'||inst==='folk'){aTone(T0,nf(deg)/2,beat*.9,{type:'triangle',v:.11,a:.01,bus:AUD.mus});
   aTone(T0+beat*1.5,nf(deg)/2,beat*.7,{type:'triangle',v:.07,a:.01,bus:AUD.mus});
   aTone(T0+beat*2.5,nf(deg+4)/2,beat*.7,{type:'triangle',v:.06,a:.01,bus:AUD.mus})}
  else{aTone(T0,nf(deg)/2,beat*1.8,{type:'triangle',v:.12,a:.02,bus:AUD.mus});aTone(T0+beat*2,nf(deg)/2,beat*1.8,{type:'triangle',v:.1,a:.02,bus:AUD.mus})}
  // melodi i zonens instrument, glesare lugnt/värme
  const dens=(fight?.75:.4)*[1,.8,.6,.4][typeof thermLvl==='function'?thermLvl():0];
  for(let b=0;b<8;b++){if(Math.random()>dens)continue;const f=nf(deg+[0,2,4,7,9][Math.random()*5|0]+7),tt=T0+b*beat/2;
   if(inst==='katedral')bell(tt,f*2,.028);
   else if(inst==='is'||inst==='iskatedral'){aTone(tt,f*3,1.4,{type:'sine',v:.03,a:.004,rv:.7});aTone(tt,f*4.5,.7,{type:'sine',v:.012,rv:.65})}
   else if(inst==='sand'||inst==='nil'){aTone(tt,f,beat*.55,{type:'triangle',v:.055,a:.004,bus:AUD.mus,rv:.35});aTone(tt,f*2,beat*.3,{type:'sine',v:.02,bus:AUD.mus})}
   else if(inst==='folk'){aTone(tt,f,beat*aR(.8,1.4),{type:'triangle',v:.05,a:.05,bus:AUD.mus,rv:.45});aTone(tt,f*2,beat*.5,{type:'sine',v:.014,bus:AUD.mus,rv:.4})}
   else if(inst==='djup')aTone(tt,f,beat*2.2,{type:'sine',v:.04,a:beat*.5,f2:f*1.12,fd:beat*1.6,bus:AUD.mus,rv:.7});
   else if(inst==='myr')aTone(tt,f/2,beat*1.2,{type:'triangle',v:.045,a:.08,lp:800,bus:AUD.mus,rv:.5});
   else if(inst==='valv'||inst==='aska')aTone(tt,f,beat*1.6,{type:'triangle',v:.04,a:.004,bus:AUD.mus,rv:.6});
   else aTone(tt,f,beat*aR(.8,1.6),{type:'sine',v:.045,a:.02,bus:AUD.mus,rv:.55})}
  // zonens signaturlager
  if(inst==='katedral'&&barNo%2===0)bell(T0,nf(0)/2,.075); /* kyrkklocka över Kronstad */
  if(inst==='iskatedral'&&barNo%4===0)bell(T0,nf(0)/2,.05);
  if(inst==='sand'||inst==='nil'){for(let b=0;b<4;b++){aNoise(T0+b*beat,.14,{ft:'lowpass',f:420,q:.8,v:b%2?.05:.09,bus:AUD.mus});
   if(b%2)aNoise(T0+b*beat+beat/2,.05,{f:5200,q:2,v:.02,bus:AUD.mus})}} /* ramtrumma */
  if(inst==='krig'){for(let b=0;b<4;b++)aNoise(T0+b*beat,.12,{f:1500,q:1,v:.055,bus:AUD.mus})}
  if(inst==='vindharpa'||inst==='is')for(let i=0;i<5;i++)aTone(T0+i*beat*.42,nf(deg+i+7)*2,1.6,{type:'sine',v:.018,a:.01,rv:.7,bus:AUD.mus});
  if(inst==='valv'||inst==='djup'){const f=aR(900,1500);aTone(T0+beat*aR(0,3),f,.35,{v:.022,f2:f*1.5,fd:.06,rv:.75,bus:AUD.mus})} /* droppe */
  if(inst==='myr'&&barNo%2===0)for(let i=0;i<3;i++)aTone(T0+i*.18,196,.14,{type:'square',v:.012,lp:650,f2:156,bus:AUD.mus}); /* groda långt borta */
  // trummor i strid
  if(fight){for(let b=0;b<4;b++){aTone(T0+b*beat,fight>1?90:110,.3,{v:fight>1?.2:.13,f2:40,fd:.1,bus:AUD.mus});if(b%2)aNoise(T0+b*beat,.16,{f:1800,q:.8,v:.05,bus:AUD.mus});aNoise(T0+b*beat+beat/2,.05,{f:7000,q:1,v:.025,bus:AUD.mus})}
   if(fight>1)for(let b=0;b<8;b++)aTone(T0+b*beat/2,nf(deg)/4,beat*.4,{type:'sawtooth',v:.05,lp:300,bus:AUD.mus})}
 }catch(e){}AUD.mT=T0+bar;AUD.bar++};
// miljöljud
const AMBZ={stad:{w:.2,f:800,ev:['fagel','folk']},aska:{w:.35,f:600,ev:['fagel','eld']},frost:{w:.9,f:900,ev:['vind']},helv:{w:.5,f:300,ev:['eld','eld','mull']},trask:{w:.25,f:400,ev:['groda','bubbla']},
 oken:{w:.7,f:700,ev:['vind']},sjunken:{w:.5,f:350,ev:['vag']},himmel:{w:.8,f:1200,ev:['vind','fagel']},vulkan:{w:.5,f:250,ev:['eld','mull']},borg:{w:.8,f:800,ev:['vind','droppe']},egypt:{w:.65,f:650,ev:['vind','fagel']},bg:{w:.3,f:600,ev:['folk']},
 raid:{w:.4,f:180,ev:['mull','droppe']},drake:{w:.5,f:200,ev:['mull','eld']},dung:{w:.3,f:220,ev:['droppe','droppe','mull']}};
const AEV={fagel(t){if(isNight()){aTone(t,aR(3800,4400),.05,{v:.012});aTone(t+.12,aR(3800,4400),.05,{v:.012});return}const f=aR(2200,3600);for(let i=0;i<aR(2,5);i++)aTone(t+i*.11,f*aR(.9,1.2),.09,{v:.018,f2:f*aR(1.1,1.4),pan:aR(-.7,.7),bus:AUD.amb})},
 folk(t){aNoise(t,2.5,{f:aR(500,800),q:2,v:.03,a:.8,sus:.4,bus:AUD.amb,pan:aR(-.5,.5)})},
 eld(t){for(let i=0;i<aR(3,8);i++)aNoise(t+i*aR(.03,.12),.03,{f:aR(2000,5000),q:2,v:.05,bus:AUD.amb,pan:aR(-.6,.6)})},
 vind(t){aNoise(t,4,{f:aR(400,900),f2:aR(600,1400),q:3,v:.06,a:1.5,sus:.3,bus:AUD.amb,pan:aR(-.6,.6)})},
 mull(t){aNoise(t,3,{ft:'lowpass',f:160,q:1,v:.12,a:.8,sus:.3,bus:AUD.amb,rv:.3})},
 groda(t){const f=aR(180,260);for(let i=0;i<aR(2,4);i++)aTone(t+i*.16,f,.1,{type:'square',v:.012,lp:700,f2:f*.8,pan:aR(-.7,.7),bus:AUD.amb})},
 bubbla(t){for(let i=0;i<3;i++)aTone(t+i*.09,aR(400,700),.06,{v:.015,f2:aR(900,1300),bus:AUD.amb})},
 vag(t){aNoise(t,3.5,{ft:'lowpass',f:700,f2:300,q:.5,v:.08,a:1.4,sus:.2,bus:AUD.amb,pan:aR(-.5,.5)})},
 droppe(t){const f=aR(900,1600);aTone(t,f,.18,{v:.025,f2:f*1.6,fd:.05,rv:.7,bus:AUD.amb,pan:aR(-.6,.6)})}};
function audAmbSet(zk){for(const n of AUD.ambN){try{n.g.gain.setTargetAtTime(0,AC.currentTime,.6);n.s.stop(AC.currentTime+3)}catch(e){}}AUD.ambN=[];AUD.ambZ=zk;const A=AMBZ[zk];if(!A)return;
 const s=AC.createBufferSource();s.buffer=AUD.nz;s.loop=true;const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=A.f;const g2=AC.createGain();g2.gain.value=0;g2.gain.setTargetAtTime(.09*A.w,AC.currentTime,1.2);
 const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.07;lg.gain.value=A.f*.35;lfo.connect(lg).connect(fl.frequency);lfo.start();s.connect(fl).connect(g2).connect(AUD.amb);s.start();AUD.ambN.push({s,g:g2,l:lfo})}
function audAmbTick(dt){if(!AC||!hero||!Z||!auInit())return;auVol();const zk=AMBZ[Z.z]?Z.z:isDung(Z.z)?'dung':'aska';if(zk!==AUD.ambZ)audAmbSet(zk);if(!SETG.sfx)return;
 AUD.ambT-=dt;if(AUD.ambT<=0){AUD.ambT=aR(2.5,7)*(1+(typeof thermLvl==='function'?thermLvl():0));/* 5 ambient glesare vid värme */const A=AMBZ[zk];try{AEV[A.ev[Math.random()*A.ev.length|0]](AC.currentTime+.05)}catch(e){}}
 // fotsteg
 if(P.dead<=0&&!P.mounted&&!P.leap){const d=Math.hypot(P.x-AUD.px,P.y-AUD.py);if(d>0&&d<40)AUD.stepD+=d;if(AUD.stepD>58){AUD.stepD=0;sndAt('step',null,null,{v:.8})}}AUD.px=P.x;AUD.py=P.y;
 // sällsynt loot
 if(typeof loot!=='undefined')for(const l of loot){if(l.k!=='sak'||!l.it||AUD.lootSeen.has(l))continue;AUD.lootSeen.add(l);if(l.it.r>=2&&Math.hypot(l.x-P.x,l.y-P.y)<700)sndAt('sting',l.x,l.y,{r:l.it.r})}}
// koppla in ljuden i spelet
{const _h=hitMob;hitMob=function(m,d,o){const was=m&&!m.dead;const r=_h.apply(this,arguments);try{if(was){if(o&&o.dot)sndAt('dot',m.x,m.y);else sndAt('hit',m.x,m.y)}}catch(e){}return r}}
{const _c=critFx;critFx=function(m){try{sndAt('crit',m.x,m.y)}catch(e){}return _c.apply(this,arguments)}}
{const _k=kill;kill=function(m){const was=m&&!m.dead;const r=_k.apply(this,arguments);try{if(was)sndAt(m.boss||m.wb?'boom':'kill',m.x,m.y,{big:!!(m.boss||m.wb||m.rare)})}catch(e){}return r}}
{const _hp=hurtP;hurtP=function(d){const h0=P.hp;const r=_hp.apply(this,arguments);try{if(P.hp<h0&&P.dead<=0)sndAt('hurt')}catch(e){}return r}}
{const _d=die;die=function(){const r=_d.apply(this,arguments);try{sndAt('die')}catch(e){}return r}}
{const _he=heal;heal=function(){const r=_he.apply(this,arguments);try{sndAt('heal')}catch(e){}return r}}
{const _q=questDone;questDone=function(){AUD.next='quest';try{return _q.apply(this,arguments)}finally{AUD.next=''}}}
{const _tr=travel;travel=function(to){const z0=Z&&Z.z;const r=_tr.apply(this,arguments);try{if(Z&&Z.z!==z0)sndAt('portal')}catch(e){}return r}}
{const _op=openPnl;openPnl=function(){try{sndAt('open')}catch(e){}return _op.apply(this,arguments)}}
{const _cl=closePnl;closePnl=function(){try{if(typeof pnlK!=='undefined'&&pnlK)sndAt('close')}catch(e){}return _cl.apply(this,arguments)}}
if(typeof stormProc==='function'){const _sp=stormProc;stormProc=function(){try{sndAt('thunder')}catch(e){}return _sp.apply(this,arguments)}}
{const _sh=shoot;shoot=function(a,k){const r=_sh.apply(this,arguments);try{if(k==='eld'||k==='big')sndAt('fire')}catch(e){}return r}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{audAmbTick(dt||0)}catch(e){}}}
// ljudet startar vid första tryck (mobiler kräver det)
addEventListener('pointerdown',()=>{try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();auInit();auVol()}catch(e){}},{passive:true});
document.addEventListener('visibilitychange',()=>{try{if(!AC)return;if(document.hidden)AC.suspend();else AC.resume()}catch(e){}});

/* =================== Nidhöggs huvud som trofé (Drakdräparens rop) och hån-animation =================== */
const NHB=2*3600e3,NH={last:undefined};
// buffen: +5 % kritisk träff i två timmar
{const _st=st;st=function(){const o=_st.apply(this,arguments);try{if(hero&&hero.nidBuff>Date.now())o.crit=(o.crit||0)+.05}catch(e){}return o}}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h){const v=num(h.nidBuff);if(v>Date.now())n.nidBuff=Math.min(v,Date.now()+NHB)}return n}}
function nidGrant(at){const until=Math.min((at||Date.now())+NHB,Date.now()+NHB);if(hero.nidBuff&&hero.nidBuff>=until-1000)return;hero.nidBuff=until;recalc();dirty=1;
 msg('Drakdräparens rop! Nidhöggs huvud hänger i Kronstad · +5 % kritisk träff i 2 timmar');try{snd('lvl')}catch(e){}fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6},{k:'ring',x:P.x,y:P.y,r:160,c:'#ff6a3a',t:.8,m:.8});addShake(4)}
function nidTick(){if(!hero)return;if(hero.nidBuff&&hero.nidBuff<=Date.now()){delete hero.nidBuff;recalc();dirty=1;msg('Drakdräparens rop har avtagit')}
 const h=HOF&&num(HOF.hung)||0;if(h!==NH.last){const prev=NH.last;NH.last=h;if(h&&Date.now()-h<120000&&Z&&Z.z==='stad'&&prev!==undefined)nidGrant(h);else if(h&&prev===undefined&&Date.now()-h<120000&&Z&&Z.z==='stad')nidGrant(h)}}
{const _u=update;update=function(){_u.apply(this,arguments);try{nidTick()}catch(e){}}}
// den som hänger upp huvudet får buffen direkt
{const _hh=hofHang;hofHang=async function(){const had=!!hero.nidHead;await _hh.apply(this,arguments);if(had&&!hero.nidHead){NH.last=Date.now();nidGrant(Date.now())}}}
// huvudet syns på väggen i två timmar
function drawNidHead(tm,left){g.save();
 // kedjor
 g.strokeStyle='#3a3430';g.lineWidth=2.4;for(const s of [-1,1]){for(let i=0;i<6;i++){const y=-146+i*7;g.beginPath();g.ellipse(s*(36-i*2.2),y,2.2,3.6,s*.3,0,7);g.stroke()}}
 g.fillStyle='#2a2420';for(const s of [-1,1]){g.fillRect(s*40-4,-152,8,6)}
 g.translate(0,-96);const sw=Math.sin(tm*.9)*.03;g.rotate(sw);
 const d1='#4a0c12',d2='#6e1620',d3='#8e2430',hn='#d8ccb0',hd='#8a7a60';
 // nacke med blod
 g.fillStyle='#3a080c';g.beginPath();g.moveTo(-30,-44);g.quadraticCurveTo(0,-62,30,-44);g.lineTo(24,-30);g.lineTo(-24,-30);g.closePath();g.fill();
 // horn bakåt
 for(const s of [-1,1]){g.fillStyle=hn;g.beginPath();g.moveTo(s*16,-34);g.bezierCurveTo(s*44,-56,s*70,-50,s*82,-26);g.bezierCurveTo(s*64,-38,s*44,-36,s*26,-22);g.closePath();g.fill();g.strokeStyle=hd;g.lineWidth=1.4;g.stroke();
  for(let k=1;k<5;k++){const t=k/5;g.beginPath();g.moveTo(s*(18+t*56),-34-t*14+t*t*20);g.lineTo(s*(22+t*52),-26-t*12+t*t*16);g.stroke()}
  g.fillStyle=hn;g.beginPath();g.moveTo(s*30,-20);g.quadraticCurveTo(s*52,-14,s*58,4);g.quadraticCurveTo(s*44,-6,s*30,-8);g.closePath();g.fill();g.stroke()}
 // huvudet: skalle, lång nos och käke
 const hg=g.createLinearGradient(0,-40,0,70);hg.addColorStop(0,d3);hg.addColorStop(.45,d2);hg.addColorStop(1,d1);g.fillStyle=hg;
 g.beginPath();g.moveTo(-30,-32);g.quadraticCurveTo(0,-46,30,-32);g.quadraticCurveTo(38,-14,26,2);g.quadraticCurveTo(18,12,15,30);g.lineTo(13,58);g.quadraticCurveTo(0,68,-13,58);g.lineTo(-15,30);g.quadraticCurveTo(-18,12,-26,2);g.quadraticCurveTo(-38,-14,-30,-32);g.fill();
 g.strokeStyle='#1a0406';g.lineWidth=2.2;g.stroke();
 // kindtaggar
 for(const s of [-1,1])for(let k=0;k<3;k++){g.fillStyle=k?d1:hn;g.beginPath();g.moveTo(s*(27-k*3),-4+k*10);g.lineTo(s*(44-k*5),-2+k*12);g.lineTo(s*(24-k*3),6+k*10);g.closePath();g.fill();g.strokeStyle='#1a0406';g.lineWidth=1;g.stroke()}
 // fjäll
 g.strokeStyle='rgba(20,4,6,.45)';g.lineWidth=1;for(let r=0;r<9;r++)for(let c=-3;c<=3;c++){const x=c*8+(r%2?4:0),y=-32+r*9,wd=r<4?26:14;if(Math.abs(x)>wd-2)continue;g.beginPath();g.arc(x,y,4,.2,Math.PI-.2);g.stroke()}
 // nosrygg
 g.strokeStyle='rgba(255,140,120,.25)';g.lineWidth=3;g.beginPath();g.moveTo(0,-30);g.lineTo(0,50);g.stroke();
 for(let k=0;k<5;k++){g.fillStyle=hn;g.beginPath();g.moveTo(-3,-40+k*8);g.lineTo(0,-48+k*8);g.lineTo(3,-40+k*8);g.closePath();g.fill()}
 // ögonbrynskammar och döda ögon
 for(const s of [-1,1]){g.fillStyle=d1;g.beginPath();g.moveTo(s*6,-16);g.lineTo(s*32,-24);g.lineTo(s*26,-10);g.closePath();g.fill();
  g.fillStyle='#1a0a06';g.beginPath();g.ellipse(s*17,-10,6.5,3,s*-.3,0,7);g.fill();g.fillStyle='rgba(255,150,40,'+(.2+.12*Math.sin(tm*1.7))+')';g.beginPath();g.ellipse(s*17,-10,4,1.2,s*-.3,0,7);g.fill()}
 // näsborrar längst fram
 g.fillStyle='#1a0406';for(const s of [-1,1]){g.beginPath();g.ellipse(s*6,52,2.6,1.6,s*.5,0,7);g.fill()}
 // tänder längs käken
 g.fillStyle='#efe6d2';for(const s of [-1,1])for(let k=0;k<5;k++){const y=24+k*7,x=s*(15-k*.4);g.beginPath();g.moveTo(x,y);g.lineTo(x+s*1,y+7);g.lineTo(x-s*3,y+2);g.closePath();g.fill()}
 for(const s of [-1,1]){g.beginPath();g.moveTo(s*10,58);g.lineTo(s*8,72);g.lineTo(s*5,59);g.closePath();g.fill()}
 // tunga
 g.fillStyle='#a8323e';g.beginPath();g.moveTo(-3,62);g.quadraticCurveTo(2,80+Math.sin(tm*1.3)*2,7,90);g.quadraticCurveTo(-1,80,-5,64);g.closePath();g.fill();
 // dropp
 g.fillStyle='#6a0a12';for(let i=0;i<3;i++){const ph=(tm*.5+i*.33)%1,x=[-14,4,16][i];g.globalAlpha=1-ph;g.beginPath();g.ellipse(x,-28+ph*90+(i===1?40:0),1.6,2.6,0,0,7);g.fill()}g.globalAlpha=1;
 g.restore();
 // skylt
 g.font='700 11px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t='Drakdräparens rop · '+Math.ceil(left/60000)+' min kvar';g.strokeText(t,0,-170);g.fillStyle='#ffb070';g.fillText(t,0,-170)}
{const _dw=drawHofWall;drawHofWall=function(h,tm){_dw.apply(this,arguments);try{const hung=HOF&&num(HOF.hung)||0,left=hung+NHB-Date.now();if(hung&&left>0){g.save();g.translate(h.x,h.y);
  // täck skölden och häng upp huvudet
  drawNidHead(tm,left);g.restore()}}catch(e){}}}
// buffen syns på skärmen
{const _dwN=drawWeather;drawWeather=function(){_dwN.apply(this,arguments);try{if(!hero||!(hero.nidBuff>Date.now())||typeof bfRow!=='undefined')return;const left=hero.nidBuff-Date.now(),hh=Math.floor(left/3600e3),mm=Math.floor(left%3600e3/60000);
 const t='Drakdräparens rop +5 % crit · '+(hh?hh+' h ':'')+mm+' min';g.save();g.font='800 12px Cinzel,serif';g.textAlign='left';g.lineWidth=4;g.strokeStyle='#000';g.strokeText(t,14,H-44);g.fillStyle='#ffb070';g.fillText(t,14,H-44);g.restore()}catch(e){}}}
// hån: svärdet upp och skölden mot bröstet
{const _ta=taunt;taunt=function(){const r=_ta.apply(this,arguments);try{P.tauA=performance.now();LKF=lkFull();setTimeout(()=>{try{LKF=lkFull()}catch(e){}},1200);if(typeof sndAt==='function'){sndAt('taunt');if(hero&&hero.cls==='paladin')setTimeout(()=>sndAt('dshield'),180)}}catch(e){}return r}}
{const _lt=lkFull;lkFull=function(){const o=_lt.apply(this,arguments);if(performance.now()-(P.tauA||-1e9)<1150)o.tau=1;return o}}
{const _flt=fixLook;fixLook=function(l){const o=_flt(l);if(l&&l.tau)o.tau=1;return o}}
if(typeof SFX!=='undefined'){SFX.taunt=t=>{aNoise(t,.32,{f:420,f2:300,q:4,v:.35,a:.03,rv:.25});aNoise(t,.3,{f:1100,f2:800,q:5,v:.18,a:.03});aTone(t,140,.3,{type:'sawtooth',v:.05,lp:700});
  for(const d of [.45,.78]){aNoise(t+d,.18,{ft:'lowpass',f:900,v:.35});aTone(t+d,190,.25,{v:.12,f2:90});aTone(t+d,1240,.4,{v:.03,rv:.3})}};GAP.taunt=600}

/* =================== paladinens heliga effekter: Gudomlig sköld, Konsekrering, Heligt ljus och Hån =================== */
const PAD={gs:.5,kon:.8,hl:1.3},PZ=[];
function paSet(k){P.paK=k;P.paT=performance.now();try{LKF=lkFull()}catch(e){}setTimeout(()=>{try{LKF=lkFull()}catch(e){}},PAD[k]*1000+80)}
{const _lp=lkFull;lkFull=function(){const o=_lp.apply(this,arguments);try{const n=performance.now();if(P.paK&&n-(P.paT||0)<PAD[P.paK]*1000)o.pa=P.paK;if(buffV('immune')&&hero&&hero.cls==='paladin')o.ds=1;const z=PZ.find(z=>z.me&&z.t>0);if(z)o.kz=[Math.round(z.x),Math.round(z.y),Math.round(z.r),Math.round(z.t*10)/10]}catch(e){}return o}}
{const _fp=fixLook;fixLook=function(l){const o=_fp(l);if(l){if(PAD[l.pa])o.pa=l.pa;if(l.ds)o.ds=1;if(Array.isArray(l.kz)&&l.kz.length===4&&l.kz.every(v=>Number.isFinite(+v)))o.kz=l.kz.map(Number)}return o}}
// Gudomlig sköld
{const _sb=setBuff;setBuff=function(k,v,dur){const r=_sb.apply(this,arguments);try{if(k==='immune'&&hero){if(hero.cls==='paladin')paSet('gs');setTimeout(()=>{try{LKF=lkFull()}catch(e){}},dur*1000+60);if(typeof sndAt==='function'&&hero.cls==='paladin')sndAt('dshield')}}catch(e){}return r}}
// Konsekrering
{const _ca=castAb;castAb=function(ab){const r=_ca.apply(this,arguments);try{if(ab&&ab.n==='Konsekrering'&&r!==false){paSet('kon');for(const z of PZ)if(z.me)z.t=0;PZ.push({x:P.x,y:P.y,r:ab.r||130,t:6,m:6,tk:.35,me:1});if(typeof sndAt==='function')sndAt('consec')}}catch(e){}return r}}
// Heligt ljus (paladinens grundförmåga)
{const _sk=skill;skill=function(ab){const b=P.scd;const r=_sk.apply(this,arguments);try{if(hero&&hero.cls==='paladin'&&P.scd>b&&(!ab||ab.n==='Heligt ljus')){paSet('hl');if(typeof sndAt==='function')sndAt('holylight')}}catch(e){}return r}}
// konsekreringen bränner fiender, stärker försvaret och drar till sig fienderna
function paTick(dt){for(const z of PZ){if(!z.me)continue;z.t-=dt;z.tk-=dt;if(z.t<=0)continue;
  if(P.dead<=0&&Math.hypot(P.x-z.x,(P.y-z.y)/.62)<z.r)setBuff('dr',.85,.6);
  if(z.tk<=0){z.tk=1;const D=dmgNow()*S.abm*.45;for(const m of sphMobs(z.x,z.y,z.r))if(!m.dead&&Math.hypot(m.x-z.x,(m.y-z.y)/.62)<z.r+m.r&&losClear(z.x,z.y,m.x,m.y)){hitMob(m,D,{nocrit:1});m.lth=(m.lth||0)+D*3;m.aggro=1}
   for(const q of sphPeers(z.x,z.y,z.r))if(enemyPeer(q)&&Math.hypot(q.x-z.x,(q.y-z.y)/.62)<z.r&&losClear(z.x,z.y,q.x,q.y))pvpHit(q,D)}}
 for(let i=PZ.length-1;i>=0;i--)if(PZ[i].t<=0){PZ.splice(i,1);try{LKF=lkFull()}catch(e){}}
 if(Z&&PZ.length&&PZ[0].z&&PZ[0].z!==Z.z)PZ.length=0;for(const z of PZ)z.z=z.z||Z.z}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(hero)paTick(dt||0)}catch(e){}}}
// marken: runcirkel, sprickor och helig eld
function drawConsec(x,y,r,left,tm,full){const a=Math.min(1,left/.6,(full-left)*4+.2);g.save();g.translate(x,y);g.globalAlpha=a;
 g.save();g.scale(1,.62);const gl=g.createRadialGradient(0,0,r*.1,0,0,r);gl.addColorStop(0,'rgba(255,236,160,.55)');gl.addColorStop(.7,'rgba(255,190,70,.35)');gl.addColorStop(1,'rgba(255,170,40,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.globalCompositeOperation='lighter';
 // sprickor
 g.strokeStyle='rgba(255,220,120,.9)';g.lineWidth=2.2;g.shadowColor='#ffcf5a';g.shadowBlur=10;for(let i=0;i<9;i++){const an=i*.698+.3;g.beginPath();let px=Math.cos(an)*r*.18,py=Math.sin(an)*r*.18;g.moveTo(px,py);for(let k=1;k<5;k++){const rr=r*(.18+k*.19),w=Math.sin(i*7.1+k*3.3)*.18;px=Math.cos(an+w)*rr;py=Math.sin(an+w)*rr;g.lineTo(px,py)}g.stroke()}
 // runringar
 g.lineWidth=2;g.strokeStyle='rgba(255,230,150,.95)';g.beginPath();g.arc(0,0,r*.92,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,r*.78,0,7);g.stroke();
 g.save();g.rotate(tm*.4);g.fillStyle='rgba(255,240,180,.95)';for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.save();g.translate(r*.85,0);g.rotate(Math.PI/2);g.fillRect(-1,-5,2,10);if(i%2){g.fillRect(-4,-1,8,2)}else{g.beginPath();g.arc(0,0,3,0,7);g.stroke()}g.restore()}g.restore();
 // korset i mitten
 g.save();g.rotate(-tm*.25);g.strokeStyle='rgba(255,245,200,.9)';g.lineWidth=3;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,r*.12);g.lineTo(0,r*.5);g.stroke()}g.restore();
 g.restore();
 // helig eld som strålar uppåt
 g.globalCompositeOperation='lighter';g.shadowBlur=0;const n=full?14:10;for(let i=0;i<n;i++){const an=i/n*6.283+Math.sin(i*3.7)*.3,rr=r*(.35+.55*((i*.618)%1)),fx2=Math.cos(an)*rr,fy=Math.sin(an)*rr*.62,ph=(tm*1.6+i*.37)%1,h=18+22*Math.sin(ph*Math.PI);
  const fg=g.createLinearGradient(fx2,fy,fx2,fy-h);fg.addColorStop(0,'rgba(255,200,80,.85)');fg.addColorStop(.6,'rgba(255,240,170,.5)');fg.addColorStop(1,'rgba(255,255,230,0)');g.fillStyle=fg;
  g.beginPath();g.moveTo(fx2-5,fy);g.quadraticCurveTo(fx2-4+Math.sin(tm*9+i)*3,fy-h*.6,fx2+Math.sin(tm*7+i)*2,fy-h);g.quadraticCurveTo(fx2+4,fy-h*.5,fx2+5,fy);g.closePath();g.fill()}
 g.restore()}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{for(const z of PZ)if(z.t>0)drawConsec(z.x,z.y,z.r,z.t,tm,z.m);
  for(const q of peers.values())if(q.z===Z.z&&q.lk&&q.lk.kz){const k=q.lk.kz;if(k[3]>0)drawConsec(k[0],k[1],k[2],k[3],tm,6)}}catch(e){}}}
// figurens armar under besvärjelserna och ljuseffekterna runt figuren
{const _dh=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const r=_dh.apply(this,arguments);try{if(!lk||dead)return r;
  let pk='',pq=-1;if(lk.pa&&ref){pk=lk.pa;pq=ref._paK===pk&&ref._paS!=null?Math.min(1,(tm-ref._paS)/PAD[pk]):0}
  g.save();g.translate(x,y);const IV=g.getTransform().invertSelf(),loc=d=>{if(!d)return null;const p=IV.transformPoint({x:d[0],y:d[1]});return[p.x,p.y]};const OH=loc(ref&&ref._oh)||[6,-80],TIP=loc(ref&&ref._tip)||[0,-118];const WH=loc(ref&&ref._wh)||[TIP[0],TIP[1]+36];g.globalCompositeOperation='lighter';
  if(pk==='gs'&&pq<1){const k=pq;g.strokeStyle='rgba(255,230,140,'+(1-k)+')';g.lineWidth=4*(1-k)+1;g.beginPath();g.ellipse(0,-30,20+40*k,(20+40*k)*1.2,0,0,7);g.stroke();const hx=OH[0],hy0=OH[1];const hg=g.createRadialGradient(hx,hy0,0,hx,hy0,18);hg.addColorStop(0,'rgba(255,250,220,'+(1-k)+')');hg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=hg;g.fillRect(hx-18,hy0-18,36,36)}
  // Konsekrering: nedslag i marken
  if(pk==='kon'&&pq>=.4){const k=Math.min(1,(pq-.4)/.6);g.save();g.scale(1,.62);g.strokeStyle='rgba(255,220,120,'+(1-k)+')';g.lineWidth=6*(1-k)+1;g.beginPath();g.arc(0,0,20+110*k,0,7);g.stroke();g.restore();
   const fg=g.createRadialGradient(0,0,0,0,0,40);fg.addColorStop(0,'rgba(255,245,200,'+(1-k)*.9+')');fg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=fg;g.fillRect(-40,-40,80,80)}
  // Heligt ljus: ljus samlas i handen och en pelare faller ner över målet
  if(pk==='hl'){if(pq<.6){const k=pq/.6,hx=OH[0],hy=OH[1]-4;const og=g.createRadialGradient(hx,hy,0,hx,hy,8+16*k);og.addColorStop(0,'rgba(255,255,235,.95)');og.addColorStop(.5,'rgba(255,220,120,'+(.5+.4*k)+')');og.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=og;g.beginPath();g.arc(hx,hy,8+16*k,0,7);g.fill();
    for(let i=0;i<6;i++){const a=i*1.05+tm*3,d=(1-((tm*2+i*.17)%1))*30;g.fillStyle='rgba(255,236,170,.8)';g.beginPath();g.arc(hx+Math.cos(a)*d,hy+Math.sin(a)*d,1.5,0,7);g.fill()}}
   if(pq>=.45){const k=(pq-.45)/.55,al=Math.sin(Math.min(1,k)*Math.PI),w=26+10*Math.sin(tm*20);const pg2=g.createLinearGradient(-w,0,w,0);pg2.addColorStop(0,'rgba(255,200,80,0)');pg2.addColorStop(.35,'rgba(255,225,130,'+.55*al+')');pg2.addColorStop(.5,'rgba(255,255,235,'+.95*al+')');pg2.addColorStop(.65,'rgba(255,225,130,'+.55*al+')');pg2.addColorStop(1,'rgba(255,200,80,0)');
    g.fillStyle=pg2;g.fillRect(-w,-620,w*2,620);g.save();g.scale(1,.5);const bg2=g.createRadialGradient(0,0,0,0,0,60);bg2.addColorStop(0,'rgba(255,250,220,'+al+')');bg2.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=bg2;g.beginPath();g.arc(0,0,60,0,7);g.fill();g.restore();
    for(let i=0;i<8;i++){const yy=-((tm*260+i*80)%600);g.fillStyle='rgba(255,250,220,'+.8*al+')';g.fillRect(Math.sin(i*2.3)*w*.6-1,yy,2,10)}}}
  // Hån för paladin: heligt ljus från himlen till svärdet
  if(lk.tau&&cls==='paladin'&&ref&&ref._tauS!=null){const k=Math.min(1,(tm-ref._tauS)/1.1);if(k>.15){const al=Math.sin(Math.min(1,(k-.15)/.85)*Math.PI),tx=TIP[0],ty=TIP[1];
   const bw=10;const bg3=g.createLinearGradient(tx-bw,0,tx+bw,0);bg3.addColorStop(0,'rgba(255,210,90,0)');bg3.addColorStop(.5,'rgba(255,252,225,'+al+')');bg3.addColorStop(1,'rgba(255,210,90,0)');g.fillStyle=bg3;g.fillRect(tx-bw,-640,bw*2,640+ty);
   const fl=g.createRadialGradient(tx,ty,0,tx,ty,30);fl.addColorStop(0,'rgba(255,255,240,'+al+')');fl.addColorStop(1,'rgba(255,210,90,0)');g.fillStyle=fl;g.beginPath();g.arc(tx,ty,30,0,7);g.fill();
   g.save();g.lineCap='round';g.strokeStyle='rgba(255,215,110,'+al*.55+')';g.lineWidth=11;g.beginPath();g.moveTo(WH[0],WH[1]);g.lineTo(tx,ty);g.stroke();g.strokeStyle='rgba(255,255,235,'+al*.9+')';g.lineWidth=3.5;g.stroke();g.restore();
   {const cy=ty-34-10*k,cs=10+4*al;g.strokeStyle='rgba(255,235,150,'+al+')';g.lineWidth=4;g.beginPath();g.moveTo(tx,cy-cs);g.lineTo(tx,cy+cs*1.2);g.moveTo(tx-cs*.75,cy-cs*.2);g.lineTo(tx+cs*.75,cy-cs*.2);g.stroke();const cg=g.createRadialGradient(tx,cy,0,tx,cy,cs*2.2);cg.addColorStop(0,'rgba(255,240,180,'+al*.5+')');cg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=cg;g.beginPath();g.arc(tx,cy,cs*2.2,0,7);g.fill()}
   {const rr=30+200*k;g.save();g.scale(1,.62);g.strokeStyle='rgba(255,225,130,'+(1-k)*.9+')';g.lineWidth=5*(1-k)+1;g.beginPath();g.arc(0,0,rr,0,7);g.stroke();g.restore()}
   g.strokeStyle='rgba(255,245,200,'+al*.8+')';g.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*.785+tm*2;g.beginPath();g.moveTo(tx+Math.cos(a)*8,ty+Math.sin(a)*8);g.lineTo(tx+Math.cos(a)*(20+6*Math.sin(tm*12+i)),ty+Math.sin(a)*(20+6*Math.sin(tm*12+i)));g.stroke()}}}
  g.restore()}catch(e){try{g.restore()}catch(e2){}}return r}}
if(typeof SFX!=='undefined'){
 SFX.dshield=t=>{[0,4,7,12,16].forEach((s,i)=>aTone(t+i*.025,392*2**(s/12),1.4,{type:'sine',v:.035,a:.15,rv:.6}));aNoise(t,1,{f:5000,q:2,v:.05,a:.2,rv:.5});aTone(t,98,.6,{v:.08,f2:196})};
 SFX.consec=t=>{aNoise(t+.3,.5,{ft:'lowpass',f:700,f2:120,v:.4});aTone(t+.3,80,.5,{v:.25,f2:35});aNoise(t+.35,1.6,{ft:'lowpass',f:2200,f2:600,q:.5,v:.12,a:.2,rv:.3});[0,7,12].forEach((s,i)=>aTone(t+.3,262*2**(s/12),1.6,{type:'sawtooth',v:.02,lp:1800,a:.2,rv:.6}))};
 SFX.holylight=t=>{[0,4,7,11].forEach((s,i)=>aTone(t,330*2**(s/12),.7,{type:'sine',v:.025,a:.5,rv:.6}));aNoise(t,.7,{f:3000,f2:7000,q:2,v:.04,a:.5});[0,4,7,12,16,19].forEach((s,i)=>aTone(t+.6+i*.03,784*2**(s/12),1.2,{v:.03,rv:.7}));aNoise(t+.6,1,{ft:'lowpass',f:3000,f2:800,v:.08,rv:.4})};
 Object.assign(GAP,{dshield:500,consec:500,holylight:500})}

/* =================== Rättvisans hammare: kastas mot närmaste fiende och ljusringar snurrar runt huvudet =================== */
PAD.hj=.45;const HJ=[];
for(const a of AB.paladin||[])if(a.n==='Rättvisans hammare'){a.dd=3;a.range=Math.max(a.range||0,320)}
function hjFx(x,y,r,from){HJ.push({x,y,r:r||14,t:0,from})}
function justiceHammerFx(target){
 P.hjX=[Math.round(target.x),Math.round(target.y),Math.round(target.r||14)];
 paSet('hj');
 hjFx(target.x,target.y,target.r,{x:P.x,y:P.y});
 target.hjU=performance.now()+3000;
 if(typeof sndAt==='function')sndAt('hammer',target.x,target.y);
}
{const _lh=lkFull;lkFull=function(){const o=_lh.apply(this,arguments);if(o.pa==='hj'&&P.hjX)o.hj=P.hjX;return o}}
{const _fh2=fixLook;fixLook=function(l){const o=_fh2(l);if(l&&l.pa==='hj')o.pa='hj';if(l&&Array.isArray(l.hj)&&l.hj.length===3&&l.hj.every(v=>Number.isFinite(+v)))o.hj=l.hj.map(Number);return o}}
/* =================== del 5 · paladin: synliga effekter vid kast ===================
   Heligt ljus / Läkande hand (allyheal): den siktade versionen (v243) visar bara en tunn grön
   stråle — den gamla pelareffekten (paSet 'hl') når aldrig fram, eftersom grundförmågan numera
   är allyheal och inte basic. Målet får här en gyllene pelare + ring + ljuspartiklar.
   Välsignelse: ring vid kamraten som får effekten (på sig själv finns redan ring).
   Domens slag: RÖRS INTE här — det har redan en egen flygande hammare (djFly/drawDj/djImpact,
   11-start.js:855) med fördröjd träff + dom-debuff; den wrappern (rad 861) ligger UTANFÖR denna
   och returnerar utan att anropa kedjan, så ett hjFx-anrop här skulle aldrig nå fram.
   Ljusbarriär (wall): guldring + ljuspartiklar i murens mitt när den reses.
   Målet räknas ut FÖRE kastet, med samma regel som respektive case använder (allyheal: samma
   sökning som basfallet, med allyF-respekt; absorb/hotally: spAlly(450,true)).
   Effekten läggs bara på om kastet gick igenom (r!==false) och bara för paladin. */
function hlBurst5(x,y,rem){if(!rem)try{if(typeof room!=='undefined'&&room&&Z)room.emit('hvis',{k:'hb',z:Z.z,x:Math.round(x),y:Math.round(y)}).catch(()=>{})}catch(e){}try{fxAdd({k:'pillar',x,y,t:.7,m:.7,nn:1},{k:'ring',x,y,r:52,c:'#ffe9a0',t:.5,m:.5,nn:1})}catch(e){}try{emit(x,y-24,10,{e:'holy',sp:90,life:.7,size:6,up:90,jit:30})}catch(e){}try{if(typeof GFX!=='undefined'&&GQ())gLight(x,y-24,110,'#ffe08a',.4)}catch(e){}}
{const _ca5=castAb;castAb=function(ab,tg,i,skipCd){let tgt=null;
 try{
  if(ab&&ab.t==='allyheal'){
   if(allyF)tgt=spAlly(450,true)||P;
   else{let best=null,bh=.95;for(const q of sphPeers(P.x,P.y,630)){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;if(Math.hypot(q.x-P.x,q.y-P.y)>630)continue;if(q.hp<bh){bh=q.hp;best=q}}tgt=(best&&room&&(P.hp/S.mhp>bh))?best:P}
  }
  else if(ab&&ab.n==='Välsignelse')tgt=spAlly(450,true)||P;
 }catch(e){}
 const r=_ca5.apply(this,arguments);
 try{
  if(r===false||!ab||!hero||hero.cls!=='paladin')return r;
  if(ab.t==='allyheal'&&tgt){const tx=tgt.self?P.x:tgt.x,ty=tgt.self?P.y:tgt.y;hlBurst5(tx,ty)}
  else if(ab.n==='Välsignelse'&&tgt&&!tgt.self){fxAdd({k:'ring',x:tgt.x,y:tgt.y,r:52,c:'#7dff9a',t:.5,m:.5});try{emit(tgt.x,tgt.y-24,8,{e:'holy',sp:60,life:.6,size:5,up:70,jit:24})}catch(e){}}
 }catch(e){}
 return r}}
{const _cAim5=castAim;castAim=function(ab,t){const r=_cAim5.apply(this,arguments);
 try{if(ab&&ab.n==='Ljusbarriär'&&r!==false&&t&&typeof t.x==='number'){const c=clampAim(ab,t.x,t.y);fxAdd({k:'ring',x:c.x,y:c.y,r:70,c:'#ffe9a0',t:.5,m:.5});try{emit(c.x,c.y-24,12,{e:'holy',sp:90,life:.7,size:6,up:80,jit:30})}catch(e){}try{if(typeof GFX!=='undefined'&&GQ())gLight(c.x,c.y,150,'#ffe08a',.4)}catch(e){}}}catch(e){}
 return r}}
// andra spelare ser också hammaren
const HJseen=new Map();
function hjPeers(){for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.hj)continue;const k=q.lsw+':'+q.lk.hj.join(',');if(HJseen.get(q.id)===k)continue;HJseen.set(q.id,k);hjFx(q.lk.hj[0],q.lk.hj[1],q.lk.hj[2],{x:q.x,y:q.y});const m=mobs.find(m=>!m.dead&&Math.hypot(m.x-q.lk.hj[0],m.y-q.lk.hj[1])<40);if(m)m.hjU=performance.now()+3000}}
function drawHammer(h,tm){const t=h.t,hit=h.y-h.r*2-2,top=hit-150;let x=h.x,y,rot,al;
 if(h.from){
  const progress=Math.min(1,t/.32);
  x=h.from.x+(h.x-h.from.x)*progress;
  y=h.from.y-32+(hit-26-(h.from.y-32))*progress-32*Math.sin(Math.PI*progress);
  rot=Math.PI*(1+2*progress);al=t<.32?1:Math.max(0,1-(t-.32)/.5);
 }else if(t<.22){const k=t/.22;y=top-26;rot=Math.PI-1.3*k;al=k}else if(t<.34){const k=(t-.22)/.12;y=top-26+(hit-top)*k*k;rot=Math.PI-1.3+1.3*k;al=1}else{y=hit-26;rot=Math.PI;al=Math.max(0,1-(t-.34)/.5)}
 g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha=al;g.globalCompositeOperation='lighter';
 const gl=g.createRadialGradient(0,-10,0,0,-10,46);gl.addColorStop(0,'rgba(255,245,200,.8)');gl.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=gl;g.fillRect(-46,-56,92,92);
 g.globalCompositeOperation='source-over';
 // skaft
 g.fillStyle='#fff2c0';g.strokeStyle='#c8902a';g.lineWidth=1.5;g.fillRect(-2.5,-6,5,40);g.strokeRect(-2.5,-6,5,40);g.fillStyle='#ffd25a';g.beginPath();g.arc(0,36,4,0,7);g.fill();
 // huvud
 const hg=g.createLinearGradient(0,-26,0,-4);hg.addColorStop(0,'#fffbe8');hg.addColorStop(1,'#ffcf5a');g.fillStyle=hg;g.beginPath();g.roundRect(-20,-26,40,20,4);g.fill();g.strokeStyle='#c8902a';g.lineWidth=2;g.stroke();
 g.fillStyle='#ffe58a';g.fillRect(-24,-24,5,16);g.fillRect(19,-24,5,16);g.strokeRect(-24,-24,5,16);g.strokeRect(19,-24,5,16);
 g.fillStyle='#fffdf0';g.fillRect(-1.5,-24,3,16);g.fillRect(-6,-18,12,3);
 g.restore();
 // smäll
 if(t>=.32&&t<.9){const k=(t-.32)/.58;g.save();g.globalCompositeOperation='lighter';g.translate(h.x,hit);
  const fl=g.createRadialGradient(0,0,0,0,0,50);fl.addColorStop(0,'rgba(255,255,235,'+(1-k)+')');fl.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=fl;g.beginPath();g.arc(0,0,50,0,7);g.fill();
  g.strokeStyle='rgba(255,230,140,'+(1-k)+')';g.lineWidth=4*(1-k)+1;g.beginPath();g.ellipse(0,h.y-hit,20+90*k,(20+90*k)*.6,0,0,7);g.stroke();
  g.lineWidth=2;for(let i=0;i<10;i++){const a=i*.628,d0=10+40*k,d1=d0+14*(1-k);g.beginPath();g.moveTo(Math.cos(a)*d0,Math.sin(a)*d0);g.lineTo(Math.cos(a)*d1,Math.sin(a)*d1);g.stroke()}g.restore()}}
// snurrande ljusringar runt huvudet på bedövade fiender
function drawHjRings(m,tm){const left=(m.hjU-performance.now())/1000;if(left<=0)return;const al=Math.min(1,left*2),y=m.y-m.r*2-24;g.save();g.translate(m.x,y);g.globalAlpha=al;g.globalCompositeOperation='lighter';
 for(let i=0;i<2;i++){g.save();g.rotate(i?.25:-.2);g.strokeStyle='rgba(255,220,110,.9)';g.lineWidth=2;g.beginPath();g.ellipse(0,i*5,m.r*1.1+6,5,0,0,7);g.stroke();g.restore()}
 for(let i=0;i<4;i++){const a=tm*4+i*1.571,x=Math.cos(a)*(m.r*1.1+6),yy=Math.sin(a)*5;g.fillStyle='rgba(255,250,220,1)';g.beginPath();g.moveTo(x,yy-5);g.lineTo(x+1.6,yy-1.6);g.lineTo(x+5,yy);g.lineTo(x+1.6,yy+1.6);g.lineTo(x,yy+5);g.lineTo(x-1.6,yy+1.6);g.lineTo(x-5,yy);g.lineTo(x-1.6,yy-1.6);g.closePath();g.fill()}
 g.restore()}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);try{hjPeers();for(const h of HJ)drawHammer(h,tm);for(const m of mobs)if(!m.dead&&m.hjU)drawHjRings(m,tm)}catch(e){}}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{for(const h of HJ)h.t+=dt||0;for(let i=HJ.length-1;i>=0;i--)if(HJ[i].t>1)HJ.splice(i,1);
 // lamslagen: kan inte röra sig eller slå, och slutar kasta besvärjelser
 for(const m of mobs)if(m.hjU&&!m.dead&&performance.now()<m.hjU){m.db=m.db||{};if(!m.db.stun||m.db.stun.t<.2)m.db.stun={t:.3,dps:0,tk:.5};if(m.cast||m.casting)fxMark(m,"interrupt");m.cast=null;m.casting=0}}catch(e){}}}
if(typeof SFX!=='undefined'){SFX.hammer=(t,o)=>{const v=o?o.v:1;[0,7,12].forEach((s,i)=>aTone(t,523*2**(s/12),.35,{v:.03*v,a:.08,rv:.4}));aNoise(t+.28,.3,{ft:'lowpass',f:1400,v:.4*v,pan:o&&o.pan});aTone(t+.28,150,.35,{v:.2*v,f2:50});aTone(t+.3,1568,.9,{v:.05*v,rv:.6});aTone(t+.3,2093,.7,{v:.035*v,rv:.6})};GAP.hammer=300}

/* =================== raid-analysen som liten flyttbar ruta så man kan chatta samtidigt =================== */
const MINIP=new Set(['hrwipe']);
(function(){const st=document.createElement('style');st.textContent=`
#pnl.mini{left:10px;top:64px;width:min(360px,42vw);height:auto;max-height:calc(100dvh - 160px);border:1px solid #8a6a3a;border-radius:12px;padding:0 10px 10px;background:rgba(22,14,12,.93);backdrop-filter:blur(3px);animation:none;font-size:13px}
#pnl.mini header{cursor:move;touch-action:none;position:sticky;top:0;padding:6px 0;margin:0 0 4px}
#pnl.mini h2{font-size:15px}#pnl.mini h3{font-size:13px;margin:8px 0 3px}#pnl.mini .x{width:34px;height:34px;min-height:0}
#pnl.mini .kv{font-size:12px}#pnl.mini .btn{min-height:32px;padding:4px 8px;font-size:12px}
#pnl.mini .mnB{min-height:0;width:34px;height:34px;padding:0;font-size:16px}
#pnl.mini.mnC #pnlB{display:none}#pnl.mini.mnC{max-height:none}
`;document.head.append(st)})();
let mnPos=null;try{mnPos=JSON.parse(localStorage.getItem('mv-mini')||'null')}catch(e){}
function mnApply(){const on=MINIP.has(pnlK)&&!pnl.hidden;pnl.classList.toggle('mini',on);if(!on){pnl.classList.remove('mnC');pnl.style.left=pnl.style.top='';const b=document.getElementById('mnB');if(b)b.remove();return}
 if(mnPos){const w=pnl.offsetWidth||300;pnl.style.left=Math.max(0,Math.min(innerWidth-60,mnPos[0]))+'px';pnl.style.top=Math.max(0,Math.min(innerHeight-44,mnPos[1]))+'px'}
 if(!document.getElementById('mnB')){const b=el('button',{type:'button',className:'btn mnB',id:'mnB',textContent:'–',title:'Fäll ihop'});b.onclick=e=>{e.stopPropagation();pnl.classList.toggle('mnC');b.textContent=pnl.classList.contains('mnC')?'+':'–'};$('#pnlX').before(b)}}
{const _rp=renderPnl;renderPnl=function(){const r=_rp.apply(this,arguments);try{mnApply()}catch(e){}return r}}
{const _cp=closePnl;closePnl=function(){const r=_cp.apply(this,arguments);try{mnApply()}catch(e){}return r}}
// flytta rutan genom att dra i rubriken
(function(){const hd=pnl.querySelector('header');let d=null;
 hd.addEventListener('pointerdown',e=>{if(!pnl.classList.contains('mini')||e.target.closest('button'))return;const r=pnl.getBoundingClientRect();d={dx:e.clientX-r.left,dy:e.clientY-r.top,id:e.pointerId};try{hd.setPointerCapture(e.pointerId)}catch(e2){}e.preventDefault()});
 hd.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const x=Math.max(0,Math.min(innerWidth-60,e.clientX-d.dx)),y=Math.max(0,Math.min(innerHeight-44,e.clientY-d.dy));pnl.style.left=x+'px';pnl.style.top=y+'px';mnPos=[x,y]});
 const up=()=>{if(!d)return;d=null;try{localStorage.setItem('mv-mini',JSON.stringify(mnPos))}catch(e){}};hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up)})();

/* =================== buffs och debuffs som ikoner ovanför livet (HUD, över huvudet och på fiender) =================== */
const BFI={dmg:['svard','#ff9a5a',1,'Mer skada'],def:['skold','#c8b48a',1,'Stenhud'],dr:['skold','#ffd97a',1,'Skydd'],pimm:['skold','#c8a0ff',1,'Viljestark'],haste:['pil','#8fe8ff',1,'Snabb'],dodge:['vinge','#bfe8ff',1,'Undanglidning'],
 absorb:['skold','#ffe9a0',1,'Absorptionssköld'],immune:['sfar','#ffe08a',1,'Gudomlig sköld'],crit:['stjarna','#ffd34d',1,'Kritisk'],hot:['kors','#7dff9a',1,'Föryngring'],mat:['mat','#e8c46a',1,'Mätt'],nid:['drake','#ff8a4a',1,'Drakdräparens rop'],gift:['droppe','#9aff6a',1,'Giftblod'],
 poison:['droppe',DEBC.poison,0,'Förgiftad'],burn:['eld','#ff8a2e',0,'Brinner'],slow:['flinga','#8fd0ff',0,'Långsam'],freeze:['flinga','#bfe8ff',0,'Frusen'],silence:['tyst','#c45cff',0,'Tystad'],stun:['stjarnor','#ffd34d',0,'Bedövad'],fear:['skalle','#d6d6e6',0,'Rädd'],
 smitta:['droppe','#ff6a7a',0,'Smittat blod'],vansinne:['oga','#d08aff',0,'Vansinne']};
function bfGlyph(c,k,s,col){c.save();c.fillStyle=col;c.strokeStyle=col;c.lineWidth=Math.max(1.2,s*.12);c.lineCap='round';c.lineJoin='round';const h=s/2;c.beginPath();
 switch(k){case'svard':c.moveTo(-h*.6,h*.6);c.lineTo(h*.6,-h*.6);c.stroke();c.beginPath();c.moveTo(-h*.65,h*.15);c.lineTo(-h*.15,h*.65);c.stroke();break;
  case'skold':c.moveTo(-h*.6,-h*.6);c.lineTo(h*.6,-h*.6);c.lineTo(h*.55,0);c.quadraticCurveTo(h*.4,h*.5,0,h*.7);c.quadraticCurveTo(-h*.4,h*.5,-h*.55,0);c.closePath();c.fill();break;
  case'pil':for(const o of [-.3,.25]){c.beginPath();c.moveTo(o*h-h*.25,-h*.5);c.lineTo(o*h+h*.25,0);c.lineTo(o*h-h*.25,h*.5);c.stroke()}break;
  case'vinge':c.moveTo(-h*.6,h*.4);c.quadraticCurveTo(-h*.2,-h*.8,h*.7,-h*.5);c.quadraticCurveTo(h*.2,-h*.1,h*.4,h*.1);c.quadraticCurveTo(0,h*.1,-h*.6,h*.4);c.fill();break;
  case'sfar':c.globalAlpha=.4;c.arc(0,0,h*.65,0,7);c.fill();c.globalAlpha=1;c.beginPath();c.arc(0,0,h*.65,0,7);c.stroke();break;
  case'stjarna':for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?h*.3:h*.72;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();break;
  case'kors':c.fillRect(-h*.18,-h*.6,h*.36,h*1.2);c.fillRect(-h*.6,-h*.18,h*1.2,h*.36);break;
  case'mat':c.arc(0,h*.1,h*.5,Math.PI,0);c.lineTo(-h*.5,h*.1);c.fill();c.fillRect(-h*.6,h*.15,h*1.2,h*.15);break;
  case'drake':c.moveTo(-h*.6,h*.5);c.lineTo(-h*.2,-h*.5);c.lineTo(0,-h*.1);c.lineTo(h*.25,-h*.6);c.lineTo(h*.6,h*.5);c.lineTo(0,h*.2);c.closePath();c.fill();break;
  case'droppe':c.moveTo(0,-h*.7);c.quadraticCurveTo(h*.6,h*.05,h*.4,h*.35);c.arc(0,h*.25,h*.42,0,Math.PI);c.quadraticCurveTo(-h*.6,h*.05,0,-h*.7);c.fill();break;
  case'eld':c.moveTo(0,-h*.75);c.quadraticCurveTo(h*.7,0,h*.35,h*.6);c.quadraticCurveTo(0,h*.8,-h*.35,h*.6);c.quadraticCurveTo(-h*.7,0,0,-h*.75);c.fill();break;
  case'flinga':for(let i=0;i<3;i++){const a=i*Math.PI/3;c.moveTo(Math.cos(a)*h*.7,Math.sin(a)*h*.7);c.lineTo(-Math.cos(a)*h*.7,-Math.sin(a)*h*.7)}c.stroke();break;
  case'tyst':c.arc(0,0,h*.6,0,7);c.stroke();c.beginPath();c.moveTo(-h*.42,h*.42);c.lineTo(h*.42,-h*.42);c.stroke();break;
  case'stjarnor':for(const [x,y,r] of [[-h*.35,-h*.1,.3],[h*.3,-h*.3,.25],[h*.1,h*.35,.25]]){c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?h*r*.35:h*r;i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+rr,y)}c.closePath();c.fill()}break;
  case'skalle':c.arc(0,-h*.1,h*.5,0,7);c.fill();c.fillRect(-h*.3,h*.2,h*.6,h*.35);c.fillStyle='#000';c.beginPath();c.arc(-h*.2,-h*.1,h*.13,0,7);c.arc(h*.2,-h*.1,h*.13,0,7);c.fill();break;
  case'oga':c.ellipse(0,0,h*.7,h*.38,0,0,7);c.stroke();c.beginPath();c.arc(0,0,h*.2,0,7);c.fill();break}
 c.restore()}
function bfDraw(c,x,y,s,it){const d=BFI[it.k];if(!d)return;c.save();c.translate(x,y);c.fillStyle='rgba(10,6,6,.85)';c.beginPath();c.roundRect(-s/2,-s/2,s,s,s*.2);c.fill();c.lineWidth=1.4;c.strokeStyle=d[2]?'#4ad06a':'#e0303f';c.stroke();bfGlyph(c,d[0],s*.82,d[1]);
 if(it.t!=null&&it.t<1e5&&it.max){const f=Math.max(0,Math.min(1,it.t/it.max));c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.moveTo(0,0);c.arc(0,0,s*.75,-Math.PI/2,-Math.PI/2+(1-f)*6.283);c.closePath();c.save();c.beginPath();c.roundRect(-s/2,-s/2,s,s,s*.2);c.clip();c.beginPath();c.moveTo(0,0);c.arc(0,0,s*.75,-Math.PI/2,-Math.PI/2+(1-f)*6.283);c.closePath();c.fill();c.restore()}
 c.restore()}
// vad spelaren har på sig just nu
function bfMine(){const out=[],n=performance.now();for(const k in P.buffs){const b=P.buffs[k];if(!BFI[k]||!buffV(k))continue;const t=(b.until-n)/1000;if(!b._m||t>b._m)b._m=t;out.push({k,t,max:b._m})}
 if(P.hot)out.push({k:'hot',t:null});if(hero&&hero.food&&hero.food.until>Date.now())out.push({k:'mat',t:(hero.food.until-Date.now())/1000});if(hero&&hero.nidBuff>Date.now())out.push({k:'nid',t:(hero.nidBuff-Date.now())/1000,max:7200});
 if(typeof HK!=='undefined'){if(HK.pb>0)out.push({k:'gift',t:HK.pb,max:60});if(HK.cb>0)out.push({k:'smitta',t:HK.cb,max:20});if(HK.ins>0)out.push({k:'vansinne',t:HK.ins,max:10})}
 for(const k in P.db){if(!BFI[k])continue;const d=P.db[k];if(!d._m||d.t>d._m)d._m=d.t;out.push({k,t:d.t,max:d._m})}
 return out.sort((a,b)=>BFI[b.k][2]-BFI[a.k][2])}
// skickas till andra spelare
{const _lb=lkFull;lkFull=function(){const o=_lb.apply(this,arguments);try{const l=bfMine().slice(0,8).map(i=>i.k);if(l.length)o.bf=l}catch(e){}return o}}
{const _fb=fixLook;fixLook=function(l){const o=_fb(l);if(l&&Array.isArray(l.bf))o.bf=l.bf.filter(k=>BFI[k]).slice(0,8);return o}}
let bfT=0,bfKey='';
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!hero)return;bfT-=dt||0;if(bfT>0)return;bfT=.25;const l=bfMine(),k=l.map(i=>i.k).join(',');if(k!==bfKey){bfKey=k;LKF=lkFull()}bfHud(l)}catch(e){}}}
// HUD: ikonrad ovanför livmätaren
let bfRow=null;
function bfHud(l){if(!bfRow){bfRow=el('div',{id:'bfRow'});const hb=document.querySelector('#hud .bars .xp');if(!hb)return;hb.after(bfRow);const st=document.createElement('style');st.textContent='#bfRow{display:flex;gap:3px;height:22px;margin:4px 0 0;flex-wrap:nowrap;overflow:hidden}#bfRow .bi{position:relative;width:22px;height:22px}#bfRow canvas{width:22px;height:22px;display:block}#bfRow b{position:absolute;right:-2px;bottom:-3px;font:800 9px "Alegreya Sans",sans-serif;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000}#dbuf{display:none!important}';document.head.append(st)}
 const kids=[...bfRow.children];l=l.slice(0,10);while(kids.length>l.length)kids.pop().remove();
 l.forEach((it,i)=>{let d=bfRow.children[i];if(!d){d=el('div',{className:'bi'});const cv=el('canvas',{width:44,height:44});d.append(cv,el('b'));bfRow.append(d)}const cv=d.firstChild,c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,22,22);bfDraw(c,11,11,20,it);
  d.title=it.k==='absorb'?P.buffs.absorb?.name||BFI[it.k][3]:BFI[it.k][3];const tt=it.t==null?'':it.t>=3600?Math.floor(it.t/3600)+'h':it.t>=60?Math.floor(it.t/60)+'m':Math.ceil(it.t)+'';d.lastChild.textContent=tt})}
// över huvudet: ikoner ovanför livmätaren
{const _hb=hpBar;hpBar=function(x,y,f){_hb.apply(this,arguments);try{let l=null,gu=false;if(hero&&x===P.x){l=bfMine().map(i=>Object.assign({own:1},i));gu=!!hero.guild}else{for(const q of peers.values())if(q.x===x&&q.lk&&q.lk.bf){l=q.lk.bf.map(k=>({k}));gu=!!q.gn;break}}
  if(!l||!l.length)return;const row=(L,s,y0)=>{L=L.slice(0,6);const w=L.length*(s+2)-2;L.forEach((it,i)=>bfDraw(g,x-w/2+s/2+i*(s+2),y0,s,it))};const de=l.filter(i=>BFI[i.k]&&!BFI[i.k][2]),bu=l.filter(i=>BFI[i.k]&&BFI[i.k][2]);if(de.length)row(de,13,y-(gu?38:24));if(bu.length)row(bu,9,y+12)}catch(e){}}}

/* =================== tooltip för buffs och debuffs: hovra med musen eller tryck =================== */
const BFD={absorb:b=>b?'Kan ta upp '+Math.ceil(b.v)+' skada till.':'Tar upp skada tills skölden bryts.',dmg:b=>'+'+Math.round(((b&&b.v)||1.3)*100-100)+' % skada.',def:()=>'Mer försvar, du tar mindre skada av slag.',dr:b=>'Du tar '+Math.round(100-((b&&b.v)||.85)*100)+' % mindre skada.',pimm:()=>'Du kan inte få debuffs.',
 haste:b=>'+'+Math.round(((b&&b.v)||1.3)*100-100)+' % fart på attacker och förmågor.',dodge:()=>'Du undviker alla attacker.',immune:()=>'Du tar ingen skada och kan inte få debuffs.',crit:()=>'Alla dina träffar blir kritiska.',
 hot:()=>'Läker dig en bit varje sekund.',mat:()=>'Du har ätit och får bonus från maten.',nid:()=>'+5 % kritisk träff. Nidhöggs huvud hänger i Kronstad.',gift:()=>'Lite naturskada var 3:e sekund, men skyddar dig mot Själaslukarens Blodsugning.',
 poison:()=>'Tar giftskada varje sekund.',burn:()=>'Tar brandskada varje sekund.',slow:()=>'Rör dig långsammare.',freeze:()=>'Frusen: kan inte röra dig.',silence:()=>'Kan inte använda förmågor.',stun:()=>'Kan inte röra sig, slå eller använda förmågor.',fear:()=>'Springer iväg i panik.',
 smitta:()=>'Skada varje sekund. Smittan hoppar till andra i närheten, håll avstånd.',vansinne:()=>'Själaslukaren styr dig och du slår dina vänner.'};
let bfTip=null,bfTipT=0;const BFHIT=[];
function bfTipShow(it,x,y){if(!bfTip){bfTip=el('div',{id:'bfTip'});document.body.append(bfTip);const st=document.createElement('style');st.textContent='#bfTip{position:fixed;z-index:60;pointer-events:none;max-width:220px;background:rgba(16,10,8,.95);border:1px solid #8a6a3a;border-radius:8px;padding:6px 8px;font:600 12px "Alegreya Sans",sans-serif;color:#f1e6cf;box-shadow:0 6px 18px #000a}#bfTip b{display:block;font:800 13px Cinzel,serif;margin-bottom:2px}#bfTip i{display:block;font-style:normal;color:#bfae90;margin-top:3px;font-size:11px}';document.head.append(st)}
 const d=BFI[it.k];if(!d)return;let b=null;try{b=P.buffs[it.k]}catch(e){}const tl=it.t==null?'':it.t>=3600?Math.floor(it.t/3600)+' h '+Math.floor(it.t%3600/60)+' min kvar':it.t>=60?Math.floor(it.t/60)+' min '+Math.floor(it.t%60)+' s kvar':Math.ceil(it.t)+' s kvar';
 bfTip.replaceChildren(el('b',{textContent:it.own&&it.k==='absorb'?b?.name||d[3]:d[3]}),document.createTextNode((BFD[it.k]?BFD[it.k](it.own?b:null):'')),...(tl?[el('i',{textContent:(d[2]?'Buff · ':'Debuff · ')+tl})]:[el('i',{textContent:d[2]?'Buff':'Debuff'})]));
 bfTip.querySelector('b').style.color=d[2]?'#9fe39a':'#ff8a8a';bfTip.hidden=false;const w=bfTip.offsetWidth,h=bfTip.offsetHeight;bfTip.style.left=Math.max(4,Math.min(innerWidth-w-4,x-w/2))+'px';bfTip.style.top=Math.max(4,y-h-12<4?y+18:y-h-12)+'px';bfTipT=performance.now()}
function bfTipHide(){if(bfTip)bfTip.hidden=true}
// ikonerna i HUD
function bfHudTip(){if(!bfRow||bfRow._tip)return;bfRow._tip=1;bfRow.style.pointerEvents='auto';
 const at=e=>{const d=e.target.closest('.bi');if(!d)return null;const i=[...bfRow.children].indexOf(d);const l=bfMine().slice(0,10);return l[i]?[Object.assign({own:1},l[i]),d.getBoundingClientRect()]:null};
 bfRow.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const a=at(e);if(a)bfTipShow(a[0],a[1].left+a[1].width/2,a[1].top);else bfTipHide()});
 bfRow.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')bfTipHide()});
 bfRow.addEventListener('pointerdown',e=>{e.stopPropagation();const a=at(e);if(a)bfTipShow(a[0],a[1].left+a[1].width/2,a[1].top)})}
{const _bh=bfHud;bfHud=function(){const r=_bh.apply(this,arguments);try{bfHudTip()}catch(e){}return r}}
// ikonerna i världen: kom ihåg var de ritades
{const _bd=bfDraw;bfDraw=function(c,x,y,s,it){_bd.apply(this,arguments);try{if(c===g){const m=g.getTransform(),dpr=cv.width/cv.clientWidth||1,px=(m.a*x+m.c*y+m.e)/dpr,py=(m.b*x+m.d*y+m.f)/dpr,ps=s*m.a/dpr;BFHIT.push({x:px,y:py,s:Math.max(ps,16),it:Object.assign({},it),f:performance.now()})}}catch(e){}}}
function bfHitAt(x,y){const n=performance.now();for(let i=BFHIT.length-1;i>=0;i--){const h=BFHIT[i];if(n-h.f>120)continue;if(Math.abs(x-h.x)<=h.s/2+2&&Math.abs(y-h.y)<=h.s/2+2)return h}return null}
{const _u=update;update=function(){_u.apply(this,arguments);try{const n=performance.now();while(BFHIT.length&&n-BFHIT[0].f>150)BFHIT.shift();if(BFHIT.length>400)BFHIT.splice(0,BFHIT.length-400);if(bfTip&&!bfTip.hidden&&bfTipT&&n-bfTipT>3500&&!bfTip._m)bfTipHide()}catch(e){}}}
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!hero)return;const h=bfHitAt(e.clientX,e.clientY);if(h){bfTipShow(Object.assign({own:h.it.own},h.it),h.x,h.y-h.s/2);bfTip._m=1}else if(bfTip&&bfTip._m){bfTip._m=0;bfTipHide()}});
// tryck på en ikon i världen: visa tooltip i stället för att gå eller slå
addEventListener('pointerdown',e=>{if(!hero||e.target!==cv)return;const h=bfHitAt(e.clientX,e.clientY);if(h){e.stopImmediatePropagation();e.preventDefault();if(bfTip)bfTip._m=0;bfTipShow(h.it,h.x,h.y-h.s/2)}else if(bfTip&&!bfTip.hidden&&e.pointerType!=='mouse')bfTipHide()},true);

/* =================== rulla och slå: nästa vanliga attack efter en rullning blir alltid kritisk =================== */
BFI.rkrit=['stjarna','#ffb84a',1,'Rullattack'];BFD.rkrit=()=>'Nästa vanliga attack blir en kritisk träff (100 % chans).';
{const _r=roll;roll=function(){const was=P.roll;const r=_r.apply(this,arguments);try{if(!was&&P.roll)setBuff('rkrit',1,2.5)}catch(e){}return r}}
{const _a=attack;attack=function(){const ok=buffV('rkrit')&&(P.cd||0)<=0&&P.dead<=0&&!P.db.freeze&&!P.db.stun;if(!ok)return _a.apply(this,arguments);
 const n0=shots.length,had=P.buffs.crit;P.buffs.crit={v:1,until:performance.now()+30};let r;try{r=_a.apply(this,arguments)}finally{if(had)P.buffs.crit=had;else delete P.buffs.crit}
 // pilar och skott från just den här attacken bär med sig den kritiska träffen
 for(let k=n0;k<shots.length;k++){const sh=shots[k];if(sh&&typeof sh.d==='number'){const d=new Number(sh.d);d.rk=1;sh.d=d}}
 if(P.cd>0){delete P.buffs.rkrit;pop(P.x,P.y-86,'Rullattack!','#ffb84a')}return r}}
{const _hm=hitMob;hitMob=function(m,d,o){if(d instanceof Number&&d.rk&&!(o&&o.dot)){const had=P.buffs.crit;P.buffs.crit={v:1,until:performance.now()+30};try{return _hm.call(this,m,+d,o)}finally{if(had)P.buffs.crit=had;else delete P.buffs.crit}}return _hm.apply(this,arguments)}}


// Block följer stridens tidsfönster och upphör direkt vid perfekt parering.
function guardActive(){return P.dead<=0&&P.par&&performance.now()<=P.par.until}
{const previous=parry;parry=function(){
 const before=P.par,sw=P.swing,swc=P.swc,result=previous.apply(this,arguments);
 if(P.par&&P.par!==before){
  P.swing=sw;P.swc=swc;LKF=lkFull();
  const actor=P,guard=P.par;
  setTimeout(()=>{if(hero&&actor===P&&(!P.par||P.par===guard))LKF=lkFull()},Math.max(0,guard.until-performance.now())+5);
 }
 return result;
}}
{const previous=lkFull;lkFull=function(){
 const look=previous.apply(this,arguments);
 if(guardActive())look.pb=1;else delete look.pb;
 return look;
}}
function drawGuard(x,y,face,age){
 const open=1-Math.pow(1-Math.min(1,age/.09),3);
 g.save();g.translate(x+Math.cos(face)*19,y-31+Math.sin(face)*9);
 g.scale((.78+.22*open)*(1-.28*Math.abs(Math.cos(face))),.92+.08*open);
 g.rotate(-Math.cos(face)*.13);
 const glass=g.createLinearGradient(-42,-30,42,30);
 glass.addColorStop(0,'#ffffff8a');glass.addColorStop(.31,'#defaff42');
 glass.addColorStop(.55,'#c7f1ff18');glass.addColorStop(1,'#d9faff73');
 const outline=new Path2D();
 outline.moveTo(0,-36);outline.quadraticCurveTo(21,-26,43,-26);
 outline.bezierCurveTo(43,7,32,23,0,36);outline.bezierCurveTo(-32,23,-43,7,-43,-26);
 outline.quadraticCurveTo(-21,-26,0,-36);outline.closePath();
 g.fillStyle=glass;g.fill(outline);g.strokeStyle=age<.3?'#ffffffed':'#d6f5ffbb';g.lineWidth=2;g.stroke(outline);
 g.save();g.clip(outline);g.strokeStyle='#ffffff45';g.lineWidth=6;
 const sweep=-65+Math.min(1,age/.35)*130;
 g.beginPath();g.moveTo(sweep+16,-36);g.lineTo(sweep-16,36);g.stroke();g.restore();
 g.scale(.89,.88);g.strokeStyle='#ffffff88';g.lineWidth=1;g.stroke(outline);
 g.restore();
}
{const _fx=fixLook;fixLook=function(l){const o=_fx(l);if(l&&l.pb)o.pb=1;return o}}
{const _dhb=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const r=_dhb.apply(this,arguments);try{if(!lk||!lk.pb||dead){if(ref)ref._pbS=null;return r}if(ref&&(ref._pbS==null||tm<ref._pbS))ref._pbS=tm;const k=ref?Math.min(1,(tm-ref._pbS)/1):.5;
  const ok=ref===P&&P.parOk&&performance.now()-P.parOk<400,a=(k<.12?k/.12:1)*(k>.75?(1-k)/.25:1),R=32+(k<.12?(1-k/.12)*8:0);g.save();g.translate(x,y-28);g.scale(1,1.2);g.globalCompositeOperation='lighter';
  const bg=g.createRadialGradient(-6,-8,R*.15,0,0,R);bg.addColorStop(0,'rgba(200,235,255,.05)');bg.addColorStop(.72,'rgba(90,170,255,'+.22*a+')');bg.addColorStop(.95,'rgba(140,210,255,'+(ok?.9:.6)*a+')');bg.addColorStop(1,'rgba(140,210,255,0)');g.fillStyle=bg;g.beginPath();g.arc(0,0,R,0,7);g.fill();
  g.strokeStyle='rgba(170,225,255,'+.75*a+')';g.lineWidth=1.6;g.beginPath();g.arc(0,0,R*.96,0,7);g.stroke();
  g.strokeStyle='rgba(190,235,255,'+.3*a+')';g.lineWidth=1;for(let i=0;i<6;i++){const an=i*1.047+tm*.8;g.beginPath();g.moveTo(Math.cos(an)*R*.96,Math.sin(an)*R*.96);g.lineTo(Math.cos(an+.52)*R*.96,Math.sin(an+.52)*R*.96);g.lineTo(Math.cos(an+.26)*R*.55,Math.sin(an+.26)*R*.55);g.closePath();g.stroke()}
  g.fillStyle='rgba(235,248,255,'+.5*a+')';g.beginPath();g.ellipse(-R*.36,-R*.44,R*.2,R*.09,-.6,0,7);g.fill();
  if(ok){g.strokeStyle='rgba(220,245,255,'+a+')';g.lineWidth=3;g.beginPath();g.arc(0,0,R+6*(1-k),0,7);g.stroke()}
  g.restore()}catch(e){}return r}}
// lyckad parering syns som en ljusare blixt i bubblan
{const _pm=parryMul;parryMul=function(){const r=_pm.apply(this,arguments);try{if(r===0){P.parOk=performance.now();LKF=lkFull()}}catch(e){}return r}}


/* =================== del 5 · paladin: bestående effekter på hjälten ===================
   Välsignelse (Föryngring): mjukt gröngyllene sken vid fötterna så länge HoT:en tickar (P.hot).
   Ljusflöde (helarspecens 4:e talang, talR(3)): svag gyllene aura runt hjälten.
   Hämnande vrede: gyllene gloria så länge vingarna är uppe (buffV('wings')).
   Bara för den egna hjälten (ref===P) — kamraternas klienter ritar sina egna.
   Billigt: inga nya objekt per bildruta, bara några ellipser/bågar med pulserande alfa
   (HoT-partikeln är en gP med 12 % sannolikhet per bildruta, samma mönster som gear glow). */
{const _dh5=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const r=_dh5.apply(this,arguments);
 try{if(!lk||dead||ref!==P||!hero||hero.cls!=='paladin')return r;
  const now=performance.now();
  g.save();g.translate(x,y);g.globalCompositeOperation='lighter';
  // Välsignelse: sken vid fötterna + stigande plustecken så länge HoT:en tickar
  if(P.hot&&P.hot.t>0){const a=.35+.15*Math.sin(tm*3);g.save();g.scale(1,.5);
   g.strokeStyle='rgba(125,255,154,'+a+')';g.lineWidth=2;g.beginPath();g.arc(0,0,26,0,7);g.stroke();
   g.strokeStyle='rgba(255,233,160,'+(a*.7)+')';g.lineWidth=1.2;g.beginPath();g.arc(0,0,20,0,7);g.stroke();g.restore();
   if(Math.random()<.12)gP({x:x+(Math.random()-.5)*24,y:y-8-Math.random()*30,vy:-40,t:.8,c:Math.random()<.5?'#7dff9a':'#fff3b0',k:'plus',s:2,glow:1})}
  // Ljusflöde: svag gyllene aura (bara paladin + healspec + minst 1 rank)
  try{const sp=specOf();if(sp&&sp.r==='heal'&&talR(3)>0){const a=.12+.06*Math.sin(tm*2);g.save();g.scale(1,.5);
   g.strokeStyle='rgba(255,220,120,'+a+')';g.lineWidth=2;g.beginPath();g.arc(0,0,34,0,7);g.stroke();g.restore()}}catch(e){}
  // Hämnande vrede: gyllene gloria runt hjälten så länge vingarna är uppe
  if(buffV('wings')){const a=.5+.2*Math.sin(tm*6);g.save();g.translate(0,-30);
   g.strokeStyle='rgba(255,216,74,'+a+')';g.lineWidth=2;g.beginPath();g.arc(0,0,30,0,7);g.stroke();
   g.fillStyle='rgba(255,240,180,'+(a*.5)+')';g.beginPath();g.arc(0,0,30,0,7);g.fill();g.restore()}
  g.restore()}catch(e){try{g.restore()}catch(e2){}}
 return r}}

/* förmågeträdet: grundnoder för förmågor som saknar egna */
{const _skn=skNodes;skNodes=function(ab,i){const N=_skn.apply(this,arguments);if(N.length||!ab||ab.t==='nospec'||ab.t==='basic'&&i!==0)return N;const e=(ICON[ab.n]||['phys'])[0],K=(typeof ELN!=='undefined'&&ELN[e])||'Brutal';const add=(id,n,d,max,ap)=>N.push({id:ab.n+'|'+id,n,d,max,ap});
 if(ab.m!=null)add('dmg',K+' kraft','+20 % skada per poäng',3,(a,r)=>{a.m=+(a.m*(1+.2*r)).toFixed(3)});
 if(ab.f!=null)add('heal','Starkare läkning','+15 % läkning per poäng',3,(a,r)=>{a.f=+(a.f*(1+.15*r)).toFixed(3)});
 if(ab.dur)add('dur','Varaktig','+1 s varaktighet per poäng',3,(a,r)=>{a.dur=a.dur+r});
 if(ab.r)add('r','Vidare','+12 % radie per poäng',3,(a,r)=>{a.r=Math.round(a.r*(1+.12*r))});
 if(ab.mp)add('mp','Effektiv','−10 % manakostnad per poäng',3,(a,r)=>{a.mp=Math.round(a.mp*(1-.1*r))});
 if(ab.cd&&ab.n!=='Helig sköld')add('cd','Snabbhet','−8 % nedkylning per poäng',3,(a,r)=>{a.cd=+(a.cd*(1-.08*r)).toFixed(2)});
 return N}}

/* =================== rullattack-dödande: fart och rullning utan nedkylning =================== */
BFI.rkspd=['pil','#ffb84a',1,'Jägarens fart'];BFD.rkspd=()=>'+10 % rörelsefart och ingen nedkylning på rullningen.';
let RKON=0;
{const _st=st;st=function(){const o=_st.apply(this,arguments);try{if(buffV('rkspd'))o.spd=(o.spd||1)*1.1}catch(e){}return o}}
function rkGrant(){setBuff('rkspd',1,2);recalc();P.rollCd=0;pop(P.x,P.y-100,'Jägarens fart!','#ffb84a');setTimeout(()=>{try{recalc()}catch(e){}},2050)}
{const _hk=hitMob;hitMob=function(m,d,o){const alive=m&&!m.dead,rk=RKON||(d instanceof Number&&d.rk);const r=_hk.apply(this,arguments);try{if(rk&&alive&&m.dead)rkGrant()}catch(e){}return r}}
{const _a2=attack;attack=function(){const on=buffV('rkrit');RKON=on?1:0;try{return _a2.apply(this,arguments)}finally{RKON=0}}}
{const _u=update;update=function(){_u.apply(this,arguments);try{if(buffV('rkspd'))P.rollCd=Math.min(P.rollCd||0,0)}catch(e){}}}

// Arena-spawn: namngivna konstanter så kartdefinition, matchstart och botspawn inte kan glida isär.
// Västra lilla rummet, ruta (2,15) — innanför grind x=4. Östra lilla rummet, ruta (27,15) — innanför grind x=25.
const AR_SPAWN_W={x:2.5*T,y:15.5*T};
const AR_SPAWN_E={x:27.5*T,y:15.5*T};
// Rum: varsitt rum (väst/öst) där man står under nedräkningen — stenväggar och stengolv,
// så det syns att man väntar och inte försöker gå iväg. Kanter i rutor, samma som GEN11.ar1 ritar ut.
const AR_ROOM={W:{x0:1,y0:13,x1:4,y1:18},E:{x0:26,y0:13,x1:29,y1:18}};
const arRoom=()=>AR.m&&AR.m.side?AR_ROOM.E:AR_ROOM.W;
// håll spelaren i rummet under nedräkningen — även med flygande fäste (move() hoppar över
// kollision då, så murarna räcker inte ensamma)
function arWaitClamp(){const m=AR.m;if(!m||m.state!=='wait'||!arIn())return;const R=arRoom(),r=P.r||14;P.x=Math.max(R.x0*T+r,Math.min(R.x1*T-r,P.x));P.y=Math.max(R.y0*T+r,Math.min(R.y1*T-r,P.y))}
// rita rummen: stengolv och murar (öppning vid grinden) — golvet ritas i v5Floor-fasen (UNDER
// hjälten), annars målar det opaka golvet över hjälten som står i rummet
function arDrawRooms(){if(!arIn())return;for(const s of [0,1]){const R=s?AR_ROOM.E:AR_ROOM.W,x0=R.x0*T,y0=R.y0*T,x1=R.x1*T,y1=R.y1*T,gy0=14*T,gy1=17*T,ix=s?x0:x1;g.save();
 g.fillStyle='#6a563e';g.fillRect(x0,y0,x1-x0,y1-y0);
 g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2;for(let x=x0+T;x<x1;x+=T){g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke()}for(let y=y0+T;y<y1;y+=T){g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()}
 g.strokeStyle='#4a3a2c';g.lineWidth=10;
 g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y0);g.moveTo(x0,y1);g.lineTo(x1,y1);g.stroke();
 g.beginPath();if(s){g.moveTo(x1,y0);g.lineTo(x1,y1)}else{g.moveTo(x0,y0);g.lineTo(x0,y1)}g.stroke();
 g.beginPath();g.moveTo(ix,y0);g.lineTo(ix,gy0);g.moveTo(ix,gy1);g.lineTo(ix,y1);g.stroke();
 g.strokeStyle='#c9a26a';g.lineWidth=2;g.strokeRect(x0+7,y0+7,x1-x0-14,y1-y0-14);
 g.restore()}}
/* =================== Arena 1 mot 1: kö, matchning, kolosseum med grindar och strid till döden =================== */
Object.assign(ZN,{ar1:'Kolosseum'});ZLV.ar1=[1,60];PCOL.ar1='#ffb84a';PAL.ar1=Object.assign({},PAL.oken||PAL.stad,{fog:.15});
GEN11.ar1=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,n=30;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x+.5-15,y+.5-15)<=10.2)set(x,y);
 for(let y=13;y<=17;y++)for(let x=1;x<=3;x++){set(x,y);set(n-1-x,y)}for(let y=14;y<=16;y++){set(4,y);set(n-5,y)}
 Z.portals=[];Z.sx=AR_SPAWN_W.x;Z.sy=AR_SPAWN_W.y;for(let k=0;k<16;k++){const a=k/16*6.28;Z.torches.push({x:(15+Math.cos(a)*10.6)*T,y:(15+Math.sin(a)*10.6)*T,post:1})}
 Z.gates=[{x:4,y0:14,y1:16},{x:n-5,y0:14,y1:16}];Z.fb=new Set();for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x+.5-15,y+.5-15);if(d>10.2&&d<=14.9&&M[y*N+x]===1){M[y*N+x]=0;Z.fb.add(y*N+x)}}for(const gt of Z.gates)for(let y=gt.y0;y<=gt.y1;y++)Z.fb.add(y*N+gt.x)};
const arE=(k,o)=>{try{if(room&&room.emit)room.emit(k,o).catch(()=>{})}catch(e){}};
const AR={q:0,qT:0,QL:new Map(),pend:null,m:null,on:0,bot:null};
function arRec(){hero.ar1=hero.ar1||{w:0,l:0,r:1000};return hero.ar1}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&h.ar1&&typeof h.ar1==='object')n.ar1={w:Math.max(0,num(h.ar1.w)|0),l:Math.max(0,num(h.ar1.l)|0),r:Math.max(0,Math.min(5000,num(h.ar1.r)|0))||1000};return n}}
// eget kolosseum för varje match
function arZone(key){if(ZONES[key])return ZONES[key];for(const k in ZONES)if(k.startsWith('ar1:')&&(!Z||Z.z!==k))delete ZONES[k];const base=genZone('ar1');try{postGen(base)}catch(e){}base.z=key;ZN[key]='Kolosseum';ZLV[key]=[1,60];PCOL[key]=PCOL.ar1;PAL[key]=PAL.ar1;ZONES[key]=base;return base}
const arIn=()=>!!(Z&&String(Z.z).startsWith('ar1:'));
// nätverk
let arNetOn=0;
function arNet(){if(arNetOn||!room||!room.on)return;arNetOn=1;try{
 room.on('arq',m=>{if(m.sameTab)return;const d=m.data||{};if(d.q)AR.QL.set(m.peer,{t:num(d.t),n:clean(d.n||'').slice(0,16),l:num(d.l)|0,seen:performance.now()});else AR.QL.delete(m.peer)},()=>{});
 room.on('arm',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!hero)return;if(!AR.q||AR.pend||AR.m){arE('ara',{to:m.peer,mid:d.mid,ok:0});return}const q=AR.QL.get(m.peer)||{};AR.pend={mid:String(d.mid).slice(0,24),w:m.peer,n:clean(d.n||q.n||'Någon').slice(0,16),l:num(d.l)|0,side:1,exp:performance.now()+10000,me:0,them:0};arPop()},()=>{});
 room.on('ara',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!AR.pend||AR.pend.mid!==d.mid)return;if(!d.ok){arCancel('Matchningen avbröts · du står kvar i kön',true);return}AR.pend.them=1;arTry()},()=>{});
 room.on('arw',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!AR.m||AR.m.mid!==d.mid)return;arEnd(true)},()=>{})}catch(e){}}
function arJoin(){if(AR.q)return;if(P.party&&P.party.mem.length>1){}AR.q=1;AR.qT=Date.now();AR.qS=0;arNet();msg('Du står i kön till Arena 1 mot 1');arBeat()}
function arLeave(silent){if(!AR.q)return;AR.q=0;arE('arq',{q:0});if(!silent)msg('Du lämnade arenakön')}
function arBeat(){if(!AR.q||!room)return;arE('arq',{q:1,t:AR.qT,n:hero.name,l:hero.lvl})}
// matchning: den med lägst id föreslår matchen
function arMatchTick(){const n=performance.now();for(const [id,v] of AR.QL)if(n-v.seen>7000||!peers.has(id))AR.QL.delete(id);
 if(!AR.q||AR.pend||AR.m)return;const c=[...AR.QL.entries()].sort((a,b)=>a[1].t-b[1].t)[0];if(!c)return;const [id,v]=c;if(String(myLab)<String(id)){const mid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);AR.pend={mid,w:id,n:v.n||'Någon',l:v.l,side:0,exp:n+10000,me:0,them:0};arE('arm',{to:id,mid,n:hero.name,l:hero.lvl});arPop()}}
// rutan: vill du slåss?
let arBox=null;
function arPop(){arClose();const p=AR.pend;if(!p)return;arBox=el('div',{id:'arBox'});const st=document.getElementById('arCss')||(()=>{const s2=document.createElement('style');s2.id='arCss';s2.textContent='#arBox{position:fixed;z-index:70;left:50%;top:22%;transform:translateX(-50%);width:min(320px,86vw);background:rgba(20,12,10,.96);border:2px solid #c9a26a;border-radius:14px;padding:14px;text-align:center;box-shadow:0 12px 40px #000;font:600 14px "Alegreya Sans",sans-serif;color:#f1e6cf}#arBox h3{margin:0 0 6px;font:800 17px Cinzel,serif;color:#ffcf6a}#arBox .bar{height:6px;background:#000a;border-radius:3px;overflow:hidden;margin:10px 0}#arBox .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff6a3a,#ffcf6a)}#arBox .row{display:flex;gap:8px;justify-content:center}#arBox .btn{min-width:110px}';document.head.append(s2);return s2})();
 const bar=el('i');arBox.append(el('h3',{textContent:'Arena 1 mot 1'}),el('div',{textContent:'Vill du slåss mot '+p.n+' (nivå '+p.l+')?'}),el('div',{className:'bar'},bar),el('div',{className:'row'},Bt('Ja, slåss!',()=>{if(!AR.pend)return;AR.pend.me=1;arE('ara',{to:AR.pend.w,mid:AR.pend.mid,ok:1});arBox.querySelector('.row').replaceChildren(el('div',{textContent:'Väntar på '+AR.pend.n+' …'}));arTry()},'gold'),Bt('Nej',()=>{if(!AR.pend)return;arE('ara',{to:AR.pend.w,mid:AR.pend.mid,ok:0});AR.pend=null;arClose();arLeave()})));
 document.body.append(arBox);arBox._bar=bar;try{snd('warn')}catch(e){}}
function arClose(){if(arBox){arBox.remove();arBox=null}}
function arCancel(t,keep){if(AR.pend&&!AR.pend.me&&!keep)arLeave(true);AR.pend=null;arClose();if(t)msg(t)}
function arTry(){const p=AR.pend;if(!p||!p.me||!p.them)return;AR.pend=null;arClose();AR.q=0;arE('arq',{q:0});arStart({mid:p.mid,opp:p.w,n:p.n,side:p.side})}
// matchen börjar
function arStart(o){const key='ar1:'+o.mid;const Zn=arZone(key);const back={z:Z.z,x:P.x,y:P.y};AR.m={mid:o.mid,opp:o.opp,n:o.n,side:o.side,open:performance.now()+30000,state:'wait',back,bot:o.bot||null,gone:0};
 const _sp=o.side?AR_SPAWN_E:AR_SPAWN_W,sx=_sp.x,sy=_sp.y;travel(key,{x:sx,y:sy});if(typeof blocked==='function'&&blocked(P.x,P.y,P.r)){P.x=_sp.x;P.y=_sp.y;}P.hp=S.mhp;P.mp=S.mmp;P.db={};P.stealth=false;P.vanishUntil=0;P.stCdUntil=0;P.cmbUntil=0;P._inCombat=false;P.acd=[0,0,0,0,0];P.scd=0;P.face=o.side?Math.PI:0;for(const gt of Zn.gates)for(let y=gt.y0;y<=gt.y1;y++)Zn.fb.add(y*Zn.N+gt.x);
 msg('Arena 1 mot 1 mot '+o.n);if(o.bot)arSpawnBot(Zn,o.bot)}
function arOpen(){const m=AR.m;if(!m||m.state!=='wait')return;m.state='fight';Z.fb&&Z.gates&&Z.gates.forEach(gt=>{for(let y=gt.y0;y<=gt.y1;y++)Z.fb.delete(y*Z.N+gt.x)});if(!m.bot)P.duel={with:m.opp,n:m.n,ar:1};else for(const b of mobs)if(b.arb){b.aggro=1;b.hx=15*T;b.hy=15*T;b.hold=0}try{snd('boss')}catch(e){}addShake(6)}
function arEnd(win){const m=AR.m;if(!m||m.state==='done')return;m.state='done';P.duel=null;const r=arRec();if(!m.bot){if(win){r.w++;r.r+=15}else{r.l++;r.r=Math.max(0,r.r-10)}}dirty=1;
 m.res=win;m.endT=performance.now();msg(win?'Seger! Du besegrade '+m.n+(m.bot?'':' · rating '+r.r):'Du föll mot '+m.n+(m.bot?'':' · rating '+r.r));try{snd(win?'lvl':'die')}catch(e){}
 setTimeout(()=>{const b=m.back;AR.m=null;mobs=mobs.filter(x=>!x.arb);if(arIn()){travel(b&&okZ(b.z)?b.z:'stad',b&&okZ(b.z)?{x:b.x,y:b.y}:{});P.hp=S.mhp;P.mp=S.mmp}if(P.dead>0){P.dead=0;P.hp=S.mhp}},5000)}
// förlust: du dog i arenan
{const _dl=duelLost;duelLost=function(){const ar=P.duel&&P.duel.ar;if(!ar)return _dl.apply(this,arguments);const m=AR.m;P.duel=null;if(m&&room)arE('arw',{to:m.opp,mid:m.mid});P.hp=0;P.dead=6;P.db={};arEnd(false)}}
{const _di=die;die=function(pvp){if(arIn()&&AR.m){if(AR.m.state==='done')return;P.hp=0;P.dead=6;P.db={};if(!AR.m.bot&&room)arE('arw',{to:AR.m.opp,mid:AR.m.mid});arEnd(false);return}return _di.apply(this,arguments)}}
// varje bildruta
function arTick(dt){if(!hero)return;arNet();const n=performance.now();AR.bt=(AR.bt||0)-dt;if(AR.bt<=0){AR.bt=2.5;arBeat()}arMatchTick();
 if(AR.pend){const left=(AR.pend.exp-n)/1000;if(arBox&&arBox._bar)arBox._bar.style.width=Math.max(0,left/10*100)+'%';if(left<=0)arCancel(AR.pend.me?'Motståndaren svarade inte':'Tiden gick ut')}
 const m=AR.m;if(!m)return;if(!arIn()){if(m.state!=='done'){AR.m=null;P.duel=null}return}
 if(m.state==='wait'&&n>=m.open)arOpen();
 if(m.state==='wait')arWaitClamp();
 if(!m.bot&&m.state!=='done'){const q=peers.get(m.opp);if(!q||q.z!==Z.z){m.gone+=dt;if(m.gone>8){msg(m.n+' lämnade arenan');arEnd(true)}}else m.gone=0}
 mobs=mobs.filter(x=>x.arb);if(m.bot&&m.bref&&!m.bref.dead&&m.bref.hp>0&&!mobs.includes(m.bref))mobs.push(m.bref);if(m.bot){const b=m.bref;if(b&&(b.dead||b.hp<=0)&&m.state!=='done')arEnd(true)}
}
{const _u2=update;update=function(dt){try{_u2.apply(this,arguments)}finally{try{arTick(dt||0)}catch(e){}}}}
// motståndaren blir fiende när grindarna öppnats (skadan går via duellsystemet)
// HUD: nedräkning och status
{const _dw=drawWeather;drawWeather=function(){_dw.apply(this,arguments);try{const t=[];const n=performance.now();
 if(AR.q&&!AR.m){const s=Math.floor((Date.now()-AR.qT)/1000);t.push(['I kön · Arena 1 mot 1 · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),'#ffcf6a',13])}
 const m=AR.m;if(m&&arIn()){if(m.state==='wait'){const s=Math.ceil((m.open-n)/1000);t.push(['Grindarna öppnas om '+s,'#ffcf6a',s<=5?30:20])}else if(m.state==='fight'&&n-m.open<1500)t.push(['STRID!','#ff5a3a',40]);else if(m.state==='done')t.push([m.res?'SEGER':'FÖRLUST',m.res?'#9fe39a':'#ff5a5a',40])}
 g.save();g.textAlign='center';let y=Math.max(150,H*.36);for(const [s,c,fs] of t){g.font='800 '+fs+'px Cinzel,serif';g.lineWidth=Math.max(4,fs/5);g.strokeStyle='#000';g.strokeText(s,W/2,y);g.fillStyle=c;g.fillText(s,W/2,y);y+=fs+8}g.restore()}catch(e){}}}
// kolosseumets utseende: sandmönster, läktare och fällgaller
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);if(!arIn())return;try{arStands(tm);const cx=15*T,cy=15*T;g.save();g.strokeStyle='rgba(120,80,40,.35)';g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,3*T,3*T,0,0,7);g.stroke();g.beginPath();g.ellipse(cx,cy,7*T,7*T,0,0,7);g.stroke();
  g.strokeStyle='rgba(120,30,20,.35)';g.lineWidth=6;for(const a of [.8,-.8]){g.beginPath();g.moveTo(cx-Math.cos(a)*1.8*T,cy-Math.sin(a)*1.8*T);g.lineTo(cx+Math.cos(a)*1.8*T,cy+Math.sin(a)*1.8*T);g.stroke()}
  g.fillStyle='rgba(90,20,15,.25)';g.beginPath();g.arc(cx,cy,.9*T,0,7);g.fill();g.restore()}catch(e){}}}
function arStands(tm){const cx=15*T,cy=15*T,R0=10.35*T,R1=14.5*T;g.save();
 // läktare i ringar
 for(let k=0;k<5;k++){const r=R0+k*(R1-R0)/5;g.strokeStyle=k%2?'#7a6450':'#8a7258';g.lineWidth=(R1-R0)/5;g.beginPath();g.arc(cx,cy,r+(R1-R0)/10,0,7);g.stroke()}
 g.strokeStyle='#4a3a2c';g.lineWidth=4;g.beginPath();g.arc(cx,cy,R0,0,7);g.stroke();
 // yttermur: heldragen stenkant runt hela arenan (samma radier som 3D-muren: 15,0–16,2 rutor)
 g.strokeStyle='#6a5a48';g.lineWidth=1.2*T;g.beginPath();g.arc(cx,cy,15.6*T,0,7);g.stroke();
 g.strokeStyle='#3a2e24';g.lineWidth=3;g.beginPath();g.arc(cx,cy,16.2*T,0,7);g.stroke();
 // publik
 for(let k=0;k<4;k++){const r=R0+(k+.5)*(R1-R0)/5,n=Math.round(r/18);for(let i=0;i<n;i++){const a=i/n*6.283+k*.3;if(Math.abs(Math.cos(a))>.93&&Math.abs(Math.sin(a))<.25)continue;const h=(i*7+k*13)%5,bob=Math.sin(tm*(3+h)+i)*1.6*(AR.m&&AR.m.state==='fight'?1.8:.6),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
  g.fillStyle=['#8a3a2a','#3a5a8a','#6a6a3a','#5a3a6a','#8a6a3a'][h];g.beginPath();g.ellipse(x,y+2+bob*.3,5,6,0,0,7);g.fill();g.fillStyle='#d8b088';g.beginPath();g.arc(x,y-5+bob,3.6,0,7);g.fill()}}
 // valv och pelare i yttermuren
 for(let i=0;i<24;i++){const a=i/24*6.283,x=cx+Math.cos(a)*(R1+.5*T),y=cy+Math.sin(a)*(R1+.5*T);g.fillStyle='#6a5442';g.fillRect(x-8,y-22,16,30);g.fillStyle='#2a1e16';g.beginPath();g.moveTo(x-5,y+8);g.lineTo(x-5,y-10);g.arc(x,y-10,5,Math.PI,0);g.lineTo(x+5,y+8);g.fill()}
 // baner över grindarna
 for(const s of [-1,1]){const x=cx+s*(R0+4),y=cy-T*1.6;g.fillStyle=s<0?'#8a1a22':'#1a3a7a';g.fillRect(x-7,y,14,26);g.beginPath();g.moveTo(x-7,y+26);g.lineTo(x,y+33);g.lineTo(x+7,y+26);g.fill();g.fillStyle='#d9a441';g.beginPath();g.arc(x,y+11,3.5,0,7);g.fill()}
 g.restore()}
// Grinden: ett delat fallgaller som glider isär — övre halvan upp i väggen, nedre ner i
// väggen — i stället för att hela gallret lyfts rakt upp i luften (där blev en bit av det
// kvar svävande ovanför öppningen under hela matchen). Vid k=0 är gallret helt och ser ut
// som förut (delningen syns inte: stängerna möts mitt i, ingen tvärslå ligger på delningen);
// vid k=1 har båda halvorna glidit ur öppningen och klippts bort av väggen. Samma för båda grindarna.
function arDrawGate(gt,k){const gx=gt.x*T,gy0=gt.y0*T,gy1=(gt.y1+1)*T,ym=(gy0+gy1)/2,up=k*(ym-gy0+10),dn=k*(gy1+10-ym);
 const bars=(y0,y1)=>{g.strokeStyle='#3a3430';g.lineWidth=5;for(let i=0;i<4;i++){const xx=gx+6+i*(T-12)/3;g.beginPath();g.moveTo(xx,y0);g.lineTo(xx,y1);g.stroke()}};
 const cross=(y0,y1)=>{g.strokeStyle='#3a3430';g.lineWidth=4;for(let y=gy0+14;y<gy1;y+=22){if(y<y0||y>y1)continue;g.beginPath();g.moveTo(gx+4,y);g.lineTo(gx+T-4,y);g.stroke()}};
 g.save();g.beginPath();g.rect(gx-4,gy0-8,T+8,gy1-gy0+16);g.clip();
 g.save();g.translate(0,-up);g.fillStyle='#2a2420';g.fillRect(gx+2,gy0-6,T-4,6);bars(gy0,ym);cross(gy0,ym);g.restore();
 g.save();g.translate(0,dn);bars(ym,gy1);cross(ym,gy1);g.fillStyle='#5a5048';for(let i=0;i<4;i++){const xx=gx+6+i*(T-12)/3;g.beginPath();g.moveTo(xx-3,gy1);g.lineTo(xx,gy1+8);g.lineTo(xx+3,gy1);g.fill()}g.restore();
 g.restore()}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);if(!arIn()||!Z.gates)return;try{const n=performance.now(),m=AR.m,k=m&&m.state!=='wait'?Math.min(1,(n-m.open)/900):0;for(const gt of Z.gates)arDrawGate(gt,k)}catch(e){}}}
// Rummen ritas i v5Floor-fasen (UNDER figurerna): v5World körs efter att hjälten ritats, så
// det opaka stengolvet målade över hjälten som stod i rummet — bara huvudet/namnet stack upp
// ovanför rummets överkant. Wrappern ligger efter läktar-wrappern, så rummen täcker läktarringarna
// i rummet som förut, och hjälten ritas ovanpå rummet efteråt.
{const _flAR=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flAR.apply(this,arguments);if(!arIn())return;try{arDrawRooms()}catch(e){}}}
// öva mot bot
const ARBD={latt:[.6,.6,'Lätt'],normal:[1,1,'Normal'],svar:[1.5,1.4,'Svår']};
function arPractice(dk){if(AR.m){msg('Du är redan i en match');return}arLeave(true);const d=ARBD[dk]||ARBD.normal;const cls=arPveCls();arStart({mid:'solo'+Date.now().toString(36),opp:'bot',n:'Arenakämpen ('+d[2]+')',side:0,bot:{dk,cls}})}
function arSpawnBot(Zn,bo){const d=ARBD[bo.dk]||ARBD.normal,race='bask';const m=mkMobFrom(0,Math.max(1,hero.lvl),AR_SPAWN_E.x,AR_SPAWN_E.y,{});
 Object.assign(m,{arb:1,cls:bo.cls,race,lk:Object.assign({ap:fixAp(defAp(race))},{h:'Hjälm',a:'Pansar',w:bo.cls==='rogue'?'Dolk':bo.cls==='dh'?'Glaiv':bo.cls==='paladin'?'Klubba':'Svärd',sh:bo.cls==='krigare'||bo.cls==='paladin'?2:undefined,d2:bo.cls==='rogue'?3:undefined}),n:'Arenakämpen',r:14,el:0,mhp:S.dmg*28*d[0],dmg:S.mhp*.065*d[1]/Math.max(.2,1-S.def/(S.def+60)),sp:150,aggro:0,hold:1});m.hp=m.mhp;mobs.push(m);if(AR.m)AR.m.bref=m}
// botten står still bakom grinden tills den öppnas
{const _u3=update;update=function(){const m=AR.m;let held=[];if(m&&m.bot&&m.state==='wait')for(const b of mobs)if(b.arb){held.push([b,b.x,b.y]);b.aggro=0}_u3.apply(this,arguments);for(const [b,x,y] of held){b.x=x;b.y=y}}}
{const _dm=drawMob;drawMob=function(m,tm){if(m.arb&&m.stealth&&!m.dead)return; /* osynlig arenabot: ingen figur/namnplatta/HP för motståndaren */if(!m.arb)return _dm.apply(this,arguments);const mv=Math.hypot(m.x-(m._px||m.x),m.y-(m._py||m.y))>.3;m._px=m.x;m._py=m.y;const f=Math.atan2(P.y-m.y,P.x-m.x);
 drawHero(m.x,m.y,m.cls,m.race,m.lk,f,mv?1:0,m.lunge>0?m.lunge:0,0,m.hit>0?1:0,m.dead?1:0,tm,m);g.save();g.font='800 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(m.n,m.x,m.y-90);g.fillStyle='#ff8a6a';g.fillText(m.n,m.x,m.y-90);g.restore();hpBar(m.x,m.y-85,m.hp/m.mhp)}}
// meny och panel
PANELS.ar1=T2=>{T2.textContent='Arena 1 mot 1';const r=arRec();
 pnlB.append(Pp('Ställ dig i kön. När någon annan också köar får ni frågan om ni vill slåss. Svarar båda ja inom 10 sekunder hamnar ni i Kolosseum, i varsitt rum. Efter 30 sekunder öppnas grindarna och ni slåss till döden.',''),
  kv([['Vinster',r.w],['Förluster',r.l],['Rating',r.r],['Spelare i kön just nu',AR.QL.size+(AR.q?1:0)]]),
  el('div',{className:'row'},AR.q?Bt('Lämna kön',()=>{arLeave();renderPnl()},'red'):Bt('Ställ dig i kön',()=>{arJoin();renderPnl()},'gold',!!AR.m)),
  H3('Öva mot bot'),Pp('Träna i Kolosseum mot en datorstyrd kämpe som speglar dig: samma nivå och gearscore ('+gearScore()+'), lika många utlagda talentpoäng som du — i sin egen klass — och förmågorna väljs efter dem. Ger ingen rating.','small'),
  el('div',{className:'row'},...Object.entries(ARBD).map(([k,d])=>Bt(d[2],()=>{closePnl();arPractice(k)},k==='normal'?'gold':'',!!AR.m))))};
{const _mn=PANELS.meny;PANELS.meny=function(T2){_mn.apply(this,arguments);try{const grp=t=>{const v=[...pnlB.querySelectorAll('.mg')].find(x=>x.textContent===t);return v&&v.nextElementSibling};const tile=(ic,n,f)=>el('button',{type:'button',className:'mt',on:f},el('i',{textContent:ic}),el('span',{textContent:n}));
 const pv=grp('PvP och socialt');if(pv)pv.prepend(tile('⚔️',AR.q?'Arena 1v1 · i kön':'Arena 1 mot 1',()=>openPnl('ar1')));
 const mu=grp('Mest använt');if(mu)mu.append(tile('⚔️','Arena',()=>openPnl('ar1')));
 const av=grp('Äventyr');if(av)av.append(tile('📜','Loren',()=>{closePnl();loreShow()}));
 for(const b of [...pnlB.children])if(b.tagName==='BUTTON'&&b.textContent==='Se loren')b.remove()}catch(e){}}}
// den som loggar ut mitt i en arenamatch hamnar i Kronstad nästa gång
{const _ln=locNow;locNow=function(){if(arIn())return hero.loc||null;return _ln.apply(this,arguments)}}

/* =================== Domens slag: flygande hammare i gyllene lågor, går inte att parera, blockera eller undvika =================== */
for(const a of SPN.paladin||[])if(a.n==='Domens slag'){a.range=420;a.dd=8}
BFI.dom=['kors','#ffd25a',0,'Dom'];BFD.dom=()=>'Märkt av ljuset: tar 10 % mer skada från paladinen.';
const DJ=[],DJseen=new Map();
// skadan kommer fram när hammaren träffar
function djFly(x0,y0,tg,dmg,own){const d=Math.hypot(tg.x-x0,tg.y-y0);DJ.push({x0,y0,tg,tx:tg.x,ty:tg.y,t:0,dur:Math.max(.12,Math.min(.45,d/950)),dmg,own,hit:0,ht:0})}
function djImpact(j){const t=j.tg;j.hit=1;if(!j.own)return;combatHit();stealthBreak('attack');if(t.id){if(room){notePvpHit(t.id);room.emit('pvp',{to:t.id,d:Math.round(j.dmg),ub:1}).catch(()=>{})};pop(t.x,t.y-60,Math.round(j.dmg)+'','#ffd25a')}
 else if(!t.dead){hitMob(t,j.dmg,{});if(!t.dead){t.db=t.db||{};t.db.dom={t:8,dps:0,tk:.5};t.domBy=1}}try{sndAt('hammer',t.x,t.y)}catch(e){}addShake(3)}
{const _cd=castAb;castAb=function(ab){if(!ab||ab.n!=='Domens slag')return _cd.apply(this,arguments);const t=arguments[1]||nearest(ab.range||420);if(!t){msg('Inget mål');return false}
 actBreak();P.face=Math.atan2(t.y-P.y,t.x-P.x);const D=dmgNow()*S.abm*(P.stealth?2:1)*(ab.m||3);djFly(P.x,P.y-40,t,D,1);P.djX=[Math.round(P.x),Math.round(P.y-40),Math.round(t.x),Math.round(t.y)];P.djT=performance.now();
 P.hjX=null;paSet('hj');pop(P.x,P.y-74,ab.n,'#ffd25a');return}}
{const _ld=lkFull;lkFull=function(){const o=_ld.apply(this,arguments);if(P.djX&&performance.now()-(P.djT||0)<500)o.dj=P.djX;return o}}
{const _fd=fixLook;fixLook=function(l){const o=_fd(l);if(l&&Array.isArray(l.dj)&&l.dj.length===4&&l.dj.every(v=>Number.isFinite(+v)))o.dj=l.dj.map(Number);return o}}
// märkt av ljuset: 10 % mer skada från dig
{const _hd=hitMob;hitMob=function(m,d,o){if(m&&m.db&&m.db.dom&&m.domBy&&!(o&&o.dot)){const r=_hd.call(this,m,(+d)*1.1,o);return r}return _hd.apply(this,arguments)}}
// går inte att parera, blockera eller undvika
{const _hp=hurtP;hurtP=function(d,pvp,src){if(!P.unav)return _hp.apply(this,arguments);const sv={par:P.par,ri:P.rollImm,dg:S.dodge,bl:S.block,bd:P.buffs.dodge};P.par=null;P.rollImm=0;S.dodge=0;S.block=0;delete P.buffs.dodge;try{return _hp.apply(this,arguments)}finally{P.par=sv.par;P.rollImm=sv.ri;S.dodge=sv.dg;S.block=sv.bl;if(sv.bd)P.buffs.dodge=sv.bd;P.unav=0}}}
function djTick(dt){for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.dj)continue;const k=q.lk.dj.join(',');if(DJseen.get(q.id)===k)continue;DJseen.set(q.id,k);const [x0,y0,x1,y1]=q.lk.dj;djFly(x0,y0,{x:x1,y:y1},0,0)}
 for(const j of DJ){if(!j.hit){if(j.tg&&!j.tg.dead&&j.tg.x!=null){j.tx=j.tg.x;j.ty=j.tg.y}j.t+=dt;if(j.t>=j.dur)djImpact(j)}else j.ht+=dt}for(let i=DJ.length-1;i>=0;i--)if(DJ[i].ht>.6)DJ.splice(i,1)}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{djTick(dt||0)}catch(e){}}}
function drawDj(j,tm){const k=Math.min(1,j.t/j.dur),x=j.x0+(j.tx-j.x0)*k,y=j.y0+(j.ty-30-j.y0)*k-Math.sin(k*Math.PI)*28,ang=Math.atan2(j.ty-30-j.y0,j.tx-j.x0);g.save();g.globalCompositeOperation='lighter';
 if(!j.hit){// lågsvans
  for(let i=1;i<=7;i++){const kk=Math.max(0,k-i*.05),px=j.x0+(j.tx-j.x0)*kk,py=j.y0+(j.ty-30-j.y0)*kk-Math.sin(kk*Math.PI)*28,r=14-i*1.4;const fg=g.createRadialGradient(px,py,0,px,py,r);fg.addColorStop(0,'rgba(255,240,170,'+(.7-i*.08)+')');fg.addColorStop(1,'rgba(255,140,30,0)');g.fillStyle=fg;g.beginPath();g.arc(px+Math.sin(tm*30+i)*2,py+Math.cos(tm*27+i)*2,r,0,7);g.fill()}
  const gl=g.createRadialGradient(x,y,0,x,y,26);gl.addColorStop(0,'rgba(255,250,210,.9)');gl.addColorStop(.5,'rgba(255,180,60,.55)');gl.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gl;g.beginPath();g.arc(x,y,26,0,7);g.fill();
  g.globalCompositeOperation='source-over';g.translate(x,y);g.rotate(tm*22);g.scale(.85,.85);
  g.fillStyle='#fff2c0';g.strokeStyle='#b8862a';g.lineWidth=1.4;g.fillRect(-2,-4,4,22);g.strokeRect(-2,-4,4,22);const hg=g.createLinearGradient(0,-18,0,-4);hg.addColorStop(0,'#fffbe8');hg.addColorStop(1,'#ffc040');g.fillStyle=hg;g.beginPath();g.roundRect(-12,-18,24,13,3);g.fill();g.stroke();g.fillStyle='#fffdf0';g.fillRect(-1,-17,2,11);g.fillRect(-4,-13,8,2)}
 else{const a=1-j.ht/.6,ix=j.tx,iy=j.ty-30;const fl=g.createRadialGradient(ix,iy,0,ix,iy,60);fl.addColorStop(0,'rgba(255,255,240,'+a+')');fl.addColorStop(.4,'rgba(255,210,100,'+a*.6+')');fl.addColorStop(1,'rgba(255,160,40,0)');g.fillStyle=fl;g.beginPath();g.arc(ix,iy,60,0,7);g.fill();
  g.strokeStyle='rgba(255,240,180,'+a+')';g.lineWidth=2.5;for(let i=0;i<12;i++){const an=i*.5236,r0=10+50*(1-a),r1=r0+20*a;g.beginPath();g.moveTo(ix+Math.cos(an)*r0,iy+Math.sin(an)*r0);g.lineTo(ix+Math.cos(an)*r1,iy+Math.sin(an)*r1);g.stroke()}}
 g.restore()}
// märket ovanför fienden
function drawDom(m,tm){const d=m.db&&m.db.dom;if(!d)return;const y=m.y-m.r*2-44,al=Math.min(1,d.t*2);g.save();g.translate(m.x,y);g.globalAlpha=al;g.globalCompositeOperation='lighter';g.rotate(Math.sin(tm*2)*.1);
 const gl=g.createRadialGradient(0,0,0,0,0,16);gl.addColorStop(0,'rgba(255,240,170,.8)');gl.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,16,0,7);g.fill();
 g.strokeStyle='rgba(255,225,120,.95)';g.lineWidth=2;g.beginPath();g.arc(0,0,9,0,7);g.stroke();g.lineWidth=2.4;g.beginPath();g.moveTo(0,-7);g.lineTo(0,7);g.moveTo(-5,-2);g.lineTo(5,-2);g.stroke();g.restore()}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);try{for(const j of DJ)drawDj(j,tm);for(const m of mobs)if(!m.dead&&m.db&&m.db.dom)drawDom(m,tm)}catch(e){}}}

/* =================== Arenakämpen: en datorstyrd motståndare som spelar som en riktig spelare =================== */
const ABD={latt:{h:.8,d:.75,re:.15,sm:0,n:'Lätt'},normal:{h:1,d:1,re:.45,sm:1,n:'Normal'},svar:{h:3.5,d:2.4,re:.95,sm:2,gcd:.6,acd:.75,mp:3,sp:1.1,cdm:.5,n:'Svår'} /* Robin 2026-12-11: Svår ~5x svårare */};
const ABCL={krigare:{w:'Svärd',h:'Hjälm',a:'Pansar',sh:2,mel:1,cd:.9,pa:1},paladin:{w:'Klubba',h:'Hjälm',a:'Pansar',sh:1,mel:1,cd:.95,pa:1},rogue:{w:'Dolk',h:'Huva',a:'Pansar',mel:1,cd:.55,pa:1,d2:3},dh:{w:'Glaiv',h:'Huva',a:'Pansar',mel:1,cd:.7,pa:1},
 prast:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.05,col:'#ffe9a8'},jagare:{w:'Båge',h:'Huva',a:'Pansar',rng:1,cd:1.05,col:'#d8c3a0'},magiker:{w:'Stav',h:'Spetshatt',a:'Klädnad',rng:1,cd:1.1,col:'#9fd8ff'},warlock:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.1,col:'#c77dff'},druid:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.1,col:'#9be07a'}};
const ABN={krigare:'Krigaren',paladin:'Paladinen',rogue:'Skuggan',dh:'Demonjägaren',jagare:'Jägaren',magiker:'Magikern',warlock:'Häxmästaren',druid:'Druiden',prast:'Prästen'};
const BSH=[];
// skapas i stället för den enkla botten
arSpawnBot=function(Zn,bo){const D=bo.pve?arPveD(bo.pve):(ABD[bo.dk]||ABD.normal),cls=ABCL[bo.cls]?bo.cls:Object.keys(ABCL)[Math.random()*8|0],C=ABCL[cls],race='bask';const m=mkMobFrom(0,Math.max(1,hero.lvl),AR_SPAWN_E.x,AR_SPAWN_E.y,{});
 const mhp=Math.round(S.mhp*D.h),base=S.dmg*D.d,tb=arBotBuild(cls),spN=tb.spec?((SPEC[cls]||[]).find(s=>s.k===tb.spec)||{}).n:'';
 Object.assign(m,{arb:1,ai:1,cls,race,dk:bo.dk,D,C,lk:Object.assign(abGearLook(),{ap:fixAp(defAp(race)),w:C.w,sh:C.sh,d2:C.d2,wr:(LKF&&LKF.wr)||undefined}),n:ABN[cls]+(spN?' · '+spN:'')+' ('+D.n+')',r:14,el:0,mhp,mmp:S.mmp*(D.mp||1),mp:S.mmp*(D.mp||1),base,sp:185*(S.spd||1)*(D.sp||1),aggro:0,hold:1,rewarded:1,xp:0,parLv:0,gs:gearScore(),tal:tb,
  cd:{},gcd:0,acd:.6,rollCd:0,parCd:0,roll:null,rollImm:0,par:null,swing:0,spin:0,lsw:P.swc||0,lac:(P.acd||[]).slice(),str:Math.random()<.5?1:-1,strT:0,cast:null,shield:0,hot:0,fx:0,face:Math.PI});m.kit5=cls==='rogue'?[ABS.rogue.find(a=>a[0]==='Osynlighet'),ABS.rogue.find(a=>a[0]==='Vanish'),...ABS.rogue.filter(a=>a[0]!=='Osynlighet'&&a[0]!=='Vanish').sort(()=>Math.random()-.5).slice(0,3)]:[...ABS[cls]].sort(()=>Math.random()-.5).slice(0,5);m.hp=m.mhp;mobs.push(m);if(AR.m)AR.m.bref=m;
 if(AR.m)AR.m.n=m.n};
// klassens förmågor: [namn, nedkylning, villkor, utförande, talentrad] — talentrad 0-3:
// boten måste ha minst 1 poäng i den raden (arBotBuild) för att använda förmågan
function abDist(m){return Math.hypot(P.x-m.x,P.y-m.y)}
function abHitP(m,d,o){o=o||{};if(P.dead>0)return 0;if(!losClear(m.x,m.y,P.x,P.y))return 0;if(o.ab!==0&&d>m.base*1.05)d*=(S.abm||1);if(!o.nocrit&&Math.random()<(S.crit||.05)){d*=2;fxMark(P,'crit');if(!SETG.lowfx)addShake(3);pop(P.x+(Math.random()-.5)*20,P.y-100,'Kritisk!','#ffd34d')}const was=P.hp;const died=hurtP(d*(o.k||1),false,'arb');if(P.hp<was){m._cmbUntil=performance.now()+5000;if(o.deb)applyPDeb(o.deb)}return died}
function abShot(m,k,spd,dmg,col,o){let tx=P.stealth&&m._lkx!=null?m._lkx:P.x,ty=(P.stealth&&m._lky!=null?m._lky:P.y)-12;if(!P.stealth&&m.D&&m.D.sm>=2){const t=Math.hypot(P.x-m.x,P.y-m.y)/spd;tx+=(m._pvx||0)*t*.85;ty+=(m._pvy||0)*t*.85}const a=Math.atan2(ty-(m.y-30),tx-m.x)+(o&&o.spread||0);BSH.push({x:m.x+Math.cos(a)*18,y:m.y-30+Math.sin(a)*18,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,k,dmg,col,l:1.6,big:o&&o.big,deb:o&&o.deb,a})}
function abPose(m,k,dur){m.lk.pa=k;m.paT=performance.now()+dur*1000;m._paK=null;m._paS=null}
const ABS={
 krigare:[['Storma',10,(m,d)=>d>160&&d<380,m=>{const a=Math.atan2(P.y-m.y,P.x-m.x);m.dash={a,t:.32,hit:0,sp:900};pop(m.x,m.y-80,'Storma!','#ffb1a1')},3],
  ['Virvelvind',8,(m,d)=>d<110,m=>{m.cast={n:'Virvelvind',t:.35,go:m2=>{m2.spin=.6;for(let i=0;i<3;i++)setTimeout(()=>{if(!m2.dead&&abDist(m2)<130)abHitP(m2,m2.base*.8)},i*180)}};pop(m.x,m.y-80,'Virvelvind','#ffb1a1')},0,'burst'],
  ['Sköldslag',12,(m,d)=>d<75,m=>{m.swing=.25;abHitP(m,m.base*1.2,{deb:'stun'});pop(m.x,m.y-80,'Sköldslag!','#ffd34d')},1,'cc'],
  ['Åskknall',9,(m,d)=>d<150,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:150,c:'#ffd34d',t:.5,m:.5});if(abDist(m)<160)abHitP(m,m.base*1.1,{deb:'slow'});pop(m.x,m.y-80,'Åskknall','#ffd34d')},2],
  ['Exekvera',12,(m,d)=>d<80&&P.hp<S.mhp*.35,m=>{m.swing=.3;abHitP(m,m.base*2.6);pop(m.x,m.y-80,'Exekvera!','#ff5a3a')},2,'burst'],
  ['Sköldblock',18,(m,d)=>m.hp<m.mhp*.5,m=>{m.shield=Math.max(m.shield||0,3);pop(m.x,m.y-80,'Sköldblock','#c8d8e8')},3]],
 paladin:[['Gudomlig sköld',60,(m,d)=>m.hp<m.mhp*(m.D.sm>=2?.35:.22),m=>{m.shield=4;m.lk.ds=1;abPose(m,'gs',.5);pop(m.x,m.y-90,'Gudomlig sköld','#ffe08a')},1],
  ['Rättvisans hammare',14,(m,d)=>d<300,m=>{abPose(m,'hj',.45);hjFx(P.x,P.y,P.r||14);setTimeout(()=>{if(!m.dead&&P.dead<=0&&!P.stealth){applyPDeb('stun');abHitP(m,m.base*.8)}},350)},0,'cc'],
  ['Domens slag',8,(m,d)=>d<420,m=>{abPose(m,'hj',.45);const j={x0:m.x,y0:m.y-40,tg:P,tx:P.x,ty:P.y,t:0,dur:Math.max(.12,Math.min(.45,abDist(m)/950)),dmg:0,own:0,hit:0,ht:0};DJ.push(j);setTimeout(()=>{if(!m.dead&&P.dead<=0&&(!P.stealth||Math.hypot(P.x-j.tx,P.y-j.ty)<90)){P.unav=1;abHitP(m,m.base*1.6);P.unav=0}},j.dur*1000)},2,'burst'],
  ['Heligt ljus',12,(m,d)=>m.hp<m.mhp*.55,m=>{abPose(m,'hl',1.3);const v=m.mhp*.18*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other');if(abDist(m)<115)abHitP(m,m.base*.9)},3,'heal'],
  ['Konsekrering',10,(m,d)=>d<140,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:145,c:'#ffe08a',t:.6,m:.6});if(abDist(m)<150)abHitP(m,m.base*1,{deb:'burn'});pop(m.x,m.y-80,'Konsekrering','#ffe08a')},2],
  ['Läkande hand',9,(m,d)=>m.hp<m.mhp*.7,m=>{abPose(m,'hl',1);const v=m.mhp*.12*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},0,'heal']],
 rogue:[['Osynlighet',5,(m,d)=>!m.stealth&&hero.lvl>=20&&d>120&&!abInCombat(m),m=>{m.stealth=1;m.lk.st=1},null],
  ['Vanish',120,(m,d)=>!m.stealth&&hero.lvl>=30&&abInCombat(m)&&m.hp<m.mhp*.45,m=>{m.stealth=1;m.lk.st=2;m.vanishUntil=performance.now()+3000;m._cmbUntil=0},null],
  ['Skuggsteg',9,(m,d)=>d>90&&d<380,m=>{const a=P.face+Math.PI,nx=P.x+Math.cos(a)*40,ny=P.y+Math.sin(a)*40;fxAdd({k:'puff',x:m.x,y:m.y,c:'#2a2a3a',t:.5,m:.5});if(!blocked(nx,ny,m.r||14)){m.x=nx;m.y=ny}m.acd=0;pop(m.x,m.y-80,'Skuggsteg','#c8c8d8')},3],
  ['Gift',10,(m,d)=>d<90,m=>{m.swing=.25;abHitP(m,m.base*.6,{deb:'poison'});pop(m.x,m.y-80,'Gift',DEBC.poison)},0],
  ['Njurstöt',16,(m,d)=>d<75&&P.hp<S.mhp*.7,m=>{m.swing=.25;abHitP(m,m.base*.7,{deb:'stun'});pop(m.x,m.y-80,'Njurstöt!','#ffd34d')},2,'cc'],
  ['Dolkkast',7,(m,d)=>d>90&&d<380,m=>{abShot(m,'pil',700,m.base*1.3,'#c8c8d8');pop(m.x,m.y-80,'Dolkkast','#c8c8d8')},1],
  ['Fläkta knivar',10,(m,d)=>d<120,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:125,c:DEBC.poison,t:.5,m:.5});if(abDist(m)<130)abHitP(m,m.base*1,{deb:'poison'});pop(m.x,m.y-80,'Fläkta knivar',DEBC.poison)},0],
  ['Undanflykt',20,(m,d)=>m.hp<m.mhp*.4,m=>{m.shield=Math.max(m.shield||0,2.5);m.flee=1;pop(m.x,m.y-80,'Undanflykt','#c8c8d8')},3]],
 dh:[['Kaosrus',9,(m,d)=>d>120&&d<350,m=>{const a=Math.atan2(P.y-m.y,P.x-m.x);m.dash={a,t:.3,hit:0,sp:1000,dmg:1.3};pop(m.x,m.y-80,'Kaosrus','#7dff6a')},3],
  ['Glaivkast',6,(m,d)=>d<420,m=>{abShot(m,'glaiv',520,m.base*1.1,'#7dff6a')},0],
  ['Ögonstråle',14,(m,d)=>d<260,m=>{m.cast={n:'Ögonstråle',t:.5,go:m2=>{fxAdd({k:'beam',x1:m2.x,y1:m2.y-40,x2:P.x,y2:P.y-20,c:'#7dff6a',t:.4,m:.4});if(abDist(m2)<300)abHitP(m2,m2.base*1.8)}};pop(m.x,m.y-80,'Ögonstråle','#7dff6a')},2,'burst']],
 jagare:[['Siktat skott',10,(m,d)=>d>140,m=>{m.cast={n:'Siktat skott',t:.7,go:m2=>abShot(m2,'pil',900,m2.base*2.2,'#ffe0a0')};pop(m.x,m.y-80,'Siktat skott','#ffe0a0')},2,'burst'],
  ['Frostfälla',14,(m,d)=>d<110,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:130,c:'#bfe8ff',t:.5,m:.5});if(abDist(m)<130)applyPDeb('freeze');m.flee=1.2},1,'cc'],
  ['Pilregn',12,(m,d)=>d<380,m=>{for(let i=-2;i<=2;i++)abShot(m,'pil',640,m.base*.5,'#d8c3a0',{spread:i*.12})},0]],
 magiker:[['Eldklot',8,(m,d)=>d<420,m=>{m.cast={n:'Eldklot',t:.6,go:m2=>abShot(m2,'eld',420,m2.base*2,'#ff9a2e',{big:1})};pop(m.x,m.y-80,'Eldklot','#ff9a2e')},0,'burst'],
  ['Frostnova',14,(m,d)=>d<120,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:140,c:'#bfe8ff',t:.5,m:.5});if(abDist(m)<140){applyPDeb('freeze');abHitP(m,m.base*.6)}m.flee=1.3},1,'cc'],
  ['Teleport',12,(m,d)=>d<100&&m.flee<=0,m=>{const a=Math.atan2(m.y-P.y,m.x-P.x);for(let r=260;r>60;r-=40){const nx=m.x+Math.cos(a)*r,ny=m.y+Math.sin(a)*r;if(!blocked(nx,ny,m.r||14)){fxAdd({k:'puff',x:m.x,y:m.y,c:'#9fb8ff',t:.4,m:.4});m.x=nx;m.y=ny;break}}},3],
  ['Arkan explosion',4,(m,d)=>d<140,m=>{fxAdd({k:'dimball',x:m.x,y:m.y,r:140,t:.85,m:.85});if(abDist(m)<150)abHitP(m,m.base*1.2);pop(m.x,m.y-80,'Arkan explosion','#c45cff')},2],
  ['Isspjut',10,(m,d)=>d<400,m=>{m.cast={n:'Isspjut',t:.5,go:m2=>abShot(m2,'bolt',640,m2.base*1.6,'#bfe8ff',{deb:'freeze'})};pop(m.x,m.y-80,'Isspjut','#bfe8ff')},2,'burst'],
  ['Isblock',60,(m,d)=>m.hp<m.mhp*(m.D.sm>=2?.35:.3),m=>{m.shield=4;m.ib=4;m.lk.ib=4;m.db={};m.cast=null;pop(m.x,m.y-90,'Isblock','#bfe8ff')},1],
  ['Meteor',20,(m,d)=>d<420,m=>{const tx=P.x,ty=P.y;m.cast={n:'Meteor',t:.9,go:m2=>{fxAdd({k:'ring',x:tx,y:ty,r:170,c:'#ff9a2e',t:.6,m:.6});if(Math.hypot(P.x-tx,P.y-ty)<175)abHitP(m2,m2.base*2.4)}};pop(m.x,m.y-80,'Meteor!','#ff9a2e')},3,'burst']],
 prast:[['Psykiskt skrik',16,(m,d)=>d<140,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:150,c:'#c45cff',t:.5,m:.5});if(abDist(m)<160){applyPDeb('fear');abHitP(m,m.base*.5)}pop(m.x,m.y-80,'Psykiskt skrik','#c45cff')},1,'cc'],
  ['Smärta',8,(m,d)=>d<380,m=>{abPose(m,'hj',.4);abShot(m,'bolt',620,m.base*1.1,'#ffe9a8',{deb:'burn'});pop(m.x,m.y-80,'Smärta','#ffe9a8')},0,'burst'],
  ['Kedjeläkning',10,(m,d)=>m.hp<m.mhp*.55,m=>{abPose(m,'hl',1.2);const v=m.mhp*.2*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},3,'heal'],
  ['Kraftord: Barriär',16,(m,d)=>m.hp<m.mhp*.65&&!(m.shield>0),m=>{m.shield=Math.max(m.shield||0,3);pop(m.x,m.y-80,'Barriär','#ffe9a8')},0],
  ['Helig nova',11,(m,d)=>d<150,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:155,c:'#ffe9a8',t:.5,m:.5});if(abDist(m)<160)abHitP(m,m.base*1);const v=m.mhp*.08*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'Helig nova','#ffe9a8')},2],
  ['Hymn',30,(m,d)=>m.hp<m.mhp*.35,m=>{abPose(m,'hl',1.6);const v=m.mhp*.32*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-90,'Hymn +'+Math.round(v),'#7dff9a',0,'other')},3,'heal']],
 warlock:[['Korruption',10,(m,d)=>d<420&&!P.db.burn,m=>{applyPDeb('burn');pop(P.x,P.y-90,'Korruption','#c77dff')},0],
  ['Själsdränering',12,(m,d)=>d<300&&m.hp<m.mhp*.8,m=>{fxAdd({k:'beam',x1:m.x,y1:m.y-30,x2:P.x,y2:P.y-20,c:'#c77dff',t:.6,m:.6});abHitP(m,m.base*1.2);const v=m.base*1.2;m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},3,'heal'],
  ['Kaosbult',9,(m,d)=>d<420,m=>{m.cast={n:'Kaosbult',t:.7,go:m2=>abShot(m2,'big',480,m2.base*2.1,'#7dff4a',{big:1})};pop(m.x,m.y-80,'Kaosbult','#7dff4a')},2,'burst'],
  ['Tystnad',18,(m,d)=>d<300&&m.D.sm>=1,m=>{applyPDeb('silence');pop(P.x,P.y-90,'Tystad','#c45cff')},1,'cc']],
 druid:[['Rötter',12,(m,d)=>d<300,m=>{fxTaggedDebuff('freeze','root');fxAdd({k:'ring',x:P.x,y:P.y,r:40,c:'#9be07a',t:.6,m:.6});pop(P.x,P.y-90,'Rötter','#9be07a');m.flee=1},1,'cc'],
  ['Föryngring',10,(m,d)=>m.hp<m.mhp*.7&&!m.hot,m=>{m.hot=6;pop(m.x,m.y-80,'Föryngring','#7dff9a')},3,'heal'],
  ['Stjärnfall',10,(m,d)=>d<380,m=>{m.cast={n:'Stjärnfall',t:.5,go:m2=>{const x=P.x,y=P.y;fxAdd({k:'ring',x,y,r:90,c:'#c8b8ff',t:.6,m:.6});setTimeout(()=>{fxAdd({k:'boom',x,y,r:90,t:.45,m:.45});if(Math.hypot(P.x-x,P.y-y)<90)abHitP(m2,m2.base*1.8)},500)}};pop(m.x,m.y-80,'Stjärnfall','#c8b8ff')},2,'burst']]};
// rulla och parera
function abRoll(m,a){if(m.rollCd>0||m.roll)return false;abStealthBreak(m,'roll');m.roll={a,t:0,m:.38};m.rollCd=2.2;m.rollImm=.9;m.lk.rl=0;try{sndAt('swing',m.x,m.y)}catch(e){}return true}
function abParry(m){if(m.parCd>0||!m.C.pa)return false;m.parCd=3.5;m.par={t:0};m.lk.pb=1;m._pbS=null;m.pbT=1;return true}
// arenaboten: steg med glidning per axel (som move()) och riktig radie (r:14) i stället för
// ett enda blocked()-test med radie 12 — annars fastnar boten i varje hörn/grindstolpe.
function botStep(m,nx,ny){const r=m.r||14;
 if(!blocked(nx,ny,r)){m.x=nx;m.y=ny;return 1}
 if(!blocked(nx,m.y,r)){m.x=nx;return 1}
 if(!blocked(m.x,ny,r)){m.y=ny;return 1}
 return 0}
// fastnat bot: gå via grindmynningen på spelarens sida (om spelaren står i ett spawnrum),
// annars mot arenans mitt — alltid öppen yta. Annars stampar boten i grindstolpen för evigt,
// eftersom den siktar rakt på spelaren genom hörnet.
function botUnstuck(m){const px=(P.stealth&&m._srchX!=null?m._srchX:P.x)/T;
 if(px<5){m.wpx=4.5*T;m.wpy=15.5*T}else if(px>25){m.wpx=25.5*T;m.wpy=15.5*T}
 else{m.wpx=15*T;m.wpy=15*T}m.wpT=3}
/* arenabotens osynlighet: samma WoW-regler som spelaren (Robin 2026-12-14
   21:15) — Osynlighet 5 s cooldown och går inte att kasta i combat (arena:
   bara landad träff senaste 5 s räknas, target gör det inte), Vanish i
   combat med 2 min cooldown och 3 s nåd där skada/upptäckt inte bryter,
   gång −20 %, första slaget Bakhåll med dubbel skada. Ingen pop vid kastet. */
function abInCombat(m){return performance.now()<(m._cmbUntil||0)}
function abStealthBreak(m,reason){if(!m.stealth)return false;
 if(performance.now()<(m.vanishUntil||0)&&(reason==='damage'||reason==='proximity'))return false;
 m.stealth=0;m.vanishUntil=0;if(m.lk)delete m.lk.st;m.cd=m.cd||{};m.cd['Osynlighet']=5;return true}
function arBotAI(m,dt){const D=m.D,C=m.C,db=m.db;m.swing=Math.max(0,m.swing-dt);m.spin=Math.max(0,m.spin-dt);m.hit-=dt;m.lunge-=dt;
 for(const k in db){const e=db[k];e.t-=dt;if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;m._cmbUntil=performance.now()+5000;hitMob(m,e.dps*.5,{dot:1,nocrit:1,noMeter:e.src==='bot'?1:0});if(m.dead)return}}if(e.t<=0)delete db[k]}
 for(const k in m.cd)m.cd[k]-=dt;m.gcd-=dt;m.acd-=dt;m.rollCd-=dt;m.parCd-=dt;m.rollImm-=dt;m.flee=(m.flee||0)-dt;m.shield-=dt;m.mp=Math.min(m.mmp||0,(m.mp||0)+dt*(2+hero.lvl*.25));if(m.shield<=0&&m.lk.ds)delete m.lk.ds;
 if(m.par){m.par.t+=dt;if(m.par.t>.65)m.par=null}m.pbT-=dt;if(m.pbT<=0&&m.lk.pb)delete m.lk.pb;if(m.paT&&performance.now()>m.paT){delete m.lk.pa;m.paT=0}
 if(m.hot>0){m.hot-=dt;m.hotT=(m.hotT||0)-dt;if(m.hotT<=0){m.hotT=1;const v=m.mhp*.035*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-70,'+'+Math.round(v),'#7dff9a',0,'other')}}
 const a=AR.m;if(!a||a.state!=='fight'||P.dead>0){m.lk.rl=undefined;return}
 // rullning och anfallsrus
 if(m.roll){const r=m.roll;r.t+=dt;const k=1-r.t/r.m,s=440*Math.max(.25,k)*dt,nx=m.x+Math.cos(r.a)*s,ny=m.y+Math.sin(r.a)*s;botStep(m,nx,ny);m.lk.rl=Math.min(1,r.t/r.m);if(r.t>=r.m){m.roll=null;m.lk.rl=undefined}return}
 if(m.dash){const q=m.dash;q.t-=dt;const s=q.sp*dt,nx=m.x+Math.cos(q.a)*s,ny=m.y+Math.sin(q.a)*s;if(!botStep(m,nx,ny))q.t=0;if(!q.hit&&abDist(m)<55){q.hit=1;abHitP(m,m.base*(q.dmg||1),{deb:q.dmg?null:'stun'})}if(q.t<=0)m.dash=null;return}
 if(m.ib>0){m.ib-=dt;m.lk.ib=Math.max(0,m.ib);if(m.ib<=0)delete m.lk.ib;return}
 if(db.stun||db.freeze)return;
 const d=abDist(m),dx=P.x-m.x,dy=P.y-m.y,ang=Math.atan2(dy,dx);
 /* osynlig spelare (Robin 2026-12-14): boten ser inte spelaren alls — den
    tappar målet, söker vid senast sedda positionen och upptäcker bara inom
    2 m (~67 px, samma regel som monster/spelare). AoE och projektiler som
    redan är i flykt kan fortfarande träffa och bryta osynligheten. */
 if(P.stealth&&d<67&&stealthBreak('proximity'))pop(P.x,P.y-72,'Upptäckt!','#ffd34d');
 const blind=!!P.stealth;
 if(!blind){m._lkx=P.x;m._lky=P.y;m._blind=0;m.face=ang}
 else{if(m._lkx==null){m._lkx=15*T;m._lky=15*T}
  if(!m._blind){m._blind=1;m._srchX=m._lkx;m._srchY=m._lky;m._srchT=0;m.cast=null;delete m.lk.pa}}
 if(m.stealth&&d<67&&abStealthBreak(m,'proximity'))pop(m.x,m.y-80,'Upptäckt!','#ffd34d');
 // reagera på spelaren
 const sw=P.swc||0,pr=(CL[hero.cls]&&CL[hero.cls].rng||60)+50;if(sw!==m.lsw){m.lsw=sw;if(m.stealth||blind){}else if(d<pr&&Math.random()<D.re){if(C.mel&&m.parCd<=0&&Math.random()<.6)abParry(m);else abRoll(m,ang+(Math.random()<.5?1.6:-1.6))}}
 const ac=P.acd||[];for(let i=0;i<ac.length;i++){if(!m.stealth&&!blind&&(ac[i]||0)>(m.lac[i]||0)+.5&&Math.random()<D.re*.8&&d<420){if(!abRoll(m,ang+Math.PI+(Math.random()-.5)*1.4)&&C.mel)abParry(m)}m.lac[i]=ac[i]||0}
 if(D.sm>=1&&!m.stealth&&!blind)for(const s of shots){if(s.rm||s._seen)continue;const sd=Math.hypot(s.x-m.x,s.y-m.y);if(sd<170){s._seen=1;const toward=(m.x-s.x)*s.vx+(m.y-s.y)*s.vy>0;if(toward&&Math.random()<D.re){const sa=Math.atan2(s.vy,s.vx);abRoll(m,sa+(Math.random()<.5?1.57:-1.57))}}}
 for(const z of (typeof PZ!=='undefined'?PZ:[]))if(!m.stealth&&z.t>0&&Math.hypot(m.x-z.x,(m.y-z.y)/.62)<z.r&&D.sm>=1&&Math.random()<dt*2)abRoll(m,Math.atan2(m.y-z.y,m.x-z.x));
 // smart AI (Svår): upptäck spelarens heal, spåra hastighet, ducka sikte
 if(D.sm>=2&&!blind){const php=m._php==null?P.hp:m._php;if(P.hp-php>S.mhp*.08)m._healT=2;m._php=P.hp;m._healT=Math.max(0,(m._healT||0)-dt);
  const ivx=(P.x-(m._ppx==null?P.x:m._ppx))/Math.max(dt,.001),ivy=(P.y-(m._ppy==null?P.y:m._ppy))/Math.max(dt,.001);m._pvx=(m._pvx||0)*.7+ivx*.3;m._pvy=(m._pvy||0)*.7+ivy*.3;m._ppx=P.x;m._ppy=P.y;
  if(typeof AIM!=='undefined'&&AIM&&d<440){m._aimT=(m._aimT||0)+dt;if(m._aimT>.45&&abRoll(m,ang+(Math.random()<.5?1.57:-1.57)))m._aimT=0}else m._aimT=0}
 // pågående besvärjelse
 if(m.cast){m.cast.t-=dt;m.lk.pa='hj';if(m.cast.t<=0){const c=m.cast;m.cast=null;delete m.lk.pa;c.go(m)}return}
 // förmågor
 if(m.gcd<=0&&!m.stealth){const skC=S.mmp*.05,baseKit=m.kit5||ABS[m.cls],kit=D.sm>=2&&m.hp<m.mhp*.45?[...baseKit].sort((a,b)=>(b[5]==='heal')-(a[5]==='heal')):baseKit;for(const [n,cd,cond,run,row,tag] of kit){if(blind&&tag!=='heal'&&!['Osynlighet','Vanish','Sköldblock','Gudomlig sköld','Isblock','Undanflykt','Kraftord: Barriär','Föryngring'].includes(n))continue;if((m.cd[n]||0)>0)continue;if((m.mp||0)<skC)break;if(D.sm===0&&Math.random()<.5)continue;if(row!=null&&arBotTalR(m,row)<1)continue;if(D.sm>=2&&tag){m._rdy=m._rdy||{};m._rdy[n]=(m._rdy[n]||0)+dt;const win=tag==='burst'?(P.hp<S.mhp*.45||P.db.stun||P.db.freeze||m.hp<m.mhp*.25||(m._healT>0&&P.hp<S.mhp*.7)):tag==='cc'?((m._healT>0)||P.hp<S.mhp*.35||m.hp<m.mhp*.3||(typeof AIM!=='undefined'&&!!AIM)):true;if(!win&&m._rdy[n]<12)continue;if(tag==='cc'&&(buffV('immune')||buffV('pimm')))continue}if(cond(m,blind?Math.hypot(m._lkx-m.x,m._lky-m.y):d)){m.cd[n]=cd*(D.sm===0?1.4:(D.cdm||1));m.gcd=D.gcd||1;m.mp=(m.mp||0)-skC;if(m._rdy)m._rdy[n]=0;run(m);m.swing=Math.max(m.swing,.25);return}}}
 // rörelse
 m.strT-=dt;if(m.strT<=0){m.strT=1+Math.random()*1.5;m.str=-m.str}
 const sp=m.sp*(db.slow?.5:1)*(m.stealth?.8:1);let mx=0,my=0,wantMove=false;
 if(blind){m._srchT=(m._srchT||0)-dt;const sd=Math.hypot(m._srchX-m.x,m._srchY-m.y);
  if(sd<26||m._srchT<=0){for(let i=0;i<8;i++){const a=Math.random()*6.283,r=60+Math.random()*170,nx=m._lkx+Math.cos(a)*r,ny=m._lky+Math.sin(a)*r;
    if(!blocked(nx,ny,m.r||14)){m._srchX=nx;m._srchY=ny;break}}m._srchT=1.6+Math.random()*1.4}
  const sx2=m._srchX-m.x,sy2=m._srchY-m.y,sl=Math.hypot(sx2,sy2)||1;
  if(sl>18){mx=sx2/sl;my=sy2/sl;wantMove=true;m.face=Math.atan2(sy2,sx2)}}
 else if(C.mel){if(m.stealth){if(d>58){mx=dx/d;my=dy/d;wantMove=true}}else if(D.sm>=2&&d<160){const bx=P.x-Math.cos(P.face)*46,by=P.y-Math.sin(P.face)*46,bd=Math.hypot(bx-m.x,by-m.y);if(bd>16){mx=(bx-m.x)/bd;my=(by-m.y)/bd;wantMove=true}}else if(d>58){mx=dx/d;my=dy/d;wantMove=true}else if(D.sm>=1){mx=-dy/d*.35*m.str;my=dx/d*.35*m.str}}
 else{const want=D.sm>=1?280:220;if(m.flee>0||d<want-60){mx=-dx/d;my=-dy/d;wantMove=true}else if(d>want+60){mx=dx/d;my=dy/d;wantMove=true}mx+=-dy/d*.6*m.str;my+=dx/d*.6*m.str}
 // fastnat i väggen? mät förflyttning sedan förra framen; bara när boten vill närma sig/fly.
 // Waypointen avbryts i anfallsavstånd igen, så boten inte går ifrån spelaren.
 const moved=Math.hypot(m.x-(m._lx===undefined?m.x:m._lx),m.y-(m._ly===undefined?m.y:m._ly));m._lx=m.x;m._ly=m.y;
 if(moved>.5||!wantMove)m._stuck=0;else m._stuck=(m._stuck||0)+dt;
 if(m._stuck>1.2&&!(m.wpT>0)){botUnstuck(m);m._stuck=0}
 if(m.wpT>0){m.wpT-=dt;const inR=!blind&&(C.mel?d<=58:(d>=(D.sm>=1?280:220)-60&&d<=(D.sm>=1?280:220)+60));
  if(inR||m.wpT<=0)m.wpT=0;
  else{const wx=m.wpx-m.x,wy=m.wpy-m.y,wl=Math.hypot(wx,wy)||1;
   if(wl<30)m.wpT=0;else botStep(m,m.x+wx/wl*sp*dt,m.y+wy/wl*sp*dt)}}
 if(!(m.wpT>0)&&(mx||my)){const l=Math.hypot(mx,my)||1;if(!botStep(m,m.x+mx/l*sp*dt,m.y+my/l*sp*dt))m.str=-m.str}
 // vanliga attacker
 if(m.acd<=0&&!blind){const hs=S.haste||1;if(C.mel&&d<70){const dual=m.cls==='rogue',mult=m.stealth?2:1;if(m.stealth){pop(m.x,m.y-80,'Bakhåll!','#d6d6e6');abStealthBreak(m,'attack')}m.acd=C.cd*(dual?1.4:1)/hs*(D.acd||1);m.swing=dual?.34:.25;m.lunge=.2;abHitP(m,m.base*mult);if(dual)abHitP(m,m.base*.4*mult)}else if(C.rng&&d<460){m.acd=C.cd/hs*(D.acd||1);m.swing=.25;abShot(m,m.cls==='jagare'?'pil':'bolt',m.cls==='jagare'?640:480,m.base*.9,C.col)}}}
{const _ai=mobAI;mobAI=function(m,dt){if(m&&m.ai)return arBotAI(m,dt);return _ai.apply(this,arguments)}}
// spelarens träffar: botten kan parera, blockera och undvika med rullning
{const _hb=hitMob;hitMob=function(m,d,o){if(m&&m.ai&&m.stealth&&!m.dead&&o&&o.dot)abStealthBreak(m,'damage');if(!m||!m.ai||m.dead||(o&&(o.dot||o.ub))){const _h0=m&&m.hp,_r=_hb.apply(this,arguments);if(m&&m.ai&&m.hp<_h0)m._cmbUntil=performance.now()+5000;return _r}
 if(m.shield>0){pop(m.x,m.y-60,'Immune','#ffe08a');return}if(m.rollImm>0){fxMark(m,'dodge');pop(m.x,m.y-60,'Undvek','#bfe8ff');return}
 if(m.par){if(m.par.t<.3){m.par=null;m.parCd=Math.min(m.parCd,.8);fxMark(m,'parry');pop(m.x,m.y-80,'Parerat!','#ffe38a');addShake(4);if(m.D.sm>=1){applyPDeb('stun');abHitP(m,m.base*1.2)}return}fxMark(m,'block');pop(m.x,m.y-70,'Blockerat','#d9d9d9');return _hb.call(this,m,(+d)*.3,o)}
 if(Math.random()<(S.dodge||0)){fxMark(m,'dodge');pop(m.x,m.y-60,'Undvek','#bfe8ff');return}abStealthBreak(m,'damage');if(m.C.sh&&Math.random()<(S.block||0)){fxMark(m,'block');pop(m.x,m.y-70,'Blockerat','#d9d9d9');const _h1=m.hp,_r1=_hb.call(this,m,(+d)*.5,o);if(m.hp<_h1)m._cmbUntil=performance.now()+5000;return _r1}
 const _h2=m.hp,_r2=_hb.apply(this,arguments);if(m.hp<_h2)m._cmbUntil=performance.now()+5000;return _r2}}
// botten skjuter: undvik genom att röra dig eller rulla
function abShotTick(dt){for(const s of BSH){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;if(solid(s.x,s.y+10)){s.l=0;if(s.big)fxAdd({k:'boom',x:s.x,y:s.y,r:80,t:.4,m:.4})}
  if(s.l>0&&P.dead<=0&&Math.hypot(P.x-s.x,P.y-12-s.y)<(s.big?26:18)){s.l=0;const _hw=P.hp;hurtP(s.dmg);if(P.hp<_hw)for(const b of mobs)if(b.arb)b._cmbUntil=performance.now()+5000;if(s.big){fxAdd({k:'boom',x:s.x,y:s.y,r:80,t:.4,m:.4})}}}
 for(let i=BSH.length-1;i>=0;i--)if(BSH[i].l<=0)BSH.splice(i,1);if(!arIn())BSH.length=0}
// abHitP tar en multiplikator när den kommer från skott
{const _u=update;update=function(dt){_u.apply(this,arguments);try{abShotTick(dt||0)}catch(e){}}}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);try{for(const s of BSH){if(s.k==='pil'){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.strokeStyle='#d8c3a0';g.lineWidth=2;g.beginPath();g.moveTo(-14,0);g.lineTo(8,0);g.stroke();g.fillStyle='#ccc';g.beginPath();g.moveTo(11,0);g.lineTo(5,-3);g.lineTo(5,3);g.fill();g.restore()}
  else if(s.k==='glaiv'){g.save();g.translate(s.x,s.y);g.rotate(tm*20);g.strokeStyle='#7dff6a';g.shadowColor='#7dff6a';g.shadowBlur=12;g.lineWidth=3;g.beginPath();g.arc(0,0,10,0,4.5);g.stroke();g.restore()}
  else{const big=s.big;g.save();g.globalCompositeOperation='lighter';g.drawImage(spr(s.col),s.x-(big?34:20),s.y-(big?34:20),big?68:40,big?68:40);g.drawImage(spr('#ffffff'),s.x-(big?10:6),s.y-(big?10:6),big?20:12,big?20:12);g.restore()}}}catch(e){}}}
// figuren: rullning, block, sköld, snurr och attacker syns
{const _dm2=drawMob;drawMob=function(m,tm){if(m.ai&&m.stealth&&!m.dead)return; /* osynlig arenabot ritas inte alls för motståndaren */if(!m.ai)return _dm2.apply(this,arguments);const mv=Math.hypot(m.x-(m._px||m.x),m.y-(m._py||m.y))>.3;m._px=m.x;m._py=m.y;
 drawHero(m.x,m.y,m.cls,m.race,m.lk,m.face,mv?1:0,m.swing,m.spin,m.hit>0?1:0,m.dead?1:0,tm,m);
 if(m.cast){const k=1-m.cast.t/.7;g.save();g.fillStyle='#000a';g.fillRect(m.x-30,m.y+10,60,6);g.fillStyle='#ffcf6a';g.fillRect(m.x-29,m.y+11,58*Math.max(0,Math.min(1,k)),4);g.font='700 10px "Alegreya Sans",sans-serif';g.textAlign='center';g.fillStyle='#ffe0a0';g.fillText(m.cast.n,m.x,m.y+28);g.restore()}
 g.save();g.font='800 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(m.n,m.x,m.y-90);g.fillStyle='#ff8a6a';g.fillText(m.n,m.x,m.y-90);g.restore();hpBar(m.x,m.y-85,m.hp/m.mhp)}}
// den gamla enkla styrningen behövs inte längre


{const _tn=tgtName;tgtName=function(m){if(m&&m.arb&&m.n)return m.n;return _tn.apply(this,arguments)}}

/* =================== loren: filmmusik och kvinnlig berättarröst =================== */
LR.wait=0;LR.said=-1;LR.base=LORE.map(s=>s.d);
const lsTone=(t,f,du,o)=>aTone(t,f,du,Object.assign({bus:LR.bus},o));
const lsNoise=(t,du,o)=>aNoise(t,du,Object.assign({bus:LR.bus},o));
function lsPad(t,fs,du,v,type,lp){fs.forEach((f,i)=>{lsTone(t,f,du,{type:type||'sawtooth',v,a:Math.min(2.5,du*.35),sus:.65,lp:lp||1100,det:(i%2?7:-7),rv:.6});lsTone(t,f*1.003,du,{type:'triangle',v:v*.6,a:Math.min(2.5,du*.35),sus:.65,rv:.5})})}
function lsChoir(t,fs,du,v){fs.forEach(f=>{lsTone(t,f,du,{type:'sawtooth',v,a:1.2,sus:.7,lp:900,q:4,rv:.8});lsTone(t,f*2.01,du,{type:'sine',v:v*.5,a:1.4,sus:.7,rv:.8})})}
function lsHit(t,v){v=v||1;lsTone(t,72,1.8,{v:.45*v,f2:42,fd:.5,rv:.5});lsNoise(t,.6,{ft:'lowpass',f:500,f2:90,v:.35*v,rv:.4});lsNoise(t,.08,{f:2500,q:.6,v:.12*v})}
function lsRiser(t,du,v){lsNoise(t,du,{f:300,f2:5000,q:3,v:(v||1)*.09,a:du*.9,rv:.5})}
function lsWhoosh(t,v,attack=.3){lsNoise(t,.7,{f:300,f2:1400,q:1.5,v:(v||1)*.14,a:attack,rv:.3})}
function lsRoar(t){lsNoise(t,2,{ft:'lowpass',f:1100,f2:140,q:5,v:.45,a:.15,sus:.3,rv:.5});lsTone(t,58,2,{type:'sawtooth',v:.14,lp:320,a:.15,rv:.4});lsTone(t,87,1.8,{type:'sawtooth',v:.08,lp:420,a:.2})}
function lsBells(t,fs,gap){fs.forEach((f,i)=>{lsTone(t+i*gap,f,2.4,{v:.05,rv:.8});lsTone(t+i*gap,f*2.76,1.2,{v:.015,rv:.8})})}
const LSND=[
 t=>{lsPad(t,[73.4,110],10,.05,'sawtooth',300);lsTone(t+.5,1760,8,{v:.012,a:3,sus:.6,rv:.9});lsTone(t+.5,1764,8,{v:.012,a:3,sus:.6,rv:.9});lsWhoosh(t+1.2,.7);lsChoir(t+2,[293.7,440],7,.012)},
 t=>{lsPad(t,[146.8,185,220,293.7],9.5,.035,'triangle',1800);lsBells(t+1,[587.3,740,880,1174.7],.5);lsBells(t+4.5,[880,740,587.3],.6)},
 t=>{lsHit(t+.2,1.2);lsPad(t,[73.4,77.8,110,146.8],10,.05,'sawtooth',700);lsNoise(t,9,{ft:'lowpass',f:180,v:.18,a:1.5,sus:.6,rv:.3});lsHit(t+2.6,1);lsRiser(t+3,2.2);lsHit(t+5.2,1.4);lsChoir(t+5.2,[146.8,155.6,220],4,.02)},
 t=>{LR.wingAudioAt=t;lsPad(t,[73.4,87.3,110],10,.05,'sawtooth',600);for(const cue of loreWingCues)lsWhoosh(t+cue,.8,loreWingAttack);lsRoar(t+1.2);lsRoar(t+5.4)},
 t=>{lsPad(t,[98,123.5,146.8,196],10,.035,'triangle',1500);lsChoir(t+1,[392,493.9,587.3],8,.012);lsBells(t+2,[784,987.8,1174.7,1568],.45)},
 t=>{lsPad(t,[73.4,103.8,146.8],10,.05,'sawtooth',800);for(let k=0;k<9;k++){const d=.4+k*.6+Math.random()*.3;lsNoise(t+d,.12,{f:2200+Math.random()*2000,q:1,v:.12,rv:.4})}
  lsTone(t+2,2093,5,{v:.012,a:1,rv:.9});for(let k=0;k<20;k++)lsNoise(t+3+Math.random()*5,.03,{f:3000+Math.random()*2500,q:2,v:.05});lsRiser(t+5,3.2,1.2)},
 t=>{lsPad(t,[55,82.4,110],11,.05,'sawtooth',400);lsChoir(t+.5,[110,164.8,220],10,.018);for(let i=0;i<4;i++){lsHit(t+1+i*1.5,.8+i*.15);lsNoise(t+1+i*1.5,.8,{ft:'lowpass',f:2500,f2:600,v:.12,rv:.4})}},
 t=>{lsPad(t,[146.8,185,220],2.2,.04,'sawtooth',1400);lsPad(t+2,[116.5,146.8,174.6],1.6,.04,'sawtooth',1400);lsPad(t+3.5,[130.8,164.8,196],1.4,.045,'sawtooth',1600);lsRiser(t+2.8,2,1.3);
  lsHit(t+4.8,1.6);lsPad(t+4.8,[73.4,146.8,185,220,293.7],7,.06,'sawtooth',2200);lsChoir(t+4.8,[293.7,370,440],7,.02);lsBells(t+5,[1174.7,1480,1760],.25)}];
// berättarrösten: svensk kvinnoröst om enheten har en
let lsVoice=null;
function lsPickVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^sv/i.test(v.lang));const fem=/alva|hedvig|klara|sofie|astrid|elin|emma|maja|female|kvinna|google svenska|sv-se-standard-a|sv-se-wavenet-a/i;const nat=/natural|neural|online|google/i;lsVoice=vs.find(v=>nat.test(v.name)&&fem.test(v.name))||vs.find(v=>/google/i.test(v.name))||null}catch(e){lsVoice=null}return lsVoice}
try{if(window.speechSynthesis){lsPickVoice();speechSynthesis.addEventListener('voiceschanged',lsPickVoice)}}catch(e){}
function lsSpeak(text){LR.spDone=1;if(!window.speechSynthesis||!(SETG.sfx||SETG.mus))return 0;const v=lsVoice||lsPickVoice();try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='sv-SE';if(v)u.voice=v;u.rate=.9;u.pitch=1.08;u.volume=1;LR.spDone=0;u.onend=u.onerror=()=>{LR.spDone=1};speechSynthesis.speak(u);return 1}catch(e){LR.spDone=1;return 0}}
function lsStart(){LR.wait=0;LR.i=0;LR.t=0;LR.said=-1;try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();auInit();if(!LR.bus||LR.bus.context!==AC){LR.bus=AC.createGain();LR.bus.connect(AUD.m)}LR.bus.gain.cancelScheduledValues(AC.currentTime);LR.bus.gain.setValueAtTime(2.6,AC.currentTime)}catch(e){}}
{const _ls=loreShow;loreShow=function(){_ls.apply(this,arguments);LORE.forEach((s,i)=>s.d=LR.base[i]);LR.said=-1;const act=navigator.userActivation&&navigator.userActivation.isActive;LR.wait=act?0:1;if(!LR.wait)lsStart();
 if(LR.el){LR.el.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;if(LR.wait){e.stopImmediatePropagation();return}try{speechSynthesis.cancel()}catch(e2){}LR.spDone=1},true);LR.el.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')return;if(LR.wait){e.stopImmediatePropagation();auUnlock();lsStart()}},true)}}}
{const _le=loreEnd;loreEnd=function(){try{speechSynthesis.cancel()}catch(e){}try{if(LR.bus&&AC){LR.bus.gain.cancelScheduledValues(AC.currentTime);LR.bus.gain.setValueAtTime(LR.bus.gain.value,AC.currentTime);LR.bus.gain.linearRampToValueAtTime(0,AC.currentTime+1.2)}}catch(e){}LR.wait=0;return _le.apply(this,arguments)}}
{const _lf=loreFrame;loreFrame=function(now){if(!LR.on)return;
 if(LR.wait){const cv=LR.cv,dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}const c=LR.cx,tm=now/1000;c.setTransform(dpr,0,0,dpr,0,0);
  lSky(c,w,h,'#05040c','#0d0820','#120a18');lStars(c,w,h,tm,1);lGlow(c,w/2,h*.62,Math.min(w,h)*.5,'rgba(150,60,255,.35)',.7+.3*Math.sin(tm*1.5));
  const fs=Math.max(30,Math.min(78,w/10));c.textAlign='center';c.textBaseline='middle';c.font='800 '+fs+'px Cinzel,serif';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=18;c.fillStyle='#f6dca0';c.fillText('MÖRKERVALV',w/2,h*.4);c.shadowBlur=0;
  c.globalAlpha=.55+.45*Math.sin(tm*3);c.font='700 '+Math.max(14,fs*.28)+'px "Alegreya Sans",sans-serif';c.fillStyle='#fff1d8';c.fillText('Tryck för att börja',w/2,h*.4+fs*.9);c.globalAlpha=.6;c.font='600 '+Math.max(11,fs*.18)+'px "Alegreya Sans",sans-serif';c.fillText(lsVoice?'🔊 Med ljud och berättarröst':'🔊 Med ljud',w/2,h*.4+fs*1.45);c.globalAlpha=1;
  LR.last=now;requestAnimationFrame(loreFrame);return}
 // ny scen: musik och röst
 if(LR.said!==LR.i&&LORE[LR.i]){if(AC&&AC.state!=='running'){try{AC.resume()}catch(e){}if(LR.t>1.5)LR.said=LR.i;else return _lf.apply(this,arguments)}LR.said=LR.i;const S=LORE[LR.i];try{if(AC?.state==='running'&&LR.bus)LSND[LR.i](AC.currentTime+.05)}catch(e){}const txt=S.t.join(' ');if(lsSpeak(txt))S.d=Math.max(LR.base[LR.i],txt.length/12.5+1.6)}
 // vänta in rösten innan scenen tonar ut
 const S=LORE[LR.i];if(S&&!LR.spDone&&LR.t>S.d-1.1&&LR.t<S.d+12)LR.t=S.d-1.1;
 return _lf.apply(this,arguments)}}

/* loren: inspelad berättarröst (en fil per scen) */
const LVA=[];let lvCur=null;
function lvLoad(){if(LVA.length)return;for(let i=0;i<8;i++){const a=new Audio('lore/'+(i+1)+'.mp3?v='+BUILD);a.preload='auto';LVA.push(a)}}
function lvDuck(on){try{if(!LR.bus||!AC)return;const g=LR.bus.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(on?1.15:2.6,t+.4)}catch(e){}}
function lvStop(){if(lvCur){try{lvCur.pause()}catch(e){}lvCur=null}lvDuck(false)}
lsVoice=lsVoice||{name:'inspelad'};
lsSpeak=function(){lvStop();LR.spDone=1;if(!(SETG.sfx||SETG.mus))return 0;const a=LVA[LR.i];if(!a)return 0;try{a.currentTime=0;a.volume=1;LR.spDone=0;lvCur=a;a.onended=()=>{if(lvCur===a){LR.spDone=1;lvCur=null;lvDuck(false)}};const p=a.play();if(p&&p.catch)p.catch(()=>{LR.spDone=1;lvCur=null;lvDuck(false)});lvDuck(true);if(a.duration&&isFinite(a.duration))setTimeout(()=>{const S=LORE[LR.i];if(S)S.d=Math.max(S.d,a.duration+1.3)},0);return 1}catch(e){LR.spDone=1;return 0}};
{const _st=lsStart;lsStart=function(){lvLoad();return _st.apply(this,arguments)}}
{const _ls2=loreShow;loreShow=function(){lvLoad();_ls2.apply(this,arguments);if(LR.el)LR.el.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON'||LR.wait)return;lvStop();LR.spDone=1},true)}}
{const _le2=loreEnd;loreEnd=function(){lvStop();return _le2.apply(this,arguments)}}


// botten får samma utrustning som spelaren: utseende, liv, skada och rustning
function abGearLook(){const o=Object.assign({},LKF||{});for(const k of ['mo','pe','em','cp','st','sk','rl','ti','gx','gt','nw','tau','pa','ds','bf','pb','hj','dj','kz','ins','ro','ml','fo','wg','au','ws','wt','sh'])delete o[k];return o}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&m.ai&&!(o&&o.dot)&&!(d instanceof Number))return _hm.call(this,m,(+d)*(1-S.def/(S.def+60)),o);if(m&&m.ai&&d instanceof Number&&!(o&&o.dot)){const n=new Number((+d)*(1-S.def/(S.def+60)));n.rk=d.rk;return _hm.call(this,m,n,o)}return _hm.apply(this,arguments)}}

/* loren: rösten spelas via ljudmotorn så den fungerar och synkar även på mobil */
const LVF=[],LVB=[];let lvSrc=null,lvPend=-1;
function lvFetch(){if(LVF.length)return;for(let i=0;i<8;i++)LVF.push(fetch('lore/'+(i+1)+'.mp3?v='+BUILD).then(r=>r.arrayBuffer()).catch(()=>null))}
function lvDecode(){if(!AC)return;for(let i=0;i<8;i++){if(LVB[i])continue;LVB[i]=LVF[i].then(ab=>ab?new Promise((ok)=>{try{const p=AC.decodeAudioData(ab.slice(0),b=>ok(b),()=>ok(null));if(p&&p.then)p.then(ok,()=>ok(null))}catch(e){ok(null)}}):null)}}
function lvStop2(){if(lvSrc){try{lvSrc.onended=null;lvSrc.stop()}catch(e){}lvSrc=null}lvPend=-1;lvDuck(false)}
function lvPlayBuf(i,buf){if(!LR.on||LR.i!==i||!buf){LR.spDone=1;return}lvStop2();try{if(!LR.vg||LR.vg.context!==AC){LR.vg=AC.createGain();LR.vg.gain.value=1.1;LR.vg.connect(AUD.m)}const s=AC.createBufferSource();s.buffer=buf;s.connect(LR.vg);s.onended=()=>{if(lvSrc===s){lvSrc=null;LR.spDone=1;lvDuck(false)}};s.start();lvSrc=s;LR.spDone=0;lvDuck(true);const S=LORE[i];if(S)S.d=Math.max(LR.base[i],buf.duration+1.3)}catch(e){LR.spDone=1}}
lsSpeak=function(){lvStop2();LR.spDone=1;if(!(SETG.sfx||SETG.mus)||!AC||!LVB.length)return 0;const i=LR.i;LR.spDone=0;lvPend=i;const t0=performance.now();
 LVB[i].then(buf=>{if(lvPend!==i)return;lvPend=-1;lvPlayBuf(i,buf)});setTimeout(()=>{if(lvPend===i){lvPend=-1;LR.spDone=1}},4000);return 1};
{const _st2=lsStart;lsStart=function(){const r=_st2.apply(this,arguments);try{lvFetch();lvDecode()}catch(e){}return r}}
{const _ls3=loreShow;loreShow=function(){lvFetch();_ls3.apply(this,arguments);if(LR.el)LR.el.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON'||LR.wait)return;lvStop2();LR.spDone=1},true)}}
{const _le3=loreEnd;loreEnd=function(){lvStop2();return _le3.apply(this,arguments)}}
// vänta in rösten även medan den laddas, så bild och röst följs åt
{const _lf2=loreFrame;loreFrame=function(now){if(LR.on&&!LR.wait&&lvPend===LR.i&&LR.said===LR.i&&LR.t>.3){LR.t=.3}return _lf2.apply(this,arguments)}}


/* ljudet låses upp på riktigt även på iPhone: click/touchend i stället för bara pointerdown */
function auUnlock(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running'&&AC.resume)AC.resume();const b=AC.createBuffer(1,1,22050),s2=AC.createBufferSource();s2.buffer=b;s2.connect(AC.destination);s2.start(0);auInit();auVol()}catch(e){}}
for(const ev of ['touchend','click','keydown'])addEventListener(ev,()=>{if(!AC||AC.state!=='running')auUnlock()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{try{if(!document.hidden&&AC&&AC.state!=='running')AC.resume()}catch(e){}});

/* =================== ny huvudberättelse: från Kronstad genom alla zoner till Nidhögg =================== */
STORY.length=0;STORY.push(
 {n:'Kallelsen',txt:'Ilvara: Välkommen till Kronstad, hjälte. Sigillen över Valvet har spruckit och mörkret sipprar upp. Börja i Glödängarna söder om staden.',ty:'zone',z:'aska',c:1},
 {n:'Askans plåga',txt:'Ilvara: Glödängarna kryllar av vandöda. Rensa ängarna, döda 10 monster där.',ty:'killz',z:'aska',c:10},
 {n:'Härdad i elden',txt:'Ilvara: Du lär dig snabbt. Bli starkare innan du går djupare. Nå nivå 6.',ty:'lvl',c:6},
 {n:'Djupet kallar',txt:'Ilvara: Under Glödängarna ligger Valvets djup. Gå ner och besegra Gravkungen på tredje våningen.',ty:'dung',c:1},
 {n:'Kylan i norr',txt:'Ilvara: Gravkungen var bara en väktare. Spejarna säger att en onaturlig kyla sprider sig från Rimdalen. Res dit.',ty:'zone',z:'frost',c:1},
 {n:'Vargarnas vinter',txt:'Ilvara: Frostvargarna har blivit galna av kylan. Döda 12 frostvargar.',ty:'kill',t:4,c:12},
 {n:'Isens prövning',txt:'Ilvara: Kylan kommer från något djupare. Samla styrka, nå nivå 15.',ty:'lvl',c:15},
 {n:'Brandgapet',txt:'Ilvara: Demoner kryper ur jordens sår i Brandgapet. Res dit.',ty:'zone',z:'helv',c:1},
 {n:'Askans väktare',txt:'Ilvara: Demonerna bär Valvets märke. Döda 15 demoner.',ty:'kill',t:3,c:15},
 {n:'Eldens lärdom',txt:'Ilvara: Du har stått emot elden. Nå nivå 26 innan du går vidare.',ty:'lvl',c:26},
 {n:'Dimmyren',txt:'Ilvara: Häxan Murk i Dimmyren vet var sigillen bröts. Res till träsket.',ty:'zone',z:'trask',c:1},
 {n:'Träskets hemlighet',txt:'Ilvara: Murk talar bara med den som visat sig värdig. Döda 15 varelser i Dimmyren.',ty:'killz',z:'trask',c:15},
 {n:'Murks pris',txt:'Ilvara: Murk vill ha ett troféhuvud. Fäll en sällsynt fiende.',ty:'rare',c:1},
 {n:'Sanden minns',txt:'Ilvara: Murk berättade om ruinerna av den gamla världen i Sandhavet. Res dit och döda 15 skorpioner som vaktar dem.',ty:'kill',t:7,c:15},
 {n:'Den gamla världen',txt:'Ilvara: I sanden finns de gamla kungarnas spår. Bli starkare, nå nivå 44.',ty:'lvl',c:44},
 {n:'Djupvikens ruiner',txt:'Ilvara: De gamla kungarnas hamn sjönk i Djupviken. Res dit och döda 15 drunknade.',ty:'kill',t:8,c:15},
 {n:'Havets ekon',txt:'Ilvara: De drunknade viskar om en drake. Nå nivå 52.',ty:'lvl',c:52},
 {n:'Mot himlen',txt:'Ilvara: Bara en väg upp återstår. Res till Molntopparna och döda 15 stormörnar.',ty:'kill',t:9,c:15},
 {n:'Eldfjället',txt:'Ilvara: Från topparna såg du röken. Eldfjället vaknar. Res dit och döda 15 varelser.',ty:'killz',z:'vulkan',c:15},
 {n:'Isborgen',txt:'Ilvara: Isdrottningen samlar sina väktare i Isborgen. Res dit och döda 15 varelser.',ty:'killz',z:'borg',c:15},
 {n:'Ärkedemonen',txt:'Ilvara: Nu vet vi vem som bröt sigillen. Samla dina vänner och fäll Ärkedemonen i hans sal.',ty:'raid',c:1},
 {n:'Världsrotens gnagare',txt:'Ilvara: Med Ärkedemonen fallen vaknar den sista väktaren. Nidhögg har lämnat porten. Fäll draken.',ty:'drake',c:1,ret:1},
 {n:'Epilog',txt:'Ilvara: Nidhögg är fälld och sigillen håller igen, för den här gången. Ditt namn sjungs av barden i hela Kronstad. Tack, hjälte.',ty:'done',c:0});
// Nidhögg räknas
{const _dr=drReward;drReward=function(){const r=_dr.apply(this,arguments);try{storyProg('drake')}catch(e){}return r}}
// kapitlen går vidare av sig själva ute i världen, bara början och slutet görs hos Ilvara
/* v209: kapitel-cinematicen spelas inte längre upp automatiskt (den pausade spelet vid zonbesök).
   I stället en kort toast — texten läses i Berättelsen-fliken (PANELS.story) och cinematicen kan
   spelas därifrån en gång per kapitel via playStoryCin (hero.cinSeen). */
function storyAdvance(){const lv=hero.lvl;gainXp(need(Math.min(59,lv))*.4);hero.gold+=lv*40;bagAdd(mkItem(lv,.4,hero.cls));hero.story++;hero.sb=0;dirty=1;msg('Kapitel klart! +'+lv*40+' guld');try{snd('lvl')}catch(e){}
 const n=STORY[hero.story];if(n){msg('Ny berättelse: '+n.n+' — läs under Berättelsen');setTimeout(()=>{try{storyProg('check')}catch(e){}},50)}}
{const _sp=storyProg;storyProg=function(ev,m){const s0=STORY[hero.story];if(s0&&s0.ty==='drake'&&ev==='drake'){hero.sb=1;msg('Berättelsen: gå tillbaka till Ilvara i Kronstad');dirty=1;return}
 _sp.apply(this,arguments);const s=STORY[hero.story];if(s&&s.ty!=='done'&&!s.ret&&hero.sb>=s.c)storyAdvance()}}
// nivåkapitel och zonkapitel kontrolleras även när man går in i en zon eller går upp i nivå
{const _tr=travel;travel=function(){const r=_tr.apply(this,arguments);try{storyProg('zone')}catch(e){}return r}}
// alla börjar om med den nya berättelsen en gång
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h){if(!h.sv2){n.story=0;n.sb=0;n.sv2=1;n.svNew=1}else n.sv2=1}return n}}
{const _bg=begin;begin=function(h){const r=_bg.apply(this,arguments);try{if(h&&!h.sv2){h.sv2=1;h.story=0;h.sb=0}if(h&&h.svNew){delete h.svNew;setTimeout(()=>msg('Berättelsen har skrivits om! Börja om hos Ilvara i Kronstad och följ den genom alla zoner till Nidhögg.'),3500)}setTimeout(()=>{try{storyProg('check')}catch(e){}},1500)}catch(e){}return r}}

/* =================== Urskogens hjärta: 5-mannadungeon, labyrint med skogens djur och fem bossar =================== */
const UT0=MT.length;MT.push(
 {n:'Skogsvarg',col:'#6f6e72',hp:40,dmg:10,sp:135,r:15,xp:26,deb:['slow',.12],beast:1},
 {n:'Urbjörn',col:'#5a3a22',hp:95,dmg:16,sp:72,r:22,xp:42,beast:1},
 {n:'Kronhjort',col:'#a8784a',hp:52,dmg:12,sp:125,r:17,xp:30,beast:1},
 {n:'Jätteälg',col:'#4a3626',hp:115,dmg:18,sp:78,r:24,xp:46,beast:1},
 {n:'Stormkorp',col:'#24242e',hp:34,dmg:11,sp:150,r:13,xp:28,beast:1});
const UW=UT0,UB=UT0+1,UH=UT0+2,UA=UT0+3,UK=UT0+4;
Object.assign(ZN,{urskog:'Urskogens hjärta'});ZLV.urskog=[30,60];PCOL.urskog='#7ad06a';WINST.urskog='Urskogens hjärta';
PAL.urskog={f:['#1f2c18','#22301a','#1d2916','#24331c'],w:['#173a1c','#153418','#1a401f','#16381b'],top:'#2f6a34',face:'#0c1a0e',fog:.86};DECOR.urskog='gran';
const UBOSS=[{n:'Gråfäll, flockens alfa',t:UW,sc:1.7},{n:'Ursa den vilda',t:UB,sc:1.5},{n:'Silverhorn',t:UH,sc:1.7},{n:'Mossbrand, älgkungen',t:UA,sc:1.6},{n:'Svartvinge, korpdrottningen',t:UK,sc:2.4}];
GEN11.urskog=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=9,S6=6;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 const ox=cx=>2+cx*S6,oy=cy=>2+cy*S6;const vis=new Set(),E=new Map(),key=(x,y)=>x+','+y,nb=(a,b)=>{(E.get(a)||E.set(a,[]).get(a)).push(b);(E.get(b)||E.set(b,[]).get(b)).push(a)};
 // labyrint med djupet först
 const st=[[0,0]];vis.add('0,0');while(st.length){const [x,y]=st[st.length-1];const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<C&&!vis.has(key(a,b)));if(!opts.length){st.pop();continue}const [a,b]=opts[(R()*opts.length)|0];vis.add(key(a,b));nb(key(x,y),key(a,b));st.push([a,b])}
 for(let cy=0;cy<C;cy++)for(let cx=0;cx<C;cx++){for(let y=1;y<=4;y++)for(let x=1;x<=4;x++)set(ox(cx)+x,oy(cy)+y);for(const k of E.get(key(cx,cy))||[]){const [a,b]=k.split(',').map(Number);if(a===cx+1)for(let y=2;y<=3;y++)for(let x=5;x<=6;x++)set(ox(cx)+x,oy(cy)+y);if(b===cy+1)for(let x=2;x<=3;x++)for(let y=5;y<=6;y++)set(ox(cx)+x,oy(cy)+y)}}
 // vägen från A till B
 const prev=new Map([['0,0',null]]),q=['0,0'];while(q.length){const c=q.shift();for(const n2 of E.get(c)||[])if(!prev.has(n2)){prev.set(n2,c);q.push(n2)}}
 const path=[];let c=key(C-1,C-1);while(c){path.unshift(c);c=prev.get(c)}const onPath=new Set(path);
 const ctr=k=>{const [a,b]=k.split(',').map(Number);return[(ox(a)+3)*T,(oy(b)+3)*T]};
 Z.urPath=path.map(ctr);
 const bossAt=[1,2,3,4,5].map(i=>Math.min(path.length-1,Math.round(path.length*i/5.2)));bossAt[4]=path.length-1;
 bossAt.forEach((pi,i)=>{const [a,b]=path[pi].split(',').map(Number);const cx2=ox(a)+3,cy2=oy(b)+3;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=4.2){const tx=cx2+x,ty=cy2+y;const ca=Math.floor((tx-2)/S6),cb=Math.floor((ty-2)/S6);if(ca===a&&cb===b||Math.hypot(x,y)<3)set(tx,ty)}
  const [px,py]=ctr(path[pi]);const B=UBOSS[i];Z.camps.push({id:'urs:boss'+(i+1),x:px,y:py,t:B.t,boss:true,rare:B.n,ub:i+1})});
 const bossSet=new Set(bossAt.map(i=>path[i]));
 // flockar: varje del av vägen har sina djur, med patruller mellan rummen
 let n=0;const sec=k=>{const i=path.indexOf(k);if(i<0)return 2;return bossAt.findIndex(b=>i<=b)};
 const packs=[[UW,UW,UK],[UW,UB,UW],[UH,UK,UH],[UA,UK,UH],[UK,UW,UA]];
 for(const k of E.keys()){if(k==='0,0'||bossSet.has(k))continue;const [px,py]=ctr(k);const s=Math.max(0,sec(k));const types=packs[Math.min(4,s)];if(R()>(onPath.has(k)?.7:.45))continue;const cnt=onPath.has(k)?2+((R()*2)|0):1+((R()*2)|0);
  const nbs=E.get(k)||[];const pat=R()<.3&&nbs.length?ctr(nbs[(R()*nbs.length)|0]):null;
  for(let j=0;j<cnt;j++){const a=j/cnt*6.283;Z.camps.push({id:'urs:boss:m'+(n++),x:px+Math.cos(a)*36,y:py+Math.sin(a)*30,t:types[(R()*types.length)|0],pat:j===0?pat:null,grp:k})}}
 // ingång A och utgång B
 const [ax,ay]=ctr('0,0'),[bx,by]=ctr(path[path.length-1]);Z.sx=ax;Z.sy=ay+20;Z.portals=[{x:ax-60,y:ay-40,to:'trask'}];Z.urExit={x:bx+70,y:by+40};
 Z.labels.push({x:ax,y:ay-80,t:'A · Urskogens port'},{x:bx,y:by-110,t:'B · Korpdrottningens krona'});
 for(const k of E.keys()){const [px,py]=ctr(k);if(R()<.6)Z.torches.push({x:px+(R()<.5?-1:1)*1.6*T,y:py-1.6*T,post:1})}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(M[y*N+x]===1&&R()<.06&&(M[y*N+x+1]===0||M[(y+1)*N+x]===0))Z.decor.push({x:(x+.5)*T,y:(y+.9)*T,k:'gran',s:.8+R()*.5,ph:R()*6})};
// rätt nivå på djuren: minst 35, och lika högt som den starkaste i gruppen
{const _ct=campTick;campTick=function(){if(Z&&Z.z==='urskog'){let L=hero.lvl;if(P.party)for(const m of P.party.mem){const q=peers.get(m.p);if(q&&q.l)L=Math.max(L,q.l|0)}L=Math.max(35,Math.min(60,L+1));for(const c of Z.camps)c.lv=c.ub?L+2:L}return _ct.apply(this,arguments)}}
// när djuren dyker upp: eliter, roller och bossar
function urInit(m){m.vm=1;m.urInit=1;const c=Z.camps.find(x=>x.id===m.cid);if(!c)return;
 if(c.ub){const B=UBOSS[c.ub-1];m.ub=c.ub;m.bn=B.n;m.name=B.n.split(',')[0];m.bsc=B.sc;m.r=Math.round(MT[m.t].r*B.sc);m.mhp*=2.2;m.hp=Math.min(m.hp,m.mhp);m.dmg=vdDmg(m.lv,m.t)*1.5;m.mt={};m.aggro=0;m.el=1}
 else{m.el=1;m.mhp*=3.2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,m.t);m.pat=c.pat;m.grp=c.grp;if(m.t===UK){m.ranged=1;m.cast=2+Math.random()*2}}
 m.xp=Math.round(m.xp*(m.ub?6:2.5));m.hx=c.x;m.hy=c.y}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!Z||!vdz(Z.z))return;try{if(Z.z==='urskog')for(const m of mobs)if(!m.urInit&&(m.cid&&String(m.cid).startsWith('urs:')||m.urAdd))urInit(m);urTick(dt||0)}catch(e){}}}
// markeringar på marken: gå ur dem
const UTG=[];
function urTel(o){UTG.push(Object.assign({t:o.m||1.4},o))}
function urInside(o,x,y){if(o.k==='circle')return Math.hypot(x-o.x,(y-o.y)/.62)<o.r;if(o.k==='ring')return Math.hypot(x-o.x,(y-o.y)/.62)<o.r;if(o.k==='line'){const dx=Math.cos(o.a),dy=Math.sin(o.a),rx=x-o.x,ry=y-o.y,al=rx*dx+ry*dy,pe=Math.abs(-rx*dy+ry*dx);return al>0&&al<o.len&&pe<o.w}
 if(o.k==='cone'){const d=Math.hypot(x-o.x,y-o.y);if(d>o.r)return false;let da=Math.atan2(y-o.y,x-o.x)-o.a;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<o.sp}return false}
function urTick(dt){for(const o of UTG){o.t-=dt;if(o.t<=0&&!o.done){o.done=1;if(P.dead<=0&&urInside(o,P.x,P.y)&&(!o.dmg||losClear(o.x,o.y,P.x,P.y))){hurtP(o.dmg);if(o.deb)fxTaggedDebuff(o.deb,o.fxTag)}fxAdd({k:'boom',x:o.k==='line'?o.x+Math.cos(o.a)*o.len/2:o.x,y:o.k==='line'?o.y+Math.sin(o.a)*o.len/2:o.y,r:o.r||60,t:.35,m:.35});if(o.cb)try{o.cb()}catch(e){}}}
 for(let i=UTG.length-1;i>=0;i--)if(UTG[i].done)UTG.splice(i,1)}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);if(!Z||!vdz(Z.z))return;try{for(const o of UTG){const k=1-o.t/(o.m||1.4);g.save();g.fillStyle=telFill(.14+.16*k);g.strokeStyle=telStroke();g.lineWidth=2;
  if(o.k==='circle'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.ellipse(o.x,o.y,o.r*k,o.r*.62*k,0,0,7);g.fill()}
  else if(o.k==='ring'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.strokeStyle='rgba(255,200,120,.9)';g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r*k,o.r*.62*k,0,0,7);g.stroke()}
  else if(o.k==='line'){g.translate(o.x,o.y);g.rotate(o.a);g.fillRect(0,-o.w,o.len,o.w*2);g.strokeRect(0,-o.w,o.len,o.w*2);g.fillStyle=telFill(.35);g.fillRect(0,-o.w,o.len*k,o.w*2)}
  else if(o.k==='cone'){g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r*k,o.a-o.sp,o.a+o.sp);g.closePath();g.fill()}
  else if(o.k==='glade'){g.fillStyle='rgba(120,255,140,.18)';g.strokeStyle='rgba(150,255,160,.8)';g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke()}
  g.restore()}
 if(Z.urExit&&!mobs.some(m=>m.ub===5&&!m.dead)&&Z.cs['urs:boss5']&&Z.cs['urs:boss5'].dead>Date.now()){const e=Z.urExit;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(e.x,e.y-30,0,e.x,e.y-30,60);gl.addColorStop(0,'rgba(160,255,150,.8)');gl.addColorStop(1,'rgba(60,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(e.x,e.y-30,60,0,7);g.fill();g.restore()}}catch(e){}}}
// utgången öppnas när korpdrottningen är fälld
{const _u2=update;update=function(dt){_u2.apply(this,arguments);try{if(Z&&Z.z==='urskog'&&Z.urExit&&Z.cs['urs:boss5']&&Z.cs['urs:boss5'].dead>Date.now()&&Math.hypot(P.x-Z.urExit.x,P.y-Z.urExit.y+30)<40&&portalCd<=0){msg('Du har tagit dig igenom Urskogens hjärta!');travel('trask')}}catch(e){}}}
// djurens beteende: står still tills man slår dem eller går nära, patrullerar, flockar, distansdjur
function urLos(a,b){const n=10;for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(solid(x,y))return false}return true}
function urAggro(m){if(m.aggro)return;m.aggro=1;for(const o of mobs)if(o!==m&&o.vm&&!o.dead&&!o.aggro&&Math.hypot(o.x-m.x,o.y-m.y)<200&&urLos(o,m)){o.aggro=1}}
{const _ai=mobAI;mobAI=function(m,dt){if(!m||!m.vm||m.ai)return _ai.apply(this,arguments);
 const d=Math.hypot(P.x-m.x,P.y-m.y);if(!m.aggro){m.acd-=dt;m.hit-=dt;m.lunge-=dt;for(const k in m.db){const e=m.db[k];e.t-=dt;if(e.t<=0)delete m.db[k]}if(P.dead<=0&&d<(P.stealth?67:(m.ub?150:125))&&urLos(m,P))urAggro(m);
  else{if(m.pat){m.pp=m.pp||0;const tx=m.pp?m.pat[0]:m.hx,ty=m.pp?m.pat[1]:m.hy,dd=Math.hypot(tx-m.x,ty-m.y);if(dd<8)m.pp=1-m.pp;else mobPathStep(m,tx,ty,m.sp*.35,dt)}return}}
 if(P.dead>0){m.aggro=0;return _ai.apply(this,arguments)}
 if(m.flyT>0){m.flyT-=dt;return}
 if(m.ranged&&!(m.db.stun||m.db.freeze)){m.acd-=dt;m.hit-=dt;m.lunge-=dt;for(const k in m.db){const e=m.db[k];e.t-=dt;if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;hitMob(m,e.dps*.5,{dot:1,nocrit:1,noMeter:e.src==='bot'?1:0});if(m.dead)return}}if(e.t<=0)delete m.db[k]}
  const want=240;if(d<want-50)move(m,-(P.x-m.x)/d*m.sp*.8*dt,-(P.y-m.y)/d*m.sp*.8*dt,1);else if(d>want+80)mobPathStep(m,P.x,P.y,m.sp,dt);
  m.cast-=dt;if(m.cast<=0){m.cast=3.2+Math.random()*1.2;m.lunge=.3;urTel({k:'circle',x:P.x,y:P.y,r:70,m:1.3,dmg:m.dmg*1.5})}return}
 _ai.apply(this,arguments);if(m.ub&&!m.dead)urBoss(m,dt,d)}}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&m.vm){if(m.flyT>0){pop(m.x,m.y-80,'Utom räckhåll','#c8c8d8');return}urAggro(m)}return _hm.apply(this,arguments)}}
// bossarnas mekaniker
function urAdd(t,x,y,lvm){const m=mkMobFrom(t,Math.max(35,hero.lvl),x,y,{});m.urAdd=1;m.vm=1;m.aggro=1;m.el=1;m.mhp*=2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,t);m.xp=0;m.rewarded=1;if(t===UK){m.ranged=1;m.cast=1.5}mobs.push(m);return m}
function urCD(m,k,cd,first){if(m.mt[k]==null)m.mt[k]=first!=null?first:cd;return m.mt[k]<=0?(m.mt[k]=cd,true):false}
function urBoss(m,dt,d){for(const k in m.mt)m.mt[k]-=dt;const f=m.hp/m.mhp,a=Math.atan2(P.y-m.y,P.x-m.x),say=(t,c)=>{try{faSay(t)}catch(e){}return pop(m.x,m.y-m.r*2-40,t,c||'#ff8a5a')};
 if(m.ub===1){// Gråfäll: ylande flock, strupgrepp, raseri
  if(urCD(m,'yl',16,6)){say('Ylande!');for(let i=0;i<2;i++){const aa=Math.random()*6.28;urAdd(UW,m.x+Math.cos(aa)*120,m.y+Math.sin(aa)*80)}}
  if(d<90&&losClear(m.x,m.y,P.x,P.y)&&urCD(m,'sg',9,4)){say('Strupgrepp');applyPDeb('poison');hurtP(m.dmg*.8)}
  if(f<.3&&!m.rage){m.rage=1;m.dmg*=1.3;m.sp*=1.25;say('Flockens raseri!','#ff3a3a')}}
 else if(m.ub===2){// Ursa: jordskalv runt sig, rusning i en linje
  if(urCD(m,'js',11,5)){say('Jordskalv!');urTel({k:'ring',x:m.x,y:m.y,r:170,m:1.6,dmg:m.dmg*2,deb:'stun'})}
  if(urCD(m,'ru',15,9)){say('Rusning!');const ln=Math.min(420,d+120),aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:ln,w:30,m:1.2,dmg:m.dmg*1.8,cb:()=>{const nx=m.x+Math.cos(aa)*ln*.9,ny=m.y+Math.sin(aa)*ln*.9;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}}
 else if(m.ub===3){// Silverhorn: hornstöt och läkande gläntor som spelarna måste ta
  if(urCD(m,'hs',9,4)){say('Hornstöt!');const aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:360,w:26,m:1.1,dmg:m.dmg*1.9,cb:()=>{const nx=m.x+Math.cos(aa)*300,ny=m.y+Math.sin(aa)*300;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}
  if(urCD(m,'gl',20,10)){say('Skogens källa','#7dff9a');m.glades=[];for(let i=0;i<2;i++){const aa=Math.random()*6.28;const gl={k:'glade',x:m.hx+Math.cos(aa)*150,y:m.hy+Math.sin(aa)*100,r:60,t:9,m:9,dmg:0};UTG.push(gl);m.glades.push(gl)}msg('Ställ dig i de gröna gläntorna så Silverhorn inte kan läka sig!')}
  if(m.glades)for(const gl of m.glades)if(!gl.done&&!urInside(gl,P.x,P.y)){m.hp=Math.min(m.mhp,m.hp+m.mhp*.012*dt)}}
 else if(m.ub===4){// Mossbrand: trampstorm framåt, fallande träd, rötter
  if(urCD(m,'tr',7,3)){say('Trampstorm!');urTel({k:'cone',x:m.x,y:m.y,a,r:230,sp:.75,m:1.2,dmg:m.dmg*2})}
  if(urCD(m,'ft',12,7)){say('Fallande träd!');for(let i=0;i<4;i++)urTel({k:'circle',x:P.x+(Math.random()-.5)*220,y:P.y+(Math.random()-.5)*140,r:58,m:1.6,dmg:m.dmg*2.2})}
  if(f<.5&&urCD(m,'ro',14,0)){say('Rötter!','#9be07a');fxTaggedDebuff('freeze','root')}}
 else if(m.ub===5){// Svartvinge: fjäderstorm, dykattack, korpar, flyger upp vid halva livet
  if(urCD(m,'fs',8,4)){say('Fjäderstorm!');for(let i=0;i<6;i++){const aa=i/6*6.28;urTel({k:'circle',x:P.x+Math.cos(aa)*110,y:P.y+Math.sin(aa)*70,r:50,m:1.4,dmg:m.dmg*1.4})}urTel({k:'circle',x:P.x,y:P.y,r:50,m:1.6,dmg:m.dmg*1.4})}
  if(urCD(m,'dy',16,9)){say('Dykattack!');urTel({k:'line',x:m.x,y:m.y,a,len:480,w:32,m:1.4,dmg:m.dmg*2.4})}
  if(urCD(m,'ko',22,12)){say('Korparna!');for(let i=0;i<3;i++){const aa=Math.random()*6.28;urAdd(UK,m.x+Math.cos(aa)*140,m.y+Math.sin(aa)*90)}}
  if(f<.5&&!m.flew){m.flew=1;m.flyT=8;say('Svartvinge lyfter!','#c8b8ff');for(let k=0;k<6;k++)setTimeout(()=>{if(Z&&Z.z==='urskog'&&P.dead<=0)for(let i=0;i<3;i++)urTel({k:'circle',x:P.x+(Math.random()-.5)*240,y:P.y+(Math.random()-.5)*160,r:55,m:1.3,dmg:m.dmg*1.6})},k*1300)}}}
// djuren ritas
/* Urskogens djur i 18 vinklar (Robin 2026-12-15, familj 2): samma projektion
   som drawMob18 i js/5-grafik.js — blickriktningen kvantiseras till 20°-steg,
   delar projiceras i (lon framåt, lat sidled, h höjd) med markkompression
   0,45 och djupsorteras: bortre ben/öra/horn/vinge bakom kroppen, nära
   framför. Täcker även dungeon-look UW/UB/UH/bird och de 5 bossarna
   (samma figurer uppskalade via m.bsc). SETG.oldFig behåller gamla ritningen. */
function urProj(m){const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 return{f,cf,sf,P:(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h],D:(lon,lat)=>lon*sf+lat*cf}}
function urParts(){const parts=[];return{part:(d,fn)=>parts.push([d,fn]),
 draw(){parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn()}}}
function urQuad18(m,tm,o){const{f,cf,sf,P,D}=urProj(m);
 const mv=Math.hypot(m.x-(m._ux||m.x),m.y-(m._uy||m.y))>.2;m._ux=m.x;m._uy=m.y;
 const fl=m.hit>0,atk=m.lunge>0?1:0,ph=tm*12+(m.ph||0);
 const F=c=>fl?'#ffffff':c;
 const cMain=m.vtint&&!fl?m.vtint:o.c;
 const DK=fl?'#e2e2e2':shadeC(cMain,-.32),LT=fl?'#ffffff':shadeC(cMain,.22);
 const bx=o.bl/2,bodyH=o.lh+o.bh*.4,latW=Math.max(2.6,o.bh*.27);
 const rot=Math.atan2(sf*.45,cf);
 g.save();g.translate(m.x+(atk?Math.cos(f)*6:0),m.y+(atk?Math.sin(f)*2.7:0));
 const sc=(m.bsc||1)*(o.s||1);g.scale(sc,sc);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();
 g.ellipse(0,2,o.bl*.7*(.5+.5*Math.abs(cf)),5*(1+.55*Math.abs(sf)),0,0,7);g.fill();
 const{part,draw}=urParts();
 const ell=(p,rx,ry,c,r)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,r||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);
  g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* ben: diagonal gång, bortre ben mörkare och bakom kroppen */
 const bearSwipe=atk&&o.ears==='round';
 for(const[lon,lat,off,front]of[[bx*.62,-latW,0,1],[bx*.62,latW,Math.PI,1],
     [-bx*.66,-latW,Math.PI,0],[-bx*.66,latW,0,0]]){
  const near=D(lon,lat)>=0;
  part(D(lon,lat),()=>{const col=near?F(o.leg||cMain):DK;
   if(bearSwipe&&front&&near){ /* björnens tassvep framåt */
    seg(P(lon,lat,o.lh),P(lon+7,lat,o.lh*.75),o.lw||4,col);
    seg(P(lon+7,lat,o.lh*.75),P(lon+13,lat,o.lh*.45),o.lw||4,col);
    circ(P(lon+13,lat,o.lh*.45),(o.lw||4)*.85,col);
    for(let i=-1;i<=1;i++)tri(P(lon+14,lat+i*1.6,o.lh*.45+1.6),
     P(lon+18,lat+i*2.2,o.lh*.45-1),P(lon+13.4,lat+i*1.6,o.lh*.45-1.8),F('#e8e0cc'));
    return}
   const s=mv?Math.sin(ph+off)*5:0,lf=mv?Math.max(0,Math.cos(ph+off))*3:0;
   seg(P(lon,lat,o.lh),P(lon+s,lat,lf),o.lw||4,col);
   ell(P(lon+s+1.6,lat,lf+.8),2.8,1.4,col,rot)})}
 /* svans */
 part(D(-bx,0),()=>{const sway=Math.sin(tm*(mv?6:2)+(m.ph||0))*(o.tl>8?3:1.4);
  const th=o.lh+o.bh*.5;
  g.strokeStyle=F(o.tail||cMain);g.lineCap='round';g.lineWidth=o.tw||4;g.beginPath();
  const droop=o.tl>8?o.tl*.15:-2.5;
  const a=P(-bx*.92,0,th),b=P(-bx-o.tl*.5,sway*.6,th+(o.tl>8?o.tl*.35:1)),
        c2=P(-bx-o.tl*.85,sway,th+droop);
  g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.stroke();
  if(o.tl>8)circ(c2,(o.tw||4)*.45,F(o.tail||cMain))});
 /* kropp: kapsel bröst–höft + buk + puckel */
 part(0,()=>{const half=Math.max(2,bx-o.bh*.5),wd=o.bh*(.74+.26*Math.abs(cf));
  seg(P(-half,0,bodyH),P(half,0,bodyH),wd,F(cMain));
  if(o.belly&&sf>-.35)seg(P(-half*.45,0,o.lh+o.bh*.16),P(half*.55,0,o.lh+o.bh*.16),
   o.bh*.34,F(o.belly));
  if(o.hump)ell(P(bx*.35,0,o.lh+o.bh*.85),bx*.45*(.45+.55*Math.abs(cf)),o.bh*.35,F(cMain),rot)});
 /* man (Gråfäll-vargen, älgens bringa) framför/bakom efter djup */
 if(o.mane)part(D(bx*.58,0),()=>ell(P(bx*.58,0,o.lh+o.bh*.58),
  bx*.3*(.5+.5*Math.abs(cf)),o.bh*.36,F(o.mane),rot));
 /* huvud: hals, skalle, nos, öron/horn med bortre bakom skallen */
 const hornThrust=atk&&!!o.antl;
 const hl=bx*.95+(atk?(hornThrust?5:3.5):0),
       headH=o.lh+o.bh*.75+o.nh-(hornThrust?4.5:atk?.8:0);
 part(D(hl,0)+.5,()=>{
  seg(P(bx*.55,0,o.lh+o.bh*.5),P(hl,0,headH),o.nw||8,F(cMain));
  const earLat=o.hs*.62,antLat=o.hs*.55,topH=headH+o.hs*.68;
  const ear=sd=>{const col=D(hl,sd*earLat)<D(hl,0)?DK:F(cMain);
   if(o.ears==='round'){circ(P(hl-o.hs*.3,sd*earLat,topH),o.hs*.4,col);
    circ(P(hl-o.hs*.3,sd*earLat,topH),o.hs*.2,F(o.belly||cMain))}
   else tri(P(hl-3,sd*earLat,topH-1),P(hl-1.2,sd*earLat,topH+(o.antl?5:7)),
            P(hl+2.2,sd*earLat,topH-1.4),col)};
  const antler=sd=>{const col=F(o.antlc||(o.antl==='palm'?'#c8b088':'#d8c8a0'));
   const dark=D(hl,sd*antLat)<D(hl,0)?(fl?'#e2e2e2':shadeC(o.antlc||'#c8b088',-.3)):col;
   if(o.antl==='palm'){ /* älgens skovelhorn: platta utåt/bakåt med taggar */
    const pts=[[hl-1,sd*2,topH],[hl-6,sd*(antLat+6),topH+5],
     [hl-15,sd*(antLat+9),topH+15],[hl-9,sd*(antLat+7),topH+12],
     [hl-10,sd*(antLat+3),topH+19],[hl-4.5,sd*(antLat+2),topH+12.5],
     [hl-2.5,sd*antLat,topH+18],[hl+1.5,sd*2,topH+9]];
    g.fillStyle=dark;g.beginPath();pts.forEach((q,i)=>{const p=P(q[0],q[1],q[2]);
     i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()}
   else{ /* hjortens gren-horn */
    const b0=P(hl-1,sd*antLat,topH),b1=P(hl-4.5,sd*(antLat+2.4),topH+9),
          b2=P(hl-2.5,sd*(antLat+3.4),topH+17);
    seg(b0,b1,2.4,dark);seg(b1,b2,2,dark);
    seg(b1,P(hl-10.5,sd*(antLat+5.2),topH+13.5),1.8,dark);
    seg(P(hl-3.6,sd*(antLat+3),topH+13.5),P(hl+2.5,sd*(antLat+5.4),topH+19.5),1.8,dark)}};
  for(const sd of[-1,1])if(D(hl,sd*earLat)<D(hl,0)){if(o.ears)ear(sd);if(o.antl)antler(sd)}
  ell(P(hl,0,headH),o.hs*(.82+.18*Math.abs(cf)),o.hs*.85,F(cMain),rot);
  if(sf>-.6){ /* nos/näbb bara när ansiktet är vänt mot betraktaren */
   ell(P(hl+o.hs+o.sn*.4,0,headH-2),(o.sn*.62+1.2)*(.55+.45*Math.abs(cf)),
    o.hs*.46,F(o.belly&&o.ears==='round'?o.belly:cMain),rot);
   circ(P(hl+o.hs+o.sn,0,headH-1.6),1.9,F(o.nose||'#1a1210'));
   if(atk&&!o.antl&&o.ears!=='round'){ /* vargbett: öppen käft med tänder */
    ell(P(hl+o.hs+o.sn*.35,0,headH-o.hs*.72),o.sn*.55,o.hs*.3,'#7a1a22',rot);
    for(let i=0;i<3;i++){const tp=P(hl+o.hs*.6+i*o.sn*.4,0,headH-o.hs*.45);
     tri([tp[0]-1,tp[1]],[tp[0]+1,tp[1]],[tp[0],tp[1]+2.6],'#ffffff')}}}
  for(const sd of[-1,1])if(D(hl,sd*earLat)>=D(hl,0)){if(o.ears)ear(sd);if(o.antl)antler(sd)}
  const redEye=m.ub||(typeof fxGear!=='undefined'&&fxGear&&fxGear.rage);
  for(const sd of[-1,1])if(sf>.7||(sd*cf>0&&sf>-.38)){
   const ep=P(hl+o.hs*.5,sd*o.hs*.66,headH+o.hs*.25);
   if(redEye){g.save();g.globalCompositeOperation='lighter';
    g.fillStyle='rgba(255,80,40,.4)';g.beginPath();g.arc(ep[0],ep[1],2.8,0,7);
    g.fill();g.restore()}
   circ(ep,1.45,redEye?'#ff3a2a':'#1a1210')}});
 if(o.glow)part(99,()=>{g.save();g.globalCompositeOperation='lighter';
  const c=P(0,0,bodyH),gl=g.createRadialGradient(c[0],c[1],4,c[0],c[1],bx*1.6);
  gl.addColorStop(0,o.glow);gl.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gl;g.fillRect(c[0]-bx*1.6,c[1]-bx*1.6,bx*3.2,bx*3.2);g.restore()});
 draw();g.restore()}
function urBird18(m,tm){const{f,cf,sf,P,D}=urProj(m);
 const fl=m.hit>0,atk=m.lunge>0?1:0,F=c=>fl?'#ffffff':c,sc=(m.bsc||1);
 const hov=m.flyT>0?60:22,y0=-hov-Math.sin(tm*3+(m.ph||0))*4;
 const wf=Math.sin(tm*(m.ub?7:12)+(m.ph||0));
 const bc=m.vbird?m.vbird.bc:m.ub?'#1a1424':'#24242e';
 const DK=fl?'#e2e2e2':shadeC(bc,-.35),LT=fl?'#ffffff':shadeC(bc,.3);
 g.save();g.translate(m.x+(atk?Math.cos(f)*6:0),m.y+(atk?Math.sin(f)*2.7:0));
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();
 g.ellipse(0,2,10*sc,3*sc,0,0,7);g.fill();
 g.translate(0,y0*sc);g.scale(sc,sc);
 const{part,draw}=urParts();
 const ell=(p,rx,ry,c,r)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,r||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);
  g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 const rot=Math.atan2(sf*.45,cf);
 /* vingar: bortre bakom kroppen, nära framför; flax i höjd */
 for(const sd of[-1,1])part(D(-2,sd*17),()=>{
  const base=P(2,sd*4,3),mid=P(-1,sd*16,10+wf*7),tip=P(-7,sd*28,7+wf*10),
        sc1=P(-10,sd*19,1+wf*5),sc2=P(-8,sd*9,-1+wf*2);
  g.fillStyle=D(-2,sd*17)<0?DK:F(bc);g.beginPath();
  g.moveTo(base[0],base[1]);g.quadraticCurveTo(mid[0],mid[1]-5,tip[0],tip[1]);
  g.quadraticCurveTo(sc1[0],sc1[1],sc2[0],sc2[1]);
  g.quadraticCurveTo(P(-3,sd*4,-1)[0],P(-3,sd*4,-1)[1],base[0],base[1]);
  g.closePath();g.fill()});
 /* stjärtfjädrar */
 part(D(-13,0),()=>{for(let i=-2;i<=2;i++)
  tri(P(-8,i*1.4,1),P(-17.5,i*3.1,-1-Math.abs(i)*.6),P(-9,i*2.4,-1.4),i%2?DK:F(bc))});
 /* kropp + buk + klor framåt vid attack */
 part(0,()=>{seg(P(-7,0,0),P(7,0,1),11,F(bc));
  if(sf>-.35)seg(P(-3,0,-2.6),P(5,0,-2.2),5,LT);
  if(atk&&sf>-.6)for(const sd of[-1,1]){
   seg(P(3,sd*3,-4),P(10,sd*5,-8),2.2,F('#d8b040'));
   tri(P(10,sd*5,-8),P(14.5,sd*6,-10.5),P(11,sd*3.8,-9.4),F('#2a2018'))}});
 /* huvud, näbb, ögon, krona */
 const hl=10+atk*3.5,headH=3-atk*2.2;
 part(D(hl,0)+.5,()=>{
  circ(P(hl,0,headH),4.6,F(bc));
  if(sf>-.6)tri(P(hl+3.2,-2,headH+1.7),P(hl+10+atk*2,0,headH-1.1),
   P(hl+3.2,2,headH-2.7),F('#d8b040'));
  const ec=(typeof fxGear!=='undefined'&&fxGear&&fxGear.rage)?'#ff1600':
   m.vbird?m.vbird.be:m.ub?'#c45cff':'#ff3a2a';
  for(const sd of[-1,1])if(sf>.7||(sd*cf>0&&sf>-.38))circ(P(hl+2,sd*3,headH+1.2),1.25,ec);
  if(m.ub){const pts=[[hl-3.4,-3,headH+3.6],[hl-1.8,-2,headH+7.6],
    [hl,0,headH+4.6],[hl+1.8,2,headH+8.6],[hl+3.4,3,headH+3.6]];
   g.fillStyle=F('#d9a441');g.beginPath();
   pts.forEach((q,i)=>{const p=P(q[0],q[1],q[2]);
    i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()}});
 if(m.ub)part(99,()=>{g.save();g.globalCompositeOperation='lighter';
  const gl=g.createRadialGradient(0,0,2,0,0,30);
  gl.addColorStop(0,'rgba(180,90,255,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gl;g.fillRect(-30,-30,60,60);g.restore()});
 draw();g.restore()}
function urQuad(m,tm,o){if(typeof SETG!=='undefined'&&SETG.oldFig)return urQuadOld(m,tm,o);return urQuad18(m,tm,o)}
function urBird(m,tm){if(typeof SETG!=='undefined'&&SETG.oldFig)return urBirdOld(m,tm);return urBird18(m,tm)}
function urQuadOld(m,tm,o){const L=faceX(m)<m.x?-1:1,mv=Math.hypot(m.x-(m._ux||m.x),m.y-(m._uy||m.y))>.2;m._ux=m.x;m._uy=m.y;const w=mv?Math.sin(tm*12+m.ph):0,fl=m.hit>0,lg=m.lunge>0?L*6:0;const F=c=>fl?'#ffffff':c;
 g.save();g.translate(m.x+lg,m.y);const sc=(m.bsc||1)*(o.s||1);g.scale(L*sc,sc);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,o.bl*.7,5,0,0,7);g.fill();
 const ly=-o.lh,bx=o.bl/2;g.strokeStyle=F(o.leg||o.c);g.lineCap='round';g.lineWidth=o.lw||4;
 for(const [lx,ph] of [[-bx*.7,0],[bx*.6,Math.PI],[-bx*.5,Math.PI],[bx*.75,0]]){g.beginPath();g.moveTo(lx,ly+2);g.lineTo(lx+Math.sin(tm*12+ph+m.ph)*(mv?5:0),0);g.stroke()}
 g.fillStyle=F(o.c);g.beginPath();g.ellipse(0,ly-o.bh*.4,bx,o.bh*.55,0,0,7);g.fill();if(o.hump){g.beginPath();g.ellipse(bx*.35,ly-o.bh*.85,bx*.45,o.bh*.35,0,0,7);g.fill()}
 if(o.belly){g.fillStyle=F(o.belly);g.beginPath();g.ellipse(0,ly-o.bh*.1,bx*.75,o.bh*.22,0,0,7);g.fill()}
 // svans
 g.strokeStyle=F(o.tail||o.c);g.lineWidth=o.tw||4;g.beginPath();g.moveTo(-bx,ly-o.bh*.5);g.quadraticCurveTo(-bx-8,ly-o.bh*.5-o.tl*.4+w*2,-bx-o.tl,ly-o.bh*.3-o.tl*.2);g.stroke();
 // huvud
 const hx=bx*.95,hy=ly-o.bh*.75-o.nh;g.strokeStyle=F(o.c);g.lineWidth=o.nw||8;g.beginPath();g.moveTo(bx*.6,ly-o.bh*.5);g.lineTo(hx,hy);g.stroke();
 g.fillStyle=F(o.c);g.beginPath();g.ellipse(hx+3,hy,o.hs,o.hs*.8,.2,0,7);g.fill();g.beginPath();g.ellipse(hx+o.hs+o.sn*.4,hy+2,o.sn*.6,o.hs*.45,.15,0,7);g.fill();
 g.fillStyle=F(o.nose||'#1a1210');g.beginPath();g.arc(hx+o.hs+o.sn,hy+2,1.8,0,7);g.fill();
 g.fillStyle=(m.ub||fxGear?.rage)?'#ff3a2a':'#1a1210';g.beginPath();g.arc(hx+o.hs*.6,hy-o.hs*.25,1.6,0,7);g.fill();if(m.ub||fxGear?.rage){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,80,40,.6)';g.beginPath();g.arc(hx+o.hs*.6,hy-o.hs*.25,4,0,7);g.fill();g.restore()}
 if(o.ears){g.fillStyle=F(o.c);for(const ex of [-1,1]){g.beginPath();g.moveTo(hx+ex*2-1,hy-o.hs*.7);g.lineTo(hx+ex*2+(o.ears==='round'?2:1),hy-o.hs*.7-(o.ears==='round'?4:8));g.lineTo(hx+ex*2+4,hy-o.hs*.6);g.closePath();g.fill()}}
 if(o.antl){g.strokeStyle=F(o.antlc||'#d8c8a0');g.lineWidth=2.2;for(const ex of [0,3]){const bx2=hx-1+ex,by2=hy-o.hs*.7;if(o.antl==='palm'){g.fillStyle=F(o.antlc||'#c8b088');g.beginPath();g.moveTo(bx2,by2);g.quadraticCurveTo(bx2-14,by2-6,bx2-20,by2-16);g.lineTo(bx2-14,by2-14);g.lineTo(bx2-12,by2-20);g.lineTo(bx2-7,by2-14);g.lineTo(bx2-4,by2-20);g.lineTo(bx2-1,by2-12);g.quadraticCurveTo(bx2+2,by2-6,bx2,by2);g.fill()}
   else{g.beginPath();g.moveTo(bx2,by2);g.lineTo(bx2-4,by2-10);g.lineTo(bx2-2,by2-18);g.moveTo(bx2-4,by2-10);g.lineTo(bx2-10,by2-14);g.moveTo(bx2-3,by2-15);g.lineTo(bx2+3,by2-20);g.stroke()}}}
 if(o.mane){g.fillStyle=F(o.mane);g.beginPath();g.ellipse(bx*.55,ly-o.bh*.75,bx*.32,o.bh*.38,-.4,0,7);g.fill()}
 if(o.glow){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,ly-o.bh*.4,4,0,ly-o.bh*.4,bx*1.6);gl.addColorStop(0,o.glow);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(-bx*1.6,ly-o.bh*.4-bx*1.6,bx*3.2,bx*3.2);g.restore()}
 g.restore()}
function urBirdOld(m,tm){const L=faceX(m)<m.x?-1:1,fl=m.hit>0,F=c=>fl?'#ffffff':c,sc=(m.bsc||1),hov=m.flyT>0?60:22,y0=-hov-Math.sin(tm*3+m.ph)*4,wf=Math.sin(tm*(m.ub?7:12)+m.ph);
 g.save();g.translate(m.x,m.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,2,10*sc,3*sc,0,0,7);g.fill();g.translate(0,y0*sc);g.scale(L*sc,sc);
 g.fillStyle=F(m.vbird?m.vbird.bc:m.ub?'#1a1424':'#24242e');for(const sd of [-1,1]){g.save();g.scale(1,sd);g.beginPath();g.moveTo(-2,-2);g.quadraticCurveTo(-10,-14-wf*8,-24,-10-wf*12);g.lineTo(-18,-6-wf*6);g.lineTo(-20,-2-wf*4);g.quadraticCurveTo(-8,0,-2,2);g.fill();g.restore()}
 g.beginPath();g.ellipse(0,0,10,6,0,0,7);g.fill();g.beginPath();g.moveTo(-9,0);g.lineTo(-17,-4);g.lineTo(-17,4);g.closePath();g.fill();g.beginPath();g.arc(9,-3,4.5,0,7);g.fill();
 g.fillStyle=F('#d8b040');g.beginPath();g.moveTo(13,-3);g.lineTo(19,-1);g.lineTo(13,0);g.fill();g.fillStyle=fxGear?.rage?'#ff1600':m.vbird?m.vbird.be:m.ub?'#c45cff':'#ff3a2a';g.beginPath();g.arc(10.5,-4,1.2,0,7);g.fill();
 if(m.ub){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,0,2,0,0,30);gl.addColorStop(0,'rgba(180,90,255,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(-30,-30,60,60);g.restore();g.fillStyle='#d9a441';g.beginPath();g.moveTo(6,-7);g.lineTo(7,-11);g.lineTo(9,-8);g.lineTo(11,-12);g.lineTo(12,-7);g.fill()}
 g.restore()}
const URD={[UW]:{c:'#6f6e72',belly:'#a8a6aa',bl:30,bh:14,lh:13,nh:3,hs:6,sn:6,ears:'pt',tl:16,tw:5,tail:'#5a5a60',lw:3.5},
 [UB]:{c:'#5a3a22',belly:'#6e4a2e',bl:40,bh:24,lh:11,nh:-2,hs:9,sn:5,ears:'round',tl:4,tw:6,lw:7,hump:1,nw:12},
 [UH]:{c:'#a8784a',belly:'#e8d8c0',bl:30,bh:13,lh:20,nh:9,hs:5.5,sn:5,ears:'pt',tl:5,tw:4,tail:'#f0e8d8',lw:2.6,antl:'branch'},
 [UA]:{c:'#4a3626',belly:'#5e4632',bl:42,bh:20,lh:22,nh:6,hs:8,sn:9,ears:'pt',tl:4,tw:4,lw:4.5,hump:1,antl:'palm',nw:10,mane:'#3a2a1c'}};
{const _dm=drawMob;drawMob=function(m,tm){if(!m||m.t<UT0||m.ai)return _dm.apply(this,arguments);if(m.t===UK)return urBird(m,tm);const o=Object.assign({},URD[m.t]);if(m.ub===3){o.c='#e8f0f8';o.belly='#ffffff';o.antlc='#cfe8ff';o.glow='rgba(170,220,255,.45)'}if(m.ub===1){o.mane='#3a3a40';o.c='#4a4a50'}urQuad(m,tm,o)}}
{const _tn=tgtName;tgtName=function(m){if(m&&m.bn)return m.bn;return _tn.apply(this,arguments)}}
// ingången: portal i Dimmyren, kräver nivå 30
{const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);try{if(Zn&&Zn.z==='trask'&&!Zn.urP){Zn.urP=1;const s=openSpot(Zn,(Zn.C+9)*T,(Zn.C-4)*T)||openSpot(Zn,Zn.C*T,Zn.C*T);if(s){Zn.portals.push({x:s.x,y:s.y,to:'urskog'});Zn.labels.push({x:s.x,y:s.y-70,t:'Urskogens hjärta · nivå 30+ · 5 spelare'})}}}catch(e){}return r}}
{const _tr=travel;travel=function(to,o){if(to==='urskog'&&hero&&hero.lvl<30){msg('Urskogens hjärta kräver nivå 30');portalCd=2;P.y+=30;return}const r=_tr.apply(this,arguments);if(to==='urskog'){UTG.length=0;setTimeout(()=>msg('Urskogens hjärta · ta med en tank, en healer och massor av dps'),800)}return r}}
// död här kostar inget guld, man startar om vid ingången
{const _di=die;die=function(){if(Z&&Z.z==='urskog'){const g0=hero.gold;const r=_di.apply(this,arguments);hero.gold=g0;return r}return _di.apply(this,arguments)}}

/* =================== Zondungeons: en 5-mannadungeon i varje zon, samma labyrint-motor som Urskogens hjärta =================== */
// dungeonmonstrens skada sätts direkt (ingen natt- eller affix-bonus ovanpå): ungefär 120–210 per träff på en utrustad nivå 35, bossar 1,5x
function vdDmg(lv,t){const b=MT[t]||{dmg:13};return 13*3.9*(1+.25*((lv||36)-1))*vdK(lv)*Math.max(.85,Math.min(1.15,Math.sqrt((b.dmg||13)/13)))}
function vdK(L){return Math.max(.2,Math.min(1,Math.pow((L||60)/60,1.5)))}
const VDT0=MT.length;
// nya monster: look = vilket monster de ritas som, q = färger för fyrfotingar, bc = färg för fåglar, rng = distansmonster
const VDM={};
function vdMob(id,o){VDM[id]=MT.length;MT.push(Object.assign({sp:80,r:16,xp:30},o));return VDM[id]}
// Askgravarna
vdMob('askskel',{n:'Askskelett',col:'#b8aa98',hp:30,dmg:12,sp:78,r:14,look:0,au:'#ff7a2a'});
vdMob('glodvand',{n:'Glödvandöd',col:'#7a5a3a',hp:40,dmg:13,sp:55,r:15,look:1,au:'#ff5a1a',deb:['burn',.15]});
vdMob('gravgast',{n:'Gravgast',col:'#c8a878',hp:24,dmg:12,sp:110,r:12,look:2,rng:1,au:'#ffb060'});
vdMob('askvarg',{n:'Askvarg',col:'#4a4440',hp:34,dmg:13,sp:130,r:15,look:UW,q:{c:'#4a4440',belly:'#7a6a60',tail:'#3a3430'}});
// Rimfrostgrottan
vdMob('isvarg',{n:'Isvarg',col:'#cfe3f2',hp:34,dmg:12,sp:128,r:15,look:4,au:'#9fdcff',deb:['slow',.2],beast:1});
vdMob('frostgast',{n:'Frostgast',col:'#bfe8ff',hp:24,dmg:12,sp:110,r:12,look:2,rng:1,au:'#bfe8ff'});
vdMob('rimskel',{n:'Rimskelett',col:'#d8ecff',hp:30,dmg:12,sp:75,r:14,look:0,au:'#8fd0ff'});
vdMob('isbjorn',{n:'Isbjörn',col:'#eef4f8',hp:90,dmg:15,sp:70,r:22,look:UB,beast:1,q:{c:'#e8eef2',belly:'#ffffff',nose:'#202830'}});
// Demonsmedjan
vdMob('smdemon',{n:'Smedjedemon',col:'#b3122a',hp:60,dmg:14,sp:80,r:18,look:3,au:'#ff3a1a',deb:['burn',.2]});
vdMob('lavaslav',{n:'Lavaslav',col:'#5a2a18',hp:80,dmg:14,sp:48,r:19,look:5,au:'#ff6a1a'});
vdMob('eldgast',{n:'Eldgast',col:'#ff9a4a',hp:24,dmg:13,sp:110,r:12,look:2,rng:1,au:'#ff7a2a'});
vdMob('helhund',{n:'Helvetesvarg',col:'#3a1410',hp:36,dmg:14,sp:135,r:15,look:UW,beast:1,q:{c:'#3a1a14',belly:'#8a2a14',tail:'#ff5a1a'}});
// Den begravda pyramiden
vdMob('mumie',{n:'Mumie',col:'#d8c89a',hp:46,dmg:13,sp:52,r:15,look:1,au:'#e8d07a',deb:['slow',.15]});
vdMob('skorp',{n:'Pyramidskorpion',col:'#b07a2a',hp:44,dmg:13,sp:95,r:16,look:7,deb:['poison',.25],beast:1});
vdMob('sandgast',{n:'Sandgast',col:'#e8c878',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#ffd27a'});
vdMob('gravvakt',{n:'Gravväktare',col:'#e8c040',hp:40,dmg:14,sp:72,r:15,look:0,au:'#ffd040'});
// Leviatanens grotta
vdMob('drunk',{n:'Djupets drunknade',col:'#3f8a8a',hp:56,dmg:14,sp:55,r:16,look:8,au:'#3ad0c8',deb:['slow',.3]});
vdMob('tangkrok',{n:'Tångkrok',col:'#3a7a4a',hp:50,dmg:13,sp:60,r:17,look:6,au:'#5ad07a',deb:['poison',.3]});
vdMob('djupgast',{n:'Djuphavsgast',col:'#6ad0d0',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#4af0e0'});
vdMob('korallskel',{n:'Korallskelett',col:'#e89a8a',hp:34,dmg:13,sp:74,r:14,look:0,au:'#ff8a8a'});
// Stormtronen
vdMob('stormorn',{n:'Åskörn',col:'#e8e0ff',hp:40,dmg:14,sp:140,r:15,look:9,au:'#c8c0ff',deb:['freeze',.1],beast:1});
vdMob('vindgast',{n:'Vindgast',col:'#e0f0ff',hp:26,dmg:13,sp:115,r:12,look:2,rng:1,au:'#e0f0ff'});
vdMob('askskel2',{n:'Åskskelett',col:'#d0d8ff',hp:34,dmg:14,sp:78,r:14,look:0,au:'#8a9aff'});
vdMob('molnkorp',{n:'Molnkorp',col:'#e8eef8',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#dfe6f2',be:'#3a6aff',beast:1});
// Eldhjärtat
vdMob('eldgolem',{n:'Eldgolem',col:'#4a2010',hp:100,dmg:15,sp:45,r:21,look:5,au:'#ff4a10',deb:['burn',.15]});
vdMob('salamander',{n:'Eldsalamander',col:'#c03a10',hp:44,dmg:14,sp:110,r:16,look:UH,beast:1,deb:['burn',.2],q:{c:'#b8380e',belly:'#ffb040',tail:'#ff6a1a',antl:null,ears:null,tl:14,tw:6,lh:10}});
vdMob('glodemon',{n:'Glöddemon',col:'#d0201a',hp:60,dmg:15,sp:82,r:18,look:3,au:'#ff6a1a'});
vdMob('askkorp',{n:'Askkorp',col:'#3a1a14',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#2a1410',be:'#ff6a1a',rng:1,beast:1});
// Isdrottningens krypta
vdMob('kryptvarg',{n:'Kryptvarg',col:'#bcd8ec',hp:36,dmg:14,sp:128,r:15,look:4,au:'#7ab8ff',deb:['slow',.25],beast:1});
vdMob('frostskel',{n:'Frostskelett',col:'#c8e0ff',hp:34,dmg:14,sp:75,r:14,look:0,au:'#6ab0ff'});
vdMob('iskorp',{n:'Iskorp',col:'#dfefff',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#cfe0f0',be:'#4ab0ff',rng:1,beast:1});
vdMob('kryptgast',{n:'Kryptgast',col:'#9ac8ff',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#9ac8ff',deb:['silence',.12]});

// mekaniker: x = hur många gånger bossens skada markeringen gör
const M_=(k,n,o)=>Object.assign({k,n},o||{});
const VD={
 askgrav:{n:'Askgravarna',host:'aska',req:5,lv:[8,20],giver:'Gravväktaren Hedda',col:'#ff9a5a',decor:'dodtrad',
  pal:{f:['#2a2320','#2e2622','#27201c','#312824'],w:['#3a2e28','#362a24','#40322a','#382c26'],top:'#5e4a3e',face:'#140e0c',fog:.85},
  mobs:['askskel','glodvand','gravgast','askvarg'],a:'Gravarnas port',b:'Gravfurstens tron',
  boss:[{n:'Benväktaren Kald',m:'askskel',sc:1.9,me:[M_('adds','Res er, ben!',{cd:16,f:6,t:'askskel',c:2}),M_('ring','Benstorm',{cd:11,f:4,r:150,x:1.8,deb:'slow'})]},
   {n:'Glödmor',m:'glodvand',sc:1.8,me:[M_('rain','Glödregn',{cd:10,f:4,c:4,x:1.9}),M_('dot','Brännande grepp',{cd:9,f:3,deb:'burn',x:.8})]},
   {n:'Gravgasten Vire',m:'gravgast',sc:2.1,rng:0,me:[M_('line','Själsstråle',{cd:9,f:4,x:2}),M_('storm','Klagan',{cd:12,f:7,x:1.4}),M_('enrage','Vires vrede',{at:.3})]},
   {n:'Kolvargen',m:'askvarg',sc:2,me:[M_('charge','Språng',{cd:12,f:5,x:1.8}),M_('adds','Flocken vaknar',{cd:18,f:8,t:'askvarg',c:2}),M_('enrage','Glödande raseri',{at:.3})]},
   {n:'Gravfursten Morn',m:'askskel',sc:2.4,me:[M_('cone','Gravhugg',{cd:8,f:3,x:2}),M_('rain','Askregn',{cd:13,f:7,c:4,x:2}),M_('adds','Mina tjänare!',{cd:24,f:14,t:'glodvand',c:2}),M_('fly','Gravfursten sjunker ner i askan',{at:.5})]}],
  q:{t:'Gravfurstens sömn',intro:'Under Glödängarna ligger Askgravarna, där de gamla kungarna brändes. Gravfursten Morn har vaknat och drar upp de döda ur askan. Samla fyra vänner, gå ner genom gravarna och lägg honom till vila igen.',
   end:'Askan lägger sig. Morn sover igen, och för första gången på år kan vi höra fåglarna över ängarna. Ta det här, du har förtjänat det.'}},
 isgrotta:{n:'Rimfrostgrottan',host:'frost',req:12,lv:[14,26],giver:'Jägaren Torvi',col:'#9fdcff',decor:'kristall',
  pal:{f:['#1e2a36','#20303c','#1c2632','#223240'],w:['#4a6a88','#46647f','#5070900','#4a6886'].map(c=>c.slice(0,7)),top:'#cfe6f8',face:'#18222e',fog:.85},
  mobs:['isvarg','frostgast','rimskel','isbjorn'],a:'Grottans mynning',b:'Vinterkungens tron',
  boss:[{n:'Snöklo',m:'isbjorn',sc:1.6,me:[M_('ring','Isskalv',{cd:11,f:5,r:170,x:2,deb:'stun'}),M_('charge','Rusning',{cd:15,f:9,x:1.8})]},
   {n:'Ylva, frostflockens mor',m:'isvarg',sc:1.9,me:[M_('adds','Ylande!',{cd:16,f:6,t:'isvarg',c:2}),M_('dot','Frostbett',{cd:9,f:4,deb:'slow',x:.8})]},
   {n:'Rimhäxan',m:'frostgast',sc:2.1,me:[M_('storm','Iskristaller',{cd:9,f:4,x:1.4}),M_('line','Frostlans',{cd:12,f:7,x:2}),M_('freeze','Isgrepp',{at:.5,cd:14})]},
   {n:'Glaciärjätten',m:'isbjorn',sc:2.2,tint:'#a8d8ff',me:[M_('cone','Glaciärslag',{cd:8,f:3,x:2}),M_('rain','Istappar',{cd:12,f:7,c:4,x:2.1})]},
   {n:'Vinterkungen Hrimr',m:'rimskel',sc:2.4,me:[M_('storm','Snöstorm',{cd:10,f:5,x:1.5}),M_('adds','Rimfrostens väktare',{cd:22,f:12,t:'rimskel',c:2}),M_('fly','Hrimr fryser in sig i isen',{at:.5}),M_('enrage','Vinterns vrede',{at:.25})]}],
  q:{t:'Den eviga vintern',intro:'Kylan i Rimdalen kommer inte från himlen. Den kommer från Rimfrostgrottan, där Vinterkungen Hrimr sitter på sin istron. Så länge han lever smälter aldrig snön. Ta med en tank och en helare och bryt hans makt.',
   end:'Det droppar från taken igen. Våren kommer till Rimdalen, tack vare dig. Mina pilar och min tacksamhet är dina.'}},
 smedja:{n:'Demonsmedjan',host:'helv',req:20,lv:[22,34],giver:'Smeden Brann',col:'#ff6a2a',decor:'sten',
  pal:{f:['#2a1612','#301a14','#261410','#341c16'],w:['#4a1e14','#441a12','#521f16','#481c14'],top:'#8a3a1e',face:'#160806',fog:.84},
  mobs:['smdemon','lavaslav','eldgast','helhund'],a:'Smedjans portar',b:'Smedjefurstens städ',
  boss:[{n:'Släggmästaren Grom',m:'smdemon',sc:1.8,me:[M_('cone','Släggslag',{cd:8,f:3,x:2}),M_('ring','Städskalv',{cd:12,f:6,r:160,x:1.8,deb:'stun'})]},
   {n:'Den glödande ugnen',m:'lavaslav',sc:1.7,me:[M_('rain','Gnistregn',{cd:9,f:4,c:5,x:1.8}),M_('dot','Smält metall',{cd:10,f:5,deb:'burn',x:.9}),M_('enrage','Övertändning',{at:.3})]},
   {n:'Garm, helhunden',m:'helhund',sc:2.1,me:[M_('charge','Språng',{cd:11,f:5,x:1.8}),M_('adds','Valparna',{cd:17,f:9,t:'helhund',c:2}),M_('enrage','Blodlukt',{at:.3})]},
   {n:'Eldhäxan Syra',m:'eldgast',sc:2.1,me:[M_('storm','Eldkrans',{cd:10,f:5,x:1.4}),M_('line','Flamstråle',{cd:12,f:8,x:2}),M_('glade','Kylstenar',{cd:20,f:10,tip:'Ställ er på de gröna kylstenarna så Syra inte kan läka sig!'})]},
   {n:'Smedjefursten Azgal',m:'smdemon',sc:2.5,me:[M_('cone','Eldhammare',{cd:8,f:3,x:2.2}),M_('rain','Gnistregn',{cd:8,f:7,cn:1,x:1.8,hpMin:.4}),M_('adds','Smedjans slavar',{once:1,hpMax:.85,t:'lavaslav',cn:2}),M_('chan','Härda',{cd:25,f:4,dur:3,hpMax:.7,hpMin:.4,buf:1.3}),M_('fly','Azgal höljer sig i eld',{at:.4}),M_('adds','Smedjans slavar',{once:1,hpMax:.36,t:'lavaslav',cn:2}),M_('enrage','Smedjefurstens vrede',{at:.15})]}],
  q:{t:'Eld i smedjan',intro:'I Brandgapet smider demonerna vapen åt Ärkedemonens armé. Smedjefursten Azgal leder arbetet i Demonsmedjan. Varje dag han får hålla på blir armén starkare. Släck hans städ för gott.',
   end:'Hamrarna har tystnat. Utan Azgal får armén inga nya vapen. Ta den här, den är smidd av hans eget järn.'}},
 urskog:{n:'Urskogens hjärta',host:'trask',req:30,lv:[35,60],giver:'Druiden Ask',old:1,
  q:{t:'Korpdrottningens krona',intro:'Djuren i Urskogen har blivit vilda. Vargar, björnar och älgar anfaller alla som kommer nära, och över dem flyger Svartvinge, korpdrottningen. Gå in i skogens hjärta, fäll de fem som styr flockarna och ge skogen dess frid tillbaka.',
   end:'Det är tyst i skogen nu, men det är en god tystnad. Djuren drar sig undan igen. Skogen minns dig, och det gör jag också.'}},
 pyramid:{n:'Den begravda pyramiden',host:'oken',req:38,lv:[40,52],giver:'Ökenvandraren Samira',col:'#ffd27a',decor:'kaktus',
  pal:{f:['#5a4a2e','#604e30','#56462a','#665434'],w:['#8a7046','#846a42','#92764a','#886e44'],top:'#d8b870',face:'#2a2014',fog:.86},
  mobs:['mumie','skorp','sandgast','gravvakt'],a:'Pyramidens ingång',b:'Faraonens sarkofag',
  boss:[{n:'Gadd, skorpionmodern',m:'skorp',sc:2,me:[M_('dot','Giftgadd',{cd:8,f:3,deb:'poison',x:.9}),M_('adds','Äggen kläcks',{cd:16,f:8,t:'skorp',c:3})]},
   {n:'Väktaren Anket',m:'gravvakt',sc:2,me:[M_('cone','Gyllene svep',{cd:8,f:3,x:2}),M_('ring','Sandskalv',{cd:12,f:6,r:170,x:1.8,deb:'stun'})]},
   {n:'Sandstormen',m:'sandgast',sc:2.2,me:[M_('storm','Virvelsand',{cd:9,f:4,x:1.5}),M_('line','Sandlans',{cd:12,f:7,x:2}),M_('rain','Sandfall',{cd:14,f:10,c:4,x:1.8})]},
   {n:'Den lindade prästen',m:'mumie',sc:2,me:[M_('glade','Solcirklar',{cd:18,f:8,tip:'Stå i solcirklarna så prästen inte kan läka sig!'}),M_('rain','Förbannelse',{cd:11,f:5,c:4,x:2})]},
   {n:'Faraon Neb-Ka',m:'gravvakt',sc:2.5,me:[M_('cone','Faraonens dom',{cd:8,f:3,x:2.1}),M_('adds','Res er, tjänare!',{cd:20,f:10,t:'mumie',c:2}),M_('fly','Neb-Ka drar sig in i sarkofagen',{at:.5}),M_('enrage','Solens vrede',{at:.25})]}],
  q:{t:'Faraonens förbannelse',intro:'Sanden har flyttat sig och blottat toppen av en pyramid. Inne i den har Faraon Neb-Ka vaknat efter tusen år, och förbannelsen sprider sig över Sandhavet. Ta dig igenom gravkamrarna och lägg faraonen tillbaka i sanden.',
   end:'Stormen har lagt sig och förbannelsen är bruten. Karavanerna kan gå igen. Här är en skatt ur gravkammaren, den är din.'}},
 leviatan:{n:'Leviatanens grotta',host:'sjunken',req:46,lv:[48,60],giver:'Fiskaren Edvin',col:'#4af0e0',decor:'korall',
  pal:{f:['#12282c','#142c30','#10242a','#163034'],w:['#1e4a50','#1c464c','#225056','#1e484e'],top:'#3a8a8a',face:'#081416',fog:.83},
  mobs:['drunk','tangkrok','djupgast','korallskel'],a:'Grottans strand',b:'Leviatanens djup',
  boss:[{n:'Tångmor',m:'tangkrok',sc:2,me:[M_('dot','Kvävande tång',{cd:9,f:3,deb:'poison',x:.9}),M_('rain','Bläckpölar',{cd:11,f:5,c:4,x:1.9})]},
   {n:'Kapten Gyllen',m:'drunk',sc:1.9,me:[M_('charge','Ankarkast',{cd:12,f:5,x:1.9}),M_('adds','Alle man!',{cd:18,f:8,t:'drunk',c:2}),M_('cone','Huggande sabel',{cd:8,f:3,x:2})]},
   {n:'Sirenen',m:'djupgast',sc:2.2,me:[M_('storm','Sirensång',{cd:10,f:4,x:1.4}),M_('ring','Djupets rop',{cd:13,f:8,r:170,x:1.6,deb:'stun'}),M_('freeze','Isande våg',{at:.5,cd:15})]},
   {n:'Korallväktaren',m:'korallskel',sc:2.2,me:[M_('cone','Korallklo',{cd:8,f:3,x:2}),M_('glade','Pärlor av ljus',{cd:19,f:9,tip:'Stå på pärlorna av ljus så väktaren inte kan läka sig!'}),M_('enrage','Revets vrede',{at:.3})]},
   {n:'Leviatanen',m:'drunk',sc:2.7,tint:'#1a5a6a',me:[M_('line','Tidvattensstråle',{cd:10,f:5,x:2.2}),M_('rain','Störtsjö',{cd:13,f:8,c:5,x:1.9}),M_('adds','Djupets yngel',{cd:22,f:14,t:'tangkrok',c:2}),M_('fly','Leviatanen dyker ner i djupet',{at:.5})]}],
  q:{t:'Det som vaknar i djupet',intro:'Mina nät kommer upp tomma, och de som kommer upp är sönderslitna. Något stort har vaknat i grottan under Djupvikens ruiner. De gamla kallade det Leviatanen. Gå ner dit med dina bästa vänner, för den här gången räcker det inte med en harpun.',
   end:'Havet är lugnt. Igår fick jag den största fångsten i mitt liv. Ta den här, jag hittade den i fiskens mage och den ska vara din.'}},
 stormtron:{n:'Stormtronen',host:'himmel',req:54,lv:[56,60],giver:'Molnvaktaren Aelin',col:'#c8c0ff',decor:'kristall',
  pal:{f:['#2a2e44','#2e324a','#282c40','#323650'],w:['#5a6088','#565c82','#626890','#585e86'],top:'#d8dcff',face:'#14162a',fog:.86},
  mobs:['stormorn','vindgast','askskel2','molnkorp'],a:'Molnporten',b:'Stormkungens tron',
  boss:[{n:'Vindvakten',m:'vindgast',sc:2.1,me:[M_('line','Vindlans',{cd:9,f:4,x:2}),M_('storm','Virvelvind',{cd:11,f:6,x:1.4})]},
   {n:'Åskörnen',m:'stormorn',sc:2.2,me:[M_('charge','Störtdyk',{cd:11,f:5,x:1.9}),M_('rain','Blixtnedslag',{cd:10,f:7,c:5,x:1.8})]},
   {n:'Stormherden',m:'molnkorp',sc:2.4,me:[M_('adds','Flocken!',{cd:16,f:6,t:'molnkorp',c:3}),M_('storm','Fjäderstorm',{cd:10,f:4,x:1.4}),M_('fly','Stormherden lyfter',{at:.5})]},
   {n:'Blixtväktaren',m:'askskel2',sc:2.1,me:[M_('ring','Åskvåg',{cd:12,f:5,r:170,x:2,deb:'stun'}),M_('cone','Blixtsvärd',{cd:8,f:3,x:2}),M_('enrage','Överladdning',{at:.3})]},
   {n:'Stormkungen Thyr',m:'askskel2',sc:2.6,tint:'#c8d0ff',me:[M_('storm','Åskkrona',{cd:10,f:5,x:1.6}),M_('line','Blixtspjut',{cd:12,f:8,x:2.2}),M_('adds','Stormens söner',{cd:22,f:14,t:'stormorn',c:2}),M_('fly','Thyr stiger upp i molnen',{at:.5}),M_('freeze','Frusen blixt',{at:.4,cd:16})]}],
  q:{t:'Tronen i molnen',intro:'Högst upp bland Molntopparna står Stormtronen, där Stormkungen Thyr styr vindarna. Han har slutit sig till Ärkedemonen och låter blixtarna slå ner över dalarna. Klättra upp till hans tron och ta tillbaka himlen.',
   end:'Himlen är klar. Vindarna lyder ingen kung nu, bara sig själva, som de ska. Ta den här, den är laddad med Thyrs egen blixt.'}},
 eldhjarta:{n:'Eldhjärtat',host:'vulkan',req:57,lv:[58,60],giver:'Eldvakten Rune',col:'#ff4a10',decor:'sten',
  pal:{f:['#2c1410','#321812','#28120e','#381a14'],w:['#5a1e10','#541c0e','#62220f','#581d10'],top:'#c04a1a',face:'#140604',fog:.83},
  mobs:['eldgolem','salamander','glodemon','askkorp'],a:'Kraterns rand',b:'Surtrs härd',
  boss:[{n:'Magmaklo',m:'eldgolem',sc:1.7,me:[M_('ring','Magmaskalv',{cd:11,f:5,r:170,x:2,deb:'stun'}),M_('rain','Lavaklumpar',{cd:10,f:7,c:4,x:2})]},
   {n:'Salamanderdrottningen',m:'salamander',sc:2.2,me:[M_('charge','Eldrusning',{cd:11,f:5,x:1.9}),M_('dot','Brännande bett',{cd:9,f:3,deb:'burn',x:.9}),M_('adds','Ynglet',{cd:18,f:10,t:'salamander',c:2})]},
   {n:'Askprästen',m:'glodemon',sc:2,me:[M_('glade','Svalkande källor',{cd:18,f:8,tip:'Stå i de svalkande källorna så prästen inte kan läka sig!'}),M_('line','Glödstråle',{cd:10,f:5,x:2.1})]},
   {n:'Glödbjörnen',m:'salamander',sc:2.4,tint:'#ff7a2a',me:[M_('cone','Glödklo',{cd:7,f:3,x:2}),M_('rain','Askmoln',{cd:12,f:7,c:4,x:2}),M_('enrage','Smält raseri',{at:.3})]},
   {n:'Surtr, eldens herre',m:'glodemon',sc:2.8,me:[M_('storm','Eldstorm',{cd:10,f:5,x:1.6}),M_('cone','Flammande svärd',{cd:8,f:3,x:2.2}),M_('adds','Eldens barn',{cd:22,f:14,t:'eldgolem',c:2}),M_('fly','Surtr försvinner i lavan',{at:.5}),M_('enrage','Ragnarök',{at:.2})]}],
  q:{t:'Eldfjällets hjärta',intro:'Eldfjället vaknade inte av sig självt. Djupt i kratern, i Eldhjärtat, har Surtr, eldens herre, väckts av Ärkedemonens sigill. Om han får växa i styrka bränner han hela världen. Gå ner i elden och släck honom.',
   end:'Berget sover igen. Lavan stelnar och röken lättar. Ta det här ur Surtrs härd, ingen förtjänar det mer än du.'}},
 iskrypta:{n:'Isdrottningens krypta',host:'borg',req:59,lv:[60,60],giver:'Väktaren Frode',col:'#7ab8ff',decor:'kristall',
  pal:{f:['#1a2232','#1c2638','#18202e','#1e283c'],w:['#3a5478','#365072','#405c80','#385276'],top:'#bcdcff',face:'#0c1220',fog:.84},
  mobs:['kryptvarg','frostskel','iskorp','kryptgast'],a:'Kryptans trappa',b:'Isdrottningens kista',
  boss:[{n:'Kryptväktaren',m:'frostskel',sc:2,me:[M_('cone','Isyxa',{cd:8,f:3,x:2}),M_('ring','Kryptans köld',{cd:12,f:6,r:170,x:1.8,deb:'slow'})]},
   {n:'Isvargarnas mor',m:'kryptvarg',sc:2.1,me:[M_('adds','Ylande!',{cd:15,f:6,t:'kryptvarg',c:3}),M_('charge','Språng',{cd:12,f:8,x:1.9})]},
   {n:'Den frusna prästinnan',m:'kryptgast',sc:2.2,me:[M_('glade','Varma lyktor',{cd:18,f:8,tip:'Stå vid de varma lyktorna så prästinnan inte kan läka sig!'}),M_('storm','Iskransen',{cd:11,f:5,x:1.5}),M_('freeze','Isgrepp',{at:.5,cd:14})]},
   {n:'Frostjätten',m:'frostskel',sc:2.5,tint:'#9ac8ff',me:[M_('rain','Isblock',{cd:11,f:5,c:4,x:2.1}),M_('ring','Jättesteg',{cd:13,f:8,r:180,x:2,deb:'stun'}),M_('enrage','Jättens vrede',{at:.3})]},
   {n:'Isdrottningen Skadi',m:'kryptgast',sc:2.8,tint:'#eef6ff',me:[M_('line','Islans',{cd:10,f:5,x:2.2}),M_('storm','Vinterkrona',{cd:11,f:7,x:1.6}),M_('adds','Mina väktare',{cd:22,f:14,t:'frostskel',c:2}),M_('fly','Skadi fryser in sig i isen',{at:.5}),M_('freeze','Evig vinter',{at:.35,cd:16})]}],
  q:{t:'Isdrottningens sista vila',intro:'Under Isborgen ligger en krypta som ingen öppnat på tusen år. Nu står dörren på glänt, och Isdrottningen Skadi har lämnat sin kista. Hennes väktare samlas i borgen ovanför. Gå ner i kryptan och för henne tillbaka till sin sömn.',
   end:'Kistan är stängd och isen har slutat växa. Isborgen är bara en borg igen. Den här låg vid hennes fötter. Nu är den din.'}}};
const VDK=Object.keys(VD).filter(k=>!VD[k].old);
function vdz(z){return z==='urskog'||!!(VD[z]&&!VD[z].old)}
for(const k of VDK){const D=VD[k];ZN[k]=D.n;ZLV[k]=D.lv;PCOL[k]=D.col;WINST[k]=D.n;PAL[k]=D.pal;DECOR[k]=D.decor;D.boss.forEach(b=>{b.t=VDM[b.m]})}
// labyrinten
for(const k of VDK){const D=VD[k];GEN11[k]=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=9,S6=6;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 const ox=cx=>2+cx*S6,oy=cy=>2+cy*S6;const vis=new Set(),E=new Map(),key=(x,y)=>x+','+y,nb=(a,b)=>{(E.get(a)||E.set(a,[]).get(a)).push(b);(E.get(b)||E.set(b,[]).get(b)).push(a)};
 const st=[[0,0]];vis.add('0,0');while(st.length){const [x,y]=st[st.length-1];const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<C&&!vis.has(key(a,b)));if(!opts.length){st.pop();continue}const [a,b]=opts[(R()*opts.length)|0];vis.add(key(a,b));nb(key(x,y),key(a,b));st.push([a,b])}
 for(let cy=0;cy<C;cy++)for(let cx=0;cx<C;cx++){for(let y=1;y<=4;y++)for(let x=1;x<=4;x++)set(ox(cx)+x,oy(cy)+y);for(const kk of E.get(key(cx,cy))||[]){const [a,b]=kk.split(',').map(Number);if(a===cx+1)for(let y=2;y<=3;y++)for(let x=5;x<=6;x++)set(ox(cx)+x,oy(cy)+y);if(b===cy+1)for(let x=2;x<=3;x++)for(let y=5;y<=6;y++)set(ox(cx)+x,oy(cy)+y)}}
 const prev=new Map([['0,0',null]]),q=['0,0'];while(q.length){const c=q.shift();for(const n2 of E.get(c)||[])if(!prev.has(n2)){prev.set(n2,c);q.push(n2)}}
 const path=[];let c=key(C-1,C-1);while(c){path.unshift(c);c=prev.get(c)}const onPath=new Set(path);
 const ctr=kk=>{const [a,b]=kk.split(',').map(Number);return[(ox(a)+3)*T,(oy(b)+3)*T]};
 const bossAt=[1,2,3,4,5].map(i=>Math.min(path.length-1,Math.round(path.length*i/5.2)));bossAt[4]=path.length-1;
 bossAt.forEach((pi,i)=>{const [a,b]=path[pi].split(',').map(Number);const cx2=ox(a)+3,cy2=oy(b)+3;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=4.2){const tx=cx2+x,ty=cy2+y;const ca=Math.floor((tx-2)/S6),cb=Math.floor((ty-2)/S6);if(ca===a&&cb===b||Math.hypot(x,y)<3)set(tx,ty)}
  const [px,py]=ctr(path[pi]);const B=D.boss[i];Z.camps.push({id:k+':boss'+(i+1),x:px,y:py,t:B.t,boss:true,rare:B.n,vb:i+1})});
 const bossSet=new Set(bossAt.map(i=>path[i]));let n=0;const sec=kk=>{const i=path.indexOf(kk);if(i<0)return 2;return bossAt.findIndex(b=>i<=b)};const ms=D.mobs.map(x=>VDM[x]);
 for(const kk of E.keys()){if(kk==='0,0'||bossSet.has(kk))continue;if(R()>(onPath.has(kk)?.7:.45))continue;const [px,py]=ctr(kk);const s=Math.max(0,sec(kk));const types=[ms[s%ms.length],ms[(s+1)%ms.length],ms[(s+2)%ms.length]];const cnt=onPath.has(kk)?2+((R()*2)|0):1+((R()*2)|0);
  const nbs=E.get(kk)||[];const pat=R()<.3&&nbs.length?ctr(nbs[(R()*nbs.length)|0]):null;
  for(let j=0;j<cnt;j++){const a=j/cnt*6.283;Z.camps.push({id:k+':boss:m'+(n++),x:px+Math.cos(a)*36,y:py+Math.sin(a)*30,t:types[(R()*types.length)|0],pat:j===0?pat:null,grp:kk})}}
 const [ax,ay]=ctr('0,0'),[bx,by]=ctr(path[path.length-1]);Z.sx=ax;Z.sy=ay+20;Z.portals=[{x:ax-60,y:ay-40,to:D.host}];Z.vdExit={x:bx+70,y:by+40};
 Z.labels.push({x:ax,y:ay-80,t:'A · '+D.a},{x:bx,y:by-110,t:'B · '+D.b});
 for(const kk of E.keys()){const [px,py]=ctr(kk);if(R()<.6)Z.torches.push({x:px+(R()<.5?-1:1)*1.6*T,y:py-1.6*T,post:1})}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(M[y*N+x]===1&&R()<.05&&(M[y*N+x+1]===0||M[(y+1)*N+x]===0))Z.decor.push({x:(x+.5)*T,y:(y+.9)*T,k:D.decor,s:.8+R()*.5,ph:R()*6})}}
// nivå: lika högt som den starkaste i gruppen, inom dungeonens spann
function vdGroupL(){let L=hero.lvl;if(P.party)for(const m of P.party.mem){const q=peers.get(m.p);if(q&&q.l)L=Math.max(L,q.l|0)}return L}
{const _ct=campTick;campTick=function(){if(Z&&VD[Z.z]&&!VD[Z.z].old){const D=VD[Z.z];const L=Math.max(D.lv[0],Math.min(D.lv[1],vdGroupL()+1));for(const c of Z.camps)c.lv=c.vb?Math.min(62,L+2):L}return _ct.apply(this,arguments)}}
function vdInit(m){m.vm=1;m.urInit=1;const D=VD[Z.z];const c=Z.camps.find(x=>x.id===m.cid);if(!c||!D)return;const b=MT[m.t],K=vdK(m.lv);
 if(c.vb){const B=D.boss[c.vb-1];m.vb=c.vb;m.vbc=B;m.bn=B.n;m.name=B.n.split(',')[0];m.bsc=B.sc;m.r=Math.round(b.r*Math.min(B.sc,2.2));m.mhp*=2.2;m.hp=Math.min(m.hp,m.mhp);m.dmg=vdDmg(m.lv,m.t)*1.5;m.mt={};m.aggro=0;m.el=1;if(B.tint)m.vtint=B.tint}
 else{m.el=1;m.mhp*=3.2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,m.t);m.pat=c.pat;m.grp=c.grp;if(b.rng){m.ranged=1;m.cast=2+Math.random()*2}}
 m.xp=Math.round(m.xp*(m.vb?6:2.5));m.hx=c.x;m.hy=c.y}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!Z||!VD[Z.z]||VD[Z.z].old)return;try{const D=VD[Z.z];for(const m of mobs)if(!m.urInit&&m.cid&&String(m.cid).startsWith(Z.z+':'))vdInit(m);
 if(Z.vdExit&&Z.cs[Z.z+':boss'+(D.bossN||5)]&&Z.cs[Z.z+':boss'+(D.bossN||5)].dead>Date.now()&&Math.hypot(P.x-Z.vdExit.x,P.y-Z.vdExit.y+30)<40&&portalCd<=0){msg('Du har tagit dig igenom '+D.n+'!');travel(D.host)}}catch(e){}}}
function vdAdd(t,x,y,lv){const m=mkMobFrom(t,lv,x,y,{});m.urAdd=1;m.urInit=1;m.vm=1;m.aggro=1;m.el=1;m.mhp*=2;m.hp=m.mhp;m.dmg=vdDmg(lv,t);m.xp=0;m.rewarded=1;if(MT[t].rng){m.ranged=1;m.cast=1.5}mobs.push(m);return m}
// bossarnas mekaniker byggs av byggklossar
function vdBoss(m,dt,d){const B=m.vbc;for(const k in m.mt)m.mt[k]-=dt;const f=m.hp/m.mhp,a=Math.atan2(P.y-m.y,P.x-m.x),say=(t,c)=>{try{faSay(t)}catch(e){}return pop(m.x,m.y-m.r*2-40,t,c||'#ff8a5a')},z=Z.z;
 if(m.vchan>0){const db=m.db||{};if(db.stun||db.freeze||db.fear||db.silence){fxMark(m,'interrupt');m.vchan=0;m.sp=m.sp0||m.sp;pop(m.x,m.y-m.r*2-40,'Avbruten!','#ffd34d')}else{m.vchan-=dt;m.acd=Math.max(m.acd,.3);m.cfx=(m.cfx||0)-dt;if(m.cfx<=0){m.cfx=.3;fxAdd({k:'ring',x:m.x,y:m.y,r:m.r*2.4,c:'#ffe27a',t:.3,m:.3})}if(m.vchan<=0){m.sp=m.sp0||m.sp;if(m.vdrain){m.vdrain=0;hurtP(m.dmg*(m.vdx||1.8));m.hp=Math.min(m.mhp,m.hp+m.mhp*.02);say('Själsdräneringen lyckades!','#ff3a5a')}else{m.dmg*=m.vbuf||1.3;m.hard=(m.hard||0)+1;say('Härdad! ('+m.hard+')','#ff5a3a')}}}return}
 B.me.forEach((e,i)=>{const id='e'+i;if(e.hpMax!=null&&f>e.hpMax)return;if(e.hpMin!=null&&f<e.hpMin)return;
  const cnt=e.cn===1?Math.max(2,vdGroupN()-1):e.cn===2?Math.max(2,Math.ceil(vdGroupN()/2)):(e.c||2);
  if(e.once){if(m.mt['o'+i])return;m.mt['o'+i]=1;if(e.k==='adds'){say(e.n);for(let j=0;j<cnt;j++){const aa=Math.random()*6.28;vdAdd(VDM[e.t],m.x+Math.cos(aa)*130,m.y+Math.sin(aa)*85,m.lv)}}return}
  if(e.k==='chan'){if(urCD(m,id,e.cd,e.f)){m.vchan=e.dur||3;m.vbuf=e.buf||1.3;m.vdrain=e.drain?1:0;m.vdx=e.x;m.sp0=m.sp0||m.sp;m.sp=0;say(e.n+'…  AVBRYT!','#ffe27a');msg(B.n.split(',')[0]+' '+e.n.toLowerCase()+' – avbryt med en bedövning!')}return}
  if(e.k==='enrage'){if(f<e.at&&!m.rage){m.rage=1;m.dmg*=1.3;m.sp*=1.25;say(e.n+'!','#ff3a3a')}return}
  if(e.k==='fly'){if(f<e.at&&!m.flew){m.flew=1;m.flyT=8;say(e.n+'!','#c8b8ff');msg(e.n+'! Spring undan markeringarna.');for(let s=0;s<6;s++)setTimeout(()=>{if(Z&&Z.z===z&&P.dead<=0)for(let j=0;j<3;j++)urTel({k:'circle',x:P.x+(Math.random()-.5)*240,y:P.y+(Math.random()-.5)*160,r:55,m:1.3,dmg:m.dmg*1.6})},s*1300)}return}
  if(e.k==='freeze'){if(f<e.at&&urCD(m,id,e.cd||14,0)){say(e.n+'!','#9be0ff');applyPDeb('freeze')}return}
  if(!urCD(m,id,e.cd,e.f))return;
  if(typeof avMech==='function'&&avMech(m,e,id,d,a,say))return;
  if(e.k==='adds'){say(e.n);for(let j=0;j<(e.c||2);j++){const aa=Math.random()*6.28;vdAdd(VDM[e.t],m.x+Math.cos(aa)*130,m.y+Math.sin(aa)*85,m.lv)}}
  else if(e.k==='ring'){say(e.n+'!');urTel({k:'ring',x:m.x,y:m.y,r:e.r||170,m:1.6,dmg:m.dmg*(e.x||2),deb:e.deb,fxTag:e.n==="Åskvåg"?"shock":null})}
  else if(e.k==='charge'){say(e.n+'!');const ln=Math.min(420,d+120),aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:ln,w:30,m:1.2,dmg:m.dmg*(e.x||1.8),cb:()=>{const nx=m.x+Math.cos(aa)*ln*.9,ny=m.y+Math.sin(aa)*ln*.9;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}
  else if(e.k==='line'){say(e.n+'!');urTel({k:'line',x:m.x,y:m.y,a,len:460,w:28,m:1.3,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='cone'){say(e.n+'!');urTel({k:'cone',x:m.x,y:m.y,a,r:230,sp:.75,m:1.2,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='rain'){say(e.n+'!');for(let j=0;j<(e.cn?cnt:(e.c||4));j++)urTel({k:'circle',x:P.x+(Math.random()-.5)*220,y:P.y+(Math.random()-.5)*140,r:58,m:1.6,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='storm'){say(e.n+'!');for(let j=0;j<6;j++){const aa=j/6*6.28;urTel({k:'circle',x:P.x+Math.cos(aa)*110,y:P.y+Math.sin(aa)*70,r:50,m:1.4,dmg:m.dmg*(e.x||1.4)})}urTel({k:'circle',x:P.x,y:P.y,r:50,m:1.6,dmg:m.dmg*(e.x||1.4)})}
  else if(e.k==='dot'){if(d<100&&losClear(m.x,m.y,P.x,P.y)){say(e.n);applyPDeb(e.deb||'poison');hurtP(m.dmg*(e.x||.8))}else m.mt[id]=1}
  else if(e.k==='glade'){say(e.n,'#7dff9a');m.glades=[];for(let j=0;j<2;j++){const aa=Math.random()*6.28;const gl={k:'glade',x:m.hx+Math.cos(aa)*150,y:m.hy+Math.sin(aa)*100,r:60,t:9,m:9,dmg:0};UTG.push(gl);m.glades.push(gl)}msg(e.tip||'Stå i de gröna cirklarna!')}});
 if(m.glades)for(const gl of m.glades)if(!gl.done&&!urInside(gl,P.x,P.y))m.hp=Math.min(m.mhp,m.hp+m.mhp*.012*dt)}
{const _ai=mobAI;mobAI=function(m,dt){const r=_ai.apply(this,arguments);if(m&&m.vbc&&!m.dead&&m.aggro&&P.dead<=0&&!(m.flyT>0)&&(m.vchan>0||!(m.db&&(m.db.stun||m.db.freeze))))try{vdBoss(m,dt,Math.hypot(P.x-m.x,P.y-m.y))}catch(e){}return r}}
// monstren ritas som sina förebilder, med dungeonens färg
{const _dm=drawMob;drawMob=function(m,tm){const b=m&&MT[m.t];if(!b||b.look==null||m.ai)return _dm.apply(this,arguments);
 if(b.look==='bird'){const t0=m.t;m.vbird=b;urBird(m,tm);return}
 const t0=m.t,lk=b.look,tn=m.tint;
 if(lk>=UT0&&URD[lk]){const o=Object.assign({},URD[lk],b.q||{});if(m.vtint){o.c=m.vtint}if(m.vb)o.glow=(b.au||'#ff6a3a')+'';urQuad(m,tm,o)}
 else{m.t=lk;m.tint=m.vtint||b.col;try{_dm.call(this,m,tm)}finally{m.t=t0;m.tint=tn}}
 if(b.au&&!(m.flyT>0)){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=m.vb?.55:.3;const rr=m.r*(m.vb?2.2:1.6);const gl=g.createRadialGradient(m.x,m.y,2,m.x,m.y,rr);gl.addColorStop(0,b.au);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.beginPath();g.ellipse(m.x,m.y,rr,rr*.5,0,0,7);g.fill();g.restore()}
 if(m.flyT>0){g.save();g.globalAlpha=.35+.15*Math.sin(tm*6);g.strokeStyle='#d8e8ff';g.fillStyle='rgba(200,220,255,.18)';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y-m.r,m.r*1.8,m.r*2,0,0,7);g.fill();g.stroke();g.restore()}}}
// markeringar och utgång ritas även i de nya dungeonerna
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!VD[Z.z]||VD[Z.z].old||!Z.vdExit)return;const st=Z.cs[Z.z+':boss'+(VD[Z.z].bossN||5)];if(st&&st.dead>Date.now()){const e=Z.vdExit,c=VD[Z.z].col;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(e.x,e.y-30,0,e.x,e.y-30,60);gl.addColorStop(0,c);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.globalAlpha=.8;g.beginPath();g.arc(e.x,e.y-30,60,0,7);g.fill();g.restore()}}catch(e){}}}
// portaler i varje zon
{const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);try{for(const k of VDK){const D=VD[k];if(Zn&&Zn.z===D.host&&!Zn['vdP'+k]){Zn['vdP'+k]=1;const po=D.pofs||[9,-4];const s=openSpot(Zn,(Zn.C+po[0])*T,(Zn.C+po[1])*T)||openSpot(Zn,Zn.C*T,Zn.C*T);if(s){Zn.portals.push({x:s.x,y:s.y,to:k});Zn.labels.push({x:s.x,y:s.y-70,t:D.n+(D.raid?' · raid':'')+' · nivå '+D.req+'+ · 5 spelare'})}}}}catch(e){}return r}}
{const _tr=travel;travel=function(to,o){const D=VD[to];if(D&&!D.old&&hero&&hero.lvl<D.req){msg(D.n+' kräver nivå '+D.req);portalCd=2;P.y+=30;return}const r=_tr.apply(this,arguments);if(D&&!D.old){UTG.length=0;setTimeout(()=>msg(D.n+' · ta med en tank, en healer och massor av dps'),800)}return r}}
{const _di=die;die=function(){if(Z&&VD[Z.z]&&!VD[Z.z].old){const g0=hero.gold;const r=_di.apply(this,arguments);hero.gold=g0;return r}return _di.apply(this,arguments)}}
// ======= lore-uppdrag för varje dungeon =======
// hero.dgq[k] = {s:1 aktiv / 2 klar, b: vilka bossar som är fällda}
function dqGet(k){hero.dgq=hero.dgq||{};return hero.dgq[k]}
/* v209: dungeonintrot spelas inte längre upp automatiskt vid zonbesök (CIN pausade spelet).
   Uppdraget registreras som förut, texten läses i Berättelsen-fliken och cinematicen kan
   spelas därifrån en gång per dungeon via playStoryCin (hero.cinSeen). */
function dqCheck(){if(!hero||!Z||CIN)return;hero.dgq=hero.dgq||{};for(const k in VD){const D=VD[k];if(Z.z===D.host&&hero.lvl>=D.req&&!hero.dgq[k]){hero.dgq[k]={s:1,b:0};dirty=1;msg('Ny berättelse: '+D.giver+' — läs under Berättelsen');try{snd('quest')}catch(e){}break}}}
function dqBoss(m){if(!hero||!Z)return;const k=Z.z,D=VD[k];if(!D)return;const i=D.old?m.ub:m.vb;if(!i)return;const q=dqGet(k);if(!q||q.s!==1)return;const bit=1<<(i-1);if(q.b&bit)return;q.b|=bit;dirty=1;let n=0;for(let j=0;j<5;j++)if(q.b&(1<<j))n++;
 const NB=D.bossN||5;msg(D.q.t+': '+n+'/'+NB+(NB>1?' bossar fällda':' fälld'));if(n>=NB){q.s=2;const lv=hero.lvl;gainXp(need(Math.min(59,lv))*.6);hero.gold+=lv*120;bagAdd(mkItem(Math.min(62,lv+2),.8,hero.cls));msg('Uppdraget klart! +'+lv*120+' guld och en fin belöning i väskan');try{snd('lvl')}catch(e){}setTimeout(()=>{try{startCin(D.giver,D.q.end,P.x,P.y,8)}catch(e){}},1500)}}
function dqTrack(qt){if(!hero||!hero.dgq)return;for(const k in hero.dgq){const q=hero.dgq[k],D=VD[k];if(!D||q.s!==1)continue;let n=0;for(let j=0;j<5;j++)if(q.b&(1<<j))n++;qt.push((D.raid?'Raid: ':'Dungeon: ')+D.q.t+' '+n+'/'+(D.bossN||5))}}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&(m.vb||m.ub))dqBoss(m)}catch(e){}return r}}
{const _tr2=travel;travel=function(){const r=_tr2.apply(this,arguments);setTimeout(()=>{try{dqCheck()}catch(e){}},2500);return r}}
{const _bg=begin;begin=function(h){const r=_bg.apply(this,arguments);setTimeout(()=>{try{dqCheck()}catch(e){}},6000);return r}}
{let _dqt=0;const _u=update;update=function(dt){_u.apply(this,arguments);_dqt-=dt||0;if(_dqt<=0){_dqt=3;try{dqCheck()}catch(e){}}}}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&h.dgq&&typeof h.dgq==='object'){n.dgq={};for(const k in h.dgq){const q=h.dgq[k];if(VD[k]&&q&&typeof q==='object')n.dgq[k]={s:Math.max(1,Math.min(2,q.s|0)),b:(q.b|0)&31}}}return n}}
{const _ql=pQuestLog;pQuestLog=function(){_ql.apply(this,arguments);try{const rows=[];for(const k in VD){const D=VD[k],q=hero.dgq&&hero.dgq[k];let n=0;if(q)for(let j=0;j<5;j++)if(q.b&(1<<j))n++;
 rows.push(LI(D.q.t+' · '+D.n,!q?(hero.lvl<D.req?'Låses upp på nivå '+D.req+' i '+ZN[D.host]:'Res till '+ZN[D.host]+' och prata med '+D.giver):q.s===2?'Klar':'Bossar fällda '+n+'/'+(D.bossN||5)+' · portalen finns i '+ZN[D.host],q&&q.s===2?'#9fe39a':D.col||'#9fe39a'))}
 pnlB.append(H3('Dungeonuppdrag'),el('div',{className:'list'},...rows))}catch(e){}}}
// hjälande förmågor: hälften så starka och 20 % dyrare
{const VHT=new Set(['grpheal','allyheal','hotally','hot','chainheal','nova']);const _al=abList;abList=function(){return _al().map(a=>{if(!a||a.t==='basic')return a;const isH=VHT.has(a.t)||(a.heal&&(a.t==='target'||a.t==='buff'));if(!isH)return a;const o=Object.assign({},a);if(o.f)o.f*=.5;if(o.heal)o.heal*=.5;if(o.mp)o.mp=Math.ceil(o.mp*1.2);return o})}}

// ======= kill streak: var 100:e kill i rad ger mer erfarenhet, upp till 10x. Slå ett monster inom 6,5 s annars bryts den =======
const KS={n:0,last:0,on:0,best:0},KSC=['#ffffff','#7dff9a','#5ad0ff','#4a8aff','#b06aff','#ff6ad0','#ff8a2a','#ffcf3a','#ff4a3a','#ff2a6a','#fff3a0'];
function ksMul(){return Math.min(10,1+Math.floor(KS.n/100))}
function ksCol(){return KSC[ksMul()]||'#fff'}
function ksSnd(k){try{if(!AC||!AUD||!AUD.sfx||!SETG.sfx)return;const t=AC.currentTime+.01;
 if(k==='tick'){aTone(t,880+KS.n%100*4,.09,{type:'triangle',v:.035})}
 else if(k==='tier'){const x=ksMul(),b=220*Math.pow(2,(x-2)/12*2);[0,4,7,12].forEach((s,i)=>aTone(t+i*.09,b*Math.pow(2,s/12),.5,{type:'sawtooth',v:.05,lp:2600,rv:.35}));aTone(t+.36,b*2,1.1,{type:'triangle',v:.07,rv:.5});aNoise(t,.5,{f:3000,v:.04,ft:'highpass'})}
 else if(k==='brk'){aTone(t,520,.6,{type:'sawtooth',f2:110,v:.05,lp:1400,rv:.3});aTone(t+.08,390,.7,{type:'triangle',f2:90,v:.04})}
 else if(k==='rec'){[0,7,12,16,19].forEach((s,i)=>aTone(t+i*.07,523*Math.pow(2,s/12),.45,{type:'triangle',v:.05,rv:.4}))}}catch(e){}}
// stor text mitt på skärmen
function ksBanner(t1,t2,col){let e=document.getElementById('ksban');if(!e){e=document.createElement('div');e.id='ksban';e.style.cssText='position:fixed;left:50%;top:64%;transform:translate(-50%,-50%);z-index:60;pointer-events:none;text-align:center;font-family:"Alegreya Sans",sans-serif;opacity:0;transition:opacity .25s';document.body.appendChild(e);
  const st=document.createElement('style');st.textContent='@keyframes ksPop{0%{transform:scale(.3);filter:blur(4px)}55%{transform:scale(1.18)}75%{transform:scale(.96)}100%{transform:scale(1);filter:none}}@keyframes ksGlow{0%,100%{opacity:.55}50%{opacity:1}}';document.head.appendChild(st)}
 e.innerHTML='';const a=document.createElement('div'),b=document.createElement('div');a.textContent=t1;b.textContent=t2||'';a.style.cssText='font-weight:900;font-size:44px;letter-spacing:2px;color:'+col+';text-shadow:0 0 18px '+col+',0 3px 6px #000;animation:ksPop .55s ease-out';b.style.cssText='font-weight:800;font-size:16px;color:#f4ead2;text-shadow:0 2px 4px #000;margin-top:2px';e.append(a,b);e.style.opacity='1';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.opacity='0'},2200)}
function ksBreak(){if(KS.n>=25){ksSnd('brk');ksBanner('STREAK BRUTEN',KS.n+' i rad'+(KS.n>=(hero.cnt.ksRec|0)?' · nytt rekord!':' · rekord '+(hero.cnt.ksRec|0)),'#ff5a4a')}else if(KS.n>=10)msg('Kill streak bruten · '+KS.n+' i rad');KS.n=0;KS.recShown=0}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&!m.dead&&hero&&!(o&&o.dot))KS.last=performance.now();return _hm.apply(this,arguments)}}
{const _rw=reward;reward=function(m,shared){if(!m||m.rewarded)return _rw.apply(this,arguments);let mine=!shared||m.myDmg>0;if(mine){KS.n++;KS.last=performance.now();hero.cnt=hero.cnt||{};const rec=hero.cnt.ksRec|0;
  if(KS.n>rec){hero.cnt.ksRec=KS.n;dirty=1;if(rec>=50&&!KS.recShown){KS.recShown=1;ksSnd('rec');pop(P.x,P.y-110,'Nytt streak-rekord!','#fff3a0')}}
  if(KS.n%100===0&&KS.n<=900){const x=ksMul();ksSnd('tier');ksBanner(x+'x XP',KS.n+' KILL STREAK'+(x>=10?' · MAX':''),ksCol());msg('Kill streak '+KS.n+'! Nu får du '+x+'x erfarenhet');fxAdd({k:'boom',x:P.x,y:P.y,r:140,t:.5,m:.5});try{checkAch()}catch(e){}}
  else if(KS.n>=10&&KS.n%10===0)ksSnd('tick')}
 KS.on=mine?1:0;try{return _rw.apply(this,arguments)}finally{KS.on=0}}}
{const _gx=gainXp;gainXp=function(x){if(KS.on&&x>0)x*=ksMul();return _gx.apply(this,[x,...[].slice.call(arguments,1)])}}
// räknaren uppe i mitten: siffra, multiplikator, stapel mot nästa 100 och en tidsstapel som krymper
function ksHud(){let e=document.getElementById('ksbar');if(!e){e=document.createElement('div');e.id='ksbar';e.style.cssText='position:fixed;left:50%;top:60px;transform:translateX(-50%);z-index:30;pointer-events:none;text-align:center;font:800 13px "Alegreya Sans",sans-serif;color:#f4ead2;text-shadow:0 1px 3px #000;display:none;min-width:150px';
  e.innerHTML='<div class="kt"></div><div style="height:4px;background:rgba(0,0,0,.55);border-radius:2px;margin-top:3px;overflow:hidden"><i class="kp" style="display:block;height:100%;width:0"></i></div><div style="height:2px;background:rgba(0,0,0,.4);margin-top:2px"><i class="kd" style="display:block;height:100%;width:0;background:#fff"></i></div>';document.body.appendChild(e);
  const g2=document.createElement('div');g2.id='ksglow';g2.style.cssText='position:fixed;inset:0;z-index:5;pointer-events:none;display:none;animation:ksGlow 1.6s ease-in-out infinite';document.body.appendChild(g2)}return e}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(KS.n>0&&(performance.now()-KS.last>6500||P.dead>0))ksBreak();
 const e=ksHud(),gl=document.getElementById('ksglow'),show=KS.n>=5;
 if(!show){if(e.style.display!=='none'){e.style.display='none';gl.style.display='none'}return}
 const left=Math.max(0,6.5-(performance.now()-KS.last)/1000),x=ksMul(),c=ksCol(),k=KS.n+'|'+x;
 if(e._k!==k){e._k=k;e.style.display='block';e.querySelector('.kt').innerHTML='';const s1=document.createElement('span'),s2=document.createElement('span');s1.textContent='Kill streak '+KS.n+' ';s2.textContent=x+'x XP';s2.style.color=c;e.querySelector('.kt').append(s1,s2);
  const kp=e.querySelector('.kp');kp.style.width=(x>=10?100:KS.n%100)+'%';kp.style.background=c;
  if(x>=2){gl.style.display='block';gl.style.boxShadow='inset 0 0 '+(30+x*6)+'px '+c}else gl.style.display='none'}
 const kd=e.querySelector('.kd'),w=Math.round(left/6.5*100);if(kd._w!==w){kd._w=w;kd.style.width=w+'%';kd.style.background=left<2?'#ff5a4a':'#f4ead2'}}catch(e){}}}
// prestationer och topplista
{const a=['ksrec','Obruten','Nå en kill streak på 100',15,h=>(h.cnt.ksRec|0)>=100];Object.defineProperty(a,2,{get(){return 'Nå en kill streak på 100 · ditt rekord: '+((hero&&hero.cnt&&hero.cnt.ksRec)|0)}});ACH.push(a,['ks500','Blodtörst','Nå en kill streak på 500',25,h=>(h.cnt.ksRec|0)>=500],['ks900','Ostoppbar','Nå en kill streak på 900 (10x XP)',50,h=>(h.cnt.ksRec|0)>=900])}
TOPF.ks='Bästa kill streak';

// ======= dungeonmätare: hur hårt slår monstren på riktigt? sammanfattning efter varje boss (för balansering) =======
const DST={h:0,s:0,mx:0,bh:0,bs:0,bmx:0,d:0,hl:0};
function dstReset(){Object.assign(DST,{h:0,s:0,mx:0,bh:0,bs:0,bmx:0,d:0,hl:0})}
{const _hp=hurtP;hurtP=function(d,pvp,src){const h0=P.hp;const r=_hp.apply(this,arguments);try{if(Z&&vdz(Z.z)&&!pvp){const got=Math.max(0,h0-P.hp);if(got>0){const boss=!src||src.vb||src.ub;if(boss){DST.bh++;DST.bs+=got;DST.bmx=Math.max(DST.bmx,got)}else{DST.h++;DST.s+=got;DST.mx=Math.max(DST.mx,got)}}}}catch(e){}return r}}
{const _he=heal;heal=function(f){const h0=P.hp;const r=_he.apply(this,arguments);try{if(Z&&vdz(Z.z))DST.hl+=Math.max(0,P.hp-h0)}catch(e){}return r}}
{const _di=die;die=function(){try{if(Z&&vdz(Z.z))DST.d++}catch(e){}return _di.apply(this,arguments)}}
{const _tr=travel;travel=function(to){const r=_tr.apply(this,arguments);try{if(vdz(to))dstReset()}catch(e){}return r}}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&(m.vb||m.ub)&&!m.dead&&!m.ft0)m.ft0=performance.now();return _hm.apply(this,arguments)}}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&(m.vb||m.ub)&&Z&&vdz(Z.z)){const sec=m.ft0?Math.round((performance.now()-m.ft0)/1000):0,av=x=>x.h?Math.round(x.s/x.h):0;
 const t=(m.bn||'Bossen')+' fälld'+(sec?' på '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'')+' · monster: snitt '+(DST.h?Math.round(DST.s/DST.h):0)+' (max '+Math.round(DST.mx)+') · boss: snitt '+(DST.bh?Math.round(DST.bs/DST.bh):0)+' (max '+Math.round(DST.bmx)+') · läkt '+Math.round(DST.hl)+' · dödsfall '+DST.d;
 setTimeout(()=>{try{msg(t);addChat('s','Mätare',t)}catch(e){}},400);dstReset()}}catch(e){}return r}}
// ======= binda om handkontrollens knappar (Kontroller-menyn). Spelet läser knapparna via en ommappad getGamepads, så 2D, 3D-byn och 3D-zonerna följer med =======
const PADA=[[0,'Anfall (håll in)'],[1,'Rulla · stänga fönster'],[10,'Parera'],[13,'Läkedryck'],[2,'Förmåga 1 (nederst i bågen)'],[3,'Förmåga 2'],[4,'Förmåga 3'],[5,'Förmåga 4 (överst i bågen)'],[12,'Riddjur'],[9,'Väskan'],[8,'Kartan'],[15,'Interagera / plocka upp'],[14,'Ultimat förmåga'],[11,'Snabbplats']];
/* standardlayout (Robin 2026-12-11): åtgärd → fysisk knapp. Bågen nerifrån L2, L1, R1, R2 · ◯ rulla · ▢ parera · ✕ anfall · △ läkedryck · pil upp riddjur · pil höger väskan · pil vänster kartan.
   Index = åtgärd (spelets interna knapp), värde = fysisk knapp. Ras (6) och förmåga 5 (7) är borttagna och ligger på Select/Start utan funktion. */
const PADDEF=[0,1,6,4,5,7,8,9,14,15,2,11,12,3,10,13,16];
const PADN=['A / ✕','B / ◯','X / ▢','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','Select / Share','Start / Options','L3','R3','Pil upp','Pil ner','Pil vänster','Pil höger','Hem'];
let padMap=null,padLearn=-1; // null = PADDEF
try{const v=JSON.parse(localStorage.getItem('mv_padmap')||'null');if(Array.isArray(v)&&v.length===17&&v.every(x=>Number.isInteger(x)&&x>=0&&x<17))padMap=v}catch(e){}
function padMapSave(){try{if(padMap&&padMap.every((x,i)=>x===PADDEF[i]))padMap=null;if(padMap)localStorage.setItem('mv_padmap',JSON.stringify(padMap));else localStorage.removeItem('mv_padmap')}catch(e){}}
const padRaw=navigator.getGamepads?navigator.getGamepads.bind(navigator):null;
if(padRaw){const OFF={pressed:false,touched:false,value:0};navigator.getGamepads=function(){const L=padRaw();const out=[];for(let i=0;i<L.length;i++){const p=L[i];if(!p){out.push(p);continue}const BT=Array.isArray(p.buttons)||(p.buttons&&p.buttons.length!=null)?p.buttons:[];
  // knapp i spelet = den fysiska knapp spelaren valt; fysiska knappar utanför 0–16 lämnas som de är
  const nb=[];const n=Math.max(17,BT.length);for(let k=0;k<n;k++)nb.push(padLearn>=0?OFF:k<17?(BT[(padMap||PADDEF)[k]]||OFF):(BT[k]||OFF)); // medan man binder om ser spelet inga knapptryck
  out.push({id:p.id,index:p.index,connected:p.connected,mapping:p.mapping,timestamp:p.timestamp,axes:p.axes,buttons:nb,vibrationActuator:p.vibrationActuator})}return out}}
// läs en fysisk knapp för ombindning
function padLearnStart(slot){if(!padRaw){msg('Den här webbläsaren stöder inte handkontroll');return}padLearn=slot;const L0=padRaw();const held=new Set();for(const p of L0)if(p&&p.buttons)for(let k=0;k<Math.min(17,p.buttons.length);k++)if(p.buttons[k]&&p.buttons[k].pressed)held.add(k);const t0=performance.now();
 renderPnl();
 const step=()=>{if(padLearn!==slot)return;if(performance.now()-t0>8000){padLearn=-1;msg('Ingen knapp trycktes');renderPnl();return}
  const L=padRaw();for(const p of L){if(!p||!p.buttons)continue;for(let k=0;k<Math.min(17,p.buttons.length);k++){const pr=!!(p.buttons[k]&&p.buttons[k].pressed);if(!pr){held.delete(k);continue}if(held.has(k))continue;
   // knapp k ska nu göra det slot gjorde; den åtgärd som hade k får slots gamla knapp (byte)
   const m=(padMap||PADDEF).slice();const other=m.indexOf(k);const old=m[slot];m[slot]=k;if(other>=0&&other!==slot)m[other]=old;padMap=m;padMapSave();padLearn=-1;
   try{if(typeof padPrev!=='undefined')padPrev=[...Array(20)].map(()=>true)}catch(e){}try{if(typeof padPrev2!=='undefined')padPrev2=[...Array(20)].map(()=>true)}catch(e){}
   msg(PADA.find(a=>a[0]===slot)[1]+' ligger nu på '+PADN[k]);renderPnl();return}}requestAnimationFrame(step)};requestAnimationFrame(step)}
{const _pc=PANELS.ctrl;PANELS.ctrl=function(T2){_pc.apply(this,arguments);try{const cur=s=>PADN[(padMap||PADDEF)[s]];
 const _nodes=[H3('Binda om handkontrollen'),Pp(padLearn>=0?'Tryck nu på den knapp på handkontrollen som ska göra: '+PADA.find(a=>a[0]===padLearn)[1]+' …':'Tryck på Ändra och sedan på knappen på kontrollen. Tar du en knapp som redan används byter de två plats. Gäller den här enheten.','small'),
  el('div',{className:'list'},...PADA.map(([s,n])=>LI(n,padLearn===s?'Väntar på knapp …':cur(s),padLearn===s?'#ffcf3a':(padMap&&padMap[s]!==PADDEF[s]?'#9fe39a':''),Bt(padLearn===s?'Avbryt':'Ändra',()=>{if(padLearn===s){padLearn=-1;renderPnl()}else padLearnStart(s)})))),
  el('div',{className:'row'},Bt('Återställ standard',()=>{padMap=null;padLearn=-1;padMapSave();msg('Handkontrollen återställd');renderPnl()}))];const f0=pnlB.firstChild;if(f0)f0.after(..._nodes);else pnlB.append(..._nodes)}catch(e){}}}
// ======= PvE-balans enligt design/PvE.md (testvärden, justera här) =======
const PVE={HP:8.5,K:30,HP_L:[1,1.08,1.17,1.28,1.42,1.60],DMG_L:[1,1.08,1.18,1.32,1.60,1.85],YOU_L:[1,.98,.95,.91,.85,.78],CRIT_L:[.05,.06,.08,.10,.13,.16],XP_L:[1,1.12,1.26,1.42,1.60,1.80],DTRASH:2.5};
const PVEZ=new Set(['aska','frost','helv','trask','oken','sjunken','himmel','vulkan','borg']);
// vanliga fiender ute i världen: mer liv, nivåmodifierare mot gruppens högsta nivå (så alla i gruppen ser samma fiende)
{const _mk=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){const m=_mk.apply(this,arguments);try{if(Z&&PVEZ.has(Z.z)&&m&&!m.wb&&!(o&&o.split)&&!m.pv){m.pv=1;const d=Math.max(0,Math.min(5,(lv|0)-vdGroupL()));m.lvd=d;m.mhp*=PVE.HP*PVE.HP_L[d];m.hp=m.mhp;m.dmg*=PVE.DMG_L[d];m.xp=Math.round(m.xp*PVE.XP_L[d])}}catch(e){}return m}}
const pveMob=m=>!!(m&&m.pv&&!m.vm&&!m.wb&&!m.arb&&!m.ai&&!m.raidb);
// rustning mot monster räknas mot monstrets nivå: def/(def+30·nivå) i stället för def/(def+60). Fiendens crit ×1,5.
let PVE_SRC=null;
{const _hp=hurtP;hurtP=function(d,pvp,src){const m=PVE_SRC;if(m&&!pvp&&d>0&&S){const df=Math.max(0,S.def||0),o=df/(df+60),n=df/(df+PVE.K*Math.max(1,m.lv|0));d*=(1-n)/Math.max(.02,1-o);if(Math.random()<PVE.CRIT_L[m.lvd|0]){d*=1.5;pop(P.x,P.y-74,'Kritisk!','#ff6a4a')}}return _hp.call(this,d,pvp,src,arguments[3])}}
function pveTel(m){const df=Math.max(0,S.def||0),o=df/(df+60),n=df/(df+PVE.K*Math.max(1,m.lv|0));return(1-n)/Math.max(.02,1-o)}
// din skada mot högre fiender
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&m.lvd>0&&typeof d==='number')d*=PVE.YOU_L[m.lvd];return _hm.call(this,m,d,o)}}
// fiende-AI: Krossande slag (+3), Återhämtning (+4), Raseri (+5)
{const _ai=mobAI;mobAI=function(m,dt){const isP=pveMob(m),prev=PVE_SRC;PVE_SRC=isP?m:null;
 try{if(isP&&m.lvd>=3&&!m.dead){
   // pågående Återhämtning: står still, avbryts av bedövning, frysning, rädsla eller tystnad
   if(m.chan>0){const db=m.db||{};if(db.stun||db.freeze||db.fear||db.silence){fxMark(m,'interrupt');m.chan=0;pop(m.x,m.y-m.r*2-30,'Avbruten!','#ffd34d')}else{m.chan-=dt;m.cfx=(m.cfx||0)-dt;if(m.cfx<=0){m.cfx=.35;fxAdd({k:'ring',x:m.x,y:m.y,r:m.r*2.2,c:'#7dff9a',t:.35,m:.35})}if(m.chan<=0){const h=m.mhp*.15;m.hp=Math.min(m.mhp,m.hp+h);pop(m.x,m.y-m.r*2-30,'+'+Math.round(h)+' Återhämtning','#7dff9a',0,'other')}for(const k in db){db[k].t-=dt;if(db[k].t<=0)delete db[k]}return}}
   if(m.wind>0){m.wind-=dt;m.hit-=dt;return}
   if(m.lvd>=4&&!m.healed&&m.hp<m.mhp*.5&&P.dead<=0){m.healed=1;m.chan=2.0;pop(m.x,m.y-m.r*2-30,'Återhämtning…','#7dff9a');msg('Fienden läker sig – avbryt den!')}
   if(m.lvd>=5&&!m.rage&&m.hp<m.mhp*.25){m.rage=1;m.dmg*=1.25;m.sp*=1.25;pop(m.x,m.y-m.r*2-30,'Raseri!','#ff3a3a')}
   const dd=Math.hypot(P.x-m.x,P.y-m.y);m.kT=(m.kT==null?6:m.kT)-dt;
   if(m.aggro&&P.dead<=0&&dd<220&&m.kT<=0&&!(m.db&&(m.db.stun||m.db.freeze))){m.kT=8;m.wind=1.2;m.acd=Math.max(m.acd,1.4);const a=Math.atan2(P.y-m.y,P.x-m.x);pop(m.x,m.y-m.r*2-30,'Krossande slag!','#ff8a5a');FA_SAY='Krossande slag';urTel({k:'cone',x:m.x,y:m.y,a,r:150,sp:.8,m:1.2,dmg:m.dmg*2.5*pveTel(m)});return}}
  return _ai.apply(this,arguments)}finally{PVE_SRC=prev}}}
// markeringarna fungerar i alla zoner (inte bara dungeons)
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(Z&&!vdz(Z.z)&&UTG.length)urTick(dt||0)}catch(e){}}}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||vdz(Z.z)||!UTG.length)return;for(const o of UTG){if(o.k!=='cone'&&o.k!=='circle')continue;const k=1-o.t/(o.m||1.4);g.save();g.fillStyle=telFill(.14+.16*k);g.strokeStyle=telStroke();g.lineWidth=2;
  if(o.k==='circle'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke()}else{g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r*k,o.a-o.sp,o.a+o.sp);g.closePath();g.fill()}g.restore()}}catch(e){}}}
{const _tr=travel;travel=function(){UTG.length=0;return _tr.apply(this,arguments)}}
// Heligt ljus: 2,5 s nedkylning (läkningen sänks i skill())
{const _al=abList;abList=function(){const l=_al();if(hero&&hero.cls==='paladin'&&l[0]&&l[0].t==='basic'&&l[0].cd<2.5)l[0]=Object.assign({},l[0],{cd:2.5});return l}}
// ======= dungeonbossar: liv efter nivå och gruppstorlek, skada efter gruppstorlek; trash segare =======
function vdGroupN(){let n=1;if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(q&&q.z===Z.z)n++}return Math.max(1,Math.min(5,n))}
function vdBossHP(L,n){return 15000*Math.max(1,L)*(.4+.12*Math.max(3,n))}
function vdScale(m){if(m.vdS)return;m.vdS=1;const n=5,L=m.lv|0; /* Robin 05:04: ingen gruppskalning – dungeonbossar är alltid byggda för full grupp (5) */
 if(m.vb||m.ub){const D=VD[Z.z];if(D&&D.hpFix){m.mhp=D.hpFix;m.hp=m.mhp}else{const k=(m.vbc&&m.vbc.hpk)||1;m.mhp=vdBossHP(L,n)*k;m.hp=m.mhp;m.dmg*=(.85+.03*Math.max(3,n))}}
 else if(!m.urAdd){m.mhp*=PVE.DTRASH;m.hp=m.mhp}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(Z&&vdz(Z.z))for(const m of mobs)if(m.urInit&&!m.vdS&&!m.dead)vdScale(m)}catch(e){}}}
// ======= Raid: Avgrundsporten – Morgrim, Avgrundens väktare (design/PvE.md kap. 8). 5 spelare, nivå 60, fast svårighetsgrad, veckolås =======
vdMob('morgrim',{n:'Morgrim',col:'#3a1a5a',hp:90,dmg:14,sp:70,r:22,look:3,au:'#b46aff'});
vdMob('tomhet',{n:'Tomhetsvarelse',col:'#8a5aff',hp:30,dmg:12,sp:115,r:12,look:2,rng:1,au:'#b46aff'});
VD.avgrund={n:'Avgrundsporten',host:'borg',req:60,lv:[60,60],giver:'Ärkemagikern Ilvara',col:'#b46aff',decor:'kristall',bossN:1,raid:1,hpFix:2500000,pofs:[-9,-4],
 pal:{f:['#161226','#18142a','#141022','#1a162e'],w:['#2e2450','#2a204a','#342a58','#2c2250'],top:'#8a6ad8',face:'#0a0814',fog:.82},
 mobs:['tomhet'],a:'Porten',b:'Avgrundens hjärta',
 boss:[{n:'Morgrim, Avgrundens väktare',m:'morgrim',sc:3,tint:'#4a2a7a',me:[
  M_('claw','Avgrundsklor',{cd:15,f:5,x:2.2}),
  M_('chain','Skuggkedjor',{cd:20,f:10,hpMin:.3,x:.35}),
  M_('sweep','Avgrundsöga',{cd:20,f:15,x:2.6,deb:'silence',hpMin:.65}),
  M_('adds','Tomhetsvarelser',{cd:45,f:30,t:'tomhet',c:2,hpMin:.65}),
  M_('soak','Avgrundssplitter',{cd:20,f:5,hpMax:.65,hpMin:.3,x:3}),
  M_('chan','Själsdränering',{cd:12,f:10,dur:2.5,hpMax:.65,hpMin:.3,drain:1,x:1.8}),
  M_('collapse','Kollaps',{cd:30,f:2,hpMax:.3}),
  M_('sweep','Avgrundsöga',{cd:12,f:6,x:3,deb:'silence',hpMax:.3,wide:1})]}],
 q:{t:'Bortom porten',intro:'Under Isborgen har Isdrottningens död öppnat en spricka. Bakom den väntar Morgrim, Avgrundens väktare, den som håller porten mellan vår värld och Avgrunden. Han kan bara fällas av fem som litar på varandra. Hans skatter delas bara ut en gång i veckan.',
  end:'Porten är stängd, för den här veckan. Morgrim kommer att resa sig igen ur mörkret, men nu vet vi att han kan fällas. Ingen i Kronstad har gjort det före dig.'}};
VDK.push('avgrund');{const D=VD.avgrund;ZN.avgrund=D.n;ZLV.avgrund=D.lv;PCOL.avgrund=D.col;WINST.avgrund=D.n;PAL.avgrund=D.pal;DECOR.avgrund=D.decor;D.boss.forEach(b=>{b.t=VDM[b.m]})}
// rummet: en korridor från porten till en rund sal
GEN11.avgrund=(Z,R)=>{const N=Z.N,M=Z.M,C=Z.C||Math.floor(N/2);M.fill(1);const set=(x,y)=>{if(x>0&&y>0&&x<N-1&&y<N-1)M[y*N+x]=0};
 const RR=13;for(let y=-RR;y<=RR;y++)for(let x=-RR;x<=RR;x++)if(Math.hypot(x,y)<=RR)set(C+x,C+y);
 for(let x=C-RR-26;x<=C-RR+1;x++)for(let y=C-2;y<=C+2;y++)set(x,y);
 const cx=(C+.5)*T,cy=(C+.5)*T,sx=(C-RR-24)*T;Z.avC={x:cx,y:cy,r:RR*T};Z.avR=RR*T;
 Z.camps.push({id:'avgrund:boss1',x:cx,y:cy,t:VDM.morgrim,boss:true,rare:VD.avgrund.boss[0].n,vb:1});
 Z.sx=sx;Z.sy=cy;Z.portals=[{x:sx-60,y:cy-40,to:'borg'}];Z.vdExit={x:cx,y:cy+RR*T*.55};
 Z.labels.push({x:sx,y:cy-80,t:'Avgrundsporten · 5 spelare'},{x:cx,y:cy-RR*T-30,t:'Avgrundens hjärta'});
 for(let k=0;k<12;k++){const a=k/12*6.283;Z.torches.push({x:cx+Math.cos(a)*(RR-1)*T,y:cy+Math.sin(a)*(RR-1)*T,post:1})}
 for(let x=C-RR-24;x<C-RR;x+=3){Z.torches.push({x:(x+.5)*T,y:(C-2.2)*T,post:1},{x:(x+.5)*T,y:(C+2.8)*T,post:1})}};
// nya mekaniker för raidbossen (körs från vdBoss)
function avDmg(m,x){return m.dmg*(x||1)}
function avMech(m,e,id,d,a,say){const z=Z.z;
 if(e.k==='claw'){say(e.n+'!','#c45cff');if(d<170)msg('Avgrundsklor på dig – använd ett skydd!');const hit=()=>{if(Z&&Z.z===z&&!m.dead&&P.dead<=0&&Math.hypot(P.x-m.x,P.y-m.y)<170&&losClear(m.x,m.y,P.x,P.y))hurtP(avDmg(m,e.x))};setTimeout(hit,1200);setTimeout(hit,1600);fxAdd({k:'ring',x:m.x,y:m.y,r:170,c:'#c45cff',t:1.2,m:1.2});return true}
 if(e.k==='chain'){const ps=[...peers.values()].filter(q=>q.z===z&&!q.dead);if(!ps.length)return true;const q=ps[(Math.random()*ps.length)|0];say(e.n+'!','#b46aff');msg('Skuggkedja till '+(q.n||'en vän')+' – håll er nära varandra!');let k=0;const iv=setInterval(()=>{k++;if(k>24||!Z||Z.z!==z||P.dead>0){clearInterval(iv);return}const qq=peers.get(q.id)||q;fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:qq.x,y2:qq.y-20,c:Math.hypot(qq.x-P.x,qq.y-P.y)>250?'#ff3a5a':'#b46aff',t:.5,m:.5});if(Math.hypot(qq.x-P.x,qq.y-P.y)>250)hurtP(avDmg(m,e.x))},500);return true}
 if(e.k==='sweep'){say(e.n+'!','#ff5a8a');const n=e.wide?5:3,sp=e.wide?.8:.6;for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*sp;setTimeout(()=>{if(Z&&Z.z===z&&!m.dead)urTel({k:'line',x:m.x,y:m.y,a:aa,len:700,w:42,m:e.wide?1.2:1.5,dmg:avDmg(m,e.x),deb:e.deb})},i*450)}return true}
 if(e.k==='soak'){say(e.n+'!','#b46aff');msg('Avgrundssplitter: ställ er i de lila cirklarna (siffran = hur många)!');const need=[2,2,1];for(let i=0;i<3;i++){const aa=i/3*6.283+Math.random();const o={k:'soak',x:m.x+Math.cos(aa)*190,y:m.y+Math.sin(aa)*120,r:70,t:3,m:3,need:need[i],dmg:0,cb:null};
   o.cb=()=>{let c=urInside({k:'circle',x:o.x,y:o.y,r:o.r},P.x,P.y)?1:0;for(const q of peers.values())if(q.z===z&&!q.dead&&urInside({k:'circle',x:o.x,y:o.y,r:o.r},q.x,q.y))c++;if(c===0){pop(o.x,o.y-30,'Splittret exploderar!','#ff3a5a');hurtP(avDmg(m,e.x))}};UTG.push(o)}return true}
 if(e.k==='collapse'){const C=Z.avC;if(!C)return true;Z.avR=Math.max(6*T,(Z.avR||C.r)-1.5*T);say(e.n+'!','#ff8a3a');msg('Golvet rasar – gå in mot mitten!');return true}
 return false}
// golvet utanför den krympande ringen bränns i fas 3; hårt raseri efter 7 minuter
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!Z||Z.z!=='avgrund'||!hero)return;const C=Z.avC;
 if(C&&Z.avR<C.r&&P.dead<=0){Z.avT=(Z.avT||0)-dt;if(Z.avT<=0){Z.avT=.5;fxAdd({k:'ring',x:C.x,y:C.y,r:Z.avR,c:'#ff6a2a',t:.5,m:.5});if(Math.hypot(P.x-C.x,(P.y-C.y))>Z.avR)hurtP(500)}}
 const b=mobs.find(m=>m.vb&&!m.dead);if(b&&b.aggro){b.pull=b.pull||performance.now();const s=(performance.now()-b.pull)/1000;if(s>420&&!b.hard7){b.hard7=1;b.dmg*=10;b.sp*=1.5;msg('Avgrunden sluter sig!');pop(b.x,b.y-120,'AVGRUNDEN SLUTER SIG','#ff3a5a')}
  if(!b._tb||performance.now()-b._tb>1000){b._tb=performance.now();const left=Math.max(0,420-s|0);b.nm=VD.avgrund.boss[0].n.split(',')[0]+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}}
 if(b&&!b.aggro&&Z.avR!==C.r){Z.avR=C.r}}catch(e){}}}
// lila cirklar ritas i 2D (3D ritas i js/15-zon3d.js)
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!UTG.length)return;for(const o of UTG){if(o.k!=='soak')continue;const k=1-o.t/(o.m||3);g.save();g.fillStyle='rgba(180,106,255,'+(.15+.2*k)+')';g.strokeStyle='#d0a0ff';g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.font='900 22px Cinzel,serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(String(o.need||1),o.x,o.y+8);g.restore()}}catch(e){}}}
// veckolås och exklusivt byte
const AVLOOT=[['vapen','Avgrundsklon'],['hjalm','Morgrims krona'],['axlar','Väktarens axelskydd'],['mantel','Tomrummets mantel'],['ring','Kedjebrytarens ring']];
function avLoot(){const wk=weekNo();hero.cnt=hero.cnt||{};if((hero.cnt.rlk|0)===wk){msg('Du har redan fått Morgrims byte den här veckan');return}
 const give=()=>{hero.cnt.rlk=wk;dirty=1;const [s,n]=AVLOOT[(Math.random()*AVLOOT.length)|0];let it=null;for(let i=0;i<300;i++){const t=mkItem(62,.97,hero.cls,s);if(!it||t.r>it.r)it=t;if(t.r>=4)break}it.n=n;it.ex='morgrim';try{it.v=value(it)}catch(e){}bagAdd(it);msg('Morgrims byte: '+n+'!');pop(P.x,P.y-90,n,'#ff8a1e');try{snd('lvl')}catch(e){}};
 if(typeof db!=='undefined'&&db&&uid){const ref=db.doc('raidlock/'+uid+'_'+hero.id+'_'+weekKey());ref.get().then(s=>{if(s.exists){hero.cnt.rlk=wk;msg('Du har redan fått Morgrims byte den här veckan');return}ref.set({morgrim:true,t:Date.now()}).then(give).catch(give)}).catch(give)}else give()}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&m.vb&&Z&&Z.z==='avgrund'){setTimeout(avLoot,800);Z.avR=Z.avC?Z.avC.r:Z.avR}}catch(e){}return r}}
// ======= Fas A (Claude): dödsrapport, nivåvarning i målramen, tydligare förvarningar med ljud =======
// --- vem/vad skadar dig: sätts av fiendens AI, markeringar och bossmekaniker, läses av dödsrapporten ---
let FA_MOB=null,FA_CTX=null,FA_SAY='';const FA_HITS=[];
{const _ai=mobAI;mobAI=function(m,dt){const p=FA_MOB;FA_MOB=m;try{return _ai.apply(this,arguments)}finally{FA_MOB=p}}}
{const _vb=vdBoss;vdBoss=function(m){const p=FA_MOB;FA_MOB=m;try{return _vb.apply(this,arguments)}finally{FA_MOB=p}}}
function faSay(t){if(typeof t==='string'&&t.length<48)FA_SAY=t.replace(/[!…]+.*$/,'').trim()}
const faName=m=>m?(m.bn||m.name||(typeof tgtName==='function'?tgtName(m):'')||(MT[m.t]&&MT[m.t].n)||'Fiende'):'';
// markeringar får namn och avsändare när de skapas
{const _ut=urTel;urTel=function(o){try{if(o&&!o.who){o.who=FA_MOB?faName(FA_MOB):'';o.what=FA_SAY||'';o.born=performance.now();faSnd('tel')}}catch(e){}return _ut.apply(this,arguments)}}
// när en markering löser ut vet hurtP vilken det var
{const _tk=urTick;urTick=function(dt){let ctx=null;try{for(const o of UTG){if(o.t-dt<=0&&o.k!=='glade'&&o.k!=='soak'&&urInside(o,P.x,P.y)){ctx={who:o.who||'',what:o.what||'Markering',tele:1};break}}}catch(e){}const p=FA_CTX;FA_CTX=ctx||p;try{return _tk.apply(this,arguments)}finally{FA_CTX=p}}}
{const _hp=hurtP;hurtP=function(d,pvp,src){const h0=P.hp;const r=_hp.apply(this,arguments);try{const got=h0-P.hp;if(got>0){const c=FA_CTX||(FA_MOB?{who:faName(FA_MOB),what:FA_MOB.chan>0||FA_MOB.vchan>0?'Kanalisering':'Slag',lvd:FA_MOB.lvd|0}:pvp?{who:'En annan spelare',what:'Slag'}:{who:'',what:'Skada'});FA_HITS.push({t:performance.now(),d:got,who:c.who,what:c.what,tele:!!c.tele,lvd:c.lvd|0,hp:h0});if(FA_HITS.length>12)FA_HITS.shift()}}catch(e){}return r}}
// --- dödsrapport ---
function faTip(h,all){const w=(h.what||'').toLowerCase();
 if(h.tele)return 'Du stod kvar i den röda markeringen. Rulla (Shift) eller gå ur den innan den fylls helt.';
 if(/dränering|kanalis|återhämt|härda/.test(w))return 'Bossen kanaliserade. Avbryt med en bedövning (t.ex. Rättvisans hammare) medan den gula ringen pulserar.';
 if(/kedj/.test(w))return 'Skuggkedjan bröts av avståndet. Håll dig nära den du är kedjad till.';
 if(/kollaps|golv/.test(w))return 'Golvet brann utanför ringen. Gå in mot mitten när kanten spricker.';
 if(h.lvd>=4)return 'Fienden var +'+h.lvd+' nivåer över dig. Kliv ur Krossande slag och spara en bedövning till Återhämtning – eller ta med en vän.';
 const big=all.filter(x=>x.d>S.mhp*.25).length;if(big>=2)return 'Flera stora träffar i rad. Blocka/parera (R) eller använd en sköld när fienden laddar.';
 return 'Använd läkedryck (E) tidigare, och dra färre fiender samtidigt.'}
/* dödsrapporten stängs med kontroll-X eller Mellanslag (Robin 16:28) */
let faPrevX=true,faPrevSp=true;
setInterval(()=>{const e=document.getElementById('faDeath');
 const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g&&g.connected):null;
 const x=!!(gp&&gp.buttons[0]&&gp.buttons[0].pressed);
 const sp=typeof spAct!=='undefined'&&!!spAct;
 if(e&&!e.hidden&&((x&&!faPrevX)||(sp&&!faPrevSp))){e.hidden=true;clearTimeout(e._t)}
 faPrevX=x;faPrevSp=sp},50);
function faReport(){try{const now=performance.now(),recent=FA_HITS.filter(h=>now-h.t<10000);if(!recent.length)return;const last=recent[recent.length-1],top=[...recent].sort((a,b)=>b.d-a.d).slice(0,3);
 let e=document.getElementById('faDeath');if(!e){e=document.createElement('div');e.id='faDeath';e.style.cssText='position:fixed;left:50%;top:108px;transform:translateX(-50%);z-index:46;width:min(420px,86vw);background:#140c0aee;border:2px solid #8a3a2a;border-radius:12px;padding:10px 14px;color:#f3ead8;font:15px/1.4 "Alegreya Sans",sans-serif;box-shadow:0 8px 30px #000c';e.addEventListener('click',()=>{e.hidden=true});document.body.append(e)}
 e.textContent='';const h=document.createElement('div');h.style.cssText='font:700 17px Cinzel,serif;color:#ff8a6a';h.textContent='Du dog';const c=document.createElement('div');c.style.marginTop='2px';c.textContent='Dödsorsak: '+(last.what||'Skada')+(last.who?' från '+last.who:'')+' · '+Math.round(last.d)+' skada';
 const ul=document.createElement('div');ul.style.cssText='margin-top:6px;font-size:14px;opacity:.9';ul.textContent='Största träffarna: '+top.map(x=>Math.round(x.d)+' ('+(x.what||'Skada')+(x.who?', '+x.who:'')+')').join(' · ');
 const tp=document.createElement('div');tp.style.cssText='margin-top:8px;color:#ffd27a;font-size:14px';tp.textContent='Tips: '+faTip(last,recent);const cl=document.createElement('div');cl.style.cssText='margin-top:6px;font-size:12px;opacity:.6';cl.textContent='Tryck för att stänga · ✕ på kontrollen eller Mellanslag på PC';
 const xb=document.createElement('button');xb.type='button';xb.textContent='✕';xb.setAttribute('aria-label','Stäng dödsrapporten');xb.style.cssText='position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:#ffb09a;font-size:20px;line-height:1;cursor:pointer';xb.addEventListener('click',ev=>{ev.stopPropagation();e.hidden=true;clearTimeout(e._t)});h.style.paddingRight='44px';e.append(xb,h,c,ul,tp,cl);e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true},12000);FA_HITS.length=0}catch(x){}}
{const _di=die;die=function(){const was=P.dead>0;const r=_di.apply(this,arguments);try{if(!was&&P.dead>0&&!(P.duel))setTimeout(faReport,0)}catch(e){}return r}} /* die anropas inifrån hurtP: vänta tills den dödande träffen hunnit registreras (ChatGPT #23) */
// --- nivåvarning i målramen ---
const FA_LV=['', 'Lite starkare', 'Starkare', 'Krossande slag (kliv ur konen)', 'Krossande slag · läker sig vid 50 % – avbryt!', 'Krossande slag · läker sig – avbryt! · raseri under 25 %'];
const FA_LVC=['', '#ffe28a', '#ffc85a', '#ff9a3a', '#ff5a3a', '#ff3a6a'];
{const _tu=tgtUI;tgtUI=function(force){const r=_tu.apply(this,arguments);try{const f=document.getElementById('tgtF');if(!f||f.hidden)return r;let w=f.querySelector('.fa-lv');if(!w){w=document.createElement('div');w.className='fa-lv';w.style.cssText='font:700 12px/1.25 "Alegreya Sans",sans-serif;margin-top:2px';f.insertBefore(w,f.querySelector('.tb'))}
 const m=TGT,d=m&&m.lvd|0;const t=d>0?'+'+d+' nivå'+(d>1?'er':'')+' · '+FA_LV[d]:'';if(w._t!==t){w._t=t;w.textContent=t;w.hidden=!t;w.style.color=FA_LVC[d]||''}}catch(e){}return r}}
// --- tydligare förvarningar: »flytta dig« = röd markering som blinkar snabbare mot slutet + varningsljud; »avbryt« = gul ring + AVBRYT! över fienden + klockljud ---
function faSnd(k){try{if(!AC||!AUD||!AUD.sfx||!SETG.sfx)return;const t=AC.currentTime+.01;
 if(k==='tel'){if(performance.now()-(faSnd.lt||0)<250)return;faSnd.lt=performance.now();aTone(t,180,.35,{type:'sawtooth',f2:120,v:.045,lp:900})}
 else if(k==='tick'){aTone(t,660,.08,{type:'square',v:.03,lp:2000})}
 else if(k==='kick'){[0,7,12].forEach((s,i)=>aTone(t+i*.06,880*Math.pow(2,s/12),.25,{type:'triangle',v:.05,rv:.3}))}}catch(e){}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!Z||P.dead>0)return;
 // en kort tick strax innan en markering du står i löser ut, och "Flytta dig!" en gång
 for(const o of UTG){if(o.k==='glade'||o.k==='soak')continue;if(!o.faW&&o.t<.45&&urInside(o,P.x,P.y)){o.faW=1;faSnd('tick');pop(P.x,P.y-96,'Flytta dig!','#ff6a4a')}}
 // kanalisering som går att avbryta: klocka när den börjar
 for(const m of mobs){const ch=(m.chan>0||m.vchan>0)&&!m.dead;if(ch&&!m.faCh){m.faCh=1;if(Math.hypot(m.x-P.x,m.y-P.y)<700)faSnd('kick')}else if(!ch&&m.faCh)m.faCh=0}}catch(e){}}}
// pulserande kant på markeringarna (2D) – snabbare puls ju närmare träffen
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!UTG.length)return;for(const o of UTG){if(o.k==='glade'||o.k==='soak')continue;const left=Math.max(0,o.t),hz=left<.5?14:left<1?8:4,a=.45+.45*Math.abs(Math.sin(tm*hz));g.save();g.strokeStyle='rgba(255,235,200,'+a.toFixed(2)+')';g.lineWidth=3;g.setLineDash([10,6]);g.lineDashOffset=-tm*40;
  if(o.k==='circle'||o.k==='ring'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.stroke()}
  else if(o.k==='cone'){g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.stroke()}
  else if(o.k==='line'){g.translate(o.x,o.y);g.rotate(o.a);g.strokeRect(0,-o.w/2,o.len,o.w)}g.restore()}}catch(e){}}}
// AVBRYT! över en fiende som kanaliserar
{const _dm=drawMob;drawMob=function(m,tm){_dm.apply(this,arguments);try{if(m&&!m.dead&&(m.chan>0||m.vchan>0)){const y=m.y-(m.r||16)*2.6-34,s=1+.12*Math.sin(tm*10);g.save();g.translate(m.x,y);g.scale(s,s);g.font='900 17px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#1a0f08';g.strokeText('AVBRYT!',0,0);g.fillStyle='#ffd34d';g.fillText('AVBRYT!',0,0);g.restore();g.save();g.strokeStyle='rgba(255,211,77,.9)';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y,(m.r||16)*2.4,(m.r||16)*1.1,0,0,7);g.stroke();g.restore()}}catch(e){}}}
requestAnimationFrame(frame);

// ===== v191 · mobilvänlig väska och handlare (Robins #21, ChatGPT #24) =====
// På korta/smala skärmar öppnas föremålsdetaljen som egen helskärmsvy med Tillbaka överst
// och knapparna i en fast list längst ner. Rutnätet får då hela panelen.
{
 const MQ='(max-width:900px),(max-height:600px)';
 const st=document.createElement('style');st.id='mvSheetCss';
 st.textContent=`.sheetBack,.sheetX{display:none}
@media ${MQ}{
 .det.sheet{position:fixed;top:0;left:0;right:0;bottom:0;z-index:60;background:#140c0a;margin:0;border:0;max-height:none!important;overflow:hidden;display:flex;flex-direction:column;
  padding:max(8px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) 0 max(14px,env(safe-area-inset-left))}
 .det.sheet .sheetTop{display:flex;gap:8px;flex:none;padding-bottom:6px;border-bottom:1px solid #3a2c26}
 .det.sheet .sheetBack{display:flex;align-items:center;justify-content:center;min-height:46px;font-size:17px;flex:1 1 auto}
 .det.sheet .sheetX{display:flex;align-items:center;justify-content:center;min-height:46px;min-width:52px;font-size:18px;flex:none}
 .det.sheet .sheetBody{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:8px 0;display:flex;flex-direction:column;gap:8px}
 .det.sheet .sheetBar{flex:none;background:#140c0a;border-top:1px solid #3a2c26;padding:8px 0 max(10px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}
 .det.sheet .sheetBar .row{display:flex;flex-wrap:wrap;gap:8px;margin:0}
 .det.sheet .sheetBar .btn{flex:1 1 30%;min-height:48px;font-size:16px}
 .det.sheet .sheetBar input{min-height:44px;font-size:16px;flex:1 1 40%}
 .det.sheet .cmp,.det.sheet .icard{flex:0 0 auto}
 #pnl .btn{min-height:44px}
 #pnl .tabs .btn,#pnl .tab{min-height:42px}
 #pnl .grid.bag{grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
 #pnl .li,#pnl li{min-height:44px}
 #pnl .tabs{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}
 #pnl .tabs::-webkit-scrollbar{display:none}
 #pnl .tabs>*{flex:none}
}
@media (orientation:landscape) and (max-height:600px){
 .panel.bagPnl #pnlB>.bag2{display:grid!important;grid-template-columns:minmax(230px,40%) minmax(0,1fr);gap:10px}
 .panel.bagPnl .bagR>h3{margin:0 0 2px}
 .panel.bagPnl .bagR .srch{padding:6px 10px;margin:0 0 4px}
 .panel.bagPnl .bagR .row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px}
 .panel.bagPnl .bagR .row .btn{flex:none;min-height:38px}
 .panel.bagPnl #pnlB>p.small{display:none}
 .panel.bagPnl #pnlB>.row{margin:4px 0 0}
 .panel.bagPnl #pnlB>.row .btn{min-height:40px}
 .panel.bagPnl .bagR .grid.bag{min-height:0}
}
@media (orientation:portrait) and (max-width:900px){
 .panel.bagPnl .bagL{flex:0 0 min(42%,270px)}
}
@media (orientation:portrait) and (max-width:900px),(orientation:landscape) and (max-height:600px){
 .panel.bagPnl .bagL{display:grid;grid-template-rows:minmax(0,1fr);overflow:clip}
 .panel.bagPnl #pnlB:has(>.det>.cmp2)>.bag2 .bagL{display:grid}
 .panel.bagPnl .bagL h3,.panel.bagPnl .bagL .rotB{display:none}
 .panel.bagPnl .cpaper{grid-template-columns:clamp(34px,6vw,48px) minmax(0,1fr) clamp(34px,6vw,48px);grid-template-rows:minmax(0,1fr);align-items:stretch;gap:4px;padding:4px;min-height:0}
 .panel.bagPnl .ccol{grid-template-rows:repeat(5,minmax(0,1fr));gap:3px;min-height:0}
 .panel.bagPnl .cpaper .cslot{min-height:0!important;padding:0;display:grid;place-items:center}
 .panel.bagPnl .cslot .cellBase,.panel.bagPnl .cslot .cellStat{display:none}
 .panel.bagPnl .cslot>.iicon{display:block;width:min(34px,88%)!important;height:auto!important;aspect-ratio:1}
 .panel.bagPnl .cslot .slotLab{display:block;font-size:10px;line-height:1.1;color:#c9b58c}
 .panel.bagPnl .cmid{grid-template-rows:minmax(0,1fr) auto;align-content:stretch;gap:3px;min-height:0;min-width:0}
 .panel.bagPnl .cmid canvas{height:100%;min-height:0;object-fit:contain}
 .panel.bagPnl .charStats{grid-template-columns:repeat(3,minmax(0,1fr))}
}`;
 document.head.appendChild(st);
 const SELV=['sel','sellSel','binSel','spSel','secSel','inspSel'];
 const clearSel=()=>{for(const v of SELV){try{if(eval('typeof '+v)!=='undefined')eval(v+'=null')}catch(e){}}};
 const mobile=()=>{try{return matchMedia(MQ).matches}catch(e){return false}};
 const sheetify=(d,it)=>{try{
  if(!it||!d||!mobile())return d;
  d.classList.add('sheet');
  const back=Bt('← Tillbaka',()=>{clearSel();d.remove();try{renderPnl()}catch(e){}});back.classList.add('sheetBack');
  const x=Bt('✕',()=>{clearSel();d.remove();try{closePnl()}catch(e){}});x.classList.add('sheetX');x.setAttribute('aria-label','Stäng');
  const kids=[...d.childNodes],rows=kids.filter(c=>c.classList&&c.classList.contains('row'));
  const body=el('div',{className:'sheetBody'});kids.filter(c=>!rows.includes(c)).forEach(c=>body.append(c));
  d.append(el('div',{className:'sheetTop'},back,x),body);
  if(rows.length){const bar=el('div',{className:'sheetBar'});rows.forEach(r=>bar.append(r));d.append(bar)}
 }catch(e){}return d};
 {const _f=itemDetail;itemDetail=function(it,buttons){return sheetify(_f.apply(this,arguments),it)}}
 {const _f=itemCompare;itemCompare=function(it){return sheetify(_f.apply(this,arguments),it)}}
 // Stäng arket med webbläsarens/telefonens bakåt-tangent (Escape på PC)
 addEventListener('keydown',e=>{if(e.key==='Escape'){const s=document.querySelector('.det.sheet .sheetBack');if(s){e.stopPropagation();s.click()}}},true);
}

// ===== v200 · DI-layout (Robin 18:34): förmågorna i en båge runt attackknappen,
// försvar (rulla, parera, rasförmåga) i en yttre båge vid sidan, ult ovanför attack,
// drycken uppe vid attacken (som i Diablo Immortal) och maten längst ut.
// Primary är nu dominant (~2× förmågorna, som DI) och rulla är en diamant (CSS i index.html). =====
{
 const st=document.createElement('style');st.id='mvRingCss';document.head.appendChild(st);
 // cx,cy = attackknappens mitt mätt från höger/nederkant. Vinkel 180 = rakt åt vänster, 90 = rakt upp.
 const place=(cx,cy,R,deg,size)=>{const a=deg*Math.PI/180,L=-R*Math.cos(a),U=R*Math.sin(a);return{r:Math.max(4,Math.round(cx+L-size/2)),b:Math.max(4,Math.round(cy+U-size/2))}};
 const build=()=>{
  const h=innerHeight,k=Math.max(.72,Math.min(1,(h-40)/340)); // krymp på låga skärmar
  const A=Math.round(96*k),cx=6+A/2,cy=6+A/2;
  const S=Math.max(54,Math.round(58*k)),R1=Math.round(170*k);
  const D=Math.max(50,Math.round(50*k)),R2=Math.round(214*k);
  const css=[`#pad #bAtk{right:6px;bottom:6px;width:${A}px;height:${A}px}`];
  // bA0 närmast tummen (vänster), sedan uppåt i bågen; bA4 (blå kant) högst upp
  ['bA0','bA1','bA2','bA3'].forEach((id,i)=>{const p=place(cx,cy,R1,184-i*30,S);css.push(`#pad #${id}{right:${p.r}px;bottom:${p.b}px;width:${S}px;height:${S}px}`)});
  // Innerbågen håller försvaret nära attack, med rasförmågan i ytterbågen.
  const defenseSize=Math.max(44,Math.round(48*k));
  const defenseRadius=A/2+defenseSize/2+10;
  for(const [id,p,size] of [
   ['bRoll',place(cx,cy,defenseRadius,180,defenseSize),defenseSize],
   ['bPar',place(cx,cy,defenseRadius,130,defenseSize),defenseSize],
  ])css.push(`#pad #${id}{right:${p.r}px;bottom:${p.b}px;width:${size}px;height:${size}px}`);
  // Lägg ult och mat längs bågens vänsterkant, ovanför chatten.
  const utilitySize=Math.max(42,Math.round(44*k));
  const utilityRight=Math.round(cx+R1+48-utilitySize/2);
  css.push(`#pad #bPot{right:6px;bottom:${6+A+Math.round(10*k)}px;width:${utilitySize}px;height:${utilitySize}px}`);
  ['bUlt','bQk'].forEach((id,i)=>{
   const bottom=Math.round(145*k+i*(utilitySize+8)-utilitySize/2);
   css.push(`#pad #${id}{right:${utilityRight}px;bottom:${bottom}px;width:${utilitySize}px;height:${utilitySize}px}`);
  });
  css.push(`#pad #bPar{border-color:#e8e1cf}#pad #bRoll{border-color:#7fd0ff}`);
  st.textContent=css.join('\n');
 };
 build();addEventListener('resize',build);addEventListener('orientationchange',()=>setTimeout(build,200));
 // En gång: gamla egna knapplägen nollställs så att den nya layouten syns (de kan flyttas igen i Inställningar)
 try{if(!localStorage.getItem('mv_lay200')){localStorage.setItem('mv_lay200','1');if(typeof LAY!=='undefined'&&Object.keys(LAY).some(k=>k!=='s')){const s=LAY.s;LAY={};if(s)LAY.s=s;saveLay();applyLay()}}}catch(e){}
}

// ===== v223 · Nytt stat-system (Robin 23:26, #64): föremål ger inga stats – styrkan kommer från level
// och från uppgraderingar per plats som betalas med Raidessens från raidbossar (förut valvorber). Litet tak (+12,5 %). =====
const VO_MAX=50,VO_STEP=.0025,VO_SLOTS=[...SLOTS,'skold'];
const voCost=u=>1+Math.floor(u/20); // v329: Raidessens för nivå u→u+1 (90 per plats, ~810 totalt ≈ 3 mån på Normal)
const voN={vapen:'Vapen',hjalm:'Hjälm',axlar:'Axlar',rustning:'Rustning',handskar:'Handskar',stovlar:'Stövlar',mantel:'Mantel',ring:'Ring',skold:'Sköld'};
{
 let vcK='',vcE=null;
 // en "normalgrej" per plats på spelarens level (Uncommon-nivå), förstärkt med platsens uppgradering
 const virtEq=()=>{const up=hero.vu||(hero.vu={}),l=hero.lvl|0,key=l+'|'+VO_SLOTS.map(k=>(up[k]|0)+(hero.eq[k]?hero.eq[k].id:'')).join(',')+'|'+(hero.eq.dolk2?hero.eq.dolk2.id:'');
  if(key===vcK&&vcE)return vcE;const e={};
  for(const k of [...VO_SLOTS,'dolk2']){const r=hero.eq[k];if((k==='skold'||k==='dolk2')&&!r)continue;
   const it={id:'v'+k,s:k,b:r?r.b:(SL[k]||[''])[0],r:1,lv:Math.max(1,l),dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0,vg:1};
   baseStats(it,RAR[1].m*(1+VO_STEP*(up[k]|0)));
   if(r){for(const f of ['fx','en','imm','pvp'])if(r[f]!=null)it[f]=r[f];if(r.pvp)it.res=r.res|0}
   e[k]=it}
  vcK=key;vcE=e;return e};
 {const _st=st;st=function(){if(!hero||!hero.eq)return _st.apply(this,arguments);const real=hero.eq;hero.eq=virtEq();try{return _st.apply(this,arguments)}finally{hero.eq=real}}}
 {const _sl=statLines;statLines=function(it){if(it&&!it.vg){const o=[];if(it.fx&&FXN[it.fx])o.push(FXN[it.fx]+'-effekt');if(it.ru&&RUNES[it.ru])o.push(RUNES[it.ru].n+': '+RUNES[it.ru].d);if(it.pvp)o.push('PvP-motstånd');if(VO_SLOTS.includes(it.s))o.push('Platsnivå '+((hero.vu||{})[it.s]|0));return o}return _sl.apply(this,arguments)}}
 // Valvorber borttagna 2026-12-16 (rensning, Robin 02:53): de gick inte att använda till något sedan v329.
 // Gamla värden i sparfilen (hero.vo) ligger kvar men läses inte. Platsuppgraderingen betalas med Raidessens.
 // ---- panel: Platsuppgradering ----
 PANELS.vorb=function(T){try{T.textContent='Platsuppgradering'}catch(e){}const up=hero.vu||(hero.vu={});let tot=0;VO_SLOTS.forEach(k=>tot+=up[k]|0);
  const kids=[el('h2',{},'Platsuppgradering'),
   el('p',{className:'small'},'Föremål ger inga stats. Uppgradera platserna med Raidessens från raidbossar. Varje nivå ger +0,25 % på platsens grundvärden, högst nivå '+VO_MAX+' (+12,5 %). Nivån sitter på platsen – du kan byta föremål fritt.'),
   el('p',{},'Raidessens: '+(hero.mat.essens|0)+' · Total nivå: '+tot+' / '+VO_MAX*VO_SLOTS.length)];
  for(const k of VO_SLOTS){const u=up[k]|0,c=voCost(u),mx=u>=VO_MAX;
   kids.push(el('div',{className:'row'},el('span',{style:'flex:1'},(voN[k]||k)+' · nivå '+u+(mx?' (max)':'')),
    mx?el('span',{},'✔'):Bt('+1 ('+c+' essens)',()=>{if((hero.mat.essens|0)<c){msg('Du behöver '+c+' Raidessens.');return}hero.mat.essens-=c;up[k]=u+1;recalc();try{save&&save()}catch(e){};renderPnl()})))}
  kids.push(el('p',{className:'small'},'Raidessens (en gång per boss och vecka): Gravvaktaren, Frostdrottningen, Själaslukaren 10 · Ärkedemonen 20 · Nidhögg 25. Svårare nivå ger mer. Du kan också trycka på ett föremål du har på dig (B eller C) och uppgradera där.'));
  pnlB.append(...kids.slice(1))};
 // ▲ betyder nu bara att platsen är tom (föremål har inga stats att jämföra)
 if(typeof isUpg==='function'){isUpg=function(it){return !!(it&&VO_SLOTS.includes(it.s)&&hero&&hero.eq&&!hero.eq[it.s])}}
 if(PANELS.smith){const _sm=PANELS.smith;PANELS.smith=function(){const r=_sm.apply(this,arguments),b=Bt('⬆ Platsuppgradering ('+(hero.mat.essens|0)+' Raidessens)',()=>{closePnl();openPnl('vorb')});
  if(Array.isArray(r)){r.unshift(b);return r}try{(r&&r.prepend?r:pnlB).prepend(b)}catch(e){}return r}}
}

// ===== v225 · Rättvis styrka (Robin 23:37): alla level 60 lika starka (paragon ger ingen styrka),
// mana-kostnad i procent av maxmana (läkning dyrare), blocktak 30 %, och PvP-regler mot "omöjlig att döda" =====
{
 const HEALRX=/läk|heligt ljus|helande|förnyelse|vård|bön|livets|regn|ljusbarriär/i;
 const isHealAb=a=>a&&(a.t==='allyheal'||a.t==='hot'||HEALRX.test(a.n||''));
 // 1) paragon ger ingen styrka i stats (nivån och titeln finns kvar)
 {const _st=st;st=function(){if(!hero)return _st.apply(this,arguments);const rp=hero.par;hero.par=0;let o;try{o=_st.apply(this,arguments)}finally{hero.par=rp}
  try{if(o){if(o.block>.3)o.block=.3;
   // 4) PvP: tankrollens bonus halveras (liv +10 % i st f +20 %, försvar +7,5 % i st f +15 %)
   const sp=specOf();if(sp&&sp.r==='tank'&&typeof pvpCtx==='function'&&pvpCtx()){o.mhp=Math.round(o.mhp*1.1/1.2);o.def=Math.round(o.def*1.075/1.15)}}}catch(e){}return o}}
 // 2) mana-kostnad: grundkostnaden räknas om till procent av maxmana (designat för ~500 mana); läkning ×1,25
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{const mm=(S&&S.mmp)||400;return l.map(a=>{if(!a||!a.mp||a.mpPct)return a;const pct=a.mp/500*(isHealAb(a)?1.25:1);return Object.assign({},a,{mp:Math.max(1,Math.round(mm*pct)),mpPct:1})})}catch(e){return l}}}
 // 3) PvP: läkningen avtar 1 % per 10 s strid (minst 40 %), utöver den gamla −30 %
 let pvp0=0;{const _he=heal;heal=function(f){try{if(typeof pvpCtx==='function'&&pvpCtx()){const now=performance.now();if(!pvp0||now-pvp0>60000&&!P.duel)pvp0=now;f*=Math.max(.4,1-.01*Math.floor((now-pvp0)/10000))}else pvp0=0}catch(e){}return _he.call(this,f)}}
}

// ===== Legendariska krafter borttagna (Robin 23:39): nya föremål får ingen kraft, gamla tappar den vid inloggning =====
{
 const strip=it=>{if(it&&it.pw!=null)delete it.pw;return it};
 {const _mk=mkItem;mkItem=function(){return strip(_mk.apply(this,arguments))}}
 if(typeof mkSet==='function'){const _ms=mkSet;mkSet=function(){return strip(_ms.apply(this,arguments))}}
 {const _bg=begin;begin=function(h){try{if(h){for(const it of (h.bag||[]))strip(it);for(const k in (h.eq||{}))strip(h.eq[k]);for(const it of (h.bank||[]))strip(it)}}catch(e){}return _bg.apply(this,arguments)}}
}
// Setbonusar borttagna (Robin 23:40): set räknas för utseende (4 delar ger nytt utseende via look()) men ger inga bonusar — bonusblocket i st() (js/2-regler.js) är borttaget.
// ===== Förmågeträd försvagade (Robin 23:45): varje nod ger högst 5 % totalt vid full nivå.
// Procentnoder skalas så att max-nivån = 5 %; övriga noder (radie, sekunder, effekter) ger högst en poängs effekt totalt. =====
{
 const pctOf=d=>{const m=String(d||'').match(/(\d+(?:[.,]\d+)?)\s*%/);return m?parseFloat(m[1].replace(',','.')):0};
 const fmt=v=>(Math.round(v*100)/100).toString().replace('.',',');
 {const _sk=skNodes;skNodes=function(){const N=_sk.apply(this,arguments),A=arguments;try{return N.map(n=>{if(!n||n.weak||!n.ap)return n;const mx=Math.max(1,n.max|0),p=pctOf(n.d);
  // mät den verkliga effekten vid full nivå och skala så att inget värde ändras mer än 5 %
  let s=p>0?Math.min(1,5/(p*mx)):1/mx;const ap=n.ap;
  try{const ab=A[0],b=JSON.parse(JSON.stringify(ab)),x=JSON.parse(JSON.stringify(ab));ap(x,mx);let rel=0;
   for(const k in x){if(typeof x[k]!=='number')continue;const o=b[k];if(typeof o==='number'&&o!==0)rel=Math.max(rel,Math.abs(x[k]/o-1));else if(o==null&&k!=='dmx')rel=Math.max(rel,Math.abs(x[k]-1))}
   if(rel>0)s=Math.min(1,.05/rel)}catch(e){}
  const d=String(n.d).replace(/(\d+(?:[.,]\d+)?)/,v=>fmt(parseFloat(v.replace(',','.'))*s));
  return Object.assign({},n,{weak:1,d,ap:(a,r)=>ap(a,r*s)})})}catch(e){return N}}}
}
// ===== Spellboken grupperad (Robin 23:50): Healing, Damage, Protection, Övrigt =====
{
 /* Kategorier efter förmågans data (Robin 2026-12-16): Damage, Healing, Tank & skydd, CC, Mobilitet, Förstärkning, Övrigt */
 const ORD=['Damage','Healing','Tank & skydd','CC','Mobilitet','Förstärkning','Övrigt'];
 const HEAL=/^(allyheal|chainheal|hotally|hz|hot|grpheal|nova)$/,MOB=/^(leap|charge|tele|blink|gate|vanish|stealth)$/,
  DMG=/^(basic|target|ring|shot|dot|volley|thunder|beam|execute)$/,CCD=/^(stun|fear|freeze|slow|root|silence|sleep)$/;
 const catAb=a=>{if(!a)return 'Övrigt';const t=a.t||'';
  if(HEAL.test(t))return 'Healing';
  if(t==='taunt'||a.taunt||t==='absorb'||t==='wall'||(t==='buff'&&/^(dr|immune|dodge)$/.test(a.k||'')))return 'Tank & skydd';
  if(MOB.test(t))return 'Mobilitet';
  if(CCD.test(a.deb||''))return 'CC';
  if(DMG.test(t)||a.m>0)return 'Damage';
  if(t==='buff')return 'Förstärkning';
  return 'Övrigt'};
 window.spCatAb=catAb;
 {const _rp=renderPnl;renderPnl=function(){const r=_rp.apply(this,arguments);try{const g=pnlB.querySelector('.spgrid:not(.spcat)');if(!g)return r;const h=g.previousElementSibling;if(!h||!/Alla förmågor/.test(h.textContent))return r;
  const groups={};ORD.forEach(k=>groups[k]=[]);
  const book=spBook(),kids=[...g.children];
  kids.forEach((c,i)=>{const ab=book.length===kids.length?book[i]:book.find(x=>(c.textContent||'').indexOf(x.n)>=0);groups[catAb(ab)].push(c)});
  const frag=document.createDocumentFragment();
  for(const k of ORD){if(!groups[k].length)continue;frag.append(H3(k),el('div',{className:'spgrid spcat'},...groups[k]))}
  h.textContent='Alla förmågor';h.after(frag);g.remove()}catch(e){}return r}}
}
// ===== Förmågor nerfade/komprimerade (Robin 23:51): stora multiplikatorer krymps.
// Skada: upp till 150 % oförändrat, däröver halveras överskottet (300 % → 225 %, 400 % → 275 %, 500 % → 325 %).
// Läkning i % av liv: upp till 10 % oförändrat, däröver halveras överskottet (35 % → 22,5 %). =====
{
 const cm=m=>m>1.5?+(1.5+(m-1.5)*.5).toFixed(3):m, cf=f=>f>.1?+(.1+(f-.1)*.5).toFixed(3):f;
 const nerf=a=>{if(!a||a.nrf)return a;const o=Object.assign({},a,{nrf:1});if(typeof o.m==='number')o.m=cm(o.m);if(typeof o.f==='number'&&o.f<1)o.f=cf(o.f);return o};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(nerf)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(nerf)}catch(e){return l}}}
}
// Paladin, Warrior, Rogue, Priest och Mage (Robin 22:44) går att välja för nya hjältar (Robin 00:05). Befintliga hjältar av andra klasser finns kvar.
{const KEEP=['paladin','krigare','rogue','prast','magiker'];for(const c of Object.keys(CL))if(!KEEP.includes(c))CL[c].hidden=1}

// ===== Håll och släpp (Robin 00:14) =====
// Heligt ljus: sikta en cirkel på dig själv eller en vän, släpp för att läka ETT mål (lägst liv i cirkeln).
// Läkande ljus: studsar till upp till 3 kamrater: 20 %, 11 %, 4 % av livet, med ljusbåge.
// Försoning: sikta en större ring och släpp. PC: håll in tangenten för att sikta, släpp för att kasta.
{
 const HL={t:'allyheal',f:.09,aimT:1,ground:1,r:60,range:364,allyAim:1};let NOAIM=0;
 const FSZ=[];window.FSZQ=FSZ;
 const fszTick=z=>{const f=z.f*Math.pow(.958,z.n);z.n++;z.nx=z.t0+z.n*3000;let n=0;
  if(P.dead<=0&&Math.hypot(P.x-z.x,P.y-z.y)<=z.r){heal(f);n++}
  for(const q of sphPeers(z.x,z.y,z.r)){if(q.z!==Z.z||q.dead||enemyPeer(q)||Math.hypot(q.x-z.x,q.y-z.y)>z.r)continue;try{room&&room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{})}catch(e){}pop(q.x,q.y-70,'+','#7dff9a',0,'other');n++}
  if(z.n>1)fxAdd({k:'ring',x:z.x,y:z.y,r:z.r,c:'#fff3b0',t:.6,m:.6});return n};
 {const _u=update;update=function(dt,now){_u.apply(this,arguments);try{const t=performance.now();for(let i=FSZ.length-1;i>=0;i--){const z=FSZ[i];if(!Z||z.z!==Z.z||t-z.t0>10000){FSZ.splice(i,1);continue}if(!z.rem&&t>=z.nx&&t-z.t0<10000)(typeof RLB!=='undefined'&&RLB.cast++,(()=>{try{return fszTick(z)}finally{if(typeof RLB!=='undefined')RLB.cast--}})())}}catch(e){}}}
 {const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{const t=performance.now();for(const z of FSZ){const k=Math.max(0,1-(t-z.t0)/10000);g.save();g.globalAlpha=.18+.15*k;g.fillStyle='#fff3b0';g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.62,0,0,7);g.fill();g.globalAlpha=.85;g.strokeStyle='#ffe27a';g.lineWidth=2.5;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.62,0,-1.5708,-1.5708+6.283*k);g.stroke();g.restore()}}catch(e){}return r}}
 /* v243 · vän-förmågor: sikta en cirkel på en vän (som Heligt ljus). Fiende-förmågor: markmål (aimT) eller riktning (cone). */
 const HS_ALLY={'Läkande blom':1,'Läkande beröring':1,'Livsblom':1,'Helande ström':1,'Förnyelse':1,'Kraftord: Barriär':1,'Kedjeläkning':1,'Läkande hand':1,'Välsignelse':1,'Läkande ljus':1};
 const HS_FOE={'Storma':{aimT:1},'Exekvera':{aimT:1},'Sköldslag':{aimT:1},'Blind':{aimT:1},'Njurstöt':{aimT:1},'Garrott':{aimT:1},'Ryggstöt':{aimT:1},'Smygattack':{aimT:1},'Dolkkast':{cone:.15,range:500},'Sinnesplåga':{aimT:1},'Smärta':{aimT:1},'Domens slag':{aimT:1}};
 const TF=a=>{if(!a)return a;
  if(a.n==='Heligt ljus')return Object.assign({},a,HL,{d:'Håll in och sikta en cirkel på dig eller en vän, släpp för att läka den med minst liv i cirkeln (9 % av livet)'},NOAIM?{aimT:0}:{});
  if(a.n==='Läkande ljus')return Object.assign({},a,{t:'chainheal',jumps:3,fseq:[.2,.11,.04],f:.2,d:'Läker den som behöver det mest och studsar till 2 kamrater till i närheten: 20 %, 11 % och 4 % av livet. Håll in och sikta för att välja vem den börjar på'},{aimT:NOAIM?0:1,ground:1,r:70,range:630,allyAim:1});
  if(a.n==='Försoning')return Object.assign({},a,{aim:1,ground:1,r:180,range:364,ringHeal:1,d:'Håll in och sikta en stor ring, släpp: ringen ligger kvar i 10 s och läker alla i den 10 % av livet direkt och var 3:e s (varje läkning 4,2 % svagare)'});
  // v243 · håll och släpp även för övriga förmågor (Robin punkt 6)
  if(HS_ALLY[a.n]&&!a.self)return Object.assign({},a,{aimT:NOAIM?0:1,ground:1,r:70,range:450,allyAim:1});
  if(HS_FOE[a.n])return Object.assign({},a,HS_FOE[a.n]);
  return a};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(TF)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(TF)}catch(e){return l}}}
 // välj vän i cirkeln (lägst andel liv); peers utan fiender i samma zon
 /* v243 · aggro-prioritet (Robin #67): den som har aggro från monster eller står nära en PvP-motståndare går före,
    om ingen annan i cirkeln har minst 25 procentenheter mindre liv. Den som har fullt liv väljs bara om ingen annan finns. */
 const hasAggro=q=>{const id=q.id==='me'?'':q.id;for(const m of sphMobsOnly(q.x,q.y,700)){if(m.dead||!m.aggro)continue;if((m.tk||'')!==id)continue;if(Math.hypot(m.x-q.x,m.y-q.y)<700)return true}
  if(typeof pvpTargets==='function')for(const e of sphPeers(q.x,q.y,300)){if(e&&enemyPeer(e)&&!e.dead&&Math.hypot(e.x-q.x,e.y-q.y)<300)return true}return false};
 const pickIn=(t,r)=>{let best=null,bs=9;const me={id:'me',x:P.x,y:P.y,hp:P.hp/S.mhp};
  for(const q of [me,...peers.values()]){if(q!==me&&(q.z!==Z.z||q.dead||enemyPeer(q)))continue;if(Math.hypot(q.x-t.x,q.y-t.y)>r)continue;const h=q===me?me.hp:num(q.hp,1);const sc=h>=.999?h+1:h-(hasAggro(q)?.25:0);if(sc<bs){bs=sc;best=q}}return best};
 // Robin 12:16: snällt sikte — träffar cirkeln ingen men en vän står nära, centreras healen på den närmaste
 const pickNear=(t,r)=>{let best=null,bd=r;for(const q of sphPeers(t.x,t.y,r)){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;const d=Math.hypot(q.x-t.x,q.y-t.y);if(d<bd){bd=d;best=q}}return best};
 window.aimFriend=(ab,t)=>pickIn(t,ab.r)||pickNear(t,ab.r+30);
 window.aimHealCenter=(ab,t)=>{
  if(!ab.ringHeal||pickNear(t,ab.r)||Math.hypot(P.x-t.x,P.y-t.y)<=ab.r)return t;
  const q=pickNear(t,ab.r+30);return q?{x:q.x,y:q.y}:t;
 };
 {const _ua=useAb;useAb=function(i,tg){try{const ab=abList()[i];
  if(ab&&ab.ringHeal&&tg&&typeof tg.x==='number')tg=aimHealCenter(ab,tg);
  if(ab?.n==='Helig sköld'&&hero.holyShieldUntil){
   syncHolyShieldCd();if(P.acd[i]>0)return;
  }
  if(ab&&ab.allyAim){const aimed=tg&&typeof tg.x==='number';if(aimed&&!(P.acd[i]>0)&&P.dead<=0)try{if(room)room.emit('hvis',{k:'tc',z:Z.z,x:Math.round(tg.x),y:Math.round(tg.y),r:Math.round(ab.r||60),big:ab.ringHeal||(ab.r||0)>100?1:0}).catch(()=>{})}catch(e){}const q=aimed?aimFriend(ab,tg):null;
   // Robin 12:38: siktat men ingen där → healen landar där du markerade och träffar ingen
   if(aimed&&!q){if(!hero||P.dead>0||P.db.stun||P.db.freeze||P.db.silence||P.acd[i]>0)return;const mc=mpCost(ab);if(P.mp<mc){msg('Inte nog med mana');return}
    P.mp-=mc;P.acd[i]=ab.cd*S.cdm;try{hpoolDrop(tg.x,tg.y,Math.min(.8,(ab.f||.2)*S.healm))}catch(e){}try{snd('cast')}catch(e){}return}
   // v243 · ingen i cirkeln eller inget sikte (snabbtryck/handkontroll) → vanligt automatiskt val (den som behöver det mest)
   if(!q){NOAIM=1;try{return _ua.call(this,i)}finally{NOAIM=0}}
   const o=allyF,c0=P.acd[i]||0;allyF=q.id==='me'?'me':q.id;NOAIM=1;try{return _ua.call(this,i)}finally{allyF=o;NOAIM=0;if((P.acd[i]||0)>c0&&q.id!=='me'){/* Robin 14:50: mana tillbaka bara var 2–5:e direktträff */if(P._hmN==null)P._hmN=2+(Math.random()*4|0);if(--P._hmN<=0){P._hmN=2+(Math.random()*4|0);hpoolMana()}}}}
  if(ab&&ab.ringHeal&&tg&&typeof tg.x==='number'){if(!hero||P.dead>0||P.db.stun||P.db.freeze||P.db.silence||P.acd[i]>0)return;if(P.mp<ab.mp){msg('Inte nog med mana');return}
   P.mp-=ab.mp;P.acd[i]=ab.cd*S.cdm;
   // Robin 05:23: Försoning ligger kvar på marken i 10 s och läker direkt + var 3:e s; varje läkning 4,2 % svagare än den förra
   const z={x:tg.x,y:tg.y,r:ab.r,f:.10,t0:performance.now(),nx:0,n:0,z:Z.z};FSZ.push(z);try{if(room)room.emit('hvis',{k:'fsz',z:Z.z,x:Math.round(tg.x),y:Math.round(tg.y),r:Math.round(ab.r)}).catch(()=>{})}catch(e){}const n=fszTick(z);
   forsStart(tg.x,tg.y,ab.r,true);if(Math.hypot(P.x-tg.x,P.y-tg.y)<=ab.r)fxAdd({k:'pillar',x:P.x,y:P.y,t:.8,m:.8});for(const q of sphPeers(tg.x,tg.y,ab.r))if(q.z===Z.z&&!q.dead&&!enemyPeer(q)&&Math.hypot(q.x-tg.x,q.y-tg.y)<=ab.r)fxAdd({k:'pillar',x:q.x,y:q.y,t:.8,m:.8});pop(tg.x,tg.y-40,ab.n+(n?'':' – ingen i ringen'),'#fff3b0');try{snd('cast')}catch(e){}return}
 }catch(e){}return _ua.apply(this,arguments)}}
 // PC: håll tangent = sikta med musen, släpp = kasta
 const KS={q:0,1:0,2:1,3:2,4:3,5:4};let kbIv=0;
 const kbUpd=()=>{if(!AIM||!AIM.kb){clearInterval(kbIv);kbIv=0;return}const ab=abList()[AIM.i];if(!ab||!mouseW)return;const w=gmWorld(mouseW.cx,mouseW.cy),dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy)||1,f=Math.min(1,d/ab.range);AIM.v={x:dx/d*f,y:dy/d*f}};
 {const _am=aimMouse;aimMouse=function(i){const ab=abList()[i];if(!ab||!isAim(ab)||!mouseW||hero.lvl<ab.lvl)return _am.apply(this,arguments);if(AIM)return;AIM={i,kb:1,dragging:1,v:null,t:null};kbUpd();if(!kbIv)kbIv=setInterval(kbUpd,30)}}
 addEventListener('keyup',e=>{const s=KS[(e.key||'').toLowerCase()];if(s==null||!AIM||!AIM.kb||AIM.i!==s)return;const a=AIM;AIM=null;const ab=abList()[a.i];const t=ab&&a.v?clampAim(ab,P.x+a.v.x*ab.range,P.y+a.v.y*ab.range):a.t||(ab?aimHome(ab):null);useAb(a.i,t)});
 addEventListener('blur',()=>{if(AIM&&AIM.kb)AIM=null});
}
{const _sd=spDesc;spDesc=function(ab){return ab&&ab.d&&(ab.allyAim||ab.fseq||ab.ringHeal)?ab.d:_sd.apply(this,arguments)}}
// ===== Manaåterhämtning (Robin 00:30): platsuppgraderingen ger också mana-regen, och healers får mer regen =====
{
 const MPR_MAX=.25; // +25 % manaåterhämtning vid alla platser på max
 const upTot=()=>{const u=(hero&&hero.vu)||{};let t=0;for(const k of VO_SLOTS)t+=u[k]|0;return t};
 {const _st=st;st=function(){const o=_st.apply(this,arguments);try{if(o&&hero){let m=MPR_MAX*upTot()/(VO_MAX*VO_SLOTS.length);const sp=specOf();if(sp&&sp.r==='heal')m+=.6;o.mpr=m}}catch(e){}return o}}
 if(PANELS.vorb){const _pv=PANELS.vorb;PANELS.vorb=function(T){const r=_pv.apply(this,arguments);try{const m=Math.round(MPR_MAX*upTot()/(VO_MAX*VO_SLOTS.length)*1000)/10;pnlB.insertBefore(el('p',{className:'small'},'Varje nivå ger också manaåterhämtning: nu +'+String(m).replace('.',',')+' % (max +25 %). Healer-spec får dessutom +60 %.'),pnlB.children[2]||null)}catch(e){}return r}}
}
// ===== Båt (#70 punkt 4): ombord kan monster varken aggra eller träffa spelaren =====
{
 {const _h=hurtP;hurtP=function(d,pvp,src){if(P.boat&&!pvp)return;return _h.apply(this,arguments)}}
 /* v242 · ombord är spelaren onåbar för monstren redan i målvalet (ChatGPT #83): bas-AI:n kollar P.dead<=0 innan aggro/angrepp,
    så P.dead sätts tillfälligt till ett litet positivt tal under anropet. Debuffar och timers tickar som vanligt, monstret går hem. */
 {const _m=mobAI;mobAI=function(m,dt){if(P.boat&&m&&!m.pet&&P.dead<=0){const pd=P.dead;P.dead=1e-6;try{return _m.apply(this,arguments)}finally{P.dead=pd;m.aggro=0}}return _m.apply(this,arguments)}}
}

/* v242 · Sken på gearet efter platsnivå (Robin): varje synlig plats lyser starkare ju högre platsnivå
   (hero.vu) den har. Nivå 1–10 → steg 1 … 41–50 → steg 5, med färgen vit → grön → blå → lila → guld.
   Skickas med utseendet som lk.gv (7 siffror: vapen, hjälm, axlar, rustning, handskar, stövlar, mantel)
   så andra ser det. Ersätter det gamla skenet efter raritet (föremål har inga stats längre).
   Ritas i drawHero2/drawHero2Old (GW) utan nya objekt per bildruta; av med "låga effekter". */
const VG_C=['','#e6eef5','#6fe07a','#5aa8ff','#b46bff','#ffb43a'],VG_S=['vapen','hjalm','axlar','rustning','handskar','stovlar','mantel'];
function vgTier(n){n=n|0;return n<=0?0:Math.min(5,Math.ceil(n/10))}
{const _lkV=look;look=function(){const o=_lkV.apply(this,arguments);try{if(o&&hero){const up=hero.vu||{};let gl=0,gv='';
 for(let i=0;i<VG_S.length;i++){const t=hero.eq&&hero.eq[VG_S[i]]?vgTier(up[VG_S[i]]):0;gv+=t;if(t)gl|=1<<i}
 if(gl){o.gl=gl;o.gv=gv}else{delete o.gl;delete o.gv}}}catch(e){}return o}}
{const _flV=fixLook;fixLook=function(l){const o=_flV(l);if(o&&l&&typeof l.gv==='string'&&/^[0-5]{7}$/.test(l.gv))o.gv=l.gv;return o}}
/* v242 · ny platsnivå → uppdatera utseendet direkt (jämför bara 7 tecken, ingen allokering i onödan) */
function vgKey(){const up=(hero&&hero.vu)||{};let s='';for(const k of VG_S)s+=hero&&hero.eq&&hero.eq[k]?vgTier(up[k]):0;return s}
{const _rcV=recalc;recalc=function(){const r=_rcV.apply(this,arguments);try{if(hero&&typeof LK==='object'&&LK){const k=vgKey();if((LK.gv||'0000000')!==k){LK=look();try{LKF=lkFull()}catch(e){}}}}catch(e){}return r}}

/* v243 · Försoning-animation (Robin punkt 6): en gyllene runring med roterande kors vecklas ut över siktpunkten,
   ljuskorn dras in mot mitten och en ljuspelare faller på var och en som läks. Skickas med utseendet (lk.fz) så andra ser den. */
const FZ=[];let fzMine=null;const FZ_SEEN=new Map();
function forsStart(x,y,r,mine){const z={x,y,r,t:1.4,m:1.4};FZ.push(z);if(FZ.length>8)FZ.shift();if(mine){fzMine=z;if(hero&&hero.cls==='paladin'&&typeof paSet==='function'&&PAD.fs)paSet('fs');try{LKF=lkFull()}catch(e){}}}
function drawFors(z,tm){const k=1-z.t/z.m,op=Math.min(1,k/.18),al=op*Math.min(1,z.t/.45),rr=z.r*(.55+.45*Math.min(1,k/.25));g.save();g.translate(z.x,z.y);g.scale(1,.62);
 g.globalCompositeOperation='lighter';
 const gr=g.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(255,250,220,'+.6*al+')');gr.addColorStop(.7,'rgba(255,215,110,'+.35*al+')');gr.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,rr,0,7);g.fill();
 g.shadowColor='#ffd76a';g.shadowBlur=14;g.strokeStyle='rgba(255,236,160,'+al+')';g.lineWidth=5;g.beginPath();g.arc(0,0,rr,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,rr*.82,0,7);g.stroke();
 g.save();g.rotate(tm*.8);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle='rgba(255,240,180,'+.85*al+')';g.fillRect(rr*.86,-2,7,4)}g.restore();
 g.save();g.rotate(-tm*.5);g.strokeStyle='rgba(255,248,210,'+al+')';g.lineWidth=7;const c=rr*.55;g.beginPath();g.moveTo(-c,0);g.lineTo(c,0);g.moveTo(0,-c);g.lineTo(0,c);g.stroke();g.restore();
 for(let i=0;i<14;i++){const a=i*.449+tm*.3,ph=(k*1.6+i*.137)%1,d=rr*(1-ph);g.fillStyle='rgba(255,250,215,'+al*(.4+.6*ph)+')';g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,2.2,0,7);g.fill()}
 g.restore();
 try{if(typeof GFX!=='undefined'&&GQ()){gLight(z.x,z.y,z.r*1.15,'#ffe08a',.55*al);gLight(z.x,z.y,z.r*.5,'#fff6d0',.5*al)}}catch(e){}}
{const _flF=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flF.apply(this,arguments);try{
 for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.fz){continue}const f=q.lk.fz,key=q.id+':'+f.join(',');if(!FZ_SEEN.has(key)){FZ_SEEN.set(key,1);if(FZ_SEEN.size>40)FZ_SEEN.delete(FZ_SEEN.keys().next().value);forsStart(f[0],f[1],f[2],false)}}
 for(const z of FZ)if(z.t>0)drawFors(z,tm)}catch(e){}}}
{const _uF=update;update=function(dt,now){_uF(dt,now);for(let i=FZ.length-1;i>=0;i--){FZ[i].t-=dt;if(FZ[i].t<=0){if(FZ[i]===fzMine){fzMine=null;try{LKF=lkFull()}catch(e){}}FZ.splice(i,1)}}}}
{const _lpF=lkFull;lkFull=function(){const o=_lpF.apply(this,arguments);try{if(fzMine&&fzMine.t>0)o.fz=[Math.round(fzMine.x),Math.round(fzMine.y),Math.round(fzMine.r)]}catch(e){}return o}}
{const _fpF=fixLook;fixLook=function(l){const o=_fpF(l);if(l&&Array.isArray(l.fz)&&l.fz.length===3&&l.fz.every(v=>Number.isFinite(+v)))o.fz=[+l.fz[0],+l.fz[1],Math.max(20,Math.min(400,+l.fz[2]))];return o}}
/* v243 · melee-markmål får inte träffa någon långt bort, och Storma/Exekvera följer siktat mål (de valde förut alltid närmaste fiende) */
{const _caT=castAb;castAb=function(ab,tg){if(ab&&tg&&typeof tg.x==='number'&&(ab.t==='target'||ab.t==='dot'||ab.t==='execute'||ab.t==='charge')&&ab.range){
  const d=Math.hypot(tg.x-P.x,tg.y-P.y)-(tg.r||14);if(ab.t!=='charge'&&d>ab.range+40){msg('För långt bort');return false}
  if(ab.t==='execute'||ab.t==='charge'){const n0=nearest;nearest=r=>tg.dead?null:tg;try{return _caT.apply(this,arguments)}finally{nearest=n0}}}
 return _caT.apply(this,arguments)}}
/* v243 · Ljusflöde (helarspecens 4:e talang) ger också manaåterhämtning (Robin 01:49): +15 % per rank, max +45 % */
TAL4.heal.d='+12 % läkning och +15 % manaåterhämtning per rank';
{const _stLF=st;st=function(){const o=_stLF.apply(this,arguments);try{if(o&&hero&&hero.tal){const sp=specOf();if(sp&&sp.r==='heal'){const r=talR(3);if(r)o.mpr=(o.mpr||0)+.15*r}}}catch(e){}return o}}

/* v244 · Siktesmarkören ser olika ut per förmåga (Robin 01:55). Färgen kommer från förmågans element (ICON/ELC).
   - Läkning (vän-cirkel, Försoning, läkande zoner): grön cirkel med guldgrön yta och gröna plustecken som stiger.
     När den kastas blir det kvar ett grönt sken med plustecken en stund.
   - Markmål mot fiende: roterande sikte (hårkors med fyra hakar) i elementets färg.
   - Markyta/språng: runcirkel med ekrar i elementets färg.
   Inga nya objekt per bildruta utöver gradienterna. */
const AIM_HEALN={'Ljusbrunn':1,'Bön om läkning':1,'Försoning':1,'Botgöring':1};
function aimIsHeal(ab){return !!(ab&&(ab.allyAim||ab.t==='hz'||ab.ringHeal||AIM_HEALN[ab.n]||/heal|hot|absorb/.test(ab.t||'')))}
function aimCol(ab){const ic=typeof ICON!=='undefined'&&ICON[ab.n],e=(ic&&ic[0])||ab.e||'arcane';return ELC[e]||ELC.arcane}
function drawPlusRing(x,y,r,tm,al,n){g.save();g.translate(x,y);g.scale(1,.5);
 const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba(255,230,120,'+.32*al+')');gr.addColorStop(.6,'rgba(120,230,110,'+.26*al+')');gr.addColorStop(1,'rgba(80,220,110,'+.05*al+')');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.shadowColor='#5dff8a';g.shadowBlur=10;g.strokeStyle='rgba(120,255,150,'+al+')';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
 g.setLineDash([10,8]);g.lineDashOffset=-tm*30;g.strokeStyle='rgba(255,226,130,'+.8*al+')';g.lineWidth=1.6;g.beginPath();g.arc(0,0,r*.84,0,7);g.stroke();g.setLineDash([]);g.shadowBlur=0;g.restore();
 // stigande plustecken
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=i*2.399,d=r*(.15+.8*((i*.618)%1)),ph=(tm*.7+i*.29)%1,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.5-ph*34,s=3+3*Math.sin(ph*Math.PI),o=al*Math.sin(ph*Math.PI);
  g.fillStyle='rgba(110,255,140,'+o+')';g.fillRect(px-s,py-s*.33,s*2,s*.66);g.fillRect(px-s*.33,py-s,s*.66,s*2)}g.restore()}
function aimMark(ab,t,tm){const c=aimCol(ab),r=ab.ground?ab.r:26;
 // bågen från spelaren till siktet i förmågans färg
 g.save();g.strokeStyle=aimIsHeal(ab)?'rgba(120,255,150,.7)':c[1];g.globalAlpha=.7;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(P.x,P.y-10);g.quadraticCurveTo((P.x+t.x)/2,Math.min(P.y,t.y)-60,t.x,t.y);g.stroke();g.setLineDash([]);g.restore();
 if(aimIsHeal(ab)){drawPlusRing(t.x,t.y,Math.max(40,r),tm,1,ab.ringHeal||r>100?14:8);return true}
 g.save();g.translate(t.x,t.y);g.scale(1,.5);g.shadowColor=c[1];g.shadowBlur=10;
 if(ab.aimT&&!ab.ground){// sikte mot ett mål
  const R=34;g.fillStyle=c[2]+'33';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.strokeStyle=c[1];g.lineWidth=3;g.beginPath();g.arc(0,0,R,0,7);g.stroke();
  g.rotate(tm*1.6);g.strokeStyle=c[0];g.lineWidth=4;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(R-12,0);g.lineTo(R+8,0);g.stroke()}
  g.rotate(-tm*3.2);g.lineWidth=2;g.beginPath();g.arc(0,0,R*.45,.3,1.3);g.stroke();g.beginPath();g.arc(0,0,R*.45,3.44,4.44);g.stroke()}
 else{// markyta / språng: runcirkel med ekrar
  const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,c[0]+'44');gr.addColorStop(1,c[2]+'22');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();
  g.strokeStyle=c[1];g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,r*.78,0,7);g.stroke();
  g.save();g.rotate(tm*.9);g.strokeStyle=c[0];g.lineWidth=2;for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(r*.78,0);g.lineTo(r,0);g.stroke()}g.restore();
  if(ab.t==='leap'||ab.t==='tele'){g.fillStyle=c[1];g.beginPath();g.moveTo(0,-r*.35);g.lineTo(r*.22,0);g.lineTo(-r*.22,0);g.closePath();g.fill()}}
 g.restore();return true}
/* kastad läkning på marken: grönt sken med plustecken som tonar ut */
const HGL=[];
{const _uaH=useAb;useAb=function(i,tg){const ab=abList()[i],a0=ab?P.acd[i]:0;const r=_uaH.apply(this,arguments);try{if(ab&&tg&&typeof tg.x==='number'&&!ab.autoHeal&&ab.t!=='grpheal'&&!ab.partyShield&&aimIsHeal(ab)&&P.acd[i]>a0+.05){const c=clampAim?clampAim(ab,tg.x,tg.y):tg;HGL.push({x:c.x,y:c.y,r:Math.max(40,ab.r||60),s:performance.now()});if(HGL.length>6)HGL.shift()}}catch(e){}return r}}
{const _vwH=v5World;v5World=function(tm){const r=_vwH.apply(this,arguments);try{for(let i=HGL.length-1;i>=0;i--){const h=HGL[i],k=1-(performance.now()-h.s)/1100;if(k<=0){HGL.splice(i,1);continue}drawPlusRing(h.x,h.y,h.r,tm,Math.min(1,k*1.6),12)}}catch(e){}return r}}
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
const NA={sq:0,pfly:0,plun:0,pdz:0,pdy:0,deadT:0,deadTm:0,pdead:1,hadAdd:0,acs:0,on:0,smk:0};
window.NA=NA;
{const _o=drOut;drOut=function(){const o=_o();o.dz=DR.daze>0?1:0;o.dy=DR.dying?1:0;return o}}
{const _i=drIn;drIn=function(s){const r=_i(s);if(r&&s){r.dz=s.dz?1:0;r.dy=s.dy?1:0}return r}}
{const _s=drSched;drSched=function(ps,dt){if(DR.daze>0||DR.dying)return;return _s(ps,dt)}}
function drBotSwap(b){if(!DR.lead||(b.drSt||0)<4)return;const o=BOTS.find(x=>x!==b&&x.role==='tank'&&!x.dead);if(!o||DR.tau===o.id&&DR.tauT>Date.now())return;DR.tau=o.id;DR.tauT=Date.now()+15000;o.drSt=0;pop(o.x,o.y-80,'Hån!','#ffcf3a');msg(o.n+' tar över Nidhögg (tankbyte)')}
{const _l=drLead;drLead=function(dt,ps){
 if(!DR.ph||DR.dd){DR.dying=0;DR.daze=0;DR.dwT=.03+Math.random()*.04;DR.acl={}}
 if(DR.dying){const t=(Date.now()-DR.dying)/1000,C=Z.drC;DR.hp=Math.max(1,DR.hp);DR.mo='';
  for(const e of DR.ev)e.t=Math.round((e.t-dt)*100)/100;DR.ev=DR.ev.filter(e=>e.t>-(e.d||0)-.4);
  if(t<2.6){DR.fly=1;const tx=C.x+Math.sin(t*7)*60,ty=C.y+Math.cos(t*5)*30;DR.x+=(tx-DR.x)*Math.min(1,dt*1.8);DR.y+=(ty-DR.y)*Math.min(1,dt*1.8);DR.f=Math.atan2(C.y-DR.y,C.x-DR.x)+Math.sin(t*9)*.4;return}
  if(!DR.crash){DR.crash=1;DR.fly=0;DR.x=C.x;DR.y=C.y;drEv('crash',{x:Math.round(C.x),y:Math.round(C.y),t:1.4,r:230});return}
  if(t<4.2)return;
  DR.dying=0;DR.crash=0;DR.hp=0;return _l(dt,ps)}
 if(DR.daze>0){DR.daze-=dt;const x=DR.x,y=DR.y,f=DR.f;_l(dt,ps);if(!DR.dd){DR.x=x;DR.y=y;DR.f=f}return}
 if(DR.ph===5&&!DR.fly&&!DR.dd&&DR.hp/DR.mhp<=(DR.dwT||.05)){DR.dying=Date.now();DR.crash=0;DR.ev=[];DR.hp=Math.max(1,DR.hp);return}
 const wf=DR.fly;if(!wf)DR.acl=DR.acl||{};
 _l(dt,ps);
 if(!wf&&DR.fly)DR.acl={};
 if(wf&&!DR.fly&&DR.ph&&!DR.dd){let ok=!mobs.some(m=>m.drAdd&&!m.dead)||P.dead>0;
  for(const p of ps)if(p.id!==myLab&&!String(p.id).startsWith('bot:')&&!p.dead&&!(DR.acl||{})[p.id])ok=false;
  if(ok){DR.daze=8;DR.cd={}}DR.acl={}}
 if(DR.lead&&drStack>=4&&myRole()==='tank'&&DR.tg===myLab){const o=BOTS.find(x=>x.role==='tank'&&!x.dead);if(o&&!(DR.tau===o.id&&DR.tauT>Date.now())){DR.tau=o.id;DR.tauT=Date.now()+15000;o.drSt=0;pop(o.x,o.y-80,'Hån!','#ffcf3a');msg(o.n+' tar över Nidhögg – låt dina stackar rinna av')}}}}
{const _h=drHit;drHit=function(d){const s=drState();if(s&&s.dz)d*=1.25;return _h(d)}}
{const _f=drFire;drFire=function(e){if(e.k!=='crash')return _f(e);
 const d=Math.hypot(P.x-e.x,P.y-e.y);addShake(14,e.x,e.y);
 fxAdd({k:'boom',x:e.x,y:e.y,r:e.r,t:.7,m:.7});fxAdd({k:'shock',x:e.x,y:e.y,r:e.r*1.5,c:'#ff8a2e',t:.8,m:.8});fxAdd({k:'shock',x:e.x,y:e.y,r:e.r*1.1,c:'#ffd27a',t:.6,m:.6});
 for(let i=0;i<40;i++){const a=Math.random()*6.28,v=80+Math.random()*260;gP({x:e.x+Math.cos(a)*20,y:e.y+Math.sin(a)*12,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-120,g:260,t:1+Math.random()*.8,c:Math.random()<.5?'#ffcf6a':'#ff5a1e',s:3+Math.random()*3,glow:1})}
 if(P.dead<=0&&d<e.r){gvHurt(300+Math.random()*100);pop(P.x,P.y-80,'Nedslag!','#ff6a2a')}}}
{const _fl=drFloor;drFloor=function(){_fl();if(!Z||Z.z!=='drake')return;const now=performance.now(),tm=now/1000;
 for(const e of DEV.values()){if(e.k!=='crash'||now>=e.at)continue;const p=1-Math.max(0,(e.at-now)/1000)/1.4;g.save();
  g.fillStyle='rgba(255,40,20,'+(.1+.22*p)+')';g.strokeStyle='rgba(255,'+(80+60*Math.sin(tm*14))+',40,.95)';g.lineWidth=4;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,120,40,.3)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill();g.restore()}}}
{const _u=drUpdate;drUpdate=function(dt,now){const s0=drState();if(s0&&s0.dz)drMeleeCd=Math.max(drMeleeCd,.4);
 if(room&&room.on&&!NA.on){NA.on=1;try{room.on('drac',m=>{if(DR.lead&&m&&m.data&&m.data.id&&riOk(m.data.ri))(DR.acl=DR.acl||{})[String(m.data.id).slice(0,60)]=1},()=>{})}catch(e){}}
 _u(dt,now);if(!Z||Z.z!=='drake')return;const s=drState();if(!s)return;const pn=performance.now();
 NA.sq=Math.max(0,NA.sq-dt*2.2);
 // döden: lik som tonar bort
 if(DM.dead&&!NA.pdead&&s.dd){NA.deadT=pn;NA.deadTm=pn/1000;NA.dx=DM.x;NA.dy=DM.y;NA.df=DM.f}NA.pdead=DM.dead;
 if(s.dd)return;
 // lyft och landning
 if(!NA.pfly&&s.fl&&!s.dy){NA.sq=.9;addShake(6,DM.x,DM.y);fxAdd({k:'shock',x:DM.x,y:DM.y,r:190,c:'#b89a70',t:.6,m:.6});for(let i=0;i<22;i++){const a=Math.random()*6.28;gP({x:DM.x+Math.cos(a)*40,y:DM.y+Math.sin(a)*20,vx:Math.cos(a)*180,vy:Math.sin(a)*70-20,t:.8,c:'rgba(180,160,130,.8)',s:5})}msg('Nidhögg slår med vingarna och lyfter!')}
 if(NA.pfly&&!s.fl&&!s.dy){NA.land=pn+900}
 if(NA.land&&pn>=NA.land){NA.land=0;NA.sq=1.2;addShake(10,DM.x,DM.y);fxAdd({k:'shock',x:DM.x,y:DM.y,r:240,c:'#b89a70',t:.7,m:.7});for(let i=0;i<30;i++){const a=Math.random()*6.28;gP({x:DM.x+Math.cos(a)*50,y:DM.y+Math.sin(a)*25,vx:Math.cos(a)*220,vy:Math.sin(a)*90-30,t:.9,c:'rgba(180,160,130,.85)',s:6})}pop(DM.x,DM.y-170,'VRÅÅÅL!','#ff8a2e')}
 NA.pfly=s.fl;
 // klor
 if(DM.lunge>.2&&NA.plun<=0){const q=s.tg===myLab?P:peers.get(s.tg);if(q){const a=Math.atan2(q.y-DM.y,q.x-DM.x)+1.2;for(let k=-1;k<=1;k++)gP({k:'slash',x:q.x+Math.cos(a)*k*9,y:q.y-26+Math.sin(a)*k*6,r:a,s:30,t:.45,m:.45,c:'#ff8a2e',glow:1})}addShake(3,DM.x,DM.y)}NA.plun=DM.lunge;
 // eldandning: rök ur näsborrarna
 const br=(s.ev||[]).some(e=>e.k==='cone'&&e.t>0);NA.smk-=dt;
 if(br&&NA.smk<=0){NA.smk=.08;const hx=DM.x+Math.cos(DM.f)*95,hy=DM.y-112+Math.sin(DM.f)*30-drAlt*150;gP({x:hx,y:hy,vx:(Math.random()-.5)*30,vy:-40-Math.random()*30,t:.9,c:'rgba(70,60,60,.55)',s:5+Math.random()*4})}
 else if(!br&&NA.smk<=-4+Math.random()*2){NA.smk=0;const hx=DM.x+Math.cos(DM.f)*95,hy=DM.y-112+Math.sin(DM.f)*30-drAlt*150;for(let i=0;i<4;i++)gP({x:hx,y:hy,vx:(Math.random()-.5)*20,vy:-30,t:1.2,c:'rgba(90,80,80,.4)',s:4})}
 // omtöckning
 if(s.dz&&!NA.pdz){msg('Alla drakungar fällda! Nidhögg landar omtöcknad · +25 % skada i 8 s');pop(DM.x,DM.y-180,'Omtöcknad!','#ffe14a')}NA.pdz=s.dz;
 if(s.dy&&!NA.pdy){msg('Nidhögg skriker och störtar mot mitten – spring ut ur ringen!');addShake(6)}NA.pdy=s.dy;
 // drakungar: rapportera när mina är döda
 if(s.fl){if(mobs.some(m=>m.drAdd&&!m.dead)){NA.hadAdd=1;NA.acs=0}else if(NA.hadAdd&&!NA.acs){NA.acs=1;if(DR.lead)(DR.acl=DR.acl||{})[myLab]=1;else if(room)try{room.emit('drac',{id:myLab}).catch(()=>{})}catch(e){}}}else{NA.hadAdd=0;NA.acs=0}
 // botar: bryt loss förstenad spelare
 if(P.db.stun&&P.db.stun.dr&&BOTS.some(b=>!b.dead&&Math.hypot(b.x-P.x,b.y-P.y)<75))drFree+=dt;
 for(const b of BOTS){if(b.drSt){b.drStT=(b.drStT||0)-dt;if(b.drStT<=0)b.drSt=0}}}}
{const _d=drawNid;drawNid=function(x,y,f,tm,o){o=o||{};const s=Z&&Z.z==='drake'?drState():null,alt=o.alt||0;
 g.save();if(NA.sq>0){const q=Math.sin(Math.min(1,NA.sq)*Math.PI*.5)*Math.min(1,NA.sq);g.translate(x,y);g.scale(1+q*.1,1-q*.16);g.translate(-x,-y)}
 if(o.corpse){g.globalAlpha*=o.corpse}
 try{_d(x,y,f,tm,o)}finally{g.restore()}
 if(o.corpse)return;
 try{const hx=x+Math.cos(f)*75,hy=y-115+Math.sin(f)*34-alt*150,cx=x+Math.cos(f)*25,cy=y-58+Math.sin(f)*11-alt*150;
  if(o.br){const k=.6+.4*Math.sin(tm*18);g.save();g.globalCompositeOperation='lighter';for(const [px,py,r] of [[cx,cy,46],[(cx+hx)/2,(cy+hy)/2,34],[hx,hy,28]]){const gr=g.createRadialGradient(px,py,2,px,py,r);gr.addColorStop(0,'rgba(255,190,70,'+(.45*k)+')');gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,r,0,7);g.fill()}g.restore()}
  if(s&&s.dz){g.save();for(let i=0;i<4;i++){const a=tm*3+i*1.57,sx=hx+Math.cos(a)*34,sy=hy-30+Math.sin(a)*10;g.fillStyle=i%2?'#ffe14a':'#fff3a0';g.beginPath();for(let j=0;j<10;j++){const r=j%2?3:8,aa=j*Math.PI/5+tm*4;g.lineTo(sx+Math.cos(aa)*r,sy+Math.sin(aa)*r)}g.closePath();g.fill()}g.restore()}
 }catch(e){}}}
{const _e=drEnts;drEnts=function(ents,tm){_e(ents,tm);if(Z.z!=='drake'||!DM.dead||!NA.deadT)return;const el=(performance.now()-NA.deadT)/1000;if(el>8)return;
 const a=el<2.5?1:Math.max(0,1-(el-2.5)/5.5);
 ents.push({y:NA.dy,d:()=>{g.save();g.translate(NA.dx,NA.dy);g.rotate(.12);g.scale(1,.86);g.translate(-NA.dx,-NA.dy);drawNid(NA.dx+3,NA.dy,NA.df,NA.deadTm,{alt:0,mv:0,hit:0,corpse:a});g.restore()}});
 if(el>1.5&&Math.random()<.6)gP({x:NA.dx+(Math.random()-.5)*180,y:NA.dy-Math.random()*60,vx:(Math.random()-.5)*20,vy:-40-Math.random()*50,t:1.4,c:Math.random()<.6?'#ff7a2a':'rgba(80,70,70,.6)',s:2+Math.random()*3,glow:1})}}
{const _b=botEnemy;botEnemy=function(){if(Z&&Z.z==='drake'){const s=drState();if(s&&s.fl){let best=null,bd=900;for(const m of mobs){if(!m.drAdd||m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m}}if(best)return best}}return _b()}}
{const _hz=botHazardSnapshot;botHazardSnapshot=function(now){const a=_hz(now);if(Z.z!=='drake')return a;
 for(const o of DEV.values()){const end=o.at+(o.d||0)*1000;
  if(o.k==='crash'&&!o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+25});
  if(o.k==='cone'&&!o.done)for(const da of [-.33,0,.33])a.push({k:'line',x:o.x,y:o.y,a:o.a+da,len:o.r+20,w:60});
  if((o.k==='flame'||o.k==='slime')&&now<end&&o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+8});
  if(o.k==='flame'&&!o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+8});
  if(o.k==='penta'&&now<end){const pts=drStar(o);for(let j=0;j<5;j++){const A=pts[j],B=pts[j+1];a.push({k:'line',x:A[0],y:A[1],a:Math.atan2(B[1]-A[1],B[0]-A[0]),len:Math.hypot(B[0]-A[0],B[1]-A[1]),w:34})}}}
 return a}}
{const _bt=botTick;botTick=function(dt){const r=_bt.apply(this,arguments);try{if(Z.z==='drake'&&P.db.stun&&P.db.stun.dr){let best=null,bd=1e9;for(const b of BOTS){if(b.dead||b.role==='tank')continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}if(best&&bd>50)botMove(best,P.x+35,P.y+10,260,dt)}}catch(e){}return r}}

/* ---------- v329 Raidessens + uppgradera platsen direkt från föremålet (B/C) ---------- */
MATN.essens='Raidessens';
function essGain(key,base,mul,name){const wk=weekNo(),c=hero.cnt||(hero.cnt={});if(!c.ess||c.ess.wk!==wk)c.ess={wk,got:{}};
 if(c.ess.got[key]){setTimeout(()=>msg('Raidessens från '+name+' är redan hämtad denna vecka'),1800);return}
 c.ess.got[key]=1;const n=Math.round(base*mul);gainMat('essens',n);setTimeout(()=>{pop(P.x,P.y-120,'+'+n+' Raidessens','#c08cff');msg('+'+n+' Raidessens · uppgradera dina platser (tryck på ett föremål du har på dig)')},1800);dirty=1}
{const _r=raReward;raReward=function(k){const r=_r.apply(this,arguments);try{const i=k.i|0,rb=RB[i];essGain('r'+i,i===3?20:10,1+.5*(k.df|0),rb?rb.n:'bossen')}catch(e){}return r}}
{const _r=drReward;drReward=function(){const r=_r.apply(this,arguments);try{if(Z.z==='drake')essGain('nid',25,1+.5*(hrDf()|0),'Nidhögg')}catch(e){}return r}}
{const _f=itemDetail;itemDetail=function(it,buttons){try{if(hero&&it&&VO_SLOTS.includes(it.s)&&hero.eq&&hero.eq[it.s]===it){const up=hero.vu||(hero.vu={}),k=it.s,u=up[k]|0,mx=u>=VO_MAX,c=voCost(u),have=hero.mat.essens|0;
  const box=el('div',{className:'vupBox',style:'margin-top:8px;padding:8px;border:1px solid #7a4cc0;border-radius:8px;background:rgba(120,70,200,.12)'});
  box.append(el('div',{style:'font-weight:800;color:#c08cff'},'Platsnivå '+u+' / '+VO_MAX+' · +'+(u*VO_STEP*100).toFixed(2).replace('.',',')+' %'));
  if(mx)box.append(el('div',{className:'small'},'Max nivå ✔'));
  else{box.append(el('div',{className:'small'},'Nästa nivå: +'+((u+1)*VO_STEP*100).toFixed(2).replace('.',',')+' % · kostar '+c+' Raidessens (du har '+have+')'));
   box.append(Bt('⬆ Uppgradera',()=>{if((hero.mat.essens|0)<c){msg('Du behöver '+c+' Raidessens · fås från raidbossar');return}hero.mat.essens-=c;up[k]=u+1;recalc();try{snd('lvl')}catch(e){}fxAdd({k:'ring',x:P.x,y:P.y,r:70,c:'#c08cff',t:.5,m:.5});pop(P.x,P.y-90,(voN[k]||k)+' nivå '+(u+1),'#c08cff');dirty=1;try{save&&save()}catch(e){}renderPnl()},'gold',have<c))}
  buttons=(buttons||[]).concat([box])}}catch(e){}return _f.call(this,it,buttons)}}

/* ---------- Siktad normalattack (ersätter v331:s "casters utan sikte"): ranged
   normalattack siktas fritt som cone-spells — dra från attackknappen (touch),
   håll J + mus (tangentbord, Esc avbryter) eller håll A + höger spak
   (handkontroll, B avbryter); släpp skjuter exakt dit du siktar och kan missa.
   atkAimOk/atkAimFire i js/3-strid.js gäller igen; attack(tg) snappar aldrig
   till närmaste fiende. Håll/tryck utan sikte (atkHeld, höger musknapp,
   canvas-tryck) går fortfarande gamla vägen via aim(). ---------- */

/* Kategorierna styr både menyinnehåll och hjälteanimation. */
let selectedMenuGesture=null,menuGestureSequence=0;
function selectMenuGesture(label){
 const gesture=MENU_GESTURES[label];
 if(!gesture)return;
 selectedMenuGesture={id:gesture.id,sequence:++menuGestureSequence,at:performance.now()};
}
{
 const style=document.createElement('style');
 style.textContent=`
 @media (prefers-reduced-motion:no-preference){
  #pnlB:has(>.menuCategories) .mt i{transition:transform 140ms ease-out}
  #pnlB:has(>.menuCategories) .mt:is(:hover,:focus-visible) i{transform:translateY(-2px)}
  #pnlB:has(>.menuCategories) .mt:active i{transform:scale(.91)}
 }
  #pnlB:has(>.menuCategories){padding-top:0}
  #pnlB>.menuCategories{
   display:grid;grid-template-columns:repeat(auto-fit,minmax(93px,1fr));gap:4px;
   position:sticky;top:0;z-index:2;padding:6px 0;background:var(--panel);
  }
  .menuCategories button{
   min-height:44px;padding:3px 5px;border:1px solid var(--line);border-radius:8px;
   background:#211711;color:var(--ink);font:700 13px/1.1 'Alegreya Sans',sans-serif;
  }
  .menuCategories button[aria-pressed="true"]{border-color:var(--gold);color:var(--gold);background:#352517}
  .menuCategories~.mg,.menuCategories~.mtg:not(.menuActive){display:none}
  .menuCategories~.mtg.menuActive{margin-top:5px}
 `;
 document.head.append(style);
 const renderMenu=PANELS.meny;
 PANELS.meny=function(title){
  renderMenu(title);
  const groups=[...pnlB.querySelectorAll(':scope > .mg')].map(heading=>({
   label:heading.textContent,grid:heading.nextElementSibling,
  })).filter(group=>group.grid?.classList.contains('mtg'));
  if(!groups.length)return;
  const labels={'Mest använt':'Genvägar','Yrken och belöningar':'Yrken'};
  const select=(index,replay=true)=>{
   groups.forEach(({grid},i)=>{
    grid.classList.toggle('menuActive',i===index);
    buttons[i].setAttribute('aria-pressed',String(i===index));
   });
   pnlB.scrollTop=0;
   if(replay)selectMenuGesture(groups[index].label);
   if(replay&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    groups[index].grid.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
     {duration:230,easing:'ease-out'});
   }
  };
  const buttons=groups.map(({label},index)=>el('button',{
   type:'button',textContent:labels[label]||label,on:()=>select(index),
  }));
  const categories=el('nav',{className:'menuCategories',ariaLabel:'Menykategorier'},...buttons);
  pnlB.prepend(categories);
  const previous=groups.findIndex(({label})=>MENU_GESTURES[label]?.id===selectedMenuGesture?.id);
  select(Math.max(previous,0),previous<0);
 };
}

/* Stående touchläge använder samma chattlogg och skrivfält som spelet. */
{
 const portrait=matchMedia('(orientation:portrait)');
 const touch=matchMedia('(pointer:coarse), (any-pointer:coarse)');
 const isPortrait=()=>{
  // Tangentbordet kan göra visningsytan bredare än hög trots att telefonen står upp.
  if(typeof window.orientation==='number')return window.orientation%180===0;
  const type=window.screen.orientation?.type;
  return type?type.startsWith('portrait'):portrait.matches;
 };
 const windowChat=document.querySelector('.chw');
 const feed=$('#clog');
 const channel=$('#chSel');
 const channelButton=el('button',{type:'button',className:'btn',ariaLabel:'Byt chattkanal',ariaExpanded:'false',ariaControls:'portraitChannels'});
 const channelList=el('div',{id:'portraitChannels',hidden:true,ariaLabel:'Chattkanaler'});
 const updateChannel=()=>{channelButton.textContent=(channel.selectedOptions[0]?.textContent||'Kanal')+' ▾'};
 const toggleChannels=open=>{
  channelList.hidden=!open;
  channelButton.setAttribute('aria-expanded',String(open));
 };
 channelButton.onclick=()=>toggleChannels(channelList.hidden);
 channel.addEventListener('change',updateChannel);
 for(const option of channel.options){
  channelList.append(el('button',{type:'button',className:'btn',textContent:option.textContent,on:()=>{
   channel.value=option.value;
   channel.dispatchEvent(new Event('change'));
   toggleChannels(false);
  }}));
 }
 const header=el('header',null,el('h2',{textContent:'Chatt'}),channelButton);
 const feedHome=document.createComment('chattlogg');
 const formHome=document.createComment('chattformulär');
 feed.before(feedHome);
 chatF.before(formHome);
 const view=el('section',{id:'portraitChat',ariaLabel:'Chatt',hidden:true},header,channelList);
 document.body.append(view);
 const mapPanelOpen=()=>pnlK==='map'&&!pnl.hidden;
 const bagPanelOpen=()=>pnlK==='inv'&&invTab==='eq'&&!pnl.hidden;
 const baseLook=lkFull,decodeLook=fixLook;
 lkFull=function(){
  const look=baseLook.apply(this,arguments);
  if(document.hidden)look.away=1;
  else if(!view.hidden){look.phone=document.activeElement===chatIn?2:1;
   if(document.activeElement===chatIn){look.typing=1;
    if(typeof chatCh!=='undefined'&&chatCh==='w'&&typeof whisperTo!=='undefined'&&whisperTo)look.typingTo=String(whisperTo)}}
  else{
   if(document.activeElement===chatIn&&!chatF.hidden){look.typing=1;
    if(typeof chatCh!=='undefined'&&chatCh==='w'&&typeof whisperTo!=='undefined'&&whisperTo)look.typingTo=String(whisperTo)}
   if(mapPanelOpen())look.map=1;
   else if(bagPanelOpen())look.bag=1;
   else if(pnlK==='meny'&&!pnl.hidden&&selectedMenuGesture){
    look.menuAct=[selectedMenuGesture.id,selectedMenuGesture.sequence];
   }
  }
  return look;
 };
 fixLook=function(data){
  const look=decodeLook.apply(this,arguments);
  if(data?.away===1)look.away=1;
  if(data?.phone===1||data?.phone===2)look.phone=data.phone;
  if(data?.map===1)look.map=1;
  if(data?.typing===1)look.typing=1;
  if(typeof data?.typingTo==='string')look.typingTo=data.typingTo;
  if(data?.bag===1)look.bag=1;
  const gesture=data?.menuAct;
  if(Array.isArray(gesture)&&gesture.length===2&&Number.isInteger(gesture[0])&&gesture[0]>=1&&
     gesture[0]<=menuGestureIcons.length&&Number.isSafeInteger(gesture[1])&&gesture[1]>0)look.menuAct=gesture;
  return look;
 };
 const publishPose=()=>{
  if(!hero||!Z)return;
  LKF=lkFull();
  if(!room)return;
  presT=-Infinity;
  pushPresence(performance.now());
 };
 const posePreview=el('canvas',{width:144,height:104,hidden:true,'aria-hidden':'true',
  style:'width:86px;height:62px;margin-left:auto;pointer-events:none'});
 $('#pnlX').before(posePreview);
 const poseCtx=posePreview.getContext('2d');
 const panelPose=()=>mapPanelOpen()?'map':bagPanelOpen()?'bag':pnlK==='meny'&&!pnl.hidden?'menu':null;
 let previewKind=null,previewStarted=0,previewFrame=0;
 function renderPosePreview(now){
  previewFrame=0;
  if(!hero||!previewKind)return;
  const age=(now-previewStarted)/1000,tm=now/1000,look={...LK,ap:hero.app},previous=g;
  g=poseCtx;
  poseCtx.clearRect(0,0,posePreview.width,posePreview.height);
  try{
   if(previewKind==='map')drawMapHero(71,99,hero.cls,hero.race,look,.42,0,tm,age);
   else if(previewKind==='bag')drawBagHero(63,99,hero.cls,hero.race,look,tm,age,null);
   else if(selectedMenuGesture){
    const gestureAge=(now-selectedMenuGesture.at)/1000;
    drawMenuHero(63,99,hero.cls,hero.race,look,tm,selectedMenuGesture.id,gestureAge);
   }
  }finally{g=previous}
  if(previewKind!=='map'||age<1)previewFrame=requestAnimationFrame(renderPosePreview);
 }
 function syncPosePanel(){
  const kind=hero?panelPose():null;
  if(kind===previewKind)return;
  if(previewKind==='menu')selectedMenuGesture=null;
  previewKind=kind;
  posePreview.hidden=!kind;
  cancelAnimationFrame(previewFrame);
  previewFrame=0;
  if(kind){
   previewStarted=performance.now();
   previewFrame=requestAnimationFrame(renderPosePreview);
  }
  publishPose();
 }
 const renderPanel=renderPnl,closePanel=closePnl;
 renderPnl=function(){
  const result=renderPanel.apply(this,arguments);
  syncPosePanel();
  return result;
 };
 closePnl=function(){
  const result=closePanel.apply(this,arguments);
  syncPosePanel();
  return result;
 };
 const renderHero=drawHero,phoneStarted=new WeakMap(),mapStarted=new WeakMap(),bags=new WeakMap(),menuGestures=new WeakMap();
 drawHero=function(x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref){
  const bagOpen=ref&&look?.bag&&!look.away&&!look.phone&&!dead;
  let bag=ref&&bags.get(ref);
  if(bagOpen&&(!bag||bag.closedAt!=null)){
   bag={openedAt:tm};bags.set(ref,bag);
  }else if(!bagOpen&&bag&&bag.closedAt==null)bag.closedAt=tm;
  const bagAge=bag?tm-bag.openedAt:0,closing=bag?.closedAt==null?null:tm-bag.closedAt;
  const canSearch=bag&&!look?.away&&!look?.phone&&!look?.map&&!dead&&!look?.fo&&!look?.mo&&!look?.sw&&!look?.cc&&!look?.gx&&look?.rl==null&&!look?.pb&&!look?.sm&&!(sw>0)&&!(spin>0);
  if(canSearch&&(closing==null||closing<BAG_CLOSE_TIME)){
   drawBagHero(x,y,cls,race,look,tm,bagAge,closing);
   if(look.typing)drawTypingDots(x,y,look,tm);
   return;
  }
  if(bag&&closing!=null)bags.delete(ref);
  const reading=ref&&look?.map&&!look.away&&!look.phone&&!dead;
  if(reading){
   if(!mapStarted.has(ref))mapStarted.set(ref,ref===P?previewStarted/1000:tm);
   if(!look.fo&&!look.mo&&!look.sw&&!look.cc&&!look.gx&&look.rl==null&&!look.pb&&!look.sm&&!(sw>0)&&!(spin>0)){
    drawMapHero(x,y,cls,race,look,f,hurt,tm,tm-mapStarted.get(ref));
    if(look.typing)drawTypingDots(x,y,look,tm);
    return;
   }
  }else if(ref)mapStarted.delete(ref);
  const menuAct=ref&&look?.menuAct;
  if(menuAct){
   let gesture=menuGestures.get(ref);
   if(!gesture||gesture.sequence!==menuAct[1]){
    gesture={sequence:menuAct[1],startedAt:ref===P&&selectedMenuGesture?selectedMenuGesture.at/1000:tm};
    menuGestures.set(ref,gesture);
   }
   const age=tm-gesture.startedAt;
   if(age>=0&&age<MENU_GESTURE_TIME&&!dead&&!look.mo&&!look.sw&&!look.fo&&!look.cc&&!look.gx&&
      look.rl==null&&!look.pb&&!look.sm&&!(sw>0)&&!(spin>0)){
    drawMenuHero(x,y,cls,race,look,tm,menuAct[0],age);
    if(look.typing)drawTypingDots(x,y,look,tm);
    return;
   }
  }else if(ref)menuGestures.delete(ref);
  const active=ref&&look?.phone&&!dead;
  if(active&&!look.fo&&!look.gx&&look.rl==null&&!look.pb&&!look.sw&&!(sw>0)&&!(spin>0)){
   if(!phoneStarted.has(ref))phoneStarted.set(ref,tm);
   const elapsed=Math.max(0,tm-phoneStarted.get(ref));
   const pose={...look,phoneLift:Math.min(1,elapsed/.3)};
   // En lätt sidovinkel gör att både handen och det hängda vapnet syns.
   const facing=Math.cos(f)<0?Math.PI-.42:.42;
   return drawPhonePoseHero(x,y,cls,race,pose,facing,wk,sw,spin,hurt,dead,tm,ref);
  }
  if(ref&&!active)phoneStarted.delete(ref);
  const result=renderHero.apply(this,arguments);
  if(ref&&look?.typing&&!look.away&&!look.phone&&!dead)drawTypingDots(x,y,look,tm);
  // Markören syns även bakifrån och när en annan pose skymmer telefonen.
  if(ref&&look?.phone&&!dead){
   g.save();g.translate(x+20,y-(look.mo?77:63));
   g.fillStyle='#191212';g.strokeStyle='#8cd8ff';g.lineWidth=1;
   g.beginPath();g.roundRect(-8,-9,16,18,4);g.fill();g.stroke();
   g.fillStyle='#8cd8ff';g.fillRect(-3,-5,6,9);
   if(look.phone===2){g.fillStyle='#fff';g.fillRect(-2,Math.sin(tm*10)*2,4,1)}
   g.restore();
  }
  return result;
 };
 const style=el('style');
 style.textContent=`
 #portraitChat[hidden],body.portraitChatOpen #rot{display:none!important}
 #portraitChat{position:fixed;inset:var(--chat-top,0px) 0 auto;z-index:90;height:var(--chat-height,100dvh);display:flex;flex-direction:column;gap:8px;
  padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));
  box-sizing:border-box;background:#140e0d;pointer-events:auto}
 #portraitChat header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;border-bottom:1px solid var(--line);padding-bottom:4px}
 #portraitChat h2{color:var(--gold);font-size:20px;margin:0}
 #portraitChat:has(#chatIn:focus){padding-bottom:0}
 #portraitChat #clog{flex:1;min-height:0;height:auto;font-size:16px;line-height:1.35;padding:0;overscroll-behavior:contain}
 #portraitChat #clog>div{border:1px solid var(--line);border-radius:11px;background:#231a15;padding:6px 9px;margin:4px 0}
 #portraitChat #chat{position:static;width:100%;margin:0;max-width:none;flex:none}
 #portraitChat #chat>.crow:first-child{display:flex;flex-wrap:nowrap;align-items:stretch;gap:6px;padding:0;border:0;background:none}
 #portraitChat #chSel,#portraitChannels[hidden]{display:none!important}
 #portraitChannels{display:flex;flex-wrap:wrap;gap:4px;flex:none}
 #portraitChat header button,#portraitChannels button{min-height:44px}
 #portraitChat #chatIn{flex:1 1 0;min-width:0;width:auto;min-height:44px;font-size:16px}
 #portraitChat #chat button[type=submit]{order:1;display:grid;place-items:center;flex:0 0 44px;min-height:44px;margin:0;padding:0;font-size:0}
 #portraitChat #chat button[type=submit]::after{content:"↑";font-size:23px}
 #portraitChat #micB{flex:0 0 44px;min-width:44px;padding:0}
 #portraitChat #chClose,#portraitChat #emoRow{display:none!important}
 #tiltHint{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;opacity:.3;z-index:0}
 #tiltHint svg{display:block;margin:0 auto 8px}
 #tiltHint div{font:700 17px Cinzel,serif;color:#c9a86a;letter-spacing:.04em}
 `;
 document.head.append(style);
 /* vrid-mobilen-symbol i chattfönstret (Robin 16:44) */
 const tilt=el('div',{id:'tiltHint',ariaHidden:'true'});
 tilt.innerHTML='<svg width="118" height="118" viewBox="0 0 118 118">'
 +'<path d="M20 34 A46 46 0 0 1 84 22" fill="none" stroke="#c9a86a" stroke-width="3.5" stroke-linecap="round"/>'
 +'<path d="M84 10 L86 26 L71 21 Z" fill="#c9a86a"/>'
 +'<path d="M98 84 A46 46 0 0 1 34 96" fill="none" stroke="#c9a86a" stroke-width="3.5" stroke-linecap="round"/>'
 +'<path d="M34 108 L32 92 L47 97 Z" fill="#c9a86a"/>'
 +'<g transform="rotate(-90 59 59)"><rect x="40" y="24" width="38" height="70" rx="8" fill="#140e0d" stroke="#c9a86a" stroke-width="3"/>'
 +'<rect x="46" y="33" width="26" height="46" rx="3" fill="#c9a86a" opacity=".28"/>'
 +'<circle cx="59" cy="87" r="3" fill="#c9a86a"/></g></svg>'
 +'<div>Du chattar i stående läge</div><div style="font-size:14px;opacity:.85;margin-top:3px">Vrid mobilen för att spela</div>';
 view.append(tilt);
 /* skriver-indikator i stående chatt (Robin 18:04) */
 const typingEl=el('div',{id:'typingHint',ariaHidden:'true'});
 typingEl.innerHTML='<span id="typingName"></span> skriver<span class="tdots"><i>.</i><i>.</i><i>.</i></span>';
 typingEl.style.cssText='display:none;color:#e8a7d8;font-size:15px;padding:6px 9px';
 view.append(typingEl);
 const tstyle=document.createElement('style');
 tstyle.textContent='#typingHint .tdots i{font-style:normal;animation:tdot 1.2s infinite}#typingHint .tdots i:nth-child(2){animation-delay:.2s}#typingHint .tdots i:nth-child(3){animation-delay:.4s}@keyframes tdot{0%,60%,100%{opacity:.2}30%{opacity:1}}';
 document.head.append(tstyle);
 setInterval(()=>{try{
  if(view.hidden){typingEl.style.display='none';return}
  let who=null;
  for(const q of peers.values())if(q.lk&&q.lk.typing&&!q.dummy&&q.lk.typingTo===String(myLab)){who=q;break}
  if(who){typingEl.querySelector('#typingName').textContent=who.n;typingEl.style.display='block';if(feed.lastElementChild!==typingEl){feed.append(typingEl);feed.scrollTop=feed.scrollHeight}}
  else typingEl.style.display='none';
 }catch(e){}},400);
 const fit=()=>{
  const vv=window.visualViewport;
  view.style.setProperty('--chat-height',Math.round(vv?vv.height:innerHeight)+'px');
  view.style.setProperty('--chat-top',Math.round(vv?.offsetTop||0)+'px');
  if(!view.hidden)feed.scrollTop=feed.scrollHeight;
 };
 let wasOpen=false;
 const close=closeChat;
 closeChat=function(){
  if(view.hidden)return close();
  renderChatLog();
 };
 const sync=()=>{
  const active=(touch.matches||navigator.maxTouchPoints>0)&&isPortrait()&&document.body.classList.contains('playing');
  if(active===!view.hidden)return;
  document.body.classList.toggle('portraitChatOpen',active);
  if(active){
   wasOpen=!chatF.hidden;
   view.append(feed,chatF);
   view.hidden=false;
   windowChat.inert=true;
   chatF.hidden=false;
   channel.value=chatCh;
   updateChannel();
   placeChat();
   renderChatLog();
   fit();
  }else{
   chatIn.blur();
   feedHome.after(feed);
   formHome.after(chatF);
   toggleChannels(false);
   windowChat.inert=false;
   view.hidden=true;
   chatF.hidden=!wasOpen;
   placeChat();
   renderChatLog();
  }
  publishPose();
 };
 const publishFocus=()=>queueMicrotask(publishPose);
 chatIn.addEventListener('focus',publishFocus);
 chatIn.addEventListener('blur',publishFocus);
 document.addEventListener('visibilitychange',()=>{
  if(hero&&Z){
   const now=performance.now()/1000;
   if(document.hidden)P.tabJuggle={awayAt:now,z:Z.z,x:P.x,y:P.y};
   else if(P.tabJuggle)P.tabJuggle.backAt=now;
  }
  publishPose();
 });
 portrait.addEventListener('change',sync);
 window.visualViewport?.addEventListener('resize',fit);
 window.visualViewport?.addEventListener('scroll',fit);
 window.screen.orientation?.addEventListener('change',sync);
 addEventListener('orientationchange',()=>requestAnimationFrame(sync));
 addEventListener('resize',()=>{sync();fit()});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 sync();
 // Behåll helskärm där den stöds, men låt användaren vrida till chatten.
 lockLandscape=function(){
  if(!matchMedia('(pointer:coarse)').matches)return;
  try{document.documentElement.requestFullscreen?.({navigationUI:'hide'})?.catch(()=>{});}catch(e){}
 };
}

/* ---------- Steg 3 (klientdelen, Claude): veckolås som är fail-closed, raidbelöning en gång per boss och vecka ----------
   Låset är ett raidlock-dokument som reglerna bara låter skapas (aldrig ändras): set() på ett befintligt
   dokument nekas. Belöningen ges ENDAST när skapandet lyckades. Nätverksfel → belöningen köas och
   hämtas när anslutningen är tillbaka (samma vecka), så ärliga spelare förlorar inget. */
const RLFN={};
function rlLocal(){const c=hero.cnt||(hero.cnt={}),wk=weekNo();if(!c.rlw||c.rlw.wk!==wk)c.rlw={wk,got:{}};return c.rlw}
function rlClaim(key){return new Promise(res=>{if(typeof db==='undefined'||!db||!uid){res('local');return}
 const id='raidlock/'+uid+'_'+hero.id+'_'+weekKey()+(key?'_'+key:'');
 db.doc(id).set({k:key||'morgrim',t:Date.now()}).then(()=>res('ok')).catch(e=>{const c=String(e&&(e.code||e.message)||e||'');res(/permission/i.test(c)?'taken':'err')})})}
function rlGate(key,kind,data,already){const L=rlLocal();if(L.got[key]){if(already)already();return}
 L.got[key]=2; // 2 = pågår (stoppar dubbelanrop medan låset skrivs)
 rlClaim(key).then(r=>{if(r==='ok'||r==='local'){L.got[key]=1;dirty=1;try{RLFN[kind](data)}catch(e){console.error(e)}}
  else if(r==='taken'){L.got[key]=1;dirty=1;if(already)already()}
  else{delete L.got[key];const q=hero.cnt.rlq||(hero.cnt.rlq=[]);if(!q.some(x=>x.key===key))q.push({key,kind,data,wk:L.wk});dirty=1;msg('Kunde inte nå servern – belöningen hämtas automatiskt när anslutningen är tillbaka')}})}
setInterval(()=>{try{if(!hero||!hero.cnt||!hero.cnt.rlq||!hero.cnt.rlq.length)return;const wk=weekNo();hero.cnt.rlq=hero.cnt.rlq.filter(x=>x.wk===wk);for(const x of hero.cnt.rlq.splice(0)){rlGate(x.key,x.kind,x.data)}}catch(e){}},30000);
// raidbossarna (presence-nyckeln k kan roteras av ledaren – låset gör att bara första kill per vecka räknas)
{const _r=raReward;RLFN.ra=k=>_r(k);raReward=function(k){if(!k||!RB[k.i])return;rlGate('rb'+(k.i|0),'ra',{i:k.i|0,n:Math.max(1,Math.min(4,k.n|0)),df:Math.max(0,Math.min(2,k.df|0)),k:k.k},()=>msg(RB[k.i].n+' har fallit · belöningen är redan hämtad den här veckan'))}}
{const _r=raidReward;RLFN.ob=s=>_r(s);raidReward=function(s){const st=(s&&s.st)|0;if(!RB[st])return;rlGate('ob'+st,'ob',{st,df:Math.max(0,Math.min(2,(s&&s.df)|0))},()=>msg(RB[st].n+' har fallit · belöningen är redan hämtad den här veckan'))}}
{const _r=drReward;RLFN.nid=()=>{const z=Z.z;if(z!=='drake'){Z.z='drake';try{_r()}finally{Z.z=z}}else _r()};drReward=function(){if(Z.z!=='drake')return;rlGate('nid','nid',0,()=>msg('Nidhögg har fallit · belöningen är redan hämtad den här veckan'))}}
// Morgrim (Avgrundsporten): samma lås-id som förut (uid_hjälte_vecka) så redan hämtade veckor räknas
RLFN.av=()=>{const wk=weekNo();hero.cnt.rlk=wk;dirty=1;
 const [s,n]=AVLOOT[(Math.random()*AVLOOT.length)|0];let it=null;for(let i=0;i<300;i++){const t=mkItem(62,.97,hero.cls,s);if(!it||t.r>it.r)it=t;if(t.r>=4)break}it.n=n;it.ex='morgrim';try{it.v=value(it)}catch(e){}bagAdd(it);msg('Morgrims byte: '+n+'!');pop(P.x,P.y-90,n,'#ff8a1e');try{snd('lvl')}catch(e){}};
avLoot=function(){const wk=weekNo();hero.cnt=hero.cnt||{};if((hero.cnt.rlk|0)===wk){msg('Du har redan fått Morgrims byte den här veckan');return}
 rlGate('','av',0,()=>{hero.cnt.rlk=wk;msg('Du har redan fått Morgrims byte den här veckan')})};

/* ---------- v368 (Robin 11:18): rasförmågan och förmåga 5 (överst i bågen) borttagna ---------- */
{const st=document.createElement('style');st.textContent='#bA4{display:none!important}';document.head.append(st)}
{const _u=useAb;useAb=function(i,tg){if(i===4)return;return _u.apply(this,arguments)}}
{const _sp=PANELS.spb;PANELS.spb=function(T2){_sp.apply(this,arguments);try{const bar=pnlB.querySelector('.spbar');if(bar&&bar.children[4])bar.children[4].remove();for(const p of pnlB.querySelectorAll('p'))if(/Välj vilka fem/.test(p.textContent))p.textContent=p.textContent.replace('Välj vilka fem','Välj vilka fyra').replace('1–5','1–4')}catch(e){}}}
{const _am=aimMouse;aimMouse=function(i){if(i===4)return;return _am.apply(this,arguments)}}

/* ---------- v377 världskartan (Robin 11:45): visa hela världen på alla skärmar + tillbaka-knapp till zonen ----------
   Canvasen fick tidigare sin storlek via object-fit/max-height:100dvh, som äldre Safari inte klarar för <canvas> –
   kartan blev för stor och kapades. Nu räknas storleken ut i px så hela världen alltid ryms. */
{if(!document.getElementById('mapWorldCss')){const st=document.createElement('style');st.id='mapWorldCss';
 st.textContent='.panel.mapWorld header{margin-bottom:2px}.panel.mapWorld header h2{font-size:17px}'
 +'.panel.mapWorld .x{width:36px;height:36px}.panel.mapWorld .tabs{margin-bottom:4px}'
 +'.panel.mapWorld .tabs button{min-height:34px;font-size:13px}';
 document.head.append(st)}
const _m=PANELS.map;PANELS.map=function(T2){_m.apply(this,arguments);
 try{pnl.classList.toggle('mapWorld',mapTab==='varld')}catch(e){}
 if(mapTab!=='varld')return;try{
 const c=pnlB.querySelector('canvas');if(!c)return;
 const back=Bt('← '+(ZN[Z.z]||'Zonen'),()=>{mapTab='zon';renderPnl()});back.title='Tillbaka till zonen du är i';const tb=pnlB.querySelector('.tabs');if(tb){back.style.marginLeft='auto';tb.append(back)}else c.before(back);
 const hint=c.nextElementSibling;if(hint&&innerHeight<560)hint.remove();
 const fit=()=>{if(!c.isConnected){removeEventListener('resize',fit);return}const W=Math.max(120,pnlB.clientWidth-8),top=c.getBoundingClientRect().top,H=Math.max(120,innerHeight-top-(innerHeight<560?10:34)),k=Math.min(W/c.width,H/c.height);
  c.style.objectFit='';c.style.maxHeight='none';c.style.maxWidth='none';c.style.width=Math.floor(c.width*k)+'px';c.style.height=Math.floor(c.height*k)+'px'};
 requestAnimationFrame(fit);addEventListener('resize',fit)}catch(e){}}}

/* ---------- v383 karta fryser skärmen på iPhone (Robin 14:06): kartans canvasar (värld 1040x780 +
   pergament-cache + zon 640x640) låg kvar i den dolda panelen efter stängning och höll canvasminne;
   Safari kan då rensa spelcanvasens backing store -> frusen bild tills rotation tvingade resize().
   Nu släpps kartcanvasarna vid stängning och spelcanvasen allokeras om, som vid rotation.
   v598: pergament-cachen (WMP) behålls däremot — att nollställa den gjorde att
   varje öppning regenererade pergamentet synkront med frysning/tom karta som följd. */
{const _cp=closePnl;closePnl=function(){const wasMap=pnlK==='map';_cp.apply(this,arguments);
 try{pnl.classList.remove('mapWorld')}catch(e){}
 if(!wasMap)return;
 try{pnlB.replaceChildren()}catch(e){}
 requestAnimationFrame(()=>{try{resize()}catch(e){}try{if(typeof fitHud==='function')fitHud()}catch(e){}})}}

/* ---------- v384 PvE-arena: oändlig stege (Robin 14:13) ----------
   PvP orörd. PvE: en bot i taget, grindar efter 5 s, vinst = nästa nivå i oändlighet.
   Exponentiell skalning: liv x1,22/nivå, skada x1,14/nivå från 0,5x; AI:n blir smartare
   (sm 0 -> 1 vid nivå 4 -> 2/smart vid nivå 7), reaktion/GCD/cooldowns skärps med nivån. */
TOPF.a1='Arena PvP';TOPF.ap='Arena PvE';TOPF.ar='Arenarating · Brandgapet';
function arPveD(lvl){const k=lvl-1;return{h:.5*Math.pow(1.16,k),d:.5*Math.pow(1.16,k),re:Math.min(.95,.15+.09*k),sm:lvl<4?0:lvl<7?1:2,gcd:Math.max(.6,1-.05*k),acd:Math.max(.75,1-.03*k),cdm:Math.max(.5,1-.06*k),mp:1+Math.min(2,.25*k),sp:1+Math.min(.15,.015*k),n:'Nivå '+lvl}}
function arPveCls(){const c=Object.keys(CL).filter(k=>!CL[k].hidden&&ABCL[k]);return c[Math.random()*c.length|0]}
let arRestored=0;
async function arRestoreTop(){if(arRestored||!db||!uid||!hero)return;arRestored=1;
 try{const s2=await db.doc('top/h'+hash(uid+':'+hero.id)).get();if(!s2||!s2.exists)return;
  const v=s2.data()||{},r=arRec();let ch=0;
  if(num(v.ap)>(r.pve||0)){r.pve=num(v.ap)|0;ch=1}
  if(num(v.a1)>0&&(r.w+r.l)===0){r.r=num(v.a1)|0;ch=1}
  if(ch){dirty=1;try{save()}catch(e){}if(pnlK==='ar1')renderPnl()}}catch(e){}}
async function arPveStart(){if(AR.m){msg('Du är redan i en match');return}arLeave(true);await arRestoreTop();
 const lvl=Math.max(1,arRec().pve||1);
 arStart({mid:'pve'+Date.now().toString(36),opp:'bot',n:'Arenan · PvE',side:0,bot:{pve:lvl,cls:arPveCls()}});
 if(AR.m){AR.m.pve=lvl;AR.m.open=performance.now()+5000}
 msg('PvE-arena · Nivå '+lvl+' · Vinn för att gå upp i nivå — det tar aldrig slut')}
let arPveBox=null;
function arPveCloseBox(){if(arPveBox){arPveBox.remove();arPveBox=null}}
function arPveShowBox(title,text,btns){arPveCloseBox();
 if(!document.getElementById('arCss')){const st=document.createElement('style');st.id='arCss';st.textContent='#arBox{position:fixed;z-index:70;left:50%;top:22%;transform:translateX(-50%);width:min(320px,86vw);background:rgba(20,12,10,.96);border:2px solid #c9a26a;border-radius:14px;padding:14px;text-align:center;box-shadow:0 12px 40px #000;font:600 14px "Alegreya Sans",sans-serif;color:#f1e6cf}#arBox h3{margin:0 0 6px;font:800 17px Cinzel,serif;color:#ffcf6a}#arBox .bar{height:6px;background:#000a;border-radius:3px;overflow:hidden;margin:10px 0}#arBox .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff6a3a,#ffcf6a)}#arBox .row{display:flex;gap:8px;justify-content:center}#arBox .btn{min-width:110px}';document.head.append(st)}
 arPveBox=el('div',{id:'arBox'});arPveBox.append(el('h3',{textContent:title}),el('div',{textContent:text}),
  el('div',{className:'row',style:'margin-top:12px'},...btns.map(([t,f,gold])=>Bt(t,()=>{arPveCloseBox();f()},gold?'gold':''))),
  el('div',{textContent:'✕ / Mellanslag: '+btns[0][0]+' · ○ / Esc: '+btns[1][0],style:'margin-top:8px;font-size:12px;opacity:.75'}));
 document.body.append(arPveBox);
 // handkontroll: X = första valet, Cirkel = andra (Robin 14:42). Knappen måste släppas
 // först, annars bekräftar ett hållet anfallshåll direkt när rutan dyker upp.
 {let prev=[true,true],prevSp=true,prevEsc=true;
  const pick=i=>{const btn=arPveBox&&arPveBox.querySelectorAll('button')[i];if(btn)btn.click()};
  const iv2=setInterval(()=>{if(!arPveBox){clearInterval(iv2);return}
   // PC: Mellanslag = fortsätt, Esc = avsluta (spAct/keys läses, spelets egna
   // keydown-lyssnare stoppar annars händelsen innan den når hit)
   const sp=typeof spAct!=='undefined'&&!!spAct;if(sp&&!prevSp){clearInterval(iv2);pick(0);return}prevSp=sp;
   const esc=typeof keys!=='undefined'&&keys.has('escape');if(esc&&!prevEsc){clearInterval(iv2);pick(1);return}prevEsc=esc;
   let gp=null;try{for(const q of navigator.getGamepads())if(q&&q.connected){gp=q;break}}catch(e){}
   if(!gp)return;const bs=gp.buttons||[];
   for(const i of[0,1]){const pr=!!(bs[i]&&bs[i].pressed);
    if(pr&&!prev[i]){clearInterval(iv2);pick(i);return}
    prev[i]=pr}},50)}
 const iv=setInterval(()=>{if(!arPveBox){clearInterval(iv);return}if(!AR.m||!arIn()){arPveCloseBox();clearInterval(iv)}},500)}
function arPveNext(lvl){const m=AR.m;if(!m)return;m.pve=lvl;m.state='wait';m.open=performance.now()+5000;m.gone=0;m.res=null;m.timeout=0;m.deadline=0;
 P.dead=0;P.hp=S.mhp;P.mp=S.mmp;P.db={};P.stealth=false;P.vanishUntil=0;P.stCdUntil=0;P.cmbUntil=0;P._inCombat=false;P.acd=[0,0,0,0,0];P.scd=0;P.x=AR_SPAWN_W.x;P.y=AR_SPAWN_W.y;P.face=0;
 if(Z.gates)for(const gt of Z.gates)for(let y=gt.y0;y<=gt.y1;y++)Z.fb.add(y*Z.N+gt.x);
 mobs=mobs.filter(x=>!x.arb);arSpawnBot(Z,{pve:lvl,cls:arPveCls()});msg('PvE-arena · Nivå '+lvl)}
function arPveQuit(){const m=AR.m;if(!m)return;const b=m.back;AR.m=null;P.duel=null;mobs=mobs.filter(x=>!x.arb);
 if(arIn())travel(b&&okZ(b.z)?b.z:'stad',b&&okZ(b.z)?{x:b.x,y:b.y}:{});P.dead=0;P.hp=S.mhp;P.mp=S.mmp}
{const _ae=arEnd;arEnd=function(win){const m=AR.m;
 if(m&&m.pve&&m.state!=='done'){const lvl=m.pve,r=arRec();m.state='done';m.res=win;
  if(win){r.pve=Math.max(r.pve||0,lvl);const gold=Math.round(15*Math.pow(lvl,1.6));hero.gold+=gold;dirty=1;try{save()}catch(e){}
   P.hp=S.mhp;P.mp=S.mmp;P.db={};mobs=mobs.filter(x=>!x.arb);try{snd('lvl')}catch(e){}
   arPveShowBox('Nivå '+lvl+' klar!','+'+gold+' guld · Bästa nivå: '+(r.pve||0)+'. Nästa motståndare är nivå '+(lvl+1)+' — starkare och smartare.',
    [['Fortsätt',()=>arPveNext(lvl+1),1],['Avsluta',()=>arPveQuit()]])}
  else{r.pve=Math.max(r.pve||0,lvl-1);dirty=1;try{save()}catch(e){}try{snd('die')}catch(e){}
   arPveShowBox(m.timeout?'Tiden tog slut på nivå '+lvl:'Du föll på nivå '+lvl,'Bästa nivå: '+(r.pve||0)+'. Försök igen på samma nivå eller avsluta.',
    [['Försöka igen',()=>arPveNext(lvl),1],['Avsluta',()=>arPveQuit()]])}
  return}
 return _ae.apply(this,arguments)}}
/* v387 arenaregler (Robin 14:34): tidsgräns 2 min i PvE, inga läkedrycker i arenan,
   inga förmågor medan nedräkningen pågår och grindarna är stängda.
   Undantag (Robin 2026-12-14 21:58): Osynlighet får kastas under nedräkningen —
   rogues ska kunna stå osynliga när grindarna öppnas (WoW-modellen v589);
   grind-spärren blockerade den och v589-proben missade det eftersom den
   kallade castStealth() direkt efter grindöppning. Attack, ult och alla
   andra förmågor är fortfarande låsta tills grindarna öppnas. */
{const _ao=arOpen;arOpen=function(){_ao.apply(this,arguments);const m=AR.m;if(m&&m.pve)m.deadline=performance.now()+120000}}
setInterval(()=>{const m=AR.m;if(m&&m.pve&&m.state==='fight'&&m.deadline&&performance.now()>m.deadline){m.timeout=1;m.deadline=0;arEnd(false)}},250);
{const _pot=potion;potion=function(){if(AR.m&&arIn()){msg('Läkedrycker är förbjudna i arenan');return}return _pot.apply(this,arguments)}}
{const _ua=useAb;useAb=function(i,tg){if(AR.m&&AR.m.state==='wait'&&arIn()){const ab=abList()[i];if(!ab||ab.t!=='stealth'){msg('Vänta på grindarna');return}}return _ua.apply(this,arguments)}}
{const _uu=ultUse;ultUse=function(){if(AR.m&&AR.m.state==='wait'&&arIn()){msg('Vänta på grindarna');return}return _uu.apply(this,arguments)}}
{const _atk=attack;attack=function(){if(AR.m&&AR.m.state==='wait'&&arIn()){msg('Vänta på grindarna');return}return _atk.apply(this,arguments)}}
/* v388 arenalistor i topplistan under menyknappen (Robin 14:36): pokalknappen vid
   minimapen öppnar Raidtopplistan — där ska Arena PvP och Arena PvE också finnas. */
const ARLB={data:{},t:{}};
function arlbLoad(f){if(!db||performance.now()-(ARLB.t[f]||-1e9)<20000)return;ARLB.t[f]=performance.now();
 db.collection('top').orderBy(f,'desc').limit(20).get().then(s2=>{
  ARLB.data[f]=s2.docs.map(d=>{const v=d.data()||{};return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}}).filter(r=>r.v>0);
  if(pnlK==='raidlb')renderPnl()}).catch(()=>{ARLB.data[f]=[]})}
{const _rl=PANELS.raidlb;PANELS.raidlb=function(T2){const k=RLB.sel;
 const arenaTabs=()=>{const row=pnlB.querySelector('div');if(!row)return;
  for(const [bk,bn] of [['arpvp','Arena PvP'],['arpve','Arena PvE']]){const b=Bt(bn,()=>{RLB.sel=bk;renderPnl()},bk===k?'gold':'');b.classList.add('rlbtab');row.append(b)}};
 if(k!=='arpvp'&&k!=='arpve'){_rl.apply(this,arguments);try{arenaTabs()}catch(e){}return}
 T2.textContent='Topplista';
 pnlB.append(el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px'},
  ...RLB_BOSS.map(([bk,bn])=>{const b=Bt(bn,()=>{RLB.sel=bk;renderPnl()},'');b.classList.add('rlbtab');return b})));
 arenaTabs();
 const f=k==='arpvp'?'a1':'ap';arlbLoad(f);const L=ARLB.data[f];
 pnlB.append(H3(k==='arpvp'?'Arena PvP · rating 1 mot 1':'Arena PvE · bästa nivå i stegen'));
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
 pnlB.append(el('div',{className:'list'},...L.map((r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
  i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:k==='arpve'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))})))))}}
/* v396 topplistan i kategorier (Robin 15:21): Raid / Arena / Spelare.
   Raid: bossar sorterade efter svårighetsgrad, world first + snabbaste/flest kills/skada/läkning.
   Arena: PvP-rating och PvE-nivå. Spelare: nivå, prestationer, guld, PvP-segrar, rift, raidtid, kill streak. */
const TLB={cat:'raid',boss:'raid_0',arena:'arpve',spel:'l',data:{},t:{}};
const TLB_DIFF={'raid_0':1,'raid_1':2,'raid_2':3,'raid_3':4,'drake':4,'raid2_b0':3,'raid2_b1':4,'raid2_b2':5};
const TLB_SPEL=[['l','Nivå'],['ac','Prestationer'],['g','Guld'],['pv','PvP-segrar'],['rf','Högsta rift'],['rt','Snabbaste raid'],['ks','Kill streak']];
function tlbLoad(f){if(!db||performance.now()-(TLB.t[f]||-1e9)<20000)return;TLB.t[f]=performance.now();
 const q=f==='rt'?db.collection('top').where('rt','>',0).orderBy('rt','asc').limit(20)
  :db.collection('top').orderBy(f,'desc').limit(20);
 q.get().then(s2=>{TLB.data[f]=s2.docs.map(d=>{const v=d.data()||{};
   return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}})
  .filter(r=>r.v>0);
  if(pnlK==='raidlb')renderPnl()}).catch(()=>{TLB.data[f]=[]})}
function tlbFmt(f,v){if(f==='l'){const lv=Math.floor(v),par=Math.round((v-lv)*100);
   return 'Nivå '+lv}
 if(f==='g')return Math.floor(v).toLocaleString('sv')+' guld';
 if(f==='rt')return fmtSec(v);
 if(f==='rf')return 'Rift '+Math.floor(v);
 return String(Math.floor(v))}

/* bläddring för topplistorna: 6 rader per sida i 2 kolumner, ingen scroll */
TLB.page=0;
function tlbPaged(L,rowFn){
 const per=6,pages=Math.max(1,Math.ceil(L.length/per));
 TLB.page=Math.max(0,Math.min(pages-1,TLB.page|0));
 const start=TLB.page*per;
 const grid=el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:6px'},
  ...L.slice(start,start+per).map((r,i)=>{const it=rowFn(r,start+i);it.style.padding='6px 10px';it.style.margin='0';return it}));
 const nav=el('div',{style:'display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px'});
 const mk=(txt,d,dis)=>{const b=Bt(txt,()=>{TLB.page+=d;renderPnl()});
  b.style.cssText='min-width:52px;min-height:42px;font-size:18px';b.disabled=!!dis;
  if(dis)b.style.opacity='.35';return b};
 nav.append(mk('◀',-1,TLB.page<=0),
  el('span',{textContent:'Sida '+(TLB.page+1)+' av '+pages,style:'font-weight:700;color:#c9a86a'}),
  mk('▶',1,TLB.page>=pages-1));
 return [grid,nav]}

{const _rl2=PANELS.raidlb;PANELS.raidlb=function(T2){
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:8px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='40px';return b}));
 const subRow=items=>el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px'},...items);
 if(TLB.cat==='raid'){
  RLB.sel=TLB.boss;_rl2.apply(this,arguments);T2.textContent='Topplista';
  const oldTabs=pnlB.querySelector('div');if(oldTabs)oldTabs.remove();
  const bossTabs=subRow(RLB_BOSS.map(([bk,bn])=>{
   const b=Bt(bn+' '+'★'.repeat(TLB_DIFF[bk]||1),()=>{TLB.boss=bk;RLB.sel=bk;renderPnl()},bk===TLB.boss?'gold':'');
   b.classList.add('rlbtab');return b}));
  pnlB.prepend(catRow,bossTabs,
   Pp('Bossarna är sorterade efter svårighetsgrad, lättast först. Välj en boss för att se world first, snabbaste kill, flest kills och mest skada/läkning.','small'));
  return}
 if(TLB.cat==='arena'){
  pnlB.append(catRow,subRow([['arpvp','Arena PvP'],['arpve','Arena PvE']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.arena=k;TLB.page=0;renderPnl()},TLB.arena===k?'gold':'');b.classList.add('rlbtab');return b})));
  const f=TLB.arena==='arpvp'?'a1':'ap';arlbLoad(f);const L=ARLB.data[f];
  if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
  if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
  if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
  pnlB.append(...tlbPaged(L,(r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
   i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',
   el('b',{textContent:TLB.arena==='arpve'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))}))));
  return}
 // Spelare
 pnlB.append(catRow,subRow(TLB_SPEL.map(([k,n])=>{
  const b=Bt(n,()=>{TLB.spel=k;TLB.page=0;renderPnl()},TLB.spel===k?'gold':'');b.classList.add('rlbtab');return b})));
 const f=TLB.spel;tlbLoad(f);const L=TLB.data[f];
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
 pnlB.append(...tlbPaged(L,(r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
  i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:tlbFmt(f,r.v)}))))}}

/* v404 raidfliken som boss-karusell (Robin 16:20): svåraste bossen först,
   pilar bläddrar mellan bossarna, kort i rutnät 3 per rad. */
TLB.boss='raid2_b2';
const TLB_ORDER=['raid_0','raid_1','raid2_b0','raid_2','raid_3','drake','raid2_b1','raid2_b2'];
{const _rl3=PANELS.raidlb;PANELS.raidlb=function(T2){
 if(TLB.cat!=='raid')return _rl3.apply(this,arguments);
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:10px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='40px';return b}));
 pnlB.append(catRow);
 const idx=Math.max(0,TLB_ORDER.indexOf(TLB.boss)),bk=TLB_ORDER[idx];
 const bn=(RLB_BOSS.find(b=>b[0]===bk)||[,''])[1];
 const step=d=>{TLB.boss=TLB_ORDER[(idx+d+TLB_ORDER.length)%TLB_ORDER.length];RLB.sel=TLB.boss;renderPnl()};
 const arrow=(txt,d)=>{const b=Bt(txt,()=>step(d));b.style.cssText='min-width:48px;min-height:44px;font-size:20px;flex:none';return b};
 pnlB.append(el('div',{style:'display:flex;align-items:center;gap:8px;margin-bottom:4px'},
  arrow('◀',-1),
  el('div',{style:'flex:1;text-align:center;min-width:0'},
   el('div',{textContent:bn,style:'font:800 clamp(18px,4vw,26px) Cinzel,serif;color:#f2d04a;line-height:1.05'}),
   el('div',{textContent:'★'.repeat(TLB_DIFF[bk]||1)+' · '+(idx+1)+' av '+TLB_ORDER.length+' bossar',
    style:'color:#c9a86a;font-size:13px;margin-top:2px'})),
  arrow('▶',1)));
 if(!(bk in RLB.data)){RLB.data[bk]=null;rlbLoad(bk)}
 const d=RLB.data[bk];
 if(d===null){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 const cn=c=>(typeof CL!=='undefined'&&CL[c]&&CL[c].n)||c||'';
 const card=(title,rows)=>el('div',{style:'background:#140c0acc;border:1.5px solid #5a4a3a;border-radius:10px;padding:7px 9px;min-width:0'},
  el('div',{textContent:title,style:'font:700 11px Cinzel,serif;color:#c9a86a;letter-spacing:.06em;margin-bottom:4px'}),
  ...(rows.length?rows:[el('div',{textContent:'Ingen än — bli först!',style:'opacity:.65;font-size:13px'})]));
 const line=(main,sub,col)=>el('div',{style:'margin-bottom:3px'},
  el('div',{textContent:main,style:'font-weight:700;font-size:13px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'+(col?';color:'+col:'')}),
  sub?el('small',{textContent:sub,style:'display:block;opacity:.75;font-size:11px;line-height:1.2'}):null);
 const grid=el('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px'});
 // rad 1: world first, snabbaste, flest kills
 const wf=d.wf?[line('🏆 '+(d.wf.ns||[]).join(', ')+(d.wf.nb?' + '+d.wf.nb+' bottar':''),
   new Date(num(d.wf.d)).toLocaleDateString('sv-SE')+' · '+fmtSec(d.wf.t)+' · '+(DFN[d.wf.df|0]||''),'#ffd34d')]:[];
 grid.append(card('WORLD FIRST',wf));
 grid.append(card('SNABBASTE KILL',(d.fast||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+fmtSec(e.t),(e.ns||[]).join(', ')+(e.nb?' + '+e.nb+' bottar':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#ffd34d':''))));
 grid.append(card('FLEST KILLS',(d.kc||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.k),cn(e.c)+(e.l?' · nivå '+e.l:''),i===0?'#ffd34d':''))));
 // rad 2: skada, läkning, bossfakta
 grid.append(card('MEST SKADA /S',(d.dmg||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv'),cn(e.c)+(e.bot?' · bott':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#ff8a6a':''))));
 grid.append(card('MEST LÄKNING /S',(d.heal||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv'),cn(e.c)+(e.bot?' · bott':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#7dff9a':''))));
 const totKills=(d.kc||[]).reduce((a,e)=>a+num(e.k),0);
 grid.append(card('BOSSEN',[
  line('Svårighet '+'★'.repeat(TLB_DIFF[bk]||1),'av 5 stjärnor'),
  line(totKills?totKills+' kills registrerade':'Inga kills än',
   d.fast&&d.fast.length?'Snabbaste: '+fmtSec(d.fast[0].t):'')]));
 pnlB.append(grid)}}

/* v597 topplista-kategori Valvets prövning (Robin 2026-12-15 00:10):
   fjärde fliken i TOPPLISTA-panelen. Banorna bläddras med pilar som
   raidbossarna (v404-karusellen), top 10 tider per bana + egen rank
   även utanför top 10. Data: samma provning/-docs som banans egen
   🏆-panel, via PV.fetchLB/PV.lbFor i js/provning.js. */
TLB.pv=0;
const PVTLB={docs:null,loading:false,err:false};
{const _rl4=PANELS.raidlb;PANELS.raidlb=function(T2){
 if(TLB.cat!=='provning')return _rl4.apply(this,arguments);
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:6px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='32px';b.style.padding='2px';return b}));
 pnlB.append(catRow);
 const levels=(typeof PV!=='undefined'&&PV.LEVELS?PV.LEVELS.slice(0,10):[])
  .map(l=>({id:l.id,n:l.n}));
 if(!levels.length){pnlB.append(Pp('Valvets prövning laddar …','small'));return}
 const idx=Math.max(0,Math.min(levels.length-1,TLB.pv|0));TLB.pv=idx;
 const lv=levels[idx];
 const step=d=>{TLB.pv=(idx+d+levels.length)%levels.length;renderPnl()};
 const arrow=(txt,d)=>{const b=Bt(txt,()=>step(d));
  b.style.cssText='min-width:48px;min-height:34px;font-size:20px;flex:none';return b};
 let ownBest=0;try{ownBest=(hero&&hero.pv&&hero.pv.best&&hero.pv.best[lv.id])||0}catch(e){}
 pnlB.append(el('div',{style:'display:flex;align-items:center;gap:8px;margin-bottom:4px'},
  arrow('◀',-1),
  el('div',{style:'flex:1;text-align:center;min-width:0'},
   el('div',{textContent:lv.n,style:'font:800 clamp(17px,3.6vw,23px) Cinzel,serif;color:#7dffc8;line-height:1.05'}),
   el('div',{className:'pvTlbSub',textContent:'Bana '+(idx+1)+' av '+levels.length+' · snabbaste tider'+(ownBest?' · ditt rekord '+ownBest.toFixed(1)+' s':''),
    style:'color:#c9a86a;font-size:13px;margin-top:2px'})),
  arrow('▶',1)));
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!PVTLB.docs&&!PVTLB.loading&&typeof PV!=='undefined'&&PV.fetchLB){
  PVTLB.loading=true;PVTLB.err=false;
  PV.fetchLB().then(docs=>{PVTLB.docs=docs;PVTLB.loading=false;
   if(pnlK==='raidlb'&&TLB.cat==='provning')renderPnl()})
  .catch(()=>{PVTLB.loading=false;PVTLB.err=true;
   if(pnlK==='raidlb'&&TLB.cat==='provning')renderPnl()})}
 if(PVTLB.err){pnlB.append(Pp('Kunde inte läsa topplistan just nu.','small'));return}
 if(!PVTLB.docs){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 const lb=PV.lbFor(lv.id,PVTLB.docs);
 /* egen rank synlig direkt i underrubriken — raden under top 10 kan
    hamna under kanten på mobil landscape (ingen scroll, Robin) */
 try{const sub=pnlB.querySelector('.pvTlbSub');
  if(sub&&lb.rank>0)sub.textContent+=' · din rank '+lb.rank+' av '+lb.total}catch(e){}
 if(!lb.rows.length){pnlB.append(Pp('Ingen har klarat banan än — bli först!','small'));return}
 const row=(r,i,me)=>{const it=LI((i+1)+'. '+r.n+(me?' (du)':''),'',
   me?'#ffe98a':i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',
   el('b',{textContent:r.t.toFixed(1)+' s'}));
  it.style.padding='2px 10px';it.style.margin='0';it.style.fontSize='13px';it.style.lineHeight='1.2';
  const sm=it.querySelector('small');if(sm)sm.style.display='none';return it};
 pnlB.append(el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px'},
  ...lb.rows.map((r,i)=>row(r,i,lb.me&&r.id===lb.me.id))));
 if(lb.rank>10&&lb.me)
  pnlB.append(el('div',{style:'margin-top:6px;border-top:1px solid #5a4a3a;padding-top:6px'},
   row(lb.me,lb.rank-1,true)));
 else if(lb.rank>0)
  pnlB.append(Pp('Din rank: '+lb.rank+' av '+lb.total,'small','margin-top:8px;text-align:center'));
 else
  pnlB.append(Pp('Du har ingen tid på banan än — klara den via portalen i Kronstad!','small','margin-top:8px;text-align:center'));
}}

/* viskningsaviseringar
 (Robin 17:02): notis på mobilen när någon viskar,
   även när spelet ligger i bakgrunden. Kräver tillstånd (klockan i chatten
   eller Inställningar → Aviseringar). På iPhone krävs att spelet lagts
   till på hemskärmen för att notiser ska fungera. */
let swReg=null;
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').then(r=>swReg=r).catch(()=>{})}catch(e){}}
function whisperNotify(n,t){
 try{
  if(!window.Notification||Notification.permission!=='granted')return;
  if(!document.hidden)return; /* bara när man är urtabbad (Robin 17:17) */
  const opts={body:String(t).slice(0,140),icon:'icon192.png',badge:'icon192.png',
   tag:'viska-'+n,renotify:true,vibrate:[120,60,120]};
  if(swReg&&swReg.showNotification)swReg.showNotification('💬 '+n+' viskar till dig',opts).catch(()=>{});
  else new Notification('💬 '+n+' viskar till dig',opts);
 }catch(e){}}
{const _acW=addChat;addChat=function(ch,n,t){_acW(ch,n,t);
 if(ch==='w'&&hero&&n!==hero.name&&!String(n).startsWith(hero.name+' →'))
  whisperNotify(n,t)}}
/* klocka i chattfönstret för att slå på aviseringar */
setTimeout(()=>{try{
 const head=document.querySelector('#portraitChat header');if(!head)return;
 const bell=Bt('🔔',async()=>{
  try{
   if(!window.Notification){msg('Aviseringar stöds inte i den här webbläsaren. På iPhone: lägg till spelet på hemskärmen först.');return}
   const p=await Notification.requestPermission();
   if(p==='granted'){SETG.ntf=1;saveSet();msg('Aviseringar på — du får en notis när någon viskar till dig');bell.textContent='🔔✓'}
   else msg('Aviseringar är blockerade — tillåt dem i webbläsarens inställningar');
  }catch(e){msg('Aviseringar stöds inte här')}});
 bell.title='Aviseringar vid viskningar';
 if(window.Notification&&Notification.permission==='granted'&&SETG.ntf)bell.textContent='🔔✓';
 head.insertBefore(bell,head.children[1]||null);
}catch(e){}},800);

/* snabbkommando viska (Robin 17:08): /viska Namn meddelande, /w Namn, /r svar */
{const _scW=sendChat;sendChat=function(t){
 const s=String(t||'').trim();
 let m=/^\/(?:viska|w|tell)\s+(\S+)\s+([\s\S]+)$/i.exec(s);
 if(m){
  const name=m[1].toLowerCase();
  const q=[...peers.values()].find(x=>x.n&&x.n.toLowerCase()===name)
       ||[...peers.values()].find(x=>x.n&&x.n.toLowerCase().startsWith(name));
  if(!q){msg('Hittar ingen spelare som heter '+m[1]+' online');return}
  chatCh='w';whisperTo=q.id;whisperName=q.n;
  const sel=document.getElementById('chSel');if(sel)sel.value='w';
  return _scW(m[2]);
 }
 m=/^\/(?:r|svar)\s+([\s\S]+)$/i.exec(s);
 if(m){
  if(!whisperTo){msg('Ingen att svara — viska till någon först med /viska Namn');return}
  chatCh='w';const sel=document.getElementById('chSel');if(sel)sel.value='w';
  return _scW(m[1]);
 }
 return _scW(t)}}

/* spökpeer-rensning (Robin 17:13): frånkopplad spelare ska inte frysa
   spelet för andra. Presence skickas nu som hjärtslag var 5:e sekund;
   peer som inte hörts av på 20 s tas bort med avskedsanimation. */
setInterval(()=>{try{
 if(!hero||!Z)return;const now=performance.now();
 for(const [k,q] of [...lostPeers])if(now/1000-q.at>3)lostPeers.delete(k);
 while(lostPeers.size>4)lostPeers.delete(lostPeers.keys().next().value);
 for(const [k,q] of [...peers]){
  if(q.bot||q.dummy||String(k).startsWith('bot:'))continue;
  if(q.seenAt&&now-q.seenAt>20000){
   if(q.z===Z.z&&!q.dead)lostPeers.set(k,{x:q.x,y:q.y,z:q.z,cls:q.c,race:q.r,face:q.f,look:q.lk,at:now/1000});
   peers.delete(k);
  }
 }
}catch(e){}},2000);

/* onPeers-skydd (Robin 17:41): ett fel i peer-hanteringen får aldrig
   döda presence-lyssnaren och frysa spelet för den som står bredvid. */
{const _opSafe=onPeers;onPeers=function(ch){try{_opSafe(ch)}catch(e){if(typeof frameErr==='function')frameErr(e)}}}

/* attack-knappen blir aldrig interaktion (Robin 20:29): dölj ACT för updAtkBtn */
{if(typeof updAtkBtn==='function'){const _updAtk=updAtkBtn;
 updAtkBtn=function(){const a=ACT;ACT=null;try{_updAtk()}finally{ACT=a}}}}
/* egen interaktionsknapp ovanför attack (Robin 20:21, alternativ 1):
   attack ersätts aldrig; PC=Mellanslag (finns), kontroll=pil upp */
{const btn=document.createElement('button');btn.id='bInteract';btn.type='button';
 btn.style.cssText='position:fixed;z-index:34;width:76px;height:76px;border-radius:50%;border:3px solid #d9a441;background:radial-gradient(circle at 45% 35%,#5a3d16,#241503);color:#ffe9b0;font-size:26px;display:none;flex-direction:column;align-items:center;justify-content:center;gap:0;box-shadow:0 0 0 2px #000,0 6px 16px #000c;touch-action:none';
 btn.innerHTML='<span id="biIco"></span><span id="biLab" style="font-size:10px;line-height:1.1;max-width:68px"></span>';
 document.body.append(btn);
 const uiOpen=()=>{try{
   if(typeof pnlK!=='undefined'&&pnlK)return true;
   const q=document.querySelector('#lqBox');if(q&&q.style.display&&q.style.display!=='none')return true;
   const u=document.querySelector('#updBox');if(u&&!u.hidden&&getComputedStyle(u).display!=='none')return true;
   const a=document.querySelector('#askBox');if(a&&!a.hidden)return true;
  }catch(e){}return false};
 btn.addEventListener('pointerdown',e=>{e.preventDefault();
  if(uiOpen())return;
  if(typeof FG!=='undefined'&&FG){reelHeld=true;return}
  if(typeof ACT!=='undefined'&&ACT)doAct()});
 for(const ev of ['pointerup','pointercancel','pointerleave'])
  btn.addEventListener(ev,()=>{if(typeof reelHeld!=='undefined')reelHeld=false});
 let prevUp=false,lastLab='';
 setInterval(()=>{try{
  /* attack-knappen förblir attack */
  if(typeof ATKMODE!=='undefined'&&ATKMODE==='act'){ATKMODE='atk';
   const ba=document.querySelector('#bAtk');
   if(ba){ba.classList.remove('iact');if(typeof atkSVG!=='undefined')ba.innerHTML=atkSVG}}
  const a=(typeof ACT!=='undefined')?ACT:null;
  const ba=document.querySelector('#bAtk');
  /* Robin 2026-12-14 08:09: interact-knappen ska inte visas i arenan
     (Kolosseum ar1:, Lagarenan, arenacirkeln i Kronstad) eller i combat
     (stridshandling/träff senaste 5 s som mount-/res-reglerna, aggro-mob
     eller aktiv duell). Bara synligheten — Mellanslag/pil upp fungerar
     som förut, och portalen i invasionen går fortfarande att trycka på. */
  const hideAct=(()=>{try{if(typeof PV!=='undefined'&&PV.on)return true;
   if(typeof Z!=='undefined'&&Z&&(String(Z.z).startsWith('ar1:')||Z.z==='larena'||(typeof inArena==='function'&&inArena(P.x,P.y))))return true;
   if(typeof P!=='undefined'&&(performance.now()-(P.lastAct||-1e9)<5000||P.duel))return true;
   if(typeof mobs!=='undefined'&&mobs.some(m=>m.aggro&&!m.dead&&!m.dummy))return true;
  }catch(e){}return false})();
  if(a&&hero&&ba&&document.body.classList.contains('playing')&&!uiOpen()&&(!hideAct||a.lqc||a.show)){ /* questsaker (fällor/spår) + show-märkta (svamp/julklapp/Nilriket-kista i arenan, Robin 2026-12-23) syns även i arena/strid */
   const r=ba.getBoundingClientRect();
   btn.style.left=(r.left+r.width/2-38)+'px';
   btn.style.top=(r.top-86)+'px';
   btn.style.display='flex';
   const lab=a.l||'';
   if(lab!==lastLab){lastLab=lab;
    btn.querySelector('#biIco').textContent=(typeof atkIconFor==='function')?atkIconFor(a):'✦';
    btn.querySelector('#biLab').textContent=lab}
  }else{btn.style.display='none';lastLab=''}
  /* kontroll: pil upp (knapp 12) = interagera / håll in vid fiske */
  const gps=navigator.getGamepads?navigator.getGamepads():[];
  let up=false;
  for(const gp of gps)if(gp&&gp.buttons[12]&&gp.buttons[12].pressed)up=true;
  if(up&&!prevUp&&!uiOpen()){if(typeof FG!=='undefined'&&FG)reelHeld=true;
   else if(typeof ACT!=='undefined'&&ACT)doAct()}
  if(!up&&prevUp&&typeof reelHeld!=='undefined')reelHeld=false;
  prevUp=up;
 }catch(e){}},80);
}

{const _fh2=fixHero;fixHero=function(h){const n=_fh2(h);if(n&&h&&h.ar1&&typeof h.ar1==='object'&&n.ar1)n.ar1.pve=Math.max(0,num(h.ar1.pve)|0);return n}}
{const _ap=PANELS.ar1;PANELS.ar1=function(T2){_ap.apply(this,arguments);try{arRestoreTop();const r=arRec();
 pnlB.prepend(H3('PvE · Oändlig arena'),Pp('En motståndare i taget och grindarna öppnas efter 5 sekunder. Vinner du går du upp en nivå — motståndaren blir exponentiellt starkare och smartare, i oändlighet. Fullt liv, mana och nollställda cooldowns mellan nivåerna. Guld för varje seger. 2 minuters tidsgräns per fight, inga läkedrycker. Din bästa nivå: '+(r.pve||0)+'.','small'),
  el('div',{className:'row'},Bt('Starta PvE-arena · nivå '+Math.max(1,r.pve||1),()=>{closePnl();arPveStart()},'gold',!!AR.m)),H3('PvP · Arena 1 mot 1'))}catch(e){}}}
{const _dw2=drawWeather;drawWeather=function(){_dw2.apply(this,arguments);try{const m=AR.m;
 if(m&&m.pve&&arIn()){g.save();g.textAlign='center';g.font='800 20px Cinzel,serif';g.lineWidth=5;g.strokeStyle='#000';
  const t='PvE-arena · Nivå '+m.pve;g.strokeText(t,W/2,86);g.fillStyle='#ffcf6a';g.fillText(t,W/2,86);if(m.state==='fight'&&m.deadline){const s2=Math.max(0,Math.ceil((m.deadline-performance.now())/1000)),tt=Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0');g.font='800 16px Cinzel,serif';g.strokeText(tt,W/2,108);g.fillStyle=s2<=15?'#ff5a3a':'#f3e6c8';g.fillText(tt,W/2,108)}g.restore()}}catch(e){}}}

/* ---------- v378 Paladin som healerbot (Robin 12:12): "+ Healer (Paladin)" i bottpanelen ---------- */
var botHealCls='prast';
{const _ba=botAdd;botAdd=function(role){if(role!=='heal'||botHealCls!=='paladin')return _ba.apply(this,arguments);const n0=BOTS.length,old=BOTDEF.heal;
 BOTDEF.heal=Object.assign({},old,{cls:'paladin',lk:{h:'Hjälm',a:'Pansar',w:'Klubba',sh:1}});try{return _ba.apply(this,arguments)}finally{BOTDEF.heal=old;const b=BOTS[n0];if(b&&b.role==='heal'){b.n='Bot-Paladin'+BOTS.filter(x=>x.role==='heal'&&x.c==='paladin').length;try{botStats()}catch(e){}}}}}
{const _k=botAbKit;botAbKit=function(b){if(b.role!=='heal'||b.c!=='paladin')return _k.apply(this,arguments);const lv=hero.lvl|0,k=[{n:'Heligt ljus',cd:1.4,kind:'heal1',f:.26}];
 if(lv>=6)k.push({n:'Läkande hand',cd:5,kind:'heal1',f:.35});if(lv>=30)k.push({n:'Försoning',cd:20,kind:'healgrp',r:200,f:.2});if(lv>=15)k.push({n:'Domens slag',cd:8,kind:'hit',m:1.6,rng:140});return k}}
{const _p=botPickAb;botPickAb=function(b,en){const r=_p.apply(this,arguments);if(r||b.role!=='heal'||b.c!=='paladin'||!en)return r;
 const ab=botAbKit(b).find(a=>a.n==='Domens slag');if(ab&&(b.acd&&b.acd[ab.n]||0)<=0&&Math.hypot(en.x-b.x,en.y-b.y)<ab.rng&&losClear(b.x,b.y,en.x,en.y))return{ab,score:ab.m*botDmg(b)};return r}}
/* ================= Lindbyn · ny startzon steg 1 (Robin 2026-12-11) =================
   Mysig skogsby nivå 1-20: grusvägar, buskar, gamla hus man kan gå in i,
   folk som bor där och känner alla. Quest/intro = steg 2-3. */
ZN.lindbyn='Lindbyn';PCOL.lindbyn='#7ad06a';ZLV.lindbyn=[1,20];ZMOB.lindbyn=[4,0,1];
ZTIER.lindbyn=0;DECOR.lindbyn='barr';RARES.lindbyn=['Vargkungen Gråtand','Den gamla björnen Morra'];
PAL.lindbyn={f:['#3d5a2e','#406032','#3a552b','#436534'],w:['#3d5a2e','#3a552b','#416032','#38522a'],top:'#5a7a42',face:'#1e2e16',fog:.08,wat:'#2a5a6a'};
const LIND_HOUSES=[
 [91,92,8,6,'Astas bageri'],[110,91,10,7,'Borgmästarens hus'],[90,113,10,5,'Smedjan'],
 [110,111,11,7,'Värdshuset Linden'],[83,108,6,5,'Ylvas örtstuga'],[123,108,6,5,'Jägaren Björns stuga'],
 [97,82,6,4,'Majas hus'],[109,125,6,4,'Den övergivna stugan']];
const LIND_NPC=[
 ['Mormor Asta','folk',100,100,3,['Åh, en ny själ i Lindbyn! Kom, du ser hungrig ut.','Brödet är varmt än. Torvald säger att det doftar ända till smedjan.','Maja har tappat bort Plupp igen, stackars liten. Hunden älskar skogsbrynet.','Alla känner alla här, kära du. Snart känner vi dig också.']],
 ['Borgmästare Lind','folk',109,100,3,['Välkommen till Lindbyn. Jag är Lind, borgmästare — och lindträdet där är äldre än oss alla.','Vargarna har blivit djärvare i höst. Björn håller koll, men jag sover ändå dåligt.','När du är redo väntar Kronstad bortom portalen. Men ingen brådska.','Ebbe berättar historier vid brunnen. Hälften är sanna, tror jag.']],
 ['Jägaren Björn','folk',120,110,4,['...Du går tyst. Bra.','Vargspår vid norra staketet i morse. Flocken växer.','Plupp? Hunden följer alltid doften av Astas bröd. Kolla skogsbrynet.','Skogen ger, skogen tar. Respektera den så respekterar den dig.']],
 ['Lilla Maja','folk',101,90,3,['Har du sett Plupp? Han är liten och brun och jättesnäll!','Plupp sprang mot skogen när åskan gick. Jag ropar och ropar...','Mormor Asta säger att Plupp alltid kommer tillbaka. Men tänk om inte?','Om du hittar Plupp får du min finaste sten. Den glittrar!']],
 ['Smeden Torvald','folk',100,110,3,['Hör du hammaren? Det är Lindbyns hjärta, det.','Järnmalm finns i skogen om du letar. Jag betalar bra.','Astas bröd och min eld — byn klarar sig, ska du se.','Vargarna? Låt dem komma. Mina staket håller.']],
 ['Örtkvinnan Ylva','folk',90,110,3,['Läkeört växer där solen når mellan träden. Plocka försiktigt.','Du har resenärens ögon. Skogen kommer att pröva dig, men varsamt först.','Ebbe tror att Valvet drömmer. Jag tror att skogen lyssnar.','Te? Det smakar tallbarr och lugn.']],
 ['Gamle Ebbe','folk',103,104,2,['Sätt dig vid brunnen, unge. Har jag berättat om Valvet?','Under Kronstad sover något gammalt. Nidhögg, viskar de. Jag har hört vingarna.','Lindbyn var här före murarna, före portalerna. Vi minns.','Asta var ung en gång, tro det eller ej. Och jag var... också ung.']],
 ['Värdshusvärden Holger','folk',110,110,3,['Välkommen till Linden! Bästa soppan norr om Kronstad.','Resenärer berättar om demoner och drakar. Här berättar vi om vargar och väder.','Rummet uppe är ledigt. Utsikt över lindträdet ingår.','Betala med guld eller med en bra historia. Båda duger.']]];
GEN11.lindbyn=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=105;
 M.fill(1);
 /* bygläntan + ängar */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x-C,(y-C)*1.08);
  if(d<27+Math.sin(Math.atan2(y-C,x-C)*5)*2.5)M[y*N+x]=0}
 /* skogsvägar ut i fyra riktningar + stigar till gläntor */
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
  let x=C,y=C,a=Math.atan2(dy,dx);
  for(let s=0;s<95;s++){a+=(R()-.5)*.14;x+=Math.cos(a);y+=Math.sin(a);
   carve(Math.round(x),Math.round(y),s<30?2:1);
   if(s%22===21)carve(Math.round(x),Math.round(y),4+R()*3|0)}}
 /* damm sydväst om byn */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-88,y-122)<6)M[y*N+x]=3;
 for(const [x,y] of [[84,118],[92,118],[84,125],[92,125]])Z.fish.push({x:x*T,y:y*T,f:'gadda',cd:0});
 /* husen */
 for(const [x0,y0,w,h,n] of LIND_HOUSES){
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
  Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
 Z.doors=LIND_HOUSES.map(([x0,y0,w,h,n],i)=>({x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,to:'lindhus:'+i,l:'Gå in · '+n,n,i}));
 Z.labels.push({x:C*T,y:(C-13)*T,t:'Lindbyn'},{x:(C-17)*T,y:(C+14)*T,t:'Dammen'});
 /* brunn + lindträd i mitten (decor + facklor runt) */
 Z.decor.push({x:(C-2)*T,y:(C-2)*T,k:'pil',s:2.2,ph:0},{x:(C+3)*T,y:(C+2)*T,k:'barr',s:1.2,ph:2});
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;Z.torches.push({x:(C+.5+Math.cos(a)*6)*T,y:(C+.5+Math.sin(a)*6)*T,post:1})}
 for(const [x,y] of [[92,96],[118,96],[92,114],[118,114],[105,84],[105,126],[84,105],[126,105]])
  Z.torches.push({x:(x+.5)*T,y:(y+.5)*T,post:1});
 /* buskar/träd: tätt i skogen, glest i byn */
 for(let k=0,tries=0;k<520&&tries<9000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==0)continue;
  const d=Math.hypot(x-C,y-C);
  if(d<24&&R()<.82)continue;
  Z.decor.push({x:(x+.5)*T+(R()-.5)*20,y:(y+.5)*T,k:R()<.75?'barr':'pil',s:.8+R()*.6,ph:R()*6});k++}
 for(let k=0;k<90;k++){const a=R()*6.283,d=4+R()*20;
  const x=Math.round(C+Math.cos(a)*d),y=Math.round(C+Math.sin(a)*d);
  if(M[y*N+x]!==0)continue;
  Z.decor.push({x:(x+.5)*T,y:(y+.5)*T,k:R()<.5?'blomster':'pil',s:.55+R()*.4,ph:R()*6})}
 /* håll de breda vägarna (häst & vagn) fria från decor */
 Z.decor=Z.decor.filter(d=>{const tx=d.x/T,ty=d.y/T;
  if(Math.abs(tx-105.5)<2.2&&ty>74&&ty<137)return false;
  if(Math.abs(ty-105.5)<2.2&&tx>74&&tx<137)return false;
  const rd=Math.hypot(tx-105.5,ty-105.5);if(rd>1.6&&rd<5.4)return false;
  return true});
 /* noder: läkeört + järnmalm (tier 0) */
 for(let k=0,tries=0;k<56&&tries<8000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==0||Math.hypot(x-C,y-C)<16)continue;
  const ore=k%2===0;Z.nodes.push({x:(x+.5)*T,y:(y+.5)*T,ore,m:ore?'jarn':'lakeort',tier:0,cd:0,v:R()*6});k++}
 /* monster i skogen: vargar (frostvarg-typ), skelett, vandöda — nivå efter avstånd */
 const types=[4,4,4,0,1,2];
 for(let k=0,tries=0;k<95&&tries<12000;tries++){
  const x=3+R()*(N-6)|0,y=3+R()*(N-6)|0;
  if(M[y*N+x]!==0)continue;
  const d=Math.hypot(x-C,y-C);if(d<30)continue;
  if(Z.camps.some(c=>Math.hypot(c.x/T-.5-x,c.y/T-.5-y)<7))continue;
  const lv=Math.max(1,Math.min(20,1+Math.floor((d-30)/3.4)));
  Z.camps.push({id:'lindbyn:'+k,x:(x+.5)*T,y:(y+.5)*T,t:types[R()*types.length|0],lv});k++}
 RARES.lindbyn.forEach((nm,i)=>{
  const a=i*2.4+1,x=Math.round(C+Math.cos(a)*62),y=Math.round(C+Math.sin(a)*62);
  carve(x,y,5);Z.camps.push({id:'lindbyn:r'+i,x:(x+.5)*T,y:(y+.5)*T,t:4,lv:18+i*2,rare:nm})});
 /* Plupp i skogsbrynet */
 const plupp=mkNpc(['Plupp','folk','bask',C+24,C-18,1.5]);
 plupp.lines=['Voff! Voff voff!','*viftar på svansen*','Voff?'];
 Z.npcs.push(plupp);
 /* folket */
 for(const [n,k,x,y,rad,lines] of LIND_NPC){
  const npc=mkNpc([n,k,'bask',x,y,rad]);npc.lines=lines;Z.npcs.push(npc)}
 /* stationer */
 Z.st=[{k:'smith',...P2(96,110.5),n:'Smeden Torvald'},
       {k:'vendor',...P2(96,100.5),n:'Mormor Asta'},
       {k:'alch',...P2(86,114.5),n:'Örtkvinnan Ylva'},
       {k:'kock',...P2(115,109.5),n:'Värdshusvärden Holger'}];
 Z.portals=[]; /* Robin 2026-12-16: ingen portal ut – man lämnar byn med vagnen (LVAGN) */
 Z.wps=[{id:'lindbyn',x:(C+4.5)*T,y:(C+.5)*T,z:'lindbyn'}];
 /* Questmål + sällsynta bestar måste gå att nå (Robin 2026-12-16): flera låg i stängd skog.
    BFS från byn, sen skogsstig från närmaste nåbara ruta till varje mål + liten glänta. */
 {const tg=[[80,80],[130,80],[105,140],[85,72],[125,72],[105,58],[88,118],[112,130],[140,105],[68,105]];
  for(const c of Z.camps)if(c.rare)tg.push([Math.floor(c.x/T),Math.floor(c.y/T)]);
  const reach=()=>{const R2=new Uint8Array(N*N),st=[C*N+C];R2[st[0]]=1;
   while(st.length){const i=st.pop();for(const j of [i-1,i+1,i-N,i+N]){const x=j%N,y=j/N|0;
    if(x<1||y<1||x>=N-1||y>=N-1||R2[j]||M[j]!==0)continue;R2[j]=1;st.push(j)}}return R2};
  for(const [tx,ty] of tg){const R2=reach();if(R2[ty*N+tx]&&M[ty*N+tx]===0)continue;
   let bx=C,by=C,bd=1e9;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(R2[y*N+x]){const d=(x-tx)**2+(y-ty)**2;if(d<bd){bd=d;bx=x;by=y}}
   const L=Math.ceil(Math.hypot(tx-bx,ty-by));for(let k=0;k<=L;k++)carve(Math.round(bx+(tx-bx)*k/L),Math.round(by+(ty-by)*k/L),1);
   carve(tx,ty,3)}}
 Z.sx=(C+.5)*T;Z.sy=(C+4.5)*T;Z.safe={x:C+.5,y:C+.5,r:26};
};
/* husinteriörer: samma mekanik som Kronstads hus, eget innehåll */
const LIND_IN=[
 {npc:['Mormor Asta',['Kom in, kom in! Ugnens värme räcker åt alla.','Receptet? Det sitter i händerna, kära du, inte på papper.']],f:[['fire',13,4,2],['table',9,7,2],['counter',5,5,4],['sack',4,10],['shelf',3,4,2],['rug',8,9,3]]},
 {npc:['Borgmästare Lind',['Kartan på väggen är äldre än jag. Byn har vuxit runt den.','Te? Asta säger att jag dricker för mycket. Hon har rätt, som vanligt.']],f:[['table',9,7,2],['shelf',4,4,3],['shelf',12,4,3],['rug',8,9,4],['chand',10,7],['chair',7,8],['chair',11,8]]},
 {st:['smith','Smeden Torvald'],f:[['forge',4,4,2],['anvil',8,6],['barrel',15,4],['rack',12,4,2],['crate',4,10]]},
 {st:['kock','Värdshusvärden Holger'],pat:[['Gamle Ebbe','En soppa till, Holger. Och sen berättar jag om draken igen.']],f:[['counter',4,5,5],['fire',13,4,2],['table',5,8,2],['table',10,8,2],['table',14,9,2],['barrel',3,7],['chair',4,8],['chair',9,8]]},
 {st:['alch','Örtkvinnan Ylva'],f:[['cauldron',8,6],['shelf',4,4,3],['shelf',12,4,3],['herbs',4,10],['table',14,8,2]]},
 {npc:['Jägaren Björn',['...Stäng dörren. Värmen rymmer.','Bågen på väggen var min fars. Den har aldrig svikit.']],f:[['bed',4,4],['fire',13,4,2],['table',9,7,2],['rack',12,8,2],['rug',8,9,3]]},
 {npc:['Lilla Maja',['Det här är mitt rum! Plupp sover där, på mattan.','Mamma säger att jag inte får gå till skogen själv. Men Plupp är ju där!']],f:[['bed',4,4],['rug',9,8,3],['table',12,7,2],['shelf',6,4,2]]},
 {f:[['bed',4,4],['table',9,7,2],['crate',14,9],['shelf',12,4,2]]}];
function lindInterior(i){i=Math.max(0,Math.min(LIND_HOUSES.length-1,i|0));
 const H0=LIND_HOUSES[i],D=LIND_IN[i],N=20,M=new Uint8Array(N*N).fill(1),V=new Uint8Array(N*N),R=rng(4000+i);
 for(let k=0;k<N*N;k++)V[k]=R()*4|0;
 for(let y=4;y<=11;y++)for(let x=3;x<=16;x++)M[y*N+x]=0;M[12*N+9]=0;M[12*N+10]=0;
 const Zi={z:'lindhus:'+i,N,M,V,pal:PAL.hus,inside:1,torches:[],portals:[],nodes:[],st:[],labels:[],npcs:[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:10,safe:null,fb:new Set(),furn:[],wl:new Map(),sx:10*T,sy:10.2*T,doors:[]};
 const ox=(H0[0]+Math.floor(H0[2]/2)+.5)*T,oy=(H0[1]+H0[3])*T+10;
 Zi.doors.push({x:10*T,y:12.4*T,to:'lindbyn',ox,oy:oy+T*.9,l:'Gå ut',out:1});
 for(const x of [5,14])Zi.torches.push({x:(x+.5)*T,y:4*T-2});
 Zi.torches.push({x:3*T+4,y:8*T},{x:17*T-4,y:8*T});
 for(const f of D.f){const [k,x,y,w]=f,ww=w||1;Zi.furn.push({k,x,y,w:ww});
  if(!['rug','chand','chair','herbs','net','sack'].includes(k))for(let j=0;j<ww;j++)Zi.fb.add(y*N+x+j)}
 if(D.st){const cnt=Zi.furn.find(f=>f.k==='counter');
  const sx=cnt?cnt.x+cnt.w/2:10,sy=cnt?Math.max(4.5,cnt.y-.4):6.5;
  Zi.st.push({k:D.st[0],x:sx*T,y:sy*T,n:D.st[1]})}
 if(D.npc){const n=mkNpc([D.npc[0],'folk','bask',9.5,6.5,1.2]);n.lines=D.npc[1];Zi.npcs.push(n)}
 for(const [nm,l] of D.pat||[]){const n=mkNpc([nm,'folk','bask',6+Zi.npcs.length*5,9.5,.6]);n.lines=[l];Zi.npcs.push(n)}
 ZN[Zi.z]=H0[4];
 const mm=document.createElement('canvas');mm.width=mm.height=N;
 const c=mm.getContext('2d');c.fillStyle='#1a120c';c.fillRect(0,0,N,N);
 c.fillStyle='#8a6a48';c.fillRect(3,4,14,8);c.fillRect(9,12,2,1);
 c.fillStyle='#4a3424';for(const k of Zi.fb)c.fillRect(k%N,k/N|0,1,1);
 Zi.mm=mm;return Zi}
{const _trL=travel;travel=function(to,o){
 if(typeof to==='string'&&to.startsWith('lindhus:')&&!ZONES[to])ZONES[to]=lindInterior(+to.slice(8));
 return _trL.apply(this,arguments)}}
{const _udL=useDoor;useDoor=function(d){
 if(d.out&&d.to==='lindbyn'){if(portalCd>0)return;travel('lindbyn',{x:d.ox,y:d.oy});resize();snd('coin');return}
 return _udL.apply(this,arguments)}}
/* portal i Kronstad till Lindbyn */
{const _pgL=postGen;postGen=function(Zn){const r=_pgL.apply(this,arguments);
 try{if(Zn&&Zn.z==='stad'&&!Zn.lindP){Zn.lindP=1;
  /* portalen ersatt av en vagn (Robin 2026-12-16), se LVAGN */
  Zn.labels.push({x:46.5*T,y:30.4*T,t:'Vagn till Lindbyn · nivå 1-20'})}}catch(e){}
 return r}}
/* nya hjältar börjar i Lindbyn; befintliga påverkas inte */
{const _nhL=newHero;newHero=function(){const h=_nhL.apply(this,arguments);
 h.loc={z:'lindbyn',x:105.5*T,y:109.5*T};h.lstart=1; /* lstart: lämnar Lindbyn bara med vagnen tills byn är klar */
 if(!h.wps.includes('lindbyn'))h.wps.push('lindbyn');
 return h}}
{const _bgL=begin;begin=function(h){
 /* Robin 2026-12-16: platsen måste läsas FÖRE inner-begin – den kör travel('stad') + save() som skriver över h.loc */
 const l0=h&&h.loc?{z:h.loc.z,x:h.loc.x,y:h.loc.y}:null;
 const r=_bgL.apply(this,arguments);
 try{const l=l0;if(l&&h)h.loc=l;
  if(l&&(l.z==='lindbyn'||String(l.z).startsWith('lindhus:'))&&Z&&Z.z!==l.z)
   travel(l.z,{x:num(l.x,105.5*T),y:num(l.y,109.5*T)})}catch(e){}
 return r}}

/* ================= Lindbyn polish: sagohus + golden hour (Robin 20:49) =================
   Gulligare hus, ingen dimma inomhus, soluppgångsljus, finare vägar/brunn. */
PAL.lindbyn={f:['#55703a','#5a783e','#506a35','#5f7f42'],w:['#55703a','#506a35','#5a783e','#4c6533'],top:'#7a9a52',face:'#2e4420',fog:.02,wat:'#3a7a8a'};
const LIND_STYLE=[
 {wall:'#f6dfae',roof:'#c2531f',door:'#7a4a26',acc:'#c96f4a',sc:1},
 {wall:'#e9e4f2',roof:'#46618f',door:'#4a3a5a',acc:'#d9a441',sc:1.22},
 {wall:'#d9b98c',roof:'#5e3d22',door:'#3a2a1e',acc:'#8d949c',sc:.72},
 {wall:'#f2cf8e',roof:'#93301f',door:'#5a2e1e',acc:'#3f8f4f',sc:1.38,floors:3},
 {wall:'#cfe6b4',roof:'#3e7a3e',door:'#2f5a2f',acc:'#7ab86a',sc:.8},
 {wall:'#b98d5f',roof:'#6e4c26',door:'#4a3420',acc:'#5a7a3a',sc:.8},
 {wall:'#f6c3d0',roof:'#d1567a',door:'#8a4a5a',acc:'#e88aa0',sc:.74},
 {wall:'#aaa294',roof:'#4e4e54',door:'#3e3a34',acc:'#6a7a5a',sc:.7,dead:1}];
function lindWin(x,y,w,h,S,lit){
 g.fillStyle='rgba(255,190,90,.35)';g.beginPath();g.ellipse(x+w/2,y+h/2,w*.95,h*.95,0,0,7);g.fill();
 g.fillStyle='#fff6e0';g.fillRect(x-3,y-3,w+6,h+6);
 g.fillStyle=lit?'#ffd98a':'#3a4450';g.fillRect(x,y,w,h);
 g.strokeStyle='#6b4a2e';g.lineWidth=2.5;g.strokeRect(x,y,w,h);
 g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.moveTo(x,y+h/2);g.lineTo(x+w,y+h/2);g.stroke();
 g.fillStyle='#7a4a26';g.fillRect(x-4,y+h+3,w+8,8);
 const cols=['#e86a8a','#f2d04a','#ffffff','#c96ae8'];
 for(let k=0;k<5;k++){g.fillStyle='#4a7a3a';g.beginPath();g.arc(x+4+k*(w-8)/4,y+h+2,5,0,7);g.fill();
  g.fillStyle=cols[k%4];g.beginPath();g.arc(x+4+k*(w-8)/4,y+h-1,3,0,7);g.fill()}
}
function lindHouse(i,tm){
 const H0=LIND_HOUSES[i],S=LIND_STYLE[i];
 const x=H0[0]*T-8,wd=H0[2]*T+16,base=(H0[1]+H0[3])*T+8,sc=S.sc||1,
  wallTop=base-196*sc,roofTop=base-340*sc,cx=x+wd/2;
 g.save();if(S.dead){g.translate(cx,base);g.rotate(-.022);g.translate(-cx,-base)}
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();
 g.moveTo(x+12,base);g.lineTo(x+wd-8,base);g.lineTo(x+wd-92,base+36);g.lineTo(x-80,base+36);g.closePath();g.fill();
 const wg=g.createLinearGradient(x,wallTop,x+wd,base);
 wg.addColorStop(0,S.wall);wg.addColorStop(.75,S.wall);wg.addColorStop(1,'#ffe3ae');
 g.fillStyle=wg;g.fillRect(x,wallTop,wd,base-wallTop);
 g.fillStyle='rgba(107,74,46,.85)';
 g.fillRect(x,wallTop,wd,7);g.fillRect(x,base-8,wd,8);g.fillRect(x,(wallTop+base)/2-3,wd,6);
 for(let k=0;k<=4;k++)g.fillRect(x+k*wd/4-3,wallTop,6,base-wallTop);
 g.fillStyle=S.wall;g.beginPath();g.moveTo(x+26,wallTop);g.lineTo(cx,roofTop+52);g.lineTo(x+wd-26,wallTop);g.closePath();g.fill();
 g.strokeStyle='rgba(107,74,46,.7)';g.lineWidth=4;g.beginPath();
 g.moveTo(cx,roofTop+52);g.lineTo(cx,wallTop);g.moveTo(x+26,wallTop);g.lineTo(x+wd-26,wallTop);g.stroke();
 g.fillStyle='#fff6e0';g.beginPath();g.arc(cx,wallTop-42,17,0,7);g.fill();
 g.fillStyle=S.dead?'#3a4450':'#ffd98a';g.beginPath();g.arc(cx,wallTop-42,13,0,7);g.fill();
 g.strokeStyle='#6b4a2e';g.lineWidth=2.5;g.beginPath();
 g.moveTo(cx-13,wallTop-42);g.lineTo(cx+13,wallTop-42);g.moveTo(cx,wallTop-55);g.lineTo(cx,wallTop-29);g.stroke();
 const rg=g.createLinearGradient(x,roofTop,x+wd,wallTop);
 rg.addColorStop(0,S.roof);rg.addColorStop(1,'#e89a5a');
 g.fillStyle=rg;g.beginPath();
 g.moveTo(x-22,wallTop+6);g.lineTo(cx,roofTop);g.lineTo(x+wd+22,wallTop+6);
 g.lineTo(x+wd-8,wallTop+26);g.lineTo(cx,roofTop+34);g.lineTo(x+8,wallTop+26);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;
 for(let r=1;r<=4;r++){const yy=roofTop+34+r*24,half=(wd/2+16)*(yy-roofTop)/(wallTop+6-roofTop);
  g.beginPath();g.moveTo(cx-half,yy);g.lineTo(cx+half,yy);g.stroke();
  for(let k=-4;k<=4;k++){const xx=cx+k*half/4.5;g.beginPath();g.arc(xx,yy,half/9,0,Math.PI);g.stroke()}}
 g.fillStyle='rgba(255,220,160,.85)';g.fillRect(cx-4,roofTop-3,8,10);
 const chx=x+wd*.72,chy=roofTop+58;
 g.fillStyle='#9a6a58';g.fillRect(chx,chy-46,26,58);
 g.fillStyle='#7a5040';g.fillRect(chx-3,chy-52,32,9);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(chx,chy-30,26,3);g.fillRect(chx,chy-14,26,3);
 if(!S.dead)for(let k=0;k<5;k++){const p=((tm*.14+k/5)%1);
  g.fillStyle='rgba(255,246,235,'+(.5*(1-p))+')';g.beginPath();
  g.arc(chx+13+Math.sin(tm+k*2)*6-p*34,chy-58-p*74,7+p*17,0,7);g.fill()}
 const wy1=wallTop+34*sc,wy2=base-118*Math.min(sc,1.15);
 if(S.floors===3){lindWin(x+wd*.14,(wy1+wy2)/2,34,42,S,!S.dead);
  lindWin(x+wd*.80-34,(wy1+wy2)/2,34,42,S,!S.dead)}
 lindWin(x+wd*.14,wy1,34,42,S,!S.dead);
 lindWin(x+wd*.80-34,wy1,34,42,S,!S.dead);
 lindWin(x+wd*.13,wy2,36,46,S,!S.dead);
 lindWin(x+wd*.81-36,wy2,36,46,S,!S.dead);
 const dcx=(H0[0]+Math.floor(H0[2]/2)+.5)*T,dx=dcx-24,dw=48,dh=86,dy=base-dh; /* dörr centrerad i öppningen, inte husets mitt (Robin 2026-12-27) */
 g.fillStyle='#fff6e0';g.beginPath();g.moveTo(dx-5,base);g.lineTo(dx-5,dy+18);
 g.quadraticCurveTo(dcx,dy-16,dx+dw+5,dy+18);g.lineTo(dx+dw+5,base);g.closePath();g.fill();
 g.fillStyle=S.door;g.beginPath();g.moveTo(dx,base);g.lineTo(dx,dy+18);
 g.quadraticCurveTo(dcx,dy-8,dx+dw,dy+18);g.lineTo(dx+dw,base);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;
 for(let k=1;k<4;k++){g.beginPath();g.moveTo(dx+k*dw/4,dy+12);g.lineTo(dx+k*dw/4,base);g.stroke()}
 g.fillStyle='#ffd34d';g.beginPath();g.arc(dx+dw-10,base-42,4,0,7);g.fill();
 g.fillStyle='#b8a888';g.beginPath();g.ellipse(dcx,base+6,40,9,0,0,7);g.fill();
 g.fillStyle='#cbb894';g.beginPath();g.ellipse(dcx,base+15,30,7,0,0,7);g.fill();
 if(!S.dead){const lx=dx+dw+22,ly=dy+26;
  g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(lx,ly,26+Math.sin(tm*5+i)*3,0,7);g.fill();
  g.fillStyle='#3a2a1e';g.fillRect(lx-6,ly-10,12,18);g.fillStyle='#ffd98a';g.fillRect(lx-4,ly-7,8,12)}
 for(let k=0;k<7;k++){const bx=x+18+k*(wd-36)/6;if(Math.abs(bx-dcx)<44)continue;
  g.fillStyle=k%2?'#4a7a3a':'#557f3e';g.beginPath();g.arc(bx,base-4,15,0,7);g.arc(bx+11,base-1,11,0,7);g.fill();
  const cols=['#e86a8a','#f2d04a','#ffffff'];
  for(let j=0;j<4;j++){g.fillStyle=cols[(k+j)%3];g.beginPath();
   g.arc(bx-8+j*6,base-10+((k*7+j*5)%9),2.6,0,7);g.fill()}}
 g.fillStyle='#e8dcc2';
 for(const dir of[-1,1])for(let k=0;k<5;k++){const fx2=cx+dir*(wd/2+16+k*22);
  g.fillRect(fx2-3,base-30,6,32);g.beginPath();g.moveTo(fx2-4,base-30);g.lineTo(fx2,base-40);g.lineTo(fx2+4,base-30);g.fill()}
 g.strokeStyle='#d8c8a8';g.lineWidth=4;g.beginPath();
 g.moveTo(cx-wd/2-110,base-18);g.lineTo(cx-wd/2-8,base-18);
 g.moveTo(cx+wd/2+8,base-18);g.lineTo(cx+wd/2+110,base-18);g.stroke();
 if(S.dead){g.fillStyle='rgba(74,110,58,.8)';
  for(let k=0;k<26;k++){const px=x+((k*53)%wd),py=wallTop+((k*37)%(base-wallTop));
   g.beginPath();g.arc(px,py,7+(k%4)*2,0,7);g.fill()}}
 g.restore();
}
function lindWell(tm){
 const cx=105.5*T,cy=106.6*T;
 g.save();g.translate(cx,cy);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(-34,16,74,17,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-7,-150,14,150);
 g.strokeStyle='#5a4030';g.lineWidth=9;g.beginPath();
 g.moveTo(0,-120);g.lineTo(-52,-168);g.moveTo(0,-132);g.lineTo(48,-180);g.moveTo(0,-104);g.lineTo(-30,-150);g.stroke();
 const sway=Math.sin(tm*1.1)*3;
 for(const [ox,oy,r,c] of [[-58,-186,58,'#5f8a3e'],[52,-196,62,'#6a9444'],[0,-226,72,'#74a04a'],[-26,-160,46,'#86ac52'],[34,-158,44,'#7aa24c']]){
  g.fillStyle=c;g.beginPath();g.arc(ox+sway,oy,r,0,7);g.fill()}
 g.fillStyle='rgba(255,214,130,.5)';
 for(let k=0;k<16;k++){g.beginPath();g.arc(38+((k*29)%70)+sway,-238+((k*41)%86),7,0,7);g.fill()}
 g.fillStyle='#f2d98a';
 for(let k=0;k<20;k++){g.beginPath();g.arc(-84+((k*47)%168)+sway,-244+((k*31)%104),2.6,0,7);g.fill()}
 g.fillStyle='#8a8078';g.beginPath();g.ellipse(0,0,52,22,0,0,7);g.fill();
 g.fillStyle='#a89c90';g.beginPath();g.ellipse(0,-7,52,22,0,0,7);g.fill();
 g.fillStyle='#2a4a5a';g.beginPath();g.ellipse(0,-8,40,15,0,0,7);g.fill();
 g.fillStyle='rgba(255,220,160,.65)';g.beginPath();g.ellipse(12,-11,20,6,0,0,7);g.fill();
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;g.beginPath();
  g.moveTo(Math.cos(a)*40,-8+Math.sin(a)*15);g.lineTo(Math.cos(a)*52,-6+Math.sin(a)*21);g.stroke()}
 g.fillStyle='#6b4a2e';g.fillRect(-56,-96,9,92);g.fillRect(47,-96,9,92);
 g.fillStyle='#b4552d';g.beginPath();g.moveTo(-72,-92);g.lineTo(0,-136);g.lineTo(72,-92);
 g.lineTo(56,-84);g.lineTo(0,-118);g.lineTo(-56,-84);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=2;g.beginPath();g.moveTo(-46,-100);g.lineTo(46,-100);g.stroke();
 g.fillStyle='#8a6a44';g.fillRect(-52,-84,104,8);
 g.strokeStyle='#4a3420';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-80);g.lineTo(0,-44);g.stroke();
 g.fillStyle='#7a5a34';g.beginPath();g.moveTo(-11,-44);g.lineTo(11,-44);g.lineTo(8,-26);g.lineTo(-8,-26);g.closePath();g.fill();
 g.fillStyle='#5a7a8a';g.fillRect(-9,-46,18,4);
 for(const dir of[-1,1]){const lx=dir*62,ly=-34;
  g.fillStyle='#3a2a1e';g.fillRect(lx-2,ly,4,34);
  g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(lx,ly-8,22,0,7);g.fill();
  g.fillStyle='#ffd98a';g.fillRect(lx-5,ly-15,10,13)}
 const cols=['#e86a8a','#f2d04a','#ffffff','#c96ae8'];
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2,bx=Math.cos(a)*66,by=10+Math.sin(a)*18;
  g.fillStyle='#4a7a3a';g.beginPath();g.arc(bx,by,8,0,7);g.fill();
  g.fillStyle=cols[k%4];g.beginPath();g.arc(bx,by-4,3,0,7);g.fill()}
 g.restore();
}
function lindRoads(){
 const C=105.5*T;
 const path=(pts,wd)=>{for(const [col,w2] of [['#a8906a',wd+10],['#d8c096',wd],['#e6d2a8',wd-12]]){
   g.strokeStyle=col;g.lineWidth=w2;g.lineCap='round';g.lineJoin='round';g.beginPath();
   pts.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.stroke()}};
 path([[C,76*T],[C,134*T]],120);
 path([[76*T,C],[134*T,C]],120);
 g.strokeStyle='#a8906a';g.lineWidth=156;g.beginPath();g.arc(C,C,2.7*T,0,7);g.stroke();
 g.strokeStyle='#d8c096';g.lineWidth=126;g.beginPath();g.arc(C,C,2.7*T,0,7);g.stroke();
 for(const [x0,y0,w,h] of LIND_HOUSES){
  const dx=(x0+Math.floor(w/2)+.5)*T,dy=(y0+h)*T+16;
  const mx=Math.abs(dx-C)<Math.abs(dy-C)?dx:C,my=mx===dx?C:dy;
  path([[dx,dy],[mx,my]],78)}
 g.fillStyle='rgba(120,100,74,.55)';
 for(let k=0;k<260;k++){const vert=k%2,along=76+((k*37)%58),off=((k*23)%97)-48;
  const px=vert?C+off:along*T,py=vert?along*T:C+off;
  g.beginPath();g.ellipse(px,py,3.4,2.2,0,0,7);g.fill()}
}
{if(typeof v5Floor==='function'){const _lf=v5Floor;
 v5Floor=function(){const r=_lf.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn')lindRoads()}catch(e){}
  return r}}}
{if(typeof v6Ents==='function'){const _le=v6Ents;
 v6Ents=function(ents,vis,tm){const r=_le.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn'){
   LIND_HOUSES.forEach((H0,i)=>{const y=(H0[1]+H0[3])*T+8;
    if(vis({x:(H0[0]+H0[2]/2)*T,y},520))ents.push({y,d:()=>lindHouse(i,tm)})});
   if(vis({x:105.5*T,y:106.6*T},520))ents.push({y:106.6*T,d:()=>lindWell(tm)});
  }}catch(e){}
  return r}}}
/* golden hour-overlay + varmt ljus inomhus */
{if(typeof drawWeather==='function'){const _lw=drawWeather;
 drawWeather=function(){const r=_lw.apply(this,arguments);
  try{if(!hero||!Z)return r;const tm=performance.now()/1000;
   if(Z.z==='lindbyn'){
    const gr=g.createLinearGradient(W,0,0,H);
    gr.addColorStop(0,'rgba(255,166,66,.30)');gr.addColorStop(.45,'rgba(255,190,100,.13)');
    gr.addColorStop(1,'rgba(255,150,80,.05)');
    g.fillStyle=gr;g.fillRect(0,0,W,H);
    const sun=g.createRadialGradient(W*.94,H*.06,10,W*.94,H*.06,W*.55);
    sun.addColorStop(0,'rgba(255,226,160,.55)');sun.addColorStop(.25,'rgba(255,196,110,.22)');
    sun.addColorStop(1,'rgba(255,180,90,0)');
    g.fillStyle=sun;g.fillRect(0,0,W,H);
    g.save();g.globalCompositeOperation='lighter';
    for(let k=0;k<4;k++){g.fillStyle='rgba(255,210,130,'+(.05+.02*Math.sin(tm*.7+k))+')';
     g.beginPath();g.moveTo(W*.94,H*.06);
     g.lineTo(W*(.25+k*.16),H);g.lineTo(W*(.36+k*.16),H);g.closePath();g.fill()}
    g.restore();
    g.fillStyle='rgba(255,232,170,.75)';
    for(let k=0;k<36;k++){const px=((k*173+tm*(9+k%5)*3)%(W+40))-20;
     const py=(k*97)%H+Math.sin(tm*1.3+k)*9;
     g.beginPath();g.arc(px,py,1.6+(k%3)*.6,0,7);g.fill()}
    g.strokeStyle='rgba(60,44,30,.75)';g.lineWidth=2;g.lineCap='round';
    for(let k=0;k<3;k++){const bx=((tm*(26+k*7)+k*340)%(W+160))-80,by=H*.12+k*26+Math.sin(tm*2+k)*5;
     const flap=Math.sin(tm*9+k*2)*5;
     g.beginPath();g.moveTo(bx-9,by-flap);g.quadraticCurveTo(bx-3,by+2,bx,by);
     g.quadraticCurveTo(bx+3,by+2,bx+9,by-flap);g.stroke()}
   }else if(String(Z.z).startsWith('lindhus:')){
    const gr=g.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.72);
    gr.addColorStop(0,'rgba(255,214,150,.16)');gr.addColorStop(1,'rgba(255,180,100,0)');
    g.fillStyle=gr;g.fillRect(0,0,W,H);
   }
  }catch(e){}
  return r}}}

/* ================= Lindbyn på världskartan (Robin 21:05) =================
   Startbyn ligger sydväst om Kronstad. Markör med hus + namn + nivå på
   världskartan; klick reser dit med samma regler som andra zoner
   (upplåst waypoint krävs, resekostnad som specialmål via Kronstad). */
{try{TPANCH.lindbyn='stad'}catch(e){}}
const LIND_WM=[3*260+52,2*260+208]; /* stad-cellen (3,2) efter Egypten 5x4, sydvästra hörnet */
{if(typeof drawWorldMap2==='function'){const _lwm=drawWorldMap2;
 drawWorldMap2=function(x,Wd,Hd){_lwm.apply(this,arguments);try{
  const [px,py]=LIND_WM;
  /* stig från Kronstad till byn */
  x.save();x.strokeStyle='rgba(90,55,20,.55)';x.lineWidth=2.5;x.setLineDash([5,5]);
  x.beginPath();x.moveTo(px+16,py-14);x.quadraticCurveTo(px+52,py-58,3*260+130,2*260+150);x.stroke();x.setLineDash([]);
  /* grön glänta */
  const gr=x.createRadialGradient(px,py,4,px,py,44);
  gr.addColorStop(0,'rgba(122,208,106,.55)');gr.addColorStop(1,'rgba(122,208,106,0)');
  x.fillStyle=gr;x.beginPath();x.arc(px,py,44,0,7);x.fill();
  /* husikon */
  x.translate(px,py);
  x.fillStyle='#f3e2c2';x.strokeStyle='#000';x.lineWidth=2;
  x.beginPath();x.rect(-11,-2,22,15);x.fill();x.stroke();
  x.fillStyle='#b0502e';x.beginPath();x.moveTo(-14,-2);x.lineTo(0,-15);x.lineTo(14,-2);x.closePath();x.fill();x.stroke();
  x.fillStyle='#6a4326';x.fillRect(-3.5,4,7,9);
  x.fillStyle='#ffd97a';x.fillRect(-8.5,2,4,4);x.fillRect(4.5,2,4,4);
  x.restore();
  /* namn + nivå */
  x.save();x.textAlign='center';
  x.font='800 17px Cinzel,serif';x.lineWidth=6;x.strokeStyle='#000';
  x.strokeText('Lindbyn',px,py+32);x.fillStyle='#7ad06a';x.fillText('Lindbyn',px,py+32);
  x.font='700 12px sans-serif';x.lineWidth=4;
  x.strokeText('Nivå 1–20',px,py+48);x.fillStyle='#f3e6c8';x.fillText('Nivå 1–20',px,py+48);
  /* waypoint-prick om upplåst */
  if(hero&&hero.wps&&hero.wps.includes('lindbyn')){
   x.fillStyle='#5ab0ff';x.strokeStyle='#000';x.lineWidth=2;
   x.beginPath();x.arc(px+20,py-16,4.5,0,7);x.fill();x.stroke()}
  /* du är här */
  if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){
   x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;
   x.beginPath();x.arc(px,py,17,0,7);x.stroke();
   x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=2.5;
   x.beginPath();x.arc(px,py-24,7,0,7);x.fill();x.stroke();
   x.font='800 12px sans-serif';x.lineWidth=4;x.strokeStyle='#000';
   x.strokeText('Du',px,py-36);x.fillStyle='#fff';x.fillText('Du',px,py-36)}
  x.restore();
 }catch(e){}}}}
{const _lmap=PANELS.map;PANELS.map=function(T2){_lmap.apply(this,arguments);
 if(mapTab!=='varld')return;try{
  const c=pnlB.querySelector('canvas');if(!c||c._lindClick)return;c._lindClick=1;
  const orig=c.onclick;
  c.onclick=e=>{try{const p=cpos(c,e,c.width,c.height);
    if(Math.hypot(p.x-LIND_WM[0],p.y-LIND_WM[1])<58){
     if(typeof isAdmin==='function'&&isAdmin()){closePnl();travel('lindbyn');msg('Admin: teleporterade till Lindbyn');return}
     worldTp('lindbyn');return}}catch(err){}
   if(orig)orig(e)};
 }catch(e){}}}

/* ================= Lindbyn steg 2 · questkedja 1-20 (Robin 2026-12-11) =================
   Linjär kedja, progress i hero.lq {s:steg,n:framsteg,a:accepterad,v:besökta punkter}.
   Markörer !/? över NPC:er, dialogruta, tracker. Befintliga hjältar kan göra den. */
const LQ=[
 {g:'Mormor Asta',n:'Välkommen till Lindbyn',ty:'talk',tgt:'Mormor Asta',c:1,obj:'Prata med Mormor Asta',
  txt:'Åh, en ny själ! Du måste vara trött efter resan. Här — varmt bröd, direkt ur ugnen. Lindbyn tar hand om sina egna, och från och med nu räknas du dit. När du ätit: lilla Maja gråter vid sitt hus. Hennes hund Plupp är borta igen.',
  done:'Så ja. Nu ser du ut som folk igen. Gå och hjälp Maja, kära du — hon litar på främlingar med snälla ögon.'},
 {g:'Lilla Maja',n:'Plupp är borta',ty:'talk',tgt:'Plupp',c:1,obj:'Hitta Plupp i skogsbrynet (nordost)',
  txt:'Har du sett Plupp? Han är liten och brun och jättesnäll! Han sprang mot skogsbrynet i nordost när åskan gick. Jägaren Björn säger att Plupp följer doften av Astas bröd. Snälla, hitta honom!',
  done:'PLUPP! Du hittade honom! Här, du får min finaste sten — den glittrar, ser du? Mormor Asta säger att du är en av oss nu.'},
 {g:'Borgmästare Lind',n:'Vargar vid staketet',ty:'kill',t:4,c:5,obj:'Döda 5 vargar i skogen runt byn',
  txt:'Tack för att du hjälpte Maja. Men jag måste be om mer: vargarna har blivit djärvare. I morse fanns spår vid norra staketet. Björn är ute ensam och jag sover dåligt. Driv bort fem vargar, så får byn andrum.',
  done:'Fem vargar färre. Torvald kan laga staketet i lugn och ro. Du har Lindbyns tack — och min.'},
 {g:'Mormor Asta',n:'Astas mjöl',ty:'goto',pts:[[88,118]],c:1,obj:'Hämta mjölsäcken vid dammen (sydväst)',
  txt:'Kära du, Holger skulle ha lämnat en mjölsäck vid dammen men glömde den förstås — karln har huvudet fullt av sopprecept. Hämta den åt mig? Utan mjöl inget bröd, och utan bröd ingen by.',
  done:'Där är den! Du är en pärla. Holger får höra om det här, var så säker. Ta lite guld för besväret.'},
 {g:'Smeden Torvald',n:'Torvald behöver malm',ty:'mat',t:'jarn',c:6,obj:'Bryt 6 järnmalm i skogen',
  txt:'Hör du hammaren? Det är Lindbyns hjärta. Men järnet sinar, och staketet lagar sig inte självt. Bryt sex järnmalm åt mig i skogen så smider jag något fint åt dig längre fram.',
  done:'Bra malm, det här. Rent och tungt. Du har öga för sten, det märks.'},
 {g:'Örtkvinnan Ylva',n:'Ylvas örter',ty:'mat',t:'lakeort',c:8,obj:'Plocka 8 läkeört',
  txt:'Skogen prövar dig varsamt än så länge, resenär. Men vargarna blir fler och mina förråd tommare. Plocka åtta läkeört där solen når mellan träden — försiktigt, så rötterna får leva.',
  done:'Vackert plockat. Med dessa kan jag brygga åt hela byn. Skogen litar på dig, det känner jag.'},
 {g:'Värdshusvärden Holger',n:'Råttor i stugan',ty:'kill',t:0,c:6,obj:'Döda 6 skelett i skogen',
  txt:'Du, det kryper och knakar i den övergivna stugan söderut om nätterna. Gästerna klagar! Ebbe säger att det är gamla ben som vaknat. Benen har spritt sig ut i skogen runt byn. Rensa upp — sex av dem, minst — så bjuder jag på soppa.',
  done:'Tyst i stugan igen! Du är värd varenda sked soppa. Ebbe muttrar att du störde de döda, men han muttrar om allt.'},
 {g:'Jägaren Björn',n:'Björns fällor',ty:'goto',click:'fälla',pts:[[80,80],[130,80],[105,140]],c:3,obj:'Kontrollera Björns 3 fällor i skogen',
  txt:'...Du går tyst. Bra. Mina fällor behöver ses till — nordväst, nordost och söderut. Vargflocken växer och jag kan inte vara överallt. Gå försiktigt. Lämna fällorna som de är.',
  done:'Alla tre kontrollerade. Två tomma, en med spår runt. Flocken rör sig söderut. ...Tack.'},
 {g:'Jägaren Björn',n:'Något rör sig i skogen',ty:'goto',click:'spår',pts:[[85,72],[125,72],[105,58]],c:3,obj:'Undersök vargspåren norrut (3 platser)',
  txt:'Spåren är för många för en vanlig flock. Något leder dem. Följ spåren norrut — tre platser där marken är upptrampad. Se, men bli inte sedd.',
  done:'Du såg det också. Tassavtryck stora som tallrikar. Gråtand. Vargkungen. Ebbe har berättat om honom sen jag var liten.'},
 {g:'Gamle Ebbe',n:'Den övergivna stugan',ty:'goto',pts:[[112,130]],c:1,obj:'Gå till den övergivna stugan (söder) och leta',
  txt:'Sätt dig, unge. Stugan söderut — den var inte alltid övergiven. Där bodde en väktare en gång, före murarna. Leta där inne. Om dagboken finns kvar... ta den till mig. Och läs den inte högt i skogen.',
  done:'Dagboken! Efter alla dessa år. "När vargkungen ylar tre nätter i rad, vaknar det som sover under stenen." Hm. Det har ylat två nätter nu, unge.'},
 {g:'Gamle Ebbe',n:'Ebbes berättelse',ty:'talk',tgt:'Gamle Ebbe',c:1,obj:'Lyssna på Ebbe vid brunnen',
  txt:'Under Kronstad sover Valvet, och i Valvet sover Nidhögg. Lindbyn var här före allt det där — vi är väktarnas by, fast de flesta glömt det. Asta bakar, Torvald smider, Björn vaktar skogen. Och nu du. Ta väktarens gamla utrustning ur min kista — den väntar på rätt händer.',
  done:'Den passar dig. Som den väntade. Nu är du en av väktarna, vare sig du vill eller inte.'},
 {g:'Värdshusvärden Holger',n:'Den försvunna leveransen',ty:'goto',click:'vagn',pts:[[140,105]],c:1,obj:'Hitta Holgers vagn österut i skogen',
  txt:'Min leverans från Kronstad skulle kommit igår! Vagnen sågs österut i skogen, men kusken kom aldrig fram. Hitta vagnen åt mig — och var försiktig, det luktar oråd.',
  done:'Vagnen hittad, varorna kvar, kusken flydde till fots. Skelett på vägen, säger du? Det här är värre än vargar. Borgmästaren måste få veta.'},
 {g:'Borgmästare Lind',n:'Vargflocken växer',ty:'kill',t:4,c:10,obj:'Döda 10 vargar längre ut i skogen',
  txt:'Holgers leverans, Ebbes dagbok, Björns spår — allt pekar samma väg. Flocken samlas. Vi måste tunna ut den innan den vågar sig på byn. Tio vargar, längre ut den här gången. Ta drycker med dig.',
  done:'Tio färre. Men ylandet i natt... det var närmare. Ylva brygger något, gå till henne.'},
 {g:'Örtkvinnan Ylva',n:'Ylvas brygd',ty:'mat',t:'gadda',c:3,obj:'Fiska 3 gäddor i dammen (sydväst)',
  txt:'En brygd för mod och läkning inför det som kommer. Jag behöver gäddolja — fiska tre gäddor i dammen åt mig. Dammen är lugn, men skogen runt den är det inte längre.',
  done:'Fina gäddor. Brygden blir stark. Drick när natten kommer, resenär — och kom tillbaka till oss.'},
 {g:'Smeden Torvald',n:'Torvald smider',ty:'mat',t:'jarn',c:8,obj:'Bryt 8 järnmalm till Torvalds smide',
  txt:'Nu smider jag på allvar. Åtta järnmalm till, så får du ett vapen värdigt en väktare. Astas bröd och min eld — och ditt stål. Byn klarar sig, ska du se.',
  done:'Känn på den balansen! Det där är mitt bästa arbete på år. Bär det väl — Lindbyn räknar med dig nu.'},
 {g:'Jägaren Björn',n:'Den skadade främlingen',ty:'goto',click:'framling',pts:[[68,105]],c:1,obj:'Hitta den skadade mannen västerut i skogen',
  txt:'...Hörde rop västerut i gryningen. En man, skadad, ensam. Jag vågar inte lämna staketet. Hitta honom. Om han lever — få honom att prata.',
  done:'En budbärare från Kronstad, säger du? Vargarna tog hans häst. Han varnar för att flocken samlas under Gråtand — och att Kronstad behöver väktare. Det är dags, unge.'},
 {g:'Jägaren Björn',n:'Björns jakt',ty:'rare',c:1,obj:'Fäll en sällsynt best i skogen (Morra eller Gråtand)',
  txt:'Morra, den gamla björnen, har blivit galen av ylandet och river allt i sin väg. Eller så möter du Gråtand själv. En sällsynt best måste falla innan natten — annars faller vi.',
  done:'...Du gjorde det. Skogen blev tystare. Men Gråtand ylar fortfarande. En natt kvar, säger Ebbe.'},
 {g:'Borgmästare Lind',n:'Förbered byn',ty:'talkmulti',tgt:['Mormor Asta','Smeden Torvald','Örtkvinnan Ylva','Värdshusvärden Holger'],c:4,obj:'Prata med Asta, Torvald, Ylva och Holger',
  txt:'I natt kommer de, det känner vi alla. Gå runt till folket — Asta, Torvald, Ylva, Holger. Se till att alla är redo. Alla känner alla här, och i natt står vi tillsammans.',
  done:'Alla är redo. Asta har bakat åt vakten, Torvald har vässat allt, Ylva har brygden, Holger har soppan. Och du har oss. Vid brunnen, när mörkret faller.'},
 {g:'Borgmästare Lind',n:'Vargarnas natt',ty:'kill',t:4,c:8,obj:'Försvara byn: döda 8 vargar',
  txt:'De kommer! Vid brunnen, alla! Håll vägarna — åtta vargar minst måste falla innan flocken viker. Lindbyn faller inte i natt!',
  done:'Flocken viker! Men Gråtand står kvar i skogsbrynet och stirrar på dig. Det här är mellan er två nu.'},
 {g:'Gamle Ebbe',n:'Vargkungen Gråtand',ty:'rare',rn:'Vargkungen Gråtand',c:1,obj:'Fäll Vargkungen Gråtand',
  txt:'Tre nätter har han ylat, unge. Dagboken säger att väktaren måste möta honom ensam. Ta Ylvas brygd, Torvalds stål och Astas bröd i fickan. Och kom tillbaka. Det är en order från en gammal man.',
  done:'Gråtand är död... och skogen andas igen. Du är Lindbyns väktare nu, på riktigt. Borgmästaren väntar — Kronstad kallar.'},
 {g:'Borgmästare Lind',n:'Till Kronstad',ty:'talk',tgt:'Borgmästare Lind',c:1,obj:'Prata med Borgmästare Lind',
  txt:'Du kom som främling och blev en av oss. Maja gråter för att du ska åka, Asta har packat bröd för en vecka, och Ebbe säger att Valvet drömmer om dig nu. Kusken väntar med vagnen vid byns södra utfart. Lindbyn kommer alltid att vara ditt hem — kom tillbaka när världen blir för stor.',
  done:'Gå nu, väktare. Och du — skriv. Asta kommer att fråga varje dag annars.'}];
function lqState(){if(!hero.lq||typeof hero.lq!=='object')hero.lq={s:0,n:0,a:0,v:0};return hero.lq}
function lqCur(){const s=lqState();return s.s<LQ.length?LQ[s.s]:null}
function lqProg(){const q=lqCur(),s=lqState();if(!q||!s.a)return 0;
 if(q.ty==='mat')return Math.min(q.c,hero.mat[q.t]||0);return Math.min(q.c,s.n||0)}
function lqReady(){const q=lqCur();return q&&lqState().a&&lqProg()>=q.c}
function lqXp(i){return i>=LQ.length-1?Math.round(need(19)*1.5):Math.round(need(Math.min(19,i+1))*.7)}
function lqAccept(){const s=lqState(),q=lqCur();if(!q||s.a)return;s.a=1;s.n=0;s.v=0;
 if(q.ty==='talk'&&q.tgt===q.g)s.n=1;
 msg('Nytt uppdrag: '+q.n);try{snd('quest')}catch(e){}dirty=1;save();lqUi()}
function lqComplete(){const s=lqState(),q=lqCur();if(!q||!lqReady())return;
 if(q.ty==='mat')hero.mat[q.t]=Math.max(0,(hero.mat[q.t]||0)-q.c);
 const xp=lqXp(s.s),g=25*(s.s+1);hero.gold+=g;gainXp(xp);cntAdd('quests');
 if(s.s===0||s.s===5||s.s===13)hero.pots+=2;
 if(s.s===10||s.s===14){const it=mkItem(Math.max(5,hero.lvl),.5,hero.cls,'vapen');if(!bagAdd(it))msg('Väskan full — föremålet gick förlorat');else msg('Du fick: '+it.n)}
 if(s.s===LQ.length-1){const it=Object.assign(mkItem(25,.99,hero.cls,'mantel'),{n:'Lindbyns väktarmantel',r:4});if(bagAdd(it))msg('Du fick: '+it.n);hero.pots+=5}
 msg('Uppdrag klart: '+q.n+' · +'+g+' guld');try{snd('lvl')}catch(e){}
 s.s++;s.n=0;s.a=0;s.v=0;dirty=1;save();lqUi()}
function lqBump(v){const s=lqState(),q=lqCur();if(!q||!s.a)return;
 const before=lqProg();s.n=Math.min(q.c,(s.n||0)+v);
 if(lqProg()>before){msg(q.n+': '+lqProg()+'/'+q.c);if(lqReady())msg('Uppdrag klart att lämna in: '+q.n+' — gå till '+q.g)}dirty=1;lqUi()}
/* dialogruta */
let lqBox=null;
function lqDialog(npcName){const q=lqCur(),s=lqState();if(!q)return false;
 const isGiver=npcName===q.g;
 if(!s.a&&!isGiver)return false;
 if(s.a&&!isGiver&&!(q.ty==='talk'&&npcName===q.tgt)&&!(q.ty==='talkmulti'&&q.tgt.includes(npcName)))return false;
 if(s.a&&q.ty==='talk'&&npcName===q.tgt&&npcName!==q.g&&s.n<1){s.n=1;msg(q.n+': mål klart — tillbaka till '+q.g);dirty=1}
 if(s.a&&q.ty==='talkmulti'&&q.tgt.includes(npcName)){const ix=q.tgt.indexOf(npcName);
  if(!(s.v>>ix&1)){s.v|=1<<ix;s.n=q.tgt.filter((_,j)=>s.v>>j&1).length;
   msg(npcName+': redo ('+s.n+'/'+q.c+')');dirty=1}}
 if(!isGiver)return true;
 if(!lqBox){lqBox=document.createElement('div');lqBox.id='lqBox';
  lqBox.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9000;max-height:92vh;overflow:auto;box-sizing:border-box;width:min(560px,92vw);background:rgba(24,18,10,.96);border:2px solid #d9a441;border-radius:14px;padding:16px 18px;color:#f3e6c8;font-family:inherit;box-shadow:0 8px 30px rgba(0,0,0,.6)';
  document.body.appendChild(lqBox)}
 const ready=lqReady();
 lqBox.innerHTML='<div style="font-size:13px;color:#d9a441;letter-spacing:.06em">'+(ready?'UPPDRAG KLART':'UPPDRAG · LINDBYN '+(s.s+1)+'/'+LQ.length)+'</div>'
  +'<div style="font-size:19px;font-weight:700;margin:2px 0">'+q.n+'</div>'
  +'<div style="font-size:13px;color:#cbb98a;margin-bottom:8px">'+q.g+'</div>'
  +'<div style="font-size:15px;line-height:1.45">'+(ready?q.done:q.txt)+'</div>'
  +'<div style="margin-top:10px;font-size:14px;color:#ffe9a8">🎯 '+q.obj+(s.a?' · '+lqProg()+'/'+q.c:'')+'</div>'
  +'<div style="margin-top:8px;font-size:13px;color:#cbb98a">Belöning: '+lqXp(s.s)+' XP · '+(25*(s.s+1))+' guld</div>'
  +'<div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">'
  +'<button id="lqClose" style="min-height:46px;padding:10px 18px;border-radius:10px;border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:15px">Stäng</button>'
  +(!s.a?'<button id="lqOk" style="min-height:46px;min-width:140px;padding:10px 22px;border-radius:10px;border:0;background:#d9a441;color:#2a1c05;font-weight:700;font-size:15px">Acceptera</button>':'')
  +(ready?'<button id="lqOk" style="min-height:46px;min-width:140px;padding:10px 22px;border-radius:10px;border:0;background:#7ad06a;color:#12260a;font-weight:700;font-size:15px">Lämna in</button>':'')
  +'</div>';
 lqBox.style.display='block';
 lqBox.querySelector('#lqClose').onclick=()=>{lqBox.style.display='none'};
 const ok=lqBox.querySelector('#lqOk');
 if(ok)ok.onclick=()=>{if(lqReady())lqComplete();else lqAccept();
  const nq=lqCur();if(nq&&nq.g===npcName&&(!lqState().a||lqReady()))lqDialog(npcName);else lqBox.style.display='none';lqUi()};
 return true}
/* vart ska man? (Robin 2026-12-16): pil + avstånd i trackern mot nästa mål */
function lqTarget(){const q=lqCur(),s=lqState();if(!q||!Z)return null;
 const npcAt=nm=>{const n=Z.npcs.find(x=>x.n===nm);return n?[n.x,n.y]:null};
 const near=a=>{let b=null,bd=1e18;for(const p of a){if(!p)continue;const d=(p[0]-P.x)**2+(p[1]-P.y)**2;if(d<bd){bd=d;b=p}}return b};
 if(!s.a||lqReady())return npcAt(q.g);
 if(q.ty==='talk')return npcAt(q.tgt);
 if(q.ty==='talkmulti')return near(q.tgt.filter((_,i)=>!(s.v>>i&1)).map(npcAt));
 if(q.ty==='goto')return near(q.pts.filter((_,i)=>!(s.v>>i&1)).map(p=>[(p[0]+.5)*T,(p[1]+.5)*T]));
 if(q.ty==='rare')return near(Z.camps.filter(c=>c.rare&&(!q.rn||c.rare===q.rn)).map(c=>[c.x,c.y]));
 if(q.ty==='mat'&&q.t==='gadda')return near(Z.fish.map(f=>[f.x,f.y]));
 if(q.ty==='mat'){const now=performance.now();return near(Z.nodes.filter(n=>n.m===q.t&&now>=n.cd).map(n=>[n.x,n.y]))||near(Z.nodes.filter(n=>n.m===q.t).map(n=>[n.x,n.y]))}
 if(q.ty==='kill')return near(Z.camps.filter(c=>!c.rare&&c.t===q.t).map(c=>[c.x,c.y]));
 return null}
/* tracker + markörer */
let lqTrack=null,lqMarks=[];
function lqUi(){if(!hero)return;const q=lqCur(),s=lqState();
 if(!lqTrack){lqTrack=document.createElement('div');lqTrack.id='lqTrack';
  lqTrack.style.cssText='position:fixed;left:10px;top:205px;z-index:34;max-width:230px;background:rgba(24,18,10,.72);border:1px solid rgba(217,164,65,.6);border-radius:10px;padding:8px 10px;color:#f3e6c8;font-size:13px;pointer-events:none';
  document.body.appendChild(lqTrack)}
 const uiOpen=(typeof pnlK!=='undefined'&&pnlK)||(lqBox&&lqBox.style.display&&lqBox.style.display!=='none');
 if(!q||!Z||uiOpen||!(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){lqTrack.style.display='none'}
 else{lqTrack.style.display='block';
  const tg=Z.z==='lindbyn'?lqTarget():null;let ar='';
  if(tg){const dx=tg[0]-P.x,dy=tg[1]-P.y,d=Math.hypot(dx,dy);
   ar=d<90?'<br><span style="color:#7ad06a">● Du är framme</span>':'<br><span style="display:inline-block;color:#7ad06a;font-size:16px;transform:rotate('+Math.atan2(dy,dx).toFixed(2)+'rad)">➜</span> <span style="color:#cbb98a">'+Math.round(d/T)+' m</span>'}
  lqTrack.innerHTML='<b style="color:#d9a441">🌿 Lindbyn '+(s.s+1)+'/'+LQ.length+'</b><br>'+q.n+'<br><span style="color:#ffe9a8">'+(s.a?q.obj+' · '+lqProg()+'/'+q.c:'Prata med '+q.g+' (!)')+'</span>'+ar}
 for(const m of lqMarks)m.remove();lqMarks=[];
 if(!q||!Z||uiOpen||Z.z!=='lindbyn')return;
 const cv=document.querySelector('canvas');if(!cv)return;const r=cv.getBoundingClientRect();
 for(const npc of Z.npcs){let mark=null;
  if(!s.a&&npc.n===q.g)mark='!';
  else if(s.a&&lqReady()&&npc.n===q.g)mark='?';
  else if(s.a&&q.ty==='talk'&&npc.n===q.tgt&&s.n<1)mark='?';
  else if(s.a&&q.ty==='talkmulti'&&q.tgt.includes(npc.n)&&!(s.v>>q.tgt.indexOf(npc.n)&1))mark='?';
  if(!mark)continue;
  const sx=r.left+(npc.x-camX)/W*r.width,sy=r.top+(npc.y-70-camY)/H*r.height;
  if(sx<r.left||sx>r.right||sy<r.top||sy>r.bottom)continue;
  const d=document.createElement('div');d.textContent=mark;
  d.style.cssText='position:fixed;z-index:34;pointer-events:none;font-size:30px;font-weight:900;color:'+(mark==='!'?'#ffe14d':'#7ad06a')+';text-shadow:0 2px 4px #000;transform:translate(-50%,-100%);left:'+sx+'px;top:'+sy+'px';
  document.body.appendChild(d);lqMarks.push(d)}}
setInterval(()=>{try{if(hero&&Z){lqUi();
 const q=lqCur(),s=lqState();
 if(q&&s.a&&q.ty==='goto'&&!q.click&&Z.z==='lindbyn'){q.pts.forEach((p,i)=>{
  if(s.v>>i&1)return;
  if(Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T)<110){s.v|=1<<i;s.n=q.pts.filter((_,j)=>s.v>>j&1).length;
   msg(q.n+': '+s.n+'/'+q.c+(lqReady()?' — tillbaka till '+q.g:''));dirty=1;lqUi()}})}
 }}catch(e){}},250);
/* hooks */
/* Svårt att acceptera (Robin 2026-12-16): npcUpdate anropar npcSay av sig själv inom 420 px, och eftersom
   lqDialog returnerade true nollställdes aldrig n.ns → rutan byggdes om varje bildruta och knapparna byttes ut
   under fingret. Nu: rutan öppnas bara när man pratar (interagera-knappen) eller en gång när man går fram till
   uppdragsgivaren (<100 px); bakgrundspratet går som vanligt. */
let LQTAP=0,lqSeen='';
{const _d=doAct;doAct=function(){LQTAP=1;try{return _d.apply(this,arguments)}finally{LQTAP=0}}}
{const _ns=npcSay;npcSay=function(n,now){try{if(hero&&Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){
  if(LQTAP){if(lqDialog(n.n))return}
  else{const q=lqCur(),s=lqState();
   if(q&&Math.hypot(P.x-n.x,P.y-n.y)<160){
    if(s.a&&n.n!==q.g)lqDialog(n.n)}}}}catch(e){}
 return _ns.apply(this,arguments)}}
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||(typeof pnl!=='undefined'&&!pnl.hidden)||(lqBox&&lqBox.style.display==='block'))return;
 const q=lqCur(),s=lqState();if(!q||(s.a&&!lqReady()))return;const n=Z.npcs.find(x=>x.n===q.g);if(!n||Math.hypot(P.x-n.x,P.y-n.y)>100)return;
 const k=s.s+'|'+s.a+'|'+lqReady();if(k===lqSeen)return;lqSeen=k;lqDialog(q.g)}catch(e){}},300);
/* pil vid hjälten mot nästa questmål + ljuspelare vid målet (Robin 2026-12-16) */
let lqTgC=null,lqTgT=0;
{const _dq=draw;draw=function(now){_dq(now);try{
 if(!hero||!Z||Z.z!=='lindbyn'||P.dead>0||(typeof pnlK!=='undefined'&&pnlK)||(lqBox&&lqBox.style.display==='block'))return;
 if(now-lqTgT>200){lqTgT=now;lqTgC=lqTarget()}const tg=lqTgC;if(!tg)return;
 const px=P.x-camX,py=P.y-camY,dx=tg[0]-P.x,dy=tg[1]-P.y,d=Math.hypot(dx,dy);
 g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 const tx=tg[0]-camX,ty=tg[1]-camY,pu=.5+.5*Math.sin(now/260);
 if(tx>-40&&tx<W+40&&ty>-40&&ty<H+40){ /* ljuspelare + ring vid målet */
  const gr=g.createLinearGradient(0,ty-120,0,ty);gr.addColorStop(0,'rgba(255,215,110,0)');gr.addColorStop(1,'rgba(255,215,110,'+(.35+.2*pu)+')');
  g.fillStyle=gr;g.fillRect(tx-10,ty-120,20,120);
  g.strokeStyle='rgba(255,215,110,'+(.55+.35*pu)+')';g.lineWidth=3;g.beginPath();g.ellipse(tx,ty,22+6*pu,9+3*pu,0,0,Math.PI*2);g.stroke()}
 if(d>90){const a=Math.atan2(dy,dx),R=54+4*pu;
  g.translate(px+Math.cos(a)*R,py-14+Math.sin(a)*R);g.rotate(a);
  g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=6;
  g.fillStyle='#ffd76e';g.strokeStyle='#3a2408';g.lineWidth=2.5;
  g.beginPath();g.moveTo(22,0);g.lineTo(-10,-15);g.lineTo(-3,0);g.lineTo(-10,15);g.closePath();g.stroke();g.fill()}
 g.restore()}catch(e){}}}
/* Saker man ska undersöka syns och kräver ett tryck (Robin 2026-12-16): Björns fällor (quest 8), vargspåren (quest 9) */
const LQCLK={fälla:{lbl:'Kontrollera fällan',hint:'Tryck för att kontrollera',
  say:['Fällan är tom — men orörd.','Tom. Någon har nosat runt den.','Spår i leran runt fällan — stora tassar.']},
 vagn:{lbl:'Undersök vagnen',hint:'Tryck för att undersöka',
  say:['Vagnen ligger på sidan. Varorna är kvar — men kusken är borta. Benrester längs vägen…']},
 framling:{lbl:'Prata med främlingen',hint:'Tryck för att prata',
  say:['Främlingen: "…Budbärare… från Kronstad. Vargarna tog min häst vid västra stigen. Flocken samlas — under Gråtand. Säg det till byn…"']},
 spår:{lbl:'Undersök spåren',hint:'Tryck för att undersöka',
  say:['Färska spår, många vargar — de rör sig i flock.','Marken är upptrampad. De har vilat här i natt.','Ett avtryck stort som en tallrik bland de andra…']}};
let lqTrapFx=[];
function lqClkQ(){const q=lqCur(),s=lqState();return Z&&Z.z==='lindbyn'&&q&&q.click&&s.a?q:null}
function lqTrapCheck(i){const q=lqClkQ(),s=lqState();if(!q||s.v>>i&1)return;const K=LQCLK[q.click];
 s.v|=1<<i;s.n=q.pts.filter((_,j)=>s.v>>j&1).length;
 lqTrapFx.push({i,t:performance.now(),q:s.s});try{snd('quest')}catch(e){}
 msg(K.say[i%K.say.length]+' ('+s.n+'/'+q.c+')'+(lqReady()?' — tillbaka till '+q.g:''));
 dirty=1;lqTgT=0;lqUi()}
function lqTrapNear(r){const q=lqClkQ(),s=lqState();if(!q)return -1;let b=-1,bd=r;
 q.pts.forEach((p,i)=>{if(s.v>>i&1)return;const d=Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T);if(d<bd){bd=d;b=i}});return b}
{const _fa2=findAct;findAct=function(){const a=_fa2.apply(this,arguments);try{if(!(P.dead>0)){const i=lqTrapNear(lqCur()&&lqCur().click==='vagn'?140:110);if(i>=0&&(!a||a.k!=='mon'))return{k:'v10',lqc:1,l:LQCLK[lqCur().click].lbl,f:()=>lqTrapCheck(i)}}}catch(e){}return a}}
/* tryck direkt på saken */
cv.addEventListener('pointerdown',e=>{try{const q=lqClkQ();if(!q)return;const r=cv.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*W+camX,wy=(e.clientY-r.top)/r.height*H+camY;
 const s=lqState();q.pts.forEach((p,i)=>{if(s.v>>i&1)return;const tx=(p[0]+.5)*T,ty=(p[1]+.5)*T;
  if(Math.hypot(wx-tx,wy-ty)<(q.click==='fälla'?34:q.click==='vagn'?64:q.click==='framling'?44:48)){e.stopPropagation();e.preventDefault();
   if(Math.hypot(P.x-tx,P.y-ty)<(q.click==='vagn'?140:110))lqTrapCheck(i);else msg('Gå närmare')}})}catch(err){}},true);
function lqDrawTrap(x,y,done,now){g.save();g.translate(x,y);g.scale(1.5,1.5);
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,4,20,7,0,0,Math.PI*2);g.fill();
 g.strokeStyle='#6b5a44';g.lineWidth=2;g.beginPath();g.moveTo(14,2);g.quadraticCurveTo(24,10,30,4);g.stroke(); /* kedja */
 g.fillStyle='#4a3a28';g.fillRect(28,0,4,8);
 g.strokeStyle=done?'#8c8c86':'#b9b9b0';g.lineWidth=3;g.beginPath();g.ellipse(0,0,16,7,0,0,Math.PI*2);g.stroke();
 g.fillStyle=done?'#7d7d77':'#d8d8cf';
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2,cx=Math.cos(a)*16,cy=Math.sin(a)*7;g.beginPath();
  if(done){g.moveTo(cx-2,cy);g.lineTo(cx*.55,cy*.55-3);g.lineTo(cx+2,cy)}else{g.moveTo(cx-2.5,cy);g.lineTo(cx,cy-6);g.lineTo(cx+2.5,cy)}g.fill()}
 g.fillStyle='#5a4a36';g.beginPath();g.ellipse(0,0,5,2.5,0,0,Math.PI*2);g.fill();
 g.restore()}
/* tassavtryck: dyna + fyra tår */
function lqPaw(x,y,a,sc,al){g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.scale(sc,sc*.8);g.globalAlpha=al;g.fillStyle='#2e2114';
 g.beginPath();g.ellipse(0,3,4.2,3.6,0,0,Math.PI*2);g.fill();
 for(const [tx,ty] of [[-4.2,-2.6],[-1.5,-5],[1.5,-5],[4.2,-2.6]]){g.beginPath();g.ellipse(tx,ty,1.6,2,0,0,Math.PI*2);g.fill()}
 g.restore()}
function lqDrawTracks(x,y,i,done,now){const al=done?.3:.75;
 g.save();g.fillStyle='rgba(80,58,34,.13)';g.beginPath();g.ellipse(x,y,56,22,0,0,Math.PI*2);g.fill();g.restore(); /* upptrampad mark */
 /* två vargspår som korsar platsen, varje steg växlar vänster/höger tass */
 const trails=[[.5,0],[2.6,7]];
 for(const [a,sh] of trails){const ca=Math.cos(a),sa=Math.sin(a);
  for(let t=-5;t<=5;t++){const side=(t&1)?1:-1,o=t*22+sh,px=x+ca*o-sa*side*7,py=y+(sa*o+ca*side*7)*.55;
   lqPaw(px,py,Math.atan2(sa*.55,ca),1.45,al*(1-Math.abs(t)/7))}}
 if(i===2){lqPaw(x+10,y-3,.5,2.8,done?.35:.85);lqPaw(x-26,y+6,.5,2.8,done?.3:.75)} /* Gråtands avtryck */
 }
/* den skadade främlingen: sitter mot en sten, röd mantel, förband på benet, väska bredvid */
function lqDrawStranger(x,y,done,now){g.save();g.translate(x,y);g.scale(1.75,1.75);
 const br=Math.sin(now/700)*.6; /* andas */
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(2,10,30,9,0,0,Math.PI*2);g.fill();
 g.fillStyle='#7d7f86';g.strokeStyle='#4c4e55';g.lineWidth=1.5;g.beginPath();g.ellipse(-10,-4,18,13,0,0,Math.PI*2);g.fill();g.stroke(); /* sten */
 g.fillStyle='#93959c';g.beginPath();g.ellipse(-14,-9,8,5,-.3,0,Math.PI*2);g.fill();
 if(!done){g.fillStyle='rgba(140,20,20,.55)';for(const [bx,by,r] of [[16,10,2.2],[22,6,1.6],[10,13,1.4],[27,12,1.2]]){g.beginPath();g.arc(bx,by,r,0,Math.PI*2);g.fill()}}
 /* ben utsträckta */
 g.strokeStyle='#4a3a2a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,4);g.lineTo(18,8);g.moveTo(0,6);g.lineTo(16,13);g.stroke();
 g.fillStyle='#2b1f15';g.beginPath();g.ellipse(20,8,3,2.4,0,0,Math.PI*2);g.ellipse(18,13.5,3,2.4,0,0,Math.PI*2);g.fill();
 g.strokeStyle='#efe9dc';g.lineWidth=5;g.lineCap='butt';g.beginPath();g.moveTo(8,9.6);g.lineTo(12,11.2);g.stroke(); /* förband */
 g.fillStyle='#b02a2a';g.beginPath();g.arc(10,10.4,1.6,0,Math.PI*2);g.fill();
 /* kropp + mantel */
 g.fillStyle='#8e2a24';g.beginPath();g.moveTo(-8,-8);g.quadraticCurveTo(-12,4,-6,8);g.lineTo(6,7);g.quadraticCurveTo(8,-4,2,-10);g.closePath();g.fill();
 g.fillStyle='#6b5a40';g.fillRect(-4,-9+br*.3,8,13);
 g.strokeStyle='#3a2a1a';g.lineWidth=1.2;g.beginPath();g.moveTo(-4,-1);g.lineTo(4,-1);g.stroke(); /* bälte */
 g.strokeStyle='#d9b08c';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(3,-6);g.quadraticCurveTo(10,0,9,4);g.stroke(); /* arm håller om sidan */
 /* huvud */
 g.fillStyle='#e2b994';g.beginPath();g.arc(-1,-15+br*.3,5.5,0,Math.PI*2);g.fill();
 g.fillStyle='#4a3020';g.beginPath();g.arc(-1,-17+br*.3,5.6,Math.PI*1.05,Math.PI*1.95);g.fill();
 g.strokeStyle='#3a2a1a';g.lineWidth=1;g.beginPath();g.moveTo(-3,-15);g.lineTo(-1.5,-15);g.moveTo(1,-15);g.lineTo(2.5,-15);g.stroke(); /* slutna ögon */
 if(done){g.strokeStyle='#efe9dc';g.lineWidth=2;g.beginPath();g.arc(-1,-16,6,Math.PI*1.1,Math.PI*1.6);g.stroke()} /* bandage på huvudet */
 /* budväska med sigill */
 g.fillStyle='#7a5630';g.strokeStyle='#3a2513';g.lineWidth=1.2;g.fillRect(-26,4,11,8);g.strokeRect(-26,4,11,8);
 g.fillStyle='#c9a24a';g.beginPath();g.arc(-20.5,8,1.8,0,Math.PI*2);g.fill();
 g.restore();
 g.save();g.fillStyle='#f3e6c8';g.font='bold 11px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=3;g.fillText('Skadad främling',x,y-62);g.restore()}
/* Holgers vagn: vält kärra, lossat hjul, utspillda lådor och tunnor, ben vid vägen */
function lqDrawWagon(x,y,done,now){g.save();g.translate(x,y);g.scale(1.35,1.35);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,8,44,12,0,0,Math.PI*2);g.fill();
 g.fillStyle='rgba(90,66,40,.22)';g.beginPath();g.ellipse(-6,10,50,9,0,0,Math.PI*2);g.fill(); /* hjulspår */
 g.save();g.rotate(-.32); /* vagnskorgen på sidan */
 g.fillStyle='#6e4a2a';g.strokeStyle='#3a2513';g.lineWidth=2;g.fillRect(-30,-16,52,22);g.strokeRect(-30,-16,52,22);
 g.strokeStyle='#4f331b';g.lineWidth=1.5;for(let k=-22;k<20;k+=10){g.beginPath();g.moveTo(k,-16);g.lineTo(k,6);g.stroke()}
 g.fillStyle='#8a6038';g.fillRect(-30,-19,52,4); /* kant */
 g.strokeStyle='#5a3c20';g.lineWidth=3;g.beginPath();g.moveTo(22,-4);g.lineTo(44,-12);g.stroke(); /* skakel */
 g.restore();
 const wheel=(wx,wy,r)=>{g.strokeStyle='#3a2513';g.lineWidth=3;g.beginPath();g.ellipse(wx,wy,r,r*.85,0,0,Math.PI*2);g.stroke();
  g.lineWidth=1.6;for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.beginPath();g.moveTo(wx,wy);g.lineTo(wx+Math.cos(a)*r,wy+Math.sin(a)*r*.85);g.stroke()}
  g.fillStyle='#5a3c20';g.beginPath();g.arc(wx,wy,2.5,0,Math.PI*2);g.fill()};
 wheel(-14,6,9);wheel(30,10,10); /* lossat hjul bredvid */
 if(!done){ /* utspillda varor */
  const crate=(cx,cy)=>{g.fillStyle='#a77a45';g.strokeStyle='#5a3c20';g.lineWidth=1.5;g.fillRect(cx-6,cy-6,12,10);g.strokeRect(cx-6,cy-6,12,10);g.beginPath();g.moveTo(cx-6,cy-6);g.lineTo(cx+6,cy+4);g.stroke()};
  crate(-40,8);crate(-30,14);
  g.fillStyle='#7b5230';g.beginPath();g.ellipse(14,16,8,5,.3,0,Math.PI*2);g.fill();g.strokeStyle='#3a2513';g.lineWidth=1.2;g.stroke(); /* tunna */
  g.fillStyle='#e8dcc0';g.beginPath();g.ellipse(-44,18,3,2,0,0,Math.PI*2);g.fill(); /* mjölsäck/spill */
 }
 g.strokeStyle='#e8e2d0';g.lineWidth=2.2;g.lineCap='round'; /* ben */
 g.beginPath();g.moveTo(40,20);g.lineTo(52,16);g.moveTo(44,24);g.lineTo(50,26);g.stroke();
 g.fillStyle='#ece6d4';g.beginPath();g.arc(56,20,3.4,0,Math.PI*2);g.fill();
 g.restore()}
{const _dt=draw;draw=function(now){_dt(now);try{if(!hero||!Z||Z.z!=='lindbyn')return;const s=lqState();
 g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 LQ.forEach((q,qi)=>{if(!q.click||s.s<qi)return;if(q.click==='spår'&&s.s>qi)return; /* spåren försvinner efter questen */
  const act=s.s===qi&&s.a;if(s.s===qi&&!s.a&&q.click==='spår')return;
  q.pts.forEach((p,i)=>{const x=(p[0]+.5)*T-camX,y=(p[1]+.5)*T-camY;if(x<-80||x>W+80||y<-80||y>H+80)return;
   const done=s.s>qi||(act&&(s.v>>i&1));if(s.s>qi&&!done)return;
   if(q.click==='fälla')lqDrawTrap(x,y,done,now);else if(q.click==='vagn')lqDrawWagon(x,y,done,now);else if(q.click==='framling'){if(s.s>qi)return;lqDrawStranger(x,y,done,now)}else lqDrawTracks(x,y,i,done,now);
   if(act&&!done){const pu=.5+.5*Math.sin(now/300),rx=q.click==='fälla'?36:q.click==='vagn'?70:q.click==='framling'?56:52,ry=q.click==='fälla'?16:q.click==='vagn'?26:q.click==='framling'?20:22;
    g.strokeStyle='rgba(255,215,110,'+(.35+.4*pu)+')';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,rx+5*pu,ry+2*pu,0,0,Math.PI*2);g.stroke();
    if(Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T)<(q.click==='vagn'?140:110)){g.fillStyle='#ffe9a8';g.font='bold 12px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=4;g.fillText(LQCLK[q.click].hint,x,y-ry-14);g.shadowBlur=0}}
   if(done&&act||done&&q.click!=='spår'){g.fillStyle='#7ad06a';g.font='bold 18px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=3;g.fillText('✓',x,y-18);g.shadowBlur=0}})});
 lqTrapFx=lqTrapFx.filter(f=>now-f.t<900);for(const f of lqTrapFx){const p=LQ[f.q].pts[f.i],k=(now-f.t)/900,x=(p[0]+.5)*T-camX,y=(p[1]+.5)*T-camY;
  g.strokeStyle='rgba(255,230,140,'+(1-k)+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y,20+40*k,8+16*k,0,0,Math.PI*2);g.stroke()}
 g.restore()}catch(e){}}}
/* Sällsynt best för questen saknades (Robin 2026-12-16 "finns ingen vargkung här"): lägrets best har 10 min
   respawn och kan vara dödad av en själv (Björns jakt) eller av någon annan. Under en rare-quest får man nu en
   egen best vid lägret när den riktiga inte finns där. */
let lqRareT=0;
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||P.dead>0)return;const q=lqCur(),s=lqState();
 if(!q||q.ty!=='rare'||!s.a||lqReady())return;
 const cs=Z.camps.filter(c=>c.rare&&(!q.rn||c.rare===q.rn));
 for(const c of cs){if(Math.hypot(c.x-P.x,c.y-P.y)>520)continue;
  if(mobs.some(m=>!m.dead&&m.rare===c.rare&&Math.hypot(m.x-c.x,m.y-c.y)<900))return;
  if(Date.now()-lqRareT<4000)return;lqRareT=Date.now();
  const m=mkMobFrom(c.t,c.lv||lvAt(c.x,c.y),c.x,c.y,{rare:c.rare,local:1});m.lqRare=1;mobs.push(m);
  msg(c.rare+' kliver fram ur skogen!');try{fxAdd({k:'ring',x:c.x,y:c.y,r:120,c:'#ffd76e',t:.6,m:.6})}catch(e){}
  return}}catch(e){}},700);
/* gick man ifrån uppdragsgivaren öppnas rutan igen när man kommer tillbaka */
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||!lqSeen)return;const q=lqCur();if(!q)return;const n=Z.npcs.find(x=>x.n===q.g);if(n&&Math.hypot(P.x-n.x,P.y-n.y)>220)lqSeen=''}catch(e){}},500);
/* uppdragsgivare/mål i Lindbyn går att prata med på lite längre håll (de vandrar) */
{const _fa=findAct;findAct=function(){const a=_fa.apply(this,arguments);try{if(Z&&Z.z==='lindbyn'&&(!a||a.k!=='npc')&&!(P.dead>0)){const q=lqCur(),s=lqState();if(q){
  const want=new Set([q.g]);if(s.a&&q.ty==='talk')want.add(q.tgt);if(s.a&&q.ty==='talkmulti')q.tgt.forEach(t=>want.add(t));
  let b=null,bd=110;for(const n of Z.npcs){if(!want.has(n.n))continue;const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<bd){bd=d;b=n}}
  if(b&&(!a||a.k==='peer'))return{k:'npc',n:b,l:'Prata med '+b.n}}}}catch(e){}return a}}
/* Enter/E bekräftar rutan på PC */
addEventListener('keydown',e=>{if(!lqBox||lqBox.style.display!=='block')return;if(e.key==='Enter'){const b=lqBox.querySelector('#lqOk');if(b){e.preventDefault();b.click()}}else if(e.key==='Escape')lqBox.style.display='none'});
{const _qk=questKill;questKill=function(m){const r=_qk.apply(this,arguments);
 try{const q=lqCur();if(q&&lqState().a&&Z&&Z.z==='lindbyn'){
  if(q.ty==='kill'&&(q.t<0||q.t===m.t))lqBump(1);
  else if(q.ty==='rare'&&m.rare&&(!q.rn||m.rare===q.rn))lqBump(1)}}catch(e){}return r}}
{const _qm=questMat;questMat=function(k,v){const r=_qm.apply(this,arguments);
 try{const q=lqCur();if(q&&lqState().a&&q.ty==='mat'&&q.t===k){msg(q.n+': '+lqProg()+'/'+q.c);lqUi()}}catch(e){}return r}}

/* ================= Lindbyn steg 3 · introfilm + dialogscener (Robin 2026-12-12) =================
   Introfilm en gång per ny hjälte (hero.lintro), dialogscener vid nyckelquest.
   Canvas-scen i lore-stil, skippbar. Rör inte lore-cinematicen. */
const LIND_INTRO_TXT=[
 [1.2,'Lindbyn. En liten by vid skogens rand,','där alla känner alla.'],
 [7,'Här bakar Asta brödet, Torvald smider stålet','och gamle Ebbe minns det alla andra glömt.'],
 [13,'Men vargarna har kommit närmare än någonsin.','Tre nätter i rad har något ylat i skogen...'],
 [19,'Mormor Asta:  ”Åh, en ny själ i byn!','Kom, du ser hungrig ut.”']];
let lindIntroOn=0;
function lindIntroShow(){
 if(lindIntroOn)return;lindIntroOn=1;
 const el=document.createElement('div');el.id='lindIntro';
 el.style.cssText='position:fixed;inset:0;z-index:90;background:#1a1208;cursor:pointer';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';
 el.appendChild(cv);
 const skip=document.createElement('button');skip.textContent='Hoppa över ▸';
 skip.style.cssText='position:absolute;right:16px;bottom:16px;padding:10px 18px;border-radius:10px;border:1px solid rgba(255,233,168,.6);background:rgba(24,18,10,.7);color:#ffe9a8;font-size:15px;cursor:pointer';
 el.appendChild(skip);document.body.appendChild(el);
 try{snd('quest')}catch(e){}
 const t0=performance.now();let raf=0,done=0;
 const birds=[];for(let i=0;i<14;i++)birds.push({x:Math.random(),y:.12+Math.random()*.25,s:.008+Math.random()*.012,p:Math.random()*6.28});
 const smoke=[];for(let i=0;i<40;i++)smoke.push({h:i%6,p:Math.random()});
 function house(g,x,y,w,h,wall,roof,t){
  g.fillStyle='rgba(60,35,15,.35)';g.beginPath();g.ellipse(x+w/2,y+h+4,w*.62,7,0,0,6.29);g.fill();
  g.fillStyle=wall;g.fillRect(x,y,w,h);
  g.strokeStyle='rgba(90,55,25,.55)';g.lineWidth=2;g.strokeRect(x,y,w,h);
  g.beginPath();g.moveTo(x-w*.08,y);g.lineTo(x+w/2,y-h*.62);g.lineTo(x+w*1.08,y);g.closePath();
  g.fillStyle=roof;g.fill();g.strokeStyle='rgba(60,30,10,.5)';g.stroke();
  g.fillStyle='#8a7a6a';g.fillRect(x+w*.68,y-h*.55,w*.1,h*.34);
  const fl=.85+.15*Math.sin(t*7+x);
  g.fillStyle='rgba(255,190,80,'+fl+')';
  g.fillRect(x+w*.16,y+h*.3,w*.16,h*.24);g.fillRect(x+w*.66,y+h*.3,w*.16,h*.24);
  g.strokeStyle='rgba(90,55,25,.8)';g.lineWidth=1.5;
  g.strokeRect(x+w*.16,y+h*.3,w*.16,h*.24);g.strokeRect(x+w*.66,y+h*.3,w*.16,h*.24);
  g.fillStyle='#6a4526';g.fillRect(x+w*.42,y+h*.42,w*.16,h*.58);
  g.fillStyle='#ffd98a';g.beginPath();g.arc(x+w*.53,y+h*.72,2,0,6.29);g.fill()}
 function frame(now){
  if(done)return;
  const t=(now-t0)/1000;
  if(t>25.5){finish();return}
  const W2=cv.width=cv.clientWidth*devicePixelRatio,H2=cv.height=cv.clientHeight*devicePixelRatio;
  const g=cv.getContext('2d');g.scale(devicePixelRatio,devicePixelRatio);
  const W3=cv.clientWidth,H3=cv.clientHeight,u=Math.min(W3/900,H3/500);
  /* kamera: svep in och zooma mjukt mot byn */
  const cam=Math.min(1,t/22),ease=cam*cam*(3-2*cam);
  const zoom=1+ease*.55,panX=(1-ease)*-W3*.06,panY=ease*H3*.05;
  /* himmel: soluppgång */
  const sky=g.createLinearGradient(0,0,0,H3);
  sky.addColorStop(0,'#2e3a5e');sky.addColorStop(.38,'#7a5a7e');sky.addColorStop(.62,'#e88a5a');sky.addColorStop(.8,'#ffc46a');sky.addColorStop(1,'#ffe9a8');
  g.fillStyle=sky;g.fillRect(0,0,W3,H3);
  /* sol som stiger */
  const sunX=W3*.72,sunY=H3*(.78-Math.min(1,t/18)*.3);
  const sg=g.createRadialGradient(sunX,sunY,0,sunX,sunY,H3*.55);
  sg.addColorStop(0,'rgba(255,240,190,.95)');sg.addColorStop(.18,'rgba(255,205,110,.65)');sg.addColorStop(1,'rgba(255,180,90,0)');
  g.fillStyle=sg;g.fillRect(0,0,W3,H3);
  g.fillStyle='#fff3c8';g.beginPath();g.arc(sunX,sunY,26*u+10,0,6.29);g.fill();
  g.save();g.translate(W3/2+panX,H3*.72+panY);g.scale(zoom,zoom);g.translate(-W3/2,-H3*.72);
  /* berg + skog silhuetter */
  g.fillStyle='#4a4460';g.beginPath();g.moveTo(-W3*.2,H3*.72);
  for(let x=-W3*.2;x<=W3*1.2;x+=W3/14)g.lineTo(x,H3*(.5+.1*Math.sin(x*.004+2)));
  g.lineTo(W3*1.2,H3*.72);g.closePath();g.fill();
  g.fillStyle='#33482e';g.beginPath();g.moveTo(-W3*.2,H3*.78);
  for(let x=-W3*.2;x<=W3*1.2;x+=18){const hh=H3*.66-((x*37)%23+23)%23;g.lineTo(x,hh);g.lineTo(x+9,H3*.78)}
  g.lineTo(W3*1.2,H3*.78);g.closePath();g.fill();
  /* äng */
  const me=g.createLinearGradient(0,H3*.7,0,H3);
  me.addColorStop(0,'#7a9a4a');me.addColorStop(1,'#4a6a32');
  g.fillStyle=me;g.fillRect(-W3*.2,H3*.72,W3*1.4,H3*.4);
  /* grusväg in mot brunnen */
  g.fillStyle='#d8c49a';g.beginPath();
  g.moveTo(W3*.44,H3*1.02);g.lineTo(W3*.495,H3*.76);g.lineTo(W3*.515,H3*.76);g.lineTo(W3*.6,H3*1.02);g.closePath();g.fill();
  g.fillStyle='rgba(160,135,95,.5)';
  for(let i=0;i<26;i++){const yy=H3*(.78+((i*53)%20)/90),ww=(yy-H3*.72)*.16;g.beginPath();g.arc(W3*.505+Math.sin(i*7)*ww,yy,2.2*u+1,0,6.29);g.fill()}
  /* hus */
  const hy=H3*.72;
  const houses=[[.06,.95,'#f6dfae','#c2531f'],[.2,1.25,'#e9e4f2','#46618f'],[.34,.8,'#f2c9d4','#a04a5e'],[.6,.85,'#d9e8c8','#5a7a3a'],[.72,1.35,'#f6dfae','#8a4a2a'],[.87,.9,'#d9b98c','#5e3d22']];
  for(const[hx,hs,wall,roof]of houses)house(g,W3*hx,hy-58*u*hs,86*u*hs,58*u*hs,wall,roof,t);
  /* rök ur skorstenar */
  for(const s of smoke){const[hx,hs]=houses[s.h];const p=(s.p+t*.045)%1;
   const sx=W3*hx+86*u*hs*.73+Math.sin(p*9+s.h)*8*p,sy=hy-58*u*hs-58*u*hs*.55-p*70*u;
   g.fillStyle='rgba(255,245,230,'+(0.5*(1-p))+')';g.beginPath();g.arc(sx,sy,(4+p*13)*u+2,0,6.29);g.fill()}
  /* lindträdet + brunnen i centrum */
  const tx=W3*.505,ty=hy+6*u;
  g.strokeStyle='#5a3d22';g.lineWidth=9*u+3;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-4*u,ty-52*u,tx-16*u,ty-84*u);g.stroke();
  g.lineWidth=6*u+2;g.beginPath();g.moveTo(tx,ty-30*u);g.quadraticCurveTo(tx+14*u,ty-60*u,tx+30*u,ty-78*u);g.stroke();
  for(let i=0;i<26;i++){const a=i*2.4,r=(26+((i*29)%30))*u;
   const lx=tx+Math.cos(a)*r*1.25,ly=ty-92*u+Math.sin(a)*r*.62;
   g.fillStyle=i%3?'rgba(106,150,62,.92)':'rgba(190,170,80,.92)';
   g.beginPath();g.arc(lx,ly,(13+((i*17)%10))*u+4,0,6.29);g.fill()}
  g.fillStyle='#8a7a6a';g.fillRect(tx-52*u,ty+16*u,30*u,16*u);
  g.fillStyle='#6a4a2e';g.beginPath();g.moveTo(tx-56*u,ty+16*u);g.lineTo(tx-37*u,ty+2*u);g.lineTo(tx-18*u,ty+16*u);g.closePath();g.fill();
  g.fillStyle='#3a5a6a';g.fillRect(tx-48*u,ty+19*u,22*u,5*u);
  /* blommor */
  for(let i=0;i<70;i++){const fx=((i*137)%100)/100*W3,fy=H3*(.8+((i*61)%18)/100);
   g.fillStyle=['#ffd98a','#f2a9c4','#fff3c8','#c9a9f2'][i%4];
   g.beginPath();g.arc(fx,fy,2.4*u+1,0,6.29);g.fill()}
  g.restore();
  /* fåglar */
  g.strokeStyle='rgba(40,35,55,.85)';g.lineWidth=2;
  for(const b of birds){const bx=((b.x+t*b.s)%1.15-.07)*W3,by=b.y*H3+Math.sin(t*1.3+b.p)*6;
   const w=Math.sin(t*9+b.p)*5*u+3;
   g.beginPath();g.moveTo(bx-8*u-3,by-w);g.quadraticCurveTo(bx,by+3,bx,by);g.quadraticCurveTo(bx,by+3,bx+8*u+3,by-w);g.stroke()}
  /* vinjett + letterbox */
  const vg=g.createRadialGradient(W3/2,H3/2,H3*.42,W3/2,H3/2,H3*.95);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,10,4,.55)');
  g.fillStyle=vg;g.fillRect(0,0,W3,H3);
  g.fillStyle='rgba(10,6,3,.92)';g.fillRect(0,0,W3,H3*.07);g.fillRect(0,H3*.93,W3,H3*.07);
  /* titel */
  const ta=t<1?0:t<2.4?(t-1)/1.4:t<5.4?1:Math.max(0,1-(t-5.4)/1.2);
  if(ta>0){g.globalAlpha=ta;g.textAlign='center';
   g.fillStyle='#ffe9a8';g.font='700 '+Math.round(46*u+18)+'px Georgia,serif';
   g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=14;
   g.fillText('L I N D B Y N',W3/2,H3*.24);
   g.font='italic '+Math.round(17*u+8)+'px Georgia,serif';g.fillStyle='#f3e6c8';
   g.fillText('— där alla känner alla —',W3/2,H3*.24+34*u+14);
   g.shadowBlur=0;g.globalAlpha=1}
  /* berättarrader */
  for(const[st,l1,l2]of LIND_INTRO_TXT){
   const a=t<st?0:t<st+1?(t-st):t<st+4.6?1:Math.max(0,1-(t-st-4.6)/1);
   if(a<=0)continue;g.globalAlpha=a;g.textAlign='center';
   g.font='italic '+Math.round(21*u+9)+'px Georgia,serif';
   g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=10;g.fillStyle='#fff6dd';
   g.fillText(l1,W3/2,H3*.845);g.fillText(l2,W3/2,H3*.845+30*u+12);
   g.shadowBlur=0;g.globalAlpha=1}
  raf=requestAnimationFrame(frame)}
 function finish(){if(done)return;done=1;cancelAnimationFrame(raf);
  el.style.transition='opacity .7s';el.style.opacity='0';
  setTimeout(()=>{el.remove();lindIntroOn=0;
   try{msg('🌿 Välkommen till Lindbyn! Prata med Mormor Asta (!)') ;lqUi()}catch(e){}},720)}
 el.addEventListener('pointerdown',e=>{e.preventDefault();finish()});
 raf=requestAnimationFrame(frame)}
/* dialogscener: flerstegsrepliker med porträtt */
const LIND_SCENES={
 ebbe:[['👴','Gamle Ebbe','Sätt dig vid brunnen, unge. Det här tar en stund — och det är viktigt.'],
  ['👴','Gamle Ebbe','Under Kronstad sover Valvet. I Valvet sover Nidhögg, draken som åt stjärnor. De flesta tror det är en saga.'],
  ['👩‍🍳','Mormor Asta','Ebbe berättar sagor för alla nya, kära du. Men... den här sagan har han aldrig berättat med den rösten förut.'],
  ['👴','Gamle Ebbe','Lindbyn var väktarnas by, före murarna, före kronan. Vi vaktade skogen så att inget skulle väcka det som sover.'],
  ['👴','Gamle Ebbe','Asta bakar. Torvald smider. Björn vaktar stigen. Ylva känner örterna. Och nu — nu har vi dig.'],
  ['👴','Gamle Ebbe','Ta väktarens gamla utrustning ur min kista. Den har väntat på rätt händer i sextio år.']],
 framl:[['🏹','Jägaren Björn','...Han lever. Budbärare från Kronstad. Vargarna tog hästen vid västra stigen.'],
  ['🧔','Den skadade främlingen','Flocken... samlas. Under en stor grå best. Kronstad behöver väktare — Ilvara skickade mig att varna er.'],
  ['👩‍🍳','Mormor Asta','Så, så. Drick soppan, kära du. Holger, hämta filtar! Ylva, hans ben!'],
  ['🏹','Jägaren Björn','Gråtand samlar flocken för en sista natt. ...Det är dags att förbereda byn.']],
 natt:[['🎩','Borgmästare Lind','Hör ni det? Ylandet. Det är här nu. Alla till brunnen — Asta, Torvald, Ylva, Holger, Maja!'],
  ['👧','Lilla Maja','Plupp är rädd... men jag är inte rädd. Du är ju här.'],
  ['🔨','Smeden Torvald','Staketet håller, borgmästaren. Och mitt stål håller. Låt dem komma.'],
  ['🌿','Örtkvinnan Ylva','Brygden är redo. Skogen håller andan, resenär. I natt avgörs det.'],
  ['🎩','Borgmästare Lind','Lindbyn faller inte i natt. Inte så länge vi står tillsammans. Håll vägarna!']],
 avsked:[['🎩','Borgmästare Lind','Så. Portalen är öppen och Kronstad väntar. Du kom som främling, '+''+'och du åker som en av oss.'],
  ['👧','Lilla Maja','Plupp och jag ska vakta din plats vid brunnen. Kom tillbaka snart, snälla?'],
  ['👩‍🍳','Mormor Asta','Bröd för en vecka i packningen, kära du. Och skriv! Jag frågar borgmästaren varje dag annars.'],
  ['👴','Gamle Ebbe','Valvet drömmer om dig nu, unge. Men kom ihåg — Lindbyn är hemma. Alltid.'],
  ['🎩','Borgmästare Lind','Gå nu, väktare. Och du — tack. För allt.']]};
let lindSceneOn=0;
function lindScene(key){
 const lines=LIND_SCENES[key];if(!lines||lindSceneOn)return;lindSceneOn=1;
 let i=0;
 const el=document.createElement('div');el.id='lindScene';
 el.style.cssText='position:fixed;left:50%;bottom:9%;transform:translateX(-50%);z-index:80;width:min(580px,93vw);background:rgba(24,18,10,.96);border:2px solid #d9a441;border-radius:16px;padding:16px 18px;color:#f3e6c8;box-shadow:0 10px 36px rgba(0,0,0,.65);cursor:pointer';
 document.body.appendChild(el);
 function draw(){const[face,name,txt]=lines[i];
  el.innerHTML='<div style="display:flex;gap:14px;align-items:flex-start">'
   +'<div style="font-size:44px;line-height:1;background:rgba(217,164,65,.16);border:1px solid rgba(217,164,65,.55);border-radius:50%;width:64px;height:64px;display:flex;align-items:center;justify-content:center;flex:none">'+face+'</div>'
   +'<div style="flex:1"><div style="font-size:13px;color:#d9a441;letter-spacing:.06em">'+name.toUpperCase()+'</div>'
   +'<div style="font-size:16px;line-height:1.5;margin-top:3px">'+txt+'</div></div></div>'
   +'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">'
   +'<span style="font-size:12px;color:#cbb98a">'+(i+1)+' / '+lines.length+'</span>'
   +'<span><button id="lsSkip" style="padding:8px 14px;border-radius:9px;border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:14px;margin-right:8px">Hoppa över</button>'
   +'<button id="lsNext" style="padding:9px 20px;border-radius:9px;border:0;background:#d9a441;color:#2a1c05;font-weight:700;font-size:15px">'+(i<lines.length-1?'Nästa ▸':'Klart')+'</button></span></div>';
  el.querySelector('#lsNext').onclick=e=>{e.stopPropagation();next()};
  el.querySelector('#lsSkip').onclick=e=>{e.stopPropagation();close()}}
 function next(){i++;try{snd('pick')}catch(e){}if(i>=lines.length)close();else draw()}
 function close(){el.remove();lindSceneOn=0}
 el.onclick=()=>next();
 draw()}
/* triggers */
{const _la=lqAccept;lqAccept=function(){const s=lqState().s;const r=_la.apply(this,arguments);
 try{if(s===10)setTimeout(()=>lindScene('ebbe'),350);
  if(s===18)setTimeout(()=>lindScene('natt'),350)}catch(e){}return r}}
{const _lc=lqComplete;lqComplete=function(){const s=lqState().s;const r=_lc.apply(this,arguments);
 try{if(s===15)setTimeout(()=>lindScene('framl'),350);
  if(s===LQ.length-1)setTimeout(()=>lindScene('avsked'),600)}catch(e){}return r}}
/* intro en gång per ny hjälte; befintliga hjältar får den aldrig */
/* okZ() känner inte lindbyn: loc skrivs annars över till Kronstad vid begin/save.
   Fånga färsk hjälte FÖRE inner-begin, res till Lindbyn efteråt, och låt locNow
   bevara lindbyn/lindhus så omladdning hamnar rätt. */
{const _lnI=locNow;locNow=function(){try{if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))&&!GM.on&&!P.boat)
  return{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)}}catch(e){}return _lnI.apply(this,arguments)}}
{const _bgI=begin;begin=function(h){
 const fresh=!!(h&&!h.lintro&&(h.lvl||1)<=1&&(!h.lq||!h.lq.s)&&h.loc&&h.loc.z==='lindbyn');
 const r=_bgI.apply(this,arguments);
 try{if(h&&!h.lintro){
  h.lintro=1;
  if(fresh){try{if(Z&&Z.z!=='lindbyn')travel('lindbyn',{x:105.5*T,y:109.5*T})}catch(e){}
   h.loc={z:'lindbyn',x:105.5*T,y:109.5*T}}
  dirty=1;save();
  if(fresh){const wait=()=>{try{if(typeof LR!=='undefined'&&LR.on){setTimeout(wait,600);return}}catch(e){}
    lindIntroShow()};setTimeout(wait,700)}
 }}catch(e){}return r}}
/* questfönstret ska ALLTID gå att stänga (Robin 2026-12-12): ✕, tryck utanför,
   Esc, ○ på kontrollen — och det får inte öppnas igen direkt av npcSay. */
let lqSuppressUntil=0,lqPadPrev=1;
function lqCloseBox(){try{if(lqBox)lqBox.style.display='none'}catch(e){}
 lqSuppressUntil=Date.now()+1800}
{const _nsI=npcSay;npcSay=function(n,now){
 if(Date.now()<lqSuppressUntil)return;
 return _nsI.apply(this,arguments)}}
document.addEventListener('pointerdown',e=>{
 try{if(lqBox&&lqBox.style.display!=='none'&&!lqBox.contains(e.target))lqCloseBox();
  const sc=document.getElementById('lindScene');
  if(sc&&!sc.contains(e.target)){sc.remove();lindSceneOn=0}}catch(err){}},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){lqCloseBox();
  const sc=document.getElementById('lindScene');if(sc){sc.remove();lindSceneOn=0}}});
setInterval(()=>{try{
 /* stor ✕-knapp på questdialogen */
 if(lqBox&&lqBox.style.display!=='none'&&!lqBox.querySelector('#lqX')){
  const x=document.createElement('button');x.id='lqX';x.textContent='✕';
  x.style.cssText='position:absolute;top:8px;right:8px;width:44px;height:44px;border-radius:50%;border:1px solid #8a6a34;background:#3a2c16;color:#ffe9a8;font-size:20px;cursor:pointer;z-index:2';
  x.onclick=e=>{e.stopPropagation();lqCloseBox()};
  lqBox.style.position='fixed';lqBox.appendChild(x)}
 /* ○ (knapp 1) på kontrollen stänger */
 const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g&&g.connected);
 const pressed=gp&&gp.buttons[1]&&gp.buttons[1].pressed?1:0;
 if(pressed&&!lqPadPrev){lqCloseBox();
  const sc=document.getElementById('lindScene');if(sc){sc.remove();lindSceneOn=0}}
 lqPadPrev=pressed}catch(e){}},120);

/* ---------- Stridsstatusar på figuren, synkade via befintlig look-närvaro ---------- */
const combatFx={stone:1,immune:2,absorb:4,poison:8,bleed:16,slow:32,root:64,poisonTick:128,bleedTick:256,silence:512};
const combatVisuals=new WeakMap();
function combatAbsorb(actor){
 if(actor===P)return P.dead>0?0:buffV('absorb');
 if(actor.sh>0)return actor.sh;
 return actor.absorb>0&&(actor.absT==null||actor.absT>performance.now())?actor.absorb:0;
}
function combatMask(actor,look){
 const db=actor.db||{},F=combatFx;
 let mask=(look?.combatFx||0)|(look?.ds?F.immune:0)|
  (look?.cc==='stun'?F.stone:look?.cc==='freeze'?F.root:0);
 // Den egna figuren får aldrig ärva sköldar från en äldre nätverksbild.
 if(actor===P)mask&=~(F.absorb|F.immune);
 if(db.silence)mask|=F.silence;
 if(db.stun)mask|=F.stone;
 if(db.freeze||db.root)mask|=F.root;
 else if(db.slow)mask|=F.slow;
 const poison=fxDot(db,"poison"),bleed=fxDot(db,"bleed");
 if(poison)mask|=F.poison|((poison.dps>0&&poison.tk>.35)?F.poisonTick:0);
 if(bleed)mask|=F.bleed|((bleed.dps>0&&bleed.tk>.35)?F.bleedTick:0);
 if(actor===P?P.dead<=0&&buffV('immune')&&!(typeof ibOn==='function'&&ibOn()):actor.shield>0&&!(actor.ib>0))mask|=F.immune;
 if(combatAbsorb(actor))mask|=F.absorb;
 return mask|fxStatus(actor);
}
function combatVisual(actor){
 let state=combatVisuals.get(actor);
 if(!state){state={mask:0};combatVisuals.set(actor,state)}
 return state;
}
{const previous=lkFull;lkFull=function(){
 const look=previous.apply(this,arguments),mask=P.dead>0?0:combatMask(P);
 if(mask)look.combatFx=mask;
 if(P.dead<=0){
  fxObserve(P);
  if(mask&combatFx.absorb)look.cracks=fxCapacity(P);
  const events=fxPacket(P);if(events)look.pulses=events;
 }
 const hit=combatVisuals.get(P)?.hit;
 if(hit!=null&&performance.now()/1000-hit<.36&&(mask&(combatFx.immune|combatFx.absorb)))
  look.combatHit=Math.floor(hit*1000)%65535+1;
 return look;
}}
{const previous=fixLook;fixLook=function(look){
 const clean=previous.apply(this,arguments);
 if(Number.isInteger(look?.combatFx)&&look.combatFx>0&&look.combatFx<=fxLimit)clean.combatFx=look.combatFx;
 if(Number.isInteger(look?.cracks)&&look.cracks>=0&&look.cracks<=3)clean.cracks=look.cracks;
 if(Array.isArray(look?.pulses))clean.pulses=look.pulses.slice(0,fxNames.length).filter(v=>Number.isInteger(v)&&v>=0&&v<1048576);
 if(Number.isInteger(look?.combatHit)&&look.combatHit>0&&look.combatHit<=65535)clean.combatHit=look.combatHit;
 return clean;
}}
{const previous=hurtP;hurtP=function(d){
 const alive=P.dead<=0,absorb=combatAbsorb(P),immune=buffV('immune');
 if(absorb)fxCapacity(P);
 const result=previous.apply(this,arguments);
 if(alive&&d>0&&!CIN&&(immune||absorb>combatAbsorb(P)))combatVisual(P).hit=performance.now()/1000;
 return result;
}}
{const previous=hitMob;hitMob=function(m,d){
 const alive=m&&!m.dead;
 const absorb=alive?combatAbsorb(m):0,immune=alive&&m.ai&&m.shield>0;
 if(absorb)fxCapacity(m);
 const result=previous.apply(this,arguments);
 if(alive&&d>0&&(immune||absorb>combatAbsorb(m)))combatVisual(m).hit=performance.now()/1000;
 return result;
}}

function combatCanvas(w=1,h=1){return el('canvas',{width:w,height:h}).getContext('2d')}
const combatSprite=combatCanvas(),combatTint=combatCanvas();
function combatClear(ctx,w,h){
 if(ctx.canvas.width<w)ctx.canvas.width=w;
 if(ctx.canvas.height<h)ctx.canvas.height=h;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
}
function combatCapture(render,x,y,r,top,w,h){
 combatClear(combatSprite,w,h);
 const main=g;g=combatSprite;
 g.save();g.translate(r-x,top-y);
 try{render()}finally{g.restore();g=main}
 return combatSprite.canvas;
}
function combatStone(sprite,r,top,w,h){
 const normal=combatCanvas(w,h),gray=combatCanvas(w,h);
 normal.drawImage(sprite,0,0,w,h,0,0,w,h);gray.drawImage(normal.canvas,0,0);
 gray.globalCompositeOperation='color';gray.fillStyle='#777';gray.fillRect(0,0,w,h);
 gray.globalCompositeOperation='destination-in';gray.drawImage(normal.canvas,0,0);
 gray.globalCompositeOperation='source-atop';
 gray.fillStyle='rgba(134,139,145,.22)';gray.fillRect(0,0,w,h);
 gray.strokeStyle='rgba(30,34,41,.65)';gray.lineWidth=1.3;
 for(let i=0;i<5;i++){
  const x=r+(i%2?7:-13),y=top-12-i*13;
  gray.beginPath();gray.moveTo(x-7,y-5);gray.lineTo(x,y);
  gray.lineTo(x-3,y+4);gray.lineTo(x+8,y+7);gray.stroke();
 }
 return {normal:normal.canvas,gray:gray.canvas};
}
function combatOutline(sprite,x,y,w,h,color,width,alpha){
 combatClear(combatTint,w,h);
 combatTint.drawImage(sprite,0,0,w,h,0,0,w,h);
 combatTint.globalCompositeOperation='source-in';combatTint.fillStyle=color;
 combatTint.fillRect(0,0,w,h);combatTint.globalCompositeOperation='source-over';
 g.save();g.globalAlpha*=alpha;
 for(const [dx,dy] of [[-width,0],[width,0],[0,-width],[0,width]])
  g.drawImage(combatTint.canvas,0,0,w,h,x+dx,y+dy,w,h);
 g.restore();
}
function combatIce(x,y,r,root,tm){
 g.save();g.translate(x,y);
 g.globalAlpha*=root?.9:.65+.12*Math.sin(tm*5);
 g.fillStyle='rgba(144,228,255,.25)';g.strokeStyle='#98dcff';g.lineWidth=1.5;
 g.beginPath();g.ellipse(0,1,r,r*.28,0,0,7);g.fill();g.stroke();
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,px=Math.cos(a)*r*.8,py=Math.sin(a)*r*.25;
  const h=(root?16:6)+(i%3)*(root?5:3);
  g.fillStyle=i%2?'#bceeff':'#5cb9ee';g.beginPath();g.moveTo(px-4,py);
  g.lineTo(px+2,py-h);g.lineTo(px+5,py);g.closePath();g.fill();
 }
 g.restore();
}
function combatBubble(x,y,r,ry,immune,hit,tm,level){
 g.save();g.translate(x,y-ry*.77);g.scale(1,ry/r);
 const shine=Math.max(0,Math.min(1,1-(tm-(hit??-1))/.34));
 const glass=g.createRadialGradient(-r*.25,-r*.28,r*.18,0,0,r);
 glass.addColorStop(0,'rgba(255,244,197,.02)');
 glass.addColorStop(.78,'rgba(255,197,72,.06)');
 glass.addColorStop(1,'rgba(255,225,130,.38)');
 g.fillStyle=glass;g.strokeStyle=immune?'#fff0a1':'rgba(255,208,92,.82)';
 g.lineWidth=immune?2.3:1.55;
 g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();
 g.strokeStyle='rgba(255,246,198,.65)';g.lineWidth=1.6;
 g.beginPath();g.arc(0,0,r*.86,3.8,4.55);g.stroke();
 if(shine>0){
  g.globalAlpha*=shine;g.strokeStyle='#fff7ce';g.lineWidth=immune?3:2;
  g.beginPath();g.ellipse(0,r*(.75-shine),r*(.78+shine*.15),r*.21,.12,0,7);g.stroke();
  if(!immune&&level){g.beginPath();g.moveTo(r*.83,-r*.28);g.lineTo(r*.61,-r*.13);g.lineTo(r*.7,r*.06);g.lineTo(r*.49,r*.2);g.stroke()}
 }
 g.restore();
}
function combatFragments(x,y,r,age,color){
 if(age<0||age>=.38)return;
 const t=age/.38;
 g.save();g.globalAlpha*=1-t;g.fillStyle=color;
 for(let i=0;i<8;i++){
  const a=i*2.399,px=x+Math.cos(a)*r*(.3+t),py=y+Math.sin(a)*r*.66+t*t*23;
  g.beginPath();g.moveTo(px-3,py+1);g.lineTo(px+1,py-4);g.lineTo(px+4,py+2);g.closePath();g.fill();
 }
 g.restore();
}
function drawCombatActor(actor,look,x,y,tm,mask,radius,mob,render){
 const now=performance.now(),s=fxState(actor),F=combatFx;
 if(actor!==P){
  if(mob||actor.ai||actor.arb)fxObserve(actor);
  else fxReceive(actor,look?.pulses);
 }
 if(mob&&now<s.exp)mask|=s.net;
 const active=mask||fxNames.some(k=>now-s.at[k]<500);
 if(!active&&!combatVisuals.has(actor))return render();
 const face=actor.face??actor.f??0;
 const old=fxGear,block=fxAge(s,'block',now);
 fxGear={rage:mask&F.rage,power:mask&F.power,recoil:block<.48?7*Math.sin(block*6.54):0};
 g.save();
 try{
  if(mask&(F.fear|F.tired|F.rage)&&!(mask&F.stone)){
   g.translate(x,y);
   if(mask&F.fear)g.translate(Math.sin(tm*44)*1.8,0);
   if(mask&F.tired){g.rotate(.09*Math.cos(face));g.scale(1,.92+.035*Math.sin(tm*6))}
   if(mask&F.rage)g.scale(1.13,1.13);
   g.translate(-x,-y);
  }
  drawCombatBody(actor,look,x,y,tm,mask,radius,mob,render,s,now,face);
  if(active)fxDecor(mask,s,x,y,radius,tm,now,face,mob);
 }finally{g.restore();fxGear=old}
}
function drawCombatBody(actor,look,x,y,tm,mask,radius,mob,render,s,now,face){
 const F=combatFx,state=combatVisuals.get(actor);
 const dodge=fxAge(s,'dodge',now);
 const trail=!SETG.lowfx&&(dodge<.76||((mask&F.speed)&&(actor.walk||actor.wk||actor.roll||look?.rl!=null)));
 if(!mask&&!state&&!trail)return render();
 const visual=state||combatVisual(actor);
 if(look?.combatHit&&look.combatHit!==visual.sawHit){visual.hit=tm;visual.sawHit=look.combatHit}
 if((visual.mask&F.absorb)&&!(mask&(F.absorb|F.immune)))visual.shieldEnded=tm;
 const stone=!!(mask&F.stone),colors=mask&(F.poison|F.bleed|F.silence);
 if(!stone&&visual.stone){visual.stone=null;visual.stoneEnded=tm}
 visual.mask=mask;
 if(stone||colors||trail||(mask&F.armor)){
  const r=Math.ceil(Math.max(110,radius*5)),top=Math.ceil(Math.max(165,radius*6)),w=r*2,h=top+44;
  const sprite=stone&&visual.stone?visual.stone.normal:combatCapture(render,x,y,r,top,w,h);
  if(stone&&!visual.stone){visual.stone=combatStone(sprite,r,top,w,h);visual.stoneSince=tm}
  if(trail){
   g.save();g.globalAlpha*=dodge<.76?.36*(1-dodge/.76):.18;
   for(let j=1;j<=2;j++){
    const L=j*(dodge<.76?10+19*dodge:10);
    g.drawImage(sprite,0,0,w,h,x-r-L*Math.cos(face),y-top-L*Math.sin(face),w,h);g.globalAlpha*=.5;
   }
   g.restore();
  }
  if(mask&F.armor)combatOutline(sprite,x-r,y-top,w,h,'#80caff',2,.8);
  if(colors&F.silence)combatOutline(sprite,x-r,y-top,w,h,DEBC.silence,colors&(F.poison|F.bleed)?7:4.5,.85+.14*Math.sin(tm*6));
  if(colors&F.poison)combatOutline(sprite,x-r,y-top,w,h,DEBC.poison,4.5,mask&F.poisonTick?1:.94);
  if(colors&F.bleed)combatOutline(sprite,x-r,y-top,w,h,'#ff314d',colors&F.poison?2:4.5,mask&F.bleedTick?1:.78);
  g.drawImage(sprite,0,0,w,h,x-r,y-top,w,h);
  if(mask&F.armor){
   combatClear(combatTint,w,h);combatTint.drawImage(sprite,0,0,w,h,0,0,w,h);
   combatTint.globalCompositeOperation='source-in';
   const v=top-(tm*50)%95,glint=combatTint.createLinearGradient(r-10,v-12,r,v+12);
   glint.addColorStop(0,'#468fff30');glint.addColorStop(.5,'#c7fcffad');glint.addColorStop(1,'#468fff30');
   combatTint.fillStyle=glint;combatTint.fillRect(r-18,top-44,36,39);
   combatTint.globalCompositeOperation='source-over';g.drawImage(combatTint.canvas,0,0,w,h,x-r,y-top,w,h);
  }
  if(stone){
   const reach=Math.min(1,Math.max(0,(tm-visual.stoneSince)/.23));
   g.save();g.beginPath();g.rect(x-r,y+44-h*reach,w,h*reach);g.clip();
   g.drawImage(visual.stone.gray,x-r,y-top);g.restore();
  }
 }else render();
 if(!(mask&F.chain)&&mask&(F.slow|F.root))combatIce(x,y,radius,!!(mask&F.root),tm);
 const bubbleR=mob?Math.max(28,radius*1.35):look?.mo?49:35;
 const bubbleY=mob?Math.max(37,radius*1.65):look?.mo?55:48;
 if(mask&(F.immune|F.absorb)){
  const level=mask&F.immune?0:combatAbsorb(actor)?fxCapacity(actor):look?.cracks??s.cracks??0;
  g.save();if(level===3)g.globalAlpha*=.79+.2*Math.sin(tm*11);
  combatBubble(x,y,bubbleR,bubbleY,!!(mask&F.immune),visual.hit,tm,level);
  fxCracks(x,y,bubbleR,bubbleY,level,tm);g.restore();
 }
 combatFragments(x,y-radius,Math.max(23,radius),tm-(visual.stoneEnded??-1),'#a6abb2');
 combatFragments(x,y-bubbleY*.77,bubbleR,tm-(visual.shieldEnded??-1),'#ffdf84');
 if(!mask&&tm-(visual.stoneEnded??-1)>=.38&&tm-(visual.shieldEnded??-1)>=.38)combatVisuals.delete(actor);
}

{const previous=drawHero;drawHero=function(x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref){
 if(!ref||g.canvas!==cv||(!ref.db&&ref!==P&&peers.get(ref.id)!==ref))return previous.apply(this,arguments);
 if(dead||(look?.st&&ref!==P)){combatVisuals.delete(ref);return previous.apply(this,arguments)}
 const local=ref===P,player=local||peers.get(ref.id)===ref;
 if(local&&!!look?.pb!==!!guardActive())look={...look,pb:guardActive()?1:0};
 const mask=combatMask(ref,look);
 const pose=mask&combatFx.stone&&look?.cc?{...look,cc:undefined}:look;
 const radius=look?.mo||look?.ins?33:Number.isFinite(ref.r)&&ref.r>0?ref.r:17;
 const result=drawCombatActor(ref,look,x,y,tm,mask,radius,false,
  ()=>previous.call(this,x,y,cls,race,pose,f,wk,sw,spin,hurt,dead,tm,ref));
 if(player&&look?.pb){
  if(ref.guardAt==null)ref.guardAt=tm;
  const age=local?(performance.now()-P.par.t0)/1000:tm-ref.guardAt;
  if(local||age<=.65)drawGuard(x,y,f,Math.max(0,age));
 }else ref.guardAt=null;
 return result;
}}
{const previous=drawPeerHero;drawPeerHero=function(q,tm){
 if(!q.dead&&!q.lk?.st&&combatMask(q,q.lk))
  return drawHero(q.x,q.y,q.c,q.r,worldHeroLook(q.lk),q.f,q.wk,q.swing,q.spin||0,0,q.dead,tm,q);
 return previous.apply(this,arguments);
}}
{const previous=drawMob;drawMob=function(m,tm){
 if(!m||m.ai||m.arb||g.canvas!==cv)return previous.apply(this,arguments);
 if(m.dead){combatVisuals.delete(m);return previous.apply(this,arguments)}
 return drawCombatActor(m,m.lk,m.x,m.y,tm,combatMask(m,m.lk),m.r||17,true,()=>previous.apply(this,arguments));
}}

/* ================= Lindbyn polish 2 · levande by (Robin 2026-12-12) =================
   Byliv: skyltar, marknadsstånd, tvättlina, vimplar, höns, katt, fjärilar,
   vedstaplar/tunnor/kärra, trädgårdar, NPC:er som möts och småpratar,
   rikare interiörer och fågelkvitter. Inga quest-/balansändringar. */
const LIND_SIGN=['Bageri','Borgmästare','Smedja','Värdshus Linden','Örtstuga','Jägarstuga','Majas hus','Övergivet'];
function lindSign(i,tm){
 const H0=LIND_HOUSES[i],cx=(H0[0]+Math.floor(H0[2]/2)+.5)*T,base=(H0[1]+H0[3])*T+8;
 const x=cx+52,y=base,sw=Math.sin(tm*1.6+i*1.7)*.045;
 g.save();g.translate(x,y);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,26,6,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-3,-92,6,92);g.fillRect(-3,-92,44,6);
 g.translate(20,-86);g.rotate(sw);
 g.strokeStyle='#3a2a1e';g.lineWidth=2;g.beginPath();
 g.moveTo(-16,0);g.lineTo(-16,10);g.moveTo(16,0);g.lineTo(16,10);g.stroke();
 const t=LIND_SIGN[i];g.font='700 14px Georgia,serif';
 const w=Math.max(64,g.measureText(t).width+22);
 g.fillStyle='#7a5230';g.beginPath();g.roundRect(-w/2,10,w,30,6);g.fill();
 g.fillStyle='#8f6238';g.beginPath();g.roundRect(-w/2+3,13,w-6,24,5);g.fill();
 g.strokeStyle='#5a3a20';g.lineWidth=2;g.beginPath();g.roundRect(-w/2,10,w,30,6);g.stroke();
 g.fillStyle='#ffe9b8';g.textAlign='center';g.textBaseline='middle';
 g.fillText(t,0,26);
 g.restore();
}
function lindStall(tm){
 const x=100.2*T,y=110.6*T;g.save();g.translate(x,y);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(0,6,86,15,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-72,-84,7,88);g.fillRect(65,-84,7,88);
 for(let k=0;k<8;k++){g.fillStyle=k%2?'#c2531f':'#f6ead2';
  g.beginPath();g.moveTo(-86+k*21.5,-84);g.lineTo(-64.5+k*21.5,-84);
  g.lineTo(-72+k*21.5,-118);g.lineTo(-93+k*21.5,-118);g.closePath();g.fill()}
 g.fillStyle='#7a5230';g.fillRect(-78,-34,156,12);
 g.fillStyle='#5a3a20';g.fillRect(-78,-22,156,26);
 g.fillStyle='#8f6238';g.fillRect(-78,-34,156,4);
 const goods=[['#d94a3a',-58],['#f2b04a',-30],['#7ab86a',-2],['#e8c46a',28],['#c96ae8',54]];
 for(const [c,gx] of goods){g.fillStyle='#9a6a42';g.fillRect(gx-13,-48,26,15);
  for(let k=0;k<5;k++){g.fillStyle=c;g.beginPath();
   g.arc(gx-8+(k%3)*8,-50-Math.floor(k/3)*7,5,0,7);g.fill()}}
 g.fillStyle='#6a4426';g.beginPath();g.ellipse(-92,2,15,19,0,0,7);g.fill();
 g.strokeStyle='#2a1a0e';g.lineWidth=3;g.beginPath();
 g.moveTo(-106,-4);g.lineTo(-78,-4);g.moveTo(-106,10);g.lineTo(-78,10);g.stroke();
 g.fillStyle='#b89a6a';g.beginPath();g.ellipse(92,4,15,13,0,0,7);g.fill();
 g.fillStyle='#8a6a40';g.fillRect(88,-12,8,7);
 const sway=Math.sin(tm*2)*2;
 g.fillStyle='#3a2a1e';g.fillRect(-2,-132,4,14);
 g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(0,-108,24,0,7);g.fill();
 g.fillStyle='#ffd98a';g.fillRect(-5,-116+sway*.2,10,13);
 g.restore();
}
function lindLaundry(tm){
 const x1=99.2*T,x2=103.4*T,y=99.3*T;g.save();
 g.fillStyle='#5a4030';g.fillRect(x1-3,y-78,6,80);g.fillRect(x2-3,y-78,6,80);
 g.strokeStyle='rgba(240,230,210,.9)';g.lineWidth=2;g.beginPath();
 g.moveTo(x1,y-76);g.quadraticCurveTo((x1+x2)/2,y-64,x2,y-76);g.stroke();
 const cols=['#f6ead2','#e88aa0','#8ab8e8','#f2d98a','#a8d89a','#f6ead2'];
 for(let k=0;k<6;k++){const f=.08+k*.16,cx=x1+(x2-x1)*f;
  const cy=y-76+Math.sin(f*Math.PI)*6,wave=Math.sin(tm*2.6+k*1.4)*3;
  g.fillStyle=cols[k];g.beginPath();
  g.moveTo(cx-13,cy);g.lineTo(cx+13,cy);
  g.lineTo(cx+13+wave,cy+30);g.quadraticCurveTo(cx,cy+36+wave*.5,cx-13+wave,cy+30);
  g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(cx-13,cy,26,4)}
 g.restore();
}
function lindBunting(x1,y1,x2,y2,tm){
 const cols=['#e86a8a','#f2d04a','#7ab86a','#6ab8e8','#c96ae8','#f29a4a'];
 g.save();g.strokeStyle='rgba(90,64,48,.85)';g.lineWidth=2;g.beginPath();
 g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+34,x2,y2);g.stroke();
 for(let k=0;k<11;k++){const f=.05+k*.09;
  const px=x1+(x2-x1)*f,py=y1+(y2-y1)*f+Math.sin(f*Math.PI)*30;
  const fl=Math.sin(tm*3+k*1.3)*2;
  g.fillStyle=cols[k%6];g.beginPath();
  g.moveTo(px-9,py);g.lineTo(px+9,py);g.lineTo(px+fl,py+20);g.closePath();g.fill()}
 g.restore();
}
function lindProps(tm){
 /* vedstaplar + tunnor + kärra */
 const wood=(x,y)=>{g.save();g.translate(x,y);
  g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,4,44,9,0,0,7);g.fill();
  for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){
   const lx=-36+k*18+r*9,ly=-8-r*15;
   g.fillStyle='#8a5f36';g.beginPath();g.arc(lx,ly,8.5,0,7);g.fill();
   g.fillStyle='#c9a26a';g.beginPath();g.arc(lx,ly,6,0,7);g.fill();
   g.strokeStyle='#9a743f';g.lineWidth=1.5;g.beginPath();g.arc(lx,ly,3,0,7);g.stroke()}
  g.restore()};
 wood(102.5*T,117.6*T);wood(121.5*T,113.8*T);wood(96.5*T,98.6*T);
 const barrel=(x,y)=>{g.save();g.translate(x,y);
  g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,16,17,5,0,0,7);g.fill();
  g.fillStyle='#6a4426';g.beginPath();g.ellipse(0,0,16,20,0,0,7);g.fill();
  g.strokeStyle='#2a1a0e';g.lineWidth=3;g.beginPath();
  g.moveTo(-15,-7);g.lineTo(15,-7);g.moveTo(-15,8);g.lineTo(15,8);g.stroke();
  g.fillStyle='#8a5a32';g.beginPath();g.ellipse(0,-15,13,5,0,0,7);g.fill();g.restore()};
 barrel(109.3*T,118.8*T);barrel(110.1*T,119.1*T);barrel(99.6*T,98.9*T);barrel(114.2*T,101.2*T);
 /* kärra vid smedjan */
 g.save();g.translate(101.8*T,119.8*T);g.rotate(-.04);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(0,14,72,13,0,0,7);g.fill();
 g.fillStyle='#7a5230';g.fillRect(-58,-26,116,30);
 g.fillStyle='#8f6238';g.fillRect(-58,-26,116,7);
 g.strokeStyle='#5a3a20';g.lineWidth=3;g.strokeRect(-58,-26,116,30);
 for(let k=0;k<4;k++){g.fillStyle='#c9a26a';g.beginPath();
  g.ellipse(-38+k*25,-32,15,9,0,0,7);g.fill()}
 g.strokeStyle='#4a3420';g.lineWidth=5;g.beginPath();
 g.moveTo(56,-8);g.lineTo(96,8);g.moveTo(56,2);g.lineTo(96,14);g.stroke();
 for(const dir of[-1,1]){g.save();g.translate(dir*40,12);
  g.strokeStyle='#4a3420';g.lineWidth=5;g.beginPath();g.arc(0,0,17,0,7);g.stroke();
  g.lineWidth=3;for(let k=0;k<4;k++){const a=k*Math.PI/4;
   g.beginPath();g.moveTo(-Math.cos(a)*16,-Math.sin(a)*16);
   g.lineTo(Math.cos(a)*16,Math.sin(a)*16);g.stroke()}
  g.fillStyle='#2a1a0e';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore()}
 g.restore();
 /* trädgårdar: odlingsbäddar med grönt + blommor */
 const garden=(x,y,w)=>{g.save();g.translate(x,y);
  g.fillStyle='#5a4230';g.beginPath();g.roundRect(-w/2,-14,w,34,8);g.fill();
  g.fillStyle='#6a4e38';g.beginPath();g.roundRect(-w/2+4,-10,w-8,26,6);g.fill();
  const cols=['#7ab86a','#a8d89a','#e86a8a','#f2d04a','#ffffff'];
  for(let k=0;k<Math.floor(w/16);k++)for(let r=0;r<2;r++){
   const px=-w/2+12+k*16,py=-2+r*13;
   g.fillStyle='#4a7a3a';g.beginPath();g.arc(px,py,6,0,7);g.fill();
   g.fillStyle=cols[(k+r*2)%5];g.beginPath();g.arc(px,py-3,3,0,7);g.fill()}
  g.restore()};
 garden(86.5*T,114.8*T,150);garden(95.5*T,87.6*T,120);garden(118.5*T,99.4*T,130);
}
function lindChicken(cx,cy,tm,seed,col){
 const a=tm*.14+seed*2.1,x=cx+Math.cos(a)*(34+seed*9),y=cy+Math.sin(a*1.3)*(20+seed*5);
 const dir=Math.cos(a+1.57)>0?1:-1,peck=Math.max(0,Math.sin(tm*2.2+seed*3))>.86?1:0;
 g.save();g.translate(x,y);g.scale(dir,1);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,13,4,0,0,7);g.fill();
 g.strokeStyle='#d98a3a';g.lineWidth=2;g.beginPath();
 g.moveTo(-3,-2);g.lineTo(-3,3);g.moveTo(4,-2);g.lineTo(4,3);g.stroke();
 g.fillStyle=col;g.beginPath();g.ellipse(0,-9,13,9,-.25,0,7);g.fill();
 g.beginPath();g.moveTo(-11,-13);g.lineTo(-19,-22);g.lineTo(-7,-18);g.closePath();g.fill();
 const hy=peck?-6:-19,hx=peck?15:11;
 g.beginPath();g.arc(hx,hy,6,0,7);g.fill();
 g.fillStyle='#e84a3a';g.beginPath();g.arc(hx-1,hy-6,3.4,0,7);g.arc(hx+3,hy-5,2.6,0,7);g.fill();
 g.fillStyle='#f2a03a';g.beginPath();g.moveTo(hx+5,hy-1);g.lineTo(hx+11,hy+1);g.lineTo(hx+5,hy+3);g.closePath();g.fill();
 g.fillStyle='#2a1a0e';g.beginPath();g.arc(hx+2,hy-1,1.4,0,7);g.fill();
 g.restore();
}
function lindCat(tm){
 const f=(Math.sin(tm*.07)+1)/2,x=(102+f*7)*T,y=(108.6+Math.sin(tm*.07+1.2)*1.1)*T;
 const dir=Math.cos(tm*.07)>0?1:-1,step=Math.sin(tm*7)*3;
 g.save();g.translate(x,y);g.scale(dir,1);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,17,5,0,0,7);g.fill();
 g.strokeStyle='#d98a3a';g.lineWidth=4;g.lineCap='round';g.beginPath();
 g.moveTo(-14,-10);g.quadraticCurveTo(-26,-16,-24,-30+Math.sin(tm*2.4)*4);g.stroke();
 g.fillStyle='#e89a4a';g.beginPath();g.ellipse(0,-10,17,10,0,0,7);g.fill();
 g.strokeStyle='#c47a2e';g.lineWidth=3;g.beginPath();
 for(let k=0;k<3;k++){g.moveTo(-7+k*7,-19);g.lineTo(-7+k*7,-12)}g.stroke();
 g.strokeStyle='#d98a3a';g.lineWidth=4;g.beginPath();
 g.moveTo(-10,-4);g.lineTo(-10+step,3);g.moveTo(9,-4);g.lineTo(9-step,3);g.stroke();
 g.fillStyle='#e89a4a';g.beginPath();g.arc(16,-17,8,0,7);g.fill();
 g.beginPath();g.moveTo(10,-22);g.lineTo(11,-30);g.lineTo(16,-24);g.closePath();g.fill();
 g.beginPath();g.moveTo(18,-24);g.lineTo(22,-30);g.lineTo(23,-21);g.closePath();g.fill();
 g.fillStyle='#f6ead2';g.beginPath();g.ellipse(19,-13,5,4,0,0,7);g.fill();
 g.fillStyle='#2a1a0e';g.beginPath();g.arc(18,-18,1.6,0,7);g.fill();
 g.restore();
}
function lindButterflies(tm){
 const cols=['#e86ae8','#f2d04a','#6ab8e8','#f29a4a','#ffffff','#e86a8a'];
 for(let k=0;k<7;k++){
  const cx=(100+((k*37)%13))*T,cy=(101+((k*23)%10))*T;
  const x=cx+Math.sin(tm*.5+k*2.2)*46,y=cy+Math.cos(tm*.7+k*1.7)*26-24;
  const flap=Math.abs(Math.sin(tm*11+k*2))*.9+.15;
  g.save();g.translate(x,y);g.fillStyle=cols[k%6];
  for(const dir of[-1,1]){g.save();g.scale(dir*flap,1);
   g.beginPath();g.ellipse(6,-2,7,4.5,-.5,0,7);g.fill();
   g.beginPath();g.ellipse(5,3,5.5,3.6,.5,0,7);g.fill();g.restore()}
  g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(0,0,1.8,5,0,0,7);g.fill();
  g.restore()}
}
{if(typeof v6Ents==='function'){const _lp2=v6Ents;
 v6Ents=function(ents,vis,tm){const r=_lp2.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn'){
   LIND_HOUSES.forEach((H0,i)=>{const y=(H0[1]+H0[3])*T+8;
    if(vis({x:(H0[0]+H0[2]/2)*T,y},560))ents.push({y:y+2,d:()=>lindSign(i,tm)})});
   if(vis({x:100.2*T,y:110.6*T},560))ents.push({y:110.6*T+4,d:()=>lindStall(tm)});
   if(vis({x:101.3*T,y:99.3*T},560))ents.push({y:99.3*T+2,d:()=>lindLaundry(tm)});
   if(vis({x:105.5*T,y:106*T},700))ents.push({y:112*T,d:()=>{
     lindBunting(101.6*T,101.8*T,109.4*T,101.8*T,tm);
     lindBunting(101.6*T,110.2*T,109.4*T,110.2*T,tm)}});
   if(vis({x:105*T,y:110*T},760))ents.push({y:113*T,d:()=>lindProps(tm)});
   if(vis({x:103*T,y:109*T},620))ents.push({y:111.5*T,d:()=>{
     lindChicken(102.6*T,110.8*T,tm,1,'#f6ead2');
     lindChicken(103.4*T,111.4*T,tm,2,'#c98a5a');
     lindChicken(97.5*T,100.4*T,tm,3,'#f6ead2');
     lindChicken(98.3*T,101*T,tm,4,'#8a6a4a');
     lindChicken(113.5*T,109.8*T,tm,5,'#e8d8b8');
     lindCat(tm);lindButterflies(tm)}});
  }else if(Z&&String(Z.z).startsWith('lindhus:')){
   const i=+Z.z.slice(8);
   ents.push({y:-1e8,d:()=>lindInLight(i,tm)});
   ents.push({y:11.6*T,d:()=>lindInDetails(i,tm)});
  }}catch(e){}
  return r}}}
/* --- rikare interiörer: extra möbler + smådetaljer + fönsterljus --- */
const LIND_FURN2=[
 [['shelf',14,4,2],['sack',15,10],['barrel',4,10],['chair',7,8],['chair',11,8]],
 [['chest',15,10],['mirror',15,4,2],['chair',8,9],['shelf',7,4,2]],
 [['barrel',13,10],['barrel',14,10],['crate',15,7],['rack',6,4,2],['sack',11,10]],
 [['barrel',15,7],['table',7,10,2],['chair',6,10],['chair',12,8],['chand',7,7],['shelf',15,4,2]],
 [['herbs',3,7],['herbs',15,7],['herbs',6,10],['sack',14,10],['loom',14,4,2]],
 [['crate',4,10],['sack',6,10],['chair',11,8],['barrel',15,10]],
 [['chest',14,10],['chair',11,8],['rug',4,8,3],['shelf',14,4,2]],
 [['crate',5,10],['barrel',15,10],['net',13,4,3],['chair',7,9],['sack',11,10]]];
{const _li2=lindInterior;lindInterior=function(i){
 const Zi=_li2.apply(this,arguments);
 try{for(const f of LIND_FURN2[i]||[]){const [k,x,y,w]=f,ww=w||1;
   Zi.furn.push({k,x,y,w:ww});
   if(!['rug','chand','chair','herbs','net','sack','mirror'].includes(k))
    for(let j=0;j<ww;j++)Zi.fb.add(y*Zi.N+x+j)}}catch(e){}
 return Zi}}
function lindInLight(i,tm){
 /* varma fönsterljusfläckar på golvet + ljusstrimma */
 g.save();
 for(const [x,y] of [[5.5,7.5],[13.5,8.5]]){
  const gr=g.createRadialGradient(x*T,y*T,8,x*T,y*T,120);
  gr.addColorStop(0,'rgba(255,220,150,.34)');gr.addColorStop(1,'rgba(255,220,150,0)');
  g.fillStyle=gr;g.beginPath();g.ellipse(x*T,y*T,120,64,-.35,0,7);g.fill()}
 g.fillStyle='rgba(255,232,180,.13)';
 g.beginPath();g.moveTo(4.6*T,4.2*T);g.lineTo(6.6*T,4.2*T);
 g.lineTo(9*T,10.6*T);g.lineTo(6.4*T,10.6*T);g.closePath();g.fill();
 g.restore();
}
function lindInDetails(i,tm){
 g.save();
 const loaf=(x,y)=>{g.fillStyle='#c98a4a';g.beginPath();g.ellipse(x,y,13,8,0,0,7);g.fill();
  g.strokeStyle='#9a6430';g.lineWidth=2;g.beginPath();
  g.moveTo(x-6,y-4);g.lineTo(x-2,y+1);g.moveTo(x+1,y-5);g.lineTo(x+5,y);g.stroke()};
 const bottle=(x,y,c)=>{g.fillStyle=c;g.fillRect(x-4,y-14,8,14);
  g.fillRect(x-2,y-19,4,6);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-3,y-12,2,9)};
 const mug=(x,y)=>{g.fillStyle='#d8c8a8';g.fillRect(x-5,y-8,10,9);
  g.strokeStyle='#d8c8a8';g.lineWidth=2;g.beginPath();g.arc(x+7,y-4,3.4,-1.2,1.2);g.stroke();
  g.fillStyle='#8a5a2a';g.fillRect(x-5,y-8,10,3)};
 if(i===0){loaf(6.2*T,5.1*T);loaf(7.1*T,5.15*T);loaf(9.6*T,7.1*T);loaf(10.4*T,7.15*T);
  g.fillStyle='#f6ead2';for(let k=0;k<7;k++){g.beginPath();
   g.arc((5.6+k*.32)*T,10.7*T,4,0,7);g.fill()}}
 else if(i===1){for(let k=0;k<5;k++){g.fillStyle=['#8a2a2a','#2a5a8a','#3a7a3a','#c9a26a','#6a3a8a'][k];
   g.fillRect((9.2+k*.28)*T,6.72*T,10,15)}
  bottle(11.6*T,7.1*T,'#3a7a5a');mug(8.6*T,7.1*T);
  g.fillStyle='#e8dcc2';g.fillRect(13.2*T,4.1*T,34,26);
  g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(13.2*T,4.1*T,34,26);
  g.strokeStyle='#7ab86a';g.beginPath();g.moveTo(13.4*T,4.55*T);
  g.quadraticCurveTo(13.75*T,4.25*T,14.05*T,4.5*T);g.stroke();
  g.fillStyle='#c2531f';g.beginPath();g.arc(13.85*T,4.42*T,3,0,7);g.fill()}
 else if(i===2){const gl=.5+Math.sin(tm*6)*.25;
  g.globalCompositeOperation='lighter';
  const gr=g.createRadialGradient(8.5*T,6.2*T,4,8.5*T,6.2*T,70);
  gr.addColorStop(0,'rgba(255,170,70,'+gl+')');gr.addColorStop(1,'rgba(255,120,40,0)');
  g.fillStyle=gr;g.beginPath();g.arc(8.5*T,6.2*T,70,0,7);g.fill();
  g.globalCompositeOperation='source-over';
  g.strokeStyle='#5a4a3a';g.lineWidth=4;g.beginPath();
  g.moveTo(10.2*T,10.4*T);g.lineTo(11*T,9.6*T);g.stroke();
  g.fillStyle='#6a6a74';g.fillRect(10.85*T,9.35*T,18,10)}
 else if(i===3){mug(5.6*T,8.1*T);mug(10.6*T,8.1*T);mug(14.6*T,9.1*T);mug(7.6*T,10.1*T);
  bottle(4.8*T,5.1*T,'#7a3a2a');bottle(5.3*T,5.1*T,'#3a7a5a');bottle(5.8*T,5.1*T,'#c9a26a');
  loaf(11.4*T,8.15*T)}
 else if(i===4){bottle(4.6*T,4.15*T,'#5aff7a');bottle(5.2*T,4.15*T,'#c96ae8');
  bottle(12.6*T,4.15*T,'#6ab8e8');bottle(13.2*T,4.15*T,'#f2d04a');
  bottle(14.6*T,8.1*T,'#e86a8a');mug(13.8*T,8.1*T)}
 else if(i===5){g.strokeStyle='#8a6a44';g.lineWidth=3;g.beginPath();
  g.arc(14.5*T,5.2*T,26,-1.2,1.2);g.stroke();
  g.strokeStyle='rgba(240,230,210,.8)';g.lineWidth=1.5;g.beginPath();
  g.moveTo(14.5*T+Math.cos(-1.2)*26,5.2*T+Math.sin(-1.2)*26);
  g.lineTo(14.5*T+Math.cos(1.2)*26,5.2*T+Math.sin(1.2)*26);g.stroke();
  g.fillStyle='#7a5230';for(let k=0;k<3;k++)g.fillRect((5.4+k*.3)*T,10.55*T,9,22)}
 else if(i===6){g.fillStyle='#e84a6a';g.beginPath();g.arc(8.2*T,10.5*T,11,0,7);g.fill();
  g.fillStyle='#f6ead2';g.beginPath();g.arc(8.2*T,10.5*T,11,-.6,.9);g.lineTo(8.2*T,10.5*T);g.fill();
  const bc=['#e86a8a','#6ab8e8','#f2d04a'];
  bc.forEach((c,k)=>{g.fillStyle=c;g.fillRect((10.4+k*.42)*T,10.35*T,17,17);
   g.fillStyle='#fff';g.font='700 12px Georgia,serif';g.textAlign='center';
   g.fillText('ABC'[k],(10.4+k*.42)*T+8.5,10.35*T+13)});
  g.fillStyle='#c98a5a';g.beginPath();g.ellipse(5.6*T,8.6*T,10,13,0,0,7);g.fill();
  g.beginPath();g.arc(5.6*T,8.15*T,8,0,7);g.fill();
  g.beginPath();g.arc(5.35*T,7.9*T,4,0,7);g.arc(5.85*T,7.9*T,4,0,7);g.fill();
  g.fillStyle='#2a1a0e';g.beginPath();g.arc(5.45*T,8.1*T,1.5,0,7);
  g.arc(5.75*T,8.1*T,1.5,0,7);g.fill()}
 else if(i===7){g.strokeStyle='rgba(230,230,240,.55)';g.lineWidth=1.5;
  for(const [cx,cy,dir] of [[3.2,4.2,1],[16.8,4.2,-1],[3.2,11,-1]]){
   for(let k=0;k<5;k++){const a=k/4*Math.PI/2;
    g.beginPath();g.moveTo(cx*T,cy*T);
    g.lineTo(cx*T+Math.cos(a)*dir*44,cy*T+Math.sin(a)*(dir>0?44:-44));g.stroke()}
   for(let r=14;r<46;r+=10){g.beginPath();
    g.arc(cx*T,cy*T,r,dir>0?0:Math.PI,dir>0?Math.PI/2:Math.PI*1.5);g.stroke()}}
  g.fillStyle='rgba(160,170,180,.16)';g.fillRect(3*T,4*T,14*T,8*T)}
 g.restore();
}
/* --- NPC:er möts och småpratar: alla känner alla --- */
const LIND_CHAT=[
 ['Mormor Asta','Värdshusvärden Holger',100.8,108.6,['Holger, soppan i går — vad hade du i?','Hemlighet, Asta. Men brödet ditt gör halva jobbet.','Smickrare där. Plupp har du inte sett?','Inte sedan i morse. Han kommer hem till middagen.']],
 ['Borgmästare Lind','Gamle Ebbe',104.2,108.8,['Ebbe, tror du vargarna drar sig undan snart?','Skogen bestämmer, Lind. Vi bara lyssnar.','Du låter som Ylva.','Ylva låter som mig. Det är skillnad.']],
 ['Örtkvinnan Ylva','Lilla Maja',94.8,89.2,['Maja, se så fina blommorna blivit.','Plupp brukar nosa på dem! Han nyser alltid.','Då hittar han hem på doften, ska du se.','Tror du det? På riktigt?']],
 ['Smeden Torvald','Jägaren Björn',101.5,114.8,['Björn, spåren vid staketet?','Färska. Flocken testar oss.','Staketet håller. Jag har förstärkt det.','Bra. Jag håller skogen.']],
 ['Mormor Asta','Lilla Maja',100.6,101.8,['Maja lilla, har du ätit i dag?','Jag letar efter Plupp först!','Bröd i fickan, så orkar du leta.','Tack mormor Asta! Du är bäst.']],
 ['Gamle Ebbe','Värdshusvärden Holger',107.8,109.4,['Holger, en soppa till. Och sen draken.','Du har berättat om draken hundra gånger, Ebbe.','Hundraett, om soppan är god.','Då blir det hundraett.']]];
let lindChatIdx=0,lindChatBusy=null;
function lindChatRestore(){
 if(!lindChatBusy||!Z||Z.z!=='lindbyn')return;
 for(const n of lindChatBusy){if(n._lh){n.hx=n._lh[0];n.hy=n._lh[1];n.rad=n._lh[2];
  n.tx=n.hx;n.ty=n.hy;n.wait=0}}
 lindChatBusy=null}
setInterval(()=>{try{
 if(!hero||!Z||Z.z!=='lindbyn')return;
 if(document.getElementById('lindScene'))return;
 if(typeof lqBox!=='undefined'&&lqBox&&lqBox.style.display!=='none')return;
 lindChatRestore();
 const [an,bn,mx,my,lines]=LIND_CHAT[lindChatIdx++%LIND_CHAT.length];
 const A=Z.npcs.find(n=>n.n===an),B=Z.npcs.find(n=>n.n===bn);
 if(!A||!B)return;
 lindChatBusy=[A,B];
 [[A,mx-.9,my],[B,mx+.9,my]].forEach(([n,px,py])=>{
  if(!n._lh)n._lh=[n.hx,n.hy,n.rad];
  n.hx=px*T;n.hy=py*T;n.rad=.45*T;n.tx=n.hx;n.ty=n.hy;n.wait=0;n.ns=99});
 lines.forEach((l,k)=>{setTimeout(()=>{try{
   if(!Z||Z.z!=='lindbyn')return;
   const n=k%2?B:A;n.say=l;n.bub=performance.now();n.ns=99;
   n.f=Math.atan2((k%2?A:B).y-n.y,(k%2?A:B).x-n.x)}catch(e){}},4200+k*3600)});
}catch(e){}},21000);
/* --- fågelkvitter i Lindbyn (respekterar ljudinställningen) --- */
setInterval(()=>{try{
 if(!hero||!Z||Z.z!=='lindbyn')return;
 if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
 if(typeof SETG!=='undefined'&&!SETG.sfx)return;
 if(Math.random()>.55)return;
 const t0=AC.currentTime+.05,notes=2+(Math.random()*3|0);
 for(let k=0;k<notes;k++){const o=AC.createOscillator(),gn=AC.createGain();
  const f=2300+Math.random()*1300,t=t0+k*(.14+Math.random()*.08);
  o.type='sine';o.frequency.setValueAtTime(f,t);
  o.frequency.exponentialRampToValueAtTime(f*(1.18+Math.random()*.25),t+.07);
  o.frequency.exponentialRampToValueAtTime(f*.92,t+.13);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.016,t+.02);
  gn.gain.exponentialRampToValueAtTime(.0001,t+.15);
  o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+.18)}
}catch(e){}},4200);

/* v445 login polish: hjälp, version, mjuk ambient efter första tryck */
(function(){try{
 const bh=$('#bHelp'),hm=$('#helpModal'),hx=$('#bHelpX');
 const hmClose=()=>{if(hm)hm.hidden=true};
 if(bh&&hm)bh.onclick=()=>{hm.hidden=false};
 if(hx)hx.onclick=hmClose;
 if(hm)hm.addEventListener('pointerdown',e=>{if(e.target===hm)hmClose()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hmClose()});
 const v=$('#lgVer');if(v&&typeof BUILD!=='undefined')v.textContent='Mörkervalv v'+BUILD;
 let started=0,gain=null;
 const stop=()=>{if(gain){try{gain.gain.setTargetAtTime(0,AC.currentTime,.4)}catch(e){}gain=null}};
 document.addEventListener('pointerdown',function once(){document.removeEventListener('pointerdown',once);
  try{if(started||typeof SETG==='undefined'||!SETG.mus)return;const st=$('#start');if(!st||st.hidden)return;started=1;
   if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();
   gain=AC.createGain();gain.gain.value=0;gain.gain.setTargetAtTime(.05,AC.currentTime,1.2);
   const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;gain.connect(f);f.connect(AC.destination);
   [146.8,220,293.7,349.2].forEach((fr,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=i?'sine':'triangle';o.frequency.value=fr;g.gain.value=.25/(i+1);o.connect(g);g.connect(gain);o.start()});
   const iv=setInterval(()=>{const s2=$('#start');if(!s2||s2.hidden){clearInterval(iv);stop()}},800);
  }catch(e){}});
}catch(e){}})();

/* v449 · unika klannamn + unika spelarnamn (Robin 2026-12-12).
   Register i Firestore: klannamn/<normerat namn> och namn/<normerat namn>.
   Äldre dubbletter hittas genom skanning av guilds- resp. top-samlingen.
   Klienttvingat (serverregler saknas ännu, steg 3 vilar): bara egen klan/egen
   hjälte ändras, aldrig andras data. */
(function(){try{
const nnNorm=s=>clean(s).toLowerCase().replace(/\s+/g,' ');
const nnKey=s=>encodeURIComponent(nnNorm(s));
const clanAge=d=>{const m=(d&&d.m)||{};let t=Infinity;for(const k in m)t=Math.min(t,num(m[k]&&m[k].t)||Infinity);return t};
async function scanGuilds(){try{const s=await db.collection('guilds').limit(400).get();return s.docs.map(d=>({id:d.id,d:d.data()||{}}))}catch(e){return[]}}
async function clanNameTaken(name,exceptId){
 const n=nnNorm(name);if(!db)return false;
 try{const r=await db.doc('klannamn/'+nnKey(name)).get();const gid=r.exists?(r.data()||{}).gid:null;
  if(gid&&gid!==exceptId){/* registerpost vars klan raderats ska inte blockera namnet för evigt */
   try{const g=await db.doc('guilds/'+gid).get();if(g.exists)return true}catch(e){return true}}}catch(e){}
 const all=await scanGuilds();
 return all.some(g=>g.id!==exceptId&&nnNorm(g.d.n)===n)}
/* egen klan med samma namn (grundad vid tidigare försök men hjälten hann
   inte sparas): återta den i stället för "namnet är upptaget" för evigt */
async function ownClanByName(name){
 const n=nnNorm(name);const all=await scanGuilds();
 const hit=all.find(g=>nnNorm(g.d.n)===n&&(g.d.o===uid||(g.d.m&&g.d.m[uid])));
 return hit?{id:hit.id,n:clean(hit.d.n).slice(0,20)}:null}
async function claimClanName(name,gid){try{await db.doc('klannamn/'+nnKey(name)).set({n:clean(name).slice(0,20),gid,o:uid,t:Date.now()})}catch(e){}}
/* skapa klan: neka upptaget namn */
const _guildCreate=guildCreate;
guildCreate=async function(name){
 name=clean(name).slice(0,20);
 if(name.length>=3&&db&&uid&&hero&&!hero.guild){
  const own=await ownClanByName(name);
  if(own){hero.guild=own;guildSub();dirty=1;try{save()}catch(e){}msg('Du är redan med i klanen '+own.n+' — den är återtagen');renderPnl();return null}
  if(hero.gold>=100&&await clanNameTaken(name,null)){const t='Klannamnet "'+name+'" är redan upptaget — välj ett annat';msg(t);return t}}
 const before=hero&&hero.guild;
 const err=await _guildCreate(name);
 if(hero&&hero.guild&&hero.guild!==before)claimClanName(hero.guild.n,hero.guild.id);
 return err};
/* tvingande namnbyte för ledare av yngre dubblettklan; avbryt = upplös klanen */
let clanDlgOpen=false;
function clanRenameDialog(){
 if(clanDlgOpen||!hero||!hero.guild)return;clanDlgOpen=true;
 const old=hero.guild.n;
 const inp=el('input',{maxLength:20,placeholder:'Nytt klannamn',value:old+' II'});
 const err=el('p',{className:'small',style:'color:#ff8a6a'});
 const done=()=>{clanDlgOpen=false;closePnl()};
 const save=async()=>{
  const name=clean(inp.value).slice(0,20);
  if(name.length<3){err.textContent='Namnet måste ha minst 3 tecken.';return}
  if(nnNorm(name)===nnNorm(old)){err.textContent='Det är samma namn som nu — välj ett annat.';return}
  if(await clanNameTaken(name,hero.guild.id)){err.textContent='"'+name+'" är också upptaget — välj ett annat.';return}
  try{
   await db.doc('guilds/'+hero.guild.id).update({n:name});
   hero.guild.n=name;if(gData)gData.n=name;
   claimClanName(name,hero.guild.id);dirty=1;save0();
   msg('Klanen heter nu '+name);done();renderPnl();
  }catch(e){err.textContent='Det gick inte att spara — försök igen.'}};
 const disband=async()=>{
  try{await db.doc('guilds/'+hero.guild.id).delete()}catch(e){}
  hero.guild=null;gData=null;dirty=1;save0();
  msg('Klanen "'+old+'" upplöstes');done();renderPnl()};
 PANELS.klannamn=T2=>{T2.textContent='Klannamnet är upptaget';
  pnlB.append(
   Pp('En äldre klan heter redan "'+old+'". Klannamn måste vara unika, så du som klanledare måste byta namn på din klan.',''),
   inp,err,
   el('div',{className:'row'},Bt('Byt namn',save,'gold')),
   Pp('Varning: stänger du den här rutan utan att byta namn upplöses klanen "'+old+'" direkt.','small','color:#ff8a6a'),
   el('div',{className:'row'},Bt('Upplös klanen',disband,'red')))};
 openPnl('klannamn');
 /* stängning via ✕/utanför/Esc = avbryt = upplös (Robins regel) */
 const iv=setInterval(()=>{if(pnlK!=='klannamn'){clearInterval(iv);if(clanDlgOpen){clanDlgOpen=false;disband()}}},400)}
function save0(){try{save()}catch(e){}}
async function clanDupCheck(){
 if(!db||!uid||!hero||!hero.guild||clanDlgOpen)return;
 try{
  const mine=await db.doc('guilds/'+hero.guild.id).get();
  if(!mine.exists)return;
  const md=mine.data()||{};
  if(md.o!==uid)return; /* bara ledaren tvingas */
  const all=await scanGuilds();
  const n=nnNorm(md.n||hero.guild.n);
  const older=all.filter(g=>g.id!==hero.guild.id&&nnNorm(g.d.n)===n&&clanAge(g.d)<clanAge(md));
  if(older.length){clanRenameDialog();return}
  claimClanName(md.n||hero.guild.n,hero.guild.id);
 }catch(e){}}
/* unika spelarnamn */
async function heroNameTaken(name,exceptHid){
 const n=nnNorm(name);if(!db)return false;
 try{const r=await db.doc('namn/'+nnKey(name)).get();if(r.exists&&(r.data()||{}).hid!==exceptHid)return true}catch(e){}
 try{const s=await db.collection('top').limit(400).get();
  return s.docs.some(d=>{const v=d.data()||{};return nnNorm(v.n)===n&&d.id!=='h'+hash(uid+':'+exceptHid)})}catch(e){return false}}
async function claimHeroName(name,hid){try{await db.doc('namn/'+nnKey(name)).set({n:clean(name).slice(0,16),hid,o:uid,t:Date.now()})}catch(e){}}
async function heroDupCheck(){
 if(!db||!uid||!hero)return;
 try{
  const reg=await db.doc('namn/'+nnKey(hero.name)).get();
  if(reg.exists&&(reg.data()||{}).hid===hero.id)return; /* namnet är vårt */
  const taken=await heroNameTaken(hero.name,hero.id);
  if(!taken){claimHeroName(hero.name,hero.id);return}
  /* äldre hjälte med samma namn finns: byt till Namn-<slumpnummer> */
  const base=hero.name.replace(/-\d+$/,'');
  for(let i=0;i<12;i++){
   const cand=(base+'-'+(100+Math.floor(Math.random()*9900))).slice(0,16);
   if(!(await heroNameTaken(cand,hero.id))){
    const old=hero.name;hero.name=cand;dirty=1;save0();
    claimHeroName(cand,hero.id);
    msg('Namnet "'+old+'" var upptaget — du heter nu '+cand);
    try{addChat('s','System','Namnet "'+old+'" tillhörde en äldre hjälte. Ditt nya namn är '+cand+'.')}catch(e){}
    return}}
 }catch(e){}}
/* hjälteskapande: neka upptaget namn */
document.addEventListener('submit',async e=>{
 if(!e.target||e.target.id!=='newF')return;
 const inp=document.querySelector('#nm');const n=clean(inp&&inp.value).slice(0,16);
 if(!n||!db||!uid)return;
 if(roster.some(h=>nnNorm(h.name)===nnNorm(n))){e.preventDefault();e.stopImmediatePropagation();msg('Du har redan en hjälte som heter '+n);return}
 /* synkron del klar; asynkron kontroll via register/top innan skapande */
 e.preventDefault();e.stopImmediatePropagation();
 if(await heroNameTaken(n,null)){msg('Namnet "'+n+'" är redan upptaget — välj ett annat');if(inp)inp.focus();return}
 if(roster.length>=8){msg('Du har redan 8 hjältar');return}
 const h=newHero(n,cls,race);h.app=fixAp(app);if(inp)inp.value='';
 claimHeroName(n,h.id);begin(h)},true);
/* kör kontrollerna vid inloggning */
const _loginCheck=loginCheck;
loginCheck=function(){const r=_loginCheck.apply(this,arguments);
 setTimeout(()=>{heroDupCheck();clanDupCheck()},2500);return r};
window.__unikNamn={clanNameTaken,heroNameTaken,clanDupCheck,heroDupCheck,clanRenameDialog};
}catch(e){try{console.error('uniknamn',e)}catch(_){}}})();

/* =================== Uppdateringar: veckans patch (Robin 2026-12-12) ===================
   Kuraterad sammanfattning av senaste veckans versioner som EN patch.
   Uppdatera varje vecka: lägg ett nytt objekt överst i UPD_PATCHES
   (id = högsta versionen i patchen, cats = kategorier med spelarvänliga punkter,
    vers = [version, datum, en rad] nyast först). NYTT-badge visas tills
   spelaren öppnat fliken (localStorage mv_upd_seen). */
(function(){try{
const UPD_PATCHES=[{
 id:711,from:701,to:711,dates:'24–25 december 2026',title:'THE VALV LEGACY — 151 valvmonster',
 intro:'Valvmonster har vuxit till ett eget spel i spelet: 151 arter med element, sällsynthet och lexikon, team 3 + reserv 3, kommandon, sigillfångst, dueller och rankning — och nu endgame med mytiska prövningar, världshändelser och samlingsprestationer. Allt utan server och utan kostnad; handel/auktionshus väntar på ett serverbeslut.',
 cats:[
  ['🔮 Valvmonster & Valvlexikon',[
   '151 egna arter i 12 element (Eld, Vatten, Natur, Jord, Blixt, Frost, Vind, Helig, Skugga, Demon, Ande, Kosmisk) och 6 sällsyntheter, ritade i 18 vinklar. Varje vildzon har sin artpool; vattenarter håller sig vid vatten, Natur vid gräs, Eld aldrig vid vatten.',
   'Fånga med Valvsigill (starka sigill +18 % chans). Försvaga först — du själv gör 90 % mindre skada mot vilda valvmonster, så låt ditt monster slåss: i öppen värld slåss valvmonster bara mot valvmonster.',
   'Team 3 + reserv 3, kommandon Attackera/Försvara/Följ/Stanna/Återvänd/Special/Byt (handkontroll: D-pad ◀/▶). I arena, slagfält, dungeon och raid slåss monstret hybrid vid din sida.',
   '✦ Astral variant: 1 av 4096 möten får annan färg och gnistor — bara utseende, ingen styrkefördel.']],
  ['⚔️ Duell & rankning',[
   'Valvduell: ditt team 3 mot bottens team 3, bara monster slåss. Hybridarena: du + ditt monster mot arenabot + dess monster i Kolosseum.',
   'Stats normaliseras och nivån matchas, elementfördel ger ×1,3 — sällsynthet auto-vinner inte. Rankning Brons → Valvlegend sparas på hjälten (lokal, ej serververifierad, kosmetisk).']],
  ['🏆 Endgame (nytt)',[
   'Mytiska Sylvaruun, Noxarion, Aetherion och Chronovyr fås bara via var sin prövning: lexikonframsteg + rätt element i teamet + besegra en väktare i rätt zon med ditt monster. Sedan är fångsten garanterad. Aldrig slump.',
   'Världshändelser varannan timme (klockan halv, 30 min, samma schema för alla): 🌌 Astral storm (astralchans 1/64), 🌕 Blodmåne (Skugga/Demon flockas), 🌿 Andevandring (dubbel vänskap). Schema i 🔮 → 🏆 Endgame, förvarning i chatten.',
   'Avancerade evolutioner utöver nivå: 💛 vänskap, 💎 elementsten (bossdrop: raidboss 60 %, dungeonboss 35 %) och 🌙 plats/tid på natten. Bossar kan också lämna en fångstbar avkomma 🐣.',
   'Samlingsprestationer vid 25/50/75/100/125/151 arter med guld, sigill, stenar och titlar — komplett lexikon ger 🌟 Valvets fullbordare.']],
 ],
 vers:[
  [711,'25 dec','Världshändelser: astral storm, blodmåne, andevandring + schema i Endgame-fliken'],
  [710,'25 dec','Endgame: mytiska prövningar, bossdrop/avkomma, vänskap/sten/plats-evolution, prestationer'],
  [709,'25 dec','Valvduell, hybridarena, matchmaking mot bottar, rankning Brons–Valvlegend'],
  [708,'25 dec','Alla 151 arter kompletta, zonpooler, astral 1/4096'],
  [707,'25 dec','20 prototyparter, kommandon, hybridstrid, starka sigill'],
  [706,'25 dec','Register med 151 arter, Valvlexikon, team 3 + reserv 3'],
  [705,'25 dec','Spelaren gör 90 % mindre skada mot valvmonster'],
  [704,'25 dec','Valv mot valv i öppen värld, habitat vid vatten/gräs'],
  [703,'25 dec','🔮-knapp i HUD'],
  [702,'25 dec','Aktivt valvmonster slåss, levlar, evolverar, syns för andra'],
  [701,'24 dec','151 valvmonster i 18 vinklar: fånga, lag, dex'],
 ]},{
 id:684,from:562,to:684,dates:'13–23 december 2026',title:'Nilriket, julfestivalen & den stora putsningen',
 intro:'Tio dagar, över hundra versioner: en helt ny jättezon i nordväst med pyramider, sfinx och farao, ett arena-event två gånger om dagen, julfestival med shaman-tomte och magiska flugsvampar — plus unika ikoner på nästan allt, 20 designer per utrustningsplats, lägre ping och en mobil som inte längre blir varm. Här är allt, version för version längst ner.',
 cats:[
  ['🏜️ Nilriket — ny zon',[
   'Nilriket: ny zon nivå 55–60 i nordväst, fyra gånger så stor som en vanlig zon och två gånger två rutor på världskartan (kartan är nu 5×4). Sju pyramider med guldtoppar, Sfinxen, Faraons tron och bossen Farao Amun-Ra (nivå 62).',
   'Vita ormar med armar och faraohatt, sfinxvakter och faraopräster — alla i 18 vinklar. Översteprästen Kha ger tre uppdrag, zonen har egen musik.',
   'Nilen rinner genom hela zonen norr till söder med fiskeplatser. Båtarna går in i floden till en enda hållplats vid arenans sydport — och båtarnas rutt är lagad, de hoppar inte längre över delar av vägen.',
   'Stor öppen PvP-arena mitt i zonen med mur, fyra portar och obelisker. Murarna runt zonerna är borta — kanterna är öppen mark och strand.',
   'Arena-event klockan 12:00 och 21:00: en skattkista spawnar i PvP-cirkeln och tar 10 sekunder att öppna — tar du skada avbryts öppningen. Bara en spelare kan plundra den. Samtidigt vaknar jättebossen Solväktaren Ra, tre gånger större än en vanlig boss. När han dör öppnas en zombieportal och 12 zombies väller ut.']],
  ['🎄 Julfestivalen',[
   'Den 24 december prick 00:01 förvandlas Nilrikets arena till julfestival (till 27 december 00:00): jättestor julgran i mitten med blinkande ljus, shaman-tomte med flugsvampshatt som berättar den gamla historien, åtta renar med glödande röd näsa framför släden, polkagrisar, brasor och snöfall.',
   '12 julklappar under granen kan öppnas en gång om dagen: guld, chans på orb och föremål.',
   'Ät en röd flugsvamp i ringen runt granen så får du en slumpad effekt i en timme: jätteform, miniform, djurform (björn eller katt), tomteform som läker, snögubbeform som tål mer, regnbågsmagi, studsform — eller svävande i 60 sekunder, då du kan flyga över väggar och murar. Tomte, snögubbe och djur syns i 18 vinklar för alla spelare.']],
  ['⚔️ Buildknappar & synk',[
   'PvE/PvP-buildknappar i väskan och spellboken: ett tryck ställer om allting till klassens meta-build — specialisering, förmågor på knapparna, talanger, statpoäng, förmågeträd och mästarträd. Tank och healer behåller sin roll. Gratis, men inte mitt i strid.',
   'Alla ser samma sak: monster spawnar på samma plats för alla, en spelare styr varje monster och delar position och liv — ingen slåss längre mot tomma luften. Eventmonster syns för alla, och PvP-träffar på orimligt avstånd räknas inte.',
   'Lägre ping i öppna världen: direktlänk (WebRTC) till närmaste spelarna i samma zon, avståndsstyrd uppdatering — nära spelare rör sig mjukare. Firebase är reserv som förut.',
   'Rogue-osynlighet enligt WoW-modellen: 5 sekunders nedkylning, första slaget dubbelt, upptäcks inom 2 meter — och arenabottarna ser dig inte. Vanish fungerar mitt i strid.',
   'Valvets prövning: plattformszon via portal i Kronstad med 10 historiebanor, party-multiplayer i samma instans och topplista. Marshmallow Duel: 1v1/2v2/3v3 på plattformar, mot bottar direkt eller kö mot spelare.']],
  ['🎨 Ikoner & designer',[
   'Unika ikoner på nästan allting: varje föremål har egen form, färg och detaljer efter bas, rarity och namn — i väskan, banken, hos handlaren, på marken och i samlingsalbumet. Material, mat, runor, riddjur och husdjur har också egna ikoner. Inga emoji längre.',
   '20 designer var för hjälm, axlar, sköld och rustning — Horn, Vingar, Krona, Plym, Visir, Spik, Halvmåne, Sol, Drakfjäll, Ben, Kristall, Fjäder, Kedja, Runor, Öga, Flamma, Is, Orm, Stjärna och Klassisk. Samma design på ikonen och buren på figuren i alla 18 vinklar, och andra spelare ser samma.',
   'Monster, bossar, husdjur och hunterdjur i 18 vinklar. Nidhögg är omgjord till röd drake. Långt hår faller rätt över mantel och sköld.',
   'Nytt mörkt fantasy-UI: sidomenyer, större knappar, användarvänligare menyer inuti — och karaktär/väska-upplägget är omgjort så buren utrustning syns med ikon och platsnamn.',
   'Kartorna är mindre fyrkantiga: blått vatten med vågor runt om, ojämn kustlinje och sandkant på både zonkartan och världskartan.']],
  ['📱 Prestanda & värme',[
   'Mobilen blir inte lika varm: termisk regulator sänker upplösning och effekter stegvis innan telefonen blir varm, golv och dekor cachas, figurer och monster cachas som sprites, menyer vilar på 20 fps.',
   'Grafiklägen Sval / Balanserad / Max i inställningarna, plus prestandamätare som visar logik, ritning, värmenivå och ping.',
   'Gammal laptop: spelet startar i lagom kvalitet på PC, skuggglöd stängs av på lägre nivåer, golvet förritas och 30 fps slår till automatiskt när bildrutan är tung.',
   'Mindre data: smalare nätverkspaket, auktionshuset lyssnar bara när det behövs, surfplattan takas i upplösning och bildhastighet.']],
  ['🏰 Lindbyn & världen',[
   'Lindbyns questkedja genomgången: vargspår på marken, fällor som syns och ska kontrolleras, försvunnen leverans och skadad främling som faktiskt syns, questpil vid hjälten.',
   'Vagn mellan Lindbyn och Kronstad i stället för portaler. Gäddor i Lindbyns vatten.',
   'Isblock för magiker (immun 4 sekunder, rensar debuffs), Arkan explosion omarbetad, andedräkt i frostzonen, Eldklot lämnar brinnande mark.',
   'Spellanimationer syns för andra spelare, dash och block likaså. Party-frames i kompakt stil uppe till vänster, stridssiffror visar bara dina egna.']],
  ['🐛 Buggfixar',[
   'Buren utrustning syntes inte i väskan på mobil — fixat. Interact-knappen kom inte upp vid flugsvamparna i arenan — fixat, även för julklappar och Nilrikets kista.',
   'Space hoppar i hinderbanan i stället för att öppna spelarpanelen. Hinderbanan har flytande joystick, större hoppknapp och ljudeffekter.',
   'Raidbossar tog ingen skada av basattacker, parering och husdjur — allt fixat. Bot-tankens aggro höjd så healern får vara i fred.',
   'Offline-spöken och dubbla sessioner städade, monster fastnar inte längre mot väggar, bottarna skakar inte fram och tillbaka.',
   'Menyer som visade tomt innehåll eller klippt sidomeny är fixade — alla paneler granskade i stående, liggande och på PC.']],
 ],
 vers:[
  [684,'23 dec','Uppdateringstexten påfylld: patchen v562–v684'],
  [683,'23 dec','Karaktär/väska: buren utrustning syns, ikoner klipps inte'],
  [682,'23 dec','Tomte/snögubbe/djur 18 vinklar, sväv flyger över väggar, effekter 1 timme'],
  [681,'23 dec','Interact-knappen syns för svamp/julklapp/kista i arenan'],
  [680,'23 dec','Klickbara flugsvampar: jätte/mini/djur/tomte/snögubbe m.m.'],
  [679,'23 dec','Julfestival i Nilrikets arena 24 dec 00:01'],
  [678,'23 dec','PvP/PvE-buildknappar ställer om hela builden'],
  [677,'23 dec','Synk: alla ser samma monster, menyer och karta fixade'],
  [676,'23 dec','20 designer axlar/sköld/rustning + användarvänliga menyer'],
  [675,'23 dec','Arena-cirkeln lika stor som arenamuren'],
  [674,'23 dec','20 hjälmdesigner, ikon och buren'],
  [673,'23 dec','Unika item-ikoner på nästan allting'],
  [672,'23 dec','Solväktaren Ra 3× större + zombieportal'],
  [671,'23 dec','Nilriket-event 12:00/21:00: kista + jätteboss'],
  [670,'23 dec','Egypten byter namn till Nilriket'],
  [669,'23 dec','WebRTC i öppna världen + lägre ping'],
  [668,'23 dec','Hero-cache: gång, effekter och minnestak fixade'],
  [667,'22 dec','Admin kan summona 25 låtsasspelare (/fake25)'],
  [666,'22 dec','Ljudbudget, snabbare start, smartare nätverk'],
  [665,'22 dec','Sprite-cache för figurer, väggcache, billigare canvas'],
  [664,'22 dec','Prestandamätare, Sval/Balanserad/Max, tillgänglighet'],
  [663,'22 dec','Nätverkssparläge, platt CSS, textcache'],
  [662,'22 dec','Monster-/dekor-cache, billigare vatten'],
  [661,'22 dec','Termisk regulator, sammanslagna skärmpass, menyvila'],
  [660,'22 dec','Nilen förbunden, båt-pathing fixad, stor arena'],
  [659,'22 dec','Båtstopp i Egypten, murarna runt zonerna bort'],
  [658,'22 dec','Egypten: ny zon 420×420 i nordväst'],
  [657,'22 dec','Prestanda för gammal laptop steg 1–5'],
  [656,'16 dec','Vagnen i Kronstad flyttad från statyn'],
  [655,'16 dec','Vagn Lindbyn ↔ Kronstad i stället för portaler'],
  [654,'16 dec','Inloggning i Lindbyn hamnade i Kronstad — fixat'],
  [653,'16 dec','Vargkungen Gråtand saknades — fixat'],
  [652,'16 dec','Gäddor i Lindbyn, slag i luften ger inte strid'],
  [651,'16 dec','Den skadade främlingen syns i skogen'],
  [650,'16 dec','Den försvunna leveransen syns på marken'],
  [649,'16 dec','Vargspår + interaktionsknapp vid fällor'],
  [648,'16 dec','Batterisparläge mot varm mobil'],
  [647,'16 dec','Björns fällor syns och kontrolleras'],
  [646,'16 dec','Questpil vid hjälten i Lindbyn'],
  [645,'16 dec','Lättare att acceptera quester'],
  [644,'16 dec','Lindbyns questkedja + spellbokens kategorier'],
  [643,'16 dec','Nytt UI steg 3: karta, spellbok, karaktär, arena'],
  [642,'16 dec','Nytt UI steg 2: väskan'],
  [641,'16 dec','Nytt UI: mörk fantasy steg 1'],
  [640,'16 dec','Rensning'],
  [639,'15 dec','Bot-tank threat 6× även mot Nidhögg'],
  [638,'15 dec','Bot-tankens aggro höjd'],
  [637,'15 dec','Långhår över mantel/sköld i alla vinklar'],
  [636,'15 dec','Marshmallow-arenan som originalet'],
  [635,'15 dec','Offline-spöken, Marshmallow-RTC, helskärm efter duell'],
  [634,'15 dec','Marshmallow Duel i helskärm'],
  [633,'15 dec','Marshmallow Duel: portal, kö, 1v1/2v2/3v3'],
  [632,'15 dec','Space öppnar inte spelarpanelen i hinderbanan'],
  [631,'15 dec','Space/W hoppar i hinderbanan'],
  [630,'15 dec','Handkontroll robust i hinderbanan'],
  [629,'15 dec','Runringen bort, dash/block syns för andra'],
  [628,'15 dec','Hinderbana: flytande joystick + ljud'],
  [627,'15 dec','Hinderbana: touch-joystick + större hoppknapp'],
  [626,'15 dec','Offline-randen borttagen helt'],
  [625,'15 dec','Offline-silhuetten var prestandatjuven'],
  [624,'15 dec','Surfplatta: 60 fps-tak'],
  [623,'15 dec','Surfplatta: upplösningstak i Auto'],
  [622,'15 dec','Dataminskning: utseende bara vid ändring'],
  [621,'15 dec','Dataminskning: auktionshus-lyssnare vid behov'],
  [620,'15 dec','Dataminskning: smalare beacon'],
  [619,'15 dec','Hunterdjur i 18 vinklar'],
  [618,'15 dec','Husdjur attackerar raidbossar'],
  [617,'15 dec','Parering träffar raidbossar'],
  [616,'15 dec','Basattacker skadar raidbossar igen'],
  [615,'15 dec','WebRTC i demoninvasionens cirkel'],
  [614,'15 dec','Demoner i 18 vinklar'],
  [613,'15 dec','Raidbossar i 18 vinklar'],
  [612,'15 dec','Urskogens djur i 18 vinklar'],
  [611,'15 dec','Nya figuren på party/ghost och arenabottar'],
  [610,'15 dec','Monster familj 1 i 18 vinklar'],
  [609,'15 dec','Horn och svans i 18 vinklar'],
  [608,'15 dec','Checkpoints aldrig på rörlig mark'],
  [607,'15 dec','Monster pathfinding runt väggar'],
  [606,'15 dec','Bottarna skakar inte längre'],
  [605,'15 dec','Mindre avatar + smalare target frame'],
  [604,'15 dec','Uppdateringsloopen utredd, cache-bust-regel'],
  [603,'15 dec','Ingen slowmotion vid krit/explosion'],
  [602,'15 dec','Party-frames kompakt stil'],
  [601,'15 dec','Stridstext bara egen'],
  [600,'15 dec','Bottar i formation i stället för klump'],
  [599,'15 dec','Party-frames uppe till vänster'],
  [598,'15 dec','Världskartan syntes ibland inte — fixat'],
  [597,'15 dec','Topplista: Prövning som fjärde flik'],
  [596,'14 dec','Valvets prövning: 10 historiebanor'],
  [595,'14 dec','Valvets prövning: party-multiplayer'],
  [594,'14 dec','Valvets prövning: plattformszon via portal'],
  [593,'14 dec','Skademätaren lättare att hitta på mobil'],
  [592,'14 dec','Rogue 25 % mindre threat'],
  [591,'14 dec','Nidhögg omgjord till röd drake'],
  [590,'14 dec','Osynlighet i arenan från start fixad'],
  [589,'14 dec','Osynlighet enligt WoW-modellen'],
  [588,'14 dec','Osynliga ses på 2 m, bottar blinda, HP-platta'],
  [587,'14 dec','Bossar med fighting-animationer'],
  [586,'14 dec','Raid-instanser per party'],
  [585,'14 dec','RTC-ms på pingens plats'],
  [584,'14 dec','WebRTC i dungeon/grupp'],
  [583,'14 dec','Rogue-osynlighet och Vanish'],
  [582,'14 dec','GM/admin synligt för admin i live-vyn'],
  [581,'14 dec','Städade skärmtexter'],
  [580,'14 dec','Rogue med två dolkar'],
  [579,'14 dec','Interact-knappen dold i arena/combat'],
  [578,'14 dec','Mobilpose med telefonen'],
  [577,'14 dec','HUD-porträtt med nya spriten'],
  [576,'14 dec','Arena PvP och Kolosseum fixade'],
  [575,'14 dec','Eldklot lämnar brinnande mark'],
  [574,'14 dec','Spellanimationer syns för andra del 2'],
  [573,'14 dec','Spellanimationer syns för andra del 1'],
  [572,'14 dec','Städsteg: död kod bort'],
  [571,'14 dec','GM-panel'],
  [570,'14 dec','Mjukare kamera'],
  [569,'14 dec','Adaptiva partikeleffekter'],
  [568,'14 dec','Spatial hashing'],
  [567,'14 dec','Prestanda: mätning + object pooling'],
  [566,'14 dec','Arkan explosion omarbetad'],
  [565,'14 dec','Andedräkt i kyla + Isblock'],
  [564,'14 dec','Spawn på gångbar mark'],
  [563,'14 dec','Ockupationscirkel på kartorna'],
  [562,'14 dec','Ockupationsfix: ljud/blixt-loop borta'],
 ]},
{
 id:561,from:456,to:561,dates:'12–13 december 2026',title:'Demoninvasionen & den stora putsningen',
 intro:'Två intensiva dygn: demonerna invaderar världen, Paragon blev Mästarträd, båtarna fick bryggor och sällskap, chatten flyttade in i stående läge — och figuren, vapnen, frisyrerna och riddjuren har granskats vinkel för vinkel. Här är allt, version för version längst ner.',
 cats:[
  ['👹 Demoninvasion',[
   'Demoninvasion: varje heltimme öppnas en portal i en slumpmässig vildzon (aldrig Kronstad eller Lindbyn) i 30 minuter. Sex nya demoner med lila markrök — Avgrundshund, Valvets bödel, Själsslukare, Avgrundsspindel, Portalväktare och bossen Mal\'Zareth.',
   'Fäll 25 demoner tillsammans, oavsett grupp, så vaknar Mal\'Zareth med kedjor, rädsla, summons och enrage. Efteråt: stäng portalen själv med en 3 sekunders kanalisering.',
   'Alla aktiva spelare i den röda cirkeln får framsteg vid varje gemensam kill — max +1 per invasion, AFK räknas inte. Vid 25/25 väntar titeln Valvets beskyddare och demonhund-riddjuret.',
   'Misslyckas ni ockuperas zonen av demoner: lila himmel, svarta kristaller, korrumperade monster, +50 % XP. Befria zonen för dubbla belöningar och prestationen Befriaren.',
   'Invasionen syns nu på världskartan med pulserande röd zon, 👹 och nedräkning — och arean är nästan dubbelt så stor, demonerna sprids ut i stället för att stå på varandra.',
   'Nedräkning på både zonkartan och världskartan, och Mal\'Zareth står kvar med samma liv om du dör under invasionen.',
   'Invasionen är nerbalanserad efter speltest (Mal\'Zareth hade staplad skalning) och buggarna med dubbla bossar, tät dimma och fast bossliv är fixade.']],
  ['✨ Nytt',[
   'Mästarträdet ersätter Paragon: 1 poäng per nivå, nivå 60 = 60 poäng, samma grenar. Gamla poäng över taket återställs att fördela om, intjänade talangpoäng behålls.',
   'Gripen har fått nytt utseende: örn fram med krokig näbb och fjäderkrage, lejon bak, lagerdelade vingar med mörka spetsar, örnklor och röd sadelfilt med guldtrim.',
   'Demonhunden är ombyggd till en riktig demonvarg med galoppkänsla — svävfas, kroppsvåg och lila rök under tassarna. Ridormen och obsidianskorpionen är nya riddjursutseenden.',
   'Glödande runcirkel under dig och andra spelare, i klassens färg med roterande runor (försvinner när du simmar i djupt vatten).',
   'WebRTC-prototyp i arena 1v1 och duell: direktlänk mellan spelarna för lägre fördröjning, med Firebase som reserv. Ms-siffran i minimapen visar RTC-rundturen när direktlänken är öppen, annars Firebase-pingen — samma plats hela tiden.']],
  ['⚔️ Strid, sköldar & riddjur',[
   'Helig sköld skyddar dig och gruppmedlemmar nära dig i 6 sekunder. Gudomlig sköld ger full immunitet i 4 sekunder och rensar nu allt — DoTs, stuns och debuffs — och går att kasta även när du är stunnad.',
   'Sköldtexten säger alltid "Absorberat X" när skölden tar smällen, aldrig Immune. Riktig immunitet visar fortfarande Immune.',
   'Sikten för alla nio klasser: målmarkering och kast delar fiendeval, med markering för Hån, läkningar, kedjor och landningsplatser.',
   'Riddjur: du kan inte sitta upp i strid, och en träff som ryttare kan göra dig dazed — avramling och 50 % slow i 3 sekunder. Flygande riddjur kan inte dazas.',
   'Bossloot uppstramat: Legendary är sällsyntare, ryktesgear är Epic och legendariskt smide är borttaget.']],
  ['🎨 Figur, vapen & frisyrer',[
   'Gånganimationen uppstyrd i alla riktningar: armarna svingar, axlarna rullar, fötterna håller sig under kroppen med tån i färdriktningen — även rakt upp och rakt ned.',
   'Alla sju vapen (svärd, yxa, klubba, dolk, glaiv, båge, stav) har samma korrekta lagerordning som svärdet: bakom kroppen bakifrån, aldrig genom ansikte, mantel eller sköld — i gång och i primary attack.',
   'Alla fem frisyrer granskade: långt hår draperas över mantel och sköld bakifrån i ett sammanhängande fall, hästsvansen mindre styv, hjälmband per frisyr, botarnas mohikan och hästsvans syns ordentligt.',
   'Helhetsgranskning av figuren i 18 vinklar: ben och fötter syns under rustningskjolen, huva och stav fixade, bågen större, simning med kroppen vid ytan, sittande med korsade ben, NPC:er i samma proportioner som spelaren.',
   'Offline-spelare får röd/grå varningsstreck-silhuett som hugger figuren, med "· offline" efter namnet. Din egen gamla session dyker inte längre upp som en spökkopia bredvid dig.',
   'Transmog hos barberaren: bara unika utseenden ur hela samlingen, bläddra med pilar, spara allt på en gång — och nu även sköld som egen transmog-plats. Barberaren har samma stuk och ingen scroll.']],
  ['💬 Chatt i stående läge',[
   'Portrait-chatten är ombyggd: online-lista med gröna prickar, tryck på ett namn för att viska direkt, kanalflikar Alla/Klan/Grupp/Viska med oläst-prickar och tidsstämplar.',
   'Viska-fliken är nu trådar per person med senaste meddelandet, oläst-prick och snabbväxling mellan samtal.',
   'Reaktioner 👍❤️😂 på meddelanden och svarscitat i stående läge. Viskning ger ljud och vibration, och Tillbaka till spelet försöker helskärm och liggande läge.']],
  ['⛵ Båtar, kartor & minimap',[
   'Hamnbryggor vid alla båtstopp: plankor på pålar, lyktor, tunnor, rep och en förtöjd roddbåt.',
   'Tre båtar på samma rutt — Färjan, Skytteln och Måsungen — så det kommer en båt till varje hamn ungefär var tredje minut. Båtarna syns i realtid på världskartan, zonkartan och minimapen.',
   'Minimapen visar zonnamn i guld, ping, verklig tid och fps: PING · TID · FPS, med tiden störst.',
   'Världskartan visas fast i helvy igen (zoomen borttagen) och zonklick reser direkt. Editor- och adminverktyg syns bara i dev-läge.',
   'Enter World-knappen är större framför portalen och portalen syns mer. Skapa hjälte ryms på en skärm utan scroll, med tre karaktärsfält och radera-dialog.']],
  ['📱 Prestanda & nätverk',[
   'Mindre lagg mellan karaktärer: positioner skickas oftare och i smalare paket, och varje zon har nu ett eget rum så du bara tar emot trafik från din egen zon.',
   'Prestanda steg 4: osynliga spelare ritas inte längre, minimapen uppdateras smartare, bloom kostar hälften, figurer lättare på mobilkvalitet, minnesläckor tätade och världskartan regenereras inte längre i onödan.',
   'Ping-mätare i minimapen visar verklig rundtur i millisekunder.']],
  ['🐛 Buggfixar',[
   'Handkontroll-sikte som avbröts mitt i framen kraschade spelet (AIM-felet) — fixat.',
   'Armar och händer syntes genom skölden bakifrån — fixat i alla riktningar, till fots och till häst.',
   'Ridningen återställd till läget där galoppen satt, efter att benfixarna gjort den sämre.',
   'Namnplattan dubblerades vid ridning och offline-markeringen var en stor cirkel — båda fixade.']],
 ],
 vers:[
  [561,'13 dec','Invasion varje heltimme i 30 min, timers på kartorna, bossen kvar vid död + uppdateringslistan påfylld'],
  [560,'13 dec','Gripen snyggad, invasion på världskartan + större area'],
  [559,'13 dec','Alla frisyrer: korrekt lagerordning'],
  [558,'13 dec','Alla vapen med svärdets lagerordning, attack fixad'],
  [557,'13 dec','Svärdet bakom kroppen bakifrån'],
  [556,'13 dec','Fötterna i gång upp och ned uppstyrda'],
  [555,'13 dec','Gånganimation med sköld+vapen på ryggen'],
  [554,'13 dec','Ridningen återställd till galoppläget'],
  [553,'13 dec','Ridben bakifrån fixade'],
  [552,'13 dec','Ridben i profil fixade'],
  [551,'13 dec','Dubbel namnplatta + offline-silhuett fixade'],
  [550,'13 dec','Helhetsgranskning: figur och ridning i 18 vinklar'],
  [549,'13 dec','Ryttarens ben roterar med sadeln'],
  [548,'13 dec','Byxorna syns vid ridning från sidorna'],
  [547,'13 dec','Varningsstreck på offline-spelare'],
  [546,'13 dec','Offline-silhuett + demonhunden galopperar'],
  [545,'13 dec','Händer genom skölden fixade'],
  [544,'13 dec','Demonhunden: starkare galoppkänsla'],
  [543,'13 dec','Armar genom skölden + demonhundens löpcykel'],
  [542,'13 dec','Demonhunden: mjuka övergångar i 16 riktningar'],
  [541,'13 dec','Återställning av arm-overlay'],
  [540,'13 dec','Demonhunden ombyggd, armar/ryggutrustning fixade'],
  [539,'13 dec','Ryggsköld och arm-overlay'],
  [538,'13 dec','AIM-felet med handkontroll-sikte fixat'],
  [537,'13 dec','Transmog för sköld hos barberaren'],
  [536,'13 dec','Demoninvasion: en boss, dimma och bossliv fixade'],
  [535,'13 dec','GM-system för invasionsbelöningar'],
  [534,'13 dec','Prestanda: presence-parsning cachad'],
  [533,'13 dec','Demoninvasionen nerbalanserad + prestandaspikar'],
  [532,'13 dec','Prestanda: lättare figurer på mobil'],
  [531,'13 dec','Prestanda: culling, minimap och bloom'],
  [529,'13 dec','Demoninvasion: luckor täppta'],
  [528,'13 dec','Demoninvasionen: sex demoner och Mal\'Zareth'],
  [527,'13 dec','WebRTC-prototyp i arena och duell'],
  [526,'13 dec','Paragon bort — Mästarträdet kopplat till nivå'],
  [525,'13 dec','Demoninvasion del 1: portal och röda cirklar'],
  [524,'13 dec','Barberaren i samma stuk, ingen scroll'],
  [523,'13 dec','Ridormens tunga och skorpionsvans putsade'],
  [521,'13 dec','Ridormen slätare med ringar'],
  [519,'13 dec','Minimap: PING · TID · FPS'],
  [518,'13 dec','Skorpionsvansen flyttad bakåt'],
  [517,'13 dec','Obsidianskorpion som riddjur'],
  [516,'13 dec','Versionsnummer i minimapen'],
  [515,'13 dec','FPS i minimapen'],
  [514,'13 dec','Invasion i slumpmässig vildzon'],
  [513,'13 dec','Ridorm: sadel och ryttare justerade'],
  [512,'13 dec','Ridorm: buk, svans och skugga'],
  [511,'13 dec','Steg i djupled med fotlyft'],
  [510,'13 dec','Ridormsgrepp med båda armarna'],
  [509,'13 dec','Armpendling vid gång'],
  [507,'13 dec','Riddjursregler live: ingen mount i strid, dazed'],
  [506,'13 dec','Riddjur: dazed vid träff som ryttare'],
  [505,'13 dec','Stabil ridarm'],
  [504,'13 dec','Runcirkel under karaktären'],
  [503,'13 dec','Ridvapnet vinklat nedåt-bakåt'],
  [502,'13 dec','Ridorm ersätter hästen grafiskt'],
  [501,'13 dec','Häst och krigshäst med ledade ben'],
  [500,'13 dec','Zoom på världskartan borttagen'],
  [499,'13 dec','Ping bredvid tiden i minimapen'],
  [498,'13 dec','Ping-mätare i millisekunder'],
  [497,'13 dec','Synk: rum per zon, 33 ms nära'],
  [496,'13 dec','Platefamiljer per klass'],
  [495,'12 dec','Transmog-panelen: unika utseenden, spara allt'],
  [494,'12 dec','Mindre lagg mellan karaktärer'],
  [493,'12 dec','Equipment passform justerad'],
  [492,'12 dec','Bossloot uppstramat'],
  [491,'12 dec','Ryggutrustningens rotation korrigerad'],
  [490,'12 dec','Gudomlig sköld rensar allt'],
  [489,'12 dec','Sköldtext: alltid Absorberat X'],
  [488,'12 dec','Svärdsoverlay i idle'],
  [487,'12 dec','Gryningshjälmens grafik'],
  [486,'12 dec','Gryningshjälm för paladin'],
  [485,'12 dec','Svärdsvinkel i spelrenderaren'],
  [484,'12 dec','Portrait-chatt: viska-trådar per person'],
  [483,'12 dec','Portrait-chatt: online på en rad'],
  [480,'12 dec','Portrait-chatt: online-lista med sök'],
  [479,'12 dec','Återställning av animations-rollback'],
  [478,'12 dec','Portrait-chatt: reaktioner och svarscitat'],
  [477,'12 dec','Portrait-chatt: oläst-ljud och tillbaka-knapp'],
  [476,'12 dec','Portrait-chatt: online-lista och kanalflikar'],
  [475,'12 dec','Minimap: verklig tid'],
  [474,'12 dec','Minimap: klockslag i runskrift'],
  [473,'12 dec','Primary attack V3'],
  [472,'12 dec','Minimap: zonnamn och dygnstid'],
  [471,'12 dec','Primary attack V2'],
  [470,'12 dec','Båtarna på zonkartan'],
  [469,'12 dec','Tre båtar, båt på minimapen'],
  [468,'12 dec','Editor/admin bara i dev-läge'],
  [467,'12 dec','Ny gemensam 360°-hjältemodell'],
  [466,'12 dec','Enter World större, portalen syns mer'],
  [465,'12 dec','Enter World-knapp'],
  [464,'12 dec','Gång, vatten och block'],
  [463,'12 dec','Zoom på världskartan'],
  [462,'12 dec','Båtarna i realtid på världskartan'],
  [461,'12 dec','Hamnbryggor vid båtstoppen'],
  [460,'12 dec','Helig sköld för gruppen'],
  [459,'12 dec','Skapa hjälte: Detaljer-raden bort'],
  [458,'12 dec','Skapa hjälte på en skärm'],
  [457,'12 dec','Login: tre karaktärsfält + radera-dialog'],
  [456,'12 dec','Sikten för alla nio klasser'],
 ]},
{
 id:455,from:143,to:455,dates:'6–12 december 2026',title:'Veckans patch',
 intro:'En hel vecka av Mörkervalv i en patch: en ny startby att växa upp i, en oändlig arena, klaner med unika namn och en loginsida värd en saga. Här är det viktigaste — version för version längst ner.',
 cats:[
  ['✨ Nytt',[
   'Lindbyn — ny startzon nivå 1–20: mysig skogsby i golden hour med 8 hus att gå in i, folk som känner varandra, höns, katt och småprat vid brunnen.',
   '21 quest i Lindbyn: hitta Plupp, driv bort vargarna, lös mysteriet i den övergivna stugan och försvara byn i Vargarnas natt — belöningen är Lindbyns väktarmantel.',
   'Introfilm för nya hjältar: soluppgång över Lindbyn, berättarröst och dialogscener med byborna.',
   'PvE-arena: oändlig stege med allt starkare motståndare, valruta efter varje match och guld per seger. Hur högt når du?',
   'Världskarta: se hela världen, Lindbyn sydväst om Kronstad, res med waypoint.',
   'Skademätare (K): skada, läkning och hot — bottarna syns också i mätaren.']],
  ['🏰 Värld & zoner',[
   'Lindbyn på världskartan med portal till Kronstad och tillbaka.',
   'Zonerna flyter ihop: vatten och mark stämmer vid gränserna, världen laddas runt dig för att spara data.',
   'Färjor på fasta rutter mellan zonerna — båten stannar vid varje zons centrum.',
   'Kronstad i varmare dagsljus med solstrimmor, fler färger och gryning i lore-filmen.',
   'Lore-cinematicen upputsad: rikare scener, melodi per scen, Nidhögg flyger genom bilden i takt med vinden.']],
  ['⚔️ Strid & balans',[
   'Arenabottar på Svår är mycket tuffare och smartare: de sparar burst och CC till rätt ögonblick, helar sig och siktar framför dig. Max 5 spells, precis som du.',
   'Nya stridseffekter: stenstaty, gyllene bubbla, gift, blödning, is och lila kontur för tystnad. Helig sköld ombalanserad.',
   'Siktade förmågor kräver skicklighet — sikta med markmål eller kona, tom punkt är en miss. Projektiler har raka sikten och träffmarkering.',
   'Tankar håller aggro: nya monster går först på tanken, healer kan heala i fred. Priest nerfad lite, paladin kan vara healerbot.',
   'Botar i gruppen syns i skademätaren och helar inte längre åt fel håll i statistiken.']],
  ['👥 Klaner & socialt',[
   'Guild heter nu Klan överallt — klanhall, klankrig, klanbank och klanledare.',
   'Unika namn: klannamn och spelarnamn kan inte längre krocka. Dubbletter tvingas byta eller får ett nummer efter namnet.',
   'Viskningar: /viska Namn och /r för att svara, notis på mobilen när du är urtabbad, och "skriver..."-indikator när någon viskar till just dig.',
   'Chatt i stående läge med vrid-symbol, topplistor i kategorier (Raid, Arena, Spelare) som bläddras med pilar i stället för scroll.',
   'Namnskylten sitter lägre, närmare huvudet — utan klan åker namnet ner mot hp-baren.']],
  ['🎨 Grafik & UI',[
   'Ny loginsida: levande portal med fladdrande facklor och blinkande ögon, sagolik MÖRKERVALV-titel med horn och demonsvans, runskrift med glow.',
   '"Logga in som <hjälte>" framför portalen är tydligaste knappen när du redan har en hjälte. + Ny hjälte och Logga ut i hörnen.',
   'Hjältekort med klassikon, nivå-badge och var hjälten befinner sig.',
   'Baskaraktären har ny figur med löpcykel, mantel, sköldgrepp och poser för chatt, karta och avsked.',
   'Spelet är nu helt 2D — 3D är borttaget så allt flyter bättre på mobilen.']],
  ['📱 Mobil & kontroll',[
   'Egen interaktionsknapp ovanför attack (fiska, prata, handla) — attacken förblir alltid attack. Mellanslag på PC, pil upp på kontrollen.',
   'Interaktionsknappen och quest-trackern döljs när en panel är öppen, så inget skymmer handlaren.',
   'Handkontroll: ny standard, sikta med höger spak, X/Mellanslag fortsätter i arenan, ○/Esc avslutar.',
   'Dödsrapporten går att kryssa ner, questfönstret stängs med ✕, tryck utanför, Esc eller ○.']],
  ['🐛 Buggfixar',[
   'Avskedsanimationen kraschade spelet om den som loggade ut bar hjälm — fixat, bilden zoomar inte längre sönder.',
   'Frusen skärm efter kartan på iPhone fixad, arenanivån tappas inte längre vid omstart.',
   'Fuskskydd: dueller kräver egen utmaning, rating bara för observerad död, handel med nonce och guldtak.',
   'Fiska vart som helst där det finns vatten, flötet och konan beter sig som de ska.']],
 ],
 vers:[
  [455,'12 dec','Uppdateringar-fliken: veckans patch samlad på ett ställe'],
  [454,'12 dec','Loginsidans undertext som glödande runskrift'],
  [453,'12 dec','"Logga in som"-knapp + Så spelar du-modal'],
  [452,'12 dec','Spela-knappen framför portalen, ingen play-ikon'],
  [451,'12 dec','Sikten för projektiler och förmågor'],
  [450,'12 dec','Interaktionsknapp döljs över paneler, login utan stående-tvång'],
  [449,'12 dec','Klan i stället för guild, unika namn, lägre namnskylt'],
  [448,'12 dec','Ny sagolik titel på loginsidan'],
  [447,'12 dec','Helig sköld varannan minut'],
  [446,'12 dec','Loginsidan finslipad: levande portal, Spela tydligast'],
  [444,'12 dec','Lindbyn polish: levande by med skyltar, höns och småprat'],
  [443,'12 dec','Helig sköld och skadevisning'],
  [442,'12 dec','Mörkgrönt gift'],
  [441,'12 dec','Stridseffekter och dynamiska sköldar'],
  [440,'12 dec','Stridseffekter: staty, bubbla, gift, blödning, is'],
  [439,'12 dec','Lindbyn steg 3: introfilm + dialogscener'],
  [438,'11 dec','Lindbyn steg 2: questkedja 1–20'],
  [437,'11 dec','Lindbyn på världskartan'],
  [435,'11 dec','Lindbyn: hus i olika storlekar, 3x bredare vägar'],
  [433,'11 dec','Lindbyn: sagohus + golden hour, ingen dimma inomhus'],
  [432,'11 dec','Lindbyn steg 1: ny startzon'],
  [431,'11 dec','Attack förblir attack'],
  [430,'11 dec','Egen interaktionsknapp ovanför attack'],
  [429,'11 dec','Skriver-indikator bara vid viskning till dig'],
  [425,'11 dec','Hjälmen i avskedet ritas på riktigt (kraschfix)'],
  [418,'11 dec','Viskningsnotis bara urtabbad'],
  [415,'11 dec','Snabbkommando /viska och /r'],
  [414,'11 dec','Viskningsaviseringar på mobilen'],
  [413,'11 dec','Vrid-symbol i stående chatt'],
  [408,'11 dec','Nidhögg flyger genom bilden i lore-filmen'],
  [407,'11 dec','Topplistan bläddras med pilar'],
  [404,'11 dec','Raidtopplistan som boss-karusell'],
  [399,'11 dec','Tränings- och läkdockan borttagna ur Kronstad'],
  [396,'11 dec','Topplista i kategorier: Raid, Arena, Spelare'],
  [394,'11 dec','Lore-cinematicen upputsad'],
  [393,'11 dec','Arenabottarna begränsas till 5 spells'],
  [391,'11 dec','Arenanivån tappas inte vid omstart'],
  [387,'11 dec','PvE-arena: tidsgräns, regler, ny skalning'],
  [384,'11 dec','PvE-arena: oändlig stege'],
  [383,'11 dec','Frusen skärm efter kartan fixad'],
  [382,'11 dec','Smartare arenabot på Svår'],
  [379,'11 dec','Botarna i skademätaren'],
  [378,'11 dec','Priest-nerf, paladin som healerbot'],
  [377,'11 dec','Världskartan'],
  [365,'11 dec','Server-skydd i klienten: identitet och raid-lås'],
  [363,'11 dec','Fuskskydd i klienten'],
  [360,'11 dec','Trasiga saker lagade: slagfält, Nära-chatt, bossar'],
 ]}];
const updSeen=()=>{try{return Number(localStorage.getItem('mv_upd_seen'))||0}catch(e){return 0}};
const updNew=()=>UPD_PATCHES.length&&updSeen()<UPD_PATCHES[0].id;
function updBadge(){const b=document.querySelector('#bMenu');if(!b)return;
 let d=b.querySelector('.updDot');
 if(updNew()){if(!d){d=document.createElement('span');d.className='updDot';d.textContent='NYTT';
   d.style.cssText='position:absolute;top:-7px;right:-9px;background:#c0392b;color:#fff;font:800 8px/1.5 sans-serif;padding:0 5px;border-radius:8px;pointer-events:none;box-shadow:0 1px 4px #000a';
   if(getComputedStyle(b).position==='static')b.style.position='relative';b.append(d)}}
 else if(d)d.remove()}
PANELS.updates=T2=>{T2.textContent='Uppdateringar';
 try{localStorage.setItem('mv_upd_seen',String(UPD_PATCHES[0].id))}catch(e){}
 setTimeout(updBadge,50);
 for(const p of UPD_PATCHES){
  pnlB.append(el('div',{style:'text-align:center;margin:2px 0 4px'},
   el('div',{textContent:'📜 '+p.title+' · v'+p.from+'–v'+p.to,style:'font:700 19px Cinzel,serif;color:#ffd97a;text-shadow:0 0 12px #ff9a2e66'}),
   el('div',{textContent:p.dates,style:'font-size:12px;color:#cbbaa0;letter-spacing:.12em;text-transform:uppercase'})));
  pnlB.append(Pp(p.intro,''));
  for(const [cat,pts] of p.cats){pnlB.append(H3(cat));
   const ul=el('ul',{style:'margin:2px 0 10px;padding-left:20px'});
   for(const t of pts)ul.append(el('li',{textContent:t,style:'margin:3px 0;font-size:14px;line-height:1.45'}));
   pnlB.append(ul)}
  const det=el('details',{style:'margin-top:6px'});
  det.append(el('summary',{textContent:'Alla versioner i patchen ('+p.vers.length+' st) — tryck för att fälla ut',
   style:'cursor:pointer;color:#ffd97a;font-weight:700;padding:8px 2px'}));
  for(const [v,d,t] of p.vers)det.append(LI('v'+v+' · '+t,d,''));
  pnlB.append(det);
  pnlB.append(Pp('Tack för att du spelar Mörkervalv! Nästa patch samlar nästa veckas uppdateringar här.','small'))}};
const _menyUpd=PANELS.meny;
PANELS.meny=T2=>{_menyUpd(T2);
 const b=el('button',{type:'button',className:'btn',style:'min-height:56px;width:100%',
  textContent:'📰 Uppdateringar'+(updNew()?'  •  NYTT':'')});
 if(updNew())b.style.borderColor='#c0392b';
 b.onclick=()=>openPnl('updates');
 pnlB.append(H3('Nyheter'),b)};
updBadge();setInterval(updBadge,4000);
window.__updates={UPD_PATCHES,updNew};
}catch(e){try{console.error('updates',e)}catch(_){}}})();

/* v461 · Hamnbryggor vid båtstoppen (Robin: bryggor där båten stannar, längs
   strandkanten). BÅTLOGIKEN ÄR ORÖRD: rutter/tider/boatAt/BOAT_ROUTES ändras
   inte — bara visuell bryggdekor vid de befintliga stoppen (Zn.docks från
   boatCarve, dvs. ben med dw>0 i BOAT_ROUTES). Bryggan läggs längs stranden
   på den sida av stoppet som terrängen passar bäst, med plankor på pålar,
   repstaket med öppning mot båten, lyktor, tunnor, skylt med zonnamn och en
   liten roddbåt. Däckrutor som var vatten görs torra (M=0) så man kan stå
   på bryggan utan att simma; kanalen/båtens väg blockeras inte. */
(function(){
 const PIER_LEN=7.5*T,PIER_WID=1.55*T;
 function pierStops(){const out=[],seen=new Set();
  try{for(const R of BOAT_ROUTES)for(const l of R.legs){if(!l.dw)continue;
   const k=l.z+'|'+l.pts[0][0]+','+l.pts[0][1];if(seen.has(k))continue;seen.add(k);
   out.push({z:l.z,x:(l.pts[0][0]+.5)*T,y:(l.pts[0][1]+.5)*T})}}catch(e){}
  return out}
 function pierGeom(Zn,stop){
  const N=Zn.N,M=Zn.M;let best=null;
  for(const [sx,sy] of [[0,-1],[1,0],[0,1],[-1,0]])for(const dist of [1.9,2.2,2.5,2.8]){
   const cx=stop.x+sx*dist*T,cy=stop.y+sy*dist*T,ax=sy!==0?1:0,ay=sx!==0?1:0;
   let water=0,floor=0,wall=0,tot=0;
   for(let u=-PIER_LEN/2;u<=PIER_LEN/2;u+=T/2)for(let v=-PIER_WID/2;v<=PIER_WID/2;v+=T/2){
    const px=cx+ax*u+sx*v,py=cy+ay*u+sy*v,tx=Math.floor(px/T),ty=Math.floor(py/T);
    if(tx<1||ty<1||tx>=N-1||ty>=N-1){wall++;tot++;continue}
    const m=M[ty*N+tx];tot++;if(m===3)water++;else if(m===0)floor++;else wall++}
   let score=-Math.abs(water/tot-.45)*3-wall/tot*6;
   const busy=[...(Zn.portals||[]),...(Zn.st||[]),...(Zn.wps||[]),...(Zn.npcs||[])];
   for(const o of busy){const du=(o.x-cx)*ax+(o.y-cy)*ay,dv=(o.x-cx)*sx+(o.y-cy)*sy;
    if(Math.abs(du)<PIER_LEN/2&&Math.abs(dv)<PIER_WID/2+18)score-=2.5}
   if(sy===-1)score+=.15; /* norra stranden föredras vid lika */
   if(!best||score>best.score)best={score,x:cx,y:cy,sx,sy,ax,ay}}
  return best}
 function pierSetup(Zn){
  if(!Zn||!Zn.M||Zn.__pier461)return;Zn.__pier461=1;
  const stops=pierStops().filter(s=>s.z===Zn.z);if(!stops.length||!Zn.docks)return;
  for(const d of Zn.docks){
   const stop=stops.reduce((a,s)=>Math.hypot(s.x-d.x,s.y-d.y)<Math.hypot(a.x-d.x,a.y-d.y)?s:a,stops[0]);
   const gm=pierGeom(Zn,stop);if(!gm)continue;
   const name=ZN[Zn.z]||Zn.z;
   d.pier={x:gm.x,y:gm.y,ax:gm.ax,ay:gm.ay,wx:-gm.sx,wy:-gm.sy,len:PIER_LEN,wid:PIER_WID,name};
   d.x=gm.x;d.y=gm.y;
   /* torrt däck: vattenrutor under bryggan blir gångbara plankor */
   const N=Zn.N;
   for(let ty=1;ty<N-1;ty++)for(let tx=1;tx<N-1;tx++){
    const px=(tx+.5)*T-gm.x,py=(ty+.5)*T-gm.y;
    const du=px*gm.ax+py*gm.ay,dv=px*gm.sx+py*gm.sy;
    if(Math.abs(du)<=PIER_LEN/2&&Math.abs(dv)<=PIER_WID/2&&Zn.M[ty*N+tx]===3)Zn.M[ty*N+tx]=0}
   /* rensa dekor/facklor som hamnat på däcket */
   const onDeck=o=>{const du=(o.x-gm.x)*gm.ax+(o.y-gm.y)*gm.ay,dv=(o.x-gm.x)*gm.sx+(o.y-gm.y)*gm.sy;
    return Math.abs(du)<PIER_LEN/2+8&&Math.abs(dv)<PIER_WID/2+8};
   if(Array.isArray(Zn.decor))Zn.decor=Zn.decor.filter(o=>!onDeck(o));
   if(Array.isArray(Zn.torches))Zn.torches=Zn.torches.filter(o=>o.ze||!onDeck(o));
   if(d.lb){Zn.labels=Zn.labels.filter(l=>l!==d.lb);d.lb=null} /* skylten på bryggan räcker */
  }}
 {const _pgPier=postGen;postGen=function(Zn){const r=_pgPier.apply(this,arguments);
   try{pierSetup(r&&r.M?r:Zn)}catch(e){}return r}}
 function pierLantern(x,y,tm,ph){const fl=.85+Math.sin(tm*7+ph)*.15;
  const gr=g.createRadialGradient(x,y-30,2,x,y-30,44*fl);
  gr.addColorStop(0,'rgba(255,190,90,.5)');gr.addColorStop(1,'rgba(255,160,60,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y-30,44*fl,0,7);g.fill();
  g.fillStyle='#3a2a1a';g.fillRect(x-2,y-30,4,32);
  g.fillStyle='#2a1c10';g.fillRect(x-7,y-42,14,15);
  g.fillStyle='#ffcf7a';g.fillRect(x-4.5,y-39.5,9,10);
  g.fillStyle='#4a3018';g.beginPath();g.moveTo(x-9,y-42);g.lineTo(x+9,y-42);g.lineTo(x,y-50);g.closePath();g.fill()}
 function pierBarrel(x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+3,13*s,5*s,0,0,7);g.fill();
  g.fillStyle='#7a5230';g.beginPath();g.ellipse(x,y-9*s,11*s,12*s,0,0,7);g.fill();
  g.fillStyle='#8f6238';g.beginPath();g.ellipse(x,y-19*s,9*s,4*s,0,0,7);g.fill();
  g.strokeStyle='#4a3018';g.lineWidth=2;
  for(const dy of [-16,-9,-2]){g.beginPath();g.ellipse(x,y+dy*s,11*s,4.5*s,0,0,Math.PI);g.stroke()}}
 function pierCrate(x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+3,15*s,5*s,0,0,7);g.fill();
  g.fillStyle='#8a653c';g.fillRect(x-14*s,y-24*s,28*s,24*s);
  g.strokeStyle='#5a3d20';g.lineWidth=2;g.strokeRect(x-14*s,y-24*s,28*s,24*s);
  g.beginPath();g.moveTo(x-14*s,y-24*s);g.lineTo(x+14*s,y);g.moveTo(x+14*s,y-24*s);g.lineTo(x-14*s,y);g.stroke()}
 if(typeof drawDock==='function'){
  const _drawDockOld=drawDock;
  drawDock=function(d,tm){
   const p=d&&d.pier;if(!p)return _drawDockOld(d,tm);
   const L=p.len,W=p.wid,ang=Math.atan2(p.wx,-p.wy);
   g.save();g.translate(p.x,p.y);g.rotate(ang);
   /* skugga i vattnet + pålar */
   g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.roundRect(-L/2+6,-W/2+14,L,W,12);g.fill();
   for(let x=-L/2+22;x<L/2;x+=54)for(const y of [W/2-4,-W/2+10]){
    g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(x,y+9,11,4.5,0,0,7);g.fill();
    g.fillStyle='#4a3018';g.beginPath();g.arc(x,y+6,7,0,7);g.fill();
    g.fillStyle='#6b4a2a';g.beginPath();g.arc(x,y+4,6,0,7);g.fill()}
   /* landgång mot båten (mitten) */
   g.fillStyle='#8a653c';g.beginPath();g.roundRect(-23,W/2-4,46,44,5);g.fill();
   g.strokeStyle='#5a3d20';g.lineWidth=2;
   for(let y=W/2+6;y<W/2+38;y+=11){g.beginPath();g.moveTo(-23,y);g.lineTo(23,y);g.stroke()}
   /* däck: plankor tvärs över */
   g.fillStyle='#7a5a34';g.beginPath();g.roundRect(-L/2,-W/2,L,W,10);g.fill();
   for(let x=-L/2,i=0;x<L/2;x+=26,i++){g.fillStyle=i%2?'rgba(255,220,170,.07)':'rgba(40,22,8,.10)';
    g.fillRect(x,-W/2+3,13,W-6)}
   g.strokeStyle='rgba(58,38,18,.65)';g.lineWidth=1.6;
   for(let x=-L/2+26;x<L/2;x+=26){g.beginPath();g.moveTo(x,-W/2+3);g.lineTo(x,W/2-3);g.stroke()}
   g.strokeStyle='#4a3018';g.lineWidth=5;
   g.beginPath();g.moveTo(-L/2+4,-W/2+4);g.lineTo(L/2-4,-W/2+4);g.stroke();
   g.beginPath();g.moveTo(-L/2+4,W/2-4);g.lineTo(L/2-4,W/2-4);g.stroke();
   g.fillStyle='rgba(30,18,8,.8)';
   for(let x=-L/2+20;x<L/2;x+=52)for(const y of [-W/2+11,W/2-11]){g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}
   /* repstaket längs vattenkanten, öppning i mitten mot båten */
   const posts=[];for(let x=-L/2+16;x<=L/2-10;x+=72)posts.push(x);
   g.strokeStyle='#c9a86a';g.lineWidth=2.4;
   for(let i=0;i<posts.length-1;i++){const x0=posts[i],x1=posts[i+1];
    if(x0<-52&&x1>52)continue;
    g.beginPath();g.moveTo(x0,W/2-8-24);g.quadraticCurveTo((x0+x1)/2,W/2-8-15,x1,W/2-8-24);g.stroke()}
   for(const x of posts){g.fillStyle='#4a3018';g.fillRect(x-3,W/2-8-27,6,29);
    g.fillStyle='#6b4a2a';g.beginPath();g.arc(x,W/2-8-27,4.5,0,7);g.fill()}
   /* repupprullning + nät på däcket */
   g.strokeStyle='#b3925a';g.lineWidth=3;
   for(const r of [13,9,5]){g.beginPath();g.ellipse(-L/2+64,W/2-24,r,r*.55,0,0,7);g.stroke()}
   g.strokeStyle='rgba(190,170,130,.55)';g.lineWidth=1.2;
   for(let i=0;i<5;i++){g.beginPath();g.moveTo(L/2-118+i*13,-W/2+8);g.lineTo(L/2-104+i*13,W/2-26);g.stroke();
    g.beginPath();g.moveTo(L/2-118+i*13,W/2-26);g.lineTo(L/2-104+i*13,-W/2+8);g.stroke()}
   g.restore();
   /* tunnor/lådor + lyktor (världskoordinater, upprätt) */
   const at=(u,v)=>({x:p.x+p.ax*u-p.wx*v,y:p.y+p.ay*u-p.wy*v});
   let q=at(L/2-42,W/2-20);pierBarrel(q.x,q.y,1);q=at(L/2-70,W/2-14);pierBarrel(q.x,q.y,.8);
   q=at(L/2-108,W/2-18);pierCrate(q.x,q.y,1);
   q=at(-L/2+18,W/2-14);pierLantern(q.x,q.y,tm,p.x);
   q=at(L/2-18,W/2-14);pierLantern(q.x,q.y,tm,p.y);
   /* liten roddbåt förtöjd vid bryggänden */
   const rb=at(L/2-58,-(W/2+36)),bob=Math.sin(tm*1.7+p.x)*2.5;
   g.save();g.translate(rb.x,rb.y+bob);g.rotate(Math.atan2(p.ay,p.ax)+.16*Math.sin(tm*.9));
   g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(0,5,52,15,0,0,7);g.fill();
   g.fillStyle='#5a3d24';g.beginPath();g.moveTo(-46,0);g.quadraticCurveTo(-20,-17,22,-15);g.lineTo(46,0);
   g.quadraticCurveTo(22,15,-20,17);g.quadraticCurveTo(-38,10,-46,0);g.fill();
   g.fillStyle='#7a5a34';g.beginPath();g.moveTo(-40,0);g.quadraticCurveTo(-16,-12,20,-11);g.lineTo(39,0);
   g.quadraticCurveTo(20,11,-16,12);g.quadraticCurveTo(-32,7,-40,0);g.fill();
   g.fillStyle='#8a6a44';g.fillRect(-16,-11,8,22);g.fillRect(10,-10,8,20);
   g.strokeStyle='#3a2412';g.lineWidth=2.4;g.beginPath();g.moveTo(-46,0);
   g.quadraticCurveTo(-20,-17,22,-15);g.lineTo(46,0);g.quadraticCurveTo(22,15,-20,17);
   g.quadraticCurveTo(-38,10,-46,0);g.stroke();g.restore();
   /* skylt med zonnamn vid landänden */
   const sp=at(-L/2+46,W/2-16);
   g.fillStyle='#3a2a1a';g.fillRect(sp.x-3,sp.y-58,6,60);
   g.font='800 16px Cinzel,serif';const txt='⚓ '+p.name,tw=g.measureText(txt).width+30;
   g.fillStyle='#5a3d20';g.beginPath();g.roundRect(sp.x-tw/2,sp.y-92,tw,34,7);g.fill();
   g.strokeStyle='#d9a441';g.lineWidth=2;g.beginPath();g.roundRect(sp.x-tw/2,sp.y-92,tw,34,7);g.stroke();
   g.fillStyle='#ffe9b0';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,sp.x,sp.y-74);
   g.textBaseline='alphabetic';
  }}
 window.__pier={stops:pierStops,setup:pierSetup};
})();

/* ================= Båtarna i realtid på världskartan (Robin 2026-12-12) =================
   Färjan + Skytteln syns som båtikoner med namn på världskartan och rör sig
   längs sina rutter medan kartan är öppen (omritning 2 ggr/sekund, timern
   städar sig själv när kartan stängs). Positionen läses från boatAt/boatNow
   och mappas med wmFromWorld — båtlogik, rutter och tider är helt orörda. */
(function(){
 if(typeof drawWorldMap2!=='function'||typeof boatAt!=='function')return;
 const boatMapPos=(t,bi)=>{const s=boatAt(t,bi);if(!s||typeof WGP==='undefined'||!WGP[s.z])return null;
  const [px,py]=wmFromWorld(s.z,s.x,s.y);return{px,py,z:s.z,dwell:!!s.dwell,n:(BOAT_ROUTES[bi]||{}).n||'Båt'}};
 const drawBoats=(x,Wd,Hd)=>{const t=(typeof boatNow==='function')?boatNow():Date.now();
  x.save();
  /* streckade ruttlinjer längs kanalerna */
  BOAT_ROUTES.forEach((R,bi)=>{if(bi>0&&R.legs===BOAT_ROUTES[0].legs)return; /* v469: gemensam rutt ritas en gång */
   x.strokeStyle=bi?'rgba(42,90,106,.75)':'rgba(90,55,20,.7)';
   x.lineWidth=2.5;x.setLineDash([7,6]);x.lineCap='round';
   for(const l of R.legs){if(!WGP[l.z])continue;x.beginPath();
    l.pts.forEach((p,i)=>{const [px,py]=wmFromWorld(l.z,(p[0]+.5)*T,(p[1]+.5)*T);
     i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
   x.setLineDash([])});
  /* båtarna just nu */
  BOAT_ROUTES.forEach((R,bi)=>{const b=boatMapPos(t,bi);if(!b)return;
   const pulse=1+.12*Math.sin(performance.now()/280+bi*2);
   x.beginPath();x.arc(b.px,b.py,17*pulse,0,7);
   x.fillStyle='rgba(42,90,106,.35)';x.fill();
   x.beginPath();x.arc(b.px,b.py,14,0,7);
   x.fillStyle='#fdf6e0';x.fill();x.strokeStyle=['#b8860b','#2a8a9a','#d05a8a'][bi]||'#5a3a1a';x.lineWidth=2.5;x.stroke();
   x.font='17px sans-serif';x.textAlign='center';x.textBaseline='middle';
   x.fillText(b.dwell?'⚓':'⛵',b.px,b.py+1);
   x.textBaseline='alphabetic';
   const label=b.n+(b.dwell?' · i hamn':'');
   x.font='800 13px sans-serif';const tw=x.measureText(label).width+16;
   const ly=b.py-34<8?b.py+22:b.py-34;
   x.fillStyle='rgba(20,12,6,.88)';x.beginPath();x.roundRect(b.px-tw/2,ly,tw,20,10);x.fill();
   x.strokeStyle='#d9a441';x.lineWidth=1.5;x.stroke();
   x.fillStyle='#ffe9b0';x.fillText(label,b.px,ly+14)});
  x.restore()};
 const _dwm=drawWorldMap2;
 drawWorldMap2=function(x,Wd,Hd){_dwm.apply(this,arguments);
  try{drawBoats(x,Wd,Hd)}catch(e){}};
 /* levande karta: rita om medan världskartan är öppen, städa timern efteråt */
 let boatMapTimer=null;
 const _pmap=PANELS.map;
 PANELS.map=function(T2){_pmap.apply(this,arguments);
  try{
   if(boatMapTimer){clearInterval(boatMapTimer);boatMapTimer=null}
   if(typeof mapTab==='undefined'||mapTab!=='varld')return;
   const c=pnlB.querySelector('canvas');if(!c)return;
   boatMapTimer=setInterval(()=>{
    if(!document.contains(c)||pnlK!=='map'||mapTab!=='varld'||
       (typeof pnl!=='undefined'&&pnl.hidden)){
     clearInterval(boatMapTimer);boatMapTimer=null;return}
    try{drawWorldMap2(c.getContext('2d'),c.width,c.height)}catch(e){}
   },500);
  }catch(e){}};
 window.__boatMap={pos:t=>BOAT_ROUTES.map((R,bi)=>boatMapPos(t||((typeof boatNow==='function')?boatNow():Date.now()),bi)),
  timer:()=>!!boatMapTimer};
})();

/* Zoom på världskartan borttagen (Robin 2026-12-13 00:29): kartan visas
   fast i full vy, zonklick reser direkt. Båtikoner/Lindbyn kvar. */
/* Editorn bara i dev-läge, GM/admin fram för admin (Robin 2026-12-12 steg 1,
   ändrat 2026-12-14: "Låt gm inte behövs vars på ?dev=1"):
   kartbyggaren (#bGm/#gm), "Avsluta test" (#testEnd) och zonredigeringen
   döljs i vanlig live-vy och visas bara med ?dev=1 eller i test.html.
   Adminverktygen (GM-panel, GM Island, Botar, GM-testläge, Admin,
   Felrapporter, förråd) syns däremot för behörig admin även i live-vyn —
   admin-kravet (canGM/isAdmin) är grinden, inte dev-parametern.
   Icke-admin ser fortfarande ingenting av det. DOM/ID:n orörda. */
(()=>{try{
 const DEV=/[?&]dev=1\b/.test(location.search)||/test\.html$/.test(location.pathname);
 window.__mvDev=DEV;
 if(DEV)return;
 const adm=()=>typeof isAdmin==='function'&&isAdmin();
 const st=document.createElement('style');
 st.textContent='#bGm,#gm,#testEnd{display:none!important}';
 document.head.appendChild(st);
 const ED=['Öppna kartbyggaren','Redigera zon'];
 const ADM=['GM Island','Botar','Admin…'];
 const norm=t=>(t||'').replace(/[^\p{L}…]/gu,'').trim();
 const hide=()=>{for(const id of['bGm','gm','testEnd']){const e=document.getElementById(id);if(e&&!e.hidden)e.hidden=true}
  const isA=adm();
  document.querySelectorAll('#pnlB button').forEach(b=>{const t=norm(b.textContent);
   if(ED.some(x=>t===norm(x)))b.style.display='none';
   else if(ADM.some(x=>t===norm(x)))b.style.display=isA?'':'none'});
  document.querySelectorAll('#pnlB h3,#pnlB .h3').forEach(h=>{if((h.textContent||'').trim()==='GM-testläge'){h.style.display=isA?'':'none';
   if(h.nextElementSibling)h.nextElementSibling.style.display=isA?'':'none'}});
  document.querySelectorAll('#pnlB p').forEach(p=>{if(/^Admin:/.test((p.textContent||'').trim()))p.style.display=isA?'':'none'})};
 hide();setInterval(hide,500);
 try{new MutationObserver(()=>hide()).observe(document.getElementById('pnlB'),{childList:true,subtree:true})}catch(e){}
 const devMsg=()=>{try{msg('Editorn finns bara i dev-läge (?dev=1)')}catch(e){}};
 if(typeof gmOpen==='function'){gmOpen=function(){devMsg()}}
 if(typeof zeToggle==='function'){const _ze=zeToggle;zeToggle=function(on){if(on){devMsg();return}return _ze(on)}}
 if(typeof openPnl==='function'){const _op=openPnl;openPnl=function(k){
  if((k==='adm'||k==='gmbot'||k==='errs'||String(k).startsWith('gmv_'))&&!adm())return;
  return _op.apply(this,arguments)}}
}catch(e){}})();

/* ================= Båtarna på zonkartan (Robin 2026-12-12 19:40) =================
   Båtar som är i nuvarande zon syns på KARTA-panelens Zon-flik med ikon
   ⛵/⚓ (i hamn), båtens färgring och namn, uppdaterat i realtid medan
   kartan är öppen (samma mönster som världskartan v462, timern städar
   sig själv). Positionen läses från boatAt/boatNow — båtlogik, rutter
   och tider är helt orörda. Zonkartan ritas en gång av panelen; vi
   sparar en kopia av den färdiga kartan och ritar båtarna ovanpå den
   kopian vid varje uppdatering, så inga spår lämnas. */
(function(){
 if(typeof PANELS==='undefined'||typeof boatAt!=='function')return;
 const COLS=['#b8860b','#2a8a9a','#d05a8a'];
 const boatsHere=t=>{const out=[];
  BOAT_ROUTES.forEach((R,bi)=>{const s=boatAt(t,bi);
   if(!s||!Z||s.z!==Z.z)return;
   out.push({bi,n:R.n||'Båt',dwell:!!s.dwell,
    px:30+s.x/T*580/Z.N,py:30+s.y/T*580/Z.N /* v677 vattenram */})});
  return out};
 const drawBoats=(x)=>{
  const t=(typeof boatNow==='function')?boatNow():Date.now();
  x.save();
  for(const b of boatsHere(t)){
   const pulse=1+.12*Math.sin(performance.now()/280+b.bi*2);
   x.beginPath();x.arc(b.px,b.py,19*pulse,0,7);
   x.fillStyle='rgba(42,90,106,.35)';x.fill();
   x.beginPath();x.arc(b.px,b.py,15,0,7);
   x.fillStyle='#fdf6e0';x.fill();
   x.strokeStyle=COLS[b.bi]||'#5a3a1a';x.lineWidth=3;x.stroke();
   x.font='18px sans-serif';x.textAlign='center';x.textBaseline='middle';
   x.fillText(b.dwell?'⚓':'⛵',b.px,b.py+1);
   x.textBaseline='alphabetic';
   const label=b.n+(b.dwell?' · i hamn':'');
   x.font='800 14px sans-serif';const tw=x.measureText(label).width+16;
   const ly=b.py-38<4?b.py+24:b.py-38;
   const lx=Math.max(tw/2+2,Math.min(640-tw/2-2,b.px));
   x.fillStyle='rgba(20,12,6,.88)';
   x.beginPath();x.roundRect(lx-tw/2,ly,tw,21,10);x.fill();
   x.strokeStyle='#d9a441';x.lineWidth=1.5;x.stroke();
   x.fillStyle='#ffe9b0';x.fillText(label,lx,ly+15)}
  x.restore()};
 let timer=null;
 const _pmapZon=PANELS.map;
 PANELS.map=function(T2){_pmapZon.apply(this,arguments);
  try{
   if(timer){clearInterval(timer);timer=null}
   if(typeof mapTab==='undefined'||mapTab!=='zon'||!Z)return;
   const c=pnlB.querySelector('canvas');
   if(!c||c.width!==640)return;
   const x=c.getContext('2d');
   /* v677: zonkartan mindre fyrkantig — vatten runt, ojämn kustkant.
      Kartbilden skalas in 30 px; klick räknas om nedan. */
   try{const src=document.createElement('canvas');src.width=640;src.height=640;
    src.getContext('2d').drawImage(c,0,0);
    const wg=x.createLinearGradient(0,0,640,640);wg.addColorStop(0,'#2a6a7e');wg.addColorStop(.55,'#1d5064');wg.addColorStop(1,'#123a4c');
    x.fillStyle=wg;x.fillRect(0,0,640,640);
    let sd=hash(Z.z+':kust');const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
    x.strokeStyle='rgba(200,235,245,.28)';x.lineWidth=1.6;
    for(let i=0;i<90;i++){const cx=rnd()*640,cy=rnd()*640,r=8+rnd()*26;
     x.beginPath();x.arc(cx,cy,r,Math.PI*.15,Math.PI*.55);x.stroke()}
    const path=inset=>{x.beginPath();const pts=[];
     const edge=(x0,y0,x1,y1,nx,ny)=>{for(let i=0;i<=14;i++){const t=i/14;
       const w=Math.sin(t*19+inset)*5+Math.sin(t*7+inset*2)*7;
       pts.push([x0+(x1-x0)*t+nx*w,y0+(y1-y0)*t+ny*w])}};
     edge(inset,inset,640-inset,inset,0,-1);edge(640-inset,inset,640-inset,640-inset,1,0);
     edge(640-inset,640-inset,inset,640-inset,0,1);edge(inset,640-inset,inset,inset,-1,0);
     x.moveTo((pts[0][0]+pts[pts.length-1][0])/2,(pts[0][1]+pts[pts.length-1][1])/2);
     for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];
       x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
     x.closePath()};
    path(22);x.fillStyle='#d9bd85';x.fill(); /* sandkant */
    x.save();path(30);x.clip();x.drawImage(src,30,30,580,580);x.restore();
    path(30);x.strokeStyle='rgba(240,250,252,.75)';x.lineWidth=2.5;x.stroke();
    path(22);x.strokeStyle='rgba(90,60,25,.55)';x.lineWidth=2;x.stroke();
    const oc=c.onclick;
    c.onclick=e=>{const p=cpos(c,e,640,640);
     const q={x:(p.x-30)/580*640,y:(p.y-30)/580*640};
     if(q.x<0||q.y<0||q.x>640||q.y>640)return;
     zoneTp(q.x/(640/Z.N)*T,q.y/(640/Z.N)*T)};
   }catch(e){}
   const snap=document.createElement('canvas');
   snap.width=c.width;snap.height=c.height;
   snap.getContext('2d').drawImage(c,0,0);
   const redraw=()=>{x.drawImage(snap,0,0);drawBoats(x);if(window.__invZoneTimer)window.__invZoneTimer(x)}; /* Robin 2026-12-13: invasionstimer på zonkartan */
   redraw();
   timer=setInterval(()=>{
    if(!document.contains(c)||pnlK!=='map'||mapTab!=='zon'||
       (typeof pnl!=='undefined'&&pnl.hidden)){
     clearInterval(timer);timer=null;return}
    try{redraw()}catch(e){}
   },500);
  }catch(e){}};
 window.__boatZoneMap={here:t=>boatsHere(t||((typeof boatNow==='function')?boatNow():Date.now())),
  timer:()=>!!timer};
})();

/* v472/v475 · Minimap: "Ensam här" bort, zonnamn i runskrift överst, verklig tid nere (Robin 19:58/20:17) */
(()=>{try{
 const on=document.getElementById('online');if(on)on.style.display='none';
 const _miniZ=mini;
 mini=function(){const r=_miniZ.apply(this,arguments);
  try{if(!Z||typeof mc==='undefined')return r;
   const zk=String(Z.z||'');
   const name=(ZN[zk]||(zk.startsWith('lindhus')?'Lindbyn':zk)).toUpperCase();
   const col=PCOL[zk]||(zk.startsWith('lindhus')?PCOL.lindbyn:'#f3d58a');
   let tid='--:--';try{const d=new Date();
    tid=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}catch(e){}
   mc.save();
   const gr=mc.createLinearGradient(0,0,0,42);
   gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');
   mc.fillStyle=gr;mc.fillRect(0,0,208,42);
   const gr2=mc.createLinearGradient(0,208,0,176);
   gr2.addColorStop(0,'rgba(0,0,0,.55)');gr2.addColorStop(1,'rgba(0,0,0,0)');
   mc.fillStyle=gr2;mc.fillRect(0,176,208,32);
   mc.textAlign='center';mc.textBaseline='middle';
   try{mc.letterSpacing='2px'}catch(e){}
   let fs=19;mc.font='800 '+fs+'px Cinzel,serif';
   while(mc.measureText(name).width>188&&fs>10){fs--;mc.font='800 '+fs+'px Cinzel,serif'}
   mc.globalAlpha=1;mc.shadowColor='rgba(0,0,0,.9)';mc.shadowBlur=4;mc.shadowOffsetY=1;
   mc.lineWidth=4;mc.strokeStyle='#000';mc.lineJoin='round';
   mc.strokeText(name,104,15);
   const gg=mc.createLinearGradient(0,4,0,26);
   gg.addColorStop(0,'#ffe9a8');gg.addColorStop(.5,'#f6c453');gg.addColorStop(1,'#c98f1f');
   mc.fillStyle=gg;mc.fillText(name,104,15);
   /* v516 · versionsnummer under zonnamnet, liten halvtransparent (Robin 01:45) */
   try{mc.letterSpacing='1px'}catch(e){}
   mc.font='700 9px Cinzel,serif';mc.globalAlpha=.55;mc.lineWidth=3;
   mc.strokeText('v'+(typeof BUILD!=='undefined'?BUILD:''),104,31);
   mc.fillStyle='#fff';mc.fillText('v'+(typeof BUILD!=='undefined'?BUILD:''),104,31);
   mc.globalAlpha=1;
   mc.shadowOffsetY=1;mc.lineWidth=3.5;
   /* v519 · ordning PING · TID · FPS, tiden störst (Robin 01:58) */
   const pv=(typeof window!=='undefined'&&window.__pingVal)||null;
   /* v585 · RTC-ms på pingens plats i minimapen (Robin 2026-12-14 17:24):
      samma plats, stil och färgskala hela tiden — öppen RTC-länk visar
      RTC-rundturen, annars Firebase-pingen som förut. Ingen separat
      indikator som hoppar fram uppe i mitten. */
   const rv=(typeof window!=='undefined'&&window.__rtcVal)||null;
   const rtcOn=!!(rv&&rv.ms!=null&&Date.now()-rv.at<6000);
   const pt=rtcOn?rv.ms+' ms':(pv?pv.text:'— ms'),pc=rtcOn?rv.color:(pv?pv.color:'#a89c88');
   /* v515 · FPS bredvid ms i minimapen (Robin 01:40); SETG.fps styr, röd under 38 */
   const showFps=typeof SETG==='undefined'||SETG.fps;
   const ft=showFps?Math.round(typeof fpsA!=='undefined'?fpsA:0)+' fps':null;
   const fc=(typeof fpsA!=='undefined'&&fpsA<38)?'#ff8a8a':'#fff';
   try{mc.letterSpacing='1px'}catch(e){}
   const segs=[{t:pt,c:pc,fs:13},{t:tid,c:'#fff',fs:18}];
   if(ft)segs.push({t:ft,c:fc,fs:13});
   const sep=' · ';
   mc.font='700 13px Cinzel,serif';const sw=mc.measureText(sep).width;
   let tot=sw*(segs.length-1);
   for(const g of segs){mc.font='700 '+g.fs+'px Cinzel,serif';g.w=mc.measureText(g.t).width;tot+=g.w}
   let x0=104-tot/2;
   mc.textAlign='left';mc.strokeStyle='#000';
   segs.forEach((g,i)=>{
    if(i){mc.font='700 13px Cinzel,serif';mc.strokeText(sep,x0,195);mc.fillStyle='#fff';mc.fillText(sep,x0,195);x0+=sw}
    mc.font='700 '+g.fs+'px Cinzel,serif';
    mc.strokeText(g.t,x0,195);mc.fillStyle=g.c;mc.fillText(g.t,x0,195);x0+=g.w});
   mc.restore();
  }catch(e){}
  return r};
 window.__miniZon={clock:()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')},name:()=>Z?(ZN[Z.z]||Z.z):null,online:()=>{const o=document.getElementById('online');return o?getComputedStyle(o).display:'saknas'}};
}catch(e){}})();

/* v515 · FPS nere vänster borttagen — visas i minimapen bredvid ms i stället
   (Robin 01:40). perfTick()/fpsA-mätningen i js/8-v7-v9.js orörd; bara
   ritningen stängs av här så invasionsjobbets fil lämnas i fred. */
(()=>{try{if(typeof v7Screen==='function')v7Screen=function(){if(!SETG.perf||typeof perfText!=='function')return;g.save();g.font='700 11px sans-serif';g.textAlign='left';g.lineWidth=3;g.strokeStyle='#000';const pt=perfText(),mid=Math.ceil(pt.length/2),sp=pt.indexOf('·',mid);const l1=sp>0?pt.slice(0,sp):pt,l2=sp>0?pt.slice(sp):'';g.strokeText(l1,8,H-24);g.fillStyle='#ffe9a8';g.fillText(l1,8,H-24);if(l2){g.strokeText(l2,8,H-10);g.fillText(l2,8,H-10)}g.restore()}}catch(e){}})();

/* portrait-chatt uppgradering steg 1 (Robin 2026-12-12 20:29, punkterna 1+2+6):
   online-lista med snabbviska, kanalflikar Alla/Klan/Grupp/Viska med oläst-prick,
   större text + tidsstämplar i stående läge. Isolerat block, befintliga system orörda. */
(()=>{try{
 const view=document.getElementById('portraitChat');if(!view)return;
 const feed=document.getElementById('clog'),header=view.querySelector('header');
 const sel=document.getElementById('chSel'),inp=document.getElementById('chatIn');
 const st=document.createElement('style');
 st.textContent=`
 #portraitChat header button[aria-label="Byt chattkanal"]{display:none!important}
 #pcTabs{display:flex;gap:6px;flex:none}
 #pcTabs button{flex:1;min-height:40px;border-radius:999px;border:1px solid var(--line);background:#231a15;color:var(--ink);font:700 15px inherit;position:relative;cursor:pointer}
 #pcTabs button.on{background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;border-color:#c9a86a}
 #pcTabs .pcDot{position:absolute;top:5px;right:10px;min-width:17px;height:17px;border-radius:999px;background:#e23b3b;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 4px}
 #pcOnline{display:flex;gap:6px;align-items:center;flex:none;overflow-x:auto;padding:2px 0;scrollbar-width:none}
 #pcOnline::-webkit-scrollbar{display:none}
 #pcOnline .pcLbl{color:#9c8a6a;font-size:13px;font-weight:700;flex:none}
 #pcOnline .pcNone{color:#7a6a5a;font-size:13px}
 #pcOnline button{flex:none;min-height:36px;border-radius:999px;border:1px solid var(--line);background:#1d2b1a;color:#c8f0c0;font:600 14px inherit;padding:0 12px;cursor:pointer}
 #pcOnline button i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-right:6px}
 #pcOnline{flex-wrap:nowrap;overflow:visible}
 #pcOnline .pcRow{display:flex;gap:6px;align-items:center;flex:1 1 auto;min-width:0;overflow-x:auto;padding:2px 0;scrollbar-width:none}
 #pcOnline .pcRow::-webkit-scrollbar{display:none}
 #pcOnline.pcOpen{flex-wrap:wrap}
 #pcOnline .pcMore{background:#2a2118;color:#ffe9b0;border-color:#c9a86a}
 #pcOnline .pcAll{display:flex;flex-wrap:wrap;gap:6px;width:100%;max-height:176px;overflow-y:auto;padding:2px 0}
 #pcOnline input{flex:1 1 140px;min-height:36px;border-radius:999px;border:1px solid var(--line);background:#171310;color:var(--ink);font:600 14px inherit;padding:0 14px}
 #portraitChat #clog{font-size:17px;line-height:1.4}
 #portraitChat #clog>div{padding:8px 11px;margin:5px 0}
 #portraitChat .pcTime{float:right;color:#8a7a5f;font-size:11px;margin:2px 0 0 8px}
 `;
 document.head.append(st);
 const PCH=window.__pchat={tab:'alla',unread:{alla:0,g:0,p:0,w:0},hooks:{}};
 const tabsEl=el('div',{id:'pcTabs',ariaLabel:'Kanalflikar'});
 const onlineEl=el('div',{id:'pcOnline',ariaLabel:'Online spelare'});
 header.after(tabsEl,onlineEl);
 const TABS=[['alla','Alla'],['g','Klan'],['p','Grupp'],['w','Viska']];
 const tabBtns={};
 function renderTabs(){
  for(const [k] of TABS){
   const b=tabBtns[k];if(!b)continue;
   b.classList.toggle('on',PCH.tab===k);
   let d=b.querySelector('.pcDot');
   if(PCH.unread[k]>0){if(!d){d=el('span',{className:'pcDot'});b.append(d)}d.textContent=PCH.unread[k]>9?'9+':String(PCH.unread[k])}
   else if(d)d.remove();
  }
 }
 function placeholder(){
  if(!inp)return;
  inp.placeholder=(PCH.tab==='w'&&typeof whisperName!=='undefined'&&whisperName)?'Viska till '+whisperName+'…':'Skriv…';
 }
 PCH.selectTab=function(k,focus){
  PCH.tab=k;PCH.unread[k]=0;
  try{chatCh=(k==='alla'?'a':k);if(sel)sel.value=chatCh}catch(e){}
  renderTabs();placeholder();decorate();
  if(focus&&inp)inp.focus();
 };
 for(const [k,label] of TABS){
  const b=el('button',{type:'button',textContent:label,on:()=>PCH.selectTab(k)});
  tabBtns[k]=b;tabsEl.append(b);
 }
 /* online-lista + snabbviska (punkt 1); kapad till 8 + "+N fler" med sök
    (Robin 2026-12-12 21:01) så 50 online inte trycker ner chatten */
 let onlineSig='',onlineOpen=false,onlineQ='';
 function onlineScore(k,q){
  let s=0;
  try{
   if(typeof whisperName!=='undefined'&&whisperName&&q.n===whisperName)s+=100;
   if(typeof P!=='undefined'&&P.party&&P.party.mem&&P.party.mem.some(m=>String(m.p)===String(k)||m.n===q.n))s+=80;
   if(typeof hero!=='undefined'&&hero&&hero.guild&&hero.guild.n&&q.gn&&q.gn===hero.guild.n)s+=60;
   if(typeof Z!=='undefined'&&Z&&q.z===Z.z)s+=20;
  }catch(e){}
  return s;
 }
 function renderOnline(){
  if(view.hidden)return;
  const list=[];
  try{for(const [k,q] of peers){if(q&&q.n&&!q.bot&&!q.dummy&&!String(k).startsWith('bot:'))list.push([k,q])}}catch(e){}
  list.sort((a,b)=>onlineScore(b[0],b[1])-onlineScore(a[0],a[1])||String(a[1].n).localeCompare(String(b[1].n),'sv'));
  const sig=(onlineOpen?'1':'0')+'|'+(typeof whisperName!=='undefined'?whisperName||'':'')+'|'+list.map(([k,q])=>k+':'+q.n+':'+q.z).join('|');
  if(sig===onlineSig)return;onlineSig=sig;
  const wasFocus=document.activeElement&&document.activeElement.id==='pcSearch';
  const chip=(k,q)=>{
   const b=el('button',{type:'button',on:()=>{
    try{chatCh='w';whisperTo=q.id||k;whisperName=q.n;if(sel)sel.value='w'}catch(e){}
    PCH.selectTab('w',true);
   }});
   b.append(el('i'),document.createTextNode(q.n+(q.z&&typeof Z!=='undefined'&&Z&&q.z!==Z.z?' · '+(ZN[q.z]||q.z):'')));
   b.title='Viska till '+q.n;
   return b;
  };
  onlineEl.classList.toggle('pcOpen',onlineOpen);
  onlineEl.replaceChildren();
  if(!list.length){onlineEl.append(el('span',{className:'pcNone',textContent:'Inga andra online just nu'}));return}
  if(!onlineOpen){
   const row=el('div',{className:'pcRow'});
   for(const [k,q] of list.slice(0,8))row.append(chip(k,q));
   onlineEl.append(row);
   if(list.length>8)onlineEl.append(el('button',{type:'button',className:'pcMore',textContent:'+'+(list.length-8)+' fler',on:()=>{onlineOpen=true;renderOnline()}}));
   return;
  }
  const inp2=el('input',{type:'search',id:'pcSearch',placeholder:'Sök spelare…',value:onlineQ});
  inp2.addEventListener('input',()=>{
   onlineQ=inp2.value;
   const f=onlineQ.trim().toLowerCase();
   for(const b of wrap.children)b.style.display=(!f||b.textContent.toLowerCase().includes(f))?'':'none';
  });
  const wrap=el('div',{className:'pcAll'});
  for(const [k,q] of list)wrap.append(chip(k,q));
  if(onlineQ){const f=onlineQ.trim().toLowerCase();for(const b of wrap.children)b.style.display=b.textContent.toLowerCase().includes(f)?'':'none'}
  onlineEl.append(inp2,wrap,el('button',{type:'button',className:'pcMore',textContent:'Visa färre',on:()=>{onlineOpen=false;onlineQ='';renderOnline()}}));
  if(wasFocus){inp2.focus();try{inp2.setSelectionRange(inp2.value.length,inp2.value.length)}catch(e){}}
 }
 PCH.onlineState=()=>({open:onlineOpen,count:onlineEl.querySelectorAll('button:not(.pcMore)').length,more:(onlineEl.querySelector('.pcMore')||{}).textContent||null});
 setInterval(()=>{try{renderOnline()}catch(e){}},2000);
 /* tidsstämplar + flikfilter (punkterna 2+6) */
 function fmtT(l){const d=new Date(Date.now()-(performance.now()-l.at));
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
 function decorate(){
  if(view.hidden||!feed)return;
  const open=!chatF.hidden,L=chatLog.slice(open?-30:-12);
  const rows=[...feed.children].filter(d=>d.tagName==='DIV'&&d.id!=='typingHint');
  rows.forEach((row,i)=>{
   const l=L[i];if(!l)return;
   row.dataset.pcIdx=String(chatLog.length-L.length+i);
   if(!row.querySelector('.pcTime'))row.prepend(el('span',{className:'pcTime',textContent:fmtT(l)}));
   row.style.display=(PCH.tab==='alla'||l.ch===PCH.tab)?'':'none';
   if(PCH.hooks.decorateRow)PCH.hooks.decorateRow(row,l);
  });
 }
 PCH.decorate=decorate;
 const _rcl=renderChatLog;
 renderChatLog=function(){const r=_rcl.apply(this,arguments);try{decorate()}catch(e){}return r};
 /* oläst-prickar (punkt 2) */
 const _ac=addChat;
 addChat=function(ch,n,t){
  _ac(ch,n,t);
  try{
   if(view.hidden)return;
   if(hero&&String(n).startsWith(hero.name))return;
   const key=(ch==='g'||ch==='p'||ch==='w')?ch:'alla';
   if(PCH.tab!==key&&!(PCH.tab==='alla')){PCH.unread[key]++;renderTabs()}
   if(PCH.hooks.onMsg)PCH.hooks.onMsg(ch,n,t);
  }catch(e){}
 };
 renderTabs();placeholder();
}catch(e){}})();

/* portrait-chatt steg 2 (Robin 2026-12-12 20:29, punkterna 3+7):
   oläst-märke + ljud/vibration vid viskning i stående läge, "Tillbaka till spelet"-knapp. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),header=view.querySelector('header');
 const st=document.createElement('style');
 st.textContent=`
 #pcBack{min-height:40px;border-radius:999px;border:1px solid #c9a86a;background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;font:700 14px inherit;padding:0 14px;cursor:pointer}
 #pcTabs button.pcPulse{animation:pcPulse .5s ease-in-out 3}
 @keyframes pcPulse{50%{background:#7a2436;color:#ffd7e8;border-color:#ff9ce8}}
 `;
 document.head.append(st);
 /* punkt 7: tillbaka-knapp */
 const back=el('button',{type:'button',id:'pcBack',textContent:'↩ Tillbaka till spelet',on:()=>{
  try{document.getElementById('chatIn')?.blur()}catch(e){}
  try{
   const p=document.documentElement.requestFullscreen?.({navigationUI:'hide'});
   const lock=()=>{try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch(e){}};
   if(p&&p.then)p.then(lock).catch(lock);else lock();
  }catch(e){}
  try{msg('Vrid mobilen till liggande för att spela')}catch(e){}
 }});
 header.insertBefore(back,header.children[1]||null);
 /* punkt 3: ljud + vibration + puls på Viska-fliken vid inkommande viskning */
 function whisperPing(){
  PCH.lastWhisperAlert=Date.now();
  try{navigator.vibrate&&navigator.vibrate([80,40,80])}catch(e){}
  try{
   if(typeof AC!=='undefined'&&AC&&typeof SETG!=='undefined'&&SETG.sfx){
    if(AC.state==='suspended')AC.resume();
    const t=AC.currentTime;
    for(const [f,dt] of [[880,0],[1174,.13]]){
     const o=AC.createOscillator(),g=AC.createGain();
     o.type='sine';o.frequency.value=f;
     g.gain.setValueAtTime(.0001,t+dt);g.gain.exponentialRampToValueAtTime(.12,t+dt+.02);
     g.gain.exponentialRampToValueAtTime(.0001,t+dt+.22);
     o.connect(g).connect(AC.destination);o.start(t+dt);o.stop(t+dt+.25);
    }
   }
  }catch(e){}
  try{
   const b=[...document.querySelectorAll('#pcTabs button')].find(x=>x.textContent.startsWith('Viska'));
   if(b&&PCH.tab!=='w'){b.classList.remove('pcPulse');void b.offsetWidth;b.classList.add('pcPulse')}
  }catch(e){}
 }
 const prev=PCH.hooks.onMsg;
 PCH.hooks.onMsg=function(ch,n,t){
  if(prev)prev(ch,n,t);
  if(ch==='w'&&!view.hidden)whisperPing();
 };
}catch(e){}})();

/* portrait-chatt steg 3 (Robin 2026-12-12 20:29, punkterna 4+5):
   emoji-reaktioner (tryck på meddelande) + svarscitat. Reaktioner synkas som
   kodade chattmeddelanden (⟡👍⟡nyckel) i samma kanal och fästs på originalet;
   äldre klienter ser koden som vanlig text. Citat skickas med i meddelandetexten. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),feed=document.getElementById('clog');
 const inp=document.getElementById('chatIn');
 const st=document.createElement('style');
 st.textContent=`
 #portraitChat #clog>div{cursor:pointer}
 #portraitChat .pcReacts{display:flex;gap:5px;margin-top:5px}
 #portraitChat .pcReacts span{background:#2e2118;border:1px solid var(--line);border-radius:999px;padding:1px 8px;font-size:13px}
 #portraitChat .pcReacts span.mine{border-color:#c9a86a;background:#4a3512}
 #portraitChat .pcQuote{border-left:3px solid #c9a86a;background:#1a130e;border-radius:4px;padding:3px 8px;margin:2px 0 4px;color:#cbb98f}
 `;
 document.head.append(st);
 const EMOJIS=['👍','❤️','😂'];
 const reacts=new Map(); /* nyckel -> Map(emoji -> Set(namn)) */
 PCH.msgKey=function(l){let h=5381;const s=l.n+'|'+l.t;
  for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)};
 function applyReact(key,emoji,name,off){
  let m=reacts.get(key);if(!m){m=new Map();reacts.set(key,m)}
  let set=m.get(emoji);if(!set){set=new Set();m.set(emoji,set)}
  if(off)set.delete(name);else set.add(name);
  if(!set.size)m.delete(emoji);
  if(!m.size)reacts.delete(key);
 }
 /* inkommande/egna reaktionskoder fångas innan de blir rader */
 const RE=/^⟡(👍|❤️|😂)(-)?⟡([a-z0-9]+)$/;
 const _ac=addChat;
 addChat=function(ch,n,t){
  const m=RE.exec(String(t||'').trim());
  if(m){applyReact(m[3],m[1],String(n).replace(/ → .*$/,''),!!m[2]);try{PCH.decorate()}catch(e){}return}
  return _ac(ch,n,t);
 };
 /* dekoration: reaktionsbadges + citatblock */
 const prevDec=PCH.hooks.decorateRow;
 PCH.hooks.decorateRow=function(row,l){
  if(prevDec)prevDec(row,l);
  const key=PCH.msgKey(l),m=reacts.get(key);
  let bar=row.querySelector('.pcReacts');
  if(m&&m.size){
   if(!bar){bar=el('div',{className:'pcReacts'});row.append(bar)}
   bar.replaceChildren(...[...m.entries()].map(([e,set])=>{
    const s=el('span',{textContent:e+(set.size>1?' '+set.size:'')});
    if(hero&&set.has(hero.name))s.className='mine';
    s.title=[...set].join(', ');return s;
   }));
  }else if(bar)bar.remove();
  if(!row.dataset.pcQ){
   row.dataset.pcQ='1';
   const qm=/^↩ ([^:]{1,16}): «([^»]{0,60})» — ([\s\S]*)$/.exec(l.t);
   if(qm){
    for(const node of [...row.childNodes]){
     if(node.nodeType===3&&node.nodeValue.startsWith('↩')){
      const q=el('div',{className:'pcQuote',textContent:'↩ '+qm[1]+': '+qm[2]});
      node.replaceWith(q,document.createTextNode(qm[3]));break;
     }
    }
   }
  }
 };
 /* tryck på meddelande -> reaktionsrad */
 let target=null;
 const bar=el('div',{id:'pcReact',hidden:true});
 bar.style.cssText='display:none;gap:6px;align-items:center;flex:none;background:#231a15;border:1px solid var(--line);border-radius:12px;padding:6px 8px';
 const barLbl=el('span',{style:'flex:1;color:#cbb98f;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'});
 bar.append(barLbl);
 function closeBar(){bar.hidden=true;bar.style.display='none';target=null}
 function sendReact(emoji){
  if(!target||!hero)return;
  const key=PCH.msgKey(target);
  const mine=reacts.get(key)?.get(emoji)?.has(hero.name);
  applyReact(key,emoji,hero.name,!!mine);
  try{PCH.decorate()}catch(e){}
  try{
   if(typeof room!=='undefined'&&room){
    let to='';
    if(target.ch==='w'){
     if(target.n===hero.name)to=whisperTo;
     else{const q=[...peers.entries()].find(([,x])=>x.n===target.n);to=q?(q[1].id||q[0]):''}
    }
    room.emit('chat',{ch:target.ch,t:'⟡'+emoji+(mine?'-':'')+'⟡'+key,n:hero.name,z:Z.z,
     pid:P.party?P.party.id:'',g:hero.guild?hero.guild.id:'',to}).catch(()=>{});
   }
  }catch(e){}
  closeBar();
 }
 for(const e of EMOJIS)bar.append(el('button',{type:'button',textContent:e,
  style:'font-size:20px;min-width:44px;min-height:40px;border-radius:10px;border:1px solid var(--line);background:#1a130e;cursor:pointer',
  on:()=>sendReact(e)}));
 /* svarscitat (punkt 5) */
 let quote=null;
 const qBanner=el('div',{id:'pcQuote',hidden:true});
 qBanner.style.cssText='display:none;gap:6px;align-items:center;flex:none;background:#1a130e;border-left:3px solid #c9a86a;border-radius:6px;padding:5px 8px;color:#cbb98f;font-size:13px';
 const qLbl=el('span',{style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'});
 const qX=el('button',{type:'button',textContent:'✕',
  style:'min-width:32px;min-height:32px;border-radius:8px;border:1px solid var(--line);background:#231a15;color:var(--ink);cursor:pointer',
  on:()=>setQuote(null)});
 qBanner.append(qLbl,qX);
 function setQuote(l){
  quote=l;
  if(l){qLbl.textContent='Svarar '+l.n+': '+l.t.slice(0,50);
   qBanner.hidden=false;qBanner.style.display='flex';
   const form=document.getElementById('chat');
   if(form&&form.parentElement===view)view.insertBefore(qBanner,form);
   else view.append(qBanner);
  }else{qBanner.hidden=true;qBanner.style.display='none'}
 }
 bar.append(el('button',{type:'button',textContent:'↩ Svara',
  style:'min-height:40px;border-radius:10px;border:1px solid #c9a86a;background:#4a3512;color:#ffe9b0;font:700 14px inherit;padding:0 12px;cursor:pointer',
  on:()=>{if(target){setQuote(target);closeBar();if(inp)inp.focus()}}}));
 bar.append(el('button',{type:'button',textContent:'✕',
  style:'min-width:36px;min-height:40px;border-radius:10px;border:1px solid var(--line);background:#1a130e;color:var(--ink);cursor:pointer',
  on:closeBar}));
 view.append(bar);
 feed.addEventListener('click',e=>{
  if(view.hidden)return;
  const row=e.target.closest('#clog>div');
  if(!row||row.id==='typingHint')return;
  const idx=Number(row.dataset.pcIdx);
  const l=chatLog[idx];if(!l)return;
  target=l;
  barLbl.textContent=l.n+': '+l.t.slice(0,40);
  bar.hidden=false;bar.style.display='flex';
  const form=document.getElementById('chat');
  if(form&&form.parentElement===view)view.insertBefore(bar,form);
 });
 const _sc=sendChat;
 sendChat=function(t){
  const s=String(t||'');
  if(quote&&s.trim()&&s.trim()[0]!=='/'){
   const ex=quote.t.replace(/\s+/g,' ').slice(0,36);
   const prefix='↩ '+quote.n+': «'+ex+'» — ';
   setQuote(null);
   return _sc(prefix+s.slice(0,Math.max(10,118-prefix.length)));
  }
  return _sc(t);
 };
 PCH.reacts=reacts;
}catch(e){}})();

/* portrait-chatt: viska-trådar med switch-lista (Robin 2026-12-12 21:38).
   Viska-fliken visar trådar per person (senaste först, senaste meddelandet,
   oläst-prick per tråd). Tryck på tråd öppnar bara den konversationen;
   chips överst i trådvyn växlar snabbt mellan flera trådar. Ny viskning
   startas från online-raden som förut och dyker upp som tråd. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),feed=document.getElementById('clog');
 const inp=document.getElementById('chatIn'),sel=document.getElementById('chSel');
 const onlineEl=document.getElementById('pcOnline');
 const st=document.createElement('style');
 st.textContent=`
 #pcThreads{display:none;flex:1;min-height:0;overflow-y:auto;flex-direction:column;gap:6px;padding:2px 0}
 #pcThreads .pcThread{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--line);border-radius:14px;background:#231a15;color:var(--ink);padding:10px 12px;cursor:pointer;font:inherit}
 #pcThreads .pcAv{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;font-weight:800;font-size:18px;position:relative}
 #pcThreads .pcAv i{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:#4ade80;border:2px solid #231a15}
 #pcThreads .pcMid{flex:1;min-width:0}
 #pcThreads .pcName{font-weight:800;font-size:16px;display:flex;justify-content:space-between;gap:8px}
 #pcThreads .pcName time{color:#8a7a5f;font-size:11px;font-weight:600}
 #pcThreads .pcPrev{color:#b8a888;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #pcThreads .pcBadge{flex:none;min-width:20px;height:20px;border-radius:999px;background:#e23b3b;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;padding:0 5px}
 #pcThreads .pcEmpty{color:#9c8a6a;text-align:center;padding:28px 18px;font-size:15px;line-height:1.5}
 #pcSwitch{display:none;gap:6px;align-items:center;flex:none}
 #pcSwitch .pcBack{flex:none;min-height:38px;border-radius:999px;border:1px solid #c9a86a;background:#2a2118;color:#ffe9b0;font:700 14px inherit;padding:0 13px;cursor:pointer}
 #pcSwitch .pcChips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0}
 #pcSwitch .pcChips::-webkit-scrollbar{display:none}
 #pcSwitch .pcChips button{flex:none;min-height:38px;border-radius:999px;border:1px solid var(--line);background:#1d2b1a;color:#c8f0c0;font:600 14px inherit;padding:0 13px;cursor:pointer;position:relative}
 #pcSwitch .pcChips button.on{background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;border-color:#c9a86a}
 #pcSwitch .pcChips .pcBadge{position:absolute;top:-5px;right:-3px;min-width:17px;height:17px;border-radius:999px;background:#e23b3b;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 4px}
 `;
 document.head.append(st);
 let mode='list',openName=null;
 const unread=new Map(); /* namn -> antal olästa */
 const threadsEl=el('div',{id:'pcThreads',ariaLabel:'Viskningstrådar'});
 const switchEl=el('div',{id:'pcSwitch',ariaLabel:'Växla viskningstråd'});
 if(onlineEl)onlineEl.after(switchEl,threadsEl);else view.append(switchEl,threadsEl);
 function partner(l){
  if(!l||l.ch!=='w')return null;
  const n=String(l.n||'');
  const m=/ → (.+)$/.exec(n);
  if(m&&(typeof hero==='undefined'||!hero||n.startsWith(hero.name)))return m[1];
  return n.replace(/ → .*$/,'');
 }
 function isOwn(l){return typeof hero!=='undefined'&&hero&&String(l.n).startsWith(hero.name)}
 function threadList(){
  const map=new Map();
  try{for(const l of chatLog){
   const p=partner(l);if(!p)continue;
   map.set(p,{name:p,last:l,at:l.at});
  }}catch(e){}
  if(openName&&!map.has(openName))map.set(openName,{name:openName,last:null,at:performance.now()});
  return [...map.values()].sort((a,b)=>b.at-a.at);
 }
 function fmtT(l){if(!l)return'';const d=new Date(Date.now()-(performance.now()-l.at));
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
 function onlinePeer(name){
  try{for(const [k,q] of peers)if(q&&q.n===name&&!q.bot)return q}catch(e){}
  return null;
 }
 function syncTabDot(){
  let sum=0;for(const v of unread.values())sum+=v;
  PCH.unread.w=sum;
  const b=[...document.querySelectorAll('#pcTabs button')].find(x=>x.textContent.startsWith('Viska'));
  if(!b)return;
  let d=b.querySelector('.pcDot');
  if(sum>0){if(!d){d=el('span',{className:'pcDot'});b.append(d)}d.textContent=sum>9?'9+':String(sum)}
  else if(d)d.remove();
 }
 function applyMode(){
  const inW=PCH.tab==='w';
  if(feed&&feed.parentElement===view){view.insertBefore(switchEl,feed);view.insertBefore(threadsEl,feed)}
  threadsEl.style.display=(inW&&mode==='list')?'flex':'none';
  switchEl.style.display=(inW&&mode==='thread')?'flex':'none';
  if(feed)feed.style.display=(inW&&mode==='list')?'none':'';
  if(inW&&mode==='list'&&inp)inp.placeholder='Välj en tråd eller tryck på ett namn ovan…';
  try{PCH.decorate()}catch(e){}
 }
 function renderThreads(){
  const list=threadList();
  threadsEl.replaceChildren();
  if(!list.length){
   threadsEl.append(el('div',{className:'pcEmpty',
    textContent:'Inga viskningar än. Tryck på ett namn i online-raden ovan för att börja viska till någon.'}));
  }
  for(const th of list){
   const row=el('button',{type:'button',className:'pcThread',on:()=>openThread(th.name,true)});
   const av=el('span',{className:'pcAv',textContent:(th.name[0]||'?').toUpperCase()});
   if(onlinePeer(th.name))av.append(el('i'));
   const prev=th.last?(isOwn(th.last)?'Du: ':'')+th.last.t:'Ny konversation';
   const mid=el('span',{className:'pcMid'},
    el('span',{className:'pcName'},document.createTextNode(th.name),el('time',{textContent:fmtT(th.last)})),
    el('div',{className:'pcPrev',textContent:prev}));
   row.append(av,mid);
   const u=unread.get(th.name)||0;
   if(u>0)row.append(el('span',{className:'pcBadge',textContent:u>9?'9+':String(u)}));
   threadsEl.append(row);
  }
  /* switch-chips i trådvyn */
  switchEl.replaceChildren(
   el('button',{type:'button',className:'pcBack',textContent:'‹ Trådar',on:()=>showList()}));
  const chips=el('div',{className:'pcChips'});
  for(const th of list){
   const c=el('button',{type:'button',textContent:th.name,on:()=>openThread(th.name,true)});
   if(th.name===openName)c.className='on';
   const u=unread.get(th.name)||0;
   if(u>0&&th.name!==openName)c.append(el('span',{className:'pcBadge',textContent:u>9?'9+':String(u)}));
   chips.append(c);
  }
  switchEl.append(chips);
  syncTabDot();
 }
 const origSelect=PCH.selectTab;
 function openThread(name,focus){
  mode='thread';openName=name;unread.delete(name);
  try{
   const q=onlinePeer(name);
   chatCh='w';whisperName=name;if(q)whisperTo=q.id;
   if(sel)sel.value='w';
  }catch(e){}
  origSelect('w',focus);
  renderThreads();applyMode();
  if(feed)feed.scrollTop=feed.scrollHeight;
 }
 function showList(){
  mode='list';openName=null;
  origSelect('w',false);
  renderThreads();applyMode();
 }
 PCH.selectTab=function(k,focus){
  if(k==='w'){
   if(focus&&typeof whisperName!=='undefined'&&whisperName){openThread(whisperName,true);return}
   showList();return;
  }
  origSelect(k,focus);applyMode();
 };
 PCH.openThread=openThread;PCH.showThreadList=showList;
 PCH.threadsState=()=>({mode,open:openName,
  threads:threadList().map(t=>t.name),
  unread:Object.fromEntries(unread)});
 /* trådfilter i flödet */
 const prevDec=PCH.hooks.decorateRow;
 PCH.hooks.decorateRow=function(row,l){
  if(prevDec)prevDec(row,l);
  if(PCH.tab==='w'&&mode==='thread'&&partner(l)!==openName)row.style.display='none';
 };
 /* oläst per tråd + lista uppdateras vid nya viskningar (även dolt läge) */
 const RE=/^⟡(👍|❤️|😂)(-)?⟡([a-z0-9]+)$/;
 const _ac=addChat;
 addChat=function(ch,n,t){
  const r=_ac(ch,n,t);
  try{
   if(ch!=='w'||RE.test(String(t||'').trim()))return r;
   const own=typeof hero!=='undefined'&&hero&&String(n).startsWith(hero.name);
   const name=own?String(n).replace(/^.* → /,''):String(n).replace(/ → .*$/,'');
   if(!own&&!(PCH.tab==='w'&&mode==='thread'&&openName===name&&!view.hidden))
    unread.set(name,(unread.get(name)||0)+1);
   if(own&&PCH.tab==='w'&&mode==='list'&&!view.hidden){openThread(name,false);return r}
   renderThreads();
   if(PCH.tab==='w')applyMode();
  }catch(e){}
  return r;
 };
 renderThreads();applyMode();
}catch(e){}})();

/* Barberaren i samma stuk, ingen scroll (Robin 2026-12-13): hela panelen
   (Utseende + Transmog) enhetlig — flikar och spara överst, pilar-rader i
   två kolumner, preview-figuren till höger, allt på en skärm utan scroll.
   Transmog: bara unika utseenden, namn i sällsynthetsfärg, spara alla.
   Utseende: samma pilar-rader, 50 guld per sparning som förut. */
(function(){
 try{
  if(typeof PANELS==='undefined'||!PANELS.barber)return;
  const SLOTS_TM=['vapen','skold','hjalm','axlar','rustning','handskar','stovlar','mantel'];
  /* Sköld-transmog (Robin 2026-12-13): utseendet ritas via lk.sh (1-7), samma
     väg som buren sköld — lkFull sätter sh från hero.eq.skold, här skriver vi
     över med transmog-valet så det syns i spel, preview och presence. Bara
     när en sköld faktiskt bärs (hasShield), annars ingen gratis sköld. */
  const SH_TM={Tornsköld:2,Drakfjällssköld:3,Riddarsköld:4,Spiksköld:5,Skallsköld:6,Solsköld:7};
  const shOf=v=>v?(SH_TM[String(v).split('|')[0]]||1):0;
  {const _lfTM=lkFull;lkFull=function(){const o=_lfTM.apply(this,arguments);try{if(o&&o.sh&&hero&&hero.tm&&hero.tm.skold){o.sh=shOf(hero.tm.skold);const [tb,tr]=String(hero.tm.skold).split('|');o.shr=+tr||0;if(typeof designOf==='function')o.sv=designOf('skold','',tb,+tr||0)}}catch(e){}return o}}
  const TM={on:0,hero:null,sel:{}};
  const origBarber=PANELS.barber;
  if(!document.getElementById('barbCss')){
   const st=document.createElement('style');st.id='barbCss';
   st.textContent=
   '.panel.barbPnl{overflow:hidden;display:flex;flex-direction:column}'+
   '.panel.barbPnl header{flex:none}'+
   '.panel.barbPnl #pnlB{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:6px}'+
   '.barbTop{display:flex;align-items:center;gap:8px;flex:none;flex-wrap:nowrap}'+
   '.barbTop .tabs{margin:0;flex:none;flex-wrap:nowrap}'+
   '.barbTop .tabs button{min-height:36px}'+
   '.barbInfo{flex:1;min-width:0;font-size:12px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '.barbTop .btn{min-height:38px;flex:none}'+
   '.barbMain{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:10px}'+
   '.barbRows{display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:stretch;min-height:0;grid-auto-rows:minmax(0,1fr)}'+
   '.barbPick{display:flex;align-items:center;gap:5px;background:#0d0807;border:1px solid #3a2a22;border-radius:10px;padding:3px 5px;min-width:0;min-height:0;overflow:hidden}'+
   '.barbPick .bl{flex:none;width:80px;font:800 10px Cinzel,serif;color:var(--gold);text-transform:uppercase;line-height:1.1}'+
   '.barbPick .btn{min-width:34px;min-height:36px;font-size:20px;padding:0 6px;flex:none}'+
   '.barbPick .stmid{flex:1;text-align:center;min-width:0}'+
   '.barbPick .stn{font:800 15px Cinzel,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.15}'+
   '.barbPick .stmid small{color:var(--mut);font-size:11px;display:block;line-height:1.1}'+
   '.barbSw{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid #000;vertical-align:-3px;margin-right:5px}'+
   '.barbPrev{display:flex;flex-direction:column;align-items:center;min-height:0;background:radial-gradient(circle at 50% 45%,#3a2420,#0d0807 72%);border:1px solid #3a2a22;border-radius:12px;padding:6px}'+
   '.barbPrev canvas{flex:1;min-height:0;width:100%;object-fit:contain}'+
   '.barbPrev .btn{min-height:32px;flex:none;font-size:13px}'+
   '@media(orientation:portrait){.barbMain{grid-template-columns:1fr;grid-template-rows:235px minmax(0,1fr)}.barbPrev{order:-1}.barbInfo{display:none}.barbTop{gap:5px;flex-wrap:wrap}.barbTop .tabs{flex:1 1 100%}.barbTop .tabs button{padding:0 7px;font-size:13px;flex:1}.barbTop .btn{padding:0 6px;font-size:13px;flex:1;white-space:nowrap}.barbPick{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-content:center}.barbPick .bl{grid-column:1/-1;width:auto;text-align:center}.barbPick .stn{font-size:13px;white-space:normal;line-height:1.1}.barbPick .btn{min-width:28px;padding:0 4px}}'+
   '@media(max-height:430px){.panel.barbPnl header{margin-bottom:2px;padding:4px 12px}.panel.barbPnl #pnlB{gap:4px}.barbRows{gap:3px}.barbPick{padding:1px 4px}.barbPick .bl{width:70px;font-size:8.5px;letter-spacing:0}.barbPick .stn{font-size:12.5px;line-height:1.05}.barbPick .stmid small{font-size:9.5px;line-height:1.05}.barbPick .btn{min-height:26px;min-width:28px;font-size:16px}.barbTop .btn{min-height:30px}.barbTop .tabs button{min-height:28px}.barbPrev{padding:3px}.barbPrev .btn{min-height:26px}}';
   document.head.append(st);
  }
  const optsFor=s=>{
   const seen=new Set(),out=[''];
   for(const c of (hero.coll||[])){
    if(typeof c!=='string'||!c.startsWith(s+'|'))continue;
    const o=c.slice(s.length+1);
    if(!o||seen.has(o))continue;
    seen.add(o);out.push(o);
   }
   const cur=hero.tm&&hero.tm[s];
   if(cur&&!seen.has(cur))out.push(cur);
   return out;
  };
  const init=()=>{
   TM.sel={};
   for(const s of SLOTS_TM)TM.sel[s]=(hero.tm&&hero.tm[s])||'';
   TM.hero=hero;TM.on=1;
  };
  const cost=()=>SLOTS_TM.reduce((n,s)=>n+((TM.sel[s]||'')!==((hero.tm&&hero.tm[s])||'')&&TM.sel[s]?20:0),0);
  const changed=()=>SLOTS_TM.filter(s=>(TM.sel[s]||'')!==((hero.tm&&hero.tm[s])||'')).length;
  const tmLookAll=()=>{
   const sv={...(hero.tm||{})};
   for(const s of SLOTS_TM){if(TM.sel[s])hero.tm[s]=TM.sel[s];else delete hero.tm[s]}
   let lk;
   try{lk=Object.assign({},lkFull(),look());if(TM.sel.skold){lk.sh=shOf(TM.sel.skold);const [tb,tr]=String(TM.sel.skold).split('|');lk.shr=+tr||0;if(typeof designOf==='function')lk.sv=designOf('skold','',tb,+tr||0)}else if(!hero.eq.skold)delete lk.sh}catch(e){lk=lk||{}}finally{hero.tm=sv}
   return lk;
  };
  const pick=(label,name,col,sub,can,go,sw)=>{
   const nb=(t,d)=>el('button',{type:'button',className:'btn',textContent:t,on:()=>go(d),disabled:!can});
   const mid=el('div',{className:'stmid'},
    el('div',{className:'stn',style:'color:'+col},sw?el('span',{className:'barbSw',style:'background:'+sw}):null,name),
    el('small',{textContent:sub}));
   return el('div',{className:'barbPick'},el('div',{className:'bl',textContent:label}),nb('‹',-1),mid,nb('›',1));
  };
  const preview=getLk=>{
   const cv=el('canvas',{width:240,height:250});
   const box=el('div',{className:'barbPrev'},cv,
    Bt(stShowM?'Utan riddjur':'Visa på riddjur',()=>{stShowM=!stShowM;renderPnl()},'',!mountsOK().length));
   const loop=()=>{
    if(!cv.isConnected)return;
    try{
     const lk=Object.assign({},getLk(),{mo:undefined,fo:undefined,st:undefined,em:undefined,sk:undefined,rl:undefined});
     if(stShowM&&mountsOK().includes(hero.mount))lk.mo=hero.mount;
     drawPrevOn(cv,hero.cls,hero.race,lk,Math.PI/2+Math.sin(performance.now()/1000*.5)*1.1);
    }catch(e){}
    requestAnimationFrame(loop);
   };
   requestAnimationFrame(loop);
   return box;
  };
  const topBar=(info,saveBtn,cancelBtn)=>{
   return el('div',{className:'barbTop'},
    tabs(barbTab,[['ut','Utseende'],['tm','Transmog']],k=>barbTab=k),
    el('div',{className:'barbInfo',textContent:info}),saveBtn,cancelBtn);
  };
  const origClose=closePnl;
  closePnl=function(){if(pnlK==='barber'){TM.on=0;TM.sel={};pnl.classList.remove('barbPnl')}return origClose.apply(this,arguments)};
  const origOpen=openPnl;
  openPnl=function(k){if(k!=='barber')pnl.classList.remove('barbPnl');return origOpen.apply(this,arguments)};
  PANELS.barber=function(T2){
   T2.textContent='Barberaren';
   pnl.classList.add('barbPnl');
   if(barbTab==='tm'){
    if(!TM.on||TM.hero!==hero)init();
    const c=cost(),n=changed();
    pnlB.append(topBar(
     n?n+' plats'+(n>1?'er':'')+' ändrad'+(n>1?'e':'')+' · totalt '+c+' guld · du har '+hero.gold+' guld':'Bläddra med pilarna · 20 guld per ändrad plats, Eget gratis · du har '+hero.gold+' guld',
     Bt('Spara alla'+(c?' · '+c+' guld':''),()=>{
      if(!n)return;
      if(hero.gold<c){msg('Inte nog med guld');return}
      hero.gold-=c;
      for(const s of SLOTS_TM){if(TM.sel[s])hero.tm[s]=TM.sel[s];else delete hero.tm[s]}
      TM.on=0;TM.sel={};LK=look();LKF=lkFull();dirty=1;
      msg(c?'Nytt utseende! −'+c+' guld':'Tillbaka till eget utseende');
      renderPnl();
     },'gold',!n||hero.gold<c),
     Bt('Avbryt',()=>{TM.on=0;TM.sel={};closePnl()})));
    const rows=el('div',{className:'barbRows'});
    for(const s of SLOTS_TM){
     const opts=optsFor(s);
     let i=Math.max(0,opts.indexOf(TM.sel[s]||''));
     const o=opts[i];
     let name,col,sub;
     if(o){
      const [b,r]=o.split('|');
      name=b;col=(RAR[+r]||RAR[0]).c;sub=(RAR[+r]||RAR[0]).n+' · '+(i+1)+' / '+opts.length;
     }else{
      const it=hero.eq&&hero.eq[s];
      name=it?'Eget · '+it.b:'Eget';
      col=it?(RAR[it.r]||RAR[0]).c:'#a89c88';
      sub=(it?(RAR[it.r]||RAR[0]).n:'inget buret')+' · '+(i+1)+' / '+opts.length;
     }
     rows.append(pick(SLN[s],name,col,sub,opts.length>1,d=>{
      i=(i+d+opts.length)%opts.length;
      TM.sel[s]=opts[i];
      renderPnl();
     }));
    }
    pnlB.append(el('div',{className:'barbMain'},rows,preview(tmLookAll)));
    return;
   }
   TM.on=0;
   if(!barbAp)barbAp=hero.app.slice();
   const ap=barbAp;
   pnlB.append(topBar(
    'Bläddra med pilarna · spara för 50 guld · du har '+hero.gold+' guld',
    Bt('Spara · 50 guld',()=>{
     if(hero.gold<50){msg('Inte nog med guld');return}
     hero.gold-=50;hero.app=ap.slice();barbAp=null;dirty=1;msg('Snyggt!');closePnl();
    },'gold',hero.gold<50),
    Bt('Avbryt',()=>{barbAp=null;closePnl()})));
   const rows=el('div',{className:'barbRows'});
   const fields=[
    ['Kön',GEN,9,0],['Frisyr',HS,0,0],['Hårfärg',HC,1,1],
    ...((ap[9]|0)!==1?[['Skägg',BD,2,0]]:[]),
    ['Krigsmålning',TP,3,0],['Ögon',EC,4,1],['Kropp',BOD,5,0],
    ['Horn',HRN,6,0],['Svans',TAIL,7,0],['Ärr',SCAR,8,0]];
   for(const [label,list,idx,sw] of fields){
    const cur=Math.min(list.length-1,Math.max(0,ap[idx]|0));
    rows.append(pick(label,sw?'Färg '+(cur+1):list[cur],'#f3ead8',(cur+1)+' / '+list.length,list.length>1,d=>{
     const j=(cur+d+list.length)%list.length;
     if(idx===9)setGen(ap,j);else ap[idx]=j;
     renderPnl();
    },sw?list[cur]:null));
   }
   pnlB.append(el('div',{className:'barbMain'},rows,
    preview(()=>Object.assign({},LK,{ap:ap.slice()}))));
  };
  window.__tmogState=()=>({on:TM.on,sel:{...TM.sel},cost:cost(),changed:changed(),
   opts:Object.fromEntries(SLOTS_TM.map(s=>[s,optsFor(s)]))});
  window.__barbState=()=>({tab:barbTab,ap:barbAp?barbAp.slice():null,
   scrollH:pnl.scrollHeight,clientH:pnl.clientHeight,
   scrollW:pnl.scrollWidth,clientW:pnl.clientWidth});
 }catch(e){}
})();

/* ===== Ping-mätare i minimapen bredvid tiden (Robin 2026-12-13 00:07/00:16) =====
   Mäter verklig rundtur mot RTDB via room.ping() varannan sekund, glidande
   medel så värdet inte hoppar. Grön <80, gul <150, röd över. "— ms" om
   RTDB inte är ansluten. Värdet ritas av minimap-wrappern nere i minimapen — vid öppen RTC-länk
   visar samma plats RTC-rundturen i stället (v585). */
(function(){
 try{
  const el={textContent:'— ms',style:{color:'#a89c88'}};
  window.__pingVal={text:'— ms',color:'#a89c88'};
  let avg=null,busy=false;
  const tick=async()=>{
   if(busy||document.hidden)return;
   if(!document.body.classList.contains('playing'))return;
   if(typeof room==='undefined'||!room||!room.ping){avg=null;el.textContent='— ms';el.style.color='#a89c88';window.__pingVal={text:el.textContent,color:el.style.color};return}
   busy=true;
   let v=null;try{v=await room.ping()}catch(e){}
   busy=false;
   if(v===null||!isFinite(v)){avg=null;el.textContent='— ms';el.style.color='#a89c88';window.__pingVal={text:el.textContent,color:el.style.color};return}
   avg=avg===null?v:avg*.6+v*.4;
   const ms=Math.round(avg);
   el.textContent=ms+' ms';
   el.style.color=ms<80?'#7ee787':ms<150?'#ffd76a':'#ff8a8a';
   window.__pingVal={text:el.textContent,color:el.style.color};
  };
  setInterval(tick,2000);setTimeout(tick,800);
  window.__pingState=()=>({avg,text:el.textContent,color:el.style.color});
 }catch(e){}
})();

/* ===== Ingen runring (Robin 2026-12-15) + ingen aura vid simning =====
   Runringen under egen figur och andra spelare (v504) är borttagen på
   Robins val. Kvar: vid simning döljs auran (lk.au strippas ur looken)
   och kommer tillbaka på land. */
(function(){
 try{
  const prev=drawHero;
  drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
   const l=lk||{};
   let look=lk;
   if(l.sw&&!l.mo&&l.au){look=Object.assign({},l);delete look.au;}
   return prev.call(this,x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref);
  };
 }catch(e){}
})();

/* ===== Roll/dash synlig för andra spelare (Robin 2026-12-15) =====
   lk.rl fanns i lkFull men LKF uppdaterades aldrig vid rollstart, så
   andra spelare såg nästan aldrig rullen. Uppdatera LKF vid start, under
   rullen (så förloppet syns) och vid slut; presence skickar lk vid
   ändring. Block/parering syntes redan via lk.pb. */
(function(){
 try{
  const prev=roll;
  roll=function(){
   const was=P.roll,r=prev.apply(this,arguments);
   try{
    if(!was&&P.roll){
     LKF=lkFull();
     const m=(P.roll.m||.38)*1000;
     [90,180].forEach(d=>{if(d<m)setTimeout(()=>{try{if(hero)LKF=lkFull()}catch(e){}},d)});
     setTimeout(()=>{try{if(hero)LKF=lkFull()}catch(e){}},m+30);
    }
   }catch(e){}
   return r;
  };
 }catch(e){}
})();

/* ===== WebRTC arena/duell + dungeon/grupp (Robin godkände 2026-12-13, dungeon 2026-12-14) =====
   Accelerationslager ovanpå Firebase, inte ersättning: positioner + combat-events
   går direkt peer-till-peer när datakanalen fungerar, Firebase-presence/events
   fortsätter parallellt som fallback. Misslyckad länk = dagens lagg, aldrig
   försvunna spelare. Arena/duell: 1 länk mot motståndaren. Dungeon: mesh mot
   gruppmedlemmar (max 5, alltså max 4 länkar) i samma dungeon-zon (Valvets djup
   dung1-5 inkl. Mytisk+/Rift samt VD-dungeonerna). Signaling via Firebase-events
   (topic 'rtc', identitet via bryggans by-kontroll), gratis STUN, ingen TURN
   (~20-35 % av mobilspelare får då ingen direktlänk och stannar på Firebase).
   Invasion (Robin 2026-12-15): inne i röda cirkeln mesh mot andra spelare
   i cirkeln (närmaste, max 8 länkar totalt), lämnar man cirkeln kopplas
   länkarna ner. Samma positioner/combat som dungeon.
   Öppen värld (Robin 2026-12-23, v669): mesh mot närmaste spelarna i
   samma zon (max 8 totalt, 1600 px in / 1900 px ut-hysteres, party i
   samma zon prioriteras oavsett avstånd). Positioner avståndsstyrt
   16/33/50 ms, stilla hjärtslag 250 ms. Firebase kvar som fallback.
   Combat-events på reliable-kanalen: PvP-träffar (arena/duell), heal/spx
   (sköld/HoT) riktade till en länkad gruppmedlem, samt mob-events (skada/kill/
   hån) som kopia till länkarna med dedupe mot Firebase-kopian (_rs i onMob).
   Mottagarkontrollerna är exakt desamma som Firebase-vägen (onPvp/onHeal/onSpx/
   onMob med healSenderOk m.fl.) — datakanalen är ingen genväg runt dem.
   Stäng av med ?nortc=1. Mätning: ms-värdet i minimapen (v585, samma
   plats/stil som Firebase-pingen) + localStorage. */
(function(){
 try{
  if(typeof RTCPeerConnection==='undefined')return;
  if(/[?&]nortc=1/.test(location.search))return;
  const STUN=[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun.l.google.com:19302'}];
  const links=new Map(),pendingOffers=new Map();
  let attached=false,mobSeq=0;
  const stats=(()=>{try{return JSON.parse(localStorage.getItem('mv_rtc_stats')||'{}')}catch(e){return{}}})();
  const saveStats=()=>{try{localStorage.setItem('mv_rtc_stats',JSON.stringify(stats))}catch(e){}};
  const bump=k=>{stats[k]=(stats[k]||0)+1;saveStats()};
  const open=L=>!!(L&&L.posCh&&L.posCh.readyState==='open');
  const evOpen=L=>!!(L&&L.evCh&&L.evCh.readyState==='open');
  /* v585 · ingen separat indikator: RTC-rundturen (värsta öppna länken)
     publiceras till minimapens ms-plats, samma utseende som pingen.
     Utan färsk pong (6 s) faller minimapen tillbaka på Firebase-pingen. */
  window.__rtcVal=null;
  function ind(){
   /* median av öppna länkar = typisk direktlänk (värsta länken av 8
      blåste upp siffran trots att närmaste spelarna var snabba) */
   const rs=[];
   for(const L of links.values())if(open(L)&&L.rtt!=null&&Date.now()-(L.rttAt||0)<6000)rs.push(L.rtt);
   const n=rs.length;
   if(!n){window.__rtcVal=null;return}
   rs.sort((a,b)=>a-b);const rtt=rs[(n-1)>>1];
   const ms=Math.round(rtt);
   window.__rtcVal={ms,color:ms<80?'#7ee787':ms<150?'#ffd76a':'#ff8a8a',at:Date.now(),n,total:links.size};
  }
  const emit=(L,d)=>{try{if(typeof room!=='undefined'&&room)room.emit('rtc',Object.assign({to:L.opp,sid:L.sid},d)).catch(()=>{})}catch(e){}};
  function cleanup(L){
   if(L.pc){try{L.pc.close()}catch(e){}}
   L.pc=null;L.posCh=null;L.evCh=null;L.sid=null;L.rtt=null;L.rttAt=0;L.pendingIce=[];L.remoteSet=false;L.seenSeq=new Set();
  }
  function wire(L,ch,kind){
   ch.onmessage=e=>{
    let d;try{d=JSON.parse(e.data)}catch(err){return}
    if(!d||links.get(L.opp)!==L)return;
    if(kind==='pos'){
     /* samma kontroller som onPeers: känd peer, samma zon, giltig position */
     const q=(typeof peers!=='undefined')&&peers.get(L.opp);
     const pvOk=typeof PV!=='undefined'&&PV.on&&q&&q._pres&&q._pres.pv&&q._pres.pv.i===PV.inst;
     const duOk=typeof DU!=='undefined'&&DU.on&&q&&q._pres&&q._pres.du&&q._pres.du.mid===DU.mid;
     if(!q||typeof Z==='undefined'||!Z||(q.z!==Z.z&&!pvOk&&!duOk))return;
     if(!Number.isFinite(d.x)||!Number.isFinite(d.y))return;
     const cx=Math.max(-2000,Math.min(14000,d.x)),cy=Math.max(-2000,Math.min(14000,d.y));
     q.tx=cx;q.ty=cy;
     if(Number.isFinite(d.f))q.f=d.f;
     if(Number.isFinite(d.hp))q.hp=Math.max(0,Math.min(1,d.hp));
     if(Number.isFinite(d.sw)&&d.sw!==q.lsw){q.lsw=d.sw;q.swing=.25}
     q.dead=!!d.d;q.seenAt=performance.now();
     if(typeof peerSample==='function')peerSample(q,{x:cx,y:cy,ts:Number.isFinite(d.ts)?d.ts:undefined});
    }else{
     if(d.k==='ping'){if(evOpen(L))try{L.evCh.send(JSON.stringify({k:'pong',t:d.t}))}catch(e){}return}
     if(d.k==='pong'){const v=Date.now()-d.t;if(v>=0&&v<10000){L.rtt=L.rtt==null?v:L.rtt*.6+v*.4;L.rttAt=Date.now()}ind();return}
     if(typeof d.seq==='number'){if(L.seenSeq.has(d.seq))return;L.seenSeq.add(d.seq);if(L.seenSeq.size>300)L.seenSeq=new Set([...L.seenSeq].slice(-150))}
     if(d.k==='pvp'){
      /* samma mottagarkontroller som Firebase-vägen: onPvp gör alla grindar */
      if(typeof onPvp==='function')onPvp({data:{to:(typeof myLab!=='undefined'?myLab:'me'),d:d.d,shieldReply:d.shieldReply===true,ax:d.ax,ay:d.ay},peer:L.opp,sameTab:false});
     }else if(d.k==='ev'&&d.data&&typeof d.data==='object'){
      /* identiteten är bunden via signaleringen (bryggans by-kontroll mot
         peer-noden); by sätts från peer-noden så healSenderOk:s kontroll
         körs exakt som på Firebase-vägen */
      const q=(typeof peers!=='undefined')&&peers.get(L.opp);
      const m={data:d.data,peer:L.opp,sameTab:false,by:q?q.by:undefined};
      if(d.topic==='heal'&&typeof onHeal==='function')onHeal(m);
      else if(d.topic==='spx'&&typeof onSpx==='function')onSpx(m);
      else if(d.topic==='mob'&&typeof onMob==='function')onMob(m);
      else if(d.topic==='duel'&&typeof DU!=='undefined'&&DU.onEvent)DU.onEvent(m);
     }
    }
   };
   ch.onopen=()=>{ind();if(kind==='pos')bump('ok')};
   ch.onclose=()=>ind();
  }
  async function makeOffer(L,restart){
   if(!L.pc||!L.initiator||links.get(L.opp)!==L)return;
   L.lastOffer=Date.now();
   try{
    const offer=await L.pc.createOffer(restart?{iceRestart:true}:undefined);
    await L.pc.setLocalDescription(offer);
    emit(L,{k:'offer',sdp:L.pc.localDescription});
   }catch(e){}
  }
  function start(peerId,ctx){
   const old=links.get(peerId);if(old)cleanup(old);
   const L={opp:peerId,ctx,pc:null,posCh:null,evCh:null,sid:Math.random().toString(36).slice(2,10),
    initiator:String(typeof myLab!=='undefined'?myLab:'')<String(peerId),
    rtt:null,lastTry:Date.now(),lastOffer:0,pendingIce:[],remoteSet:false,seq:0,seenSeq:new Set()};
   links.set(peerId,L);
   bump('try');
   L.pc=new RTCPeerConnection({iceServers:STUN,iceCandidatePoolSize:4,bundlePolicy:'max-bundle'}); /* pool = snabbare länkuppbyggnad */
   /* kanaler före offer (iOS-krav) — bara initiatorn skapar, svararen får dem */
   if(L.initiator){
    L.posCh=L.pc.createDataChannel('pos',{ordered:false,maxRetransmits:0});
    L.evCh=L.pc.createDataChannel('ev',{ordered:true});
    wire(L,L.posCh,'pos');wire(L,L.evCh,'ev');
   }
   L.pc.ondatachannel=e=>{if(e.channel.label==='pos'){L.posCh=e.channel;wire(L,L.posCh,'pos')}else if(e.channel.label==='ev'){L.evCh=e.channel;wire(L,L.evCh,'ev')}ind()};
   L.pc.onicecandidate=e=>{if(e.candidate)emit(L,{k:'ice',cand:e.candidate})};
   L.pc.oniceconnectionstatechange=()=>{
    if(!L.pc||links.get(L.opp)!==L)return;
    const st=L.pc.iceConnectionState;
    if(st==='failed'){bump('fail');if(L.initiator)makeOffer(L,true)}
    else if(st==='disconnected'){setTimeout(()=>{if(L.pc&&L.pc.iceConnectionState==='disconnected'&&L.initiator)makeOffer(L,true)},3000)}
    ind();
   };
   if(L.initiator)makeOffer(L,false);
   else if(pendingOffers.has(peerId)){const m=pendingOffers.get(peerId);pendingOffers.delete(peerId);onSignal(m)}
   ind();
  }
  async function onSignal(m){
   const d=m.data||{};
   if(m.sameTab||d.to!==(typeof myLab!=='undefined'?myLab:null))return;
   const L=links.get(m.peer);
   if(!L||!L.pc){if(d.k==='offer')pendingOffers.set(m.peer,m);return}
   try{
    if(d.k==='offer'&&!L.initiator){
     L.sid=d.sid||L.sid;
     await L.pc.setRemoteDescription(d.sdp);L.remoteSet=true;
     for(const c of L.pendingIce)try{await L.pc.addIceCandidate(c)}catch(e){}
     L.pendingIce=[];
     const ans=await L.pc.createAnswer();
     await L.pc.setLocalDescription(ans);
     emit(L,{k:'answer',sdp:L.pc.localDescription});
    }else if(d.k==='answer'&&L.initiator){
     await L.pc.setRemoteDescription(d.sdp);L.remoteSet=true;
     for(const c of L.pendingIce)try{await L.pc.addIceCandidate(c)}catch(e){}
     L.pendingIce=[];
    }else if(d.k==='ice'&&d.cand){
     if(L.remoteSet)try{await L.pc.addIceCandidate(d.cand)}catch(e){}
     else L.pendingIce.push(d.cand);
    }
   }catch(e){}
  }
  /* PvP-träffar via reliable-kanalen när den är öppen, annars Firebase som förut */
  if(typeof pvpHit==='function'){
   const _pvpHit=pvpHit;
   pvpHit=function(q,d){
    const L=q&&links.get(q.id);
    if(L&&evOpen(L)){
     try{
      if(typeof notePvpHit==='function')notePvpHit(q.id);
      const shielded=!!(q.lk?.ds||(q.lk?.combatFx&&(typeof combatFx!=='undefined'&&(combatFx.immune|combatFx.absorb))));
      L.evCh.send(JSON.stringify({k:'pvp',d:Math.round(d),shieldReply:shielded,ax:Math.round(P.x),ay:Math.round(P.y),seq:++L.seq}));
      return;
     }catch(e){}
    }
    return _pvpHit.apply(this,arguments);
   };
  }
  /* combat-events via reliable-kanalen. Anropas innerst i bryggans emit, så
     alla räknar-wrappers (mätare/hot/raidlogg) ovanför redan har kört.
     heal/spx riktade till länkad medlem: bara RTC (som PvP-träffar).
     mob är broadcast: RTC-kopia till länkarna + Firebase som förut för alla
     andra i zonen; mottagaren dedupe:ar på _rs så skadan aldrig dubblas. */
  window.__rtcSend=(topic,data)=>{
   try{
    if(!data||typeof data!=='object')return false;
    if(topic==='heal'||topic==='spx'){
     const L=data.to&&links.get(data.to);
     if(L&&evOpen(L)){L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));return true}
     return false;
    }
    /* Marshmallow Duel (v635, Robin: duellen ska ha RTC): riktade träffar
       (hit/bothit med to) går bara via RTC när länken är öppen, annars
       Firebase som förut. Broadcast (pick/tnt/mine/shot) stannar på
       Firebase så alla i matchen får dem. */
    if(topic==='duel'&&data.to){
     const L=links.get(data.to);
     if(L&&evOpen(L)){L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));return true}
     return false;
    }
    if(topic==='mob'&&typeof Z!=='undefined'&&Z&&data.z===Z.z){
     let sent=false;
     for(const L of links.values())if((L.ctx==='dungeon'||L.ctx==='invasion'||L.ctx==='world'||L.ctx==='bg')&&evOpen(L)){
      if(!sent)data._rs=++mobSeq;
      try{L.evCh.send(JSON.stringify({k:'ev',topic,data,seq:++L.seq}));sent=true}catch(e){}
     }
    }
   }catch(e){}
   return false;
  };
  /* vilka länkar ska finnas just nu: arenamotståndare/duell + gruppmedlemmar
     i samma dungeon-zon */
  const inDungeon=z=>!!z&&((typeof isDung==='function'&&isDung(z))||(typeof vdz==='function'&&vdz(z))||(typeof isRaidZ==='function'&&isRaidZ(z))); /* raid-instans: samma party-mesh som dungeon; q.z===Z.z nedan garanterar samma instans */
  const desired=()=>{
   const want=new Map();
   try{
    if(typeof AR!=='undefined'&&AR.m&&!AR.m.bot&&AR.m.opp&&AR.m.state!=='done')want.set(AR.m.opp,'arena');
    else if(typeof P!=='undefined'&&P.duel&&P.duel.with)want.set(P.duel.with,'arena');
    if(typeof PV!=='undefined'&&PV.on&&typeof P!=='undefined'&&P.party&&Array.isArray(P.party.mem)&&P.party.mem.length>1){
     for(const x of P.party.mem){
      if(!x||x.p===myLab||want.has(x.p))continue;
      const q=(typeof peers!=='undefined')&&peers.get(x.p);
      if(q&&!q.bot&&q._pres&&q._pres.pv&&q._pres.pv.i===PV.inst)want.set(x.p,'provning');
      if(want.size>=4)break;
     }
    }
    /* Marshmallow Duel: mesh mot matchens spelare (max 5 länkar) */
    if(typeof DU!=='undefined'&&DU.on&&typeof peers!=='undefined'){
     for(const f of DU.fighters){
      if(!f.peer||want.has(f.peer))continue;
      const q=peers.get(f.peer);
      if(q&&!q.bot&&q._pres&&q._pres.du&&q._pres.du.mid===DU.mid)want.set(f.peer,'duel');
      if(want.size>=5)break;
     }
    }
    if(typeof Z!=='undefined'&&Z&&inDungeon(Z.z)&&typeof P!=='undefined'&&P.party&&Array.isArray(P.party.mem)&&P.party.mem.length>1){
     for(const x of P.party.mem){
      if(!x||x.p===myLab||want.has(x.p))continue;
      const q=(typeof peers!=='undefined')&&peers.get(x.p);
      if(q&&!q.bot&&q.z===Z.z)want.set(x.p,'dungeon');
      if(want.size>=4)break;
     }
    }
    /* invasionens röda cirkel: mesh mot spelare inne i cirkeln.
       Hysteres 640 in / 700 ut så länkarna inte fladdrar på kanten. */
    if(typeof Z!=='undefined'&&Z&&typeof P!=='undefined'&&typeof peers!=='undefined'){
     const c=(typeof window!=='undefined'&&window.__invCircle)?window.__invCircle():null;
     if(c&&c.z===Z.z){
      const had=[...links.values()].some(L=>L.ctx==='invasion');
      const dMe=Math.hypot(P.x-c.x,P.y-c.y);
      if(dMe<=(had?c.r+60:c.r)){
       const cand=[];
       for(const q of peers.values()){
        if(!q||q.bot||q.z!==Z.z||want.has(q.id))continue;
        const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
        if(!Number.isFinite(px)||!Number.isFinite(py))continue;
        const dc=Math.hypot(px-c.x,py-c.y),lim=links.has(q.id)?c.r+60:c.r;
        if(dc<=lim)cand.push({id:q.id,d:Math.hypot(px-P.x,py-P.y)});
       }
       cand.sort((a,b)=>a.d-b.d);
       for(const x of cand){if(want.size>=8)break;want.set(x.id,'invasion')}
      }
     }
    }
    /* slagfältet (punkt 8): mesh mot närmaste i SAMMA match — q.z==='bg'
       gäller bara samma instans (annan match har effektiv zon bg#<id>),
       grupp först, max 8 länkar, 1600 in / 1900 ut som öppen värld.
       PvP-träffar går via pvpHit-wrappen, positioner via pos-kanalen,
       Firebase kvar som fallback. */
    if(typeof Z!=='undefined'&&Z&&Z.z==='bg'&&typeof P!=='undefined'&&typeof peers!=='undefined'){
     const cand=[];
     const partyIds=new Set((P.party&&Array.isArray(P.party.mem))?P.party.mem.map(x=>x&&x.p):[]);
     for(const q of peers.values()){
      if(!q||q.bot||q.dummy||q.fake||q.z!=='bg'||want.has(q.id))continue;
      const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
      if(!Number.isFinite(px)||!Number.isFinite(py))continue;
      const d=Math.hypot(px-P.x,py-P.y),lim=links.has(q.id)?1900:1600;
      if(d<=lim||partyIds.has(q.id))cand.push({id:q.id,d,party:partyIds.has(q.id)?0:1});
     }
     cand.sort((a,b)=>a.party-b.party||a.d-b.d);
     for(const x of cand){if(want.size>=8)break;want.set(x.id,'bg')}
    }
    /* öppen värld: närmaste i samma zon, max 8 totalt. Dungeon/raid/
       provning/duell/arena har egna mesh ovan och fylls inte här. */
    if(want.size<8&&typeof Z!=='undefined'&&Z&&typeof P!=='undefined'&&typeof peers!=='undefined'
       &&!inDungeon(Z.z)&&Z.z!=='bg'&&!(typeof DU!=='undefined'&&DU.on)&&!(typeof PV!=='undefined'&&PV.on)
       &&!(typeof AR!=='undefined'&&AR.m)){
     const cand=[];
     const partyIds=new Set((P.party&&Array.isArray(P.party.mem))?P.party.mem.map(x=>x&&x.p):[]);
     for(const q of peers.values()){
      if(!q||q.bot||q.dummy||q.fake||q.z!==Z.z||want.has(q.id))continue;
      const px=Number.isFinite(q.tx)?q.tx:q.x,py=Number.isFinite(q.ty)?q.ty:q.y;
      if(!Number.isFinite(px)||!Number.isFinite(py))continue;
      const d=Math.hypot(px-P.x,py-P.y),lim=links.has(q.id)?1900:1600;
      if(d<=lim||partyIds.has(q.id))cand.push({id:q.id,d,party:partyIds.has(q.id)?0:1});
     }
     cand.sort((a,b)=>a.party-b.party||a.d-b.d);
     for(const x of cand){if(want.size>=8)break;want.set(x.id,'world')}
    }
   }catch(e){}
   return want;
  };
  setInterval(()=>{
   try{
    if(!attached&&typeof room!=='undefined'&&room&&room.on){room.on('rtc',onSignal,()=>{});attached=true}
    const want=desired(),can=typeof myLab!=='undefined'&&myLab&&myLab!=='me';
    for(const [id,L] of [...links])if(!want.has(id)){cleanup(L);links.delete(id)}
    if(can)for(const [id,ctx] of want){
     const L=links.get(id);
     if(!L)start(id,ctx);
     else{
      L.ctx=ctx;
      if(!open(L)&&L.initiator&&Date.now()-L.lastOffer>1500)makeOffer(L,false); /* offer kan ha kommit innan motparten var redo */
      else if(!open(L)&&Date.now()-L.lastTry>20000)start(id,ctx); /* nytt försök om länken aldrig kom upp */
     }
    }
    ind();
   }catch(e){}
  },250);
  /* positioner avståndsstyrt till varje öppen länk (v669): tick 16 ms,
     närmaste (<900 px) varje tick, <1600 px var 33:e, längre var 50:e.
     Stilla (samma paket) = hjärtslag 250 ms i stället för 33 ms-ström —
     mindre radio/batteri och snabbare där det syns. Firebase-presence
     fortsätter parallellt som fallback för olänkade. */
  let lastPosS='',lastPosAt=0;
  setInterval(()=>{
   if(!links.size||typeof P==='undefined'||typeof Z==='undefined'||!Z||typeof hero==='undefined'||!hero)return;
   let s=null;
   if(typeof DU!=='undefined'&&DU.on){const me=DU.fighters.find(f=>f.me);
    if(me)s=JSON.stringify({x:Math.round(me.x),y:Math.round(me.y),f:me.dir,
     hp:Math.max(0,me.hp)/100,sw:Math.round(me.wk),d:me.dead?1:0,ts:Math.round(performance.now())})}
   if(!s&&typeof PV!=='undefined'&&PV.on&&PV.p)s=JSON.stringify({x:Math.round(PV.p.x),y:Math.round(PV.p.y),f:PV.p.dir,
    hp:1,sw:Math.round(PV.p.wk),d:PV.p.dead>0?1:0,ts:Math.round(performance.now())});
   if(!s)s=JSON.stringify({x:Math.round(P.x),y:Math.round(P.y),f:Math.round(P.face*100)/100,
    hp:Math.round(Math.max(0,P.hp)/S.mhp*100)/100,sw:P.swc,d:P.dead>0?1:0,ts:Math.round(performance.now())});
   const now=performance.now();
   /* ts ändras varje tick: jämför utan ts för stilla-detektering */
   const core=s.replace(/,"ts":\d+/,'');
   const moved=core!==lastPosS;
   if(!moved&&now-lastPosAt<250)return;
   for(const L of links.values())if(open(L)){
    let rate=16;
    if((L.ctx==='world'||L.ctx==='bg')&&typeof peers!=='undefined'){const q=peers.get(L.opp);
     if(q){const d=Math.hypot((Number.isFinite(q.tx)?q.tx:q.x)-P.x,(Number.isFinite(q.ty)?q.ty:q.y)-P.y);
      rate=d<900?16:d<1600?33:50}}
    if(moved&&now-(L.posAt||0)<rate)continue;
    L.posAt=now;
    try{L.posCh.send(s)}catch(e){}
   }
   if(moved){lastPosS=core;lastPosAt=now}
  },16);
  setInterval(()=>{for(const L of links.values())if(evOpen(L))try{L.evCh.send(JSON.stringify({k:'ping',t:Date.now()}))}catch(e){}},500); /* färskare ms-siffra, litet paket */
  document.addEventListener('visibilitychange',()=>{
   if(document.visibilityState==='visible')for(const L of links.values())if(!open(L)&&L.initiator)makeOffer(L,true);
  });
  window.__rtc=()=>{
   const ls=[...links.values()].map(L=>({opp:L.opp,ctx:L.ctx,open:open(L),evOpen:evOpen(L),rtt:L.rtt,initiator:L.initiator,
    ice:L.pc?L.pc.iceConnectionState:null,conn:L.pc?L.pc.connectionState:null}));
   const first=ls[0]||{};
   return {opp:first.opp||null,open:ls.some(l=>l.open),evOpen:ls.some(l=>l.evOpen),rtt:first.rtt!=null?first.rtt:null,
    initiator:!!first.initiator,stats,ice:first.ice||null,conn:first.conn||null,links:ls};
  };
 }catch(e){}
})();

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
{const _trV=travel;travel=function(to,o){try{if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))&&lvLocked()&&!P._wagon&&!(typeof GM!=='undefined'&&GM.on)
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

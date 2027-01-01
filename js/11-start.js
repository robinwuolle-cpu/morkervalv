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
 if(!event.persisted&&hero&&room?.leave)room.leave()?.catch(()=>{});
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

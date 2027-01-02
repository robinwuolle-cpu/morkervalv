/* Mörkervalv · input.js — input: tangenter, touch, interaktionsknapp, fiske
   Utbruten ur js/3-strid.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/3-strid.js; flytta inte script-taggen. */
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
bAtk.addEventListener('pointermove',e=>{if(!AIM||!AIM.atk||AIM.id!==e.pointerId)return;let dx=e.clientX-AIM.ox,dy=e.clientY-AIM.oy;const d=Math.hypot(dx,dy);if(d<12){AIM.v=null;return}const f=Math.min(1,(d-12)/78);AIM.v={x:dx/d*f,y:dy/d*f};AIM.ever=1});/* center=under karaktären */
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


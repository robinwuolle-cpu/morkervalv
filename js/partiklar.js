/* Mörkervalv · partiklar — adaptiva partikeleffekter (Performance Update steg 4)
   FPS-nivåer för KOSMETISKA partiklar: Ultra 100 % (55+ fps), High 75 % (45-54),
   Medium 50 % (30-44), Low 25 % (<30). Spelarens val i grafikinställningarna
   (SETG.fxm: auto/lo/me/hi/ul, sparas i mv-set som förut); Auto följer
   genomsnittlig FPS över flera sekunder med hysteresis (upp-trösklar 58/48/33
   mot ned-trösklar 55/45/30), ett steg i taget och gradvis skal-återställning,
   så nivån aldrig växlar konstant fram och tillbaka.
   VIKTIGT: bara kosmetiska partiklar skalas via pCount()/pKeep() i choke-points
   (emit/PT, amb, gP-dekor, fx damm/gnistor, spår, lootgnistor, kritter).
   Bossmekanik, AoE-markeringar/telegrafer (UTG), projektiler, debuffs,
   heliga sköldar (SHD) och ring/beam/boom/shock/pillar/cone-fx rörs ALDRIG —
   de går inte genom de här grindarna. Vid tvivel: behåll effekten oskalad.
   SETG.lowfx är härledd: 1 bara på Low-nivån (DPR/skuggor som förut på låga
   effekter), annars 0. Ersätter den gamla binära latchen som sänkte till låga
   effekter vid <38 fps och aldrig återställde. Inga nya beroenden; samspelar
   med js/pool.js (poolade objekt skapas bara för partiklar som släpps igenom). */
const PTIER={lo:{i:0,s:.25,n:'Low'},me:{i:1,s:.5,n:'Medium'},hi:{i:2,s:.75,n:'High'},ul:{i:3,s:1,n:'Ultra'}};
const PTIER_K=['lo','me','hi','ul'];
/* Stor canvas (surfplatta OCH laptop/PC, Robin 2026-12-22 gammal laptop)
   startar på Medium i stället för Ultra och klättrar gradvis om FPS
   håller — annars hinner den bli varm/tung innan Auto hunnit sänka.
   Liten canvas (mobil) startar som förut på Ultra. */
function pStartTier(){try{return innerWidth*innerHeight>9e5?'me':'ul'}catch(e){return'ul'}}
const PADAPT={tier:pStartTier(),scale:0,fps:60,downT:0,upT:0,cool:0,changes:0,_lt:''};
PADAPT.scale=PTIER[PADAPT.tier].s;
function pMode(){try{const m=typeof SETG!=='undefined'&&SETG.fxm;return PTIER[m]?m:'auto'}catch(e){return'auto'}}
function pTier(){const m=pMode();return m==='auto'?PADAPT.tier:m}
function pScale(){const m=pMode();const b=m==='auto'?PADAPT.scale:PTIER[m].s;return b*[1,.7,.45,.25][THERM.lvl]}
/* 1 Termisk Auto-regulator (Robin 2026-12-22): mobilen blev mindre varm
   efter v657 — nästa steg sänker INNAN den hinner bli varm. Mäter verklig
   framekostnad (fcA, update+draw ms) varje frame oavsett fps-tak: ihållande
   >17 ms i 3 s trappas nivån upp (DPR-tak 1,5->1,25->1,0 + färre kosmetiska
   partiklar via pScale), <11 ms i 15 s trappas den ned igen. Bara Auto;
   manuellt grafikval respekteras. Telegrafer/stridsläsbarhet rörs aldrig. */
const THERM={lvl:0,hot:0,cool:0,changes:0};
function thermLvl(){return pMode()==='auto'?THERM.lvl:0}
function thermDPRCap(){return [99,1.5,1.25,1][thermLvl()]}
function thermTick(rdt,fc){
 if(pMode()!=='auto'||!(rdt>0)||!(fc>0))return;
 if(fc>17){THERM.hot+=rdt;THERM.cool=0}else if(fc<11){THERM.cool+=rdt;THERM.hot=0}else{THERM.hot=Math.max(0,THERM.hot-rdt);THERM.cool=0}
 let nl=THERM.lvl;
 if(THERM.hot>=3&&nl<3)nl++;
 else if(THERM.cool>=15&&nl>0)nl--;
 if(nl!==THERM.lvl){THERM.lvl=nl;THERM.hot=0;THERM.cool=0;THERM.changes++;perfFlatSync();if(typeof resize==='function')try{resize()}catch(e){}}
}
/* Skala ett antal kosmetiska partiklar; stokastisk avrundning så små utsläpp
   (1-2 st) också följer andelen över tid i stället för att alltid bli 0/1. */
function pCount(n){const s=pScale();if(s>=1)return n;const v=n*s;return Math.floor(v)+(Math.random()<v%1?1:0)}
/* Grind för en enstaka kosmetisk partikel. */
function pKeep(){return Math.random()<pScale()}
function pReset(){THERM.lvl=0;THERM.hot=0;THERM.cool=0;PADAPT.tier=pStartTier();PADAPT.scale=PTIER[PADAPT.tier].s;PADAPT.downT=0;PADAPT.upT=0;PADAPT.cool=0}
/* lowfx följer Low-nivån; resize vid nivåbyte (DPR följer nivån i Auto:
   Medium sänker redan DPR, se gfxDPR i js/10-v11.js). */
/* 10 Billigare CSS: platta paneler (ingen backdrop-blur, mindre skuggor)
   på Low/Medium/termisk>=1 — blur över spelcanvas är dyr mobil-GPU. */
function perfFlatSync(){try{const flat=PTIER[pTier()].i<=1||thermLvl()>=1||(typeof GQ==='function'&&GQ()<=1);document.body.classList.toggle('perf-flat',flat)}catch(e){}}
function pSetLow(){perfFlatSync();
 if(typeof SETG==='undefined')return;
 const lo=pTier()==='lo'?1:0,t=pTier();
 if(SETG.lowfx!==lo||PADAPT._lt!==t){SETG.lowfx=lo;PADAPT._lt=t;if(typeof resize==='function')try{resize()}catch(e){}}
}
/* Kallas varje frame från perfTick (js/8-v7-v9.js) med verklig frame-tid och
   momentan FPS. Genomsnittet är ett exponentiellt medelvärde med ~1,5 s
   tidskonstant (effektivt fönster flera sekunder). Ned ett steg efter 1,2 s
   under tröskeln, upp ett steg efter 10 s över upp-tröskeln (stannar nere längre, ingen pendling på svag laptop), med cooldown —
   återställningen är alltså gradvis (Low->Medium->High->Ultra) och en kort
   FPS-dipp eller topp byter aldrig nivå. Skalan glider mot nivåns värde
   (snabbare ned än upp) så mängden inte poppar. */
function pTick(rdt,fpsInst){
 if(rdt<=0||!(fpsInst>0))return;
 PADAPT.fps+=(fpsInst-PADAPT.fps)*(1-Math.exp(-rdt/1.5));
 if(pMode()!=='auto')return;
 const f=PADAPT.fps,i=PTIER[PADAPT.tier].i;
 PADAPT.cool=Math.max(0,PADAPT.cool-rdt);
 let want;
 if(f<30)want=0;
 else if(f<45)want=Math.min(i,1);
 else if(f<48)want=Math.min(i,2);
 else if(f<55)want=2;
 else if(f<58)want=Math.max(i,2);
 else want=3;
 if(want<i){
  PADAPT.upT=0;PADAPT.downT+=rdt;
  if(PADAPT.downT>=1.2&&PADAPT.cool<=0){PADAPT.tier=PTIER_K[i-1];PADAPT.downT=0;PADAPT.cool=1.2;PADAPT.changes++;pSetLow()}
 }else if(want>i){
  PADAPT.downT=0;PADAPT.upT+=rdt;
  if(PADAPT.upT>=10&&PADAPT.cool<=0){PADAPT.tier=PTIER_K[i+1];PADAPT.upT=0;PADAPT.cool=5;PADAPT.changes++;pSetLow()}
 }else{PADAPT.downT=0;PADAPT.upT=0}
 const target=PTIER[PADAPT.tier].s;
 PADAPT.scale+=(target-PADAPT.scale)*(1-Math.exp(-rdt*(target<PADAPT.scale?1.8:.35)));
 if(Math.abs(target-PADAPT.scale)<.005)PADAPT.scale=target;
}

/* Steg 2 (Robin 2026-12-22): shadowBlur är bland det dyraste på svag
   integrerad grafik. På Low/Medium (manuell eller Auto-nivå) tvingas
   shadowBlur till 0 i ALLA canvas-kontexter — projektiler, blixtar,
   beam, ögon, vapenglöd m.m. (131 ställen) grindas på en gång utan att
   röra varje ritställe. High/Ultra behåller glöden som förut. Bara
   kosmetisk glöd försvinner; själva effekten ritas alltid. */
try{
 const _sbDesc=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'shadowBlur');
 if(_sbDesc&&_sbDesc.set&&_sbDesc.configurable){
  Object.defineProperty(CanvasRenderingContext2D.prototype,'shadowBlur',{
   configurable:true,enumerable:_sbDesc.enumerable,
   get(){return _sbDesc.get.call(this)},
   set(v){_sbDesc.set.call(this,PTIER[pTier()].i<=1?0:v)}
  });
 }
}catch(e){}

/* 1 Prestandamätare + 8 Sval/Balanserad/Max + 9 tillgänglighet (Robin
   2026-12-22 "Kör alla"). Mätaren visar var framekostnaden går (logik/
   ritning/HUD/nätverk) + termisk nivå/DPR/FPS så värme går att felsöka
   på riktig enhet i stället för att gissa. Bara mätning, ingen styrning. */
const PERF={upd:0,draw:0,hud:0,net:0,netN:0,frames:0};
function perfMark(k,ms){if(!(ms>=0))return;PERF[k]=PERF[k]*.92+ms*.08}
function perfNet(n){PERF.netN++;PERF.net=PERF.net*.92+(n||0)*.08}
function perfText(){let dpr=0;try{dpr=DPR}catch(e){}
 return 'logik '+PERF.upd.toFixed(1)+' ms · ritning '+PERF.draw.toFixed(1)+' ms · övrigt '+PERF.hud.toFixed(1)+' ms · presence '+Math.round(PERF.net)+' B ('+PERF.netN+') · termisk '+thermLvl()+' · DPR '+dpr.toFixed(2)+' · '+pTier()+(Number.isFinite(window.__pingVal)?' · ping '+Math.round(window.__pingVal)+' ms':'')}
function gfxPreset(){try{const f=SETG.fxm||'auto',b=SETG.bsp||'auto';if(f==='lo'&&b==='pa')return'sval';if(f==='ul'&&b==='av')return'max';if(f==='auto'&&b==='auto')return'bal';return'anp'}catch(e){return'bal'}}
function gfxPresetSet(v){try{SETG.gfx=v;
 if(v==='sval'){SETG.fxm='lo';SETG.bsp='pa'}
 else if(v==='max'){SETG.fxm='ul';SETG.bsp='av'}
 else{SETG.fxm='auto';SETG.bsp='auto'}
 pReset();pSetLow();perfFlatSync();if(typeof saveSet==='function')saveSet();if(typeof resize==='function')resize()}catch(e){}}
function a11ySync(){try{document.body.classList.toggle('a11y-big',!!SETG.a11y);document.body.classList.toggle('a11y-cb',!!SETG.cb)}catch(e){}}
function telFill(a){try{if(SETG.cb)return 'rgba(0,114,178,'+a+')'}catch(e){}return 'rgba(255,60,30,'+a+')'}
function telStroke(){try{if(SETG.cb)return 'rgba(240,228,66,.95)'}catch(e){}return 'rgba(255,90,50,.85)'}

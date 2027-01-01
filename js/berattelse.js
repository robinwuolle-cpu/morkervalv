/* Mörkervalv · berattelse.js — loremusik/berättarröst, huvudberättelsen
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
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


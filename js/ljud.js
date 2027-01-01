/* Mörkervalv · ljud.js — ljudmotor, ljudeffekter, miljöljud, musik per zon
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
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


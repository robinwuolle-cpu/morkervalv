/* Mörkervalv · klass-effekter.js — paladin-effekter, buffs/debuffs, rullning, förmågeträd-grunder
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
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

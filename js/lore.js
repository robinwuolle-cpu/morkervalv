/* Mörkervalv · lore.js — introfilm/lore-cinematic för nya hjältar
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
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


/* Mörkervalv · figurer.js — figurer i blockstil, riddjur/figurer 360 grader
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== figurer i blockstil: framifrån, enkla former, tjocka konturer =================== */
function cbRR(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function cbF(c,lw){g.fillStyle=c;g.fill();g.strokeStyle=OL;g.lineWidth=lw||2;g.stroke()}
/* vapen i blockstil, ritas längs +x från handen */
function cbWeapon(wb,wr,lk,tm,c){const rc=wr>=2?RAR[wr].c:null,metal=rc?shadeC(rc,.35):'#c3cdd8',metalS=rc?shadeC(rc,-.15):'#8b98a8',wood='#7a3f1e';const pts=[];
 const handle=(l,w)=>{cbRR(-4,-w/2,l+4,w,w/2);cbF(wood,1.6)};
 if(wb==='Svärd'){handle(6,3.2);cbRR(5,-4.8,3,9.6,1.2);cbF(metalS,1.6);g.beginPath();g.moveTo(8,-2.6);g.lineTo(26,-2.6);g.lineTo(30,0);g.lineTo(26,2.6);g.lineTo(8,2.6);g.closePath();cbF(metal,1.7);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(9,-1.6,16,1.1);g.beginPath();g.arc(-4.6,0,2.2,0,7);cbF(metalS,1.4);for(let i=0;i<5;i++)pts.push([10+i*4.5,0])}
 else if(wb==='Yxa'){handle(26,3.2);g.beginPath();g.moveTo(16,-2);g.quadraticCurveTo(20,-11,27,-13);g.quadraticCurveTo(25,-1,27,11);g.quadraticCurveTo(20,9,16,2);g.closePath();cbF(metal,1.7);g.fillStyle=metalS;g.fillRect(15,-2.6,6,5.2);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(24.5,-8,1.3,15);pts.push([22,-8],[25,0],[22,8])}
 else if(wb==='Klubba'){handle(18,3.2);g.beginPath();g.arc(22,0,6.4,0,7);cbF(metalS,1.7);g.fillStyle=metal;for(let i=0;i<6;i++){const an=i*1.047+.3;g.beginPath();g.moveTo(22+Math.cos(an)*5,Math.sin(an)*5);g.lineTo(22+Math.cos(an)*10,Math.sin(an)*10);g.lineTo(22+Math.cos(an+.35)*5,Math.sin(an+.35)*5);g.closePath();cbF(metal,1.3)}g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(20,-2,2,0,7);g.fill();pts.push([22,0])}
 else if(wb==='Dolk'){handle(4,3);cbRR(3.5,-3.6,2.4,7.2,1);cbF(metalS,1.4);g.beginPath();g.moveTo(6,-2);g.lineTo(16,-1.2);g.lineTo(19,0);g.lineTo(16,1.2);g.lineTo(6,2);g.closePath();cbF(metal,1.6);pts.push([10,0],[15,0])}
 else if(wb==='Glaiv'){handle(5,3);g.beginPath();g.moveTo(4,-3);g.quadraticCurveTo(16,-14,26,-6);g.quadraticCurveTo(16,-8,8,0);g.quadraticCurveTo(16,8,26,6);g.quadraticCurveTo(16,14,4,3);g.closePath();cbF(rc?metal:'#9fe09a',1.6);pts.push([16,-8],[22,-6],[16,8],[22,6])}
 else if(wb==='Båge'){g.save();g.rotate(-Math.PI/2);g.lineCap='round';g.strokeStyle=OL;g.lineWidth=5;g.beginPath();g.arc(0,-6,17,.35,Math.PI-.35);g.stroke();g.strokeStyle=rc||wood;g.lineWidth=2.8;g.stroke();
  const a0=.35,x1=Math.cos(a0)*17,y1=-6+Math.sin(a0)*17;g.strokeStyle='#efe6d2';g.lineWidth=.9;g.beginPath();g.moveTo(x1,y1);g.lineTo(-x1,y1);g.stroke();g.restore();pts.push([0,0])}
 else if(wb==='Stav'){cbRR(-10,-1.9,40,3.8,1.9);cbF(wood,1.6);g.strokeStyle='#d9a441';g.lineWidth=1.2;for(const x of [-2,8,18])g.beginPath(),g.moveTo(x,-2),g.lineTo(x+2,2),g.stroke();
  const oc=wr>=2?RAR[wr].c:(c.gc||'#8fb0ff');g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7+Math.sin(tm*3)*.2;g.drawImage(spr(oc),20,-14,28,28);g.restore();g.beginPath();g.arc(34,0,5,0,7);cbF(shadeC(oc,.35),1.5);g.fillStyle='#fff';g.beginPath();g.arc(32.5,-1.6,1.5,0,7);g.fill();pts.push([34,0])}
 else{handle(6,3.2);g.beginPath();g.moveTo(8,-2.4);g.lineTo(24,-2.4);g.lineTo(27,0);g.lineTo(24,2.4);g.lineTo(8,2.4);g.closePath();cbF(metal,1.6)}
 if(lk.wf&&typeof wfx==='function'&&pts.length)wfx(lk.wf,pts,tm);
 {const an={'Svärd':[15,0,.55],'Yxa':[22,0,.55],'Klubba':[22,0,.55],'Dolk':[11,0,.48],
   'Glaiv':[15,0,.55],'Stav':[34,0,.55],'Båge':[-8,0,.5]}[wb];
  if(an&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'vapen',wb,wr),an[0],an[1],an[2],wr>=1?RAR[wr].c:'#e2b04d',null)}}

/* =================== riddjur som kan vridas runt 360 grader =================== */
/* tw: 0 = mot kameran, ±π/2 = profil, ±π = bort. Delar placeras med (framåt, sida, höjd) och sorteras efter djup. */
function drawMount3(k,tw,wk,tm,mv){const m=MOUNTS[k];if(!m)return null;
 if(k==='skelett'){
 const st=Math.sin(tw),ct=Math.cos(tw),P=(f,s,h)=>[f*st-s*ct,-h+(f*ct+s*st)*.45,f*ct+s*st],parts=[],add=(z,fn)=>parts.push({z,fn}),phase=mv?wk*1.6:0;
 const line=(a,b,w,col)=>{g.lineCap='round';g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const armor=(a,b,w)=>{line(a,b,w+3,'#15111e');line(a,b,w,'#393143');line(a,b,w*.45,'#655079')};
 const jewel=(p,r)=>{g.save();g.translate(p[0],p[1]);g.beginPath();g.moveTo(0,-r);g.lineTo(r*.7,0);g.lineTo(0,r);g.lineTo(-r*.7,0);g.closePath();g.fillStyle='#bd62ff';g.fill();g.restore()};
 for(const sd of [-1,1])for(let i=0;i<4;i++){const f=12-i*8,ph=phase+i*Math.PI+ (sd>0?Math.PI:0),stride=mv?Math.cos(ph)*5:Math.sin(tm*1.6+i*1.7+sd)*.65,lift=mv?Math.max(0,Math.sin(ph))*3:Math.max(0,Math.sin(tm*1.6+i*1.7+sd))*.45,a=P(f,sd*6,12),b=P(f+2,sd*17,15),e=P(f+stride-3,sd*24,2+lift);add(b[2],()=>{armor(a,b,6);armor(b,e,4.5);jewel(b,2.5)})}
 for(let i=0;i<5;i++){const f=-17+i*7,a=P(f-4,0,13),b=P(f+4,0,13);add(a[2],()=>{armor(a,b,20-i*.7);jewel(P(f,0,23),2.6)})}
 for(const sd of [-1,1]){const a=P(12,sd*7,12),b=P(22,sd*15,9),e=P(32,sd*17,8),q=mv?Math.sin(phase)*1.5:Math.sin(tm*2)*2;add(b[2],()=>{armor(a,b,7);armor(b,e,12);for(const j of [-1,1]){const tip=P(41,sd*17+j*(5+q),7);armor(e,tip,6);line(e,tip,2.5,'#a34cf0')}})}
 const sway=Math.sin(tm*.95)*.055,tailBase=[[-18,13],[-32,20],[-39,33],[-37,45],[-29,49],[-22,42]],tail=tailBase.map(([f,h])=>P(-18+(f+18)*Math.cos(sway), (f+18)*Math.sin(sway),h));
 const tailZ=ct>=0?-0.8:90;add(tailZ,()=>{for(let i=0;i<tail.length-1;i++){armor(tail[i],tail[i+1],9-i*.7);jewel(tail[i+1],3)}line(tail[4],tail[5],7,'#a34cf0');jewel(tail[5],4)});
 const head=P(19,0,12);add(head[2],()=>{armor(P(11,0,13),head,15);for(const sd of [-1,1])jewel(P(22,sd*4,15),2.5)});
 const seat=P(0,0,23);add(0,()=>{cbRR(seat[0]-8,seat[1]-3,16,6,2);cbF('#b28b42',1.3);cbRR(seat[0]-6,seat[1]-3,12,4,2);cbF('#50345e',.7)});
 parts.sort((a,b)=>a.z-b.z);g.save();g.scale(1.55,1.55);g.save();g.globalAlpha*=.25;g.fillStyle='#111019';g.beginPath();g.ellipse(0,0,30,13,0,0,7);g.fill();g.restore();for(const p of parts)if(p.z<4)p.fn();g.restore();return ()=>{g.scale(1.55,1.55);for(const p of parts)if(p.z>=4)p.fn()};
 }

 if(k==='hast'){
 const st=Math.sin(tw),ct=Math.cos(tw),phase=mv?wk*1.7:tm*.8,amp=mv?5:2.1;
 const P=(f,s,h)=>[f*st-s*ct,-h+(f*ct+s*st)*.45,f*ct+s*st];
 const pts=Array.from({length:35},(_,i)=>{const t=i/34,f=27-79*t,s=Math.sin(t*9-phase)*amp*Math.min(1,Math.abs(t-.34)*5),r=(6.5-4.9*t)*Math.min(1,(1-t)*12+.15),u=Math.max(0,1-t/.22),h=r+(23+(mv?0:Math.sin(tm*1.5)*1.2))*u*u*(3-2*u);return {p:P(f,s,h),r,ground:P(f,s,0)}});
 const parts=[];const line=(a,b,w,col)=>{g.lineCap='round';g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 for(const [lo,hi] of [[0,1],[1,2]]){const seg=[];for(let i=0;i<34;i++){const a=pts[i],b=pts[i+1],z=(a.p[2]+b.p[2])/2;if((z<4?0:1)===lo)seg.push([a,b])}if(seg.length)parts.push({z:lo===0?-1:4,fn:()=>{for(const [a,b] of seg)line(a.p,b.p,a.r*2+2,'#142d25');for(const [a,b] of seg)line(a.p,b.p,a.r*2,'#28734e');for(const [a,b] of seg)line([a.p[0],a.p[1]-a.r*.35],[b.p[0],b.p[1]-b.r*.35],a.r*.8,'#55986a');for(const [a,b] of seg){if(![7,13,20,26,31].includes(pts.indexOf(a)))continue;const dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;g.save();g.globalAlpha*=.48;line([a.p[0]-nx*a.r*.83,a.p[1]-ny*a.r*.83],[a.p[0]+nx*a.r*.83,a.p[1]+ny*a.r*.83],1.3,'#174c39');g.restore()}}})}
 const head=pts[0].p,hs=Math.sin(-phase)*amp,hh=mv?0:Math.sin(tm*1.5)*1.2,muzzle=P(33,hs,24+hh);parts.push({z:ct>=0?100: -0.5,fn:()=>{line(head,muzzle,15,'#142d25');line(head,muzzle,12,'#39875b');line(head,muzzle,5,'#72a879');for(const sd of [-1,1]){const e=P(28,sd*4+hs,29+hh);g.save();g.globalAlpha*=Math.max(0,Math.min(1,(sd*st+.35+Math.max(0,ct)*.7)/.5));g.fillStyle='#eac34b';g.beginPath();g.ellipse(e[0],e[1],2.1,1.6,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(e[0]-.45,e[1]-1.3,.9,2.6);g.restore()} }});
 const seat=P(0,0,11);parts.push({z:0,fn:()=>{cbRR(seat[0]-7,seat[1]-3,14,6,2);cbF('#69452e',1.4)}});
 parts.sort((a,b)=>a.z-b.z);g.save();g.scale(1.55,1.55);g.save();g.globalAlpha*=.25;for(let i=0;i<34;i++)line(pts[i].ground,pts[i+1].ground,Math.max(1,pts[i].r*1.6),'#101916');g.restore();for(const p of parts)if(p.z<4)p.fn();g.restore();return ()=>{g.scale(1.55,1.55);for(const p of parts)if(p.z>=4)p.fn()};
 }

 if(k==='grip'){
 /* Gripen (Robin 2026-12-13): orn fram (krokig nabb, orontofsar,
    fjaderkrage, klor), lejon bak (tassar, svanstofs), lagerdelade
    fjader-vingar som faller naturligt. Samma projektion som ovriga
    riddjur; sadeln pa samma hojd, ryttarbenen ororda. */
 const st=Math.sin(tw),ct=Math.cos(tw);
 const P=(f,s,h)=>{const D=f*ct+s*st;return[f*st-s*ct,-h+D*.45,D]};
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 const cap=(a,b,w,col,lw)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||1.8)*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
 const ball=(p,r,col,lw)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);cbF(col,lw||1.8)};
 const poly=(pts,col,lw)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts.slice(1))g.lineTo(q[0],q[1]);g.closePath();cbF(col,lw||1.6)};
 /* fjader: droppform fran bas a till spets b, bredd w, morkare spetsband */
 const feather=(a,b,w,col,tip)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
  const m1=[a[0]+dx*.45+nx*w,a[1]+dy*.45+ny*w],m2=[a[0]+dx*.45-nx*w,a[1]+dy*.45-ny*w];
  g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(m1[0],m1[1],b[0],b[1]);g.quadraticCurveTo(m2[0],m2[1],a[0],a[1]);g.closePath();cbF(col,1.5);
  if(tip){const t0=[a[0]+dx*.72,a[1]+dy*.72],tw2=w*.62;
   g.beginPath();g.moveTo(t0[0]+nx*tw2,t0[1]+ny*tw2);g.quadraticCurveTo(a[0]+dx*.9+nx*w*.3,a[1]+dy*.9+ny*w*.3,b[0],b[1]);
   g.quadraticCurveTo(a[0]+dx*.9-nx*w*.3,a[1]+dy*.9-ny*w*.3,t0[0]-nx*tw2,t0[1]-ny*tw2);g.closePath();g.fillStyle=tip;g.fill()}
  g.strokeStyle='rgba(90,64,32,.45)';g.lineWidth=.9;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const bob=mv?Math.abs(Math.sin(wk*1.5))*1.4:Math.sin(tm*2)*.5;
 const bh=18+bob,flap=Math.sin(tm*(mv?9:6.5)),run=mv?wk*1.5:0;
 const cream='#f3ead8',creamD='#e2d2ae',tan=m.c,tanD=shadeC(tan,-.28),gold='#d9a441',goldD='#a8742a';
 /* vingar: rot bakom sadeln, primar- + sekundarfjadrar i solfjader,
    tackfjadrar i fjallrader langs framkanten. Bada bakom ryttaren
    (z tak 3.5), bortre vingen morkare och bakom kroppen. */
 for(const sd of [-1,1]){
  const lift=flap*(mv?13:10),near=sd*st;
  const sh=P(3,sd*5,bh+9),el=P(-3,sd*17,bh+17+lift*.75),wr=P(-10,sd*28,bh+14+lift);
  const z=Math.max(-9,Math.min(3.5,near*16-1));
  add(z,()=>{
   const c1=near<-.25?creamD:cream,c2=near<-.25?'#cbb384':'#e8d5ae',tip=near<-.25?'#8a6a42':'#a67c4a';
   /* sekundarer langs underarmen, primarer fran handleden */
   for(let i=0;i<5;i++){const u=i/4;
    const base=[el[0]+(wr[0]-el[0])*u,el[1]+(wr[1]-el[1])*u];
    const t=P(-15-u*9,sd*(24+u*7),bh+3+lift*.85-u*2);
    feather(base,t,3.6-u*.5,i%2?c2:c1,tip)}
   for(let i=0;i<4;i++){const u=i/3;
    const base=[sh[0]+(el[0]-sh[0])*u,sh[1]+(el[1]-sh[1])*u];
    const t=P(-13-u*3,sd*(15+u*9),bh+4+lift*.7);
    feather(base,t,3.4,i%2?c1:c2,tip)}
   /* arm + tackfjaderfjall */
   cap(sh,el,5.2,c2,1.4);cap(el,wr,3.8,c2,1.2);
   for(let i=0;i<6;i++){const u=i/5;
    const a=[sh[0]+(wr[0]-sh[0])*u,sh[1]+(wr[1]-sh[1])*u+2.2];
    g.beginPath();g.ellipse(a[0],a[1],3.2-u*.8,1.9-u*.4,Math.atan2(wr[1]-sh[1],wr[0]-sh[0]),0,7);cbF(i%2?c2:c1,.8)}
   ball(sh,3.6,c1,1.3)});
 }
 /* ben: fram = ornklor (fjadrad overdel, fjallig guld underdel,
    tre krokiga klor), bak = lejonben med tass. I flygning strommar
    benen bakat, idle hanger de med latt gung. */
 const legDefs=[[10,-5,1],[10,5,1],[-11,-5,0],[-11,5,0]];
 legDefs.forEach(([fw,sd,front],i)=>{
  const ph=mv?Math.sin(run+(i%2?Math.PI:0)+(front?0:1.2))*2.2:Math.sin(tm*2.2+i*1.7)*.8;
  const back=mv?5:0,top=P(fw,sd,bh-3);
  const knee=P(fw-(front?back*.5:3.5+back*.4)+ph*.4,sd,bh-11),foot=P(fw-back+ph+(front?0:1),sd,Math.max(1.5,bh-17));
  add(foot[2]-.5,()=>{
   if(front){
    cap(top,knee,6.2,cream,1.7);
    g.strokeStyle='rgba(160,128,78,.8)';g.lineWidth=1.2;for(let j=0;j<3;j++){const u=.18+j*.3,a=[top[0]+(knee[0]-top[0])*u,top[1]+(knee[1]-top[1])*u];g.beginPath();g.arc(a[0],a[1],2.7-j*.4,.15*Math.PI,.85*Math.PI);g.stroke()}
    cap(knee,foot,3.6,gold,1.3);
    g.strokeStyle=goldD;g.lineWidth=1;for(let j=1;j<4;j++){const u=j/4,a=[knee[0]+(foot[0]-knee[0])*u,knee[1]+(foot[1]-knee[1])*u];g.beginPath();g.moveTo(a[0]-1.8,a[1]);g.lineTo(a[0]+1.8,a[1]+.8);g.stroke()}
    /* klor: tre krokiga, spridda i sidled + en bakat */
    for(const cs of [-1,0,1]){
     const tip=P(fw-back+ph+4.6,sd+cs*2.6,Math.max(.6,bh-19.5));
     const mid=P(fw-back+ph+3.4,sd+cs*2.2,Math.max(1,bh-17.6));
     g.beginPath();g.moveTo(foot[0],foot[1]);g.quadraticCurveTo(mid[0],mid[1],tip[0],tip[1]);
     g.quadraticCurveTo(mid[0]-1.2,mid[1]+1.6,foot[0]-.6,foot[1]+1.6);g.closePath();cbF('#5a4630',1)}
   }else{
    cap(top,knee,6.8,tan,1.8);cap(knee,foot,4.4,tanD,1.4);
    const paw=P(fw-back+ph+2,sd,Math.max(1.2,bh-17.6));
    g.save();g.translate(paw[0],paw[1]);g.beginPath();g.ellipse(0,0,4.6,3,0,0,7);cbF(tan,1.5);
    g.strokeStyle=tanD;g.lineWidth=1.1;for(const tx of [-1.8,0,1.8]){g.beginPath();g.moveTo(tx,-1.6);g.lineTo(tx,1.8);g.stroke()}g.restore();
   }});
 });
 /* svans: lejonsvans med mork tofs, gungar */
 const sway=Math.sin(tm*2.4)*2.4,tb=P(-15,0,bh+3),tm1=P(-23,sway*.6,bh+1),tt=P(-28,sway,bh+8);
 add(tb[2]-1,()=>{cap(tb,tm1,3.8,tan,1.5);cap(tm1,tt,3,tan,1.3);
  feather(tt,[tt[0]+sway*.4,tt[1]-7],3.4,'#5a3d22','#3c2814')});
 /* kropp: lejonbak, fjadrad ornbrost fram, fjall pa brost/axlar */
 add(0,()=>{
  cap(P(-13,0,bh),P(8,0,bh+1),19.5,tan,2.2);
  ball(P(-11,0,bh+1),9.6,tan,2);
  cap(P(6,0,bh+1),P(13,0,bh+3),16.5,cream,2);
  g.fillStyle='rgba(90,58,28,.18)';g.beginPath();g.ellipse(...(()=>{const q=P(-4,0,bh-6);return[q[0],q[1],15,4.5]})(),0,0,7);g.fill();
  /* fjallrader pa brostet, synliga framifran/diagonal */
  for(let r=0;r<3;r++)for(let j=-2;j<=2;j++){
   const q=P(13.5-r*2.2,j*3.4,bh+6-r*4.2);
   if(q[2]<-3)continue;
   g.beginPath();g.arc(q[0],q[1],2.7,0.15*Math.PI,0.85*Math.PI);g.strokeStyle='rgba(160,128,78,.75)';g.lineWidth=1.3;g.stroke()}
  /* overgang fjader->pals: oregelbunden kant mitt pa kroppen */
  for(let j=-2;j<=2;j++){const q=P(2.5+((j+2)%2)*1.6,j*3.6,bh+7-Math.abs(j)*1.2);
   if(q[2]<-3)continue;ball(q,2.9,j%2?creamD:cream,1)}
  /* sadel: filt med guldtrim + lader sadel med sadelknapp/bakvalv */
  for(const sd of [-1,1]){
   const a=P(-6.5,sd*6.8,bh+7.5),b=P(6.5,sd*6.8,bh+7.5),c=P(6,sd*8.6,bh-1),d=P(-6,sd*8.6,bh-1);
   if(a[2]<-4&&sd*st<0)continue;
   poly([a,b,c,d],'#8a2432',1.6);
   g.strokeStyle='#d9a441';g.lineWidth=1.6;g.beginPath();g.moveTo(d[0],d[1]);g.lineTo(c[0],c[1]);g.stroke();
   const gm=P(0,sd*8.8,bh+2.5);if(gm[2]>-2){g.beginPath();g.moveTo(gm[0],gm[1]-2.4);g.lineTo(gm[0]+2,gm[1]);g.lineTo(gm[0],gm[1]+2.4);g.lineTo(gm[0]-2,gm[1]);g.closePath();cbF('#d9a441',1)}}
  const s=P(0,0,bh+9.5);
  cbRR(s[0]-7,s[1]-2.6,14,5.4,2.4);cbF('#6b3a22',1.6);
  cbRR(s[0]-5.4,s[1]-3.4,10.8,3.4,1.8);cbF('#8a5230',1.2);
  const pom=P(6.4,0,bh+11),can=P(-6.4,0,bh+11.4);
  ball(can,2.5,'#6b3a22',1.3);ball(pom,2.2,'#6b3a22',1.3);ball(pom,1.1,'#d9a441',.8);
 });
 /* hals + huvud: orn med krokig nabb, bryn, blick, orontofsar */
 const hd=P(18,0,bh+15.5),nb=P(12,0,bh+4);
 add(hd[2],()=>{
  cap(nb,hd,8.6,cream,2);
  /* fjaderkrage runt halsbasen */
  for(let j=-2;j<=2;j++){const q=P(13.5,j*3.2,bh+6.5-Math.abs(j)*.8);
   if(q[2]<-3)continue;feather(q,[q[0]+j*1.2,q[1]+5.2],2.4,j%2?creamD:cream,'#d8bd8a')}
  ball(hd,6.4,cream,2);
  /* framvektor pa skarmen for nabb/ogon */
  let fx=st,fy=ct*.45;const fd=Math.hypot(fx,fy)||1;fx/=fd;fy/=fd;
  const px=-fy,py=fx;
  /* orontofsar */
  for(const sd of [-1,1]){
   const r=P(16.5,sd*3.4,bh+20.5);
   if(r[2]<-2.5)continue;
   feather(r,[r[0]-sd*ct*2.6-fx*2,r[1]-7.5],1.9,cream,'#c9a86a')}
  /* nabb: krokig, guld med mork spets */
  const bk2=.38+.62*Math.abs(st);
  const bk=[hd[0]+fx*4.6*bk2,hd[1]+fy*4.6*bk2-1.2];
  const tip=[hd[0]+fx*11*bk2,hd[1]+fy*11*bk2+1.6*bk2];
  const hook=[hd[0]+fx*9.4*bk2,hd[1]+fy*9.4*bk2+4.6*bk2];
  const low=[hd[0]+fx*4.2*bk2,hd[1]+fy*4.2*bk2+3.4*bk2];
  g.beginPath();g.moveTo(bk[0]+px*2.6*bk2,bk[1]+py*2.6*bk2);
  g.quadraticCurveTo(hd[0]+fx*9*bk2,hd[1]+fy*9*bk2-2.6*bk2,tip[0],tip[1]);
  g.quadraticCurveTo(hook[0],hook[1],low[0],low[1]);
  g.quadraticCurveTo(bk[0]-px*bk2,bk[1]-py*bk2+2*bk2,bk[0]+px*2.6*bk2,bk[1]+py*2.6*bk2);
  g.closePath();cbF(gold,1.7);
  g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo(hook[0],hook[1],hd[0]+fx*6.4*bk2,hd[1]+fy*6.4*bk2+3.6*bk2);
  g.quadraticCurveTo(hd[0]+fx*8.6*bk2,hd[1]+fy*8.6*bk2+.6,tip[0],tip[1]);g.closePath();g.fillStyle='#4a3418';g.fill();
  g.strokeStyle='rgba(90,58,20,.8)';g.lineWidth=1.2;g.beginPath();
  g.moveTo(bk[0]+px*2.2*bk2,bk[1]+py*2.2*bk2+1.6*bk2);g.quadraticCurveTo(hd[0]+fx*7.6*bk2,hd[1]+fy*7.6*bk2+2.2*bk2,low[0],low[1]);g.stroke();
  /* ogon: barnsten, bara synlig sida (bada framifran), argt bryn */
  for(const sd of [-1,1]){
   const e=P(20.5,sd*3.1,bh+17.5);
   if(!(sd*st>.15||ct>.35))continue;
   g.beginPath();g.arc(e[0],e[1],2,0,7);cbF('#e8a51e',1.1);
   g.fillStyle='#14100a';g.beginPath();g.arc(e[0]+fx*.7,e[1]+fy*.7,1.05,0,7);g.fill();
   g.fillStyle='#fff';g.beginPath();g.arc(e[0]+fx*.7-.5,e[1]+fy*.7-.6,.42,0,7);g.fill();
   g.strokeStyle='#8a6a42';g.lineWidth=1.5;g.lineCap='round';g.beginPath();
   g.moveTo(e[0]-fx*2.6-px*sd*1.4,e[1]-fy*2.6-py*sd*1.4-2.2);
   g.lineTo(e[0]+fx*2.4,e[1]+fy*2.4-1.1);g.stroke()}
 });
 parts.sort((a,b)=>a.z-b.z);
 const behind=parts.filter(p=>p.z<4),infront=parts.filter(p=>p.z>=4),S=1.55;
 g.save();g.scale(S,S);for(const p of behind)p.fn();g.restore();
 return infront.length?()=>{g.scale(S,S);for(const p of infront)p.fn()}:null;
 }

 const sT=Math.sin(tw),cT=Math.cos(tw),Q=.45;
 const P=(fw,sd,h)=>{const X=fw*sT-sd*cT,D=fw*cT+sd*sT;return[X,-h+D*Q,D]};// framåt, höger sida, höjd över marken
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 const cap=(a,b,w,col,lw)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||2)*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
 const ball=(p,r,col,lw)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);cbF(col,lw||2)};
 const run=mv?wk*1.5:0,sw=i=>mv?Math.sin(run+i)*5:0,bob=mv?Math.abs(Math.sin(run))*1.5:Math.sin(tm*2)*.4;
 const body=k==='skelett'?'#cfc8b4':m.c,dark=shadeC(body,-.3),mane=m.m;
 const horse=k==='hast'||k==='krigshast';
 const rap=k==='raptor'||k==='askodla',cat=k==='snoleopard'||k==='varg',bird=k==='grip';
 if(k==='manta'){const f=Math.sin(tm*4)*6;
  add(0,()=>{const n=P(18,0,18),b=P(-14,0,18),l=P(0,-24,18+f),r=P(0,24,18+f),t=P(-36,0,16);g.beginPath();g.moveTo(n[0],n[1]);g.quadraticCurveTo(r[0],r[1]-4,b[0],b[1]);g.quadraticCurveTo(l[0],l[1]-4,n[0],n[1]);g.closePath();cbF(body,2);
   g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(r[0],r[1]);g.lineTo(b[0],b[1]);g.lineTo(l[0],l[1]);g.closePath();cbF(body,2);cap(b,t,2.4,mane,1.4);
   for(const sd of [-6,6]){const e=P(14,sd,20);if(e[2]>-2){g.fillStyle=mane;g.beginPath();g.arc(e[0],e[1],1.8,0,7);g.fill()}}})}
 else{
  const bh=18+bob,front=P(rap?10:13,0,bh+2),back=P(rap?-9:-13,0,bh);
  // ben
  const legs=rap?[[2,-4],[2,4]]:[[11,-5],[11,5],[-11,-5],[-11,5]];
  legs.forEach(([fw,sd],i)=>{if(horse){const phase=run+(i>=2?1.7:0)+(i%2?.65:0),stride=mv?Math.cos(phase)*7:0,lift=mv?Math.max(0,Math.sin(phase))*5:0,top=P(fw,sd,bh-3),knee=P(fw+stride*.42+(i>=2?-2:1),sd,9+lift*.5),foot=P(fw+stride,sd,2+lift);add(top[2]-.5,()=>{cap(top,knee,5.5,body,1.5);cap(knee,foot,3.2,dark,1.3);cap(foot,P(fw+stride+1.5,sd,1+lift),4.4,'#292321',1)});return}const ph=sw(i%2?Math.PI:0)*((i>>1)?-1:1),top=P(fw,sd,bh-4),foot=P(fw+ph*.8,sd,Math.max(0,-ph*.3)+1.5);add(foot[2]-.5,()=>{cap(top,foot,rap?5:6.2,i<2||rap?body:dark,2);if(!rap&&!cat&&!bird){const h=P(fw+ph*.8,sd,0);cbRR(h[0]-3.5,h[1]-3.5,7,4,1.2);cbF(k==='skelett'?'#e8e1cf':'#2a1a10',1.4)}else{ball(foot,2.6,dark,1.4)}})});
  // svans
  const tb=P(rap?-9:-15,0,bh+2),tt=rap?P(-26,0,bh-2+Math.sin(tm*3)):cat?P(-24,0,bh+(k==='snoleopard'?12:4)+Math.sin(tm*3)*2):bird?P(-24,0,bh+6):P(-22,0,bh-8+Math.sin(tm*2)*1.5);
  add(tb[2]-1,()=>{if(horse){const mid=P(-22,Math.sin(tm*3)*2,bh-1),tip=P(-28-(mv?4:0),Math.sin(tm*3-1)*3,bh-11+(mv?3:0));cap(tb,mid,4.5,mane,1.5);cap(mid,tip,3.5,mane,1.3);return}cap(tb,tt,rap?6:k==='snoleopard'?4.6:bird?3:4,rap||cat?body:mane,1.8);if(bird){ball(tt,3,mane,1.4)}});
  // kropp
  const bw2=rap?3:cat?3.2:4.6,bodyBlob=()=>{const pts=[P(rap?-9:-13,-bw2,bh),P(rap?10:13,-bw2,bh+2),P(rap?10:13,bw2,bh+2),P(rap?-9:-13,bw2,bh)],r=rap?7.5:9.8;
   g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=r*2+4.4;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.closePath();g.stroke();g.fillStyle=body;g.fill();
   g.strokeStyle=body;g.lineWidth=r*2;g.stroke();g.lineJoin='miter';
   g.fillStyle='rgba(0,0,0,.16)';g.beginPath();const lo=[P(-12,-bw2,bh-5),P(12,-bw2,bh-4),P(12,bw2,bh-4),P(-12,bw2,bh-5)];g.moveTo(lo[0][0],lo[0][1]);for(const q of lo)g.lineTo(q[0],q[1]);g.closePath();g.fill()};
  add(0,()=>{bodyBlob();
   if(k==='skelett'){g.strokeStyle='#8a8a7a';g.lineWidth=1.4;for(let i=-9;i<=9;i+=4.5){const a=P(i,0,bh+7),b=P(i,0,bh-6);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
   if(k==='krigshast'){const a=P(-12,0,bh+5),b=P(12,0,bh+5);g.strokeStyle=OL;g.lineWidth=13;g.lineCap='butt';g.beginPath();g.moveTo(a[0],a[1]+4);g.lineTo(b[0],b[1]+4);g.stroke();g.strokeStyle=mane;g.lineWidth=10;g.stroke();g.strokeStyle='#e2b53a';g.lineWidth=1.4;g.beginPath();g.moveTo(a[0],a[1]+9);g.lineTo(b[0],b[1]+9);g.stroke()}
   if(k==='snoleopard'){g.fillStyle='#5a6a7a';for(const [fw,sd] of [[-8,3],[-2,-3],[4,4],[8,-2],[-5,-1]]){const s=P(fw,sd,bh+5);g.beginPath();g.arc(s[0],s[1],1.4,0,7);g.fill()}}
   if(k==='varg'||k==='askodla'){g.fillStyle=k==='varg'?'#ff5a1e':'#ff8a2e';for(let i=0;i<4;i++){const s=P(-10+i*6,0,bh+7);g.beginPath();g.moveTo(s[0]-3,s[1]+2);g.quadraticCurveTo(s[0],s[1]-8-Math.sin(tm*14+i)*3,s[0]+3,s[1]+2);g.fill()}}
   if(k==='hast'||k==='krigshast'||k==='skelett'||cat){/* sadel */const s=P(0,0,bh+8);if(horse){for(const sd of [-1,1]){const a=P(-5,sd*6,bh+4),b=P(5,sd*6,bh+4);cap(a,b,6,'#51382b',1.2);const u=P(1,sd*7,bh+3),v=P(1,sd*7,bh-5);cap(u,v,1.5,'#b68c52',.6)}}cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}
   if(bird){const f=Math.sin(tm*8);for(const sd of [-1,1]){const r0=P(2,sd*5,bh+5),r1=P(-6,sd*(24+8*Math.abs(cT)),bh+30+f*12),r2=P(-16,sd*16,bh+8);g.beginPath();g.moveTo(r0[0],r0[1]);g.quadraticCurveTo(r1[0],r1[1],r2[0],r2[1]);g.closePath();cbF(mane,1.8)}const s=P(0,0,bh+8);cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}});
  // hals och huvud
  const nb=P(rap?9:12,0,bh+3),hd=rap?P(19,0,bh+10):bird?P(17,0,bh+14):cat?P(19,0,bh+6):P(20,0,bh+17+(horse&&mv?Math.sin(run)*1.2:0)),mz=rap?P(28,0,bh+8):bird?P(23,0,bh+12):cat?P(25,0,bh+4):P(27,0,bh+12);
  add(hd[2],()=>{cap(nb,hd,horse?9:rap?7:cat?8:7,bird?mane:body,2);
   if(!rap&&!cat&&!bird){const m0=P(9,0,bh+8),m1=P(18,0,bh+22);g.strokeStyle=k==='skelett'?'#8a8a7a':mane;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}
   if(k==='krigshast'){const a=P(16,0,bh+18);cbRR(a[0]-3,a[1]-3,6,6,2);cbF('#8d949c',1.4)}
   cap(hd,mz,rap?7:bird?5:cat?7:7.6,bird?'#f3ead8':body,2);ball(hd,rap?5:cat?6:bird?6:5.6,bird?'#f3ead8':body,2);if(!rap&&!cat&&!bird){ball(mz,horse?4.1:3.6,shadeC(body,-.12),1.6);if(horse){for(const sd of [-1,1]){if(sd*sT<-.2&&cT<.3)continue;const n=P(28,sd*2,bh+12);ball(n,.8,'#292321',.3);const a=P(23,sd*3,bh+15),b=P(26,sd*3,bh+12);cap(a,b,1.1,'#67472d',.4)}}}
   if(bird){const b2=P(27,0,bh+11);g.beginPath();g.moveTo(mz[0],mz[1]-2);g.lineTo(b2[0],b2[1]);g.lineTo(mz[0],mz[1]+2);g.closePath();cbF('#e2b53a',1.2)}
   // öron / kam
   for(const sd of [-1,1]){const e=P(rap||bird?15:20,sd*2.6,bh+(rap?14:cat?12:22));const e2=P(rap||bird?13:19,sd*3,bh+(rap?19:cat?16:26));if(!rap&&!bird){g.beginPath();g.moveTo(e[0]-2,e[1]);g.lineTo(e2[0],e2[1]);g.lineTo(e[0]+2,e[1]);g.closePath();cbF(cat?body:dark,1.4)}}
   if(rap){const c0=P(15,0,bh+14),c1=P(10,0,bh+20);cap(c0,c1,3,mane,1.2)}
   // ögon
   for(const sd of [-1,1]){const e=P(rap?23:bird?20:cat?22:22,sd*2.9,bh+(rap?11:bird?15:cat?7:16));const vis=(sd*sT>-.2)||cT>.3;if(!vis)continue;g.fillStyle=k==='skelett'?'#4fd0ff':k==='varg'?'#ffd34d':'#111';if(k==='skelett'||k==='varg'){g.shadowColor=g.fillStyle;g.shadowBlur=5}g.beginPath();g.arc(e[0],e[1],1.5,0,7);g.fill();g.shadowBlur=0}})}
 parts.sort((a,b)=>a.z-b.z);
 const behind=parts.filter(p=>p.z<4),infront=parts.filter(p=>p.z>=4),S=1.55;
 g.save();g.scale(S,S);for(const p of behind)p.fn();g.restore();
 return infront.length?()=>{g.scale(S,S);for(const p of infront)p.fn()}:null}

/* =================== figurer som kan vridas runt 360 grader =================== */
/* t = vridning: 0 framifrån, ±π/2 profil, ±π bakifrån. Delar placeras på en cylinder runt figuren. */
function wing3(psi){const kx={},ox={},d={};for(const sd of [-1,1]){const lon=sd*(Math.PI/2+.55),v=lon+psi,x=Math.sin(v),z=Math.cos(v),r=cbRot(Math.PI+sd*.6,psi,6.5);kx[sd]=(x<0?-1:1)*Math.max(.22,Math.abs(x));ox[sd]=r.x;d[sd]=r.z*6.5+z*24}return{kx,ox,d}}
function cbRot(lon,psi,R){const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}}

/* 20 hjälmdesigner buren (Robin 2026-12-23): samma ornament som ikonen
   (iiHelmOrn i itemikoner.js), projicerat med psi så det följer huvudet
   runt alla 18 vinklar — sidoornament via cbRot, frontornament bara
   när ansiktet syns, kam smal framifrån/bred i profil. */
function cbHelmOrn(h,des,col,rare,tm,lk,face,fz,sT,sP,psi,W){
 if(!des)return;
 const A=W||rare||'#e2b53a',fv=face.z>-.25,fw=Math.max(.3,fz);
 const top=h==='Spetshatt'?-24:h==='Huva'?-21:-17,sideY=h==='Spetshatt'?-16:-11;
 const fx=face.x*.92,cx=-sT*3;
 const side=(sg,fn)=>{const r=cbRot(sg*Math.PI/2,psi,11.5);if(r.z<-.35)return;
  fn(r.x,Math.sign(r.x)||sg,.4+.6*Math.abs(r.x)/11.5)};
 const crest=fn=>{g.save();g.translate(cx,top);g.scale(.35+.65*sP,1);fn();g.restore()};
 if(des===1)for(const sg of[-1,1])side(sg,(x,o,k)=>{g.beginPath();g.moveTo(x,sideY);
   g.quadraticCurveTo(x+o*9*k,sideY-3,x+o*8*k,sideY-15);g.quadraticCurveTo(x+o*4*k,sideY-7,x-o*2,sideY-4);
   g.closePath();cbF(W||'#efe3c4',1.6)});
 else if(des===2)for(const sg of[-1,1])side(sg,(x,o,k)=>{for(let i=0;i<3;i++){
   g.beginPath();g.moveTo(x,sideY+4-i*2);g.lineTo(x+o*(13-i*2)*k,sideY-8-i*4);
   g.lineTo(x+o*(11-i*2)*k,sideY+2-i*2);g.closePath();cbF(W||(i%2?col:A),1.4)}});
 else if(des===3){for(let i=-2;i<=2;i++){const r=cbRot(i*.55,psi,11.5);if(r.z<-.3)continue;
   const hh=8-Math.abs(i)*1.6;g.beginPath();g.moveTo(r.x-2.6,top+3);g.lineTo(r.x,top-hh);
   g.lineTo(r.x+2.6,top+3);g.closePath();cbF(W||'#f2b04a',1.4);
   g.beginPath();g.arc(r.x,top-hh-1,1.5,0,7);cbF(A,1)}
  if(fv){g.beginPath();g.arc(fx,top+4,1.8,0,7);cbF(W||'#ff3b5a',1)}}
 else if(des===4)crest(()=>{for(let i=0;i<7;i++){const x=-9+i*3,hh=7+Math.sin(i/6*Math.PI)*6;
   g.beginPath();g.moveTo(x-1.8,3);g.lineTo(x,-hh);g.lineTo(x+1.8,3);g.closePath();
   cbF(W||(i%2?A:'#c22a3a'),1.2)}});
 else if(des===5&&fv){cbRR(fx-8.6*fw,-4,17.2*fw,13,3);cbF(W||(lk.set?col:'#6b7282'),1.7);
  g.fillStyle=W||'#14100c';for(const y of[0,4])for(const dx of[-4.5,0,4.5]){
   g.beginPath();g.ellipse(fx+dx*fw,y,1.7*fw,.85,0,0,7);g.fill()}}
 else if(des===6){g.beginPath();g.moveTo(cx-2.4,top+2);g.lineTo(cx,top-13);
  g.lineTo(cx+2.4,top+2);g.closePath();cbF(W||(lk.set?col:'#a9b8cf'),1.5);
  g.beginPath();g.arc(cx,top+2,2.6,0,7);cbF(A,1.2)}
 else if(des===7){g.save();g.translate(cx,top-6);g.scale(.5+.5*sP,1);
  g.beginPath();g.moveTo(4.5,-7);g.quadraticCurveTo(-2,-2,-2,3);g.quadraticCurveTo(-2,7,4.5,9);
  g.quadraticCurveTo(-3,7,-6,1);g.quadraticCurveTo(-3,-6,4.5,-7);g.closePath();cbF(W||'#f2d04a',1.4);
  g.beginPath();g.arc(6,-7,1.8,0,7);cbF(A,1);g.restore()}
 else if(des===8){for(let i=0;i<9;i++){const a=Math.PI+(i/8)*Math.PI;
   const r=cbRot(Math.cos(a)*1.25,psi,12);if(r.z<-.35)continue;
   g.beginPath();g.moveTo(r.x,top+4);g.lineTo(r.x+Math.cos(a)*5,top+4+Math.sin(a)*8);
   g.lineTo(r.x+2,top+4);g.closePath();cbF(W||'#ffd34d',1.1)}
  g.beginPath();g.arc(cx,top+1,4,0,7);cbF(W||'#ff8a1e',1.3)}
 else if(des===9){for(let ry=0;ry<3;ry++)for(let i=-2;i<=2;i++){
   const r=cbRot(i*.5+(ry%2)*.25,psi,11.8);if(r.z<.05)continue;
   g.beginPath();g.arc(r.x,-13+ry*5,3,0,Math.PI);cbF(W||(ry%2?'#4a7a55':'#355e40'),1)}
  g.beginPath();g.moveTo(cx-2,top+2);g.lineTo(cx,top-7);g.lineTo(cx+2,top+2);
  g.closePath();cbF(W||'#3fd07a',1.2)}
 else if(des===10){if(fv){g.beginPath();g.arc(fx,-11,4.6,0,7);cbF(W||'#e8e0cc',1.3);
   g.fillStyle=W||'#14100c';g.beginPath();g.arc(fx-1.7*fw,-11.6,1,0,7);g.arc(fx+1.7*fw,-11.6,1,0,7);g.fill()}
  for(const sg of[-1,1])side(sg,(x,o,k)=>{g.beginPath();g.moveTo(x,-4);
   g.lineTo(x+o*6*k,-8);g.lineTo(x+o*5*k,1);g.lineTo(x,2);g.closePath();cbF(W||'#e8e0cc',1.3)})}
 else if(des===11)crest(()=>{for(const [dx,hh,w] of[[-7,10,3],[0,15,3.6],[7,10,3],[-3.5,7,2.2],[3.5,7,2.2]]){
   g.beginPath();g.moveTo(dx-w,3);g.lineTo(dx,-hh);g.lineTo(dx+w,3);g.closePath();
   cbF(W||'#9fe8ff',1.3)}});
 else if(des===12)for(const sg of[-1,1])side(sg,(x,o,k)=>{for(let i=0;i<3;i++){
   g.beginPath();g.moveTo(x,sideY+5);g.quadraticCurveTo(x+o*(7+i*2)*k,sideY-6-i*3,x+o*3*k,sideY+7);
   g.closePath();cbF(W||['#3fd07a','#38bdf8','#ffd34d'][i],1.2)}});
 else if(des===13){for(let i=-3;i<=3;i++){const r=cbRot(i*.42,psi,11.8);if(r.z<.1)continue;
   g.strokeStyle=W||'#c8c8c8';g.lineWidth=1.2;g.beginPath();g.moveTo(r.x,-4);g.lineTo(r.x,4);g.stroke();
   g.beginPath();g.arc(r.x,5.2,1.1,0,7);cbF(W||'#9aa0a6',.8)}}
 else if(des===14){for(let i=-2;i<=2;i++){const r=cbRot(i*.5,psi,12.1);if(r.z<.1)continue;
   g.save();g.translate(r.x,-9.5);g.scale(Math.max(.3,r.z),1);
   g.fillStyle=W||'#241a2e';g.fillRect(-2.6,-3,5.2,6);
   g.fillStyle=A;g.font='800 5.5px sans-serif';g.textAlign='center';
   g.fillText('ᚱᚦᚨᛋᛏ'[i+2],0,2);g.restore()}}
 else if(des===15){if(fv){g.beginPath();g.ellipse(fx,-11,5.4*fw,3.2,0,0,7);cbF(W||'#f3ead8',1.3);
   g.beginPath();g.arc(fx,-11,2,0,7);cbF(A,1);g.beginPath();g.arc(fx,-11,.9,0,7);cbF(W||'#14100c',.8)}
  g.beginPath();g.moveTo(cx-1.8,top+2);g.lineTo(cx,top-6);g.lineTo(cx+1.8,top+2);
  g.closePath();cbF(A,1.1)}
 else if(des===16){const fl=(x,y,sc)=>{g.save();g.translate(x,y);g.scale(sc,sc);
   g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(5,-2,4,3);g.quadraticCurveTo(2,7,0,7);
   g.quadraticCurveTo(-2,7,-4,3);g.quadraticCurveTo(-5,-2,0,-9);g.closePath();cbF(W||'#ff8a2e',1.2);
   g.beginPath();g.moveTo(0,-3);g.quadraticCurveTo(2.4,1,0,5);g.quadraticCurveTo(-2.4,1,0,-3);
   g.closePath();cbF(W||'#ffd34d',.9);g.restore()};
  fl(cx,top-4,1.15);for(const sg of[-1,1])side(sg,x=>fl(x,top+3,.65))}
 else if(des===17){crest(()=>{for(const [dx,hh] of[[-8,8],[-4,12],[0,9],[4,13],[8,8]]){
   g.beginPath();g.moveTo(dx-1.8,3);g.lineTo(dx,-hh);g.lineTo(dx+1.8,3);g.closePath();
   cbF(W||'#dff2ff',1.2)}});
  for(const sg of[-1,1])side(sg,x=>{g.strokeStyle=W||'#dff2ff';g.lineWidth=1.2;
   for(let i=0;i<3;i++){const a=i*Math.PI/3;g.beginPath();
    g.moveTo(x-Math.cos(a)*3,-6-Math.sin(a)*3);g.lineTo(x+Math.cos(a)*3,-6+Math.sin(a)*3);g.stroke()}})}
 else if(des===18){g.strokeStyle=W||'#3f9f5f';g.lineWidth=2.8;g.lineCap='round';g.beginPath();
  g.moveTo(cx,top+4);g.quadraticCurveTo(cx-4*(0.4+sP),top-3,cx,top-7);
  g.quadraticCurveTo(cx+3.4*(0.4+sP),top-10,cx+.6,top-12);g.stroke();
  g.beginPath();g.moveTo(cx-3.4,top-15);g.lineTo(cx+4.6,top-15);g.lineTo(cx+2.6,top-9.6);
  g.lineTo(cx-1.4,top-9.6);g.closePath();cbF(W||'#f2b04a',1.2);
  if(fv){g.fillStyle=W||'#14100c';g.beginPath();
   g.arc(cx-.4,top-12.6,.75,0,7);g.arc(cx+1.8,top-12.6,.75,0,7);g.fill()}}
 else if(des===19){const star=(x,y,rr)=>{g.beginPath();
   for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r2=i%2?rr*.45:rr;
    const px=x+Math.cos(a)*r2,py=y+Math.sin(a)*r2;i?g.lineTo(px,py):g.moveTo(px,py)}
   g.closePath();cbF(W||'#ffd34d',1.2)};
  star(cx,top-7,5.4);for(const sg of[-1,1])side(sg,x=>star(x,top+2,2.8))}
}
function cbHat2(h,col,rare,tm,lk,face,fz,sT,sP,psi,W){const hc=W||rare||col,fv=face.z>-.25,fw=Math.max(.3,fz);
 if(h==='Hjälm'){const met=W||(lk.set?col:'#6b7282'),met2=W||(lk.set?shadeC(col,.3):'#a9b8cf');
  const horn=s=>{const r=cbRot(s*Math.PI/2,psi,11.5);const o=Math.sign(r.x)||s,k=.35+.65*Math.abs(r.x)/11.5;g.beginPath();g.moveTo(r.x,-11);g.quadraticCurveTo(r.x+o*9*k,-14,r.x+o*8*k,-26);g.quadraticCurveTo(r.x+o*4*k,-18,r.x-o*2,-15);g.closePath();cbF(W||'#efe3c4',1.6)};
  const horns=lk.set==='g'||lk.vh;if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z<0)horn(s);
  const hcx=face.x*.16;g.beginPath();g.moveTo(hcx-12.6,-3);g.quadraticCurveTo(hcx-13.4,-17.5,hcx,-17.8);g.quadraticCurveTo(hcx+13.4,-17.5,hcx+12.6,-3);g.closePath();cbF(met,2);
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(face.x*.35+2*cP0(fz),-12,3.2,1.8,-.3,0,7);g.fill();
  cbRR(hcx-13.2,-6,26.4,5,2.4);cbF(met2,1.8);g.fillStyle='#e8eef8';for(const lon of [-1.25,-.62,0,.62,1.25]){const r=cbRot(lon,psi,11.8);if(r.z>.1){g.beginPath();g.arc(r.x,-3.5,.9,0,7);g.fill()}}
  if(fv){cbRR(face.x*.92-1.8*fw,-17,3.6*fw,13,1.6);cbF(met2,1.6);g.fillStyle='#e8eef8';for(const y of [-14,-10.5,-7]){g.beginPath();g.arc(face.x*.92,y,.8,0,7);g.fill()}}
  if(rare){const tx=-sT*3;g.beginPath();g.moveTo(tx-3,-17.5);g.quadraticCurveTo(tx-sT*4,-26,tx-sT*9+1,-24);g.quadraticCurveTo(tx-sT*4,-20,tx+3,-17.5);g.closePath();cbF(W||rare,1.4)}
  if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z>=0)horn(s)}
 else if(h==='Huva'){const pk=-sT*7;g.beginPath();g.moveTo(-14,8);g.quadraticCurveTo(-15.5,-19,pk*.5,-20.5);g.lineTo(pk,-23);g.quadraticCurveTo(pk*.5+4,-21,15.5*.9,-14);g.quadraticCurveTo(15.5,-4,14,8);g.closePath();
  if(fv){const ox=face.x*.78,rx=8.6*fw;g.moveTo(ox+rx,2);g.ellipse(ox,0,rx,10.5,0,0,Math.PI*2,true)}
  g.fillStyle=hc||'#3a3036';g.fill('evenodd');g.strokeStyle=OL;g.lineWidth=2;g.stroke();
  if(fv){g.save();g.beginPath();g.ellipse(face.x*.78,0,8.6*fw,10.5,0,0,7);g.clip();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.beginPath();g.ellipse(face.x*.78,-1,8.6*fw,10.5,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.restore()}}
 else if(h==='Spetshatt'){const lean=-sT*7,swy=Math.sin(tm*1.5)*1.5;g.beginPath();g.ellipse(0,-9,19,4.5,0,0,7);cbF(hc||'#5b3fa8',2);
  g.beginPath();g.moveTo(-11,-10);g.quadraticCurveTo(-6+lean*.3,-26,lean+2+swy,-36);g.quadraticCurveTo(lean+5,-30,lean*1.4+11+swy,-31);g.quadraticCurveTo(7+lean*.2,-24,11,-10);g.closePath();cbF(hc||'#5b3fa8',2);
  cbRR(-11.5,-14.5,23,5,1.6);cbF(W||'#e2b53a',1.6);if(fv){cbRR(face.x*.95-2.6*fw,-15,5.2*fw,6,1);cbF(W||'#5ad6c8',1.2)}}
 cbHelmOrn(h,lk.hv!=null?lk.hv:(typeof helmDesignOf==='function'?helmDesignOf('',h,lk.hr):0),col,rare,tm,lk,face,fz,sT,sP,psi,W)}
const cP0=v=>v;
/* hårkalott: hårlinjens höjd beror på var runt huvudet man är (lugg fram, tinningar på sidorna, nacke bak) så längden stämmer från alla vinklar */
function cbHairY(l,hs){l=Math.atan2(Math.sin(l),Math.cos(l));const a=Math.abs(l),sm=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t)};
 const fr=hs===5?-6.8+2.1*Math.min(1,a/.8):-4.6-3.2*Math.abs(Math.sin(l*5.2+.3)),tmp=-.2,nape=hs===1?9.5:hs===5?7.6:6.2;let y=fr+(tmp-fr)*sm(.72,1.3,a);y=y+(nape-y)*sm(1.85,2.75,a);return y}
function cbHairCap(psi,col,colH,hs,face){const R2=12.2,N=30,pts=[];for(let i=0;i<=N;i++){const v=Math.PI/2-i*Math.PI/N;pts.push([R2*Math.sin(v),cbHairY(v-psi,hs)])}
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);const yl=pts[N][1],yr=pts[0][1];g.quadraticCurveTo(-13.4,-13.6,0,-13.9);g.quadraticCurveTo(13.4,-13.6,R2,yr);g.closePath();cbF(col,2);
 g.strokeStyle=colH;g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.moveTo(-5+face.x*.3,-12);g.quadraticCurveTo(face.x*.3,-13.2,5+face.x*.3,-12);g.stroke();
 if(hs===5&&face.z>.15){g.strokeStyle='rgba(35,23,19,.65)';g.lineWidth=1.4;g.beginPath();g.moveTo(face.x*.55,-13);g.quadraticCurveTo(face.x*.72,-10,face.x*.85,-6.8);g.stroke()}}


/* Vikingaflator bot/NPC: samma princip som spelarfiguren — flatorna
   projiceras fran var sin sida; framifran over brostet, bakifran over
   mantel/ryggskold (huvudet ritas sist), bortre flatan tonas ut nar
   den gar bakom kroppen i stallet for att ligga over axelskyddet. */
function cbBraids(psi,col,colS,colH,tm,mv,W){
 const rear=Math.cos(psi)<0;
 for(const side of [-1,1]){
  const r=cbRot(side*1.05,psi,11),z=r.z;
  const alpha=rear?1:Math.max(0,Math.min(1,(z+.45)/.45));
  if(alpha<=0)continue;
  const rootX=r.x,tipX=rootX*.7,sway=(mv?Math.sin(tm*10+side*1.7)*1.1:Math.sin(tm*2+side)*.4);
  const w=2.5+1.1*Math.abs(z);
  g.save();g.globalAlpha*=alpha;
  for(let j=0;j<7;j++){
   const u=j/6,x=rootX+(tipX-rootX)*u+Math.sin(u*2.2)*sway+(j%2?1:-1)*.85*(1-u*.35),y=-5+u*33;
   g.save();g.translate(x,y);g.rotate(side*(j%2?.5:-.5));
   g.beginPath();g.ellipse(0,0,w*(1-u*.3),3.1,0,0,7);cbF(W||(j%2?colH:col),1.1);
   g.restore();
  }
  g.save();g.translate(tipX+Math.sin(2.2)*sway,29.5);
  cbRR(-w*.72,-1.8,w*1.44,3.6,1.4);cbF(W||'#d7a24c',1);
  g.beginPath();g.moveTo(-2,1.8);g.quadraticCurveTo(0,8,2,1.8);g.lineTo(0,4);g.closePath();cbF(W||col,1);
  g.restore();g.restore();
 }
}
/* skägg i blockstil: helskägg över käken, mustasch och en liten mun */
function cbBeard2(bd,col,colS,colH,front){const strand=(pts)=>{g.strokeStyle=colS;g.lineWidth=1.1;g.lineCap='round';g.beginPath();for(const [x0,y0,x1,y1] of pts){g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+.8,(y0+y1)/2,x1,y1)}g.stroke()};
 if(bd===1){g.beginPath();g.moveTo(-11.4,-2.5);g.lineTo(-11.4,4);g.quadraticCurveTo(-10,11.5,0,12);g.quadraticCurveTo(10,11.5,11.4,4);g.lineTo(11.4,-2.5);g.quadraticCurveTo(9.5,2.2,6,3.2);g.lineTo(-6,3.2);g.quadraticCurveTo(-9.5,2.2,-11.4,-2.5);g.closePath();cbF(col,1.9);strand([[-6,6,-5,10],[0,6.5,0,11],[6,6,5,10]])}
 else if(bd===2){g.beginPath();g.moveTo(-11.6,-3);g.lineTo(-12.2,6);g.quadraticCurveTo(-13,15,-7,18.5);g.quadraticCurveTo(-3.5,21,0,19.5);g.quadraticCurveTo(3.5,21,7,18.5);g.quadraticCurveTo(13,15,12.2,6);g.lineTo(11.6,-3);g.quadraticCurveTo(9.5,2.5,6,3.4);g.lineTo(-6,3.4);g.quadraticCurveTo(-9.5,2.5,-11.6,-3);g.closePath();cbF(col,2.1);
  strand([[-8,6,-8.5,14],[-4,7,-4,17],[0,7.5,0,18],[4,7,4,17],[8,6,8.5,14]]);g.fillStyle=colH;g.globalAlpha*=.35;g.beginPath();g.ellipse(-5,9,2.2,4,.2,0,7);g.fill();g.globalAlpha/=.35}
 else if(bd===3){g.beginPath();g.moveTo(-11.4,-2.5);g.lineTo(-11.4,4);g.quadraticCurveTo(-10,10,0,10.5);g.quadraticCurveTo(10,10,11.4,4);g.lineTo(11.4,-2.5);g.quadraticCurveTo(9.5,2.2,6,3.2);g.lineTo(-6,3.2);g.quadraticCurveTo(-9.5,2.2,-11.4,-2.5);g.closePath();cbF(col,1.9);
  for(const x of [-4,4]){cbRR(x-2,8,4,10,2);cbF(col,1.5);g.strokeStyle=colS;g.lineWidth=.9;for(const y of [10.5,13]){g.beginPath();g.moveTo(x-1.6,y);g.lineTo(x+1.6,y+1.2);g.stroke()}cbRR(x-2.3,16.5,4.6,2.8,1);cbF('#e2b53a',1)}}
 if(bd>=1&&front){g.fillStyle='#5a1e16';g.beginPath();g.ellipse(0,5.6,2.4,1.3,0,0,7);g.fill();
  g.beginPath();g.moveTo(-8.5,4.2);g.quadraticCurveTo(-6,.8,-2.2,1.9);g.quadraticCurveTo(0,1,2.2,1.9);g.quadraticCurveTo(6,.8,8.5,4.2);g.quadraticCurveTo(6.5,5.2,4,3.9);g.quadraticCurveTo(1.6,4.6,0,3.6);g.quadraticCurveTo(-1.6,4.6,-4,3.9);g.quadraticCurveTo(-6.5,5.2,-8.5,4.2);g.closePath();cbF(col,1.5)}}

drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const c=CL[cls]||CL.krigare,rc=RC[race]||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1;
 g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.au&&!dead)drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo||lk.fo?24:13,4.5,0,0,7);g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 let mv=false;if(ref){if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=tm}mv=tm-(ref._mvt||-9)<.12}
 const em=lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.22);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);if(em==='buga')g.rotate(L*.42);
 const mounted=!!(lk.mo&&!dead),GX=!dead&&!mounted&&lk.gx?lk.gx:'',sit=(em==='sitt'||GX==='herb')&&!mounted,sk=!!lk.sk&&!mounted&&!dead;
 let tw=Math.PI/2-f;tw=Math.atan2(Math.sin(tw),Math.cos(tw));let mFront=null,mT=null;
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else{mFront=drawMount3(lk.mo,tw,wk,tm,mv,ref);mT=g.getTransform?g.getTransform():null}g.translate(0,ELEM(lk.mo)?-17:-30)}
 if(rc.sh)g.scale(rc.sh>1?1.02:1.08,rc.sh);
 // vridning
 let psi=tw;if(em==='vinka'||em==='jubla'||em==='buga'||em==='salut')psi=Math.max(-.6,Math.min(.6,psi));
 const sT=Math.sin(psi),sP=Math.abs(sT),cP=Math.cos(psi),ks=Math.max(-1,Math.min(1,sT*3)),back=cP<-.35,fa=Math.atan2(Math.sin(f),Math.abs(Math.cos(f))+.0001);
 const RL=lk.rl!=null&&!mounted?Math.min(1,lk.rl):null;if(RL!=null){const e=Math.sin(RL*Math.PI),fx2=sT,fy2=cP*.45;
  // rullning = framåtvolt (inte glidning): fartlinjerna är kvar, men efterbilderna och ihopsjunkningen är borta
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const yy=-36+i*7.5,len=18+e*26+(i%2)*8;g.strokeStyle='rgba(255,236,200,'+(.22*e)+')';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-fx2*8,yy-fy2*8);g.lineTo(-fx2*(8+len),yy-fy2*(8+len));g.stroke()}g.restore();
  g.translate(0,-48-e*12);g.rotate(L*RL*Math.PI*2);g.scale(.88,.88);g.translate(0,48)}
 const bb=ap[5]|0;g.scale((bb===1?.9:bb===2?1.12:1)*(fem?.95:1),bb===1?1.03:1);
 const so=lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const run=mv&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,ph=wk,bob=mv?-Math.abs(Math.sin(ph))*1.6:Math.sin(tm*2.2)*.5;
 g.translate(0,bob);if(sk){g.translate(0,3);g.rotate(-.25)}if(sit)g.translate(0,6);

 if(spin>0)g.scale(Math.cos(spin*28),1);
 // färger
 const ac=lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#6e5440',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=lk.a==='Klädnad'&&!so;
 const pants=robe?shadeC(ac,-.45):'#5a4a40',bootc=so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.18),hcol=HC[ap[1]]||'#5a3a22',hs=ap[0]|0,hcolS=shadeC(hcol,-.3),hcolH=shadeC(hcol,.35);
 const glove=lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:skin;
 const xt=lk.x||(lk.a==='Pansar'?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6'));
 const gl=lk.gl|0,GW=b=>{if(gl&b&&!SETG.lowfx){g.shadowColor='#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3}};
 const bw=1-.22*sP;// kroppens bredd i profil
 // armar: vinkel a i "lem"-konvention (0 ned, + framåt), projicerad mot kameran
 const proj=(a,len)=>[Math.sin(a)*sT*len,(Math.cos(a)+Math.sin(a)*cP*.32)*len];
 const shY=-24,armSw=mv?Math.sin(ph)*.5:Math.sin(tm*2.2)*.04;
 const wS=cbRot(-Math.PI/2,psi,9*bw),sS=cbRot(Math.PI/2,psi,9*bw);// vapenarm (höger) och sköldarm (vänster)
 // vapenarmens vinkel
 let a=.35+armSw,off=null,waFix=null;
 if(spin>0){a=Math.PI/2;waFix=0}
 else if(att&&melee){const k=p<.28?p/.28:p<.62?(p-.28)/.34:1;let s2;if(p<.28){s2=.35+(3.3-.35)*k*k;off=-2.4}else if(p<.62){const e=1-Math.pow(1-k,3);s2=3.3+(.9-3.3)*e;off=-2.4+2.6*e}else{const q=(p-.62)/.38;s2=.9+(.35-.9)*q;off=.2-1.2*q}a=s2-fa*.3}
 else if(att&&ranged){a=Math.PI/2-fa;off=0}
 else if(att&&staff){const k=Math.min(1,p/.25);a=.5+(Math.PI/2-fa*.7-.5)*k;off=-.6*(1-k)}
 else if(em==='jubla'){a=Math.PI-.35+Math.sin(tm*10+1)*.15;waFix=-1.6}else if(em==='peka'){a=1.5;off=0}else if(em==='salut'){a=2.6;waFix=-1.6}else if(em==='vinka'){a=Math.PI+.4+Math.sin(tm*12)*.4}
 else if(sk){a=-1.2;off=Math.PI}
 else if(run){a=.25+Math.sin(ph)*.45}
 let gph=0;if(GX==='herb'){a=.95+Math.sin(tm*7)*.22}else if(GX==='mine'){gph=(tm/.65)%1;a=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1}else if(GX==='fish'||GX==='reel'){a=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05)}
 let ba=run?.2-Math.sin(ph)*.45:.2-armSw;if(em==='jubla')ba=Math.PI-.4+Math.sin(tm*10)*.15;if(GX==='herb')ba=.6;if(att&&ranged)ba=1.4;if(spin>0)ba=Math.PI/2;
 const wv=proj(a,8),sv=proj(ba,8);
 const hOut=(wS.x>=0?1:-1)*2.6*Math.abs(cP)*(att||GX?0:1),wHand=[wS.x+wv[0]+hOut,shY+wv[1]],sHand=[sS.x+sv[0],shY+sv[1]],aS=Math.atan2(wv[0],wv[1]),armDir=Math.atan2(wv[1],wv[0]);
 let wa=waFix!=null?(sT<0?-Math.PI-waFix:waFix):off!=null?armDir+off*ks:-Math.PI/2+.3*sT+.5*(wS.x>=0?1:-1)*Math.abs(cP);
 const armLine=(sx,hand,col)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=8.6;g.beginPath();g.moveTo(sx,shY);g.lineTo(hand[0],hand[1]);g.stroke();g.strokeStyle=col;g.lineWidth=4.6;g.stroke()},handDot=(hand,hc,r)=>{g.beginPath();g.arc(hand[0],hand[1],r,0,7);cbF(hc,2)},armL=(sx,hand,col,hc,r)=>{armLine(sx,hand,col);handDot(hand,hc,r)};
 const weaponArm=()=>{
  if(att&&melee&&p>.25&&p<.78){g.save();g.globalCompositeOperation='lighter';const tc=lk.wf&&FXC[lk.wf]?FXC[lk.wf][0]:wr>=2?RAR[wr].c:'#e8f0ff';g.globalAlpha=Math.sin((p-.25)/.53*Math.PI)*.7;g.strokeStyle=tc;g.lineWidth=7;g.lineCap='round';g.beginPath();const a0=-Math.PI/2-1.2*sT,a1=armDir;g.arc(wS.x,shY,26,Math.min(a0,a1),Math.max(a0,a1));g.stroke();g.restore()}
  const showW=!lk.nw&&!GX&&em!=='vinka';
  armLine(wS.x,wHand,W||(robe?ac:acH));
  if(showW&&!(ranged&&!att)){g.save();g.translate(wHand[0],wHand[1]);g.rotate(wa);GW(16);cbWeapon(wb,wr,lk,tm,c);g.shadowBlur=0;g.restore()}
  handDot(wHand,W||glove,3.6);
  if(lk.hd&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),wHand[0],wHand[1],.42,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W);
  if(showW&&ranged&&!att){g.save();g.translate(wHand[0],wHand[1]);g.rotate(-.2*sT);if(sT<0)g.scale(-1,1);cbWeapon(wb,wr,lk,tm,c);g.restore()}
  if(GX){if(sT<0&&GX!=='mine'){g.save();g.translate(wHand[0],wHand[1]);g.scale(-1,1);gxTool(GX,0,0,-aS,tm,gph,lk,GX0);g.restore()}else gxTool(GX,wHand[0],wHand[1],aS,tm,gph,lk,GX0)}
  if(lk.hd==='Klor'){const o=sT<-.1?-1:1;g.strokeStyle='#e8e1cf';g.lineWidth=1.3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(wHand[0]+2*o,wHand[1]+i*2);g.lineTo(wHand[0]+8*o,wHand[1]+i*3);g.stroke()}}};
 const shieldArm=()=>{armL(sS.x,sHand,W||(robe?ac:acS),W||shadeC(glove,-.1),3.4);
  if(lk.hd&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),sHand[0],sHand[1],.42,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W);
  if(lk.sh&&!dead){const sw2=.35+.65*Math.abs(sS.z<0?cP:1);g.save();g.translate(sHand[0]+(sS.z>=0?0:0),sHand[1]-4);g.scale(Math.max(.3,sS.z>=0?1-.55*sP:.5),1);g.beginPath();g.arc(0,0,8.6,0,7);cbF(W||'#9a5a2a',2.2);g.strokeStyle='rgba(60,25,10,.55)';g.lineWidth=1;for(const xx of [-4,0,4]){g.beginPath();g.moveTo(xx,-7.5);g.lineTo(xx+.6,7.5);g.stroke()}
   g.strokeStyle=W||'#8b98a8';g.lineWidth=2.2;g.beginPath();g.arc(0,0,8.6,0,7);g.stroke();if(sS.z>=-.2){g.beginPath();g.arc(0,0,2.8,0,7);cbF(W||'#9aa6b8',1.4);g.fillStyle='#fff';g.beginPath();g.arc(-.9,-.9,.9,0,7);g.fill()}g.restore()}};
 // mantel, vingar, svans
 const cape=()=>{if(lk.m==null)return;let cc=so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];if(lk.im){const h=(tm*60)%360;cc='hsl('+h+',75%,62%)'}const wv2=(mv?Math.sin(tm*12)*2:Math.sin(tm*2)*.8)+(typeof GFX!=='undefined'?GFX.gust*Math.sin(tm*9)*2.4:0),cw=(.5+.5*Math.abs(cP)),tr=-sT*(mv?9:5)+(typeof GFX!=='undefined'?GFX.gust*4:0);g.save();g.translate(-sT*4.5,0);
  g.beginPath();g.moveTo(-8*cw,-26);g.lineTo(8*cw,-26);g.lineTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.closePath();cbF(W||cc,2);g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.4;g.beginPath();g.moveTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.stroke();g.restore()};
 const WG=wing3(psi),wingPass=fr=>{const sides=[-1,1].filter(sd=>(WG.d[sd]>=0)===fr);if(!sides.length||dead)return;
  if(lk.wt&&!lk.wg){g.save();g.translate(0,-2);g.scale(.85,.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws,{sides,kx:WG.kx,ox:WG.ox,glow:!fr||sides.length===2});g.restore()}
  if(lk.wg){const s2=Math.sin(tm*20)*.15;const holy=cls==='paladin';g.fillStyle=holy?'#6a4a08':'#173a1a';g.strokeStyle=holy?'#ffd84a':'#7dff6a';g.lineWidth=1.5;for(const sd of sides){const k=WG.kx[sd],o=WG.ox[sd]*.85;g.beginPath();g.moveTo(o,-26);g.quadraticCurveTo(o+28*k,-58-s2*20,o+38*k,-24);g.lineTo(o+25*k,-28);g.lineTo(o+27*k,-12);g.lineTo(o+14*k,-22);g.closePath();g.fill();g.stroke()}}};
 wingPass(false);
 const tail=()=>{if(ap[7])drawTail(ap[7],hcol,tm,mv,psi)};
 if(cP>=0){cape();tail()}
 // ben (bortre först)
 const legY=-11,legL=sit?5:9.5,legs=[];
 for(const sd of [-1,1]){const r=cbRot(sd*Math.PI/2,psi,3.9*bw);legs.push({sd,x:r.x,z:r.z})}legs.sort((u,v)=>u.z-v.z);
 if(mounted){for(const lg of legs){const r=cbRot(lg.sd*Math.PI/2,psi,7.5);cbRR(r.x-2.8,legY,5.6,8,2);cbF(W||(lg.z<0?shadeC(pants,-.15):pants),1.8);cbRR(r.x-3.4+sT*1.2,legY+6,6.8,4.2,[2,3,1.6,1.6]);cbF(W||bootc,1.6)}}
 else for(const lg of legs){const k=run||mv?Math.sin(ph+(lg.sd>0?0:Math.PI)):0,lift=Math.max(0,k)*2.6*(.4+.6*Math.abs(cP)),dx=k*3.2*sT;const lx=lg.x+dx-2.8,ly=legY-lift;const dark=lg.z<0;
  if(!robe){cbRR(lx,ly,5.6,legL-2,1.6);cbF(W||(dark?shadeC(pants,-.15):pants),1.8)}
  GW(32);cbRR(lx-.8+sT*1.6-(sT<0?sP*1.2:0),ly+legL-4,7.2+sP*1.2,4.6,sT<0?[3,2,1.6,1.6]:[2,3,1.6,1.6]);cbF(W||(dark?shadeC(bootc,-.2):bootc),1.8);g.shadowBlur=0;
  if(lk.b!=null&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),lx+2.8,ly+legL-1.8,.42,lk.b>=1?RAR[lk.b].c:'#e2b04d',W)}
 // armar bakom kroppen
 const wFar=wS.z<0,sFar=sS.z<-.05;
 if(sFar)shieldArm();if(wFar)weaponArm();
 if(xt){const far=[wS,sS].filter(r=>r.z<-.05).map(r=>[r.x,-25]);if(far.length){g.save();drawShoulders(xt,xcol,far);g.restore()}}
 // kropp
 GW(8);const tw2=9*bw;
 if(robe){g.beginPath();g.moveTo(-tw2+.5,-27);g.lineTo(tw2-.5,-27);g.quadraticCurveTo(tw2+1,-12,tw2+2.5,-1.5);g.quadraticCurveTo(0,.5,-tw2-2.5,-1.5);g.quadraticCurveTo(-tw2-1,-12,-tw2+.5,-27);g.closePath();cbF(W||ac,2.1);g.shadowBlur=0;
  g.fillStyle=W||acS;g.beginPath();g.moveTo(-tw2+.5,-27);g.quadraticCurveTo(-tw2-1,-12,-tw2-2.5,-1.5);g.lineTo(-tw2+3,-1);g.quadraticCurveTo(-tw2+3,-14,-tw2+5,-27);g.closePath();g.fill();
  const cl=cbRot(0,psi,tw2*.9);if(cl.z>.05){g.strokeStyle='#d9a441';g.lineWidth=1.6*Math.max(.4,cl.z);g.beginPath();g.moveTo(cl.x,-26);g.lineTo(cl.x*1.1,-1);g.stroke()}}
 else{cbRR(-tw2,-27.5,tw2*2,17,[5,5,3,3]);cbF(W||ac,2.1);g.shadowBlur=0;g.fillStyle=W||acS;if(sT<-.05)cbRR(tw2-5,-27.5,5,17,[0,5,3,0]);else cbRR(-tw2,-27.5,5,17,[5,0,0,3]);g.fill();
  const cl=cbRot(0,psi,tw2*.8);
  if(lk.a==='Brynja'&&!so){g.fillStyle='rgba(255,255,255,.35)';for(let yy=-25;yy<-14;yy+=2.6)for(let xx=-tw2+3;xx<tw2-2;xx+=2.6)g.fillRect(xx+(Math.round(yy)%2?1:0),yy,1.2,1.2)}
  if(lk.a==='Läderrustning'&&!so&&cl.z>-.3){g.strokeStyle='#3a1e0c';g.lineWidth=2;g.beginPath();g.moveTo(cl.x-6*cP,-26);g.lineTo(cl.x+6*cP,-13);g.stroke()}
  if(lk.a==='Pansar'&&!so){g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(cl.x*.6+2,-22,2.6,4.5,.2,0,7);g.fill()}
  if(!lk.a&&!so&&cl.z>.1){cbRR(cl.x-3*cl.z,-27.5,6*cl.z,8,2);cbF(W||'#c9b38a',1.4)}
  if(so&&cl.z>-.2){g.strokeStyle=stc;g.lineWidth=2;g.beginPath();g.moveTo(cl.x,-27);g.lineTo(cl.x,-12);g.moveTo(cl.x-6*Math.max(.3,cl.z),-21);g.lineTo(cl.x+6*Math.max(.3,cl.z),-21);g.stroke()}else if(lk.a&&lk.ar>=1){g.strokeStyle=RAR[lk.ar].c;g.lineWidth=1.8;g.beginPath();g.moveTo(-tw2+1,-26);g.lineTo(-tw2+1,-12);g.moveTo(tw2-1,-26);g.lineTo(tw2-1,-12);g.stroke()}}
 cbRR(-tw2-.5,-14.5,tw2*2+1,3.6,1.4);cbF(W||'#3a2214',1.6);{const bk=cbRot(0,psi,tw2);if(bk.z>0){g.save();g.translate(bk.x,-12.7);g.scale(.35+.65*bk.z,1);g.beginPath();g.arc(0,0,2.6,0,7);cbF(W||stc||'#e2b53a',1.4);g.restore()}}
 if(xt){const near=[wS,sS].filter(r=>r.z>=-.05).map(r=>[r.x,-25]);g.save();GW(4);drawShoulders(xt,xcol,near);g.shadowBlur=0;g.restore()}
 if(!sFar)shieldArm();
 if(cP<0){cape();tail()}wingPass(true);
 // huvud
 const hy=-39+(mv?-Math.abs(Math.sin(ph))*.4:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(0,hy);if(att&&melee)g.rotate(p<.3?-.05:.04);
 const R=9.6,fz=cP,face=cbRot(0,psi,R),eL=cbRot(.42,psi,R),eR=cbRot(-.42,psi,R),earA=cbRot(Math.PI/2,psi,11.2),earB=cbRot(-Math.PI/2,psi,11.2);
 const earDraw=e=>{if(rc.ears){const out=Math.sign(e.x||1);g.beginPath();g.moveTo(e.x-out*.5,-3);g.lineTo(e.x+out*(4+8*Math.abs(e.x)/11.2),-10+(Math.sin(tm*1.5)>.97?2:0));g.lineTo(e.x-out*.5,3);g.closePath();cbF(W||skin,1.8)}else if(lk.h!=='Huva'){g.beginPath();g.ellipse(e.x,0,1.2+1.8*Math.abs(e.z<0?0:1-Math.abs(e.x)/11.2)+.6,3.4,0,0,7);cbF(W||skin,1.6)}};
 const hb=(!lk.h||lk.h==='Hjälm')?(hs===4?-1:(fem&&hs===0?1:hs)):-1;
 if(hb===1){/* Langt har bot/NPC (Robin 2026-12-15): ryggharmassa over mantel/ryggskold bakifran och i profil — forut slutade massan vid nacken (y12) och manteln tackte resten, sa bakifran sag det ut som kort kalott. Langd/bredd vaxer med bakatfaktorn, framifran oforandrad (sidolockarna ritas efter kalotten). */
  /* Omtag Robin 2026-12-15 21:46 frames 28-36 "grasligt": smal rod
     planka mitt pa en enorm manteltriangel, slutade mitt pa ryggen.
     Nu bredare vid axlarna, avsmalnande till spets vid midjan/höften,
     gradient + stranglinjer, over manteln men innanfor skold/vapen. */
  const bn=Math.max(0,Math.min(1,(.75-cP)/1.75)),sw3=(mv?Math.sin(tm*10)*.8:0)*(1+bn),hw2=(25-sP*3+11*bn)/2,cx2=-sT*4*bn,bot2=12+40*bn+sw3;
  const hg=W||(()=>{const q=g.createLinearGradient(cx2-hw2,0,cx2+hw2,0);q.addColorStop(0,hcolS);q.addColorStop(.5,hcol);q.addColorStop(1,hcolS);return q})();
  g.beginPath();g.moveTo(cx2-hw2,-11);g.quadraticCurveTo(cx2,-17,cx2+hw2,-11);
  g.bezierCurveTo(cx2+hw2+1.5,bot2*.3,cx2+hw2*.72,bot2*.72,cx2+hw2*.34,bot2-5);
  g.lineTo(cx2+hw2*.16,bot2-10);g.lineTo(cx2,bot2);g.lineTo(cx2-hw2*.18,bot2-10);g.lineTo(cx2-hw2*.36,bot2-4);
  g.bezierCurveTo(cx2-hw2*.74,bot2*.7,cx2-hw2-1.5,bot2*.3,cx2-hw2,-11);g.closePath();cbF(hg,2);
  if(!W&&bn>.12){g.lineCap='round';for(const k of[-.68,-.34,0,.34,.68]){g.strokeStyle='rgba(30,14,10,.4)';g.lineWidth=1.25;g.beginPath();g.moveTo(cx2+k*hw2,-9);g.quadraticCurveTo(cx2+k*hw2*1.02,bot2*.45,cx2+k*hw2*.42,bot2-12-Math.abs(k)*8);g.stroke()}
   g.strokeStyle=hcolH;g.globalAlpha*=.55;g.lineWidth=1.1;for(const k of[-.45,.12,.55]){g.beginPath();g.moveTo(cx2+k*hw2,-8);g.quadraticCurveTo(cx2+k*hw2,bot2*.4,cx2+k*hw2*.45,bot2-16);g.stroke()}g.globalAlpha/=.55}}
 if(hb===2){const sw3=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6,pt=cbRot(Math.PI,psi,12);if(pt.z<0){g.beginPath();g.ellipse(pt.x+sw3,2,4.6,10.5,.25,0,7);cbF(W||hcol,1.8);g.fillStyle='#d9a441';g.fillRect(pt.x+sw3-1.8,-8.5,3.6,2.8)}}
 for(const e of [earA,earB])if(e.z<0&&!(hb===1&&fz<-.3))earDraw(e);
 const bdN=fem?0:(ap[2]|0),bdT=()=>{g.translate(face.x*(.85-.3*sP),sP*1.2);g.scale(Math.max(.42,.42+.58*Math.abs(fz)),1)};
 if(bdN&&face.z<=-.25){g.save();g.beginPath();g.rect(-40,-40,80,90);g.rect(-11.5,-13.5,23,24);g.rect(-tw2-.5,10,tw2*2+1,40);g.clip('evenodd');bdT();cbBeard2(bdN,W||hcol,hcolS,hcolH,false);g.restore()}
 cbRR(-11.5,-13.5,23,24,[8,8,7,7]);cbF(W||skin,2.2);
 if(!back||fz>-.6){g.fillStyle=skinS;g.globalAlpha*=.6;if(sT<-.05)cbRR(11.5-4-3*sP,-13.5,4+3*sP,24,[0,8,7,0]);else cbRR(-11.5,-13.5,4+3*sP,24,[8,0,0,7]);g.fill();g.globalAlpha/=.6}
 for(const e of [earA,earB])if(e.z>=0&&!(hb===1&&fz<-.3))earDraw(e);
 if(face.z>-.25){
  const tp=ap[3]|0,ei=ap[4]|0,ec=EC[ei],blink=Math.sin(tm*.9+((cls||'').length))>.985,ey=-1.5;
  if(tp===3){g.fillStyle='#e8e1cf';cbRR(face.x-10*Math.max(.4,fz),-6,20*Math.max(.4,fz),9,4);g.fill()}
  for(const e of [eL,eR]){if(e.z<.12)continue;const w=Math.max(.35,e.z);if(blink){g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(e.x-1.8*w,ey);g.lineTo(e.x+1.8*w,ey);g.stroke();continue}
   if(ei>=3){g.shadowColor=ec;g.shadowBlur=6}g.fillStyle=ei===0?'#1a1010':shadeC(ec,-.55);g.beginPath();g.ellipse(e.x,ey,1.7*w,2.5,0,0,7);g.fill();g.shadowBlur=0;
   if(ei>0){g.fillStyle=ec;g.beginPath();g.ellipse(e.x,ey+.8,1.05*w,1.2,0,0,7);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(e.x+.6*w,ey-1,.65,0,7);g.fill();
   const o2=e===eL?1:-1;if(fem){g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.moveTo(e.x+1.2*o2*w,ey-2);g.lineTo(e.x+2.6*o2*w,ey-3.2);g.stroke()}
   g.strokeStyle=shadeC(hcol,-.5);g.lineWidth=fem?1.3:2.3;g.lineCap='round';g.beginPath();g.moveTo(e.x+2.6*o2*w,-6.2);g.lineTo(e.x-2.2*o2*w,fem?-6.6:-5.2);g.stroke()}
  if(rc.gaunt){g.fillStyle='#00000040';for(const e of [eL,eR])if(e.z>.12)g.fillRect(e.x-2.5*e.z,1.6,5*e.z,1.3)}
  const nx=face.x+sT*1.4;g.fillStyle=W||shadeC(skin,-.14);g.beginPath();g.ellipse(nx,1.6,1.9,1.5,0,0,7);g.fill();g.strokeStyle=shadeC(skin,-.5);g.lineWidth=1;g.beginPath();g.arc(nx,1.9,1.7,.35,Math.PI-.35);g.stroke();
  if(!rc.gaunt&&!rc.tusk){g.fillStyle='#ff7a7a44';for(const e of [eL,eR])if(e.z>.2){g.beginPath();g.ellipse(e.x+(e===eL?3:-3)*e.z,3.5,2*e.z,1.1,0,0,7);g.fill()}}
  const mw=2.2*Math.max(.45,fz),mo=att||em==='skratta'?1.6:0;g.strokeStyle=shadeC(skin,-.55);g.lineWidth=1.3;g.beginPath();g.moveTo(face.x-mw,6);g.quadraticCurveTo(face.x,6+mo,face.x+mw,6);g.stroke();
  if(fem&&!(ap[2]|0)){g.fillStyle='#c4566acc';g.beginPath();g.ellipse(face.x,6.3,1.6*Math.max(.5,fz),.8,0,0,7);g.fill()}
  if(rc.tusk){for(const s of [-1,1]){const tx=face.x+s*3.8*Math.max(.4,fz);if(s*Math.sign(sT+.001)<0&&fz<.3)continue;g.beginPath();g.moveTo(tx-1.2,8.6);g.lineTo(tx,3.2);g.lineTo(tx+1.2,8.6);g.closePath();cbF('#f3ead8',.9)}}
  if(typeof GFX_EX!=='undefined'&&GFX_EX&&!W){if(GFX_EX==='arg'){g.strokeStyle=OL;g.lineWidth=1.5;for(const e of [eL,eR]){if(e.z<.15)continue;const w=Math.max(.35,e.z),inn=Math.sign(face.x-e.x)||1;g.beginPath();g.moveTo(e.x-inn*2.4*w,ey-5.4);g.lineTo(e.x+inn*2.2*w,ey-3.3);g.stroke()}}else if(GFX_EX==='glad'){g.fillStyle='#ff7a7a77';for(const e of [eL,eR])if(e.z>.2){g.beginPath();g.ellipse(e.x,3.6,2.4*e.z,1.3,0,0,7);g.fill()}g.strokeStyle=shadeC(skin,-.55);g.lineWidth=1.3;const mw2=2.8*Math.max(.45,fz);g.beginPath();g.moveTo(face.x-mw2,5.4);g.quadraticCurveTo(face.x,8.8,face.x+mw2,5.4);g.stroke()}}
  if(fz>.25&&!W){if(race==='human'){g.fillStyle='#8a5a3a66';for(const e of [eL,eR])if(e.z>.3)for(let k=0;k<3;k++)g.fillRect(e.x-1.5+k*1.3,3+(k%2)*.7,.7,.7)}}
  if(tp===1){g.fillStyle='#b3122a';const w=20*Math.max(.45,fz);g.fillRect(face.x-w/2,-3.6,w,1.5);g.fillRect(face.x-w/2,.4,w,1.5)}else if(tp===2){g.fillStyle='#5ab0ff';g.shadowColor='#5ab0ff';g.shadowBlur=6;g.fillRect(face.x-1,-12,2.2,4);g.shadowBlur=0}
  if((ap[8]|0)===1&&eR.z>.12){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(eR.x-1,-6.5);g.lineTo(eR.x+1.4,2.5);g.stroke()}else if((ap[8]|0)===2&&eL.z>.12){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(eL.x+1,1.5);g.lineTo(eL.x+3,4.6);g.stroke()}
  if(bdN){g.save();if(sP>.2){g.beginPath();g.rect(-16,-1+sP*3.2,32,30);g.clip()}bdT();cbBeard2(bdN,W||hcol,hcolS,hcolH,fz>.3);g.restore()}}
 const hrc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;if(lk.h)GW(2);
 if(lk.h){if(lk.h==='Hjälm'&&face.z<.25&&hs!==1){const nz=Math.min(1,(.25-face.z)/.6);if(hs===3){cbRR(-11.5,-6,23,6+9*nz,[0,0,7,7]);cbF(W||skinS,1.8);if(!W){cbRR(-2.2,-6,4.4,6+9*nz,[0,0,2,2]);cbF(hcol,1)}}else if(hs!==4){cbRR(-11.5,-6,23,(hs===0?4:6)+9*nz,[0,0,7,7]);cbF(W||hcol,1.8)}else{g.fillStyle=skinS;g.globalAlpha*=.5;cbRR(-11.5,-2,23,12,[0,0,7,7]);g.fill();g.globalAlpha/=.5}}if(hs===1&&lk.h==='Hjälm'&&face.z>-.35){g.save();g.globalAlpha*=Math.min(1,(face.z+.35)/.55);for(const s of[-1,1]){const r=cbRot(s*Math.PI/2,psi,11.6);if(r.z<-.3)continue;g.beginPath();g.moveTo(r.x-2.4,-7);g.quadraticCurveTo(r.x-3,4,r.x-1.4,13);g.lineTo(r.x+.2,10.5);g.lineTo(r.x+1.6,14);g.quadraticCurveTo(r.x+2.8,3,r.x+2.4,-7);g.closePath();cbF(W||hcol,1.7)}g.restore()}if(hs===5&&lk.h==='Hjälm')cbBraids(psi,hcol,hcolS,hcolH,tm,mv,W);cbHat2(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hrc,tm,lk,face,fz,sT,sP,psi,W)}
 else if(hs!==4){
  if(hs===3){g.save();g.scale(.25+.5*Math.abs(sT),.85);g.beginPath();g.moveTo(-14,-10);g.lineTo(-18,-18);g.lineTo(-11,-16);g.lineTo(-12,-23);g.lineTo(-5,-19);g.lineTo(-2,-26);g.lineTo(3,-20);g.lineTo(9,-24);g.lineTo(10,-17);g.lineTo(16,-19);g.lineTo(14,-9);g.quadraticCurveTo(0,-15,-14,-10);g.closePath();cbF(W||hcol,1.4);g.restore()}
  else{cbHairCap(psi,W||hcol,hcolH,hs,face);
   if(hs===1){for(const s of [-1,1]){const r=cbRot(s*Math.PI/2,psi,11);if(r.z<.12)continue;cbRR(r.x-2,-6,4,14,2);cbF(W||hcol,1.8)}}
   if(hs===2){const pt=cbRot(Math.PI,psi,12);if(pt.z>=0){const sw3=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6;g.beginPath();g.ellipse(pt.x+sw3,2,4.6,10.5,.25,0,7);cbF(W||hcol,1.8);g.fillStyle='#d9a441';g.fillRect(pt.x+sw3-1.8,-8.5,3.6,2.8)}}
   if(hs===5)cbBraids(psi,hcol,hcolS,hcolH,tm,mv,W)}}
 g.shadowBlur=0;if(ap[6]){g.save();g.scale(1.25,1.25);drawHorns(ap[6],psi,null,7.7);g.restore()}
 g.restore();
 if(!wFar)weaponArm();
 if(mFront&&mT){g.save();g.setTransform(mT);mFront();g.restore()}
 g.restore()};


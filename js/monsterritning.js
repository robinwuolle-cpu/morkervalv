/* Mörkervalv · monsterritning.js — drake/monster i 18 vinklar, loot, väderritning
   Utbruten ur js/5-grafik.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/5-grafik.js; flytta inte script-taggen. */
function drawDragon(m,tm,fl){
 const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),w=Math.sin(tm*3),hov=w*4;
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*.45-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const hw=(a,b)=>Math.hypot(a*cf,b*sf);
 const c=fl?'#fff':'#8a1a2a',cd=fl?'#fff':'#5a0e18',cl=fl?'#fff':'#96222f',bone=fl?'#fff':'#e8d8b0';
 g.save();g.translate(m.x,m.y);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,4,hw(70,52),18,0,0,7);g.fill();
 g.translate(0,-hov);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(p[0],p[1],Math.abs(rx),Math.abs(ry),0,0,7);g.fill()};
 const seg=(a,b,wd,col)=>{g.strokeStyle=col;g.lineCap='round';g.lineWidth=wd;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* vingar på ryggsidan: bakom kroppen framifrån, täcker den bakifrån */
 for(const sd of[-1,1])part(D(-12,sd*55),()=>{
  const flap=w*16,pts=[[-2,sd*12,58],[-24,sd*62,104+flap],[-42,sd*112,66+flap*.6],
   [-48,sd*88,62],[-40,sd*96,42],[-46,sd*62,50],[-34,sd*40,40],[-16,sd*16,44]]
   .map(p=>P(p[0],p[1],p[2]));
  g.fillStyle=cd;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  g.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);
  for(let i=3;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);
  g.closePath();g.fill();
  seg(pts[0],pts[2],5,cd);
  tri(P(-42,sd*112,66+flap*.6),P(-50,sd*120,80+flap*.6),P(-36,sd*106,64+flap*.6),bone); /* vingklo */
 });
 /* svans med spade */
 part(D(-70,0),()=>{
  const sway=Math.sin(tm*2.2)*7;
  seg(P(-42,0,40),P(-76,sway*.6,30+w*5),12,c);
  seg(P(-76,sway*.6,30+w*5),P(-102,sway,46+w*6),8,c);
  tri(P(-100,sway,40+w*6),P(-116,sway,52+w*6),P(-98,sway,54+w*6),cd);
 });
 /* kropp + buk + ryggtaggar */
 part(0,()=>{
  seg(P(-38,0,42),P(34,0,44),47,c);
  ell(P(30,0,43),hw(24,20),23,c);            /* bringa */
  ell(P(-34,0,42),hw(22,18),21,c);           /* bakdel */
  seg(P(-28,0,31),P(28,0,32),17,cl);         /* buk */
  for(let i=0;i<6;i++){const lon=-36+i*14;   /* ryggtaggar */
   tri(P(lon-5,0,62),P(lon,0,74),P(lon+6,0,62),cd)}
 });
 /* hals + huvud */
 part(D(70,0)+1,()=>{
  seg(P(34,0,48),P(70,0,70),33,c);           /* hals */
  seg(P(44,0,42),P(72,0,62),18,cl);          /* halsbuk */
  const order=D(76,7)<D(76,-7)?[1,-1]:[-1,1];
  const hornD=sd=>tri(P(78,sd*6,84),P(64,sd*10,100),P(86,sd*5,82),bone);
  hornD(order[0]);
  ell(P(84,0,76),hw(19,14),14,c);            /* skalle */
  hornD(order[1]);
  ell(P(99,0,72),hw(12,8.5),8.5,c);          /* nosparti */
  ell(P(96,0,65),hw(10,6.5),4.5,cd);         /* underkäke */
  for(const sd of[-1,1]){                    /* betar */
   tri(P(102,sd*5,68),P(104,sd*5,60),P(106,sd*5,68),bone);
   tri(P(94,sd*6,64),P(95,sd*6,71),P(97,sd*6,64),bone);}
  if(D(108,0)>-4)ell(P(108,0,74),hw(3.5,2.6),2.4,'#2a060c'); /* nos */
  for(const sd of[-1,1])if(D(90,sd*8)>-2){   /* ögon mot betraktaren */
   const e=P(90,sd*8,80);g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=10;
   g.fillRect(e[0]-2,e[1]-1.5,4,3);g.shadowBlur=0;}
  if(Math.sin(tm*1.7)>.85){                  /* eldandning längs blickriktningen */
   g.fillStyle='rgba(255,140,40,.8)';g.beginPath();
   const a=P(106,0,70),b=P(162,-18,86),c2=P(162,18,54);
   g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill();
   g.fillStyle='rgba(255,210,90,.85)';g.beginPath();
   const b2=P(146,-9,80),c3=P(146,9,60);
   g.moveTo(a[0],a[1]);g.lineTo(b2[0],b2[1]);g.lineTo(c3[0],c3[1]);g.closePath();g.fill();}
 });
 parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn();
 g.restore();
}
/* Monster i 18 vinklar (Robin 2026-12-15): icke-humanoida basmonster
   (gast, frostvarg, lavagolem, skorpion, stormörn) projiceras i 20°-steg
   med djupsorterade delar i stället för bara vänster/höger-flip.
   Koordinater: lon = framåt längs blickriktningen, lat = sidled, h = höjd.
   Skärm: x = lon·cos f − lat·sin f, y = (lon·sin f + lat·cos f)·0,45 − h.
   Djup D = lon·sin f + lat·cos f (större = närmare betraktaren). */
function drawMob18(m,tm,col,fl,w){
 const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const F=fl?'#ffffff':col,DK=fl?'#e8e8e8':shadeC(col,-.3),LT=fl?'#ffffff':shadeC(col,.28);
 const atk=m.lunge>0?1:0,ph=tm*9+(m.ph||0);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,c,rot)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,rot||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col2)=>{g.fillStyle=col2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* bossvingar bakom kroppen, projicerade i sidled */
 if((m.boss&&!m.raidb)||(m.raidb&&m.st===3))for(const sd of [-1,1])part(-9,()=>{
  g.fillStyle=fl?'#fff':'#3a0610';const a=P(-4,sd*8,30),b=P(-10,sd*36,52+w*3),c2=P(-6,sd*42,20),d=P(-4,sd*24,28);
  g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill()});
 if(m.t===2){ /* gast */
  const hov=-8+w*3,bob=Math.sin(tm*2.4+(m.ph||0))*1.5;
  g.translate(0,hov+bob);
  for(const sd of [-1,1])part(D(0,sd*10),()=>{ /* dimmiga armar */
   g.globalAlpha=.55;seg(P(0,sd*8,19),P(6+atk*5,sd*13,14+Math.sin(ph+sd)*2),4,F);g.globalAlpha=1});
  part(0,()=>{
   const hw=11*(.5+.5*Math.abs(sf)),topY=-36,hemY=-3;
   g.globalAlpha=.78;g.fillStyle=F;g.beginPath();
   g.moveTo(-hw,hemY);
   g.lineTo(-hw,topY+hw);
   g.quadraticCurveTo(-hw,topY,0,topY);
   g.quadraticCurveTo(hw,topY,hw,topY+hw);
   g.lineTo(hw,hemY);
   for(let i=4;i>=0;i--){const x=-hw+i*(hw*2/4);g.lineTo(x,hemY+((i%2)?-3.5:0)+Math.sin(ph+i*1.3)*1.2)}
   g.closePath();g.fill();g.globalAlpha=1;
   /* ansikte bara mot betraktaren; i profil ett öga vid framkanten */
   const ec=m.raidb&&m.st===1?'#ffffff':'#0a1240';
   if(sf>-.2)for(const sd of [-1,1]){
    const ex=cf*4.5+sd*3.8*Math.abs(sf);
    if(Math.abs(ex)<hw-1.5)ell([ex,-25],2.4,3.4,ec)}
   if(sf>.55)ell([cf*4.5,-19],2,atk?3.2:2.2,ec);
   if(m.raidb&&m.st===1){g.fillStyle='#bfe8ff';
    g.beginPath();g.moveTo(-8,topY+4);g.lineTo(-4,topY-7);g.lineTo(0,topY+2);
    g.lineTo(4,topY-7);g.lineTo(8,topY+4);g.closePath();g.fill()}
  });
 }
 else if(m.t===4){ /* frostvarg */
  const sw2=Math.sin(ph),lift=Math.max(0,Math.cos(ph));
  for(const [lon,lat,off] of [[10,-4.5,0],[10,4.5,Math.PI],[-10,-4.5,Math.PI],[-10,4.5,0]])
   part(D(lon,lat),()=>{const s=Math.sin(ph+off),lf=Math.max(0,Math.cos(ph+off))*3;
    seg(P(lon,lat,12),P(lon+s*4,lat,lf),3.6,D(lon,lat)<0?DK:F);
    ell(P(lon+s*4+1.5,lat,lf+.8),2.6,1.4,D(lon,lat)<0?DK:F)});
  part(D(-16,0),()=>{ /* svans */
   g.strokeStyle=F;g.lineCap='round';g.lineWidth=4;g.beginPath();
   const a=P(-14,0,17),b=P(-22,Math.sin(ph*.5)*2,20),c2=P(-24,Math.sin(ph*.5)*3,27);
   g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.stroke();
   circ(c2,2.6,LT)});
  part(0,()=>{ /* kropp: kapsel bröst–höft + buk */
   seg(P(-11,0,15),P(11,0,15),15,F);
   seg(P(-8,0,11),P(9,0,11),8,LT);
   circ(P(12,0,16),8,F); /* mankfluff */
   for(let i=0;i<4;i++){const lon=-8+i*5.5; /* frosttaggar längs ryggen */
    tri(P(lon-2,0,21),P(lon,0,27),P(lon+2.5,0,21),LT)}
  });
  const hl=17+atk*4;
  part(D(hl,0)+.5,()=>{ /* huvud */
   for(const sd of [-1,1])if(D(hl,sd*3.5)<D(hl,0))tri(P(hl-3,sd*3.5,25),P(hl-1,sd*3.5,32),P(hl+2,sd*3.5,25),DK);
   circ(P(hl,0,21),6.8,F);
   ell(P(hl+6,0,19),5,3.6,LT); /* nos */
   circ(P(hl+10.5,0,20),1.8,'#1a2430');
   if(atk){g.fillStyle='#7a1a22';const j=P(hl+6,0,15.5);ell(j,4,2.2,'#7a1a22');
    g.fillStyle='#fff';for(let i=0;i<3;i++){const tp=P(hl+4+i*2.6,0,17.6);tri([tp[0]-1,tp[1]],[tp[0]+1,tp[1]],[tp[0],tp[1]+2.6],'#fff')}}
   for(const sd of [-1,1])if(D(hl,sd*3.5)>D(hl,0))tri(P(hl-3,sd*3.5,25),P(hl-1,sd*3.5,32),P(hl+2,sd*3.5,25),F);
   for(const sd of [-1,1])if(D(hl+3,sd*3.8)>2)circ(P(hl+3,sd*3.8,23),1.5,'#4fb6ff');
  });
 }
 else if(m.t===5){ /* lavagolem */
  for(const sd of [-1,1])part(D(0,sd*6),()=>{ /* ben + fötter */
   const s=Math.sin(ph+(sd>0?Math.PI:0))*3;
   seg(P(s,sd*6,13),P(s,sd*6,2),8.5,D(0,sd*6)<0?DK:F);
   ell(P(s+2,sd*6,1.5),5,2.2,D(0,sd*6)<0?DK:F)});
  for(const sd of [-1,1])part(D(0,sd*16),()=>{ /* armar med stenknogar */
   const s=atk?0:Math.sin(ph+(sd>0?0:Math.PI))*3,fl2=atk?9:0,fh=atk?8:14;
   seg(P(0,sd*14,34),P(s*.5+fl2*.5,sd*17,24),9,D(0,sd*16)<0?DK:F);
   seg(P(s*.5+fl2*.5,sd*17,24),P(s+fl2,sd*16,fh),8,D(0,sd*16)<0?DK:F);
   circ(P(s+fl2,sd*16,fh-2),6,D(0,sd*16)<0?DK:F);
   g.strokeStyle='#ff7a1e';g.lineWidth=1.6;const fp=P(s+fl2,sd*16,fh-2);
   g.beginPath();g.moveTo(fp[0]-3,fp[1]-2);g.lineTo(fp[0]+1,fp[1]+1);g.lineTo(fp[0]+4,fp[1]-3);g.stroke()});
  part(0,()=>{ /* torso: bred fram/bak, smal i profil */
   const hw=14*(.55+.45*Math.abs(sf));
   const tl=P(0,-14,38),tr=P(0,14,38),br=P(0,11,12),bl=P(0,-11,12);
   const cx=(tl[0]+tr[0])/2;
   g.fillStyle=F;g.beginPath();
   g.moveTo(cx-hw,tl[1]);g.lineTo(cx+hw,tr[1]);g.lineTo(cx+hw*.8,br[1]);g.lineTo(cx-hw*.8,bl[1]);
   g.closePath();g.fill();
   g.fillStyle=fl?'#fff':shadeC(col,.14);g.beginPath(); /* axelplatta */
   g.moveTo(cx-hw,tl[1]);g.lineTo(cx+hw,tl[1]);g.lineTo(cx+hw*.9,tl[1]+5);g.lineTo(cx-hw*.9,tl[1]+5);
   g.closePath();g.fill();
   if(Math.abs(sf)>.25){ /* lavsprickor på framsidan, svagare bakifrån */
    g.strokeStyle=sf>0?'#ff7a1e':'rgba(255,122,30,.45)';g.lineWidth=2;g.beginPath();
    const cl2=p=>[Math.max(cx-hw*.78,Math.min(cx+hw*.78,p[0])),p[1]];
    const a=cl2(P(7,-6,32)),b=cl2(P(7,0,24)),c2=cl2(P(7,6,29)),d=cl2(P(7,-3,17)),e=cl2(P(7,4,15));
    g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);
    g.moveTo(d[0],d[1]);g.lineTo(e[0],e[1]);g.stroke();
    circ(b,2.4,'#ffd34d')}
  });
  part(D(0,0)+.5,()=>{ /* huvudblock */
   const hw=8*(.55+.45*Math.abs(sf)),hc=P(atk*2,0,44);
   g.fillStyle=F;g.beginPath();g.roundRect(hc[0]-hw,hc[1]-7,hw*2,14,3);g.fill();
   g.fillStyle=DK;g.fillRect(hc[0]-hw,hc[1]-7,hw*2,3.5); /* ögonbrynsskugga */
   if(sf>-.2)for(const sd of [-1,1]){const ex=hc[0]+cf*4+sd*3.4*Math.abs(sf);
    if(Math.abs(ex-hc[0])<hw-1.4){g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=6;
    g.fillRect(ex-1.6,hc[1]-1.2,3.2,2.4);g.shadowBlur=0}}
   if(sf>.55){g.strokeStyle='#2a1408';g.lineWidth=2;const mo=P(7,0,40);
    g.beginPath();g.moveTo(mo[0]-4,mo[1]);g.lineTo(mo[0]+4,mo[1]);g.stroke()}
  });
 }
 else if(m.t===7){ /* skorpion */
  for(const sd of [-1,1])for(let i=0;i<3;i++){const lon=-8+i*8;
   part(D(lon,sd*12),()=>{const s=Math.sin(ph+i*2.1+(sd>0?Math.PI:0))*2.5;
    seg(P(lon,sd*6,8),P(lon+s,sd*13,11),2.6,D(lon,sd*12)<0?DK:F);
    seg(P(lon+s,sd*13,11),P(lon+s+1,sd*16,0),2.2,D(lon,sd*12)<0?DK:F)})}
  const tailD=D(-16,0);
  part(tailD,()=>{ /* svans över ryggen med gadd */
   const pts=[[-12,10],[-19,15],[-21,24],[-15,32],[-8+(atk?7:0),atk?26:34]];
   g.strokeStyle=F;g.lineCap='round';
   for(let i=0;i<pts.length-1;i++){g.lineWidth=5-i*.7;g.beginPath();
    const a=P(pts[i][0],0,pts[i][1]),b=P(pts[i+1][0],0,pts[i+1][1]);
    g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}
   const tip=P(pts[4][0],0,pts[4][1]);
   tri([tip[0]-2,tip[1]-2],[tip[0]+2,tip[1]-2],[tip[0]+(atk?5:1),tip[1]+6],'#7dd04a');
   circ(tip,2.4,'#7dd04a')});
  part(0,()=>{ /* kropp med segment */
   seg(P(-12,0,9),P(10,0,9),13,F);
   seg(P(-9,0,12),P(8,0,12),7,LT);
   g.strokeStyle=DK;g.lineWidth=1.6;
   for(let i=0;i<3;i++){const a=P(-6+i*6,-5,13),b=P(-6+i*6,5,13);
    g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2-3,b[0],b[1]);g.stroke()}
   for(const sd of [-1,1])if(D(12,sd*2.5)>1)circ(P(12,sd*2.5,12),1.3,'#1a1208');
  });
  for(const sd of [-1,1])part(D(16,sd*10),()=>{ /* klor */
   const snap=atk?3:0;
   seg(P(9,sd*6,9),P(16,sd*10,10),4.5,D(16,sd*10)<0?DK:F);
   const c0=P(19+snap,sd*11,11);
   ell(c0,6,4.4,D(16,sd*10)<0?DK:LT,Math.atan2(sf*K,cf));
   tri(P(23+snap,sd*13,13),P(29+snap,sd*14,15),P(24+snap,sd*11,11),F);
   tri(P(23+snap,sd*9,9),P(29+snap,sd*8,7),P(24+snap,sd*11,11),F)});
 }
 else if(m.t===9){ /* stormörn */
  const hov=-16+w*4,flap=Math.sin(tm*10+(m.ph||0));
  g.translate(0,hov);
  for(const sd of [-1,1])part(D(-2,sd*18),()=>{ /* vingar */
   const tip=P(-6,sd*31,24+flap*9),mid=P(-2,sd*17,27+flap*6),base=P(2,sd*4,22);
   g.fillStyle=D(-2,sd*18)<0?DK:F;g.beginPath();
   g.moveTo(base[0],base[1]);g.quadraticCurveTo(mid[0],mid[1]-6,tip[0],tip[1]);
   const sc1=P(-8,sd*20,18+flap*5),sc2=P(-6,sd*10,17);
   g.quadraticCurveTo(sc1[0],sc1[1],sc2[0],sc2[1]);
   g.quadraticCurveTo(P(-3,sd*5,16)[0],P(-3,sd*5,16)[1],base[0],base[1]);
   g.closePath();g.fill();
});
  part(D(-13,0),()=>{ /* stjärtfjädrar */
   for(let i=-2;i<=2;i++)tri(P(-8,i*2,20),P(-17,i*4.5,16-Math.abs(i)),P(-9,i*3.4,17),i%2?DK:F)});
  part(0,()=>{ /* kropp */
   seg(P(-8,0,20),P(8,0,21),11,F);
   seg(P(-4,0,17),P(7,0,17),6,LT);
   if(atk)for(const sd of [-1,1]){ /* klor framåt vid attack */
    seg(P(4,sd*3,16),P(11,sd*5,10),2.4,'#d9a441');
    tri(P(11,sd*5,10),P(15,sd*6,7),P(12,sd*4,9),'#2a2018')}
  });
  part(D(11,0)+.5,()=>{ /* huvud + näbb + tofs */
   for(let i=-1;i<=1;i++)tri(P(8,i*2,27),P(5,i*3,33),P(11,i*2,27),LT);
   circ(P(11,0,24),5.2,F);
   tri(P(14,-2,25),P(21,0,23),P(14,2,21),'#d9a441');
   for(const sd of [-1,1])if(D(13,sd*3)>1)circ(P(13,sd*3,25.5),1.4,'#1a1010');
  });
 }
 else if(m.t===10){ /* vit orm med armar och faraos hatt (Robin) */
  part(D(-14,0),()=>{g.strokeStyle=F;g.lineCap='round';for(let i=0;i<4;i++){g.lineWidth=9-i*1.6;g.beginPath();const a=P(-6-i*6,Math.sin(ph+i*1.4)*4,5),b=P(-12-i*6,Math.sin(ph+(i+1)*1.4)*4,4);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}});
  part(0,()=>{seg(P(-8,0,6),P(2,0,16),13,F);seg(P(2,0,16),P(6,0,30),10,F);seg(P(-4,0,8),P(4,0,24),6,LT);
   g.strokeStyle='rgba(180,160,110,.7)';g.lineWidth=1.4;for(let i=0;i<3;i++){g.beginPath();const a=P(0+i*2,-5,14+i*6),b=P(0+i*2,5,14+i*6);g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+3,b[0],b[1]);g.stroke()}});
  for(const sd of [-1,1])part(D(4,sd*12),()=>{const s=Math.sin(ph+(sd>0?0:Math.PI))*3,fl2=atk?8:0;
   seg(P(4,sd*5,26),P(8+s*.5+fl2*.5,sd*12,20),4.6,D(4,sd*12)<0?DK:F);
   seg(P(8+s*.5+fl2*.5,sd*12,20),P(10+s+fl2,sd*13,13),4,D(4,sd*12)<0?DK:F);
   circ(P(10+s+fl2,sd*13,12),3.4,D(4,sd*12)<0?DK:F)});
  part(D(8,0)+.5,()=>{ell(P(8,0,36),8,6.4,F);ell(P(14,0,34),5.4,3.8,LT);
   if(atk){g.strokeStyle='#c22';g.lineWidth=1.8;const tp=P(19,0,33);g.beginPath();g.moveTo(tp[0],tp[1]);g.lineTo(tp[0]+cf*6,tp[1]+2);g.moveTo(tp[0]+cf*6,tp[1]+2);g.lineTo(tp[0]+cf*9,tp[1]-1);g.moveTo(tp[0]+cf*6,tp[1]+2);g.lineTo(tp[0]+cf*9,tp[1]+5);g.stroke();
    g.fillStyle='#fff';for(const sd of [-1,1]){const tp2=P(16,sd*2.4,31);tri([tp2[0]-1.4,tp2[1]],[tp2[0]+1.4,tp2[1]],[tp2[0],tp2[1]+4],'#fff')}}
   for(const sd of [-1,1])if(D(11,sd*3.6)>1)circ(P(11,sd*3.6,38),1.7,'#d9a441');
   /* faraos hatt: blå/guld nemes med uraeus */
   const hc=P(6,0,42);g.fillStyle='#2d5aa8';g.beginPath();g.moveTo(hc[0]-9,hc[1]+2);g.lineTo(hc[0]+9,hc[1]+2);g.lineTo(hc[0]+12,hc[1]+16);g.lineTo(hc[0]+5,hc[1]+16);g.lineTo(hc[0],hc[1]+4);g.lineTo(hc[0]-5,hc[1]+16);g.lineTo(hc[0]-12,hc[1]+16);g.closePath();g.fill();
   g.fillStyle='#ffd34d';for(let i=-2;i<=2;i++)g.fillRect(hc[0]+i*4-1.2,hc[1]+2,2.4,13);
   circ([hc[0]+cf*7,hc[1]-2],2.6,'#ffd34d');circ([hc[0]+cf*7,hc[1]-5],1.7,'#ffd34d')});
 }
 else if(m.t===11){ /* sfinxvakt: lejonkropp, faraohuvud */
  for(const [lon,lat,off] of [[10,-5,0],[10,5,Math.PI],[-10,-5,Math.PI],[-10,5,0]])
   part(D(lon,lat),()=>{const s=Math.sin(ph+off),lf=Math.max(0,Math.cos(ph+off))*2.5;
    seg(P(lon,lat,13),P(lon+s*3,lat,lf),5,D(lon,lat)<0?DK:F);ell(P(lon+s*3+2,lat,lf+1),3.6,1.8,D(lon,lat)<0?DK:F)});
  part(D(-16,0),()=>{g.strokeStyle=F;g.lineCap='round';g.lineWidth=4;g.beginPath();const a=P(-14,0,16),b=P(-22,Math.sin(ph*.5)*2,22);g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],b[0],b[1]-6);g.stroke();circ([b[0],b[1]-7],3,DK)});
  part(0,()=>{seg(P(-11,0,16),P(11,0,16),17,F);seg(P(-8,0,12),P(9,0,12),9,LT);circ(P(12,0,18),9,F)});
  part(D(15,0)+.5,()=>{const hp=P(15,0,28);circ(hp,7.6,fl?'#fff':'#d8b26e');
   const hc=[hp[0],hp[1]-6];g.fillStyle='#2d5aa8';g.beginPath();g.moveTo(hc[0]-8,hc[1]);g.lineTo(hc[0]+8,hc[1]);g.lineTo(hc[0]+11,hc[1]+15);g.lineTo(hc[0]+4,hc[1]+15);g.lineTo(hc[0],hc[1]+3);g.lineTo(hc[0]-4,hc[1]+15);g.lineTo(hc[0]-11,hc[1]+15);g.closePath();g.fill();
   g.fillStyle='#ffd34d';for(let i=-1;i<=1;i++)g.fillRect(hc[0]+i*5-1.2,hc[1],2.4,13);
   for(const sd of [-1,1])if(D(17,sd*3.4)>1)circ(P(17,sd*3.4,29),1.5,'#1a1208')});
 }
 else if(m.t===12){ /* faraopräst */
  part(0,()=>{const hw=11*(.55+.45*Math.abs(sf));g.fillStyle=F;g.beginPath();g.moveTo(-hw,0);g.lineTo(-hw*.7,-30);g.lineTo(hw*.7,-30);g.lineTo(hw,0);g.closePath();g.fill();
   g.fillStyle='#ffd34d';g.fillRect(-hw*.7,-30,hw*1.4,4);g.fillRect(-2,-26,4,24)});
  for(const sd of [-1,1])part(D(2,sd*11),()=>{seg(P(0,sd*8,26),P(6+(atk?6:0),sd*12,16),4.6,D(2,sd*11)<0?DK:F);circ(P(6+(atk?6:0),sd*12,15),3.2,D(2,sd*11)<0?DK:F)});
  part(D(2,0)+.5,()=>{circ(P(2,0,38),6.8,fl?'#fff':'#d8a878');
   const hc=P(2,0,44);g.fillStyle='#7a1a2a';g.beginPath();g.moveTo(hc[0]-7,hc[1]+2);g.lineTo(hc[0]+7,hc[1]+2);g.lineTo(hc[0]+5,hc[1]-11);g.lineTo(hc[0]-5,hc[1]-11);g.closePath();g.fill();
   g.fillStyle='#ffd34d';g.fillRect(hc[0]-7,hc[1],14,3);circ([hc[0],hc[1]-13],2.4,'#ffd34d');
   for(const sd of [-1,1])if(D(4,sd*3)>1)circ(P(4,sd*3,39),1.4,'#1a0a1a')});
 }
 parts.sort((a,b)=>a[0]-b[0]);for(const [,fn] of parts)fn();
}
function drawMob(m,tm){if(m.ev)invSmoke(m.x,m.y,m.r*1.6,tm);if(m.wb){drawDragon(m,tm,m.hit>0);return}const b=MT[m.t],fl=m.hit>0,col=m.tint||(m.raidb?['#e8e1cf','#bfe8ff','#8a5acf','#b3122a'][m.st||0]:b.col);g.save();g.translate(m.x,m.y);const s=m.r/MT[m.t].r*(m.t===3?1.3:1);
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,2,m.r,m.r*.38,0,0,7);g.fill();
 if(m.el){g.strokeStyle=m.rare?'#ff8a1e':'#f2d04a';g.lineWidth=2;g.beginPath();g.ellipse(0,2,m.r+5,m.r*.45+3,0,0,7);g.stroke()}
 if(m.db&&(m.db.freeze||m.db.stun)){g.strokeStyle=m.db.freeze?'#bfe8ff':'#ffd34d';g.lineWidth=2;g.beginPath();g.ellipse(0,-m.r*1.2,m.r*.9,m.r*1.4,0,0,7);g.stroke()}
 g.scale(s,s);const L=faceX(m)<m.x?-1:1,w=Math.sin(tm*7+m.ph);
 const _n18=(m.t===2||m.t===4||m.t===5||m.t===7||m.t===9||m.t>=10)&&!(typeof SETG!=='undefined'&&SETG.oldFig);
 const _f18=_n18?Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/(Math.PI/9))*(Math.PI/9):0;
 const lg=m.lunge>0?(_n18?Math.cos(_f18)*6:L*6):0;g.translate(lg,m.lunge>0&&_n18?Math.sin(_f18)*2.7:0);
 if(_n18){drawMob18(m,tm,col,fl,w);
  if(m.rare&&!m.raidb){g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(-6,-58);g.lineTo(-3,-64);g.lineTo(0,-59);g.lineTo(3,-64);g.lineTo(6,-58);g.fill()}
  g.restore();return}
 if((m.boss&&!m.raidb)||(m.raidb&&m.st===3)){g.fillStyle=fl?'#fff':'#3a0610';for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*8,-30);g.quadraticCurveTo(sd*34,-52+w*3,sd*40,-22);g.lineTo(sd*26,-30);g.lineTo(sd*30,-14);g.closePath();g.fill()}}
 const F=fl?'#fff':col;
 if(m.t===0){g.strokeStyle=F;g.lineWidth=3;g.beginPath();g.moveTo(-4,0);g.lineTo(-3,-12+w);g.moveTo(4,0);g.lineTo(3,-12-w);g.moveTo(0,-12);g.lineTo(0,-28);g.stroke();
  g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-7,-24+i*4);g.lineTo(7,-24+i*4);g.stroke()}g.beginPath();g.moveTo(-2,-26);g.lineTo(L*14,-20+w*2);g.stroke();
  g.fillStyle=F;g.beginPath();g.arc(0,-34,7,0,7);g.fill();g.fillStyle='#1a0a0a';g.fillRect(-4,-36,3,3);g.fillRect(1,-36,3,3);if(m.raidb){g.fillStyle='#d9a441';g.beginPath();g.moveTo(-7,-40);g.lineTo(-4,-48);g.lineTo(0,-42);g.lineTo(4,-48);g.lineTo(7,-40);g.fill()}}
 else if(m.t===1||m.t===8){g.fillStyle=fl?'#fff':m.t===8?'#2a5a5a':'#3d4a2b';g.fillRect(-6,-10,5,10);g.fillRect(1,-10,5,10);g.fillStyle=F;g.beginPath();g.ellipse(L*2,-20,11,13,L*.3,0,7);g.fill();
  g.strokeStyle=F;g.lineWidth=4;g.beginPath();g.moveTo(L*4,-24);g.lineTo(L*18,-20+w*2);g.moveTo(L*2,-18);g.lineTo(L*16,-14-w*2);g.stroke();g.beginPath();g.arc(L*7,-35,7,0,7);g.fill();g.fillStyle=m.t===8?'#bfe8ff':'#ffe14d';g.fillRect(L*9-1,-37,2.5,2.5);if(m.t===8){g.strokeStyle='#3f8f4f';g.lineWidth=2;g.beginPath();g.moveTo(-6,-26);g.lineTo(-8,-10);g.stroke()}}
 else if(m.t===2){g.translate(0,-8+w*3);g.globalAlpha=.75;g.fillStyle=F;g.beginPath();g.moveTo(-11,4);for(let i=0;i<=4;i++)g.lineTo(-11+i*5.5,(i%2?-2:4)+w);g.lineTo(11,-20);g.arc(0,-22,11,0,Math.PI,true);g.closePath();g.fill();g.globalAlpha=1;g.fillStyle=m.raidb&&m.st===1?'#ffffff':'#0a1240';g.beginPath();g.ellipse(-4,-24,2.5,3.5,0,0,7);g.ellipse(4,-24,2.5,3.5,0,0,7);g.fill();if(m.raidb&&m.st===1){g.fillStyle='#bfe8ff';g.beginPath();g.moveTo(-9,-30);g.lineTo(-5,-42);g.lineTo(0,-32);g.lineTo(5,-42);g.lineTo(9,-30);g.fill()}}
 else if(m.t===4){g.fillStyle=F;g.beginPath();g.ellipse(0,-14,16,8,0,0,7);g.fill();g.fillRect(-12,-10,3,10+w);g.fillRect(-5,-10,3,10-w);g.fillRect(4,-10,3,10+w);g.fillRect(10,-10,3,10-w);
  g.beginPath();g.ellipse(L*16,-20,7,6,0,0,7);g.fill();g.beginPath();g.moveTo(L*13,-25);g.lineTo(L*15,-31);g.lineTo(L*18,-25);g.fill();g.fillStyle='#4fb6ff';g.fillRect(L*19-1,-22,2.5,2.5);g.strokeStyle=F;g.lineWidth=3;g.beginPath();g.moveTo(-L*15,-16);g.quadraticCurveTo(-L*24,-20+w*3,-L*22,-26);g.stroke()}
 else if(m.t===5){g.fillStyle=F;g.beginPath();g.roundRect(-14,-36,28,28,5);g.fill();g.fillRect(-12,-10,9,10);g.fillRect(3,-10,9,10);g.beginPath();g.roundRect(-22,-32,9,20,3);g.roundRect(13,-32,9,20,3);g.fill();g.beginPath();g.roundRect(-8,-48,16,13,3);g.fill();
  g.strokeStyle='#ff7a1e';g.lineWidth=2;g.beginPath();g.moveTo(-8,-30);g.lineTo(0,-22);g.lineTo(6,-28);g.moveTo(-4,-16);g.lineTo(4,-12);g.stroke();g.fillStyle='#ffd34d';g.fillRect(-5,-44,3,3);g.fillRect(2,-44,3,3)}
 else if(m.t===6){const sq=1+Math.sin(tm*4+m.ph)*.08;g.scale(1/sq,sq);g.fillStyle=F;g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(-18,-28,0,-30);g.quadraticCurveTo(18,-28,16,0);g.closePath();g.fill();g.fillStyle='#2a3a1a';g.beginPath();g.arc(-6,-18,3,0,7);g.arc(6,-18,3,0,7);g.fill();g.fillStyle='#9be07a';g.globalAlpha=.6;g.beginPath();g.arc(10,-8,3,0,7);g.arc(-12,-6,2,0,7);g.fill();g.globalAlpha=1}
 else if(m.t===7){g.fillStyle=F;g.beginPath();g.ellipse(0,-8,14,7,0,0,7);g.fill();for(let i=-1;i<=1;i++){g.fillRect(-10+i*2,-4,2,6+w*(i%2?1:-1));g.fillRect(8+i*2,-4,2,6-w*(i%2?1:-1))}g.beginPath();g.ellipse(L*14,-10,6,4,0,0,7);g.fill();g.beginPath();g.moveTo(L*18,-12);g.lineTo(L*26,-18);g.lineTo(L*22,-8);g.fill();
  g.strokeStyle=F;g.lineWidth=4;g.beginPath();g.moveTo(-L*12,-8);g.quadraticCurveTo(-L*22,-26,-L*6,-30+w*2);g.stroke();g.fillStyle='#7dd04a';g.beginPath();g.arc(-L*6,-30+w*2,3,0,7);g.fill()}
 else if(m.t===9){g.translate(0,-16+w*4);g.fillStyle=F;for(const sd of [-1,1]){g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(sd*16,-24-w*10,sd*30,-10+w*4);g.lineTo(sd*10,-4);g.fill()}g.beginPath();g.ellipse(0,-6,8,6,0,0,7);g.fill();g.beginPath();g.arc(L*8,-12,5,0,7);g.fill();g.fillStyle='#d9a441';g.beginPath();g.moveTo(L*12,-13);g.lineTo(L*18,-11);g.lineTo(L*12,-9);g.fill();g.fillStyle='#1a1010';g.fillRect(L*9-1,-14,2,2)}
 else{g.fillStyle=fl?'#fff':'#5a0710';g.fillRect(-7,-12,6,12);g.fillRect(1,-12,6,12);g.fillStyle=F;g.beginPath();g.roundRect(-11,-32,22,22,7);g.fill();g.beginPath();g.arc(0,-37,8,0,7);g.fill();
  g.fillStyle='#e8d8b0';g.beginPath();g.moveTo(-6,-42);g.lineTo(-12,-54);g.lineTo(-3,-44);g.moveTo(6,-42);g.lineTo(12,-54);g.lineTo(3,-44);g.fill();
  g.fillStyle='#ffd34d';g.shadowColor='#ff8a1e';g.shadowBlur=6;g.fillRect(-5,-39,3,2);g.fillRect(2,-39,3,2);g.shadowBlur=0;g.strokeStyle='#5a0710';g.lineWidth=3;g.beginPath();g.moveTo(-L*10,-16);g.quadraticCurveTo(-L*22,-14+w*4,-L*20,-28);g.stroke()}
 if(m.rare&&!m.raidb){g.fillStyle='#ffcf3a';g.beginPath();g.moveTo(-6,-58);g.lineTo(-3,-64);g.lineTo(0,-59);g.lineTo(3,-64);g.lineTo(6,-58);g.fill()}
 g.restore()}
/* 3 Sprite-cache figurer + 4 statiskt dekorlager (Robin 2026-12-22):
   på Low/Medium eller termisk>=1 ritas monster/dekor en gång till
   offscreen-canvas per utseende/riktning/gångfas (kvantiserad) och
   blitas sedan. Cache 256 resp. 192 — större än max synliga figurer
   (monster-tak 32) så folkmassor aldrig bygger om varje frame.
   High/Ultra ritar vektor som förut. Hjälte/peers (1+få) orörda. */
const MOB_SPR=new Map(),DEC_SPR=new Map();
function _sprGet(map,key,w,h,render){
 let c=map.get(key);
 if(c){map.delete(key);map.set(key,c);return c}
 c=document.createElement('canvas');c.width=w;c.height=h;
 const main=g;g=c.getContext('2d');try{render()}finally{g=main}
 map.set(key,c);while(map.size>(map===MOB_SPR?256:192))map.delete(map.keys().next().value);
 return c;
}
const _drawMobRaw=drawMob;
drawMob=function(m,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak||m.wb||m.ev||m.r>40)return _drawMobRaw(m,tm);
 const b=MT[m.t],col=m.tint||(m.raidb?['#e8e1cf','#bfe8ff','#8a5acf','#b3122a'][m.st||0]:b.col);
 const ang=Math.atan2(faceY(m)-m.y,faceX(m)-m.x),dir=Math.round(ang/(Math.PI/9));
 const wq=Math.round(Math.sin(tm*7+m.ph)*2)/2; /* gångfas 5 lägen */
 const key=[m.t,col,m.hit>0?1:0,m.rare?1:0,m.el?1:0,m.boss?1:0,m.raidb?1:0,m.st||0,dir,wq,Math.round(m.r/4),m.db&&(m.db.freeze||m.db.stun)?1:0,FIGLOD,typeof SETG!=='undefined'&&SETG.oldFig?1:0].join('|');
 const c=_sprGet(MOB_SPR,key,192,192,()=>{
  const a=dir*Math.PI/9,clone=Object.assign({},m,{x:96,y:140,aggro:1,tgx:96+Math.cos(a)*100,tgy:140+Math.sin(a)*100,lunge:0});
  const tmQ=(Math.asin(Math.max(-1,Math.min(1,wq)))-m.ph)/7;
  _drawMobRaw(clone,tmQ);
 });
 const lg=m.lunge>0?Math.cos(dir*Math.PI/9)*6:0;
 g.drawImage(c,m.x-96+lg,m.y-140+(m.lunge>0?Math.sin(dir*Math.PI/9)*2.7:0));
};
const _drawDecorRaw=drawDecor;
drawDecor=function(d,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak)return _drawDecorRaw(d,tm);
 const sway=Math.round(Math.sin(tm*1.2+d.ph)*2)/2;
 const key=[d.k,Math.round((d.s||1)*4),Z.z,sway].join('|');
 const c=_sprGet(DEC_SPR,key,192,192,()=>{
  const clone=Object.assign({},d,{x:96,y:150});
  const tmQ=(Math.asin(Math.max(-1,Math.min(1,sway)))-d.ph)/1.2;
  _drawDecorRaw(clone,tmQ);
 });
 g.drawImage(c,d.x-96,d.y-150);
};

/* 3 Byggnads-/väggcache: wallTile (hus/murar) cachas per zon/variant/
   granne/natt och blitas i radloopen — djupordningen mot figurer behålls
   eftersom bliten sker på samma ställe som direkt ritning gjorde. */
const WALL_SPR=new Map();
function drawWallCached(sx,sy,tx,ty,tm){
 const weak=(typeof GQ==='function'&&GQ()<=1)||(typeof thermLvl==='function'&&thermLvl()>=1);
 if(!weak||Z.pal.sky)return wallTile(sx,sy,tx,ty,tm);
 const N=Z.N,M=Z.M,i=ty*N+tx;
 const key=[Z.z,M[i],Z.V[i],Z.TH?Z.TH[i]:'',ty+1<N?M[i+N]:1,ty>0?M[i-N]:1,(tx+ty)%3,typeof isNight==='function'&&isNight()?1:0,typeof JUL!=='undefined'&&JUL?1:0].join('|');
 let c=WALL_SPR.get(key);
 if(c){WALL_SPR.delete(key);WALL_SPR.set(key,c)}
 else{c=document.createElement('canvas');c.width=T;c.height=T+36;const main=g;g=c.getContext('2d');g.translate(0,36);
  try{wallTile(0,0,tx,ty,tm)}finally{g=main}
  WALL_SPR.set(key,c);while(WALL_SPR.size>256)WALL_SPR.delete(WALL_SPR.keys().next().value)}
 g.drawImage(c,sx,sy-36);
}
function drawLoot(l){g.save();g.translate(l.x,l.y);
 if(l.k==='guld'){g.fillStyle='#8a6a1e';g.beginPath();g.ellipse(0,0,7,3,0,0,7);g.fill();g.fillStyle='#f2d04a';g.beginPath();g.ellipse(-2,-2,5,2.5,0,0,7);g.ellipse(3,-1,4,2,0,0,7);g.fill()}
 else if(l.k==='dryck'){g.fillStyle='#c22';g.beginPath();g.arc(0,-6,6,0,7);g.fill();g.fillStyle='#ddd';g.fillRect(-2,-16,4,5)}
 else{const c=RAR[l.it.r].c;if(l.it.r>=1){const gr=g.createLinearGradient(0,-90,0,0);gr.addColorStop(0,c+'00');gr.addColorStop(1,c+'66');g.fillStyle=gr;g.fillRect(-6,-90,12,90)}g.fillStyle='#0008';g.beginPath();g.ellipse(0,2,15,5,0,0,7);g.fill();drawItemIcon(g,l.it,0,-14,34)}
 g.restore()}
function wrapT(s,max){const w=s.split(' '),out=[];let cur='';for(const x of w){const t=cur?cur+' '+x:x;if(g.measureText(t).width>max&&cur){out.push(cur);cur=x}else cur=t}if(cur)out.push(cur);return out.slice(0,3)}
/* v221 · pratbubbla med bildminiatyr: imgU = bild-URL eller null. Miniatyren (max 64x64)
   ligger överst i bubblan, texten under. Bilden cachas (max 50 URL:er) och ritas först
   när den laddats (spelet ritar om varje bildruta, så den dyker upp av sig själv).
   Trasig bild = ingen miniatyr; tom text + ingen miniatyr = ingen bubbla alls. */
const sayImgC={};
function sayImgEl(u){let im=sayImgC[u];if(!im){if(Object.keys(sayImgC).length>=50)delete sayImgC[Object.keys(sayImgC)[0]];im=new Image();im.onerror=()=>{im._e=1};sayImgC[u]=im;im.src=u}return im}
function bubble(x,y,s,imgU){g.font='600 13px "Alegreya Sans",sans-serif';let tw=0,th=0,im=null;
 if(imgU){im=sayImgEl(imgU);if(!im._e&&im.complete&&im.naturalWidth>0){const sc=Math.min(64/im.naturalWidth,64/im.naturalHeight);tw=Math.round(im.naturalWidth*sc);th=Math.round(im.naturalHeight*sc)}}
 const ls=s?wrapT(s,170):[];const twd=ls.length?Math.max(...ls.map(l=>g.measureText(l).width)):0;
 const w=Math.max(twd,tw)+16,h=ls.length*16+10+th+(th&&ls.length?6:0);
 if(!ls.length&&!th)return;
 g.fillStyle='#f3ead8';g.beginPath();g.roundRect(x-w/2,y-h,w,h,8);g.fill();g.beginPath();g.moveTo(x-5,y);g.lineTo(x+5,y);g.lineTo(x,y+6);g.fill();
 if(th)g.drawImage(im,x-tw/2,y-h+5,tw,th);
 g.fillStyle='#1a1010';g.textAlign='center';ls.forEach((l,i)=>g.fillText(l,x,y-h+19+th+(th?6:0)+i*16))}
/* 11 Textcache: namnplattor ritas en gång per namn/färg/font och blitas;
   fillText+measure per frame för varje skylt försvinner. Cache 256. */
const TAG_C=new Map();
function tag(x,y,name,col,hp,font){const f=font||'700 13px "Alegreya Sans",sans-serif',key=name+'|'+col+'|'+f;
 let c=TAG_C.get(key);
 if(c){TAG_C.delete(key);TAG_C.set(key,c)}
 else{g.font=f;const w=Math.ceil(g.measureText(name).width)+4;c=document.createElement('canvas');c.width=w;c.height=20;
  const x2=c.getContext('2d');x2.font=f;x2.textAlign='center';x2.fillStyle='#000';x2.fillText(name,w/2+1,15);x2.fillStyle=col;x2.fillText(name,w/2,14);
  TAG_C.set(key,c);while(TAG_C.size>256)TAG_C.delete(TAG_C.keys().next().value)}
 g.drawImage(c,x-c.width/2,y-14);
 if(hp!=null){g.fillStyle='#000a';g.fillRect(x-18,y+4,36,4);g.fillStyle='#d23';g.fillRect(x-18,y+4,36*hp,4)}}
/* 11 Gradientcache: ljushålens radialgradient återanvänds per radie/alpha
   (centrerad i origo + translate) i stället för ny gradient per fackla/frame. */
const HOLE_G=new Map();
function hole(x,y,r,a){const sx=(x-camX)/FS,sy=(y-camY)/FS,rr=r/FS;if(sx<-rr||sy<-rr||sx>fog.width+rr||sy>fog.height+rr)return;
 const key=Math.round(rr/4)+'|'+Math.round(a*20);let gr=HOLE_G.get(key);
 if(!gr){gr=fg.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.55,'rgba(0,0,0,'+a*.7+')');gr.addColorStop(1,'rgba(0,0,0,0)');HOLE_G.set(key,gr);if(HOLE_G.size>64)HOLE_G.delete(HOLE_G.keys().next().value)}
 fg.save();fg.translate(sx,sy);fg.fillStyle=gr;fg.beginPath();fg.arc(0,0,rr,0,7);fg.fill();fg.restore()}
/* weather */
let WX=[];
function weather(){if(!Z||Z.inside)return null;const z=Z.z,r=hash(z+Math.floor(Date.now()/180000))%100;
 if(z==='frost')return{k:'sno',storm:r<30};if(z==='helv')return{k:'aska'};if(z==='trask')return r<50?{k:'regn'}:{k:'dimma'};if(z==='oken')return r<25?{k:'sand',storm:1}:null;if(z==='aska')return r<20?{k:'regn'}:null;
 if(z==='sjunken')return{k:'bubblor'};if(z==='himmel')return{k:'vind'};return null}
function weatherTick(dt){const w=weather();const n=w&&w.k!=='dimma'?(w.storm?170:90):0;while(WX.length<n)WX.push({x:Math.random()*W,y:Math.random()*H,v:Math.random()});if(WX.length>n)WX.length=n;if(!w)return;
 for(const p of WX){if(w.k==='sno'){p.y+=(30+p.v*40)*dt*(w.storm?3:1);p.x+=(Math.sin(p.y*.02+p.v*6)*20+(w.storm?160:0))*dt}else if(w.k==='regn'){p.y+=620*dt;p.x+=90*dt}else if(w.k==='aska'){p.y+=22*dt;p.x+=Math.sin(p.y*.03+p.v*6)*12*dt}else if(w.k==='sand'){p.x+=520*dt;p.y+=Math.sin(p.x*.02)*30*dt}else if(w.k==='bubblor'){p.y-=40*(.5+p.v)*dt;p.x+=Math.sin(p.y*.05)*10*dt}else{p.x+=320*(.5+p.v)*dt}
  if(p.y>H+10)p.y=-10;if(p.y<-10)p.y=H+10;if(p.x>W+10)p.x=-10;if(p.x<-10)p.x=W+10}}
function drawWeather(){const w=weather();if(!w)return;g.save();
 if(w.k==='dimma'){g.fillStyle='rgba(180,200,170,.18)';g.fillRect(0,0,W,H)}else if(w.k==='sand'){g.fillStyle='rgba(200,160,100,.22)';g.fillRect(0,0,W,H)}else if(w.storm&&w.k==='sno'){g.fillStyle='rgba(220,235,250,.14)';g.fillRect(0,0,W,H)}
 for(const p of WX){if(w.k==='sno'){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(p.x,p.y,2+p.v*2,2+p.v*2)}else if(w.k==='regn'){g.strokeStyle='rgba(170,200,230,.5)';g.lineWidth=1;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-5,p.y-14);g.stroke()}
  else if(w.k==='aska'){g.fillStyle='rgba(255,140,60,'+(.3+p.v*.5)+')';g.fillRect(p.x,p.y,2,2)}else if(w.k==='sand'){g.fillStyle='rgba(230,190,120,.6)';g.fillRect(p.x,p.y,6,1.5)}else if(w.k==='bubblor'){g.strokeStyle='rgba(200,240,255,.5)';g.beginPath();g.arc(p.x,p.y,2+p.v*3,0,7);g.stroke()}else{g.strokeStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-30,p.y);g.stroke()}}g.restore()}
const nmCol=q=>P.party&&P.party.mem.some(x=>x.p===q.id)?'#8fd0ff':enemyPeer(q)?'#ff7a7a':q.lk.ti?TI[q.lk.ti].c:PCN[q.c];
/* v216 · dungeon-pop-in: campTick spawnar ett lägers monster redan när spelaren är
   inom 900 px, men i en dungeon syns bara ~340 px runt spelaren (mörkerhålet) —
   lägren ligger ~350 px isär, så flera monster korsar in i ljuset i samma tick och
   dyker upp som ett kluster mitt i mörkret. mobFade tonar in monstret 0→1 över
   0,8 s från första gången det är inom 360 px (strax utanför ljuskanten), i stället
   för att det poppar. Utanför dungeons: 1 (ingen ändring). tm är sekunder. */
function mobFade(m,tm){if(!isDung(Z.z))return 1;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d>360)return 1;if(m.fade0==null)m.fade0=tm;return Math.min(1,Math.max(0,(tm-m.fade0)/.8))}
function drawCitySunbeams(tm){
 const drift=Math.sin(tm*.22)*W*.018;
 g.save();g.translate(W*.04,-H*.17);g.rotate(-.43);
 for(let i=0;i<4;i++){
  const cx=W*(.06+i*.145)+drift*(i%2?1:-1),half=W*(.023+(i%3)*.008);
  const beam=g.createLinearGradient(cx-half,0,cx+half,0);
  beam.addColorStop(0,'rgba(255,235,172,0)');
  beam.addColorStop(.52,'rgba(255,235,172,'+(i%2?.13:.19)+')');
  beam.addColorStop(1,'rgba(255,235,172,0)');
  g.fillStyle=beam;g.beginPath();g.moveTo(cx-half*.46,0);g.lineTo(cx+half*.46,0);
  g.lineTo(cx+half,H*1.65);g.lineTo(cx-half,H*1.65);g.fill();
 }
 g.restore();
}
/* Steg 3 (Robin 2026-12-22): golv-prerender. Statiska golvrutor (v===0)
   ritas en gång till 8x8-chunkar (384 px) och blitas sedan, i stället
   för ~570 floorTile-anrop/frame på stor skärm. Bara på Low/Medium
   (GQ<=1) där det behövs — High/Ultra ritar direkt som förut, så ingen
   skärpeförlust där. Vatten (animerat) och himmelväggar ritas alltid
   direkt. Nyckeln innehåller hash av chunkens M/V/TH så ändrade rutor
   (dörrar, väggar) ritar om chunken. Max 64 chunkar (~9 Mpx) i cache,
   äldsta åker ut. Överlägg (v5Floor/v6Floor m.m.) ligger kvar ovanpå. */
const FLOOR_CH=new Map();let FLOOR_CH_Z='';
function floorChunks(x0,x1,y0,y1){
 const N=Z.N,M=Z.M,CS=8;
 if(FLOOR_CH_Z!==Z.z){FLOOR_CH.clear();FLOOR_CH_Z=Z.z}
 for(let cy=Math.floor(y0/CS);cy<=Math.floor(y1/CS);cy++)for(let cx=Math.floor(x0/CS);cx<=Math.floor(x1/CS);cx++){
  let h=2166136261;
  for(let ty=cy*CS;ty<Math.min(N,(cy+1)*CS);ty++)for(let tx=cx*CS;tx<Math.min(N,(cx+1)*CS);tx++){
   const i=ty*N+tx;h=Math.imul(h^(M[i]+1),16777619);h=Math.imul(h^(Z.V[i]+1),16777619);
   if(Z.TH)h=Math.imul(h^(Z.TH[i]+1),16777619);
  }
  const key=cx+','+cy+','+(h>>>0);
  let c=FLOOR_CH.get(key);
  if(c){FLOOR_CH.delete(key);FLOOR_CH.set(key,c)}
  else{
   c=document.createElement('canvas');c.width=c.height=CS*T;
   const main=g;g=c.getContext('2d');g.translate(-cx*CS*T,-cy*CS*T);
   try{for(let ty=cy*CS;ty<Math.min(N,(cy+1)*CS);ty++)for(let tx=cx*CS;tx<Math.min(N,(cx+1)*CS);tx++)
     if(M[ty*N+tx]===0)floorTile(tx*T,ty*T,tx,ty)}finally{g=main}
   FLOOR_CH.set(key,c);
   while(FLOOR_CH.size>64)FLOOR_CH.delete(FLOOR_CH.keys().next().value);
  }
  g.drawImage(c,cx*CS*T,cy*CS*T);
 }
}

'use strict';
/* Gear-svep (Robin 2027-01-01, Claudes rekommendation, prototyp v3 godkänd):
   buren utrustning efter ikonerna med lugnare färger, föremål för föremål.
   Gäller när ett set är aktivt (lk.set, 4+ delar): alla 8 klasser får eget
   huvudplagg, torso, axelskydd ÖVER armarna, stövlar ÖVER benen, mantel och
   vapen efter ikonen (originalvapnet döljs med lk.nw). Rogue = prototyp v3:
   huva v1 (styv spets bakåt) + mask + dolkar. Setnivå styr paletten:
   n nybörjare dämpat brunt, g gladiator vinrött/guld, r klassens eget,
   l legendariskt klass + ljusare trim och ädelsten. */
(function(){
 if(typeof drawHero!=='function')return;
 const prev=drawHero,OL='#17100c';
 /* klasspaletter: huvud, mörk, ljus, läder, trim, metall, metall mörk, accent */
 const CP={
  krigare:{a:'#5d4a42',d:'#3d2f2a',h:'#7a6055',lea:'#3a2c22',tr:'#b08a4a',me:'#9aa0a6',md:'#5c6167',ac:'#8a3a30',kind:'plate',head:'hornhelm'},
  paladin:{a:'#cfc4a8',d:'#9a8c6c',h:'#e8dfc8',lea:'#5a4630',tr:'#b08a4a',me:'#c9cdd2',md:'#7d838c',ac:'#7a9ab8',kind:'plate',head:'winghelm'},
  rogue:{a:'#4a3550',d:'#352540',h:'#5d4468',lea:'#3a2c22',tr:'#b08a4a',me:'#c99a52',md:'#8a5f2c',ac:'#5a3038',kind:'leather',head:'hoodmask'},
  dh:{a:'#2e4038',d:'#1e2c26',h:'#42584c',lea:'#2c241c',tr:'#8a9a7a',me:'#a8b8ae',md:'#5f6f64',ac:'#3a7a5c',kind:'leather',head:'hornblind'},
  jagare:{a:'#4a5a38',d:'#33402a',h:'#61754a',lea:'#4a3826',tr:'#a8845a',me:'#b8a888',md:'#77694e',ac:'#7a8a4a',kind:'leather',head:'hoodleaf'},
  magiker:{a:'#3d4470',d:'#2a3054',h:'#525c8c',lea:'#38304a',tr:'#b8a86a',me:'#aebadd',md:'#6a76a0',ac:'#8ab8d8',kind:'robe',head:'pointy'},
  warlock:{a:'#4a2c34',d:'#331e24',h:'#633c46',lea:'#2e2018',tr:'#a8763e',me:'#c0a090',md:'#7d5f52',ac:'#b85c38',kind:'robe',head:'hoodskull'},
  druid:{a:'#5a4630',d:'#40321f',h:'#755c40',lea:'#46341f',tr:'#8a9a5a',me:'#c4b294',md:'#847254',ac:'#6a9a4a',kind:'robe',head:'antler'}};
 function pal(cls,set){
  const p=Object.assign({},CP[cls]||CP.krigare);
  if(set==='n'){p.a='#6a5138';p.d='#4c3a28';p.h='#86684a';p.tr='#a8845a';p.ac='#7a6a4a'}
  if(set==='g'){p.a='#5c2e30';p.d='#3f1f22';p.h='#7a4245';p.tr='#b08a4a';p.ac='#8a3a30'}
  if(set==='l'){p.tr='#d8b46a';p.h=p.h}
  p.l=set==='l';return p;
 }
 function path(c,pts,fill,lw){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=OL;c.lineWidth=lw||1.6;c.lineJoin='round';c.stroke()}
 function ell(c,x,y,rx,ry,fill,lw){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=OL;c.lineWidth=lw||1.6;c.stroke()}
 /* vapen efter ikonen, ritade längs +x från greppets mitt */
 function weapon(c,kind,x,y,ang,flip,P){
  c.save();c.translate(x,y);c.rotate(ang);if(flip)c.scale(1,-1);
  const grip=()=>{ell(c,-6.2,0,2,2,P.md,1);path(c,[[-5.2,-1.9],[0.5,-1.9],[0.5,1.9],[-5.2,1.9]],'#4a2f1a',1.1);
   c.strokeStyle='#2a180c';c.lineWidth=0.9;for(const gx of[-3.8,-2,-0.2]){c.beginPath();c.moveTo(gx,-1.8);c.lineTo(gx+1,1.8);c.stroke()}};
  if(kind==='Dolk'){grip();
   path(c,[[0.5,-5.6],[3.4,-5.6],[3.4,5.6],[0.5,5.6]],P.tr,1.2);
   path(c,[[1.95,-2.2],[3.6,0],[1.95,2.2],[0.3,0]],'#c05c28',0.9);
   path(c,[[3.4,-2.5],[17,-1.1],[21.5,0],[17,1.1],[3.4,2.5]],P.me,1.3);
   path(c,[[3.4,-2.5],[17,-1.1],[21.5,0],[3.4,0]],P.h,0.7);
   c.strokeStyle=P.md;c.lineWidth=1.1;c.beginPath();c.moveTo(5,0);c.lineTo(17.5,0);c.stroke();
  }else if(kind==='Svärd'){grip();
   path(c,[[0.5,-6.4],[3.2,-6.4],[3.2,6.4],[0.5,6.4]],P.tr,1.2);
   ell(c,1.85,0,1.7,1.7,P.ac,0.9);
   path(c,[[3.2,-3],[26,-1.4],[31.5,0],[26,1.4],[3.2,3]],P.me,1.3);
   path(c,[[3.2,-3],[26,-1.4],[31.5,0],[3.2,0]],'#d8dce0',0.7);
   c.strokeStyle=P.md;c.lineWidth=1.1;c.beginPath();c.moveTo(5,0);c.lineTo(26,0);c.stroke();
  }else if(kind==='Yxa'){
   path(c,[[-14,-2],[-14,2],[16,1.6],[16,-1.6]],'#5a4028',1.2);
   ell(c,-14.5,0,2.2,2.6,P.md,1);
   path(c,[[8,-3],[20,-13],[24,-4],[19,3],[10,3]],P.me,1.4);
   path(c,[[20,-13],[24,-4],[19,3],[17,-4]],'#d8dce0',0.8);
   path(c,[[8,3],[15,10],[9,12],[5,5]],P.md,1.2);
   ell(c,10,0,2.4,2.4,P.tr,1);
  }else if(kind==='Klubba'){
   path(c,[[-13,-2.2],[-13,2.2],[8,2.8],[8,-2.8]],'#5a4028',1.2);
   ell(c,-13.5,0,2.2,2.6,P.md,1);
   ell(c,16,0,11,9.5,P.me,1.5);
   ell(c,12.5,-2.5,5,4,P.h,0.8);
   for(const q of[[15,-8.5],[21,-5],[23,1],[20,6.5],[14,8]]){
    path(c,[[q[0]-2.4,q[1]],[q[0]+2.4,q[1]],[q[0],q[1]+(q[1]<0?-4.5:4.5)]],P.md,1)}
   ell(c,15,0,2.6,2.6,P.ac,1);
  }else if(kind==='Glaiv'){
   path(c,[[-16,-1.8],[-16,1.8],[10,1.8],[10,-1.8]],'#3d3428',1.2);
   ell(c,-16.5,0,2,2.4,P.tr,1);
   path(c,[[9,-2.6],[22,-8],[31,-3],[24,2.6],[11,2.6]],P.me,1.4);
   path(c,[[22,-8],[31,-3],[24,2.6],[19,-2]],'#cfe0d8',0.8);
   c.strokeStyle=P.ac;c.lineWidth=1.4;c.beginPath();c.moveTo(12,0);c.quadraticCurveTo(20,-2,27,-2.4);c.stroke();
   ell(c,10,0,2.2,2.2,P.ac,1);
  }else if(kind==='Båge'){
   c.strokeStyle='#5a4028';c.lineWidth=3.4;c.lineCap='round';
   c.beginPath();c.moveTo(-4,-24);c.quadraticCurveTo(13,0,-4,24);c.stroke();
   c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.moveTo(-4,-24);c.quadraticCurveTo(13,0,-4,24);c.stroke();
   c.strokeStyle='#e8dcc0';c.lineWidth=1.1;c.beginPath();c.moveTo(-4,-24);c.lineTo(-4,24);c.stroke();
   c.strokeStyle=P.tr;c.lineWidth=2.4;c.beginPath();c.moveTo(6.5,-5);c.quadraticCurveTo(8.6,0,6.5,5);c.stroke();
   ell(c,-4,-24,2,2,P.tr,0.9);ell(c,-4,24,2,2,P.tr,0.9);
   /* pil på strängen */
   c.strokeStyle='#8a6a44';c.lineWidth=1.6;c.beginPath();c.moveTo(-9,0);c.lineTo(15,0);c.stroke();
   path(c,[[15,-2.4],[20,0],[15,2.4]],P.me,0.9);
   path(c,[[-9,0],[-13,-3.4],[-11.5,0],[-13,3.4]],P.ac,0.8);
  }else{/* Stav */
   path(c,[[-18,-2],[-18,2],[12,1.7],[12,-1.7]],'#4c3826',1.2);
   ell(c,-18.5,0,2.2,2.6,P.md,1);
   for(const q of[[-8,0],[0,0],[8,0]]){c.strokeStyle=P.tr;c.lineWidth=1.6;
    c.beginPath();c.moveTo(q[0],-2.2);c.lineTo(q[0],2.2);c.stroke()}
   /* klo som håller orben */
   for(const s of[-1,1]){c.strokeStyle=P.md;c.lineWidth=2.6;c.lineCap='round';
    c.beginPath();c.moveTo(11,s*1.6);c.quadraticCurveTo(18,s*7,23,s*4.6);c.stroke()}
   ell(c,20,0,6.4,6.4,P.ac,1.4);
   ell(c,18,-2.2,2.4,2.4,'rgba(255,255,255,.75)',0.5);
   if(P.l){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35;
    ell(c,20,0,10,10,P.ac,0.5);c.restore()}
  }
  c.restore();
 }
 function face(c,hx,hy,dx,side,P,mask){
  ell(c,hx+dx*4,hy+2,11.5-side*2.5,13,'#241a20',1.2);
  ell(c,hx+dx*4.5,hy+1,10-side*2.5,11,'#eec39a',0.8);
  if(mask){
   const mx=hx+dx*4.5,mw=10-side*2.5;
   path(c,[[mx-mw,hy+4],[mx+mw,hy+4],[mx+mw-2,hy+13],[mx,hy+16],[mx-mw+2,hy+13]],P.d);
   c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.3;
   for(const o of[-5,0,5]){c.beginPath();c.moveTo(mx+o,hy+5);c.lineTo(mx+o*0.7,hy+13);c.stroke()}
   ell(c,mx+9,hy+7,1.8,1.8,P.tr,0.9);
  }else{
   const mx=hx+dx*4.5;
   c.strokeStyle='#a86a4a';c.lineWidth=1.3;c.beginPath();
   c.moveTo(mx-2.6,hy+9.5);c.quadraticCurveTo(mx,hy+11,mx+2.6,hy+9.5);c.stroke();
  }
  const ex=hx+dx*4,ey=hy-1,sep=4.6*(1-side*0.55);
  for(const s of[-1,1]){
   if(side>0.85&&s!==Math.sign(dx))continue;
   ell(c,ex+s*sep,ey,2.1,2.7,'#fff',0.7);
   ell(c,ex+s*sep+dx*0.8,ey+0.3,1.25,1.7,'#241722',0.5);
   ell(c,ex+s*sep+dx*0.8-0.4,ey-0.4,0.45,0.6,'#fff',0.3);
   c.strokeStyle='#2a1c14';c.lineWidth=1.6;c.beginPath();
   c.moveTo(ex+s*sep-2.4,ey-4.6);c.lineTo(ex+s*sep+2.4,ey-3.8);c.stroke();
  }
 }
 function headgear(c,cls,P,hx,hy,dx,dy,side,back,tm){
  const kind=P.head;
  if(kind==='hoodmask'||kind==='hoodleaf'||kind==='hoodskull'){
   /* huva v1: styv spets bakåt, smalare kropp, inga sidflikar */
   path(c,[[hx-dx*7,hy-17],[hx-dx*28,hy-3],[hx-dx*6,hy+11]],P.d,1.7);
   ell(c,hx,hy-3,15.8,19.5,P.a,1.8);
   path(c,[[hx-14.5,hy+2],[hx+14.5,hy+2],[hx+11,hy+16],[hx-11,hy+16]],P.a);
   c.strokeStyle=P.tr;c.lineWidth=1.7;c.beginPath();
   c.ellipse(hx+dx*2,hy+1,11.8,14.5,0,Math.PI*0.95,Math.PI*2.05);c.stroke();
   if(kind==='hoodleaf'){/* löv + fjäder */
    for(const s of[-1,1]){c.save();c.translate(hx+s*11,hy-13);c.rotate(s*0.7);
     ell(c,0,-4,2.8,6.5,s<0?P.ac:P.h,1);c.restore()}
    ell(c,hx+dx*6,hy-16,2,2,P.tr,0.9);
   }
   if(kind==='hoodskull'){/* benkrona ovanpå huvan */
    for(let i=-2;i<=2;i++){const bx=hx+i*5.4,hh=9-Math.abs(i)*1.8;
     path(c,[[bx-2.2,hy-16],[bx,hy-16-hh],[bx+2.2,hy-16]],'#e0d4bc',1)}
    ell(c,hx,hy-15,3,2.4,'#e0d4bc',1);
   }
   if(back<0.75)face(c,hx,hy,dx,side,P,kind==='hoodmask');
   else{c.strokeStyle=P.d;c.lineWidth=2;c.beginPath();c.moveTo(hx,hy-20);c.lineTo(hx,hy+13);c.stroke();
    ell(c,hx,hy-9,2.2,2.2,P.tr,1)}
   return;
  }
  if(kind==='pointy'){
   /* bred brätte + böjd spetshatt */
   ell(c,hx,hy-8,19,5.4,P.d,1.7);
   path(c,[[hx-13,hy-9],[hx-dx*4,hy-38],[hx-dx*14,hy-44],[hx-dx*2,hy-30],[hx+13,hy-9]],P.a,1.8);
   c.strokeStyle=P.tr;c.lineWidth=2.4;c.beginPath();
   c.moveTo(hx-12.4,hy-11);c.quadraticCurveTo(hx,hy-7.5,hx+12.4,hy-11);c.stroke();
   ell(c,hx+dx*3,hy-12.5,2.4,2.4,P.ac,1);
   if(back<0.75)face(c,hx,hy,dx,side,P,false);
   else{path(c,[[hx-12,hy-6],[hx+12,hy-6],[hx+10,hy+15],[hx-10,hy+15]],P.d)}
   return;
  }
  if(kind==='antler'){
   /* hår/huvud under, hornkrona med löv */
   ell(c,hx,hy-2,14.6,17.5,P.d,1.8);
   path(c,[[hx-13,hy+4],[hx+13,hy+4],[hx+10,hy+16],[hx-10,hy+16]],P.d);
   if(back<0.75)face(c,hx,hy,dx,side,P,false);
   for(const s of[-1,1]){
    c.strokeStyle=OL;c.lineWidth=4.6;c.lineCap='round';
    const br=()=>{c.beginPath();c.moveTo(hx+s*8,hy-14);c.quadraticCurveTo(hx+s*17,hy-24,hx+s*16,hy-36);
     c.moveTo(hx+s*13,hy-22);c.lineTo(hx+s*21,hy-27);
     c.moveTo(hx+s*15.4,hy-30);c.lineTo(hx+s*10,hy-36);c.stroke()};
    br();c.strokeStyle='#d8c4a0';c.lineWidth=2.8;br();
    c.save();c.translate(hx+s*12,hy-17);c.rotate(s*0.8);ell(c,0,-3.4,2.4,5.4,P.ac,1);c.restore();
   }
   c.strokeStyle=P.tr;c.lineWidth=2;c.beginPath();
   c.ellipse(hx,hy-11,13.4,5,0,Math.PI*1.05,Math.PI*1.95);c.stroke();
   ell(c,hx+dx*4,hy-14.5,2.2,2.2,P.ac,1);
   return;
  }
  /* hjälmar: hornhelm / winghelm / hornblind */
  ell(c,hx,hy-9,15.6,13.5,P.me,1.8);
  if(back<0.75)face(c,hx,hy,dx,side,P,kind==='hornblind');
  path(c,[[hx-15.4,hy-9],[hx+15.4,hy-9],[hx+14.6,hy-3.4],[hx-14.6,hy-3.4]],P.md);
  if(back>=0.75)path(c,[[hx-14,hy+2],[hx+14,hy+2],[hx+11,hy+16],[hx-11,hy+16]],P.md);
  c.strokeStyle=P.tr;c.lineWidth=2;c.beginPath();
  c.ellipse(hx,hy-7,15.2,4.6,0,Math.PI*1.02,Math.PI*1.98);c.stroke();
  ell(c,hx,hy-21,3.4,3,P.tr,1.1);
  if(kind==='hornhelm'){
   for(const s of[-1,1]){
    path(c,[[hx+s*12,hy-14],[hx+s*24,hy-26],[hx+s*25,hy-12],[hx+s*14,hy-5]],'#e0d4bc',1.5);
    c.strokeStyle='rgba(90,70,40,.55)';c.lineWidth=1.2;c.beginPath();
    c.moveTo(hx+s*16,hy-10);c.lineTo(hx+s*21,hy-18);c.stroke();
   }
   /* näsbåge */
   if(back<0.75){const mx=hx+dx*4.5;path(c,[[mx-2,hy-6],[mx+2,hy-6],[mx+1.4,hy+5],[mx-1.4,hy+5]],P.md,1.1)}
  }else if(kind==='winghelm'){
   for(const s of[-1,1])for(let k=0;k<3;k++){
    c.save();c.translate(hx+s*13,hy-12);c.rotate(s*(-0.5-k*0.34));
    ell(c,s*8,0,9.5-k*1.4,3.1,k%2?P.h:P.me,1.1);c.restore();
   }
   /* solkam */
   for(let i=-2;i<=2;i++){const a=-Math.PI/2+i*0.4;
    path(c,[[hx+Math.cos(a-0.16)*7,hy-19+Math.sin(a-0.16)*4],
            [hx+Math.cos(a)*(13-Math.abs(i)*1.6),hy-19+Math.sin(a)*(11-Math.abs(i)*1.4)],
            [hx+Math.cos(a+0.16)*7,hy-19+Math.sin(a+0.16)*4]],P.tr,1)}
   if(back<0.75)ell(c,hx+dx*4.5,hy-8.5,2.3,2.3,P.ac,1);
  }else{/* hornblind: bakåtböjda horn + ögonbindel */
   for(const s of[-1,1]){
    path(c,[[hx+s*11,hy-15],[hx+s*20,hy-30],[hx+s*13,hy-33],[hx+s*15,hy-18],[hx+s*13,hy-7]],'#3a3038',1.5);
    c.strokeStyle=P.ac;c.lineWidth=1.4;c.beginPath();
    c.moveTo(hx+s*14,hy-14);c.quadraticCurveTo(hx+s*18,hy-24,hx+s*14.5,hy-30);c.stroke();
   }
   if(back<0.75){const mx=hx+dx*4,mw=11-side*2.5;
    path(c,[[mx-mw,hy-4.6],[mx+mw,hy-4.6],[mx+mw,hy+1.6],[mx-mw,hy+1.6]],'#241e2a',1.2);
    c.strokeStyle=P.ac;c.lineWidth=1.4;c.beginPath();c.moveTo(mx-mw,hy-1.5);c.lineTo(mx+mw,hy-1.5);c.stroke();
    ell(c,mx,hy-1.5,1.9,1.9,P.ac,0.9);}
  }
 }
 /* Rogue omgjord 2027-01-02 (Robin: inte alls nöjd, chibi-känslan saknades):
    samma proportioner som originalfiguren - stor rund skalle (topp -66,
    haka -32, bredd ~38), kort stubbig kropp, små ben/fötter, stora ögon.
    Kort mantel och kort väst i stället för lång kåpa, små dolkar. */
 function chibiGear(c,P,lk,cls,dx,dy,wk,sw,tm){
  const front=Math.max(0,dy),back=Math.max(0,-dy),side=Math.abs(dx);
  const att=sw>0?Math.min(1,sw):0;
  const tw=12-side*3.5; /* torsohalvbredd */
  /* kort mantel bakom kroppen */
  path(c,[[-tw-2,-29],[tw+2,-29],[tw+4,-6],[tw-1,-2],[4,-7],[0,-3],[-4,-7],[-tw+1,-2],[-tw-4,-6]],back>0.3?P.a:P.d,1.7);
  if(back>0.3){c.strokeStyle=P.d;c.lineWidth=1.6;c.beginPath();
   c.moveTo(0,-28);c.lineTo(0,-6);c.stroke();
   ell(c,0,-24,2.4,2.4,P.tr,1)}
  /* små ben + runda stövlar */
  const step=wk?Math.sin(wk)*3.4:0;
  for(const s of[-1,1]){
   const lift=wk?Math.max(0,Math.sin(wk+(s<0?0:Math.PI)))*1.8:0;
   const fx=s*(5.5-side*1.2)+(s<0?step:-step)*side+(s<0?step:-step)*front*0.35+dx*1.2;
   const fy=2.5-lift+(s<0?-step:step)*front*0.3;
   path(c,[[s*1,-8],[s*7,-8],[fx+3.2,fy-2],[fx-3.2,fy-2]],P.d,1.5);
   ell(c,fx+dx*2,fy+1.6,5.2,3.4,P.lea,1.6);
   c.fillStyle=P.tr;c.fillRect(fx-3.6,fy-3.4,7.2,2);
   c.strokeStyle=OL;c.lineWidth=1;c.strokeRect(fx-3.6,fy-3.4,7.2,2);
  }
  /* armar: korta, axelskydd som små kupoler över */
  const arm=s=>{
   const shx=s*(tw-0.5)+dx*2,shy=-27;
   const swing=wk?Math.sin(wk+(s<0?Math.PI:0))*2.4:0;
   let hx=s*(tw+2.6)+dx*2.6+swing*side,hy=-13.5+(wk?Math.cos(wk+(s<0?Math.PI:0)):0);
   if(att>0&&s>0){hx+=dx*8*att+3*att;hy-=8*Math.sin(att*Math.PI)-3*att}
   if(att>0&&s<0){hx-=dx*2*att;hy-=2*att}
   return{shx,shy,hx,hy};
  };
  const drawArm=(s,a)=>{
   c.strokeStyle=OL;c.lineWidth=8.6;c.lineCap='round';
   c.beginPath();c.moveTo(a.shx,a.shy+2);c.quadraticCurveTo(a.shx+s*2.4,(a.shy+a.hy)/2,a.hx,a.hy);c.stroke();
   c.strokeStyle=P.d;c.lineWidth=6.2;
   c.beginPath();c.moveTo(a.shx,a.shy+2);c.quadraticCurveTo(a.shx+s*2.4,(a.shy+a.hy)/2,a.hx,a.hy);c.stroke();
   /* vapen efter ikonen, chibi-storlek */
   const wb=lk.w||(typeof CL!=='undefined'&&CL[cls]&&CL[cls].w)||'Svärd';
   if(s>0||(cls==='rogue'&&lk.d2!=null)){
    let ang;
    if(att>0&&s>0)ang=(side<0.4?Math.PI/2-1.1*Math.sin(att*Math.PI):Math.atan2(dy,dx)-Math.sin(att*Math.PI)*0.8);
    else if(wb==='Båge'&&s>0)ang=0.12+dx*0.15;
    else if(wb==='Stav'&&s>0)ang=-Math.PI/2+0.35-dx*0.2;
    else if(wb==='Klubba'&&s>0)ang=-0.55+dx*0.25;
    else ang=Math.PI/2-s*0.55+dx*0.3;
    const ws=(s>0&&wb==='Klubba')?0.62:(s>0&&(wb==='Stav'||wb==='Båge'))?0.95:0.8;
    c.save();c.translate(a.hx,a.hy);c.scale(ws,ws);c.translate(-a.hx,-a.hy);
    weapon(c,s>0?wb:'Dolk',a.hx,a.hy,ang,s<0,P);c.restore();
   }
   ell(c,a.hx,a.hy,3.7,4.1,P.lea,1.5);
   if(P.l)ell(c,a.hx,a.hy-1,1.4,1.4,P.tr,0.8);
  };
  const drawPad=(s,a)=>{
   ell(c,a.shx+s*0.6,a.shy+0.5,5.6-side,4.6,P.a,1.7);
   c.strokeStyle=P.tr;c.lineWidth=1.6;c.beginPath();
   c.ellipse(a.shx+s*0.6,a.shy+0.5,4.2-side*0.8,3.2,0,Math.PI*1.1,Math.PI*1.9);c.stroke();
   ell(c,a.shx+s*0.6,a.shy-2.6,1.8,1.8,P.tr,0.9);
  };
  const near=dx>=0?1:-1;
  if(side>0.35){const a=arm(-near);drawArm(-near,a);drawPad(-near,a)}
  /* kort stubbig torso: väst, bälte, korta tassets */
  path(c,[[-tw,-29],[tw,-29],[tw-0.6,-10],[tw-2.4,-5],[4,-8],[0,-5.4],[-4,-8],[-tw+2.4,-5],[-tw+0.6,-10]],P.kind==='plate'?P.me:P.a,1.8);
  path(c,[[-tw,-29],[0,-19],[tw,-29],[tw-2,-30.6],[-tw+2,-30.6]],P.d,1.5);
  if(back<0.55){
   c.strokeStyle=P.tr;c.lineWidth=2;c.beginPath();
   c.moveTo(-tw+2.4,-28);c.lineTo(0,-19.4);c.lineTo(tw-2.4,-28);c.stroke();
   ell(c,0,-16.6,2.5,2.5,P.kind==='plate'?P.ac:P.tr,1);
  }else{
   c.strokeStyle=P.d;c.lineWidth=1.8;c.beginPath();c.moveTo(0,-28);c.lineTo(0,-13);c.stroke();
  }
  c.fillStyle=P.lea;c.fillRect(-tw+0.4,-13.4,(tw-0.4)*2,4.2);
  c.strokeStyle=OL;c.lineWidth=1.2;c.strokeRect(-tw+0.4,-13.4,(tw-0.4)*2,4.2);
  if(back<0.55){c.fillStyle=P.tr;c.fillRect(-2.6,-13,5.2,3.4);
   c.strokeStyle=OL;c.lineWidth=1;c.strokeRect(-2.6,-13,5.2,3.4)}
  /* liten pung i bältet */
  if(side<0.8)ell(c,-tw+2.4,-9.8,2.8,3.2,P.lea,1.3);
  if(side>0.35){const a=arm(near);drawArm(near,a);drawPad(near,a)}
  else for(const s of[-1,1]){const a=arm(s);drawArm(s,a);drawPad(s,a)}
  if(lk.sh&&back<0.8){
   const sx=-(tw+3)+dx*2,sy=-15;
   path(c,[[sx-6.4,sy-11],[sx+6.4,sy-11],[sx+5.8,sy+2],[sx,sy+11.5],[sx-5.8,sy+2]],P.kind==='plate'?P.me:P.a,1.7);
   path(c,[[sx-4.7,sy-9],[sx+4.7,sy-9],[sx+4.2,sy+1.4],[sx,sy+9],[sx-4.2,sy+1.4]],P.d,1.1);
   ell(c,sx,sy-2,2.7,2.7,P.tr,1);ell(c,sx,sy-2,1.3,1.3,P.ac,0.8);
  }
  /* stor rund skalle som originalet, huvudplagg per klass */
  const hx=dx*3,hy=-49,kind=P.head;
  const hoodBase=(fill)=>{
   if(side>0.25&&(kind==='hoodmask'||kind==='hoodleaf'||kind==='hoodskull'))
    path(c,[[hx-dx*9,hy-15],[hx-dx*(24+side*4),hy-5],[hx-dx*10,hy+3]],P.d,1.7);
   ell(c,hx,hy-2,19-side*2,17,fill,1.9);
   for(const s of[-1,1]){
    if(side>0.6&&s!==near)continue;
    path(c,[[hx+s*(15-side*2),hy+3],[hx+s*(17-side*2),hy+15],[hx+s*(10-side*2),hy+13]],fill,1.6);
   }
   c.strokeStyle=P.h;c.lineWidth=3;c.beginPath();
   c.ellipse(hx,hy-2,16.4-side*1.8,14.4,0,Math.PI*1.12,Math.PI*1.62);c.stroke();
  };
  const faceChibi=(mask,blind)=>{
   if(back>=0.7)return;
   const fx=hx+dx*5;
   ell(c,fx,hy+2.5,13.5-side*3.2,11.5,'#f2c79c',1.4);
   ell(c,fx-(9-side*2),hy+5.5,3,2.2,'rgba(232,150,130,.55)',0.4);
   ell(c,fx+(9-side*2),hy+5.5,3,2.2,'rgba(232,150,130,.55)',0.4);
   if(blind){
    const mw=13-side*3;
    path(c,[[fx-mw,hy-4.4],[fx+mw,hy-4.4],[fx+mw,hy+2.2],[fx-mw,hy+2.2]],'#241e2a',1.3);
    c.strokeStyle=P.ac;c.lineWidth=1.6;c.beginPath();c.moveTo(fx-mw,hy-1.1);c.lineTo(fx+mw,hy-1.1);c.stroke();
    ell(c,fx,hy-1.1,2,2,P.ac,0.9);
   }else{
    const sep=5.2*(1-side*0.5),ey=hy-0.5;
    for(const s of[-1,1]){
     if(side>0.85&&s!==Math.sign(dx))continue;
     ell(c,fx+s*sep,ey,2.5,3.3,'#fff',0.8);
     ell(c,fx+s*sep+dx*0.9,ey+0.4,1.5,2.1,'#2a1a20',0.5);
     ell(c,fx+s*sep+dx*0.9-0.5,ey-0.5,0.55,0.7,'#fff',0.3);
     c.strokeStyle='#3a2418';c.lineWidth=1.7;c.beginPath();
     c.moveTo(fx+s*sep-2.6,ey-5);c.quadraticCurveTo(fx+s*sep,ey-6.2,fx+s*sep+2.6,ey-4.6);c.stroke();
    }
   }
   if(mask){
    const mw=12.4-side*3;
    c.beginPath();
    c.moveTo(fx-mw,hy+4.6);c.quadraticCurveTo(fx,hy+7.4,fx+mw,hy+4.6);
    c.quadraticCurveTo(fx+mw-1.6,hy+13,fx,hy+15.4);
    c.quadraticCurveTo(fx-mw+1.6,hy+13,fx-mw,hy+4.6);c.closePath();
    c.fillStyle=P.d;c.fill();c.strokeStyle=OL;c.lineWidth=1.6;c.stroke();
    c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.3;
    for(const o of[-6,-2,2,6]){c.beginPath();
     c.moveTo(fx+o*(1-side*0.4),hy+6.4);c.quadraticCurveTo(fx+o*0.8,hy+10.5,fx+o*0.55,hy+13.6);c.stroke()}
    c.strokeStyle=P.tr;c.lineWidth=1.5;c.beginPath();
    c.moveTo(fx-mw+1,hy+5.2);c.quadraticCurveTo(fx,hy+8,fx+mw-1,hy+5.2);c.stroke();
    ell(c,fx+mw-1.4,hy+6.4,1.9,1.9,P.tr,0.9);
    if(P.l)ell(c,fx,hy+10.6,1.7,1.7,P.ac,0.8);
   }else if(!blind){
    c.strokeStyle='#a86a4a';c.lineWidth=1.5;c.beginPath();
    c.moveTo(fx-2.6,hy+8.6);c.quadraticCurveTo(fx,hy+10.4,fx+2.6,hy+8.6);c.stroke();
   }
  };
  const backSeam=()=>{
   if(back<0.7)return;
   c.strokeStyle=P.d;c.lineWidth=2.2;c.beginPath();
   c.moveTo(hx,hy-18);c.quadraticCurveTo(hx+2,hy-2,hx,hy+13);c.stroke();
   c.strokeStyle=P.tr;c.lineWidth=1.6;c.beginPath();
   c.ellipse(hx,hy-1,13.5,13,0,Math.PI*1.15,Math.PI*1.85);c.stroke();
   ell(c,hx,hy-10,2.3,2.3,P.tr,1);
  };
  if(kind==='hoodmask'||kind==='hoodleaf'||kind==='hoodskull'||kind==='antler'){
   hoodBase(kind==='antler'?P.d:P.a);
   faceChibi(kind==='hoodmask',false);backSeam();
   if(kind==='hoodleaf')for(const s of[-1,1]){
    if(side>0.6&&s!==near)continue;
    c.save();c.translate(hx+s*(13-side*2),hy-13);c.rotate(s*0.7);
    ell(c,0,-5,3.4,8,s<0?P.ac:P.h,1);c.restore();}
   if(kind==='hoodskull'){
    for(let i=-2;i<=2;i++){const bx=hx+i*6.2,hh=12-Math.abs(i)*2.2;
     path(c,[[bx-2.8,hy-15],[bx,hy-15-hh],[bx+2.8,hy-15]],'#e0d4bc',1)}
    ell(c,hx,hy-15,3.1,2.5,'#e0d4bc',1);
   }
   if(kind==='antler')for(const s of[-1,1]){
    if(side>0.6&&s!==near)continue;
    c.strokeStyle=OL;c.lineWidth=4.8;c.lineCap='round';
    const br=()=>{c.beginPath();c.moveTo(hx+s*9,hy-14);c.quadraticCurveTo(hx+s*18,hy-24,hx+s*17,hy-36);
     c.moveTo(hx+s*14,hy-22);c.lineTo(hx+s*22,hy-27);
     c.moveTo(hx+s*16.4,hy-30);c.lineTo(hx+s*11,hy-36);c.stroke()};
    br();c.strokeStyle='#d8c4a0';c.lineWidth=3;br();
    c.save();c.translate(hx+s*13,hy-16);c.rotate(s*0.8);ell(c,0,-3.4,2.4,5.4,P.ac,1);c.restore();
   }
   c.strokeStyle=P.tr;c.lineWidth=2;c.beginPath();
   c.ellipse(hx+dx*2.4,hy+0.6,15.6-side*2.2,14.6,0,Math.PI*0.98,Math.PI*2.02);c.stroke();
  }else if(kind==='pointy'){
   faceChibi(false,false);
   ell(c,hx,hy-8,20-side*2,5.6,P.d,1.7);
   path(c,[[hx-13,hy-9],[hx-dx*3,hy-37],[hx-dx*15,hy-44],[hx-dx*1,hy-29],[hx+13,hy-9]],P.a,1.8);
   c.strokeStyle=P.tr;c.lineWidth=2.6;c.beginPath();
   c.moveTo(hx-12.4,hy-11);c.quadraticCurveTo(hx,hy-7.4,hx+12.4,hy-11);c.stroke();
   if(back<0.7)ell(c,hx+dx*4,hy-12.5,2.5,2.5,P.ac,1);
   if(back>=0.7){ell(c,hx,hy+5,14.5,11.5,P.d,1.6);
    c.strokeStyle=P.a;c.lineWidth=2;c.beginPath();c.moveTo(hx,hy-5);c.lineTo(hx,hy+14);c.stroke();
    ell(c,hx,hy+2,2.2,2.2,P.tr,1)}
  }else{ /* hjälmar: hornhelm / winghelm / hornblind */
   ell(c,hx,hy-4,19-side*2,16,P.me,1.9);
   faceChibi(false,kind==='hornblind');
   if(kind!=='hornblind')path(c,[[hx-18.6+side*2,hy-10],[hx+18.6-side*2,hy-10],[hx+17.6-side*2,hy-4.6],[hx-17.6+side*2,hy-4.6]],P.md,1.4);
   if(back>=0.7){ell(c,hx,hy+6,15.5,11,P.md,1.6);
    c.strokeStyle=P.d;c.lineWidth=2;c.beginPath();c.moveTo(hx,hy-4);c.lineTo(hx,hy+15);c.stroke();
    ell(c,hx,hy+3,2.2,2.2,P.tr,1)}
   c.strokeStyle=P.tr;c.lineWidth=2;c.beginPath();
   c.ellipse(hx,hy-8,17.6-side*2,5,0,Math.PI*1.02,Math.PI*1.98);c.stroke();
   ell(c,hx,hy-19,3.6,3.2,P.tr,1.1);
   if(kind==='hornhelm'){
    for(const s of[-1,1]){
     if(side>0.6&&s!==near)continue;
     path(c,[[hx+s*14,hy-13],[hx+s*24,hy-23],[hx+s*25,hy-10],[hx+s*16,hy-5]],'#e0d4bc',1.5);
     c.strokeStyle='rgba(90,70,40,.55)';c.lineWidth=1.2;c.beginPath();
     c.moveTo(hx+s*18,hy-9);c.lineTo(hx+s*22,hy-16);c.stroke();
    }
   }else if(kind==='winghelm'){
    for(const s of[-1,1]){
     if(side>0.6&&s!==near)continue;
     for(let k=0;k<3;k++){c.save();c.translate(hx+s*15,hy-12);c.rotate(s*(-0.45-k*0.36));
      ell(c,s*8.5,0,9.5-k*1.4,3.2,k%2?P.h:P.me,1.1);c.restore();}
    }
    for(let i=-2;i<=2;i++){const a=-Math.PI/2+i*0.42;
     path(c,[[hx+Math.cos(a-0.16)*7.5,hy-19+Math.sin(a-0.16)*4.4],
             [hx+Math.cos(a)*(14-Math.abs(i)*1.7),hy-19+Math.sin(a)*(12-Math.abs(i)*1.5)],
             [hx+Math.cos(a+0.16)*7.5,hy-19+Math.sin(a+0.16)*4.4]],P.tr,1)}
    if(back<0.7)ell(c,hx+dx*5,hy-8.6,2.4,2.4,P.ac,1);
   }else{ /* hornblind */
    for(const s of[-1,1]){
     if(side>0.6&&s!==near)continue;
     path(c,[[hx+s*11,hy-14],[hx+s*22,hy-30],[hx+s*14,hy-33],[hx+s*18,hy-17],[hx+s*15,hy-6]],'#3a3038',1.5);
     c.strokeStyle=P.ac;c.lineWidth=1.5;c.beginPath();
     c.moveTo(hx+s*16,hy-14);c.quadraticCurveTo(hx+s*20.5,hy-24,hx+s*16.5,hy-31);c.stroke();
    }
   }
  }
 }

 drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
  lk=lk||{};
  if(dead||!lk.set||!CP[cls])return prev.apply(this,arguments);
  const P=pal(cls,lk.set);
  /* Robin 2027-01-02: gear ar ett lager over originalet och originalet
     stack ut (har, armar, ben, stort vapen med glod). I normalpose ritas
     darfor INTE originalfiguren alls - gearfiguren ar komplett sjalv
     (huvudplagg+ansikte, torso, armar+axelskydd, ben+stovlar, mantel,
     vapen, skold). Specialposer (ridning, simning, emotes, form, smyga,
     rullning, telefon, vila m.m.) behaller originalet med gear ovanpa,
     eftersom gearfiguren inte har de poserna. */
  const special=lk.mo||lk.fo||lk.em||lk.sk||lk.sw||lk.rl!=null||lk.pb||lk.phone||
    lk.gx||lk.cc||lk.pa||lk.sm||lk.tau||lk.rest||lk.juggle||lk.bagPose||
    lk.mapAge!=null||lk.ins||lk.st||lk.vault||lk.reflection;
  let r;
  if(!special){
   const c0=g;c0.save();c0.translate(x,y);
   if(lk.au&&lk.au!=='runor'&&typeof drawAura==='function')drawAura(lk.au,tm||0);
   c0.fillStyle='rgba(0,0,0,.42)';c0.beginPath();c0.ellipse(0,2,13,4.5,0,0,7);c0.fill();
   c0.restore();
   const c=g,dx=Math.cos(f),dy=Math.sin(f);
   const bob=wk?Math.abs(Math.sin(wk))*1.2:Math.sin((tm||0)*2)*0.4;
   c.save();c.translate(x,y-bob);c.lineJoin='round';c.lineCap='round';
   chibiGear(c,P,lk,cls,dx,dy,wk,sw,tm||0);
   if(hurt>0){c.globalAlpha=Math.min(.55,hurt);c.fillStyle='#fff';
    c.beginPath();c.ellipse(0,-32,21,36,0,0,7);c.fill();c.globalAlpha=1}
   c.restore();
   return;
  }
  if(special){
   const args=[...arguments];const bare=Object.assign({},lk,{nw:1});
   for(const k of['h','hr','hv','hs','x','xr','xv','a','ar','av','hd','hdr','hdv','b','bv','m','w','wr','wv','wf','d2','d2v','d2f','set','gl','wg'])delete bare[k];
   args[4]=bare;
   r=prev.apply(this,args);
  }else{
   const c0=g;c0.save();c0.translate(x,y);
   if(lk.au&&lk.au!=='runor'&&typeof drawAura==='function')drawAura(lk.au,tm||0);
   c0.fillStyle='rgba(0,0,0,.42)';c0.beginPath();c0.ellipse(0,2,13,4.5,0,0,7);c0.fill();
   c0.restore();
  }
  const c=g,dx=Math.cos(f),dy=Math.sin(f),front=Math.max(0,dy),back=Math.max(0,-dy),side=Math.abs(dx);
  const bob=wk?Math.abs(Math.sin(wk))*1.2:Math.sin((tm||0)*2)*0.4;
  const att=sw>0?Math.min(1,sw):0;
  c.save();c.translate(x,y-bob);c.lineJoin='round';c.lineCap='round';
  /* hals (originalet ritas inte, sa gearfiguren behover egen) */
  path(c,[[-4.5,-34],[4.5,-34],[4,-24],[-4,-24]],'#e0aa7e');
  /* mantel */
  path(c,[[-12,-26],[-18,13],[-13,16],[-8,-8]],P.d);
  path(c,[[12,-26],[18,13],[13,16],[8,-8]],P.d);
  if(back>0.25)path(c,[[-12,-27],[12,-27],[15,14],[0,18],[-15,14]],P.a);
  /* ben först, stövlar över */
  const step=wk?Math.sin(wk)*4.5:0;
  for(const s of[-1,1]){
   const lift=wk?Math.max(0,Math.sin(wk+(s<0?0:Math.PI)))*2.2:0;
   const fx=s*(6-side*1.5)+(s<0?step:-step)*side+dx*1.5;
   const fy=15-lift+(s<0?-step:step)*front*0.35;
   path(c,[[s*1.5,-1],[s*8,-1],[fx+3.4,fy-4],[fx-3.4,fy-4]],P.d);
   const toe=dx*5.5;
   path(c,[[fx-4,fy-9],[fx+4,fy-9],[fx+3.8,fy+1],[fx+4.6+toe,fy+3.6],[fx+3.4+toe,fy+5.4],
           [fx-4.4,fy+5.4],[fx-4.2,fy+1]],P.lea);
   c.fillStyle=P.tr;c.fillRect(fx-4.3,fy-10.4,8.6,2.4);
   c.strokeStyle=OL;c.lineWidth=1.1;c.strokeRect(fx-4.3,fy-10.4,8.6,2.4);
   c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.2;
   c.beginPath();c.moveTo(fx-3.9,fy+2.6);c.lineTo(fx+4+toe,fy+3.4);c.stroke();
  }
  /* armar */
  const arm=s=>{
   const shx=s*(10.5-side*2.5)+dx*2.5,shy=-25;
   const swing=wk?Math.sin(wk+(s<0?Math.PI:0))*3:0;
   let hx=s*(12.5-side*3)+dx*3.5+swing*side,hy=-5.5+(wk?Math.cos(wk+(s<0?Math.PI:0))*1.2:0);
   if(att>0){
    if(s>0){hx+=dx*10*att+s*3*att;hy+=-7*Math.sin(att*Math.PI)+4*att}
    else{hx-=dx*3*att;hy-=3*att}
   }
   return{shx,shy,ex:(shx+hx)/2+s*2.2,ey:(shy+hy)/2+2,hx,hy};
  };
  const wb=lk.w||(CL[cls]&&CL[cls].w)||'Svärd';
  const drawArm=(s,a)=>{
   const band=(x1,y1,x2,y2,w1,w2,fill)=>{
    const an=Math.atan2(y2-y1,x2-x1),px=Math.sin(an),py=-Math.cos(an);
    path(c,[[x1+px*w1,y1+py*w1],[x2+px*w2,y2+py*w2],[x2-px*w2,y2-py*w2],[x1-px*w1,y1-py*w1]],fill);
   };
   band(a.shx,a.shy+2,a.ex,a.ey,4.6,3.9,P.d);
   band(a.ex,a.ey,a.hx,a.hy,3.9,3.2,P.d);
   let ang;
   if(att>0&&s>0)ang=(side<0.4?Math.PI/2-0.95*Math.sin(att*Math.PI):Math.atan2(dy,dx)-Math.sin(att*Math.PI)*0.7);
   else if(wb==='Båge'&&s>0)ang=0.12+dx*0.15;
   else if(wb==='Stav'&&s>0)ang=-Math.PI/2+0.35-dx*0.2;
    else if(wb==='Klubba'&&s>0)ang=-0.55+dx*0.25;
   else ang=Math.PI/2-s*0.5+dx*0.3;
   if(s>0)weapon(c,wb,a.hx,a.hy,ang,false,P);
   else if(cls==='rogue'&&lk.d2!=null)weapon(c,'Dolk',a.hx,a.hy,ang,true,P);
   ell(c,a.hx,a.hy,4.1,4.7,P.lea);
   if(P.l)ell(c,a.hx,a.hy-1,1.5,1.5,P.ac,0.8);
  };
  const drawPad=(s,a)=>{
   const px=a.shx+s*0.8,py=a.shy+1.5,w=8.6-side*1.6;
   c.beginPath();c.ellipse(px,py,w,7.2,0,Math.PI,0);
   c.quadraticCurveTo(px,py+4.6,px-w,py);c.closePath();
   c.fillStyle=P.kind==='plate'?P.me:P.a;c.fill();c.strokeStyle=OL;c.lineWidth=1.7;c.stroke();
   c.beginPath();c.ellipse(px,py+2.6,w-1.2,5.6,0,Math.PI*0.08,Math.PI*0.92);
   c.strokeStyle=P.d;c.lineWidth=2.6;c.stroke();
   c.strokeStyle=P.tr;c.lineWidth=1.6;c.beginPath();
   c.ellipse(px,py,w-1.5,5.9,0,Math.PI*1.12,Math.PI*1.88);c.stroke();
   ell(c,px,py-3.4,2,2,P.tr,1);
   /* klassornament på axeln */
   if(cls==='krigare'||cls==='dh'){
    path(c,[[px+s*4,py-5],[px+s*11,py-13],[px+s*11.5,py-4],[px+s*5,py-1]],cls==='dh'?'#3a3038':'#e0d4bc',1.2);
   }else if(cls==='paladin'){
    for(let k=0;k<3;k++){c.save();c.translate(px,py-4);c.rotate(s*(-0.4-k*0.4));
     ell(c,s*7,0,7.5-k,2.6,P.h,1);c.restore()}
   }else if(cls==='jagare'||cls==='druid'){
    for(let k=0;k<3;k++){c.save();c.translate(px+s*(2+k*2.6),py-5.5);c.rotate(s*(0.4+k*0.3));
     ell(c,0,-3,2.2,5,k%2?P.ac:P.h,1);c.restore()}
   }else if(cls==='magiker'||cls==='warlock'){
    path(c,[[px-2.6,py-5],[px,py-14],[px+2.6,py-5],[px,py-2.6]],P.ac,1.1);
    ell(c,px,py-8,1.3,1.3,'rgba(255,255,255,.8)',0.5);
   }
  };
  const near=dx>=0?1:-1;
  if(side>0.35){const a=arm(-near);drawArm(-near,a);drawPad(-near,a)}
  /* torso */
  if(P.kind==='robe'){
   path(c,[[-11,-24],[11,-24],[12.5,13],[5,16],[0,13],[-5,16],[-12.5,13]],P.a);
   path(c,[[-10,-24],[0,-12],[10,-24],[7,-26],[-7,-26]],P.d);
   if(back<0.55){c.strokeStyle=P.tr;c.lineWidth=1.8;c.beginPath();
    c.moveTo(-8,-23);c.lineTo(0,-13);c.lineTo(8,-23);c.stroke();
    ell(c,0,-6,2.6,2.6,P.ac,1)}
   c.strokeStyle=P.d;c.lineWidth=1.6;c.beginPath();
   c.moveTo(-6,-2);c.lineTo(-7,12);c.moveTo(6,-2);c.lineTo(7,12);c.stroke();
  }else{
   path(c,[[-11,-24],[11,-24],[8.5,2],[3,8],[0,4],[-3,8],[-8.5,2]],P.kind==='plate'?P.me:P.a);
   path(c,[[-10,-24],[0,-12],[10,-24],[7,-26],[-7,-26]],P.d);
   if(P.kind==='plate'&&back<0.55){
    c.strokeStyle=P.md;c.lineWidth=1.6;c.beginPath();
    c.moveTo(0,-13);c.lineTo(0,-5);c.moveTo(-7,-16);c.quadraticCurveTo(0,-12,7,-16);c.stroke();
    ell(c,0,-17,3,3,P.ac,1.1);
   }else if(back<0.55){c.strokeStyle=P.tr;c.lineWidth=1.8;c.beginPath();
    c.moveTo(-8,-23);c.lineTo(0,-13);c.lineTo(8,-23);c.stroke()}
   else{c.strokeStyle=P.d;c.lineWidth=2;c.beginPath();c.moveTo(0,-24);c.lineTo(0,-5);c.stroke()}
  }
  c.fillStyle=P.lea;c.fillRect(-10.5,-4,21,4.5);c.strokeStyle=OL;c.lineWidth=1.2;c.strokeRect(-10.5,-4,21,4.5);
  if(back<0.55){c.fillStyle=P.tr;c.fillRect(-2.5,-3.6,5,3.7)}
  if(side>0.35){const a=arm(near);drawArm(near,a);drawPad(near,a)}
  else for(const s of[-1,1]){const a=arm(s);drawArm(s,a);drawPad(s,a)}
  /* skold pa vanster arm nar den bars (lk.sh), efter setets farger */
  if(lk.sh&&back<0.8){
   const sx=-13.5+dx*2,sy=-13;
   path(c,[[sx-6,sy-11],[sx+6,sy-11],[sx+5.4,sy+2],[sx,sy+11],[sx-5.4,sy+2]],P.kind==='plate'?P.me:P.a,1.7);
   path(c,[[sx-4.4,sy-9],[sx+4.4,sy-9],[sx+3.9,sy+1.4],[sx,sy+8.6],[sx-3.9,sy+1.4]],P.d,1.1);
   ell(c,sx,sy-2,2.6,2.6,P.tr,1);ell(c,sx,sy-2,1.2,1.2,P.ac,0.8);
  }
  /* huvud */
  headgear(c,cls,P,dx*3,-44,dx,dy,side,back,tm||0);
  if(hurt>0&&!special){c.globalAlpha=Math.min(.55,hurt);c.fillStyle='#fff';
   c.beginPath();c.ellipse(0,-24,17,42,0,0,7);c.fill();c.globalAlpha=1}
  c.restore();
  return r;
 };
})();

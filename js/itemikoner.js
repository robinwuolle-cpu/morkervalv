'use strict';
/* Procedurala item-ikoner (Robin 2026-12-23): varje föremål ritas av kod —
   silhuett per bas, materialpalett + trim per rarity, deterministisk variation
   ur namnet, egna motiv för namngivna Legendary/set/rykte, märken för
   vapeneffekt/förtrollning/socklar/runa. Inga bildfiler, ingen sparmigrering:
   ikonen härleds ur s/b/r/n (+fx/en/so/ru/set/pk) som redan finns i sparfilen.
   Cachas som offscreen-canvas med LRU-tak 256 (96 px ≈ 9 MB värsta fall).
   Buren utrustning på figuren rörs INTE — hero360/18 vinklar är orörda. */
const II_CACHE=new Map(),II_MAX=256;
function iiHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function iiRnd(h){let x=h||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
/* rarity-paletter: metall, mörk, tyg, accent, glöd */
/* lugnare färger (Robin 2027-01-01, gear-svepet): samma material, dämpad accent/glöd */
const II_PAL=[
 {m:'#9aa0a6',d:'#565b60',t:'#6a5138',a:'#b8b8b8',g:null},
 {m:'#8fae94',d:'#3f5a44',t:'#3a5a3a',a:'#5aa86a',g:null},
 {m:'#7fa8c4',d:'#2e526e',t:'#2e466e',a:'#5a96bc',g:'#5a96bc44'},
 {m:'#a884c4',d:'#52306e',t:'#42265c',a:'#9a6ec4',g:'#9a6ec455'},
 {m:'#d8a04e',d:'#7d4a1c',t:'#6e2a24',a:'#d07c34',g:'#d07c3466'},
 {m:'#d86a5e',d:'#6e1c1c',t:'#2c1a2c',a:'#c44a42',g:'#c44a4277'}];
const II_SET={n:'#7dff6a',g:'#ff5a5a',r:'#c45cff',l:'#ffd34d'};
const II_GEMC={rubin:'#ff3b5a',safir:'#3a7aff',smaragd:'#3fd07a',topas:'#ffcf3a'};
/* namngivna föremål → eget motiv (Legendary, Odödlighetens mantel, rykte, Avgrund) */
const II_MOTIF={'Gravsång':'skalle','Själaklyvaren':'sjal','Nattens tand':'tand','Benkronan':'krona',
 'Vaktens visir':'oga','Askans huva':'flamma','Askmanteln':'flamma','Järnvargens skal':'varg',
 'Likvaktarens kåpa':'skalle','Skuggsteg':'mane','Glödgångarna':'flamma','Domedagens axlar':'skalle',
 'Titanens bördor':'berg','Själsgreppet':'sjal','Blodklorna':'blod','Kråkvingen':'vinge','Blodfanan':'blod',
 'Morgonstjärnan':'stjarna','Ormens öga':'oga','Blodstenen':'blod','Nattens tvilling':'mane',
 'Skuggans andra tand':'tand','Tystnadens eko':'mane','Bastionen':'mur','Ekovalvet':'ek',
 'Gryningsmuren':'sol','Odödlighetens mantel':'oandlig','Väktarens axlar':'skold','Kronstads fana':'fana',
 'Askans handskar':'flamma','Glödens ring':'flamma','Jägarens stövlar':'blad','Frostens huva':'sno',
 'Djupets bröstplåt':'vag','Tidvattnets klinga':'vag','Kronstads sigill':'krona','Djupets mantel':'vag',
 'Avgrundsklon':'klo','Morgrims krona':'krona','Väktarens axelskydd':'skold','Tomrummets mantel':'sjal',
 'Kedjebrytarens ring':'kedja','Lindbyns väktarmantel':'blad','Tomteluva':'tomte','Pumphuvudet':'pumpa'};
function iiPath(c,pts,fill,stroke,lw){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();
 if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2.5;c.lineJoin='round';c.stroke()}}
function iiCirc(c,x,y,r,fill,stroke,lw){c.beginPath();c.arc(x,y,r,0,7);if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||2.5;c.stroke()}}
function iiLine(c,x1,y1,x2,y2,col,lw){c.strokeStyle=col;c.lineWidth=lw||3;c.lineCap='round';
 c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function iiMotif(c,motif,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);
 const P=(pts,f)=>iiPath(c,pts,f||col,'#1a0f08',1.6);
 if(motif==='skalle'){iiCirc(c,0,-2,9,'#e8e0cc','#1a0f08',1.6);iiCirc(c,-3.5,-3,2.2,'#1a0f08');iiCirc(c,3.5,-3,2.2,'#1a0f08');
  c.fillStyle='#e8e0cc';c.fillRect(-4,4,8,5);iiLine(c,-2,4,-2,9,'#1a0f08',1.2);iiLine(c,2,4,2,9,'#1a0f08',1.2)}
 else if(motif==='krona'){P([[-10,6],[-10,-6],[-4,0],[0,-9],[4,0],[10,-6],[10,6]]);iiCirc(c,0,2,2.4,'#ff3b5a')}
 else if(motif==='oga'){c.beginPath();c.ellipse(0,0,11,6.5,0,0,7);c.fillStyle='#f3ead8';c.fill();c.strokeStyle='#1a0f08';c.lineWidth=1.6;c.stroke();
  iiCirc(c,0,0,4,col);iiCirc(c,0,0,1.8,'#1a0f08')}
 else if(motif==='flamma'){P([[0,-12],[6,-2],[8,4],[4,10],[-4,10],[-8,4],[-5,-3]]);P([[0,-4],[3,2],[2,8],[-2,8],[-3,2]],'#ffd34d')}
 else if(motif==='vinge'){for(let i=0;i<4;i++)P([[-8+i*2,8-i*3],[8-i, -8+i*4],[10-i,-2+i*4],[-2+i*2,8-i*2]],i%2?'#2a2a3a':col)}
 else if(motif==='mane'){iiCirc(c,0,0,10,col);iiCirc(c,4.5,-2.5,8.5,'rgba(0,0,0,0)');c.globalCompositeOperation='destination-out';
  iiCirc(c,4.5,-2.5,8.5,'#000');c.globalCompositeOperation='source-over'}
 else if(motif==='stjarna'||motif==='sol'){const pts=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?4.5:11;
  pts.push([Math.cos(a)*r,Math.sin(a)*r])}P(pts,'#ffd34d');if(motif==='sol')iiCirc(c,0,0,3.4,'#ff8a1e')}
 else if(motif==='blod'){P([[0,-11],[7,2],[5,8],[0,11],[-5,8],[-7,2]],'#c22a3a');iiCirc(c,-2,3,2,'#ff8a9a')}
 else if(motif==='tand'||motif==='klo'){P([[-5,-10],[6,-8],[3,2],[0,12],[-3,2]],'#e8e0cc')}
 else if(motif==='sjal'){iiCirc(c,0,-2,8,'rgba(200,230,255,.9)');P([[-7,3],[7,3],[4,12],[0,7],[-4,12]],'rgba(200,230,255,.9)');
  iiCirc(c,-3,-3,1.8,'#1a2a3a');iiCirc(c,3,-3,1.8,'#1a2a3a')}
 else if(motif==='varg'){P([[-9,8],[-7,-4],[-3,-10],[-1,-4],[5,-6],[10,0],[4,2],[6,8],[0,5]])}
 else if(motif==='berg'){P([[-11,9],[-4,-8],[0,-2],[5,-11],[11,9]]);P([[-6.5,-3],[-4,-8],[-1.5,-3]],'#fff')}
 else if(motif==='mur'){c.fillStyle=col;for(let i=0;i<3;i++)c.fillRect(-10+i*7,-9,5,6);c.fillRect(-10,-3,20,12);
  c.strokeStyle='#1a0f08';c.lineWidth=1.4;c.strokeRect(-10,-3,20,12)}
 else if(motif==='ek'){iiLine(c,0,11,0,-2,'#5a3a22',3);iiCirc(c,0,-6,7,'#3f8f3f');iiCirc(c,-6,-2,5,'#357a35');iiCirc(c,6,-2,5,'#357a35')}
 else if(motif==='skold'){P([[0,-11],[9,-7],[9,2],[0,11],[-9,2],[-9,-7]]);iiCirc(c,0,-1,3,'#f3ead8')}
 else if(motif==='fana'){iiLine(c,-7,-11,-7,11,'#5a3a22',2.6);P([[-7,-11],[10,-7],[-7,-2]],'#b3122a')}
 else if(motif==='blad'){P([[0,-11],[7,-2],[4,9],[0,11],[-4,9],[-7,-2]],'#3f9f3f');iiLine(c,0,-9,0,9,'#2a6a2a',1.6)}
 else if(motif==='sno'){for(let i=0;i<6;i++){const a=i*Math.PI/3;iiLine(c,0,0,Math.cos(a)*10,Math.sin(a)*10,'#dff2ff',2.2)}iiCirc(c,0,0,2,'#fff')}
 else if(motif==='vag'){c.strokeStyle='#38bdf8';c.lineWidth=3;c.lineCap='round';for(const dy of[-5,2]){c.beginPath();
  c.moveTo(-11,dy);c.quadraticCurveTo(-5,dy-7,0,dy);c.quadraticCurveTo(5,dy+7,11,dy);c.stroke()}}
 else if(motif==='kedja'){for(const dx of[-5,3]){c.beginPath();c.ellipse(dx,0,6,4,dx<0?.6:-.6,0,7);
  c.strokeStyle=col;c.lineWidth=2.6;c.stroke()}}
 else if(motif==='oandlig'){c.strokeStyle='#e7a6ff';c.lineWidth=3.4;c.lineCap='round';c.beginPath();
  c.arc(-4.5,0,4.5,Math.PI*.5,Math.PI*1.5);c.arc(4.5,0,4.5,Math.PI*1.5,Math.PI*.5);c.stroke()}
 else if(motif==='tomte'){P([[0,-12],[8,4],[-8,4]],'#c22a3a');c.fillStyle='#fff';c.fillRect(-9,3,18,4);iiCirc(c,0,-12,3,'#fff')}
 else if(motif==='pumpa'){iiCirc(c,0,1,10,'#e87a1e','#1a0f08',1.6);iiLine(c,0,-9,2,-13,'#3f7a2a',3);
  P([[-6,-2],[-2,-2],[-4,2]],'#1a0f08');P([[2,-2],[6,-2],[4,2]],'#1a0f08');P([[-5,5],[5,5],[0,9]],'#1a0f08')}
 c.restore()}

/* 20 hjälmdesigner — ornament ovanpå basformen (samma design buren, cbHat2).
   des 0 Klassisk ritas av basformen själv. Koordinater i 96-rutan. */
function iiHelmOrn(c,des,b,pal,r){
 const M=pal.m,D=pal.d,A=pal.a,OL='#140b06';
 const top=b==='Spetshatt'?26:b==='Huva'?12:16; /* ornamentets fäste upptill */
 const sideY=b==='Spetshatt'?44:36;
 const horn=sg=>{iiPath(c,[[48+sg*22,sideY],[48+sg*40,sideY-16],[48+sg*42,sideY-34],[48+sg*30,sideY-14],[48+sg*20,sideY-8]],'#efe3c4',OL,2.2)};
 const wing=sg=>{for(let i=0;i<3;i++)iiPath(c,[[48+sg*20,sideY+6-i*4],[48+sg*(42-i*4),sideY-14-i*7],[48+sg*(38-i*3),sideY+2-i*3],[48+sg*22,sideY+10-i*3]],i%2?D:A,OL,1.8)};
 if(des===1){horn(-1);horn(1)}
 else if(des===2){wing(-1);wing(1)}
 else if(des===3){for(let i=-2;i<=2;i++){const x=48+i*11,h=22-Math.abs(i)*4;
   iiPath(c,[[x-5,top+4],[x,top-h],[x+5,top+4]],'#f2b04a',OL,2);iiCirc(c,x,top-h-2,3,A,OL,1.4)}
  c.fillStyle='#f2b04a';c.fillRect(24,top+2,48,6);c.strokeStyle=OL;c.lineWidth=2;c.strokeRect(24,top+2,48,6);
  iiCirc(c,48,top+5,3.4,'#ff3b5a')}
 else if(des===4){for(let i=0;i<7;i++){const x=30+i*6,h=20+Math.sin(i/6*Math.PI)*16;
   iiPath(c,[[x-3.4,top+6],[x,top-h],[x+3.4,top+6]],i%2?A:'#c22a3a',OL,1.6)}}
 else if(des===5){iiPath(c,[[28,40],[68,40],[66,66],[48,74],[30,66]],M,OL,2.4);
  for(const y of[48,56])for(const x of[38,48,58])iiLine(c,x-3,y,x+3,y,OL,3);
  iiLine(c,48,42,48,70,D,3)}
 else if(des===6){iiPath(c,[[43,top+4],[48,top-30],[53,top+4]],M,OL,2.2);
  iiCirc(c,48,top+4,6,A,OL,2)}
 else if(des===7){c.save();c.translate(48,top-12);
  iiPath(c,[[10,-14],[2,-4],[2,8],[10,16],[-4,12],[-12,0],[-4,-12]],'#f2d04a',OL,2);
  iiCirc(c,12,-14,4,A,OL,1.6);c.restore()}
 else if(des===8){for(let i=0;i<9;i++){const a=Math.PI+(i/8)*Math.PI;
   iiPath(c,[[48+Math.cos(a)*16,top+8+Math.sin(a)*10],[48+Math.cos(a)*30,top+8+Math.sin(a)*24],
    [48+Math.cos(a+.18)*16,top+8+Math.sin(a+.18)*10]],'#ffd34d',OL,1.6)}
  iiCirc(c,48,top+2,9,'#ff8a1e',OL,2)}
 else if(des===9){for(let ry=0;ry<3;ry++)for(let rx=0;rx<5;rx++){c.beginPath();
   c.arc(28+rx*10+(ry%2)*5,30+ry*12,6.4,0,Math.PI);c.fillStyle=ry%2?'#4a7a55':'#355e40';c.fill();
   c.strokeStyle=OL;c.lineWidth=1.2;c.stroke()}
  iiPath(c,[[44,top+4],[48,top-16],[52,top+4]],'#3fd07a',OL,1.8)}
 else if(des===10){iiMotif(c,'skalle',48,34,1.25,A);
  for(const sg of[-1,1])iiPath(c,[[48+sg*24,52],[48+sg*36,44],[48+sg*34,60],[48+sg*24,62]],'#e8e0cc',OL,1.8)}
 else if(des===11){for(const [dx,h,w] of[[-16,26,7],[0,38,9],[16,26,7],[-8,18,5],[8,18,5]])
   iiPath(c,[[48+dx-w,top+6],[48+dx,top-h],[48+dx+w,top+6]],'#9fe8ff',OL,1.8)}
 else if(des===12){for(const sg of[-1,1])for(let i=0;i<3;i++)
   iiPath(c,[[48+sg*20,sideY+8],[48+sg*(34+i*4),sideY-18-i*6],[48+sg*26,sideY+12]],['#3fd07a','#38bdf8','#ffd34d'][i],OL,1.6)}
 else if(des===13){for(let i=0;i<7;i++){const x=27+i*7;
   iiLine(c,x,44,x,62,'#c8c8c8',2);iiCirc(c,x,64,2.4,'#9aa0a6',OL,1)}
  c.fillStyle=D;c.fillRect(24,40,48,5)}
 else if(des===14){c.fillStyle='#241a2e';c.fillRect(25,38,46,11);
  c.strokeStyle=A;c.lineWidth=1.6;c.strokeRect(25,38,46,11);
  c.fillStyle=A;c.font='800 10px sans-serif';c.textAlign='center';
  c.fillText('ᚱ ᚦ ᚨ ᛋ ᛏ',48,47)}
 else if(des===15){iiMotif(c,'oga',48,36,1.35,A);
  iiPath(c,[[44,top+2],[48,top-12],[52,top+2]],A,OL,1.6)}
 else if(des===16){iiMotif(c,'flamma',48,top-8,1.5,'#ff8a2e');
  for(const sg of[-1,1])iiMotif(c,'flamma',48+sg*20,top+2,.8,'#ff8a2e')}
 else if(des===17){for(const [dx,h] of[[-18,20],[-9,30],[0,24],[9,32],[18,20]])
   iiPath(c,[[48+dx-4,top+6],[48+dx,top-h],[48+dx+4,top+6]],'#dff2ff',OL,1.6);
  for(const sg of[-1,1])iiMotif(c,'sno',48+sg*24,44,.7,'#dff2ff')}
 else if(des===18){c.strokeStyle='#3f9f5f';c.lineWidth=6;c.lineCap='round';c.beginPath();
  c.moveTo(48,top+8);c.quadraticCurveTo(38,top-8,48,top-16);c.quadraticCurveTo(58,top-24,50,top-30);c.stroke();
  iiPath(c,[[42,top-34],[58,top-34],[54,top-22],[46,top-22]],'#f2b04a',OL,1.8);
  iiCirc(c,47,top-29,1.8,OL);iiCirc(c,53,top-29,1.8,OL);
  iiLine(c,50,top-34,50,top-40,'#ff3b5a',2)}
 else if(des===19){iiMotif(c,'stjarna',48,top-14,1.25,'#ffd34d');
  for(const sg of[-1,1])iiMotif(c,'stjarna',48+sg*24,top+2,.65,A)}
}

/* 20 designornament för axlar/sköld/rustning (samma teman som hjälmen,
   samma design buren via cbDesignOrn i 10-v11.js). ~22×22-ruta. */
function iiDesignOrn(c,des,x,y,s,pal){
 if(des==null||des<0)return;const A=pal.a,B='#efe3c4',OL='#140b06';
 const P=(pts,f)=>iiPath(c,pts,f||A,OL,1.1),C=(cx,cy,r,f)=>iiCirc(c,cx,cy,r,f||A,OL,1),
  L=(x1,y1,x2,y2,col,w)=>iiLine(c,x1,y1,x2,y2,col||A,w||1.8);
 c.save();c.translate(x,y);c.scale(s,s);
 if(des===0){P([[0,-7],[5,0],[0,7],[-5,0]]);C(0,0,1.8,B)}
 else if(des===1){for(const sg of[-1,1])P([[sg*3,5],[sg*11,-3],[sg*12,-10],[sg*6,-1],[sg*2,-2]],B)}
 else if(des===2){for(const sg of[-1,1])for(let i=0;i<3;i++)P([[sg*2,6-i*3],[sg*(12-i*2),-6-i*3],[sg*(10-i*2),2-i*2],[sg*3,8-i*3]],i%2?B:A)}
 else if(des===3){iiMotif(c,'krona',0,0,1.05,A)}
 else if(des===4){for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.34;P([[Math.cos(a)*3,6],[Math.cos(a)*13,6+Math.sin(a)*13],[Math.cos(a+.2)*3,6]],i%2?A:'#c22a3a')}}
 else if(des===5){P([[-9,-5],[9,-5],[7,7],[0,10],[-7,7]],'#9aa4ae');for(const yy of[-1,3])for(const xx of[-5,0,5])L(xx-1.8,yy,xx+1.8,yy,OL,2)}
 else if(des===6){P([[-2.6,7],[0,-13],[2.6,7]],pal.m);C(0,7,3.2,B)}
 else if(des===7){iiMotif(c,'mane',0,0,1.05,'#f2d04a')}
 else if(des===8){iiMotif(c,'sol',0,0,1.05,A)}
 else if(des===9){for(let ry=0;ry<3;ry++)for(let rx=0;rx<4;rx++){c.beginPath();c.arc(-8+rx*5.4+(ry%2)*2.7,-6+ry*6,3.6,0,Math.PI);c.fillStyle=ry%2?'#4a7a55':'#355e40';c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke()}P([[-2,-6],[0,-13],[2,-6]],'#3fd07a')}
 else if(des===10){iiMotif(c,'skalle',0,0,1.05,A)}
 else if(des===11){for(const [dx,h,w] of[[-7,11,3.4],[0,15,4.2],[7,11,3.4]])P([[dx-w,7],[dx,7-h],[dx+w,7]],'#9fe8ff')}
 else if(des===12){iiMotif(c,'blad',0,0,1.05,A)}
 else if(des===13){for(let i=0;i<5;i++){const xx=-8+i*4;L(xx,-6,xx,4,'#c8c8c8',1.7);C(xx,6.4,1.9,'#9aa0a6')}c.fillStyle=A;c.fillRect(-10,-8.6,20,2.8)}
 else if(des===14){c.fillStyle='#241a2e';c.fillRect(-10,-5,20,10);c.strokeStyle=A;c.lineWidth=1.2;c.strokeRect(-10,-5,20,10);c.fillStyle=A;c.font='800 8px sans-serif';c.textAlign='center';c.fillText('ᚱᚦᚨᛋ',0,3)}
 else if(des===15){iiMotif(c,'oga',0,0,1.05,A)}
 else if(des===16){iiMotif(c,'flamma',0,0,1.05,'#ff8a2e')}
 else if(des===17){iiMotif(c,'sno',0,0,1.05,'#dff2ff')}
 else if(des===18){c.strokeStyle='#3f9f5f';c.lineWidth=4.4;c.lineCap='round';c.beginPath();c.moveTo(0,9);c.quadraticCurveTo(-7,1,0,-3);c.quadraticCurveTo(7,-7,1,-10);c.stroke();P([[-4,-13],[7,-13],[4,-6],[-1,-6]],'#f2b04a');C(0,-10,1.1,OL);C(4,-10,1.1,OL)}
 else if(des===19){iiMotif(c,'stjarna',0,0,1.05,A)}
 c.restore()}
/* ---- silhuetter per bas (koordinater i 96-ruta, centrum 48,48) ---- */
function iiShape(c,it,pal,rnd){
 const b=it.b,s=it.s,r=it.r|0,M=pal.m,D=pal.d,T=pal.t,A=pal.a,OL='#140b06';
 const v1=rnd(),v2=rnd(),v3=rnd();
 const gem=(x,y,rr,col)=>{iiPath(c,[[x,y-rr],[x+rr*.8,y],[x,y+rr],[x-rr*.8,y]],col||A,OL,1.6);
  iiCirc(c,x-rr*.25,y-rr*.3,rr*.22,'#ffffffcc')};
 const trim=(x,y,w)=>{if(r>=2){c.fillStyle=A;c.fillRect(x-w/2,y,w,3)}};
 if(s==='vapen'||s==='dolk2'){
  c.save();c.translate(48,48);c.rotate(-.72+(v1-.5)*.12);
  if(b==='Svärd'||b==='Dolk'){const L=b==='Dolk'?30:40,W=b==='Dolk'?5:6.5,cv=(v2-.5)*7;
   iiPath(c,[[-W,-L+8],[0,-L-6],[W,-L+8],[W*.7,16],[ -W*.7,16]],M,OL,2.4);
   iiLine(c,0,-L+2,cv*.3,14,D,2); /* blodränna, svagt böjd efter namn */
   if(r>=3)iiLine(c,-W+1.5,-L+10,-W+1.5,12,A,1.8);
   c.fillStyle=r>=2?A:'#8a6a2a';c.fillRect(-15,16,30,6);c.strokeStyle=OL;c.lineWidth=2;c.strokeRect(-15,16,30,6);
   c.fillStyle='#4a2f1a';c.fillRect(-3.4,22,6.8,13);iiCirc(c,0,39,5.5,r>=2?A:M,OL,2);
   if(r>=3)gem(0,19,4)}
  else if(b==='Yxa'){iiLine(c,0,-38,0,40,'#5a3a22',7);
   iiPath(c,[[-2,-40],[26,-34],[30,-12],[12,-4],[-2,-10]],M,OL,2.4);
   iiPath(c,[[-2,-38],[-20,-32],[-22,-16],[-2,-12]],D,OL,2.2);
   if(r>=2)iiPath(c,[[24,-33],[30,-12],[24,-10],[19,-30]],A);
   iiCirc(c,0,-40,5,A,OL,2)}
  else if(b==='Klubba'){iiLine(c,0,-6,0,40,'#5a3a22',7);
   iiPath(c,[[-13,-38],[13,-38],[16,-8],[8,2],[-8,2],[-16,-8]],M,OL,2.4);
   for(const [x,y] of[[-13,-30],[13,-30],[-15,-16],[15,-16],[0,-38]])iiCirc(c,x,y,4.5,r>=2?A:D,OL,1.8);
   if(r>=3)gem(0,-20,6)}
  else if(b==='Båge'){c.restore();c.save();c.translate(48,48);
   c.strokeStyle=r>=2?A:'#7a4a22';c.lineWidth=6;c.lineCap='round';c.beginPath();
   c.arc(-16,0,42,-1.15,1.15);c.stroke();c.strokeStyle=OL;c.lineWidth=1.6;c.stroke();
   const tx=-16+42*Math.cos(1.15),ty=42*Math.sin(1.15);
   iiLine(c,tx,-ty,tx,ty,'#e8e0cc',1.8);iiLine(c,tx,0,34,0,'#8a6a4a',3);
   iiPath(c,[[34,-4],[44,0],[34,4]],M,OL,1.6);
   iiPath(c,[[tx,0],[tx-9,-6],[tx-7,0],[tx-9,6]],r>=2?A:'#c22a3a',OL,1.4);
   if(r>=3)gem(-30,0,5)}
  else if(b==='Stav'){iiLine(c,0,-30,0,42,'#4a2f1a',6.5);
   iiCirc(c,0,-36,13,pal.g?A:M,OL,2.4);iiCirc(c,-4,-40,4,'#ffffffbb');
   c.strokeStyle=A;c.lineWidth=3;c.beginPath();c.arc(0,-36,17,.4,2.6);c.stroke();
   c.beginPath();c.arc(0,-36,17,3.5,5.7);c.stroke();
   if(r>=2){gem(-13,-18,4.5);gem(13,-18,4.5)}}
  else if(b==='Glaiv'){iiLine(c,0,-14,0,42,'#3a3a4a',6);
   iiPath(c,[[0,-46],[13,-30],[9,-12],[0,-18],[-9,-12],[-13,-30]],M,OL,2.4);
   iiPath(c,[[0,-44],[6,-30],[0,-20],[-6,-30]],A);
   iiCirc(c,0,-12,5,D,OL,2);if(r>=3)gem(0,40,4.5)}
  /* 20 vapendesigner: samma ornament buren (h2weapon i 10-v11.js) */
  {const des=typeof designOf==='function'?designOf(s==='dolk2'?'dolk2':'vapen',it.n,b,r):0;
   const an={'Svärd':[0,-8,.85],'Dolk':[0,-4,.8],'Yxa':[10,-20,.8],'Klubba':[0,-20,.85],
    'Båge':[23,0,.8],'Stav':[0,-36,.8],'Glaiv':[0,-28,.8]}[b]||[0,0,.8];
   iiDesignOrn(c,des,an[0],an[1],an[2],pal)}
  c.restore();return}
 if(s==='skold'){
  const sh={Rundsköld:1,Tornsköld:2,Drakfjällssköld:3,Riddarsköld:4,Spiksköld:5,Skallsköld:6,Solsköld:7}[b]||1;
  if(sh===1){iiCirc(c,48,48,34,M,OL,3);iiCirc(c,48,48,26,D);iiCirc(c,48,48,11,A,OL,2.4);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;iiCirc(c,48+Math.cos(a)*30,48+Math.sin(a)*30,2.6,'#e8e0cc')}}
  else if(sh===2){iiPath(c,[[22,14],[74,14],[74,58],[48,84],[22,58]],M,OL,3);
   iiPath(c,[[30,22],[66,22],[66,54],[48,74],[30,54]],D);iiLine(c,48,22,48,72,A,4);trim(48,26,30)}
  else if(sh===3){iiPath(c,[[48,10],[78,26],[72,62],[48,86],[24,62],[18,26]],'#3f6a4a',OL,3);
   for(let ry=0;ry<4;ry++)for(let rx=0;rx<4;rx++){c.beginPath();
    c.arc(32+rx*11+(ry%2)*5,30+ry*13,7,0,Math.PI);c.fillStyle=ry%2?'#4a7a55':'#355e40';c.fill();
    c.strokeStyle=OL;c.lineWidth=1.2;c.stroke()}gem(48,40,7,'#3fd07a')}
  else if(sh===4){iiPath(c,[[24,16],[72,16],[72,50],[48,84],[24,50]],M,OL,3);
   iiPath(c,[[24,16],[48,16],[48,84],[24,50]],T);iiLine(c,24,34,72,34,A,5);gem(48,52,6)}
  else if(sh===5){iiCirc(c,48,48,30,M,OL,3);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;
    iiPath(c,[[48+Math.cos(a)*28,48+Math.sin(a)*28],[48+Math.cos(a+.16)*26,48+Math.sin(a+.16)*26],
     [48+Math.cos(a)*42,48+Math.sin(a)*42]],D,OL,1.8)}iiCirc(c,48,48,10,A,OL,2.4)}
  else if(sh===6){iiPath(c,[[48,10],[78,26],[72,62],[48,86],[24,62],[18,26]],D,OL,3);
   iiMotif(c,'skalle',48,46,1.7,A)}
  else{iiCirc(c,48,48,24,'#f2b04a',OL,3);
   for(let i=0;i<12;i++){const a=i*Math.PI/6;
    iiPath(c,[[48+Math.cos(a)*24,48+Math.sin(a)*24],[48+Math.cos(a+.13)*23,48+Math.sin(a+.13)*23],
     [48+Math.cos(a)*40,48+Math.sin(a)*40]],'#ffd34d',OL,1.6)}iiCirc(c,48,48,9,'#ff8a1e',OL,2)}
  iiDesignOrn(c,typeof designOf==='function'?designOf('skold',it.n,b,r):0,48,48,1.15,pal);
  return}
 if(s==='hjalm'){
  const des=(typeof helmDesignOf==='function')?helmDesignOf(it.n,b,r):0;
  if(b==='Huva'){iiPath(c,[[48,8],[76,30],[80,76],[62,66],[60,44],[48,34],[36,44],[34,66],[16,76],[20,30]],T,OL,2.6);
   iiPath(c,[[48,26],[64,42],[62,68],[48,58],[34,68],[32,42]],'#140b06');
   if(r>=2)iiLine(c,24,72,40,58,A,3),iiLine(c,72,72,56,58,A,3)}
  else if(b==='Spetshatt'){iiPath(c,[[48+(v1-.5)*10,4],[66,62],[30,62]],T,OL,2.6);
   c.beginPath();c.ellipse(48,66,34,8,0,0,7);c.fillStyle=D;c.fill();c.strokeStyle=OL;c.lineWidth=2.2;c.stroke();
   if(r>=2){c.fillStyle=A;c.fillRect(34,54,28,5)}if(r>=3)gem(48,40,5.5)}
  else{iiPath(c,[[22,62],[24,34],[48,14],[72,34],[74,62],[62,62],[60,46],[36,46],[34,62]],M,OL,2.6);
   c.fillStyle=D;c.fillRect(34,46,28,5);
   for(const x of[40,48,56])iiLine(c,x,52,x,62,D,3);
   if(des===0||des===6)iiPath(c,[[44,16],[48,4],[52,16]],r>=2?A:D,OL,1.8);
   if(des===0&&r>=2){iiPath(c,[[24,36],[8,26],[14,46],[24,48]],A,OL,1.8);
    iiPath(c,[[72,36],[88,26],[82,46],[72,48]],A,OL,1.8)}
   if(r>=3)gem(48,30,5)}
  iiHelmOrn(c,des,b,pal,r);
  return}
 if(s==='axlar'){
  const side=sg=>{c.save();c.translate(48,48);c.scale(sg,1);
   if(b==='Skallaxlar'){iiPath(c,[[6,-16],[34,-22],[42,2],[30,16],[8,12]],D,OL,2.4);
    for(let i=0;i<3;i++)iiPath(c,[[12+i*8,-14],[24+i*7,-8],[14+i*8,4]],M,OL,1.6)}
   else if(b==='Kristallaxlar'){iiPath(c,[[8,-8],[30,-26],[36,4],[24,16],[8,12]],M,OL,2.4);
    iiPath(c,[[16,-12],[30,-30],[30,-6]],A,OL,1.8);iiPath(c,[[24,-4],[40,-16],[36,8]],A,OL,1.8)}
   else if(b==='Pälskrage'){iiPath(c,[[4,-14],[36,-18],[44,6],[30,20],[6,14]],'#8a6a4a',OL,2.4);
    for(let i=0;i<5;i++)iiLine(c,12+i*6,-12,16+i*6,12,'#6a4a2a',3)}
   else{iiPath(c,[[6,-18],[34,-20],[42,0],[32,16],[8,14]],M,OL,2.4);
    iiPath(c,[[10,-10],[32,-12],[36,0],[12,4]],D);
    if(r>=2)iiLine(c,10,10,34,8,A,3.4)}
   c.restore()};
  side(-1);side(1);iiPath(c,[[38,34],[58,34],[54,52],[42,52]],D,OL,2);
  if(r>=3)gem(48,42,5);
  {const des=typeof designOf==='function'?designOf('axlar',it.n,b,r):0;iiDesignOrn(c,des,23,36,.85,pal);iiDesignOrn(c,des,73,36,.85,pal)}
  return}
 if(s==='rustning'){
  if(b==='Klädnad'){iiPath(c,[[34,14],[62,14],[70,30],[78,84],[18,84],[26,30]],T,OL,2.6);
   iiPath(c,[[40,14],[48,30],[56,14],[52,14],[48,22],[44,14]],D);
   iiLine(c,30,52,66,52,r>=2?A:'#8a6a2a',5);if(r>=3)gem(48,52,5.5)}
  else if(b==='Läderrustning'){iiPath(c,[[32,16],[64,16],[72,34],[66,82],[30,82],[24,34]],'#7a4a26',OL,2.6);
   iiLine(c,32,34,64,58,'#4a2c14',5);iiLine(c,64,34,32,58,'#4a2c14',5);
   c.fillStyle=D;c.fillRect(28,66,40,7);if(r>=2)gem(48,46,5)}
  else{iiPath(c,[[32,14],[64,14],[74,32],[68,82],[28,82],[22,32]],M,OL,2.6);
   iiPath(c,[[36,20],[48,34],[60,20],[60,44],[48,54],[36,44]],D);
   if(b==='Brynja'){for(let ry=0;ry<5;ry++)for(let rx=0;rx<5;rx++)
    iiCirc(c,34+rx*7+(ry%2)*3.5,58+ry*5,2.6,null,D,1.4)}
   else{iiLine(c,48,54,48,80,D,3);trim(48,74,34)}
   if(r>=3)gem(48,40,6)}
  iiDesignOrn(c,typeof designOf==='function'?designOf('rustning',it.n,b,r):0,48,50,1.05,pal);
  return}
 if(s==='handskar'){
  const hand=sg=>{c.save();c.translate(48+sg*17,52);c.rotate(sg*.18);
   if(b==='Klor'){iiPath(c,[[-11,-6],[11,-6],[13,16],[-13,16]],D,OL,2.4);
    for(const dx of[-8,0,8])iiPath(c,[[dx-3,-6],[dx+3,-6],[dx,-30-Math.abs(dx)*.4]],M,OL,1.8)}
   else{iiPath(c,[[-12,-22],[-2,-24],[-2,-12],[4,-24],[12,-20],[12,4],[8,20],[-10,20],[-13,2]],T,OL,2.4);
    c.fillStyle=r>=2?A:D;c.fillRect(-13,12,25,7);c.strokeStyle=OL;c.lineWidth=1.8;c.strokeRect(-13,12,25,7)}
   c.restore()};
  hand(-1);hand(1);
  {const des=typeof designOf==='function'?designOf('handskar',it.n,b,r):0;
   iiDesignOrn(c,des,31,50,.62,pal);iiDesignOrn(c,des,65,50,.62,pal)}
  return}
 if(s==='stovlar'){
  const boot=sg=>{c.save();c.translate(48+sg*16,50);c.scale(sg,1);
   iiPath(c,[[-11,-34],[11,-34],[11,8],[24,20],[24,32],[-11,32]],b==='Kängor'?'#6a4a2a':T,OL,2.4);
   c.fillStyle=D;c.fillRect(-11,26,35,7);
   if(b==='Kängor'){for(let i=0;i<4;i++)iiLine(c,-7,-26+i*9,7,-20+i*9,'#e8e0cc',2.4)}
   else if(r>=2)iiLine(c,-11,-28,11,-28,A,4);
   c.restore()};
  boot(-1);boot(1);
  {const des=typeof designOf==='function'?designOf('stovlar',it.n,b,r):0;
   iiDesignOrn(c,des,32,38,.62,pal);iiDesignOrn(c,des,64,38,.62,pal)}
  return}
 if(s==='mantel'||b==='Cape'){
  const w=30+v1*6;
  iiPath(c,[[48-w,18],[48+w,18],[48+w+8,86],[48,74],[48-w-8,86]],T,OL,2.6);
  iiPath(c,[[48-w+8,24],[48,36],[48+w-8,24],[48+w,80],[48,68],[48-w,80]],D);
  iiCirc(c,48,22,7,r>=2?A:M,OL,2.2);if(r>=3)gem(48,22,4);
  if(r>=2){iiLine(c,48-w+2,80,48,68,A,2.6);iiLine(c,48+w-2,80,48,68,A,2.6)}
  return}
 if(s==='ring'){
  if(b==='Amulett'){c.strokeStyle=r>=2?A:'#8a6a2a';c.lineWidth=3.4;c.beginPath();
   c.arc(48,34,24,Math.PI*.15,Math.PI*.85,true);c.stroke();gem(48,64,15)}
  else if(b==='Talisman'){iiPath(c,[[48,14],[72,38],[62,80],[34,80],[24,38]],D,OL,2.6);
   iiMotif(c,['oga','stjarna','mane','flamma'][v1*4|0],48,50,1.15,A)}
  else{iiCirc(c,48,58,23,null,r>=2?A:M,9);iiCirc(c,48,58,23,null,OL,1.6);
   gem(48,28,13);iiPath(c,[[38,38],[58,38],[52,28],[44,28]],D,OL,1.8)}
  return}
 if(s==='pet'){iiPet(c,it.pk||'drake',48,52,1.5);return}
 /* fallback: påse */
 iiPath(c,[[34,34],[62,34],[74,82],[22,82]],T,OL,2.6);iiCirc(c,48,28,9,D,OL,2)}
function iiPet(c,pk,x,y,sc){c.save();c.translate(x,y);c.scale(sc,sc);const OL='#140b06';
 if(pk==='drake'){iiPath(c,[[-6,-4],[-24,-18],[-18,2],[-26,8],[-8,8]],'#7a3ab0',OL,1.8);
  iiPath(c,[[6,-4],[24,-18],[18,2],[26,8],[8,8]],'#7a3ab0',OL,1.8);
  iiCirc(c,0,2,11,'#3f9f5f',OL,2);iiCirc(c,0,-12,8,'#4ab06a',OL,2);
  iiPath(c,[[-6,-18],[-10,-26],[-2,-20]],'#ffd34d',OL,1.4);iiPath(c,[[6,-18],[10,-26],[2,-20]],'#ffd34d',OL,1.4);
  iiCirc(c,-3,-13,1.8,'#140b06');iiCirc(c,3,-13,1.8,'#140b06')}
 else if(pk==='spokkatt'){iiCirc(c,0,-6,12,'rgba(220,235,255,.92)',OL,1.6);
  iiPath(c,[[-10,-14],[-12,-24],[-3,-17]],'rgba(220,235,255,.92)',OL,1.4);
  iiPath(c,[[10,-14],[12,-24],[3,-17]],'rgba(220,235,255,.92)',OL,1.4);
  iiPath(c,[[-11,2],[11,2],[7,16],[0,10],[-7,16]],'rgba(220,235,255,.85)');
  iiCirc(c,-4,-7,2,'#2a4a7a');iiCirc(c,4,-7,2,'#2a4a7a')}
 else if(pk==='lykta'){iiCirc(c,0,0,15,'#ffd97a66');iiPath(c,[[-9,-14],[9,-14],[11,12],[-11,12]],'#8a6a2a',OL,2);
  c.fillStyle='#ffe9a0';c.fillRect(-6,-9,12,16);iiLine(c,0,-14,0,-22,'#8a6a2a',3);iiCirc(c,0,-24,3.4,'#8a6a2a',OL,1.4)}
 else{iiPath(c,[[-4,0],[-26,-14],[-14,6],[-24,12],[-4,10]],'#2a2a3a',OL,1.8);
  iiCirc(c,2,2,11,'#3a3a4a',OL,2);iiCirc(c,10,-9,7.5,'#3a3a4a',OL,2);
  iiPath(c,[[16,-11],[26,-8],[16,-5]],'#f2b04a',OL,1.4);iiCirc(c,11,-10,1.8,'#ffd34d')}
 c.restore()}
function iiDrawItem(c,it){
 const r=Math.max(0,Math.min(5,it.r|0)),pal=II_PAL[r],rnd=iiRnd(iiHash((it.n||'')+'|'+it.s+'|'+it.b));
 if(pal.g){const gr=c.createRadialGradient(48,48,6,48,48,46);
  gr.addColorStop(0,pal.g);gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(0,0,96,96)}
 iiShape(c,it,pal,rnd);
 /* set-trim */
 if(it.set&&II_SET[it.set]){c.strokeStyle=II_SET[it.set];c.lineWidth=3;
  c.beginPath();c.roundRect(5,5,86,86,12);c.stroke();
  iiCirc(c,48,8,4,II_SET[it.set],'#140b06',1.4)}
 /* namngivet motiv */
 const motif=II_MOTIF[it.n];
 if(motif)iiMotif(c,motif,72,24,.85,pal.a);
 /* rarity-stjärnor (inte bara färg — färgblindssäkert) */
 for(let i=0;i<r;i++)iiMotif(c,'stjarna',14+i*11,86,.34,pal.a);
 /* märken: vapeneffekt, förtrollning, runa, socklar */
 if(it.fx){const fc={eld:'#ff8a2e',is:'#bfe8ff',blixt:'#fff6a0',skugga:'#a77de0'}[it.fx]||pal.a;
  iiCirc(c,84,84,9,fc,'#140b06',2);iiMotif(c,it.fx==='eld'?'flamma':it.fx==='is'?'sno':it.fx==='blixt'?'stjarna':'mane',84,84,.5,'#140b06')}
 if(it.en){iiCirc(c,14,14,8,'#c77dff','#140b06',2);iiMotif(c,'sjal',14,14,.42,'#fff')}
 if(it.ru){const rc={eld:'#ff8a1e',is:'#8fd0ff',blod:'#ff4d6a',storm:'#c9b8ff'}[it.ru]||pal.a;
  iiPath(c,[[84,6],[92,14],[84,22],[76,14]],rc,'#140b06',1.8);
  c.fillStyle='#140b06';c.font='800 10px sans-serif';c.textAlign='center';
  c.fillText({eld:'E',is:'I',blod:'B',storm:'S'}[it.ru]||'R',84,18)}
 if(Array.isArray(it.so))it.so.forEach((g2,i)=>{const x=38+i*20;
  iiCirc(c,x,88,6.5,g2?II_GEMC[g2]||'#8fd0ff':'#2a2a2a','#e8e0cc',1.6)});
 if(it.imm)iiMotif(c,'oandlig',48,16,.8,'#e7a6ff');
 if(it.pvp){iiPath(c,[[6,34],[16,30],[16,44],[6,48]],'#ff5a5a','#140b06',1.4)}}
function itemIconCanvas(it,size){size=size||96;
 const key=['i',it.s,it.b,it.r,it.n,it.set||'',it.fx||'',it.en||'',it.ru||'',
  Array.isArray(it.so)?it.so.join(','):'',it.pk||'',it.imm?1:0,it.pvp?1:0,size].join('|');
 let cv=II_CACHE.get(key);
 if(cv){II_CACHE.delete(key);II_CACHE.set(key,cv);return cv}
 cv=document.createElement('canvas');cv.width=size;cv.height=size;
 const c=cv.getContext('2d');c.scale(size/96,size/96);iiDrawItem(c,it);
 II_CACHE.set(key,cv);while(II_CACHE.size>II_MAX)II_CACHE.delete(II_CACHE.keys().next().value);
 return cv}
function drawItemIcon(ctx,it,x,y,size){try{ctx.drawImage(itemIconCanvas(it,96),x-size/2,y-size/2,size,size)}catch(e){}}
function itemIconEl(it,size,cls){const cv=document.createElement('canvas');
 cv.width=96;cv.height=96;cv.className=cls||'iicon';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='width:'+(size||40)+'px;height:'+(size||40)+'px;flex:none;pointer-events:none';
 try{cv.getContext('2d').drawImage(itemIconCanvas(it,96),0,0)}catch(e){}
 return cv}
/* tom plats: spökikon av basformen */
function slotGhostEl(slot,size){const b=(typeof SL!=='undefined'&&SL[slot]&&SL[slot][0])||'Svärd';
 const cv=itemIconEl({s:slot,b,r:0,n:''},size,'iicon ghost');
 cv.style.opacity='.28';cv.style.filter='grayscale(1)';return cv}
/* ---- material, mat, elixir, riddjur, aura, spår, marshmallow ---- */
const II_MATC={jarn:'#b8bcc2',silver:'#e8ecf2',mork:'#5a3a7a',lakeort:'#5fbf5f',frostblomma:'#bfe8ff',
 eldrot:'#ff7a2e',gadda:'#6a9a5a',al:'#8a7a4a',djupfisk:'#3a7ab8',lader:'#a06a3a',rubin:'#ff3b5a',
 safir:'#3a7aff',smaragd:'#3fd07a',topas:'#ffcf3a',stoft:'#c9a8ff',kristall:'#9fe8ff',orb:'#ff8a1e'};
function iiDrawThing(c,kind,key){
 const OL='#140b06',col=II_MATC[key]||'#c9a86a';
 if(kind==='mat'){
  if(['jarn','silver','mork'].includes(key)){
   iiPath(c,[[20,72],[30,34],[58,22],[80,44],[72,74]],'#6a6a72',OL,2.6);
   for(const [x,y,r2] of[[40,44,9],[58,54,7],[46,64,6]])iiPath(c,[[x,y-r2],[x+r2,y],[x,y+r2],[x-r2,y]],col,OL,1.6)}
  else if(['lakeort','frostblomma','eldrot'].includes(key)){
   iiLine(c,48,84,48,40,'#3f7a2a',5);
   for(const [x,y,a] of[[32,52,-.7],[64,52,.7],[36,68,-.9],[60,68,.9]]){
    c.save();c.translate(x,y);c.rotate(a);iiPath(c,[[0,0],[16,-7],[22,0],[16,7]],key==='eldrot'?'#c25a1e':'#4a9a4a',OL,1.8);c.restore()}
   if(key==='frostblomma'){for(let i=0;i<6;i++){const a=i*Math.PI/3;
     iiCirc(c,48+Math.cos(a)*11,30+Math.sin(a)*11,7,'#dff2ff',OL,1.4)}iiCirc(c,48,30,6,'#fff6a0',OL,1.4)}
   else if(key==='eldrot')iiMotif(c,'flamma',48,26,1.15,'#ff7a2e');
   else iiCirc(c,48,28,9,'#7dff6a',OL,1.8)}
  else if(['gadda','al','djupfisk'].includes(key)){
   iiPath(c,[[14,48],[40,28],[72,34],[84,48],[72,62],[40,68]],col,OL,2.6);
   iiPath(c,[[16,48],[4,32],[6,64]],col,OL,2.2);
   iiCirc(c,68,44,3.4,'#140b06');iiLine(c,56,34,52,62,OL,2.4);
   if(key==='al')iiLine(c,20,40,76,40,'#5a4a22',3)}
  else if(key==='lader'){iiPath(c,[[30,16],[66,16],[80,40],[66,58],[72,82],[24,82],[30,58],[16,40]],col,OL,2.6);
   iiLine(c,34,30,62,30,'#7a4a22',3)}
  else if(['rubin','safir','smaragd','topas'].includes(key)){
   iiPath(c,[[48,14],[76,38],[48,84],[20,38]],col,OL,2.6);
   iiPath(c,[[20,38],[76,38],[48,84]],'rgba(255,255,255,.22)');
   iiPath(c,[[34,24],[62,24],[76,38],[20,38]],'rgba(255,255,255,.35)');
   iiCirc(c,38,32,4,'#ffffffcc')}
  else if(key==='stoft'){iiPath(c,[[34,36],[62,36],[74,84],[22,84]],'#7a5a9a',OL,2.6);
   iiCirc(c,48,30,10,'#5a3a7a',OL,2);
   for(const [x,y] of[[38,56],[56,64],[46,74]])iiMotif(c,'stjarna',x,y,.4,'#e8d8ff')}
  else if(key==='kristall'){iiPath(c,[[48,8],[64,34],[56,84],[40,84],[32,34]],col,OL,2.4);
   iiPath(c,[[48,8],[56,84],[40,84]],'rgba(255,255,255,.35)');
   iiPath(c,[[28,44],[38,60],[30,84],[20,70]],'#6ac8e8',OL,2);
   iiPath(c,[[68,44],[76,70],[66,84],[58,60]],'#6ac8e8',OL,2)}
  else if(key==='orb'){iiCirc(c,48,48,30,'#ff8a1e66');iiCirc(c,48,48,22,col,OL,2.6);
   iiCirc(c,40,40,7,'#ffe9c0');iiMotif(c,'flamma',48,50,.8,'#7a2a00')}
  return}
 if(kind==='food'||kind==='elix'||kind==='potion'){
  const fc={liv:'#8ab86a',skada:'#c9a86a',regen:'#5a8ab8',fart:'#e8c86a',krit:'#b86a4a',
   xp:'#c9a8ff',guld:'#ffd34d',frost:'#8fd0ff',eld:'#ff8a2e'}[key]||'#c22a3a';
  if(kind==='food'){iiPath(c,[[16,52],[80,52],[70,78],[26,78]],'#8a6a4a',OL,2.6);
   c.beginPath();c.ellipse(48,50,32,10,0,0,7);c.fillStyle=fc;c.fill();c.strokeStyle=OL;c.lineWidth=2;c.stroke();
   for(const dx of[-12,0,12]){c.strokeStyle='#ffffff88';c.lineWidth=3;c.lineCap='round';
    c.beginPath();c.moveTo(48+dx,38);c.quadraticCurveTo(44+dx,30,48+dx,22);c.stroke()}}
  else{iiCirc(c,48,62,22,fc,OL,2.6);c.fillStyle='#ddd';c.fillRect(42,22,12,20);
   c.strokeStyle=OL;c.lineWidth=2;c.strokeRect(42,22,12,20);
   c.fillStyle='#8a6a2a';c.fillRect(40,14,16,9);iiCirc(c,40,54,5,'#ffffffaa')}
  return}
 if(kind==='gold'){for(const [x,y] of[[34,66],[62,66],[48,50],[48,72]]){
   iiCirc(c,x,y,15,'#f2d04a',OL,2.4);iiCirc(c,x,y,9,null,'#b8860b',2.4)}return}
 if(kind==='pet'){iiPet(c,key,48,52,1.7);return}
 if(kind==='mount'){
  const mc=(typeof MOUNTS!=='undefined'&&MOUNTS[key])||{c:'#8a6a4a',m:'#4a2f1a'};
  if(key==='manta'){iiPath(c,[[6,52],[40,30],[48,44],[56,30],[90,52],[58,66],[48,58],[38,66]],mc.c,OL,2.6);
   iiLine(c,48,58,48,88,mc.c,4);iiCirc(c,42,48,2.6,OL);iiCirc(c,54,48,2.6,OL);return}
  if(key==='skelett'){iiCirc(c,48,56,22,mc.c,OL,2.6);
   for(const sg of[-1,1])for(let i=0;i<3;i++){iiLine(c,48+sg*18,48+i*10,48+sg*40,66+i*8,mc.c,5);
    iiPath(c,[[48+sg*34,30],[48+sg*46,16],[48+sg*40,36]],mc.c,OL,2)}
   iiPath(c,[[62,40],[82,22],[78,8],[64,20]],mc.c,OL,2.4);iiCirc(c,74,14,6,mc.m,OL,2);return}
  /* fyrbent: häst/raptor/varg/leopard/ödla/hund/grip */
  const body=mc.c,mane=mc.m;
  iiPath(c,[[22,52],[30,36],[66,34],[78,44],[72,58],[30,60]],body,OL,2.6);
  for(const x of[32,44,62,72])iiLine(c,x,58,x-2,84,body,7);
  iiPath(c,[[66,38],[82,20],[90,26],[80,44],[70,48]],body,OL,2.4);
  iiPath(c,[[74,24],[70,12],[80,18]],mane,OL,1.8);
  iiCirc(c,82,28,2.4,OL);
  if(key==='grip'){iiPath(c,[[44,36],[18,8],[30,34],[14,30],[36,48]],'#f3ead8',OL,2.2);
   iiPath(c,[[82,22],[94,28],[82,34]],'#f2b04a',OL,1.8)}
  else if(key==='raptor'||key==='askodla'){iiPath(c,[[24,50],[4,66],[26,60]],body,OL,2.2);
   for(let i=0;i<4;i++)iiPath(c,[[34+i*10,36],[40+i*10,24],[46+i*10,36]],mane,OL,1.6)}
  else{iiPath(c,[[24,44],[10,58],[20,62],[28,54]],mane,OL,2);
   iiPath(c,[[64,36],[74,18],[80,36],[70,46]],mane,OL,1.8)}
  if(key==='snoleopard')for(const [x,y] of[[38,46],[52,42],[62,52],[44,54]])iiCirc(c,x,y,3.4,'#5a6a7a');
  if(key==='varg'||key==='demonhund'){iiCirc(c,82,28,2.8,'#ff3a3a');
   iiPath(c,[[84,34],[92,38],[84,40]],'#fff',OL,1.2)}
  return}
 if(kind==='aura'){
  const ac=(typeof AU!=='undefined'&&AU[key]&&AU[key].c)||'#ffd34d';
  c.strokeStyle=ac;c.lineWidth=4;c.beginPath();c.ellipse(48,72,32,10,0,0,7);c.stroke();
  if(key==='flammor')for(const dx of[-20,0,20])iiMotif(c,'flamma',48+dx,44,1,'#ff8a2e');
  else if(key==='frost')for(const dx of[-20,0,20])iiMotif(c,'sno',48+dx,42,.9,'#dff2ff');
  else if(key==='runor'){for(let i=0;i<6;i++){const a=i*Math.PI/3;
    iiCirc(c,48+Math.cos(a)*26,48+Math.sin(a)*26,4,ac,OL,1.4)}}
  else if(key==='ljus'){const gr=c.createLinearGradient(0,6,0,80);
    gr.addColorStop(0,'rgba(255,233,160,.85)');gr.addColorStop(1,'rgba(255,233,160,0)');
    c.fillStyle=gr;c.fillRect(36,6,24,74)}
  else if(key==='skugg'){iiCirc(c,48,48,24,'rgba(90,50,140,.55)');iiCirc(c,36,40,15,'rgba(60,30,100,.5)');
    iiCirc(c,60,42,14,'rgba(60,30,100,.5)')}
  else for(const [x,y] of[[32,36],[48,24],[64,38],[40,54],[58,56]])iiMotif(c,'stjarna',x,y,.55,'#ffd34d');
  return}
 if(kind==='trail'){
  const tc=(typeof TRAILS!=='undefined'&&TRAILS[key]&&TRAILS[key].c)||['#ffd34d','#fff','#f2b04a'];
  [[30,70,13],[50,54,10],[66,38,7]].forEach(([x,y,r2],i)=>{
   iiCirc(c,x,y,r2,tc[i%3]+'cc',OL,1.6);iiMotif(c,'stjarna',x,y,r2/26,'#fff')});
  return}
 if(kind==='rune'){
  const rc={eld:'#ff8a1e',is:'#8fd0ff',blod:'#ff4d6a',storm:'#c9b8ff'}[key]||'#c9a86a';
  iiPath(c,[[34,84],[30,34],[48,14],[66,34],[62,84]],'#6a6a72',OL,2.6);
  iiMotif(c,key==='eld'?'flamma':key==='is'?'sno':key==='blod'?'blod':'stjarna',48,50,1.15,rc);return}
 if(kind==='marsh'){
  if(key==='gun'){iiPath(c,[[16,38],[72,38],[72,50],[52,50],[58,76],[40,76],[34,50],[16,50]],'#5a5a66',OL,2.6);
   iiCirc(c,48,44,7,'#ffd25a',OL,2)}
  else if(key==='mine'){iiCirc(c,48,56,24,'#3a3a44',OL,2.6);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;iiLine(c,48+Math.cos(a)*22,56+Math.sin(a)*22,
    48+Math.cos(a)*32,56+Math.sin(a)*32,'#3a3a44',5)}iiCirc(c,48,56,6,'#ff5a3a',OL,2)}
  else if(key==='tnt'){for(const dx of[-16,0,16]){c.fillStyle='#c22a2a';c.fillRect(40+dx,34,16,44);
    c.strokeStyle=OL;c.lineWidth=2;c.strokeRect(40+dx,34,16,44)}
   c.fillStyle='#f3ead8';c.font='800 13px sans-serif';c.textAlign='center';c.fillText('TNT',48,60);
   iiMotif(c,'flamma',48,20,.7,'#ff8a2e')}
  else if(key==='invis')iiMotif(c,'sjal',48,48,2.2,'#b8c8ff');
  else if(key==='shield')iiMotif(c,'skold',48,48,2.4,'#7dd8ff');
  else if(key==='boots')iiShape(c,{s:'stovlar',b:'Stövlar',r:1,n:''},II_PAL[1],iiRnd(7));
  else if(key==='skull')iiMotif(c,'skalle',48,48,2.6,'#fff');
  return}}
function thingIconCanvas(kind,key,size){size=size||96;
 const k2='t|'+kind+'|'+key+'|'+size;let cv=II_CACHE.get(k2);
 if(cv){II_CACHE.delete(k2);II_CACHE.set(k2,cv);return cv}
 cv=document.createElement('canvas');cv.width=size;cv.height=size;
 const c=cv.getContext('2d');c.scale(size/96,size/96);iiDrawThing(c,kind,key);
 II_CACHE.set(k2,cv);while(II_CACHE.size>II_MAX)II_CACHE.delete(II_CACHE.keys().next().value);
 return cv}
function thingIconEl(kind,key,size,cls){const cv=document.createElement('canvas');
 cv.width=96;cv.height=96;cv.className=cls||'iicon';cv.setAttribute('aria-hidden','true');
 cv.style.cssText='width:'+(size||36)+'px;height:'+(size||36)+'px;flex:none;pointer-events:none;vertical-align:middle';
 try{cv.getContext('2d').drawImage(thingIconCanvas(kind,key,96),0,0)}catch(e){}
 return cv}
function drawThingIcon(ctx,kind,key,x,y,size){
 try{ctx.drawImage(thingIconCanvas(kind,key,96),x-size/2,y-size/2,size,size)}catch(e){}}

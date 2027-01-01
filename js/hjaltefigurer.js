/* Mörkervalv · hjaltefigurer.js — hjältelika figurer, vapen/axelskydd, raidset-ritning
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== hjältelika figurer: proportioner, detaljerad rustning, ljus och rörelser =================== */
const H2S=1;let H2K=1;// totalskala, H2K krymper figuren i förhandsvisningar
const drawHeroOld=drawHero;
function h2cap(A,B,w,col,W,lw){g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||2.2)*2;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke();const c=W||col;g.strokeStyle=c;g.lineWidth=w;g.stroke();
 if(!W&&FIGHI){g.strokeStyle=shadeC(c,.28);g.lineWidth=Math.max(1,w*.32);g.beginPath();g.moveTo(A[0]-w*.22,A[1]-w*.12);g.lineTo(B[0]-w*.22,B[1]-w*.12);g.stroke();g.strokeStyle=shadeC(c,-.32);g.lineWidth=Math.max(1,w*.25);g.beginPath();g.moveTo(A[0]+w*.3,A[1]+w*.1);g.lineTo(B[0]+w*.3,B[1]+w*.1);g.stroke()}}
function h2ball(P0,r,col,W){g.beginPath();g.arc(P0[0],P0[1],r,0,7);g.fillStyle=W||col;g.fill();g.strokeStyle=OL;g.lineWidth=2;g.stroke();if(!W){g.fillStyle=shadeC(col,.35);g.beginPath();g.arc(P0[0]-r*.35,P0[1]-r*.35,r*.35,0,7);g.fill()}}
/* ---------- detaljerade vapen, axelskydd och horn som följer huvudets vridning ---------- */
function h2met(len,w,base,W){if(W)return W;const q=g.createLinearGradient(0,-w,0,w);q.addColorStop(0,shadeC(base,.55));q.addColorStop(.45,base);q.addColorStop(.55,shadeC(base,-.25));q.addColorStop(1,shadeC(base,-.5));return q}
function h2gem(x,y,r,c,W){g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.8,y);g.lineTo(x,y+r);g.lineTo(x-r*.8,y);g.closePath();g.fillStyle=W||c;g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke();if(!W){g.fillStyle='#ffffffcc';g.fillRect(x-r*.35,y-r*.55,r*.35,r*.35)}}
function h2weapon(wb,wr,lk,tm,c,W,bowDraw=0){const rc=wr>=2?RAR[wr].c:null,metal=rc&&wr>=4?shadeC(rc,.45):'#c8d2dc',gold='#d9a441',wood='#6a3a1c',gem=rc||'#5ab0ff',leg=wr>=4,fxc=lk&&lk.wf&&typeof FXC!=='undefined'&&FXC[lk.wf]?FXC[lk.wf][0]:null;
 const glow=(x0,x1,col)=>{if(W||(!leg&&!fxc))return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35+.2*Math.sin(tm*5);g.strokeStyle=col;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x0,0);g.lineTo(x1,0);g.stroke();g.restore()};
 const grip=(a,b,w)=>{cbRR(a,-w/2,b-a,w,w/2);cbF(W||wood,1.4);if(!W){g.strokeStyle='#2a1408';g.lineWidth=.8;for(let x=a+1.5;x<b;x+=2.2){g.beginPath();g.moveTo(x,-w/2);g.lineTo(x+1.4,w/2);g.stroke()}}};
 if(lk&&lk.wf==='storm'&&wb==='Svärd'){h2storm(tm,W);cbDesignOrn(lkDesign(lk,'vapen',wb,wr),13,0,.58,wr>=1?RAR[wr].c:'#e2b04d',W);return}
 if(wb==='Svärd'||wb==='Glaiv'&&false){grip(-7,2,3.4);g.beginPath();g.arc(-8,0,2.4,0,7);cbF(W||gold,1.2);
  cbRR(1,-5.5,3,11,1.2);cbF(W||gold,1.3);if(rc)h2gem(2.5,0,1.8,gem,W);
  g.beginPath();g.moveTo(4,-2.8);g.lineTo(30,-2.2);g.lineTo(35,0);g.lineTo(30,2.2);g.lineTo(4,2.8);g.closePath();g.fillStyle=h2met(30,3,metal,W);g.fill();g.strokeStyle=OL;g.lineWidth=1.5;g.stroke();
  if(!W){g.strokeStyle='rgba(60,70,90,.55)';g.lineWidth=.9;g.beginPath();g.moveTo(6,0);g.lineTo(27,0);g.stroke()}glow(4,34,fxc||rc)}
 else if(wb==='Yxa'){grip(-8,26,3.4);cbRR(20,-2.6,6,5.2,1);cbF(W||'#5a5a62',1.2);
  for(const s of [-1,1]){g.beginPath();g.moveTo(21,s*2.4);g.quadraticCurveTo(24,s*8,20,s*13);g.quadraticCurveTo(30,s*10,31,s*2.4);g.closePath();g.fillStyle=h2met(10,10,metal,W);g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();if(!W){g.strokeStyle='#ffffffaa';g.lineWidth=1;g.beginPath();g.moveTo(21,s*12);g.quadraticCurveTo(25,s*8,22.5,s*3);g.stroke()}}
  g.beginPath();g.moveTo(26,-1.5);g.lineTo(31,0);g.lineTo(26,1.5);g.fillStyle=W||metal;g.fill();if(rc)h2gem(23,0,1.7,gem,W);glow(18,31,fxc||rc)}
 else if(wb==='Klubba'){grip(-6,18,3.6);g.beginPath();g.arc(-7,0,2.2,0,7);cbF(W||gold,1);
  g.beginPath();g.ellipse(23,0,7,6,0,0,7);g.fillStyle=h2met(7,6,metal,W);g.fill();g.strokeStyle=OL;g.lineWidth=1.5;g.stroke();
  for(let i=0;i<6;i++){const a=i/6*6.28;g.beginPath();g.moveTo(23+Math.cos(a)*5.5,Math.sin(a)*4.8);g.lineTo(23+Math.cos(a)*10,Math.sin(a)*8.6);g.lineTo(23+Math.cos(a+.35)*5.5,Math.sin(a+.35)*4.8);g.closePath();g.fillStyle=W||shadeC(metal,-.1);g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke()}
  if(rc)h2gem(23,0,2.2,gem,W);glow(17,29,fxc||rc)}
 else if(wb==='Dolk'){grip(-5,2,3);cbRR(1.5,-3.6,2,7.2,1);cbF(W||gold,1.1);g.beginPath();g.moveTo(3.5,-2.2);g.quadraticCurveTo(12,-3.4,18,-.4);g.lineTo(18,.4);g.quadraticCurveTo(12,1.4,3.5,2.2);g.closePath();g.fillStyle=h2met(15,2.5,metal,W);g.fill();g.strokeStyle=OL;g.lineWidth=1.3;g.stroke();if(rc)h2gem(2.5,0,1.3,gem,W);glow(4,18,fxc||rc)}
 else if(wb==='Glaiv'){g.scale(.68,.68);grip(-6,6,3.2);for(const s of [-1,1]){g.beginPath();g.moveTo(4,s*1.5);g.quadraticCurveTo(14,s*4,24,s*14);g.quadraticCurveTo(18,s*5,26,s*1);g.lineTo(6,s*.5);g.closePath();g.fillStyle=h2met(20,10,metal,W);g.fill();g.strokeStyle=OL;g.lineWidth=1.3;g.stroke()}
  g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(-14,-6,-18,-12);g.quadraticCurveTo(-12,-3,-9,1);g.closePath();g.fillStyle=W||metal;g.fill();g.strokeStyle=OL;g.stroke();if(rc)h2gem(4,0,1.8,gem,W);glow(4,24,fxc||rc||'#7dff4a')}
 else if(wb==='Stav'){g.lineCap='round';g.strokeStyle=OL;g.lineWidth=5.2;g.beginPath();g.moveTo(-16,0);g.quadraticCurveTo(8,1.5,30,-1);g.stroke();g.strokeStyle=W||wood;g.lineWidth=3;g.stroke();
  if(!W){g.strokeStyle='#3a1e0c';g.lineWidth=.9;for(const x of [-10,0,10,20]){g.beginPath();g.moveTo(x,-1.5);g.lineTo(x+2,1.5);g.stroke()}}
  g.strokeStyle=W||gold;g.lineWidth=1.6;for(const s of [-1,1]){g.beginPath();g.moveTo(27,s*.8);g.quadraticCurveTo(33,s*6,36,s*1.5);g.stroke()}
  const oc=fxc||rc||'#8fd0ff';if(!W){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.25*Math.sin(tm*4);g.drawImage(spr(oc),23,-11,24,22);g.restore()}g.beginPath();g.arc(35,0,3.6,0,7);g.fillStyle=W||oc;g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke();if(!W){g.fillStyle='#fff';g.beginPath();g.arc(34,-1.2,1.1,0,7);g.fill()}}
 else if(wb==='Båge'){g.scale(1.3,1.3);g.lineCap='round';g.strokeStyle=OL;g.lineWidth=4.6;g.beginPath();g.moveTo(-18,5);g.quadraticCurveTo(-15,-6,-6,-3);g.quadraticCurveTo(0,-7,6,-3);g.quadraticCurveTo(15,-6,18,5);g.stroke();g.strokeStyle=W||(rc?shadeC(rc,-.2):'#7a3f1e');g.lineWidth=2.6;g.stroke();
  if(!W){g.strokeStyle=gold;g.lineWidth=1.2;g.beginPath();g.moveTo(-3,-2.6);g.lineTo(3,-2.6);g.stroke()}g.strokeStyle='#f3ead8';g.lineWidth=.8;g.beginPath();g.moveTo(-18,4);g.lineTo(0,4+10*bowDraw);g.lineTo(18,4);g.stroke();
  if(bowDraw>.05){g.strokeStyle='#c9b48a';g.beginPath();g.moveTo(0,4+10*bowDraw);g.lineTo(0,-14);g.stroke();g.beginPath();g.moveTo(-2,-11);g.lineTo(0,-16);g.lineTo(2,-11);cbF(metal,.8)}
  if(rc)h2gem(0,-3,1.5,gem,W)}
 else{cbWeapon(wb,wr,lk,tm,c);return}
 /* 20 vapendesigner buren: samma ornament som ikonen (itemikoner.js) */
 {const an={'Svärd':[13,0,.58],'Yxa':[24,0,.58],'Klubba':[23,0,.58],'Dolk':[9,0,.5],
   'Glaiv':[15,0,.85],'Stav':[35,0,.58],'Båge':[0,-4,.45]}[wb];
  if(an)cbDesignOrn(lkDesign(lk,'vapen',wb,wr),an[0],an[1],an[2],wr>=1?RAR[wr].c:'#e2b04d',W)}}
/* 20 designornament (axlar/sköld/rustning) — samma teman som hjälmen.
   Ritas i en ~22×22-ruta centrerad i (x,y), s=skala, col=rarity-accent. */
function cbDesignOrn(des,x,y,s,col,W){
 if(des==null||des<0)return;const A=W||col||'#e2b04d',B=W||'#efe3c4',OL2='#140b06';
 const P=(pts,f)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=f||A;g.fill();g.strokeStyle=OL2;g.lineWidth=1.1;g.lineJoin='round';g.stroke()};
 const C=(cx,cy,r,f)=>{g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle=f||A;g.fill();g.strokeStyle=OL2;g.lineWidth=1;g.stroke()};
 const L=(x1,y1,x2,y2,c,w)=>{g.strokeStyle=c||A;g.lineWidth=w||1.8;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
 g.save();g.translate(x,y);g.scale(s,s);
 if(des===0){P([[0,-7],[5,0],[0,7],[-5,0]]);C(0,0,1.8,B)}
 else if(des===1){for(const sg of[-1,1])P([[sg*3,5],[sg*11,-3],[sg*12,-10],[sg*6,-1],[sg*2,-2]],B)}
 else if(des===2){for(const sg of[-1,1])for(let i=0;i<3;i++)P([[sg*2,6-i*3],[sg*(12-i*2),-6-i*3],[sg*(10-i*2),2-i*2],[sg*3,8-i*3]],i%2?B:A)}
 else if(des===3){for(let i=-2;i<=2;i++)P([[i*4.4-2,4],[i*4.4,-5-Math.abs(i)*-1.6-2],[i*4.4+2,4]],W||'#f2b04a');g.fillStyle=W||'#f2b04a';g.fillRect(-10,3,20,3.4);C(0,4.6,1.9,W||'#ff3b5a')}
 else if(des===4){for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.34;P([[Math.cos(a)*3,6],[Math.cos(a)*13,6+Math.sin(a)*13],[Math.cos(a+.2)*3,6]],i%2?A:W||'#c22a3a')}}
 else if(des===5){P([[-9,-5],[9,-5],[7,7],[0,10],[-7,7]],W||'#9aa4ae');for(const yy of[-1,3])for(const xx of[-5,0,5])L(xx-1.8,yy,xx+1.8,yy,OL2,2)}
 else if(des===6){P([[-2.6,7],[0,-13],[2.6,7]]);C(0,7,3.2,B)}
 else if(des===7){P([[6,-9],[1,-3],[1,4],[6,9],[-3,7],[-8,0],[-3,-7]],W||'#f2d04a');C(7,-9,2.4)}
 else if(des===8){for(let i=0;i<9;i++){const a=i/9*Math.PI*2;P([[Math.cos(a)*5,Math.sin(a)*5],[Math.cos(a)*12,Math.sin(a)*12],[Math.cos(a+.35)*5,Math.sin(a+.35)*5]],W||'#ffd34d')}C(0,0,5,W||'#ff8a1e')}
 else if(des===9){for(let ry=0;ry<3;ry++)for(let rx=0;rx<4;rx++){g.beginPath();g.arc(-8+rx*5.4+(ry%2)*2.7,-6+ry*6,3.6,0,Math.PI);g.fillStyle=W||(ry%2?'#4a7a55':'#355e40');g.fill();g.strokeStyle=OL2;g.lineWidth=.9;g.stroke()}P([[-2,-6],[0,-13],[2,-6]],W||'#3fd07a')}
 else if(des===10){C(0,-2,7,B);g.fillStyle=B;g.fillRect(-3.4,3,6.8,4.4);C(-2.8,-2.6,1.9,OL2);C(2.8,-2.6,1.9,OL2);for(const xx of[-1.6,1.6])L(xx,3.4,xx,7,OL2,1.1)}
 else if(des===11){for(const [dx,h,w] of[[-7,11,3.4],[0,15,4.2],[7,11,3.4]])P([[dx-w,7],[dx,7-h],[dx+w,7]],W||'#9fe8ff')}
 else if(des===12){for(const sg of[-1,1])for(let i=0;i<3;i++)P([[sg*2,7],[sg*(8+i*3),-8-i*3],[sg*5,8]],[W||'#3fd07a',W||'#38bdf8',W||'#ffd34d'][i])}
 else if(des===13){for(let i=0;i<5;i++){const xx=-8+i*4;L(xx,-6,xx,4,W||'#c8c8c8',1.7);C(xx,6.4,1.9,W||'#9aa0a6')}g.fillStyle=A;g.fillRect(-10,-8.6,20,2.8)}
 else if(des===14){g.fillStyle=W||'#241a2e';g.fillRect(-10,-5,20,10);g.strokeStyle=A;g.lineWidth=1.2;g.strokeRect(-10,-5,20,10);g.fillStyle=A;g.font='800 8px sans-serif';g.textAlign='center';g.fillText('ᚱᚦᚨᛋ',0,3)}
 else if(des===15){g.beginPath();g.ellipse(0,0,10,5.8,0,0,7);g.fillStyle=W||'#f3ead8';g.fill();g.strokeStyle=OL2;g.lineWidth=1.2;g.stroke();C(0,0,3.6);C(0,0,1.6,OL2)}
 else if(des===16){P([[0,-12],[5,-2],[7,4],[3,9],[-3,9],[-7,4],[-4,-3]],W||'#ff8a2e');P([[0,-3],[2.6,2],[1.6,8],[-1.6,8],[-2.6,2]],W||'#ffd34d')}
 else if(des===17){for(let i=0;i<6;i++){const a=i*Math.PI/3;L(0,0,Math.cos(a)*10,Math.sin(a)*10,W||'#dff2ff',1.9);L(Math.cos(a)*6,Math.sin(a)*6,Math.cos(a+.5)*8.6,Math.sin(a+.5)*8.6,W||'#dff2ff',1.2)}C(0,0,2,B)}
 else if(des===18){g.strokeStyle=W||'#3f9f5f';g.lineWidth=4.4;g.lineCap='round';g.beginPath();g.moveTo(0,9);g.quadraticCurveTo(-7,1,0,-3);g.quadraticCurveTo(7,-7,1,-10);g.stroke();P([[-4,-13],[7,-13],[4,-6],[-1,-6]],W||'#f2b04a');C(0,-10,1.1,OL2);C(4,-10,1.1,OL2)}
 else if(des===19){const pts=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?4.6:11;pts.push([Math.cos(a)*r,Math.sin(a)*r])}P(pts,W||'#ffd34d')}
 g.restore()}
function lkDesign(lk,slot,base,rare){const v=slot==='axlar'?lk.xv:slot==='rustning'?lk.av:slot==='vapen'?lk.wv:slot==='handskar'?lk.hdv:slot==='stovlar'?lk.bv:slot==='dolk2'?lk.d2v:lk.sv;
 if(v!=null)return v;return typeof designOf==='function'?designOf(slot,'',base,rare):0}
function h2pauld(t,col,x,y,kx,W,tm,big,des){g.save();g.translate(x,y);const s=(big?1.02:.82),sq=Math.max(.55,Math.abs(kx));g.scale(s*sq,s);
 if(t==='Skallaxlar'){g.beginPath();g.ellipse(0,-1,7,6.4,0,0,7);g.fillStyle=W||'#e8e1cf';g.fill();g.strokeStyle=OL;g.lineWidth=1.6;g.stroke();if(!W){g.fillStyle='#1a1010';g.beginPath();g.ellipse(-2.6,-1.5,1.7,2,0,0,7);g.ellipse(2.6,-1.5,1.7,2,0,0,7);g.fill();g.fillRect(-.6,1,1.2,1.6);g.fillStyle='#e8e1cf';for(let i=-2;i<=2;i++)g.fillRect(i*1.4-.5,3.4,1,1.8);g.fillStyle='#ff3a2a';g.globalAlpha=.6+.3*Math.sin(tm*4);g.beginPath();g.arc(-2.6,-1.5,.7,0,7);g.arc(2.6,-1.5,.7,0,7);g.fill();g.globalAlpha=1}}
 else if(t==='Kristallaxlar'){for(const [ox,h,w] of [[-4,12,3.4],[0,16,4],[4,11,3.4]]){g.beginPath();g.moveTo(ox-w,0);g.lineTo(ox,-h);g.lineTo(ox+w,0);g.closePath();g.fillStyle=W||col;g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke();if(!W){g.fillStyle='#ffffff88';g.beginPath();g.moveTo(ox-w*.5,-1);g.lineTo(ox,-h+2);g.lineTo(ox,-1);g.fill()}}
  if(!W){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.4+.2*Math.sin(tm*3);g.drawImage(spr(col),-14,-22,28,26);g.restore()}cbRR(-8,-1.5,16,4,2);cbF(W||'#3a3a48',1.2)}
 else if(t==='Pälskrage'){for(let i=-3;i<=3;i++){g.beginPath();g.ellipse(i*2.4,-1+Math.abs(i)*.6,3,4.2,i*.2,0,7);g.fillStyle=W||(i%2?'#8a6a4a':'#a8845a');g.fill()}g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.ellipse(0,0,9,5,0,Math.PI,0);g.stroke()}
 else{// plåtaxlar i lager
  for(let i=2;i>=0;i--){g.beginPath();g.ellipse(0,i*2.6,8.4-i*.6,6.4-i*.8,0,Math.PI,0);g.closePath();g.fillStyle=W||h2met(8,6,shadeC(col,-.08*i),W);g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke()}
  if(!W){g.strokeStyle=shadeC(col,.5);g.lineWidth=1;g.beginPath();g.ellipse(0,0,7.2,5.2,0,Math.PI+.3,-.3);g.stroke();g.fillStyle=shadeC(col,-.5);for(const xx of [-5.5,0,5.5]){g.beginPath();g.arc(xx,xx?-1.5:-4.6,.8,0,7);g.fill()}}
  if(big){g.beginPath();g.moveTo(-1.8,-5.6);g.lineTo(0,-13);g.lineTo(1.8,-5.6);g.closePath();g.fillStyle=W||shadeC(col,.3);g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}}
 if(des!=null&&des>0)cbDesignOrn(des,0,-4.5,.82,col,W);
 g.restore()}
function h2horns(k,psi,pass,W){const R=9.6;g.lineCap='round';
 for(const sx of [-1,1]){const lon=sx*(k===1?.42:k===2?1.25:.62),v=lon+psi,z=Math.cos(v);if((z>=0?1:-1)!==pass)continue;const bx=R*.92*Math.sin(v),kx=Math.sin(v+sx*.9),o=kx<0?-1:1,ka=Math.max(.35,Math.abs(kx));
  g.save();g.translate(bx,0);g.globalAlpha*=z<0?.95:1;
  if(k===1){g.beginPath();g.moveTo(-1.6*ka,-9.5);g.lineTo(o*1.8*ka,-16);g.lineTo(1.6*ka,-9.5);g.closePath();g.fillStyle=W||'#e8dcc8';g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke()}
  else if(k===2){g.beginPath();g.arc(o*1.5,-6,4.2,Math.PI*1.1,Math.PI*2.6);g.strokeStyle=OL;g.lineWidth=4.4;g.stroke();g.strokeStyle=W||'#c9b48a';g.lineWidth=2.8;g.stroke();if(!W){g.strokeStyle='#8a7450';g.lineWidth=.8;for(let a=0;a<5;a++){const an=Math.PI*1.2+a*.45;g.beginPath();g.moveTo(o*1.5+Math.cos(an)*3,-6+Math.sin(an)*3);g.lineTo(o*1.5+Math.cos(an)*5.4,-6+Math.sin(an)*5.4);g.stroke()}}}
  else{g.beginPath();g.moveTo(-1.8,-9);g.quadraticCurveTo(o*7*ka,-16,o*4.6*ka,-27);g.quadraticCurveTo(o*3.6*ka,-17,1.8,-8.5);g.closePath();g.fillStyle=W||'#2a1214';g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();if(!W){g.fillStyle='#b3122a';g.beginPath();g.moveTo(o*5*ka,-22);g.lineTo(o*4.6*ka,-27);g.lineTo(o*3.8*ka,-22);g.fill()}}
  g.restore()}}

/* ---------- egna raidset per klass (legendariska seten): pampiga axelskydd, emblem och glödande kanter ---------- */
const TIER={
 krigare:{n:'Järnvargens',a:'#3a3236',t:'#c8752e',h:'#2a2226',g:'#ff6a1e',k:'plate',pd:'blade',em:'axe'},
 paladin:{n:'Gryningsväktarens',a:'#e8e2d0',t:'#e0b440',h:'#c9c2ae',g:'#ffe08a',k:'plate',pd:'sun',em:'sun',gem:'#5ab0ff'},
 rogue:{n:'Midnattsvävarens',a:'#1e2236',t:'#b8c4d8',h:'#141828',g:'#8fa8ff',k:'leather',pd:'hook',em:'moon'},
 dh:{n:'Ödesjägarens',a:'#22262a',t:'#3ad8c0',h:'#16181a',g:'#3affd8',k:'leather',pd:'horn',em:'rune'},
 jagare:{n:'Vildmarkens',a:'#2e4a32',t:'#c08a4a',h:'#1e3020',g:'#9ae06a',k:'chain',pd:'antler',em:'chev'},
 magiker:{n:'Stjärnvävarens',a:'#3a2a6a',t:'#d8e0ff',h:'#24184a',g:'#9fc8ff',k:'robe',pd:'shard',em:'star'},
 warlock:{n:'Askpaktens',a:'#3a1014',t:'#f0a030',h:'#200a0c',g:'#ff8a1e',k:'robe',pd:'ridge',em:'tri'},
 druid:{n:'Lundvaktarens',a:'#5a3e22',t:'#8ad04a',h:'#3a2814',g:'#b8ff6a',k:'leather',pd:'leaf',em:'leaf'},
 prast:{n:'Ljusbärarens',a:'#f0eee8',t:'#d8b44a',h:'#d0ccc0',g:'#fff2a8',k:'robe',pd:'halo',em:'cross'}};
function h2tierPauld(T2,x,y,sd,W,tm){const st=T2.pd,o=sd,c=W||T2.a,t=W||T2.t,gw=T2.g;g.save();g.translate(x,y);
 const dome=(r)=>{g.beginPath();g.ellipse(0,0,r,r*.78,0,Math.PI,0);g.closePath();const q=W||(()=>{const gr=g.createLinearGradient(-r,-r,r,0);gr.addColorStop(0,shadeC(T2.a,.45));gr.addColorStop(.5,T2.a);gr.addColorStop(1,shadeC(T2.a,-.4));return gr})();g.fillStyle=q;g.fill();g.strokeStyle=OL;g.lineWidth=1.5;g.stroke();g.strokeStyle=t;g.lineWidth=1.4;g.beginPath();g.ellipse(0,0,r-1.4,r*.78-1.2,0,Math.PI+.2,-.2);g.stroke()};
 const glowAt=(gx,gy,r)=>{if(W)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.55+.25*Math.sin(tm*3+x);g.drawImage(spr(gw),gx-r,gy-r,r*2,r*2);g.restore()};
 const gem=(gx,gy,r,col)=>{g.beginPath();g.arc(gx,gy,r,0,7);g.fillStyle=W||col;g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke();if(!W){g.fillStyle='#ffffffcc';g.beginPath();g.arc(gx-r*.35,gy-r*.35,r*.35,0,7);g.fill()}};
 if(st==='blade'){for(const [a,l] of [[-.5,13],[-.15,16],[.25,12]]){const ang=-Math.PI/2+o*(.55+a);g.beginPath();g.moveTo(Math.cos(ang-.25)*5,Math.sin(ang-.25)*5-1);g.lineTo(Math.cos(ang)*l,Math.sin(ang)*l-1);g.lineTo(Math.cos(ang+.25)*5,Math.sin(ang+.25)*5-1);g.closePath();g.fillStyle=W||shadeC(T2.a,.25);g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke()}dome(8.6);gem(0,-2.5,1.8,gw);glowAt(0,-3,10)}
 else if(st==='sun'){if(!W){g.save();for(let i=0;i<9;i++){const a=-Math.PI+i/8*Math.PI;g.beginPath();g.moveTo(Math.cos(a-.12)*7,Math.sin(a-.12)*6);g.lineTo(Math.cos(a)*14,Math.sin(a)*12);g.lineTo(Math.cos(a+.12)*7,Math.sin(a+.12)*6);g.closePath();g.fillStyle=T2.t;g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke()}g.restore()}dome(8.6);gem(0,-3,2.2,T2.gem||'#5ab0ff');glowAt(0,-6,14)}
 else if(st==='hook'){for(let i=2;i>=0;i--){g.beginPath();g.ellipse(o*i*.8,i*2.2,8-i*.7,5.6-i*.6,0,Math.PI,0);g.closePath();g.fillStyle=W||shadeC(T2.a,.08*(2-i));g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke()}g.strokeStyle=t;g.lineWidth=2;g.beginPath();g.moveTo(o*6,-3);g.quadraticCurveTo(o*12,-2,o*11,5);g.stroke();g.lineWidth=1;g.beginPath();g.ellipse(0,0,6.6,4.8,0,Math.PI+.3,-.3);g.stroke()}
 else if(st==='horn'){g.beginPath();g.moveTo(o*2,-4);g.quadraticCurveTo(o*14,-8,o*11,-22);g.quadraticCurveTo(o*9,-11,o*-1,-2);g.closePath();g.fillStyle=W||'#2a2224';g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke();if(!W){g.strokeStyle=T2.t;g.lineWidth=1;g.beginPath();g.moveTo(o*4,-5);g.quadraticCurveTo(o*12,-9,o*10.5,-19);g.stroke()}dome(8);glowAt(o*10,-18,8)}
 else if(st==='antler'){g.strokeStyle=OL;g.lineWidth=3.6;g.lineCap='round';const br=()=>{g.beginPath();g.moveTo(o*2,-4);g.lineTo(o*7,-14);g.lineTo(o*6,-21);g.moveTo(o*7,-14);g.lineTo(o*13,-17);g.moveTo(o*5,-10);g.lineTo(o*1,-15);g.stroke()};br();g.strokeStyle=W||'#d8c4a0';g.lineWidth=2;br();dome(8.4);gem(0,-2.5,1.6,T2.t)}
 else if(st==='shard'){dome(7.8);if(!W){const b2=Math.sin(tm*2.4+x)*2;for(const [ox,h,w] of [[-4,9,2.4],[1,13,3],[6,8,2.2]]){g.save();g.translate(o*ox,-10+b2-(ox===1?2:0));g.beginPath();g.moveTo(-w,0);g.lineTo(0,-h);g.lineTo(w,0);g.lineTo(0,h*.35);g.closePath();g.fillStyle=T2.g;g.globalAlpha=.9;g.fill();g.globalAlpha=1;g.strokeStyle=OL;g.lineWidth=.9;g.stroke();g.restore()}glowAt(o*1,-14,12)}}
 else if(st==='ridge'){for(let i=0;i<4;i++){const xx=o*(-3+i*3),hh=6+i*2.4;g.beginPath();g.moveTo(xx-2,-3);g.lineTo(xx+o*1.5,-3-hh);g.lineTo(xx+2,-3);g.closePath();g.fillStyle=W||'#e8dcc8';g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke()}dome(8.2);gem(0,-2.5,2,T2.t);glowAt(0,-3,10)}
 else if(st==='leaf'){dome(8.2);if(!W)for(let i=0;i<4;i++){const a=-Math.PI/2+o*(-.3+i*.35);g.save();g.rotate(a+Math.PI/2);g.translate(0,-11);g.beginPath();g.ellipse(0,0,2.6,6,0,0,7);g.fillStyle=i%2?T2.t:shadeC(T2.t,-.25);g.fill();g.strokeStyle=OL;g.lineWidth=.9;g.stroke();g.restore()}gem(0,-2.5,1.6,'#e8d040')}
 else{dome(8);if(!W){const b2=Math.sin(tm*2+x)*1.5;g.save();g.globalCompositeOperation='lighter';g.strokeStyle=T2.g;g.globalAlpha=.85;g.lineWidth=2;g.beginPath();g.ellipse(0,-12+b2,7,2.4,0,0,7);g.stroke();g.restore()}gem(0,-2.5,1.8,T2.t)}
 g.restore()}
function h2emblem(T2,x,y,b,W,tm){if(W||b<.15)return;g.save();g.translate(x,y);g.scale(Math.max(.35,b),1);const c=T2.t;g.fillStyle=c;g.strokeStyle=OL;g.lineWidth=1;const e=T2.em;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.4+.2*Math.sin(tm*2.5);g.drawImage(spr(T2.g),-9,-9,18,18);g.restore();
 g.beginPath();
 if(e==='axe'){g.moveTo(-4,-4);g.lineTo(4,4);g.moveTo(4,-4);g.lineTo(-4,4);g.strokeStyle=c;g.lineWidth=2;g.stroke();g.fillRect(-5,-5,3,3);g.fillRect(2,-5,3,3)}
 else if(e==='sun'){g.arc(0,0,2.6,0,7);g.fill();g.strokeStyle=c;g.lineWidth=1.2;for(let i=0;i<8;i++){const a=i/8*6.28;g.moveTo(Math.cos(a)*3.8,Math.sin(a)*3.8);g.lineTo(Math.cos(a)*6,Math.sin(a)*6)}g.stroke()}
 else if(e==='moon'){g.arc(0,0,4.5,.6,Math.PI*2-.6);g.arc(2,0,3.4,Math.PI*2-.8,.8,true);g.closePath();g.fill();g.stroke()}
 else if(e==='rune'){g.moveTo(0,-5.5);g.lineTo(3.6,0);g.lineTo(0,5.5);g.lineTo(-3.6,0);g.closePath();g.fill();g.stroke();g.fillStyle='#0a1a18';g.fillRect(-.7,-2.5,1.4,5)}
 else if(e==='chev'){g.moveTo(-5,-1);g.lineTo(0,-5);g.lineTo(5,-1);g.lineTo(5,2);g.lineTo(0,-2);g.lineTo(-5,2);g.closePath();g.fill();g.stroke()}
 else if(e==='star'){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.2:5.4;i?g.lineTo(Math.cos(a)*r,Math.sin(a)*r):g.moveTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.stroke()}
 else if(e==='tri'){g.moveTo(0,-5);g.lineTo(4.6,3.5);g.lineTo(-4.6,3.5);g.closePath();g.strokeStyle=c;g.lineWidth=1.6;g.stroke();g.beginPath();g.arc(0,.8,1.4,0,7);g.fill()}
 else if(e==='leaf'){g.ellipse(0,0,2.8,5.4,0,0,7);g.fill();g.stroke();g.strokeStyle=OL;g.beginPath();g.moveTo(0,-4.5);g.lineTo(0,4.5);g.stroke()}
 else{g.moveTo(0,-6);g.lineTo(1.4,-1.4);g.lineTo(6,0);g.lineTo(1.4,1.4);g.lineTo(0,6);g.lineTo(-1.4,1.4);g.lineTo(-6,0);g.lineTo(-1.4,-1.4);g.closePath();g.fill();g.stroke()}
 g.restore()}

try{if(typeof LSET!=='undefined')for(const c in TIER)LSET[c]=TIER[c].n}catch(e){}
function drawHero2Old(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 // mjuk vridning: figuren svänger runt i stället för att hoppa, och en helomvändning går via framsidan
 if(ref&&!dead){if(ref._sf==null||!(tm-(ref._sft||0)<1)){ref._sf=f}else{const dt=Math.max(0,Math.min(.1,tm-ref._sft));let d=Math.atan2(Math.sin(f-ref._sf),Math.cos(f-ref._sf));
  if(Math.abs(d)>2.6){const m1=ref._sf+Math.abs(d)/2,m2=ref._sf-Math.abs(d)/2,c1=Math.cos(m1-Math.PI/2),c2=Math.cos(m2-Math.PI/2);d=(c1>=c2?1:-1)*Math.abs(d)}
  ref._sf+=d*Math.min(1,dt*(sw>0?26:13));if(Math.abs(d)<.01)ref._sf=f}ref._sft=tm;f=ref._sf}
 const c=CL[cls]||CL.krigare,rc=RC[race]||(typeof MRC!=='undefined'&&MRC[race])||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1,mon=lk.mon||'',LW=mon==='skel'?.55:1;
 g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.au&&!dead)drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);const swSh=!!lk.sw&&!lk.mo&&!dead;g.fillStyle='rgba(0,0,0,'+(fly?.25:swSh?.16:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo?26:swSh?20:15,5,0,0,7);g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){g.scale(1.3,1.3);drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 let mv=false;if(ref){if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=tm}mv=tm-(ref._mvt||-9)<.12}
 const em=lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.18);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);
 const mounted=!!(lk.mo&&!dead),GX=!dead&&!mounted&&lk.gx?lk.gx:'',sit=(em==='sitt'||GX==='herb')&&!mounted,gph=GX==='mine'?(tm/.65)%1:0;
 let tw=Math.PI/2-f;tw=Math.atan2(Math.sin(tw),Math.cos(tw));let mFront=null,mT=null;
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else{mFront=drawMount3(lk.mo,tw,wk,tm,mv,ref);mT=g.getTransform?g.getTransform():null}g.translate(0,ELEM(lk.mo)?14:-8)}
 if(rc.sh)g.scale(rc.sh>1?1.03:1.06,rc.sh);
 let psi=tw;if(em==='vinka'||em==='jubla'||em==='buga'||em==='salut')psi=Math.max(-.6,Math.min(.6,psi));
 const sT=Math.sin(psi),sP=Math.abs(sT),cP=Math.cos(psi),back=cP<-.35,ks=Math.max(-1,Math.min(1,sT*3));
 const bb=ap[5]|0;g.scale((bb===1?.9:bb===2?1.12:1)*(fem?.94:1)*H2S*H2K,(bb===1?1.03:1)*H2S*H2K);
 const TR=lk.set==='l'&&!mon&&typeof TIER!=='undefined'?TIER[cls]:null,so=TR?{a:TR.a,t:TR.t,h:TR.h}:lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const run=mv&&!mounted&&!sit&&!lk.sk&&!(sw>0)&&!(spin>0)&&!em&&!dead,ph=wk;
 const RL=lk.rl!=null&&!mounted?Math.min(1,lk.rl):null,RE=RL!=null?Math.sin(RL*Math.PI):0,SK=!!lk.sk&&!mounted&&!dead;
 if(RE>.05){const fx2=sT,fy2=cP*.45;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const yy=-60+i*10,len=22+RE*34+(i%2)*10;g.strokeStyle='rgba(255,236,200,'+(.22*RE)+')';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(-fx2*10,yy-fy2*10);g.lineTo(-fx2*(10+len),yy-fy2*(10+len));g.stroke()}g.restore()}
 if(SK){g.translate(0,3);g.rotate(-.22*L);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,236,200,.25)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-L*10,-8-i*6);g.lineTo(-L*(34+i*6),-6-i*6);g.stroke()}g.restore()}
 const bob=run?-Math.abs(Math.sin(ph))*2.2:Math.sin(tm*2.2)*.6;g.translate(0,bob);
 /* rullning = framåtvolt runt figurens mittpunkt (inte en glidning): hela kroppen roterar 360° framåt,
    hoppar upp lite och dras ihop mitt i volten. Efterbilderna är borttagna – de hör till glidning, inte volt.
    L = rörelseriktning på skärmen, så volten alltid går framåt. */
 if(RL!=null){const lift=RE*12;g.translate(0,-48-lift);g.rotate(L*RL*Math.PI*2);g.scale(.88,.88);g.translate(0,48)}
 if(em==='buga')g.rotate(L*.35);if(spin>0)g.scale(Math.cos(spin*28),1);
 // stridsställning: vapentyp, växlande hugg och utfall
 const wkind=staff?'staff':ranged?'bow':(wb==='Dolk'||wb==='Glaiv')?'quick':'melee';
 if(ref){if(sw>0){if(!ref._swOn){ref._swOn=1;ref._alt=((ref._alt|0)+1)%2}ref._la=tm}else ref._swOn=0}
 const alt=ref?(ref._alt|0):0,cbt=!!ref&&!run&&!mounted&&!sit&&!em&&!GX&&!mon&&!dead&&!SK&&tm-(ref._la||-9)<3.5;
 const ST=mounted||sit||run||GX||SK?0:att?Math.max(.55,p<.35?p/.35:1-(p-.35)*.6):cbt?.5:0;
 let tq=-1;if(lk.tau&&ref&&!dead&&!mounted){if(ref._tauS==null||tm-ref._tauS>1.4||tm<ref._tauS)ref._tauS=tm;tq=Math.min(1,(tm-ref._tauS)/1.1)}else if(ref)ref._tauS=null;
  let pk='',pq=-1;{const PD={gs:.5,kon:.8,hl:1.3,hj:.45};if(lk.pa&&PD[lk.pa]&&ref&&!dead&&!mounted){if(ref._paK!==lk.pa||ref._paS==null||tm<ref._paS){ref._paK=lk.pa;ref._paS=tm}pk=lk.pa;pq=Math.min(1,(tm-ref._paS)/PD[pk])}else if(ref){ref._paK=null;ref._paS=null}}
  const spell=ref&&!dead&&!mounted&&!mon&&lk.sm?.[0]===cls?SpellMotion.sample(ref,lk.sm,tm):null;
  if(spell){
   SpellMotion.canvas(g,spell,psi,14,SETG.lowfx);
   g.translate(sT*spell.motion.lean*spell.weight*11,-spell.weight*(spell.motion.pose==='rise'?4:1));
   g.rotate(sT*spell.motion.yaw*spell.weight*.16);
  }
  const pb=!!lk.pb&&!dead&&!mounted;if(pb){g.translate(0,1);g.scale(1,.92)}
  const idleUp=!run&&!mounted&&!sit&&!GX&&!SK&&!em&&!dead&&!att&&!cbt&&!mon;
  if(ST>0){g.translate(sT*3.2*ST,2*ST);g.rotate(sT*.1*ST*(wkind==='bow'?-1:1))}
 // färger
 const ac=mon&&!lk.a?(lk.dy||(mon==='zomb'?'#5a5040':rc.skin)):lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#6e5440',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=TR?TR.k==='robe':lk.a==='Klädnad'&&!so,plate=TR?TR.k==='plate':lk.a==='Pansar'&&!so,chain=TR?TR.k==='chain':lk.a==='Brynja'&&!so,leather=TR?TR.k==='leather':lk.a==='Läderrustning'&&!so;
 const pants=mon==='skel'?rc.skin:mon&&mon!=='drown'?shadeC(rc.skin,-.2):robe?shadeC(ac,-.45):plate?shadeC(ac,-.25):'#4a3a30',bootc=mon==='skel'?rc.skin:mon&&mon!=='drown'?shadeC(rc.skin,-.3):so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.18),hcol=HC[ap[1]]||'#5a3a22',hs=ap[0]|0,hcolS=shadeC(hcol,-.3),hcolH=shadeC(hcol,.35);
 const glove=mon?(lk.hd==='Klor'?shadeC(rc.skin,-.1):rc.skin):lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:plate?shadeC(ac,-.1):skin;
 const trim=so?stc:lk.ar>=1?RAR[lk.ar].c:'#c9a26a',tab=c.col;
 const xt=lk.x||(plate?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6'));
 const gl=lk.gl|0,gv=lk.gv,GW=b=>{if(!(gl&b)||SETG.lowfx)return;if(gv){const t=+gv[31-Math.clz32(b)]||0;if(!t)return;g.shadowColor=VG_C[t];g.shadowBlur=1+t*1.8+Math.sin(tm*(2.5+t*.5)+b)*(.4+t*.35);return}g.shadowColor=TR?TR.g:'#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3};
 // 3D → skärm: lat (+ = vänster sida/sköldsidan), fwd framåt, h höjd
 const PR=(lat,fwd,h)=>{const X=lat*cP+fwd*sT,D=fwd*cP-lat*sT;return[X,-h+D*.28,D]};
 // ---- ben ----
 const legs=[];
 for(const sd of [-1,1]){const lph=ph+(sd>0?Math.PI:0);let a1,b;
  if(mounted){a1=.45;b=.55}else if(SK){a1=sd<0?.95:-.25;b=sd<0?.1:.7}else if(sit){a1=1.45;b=1.55}else if(run){a1=Math.sin(lph)*.6;b=Math.max(.08,Math.cos(lph))*1.0}else if(ST>0){const fr=sd>0;if(wkind==='bow'){a1=fr?.32*ST:-.32*ST;b=.22*ST}else{a1=fr?.55*ST:-.6*ST;b=fr?.5*ST:.14}}else{a1=.04*sd;b=.08}
  const lat=sd*(mounted?7:3.8*(1+.35*ST)),hip=PR(lat,0,31),kf=Math.sin(a1)*15,kh=31-Math.cos(a1)*15,kn=PR(lat*1.05,kf,kh),a2=a1-b,af=kf+Math.sin(a2)*14,ah=Math.max(sit?2:1.5,kh-Math.cos(a2)*14),an=PR(lat*1.05,af,ah),to=PR(lat*1.05,af+5.5,Math.max(.5,ah-1.5));
  legs.push({sd,D:hip[2],hip,kn,an,to})}
 const drawLeg=l=>{const shin=W||(plate?shadeC(ac,-.1):pants);h2cap(l.hip,l.kn,5.8*LW,W||pants,W);h2cap(l.kn,l.an,4.8*LW,shin,W);
  // stövel
  const bt=W||bootc,mid=[l.kn[0]+(l.an[0]-l.kn[0])*.45,l.kn[1]+(l.an[1]-l.kn[1])*.45];h2cap(mid,l.an,5.6,bt,W);h2cap(l.an,l.to,4.6,bt,W);
  g.fillStyle=W||shadeC(bootc,.3);g.fillRect(mid[0]-3.3,mid[1]-1,6.6,2);
  if(lk.b!=null)cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),mid[0],mid[1]+3,.5,lk.b>=1?RAR[lk.b].c:'#e2b04d',W);
  if(plate){h2ball(l.kn,2.8,W||shadeC(ac,.15),W)}};
 // ---- armar ----
 const armP=sd=>{// u: sagittal vinkel (0 ned, + fram), ab: utåt, e: armbåge
  let u=.08+Math.sin(tm*2.2+sd)*.03,ab=.14,e=.28;const wpn=sd<0;
  if(run){u=(wpn?-1:1)*Math.sin(ph)*.6;e=.9;if(wpn&&staff){u=.55-Math.sin(ph)*.22;e=.55}if(wpn&&ranged){u=.25-Math.sin(ph)*.3;e=.5}}
  if(mounted){u=.6;e=.9;ab=.25}
  if(SK&&!att){u=-.9;e=.3;ab=.3}
  if(GX&&wpn){if(GX==='herb'){u=.95+Math.sin(tm*7)*.22;e=.3}else if(GX==='mine'){u=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1;e=.2}else{u=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05);e=.1}}
  if(cbt&&!att){if(wkind==='staff'){if(wpn){u=.95;e=.45;ab=.18}else{u=.6;e=1.1;ab=.25}}else if(wkind==='quick'){u=.85;e=1.25;ab=.12}else if(wkind==='bow'){if(wpn){u=.6;e=.4}}else{if(wpn){u=.75;e=1.1;ab=.25}else{u=.7;e=1.05;ab=.3}}}
  if(att&&wpn&&wkind==='melee'&&alt){if(p<.3){const k=p/.3;u=1.1+.2*k;ab=-.2-.55*k;e=.9}else if(p<.65){const k=1-Math.pow(1-(p-.3)/.35,3);u=1.3;ab=-.75+2.15*k;e=.9-.8*k}else{const q=(p-.65)/.35;u=1.3-.8*q;ab=1.4-1.15*q;e=.1+.3*q}}
  else if(att&&wkind==='quick'){const k=Math.abs(Math.sin(p*Math.PI*2+(wpn?0:1.6)));u=.7+1.05*k;e=1.3*(1-k);ab=.06}
  else if(att&&!wpn&&wkind==='melee'){u=.95;e=.95;ab=.28}
  else if(att&&wkind==='staff'){if(wpn){if(p<.3){const k=p/.3;u=.5+1.9*k;e=.9-.2*k;ab=.22}else{const k=Math.min(1,(p-.3)/.25);u=2.4-.9*k;e=.7-.7*k;ab=.22-.14*k}}else{const k=Math.min(1,Math.max(0,(p-.25)/.25));u=.4+1.15*k;e=.9-.85*k;ab=.1}}
  else if(att&&wpn&&melee){if(p<.28){const k=p/.28;u=.1+2.9*k*k;e=.6*k}else if(p<.62){const k=1-Math.pow(1-(p-.28)/.34,3);u=3-2.1*k;e=.6-.5*k;ab=.14+.2*k}else{const q=(p-.62)/.38;u=.9-.8*q;e=.1+.2*q}}
  else if(att&&ranged){if(wpn){u=1.5;e=1.5;ab=.05}else{u=1.5;e=.02;ab=.08}}
  if(staff&&!att&&wpn&&!run&&!cbt){u=.45;e=.9}
  if(idleUp&&wpn&&melee&&wkind!=='quick'){u=.5;e=.95;ab=.22}
  if(tq>=0){if(wpn){const r=Math.min(1,tq/.22);u=.5+2.45*r;e=.9-.82*r;ab=.25+.1*r}else{const k=Math.min(1,tq/.25),pl=tq>.3?Math.max(0,Math.sin((tq-.3)/.7*Math.PI*2)):0;u=.55+.45*k+.55*pl;e=.4+1.25*k-.95*pl;ab=.12}}
  if(pk==='gs'){const r=Math.sin(Math.min(1,pq*1.4)*Math.PI*.5);if(!wpn){u=.6+1.9*r;e=.5-.4*r;ab=.25}else{u=.35;e=.6}}
  else if(pk==='kon'){if(wpn){if(pq<.35){const r=pq/.35;u=.5+2.5*r;e=.8-.6*r;ab=.15}else if(pq<.5){const r=(pq-.35)/.15;u=3-2.25*r;e=.2;ab=.15}else{u=.75;e=.15;ab=.12}}else{u=.5;e=.7;ab=.3}}
  if(pb&&!att){if(wpn){u=.55;e=1.35;ab=.2}else{u=1.05;e=1.25;ab=.02}}
  else if(pk==='hj'){if(wpn){const r=Math.min(1,pq/.3);u=.4+1.15*r;e=.6-.6*r;ab=.08}else{u=.3;e=.5}}
  else if(pk==='hl'){if(wpn){u=.12;e=.15;ab=.1}else{if(pq<.6){const r=Math.min(1,pq/.25);u=.4+2.55*r;e=.6-.55*r;ab=.3}else{const r=Math.min(1,(pq-.6)/.15);u=2.95-1.45*r;e=.05;ab=.3-.15*r}}}
  if(spin>0){ab=1.35;u=.2;e=.1}
  if((mon==='zomb'||mon==='swamp')&&!(att&&wpn)){u=1.35+Math.sin(tm*3+sd)*.12;e=.15;ab=.1}if((mon==='zomb'||mon==='swamp')&&att){u=1.6-.6*Math.sin(p*Math.PI);e=.1}
  if(em==='jubla'){u=2.9+Math.sin(tm*10+sd)*.12;ab=.35;e=.15}else if(em==='vinka'&&wpn){u=2.6;ab=.6+Math.sin(tm*12)*.35;e=.4}else if(em==='salut'&&wpn){u=2.3;e=2.3;ab=.5}else if(em==='peka'&&wpn){u=1.55;e=0}
  if(spell){
   const {motion,weight}=spell, a=wpn?0:3;
   u+=(motion.arms[a]-u)*weight;
   e+=(motion.arms[a+1]-e)*weight;
   ab+=(motion.arms[a+2]-ab)*weight;
  }
  const sh=PR(sd*10.2,0,50),c1=Math.cos(ab),el=PR(sd*(10.2+Math.sin(ab)*13),Math.sin(u)*13*c1,50-Math.cos(u)*13*c1),u2=u+e,ha=PR(sd*(10.2+Math.sin(ab)*13+Math.sin(ab*.7)*12),Math.sin(u)*13*c1+Math.sin(u2)*12*Math.cos(ab*.7),50-Math.cos(u)*13*c1-Math.cos(u2)*12*Math.cos(ab*.7));
  return{sd,sh,el,ha,D:sh[2]+Math.sin(u)*6*cP+.6,u}};
 const arms=[armP(-1),armP(1)];
 const weaponDraw=(a)=>{if(lk.nw||em==='vinka'||GX)return;const dx=a.ha[0]-a.el[0],dy=a.ha[1]-a.el[1];let wa=Math.atan2(dy,dx);
  const oSide=(a.ha[0]-a.sh[0]*.2)>=0?1:-1,kF=Math.max(-1,Math.min(1,sT+oSide*.6*Math.abs(cP)));if(!att&&melee)wa=cbt?-Math.PI/2+.95*sT+.3*oSide*Math.abs(cP):(idleUp&&wkind!=='quick'||run&&Math.abs(cP)>.35&&!mounted&&!sit&&!dead&&!SK&&!em&&!GX)?-Math.PI/2+.42*sT+.42*(a.ha[0]>=0?1:-1)*Math.abs(cP)+(run?Math.sin(tm*12)*.06:0):wa-.85*kF;if(tq>=0&&!att)wa=-Math.PI/2+.12*sT;if(pk==='kon'&&pq>=.35)wa=Math.PI/2-.15*sT;else if(pk==='kon')wa=-Math.PI/2+.2*sT;if(pk==='hl')wa=Math.PI/2-.35*sT;if(pk==='hj')wa=Math.atan2(dy,dx);if(staff&&!att)wa=cbt?-Math.PI/2+.55*sT:-Math.PI/2+(run?.28:.08)*sT;if(ranged&&!att)wa=-Math.PI/2-.2*sT;
  if(att&&melee&&p>.25&&p<.78){g.save();g.globalCompositeOperation='lighter';const tcol=lk.wf&&FXC[lk.wf]?FXC[lk.wf][0]:wr>=2?RAR[wr].c:'#e8f0ff';g.globalAlpha=Math.sin((p-.25)/.53*Math.PI)*.75;g.strokeStyle=tcol;g.lineWidth=9;g.lineCap='round';g.beginPath();const a0=-Math.PI/2-1.2*sT,a1=wa;g.arc(a.sh[0],a.sh[1],44,Math.min(a0,a1),Math.max(a0,a1));g.stroke();g.restore()}
  g.save();g.translate(a.ha[0],a.ha[1]);g.rotate(wa);g.scale(1.08,1.08);if(ref){const m=g.getTransform(),L=36;ref._tip=[m.a*L+m.e,m.b*L+m.f];ref._wh=[m.e,m.f]}if(ranged&&Math.sin(wa)*sT<0)g.scale(1,-1);GW(16);h2weapon(wb,wr,lk,tm,c,W);g.shadowBlur=0;g.restore()};
 const shieldDraw=a=>{if(!lk.sh||dead)return;const fz2=Math.abs(cP)*.6+.4,os=a.ha[0]>=0?1:-1;g.save();g.translate(a.ha[0]+os*4.5*Math.abs(cP),a.ha[1]-3);g.scale(1.0*Math.max(.35,a.sh[2]>=0?1-.5*sP:.5),1.0);
  if(lk.sh===2){// tornsköld: hög kopparram med nitar, mörk järnplatta med inristat märke och taggar på ytterkanten
   g.translate(0,3);g.scale(1.4,1.4);
   const sp=W||'#7a6a8a',spd=W||'#4a3a5a';const sx=os;for(const [yy,ln] of [[-9,9],[-1,11],[7,8]]){g.beginPath();g.moveTo(sx*10,yy-2.4);g.quadraticCurveTo(sx*(10+ln*.7),yy-1.5,sx*(10+ln),yy+2.5);g.quadraticCurveTo(sx*(10+ln*.5),yy+.6,sx*10,yy+2.4);g.closePath();g.fillStyle=sp;g.fill();g.strokeStyle=W||'#2a1e30';g.lineWidth=.9;g.stroke();if(!W){g.strokeStyle=spd;g.lineWidth=.6;g.beginPath();g.moveTo(sx*10,yy+1.2);g.quadraticCurveTo(sx*(10+ln*.6),yy+.4,sx*(10+ln*.95),yy+2.2);g.stroke()}}
   g.beginPath();g.moveTo(-11,-15);g.lineTo(11,-16);g.lineTo(11.5,13);g.lineTo(0,17);g.lineTo(-11.5,13);g.closePath();cbF(W||'#c98a5a',2);
   if(!W){const fg=g.createLinearGradient(-11,0,11,0);fg.addColorStop(0,'#a8683e');fg.addColorStop(.5,'#e0a676');fg.addColorStop(1,'#9a5c34');g.fillStyle=fg;g.fill();g.strokeStyle='#5a2e14';g.lineWidth=1.4;g.stroke();
    // inre platta med tandad kant
    g.beginPath();const pts=[];for(let k=0;k<=10;k++)pts.push([-7.5+k*1.5,-12+(k%2?.9:0)]);for(let k=0;k<=12;k++)pts.push([7.8+(k%2?-.9:0),-12+k*2]);pts.push([0,13.5]);for(let k=12;k>=0;k--)pts.push([-7.8+(k%2?.9:0),-12+k*2]);g.moveTo(pts[0][0],pts[0][1]);for(const p2 of pts)g.lineTo(p2[0],p2[1]);g.closePath();
    const pg=g.createLinearGradient(-8,-12,8,12);pg.addColorStop(0,'#6a6a72');pg.addColorStop(.5,'#3e3e46');pg.addColorStop(1,'#2a2a30');g.fillStyle=pg;g.fill();g.strokeStyle='#1c1c22';g.lineWidth=.9;g.stroke();
    // inristat märke: uppåtriktad klinga med vingar
    g.strokeStyle='#9a9aa4';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(0,-9);g.lineTo(0,8);g.stroke();g.beginPath();g.moveTo(-2.2,-6);g.lineTo(0,-9.5);g.lineTo(2.2,-6);g.stroke();
    g.beginPath();g.moveTo(-1,1);g.quadraticCurveTo(-5.5,-1,-6,-6);g.quadraticCurveTo(-4.5,-2.5,-1,-2);g.moveTo(1,1);g.quadraticCurveTo(5.5,-1,6,-6);g.quadraticCurveTo(4.5,-2.5,1,-2);g.stroke();
    g.beginPath();g.arc(0,5,2.6,0,7);g.stroke();g.strokeStyle='#1c1c22';g.lineWidth=.6;g.beginPath();g.moveTo(.8,-8.5);g.lineTo(.8,7.5);g.stroke();
    // nitar
    g.fillStyle='#3a2c26';for(const [rx,ry] of [[-9.5,-13.5],[0,-14.3],[9.5,-14],[-9.8,-4],[9.9,-4],[-9.9,5],[10,5],[-9,11.5],[9,11.5],[0,15]]){g.beginPath();g.arc(rx,ry,1,0,7);g.fill()}g.fillStyle='#ffffff40';for(const [rx,ry] of [[-9.5,-13.5],[0,-14.3],[9.5,-14]]){g.beginPath();g.arc(rx-.3,ry-.3,.4,0,7);g.fill()}
    g.fillStyle='#ffffff30';g.beginPath();g.moveTo(-10,-14);g.lineTo(-7,-14.4);g.lineTo(-8.5,10);g.lineTo(-10.6,11);g.closePath();g.fill()}
   g.restore();return}
  if(lk.sh>=3&&lk.sh<=7){const ol=W||'#1a120c',S7=lk.sh,rv=(x2,y2,c2)=>{g.fillStyle=W||c2||'#3a2c26';g.beginPath();g.arc(x2,y2,.9,0,7);g.fill()};
   if(S7===3){// drakfjällssköld: grönbrons med fjäll och ett horn i toppen
    g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(11,-10,10,0);g.quadraticCurveTo(8,9,0,13);g.quadraticCurveTo(-8,9,-10,0);g.quadraticCurveTo(-11,-10,0,-12);g.closePath();cbF(W||'#3e6a44',2);
    if(!W){g.save();g.clip();g.strokeStyle='#22402a';g.lineWidth=.9;for(let r=0;r<7;r++)for(let c=-3;c<=3;c++){const x2=c*4+(r%2?2:0),y2=-10+r*3.6;g.fillStyle=(r+c)%3?'#4e8456':'#5e9a64';g.beginPath();g.arc(x2,y2,2.4,.1,Math.PI-.1);g.fill();g.stroke()}g.restore();
     g.strokeStyle='#c9a24a';g.lineWidth=1.6;g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(11,-10,10,0);g.quadraticCurveTo(8,9,0,13);g.quadraticCurveTo(-8,9,-10,0);g.quadraticCurveTo(-11,-10,0,-12);g.stroke();
     g.fillStyle='#e8dcc0';g.beginPath();g.moveTo(-2.4,-11);g.quadraticCurveTo(0,-19,3,-17);g.quadraticCurveTo(1,-14,2.4,-11);g.closePath();g.fill();g.strokeStyle='#8a7a60';g.lineWidth=.7;g.stroke();
     g.fillStyle='#ffcf4a';g.beginPath();g.ellipse(0,-1,2.4,1.4,0,0,7);g.fill();g.fillStyle='#1a120c';g.fillRect(-.4,-2.2,.8,2.4)}}
   else if(S7===4){// riddarsköld: lång drakform med blått fält och vitt kors
    g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.quadraticCurveTo(10,2,0,16);g.quadraticCurveTo(-10,2,-9,-11);g.closePath();cbF(W||'#2a4a9a',2);
    if(!W){g.save();g.clip();g.fillStyle='#e8e4dc';g.fillRect(-1.8,-11,3.6,28);g.fillRect(-9,-5,18,3.6);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-9,-11,6,28);g.restore();
     g.strokeStyle='#d8dee8';g.lineWidth=1.8;g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.quadraticCurveTo(10,2,0,16);g.quadraticCurveTo(-10,2,-9,-11);g.stroke();
     g.fillStyle='#ffd25a';g.beginPath();g.arc(0,-3.2,1.6,0,7);g.fill()}}
   else if(S7===5){// spiksköld: mörk järnbuckla med stor mittspik och spikar runt kanten
    if(!W){g.fillStyle='#8a8f98';for(let k=0;k<8;k++){const a2=k/8*6.283;g.save();g.rotate(a2);g.beginPath();g.moveTo(-1.6,-9.5);g.lineTo(0,-14);g.lineTo(1.6,-9.5);g.closePath();g.fill();g.restore()}}
    g.beginPath();g.arc(0,0,10,0,7);cbF(W||'#3a3e46',2);
    if(!W){g.strokeStyle='#9aa0aa';g.lineWidth=1.8;g.beginPath();g.arc(0,0,9.4,0,7);g.stroke();g.strokeStyle='#2a2c32';g.lineWidth=1;g.beginPath();g.arc(0,0,6,0,7);g.stroke();for(let k=0;k<8;k++){const a2=k/8*6.283;rv(Math.cos(a2)*7.8,Math.sin(a2)*7.8,'#c8ccd4')}
     const sg=g.createRadialGradient(-1,-1,0,0,0,4);sg.addColorStop(0,'#f0f2f6');sg.addColorStop(1,'#6a6e78');g.fillStyle=sg;g.beginPath();g.arc(0,0,3.6,0,7);g.fill();g.fillStyle='#d8dce4';g.beginPath();g.moveTo(-1.2,-1);g.lineTo(0,-5.5);g.lineTo(1.2,-1);g.closePath();g.fill()}}
   else if(S7===6){// skallsköld: svart sköld med benvit dödskalle och böjda horn
    g.beginPath();g.moveTo(-10,-10);g.quadraticCurveTo(0,-13,10,-10);g.lineTo(9,4);g.quadraticCurveTo(5,11,0,13);g.quadraticCurveTo(-5,11,-9,4);g.closePath();cbF(W||'#24161c',2);
    if(!W){g.strokeStyle='#7a1a22';g.lineWidth=1.8;g.stroke();g.fillStyle='#e8dcc4';for(const sx of [-1,1]){g.beginPath();g.moveTo(sx*4,-5);g.quadraticCurveTo(sx*10,-9,sx*9,-15);g.quadraticCurveTo(sx*7,-10,sx*3,-7);g.closePath();g.fill()}
     g.beginPath();g.ellipse(0,-1,5,5,0,0,7);g.fill();g.fillRect(-3,2,6,4);g.fillStyle='#24161c';g.beginPath();g.ellipse(-2,-1.4,1.5,1.8,0,0,7);g.ellipse(2,-1.4,1.5,1.8,0,0,7);g.fill();g.fillStyle='#ff3a2a';g.beginPath();g.arc(-2,-1.2,.6,0,7);g.arc(2,-1.2,.6,0,7);g.fill();g.fillStyle='#24161c';for(let k=-1;k<=1;k++)g.fillRect(k*1.6-.4,3,.8,3)}}
   else{// solsköld: gyllene rund sköld med strålande sol
    if(!W){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,0,4,0,0,16);gl.addColorStop(0,'rgba(255,220,120,.45)');gl.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore()}
    g.beginPath();g.arc(0,0,10,0,7);cbF(W||'#f0c040',2);
    if(!W){const fg=g.createRadialGradient(-3,-3,1,0,0,10);fg.addColorStop(0,'#fff2b0');fg.addColorStop(1,'#c88a20');g.fillStyle=fg;g.beginPath();g.arc(0,0,9.2,0,7);g.fill();g.strokeStyle='#fff6d0';g.lineWidth=1.4;g.beginPath();g.arc(0,0,9.4,0,7);g.stroke();
     g.fillStyle='#ffffff';for(let k=0;k<12;k++){const a2=k/12*6.283+tm*.3;g.save();g.rotate(a2);g.beginPath();g.moveTo(-1,-3.6);g.lineTo(0,-(k%2?6.5:8));g.lineTo(1,-3.6);g.closePath();g.fill();g.restore()}g.fillStyle='#fff8e0';g.beginPath();g.arc(0,0,3.2,0,7);g.fill();g.fillStyle='#e8a020';g.beginPath();g.arc(0,0,1.6,0,7);g.fill()}}
   g.restore();return}
  g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(9,-9,9,-2);g.quadraticCurveTo(8,7,0,11);g.quadraticCurveTo(-8,7,-9,-2);g.quadraticCurveTo(-9,-9,0,-10);g.closePath();cbF(W||(so?so.a:'#8a4a22'),2);
  if(!W){g.strokeStyle=so?stc:'#c9cfd8';g.lineWidth=1.8;g.stroke();g.fillStyle=so?stc:tab;g.beginPath();g.moveTo(0,-6);g.lineTo(4,0);g.lineTo(0,7);g.lineTo(-4,0);g.closePath();g.fill();g.fillStyle='#ffffff55';g.beginPath();g.ellipse(-4,-5,2,3,.4,0,7);g.fill()}g.restore()};
 const drawArm=a=>{if(ref&&a.sd>0){const m=g.getTransform();ref._oh=[m.a*a.ha[0]+m.c*a.ha[1]+m.e,m.b*a.ha[0]+m.d*a.ha[1]+m.f]}const wpn=a.sd<0,sleeve=W||(robe?ac:plate?shadeC(ac,.05):chain?ac:leather?ac:shadeC(ac,.05));
  h2cap(a.sh,a.el,5*LW,sleeve,W);if(TR){h2tierPauld(TR,a.sh[0]+a.sd*1.2*Math.abs(cP),a.sh[1]-1,cP*a.sd>=0?1:-1,W,tm)}else if(xt){GW(4);h2pauld(xt,xcol,a.sh[0]+a.sd*1.2*Math.abs(cP),a.sh[1]-1,cP*a.sd>=0?1:-1,W,tm,plate&&lk.xr>=4||lk.xr>=4,lk.x?lkDesign(lk,'axlar',xt,lk.xr):null);g.shadowBlur=0}h2cap(a.el,a.ha,4.3*LW,W||(plate||lk.hd?glove:robe?ac:skin),W);
  if(plate||lk.hd){const bm=[a.el[0]+(a.ha[0]-a.el[0])*.45,a.el[1]+(a.ha[1]-a.el[1])*.45];h2cap(bm,[bm[0]+(a.ha[0]-a.el[0])*.15,bm[1]+(a.ha[1]-a.el[1])*.15],6,W||shadeC(glove,-.15),W);
   if(lk.hd)cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),bm[0],bm[1],.5,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W)}
  else if(leather||chain){const bm=[a.el[0]+(a.ha[0]-a.el[0])*.55,a.el[1]+(a.ha[1]-a.el[1])*.55];h2cap(bm,[bm[0]+(a.ha[0]-a.el[0])*.25,bm[1]+(a.ha[1]-a.el[1])*.25],5.3,W||'#5a3418',W)}
  if(plate)h2ball(a.el,2.7,W||shadeC(ac,.2),W);
  if(wpn&&ranged&&!att)weaponDraw(a);
  h2ball(a.ha,3,W||glove,W);
  if(!wpn&&!(pb&&!att&&cP>=0))shieldDraw(a);
  if(!wpn&&staff&&att&&p>.28&&!W){const k=Math.sin(Math.min(1,(p-.28)/.72)*Math.PI),gc=c.col||'#8fd0ff';g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.85*k;g.drawImage(spr(gc),a.ha[0]-16,a.ha[1]-16,32,32);g.restore();if(typeof gP==='function'&&ref&&Math.random()<.5)gP({x:x+a.ha[0],y:y+a.ha[1],vx:sT*80+(Math.random()-.5)*30,vy:(Math.random()-.5)*30,t:.35,c:gc,s:2.4,glow:1})}
  if(wpn&&!(ranged&&!att))weaponDraw(a);
  if(wpn&&GX){const aS=Math.atan2(a.ha[0]-a.el[0],a.ha[1]-a.el[1]);if(sT<0&&GX!=='mine'){g.save();g.translate(a.ha[0],a.ha[1]);g.scale(-1,1);gxTool(GX,0,0,-aS,tm,gph,lk,GX0);g.restore()}else gxTool(GX,a.ha[0],a.ha[1],aS,tm,gph,lk,GX0)}
};
 // ---- mantel ----
 const cape=()=>{if(lk.m==null)return;let cc=TR?shadeC(TR.a,TR.k==='robe'||cls==='paladin'?-.05:-.15):so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];if(lk.im)cc='hsl('+((tm*60)%360)+',75%,62%)';
  const gs=typeof GFX!=='undefined'?GFX.gust:0,wv=(run?Math.sin(tm*12)*3:Math.sin(tm*2)*1)+gs*Math.sin(tm*9)*3,cw=.55+.45*Math.abs(cP),tr=-sT*(run?18:8)+gs*6,top=-51,bot=-8+(run?-6:0);
  g.save();GW(64);g.translate(-sT*6,0);g.beginPath();g.moveTo(-12*cw,top);g.lineTo(12*cw,top);g.quadraticCurveTo(15*cw+tr*.4,(top+bot)/2,16*cw+tr+wv*.4,bot+wv);g.quadraticCurveTo(tr,bot+4,-16*cw+tr-wv*.4,bot-wv);g.quadraticCurveTo(-15*cw+tr*.4,(top+bot)/2,-12*cw,top);g.closePath();
  const gr=W?W:(()=>{const q=g.createLinearGradient(-16,0,16,0);q.addColorStop(0,shadeC(cc,.15));q.addColorStop(.5,cc);q.addColorStop(1,shadeC(cc,-.35));return q})();cbF(gr,2);
  if(!W){g.strokeStyle=shadeC(cc,-.35);g.lineWidth=1.2;for(const k of [-.45,0,.45]){g.beginPath();g.moveTo(k*20*cw,top+4);g.quadraticCurveTo(k*22*cw+tr*.3,(top+bot)/2,k*24*cw+tr*.8,bot)}g.stroke();g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.8;g.beginPath();g.moveTo(16*cw+tr+wv*.4,bot+wv);g.quadraticCurveTo(tr,bot+4,-16*cw+tr-wv*.4,bot-wv);g.stroke()}g.restore()};
 // ---- vingar och svans (samma som tidigare, flyttade upp till de nya axlarna) ----
 const WG=wing3(psi),wingPass=fr=>{const sides=[-1,1].filter(sd=>(WG.d[sd]>=0)===fr);if(!sides.length||dead)return;g.save();g.translate(0,-24);g.scale(1.15,1.15);
  if(lk.wt&&!lk.wg){g.save();g.translate(mounted?-sT*8:0,mounted?-9:-2);g.scale(mounted?.62:.85,mounted?.62:.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws,{sides,kx:WG.kx,ox:WG.ox,glow:!fr||sides.length===2});g.restore()}
  if(lk.wg){const s2=Math.sin(tm*20)*.15;const holy=cls==='paladin';g.fillStyle=holy?'#6a4a08':'#173a1a';g.strokeStyle=holy?'#ffd84a':'#7dff6a';g.lineWidth=1.5;for(const sd of sides){const k=WG.kx[sd],o=WG.ox[sd]*.85;g.beginPath();g.moveTo(o,-26);g.quadraticCurveTo(o+28*k,-58-s2*20,o+38*k,-24);g.lineTo(o+25*k,-28);g.lineTo(o+27*k,-12);g.lineTo(o+14*k,-22);g.closePath();g.fill();g.stroke()}}g.restore()};
 const tail=()=>{if(ap[7]){g.save();g.translate(0,-14);g.scale(1.2,1.2);drawTail(ap[7],hcol,tm,mv,psi);g.restore()}};
 // ---- bål ----
 const hwAt=(lw,d)=>lw*Math.abs(cP)+d*sP;
 const lv=fem?[[50,9.4],[45,8.6],[35,5.6],[29,8]]:[[50,10.4],[45,9.4],[35,6.6],[29,7.4]],dp=[6.4,6.8,5.4,6];
 const torso=()=>{const pts=lv.map(([h,w],i)=>[hwAt(w,dp[i]),-h]);GW(8);
  g.beginPath();g.moveTo(-pts[0][0],pts[0][1]);g.quadraticCurveTo(-pts[1][0]-1.5,pts[1][1],-pts[1][0],pts[1][1]+2);g.quadraticCurveTo(-pts[2][0]-1,pts[2][1],-pts[3][0],pts[3][1]);g.lineTo(pts[3][0],pts[3][1]);g.quadraticCurveTo(pts[2][0]+1,pts[2][1],pts[1][0],pts[1][1]+2);g.quadraticCurveTo(pts[1][0]+1.5,pts[1][1],pts[0][0],pts[0][1]);g.quadraticCurveTo(0,pts[0][1]-3,-pts[0][0],pts[0][1]);g.closePath();
  const w0=pts[0][0]+2;let fill=W;if(!W){if(typeof FIGLOD!=='undefined'&&FIGLOD)fill=ac;else{fill=g.createLinearGradient(-w0,0,w0,0);fill.addColorStop(0,acH);fill.addColorStop(.45,ac);fill.addColorStop(1,acS)}}cbF(fill,2.2);g.shadowBlur=0;
  if(W)return;g.save();g.clip();const fc=6*sT,front=cP>-.15,b=Math.abs(cP);
  if(mon==='skel'){g.fillStyle='#2a2018';g.fillRect(-20,-52,40,24);g.strokeStyle=W||rc.skin;g.lineWidth=2.4;g.beginPath();g.moveTo(fc,-50);g.lineTo(fc,-29);g.stroke();for(let i=0;i<4;i++){const hh=-47+i*3.8,w2=(9-i*1.2)*b+2*sP;g.beginPath();g.moveTo(fc-w2,hh+1.5);g.quadraticCurveTo(fc,hh-1.5,fc+w2,hh+1.5);g.stroke()}}
  else if(mon==='demon'||mon==='swamp'){g.strokeStyle=shadeC(ac,-.4);g.lineWidth=1.2;if(front){for(const s2 of [-1,1]){g.beginPath();g.moveTo(fc+s2*1,-48);g.quadraticCurveTo(fc+s2*9*b,-48,fc+s2*9*b,-42);g.stroke()}for(let i=0;i<3;i++){g.beginPath();g.moveTo(fc-4*b,-39+i*3);g.lineTo(fc+4*b,-39+i*3);g.stroke()}g.beginPath();g.moveTo(fc,-41);g.lineTo(fc,-31);g.stroke()}}
  else if(mon==='zomb'){g.fillStyle=W||'#8a9a6a';for(const [xx,yy,rr] of [[-5,-44,2.6],[4,-38,3],[-2,-34,2]]){g.beginPath();g.ellipse(fc+xx*b,yy,rr*b+.5,rr*.7,0,0,7);g.fill()}g.strokeStyle='#3a3020';g.lineWidth=1;g.beginPath();g.moveTo(fc+6*b,-31);g.lineTo(fc+4*b,-36);g.lineTo(fc+8*b,-34);g.stroke()}
  else if(plate){g.strokeStyle=shadeC(ac,-.45);g.lineWidth=1.3;if(front){g.beginPath();g.moveTo(fc,-49);g.lineTo(fc,-34);g.stroke();for(const s of [-1,1]){g.beginPath();g.moveTo(fc+s*1.5,-48);g.quadraticCurveTo(fc+s*10*b,-47,fc+s*11*b,-40);g.stroke()}
    for(let i=0;i<3;i++){const hh=-38+i*2.6;g.beginPath();g.moveTo(fc-7.5*b,hh);g.quadraticCurveTo(fc,hh+1.6,fc+7.5*b,hh);g.stroke()}g.fillStyle='#ffffff66';g.beginPath();g.ellipse(fc-5*b-2*sT,-45,2.4,4.2,.35,0,7);g.fill()}
   g.fillStyle=shadeC(ac,-.5);for(const s of [-1,1])for(const hh of [-48,-42,-36]){g.beginPath();g.arc(fc+s*(hwAt(lv[0][1],dp[0])-3)*(hh<-45?1:.75),hh,.9,0,7);g.fill()}}
  else if(chain){g.fillStyle='rgba(255,255,255,.28)';for(let yy=-50;yy<-30;yy+=2.4)for(let xx=-14;xx<14;xx+=2.4)g.fillRect(xx+(Math.round(yy)%2?1.2:0),yy,1.1,1.1);
   if(front){g.fillStyle=tab;g.beginPath();g.moveTo(fc-4.5*b-1,-49);g.lineTo(fc+4.5*b+1,-49);g.lineTo(fc+4*b+1,-30);g.lineTo(fc-4*b-1,-30);g.closePath();g.fill();g.strokeStyle=trim;g.lineWidth=1.2;g.stroke();g.fillStyle=trim;g.beginPath();g.arc(fc,-42,2,0,7);g.fill()}}
  else if(leather){g.strokeStyle=shadeC(ac,-.45);g.setLineDash([1.6,1.6]);g.lineWidth=.9;for(const s of [-1,1]){g.beginPath();g.moveTo(fc+s*8*b,-49);g.quadraticCurveTo(fc+s*9*b,-40,fc+s*6*b,-31);g.stroke()}g.setLineDash([]);
   if(front){g.strokeStyle='#3a1e0c';g.lineWidth=2.6;g.beginPath();g.moveTo(fc-10*b,-49);g.lineTo(fc+8*b,-33);g.stroke();g.fillStyle=trim;g.fillRect(fc-1.5,-42,3,3)}}
  else if(robe){g.strokeStyle=trim;g.lineWidth=2;if(front){g.beginPath();g.moveTo(fc-5*b,-50);g.lineTo(fc,-38);g.lineTo(fc+5*b,-50);g.stroke();g.beginPath();g.moveTo(fc,-38);g.lineTo(fc,-30);g.stroke()}}
  else if(so){g.strokeStyle=stc;g.lineWidth=2;g.shadowColor=stc;g.shadowBlur=4;if(front){g.beginPath();g.moveTo(fc,-49);g.lineTo(fc,-31);g.moveTo(fc-7*b,-43);g.lineTo(fc+7*b,-43);g.stroke()}g.shadowBlur=0}
  else{if(front){g.fillStyle='#c9b38a';g.beginPath();g.moveTo(fc-4*b,-50);g.lineTo(fc,-44);g.lineTo(fc+4*b,-50);g.closePath();g.fill()}}
  if(!TR&&lk.a&&front&&cP>-.15)cbDesignOrn(lkDesign(lk,'rustning',lk.a,lk.ar),fc,-42,.78*Math.max(.4,b),lk.ar>=1?RAR[lk.ar].c:'#e2b04d',W);
  if(TR){if(front)h2emblem(TR,fc,-43,b,W,tm);if(!W){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=TR.g;g.globalAlpha=.45+.2*Math.sin(tm*2);g.lineWidth=1.4;const w0=hwAt(lv[0][1],dp[0])-1.2,w2=hwAt(lv[2][1],dp[2])-.8;for(const s2 of [-1,1]){g.beginPath();g.moveTo(s2*w0,-49);g.quadraticCurveTo(s2*(w2+2),-40,s2*w2,-34);g.stroke()}g.restore()}}
  // kantljus och mjuk skugga nedtill
  const rg=g.createLinearGradient(0,-50,0,-29);rg.addColorStop(0,'rgba(255,240,210,.18)');rg.addColorStop(.6,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=rg;g.fillRect(-20,-52,40,24);g.restore();
  // bälte
  const bw2=hwAt(lv[3][1]+.3,dp[3]);cbRR(-bw2-.5,-33,bw2*2+1,4,1.5);cbF(W||'#3a2214',1.6);const bk=PR(0,5.5,31);if(bk[2]>0){g.save();g.translate(bk[0],-31);g.scale(.4+.6*Math.abs(cP),1);cbRR(-2.6,-2.4,5.2,4.8,1);cbF(W||(so?stc:lk.ar>=2?RAR[lk.ar].c:'#e2b53a'),1.2);g.restore()}
  // rustningskjol / rock
  if(robe||plate||chain){const sk=robe?24:9,top=-29,bw3=hwAt(7.8,4.8),bw4=bw3+(robe?6:2.5);g.beginPath();g.moveTo(-bw3,top);g.lineTo(bw3,top);const sway=run?Math.sin(ph*2)*2:0;g.lineTo(bw4+sway,top+sk);g.quadraticCurveTo(0,top+sk+2,-bw4+sway,top+sk);g.closePath();
   cbF(W||(robe?ac:plate?shadeC(ac,-.08):tab),1.8);if(!W){g.strokeStyle=trim;g.lineWidth=1.6;g.beginPath();g.moveTo(bw4+sway,top+sk);g.quadraticCurveTo(0,top+sk+2,-bw4+sway,top+sk);g.stroke();if(robe){g.strokeStyle=shadeC(ac,-.35);g.lineWidth=1;for(const k of [-.5,0,.5]){g.beginPath();g.moveTo(k*bw3,top+2);g.lineTo(k*bw4+sway,top+sk-1);g.stroke()}}}}
  // hals
  h2cap([sT*1.2,-49],[sT*1.6,-55],4.4,W||skinS,W)};
 // ---- huvud (ritas med den gamla detaljerade huvudkoden i mindre skala) ----
 const head=()=>{const HS=.66,tw2=9,hx=sT*2,hy=-61+(run?-Math.abs(Math.sin(ph))*.5:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(hx,hy);g.scale(HS,HS);if(att&&melee)g.rotate(p<.3?-.05:.04);if(ap[6])h2horns(ap[6],psi,-1,W);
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
   if(fxGear?.rage){g.shadowColor='#ff140a';g.shadowBlur=7;g.fillStyle='#ff2112';g.beginPath();g.ellipse(e.x,ey,2.7*w,2.6,0,0,7);g.fill();g.shadowBlur=0;continue}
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
 g.shadowBlur=0;if(ap[6])h2horns(ap[6],psi,1,W)
 g.restore();

 };
 // ---- ordning: bortre delar först ----
 if(cP>=0)cape();wingPass(false);if(cP>=0)tail();
 const items=[];
 for(const l of legs)items.push({D:-100+l.D,fn:()=>drawLeg(l)});
 items.push({D:0,fn:torso});
 for(const a of arms)items.push({D:a.D,fn:()=>drawArm(a)});
 items.sort((u,v)=>u.D-v.D);
 // ben ritas alltid före bålen i sidled (kroppen täcker höfterna)
 for(const it of items)it.fn();
 if(cP<0){cape();tail()}wingPass(true);
 head();
 if(pb&&!att&&cP>=0){const a=arms.find(a=>a.sd>0);if(a){g.save();shieldDraw(a);g.restore()}}
 if(mFront&&mT){g.save();g.setTransform(mT);mFront();g.restore()}
 /* Rollback till v544 (Robin 12:14): ingen omritning av ridben efter mountens framre pass. */
 g.restore()}
function drawEquipmentShield(lk,so,stc,tab,tm,os,W){
  if(lk.sh===2){// tornsköld: hög kopparram med nitar, mörk järnplatta med inristat märke och taggar på ytterkanten
   g.translate(0,3);g.scale(1.4,1.4);
   const sp=W||'#7a6a8a',spd=W||'#4a3a5a';const sx=os;for(const [yy,ln] of [[-9,9],[-1,11],[7,8]]){g.beginPath();g.moveTo(sx*10,yy-2.4);g.quadraticCurveTo(sx*(10+ln*.7),yy-1.5,sx*(10+ln),yy+2.5);g.quadraticCurveTo(sx*(10+ln*.5),yy+.6,sx*10,yy+2.4);g.closePath();g.fillStyle=sp;g.fill();g.strokeStyle=W||'#2a1e30';g.lineWidth=.9;g.stroke();if(!W){g.strokeStyle=spd;g.lineWidth=.6;g.beginPath();g.moveTo(sx*10,yy+1.2);g.quadraticCurveTo(sx*(10+ln*.6),yy+.4,sx*(10+ln*.95),yy+2.2);g.stroke()}}
   g.beginPath();g.moveTo(-11,-15);g.lineTo(11,-16);g.lineTo(11.5,13);g.lineTo(0,17);g.lineTo(-11.5,13);g.closePath();cbF(W||'#c98a5a',2);
   if(!W){const fg=g.createLinearGradient(-11,0,11,0);fg.addColorStop(0,'#a8683e');fg.addColorStop(.5,'#e0a676');fg.addColorStop(1,'#9a5c34');g.fillStyle=fg;g.fill();g.strokeStyle='#5a2e14';g.lineWidth=1.4;g.stroke();
    // inre platta med tandad kant
    g.beginPath();const pts=[];for(let k=0;k<=10;k++)pts.push([-7.5+k*1.5,-12+(k%2?.9:0)]);for(let k=0;k<=12;k++)pts.push([7.8+(k%2?-.9:0),-12+k*2]);pts.push([0,13.5]);for(let k=12;k>=0;k--)pts.push([-7.8+(k%2?.9:0),-12+k*2]);g.moveTo(pts[0][0],pts[0][1]);for(const p2 of pts)g.lineTo(p2[0],p2[1]);g.closePath();
    const pg=g.createLinearGradient(-8,-12,8,12);pg.addColorStop(0,'#6a6a72');pg.addColorStop(.5,'#3e3e46');pg.addColorStop(1,'#2a2a30');g.fillStyle=pg;g.fill();g.strokeStyle='#1c1c22';g.lineWidth=.9;g.stroke();
    // inristat märke: uppåtriktad klinga med vingar
    g.strokeStyle='#9a9aa4';g.lineWidth=1.3;g.lineCap='round';g.beginPath();g.moveTo(0,-9);g.lineTo(0,8);g.stroke();g.beginPath();g.moveTo(-2.2,-6);g.lineTo(0,-9.5);g.lineTo(2.2,-6);g.stroke();
    g.beginPath();g.moveTo(-1,1);g.quadraticCurveTo(-5.5,-1,-6,-6);g.quadraticCurveTo(-4.5,-2.5,-1,-2);g.moveTo(1,1);g.quadraticCurveTo(5.5,-1,6,-6);g.quadraticCurveTo(4.5,-2.5,1,-2);g.stroke();
    g.beginPath();g.arc(0,5,2.6,0,7);g.stroke();g.strokeStyle='#1c1c22';g.lineWidth=.6;g.beginPath();g.moveTo(.8,-8.5);g.lineTo(.8,7.5);g.stroke();
    // nitar
    g.fillStyle='#3a2c26';for(const [rx,ry] of [[-9.5,-13.5],[0,-14.3],[9.5,-14],[-9.8,-4],[9.9,-4],[-9.9,5],[10,5],[-9,11.5],[9,11.5],[0,15]]){g.beginPath();g.arc(rx,ry,1,0,7);g.fill()}g.fillStyle='#ffffff40';for(const [rx,ry] of [[-9.5,-13.5],[0,-14.3],[9.5,-14]]){g.beginPath();g.arc(rx-.3,ry-.3,.4,0,7);g.fill()}
    g.fillStyle='#ffffff30';g.beginPath();g.moveTo(-10,-14);g.lineTo(-7,-14.4);g.lineTo(-8.5,10);g.lineTo(-10.6,11);g.closePath();g.fill()}
   cbDesignOrn(lkDesign(lk,'skold',null,lk.shr),0,0,.78,lk.shr>=1?RAR[lk.shr].c:'#e2b04d',W);return}
  if(lk.sh>=3&&lk.sh<=7){const ol=W||'#1a120c',S7=lk.sh,rv=(x2,y2,c2)=>{g.fillStyle=W||c2||'#3a2c26';g.beginPath();g.arc(x2,y2,.9,0,7);g.fill()};
   if(S7===3){// drakfjällssköld: grönbrons med fjäll och ett horn i toppen
    g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(11,-10,10,0);g.quadraticCurveTo(8,9,0,13);g.quadraticCurveTo(-8,9,-10,0);g.quadraticCurveTo(-11,-10,0,-12);g.closePath();cbF(W||'#3e6a44',2);
    if(!W){g.save();g.clip();g.strokeStyle='#22402a';g.lineWidth=.9;for(let r=0;r<7;r++)for(let c=-3;c<=3;c++){const x2=c*4+(r%2?2:0),y2=-10+r*3.6;g.fillStyle=(r+c)%3?'#4e8456':'#5e9a64';g.beginPath();g.arc(x2,y2,2.4,.1,Math.PI-.1);g.fill();g.stroke()}g.restore();
     g.strokeStyle='#c9a24a';g.lineWidth=1.6;g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(11,-10,10,0);g.quadraticCurveTo(8,9,0,13);g.quadraticCurveTo(-8,9,-10,0);g.quadraticCurveTo(-11,-10,0,-12);g.stroke();
     g.fillStyle='#e8dcc0';g.beginPath();g.moveTo(-2.4,-11);g.quadraticCurveTo(0,-19,3,-17);g.quadraticCurveTo(1,-14,2.4,-11);g.closePath();g.fill();g.strokeStyle='#8a7a60';g.lineWidth=.7;g.stroke();
     g.fillStyle='#ffcf4a';g.beginPath();g.ellipse(0,-1,2.4,1.4,0,0,7);g.fill();g.fillStyle='#1a120c';g.fillRect(-.4,-2.2,.8,2.4)}}
   else if(S7===4){// riddarsköld: lång drakform med blått fält och vitt kors
    g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.quadraticCurveTo(10,2,0,16);g.quadraticCurveTo(-10,2,-9,-11);g.closePath();cbF(W||'#2a4a9a',2);
    if(!W){g.save();g.clip();g.fillStyle='#e8e4dc';g.fillRect(-1.8,-11,3.6,28);g.fillRect(-9,-5,18,3.6);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-9,-11,6,28);g.restore();
     g.strokeStyle='#d8dee8';g.lineWidth=1.8;g.beginPath();g.moveTo(-9,-11);g.lineTo(9,-11);g.quadraticCurveTo(10,2,0,16);g.quadraticCurveTo(-10,2,-9,-11);g.stroke();
     g.fillStyle='#ffd25a';g.beginPath();g.arc(0,-3.2,1.6,0,7);g.fill()}}
   else if(S7===5){// spiksköld: mörk järnbuckla med stor mittspik och spikar runt kanten
    if(!W){g.fillStyle='#8a8f98';for(let k=0;k<8;k++){const a2=k/8*6.283;g.save();g.rotate(a2);g.beginPath();g.moveTo(-1.6,-9.5);g.lineTo(0,-14);g.lineTo(1.6,-9.5);g.closePath();g.fill();g.restore()}}
    g.beginPath();g.arc(0,0,10,0,7);cbF(W||'#3a3e46',2);
    if(!W){g.strokeStyle='#9aa0aa';g.lineWidth=1.8;g.beginPath();g.arc(0,0,9.4,0,7);g.stroke();g.strokeStyle='#2a2c32';g.lineWidth=1;g.beginPath();g.arc(0,0,6,0,7);g.stroke();for(let k=0;k<8;k++){const a2=k/8*6.283;rv(Math.cos(a2)*7.8,Math.sin(a2)*7.8,'#c8ccd4')}
     const sg=g.createRadialGradient(-1,-1,0,0,0,4);sg.addColorStop(0,'#f0f2f6');sg.addColorStop(1,'#6a6e78');g.fillStyle=sg;g.beginPath();g.arc(0,0,3.6,0,7);g.fill();g.fillStyle='#d8dce4';g.beginPath();g.moveTo(-1.2,-1);g.lineTo(0,-5.5);g.lineTo(1.2,-1);g.closePath();g.fill()}}
   else if(S7===6){// skallsköld: svart sköld med benvit dödskalle och böjda horn
    g.beginPath();g.moveTo(-10,-10);g.quadraticCurveTo(0,-13,10,-10);g.lineTo(9,4);g.quadraticCurveTo(5,11,0,13);g.quadraticCurveTo(-5,11,-9,4);g.closePath();cbF(W||'#24161c',2);
    if(!W){g.strokeStyle='#7a1a22';g.lineWidth=1.8;g.stroke();g.fillStyle='#e8dcc4';for(const sx of [-1,1]){g.beginPath();g.moveTo(sx*4,-5);g.quadraticCurveTo(sx*10,-9,sx*9,-15);g.quadraticCurveTo(sx*7,-10,sx*3,-7);g.closePath();g.fill()}
     g.beginPath();g.ellipse(0,-1,5,5,0,0,7);g.fill();g.fillRect(-3,2,6,4);g.fillStyle='#24161c';g.beginPath();g.ellipse(-2,-1.4,1.5,1.8,0,0,7);g.ellipse(2,-1.4,1.5,1.8,0,0,7);g.fill();g.fillStyle='#ff3a2a';g.beginPath();g.arc(-2,-1.2,.6,0,7);g.arc(2,-1.2,.6,0,7);g.fill();g.fillStyle='#24161c';for(let k=-1;k<=1;k++)g.fillRect(k*1.6-.4,3,.8,3)}}
   else{// solsköld: gyllene rund sköld med strålande sol
    if(!W){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,0,4,0,0,16);gl.addColorStop(0,'rgba(255,220,120,.45)');gl.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,16,0,7);g.fill();g.restore()}
    g.beginPath();g.arc(0,0,10,0,7);cbF(W||'#f0c040',2);
    if(!W){const fg=g.createRadialGradient(-3,-3,1,0,0,10);fg.addColorStop(0,'#fff2b0');fg.addColorStop(1,'#c88a20');g.fillStyle=fg;g.beginPath();g.arc(0,0,9.2,0,7);g.fill();g.strokeStyle='#fff6d0';g.lineWidth=1.4;g.beginPath();g.arc(0,0,9.4,0,7);g.stroke();
     g.fillStyle='#ffffff';for(let k=0;k<12;k++){const a2=k/12*6.283+tm*.3;g.save();g.rotate(a2);g.beginPath();g.moveTo(-1,-3.6);g.lineTo(0,-(k%2?6.5:8));g.lineTo(1,-3.6);g.closePath();g.fill();g.restore()}g.fillStyle='#fff8e0';g.beginPath();g.arc(0,0,3.2,0,7);g.fill();g.fillStyle='#e8a020';g.beginPath();g.arc(0,0,1.6,0,7);g.fill()}}
   cbDesignOrn(lkDesign(lk,'skold',null,lk.shr),0,0,.72,lk.shr>=1?RAR[lk.shr].c:'#e2b04d',W);return}
  g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(9,-9,9,-2);g.quadraticCurveTo(8,7,0,11);g.quadraticCurveTo(-8,7,-9,-2);g.quadraticCurveTo(-9,-9,0,-10);g.closePath();cbF(W||(so?so.a:'#8a4a22'),2);
  if(!W){g.strokeStyle=so?stc:'#c9cfd8';g.lineWidth=1.8;g.stroke();g.fillStyle=so?stc:tab;g.beginPath();g.moveTo(0,-6);g.lineTo(4,0);g.lineTo(0,7);g.lineTo(-4,0);g.closePath();g.fill();g.fillStyle='#ffffff55';g.beginPath();g.ellipse(-4,-5,2,3,.4,0,7);g.fill()}
  cbDesignOrn(lkDesign(lk,'skold',null,lk.shr),0,0,.72,lk.shr>=1?RAR[lk.shr].c:'#e2b04d',W)}

function drawEquipmentFoot(fc2,skin,bare,W){
  g.beginPath();g.ellipse(3.4,0,4.6,2.6,0,0,7);g.fillStyle=W||fc2;g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();
  if(!W){g.strokeStyle=shadeC(fc2,-.3);g.lineWidth=.9;g.beginPath();g.arc(1.5,0,2.6,.5,Math.PI-.5);g.stroke();
   if(bare){g.fillStyle=shadeC(skin,-.25);for(let i=0;i<3;i++){g.beginPath();g.arc(7.2,-1.4+i*1.4,.7,0,7);g.fill()}}}
}
function drawHero2(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 if(lk&&lk.mon)return drawHero2Old.apply(this,arguments); // monster behåller gamla stilen i steg 1
 // mjuk vridning: figuren svänger runt i stället för att hoppa, och en helomvändning går via framsidan
 if(ref&&!dead){if(ref._sf==null||!(tm-(ref._sft||0)<1)){ref._sf=f}else{const dt=Math.max(0,Math.min(.1,tm-ref._sft));let d=Math.atan2(Math.sin(f-ref._sf),Math.cos(f-ref._sf));
  if(Math.abs(d)>2.6){const m1=ref._sf+Math.abs(d)/2,m2=ref._sf-Math.abs(d)/2,c1=Math.cos(m1-Math.PI/2),c2=Math.cos(m2-Math.PI/2);d=(c1>=c2?1:-1)*Math.abs(d)}
  ref._sf+=d*Math.min(1,dt*(sw>0?26:13));if(Math.abs(d)<.01)ref._sf=f}ref._sft=tm;f=ref._sf}
 const c=CL[cls]||CL.krigare,rc=RC[race]||(typeof MRC!=='undefined'&&MRC[race])||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1,mon=lk.mon||'',LW=mon==='skel'?.55:1;
 g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.au&&!dead)drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo?26:15,5,0,0,7);g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){g.scale(1.3,1.3);drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 let mv=false;if(ref){if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=tm}mv=tm-(ref._mvt||-9)<.12}
 const em=lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.18);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);
 const mounted=!!(lk.mo&&!dead),GX=!dead&&!mounted&&lk.gx?lk.gx:'',sit=(em==='sitt'||GX==='herb')&&!mounted,gph=GX==='mine'?(tm/.65)%1:0;
 let tw=Math.PI/2-f;tw=Math.atan2(Math.sin(tw),Math.cos(tw));let mFront=null,mT=null;
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else{mFront=drawMount3(lk.mo,tw,wk,tm,mv,ref);mT=g.getTransform?g.getTransform():null}g.translate(0,ELEM(lk.mo)?14:-8)}
 if(rc.sh)g.scale(rc.sh>1?1.03:1.06,rc.sh);
 let psi=tw;if(em==='vinka'||em==='jubla'||em==='buga'||em==='salut')psi=Math.max(-.6,Math.min(.6,psi));
 const sT=Math.sin(psi),sP=Math.abs(sT),cP=Math.cos(psi),back=cP<-.3,ks=Math.max(-1,Math.min(1,sT*3));
 const bb=ap[5]|0;g.scale((bb===1?.9:bb===2?1.12:1)*(fem?.94:1)*H2S*H2K,(bb===1?1.03:1)*H2S*H2K);
 const TR=lk.set==='l'&&!mon&&typeof TIER!=='undefined'?TIER[cls]:null,so=TR?{a:TR.a,t:TR.t,h:TR.h}:lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 // simma (lk.sw, sätts i lkFull när hjälten står i djupt vatten) och stun/freeze (lk.cc) — samma mönster som smyg (lk.sk) och block (lk.pb)
 const SW=!!lk.sw&&!mounted&&!dead&&!lk.fo&&!GX&&!em&&lk.rl==null&&!lk.sk&&!(spin>0)&&!(ref&&ref.leap);
 const CC=!mounted&&!dead&&!lk.fo&&(lk.cc==='stun'||lk.cc==='freeze')?lk.cc:null;
 const run=mv&&!mounted&&!sit&&!lk.sk&&!(sw>0)&&!(spin>0)&&!em&&!dead&&!SW&&!CC,ph=wk;
 const RL=lk.rl!=null&&!mounted?Math.min(1,lk.rl):null,RE=RL!=null?Math.sin(RL*Math.PI):0,SK=!!lk.sk&&!mounted&&!dead;
 if(RE>.05){const fx2=sT,fy2=cP*.45;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const yy=-60+i*10,len=22+RE*34+(i%2)*10;g.strokeStyle='rgba(255,236,200,'+(.22*RE)+')';g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(-fx2*10,yy-fy2*10);g.lineTo(-fx2*(10+len),yy-fy2*(10+len));g.stroke()}g.restore()}
 if(SK){g.translate(0,3);g.rotate(-.22*L);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,236,200,.25)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-L*10,-8-i*6);g.lineTo(-L*(34+i*6),-6-i*6);g.stroke()}g.restore()}
 const bob=CC==='freeze'?0:SW?Math.sin(tm*2.5)*1.1:run?-Math.abs(Math.sin(ph))*2.2:Math.sin(tm*2.2)*.6;g.translate(0,bob);if(sit&&!mounted)g.translate(0,12);if(SW)g.translate(0,12); // simma: kroppen sänks så vattenlinjen hamnar vid bröstet (sitt: fötterna ska nå marken)
 if(lk.st&&!dead&&!mounted){g.translate(0,3);g.scale(1,.9)} // smyg: huk (alpha .3 sätts ovan)
 if(ref&&ref.leap&&!dead&&!mounted){g.translate(0,-3);g.scale(1,.94)} // hopp: indragna ben, armar ut via RL-liknande lyft
 /* rullning = framåtvolt runt figurens mittpunkt (inte en glidning): hela kroppen roterar 360° framåt,
    hoppar upp lite och dras ihop mitt i volten. Efterbilderna är borttagna – de hör till glidning, inte volt.
    L = rörelseriktning på skärmen, så volten alltid går framåt. */
 if(RL!=null){/* Robin 15:08: undanglidning som i boxning – lutar in och sjunker, ingen volt */g.translate(0,-2*RE);g.rotate(L*(.08+.27*Math.abs(Math.cos(f)))*RE);g.scale(1,1-.12*RE)}
 if(em==='buga')g.rotate(L*.35);if(CC==='stun')g.rotate(Math.sin(tm*3)*.06);if(CC==='freeze'){g.translate(0,1);g.scale(1,.97)}if(spin>0)g.scale(Math.cos(spin*28),1);
 // stridsställning: vapentyp, växlande hugg och utfall
 const wkind=staff?'staff':ranged?'bow':(wb==='Dolk'||wb==='Glaiv')?'quick':'melee';
 if(ref){if(sw>0){if(!ref._swOn){ref._swOn=1;ref._alt=((ref._alt|0)+1)%2}ref._la=tm}else ref._swOn=0}
 const alt=ref?(ref._alt|0):0,cbt=!!ref&&!run&&!mounted&&!sit&&!em&&!GX&&!mon&&!dead&&!SK&&tm-(ref._la||-9)<3.5;
 const ST=mounted||sit||run||GX||SK||SW||CC?0:att?Math.max(.55,p<.35?p/.35:1-(p-.35)*.6):cbt?.5:0;
 let tq=-1;if(lk.tau&&ref&&!dead&&!mounted){if(ref._tauS==null||tm-ref._tauS>1.4||tm<ref._tauS)ref._tauS=tm;tq=Math.min(1,(tm-ref._tauS)/1.1)}else if(ref)ref._tauS=null;
  let pk='',pq=-1;{const PD={gs:.5,kon:.8,hl:1.3,hj:.45};if(lk.pa&&PD[lk.pa]&&ref&&!dead&&!mounted){if(ref._paK!==lk.pa||ref._paS==null||tm<ref._paS){ref._paK=lk.pa;ref._paS=tm}pk=lk.pa;pq=Math.min(1,(tm-ref._paS)/PD[pk])}else if(ref){ref._paK=null;ref._paS=null}}
  const spell=ref&&!dead&&!mounted&&!mon&&lk.sm?.[0]===cls?SpellMotion.sample(ref,lk.sm,tm):null;
  if(spell){
   SpellMotion.canvas(g,spell,psi,14,SETG.lowfx);
   g.translate(sT*spell.motion.lean*spell.weight*11,-spell.weight*(spell.motion.pose==='rise'?4:1));
   g.rotate(sT*spell.motion.yaw*spell.weight*.16);
  }
  const pb=!!lk.pb&&!dead&&!mounted;if(pb){g.translate(0,1);g.scale(1,.92)}
  const idleUp=!run&&!mounted&&!sit&&!GX&&!SK&&!em&&!dead&&!att&&!cbt&&!mon&&!SW&&!CC;
  if(ST>0){g.translate(sT*3.2*ST,2*ST);g.rotate(sT*.1*ST*(wkind==='bow'?-1:1))}
 // färger
 const ac=mon&&!lk.a?(lk.dy||(mon==='zomb'?'#5a5040':rc.skin)):lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#8a8d90',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=TR?TR.k==='robe':lk.a==='Klädnad'&&!so,plate=TR?TR.k==='plate':lk.a==='Pansar'&&!so,chain=TR?TR.k==='chain':lk.a==='Brynja'&&!so,leather=TR?TR.k==='leather':lk.a==='Läderrustning'&&!so;
 const pants=mon==='skel'?rc.skin:mon&&mon!=='drown'?shadeC(rc.skin,-.2):robe?shadeC(ac,-.45):plate?shadeC(ac,-.25):'#4a3a30',bootc=mon==='skel'?rc.skin:mon&&mon!=='drown'?shadeC(rc.skin,-.3):so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.18),hcol=HC[ap[1]]||'#5a3a22',hs=ap[0]|0,hcolS=shadeC(hcol,-.3),hcolH=shadeC(hcol,.35);
 const glove=mon?(lk.hd==='Klor'?shadeC(rc.skin,-.1):rc.skin):lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:plate?shadeC(ac,-.1):skin;
 const trim=so?stc:lk.ar>=1?RAR[lk.ar].c:'#c9a26a',tab=c.col;
 const xt=lk.x||(plate?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6'));
 const gl=lk.gl|0,gv=lk.gv,GW=b=>{if(!(gl&b)||SETG.lowfx)return;if(gv){const t=+gv[31-Math.clz32(b)]||0;if(!t)return;g.shadowColor=VG_C[t];g.shadowBlur=1+t*1.8+Math.sin(tm*(2.5+t*.5)+b)*(.4+t*.35);return}g.shadowColor=TR?TR.g:'#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3};
 // 3D → skärm: lat (+ = vänster sida/sköldsidan), fwd framåt, h höjd
 const PR=(lat,fwd,h)=>{const X=lat*cP+fwd*sT,D=fwd*cP-lat*sT;return[X,-h+D*.28,D]};
 // ---- ben ----
 const legs=[];
 for(const sd of [-1,1]){const lph=ph+(sd>0?Math.PI:0);let a1,b;
  if(mounted){a1=.45;b=.55}else if(SK){a1=sd<0?.95:-.25;b=sd<0?.1:.7}else if(sit){a1=1.45;b=1.55}else if(CC==='freeze'){a1=.03*sd;b=.05}else if(CC==='stun'){a1=sd>0?.2:-.14;b=.12}else if(SW){a1=Math.sin(tm*9+(sd>0?0:Math.PI))*.55;b=.35}else if(run){a1=Math.sin(lph)*.6;b=Math.max(.08,Math.cos(lph))*1.0}else if(ST>0){const fr=sd>0;if(wkind==='bow'){a1=fr?.32*ST:-.32*ST;b=.22*ST}else{a1=fr?.55*ST:-.6*ST;b=fr?.5*ST:.14}}else{a1=.04*sd;b=.08}
  const lat=sd*(mounted?7:3.8*(1+.35*ST)),hip=PR(lat,0,31),kf=Math.sin(a1)*15,kh=31-Math.cos(a1)*15,kn=PR(lat*1.05,kf,kh),a2=a1-b,af=kf+Math.sin(a2)*14,ah=Math.max(sit?2:1.5,kh-Math.cos(a2)*14),an=PR(lat*1.05,af,ah),to=PR(lat*1.05,af+5.5,Math.max(.5,ah-1.5));
  legs.push({sd,D:hip[2],hip,kn,an,to})}
 // rig-stil: avsmalnande cylinder med muskelbuk + skuggband + highlight (ljus uppifrån vänster)
 const rigLimb=(a,b,w0,w1,col,W)=>{const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,wm=Math.max(w0,w1)*1.14;
  g.beginPath();g.moveTo(a[0]+nx*w0/2,a[1]+ny*w0/2);g.quadraticCurveTo(mx+nx*wm/2,my+ny*wm/2,b[0]+nx*w1/2,b[1]+ny*w1/2);g.lineTo(b[0]-nx*w1/2,b[1]-ny*w1/2);g.quadraticCurveTo(mx-nx*wm/2,my-ny*wm/2,a[0]-nx*w0/2,a[1]-ny*w0/2);g.closePath();
  g.fillStyle=W||col;g.fill();g.strokeStyle=OL;g.lineWidth=1.6;g.stroke();
  if(!W){g.strokeStyle=shadeC(col,-.3);g.lineWidth=Math.max(1,w0*.22);g.beginPath();g.moveTo(a[0]+nx*w0*.22,a[1]+ny*w0*.22);g.lineTo(b[0]+nx*w1*.22,b[1]+ny*w1*.22);g.stroke();g.strokeStyle=shadeC(col,.35);g.lineWidth=Math.max(1,w0*.18);g.beginPath();g.moveTo(a[0]-nx*w0*.28,a[1]-ny*w0*.28);g.lineTo(b[0]-nx*w1*.28,b[1]-ny*w1*.28);g.stroke()}};
 const drawLeg=l=>{const bare=lk.b==null,bt=[l.kn[0]+(l.an[0]-l.kn[0])*.45,l.kn[1]+(l.an[1]-l.kn[1])*.45];
  rigLimb(l.hip,l.kn,6.2*LW,5*LW,W||pants,W);h2ball(l.kn,2.6,W||shadeC(pants,.1),W);
  if(bare)rigLimb(l.kn,l.an,5*LW,4*LW,W||skin,W);
  else{GW(32);rigLimb(l.kn,bt,5*LW,5.4*LW,W||bootc,W);rigLimb(bt,l.an,5.4*LW,4.6*LW,W||bootc,W);g.fillStyle=W||shadeC(bootc,.3);g.fillRect(bt[0]-3.3,bt[1]-1,6.6,2);g.shadowBlur=0;
   cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),bt[0],bt[1]+3,.5,lk.b>=1?RAR[lk.b].c:'#e2b04d',W)}
  const fx=l.to[0]-l.an[0],fy=l.to[1]-l.an[1];
  g.save();g.translate(l.an[0],l.an[1]);g.rotate(Math.atan2(fy,fx));
  drawEquipmentFoot(bare?skin:bootc,skin,bare,W);
  g.restore();
  if(plate)h2ball(l.kn,2.8,W||shadeC(ac,.15),W)};
 // ---- armar ----
 const armP=sd=>{// u: sagittal vinkel (0 ned, + fram), ab: utåt, e: armbåge
  let u=.08+Math.sin(tm*2.2+sd)*.03,ab=.14,e=.28;const wpn=sd<0;
  if(run){u=(wpn?-1:1)*Math.sin(ph)*.6;e=.9;if(wpn&&staff){u=.55-Math.sin(ph)*.22;e=.55}if(wpn&&ranged){u=.25-Math.sin(ph)*.3;e=.5}}
  if(mounted){u=.6;e=.9;ab=.25}
  if(SK&&!att){u=-.9;e=.3;ab=.3}
  if(GX&&wpn){if(GX==='herb'){u=.95+Math.sin(tm*7)*.22;e=.3}else if(GX==='mine'){u=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1;e=.2}else{u=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05);e=.1}}
  if(cbt&&!att){if(wkind==='staff'){if(wpn){u=.95;e=.45;ab=.18}else{u=.6;e=1.1;ab=.25}}else if(wkind==='quick'){u=.85;e=1.25;ab=.12}else if(wkind==='bow'){if(wpn){u=.6;e=.4}}else{if(wpn){u=.75;e=1.1;ab=.25}else{u=.7;e=1.05;ab=.3}}}
  if(SW){u=1.15+Math.sin(tm*6+(wpn?0:Math.PI))*.75;e=.55;ab=.22}
  if(CC==='freeze'){u=.06;e=.08;ab=.1}else if(CC==='stun'){u=.14+Math.sin(tm*3+sd)*.07;e=.18;ab=.35}
  if(att&&wpn&&wkind==='melee'&&alt){if(p<.3){const k=p/.3;u=1.1+.2*k;ab=-.2-.55*k;e=.9}else if(p<.65){const k=1-Math.pow(1-(p-.3)/.35,3);u=1.3;ab=-.75+2.15*k;e=.9-.8*k}else{const q=(p-.65)/.35;u=1.3-.8*q;ab=1.4-1.15*q;e=.1+.3*q}}
  else if(att&&wkind==='quick'){const k=Math.abs(Math.sin(p*Math.PI*2+(wpn?0:1.6)));u=.7+1.05*k;e=1.3*(1-k);ab=.06}
  else if(att&&!wpn&&wkind==='melee'){u=.95;e=.95;ab=.28}
  else if(att&&wkind==='staff'){if(wpn){if(p<.3){const k=p/.3;u=.5+1.9*k;e=.9-.2*k;ab=.22}else{const k=Math.min(1,(p-.3)/.25);u=2.4-.9*k;e=.7-.7*k;ab=.22-.14*k}}else{const k=Math.min(1,Math.max(0,(p-.25)/.25));u=.4+1.15*k;e=.9-.85*k;ab=.1}}
  else if(att&&wpn&&melee){if(p<.28){const k=p/.28;u=.1+2.9*k*k;e=.6*k}else if(p<.62){const k=1-Math.pow(1-(p-.28)/.34,3);u=3-2.1*k;e=.6-.5*k;ab=.14+.2*k}else{const q=(p-.62)/.38;u=.9-.8*q;e=.1+.2*q}}
  else if(att&&ranged){if(wpn){u=1.5;e=1.5;ab=.05}else{u=1.5;e=.02;ab=.08}}
  if(staff&&!att&&wpn&&!run&&!cbt&&!SW&&!CC){u=.45;e=.9}
  if(idleUp&&wpn&&melee&&wkind!=='quick'){u=.5;e=.95;ab=.22}
  if(tq>=0){if(wpn){const r=Math.min(1,tq/.22);u=.5+2.45*r;e=.9-.82*r;ab=.25+.1*r}else{const k=Math.min(1,tq/.25),pl=tq>.3?Math.max(0,Math.sin((tq-.3)/.7*Math.PI*2)):0;u=.55+.45*k+.55*pl;e=.4+1.25*k-.95*pl;ab=.12}}
  if(pk==='gs'){const r=Math.sin(Math.min(1,pq*1.4)*Math.PI*.5);if(!wpn){u=.6+1.9*r;e=.5-.4*r;ab=.25}else{u=.35;e=.6}}
  else if(pk==='kon'){if(wpn){if(pq<.35){const r=pq/.35;u=.5+2.5*r;e=.8-.6*r;ab=.15}else if(pq<.5){const r=(pq-.35)/.15;u=3-2.25*r;e=.2;ab=.15}else{u=.75;e=.15;ab=.12}}else{u=.5;e=.7;ab=.3}}
  if(pb&&!att){if(wpn){u=.55;e=1.35;ab=.2}else{u=1.05;e=1.25;ab=.02}}
  else if(pk==='hj'){if(wpn){const r=Math.min(1,pq/.3);u=.4+1.15*r;e=.6-.6*r;ab=.08}else{u=.3;e=.5}}
  else if(pk==='hl'){if(wpn){u=.12;e=.15;ab=.1}else{if(pq<.6){const r=Math.min(1,pq/.25);u=.4+2.55*r;e=.6-.55*r;ab=.3}else{const r=Math.min(1,(pq-.6)/.15);u=2.95-1.45*r;e=.05;ab=.3-.15*r}}}
  if(spin>0){ab=1.35;u=.2;e=.1}
  if((mon==='zomb'||mon==='swamp')&&!(att&&wpn)){u=1.35+Math.sin(tm*3+sd)*.12;e=.15;ab=.1}if((mon==='zomb'||mon==='swamp')&&att){u=1.6-.6*Math.sin(p*Math.PI);e=.1}
  if(em==='jubla'){u=2.9+Math.sin(tm*10+sd)*.12;ab=.35;e=.15}else if(em==='vinka'&&wpn){u=2.6;ab=.6+Math.sin(tm*12)*.35;e=.4}else if(em==='salut'&&wpn){u=2.3;e=2.3;ab=.5}else if(em==='peka'&&wpn){u=1.55;e=0}
  if(spell){
   const {motion,weight}=spell, a=wpn?0:3;
   u+=(motion.arms[a]-u)*weight;
   e+=(motion.arms[a+1]-e)*weight;
   ab+=(motion.arms[a+2]-ab)*weight;
  }
  const sh=PR(sd*10.2,0,50),c1=Math.cos(ab),el=PR(sd*(10.2+Math.sin(ab)*13),Math.sin(u)*13*c1,50-Math.cos(u)*13*c1),u2=u+e,ha=PR(sd*(10.2+Math.sin(ab)*13+Math.sin(ab*.7)*12),Math.sin(u)*13*c1+Math.sin(u2)*12*Math.cos(ab*.7),50-Math.cos(u)*13*c1-Math.cos(u2)*12*Math.cos(ab*.7));
  return{sd,sh,el,ha,D:sh[2]+Math.sin(u)*6*cP+.6,u}};
 const arms=[armP(-1),armP(1)];
 const dual2=lk.d2!=null&&wb==='Dolk'&&cls==='rogue';
 const weaponDraw=(a,left=false)=>{if(lk.nw||em==='vinka'||GX)return;const dx=a.ha[0]-a.el[0],dy=a.ha[1]-a.el[1];let wa=Math.atan2(dy,dx);
  const oSide=(a.ha[0]-a.sh[0]*.2)>=0?1:-1,kF=Math.max(-1,Math.min(1,sT+oSide*.6*Math.abs(cP)));if(!att&&melee)wa=cbt?-Math.PI/2+.95*sT+.3*oSide*Math.abs(cP):(idleUp&&wkind!=='quick'||run&&Math.abs(cP)>.35&&!mounted&&!sit&&!dead&&!SK&&!em&&!GX)?-Math.PI/2+.42*sT+.42*(a.ha[0]>=0?1:-1)*Math.abs(cP)+(run?Math.sin(tm*12)*.06:0):wa-.85*kF;if(tq>=0&&!att)wa=-Math.PI/2+.12*sT;if(pk==='kon'&&pq>=.35)wa=Math.PI/2-.15*sT;else if(pk==='kon')wa=-Math.PI/2+.2*sT;if(pk==='hl')wa=Math.PI/2-.35*sT;if(pk==='hj')wa=Math.atan2(dy,dx);if(staff&&!att)wa=cbt?-Math.PI/2+.55*sT:-Math.PI/2+(run?.28:.08)*sT;if(ranged&&!att)wa=-Math.PI/2-.2*sT;
  if(att&&melee&&p>.25&&p<.78){g.save();g.globalCompositeOperation='lighter';const tcol=lk.wf&&FXC[lk.wf]?FXC[lk.wf][0]:wr>=2?RAR[wr].c:'#e8f0ff';g.globalAlpha=Math.sin((p-.25)/.53*Math.PI)*.75;g.strokeStyle=tcol;g.lineWidth=9;g.lineCap='round';g.beginPath();const a0=-Math.PI/2-1.2*sT,a1=wa;g.arc(a.sh[0],a.sh[1],44,Math.min(a0,a1),Math.max(a0,a1));g.stroke();g.restore()}
  g.save();g.translate(a.ha[0],a.ha[1]);g.rotate(wa);g.scale(1.08,1.08);if(ref){const m=g.getTransform(),L=36;ref._tip=[m.a*L+m.e,m.b*L+m.f];ref._wh=[m.e,m.f]}if(ranged&&Math.sin(wa)*sT<0)g.scale(1,-1);GW(16);h2weapon(left?'Dolk':wb,left?Math.max(0,lk.d2-1):wr,left?{...lk,wf:lk.d2f,wv:lk.d2v}:lk,tm,c,W);g.shadowBlur=0;g.restore()};
 const shieldDraw=a=>{
  if(!lk.sh||dead)return;
  const os=a.ha[0]>=0?1:-1;
  g.save();g.translate(a.ha[0]+os*4.5*Math.abs(cP),a.ha[1]-3);
  g.scale(1.0*Math.max(.35,a.sh[2]>=0?1-.5*sP:.5),1.0);
  drawEquipmentShield(lk,so,stc,tab,tm,os,W);
  g.restore();
 };
 const drawArm=a=>{if(ref&&a.sd>0){const m=g.getTransform();ref._oh=[m.a*a.ha[0]+m.c*a.ha[1]+m.e,m.b*a.ha[0]+m.d*a.ha[1]+m.f]}const wpn=a.sd<0,sleeve=W||(robe?ac:plate?shadeC(ac,.05):chain?ac:leather?ac:shadeC(ac,.05));
  rigLimb(a.sh,a.el,5.4*LW,4.6*LW,sleeve,W);if(TR){h2tierPauld(TR,a.sh[0]+a.sd*1.2*Math.abs(cP),a.sh[1]-1,cP*a.sd>=0?1:-1,W,tm)}else if(xt){GW(4);h2pauld(xt,xcol,a.sh[0]+a.sd*1.2*Math.abs(cP),a.sh[1]-1,cP*a.sd>=0?1:-1,W,tm,plate&&lk.xr>=4||lk.xr>=4,lk.x?lkDesign(lk,'axlar',xt,lk.xr):null);g.shadowBlur=0}rigLimb(a.el,a.ha,4.6*LW,3.8*LW,W||(plate||lk.hd?glove:robe?ac:skin),W);h2ball(a.el,2.5,W||shadeC(sleeve,.2),W);
  if(plate||lk.hd){const bm=[a.el[0]+(a.ha[0]-a.el[0])*.45,a.el[1]+(a.ha[1]-a.el[1])*.45];h2cap(bm,[bm[0]+(a.ha[0]-a.el[0])*.15,bm[1]+(a.ha[1]-a.el[1])*.15],6,W||shadeC(glove,-.15),W);
   if(lk.hd)cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),bm[0],bm[1],.5,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W)}
  else if(leather||chain){const bm=[a.el[0]+(a.ha[0]-a.el[0])*.55,a.el[1]+(a.ha[1]-a.el[1])*.55];h2cap(bm,[bm[0]+(a.ha[0]-a.el[0])*.25,bm[1]+(a.ha[1]-a.el[1])*.25],5.3,W||'#5a3418',W)}
  if(plate)h2ball(a.el,2.7,W||shadeC(ac,.2),W);
  if(wpn&&ranged&&!att)weaponDraw(a);
  /* Robin 06:15: handen ritas FÖRE skölden — skölden täcker handen/armen där de
     överlappar (förut ritades handsken sist och syntes genom sköldens mitt).
     Handens innerkant och underarmen syns fortfarande intill skölden = greppet läses. */
  {const hx2=a.ha[0],hy2=a.ha[1],ang=Math.atan2(a.ha[1]-a.el[1],a.ha[0]-a.el[0]);g.save();g.translate(hx2,hy2);g.rotate(ang);
  g.beginPath();g.ellipse(1.8,0,3.4,2.6,0,0,7);g.fillStyle=W||glove;g.fill();g.strokeStyle=OL;g.lineWidth=1.3;g.stroke();
  if(!W){g.strokeStyle=shadeC(glove,-.35);g.lineWidth=.8;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(3.6,i*1.4);g.lineTo(6.2,i*1.4);g.stroke()}
  g.fillStyle=glove;g.beginPath();g.ellipse(.2,-3,1.7,1.1,-.5,0,7);g.fill();g.strokeStyle=OL;g.lineWidth=1;g.stroke()}
  g.restore();}
  if(!wpn&&dual2)weaponDraw(a,true);else if(!wpn&&!(pb&&!att&&cP>=0)&&!((shLate||shBack)&&a===farArm))shieldDraw(a);
  if(!wpn&&staff&&att&&p>.28&&!W){const k=Math.sin(Math.min(1,(p-.28)/.72)*Math.PI),gc=c.col||'#8fd0ff';g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.85*k;g.drawImage(spr(gc),a.ha[0]-16,a.ha[1]-16,32,32);g.restore();if(typeof gP==='function'&&ref&&Math.random()<.5)gP({x:x+a.ha[0],y:y+a.ha[1],vx:sT*80+(Math.random()-.5)*30,vy:(Math.random()-.5)*30,t:.35,c:gc,s:2.4,glow:1})}
  if(wpn&&!(ranged&&!att))weaponDraw(a);
  if(wpn&&GX){const aS=Math.atan2(a.ha[0]-a.el[0],a.ha[1]-a.el[1]);if(sT<0&&GX!=='mine'){g.save();g.translate(a.ha[0],a.ha[1]);g.scale(-1,1);gxTool(GX,0,0,-aS,tm,gph,lk,GX0);g.restore()}else gxTool(GX,a.ha[0],a.ha[1],aS,tm,gph,lk,GX0)}
};
 // ---- mantel ----
 const cape=()=>{if(lk.m==null)return;let cc=TR?shadeC(TR.a,TR.k==='robe'||cls==='paladin'?-.05:-.15):so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];if(lk.im)cc='hsl('+((tm*60)%360)+',75%,62%)';
  const gs=typeof GFX!=='undefined'?GFX.gust:0,wv=(run?Math.sin(tm*12)*3:Math.sin(tm*2)*1)+gs*Math.sin(tm*9)*3,cw=.55+.45*Math.abs(cP),tr=-sT*(run?18:8)+gs*6,top=-51,bot=-8+(run?-6:0);
  g.save();GW(64);g.translate(-sT*6,0);g.beginPath();g.moveTo(-12*cw,top);g.lineTo(12*cw,top);g.quadraticCurveTo(15*cw+tr*.4,(top+bot)/2,16*cw+tr+wv*.4,bot+wv);g.quadraticCurveTo(tr,bot+4,-16*cw+tr-wv*.4,bot-wv);g.quadraticCurveTo(-15*cw+tr*.4,(top+bot)/2,-12*cw,top);g.closePath();
  const gr=W?W:(()=>{const q=g.createLinearGradient(-16,0,16,0);q.addColorStop(0,shadeC(cc,.15));q.addColorStop(.5,cc);q.addColorStop(1,shadeC(cc,-.35));return q})();cbF(gr,2);
  if(!W){g.strokeStyle=shadeC(cc,-.35);g.lineWidth=1.2;for(const k of [-.45,0,.45]){g.beginPath();g.moveTo(k*20*cw,top+4);g.quadraticCurveTo(k*22*cw+tr*.3,(top+bot)/2,k*24*cw+tr*.8,bot)}g.stroke();g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.8;g.beginPath();g.moveTo(16*cw+tr+wv*.4,bot+wv);g.quadraticCurveTo(tr,bot+4,-16*cw+tr-wv*.4,bot-wv);g.stroke()}g.restore()};
 // ---- vingar och svans (samma som tidigare, flyttade upp till de nya axlarna) ----
 const WG=wing3(psi),wingPass=fr=>{const sides=[-1,1].filter(sd=>(WG.d[sd]>=0)===fr);if(!sides.length||dead)return;g.save();g.translate(0,-24);g.scale(1.15,1.15);
  if(lk.wt&&!lk.wg){g.save();g.translate(mounted?-sT*8:0,mounted?-9:-2);g.scale(mounted?.62:.85,mounted?.62:.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws,{sides,kx:WG.kx,ox:WG.ox,glow:!fr||sides.length===2});g.restore()}
  if(lk.wg){const s2=Math.sin(tm*20)*.15;const holy=cls==='paladin';g.fillStyle=holy?'#6a4a08':'#173a1a';g.strokeStyle=holy?'#ffd84a':'#7dff6a';g.lineWidth=1.5;for(const sd of sides){const k=WG.kx[sd],o=WG.ox[sd]*.85;g.beginPath();g.moveTo(o,-26);g.quadraticCurveTo(o+28*k,-58-s2*20,o+38*k,-24);g.lineTo(o+25*k,-28);g.lineTo(o+27*k,-12);g.lineTo(o+14*k,-22);g.closePath();g.fill();g.stroke()}}g.restore()};
 const tail=()=>{if(ap[7]){g.save();g.translate(0,-14);g.scale(1.2,1.2);drawTail(ap[7],hcol,tm,mv,psi);g.restore()}};
 // ---- bål ----
 const hwAt=(lw,d)=>lw*Math.abs(cP)+d*sP;
 const lv=fem?[[50,9.4],[45,8.6],[35,5.6],[29,8]]:[[50,10.4],[45,9.4],[35,6.6],[29,7.4]],dp=[6.4,6.8,5.4,6];
 const torso=()=>{const pts=lv.map(([h,w],i)=>[hwAt(w,dp[i]),-h]);GW(8);
  // trapetsmuskel: hudsluttning nacke→axlar, bakom torson så kragen täcker basen
  g.beginPath();g.moveTo(-10,-50);g.lineTo(10,-50);g.lineTo(4,-60);g.lineTo(-4,-60);g.closePath();g.fillStyle=W||skin;g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();
  // hals: kort och bred, bakom torson (riggens fix — ingen påklistrad pelare)
  h2cap([sT*1.2,-50],[sT*1.6,-59],7,W||skinS,W);
  g.beginPath();g.moveTo(-10.5,-50);g.quadraticCurveTo(-11,-44,-9.5,-38);g.quadraticCurveTo(-7.2,-33,-8.6,-29);g.quadraticCurveTo(0,-27.5,8.6,-29);g.quadraticCurveTo(7.2,-33,9.5,-38);g.quadraticCurveTo(11,-44,10.5,-50);g.quadraticCurveTo(0,-60,-10.5,-50);g.closePath();
  const w0=pts[0][0]+2;let fill=W;if(!W){if(typeof FIGLOD!=='undefined'&&FIGLOD)fill=ac;else{fill=g.createLinearGradient(-w0,0,w0,0);fill.addColorStop(0,acH);fill.addColorStop(.45,ac);fill.addColorStop(1,acS)}}cbF(fill,2.2);g.shadowBlur=0;
  if(W)return;g.save();g.clip();const fc=6*sT,front=cP>-.15,b=Math.abs(cP);
  if(front){g.fillStyle='rgba(0,0,0,.10)';g.beginPath();g.ellipse(fc-4.5*b,-44,2.6,3.4,.2,0,7);g.ellipse(fc+4.5*b,-44,2.6,3.4,-.2,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=.9;for(const k of [-.45,.45]){g.beginPath();g.moveTo(fc+k*12*b,-48);g.quadraticCurveTo(fc+k*10*b,-40,fc+k*9*b,-31);g.stroke()}}
  if(mon==='skel'){g.fillStyle='#2a2018';g.fillRect(-20,-52,40,24);g.strokeStyle=W||rc.skin;g.lineWidth=2.4;g.beginPath();g.moveTo(fc,-50);g.lineTo(fc,-29);g.stroke();for(let i=0;i<4;i++){const hh=-47+i*3.8,w2=(9-i*1.2)*b+2*sP;g.beginPath();g.moveTo(fc-w2,hh+1.5);g.quadraticCurveTo(fc,hh-1.5,fc+w2,hh+1.5);g.stroke()}}
  else if(mon==='demon'||mon==='swamp'){g.strokeStyle=shadeC(ac,-.4);g.lineWidth=1.2;if(front){for(const s2 of [-1,1]){g.beginPath();g.moveTo(fc+s2*1,-48);g.quadraticCurveTo(fc+s2*9*b,-48,fc+s2*9*b,-42);g.stroke()}for(let i=0;i<3;i++){g.beginPath();g.moveTo(fc-4*b,-39+i*3);g.lineTo(fc+4*b,-39+i*3);g.stroke()}g.beginPath();g.moveTo(fc,-41);g.lineTo(fc,-31);g.stroke()}}
  else if(mon==='zomb'){g.fillStyle=W||'#8a9a6a';for(const [xx,yy,rr] of [[-5,-44,2.6],[4,-38,3],[-2,-34,2]]){g.beginPath();g.ellipse(fc+xx*b,yy,rr*b+.5,rr*.7,0,0,7);g.fill()}g.strokeStyle='#3a3020';g.lineWidth=1;g.beginPath();g.moveTo(fc+6*b,-31);g.lineTo(fc+4*b,-36);g.lineTo(fc+8*b,-34);g.stroke()}
  else if(plate){g.strokeStyle=shadeC(ac,-.45);g.lineWidth=1.3;if(front){g.beginPath();g.moveTo(fc,-49);g.lineTo(fc,-34);g.stroke();for(const s of [-1,1]){g.beginPath();g.moveTo(fc+s*1.5,-48);g.quadraticCurveTo(fc+s*10*b,-47,fc+s*11*b,-40);g.stroke()}
    for(let i=0;i<3;i++){const hh=-38+i*2.6;g.beginPath();g.moveTo(fc-7.5*b,hh);g.quadraticCurveTo(fc,hh+1.6,fc+7.5*b,hh);g.stroke()}g.fillStyle='#ffffff66';g.beginPath();g.ellipse(fc-5*b-2*sT,-45,2.4,4.2,.35,0,7);g.fill()}
   g.fillStyle=shadeC(ac,-.5);for(const s of [-1,1])for(const hh of [-48,-42,-36]){g.beginPath();g.arc(fc+s*(hwAt(lv[0][1],dp[0])-3)*(hh<-45?1:.75),hh,.9,0,7);g.fill()}}
  else if(chain){g.fillStyle='rgba(255,255,255,.28)';for(let yy=-50;yy<-30;yy+=2.4)for(let xx=-14;xx<14;xx+=2.4)g.fillRect(xx+(Math.round(yy)%2?1.2:0),yy,1.1,1.1);
   if(front){g.fillStyle=tab;g.beginPath();g.moveTo(fc-4.5*b-1,-49);g.lineTo(fc+4.5*b+1,-49);g.lineTo(fc+4*b+1,-30);g.lineTo(fc-4*b-1,-30);g.closePath();g.fill();g.strokeStyle=trim;g.lineWidth=1.2;g.stroke();g.fillStyle=trim;g.beginPath();g.arc(fc,-42,2,0,7);g.fill()}}
  else if(leather){g.strokeStyle=shadeC(ac,-.45);g.setLineDash([1.6,1.6]);g.lineWidth=.9;for(const s of [-1,1]){g.beginPath();g.moveTo(fc+s*8*b,-49);g.quadraticCurveTo(fc+s*9*b,-40,fc+s*6*b,-31);g.stroke()}g.setLineDash([]);
   if(front){g.strokeStyle='#3a1e0c';g.lineWidth=2.6;g.beginPath();g.moveTo(fc-10*b,-49);g.lineTo(fc+8*b,-33);g.stroke();g.fillStyle=trim;g.fillRect(fc-1.5,-42,3,3)}}
  else if(robe){g.strokeStyle=trim;g.lineWidth=2;if(front){g.beginPath();g.moveTo(fc-5*b,-50);g.lineTo(fc,-38);g.lineTo(fc+5*b,-50);g.stroke();g.beginPath();g.moveTo(fc,-38);g.lineTo(fc,-30);g.stroke()}}
  else if(so){g.strokeStyle=stc;g.lineWidth=2;g.shadowColor=stc;g.shadowBlur=4;if(front){g.beginPath();g.moveTo(fc,-49);g.lineTo(fc,-31);g.moveTo(fc-7*b,-43);g.lineTo(fc+7*b,-43);g.stroke()}g.shadowBlur=0}
  else{if(front){g.fillStyle='#c9b38a';g.beginPath();g.moveTo(fc-4*b,-54);g.lineTo(fc,-48);g.lineTo(fc+4*b,-54);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.moveTo(fc-7*b,-31.5);g.lineTo(fc+7*b,-31.5);g.stroke()}g.fillStyle='#2e2a33';g.fillRect(-7.5,-32.5,15,4.5)}
  if(!TR&&lk.a&&front&&cP>-.15)cbDesignOrn(lkDesign(lk,'rustning',lk.a,lk.ar),fc,-42,.78*Math.max(.4,b),lk.ar>=1?RAR[lk.ar].c:'#e2b04d',W);
  if(TR){if(front)h2emblem(TR,fc,-43,b,W,tm);if(!W){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=TR.g;g.globalAlpha=.45+.2*Math.sin(tm*2);g.lineWidth=1.4;const w0=hwAt(lv[0][1],dp[0])-1.2,w2=hwAt(lv[2][1],dp[2])-.8;for(const s2 of [-1,1]){g.beginPath();g.moveTo(s2*w0,-49);g.quadraticCurveTo(s2*(w2+2),-40,s2*w2,-34);g.stroke()}g.restore()}}
  // kantljus och mjuk skugga nedtill
  const rg=g.createLinearGradient(0,-50,0,-29);rg.addColorStop(0,'rgba(255,240,210,.18)');rg.addColorStop(.6,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=rg;g.fillRect(-20,-52,40,24);g.restore();
  // bälte
  const bw2=hwAt(lv[3][1]+.3,dp[3]);cbRR(-bw2-.5,-33,bw2*2+1,4,1.5);cbF(W||'#3a2214',1.6);const bk=PR(0,5.5,31);if(bk[2]>0){g.save();g.translate(bk[0],-31);g.scale(.4+.6*Math.abs(cP),1);cbRR(-2.6,-2.4,5.2,4.8,1);cbF(W||(so?stc:lk.ar>=2?RAR[lk.ar].c:'#e2b53a'),1.2);g.restore()}
  // rustningskjol / rock
  if(robe||plate||chain){const sk=robe?24:9,top=-29,bw3=hwAt(7.8,4.8),bw4=bw3+(robe?6:2.5);g.beginPath();g.moveTo(-bw3,top);g.lineTo(bw3,top);const sway=run?Math.sin(ph*2)*2:0;g.lineTo(bw4+sway,top+sk);g.quadraticCurveTo(0,top+sk+2,-bw4+sway,top+sk);g.closePath();
   cbF(W||(robe?ac:plate?shadeC(ac,-.08):tab),1.8);if(!W){g.strokeStyle=trim;g.lineWidth=1.6;g.beginPath();g.moveTo(bw4+sway,top+sk);g.quadraticCurveTo(0,top+sk+2,-bw4+sway,top+sk);g.stroke();if(robe){g.strokeStyle=shadeC(ac,-.35);g.lineWidth=1;for(const k of [-.5,0,.5]){g.beginPath();g.moveTo(k*bw3,top+2);g.lineTo(k*bw4+sway,top+sk-1);g.stroke()}}}}
 };
 // ---- huvud: rig-stil (haka -59, hjässa -71) i samma 72-enhetsram ----
 const head=()=>{const HS=.68,tw2=9,hx=sT*2,hy=-64+(run?-Math.abs(Math.sin(ph))*.5:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(hx,hy);g.scale(HS,HS);if(att&&melee)g.rotate(p<.3?-.05:.04);if(ap[6])h2horns(ap[6],psi,-1,W);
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
  g.save();g.beginPath();g.roundRect(-11.5,-13.5,23,24,7);g.clip();
  const tp=ap[3]|0,ei=ap[4]|0,ec=EC[ei],blink=Math.sin(tm*.9+((cls||'').length))>.985,ey=-1.5;
  if(tp===3){g.fillStyle='#e8e1cf';cbRR(face.x-10*Math.max(.4,fz),-6,20*Math.max(.4,fz),9,4);g.fill()}
  for(const e of [eL,eR]){if(e.z<.12)continue;const w=Math.max(.35,e.z);if(blink){g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(e.x-1.8*w,ey);g.lineTo(e.x+1.8*w,ey);g.stroke();continue}
   if(fxGear?.rage){g.shadowColor='#ff140a';g.shadowBlur=7;g.fillStyle='#ff2112';g.beginPath();g.ellipse(e.x,ey,2.7*w,2.6,0,0,7);g.fill();g.shadowBlur=0;continue}
   if(ei>=3){g.shadowColor=ec;g.shadowBlur=6}g.fillStyle=ei===0?'#1a1010':shadeC(ec,-.55);g.beginPath();g.ellipse(e.x,ey,1.7*w*Math.max(.5,Math.abs(fz)),2.5,0,0,7);g.fill();g.shadowBlur=0;
   if(ei>0){g.fillStyle=ec;g.beginPath();g.ellipse(e.x,ey+.8,1.05*w*Math.max(.5,Math.abs(fz)),1.2,0,0,7);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(e.x+.6*w,ey-1,.65,0,7);g.fill();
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
  g.restore();
  if(bdN){g.save();if(sP>.2){g.beginPath();g.rect(-16,-1+sP*3.2,32,30);g.clip()}bdT();cbBeard2(bdN,W||hcol,hcolS,hcolH,fz>.3);g.restore()}}
 const hrc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;if(lk.h)GW(2);
 if(lk.h){if(lk.h==='Hjälm'&&face.z<.25&&hs!==1){const nz=Math.min(1,(.25-face.z)/.6);if(hs===3){cbRR(-11.5,-6,23,6+9*nz,[0,0,7,7]);cbF(W||skinS,1.8);if(!W){cbRR(-2.2,-6,4.4,6+9*nz,[0,0,2,2]);cbF(hcol,1)}}else if(hs!==4){cbRR(-11.5,-6,23,(hs===0?4:6)+9*nz,[0,0,7,7]);cbF(W||hcol,1.8)}else{g.fillStyle=skinS;g.globalAlpha*=.5;cbRR(-11.5,-2,23,12,[0,0,7,7]);g.fill();g.globalAlpha/=.5}}if(hs===1&&lk.h==='Hjälm'&&face.z>-.35){g.save();g.globalAlpha*=Math.min(1,(face.z+.35)/.55);for(const s of[-1,1]){const r=cbRot(s*Math.PI/2,psi,11.6);if(r.z<-.3)continue;g.beginPath();g.moveTo(r.x-2.4,-7);g.quadraticCurveTo(r.x-3,4,r.x-1.4,13);g.lineTo(r.x+.2,10.5);g.lineTo(r.x+1.6,14);g.quadraticCurveTo(r.x+2.8,3,r.x+2.4,-7);g.closePath();cbF(W||hcol,1.7)}g.restore()}if(hs===5&&lk.h==='Hjälm')cbBraids(psi,hcol,hcolS,hcolH,tm,mv,W);cbHat2(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hrc,tm,lk,face,fz,sT,sP,psi,W)}
 else if(hs!==4){
  if(hs===3){g.save();g.scale(.25+.5*Math.abs(sT),.85);g.beginPath();g.moveTo(-14,-10);g.lineTo(-18,-18);g.lineTo(-11,-16);g.lineTo(-12,-23);g.lineTo(-5,-19);g.lineTo(-2,-26);g.lineTo(3,-20);g.lineTo(9,-24);g.lineTo(10,-17);g.lineTo(16,-19);g.lineTo(14,-9);g.quadraticCurveTo(0,-15,-14,-10);g.closePath();cbF(W||hcol,1.4);g.restore()}
  else{cbHairCap(psi,W||hcol,hcolH,hs,face);
   if(hs===1){for(const s of [-1,1]){const r=cbRot(s*Math.PI/2,psi,11);if(r.z<.12)continue;cbRR(r.x-2,-6,4,14,2);cbF(W||hcol,1.8)}}
   if(hs===2){const pt=cbRot(Math.PI,psi,12);if(pt.z>=0){const sw3=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6;g.beginPath();g.ellipse(pt.x+sw3,2,4.6,10.5,.25,0,7);cbF(W||hcol,1.8);g.fillStyle='#d9a441';g.fillRect(pt.x+sw3-1.8,-8.5,3.6,2.8)}}
   if(hs===5)cbBraids(psi,hcol,hcolS,hcolH,tm,mv,W)}}
 g.shadowBlur=0;if(ap[6])h2horns(ap[6],psi,1,W)
 g.restore();

 };
 // ---- ordning (riggens hand-fix): bortre armen före ben/torso, nära armen sist, huvudet sist ----
 if(cP>=0)cape();wingPass(false);if(cP>=0)tail();
 const farArm=arms[0].D<=arms[1].D?arms[0]:arms[1],nearArm=farArm===arms[0]?arms[1]:arms[0];
 // Robin 13:08: framifrån ska skölden ligga framför kroppen även när sköldarmen räknas som bortre armen
 const shLate=!!lk.sh&&!dead&&!back&&cP>.25&&farArm.sd>0&&!(pb&&!att&&cP>=0);
 /* Robin 06:17: bakre halvan (120–220°) ritas skölden sist av kroppsdelarna,
    efter båda armarna — annars syns armar/händer bakom/genom skölden vid
    ridning (galopp/idle) och till fots, eftersom nära armen ritas efter torson. */
 const shBack=!!lk.sh&&!dead&&cP<-.2&&farArm.sd>0;
 drawArm(farArm);
 const legSorted=legs.slice().sort((a,b)=>a.D-b.D);for(const l of legSorted)drawLeg(l);
 torso();
 if(shLate){g.save();shieldDraw(farArm);g.restore()}
 drawArm(nearArm);
 if(cP<0){cape();tail()}wingPass(true);
 if(shBack){g.save();shieldDraw(farArm);g.restore()}
 head();
 if(pb&&!att&&cP>=0){const a=arms.find(a=>a.sd>0);if(a){g.save();shieldDraw(a);g.restore()}}
 if(SW){g.save();const wy=-32+Math.sin(tm*2.5)*1.5;g.fillStyle='rgba(38,110,150,.38)';g.beginPath();g.moveTo(-26,wy);g.quadraticCurveTo(-13,wy-2.5+Math.sin(tm*3.1)*1.2,0,wy);g.quadraticCurveTo(13,wy+2.5+Math.sin(tm*2.7)*1.2,26,wy);g.lineTo(26,16);g.lineTo(-26,16);g.closePath();g.fill();g.strokeStyle='rgba(215,238,255,.75)';g.lineWidth=1.4;g.beginPath();g.moveTo(-26,wy);g.quadraticCurveTo(-13,wy-2.5+Math.sin(tm*3.1)*1.2,0,wy);g.quadraticCurveTo(13,wy+2.5+Math.sin(tm*2.7)*1.2,26,wy);g.stroke();g.restore()}
 if(mFront&&mT){g.save();g.setTransform(mT);mFront();g.restore()}
 /* Rollback till v544 (Robin 12:14): ingen omritning av ridben efter mountens framre pass. */
 g.restore()}
let H2OLD=0;
/* ---------- v187 simma/stun/freeze: markering runt hjälten ---------- */
{const _dh2cc=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const r=_dh2cc.apply(this,arguments);
 try{if(lk&&!dead&&typeof bfGlyph==='function'){
  if(lk.cc==='stun'){g.save();g.translate(x,y-64);for(let k=0;k<3;k++){const a=tm*1.6+k*2.094;g.save();g.translate(Math.cos(a)*17,Math.sin(a)*9-2);g.rotate(a);g.shadowColor='#ffd34d';g.shadowBlur=6;bfGlyph(g,'stjarna',11,'#ffd34d');g.restore()}g.restore()}
  else if(lk.cc==='freeze'){g.save();g.translate(x,y-40);g.shadowColor='#bfe8ff';g.shadowBlur=8;bfGlyph(g,'flinga',22,'#bfe8ff');g.restore();
   g.save();g.translate(x,y-38);g.fillStyle='rgba(191,232,255,.16)';g.beginPath();g.ellipse(0,0,17,24,0,0,7);g.fill();g.restore();
   for(const s of [-1,1]){g.save();g.translate(x+s*13,y-48);g.rotate(s*.5);g.fillStyle='rgba(223,242,255,.9)';g.beginPath();g.moveTo(0,-7);g.lineTo(3.4,2);g.lineTo(-3.4,2);g.closePath();g.fill();g.restore()}}}
 }catch(e){}return r}}
/* ---------- /v187 simma/stun/freeze ---------- */
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const l=lk||{};
 const player=!ref||ref===P||peers.get(ref.id)===ref;
 /* Robin 2026-12-15 12:51: arenabottar (arb/ai) och Valvets prövnings
    partymedlemmar/ghost (_pvFig) hade gamla figuren (drawHero2) medan
    spelaren har nya — samma renderer för dem också. */
 if((player||ref.arb||ref.ai||ref._pvFig)&&!l.mon)return drawPhonePoseHero.apply(this,arguments);
 if(H2OLD||(typeof SETG!=='undefined'&&SETG.oldFig))return drawHeroOld.apply(this,arguments);
 if(typeof SETG!=='undefined'&&SETG.rigFig===0)return drawHero2Old.apply(this,arguments);
 return drawHero2.apply(this,arguments)};

{const _dp=drawPortrait;drawPortrait=function(){H2OLD=1;try{return _dp.apply(this,arguments)}finally{H2OLD=0}}}
if(typeof drawPrevOn==='function'){const _pv=drawPrevOn;drawPrevOn=function(){H2K=.8;try{return _pv.apply(this,arguments)}finally{H2K=1}}}
/* ---------- grannzonen syns bortom kanten, så världen hänger ihop ---------- */
function wNbDraw(tm){if(!Z||!Z.exits||Z.inside||(typeof GM!=='undefined'&&GM.on))return;const N=Z.N;
 const vx0=Math.floor(camX/T)-1,vx1=Math.ceil((camX+W)/T)+1,vy0=Math.floor(camY/T)-1,vy1=Math.ceil((camY+H)/T)+2;
 if(vx0>=0&&vy0>=0&&vx1<N&&vy1<N)return;
 // yttre kanter utan granne: havet fortsätter utanför kartan
 if(WGR[Z.z]&&!(typeof WLAVA!=='undefined'&&WLAVA.has(Z.z)))for(const d of ['n','s','e','w']){if(WGR[Z.z][d])continue;let tx0,tx1,ty0,ty1;
  if(d==='n'){if(vy0>=0)continue;tx0=Math.max(0,vx0);tx1=Math.min(N-1,vx1);ty0=vy0;ty1=-1}else if(d==='s'){if(vy1<N)continue;tx0=Math.max(0,vx0);tx1=Math.min(N-1,vx1);ty0=N;ty1=vy1}else if(d==='w'){if(vx0>=0)continue;ty0=Math.max(0,vy0);ty1=Math.min(N-1,vy1);tx0=vx0;tx1=-1}else{if(vx1<N)continue;ty0=Math.max(0,vy0);ty1=Math.min(N-1,vy1);tx0=N;tx1=vx1}
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++)waterTile(tx*T,ty*T,tx,ty,tm);
  g.save();let gr;if(d==='n')gr=g.createLinearGradient(0,0,0,ty0*T);else if(d==='s')gr=g.createLinearGradient(0,N*T,0,(ty1+1)*T);else if(d==='w')gr=g.createLinearGradient(0,0,tx0*T,0);else gr=g.createLinearGradient(N*T,0,(tx1+1)*T,0);
  gr.addColorStop(0,'rgba(5,10,16,0)');gr.addColorStop(1,'rgba(5,10,16,.6)');g.fillStyle=gr;g.fillRect(Math.min(tx0,tx1)*T,Math.min(ty0,ty1)*T,(Math.abs(tx1-tx0)+1)*T,(Math.abs(ty1-ty0)+1)*T);g.restore()}
 for(const e of Z.exits){if(!e.to||!WGR[Z.z]||WGR[Z.z][e.d]!==e.to)continue;const d=e.d;
  let tx0,tx1,ty0,ty1;if(d==='n'){if(vy0>=0)continue;tx0=Math.max(0,vx0);tx1=Math.min(N-1,vx1);ty0=vy0;ty1=-1}else if(d==='s'){if(vy1<N)continue;tx0=Math.max(0,vx0);tx1=Math.min(N-1,vx1);ty0=N;ty1=vy1}else if(d==='w'){if(vx0>=0)continue;ty0=Math.max(0,vy0);ty1=Math.min(N-1,vy1);tx0=vx0;tx1=-1}else{if(vx1<N)continue;ty0=Math.max(0,vy0);ty1=Math.min(N-1,vy1);tx0=N;tx1=vx1}
  // streaming steg 2 (v207): grannen genereras först när spelaren är ≤15 rutor från kanten.
  // Tills dess ritas remsan från vårt eget kantband (wEdgeBand gör bandet byte-identiskt på
  // båda sidor ≤12 rutor djupt för fulla kanter; djupare än så kläms till rad 11). Utan granne:
  // ingen dekor, bara terräng + samma dimma som vanligt. För stads-kanter (inget band) är
  // speglingen approximativ — men stadskanten är tvungen land 7–8 rutor djupt, så det ser rätt ut.
  const _ptx=(typeof P!=='undefined'&&P)?P.x/T:1e9,_pty=(typeof P!=='undefined'&&P)?P.y/T:1e9;
  const _pd=d==='n'?_pty:d==='s'?N-1-_pty:d==='w'?_ptx:N-1-_ptx;
  let Zt=null;if(_pd<=15){try{Zt=getZone(e.to)}catch(er){}}
  if(!Zt||!Zt.M){ // fallback: spegla eget kantband ut över kanten
   for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){let k;if(d==='n')k=-1-ty;else if(d==='s')k=ty-N;else if(d==='w')k=-1-tx;else k=tx-N;if(k<0)continue;const kk=Math.min(k,11);let mx,my;if(d==='n'){mx=tx;my=kk}else if(d==='s'){mx=tx;my=N-1-kk}else if(d==='w'){mx=kk;my=ty}else{mx=N-1-kk;my=ty}if(mx<0||my<0||mx>=N||my>=N)continue;const v=Z.M[my*N+mx],sx=tx*T,sy=ty*T;if(v===0)floorTile(sx,sy,mx,my);else if(v===3)waterTile(sx,sy,mx,my,tm);else wallTile(sx,sy,mx,my,tm)}
   g.save();let gr;if(d==='n'){gr=g.createLinearGradient(0,0,0,ty0*T)}else if(d==='s'){gr=g.createLinearGradient(0,N*T,0,(ty1+1)*T)}else if(d==='w'){gr=g.createLinearGradient(0,0,tx0*T,0)}else{gr=g.createLinearGradient(N*T,0,(tx1+1)*T,0)}
   gr.addColorStop(0,'rgba(10,8,12,0)');gr.addColorStop(.25,'rgba(10,8,12,0)');gr.addColorStop(1,'rgba(10,8,12,.5)');g.fillStyle=gr;if(d==='n'||d==='s')g.fillRect(tx0*T,Math.min(ty0,ty1)*T,(tx1-tx0+1)*T,(ty1-ty0+1)*T);else g.fillRect(Math.min(tx0,tx1)*T,ty0*T,(tx1-tx0+1)*T,(ty1-ty0+1)*T);g.restore();continue}
  const Nt=Zt.N,od=WOPP[d],gx=(Zt.exits||[]).find(x=>x.d===od);if(!gx)continue;
  const map=a=>e.full&&gx.full?a*Nt/N:gx.c+.5+(a-(e.c+.5));
  const Zs=Z;Z=Zt;try{
   for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++){let ntx,nty;if(d==='n'||d==='s'){ntx=Math.floor(map(tx+.5));nty=d==='n'?Nt+ty:ty-N}else{nty=Math.floor(map(ty+.5));ntx=d==='w'?Nt+tx:tx-N}
    if(ntx<0||nty<0||ntx>=Nt||nty>=Nt){if(Zs.z==='egypt')waterTile(tx*T,ty*T,tx,ty,tm);continue}const v=Zt.M[nty*Nt+ntx],sx=tx*T,sy=ty*T;if(v===0)floorTile(sx,sy,ntx,nty);else if(v===3)waterTile(sx,sy,ntx,nty,tm);else wallTile(sx,sy,ntx,nty,tm)}
   // mjuk övergång: grannzonens mark tonas in en bit på vår sida
   const B=5,ZsM=Zs.M,fl=v=>v===0||v===3;
   for(let k=0;k<B;k++){const al=.6*Math.pow(1-(k+.5)/B,1.2);if(al<.02)continue;g.globalAlpha=al;
    const lo=d==='n'||d==='s'?tx0:ty0,hi=d==='n'||d==='s'?tx1:ty1;
    for(let q=lo;q<=hi;q++){let tx,ty,ntx,nty;if(d==='n'||d==='s'){tx=q;ty=d==='n'?k:N-1-k;ntx=Math.floor(map(q+.5));nty=d==='n'?Nt-1-k:k}else{ty=q;tx=d==='w'?k:N-1-k;nty=Math.floor(map(q+.5));ntx=d==='w'?Nt-1-k:k}
     if(ntx<0||nty<0||ntx>=Nt||nty>=Nt||tx<0||ty<0||tx>=N||ty>=N)continue;const vn=Zt.M[nty*Nt+ntx];if(!fl(vn)||!fl(ZsM[ty*N+tx]))continue;if(vn===0)floorTile(tx*T,ty*T,ntx,nty);else waterTile(tx*T,ty*T,ntx,nty,tm)}}
   g.globalAlpha=1;
   // träd och sten från grannzonen
   if(Zt.decor){const inv=a=>e.full&&gx.full?a*N/Nt:(a-(gx.c+.5))+e.c+.5;for(const dc of Zt.decor){let wx,wy;if(d==='n'||d==='s'){wx=inv(dc.x/T)*T;wy=d==='n'?dc.y-Nt*T:dc.y+N*T}else{wy=inv(dc.y/T)*T;wx=d==='w'?dc.x-Nt*T:dc.x+N*T}
     if(wx<camX-120||wx>camX+W+120||wy<camY-60||wy>camY+H+160)continue;if((d==='n'&&wy>0)||(d==='s'&&wy<N*T)||(d==='w'&&wx>0)||(d==='e'&&wx<N*T))continue;try{drawDecor(Object.assign({},dc,{x:wx,y:wy}),tm)}catch(er){}}}
   // v237 · båten syns i grannremsan när den korsar kanten (annars "teleporterade" den sig)
   if(typeof BOATS!=='undefined'&&typeof drawBoat==='function')for(const b of BOATS){if(b.z!==e.to)continue;
    let wx,wy;const bx=b.x/T,by=b.y/T,invB=a=>e.full&&gx.full?a*N/Nt:e.c+.5+(a-(gx.c+.5));
    if(d==='n'){if(by<Nt-6)continue;wx=invB(bx)*T;wy=b.y-Nt*T}
    else if(d==='s'){if(by>6)continue;wx=invB(bx)*T;wy=b.y+N*T}
    else if(d==='w'){if(bx<Nt-6)continue;wy=invB(by)*T;wx=b.x-Nt*T}
    else{if(bx>6)continue;wy=invB(by)*T;wx=b.x+N*T}
    if(wx<camX-140||wx>camX+W+140||wy<camY-140||wy>camY+H+140)continue;
    drawBoat({x:wx,y:wy,hd:b.hd},tm)}
  }finally{Z=Zs}
  // och vår mark tonas ut en bit in på grannens sida
  {const B=5,fl=v=>v===0||v===3;for(let k=0;k<B;k++){const al=.6*Math.pow(1-(k+.5)/B,1.2);if(al<.02)continue;g.globalAlpha=al;const lo=d==='n'||d==='s'?tx0:ty0,hi=d==='n'||d==='s'?tx1:ty1;
   for(let q=lo;q<=hi;q++){let tx,ty,sx,sy,ntx,nty;if(d==='n'||d==='s'){tx=q;ty=d==='n'?k:N-1-k;sx=q;sy=d==='n'?-1-k:N+k;ntx=Math.floor(map(q+.5));nty=d==='n'?Nt-1-k:k}else{ty=q;tx=d==='w'?k:N-1-k;sy=q;sx=d==='w'?-1-k:N+k;nty=Math.floor(map(q+.5));ntx=d==='w'?Nt-1-k:k}
    if(tx<0||ty<0||tx>=N||ty>=N||ntx<0||nty<0||ntx>=Nt||nty>=Nt)continue;const v=Z.M[ty*N+tx];if(!fl(v)||!fl(Zt.M[nty*Nt+ntx]))continue;if(v===0)floorTile(sx*T,sy*T,tx,ty);else waterTile(sx*T,sy*T,tx,ty,tm)}}g.globalAlpha=1}
  // svag dimma så man ser att det är en annan zon längre bort
  g.save();let gr;if(d==='n'){gr=g.createLinearGradient(0,0,0,ty0*T);}else if(d==='s'){gr=g.createLinearGradient(0,N*T,0,(ty1+1)*T)}else if(d==='w'){gr=g.createLinearGradient(0,0,tx0*T,0)}else{gr=g.createLinearGradient(N*T,0,(tx1+1)*T,0)}
  gr.addColorStop(0,'rgba(10,8,12,0)');gr.addColorStop(.25,'rgba(10,8,12,0)');gr.addColorStop(1,'rgba(10,8,12,.5)');g.fillStyle=gr;if(d==='n'||d==='s')g.fillRect(tx0*T,Math.min(ty0,ty1)*T,(tx1-tx0+1)*T,(ty1-ty0+1)*T);else g.fillRect(Math.min(tx0,tx1)*T,ty0*T,(tx1-tx0+1)*T,(ty1-ty0+1)*T);g.restore()}}
{const _fN=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){try{wNbDraw(tm)}catch(e){}const ex=Z&&Z.exits;if(ex)Z.exits=null;try{_fN(x0,x1,y0,y1,tm)}finally{if(ex)Z.exits=ex}}}

/* ---------- minikartan: grannzonen syns bortom kanten med mjuk övergång ---------- */
function miniNb(){if(!Z||!Z.exits||!Z.mm||Z.inside)return;const s=208,span=40,k=s/span,mp=typeof miniPos==='function'?miniPos():{x:P.x,y:P.y},tx=mp.x/T,ty=mp.y/T,N=Z.N;
 if(tx>span/2+2&&ty>span/2+2&&tx<N-span/2-2&&ty<N-span/2-2)return;
 const X=x=>(x-tx)*k+s/2,Y=y=>(y-ty)*k+s/2,B=5;
 for(const e of Z.exits){if(!e.to||!WGR[Z.z]||WGR[Z.z][e.d]!==e.to)continue;const d=e.d;
  if(d==='n'&&ty>span/2+1||d==='s'&&ty<N-span/2-1||d==='w'&&tx>span/2+1||d==='e'&&tx<N-span/2-1)continue;
  // streaming steg 2 (v207): samma 15-rutorsgräns som wNbDraw — tills grannen genererats
  // speglas vårt eget kantband (12 rutor) i minimapen i stället för grannens mm.
  // Grannens kant rad Nt-1-k är byte-identisk med vår rad k (wEdgeBand, fulla kanter).
  const _pd=d==='n'?ty:d==='s'?N-ty:d==='w'?tx:N-tx;
  let Zt=null;if(_pd<=15){try{Zt=getZone(e.to)}catch(er){}}
  if(!Zt||!Zt.mm){mc.save();mc.beginPath();
   if(d==='n')mc.rect(X(0),Y(-12),N*k,12*k);else if(d==='s')mc.rect(X(0),Y(N),N*k,12*k);else if(d==='w')mc.rect(X(-12),Y(0),12*k,N*k);else mc.rect(X(N),Y(0),12*k,N*k);mc.clip();
   for(let i=0;i<12;i++){if(d==='n')mc.drawImage(Z.mm,0,i,N,1,X(0),Y(-1-i),N*k,k);else if(d==='s')mc.drawImage(Z.mm,0,N-1-i,N,1,X(0),Y(N+i),N*k,k);else if(d==='w')mc.drawImage(Z.mm,i,0,1,N,X(-1-i),Y(0),k,N*k);else mc.drawImage(Z.mm,N-1-i,0,1,N,X(N+i),Y(0),k,N*k)}
   mc.restore();continue}
  const Nt=Zt.N,gx=(Zt.exits||[]).find(x=>x.d===WOPP[d]);if(!gx)continue;
  const full=e.full&&gx.full,sc=full?N/Nt:1,off=full?0:(gx.c-e.c);// grannens koordinat längs kanten = vår*1/sc + off
  mc.save();mc.beginPath();if(d==='n')mc.rect(X(0),Y(-Nt),N*k,Nt*k);else if(d==='s')mc.rect(X(0),Y(N),N*k,Nt*k);else if(d==='w')mc.rect(X(-Nt),Y(0),Nt*k,N*k);else mc.rect(X(N),Y(0),Nt*k,N*k);mc.clip();
  if(d==='n'||d==='s'){const x0=-off*sc,y0=d==='n'?-Nt:N;mc.drawImage(Zt.mm,0,0,Nt,Nt,X(x0),Y(y0),Nt*sc*k,Nt*k)}else{const y0=-off*sc,x0=d==='w'?-Nt:N;mc.drawImage(Zt.mm,0,0,Nt,Nt,X(x0),Y(y0),Nt*k,Nt*sc*k)}
  mc.restore();
  // mjuk övergång: båda kartorna speglas en bit in i varandra med avtagande styrka
  mc.save();for(let i=0;i<B;i++){mc.globalAlpha=.6*Math.pow(1-(i+.5)/B,1.2);
   if(d==='n'){mc.drawImage(Zt.mm,0,Nt-1-i,Nt,1,X(-off*sc),Y(i),Nt*sc*k,k);mc.drawImage(Z.mm,0,i,N,1,X(0),Y(-1-i),N*k,k)}
   else if(d==='s'){mc.drawImage(Zt.mm,0,i,Nt,1,X(-off*sc),Y(N-1-i),Nt*sc*k,k);mc.drawImage(Z.mm,0,N-1-i,N,1,X(0),Y(N+i),N*k,k)}
   else if(d==='w'){mc.drawImage(Zt.mm,Nt-1-i,0,1,Nt,X(i),Y(-off*sc),k,Nt*sc*k);mc.drawImage(Z.mm,i,0,1,N,X(-1-i),Y(0),k,N*k)}
   else{mc.drawImage(Zt.mm,i,0,1,Nt,X(N-1-i),Y(-off*sc),k,Nt*sc*k);mc.drawImage(Z.mm,N-1-i,0,1,N,X(N+i),Y(0),k,N*k)}}
  mc.restore();
  // grannzonen mörknar längre bort
  mc.save();let gr,R;if(d==='n'){gr=mc.createLinearGradient(0,Y(0),0,Y(-span));R=[X(0),Y(-Nt),N*k,Nt*k]}else if(d==='s'){gr=mc.createLinearGradient(0,Y(N),0,Y(N+span));R=[X(0),Y(N),N*k,Nt*k]}else if(d==='w'){gr=mc.createLinearGradient(X(0),0,X(-span),0);R=[X(-Nt),Y(0),Nt*k,N*k]}else{gr=mc.createLinearGradient(X(N),0,X(N+span),0);R=[X(N),Y(0),Nt*k,N*k]}
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.2,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');mc.fillStyle=gr;mc.fillRect(R[0],R[1],R[2],R[3]);mc.restore()}}
{const _mini=mini;mini=function(){const od=mc.drawImage;let done=0;mc.drawImage=function(img){od.apply(mc,arguments);if(!done&&img===Z.mm){done=1;try{miniNb()}catch(e){}}};try{return _mini.apply(this,arguments)}finally{mc.drawImage=od}}}

/* ---------- öppen värld: alla grannzoner hänger ihop, inga murar längs kanterna ---------- */
Object.assign(WGR.stad,{n:'sjunken',w:'vulkan',e:'trask'});WGR.sjunken.s='stad';WGR.vulkan.e='stad';WGR.trask.w='stad';
const WLAVA=new Set(['helv','vulkan']);
function wOpenEdges(Zn){const z=Zn.z,G=WGR[z];if(!G||!Zn.M)return;const N=Zn.N,M=Zn.M;let sd=hash(z+':strand');const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
 const side=(d,k,j)=>d==='n'?[k,j]:d==='s'?[k,N-1-j]:d==='w'?[j,k]:[N-1-j,k],get=(x,y)=>M[y*N+x],set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=v};
 Zn.exits=(Zn.exits||[]).filter(e=>e.full||e.to==='egypt'||z==='egypt');
 for(const d of ['n','s','e','w']){const to=G[d];
  if(to&&(z==='stad'||to==='stad')){// bred öppning mot/från staden
   const c=Math.floor(N/2),hw=z==='stad'?Math.floor(N/2)-1:36;for(let k=Math.max(1,c-hw);k<=Math.min(N-2,c+hw);k++)for(let j=0;j<(z==='stad'?8:7);j++){const [x,y]=side(d,k,j);if(get(x,y)===1)set(x,y,0)}
   Zn.exits.push({d,to,c,w:hw});
   if(z!=='stad'){let th=2;for(let k=0;k<N;k++){if(k>=c-hw&&k<=c+hw)continue;th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(4,th));for(let j=0;j<7;j++){const [x,y]=side(d,k,j);if(get(x,y)!==1)continue;set(x,y,!WLAVA.has(z)&&j<th?3:0)}}}}
  else if(to==='egypt'||z==='egypt'){/* v659 · segmentkanten är öppen från wCarveGates; ytterdelarna
    (Egypten norr/väster helt, öster övre halvan, söder vänstra halvan) får strand
    som andra ytterkanter i stället för mur. Grannens sida är helt segment: inget att göra. */
   const lo=z==='egypt'?(d==='e'||d==='s'?210:0):0,hi=z==='egypt'?(d==='e'||d==='s'?N:0):N;
   let th=2;for(let k=0;k<N;k++){if(k>=lo&&k<hi)continue;th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(4,th));
    for(let j=0;j<7;j++){const [x,y]=side(d,k,j);if(get(x,y)!==1)continue;set(x,y,j<th?3:0)}}}
  else if(!to){// yttre kant: ingen mur, utan strand och vatten (eller öppen mark i lavazoner)
   let th=2;for(let k=0;k<N;k++){th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(4,th));for(let j=0;j<7;j++){const [x,y]=side(d,k,j);if(get(x,y)!==1)continue;set(x,y,!WLAVA.has(z)&&j<th?3:0)}}}}
 // skyltar vid kanterna
 Zn.labels=(Zn.labels||[]).filter(l=>!/^[↑↓←→] /.test(l.t));for(const e of Zn.exits){const off=7,c=e.c,lx=e.d==='w'?off:e.d==='e'?N-1-off:c,ly=e.d==='n'?off:e.d==='s'?N-1-off:c;Zn.labels.push({x:(lx+.5)*T,y:(ly+.5)*T-30,t:(e.d==='n'?'↑ ':e.d==='s'?'↓ ':e.d==='w'?'← ':'→ ')+ZN[e.to]+(ZLV[e.to]?' · nv '+ZLV[e.to][0]+'–'+ZLV[e.to][1]:'')})}
 try{zeMini(Zn)}catch(e){}}
{const _gzO=genZone;genZone=function(z){const Zn=_gzO(z);try{if(WGR[z])wOpenEdges(Zn)}catch(e){repErr&&repErr('wOpenEdges '+e.message,z)}return Zn}}
// staden byggs om efter genZone (marknad, kanaler) – öppna dess kanter även efter det
{const _pgO=postGen;postGen=function(z){const r=_pgO.apply(this,arguments);try{const Zn=r&&r.M?r:(typeof z==='object'?z:null);if(Zn&&Zn.z==='stad')wOpenEdges(Zn)}catch(e){}return r}}

/* ---------- Stormklyvaren: legendariskt stormsvärd med kedjeblixt ---------- */
FXN.storm='Storm';FXC.storm=['#cfeaff','#5ab0ff'];
function mkStorm(lv){const it=admMk('vapen','Svärd',3,Math.max(1,Math.min(60,lv|0)),'Stormklyvaren');it.fx='storm';it.dmg=Math.round(it.dmg*1.25);it.v=value(it);return it}
{const _dc=dropCat;dropCat=function(){const C=_dc();C.push({n:'Stormklyvaren',t:'Legendary',g:lv=>mkStorm(lv)});return C}}
{const _gg=gmGear;gmGear=function(cls){const out=_gg(cls);if(['krigare','paladin','rogue'].includes(cls))out.unshift(fixItem(mkStorm(GMLV()))||mkStorm(GMLV()));return out}}
function stormBolt(a,b){const pts=[],n=9;for(let k=0;k<=n;k++){const t=k/n;pts.push([a.x+(b.x-a.x)*t+(k&&k<n?(Math.random()-.5)*26:0),a.y-20+(b.y-a.y)*t+(k&&k<n?(Math.random()-.5)*26:0)])}bolts.push({pts,t:.45})}
function stormProc(m0){const hit=new Set([m0]);let cur=m0;pop(m0.x,m0.y-(m0.r||16)*2-40,'Stormslag!','#9fd0ff');try{addShake(4,m0.x,m0.y)}catch(e){}
 stormBolt({x:P.x,y:P.y-30},m0);hitMob(m0,S.dmg*.8,{nocrit:1,storm:1,el:'frost'});
 for(let i=0;i<4;i++){let best=null,bd=230;for(const m of sphMobs(cur.x,cur.y,230)){if(m.dead||hit.has(m))continue;const dd=Math.hypot(m.x-cur.x,m.y-cur.y);if(dd<bd&&losClear(cur.x,cur.y,m.x,m.y)){bd=dd;best=m}}if(!best)break;
  hit.add(best);stormBolt(cur,best);hitMob(best,S.dmg*.6,{nocrit:1,storm:1,el:'frost'});try{applyDeb(best,'slow',3)}catch(e){}cur=best}}
{const _hS=hitMob;hitMob=function(m,d,o){const r=_hS.apply(this,arguments);try{const w=hero&&hero.eq.vapen;if(w&&w.fx==='storm'&&m&&!m.dead&&!(o&&(o.dot||o.storm))&&Math.random()<.2)stormProc(m)}catch(e){}return r}}
// sällsynt från Nidhögg på Heroisk (2 %) och Mytisk (6 %)
{const _rwS=drReward;drReward=function(){_rwS();try{const df=typeof hrDf==='function'?hrDf():0;if(df&&Math.random()<(df===2?.06:.02)){const it=fixItem(mkStorm(Math.max(60,hero.lvl)))||mkStorm(60);loot.push({x:DM.x,y:DM.y+70,k:'sak',it});setTimeout(()=>msg('Stormklyvaren föll! En legend vaknar.'),2500)}}catch(e){}}}
// utseende: bred silverklinga med blixtränna, svepande parerstång och stormsten i knappen
function h2storm(tm,W){const grip=()=>{cbRR(-8,-1.8,10,3.6,1.8);cbF(W||'#2a3a5a',1.4);if(!W){g.strokeStyle='#9fd0ff';g.lineWidth=.8;for(let x=-7;x<2;x+=2.2){g.beginPath();g.moveTo(x,-1.8);g.lineTo(x+1.4,1.8);g.stroke()}}};grip();
 g.beginPath();g.arc(-9.5,0,3.2,0,7);g.fillStyle=W||'#5ab0ff';g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke();if(!W){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.6+.3*Math.sin(tm*6);g.drawImage(spr('#5ab0ff'),-17,-8,15,15);g.restore()}
 for(const s of [-1,1]){g.beginPath();g.moveTo(2,0);g.quadraticCurveTo(4,s*6,9,s*8.5);g.quadraticCurveTo(5,s*4,4.5,s*1.2);g.closePath();g.fillStyle=W||'#c8d4e8';g.fill();g.strokeStyle=OL;g.lineWidth=1.2;g.stroke()}
 g.beginPath();g.moveTo(4,-3.4);g.lineTo(34,-2.6);g.lineTo(41,0);g.lineTo(34,2.6);g.lineTo(4,3.4);g.closePath();const q=W||(()=>{const gr=g.createLinearGradient(0,-3.4,0,3.4);gr.addColorStop(0,'#f4f8ff');gr.addColorStop(.5,'#a8c8f0');gr.addColorStop(1,'#5a78a8');return gr})();g.fillStyle=q;g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();
 if(W)return;g.save();g.globalCompositeOperation='lighter';const fl=.6+.4*Math.random();g.strokeStyle='rgba(160,215,255,'+fl+')';g.lineWidth=1.4;g.beginPath();g.moveTo(6,0);for(let x=9;x<=33;x+=4)g.lineTo(x,(x/4|0)%2?-1.3:1.3);g.stroke();
 g.globalAlpha=.35+.15*Math.sin(tm*4);g.lineWidth=6;g.strokeStyle='#5ab0ff';g.beginPath();g.moveTo(5,0);g.lineTo(38,0);g.stroke();g.globalAlpha=1;
 if(Math.random()<.5){g.strokeStyle='#e8f6ff';g.lineWidth=1.1;const x0=8+Math.random()*26;let x=x0,y=(Math.random()<.5?-1:1)*3;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){x+=3+Math.random()*3;y+=(Math.random()-.5)*8;g.lineTo(x,y)}g.stroke()}
 g.strokeStyle='rgba(220,240,255,.5)';g.lineWidth=1;const sp=(tm*3)%1;g.beginPath();g.ellipse(20,0,10+sp*8,4+sp*3,0,Math.PI*(.2+sp),Math.PI*(1.1+sp));g.stroke();g.restore()}

/* ---------- wipe i raid: när alla är döda räknar alla ner från 6 s i stället för 2 min ---------- */
{let wipeMsg=0;const _uWp=update;update=function(dt,now){_uWp.apply(this,arguments);try{if(!hero||!Z||!['raid','raid2','drake'].includes(Z.z)||!(P.dead>6)){wipeMsg=0;return}
 let any=false;for(const q of peers.values()){if(q.z!==Z.z||q.dummy)continue;if(!q.dead){any=true;break}}
 if(!any){P.dead=6;if(!wipeMsg){wipeMsg=1;msg('Hela gruppen har fallit · ni återuppstår om 6 sekunder')}}}catch(e){}}}
/* ---------- sömlösa zonbyten: ingen hoppande teleport, kameran och figuren glider över ---------- */
const WSM={dx:0,dy:0,t:0,m:.4};let wNoResize=0;
{const _rs=resize;resize=function(){if(wNoResize)return;return _rs.apply(this,arguments)}}
/* ---------- monster jagar över zongränsen: jagande monster nära grinden följer med ----------
   travel() nollställer mobs[] vid varje zonbyte, så ett jagande monster stannade alltid vid
   kanten. Kantövergången (wEdgeTick) tar nu med sig monster som aktivt jagar spelaren: de
   spawnar vid grinden i nya zonen med samma liv och aggro. Bara vildmark↔vildmark (ZLV på
   båda sidor) — aldrig in i Kronstad, dungeons, raid eller arenan. Camp-monster tappar sin
   camp-identitet (cid) i nya zonen och blir lokala engångsmonster: annars skulle campTick
   och delad skada peka på ett läger som inte finns där. Livet de hade när de gick över
   sparas i gamla zonens Z.cs[cid] — precis som när campTick städar bort ett monster som
   gått för långt bort — så lägret kan återuppstå skadat om du går tillbaka. */
const CHASE_MAX=5,CHASE_D=650;
function chaseTake(to){const out=[];if(!ZLV[Z.z]||!ZLV[to])return out;
 for(const m of mobs){if(out.length>=CHASE_MAX)break;
  if(m.dead||!m.aggro||m.boss||m.wb||m.rare||m.arb||m.dummy||m.tw||m.drAdd||m.vm||m.urAdd||m.raidb||m.raid2)continue;
  if(Math.hypot(m.x-P.x,m.y-P.y)>CHASE_D)continue;out.push(m)}return out}
function chaseDrop(list,Zo,Zt,px,py,od){if(!list.length)return;
 const base={n:-Math.PI/2,s:Math.PI/2,w:Math.PI,e:0}[od]||0;let n=0;
 for(const m of list){if(mobs.length>=30)break;
  const a=base+(n-(list.length-1)/2)*.55,s=openSpot(Zt,px+Math.cos(a)*85,py+Math.sin(a)*85);
  if(!s)continue;n++;
  if(m.cid){const cs=Zo.cs[m.cid]=Zo.cs[m.cid]||{};cs.hp=m.hp;cs.hpT=Date.now();m.cid=''}
  m.x=s.x;m.y=s.y;m.hx=s.x;m.hy=s.y;m.aggro=1;m.wt=0;mobs.push(m)}}
wEdgeTick=function(dt){if(!hero||!Z||!Z.exits||P.dead>0||chan||P.boat||(typeof ZE!=='undefined'&&ZE.on))return;wExitCd-=dt;if(wExitCd>0)return;const N=Z.N,tx=P.x/T,ty=P.y/T,EDGE=.95;
 for(const e of Z.exits){const along=e.d==='n'||e.d==='s'?tx:ty;if(e.seg){if(along<e.seg[0]||along>=e.seg[1])continue}else if(!e.full&&Math.abs(along-(e.c+.5))>(e.w||WGW)+1)continue;
  const out=e.d==='n'?ty<EDGE:e.d==='s'?ty>N-EDGE:e.d==='w'?tx<EDGE:tx>N-EDGE;if(!out)continue;
  const Zt=getZone(e.to),od=WOPP[e.d],gx=(Zt.exits||[]).find(x=>x.d===od);if(!gx)continue;const Nt=Zt.N;
  const a2=e.full&&gx.full?along*Nt/N:gx.c+.5+(along-(e.c+.5));
  // var vi står "på riktigt" i grannens koordinater (strax utanför dess kant) och var vi hamnar (strax innanför)
  let cx,cy,x,y;if(e.d==='n'){cx=a2;cy=Nt+ty;x=a2;y=Nt-EDGE-.15}else if(e.d==='s'){cx=a2;cy=ty-N;x=a2;y=EDGE+.15}else if(e.d==='w'){cy=a2;cx=Nt+tx;y=a2;x=Nt-EDGE-.15}else{cy=a2;cx=tx-N;y=a2;x=EDGE+.15}
  let px=x*T,py=y*T;{const tx2=Math.floor(px/T),ty2=Math.floor(py/T),v=Zt.M[ty2*Nt+tx2];if(v!==0&&v!==3){const s=openSpot(Zt,px,py);if(s){px=s.x;py=s.y}}}
  const carry=chaseTake(e.to),Zo=Z;wExitCd=.8;const mounted=P.mounted,face=P.face;wNoResize=1;try{travel(e.to,{x:px,y:py})}finally{wNoResize=0}if(mounted&&!P.mounted)P.mounted=true;P.face=face;chaseDrop(carry,Zo,Zt,px,py,od);
  WSM.dx=cx*T-px;WSM.dy=cy*T-py;WSM.t=WSM.m;
  return}};
{const _dW=draw;draw=function(now){if(WSM.t>0&&hero&&Z){const k=WSM.t/WSM.m,e=k*k*(3-2*k),ox=WSM.dx*e,oy=WSM.dy*e;P.x+=ox;P.y+=oy;try{_dW(now)}finally{P.x-=ox;P.y-=oy}}else _dW(now)}}
{const _uW=update;update=function(dt,now){_uW.apply(this,arguments);if(WSM.t>0)WSM.t=Math.max(0,WSM.t-(dt||0))}}

/* ---------- monster i samma stil: humanoida monster med nya figurer, övriga får ljus och skugga ---------- */
const MRC={mskel:{skin:'#e8e1cf',gaunt:1},mzomb:{skin:'#8a9a6a',gaunt:1},mdemon:{skin:'#b3122a',tusk:1,sh:1.08},mdrown:{skin:'#5a9a9a',gaunt:1},mswamp:{skin:'#5f8a3a',tusk:1,ears:1}};
const MHU={0:['mskel','krigare',{w:'Svärd',sh:1,mon:'skel',ap:[4,5,0,0,4]}],1:['mzomb','krigare',{nw:1,mon:'zomb',ap:[1,0,0,0,2]}],3:['mdemon','krigare',{w:'Yxa',wr:3,mon:'demon',ap:[4,0,0,1,4,0,2]}],6:['mswamp','krigare',{nw:1,hd:'Klor',mon:'swamp',ap:[1,2,0,0,2]}],8:['mdrown','krigare',{w:'Klubba',a:'Läderrustning',dy:'#2a4a4a',mon:'drown',ap:[1,7,0,0,1]}]};
let h2oc=null;
{const _dmO=drawMob;drawMob=function(m,tm){if(m.wb||typeof SETG!=='undefined'&&SETG.oldFig)return _dmO(m,tm);const H=MHU[m.t],fl=m.hit>0;
 if(H){g.save();g.translate(m.x,m.y);
  if(m.el){g.strokeStyle=m.rare?'#ff8a1e':'#f2d04a';g.lineWidth=2;g.beginPath();g.ellipse(0,2,m.r+7,m.r*.45+4,0,0,7);g.stroke()}
  if(m.db&&(m.db.freeze||m.db.stun)){g.strokeStyle=m.db.freeze?'#bfe8ff':'#ffd34d';g.lineWidth=2;g.beginPath();g.ellipse(0,-m.r*2.4,m.r*1.1,m.r*2.6,0,0,7);g.stroke()}
  const s=m.r/13*.92*(m.t===3?1.12:1),f=Math.atan2(faceY(m)-m.y,faceX(m)-m.x),lk=m._lk||(m._lk=Object.assign({},H[2]));lk.dy=H[2].dy;lk.a=H[2].a;lk.x=H[2].x;lk.wr=H[2].wr;lk.gl=H[2].gl;lk.wt=H[2].wt;lk.m=H[2].m;
  if(m.raidb){lk.dy=['#e8e1cf','#bfe8ff','#8a5acf','#b3122a'][m.st||0];lk.a=lk.a||'Pansar';lk.x='Skallaxlar';lk.wr=3;lk.gl=1}else if(m.tint)lk.dy=m.tint;
  if(m.boss||m.raidb){lk.wt=m.t===3?2:0;lk.m=3}
  const wk=(m.x+m.y)*.075,sw=m.lunge>0?Math.min(.27,m.lunge):0;g.scale(s,s);drawHero2(0,0,H[1],H[0],lk,f,wk,sw,0,fl?1:0,false,tm,m);g.restore();return}
 // övriga: rita som förut på en egen yta och lägg på ljus från vänster ovan och skugga nedtill
 const q=typeof GQ==='function'?GQ():1;if(q<2||!g.getTransform)return _dmO(m,tm);
 const T0=g.getTransform(),k=Math.hypot(T0.a,T0.b),S=Math.min(512,Math.ceil(m.r*7*k)),c0=T0.transformPoint({x:m.x,y:m.y});
 if(!h2oc)h2oc=document.createElement('canvas');if(h2oc.width<S||h2oc.height<S){h2oc.width=h2oc.height=Math.max(S,256)}
 const ox=h2oc.getContext('2d');ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-over';ox.clearRect(0,0,S,S);ox.setTransform(k,0,0,k,S/2-m.x*k,S*.72-m.y*k);
 const old=g;g=ox;try{_dmO(m,tm)}finally{g=old}
 ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-atop';
 const gr=ox.createLinearGradient(S*.25,S*.15,S*.75,S*.8);gr.addColorStop(0,'rgba(255,240,210,.32)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,10,.38)');ox.fillStyle=gr;ox.fillRect(0,0,S,S);
 ox.globalCompositeOperation='source-over';
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(h2oc,0,0,S,S,c0.x-S/2,c0.y-S*.72,S,S);g.restore()}}


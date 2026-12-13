/* Mörkervalv · peer-spells (Robin 2026-12-13)
   Alla spellanimationer synliga för andra spelare. Generisk mekanism:
   varje lyckat kast (useAb/ultUse, swc ändras) skickar EN spell-event
   {k:'sp', n:spellnamn, x,y:kastare, x2,y2:mål/markpunkt, a:riktning,
   e:element} i den befintliga fx-kanalen (netFx -> room 'fx', batchas
   110 ms som ring/beam/puff). Mottagaren (onFx i js/6-v5.js) delegerar
   till peerSpellFx här: diskret spellnamn över kastaren + egen effekt
   för spells som förut bara syntes som stråle/swing hos peers.
   Äldre klienter ignorerar okänd fx-kind i onFx (NETK-kollen) och
   kraschar inte. Ingen skada/balans/mekanik/cooldown/mana ändras —
   bara visning. Osynlighet skickar aldrig event (skulle avslöja
   rogues position); melee ur osynlighet bryter den ändå via actBreak. */
const PS_VAR={
 'Virvelvind':'whirl','Storma':'trail','Sköldslag':'bash',
 'Exekvera':'exec','Dödsstöt':'exec',
 'Gift':'poison','Garrott':'garrot','Blind':'blind',
 'Ryggstöt':'dagger','Njurstöt':'kidney','Smygattack':'smyg',
 'Mordförsök':'mord'
};
const PS_SKIP={'Osynlighet':1,'Försvinna':1};
let PS_NAMES=null;
function psNames(){
 if(PS_NAMES)return PS_NAMES;
 const s=new Set();
 try{
  for(const k in AB)for(const a of AB[k])s.add(a.n);
  if(typeof SPN!=='undefined')for(const k in SPN)for(const a of SPN[k])s.add(a.n);
  if(typeof SAB!=='undefined')for(const k in SAB)s.add(SAB[k].n);
  if(typeof UT!=='undefined')for(const k in UT)s.add(UT[k].n);
  if(typeof ULTN!=='undefined')for(const k in ULTN)s.add(ULTN[k]);
  for(const k in CL)s.add(CL[k].sk);
  if(typeof ICON!=='undefined')for(const k in ICON)s.add(k);
 }catch(e){}
 return PS_NAMES=s;
}
function psCol(e){return (typeof ELC!=='undefined'&&ELC[e])?ELC[e][1]:'#e8dcc8'}
/* strålens färg = spellens element (ab.e eller ikonens element för spec-spells
   utan e, t.ex. Dödsstöt/Mordförsök) i stället för vit/grön standard */
function psBeamCol(ab,def){
 const e=ab&&(ab.e||(typeof ICON!=='undefined'&&ICON[ab.n]?ICON[ab.n][0]:null));
 if(e&&typeof ELC!=='undefined'&&ELC[e])return ELC[e][1];
 return ab&&ab.deb&&typeof DEBC!=='undefined'?DEBC[ab.deb]:(def||'#ffffff');
}
function psSpawn(name,x,y,x2,y2,a,e,ref){
 const v=PS_VAR[name];
 if(v)fxAdd({k:'ps',v,x,y,x2:x2==null?x:x2,y2:y2==null?y:y2,a:a||0,c:psCol(e),e:e||'phys',t:v==='whirl'?.55:.5,m:v==='whirl'?.55:.5,ref:ref||null});
 try{
  if(v==='poison')emit(x2,y2-24,10,{e:'poison',sp:70,life:.55,size:5,jit:16,up:30});
  else if(v==='blind')emit(x2,y2-34,12,{e:'shadow',sp:120,life:.4,size:6,jit:10});
  else if(v==='smyg')emit(x2,y2-20,12,{e:'shadow',sp:80,life:.6,size:8,jit:18,smoke:1,add:false});
  else if(v==='bash')emit(x2,y2-26,8,{e:'phys',sp:110,life:.4,size:5,jit:12});
  else if(v==='exec'||v==='mord')emit(x2,y2-24,10,{e:'blood',sp:130,life:.45,size:5,jit:14});
  else if(v==='trail')emit(x,y,10,{e:'earth',sp:70,life:.6,size:8,jit:20,smoke:1,add:false,flat:1});
 }catch(err){}
}
function psNameFx(name,x,y,e,ref){
 fxAdd({k:'psname',n:name,x,y,c:psCol(e),t:.95,m:.95,ref:ref||null});
}
function psSend(ab,x0,y0,tx,ty){
 if(!ab||PS_SKIP[ab.n])return;
 if(ab.t==='basic'&&ab.n!=='Virvelvind')return; /* grundförmågor syns redan (swing/projektil/ring), namn vore spam */
 const e=ab.e||(typeof ICON!=='undefined'&&ICON[ab.n]?ICON[ab.n][0]:'phys');
 let x=P.x,y=P.y,x2=tx,y2=ty;
 if(ab.n==='Storma'){x=x0;y=y0;x2=P.x;y2=P.y} /* rusningsbanan start->landning */
 psSpawn(ab.n,x,y,x2,y2,P.face,e,null);
 try{netFx({k:'sp',n:ab.n,x:Math.round(x),y:Math.round(y),
  x2:x2==null?Math.round(x):Math.round(x2),y2:y2==null?Math.round(y):Math.round(y2),
  a:+P.face.toFixed(2),e})}catch(err){}
}
{const _useAbPS=useAb;useAb=function(i,tg){
 const ab=hero&&abList()[i],sw0=P.swc,x0=P.x,y0=P.y;
 let tx=null,ty=null;
 try{
  if(ab&&ab.aimT&&tg&&typeof tg.x==='number'){const t=aimedEnemy(ab,tg);if(t){tx=t.x;ty=t.y}}
  else if(ab&&['target','dot','execute','charge'].includes(ab.t)){const t=nearest(ab.range||110);if(t){tx=t.x;ty=t.y}}
  else if(tg&&typeof tg.x==='number'){tx=tg.x;ty=tg.y}
 }catch(e){}
 const r=_useAbPS.apply(this,arguments);
 try{if(ab&&P.swc!==sw0)psSend(ab,x0,y0,tx,ty)}catch(e){}
 return r;
}}
{const _ultPS=typeof ultUse==='function'?ultUse:null;
 if(_ultPS)ultUse=function(){
  const charged=hero&&typeof X11==='function'&&X11().ult>=100;
  const r=_ultPS.apply(this,arguments);
  try{if(charged&&X11().ult<100&&typeof ULTN!=='undefined')
   psSend({n:ULTN[hero.cls],t:'ult',e:(typeof ICON!=='undefined'&&ICON[ULTN[hero.cls]]?ICON[ULTN[hero.cls]][0]:'phys')},P.x,P.y,null,null)}catch(e){}
  return r;
 }}
/* mottagare: anropas från onFx (js/6-v5.js) för k:'sp' i samma zon */
function peerSpellFx(o,m){
 try{
  const name=typeof o.n==='string'?o.n.slice(0,32):'';
  if(!name||PS_SKIP[name]||!psNames().has(name))return;
  const x=num(o.x),y=num(o.y);
  let x2=num(o.x2,x),y2=num(o.y2,y);
  if(Math.hypot(x2-P.x,y2-P.y)>1600){x2=x;y2=y}
  const e=(typeof ELC!=='undefined'&&ELC[o.e])?o.e:'phys';
  const q=m&&m.peer?peers.get(m.peer):null;
  const ref=q&&q.z===Z.z?q:null;
  psSpawn(name,x,y,x2,y2,num(o.a),e,ref);
  if(name==='Virvelvind'&&ref)ref.spin=.5; /* snurranimation på peerfiguren (drawPeerHero läser q.spin) */
  psNameFx(name,ref?ref.x:x,ref?ref.y:y,e,ref);
 }catch(err){}
}
{const _upPS=update;update=function(dt,now){
 const r=_upPS.apply(this,arguments);
 try{for(const q of peers.values())if(q.spin>0)q.spin-=dt}catch(e){}
 return r;
}}
function psSlash(cx,cy,a,len,col,alpha,flip){
 const dx=Math.cos(a),dy=Math.sin(a),px=-dy,py=dx,s=flip?-1:1;
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=alpha;
 g.strokeStyle=col;g.lineCap='round';g.shadowColor=col;g.shadowBlur=10;
 g.lineWidth=5;g.beginPath();
 g.moveTo(cx+px*len*s-dx*len*.35,cy-26+py*len*s*.6-dy*len*.2);
 g.quadraticCurveTo(cx+dx*len*.55,cy-26+dy*len*.3,cx-px*len*s+dx*len*.35,cy-26-py*len*s*.6+dy*len*.2);
 g.stroke();
 g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();
 g.restore();
}
function psDraw(f,tm){
 const p=Math.max(0,f.t/f.m),age=1-p;
 const rx=f.ref&&peers.get(f.ref.id)===f.ref?f.ref.x:f.x;
 const ry=f.ref&&peers.get(f.ref.id)===f.ref?f.ref.y:f.y;
 if(f.k==='psname'){
  g.save();g.globalAlpha=Math.min(1,p*2.2)*.92;
  g.font='700 11px "Alegreya Sans",sans-serif';g.textAlign='center';
  g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';
  const yy=ry-96-age*12;
  g.strokeText(f.n,rx,yy);g.fillStyle=f.c;g.fillText(f.n,rx,yy);
  g.restore();return;
 }
 const tx=f.x2,ty=f.y2;
 g.save();
 if(f.v==='whirl'){
  g.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){
   const a0=tm*22+i*2.1,r=34+age*78;
   g.strokeStyle=i?'rgba(255,177,161,'+(p*.8)+')':'rgba(255,255,255,'+(p*.9)+')';
   g.lineWidth=6-i*1.5;g.shadowColor='#ffb1a1';g.shadowBlur=12;
   g.beginPath();g.ellipse(rx,ry-16,r,r*.42,0,a0,a0+2.3);g.stroke();
  }
  g.shadowBlur=0;
 }else if(f.v==='trail'){
  g.globalCompositeOperation='lighter';g.globalAlpha=p*.85;
  const gr=g.createLinearGradient(f.x,f.y-14,tx,ty-14);
  gr.addColorStop(0,'rgba(201,179,138,0)');gr.addColorStop(1,'rgba(255,240,210,.95)');
  g.strokeStyle=gr;g.lineCap='round';g.lineWidth=13*p+3;
  g.beginPath();g.moveTo(f.x,f.y-14);g.lineTo(tx,ty-14);g.stroke();
  g.strokeStyle='rgba(255,255,255,'+(p*.9)+')';g.lineWidth=3;
  g.beginPath();g.moveTo(f.x,f.y-14);g.lineTo(tx,ty-14);g.stroke();
  for(let i=1;i<=3;i++){const t=i/4,cx=f.x+(tx-f.x)*t,cy=f.y+(ty-f.y)*t;
   g.strokeStyle='rgba(255,177,161,'+(p*.8)+')';g.lineWidth=3;
   g.beginPath();g.ellipse(cx,cy,16+age*22,(16+age*22)*.45,0,0,7);g.stroke()}
 }else if(f.v==='bash'){
  psSlash(tx,ty,f.a,34,'#ffd34d',p,false);
  g.globalCompositeOperation='lighter';g.globalAlpha=p;
  g.strokeStyle='#ffe9a0';g.lineWidth=3.5;g.shadowColor='#ffd34d';g.shadowBlur=10;
  g.beginPath();g.ellipse(tx,ty-8,20+age*26,(20+age*26)*.55,0,0,7);g.stroke();g.shadowBlur=0;
  g.fillStyle='#fff3b0';
  for(let i=0;i<3;i++){const a=tm*7+i*2.1,sx=tx+Math.cos(a)*24,sy=ty-52+Math.sin(a)*6;
   g.beginPath();g.moveTo(sx,sy-6);g.lineTo(sx+2,sy-2);g.lineTo(sx+6,sy);g.lineTo(sx+2,sy+2);g.lineTo(sx,sy+6);g.lineTo(sx-2,sy+2);g.lineTo(sx-6,sy);g.lineTo(sx-2,sy-2);g.fill()}
 }else if(f.v==='exec'){
  psSlash(tx,ty,f.a,46,'#ff3a4a',p,false);
  psSlash(tx,ty,f.a,46,'#ff7a5a',p,true);
 }else if(f.v==='mord'){
  psSlash(tx,ty,f.a,38,'#ff3a4a',p,false);
  psSlash(tx,ty,f.a+.5,32,'#c81e3a',p,true);
 }else if(f.v==='dagger'){
  psSlash(tx,ty,f.a,36,'#e8f0ff',p,false);
 }else if(f.v==='smyg'){
  psSlash(tx,ty,f.a,40,'#b778fa',p,false);
  g.globalAlpha=p*.55;g.fillStyle='#2a1040';
  g.beginPath();g.ellipse(tx,ty-18,26+age*18,30+age*14,0,0,7);g.fill();
 }else if(f.v==='kidney'){
  psSlash(tx,ty,f.a,32,'#ffd34d',p,true);
  g.globalCompositeOperation='lighter';g.fillStyle='#ffe9a0';g.globalAlpha=p;
  for(let i=0;i<3;i++){const a=tm*8+i*2.1,sx=tx+Math.cos(a)*20,sy=ty-54+Math.sin(a)*5;
   g.beginPath();g.arc(sx,sy,3,0,7);g.fill()}
 }else if(f.v==='poison'){
  psSlash(tx,ty,f.a,30,'#7dff4a',p,false);
  g.globalCompositeOperation='lighter';g.fillStyle='#9aff6a';
  for(let i=0;i<6;i++){const dx=(i-2.5)*9,dy=((tm*90+i*23)%34);
   g.globalAlpha=p*(1-dy/40);g.beginPath();g.ellipse(tx+dx,ty-46+dy,3,5,0,0,7);g.fill()}
 }else if(f.v==='garrot'){
  g.globalCompositeOperation='lighter';g.globalAlpha=p;
  g.strokeStyle='#ff5a6a';g.lineWidth=2.5;g.shadowColor='#ff3a4a';g.shadowBlur=8;
  const r=17+Math.sin(age*14)*2;
  g.beginPath();g.ellipse(tx,ty-40,r,r*.42,0,0,7);g.stroke();
  g.beginPath();g.moveTo(tx-r,ty-40);g.lineTo(tx-r-26,ty-30);g.moveTo(tx+r,ty-40);g.lineTo(tx+r+26,ty-30);g.stroke();
  g.shadowBlur=0;psSlash(tx,ty,f.a,28,'#ff8a9a',p*.8,false);
 }else if(f.v==='blind'){
  g.globalCompositeOperation='lighter';
  const r=12+age*44,gr=g.createRadialGradient(tx,ty-38,0,tx,ty-38,r);
  gr.addColorStop(0,'rgba(255,255,255,'+(p*.95)+')');
  gr.addColorStop(.5,'rgba(200,184,255,'+(p*.6)+')');
  gr.addColorStop(1,'rgba(122,74,184,0)');
  g.fillStyle=gr;g.beginPath();g.arc(tx,ty-38,r,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,'+(p*.9)+')';g.lineWidth=2.5;
  for(let i=0;i<8;i++){const a=i*Math.PI/4+age*1.5;
   g.beginPath();g.moveTo(tx+Math.cos(a)*r*.55,ty-38+Math.sin(a)*r*.55);
   g.lineTo(tx+Math.cos(a)*r*1.25,ty-38+Math.sin(a)*r*1.25);g.stroke()}
 }
 g.restore();
}
{const _voPS=v11Over;v11Over=function(){
 const r=_voPS.apply(this,arguments);
 try{const tm=performance.now()/1000;
  for(const f of fx)if(f.k==='ps'||f.k==='psname')psDraw(f,tm)}catch(e){}
 return r;
}}

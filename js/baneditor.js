/* Mörkervalv · baneditor.js — visuell editor för Valvets prövning
   (Robin 2026-12-23, punkt 10): bygg egna hinderbanor i spelet.
   Datadrivet i samma format som provning.js (plats/spikes/axes/
   rocks/mobs/cps/chests/goal/spawn) — testa direkt via
   PV.importLevel, spara i hero.pv.banor + localStorage, ladda,
   exportera/importera JSON. Öppna med /editor eller 🛠️-knappen
   i prövningen. Checkpoint-regeln (fast mark) gäller via
   PV.fixCps vid test/sparning. */
(function(){
'use strict';
const THEMES={
 skog:{n:'🌲 Skog',sky:['#1d3a4a','#3d6b5a','#9fc98a'],sun:'#fff0b4',layer:['#2c4f4a','#23443a','#183528'],top:'#6fae4e',top2:'#a8e07c',body:'#4d5a42',accent:'#a5d477',part:'255,238,150',mob:'#3f6b35',falls:1,kinds:['sten','ruin','tra']},
 natt:{n:'🌙 Natt',sky:['#0a1026','#1c2a4a','#3a4a6b'],sun:'#e8efff',layer:['#16223c','#101a30','#0a1224'],top:'#3f6b4e',top2:'#6fae7c',body:'#2c3a34',accent:'#7ab88a',part:'200,220,255',mob:'#4a5a7a',stars:1,kinds:['tra','sten','ruin']},
 eld:{n:'🔥 Eld',sky:['#1a0505','#4a1208','#8a2c10'],sun:'#ffb060',layer:['#38100a','#280a06','#180604'],top:'#8a3a1e',top2:'#e07a3a',body:'#3d2018',accent:'#ff9a4a',part:'255,160,80',mob:'#8a3a2a',lava:1,kinds:['sten','ruin','sten']},
 is:{n:'❄️ Is',sky:['#274a6b','#6ba8c9','#d8f0fa'],sun:'#ffffff',layer:['#4a7a9a','#35607e','#22465e'],top:'#eaf6ff',top2:'#ffffff',body:'#5a7a94',accent:'#bfe8ff',part:'255,255,255',mob:'#7ab8d8',falls:1,kinds:['sten','ruin','sten']},
 demon:{n:'😈 Demon',sky:['#12061e','#2e0f3d','#5d1a4a'],sun:'#e08aff',layer:['#2a1038','#1c0a28','#12061a'],top:'#6b2e5a',top2:'#b85a9a',body:'#33203a',accent:'#e07ac4',part:'230,150,255',mob:'#7a2e6b',stars:1,kinds:['ruin','sten','ruin']}};
const TOOLS=[
 ['mark','🟩 Mark','dra'],['sten','⬜ Sten','dra'],['tra','🪵 Trä','dra'],
 ['ruin','🏛️ Ruin','dra'],['fall','🍂 Fallande','dra'],['rorlig','↔️ Rörlig','dra'],
 ['spike','⚔️ Spikar','dra'],['axe','🪓 Pendelyxa','klick'],['rock','🪨 Stenfall','klick'],
 ['mob','👹 Monster','klick'],['cp','🚩 Checkpoint','klick'],['chest','🎁 Kista','klick'],
 ['goal','🏁 Mål','klick'],['spawn','📍 Start','klick'],['sudda','🧽 Sudda','klick']];
const blank=()=>({id:'egen'+Date.now().toString(36),n:'Min bana',themeKey:'skog',
 len:4200,goal:3600,spawn:{x:80,y:400},
 plats:[{x:-200,y:470,w:900,h:90,kind:'mark'},{x:820,y:390,w:150,h:22,kind:'sten'},
  {x:1080,y:320,w:140,h:22,kind:'tra'},{x:1340,y:470,w:700,h:90,kind:'mark'},
  {x:2160,y:380,w:140,h:22,kind:'fall'},{x:2420,y:470,w:1600,h:90,kind:'mark'}],
 spikes:[{x:1600,y:470,w:90}],axes:[],rocks:[],mobs:[{x:2900,y:470,a:2780,b:3050,sp:70}],
 cps:[1450],chests:[{id:'egen1',x:1150,y:280}],falls:[]});
let L=blank(),tool='sten',camX=0,zoom=.42,undo=[],drag=null,sel=null,ui=null,fromTest=false;
try{const d=JSON.parse(localStorage.getItem('mv-bana-draft')||'null');
 if(d&&Array.isArray(d.plats)&&d.plats.length)L=Object.assign(blank(),d)}catch(e){}
const clone=o=>JSON.parse(JSON.stringify(o));
const snap=v=>Math.round(v/10)*10;
function autosave(){try{localStorage.setItem('mv-bana-draft',JSON.stringify(L))}catch(e){}}
function pushUndo(){undo.push(JSON.stringify(L));if(undo.length>60)undo.shift()}
function saved(){
 let a=[];try{a=JSON.parse(localStorage.getItem('mv-banor')||'[]')}catch(e){}
 if(typeof hero!=='undefined'&&hero&&hero.pv&&Array.isArray(hero.pv.banor))
  for(const b of hero.pv.banor)if(!a.some(x=>x.id===b.id))a.push(b);
 return a}
function store(list){
 try{localStorage.setItem('mv-banor',JSON.stringify(list))}catch(e){}
 if(typeof hero!=='undefined'&&hero){if(!hero.pv)hero.pv={};
  hero.pv.banor=clone(list);try{dirty=1;save()}catch(e){}}}
function validate(){
 const w=[];
 if(!L.n||!L.n.trim())w.push('Banan behöver ett namn');
 if(L.plats.length<2)w.push('Minst två plattformar behövs');
 if(!(L.goal>L.spawn.x+400))w.push('Målet måste ligga en bit efter starten');
 const fixed=L.plats.filter(p=>!p.mv&&p.kind!=='fall');
 if(!fixed.some(p=>L.goal>=p.x&&L.goal<=p.x+p.w))w.push('Målet står inte på fast mark');
 if(!fixed.some(p=>L.spawn.x>=p.x&&L.spawn.x<=p.x+p.w))w.push('Starten står inte på fast mark');
 /* grov nåbarhetskoll: sorterade plattformar, gap > 240 eller
    stigning > 170 varnas (dubbelhopp klarar ~190/140) */
 const ps=L.plats.slice().sort((a,b)=>a.x-b.x);let reach=ps[0]?ps[0].x+ps[0].w:0,ry=ps[0]?ps[0].y:470;
 for(const p of ps.slice(1)){const gap=p.x-reach;
  if(gap>240)w.push('Stort gap ('+Math.round(gap)+' px) vid x='+Math.round(p.x)+' — kanske omöjligt att hoppa');
  if(ry-p.y>175&&gap>-40)w.push('Hög stigning vid x='+Math.round(p.x));
  if(p.x+p.w>reach){reach=p.x+p.w;ry=p.y}}
 return w}
function levelOut(){
 const o=clone(L);o.len=Math.max(o.goal+600,...o.plats.map(p=>p.x+p.w))+200;
 o.theme=clone(THEMES[o.themeKey]||THEMES.skog);delete o.theme.n;
 o.intro=['Egen bana: '+o.n,'Byggd i baneditorn — lycka till!'];o.outro=['Du klarade din egen bana!'];
 o.plats=o.plats.map(p=>{const q=Object.assign({},p);
  if(q.mv){q.ox=q.x;q.oy=q.y;q.px=q.x;q.py=q.y}if(q.kind==='fall'){q.fall=0;q.oy=q.y}return q});
 if(typeof PV!=='undefined'&&PV.fixCps)PV.fixCps(o);
 return o}
/* ---------- UI ---------- */
function build(){
 if(ui)return ui;
 ui=document.createElement('div');ui.id='baneditor';
 ui.innerHTML='<style>'
 +'#baneditor{position:fixed;inset:0;z-index:9700;background:#0d1a14;color:#eafff2;display:flex;flex-direction:column;font-family:inherit;overflow:hidden}'
 +'#beTop{display:flex;gap:6px;align-items:center;padding:8px;flex-wrap:wrap;background:rgba(0,0,0,.35)}'
 +'#beTop b{color:#7dffc8;font-size:16px;margin-right:2px}'
 +'#beTop input,#beTop select{background:#12261c;color:#eafff2;border:1px solid #7dffc866;border-radius:8px;padding:8px;min-height:40px}'
 +'#beName{width:150px;font-weight:700}'
 +'.beBtn{background:#173527;color:#eafff2;border:1px solid #7dffc866;border-radius:9px;padding:8px 12px;min-height:40px;font-weight:700;cursor:pointer}'
 +'.beBtn.gold{background:linear-gradient(180deg,#ffd97a,#d9a441);color:#2a1c05;border:0}'
 +'.beBtn:active{transform:translateY(1px)}'
 +'#beTools{display:flex;gap:5px;padding:6px 8px;overflow-x:auto;background:rgba(0,0,0,.22)}'
 +'.beTool{flex:none;background:#12261c;color:#cfe8d8;border:1px solid #7dffc844;border-radius:9px;padding:8px 10px;min-height:42px;font-weight:700;cursor:pointer}'
 +'.beTool.on{background:#7dffc8;color:#0d2418;border-color:#7dffc8}'
 +'#beCv{flex:1 1 0;min-height:0;width:100%;touch-action:none;display:block;background:linear-gradient(180deg,#1d3a4a,#3d6b5a)}'
 +'#beBot{display:flex;gap:6px;align-items:center;padding:7px 8px;flex-wrap:wrap;background:rgba(0,0,0,.35);font-size:13px}'
 +'#beMsg{flex:1;min-width:180px;color:#ffe9a8}'
 +'#beList{position:absolute;top:52px;right:8px;z-index:3;background:rgba(10,24,18,.97);border:1px solid #7dffc8;border-radius:12px;padding:10px;width:min(340px,92vw);max-height:76vh;overflow:auto}'
 +'.beRow{display:flex;gap:6px;align-items:center;margin:6px 0}.beRow span{flex:1;font-weight:700}'
 +'#beJson{width:100%;height:90px;background:#0a1a12;color:#cfe8d8;border:1px solid #7dffc866;border-radius:8px}'
 +'</style>'
 +'<div id="beTop"><b>🛠️ Baneditor</b><input id="beName" maxlength="28" aria-label="Banans namn">'
 +'<select id="beTheme" aria-label="Tema">'+Object.entries(THEMES).map(([k,t])=>'<option value="'+k+'">'+t.n+'</option>').join('')+'</select>'
 +'<button class="beBtn" id="beUndo">↩️ Ångra</button><button class="beBtn" id="beNew">✨ Ny</button>'
 +'<button class="beBtn" id="beSave">💾 Spara</button><button class="beBtn" id="beOpen">📂 Mina banor</button>'
 +'<button class="beBtn gold" id="beTest">▶️ Testa banan</button><button class="beBtn" id="beClose">✕ Stäng</button></div>'
 +'<div id="beTools">'+TOOLS.map(([k,n])=>'<button class="beTool'+(k===tool?' on':'')+'" data-t="'+k+'">'+n+'</button>').join('')+'</div>'
 +'<canvas id="beCv"></canvas>'
 +'<div id="beBot"><span id="beMsg"></span>'
 +'<button class="beBtn" id="beZoomOut">−</button><button class="beBtn" id="beZoomIn">+</button>'
 +'<button class="beBtn" id="beDel">🗑️ Ta bort vald</button></div>'
 +'<div id="beList" hidden></div>';
 document.body.append(ui);
 const cv=ui.querySelector('#beCv'),msg=ui.querySelector('#beMsg');
 const say=t=>{msg.textContent=t};
 ui.querySelector('#beName').value=L.n;
 ui.querySelector('#beTheme').value=L.themeKey||'skog';
 ui.querySelector('#beName').oninput=e=>{L.n=e.target.value;autosave()};
 ui.querySelector('#beTheme').onchange=e=>{L.themeKey=e.target.value;autosave();draw()};
 ui.querySelectorAll('.beTool').forEach(b=>b.onclick=()=>{tool=b.dataset.t;
  ui.querySelectorAll('.beTool').forEach(x=>x.classList.toggle('on',x===b));
  say(TOOLS.find(t=>t[0]===tool)[1]+': '+(TOOLS.find(t=>t[0]===tool)[2]==='dra'
   ?'dra på banan för att rita':'tryck på banan för att placera'))});
 ui.querySelector('#beClose').onclick=()=>close();
 ui.querySelector('#beUndo').onclick=()=>{const s=undo.pop();if(s){L=JSON.parse(s);
  ui.querySelector('#beName').value=L.n;autosave();draw();say('Ångrat')}};
 ui.querySelector('#beNew').onclick=()=>{pushUndo();L=blank();camX=0;sel=null;
  ui.querySelector('#beName').value=L.n;autosave();draw();say('Ny tom bana — dra plattformar med verktygen ovan')};
 ui.querySelector('#beZoomIn').onclick=()=>{zoom=Math.min(1.1,zoom*1.25);draw()};
 ui.querySelector('#beZoomOut').onclick=()=>{zoom=Math.max(.16,zoom/1.25);draw()};
 ui.querySelector('#beDel').onclick=()=>{if(sel){pushUndo();removeSel();autosave();draw();say('Borttagen')}
  else say('Tryck på ett föremål med 🧽 eller välj det först')};
 ui.querySelector('#beSave').onclick=()=>{
  const w=validate();const list=saved();const i=list.findIndex(b=>b.id===L.id);
  const rec=clone(L);if(i>=0)list[i]=rec;else list.push(rec);store(list);autosave();
  say('💾 Sparad "'+L.n+'" ('+list.length+' banor)'+(w.length?' · ⚠️ '+w[0]:''))};
 ui.querySelector('#beTest').onclick=()=>test();
 ui.querySelector('#beOpen').onclick=()=>renderList();
 function renderList(){
  const box=ui.querySelector('#beList');box.hidden=!box.hidden;if(box.hidden)return;
  const list=saved();
  box.innerHTML='<b>📂 Mina banor ('+list.length+')</b>'
   +(list.length?list.map((b,i)=>'<div class="beRow"><span>'+String(b.n).replace(/[<>&]/g,'')
     +'</span><button class="beBtn" data-a="load" data-i="'+i+'">Ladda</button>'
     +'<button class="beBtn" data-a="test" data-i="'+i+'">▶️</button>'
     +'<button class="beBtn" data-a="del" data-i="'+i+'">🗑️</button></div>').join('')
     :'<div style="margin:8px 0">Inga sparade banor än — bygg och tryck 💾 Spara.</div>')
   +'<div style="margin-top:10px"><b>Dela bana (JSON)</b>'
   +'<textarea id="beJson" placeholder="Klistra in en bana här för att importera"></textarea>'
   +'<div class="beRow"><button class="beBtn" id="beExp">📋 Exportera aktuell</button>'
   +'<button class="beBtn" id="beImp">📥 Importera</button></div></div>';
  box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
   const list2=saved(),rec=list2[+b.dataset.i];if(!rec)return;
   if(b.dataset.a==='del'){list2.splice(+b.dataset.i,1);store(list2);renderList();box.hidden=false;say('Banan raderad')}
   else{pushUndo();L=Object.assign(blank(),clone(rec));camX=0;sel=null;
    ui.querySelector('#beName').value=L.n;ui.querySelector('#beTheme').value=L.themeKey||'skog';
    autosave();draw();box.hidden=true;say('Laddad "'+L.n+'"');
    if(b.dataset.a==='test')test()}});
  box.querySelector('#beExp').onclick=()=>{const t=box.querySelector('#beJson');
   t.value=JSON.stringify(L);t.select();try{navigator.clipboard.writeText(t.value)}catch(e){}
   say('📋 Banan kopierad som JSON — klistra in hos en vän')};
  box.querySelector('#beImp').onclick=()=>{try{const o=JSON.parse(box.querySelector('#beJson').value);
    if(!o||!Array.isArray(o.plats)||!o.plats.length)throw 0;
    pushUndo();L=Object.assign(blank(),o);L.id='egen'+Date.now().toString(36);
    ui.querySelector('#beName').value=L.n;autosave();draw();box.hidden=true;say('📥 Importerad "'+L.n+'"')}
   catch(e){say('⚠️ Det där var ingen giltig bana (JSON med plats[] krävs)')}}}
 function test(){
  const w=validate();
  if(w.some(x=>/namn|plattformar|Målet måste/.test(x))){say('⚠️ '+w[0]);return}
  if(typeof PV==='undefined'||!PV.importLevel){say('Prövningen är inte laddad');return}
  if(typeof hero==='undefined'||!hero){say('Logga in med en hjälte först för att testa');return}
  autosave();fromTest=true;close();
  PV.importLevel(levelOut());
  try{msg('▶️ Testar "'+L.n+'" — Esc för Kronstad, /editor för att bygga vidare')}catch(e){}}
 /* ---------- ritning ---------- */
 function draw(){
  const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(r.width*dpr)){cv.width=r.width*dpr;cv.height=r.height*dpr}
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  const th=THEMES[L.themeKey]||THEMES.skog;
  const sky=c.createLinearGradient(0,0,0,r.height);
  sky.addColorStop(0,th.sky[0]);sky.addColorStop(.6,th.sky[1]);sky.addColorStop(1,th.sky[2]);
  c.fillStyle=sky;c.fillRect(0,0,r.width,r.height);
  const X=x=>(x-camX)*zoom,Y=y=>r.height*.86-(560-y)*zoom;
  c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=1;
  for(let gx=Math.floor(camX/200)*200;gx<camX+r.width/zoom;gx+=200){
   c.beginPath();c.moveTo(X(gx),0);c.lineTo(X(gx),r.height);c.stroke();
   c.fillStyle='rgba(255,255,255,.55)';c.font='11px sans-serif';c.fillText(gx,X(gx)+3,14)}
  c.strokeStyle='rgba(255,80,80,.5)';c.beginPath();c.moveTo(0,Y(560));c.lineTo(r.width,Y(560));c.stroke();
  c.fillStyle='rgba(255,180,180,.8)';c.fillText('faller du under röda linjen dör du',8,Y(560)-5);
  for(const p of L.plats){
   c.fillStyle=p.kind==='tra'?'#6a4a2c':p.kind==='fall'?'#a08a4a':th.body;
   c.fillRect(X(p.x),Y(p.y),p.w*zoom,p.h*zoom);
   c.fillStyle=th.top;c.fillRect(X(p.x)-1,Y(p.y)-4*zoom,p.w*zoom+2,7*zoom);
   if(p.mv){c.strokeStyle='#ffe98a';c.setLineDash([5,4]);
    c.strokeRect(X(p.x),Y(p.y),p.w*zoom,p.h*zoom);c.setLineDash([]);
    c.fillStyle='#ffe98a';c.font='700 13px sans-serif';c.fillText('↔',X(p.x+p.w/2)-6,Y(p.y)-8)}
   if(sel&&sel.o===p){c.strokeStyle='#fff';c.lineWidth=2;
    c.strokeRect(X(p.x)-2,Y(p.y)-2,p.w*zoom+4,p.h*zoom+4)}}
  c.fillStyle='#cfd6d2';
  for(const s of L.spikes)for(let x=s.x;x<s.x+s.w;x+=14){
   c.beginPath();c.moveTo(X(x),Y(s.y));c.lineTo(X(x+7),Y(s.y)-22*zoom);
   c.lineTo(X(x+14),Y(s.y));c.fill()}
  const mark=(x,y,t,col)=>{c.font='700 '+(15)+'px sans-serif';c.textAlign='center';
   c.fillStyle=col||'#fff';c.shadowColor='#000';c.shadowBlur=4;c.fillText(t,X(x),Y(y));c.shadowBlur=0;c.textAlign='left'};
  for(const a of L.axes){c.strokeStyle='#3a2c1c';c.lineWidth=3;
   c.beginPath();c.moveTo(X(a.x),Y(a.y-90));c.lineTo(X(a.x),Y(a.y+a.len));c.stroke();
   mark(a.x,a.y+a.len,'🪓')}
  for(const r2 of L.rocks)mark(r2.x,300,'🪨');
  for(const m of L.mobs){mark(m.x,m.y-8,'👹');
   c.strokeStyle='rgba(255,120,120,.6)';c.beginPath();
   c.moveTo(X(m.a),Y(m.y));c.lineTo(X(m.b),Y(m.y));c.stroke()}
  L.cps.forEach((cx,i)=>mark(cx,432,'🚩'+(i+1)));
  for(const ch of L.chests)mark(ch.x,ch.y,'🎁');
  mark(L.spawn.x,L.spawn.y-30,'📍 Start','#7dffc8');
  mark(L.goal,400,'🏁 Mål','#ffe98a');
  c.strokeStyle='rgba(255,233,138,.7)';c.setLineDash([6,5]);
  c.beginPath();c.moveTo(X(L.goal),Y(470));c.lineTo(X(L.goal),Y(330));c.stroke();c.setLineDash([]);
  if(drag&&drag.rect){c.strokeStyle='#fff';c.lineWidth=2;
   c.strokeRect(X(drag.rect.x),Y(drag.rect.y),drag.rect.w*zoom,drag.rect.h*zoom)}
  const w=validate();
  say(w.length?'⚠️ '+w[0]:'✅ Banan ser spelbar ut — '+L.plats.length+' plattformar, mål vid '+Math.round(L.goal)+' px. Dra i tom yta för att panorera, nyp/hjul zoomar.')}
 /* ---------- pekare ---------- */
 const toWorld=e=>{const r=cv.getBoundingClientRect();
  return{x:camX+(e.clientX-r.left)/zoom,y:560-(r.height*.86-(e.clientY-r.top))/zoom}};
 function pick(w){
  for(let i=L.plats.length-1;i>=0;i--){const p=L.plats[i];
   if(w.x>=p.x&&w.x<=p.x+p.w&&w.y>=p.y-14&&w.y<=p.y+p.h)return{k:'plats',o:p}}
  for(const s of L.spikes)if(w.x>=s.x&&w.x<=s.x+s.w&&Math.abs(w.y-s.y)<40)return{k:'spikes',o:s};
  for(const a of L.axes)if(Math.hypot(w.x-a.x,w.y-(a.y+a.len))<60)return{k:'axes',o:a};
  for(const r2 of L.rocks)if(Math.abs(w.x-r2.x)<50&&w.y<420)return{k:'rocks',o:r2};
  for(const m of L.mobs)if(Math.hypot(w.x-m.x,w.y-m.y)<60)return{k:'mobs',o:m};
  for(const ch of L.chests)if(Math.hypot(w.x-ch.x,w.y-ch.y)<55)return{k:'chests',o:ch};
  for(let i=0;i<L.cps.length;i++)if(Math.abs(w.x-L.cps[i])<45&&w.y>380)return{k:'cps',o:i};
  return null}
 function removeSel(){if(!sel)return;
  if(sel.k==='cps')L.cps.splice(sel.o,1);
  else{const a=L[sel.k],i=a.indexOf(sel.o);if(i>=0)a.splice(i,1)}sel=null}
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);
  const w=toWorld(e);drag={sx:e.clientX,sy:e.clientY,wx:w.x,wy:w.y,cam0:camX,moved:false,rect:null};
  const hit=pick(w);
  if(tool==='sudda'){if(hit){pushUndo();sel=hit;removeSel();autosave();draw()}return}
  if(hit&&(tool==='mark'||tool==='sten'||tool==='tra'||tool==='ruin'||tool==='fall'||tool==='rorlig'||tool==='spike')
     &&e.pointerType==='mouse'&&e.shiftKey){sel=hit;draw();return}
  if(['axe','rock','mob','cp','chest','goal','spawn'].includes(tool)){
   pushUndo();const x=snap(w.x),y=snap(w.y);
   if(tool==='axe')L.axes.push({x,y:Math.min(y,330),len:130,per:2.6});
   else if(tool==='rock')L.rocks.push({x,y:110,per:3.2});
   else if(tool==='mob')L.mobs.push({x,y:470,a:x-130,b:x+130,sp:70});
   else if(tool==='cp'){L.cps.push(x);L.cps.sort((a,b)=>a-b)}
   else if(tool==='chest')L.chests.push({id:'egen'+Date.now().toString(36),x,y});
   else if(tool==='goal')L.goal=x;
   else if(tool==='spawn')L.spawn={x,y:Math.min(y,440)};
   autosave();draw()}});
 cv.addEventListener('pointermove',e=>{if(!drag)return;
  const w=toWorld(e);
  if(Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)>7)drag.moved=true;
  if(['mark','sten','tra','ruin','fall','rorlig','spike'].includes(tool)&&drag.moved){
   const x0=snap(Math.min(drag.wx,w.x)),x1=snap(Math.max(drag.wx,w.x));
   drag.rect={x:x0,y:snap(drag.wy),w:Math.max(40,x1-x0),
    h:tool==='mark'?90:tool==='spike'?0:20};
   draw()}
  else if(drag.moved&&!['axe','rock','mob','cp','chest','goal','spawn','sudda'].includes(tool)){
   camX=Math.max(-300,drag.cam0-(e.clientX-drag.sx)/zoom);draw()}});
 cv.addEventListener('pointerup',e=>{if(!drag)return;
  if(drag.rect){pushUndo();const r=drag.rect;
   if(tool==='spike')L.spikes.push({x:r.x,y:r.y,w:r.w});
   else{const p={x:r.x,y:r.y,w:r.w,h:r.h,kind:tool==='rorlig'?'tra':tool};
    if(tool==='rorlig')p.mv={dx:150,dy:0,per:3.4,ph:(r.x%628)/100};
    if(tool==='fall'){p.fall=0;p.oy=r.y}
    L.plats.push(p);sel={k:'plats',o:p}}
   autosave()}
  else if(!drag.moved){const hit=pick(toWorld(e));sel=hit;draw()}
  drag=null;draw()});
 cv.addEventListener('wheel',e=>{e.preventDefault();
  zoom=Math.max(.16,Math.min(1.1,zoom*(e.deltaY<0?1.12:1/1.12)));draw()},{passive:false});
 addEventListener('resize',()=>{if(ui&&ui.style.display!=='none')draw()});
 addEventListener('keydown',e=>{if(!ui||ui.style.display==='none')return;
  if(e.key==='Escape')close();
  if((e.key==='Delete'||e.key==='Backspace')&&sel
     &&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){
   pushUndo();removeSel();autosave();draw()}});
 ui._draw=draw;ui._say=say;
 return ui}
function open(){build();ui.style.display='flex';
 ui.querySelector('#beName').value=L.n;ui.querySelector('#beTheme').value=L.themeKey||'skog';
 requestAnimationFrame(()=>ui._draw())}
function close(){if(ui)ui.style.display='none';autosave()}
/* öppna via chatt + knapp i prövningen */
if(typeof sendChat==='function'){const _sc=sendChat;
 sendChat=function(t){const s=String(t||'').trim().toLowerCase();
  if(s==='/editor'||s==='/bana'){open();return}return _sc(t)}}
setInterval(()=>{try{const pv=document.querySelector('#pvUI');
 if(pv&&!pv.querySelector('#pvEditorBtn')){const b=document.createElement('button');
  b.id='pvEditorBtn';b.textContent='🛠️ Baneditor';
  b.style.cssText='position:absolute;top:calc(env(safe-area-inset-top,0px) + 104px);left:10px;pointer-events:auto;background:rgba(10,24,18,.85);border:1px solid #7dffc8;border-radius:12px;color:#eafff2;padding:10px 14px;font-weight:700;z-index:2';
  b.onclick=()=>open();pv.append(b)}}catch(e){}},1500);
window.__baneditor={open,close,level:()=>clone(L),validate,
 set:o=>{L=Object.assign(blank(),clone(o));autosave();if(ui&&ui.style.display!=='none')ui._draw()},
 saved,store,test:()=>{open();ui.querySelector('#beTest').click()}};
})();

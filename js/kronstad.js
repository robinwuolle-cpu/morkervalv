/* Mörkervalv · kronstad.js — nya Kronstad: marknad, auktion, kanaler, Hall of Fame, meny
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== nya Kronstad: marknad, auktion, kanaler, Hall of Fame =================== */
const KR_DROP=[0,1,2,3,4,7,9,10];// hus som blir utomhusstånd
const KR_STALL=[{k:'smith',n:'Smeden',x:11,y:14.6,c:'#c8502a',p:'smide'},{k:'alch',n:'Alkemisten',x:15.5,y:14.6,c:'#3aa05a',p:'alk'},{k:'vendor',n:'Handlaren',x:20,y:14.6,c:'#d9a441',p:'last'},
 {k:'juvel',n:'Juveleraren',x:11,y:20.6,c:'#7a4ad8',p:'juvel'},{k:'bank',n:'Bankiren',x:15.5,y:20.6,c:'#2a6ac8',p:'bank'},{k:'barber',n:'Barberaren',x:20,y:20.6,c:'#c83a8a',p:'barb'},{k:'kock',n:'Kocken',x:24,y:17.6,c:'#c87a2a',p:'kock'}];
const KR_BR=[{x0:17,x1:20,y0:23,y1:26,h:1},{x0:35,x1:38,y0:23,y1:26,h:1},{x0:55,x1:58,y0:23,y1:26,h:1},{x0:24,x1:27,y0:35,y1:37,h:0}];
function krTile(Zn,x,y,v){if(x>0&&y>0&&x<Zn.N-1&&y<Zn.N-1)Zn.M[y*Zn.N+x]=v}
function krBuild(Zn){const N=Zn.N,M=Zn.M,inRect=(x,y,r)=>x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3];
 // utomhusstånd i stället för hus
 const gone=KR_DROP.map(i=>HOUSES[i]);for(const h of gone){for(let y=h[1];y<h[1]+h[3];y++)for(let x=h[0];x<h[0]+h[2];x++)M[y*N+x]=0}
 Zn.labels=Zn.labels.filter(l=>!gone.some(h=>h[4]===l.t)&&l.t!=='Marknaden');Zn.doors=(Zn.doors||[]).filter(d=>!KR_DROP.includes(d.i));
 Zn.decor=Zn.decor.filter(d=>!(d.k==='baner'&&gone.some(h=>d.x>=h[0]*T&&d.x<=(h[0]+h[2])*T&&Math.abs(d.y-(h[1]+h[3])*T)<4)));
 // tätare stadsmur
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(y<8||x<7||x>64)M[y*N+x]=1;
 Zn.torches=Zn.torches.filter(t=>t.y>=9*T&&t.x>=8*T&&t.x<=64*T&&!(Math.abs(t.x-36.5*T)<T*2&&Math.abs(t.y-24.5*T)<T*2));
 // kanaler och broar
 for(let x=7;x<=64;x++)for(const y of [24,25])krTile(Zn,x,y,3);
 for(let y=26;y<=44;y++)for(const x of [25,26])krTile(Zn,x,y,3);
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(x*x+y*y<=5)krTile(Zn,25+x+1,46+y,3);
 for(const b of KR_BR)for(let y=b.y0;y<=b.y1;y++)for(let x=b.x0;x<=b.x1;x++)if(M[y*N+x]===3)M[y*N+x]=0;
 Zn.decor=Zn.decor.filter(d=>{const tx=d.x/T|0,ty=d.y/T|0;return M[ty*N+tx]!==3});
 // NPC:er som hamnade i vattnet flyttas
 for(const n of Zn.npcs){const tx=n.hx/T|0,ty=n.hy/T|0;if(M[ty*N+tx]!==0){const s=openSpot(Zn,n.hx,n.hy+2*T);if(s){n.x=n.hx=n.tx=s.x;n.y=n.hy=n.ty=s.y}}}
 // marknadsstånd
 Zn.stalls=[];for(const s of KR_STALL){Zn.st=Zn.st.filter(o=>o.k!==s.k);Zn.st.push({k:s.k,x:s.x*T,y:s.y*T,n:s.n});Zn.stalls.push({x:s.x*T,y:(s.y+.75)*T,c:s.c,p:s.p})}
 Zn.labels.push({x:17.5*T,y:11.3*T,t:'Marknaden'});
 // auktionen: scen och stolar
 Zn.st=Zn.st.filter(o=>o.k!=='ah');Zn.st.push({k:'ah',x:56.5*T,y:11.4*T,n:'Auktionsförrättaren'});Zn.stage={x:52*T,y:9.6*T,w:9*T,h:3*T};Zn.chairs=[];
 for(const yy of [15.2,17,18.8,20.6])for(let xx=50.5;xx<=62.5;xx+=1.5)if(Math.abs(xx-56.5)>.9)Zn.chairs.push({x:xx*T,y:yy*T});
 Zn.labels.push({x:56.5*T,y:8.9*T,t:'Auktionen'});
 // Hall of Fame
 Zn.hof={x:36.5*T,y:10.4*T};Zn.st.push({k:'hof',x:36.5*T,y:14*T,n:'Hall of Fame'});Zn.labels.push({x:36.5*T,y:8.9*T,t:'Hall of Fame'});
 for(const [x,y] of [[31,10.5],[42,10.5],[31,19],[42,19]])Zn.decor.push({x:x*T,y:y*T,k:'staty',s:1,ph:x});
 // fler invånare
 const FOLK=[['Fiskhandlerskan Maj',16,28,'Färsk gädda från dammen!'],['Lärlingen Ivar',13,17.5,'Mästersmeden vill ha mer järn.'],['Dvärgen Brokk',22,18,'Bästa ölet finns hos kocken.'],['Tjuven Sly',28,21,'Jag har inte sett någonting...'],['Pilgrimen Ebba',36.5,20.5,'Har du sett draken på väggen? Den fälldes av hjältar.'],
  ['Kanalvakten Rolf',44,27,'Akta er för kanten, vattnet är kallt.'],['Budbäraren Siv',50,30,'Brev till Isborgen, brev till Isborgen!'],['Gamle Arne',53,21.5,'Jag har suttit på auktionen i trettio år.'],['Skomakaren Nils',28,30,'Nya stövlar? Gå till marknaden.'],['Barnet Tilde',33,49,'Jag ska bli gladiator när jag blir stor!'],
  ['Präst Halvard',40,49,'Ljuset vakar över Kronstad.'],['Musikern Elof',47,40,'Lyssna på kanalens sång…']];
 for(const [n,x,y,l] of FOLK){const s=openSpot(Zn,x*T,y*T);if(!s)continue;const o=mkNpc([n,'folk','bask',s.x/T,s.y/T,2.2]);o.k='folk';o.lines=[l];Zn.npcs.push(o)}
 try{zeMini(Zn)}catch(e){}}
{const _gzK=genZone;genZone=function(z){const Zn=_gzK(z);if(z==='stad')try{krBuild(Zn)}catch(e){repErr&&repErr('krBuild '+e.message,'stad')}return Zn}}
STC.hof='#ffcf6a';
{const _pgK=postGen;postGen=function(Zn){const r=_pgK(Zn);if(Zn&&Zn.z==='stad'&&Zn.mon&&!Zn.monMv){Zn.monMv=1;Zn.mon.y=29.6*T;Zn.fb=new Set([29*Zn.N+36,29*Zn.N+37])}return r}}
/* ---------- ritning ---------- */
function drawStall(s,tm){const x=s.x,y=s.y;g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,4,46,10,0,0,7);g.fill();
 // disk
 g.fillStyle='#7a5232';g.fillRect(-44,-26,88,26);g.fillStyle='#9a6a42';g.fillRect(-46,-30,92,7);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(-44,-26,88,26);g.strokeRect(-46,-30,92,7);
 g.strokeStyle='#5a3a22';g.lineWidth=1.5;for(let k=-30;k<=30;k+=15){g.beginPath();g.moveTo(k,-23);g.lineTo(k,-2);g.stroke()}
 // varor på disken
 const p=s.p;
 if(p==='smide'){g.fillStyle='#3a3a42';g.fillRect(-30,-40,26,9);g.fillRect(-24,-44,14,5);g.strokeStyle=OL;g.strokeRect(-30,-40,26,9);g.fillStyle='#c8c8d0';g.save();g.translate(14,-36);g.rotate(-.6);g.fillRect(-2,-16,4,24);g.fillStyle='#6a4a2a';g.fillRect(-5,6,10,4);g.restore();g.fillStyle='#ff7a2a';g.globalAlpha=.5+.3*Math.sin(tm*8);g.beginPath();g.arc(30,-34,5,0,7);g.fill();g.globalAlpha=1}
 else if(p==='alk'){for(const [cx,c] of [[-24,'#3aff7a'],[-8,'#ff4a6a'],[8,'#4ab0ff'],[24,'#ffcf3a']]){g.fillStyle=c;g.beginPath();g.arc(cx,-36,5,0,7);g.fill();g.fillRect(cx-2,-46,4,6);g.strokeStyle=OL;g.lineWidth=1.2;g.beginPath();g.arc(cx,-36,5,0,7);g.stroke()}}
 else if(p==='last'){for(const [cx,w,c] of [[-26,16,'#8a6a3a'],[-6,14,'#a07a42'],[14,18,'#7a5a32']]){g.fillStyle=c;g.fillRect(cx,-44,w,14);g.strokeStyle=OL;g.lineWidth=1.5;g.strokeRect(cx,-44,w,14)}g.fillStyle='#d9a441';g.beginPath();g.arc(32,-34,4,0,7);g.fill()}
 else if(p==='juvel'){for(let i=0;i<5;i++){const c=['#ff3a6a','#3affd0','#ffd34d','#a46aff','#4ab0ff'][i];g.fillStyle=c;g.beginPath();g.moveTo(-28+i*14,-40);g.lineTo(-24+i*14,-34);g.lineTo(-28+i*14,-30);g.lineTo(-32+i*14,-34);g.closePath();g.fill();if(Math.sin(tm*3+i)>.8){g.fillStyle='#fff';g.fillRect(-29+i*14,-42,2,2)}}}
 else if(p==='bank'){g.fillStyle='#5a4a3a';g.fillRect(-30,-46,30,16);g.strokeStyle=OL;g.lineWidth=1.5;g.strokeRect(-30,-46,30,16);g.fillStyle='#d9a441';g.fillRect(-17,-41,4,5);for(let i=0;i<4;i++){g.fillStyle='#ffd34d';g.beginPath();g.ellipse(14+(i%2)*6,-33-i*3,6,2.5,0,0,7);g.fill();g.strokeStyle='#8a6a1a';g.stroke()}}
 else if(p==='barb'){g.fillStyle='#bfe8ff';g.fillRect(-26,-50,16,20);g.strokeStyle='#d9a441';g.lineWidth=2;g.strokeRect(-26,-50,16,20);g.fillStyle='#c8c8d0';g.fillRect(6,-38,18,3);g.fillStyle='#6a4a2a';g.fillRect(20,-39,8,5)}
 else if(p==='kock'){g.fillStyle='#2a2a2a';g.beginPath();g.ellipse(-12,-36,16,7,0,0,7);g.fill();g.fillStyle='#c87a2a';g.beginPath();g.ellipse(-12,-38,13,4,0,0,7);g.fill();g.fillStyle='rgba(230,230,230,.4)';for(let k=0;k<3;k++){const ph=(tm*.5+k/3)%1;g.beginPath();g.arc(-12+Math.sin(tm+k)*4,-44-ph*24,4+ph*4,0,7);g.fill()}g.fillStyle='#d8b878';g.beginPath();g.arc(20,-36,6,0,7);g.fill()}
 g.restore()}
function drawChair(c){g.save();g.translate(c.x,c.y);g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,3,11,4,0,0,7);g.fill();g.fillStyle='#6a4428';g.strokeStyle=OL;g.lineWidth=1.5;g.fillRect(-9,-12,18,5);g.strokeRect(-9,-12,18,5);g.fillRect(-9,-7,3,9);g.fillRect(6,-7,3,9);g.fillStyle='#7a5232';g.fillRect(-9,-26,18,4);g.strokeRect(-9,-26,18,4);g.fillRect(-9,-22,3,10);g.fillRect(6,-22,3,10);g.restore()}
function drawStageBack(st,tm){const x=st.x,y=st.y,w=st.w;g.save();// ridå
 g.fillStyle='#5a1018';g.fillRect(x,y-70,w,70);for(let i=0;i<w;i+=14){g.fillStyle=i/14%2?'#7a1a24':'#6a141e';g.fillRect(x+i,y-70,10,70)}g.fillStyle='#d9a441';g.fillRect(x-4,y-76,w+8,8);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(x-4,y-76,w+8,8);
 g.fillStyle='#3a1a10';g.fillRect(x-10,y-76,8,76);g.fillRect(x+w+2,y-76,8,76);g.restore()}
function drawStageFloor(st){g.save();g.fillStyle='#6a4428';g.fillRect(st.x,st.y,st.w,st.h);g.strokeStyle='#4a2e1a';g.lineWidth=1.5;for(let i=10;i<st.h;i+=10){g.beginPath();g.moveTo(st.x,st.y+i);g.lineTo(st.x+st.w,st.y+i);g.stroke()}g.fillStyle='#4a2e1a';g.fillRect(st.x,st.y+st.h,st.w,8);g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(st.x,st.y,st.w,st.h+8);g.restore()}
function drawBridge(b){const x0=b.x0*T,x1=(b.x1+1)*T,y0=b.y0*T,y1=(b.y1+1)*T;g.save();g.fillStyle='#7a5232';g.fillRect(x0,y0,x1-x0,y1-y0);g.strokeStyle='#5a3a22';g.lineWidth=2;
 if(b.h){for(let y=y0+6;y<y1;y+=9){g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()}g.fillStyle='#4a2e1a';g.fillRect(x0-2,y0,5,y1-y0);g.fillRect(x1-3,y0,5,y1-y0)}
 else{for(let x=x0+6;x<x1;x+=9){g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke()}g.fillStyle='#4a2e1a';g.fillRect(x0,y0-2,x1-x0,5);g.fillRect(x0,y1-3,x1-x0,5)}
 g.strokeStyle=OL;g.lineWidth=1.5;g.strokeRect(x0,y0,x1-x0,y1-y0);g.restore()}
function drawRail(b){const x0=b.x0*T,x1=(b.x1+1)*T,y0=b.y0*T,y1=(b.y1+1)*T;g.save();g.strokeStyle='#3a2414';g.lineWidth=3;g.fillStyle='#5a3a22';
 if(b.h){for(const x of [x0+2,x1-2]){g.beginPath();g.moveTo(x,y0-18);g.lineTo(x,y1-18);g.stroke();for(let y=y0;y<=y1;y+=18)g.fillRect(x-2,y-20,4,20)}}else{for(const y of [y0+2,y1-2]){g.beginPath();g.moveTo(x0,y-18);g.lineTo(x1,y-18);g.stroke();for(let x=x0;x<=x1;x+=18)g.fillRect(x-2,y-20,4,20)}}g.restore()}
let HOF=null,hofSub=null;
function hofLoad(){if(hofSub||!db)return;try{hofSub=db.doc('hof/nid').onSnapshot(d=>{const v=d&&(d.data?d.data():d);HOF=v&&typeof v==='object'?v:null},()=>{})}catch(e){}}
function drawHofWall(h,tm){const x=h.x,y=h.y;g.save();g.translate(x,y);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,6,150,16,0,0,7);g.fill();
 g.fillStyle='#4a4048';g.fillRect(-150,-140,300,140);for(let r=0;r<7;r++)for(let c=0;c<10;c++){g.fillStyle=(r+c)%2?'#544a52':'#4a4048';g.fillRect(-150+c*30+(r%2?15:0),-140+r*20,28,18)}
 g.strokeStyle=OL;g.lineWidth=3;g.strokeRect(-150,-140,300,140);g.fillStyle='#d9a441';g.fillRect(-156,-150,312,12);g.strokeRect(-156,-150,312,12);
 for(const bx of [-120,120]){g.fillStyle='#8a1a24';g.fillRect(bx-14,-130,28,70);g.beginPath();g.moveTo(bx-14,-60);g.lineTo(bx,-50);g.lineTo(bx+14,-60);g.fill();g.fillStyle='#d9a441';g.beginPath();g.arc(bx,-100,7,0,7);g.fill()}
 // sköld med drakhuvud
 g.fillStyle='#6a4428';g.beginPath();g.moveTo(-48,-128);g.lineTo(48,-128);g.lineTo(42,-56);g.lineTo(0,-34);g.lineTo(-42,-56);g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=4;g.stroke();
 const n=HOF&&num(HOF.n)||0;
 if(n>0){g.save();g.translate(0,-84);const dk='#5a121a',bd='#7a1a22';
  for(const s of [-1,1]){g.fillStyle='#e8dcc8';g.beginPath();g.moveTo(s*14,-18);g.quadraticCurveTo(s*40,-40,s*46,-20);g.lineTo(s*20,-10);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=2;g.stroke()}
  g.fillStyle=bd;g.beginPath();g.ellipse(0,-6,24,20,0,0,7);g.fill();g.strokeStyle=OL;g.lineWidth=2.5;g.stroke();
  g.fillStyle=bd;g.beginPath();g.moveTo(-14,4);g.lineTo(14,4);g.lineTo(9,34);g.lineTo(-9,34);g.closePath();g.fill();g.stroke();
  g.fillStyle=dk;g.beginPath();g.moveTo(-10,24);g.lineTo(10,24);g.lineTo(7,42);g.lineTo(-7,42);g.closePath();g.fill();g.stroke();
  for(const s of [-1,1]){g.fillStyle='#2a0a0a';g.beginPath();g.ellipse(s*10,-8,4,2.5,0,0,7);g.fill();g.fillStyle='#ff8a1e';g.globalAlpha=.25+.15*Math.sin(tm*2);g.beginPath();g.ellipse(s*10,-8,3,1.6,0,0,7);g.fill();g.globalAlpha=1}
  g.fillStyle='#e8dcc8';for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*2.6-1.2,34);g.lineTo(i*2.6,40);g.lineTo(i*2.6+1.2,34);g.fill()}g.restore()}
 else{g.fillStyle='rgba(243,234,216,.6)';g.font='700 12px sans-serif';g.textAlign='center';g.fillText('Väntar på',0,-90);g.fillText('Nidhöggs huvud',0,-74)}
 g.font='800 13px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';const t2=n>0?'Nidhögg · fälld '+n+' '+(n===1?'gång':'gånger'):'Nidhögg · ännu inte fälld';g.strokeText(t2,0,-14);g.fillStyle='#ffcf6a';g.fillText(t2,0,-14);
 g.restore()}
{const _veK=v5Ents;v5Ents=function(ents,vis,tm){_veK(ents,vis,tm);if(Z.z!=='stad')return;hofLoad();for(const s of Z.stalls||[])if(vis(s,120))ents.push({y:s.y,d:()=>drawStall(s,tm)});for(const c of Z.chairs||[])if(vis(c,60))ents.push({y:c.y,d:()=>drawChair(c)});
 if(Z.stage&&vis({x:Z.stage.x+Z.stage.w/2,y:Z.stage.y},300))ents.push({y:Z.stage.y-1,d:()=>drawStageBack(Z.stage,tm)});if(Z.hof&&vis(Z.hof,320))ents.push({y:Z.hof.y,d:()=>drawHofWall(Z.hof,tm)});
 for(const b of KR_BR)if(vis({x:(b.x0+b.x1)/2*T,y:(b.y0+b.y1)/2*T},200))ents.push({y:(b.y1+1)*T,d:()=>drawRail(b)})}}
{const _flK=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flK(x0,x1,y0,y1,tm);if(!Z||Z.z!=='stad')return;try{for(const b of KR_BR)drawBridge(b);if(Z.stage)drawStageFloor(Z.stage);
 if(Z.hof){g.save();g.fillStyle='rgba(230,220,200,.12)';g.fillRect(30*T,10.6*T,13*T,10*T);g.strokeStyle='rgba(217,164,65,.5)';g.lineWidth=2;g.strokeRect(30*T,10.6*T,13*T,10*T);g.restore()}}catch(e){}}}
/* ---------- Hall of Fame: huvudet, rekord och world first ---------- */
const fmtMs=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s'};
const fmtD=t=>{const d=new Date(t);return d.toLocaleDateString('sv-SE')+' '+d.toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})};
async function hofCount(){if(!db)return;try{const r=db.doc('hof/nid');const s=await r.get();const d=s.exists?s.data():{};await r.set(Object.assign({},d,{n:(num(d.n)||0)+1,last:Date.now()}))}catch(e){}}
{const _ldH=drLead;drLead=function(dt,ps){const was=DR.dd;_ldH(dt,ps);if(!was&&DR.dd)hofCount()}}
{const _drH=drReward;drReward=function(){const s=drState();const names=[hero.name];for(const q of peers.values())if(q.z==='drake'&&!q.dummy)names.push(q.n);
 if(s&&s.k){hero.nidHead={k:s.k,ms:Math.max(0,s.k-(s.pt||s.k)),t:Date.now(),names:names.slice(0,10)};dirty=1;setTimeout(()=>msg('Du fick Nidhöggs huvud! Häng upp det i Hall of Fame i Kronstad.'),3000)}return _drH()}}
async function hofHang(){const h=hero.nidHead;if(!h){msg('Du har inget huvud att hänga upp');return}if(!db){msg('Ingen anslutning');return}
 try{const r=db.doc('hof/nid');const s=await r.get();const d=s.exists?s.data():{};const kills=Array.isArray(d.kills)?d.kills.slice():[];
  if(kills.some(k=>k.k===h.k)){msg('Det här huvudet hänger redan uppe · någon i din grupp hann före');hero.nidHead=null;dirty=1;renderPnl();return}
  kills.push({k:h.k,ms:h.ms,t:h.t,names:h.names,by:hero.name});kills.sort((a,b)=>a.k-b.k);const keep=kills.length>200?[kills[0],...kills.slice(-199)]:kills;
  await r.set(Object.assign({},d,{kills:keep,n:Math.max(num(d.n)||0,keep.length),hung:Date.now(),hb:hero.name}));hero.nidHead=null;dirty=1;cntAdd('hofhang');msg('Nidhöggs huvud hänger nu i Hall of Fame!');snd('lvl');renderPnl()}catch(e){msg('Det gick inte att spara · försök igen')}}
PANELS.hof=T2=>{T2.textContent='Hall of Fame';hofLoad();const d=HOF||{},kills=Array.isArray(d.kills)?d.kills:[],n=num(d.n)||0;
 pnlB.append(Pp('Här hänger huvudena från Kronstads största segrar. När din grupp fäller Nidhögg får ni hennes huvud. Häng upp det här så skrivs ni in i historien.','small'));
 if(hero.nidHead)pnlB.append(el('div',{className:'row'},Pp('Du bär på Nidhöggs huvud · fälld på '+fmtMs(hero.nidHead.ms)+' av '+hero.nidHead.names.join(', '),''),Bt('Häng upp huvudet',()=>hofHang(),'gold')));
 pnlB.append(H3('Nidhögg'),kv([['Fälld totalt',n+' '+(n===1?'gång':'gånger')],['Upphängda huvuden',String(kills.length)]]));
 if(!kills.length){pnlB.append(Pp('Ingen har hängt upp Nidhöggs huvud än. World first väntar fortfarande!'));return}
 const wf=kills[0];pnlB.append(H3('World first'),el('div',{className:'hofwf'},el('b',{textContent:wf.names.join(', ')}),el('span',{textContent:fmtD(wf.k)+' · '+fmtMs(wf.ms)})));
 const fast=kills.slice().sort((a,b)=>a.ms-b.ms).slice(0,5);pnlB.append(H3('Snabbaste'),el('div',{className:'list'},...fast.map((k,i)=>LI((i+1)+'. '+fmtMs(k.ms),k.names.join(', ')+' · '+fmtD(k.k),i===0?'#ffcf6a':'#f3ead8'))));
 pnlB.append(H3('Senaste'),el('div',{className:'list'},...kills.slice(-10).reverse().map(k=>LI(fmtD(k.k)+' · '+fmtMs(k.ms),k.names.join(', '),'#d8ccb4'))))};
{const _fhHF=fixHero;fixHero=function(h){const n=_fhHF(h);if(n&&h&&h.nidHead&&typeof h.nidHead==='object')n.nidHead={k:num(h.nidHead.k),ms:num(h.nidHead.ms),t:num(h.nidHead.t),names:(Array.isArray(h.nidHead.names)?h.nidHead.names:[]).map(x=>clean(x).slice(0,20)).slice(0,10)};return n}}

/* =================== ny meny: allt samlat bakom menyknappen =================== */
const MENU_G=[
 ['Mest använt',[['Väska','🎒'],['Karaktär (C)','🧙'],['Spellbok (P)','📖'],['Karta','🗺️'],['Uppdrag','📜'],['Rid','🐎'],['Socialt','👥'],['Hemsten (Y)','🏠'],['Skade-mätare (K)','📈']]],
 ['Hjälten',[['Talanger','⭐'],['Förmågeträd','🌳'],['Mästarträd','💠'],['Runor','🔮'],['Stil och vingar','🪽'],['Husdjur','🐾'],['Samlingsalbum','📚'],['Hjältesidor','🛡️']]],
 ['Äventyr',[['Världskarta','🌍'],['Dungeon Journal (L)','💀'],['Världsbossar','🐉'],['Bossjakt','🎯'],['Tornet','🗼'],['Raid: Isdrottningen','❄️'],['Mästarprovet','🏆'],['Riftsäsong','🌀'],['Dagliga utmaningar','📅'],['Skattkistor','🧰'],['Gruppsökare','🔍'],['Träningsdocka','🥋']]],
 ['PvP och socialt',[['Lagarenan','⚔️'],['Klankrig','🏰'],['Topplista','📊'],['Värva vänner','🤝'],['Emotes','😀']]],
 ['Yrken och belöningar',[['Material och yrken','⚒️'],['Smedsbeställningar','📦'],['Prestationer','🏅'],['Säsongsbana','🎟️'],['Inloggningsbelöning','🎁']]],
 ['Verktyg',[['Stridslogg','📋'],['Fotoläge','📷'],['Nyheter','📰'],['Kontroller','🎮'],['Inställningar','⚙️'],['Redigera zon','✏️']]]];
{const _mnN=PANELS.meny;PANELS.meny=T2=>{_mnN(T2);const old=new Map();for(const b of [...pnlB.querySelectorAll('button')]){const t=b.textContent.trim().replace(/ •$/,'');if(!old.has(t))old.set(t,b)}pnlB.replaceChildren();T2.textContent='Meny';
 const extra=[];if(!$('#bGm').hidden)extra.push(['Kartbyggaren','🧱',()=>{closePnl();$('#bGm').click()}]);if(!$('#bForm').hidden)extra.push(['Byt form','🐻',()=>{closePnl();$('#bForm').click()}]);
 const used=new Set();
 for(const [gn,items] of MENU_G){const tiles=[];for(const [lab,ic] of items){const b=old.get(lab);if(!b)continue;used.add(lab);tiles.push(el('button',{type:'button',className:'mt',on:()=>b.click()},el('i',{textContent:ic}),el('span',{textContent:lab.replace(/ \([A-Z]\)$/,'')})))}
  if(gn==='Mest använt')for(const [lab,ic,f] of extra)tiles.push(el('button',{type:'button',className:'mt',on:f},el('i',{textContent:ic}),el('span',{textContent:lab})));
  if(tiles.length)pnlB.append(el('div',{className:'mg'},gn),el('div',{className:'mtg'+(gn==='Mest använt'?' big':'')},...tiles))}
 const rest=[...old.keys()].filter(k=>!used.has(k));if(rest.length)pnlB.append(el('div',{className:'mg'},'Övrigt'),el('div',{className:'mtg'},...rest.map(lab=>el('button',{type:'button',className:'mt',on:()=>old.get(lab).click()},el('i',{textContent:'•'}),el('span',{textContent:lab})))))}}


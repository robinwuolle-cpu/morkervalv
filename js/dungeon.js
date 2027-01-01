/* Mörkervalv · dungeon.js — Urskogens hjärta + zondungeons, kill streak, handkontrollbindning
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* =================== Urskogens hjärta: 5-mannadungeon, labyrint med skogens djur och fem bossar =================== */
const UT0=MT.length;MT.push(
 {n:'Skogsvarg',col:'#6f6e72',hp:40,dmg:10,sp:135,r:15,xp:26,deb:['slow',.12],beast:1},
 {n:'Urbjörn',col:'#5a3a22',hp:95,dmg:16,sp:72,r:22,xp:42,beast:1},
 {n:'Kronhjort',col:'#a8784a',hp:52,dmg:12,sp:125,r:17,xp:30,beast:1},
 {n:'Jätteälg',col:'#4a3626',hp:115,dmg:18,sp:78,r:24,xp:46,beast:1},
 {n:'Stormkorp',col:'#24242e',hp:34,dmg:11,sp:150,r:13,xp:28,beast:1});
const UW=UT0,UB=UT0+1,UH=UT0+2,UA=UT0+3,UK=UT0+4;
Object.assign(ZN,{urskog:'Urskogens hjärta'});ZLV.urskog=[30,60];PCOL.urskog='#7ad06a';WINST.urskog='Urskogens hjärta';
PAL.urskog={f:['#1f2c18','#22301a','#1d2916','#24331c'],w:['#173a1c','#153418','#1a401f','#16381b'],top:'#2f6a34',face:'#0c1a0e',fog:.86};DECOR.urskog='gran';
const UBOSS=[{n:'Gråfäll, flockens alfa',t:UW,sc:1.7},{n:'Ursa den vilda',t:UB,sc:1.5},{n:'Silverhorn',t:UH,sc:1.7},{n:'Mossbrand, älgkungen',t:UA,sc:1.6},{n:'Svartvinge, korpdrottningen',t:UK,sc:2.4}];
GEN11.urskog=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=9,S6=6;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 const ox=cx=>2+cx*S6,oy=cy=>2+cy*S6;const vis=new Set(),E=new Map(),key=(x,y)=>x+','+y,nb=(a,b)=>{(E.get(a)||E.set(a,[]).get(a)).push(b);(E.get(b)||E.set(b,[]).get(b)).push(a)};
 // labyrint med djupet först
 const st=[[0,0]];vis.add('0,0');while(st.length){const [x,y]=st[st.length-1];const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<C&&!vis.has(key(a,b)));if(!opts.length){st.pop();continue}const [a,b]=opts[(R()*opts.length)|0];vis.add(key(a,b));nb(key(x,y),key(a,b));st.push([a,b])}
 for(let cy=0;cy<C;cy++)for(let cx=0;cx<C;cx++){for(let y=1;y<=4;y++)for(let x=1;x<=4;x++)set(ox(cx)+x,oy(cy)+y);for(const k of E.get(key(cx,cy))||[]){const [a,b]=k.split(',').map(Number);if(a===cx+1)for(let y=2;y<=3;y++)for(let x=5;x<=6;x++)set(ox(cx)+x,oy(cy)+y);if(b===cy+1)for(let x=2;x<=3;x++)for(let y=5;y<=6;y++)set(ox(cx)+x,oy(cy)+y)}}
 // vägen från A till B
 const prev=new Map([['0,0',null]]),q=['0,0'];while(q.length){const c=q.shift();for(const n2 of E.get(c)||[])if(!prev.has(n2)){prev.set(n2,c);q.push(n2)}}
 const path=[];let c=key(C-1,C-1);while(c){path.unshift(c);c=prev.get(c)}const onPath=new Set(path);
 const ctr=k=>{const [a,b]=k.split(',').map(Number);return[(ox(a)+3)*T,(oy(b)+3)*T]};
 Z.urPath=path.map(ctr);
 const bossAt=[1,2,3,4,5].map(i=>Math.min(path.length-1,Math.round(path.length*i/5.2)));bossAt[4]=path.length-1;
 bossAt.forEach((pi,i)=>{const [a,b]=path[pi].split(',').map(Number);const cx2=ox(a)+3,cy2=oy(b)+3;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=4.2){const tx=cx2+x,ty=cy2+y;const ca=Math.floor((tx-2)/S6),cb=Math.floor((ty-2)/S6);if(ca===a&&cb===b||Math.hypot(x,y)<3)set(tx,ty)}
  const [px,py]=ctr(path[pi]);const B=UBOSS[i];Z.camps.push({id:'urs:boss'+(i+1),x:px,y:py,t:B.t,boss:true,rare:B.n,ub:i+1})});
 const bossSet=new Set(bossAt.map(i=>path[i]));
 // flockar: varje del av vägen har sina djur, med patruller mellan rummen
 let n=0;const sec=k=>{const i=path.indexOf(k);if(i<0)return 2;return bossAt.findIndex(b=>i<=b)};
 const packs=[[UW,UW,UK],[UW,UB,UW],[UH,UK,UH],[UA,UK,UH],[UK,UW,UA]];
 for(const k of E.keys()){if(k==='0,0'||bossSet.has(k))continue;const [px,py]=ctr(k);const s=Math.max(0,sec(k));const types=packs[Math.min(4,s)];if(R()>(onPath.has(k)?.7:.45))continue;const cnt=onPath.has(k)?2+((R()*2)|0):1+((R()*2)|0);
  const nbs=E.get(k)||[];const pat=R()<.3&&nbs.length?ctr(nbs[(R()*nbs.length)|0]):null;
  for(let j=0;j<cnt;j++){const a=j/cnt*6.283;Z.camps.push({id:'urs:boss:m'+(n++),x:px+Math.cos(a)*36,y:py+Math.sin(a)*30,t:types[(R()*types.length)|0],pat:j===0?pat:null,grp:k})}}
 // ingång A och utgång B
 const [ax,ay]=ctr('0,0'),[bx,by]=ctr(path[path.length-1]);Z.sx=ax;Z.sy=ay+20;Z.portals=[{x:ax-60,y:ay-40,to:'trask'}];Z.urExit={x:bx+70,y:by+40};
 Z.labels.push({x:ax,y:ay-80,t:'A · Urskogens port'},{x:bx,y:by-110,t:'B · Korpdrottningens krona'});
 for(const k of E.keys()){const [px,py]=ctr(k);if(R()<.6)Z.torches.push({x:px+(R()<.5?-1:1)*1.6*T,y:py-1.6*T,post:1})}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(M[y*N+x]===1&&R()<.06&&(M[y*N+x+1]===0||M[(y+1)*N+x]===0))Z.decor.push({x:(x+.5)*T,y:(y+.9)*T,k:'gran',s:.8+R()*.5,ph:R()*6})};
// rätt nivå på djuren: minst 35, och lika högt som den starkaste i gruppen
{const _ct=campTick;campTick=function(){if(Z&&Z.z==='urskog'){let L=hero.lvl;if(P.party)for(const m of P.party.mem){const q=peers.get(m.p);if(q&&q.l)L=Math.max(L,q.l|0)}L=Math.max(35,Math.min(60,L+1));for(const c of Z.camps)c.lv=c.ub?L+2:L}return _ct.apply(this,arguments)}}
// när djuren dyker upp: eliter, roller och bossar
function urInit(m){m.vm=1;m.urInit=1;const c=Z.camps.find(x=>x.id===m.cid);if(!c)return;
 if(c.ub){const B=UBOSS[c.ub-1];m.ub=c.ub;m.bn=B.n;m.name=B.n.split(',')[0];m.bsc=B.sc;m.r=Math.round(MT[m.t].r*B.sc);m.mhp*=2.2;m.hp=Math.min(m.hp,m.mhp);m.dmg=vdDmg(m.lv,m.t)*1.5;m.mt={};m.aggro=0;m.el=1}
 else{m.el=1;m.mhp*=3.2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,m.t);m.pat=c.pat;m.grp=c.grp;if(m.t===UK){m.ranged=1;m.cast=2+Math.random()*2}}
 m.xp=Math.round(m.xp*(m.ub?6:2.5));m.hx=c.x;m.hy=c.y}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!Z||!vdz(Z.z))return;try{if(Z.z==='urskog')for(const m of mobs)if(!m.urInit&&(m.cid&&String(m.cid).startsWith('urs:')||m.urAdd))urInit(m);urTick(dt||0)}catch(e){}}}
// markeringar på marken: gå ur dem
const UTG=[];
function urTel(o){UTG.push(Object.assign({t:o.m||1.4},o))}
function urInside(o,x,y){if(o.k==='circle')return Math.hypot(x-o.x,(y-o.y)/.62)<o.r;if(o.k==='ring')return Math.hypot(x-o.x,(y-o.y)/.62)<o.r;if(o.k==='line'){const dx=Math.cos(o.a),dy=Math.sin(o.a),rx=x-o.x,ry=y-o.y,al=rx*dx+ry*dy,pe=Math.abs(-rx*dy+ry*dx);return al>0&&al<o.len&&pe<o.w}
 if(o.k==='cone'){const d=Math.hypot(x-o.x,y-o.y);if(d>o.r)return false;let da=Math.atan2(y-o.y,x-o.x)-o.a;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<o.sp}return false}
function urTick(dt){for(const o of UTG){o.t-=dt;if(o.t<=0&&!o.done){o.done=1;if(P.dead<=0&&urInside(o,P.x,P.y)&&(!o.dmg||losClear(o.x,o.y,P.x,P.y))){hurtP(o.dmg);if(o.deb)fxTaggedDebuff(o.deb,o.fxTag)}fxAdd({k:'boom',x:o.k==='line'?o.x+Math.cos(o.a)*o.len/2:o.x,y:o.k==='line'?o.y+Math.sin(o.a)*o.len/2:o.y,r:o.r||60,t:.35,m:.35});if(o.cb)try{o.cb()}catch(e){}}}
 for(let i=UTG.length-1;i>=0;i--)if(UTG[i].done)UTG.splice(i,1)}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);if(!Z||!vdz(Z.z))return;try{for(const o of UTG){const k=1-o.t/(o.m||1.4);g.save();g.fillStyle=telFill(.14+.16*k);g.strokeStyle=telStroke();g.lineWidth=2;
  if(o.k==='circle'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.ellipse(o.x,o.y,o.r*k,o.r*.62*k,0,0,7);g.fill()}
  else if(o.k==='ring'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.strokeStyle='rgba(255,200,120,.9)';g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r*k,o.r*.62*k,0,0,7);g.stroke()}
  else if(o.k==='line'){g.translate(o.x,o.y);g.rotate(o.a);g.fillRect(0,-o.w,o.len,o.w*2);g.strokeRect(0,-o.w,o.len,o.w*2);g.fillStyle=telFill(.35);g.fillRect(0,-o.w,o.len*k,o.w*2)}
  else if(o.k==='cone'){g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r*k,o.a-o.sp,o.a+o.sp);g.closePath();g.fill()}
  else if(o.k==='glade'){g.fillStyle='rgba(120,255,140,.18)';g.strokeStyle='rgba(150,255,160,.8)';g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke()}
  g.restore()}
 if(Z.urExit&&!mobs.some(m=>m.ub===5&&!m.dead)&&Z.cs['urs:boss5']&&Z.cs['urs:boss5'].dead>Date.now()){const e=Z.urExit;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(e.x,e.y-30,0,e.x,e.y-30,60);gl.addColorStop(0,'rgba(160,255,150,.8)');gl.addColorStop(1,'rgba(60,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(e.x,e.y-30,60,0,7);g.fill();g.restore()}}catch(e){}}}
// utgången öppnas när korpdrottningen är fälld
{const _u2=update;update=function(dt){_u2.apply(this,arguments);try{if(Z&&Z.z==='urskog'&&Z.urExit&&Z.cs['urs:boss5']&&Z.cs['urs:boss5'].dead>Date.now()&&Math.hypot(P.x-Z.urExit.x,P.y-Z.urExit.y+30)<40&&portalCd<=0){msg('Du har tagit dig igenom Urskogens hjärta!');travel('trask')}}catch(e){}}}
// djurens beteende: står still tills man slår dem eller går nära, patrullerar, flockar, distansdjur
function urLos(a,b){const n=10;for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(solid(x,y))return false}return true}
function urAggro(m){if(m.aggro)return;m.aggro=1;for(const o of mobs)if(o!==m&&o.vm&&!o.dead&&!o.aggro&&Math.hypot(o.x-m.x,o.y-m.y)<200&&urLos(o,m)){o.aggro=1}}
{const _ai=mobAI;mobAI=function(m,dt){if(!m||!m.vm||m.ai)return _ai.apply(this,arguments);
 const d=Math.hypot(P.x-m.x,P.y-m.y);if(!m.aggro){m.acd-=dt;m.hit-=dt;m.lunge-=dt;for(const k in m.db){const e=m.db[k];e.t-=dt;if(e.t<=0)delete m.db[k]}if(P.dead<=0&&d<(P.stealth?67:(m.ub?150:125))&&urLos(m,P))urAggro(m);
  else{if(m.pat){m.pp=m.pp||0;const tx=m.pp?m.pat[0]:m.hx,ty=m.pp?m.pat[1]:m.hy,dd=Math.hypot(tx-m.x,ty-m.y);if(dd<8)m.pp=1-m.pp;else mobPathStep(m,tx,ty,m.sp*.35,dt)}return}}
 if(P.dead>0){m.aggro=0;return _ai.apply(this,arguments)}
 if(m.flyT>0){m.flyT-=dt;return}
 if(m.ranged&&!(m.db.stun||m.db.freeze)){m.acd-=dt;m.hit-=dt;m.lunge-=dt;for(const k in m.db){const e=m.db[k];e.t-=dt;if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;hitMob(m,e.dps*.5,{dot:1,nocrit:1,noMeter:e.src==='bot'?1:0});if(m.dead)return}}if(e.t<=0)delete m.db[k]}
  const want=240;if(d<want-50)move(m,-(P.x-m.x)/d*m.sp*.8*dt,-(P.y-m.y)/d*m.sp*.8*dt,1);else if(d>want+80)mobPathStep(m,P.x,P.y,m.sp,dt);
  m.cast-=dt;if(m.cast<=0){m.cast=3.2+Math.random()*1.2;m.lunge=.3;urTel({k:'circle',x:P.x,y:P.y,r:70,m:1.3,dmg:m.dmg*1.5})}return}
 _ai.apply(this,arguments);if(m.ub&&!m.dead)urBoss(m,dt,d)}}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&m.vm){if(m.flyT>0){pop(m.x,m.y-80,'Utom räckhåll','#c8c8d8');return}urAggro(m)}return _hm.apply(this,arguments)}}
// bossarnas mekaniker
function urAdd(t,x,y,lvm){const m=mkMobFrom(t,Math.max(35,hero.lvl),x,y,{});m.urAdd=1;m.vm=1;m.aggro=1;m.el=1;m.mhp*=2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,t);m.xp=0;m.rewarded=1;if(t===UK){m.ranged=1;m.cast=1.5}mobs.push(m);return m}
function urCD(m,k,cd,first){if(m.mt[k]==null)m.mt[k]=first!=null?first:cd;return m.mt[k]<=0?(m.mt[k]=cd,true):false}
function urBoss(m,dt,d){for(const k in m.mt)m.mt[k]-=dt;const f=m.hp/m.mhp,a=Math.atan2(P.y-m.y,P.x-m.x),say=(t,c)=>{try{faSay(t)}catch(e){}return pop(m.x,m.y-m.r*2-40,t,c||'#ff8a5a')};
 if(m.ub===1){// Gråfäll: ylande flock, strupgrepp, raseri
  if(urCD(m,'yl',16,6)){say('Ylande!');for(let i=0;i<2;i++){const aa=Math.random()*6.28;urAdd(UW,m.x+Math.cos(aa)*120,m.y+Math.sin(aa)*80)}}
  if(d<90&&losClear(m.x,m.y,P.x,P.y)&&urCD(m,'sg',9,4)){say('Strupgrepp');applyPDeb('poison');hurtP(m.dmg*.8)}
  if(f<.3&&!m.rage){m.rage=1;m.dmg*=1.3;m.sp*=1.25;say('Flockens raseri!','#ff3a3a')}}
 else if(m.ub===2){// Ursa: jordskalv runt sig, rusning i en linje
  if(urCD(m,'js',11,5)){say('Jordskalv!');urTel({k:'ring',x:m.x,y:m.y,r:170,m:1.6,dmg:m.dmg*2,deb:'stun'})}
  if(urCD(m,'ru',15,9)){say('Rusning!');const ln=Math.min(420,d+120),aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:ln,w:30,m:1.2,dmg:m.dmg*1.8,cb:()=>{const nx=m.x+Math.cos(aa)*ln*.9,ny=m.y+Math.sin(aa)*ln*.9;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}}
 else if(m.ub===3){// Silverhorn: hornstöt och läkande gläntor som spelarna måste ta
  if(urCD(m,'hs',9,4)){say('Hornstöt!');const aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:360,w:26,m:1.1,dmg:m.dmg*1.9,cb:()=>{const nx=m.x+Math.cos(aa)*300,ny=m.y+Math.sin(aa)*300;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}
  if(urCD(m,'gl',20,10)){say('Skogens källa','#7dff9a');m.glades=[];for(let i=0;i<2;i++){const aa=Math.random()*6.28;const gl={k:'glade',x:m.hx+Math.cos(aa)*150,y:m.hy+Math.sin(aa)*100,r:60,t:9,m:9,dmg:0};UTG.push(gl);m.glades.push(gl)}msg('Ställ dig i de gröna gläntorna så Silverhorn inte kan läka sig!')}
  if(m.glades)for(const gl of m.glades)if(!gl.done&&!urInside(gl,P.x,P.y)){m.hp=Math.min(m.mhp,m.hp+m.mhp*.012*dt)}}
 else if(m.ub===4){// Mossbrand: trampstorm framåt, fallande träd, rötter
  if(urCD(m,'tr',7,3)){say('Trampstorm!');urTel({k:'cone',x:m.x,y:m.y,a,r:230,sp:.75,m:1.2,dmg:m.dmg*2})}
  if(urCD(m,'ft',12,7)){say('Fallande träd!');for(let i=0;i<4;i++)urTel({k:'circle',x:P.x+(Math.random()-.5)*220,y:P.y+(Math.random()-.5)*140,r:58,m:1.6,dmg:m.dmg*2.2})}
  if(f<.5&&urCD(m,'ro',14,0)){say('Rötter!','#9be07a');fxTaggedDebuff('freeze','root')}}
 else if(m.ub===5){// Svartvinge: fjäderstorm, dykattack, korpar, flyger upp vid halva livet
  if(urCD(m,'fs',8,4)){say('Fjäderstorm!');for(let i=0;i<6;i++){const aa=i/6*6.28;urTel({k:'circle',x:P.x+Math.cos(aa)*110,y:P.y+Math.sin(aa)*70,r:50,m:1.4,dmg:m.dmg*1.4})}urTel({k:'circle',x:P.x,y:P.y,r:50,m:1.6,dmg:m.dmg*1.4})}
  if(urCD(m,'dy',16,9)){say('Dykattack!');urTel({k:'line',x:m.x,y:m.y,a,len:480,w:32,m:1.4,dmg:m.dmg*2.4})}
  if(urCD(m,'ko',22,12)){say('Korparna!');for(let i=0;i<3;i++){const aa=Math.random()*6.28;urAdd(UK,m.x+Math.cos(aa)*140,m.y+Math.sin(aa)*90)}}
  if(f<.5&&!m.flew){m.flew=1;m.flyT=8;say('Svartvinge lyfter!','#c8b8ff');for(let k=0;k<6;k++)setTimeout(()=>{if(Z&&Z.z==='urskog'&&P.dead<=0)for(let i=0;i<3;i++)urTel({k:'circle',x:P.x+(Math.random()-.5)*240,y:P.y+(Math.random()-.5)*160,r:55,m:1.3,dmg:m.dmg*1.6})},k*1300)}}}
// djuren ritas
/* Urskogens djur i 18 vinklar (Robin 2026-12-15, familj 2): samma projektion
   som drawMob18 i js/5-grafik.js — blickriktningen kvantiseras till 20°-steg,
   delar projiceras i (lon framåt, lat sidled, h höjd) med markkompression
   0,45 och djupsorteras: bortre ben/öra/horn/vinge bakom kroppen, nära
   framför. Täcker även dungeon-look UW/UB/UH/bird och de 5 bossarna
   (samma figurer uppskalade via m.bsc). SETG.oldFig behåller gamla ritningen. */
function urProj(m){const step=Math.PI/9,f=Math.round(Math.atan2(faceY(m)-m.y,faceX(m)-m.x)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 return{f,cf,sf,P:(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h],D:(lon,lat)=>lon*sf+lat*cf}}
function urParts(){const parts=[];return{part:(d,fn)=>parts.push([d,fn]),
 draw(){parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn()}}}
function urQuad18(m,tm,o){const{f,cf,sf,P,D}=urProj(m);
 const mv=Math.hypot(m.x-(m._ux||m.x),m.y-(m._uy||m.y))>.2;m._ux=m.x;m._uy=m.y;
 const fl=m.hit>0,atk=m.lunge>0?1:0,ph=tm*12+(m.ph||0);
 const F=c=>fl?'#ffffff':c;
 const cMain=m.vtint&&!fl?m.vtint:o.c;
 const DK=fl?'#e2e2e2':shadeC(cMain,-.32),LT=fl?'#ffffff':shadeC(cMain,.22);
 const bx=o.bl/2,bodyH=o.lh+o.bh*.4,latW=Math.max(2.6,o.bh*.27);
 const rot=Math.atan2(sf*.45,cf);
 g.save();g.translate(m.x+(atk?Math.cos(f)*6:0),m.y+(atk?Math.sin(f)*2.7:0));
 const sc=(m.bsc||1)*(o.s||1);g.scale(sc,sc);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();
 g.ellipse(0,2,o.bl*.7*(.5+.5*Math.abs(cf)),5*(1+.55*Math.abs(sf)),0,0,7);g.fill();
 const{part,draw}=urParts();
 const ell=(p,rx,ry,c,r)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,r||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);
  g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 /* ben: diagonal gång, bortre ben mörkare och bakom kroppen */
 const bearSwipe=atk&&o.ears==='round';
 for(const[lon,lat,off,front]of[[bx*.62,-latW,0,1],[bx*.62,latW,Math.PI,1],
     [-bx*.66,-latW,Math.PI,0],[-bx*.66,latW,0,0]]){
  const near=D(lon,lat)>=0;
  part(D(lon,lat),()=>{const col=near?F(o.leg||cMain):DK;
   if(bearSwipe&&front&&near){ /* björnens tassvep framåt */
    seg(P(lon,lat,o.lh),P(lon+7,lat,o.lh*.75),o.lw||4,col);
    seg(P(lon+7,lat,o.lh*.75),P(lon+13,lat,o.lh*.45),o.lw||4,col);
    circ(P(lon+13,lat,o.lh*.45),(o.lw||4)*.85,col);
    for(let i=-1;i<=1;i++)tri(P(lon+14,lat+i*1.6,o.lh*.45+1.6),
     P(lon+18,lat+i*2.2,o.lh*.45-1),P(lon+13.4,lat+i*1.6,o.lh*.45-1.8),F('#e8e0cc'));
    return}
   const s=mv?Math.sin(ph+off)*5:0,lf=mv?Math.max(0,Math.cos(ph+off))*3:0;
   seg(P(lon,lat,o.lh),P(lon+s,lat,lf),o.lw||4,col);
   ell(P(lon+s+1.6,lat,lf+.8),2.8,1.4,col,rot)})}
 /* svans */
 part(D(-bx,0),()=>{const sway=Math.sin(tm*(mv?6:2)+(m.ph||0))*(o.tl>8?3:1.4);
  const th=o.lh+o.bh*.5;
  g.strokeStyle=F(o.tail||cMain);g.lineCap='round';g.lineWidth=o.tw||4;g.beginPath();
  const droop=o.tl>8?o.tl*.15:-2.5;
  const a=P(-bx*.92,0,th),b=P(-bx-o.tl*.5,sway*.6,th+(o.tl>8?o.tl*.35:1)),
        c2=P(-bx-o.tl*.85,sway,th+droop);
  g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);g.stroke();
  if(o.tl>8)circ(c2,(o.tw||4)*.45,F(o.tail||cMain))});
 /* kropp: kapsel bröst–höft + buk + puckel */
 part(0,()=>{const half=Math.max(2,bx-o.bh*.5),wd=o.bh*(.74+.26*Math.abs(cf));
  seg(P(-half,0,bodyH),P(half,0,bodyH),wd,F(cMain));
  if(o.belly&&sf>-.35)seg(P(-half*.45,0,o.lh+o.bh*.16),P(half*.55,0,o.lh+o.bh*.16),
   o.bh*.34,F(o.belly));
  if(o.hump)ell(P(bx*.35,0,o.lh+o.bh*.85),bx*.45*(.45+.55*Math.abs(cf)),o.bh*.35,F(cMain),rot)});
 /* man (Gråfäll-vargen, älgens bringa) framför/bakom efter djup */
 if(o.mane)part(D(bx*.58,0),()=>ell(P(bx*.58,0,o.lh+o.bh*.58),
  bx*.3*(.5+.5*Math.abs(cf)),o.bh*.36,F(o.mane),rot));
 /* huvud: hals, skalle, nos, öron/horn med bortre bakom skallen */
 const hornThrust=atk&&!!o.antl;
 const hl=bx*.95+(atk?(hornThrust?5:3.5):0),
       headH=o.lh+o.bh*.75+o.nh-(hornThrust?4.5:atk?.8:0);
 part(D(hl,0)+.5,()=>{
  seg(P(bx*.55,0,o.lh+o.bh*.5),P(hl,0,headH),o.nw||8,F(cMain));
  const earLat=o.hs*.62,antLat=o.hs*.55,topH=headH+o.hs*.68;
  const ear=sd=>{const col=D(hl,sd*earLat)<D(hl,0)?DK:F(cMain);
   if(o.ears==='round'){circ(P(hl-o.hs*.3,sd*earLat,topH),o.hs*.4,col);
    circ(P(hl-o.hs*.3,sd*earLat,topH),o.hs*.2,F(o.belly||cMain))}
   else tri(P(hl-3,sd*earLat,topH-1),P(hl-1.2,sd*earLat,topH+(o.antl?5:7)),
            P(hl+2.2,sd*earLat,topH-1.4),col)};
  const antler=sd=>{const col=F(o.antlc||(o.antl==='palm'?'#c8b088':'#d8c8a0'));
   const dark=D(hl,sd*antLat)<D(hl,0)?(fl?'#e2e2e2':shadeC(o.antlc||'#c8b088',-.3)):col;
   if(o.antl==='palm'){ /* älgens skovelhorn: platta utåt/bakåt med taggar */
    const pts=[[hl-1,sd*2,topH],[hl-6,sd*(antLat+6),topH+5],
     [hl-15,sd*(antLat+9),topH+15],[hl-9,sd*(antLat+7),topH+12],
     [hl-10,sd*(antLat+3),topH+19],[hl-4.5,sd*(antLat+2),topH+12.5],
     [hl-2.5,sd*antLat,topH+18],[hl+1.5,sd*2,topH+9]];
    g.fillStyle=dark;g.beginPath();pts.forEach((q,i)=>{const p=P(q[0],q[1],q[2]);
     i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()}
   else{ /* hjortens gren-horn */
    const b0=P(hl-1,sd*antLat,topH),b1=P(hl-4.5,sd*(antLat+2.4),topH+9),
          b2=P(hl-2.5,sd*(antLat+3.4),topH+17);
    seg(b0,b1,2.4,dark);seg(b1,b2,2,dark);
    seg(b1,P(hl-10.5,sd*(antLat+5.2),topH+13.5),1.8,dark);
    seg(P(hl-3.6,sd*(antLat+3),topH+13.5),P(hl+2.5,sd*(antLat+5.4),topH+19.5),1.8,dark)}};
  for(const sd of[-1,1])if(D(hl,sd*earLat)<D(hl,0)){if(o.ears)ear(sd);if(o.antl)antler(sd)}
  ell(P(hl,0,headH),o.hs*(.82+.18*Math.abs(cf)),o.hs*.85,F(cMain),rot);
  if(sf>-.6){ /* nos/näbb bara när ansiktet är vänt mot betraktaren */
   ell(P(hl+o.hs+o.sn*.4,0,headH-2),(o.sn*.62+1.2)*(.55+.45*Math.abs(cf)),
    o.hs*.46,F(o.belly&&o.ears==='round'?o.belly:cMain),rot);
   circ(P(hl+o.hs+o.sn,0,headH-1.6),1.9,F(o.nose||'#1a1210'));
   if(atk&&!o.antl&&o.ears!=='round'){ /* vargbett: öppen käft med tänder */
    ell(P(hl+o.hs+o.sn*.35,0,headH-o.hs*.72),o.sn*.55,o.hs*.3,'#7a1a22',rot);
    for(let i=0;i<3;i++){const tp=P(hl+o.hs*.6+i*o.sn*.4,0,headH-o.hs*.45);
     tri([tp[0]-1,tp[1]],[tp[0]+1,tp[1]],[tp[0],tp[1]+2.6],'#ffffff')}}}
  for(const sd of[-1,1])if(D(hl,sd*earLat)>=D(hl,0)){if(o.ears)ear(sd);if(o.antl)antler(sd)}
  const redEye=m.ub||(typeof fxGear!=='undefined'&&fxGear&&fxGear.rage);
  for(const sd of[-1,1])if(sf>.7||(sd*cf>0&&sf>-.38)){
   const ep=P(hl+o.hs*.5,sd*o.hs*.66,headH+o.hs*.25);
   if(redEye){g.save();g.globalCompositeOperation='lighter';
    g.fillStyle='rgba(255,80,40,.4)';g.beginPath();g.arc(ep[0],ep[1],2.8,0,7);
    g.fill();g.restore()}
   circ(ep,1.45,redEye?'#ff3a2a':'#1a1210')}});
 if(o.glow)part(99,()=>{g.save();g.globalCompositeOperation='lighter';
  const c=P(0,0,bodyH),gl=g.createRadialGradient(c[0],c[1],4,c[0],c[1],bx*1.6);
  gl.addColorStop(0,o.glow);gl.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gl;g.fillRect(c[0]-bx*1.6,c[1]-bx*1.6,bx*3.2,bx*3.2);g.restore()});
 draw();g.restore()}
function urBird18(m,tm){const{f,cf,sf,P,D}=urProj(m);
 const fl=m.hit>0,atk=m.lunge>0?1:0,F=c=>fl?'#ffffff':c,sc=(m.bsc||1);
 const hov=m.flyT>0?60:22,y0=-hov-Math.sin(tm*3+(m.ph||0))*4;
 const wf=Math.sin(tm*(m.ub?7:12)+(m.ph||0));
 const bc=m.vbird?m.vbird.bc:m.ub?'#1a1424':'#24242e';
 const DK=fl?'#e2e2e2':shadeC(bc,-.35),LT=fl?'#ffffff':shadeC(bc,.3);
 g.save();g.translate(m.x+(atk?Math.cos(f)*6:0),m.y+(atk?Math.sin(f)*2.7:0));
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();
 g.ellipse(0,2,10*sc,3*sc,0,0,7);g.fill();
 g.translate(0,y0*sc);g.scale(sc,sc);
 const{part,draw}=urParts();
 const ell=(p,rx,ry,c,r)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,r||0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;
  g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);
  g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 const rot=Math.atan2(sf*.45,cf);
 /* vingar: bortre bakom kroppen, nära framför; flax i höjd */
 for(const sd of[-1,1])part(D(-2,sd*17),()=>{
  const base=P(2,sd*4,3),mid=P(-1,sd*16,10+wf*7),tip=P(-7,sd*28,7+wf*10),
        sc1=P(-10,sd*19,1+wf*5),sc2=P(-8,sd*9,-1+wf*2);
  g.fillStyle=D(-2,sd*17)<0?DK:F(bc);g.beginPath();
  g.moveTo(base[0],base[1]);g.quadraticCurveTo(mid[0],mid[1]-5,tip[0],tip[1]);
  g.quadraticCurveTo(sc1[0],sc1[1],sc2[0],sc2[1]);
  g.quadraticCurveTo(P(-3,sd*4,-1)[0],P(-3,sd*4,-1)[1],base[0],base[1]);
  g.closePath();g.fill()});
 /* stjärtfjädrar */
 part(D(-13,0),()=>{for(let i=-2;i<=2;i++)
  tri(P(-8,i*1.4,1),P(-17.5,i*3.1,-1-Math.abs(i)*.6),P(-9,i*2.4,-1.4),i%2?DK:F(bc))});
 /* kropp + buk + klor framåt vid attack */
 part(0,()=>{seg(P(-7,0,0),P(7,0,1),11,F(bc));
  if(sf>-.35)seg(P(-3,0,-2.6),P(5,0,-2.2),5,LT);
  if(atk&&sf>-.6)for(const sd of[-1,1]){
   seg(P(3,sd*3,-4),P(10,sd*5,-8),2.2,F('#d8b040'));
   tri(P(10,sd*5,-8),P(14.5,sd*6,-10.5),P(11,sd*3.8,-9.4),F('#2a2018'))}});
 /* huvud, näbb, ögon, krona */
 const hl=10+atk*3.5,headH=3-atk*2.2;
 part(D(hl,0)+.5,()=>{
  circ(P(hl,0,headH),4.6,F(bc));
  if(sf>-.6)tri(P(hl+3.2,-2,headH+1.7),P(hl+10+atk*2,0,headH-1.1),
   P(hl+3.2,2,headH-2.7),F('#d8b040'));
  const ec=(typeof fxGear!=='undefined'&&fxGear&&fxGear.rage)?'#ff1600':
   m.vbird?m.vbird.be:m.ub?'#c45cff':'#ff3a2a';
  for(const sd of[-1,1])if(sf>.7||(sd*cf>0&&sf>-.38))circ(P(hl+2,sd*3,headH+1.2),1.25,ec);
  if(m.ub){const pts=[[hl-3.4,-3,headH+3.6],[hl-1.8,-2,headH+7.6],
    [hl,0,headH+4.6],[hl+1.8,2,headH+8.6],[hl+3.4,3,headH+3.6]];
   g.fillStyle=F('#d9a441');g.beginPath();
   pts.forEach((q,i)=>{const p=P(q[0],q[1],q[2]);
    i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()}});
 if(m.ub)part(99,()=>{g.save();g.globalCompositeOperation='lighter';
  const gl=g.createRadialGradient(0,0,2,0,0,30);
  gl.addColorStop(0,'rgba(180,90,255,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gl;g.fillRect(-30,-30,60,60);g.restore()});
 draw();g.restore()}
function urQuad(m,tm,o){if(typeof SETG!=='undefined'&&SETG.oldFig)return urQuadOld(m,tm,o);return urQuad18(m,tm,o)}
function urBird(m,tm){if(typeof SETG!=='undefined'&&SETG.oldFig)return urBirdOld(m,tm);return urBird18(m,tm)}
function urQuadOld(m,tm,o){const L=faceX(m)<m.x?-1:1,mv=Math.hypot(m.x-(m._ux||m.x),m.y-(m._uy||m.y))>.2;m._ux=m.x;m._uy=m.y;const w=mv?Math.sin(tm*12+m.ph):0,fl=m.hit>0,lg=m.lunge>0?L*6:0;const F=c=>fl?'#ffffff':c;
 g.save();g.translate(m.x+lg,m.y);const sc=(m.bsc||1)*(o.s||1);g.scale(L*sc,sc);
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,2,o.bl*.7,5,0,0,7);g.fill();
 const ly=-o.lh,bx=o.bl/2;g.strokeStyle=F(o.leg||o.c);g.lineCap='round';g.lineWidth=o.lw||4;
 for(const [lx,ph] of [[-bx*.7,0],[bx*.6,Math.PI],[-bx*.5,Math.PI],[bx*.75,0]]){g.beginPath();g.moveTo(lx,ly+2);g.lineTo(lx+Math.sin(tm*12+ph+m.ph)*(mv?5:0),0);g.stroke()}
 g.fillStyle=F(o.c);g.beginPath();g.ellipse(0,ly-o.bh*.4,bx,o.bh*.55,0,0,7);g.fill();if(o.hump){g.beginPath();g.ellipse(bx*.35,ly-o.bh*.85,bx*.45,o.bh*.35,0,0,7);g.fill()}
 if(o.belly){g.fillStyle=F(o.belly);g.beginPath();g.ellipse(0,ly-o.bh*.1,bx*.75,o.bh*.22,0,0,7);g.fill()}
 // svans
 g.strokeStyle=F(o.tail||o.c);g.lineWidth=o.tw||4;g.beginPath();g.moveTo(-bx,ly-o.bh*.5);g.quadraticCurveTo(-bx-8,ly-o.bh*.5-o.tl*.4+w*2,-bx-o.tl,ly-o.bh*.3-o.tl*.2);g.stroke();
 // huvud
 const hx=bx*.95,hy=ly-o.bh*.75-o.nh;g.strokeStyle=F(o.c);g.lineWidth=o.nw||8;g.beginPath();g.moveTo(bx*.6,ly-o.bh*.5);g.lineTo(hx,hy);g.stroke();
 g.fillStyle=F(o.c);g.beginPath();g.ellipse(hx+3,hy,o.hs,o.hs*.8,.2,0,7);g.fill();g.beginPath();g.ellipse(hx+o.hs+o.sn*.4,hy+2,o.sn*.6,o.hs*.45,.15,0,7);g.fill();
 g.fillStyle=F(o.nose||'#1a1210');g.beginPath();g.arc(hx+o.hs+o.sn,hy+2,1.8,0,7);g.fill();
 g.fillStyle=(m.ub||fxGear?.rage)?'#ff3a2a':'#1a1210';g.beginPath();g.arc(hx+o.hs*.6,hy-o.hs*.25,1.6,0,7);g.fill();if(m.ub||fxGear?.rage){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,80,40,.6)';g.beginPath();g.arc(hx+o.hs*.6,hy-o.hs*.25,4,0,7);g.fill();g.restore()}
 if(o.ears){g.fillStyle=F(o.c);for(const ex of [-1,1]){g.beginPath();g.moveTo(hx+ex*2-1,hy-o.hs*.7);g.lineTo(hx+ex*2+(o.ears==='round'?2:1),hy-o.hs*.7-(o.ears==='round'?4:8));g.lineTo(hx+ex*2+4,hy-o.hs*.6);g.closePath();g.fill()}}
 if(o.antl){g.strokeStyle=F(o.antlc||'#d8c8a0');g.lineWidth=2.2;for(const ex of [0,3]){const bx2=hx-1+ex,by2=hy-o.hs*.7;if(o.antl==='palm'){g.fillStyle=F(o.antlc||'#c8b088');g.beginPath();g.moveTo(bx2,by2);g.quadraticCurveTo(bx2-14,by2-6,bx2-20,by2-16);g.lineTo(bx2-14,by2-14);g.lineTo(bx2-12,by2-20);g.lineTo(bx2-7,by2-14);g.lineTo(bx2-4,by2-20);g.lineTo(bx2-1,by2-12);g.quadraticCurveTo(bx2+2,by2-6,bx2,by2);g.fill()}
   else{g.beginPath();g.moveTo(bx2,by2);g.lineTo(bx2-4,by2-10);g.lineTo(bx2-2,by2-18);g.moveTo(bx2-4,by2-10);g.lineTo(bx2-10,by2-14);g.moveTo(bx2-3,by2-15);g.lineTo(bx2+3,by2-20);g.stroke()}}}
 if(o.mane){g.fillStyle=F(o.mane);g.beginPath();g.ellipse(bx*.55,ly-o.bh*.75,bx*.32,o.bh*.38,-.4,0,7);g.fill()}
 if(o.glow){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,ly-o.bh*.4,4,0,ly-o.bh*.4,bx*1.6);gl.addColorStop(0,o.glow);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(-bx*1.6,ly-o.bh*.4-bx*1.6,bx*3.2,bx*3.2);g.restore()}
 g.restore()}
function urBirdOld(m,tm){const L=faceX(m)<m.x?-1:1,fl=m.hit>0,F=c=>fl?'#ffffff':c,sc=(m.bsc||1),hov=m.flyT>0?60:22,y0=-hov-Math.sin(tm*3+m.ph)*4,wf=Math.sin(tm*(m.ub?7:12)+m.ph);
 g.save();g.translate(m.x,m.y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,2,10*sc,3*sc,0,0,7);g.fill();g.translate(0,y0*sc);g.scale(L*sc,sc);
 g.fillStyle=F(m.vbird?m.vbird.bc:m.ub?'#1a1424':'#24242e');for(const sd of [-1,1]){g.save();g.scale(1,sd);g.beginPath();g.moveTo(-2,-2);g.quadraticCurveTo(-10,-14-wf*8,-24,-10-wf*12);g.lineTo(-18,-6-wf*6);g.lineTo(-20,-2-wf*4);g.quadraticCurveTo(-8,0,-2,2);g.fill();g.restore()}
 g.beginPath();g.ellipse(0,0,10,6,0,0,7);g.fill();g.beginPath();g.moveTo(-9,0);g.lineTo(-17,-4);g.lineTo(-17,4);g.closePath();g.fill();g.beginPath();g.arc(9,-3,4.5,0,7);g.fill();
 g.fillStyle=F('#d8b040');g.beginPath();g.moveTo(13,-3);g.lineTo(19,-1);g.lineTo(13,0);g.fill();g.fillStyle=fxGear?.rage?'#ff1600':m.vbird?m.vbird.be:m.ub?'#c45cff':'#ff3a2a';g.beginPath();g.arc(10.5,-4,1.2,0,7);g.fill();
 if(m.ub){g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(0,0,2,0,0,30);gl.addColorStop(0,'rgba(180,90,255,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(-30,-30,60,60);g.restore();g.fillStyle='#d9a441';g.beginPath();g.moveTo(6,-7);g.lineTo(7,-11);g.lineTo(9,-8);g.lineTo(11,-12);g.lineTo(12,-7);g.fill()}
 g.restore()}
const URD={[UW]:{c:'#6f6e72',belly:'#a8a6aa',bl:30,bh:14,lh:13,nh:3,hs:6,sn:6,ears:'pt',tl:16,tw:5,tail:'#5a5a60',lw:3.5},
 [UB]:{c:'#5a3a22',belly:'#6e4a2e',bl:40,bh:24,lh:11,nh:-2,hs:9,sn:5,ears:'round',tl:4,tw:6,lw:7,hump:1,nw:12},
 [UH]:{c:'#a8784a',belly:'#e8d8c0',bl:30,bh:13,lh:20,nh:9,hs:5.5,sn:5,ears:'pt',tl:5,tw:4,tail:'#f0e8d8',lw:2.6,antl:'branch'},
 [UA]:{c:'#4a3626',belly:'#5e4632',bl:42,bh:20,lh:22,nh:6,hs:8,sn:9,ears:'pt',tl:4,tw:4,lw:4.5,hump:1,antl:'palm',nw:10,mane:'#3a2a1c'}};
{const _dm=drawMob;drawMob=function(m,tm){if(!m||m.t<UT0||m.ai)return _dm.apply(this,arguments);if(m.t===UK)return urBird(m,tm);const o=Object.assign({},URD[m.t]);if(m.ub===3){o.c='#e8f0f8';o.belly='#ffffff';o.antlc='#cfe8ff';o.glow='rgba(170,220,255,.45)'}if(m.ub===1){o.mane='#3a3a40';o.c='#4a4a50'}urQuad(m,tm,o)}}
{const _tn=tgtName;tgtName=function(m){if(m&&m.bn)return m.bn;return _tn.apply(this,arguments)}}
// ingången: portal i Dimmyren, kräver nivå 30
{const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);try{if(Zn&&Zn.z==='trask'&&!Zn.urP){Zn.urP=1;const s=openSpot(Zn,(Zn.C+9)*T,(Zn.C-4)*T)||openSpot(Zn,Zn.C*T,Zn.C*T);if(s){Zn.portals.push({x:s.x,y:s.y,to:'urskog'});Zn.labels.push({x:s.x,y:s.y-70,t:'Urskogens hjärta · nivå 30+ · 5 spelare'})}}}catch(e){}return r}}
{const _tr=travel;travel=function(to,o){if(to==='urskog'&&hero&&hero.lvl<30){msg('Urskogens hjärta kräver nivå 30');portalCd=2;P.y+=30;return}const r=_tr.apply(this,arguments);if(to==='urskog'){UTG.length=0;setTimeout(()=>msg('Urskogens hjärta · ta med en tank, en healer och massor av dps'),800)}return r}}
// död här kostar inget guld, man startar om vid ingången
{const _di=die;die=function(){if(Z&&Z.z==='urskog'){const g0=hero.gold;const r=_di.apply(this,arguments);hero.gold=g0;return r}return _di.apply(this,arguments)}}

/* =================== Zondungeons: en 5-mannadungeon i varje zon, samma labyrint-motor som Urskogens hjärta =================== */
// dungeonmonstrens skada sätts direkt (ingen natt- eller affix-bonus ovanpå): ungefär 120–210 per träff på en utrustad nivå 35, bossar 1,5x
function vdDmg(lv,t){const b=MT[t]||{dmg:13};return 13*3.9*(1+.25*((lv||36)-1))*vdK(lv)*Math.max(.85,Math.min(1.15,Math.sqrt((b.dmg||13)/13)))}
function vdK(L){return Math.max(.2,Math.min(1,Math.pow((L||60)/60,1.5)))}
const VDT0=MT.length;
// nya monster: look = vilket monster de ritas som, q = färger för fyrfotingar, bc = färg för fåglar, rng = distansmonster
const VDM={};
function vdMob(id,o){VDM[id]=MT.length;MT.push(Object.assign({sp:80,r:16,xp:30},o));return VDM[id]}
// Askgravarna
vdMob('askskel',{n:'Askskelett',col:'#b8aa98',hp:30,dmg:12,sp:78,r:14,look:0,au:'#ff7a2a'});
vdMob('glodvand',{n:'Glödvandöd',col:'#7a5a3a',hp:40,dmg:13,sp:55,r:15,look:1,au:'#ff5a1a',deb:['burn',.15]});
vdMob('gravgast',{n:'Gravgast',col:'#c8a878',hp:24,dmg:12,sp:110,r:12,look:2,rng:1,au:'#ffb060'});
vdMob('askvarg',{n:'Askvarg',col:'#4a4440',hp:34,dmg:13,sp:130,r:15,look:UW,q:{c:'#4a4440',belly:'#7a6a60',tail:'#3a3430'}});
// Rimfrostgrottan
vdMob('isvarg',{n:'Isvarg',col:'#cfe3f2',hp:34,dmg:12,sp:128,r:15,look:4,au:'#9fdcff',deb:['slow',.2],beast:1});
vdMob('frostgast',{n:'Frostgast',col:'#bfe8ff',hp:24,dmg:12,sp:110,r:12,look:2,rng:1,au:'#bfe8ff'});
vdMob('rimskel',{n:'Rimskelett',col:'#d8ecff',hp:30,dmg:12,sp:75,r:14,look:0,au:'#8fd0ff'});
vdMob('isbjorn',{n:'Isbjörn',col:'#eef4f8',hp:90,dmg:15,sp:70,r:22,look:UB,beast:1,q:{c:'#e8eef2',belly:'#ffffff',nose:'#202830'}});
// Demonsmedjan
vdMob('smdemon',{n:'Smedjedemon',col:'#b3122a',hp:60,dmg:14,sp:80,r:18,look:3,au:'#ff3a1a',deb:['burn',.2]});
vdMob('lavaslav',{n:'Lavaslav',col:'#5a2a18',hp:80,dmg:14,sp:48,r:19,look:5,au:'#ff6a1a'});
vdMob('eldgast',{n:'Eldgast',col:'#ff9a4a',hp:24,dmg:13,sp:110,r:12,look:2,rng:1,au:'#ff7a2a'});
vdMob('helhund',{n:'Helvetesvarg',col:'#3a1410',hp:36,dmg:14,sp:135,r:15,look:UW,beast:1,q:{c:'#3a1a14',belly:'#8a2a14',tail:'#ff5a1a'}});
// Den begravda pyramiden
vdMob('mumie',{n:'Mumie',col:'#d8c89a',hp:46,dmg:13,sp:52,r:15,look:1,au:'#e8d07a',deb:['slow',.15]});
vdMob('skorp',{n:'Pyramidskorpion',col:'#b07a2a',hp:44,dmg:13,sp:95,r:16,look:7,deb:['poison',.25],beast:1});
vdMob('sandgast',{n:'Sandgast',col:'#e8c878',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#ffd27a'});
vdMob('gravvakt',{n:'Gravväktare',col:'#e8c040',hp:40,dmg:14,sp:72,r:15,look:0,au:'#ffd040'});
// Leviatanens grotta
vdMob('drunk',{n:'Djupets drunknade',col:'#3f8a8a',hp:56,dmg:14,sp:55,r:16,look:8,au:'#3ad0c8',deb:['slow',.3]});
vdMob('tangkrok',{n:'Tångkrok',col:'#3a7a4a',hp:50,dmg:13,sp:60,r:17,look:6,au:'#5ad07a',deb:['poison',.3]});
vdMob('djupgast',{n:'Djuphavsgast',col:'#6ad0d0',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#4af0e0'});
vdMob('korallskel',{n:'Korallskelett',col:'#e89a8a',hp:34,dmg:13,sp:74,r:14,look:0,au:'#ff8a8a'});
// Stormtronen
vdMob('stormorn',{n:'Åskörn',col:'#e8e0ff',hp:40,dmg:14,sp:140,r:15,look:9,au:'#c8c0ff',deb:['freeze',.1],beast:1});
vdMob('vindgast',{n:'Vindgast',col:'#e0f0ff',hp:26,dmg:13,sp:115,r:12,look:2,rng:1,au:'#e0f0ff'});
vdMob('askskel2',{n:'Åskskelett',col:'#d0d8ff',hp:34,dmg:14,sp:78,r:14,look:0,au:'#8a9aff'});
vdMob('molnkorp',{n:'Molnkorp',col:'#e8eef8',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#dfe6f2',be:'#3a6aff',beast:1});
// Eldhjärtat
vdMob('eldgolem',{n:'Eldgolem',col:'#4a2010',hp:100,dmg:15,sp:45,r:21,look:5,au:'#ff4a10',deb:['burn',.15]});
vdMob('salamander',{n:'Eldsalamander',col:'#c03a10',hp:44,dmg:14,sp:110,r:16,look:UH,beast:1,deb:['burn',.2],q:{c:'#b8380e',belly:'#ffb040',tail:'#ff6a1a',antl:null,ears:null,tl:14,tw:6,lh:10}});
vdMob('glodemon',{n:'Glöddemon',col:'#d0201a',hp:60,dmg:15,sp:82,r:18,look:3,au:'#ff6a1a'});
vdMob('askkorp',{n:'Askkorp',col:'#3a1a14',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#2a1410',be:'#ff6a1a',rng:1,beast:1});
// Isdrottningens krypta
vdMob('kryptvarg',{n:'Kryptvarg',col:'#bcd8ec',hp:36,dmg:14,sp:128,r:15,look:4,au:'#7ab8ff',deb:['slow',.25],beast:1});
vdMob('frostskel',{n:'Frostskelett',col:'#c8e0ff',hp:34,dmg:14,sp:75,r:14,look:0,au:'#6ab0ff'});
vdMob('iskorp',{n:'Iskorp',col:'#dfefff',hp:30,dmg:13,sp:150,r:13,look:'bird',bc:'#cfe0f0',be:'#4ab0ff',rng:1,beast:1});
vdMob('kryptgast',{n:'Kryptgast',col:'#9ac8ff',hp:26,dmg:13,sp:110,r:12,look:2,rng:1,au:'#9ac8ff',deb:['silence',.12]});

// mekaniker: x = hur många gånger bossens skada markeringen gör
const M_=(k,n,o)=>Object.assign({k,n},o||{});
const VD={
 askgrav:{n:'Askgravarna',host:'aska',req:5,lv:[8,20],giver:'Gravväktaren Hedda',col:'#ff9a5a',decor:'dodtrad',
  pal:{f:['#2a2320','#2e2622','#27201c','#312824'],w:['#3a2e28','#362a24','#40322a','#382c26'],top:'#5e4a3e',face:'#140e0c',fog:.85},
  mobs:['askskel','glodvand','gravgast','askvarg'],a:'Gravarnas port',b:'Gravfurstens tron',
  boss:[{n:'Benväktaren Kald',m:'askskel',sc:1.9,me:[M_('adds','Res er, ben!',{cd:16,f:6,t:'askskel',c:2}),M_('ring','Benstorm',{cd:11,f:4,r:150,x:1.8,deb:'slow'})]},
   {n:'Glödmor',m:'glodvand',sc:1.8,me:[M_('rain','Glödregn',{cd:10,f:4,c:4,x:1.9}),M_('dot','Brännande grepp',{cd:9,f:3,deb:'burn',x:.8})]},
   {n:'Gravgasten Vire',m:'gravgast',sc:2.1,rng:0,me:[M_('line','Själsstråle',{cd:9,f:4,x:2}),M_('storm','Klagan',{cd:12,f:7,x:1.4}),M_('enrage','Vires vrede',{at:.3})]},
   {n:'Kolvargen',m:'askvarg',sc:2,me:[M_('charge','Språng',{cd:12,f:5,x:1.8}),M_('adds','Flocken vaknar',{cd:18,f:8,t:'askvarg',c:2}),M_('enrage','Glödande raseri',{at:.3})]},
   {n:'Gravfursten Morn',m:'askskel',sc:2.4,me:[M_('cone','Gravhugg',{cd:8,f:3,x:2}),M_('rain','Askregn',{cd:13,f:7,c:4,x:2}),M_('adds','Mina tjänare!',{cd:24,f:14,t:'glodvand',c:2}),M_('fly','Gravfursten sjunker ner i askan',{at:.5})]}],
  q:{t:'Gravfurstens sömn',intro:'Under Glödängarna ligger Askgravarna, där de gamla kungarna brändes. Gravfursten Morn har vaknat och drar upp de döda ur askan. Samla fyra vänner, gå ner genom gravarna och lägg honom till vila igen.',
   end:'Askan lägger sig. Morn sover igen, och för första gången på år kan vi höra fåglarna över ängarna. Ta det här, du har förtjänat det.'}},
 isgrotta:{n:'Rimfrostgrottan',host:'frost',req:12,lv:[14,26],giver:'Jägaren Torvi',col:'#9fdcff',decor:'kristall',
  pal:{f:['#1e2a36','#20303c','#1c2632','#223240'],w:['#4a6a88','#46647f','#5070900','#4a6886'].map(c=>c.slice(0,7)),top:'#cfe6f8',face:'#18222e',fog:.85},
  mobs:['isvarg','frostgast','rimskel','isbjorn'],a:'Grottans mynning',b:'Vinterkungens tron',
  boss:[{n:'Snöklo',m:'isbjorn',sc:1.6,me:[M_('ring','Isskalv',{cd:11,f:5,r:170,x:2,deb:'stun'}),M_('charge','Rusning',{cd:15,f:9,x:1.8})]},
   {n:'Ylva, frostflockens mor',m:'isvarg',sc:1.9,me:[M_('adds','Ylande!',{cd:16,f:6,t:'isvarg',c:2}),M_('dot','Frostbett',{cd:9,f:4,deb:'slow',x:.8})]},
   {n:'Rimhäxan',m:'frostgast',sc:2.1,me:[M_('storm','Iskristaller',{cd:9,f:4,x:1.4}),M_('line','Frostlans',{cd:12,f:7,x:2}),M_('freeze','Isgrepp',{at:.5,cd:14})]},
   {n:'Glaciärjätten',m:'isbjorn',sc:2.2,tint:'#a8d8ff',me:[M_('cone','Glaciärslag',{cd:8,f:3,x:2}),M_('rain','Istappar',{cd:12,f:7,c:4,x:2.1})]},
   {n:'Vinterkungen Hrimr',m:'rimskel',sc:2.4,me:[M_('storm','Snöstorm',{cd:10,f:5,x:1.5}),M_('adds','Rimfrostens väktare',{cd:22,f:12,t:'rimskel',c:2}),M_('fly','Hrimr fryser in sig i isen',{at:.5}),M_('enrage','Vinterns vrede',{at:.25})]}],
  q:{t:'Den eviga vintern',intro:'Kylan i Rimdalen kommer inte från himlen. Den kommer från Rimfrostgrottan, där Vinterkungen Hrimr sitter på sin istron. Så länge han lever smälter aldrig snön. Ta med en tank och en helare och bryt hans makt.',
   end:'Det droppar från taken igen. Våren kommer till Rimdalen, tack vare dig. Mina pilar och min tacksamhet är dina.'}},
 smedja:{n:'Demonsmedjan',host:'helv',req:20,lv:[22,34],giver:'Smeden Brann',col:'#ff6a2a',decor:'sten',
  pal:{f:['#2a1612','#301a14','#261410','#341c16'],w:['#4a1e14','#441a12','#521f16','#481c14'],top:'#8a3a1e',face:'#160806',fog:.84},
  mobs:['smdemon','lavaslav','eldgast','helhund'],a:'Smedjans portar',b:'Smedjefurstens städ',
  boss:[{n:'Släggmästaren Grom',m:'smdemon',sc:1.8,me:[M_('cone','Släggslag',{cd:8,f:3,x:2}),M_('ring','Städskalv',{cd:12,f:6,r:160,x:1.8,deb:'stun'})]},
   {n:'Den glödande ugnen',m:'lavaslav',sc:1.7,me:[M_('rain','Gnistregn',{cd:9,f:4,c:5,x:1.8}),M_('dot','Smält metall',{cd:10,f:5,deb:'burn',x:.9}),M_('enrage','Övertändning',{at:.3})]},
   {n:'Garm, helhunden',m:'helhund',sc:2.1,me:[M_('charge','Språng',{cd:11,f:5,x:1.8}),M_('adds','Valparna',{cd:17,f:9,t:'helhund',c:2}),M_('enrage','Blodlukt',{at:.3})]},
   {n:'Eldhäxan Syra',m:'eldgast',sc:2.1,me:[M_('storm','Eldkrans',{cd:10,f:5,x:1.4}),M_('line','Flamstråle',{cd:12,f:8,x:2}),M_('glade','Kylstenar',{cd:20,f:10,tip:'Ställ er på de gröna kylstenarna så Syra inte kan läka sig!'})]},
   {n:'Smedjefursten Azgal',m:'smdemon',sc:2.5,me:[M_('cone','Eldhammare',{cd:8,f:3,x:2.2}),M_('rain','Gnistregn',{cd:8,f:7,cn:1,x:1.8,hpMin:.4}),M_('adds','Smedjans slavar',{once:1,hpMax:.85,t:'lavaslav',cn:2}),M_('chan','Härda',{cd:25,f:4,dur:3,hpMax:.7,hpMin:.4,buf:1.3}),M_('fly','Azgal höljer sig i eld',{at:.4}),M_('adds','Smedjans slavar',{once:1,hpMax:.36,t:'lavaslav',cn:2}),M_('enrage','Smedjefurstens vrede',{at:.15})]}],
  q:{t:'Eld i smedjan',intro:'I Brandgapet smider demonerna vapen åt Ärkedemonens armé. Smedjefursten Azgal leder arbetet i Demonsmedjan. Varje dag han får hålla på blir armén starkare. Släck hans städ för gott.',
   end:'Hamrarna har tystnat. Utan Azgal får armén inga nya vapen. Ta den här, den är smidd av hans eget järn.'}},
 urskog:{n:'Urskogens hjärta',host:'trask',req:30,lv:[35,60],giver:'Druiden Ask',old:1,
  q:{t:'Korpdrottningens krona',intro:'Djuren i Urskogen har blivit vilda. Vargar, björnar och älgar anfaller alla som kommer nära, och över dem flyger Svartvinge, korpdrottningen. Gå in i skogens hjärta, fäll de fem som styr flockarna och ge skogen dess frid tillbaka.',
   end:'Det är tyst i skogen nu, men det är en god tystnad. Djuren drar sig undan igen. Skogen minns dig, och det gör jag också.'}},
 pyramid:{n:'Den begravda pyramiden',host:'oken',req:38,lv:[40,52],giver:'Ökenvandraren Samira',col:'#ffd27a',decor:'kaktus',
  pal:{f:['#5a4a2e','#604e30','#56462a','#665434'],w:['#8a7046','#846a42','#92764a','#886e44'],top:'#d8b870',face:'#2a2014',fog:.86},
  mobs:['mumie','skorp','sandgast','gravvakt'],a:'Pyramidens ingång',b:'Faraonens sarkofag',
  boss:[{n:'Gadd, skorpionmodern',m:'skorp',sc:2,me:[M_('dot','Giftgadd',{cd:8,f:3,deb:'poison',x:.9}),M_('adds','Äggen kläcks',{cd:16,f:8,t:'skorp',c:3})]},
   {n:'Väktaren Anket',m:'gravvakt',sc:2,me:[M_('cone','Gyllene svep',{cd:8,f:3,x:2}),M_('ring','Sandskalv',{cd:12,f:6,r:170,x:1.8,deb:'stun'})]},
   {n:'Sandstormen',m:'sandgast',sc:2.2,me:[M_('storm','Virvelsand',{cd:9,f:4,x:1.5}),M_('line','Sandlans',{cd:12,f:7,x:2}),M_('rain','Sandfall',{cd:14,f:10,c:4,x:1.8})]},
   {n:'Den lindade prästen',m:'mumie',sc:2,me:[M_('glade','Solcirklar',{cd:18,f:8,tip:'Stå i solcirklarna så prästen inte kan läka sig!'}),M_('rain','Förbannelse',{cd:11,f:5,c:4,x:2})]},
   {n:'Faraon Neb-Ka',m:'gravvakt',sc:2.5,me:[M_('cone','Faraonens dom',{cd:8,f:3,x:2.1}),M_('adds','Res er, tjänare!',{cd:20,f:10,t:'mumie',c:2}),M_('fly','Neb-Ka drar sig in i sarkofagen',{at:.5}),M_('enrage','Solens vrede',{at:.25})]}],
  q:{t:'Faraonens förbannelse',intro:'Sanden har flyttat sig och blottat toppen av en pyramid. Inne i den har Faraon Neb-Ka vaknat efter tusen år, och förbannelsen sprider sig över Sandhavet. Ta dig igenom gravkamrarna och lägg faraonen tillbaka i sanden.',
   end:'Stormen har lagt sig och förbannelsen är bruten. Karavanerna kan gå igen. Här är en skatt ur gravkammaren, den är din.'}},
 leviatan:{n:'Leviatanens grotta',host:'sjunken',req:46,lv:[48,60],giver:'Fiskaren Edvin',col:'#4af0e0',decor:'korall',
  pal:{f:['#12282c','#142c30','#10242a','#163034'],w:['#1e4a50','#1c464c','#225056','#1e484e'],top:'#3a8a8a',face:'#081416',fog:.83},
  mobs:['drunk','tangkrok','djupgast','korallskel'],a:'Grottans strand',b:'Leviatanens djup',
  boss:[{n:'Tångmor',m:'tangkrok',sc:2,me:[M_('dot','Kvävande tång',{cd:9,f:3,deb:'poison',x:.9}),M_('rain','Bläckpölar',{cd:11,f:5,c:4,x:1.9})]},
   {n:'Kapten Gyllen',m:'drunk',sc:1.9,me:[M_('charge','Ankarkast',{cd:12,f:5,x:1.9}),M_('adds','Alle man!',{cd:18,f:8,t:'drunk',c:2}),M_('cone','Huggande sabel',{cd:8,f:3,x:2})]},
   {n:'Sirenen',m:'djupgast',sc:2.2,me:[M_('storm','Sirensång',{cd:10,f:4,x:1.4}),M_('ring','Djupets rop',{cd:13,f:8,r:170,x:1.6,deb:'stun'}),M_('freeze','Isande våg',{at:.5,cd:15})]},
   {n:'Korallväktaren',m:'korallskel',sc:2.2,me:[M_('cone','Korallklo',{cd:8,f:3,x:2}),M_('glade','Pärlor av ljus',{cd:19,f:9,tip:'Stå på pärlorna av ljus så väktaren inte kan läka sig!'}),M_('enrage','Revets vrede',{at:.3})]},
   {n:'Leviatanen',m:'drunk',sc:2.7,tint:'#1a5a6a',me:[M_('line','Tidvattensstråle',{cd:10,f:5,x:2.2}),M_('rain','Störtsjö',{cd:13,f:8,c:5,x:1.9}),M_('adds','Djupets yngel',{cd:22,f:14,t:'tangkrok',c:2}),M_('fly','Leviatanen dyker ner i djupet',{at:.5})]}],
  q:{t:'Det som vaknar i djupet',intro:'Mina nät kommer upp tomma, och de som kommer upp är sönderslitna. Något stort har vaknat i grottan under Djupvikens ruiner. De gamla kallade det Leviatanen. Gå ner dit med dina bästa vänner, för den här gången räcker det inte med en harpun.',
   end:'Havet är lugnt. Igår fick jag den största fångsten i mitt liv. Ta den här, jag hittade den i fiskens mage och den ska vara din.'}},
 stormtron:{n:'Stormtronen',host:'himmel',req:54,lv:[56,60],giver:'Molnvaktaren Aelin',col:'#c8c0ff',decor:'kristall',
  pal:{f:['#2a2e44','#2e324a','#282c40','#323650'],w:['#5a6088','#565c82','#626890','#585e86'],top:'#d8dcff',face:'#14162a',fog:.86},
  mobs:['stormorn','vindgast','askskel2','molnkorp'],a:'Molnporten',b:'Stormkungens tron',
  boss:[{n:'Vindvakten',m:'vindgast',sc:2.1,me:[M_('line','Vindlans',{cd:9,f:4,x:2}),M_('storm','Virvelvind',{cd:11,f:6,x:1.4})]},
   {n:'Åskörnen',m:'stormorn',sc:2.2,me:[M_('charge','Störtdyk',{cd:11,f:5,x:1.9}),M_('rain','Blixtnedslag',{cd:10,f:7,c:5,x:1.8})]},
   {n:'Stormherden',m:'molnkorp',sc:2.4,me:[M_('adds','Flocken!',{cd:16,f:6,t:'molnkorp',c:3}),M_('storm','Fjäderstorm',{cd:10,f:4,x:1.4}),M_('fly','Stormherden lyfter',{at:.5})]},
   {n:'Blixtväktaren',m:'askskel2',sc:2.1,me:[M_('ring','Åskvåg',{cd:12,f:5,r:170,x:2,deb:'stun'}),M_('cone','Blixtsvärd',{cd:8,f:3,x:2}),M_('enrage','Överladdning',{at:.3})]},
   {n:'Stormkungen Thyr',m:'askskel2',sc:2.6,tint:'#c8d0ff',me:[M_('storm','Åskkrona',{cd:10,f:5,x:1.6}),M_('line','Blixtspjut',{cd:12,f:8,x:2.2}),M_('adds','Stormens söner',{cd:22,f:14,t:'stormorn',c:2}),M_('fly','Thyr stiger upp i molnen',{at:.5}),M_('freeze','Frusen blixt',{at:.4,cd:16})]}],
  q:{t:'Tronen i molnen',intro:'Högst upp bland Molntopparna står Stormtronen, där Stormkungen Thyr styr vindarna. Han har slutit sig till Ärkedemonen och låter blixtarna slå ner över dalarna. Klättra upp till hans tron och ta tillbaka himlen.',
   end:'Himlen är klar. Vindarna lyder ingen kung nu, bara sig själva, som de ska. Ta den här, den är laddad med Thyrs egen blixt.'}},
 eldhjarta:{n:'Eldhjärtat',host:'vulkan',req:57,lv:[58,60],giver:'Eldvakten Rune',col:'#ff4a10',decor:'sten',
  pal:{f:['#2c1410','#321812','#28120e','#381a14'],w:['#5a1e10','#541c0e','#62220f','#581d10'],top:'#c04a1a',face:'#140604',fog:.83},
  mobs:['eldgolem','salamander','glodemon','askkorp'],a:'Kraterns rand',b:'Surtrs härd',
  boss:[{n:'Magmaklo',m:'eldgolem',sc:1.7,me:[M_('ring','Magmaskalv',{cd:11,f:5,r:170,x:2,deb:'stun'}),M_('rain','Lavaklumpar',{cd:10,f:7,c:4,x:2})]},
   {n:'Salamanderdrottningen',m:'salamander',sc:2.2,me:[M_('charge','Eldrusning',{cd:11,f:5,x:1.9}),M_('dot','Brännande bett',{cd:9,f:3,deb:'burn',x:.9}),M_('adds','Ynglet',{cd:18,f:10,t:'salamander',c:2})]},
   {n:'Askprästen',m:'glodemon',sc:2,me:[M_('glade','Svalkande källor',{cd:18,f:8,tip:'Stå i de svalkande källorna så prästen inte kan läka sig!'}),M_('line','Glödstråle',{cd:10,f:5,x:2.1})]},
   {n:'Glödbjörnen',m:'salamander',sc:2.4,tint:'#ff7a2a',me:[M_('cone','Glödklo',{cd:7,f:3,x:2}),M_('rain','Askmoln',{cd:12,f:7,c:4,x:2}),M_('enrage','Smält raseri',{at:.3})]},
   {n:'Surtr, eldens herre',m:'glodemon',sc:2.8,me:[M_('storm','Eldstorm',{cd:10,f:5,x:1.6}),M_('cone','Flammande svärd',{cd:8,f:3,x:2.2}),M_('adds','Eldens barn',{cd:22,f:14,t:'eldgolem',c:2}),M_('fly','Surtr försvinner i lavan',{at:.5}),M_('enrage','Ragnarök',{at:.2})]}],
  q:{t:'Eldfjällets hjärta',intro:'Eldfjället vaknade inte av sig självt. Djupt i kratern, i Eldhjärtat, har Surtr, eldens herre, väckts av Ärkedemonens sigill. Om han får växa i styrka bränner han hela världen. Gå ner i elden och släck honom.',
   end:'Berget sover igen. Lavan stelnar och röken lättar. Ta det här ur Surtrs härd, ingen förtjänar det mer än du.'}},
 iskrypta:{n:'Isdrottningens krypta',host:'borg',req:59,lv:[60,60],giver:'Väktaren Frode',col:'#7ab8ff',decor:'kristall',
  pal:{f:['#1a2232','#1c2638','#18202e','#1e283c'],w:['#3a5478','#365072','#405c80','#385276'],top:'#bcdcff',face:'#0c1220',fog:.84},
  mobs:['kryptvarg','frostskel','iskorp','kryptgast'],a:'Kryptans trappa',b:'Isdrottningens kista',
  boss:[{n:'Kryptväktaren',m:'frostskel',sc:2,me:[M_('cone','Isyxa',{cd:8,f:3,x:2}),M_('ring','Kryptans köld',{cd:12,f:6,r:170,x:1.8,deb:'slow'})]},
   {n:'Isvargarnas mor',m:'kryptvarg',sc:2.1,me:[M_('adds','Ylande!',{cd:15,f:6,t:'kryptvarg',c:3}),M_('charge','Språng',{cd:12,f:8,x:1.9})]},
   {n:'Den frusna prästinnan',m:'kryptgast',sc:2.2,me:[M_('glade','Varma lyktor',{cd:18,f:8,tip:'Stå vid de varma lyktorna så prästinnan inte kan läka sig!'}),M_('storm','Iskransen',{cd:11,f:5,x:1.5}),M_('freeze','Isgrepp',{at:.5,cd:14})]},
   {n:'Frostjätten',m:'frostskel',sc:2.5,tint:'#9ac8ff',me:[M_('rain','Isblock',{cd:11,f:5,c:4,x:2.1}),M_('ring','Jättesteg',{cd:13,f:8,r:180,x:2,deb:'stun'}),M_('enrage','Jättens vrede',{at:.3})]},
   {n:'Isdrottningen Skadi',m:'kryptgast',sc:2.8,tint:'#eef6ff',me:[M_('line','Islans',{cd:10,f:5,x:2.2}),M_('storm','Vinterkrona',{cd:11,f:7,x:1.6}),M_('adds','Mina väktare',{cd:22,f:14,t:'frostskel',c:2}),M_('fly','Skadi fryser in sig i isen',{at:.5}),M_('freeze','Evig vinter',{at:.35,cd:16})]}],
  q:{t:'Isdrottningens sista vila',intro:'Under Isborgen ligger en krypta som ingen öppnat på tusen år. Nu står dörren på glänt, och Isdrottningen Skadi har lämnat sin kista. Hennes väktare samlas i borgen ovanför. Gå ner i kryptan och för henne tillbaka till sin sömn.',
   end:'Kistan är stängd och isen har slutat växa. Isborgen är bara en borg igen. Den här låg vid hennes fötter. Nu är den din.'}}};
const VDK=Object.keys(VD).filter(k=>!VD[k].old);
function vdz(z){return z==='urskog'||!!(VD[z]&&!VD[z].old)}
for(const k of VDK){const D=VD[k];ZN[k]=D.n;ZLV[k]=D.lv;PCOL[k]=D.col;WINST[k]=D.n;PAL[k]=D.pal;DECOR[k]=D.decor;D.boss.forEach(b=>{b.t=VDM[b.m]})}
// labyrinten
for(const k of VDK){const D=VD[k];GEN11[k]=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=9,S6=6;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 const ox=cx=>2+cx*S6,oy=cy=>2+cy*S6;const vis=new Set(),E=new Map(),key=(x,y)=>x+','+y,nb=(a,b)=>{(E.get(a)||E.set(a,[]).get(a)).push(b);(E.get(b)||E.set(b,[]).get(b)).push(a)};
 const st=[[0,0]];vis.add('0,0');while(st.length){const [x,y]=st[st.length-1];const opts=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&b>=0&&a<C&&b<C&&!vis.has(key(a,b)));if(!opts.length){st.pop();continue}const [a,b]=opts[(R()*opts.length)|0];vis.add(key(a,b));nb(key(x,y),key(a,b));st.push([a,b])}
 for(let cy=0;cy<C;cy++)for(let cx=0;cx<C;cx++){for(let y=1;y<=4;y++)for(let x=1;x<=4;x++)set(ox(cx)+x,oy(cy)+y);for(const kk of E.get(key(cx,cy))||[]){const [a,b]=kk.split(',').map(Number);if(a===cx+1)for(let y=2;y<=3;y++)for(let x=5;x<=6;x++)set(ox(cx)+x,oy(cy)+y);if(b===cy+1)for(let x=2;x<=3;x++)for(let y=5;y<=6;y++)set(ox(cx)+x,oy(cy)+y)}}
 const prev=new Map([['0,0',null]]),q=['0,0'];while(q.length){const c=q.shift();for(const n2 of E.get(c)||[])if(!prev.has(n2)){prev.set(n2,c);q.push(n2)}}
 const path=[];let c=key(C-1,C-1);while(c){path.unshift(c);c=prev.get(c)}const onPath=new Set(path);
 const ctr=kk=>{const [a,b]=kk.split(',').map(Number);return[(ox(a)+3)*T,(oy(b)+3)*T]};
 const bossAt=[1,2,3,4,5].map(i=>Math.min(path.length-1,Math.round(path.length*i/5.2)));bossAt[4]=path.length-1;
 bossAt.forEach((pi,i)=>{const [a,b]=path[pi].split(',').map(Number);const cx2=ox(a)+3,cy2=oy(b)+3;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y)<=4.2){const tx=cx2+x,ty=cy2+y;const ca=Math.floor((tx-2)/S6),cb=Math.floor((ty-2)/S6);if(ca===a&&cb===b||Math.hypot(x,y)<3)set(tx,ty)}
  const [px,py]=ctr(path[pi]);const B=D.boss[i];Z.camps.push({id:k+':boss'+(i+1),x:px,y:py,t:B.t,boss:true,rare:B.n,vb:i+1})});
 const bossSet=new Set(bossAt.map(i=>path[i]));let n=0;const sec=kk=>{const i=path.indexOf(kk);if(i<0)return 2;return bossAt.findIndex(b=>i<=b)};const ms=D.mobs.map(x=>VDM[x]);
 for(const kk of E.keys()){if(kk==='0,0'||bossSet.has(kk))continue;if(R()>(onPath.has(kk)?.7:.45))continue;const [px,py]=ctr(kk);const s=Math.max(0,sec(kk));const types=[ms[s%ms.length],ms[(s+1)%ms.length],ms[(s+2)%ms.length]];const cnt=onPath.has(kk)?2+((R()*2)|0):1+((R()*2)|0);
  const nbs=E.get(kk)||[];const pat=R()<.3&&nbs.length?ctr(nbs[(R()*nbs.length)|0]):null;
  for(let j=0;j<cnt;j++){const a=j/cnt*6.283;Z.camps.push({id:k+':boss:m'+(n++),x:px+Math.cos(a)*36,y:py+Math.sin(a)*30,t:types[(R()*types.length)|0],pat:j===0?pat:null,grp:kk})}}
 const [ax,ay]=ctr('0,0'),[bx,by]=ctr(path[path.length-1]);Z.sx=ax;Z.sy=ay+20;Z.portals=[{x:ax-60,y:ay-40,to:D.host}];Z.vdExit={x:bx+70,y:by+40};
 Z.labels.push({x:ax,y:ay-80,t:'A · '+D.a},{x:bx,y:by-110,t:'B · '+D.b});
 for(const kk of E.keys()){const [px,py]=ctr(kk);if(R()<.6)Z.torches.push({x:px+(R()<.5?-1:1)*1.6*T,y:py-1.6*T,post:1})}
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(M[y*N+x]===1&&R()<.05&&(M[y*N+x+1]===0||M[(y+1)*N+x]===0))Z.decor.push({x:(x+.5)*T,y:(y+.9)*T,k:D.decor,s:.8+R()*.5,ph:R()*6})}}
// nivå: lika högt som den starkaste i gruppen, inom dungeonens spann
function vdGroupL(){let L=hero.lvl;if(P.party)for(const m of P.party.mem){const q=peers.get(m.p);if(q&&q.l)L=Math.max(L,q.l|0)}return L}
{const _ct=campTick;campTick=function(){if(Z&&VD[Z.z]&&!VD[Z.z].old){const D=VD[Z.z];const L=Math.max(D.lv[0],Math.min(D.lv[1],vdGroupL()+1));for(const c of Z.camps)c.lv=c.vb?Math.min(62,L+2):L}return _ct.apply(this,arguments)}}
function vdInit(m){m.vm=1;m.urInit=1;const D=VD[Z.z];const c=Z.camps.find(x=>x.id===m.cid);if(!c||!D)return;const b=MT[m.t],K=vdK(m.lv);
 if(c.vb){const B=D.boss[c.vb-1];m.vb=c.vb;m.vbc=B;m.bn=B.n;m.name=B.n.split(',')[0];m.bsc=B.sc;m.r=Math.round(b.r*Math.min(B.sc,2.2));m.mhp*=2.2;m.hp=Math.min(m.hp,m.mhp);m.dmg=vdDmg(m.lv,m.t)*1.5;m.mt={};m.aggro=0;m.el=1;if(B.tint)m.vtint=B.tint}
 else{m.el=1;m.mhp*=3.2;m.hp=m.mhp;m.dmg=vdDmg(m.lv,m.t);m.pat=c.pat;m.grp=c.grp;if(b.rng){m.ranged=1;m.cast=2+Math.random()*2}}
 m.xp=Math.round(m.xp*(m.vb?6:2.5));m.hx=c.x;m.hy=c.y}
{const _u=update;update=function(dt){_u.apply(this,arguments);if(!Z||!VD[Z.z]||VD[Z.z].old)return;try{const D=VD[Z.z];for(const m of mobs)if(!m.urInit&&m.cid&&String(m.cid).startsWith(Z.z+':'))vdInit(m);
 if(Z.vdExit&&Z.cs[Z.z+':boss'+(D.bossN||5)]&&Z.cs[Z.z+':boss'+(D.bossN||5)].dead>Date.now()&&Math.hypot(P.x-Z.vdExit.x,P.y-Z.vdExit.y+30)<40&&portalCd<=0){msg('Du har tagit dig igenom '+D.n+'!');travel(D.host)}}catch(e){}}}
function vdAdd(t,x,y,lv){const m=mkMobFrom(t,lv,x,y,{});m.urAdd=1;m.urInit=1;m.vm=1;m.aggro=1;m.el=1;m.mhp*=2;m.hp=m.mhp;m.dmg=vdDmg(lv,t);m.xp=0;m.rewarded=1;if(MT[t].rng){m.ranged=1;m.cast=1.5}mobs.push(m);return m}
// bossarnas mekaniker byggs av byggklossar
function vdBoss(m,dt,d){const B=m.vbc;for(const k in m.mt)m.mt[k]-=dt;const f=m.hp/m.mhp,a=Math.atan2(P.y-m.y,P.x-m.x),say=(t,c)=>{try{faSay(t)}catch(e){}return pop(m.x,m.y-m.r*2-40,t,c||'#ff8a5a')},z=Z.z;
 if(m.vchan>0){const db=m.db||{};if(db.stun||db.freeze||db.fear||db.silence){fxMark(m,'interrupt');m.vchan=0;m.sp=m.sp0||m.sp;pop(m.x,m.y-m.r*2-40,'Avbruten!','#ffd34d')}else{m.vchan-=dt;m.acd=Math.max(m.acd,.3);m.cfx=(m.cfx||0)-dt;if(m.cfx<=0){m.cfx=.3;fxAdd({k:'ring',x:m.x,y:m.y,r:m.r*2.4,c:'#ffe27a',t:.3,m:.3})}if(m.vchan<=0){m.sp=m.sp0||m.sp;if(m.vdrain){m.vdrain=0;hurtP(m.dmg*(m.vdx||1.8));m.hp=Math.min(m.mhp,m.hp+m.mhp*.02);say('Själsdräneringen lyckades!','#ff3a5a')}else{m.dmg*=m.vbuf||1.3;m.hard=(m.hard||0)+1;say('Härdad! ('+m.hard+')','#ff5a3a')}}}return}
 B.me.forEach((e,i)=>{const id='e'+i;if(e.hpMax!=null&&f>e.hpMax)return;if(e.hpMin!=null&&f<e.hpMin)return;
  const cnt=e.cn===1?Math.max(2,vdGroupN()-1):e.cn===2?Math.max(2,Math.ceil(vdGroupN()/2)):(e.c||2);
  if(e.once){if(m.mt['o'+i])return;m.mt['o'+i]=1;if(e.k==='adds'){say(e.n);for(let j=0;j<cnt;j++){const aa=Math.random()*6.28;vdAdd(VDM[e.t],m.x+Math.cos(aa)*130,m.y+Math.sin(aa)*85,m.lv)}}return}
  if(e.k==='chan'){if(urCD(m,id,e.cd,e.f)){m.vchan=e.dur||3;m.vbuf=e.buf||1.3;m.vdrain=e.drain?1:0;m.vdx=e.x;m.sp0=m.sp0||m.sp;m.sp=0;say(e.n+'…  AVBRYT!','#ffe27a');msg(B.n.split(',')[0]+' '+e.n.toLowerCase()+' – avbryt med en bedövning!')}return}
  if(e.k==='enrage'){if(f<e.at&&!m.rage){m.rage=1;m.dmg*=1.3;m.sp*=1.25;say(e.n+'!','#ff3a3a')}return}
  if(e.k==='fly'){if(f<e.at&&!m.flew){m.flew=1;m.flyT=8;say(e.n+'!','#c8b8ff');msg(e.n+'! Spring undan markeringarna.');for(let s=0;s<6;s++)setTimeout(()=>{if(Z&&Z.z===z&&P.dead<=0)for(let j=0;j<3;j++)urTel({k:'circle',x:P.x+(Math.random()-.5)*240,y:P.y+(Math.random()-.5)*160,r:55,m:1.3,dmg:m.dmg*1.6})},s*1300)}return}
  if(e.k==='freeze'){if(f<e.at&&urCD(m,id,e.cd||14,0)){say(e.n+'!','#9be0ff');applyPDeb('freeze')}return}
  if(!urCD(m,id,e.cd,e.f))return;
  if(typeof avMech==='function'&&avMech(m,e,id,d,a,say))return;
  if(e.k==='adds'){say(e.n);for(let j=0;j<(e.c||2);j++){const aa=Math.random()*6.28;vdAdd(VDM[e.t],m.x+Math.cos(aa)*130,m.y+Math.sin(aa)*85,m.lv)}}
  else if(e.k==='ring'){say(e.n+'!');urTel({k:'ring',x:m.x,y:m.y,r:e.r||170,m:1.6,dmg:m.dmg*(e.x||2),deb:e.deb,fxTag:e.n==="Åskvåg"?"shock":null})}
  else if(e.k==='charge'){say(e.n+'!');const ln=Math.min(420,d+120),aa=a;urTel({k:'line',x:m.x,y:m.y,a:aa,len:ln,w:30,m:1.2,dmg:m.dmg*(e.x||1.8),cb:()=>{const nx=m.x+Math.cos(aa)*ln*.9,ny=m.y+Math.sin(aa)*ln*.9;if(!blocked(nx,ny,m.r))Object.assign(m,{x:nx,y:ny})}})}
  else if(e.k==='line'){say(e.n+'!');urTel({k:'line',x:m.x,y:m.y,a,len:460,w:28,m:1.3,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='cone'){say(e.n+'!');urTel({k:'cone',x:m.x,y:m.y,a,r:230,sp:.75,m:1.2,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='rain'){say(e.n+'!');for(let j=0;j<(e.cn?cnt:(e.c||4));j++)urTel({k:'circle',x:P.x+(Math.random()-.5)*220,y:P.y+(Math.random()-.5)*140,r:58,m:1.6,dmg:m.dmg*(e.x||2)})}
  else if(e.k==='storm'){say(e.n+'!');for(let j=0;j<6;j++){const aa=j/6*6.28;urTel({k:'circle',x:P.x+Math.cos(aa)*110,y:P.y+Math.sin(aa)*70,r:50,m:1.4,dmg:m.dmg*(e.x||1.4)})}urTel({k:'circle',x:P.x,y:P.y,r:50,m:1.6,dmg:m.dmg*(e.x||1.4)})}
  else if(e.k==='dot'){if(d<100&&losClear(m.x,m.y,P.x,P.y)){say(e.n);applyPDeb(e.deb||'poison');hurtP(m.dmg*(e.x||.8))}else m.mt[id]=1}
  else if(e.k==='glade'){say(e.n,'#7dff9a');m.glades=[];for(let j=0;j<2;j++){const aa=Math.random()*6.28;const gl={k:'glade',x:m.hx+Math.cos(aa)*150,y:m.hy+Math.sin(aa)*100,r:60,t:9,m:9,dmg:0};UTG.push(gl);m.glades.push(gl)}msg(e.tip||'Stå i de gröna cirklarna!')}});
 if(m.glades)for(const gl of m.glades)if(!gl.done&&!urInside(gl,P.x,P.y))m.hp=Math.min(m.mhp,m.hp+m.mhp*.012*dt)}
{const _ai=mobAI;mobAI=function(m,dt){const r=_ai.apply(this,arguments);if(m&&m.vbc&&!m.dead&&m.aggro&&P.dead<=0&&!(m.flyT>0)&&(m.vchan>0||!(m.db&&(m.db.stun||m.db.freeze))))try{vdBoss(m,dt,Math.hypot(P.x-m.x,P.y-m.y))}catch(e){}return r}}
// monstren ritas som sina förebilder, med dungeonens färg
{const _dm=drawMob;drawMob=function(m,tm){const b=m&&MT[m.t];if(!b||b.look==null||m.ai)return _dm.apply(this,arguments);
 if(b.look==='bird'){const t0=m.t;m.vbird=b;urBird(m,tm);return}
 const t0=m.t,lk=b.look,tn=m.tint;
 if(lk>=UT0&&URD[lk]){const o=Object.assign({},URD[lk],b.q||{});if(m.vtint){o.c=m.vtint}if(m.vb)o.glow=(b.au||'#ff6a3a')+'';urQuad(m,tm,o)}
 else{m.t=lk;m.tint=m.vtint||b.col;try{_dm.call(this,m,tm)}finally{m.t=t0;m.tint=tn}}
 if(b.au&&!(m.flyT>0)){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=m.vb?.55:.3;const rr=m.r*(m.vb?2.2:1.6);const gl=g.createRadialGradient(m.x,m.y,2,m.x,m.y,rr);gl.addColorStop(0,b.au);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.beginPath();g.ellipse(m.x,m.y,rr,rr*.5,0,0,7);g.fill();g.restore()}
 if(m.flyT>0){g.save();g.globalAlpha=.35+.15*Math.sin(tm*6);g.strokeStyle='#d8e8ff';g.fillStyle='rgba(200,220,255,.18)';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y-m.r,m.r*1.8,m.r*2,0,0,7);g.fill();g.stroke();g.restore()}}}
// markeringar och utgång ritas även i de nya dungeonerna
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!VD[Z.z]||VD[Z.z].old||!Z.vdExit)return;const st=Z.cs[Z.z+':boss'+(VD[Z.z].bossN||5)];if(st&&st.dead>Date.now()){const e=Z.vdExit,c=VD[Z.z].col;g.save();g.globalCompositeOperation='lighter';const gl=g.createRadialGradient(e.x,e.y-30,0,e.x,e.y-30,60);gl.addColorStop(0,c);gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.globalAlpha=.8;g.beginPath();g.arc(e.x,e.y-30,60,0,7);g.fill();g.restore()}}catch(e){}}}
// portaler i varje zon
{const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);try{for(const k of VDK){const D=VD[k];if(Zn&&Zn.z===D.host&&!Zn['vdP'+k]){Zn['vdP'+k]=1;const po=D.pofs||[9,-4];const s=openSpot(Zn,(Zn.C+po[0])*T,(Zn.C+po[1])*T)||openSpot(Zn,Zn.C*T,Zn.C*T);if(s){Zn.portals.push({x:s.x,y:s.y,to:k});Zn.labels.push({x:s.x,y:s.y-70,t:D.n+(D.raid?' · raid':'')+' · nivå '+D.req+'+ · 5 spelare'})}}}}catch(e){}return r}}
{const _tr=travel;travel=function(to,o){const D=VD[to];if(D&&!D.old&&hero&&hero.lvl<D.req){msg(D.n+' kräver nivå '+D.req);portalCd=2;P.y+=30;return}const r=_tr.apply(this,arguments);if(D&&!D.old){UTG.length=0;setTimeout(()=>msg(D.n+' · ta med en tank, en healer och massor av dps'),800)}return r}}
{const _di=die;die=function(){if(Z&&VD[Z.z]&&!VD[Z.z].old){const g0=hero.gold;const r=_di.apply(this,arguments);hero.gold=g0;return r}return _di.apply(this,arguments)}}
// ======= lore-uppdrag för varje dungeon =======
// hero.dgq[k] = {s:1 aktiv / 2 klar, b: vilka bossar som är fällda}
function dqGet(k){hero.dgq=hero.dgq||{};return hero.dgq[k]}
/* v209: dungeonintrot spelas inte längre upp automatiskt vid zonbesök (CIN pausade spelet).
   Uppdraget registreras som förut, texten läses i Berättelsen-fliken och cinematicen kan
   spelas därifrån en gång per dungeon via playStoryCin (hero.cinSeen). */
function dqCheck(){if(!hero||!Z||CIN)return;hero.dgq=hero.dgq||{};for(const k in VD){const D=VD[k];if(Z.z===D.host&&hero.lvl>=D.req&&!hero.dgq[k]){hero.dgq[k]={s:1,b:0};dirty=1;msg('Ny berättelse: '+D.giver+' — läs under Berättelsen');try{snd('quest')}catch(e){}break}}}
function dqBoss(m){if(!hero||!Z)return;const k=Z.z,D=VD[k];if(!D)return;const i=D.old?m.ub:m.vb;if(!i)return;const q=dqGet(k);if(!q||q.s!==1)return;const bit=1<<(i-1);if(q.b&bit)return;q.b|=bit;dirty=1;let n=0;for(let j=0;j<5;j++)if(q.b&(1<<j))n++;
 const NB=D.bossN||5;msg(D.q.t+': '+n+'/'+NB+(NB>1?' bossar fällda':' fälld'));if(n>=NB){q.s=2;const lv=hero.lvl;gainXp(need(Math.min(59,lv))*.6);hero.gold+=lv*120;bagAdd(mkItem(Math.min(62,lv+2),.8,hero.cls));msg('Uppdraget klart! +'+lv*120+' guld och en fin belöning i väskan');try{snd('lvl')}catch(e){}setTimeout(()=>{try{startCin(D.giver,D.q.end,P.x,P.y,8)}catch(e){}},1500)}}
function dqTrack(qt){if(!hero||!hero.dgq)return;for(const k in hero.dgq){const q=hero.dgq[k],D=VD[k];if(!D||q.s!==1)continue;let n=0;for(let j=0;j<5;j++)if(q.b&(1<<j))n++;qt.push((D.raid?'Raid: ':'Dungeon: ')+D.q.t+' '+n+'/'+(D.bossN||5))}}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&(m.vb||m.ub))dqBoss(m)}catch(e){}return r}}
{const _tr2=travel;travel=function(){const r=_tr2.apply(this,arguments);setTimeout(()=>{try{dqCheck()}catch(e){}},2500);return r}}
{const _bg=begin;begin=function(h){const r=_bg.apply(this,arguments);setTimeout(()=>{try{dqCheck()}catch(e){}},6000);return r}}
{let _dqt=0;const _u=update;update=function(dt){_u.apply(this,arguments);_dqt-=dt||0;if(_dqt<=0){_dqt=3;try{dqCheck()}catch(e){}}}}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&h.dgq&&typeof h.dgq==='object'){n.dgq={};for(const k in h.dgq){const q=h.dgq[k];if(VD[k]&&q&&typeof q==='object')n.dgq[k]={s:Math.max(1,Math.min(2,q.s|0)),b:(q.b|0)&31}}}return n}}
{const _ql=pQuestLog;pQuestLog=function(){_ql.apply(this,arguments);try{const rows=[];for(const k in VD){const D=VD[k],q=hero.dgq&&hero.dgq[k];let n=0;if(q)for(let j=0;j<5;j++)if(q.b&(1<<j))n++;
 rows.push(LI(D.q.t+' · '+D.n,!q?(hero.lvl<D.req?'Låses upp på nivå '+D.req+' i '+ZN[D.host]:'Res till '+ZN[D.host]+' och prata med '+D.giver):q.s===2?'Klar':'Bossar fällda '+n+'/'+(D.bossN||5)+' · portalen finns i '+ZN[D.host],q&&q.s===2?'#9fe39a':D.col||'#9fe39a'))}
 pnlB.append(H3('Dungeonuppdrag'),el('div',{className:'list'},...rows))}catch(e){}}}
// hjälande förmågor: hälften så starka och 20 % dyrare
{const VHT=new Set(['grpheal','allyheal','hotally','hot','chainheal','nova']);const _al=abList;abList=function(){return _al().map(a=>{if(!a||a.t==='basic')return a;const isH=VHT.has(a.t)||(a.heal&&(a.t==='target'||a.t==='buff'));if(!isH)return a;const o=Object.assign({},a);if(o.f)o.f*=.5;if(o.heal)o.heal*=.5;if(o.mp)o.mp=Math.ceil(o.mp*1.2);return o})}}

// ======= kill streak: var 100:e kill i rad ger mer erfarenhet, upp till 10x. Slå ett monster inom 6,5 s annars bryts den =======
const KS={n:0,last:0,on:0,best:0},KSC=['#ffffff','#7dff9a','#5ad0ff','#4a8aff','#b06aff','#ff6ad0','#ff8a2a','#ffcf3a','#ff4a3a','#ff2a6a','#fff3a0'];
function ksMul(){return Math.min(10,1+Math.floor(KS.n/100))}
function ksCol(){return KSC[ksMul()]||'#fff'}
function ksSnd(k){try{if(!AC||!AUD||!AUD.sfx||!SETG.sfx)return;const t=AC.currentTime+.01;
 if(k==='tick'){aTone(t,880+KS.n%100*4,.09,{type:'triangle',v:.035})}
 else if(k==='tier'){const x=ksMul(),b=220*Math.pow(2,(x-2)/12*2);[0,4,7,12].forEach((s,i)=>aTone(t+i*.09,b*Math.pow(2,s/12),.5,{type:'sawtooth',v:.05,lp:2600,rv:.35}));aTone(t+.36,b*2,1.1,{type:'triangle',v:.07,rv:.5});aNoise(t,.5,{f:3000,v:.04,ft:'highpass'})}
 else if(k==='brk'){aTone(t,520,.6,{type:'sawtooth',f2:110,v:.05,lp:1400,rv:.3});aTone(t+.08,390,.7,{type:'triangle',f2:90,v:.04})}
 else if(k==='rec'){[0,7,12,16,19].forEach((s,i)=>aTone(t+i*.07,523*Math.pow(2,s/12),.45,{type:'triangle',v:.05,rv:.4}))}}catch(e){}}
// stor text mitt på skärmen
function ksBanner(t1,t2,col){let e=document.getElementById('ksban');if(!e){e=document.createElement('div');e.id='ksban';e.style.cssText='position:fixed;left:50%;top:64%;transform:translate(-50%,-50%);z-index:60;pointer-events:none;text-align:center;font-family:"Alegreya Sans",sans-serif;opacity:0;transition:opacity .25s';document.body.appendChild(e);
  const st=document.createElement('style');st.textContent='@keyframes ksPop{0%{transform:scale(.3);filter:blur(4px)}55%{transform:scale(1.18)}75%{transform:scale(.96)}100%{transform:scale(1);filter:none}}@keyframes ksGlow{0%,100%{opacity:.55}50%{opacity:1}}';document.head.appendChild(st)}
 e.innerHTML='';const a=document.createElement('div'),b=document.createElement('div');a.textContent=t1;b.textContent=t2||'';a.style.cssText='font-weight:900;font-size:44px;letter-spacing:2px;color:'+col+';text-shadow:0 0 18px '+col+',0 3px 6px #000;animation:ksPop .55s ease-out';b.style.cssText='font-weight:800;font-size:16px;color:#f4ead2;text-shadow:0 2px 4px #000;margin-top:2px';e.append(a,b);e.style.opacity='1';clearTimeout(e._t);e._t=setTimeout(()=>{e.style.opacity='0'},2200)}
function ksBreak(){if(KS.n>=25){ksSnd('brk');ksBanner('STREAK BRUTEN',KS.n+' i rad'+(KS.n>=(hero.cnt.ksRec|0)?' · nytt rekord!':' · rekord '+(hero.cnt.ksRec|0)),'#ff5a4a')}else if(KS.n>=10)msg('Kill streak bruten · '+KS.n+' i rad');KS.n=0;KS.recShown=0}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&!m.dead&&hero&&!(o&&o.dot))KS.last=performance.now();return _hm.apply(this,arguments)}}
{const _rw=reward;reward=function(m,shared){if(!m||m.rewarded)return _rw.apply(this,arguments);let mine=!shared||m.myDmg>0;if(mine){KS.n++;KS.last=performance.now();hero.cnt=hero.cnt||{};const rec=hero.cnt.ksRec|0;
  if(KS.n>rec){hero.cnt.ksRec=KS.n;dirty=1;if(rec>=50&&!KS.recShown){KS.recShown=1;ksSnd('rec');pop(P.x,P.y-110,'Nytt streak-rekord!','#fff3a0')}}
  if(KS.n%100===0&&KS.n<=900){const x=ksMul();ksSnd('tier');ksBanner(x+'x XP',KS.n+' KILL STREAK'+(x>=10?' · MAX':''),ksCol());msg('Kill streak '+KS.n+'! Nu får du '+x+'x erfarenhet');fxAdd({k:'boom',x:P.x,y:P.y,r:140,t:.5,m:.5});try{checkAch()}catch(e){}}
  else if(KS.n>=10&&KS.n%10===0)ksSnd('tick')}
 KS.on=mine?1:0;try{return _rw.apply(this,arguments)}finally{KS.on=0}}}
{const _gx=gainXp;gainXp=function(x){if(KS.on&&x>0)x*=ksMul();return _gx.apply(this,[x,...[].slice.call(arguments,1)])}}
// räknaren uppe i mitten: siffra, multiplikator, stapel mot nästa 100 och en tidsstapel som krymper
function ksHud(){let e=document.getElementById('ksbar');if(!e){e=document.createElement('div');e.id='ksbar';e.style.cssText='position:fixed;left:50%;top:60px;transform:translateX(-50%);z-index:30;pointer-events:none;text-align:center;font:800 13px "Alegreya Sans",sans-serif;color:#f4ead2;text-shadow:0 1px 3px #000;display:none;min-width:150px';
  e.innerHTML='<div class="kt"></div><div style="height:4px;background:rgba(0,0,0,.55);border-radius:2px;margin-top:3px;overflow:hidden"><i class="kp" style="display:block;height:100%;width:0"></i></div><div style="height:2px;background:rgba(0,0,0,.4);margin-top:2px"><i class="kd" style="display:block;height:100%;width:0;background:#fff"></i></div>';document.body.appendChild(e);
  const g2=document.createElement('div');g2.id='ksglow';g2.style.cssText='position:fixed;inset:0;z-index:5;pointer-events:none;display:none;animation:ksGlow 1.6s ease-in-out infinite';document.body.appendChild(g2)}return e}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(KS.n>0&&(performance.now()-KS.last>6500||P.dead>0))ksBreak();
 const e=ksHud(),gl=document.getElementById('ksglow'),show=KS.n>=5;
 if(!show){if(e.style.display!=='none'){e.style.display='none';gl.style.display='none'}return}
 const left=Math.max(0,6.5-(performance.now()-KS.last)/1000),x=ksMul(),c=ksCol(),k=KS.n+'|'+x;
 if(e._k!==k){e._k=k;e.style.display='block';e.querySelector('.kt').innerHTML='';const s1=document.createElement('span'),s2=document.createElement('span');s1.textContent='Kill streak '+KS.n+' ';s2.textContent=x+'x XP';s2.style.color=c;e.querySelector('.kt').append(s1,s2);
  const kp=e.querySelector('.kp');kp.style.width=(x>=10?100:KS.n%100)+'%';kp.style.background=c;
  if(x>=2){gl.style.display='block';gl.style.boxShadow='inset 0 0 '+(30+x*6)+'px '+c}else gl.style.display='none'}
 const kd=e.querySelector('.kd'),w=Math.round(left/6.5*100);if(kd._w!==w){kd._w=w;kd.style.width=w+'%';kd.style.background=left<2?'#ff5a4a':'#f4ead2'}}catch(e){}}}
// prestationer och topplista
{const a=['ksrec','Obruten','Nå en kill streak på 100',15,h=>(h.cnt.ksRec|0)>=100];Object.defineProperty(a,2,{get(){return 'Nå en kill streak på 100 · ditt rekord: '+((hero&&hero.cnt&&hero.cnt.ksRec)|0)}});ACH.push(a,['ks500','Blodtörst','Nå en kill streak på 500',25,h=>(h.cnt.ksRec|0)>=500],['ks900','Ostoppbar','Nå en kill streak på 900 (10x XP)',50,h=>(h.cnt.ksRec|0)>=900])}
TOPF.ks='Bästa kill streak';

// ======= dungeonmätare: hur hårt slår monstren på riktigt? sammanfattning efter varje boss (för balansering) =======
const DST={h:0,s:0,mx:0,bh:0,bs:0,bmx:0,d:0,hl:0};
function dstReset(){Object.assign(DST,{h:0,s:0,mx:0,bh:0,bs:0,bmx:0,d:0,hl:0})}
{const _hp=hurtP;hurtP=function(d,pvp,src){const h0=P.hp;const r=_hp.apply(this,arguments);try{if(Z&&vdz(Z.z)&&!pvp){const got=Math.max(0,h0-P.hp);if(got>0){const boss=!src||src.vb||src.ub;if(boss){DST.bh++;DST.bs+=got;DST.bmx=Math.max(DST.bmx,got)}else{DST.h++;DST.s+=got;DST.mx=Math.max(DST.mx,got)}}}}catch(e){}return r}}
{const _he=heal;heal=function(f){const h0=P.hp;const r=_he.apply(this,arguments);try{if(Z&&vdz(Z.z))DST.hl+=Math.max(0,P.hp-h0)}catch(e){}return r}}
{const _di=die;die=function(){try{if(Z&&vdz(Z.z))DST.d++}catch(e){}return _di.apply(this,arguments)}}
{const _tr=travel;travel=function(to){const r=_tr.apply(this,arguments);try{if(vdz(to))dstReset()}catch(e){}return r}}
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&(m.vb||m.ub)&&!m.dead&&!m.ft0)m.ft0=performance.now();return _hm.apply(this,arguments)}}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&(m.vb||m.ub)&&Z&&vdz(Z.z)){const sec=m.ft0?Math.round((performance.now()-m.ft0)/1000):0,av=x=>x.h?Math.round(x.s/x.h):0;
 const t=(m.bn||'Bossen')+' fälld'+(sec?' på '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):'')+' · monster: snitt '+(DST.h?Math.round(DST.s/DST.h):0)+' (max '+Math.round(DST.mx)+') · boss: snitt '+(DST.bh?Math.round(DST.bs/DST.bh):0)+' (max '+Math.round(DST.bmx)+') · läkt '+Math.round(DST.hl)+' · dödsfall '+DST.d;
 setTimeout(()=>{try{msg(t);addChat('s','Mätare',t)}catch(e){}},400);dstReset()}}catch(e){}return r}}
// ======= binda om handkontrollens knappar (Kontroller-menyn). Spelet läser knapparna via en ommappad getGamepads, så 2D, 3D-byn och 3D-zonerna följer med =======
const PADA=[[0,'Anfall (håll in)'],[1,'Rulla · stänga fönster'],[10,'Parera'],[13,'Läkedryck'],[2,'Förmåga 1 (nederst i bågen)'],[3,'Förmåga 2'],[4,'Förmåga 3'],[5,'Förmåga 4 (överst i bågen)'],[12,'Riddjur'],[9,'Väskan'],[8,'Kartan'],[15,'Interagera / plocka upp'],[14,'Ultimat förmåga'],[11,'Snabbplats']];
/* standardlayout (Robin 2026-12-11): åtgärd → fysisk knapp. Bågen nerifrån L2, L1, R1, R2 · ◯ rulla · ▢ parera · ✕ anfall · △ läkedryck · pil upp riddjur · pil höger väskan · pil vänster kartan.
   Index = åtgärd (spelets interna knapp), värde = fysisk knapp. Ras (6) och förmåga 5 (7) är borttagna och ligger på Select/Start utan funktion. */
const PADDEF=[0,1,6,4,5,7,8,9,14,15,2,11,12,3,10,13,16];
const PADN=['A / ✕','B / ◯','X / ▢','Y / △','LB / L1','RB / R1','LT / L2','RT / R2','Select / Share','Start / Options','L3','R3','Pil upp','Pil ner','Pil vänster','Pil höger','Hem'];
let padMap=null,padLearn=-1; // null = PADDEF
try{const v=JSON.parse(localStorage.getItem('mv_padmap')||'null');if(Array.isArray(v)&&v.length===17&&v.every(x=>Number.isInteger(x)&&x>=0&&x<17))padMap=v}catch(e){}
function padMapSave(){try{if(padMap&&padMap.every((x,i)=>x===PADDEF[i]))padMap=null;if(padMap)localStorage.setItem('mv_padmap',JSON.stringify(padMap));else localStorage.removeItem('mv_padmap')}catch(e){}}
const padRaw=navigator.getGamepads?navigator.getGamepads.bind(navigator):null;
if(padRaw){const OFF={pressed:false,touched:false,value:0};navigator.getGamepads=function(){const L=padRaw();const out=[];for(let i=0;i<L.length;i++){const p=L[i];if(!p){out.push(p);continue}const BT=Array.isArray(p.buttons)||(p.buttons&&p.buttons.length!=null)?p.buttons:[];
  // knapp i spelet = den fysiska knapp spelaren valt; fysiska knappar utanför 0–16 lämnas som de är
  const nb=[];const n=Math.max(17,BT.length);for(let k=0;k<n;k++)nb.push(padLearn>=0?OFF:k<17?(BT[(padMap||PADDEF)[k]]||OFF):(BT[k]||OFF)); // medan man binder om ser spelet inga knapptryck
  out.push({id:p.id,index:p.index,connected:p.connected,mapping:p.mapping,timestamp:p.timestamp,axes:p.axes,buttons:nb,vibrationActuator:p.vibrationActuator})}return out}}
// läs en fysisk knapp för ombindning
function padLearnStart(slot){if(!padRaw){msg('Den här webbläsaren stöder inte handkontroll');return}padLearn=slot;const L0=padRaw();const held=new Set();for(const p of L0)if(p&&p.buttons)for(let k=0;k<Math.min(17,p.buttons.length);k++)if(p.buttons[k]&&p.buttons[k].pressed)held.add(k);const t0=performance.now();
 renderPnl();
 const step=()=>{if(padLearn!==slot)return;if(performance.now()-t0>8000){padLearn=-1;msg('Ingen knapp trycktes');renderPnl();return}
  const L=padRaw();for(const p of L){if(!p||!p.buttons)continue;for(let k=0;k<Math.min(17,p.buttons.length);k++){const pr=!!(p.buttons[k]&&p.buttons[k].pressed);if(!pr){held.delete(k);continue}if(held.has(k))continue;
   // knapp k ska nu göra det slot gjorde; den åtgärd som hade k får slots gamla knapp (byte)
   const m=(padMap||PADDEF).slice();const other=m.indexOf(k);const old=m[slot];m[slot]=k;if(other>=0&&other!==slot)m[other]=old;padMap=m;padMapSave();padLearn=-1;
   try{if(typeof padPrev!=='undefined')padPrev=[...Array(20)].map(()=>true)}catch(e){}try{if(typeof padPrev2!=='undefined')padPrev2=[...Array(20)].map(()=>true)}catch(e){}
   msg(PADA.find(a=>a[0]===slot)[1]+' ligger nu på '+PADN[k]);renderPnl();return}}requestAnimationFrame(step)};requestAnimationFrame(step)}
{const _pc=PANELS.ctrl;PANELS.ctrl=function(T2){_pc.apply(this,arguments);try{const cur=s=>PADN[(padMap||PADDEF)[s]];
 const _nodes=[H3('Binda om handkontrollen'),Pp(padLearn>=0?'Tryck nu på den knapp på handkontrollen som ska göra: '+PADA.find(a=>a[0]===padLearn)[1]+' …':'Tryck på Ändra och sedan på knappen på kontrollen. Tar du en knapp som redan används byter de två plats. Gäller den här enheten.','small'),
  el('div',{className:'list'},...PADA.map(([s,n])=>LI(n,padLearn===s?'Väntar på knapp …':cur(s),padLearn===s?'#ffcf3a':(padMap&&padMap[s]!==PADDEF[s]?'#9fe39a':''),Bt(padLearn===s?'Avbryt':'Ändra',()=>{if(padLearn===s){padLearn=-1;renderPnl()}else padLearnStart(s)})))),
  el('div',{className:'row'},Bt('Återställ standard',()=>{padMap=null;padLearn=-1;padMapSave();msg('Handkontrollen återställd');renderPnl()}))];const f0=pnlB.firstChild;if(f0)f0.after(..._nodes);else pnlB.append(..._nodes)}catch(e){}}}
// ======= PvE-balans enligt design/PvE.md (testvärden, justera här) =======
const PVE={HP:8.5,K:30,HP_L:[1,1.08,1.17,1.28,1.42,1.60],DMG_L:[1,1.08,1.18,1.32,1.60,1.85],YOU_L:[1,.98,.95,.91,.85,.78],CRIT_L:[.05,.06,.08,.10,.13,.16],XP_L:[1,1.12,1.26,1.42,1.60,1.80],DTRASH:2.5};
const PVEZ=new Set(['aska','frost','helv','trask','oken','sjunken','himmel','vulkan','borg']);
// vanliga fiender ute i världen: mer liv, nivåmodifierare mot gruppens högsta nivå (så alla i gruppen ser samma fiende)
{const _mk=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){const m=_mk.apply(this,arguments);try{if(Z&&PVEZ.has(Z.z)&&m&&!m.wb&&!(o&&o.split)&&!m.pv){m.pv=1;const d=Math.max(0,Math.min(5,(lv|0)-vdGroupL()));m.lvd=d;m.mhp*=PVE.HP*PVE.HP_L[d];m.hp=m.mhp;m.dmg*=PVE.DMG_L[d];m.xp=Math.round(m.xp*PVE.XP_L[d])}}catch(e){}return m}}
const pveMob=m=>!!(m&&m.pv&&!m.vm&&!m.wb&&!m.arb&&!m.ai&&!m.raidb);
// rustning mot monster räknas mot monstrets nivå: def/(def+30·nivå) i stället för def/(def+60). Fiendens crit ×1,5.
let PVE_SRC=null;
{const _hp=hurtP;hurtP=function(d,pvp,src){const m=PVE_SRC;if(m&&!pvp&&d>0&&S){const df=Math.max(0,S.def||0),o=df/(df+60),n=df/(df+PVE.K*Math.max(1,m.lv|0));d*=(1-n)/Math.max(.02,1-o);if(Math.random()<PVE.CRIT_L[m.lvd|0]){d*=1.5;pop(P.x,P.y-74,'Kritisk!','#ff6a4a')}}return _hp.call(this,d,pvp,src,arguments[3])}}
function pveTel(m){const df=Math.max(0,S.def||0),o=df/(df+60),n=df/(df+PVE.K*Math.max(1,m.lv|0));return(1-n)/Math.max(.02,1-o)}
// din skada mot högre fiender
{const _hm=hitMob;hitMob=function(m,d,o){if(m&&m.lvd>0&&typeof d==='number')d*=PVE.YOU_L[m.lvd];return _hm.call(this,m,d,o)}}
// fiende-AI: Krossande slag (+3), Återhämtning (+4), Raseri (+5)
{const _ai=mobAI;mobAI=function(m,dt){const isP=pveMob(m),prev=PVE_SRC;PVE_SRC=isP?m:null;
 try{if(isP&&m.lvd>=3&&!m.dead){
   // pågående Återhämtning: står still, avbryts av bedövning, frysning, rädsla eller tystnad
   if(m.chan>0){const db=m.db||{};if(db.stun||db.freeze||db.fear||db.silence){fxMark(m,'interrupt');m.chan=0;pop(m.x,m.y-m.r*2-30,'Avbruten!','#ffd34d')}else{m.chan-=dt;m.cfx=(m.cfx||0)-dt;if(m.cfx<=0){m.cfx=.35;fxAdd({k:'ring',x:m.x,y:m.y,r:m.r*2.2,c:'#7dff9a',t:.35,m:.35})}if(m.chan<=0){const h=m.mhp*.15;m.hp=Math.min(m.mhp,m.hp+h);pop(m.x,m.y-m.r*2-30,'+'+Math.round(h)+' Återhämtning','#7dff9a',0,'other')}for(const k in db){db[k].t-=dt;if(db[k].t<=0)delete db[k]}return}}
   if(m.wind>0){m.wind-=dt;m.hit-=dt;return}
   if(m.lvd>=4&&!m.healed&&m.hp<m.mhp*.5&&P.dead<=0){m.healed=1;m.chan=2.0;pop(m.x,m.y-m.r*2-30,'Återhämtning…','#7dff9a');msg('Fienden läker sig – avbryt den!')}
   if(m.lvd>=5&&!m.rage&&m.hp<m.mhp*.25){m.rage=1;m.dmg*=1.25;m.sp*=1.25;pop(m.x,m.y-m.r*2-30,'Raseri!','#ff3a3a')}
   const dd=Math.hypot(P.x-m.x,P.y-m.y);m.kT=(m.kT==null?6:m.kT)-dt;
   if(m.aggro&&P.dead<=0&&dd<220&&m.kT<=0&&!(m.db&&(m.db.stun||m.db.freeze))){m.kT=8;m.wind=1.2;m.acd=Math.max(m.acd,1.4);const a=Math.atan2(P.y-m.y,P.x-m.x);pop(m.x,m.y-m.r*2-30,'Krossande slag!','#ff8a5a');FA_SAY='Krossande slag';urTel({k:'cone',x:m.x,y:m.y,a,r:150,sp:.8,m:1.2,dmg:m.dmg*2.5*pveTel(m)});return}}
  return _ai.apply(this,arguments)}finally{PVE_SRC=prev}}}
// markeringarna fungerar i alla zoner (inte bara dungeons)
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(Z&&!vdz(Z.z)&&UTG.length)urTick(dt||0)}catch(e){}}}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||vdz(Z.z)||!UTG.length)return;for(const o of UTG){if(o.k!=='cone'&&o.k!=='circle')continue;const k=1-o.t/(o.m||1.4);g.save();g.fillStyle=telFill(.14+.16*k);g.strokeStyle=telStroke();g.lineWidth=2;
  if(o.k==='circle'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke()}else{g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.fill();g.stroke();g.fillStyle=telFill(.35);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r*k,o.a-o.sp,o.a+o.sp);g.closePath();g.fill()}g.restore()}}catch(e){}}}
{const _tr=travel;travel=function(){UTG.length=0;return _tr.apply(this,arguments)}}
// Heligt ljus: 2,5 s nedkylning (läkningen sänks i skill())
{const _al=abList;abList=function(){const l=_al();if(hero&&hero.cls==='paladin'&&l[0]&&l[0].t==='basic'&&l[0].cd<2.5)l[0]=Object.assign({},l[0],{cd:2.5});return l}}
// ======= dungeonbossar: liv efter nivå och gruppstorlek, skada efter gruppstorlek; trash segare =======
function vdGroupN(){let n=1;if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(q&&q.z===Z.z)n++}return Math.max(1,Math.min(5,n))}
function vdBossHP(L,n){return 15000*Math.max(1,L)*(.4+.12*Math.max(3,n))}
function vdScale(m){if(m.vdS)return;m.vdS=1;const n=5,L=m.lv|0; /* Robin 05:04: ingen gruppskalning – dungeonbossar är alltid byggda för full grupp (5) */
 if(m.vb||m.ub){const D=VD[Z.z];if(D&&D.hpFix){m.mhp=D.hpFix;m.hp=m.mhp}else{const k=(m.vbc&&m.vbc.hpk)||1;m.mhp=vdBossHP(L,n)*k;m.hp=m.mhp;m.dmg*=(.85+.03*Math.max(3,n))}}
 else if(!m.urAdd){m.mhp*=PVE.DTRASH;m.hp=m.mhp}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(Z&&vdz(Z.z))for(const m of mobs)if(m.urInit&&!m.vdS&&!m.dead)vdScale(m)}catch(e){}}}
// ======= Raid: Avgrundsporten – Morgrim, Avgrundens väktare (design/PvE.md kap. 8). 5 spelare, nivå 60, fast svårighetsgrad, veckolås =======
vdMob('morgrim',{n:'Morgrim',col:'#3a1a5a',hp:90,dmg:14,sp:70,r:22,look:3,au:'#b46aff'});
vdMob('tomhet',{n:'Tomhetsvarelse',col:'#8a5aff',hp:30,dmg:12,sp:115,r:12,look:2,rng:1,au:'#b46aff'});
VD.avgrund={n:'Avgrundsporten',host:'borg',req:60,lv:[60,60],giver:'Ärkemagikern Ilvara',col:'#b46aff',decor:'kristall',bossN:1,raid:1,hpFix:2500000,pofs:[-9,-4],
 pal:{f:['#161226','#18142a','#141022','#1a162e'],w:['#2e2450','#2a204a','#342a58','#2c2250'],top:'#8a6ad8',face:'#0a0814',fog:.82},
 mobs:['tomhet'],a:'Porten',b:'Avgrundens hjärta',
 boss:[{n:'Morgrim, Avgrundens väktare',m:'morgrim',sc:3,tint:'#4a2a7a',me:[
  M_('claw','Avgrundsklor',{cd:15,f:5,x:2.2}),
  M_('chain','Skuggkedjor',{cd:20,f:10,hpMin:.3,x:.35}),
  M_('sweep','Avgrundsöga',{cd:20,f:15,x:2.6,deb:'silence',hpMin:.65}),
  M_('adds','Tomhetsvarelser',{cd:45,f:30,t:'tomhet',c:2,hpMin:.65}),
  M_('soak','Avgrundssplitter',{cd:20,f:5,hpMax:.65,hpMin:.3,x:3}),
  M_('chan','Själsdränering',{cd:12,f:10,dur:2.5,hpMax:.65,hpMin:.3,drain:1,x:1.8}),
  M_('collapse','Kollaps',{cd:30,f:2,hpMax:.3}),
  M_('sweep','Avgrundsöga',{cd:12,f:6,x:3,deb:'silence',hpMax:.3,wide:1})]}],
 q:{t:'Bortom porten',intro:'Under Isborgen har Isdrottningens död öppnat en spricka. Bakom den väntar Morgrim, Avgrundens väktare, den som håller porten mellan vår värld och Avgrunden. Han kan bara fällas av fem som litar på varandra. Hans skatter delas bara ut en gång i veckan.',
  end:'Porten är stängd, för den här veckan. Morgrim kommer att resa sig igen ur mörkret, men nu vet vi att han kan fällas. Ingen i Kronstad har gjort det före dig.'}};
VDK.push('avgrund');{const D=VD.avgrund;ZN.avgrund=D.n;ZLV.avgrund=D.lv;PCOL.avgrund=D.col;WINST.avgrund=D.n;PAL.avgrund=D.pal;DECOR.avgrund=D.decor;D.boss.forEach(b=>{b.t=VDM[b.m]})}
// rummet: en korridor från porten till en rund sal
GEN11.avgrund=(Z,R)=>{const N=Z.N,M=Z.M,C=Z.C||Math.floor(N/2);M.fill(1);const set=(x,y)=>{if(x>0&&y>0&&x<N-1&&y<N-1)M[y*N+x]=0};
 const RR=13;for(let y=-RR;y<=RR;y++)for(let x=-RR;x<=RR;x++)if(Math.hypot(x,y)<=RR)set(C+x,C+y);
 for(let x=C-RR-26;x<=C-RR+1;x++)for(let y=C-2;y<=C+2;y++)set(x,y);
 const cx=(C+.5)*T,cy=(C+.5)*T,sx=(C-RR-24)*T;Z.avC={x:cx,y:cy,r:RR*T};Z.avR=RR*T;
 Z.camps.push({id:'avgrund:boss1',x:cx,y:cy,t:VDM.morgrim,boss:true,rare:VD.avgrund.boss[0].n,vb:1});
 Z.sx=sx;Z.sy=cy;Z.portals=[{x:sx-60,y:cy-40,to:'borg'}];Z.vdExit={x:cx,y:cy+RR*T*.55};
 Z.labels.push({x:sx,y:cy-80,t:'Avgrundsporten · 5 spelare'},{x:cx,y:cy-RR*T-30,t:'Avgrundens hjärta'});
 for(let k=0;k<12;k++){const a=k/12*6.283;Z.torches.push({x:cx+Math.cos(a)*(RR-1)*T,y:cy+Math.sin(a)*(RR-1)*T,post:1})}
 for(let x=C-RR-24;x<C-RR;x+=3){Z.torches.push({x:(x+.5)*T,y:(C-2.2)*T,post:1},{x:(x+.5)*T,y:(C+2.8)*T,post:1})}};
// nya mekaniker för raidbossen (körs från vdBoss)
function avDmg(m,x){return m.dmg*(x||1)}
function avMech(m,e,id,d,a,say){const z=Z.z;
 if(e.k==='claw'){say(e.n+'!','#c45cff');if(d<170)msg('Avgrundsklor på dig – använd ett skydd!');const hit=()=>{if(Z&&Z.z===z&&!m.dead&&P.dead<=0&&Math.hypot(P.x-m.x,P.y-m.y)<170&&losClear(m.x,m.y,P.x,P.y))hurtP(avDmg(m,e.x))};setTimeout(hit,1200);setTimeout(hit,1600);fxAdd({k:'ring',x:m.x,y:m.y,r:170,c:'#c45cff',t:1.2,m:1.2});return true}
 if(e.k==='chain'){const ps=[...peers.values()].filter(q=>q.z===z&&!q.dead);if(!ps.length)return true;const q=ps[(Math.random()*ps.length)|0];say(e.n+'!','#b46aff');msg('Skuggkedja till '+(q.n||'en vän')+' – håll er nära varandra!');let k=0;const iv=setInterval(()=>{k++;if(k>24||!Z||Z.z!==z||P.dead>0){clearInterval(iv);return}const qq=peers.get(q.id)||q;fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:qq.x,y2:qq.y-20,c:Math.hypot(qq.x-P.x,qq.y-P.y)>250?'#ff3a5a':'#b46aff',t:.5,m:.5});if(Math.hypot(qq.x-P.x,qq.y-P.y)>250)hurtP(avDmg(m,e.x))},500);return true}
 if(e.k==='sweep'){say(e.n+'!','#ff5a8a');const n=e.wide?5:3,sp=e.wide?.8:.6;for(let i=0;i<n;i++){const aa=a+(i-(n-1)/2)*sp;setTimeout(()=>{if(Z&&Z.z===z&&!m.dead)urTel({k:'line',x:m.x,y:m.y,a:aa,len:700,w:42,m:e.wide?1.2:1.5,dmg:avDmg(m,e.x),deb:e.deb})},i*450)}return true}
 if(e.k==='soak'){say(e.n+'!','#b46aff');msg('Avgrundssplitter: ställ er i de lila cirklarna (siffran = hur många)!');const need=[2,2,1];for(let i=0;i<3;i++){const aa=i/3*6.283+Math.random();const o={k:'soak',x:m.x+Math.cos(aa)*190,y:m.y+Math.sin(aa)*120,r:70,t:3,m:3,need:need[i],dmg:0,cb:null};
   o.cb=()=>{let c=urInside({k:'circle',x:o.x,y:o.y,r:o.r},P.x,P.y)?1:0;for(const q of peers.values())if(q.z===z&&!q.dead&&urInside({k:'circle',x:o.x,y:o.y,r:o.r},q.x,q.y))c++;if(c===0){pop(o.x,o.y-30,'Splittret exploderar!','#ff3a5a');hurtP(avDmg(m,e.x))}};UTG.push(o)}return true}
 if(e.k==='collapse'){const C=Z.avC;if(!C)return true;Z.avR=Math.max(6*T,(Z.avR||C.r)-1.5*T);say(e.n+'!','#ff8a3a');msg('Golvet rasar – gå in mot mitten!');return true}
 return false}
// golvet utanför den krympande ringen bränns i fas 3; hårt raseri efter 7 minuter
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!Z||Z.z!=='avgrund'||!hero)return;const C=Z.avC;
 if(C&&Z.avR<C.r&&P.dead<=0){Z.avT=(Z.avT||0)-dt;if(Z.avT<=0){Z.avT=.5;fxAdd({k:'ring',x:C.x,y:C.y,r:Z.avR,c:'#ff6a2a',t:.5,m:.5});if(Math.hypot(P.x-C.x,(P.y-C.y))>Z.avR)hurtP(500)}}
 const b=mobs.find(m=>m.vb&&!m.dead);if(b&&b.aggro){b.pull=b.pull||performance.now();const s=(performance.now()-b.pull)/1000;if(s>420&&!b.hard7){b.hard7=1;b.dmg*=10;b.sp*=1.5;msg('Avgrunden sluter sig!');pop(b.x,b.y-120,'AVGRUNDEN SLUTER SIG','#ff3a5a')}
  if(!b._tb||performance.now()-b._tb>1000){b._tb=performance.now();const left=Math.max(0,420-s|0);b.nm=VD.avgrund.boss[0].n.split(',')[0]+' · '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}}
 if(b&&!b.aggro&&Z.avR!==C.r){Z.avR=C.r}}catch(e){}}}
// lila cirklar ritas i 2D (3D ritas i js/15-zon3d.js)
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!UTG.length)return;for(const o of UTG){if(o.k!=='soak')continue;const k=1-o.t/(o.m||3);g.save();g.fillStyle='rgba(180,106,255,'+(.15+.2*k)+')';g.strokeStyle='#d0a0ff';g.lineWidth=3;g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.fill();g.stroke();g.font='900 22px Cinzel,serif';g.textAlign='center';g.fillStyle='#fff';g.fillText(String(o.need||1),o.x,o.y+8);g.restore()}}catch(e){}}}
// veckolås och exklusivt byte
const AVLOOT=[['vapen','Avgrundsklon'],['hjalm','Morgrims krona'],['axlar','Väktarens axelskydd'],['mantel','Tomrummets mantel'],['ring','Kedjebrytarens ring']];
function avLoot(){const wk=weekNo();hero.cnt=hero.cnt||{};if((hero.cnt.rlk|0)===wk){msg('Du har redan fått Morgrims byte den här veckan');return}
 const give=()=>{hero.cnt.rlk=wk;dirty=1;const [s,n]=AVLOOT[(Math.random()*AVLOOT.length)|0];let it=null;for(let i=0;i<300;i++){const t=mkItem(62,.97,hero.cls,s);if(!it||t.r>it.r)it=t;if(t.r>=4)break}it.n=n;it.ex='morgrim';try{it.v=value(it)}catch(e){}bagAdd(it);msg('Morgrims byte: '+n+'!');pop(P.x,P.y-90,n,'#ff8a1e');try{snd('lvl')}catch(e){}};
 if(typeof db!=='undefined'&&db&&uid){const ref=db.doc('raidlock/'+uid+'_'+hero.id+'_'+weekKey());ref.get().then(s=>{if(s.exists){hero.cnt.rlk=wk;msg('Du har redan fått Morgrims byte den här veckan');return}ref.set({morgrim:true,t:Date.now()}).then(give).catch(give)}).catch(give)}else give()}
{const _k=kill;kill=function(m){const was=m&&m.dead;const r=_k.apply(this,arguments);try{if(m&&!was&&m.vb&&Z&&Z.z==='avgrund'){setTimeout(avLoot,800);Z.avR=Z.avC?Z.avC.r:Z.avR}}catch(e){}return r}}

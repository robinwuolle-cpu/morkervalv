/* Mörkervalv · 6-v5 */
/* =================== v5: landscape zoom, premium VFX, aimed spells, magic walls, GM map editor =================== */
let ZOOM=1,shake=0,PT=[],NETQ=[],netT=0,AIM=null,mouseW=null,canGM=false,vigC=null,grungeP=null,aoC=null;
const GM={on:false,cx:0,cy:0,z:1,tool:'pen',tab:'mark',item:null,data:null,undo:[],prevZ:null,px:0,py:0,dirty:0,id:null,test:false,fogv:false};
/* ---------- sprites ---------- */
const SPR={};
function spr(c){if(SPR[c])return SPR[c];const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return SPR[c]=s}
const ELC={fire:['#ffcf6a','#ff6a1e','#ff3a0a'],frost:['#e8fbff','#7fd0ff','#3a8aff'],arcane:['#f0d8ff','#b47cff','#6a3aff'],holy:['#fff6c8','#ffd84a','#ffb020'],shadow:['#c8b8ff','#7a4ab8','#2a1040'],fel:['#e8ffd0','#7dff4a','#2aa010'],nature:['#e8ffd0','#8ae05a','#3a9a2a'],blood:['#ffd0d0','#ff3a4a','#9a0a1a'],poison:['#42b565',DEBC.poison,'#004821'],phys:['#fff0d8','#e0c090','#a07040'],earth:['#f0d8a8','#c0904a','#6a4a20']};
function colEl(c){c=String(c||'').toLowerCase();for(const k in ELC)if(ELC[k].includes(c))return k;if(/ff9a|ff8a|ff5a|ffb1|ff6a|ff3a/.test(c))return'fire';if(/9fb8|5a7d|7fc8|bfe8|9fd0|7fd0/.test(c))return'frost';if(/c77d|a45c|c45c|b47c/.test(c))return'arcane';if(/ffd9|ffd7|f2d0|ffd3/.test(c))return'holy';if(/7dff|9be0|c9f2|7dff9/.test(c))return'nature';if(/2a2a|d6d6/.test(c))return'shadow';return'phys'}
function shotEl(s){if(s.k==='eld')return'fire';if(s.k==='glaiv')return'fel';if(s.k==='pil')return null;const c=String(s.gc||s.c||'');if(hero&&s.cl){}return colEl(c)}
function emit(x,y,n,o){n=pCount(n);if(!n)return;const ec=ELC[o.e]||ELC.phys;for(let i=0;i<n&&PT.length<Math.round(480*Math.max(.25,pScale()));i++){const a=o.a!=null?o.a+(Math.random()-.5)*(o.spread||.6):Math.random()*Math.PI*2,sp=(o.sp||80)*(.35+Math.random()*.9),life=(o.life||.6)*(.6+Math.random()*.7);
 const p=poolGet('pt');p.x=x+(Math.random()-.5)*(o.jit||0);p.y=y+(Math.random()-.5)*(o.jit||0)*.6;p.vx=Math.cos(a)*sp;p.vy=Math.sin(a)*sp*(o.flat?.5:1)-(o.up||0);p.l=life;p.m=life;p.s=(o.size||5)*(.6+Math.random()*.8);p.c=o.col||ec[Math.random()*3|0];p.add=o.add!==false;p.gr=o.g||0;p.dr=o.drag==null?2:o.drag;p.sh=o.shrink!==false;p.smoke=!!o.smoke;PT.push(p)}}
function addShake(v,x,y){if(x!=null&&Math.hypot(x-P.x,y-P.y)>700)return;shake=Math.min(14,Math.max(shake,v))}
/* ---------- ability icons ---------- */
const ICON={Virvelvind:['phys','whirl'],Stridsrop:['blood','shout'],Chockvåg:['earth','quake'],Dödsstöt:['blood','sword'],Blodtörst:['blood','drop'],Sköldvägg:['phys','shield'],'Heligt ljus':['holy','sun'],'Rättvisans hammare':['holy','hammer'],'Gudomlig sköld':['holy','shield'],'Läkande ljus':['holy','cross'],'Gudomlig storm':['holy','bolt'],Skuggsteg:['shadow','dagger'],Gift:['poison','drop'],Försvinna:['shadow','eye'],Mordförsök:['blood','dagger'],Klingstorm:['phys','whirl'],Skuggdans:['shadow','star'],Kaosrus:['fel','wing'],Ögonstråle:['fel','eye'],Undanglidning:['fel','wing'],Metamorfos:['fel','horn'],Demonspikar:['fel','spikes'],Glaivkast:['fel','whirl'],Pilregn:['nature','arrows'],Frostfälla:['frost','flake'],Snabbskytte:['nature','arrow'],'Tämj djur':['nature','paw'],'Siktat skott':['phys','target'],'Explosiv fälla':['fire','burst'],Eldklot:['fire','flame'],Frostnova:['frost','flake'],Teleport:['arcane','swirl'],'Arkana missiler':['arcane','star'],Pyroblast:['fire','burst'],Isstorm:['frost','flake'],Själsdränering:['shadow','skull'],Korruption:['shadow','drop'],Rädsla:['shadow','eye'],Själseld:['fel','flame'],'Frammana demon':['fel','horn'],Kaosbult:['fel','bolt'],'Naturens vrede':['nature','leaf'],Rötter:['nature','root'],Föryngring:['nature','leaf'],Stjärnfall:['arcane','star'],Riv:['blood','claw'],'Läkande blom':['nature','flower'],'Magisk mur':['arcane','wall'],Törnmur:['nature','wall'],Ljusbarriär:['holy','wall'],'Heroiskt hopp':['phys','leap'],Skuggsprång:['shadow','swirl'],Glidhopp:['fel','leap'],Bakåtvolt:['nature','leap'],Demonportal:['fel','swirl'],'Välj spec':['phys','star']};
const ICC={};
function glyph(x,k){x.lineCap='round';x.lineJoin='round';x.beginPath();const P2=(a,b)=>x.moveTo(a,b),L=(a,b)=>x.lineTo(a,b);
 switch(k){case'flame':P2(48,80);x.bezierCurveTo(24,70,30,44,44,26);x.bezierCurveTo(46,40,56,44,56,30);x.bezierCurveTo(74,50,72,74,48,80);P2(48,74);x.bezierCurveTo(40,66,44,56,48,50);x.bezierCurveTo(54,58,56,66,48,74);break;
 case'flake':for(let i=0;i<6;i++){const a=i*Math.PI/3;P2(48,48);L(48+Math.cos(a)*30,48+Math.sin(a)*30);P2(48+Math.cos(a)*18-Math.cos(a+.9)*8,48+Math.sin(a)*18-Math.sin(a+.9)*8);L(48+Math.cos(a)*22,48+Math.sin(a)*22);L(48+Math.cos(a)*18-Math.cos(a-.9)*8,48+Math.sin(a)*18-Math.sin(a-.9)*8)}break;
 case'swirl':for(let i=0;i<40;i++){const t=i/40,a=t*Math.PI*4,r=4+t*28;i?L(48+Math.cos(a)*r,48+Math.sin(a)*r):P2(48+Math.cos(a)*r,48+Math.sin(a)*r)}break;
 case'whirl':for(let k2=0;k2<3;k2++){const a0=k2*2.1;x.moveTo(48+Math.cos(a0)*10,48+Math.sin(a0)*10);for(let i=1;i<=10;i++){const a=a0+i*.22,r=10+i*2.4;L(48+Math.cos(a)*r,48+Math.sin(a)*r)}}break;
 case'star':for(let i=0;i<=10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?12:30;i?L(48+Math.cos(a)*r,48+Math.sin(a)*r):P2(48+Math.cos(a)*r,48+Math.sin(a)*r)}break;
 case'sun':x.arc(48,48,13,0,7);for(let i=0;i<8;i++){const a=i*Math.PI/4;P2(48+Math.cos(a)*20,48+Math.sin(a)*20);L(48+Math.cos(a)*31,48+Math.sin(a)*31)}break;
 case'shield':P2(48,18);L(72,28);L(70,52);x.quadraticCurveTo(64,72,48,80);x.quadraticCurveTo(32,72,26,52);L(24,28);x.closePath();P2(48,30);L(48,68);break;
 case'sword':P2(30,66);L(70,22);L(74,20);L(72,26);L(34,70);P2(26,60);L(40,74);P2(32,68);L(22,78);break;
 case'dagger':P2(34,62);L(64,28);L(68,30);L(38,66);P2(28,56);L(44,70);P2(34,64);L(26,74);P2(52,66);L(70,52);break;
 case'hammer':P2(36,72);L(58,40);P2(46,26);L(72,46);L(64,54);L(40,34);x.closePath();break;
 case'cross':P2(48,22);L(48,74);P2(28,40);L(68,40);break;
 case'bolt':P2(54,16);L(34,52);L(48,52);L(40,80);L(64,40);L(50,40);L(58,16);x.closePath();break;
 case'drop':P2(48,18);x.bezierCurveTo(60,40,70,52,66,62);x.arc(48,60,18,0,Math.PI);x.bezierCurveTo(26,52,36,40,48,18);break;
 case'eye':P2(18,48);x.quadraticCurveTo(48,18,78,48);x.quadraticCurveTo(48,78,18,48);x.moveTo(58,48);x.arc(48,48,10,0,7);break;
 case'wing':P2(24,70);x.quadraticCurveTo(30,30,74,22);x.quadraticCurveTo(62,34,66,40);x.quadraticCurveTo(52,44,58,52);x.quadraticCurveTo(44,54,48,62);x.quadraticCurveTo(36,62,24,70);break;
 case'horn':P2(30,74);x.quadraticCurveTo(20,40,34,20);x.quadraticCurveTo(34,44,46,56);P2(66,74);x.quadraticCurveTo(76,40,62,20);x.quadraticCurveTo(62,44,50,56);break;
 case'spikes':for(let i=0;i<5;i++){const xx=22+i*13;P2(xx-6,74);L(xx,26+(i%2)*14);L(xx+6,74)}break;
 case'arrows':for(let i=0;i<3;i++){const xx=30+i*16;P2(xx,72);L(xx+10,26);P2(xx+4,32);L(xx+10,24);L(xx+14,34)}break;
 case'arrow':P2(22,74);L(70,26);P2(56,26);L(72,24);L(70,40);P2(22,66);L(30,74);break;
 case'target':x.arc(48,48,26,0,7);x.moveTo(62,48);x.arc(48,48,14,0,7);P2(48,14);L(48,30);P2(48,66);L(48,82);P2(14,48);L(30,48);P2(66,48);L(82,48);break;
 case'burst':for(let i=0;i<12;i++){const a=i*Math.PI/6,r=i%2?14:32;i?L(48+Math.cos(a)*r,48+Math.sin(a)*r):P2(48+Math.cos(a)*r,48+Math.sin(a)*r)}x.closePath();break;
 case'skull':x.arc(48,42,20,Math.PI*.85,Math.PI*2.15);L(62,66);L(34,66);x.closePath();x.moveTo(44,44);x.arc(40,44,5,0,7);x.moveTo(61,44);x.arc(56,44,5,0,7);P2(42,66);L(42,74);P2(48,66);L(48,74);P2(54,66);L(54,74);break;
 case'leaf':P2(24,74);x.quadraticCurveTo(24,24,74,22);x.quadraticCurveTo(72,70,24,74);P2(24,74);L(58,40);break;
 case'root':P2(48,16);L(48,48);x.quadraticCurveTo(30,60,22,78);P2(48,48);x.quadraticCurveTo(66,60,74,78);P2(48,56);L(48,80);break;
 case'flower':for(let i=0;i<5;i++){const a=i*Math.PI*2/5;x.moveTo(48+Math.cos(a)*24+9,48+Math.sin(a)*24);x.arc(48+Math.cos(a)*20,48+Math.sin(a)*20,9,0,7)}x.moveTo(56,48);x.arc(48,48,7,0,7);break;
 case'claw':for(let i=0;i<3;i++){P2(30+i*14,20);x.quadraticCurveTo(26+i*14,50,40+i*12,78)}break;
 case'paw':x.moveTo(62,58);x.arc(48,58,14,0,7);for(const [a,b] of [[30,36],[42,28],[56,28],[68,36]]){x.moveTo(a+6,b);x.arc(a,b,6,0,7)}break;
 case'shout':P2(26,40);L(40,40);L(58,24);L(58,72);L(40,56);L(26,56);x.closePath();P2(66,36);x.quadraticCurveTo(74,48,66,60);P2(72,28);x.quadraticCurveTo(84,48,72,68);break;
 case'quake':P2(14,64);L(30,56);L(40,66);L(52,52);L(62,62);L(82,50);P2(48,20);L(44,36);L(52,40);L(48,50);break;
 case'wall':for(let r=0;r<4;r++)for(let c=0;c<3;c++){const xx=20+c*20+(r%2?10:0),yy=24+r*13;x.rect(Math.min(xx,66),yy,Math.min(18,76-Math.min(xx,66)),11)}break;
 case'leap':P2(20,74);x.quadraticCurveTo(48,6,76,74);P2(64,62);L(76,74);L(80,58);break;
 default:x.arc(48,48,20,0,7)}
 x.stroke()}
function abIcon(name){if(ICC[name])return ICC[name];const [e,k]=ICON[name]||['phys','star'],c=ELC[e];const cv2=document.createElement('canvas');cv2.width=cv2.height=96;const x=cv2.getContext('2d');
 const gr=x.createRadialGradient(40,34,4,48,48,52);gr.addColorStop(0,c[1]);gr.addColorStop(.55,c[2]);gr.addColorStop(1,'#050303');x.fillStyle=gr;x.fillRect(0,0,96,96);
 x.globalCompositeOperation='lighter';const g2=x.createRadialGradient(48,48,0,48,48,40);g2.addColorStop(0,c[0]+'55');g2.addColorStop(1,'transparent');x.fillStyle=g2;x.fillRect(0,0,96,96);x.globalCompositeOperation='source-over';
 x.shadowColor=c[0];x.shadowBlur=10;x.strokeStyle='#ffffffee';x.lineWidth=5;glyph(x,k);x.shadowBlur=0;x.strokeStyle=c[0];x.lineWidth=2;glyph(x,k);
 const v=x.createRadialGradient(48,48,30,48,48,58);v.addColorStop(0,'transparent');v.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=v;x.fillRect(0,0,96,96);
 return ICC[name]='url('+cv2.toDataURL()+')'}
/* ---------- utility abilities & aiming ---------- */
const UT={magiker:{n:'Magisk mur',lvl:5,mp:25,cd:16,t:'wall',len:5,dur:18,wk:'arc',aim:1,range:340},druid:{n:'Törnmur',lvl:15,mp:22,cd:18,t:'wall',len:3,dur:14,wk:'thorn',aim:1,range:320},paladin:{n:'Ljusbarriär',lvl:15,mp:22,cd:20,t:'wall',len:3,dur:14,wk:'holy',aim:1,range:300},
 krigare:{n:'Heroiskt hopp',lvl:8,mp:15,cd:12,t:'leap',range:320,m:1.4,aim:1},rogue:{n:'Skuggsprång',lvl:8,mp:12,cd:10,t:'tele',range:300,el:'shadow',aim:1},dh:{n:'Glidhopp',lvl:8,mp:12,cd:10,t:'leap',range:340,m:1,el:'fel',aim:1},
 jagare:{n:'Bakåtvolt',lvl:8,mp:10,cd:10,t:'leap',range:260,m:0,el:'nature',aim:1},warlock:{n:'Demonportal',lvl:8,mp:15,cd:20,t:'gate',aim:0}};
AB.magiker[1]={n:'Teleport',lvl:5,mp:14,cd:7,t:'tele',range:380,el:'arcane',aim:1};
const isAim=ab=>!!(ab&&(ab.aim||ab.aimT||ab.cone));
/* förmågan som siktas just nu — en vanlig förmåga via abList, eller normalattacken
   som en pseudo-förmåga med vapnets räckvidd och cone (fri riktning som cone-spells:
   siktet börjar framför dig via aimDefault, inte under dig som aimT-markmål) */
function aimAb(){if(!AIM)return null;if(AIM.atk){const c=typeof cs==='function'?cs():null;if(!c)return null;return{range:c.rng,cone:1,n:'Attack'}}return abList()[AIM.i]}
/* v244 · siktet börjar på spelaren (Robin): läkning, markmål och markytor startar under dig och dras ut därifrån.
   Språng, teleport, mur och riktningskonor börjar fortfarande framför dig (annars hoppar man ingenstans). */
function aimHome(ab){
 if(ab?.autoDirection){const target=nearest(ab.len||500);if(target)return clampAim(ab,target.x,target.y)}
 if(ab&&!ab.cone&&ab.t!=='leap'&&ab.t!=='tele'&&ab.t!=='wall'&&ab.t!=='charge'&&(ab.aimT||ab.ground||ab.allyAim||(ab.aim&&ab.r)))return{x:P.x,y:P.y};return aimDefault(ab)}
function aimDefault(ab){const r=ab.t==='wall'?Math.min(ab.range,110):ab.range;return{x:P.x+Math.cos(P.face)*r,y:P.y+Math.sin(P.face)*r}}
/* Robin 2027-01-02: joystickens center = mitt under karaktären, utgångspunkten.
   Dra ut = siktet växer ut från karaktären; släpp stick/finger tillbaka till
   center = siktet går tillbaka under karaktären (ingen minnesriktning längre).
   Släpps knappen i center efter att man siktat utåt landar mark/heal/aimT på
   en själv; cone/språng/teleport/mur/attack har ingen riktning under en själv
   och går rakt framåt (P.face) som vid snabbt tryck. */
function aimReleaseT(ab,a){const v=a&&a.v;if(v)return clampAim(ab,P.x+v.x*ab.range,P.y+v.y*ab.range);
 if(a&&a.ever&&ab&&!ab.cone&&ab.t!=='leap'&&ab.t!=='tele'&&ab.t!=='wall'&&ab.t!=='charge')return{x:P.x,y:P.y};
 return aimHome(ab)}
function clampAim(ab,tx,ty){const dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy)||1,r=Math.min(d,ab.range);return{x:P.x+dx/d*r,y:P.y+dy/d*r}}
function landSpot(x0,y0,x1,y1){for(let k=0;k<=24;k++){const t=1-k/24,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;if(!blocked(x,y,P.r)&&!(Z.gm&&x<T)&&!inWater(x,y))return{x,y}}return null}
function wallTiles(ab,tx,ty){const a=Math.atan2(ty-P.y,tx-P.x),px=-Math.sin(a),py=Math.cos(a),out=[],h=(ab.len-1)/2;
 for(let i=-h;i<=h;i++){const cx=Math.floor((tx+px*i*T)/T),cy=Math.floor((ty+py*i*T)/T);if(cx<1||cy<1||cx>=Z.N-1||cy>=Z.N-1)continue;const id=cy*Z.N+cx;if(Z.M[id]!==0||out.includes(id))continue;
  const wx=(cx+.5)*T,wy=(cy+.5)*T;if(safeAt(wx,wy)&&!Z.gm)continue;if(Z.portals.some(p=>Math.hypot(p.x-wx,p.y-wy)<T*1.6))continue;out.push(id)}return out}
function castAim(ab,t){if(ab.fixedArea||ab.autoHeal)return castAb(ab);if(ab.ground){const c=clampAim(ab,t.x,t.y),E=ELC[ab.e]||ELC.frost;
  if(ab.placedRing){
   const mult=P.stealth?2:1;
   actBreak();area(ab.r,ab.m*S.abm*mult,E[1],ab.deb,ab.dd,c);return;
  }
  /* fälla: läggs bara om en fiende står i ringen vid siktpunkten — tom punkt =
     ingen fälla, ingen mana/cooldown (som aimT). En fälla är en omedelbar ring, ingen
     bestående zon: att lägga den på tom mark skulle bara slösa 12–14 s cooldown. */
  if(ab.trap&&!nearPoint(c,ab.r)){msg('Inget mål där');return false}
  if(ab.dur){GZ.push({x:c.x,y:c.y,r:ab.r,t:ab.dur,tk:0,D:dmgNow()*S.abm*ab.m*.35,deb:ab.deb,e:ab.e||'frost'});fxAdd({k:'ring',x:c.x,y:c.y,r:ab.r,c:E[1],t:.5,m:.5})}else{const D=dmgNow()*S.abm*ab.m;fxAdd({k:'ring',x:c.x,y:c.y,r:ab.r,c:E[1],t:.5,m:.5},{k:'shock',x:c.x,y:c.y,r:ab.r,c:E[0],t:.4,m:.4});for(const m of sphMobs(c.x,c.y,ab.r))if(!m.dead&&Math.hypot(m.x-c.x,m.y-c.y)<ab.r+m.r&&losClear(c.x,c.y,m.x,m.y)){hitMob(m,D);if(ab.deb&&!m.dead)applyDeb(m,ab.deb,ab.dd,D*.25)}for(const q of sphPeers(c.x,c.y,ab.r))if(enemyPeer(q)&&Math.hypot(q.x-c.x,q.y-c.y)<ab.r&&losClear(c.x,c.y,q.x,q.y))pvpHit(q,D)}actBreak();P.face=Math.atan2(c.y-P.y,c.x-P.x);return}
 if(ab.t==='tele'){const s=landSpot(P.x,P.y,t.x,t.y);if(!s){msg('Du kan inte teleportera dit');return false}const e=ab.el||'arcane';tpFx(P.x,P.y,s.x,s.y,e,1);P.x=s.x;P.y=s.y;P.px=s.x;P.py=s.y;P.face=Math.atan2(t.y-P.y,t.x-P.x);setBuff('dodge',1,.4);for(const m of mobs)if(m.aggro&&Math.random()<.5)m.aggro=0;return}
 if(ab.t==='leap'){let tx=t.x,ty=t.y;if(hero.cls==='jagare'){const a=P.face+Math.PI;tx=P.x+Math.cos(a)*ab.range;ty=P.y+Math.sin(a)*ab.range}const s=landSpot(P.x,P.y,tx,ty);if(!s){msg('Ingen plats att landa på');return false}
  P.leap={t:0,m:.48,x0:P.x,y0:P.y,x1:s.x,y1:s.y,ab};if(P.mounted)P.mounted=false;netFx({k:'lp',x:P.x,y:P.y,x2:s.x,y2:s.y,e:ab.el||'earth'});return}
 if(ab.t==='wall'){if(safeAt(t.x,t.y)&&!Z.gm){msg('Inga murar i fristaden');return false}const ts=wallTiles(ab,t.x,t.y);if(!ts.length){msg('Ingen plats för en mur där');return false}
  addWalls(ts,ab.wk,ab.dur*1000,1);if(room)room.emit('fx',{z:Z.z,w:ts,wk:ab.wk,d:ab.dur*1000}).catch(()=>{});snd('cast');addShake(3);return}}
function tpFx(x0,y0,x1,y1,e,local){const c=ELC[e]||ELC.arcane;emit(x0,y0-24,26,{e,sp:160,life:.55,size:7,up:20});emit(x1,y1-24,34,{e,sp:220,life:.7,size:8,up:30});fxAdd({k:'shock',x:x1,y:y1,r:90,c:c[1],t:.45,m:.45,rm:!local},{k:'streak',x1:x0,y1:y0-24,x2:x1,y2:y1-24,c:c[1],t:.35,m:.35,rm:!local},{k:'decal',x:x1,y:y1,r:54,c:c[1],t:.9,m:.9,rm:!local});
 if(local)netFx({k:'tp',x:x0,y:y0,x2:x1,y2:y1,e})}
function castGate(){if(P.gate&&P.gate.z===Z.z&&performance.now()<P.gate.until){const gt=P.gate;P.gate=null;tpFx(P.x,P.y,gt.x,gt.y,'fel',1);P.x=gt.x;P.y=gt.y;P.px=P.x;P.py=P.y;return 20}
 P.gate={x:P.x,y:P.y,z:Z.z,until:performance.now()+30000};fxAdd({k:'decal',x:P.x,y:P.y,r:46,c:'#7dff4a',t:30,m:30,gate:1});msg('Demonportalen står kvar i 30 sekunder · använd igen för att återvända');return 1.5}
/* ---------- magic walls ---------- */
function addWalls(ts,wk,ms,local){if(!Z.wl)Z.wl=new Map();const until=Date.now()+Math.max(1000,Math.min(30000,ms)),now=performance.now();
 for(const id of ts){Z.wl.set(id,{u:until,k:wk,b:now,ph:Math.random()*6});const x=(id%Z.N+.5)*T,y=(Math.floor(id/Z.N)+.5)*T;const e=wk==='thorn'?'nature':wk==='holy'?'holy':'arcane';emit(x,y-10,10,{e,sp:90,life:.6,size:6,up:60,jit:30})}
 if(!local)return;for(const id of ts){const x=(id%Z.N+.5)*T,y=(Math.floor(id/Z.N)+.5)*T;if(Math.hypot(x-P.x,y-P.y)<T*.7){P.x+=Math.cos(P.face+Math.PI)*T;P.y+=Math.sin(P.face+Math.PI)*T}}}
function wallAt(i){if(!Z.wl||!Z.wl.size)return false;const w=Z.wl.get(i);if(!w)return false;if(Date.now()>w.u){Z.wl.delete(i);return false}return true}
function drawMagicWall(id,w,tm){const tx=id%Z.N,ty=Math.floor(id/Z.N),x=tx*T,y=ty*T,age=(performance.now()-w.b)/1000,left=(w.u-Date.now())/1000,rise=Math.min(1,age/.25),fade=Math.min(1,left/1.2);const h=(w.k==='thorn'?40:58)*rise;
 g.save();g.globalAlpha=Math.max(0,fade);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x+T/2,y+T-6,T*.55,9,0,0,7);g.fill();
 if(w.k==='thorn'){g.fillStyle='#2a4a1a';g.fillRect(x+2,y+T-h,T-4,h);g.strokeStyle='#6a9a3a';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();const bx=x+6+i*9;g.moveTo(bx,y+T);g.quadraticCurveTo(bx+Math.sin(tm*2+i+w.ph)*6,y+T-h*.6,bx+4,y+T-h);g.stroke();g.fillStyle='#c8e88a';g.beginPath();g.moveTo(bx+2,y+T-h*.5);g.lineTo(bx+9,y+T-h*.55);g.lineTo(bx+3,y+T-h*.42);g.fill()}
  g.fillStyle='#e04a6a';for(let i=0;i<3;i++){g.beginPath();g.arc(x+10+i*14,y+T-h+8+(i%2)*6,3,0,7);g.fill()}}
 else{const c=w.k==='holy'?ELC.holy:ELC.arcane;const gr=g.createLinearGradient(0,y+T-h,0,y+T);gr.addColorStop(0,c[0]+'00');gr.addColorStop(.25,c[1]+'aa');gr.addColorStop(1,c[2]+'ee');g.fillStyle=gr;g.fillRect(x+1,y+T-h,T-2,h);
  g.globalCompositeOperation='lighter';g.strokeStyle=c[0];g.lineWidth=2;g.globalAlpha=Math.max(0,fade)*(.55+Math.sin(tm*6+w.ph)*.25);g.strokeRect(x+3,y+T-h+4,T-6,h-6);
  g.font='700 14px serif';g.fillStyle=c[0];g.textAlign='center';g.fillText('ᚱᚨᛟᛉᚦ'[(tx+ty)%5],x+T/2,y+T-h*.45);
  for(let i=0;i<3;i++){const py=y+T-((tm*40+i*20+w.ph*10)%h);g.fillStyle=c[0];g.fillRect(x+8+((i*17+tx*5)%30),py,2,6)}g.globalCompositeOperation='source-over'}
 g.restore()}
/* ---------- networked visual effects ---------- */
const NETK={boom:1,ring:1,beam:1,puff:1,pillar:1,shock:1,decal:1};
function netFx(o){if(!room||NETQ.length>14)return;o.z=Z.z;if(typeof raidInst!=='undefined'&&raidInst&&raidInst.z===Z.z)o.ri=raidInst.id;NETQ.push(o)}
const okC=c=>typeof c==='string'&&/^#[0-9a-fA-F]{3,8}$/.test(c)?c:'#ffffff';
function onFx(m){const d=m.data||{};if(m.sameTab||!Z||!hero||!riOk(d.ri))return;
 if(d.shieldLoss!=null){
  const q=peers.get(m.peer),loss=d.shieldLoss,abs=Number.isSafeInteger(d.shieldAbs)&&d.shieldAbs>0&&d.shieldAbs<=100000?d.shieldAbs:0;
  if(d.to===myLab&&d.z===Z.z&&q&&q.z===Z.z&&Number.isSafeInteger(loss)&&loss>=0&&loss<=100000)
   pop(q.x,q.y-60,loss?String(loss):abs?'Absorberat '+abs:'Immune',loss?'#ffb0f0':'#ffe9a0');
  return;
 }
 if(Array.isArray(d.w)){if(d.z!==Z.z)return;const ts=d.w.slice(0,7).map(v=>v|0).filter(v=>v>0&&v<Z.N*Z.N&&Z.M[v]===0);if(ts.length)addWalls(ts,['arc','thorn','holy'].includes(d.wk)?d.wk:'arc',num(d.d,10000),0);return}
 if(!Array.isArray(d.e))return;for(const o of d.e.slice(0,16)){if(!o||o.z!==Z.z||!riOk(o.ri))continue;const x=num(o.x),y=num(o.y);if(Math.hypot(x-P.x,y-P.y)>1400)continue;
  if(o.k==='sh'){if(shots.length<120){const s2=poolGet('shots');s2.x=x;s2.y=y;s2.vx=Math.max(-900,Math.min(900,num(o.vx)));s2.vy=Math.max(-900,Math.min(900,num(o.vy)));s2.k=['pil','eld','glaiv','big','bolt'].includes(o.sk)?o.sk:'bolt';s2.d=0;s2.l=Math.min(2,num(o.l,1));s2.a=num(o.a);s2.c=okC(o.c);s2.gc=okC(o.gc);s2.rm=1;shots.push(s2)}continue}
  if(o.k==='tp'){tpFx(x,y,num(o.x2),num(o.y2),ELC[o.e]?o.e:'arcane',0);continue}
  if(o.k==='lp'){emit(x,y,14,{e:'earth',sp:80,life:.5,size:6,smoke:1,add:false});continue}
  if(o.k==='land'){landFx(x,y,ELC[o.e]?o.e:'earth',0);continue}
  if(o.k==='sp'){if(typeof peerSpellFx==='function')peerSpellFx(o,m);continue} /* spell-event: namn+egen effekt hos peers (js/peer-spells.js); äldre klienter ignorerar okänd kind */
  if(!NETK[o.k])continue;const f={k:o.k,x,y,r:Math.min(300,num(o.r,60)),c:o.c==='frost'?'frost':okC(o.c),t:Math.min(1.2,num(o.t,.4)),m:Math.min(1.2,num(o.t,.4)),rm:1};
  if(o.k==='beam'||o.k==='streak'){f.x1=x;f.y1=y;f.x2=num(o.x2);f.y2=num(o.y2)}fxAdd(f)}}
function landFx(x,y,e,local){emit(x,y,30,{e:e==='nature'?'nature':'earth',sp:200,life:.6,size:7,flat:1});emit(x,y,16,{e:'earth',sp:90,life:.9,size:12,smoke:1,add:false,flat:1});fxAdd({k:'shock',x,y,r:130,c:(ELC[e]||ELC.earth)[1],t:.5,m:.5,rm:!local},{k:'decal',x,y,r:70,c:'#2a1a10',t:1.6,m:1.6,crack:1,rm:!local});addShake(7,x,y);if(local)netFx({k:'land',x,y,e})}
/* ---------- per-frame update ---------- */
function v5Update(dt,now){
 shake=Math.max(0,shake-dt*30);
 if(P.leap){const L=P.leap;L.t+=dt;const p=Math.min(1,L.t/L.m);P.x=L.x0+(L.x1-L.x0)*p;P.y=L.y0+(L.y1-L.y0)*p;P.lh=Math.sin(p*Math.PI)*70;P.px=P.x;P.py=P.y;P.lock=.1;
  if(Math.random()<.6)emit(P.x,P.y-20-P.lh,1,{e:L.ab.el||'phys',sp:20,life:.4,size:5});
  if(p>=1){P.leap=null;P.lh=0;const ab=L.ab;landFx(P.x,P.y,ab.el||'earth',1);if(ab.m>0){const D=dmgNow()*S.abm*ab.m;for(const m of sphMobs(P.x,P.y,110))if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<110+m.r&&losClear(P.x,P.y,m.x,m.y)){hitMob(m,D);if(!m.dead&&hero.cls==='krigare')applyDeb(m,'stun',1.5,0)}for(const q of sphPeers(P.x,P.y,110))if(enemyPeer(q)&&Math.hypot(q.x-P.x,q.y-P.y)<110&&losClear(P.x,P.y,q.x,q.y))pvpHit(q,D)}}}
 for(const f of fx){if(f.pe)continue;f.pe=1;const loc=!f.rm;
  if(f.k==='boom'){const e=f.c==='frost'?'frost':'fire';emit(f.x,f.y,34,{e,sp:260,life:.6,size:8});emit(f.x,f.y,10,{e,sp:60,life:1.1,size:16,smoke:1,add:false,up:30});fxAdd({k:'shock',x:f.x,y:f.y,r:f.r*1.2,c:ELC[e][1],t:.4,m:.4,pe:1},{k:'decal',x:f.x,y:f.y,r:f.r*.6,c:'#140806',t:2.5,m:2.5,crack:1,pe:1});addShake(6,f.x,f.y);flashL(f.x,f.y,ELC[e][1],260)}
  else if(f.k==='ring'){const e=colEl(f.c);for(let i=0;i<28;i++){const a=i/28*Math.PI*2;emit(f.x+Math.cos(a)*f.r*.3,f.y+Math.sin(a)*f.r*.15,1,{e,a,spread:.2,sp:f.r*2.6,life:.4,size:6,flat:1})}fxAdd({k:'decal',x:f.x,y:f.y,r:f.r*.8,c:(ELC[e]||ELC.phys)[1],t:.8,m:.8,rune:1,pe:1});if(f.r>=130)addShake(3,f.x,f.y);flashL(f.x,f.y,(ELC[e]||ELC.phys)[1],f.r*1.4)}
  else if(f.k==='beam'){const e=colEl(f.c),n=Math.max(4,Math.hypot(f.x2-f.x1,f.y2-f.y1)/22|0);for(let i=0;i<n;i++){const t=i/n;emit(f.x1+(f.x2-f.x1)*t,f.y1+(f.y2-f.y1)*t,1,{e,sp:40,life:.45,size:6})}emit(f.x2,f.y2,10,{e,sp:140,life:.4,size:6})}
  else if(f.k==='puff')emit(f.x,f.y-14,10,{col:'#3a3448',sp:50,life:.7,size:12,smoke:1,add:false,up:20});
  else if(f.k==='spark')emit(f.x,f.y,1,{col:f.c,sp:30,life:.25,size:7});
  else if(f.k==='pillar')emit(f.x,f.y,30,{e:'holy',sp:60,life:1.2,size:6,up:120,jit:40});
  if(loc&&NETK[f.k]&&!f.nn&&f.k!=='shock'&&f.k!=='decal'){const o={k:f.k,x:Math.round(f.x||f.x1||0),y:Math.round(f.y||f.y1||0),r:Math.round(f.r||0),c:f.c,t:+(f.m||.4).toFixed(2)};if(f.k==='beam'){o.x=Math.round(f.x1);o.y=Math.round(f.y1);o.x2=Math.round(f.x2);o.y2=Math.round(f.y2)}netFx(o)}}
 for(const s of shots){if(!s.sent&&!s.rm){s.sent=1;netFx({k:'sh',x:Math.round(s.x),y:Math.round(s.y),vx:Math.round(s.vx),vy:Math.round(s.vy),sk:s.k,c:s.c,gc:s.gc,l:+s.l.toFixed(2),a:+(s.a||0).toFixed(2)})}
  const e=shotEl(s);if(!e){if(Math.random()<.4)emit(s.x,s.y,1,{col:'#d8c3a0',sp:5,life:.2,size:3});continue}
  const big=s.k==='eld'||s.k==='big';emit(s.x,s.y,big?3:1,{e,a:Math.atan2(-s.vy,-s.vx),spread:.8,sp:big?70:40,life:big?.45:.3,size:big?9:6});if(big&&Math.random()<.3)emit(s.x,s.y,1,{col:'#2a201c',sp:20,life:.9,size:12,smoke:1,add:false,up:20})}
 for(const p of PT){p.l-=dt;const k=Math.max(0,1-p.dr*dt);p.vx*=k;p.vy=p.vy*k+p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}if(PT.length)poolSweep('pt',PT,p=>p.l>0);
 if(Math.random()<dt*AMB_R()*pScale()){const a=AMB[Z.gm?'gm':Z.inside?'hus':Z.z]||AMB[isDung(Z.z)?'dung':'x'];if(a){const x=P.x+(Math.random()-.5)*W,y=P.y+(Math.random()-.5)*H;const p=poolGet('pt');p.x=x;p.y=y;p.vx=(Math.random()-.5)*a.v;p.vy=-a.u*(.5+Math.random());p.l=a.l;p.m=a.l;p.s=a.s*(.6+Math.random()*.8);p.c=a.c[Math.random()*a.c.length|0];p.add=true;p.gr=0;p.dr=.2;p.sh=false;p.amb=1;PT.push(p)}}
 if(NETQ.length&&now-netT>110){netT=now;if(room){const e=NETQ.splice(0,14);room.emit('fx',{e}).catch(()=>{})}else NETQ.length=0}
 if(AIM&&AIM.dragging){const ab=aimAb();if(ab){
  if(AIM.pad){
   /* handkontroll: höger spak flyttar siktet (padPoll körs före v5Update varje frame, så spakvärdet är färskt).
      Avbryt om hjälten dör eller om knappen inte längre hålls (t.ex. byte av kontroll mitt i siktet). */
   if(P.dead>0||!hero||(typeof padAimHeld==='function'&&!padAimHeld())){if(typeof padAimCancel==='function')padAimCancel()}
   else if(typeof padAimVec==='function')AIM.v=padAimVec();
  }
  else if(AIM.kb&&typeof mouseW!=='undefined'&&mouseW){const w=gmWorld(mouseW.cx,mouseW.cy),dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy);if(d>12){const f=Math.min(1,d/ab.range);AIM.v={x:dx/d*f,y:dy/d*f}}}
  /* Robin 2027-01-02: center = under karaktären. Ingen vektor (spak centrerad,
     finger tillbaka i mitten, eller siktet just börjat) = siktpunkten mitt
     under karaktären; utslag växer därifrån. AIM.ever minns att man siktat
     utåt, så släpp i center landar på en själv (aimReleaseT). */
  /* AIM kan ha avbrutits ovan (padAimCancel vid död/släppt knapp sätter AIM=null):
     då är siktet slut för den här framen — läs inte AIM.v efteråt (Robins fel 04:55) */
  if(AIM){if(AIM.v)AIM.ever=1;
   if(AIM.dragging){const v=AIM.v,t=v?{x:P.x+v.x*ab.range,y:P.y+v.y*ab.range}:{x:P.x,y:P.y};AIM.t=clampAim(ab,t.x,t.y)}}}}}
const AMB={hus:{c:['#ffd88a','#fff0c8'],v:6,u:5,l:4,s:1.8},aska:{c:['#ff8a3a','#ffb06a'],v:20,u:22,l:3,s:3},helv:{c:['#ff5a1e','#ffa040'],v:30,u:40,l:2.5,s:3.5},trask:{c:['#c8ff7a','#9be07a'],v:30,u:6,l:4,s:3},sjunken:{c:['#9fe8ff','#5ab0ff'],v:10,u:30,l:3,s:3},himmel:{c:['#ffffff','#ffe8a8'],v:15,u:8,l:3,s:2.5},vulkan:{c:['#ff6a1e','#ffb347'],v:40,u:30,l:2,s:2.5},borg:{c:['#ffffff','#cfe3f2'],v:30,u:-8,l:4,s:2},oken:{c:['#e8c890'],v:60,u:2,l:2,s:2},raid:{c:['#c45cff','#ff5aa8'],v:20,u:25,l:3,s:3},dung:{c:['#ff9a4a'],v:10,u:15,l:3,s:2.5},stad:{c:['#ffc86a'],v:10,u:14,l:3,s:2},frost:{c:['#e8f6ff'],v:12,u:-6,l:4,s:2},gm:{c:['#ffd88a'],v:12,u:14,l:3,s:2.5}};
const AMB_R=()=>isNight()?9:5;
let LIGHTS=[];function flashL(x,y,c,r){LIGHTS.push({x,y,c,r,t:.35,m:.35})}
/* ---------- drawing ---------- */
function mkCaches(){aoC={t:document.createElement('canvas'),l:document.createElement('canvas'),r:document.createElement('canvas')};aoC.t.width=T;aoC.t.height=20;let x=aoC.t.getContext('2d'),gr=x.createLinearGradient(0,0,0,20);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,T,20);
 aoC.l.width=14;aoC.l.height=T;x=aoC.l.getContext('2d');gr=x.createLinearGradient(0,0,14,0);gr.addColorStop(0,'rgba(0,0,0,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,14,T);
 aoC.r.width=14;aoC.r.height=T;x=aoC.r.getContext('2d');gr=x.createLinearGradient(14,0,0,0);gr.addColorStop(0,'rgba(0,0,0,.4)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,14,T);
 const n=document.createElement('canvas');n.width=n.height=192;x=n.getContext('2d');const R=rng(99);for(let i=0;i<900;i++){const a=R()*.07;x.fillStyle=R()<.6?'rgba(0,0,0,'+a+')':'rgba(255,240,220,'+a*.6+')';const s=1+R()*3;x.fillRect(R()*192,R()*192,s,s)}
 for(let i=0;i<26;i++){const gx=R()*192,gy=R()*192,r=10+R()*26,gr2=x.createRadialGradient(gx,gy,0,gx,gy,r);gr2.addColorStop(0,'rgba(0,0,0,'+(.05+R()*.07)+')');gr2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr2;x.fillRect(gx-r,gy-r,r*2,r*2)}
 for(let i=0;i<14;i++){x.strokeStyle='rgba(0,0,0,.08)';x.lineWidth=1;x.beginPath();let px=R()*192,py=R()*192;x.moveTo(px,py);for(let k=0;k<4;k++){px+=(R()-.5)*30;py+=(R()-.5)*30;x.lineTo(px,py)}x.stroke()}
 grungeP=g.createPattern(n,'repeat')}
function v5Floor(x0,x1,y0,y1,tm){if(!aoC)mkCaches();const N=Z.N,M=Z.M,isW=v=>v===1||v===2;
 if(!Z.pal.sky){for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const i=ty*N+tx,v=M[i];if(v!==0&&v!==3)continue;const sx=tx*T,sy=ty*T;if(ty>0&&isW(M[i-N]))g.drawImage(aoC.t,sx,sy);if(tx>0&&isW(M[i-1]))g.drawImage(aoC.l,sx,sy);if(tx<N-1&&isW(M[i+1]))g.drawImage(aoC.r,sx+T-14,sy)}
  if(grungeP&&!SETG.lowfx){g.fillStyle=grungeP;g.fillRect(x0*T,y0*T,(x1-x0+1)*T,(y1-y0+1)*T)}}
 for(const f of fx){if(f.k!=='decal')continue;const p=f.t/f.m;g.save();g.translate(f.x,f.y);g.scale(1,.5);
  if(f.crack){g.globalAlpha=Math.min(1,p*1.6)*.7;g.fillStyle=f.c;g.beginPath();g.arc(0,0,f.r,0,7);g.fill();g.strokeStyle='#000';g.lineWidth=2;for(let i=0;i<7;i++){const a=i*.9;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*f.r*1.2,Math.sin(a)*f.r*1.2);g.stroke()}g.globalCompositeOperation='lighter';g.globalAlpha=p*.5;g.fillStyle='#ff6a1e';g.beginPath();g.arc(0,0,f.r*.4,0,7);g.fill()}
  else{g.globalCompositeOperation='lighter';g.globalAlpha=f.gate?.6+Math.sin(tm*4)*.2:Math.min(1,p*2)*.75;g.strokeStyle=f.c;g.lineWidth=3;g.rotate(tm*(f.gate?1.5:2.5));g.beginPath();g.arc(0,0,f.r,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,f.r*.78,0,7);g.stroke();
   for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(Math.cos(a)*f.r*.78,Math.sin(a)*f.r*.78);g.lineTo(Math.cos(a+Math.PI*2/3)*f.r*.78,Math.sin(a+Math.PI*2/3)*f.r*.78);g.stroke()}
   const gr=g.createRadialGradient(0,0,0,0,0,f.r);gr.addColorStop(0,f.c+'55');gr.addColorStop(1,f.c+'00');g.fillStyle=gr;g.beginPath();g.arc(0,0,f.r,0,7);g.fill()}
  g.restore()}
 if(Z.wl&&Z.wl.size){const now=Date.now();for(const [id,w] of Z.wl){if(now>w.u){Z.wl.delete(id);continue}const x=(id%N+.5)*T,y=(Math.floor(id/N)+.5)*T;g.globalCompositeOperation='lighter';const c=w.k==='thorn'?'#3a7a2a':w.k==='holy'?'#ffd84a':'#8a5aff';g.drawImage(spr(c),x-50,y-26,100,52);g.globalCompositeOperation='source-over'}}}
function v5Ents(ents,vis,tm){if(Z.doors&&Z.z==='stad')for(const d of Z.doors){const y=(HOUSES[d.i][1]+HOUSES[d.i][3])*T+.5;if(vis({x:d.x,y},80))ents.push({y,d:()=>drawDoorOut(d,tm)})}
 if(Z.furn)for(const f of Z.furn){const flat=f.k==='rug';const y=flat?-1e9:(f.k==='chand'?(f.y+3)*T:(f.y+1)*T-1);ents.push({y,d:()=>drawFurn(f,tm)})}
 if(Z.inside&&Z.doors)for(const d of Z.doors)ents.push({y:12*T-2,d:()=>{g.fillStyle='#1a0f08';g.fillRect(9*T,12*T-4,2*T,8);g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(spr('#ffd88a'),9*T,12*T-20,2*T,50);g.globalAlpha=1;g.globalCompositeOperation='source-over'}});if(Z.wl&&Z.wl.size)for(const [id,w] of Z.wl){const y=(Math.floor(id/Z.N)+1)*T-1,x=(id%Z.N+.5)*T;if(vis({x,y},80))ents.push({y,d:()=>drawMagicWall(id,w,tm)})}
 if(GM.on||Z.gm){}}
// Följ skottets mittlinje genom samma rutor som solid(x,y+10) i stridsloopen.
function aimWallDistance(a,limit,start=16){
 const u=Math.cos(a),v=Math.sin(a),sx=Math.sign(u),sy=Math.sign(v);
 let x=Math.floor((P.x+u*start)/T),y=Math.floor((P.y+v*start)/T);
 let dx=u?((x+(u>0))*T-P.x)/u:Infinity,dy=v?((y+(v>0))*T-P.y)/v:Infinity;
 for(let d=start;d<limit;){
  if(solidT(x,y))return d;
  d=Math.min(dx,dy);
  if(dx===d){x+=sx;dx+=T/Math.abs(u)}
  if(dy===d){y+=sy;dy+=T/Math.abs(v)}
 }
 return limit;
}
// Första skärningen mot träffytorna i 4-system. Spelare och monster har olika höjd.
function aimShotTrace(a,k,foes,players){
 const u=Math.cos(a),v=Math.sin(a),wall=aimWallDistance(a,shotRange(k));
 let length=wall,target=null;
 function test(m,r,offset){
  if(m.dead||m.lk?.st)return;
  const x=m.x-P.x,y=m.y-P.y-offset,along=x*u+y*v,side=x*v-y*u;
  if(Math.abs(side)>=r||along+r<16||along-r>=length)return;
  const h=Math.sqrt(r*r-side*side),entry=Math.max(16,along-h);
  if(along+h>=16&&entry<length){length=entry;target=m}
 }
 for(const m of foes)test(m,m.r+8,2);
 for(const q of players)test(q,20,10);
 return {length,target,x:P.x+u*length,y:P.y-10+v*length};
}
function aimHighlight(target,tm){
 if(!target||target.lk?.st)return;
 const r=(Number.isFinite(target.r)?target.r:14)+5;
 g.save();g.translate(target.x,target.y);g.scale(1,.58);g.lineWidth=3;
 g.strokeStyle='#ff534c';g.globalAlpha*=.83+.14*Math.sin(tm*7);
 for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.arc(0,0,r,.12,1.22);g.stroke()}
 g.restore();
}
function aimLane(a,length,width,color,tm,y,stop=false){
 if(length<2)return;
 g.save();g.translate(P.x,P.y+y);g.rotate(a);
 const start=Math.min(16,length*.25),r=width/2;
 g.fillStyle=color+'38';g.fillRect(start,-r,length-start,width);
 g.strokeStyle=color;g.lineWidth=1.6;g.beginPath();
 for(const h of [-r,r]){g.moveTo(start,h);g.lineTo(length,h)}
 g.stroke();
 if(!SETG.lowfx&&length>36){
  const pos=start+(length-start)*(tm*1.35%1);
  const flash=g.createLinearGradient(pos-35,0,pos,0);
  flash.addColorStop(0,'#ffffff00');flash.addColorStop(1,'#ffffff92');
  g.fillStyle=flash;g.fillRect(Math.max(start,pos-35),-r,Math.min(35,pos-start),width);
 }
 g.translate(length,0);g.lineJoin='round';g.lineCap='round';g.lineWidth=2.6;
 g.strokeStyle=color;g.beginPath();g.moveTo(-10,-8);g.lineTo(0,0);g.lineTo(-10,8);g.stroke();
 if(stop){g.beginPath();g.arc(0,0,10,0,Math.PI*2);g.stroke()}
 g.restore();
}
function aimFan(a,n,spread,k,color){
 const half=(n-1)*spread/2,range=shotRange(k);
 g.save();g.translate(P.x,P.y-10);g.rotate(a);
 g.fillStyle=color+'21';g.strokeStyle=color+'aa';g.lineWidth=1.3;
 g.beginPath();g.moveTo(0,0);
 for(let i=0;i<=24;i++){
  const b=half*(i/12-1),d=aimWallDistance(a+b,range);
  g.lineTo(Math.cos(b)*d,Math.sin(b)*d);
 }
 g.closePath();g.fill();g.stroke();
 for(let i=0;i<n;i++){
  const b=i*spread-half,d=aimWallDistance(a+b,range);
  g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(b)*d,Math.sin(b)*d);g.stroke();
 }
 g.restore();
}
function drawSkillGuide(ab,t,tm){
 const basic=ab.t==='basic',cls=hero.cls,attack=AIM.atk;
 const fire=basic&&cls==='magiker',hunter=basic&&cls==='jagare',dash=basic&&cls==='dh';
 const charge=ab.t==='charge',beam=ab.t==='beam',volley=ab.t==='volley';
 if(!(attack||fire||hunter||dash||charge||beam||volley||ab.t==='shot'))return false;
 const k=attack?cs().st:fire?'eld':hunter?'pil':volley?ab.k2:'big';
 const snapped=charge?aimedEnemy(ab,t):null;/* normalattack: fri sikte — guiden snappar aldrig till en fiende bredvid siktlinjen */
 const goal=snapped&&!snapped.lk?.st?snapped:t;
 const a=Math.hypot(goal.x-P.x,goal.y-P.y)<=12?P.face:Math.atan2(goal.y-P.y,goal.x-P.x);/* center under karaktären: guiden pekar rakt framåt, som kastet */
 const e=ab.e||ICON[ab.n]?.[0];
 const color=fire||e==='fire'?'#ff8b30':e==='frost'?'#72dfff':k==='pil'||charge?'#ffda80':attack?'#9bcaff':dash?'#a1f566':aimCol(ab)[1];
 g.save();g.globalCompositeOperation='source-over';
 try{
  if(charge||dash){
   let d=dash?200:Math.max(0,Math.hypot(goal.x-P.x,goal.y-P.y)-(snapped?(snapped.r||14)+24:0));
   for(let i=4;i<=d;i+=4)if(blocked(P.x+i*Math.cos(a),P.y+i*Math.sin(a),P.r)){d=i-4;break}
   aimLane(a,d,dash?100:18,color,tm,0,true);
   if(charge&&snapped)aimHighlight(snapped,tm);
  }else if(beam){
   aimLane(a,aimWallDistance(a,ab.len,0),60,color,tm,-20);
  }else if(hunter||volley||(attack&&P.cmb===2&&performance.now()-P.cmbT<900)){
   aimFan(a,hunter?5:volley?ab.n2:3,hunter ? .17 : volley ? ab.spread : .14,k,color);
  }else{
   const hit=aimShotTrace(a,k,targets(),pvpTargets());/* banan stannar vid vägg/första träff — det guiden visar är det skottet gör */
   if(fire){
    g.strokeStyle='#ff9a45a6';g.lineWidth=1.5;g.setLineDash([6,6]);
    g.beginPath();g.arc(hit.x,hit.y,95,0,Math.PI*2);g.stroke();g.setLineDash([]);
   }
   aimLane(a,hit.length,16,color,tm,-10);
   aimHighlight(hit.target,tm);/* bara den som faktiskt står i banan markeras; tom bana = ingen markering, skottet missar */
  }
 }finally{g.restore()}
 return true;
}
function v5World(tm){
 for(const f of fx){const p=f.t/f.m;
  if(f.k==='shock'){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=p;g.strokeStyle=f.c;g.lineWidth=8*p+1;const r=f.r*(1.05-p*.85);g.beginPath();g.ellipse(f.x,f.y,r,r*.5,0,0,7);g.stroke();g.lineWidth=2;g.strokeStyle='#ffffff';g.beginPath();g.ellipse(f.x,f.y,r*.96,r*.48,0,0,7);g.stroke();g.restore()}
  else if(f.k==='streak'){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=p;const gr=g.createLinearGradient(f.x1,f.y1,f.x2,f.y2);gr.addColorStop(0,f.c+'00');gr.addColorStop(1,f.c);g.strokeStyle=gr;g.lineWidth=14*p;g.beginPath();g.moveTo(f.x1,f.y1);g.lineTo(f.x2,f.y2);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=3*p;g.stroke();g.restore()}}
 if(PT.length){for(const p of PT)if(p.smoke){const a=p.l/p.m;g.globalAlpha=a*.45;g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.s*(1.8-a*.8),0,7);g.fill()}g.globalAlpha=1;
  g.globalCompositeOperation='lighter';for(const p of PT){if(p.smoke)continue;const a=p.l/p.m,s=p.sh?p.s*(.4+a*.6):p.s*(p.amb?Math.sin(a*Math.PI):1);g.globalAlpha=p.amb?a*.6:Math.min(1,a*1.4);g.drawImage(spr(p.c),p.x-s*2,p.y-s*2,s*4,s*4)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 for(const s of shots){if(s.k==='pil'||s.k==='glaiv')continue;const e=shotEl(s)||'phys',c=ELC[e],big=s.k==='eld'||s.k==='big';g.globalCompositeOperation='lighter';g.drawImage(spr(c[1]),s.x-(big?34:20),s.y-(big?34:20),big?68:40,big?68:40);g.drawImage(spr(c[0]),s.x-(big?12:7),s.y-(big?12:7),big?24:14,big?24:14);g.globalCompositeOperation='source-over'}
 if(AIM&&AIM.t&&!GM.on){const ab=aimAb();if(ab){g.save();g.globalCompositeOperation='lighter';/* Robin 15:53: ingen räckviddsring */
  if(drawAreaGuide(ab,AIM.t,tm)||drawSkillGuide(ab,AIM.t,tm)){}
  else if(ab.t==='wall'){for(const id of wallTiles(ab,AIM.t.x,AIM.t.y)){const x=(id%Z.N)*T,y=Math.floor(id/Z.N)*T;g.fillStyle='rgba(160,120,255,.35)';g.fillRect(x+2,y+2,T-4,T-4);g.strokeStyle='#c8a8ff';g.strokeRect(x+2,y+2,T-4,T-4)}}
  else if(typeof aimMark==='function'&&aimMark(ab,AIM.t,tm)){}
  else{g.strokeStyle='#9fd8ff';g.lineWidth=3;g.beginPath();g.ellipse(AIM.t.x,AIM.t.y,ab.ground?ab.r:26,ab.ground?ab.r*.5:13,0,0,7);g.stroke();g.beginPath();g.moveTo(P.x,P.y-10);g.quadraticCurveTo((P.x+AIM.t.x)/2,Math.min(P.y,AIM.t.y)-60,AIM.t.x,AIM.t.y);g.setLineDash([6,6]);g.stroke();g.setLineDash([])}g.restore()}}
 if(P.gate&&P.gate.z===Z.z&&performance.now()<P.gate.until){g.save();g.globalCompositeOperation='lighter';g.drawImage(spr('#5aff3a'),P.gate.x-40,P.gate.y-60,80,80);g.restore()}
 if(P.lh>0){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(P.x,P.y+2,16-P.lh*.08,6,0,0,7);g.fill()}}
function v5Light(){g.save();g.translate(-camX,-camY);g.globalCompositeOperation='lighter';
 for(const l of LIGHTS){const a=l.t/l.m;g.globalAlpha=a*.55;g.drawImage(spr(l.c),l.x-l.r,l.y-l.r*.8,l.r*2,l.r*1.6)}
 for(const s of shots){if(s.k==='pil')continue;const e=shotEl(s)||'phys';g.globalAlpha=.35;g.drawImage(spr(ELC[e][1]),s.x-90,s.y-70,180,140)}
 if(!SETG.lowfx){let n=0;for(const p of PT){if(p.smoke||n>40)continue;if(p.s<6&&!p.amb)continue;n++;g.globalAlpha=(p.l/p.m)*.22;const r=p.s*7;g.drawImage(spr(p.c),p.x-r,p.y-r,r*2,r*2)}}
 for(const m of mobs)if(m.rare&&!m.dead){g.globalAlpha=.25;g.drawImage(spr(m.wb?'#ff3a1a':'#ff8a1e'),m.x-80,m.y-90,160,120)}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.restore();
 if(!vigC||vigC.width!==Math.round(W)||vigC.height!==Math.round(H)){vigC=document.createElement('canvas');vigC.width=Math.round(W);vigC.height=Math.round(H);const x=vigC.getContext('2d'),gr=x.createRadialGradient(W/2,H*.5,Math.min(W,H)*.35,W/2,H*.5,Math.max(W,H)*.72);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.62)');x.fillStyle=gr;x.fillRect(0,0,W,H)}
 if(!SETG.bright)g.drawImage(vigC,0,0,W,H)}
function v5Tick(dt){
 for(const l of LIGHTS)l.t-=dt;
 if(LIGHTS.length)LIGHTS=LIGHTS.filter(l=>l.t>0);
 runTouchAbility();
}
/* ---------- portrait ---------- */
/* Robin 2026-12-14: portraiten ska ha nya karaktarsspriten med uppdaterat
   skagg/detaljer, animationen som den ar. Forut ritades den fryst pa tm=0
   (ingen blinkning/andning/skaggsvaj) via drawHero-kedjan. Nu ritas den
   explicit med samma figur som spelkaraktaren (drawPhonePoseHero/Hero360),
   samma inramning och stilla pose, men med figurens egen idle-animation
   (blinkning, andning, skaggsvaj) levande. ap tas alltid farsk fran
   hero.app sa frisyr/skagg/detaljer aldrig blir inaktuella i cachen. */
let pfK='',pfAnimOn=0,pfAnimLast=0;
function drawPortrait(force){const c=$('#pf');if(!c||!hero)return;
 if(!pfAnimOn){const loop=now=>{pfAnimOn=requestAnimationFrame(loop);
   if(!hero||document.hidden||!document.body.classList.contains('playing'))return;
   if(now-pfAnimLast<33)return;pfAnimLast=now;pfDraw(now/1000)};
  pfAnimOn=requestAnimationFrame(loop)}
 pfDraw(performance.now()/1000)}
function pfDraw(tm){const c=$('#pf');if(!c||!hero)return;const pc=c.getContext('2d'),old=g;g=pc;
 try{pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,128,128);const gr=pc.createRadialGradient(64,50,6,64,64,70);gr.addColorStop(0,CL[hero.cls].col+'88');gr.addColorStop(1,'#0a0606');pc.fillStyle=gr;pc.fillRect(0,0,128,128);pc.setTransform(3.6,0,0,3.6,60,56+44*3.6);
  const lk=Object.assign({},LKF||look(),{ap:hero.app,wt:0,mo:undefined,fo:undefined,st:undefined,em:undefined,sw:undefined,cc:undefined,au:undefined,phone:undefined,bag:undefined,map:undefined});
  const draw=(typeof drawPhonePoseHero==='function')?drawPhonePoseHero:drawHero;
  draw(0,0,hero.cls,hero.race,lk,Math.PI/2,0,0,0,0,false,tm)}catch(e){}finally{g=old}}
/* ---------- input: drag-to-aim abilities ---------- */
const TOUCH_ABILITY_WINDOW=.15;
let touchAbility=null;
function touchAbilityCooldown(ab,i){return ab.t==='basic'?P.scd:P.acd[i]}
function usePointerAbility(e,i,target){
 if(e.pointerType!=='touch'){useAb(i,target);return}
 const ab=abList()[i];
 if(!ab||hero.lvl<ab.lvl||ab.t==='nospec'||P.dead>0||P.db.freeze||P.db.stun||P.db.silence||P.leap){
  useAb(i,target);return;
 }
 const cd=touchAbilityCooldown(ab,i);
 if(cd<=0){useAb(i,target);return}
 if(cd>TOUCH_ABILITY_WINDOW){msg(ab.n+' är inte redo än');return}
 touchAbility={hero,zone:Z,i,name:ab.n,target,until:performance.now()+350};
}
function runTouchAbility(){
 const q=touchAbility;
 if(!q)return;
 if(hero!==q.hero||Z!==q.zone||document.hidden||!pnl.hidden||GM.on||lastIn!=='touch'||
    P.dead>0||P.db.freeze||P.db.stun||P.db.silence||P.leap||performance.now()>q.until){
  touchAbility=null;return;
 }
 const ab=abList()[q.i];
 if(!ab||ab.n!==q.name){touchAbility=null;return}
 if(touchAbilityCooldown(ab,q.i)>0)return;
 touchAbility=null;
 useAb(q.i,q.target);
}
function bindAb(i){const b=$('#bA'+i);if(!b)return;
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(!hero)return;if(AIM&&AIM.atk&&typeof atkAimCancel==='function')atkAimCancel();/* annan knapp mitt i attack-siktet: avbryt utan att skjuta (som på handkontrollen) */
  touchAbility=null;const ab=abList()[i];if(!isAim(ab)||hero.lvl<ab.lvl){usePointerAbility(e,i);return}
  try{b.setPointerCapture(e.pointerId)}catch(_){}const r=b.getBoundingClientRect();AIM={i,id:e.pointerId,ox:r.left+r.width/2,oy:r.top+r.height/2,v:null,dragging:1,t:null};b.classList.add('aiming')});
 b.addEventListener('pointermove',e=>{if(!AIM||AIM.id!==e.pointerId)return;let dx=e.clientX-AIM.ox,dy=e.clientY-AIM.oy;const d=Math.hypot(dx,dy);if(d<12){AIM.v=null;return}const f=Math.min(1,(d-12)/78);AIM.v={x:dx/d*f,y:dy/d*f};AIM.ever=1});/* center=under karaktären: utslaget växer från 0 vid dödszonens kant */
 const end=e=>{if(!AIM||AIM.id!==e.pointerId)return;const a=AIM;AIM=null;b.classList.remove('aiming');if(e.type==='pointercancel')return;const ab=abList()[a.i];usePointerAbility(e,a.i,aimReleaseT(ab,a))};
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end)}
/* ---------- GM map editor ---------- */
const GTH=['stad','aska','frost','helv','trask','oken','sjunken','himmel','dung','bg','raid'];
const GTHN=['Stadssten','Aska','Frost','Helvete','Träsk','Öken','Sjunken','Himmel','Valv','Gräs','Demon'];
const GOBJ=[['spawn','Startpunkt'],['exit','Portal hem'],['torch','Fackla'],['wtorch','Väggfackla'],['chest','Kista'],['npc','Invånare'],['label','Skylt'],['shrine','Helgedom']];
const GDEC=['barr','dodtrad','gran','julgran','kaktus','korall','kristall','pil','pumpa','sten'];
const GDECN={barr:'Lövträd',dodtrad:'Dött träd',gran:'Gran',julgran:'Julgran',kaktus:'Kaktus',korall:'Korall',kristall:'Kristall',pil:'Pil',pumpa:'Pumpa',sten:'Sten'};
const GTOOLS=[['pen','Pensel'],['big','Stor pensel'],['rect','Rektangel'],['fill','Fyll'],['erase','Sudda objekt'],['pan','Flytta vy']];
const b64e=a=>{let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return btoa(s)};
const b64d=(s,n)=>{const out=new Uint8Array(n);try{const b=atob(String(s||''));for(let i=0;i<Math.min(n,b.length);i++)out[i]=b.charCodeAt(i)}catch(e){}return out};
function gmNew(N){N=[32,48,64,96].includes(N)?N:48;const M=new Uint8Array(N*N),TH=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const e=x<1||y<1||x>=N-1||y>=N-1;M[y*N+x]=e?1:0;TH[y*N+x]=0}
 return{id:null,n:'Ny karta',d:'',N,M,TH,o:[{k:'spawn',x:N/2|0,y:N/2|0},{k:'exit',x:(N/2|0)+3,y:N/2|0}],lv:10,fog:.5,pvp:false,pub:false,th:0}}
function gmToZone(d,zid){const N=d.N;const th=GTH[d.th||0];const Zg={z:zid,N,M:d.M,V:new Uint8Array(N*N),TH:d.TH,gm:1,pal:Object.assign({},PAL[th]||PAL.aska,{fog:Math.max(0,Math.min(.97,num(d.fog,.5))),sky:0}),torches:[],portals:[],nodes:[],st:[],labels:[],npcs:[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:N/2|0,safe:null,pvp:!!d.pvp,wl:new Map(),sx:(N/2+.5)*T,sy:(N/2+.5)*T};
 const R=rng(hash(zid));for(let i=0;i<N*N;i++)Zg.V[i]=R()*4|0;
 (d.o||[]).forEach((o,i)=>{const x=(o.x+.5)*T,y=(o.y+.5)*T;
  if(o.k==='spawn'){Zg.sx=x;Zg.sy=y;Zg.safe={x:o.x+.5,y:o.y+.5,r:2.5}}else if(o.k==='exit')Zg.portals.push({x,y,to:'stad'});else if(o.k==='torch')Zg.torches.push({x,y,post:1});else if(o.k==='wtorch')Zg.torches.push({x,y:o.y*T+4});
  else if(o.k==='chest')Zg.chests.push({id:zid+':c'+o.x+'_'+o.y,x,y,lv:Math.max(1,num(o.lv,d.lv))});else if(o.k==='label')Zg.labels.push({x,y:y-20,t:clean(o.n).slice(0,30)});else if(o.k==='shrine')Zg.shrine={x,y};
  else if(o.k==='dec')Zg.decor.push({x,y,k:GDEC.includes(o.v)?o.v:'sten',s:1,ph:o.x});
  else if(o.k==='npc'){const n=mkNpc([clean(o.n).slice(0,20)||'Invånare','folk','bask',o.x+.5,o.y+.5,1.5]);n.k='folk';n.lines=[clean(o.t).slice(0,120)||'Välkommen, vandrare.'];Zg.npcs.push(n)}
  else if(o.k==='mob'){const t=Math.max(0,Math.min(MT.length-1,o.t|0));Zg.camps.push({id:zid+':m'+i,x,y,t,lv:Math.max(1,Math.min(70,num(o.lv,d.lv)|0)),rare:o.boss?(clean(o.n).slice(0,24)||'Mörkerherren'):undefined,boss:o.boss?1:0})}});
 const mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d'),id=c.createImageData(N,N);const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
 for(let i=0;i<N*N;i++){const p=PAL[GTH[d.TH[i]]]||PAL.aska,v=d.M[i],col=v===2?[150,60,50]:v===3?[40,90,120]:v?hx(p.w[0]).map(q=>q*.6):hx(p.f[0]).map(q=>Math.min(255,q*1.8));id.data.set([col[0],col[1],col[2],255],i*4)}c.putImageData(id,0,0);Zg.mm=mm;return Zg}
function gmSnap(){const d=GM.data;GM.dirty=1;GM.undo.push({M:d.M.slice(),TH:d.TH.slice(),o:JSON.parse(JSON.stringify(d.o))});if(GM.undo.length>30)GM.undo.shift()}
function gmRebuild(){const keep=Z;const zz=gmToZone(GM.data,'gmedit');Z=zz;if(keep&&keep.wl)Z.wl=new Map();$('#gmName').textContent=GM.data.n+(GM.data.pub?' · publicerad':' · utkast')}
function gmOpen(){if(!canGM){msg('Bara Game Masters kan bygga kartor');return}if(GM.on)return;closePnl();GM.prevZ=Z;GM.px=P.x;GM.py=P.y;if(!GM.data)GM.data=gmNew(48);GM.on=true;gmRebuild();GM.cx=GM.data.N*T/2;GM.cy=GM.data.N*T/2;GM.z=1;
 $('#gm').hidden=false;document.body.classList.remove('playing');gmUI();gmHint()}
function gmClose(){if(!GM.on)return;GM.on=false;$('#gm').hidden=true;Z=GM.prevZ||getZone('stad');P.x=GM.px;P.y=GM.py;document.body.classList.add('playing');mobs=[];poolClear('shots',shots);hud(true)}
function gmHint(){const t=GM.tool,it=GM.item;$('#gmHint').textContent=t==='pan'?'Dra för att flytta vyn':t==='erase'?'Tryck på ett objekt för att ta bort det':!it?'Välj något i paletten nedan':it.k==='tile'?(t==='fill'?'Tryck för att fylla ett område':t==='rect'?'Dra en rektangel':'Måla med fingret'):'Tryck där objektet ska stå. Två fingrar flyttar vyn.'}
function gmUI(){const tl=$('#gmTools');tl.replaceChildren(...GTOOLS.map(([k,n])=>el('button',{className:'gbtn',type:'button',textContent:n,ariaPressed:String(GM.tool===k),on:()=>{GM.tool=k;gmUI();gmHint()}})));
 const tabsL=[['mark','Mark'],['obj','Objekt'],['dec','Natur'],['mob','Monster']];$('#gmTabs').replaceChildren(...tabsL.map(([k,n])=>el('button',{type:'button',textContent:n,ariaPressed:String(GM.tab===k),on:()=>{GM.tab=k;gmUI()}})));
 const items=[];const sw=(draw,lab,it)=>{const c=document.createElement('canvas');c.width=c.height=68;const x=c.getContext('2d');try{draw(x)}catch(e){}const sel=GM.item&&JSON.stringify(GM.item)===JSON.stringify(it);items.push(el('button',{className:'gitem',type:'button',ariaPressed:String(!!sel),on:()=>{GM.item=it;if(it.k!=='tile'&&(GM.tool==='erase'||GM.tool==='pan'||GM.tool==='rect'||GM.tool==='fill'))GM.tool='pen';if(it.k==='tile'&&GM.tool==='erase')GM.tool='pen';gmUI();gmHint()}},c,el('span',{textContent:lab})))};
 if(GM.tab==='mark'){GTH.forEach((th,i)=>{const p=PAL[th];sw(x=>{x.fillStyle=p.f[0];x.fillRect(0,0,68,68);x.fillStyle=p.f[2];x.fillRect(0,0,34,34);x.fillRect(34,34,34,34)},GTHN[i]+' golv',{k:'tile',v:0,th:i});sw(x=>{x.fillStyle=p.w[0];x.fillRect(0,14,68,54);x.fillStyle=p.top;x.fillRect(0,8,68,10);x.fillStyle=p.face;x.fillRect(0,48,68,20)},GTHN[i]+' vägg',{k:'tile',v:1,th:i})});
  sw(x=>{x.fillStyle='#7a2c22';x.fillRect(0,0,68,40);x.fillStyle='#4a3a2e';x.fillRect(0,40,68,28);x.fillStyle='#ffc86a';x.fillRect(24,46,16,12)},'Hus',{k:'tile',v:2,th:0});sw(x=>{x.fillStyle='#1f4a5a';x.fillRect(0,0,68,68);x.strokeStyle='#ffffff44';x.lineWidth=3;x.beginPath();x.moveTo(8,24);x.quadraticCurveTo(30,14,52,24);x.moveTo(16,46);x.quadraticCurveTo(38,36,60,46);x.stroke()},'Vatten',{k:'tile',v:3,th:0})}
 else if(GM.tab==='obj'){for(const [k,n] of GOBJ)sw(x=>gmIcon(x,k),n,{k:'obj',v:k})}
 else if(GM.tab==='dec'){for(const k of GDEC)sw(x=>{const old=g;g=x;try{x.translate(34,58);drawDecor({x:0,y:0,k,s:1,ph:0},0)}finally{g=old}},GDECN[k],{k:'dec',v:k})}
 else{MT.forEach((m,i)=>sw(x=>{x.fillStyle=m.col;x.beginPath();x.arc(34,38,18,0,7);x.fill();x.fillStyle='#000';x.fillRect(26,32,5,5);x.fillRect(38,32,5,5)},m.n,{k:'mob',v:i}));sw(x=>{x.fillStyle='#b3122a';x.beginPath();x.arc(34,38,22,0,7);x.fill();x.fillStyle='#f2d04a';x.beginPath();x.moveTo(18,18);x.lineTo(26,6);x.lineTo(34,16);x.lineTo(42,6);x.lineTo(50,18);x.fill()},'Boss',{k:'mob',v:3,boss:1})}
 $('#gmPal').replaceChildren(...items)}
function gmIcon(x,k){x.lineWidth=4;x.strokeStyle='#f2d04a';x.fillStyle='#f2d04a';
 if(k==='spawn'){x.beginPath();x.arc(34,34,20,0,7);x.stroke();x.beginPath();x.moveTo(34,14);x.lineTo(34,54);x.moveTo(14,34);x.lineTo(54,34);x.stroke()}
 else if(k==='exit'){const gr=x.createRadialGradient(34,34,2,34,34,26);gr.addColorStop(0,'#fff');gr.addColorStop(.5,'#5ab0ff');gr.addColorStop(1,'#0a1a3a');x.fillStyle=gr;x.beginPath();x.ellipse(34,34,18,26,0,0,7);x.fill()}
 else if(k==='torch'||k==='wtorch'){x.fillStyle='#4a3628';x.fillRect(30,30,8,32);x.fillStyle='#ff8c2a';x.beginPath();x.moveTo(24,32);x.quadraticCurveTo(34,4,44,32);x.fill()}
 else if(k==='chest'){x.fillStyle='#6b4a2a';x.fillRect(14,26,40,28);x.fillStyle='#d9a441';x.fillRect(14,34,40,4);x.fillRect(31,30,6,10)}
 else if(k==='npc'){x.fillStyle='#e8c8a8';x.beginPath();x.arc(34,22,10,0,7);x.fill();x.fillStyle='#5a7a9a';x.fillRect(22,34,24,26)}
 else if(k==='label'){x.fillStyle='#8a6a44';x.fillRect(10,16,48,24);x.fillStyle='#4a3628';x.fillRect(31,40,6,22);x.fillStyle='#f3ead8';x.fillRect(16,24,36,3);x.fillRect(16,30,24,3)}
 else if(k==='shrine'){x.fillStyle='#8a8a9a';x.fillRect(20,30,28,30);x.fillStyle='#7fd0ff';x.beginPath();x.arc(34,24,10,0,7);x.fill()}}
function gmTile(tx,ty){const d=GM.data;return tx>=0&&ty>=0&&tx<d.N&&ty<d.N}
function gmPaint(tx,ty){const d=GM.data,it=GM.item;if(!it||!gmTile(tx,ty))return;
 if(it.k==='tile'){const r=GM.tool==='big'?1:0;for(let y=ty-r;y<=ty+r;y++)for(let x=tx-r;x<=tx+r;x++){if(!gmTile(x,y))continue;const i=y*d.N+x;if(x<1||y<1||x>=d.N-1||y>=d.N-1){d.M[i]=it.v===0?1:it.v;d.TH[i]=it.th;continue}d.M[i]=it.v;d.TH[i]=it.th;if(it.v!==0)d.o=d.o.filter(o=>!(o.x===x&&o.y===y&&o.k!=='wtorch'))}return 'tile'}
 if(d.M[ty*d.N+tx]!==0&&!(it.k==='obj'&&it.v==='wtorch'))return msg('Objekt måste stå på golv');
 const base={x:tx,y:ty};if(it.k==='obj'){if(it.v==='spawn')d.o=d.o.filter(o=>o.k!=='spawn');d.o=d.o.filter(o=>!(o.x===tx&&o.y===ty));const o=Object.assign(base,{k:it.v});
  if(it.v==='npc'){o.n='Invånare';o.t='Välkommen, vandrare.';GM.sel=o}
  if(it.v==='label'){o.n='Hit, äventyrare';GM.sel=o}
  if(it.v==='chest')o.lv=d.lv;d.o.push(o);if(GM.sel===o)setTimeout(()=>openPnl('gmobj'),0)}
 else if(it.k==='dec'){d.o=d.o.filter(o=>!(o.x===tx&&o.y===ty));d.o.push(Object.assign(base,{k:'dec',v:it.v}))}
 else if(it.k==='mob'){d.o=d.o.filter(o=>!(o.x===tx&&o.y===ty));const o=Object.assign(base,{k:'mob',t:it.v,lv:d.lv});if(it.boss){o.boss=1;o.n='Mörkerherren';GM.sel=o;setTimeout(()=>openPnl('gmobj'),0)}d.o.push(o)}
 if(d.o.length>400){d.o.pop();msg('Max 400 objekt per karta')}return 'obj'}
function gmFill(tx,ty){const d=GM.data,it=GM.item;if(!it||it.k!=='tile'||!gmTile(tx,ty))return;const N=d.N,i0=ty*N+tx,m0=d.M[i0],t0=d.TH[i0];if(m0===it.v&&t0===it.th)return;const st=[i0],seen=new Uint8Array(N*N);let n=0;
 while(st.length&&n<N*N){const i=st.pop();if(seen[i])continue;seen[i]=1;if(d.M[i]!==m0||d.TH[i]!==t0)continue;const x=i%N,y=i/N|0;if(x<1||y<1||x>=N-1||y>=N-1)continue;d.M[i]=it.v;d.TH[i]=it.th;n++;st.push(i-1,i+1,i-N,i+N)}}
function gmErase(tx,ty){const d=GM.data,n=d.o.length;d.o=d.o.filter(o=>!(o.x===tx&&o.y===ty));if(d.o.length===n)msg('Inget objekt här')}
function gmWorld(cx,cy){return{x:camX+cx/ZOOM,y:camY+cy/ZOOM}}
let gmPtr=new Map(),gmDrag=null,gmLast=null;
function gmPointer(){const c=cv;
 c.addEventListener('pointerdown',e=>{if(!GM.on)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}gmPtr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(gmPtr.size>=2||GM.tool==='pan'||e.button===1||e.button===2){gmDrag={pan:1};return}
  const w=gmWorld(e.clientX,e.clientY),tx=Math.floor(w.x/T),ty=Math.floor(w.y/T);const it=GM.item;
  if(GM.tool==='erase'){gmSnap();gmErase(tx,ty);gmRebuild();return}
  if(!it){msg('Välj något i paletten först');return}
  if(GM.tool==='fill'&&it.k==='tile'){gmSnap();gmFill(tx,ty);gmRebuild();return}
  if(GM.tool==='rect'&&it.k==='tile'){gmDrag={rect:1,x0:tx,y0:ty,x1:tx,y1:ty};return}
  if(it.k!=='tile'){const ex=GM.data.o.find(o=>o.x===tx&&o.y===ty&&(o.k==='npc'||o.k==='label'||o.boss));if(ex){GM.sel=ex;openPnl('gmobj');return}}
  gmSnap();const r=gmPaint(tx,ty);gmRebuild();if(r==='tile'){gmDrag={paint:1};gmLast={tx,ty}}else gmDrag=null});
 c.addEventListener('pointermove',e=>{if(!GM.on)return;const prev=gmPtr.get(e.pointerId);if(!prev)return;const dx=e.clientX-prev.x,dy=e.clientY-prev.y;gmPtr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(gmDrag&&gmDrag.pan){if(gmPtr.size>=2){const ps=[...gmPtr.values()];const d2=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y);if(gmDrag.d)GM.z=Math.max(.35,Math.min(2,GM.z*d2/gmDrag.d));gmDrag.d=d2;resize()}GM.cx-=dx/ZOOM/(gmPtr.size>=2?2:1);GM.cy-=dy/ZOOM/(gmPtr.size>=2?2:1);return}
  const w=gmWorld(e.clientX,e.clientY),tx=Math.floor(w.x/T),ty=Math.floor(w.y/T);
  if(gmDrag&&gmDrag.rect){gmDrag.x1=tx;gmDrag.y1=ty;return}
  if(gmDrag&&gmDrag.paint&&(tx!==gmLast.tx||ty!==gmLast.ty)){const n=Math.max(Math.abs(tx-gmLast.tx),Math.abs(ty-gmLast.ty));for(let k=1;k<=n;k++)gmPaint(Math.round(gmLast.tx+(tx-gmLast.tx)*k/n),Math.round(gmLast.ty+(ty-gmLast.ty)*k/n));gmLast={tx,ty};gmRebuild()}});
 const up=e=>{if(!GM.on)return;gmPtr.delete(e.pointerId);if(gmDrag&&gmDrag.rect){const r=gmDrag,d=GM.data;gmSnap();for(let y=Math.min(r.y0,r.y1);y<=Math.max(r.y0,r.y1);y++)for(let x=Math.min(r.x0,r.x1);x<=Math.max(r.x0,r.x1);x++){const sv=GM.tool;GM.tool='pen';gmPaint(x,y);GM.tool=sv}gmRebuild()}if(!gmPtr.size)gmDrag=null};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.addEventListener('wheel',e=>{if(!GM.on)return;e.preventDefault();GM.z=Math.max(.35,Math.min(2,GM.z*(e.deltaY>0?.9:1.1)));resize()},{passive:false})}
function gmOverlay(tm){g.save();g.translate(-camX,-camY);const d=GM.data,N=d.N;const x0=Math.max(0,Math.floor(camX/T)),x1=Math.min(N,Math.ceil((camX+W)/T)),y0=Math.max(0,Math.floor(camY/T)),y1=Math.min(N,Math.ceil((camY+H)/T));
 g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();for(let x=x0;x<=x1;x++){g.moveTo(x*T,y0*T);g.lineTo(x*T,y1*T)}for(let y=y0;y<=y1;y++){g.moveTo(x0*T,y*T);g.lineTo(x1*T,y*T)}g.stroke();
 g.strokeStyle='#d9a441';g.lineWidth=3;g.strokeRect(0,0,N*T,N*T);
 for(const o of d.o){const x=(o.x+.5)*T,y=(o.y+.5)*T;if(o.k==='spawn'){g.strokeStyle='#7dff9a';g.lineWidth=3;g.beginPath();g.arc(x,y,18,0,7);g.moveTo(x-24,y);g.lineTo(x+24,y);g.moveTo(x,y-24);g.lineTo(x,y+24);g.stroke();tag(x,y-30,'Start','#7dff9a')}
  else if(o.k==='mob'){const m=MT[o.t|0]||MT[0];g.fillStyle=m.col+'aa';g.beginPath();g.arc(x,y,o.boss?20:14,0,7);g.fill();g.strokeStyle=o.boss?'#ff5a3a':'#000';g.lineWidth=2;g.stroke();tag(x,y-24,(o.boss?o.n+' ':m.n+' ')+'nv '+o.lv,o.boss?'#ff8a1e':'#f3ead8')}
  else if(o.k==='chest'){g.fillStyle='#6b4a2a';g.fillRect(x-12,y-8,24,16);g.fillStyle='#d9a441';g.fillRect(x-12,y-2,24,3)}
  else if(o.k==='npc'&&o.t)tag(x,y-78,'"'+o.t.slice(0,24)+(o.t.length>24?'…':'')+'"','#cfc3a8',null,'600 11px "Alegreya Sans",sans-serif')}
 if(gmDrag&&gmDrag.rect){const r=gmDrag;g.fillStyle='rgba(217,164,65,.25)';g.strokeStyle='#ffd66a';g.lineWidth=2;const ax=Math.min(r.x0,r.x1)*T,ay=Math.min(r.y0,r.y1)*T,w=(Math.abs(r.x1-r.x0)+1)*T,h=(Math.abs(r.y1-r.y0)+1)*T;g.fillRect(ax,ay,w,h);g.strokeRect(ax,ay,w,h)}
 g.restore()}
async function gmSave(){if(!db||!uid){msg('Kräver inloggning');return}const d=GM.data;if(!d.o.some(o=>o.k==='spawn')){msg('Kartan behöver en startpunkt');return}if(!d.o.some(o=>o.k==='exit'))msg('Tips: lägg en portal hem så spelare kommer tillbaka');
 const id=d.id||('m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5));const doc={n:clean(d.n).slice(0,32)||'Namnlös',d:clean(d.d).slice(0,160),N:d.N,t:b64e(d.M),h:b64e(d.TH),o:d.o.slice(0,400),lv:Math.max(1,Math.min(70,d.lv|0)),fog:Math.max(0,Math.min(.97,num(d.fog,.5))),pvp:!!d.pvp,pub:!!d.pub,th:d.th|0,by:uid,bn:hero.name,upd:Date.now()};
 try{await db.collection('maps').doc(id).set(doc);d.id=id;GM.dirty=0;msg('Kartan sparades'+(d.pub?' och är publicerad':' som utkast'))}catch(e){msg(e&&e.code==='permission_denied'?'Du har inte GM-behörighet':'Det gick inte att spara')}}
function gmFromDoc(id,x){const N=[32,48,64,96].includes(x.N)?x.N:48;return{id,n:clean(x.n).slice(0,32)||'Namnlös',d:clean(x.d).slice(0,160),N,M:b64d(x.t,N*N).map(v=>v>3?0:v),TH:b64d(x.h,N*N).map(v=>v>=GTH.length?0:v),o:Array.isArray(x.o)?x.o.slice(0,400).filter(o=>o&&typeof o==='object'&&Number.isInteger(o.x)&&Number.isInteger(o.y)&&o.x>=0&&o.y>=0&&o.x<N&&o.y<N):[],lv:Math.max(1,Math.min(70,num(x.lv,10)|0)),fog:num(x.fog,.5),pvp:!!x.pvp,pub:!!x.pub,th:Math.max(0,Math.min(GTH.length-1,x.th|0)),bn:clean(x.bn).slice(0,16)}}
let mapList=null,mapBusy=0;
async function loadMaps(all){if(!db){mapList=[];return}try{const s=await db.collection('maps').limit(200).get();mapList=s.docs.map(x=>({id:x.id,...(x.data()||{})})).filter(x=>all||x.pub).sort((a,b)=>num(b.upd)-num(a.upd))}catch(e){mapList=[]}}
async function playMap(id,test){let d;if(test)d=GM.data;else{const x=mapList&&mapList.find(m=>m.id===id);if(!x)return;d=gmFromDoc(id,x)}const zid='gm:'+(test?'test-'+myLab:id);ZONES[zid]=gmToZone(d,zid);ZN[zid]=d.n;
 if(test){GM.test=true;GM.on=false;$('#gm').hidden=true;document.body.classList.add('playing');$('#testEnd').hidden=false}travel(zid);msg(d.n+(d.pvp?' · PvP':''))}
function testEnd(){$('#testEnd').hidden=true;GM.test=false;GM.on=true;$('#gm').hidden=false;document.body.classList.remove('playing');gmRebuild();mobs=[];poolClear('shots',shots);poolClear('fx',fx);poolClear('pt',PT)}
PANELS.gmp=T2=>{T2.textContent='Kartportalen';pnlB.append(Pp('Världar som Game Masters har byggt. Gå in, utforska och kom tillbaka genom portalen hem.',''));
 if(canGM)pnlB.append(el('div',{className:'row'},Bt('Öppna kartbyggaren',()=>gmOpen(),'gold')));
 if(mapList===null){pnlB.append(Pp('Hämtar kartor…'));loadMaps(false).then(()=>{if(pnlK==='gmp')renderPnl()});return}
 if(!mapList.length){pnlB.append(Pp('Inga publicerade kartor ännu.'));return}
 pnlB.append(el('div',{className:'list'},...mapList.map(m=>LI(clean(m.n).slice(0,32)||'Namnlös',(clean(m.d).slice(0,80)||'')+' · nivå '+(m.lv|0)+(m.pvp?' · PvP':'')+(m.bn?' · av '+clean(m.bn).slice(0,16):''),null,Bt('Gå in',()=>playMap(m.id),'gold')))));
 pnlB.append(el('div',{className:'row'},Bt('Uppdatera',()=>{mapList=null;renderPnl()})))};
PANELS.gmset=T2=>{T2.textContent='Kartans inställningar';const d=GM.data;if(!d){pnlB.append(Pp('Öppna kartbyggaren först.',''));return}const inp=(lab,v,max,on)=>{const i=el('input',{value:v,maxLength:max});i.addEventListener('change',()=>on(i.value));return el('label',null,lab,i)};
 pnlB.append(inp('Namn',d.n,32,v=>{d.n=clean(v).slice(0,32)||'Namnlös';GM.dirty=1;gmRebuild()}),inp('Beskrivning',d.d,160,v=>d.d=clean(v).slice(0,160)),inp('Monsternivå (1–70)',String(d.lv),2,v=>{d.lv=Math.max(1,Math.min(70,parseInt(v)||10));for(const o of d.o)if(o.k==='mob'||o.k==='chest')o.lv=d.lv}));
 pnlB.append(H3('Ljus'),el('div',{className:'tabs'},...[[.15,'Ljust'],[.5,'Skymning'],[.8,'Mörkt'],[.95,'Becksvart']].map(([v,n])=>el('button',{type:'button',textContent:n,ariaPressed:String(Math.abs(d.fog-v)<.01),on:()=>{d.fog=v;GM.dirty=1;gmRebuild();renderPnl()}}))));
 pnlB.append(H3('Regler'),el('div',{className:'tabs'},el('button',{type:'button',textContent:'PvP på',ariaPressed:String(!!d.pvp),on:()=>{d.pvp=true;GM.dirty=1;renderPnl()}}),el('button',{type:'button',textContent:'PvP av',ariaPressed:String(!d.pvp),on:()=>{d.pvp=false;GM.dirty=1;renderPnl()}})));
 pnlB.append(H3('Synlighet'),el('div',{className:'tabs'},el('button',{type:'button',textContent:'Publicerad',ariaPressed:String(!!d.pub),on:()=>{d.pub=true;GM.dirty=1;gmRebuild();renderPnl()}}),el('button',{type:'button',textContent:'Utkast',ariaPressed:String(!d.pub),on:()=>{d.pub=false;GM.dirty=1;gmRebuild();renderPnl()}})));
 pnlB.append(H3('Ny karta'),el('div',{className:'row'},...[32,48,64,96].map(n=>Bt(n+'×'+n,()=>{GM.data=gmNew(n);GM.undo=[];GM.cx=GM.cy=n*T/2;gmRebuild();closePnl()}))));
 pnlB.append(Pp('Ge någon GM-behörighet genom att dela spelet med hen som Redigerare. Ägaren och alla Redigerare kan bygga och publicera kartor.','small','margin-top:12px'))};
PANELS.gmobj=T2=>{const o=GM.sel;if(!o){closePnl();return}T2.textContent=o.k==='npc'?'Invånare':o.k==='label'?'Skylt':'Boss';const inp=(lab,k,max)=>{const i=el('input',{value:o[k]||'',maxLength:max});i.addEventListener('input',()=>{o[k]=clean(i.value).slice(0,max);GM.dirty=1});return el('label',{style:'margin-top:8px'},lab,i)};
 if(o.k==='npc')pnlB.append(inp('Namn','n',20),inp('Vad säger hen?','t',120));else if(o.k==='label')pnlB.append(inp('Text','n',30));else pnlB.append(inp('Bossens namn','n',24),inp('Nivå','lv',2));
 pnlB.append(el('div',{className:'row'},Bt('Klar',()=>{if(o.lv!=null)o.lv=Math.max(1,Math.min(70,parseInt(o.lv)||GM.data.lv));GM.sel=null;closePnl();gmRebuild()},'gold')))};
PANELS.gmclose=T2=>{T2.textContent='Osparade ändringar';pnlB.append(Pp('Kartan har ändringar som inte är sparade.',''),el('div',{className:'row'},Bt('Spara och stäng',async()=>{await gmSave();if(!GM.dirty){closePnl();gmClose()}},'gold'),Bt('Stäng ändå',()=>{closePnl();GM.dirty=0;gmClose()},'red'),Bt('Fortsätt bygga',()=>closePnl())))};
PANELS.gmmaps=T2=>{T2.textContent='Mina kartor';if(mapList===null||!mapList.all){pnlB.append(Pp('Hämtar…'));loadMaps(true).then(()=>{if(mapList)mapList.all=1;if(pnlK==='gmmaps')renderPnl()});return}
 if(!mapList.length){pnlB.append(Pp('Inga sparade kartor ännu.'));return}
 pnlB.append(el('div',{className:'list'},...mapList.map(m=>LI(clean(m.n).slice(0,32)||'Namnlös',(m.pub?'Publicerad':'Utkast')+' · '+(m.N|0)+'×'+(m.N|0)+(m.bn?' · '+clean(m.bn).slice(0,16):''),null,Bt('Öppna',()=>{GM.data=gmFromDoc(m.id,m);GM.undo=[];GM.cx=GM.cy=GM.data.N*T/2;gmRebuild();closePnl()}),Bt(GM.delAsk===m.id?'Säker? Radera':'Radera',async()=>{if(GM.delAsk!==m.id){GM.delAsk=m.id;renderPnl();return}GM.delAsk=null;try{await db.collection('maps').doc(m.id).delete();mapList=null;renderPnl()}catch(e){msg('Kunde inte radera')}},'red')))))};
function gmBind(){gmPointer();
 $('#gmClose').addEventListener('click',()=>{if(GM.dirty){openPnl('gmclose');return}gmClose()});
 $('#gmUndo').addEventListener('click',()=>{const u=GM.undo.pop();if(!u)return;Object.assign(GM.data,{M:u.M,TH:u.TH,o:u.o});gmRebuild()});
 $('#gmSet').addEventListener('click',()=>openPnl('gmset'));$('#gmMaps').addEventListener('click',()=>{mapList=null;openPnl('gmmaps')});
 $('#gmTest').addEventListener('click',()=>{if(!GM.data.o.some(o=>o.k==='spawn')){msg('Lägg ut en startpunkt först');return}playMap(null,true)});
 $('#gmSave').addEventListener('click',gmSave);$('#testEnd').addEventListener('click',testEnd);
 $('#gmZin').addEventListener('click',()=>{GM.z=Math.min(2,GM.z*1.2);resize()});$('#gmZout').addEventListener('click',()=>{GM.z=Math.max(.35,GM.z/1.2);resize()});
 $('#bGm').addEventListener('click',gmOpen)}
gmBind();[0,1,2,3,4].forEach(bindAb);
cv.addEventListener('pointermove',e=>{mouseW={cx:e.clientX,cy:e.clientY}});
function aimMouse(i){const ab=abList()[i];if(!ab)return;if(!isAim(ab)){useAb(i);return}let t=aimHome(ab);if(mouseW){const w=gmWorld(mouseW.cx,mouseW.cy);t=clampAim(ab,w.x,w.y)}useAb(i,t)}
function lockLandscape(){if(!matchMedia('(pointer:coarse)').matches)return;try{const de=document.documentElement;const p=de.requestFullscreen?de.requestFullscreen({navigationUI:'hide'}):null;if(p&&p.then)p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(e){}}

/* ---------- hunter pets: wolf & bear ---------- */
function drawPetAnimal(k,x,y,tm,dir,mv,face){const bear=k==='bjorn',sc=bear?1.25:1,ph=tm*(mv?11:2),bob=mv?Math.abs(Math.sin(ph))*2:Math.sin(tm*2)*.6;
 /* 18 vinklar (Robin 2026-12-15): blicken kvantiseras till 18 steg a 20 grader,
    delarna projiceras (framfor/sidled/hojd, markkompression .45) och djupsorteras
    som monsterfamiljerna — bortre ben/ora bakom kroppen, nara framfor.
    Ogon bara mot betraktaren, ett oga i profil, inget bakifran. */
 const step=Math.PI/9,f=Math.round((face==null?(dir>=0?0:Math.PI):face)/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 g.save();g.translate(x,y);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,2,20*sc,6*sc,0,0,7);g.fill();g.scale(sc,sc);g.translate(0,-bob);
 const fur=bear?'#6b4528':'#8a8f98',dark=bear?'#4a2e18':'#5d626b',light=bear?'#8a6040':'#c9ccd2';
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(p[0],p[1],rx,ry,0,0,7);g.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=wd;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const tri=(a,b,c2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c2[0],c2[1]);g.closePath();g.fill()};
 for(const [lon,lat,off] of [[10,-4.5,0],[10,4.5,Math.PI],[-10,-4.5,Math.PI],[-10,4.5,0]])
  part(D(lon,lat),()=>{const sw=mv?Math.sin(ph+off)*4:0,lf=mv?Math.max(0,Math.cos(ph+off))*2.5:0;
   seg(P(lon,lat,11),P(lon+sw,lat,lf),bear?6.5:4.6,D(lon,lat)<0?dark:fur);
   ell(P(lon+sw+1.5,lat,lf+.8),2.6,1.4,D(lon,lat)<0?dark:fur)});
 part(D(-16,0),()=>{ /* svans */
  if(!bear){const wag=Math.sin(tm*6)*2.5;
   seg(P(-14,0,17),P(-23,wag,21),4.6,fur);seg(P(-23,wag,21),P(-25,wag*1.2,28),3.4,fur);
   circ(P(-25,wag*1.2,28),2.2,light)}
  else circ(P(-17,0,20),4,dark)});
 part(0,()=>{ /* kropp: kapsel brost-hoft + buk */
  seg(P(-11,0,19),P(11,0,19),bear?19:15.5,fur);
  seg(P(-8,0,14.5),P(9,0,14.5),bear?9:7,light);
  if(bear)ell(P(-2,0,27),9,4.5,dark);
  else circ(P(12,0,20),7.5,fur)});
 const hx=bear?16:16,hh=bear?25:24,hr=bear?9:7.5;
 for(const sd of [-1,1])part(D(hx,sd*4),()=>{ /* oron: bortre bakom huvudet */
  if(bear)circ(P(hx-3,sd*5,hh+7),3.5,dark);
  else{tri(P(hx-4,sd*3.5,hh+4),P(hx-2,sd*4.5,hh+13),P(hx+2,sd*3,hh+4),fur);
   if(D(hx,sd*4)>0)tri(P(hx-2.4,sd*3.6,hh+5.5),P(hx-1.8,sd*4.2,hh+10),P(hx+.6,sd*3.2,hh+5.5),'#e8b0b0')}});
 part(D(hx,0)+.1,()=>{ /* huvud + nos */
  circ(P(hx,0,hh),hr,fur);
  if(bear){ell(P(hx+7,0,hh-3),5,4,light);circ(P(hx+11,0,hh-2),2,'#1a0e08')}
  else{tri(P(hx+2,0,hh+2),P(hx+15,0,hh-3),P(hx+3,0,hh-6),fur);
   tri(P(hx+3,0,hh-2),P(hx+14,0,hh-4),P(hx+4,0,hh-6.5),light);
   circ(P(hx+14.5,0,hh-2.5),1.8,'#111')}
  if(sf>-.25)for(const sd of [-1,1]){const e=P(hx+3.5,sd*3.4,hh+2);
   if(sd*cf>-.35){g.fillStyle='#ffd34d';g.shadowColor='#ffd34d';g.shadowBlur=4;
    g.beginPath();g.arc(e[0],e[1],1.6,0,7);g.fill();g.shadowBlur=0}}});
 parts.sort((a,b)=>a[0]-b[0]);for(const [,fn] of parts)fn();
 g.restore()}
/* ---------- tracking (hunter: ore+herbs, druid: herbs) ---------- */
function tracks(n){if(!hero)return false;if(hero.cls==='jagare')return true;if(hero.cls==='druid')return !n.ore;return false}
function trackMini(dot){if(!hero||(hero.cls!=='jagare'&&hero.cls!=='druid'))return;const now=performance.now();for(const n of Z.nodes){if(now<n.cd||!tracks(n))continue;dot(n.x,n.y,n.ore?'#cfd6e6':'#7dff4a',3.5)}}
function trackArrows(){if(!hero||(hero.cls!=='jagare'&&hero.cls!=='druid')||GM.on)return;const now=performance.now();let list=[];for(const n of Z.nodes){if(now<n.cd||!tracks(n))continue;const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<1500)list.push([d,n])}
 list.sort((a,b)=>a[0]-b[0]);list=list.slice(0,4);const used=[];
 for(const [d,n] of list){const sx=n.x-camX,sy=n.y-camY;if(sx>20&&sx<W-20&&sy>20&&sy<H-20){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5+Math.sin(now/250)*.2;g.drawImage(spr(n.ore?'#9fb0d0':'#5aff3a'),sx-26,sy-36,52,52);g.restore();continue}
  const px=P.x-camX,py=P.y-camY-18,a=Math.atan2(sy-py,sx-px);if(used.some(u=>Math.abs(Math.atan2(Math.sin(u-a),Math.cos(u-a)))<.6))continue;used.push(a);const ax=px+Math.cos(a)*78,ay=py+Math.sin(a)*56;g.save();g.translate(ax,ay);g.rotate(a);g.globalAlpha=.85;g.fillStyle=n.ore?'#cfd6e6':'#7dff4a';g.strokeStyle='#000';g.lineWidth=2;
  g.beginPath();g.moveTo(14,0);g.lineTo(-8,-9);g.lineTo(-4,0);g.lineTo(-8,9);g.closePath();g.stroke();g.fill();g.rotate(-a);g.font='700 11px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;const t2=(n.ore?'Malm':'Ört')+' '+Math.round(d/T)+' m';g.strokeText(t2,0,22);g.fillText(t2,0,22);g.restore()}}
/* ---------- collapsible event box ---------- */
(()=>{const b=document.querySelector('.evt');if(!b)return;const t=el('button',{type:'button',className:'evtog',ariaLabel:'Minimera uppdragsrutan',textContent:'‹'});b.prepend(t);const ap=()=>{b.classList.toggle('min',!!SETG.evMin);t.textContent=SETG.evMin?'›':'‹';t.setAttribute('aria-label',SETG.evMin?'Visa uppdragsrutan':'Minimera uppdragsrutan')};t.addEventListener('click',()=>{SETG.evMin=SETG.evMin?0:1;saveSet();ap()});ap()})();

/* ---------- enterable houses in Kronstad ---------- */
PAL.hus={f:['#6a4a30','#66462e','#6e4e32','#62442c'],w:['#4a3a2e','#463729','#4e3d30','#43352a'],top:'#6e5642',face:'#24170f',fog:.04};
const HIN=[{st:['ah','Auktionsförrättaren'],f:[['counter',5,5,4],['crate',3,9],['crate',4,9],['crate',15,9],['rug',8,8,4],['shelf',3,4,2],['shelf',15,4,2],['chand',10,7]]},
 {st:['smith','Smeden'],f:[['forge',4,4,2],['anvil',8,6],['barrel',15,4],['barrel',15,5],['rack',12,4,2],['crate',4,10]]},
 {st:['alch','Alkemisten'],f:[['cauldron',8,6],['shelf',4,4,3],['shelf',12,4,3],['table',14,8,2],['herbs',4,10]]},
 {st:['vendor','Handlaren'],f:[['counter',6,6,5],['shelf',4,4,3],['shelf',12,4,3],['barrel',4,10],['barrel',15,10],['crate',15,9],['sack',5,10]]},
 {st:['bank','Bankiren'],f:[['counter',6,6,5],['vault',13,4,2],['chest',4,4],['chest',5,4],['rug',8,9,4],['chand',10,8]]},
 {home:1,npc:['Elsa','Välkommen in, värm dig vid elden.'],f:[['bed',4,4],['table',9,7,2],['fire',13,4,2],['rug',9,9,3],['shelf',6,4,2]]},
 {home:1,npc:['Väverskan Lina','Jag väver mantlar åt hela Kronstad.'],f:[['loom',5,5,2],['bed',14,4],['table',9,8,2],['rug',8,10,4],['sack',4,10]]},
 {st:['juvel','Juveleraren'],f:[['display',5,6,2],['display',12,6,2],['counter',8,5,4],['chand',10,8]]},
 {home:1,npc:['Fiskaren Olle','Gäddorna nappar bäst i skymningen.'],f:[['bed',4,4],['barrel',15,4],['net',8,4,3],['table',10,8,2],['fire',13,9,2]]},
 {st:['barber','Barberaren'],f:[['mirror',6,4,2],['mirror',11,4,2],['chair',7,6],['chair',12,6],['shelf',4,9,2]]},
 {st:['kock','Kocken'],f:[['counter',4,5,5],['fire',13,4,2],['table',5,8,2],['table',10,8,2],['table',14,9,2],['barrel',3,7],['barrel',3,8],['chair',4,8],['chair',7,8],['chair',9,8],['chair',12,8]],pat:[['Bryggaren Sven','Skål för Kronstad!'],['Trubaduren Ylva','En visa om Jättedraken, någon?']]}];
function genInterior(i){i=Math.max(0,Math.min(HOUSES.length-1,i|0));const H0=HOUSES[i],D=HIN[i]||HIN[5],N=20,M=new Uint8Array(N*N).fill(1),V=new Uint8Array(N*N),R=rng(1000+i);for(let k=0;k<N*N;k++)V[k]=R()*4|0;
 for(let y=4;y<=11;y++)for(let x=3;x<=16;x++)M[y*N+x]=0;M[12*N+9]=0;M[12*N+10]=0;
 const Zi={z:'hus:'+i,N,M,V,pal:PAL.hus,inside:1,torches:[],portals:[],nodes:[],st:[],labels:[],npcs:[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:10,safe:null,fb:new Set(),furn:[],wl:new Map(),sx:10*T,sy:10.2*T,doors:[]};
 const ox=(H0[0]+Math.floor(H0[2]/2)+.5)*T,oy=(H0[1]+H0[3])*T+10;Zi.doors.push({x:10*T,y:12.4*T,to:'stad',ox,oy:oy+T*.9,l:'Gå ut',out:1});
 for(const x of [5,14])Zi.torches.push({x:(x+.5)*T,y:4*T-2});Zi.torches.push({x:3*T+4,y:8*T},{x:17*T-4,y:8*T});
 for(const f of D.f){const [k,x,y,w]=f,ww=w||1;Zi.furn.push({k,x,y,w:ww});if(!['rug','chand','chair','herbs','net','sack'].includes(k))for(let j=0;j<ww;j++)Zi.fb.add(y*N+x+j)}
 if(D.st){const cnt=Zi.furn.find(f=>f.k==='counter');const sx=cnt?cnt.x+cnt.w/2:10,sy=cnt?Math.max(4.5,cnt.y-.4):6.5;Zi.st.push({k:D.st[0],...P2b(sx,sy),n:D.st[1]})}
 if(D.npc){const n=mkNpc([D.npc[0],'folk','bask',9.5,6.5,1.2]);n.lines=[D.npc[1]];Zi.npcs.push(n)}
 for(const [nm,l] of D.pat||[]){const n=mkNpc([nm,'folk','bask',6+Zi.npcs.length*5,9.5,.6]);n.lines=[l];Zi.npcs.push(n)}
 ZN[Zi.z]=H0[4];
 const mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d');c.fillStyle='#1a120c';c.fillRect(0,0,N,N);c.fillStyle='#8a6a48';c.fillRect(3,4,14,8);c.fillRect(9,12,2,1);c.fillStyle='#4a3424';for(const k of Zi.fb)c.fillRect(k%N,k/N|0,1,1);Zi.mm=mm;return Zi}
const P2b=(x,y)=>({x:x*T,y:y*T});
function useDoor(d){if(portalCd>0)return;if(d.out)travel('stad',{x:d.ox,y:d.oy});else{travel(d.to);P.face=-Math.PI/2}resize();snd('coin')}
function doorTick(){if(!Z.doors||portalCd>0||P.leap)return;for(const d of Z.doors){const dx=P.x-d.x,dy=P.y-d.y;if(Math.abs(dx)<20&&Math.abs(dy)<16){if(d.out?Math.sin(P.face)>.3:Math.sin(P.face)<-.3){useDoor(d);return}}}}
const nearVendor=()=>!!(Z&&Z.st&&Z.st.some(s=>s.k==='vendor'&&Math.hypot(s.x-P.x,s.y-P.y)<260));
function drawDoorOut(d,tm){const x=d.x,y=(HOUSES[d.i][1]+HOUSES[d.i][3])*T;g.save();g.fillStyle='#1a0f08';g.fillRect(x-17,y-34,34,34);g.fillStyle='#5a3a22';g.fillRect(x-14,y-31,28,31);g.strokeStyle='#3a2414';g.lineWidth=2;for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(x+k*9,y-31);g.lineTo(x+k*9,y);g.stroke()}
 g.fillStyle='#c9a26a';g.beginPath();g.arc(x+8,y-14,2.2,0,7);g.fill();g.fillStyle='#8a6a44';g.fillRect(x-20,y-38,40,5);
 g.globalCompositeOperation='lighter';g.globalAlpha=.35+Math.sin(tm*2+d.i)*.08;g.drawImage(spr('#ffb84a'),x-34,y-30,68,50);g.restore()}
function drawFurn(f,tm){const x=f.x*T,y=f.y*T,w=f.w*T;g.save();const sh=()=>{g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+2,y+T-6,w-4,8)};
 switch(f.k){
 case'counter':sh();g.fillStyle='#4a2e1a';g.fillRect(x,y+8,w,T-8);g.fillStyle='#7a5032';g.fillRect(x-2,y,w+4,12);g.fillStyle='#9a6a42';g.fillRect(x-2,y,w+4,3);g.fillStyle='#d9a441';g.fillRect(x+8,y+2,8,6);break;
 case'shelf':g.fillStyle='#3a2414';g.fillRect(x+2,y-30,w-4,T+24);g.fillStyle='#5a3a22';for(let k=0;k<4;k++)g.fillRect(x+2,y-28+k*18,w-4,3);const cols=['#8a2a2a','#2a5a8a','#3a7a3a','#c9a26a','#6a3a8a'];for(let k=0;k<3;k++)for(let j=0;j<(w/8|0)-1;j++){g.fillStyle=cols[(j*7+k*3+f.x)%5];g.fillRect(x+6+j*8,y-24+k*18,6,13)}break;
 case'barrel':sh();g.fillStyle='#6a4426';g.beginPath();g.ellipse(x+T/2,y+T/2+4,16,20,0,0,7);g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=3;g.beginPath();g.moveTo(x+8,y+14);g.lineTo(x+T-8,y+14);g.moveTo(x+8,y+34);g.lineTo(x+T-8,y+34);g.stroke();g.fillStyle='#8a5a32';g.beginPath();g.ellipse(x+T/2,y+6,13,5,0,0,7);g.fill();break;
 case'crate':sh();g.fillStyle='#7a5a36';g.fillRect(x+6,y+8,T-12,T-12);g.strokeStyle='#4a3420';g.lineWidth=3;g.strokeRect(x+6,y+8,T-12,T-12);g.beginPath();g.moveTo(x+6,y+8);g.lineTo(x+T-6,y+T-4);g.stroke();break;
 case'sack':g.fillStyle='#b89a6a';g.beginPath();g.ellipse(x+T/2,y+T/2+8,14,13,0,0,7);g.fill();g.fillStyle='#8a6a40';g.fillRect(x+T/2-4,y+14,8,6);break;
 case'table':sh();g.fillStyle='#3a2414';g.fillRect(x+6,y+20,6,T-20);g.fillRect(x+w-12,y+20,6,T-20);g.fillStyle='#7a5032';g.fillRect(x+2,y+6,w-4,18);g.fillStyle='#9a6a42';g.fillRect(x+2,y+6,w-4,3);g.fillStyle='#d8c8a8';g.beginPath();g.arc(x+w/2-10,y+13,5,0,7);g.fill();g.fillStyle='#c9a26a';g.fillRect(x+w/2+6,y+8,6,9);break;
 case'chair':g.fillStyle='#5a3a22';g.fillRect(x+16,y+18,16,14);g.fillRect(x+16,y+4,16,6);g.fillRect(x+16,y+4,3,28);g.fillRect(x+29,y+4,3,28);break;
 case'bed':sh();g.fillStyle='#4a2e1a';g.fillRect(x+2,y-10,T-4,T+6);g.fillStyle='#e8e0d0';g.fillRect(x+6,y-6,T-12,12);g.fillStyle='#8a2a3a';g.fillRect(x+6,y+8,T-12,T-16);break;
 case'rug':g.globalAlpha=.85;g.fillStyle='#6a1e22';g.fillRect(x,y,w,T*1.6);g.strokeStyle='#d9a441';g.lineWidth=2;g.strokeRect(x+5,y+5,w-10,T*1.6-10);g.strokeStyle='#d9a44188';g.beginPath();g.ellipse(x+w/2,y+T*.8,w*.25,T*.4,0,0,7);g.stroke();break;
 case'chand':g.globalCompositeOperation='lighter';g.globalAlpha=.4;g.drawImage(spr('#ffc86a'),x-80,y-60,160,120);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.strokeStyle='#5a4a30';g.lineWidth=2;g.beginPath();g.ellipse(x,y-40,18,6,0,0,7);g.stroke();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.fillStyle='#ffd88a';g.beginPath();g.arc(x+Math.cos(a)*18,y-44+Math.sin(a)*6+Math.sin(tm*8+k)*.8,2.5,0,7);g.fill()}break;
 case'fire':g.fillStyle='#4a4048';g.fillRect(x,y-26,w,T+20);g.fillStyle='#1a1214';g.fillRect(x+10,y-4,w-20,T-10);for(let k=0;k<3;k++){g.fillStyle=['#ff6a1e','#ffb84a','#ffe08a'][k];g.beginPath();const fx2=x+w/2+(k-1)*6,fh=18-k*4+Math.sin(tm*9+k)*4;g.moveTo(fx2-8+k*2,y+T-12);g.quadraticCurveTo(fx2,y+T-12-fh*2,fx2+8-k*2,y+T-12);g.fill()}g.globalCompositeOperation='lighter';g.globalAlpha=.5;g.drawImage(spr('#ff8a2a'),x+w/2-70,y-30,140,120);break;
 case'forge':g.fillStyle='#3a3238';g.fillRect(x,y-20,w,T+14);g.fillStyle='#1a1014';g.fillRect(x+8,y,w-16,T-16);const gl=.6+Math.sin(tm*5)*.2;g.fillStyle='rgba(255,'+(110+Math.sin(tm*7)*30|0)+',30,'+gl+')';g.fillRect(x+12,y+10,w-24,T-28);g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(spr('#ff6a1e'),x+w/2-80,y-30,160,120);if(Math.random()<.25)emit(x+w/2,y+8,1,{e:'fire',sp:50,life:.6,size:3,up:60});break;
 case'anvil':sh();g.fillStyle='#4a4a52';g.fillRect(x+16,y+20,16,16);g.fillStyle='#6a6a74';g.beginPath();g.moveTo(x+4,y+10);g.lineTo(x+40,y+10);g.lineTo(x+34,y+20);g.lineTo(x+14,y+20);g.fill();g.fillStyle='#9a9aa4';g.fillRect(x+4,y+10,36,2);break;
 case'rack':for(let k=0;k<f.w*2;k++){g.strokeStyle='#b8bcc4';g.lineWidth=3;g.beginPath();g.moveTo(x+10+k*20,y-14);g.lineTo(x+10+k*20,y+T-6);g.stroke();g.fillStyle='#5a3a22';g.fillRect(x+6+k*20,y+12,8,4)}g.fillStyle='#3a2414';g.fillRect(x,y+T-8,w,6);break;
 case'cauldron':sh();g.fillStyle='#2a2a30';g.beginPath();g.ellipse(x+T/2,y+T/2+6,22,16,0,0,7);g.fill();g.fillStyle='#5aff7a';g.globalAlpha=.8;g.beginPath();g.ellipse(x+T/2,y+T/2-2,17,6,0,0,7);g.fill();if(Math.random()<.2)emit(x+T/2+(Math.random()-.5)*20,y+T/2-4,1,{col:'#7dff9a',sp:10,life:1,size:4,up:30});g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.drawImage(spr('#5aff7a'),x-40,y-50,130,120);break;
 case'herbs':for(let k=0;k<4;k++){g.strokeStyle=['#6ad04a','#9be07a','#c8e88a','#4a9a3a'][k];g.lineWidth=2;g.beginPath();g.moveTo(x+10+k*8,y+T);g.lineTo(x+8+k*8,y+T-18);g.stroke()}break;
 case'vault':g.fillStyle='#3a3a44';g.fillRect(x,y-24,w,T+18);g.fillStyle='#5a5a66';g.beginPath();g.arc(x+w/2,y+4,24,0,7);g.fill();g.strokeStyle='#c9a26a';g.lineWidth=3;g.beginPath();g.arc(x+w/2,y+4,16,0,7);g.stroke();for(let k=0;k<4;k++){const a=k*Math.PI/2+tm*.2;g.beginPath();g.moveTo(x+w/2,y+4);g.lineTo(x+w/2+Math.cos(a)*14,y+4+Math.sin(a)*14);g.stroke()}break;
 case'chest':sh();g.fillStyle='#6b4a2a';g.fillRect(x+6,y+12,T-12,T-18);g.fillStyle='#d9a441';g.fillRect(x+6,y+20,T-12,4);g.fillRect(x+T/2-3,y+16,6,10);break;
 case'display':sh();g.fillStyle='#3a2414';g.fillRect(x,y+10,w,T-10);g.fillStyle='rgba(200,230,255,.25)';g.fillRect(x+2,y-6,w-4,18);g.strokeStyle='#c9a26a';g.strokeRect(x+2,y-6,w-4,18);const gc=['#ff4a6a','#4ab0ff','#6aff8a','#ffd84a'];for(let k=0;k<4;k++){g.fillStyle=gc[k];g.beginPath();g.arc(x+12+k*(w-24)/3,y+4,3.5,0,7);g.fill()}g.globalCompositeOperation='lighter';g.globalAlpha=.3+Math.sin(tm*3+f.x)*.15;g.drawImage(spr('#c8e8ff'),x-10,y-30,w+20,60);break;
 case'mirror':g.fillStyle='#5a3a22';g.fillRect(x+10,y-30,w-20,T+6);g.fillStyle='#a8c8e0';g.fillRect(x+16,y-24,w-32,T-6);g.fillStyle='#ffffff44';g.fillRect(x+20,y-20,8,T-16);break;
 case'loom':g.fillStyle='#5a3a22';g.fillRect(x+4,y-20,6,T+16);g.fillRect(x+w-10,y-20,6,T+16);g.fillRect(x+4,y-20,w-8,5);g.strokeStyle='#d9c8a8';g.lineWidth=1;for(let k=0;k<10;k++){g.beginPath();g.moveTo(x+12+k*(w-24)/9,y-14);g.lineTo(x+12+k*(w-24)/9,y+T-6);g.stroke()}g.fillStyle='#8a2a3a';g.fillRect(x+12,y+6,w-24,14);break;
 case'net':g.strokeStyle='#c9b48a88';g.lineWidth=1;for(let k=0;k<8;k++){g.beginPath();g.moveTo(x+k*w/7,y-20);g.lineTo(x+k*w/7+10,y+10);g.stroke();g.beginPath();g.moveTo(x,y-20+k*4);g.lineTo(x+w,y-16+k*4);g.stroke()}break}
 g.restore()}

/* ---------- spell talent trees: 1 point per level ---------- */
let ABX=1;
const ELN={fire:'Glödande',frost:'Isande',arcane:'Arkan',holy:'Helig',shadow:'Skugg',fel:'Fel',nature:'Vild',blood:'Blodig',poison:'Giftig',phys:'Brutal',earth:'Jordskakande'};
const pc=(v)=>Math.round(v*100)+' %';
function skNodes(ab,i){const e=(ICON[ab.n]||['phys'])[0],K=ELN[e]||'Brutal',N=[];const add=(id,n,d,max,ap)=>N.push({id:ab.n+'|'+id,n,d,max,ap});
 if(i===0){add('dmg',K+' kraft','+10 % skada per poäng',5,(a,r)=>{a.dmx=1+.1*r});add('mp','Effektiv','−10 % manakostnad per poäng',3,(a,r)=>{a.mp=Math.round(a.mp*(1-.1*r))});add('cd','Snabbhet','−8 % nedkylning per poäng',3,(a,r)=>{a.cd=+(a.cd*(1-.08*r)).toFixed(2)});return N}
 const dm=(a,r,v)=>{if(a.m!=null)a.m=+(a.m*(1+v*r)).toFixed(3)},cd=(a,r,v)=>{a.cd=+(a.cd*(1-v*r)).toFixed(2)},mp=(a,r,v)=>{a.mp=Math.round(a.mp*(1-v*r))};
 switch(ab.t){
 case'ring':add('dmg',K+' kraft',ab.m<1?'Gör mycket mer skada · +50 % per poäng':'+25 % skada per poäng',3,(a,r)=>dm(a,r,a.m<1?.5:.25));add('r','Vidare','+12 % radie per poäng',3,(a,r)=>{a.r=Math.round(a.r*(1+.12*r))});
  if(ab.deb)add('dd',ab.deb==='freeze'?'Djupfrysning':ab.deb==='stun'?'Hjärnskakning':'Ihållande','+1 s '+(DEBN[ab.deb]||'effekt').toLowerCase()+' per poäng',3,(a,r)=>{a.dd=(a.dd||0)+r});else add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'target':add('dmg',K+' kraft','+25 % skada per poäng',3,(a,r)=>dm(a,r,.25));add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));
  if(ab.deb)add('dd','Ihållande','+1 s '+(DEBN[ab.deb]||'effekt').toLowerCase()+' per poäng',3,(a,r)=>{a.dd=(a.dd||0)+r});else add('range','Räckvidd','+15 % räckvidd per poäng',3,(a,r)=>{a.range=Math.round(a.range*(1+.15*r))});break;
 case'dot':add('dmg',K+' kraft','+25 % skada per poäng',3,(a,r)=>dm(a,r,.25));add('dd','Utdraget','+2 s varaktighet per poäng',3,(a,r)=>{a.dd=(a.dd||0)+2*r});add('range','Räckvidd','+15 % räckvidd per poäng',2,(a,r)=>{a.range=Math.round(a.range*(1+.15*r))});break;
 case'shot':add('dmg',K+' kraft','+20 % skada per poäng',5,(a,r)=>dm(a,r,.2));add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));add('deb',ab.deb?'Eftereld':'Brännande','Målet brinner '+(ab.deb?'1 s längre':'i 2 s')+' per poäng',3,(a,r)=>{if(!a.deb){a.deb='burn';a.dd=0}a.dd=(a.dd||0)+(ab.deb?1:2)*r});break;
 case'volley':add('dmg',K+' kraft','+15 % skada per poäng',5,(a,r)=>dm(a,r,.15));add('n2','Fler projektiler','+1 projektil per poäng',2,(a,r)=>{a.n2+=r});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'beam':add('dmg',K+' kraft','+20 % skada per poäng',5,(a,r)=>dm(a,r,.2));add('len','Längre stråle','+15 % längd per poäng',3,(a,r)=>{a.len=Math.round(a.len*(1+.15*r))});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'buff':if(ab.k==='dmg'||ab.k==='haste')add('v','Starkare','+5 % mer effekt per poäng',3,(a,r)=>{a.v=+(a.v+.05*r).toFixed(2)});else if(ab.k==='dr')add('v','Härdad','5 % mindre skada per poäng',3,(a,r)=>{a.v=+Math.max(.2,a.v-.05*r).toFixed(2)});else add('mp','Effektiv','−15 % manakostnad per poäng',3,(a,r)=>mp(a,r,.15));
  add('dur','Varaktig','+1 s varaktighet per poäng',3,(a,r)=>{a.dur+=r});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'hot':case'allyheal':add('f','Starkare läkning','+5 % mer läkning per poäng',5,(a,r)=>{a.f=+(a.f+.05*r).toFixed(2)});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));add('mp','Effektiv','−15 % manakostnad per poäng',3,(a,r)=>mp(a,r,.15));break;
 case'tele':add('range','Längre hopp','+15 % räckvidd per poäng',3,(a,r)=>{a.range=Math.round(a.range*(1+.15*r))});add('cd','Snabbhet','−12 % nedkylning per poäng',3,(a,r)=>cd(a,r,.12));add('mp','Effektiv','−15 % manakostnad per poäng',2,(a,r)=>mp(a,r,.15));break;
 case'leap':add('m','Tung landning','+30 % landningsskada per poäng',3,(a,r)=>{a.m=+((a.m||0)+.3*r).toFixed(2)});add('range','Längre hopp','+12 % räckvidd per poäng',3,(a,r)=>{a.range=Math.round(a.range*(1+.12*r))});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'wall':add('len','Längre mur','+1 ruta per poäng',2,(a,r)=>{a.len+=r});add('dur','Varaktig mur','+3 s per poäng',3,(a,r)=>{a.dur+=3*r});add('cd','Snabbhet','−10 % nedkylning per poäng',3,(a,r)=>cd(a,r,.1));break;
 case'gate':case'stealth':case'vanish':case'tame':case'summon':add('cd','Snabbhet','−12 % nedkylning per poäng',3,(a,r)=>cd(a,r,.12));add('mp','Effektiv','−15 % manakostnad per poäng',3,(a,r)=>mp(a,r,.15));break}
 return N}
const skR=id=>hero&&hero.sk?hero.sk[id]|0:0;
const skUsed=()=>hero&&hero.sk?Object.values(hero.sk).reduce((a,b)=>a+(b|0),0):0;
const skPts=()=>Math.max(0,hero.lvl-1);
function abMod(ab,i){if(!ab||ab.t==='nospec'||!hero.sk)return ab;const N=skNodes(ab,i);if(!N.some(n=>skR(n.id)))return ab;const a=Object.assign({},ab);for(const n of N){const r=Math.min(n.max,skR(n.id));if(r)n.ap(a,r)}return a}
function pSkill(){const left=skPts()-skUsed(),A=typeof spBook==='function'?spBook():abBase();
 pnlB.append(H3('Förmågeträd · '+left+' poäng kvar'),Pp('Du får 1 poäng per nivå. Här finns alla dina förmågor från spellboken, lägg poängen på de du använder mest.','small'));
 A.forEach((ab,i)=>{if(ab.t==='nospec')return;const N=skNodes(ab,i);if(!N.length)return;const why=typeof spOK==='function'?spOK(ab):'',locked=hero.lvl<(ab.lvl||1)||!!why;
  const ic=el('span',{className:'skic'});ic.style.backgroundImage=abIcon(ab.n);
  const head=el('div',{className:'skh'},ic,el('b',{textContent:ab.n}),el('small',{textContent:locked?(why||'nivå '+ab.lvl):abDesc(ab,i).split(' · ').slice(-2).join(' · ')}));
  const rows=N.map(n=>{const r=skR(n.id);return el('div',{className:'skn'+(r?' on':'')},el('div',null,el('b',{textContent:n.n+' '+r+'/'+n.max}),el('small',{textContent:n.d})),Bt('+1',()=>{if(skPts()-skUsed()<1||skR(n.id)>=n.max)return;hero.sk=hero.sk||{};hero.sk[n.id]=skR(n.id)+1;dirty=1;renderPnl()},r?'gold':'',left<1||r>=n.max||locked))});
  pnlB.append(el('div',{className:'skb'+(locked?' lk':'')},head,...rows))});
 pnlB.append(Bt('Återställ förmågeträdet · 50 guld',()=>{if(hero.gold<50){msg('Inte nog med guld');return}hero.gold-=50;hero.sk={};dirty=1;renderPnl()},'',hero.gold<50||!skUsed()))}


/* Mörkervalv · bottar.js — GM Island, försäljare, bottar + skills
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== GM Island och botar för admins =================== */
Object.assign(ZN,{gmo:'GM Island'});PCOL.gmo='#4ad0ff';
PAL.gmo={f:['#c8b078','#c4ab72','#ccb47c','#c0a86e'],w:['#2a6a8a','#28668a','#2c6e8e','#286488'],top:'#4a9ac8',face:'#1a4a6a',fog:.1};
GEN11.gmo=(Z,R,carve,P2)=>{Z.M.fill(3);const N=Z.N,C=N/2;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const d=Math.hypot(x+.5-C,(y+.5-C)*1.15);if(d<14+Math.sin(Math.atan2(y-C,x-C)*5)*1.5)Z.M[y*N+x]=0}
 Z.sx=C*T;Z.sy=(C+6)*T;Z.safe={x:C,y:C,r:20};Z.portals=[{...P2(C,C+10),to:'stad'}];
 const CLS=Object.keys(CL);CLS.forEach((c,i)=>{const a=-Math.PI/2+(i/(CLS.length))*Math.PI*2,x=C+Math.cos(a)*8.5,y=C+Math.sin(a)*7.5;Z.st.push({k:'gmv_'+c,...P2(x,y),n:CL[c].n+'-förrådet'})});
 Z.st.push({k:'gmbot',...P2(C,C),n:'Botmästaren'});Z.labels.push({x:C*T,y:(C-11)*T,t:'GM Island · bara för admins'});
 for(let k=0;k<12;k++){const a=k/12*6.28;Z.torches.push({x:(C+Math.cos(a)*12.5)*T,y:(C+Math.sin(a)*11)*T,post:1})}};
{const _trG=travel;travel=function(to,o){if(to==='gmo'&&!isAdmin()){msg('GM Island är bara för admins');return}const r=_trG(to,o);try{botsArrive()}catch(e){}return r}}
/* ---------- försäljare med toppgrejer ---------- */
const GMLV=()=>60;
function gmGear(cls){const lv=GMLV(),out=[],w=(CLW[cls]||['Svärd'])[0];
 for(const s of SLOTS){if(s==='pet')continue;const b=s==='vapen'?w:SL[s][0];out.push(admMk(s,b,4,lv))}
 if(cls==='krigare'||cls==='paladin'){const sk=[admMk('skold','Tornsköld',4,lv,'Bastionen · tornsköld'),admMk('skold','Rundsköld',4,lv,'Ekovalvet · rundsköld'),admMk('skold','Drakfjällssköld',4,lv,'Gryningsmuren · drakfjällssköld'),admMk('skold','Riddarsköld',4,lv,'Ljusets vakt · riddarsköld'),admMk('skold','Spiksköld',4,lv,'Järnigeln · spiksköld'),admMk('skold','Skallsköld',4,lv,'Gravvaktarens sköld · skallsköld'),admMk('skold','Solsköld',4,lv,'Gryningens sol · solsköld'),admMk('skold','Drakfjällssköld',5,lv,'Odödlig drakfjällssköld')];out.unshift(...sk)}
 /* Robin 2027-01-02: vendors på GM Island säljer de nya klass-itemsen —
    alla setnivåer per klass (n/g/r/l), inte bara legendariska. */
 for(const k of ['n','g','r','l'])for(const s of SETSLOTS)out.push(mkSet(k,s,lv,cls));
 out.push(mkSet('l','vapen',lv,cls));out.push(mkImmortal());
 return out.map(it=>fixItem(it)||it)}
for(const c of Object.keys(CL)){PANELS['gmv_'+c]=T2=>{T2.textContent=CL[c].n+'-förrådet';if(!isAdmin()){pnlB.append(Pp('Bara för admins.'));return}
 const items=gmGear(c);pnlB.append(Pp('Toppgrejer för '+CL[c].n+' på nivå '+GMLV()+', inklusive alla klass-set (Nybörjarens, Gladiatorns, '+setName('r',c)+' raid-set och legendariska). Allt är gratis för admins.'+(c==='krigare'||c==='paladin'?' Sköldarna ligger först i listan.':'')+(hero.cls!==c?' Obs: du spelar '+CL[hero.cls].n+', så vissa föremål passar inte din klass.':''),'small'));
 pnlB.append(el('div',{className:'row'},Bt('Utrusta allt direkt',()=>{const g2=gmGear(c);for(const it of g2){if(it.s==='skold'){if((hero.cls==='krigare'||hero.cls==='paladin')&&(!hero.eq.skold||it.r>hero.eq.skold.r))hero.eq.skold=it;continue}if(SLOTS.includes(it.s)&&!(it.set==='l'&&hero.eq[it.s]&&hero.eq[it.s].set==='l'))hero.eq[it.s]=it}recalc();LK=look();LKF=lkFull();P.hp=S.mhp;P.mp=S.mmp;dirty=1;msg('Fullt utrustad med toppgrejer');renderPnl()},'gold'),Bt('Fyll på drycker',()=>{hero.pots=Math.max(hero.pots,99);dirty=1;msg('99 drycker')})));
 const GRP=[['l','Legendariska setet'],['r',setName('r',c)+' set (raid)'],['g','Gladiatorns set'],['n','Nybörjarens set'],[null,'Övriga toppgrejer']];
 for(const [k,gn] of GRP){const gi=items.filter(it=>(it.set||null)===k);if(!gi.length)continue;
  pnlB.append(H3(gn),el('div',{className:'list'},...gi.map(it=>{const row=LI(it.n,SLN[it.s]+' · nivå '+it.lv+' · '+RAR[it.r].n+(it.set?' · '+setName(it.set,c)+' set':''),RAR[it.r].c);row.append(Bt('Ta',()=>{if(!bagAdd(it)){msg('Väskan är full');return}dirty=1;msg('La '+it.n+' i väskan');row.remove()}));return row})))}}}
/* ---------- botar ---------- */
const BOTS=[];let botN=0;
const BOTDEF={tank:{cls:'krigare',n:'Tank',lk:{h:'Hjälm',a:'Pansar',w:'Svärd',sh:1}},heal:{cls:'prast',n:'Healer',lk:{h:'Huva',a:'Klädnad',w:'Stav'}},dps:{cls:'magiker',n:'DPS',lk:{h:'Spetshatt',a:'Klädnad',w:'Stav'}}};
function botAdd(role){if(!isAdmin()){msg('Bara admins kan kalla på botar');return}if(BOTS.length>=4){msg('Max 4 botar (en full grupp med dig)');return}const d=BOTDEF[role]||BOTDEF.dps,race='bask';
 const b={id:'bot:'+(++botN),bot:1,role,n:'Bot-'+d.n+(BOTS.filter(x=>x.role===role).length+1),c:d.cls,r:race,lk:Object.assign({ap:fixAp(defAp(race)),ro:role==='heal'?'heal':role},d.lk),x:P.x+(Math.random()-.5)*80,y:P.y+50,f:Math.PI/2,wk:0,hp:1,mhp:1,cd:0,dead:0,resp:0,swing:0,mp:0,mmp:0,gcd:0,acd:{},buff:0,hz:0,lastAb:0,tal:role==='tank'?botTankTal():null,talLvl:hero.lvl};
 BOTS.push(b);botStats();msg(b.n+' går med i din grupp');pfLast=''}
function botStats(){for(const b of BOTS){let m=S.mhp*(b.role==='tank'?1.8:b.role==='heal'?1.1:1);if(b.role==='tank')m*=1+.04*botTalR(b,1); /* Uthållighet: +4 % liv per rank */ const fr=b.mhp>1?b.hp/b.mhp:1;b.mhp=m;b.hp=m*fr;b.mmp=S.mmp;if(!b.mp)b.mp=b.mmp}}
function botClear(){BOTS.length=0;for(const k of [...peers.keys()])if(String(k).startsWith('bot:'))peers.delete(k);msg('Botarna har lämnat gruppen');pfLast=''}
function botsArrive(){grpHead=P.face||0;grpPX=P.x;grpPY=P.y;for(const b of BOTS){const slot=botSlot(b),s=openSpot(Z,slot.x,slot.y)||openSpot(Z,P.x,P.y+40)||{x:P.x,y:P.y};b.x=s.x;b.y=s.y;b._path=null}}
function botPeer(b){return{id:b.id,bot:1,absorb:combatAbsorb(b),absT:b.absT,z:Z.z,x:b.x,y:b.y,tx:b.x,ty:b.y,px:b.x,py:b.y,n:b.n,c:b.c,r:b.r,fa:FA(hero.race),l:hero.lvl,hp:b.dead?0:b.hp/b.mhp,dead:b.dead?1:0,lk:b.lk,f:b.f,wk:b.wk,swing:b.swing,pv:0,u:'',by:'',iv:{},ar:1500,gn:'',mt:b.mt&&performance.now()-b.mt.last<60000?[Math.round(b.mt.d),Math.round(b.mt.h),Math.round(b.mt.th),Math.round((b.mt.last-b.mt.t0)/100)]:null}}
function botHurt(b,d){if(b.dead)return;
 if(b.role==='tank'){const r3=botTalR(b,3);if(r3>0&&Math.random()<.02*r3){pop(b.x,b.y-70,'Undvek!','#bfe8ff',0,'other');return}if(r3>0)d*=1-.06*r3} /* Bastion: +2 % undvika och +6 % försvar per rank */
 if(b.buff&&b.buff.k==='dr'&&b.buff.t>0)d*=b.buff.v; /* Sköldvägg: tar mindre skada */
 const shield=combatAbsorb(b);
 if(shield>0&&d>0){
  const absorbed=Math.min(shield,d);
  b.absorb-=absorbed;d-=absorbed;pop(b.x,b.y-82,'Absorberat '+Math.ceil(absorbed),'#ffe9a0',0,'other');
  if(d<=0)return;
 }
 b.hp-=d;pop(b.x,b.y-70,'-'+Math.round(d),'#ff6a5a',0,'other');if(b.hp<=0){b.hp=0;b.dead=1;b.resp=10;msg(b.n+' dog')}}
function botHeal(b,f,src){if(b.dead)return;const v=b.mhp*f,h0=b.hp;b.hp=Math.min(b.mhp,b.hp+v);if(src)botMtAdd(src,'h',b.hp-h0);pop(b.x,b.y-70,'+'+Math.round(v),'#7dff9a',0,'other')}
/* Smartare följarbottar (Robin 2026-12-15): pathfinding runt väggar i stället för
   raklinje + axelglidning (fastnade för alltid i konkava hörn/långa väggar).
   BFS på tile-rutnätet (T=48), cachad väg per bot, string-pulling med siktlinje.
   Direktväg när siktlinjen är fri. Separation så botarna inte klumpar. */
function botPathFind(b,tx,ty){
 const N=Z.N,cl=v=>Math.max(0,Math.min(N-1,v));
 let gx=cl(Math.floor(tx/T)),gy=cl(Math.floor(ty/T));
 const sx=cl(Math.floor(b.x/T)),sy=cl(Math.floor(b.y/T));
 if(solidT(gx,gy)){const o=openSpot(Z,tx,ty);if(!o)return null;gx=cl(Math.floor(o.x/T));gy=cl(Math.floor(o.y/T))}
 if(sx===gx&&sy===gy)return null;
 const prev=new Int32Array(N*N).fill(-2),q=[sy*N+sx];prev[sy*N+sx]=-1;
 const DIRS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 let head=0,found=false;
 while(head<q.length){const cur=q[head++],cx=cur%N,cy=(cur/N)|0;
  if(cx===gx&&cy===gy){found=true;break}
  for(const[dx,dy]of DIRS){const nx=cx+dx,ny=cy+dy;
   if(nx<0||ny<0||nx>=N||ny>=N)continue;
   const ni=ny*N+nx;if(prev[ni]!==-2)continue;
   if(solidT(nx,ny)&&!(nx===gx&&ny===gy))continue;
   if(dx&&dy&&(solidT(cx+dx,cy)||solidT(cx,cy+dy)))continue; // snedda inte genom vägghörn
   prev[ni]=cur;q.push(ni)}}
 if(!found&&prev[gy*N+gx]===-2)return null;
 const pts=[];let cur=gy*N+gx;
 while(cur!==-1&&cur!==sy*N+sx){pts.push({x:(cur%N+.5)*T,y:(((cur/N)|0)+.5)*T});cur=prev[cur]}
 pts.reverse();
 // förenkla: behåll bara punkter där riktningen ändras
 const out=[];
 for(let i=0;i<pts.length;i++){if(i===0||i===pts.length-1){out.push(pts[i]);continue}
  const a=pts[i-1],c=pts[i],e=pts[i+1];
  if(Math.sign(c.x-a.x)!==Math.sign(e.x-c.x)||Math.sign(c.y-a.y)!==Math.sign(e.y-c.y))out.push(c)}
 return out.length?out:null}
function botMove(b,tx,ty,sp,dt){
 let dx=tx-b.x,dy=ty-b.y;const d0=Math.hypot(dx,dy);if(d0<4)return false;
 let gx=tx,gy=ty;
 if(d0>40&&!losClear(b.x,b.y,tx,ty)){
  const now=performance.now(),gtx=Math.floor(tx/T),gty=Math.floor(ty/T);
  if(!b._path||!b._path.length||Math.abs((b._pgx|0)-gtx)>1||Math.abs((b._pgy|0)-gty)>1||now-(b._pathT||0)>2500){
   if(now-(b._pathTry||0)>250){b._pathTry=now;b._path=botPathFind(b,tx,ty);b._pgx=gtx;b._pgy=gty;b._pathT=now}}
  if(b._path&&b._path.length){
   while(b._path.length>1&&losClear(b.x,b.y,b._path[1].x,b._path[1].y))b._path.shift();
   const w=b._path[0];
   if(Math.hypot(w.x-b.x,w.y-b.y)<16)b._path.shift();
   if(b._path.length){gx=b._path[0].x;gy=b._path[0].y}}
 }else b._path=null;
 dx=gx-b.x;dy=gy-b.y;let d=Math.hypot(dx,dy);if(d<1){dx=tx-b.x;dy=ty-b.y;d=Math.hypot(dx,dy)||1}
 let vx=dx/d,vy=dy/d;
 // separation: håll avstånd till andra botar och spelaren (ingen klump) — men
 // aldrig så att den knuffar ut en bot ur sin stridsplats nära målet
 if(d0>50)for(const o of BOTS){if(o===b||o.dead)continue;const ox=b.x-o.x,oy=b.y-o.y,od=Math.hypot(ox,oy);
  if(od>0&&od<38){vx+=ox/od*(38-od)/38*.9;vy+=oy/od*(38-od)/38*.9}}
 {const ox=b.x-P.x,oy=b.y-P.y,od=Math.hypot(ox,oy);
  if(od>0&&od<34&&d0>40){vx+=ox/od*(34-od)/34*.7;vy+=oy/od*(34-od)/34*.7}}
 const vl=Math.hypot(vx,vy)||1;vx/=vl;vy/=vl;
 // ankomst-dämpning (Robin 2026-12-15: bottarna skakade fram och tillbaka):
 // full fart ända fram till målpunkten gjorde att boten sköt över den varje
 // frame och vände — särskilt melee i strid, vars plats saknar dödzon.
 // Bromsa in sista biten och kliv aldrig längre än kvar till punkten.
 let spd=sp;if(gx===tx&&gy===ty&&d0<44&&sp<=300)spd=sp*Math.max(.22,d0/44);
 const st=Math.min(spd*dt,d),nx=b.x+vx*st,ny=b.y+vy*st;
 if(!blocked(nx,ny,10)){b.x=nx;b.y=ny}
 else if(!blocked(nx,b.y,10))b.x=nx;
 else if(!blocked(b.x,ny,10))b.y=ny;
 else if(blocked(b.x,b.y,10)){b.x=nx;b.y=ny}
 else b._path=null; // helt blockerad: räkna om vägen nästa försök
 b.f=Math.atan2(vy,vx);b.wk+=dt*8;return true}
/* Monster-pathfinding (Robin 2026-12-15: samma pathing som bottarna):
   jagande monster (aggro) går runt väggar med samma BFS som följarbottarna
   i stället för att fastna mot väggen i raklinje. Bara när siktlinjen är
   blockerad — fri sikt är fortfarande raklinje. Prestanda: vägen cachas per
   monster, räknas om tidigast var ~0,5-0,9 s (stagger per monster) och bara
   när målet flyttat sig >2 tiles eller vägen är >3 s gammal, och max 3
   BFS-beräkningar per frame oavsett hur många monster som jagar. */
let _mobPathBudgetT=0,_mobPathBudgetN=0;
function mobPathStep(m,tx,ty,sp,dt){
 const dx=tx-m.x,dy=ty-m.y,d=Math.hypot(dx,dy)||1;
 if(d>40&&!losClear(m.x,m.y,tx,ty)){
  const now=performance.now(),gtx=Math.floor(tx/T),gty=Math.floor(ty/T);
  const stale=!m._mpath||!m._mpath.length||Math.abs((m._mpgx|0)-gtx)>2||Math.abs((m._mpgy|0)-gty)>2||now-(m._mpathT||0)>3000;
  if(stale&&now-(m._mpathTry||0)>500+(m._mpi||(m._mpi=(Math.random()*400)|0))){
   if(now-_mobPathBudgetT>16){_mobPathBudgetT=now;_mobPathBudgetN=0}
   if(_mobPathBudgetN<3){_mobPathBudgetN++;m._mpathTry=now;window.__mobPathN=(window.__mobPathN||0)+1;
    m._mpath=botPathFind(m,tx,ty);m._mpgx=gtx;m._mpgy=gty;m._mpathT=now}}
  if(m._mpath&&m._mpath.length){
   while(m._mpath.length>1&&losClear(m.x,m.y,m._mpath[1].x,m._mpath[1].y))m._mpath.shift();
   let w=m._mpath[0];
   if(Math.hypot(w.x-m.x,w.y-m.y)<18){m._mpath.shift();w=m._mpath[0]}
   if(w){const wd=Math.hypot(w.x-m.x,w.y-m.y)||1;move(m,(w.x-m.x)/wd*sp*dt,(w.y-m.y)/wd*sp*dt,1);return}}
 }else m._mpath=null;
 move(m,dx/d*sp*dt,dy/d*sp*dt,1)}
function botEnemy(){if(tgtOK(TGT)&&!TGT.vmon)return TGT;
 // monster som redan är i strid med gruppen (t.ex. tankens pull) först, även lite längre bort
 let best=null,bd=720;for(const m of sphMobs(P.x,P.y,720)){if(m.dead||m.dummy||m.vmon||!m.aggro)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m}}
 if(best)return best;
 bd=420;for(const m of sphMobs(P.x,P.y,420)){if(m.dead||m.vmon)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd&&losClear(P.x,P.y,m.x,m.y)){bd=d;best=m}}return best}
/* Formation (Robin 2026-12-15): tanken lite före, melee-dps på flankerna strax
   bakom tanken, range-dps och healer bakom med avstånd. Slots relativt spelarens
   rörelseriktning, spridda i stället för klumpade bredvid spelaren. */
let grpHead=0,grpPX=null,grpPY=null;
function botMelee(b){return b.role==='tank'||(b.role==='dps'&&b.c!=='magiker')}
function botSlot(b){
 const f={x:Math.cos(grpHead),y:Math.sin(grpHead)},r={x:-Math.sin(grpHead),y:Math.cos(grpHead)};
 const same=BOTS.filter(x=>!x.dead&&x.role===b.role&&(b.role!=='dps'||botMelee(x)===botMelee(b)));
 const idx=Math.max(0,same.indexOf(b)),spread=(idx-(same.length-1)/2)*70;
 let fw,lat;
 if(b.role==='tank'){fw=118;lat=spread}
 else if(b.role==='heal'){fw=-145;lat=-85+spread}
 else if(botMelee(b)){fw=38;lat=(idx%2?92:-92)+Math.floor(idx/2)*60*(idx%2?1:-1)}
 else{fw=-122;lat=88+spread}
 const sx=P.x+f.x*fw+r.x*lat,sy=P.y+f.y*fw+r.y*lat;
 if(blocked(sx,sy,12)){ // slot i vägg: närmaste fria ruta på spelarens sida (siktlinje till spelaren)
  let best=null,bd=1e9;const tx0=Math.floor(sx/T),ty0=Math.floor(sy/T);
  for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const cx=(tx0+dx+.5)*T,cy=(ty0+dy+.5)*T;
   if(blocked(cx,cy,12)||!losClear(cx,cy,P.x,P.y))continue;
   const d=Math.hypot(cx-sx,cy-sy);if(d<bd){bd=d;best={x:cx,y:cy}}}
  if(best)return best;const o=openSpot(Z,sx,sy);if(o)return o}
 return{x:sx,y:sy}}
/* Tankens pull: närmaste monster framför gruppen som tanken går och hämtar.
   Bara i vildmark/dungeon, aldrig när spelaren smyger eller står säkert. */
function botPullTarget(tank){
 if(!tank||tank.dead||P.dead>0||P.stealth)return null;
 if(!wild()||safeAt(P.x,P.y))return null;
 let best=null,bd=1e9;
 for(const m of sphMobs(P.x,P.y,640)){
  if(m.dead||m.dummy||m.vmon||m.aggro)continue;
  const dP=Math.hypot(m.x-P.x,m.y-P.y),dT=Math.hypot(m.x-tank.x,m.y-tank.y);
  if(dP>620||dT>460)continue;
  const dot=((m.x-P.x)*Math.cos(grpHead)+(m.y-P.y)*Math.sin(grpHead))/(dP||1);
  if(dot<.15&&dP>300)continue; // bara framför gruppen (eller riktigt nära)
  if(safeAt(m.x,m.y))continue;
  if(!losClear(tank.x,tank.y,m.x,m.y))continue;
  if(dT<bd){bd=dT;best=m}}
 return best}
function botHitTarget(b,m,d){if(m&&m.vmon)return; /* valvmonster rörs bara av spelaren + egna valvmonster */if(b.role==='tank'){const cr=.02*botTalR(b,2);if(cr>0&&Math.random()<cr){d*=2;pop(b.x,b.y-80,'Kritisk!','#ffd34d',0,'other')}} /* Precision: +2 % krit per rank */
 if(m===DM||m.drb){if(!drTargetable())return;DM.hit=.12;if(DR.lead){DR.hp-=d;DR.thr[b.id]=(DR.thr[b.id]||0)+d*(b.role==='tank'?6:1)}botMtAdd(b,'d',d);return}
 if(m.raidb&&m.ri!=null){const x=RA.bs.find(y=>y.i===m.ri);m.hit=.12;if(RA.lead&&x)x.hp-=d/raMul(x.n).arm;botMtAdd(b,'d',x?d/raMul(x.n).arm:d);return}
 const hb=m.hp;hitMob(m,d,{noMeter:1});botMtAdd(b,'d',Math.max(0,(hb||0)-m.hp))}
/* ---------- botar använder skills (rollbaserat val) ----------
   Kit per klass = grundförmåga (CL.sk, parametrarna ur skill())
   + AB[cls]. Inga nya förmågor — bara val bland befintliga.
   Tanken väljer mest threat (skada ×6 via botHitTarget-wrappern),
   DPS:en mest skada, healern mest effektiv läkning (utan overheal).
   Mana: 5 % av maxmana per förmåga (samma mönster som arenaboten),
   egen nedkylning per förmåga (b.acd) + global nedkylning (b.gcd, 1 s).
   Valet kastar bara — det flyttar aldrig boten, så positionering
   (v245) och UTG-undvikande (v246) bryts inte. Skadan går alltid via
   botHitTarget (threat hamnar rätt), aldrig hitMob direkt. */
function botDmg(b){let m=1;if(b.buff&&b.buff.t>0&&b.buff.k==='dmg')m=b.buff.v;if(b.role==='tank')m*=1+.03*botTalR(b,0);return dmgNow()*m} /* Skärpa: +3 % skada per rank */
function botAllies(){const a=[];if(P.dead<=0)a.push({o:'me',hp:P.hp,mhp:S.mhp,x:P.x,y:P.y});for(const o of BOTS)if(!o.dead)a.push({o,hp:o.hp,mhp:o.mhp,x:o.x,y:o.y});return a}
function botLowAlly(b,th){let nl=null,nf=th==null?.92:th;for(const a of botAllies())if(a.hp/a.mhp<nf){nf=a.hp/a.mhp;nl=a}return nl}
function botMobsNear(x,y,r){const a=[];for(const m of sphMobs(x,y,r)){if(m.dead||m.dummy||m.vmon)continue;if(Math.hypot(m.x-x,m.y-y)<r+(m.r||14)&&losClear(x,y,m.x,m.y))a.push(m)}return a}
function botGrpHeal(b,x,y,r,f){let tot=0;
 if(P.dead<=0&&Math.hypot(P.x-x,P.y-y)<r){tot+=Math.min(S.mhp*f,S.mhp-P.hp);botHealPlayer(b,f)}
 for(const o of BOTS){if(o.dead||o===b)continue;if(Math.hypot(o.x-x,o.y-y)<r){tot+=Math.min(o.mhp*f,o.mhp-o.hp);botHeal(o,f,b)}}
 if(Math.hypot(b.x-x,b.y-y)<r){tot+=Math.min(b.mhp*f,b.mhp-b.hp);botHeal(b,f,b)}
 return tot}
function botArea(b,r,mult,deb,dd){let n=0;const D=botDmg(b);
 for(const m of botMobsNear(b.x,b.y,r)){botHitTarget(b,m,D*mult);if(deb&&!m.dead)applyDeb(m,deb,dd,D*.25,'bot');n++}
 return n}
/* ---------- tankbotten: talanger + Hån ----------
   Talanger: tankbotten har spec Skydd (tank) med samma poäng som spelaren
   (talPts(): 1 var femte nivå från 5 + behållna talB), fördelade Bastion →
   Uthållighet → Skärpa → Precision (max 3/rad). Samma form som arBotBuild
   (2-regler.js): {spec, role, p:{'skydd:0':r0,...}, used, avail}.
   Effekter (samma siffror som spelarens talanger i st()):
   rad 0 Skärpa +3 % skada/rank (botDmg), rad 1 Uthållighet +4 % liv/rank
   (botStats), rad 2 Precision +2 % krit/rank (botHitTarget), rad 3 Bastion
   +6 % försvar och +2 % undvika/rank (botHurt). */
function botTankTal(){
 let avail=0;try{avail=typeof talPts==='function'?talPts():0}catch(e){}
 const p={};let left=avail;
 for(const i of [3,1,0,2]){const v=Math.min(3,left);if(v>0)p['skydd:'+i]=v;left-=v}
 return{spec:'skydd',role:'tank',p,used:avail-left,avail}}
function botTalR(b,i){return b&&b.tal&&b.tal.p?(b.tal.p[b.tal.spec+':'+i]||0):0}
/* Monster som jagar någon annan än tankbotten och som Hån kan dra till sig. */
function botTauntTargets(b,r){
 const out=[];
 for(const m of mobs){
  if(m.dead||m.dummy||!m.aggro)continue;
  if(Math.hypot(m.x-b.x,m.y-b.y)>r+(m.r||14))continue;
  const tq=m.tq;
  if(tq){if(tq!==b.id)out.push(m);continue}
  let mx=Math.max(m.lth||0,0);
  for(const k in m.bth||{})if(k!==b.id)mx=Math.max(mx,m.bth[k]);
  for(const k in m.pth||{})mx=Math.max(mx,m.pth[k]);
  if(mx>(m.bth&&m.bth[b.id]||0))out.push(m);
 }
 return out}
/* Tankbottens Hån: drar alla monster inom räckvidd till sig (som spelarens
   taunt()), och funkar även på Nidhögg (DR.tau) och raidbossar (RA.bs tau).
   Threat sätts till 130 % av högsta + 50, som auto-hånet i v245. */
function botTaunt(b,r){
 const now=performance.now(),nowD=Date.now(),sw=typeof THR_SW!=='undefined'?THR_SW:1.3;
 let n=0;
 for(const m of mobs){
  if(m.dead||Math.hypot(m.x-b.x,m.y-b.y)>r+(m.r||14))continue;
  let mx=m.lth||0;for(const k in m.bth||{})mx=Math.max(mx,m.bth[k]);for(const k in m.pth||{})mx=Math.max(mx,m.pth[k]);
  thrBot(m,b.id,0);m.bth[b.id]=Math.max(m.bth[b.id],mx*sw+50);m.tauntB=b.id;m.tauntBT=now+4000;m.aggro=1;n++;
 }
 if(Z&&Z.z==='drake'&&typeof drTargetable==='function'&&drTargetable()&&Math.hypot(DM.x-b.x,DM.y-b.y)<320){
  if(DR.lead){DR.tau=b.id;DR.tauT=nowD+6000;let mx=0;for(const k in DR.thr)mx=Math.max(mx,DR.thr[k]);DR.thr[b.id]=mx*1.2+100}
  n++;
 }
 if(Z&&Z.z==='raid'&&RA.lead){
  for(const rb of RA.bs)if(Math.hypot(rb.x-b.x,rb.y-b.y)<320){rb.tau=b.id;rb.tauT=nowD+4000;n++}
 }
 pop(b.x,b.y-92,n?'Hån! ('+n+')':'Hån!','#ff8a5a');
 fxAdd({k:'ring',x:b.x,y:b.y,r,c:'#ff8a5a',t:.5,m:.5});
}
/* Kit: grundförmåga + AB[cls] (nivågrind från ab.lvl).
   Blink (magiker, t:'blink') är förflyttning utan skada — tas inte med. */
function botAbKit(b){
 const k=[],lv=hero.lvl;
 if(b.c==='krigare'){
  k.push({n:'Virvelvind',cd:.9,kind:'aoe',r:125,m:1.8});
  for(const ab of AB.krigare||[])if(lv>=(ab.lvl||1))k.push(ab.t==='buff'?{n:ab.n,cd:ab.cd,kind:'buff',k:ab.k,v:ab.v,dur:ab.dur}:{n:ab.n,cd:ab.cd,kind:'aoe',r:ab.r,m:ab.m,deb:ab.deb,dd:ab.dd});
  if(b.role==='tank'){
   if(lv>=4)k.push({n:'Hån',cd:8,kind:'taunt',r:230}); /* SPN.krigare lvl 4, mp 5, cd 8 s */
   if(lv>=10&&botTalR(b,3)>=1)k.push({n:'Sköldvägg',cd:40,kind:'buff',k:'dr',v:.5,dur:6}); /* SAB.skydd: specförmåga, kräver Bastion */}
 }else if(b.c==='magiker'){
  k.push({n:'Eldklot',cd:.9,kind:'hit',m:1.95,rng:420}); /* samma 1,95 som spelarens Eldklot */
  for(const ab of AB.magiker||[])if(lv>=(ab.lvl||1)&&ab.t==='ring')k.push({n:ab.n,cd:ab.cd,kind:'aoe',r:ab.r,m:ab.m,deb:ab.deb,dd:ab.dd});
 }else if(b.c==='prast'){
  k.push({n:'Helig eld',cd:.9,kind:'hit',m:2.1,rng:440,healSelf:.12,healAlly:.14});
  for(const ab of AB.prast||[])if(lv>=(ab.lvl||1))k.push(ab.dur?{n:ab.n,cd:ab.cd,kind:'healzone',r:ab.r,f:ab.f,dur:ab.dur}:{n:ab.n,cd:ab.cd,kind:'healgrp',r:ab.r,f:ab.f});
 }
 if(b.role==='heal')k.push({n:'Läkning',cd:1.4,kind:'heal1',f:.22});
 return k}
function botHealScore(b,ab){
 const al=botAllies();let s=0,low=1;
 for(const a of al)low=Math.min(low,a.hp/a.mhp);
 const urg=low<.4?1.3:1; // bråttom när någon är under 40 %
 if(ab.kind==='heal1'){const nl=botLowAlly(b,.92);return nl?Math.min(nl.mhp-nl.hp,ab.f*nl.mhp)*urg:0}
 if(ab.kind==='healgrp'){const G=grpCenter(b);for(const a of al)if(Math.hypot(a.x-G.x,a.y-G.y)<ab.r)s+=Math.min(a.mhp-a.hp,ab.f*a.mhp);return s*urg}
 if(ab.kind==='healzone'){const G=grpCenter(b);for(const a of al)if(Math.hypot(a.x-G.x,a.y-G.y)<ab.r)s+=Math.min(a.mhp-a.hp,ab.f*ab.dur*a.mhp);return s*.7} // 6 %/s i 6 s, avdrag för att gruppen rör sig
 if(ab.n==='Helig eld'){const self=Math.min(b.mhp-b.hp,ab.healSelf*b.mhp),nl=botLowAlly(b,.9);const ally=nl&&nl.o!==b?Math.min(nl.mhp-nl.hp,ab.healAlly*nl.mhp):0;return(self+ally)*urg}
 return 0}
function botPickAb(b,en){
 try{if(typeof urDangerAt==='function'&&urDangerAt(b.x,b.y))return null}catch(e){} // i en telegraf: fly ut först (v246), kasta sen
 const D=botDmg(b),cost=(b.mmp||0)*.05;
 if(b.role==='heal'){
  let best=null,bs=0;
  for(const ab of botAbKit(b)){if((b.acd&&b.acd[ab.n]||0)>0)continue;if((b.mp||0)<cost)continue;const s=botHealScore(b,ab);if(s>bs){best=ab;bs=s}}
  if(best)return{ab:best,score:bs};
  if(en){const ab=botAbKit(b).find(a=>a.n==='Helig eld');
   if(ab&&(b.acd&&b.acd[ab.n]||0)<=0&&(b.mp||0)>=cost&&Math.hypot(en.x-b.x,en.y-b.y)<ab.rng&&losClear(b.x,b.y,en.x,en.y))return{ab,score:ab.m*D}}
  return null}
 const basic=b.role==='tank'?D*.7*6:D*1.1; // vanlig attack som förmågan måste slå (tank: hotpoäng)
 let best=null,bs=0;
 for(const ab of botAbKit(b)){
  if((b.acd&&b.acd[ab.n]||0)>0)continue;
  if((b.mp||0)<cost)continue;
  let s=0;
  if(ab.kind==='aoe'){const ms=botMobsNear(b.x,b.y,ab.r);if(!ms.length)continue;s=ms.length*ab.m*D*(b.role==='tank'?6:1)}
  else if(ab.kind==='hit'){if(!en||Math.hypot(en.x-b.x,en.y-b.y)>ab.rng||!losClear(b.x,b.y,en.x,en.y))continue;s=ab.m*D*(b.role==='tank'?6:1)}
  else if(ab.kind==='buff'){if(!en)continue;
   if(ab.k==='dr'){if(b.hp/b.mhp<.75)s=basic*3;else continue} /* Sköldvägg: bara när tanken tar stryk */
   else s=.3*(8/1.1)*.7*D*4} /* Stridsrop: +30 % skada i 8 s ≈ 7 grundattacker */
  else if(ab.kind==='taunt'){const ts=botTauntTargets(b,ab.r);
   if(ts.length)for(const m of ts){const tq=m.tq,healTq=tq==='me'?myRole()==='heal':!!(tq&&BOTS.find(x=>x.id===tq&&x.role==='heal'));s+=healTq?basic*3:basic*2.5} /* Hån slår Stridsrop (6.1×D) men inte Virvelvind på nära håll (7.2×D) — den flippar adden ändå, annars kommer Hån nästa GCD */
   else{ /* bossar finns inte i mobs — håna om bossen inte håller tanken */
    if(Z&&Z.z==='drake'&&typeof drTargetable==='function'&&drTargetable()&&DR.lead&&Math.hypot(DM.x-b.x,DM.y-b.y)<320&&DR.tau!==b.id)s=basic*3;
    else if(Z&&Z.z==='raid'&&RA.lead)for(const rb of RA.bs)if(Math.hypot(rb.x-b.x,rb.y-b.y)<320&&rb.tg!==b.id)s+=basic*3}
   if(!s)continue;
   return {ab,score:s}} // Ta tillbaka en fiende innan nästa skadeförmåga.
  else continue;
  if(s>bs&&s>basic){best=ab;bs=s}}
 return best?{ab:best,score:bs}:null}
function botCastAb(b,pick,en){
 const ab=pick.ab;
 if(ab.kind==='heal1'&&!botLowAlly(b,.92))return; // ingen under 92 % — kasta inget, förbruka inget
 const D=botDmg(b),cost=(b.mmp||0)*.05;
 b.acd=b.acd||{};b.acd[ab.n]=ab.cd;b.gcd=1;b.mp=Math.max(0,(b.mp||0)-cost);
 b.cd=Math.max(b.cd,1);b.swing=1;b.lastAb={n:ab.n,score:Math.round(pick.score),t:Date.now()};
 pop(b.x,b.y-80,ab.n,'#ffd34d');
 if(ab.kind==='aoe'){fxAdd({k:'ring',x:b.x,y:b.y,r:ab.r,c:ab.deb==='freeze'?'#bfe8ff':ab.deb==='stun'?'#ffd34d':'#ffb1a1',t:.4,m:.4});botArea(b,ab.r,ab.m,ab.deb,ab.dd)}
 else if(ab.kind==='hit'){
  if(ab.n==='Helig eld'){
   if(en){fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:en.x,y2:en.y-20,c:'#ffd84a',t:.4,m:.4});botHitTarget(b,en,D*ab.m);if(!en.dead)applyDeb(en,'burn',3,D*.3)}
   botHeal(b,ab.healSelf,b);
   const nl=botLowAlly(b,.9);if(nl&&nl.o!=='me')botHeal(nl.o,ab.healAlly,b);else if(nl)botHealPlayer(b,ab.healAlly);
   fxAdd({k:'ring',x:b.x,y:b.y,r:60,c:'#fff3b0',t:.4,m:.4});
  }else{
   fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:en.x,y2:en.y-20,c:'#9fd0ff',t:.25,m:.25});botHitTarget(b,en,D*ab.m);
   fxAdd({k:'boom',x:en.x,y:en.y,r:50,t:.4,m:.4});
  }}
 else if(ab.kind==='buff'){b.buff={k:ab.k||'dmg',v:ab.v,t:ab.dur};fxAdd({k:'ring',x:b.x,y:b.y,r:70,c:ab.k==='dr'?'#9fd0ff':'#ffd97a',t:.5,m:.5})}
 else if(ab.kind==='taunt'){botTaunt(b,ab.r)}
 else if(ab.kind==='heal1'){const nl=botLowAlly(b,.92);if(nl&&nl.o==='me'){botHealPlayer(b,ab.f);fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:P.x,y2:P.y-20,c:'#fff3b0',t:.4,m:.4})}else if(nl){botHeal(nl.o,ab.f,b);fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:nl.o.x,y2:nl.o.y-20,c:'#fff3b0',t:.4,m:.4})}}
 else if(ab.kind==='healgrp'){const G=grpCenter(b);botGrpHeal(b,G.x,G.y,ab.r,ab.f);if(typeof HZV!=='undefined')HZV.push({x:G.x,y:G.y,r:ab.r,t:.9,m:.9,dur:0,c:'holy'});fxAdd({k:'ring',x:G.x,y:G.y,r:ab.r,c:'#ffe9a0',t:.5,m:.5})}
 else if(ab.kind==='healzone'){const G=grpCenter(b);b.hz={x:G.x,y:G.y,r:ab.r,t:ab.dur,tk:0,f:ab.f};if(typeof HZV!=='undefined')HZV.push({x:G.x,y:G.y,r:ab.r,t:ab.dur,m:ab.dur,dur:1,c:'holy'});if(room)room.emit('spx',{to:'*',k:'hz',z:Z.z,x:Math.round(G.x),y:Math.round(G.y),r:ab.r,d:ab.dur,c:'holy'}).catch(()=>{});fxAdd({k:'ring',x:G.x,y:G.y,r:ab.r,c:'#ffe9a0',t:.5,m:.5})}
}
/* Följ formationen: gå till sin slot, snabbare ju längre efter man är.
   Fastnar boten ändå (ingen väg / väggen vann) och spelaren är långt borta
   teleporteras den ikapp till sin slot i stället för att stå och skava. */
function botFollow(b,slot,dt){
 const d=Math.hypot(slot.x-b.x,slot.y-b.y),dP=Math.hypot(P.x-b.x,P.y-b.y);
 if(d<17){b.f=grpHead;b._stuck=0;return}
 const px=b.x,py=b.y;
 botMove(b,slot.x,slot.y,d>260?345:d>140?275:212,dt);
 const moved=Math.hypot(b.x-px,b.y-py);
 if(moved<26*dt&&dP>240){b._stuck=(b._stuck||0)+dt;
  if(b._stuck>2.2){const sp0=openSpot(Z,slot.x,slot.y)||openSpot(Z,P.x,P.y+30);if(sp0){fxAdd({k:'puff',x:b.x,y:b.y,c:'#9fb8ff',t:.5,m:.5});b.x=sp0.x;b.y=sp0.y;b._path=null;fxAdd({k:'puff',x:b.x,y:b.y,c:'#9fb8ff',t:.5,m:.5})}b._stuck=0}}
 else b._stuck=0}
function botTick(dt){if(!BOTS.length||!hero)return;if(!isAdmin()){botClear();return}
 // gruppens rörelseriktning (formationen vänder sig med spelaren)
 if(grpPX==null){grpPX=P.x;grpPY=P.y;grpHead=P.face||0}
 {const mdx=P.x-grpPX,mdy=P.y-grpPY;
  if(Math.hypot(mdx,mdy)>26){const want=Math.atan2(mdy,mdx);let dd=want-grpHead;while(dd>Math.PI)dd-=6.2832;while(dd<-Math.PI)dd+=6.2832;grpHead+=dd*Math.min(1,dt*3.5);grpPX=P.x;grpPY=P.y}}
 const en=botEnemy();
 const tankBot=BOTS.find(b=>b.role==='tank'&&!b.dead);
 const pull=en?null:botPullTarget(tankBot); // tanken pullar, resten väntar tills monstret är i strid
 for(const [i,b] of BOTS.entries()){b.swing=Math.max(0,b.swing-dt*3);
  if(b.dead){b.resp-=dt;if(typeof raidFight==='function'&&raidFight())b.resp=Math.max(b.resp,1);if(b.resp<=0&&P.dead<=0){b.dead=0;b.hp=b.mhp*.6;const s=openSpot(Z,P.x,P.y+40)||{x:P.x,y:P.y};b.x=s.x;b.y=s.y;msg(b.n+' är tillbaka')}continue}
  if(b.role==='tank'&&b.talLvl!==hero.lvl){b.tal=botTankTal();b.talLvl=hero.lvl} /* talangerna växer med hjältens nivå */
  b.cd-=dt;b.gcd=Math.max(0,(b.gcd||0)-dt);b.acd=b.acd||{};for(const k in b.acd)b.acd[k]-=dt;
  if(b.buff){b.buff.t-=dt;if(b.buff.t<=0)b.buff=0}
  b.mmp=S.mmp;b.mp=Math.min(b.mmp,(b.mp||0)+dt*(2+hero.lvl*.25)); // manaregen (samma som arenaboten)
  if(b.hz){b.hz.t-=dt;b.hz.tk-=dt;if(b.hz.tk<=0){b.hz.tk=1;botGrpHeal(b,b.hz.x,b.hz.y,b.hz.r,b.hz.f)}if(b.hz.t<=0)b.hz=0}
  if(b.dodge>0)continue; // flytta klart innan nästa kast eller autoattack
  const slot=botSlot(b);
  if(Math.hypot(P.x-b.x,P.y-b.y)>900){const sp0=openSpot(Z,slot.x,slot.y)||{x:P.x,y:P.y};b.x=sp0.x;b.y=sp0.y;b._path=null}
  const enB=en||(pull&&b===tankBot?pull:null); // bara tanken går på pull-målet tills det är i strid
  if(b.role==='heal'){
   if(b.gcd<=0){const pk=botPickAb(b,enB);if(pk)botCastAb(b,pk,enB)}
   if(enB&&b.cd<=0){b.cd=1.6;b.swing=1;fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:enB.x,y2:enB.y-20,c:'#ffe9a0',t:.3,m:.3});botHitTarget(b,enB,botDmg(b)*.5)}
   if(enB){ // bakom gruppen, avstånd till monstret men inom healräckvidd till tanken
    const G=grpCenter(b);let dx=G.x-enB.x,dy=G.y-enB.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const hx=enB.x+dx*255-dy*75,hy=enB.y+dy*255+dx*75;
    if(Math.hypot(hx-b.x,hy-b.y)>22)botMove(b,hx,hy,215,dt);else b.f=Math.atan2(enB.y-b.y,enB.x-b.x);
   }else botFollow(b,slot,dt);
   continue}
  if(enB){const rng=b.role==='tank'?70+(enB.r||16):b.role==='dps'?(b.c==='magiker'?240:40+(enB.r||16)):90,d=Math.hypot(enB.x-b.x,enB.y-b.y);
   if(b.role==='dps'&&b.c==='magiker'){ // range-dps: bakom gruppen, håll avstånd
    const G=grpCenter(b);let dx=G.x-enB.x,dy=G.y-enB.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const rx=enB.x+dx*232+dy*82,ry=enB.y+dy*232-dx*82;
    if(Math.hypot(rx-b.x,ry-b.y)>24)botMove(b,rx,ry,215,dt);else b.f=Math.atan2(enB.y-b.y,enB.x-b.x);
   }
   else if(d>rng)botMove(b,enB.x+(b.x-enB.x)/(d||1)*(rng-10),enB.y+(b.y-enB.y)/(d||1)*(rng-10),b.role==='tank'?238:205,dt);else b.f=Math.atan2(enB.y-b.y,enB.x-b.x);
   if(b.gcd<=0){const pk=botPickAb(b,enB);if(pk)botCastAb(b,pk,enB)}
   if(d<=rng+20&&b.cd<=0){b.cd=b.role==='dps'?.9:1.1;b.swing=1;if(b.role==='dps')fxAdd({k:'beam',x1:b.x,y1:b.y-20,x2:enB.x,y2:enB.y-20,c:'#9fd0ff',t:.25,m:.25});botHitTarget(b,enB,botDmg(b)*(b.role==='tank'?.7:1.1));
    if(b.role==='tank'&&!enB.raidb&&!enB.drb){enB.aggro=1}}}
  else botFollow(b,slot,dt)}
 // bossar slår på botarna
 if(Z.z==='drake'){const s=drState();if(s&&!s.fl&&!s.dd&&!s.dz&&!s.dy){const b=BOTS.find(x=>x.id===s.tg&&!x.dead);if(b){b.mcd=(b.mcd||0)-dt;if(b.mcd<=0&&Math.hypot(DM.x-b.x,DM.y-b.y)<170){b.mcd=1.8;DM.lunge=.3;b.drSt=Math.min(10,(b.drSt||0)+1);b.drStT=12;botHurt(b,b.mhp*DRP.claw*(1+.2*(b.drSt-1))*(b.role==='tank'?1:2.2));try{drBotSwap(b)}catch(e){}}}}}
 if(Z.z==='raid'){const s=raState();if(s)for(const x of s.bs){const b=BOTS.find(y=>y.id===x.tg&&!y.dead);if(!b)continue;b.mcd=(b.mcd||0)-dt;const m=RAM[x.i];if(m&&b.mcd<=0&&Math.hypot(m.x-b.x,m.y-b.y)<110){b.mcd=1.6;m.lunge=.25;botHurt(b,b.mhp*.06*raMul(x.n).dmg)}}}
 for(const b of BOTS)peers.set(b.id,botPeer(b))}
// läkning från spelaren till botar
function botWrapEmit(){if(!room||room._bot)return;room._bot=1;const em=room.emit.bind(room);room.emit=(topic,data)=>{if(data&&typeof data.to==='string'&&data.to.startsWith('bot:')){const b=BOTS.find(x=>x.id===data.to);if(b){if(topic==='heal')botHeal(b,Math.max(0,Math.min(.8,num(data.f))));else if(topic==='spx'&&data.k==='hot')botHeal(b,num(data.v)*num(data.d||4)/b.mhp)}return Promise.resolve()}return em(topic,data)}}
{const _uBot=update;update=function(dt,now){_uBot(dt,now);try{botTick(dt);botWrapEmit()}catch(e){}}}
{const _paBot=peerAt;peerAt=function(x,y){const q=_paBot(x,y);return q&&q.bot?null:q}}
{const _pfBot=pfList;pfList=function(){const a=_pfBot();for(const b of BOTS)a.push({id:b.id,n:b.n,c:b.c,hp:b.dead?0:b.hp/b.mhp,dead:!!b.dead,ro:b.role==='heal'?'heal':b.role,far:false,bot:1});return a}}
PANELS.gmbot=T2=>{T2.textContent='Botmästaren';if(!isAdmin()){pnlB.append(Pp('Bara för admins.'));return}
 pnlB.append(Pp('Kalla på botar som går med i din grupp, följer dig överallt, även in i raider, och slåss på riktigt. Tanken drar till sig bossen, healern läker dig och de andra botarna, och DPS-boten skjuter. Du kan också skriva /bot tank, /bot heal, /bot dps eller /bot bort.','small'));
 pnlB.append(el('div',{className:'row'},Bt('+ Tank',()=>{botAdd('tank');renderPnl()}),Bt('+ Healer (Priest)',()=>{botHealCls='prast';botAdd('heal');renderPnl()}),Bt('+ Healer (Paladin)',()=>{botHealCls='paladin';try{botAdd('heal')}finally{botHealCls='prast'}renderPnl()}),Bt('+ DPS',()=>{botAdd('dps');renderPnl()}),Bt('Full grupp',()=>{botClear();botAdd('tank');botAdd('heal');botAdd('dps');botAdd('dps');renderPnl()},'gold'),Bt('Ta bort alla',()=>{botClear();renderPnl()})));
 if(BOTS.length)pnlB.append(el('div',{className:'list'},...BOTS.map(b=>LI(b.n,CL[b.c].n+' · '+(b.dead?'död':Math.round(b.hp/b.mhp*100)+' % liv'),'#8fd0ff'))))};
{const _scBot=sendChat;sendChat=function(t){let s=clean(t);if(/^\/(lvl|level)\b/i.test(s)){t=s.replace(/^\/(lvl|level)/i,'/nivå');s=t}let m=/^\/bot\b\s*(.*)$/i.exec(s);if(m&&hero){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}const a=m[1].trim().toLowerCase();if(/^(bort|ta bort|clear|remove)$/.test(a))botClear();else if(a==='full'){botClear();botAdd('tank');botAdd('heal');botAdd('dps');botAdd('dps')}else{const [r,n]=a.split(/\s+/);const role=/^h/.test(r)?'heal':/^t/.test(r)?'tank':'dps';for(let i=0;i<Math.max(1,Math.min(4,+n||1));i++)botAdd(role)}return}
 m=/^\/(gmo|gmisland|gm island)\b/i.exec(s);if(m&&hero){if(!isAdmin()){msg('Bara för admins');return}travel('gmo');return}return _scBot(t)}}
ADMH.push(['/gmo','Res till GM Island'],['/bot tank|heal|dps|full|bort','Kalla på eller ta bort botar i din grupp']);
{const _mnG=PANELS.meny;PANELS.meny=T2=>{_mnG(T2);if(!isAdmin())return;const g0=pnlB.querySelector('.mtg.big');if(g0){g0.append(el('button',{type:'button',className:'mt',on:()=>{closePnl();travel('gmo')}},el('i',{textContent:'🏝️'}),el('span',{textContent:'GM Island'})),el('button',{type:'button',className:'mt',on:()=>openPnl('gmbot')},el('i',{textContent:'🤖'}),el('span',{textContent:'Botar'})))}}}
STC.gmbot='#4ad0ff';STL.gmbot='Botmästaren · kalla på botar';STL.hof=STL.hof||'Hall of Fame';for(const c of Object.keys(CL))STL['gmv_'+c]='Öppna '+CL[c].n+'-förrådet';for(const c of Object.keys(CL))STC['gmv_'+c]=(CL[c].col||'#ffcf6a');


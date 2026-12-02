/* Mörkervalv · 10-v11 */
/* =================== v11: 30 förbättringar till =================== */
/* ---------- data ---------- */
Object.assign(ZN,{raid2:'Isdrottningens palats',torn:'Tornet',larena:'Lagarenan'});
Object.assign(ZLV,{raid2:[60,60],torn:[1,60],larena:[1,60]});
Object.assign(PCOL,{raid2:'#9fd8ff',torn:'#d9a441',larena:'#ff6a6a'});
PAL.raid2=Object.assign({},PAL.borg,{fog:.5});PAL.torn=Object.assign({},PAL.stad,{fog:.3});PAL.larena=Object.assign({},PAL.stad,{fog:.25});
WM.raid2=[985,95];WL.push(['borg','raid2']);WSUB.raid2='Raid · 3 bossar';WMAP.raid2=[.93,.2];
Object.assign(STL,{torn:'Gå till Tornet',larena:'Lagarenan 2 mot 2 och 3 mot 3',dummy:'Träningsdockan'});
Object.assign(TOPF,{tw:'Tornet',la:'Lagarena'});
CHN.n='Nära';CHC.n='#c9f2a0';
Object.assign(GUP,{skatt:{n:'Skattkammare',d:'+5 % guld för alla medlemmar',c:2000,lv:3},torn2:{n:'Väktartorn',d:'+3 % liv för alla medlemmar',c:3000,lv:5},gsmed:{n:'Guildsmedja',d:'+3 % försvar för alla medlemmar',c:4000,lv:8},obs:{n:'Stjärnobservatorium',d:'+2 % kritisk chans för alla medlemmar',c:6000,lv:12}});
const RUNES={eld:{n:'Eldruna',d:'Förmågor sätter fiender runt dig i brand',c:'#ff8a1e'},is:{n:'Isruna',d:'Förmågor saktar ner fiender runt dig',c:'#8fd0ff'},blod:{n:'Blodruna',d:'Förmågor läker dig 3 % av ditt liv',c:'#ff4d6a'},storm:{n:'Stormruna',d:'Förmågor slår ner blixtar i två fiender till',c:'#c9b8ff'}};
const ULTN={krigare:'Titanslaget',paladin:'Gryningens dom',rogue:'Tusen dolkar',dh:'Kaosstormen',jagare:'Pilregnet',magiker:'Meteorregn',warlock:'Själsnovan',druid:'Naturens vrede'};
const DCH=[['elit3','Döda 3 elitfiender utan att dö',3],['kill100','Döda 100 monster',100],['fish5','Fånga 5 fiskar',5],['parry10','Parera 10 gånger',10],['rare2','Fäll 2 sällsynta fiender',2],['gata1','Lös en gåta vid en runsten',1],['rift1','Klara en rift',1],['torn5','Nå våning 5 i Tornet',5],['kombo5','Gör 5 förmågekombos',5],['ult3','Använd din ultimata förmåga 3 gånger',3]];
const AMBF={stad:[500,.018],aska:[300,.03],frost:[1400,.035],helv:[180,.04],trask:[700,.03],oken:[1100,.03],sjunken:[400,.035],himmel:[1800,.03],vulkan:[140,.05],borg:[1600,.04],raid:[200,.03],raid2:[1500,.035],torn:[350,.02],larena:[450,.02]};
Object.assign(TI,{mastare:{t:'Mästaren',pre:1,c:'#ffd34d',req:'Klara Mästarprovet på nivå 60',ok:h=>!!h.x11&&h.x11.mast===1},isbryt:{t:'Isbrytaren',c:'#9fd8ff',req:'Fäll Isdrottningen',ok:h=>(h.cnt.raid2q||0)>=1},tornh:{t:'Tornherren',c:'#d9a441',req:'Nå våning 25 i Tornet',ok:h=>!!h.x11&&h.x11.twb>=25},trogen:{t:'den Trogne',c:'#9be07a',req:'Spela med samma vän 7 dagar',ok:h=>!!h.x11&&Object.values(h.x11.fd).some(f=>f.n>=7)},jagaren:{t:'Prisjägaren',c:'#ffcf6a',req:'Klara 10 bossjakter',ok:h=>(h.cnt.hunt||0)>=10}});
NEWS.unshift(['Version 11 · 30 nyheter till',['Närchatt: kanalen ”Nära” når bara spelare runt dig, och med uppläsning på hörs de svagare ju längre bort de står.','Förmågekombos: tre olika förmågor inom 4 sekunder ger +20 % skada.','Ultimat förmåga: den nya stjärnknappen laddas av strid (tangent U).','Mästarprovet på nivå 60 gör din ultimata förmåga starkare.','Elitfiender kan ha två egenskaper, och nattens monster är starkare men ger mer.','Träningsdocka i Kronstad som visar skada per sekund.','Ny raid: Isdrottningens palats med tre bossar (via Frusna borgen).','Lagarenan 2 mot 2 och 3 mot 3 med rating, och Tornet med oändligt många våningar.','Bossjakt, dagliga utmaningar, världshändelser och hemliga runbossar.','Transmog av hela set, runor i vapen, plocka isär föremål, beställningar hos smeder och skattkistor.','Guildträd med nya byggnader, banklogg och veckouppdrag för guilden.','Kompisbelöningar, inspektera spelare som docka och hjältesidor som kan delas med en kod.','Väder som påverkar striden, stadsbor som sover på natten, ljudlandskap och stridstrummor.','Automatisk upplockning med filter och aviseringar när spelet ligger i bakgrunden.']]);
/* ---------- per-hjälte ---------- */
function fixX11(o){o=o&&typeof o==='object'?o:{};const r={};const N=(v,a,b)=>Math.max(a,Math.min(b,num(v)|0));
 r.ult=N(o.ult,0,100);r.mast=o.mast===1?1:0;r.cq=N(o.cq,0,3);r.cqb=o.cqb&&typeof o.cqb==='object'?{k:N(o.cqb.k,0,1e9),r:N(o.cqb.r,0,1e9),b:N(o.cqb.b,0,1e9)}:null;r.twb=N(o.twb,0,9999);r.lar=N(o.lar==null?1500:o.lar,0,4000);r.tms=(Array.isArray(o.tms)?o.tms:[]).filter(k=>SETS[k]);
 r.dc=o.dc&&typeof o.dc==='object'&&o.dc.d?{d:String(o.dc.d).slice(0,12),b:Object.fromEntries(Object.entries(o.dc.b||{}).map(([k,v])=>[k.slice(0,10),num(v)|0]).slice(0,20)),done:(Array.isArray(o.dc.done)?o.dc.done:[]).map(String).slice(0,5),el:N(o.dc.el,0,99),tw:N(o.dc.tw,0,9999),bonus:o.dc.bonus?1:0}:null;
 r.hunt=o.hunt&&typeof o.hunt==='object'?{r:clean(o.hunt.r).slice(0,30),z:ZN[o.hunt.z]?o.hunt.z:'aska',d:String(o.hunt.d||'').slice(0,12),done:o.hunt.done?1:0}:null;
 r.fd={};if(o.fd&&typeof o.fd==='object')for(const k of Object.keys(o.fd).slice(0,50))r.fd[String(k).slice(0,80)]={d:String(o.fd[k].d||'').slice(0,12),n:N(o.fd[k].n,0,9999),c:N(o.fd[k].c,0,99)};
 r.wevc=N(o.wevc,0,1e9);r.gqc=String(o.gqc||'').slice(0,12);r.pubc=String(o.pubc||'').slice(0,10);return r}
const X11=()=>hero.x11||(hero.x11=fixX11({}));
/* ---------- zoner: raid 2, tornet, lagarenan ---------- */
const GEN11={raid2:(Z,R,carve,P2)=>{const N=Z.N;Z.M.fill(1);for(let x=3;x<=60;x++)carve(x,32,2);for(const [cx,r] of [[16,7],[33,8],[51,9]])carve(cx,32,r);carve(7,32,3);
  Z.portals=[{...P2(4.5,32.5),to:'borg'}];Z.sx=7.5*T;Z.sy=32.5*T;Z.safe={x:7.5,y:32.5,r:2.5};
  [['Frostväktaren',4,16],['Isvävaren',2,33],['Isdrottningen',3,51]].forEach(([n,t,cx],i)=>{Z.camps.push({id:'raid2:b'+i,x:(cx+.5)*T,y:32.5*T,t,lv:60,rare:n,boss:1});for(let k=0;k<3;k++){const a=k/3*6.28+.5;Z.camps.push({id:'raid2:a'+i+k,x:(cx+.5+Math.cos(a)*4)*T,y:(32.5+Math.sin(a)*4)*T,t:[4,2,0][k],lv:60})}});
  for(let k=0;k<24;k++){const cx=[16,33,51][k%3],r=[7,8,9][k%3],a=k/8*6.28;Z.torches.push({x:(cx+.5+Math.cos(a)*(r-.5))*T,y:(32.5+Math.sin(a)*(r-.5))*T,post:1})}},
 torn:(Z,R,carve,P2)=>{Z.M.fill(1);carve(15,15,11);Z.portals=[{...P2(15.5,26.5),to:'stad'}];Z.sx=15.5*T;Z.sy=24.5*T;Z.safe={x:15.5,y:25,r:1.6};for(let k=0;k<12;k++){const a=k/12*6.28;Z.torches.push({x:(15.5+Math.cos(a)*10)*T,y:(15.5+Math.sin(a)*10)*T,post:1})}},
 larena:(Z,R,carve,P2)=>{Z.M.fill(1);carve(15,15,12);for(const [x,y] of [[10,10],[20,10],[10,20],[20,20]])carve(x,y,1,1);Z.portals=[{...P2(15.5,2.8),to:'stad'}];Z.sx=15.5*T;Z.sy=5*T;for(let k=0;k<12;k++){const a=k/12*6.28;Z.torches.push({x:(15.5+Math.cos(a)*11)*T,y:(15.5+Math.sin(a)*11)*T,post:1})}}};
function zoneV11(Zn){const z=Zn.z;if(z==='stad'){const put=(k,n,x,y)=>{const s=openSpot(Zn,x*T,y*T);if(s)Zn.st.push({k,x:s.x,y:s.y,n})};put('torn','Tornväktaren',44,34);put('larena','Arenamästaren',31,46);put('dummy','Tränaren',29,34)}
 if(z==='borg'){const s=openSpot(Zn,(Zn.C+6.5)*T,(Zn.C-5.5)*T);if(s)Zn.portals.push({x:s.x,y:s.y,to:'raid2'})}}
const _gz11=genZone;genZone=function(z){const Zn=_gz11(z);try{zoneV11(Zn)}catch(e){repErr(e.message,'zoneV11')}return Zn};
/* ---------- 1 kombos, 2 ultimat, 14 runor ---------- */
let KB=[];
const _useAb11=useAb;useAb=function(i,tg){const a0=P.acd[i],s0=P.scd;_useAb11(i,tg);const used=i===0?(P.scd>0&&!(s0>0)):(P.acd[i]>0&&!(a0>0));if(used)try{abUsed(i)}catch(e){repErr(e.message,'abUsed')}};
function abUsed(i){const now=performance.now();KB=KB.filter(k=>now-k.t<4000);KB.push({i,t:now});if(new Set(KB.map(k=>k.i)).size>=3){KB=[];if((buffV('dmg')||0)<1.2)setBuff('dmg',1.2,5);pop(P.x,P.y-96,'Förmågekombo!','#ffb84a');addShake(4);fx.push({k:'ring',x:P.x,y:P.y,r:80,c:'#ffb84a',t:.5,m:.5});cntAdd('kombo')}
 const w=hero.eq.vapen;if(!w||!RUNES[w.ru])return;const near=r=>mobs.filter(m=>!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<r);
 if(w.ru==='eld')for(const m of near(200))applyDeb(m,'burn',3,S.dmg*.25);else if(w.ru==='is'){for(const m of near(200))applyDeb(m,'slow',2.5)}else if(w.ru==='blod'){P.hp=Math.min(S.mhp,P.hp+S.mhp*.03)}else if(w.ru==='storm'){const L=near(280).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,2);for(const m of L){fx.push({k:'beam',x1:P.x,y1:P.y-30,x2:m.x,y2:m.y-14,c:'#c9b8ff',t:.25,m:.25});hitMob(m,S.dmg*.8,{})}}}
let ulting=false;
function ultAdd(v){const x=X11();if(ulting||x.ult>=100)return;x.ult=Math.min(100,x.ult+v*(x.mast?1.3:1))}
const _dlogH11=dlogH;dlogH=function(m,d,crit,o){_dlogH11(m,d,crit,o);if(!o.dot&&S&&S.dmg)ultAdd(Math.min(4,d/S.dmg*1.2));if(m.dummy)DUM.push({t:performance.now(),v:d})};
const _dlogT11=dlogT;dlogT=function(d,pvp){_dlogT11(d,pvp);if(S&&S.mhp)ultAdd(d/S.mhp*40)};
function ultUse(){if(!hero||P.dead>0||layEdit||CIN)return;const x=X11();if(x.ult<100){msg('Ultimat förmåga laddas: '+Math.floor(x.ult)+' %');return}x.ult=0;cntAdd('ult');const k=x.mast?12:8,R0=x.mast?260:220;
 ulting=true;try{for(const m of targets())if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<R0){hitMob(m,S.dmg*k,{});if(!m.dead&&!m.wb&&!m.raidb)applyDeb(m,'stun',1.5)}}finally{ulting=false}
 P.hp=Math.min(S.mhp,P.hp+S.mhp*.25);if((buffV('dmg')||0)<1.3)setBuff('dmg',1.3,6);fx.push({k:'boom',x:P.x,y:P.y,r:R0,t:.7,m:.7},{k:'pillar',x:P.x,y:P.y,t:1.2,m:1.2},{k:'ring',x:P.x,y:P.y,r:R0,c:'#ffd34d',t:.6,m:.6});addShake(10);snd('boss');pop(P.x,P.y-110,ULTN[hero.cls]||'Ultimat!','#ffd34d');dirty=1}
/* ---------- 3 mästarprovet ---------- */
const cqNow=()=>({k:hero.kills,r:hero.cnt.rares||0,b:(hero.cnt.wb||0)+(hero.cnt.sb||0)+(hero.cnt.raid2b||0)+hero.raids});
const CQS=[['Döda 300 monster','k',300],['Fäll 5 sällsynta fiender','r',5],['Fäll en världsboss eller raidboss','b',1]];
PANELS.klassq=T2=>{T2.textContent='Mästarprovet';const x=X11();if(x.mast){pnlB.append(Pp('Du har klarat Mästarprovet. Din ultimata förmåga '+(ULTN[hero.cls]||'')+' gör 50 % mer skada, når längre och laddas 30 % snabbare.',''));return}
 if(hero.lvl<60){pnlB.append(Pp('Mästarprovet öppnas på nivå 60.',''));return}if(!x.cqb){pnlB.append(Pp('Ilvara vill se att du är värdig. Klara tre prov så blir din ultimata förmåga starkare och du får titeln Mästaren.',''),el('div',{className:'row'},Bt('Börja provet',()=>{x.cqb=cqNow();x.cq=0;dirty=1;renderPnl()},'gold')));return}
 const now=cqNow();pnlB.append(el('div',{className:'list'},...CQS.map(([n,k,need],i)=>{const v=Math.min(need,now[k]-x.cqb[k]);return LI(n,i<x.cq?'Klart':i===x.cq?v+' / '+need:'Låst',i<x.cq?'#9fe39a':i===x.cq?'#ffd97a':'#776',i===x.cq?Bt('Lämna in',()=>{if(now[k]-x.cqb[k]<need)return;x.cq++;x.cqb=cqNow();if(x.cq>=3){x.mast=1;msg('Mästarprovet klart! Din ultimata förmåga är nu starkare');snd('lvl')}dirty=1;renderPnl()},'gold',v<need):null)})))};
/* ---------- 4 dubbla egenskaper, 25 nattmonster, raidskalning ---------- */
const _mkMob11=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){const m=_mkMob11(t,lv,x,y,o);const cid=o&&o.cid?String(o.cid):'';
 if(cid.startsWith('raid2:b')){m.mhp*=8;m.hp=m.mhp;m.tint='#bfe8ff';m.r*=1.2;m.dmg*=1.3;m.raid2=1}else if(cid.startsWith('raid2:')){m.el=true;m.mhp*=3;m.hp=m.mhp;m.tint='#9fd8ff'}
 if(m.af&&!(o&&o.split)&&Math.random()<.35){const ks=Object.keys(EAF).filter(k=>k!==m.af);m.af2=ks[Math.random()*ks.length|0];if(m.af2==='skold')m.sh=(m.sh||0)+m.mhp*.4;m.tt2=3+Math.random()*3}
 if(Z&&ZLV[Z.z]&&!isDung(Z.z)&&isNight()&&!m.el&&!m.rare&&!m.boss&&!m.wb&&!cid.startsWith('raid2')&&!(o&&o.split)&&(cid?hash(cid+':natt')%5===0:Math.random()<.2)){m.night=1;m.tint='#7a4aaa';m.mhp*=1.3;m.hp=m.mhp;m.dmg*=1.15;m.xp*=1.6}return m};
function af2Tick(dt){for(const m of mobs){if(!m.af2||m.dead)continue;if(m.af2==='tele'&&m.aggro){m.tt2-=dt;if(m.tt2<=0){m.tt2=5;for(let i=0;i<10;i++){const a=Math.random()*6.28,x=P.x+Math.cos(a)*70,y=P.y+Math.sin(a)*70;if(!blocked(x,y,m.r)){fx.push({k:'puff',x:m.x,y:m.y,c:'#c45cff',t:.5,m:.5});m.x=x;m.y=y;fx.push({k:'puff',x,y,c:'#c45cff',t:.5,m:.5});break}}}}
 if(m.af2==='frys'&&m.lunge>.15&&!m.fzc2&&Math.hypot(m.x-P.x,m.y-P.y)<m.r+P.r+14){m.fzc2=1;if(Math.random()<.35)applyPDeb('freeze')}if(m.lunge<=0)m.fzc2=0}}
/* ---------- 5 träningsdocka ---------- */
let DUM=[];
function dummyTick(){if(Z.z!=='stad'){return}const s=Z.st.find(s=>s.k==='dummy');if(!s)return;let d=mobs.find(m=>m.dummy);if(!d){d=mkMobFrom(0,Math.max(1,hero.lvl),s.x+72,s.y,{local:1});Object.assign(d,{dummy:1,sp:0,dmg:0,xp:0,tint:'#8a6a3a',mhp:1e7,hp:1e7,role:undefined,af:undefined,af2:undefined,night:0});mobs.push(d)}d.x=s.x+72;d.y=s.y;d.aggro=0;d.hp=d.mhp}
const _mobAI11=mobAI;mobAI=function(m,dt){if(m.dummy){m.hit-=dt;for(const k in m.db){m.db[k].t-=dt;if(m.db[k].dps){m.db[k].tk-=dt;if(m.db[k].tk<=0){m.db[k].tk=.5;hitMob(m,m.db[k].dps*.5,{dot:1,nocrit:1})}}if(m.db[k]&&m.db[k].t<=0)delete m.db[k]}return}return _mobAI11(m,dt)};
const dummyDps=()=>{const now=performance.now();DUM=DUM.filter(e=>now-e.t<10000);if(!DUM.length)return 0;const span=Math.max(1,Math.min(10,(now-DUM[0].t)/1000));return Math.round(DUM.reduce((a,e)=>a+e.v,0)/span)};
PANELS.dummy=T2=>{T2.textContent='Träningsdockan';pnlB.append(Pp('Slå på dockan så ser du din skada per sekund de senaste 10 sekunderna. Dockan går aldrig sönder.',''),kv([['Skada per sekund',dummyDps()]]),el('div',{className:'row'},Bt('Nollställ',()=>{DUM=[];renderPnl()})))};
/* ---------- 6 raid 2, 7 lagarena, 8 tornet ---------- */
let TW=null;
PANELS.torn=T2=>{T2.textContent='Tornet';const x=X11();pnlB.append(Pp('Varje våning är en våg av monster. Klara den så kommer nästa, lite svårare. Var femte våning har en boss och ger en orb. Dör du är försöket slut.',''),kv([['Ditt rekord',x.twb+' våningar']]),el('div',{className:'row'},Bt('Gå in i Tornet',()=>{closePnl();TW={fl:0,wait:2};travel('torn')},'gold')))};
function towerTick(dt){if(Z.z!=='torn'){if(TW&&TW.on)towerEnd(false);return}if(!TW)TW={fl:0,wait:2};TW.on=1;if(P.dead>0){TW.dead=1;return}if(TW.dead){towerEnd(true);return}
 if(mobs.some(m=>m.tw&&!m.dead))return;TW.wait-=dt;if(TW.wait>0)return;if(TW.fl>0)towerFloor();TW.fl++;TW.wait=2.5;const fl=TW.fl,n=Math.min(12,3+Math.floor(fl/2)),lv=Math.min(60,Math.max(1,hero.lvl));
 pop(P.x,P.y-110,'Våning '+fl,'#d9a441');for(let i=0;i<n;i++){const a=i/n*6.28,m=mkMobFrom([0,1,2,3,4,5][(i+fl)%6],lv,(15.5+Math.cos(a)*7)*T,(14+Math.sin(a)*6)*T,{local:1,el:i===0&&fl%2===0});m.mhp*=1+.15*fl;m.hp=m.mhp;m.dmg*=1+.06*fl;m.tw=1;m.aggro=1;mobs.push(m)}
 if(fl%5===0){const b=mkMobFrom(3,lv,15.5*T,10*T,{local:1,rare:'Tornherren',boss:1});b.mhp*=1+.15*fl;b.hp=b.mhp;b.tw=1;b.aggro=1;mobs.push(b)}}
function towerFloor(){const x=X11(),fl=TW.fl;if(fl>x.twb)x.twb=fl;if(x.dc&&x.dc.d===dayKey())x.dc.tw=Math.max(x.dc.tw||0,fl);const g2=hero.lvl*20*fl;hero.gold+=g2;if(fl%5===0){gainMat('orb',1);msg('Våning '+fl+' klar! +'+g2+' guld och +1 orb')}else msg('Våning '+fl+' klar · +'+g2+' guld');dirty=1}
function towerEnd(dead){const fl=TW?TW.fl-(dead?1:0):0;TW=null;mobs=mobs.filter(m=>!m.tw);if(fl>0)msg('Tornet: du klarade '+Math.max(0,fl)+' våningar');if(dead&&Z.z==='torn')travel('stad')}
const inParty=id=>!!(P.party&&P.party.mem.some(m=>m.p===id));
const laEnemy=q=>!!(q&&Z&&Z.z==='larena'&&q.z==='larena'&&!inParty(q.id));
PANELS.larena=T2=>{T2.textContent='Lagarenan';const x=X11(),n=P.party?P.party.mem.length:1;pnlB.append(Pp('Ta med din grupp (2 eller 3 spelare) in i Lagarenan. Alla som inte är i din grupp är fiender. Varje seger ger rating och varje förlust tar lite. Rating syns på topplistan.',''),kv([['Din lagrating',x.lar],['Din grupp',n+' spelare']]),el('div',{className:'row'},Bt(n>=2&&n<=3||canGM?'Gå in i Lagarenan':'Kräver en grupp på 2–3',()=>{if(!(n>=2&&n<=3)&&!canGM)return;closePnl();travel('larena')},'gold',!(n>=2&&n<=3)&&!canGM)))};
function laResult(win){const x=X11();x.lar=Math.max(0,Math.min(4000,x.lar+(win?15:-10)));cntAdd(win?'law':'lal');msg(win?'Seger i Lagarenan! Rating '+x.lar:'Besegrad i Lagarenan · rating '+x.lar);dirty=1}
/* ---------- 9 bossjakt, 10 dagliga utmaningar, 11 världshändelser, 12 runbossar ---------- */
function huntPick(){const x=X11(),d=dayKey();if(x.hunt&&x.hunt.d===d)return x.hunt;const zs=WILD.filter(z=>ZLV[z][0]<=hero.lvl+2);const L=zs.flatMap(z=>(RARES[z]||[]).map(r=>[r,z]));const [r,z]=L[hash(d+hero.id)%L.length]||['Gamle Benbrytaren','aska'];x.hunt={r,z,d,done:0};dirty=1;return x.hunt}
PANELS.jakt=T2=>{T2.textContent='Bossjakt';const h=huntPick();pnlB.append(Pp('Varje dag sätter anslagstavlan ett pris på en sällsynt fiende. Fäll den för en stor belöning.',''),LI(h.r,ZN[h.z]+' · belöning '+hero.lvl*150+' guld och 2 orbar',h.done?'#9fe39a':'#ffcf6a',h.done?el('b',{textContent:'Klar'}):Bt('Res dit',()=>worldTp(h.z),'gold')),Pp('Ny jakt varje dag.','small'))};
const dcNow=()=>({kill100:hero.kills,fish5:X10().fish,parry10:hero.cnt.parry||0,rare2:hero.cnt.rares||0,gata1:hero.cnt.secrets||0,rift1:hero.cnt.rifts||0,kombo5:hero.cnt.kombo||0,ult3:hero.cnt.ult||0,deaths:hero.cnt.deaths||0});
function dcGet(){const x=X11(),d=dayKey();if(!x.dc||x.dc.d!==d){x.dc={d,b:dcNow(),done:[],el:0,tw:0,bonus:0};dirty=1}return x.dc}
const dcList=()=>{const d=dayKey(),h=hash('dc'+d),L=[];for(let i=0;L.length<3&&i<20;i++){const c=DCH[(h+i*7)%DCH.length];if(!L.includes(c))L.push(c)}return L};
function dcProg(c){const dc=dcGet(),now=dcNow();if(c[0]==='elit3')return dc.el;if(c[0]==='torn5')return dc.tw;return Math.max(0,(now[c[0]]||0)-(dc.b[c[0]]||0))}
PANELS.dch=T2=>{T2.textContent='Dagliga utmaningar';const dc=dcGet(),L=dcList();pnlB.append(Pp('Tre nya utmaningar varje dag. Varje klar utmaning ger 1 orb och guld. Klarar du alla tre får du en orb till.',''),el('div',{className:'list'},...L.map(c=>{const v=Math.min(c[2],dcProg(c)),got=dc.done.includes(c[0]);return LI(c[1],got?'Hämtad':v+' / '+c[2],got?'#9fe39a':v>=c[2]?'#ffd97a':'',Bt(got?'Klar':'Hämta',()=>{if(got||dcProg(c)<c[2])return;dc.done.push(c[0]);gainMat('orb',1);hero.gold+=hero.lvl*50;if(dc.done.length>=3&&!dc.bonus){dc.bonus=1;gainMat('orb',1);msg('Alla dagens utmaningar klara! +1 extra orb')}else msg('Utmaning klar! +1 orb');dirty=1;renderPnl()},'gold',got||v<c[2]))})))};
const WEVG=40;
function wevWin(){const now=Date.now(),h=Math.floor(now/72e5),o=now%72e5;if(o<36e5||o>=36e5+20*6e4)return null;return{h,z:WILD[hash('wev'+h)%WILD.length],end:h*72e5+36e5+20*6e4}}
let wevN=0,wevPend=0,wevMine=0,wevH=-1,wevT=0;
function wevCamps(){const w=wevWin();if(!w||w.z!==Z.z||!Z.camps.length)return[];const cp=Z.camps[hash('wevc'+w.h)%Z.camps.length],out=[];for(let i=0;i<8;i++){const a=i/8*6.28;out.push({id:'wev:'+w.h+':'+i,x:cp.x+Math.cos(a)*110,y:cp.y+Math.sin(a)*80,t:[3,5][i%2],lv:ZLV[Z.z][1]})}out.push({id:'wev:'+w.h+':boss',x:cp.x,y:cp.y,t:5,lv:ZLV[Z.z][1]+2,rare:'Meteorjätten',boss:1});return out}
async function wevSync(){const w=wevWin();if(!w){wevH=-1;return}if(w.h!==wevH){wevH=w.h;wevN=0;wevMine=0;msg('Världshändelse: en meteor har slagit ner i '+ZN[w.z]+'!');addChat('s','System','Meteornedslag i '+ZN[w.z]+' · döda '+WEVG+' monster tillsammans för belöning')}
 if(!db)return;try{const ref=db.doc('wev/h'+w.h),s=await ref.get(),k=s.exists?num((s.data()||{}).k)|0:0;if(wevPend){const p=wevPend;wevPend=0;await ref.set({k:k+p,z:w.z});wevN=k+p}else wevN=k}catch(e){}wevCheck()}
function wevCheck(){const w=wevWin(),x=X11();if(!w||x.wevc===w.h)return;if(wevN>=WEVG&&wevMine>=3){x.wevc=w.h;gainMat('orb',2);hero.gold+=hero.lvl*100;msg('Världshändelsen är avklarad! +2 orbar');dirty=1}}
function secCamps(){if(!Z.sec||Z.sec.length<2)return[];const x=X10();if(!Z.sec.every(s=>x.sec.includes(s.id)))return[];const s=Z.sec[0];return[{id:Z.z+':secb',x:s.x+60,y:s.y,t:3,lv:ZLV[Z.z][1]+3,rare:'Runväktaren',boss:1}]}
const v11Camps=()=>[...secCamps(),...wevCamps()];
/* ---------- 13 transmog, 15 plocka isär, 16 beställningar, 17 skattkistor ---------- */
function tmogTick(){const x10=X10(),x=X11();for(const k in SETS){if(x.tms.includes(k))continue;if(SETSLOTS.every(s=>x10.as.includes(k+'|'+s))){x.tms.push(k);for(const s of SETSLOTS){const key=s+'|'+SL[s][0]+'|'+SETS[k].r;if(!hero.coll.includes(key))hero.coll.push(key)}msg('Hela '+(SETS[k].n||'klassetet')+' samlat! Utseendet finns nu hos barberaren');dirty=1}}}
const SALV=[1,2,4,8,12];
function salvage(it,quiet){if(!it||it.lk||it.s==='pet')return false;const i=hero.bag.findIndex(b=>b.id===it.id);if(i<0)return false;hero.bag.splice(i,1);const st=SALV[it.r]||1;gainMat('stoft',st);let t='+'+st+' magiskt stoft';if(it.r>=2){gainMat('kristall',1);t+=', +1 kristall'}if(it.r>=3&&Math.random()<.25){gainMat('orb',1);t+=', +1 orb'}if(!quiet)msg('Plockade isär '+it.n+': '+t);dirty=1;return true}
let soTab='bestall',soList=null,soMine=null;
async function soLoad(){if(!db||!uid)return;try{const a=await db.collection('sorder').where('st','==','open').limit(40).get();soList=a.docs.map(d=>Object.assign({id:d.id},d.data()||{})).filter(o=>SLN[o.s]).sort((a,b)=>num(b.pay)-num(a.pay));const b=await db.collection('sorder').where('by','==',uid).limit(30).get();soMine=b.docs.map(d=>Object.assign({id:d.id},d.data()||{})).filter(o=>o.st!=='hamtad'&&o.st!=='avbruten');if(pnlK==='bestall')renderPnl()}catch(e){soList=soList||[];soMine=soMine||[]}}
PANELS.bestall=T2=>{T2.textContent='Smedsbeställningar';if(!db||!uid){pnlB.append(Pp('Beställningar kräver inloggning.',''));return}pnlB.append(tabs(soTab,[['bestall','Beställ'],['mina','Mina'],['smed','Smid åt andra']],k=>{soTab=k;soList=null}));if(!soList){soLoad();pnlB.append(Pp('Hämtar…'));return}
 if(soTab==='bestall'){let slot='vapen';const pay=el('input',{type:'number',inputMode:'numeric',value:'2000',min:500,className:'srch'});const sb=el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(110px,1fr))'});const draw=()=>{sb.replaceChildren(...SLOTS.map(k=>Bt((slot===k?'✓ ':'')+SLN[k],()=>{slot=k;draw()},slot===k?'gold':'')))};draw();
  pnlB.append(Pp('Beställ ett sällsynt eller legendariskt föremål på din nivå från en spelare med smide 30 eller mer. Guldet dras direkt och går till smeden.',''),sb,H3('Betalning i guld'),pay,el('div',{className:'row'},Bt('Lägg beställningen',async()=>{const v=Math.max(500,num(pay.value)|0);if(hero.gold<v){msg('Inte nog med guld');return}hero.gold-=v;dirty=1;try{await db.doc('sorder/o'+nid()).set({by:uid,n:hero.name,s:slot,lv:hero.lvl,pay:v,st:'open',t:Date.now()});msg('Beställningen är lagd');soTab='mina';soList=null;renderPnl()}catch(e){hero.gold+=v;msg('Det gick inte')}},'gold')))}
 else if(soTab==='mina'){const L=soMine||[];pnlB.append(L.length?el('div',{className:'list'},...L.map(o=>LI(SLN[o.s]+' · nivå '+o.lv,(o.st==='klar'?'Klar · smidd av '+clean(o.sm).slice(0,16):'Väntar på en smed')+' · '+o.pay+' guld',o.st==='klar'?'#9fe39a':'',o.st==='klar'?Bt('Hämta',async()=>{const it=fixItem(o.it);if(!it){msg('Föremålet gick inte att läsa');return}if(hero.bag.length>=BAG){msg('Väskan är full');return}try{await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'hamtad'}));bagAdd(it);msg('Hämtade '+it.n);dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'gold'):Bt('Avbryt',async()=>{try{const s=await db.doc('sorder/'+o.id).get();if(!s.exists||(s.data()||{}).st!=='open'){msg('Den är redan smidd');return}await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'avbruten'}));hero.gold+=num(o.pay)|0;dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'red')))):Pp('Du har inga beställningar.'))}
 else{const L=(soList||[]).filter(o=>o.by!==uid);const ok=hero.prof.smide>=30;pnlB.append(Pp('Smide: '+Math.floor(hero.prof.smide)+(ok?'':' · du behöver 30 i smide')+'. Varje beställning kostar 10 mörkmalm.',''),L.length?el('div',{className:'list'},...L.map(o=>LI(SLN[o.s]+' · nivå '+o.lv+' · åt '+clean(o.n).slice(0,16),o.pay+' guld','#ffcf6a',Bt('Smid',async()=>{if(!ok||(hero.mat.mork||0)<10){msg('Kräver smide 30 och 10 mörkmalm');return}try{const s=await db.doc('sorder/'+o.id).get();if(!s.exists||(s.data()||{}).st!=='open'){msg('Någon hann före');soList=null;renderPnl();return}const it=mkItem(num(o.lv,1),.94,null,o.s);if(it.r<2){it.r=2}it.v=value(it);await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'klar',it,sm:hero.name}));hero.mat.mork-=10;hero.gold+=num(o.pay)|0;profUp('smide',1);msg('Du smidde '+it.n+' åt '+clean(o.n).slice(0,16)+' · +'+o.pay+' guld');dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'gold',!ok)))):Pp('Inga öppna beställningar just nu.'))}};
const KISTP=4000;
function kistOpen(){if(hero.gold<KISTP){msg('Inte nog med guld');return null}hero.gold-=KISTP;const r=Math.random();let t;
 if(r<.35){const g2=2000+Math.floor(Math.random()*6000);hero.gold+=g2;t=g2+' guld'}else if(r<.6){gainMat('stoft',10);gainMat('kristall',2);t='10 magiskt stoft och 2 kristaller'}else if(r<.8){const it=mkItem(hero.lvl,.9,hero.cls);it.r=Math.max(2,it.r);it.v=value(it);if(!bagAdd(it)){hero.gold+=KISTP;msg('Väskan är full');return null}t=it.n}
 else if(r<.9){const it=mkItem(hero.lvl,.99,hero.cls);it.v=value(it);if(!bagAdd(it)){hero.gold+=KISTP;msg('Väskan är full');return null}t='LEGENDARISKT: '+it.n}else if(r<.96){gainMat('orb',2);t='2 legendariska orbar'}
 else if(r<.99){const p=Object.keys(PETS).find(k=>!hero.pets.includes(k));if(p){hero.pets.push(p);t='Husdjuret '+PETS[p].n+'!'}else{gainMat('orb',3);t='3 legendariska orbar'}}else{const tr=Object.keys(TRAILS).find(k=>!X10().tr.includes(k));if(tr){trailGive(tr);t='Spåret '+TRAILS[tr].n+'!'}else{gainMat('orb',4);t='4 legendariska orbar'}}
 cntAdd('kista');snd('coin');dirty=1;return t}
let kistLast='';
PANELS.kista=T2=>{T2.textContent='Skattkistor';pnlB.append(Pp('En skattkista kostar '+KISTP+' guld. Den kan innehålla guld, material, sällsynta och legendariska föremål, orbar, husdjur eller spår. Bara guld, inga riktiga pengar.',''),el('div',{className:'row'},Bt('Öppna en kista · '+KISTP+' guld',()=>{const t=kistOpen();if(t){kistLast=t;renderPnl()}},'gold',hero.gold<KISTP)),kistLast?el('p',{textContent:'Du fick: '+kistLast,style:'font:700 18px "Alegreya Sans",sans-serif;color:#ffd97a;margin-top:10px'}):Pp('Guld: '+hero.gold))};
PANELS.runor=T2=>{T2.textContent='Runor';const w=hero.eq.vapen;if(!w){pnlB.append(Pp('Utrusta ett vapen först.',''));return}pnlB.append(Pp('Rista en runa i '+iname(w)+'. Runan påverkar alla dina förmågor. Varje runa kostar 3 legendariska orbar och 2000 guld och ersätter den gamla.',''),Pp('Nuvarande runa: '+(RUNES[w.ru]?RUNES[w.ru].n:'ingen')));
 const can=(hero.mat.orb||0)>=3&&hero.gold>=2000;pnlB.append(el('div',{className:'list'},...Object.keys(RUNES).map(k=>LI(RUNES[k].n,RUNES[k].d,RUNES[k].c,Bt(w.ru===k?'Aktiv':'Rista',()=>{if(!can||w.ru===k)return;hero.mat.orb-=3;hero.gold-=2000;w.ru=k;msg(RUNES[k].n+' ristad i '+w.n);dirty=1;renderPnl()},'gold',!can||w.ru===k)))))};
STL.runor='Runor';
const _sl11=statLines;statLines=function(it){const L=_sl11(it);if(it&&RUNES[it.ru])L.push(RUNES[it.ru].n+': '+RUNES[it.ru].d);return L};
/* ---------- 18 närchatt ---------- */
const NEARR=480;
function nearOk(m){const d=m.data||{};if(d.ch!=='n')return true;const q=peers.get(m.peer);if(!q||!Z||q.z!==Z.z||d.z!==Z.z)return false;const dist=Math.hypot(q.x-P.x,q.y-P.y);if(dist>NEARR)return false;
 try{if(SETG.tts&&window.speechSynthesis&&hero){const u=new SpeechSynthesisUtterance(clean(d.n).slice(0,16)+': '+clean(d.t).slice(0,120));u.lang='sv-SE';u.volume=Math.max(.15,1-dist/NEARR);speechSynthesis.speak(u)}}catch(e){}return true}
/* ---------- 19 guildträd, 20 banklogg, 21 guilduppdrag ---------- */
const glogAdd=(d,t)=>[...(Array.isArray(d.log)?d.log:[]).slice(-29),new Date().toLocaleDateString('sv-SE')+' '+hero.name+' '+t];
const GQG=2000;let gqPend=0;
async function gqFlush(){if(!gqPend||!db||!hero.guild)return;const n=gqPend;gqPend=0;try{const ref=db.doc('guilds/'+hero.guild.id),s=await ref.get();if(!s.exists)return;const d=s.data()||{},wk=weekKey(),cur=d.gq&&d.gq.wk===wk?num(d.gq.k)|0:0;await ref.update({gq:{wk,k:cur+n}})}catch(e){gqPend+=n}}
const _ghp11=PANELS.ghp;PANELS.ghp=T2=>{_ghp11(T2);if(!hero.guild||!gData)return;const wk=weekKey(),gq=gData.gq&&gData.gq.wk===wk?gData.gq.k:0,x=X11(),done=gq>=GQG,got=x.gqc===wk;
 pnlB.append(H3('Guildnivå '+guildLv()),Pp('Guilden går upp i nivå när medlemmarna spelar. Högre nivå låser upp fler byggnader.','small'),H3('Veckans guilduppdrag'),bar(Math.min(1,gq/GQG),'#7dff9a'),Pp('Döda '+GQG+' monster tillsammans: '+Math.min(gq,GQG)+' / '+GQG),el('div',{className:'row'},Bt(got?'Hämtad':'Hämta belöning · 3 orbar',()=>{if(!done||got)return;x.gqc=wk;gainMat('orb',3);msg('Guildbelöning: +3 orbar');dirty=1;renderPnl()},'gold',!done||got)));
 const L=gData.log||[];pnlB.append(H3('Bankens logg'),L.length?el('div',{className:'list'},...L.slice().reverse().slice(0,20).map(t=>LI(t,'',''))):Pp('Inga händelser ännu.'))};
/* ---------- 22 kompisbelöningar ---------- */
const FDR={3:1,7:2,14:3,30:5};
function friendDays(){if(!P.party)return;const x=X11(),d=dayKey();for(const mm of P.party.mem){if(mm.p===myLab)continue;const q=peers.get(mm.p);if(!q||!q.by||q.z!==Z.z||!hero.fr.some(f=>f.u===q.by))continue;const f=x.fd[q.by]||(x.fd[q.by]={d:'',n:0,c:0});if(f.d===d)continue;f.d=d;f.n++;dirty=1;if(FDR[f.n]){gainMat('orb',FDR[f.n]);msg(f.n+' dagar med '+q.n+'! +'+FDR[f.n]+' orbar')}}}
/* ---------- 23 inspektera som docka ---------- */
const _plr11=PANELS.plr;PANELS.plr=T2=>{_plr11(T2);const q=peers.get(plrSel);if(!q||!q.lk)return;const c=el('canvas',{width:240,height:220,style:'width:150px;height:138px;display:block;margin:0 auto 6px;background:radial-gradient(circle,#2a1e16,#0e0908);border-radius:10px;border:1px solid #6b5230'});try{drawPrevOn(c,q.c,q.r,q.lk)}catch(e){}pnlB.prepend(c)};
/* ---------- 24 väder ---------- */
const WXE={sno:{s:'Snöstorm: −8 % fart, +8 % försvar',f:o=>{o.spd*=.92;o.def=Math.round(o.def*1.08)},storm:1},regn:{s:'Regn: +5 % undvikande',f:o=>{o.dodge=Math.min(.45,o.dodge+.05)}},dimma:{s:'Dimma: +5 % undvikande',f:o=>{o.dodge=Math.min(.45,o.dodge+.05)}},vind:{s:'Stormvind: +4 % kritisk chans',f:o=>{o.crit=Math.min(.75,o.crit+.04)}},sand:{s:'Sandstorm: −5 % fart, +5 % undvikande',f:o=>{o.spd*=.95;o.dodge=Math.min(.45,o.dodge+.05)},storm:1},aska:{s:'Askregn: +4 % skada',f:o=>{o.dmg*=1.04}}};
const wxNow=()=>{let w=null;try{w=weather()}catch(e){}if(!w||!WXE[w.k])return null;const e=WXE[w.k];if(e.storm&&!w.storm)return null;return w.k};
let wxK='';
function v11St(o){const k=wxNow();if(k)WXE[k].f(o);const up=gData&&gData.up||{};if(up.torn2)o.mhp=Math.round(o.mhp*1.03);if(up.gsmed)o.def=Math.round(o.def*1.03);if(up.obs)o.crit=Math.min(.75,o.crit+.02)}
/* ---------- 26 stadsbor sover ---------- */
const npcAsleep=n=>Z&&Z.z==='stad'&&isNight()&&n.k!=='vakt'&&n.k!=='utropare'&&hash(n.n||'')%2===0;
/* ---------- 27 ljudlandskap ---------- */
let AMBS=null,drumT=0;
function ambTick(dt){if(!AC||!SETG.mus||SETG.amb===0){if(AMBS){AMBS.g.gain.value=0}return}try{if(!AMBS){const len=AC.sampleRate*2,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';const g2=AC.createGain();g2.gain.value=0;s.connect(f).connect(g2).connect(AC.destination);s.start();AMBS={s,f,g:g2}}
 const a=AMBF[Z.z]||AMBF[isDung(Z.z)?'raid':'stad']||[400,.02];AMBS.f.frequency.value=a[0];AMBS.g.gain.value=Z.inside?a[1]*.3:a[1];
 const fight=mobs.some(m=>m.aggro&&!m.dead&&!m.dummy)&&performance.now()-P.lastAct<5000;drumT-=dt;if(fight&&drumT<=0){drumT=.55;const t=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type='sine';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(45,t+.18);gn.gain.setValueAtTime(.09,t);gn.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+.25)}}catch(e){}}
/* ---------- 28 automatisk upplockning ---------- */
const ALN=['av','bara guld','magiska och bättre','sällsynta och bättre','legendariska'];
function lootTick(dt){const al=SETG.al==null?2:SETG.al;if(!al||P.dead>0)return;for(const l of loot){const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<28||d>170)continue;const ok=l.k==='guld'||l.k==='dryck'||(l.it&&al>=2&&l.it.r>=al-1&&hero.bag.length<BAG);if(!ok)continue;const k=Math.min(1,dt*7);l.x+=(P.x-l.x)*k;l.y+=(P.y-l.y)*k}}
/* ---------- 29 aviseringar ---------- */
let ntfT=0;
function notify(t){try{if(!SETG.ntf||!document.hidden||!window.Notification||Notification.permission!=='granted')return;const n=performance.now();if(n-ntfT<15000)return;ntfT=n;new Notification('Mörkervalv',{body:String(t).slice(0,140),icon:'icon192.png'})}catch(e){}}
const _msg11=msg;msg=function(s){_msg11(s);notify(s)};
const _addChat11=addChat;addChat=function(ch,n,t){_addChat11(ch,n,t);if(ch==='w'||ch==='p')notify(n+': '+t)};
/* ---------- 30 hjältesidor ---------- */
const pubCode=()=>'H'+(hash('pub:'+(uid||'')+':'+hero.id)%2176782336).toString(36).toUpperCase().padStart(6,'0');
let pubView=null,pubMsg='';
async function pubWrite(){if(!db||!uid){msg('Kräver inloggning');return}const x=X11(),c=pubCode(),iv=inspectData();try{await db.doc('pub/'+c).set({n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,par:hero.par,ti:hero.title||'',gu:hero.guild?hero.guild.n:'',lk:LKF,eq:iv.eq,gs:iv.gs,ac:iv.ac,ar:hero.ar,tw:x.twb,la:x.lar,k:hero.kills,t:Date.now()});x.pubc=c;dirty=1;msg('Hjältesidan är uppdaterad');renderPnl()}catch(e){msg('Det gick inte att spara sidan')}}
async function pubLoad(c){c=clean(c).toUpperCase().replace(/\s/g,'').slice(0,8);if(!/^H[0-9A-Z]{6}$/.test(c)){pubMsg='Ogiltig kod';renderPnl();return}pubMsg='Hämtar…';renderPnl();try{const s=await db.doc('pub/'+c).get();if(!s.exists){pubView=null;pubMsg='Ingen hjälte med den koden'}else{pubView=s.data()||{};pubMsg=''}}catch(e){pubMsg='Det gick inte att hämta'}if(pnlK==='hsida')renderPnl()}
PANELS.hsida=T2=>{T2.textContent='Hjältesidor';if(!db||!uid){pnlB.append(Pp('Hjältesidor kräver inloggning.',''));return}const x=X11(),c=pubCode();
 pnlB.append(Pp('Din hjältes kod: '+c+(x.pubc?'':' (inte publicerad än)'),''),el('div',{className:'row'},Bt(x.pubc?'Uppdatera min sida':'Publicera min sida',()=>pubWrite(),'gold'),Bt('Dela koden',async()=>{const t='Kolla in min hjälte '+hero.name+' i Mörkervalv! Öppna Meny → Hjältesidor och skriv koden '+c+'. '+REFURL;try{if(navigator.share){await navigator.share({title:'Mörkervalv',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);msg('Texten kopierades')}catch(e){msg('Koden: '+c)}})));
 const inp=el('input',{placeholder:'Skriv en kod, t.ex. H1A2B3C',maxLength:8,className:'srch',autocapitalize:'characters'});pnlB.append(H3('Visa en hjälte'),inp,el('div',{className:'row'},Bt('Visa',()=>pubLoad(inp.value),'gold')),...(pubMsg?[Pp(pubMsg)]:[]));
 if(pubView){const d=pubView,cv2=el('canvas',{width:240,height:220,style:'width:150px;height:138px;display:block;margin:8px auto;background:radial-gradient(circle,#2a1e16,#0e0908);border-radius:10px;border:1px solid #6b5230'});try{drawPrevOn(cv2,CL[d.c]?d.c:'krigare',RC[d.r]?d.r:'human',fixLook(d.lk))}catch(e){}
  pnlB.append(H3(dispName(clean(d.n).slice(0,16),TI[d.ti]?d.ti:'')),cv2,kv([['Klass',(RC[d.r]?RC[d.r].n:'')+' '+(CL[d.c]?CL[d.c].n:'')],['Nivå',(num(d.l)|0)+(d.par?' · paragon '+(num(d.par)|0):'')],['Gearscore',num(d.gs)|0],['Prestationer',num(d.ac)|0],['Tornet',(num(d.tw)|0)+' våningar'],['Guild',clean(d.gu).slice(0,20)||'–']]),el('div',{className:'list',style:'margin-top:8px'},...(Array.isArray(d.eq)?d.eq:[]).slice(0,10).map(e=>LI(clean(e[1]).slice(0,30),(SLN[e[0]]||'')+' · nivå '+(num(e[3])|0),RAR[e[2]]?RAR[e[2]].c:''))))}};
/* ---------- kill, panelhooks, meny ---------- */
const _kill11=kill;kill=function(m){if(m.dummy){m.hp=m.mhp;return}const was=m.dead;_kill11(m);if(!was&&m.dead&&hero)try{v11Kill(m)}catch(e){repErr(e.message,'v11Kill')}};
function v11Kill(m){const x=X11(),cid=String(m.cid||'');if(m.el&&!m.rare&&!m.boss){const dc=dcGet();dc.el++}gqPend++;if(gqPend>=25)gqFlush();
 if(m.night&&Math.random()<.02){gainMat('orb',1);pop(m.x,m.y-50,'+1 orb','#ff8a1e')}
 if(cid.startsWith('raid2:b')){const q=cid==='raid2:b2';gainMat('orb',q?6:3);bagAdd(mkItem(hero.lvl+3,.99,hero.cls));cntAdd('raid2b');if(q){cntAdd('raid2q');const s=SETSLOTS[Math.random()*SETSLOTS.length|0];bagAdd(mkSet('l',s,hero.lvl,hero.cls));msg('Isdrottningen har fallit! +6 orbar, ett legendariskt föremål och en del av det legendariska setet')}else msg(m.rare+' har fallit! +3 orbar och ett legendariskt föremål');snd('lvl')}
 if(cid.endsWith(':secb')){gainMat('orb',3);bagAdd(mkItem(hero.lvl+2,.99,hero.cls));msg('Runväktaren är besegrad! +3 orbar och ett legendariskt föremål')}
 if(cid.startsWith('wev:')){wevMine++;wevPend++;if(m.boss){gainMat('orb',1);msg('Meteorjätten är besegrad! +1 orb')}}
 const h=x.hunt;if(h&&h.d===dayKey()&&!h.done&&m.rare===h.r){h.done=1;hero.gold+=hero.lvl*150;gainMat('orb',2);cntAdd('hunt');msg('Bossjakten är klar! +'+hero.lvl*150+' guld och 2 orbar')}dirty=1}
const _inv11=PANELS.inv;PANELS.inv=T2=>{_inv11(T2);if(invTab==='eq'){const it=sel;const inBag=it&&hero.bag.some(b=>b.id===it.id);const row=el('div',{className:'row'});if(inBag&&it.s!=='pet'&&!it.lk)row.append(Bt('Plocka isär',()=>{salvage(it);sel=null;renderPnl()},'red'));const cheap=hero.bag.filter(b=>b.r<=1&&!b.lk&&b.s!=='pet');if(cheap.length)row.append(Bt('Plocka isär alla vanliga och magiska ('+cheap.length+')',()=>{let n=0;for(const b of cheap)if(salvage(b,true))n++;msg('Plockade isär '+n+' föremål');sel=null;renderPnl()}));if(row.children.length)pnlB.append(row)}else if(invTab==='inst')instV11()};
function instV11(){const al=SETG.al==null?2:SETG.al;pnlB.append(H3('Mer'),el('div',{className:'row',style:'margin-top:0;flex-wrap:wrap'},Bt('Plocka upp automatiskt: '+ALN[al],()=>{SETG.al=(al+1)%ALN.length;saveSet();renderPnl()}),Bt('Ljudlandskap: '+(SETG.amb===0?'av':'på'),()=>{SETG.amb=SETG.amb===0?1:0;saveSet();renderPnl()}),Bt('Aviseringar: '+(SETG.ntf?'på':'av'),async()=>{if(SETG.ntf){SETG.ntf=0;saveSet();renderPnl();return}try{if(!window.Notification){msg('Aviseringar stöds inte här');return}const p=await Notification.requestPermission();if(p!=='granted'){msg('Aviseringar är blockerade i webbläsaren');return}SETG.ntf=1;saveSet();msg('Aviseringar på · de visas när spelet ligger i bakgrunden');renderPnl()}catch(e){msg('Aviseringar stöds inte här')}})),Pp('Aviseringar fungerar bara när spelet är öppet i bakgrunden och webbläsaren tillåter det.','small'))}
const _meny11=PANELS.meny;PANELS.meny=T2=>{_meny11(T2);const B=(t,f)=>{const b=el('button',{type:'button',className:'btn',textContent:t,style:'min-height:56px'});b.onclick=f;return b};const dc=dcGet(),dl=dcList().filter(c=>!dc.done.includes(c[0])&&dcProg(c)>=c[2]).length;
 pnlB.append(H3('Äventyr och handel'),el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},B('Dagliga utmaningar'+(dl?' •':''),()=>openPnl('dch')),B('Bossjakt',()=>openPnl('jakt')),B('Tornet',()=>openPnl('torn')),B('Lagarenan',()=>openPnl('larena')),B('Raid: Isdrottningen',()=>worldTp('raid2')),B('Mästarprovet',()=>openPnl('klassq')),B('Runor',()=>openPnl('runor')),B('Smedsbeställningar',()=>{soList=null;openPnl('bestall')}),B('Skattkistor',()=>{kistLast='';openPnl('kista')}),B('Hjältesidor',()=>openPnl('hsida')),B('Träningsdocka',()=>openPnl('dummy'))))};
/* ---------- rita och uppdatera ---------- */
let t11s=0,t11l=0,v11Err=0,ultK='';
function v11Upd(dt){if(!hero||!Z)return;try{towerTick(dt);af2Tick(dt);lootTick(dt);ambTick(dt);t11s-=dt;if(t11s<=0){t11s=.5;slow11()}}catch(e){if(v11Err++<3)repErr(e.message,'v11Upd')}}
function slow11(){const x=X11(),b=$('#bUlt');if(b){const k=Math.floor(x.ult)+'';if(k!==ultK){ultK=k;b.style.setProperty('--cd',(1-x.ult/100).toFixed(2));b.classList.toggle('full',x.ult>=100)}}if(Z.z==='stad')dummyTick();
 const wk=wxNow()||'';if(wk!==wxK){const old=wxK;wxK=wk;recalc();if(wk&&old!==undefined)msg('Väder · '+WXE[wk].s)}
 if(db&&!verOn)verWatch();t11l-=.5;if(t11l>0)return;t11l=10;tmogTick();friendDays();wevSync();gqFlush();{const dc=dcGet(),nd=hero.cnt.deaths||0;if(dc.b.deaths!==nd){dc.b.deaths=nd;dc.el=0}}}
function v11Over(){try{const now=performance.now();g.save();g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000c';for(const m of mobs){if(m.dead||!vis10(m))continue;
 if(m.dummy){g.font='800 14px "Alegreya Sans",sans-serif';g.fillStyle='#ffd97a';const s='DPS '+dummyDps();g.strokeText(s,m.x,m.y-m.r*2-48);g.fillText(s,m.x,m.y-m.r*2-48);continue}
 if(m.af2||m.night){g.font='700 10px "Alegreya Sans",sans-serif';const s=(m.night?'☾ Natt':'')+(m.af2?(m.night?' · ':'')+EAF[m.af2].n:'');g.fillStyle=m.af2?EAF[m.af2].c:'#c9a0ff';g.strokeText(s,m.x,m.y+m.r+16);g.fillText(s,m.x,m.y+m.r+16)}}g.restore()}catch(e){if(v11Err++<3)repErr(e.message,'v11Over')}}
{const ub=$('#bUlt');if(ub)ub.addEventListener('pointerdown',e=>{e.preventDefault();ultUse()});const ss=$('#chSel');if(ss&&ss.append&&!(ss.querySelector&&ss.querySelector('option[value="n"]')))ss.append(el('option',{value:'n',textContent:'Nära'}));
 addEventListener('keydown',e=>{if(!hero||typing())return;if(e.key.toLowerCase()==='u')ultUse()});if(!PADIDS.includes('bUlt'))PADIDS.push('bUlt');applyLay()}

resize();



/* =================== uppdateringsruta: meta/ver i databasen säger vilken version som är senast =================== */
const BUILD=48;let updShown=false,verOn=false,updLater=0;
function verWatch(){if(!db||verOn)return;verOn=true;try{db.doc('meta/ver').onSnapshot(s=>{const d=s&&s.exists?s.data()||{}:{};const v=num(d.v)|0;if(v>BUILD)showUpd(v,clean(d.note||'').slice(0,200))},()=>{})}catch(e){verOn=false}}
function showUpd(v,note){if(updShown||Date.now()<updLater)return;updShown=true;let tried=0;try{tried=num(sessionStorage.getItem('mv_upd'))|0}catch(e){}
 const box=el('div',{id:'updBox'});const go=el('button',{type:'button',className:'btn gold',textContent:'Uppdatera nu'}),later=el('button',{type:'button',className:'btn',textContent:'Senare'});
 go.onclick=()=>{go.disabled=true;go.textContent='Sparar…';try{sessionStorage.setItem('mv_upd',String(v))}catch(e){}if(hero)dirty=1;Promise.resolve(hero?save():0).catch(()=>{}).then(()=>location.reload())};
 later.onclick=()=>{box.remove();updShown=false;updLater=Date.now()+10*6e4};
 box.append(el('div',{className:'updIn'},el('h2',{textContent:'Ny version av Mörkervalv'}),el('p',{textContent:(note||'Spelet har fått nya saker och fixar.')+' Din hjälte sparas innan spelet laddas om.'}),tried>=v?el('p',{className:'small',textContent:'Om rutan kommer tillbaka efter omladdningen: stäng spelet helt och öppna det igen.'}):null,el('div',{className:'row'},go,later)));document.body.append(box)}

/* ett fel i en enskild frame ska aldrig frysa spelet */
let frameErrN=0,frameErrK='';
function frameErr(e){const m=String(e&&e.message||e);if(m!==frameErrK){frameErrK=m;frameErrN=0}frameErrN++;if(frameErrN===1&&typeof repErr==='function')repErr('Frame: '+m,String(e&&e.stack||'').split('\n').slice(1,3).join(' | ').slice(0,200));if(frameErrN===1)try{msg('Ett fel inträffade · spelet fortsätter')}catch(_){}}

/* tryck på ett föremål på marken för att plocka upp det */
function tapLoot(e){if(P.dead>0||!loot.length)return false;const wx=e.clientX/ZOOM+camX,wy=e.clientY/ZOOM+camY;let best=null,bd=1e9;
 for(const l of loot){if(Math.hypot(l.x-P.x,l.y-P.y)>170)continue;let hit=Math.hypot(wx-l.x,wy-l.y)<30;if(!hit&&l.k==='sak'&&l._ly!=null)hit=Math.abs(wx-l.x)<l._lw/2+6&&wy>l._ly-6&&wy<l._ly+23;if(!hit)continue;const d=Math.hypot(wx-l.x,wy-l.y);if(d<bd){bd=d;best=l}}
 if(!best)return false;if(pick(best)){best.gone=1;loot=loot.filter(l=>!l.gone)}else{fullMsg=0;pick(best)}return true}

/* =================== roller: tank, helare, skada + ny klass Priest =================== */
const ROLI={tank:'🛡',heal:'✚',dmg:'⚔'},ROLN={tank:'Tank',heal:'Helare',dmg:'Skada'};
const roleOfSpec=(cls,spec)=>{const s=(SPEC[cls]||[]).find(x=>x.k===spec);return s?(s.r==='tank'||s.r==='heal'?s.r:'dmg'):'dmg'};
const myRole=()=>hero?roleOfSpec(hero.cls,hero.tal&&hero.tal.spec):'dmg';
const peerRole=q=>q&&q.lk&&ROLN[q.lk.ro]?q.lk.ro:'dmg';
const hasShield=()=>!!hero&&myRole()==='tank'&&(hero.cls==='krigare'||hero.cls==='paladin');
const THRM={tank:3,heal:.6,dmg:1};
/* gruppens sammansättning i samma zon */
function groupComp(){const r={n:1,tank:myRole()==='tank'?1:0,heal:myRole()==='heal'?1:0,dmg:myRole()==='dmg'?1:0};
 if(P.party&&Z)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z)continue;r.n++;r[peerRole(q)]++}
 r.full=r.n>=5&&r.tank>=1&&r.heal>=1&&r.dmg>=3;return r}
function groupMul(c){c=c||groupComp();if(c.full)return{hp:1+.6*(c.n-1),dmg:1,full:1};
 return{hp:1+.6*(c.n-1),dmg:(c.tank?1:1.6)*(c.heal?1:1.25)*(c.n<3?1.15:1),full:0}}
function compTxt(c){return 'Grupp '+c.n+'/5 · Tank '+(c.tank?'✓':'✗')+' · Helare '+(c.heal?'✓':'✗')+' · Skada '+Math.min(3,c.dmg)+'/3'}
/* klassen Priest */
CL.prast={n:'Priest',col:'#e6e2d6',hp:48,mp:52,dmg:7.5,rng:380,cd:.5,sc:20,w:'Stav',st:'bolt',bc:'#fff3b0',gc:'#ffd84a',sk:'Helig eld',d:'Ljus och skugga. Helig eld bränner fienden och läker dig och den i gruppen som behöver det mest.'};
PCN.prast='#f4f1ff';
SPEC.prast=[{k:'ljus',n:'Helig',r:'heal'},{k:'disc',n:'Disciplin',r:'heal'},{k:'skuggpr',n:'Skugga',r:'dmg'}];
AB.prast=[{n:'Kraftord: Sköld',lvl:10,mp:16,cd:14,t:'buff',k:'dr',v:.6,dur:5},{n:'Bön om läkning',lvl:20,mp:24,cd:14,t:'grpheal',f:.3}];
SAB.ljus={n:'Helande ström',mp:20,cd:6,t:'allyheal',f:.42};SAB.disc={n:'Botgöring',mp:22,cd:10,t:'grpheal',f:.22,dr:1};SAB.skuggpr={n:'Sinnesplåga',mp:18,cd:7,t:'dot',range:420,deb:'burn',m:1.4,dd:6};
CLP.prast={n:'Tro',d:'+15 % läkning och +10 % mana'};CLW.prast=['Stav','Klubba'];RSET.prast='Gryningsprästens';LSET.prast='Serafens';ULTN.prast='Gudomlig hymn';
UT.prast={n:'Ljussprång',lvl:8,mp:12,cd:12,t:'leap',range:280,m:0,el:'holy',aim:1};
Object.assign(ICON,{'Helig eld':['holy','sun'],'Kraftord: Sköld':['holy','shield'],'Bön om läkning':['holy','cross'],'Helande ström':['holy','cross'],'Botgöring':['holy','star'],'Sinnesplåga':['shadow','eye'],'Ljussprång':['holy','wing']});
/* stats: tank och priest */
const _v11StR=v11St;v11St=function(o){_v11StR(o);if(!hero)return;const r=myRole();
 if(r==='tank'){o.mhp=Math.round(o.mhp*1.15);o.def=Math.round(o.def*1.3);if(hasShield())o.block=Math.min(.55,(o.block||0)+.12)}
 if(r==='heal')o.mmp=Math.round(o.mmp*1.15);
 if(hero.cls==='prast'){o.healm+=.15;o.mmp=Math.round(o.mmp*1.1)}};
/* utseende: sköld och roll syns för andra */
const _lkFullR=lkFull;lkFull=function(){const o=_lkFullR();if(hero){o.ro=myRole();if(hasShield())o.sh=1}return o};
const _fixLookR=fixLook;fixLook=function(l){const o=_fixLookR(l);if(l&&typeof l==='object'){if(ROLN[l.ro])o.ro=l.ro;if(l.sh)o.sh=1}return o};
/* läkning till gruppen */
function healParty(f,beam){let n=0;if(room&&P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-P.x,q.y-P.y)>450)continue;
 room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{});if(beam)fx.push({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#fff3b0',t:.45,m:.45});pop(q.x,q.y-70,'Läkt','#7dff9a');n++}if(n)cntAdd('heals');return n}
function lowestAlly(){let best=null,bh=.9;if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-P.x,q.y-P.y)>450)continue;if(q.hp<bh){bh=q.hp;best=q}}return best}
const _castAbR=castAb;castAb=function(ab){
 if(ab.t==='grpheal'){heal(ab.f*S.healm);healParty(ab.f*S.healm,1);if(ab.dr)setBuff('dr',.7,4);fx.push({k:'ring',x:P.x,y:P.y,r:120,c:'#fff3b0',t:.6,m:.6});pop(P.x,P.y-74,ab.n,'#fff3b0');thrHeal(S.mhp*ab.f*S.healm);return}
 const r=_castAbR(ab);if(ab.taunt&&r!==false)taunt();return r};
/* priestens grundförmåga */
const _skillR=skill;skill=function(ab){if(!hero||hero.cls!=='prast')return _skillR(ab);
 if(P.scd>0||P.dead>0)return;if(P.db.silence){msg('Du är tystad');return}const sc=ab?ab.mp:CL.prast.sc;if(P.mp<sc){msg('Inte nog med mana');P.scd=.4;return}
 const t=nearest(440);actBreak();P.mp-=sc;P.scd=(ab?ab.cd:.9)*S.cdm;P.swing=.3;P.swc++;snd('cast');const D=dmgNow()*S.abm;
 if(t){P.face=Math.atan2(t.y-P.y,t.x-P.x);fx.push({k:'beam',x1:P.x,y1:P.y-20,x2:t.x,y2:t.y-20,c:'#ffd84a',t:.4,m:.4});if(t.id)pvpHit(t,D*2.1);else{hitMob(t,D*2.1);if(!t.dead)applyDeb(t,'burn',3,D*.3)}}
 heal(.12*S.healm);const a=lowestAlly();if(a&&room){room.emit('heal',{to:a.id,f:Math.min(.8,.14*S.healm)}).catch(()=>{});fx.push({k:'beam',x1:P.x,y1:P.y-20,x2:a.x,y2:a.y-20,c:'#fff3b0',t:.4,m:.4})}
 fx.push({k:'ring',x:P.x,y:P.y,r:60,c:'#fff3b0',t:.4,m:.4})};
/* ---------- threat ---------- */
SAB.skydd.taunt=1;SAB.hamnd.taunt=1;
const _hitMobR=hitMob;hitMob=function(m,d,o){const b=m.myDmg||0;_hitMobR(m,d,o);const dd=(m.myDmg||0)-b;if(dd>0)m.lth=(m.lth||0)+dd*THRM[myRole()]};
function thrHeal(v){if(!Z)return;for(const m of mobs)if(!m.dead&&m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)<600)m.lth=(m.lth||0)+v*.5/Math.max(1,mobs.length>6?3:1)}
const _healR=heal;heal=function(f){if(pvpCtx())f*=.7;const b=P.hp;_healR(f);thrHeal(Math.max(0,P.hp-b))};
function pvpCtx(){return !!Z&&(Z.z==='bg'||Z.z==='larena'||inArena(P.x,P.y)||!!P.duel||performance.now()-(P.pvpT||-1e9)<8000)}
function taunt(){const now=performance.now();let n=0;for(const m of mobs){if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>230)continue;let mx=0;for(const k in m.pth||{})mx=Math.max(mx,m.pth[k]);m.lth=Math.max(m.lth||0,mx*1.3+50);m.tauntL=now+4000;m.tauntP=null;m.aggro=1;n++;if(m.cid&&room)room.emit('mob',{z:Z.z,c:m.cid,tt:1}).catch(()=>{})}
 if(room)for(const q of pvpTargets())if(Math.hypot(q.x-P.x,q.y-P.y)<230)room.emit('social',{to:q.id,op:'taunt'}).catch(()=>{});
 pop(P.x,P.y-92,n?'Hån! ('+n+')':'Hån!','#ff9a4a');fx.push({k:'ring',x:P.x,y:P.y,r:230,c:'#ff9a4a',t:.5,m:.5})}
const _onMobR=onMob;onMob=function(msg2){const d=msg2.data||{};if(!msg2.sameTab&&Z&&hero&&d.z===Z.z&&!d.k){const c=String(d.c||'').slice(0,40),mob=c&&mobs.find(x=>x.cid===c);
  if(d.tt){if(mob&&!mob.dead){mob.tauntP=msg2.peer;mob.tauntPT=performance.now()+4000;mob.tauntL=0;mob.aggro=1}return}
  const dd=Math.max(0,Math.min(1e6,num(d.d)));if(mob&&dd>0){const q=peers.get(msg2.peer);(mob.pth=mob.pth||{})[msg2.peer]=(mob.pth[msg2.peer]||0)+dd*THRM[peerRole(q)]}}
 return _onMobR(msg2)};
const _onSocialR=onSocial;onSocial=function(m){const d=m.data||{};if(d.op==='taunt'){if(d.to===myLab&&!m.sameTab&&hero){P.tauntBy=m.peer;P.tauntT=performance.now()+3000;msg('Du blev hånad!')}return}return _onSocialR(m)};
const _pvpHitR=pvpHit;pvpHit=function(q,d){if(P.tauntBy&&performance.now()<P.tauntT&&q.id!==P.tauntBy)d*=.5;if(myRole()==='tank')d*=.8;return _pvpHitR(q,d)};
const _hurtPR=hurtP;hurtP=function(d,pvp,src){if(pvp)P.pvpT=performance.now();return _hurtPR(d,pvp,src)};
let thrFake=0;const _applyPDebR=applyPDeb;applyPDeb=function(k){if(thrFake)return;return _applyPDebR(k)};
function thrPick(m){if(!P.party||!m.aggro)return null;const now=performance.now();if(m.tauntL>now){m.tk='';return null}
 if(m.tauntP&&m.tauntPT>now){const q=peers.get(m.tauntP);if(q&&!q.dead&&q.z===Z.z){m.tk=m.tauntP;return q}}
 const cur=m.tk||'';let best='',bt=P.dead>0?-1:(m.lth||0);
 for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-m.x,q.y-m.y)>700)continue;const t=(m.pth&&m.pth[x.p])||0;if(t>bt){bt=t;best=x.p}}
 if(best!==cur){const ct=cur?((m.pth&&m.pth[cur])||0):(P.dead>0?-1:(m.lth||0)),cq=cur?peers.get(cur):null,valid=cur?(cq&&!cq.dead&&cq.z===Z.z):P.dead<=0;if(valid&&bt<ct*1.1)best=cur}
 m.tk=best;return best?peers.get(best):null}
const _mobAIR=mobAI;mobAI=function(m,dt){if(!P.party||m.dead||!Z)return _mobAIR(m,dt);const tg=thrPick(m);if(!tg)return _mobAIR(m,dt);
 const sx=P.x,sy=P.y,sg=P.god,ss=P.stealth,sd=P.dead;P.x=tg.x;P.y=tg.y;P.god=true;P.stealth=false;P.dead=0;thrFake=1;
 try{_mobAIR(m,dt)}finally{P.x=sx;P.y=sy;P.god=sg;P.stealth=ss;P.dead=sd;thrFake=0}};
/* ---------- svårighet i dungeons efter grupp ---------- */
const _mkMobR=mkMobFrom;mkMobFrom=function(t,lv,x,y,o){const m=_mkMobR(t,lv,x,y,o);if(Z&&isDung(Z.z)&&!m.dummy){const g2=groupMul();m.mhp=Math.round(m.mhp*g2.hp);m.hp=Math.round(m.hp*g2.hp);m.dmg*=g2.dmg;m.gmu=g2;if(g2.full){m.xp=Math.round(m.xp*1.25);m.fullG=1}}return m};
let compK='',compT=0;
function compTick(dt){compT-=dt;if(compT>0||!Z||!hero)return;compT=2;if(!isDung(Z.z)){compK='';return}const c=groupComp(),g2=groupMul(c),k=c.n+'|'+c.tank+'|'+c.heal+'|'+c.dmg;if(k===compK)return;
 const first=!compK;compK=k;for(const m of mobs){if(m.dead||!m.gmu||m.aggro)continue;const f=g2.hp/m.gmu.hp;m.mhp=Math.round(m.mhp*f);m.hp=Math.round(m.hp*f);m.dmg*=g2.dmg/m.gmu.dmg;m.xp=Math.round(m.xp*((g2.full?1.25:1)/(m.gmu.full?1.25:1)));m.fullG=g2.full;m.gmu=g2}
 msg(compTxt(c)+(c.full?' · Full grupp: +25 % loot och erfarenhet':' · Fienderna är '+(g2.dmg>1?'farligare':'tåliga')+(first?' utan full grupp':'')))}
function gxState(){if(!hero||P.dead>0)return null;if(typeof FG!=='undefined'&&FG&&FG.f)return{gx:'reel',x:FG.f.x,y:FG.f.y};
 if(chan&&chan.k==='node'&&chan.n)return{gx:chan.n.ore?'mine':'herb',x:chan.n.x,y:chan.n.y};if(chan&&chan.k==='fish'&&chan.f)return{gx:'fish',x:chan.f.x,y:chan.f.y};return null}
let gxPh=0;
const _lkFullGX=lkFull;lkFull=function(){const o=_lkFullGX();const st=gxState();if(st){o.gx=st.gx;o.gt=[Math.round(st.x-P.x),Math.round(st.y-P.y)];o.nw=1;P.face=Math.atan2(st.y-P.y,st.x-P.x);
  if(st.gx==='mine'){const ph=(performance.now()/1000/.65)%1;if(gxPh<.72&&ph>=.72){snd('pick');addShake(1.5)}gxPh=ph}}return o};
const _fixLookGX=fixLook;fixLook=function(l){const o=_fixLookGX(l);if(l&&typeof l==='object'&&['herb','mine','fish','reel'].includes(l.gx)){o.gx=l.gx;o.nw=1;const t=Array.isArray(l.gt)?l.gt:[0,0];o.gt=[Math.max(-300,Math.min(300,num(t[0]))),Math.max(-300,Math.min(300,num(t[1])))]}return o};
const _sndGX=snd;snd=function(k){if(k!=='pick')return _sndGX(k);if(!AC||!SETG.sfx)return;try{const t=AC.currentTime;for(const [fq,f2,ty,v,d] of [[1900,900,'triangle',.08,.12],[260,120,'square',.05,.08]]){const o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(fq,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+d+.05)}}catch(e){}};
const _travelR=travel;travel=function(to,o){if(to==='larena'&&hero&&P.party){let h=myRole()==='heal'?1:0;for(const x of P.party.mem){if(x.p===myLab)continue;if(peerRole(peers.get(x.p))==='heal')h++}if(h>1){msg('Lagarenan: högst 1 helare per lag');return}}return _travelR(to,o)};
const _rewardR=reward;reward=function(m,shared){const was=m.rewarded;_rewardR(m,shared);if(!was&&m.fullG&&Math.random()<.25){const j=()=>(Math.random()-.5)*(m.r*2+20);loot.push({x:m.x+j(),y:m.y+j(),k:'sak',it:mkItem(m.lv,.2,hero.cls)})}};
const _v11StTickR=typeof v5Tick==='function'?v5Tick:null;
if(_v11StTickR)v5Tick=function(dt){_v11StTickR(dt);try{compTick(dt)}catch(e){}};

/* =================== mus + tangentbord på dator, bättre handkontroll =================== */
let lastIn='touch',padAimDir=null,MM=null,mmAtk=0,rAtk=0;
const mouseOn=()=>lastIn==='mouse'&&!!mouseW;
function mobAt(w){let best=null,bd=1e9;for(const m of targets()){if(m.dead)continue;const d=Math.hypot(m.x-w.x,m.y-20-w.y);if(d<(m.r||16)+26&&d<bd){bd=d;best=m}}return best}
function lineClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/16);for(let i=1;i<=n;i++){const t=i/n;if(blocked(x0+(x1-x0)*t,y0+(y1-y0)*t,P.r))return false}return true}
let prevB=0,spAct=0;
/* mellanslag: plocka ört, fiska, öppna kista och prata när du står vid något, annars anfall */
addEventListener('keydown',e=>{if(e.key!==' '||!hero||typing()||GM.on)return;if(spAct){if(e.preventDefault)e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();return}
 if(e.preventDefault)e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(e.repeat)return;spAct=1;if(ACT&&ACT.k!=='mon')doAct();else{let best=null,bd=90;for(const l of loot){const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<bd){bd=d;best=l}}if(best){if(pick(best)){best.gone=1;loot=loot.filter(l=>!l.gone)}else{fullMsg=0;pick(best)}}}},true);
addEventListener('keyup',e=>{if(e.key===' ')spAct=0},true);

function leftDown(e){{const w0=gmWorld(e.clientX,e.clientY),q0=typeof peerAt==='function'?peerAt(w0.x,w0.y):null;if(q0){peerMenu(q0,e.clientX,e.clientY);return}}if(tapLoot(e))return;autoCancel();const w=gmWorld(e.clientX,e.clientY);MM={hold:true,x:w.x,y:w.y};fx.push({k:'ring',x:w.x,y:w.y,r:16,c:'#ffd97a',t:.35,m:.35})}
function leftUp(){if(!MM)return;MM.hold=false;if(!MM.mob&&Z){const d=Math.hypot(MM.x-P.x,MM.y-P.y);if(d>40&&!lineClear(P.x,P.y,MM.x,MM.y)){const p=bfs(MM.x,MM.y);if(p&&p.length){MM.path=p;MM.i=0}}}}
/* musknapparna kan tryckas samtidigt: vänster går, höger slår */
function mouseBtns(e,bt){if(!hero||GM.on){prevB=bt;return}const was=prevB;prevB=bt;
 if((bt&1)&&!(was&1))leftDown(e);if(!(bt&1)&&(was&1))leftUp();
 if((bt&2)&&!(was&2)){rAtk=1;atkHeld=1}if(!(bt&2)&&(was&2)){rAtk=0;if(!mmAtk)atkHeld=0}
 if((bt&4)&&!(was&4))roll()}
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){lastIn='touch';return}
 if(!hero||GM.on)return;lastIn='mouse';mouseW={cx:e.clientX,cy:e.clientY};e.preventDefault();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(_){}mouseBtns(e,e.buttons)},true);
cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;lastIn='mouse';if(hero&&!GM.on)cv.style.cursor='crosshair';if(e.buttons!==prevB)mouseBtns(e,e.buttons);if(MM&&MM.hold&&!MM.mob){const w=gmWorld(e.clientX,e.clientY);MM.x=w.x;MM.y=w.y}},true);
cv.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')return;e.stopImmediatePropagation();mouseBtns(e,e.buttons)},true);
addEventListener('blur',()=>{prevB=0;rAtk=0;if(MM)MM.hold=false});
function mouseSteer(){if(!MM||!hero)return null;if(P.dead>0){MM=null;return null}
 if(MM.mob){const m=MM.mob;if(m.dead||!mobs.includes(m)&&m!==BM){MM=null;return null}const c=cs(),dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy),rg=c.st==='m'?c.rng+(m.r||16)-8:c.rng-20;
  if(d>rg){if(mmAtk){mmAtk=0;if(!rAtk)atkHeld=0}return[dx/d,dy/d]}
  P.face=Math.atan2(dy,dx);if(!mmAtk){mmAtk=1;atkHeld=1;if(MM.sw==null)MM.sw=P.swc}if(!MM.hold&&P.swc>MM.sw){MM=null;mmAtk=0;if(!rAtk)atkHeld=0}return null}
 let tx=MM.x,ty=MM.y;if(MM.path){const w=MM.path[MM.i];if(w){if(Math.hypot(w.x-P.x,w.y-P.y)<14){MM.i++;return mouseSteer()}tx=w.x;ty=w.y}}
 const dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy);if(d<10&&(!MM.path||MM.i>=MM.path.length)){if(!MM.hold)MM=null;return null}if(d<10)return null;return[dx/d,dy/d]}
const _updateM=update;update=function(dt,now){
 if(MM&&(keys.has('w')||keys.has('a')||keys.has('s')||keys.has('d')||keys.has('arrowup')||keys.has('arrowdown')||keys.has('arrowleft')||keys.has('arrowright')||(joy&&joy.id!=='mouse'))){MM=null;if(mmAtk){mmAtk=0;if(!rAtk)atkHeld=0}}
 const dir=mouseSteer();if(dir){joy={id:'mouse',ox:0,oy:0,dx:dir[0]*56,dy:dir[1]*56}}else if(joy&&joy.id==='mouse')joy=null;
 return _updateM(dt,now)};
function faceMouse(){if(!mouseW||!hero)return;const w=gmWorld(mouseW.cx,mouseW.cy);P.face=Math.atan2(w.y-P.y,w.x-P.x);P.lock=.35}
const KBK={act:'Space',bAtk:'H-klick',bA0:'1',bA1:'2',bA2:'3',bA3:'4',bA4:'5',bRace:'T',bRoll:'Shift',bPar:'X',bUlt:'U',bQk:'Z',bPot:'E',bBag:'I',bMap:'M',bMount:'R',bForm:'G',bChat:'Enter',bEmo:'V',bSoc:'O'};
function kbTick(){try{kbTick0()}catch(e){}}
function kbTick0(){const pc=lastIn==='mouse'||lastIn==='key';document.body.classList.toggle('pc',pc);if(!pc)return;
 for(const id in KBK){const b=$('#'+id);if(!b)continue;let k=b.querySelector(':scope>.kb');if(!k){k=el('span',{className:'kb',textContent:KBK[id]});b.append(k)}
  }}
try{if(matchMedia('(hover:hover) and (pointer:fine)').matches)lastIn='mouse'}catch(e){}
setInterval(kbTick,1000);
const _aimC=aim;aim=function(range){if(MM&&MM.mob&&!MM.mob.dead&&hero){P.face=Math.atan2(MM.mob.y-P.y,MM.mob.x-P.x);P.lock=.35;return MM.mob}if(mouseOn()&&hero&&P.dead<=0){faceMouse();return nearest(range)}if(lastIn==='pad'&&padAimDir!=null){P.face=padAimDir;P.lock=.35;return nearest(range)}return _aimC(range)};
addEventListener('keydown',()=>{if(lastIn==='touch'||lastIn==='pad'){lastIn=mouseW?'mouse':'key';kbTick()}},true);
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&lastIn!=='touch'){lastIn='touch';kbTick()}},true);
/* handkontroll: höger spak siktar, fler knappar, B stänger menyer */
let padPrev2=[];
const _padPollC=padPoll;padPoll=function(){let gp=null;try{const L=navigator.getGamepads?navigator.getGamepads():[];for(const p of L)if(p&&p.connected){gp=p;break}}catch(e){}if(!gp||!hero)return;
 const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),edge=i=>b(i)&&!padPrev2[i],any=gp.buttons.some(x=>x.pressed)||Math.hypot(gp.axes[0]||0,gp.axes[1]||0)>.3;if(any)lastIn='pad';
 const rx=gp.axes[2]||0,ry=gp.axes[3]||0;padAimDir=Math.hypot(rx,ry)>.35?Math.atan2(ry,rx):null;if(padAimDir!=null&&!(atkHeld||P.swing>0)){P.face=padAimDir;P.lock=.2}
 if(pnlK&&edge(1)){closePnl();padPrev2=gp.buttons.map(x=>x.pressed);gp.buttons[1]&&(padPrev[1]=true);return}
 _padPollC();
 if(edge(14)&&typeof ultUse==='function')ultUse();if(edge(15))doAct();if(edge(10)&&typeof parry==='function')parry();if(edge(11)&&typeof qkUse==='function')qkUse();
 padPrev2=gp.buttons.map(x=>x.pressed)};
PANELS.ctrl=T2=>{T2.textContent='Kontroller';const R=(a,b)=>LI(a,b,'');
 pnlB.append(H3('Dator · mus och tangentbord'),el('div',{className:'list'},R('W A S D / piltangenter','Gå (avbryter musens gång)'),R('Vänster musknapp','Gå dit du klickar · håll in för att styra'),R('1 2 3 4 5','Förmågorna · siktade förmågor hamnar vid muspekaren'),R('Höger musknapp (håll in)','Slå mot muspekaren · håll in båda musknapparna för att gå och slå samtidigt'),R('Mellanslag','Plocka upp, plocka örter, bryta malm, fiska, öppna kistor och prata · slår aldrig (F fungerar också)'),R('Klicka på föremål','Plocka upp'),R('Mittenknapp eller Shift','Rulla undan'),R('C','Karaktärsfönstret: utrustning, egenskaper, färdigheter, rykte och valuta'),R('U','Ultimat förmåga'),R('X','Parera'),R('Z','Snabbplats'),R('E','Läkedryck'),R('T','Rasförmåga'),R('F','Prata / plocka upp / interagera'),R('R','Riddjur'),R('I eller B','Väskan'),R('M','Kartan'),R('O','Vänner och socialt'),R('V','Emotes'),R('Enter','Chatt'),R('Esc','Stäng fönster')));
 pnlB.append(H3('Handkontroll (Xbox / PlayStation)'),el('div',{className:'list'},R('Vänster spak','Gå'),R('Höger spak','Sikta'),R('A / ✕ (håll in)','Anfall'),R('B / ◯','Rulla · stänger fönster'),R('X / ▢','Klassförmågan'),R('Y / △','Förmåga 2'),R('LB / L1','Förmåga 3'),R('RB / R1','Specförmåga'),R('RT / R2','Förmåga 5'),R('LT / L2','Rasförmåga'),R('Pil upp','Riddjur'),R('Pil ner','Läkedryck'),R('Pil vänster','Ultimat förmåga'),R('Pil höger','Interagera / plocka upp'),R('L3 / R3','Parera / snabbplats'),R('Start / Options','Väskan'),R('Select / Share','Kartan')))};

/* =================== figurer i blockstil: framifrån, enkla former, tjocka konturer =================== */
const _drawHeroOld=drawHero;
function cbRR(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function cbF(c,lw){g.fillStyle=c;g.fill();g.strokeStyle=OL;g.lineWidth=lw||2;g.stroke()}
function cbLimb(x,y,a,len,w,col,hand,hcol,lw){const ex=x+Math.sin(a)*len,ey=y+Math.cos(a)*len;g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||2)*2;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();
 if(hand){g.beginPath();g.arc(ex,ey,hand,0,7);cbF(hcol||col,lw)}return[ex,ey]}
/* vapen i blockstil, ritas längs +x från handen */
function cbWeapon(wb,wr,lk,tm,c){const rc=wr>=2?RAR[wr].c:null,metal=rc?shadeC(rc,.35):'#c3cdd8',metalS=rc?shadeC(rc,-.15):'#8b98a8',wood='#7a3f1e';const pts=[];
 const handle=(l,w)=>{cbRR(-4,-w/2,l+4,w,w/2);cbF(wood,1.6)};
 if(wb==='Svärd'){handle(6,3.2);cbRR(5,-4.8,3,9.6,1.2);cbF(metalS,1.6);g.beginPath();g.moveTo(8,-2.6);g.lineTo(26,-2.6);g.lineTo(30,0);g.lineTo(26,2.6);g.lineTo(8,2.6);g.closePath();cbF(metal,1.7);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(9,-1.6,16,1.1);g.beginPath();g.arc(-4.6,0,2.2,0,7);cbF(metalS,1.4);for(let i=0;i<5;i++)pts.push([10+i*4.5,0])}
 else if(wb==='Yxa'){handle(26,3.2);g.beginPath();g.moveTo(16,-2);g.quadraticCurveTo(20,-11,27,-13);g.quadraticCurveTo(25,-1,27,11);g.quadraticCurveTo(20,9,16,2);g.closePath();cbF(metal,1.7);g.fillStyle=metalS;g.fillRect(15,-2.6,6,5.2);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(24.5,-8,1.3,15);pts.push([22,-8],[25,0],[22,8])}
 else if(wb==='Klubba'){handle(18,3.2);g.beginPath();g.arc(22,0,6.4,0,7);cbF(metalS,1.7);g.fillStyle=metal;for(let i=0;i<6;i++){const an=i*1.047+.3;g.beginPath();g.moveTo(22+Math.cos(an)*5,Math.sin(an)*5);g.lineTo(22+Math.cos(an)*10,Math.sin(an)*10);g.lineTo(22+Math.cos(an+.35)*5,Math.sin(an+.35)*5);g.closePath();cbF(metal,1.3)}g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.arc(20,-2,2,0,7);g.fill();pts.push([22,0])}
 else if(wb==='Dolk'){handle(4,3);cbRR(3.5,-3.6,2.4,7.2,1);cbF(metalS,1.4);g.beginPath();g.moveTo(6,-2);g.lineTo(16,-1.2);g.lineTo(19,0);g.lineTo(16,1.2);g.lineTo(6,2);g.closePath();cbF(metal,1.6);pts.push([10,0],[15,0])}
 else if(wb==='Glaiv'){handle(5,3);g.beginPath();g.moveTo(4,-3);g.quadraticCurveTo(16,-14,26,-6);g.quadraticCurveTo(16,-8,8,0);g.quadraticCurveTo(16,8,26,6);g.quadraticCurveTo(16,14,4,3);g.closePath();cbF(rc?metal:'#9fe09a',1.6);pts.push([16,-8],[22,-6],[16,8],[22,6])}
 else if(wb==='Båge'){g.save();g.rotate(-Math.PI/2);g.lineCap='round';g.strokeStyle=OL;g.lineWidth=5;g.beginPath();g.arc(0,-6,17,.35,Math.PI-.35);g.stroke();g.strokeStyle=rc||wood;g.lineWidth=2.8;g.stroke();
  const a0=.35,x1=Math.cos(a0)*17,y1=-6+Math.sin(a0)*17;g.strokeStyle='#efe6d2';g.lineWidth=.9;g.beginPath();g.moveTo(x1,y1);g.lineTo(-x1,y1);g.stroke();g.restore();pts.push([0,0])}
 else if(wb==='Stav'){cbRR(-10,-1.9,40,3.8,1.9);cbF(wood,1.6);g.strokeStyle='#d9a441';g.lineWidth=1.2;for(const x of [-2,8,18])g.beginPath(),g.moveTo(x,-2),g.lineTo(x+2,2),g.stroke();
  const oc=wr>=2?RAR[wr].c:(c.gc||'#8fb0ff');g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7+Math.sin(tm*3)*.2;g.drawImage(spr(oc),20,-14,28,28);g.restore();g.beginPath();g.arc(34,0,5,0,7);cbF(shadeC(oc,.35),1.5);g.fillStyle='#fff';g.beginPath();g.arc(32.5,-1.6,1.5,0,7);g.fill();pts.push([34,0])}
 else{handle(6,3.2);g.beginPath();g.moveTo(8,-2.4);g.lineTo(24,-2.4);g.lineTo(27,0);g.lineTo(24,2.4);g.lineTo(8,2.4);g.closePath();cbF(metal,1.6)}
 if(lk.wf&&typeof wfx==='function'&&pts.length)wfx(lk.wf,pts,tm)}
/* hjälmar och huvudbonader */
function cbHat(h,col,rare,tm,back,lk){const hc=rare||col;
 if(h==='Hjälm'){g.beginPath();g.moveTo(-12.6,-3);g.quadraticCurveTo(-13.4,-17.5,0,-17.8);g.quadraticCurveTo(13.4,-17.5,12.6,-3);g.closePath();cbF(lk.set?col:'#6b7282',2);
  cbRR(-13.2,-6,26.4,5,2.4);cbF(lk.set?shadeC(col,.3):'#a9b8cf',1.8);g.fillStyle='#e8eef8';for(const x of [-9.5,-5,-.5,4,8.5]){g.beginPath();g.arc(x,-3.5,.9,0,7);g.fill()}
  if(!back){cbRR(-1.8,-17,3.6,13,1.6);cbF(lk.set?shadeC(col,.3):'#a9b8cf',1.6);g.fillStyle='#e8eef8';for(const y of [-14,-10.5,-7]){g.beginPath();g.arc(0,y,.8,0,7);g.fill()}}
  if(rare){g.fillStyle=rare;g.beginPath();g.moveTo(-3,-17.5);g.quadraticCurveTo(0,-26,6,-24);g.quadraticCurveTo(2,-20,3,-17.5);g.closePath();cbF(rare,1.4)}
  if(lk.set==='g'||lk.vh){for(const s of [-1,1]){g.beginPath();g.moveTo(s*11,-11);g.quadraticCurveTo(s*20,-14,s*19,-26);g.quadraticCurveTo(s*15,-18,s*9,-15);g.closePath();cbF('#efe3c4',1.6)}}}
 else if(h==='Huva'){g.beginPath();g.moveTo(-14,8);g.quadraticCurveTo(-15.5,-20,0,-20);g.quadraticCurveTo(15.5,-20,14,8);g.lineTo(9.5,8);g.quadraticCurveTo(11,-9,0,-11);g.quadraticCurveTo(-11,-9,-9.5,8);g.closePath();cbF(hc||'#3a3036',2);
  if(back){g.beginPath();g.ellipse(0,-4,14,14,0,0,7);cbF(hc||'#3a3036',2)}g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(-9.5,8);g.quadraticCurveTo(-11,-9,0,-11);g.quadraticCurveTo(-7,-6,-7,8);g.closePath();g.fill()}
 else if(h==='Spetshatt'){const sw=Math.sin(tm*1.5)*1.5;g.beginPath();g.ellipse(0,-9,19,4.5,0,0,7);cbF(hc||'#5b3fa8',2);g.beginPath();g.moveTo(-11,-10);g.quadraticCurveTo(-6,-26,2+sw,-36);g.quadraticCurveTo(4,-30,14+sw,-31);g.quadraticCurveTo(7,-24,11,-10);g.closePath();cbF(hc||'#5b3fa8',2);
  cbRR(-11.5,-14.5,23,5,1.6);cbF('#e2b53a',1.6);cbRR(-2.6,-15,5.2,6,1);cbF('#5ad6c8',1.2)}}
/* hår bakom huvudet */
function cbHairBack(hs,col,colS,tm,mv,back){if(hs===1){const sw=mv?Math.sin(tm*10)*.8:0;cbRR(-12.5,-12,25,24+sw,[4,4,6,6]);cbF(colS,2)}
 else if(hs===2){const sw=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6;g.beginPath();g.ellipse(-12+sw,-2,4,8,.3,0,7);cbF(col,1.8);g.fillStyle='#d9a441';g.fillRect(-11.5,-9,3,2.6)}}
/* hår ovanpå */
function cbHairTop(hs,col,colS,colH,back){if(hs===4)return;
 if(hs===3){g.beginPath();g.moveTo(-3,-12);for(let i=0;i<5;i++){g.lineTo(-4+i*2,-20-Math.sin(i*1.3)*2);g.lineTo(-3+i*2,-12.5)}g.closePath();cbF(col,1.6);return}
 if(back){g.beginPath();g.roundRect(-12,-13,24,hs===1?26:16,[8,8,4,4]);cbF(col,2);return}
 g.beginPath();g.moveTo(-12,-1);g.quadraticCurveTo(-13,-13.5,0,-13.8);g.quadraticCurveTo(13,-13.5,12,-1);g.lineTo(10.5,-2);g.lineTo(9.6,-7);g.quadraticCurveTo(3,-5,1,-8.5);g.quadraticCurveTo(-4,-5,-9.6,-7);g.lineTo(-10.5,-2);g.closePath();cbF(col,2);
 g.strokeStyle=colH;g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.moveTo(-5,-12);g.quadraticCurveTo(0,-13.2,5,-12);g.stroke();
 if(hs===1){cbRR(-13,-6,4.4,17,2.2);cbF(col,1.8);cbRR(8.6,-6,4.4,17,2.2);cbF(col,1.8)}}
/* skägg */
function cbBeard(bd,col,colS){if(bd===1){g.beginPath();g.moveTo(-10,1);g.quadraticCurveTo(-10,10,0,11);g.quadraticCurveTo(10,10,10,1);g.quadraticCurveTo(6,4,3,4);g.lineTo(-3,4);g.quadraticCurveTo(-6,4,-10,1);g.closePath();cbF(col,1.8)}
 else if(bd===2){g.beginPath();g.moveTo(-11.5,-2);g.quadraticCurveTo(-14,13,-6,17);g.quadraticCurveTo(0,20,6,17);g.quadraticCurveTo(14,13,11.5,-2);g.quadraticCurveTo(8,4,3,4.5);g.lineTo(-3,4.5);g.quadraticCurveTo(-8,4,-11.5,-2);g.closePath();cbF(col,2);
  g.strokeStyle=colS;g.lineWidth=1;g.beginPath();g.moveTo(-5,7);g.quadraticCurveTo(-6,12,-3,15);g.moveTo(5,7);g.quadraticCurveTo(6,12,3,15);g.moveTo(0,9);g.lineTo(0,16);g.stroke()}
 else if(bd===3){g.beginPath();g.moveTo(-10,1);g.quadraticCurveTo(-10,8,0,9);g.quadraticCurveTo(10,8,10,1);g.quadraticCurveTo(5,4,0,4);g.quadraticCurveTo(-5,4,-10,1);g.closePath();cbF(col,1.8);for(const x of [-3.5,3.5]){cbRR(x-1.8,7,3.6,10,1.8);cbF(col,1.4);g.fillStyle='#d9a441';g.fillRect(x-2,14.5,4,2.4)}}
 if(bd>=1){g.beginPath();g.moveTo(-7,3.2);g.quadraticCurveTo(-3.5,1,0,2.4);g.quadraticCurveTo(3.5,1,7,3.2);g.quadraticCurveTo(3.5,5.4,0,4);g.quadraticCurveTo(-3.5,5.4,-7,3.2);g.closePath();cbF(col,1.4)}}
/* själva figuren */
drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const c=CL[cls]||CL.krigare,rc=RC[race]||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1;
 g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.au&&!dead)drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo||lk.fo?24:13,4.5,0,0,7);g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 let mv=false;if(ref){if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=tm}mv=tm-(ref._mvt||-9)<.12}
 const em=lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.22);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);if(em==='buga')g.rotate(L*.42);
 const mounted=!!(lk.mo&&!dead),GX=!dead&&!mounted&&lk.gx?lk.gx:'',sit=(em==='sitt'||GX==='herb')&&!mounted,sk=!!lk.sk&&!mounted&&!dead;
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else drawMount(lk.mo,L,wk,tm);g.translate(0,-18)}
 if(rc.sh)g.scale(rc.sh>1?1.02:1.08,rc.sh);
 const sinf=Math.sin(f),back=sinf<-.55&&!mounted,front=sinf>.55||mounted,side=!back&&!front,fa=Math.atan2(sinf,Math.abs(Math.cos(f))+.0001);
 const bb=ap[5]|0;g.scale(L*(bb===1?.9:bb===2?1.12:1)*(fem?.95:1),bb===1?1.03:1);
 const so=lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const run=mv&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,ph=wk,bob=mv?-Math.abs(Math.sin(ph))*1.6:Math.sin(tm*2.2)*.5;
 g.translate(0,bob);if(sk){g.translate(0,3);g.rotate(-.25)}if(sit)g.translate(0,6);
 if(lk.rl!=null&&!mounted){const rp=lk.rl;g.translate(0,-14-Math.sin(rp*Math.PI)*6);g.rotate(rp*Math.PI*2);g.scale(.85,.85);g.translate(0,14)}
 if(spin>0){g.scale(Math.cos(spin*28),1)}
 // färger
 const ac=so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#6e5440',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=lk.a==='Klädnad'&&!so;
 const pants=robe?shadeC(ac,-.45):'#5a4a40',bootc=so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.18),hcol=HC[ap[1]]||'#5a3a22',hs=ap[0]|0,hcolS=shadeC(hcol,-.3),hcolH=shadeC(hcol,.35);
 const glove=lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:skin;
 const xt=lk.x||(lk.a==='Pansar'?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6'));
 const gl=lk.gl|0,GW=b=>{if(gl&b&&!SETG.lowfx){g.shadowColor='#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3}};
 // vingar och mantel bakom
 const cape=()=>{if(lk.m==null)return;let cc=so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(3,lk.m)];if(lk.im){const h=(tm*60)%360;cc='hsl('+h+',75%,62%)'}const wv=mv?Math.sin(tm*12)*2:Math.sin(tm*2)*.8;
  g.beginPath();g.moveTo(-8,-26);g.lineTo(8,-26);g.lineTo(11+wv*.3,-3+wv);g.quadraticCurveTo(0,0,-11-wv*.3,-3-wv);g.closePath();cbF(W||cc,2);g.strokeStyle=lk.m>=2?RAR[Math.min(4,lk.m)].c:'#c9a26a';g.lineWidth=1.4;g.beginPath();g.moveTo(11+wv*.3,-3+wv);g.quadraticCurveTo(0,0,-11-wv*.3,-3-wv);g.stroke()};
 if(lk.wt&&!lk.wg&&!dead){g.save();g.translate(0,-2);g.scale(.85,.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws);g.restore()}
 if(lk.wg){const s2=Math.sin(tm*20)*.15;g.fillStyle='#173a1a';g.strokeStyle='#7dff6a';g.lineWidth=1.5;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*3,-26);g.quadraticCurveTo(sd*28,-58-s2*20,sd*38,-24);g.lineTo(sd*25,-28);g.lineTo(sd*27,-12);g.lineTo(sd*14,-22);g.closePath();g.fill();g.stroke()}}
 if(!back)cape();
 if(ap[7])drawTail(ap[7],hcol,tm,mv);
 // ben
 const legY=-11,legL=sit?5:9.5;
 if(mounted){cbRR(-9,legY,6,7,3);cbF(W||pants,1.8);cbRR(3,legY,6,7,3);cbF(W||pants,1.8)}
 else for(const sd of [-1,1]){const k=run||mv?Math.sin(ph+(sd>0?0:Math.PI)):0,lift=Math.max(0,k)*2.6,dx=k*(side?1.6:.6);const lx=sd*3.8+dx-2.8,ly=legY-lift;
  if(!robe){cbRR(lx,ly,5.6,legL-2,1.6);cbF(W||(sd<0?shadeC(pants,-.15):pants),1.8)}
  GW(32);cbRR(lx-.8+(side?.8:0),ly+legL-4,7.2,4.6,[2,3,1.6,1.6]);cbF(W||(sd<0?shadeC(bootc,-.2):bootc),1.8);g.shadowBlur=0}
 // bakre arm (sköldarm)
 const shY=-24,armSw=mv?Math.sin(ph)*.5:Math.sin(tm*2.2)*.04;let ba=run?-.55+Math.sin(ph)*.6:-.2-armSw;if(em==='jubla')ba=-2.7+Math.sin(tm*10)*.15;if(GX==='herb')ba=.5;if(att&&ranged)ba=1.35;if(spin>0)ba=-1.5;
 const bh=cbLimb(-9,shY,-ba,8,4.6,W||(robe?ac:acS),3.4,W||shadeC(glove,-.1));
 // kropp
 GW(8);if(robe){g.beginPath();g.moveTo(-8.5,-27);g.lineTo(8.5,-27);g.quadraticCurveTo(10,-12,11.5,-1.5);g.quadraticCurveTo(0,.5,-11.5,-1.5);g.quadraticCurveTo(-10,-12,-8.5,-27);g.closePath();cbF(W||ac,2.1);g.shadowBlur=0;
  g.fillStyle=W||acS;g.beginPath();g.moveTo(-8.5,-27);g.quadraticCurveTo(-10,-12,-11.5,-1.5);g.lineTo(-6,-1);g.quadraticCurveTo(-6,-14,-4,-27);g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=1.6;g.beginPath();g.moveTo(0,-26);g.lineTo(0,-1);g.stroke()}
 else{cbRR(-9,-27.5,18,17,[5,5,3,3]);cbF(W||ac,2.1);g.shadowBlur=0;g.fillStyle=W||acS;cbRR(-9,-27.5,5,17,[5,0,0,3]);g.fill();
  if(lk.a==='Brynja'&&!so){g.fillStyle='rgba(255,255,255,.35)';for(let yy=-25;yy<-14;yy+=2.6)for(let xx=-6;xx<7;xx+=2.6)g.fillRect(xx+(Math.round(yy)%2?1:0),yy,1.2,1.2)}
  if(lk.a==='Läderrustning'&&!so){g.strokeStyle='#3a1e0c';g.lineWidth=2;g.beginPath();g.moveTo(-7,-26);g.lineTo(6,-13);g.stroke()}
  if(lk.a==='Pansar'&&!so){g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(3,-22,2.6,4.5,.2,0,7);g.fill()}
  if(!lk.a&&!so){g.fillStyle=W||'#8a6a4a';cbRR(-3,-27.5,6,8,2);cbF(W||'#c9b38a',1.4)}
  if(so){g.strokeStyle=stc;g.lineWidth=2;g.beginPath();g.moveTo(0,-27);g.lineTo(0,-12);g.moveTo(-6,-21);g.lineTo(6,-21);g.stroke()}else if(lk.a&&lk.ar>=1){g.strokeStyle=RAR[lk.ar].c;g.lineWidth=1.8;g.beginPath();g.moveTo(-8,-26);g.lineTo(-8,-12);g.moveTo(8,-26);g.lineTo(8,-12);g.stroke()}}
 cbRR(-9.5,-14.5,19,3.6,1.4);cbF(W||'#3a2214',1.6);g.beginPath();g.arc(0,-12.7,2.6,0,7);cbF(W||stc||'#e2b53a',1.4);
 if(xt){g.save();GW(4);drawShoulders(xt,xcol,[[-8.5,-25],[8.5,-25]]);g.shadowBlur=0;g.restore()}
 if(lk.sh&&!dead){g.save();g.translate(bh[0]+1,bh[1]-4);g.beginPath();g.arc(0,0,8.6,0,7);cbF(W||'#9a5a2a',2.2);g.strokeStyle='rgba(60,25,10,.55)';g.lineWidth=1;for(const xx of [-4,0,4]){g.beginPath();g.moveTo(xx,-7.5);g.lineTo(xx+.6,7.5);g.stroke()}
  g.strokeStyle=W||'#8b98a8';g.lineWidth=2.2;g.beginPath();g.arc(0,0,8.6,0,7);g.stroke();g.beginPath();g.arc(0,0,2.8,0,7);cbF(W||'#9aa6b8',1.4);g.fillStyle='#fff';g.beginPath();g.arc(-.9,-.9,.9,0,7);g.fill();g.restore()}
 if(back)cape();
 // huvud
 const hy=-39+(mv?-Math.abs(Math.sin(ph))*.4:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(0,hy);if(att&&melee)g.rotate(p<.3?-.05:.04);const ox=side?2.4:0;
 if(!lk.h||lk.h==='Hjälm')cbHairBack(hs===4?-1:(fem&&hs===0?1:hs),hcol,hcolS,tm,mv,back);
 if(rc.ears&&!back){for(const s of [-1,1]){if(side&&s>0)continue;g.beginPath();g.moveTo(s*10.5,-3);g.lineTo(s*20,-10+(Math.sin(tm*1.5)>.97?2:0));g.lineTo(s*10.5,3);g.closePath();cbF(W||skin,1.8)}}
 else if(!back&&lk.h!=='Huva'){for(const s of [-1,1]){if(side&&s>0)continue;g.beginPath();g.ellipse(s*11.5,0,2.8,3.4,0,0,7);cbF(W||skin,1.6)}}
 cbRR(-11.5,-13.5,23,24,[8,8,7,7]);cbF(W||skin,2.2);
 if(!back){g.fillStyle=skinS;g.globalAlpha*=.6;cbRR(-11.5,-13.5,5,24,[8,0,0,7]);g.fill();g.globalAlpha/=.6;
  const tp=ap[3]|0;if(tp===3){g.fillStyle='#e8e1cf';cbRR(-10+ox,-6,20,9,4);g.fill()}
  const ei=ap[4]|0,ec=EC[ei],blink=Math.sin(tm*.9+((cls||'').length))>.985,ey=-1.5;
  for(const ex of [-4.6+ox,4.6+ox]){if(blink){g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(ex-1.8,ey);g.lineTo(ex+1.8,ey);g.stroke();continue}
   if(ei>=3){g.shadowColor=ec;g.shadowBlur=6}g.fillStyle=ei===0?'#1a1010':shadeC(ec,-.55);g.beginPath();g.ellipse(ex,ey,1.7,2.5,0,0,7);g.fill();g.shadowBlur=0;
   if(ei>0){g.fillStyle=ec;g.beginPath();g.ellipse(ex,ey+.8,1.05,1.2,0,0,7);g.fill()}g.fillStyle='#fff';g.beginPath();g.arc(ex+.6,ey-1,.65,0,7);g.fill();
   if(fem){g.strokeStyle=OL;g.lineWidth=1;g.beginPath();g.moveTo(ex+1.2*(ex>ox?1:-1),ey-2);g.lineTo(ex+2.6*(ex>ox?1:-1),ey-3.2);g.stroke()}}
  g.strokeStyle=shadeC(hcol,-.5);g.lineWidth=fem?1.3:2.3;g.lineCap='round';g.beginPath();g.moveTo(-7+ox,-6.2);g.lineTo(-2.2+ox,fem?-6.6:-5.2);g.moveTo(7+ox,-6.2);g.lineTo(2.2+ox,fem?-6.6:-5.2);g.stroke();
  if(rc.gaunt){g.fillStyle='#00000040';g.fillRect(-7+ox,1.6,5,1.3);g.fillRect(2+ox,1.6,5,1.3)}
  g.fillStyle=W||shadeC(skin,-.14);g.beginPath();g.ellipse(ox+(side?1.2:0),1.6,1.9,1.5,0,0,7);g.fill();g.strokeStyle=shadeC(skin,-.5);g.lineWidth=1;g.beginPath();g.arc(ox+(side?1.2:0),1.9,1.7,.35,Math.PI-.35);g.stroke();
  if(!rc.gaunt&&!rc.tusk){g.fillStyle='#ff7a7a44';g.beginPath();g.ellipse(-7.5+ox,3.5,2,1.1,0,0,7);g.ellipse(7.5+ox,3.5,2,1.1,0,0,7);g.fill()}
  const mo=att||em==='skratta'?1.6:0;g.strokeStyle=shadeC(skin,-.55);g.lineWidth=1.3;g.beginPath();g.moveTo(-2.2+ox,6);g.quadraticCurveTo(ox,6+mo,2.2+ox,6);g.stroke();
  if(fem&&!(ap[2]|0)){g.fillStyle='#c4566acc';g.beginPath();g.ellipse(ox,6.3,1.6,.8,0,0,7);g.fill()}
  if(rc.tusk){g.fillStyle='#f3ead8';for(const s of [-1,1]){g.beginPath();g.moveTo(ox+s*2.6,8.6);g.lineTo(ox+s*3.8,3.2);g.lineTo(ox+s*5,8.6);g.closePath();cbF('#f3ead8',.9)}}
  if(tp===1){g.fillStyle='#b3122a';g.fillRect(-10+ox,-3.6,20,1.5);g.fillRect(-10+ox,.4,20,1.5)}else if(tp===2){g.fillStyle='#5ab0ff';g.shadowColor='#5ab0ff';g.shadowBlur=6;g.fillRect(-1+ox,-12,2.2,4);g.shadowBlur=0}
  if((ap[8]|0)===1){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(3+ox,-6.5);g.lineTo(6+ox,2.5);g.stroke()}else if((ap[8]|0)===2){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(-8+ox,1.5);g.lineTo(-5.5+ox,4.6);g.stroke()}
  if(!fem)cbBeard(ap[2]|0,hcol,hcolS)}
 const hrc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;if(lk.h)GW(2);
 if(lk.h)cbHat(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hrc,tm,back,lk);else cbHairTop(hs,hcol,hcolS,hcolH,back);g.shadowBlur=0;
 if(ap[6]){g.save();g.scale(1.25,1.25);drawHorns(ap[6]);g.restore()}
 g.restore();
 // främre arm och vapen
 if(em==='vinka'){cbLimb(9,shY,Math.PI+.4+Math.sin(tm*12)*.4,8,4.6,W||(robe?ac:acH),3.4,W||glove);g.restore();return}
 let a=.35+armSw,wa=-1.15;
 if(spin>0){a=Math.PI/2;wa=0}
 else if(att&&melee){const k=p<.28?p/.28:p<.62?(p-.28)/.34:1;let s2,off;if(p<.28){s2=.35+(3.3-.35)*k*k;off=-2.4}else if(p<.62){const e=1-Math.pow(1-k,3);s2=3.3+(.9-3.3)*e;off=-2.4+2.6*e}else{const q=(p-.62)/.38;s2=.9+(.35-.9)*q;off=.2-1.2*q}a=s2-fa*.3;wa=Math.atan2(Math.cos(a),Math.sin(a))+off}
 else if(att&&ranged){a=Math.PI/2-fa;wa=Math.atan2(Math.cos(a),Math.sin(a))}
 else if(att&&staff){const k=Math.min(1,p/.25);a=.5+(Math.PI/2-fa*.7-.5)*k;wa=Math.atan2(Math.cos(a),Math.sin(a))-.6*(1-k)}
 else if(em==='jubla'){a=Math.PI-.35+Math.sin(tm*10+1)*.15;wa=-1.6}
 else if(em==='peka'){a=1.5;wa=0}else if(em==='salut'){a=2.6;wa=-1.6}
 else if(sk){a=-1.2;wa=Math.PI-.4}
 else if(run&&melee){a=-.5-Math.sin(ph)*.45;wa=-1.9-Math.sin(ph)*.15}
 else if(run){a=.35-Math.sin(ph)*.6;wa=-1.2}
 else if(staff){a=.4+armSw;wa=-1.4}else if(ranged){a=.25+armSw;wa=-1.4}
 let gph=0;if(GX==='herb'){a=.95+Math.sin(tm*7)*.22}else if(GX==='mine'){gph=(tm/.65)%1;a=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1}else if(GX==='fish'||GX==='reel'){a=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05)}
 const sx2=8.5;
 if(att&&melee&&p>.25&&p<.78){g.save();g.globalCompositeOperation='lighter';const tc=lk.wf&&FXC[lk.wf]?FXC[lk.wf][0]:wr>=2?RAR[wr].c:'#e8f0ff';g.globalAlpha=Math.sin((p-.25)/.53*Math.PI)*.7;g.strokeStyle=tc;g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(sx2,shY,26,-Math.PI/2-1.5,Math.PI/2-a+.2);g.stroke();g.restore()}
 const ex=sx2+Math.sin(a)*8,ey2=shY+Math.cos(a)*8;
 if(!lk.nw&&!GX&&!(ranged&&!att)){g.save();g.translate(ex,ey2);g.rotate(wa);GW(16);cbWeapon(wb,wr,lk,tm,c);g.shadowBlur=0;g.restore()}
 const fh=cbLimb(sx2,shY,a,8,4.6,W||(robe?ac:acH),3.6,W||glove);
 if(ranged&&!att&&!lk.nw&&!GX){g.save();g.translate(fh[0],fh[1]);g.rotate(0);cbWeapon(wb,wr,lk,tm,c);g.restore()}
 if(GX)gxTool(GX,fh[0],fh[1],a,tm,gph,lk,GX0);
 if(lk.hd==='Klor'){g.strokeStyle='#e8e1cf';g.lineWidth=1.3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(fh[0]+2,fh[1]+i*2);g.lineTo(fh[0]+8,fh[1]+i*3);g.stroke()}}
 g.restore()};

/* =================== riddjur som kan vridas runt 360 grader =================== */
/* tw: 0 = mot kameran, ±π/2 = profil, ±π = bort. Delar placeras med (framåt, sida, höjd) och sorteras efter djup. */
function drawMount3(k,tw,wk,tm,mv){const m=MOUNTS[k];if(!m)return null;
 const sT=Math.sin(tw),cT=Math.cos(tw),Q=.45;
 const P=(fw,sd,h)=>{const X=fw*sT-sd*cT,D=fw*cT+sd*sT;return[X,-h+D*Q,D]};// framåt, höger sida, höjd över marken
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 const cap=(a,b,w,col,lw)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||2)*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
 const ball=(p,r,col,lw)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);cbF(col,lw||2)};
 const run=mv?wk*1.5:0,sw=i=>mv?Math.sin(run+i)*5:0,bob=mv?Math.abs(Math.sin(run))*1.5:Math.sin(tm*2)*.4;
 const body=k==='skelett'?'#cfc8b4':m.c,dark=shadeC(body,-.3),mane=m.m;
 const rap=k==='raptor'||k==='askodla',cat=k==='snoleopard'||k==='varg',bird=k==='grip';
 if(k==='manta'){const f=Math.sin(tm*4)*6;
  add(0,()=>{const n=P(18,0,18),b=P(-14,0,18),l=P(0,-24,18+f),r=P(0,24,18+f),t=P(-36,0,16);g.beginPath();g.moveTo(n[0],n[1]);g.quadraticCurveTo(r[0],r[1]-4,b[0],b[1]);g.quadraticCurveTo(l[0],l[1]-4,n[0],n[1]);g.closePath();cbF(body,2);
   g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(r[0],r[1]);g.lineTo(b[0],b[1]);g.lineTo(l[0],l[1]);g.closePath();cbF(body,2);cap(b,t,2.4,mane,1.4);
   for(const sd of [-6,6]){const e=P(14,sd,20);if(e[2]>-2){g.fillStyle=mane;g.beginPath();g.arc(e[0],e[1],1.8,0,7);g.fill()}}})}
 else{
  const bh=18+bob,front=P(rap?10:13,0,bh+2),back=P(rap?-9:-13,0,bh);
  // ben
  const legs=rap?[[2,-4],[2,4]]:[[11,-5],[11,5],[-11,-5],[-11,5]];
  legs.forEach(([fw,sd],i)=>{const ph=sw(i%2?Math.PI:0)*((i>>1)?-1:1),top=P(fw,sd,bh-4),foot=P(fw+ph*.8,sd,Math.max(0,-ph*.3)+1.5);add(foot[2]-.5,()=>{cap(top,foot,rap?5:4.6,i<2||rap?body:dark,2);if(!rap&&!cat&&!bird){const h=P(fw+ph*.8,sd,0);cbRR(h[0]-3,h[1]-3,6,3.4,1.2);cbF(k==='skelett'?'#e8e1cf':'#2a1a10',1.4)}else{ball(foot,2.6,dark,1.4)}})});
  // svans
  const tb=P(rap?-9:-15,0,bh+2),tt=rap?P(-26,0,bh-2+Math.sin(tm*3)):cat?P(-24,0,bh+(k==='snoleopard'?12:4)+Math.sin(tm*3)*2):bird?P(-24,0,bh+6):P(-22,0,bh-8+Math.sin(tm*2)*1.5);
  add(tb[2]-1,()=>{cap(tb,tt,rap?6:k==='snoleopard'?4.6:bird?3:4,rap||cat?body:mane,1.8);if(bird){ball(tt,3,mane,1.4)}});
  // kropp
  const bw2=rap?3:cat?3.2:4.2,bodyBlob=()=>{const pts=[P(rap?-9:-13,-bw2,bh),P(rap?10:13,-bw2,bh+2),P(rap?10:13,bw2,bh+2),P(rap?-9:-13,bw2,bh)],r=rap?7.5:8.4;
   g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=r*2+4.4;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.closePath();g.stroke();g.fillStyle=body;g.fill();
   g.strokeStyle=body;g.lineWidth=r*2;g.stroke();g.lineJoin='miter';
   g.fillStyle='rgba(0,0,0,.16)';g.beginPath();const lo=[P(-12,-bw2,bh-5),P(12,-bw2,bh-4),P(12,bw2,bh-4),P(-12,bw2,bh-5)];g.moveTo(lo[0][0],lo[0][1]);for(const q of lo)g.lineTo(q[0],q[1]);g.closePath();g.fill()};
  add(0,()=>{bodyBlob();
   if(k==='skelett'){g.strokeStyle='#8a8a7a';g.lineWidth=1.4;for(let i=-9;i<=9;i+=4.5){const a=P(i,0,bh+7),b=P(i,0,bh-6);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
   if(k==='krigshast'){const a=P(-12,0,bh+5),b=P(12,0,bh+5);g.strokeStyle=OL;g.lineWidth=13;g.lineCap='butt';g.beginPath();g.moveTo(a[0],a[1]+4);g.lineTo(b[0],b[1]+4);g.stroke();g.strokeStyle=mane;g.lineWidth=10;g.stroke();g.strokeStyle='#e2b53a';g.lineWidth=1.4;g.beginPath();g.moveTo(a[0],a[1]+9);g.lineTo(b[0],b[1]+9);g.stroke()}
   if(k==='snoleopard'){g.fillStyle='#5a6a7a';for(const [fw,sd] of [[-8,3],[-2,-3],[4,4],[8,-2],[-5,-1]]){const s=P(fw,sd,bh+5);g.beginPath();g.arc(s[0],s[1],1.4,0,7);g.fill()}}
   if(k==='varg'||k==='askodla'){g.fillStyle=k==='varg'?'#ff5a1e':'#ff8a2e';for(let i=0;i<4;i++){const s=P(-10+i*6,0,bh+7);g.beginPath();g.moveTo(s[0]-3,s[1]+2);g.quadraticCurveTo(s[0],s[1]-8-Math.sin(tm*14+i)*3,s[0]+3,s[1]+2);g.fill()}}
   if(k==='hast'||k==='krigshast'||k==='skelett'||cat){/* sadel */const s=P(0,0,bh+8);cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}
   if(bird){const f=Math.sin(tm*8);for(const sd of [-1,1]){const r0=P(2,sd*5,bh+5),r1=P(-6,sd*(24+8*Math.abs(cT)),bh+30+f*12),r2=P(-16,sd*16,bh+8);g.beginPath();g.moveTo(r0[0],r0[1]);g.quadraticCurveTo(r1[0],r1[1],r2[0],r2[1]);g.closePath();cbF(mane,1.8)}const s=P(0,0,bh+8);cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}});
  // hals och huvud
  const nb=P(rap?9:12,0,bh+3),hd=rap?P(19,0,bh+10):bird?P(17,0,bh+14):cat?P(19,0,bh+6):P(21,0,bh+19),mz=rap?P(28,0,bh+8):bird?P(23,0,bh+12):cat?P(25,0,bh+4):P(29,0,bh+13);
  add(hd[2],()=>{cap(nb,hd,rap?7:cat?8:7.5,bird?mane:body,2);
   if(!rap&&!cat&&!bird){const m0=P(9,0,bh+9),m1=P(19,0,bh+24);g.strokeStyle=k==='skelett'?'#8a8a7a':mane;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}
   if(k==='krigshast'){const a=P(16,0,bh+18);cbRR(a[0]-3,a[1]-3,6,6,2);cbF('#8d949c',1.4)}
   cap(hd,mz,rap?7:bird?5:cat?7:7.6,bird?'#f3ead8':body,2);ball(hd,rap?5:cat?6:bird?6:6.4,bird?'#f3ead8':body,2);if(!rap&&!cat&&!bird){ball(mz,4.2,shadeC(body,-.12),1.6)}
   if(bird){const b2=P(27,0,bh+11);g.beginPath();g.moveTo(mz[0],mz[1]-2);g.lineTo(b2[0],b2[1]);g.lineTo(mz[0],mz[1]+2);g.closePath();cbF('#e2b53a',1.2)}
   // öron / kam
   for(const sd of [-1,1]){const e=P(rap||bird?15:20,sd*2.6,bh+(rap?14:cat?12:24));const e2=P(rap||bird?13:19,sd*3,bh+(rap?19:cat?16:29));if(!rap&&!bird){g.beginPath();g.moveTo(e[0]-2,e[1]);g.lineTo(e2[0],e2[1]);g.lineTo(e[0]+2,e[1]);g.closePath();cbF(cat?body:dark,1.4)}}
   if(rap){const c0=P(15,0,bh+14),c1=P(10,0,bh+20);cap(c0,c1,3,mane,1.2)}
   // ögon
   for(const sd of [-1,1]){const e=P(rap?23:bird?20:cat?22:24,sd*2.9,bh+(rap?11:bird?15:cat?7:18));const vis=(sd*sT>-.2)||cT>.3;if(!vis)continue;g.fillStyle=k==='skelett'?'#4fd0ff':k==='varg'?'#ffd34d':'#111';if(k==='skelett'||k==='varg'){g.shadowColor=g.fillStyle;g.shadowBlur=5}g.beginPath();g.arc(e[0],e[1],1.5,0,7);g.fill();g.shadowBlur=0}})}
 parts.sort((a,b)=>a.z-b.z);
 const behind=parts.filter(p=>p.z<4),infront=parts.filter(p=>p.z>=4),S=1.55;
 g.save();g.scale(S,S);for(const p of behind)p.fn();g.restore();
 return infront.length?()=>{g.scale(S,S);for(const p of infront)p.fn()}:null}

/* =================== figurer som kan vridas runt 360 grader =================== */
/* t = vridning: 0 framifrån, ±π/2 profil, ±π bakifrån. Delar placeras på en cylinder runt figuren. */
function wing3(psi){const kx={},ox={},d={};for(const sd of [-1,1]){const lon=sd*(Math.PI/2+.55),v=lon+psi,x=Math.sin(v),z=Math.cos(v),r=cbRot(Math.PI+sd*.6,psi,6.5);kx[sd]=(x<0?-1:1)*Math.max(.22,Math.abs(x));ox[sd]=r.x;d[sd]=r.z*6.5+z*24}return{kx,ox,d}}
function cbRot(lon,psi,R){const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}}
function cbHat2(h,col,rare,tm,lk,face,fz,sT,sP,psi,W){const hc=W||rare||col,fv=face.z>-.25,fw=Math.max(.3,fz);
 if(h==='Hjälm'){const met=W||(lk.set?col:'#6b7282'),met2=W||(lk.set?shadeC(col,.3):'#a9b8cf');
  const horn=s=>{const r=cbRot(s*Math.PI/2,psi,11.5);const o=Math.sign(r.x)||s,k=.35+.65*Math.abs(r.x)/11.5;g.beginPath();g.moveTo(r.x,-11);g.quadraticCurveTo(r.x+o*9*k,-14,r.x+o*8*k,-26);g.quadraticCurveTo(r.x+o*4*k,-18,r.x-o*2,-15);g.closePath();cbF(W||'#efe3c4',1.6)};
  const horns=lk.set==='g'||lk.vh;if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z<0)horn(s);
  g.beginPath();g.moveTo(-12.6,-3);g.quadraticCurveTo(-13.4,-17.5,0,-17.8);g.quadraticCurveTo(13.4,-17.5,12.6,-3);g.closePath();cbF(met,2);
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(face.x*.35+2*cP0(fz),-12,3.2,1.8,-.3,0,7);g.fill();
  cbRR(-13.2,-6,26.4,5,2.4);cbF(met2,1.8);g.fillStyle='#e8eef8';for(const lon of [-1.25,-.62,0,.62,1.25]){const r=cbRot(lon,psi,11.8);if(r.z>.1){g.beginPath();g.arc(r.x,-3.5,.9,0,7);g.fill()}}
  if(fv){cbRR(face.x*.92-1.8*fw,-17,3.6*fw,13,1.6);cbF(met2,1.6);g.fillStyle='#e8eef8';for(const y of [-14,-10.5,-7]){g.beginPath();g.arc(face.x*.92,y,.8,0,7);g.fill()}}
  if(rare){const tx=-sT*3;g.beginPath();g.moveTo(tx-3,-17.5);g.quadraticCurveTo(tx-sT*4,-26,tx-sT*9+1,-24);g.quadraticCurveTo(tx-sT*4,-20,tx+3,-17.5);g.closePath();cbF(W||rare,1.4)}
  if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z>=0)horn(s)}
 else if(h==='Huva'){const pk=-sT*7;g.beginPath();g.moveTo(-14,8);g.quadraticCurveTo(-15.5,-19,pk*.5,-20.5);g.lineTo(pk,-23);g.quadraticCurveTo(pk*.5+4,-21,15.5*.9,-14);g.quadraticCurveTo(15.5,-4,14,8);g.closePath();
  if(fv){const ox=face.x*.78,rx=8.6*fw;g.moveTo(ox+rx,2);g.ellipse(ox,0,rx,10.5,0,0,Math.PI*2,true)}
  g.fillStyle=hc||'#3a3036';g.fill('evenodd');g.strokeStyle=OL;g.lineWidth=2;g.stroke();
  if(fv){g.save();g.beginPath();g.ellipse(face.x*.78,0,8.6*fw,10.5,0,0,7);g.clip();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.beginPath();g.ellipse(face.x*.78,-1,8.6*fw,10.5,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.restore()}}
 else if(h==='Spetshatt'){const lean=-sT*7,swy=Math.sin(tm*1.5)*1.5;g.beginPath();g.ellipse(0,-9,19,4.5,0,0,7);cbF(hc||'#5b3fa8',2);
  g.beginPath();g.moveTo(-11,-10);g.quadraticCurveTo(-6+lean*.3,-26,lean+2+swy,-36);g.quadraticCurveTo(lean+5,-30,lean*1.4+11+swy,-31);g.quadraticCurveTo(7+lean*.2,-24,11,-10);g.closePath();cbF(hc||'#5b3fa8',2);
  cbRR(-11.5,-14.5,23,5,1.6);cbF(W||'#e2b53a',1.6);if(fv){cbRR(face.x*.95-2.6*fw,-15,5.2*fw,6,1);cbF(W||'#5ad6c8',1.2)}}}
const cP0=v=>v;
/* hårkalott: hårlinjens höjd beror på var runt huvudet man är (lugg fram, tinningar på sidorna, nacke bak) så längden stämmer från alla vinklar */
function cbHairY(l,hs){l=Math.atan2(Math.sin(l),Math.cos(l));const a=Math.abs(l),sm=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t)};
 const fr=-4.6-3.2*Math.abs(Math.sin(l*5.2+.3)),tmp=-.2,nape=hs===1?9.5:6.2;let y=fr+(tmp-fr)*sm(.72,1.3,a);y=y+(nape-y)*sm(1.85,2.75,a);return y}
function cbHairCap(psi,col,colH,hs,face){const R2=12.2,N=30,pts=[];for(let i=0;i<=N;i++){const v=Math.PI/2-i*Math.PI/N;pts.push([R2*Math.sin(v),cbHairY(v-psi,hs)])}
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);const yl=pts[N][1],yr=pts[0][1];g.quadraticCurveTo(-13.4,-13.6,0,-13.9);g.quadraticCurveTo(13.4,-13.6,R2,yr);g.closePath();cbF(col,2);
 g.strokeStyle=colH;g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.moveTo(-5+face.x*.3,-12);g.quadraticCurveTo(face.x*.3,-13.2,5+face.x*.3,-12);g.stroke()}

/* skägg i blockstil: helskägg över käken, mustasch och en liten mun */
function cbBeard2(bd,col,colS,colH,front){const strand=(pts)=>{g.strokeStyle=colS;g.lineWidth=1.1;g.lineCap='round';g.beginPath();for(const [x0,y0,x1,y1] of pts){g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+.8,(y0+y1)/2,x1,y1)}g.stroke()};
 if(bd===1){g.beginPath();g.moveTo(-11.4,-2.5);g.lineTo(-11.4,4);g.quadraticCurveTo(-10,11.5,0,12);g.quadraticCurveTo(10,11.5,11.4,4);g.lineTo(11.4,-2.5);g.quadraticCurveTo(9.5,2.2,6,3.2);g.lineTo(-6,3.2);g.quadraticCurveTo(-9.5,2.2,-11.4,-2.5);g.closePath();cbF(col,1.9);strand([[-6,6,-5,10],[0,6.5,0,11],[6,6,5,10]])}
 else if(bd===2){g.beginPath();g.moveTo(-11.6,-3);g.lineTo(-12.2,6);g.quadraticCurveTo(-13,15,-7,18.5);g.quadraticCurveTo(-3.5,21,0,19.5);g.quadraticCurveTo(3.5,21,7,18.5);g.quadraticCurveTo(13,15,12.2,6);g.lineTo(11.6,-3);g.quadraticCurveTo(9.5,2.5,6,3.4);g.lineTo(-6,3.4);g.quadraticCurveTo(-9.5,2.5,-11.6,-3);g.closePath();cbF(col,2.1);
  strand([[-8,6,-8.5,14],[-4,7,-4,17],[0,7.5,0,18],[4,7,4,17],[8,6,8.5,14]]);g.fillStyle=colH;g.globalAlpha*=.35;g.beginPath();g.ellipse(-5,9,2.2,4,.2,0,7);g.fill();g.globalAlpha/=.35}
 else if(bd===3){g.beginPath();g.moveTo(-11.4,-2.5);g.lineTo(-11.4,4);g.quadraticCurveTo(-10,10,0,10.5);g.quadraticCurveTo(10,10,11.4,4);g.lineTo(11.4,-2.5);g.quadraticCurveTo(9.5,2.2,6,3.2);g.lineTo(-6,3.2);g.quadraticCurveTo(-9.5,2.2,-11.4,-2.5);g.closePath();cbF(col,1.9);
  for(const x of [-4,4]){cbRR(x-2,8,4,10,2);cbF(col,1.5);g.strokeStyle=colS;g.lineWidth=.9;for(const y of [10.5,13]){g.beginPath();g.moveTo(x-1.6,y);g.lineTo(x+1.6,y+1.2);g.stroke()}cbRR(x-2.3,16.5,4.6,2.8,1);cbF('#e2b53a',1)}}
 if(bd>=1&&front){g.fillStyle='#5a1e16';g.beginPath();g.ellipse(0,5.6,2.4,1.3,0,0,7);g.fill();
  g.beginPath();g.moveTo(-8.5,4.2);g.quadraticCurveTo(-6,.8,-2.2,1.9);g.quadraticCurveTo(0,1,2.2,1.9);g.quadraticCurveTo(6,.8,8.5,4.2);g.quadraticCurveTo(6.5,5.2,4,3.9);g.quadraticCurveTo(1.6,4.6,0,3.6);g.quadraticCurveTo(-1.6,4.6,-4,3.9);g.quadraticCurveTo(-6.5,5.2,-8.5,4.2);g.closePath();cbF(col,1.5)}}

drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){
 const c=CL[cls]||CL.krigare,rc=RC[race]||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1;
 g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.au&&!dead)drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo||lk.fo?24:13,4.5,0,0,7);g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 let mv=false;if(ref){if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=tm}mv=tm-(ref._mvt||-9)<.12}
 const em=lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.22);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);if(em==='buga')g.rotate(L*.42);
 const mounted=!!(lk.mo&&!dead),GX=!dead&&!mounted&&lk.gx?lk.gx:'',sit=(em==='sitt'||GX==='herb')&&!mounted,sk=!!lk.sk&&!mounted&&!dead;
 let tw=Math.PI/2-f;tw=Math.atan2(Math.sin(tw),Math.cos(tw));let mFront=null,mT=null;
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else{mFront=drawMount3(lk.mo,tw,wk,tm,mv);mT=g.getTransform?g.getTransform():null}g.translate(0,ELEM(lk.mo)?-17:-30)}
 if(rc.sh)g.scale(rc.sh>1?1.02:1.08,rc.sh);
 // vridning
 let psi=tw;if(em==='vinka'||em==='jubla'||em==='buga'||em==='salut')psi=Math.max(-.6,Math.min(.6,psi));
 const sT=Math.sin(psi),sP=Math.abs(sT),cP=Math.cos(psi),ks=Math.max(-1,Math.min(1,sT*3)),back=cP<-.35,fa=Math.atan2(Math.sin(f),Math.abs(Math.cos(f))+.0001);
 const RL=lk.rl!=null&&!mounted?lk.rl:null;if(RL!=null){const e=Math.sin(Math.min(1,RL)*Math.PI),fx2=sT,fy2=cP*.45;
  // glidning: fartlinjer och efterbilder bakom, kroppen lutar fram och sänks
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const yy=-36+i*7.5,len=18+e*26+(i%2)*8;g.strokeStyle='rgba(255,236,200,'+(.22*e)+')';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-fx2*8,yy-fy2*8);g.lineTo(-fx2*(8+len),yy-fy2*(8+len));g.stroke()}g.restore();
  if(!lk._ghost&&e>.15){for(const k of [2,1]){const o=Object.assign({},lk,{rl:null,_ghost:1});g.save();g.globalAlpha*=.16*k*e;g.translate(-fx2*14*k,-fy2*14*k);drawHero(0,0,cls,race,o,f,wk,0,0,0,false,tm,null);g.restore()}}
  g.translate(fx2*2*e,4*e);g.rotate(sT*.32*e);g.scale(1+.1*e,1-.14*e)}
 const bb=ap[5]|0;g.scale((bb===1?.9:bb===2?1.12:1)*(fem?.95:1),bb===1?1.03:1);
 const so=lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const run=mv&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,ph=wk,bob=mv?-Math.abs(Math.sin(ph))*1.6:Math.sin(tm*2.2)*.5;
 g.translate(0,bob);if(sk){g.translate(0,3);g.rotate(-.25)}if(sit)g.translate(0,6);

 if(spin>0)g.scale(Math.cos(spin*28),1);
 // färger
 const ac=so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#6e5440',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=lk.a==='Klädnad'&&!so;
 const pants=robe?shadeC(ac,-.45):'#5a4a40',bootc=so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.18),hcol=HC[ap[1]]||'#5a3a22',hs=ap[0]|0,hcolS=shadeC(hcol,-.3),hcolH=shadeC(hcol,.35);
 const glove=lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:skin;
 const xt=lk.x||(lk.a==='Pansar'?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6'));
 const gl=lk.gl|0,GW=b=>{if(gl&b&&!SETG.lowfx){g.shadowColor='#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3}};
 const bw=1-.22*sP;// kroppens bredd i profil
 // armar: vinkel a i "lem"-konvention (0 ned, + framåt), projicerad mot kameran
 const proj=(a,len)=>[Math.sin(a)*sT*len,(Math.cos(a)+Math.sin(a)*cP*.32)*len];
 const shY=-24,armSw=mv?Math.sin(ph)*.5:Math.sin(tm*2.2)*.04;
 const wS=cbRot(-Math.PI/2,psi,9*bw),sS=cbRot(Math.PI/2,psi,9*bw);// vapenarm (höger) och sköldarm (vänster)
 // vapenarmens vinkel
 let a=.35+armSw,off=null,waFix=null;
 if(spin>0){a=Math.PI/2;waFix=0}
 else if(att&&melee){const k=p<.28?p/.28:p<.62?(p-.28)/.34:1;let s2;if(p<.28){s2=.35+(3.3-.35)*k*k;off=-2.4}else if(p<.62){const e=1-Math.pow(1-k,3);s2=3.3+(.9-3.3)*e;off=-2.4+2.6*e}else{const q=(p-.62)/.38;s2=.9+(.35-.9)*q;off=.2-1.2*q}a=s2-fa*.3}
 else if(att&&ranged){a=Math.PI/2-fa;off=0}
 else if(att&&staff){const k=Math.min(1,p/.25);a=.5+(Math.PI/2-fa*.7-.5)*k;off=-.6*(1-k)}
 else if(em==='jubla'){a=Math.PI-.35+Math.sin(tm*10+1)*.15;waFix=-1.6}else if(em==='peka'){a=1.5;off=0}else if(em==='salut'){a=2.6;waFix=-1.6}else if(em==='vinka'){a=Math.PI+.4+Math.sin(tm*12)*.4}
 else if(sk){a=-1.2;off=Math.PI}
 else if(run){a=.25+Math.sin(ph)*.45}
 let gph=0;if(GX==='herb'){a=.95+Math.sin(tm*7)*.22}else if(GX==='mine'){gph=(tm/.65)%1;a=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1}else if(GX==='fish'||GX==='reel'){a=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05)}
 let ba=run?.2-Math.sin(ph)*.45:.2-armSw;if(em==='jubla')ba=Math.PI-.4+Math.sin(tm*10)*.15;if(GX==='herb')ba=.6;if(att&&ranged)ba=1.4;if(spin>0)ba=Math.PI/2;
 const wv=proj(a,8),sv=proj(ba,8);
 const hOut=(wS.x>=0?1:-1)*2.6*Math.abs(cP)*(att||GX?0:1),wHand=[wS.x+wv[0]+hOut,shY+wv[1]],sHand=[sS.x+sv[0],shY+sv[1]],aS=Math.atan2(wv[0],wv[1]),armDir=Math.atan2(wv[1],wv[0]);
 let wa=waFix!=null?(sT<0?-Math.PI-waFix:waFix):off!=null?armDir+off*ks:-Math.PI/2+.3*sT+.5*(wS.x>=0?1:-1)*Math.abs(cP);
 const armLine=(sx,hand,col)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=8.6;g.beginPath();g.moveTo(sx,shY);g.lineTo(hand[0],hand[1]);g.stroke();g.strokeStyle=col;g.lineWidth=4.6;g.stroke()},handDot=(hand,hc,r)=>{g.beginPath();g.arc(hand[0],hand[1],r,0,7);cbF(hc,2)},armL=(sx,hand,col,hc,r)=>{armLine(sx,hand,col);handDot(hand,hc,r)};
 const weaponArm=()=>{
  if(att&&melee&&p>.25&&p<.78){g.save();g.globalCompositeOperation='lighter';const tc=lk.wf&&FXC[lk.wf]?FXC[lk.wf][0]:wr>=2?RAR[wr].c:'#e8f0ff';g.globalAlpha=Math.sin((p-.25)/.53*Math.PI)*.7;g.strokeStyle=tc;g.lineWidth=7;g.lineCap='round';g.beginPath();const a0=-Math.PI/2-1.2*sT,a1=armDir;g.arc(wS.x,shY,26,Math.min(a0,a1),Math.max(a0,a1));g.stroke();g.restore()}
  const showW=!lk.nw&&!GX&&em!=='vinka';
  armLine(wS.x,wHand,W||(robe?ac:acH));
  if(showW&&!(ranged&&!att)){g.save();g.translate(wHand[0],wHand[1]);g.rotate(wa);GW(16);cbWeapon(wb,wr,lk,tm,c);g.shadowBlur=0;g.restore()}
  handDot(wHand,W||glove,3.6);
  if(showW&&ranged&&!att){g.save();g.translate(wHand[0],wHand[1]);g.rotate(-.2*sT);cbWeapon(wb,wr,lk,tm,c);g.restore()}
  if(GX){if(sT<0&&GX!=='mine'){g.save();g.translate(wHand[0],wHand[1]);g.scale(-1,1);gxTool(GX,0,0,-aS,tm,gph,lk,GX0);g.restore()}else gxTool(GX,wHand[0],wHand[1],aS,tm,gph,lk,GX0)}
  if(lk.hd==='Klor'){const o=sT<-.1?-1:1;g.strokeStyle='#e8e1cf';g.lineWidth=1.3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(wHand[0]+2*o,wHand[1]+i*2);g.lineTo(wHand[0]+8*o,wHand[1]+i*3);g.stroke()}}};
 const shieldArm=()=>{armL(sS.x,sHand,W||(robe?ac:acS),W||shadeC(glove,-.1),3.4);
  if(lk.sh&&!dead){const sw2=.35+.65*Math.abs(sS.z<0?cP:1);g.save();g.translate(sHand[0]+(sS.z>=0?0:0),sHand[1]-4);g.scale(Math.max(.3,sS.z>=0?1-.55*sP:.5),1);g.beginPath();g.arc(0,0,8.6,0,7);cbF(W||'#9a5a2a',2.2);g.strokeStyle='rgba(60,25,10,.55)';g.lineWidth=1;for(const xx of [-4,0,4]){g.beginPath();g.moveTo(xx,-7.5);g.lineTo(xx+.6,7.5);g.stroke()}
   g.strokeStyle=W||'#8b98a8';g.lineWidth=2.2;g.beginPath();g.arc(0,0,8.6,0,7);g.stroke();if(sS.z>=-.2){g.beginPath();g.arc(0,0,2.8,0,7);cbF(W||'#9aa6b8',1.4);g.fillStyle='#fff';g.beginPath();g.arc(-.9,-.9,.9,0,7);g.fill()}g.restore()}};
 // mantel, vingar, svans
 const cape=()=>{if(lk.m==null)return;let cc=so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(3,lk.m)];if(lk.im){const h=(tm*60)%360;cc='hsl('+h+',75%,62%)'}const wv2=mv?Math.sin(tm*12)*2:Math.sin(tm*2)*.8,cw=(.5+.5*Math.abs(cP)),tr=-sT*(mv?9:5);g.save();g.translate(-sT*4.5,0);
  g.beginPath();g.moveTo(-8*cw,-26);g.lineTo(8*cw,-26);g.lineTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.closePath();cbF(W||cc,2);g.strokeStyle=lk.m>=2?RAR[Math.min(4,lk.m)].c:'#c9a26a';g.lineWidth=1.4;g.beginPath();g.moveTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.stroke();g.restore()};
 const WG=wing3(psi),wingPass=fr=>{const sides=[-1,1].filter(sd=>(WG.d[sd]>=0)===fr);if(!sides.length||dead)return;
  if(lk.wt&&!lk.wg){g.save();g.translate(0,-2);g.scale(.85,.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws,{sides,kx:WG.kx,ox:WG.ox,glow:!fr||sides.length===2});g.restore()}
  if(lk.wg){const s2=Math.sin(tm*20)*.15;g.fillStyle='#173a1a';g.strokeStyle='#7dff6a';g.lineWidth=1.5;for(const sd of sides){const k=WG.kx[sd],o=WG.ox[sd]*.85;g.beginPath();g.moveTo(o,-26);g.quadraticCurveTo(o+28*k,-58-s2*20,o+38*k,-24);g.lineTo(o+25*k,-28);g.lineTo(o+27*k,-12);g.lineTo(o+14*k,-22);g.closePath();g.fill();g.stroke()}}};
 wingPass(false);
 const tail=()=>{if(ap[7]){g.save();g.translate(-sT*5,0);g.scale((sT<0?-1:1)*(.6+.4*sP),1);drawTail(ap[7],hcol,tm,mv);g.restore()}};
 if(cP>=0){cape()}if(!back)tail();
 // ben (bortre först)
 const legY=-11,legL=sit?5:9.5,legs=[];
 for(const sd of [-1,1]){const r=cbRot(sd*Math.PI/2,psi,3.9*bw);legs.push({sd,x:r.x,z:r.z})}legs.sort((u,v)=>u.z-v.z);
 if(mounted){for(const lg of legs){const r=cbRot(lg.sd*Math.PI/2,psi,7.5);cbRR(r.x-2.8,legY,5.6,8,2);cbF(W||(lg.z<0?shadeC(pants,-.15):pants),1.8);cbRR(r.x-3.4+sT*1.2,legY+6,6.8,4.2,[2,3,1.6,1.6]);cbF(W||bootc,1.6)}}
 else for(const lg of legs){const k=run||mv?Math.sin(ph+(lg.sd>0?0:Math.PI)):0,lift=Math.max(0,k)*2.6*(.4+.6*Math.abs(cP)),dx=k*3.2*sT;const lx=lg.x+dx-2.8,ly=legY-lift;const dark=lg.z<0;
  if(!robe){cbRR(lx,ly,5.6,legL-2,1.6);cbF(W||(dark?shadeC(pants,-.15):pants),1.8)}
  GW(32);cbRR(lx-.8+sT*1.6-(sT<0?sP*1.2:0),ly+legL-4,7.2+sP*1.2,4.6,sT<0?[3,2,1.6,1.6]:[2,3,1.6,1.6]);cbF(W||(dark?shadeC(bootc,-.2):bootc),1.8);g.shadowBlur=0}
 // armar bakom kroppen
 const wFar=wS.z<0,sFar=sS.z<-.05;
 if(sFar)shieldArm();if(wFar)weaponArm();
 if(xt){const far=[wS,sS].filter(r=>r.z<-.05).map(r=>[r.x,-25]);if(far.length){g.save();drawShoulders(xt,xcol,far);g.restore()}}
 // kropp
 GW(8);const tw2=9*bw;
 if(robe){g.beginPath();g.moveTo(-tw2+.5,-27);g.lineTo(tw2-.5,-27);g.quadraticCurveTo(tw2+1,-12,tw2+2.5,-1.5);g.quadraticCurveTo(0,.5,-tw2-2.5,-1.5);g.quadraticCurveTo(-tw2-1,-12,-tw2+.5,-27);g.closePath();cbF(W||ac,2.1);g.shadowBlur=0;
  g.fillStyle=W||acS;g.beginPath();g.moveTo(-tw2+.5,-27);g.quadraticCurveTo(-tw2-1,-12,-tw2-2.5,-1.5);g.lineTo(-tw2+3,-1);g.quadraticCurveTo(-tw2+3,-14,-tw2+5,-27);g.closePath();g.fill();
  const cl=cbRot(0,psi,tw2*.9);if(cl.z>.05){g.strokeStyle='#d9a441';g.lineWidth=1.6*Math.max(.4,cl.z);g.beginPath();g.moveTo(cl.x,-26);g.lineTo(cl.x*1.1,-1);g.stroke()}}
 else{cbRR(-tw2,-27.5,tw2*2,17,[5,5,3,3]);cbF(W||ac,2.1);g.shadowBlur=0;g.fillStyle=W||acS;if(sT<-.05)cbRR(tw2-5,-27.5,5,17,[0,5,3,0]);else cbRR(-tw2,-27.5,5,17,[5,0,0,3]);g.fill();
  const cl=cbRot(0,psi,tw2*.8);
  if(lk.a==='Brynja'&&!so){g.fillStyle='rgba(255,255,255,.35)';for(let yy=-25;yy<-14;yy+=2.6)for(let xx=-tw2+3;xx<tw2-2;xx+=2.6)g.fillRect(xx+(Math.round(yy)%2?1:0),yy,1.2,1.2)}
  if(lk.a==='Läderrustning'&&!so&&cl.z>-.3){g.strokeStyle='#3a1e0c';g.lineWidth=2;g.beginPath();g.moveTo(cl.x-6*cP,-26);g.lineTo(cl.x+6*cP,-13);g.stroke()}
  if(lk.a==='Pansar'&&!so){g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(cl.x*.6+2,-22,2.6,4.5,.2,0,7);g.fill()}
  if(!lk.a&&!so&&cl.z>.1){cbRR(cl.x-3*cl.z,-27.5,6*cl.z,8,2);cbF(W||'#c9b38a',1.4)}
  if(so&&cl.z>-.2){g.strokeStyle=stc;g.lineWidth=2;g.beginPath();g.moveTo(cl.x,-27);g.lineTo(cl.x,-12);g.moveTo(cl.x-6*Math.max(.3,cl.z),-21);g.lineTo(cl.x+6*Math.max(.3,cl.z),-21);g.stroke()}else if(lk.a&&lk.ar>=1){g.strokeStyle=RAR[lk.ar].c;g.lineWidth=1.8;g.beginPath();g.moveTo(-tw2+1,-26);g.lineTo(-tw2+1,-12);g.moveTo(tw2-1,-26);g.lineTo(tw2-1,-12);g.stroke()}}
 cbRR(-tw2-.5,-14.5,tw2*2+1,3.6,1.4);cbF(W||'#3a2214',1.6);{const bk=cbRot(0,psi,tw2);if(bk.z>0){g.save();g.translate(bk.x,-12.7);g.scale(.35+.65*bk.z,1);g.beginPath();g.arc(0,0,2.6,0,7);cbF(W||stc||'#e2b53a',1.4);g.restore()}}
 if(xt){const near=[wS,sS].filter(r=>r.z>=-.05).map(r=>[r.x,-25]);g.save();GW(4);drawShoulders(xt,xcol,near);g.shadowBlur=0;g.restore()}
 if(!sFar)shieldArm();
 if(back)tail();if(cP<0)cape();wingPass(true);
 // huvud
 const hy=-39+(mv?-Math.abs(Math.sin(ph))*.4:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(0,hy);if(att&&melee)g.rotate(p<.3?-.05:.04);
 const R=9.6,fz=cP,face=cbRot(0,psi,R),eL=cbRot(.42,psi,R),eR=cbRot(-.42,psi,R),earA=cbRot(Math.PI/2,psi,11.2),earB=cbRot(-Math.PI/2,psi,11.2);
 const earDraw=e=>{if(rc.ears){const out=Math.sign(e.x||1);g.beginPath();g.moveTo(e.x-out*.5,-3);g.lineTo(e.x+out*(4+8*Math.abs(e.x)/11.2),-10+(Math.sin(tm*1.5)>.97?2:0));g.lineTo(e.x-out*.5,3);g.closePath();cbF(W||skin,1.8)}else if(lk.h!=='Huva'){g.beginPath();g.ellipse(e.x,0,1.2+1.8*Math.abs(e.z<0?0:1-Math.abs(e.x)/11.2)+.6,3.4,0,0,7);cbF(W||skin,1.6)}};
 const hb=(!lk.h||lk.h==='Hjälm')?(hs===4?-1:(fem&&hs===0?1:hs)):-1;
 if(hb===1){const sw3=mv?Math.sin(tm*10)*.8:0;cbRR(-12.5+sP*2,-12,25-sP*3,24+sw3,[4,4,6,6]);cbF(W||hcolS,2)}
 if(hb===2){const sw3=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6,pt=cbRot(Math.PI,psi,12);if(pt.z<0){g.beginPath();g.ellipse(pt.x+sw3,-1,4,8,.3,0,7);cbF(W||hcol,1.8)}}
 for(const e of [earA,earB])if(e.z<0)earDraw(e);
 const bdN=fem?0:(ap[2]|0),bdT=()=>{g.translate(face.x*(.85-.3*sP),sP*1.2);g.scale(Math.max(.42,.42+.58*Math.abs(fz)),1)};
 if(bdN&&face.z<=-.25){g.save();g.beginPath();g.rect(-40,-40,80,90);g.rect(-11.5,-13.5,23,24);g.rect(-tw2-.5,10,tw2*2+1,40);g.clip('evenodd');bdT();cbBeard2(bdN,W||hcol,hcolS,hcolH,false);g.restore()}
 cbRR(-11.5,-13.5,23,24,[8,8,7,7]);cbF(W||skin,2.2);
 if(!back||fz>-.6){g.fillStyle=skinS;g.globalAlpha*=.6;if(sT<-.05)cbRR(11.5-4-3*sP,-13.5,4+3*sP,24,[0,8,7,0]);else cbRR(-11.5,-13.5,4+3*sP,24,[8,0,0,7]);g.fill();g.globalAlpha/=.6}
 for(const e of [earA,earB])if(e.z>=0)earDraw(e);
 if(face.z>-.25){
  const tp=ap[3]|0,ei=ap[4]|0,ec=EC[ei],blink=Math.sin(tm*.9+((cls||'').length))>.985,ey=-1.5;
  if(tp===3){g.fillStyle='#e8e1cf';cbRR(face.x-10*Math.max(.4,fz),-6,20*Math.max(.4,fz),9,4);g.fill()}
  for(const e of [eL,eR]){if(e.z<.12)continue;const w=Math.max(.35,e.z);if(blink){g.strokeStyle=OL;g.lineWidth=1.6;g.beginPath();g.moveTo(e.x-1.8*w,ey);g.lineTo(e.x+1.8*w,ey);g.stroke();continue}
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
  if(tp===1){g.fillStyle='#b3122a';const w=20*Math.max(.45,fz);g.fillRect(face.x-w/2,-3.6,w,1.5);g.fillRect(face.x-w/2,.4,w,1.5)}else if(tp===2){g.fillStyle='#5ab0ff';g.shadowColor='#5ab0ff';g.shadowBlur=6;g.fillRect(face.x-1,-12,2.2,4);g.shadowBlur=0}
  if((ap[8]|0)===1&&eR.z>.12){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(eR.x-1,-6.5);g.lineTo(eR.x+1.4,2.5);g.stroke()}else if((ap[8]|0)===2&&eL.z>.12){g.strokeStyle='#a8505a';g.lineWidth=1;g.beginPath();g.moveTo(eL.x+1,1.5);g.lineTo(eL.x+3,4.6);g.stroke()}
  if(bdN){g.save();if(sP>.2){g.beginPath();g.rect(-16,-1+sP*3.2,32,30);g.clip()}bdT();cbBeard2(bdN,W||hcol,hcolS,hcolH,fz>.3);g.restore()}}
 const hrc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;if(lk.h)GW(2);
 if(lk.h){if(lk.h==='Hjälm'&&face.z<.25){const nz=Math.min(1,(.25-face.z)/.6);if(hs!==4){cbRR(-11.5,-6,23,6+9*nz,[0,0,7,7]);cbF(W||hcol,1.8)}else{g.fillStyle=skinS;g.globalAlpha*=.5;cbRR(-11.5,-2,23,12,[0,0,7,7]);g.fill();g.globalAlpha/=.5}}cbHat2(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hrc,tm,lk,face,fz,sT,sP,psi,W)}
 else if(hs!==4){
  if(hs===3){g.save();g.scale(Math.max(.5,1-.5*Math.abs(fz)),1);g.beginPath();g.moveTo(-3,-12);for(let i=0;i<5;i++){g.lineTo(-4+i*2,-20-Math.sin(i*1.3)*2);g.lineTo(-3+i*2,-12.5)}g.closePath();cbF(W||hcol,1.6);g.restore()}
  else{cbHairCap(psi,W||hcol,hcolH,hs,face);
   if(hs===1){for(const s of [-1,1]){const r=cbRot(s*Math.PI/2,psi,11);if(r.z<-.3)continue;cbRR(r.x-2.2,-6,4.4,17,2.2);cbF(W||hcol,1.8)}}
   if(hs===2){const pt=cbRot(Math.PI,psi,12);if(pt.z>=0){const sw3=mv?Math.sin(tm*11)*2:Math.sin(tm*2)*.6;g.beginPath();g.ellipse(pt.x+sw3,-1,4,8,.3,0,7);cbF(W||hcol,1.8);g.fillStyle='#d9a441';g.fillRect(pt.x-1.5,-9,3,2.6)}}}}
 g.shadowBlur=0;if(ap[6]){g.save();g.scale(1.25,1.25);drawHorns(ap[6]);g.restore()}
 g.restore();
 if(!wFar)weaponArm();
 if(mFront&&mT){g.save();g.setTransform(mT);mFront();g.restore()}
 g.restore()};

/* =================== karaktärsfönster (C) som i WoW =================== */
const WSKN={Svärd:'Svärd',Yxa:'Yxor',Klubba:'Klubbor',Dolk:'Dolkar',Glaiv:'Glaiver',Båge:'Bågar',Stav:'Stavar'};
const _fixX11C=fixX11;fixX11=function(o){const r=_fixX11C(o);const w=o&&o.wsk&&typeof o.wsk==='object'?o.wsk:{};r.wsk={};for(const k in WSKN)r.wsk[k]=Math.max(1,Math.min(300,num(w[k],1)|0));r.dsk=Math.max(1,Math.min(300,num(o&&o.dsk,1)|0));return r};
const wskCap=()=>Math.min(300,(hero?hero.lvl:1)*5),curWb=()=>{const it=hero&&hero.eq.vapen;return it&&WSKN[it.b]?it.b:(CL[hero.cls]||CL.krigare).w};
function wskGet(k){const x=X11();if(!x.wsk)x.wsk={};return x.wsk[k]||1}
function wskUp(k,cap){const x=X11();if(!x.wsk)x.wsk={};const v=x.wsk[k]||1;if(v>=cap)return;if(Math.random()<.22*(1-v/cap)+.03){x.wsk[k]=v+1;if((v+1)%25===0||v+1===cap)msg('Din färdighet med '+WSKN[k].toLowerCase()+' ökade till '+(v+1));dirty=1;recalc()}}
const _hitMobC=hitMob;hitMob=function(m,d,o){_hitMobC(m,d,o);if(hero&&!(o&&o.dot)&&!m.dummy)wskUp(curWb(),wskCap())};
const _hurtPC=hurtP;hurtP=function(d,pvp,src){const r=_hurtPC(d,pvp,src);if(hero&&!pvp&&d>0){const x=X11();const cap=wskCap();if((x.dsk||1)<cap&&Math.random()<.12*(1-(x.dsk||1)/cap)+.02){x.dsk=(x.dsk||1)+1;dirty=1;recalc()}}return r};
const _v11StCh=v11St;v11St=function(o){_v11StCh(o);if(!hero)return;const cap=wskCap(),w=Math.min(1,wskGet(curWb())/cap),dsk=Math.min(1,(X11().dsk||1)/cap);o.dmg*=1+.05*w;o.dodge=Math.min(.45,(o.dodge||0)+.02*dsk);o.wsk=w;o.dskR=dsk};
let charTab='char',charF=Math.PI/2,charDrag=null;
function charLook(){const o=Object.assign({},typeof LKF==='object'&&LKF?LKF:look());delete o.mo;delete o.gx;delete o.em;delete o.rl;delete o.sk;delete o.st;delete o.au;o.ap=hero.app;return o}
function charDraw(){const c=$('#charCv');if(!c||!hero)return;drawPrevOn(c,hero.cls,hero.race,charLook(),charF)}
setInterval(()=>{if(pnlK==='char'&&charTab==='char')charDraw()},50);
function ilvlAvg(){let s=0,n=0;for(const k of SLOTS){const it=hero.eq[k];if(it){s+=it.lv+(it.up||0)*2;n++}}return n?Math.round(s/SLOTS.length*10)/10:0}
const pct=v=>(Math.round(v*1000)/10)+' %';
PANELS.char=T2=>{const sp=specOf();T2.textContent=hero.name+' · nivå '+hero.lvl+' '+(sp?sp.n+' ':'')+CL[hero.cls].n;
 pnlB.append(tabs(charTab,[['char','Karaktär'],['skill','Färdigheter'],['rep','Rykte'],['cur','Valuta']],k=>charTab=k));
 if(charTab==='char'){
  const slot=k=>{const it=hero.eq[k];const b=cell(it,SLN[k]);b.classList.add('cslot');if(!it)b.title=SLN[k]+' · tomt';return b};
  const cv=el('canvas',{id:'charCv',width:420,height:480});cv.style.cssText='width:100%;max-width:340px;aspect-ratio:7/8;display:block;margin:0 auto;touch-action:none;cursor:grab';
  cv.addEventListener('pointerdown',e=>{e.preventDefault();charDrag={x:e.clientX,f:charF};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!charDrag)return;charF=charDrag.f-(e.clientX-charDrag.x)*.025;charDraw()});
  const up=()=>{charDrag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const mid=el('div',{className:'cmid'},cv,el('div',{className:'rotB'},Bt('⟲',()=>{charF+=Math.PI/4;charDraw()}),Bt('Framifrån',()=>{charF=Math.PI/2;charDraw()}),Bt('⟳',()=>{charF-=Math.PI/4;charDraw()})));
  const L=el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),R=el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen'].map(slot));
  const st=hero.st||{},row=(a,b,c)=>el('div',{className:'crow2'},el('span',{textContent:a}),el('b',{textContent:b,style:c?'color:'+c:''}));
  const box=(t,...rows)=>el('div',{className:'cbox'},el('div',{className:'cbh',textContent:t}),...rows);
  const stats=el('div',{className:'cstats'},
   box('Föremålsnivå',el('div',{className:'cil',textContent:String(ilvlAvg())}),el('div',{className:'small ctr',textContent:'Gearscore '+gearScore()})),
   box('Egenskaper',row('Styrka',(st.str|0)+(hero.cls==='krigare'?5:0)),row('Smidighet',(st.agi|0)+(hero.cls==='rogue'?10:0)),row('Intellekt',(st.int|0)+(hero.cls==='magiker'?10:hero.cls==='warlock'?5:0)),row('Uthållighet',st.sta|0),row('Skada',Math.round(S.dmg)),row('Rustning',S.def),row('Liv',S.mhp),row('Mana',S.mmp)),
   box('Förbättringar',row('Kritisk träff',pct(S.crit)),row('Undvika',pct(S.dodge)),row('Blockera',pct(S.block||0)),row('Hastighet',pct((S.haste||1)-1)),row('Läkning',pct((S.healm||1)-1)),row('Rörelsefart',pct((S.spd||1)-1)),row('PvP-motstånd',S.res),row('Roll',ROLN?ROLN[myRole()]:'')));
  pnlB.append(el('div',{className:'cwin'},el('div',{className:'cpaper'},L,mid,R),stats));
  if(sel){const it=sel,worn=hero.eq[it.s]&&hero.eq[it.s].id===it.id;pnlB.append(itemDetail(it,[Bt(worn?'Ta av':'Utrusta',()=>equipToggle(it))]))}
  else pnlB.append(Pp('Tryck på ett föremål för att se det. Dra i figuren för att vrida den.','small'));
  requestAnimationFrame(charDraw)}
 else if(charTab==='skill'){const bar=(n,v,mx,col,sub)=>el('div',{className:'sbar'},el('div',{className:'sbt'},el('span',{textContent:n}),el('b',{textContent:Math.floor(v)+' / '+mx})),el('div',{className:'sbg'},el('i',{style:'width:'+Math.min(100,v/mx*100).toFixed(1)+'%;background:'+(col||'#c9a26a')})),sub?el('small',{textContent:sub}):'');
  const cap=wskCap();pnlB.append(H3('Vapenfärdigheter'),Pp('Ökar när du träffar fiender med vapnet. Taket är 5 per nivå. Full färdighet ger upp till +5 % skada med vapnet.','small'));
  const cw=curWb();for(const k in WSKN){const own=(CLW[hero.cls]||[]).includes(k)||k===cw;if(!own)continue;pnlB.append(bar(WSKN[k]+(k===cw?' · i handen':''),wskGet(k),cap,k===cw?'#e2b53a':'#8a7a5a'))}
  pnlB.append(H3('Strid'),bar('Försvar',X11().dsk||1,cap,'#7fb0ff','Ökar när du blir träffad. Full färdighet ger +2 % undvikande.'));
  const PN=[['gruv','Gruvdrift'],['ort','Örtkunskap'],['fiske','Fiske'],['flan','Flå'],['smide','Smide'],['alkemi','Alkemi'],['matlag','Matlagning'],['juvel','Juvelslipning'],['fortr','Förtrollning']];
  pnlB.append(H3('Yrken'));for(const [k,n] of PN)pnlB.append(bar(n,hero.prof[k]||1,100,'#7dd06a'));
  if(sp)pnlB.append(H3('Inriktning'),bar(sp.n+' · '+(ROLN?ROLN[myRole()]:''),hero.lvl,60,'#c45cff'))}
 else if(charTab==='rep'){pnlB.append(H3('Rykte'));for(const k in REP){const v=(hero.rep||{})[k]||0,li=repLv(v),nx=REPL[li+1],base=REPL[li][0];pnlB.append(el('div',{className:'sbar'},el('div',{className:'sbt'},el('span',{textContent:REP[k]}),el('b',{textContent:REPL[li][1]+' · '+v+(nx?' / '+nx[0]:'')})),el('div',{className:'sbg'},el('i',{style:'width:'+(nx?Math.min(100,(v-base)/(nx[0]-base)*100):100).toFixed(1)+'%;background:#4fa0d0'}))))}}
 else{pnlB.append(H3('Valuta'),el('div',{className:'list'},LI('Guld',String(hero.gold),'#f2d04a'),LI('Ära',String(hero.honor),'#ff9a9a'),LI('Arenarating',String(hero.ar),'#ffb0f0'),LI('Legendariska orbar',String(hero.mat.orb||0),'#ff8a1e'),LI('Magiskt stoft',String(hero.mat.stoft||0),'#c9b6ff'),LI('Magiska kristaller',String(hero.mat.kristall||0),'#9fe0ff'),LI('Läkedrycker',String(hero.pots),'#7dff9a')))}};
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='c'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(pnlK==='char')closePnl();else{charTab='char';openPnl('char')}}},true);

/* =================== klicka på spelare: meny, inspektera, små förfrågningsrutor =================== */
function peerAt(wx,wy){let best=null,bd=1e9;for(const q of peers.values()){if(q.z!==Z.z||q.lk&&q.lk.st)continue;const d=Math.hypot(q.x-wx,q.y-26-wy);if(d<30&&d<bd){bd=d;best=q}}return best}
function pmClose(){const m=$('#pmenu');if(m)m.remove()}
function peerMenu(q,sx,sy){pmClose();if(!q)return;const iv=q.iv||{};
 const B2=(t,f,c)=>{const b=el('button',{type:'button',className:'btn'+(c?' '+c:''),textContent:t});b.onclick=e=>{e.stopPropagation();pmClose();f()};return b};
 const items=[B2('Inspektera',()=>{inspSel=q.id;inspTab='char';openPnl('pinsp')},'gold'),B2('Bjud in i grupp',()=>partyInvite(q)),B2('Utmana till duell',()=>{if(!room)return;room.emit('social',{to:q.id,op:'duel',n:hero.name}).catch(()=>{});msg('Utmanade '+q.n+' till duell')}),
  B2('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';openChat()}),B2('Handla',()=>tradeReq(q))];
 if(q.by&&!hero.fr.some(f=>f.u===q.by))items.push(B2('Lägg till vän',()=>{hero.fr.push({u:q.by,n:q.n});msg(q.n+' är nu din vän');dirty=1}));
 items.push(B2('Mer…',()=>{plrSel=q.id;_openPnlS('plr')}));
 if(isAdmin())items.push(B2('Admin…',()=>{admSel=q.id;openPnl('adm')},'red'));
 const m=el('div',{id:'pmenu'},el('div',{className:'pmh'},el('b',{textContent:q.n}),el('small',{textContent:'Nivå '+q.l+' '+(RC[q.r]?RC[q.r].n:'')+' '+(CL[q.c]?CL[q.c].n:'')+(iv.gu?' · <'+iv.gu+'>':'')})),...items);
 document.body.append(m);const r=m.getBoundingClientRect();m.style.left=Math.max(6,Math.min(innerWidth-r.width-6,sx-r.width/2))+'px';m.style.top=Math.max(6,Math.min(innerHeight-r.height-6,sy-r.height-24))+'px'}
addEventListener('pointerdown',e=>{const m=$('#pmenu');if(m&&!m.contains(e.target))pmClose()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')pmClose()},true);
cv.addEventListener('pointerdown',e=>{if(!hero||GM.on||!Z)return;if(e.pointerType==='mouse'&&e.button!==0)return;const w=gmWorld(e.clientX,e.clientY),q=peerAt(w.x,w.y);if(!q)return;e.preventDefault();e.stopImmediatePropagation();peerMenu(q,e.clientX,e.clientY)},true);
/* F/mellanslag vid en spelare öppnar menyn i stället för hela panelen */
const _openPnlS=openPnl;
openPnl=function(k){if(k==='plr'&&plrSel){const q=peers.get(plrSel);if(q){const sx=(q.x-camX)*ZOOM,sy=(q.y-60-camY)*ZOOM;peerMenu(q,sx,sy);return}}
 if(k==='dreq'||k==='treq'||k==='pinv'){miniOpen(k);return}if(miniK)miniClose();return _openPnlS(k)};
/* liten ruta mitt på skärmen för duell, handel och gruppinbjudan */
let miniK=null;
function miniOpen(k){miniK=k;let box=$('#askBox');if(!box){box=el('div',{id:'askBox'},el('div',{className:'mnh'}),el('div',{className:'mnb'}));document.body.append(box)}box.hidden=false;
 const T2=box.querySelector('.mnh'),B=box.querySelector('.mnb');pnlB.replaceChildren();const f=PANELS[k];if(!f){miniClose();return}f(T2);const kids=[...(pnlB.children||[])];B.replaceChildren(...kids);if(!kids.length)miniClose()}
function miniClose(){miniK=null;const b=$('#askBox');if(b)b.hidden=true}
const _closePnlS=closePnl;closePnl=function(){if(miniK){miniClose();return}return _closePnlS()};
/* inspektera en annan spelare som karaktärsfönstret */
let inspSel=null,inspTab='char',inspF=Math.PI/2,inspDrag=null;
function inspDraw(){const c=$('#inspCv'),q=peers.get(inspSel);if(!c||!q||!q.lk)return;const lk=Object.assign({},q.lk);delete lk.mo;delete lk.gx;delete lk.em;delete lk.rl;delete lk.st;delete lk.au;drawPrevOn(c,q.c,q.r,lk,inspF)}
setInterval(()=>{if(pnlK==='pinsp')inspDraw()},50);
PANELS.pinsp=T2=>{const q=peers.get(inspSel);if(!q){T2.textContent='Inspektera';pnlB.append(Pp('Spelaren är inte här längre.'));return}const iv=q.iv||{};
 T2.textContent=q.n+' · nivå '+q.l+' '+(iv.sp?iv.sp+' ':'')+(CL[q.c]?CL[q.c].n:'');
 const eq={};for(const e of iv.eq||[])eq[e[0]]=e;
 const slot=k=>{const e=eq[k];const b=el('div',{className:'cell cslot'});if(e){b.append(el('span',{textContent:e[1],style:'font-weight:700;color:'+(RAR[e[2]]?RAR[e[2]].c:'#fff')}),el('small',{textContent:SLN[k]+' · nivå '+e[3]}));b.style.borderColor=(RAR[e[2]]?RAR[e[2]].c:'#555')+'88'}else b.append(el('small',{textContent:SLN[k]}));return b};
 const cvs=el('canvas',{id:'inspCv',width:420,height:480});cvs.style.cssText='width:100%;max-width:340px;aspect-ratio:7/8;display:block;margin:0 auto;touch-action:none;cursor:grab';
 cvs.addEventListener('pointerdown',e=>{e.preventDefault();inspDrag={x:e.clientX,f:inspF};try{cvs.setPointerCapture(e.pointerId)}catch(_){}});cvs.addEventListener('pointermove',e=>{if(!inspDrag)return;inspF=inspDrag.f-(e.clientX-inspDrag.x)*.025;inspDraw()});const up=()=>{inspDrag=null};cvs.addEventListener('pointerup',up);cvs.addEventListener('pointercancel',up);
 const row=(a,b,c)=>el('div',{className:'crow2'},el('span',{textContent:a}),el('b',{textContent:String(b),style:c?'color:'+c:''})),box=(t,...r)=>el('div',{className:'cbox'},el('div',{className:'cbh',textContent:t}),...r);
 const stats=el('div',{className:'cstats'},box('Gearscore',el('div',{className:'cil',textContent:String(iv.gs||0)})),box('Om spelaren',row('Ras',RC[q.r]?RC[q.r].n:''),row('Klass',CL[q.c]?CL[q.c].n:''),row('Inriktning',iv.sp||'Ingen'),row('Roll',ROLN[peerRole(q)]),row('Fraktion',FAN[q.fa]||''),row('Guild',iv.gu||'Ingen'),row('Arenarating',iv.ar||1500),row('Prestationspoäng',iv.ac||0)));
 pnlB.append(el('div',{className:'cwin'},el('div',{className:'cpaper'},el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),el('div',{className:'cmid'},cvs,el('div',{className:'rotB'},Bt('⟲',()=>{inspF+=Math.PI/4;inspDraw()}),Bt('Framifrån',()=>{inspF=Math.PI/2;inspDraw()}),Bt('⟳',()=>{inspF-=Math.PI/4;inspDraw()}))),el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen'].map(slot))),stats));
 pnlB.append(el('div',{className:'row'},Bt('Bjud in i grupp',()=>partyInvite(q)),Bt('Duell',()=>{if(room)room.emit('social',{to:q.id,op:'duel',n:hero.name}).catch(()=>{});msg('Utmanade '+q.n)}),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()}),Bt('Handla',()=>{closePnl();tradeReq(q)})));
 requestAnimationFrame(inspDraw)};
/* =================== admins och /kommandon =================== */
let admReady=0,ADMU=new Set(),admSel=null,admOn=0,admT=0,admRef=null;
const isAdmin=()=>!!canGM||(!!uid&&ADMU.has(uid));
function admLoad(){if(!db||admRef)return;try{admRef=db.doc('meta/admins');const f=d=>{const u=d&&Array.isArray(d.uids)?d.uids.map(String):[];ADMU=new Set(u);admReady=1;if(canGM&&uid&&!ADMU.has(uid)){const names=d&&d.names&&typeof d.names==='object'?d.names:{};names[uid]=hero?hero.name:'Admin';admRef.set({uids:[...ADMU,uid],names}).catch(()=>{})}};
 if(admRef.onSnapshot)admRef.onSnapshot(s=>f(s&&s.exists?s.data():null),()=>{});else admRef.get().then(s=>f(s&&s.exists?s.data():null)).catch(()=>{})}catch(e){admRef=null}}
function admTick(){if(!hero)return;if(!admOn&&room&&room.on){admOn=1;try{room.on('adm',onAdm,()=>{})}catch(e){}}if(db&&!admRef)admLoad()}
setInterval(admTick,2000);
const findPeer=n=>{n=String(n||'').toLowerCase();if(!n)return null;let best=null;for(const q of peers.values()){const nm=(q.n||'').toLowerCase();if(nm===n)return q;if(!best&&nm.startsWith(n))best=q}return best};
function admSend(cmd,to,extra){if(!room){msg('Kräver uppkoppling');return}room.emit('adm',Object.assign({cmd,to:to||'*'},extra||{})).catch(()=>msg('Kunde inte skicka'))}
function admSetList(add,q){if(!admRef||!q||!q.by){msg('Hittar inte spelarens konto');return}admRef.get().then(s=>{const d=s&&s.exists?s.data():{};const u=new Set((d.uids||[]).map(String)),names=d.names||{};if(add){u.add(q.by);names[q.by]=q.n}else{u.delete(q.by);delete names[q.by]}return admRef.set({uids:[...u],names})}).then(()=>{msg(q.n+(add?' är nu admin':' är inte längre admin'));admSend('info',q.id,{t:add?'Du är nu admin. Skriv /hjälp för kommandon.':'Du är inte längre admin.'})}).catch(()=>msg('Bara admins kan ändra admin-listan'))}
function onAdm(m){const d=m.data||{};if(!hero||m.sameTab)return;if(!m.by||!ADMU.has(String(m.by)))return;if(d.to!=='*'&&d.to!==myLab)return;const who=(peers.get(m.peer)||{}).n||'Admin',t=clean(d.t).slice(0,200);
 if(d.cmd==='ann'){addChat('s','Admin '+who,t);msg('📢 '+t)}
 else if(d.cmd==='info'){addChat('s','Admin '+who,t);msg(t)}
 else if(d.cmd==='summon'){const z=String(d.z||''),x=num(d.x),y=num(d.y);if(ZN[z]||z==='stad'){msg(who+' kallar dig till sig');if(Z.z!==z)travel(z,{x,y});else{P.x=x+30;P.y=y;P.px=P.x;P.py=P.y}}}
 else if(d.cmd==='kick'){msg('Du blev utsparkad av en admin'+(t?': '+t:''));setTimeout(()=>{try{toStart()}catch(e){}},600)}
 else if(d.cmd==='gold'){const n=Math.max(-1e6,Math.min(1e6,num(d.n)|0));hero.gold=Math.max(0,hero.gold+n);msg(who+' gav dig '+n+' guld');dirty=1}
 else if(d.cmd==='heal'){P.hp=S.mhp;P.mp=S.mmp;msg(who+' läkte dig')}
 else if(d.cmd==='lvl'){const n=Math.max(1,Math.min(60,num(d.n)|0));hero.lvl=n;hero.xp=0;recalc();P.hp=S.mhp;msg('En admin satte din nivå till '+n);dirty=1}}
const ADMH=[['/hjälp','Visar kommandona'],['/admins','Visar alla admins'],['/admin lägg <namn>','Gör spelaren till admin'],['/admin ta <namn>','Tar bort admin'],['/ann <text>','Meddelande till alla'],['/tp <namn>','Teleportera dig till spelaren'],['/kalla <namn>','Kalla spelaren till dig'],['/kick <namn> [orsak]','Skicka spelaren till startskärmen'],['/guld <antal> [namn]','Ge guld (till dig eller spelaren)'],['/nivå <nivå> [namn]','Sätt nivå'],['/läk [namn]','Läk fullt'],['/gud','Odödlig på/av'],['/fart <1–5>','Ändra din fart']];
function admCmd(c,args){const a=args.split(' ').filter(Boolean),self=()=>!a.length;
 if(c==='hjälp'||c==='help'){for(const [k,d] of ADMH)addChat('s','Admin',k+' · '+d);openChat();return}
 if(c==='admins'){admRef&&admRef.get().then(s=>{const d=s&&s.exists?s.data():{};const n=d.names||{};addChat('s','Admins',(d.uids||[]).map(u=>n[u]||u.slice(0,6)).join(', ')||'Inga')});return}
 if(c==='admin'){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet här');return}admSetList(a[0]==='lägg'||a[0]==='add',q);return}
 if(c==='ann'){const t=args.trim();if(!t)return;admSend('ann','*',{t});addChat('s','Admin '+hero.name,t);return}
 if(c==='tp'){const q=findPeer(args);if(!q){msg('Hittar ingen spelare med det namnet');return}if(q.z!==Z.z)travel(q.z,{x:q.x+30,y:q.y});else{P.x=q.x+30;P.y=q.y;P.px=P.x;P.py=P.y}msg('Teleporterade till '+q.n);return}
 if(c==='kalla'||c==='summon'){const q=findPeer(args);if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('summon',q.id,{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)});msg('Kallade '+q.n);return}
 if(c==='kick'){const q=findPeer(a[0]);if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('kick',q.id,{t:a.slice(1).join(' ')});msg('Sparkade '+q.n);return}
 if(c==='guld'||c==='gold'){const n=num(a[0])|0;if(a.length>1){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('gold',q.id,{n});msg('Gav '+q.n+' '+n+' guld')}else{hero.gold=Math.max(0,hero.gold+n);dirty=1;msg('+'+n+' guld')}return}
 if(c==='nivå'||c==='lvl'||c==='level'){const n=Math.max(1,Math.min(60,num(a[0])|0));if(a.length>1){const q=findPeer(a.slice(1).join(' '));if(!q){msg('Hittar ingen spelare med det namnet');return}admSend('lvl',q.id,{n});msg('Satte '+q.n+' till nivå '+n)}else{hero.lvl=n;hero.xp=0;recalc();P.hp=S.mhp;dirty=1;msg('Nivå '+n)}return}
 if(c==='läk'||c==='heal'){if(self()){P.hp=S.mhp;P.mp=S.mmp;msg('Läkt')}else{const q=findPeer(args);if(q){admSend('heal',q.id);msg('Läkte '+q.n)}}return}
 if(c==='gud'||c==='god'){P.god=!P.god;msg('Odödlig: '+(P.god?'på':'av'));return}
 if(c==='fart'||c==='speed'){const n=Math.max(1,Math.min(5,num(a[0])||1));admSpeed=n;recalc();msg('Fart ×'+n);return}
 msg('Okänt kommando. Skriv /hjälp')}
let admSpeed=1;
const _v11StA=v11St;v11St=function(o){_v11StA(o);if(admSpeed>1&&isAdmin())o.spd*=admSpeed};
const _sendChatA=sendChat;sendChat=function(t){const s=clean(t);if(s[0]==='/'&&hero){const sp=s.indexOf(' '),c=(sp<0?s.slice(1):s.slice(1,sp)).toLowerCase(),args=sp<0?'':s.slice(sp+1);
  const ADMC=['hjälp','help','admins','admin','ann','tp','kalla','summon','kick','guld','gold','nivå','lvl','level','läk','heal','gud','god','fart','speed'];
  if(ADMC.includes(c)){if(!isAdmin()){if(c==='hjälp'||c==='help'){addChat('s','Hjälp','/dansa /vinka /sitt /skratta /buga');return}msg('Bara admins kan använda det kommandot');return}admCmd(c,args);return}}
 return _sendChatA(t)};
PANELS.adm=T2=>{const q=peers.get(admSel);T2.textContent='Admin'+(q?' · '+q.n:'');if(!q){pnlB.append(Pp('Spelaren är inte här längre.'));return}
 pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},Bt('Teleportera dit',()=>{closePnl();admCmd('tp',q.n)}),Bt('Kalla hit',()=>admCmd('kalla',q.n)),Bt('Läk',()=>admCmd('läk',q.n)),Bt('Ge 1000 guld',()=>admCmd('guld','1000 '+q.n)),Bt('Kicka',()=>admCmd('kick',q.n),'red'),
  ADMU.has(q.by)?Bt('Ta bort admin',()=>admSetList(false,q),'red'):Bt('Gör till admin',()=>admSetList(true,q),'gold')),Pp('Skriv /hjälp i chatten för alla kommandon.','small'))};

/* =================== zonredigering för admins: väggar, golv, vatten, trappor, broar, facklor, flytta portaler =================== */
const ZE={on:false,tool:'vagg',br:1,undo:[],drag:null,dirty:false,down:false,last:''};
const ZET=[['vagg','Vägg'],['golv','Golv'],['vatten','Vatten'],['trappa','Trappa'],['bro','Bro'],['fackla','Fackla'],['flytta','Flytta'],['radera','Ta bort']];
const zeKey=z=>'zone_'+String(z).replace(/[^a-z0-9_]/gi,'_');
function zeMini(Zn){const N=Zn.N,mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d'),d=c.createImageData(N,N);const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const pl=Zn.pal;
 const F=hx(pl.f[0]).map(v=>Math.min(255,v*(pl.fog<.5?1:2.2))),Wc=hx(pl.w[0]).map(v=>v*.6),Hc=[150,60,50],Wa=[40,90,120];
 for(let i=0;i<N*N;i++){const o=i*4,col=Zn.M[i]===2?Hc:Zn.M[i]===3?Wa:Zn.M[i]?Wc:F;d.data[o]=col[0];d.data[o+1]=col[1];d.data[o+2]=col[2];d.data[o+3]=255}c.putImageData(d,0,0);Zn.mm=mm}
/* lagrade ändringar läses in och läggs på zonen */
const ZEDATA={},ZESUB={};
function zeApply(Zn,d){if(!Zn||!d)return;const N=Zn.N;Zn.zeOrig=Zn.zeOrig||{};
 for(const k in Zn.zeOrig){Zn.M[+k]=Zn.zeOrig[k]}Zn.zeOrig={};
 if(typeof d.t==='string'&&d.t)for(const p of d.t.split(',')){const [a,b]=p.split(':');const i=a|0,v=b|0;if(i<0||i>=N*N||![0,1,3].includes(v))continue;const x=i%N,y=i/N|0;if(x<1||y<1||x>=N-1||y>=N-1)continue;if(!(i in Zn.zeOrig))Zn.zeOrig[i]=Zn.M[i];Zn.M[i]=v}
 Zn.zeObj=(Array.isArray(d.ad)?d.ad:[]).slice(0,600).filter(o=>o&&['trappa','bro','fackla'].includes(o.k)).map(o=>({k:o.k,x:num(o.x),y:num(o.y),r:(num(o.r)|0)&3}));
 Zn.torches=(Zn.torches||[]).filter(t=>!t.ze);for(const o of Zn.zeObj)if(o.k==='fackla')Zn.torches.push({x:o.x,y:o.y,post:1,ze:1});
 Zn.zeRm=new Set((Array.isArray(d.rm)?d.rm:[]).map(String));
 for(const m of Array.isArray(d.mv)?d.mv:[]){const L=Zn[m.t];if(!Array.isArray(L)||!['portals','st','wps','torches','decor','camps','chests','nodes','fish'].includes(m.t))continue;const o=L[m.i|0];if(!o)continue;if(o._ox==null){o._ox=o._mvx!=null?o._mvx:o.x;o._oy=o._mvy!=null?o._mvy:o.y}o.x=num(m.x);o.y=num(m.y);if(m.t==='camps'&&Zn.cs&&Zn.cs[o.id])delete Zn.cs[o.id]}
 for(const t of ['decor','torches','chests','nodes'])if(Array.isArray(Zn[t]))for(let i=0;i<Zn[t].length;i++){const o=Zn[t][i];const rmv=Zn.zeRm.has(t+':'+i);if(rmv&&o._rx==null){o._rx=o.x;o.x=-1e6}else if(!rmv&&o._rx!=null){o.x=o._rx;o._rx=null}}
 zeMini(Zn)}
function zeLoad(Zn){if(!Zn||!db||ZESUB[Zn.z])return;try{const ref=db.doc('maps/'+zeKey(Zn.z));ZESUB[Zn.z]=ref;const f=s=>{const d=s&&s.exists?s.data():null;ZEDATA[Zn.z]=d;if(d)zeApply(Zn,d)};if(ref.onSnapshot)ref.onSnapshot(f,()=>{});else ref.get().then(f).catch(()=>{})}catch(e){}}
const _postGenZE=postGen;postGen=function(Zn){const r=_postGenZE(Zn);try{if(r&&!String(r.z).startsWith('hus:')&&!String(r.z).startsWith('hem:')&&!r.gm){if(ZEDATA[r.z])zeApply(r,ZEDATA[r.z]);setTimeout(()=>zeLoad(r),0)}}catch(e){}return r};
setInterval(()=>{if(Z&&db&&!ZESUB[Z.z]&&!Z.gm&&!String(Z.z).startsWith('hus:')&&!String(Z.z).startsWith('hem:'))zeLoad(Z)},3000);
/* rita trappor och broar på golvet */
function zeDrawObj(o,tm){g.save();g.translate(o.x,o.y);g.rotate(o.r*Math.PI/2);const s=T*.5;
 if(o.k==='trappa'){for(let i=0;i<4;i++){const y=-s+i*s/2;g.fillStyle=shadeC('#8d8070',-.06*i);g.fillRect(-s,y,s*2,s/2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-s,y,s*2,2);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-s,y+s/2-3,s*2,3)}g.strokeStyle=OL;g.lineWidth=2;g.strokeRect(-s,-s,s*2,s*2)}
 else if(o.k==='bro'){for(let i=0;i<5;i++){const x=-s+i*s*2/5;g.fillStyle=i%2?'#7a4a2a':'#8a5a32';g.fillRect(x+1,-s,s*2/5-2,s*2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,-s,2,s*2)}g.fillStyle='#4a2c18';g.fillRect(-s,-s,s*2,4);g.fillRect(-s,s-4,s*2,4)}
 g.restore()}
const _v5FloorZE=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_v5FloorZE(x0,x1,y0,y1,tm);if(Z&&Z.zeObj)for(const o of Z.zeObj)if(o.k!=='fackla'&&o.x>(x0-1)*T&&o.x<(x1+2)*T&&o.y>(y0-1)*T&&o.y<(y1+2)*T)zeDrawObj(o,tm);
 if(ZE.on&&Z){g.save();const N=Z.N;g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();for(let x=Math.max(0,x0);x<=x1+1;x++){g.moveTo(x*T,y0*T);g.lineTo(x*T,(y1+1)*T)}for(let y=Math.max(0,y0);y<=y1+1;y++){g.moveTo(x0*T,y*T);g.lineTo((x1+1)*T,y*T)}g.stroke();
  if(mouseW&&lastIn==='mouse'){const w=gmWorld(mouseW.cx,mouseW.cy),tx=Math.floor(w.x/T),ty=Math.floor(w.y/T),b=ZE.br-1;g.strokeStyle='#ffd34d';g.lineWidth=2;g.strokeRect((tx-b)*T,(ty-b)*T,(2*b+1)*T,(2*b+1)*T)}
  g.fillStyle='rgba(255,211,77,.9)';for(const L of ['portals','st','wps'])for(const o of Z[L]||[]){g.beginPath();g.arc(o.x,o.y,6,0,7);g.fill()}g.restore()}};
/* verktyg */
function zeSetTile(tx,ty,v){const N=Z.N;if(tx<1||ty<1||tx>=N-1||ty>=N-1)return;const i=ty*N+tx;if(Z.M[i]===2||Z.M[i]===v)return;ZE.cur.push(['t',i,Z.M[i]]);Z.zeOrig=Z.zeOrig||{};if(!(i in Z.zeOrig))Z.zeOrig[i]=Z.M[i];Z.M[i]=v;ZE.dirty=true;ZE.miniT=1}
function zeAt(w){let best=null,bd=40;for(const t of ['portals','st','wps','torches','camps','chests','nodes','fish','decor']){const L=Z[t];if(!Array.isArray(L))continue;for(let i=0;i<L.length;i++){const o=L[i];if(o.x<-1e5)continue;const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<bd){bd=d;best={t,i,o}}}}
 if(Z.zeObj)for(let i=0;i<Z.zeObj.length;i++){const o=Z.zeObj[i];const d=Math.hypot(o.x-w.x,o.y-w.y);if(d<bd){bd=d;best={t:'zeObj',i,o}}}return best}
function zeApplyTool(w,first){const tx=Math.floor(w.x/T),ty=Math.floor(w.y/T),key=tx+','+ty;if(!first&&key===ZE.last&&ZE.tool!=='flytta')return;ZE.last=key;const b=ZE.br-1,cx=(tx+.5)*T,cy=(ty+.5)*T;
 if(ZE.tool==='vagg'||ZE.tool==='golv'||ZE.tool==='vatten'){const v=ZE.tool==='vagg'?1:ZE.tool==='golv'?0:3;for(let y=ty-b;y<=ty+b;y++)for(let x=tx-b;x<=tx+b;x++)zeSetTile(x,y,v);return}
 if(!first)return;
 if(ZE.tool==='trappa'||ZE.tool==='bro'||ZE.tool==='fackla'){Z.zeObj=Z.zeObj||[];const ex=Z.zeObj.find(o=>o.k===ZE.tool&&Math.hypot(o.x-cx,o.y-cy)<4);if(ex&&ZE.tool!=='fackla'){ZE.cur.push(['r',ex,ex.r]);ex.r=(ex.r+1)&3;ZE.dirty=true;return}
  const o={k:ZE.tool,x:cx,y:cy,r:0};Z.zeObj.push(o);ZE.cur.push(['a',o]);if(o.k==='fackla')Z.torches.push({x:cx,y:cy,post:1,ze:1});if(o.k==='bro'||o.k==='trappa')zeSetTile(tx,ty,0);ZE.dirty=true;return}
 if(ZE.tool==='radera'){const h=zeAt(w);if(!h)return;if(h.t==='zeObj'){Z.zeObj.splice(h.i,1);if(h.o.k==='fackla')Z.torches=Z.torches.filter(t=>!(t.ze&&t.x===h.o.x&&t.y===h.o.y));ZE.cur.push(['d',h.o]);ZE.dirty=true;return}
  if(['decor','torches','chests','nodes'].includes(h.t)){h.o._rx=h.o.x;h.o.x=-1e6;Z.zeRm=Z.zeRm||new Set();Z.zeRm.add(h.t+':'+h.i);ZE.cur.push(['x',h]);ZE.dirty=true;return}msg('Portaler och stationer kan flyttas men inte tas bort');return}
 if(ZE.tool==='flytta'){const h=zeAt(w);if(h&&h.t!=='zeObj'||h&&h.t==='zeObj'){ZE.drag=Object.assign(h,{ox:h.o.x,oy:h.o.y})}}}
function zeEndStroke(){if(ZE.drag){const h=ZE.drag;ZE.drag=null;if(h.o.x!==h.ox||h.o.y!==h.oy){ZE.cur.push(['m',h]);ZE.dirty=true}}if(ZE.cur&&ZE.cur.length){ZE.undo.push(ZE.cur);if(ZE.undo.length>80)ZE.undo.shift()}ZE.cur=[];if(ZE.miniT){ZE.miniT=0;zeMini(Z)}zeUI()}
function zeUndo(){const ops=ZE.undo.pop();if(!ops)return;for(const op of ops.reverse()){if(op[0]==='t')Z.M[op[1]]=op[2];else if(op[0]==='a'){Z.zeObj=Z.zeObj.filter(o=>o!==op[1]);if(op[1].k==='fackla')Z.torches=Z.torches.filter(t=>!(t.ze&&t.x===op[1].x&&t.y===op[1].y))}else if(op[0]==='d'){Z.zeObj.push(op[1]);if(op[1].k==='fackla')Z.torches.push({x:op[1].x,y:op[1].y,post:1,ze:1})}else if(op[0]==='r')op[1].r=op[2];else if(op[0]==='m'){op[1].o.x=op[1].ox;op[1].o.y=op[1].oy}else if(op[0]==='x'){op[1].o.x=op[1].o._rx;op[1].o._rx=null;Z.zeRm&&Z.zeRm.delete(op[1].t+':'+op[1].i)}}ZE.dirty=true;zeMini(Z);zeUI()}
function zeSerialize(){const N=Z.N,t=[];if(Z.zeOrig)for(const k in Z.zeOrig){const i=+k;if(Z.M[i]!==Z.zeOrig[k])t.push(i+':'+Z.M[i])}
 const mv=[];for(const L of ['portals','st','wps','torches','camps','chests','nodes','fish','decor'])(Z[L]||[]).forEach((o,i)=>{if(o.ze||o.x<-1e5)return;if(o._ox==null&&o._mvx==null)return;const ox=o._ox!=null?o._ox:o._mvx,oy=o._ox!=null?o._oy:o._mvy;if(o.x!==ox||o.y!==oy)mv.push({t:L,i,x:Math.round(o.x),y:Math.round(o.y)})});
 return{v:1,t:t.join(','),mv,ad:(Z.zeObj||[]).map(o=>({k:o.k,x:Math.round(o.x),y:Math.round(o.y),r:o.r})),rm:[...(Z.zeRm||[])],by:hero.name,at:Date.now()}}
function zeSave(){if(!db){msg('Kräver inloggning');return}const d=zeSerialize();db.doc('maps/'+zeKey(Z.z)).set(d).then(()=>{ZE.dirty=false;ZEDATA[Z.z]=d;msg('Zonen sparad · alla spelare ser ändringarna');if(room)room.emit('adm',{cmd:'zone',to:'*',z:Z.z}).catch(()=>{});zeUI()}).catch(()=>msg('Kunde inte spara · är du admin?'))}
function zeReset(){if(!confirmReset){confirmReset=1;msg('Tryck Återställ igen för att ta bort alla ändringar i zonen');setTimeout(()=>confirmReset=0,3000);return}confirmReset=0;if(!db)return;db.doc('maps/'+zeKey(Z.z)).set({v:1,t:'',mv:[],ad:[],rm:[],by:hero.name,at:Date.now()}).then(()=>{msg('Zonen återställd · ladda om för att se originalet');ZE.dirty=false}).catch(()=>msg('Kunde inte återställa'))}
let confirmReset=0;
/* verktygsrad */
function zeUI(){let bar=$('#zeBar');if(!ZE.on){if(bar)bar.remove();return}if(!bar){bar=el('div',{id:'zeBar'});document.body.append(bar)}
 const B=(t,f,on,cls)=>{const b=el('button',{type:'button',className:'btn'+(on?' gold':'')+(cls?' '+cls:''),textContent:t});b.onclick=e=>{e.stopPropagation();f()};return b};
 bar.replaceChildren(el('b',{textContent:'Redigera '+(ZN[Z.z]||Z.z)}),...ZET.map(([k,n])=>B(n,()=>{ZE.tool=k;zeUI()},ZE.tool===k)),B('Pensel '+ZE.br,()=>{ZE.br=ZE.br%3+1;zeUI()}),B('Ångra',zeUndo),B(ZE.dirty?'Spara •':'Spara',zeSave,false,ZE.dirty?'gold':''),B('Återställ',zeReset,false,'red'),B('Klar',()=>zeToggle(false)),
  el('small',{textContent:{vagg:'Klicka och dra för att bygga väggar',golv:'Klicka och dra för att göra golv',vatten:'Klicka och dra för att göra vatten',trappa:'Klicka för trappa · klicka igen för att vrida',bro:'Klicka för bro över vatten · klicka igen för att vrida',fackla:'Klicka för att sätta en fackla',flytta:'Dra portaler, stationer, waypoints, kistor, läger med mera',radera:'Klicka på en trappa, bro, fackla, dekor eller kista för att ta bort'}[ZE.tool]||''}))}
function zeToggle(on){if(on&&!isAdmin()){msg('Bara admins kan redigera zoner');return}if(on&&(String(Z.z).startsWith('hus:')||String(Z.z).startsWith('hem:')||Z.gm)){msg('Den här platsen kan inte redigeras');return}if(!on&&ZE.dirty){msg('Du har osparade ändringar · tryck Spara eller Klar igen');ZE.dirty=false;return}ZE.on=on;ZE.undo=[];ZE.cur=[];closePnl();zeUI();if(on)msg('Redigeringsläge · WASD för att gå runt')}
/* mus och touch i redigeringsläget */
addEventListener('pointerdown',e=>{if(!ZE.on||!hero||e.target!==cv)return;if(e.pointerType==='mouse'&&e.button!==0)return;e.preventDefault();e.stopImmediatePropagation();try{cv.setPointerCapture(e.pointerId)}catch(_){}ZE.down=true;ZE.cur=[];ZE.last='';zeApplyTool(gmWorld(e.clientX,e.clientY),true)},true);
addEventListener('pointermove',e=>{if(!ZE.on||e.target!==cv&&!ZE.down)return;if(e.pointerType==='mouse')mouseW={cx:e.clientX,cy:e.clientY};if(!ZE.down)return;e.stopImmediatePropagation();const w=gmWorld(e.clientX,e.clientY);if(ZE.drag){ZE.drag.o.x=Math.round(w.x);ZE.drag.o.y=Math.round(w.y);if(ZE.drag.o._ox==null&&ZE.drag.t!=='zeObj'){ZE.drag.o._mvx=ZE.drag.ox;ZE.drag.o._mvy=ZE.drag.oy}}else zeApplyTool(w,false)},true);
const zeUp=e=>{if(!ZE.on||!ZE.down)return;ZE.down=false;e.stopImmediatePropagation();zeEndStroke()};addEventListener('pointerup',zeUp,true);addEventListener('pointercancel',zeUp,true);
addEventListener('keydown',e=>{if(!ZE.on||typing())return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();zeUndo()}if(e.key==='Escape')zeToggle(false)},true);
/* kommandot /redigera och admin-meddelanden om ändrade zoner */
const _admCmdZE=admCmd;admCmd=function(c,args){if(c==='redigera'||c==='edit'){zeToggle(!ZE.on);return}return _admCmdZE(c,args)};
ADMH.push(['/redigera','Redigera zonen du står i (väggar, trappor, flytta portaler)']);
const _sendChatZE=sendChat;sendChat=function(t){const s=clean(t);if(/^\/(redigera|edit)\b/i.test(s)){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}zeToggle(!ZE.on);return}return _sendChatZE(t)};
const _onAdmZE=onAdm;onAdm=function(m){const d=m.data||{};if(d.cmd==='zone'&&m.by&&ADMU.has(String(m.by))&&!m.sameTab){const z=String(d.z||'');if(ZONES[z]&&ZESUB[z]&&ZESUB[z].get)ZESUB[z].get().then(s=>{const v=s&&s.exists?s.data():null;ZEDATA[z]=v;if(v)zeApply(ZONES[z],v)}).catch(()=>{});return}return _onAdmZE(m)};

/* admin: /drop <namn> [nivå|antal] – skapa föremål, material, husdjur, riddjur */
const dNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const DRR=[['vanlig',0],['magisk',1],['sallsynt',2],['legendarisk',3],['leg',3]];
function admMk(s,b,r,lv,n){const rr=RAR[r],it={id:nid(),s,b,r,lv:Math.max(1,Math.min(60,lv|0)),dmg:0,def:0,hp:0,mp:0,res:0,n:b,v:0};
 baseStats(it,(.9+Math.random()*.2)*rr.m);
 for(let i=0;i<rr.a;i++){const k=['dmg','def','hp','mp'][Math.random()*4|0];it[k]+=Math.round((k==='dmg'?1+it.lv*.8:k==='def'?2+it.lv:4+it.lv*2.5)*(.6+Math.random()*.6))}
 const low=b.toLowerCase();it.n=n||(r===2?PRE[Math.random()*PRE.length|0]+' '+low+' av '+SUF[Math.random()*SUF.length|0]:r===1?PRE[Math.random()*PRE.length|0]+' '+low:r===3?LEG[s][Math.random()*LEG[s].length|0]:b);
 if(r>=3&&s==='vapen')it.fx=Object.keys(FXN)[Math.random()*4|0];if(r>=3)it.pw=randPw();it.v=value(it);return it}
function dropCat(){const C=[],cls=hero.cls;
 for(const s of SLOTS){if(s==='pet')continue;
  for(const b of SL[s])C.push({n:b,t:'Föremål',g:(lv,r)=>admMk(s,b,r==null?2:r,lv)});
  for(const n of (LEG[s]||[]))C.push({n,t:'Legendarisk',g:lv=>admMk(s,s==='vapen'&&CLW[cls]?CLW[cls][0]:SL[s][0],3,lv,n)})}
 for(const k in SETS)for(const s of SETSLOTS){const b=SL[s][0];C.push({n:setName(k,cls)+' '+b.toLowerCase(),t:'Set',g:lv=>mkSet(k,s,Math.max(1,lv),cls)})}
 C.push({n:'Odödlighetens mantel',t:'Odödlig',g:()=>mkImmortal()});
 for(const k in PETS)C.push({n:PETS[k].n,t:'Husdjur',g:()=>mkPet(k)});
 for(const k in MOUNTS)C.push({n:MOUNTS[k].n,t:'Riddjur',m:k});
 for(const k in MATN)C.push({n:MATN[k],t:'Material',mat:k});
 C.push({n:'Läkedryck',t:'Dryck',pot:1},{n:'Guld',t:'Guld',gold:1},{n:'Ära',t:'Ära',hon:1});
 return C}
function dropFind(q){const C=dropCat(),x=dNorm(q);if(!x)return{list:[]};
 const ex=C.filter(c=>dNorm(c.n)===x);if(ex.length)return{hit:ex[0]};
 const st=C.filter(c=>dNorm(c.n).startsWith(x)),inc=C.filter(c=>!st.includes(c)&&dNorm(c.n).includes(x));const all=[...st,...inc];
 return all.length===1?{hit:all[0]}:{list:all}}
function admDrop(args){let w=String(args||'').trim().split(/\s+/).filter(Boolean);
 if(w[0]&&dNorm(w[0])==='item')w.shift();
 if(!w.length){addChat('s','Admin','/drop <namn> [nivå eller antal] · t.ex. /drop svärd 20, /drop legendarisk yxa, /drop gravsång, /drop järnmalm 50, /drop häst');openChat();return}
 let N=null;if(w.length>1&&/^\d+$/.test(w[w.length-1]))N=+w.pop();
 let r=null;w=w.filter(t=>{const m=DRR.find(d=>d[0]===dNorm(t));if(m){r=m[1];return false}return true});
 const q=w.join(' ');const f=q?dropFind(q):{list:[]};
 if(!f.hit){if(!f.list.length){msg('Hittar inget som heter "'+q+'"');return}addChat('s','Admin','Flera träffar: '+f.list.slice(0,10).map(c=>c.n).join(', ')+(f.list.length>10?' …':''));openChat();return}
 const c=f.hit,a=()=>Math.random()*6.28;
 if(c.mat){const n=Math.max(1,Math.min(9999,N||10));hero.mat[c.mat]=(hero.mat[c.mat]||0)+n;msg('+'+n+' '+c.n);snd('coin');dirty=1;return}
 if(c.pot){const n=Math.max(1,Math.min(99,N||5));hero.pots+=n;msg('+'+n+' läkedrycker');dirty=1;return}
 if(c.hon){const n=Math.max(1,Math.min(1e6,N||500));hero.honor+=n;msg('+'+n+' ära');dirty=1;return}
 if(c.gold){const n=Math.max(1,Math.min(1e7,N||1000));loot.push({x:P.x+40,y:P.y+10,k:'guld',v:n});msg(n+' guld på marken');return}
 if(c.m){if(hero.mounts.includes(c.m)){msg('Du har redan '+c.n);return}hero.mounts.push(c.m);dirty=1;msg('Nytt riddjur: '+c.n);snd('coin');return}
 const lv=N||hero.lvl;let it=c.g(lv,r);if(r!=null&&c.t==='Legendarisk')it.r=3;
 it=fixItem(it)||it;const g=a();loot.push({x:P.x+Math.cos(g)*40,y:P.y+Math.sin(g)*25+20,k:'sak',it});
 fx.push({k:'ring',x:P.x,y:P.y+20,r:50,c:RAR[it.r].c,t:.5,m:.5});snd('coin');msg('Släppte '+it.n+' (nivå '+it.lv+', '+RAR[it.r].n.toLowerCase()+')')}
ADMH.push(['/drop <namn> [nivå|antal]','Skapa föremål, material, husdjur eller riddjur (t.ex. /drop legendarisk svärd 30)']);
const _sendChatDR=sendChat;sendChat=function(t){const s=clean(t);const m=/^\/(drop|ge|item)\b\s*(.*)$/i.exec(s);if(m&&hero){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}admDrop(m[2]);return}return _sendChatDR(t)};


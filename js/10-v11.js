/* Mörkervalv · 10-v11 */
/* =================== v11: 30 förbättringar till =================== */
/* ---------- data ---------- */
Object.assign(ZN,{raid2:'Isdrottningens palats',torn:'Tornet',larena:'Lagarenan'});
Object.assign(ZLV,{raid2:[60,60],torn:[1,60],larena:[1,60]});
Object.assign(PCOL,{raid2:'#9fd8ff',torn:'#d9a441',larena:'#ff6a6a'});
PAL.raid2=Object.assign({},PAL.borg,{fog:.5});PAL.torn=Object.assign({},PAL.stad,{fog:.3});PAL.larena=Object.assign({},PAL.stad,{fog:.25});
WM.raid2=[985,95];WL.push(['borg','raid2']);WSUB.raid2='Raid · 3 bossar';
Object.assign(STL,{torn:'Gå till Tornet',larena:'Lagarenan 2 mot 2 och 3 mot 3',dummy:'Träningsdockan'});
Object.assign(TOPF,{tw:'Tornet',la:'Lagarena'});
CHN.n='Nära';CHC.n='#c9f2a0';
Object.assign(GUP,{skatt:{n:'Skattkammare',d:'+5 % guld för alla medlemmar',c:2000,lv:3},torn2:{n:'Väktartorn',d:'+3 % liv för alla medlemmar',c:3000,lv:5},gsmed:{n:'Klansmedja',d:'+3 % försvar för alla medlemmar',c:4000,lv:8},obs:{n:'Stjärnobservatorium',d:'+2 % kritisk chans för alla medlemmar',c:6000,lv:12}});
const RUNES={eld:{n:'Eldruna',d:'Förmågor sätter fiender runt dig i brand',c:'#ff8a1e'},is:{n:'Isruna',d:'Förmågor saktar ner fiender runt dig',c:'#8fd0ff'},blod:{n:'Blodruna',d:'Förmågor läker dig 3 % av ditt liv',c:'#ff4d6a'},storm:{n:'Stormruna',d:'Förmågor slår ner blixtar i två fiender till',c:'#c9b8ff'}};
const ULTN={krigare:'Titanslaget',paladin:'Gryningens dom',rogue:'Tusen dolkar',dh:'Kaosstormen',jagare:'Pilregnet',magiker:'Meteorregn',warlock:'Själsnovan',druid:'Naturens vrede'};
const DCH=[['elit3','Döda 3 elitfiender utan att dö',3],['kill100','Döda 100 monster',100],['fish5','Fånga 5 fiskar',5],['parry10','Parera 10 gånger',10],['rare2','Fäll 2 sällsynta fiender',2],['gata1','Lös en gåta vid en runsten',1],['rift1','Klara en rift',1],['torn5','Nå våning 5 i Tornet',5],['kombo5','Gör 5 förmågekombos',5],['ult3','Använd din ultimata förmåga 3 gånger',3]];
const AMBF={stad:[500,.018],aska:[300,.03],frost:[1400,.035],helv:[180,.04],trask:[700,.03],oken:[1100,.03],sjunken:[400,.035],himmel:[1800,.03],vulkan:[140,.05],borg:[1600,.04],raid:[200,.03],raid2:[1500,.035],torn:[350,.02],larena:[450,.02]};
Object.assign(TI,{mastare:{t:'Mästaren',pre:1,c:'#ffd34d',req:'Klara Mästarprovet på nivå 60',ok:h=>!!h.x11&&h.x11.mast===1},isbryt:{t:'Isbrytaren',c:'#9fd8ff',req:'Fäll Isdrottningen',ok:h=>(h.cnt.raid2q||0)>=1},tornh:{t:'Tornherren',c:'#d9a441',req:'Nå våning 25 i Tornet',ok:h=>!!h.x11&&h.x11.twb>=25},trogen:{t:'den Trogne',c:'#9be07a',req:'Spela med samma vän 7 dagar',ok:h=>!!h.x11&&Object.values(h.x11.fd).some(f=>f.n>=7)},jagaren:{t:'Prisjägaren',c:'#ffcf6a',req:'Klara 10 bossjakter',ok:h=>(h.cnt.hunt||0)>=10}});
NEWS.unshift(['Version 11 · 30 nyheter till',['Närchatt: kanalen ”Nära” når bara spelare runt dig, och med uppläsning på hörs de svagare ju längre bort de står.','Förmågekombos: tre olika förmågor inom 4 sekunder ger +20 % skada.','Ultimat förmåga: den nya stjärnknappen laddas av strid (tangent U).','Mästarprovet på nivå 60 gör din ultimata förmåga starkare.','Elitfiender kan ha två egenskaper, och nattens monster är starkare men ger mer.','Träningsdocka i Kronstad som visar skada per sekund.','Ny raid: Isdrottningens palats med tre bossar (via Isborgen).','Lagarenan 2 mot 2 och 3 mot 3 med rating, och Tornet med oändligt många våningar.','Bossjakt, dagliga utmaningar, världshändelser och hemliga runbossar.','Transmog av hela set, runor i vapen, plocka isär föremål, beställningar hos smeder och skattkistor.','Klanträd med nya byggnader, banklogg och veckouppdrag för klanen.','Kompisbelöningar, inspektera spelare som docka och hjältesidor som kan delas med en kod.','Väder som påverkar striden, stadsbor som sover på natten, ljudlandskap och stridstrummor.','Automatisk upplockning med filter och aviseringar när spelet ligger i bakgrunden.']]);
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
function zoneV11(Zn){const z=Zn.z;if(z==='stad'){const put=(k,n,x,y)=>{const s=openSpot(Zn,x*T,y*T);if(s)Zn.st.push({k,x:s.x,y:s.y,n})};put('torn','Tornväktaren',44,34);put('larena','Arenamästaren',31,46);}
 if(z==='borg'){const s=openSpot(Zn,(Zn.C+6.5)*T,(Zn.C-5.5)*T);if(s)Zn.portals.push({x:s.x,y:s.y,to:'raid2'})}}
const _gz11=genZone;genZone=function(z){const Zn=_gz11(z);try{zoneV11(Zn)}catch(e){repErr(e.message,'zoneV11')}return Zn};
/* ---------- 1 kombos, 2 ultimat, 14 runor ---------- */
let KB=[];
const _useAb11=useAb;useAb=function(i,tg){const a0=P.acd[i],s0=P.scd;_useAb11(i,tg);const used=i===0?(P.scd>0&&!(s0>0)):(P.acd[i]>0&&!(a0>0));if(used)try{abUsed(i)}catch(e){repErr(e.message,'abUsed')}};
function abUsed(i){const now=performance.now();KB=KB.filter(k=>now-k.t<4000);KB.push({i,t:now});if(new Set(KB.map(k=>k.i)).size>=3){KB=[];if((buffV('dmg')||0)<1.2)setBuff('dmg',1.2,5);pop(P.x,P.y-96,'Förmågekombo!','#ffb84a');addShake(4);fxAdd({k:'ring',x:P.x,y:P.y,r:80,c:'#ffb84a',t:.5,m:.5});cntAdd('kombo')}
 const w=hero.eq.vapen;if(!w||!RUNES[w.ru])return;const near=r=>mobs.filter(m=>!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<r&&losClear(P.x,P.y,m.x,m.y));
 if(w.ru==='eld')for(const m of near(200))applyDeb(m,'burn',3,S.dmg*.25);else if(w.ru==='is'){for(const m of near(200))applyDeb(m,'slow',2.5)}else if(w.ru==='blod'){P.hp=Math.min(S.mhp,P.hp+S.mhp*.03)}else if(w.ru==='storm'){const L=near(280).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,2);for(const m of L){fxAdd({k:'beam',x1:P.x,y1:P.y-30,x2:m.x,y2:m.y-14,c:'#c9b8ff',t:.25,m:.25});hitMob(m,S.dmg*.8,{})}}}
let ulting=false;
/* v200 · DI: guldringen runt attackknappen (#bAtk::after, --ult i index.html) visar ultladdningen.
   Anropas från ultAdd (varje träff, ingen tick behövs) och ultUse; slow11 synkar dessutom
   som fallback vid hjältebyte/laddning. Ingen balansändring: bara spegling av x.ult. */
function ultRingSync(){try{if(!hero)return;const b=$('#bAtk');if(!b)return;const u=X11().ult|0;b.style.setProperty('--ult',(u/100).toFixed(2));b.classList.toggle('ultfull',u>=100)}catch(e){}}
function ultAdd(v){const x=X11();if(ulting||x.ult>=100)return;x.ult=Math.min(100,x.ult+v*(x.mast?1.3:1));ultRingSync()}
const _dlogH11=dlogH;dlogH=function(m,d,crit,o){_dlogH11(m,d,crit,o);if(!o.dot&&S&&S.dmg)ultAdd(Math.min(4,d/S.dmg*1.2));if(m.dummy)DUM.push({t:performance.now(),v:d})};
const _dlogT11=dlogT;dlogT=function(d,pvp){_dlogT11(d,pvp);if(S&&S.mhp)ultAdd(d/S.mhp*40)};
function ultUse(){if(!hero||P.dead>0||layEdit||CIN)return;const x=X11();if(x.ult<100){msg('Ultimat förmåga laddas: '+Math.floor(x.ult)+' %');return}x.ult=0;ultRingSync();cntAdd('ult');const k=x.mast?12:8,R0=x.mast?260:220;
 ulting=true;try{for(const m of sphMobs(P.x,P.y,R0))if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<R0&&losClear(P.x,P.y,m.x,m.y)){hitMob(m,S.dmg*k,{});if(!m.dead&&!m.wb&&!m.raidb)applyDeb(m,'stun',1.5)}}finally{ulting=false}
 P.hp=Math.min(S.mhp,P.hp+S.mhp*.25);if((buffV('dmg')||0)<1.3)setBuff('dmg',1.3,6);fxAdd({k:'boom',x:P.x,y:P.y,r:R0,t:.7,m:.7},{k:'pillar',x:P.x,y:P.y,t:1.2,m:1.2},{k:'ring',x:P.x,y:P.y,r:R0,c:'#ffd34d',t:.6,m:.6});addShake(10);snd('boss');pop(P.x,P.y-110,ULTN[hero.cls]||'Ultimat!','#ffd34d');dirty=1}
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
function af2Tick(dt){for(const m of mobs){if(!m.af2||m.dead)continue;if(m.af2==='tele'&&m.aggro){m.tt2-=dt;if(m.tt2<=0){m.tt2=5;for(let i=0;i<10;i++){const a=Math.random()*6.28,x=P.x+Math.cos(a)*70,y=P.y+Math.sin(a)*70;if(!blocked(x,y,m.r)){fxAdd({k:'puff',x:m.x,y:m.y,c:'#c45cff',t:.5,m:.5});m.x=x;m.y=y;fxAdd({k:'puff',x,y,c:'#c45cff',t:.5,m:.5});break}}}}
 if(m.af2==='frys'&&m.lunge>.15&&!m.fzc2&&Math.hypot(m.x-P.x,m.y-P.y)<m.r+P.r+14){m.fzc2=1;if(Math.random()<.35)applyPDeb('freeze')}if(m.lunge<=0)m.fzc2=0}}
/* ---------- 5 träningsdocka ---------- */
let DUM=[];
function dummyTick(){if(Z.z!=='stad'){return}const s=Z.st.find(s=>s.k==='dummy');if(!s)return;let d=mobs.find(m=>m.dummy);if(!d){d=mkMobFrom(0,Math.max(1,hero.lvl),s.x+72,s.y,{local:1});Object.assign(d,{dummy:1,sp:0,dmg:0,xp:0,tint:'#8a6a3a',mhp:1e7,hp:1e7,role:undefined,af:undefined,af2:undefined,night:0});mobs.push(d)}d.x=s.x+72;d.y=s.y;d.aggro=0;d.hp=d.mhp}
const _mobAI11=mobAI;mobAI=function(m,dt){if(m.dummy){m.hit-=dt;for(const k in m.db){m.db[k].t-=dt;if(m.db[k].dps){m.db[k].tk-=dt;if(m.db[k].tk<=0){m.db[k].tk=.5;hitMob(m,m.db[k].dps*.5,{dot:1,nocrit:1,noMeter:m.db[k].src==='bot'?1:0})}}if(m.db[k]&&m.db[k].t<=0)delete m.db[k]}return}return _mobAI11(m,dt)};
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
const SALV=[1,2,3,4,8,12];
function salvage(it,quiet){if(!it||it.lk||it.s==='pet')return false;const i=hero.bag.findIndex(b=>b.id===it.id);if(i<0)return false;hero.bag.splice(i,1);const st=SALV[it.r]||1;gainMat('stoft',st);let t='+'+st+' magiskt stoft';if(it.r>=2){gainMat('kristall',1);t+=', +1 kristall'}if(it.r>=4&&Math.random()<.25){gainMat('orb',1);t+=', +1 orb'}if(!quiet)msg('Plockade isär '+it.n+': '+t);dirty=1;return true}
let soTab='bestall',soList=null,soMine=null;
async function soLoad(){if(!db||!uid)return;try{const a=await db.collection('sorder').where('st','==','open').limit(40).get();soList=a.docs.map(d=>Object.assign({id:d.id},d.data()||{})).filter(o=>SLN[o.s]).sort((a,b)=>num(b.pay)-num(a.pay));const b=await db.collection('sorder').where('by','==',uid).limit(30).get();soMine=b.docs.map(d=>Object.assign({id:d.id},d.data()||{})).filter(o=>o.st!=='hamtad'&&o.st!=='avbruten');if(pnlK==='bestall')renderPnl()}catch(e){soList=soList||[];soMine=soMine||[]}}
PANELS.bestall=T2=>{T2.textContent='Smedsbeställningar';if(!db||!uid){pnlB.append(Pp('Beställningar kräver inloggning.',''));return}pnlB.append(tabs(soTab,[['bestall','Beställ'],['mina','Mina'],['smed','Smid åt andra']],k=>{soTab=k;soList=null}));if(!soList){soLoad();pnlB.append(Pp('Hämtar…'));return}
 if(soTab==='bestall'){let slot='vapen';const pay=el('input',{type:'number',inputMode:'numeric',value:'2000',min:500,className:'srch'});const sb=el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(110px,1fr))'});const draw=()=>{sb.replaceChildren(...SLOTS.map(k=>Bt((slot===k?'✓ ':'')+SLN[k],()=>{slot=k;draw()},slot===k?'gold':'')))};draw();
  pnlB.append(Pp('Beställ ett Epic- eller Legendary-föremål på din nivå från en spelare med smide 30 eller mer. Guldet dras direkt och går till smeden.',''),sb,H3('Betalning i guld'),pay,el('div',{className:'row'},Bt('Lägg beställningen',async()=>{const v=Math.max(500,num(pay.value)|0);if(hero.gold<v){msg('Inte nog med guld');return}hero.gold-=v;dirty=1;try{await db.doc('sorder/o'+nid()).set({by:uid,n:hero.name,s:slot,lv:hero.lvl,pay:v,st:'open',t:Date.now()});msg('Beställningen är lagd');soTab='mina';soList=null;renderPnl()}catch(e){hero.gold+=v;msg('Det gick inte')}},'gold')))}
 else if(soTab==='mina'){const L=soMine||[];pnlB.append(L.length?el('div',{className:'list'},...L.map(o=>LI(SLN[o.s]+' · nivå '+o.lv,(o.st==='klar'?'Klar · smidd av '+clean(o.sm).slice(0,16):'Väntar på en smed')+' · '+o.pay+' guld',o.st==='klar'?'#9fe39a':'',o.st==='klar'?Bt('Hämta',async()=>{const it=fixItem(o.it);if(!it){msg('Föremålet gick inte att läsa');return}if(hero.bag.length>=BAG){msg('Väskan är full');return}try{await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'hamtad'}));bagAdd(it);msg('Hämtade '+it.n);dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'gold'):Bt('Avbryt',async()=>{try{const s=await db.doc('sorder/'+o.id).get();if(!s.exists||(s.data()||{}).st!=='open'){msg('Den är redan smidd');return}await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'avbruten'}));hero.gold+=num(o.pay)|0;dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'red')))):Pp('Du har inga beställningar.'))}
 else{const L=(soList||[]).filter(o=>o.by!==uid);const ok=hero.prof.smide>=30;pnlB.append(Pp('Smide: '+Math.floor(hero.prof.smide)+(ok?'':' · du behöver 30 i smide')+'. Varje beställning kostar 10 mörkmalm.',''),L.length?el('div',{className:'list'},...L.map(o=>LI(SLN[o.s]+' · nivå '+o.lv+' · åt '+clean(o.n).slice(0,16),o.pay+' guld','#ffcf6a',Bt('Smid',async()=>{if(!ok||(hero.mat.mork||0)<10){msg('Kräver smide 30 och 10 mörkmalm');return}try{const s=await db.doc('sorder/'+o.id).get();if(!s.exists||(s.data()||{}).st!=='open'){msg('Någon hann före');soList=null;renderPnl();return}const it=mkItem(num(o.lv,1),.94,null,o.s);if(it.r<3){it.r=3}it.v=value(it);await db.doc('sorder/'+o.id).set(Object.assign({},o,{st:'klar',it,sm:hero.name}));hero.mat.mork-=10;hero.gold+=num(o.pay)|0;profUp('smide',1);msg('Du smidde '+it.n+' åt '+clean(o.n).slice(0,16)+' · +'+o.pay+' guld');dirty=1;soList=null;renderPnl()}catch(e){msg('Det gick inte')}},'gold',!ok)))):Pp('Inga öppna beställningar just nu.'))}};
const KISTP=4000;
function kistOpen(){if(hero.gold<KISTP){msg('Inte nog med guld');return null}hero.gold-=KISTP;const r=Math.random();let t;
 if(r<.35){const g2=2000+Math.floor(Math.random()*6000);hero.gold+=g2;t=g2+' guld'}else if(r<.6){gainMat('stoft',10);gainMat('kristall',2);t='10 magiskt stoft och 2 kristaller'}else if(r<.8){const it=mkItem(hero.lvl,.9,hero.cls);it.r=Math.max(3,it.r);it.v=value(it);if(!bagAdd(it)){hero.gold+=KISTP;msg('Väskan är full');return null}t=it.n}
 else if(r<.9){const it=mkItem(hero.lvl,.99,hero.cls);it.v=value(it);if(!bagAdd(it)){hero.gold+=KISTP;msg('Väskan är full');return null}t='EPIC: '+it.n}else if(r<.96){gainMat('orb',2);t='2 legendariska orbar'}
 else if(r<.99){const p=Object.keys(PETS).find(k=>!hero.pets.includes(k));if(p){hero.pets.push(p);t='Husdjuret '+PETS[p].n+'!'}else{gainMat('orb',3);t='3 legendariska orbar'}}else{const tr=Object.keys(TRAILS).find(k=>!X10().tr.includes(k));if(tr){trailGive(tr);t='Spåret '+TRAILS[tr].n+'!'}else{gainMat('orb',4);t='4 legendariska orbar'}}
 cntAdd('kista');snd('coin');dirty=1;return t}
let kistLast='';
PANELS.kista=T2=>{T2.textContent='Skattkistor';pnlB.append(Pp('En skattkista kostar '+KISTP+' guld. Den kan innehålla guld, material, Epic- och Legendary-föremål, orbar, husdjur eller spår. Bara guld, inga riktiga pengar.',''),el('div',{className:'row'},Bt('Öppna en kista · '+KISTP+' guld',()=>{const t=kistOpen();if(t){kistLast=t;renderPnl()}},'gold',hero.gold<KISTP)),kistLast?el('p',{textContent:'Du fick: '+kistLast,style:'font:700 18px "Alegreya Sans",sans-serif;color:#ffd97a;margin-top:10px'}):Pp('Guld: '+hero.gold))};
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
 pnlB.append(H3('Klannivå '+guildLv()),Pp('Klanen går upp i nivå när medlemmarna spelar. Högre nivå låser upp fler byggnader.','small'),H3('Veckans klanuppdrag'),bar(Math.min(1,gq/GQG),'#7dff9a'),Pp('Döda '+GQG+' monster tillsammans: '+Math.min(gq,GQG)+' / '+GQG),el('div',{className:'row'},Bt(got?'Hämtad':'Hämta belöning · 3 orbar',()=>{if(!done||got)return;x.gqc=wk;gainMat('orb',3);msg('Klanbelöning: +3 orbar');dirty=1;renderPnl()},'gold',!done||got)));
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
const ALN=['av','bara guld','Uncommon och bättre','Rare och bättre','Epic och bättre','Legendary'];
const alGet=v=>v==null?2:v===3?4:v===4?5:v;
function lootTick(dt){const al=alGet(SETG.al);if(!al||P.dead>0)return;for(const l of loot){const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<28||d>170)continue;const ok=l.k==='guld'||l.k==='dryck'||(l.it&&al>=2&&l.it.r>=al-1&&hero.bag.length<BAG);if(!ok)continue;const k=Math.min(1,dt*7);l.x+=(P.x-l.x)*k;l.y+=(P.y-l.y)*k}}
/* ---------- 29 aviseringar ---------- */
let ntfT=0;
function notify(t){try{if(!SETG.ntf||!document.hidden||!window.Notification||Notification.permission!=='granted')return;const n=performance.now();if(n-ntfT<15000)return;ntfT=n;new Notification('Mörkervalv',{body:String(t).slice(0,140),icon:'icon192.png'})}catch(e){}}
const _msg11=msg;msg=function(s){_msg11(s);notify(s)};
const _addChat11=addChat;addChat=function(ch,n,t){_addChat11(ch,n,t);if(ch==='p')notify(n+': '+t)}; /* viskning notifieras separat */
/* ---------- 30 hjältesidor ---------- */
const pubCode=()=>'H'+(hash('pub:'+(uid||'')+':'+hero.id)%2176782336).toString(36).toUpperCase().padStart(6,'0');
let pubView=null,pubMsg='';
async function pubWrite(){if(!db||!uid){msg('Kräver inloggning');return}const x=X11(),c=pubCode(),iv=inspectData();try{await db.doc('pub/'+c).set({u:uid,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,ti:hero.title||'',gu:hero.guild?hero.guild.n:'',lk:LKF,eq:iv.eq,gs:iv.gs,ac:iv.ac,ar:hero.ar,tw:x.twb,la:x.lar,k:hero.kills,t:Date.now()});x.pubc=c;dirty=1;msg('Hjältesidan är uppdaterad');renderPnl()}catch(e){msg('Det gick inte att spara sidan')}}
async function pubLoad(c){c=clean(c).toUpperCase().replace(/\s/g,'').slice(0,8);if(!/^H[0-9A-Z]{6}$/.test(c)){pubMsg='Ogiltig kod';renderPnl();return}pubMsg='Hämtar…';renderPnl();try{const s=await db.doc('pub/'+c).get();if(!s.exists){pubView=null;pubMsg='Ingen hjälte med den koden'}else{pubView=s.data()||{};pubMsg=''}}catch(e){pubMsg='Det gick inte att hämta'}if(pnlK==='hsida')renderPnl()}
PANELS.hsida=T2=>{T2.textContent='Hjältesidor';if(!db||!uid){pnlB.append(Pp('Hjältesidor kräver inloggning.',''));return}const x=X11(),c=pubCode();
 pnlB.append(Pp('Din hjältes kod: '+c+(x.pubc?'':' (inte publicerad än)'),''),el('div',{className:'row'},Bt(x.pubc?'Uppdatera min sida':'Publicera min sida',()=>pubWrite(),'gold'),Bt('Dela koden',async()=>{const t='Kolla in min hjälte '+hero.name+' i Mörkervalv! Öppna Meny → Hjältesidor och skriv koden '+c+'. '+REFURL;try{if(navigator.share){await navigator.share({title:'Mörkervalv',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(t);msg('Texten kopierades')}catch(e){msg('Koden: '+c)}})));
 const inp=el('input',{placeholder:'Skriv en kod, t.ex. H1A2B3C',maxLength:8,className:'srch',autocapitalize:'characters'});pnlB.append(H3('Visa en hjälte'),inp,el('div',{className:'row'},Bt('Visa',()=>pubLoad(inp.value),'gold')),...(pubMsg?[Pp(pubMsg)]:[]));
 if(pubView){const d=pubView,cv2=el('canvas',{width:240,height:220,style:'width:150px;height:138px;display:block;margin:8px auto;background:radial-gradient(circle,#2a1e16,#0e0908);border-radius:10px;border:1px solid #6b5230'});try{drawPrevOn(cv2,CL[d.c]?d.c:'krigare',RC[d.r]?d.r:'bask',fixLook(d.lk))}catch(e){}
  pnlB.append(H3(dispName(clean(d.n).slice(0,16),TI[d.ti]?d.ti:'')),cv2,kv([['Klass',(RC[d.r]?RC[d.r].n:'')+' '+(CL[d.c]?CL[d.c].n:'')],['Nivå',num(d.l)|0],['Gearscore',num(d.gs)|0],['Prestationer',num(d.ac)|0],['Tornet',(num(d.tw)|0)+' våningar'],['Klan',clean(d.gu).slice(0,20)||'–']]),el('div',{className:'list',style:'margin-top:8px'},...(Array.isArray(d.eq)?d.eq:[]).slice(0,10).map(e=>LI(clean(e[1]).slice(0,30),(SLN[e[0]]||'')+' · nivå '+(num(e[3])|0),RAR[e[2]]?RAR[e[2]].c:''))))}};
/* ---------- kill, panelhooks, meny ---------- */
const _kill11=kill;kill=function(m){if(m.dummy){m.hp=m.mhp;return}const was=m.dead;_kill11(m);if(!was&&m.dead&&hero)try{v11Kill(m)}catch(e){repErr(e.message,'v11Kill')}};
function v11Kill(m){const x=X11(),cid=String(m.cid||'');if(m.el&&!m.rare&&!m.boss){const dc=dcGet();dc.el++}gqPend++;if(gqPend>=25)gqFlush();
 if(m.night&&Math.random()<.02){gainMat('orb',1);pop(m.x,m.y-50,'+1 orb','#ff8a1e')}
 if(cid.startsWith('raid2:b')&&lkRaid2(cid,m)){const q=cid==='raid2:b2';gainMat('orb',q?6:3);bagAdd(mkItem(hero.lvl+3,.99,hero.cls,undefined,true));cntAdd('raid2b');if(q){cntAdd('raid2q');bagAdd(mkSet('l',setSlotPick('l'),hero.lvl,hero.cls));msg('Isdrottningen har fallit! +6 orbar, ett Legendary-föremål och en del av det legendariska setet')}else{bagAdd(mkSet('r',setSlotPick('r'),hero.lvl,hero.cls));msg(m.rare+' har fallit! +3 orbar, ett Legendary-föremål och en set-del')};snd('lvl')}
 if(cid.endsWith(':secb')){gainMat('orb',3);bagAdd(mkItem(hero.lvl+2,.99,hero.cls,undefined,true));msg('Runväktaren är besegrad! +3 orbar och ett Legendary-föremål')}
 if(cid.startsWith('wev:')){wevMine++;wevPend++;if(m.boss){gainMat('orb',1);msg('Meteorjätten är besegrad! +1 orb')}}
 const h=x.hunt;if(h&&h.d===dayKey()&&!h.done&&m.rare===h.r){h.done=1;hero.gold+=hero.lvl*150;gainMat('orb',2);cntAdd('hunt');msg('Bossjakten är klar! +'+hero.lvl*150+' guld och 2 orbar')}dirty=1}
const _inv11=PANELS.inv;PANELS.inv=T2=>{_inv11(T2);if(invTab==='eq'){const it=sel;const inBag=it&&hero.bag.some(b=>b.id===it.id);const row=el('div',{className:'row'});if(inBag&&it.s!=='pet'&&!it.lk)row.append(Bt('Plocka isär',()=>{salvage(it);sel=null;renderPnl()},'red'));const cheap=hero.bag.filter(b=>b.r<=1&&!b.lk&&b.s!=='pet');if(cheap.length)row.append(Bt('Plocka isär alla Common och Uncommon ('+cheap.length+')',()=>{let n=0;for(const b of cheap)if(salvage(b,true))n++;msg('Plockade isär '+n+' föremål');sel=null;renderPnl()}));if(row.children.length)pnlB.append(row)}else if(invTab==='inst')instV11()};
function instV11(){const al=alGet(SETG.al);pnlB.append(H3('Mer'),el('div',{className:'row',style:'margin-top:0;flex-wrap:wrap'},Bt('Plocka upp automatiskt: '+ALN[al],()=>{SETG.al=(al+1)%ALN.length;saveSet();renderPnl()}),Bt('Ljudlandskap: '+(SETG.amb===0?'av':'på'),()=>{SETG.amb=SETG.amb===0?1:0;saveSet();renderPnl()}),Bt('Aviseringar: '+(SETG.ntf?'på':'av'),async()=>{if(SETG.ntf){SETG.ntf=0;saveSet();renderPnl();return}try{if(!window.Notification){msg('Aviseringar stöds inte här');return}const p=await Notification.requestPermission();if(p!=='granted'){msg('Aviseringar är blockerade i webbläsaren');return}SETG.ntf=1;saveSet();msg('Aviseringar på · de visas när spelet ligger i bakgrunden');renderPnl()}catch(e){msg('Aviseringar stöds inte här')}})),Pp('Aviseringar fungerar bara när spelet är öppet i bakgrunden och webbläsaren tillåter det.','small'))}
const _meny11=PANELS.meny;PANELS.meny=T2=>{_meny11(T2);const B=(t,f)=>{const b=el('button',{type:'button',className:'btn',textContent:t,style:'min-height:56px'});b.onclick=f;return b};const dc=dcGet(),dl=dcList().filter(c=>!dc.done.includes(c[0])&&dcProg(c)>=c[2]).length;
 pnlB.append(H3('Äventyr och handel'),el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},B('Dagliga utmaningar'+(dl?' •':''),()=>openPnl('dch')),B('Bossjakt',()=>openPnl('jakt')),B('Tornet',()=>openPnl('torn')),B('Lagarenan',()=>openPnl('larena')),B('Raid: Isdrottningen',()=>worldTp('raid2')),B('Mästarprovet',()=>openPnl('klassq')),B('Runor',()=>openPnl('runor')),B('Smedsbeställningar',()=>{soList=null;openPnl('bestall')}),B('Skattkistor',()=>{kistLast='';openPnl('kista')}),B('Hjältesidor',()=>openPnl('hsida')),))};
/* ---------- rita och uppdatera ---------- */
let t11s=0,t11l=0,v11Err=0,ultK='';
function v11Upd(dt){if(!hero||!Z)return;try{towerTick(dt);af2Tick(dt);lootTick(dt);ambTick(dt);t11s-=dt;if(t11s<=0){t11s=.5;slow11()}}catch(e){if(v11Err++<3)repErr(e.message,'v11Upd')}}
function slow11(){giftTick();const x=X11(),b=$('#bUlt');if(b){const k=Math.floor(x.ult)+'';if(k!==ultK){ultK=k;b.style.setProperty('--cd',(1-x.ult/100).toFixed(2));b.classList.toggle('full',x.ult>=100)}}
 /* v200 · fallback för attackringens laddning (hjältebyte/laddning) + dryckens antalsiffra.
    #potN uppdaterades aldrig av någon kod (visade alltid 0) — nu synkas den här, 2 ggr/s. */
 ultRingSync();{const pn=$('#potN');if(pn){const s=String(hero?hero.pots|0:0);if(pn.textContent!==s)pn.textContent=s}}
 
 const wk=wxNow()||'';if(wk!==wxK){const old=wxK;wxK=wk;recalc();if(wk&&old!==undefined)msg('Väder · '+WXE[wk].s)}
 if(db&&!verOn)verWatch();t11l-=.5;if(t11l>0)return;t11l=10;checkRelease(hero);tmogTick();friendDays();wevSync();gqFlush();{const dc=dcGet(),nd=hero.cnt.deaths||0;if(dc.b.deaths!==nd){dc.b.deaths=nd;dc.el=0}}}
function v11Over(){try{const now=performance.now();g.save();g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000c';for(const m of mobs){if(m.dead||!vis10(m))continue;
 if(m.dummy){g.font='800 14px "Alegreya Sans",sans-serif';g.fillStyle='#ffd97a';const s='DPS '+dummyDps();g.strokeText(s,m.x,m.y-m.r*2-48);g.fillText(s,m.x,m.y-m.r*2-48);continue}
 if(m.af2||m.night){g.font='700 10px "Alegreya Sans",sans-serif';const s=(m.night?'☾ Natt':'')+(m.af2?(m.night?' · ':'')+EAF[m.af2].n:'');g.fillStyle=m.af2?EAF[m.af2].c:'#c9a0ff';g.strokeText(s,m.x,m.y+m.r+16);g.fillText(s,m.x,m.y+m.r+16)}}g.restore()}catch(e){if(v11Err++<3)repErr(e.message,'v11Over')}}
{const ub=$('#bUlt');if(ub)ub.addEventListener('pointerdown',e=>{e.preventDefault();ultUse()});const ss=$('#chSel');if(ss&&ss.append&&!(ss.querySelector&&ss.querySelector('option[value="n"]')))ss.append(el('option',{value:'n',textContent:'Nära'}));
 addEventListener('keydown',e=>{if(!hero||typing())return;if(e.key.toLowerCase()==='u')ultUse()});if(!PADIDS.includes('bUlt'))PADIDS.push('bUlt');applyLay()}

resize();



/* =================== uppdateringsruta: meta/ver i databasen säger vilken version som är senast =================== */
const BUILD=735;let updShown=false,verOn=false,updLater=0,updPend=null,updRetryT=0;
function verWatch(){if(!db||verOn)return;verOn=true;try{db.doc('meta/ver').onSnapshot(s=>{const d=s&&s.exists?s.data()||{}:{};const v=num(d.v)|0;if(v>BUILD)showUpd(v,clean(d.note||'').slice(0,200))},()=>{})}catch(e){verOn=false}}
/* visa inte rutan mitt i bossfight/arenamatch/film eller när spelaren är död — vänta och försök igen om 30 s */
function updBusy(){try{if(typeof P!=='undefined'&&P&&P.dead>0)return 1;if(typeof CIN!=='undefined'&&CIN)return 1;if(typeof inFight==='function'&&inFight()===2)return 1;if(typeof AR!=='undefined'&&AR&&AR.m&&AR.m.state==='fight')return 1}catch(e){}return 0}
function showUpd(v,note){if(updShown||$('#updBox')||Date.now()<updLater)return;if(updBusy()){updPend={v:v,note:note};if(!updRetryT)updRetryT=setTimeout(()=>{updRetryT=0;const p=updPend;updPend=null;if(p&&p.v>BUILD)showUpd(p.v,p.note)},30000);return}updShown=true;updPend=null;let tried=0;try{tried=num(sessionStorage.getItem('mv_upd'))|0}catch(e){}
 const box=el('div',{id:'updBox'});const go=el('button',{type:'button',className:'btn gold',textContent:'Uppdatera nu'}),later=el('button',{type:'button',className:'btn',textContent:'Senare'});
 go.onclick=()=>{go.disabled=true;go.textContent='Sparar…';try{sessionStorage.setItem('mv_upd',String(v))}catch(e){}if(hero)dirty=1;Promise.resolve(hero?save():0).catch(()=>{}).then(()=>updReload(v))};
 later.onclick=()=>{box.remove();updShown=false;updPend=null;updLater=Date.now()+10*6e4};
 box.append(el('div',{className:'updIn'},el('h2',{textContent:'Ny version v'+v+' av Mörkervalv'}),el('p',{textContent:(note||'Spelet har fått nya saker och fixar.')+' Din hjälte sparas innan spelet laddas om.'}),el('p',{className:'small',textContent:'Du har version v'+BUILD+' · ny version: v'+v}),tried>=v?el('p',{className:'small',textContent:'Om rutan kommer tillbaka efter omladdningen: stäng spelet helt och öppna det igen.'}):null,el('div',{className:'row'},go,later)));document.body.append(box)}
// Patch notes hör till den version som faktiskt körs och visas en gång per webbläsare.
let patchNotesSeen=0;
function showPatchNotes(h,v,note){
 if(hero!==h||patchNotesSeen>=v||$('#updBox'))return;
 try{if(Number(localStorage.getItem('mv_patch_seen'))>=v)return}catch(e){}
 if(updBusy()){setTimeout(()=>showPatchNotes(h,v,note),3000);return}
 const box=el('div',{id:'updBox',role:'dialog',ariaModal:'true',ariaLabel:'Patch notes v'+v});
 const close=()=>{patchNotesSeen=v;try{localStorage.setItem('mv_patch_seen',String(v))}catch(e){}box.remove()};
 const ok=Bt('Fortsätt spela',close,'gold');
 box.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();close()}});
 box.append(el('div',{className:'updIn'},el('h2',{textContent:'Nyheter i v'+v}),el('p',{textContent:note}),el('div',{className:'row'},ok)));
 document.body.append(box);ok.focus({preventScroll:true});
}
let releaseCheckedAt=0;
function checkRelease(h,atLogin=false){
 const now=Date.now();
 if(!atLogin&&(document.hidden||now-releaseCheckedAt<60000))return;
 releaseCheckedAt=now;
 return fetch('version.json?t='+now,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(release=>{
  if(!release||hero!==h||!Number.isSafeInteger(release.v))return;
  const note=typeof release.note==='string'?release.note.trim().slice(0,600):'';
  if(release.v>BUILD)showUpd(release.v,note);
  else if(atLogin&&release.v===BUILD&&note)showPatchNotes(h,release.v,note);
 }).catch(()=>{});
}
{const previous=loginCheck;loginCheck=function(){
 const result=previous.apply(this,arguments);
 checkRelease(hero,true);
 return result;
}}
/* omladdning med ny adress (?mv=<version>): location.reload() laddade ofta cachad index.html på iOS Safari, så gamla ?v=-filer kom tillbaka och rutan dök upp igen */
function updReload(v){try{const u=new URL(location.href);u.searchParams.set('mv',String(v));location.href=u.toString()}catch(e){location.reload()}}

/* ett fel i en enskild frame ska aldrig frysa spelet */
let frameErrN=0,frameErrK='';
function frameErr(e){const m=String(e&&e.message||e);if(m!==frameErrK){frameErrK=m;frameErrN=0}frameErrN++;if(frameErrN===1&&typeof repErr==='function')repErr('Frame: '+m,String(e&&e.stack||'').split('\n').slice(1,3).join(' | ').slice(0,200));if(frameErrN===1){try{msg('Ett fel inträffade · spelet fortsätter · '+m.slice(0,60))}catch(_){}
 try{addChat('a','System','Fel: '+m.slice(0,120))}catch(_){}}}

/* tryck på ett föremål på marken för att plocka upp det */
function tapLoot(e){if(P.dead>0||!loot.length)return false;const wx=e.clientX/ZOOM+camX,wy=e.clientY/ZOOM+camY;let best=null,bd=1e9;
 for(const l of loot){if(Math.hypot(l.x-P.x,l.y-P.y)>170)continue;let hit=Math.hypot(wx-l.x,wy-l.y)<30;if(!hit&&l.k==='sak'&&l._ly!=null)hit=Math.abs(wx-l.x)<l._lw/2+6&&wy>l._ly-6&&wy<l._ly+23;if(!hit)continue;const d=Math.hypot(wx-l.x,wy-l.y);if(d<bd){bd=d;best=l}}
 if(!best)return false;if(pick(best)){best.gone=1;loot=loot.filter(l=>!l.gone)}else{fullMsg=0;pick(best)}return true}

/* =================== roller: tank, helare, skada + ny klass Priest =================== */
const ROLI={tank:'🛡',heal:'✚',dmg:'⚔'},ROLN={tank:'Tank',heal:'Helare',dmg:'Skada'};
const roleOfSpec=(cls,spec)=>{const s=(SPEC[cls]||[]).find(x=>x.k===spec);return s?(s.r==='tank'||s.r==='heal'?s.r:'dmg'):'dmg'};
const myRole=()=>hero?roleOfSpec(hero.cls,hero.tal&&hero.tal.spec):'dmg';
const peerRole=q=>q&&q.lk&&ROLN[q.lk.ro]?q.lk.ro:'dmg';
const hasShield=()=>typeof shieldOK==='function'&&shieldOK();
const THRM={tank:3.5,heal:.6,dmg:1};
/* Rogue: 25 % mindre threat (Robin 2026-12-14: rogue drog aggro fran bot-tanken;
   dubbla dolkar + Bakhaall-burst utan threat-reduktion lag i niva med tankens threat/s). */
const thrClsMul=cls=>cls==='rogue'?.75:1;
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
SAB.ljus={n:'Helande ström',mp:20,cd:6,t:'allyheal',f:.35};SAB.disc={n:'Botgöring',mp:22,cd:10,t:'grpheal',f:.22,dr:1};SAB.skuggpr={n:'Sinnesplåga',mp:18,cd:7,t:'dot',range:420,deb:'burn',m:1.4,dd:6};
CLP.prast={n:'Tro',d:'+15 % läkning och +10 % mana'};CLW.prast=['Stav','Klubba'];RSET.prast='Gryningsprästens';LSET.prast='Serafens';ULTN.prast='Gudomlig hymn';
UT.prast={n:'Ljussprång',lvl:8,mp:12,cd:12,t:'leap',range:280,m:0,el:'holy',aim:1};
Object.assign(ICON,{'Helig eld':['holy','sun'],'Kraftord: Sköld':['holy','shield'],'Bön om läkning':['holy','cross'],'Helande ström':['holy','cross'],'Botgöring':['holy','star'],'Sinnesplåga':['shadow','eye'],'Ljussprång':['holy','wing']});
/* stats: tank och priest */
const _v11StR=v11St;v11St=function(o){_v11StR(o);if(!hero)return;const r=myRole();
 if(r==='tank'){o.mhp=Math.round(o.mhp*1.15);o.def=Math.round(o.def*1.3);if(hasShield())o.block=Math.min(.55,(o.block||0)+.12)}
 if(r==='heal')o.mmp=Math.round(o.mmp*1.15);
 if(hero.cls==='prast'){o.healm+=.15;o.mmp=Math.round(o.mmp*1.1)}};
/* utseende: sköld och roll syns för andra */
const _lkFullR=lkFull;lkFull=function(){const o=_lkFullR();if(hero){o.ro=myRole();if(hasShield()){const sk=hero.eq.skold;o.sh=({Tornsköld:2,Drakfjällssköld:3,Riddarsköld:4,Spiksköld:5,Skallsköld:6,Solsköld:7}[sk&&sk.b]||1);o.shr=sk?sk.r:0;o.sv=typeof designOf==='function'?designOf('skold',hero.tm&&hero.tm.skold?'':(sk&&sk.n),sk&&sk.b,sk&&sk.r):0}}return o};
const _fixLookR=fixLook;fixLook=function(l){const o=_fixLookR(l);if(l&&typeof l==='object'){if(ROLN[l.ro])o.ro=l.ro;if(l.sh){o.sh=+l.sh>=1&&+l.sh<=7?+l.sh|0:1;if(l.sv!=null)o.sv=Math.max(0,Math.min(19,+l.sv|0));if(l.shr!=null)o.shr=Math.max(0,Math.min(5,+l.shr|0))}}return o};
/* läkning till gruppen */
function healParty(f,beam){let n=0;if(room&&P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-P.x,q.y-P.y)>630)continue;
 room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{});if(beam)fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#fff3b0',t:.45,m:.45});pop(q.x,q.y-70,'Läkt','#7dff9a',0,'other');n++}if(n)cntAdd('heals');return n}
function lowestAlly(){let best=null,bh=.9;if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-P.x,q.y-P.y)>630)continue;if(q.hp<bh){bh=q.hp;best=q}}return best}
const _castAbR=castAb;castAb=function(ab){
 if(ab.t==='grpheal'){heal(ab.f*S.healm);healParty(ab.f*S.healm,1);if(ab.dr)setBuff('dr',.7,4);fxAdd({k:'ring',x:P.x,y:P.y,r:120,c:'#fff3b0',t:.6,m:.6});pop(P.x,P.y-74,ab.n,'#fff3b0');thrHeal(S.mhp*ab.f*S.healm);return}
 const r=_castAbR.apply(this,arguments);if(ab.taunt&&r!==false)taunt();return r};
/* priestens grundförmåga */
const _skillR=skill;skill=function(ab,tg){if(!hero||hero.cls!=='prast')return _skillR(ab,tg);
 if(P.scd>0||P.dead>0)return;if(P.db.silence){msg('Du är tystad');return}const sc=ab?ab.mp:CL.prast.sc;if(P.mp<sc){msg('Inte nog med mana');P.scd=.4;return}
 const t=ab?.aimT?aimedEnemy(ab,tg):nearest(440);actBreak();P.mp-=sc;P.scd=(ab?ab.cd:.9)*S.cdm;P.swing=.3;P.swc++;snd('cast');const D=dmgNow()*S.abm;
 if(t){P.face=Math.atan2(t.y-P.y,t.x-P.x);fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:t.x,y2:t.y-20,c:'#ffd84a',t:.4,m:.4});if(t.id)pvpHit(t,D*2.1,{k:'burn',dd:3,dps:D*.3});else{hitMob(t,D*2.1);if(!t.dead)applyDeb(t,'burn',3,D*.3)}}
 heal(.12*S.healm);const a=lowestAlly();if(a&&room){room.emit('heal',{to:a.id,f:Math.min(.8,.14*S.healm)}).catch(()=>{});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:a.x,y2:a.y-20,c:'#fff3b0',t:.4,m:.4})}
 fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#fff3b0',t:.4,m:.4})};
/* ---------- threat ---------- */
SAB.skydd.taunt=1;SAB.hamnd.taunt=1;
const _hitMobR=hitMob;hitMob=function(m,d,o){const b=m.myDmg||0;_hitMobR(m,d,o);const dd=(m.myDmg||0)-b;if(dd>0)m.lth=(m.lth||0)+dd*THRM[myRole()]*thrClsMul(hero&&hero.cls)};
function thrHeal(v){if(!Z)return;for(const m of mobs)if(!m.dead&&m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)<600)m.lth=(m.lth||0)+v*.5/Math.max(1,mobs.length>6?3:1)}
const _healR=heal;heal=function(f){if(pvpCtx())f*=.7;const b=P.hp;_healR(f);thrHeal(Math.max(0,P.hp-b))};
function pvpCtx(){return !!Z&&(Z.z==='bg'||Z.z==='larena'||arenaZone()||inArena(P.x,P.y)||!!P.duel||performance.now()-(P.pvpT||-1e9)<8000)}
function taunt(){const now=performance.now();let n=0;for(const m of mobs){if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>230)continue;let mx=0;for(const k in m.pth||{})mx=Math.max(mx,m.pth[k]);m.lth=Math.max(m.lth||0,mx*1.3+50);m.tauntL=now+4000;m.tauntP=null;m.aggro=1;n++;if(m.cid&&room)room.emit('mob',{z:Z.z,c:m.cid,tt:1}).catch(()=>{})}
 if(room)for(const q of pvpTargets())if(Math.hypot(q.x-P.x,q.y-P.y)<230)room.emit('social',{to:q.id,op:'taunt'}).catch(()=>{});
 pop(P.x,P.y-92,n?'Hån! ('+n+')':'Hån!','#ff9a4a');fxAdd({k:'ring',x:P.x,y:P.y,r:230,c:'#ff9a4a',t:.5,m:.5})}
const _onMobR=onMob;onMob=function(msg2){const d=msg2.data||{};if(!msg2.sameTab&&Z&&hero&&d.z===Z.z&&riOk(d.ri)&&!d.k){const c=String(d.c||'').slice(0,40),mob=c&&mobs.find(x=>x.cid===c);
  if(d.tt){if(mob&&!mob.dead){mob.tauntP=msg2.peer;mob.tauntPT=performance.now()+4000;mob.tauntL=0;mob.aggro=1}return}
  const dd=Math.max(0,Math.min(1e6,num(d.d)));if(mob&&dd>0){const q=peers.get(msg2.peer);(mob.pth=mob.pth||{})[msg2.peer]=(mob.pth[msg2.peer]||0)+dd*THRM[peerRole(q)]*thrClsMul(q&&q.c)}}
 return _onMobR(msg2)};
const _onSocialR=onSocial;onSocial=function(m){const d=m.data||{};if(d.op==='taunt'){if(d.to===myLab&&!m.sameTab&&hero){P.tauntBy=m.peer;P.tauntT=performance.now()+3000;msg('Du blev hånad!')}return}return _onSocialR(m)};
const _pvpHitR=pvpHit;pvpHit=function(q,d){if(P.tauntBy&&performance.now()<P.tauntT&&q.id!==P.tauntBy)d*=.5;if(myRole()==='tank')d*=.8;return _pvpHitR(q,d)};
const _hurtPR=hurtP;hurtP=function(d,pvp,src){if(pvp)P.pvpT=performance.now();return _hurtPR.apply(this,arguments)};
let thrFake=0;const _applyPDebR=applyPDeb;applyPDeb=function(k){if(thrFake)return;return _applyPDebR(k)};
function thrPick(m){if(!P.party||!m.aggro)return null;const now=performance.now();if(m.tauntL>now){m.tk='';return null}
 if(m.tauntP&&m.tauntPT>now){const q=peers.get(m.tauntP);if(q&&!q.dead&&q.z===Z.z){m.tk=m.tauntP;return q}}
 const cur=m.tk||'';let best='',bt=P.dead>0?-1:(m.lth||0);
 for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);if(!q||q.z!==Z.z||q.dead||Math.hypot(q.x-m.x,q.y-m.y)>700)continue;const t=(m.pth&&m.pth[x.p])||0;if(t>bt){bt=t;best=x.p}}
 if(best!==cur){const ct=cur?((m.pth&&m.pth[cur])||0):(P.dead>0?-1:(m.lth||0)),cq=cur?peers.get(cur):null,valid=cur?(cq&&!cq.dead&&cq.z===Z.z):P.dead<=0;if(valid&&bt<ct*1.3)best=cur}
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
/* (f) dungeon-synk: två grupper i samma dungeon såg olika boss-max-HP och
   olika timer eftersom Mytisk+-nivån (P.dm) var per klient. Nu sänds P.dm i
   presence (se 3-strid.js) och den som inte är dungeonledare — lägst peer-id
   i samma dungeonzon, samma mönster som drake/raid — antar ledarens
   nivå/affix/t0/lim. Levande monster skalas om till ledarens nivå (livet i
   absoluta tal behålls — skada synkas absolut mellan klienter — bara maxliv,
   skada och fart räknas om). Ledarens P.dm ändras aldrig under en run, så
   ett övertagande behåller den antagna nivån. Gruppskalningen (groupMul)
   är fortfarande per grupp — se notes. */
let dungSyncT=0;
function dungSyncTick(dt){dungSyncT-=dt;if(dungSyncT>0||!Z||!hero||!isDung(Z.z))return;dungSyncT=1;
 const ids=[myLab];for(const q of peers.values())if(q.z===Z.z&&!String(q.id).startsWith('bot:'))ids.push(q.id);
 const lid=ids.sort()[0];if(lid===myLab)return;
 const q=[...peers.values()].find(x=>x.id===lid);if(!q||!q.dm)return;
 const d=q.dm;if(!P.dm)P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};
 if(P.dm.lvl===d.l&&(P.dm.aff||'')===d.a&&P.dm.t0===d.t&&P.dm.lim===d.lim)return;
 P.dm.lvl=d.l;P.dm.aff=d.a;P.dm.t0=d.t;P.dm.lim=d.lim;dungRescale(d.l,d.a);
 msg(d.l>0?'Mytisk+ '+d.l+' · dungeonledarens nivå och timer gäller för alla här':'Normal dungeon · dungeonledarens nivå gäller för alla här')}
function dungRescale(nl,na){const hpF=(1+.12*nl)*(na==='forst'?1.25:1),dmF=1+.08*nl;
 for(const m of mobs){if(m.dead||m.dmLv==null)continue;if(m.dmLv===nl&&m.dmAf===na)continue;
  const f=hpF/((1+.12*m.dmLv)*(m.dmAf==='forst'?1.25:1));
  if(typeof m.mhp==='number'){m.mhp=Math.max(1,Math.round(m.mhp*f));if(typeof m.hp==='number')m.hp=Math.min(m.hp,m.mhp)}
  if(typeof m.dmg==='number')m.dmg*=dmF/(1+.08*m.dmLv);
  if(typeof m.sp==='number')m.sp*=(na==='rasande'?1.25:1)/((m.dmAf==='rasande'?1.25:1));
  m.aff=na;m.dmLv=nl;m.dmAf=na}}
function gxState(){
 if(!hero||P.dead>0)return null;
 if(typeof FG!=='undefined'&&FG&&FG.f)return{gx:'reel',x:FG.bx,y:FG.by};
 if(chan&&chan.k==='node'&&chan.n)return{gx:chan.n.ore?'mine':'herb',x:chan.n.x,y:chan.n.y};
 if(chan&&chan.k==='fish'&&chan.f){
  const bobber=chan.f.bb||chan.f;
  return{gx:'fish',x:bobber.x,y:bobber.y};
 }
 return null;
}
let gxPh=0;
const _lkFullGX=lkFull;lkFull=function(){const o=_lkFullGX();const st=gxState();if(st){o.gx=st.gx;o.gt=[Math.round(st.x-P.x),Math.round(st.y-P.y)];o.nw=1;if(st.gx!=='fish'&&st.gx!=='reel')P.face=Math.atan2(st.y-P.y,st.x-P.x);/* vid fiske vänds hjälten inte mot stället: kastet går dit spelaren tittar (P.face) och flötet ligger där — annars pekar spöet mot orben medan linan går åt ett annat håll */
  if(st.gx==='mine'){const ph=(performance.now()/1000/.65)%1;if(gxPh<.72&&ph>=.72){snd('pick');addShake(1.5)}gxPh=ph}}return o};
const _fixLookGX=fixLook;fixLook=function(l){const o=_fixLookGX(l);if(l&&typeof l==='object'&&['herb','mine','fish','reel'].includes(l.gx)){o.gx=l.gx;o.nw=1;const t=Array.isArray(l.gt)?l.gt:[0,0];o.gt=[Math.max(-300,Math.min(300,num(t[0]))),Math.max(-300,Math.min(300,num(t[1])))]}return o};
const _sndGX=snd;snd=function(k){if(k!=='pick')return _sndGX(k);if(!AC||!SETG.sfx)return;try{const t=AC.currentTime;for(const [fq,f2,ty,v,d] of [[1900,900,'triangle',.08,.12],[260,120,'square',.05,.08]]){const o=AC.createOscillator(),gn=AC.createGain();o.type=ty;o.frequency.setValueAtTime(fq,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+d+.05)}}catch(e){}};
const _travelR=travel;travel=function(to,o){if(to==='larena'&&hero&&P.party){let h=myRole()==='heal'?1:0;for(const x of P.party.mem){if(x.p===myLab)continue;if(peerRole(peers.get(x.p))==='heal')h++}if(h>1){msg('Lagarenan: högst 1 helare per lag');return}}return _travelR(to,o)};
const _rewardR=reward;reward=function(m,shared){const was=m.rewarded;_rewardR(m,shared);if(!was&&m.fullG&&Math.random()<.25){const j=()=>(Math.random()-.5)*(m.r*2+20);loot.push({x:m.x+j(),y:m.y+j(),k:'sak',it:mkItem(m.lv,.2,hero.cls)})}};
const _v11StTickR=typeof v5Tick==='function'?v5Tick:null;
if(_v11StTickR)v5Tick=function(dt){_v11StTickR(dt);try{compTick(dt)}catch(e){}try{dungSyncTick(dt)}catch(e){}};

/* =================== mus + tangentbord på dator, bättre handkontroll =================== */
let lastIn='touch',padAimDir=null,MM=null,mmAtk=0,rAtk=0;
const mouseOn=()=>lastIn==='mouse'&&!!mouseW;
function mobAt(w){let best=null,bd=1e9;for(const m of sphMobs(w.x,w.y+20,26)){if(m.dead)continue;const d=Math.hypot(m.x-w.x,m.y-20-w.y);if(d<(m.r||16)+26&&d<bd){bd=d;best=m}}return best}
function lineClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/16);for(let i=1;i<=n;i++){const t=i/n;if(blocked(x0+(x1-x0)*t,y0+(y1-y0)*t,P.r))return false}return true}
let prevB=0,spAct=0;
/* mellanslag: plocka ört, fiska, öppna kista och prata när du står vid något, annars anfall */
addEventListener('keydown',e=>{if(e.key!==' '||!hero||typing()||GM.on)return;if(typeof PV!=='undefined'&&PV.on)return; /* hinderbanan: Space = hopp, provning.js hanterar */if(spAct){if(e.preventDefault)e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();return}
 if(e.preventDefault)e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(e.repeat)return;spAct=1;if(ACT&&ACT.k!=='mon')doAct();else{let best=null,bd=90;for(const l of loot){const d=Math.hypot(l.x-P.x,l.y-P.y);if(d<bd){bd=d;best=l}}if(best){if(pick(best)){best.gone=1;loot=loot.filter(l=>!l.gone)}else{fullMsg=0;pick(best)}}}},true);
addEventListener('keyup',e=>{if(e.key===' ')spAct=0},true);

function leftDown(e){{const w0=gmWorld(e.clientX,e.clientY),q0=typeof peerAt==='function'?peerAt(w0.x,w0.y):null;if(q0){peerMenu(q0,e.clientX,e.clientY);return}}if(tapLoot(e))return;autoCancel();const w=gmWorld(e.clientX,e.clientY);MM={hold:true,x:w.x,y:w.y};fxAdd({k:'ring',x:w.x,y:w.y,r:16,c:'#ffd97a',t:.35,m:.35,nn:1})}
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
addEventListener('blur',()=>{prevB=0;rAtk=0;if(MM)MM.hold=false;if(typeof padClear==='function')padClear()});
function mouseSteer(){if(!MM||!hero)return null;if(P.dead>0){MM=null;return null}
 if(MM.mob){const m=MM.mob;if(m.dead||!mobs.includes(m)&&!m.raidb){MM=null;return null}const c=cs(),dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy),rg=c.st==='m'?c.rng+(m.r||16)-8:c.rng-20;
  if(d>rg){if(mmAtk){mmAtk=0;if(!rAtk)atkHeld=0}return[dx/d,dy/d]}
  P.face=Math.atan2(dy,dx);if(!mmAtk){mmAtk=1;atkHeld=1;if(MM.sw==null)MM.sw=P.swc}if(!MM.hold&&P.swc>MM.sw){MM=null;mmAtk=0;if(!rAtk)atkHeld=0}return null}
 let tx=MM.x,ty=MM.y;if(MM.path){const w=MM.path[MM.i];if(w){if(Math.hypot(w.x-P.x,w.y-P.y)<14){MM.i++;return mouseSteer()}tx=w.x;ty=w.y}}
 const dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy);if(d<10&&(!MM.path||MM.i>=MM.path.length)){if(!MM.hold)MM=null;return null}if(d<10)return null;return[dx/d,dy/d]}
const _updateM=update;update=function(dt,now){
 if(MM&&(keys.has('w')||keys.has('a')||keys.has('s')||keys.has('d')||keys.has('arrowup')||keys.has('arrowdown')||keys.has('arrowleft')||keys.has('arrowright')||(joy&&joy.id!=='mouse'))){MM=null;if(mmAtk){mmAtk=0;if(!rAtk)atkHeld=0}}
 const dir=mouseSteer();if(dir){joy={id:'mouse',ox:0,oy:0,dx:dir[0]*56,dy:dir[1]*56}}else if(joy&&joy.id==='mouse')joy=null;
 return _updateM(dt,now)};
function faceMouse(){if(!mouseW||!hero)return;const w=gmWorld(mouseW.cx,mouseW.cy);P.face=Math.atan2(w.y-P.y,w.x-P.x);P.lock=.35}
const KBK={act:'Space',bAtk:'H-klick',bA0:'1',bA1:'2',bA2:'3',bA3:'4',bA4:'5',bRoll:'Shift',bPar:'R',bUlt:'U',bQk:'Z',bPot:'E',bBag:'I',bMap:'M',bMount:'X',bForm:'G',bChat:'Enter',bEmo:'V',bSoc:'O'};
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
let padPrev2=[],padIdx2=-1;
const _padPollC=padPoll;padPoll=function(){let gp=null;try{gp=(typeof padPick==='function'?padPick():null)}catch(e){gp=null}
 /* fallback till första anslutna om padPick saknas (gammal cachad 7-v6.js) — wrappern får aldrig döda kontrollen helt */
 if(!gp){try{const L=navigator.getGamepads?navigator.getGamepads():[];for(const p of L)if(p&&p.connected){gp=p;break}}catch(e){}}
 if(!gp||!hero)return;
 /* spåra kontrollbyte via gp.index (inte padIdx från 7-v6.js — den saknas vid gammal cache och skulle kasta ReferenceError) */
 const gi=(typeof gp.index==='number'?gp.index:-1);if(padIdx2!==gi){padIdx2=gi;padPrev2=gp.buttons&&gp.buttons.length!=null?Array.prototype.map.call(gp.buttons,x=>!!(x&&x.pressed)):[]}
 const BT=gp.buttons&&gp.buttons.length!=null?gp.buttons:[],AX=gp.axes&&gp.axes.length!=null?gp.axes:[];
 const b=i=>!!(BT[i]&&BT[i].pressed),edge=i=>b(i)&&!padPrev2[i],any=Array.prototype.some.call(BT,x=>x&&x.pressed)||Math.hypot(AX[0]||0,AX[1]||0)>.3;if(any)lastIn='pad';
 const rx=AX[2]||0,ry=AX[3]||0;padAimDir=Math.hypot(rx,ry)>.35?Math.atan2(ry,rx):null;if(padAimDir!=null&&!(atkHeld||P.swing>0)){P.face=padAimDir;P.lock=.2}
 if(pnlK&&edge(1)){closePnl();padPrev2=Array.prototype.map.call(BT,x=>!!(x&&x.pressed));BT[1]&&(padPrev[1]=true);return}
 _padPollC();
 /* ult/interagera/parera/snabbplats mitt i ett siktläge avbryter siktet utan att kasta */
 if(typeof padAimCancel==='function'&&AIM&&AIM.pad&&(edge(14)||edge(15)||edge(10)||edge(11)))padAimCancel();
 try{if(edge(14)&&typeof ultUse==='function')ultUse();if(edge(15))doAct();if(edge(10)&&typeof parry==='function')parry();if(edge(11)&&typeof qkUse==='function')qkUse()}catch(e){}
 padPrev2=Array.prototype.map.call(BT,x=>!!(x&&x.pressed))};
addEventListener('gamepaddisconnected',()=>{padPrev2=[];padIdx2=-1;padAimDir=null;if(lastIn==='pad')lastIn='touch'});
PANELS.ctrl=T2=>{T2.textContent='Kontroller';const R=(a,b)=>LI(a,b,'');
 {const ps=(typeof padSeen!=='undefined'&&padSeen)?padSeen:null;pnlB.append(Pp(ps?('Handkontroll ansluten: '+ps.id+(ps.map?' ('+ps.map+')':'')):'Ingen handkontroll hittad · tryck på en knapp på kontrollen — i Safari syns kontrollen först efter ett knapptryck, och spelet måste öppnas i Safari (inte inifrån en annan app).','small'))}
 pnlB.append(H3('Dator · mus och tangentbord'),el('div',{className:'list'},R('W A S D / piltangenter','Gå (avbryter musens gång)'),R('Vänster musknapp','Gå dit du klickar · håll in för att styra'),R('1 2 3 4','Förmågorna · siktade förmågor hamnar vid muspekaren'),R('Höger musknapp (håll in)','Slå mot muspekaren · håll in båda musknapparna för att gå och slå samtidigt'),R('J (håll in)','Sikta normalattack med musen · släpp för att skjuta · Esc avbryter · skottet kan missa'),R('Mellanslag','Plocka upp, plocka örter, bryta malm, fiska, öppna kistor och prata · slår aldrig (F fungerar också)'),R('Klicka på föremål','Plocka upp'),R('Mittenknapp eller Shift','Rulla undan'),R('C','Karaktärsfönstret: utrustning, egenskaper, färdigheter, rykte och valuta'),R('U','Ultimat förmåga'),R('R','Parera'),R('Z','Snabbplats'),R('E','Läkedryck'),R('F','Prata / plocka upp / interagera'),R('X','Riddjur'),R('I eller B','Väskan'),R('M','Kartan'),R('O','Vänner och socialt'),R('V','Emotes'),R('Enter','Chatt'),R('Esc','Stäng fönster')));
 pnlB.append(H3('Handkontroll (Xbox / PlayStation)'),el('div',{className:'list'},R('Vänster spak','Gå'),R('Höger spak','Sikta'),R('Håll in LT / LB / RB / RT','Sikta en siktbar förmåga (hopp, teleport, mur, markzon) med höger spak · släpp för att kasta · B avbryter'),R('A / ✕ (håll in)','Sikta normalattack med höger spak · släpp för att skjuta · B avbryter · skottet kan missa'),R('B / ◯','Rulla · stänger fönster · avbryter siktet'),R('X / ▢','Parera'),R('Y / △','Läkedryck'),R('LT / L2','Förmåga 1 (nederst i bågen)'),R('LB / L1','Förmåga 2'),R('RB / R1','Förmåga 3'),R('RT / R2','Förmåga 4 (överst i bågen)'),R('Pil upp','Riddjur'),R('Pil höger','Väskan'),R('Pil vänster','Kartan'),R('Pil ner','Interagera / plocka upp'),R('L3','Ultimat förmåga'),R('R3','Snabbplats')))};


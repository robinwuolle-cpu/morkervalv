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
const BUILD=731;let updShown=false,verOn=false,updLater=0,updPend=null,updRetryT=0;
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

/* =================== figurer i blockstil: framifrån, enkla former, tjocka konturer =================== */
function cbRR(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function cbF(c,lw){g.fillStyle=c;g.fill();g.strokeStyle=OL;g.lineWidth=lw||2;g.stroke()}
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
 if(lk.wf&&typeof wfx==='function'&&pts.length)wfx(lk.wf,pts,tm);
 {const an={'Svärd':[15,0,.55],'Yxa':[22,0,.55],'Klubba':[22,0,.55],'Dolk':[11,0,.48],
   'Glaiv':[15,0,.55],'Stav':[34,0,.55],'Båge':[-8,0,.5]}[wb];
  if(an&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'vapen',wb,wr),an[0],an[1],an[2],wr>=1?RAR[wr].c:'#e2b04d',null)}}

/* =================== riddjur som kan vridas runt 360 grader =================== */
/* tw: 0 = mot kameran, ±π/2 = profil, ±π = bort. Delar placeras med (framåt, sida, höjd) och sorteras efter djup. */
function drawMount3(k,tw,wk,tm,mv){const m=MOUNTS[k];if(!m)return null;
 if(k==='skelett'){
 const st=Math.sin(tw),ct=Math.cos(tw),P=(f,s,h)=>[f*st-s*ct,-h+(f*ct+s*st)*.45,f*ct+s*st],parts=[],add=(z,fn)=>parts.push({z,fn}),phase=mv?wk*1.6:0;
 const line=(a,b,w,col)=>{g.lineCap='round';g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const armor=(a,b,w)=>{line(a,b,w+3,'#15111e');line(a,b,w,'#393143');line(a,b,w*.45,'#655079')};
 const jewel=(p,r)=>{g.save();g.translate(p[0],p[1]);g.beginPath();g.moveTo(0,-r);g.lineTo(r*.7,0);g.lineTo(0,r);g.lineTo(-r*.7,0);g.closePath();g.fillStyle='#bd62ff';g.fill();g.restore()};
 for(const sd of [-1,1])for(let i=0;i<4;i++){const f=12-i*8,ph=phase+i*Math.PI+ (sd>0?Math.PI:0),stride=mv?Math.cos(ph)*5:Math.sin(tm*1.6+i*1.7+sd)*.65,lift=mv?Math.max(0,Math.sin(ph))*3:Math.max(0,Math.sin(tm*1.6+i*1.7+sd))*.45,a=P(f,sd*6,12),b=P(f+2,sd*17,15),e=P(f+stride-3,sd*24,2+lift);add(b[2],()=>{armor(a,b,6);armor(b,e,4.5);jewel(b,2.5)})}
 for(let i=0;i<5;i++){const f=-17+i*7,a=P(f-4,0,13),b=P(f+4,0,13);add(a[2],()=>{armor(a,b,20-i*.7);jewel(P(f,0,23),2.6)})}
 for(const sd of [-1,1]){const a=P(12,sd*7,12),b=P(22,sd*15,9),e=P(32,sd*17,8),q=mv?Math.sin(phase)*1.5:Math.sin(tm*2)*2;add(b[2],()=>{armor(a,b,7);armor(b,e,12);for(const j of [-1,1]){const tip=P(41,sd*17+j*(5+q),7);armor(e,tip,6);line(e,tip,2.5,'#a34cf0')}})}
 const sway=Math.sin(tm*.95)*.055,tailBase=[[-18,13],[-32,20],[-39,33],[-37,45],[-29,49],[-22,42]],tail=tailBase.map(([f,h])=>P(-18+(f+18)*Math.cos(sway), (f+18)*Math.sin(sway),h));
 const tailZ=ct>=0?-0.8:90;add(tailZ,()=>{for(let i=0;i<tail.length-1;i++){armor(tail[i],tail[i+1],9-i*.7);jewel(tail[i+1],3)}line(tail[4],tail[5],7,'#a34cf0');jewel(tail[5],4)});
 const head=P(19,0,12);add(head[2],()=>{armor(P(11,0,13),head,15);for(const sd of [-1,1])jewel(P(22,sd*4,15),2.5)});
 const seat=P(0,0,23);add(0,()=>{cbRR(seat[0]-8,seat[1]-3,16,6,2);cbF('#b28b42',1.3);cbRR(seat[0]-6,seat[1]-3,12,4,2);cbF('#50345e',.7)});
 parts.sort((a,b)=>a.z-b.z);g.save();g.scale(1.55,1.55);g.save();g.globalAlpha*=.25;g.fillStyle='#111019';g.beginPath();g.ellipse(0,0,30,13,0,0,7);g.fill();g.restore();for(const p of parts)if(p.z<4)p.fn();g.restore();return ()=>{g.scale(1.55,1.55);for(const p of parts)if(p.z>=4)p.fn()};
 }

 if(k==='hast'){
 const st=Math.sin(tw),ct=Math.cos(tw),phase=mv?wk*1.7:tm*.8,amp=mv?5:2.1;
 const P=(f,s,h)=>[f*st-s*ct,-h+(f*ct+s*st)*.45,f*ct+s*st];
 const pts=Array.from({length:35},(_,i)=>{const t=i/34,f=27-79*t,s=Math.sin(t*9-phase)*amp*Math.min(1,Math.abs(t-.34)*5),r=(6.5-4.9*t)*Math.min(1,(1-t)*12+.15),u=Math.max(0,1-t/.22),h=r+(23+(mv?0:Math.sin(tm*1.5)*1.2))*u*u*(3-2*u);return {p:P(f,s,h),r,ground:P(f,s,0)}});
 const parts=[];const line=(a,b,w,col)=>{g.lineCap='round';g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 for(const [lo,hi] of [[0,1],[1,2]]){const seg=[];for(let i=0;i<34;i++){const a=pts[i],b=pts[i+1],z=(a.p[2]+b.p[2])/2;if((z<4?0:1)===lo)seg.push([a,b])}if(seg.length)parts.push({z:lo===0?-1:4,fn:()=>{for(const [a,b] of seg)line(a.p,b.p,a.r*2+2,'#142d25');for(const [a,b] of seg)line(a.p,b.p,a.r*2,'#28734e');for(const [a,b] of seg)line([a.p[0],a.p[1]-a.r*.35],[b.p[0],b.p[1]-b.r*.35],a.r*.8,'#55986a');for(const [a,b] of seg){if(![7,13,20,26,31].includes(pts.indexOf(a)))continue;const dx=b.p[0]-a.p[0],dy=b.p[1]-a.p[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;g.save();g.globalAlpha*=.48;line([a.p[0]-nx*a.r*.83,a.p[1]-ny*a.r*.83],[a.p[0]+nx*a.r*.83,a.p[1]+ny*a.r*.83],1.3,'#174c39');g.restore()}}})}
 const head=pts[0].p,hs=Math.sin(-phase)*amp,hh=mv?0:Math.sin(tm*1.5)*1.2,muzzle=P(33,hs,24+hh);parts.push({z:ct>=0?100: -0.5,fn:()=>{line(head,muzzle,15,'#142d25');line(head,muzzle,12,'#39875b');line(head,muzzle,5,'#72a879');for(const sd of [-1,1]){const e=P(28,sd*4+hs,29+hh);g.save();g.globalAlpha*=Math.max(0,Math.min(1,(sd*st+.35+Math.max(0,ct)*.7)/.5));g.fillStyle='#eac34b';g.beginPath();g.ellipse(e[0],e[1],2.1,1.6,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(e[0]-.45,e[1]-1.3,.9,2.6);g.restore()} }});
 const seat=P(0,0,11);parts.push({z:0,fn:()=>{cbRR(seat[0]-7,seat[1]-3,14,6,2);cbF('#69452e',1.4)}});
 parts.sort((a,b)=>a.z-b.z);g.save();g.scale(1.55,1.55);g.save();g.globalAlpha*=.25;for(let i=0;i<34;i++)line(pts[i].ground,pts[i+1].ground,Math.max(1,pts[i].r*1.6),'#101916');g.restore();for(const p of parts)if(p.z<4)p.fn();g.restore();return ()=>{g.scale(1.55,1.55);for(const p of parts)if(p.z>=4)p.fn()};
 }

 if(k==='grip'){
 /* Gripen (Robin 2026-12-13): orn fram (krokig nabb, orontofsar,
    fjaderkrage, klor), lejon bak (tassar, svanstofs), lagerdelade
    fjader-vingar som faller naturligt. Samma projektion som ovriga
    riddjur; sadeln pa samma hojd, ryttarbenen ororda. */
 const st=Math.sin(tw),ct=Math.cos(tw);
 const P=(f,s,h)=>{const D=f*ct+s*st;return[f*st-s*ct,-h+D*.45,D]};
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 const cap=(a,b,w,col,lw)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||1.8)*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
 const ball=(p,r,col,lw)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);cbF(col,lw||1.8)};
 const poly=(pts,col,lw)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts.slice(1))g.lineTo(q[0],q[1]);g.closePath();cbF(col,lw||1.6)};
 /* fjader: droppform fran bas a till spets b, bredd w, morkare spetsband */
 const feather=(a,b,w,col,tip)=>{
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;
  const m1=[a[0]+dx*.45+nx*w,a[1]+dy*.45+ny*w],m2=[a[0]+dx*.45-nx*w,a[1]+dy*.45-ny*w];
  g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(m1[0],m1[1],b[0],b[1]);g.quadraticCurveTo(m2[0],m2[1],a[0],a[1]);g.closePath();cbF(col,1.5);
  if(tip){const t0=[a[0]+dx*.72,a[1]+dy*.72],tw2=w*.62;
   g.beginPath();g.moveTo(t0[0]+nx*tw2,t0[1]+ny*tw2);g.quadraticCurveTo(a[0]+dx*.9+nx*w*.3,a[1]+dy*.9+ny*w*.3,b[0],b[1]);
   g.quadraticCurveTo(a[0]+dx*.9-nx*w*.3,a[1]+dy*.9-ny*w*.3,t0[0]-nx*tw2,t0[1]-ny*tw2);g.closePath();g.fillStyle=tip;g.fill()}
  g.strokeStyle='rgba(90,64,32,.45)';g.lineWidth=.9;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()};
 const bob=mv?Math.abs(Math.sin(wk*1.5))*1.4:Math.sin(tm*2)*.5;
 const bh=18+bob,flap=Math.sin(tm*(mv?9:6.5)),run=mv?wk*1.5:0;
 const cream='#f3ead8',creamD='#e2d2ae',tan=m.c,tanD=shadeC(tan,-.28),gold='#d9a441',goldD='#a8742a';
 /* vingar: rot bakom sadeln, primar- + sekundarfjadrar i solfjader,
    tackfjadrar i fjallrader langs framkanten. Bada bakom ryttaren
    (z tak 3.5), bortre vingen morkare och bakom kroppen. */
 for(const sd of [-1,1]){
  const lift=flap*(mv?13:10),near=sd*st;
  const sh=P(3,sd*5,bh+9),el=P(-3,sd*17,bh+17+lift*.75),wr=P(-10,sd*28,bh+14+lift);
  const z=Math.max(-9,Math.min(3.5,near*16-1));
  add(z,()=>{
   const c1=near<-.25?creamD:cream,c2=near<-.25?'#cbb384':'#e8d5ae',tip=near<-.25?'#8a6a42':'#a67c4a';
   /* sekundarer langs underarmen, primarer fran handleden */
   for(let i=0;i<5;i++){const u=i/4;
    const base=[el[0]+(wr[0]-el[0])*u,el[1]+(wr[1]-el[1])*u];
    const t=P(-15-u*9,sd*(24+u*7),bh+3+lift*.85-u*2);
    feather(base,t,3.6-u*.5,i%2?c2:c1,tip)}
   for(let i=0;i<4;i++){const u=i/3;
    const base=[sh[0]+(el[0]-sh[0])*u,sh[1]+(el[1]-sh[1])*u];
    const t=P(-13-u*3,sd*(15+u*9),bh+4+lift*.7);
    feather(base,t,3.4,i%2?c1:c2,tip)}
   /* arm + tackfjaderfjall */
   cap(sh,el,5.2,c2,1.4);cap(el,wr,3.8,c2,1.2);
   for(let i=0;i<6;i++){const u=i/5;
    const a=[sh[0]+(wr[0]-sh[0])*u,sh[1]+(wr[1]-sh[1])*u+2.2];
    g.beginPath();g.ellipse(a[0],a[1],3.2-u*.8,1.9-u*.4,Math.atan2(wr[1]-sh[1],wr[0]-sh[0]),0,7);cbF(i%2?c2:c1,.8)}
   ball(sh,3.6,c1,1.3)});
 }
 /* ben: fram = ornklor (fjadrad overdel, fjallig guld underdel,
    tre krokiga klor), bak = lejonben med tass. I flygning strommar
    benen bakat, idle hanger de med latt gung. */
 const legDefs=[[10,-5,1],[10,5,1],[-11,-5,0],[-11,5,0]];
 legDefs.forEach(([fw,sd,front],i)=>{
  const ph=mv?Math.sin(run+(i%2?Math.PI:0)+(front?0:1.2))*2.2:Math.sin(tm*2.2+i*1.7)*.8;
  const back=mv?5:0,top=P(fw,sd,bh-3);
  const knee=P(fw-(front?back*.5:3.5+back*.4)+ph*.4,sd,bh-11),foot=P(fw-back+ph+(front?0:1),sd,Math.max(1.5,bh-17));
  add(foot[2]-.5,()=>{
   if(front){
    cap(top,knee,6.2,cream,1.7);
    g.strokeStyle='rgba(160,128,78,.8)';g.lineWidth=1.2;for(let j=0;j<3;j++){const u=.18+j*.3,a=[top[0]+(knee[0]-top[0])*u,top[1]+(knee[1]-top[1])*u];g.beginPath();g.arc(a[0],a[1],2.7-j*.4,.15*Math.PI,.85*Math.PI);g.stroke()}
    cap(knee,foot,3.6,gold,1.3);
    g.strokeStyle=goldD;g.lineWidth=1;for(let j=1;j<4;j++){const u=j/4,a=[knee[0]+(foot[0]-knee[0])*u,knee[1]+(foot[1]-knee[1])*u];g.beginPath();g.moveTo(a[0]-1.8,a[1]);g.lineTo(a[0]+1.8,a[1]+.8);g.stroke()}
    /* klor: tre krokiga, spridda i sidled + en bakat */
    for(const cs of [-1,0,1]){
     const tip=P(fw-back+ph+4.6,sd+cs*2.6,Math.max(.6,bh-19.5));
     const mid=P(fw-back+ph+3.4,sd+cs*2.2,Math.max(1,bh-17.6));
     g.beginPath();g.moveTo(foot[0],foot[1]);g.quadraticCurveTo(mid[0],mid[1],tip[0],tip[1]);
     g.quadraticCurveTo(mid[0]-1.2,mid[1]+1.6,foot[0]-.6,foot[1]+1.6);g.closePath();cbF('#5a4630',1)}
   }else{
    cap(top,knee,6.8,tan,1.8);cap(knee,foot,4.4,tanD,1.4);
    const paw=P(fw-back+ph+2,sd,Math.max(1.2,bh-17.6));
    g.save();g.translate(paw[0],paw[1]);g.beginPath();g.ellipse(0,0,4.6,3,0,0,7);cbF(tan,1.5);
    g.strokeStyle=tanD;g.lineWidth=1.1;for(const tx of [-1.8,0,1.8]){g.beginPath();g.moveTo(tx,-1.6);g.lineTo(tx,1.8);g.stroke()}g.restore();
   }});
 });
 /* svans: lejonsvans med mork tofs, gungar */
 const sway=Math.sin(tm*2.4)*2.4,tb=P(-15,0,bh+3),tm1=P(-23,sway*.6,bh+1),tt=P(-28,sway,bh+8);
 add(tb[2]-1,()=>{cap(tb,tm1,3.8,tan,1.5);cap(tm1,tt,3,tan,1.3);
  feather(tt,[tt[0]+sway*.4,tt[1]-7],3.4,'#5a3d22','#3c2814')});
 /* kropp: lejonbak, fjadrad ornbrost fram, fjall pa brost/axlar */
 add(0,()=>{
  cap(P(-13,0,bh),P(8,0,bh+1),19.5,tan,2.2);
  ball(P(-11,0,bh+1),9.6,tan,2);
  cap(P(6,0,bh+1),P(13,0,bh+3),16.5,cream,2);
  g.fillStyle='rgba(90,58,28,.18)';g.beginPath();g.ellipse(...(()=>{const q=P(-4,0,bh-6);return[q[0],q[1],15,4.5]})(),0,0,7);g.fill();
  /* fjallrader pa brostet, synliga framifran/diagonal */
  for(let r=0;r<3;r++)for(let j=-2;j<=2;j++){
   const q=P(13.5-r*2.2,j*3.4,bh+6-r*4.2);
   if(q[2]<-3)continue;
   g.beginPath();g.arc(q[0],q[1],2.7,0.15*Math.PI,0.85*Math.PI);g.strokeStyle='rgba(160,128,78,.75)';g.lineWidth=1.3;g.stroke()}
  /* overgang fjader->pals: oregelbunden kant mitt pa kroppen */
  for(let j=-2;j<=2;j++){const q=P(2.5+((j+2)%2)*1.6,j*3.6,bh+7-Math.abs(j)*1.2);
   if(q[2]<-3)continue;ball(q,2.9,j%2?creamD:cream,1)}
  /* sadel: filt med guldtrim + lader sadel med sadelknapp/bakvalv */
  for(const sd of [-1,1]){
   const a=P(-6.5,sd*6.8,bh+7.5),b=P(6.5,sd*6.8,bh+7.5),c=P(6,sd*8.6,bh-1),d=P(-6,sd*8.6,bh-1);
   if(a[2]<-4&&sd*st<0)continue;
   poly([a,b,c,d],'#8a2432',1.6);
   g.strokeStyle='#d9a441';g.lineWidth=1.6;g.beginPath();g.moveTo(d[0],d[1]);g.lineTo(c[0],c[1]);g.stroke();
   const gm=P(0,sd*8.8,bh+2.5);if(gm[2]>-2){g.beginPath();g.moveTo(gm[0],gm[1]-2.4);g.lineTo(gm[0]+2,gm[1]);g.lineTo(gm[0],gm[1]+2.4);g.lineTo(gm[0]-2,gm[1]);g.closePath();cbF('#d9a441',1)}}
  const s=P(0,0,bh+9.5);
  cbRR(s[0]-7,s[1]-2.6,14,5.4,2.4);cbF('#6b3a22',1.6);
  cbRR(s[0]-5.4,s[1]-3.4,10.8,3.4,1.8);cbF('#8a5230',1.2);
  const pom=P(6.4,0,bh+11),can=P(-6.4,0,bh+11.4);
  ball(can,2.5,'#6b3a22',1.3);ball(pom,2.2,'#6b3a22',1.3);ball(pom,1.1,'#d9a441',.8);
 });
 /* hals + huvud: orn med krokig nabb, bryn, blick, orontofsar */
 const hd=P(18,0,bh+15.5),nb=P(12,0,bh+4);
 add(hd[2],()=>{
  cap(nb,hd,8.6,cream,2);
  /* fjaderkrage runt halsbasen */
  for(let j=-2;j<=2;j++){const q=P(13.5,j*3.2,bh+6.5-Math.abs(j)*.8);
   if(q[2]<-3)continue;feather(q,[q[0]+j*1.2,q[1]+5.2],2.4,j%2?creamD:cream,'#d8bd8a')}
  ball(hd,6.4,cream,2);
  /* framvektor pa skarmen for nabb/ogon */
  let fx=st,fy=ct*.45;const fd=Math.hypot(fx,fy)||1;fx/=fd;fy/=fd;
  const px=-fy,py=fx;
  /* orontofsar */
  for(const sd of [-1,1]){
   const r=P(16.5,sd*3.4,bh+20.5);
   if(r[2]<-2.5)continue;
   feather(r,[r[0]-sd*ct*2.6-fx*2,r[1]-7.5],1.9,cream,'#c9a86a')}
  /* nabb: krokig, guld med mork spets */
  const bk2=.38+.62*Math.abs(st);
  const bk=[hd[0]+fx*4.6*bk2,hd[1]+fy*4.6*bk2-1.2];
  const tip=[hd[0]+fx*11*bk2,hd[1]+fy*11*bk2+1.6*bk2];
  const hook=[hd[0]+fx*9.4*bk2,hd[1]+fy*9.4*bk2+4.6*bk2];
  const low=[hd[0]+fx*4.2*bk2,hd[1]+fy*4.2*bk2+3.4*bk2];
  g.beginPath();g.moveTo(bk[0]+px*2.6*bk2,bk[1]+py*2.6*bk2);
  g.quadraticCurveTo(hd[0]+fx*9*bk2,hd[1]+fy*9*bk2-2.6*bk2,tip[0],tip[1]);
  g.quadraticCurveTo(hook[0],hook[1],low[0],low[1]);
  g.quadraticCurveTo(bk[0]-px*bk2,bk[1]-py*bk2+2*bk2,bk[0]+px*2.6*bk2,bk[1]+py*2.6*bk2);
  g.closePath();cbF(gold,1.7);
  g.beginPath();g.moveTo(tip[0],tip[1]);g.quadraticCurveTo(hook[0],hook[1],hd[0]+fx*6.4*bk2,hd[1]+fy*6.4*bk2+3.6*bk2);
  g.quadraticCurveTo(hd[0]+fx*8.6*bk2,hd[1]+fy*8.6*bk2+.6,tip[0],tip[1]);g.closePath();g.fillStyle='#4a3418';g.fill();
  g.strokeStyle='rgba(90,58,20,.8)';g.lineWidth=1.2;g.beginPath();
  g.moveTo(bk[0]+px*2.2*bk2,bk[1]+py*2.2*bk2+1.6*bk2);g.quadraticCurveTo(hd[0]+fx*7.6*bk2,hd[1]+fy*7.6*bk2+2.2*bk2,low[0],low[1]);g.stroke();
  /* ogon: barnsten, bara synlig sida (bada framifran), argt bryn */
  for(const sd of [-1,1]){
   const e=P(20.5,sd*3.1,bh+17.5);
   if(!(sd*st>.15||ct>.35))continue;
   g.beginPath();g.arc(e[0],e[1],2,0,7);cbF('#e8a51e',1.1);
   g.fillStyle='#14100a';g.beginPath();g.arc(e[0]+fx*.7,e[1]+fy*.7,1.05,0,7);g.fill();
   g.fillStyle='#fff';g.beginPath();g.arc(e[0]+fx*.7-.5,e[1]+fy*.7-.6,.42,0,7);g.fill();
   g.strokeStyle='#8a6a42';g.lineWidth=1.5;g.lineCap='round';g.beginPath();
   g.moveTo(e[0]-fx*2.6-px*sd*1.4,e[1]-fy*2.6-py*sd*1.4-2.2);
   g.lineTo(e[0]+fx*2.4,e[1]+fy*2.4-1.1);g.stroke()}
 });
 parts.sort((a,b)=>a.z-b.z);
 const behind=parts.filter(p=>p.z<4),infront=parts.filter(p=>p.z>=4),S=1.55;
 g.save();g.scale(S,S);for(const p of behind)p.fn();g.restore();
 return infront.length?()=>{g.scale(S,S);for(const p of infront)p.fn()}:null;
 }

 const sT=Math.sin(tw),cT=Math.cos(tw),Q=.45;
 const P=(fw,sd,h)=>{const X=fw*sT-sd*cT,D=fw*cT+sd*sT;return[X,-h+D*Q,D]};// framåt, höger sida, höjd över marken
 const parts=[],add=(z,fn)=>parts.push({z,fn});
 const cap=(a,b,w,col,lw)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+(lw||2)*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke()};
 const ball=(p,r,col,lw)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);cbF(col,lw||2)};
 const run=mv?wk*1.5:0,sw=i=>mv?Math.sin(run+i)*5:0,bob=mv?Math.abs(Math.sin(run))*1.5:Math.sin(tm*2)*.4;
 const body=k==='skelett'?'#cfc8b4':m.c,dark=shadeC(body,-.3),mane=m.m;
 const horse=k==='hast'||k==='krigshast';
 const rap=k==='raptor'||k==='askodla',cat=k==='snoleopard'||k==='varg',bird=k==='grip';
 if(k==='manta'){const f=Math.sin(tm*4)*6;
  add(0,()=>{const n=P(18,0,18),b=P(-14,0,18),l=P(0,-24,18+f),r=P(0,24,18+f),t=P(-36,0,16);g.beginPath();g.moveTo(n[0],n[1]);g.quadraticCurveTo(r[0],r[1]-4,b[0],b[1]);g.quadraticCurveTo(l[0],l[1]-4,n[0],n[1]);g.closePath();cbF(body,2);
   g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(r[0],r[1]);g.lineTo(b[0],b[1]);g.lineTo(l[0],l[1]);g.closePath();cbF(body,2);cap(b,t,2.4,mane,1.4);
   for(const sd of [-6,6]){const e=P(14,sd,20);if(e[2]>-2){g.fillStyle=mane;g.beginPath();g.arc(e[0],e[1],1.8,0,7);g.fill()}}})}
 else{
  const bh=18+bob,front=P(rap?10:13,0,bh+2),back=P(rap?-9:-13,0,bh);
  // ben
  const legs=rap?[[2,-4],[2,4]]:[[11,-5],[11,5],[-11,-5],[-11,5]];
  legs.forEach(([fw,sd],i)=>{if(horse){const phase=run+(i>=2?1.7:0)+(i%2?.65:0),stride=mv?Math.cos(phase)*7:0,lift=mv?Math.max(0,Math.sin(phase))*5:0,top=P(fw,sd,bh-3),knee=P(fw+stride*.42+(i>=2?-2:1),sd,9+lift*.5),foot=P(fw+stride,sd,2+lift);add(top[2]-.5,()=>{cap(top,knee,5.5,body,1.5);cap(knee,foot,3.2,dark,1.3);cap(foot,P(fw+stride+1.5,sd,1+lift),4.4,'#292321',1)});return}const ph=sw(i%2?Math.PI:0)*((i>>1)?-1:1),top=P(fw,sd,bh-4),foot=P(fw+ph*.8,sd,Math.max(0,-ph*.3)+1.5);add(foot[2]-.5,()=>{cap(top,foot,rap?5:6.2,i<2||rap?body:dark,2);if(!rap&&!cat&&!bird){const h=P(fw+ph*.8,sd,0);cbRR(h[0]-3.5,h[1]-3.5,7,4,1.2);cbF(k==='skelett'?'#e8e1cf':'#2a1a10',1.4)}else{ball(foot,2.6,dark,1.4)}})});
  // svans
  const tb=P(rap?-9:-15,0,bh+2),tt=rap?P(-26,0,bh-2+Math.sin(tm*3)):cat?P(-24,0,bh+(k==='snoleopard'?12:4)+Math.sin(tm*3)*2):bird?P(-24,0,bh+6):P(-22,0,bh-8+Math.sin(tm*2)*1.5);
  add(tb[2]-1,()=>{if(horse){const mid=P(-22,Math.sin(tm*3)*2,bh-1),tip=P(-28-(mv?4:0),Math.sin(tm*3-1)*3,bh-11+(mv?3:0));cap(tb,mid,4.5,mane,1.5);cap(mid,tip,3.5,mane,1.3);return}cap(tb,tt,rap?6:k==='snoleopard'?4.6:bird?3:4,rap||cat?body:mane,1.8);if(bird){ball(tt,3,mane,1.4)}});
  // kropp
  const bw2=rap?3:cat?3.2:4.6,bodyBlob=()=>{const pts=[P(rap?-9:-13,-bw2,bh),P(rap?10:13,-bw2,bh+2),P(rap?10:13,bw2,bh+2),P(rap?-9:-13,bw2,bh)],r=rap?7.5:9.8;
   g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=r*2+4.4;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.closePath();g.stroke();g.fillStyle=body;g.fill();
   g.strokeStyle=body;g.lineWidth=r*2;g.stroke();g.lineJoin='miter';
   g.fillStyle='rgba(0,0,0,.16)';g.beginPath();const lo=[P(-12,-bw2,bh-5),P(12,-bw2,bh-4),P(12,bw2,bh-4),P(-12,bw2,bh-5)];g.moveTo(lo[0][0],lo[0][1]);for(const q of lo)g.lineTo(q[0],q[1]);g.closePath();g.fill()};
  add(0,()=>{bodyBlob();
   if(k==='skelett'){g.strokeStyle='#8a8a7a';g.lineWidth=1.4;for(let i=-9;i<=9;i+=4.5){const a=P(i,0,bh+7),b=P(i,0,bh-6);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}
   if(k==='krigshast'){const a=P(-12,0,bh+5),b=P(12,0,bh+5);g.strokeStyle=OL;g.lineWidth=13;g.lineCap='butt';g.beginPath();g.moveTo(a[0],a[1]+4);g.lineTo(b[0],b[1]+4);g.stroke();g.strokeStyle=mane;g.lineWidth=10;g.stroke();g.strokeStyle='#e2b53a';g.lineWidth=1.4;g.beginPath();g.moveTo(a[0],a[1]+9);g.lineTo(b[0],b[1]+9);g.stroke()}
   if(k==='snoleopard'){g.fillStyle='#5a6a7a';for(const [fw,sd] of [[-8,3],[-2,-3],[4,4],[8,-2],[-5,-1]]){const s=P(fw,sd,bh+5);g.beginPath();g.arc(s[0],s[1],1.4,0,7);g.fill()}}
   if(k==='varg'||k==='askodla'){g.fillStyle=k==='varg'?'#ff5a1e':'#ff8a2e';for(let i=0;i<4;i++){const s=P(-10+i*6,0,bh+7);g.beginPath();g.moveTo(s[0]-3,s[1]+2);g.quadraticCurveTo(s[0],s[1]-8-Math.sin(tm*14+i)*3,s[0]+3,s[1]+2);g.fill()}}
   if(k==='hast'||k==='krigshast'||k==='skelett'||cat){/* sadel */const s=P(0,0,bh+8);if(horse){for(const sd of [-1,1]){const a=P(-5,sd*6,bh+4),b=P(5,sd*6,bh+4);cap(a,b,6,'#51382b',1.2);const u=P(1,sd*7,bh+3),v=P(1,sd*7,bh-5);cap(u,v,1.5,'#b68c52',.6)}}cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}
   if(bird){const f=Math.sin(tm*8);for(const sd of [-1,1]){const r0=P(2,sd*5,bh+5),r1=P(-6,sd*(24+8*Math.abs(cT)),bh+30+f*12),r2=P(-16,sd*16,bh+8);g.beginPath();g.moveTo(r0[0],r0[1]);g.quadraticCurveTo(r1[0],r1[1],r2[0],r2[1]);g.closePath();cbF(mane,1.8)}const s=P(0,0,bh+8);cbRR(s[0]-6,s[1]-2,12,5,2);cbF('#6b3a22',1.4)}});
  // hals och huvud
  const nb=P(rap?9:12,0,bh+3),hd=rap?P(19,0,bh+10):bird?P(17,0,bh+14):cat?P(19,0,bh+6):P(20,0,bh+17+(horse&&mv?Math.sin(run)*1.2:0)),mz=rap?P(28,0,bh+8):bird?P(23,0,bh+12):cat?P(25,0,bh+4):P(27,0,bh+12);
  add(hd[2],()=>{cap(nb,hd,horse?9:rap?7:cat?8:7,bird?mane:body,2);
   if(!rap&&!cat&&!bird){const m0=P(9,0,bh+8),m1=P(18,0,bh+22);g.strokeStyle=k==='skelett'?'#8a8a7a':mane;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(m0[0],m0[1]);g.lineTo(m1[0],m1[1]);g.stroke()}
   if(k==='krigshast'){const a=P(16,0,bh+18);cbRR(a[0]-3,a[1]-3,6,6,2);cbF('#8d949c',1.4)}
   cap(hd,mz,rap?7:bird?5:cat?7:7.6,bird?'#f3ead8':body,2);ball(hd,rap?5:cat?6:bird?6:5.6,bird?'#f3ead8':body,2);if(!rap&&!cat&&!bird){ball(mz,horse?4.1:3.6,shadeC(body,-.12),1.6);if(horse){for(const sd of [-1,1]){if(sd*sT<-.2&&cT<.3)continue;const n=P(28,sd*2,bh+12);ball(n,.8,'#292321',.3);const a=P(23,sd*3,bh+15),b=P(26,sd*3,bh+12);cap(a,b,1.1,'#67472d',.4)}}}
   if(bird){const b2=P(27,0,bh+11);g.beginPath();g.moveTo(mz[0],mz[1]-2);g.lineTo(b2[0],b2[1]);g.lineTo(mz[0],mz[1]+2);g.closePath();cbF('#e2b53a',1.2)}
   // öron / kam
   for(const sd of [-1,1]){const e=P(rap||bird?15:20,sd*2.6,bh+(rap?14:cat?12:22));const e2=P(rap||bird?13:19,sd*3,bh+(rap?19:cat?16:26));if(!rap&&!bird){g.beginPath();g.moveTo(e[0]-2,e[1]);g.lineTo(e2[0],e2[1]);g.lineTo(e[0]+2,e[1]);g.closePath();cbF(cat?body:dark,1.4)}}
   if(rap){const c0=P(15,0,bh+14),c1=P(10,0,bh+20);cap(c0,c1,3,mane,1.2)}
   // ögon
   for(const sd of [-1,1]){const e=P(rap?23:bird?20:cat?22:22,sd*2.9,bh+(rap?11:bird?15:cat?7:16));const vis=(sd*sT>-.2)||cT>.3;if(!vis)continue;g.fillStyle=k==='skelett'?'#4fd0ff':k==='varg'?'#ffd34d':'#111';if(k==='skelett'||k==='varg'){g.shadowColor=g.fillStyle;g.shadowBlur=5}g.beginPath();g.arc(e[0],e[1],1.5,0,7);g.fill();g.shadowBlur=0}})}
 parts.sort((a,b)=>a.z-b.z);
 const behind=parts.filter(p=>p.z<4),infront=parts.filter(p=>p.z>=4),S=1.55;
 g.save();g.scale(S,S);for(const p of behind)p.fn();g.restore();
 return infront.length?()=>{g.scale(S,S);for(const p of infront)p.fn()}:null}

/* =================== figurer som kan vridas runt 360 grader =================== */
/* t = vridning: 0 framifrån, ±π/2 profil, ±π bakifrån. Delar placeras på en cylinder runt figuren. */
function wing3(psi){const kx={},ox={},d={};for(const sd of [-1,1]){const lon=sd*(Math.PI/2+.55),v=lon+psi,x=Math.sin(v),z=Math.cos(v),r=cbRot(Math.PI+sd*.6,psi,6.5);kx[sd]=(x<0?-1:1)*Math.max(.22,Math.abs(x));ox[sd]=r.x;d[sd]=r.z*6.5+z*24}return{kx,ox,d}}
function cbRot(lon,psi,R){const v=lon+psi;return{x:R*Math.sin(v),z:Math.cos(v)}}

/* 20 hjälmdesigner buren (Robin 2026-12-23): samma ornament som ikonen
   (iiHelmOrn i itemikoner.js), projicerat med psi så det följer huvudet
   runt alla 18 vinklar — sidoornament via cbRot, frontornament bara
   när ansiktet syns, kam smal framifrån/bred i profil. */
function cbHelmOrn(h,des,col,rare,tm,lk,face,fz,sT,sP,psi,W){
 if(!des)return;
 const A=W||rare||'#e2b53a',fv=face.z>-.25,fw=Math.max(.3,fz);
 const top=h==='Spetshatt'?-24:h==='Huva'?-21:-17,sideY=h==='Spetshatt'?-16:-11;
 const fx=face.x*.92,cx=-sT*3;
 const side=(sg,fn)=>{const r=cbRot(sg*Math.PI/2,psi,11.5);if(r.z<-.35)return;
  fn(r.x,Math.sign(r.x)||sg,.4+.6*Math.abs(r.x)/11.5)};
 const crest=fn=>{g.save();g.translate(cx,top);g.scale(.35+.65*sP,1);fn();g.restore()};
 if(des===1)for(const sg of[-1,1])side(sg,(x,o,k)=>{g.beginPath();g.moveTo(x,sideY);
   g.quadraticCurveTo(x+o*9*k,sideY-3,x+o*8*k,sideY-15);g.quadraticCurveTo(x+o*4*k,sideY-7,x-o*2,sideY-4);
   g.closePath();cbF(W||'#efe3c4',1.6)});
 else if(des===2)for(const sg of[-1,1])side(sg,(x,o,k)=>{for(let i=0;i<3;i++){
   g.beginPath();g.moveTo(x,sideY+4-i*2);g.lineTo(x+o*(13-i*2)*k,sideY-8-i*4);
   g.lineTo(x+o*(11-i*2)*k,sideY+2-i*2);g.closePath();cbF(W||(i%2?col:A),1.4)}});
 else if(des===3){for(let i=-2;i<=2;i++){const r=cbRot(i*.55,psi,11.5);if(r.z<-.3)continue;
   const hh=8-Math.abs(i)*1.6;g.beginPath();g.moveTo(r.x-2.6,top+3);g.lineTo(r.x,top-hh);
   g.lineTo(r.x+2.6,top+3);g.closePath();cbF(W||'#f2b04a',1.4);
   g.beginPath();g.arc(r.x,top-hh-1,1.5,0,7);cbF(A,1)}
  if(fv){g.beginPath();g.arc(fx,top+4,1.8,0,7);cbF(W||'#ff3b5a',1)}}
 else if(des===4)crest(()=>{for(let i=0;i<7;i++){const x=-9+i*3,hh=7+Math.sin(i/6*Math.PI)*6;
   g.beginPath();g.moveTo(x-1.8,3);g.lineTo(x,-hh);g.lineTo(x+1.8,3);g.closePath();
   cbF(W||(i%2?A:'#c22a3a'),1.2)}});
 else if(des===5&&fv){cbRR(fx-8.6*fw,-4,17.2*fw,13,3);cbF(W||(lk.set?col:'#6b7282'),1.7);
  g.fillStyle=W||'#14100c';for(const y of[0,4])for(const dx of[-4.5,0,4.5]){
   g.beginPath();g.ellipse(fx+dx*fw,y,1.7*fw,.85,0,0,7);g.fill()}}
 else if(des===6){g.beginPath();g.moveTo(cx-2.4,top+2);g.lineTo(cx,top-13);
  g.lineTo(cx+2.4,top+2);g.closePath();cbF(W||(lk.set?col:'#a9b8cf'),1.5);
  g.beginPath();g.arc(cx,top+2,2.6,0,7);cbF(A,1.2)}
 else if(des===7){g.save();g.translate(cx,top-6);g.scale(.5+.5*sP,1);
  g.beginPath();g.moveTo(4.5,-7);g.quadraticCurveTo(-2,-2,-2,3);g.quadraticCurveTo(-2,7,4.5,9);
  g.quadraticCurveTo(-3,7,-6,1);g.quadraticCurveTo(-3,-6,4.5,-7);g.closePath();cbF(W||'#f2d04a',1.4);
  g.beginPath();g.arc(6,-7,1.8,0,7);cbF(A,1);g.restore()}
 else if(des===8){for(let i=0;i<9;i++){const a=Math.PI+(i/8)*Math.PI;
   const r=cbRot(Math.cos(a)*1.25,psi,12);if(r.z<-.35)continue;
   g.beginPath();g.moveTo(r.x,top+4);g.lineTo(r.x+Math.cos(a)*5,top+4+Math.sin(a)*8);
   g.lineTo(r.x+2,top+4);g.closePath();cbF(W||'#ffd34d',1.1)}
  g.beginPath();g.arc(cx,top+1,4,0,7);cbF(W||'#ff8a1e',1.3)}
 else if(des===9){for(let ry=0;ry<3;ry++)for(let i=-2;i<=2;i++){
   const r=cbRot(i*.5+(ry%2)*.25,psi,11.8);if(r.z<.05)continue;
   g.beginPath();g.arc(r.x,-13+ry*5,3,0,Math.PI);cbF(W||(ry%2?'#4a7a55':'#355e40'),1)}
  g.beginPath();g.moveTo(cx-2,top+2);g.lineTo(cx,top-7);g.lineTo(cx+2,top+2);
  g.closePath();cbF(W||'#3fd07a',1.2)}
 else if(des===10){if(fv){g.beginPath();g.arc(fx,-11,4.6,0,7);cbF(W||'#e8e0cc',1.3);
   g.fillStyle=W||'#14100c';g.beginPath();g.arc(fx-1.7*fw,-11.6,1,0,7);g.arc(fx+1.7*fw,-11.6,1,0,7);g.fill()}
  for(const sg of[-1,1])side(sg,(x,o,k)=>{g.beginPath();g.moveTo(x,-4);
   g.lineTo(x+o*6*k,-8);g.lineTo(x+o*5*k,1);g.lineTo(x,2);g.closePath();cbF(W||'#e8e0cc',1.3)})}
 else if(des===11)crest(()=>{for(const [dx,hh,w] of[[-7,10,3],[0,15,3.6],[7,10,3],[-3.5,7,2.2],[3.5,7,2.2]]){
   g.beginPath();g.moveTo(dx-w,3);g.lineTo(dx,-hh);g.lineTo(dx+w,3);g.closePath();
   cbF(W||'#9fe8ff',1.3)}});
 else if(des===12)for(const sg of[-1,1])side(sg,(x,o,k)=>{for(let i=0;i<3;i++){
   g.beginPath();g.moveTo(x,sideY+5);g.quadraticCurveTo(x+o*(7+i*2)*k,sideY-6-i*3,x+o*3*k,sideY+7);
   g.closePath();cbF(W||['#3fd07a','#38bdf8','#ffd34d'][i],1.2)}});
 else if(des===13){for(let i=-3;i<=3;i++){const r=cbRot(i*.42,psi,11.8);if(r.z<.1)continue;
   g.strokeStyle=W||'#c8c8c8';g.lineWidth=1.2;g.beginPath();g.moveTo(r.x,-4);g.lineTo(r.x,4);g.stroke();
   g.beginPath();g.arc(r.x,5.2,1.1,0,7);cbF(W||'#9aa0a6',.8)}}
 else if(des===14){for(let i=-2;i<=2;i++){const r=cbRot(i*.5,psi,12.1);if(r.z<.1)continue;
   g.save();g.translate(r.x,-9.5);g.scale(Math.max(.3,r.z),1);
   g.fillStyle=W||'#241a2e';g.fillRect(-2.6,-3,5.2,6);
   g.fillStyle=A;g.font='800 5.5px sans-serif';g.textAlign='center';
   g.fillText('ᚱᚦᚨᛋᛏ'[i+2],0,2);g.restore()}}
 else if(des===15){if(fv){g.beginPath();g.ellipse(fx,-11,5.4*fw,3.2,0,0,7);cbF(W||'#f3ead8',1.3);
   g.beginPath();g.arc(fx,-11,2,0,7);cbF(A,1);g.beginPath();g.arc(fx,-11,.9,0,7);cbF(W||'#14100c',.8)}
  g.beginPath();g.moveTo(cx-1.8,top+2);g.lineTo(cx,top-6);g.lineTo(cx+1.8,top+2);
  g.closePath();cbF(A,1.1)}
 else if(des===16){const fl=(x,y,sc)=>{g.save();g.translate(x,y);g.scale(sc,sc);
   g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(5,-2,4,3);g.quadraticCurveTo(2,7,0,7);
   g.quadraticCurveTo(-2,7,-4,3);g.quadraticCurveTo(-5,-2,0,-9);g.closePath();cbF(W||'#ff8a2e',1.2);
   g.beginPath();g.moveTo(0,-3);g.quadraticCurveTo(2.4,1,0,5);g.quadraticCurveTo(-2.4,1,0,-3);
   g.closePath();cbF(W||'#ffd34d',.9);g.restore()};
  fl(cx,top-4,1.15);for(const sg of[-1,1])side(sg,x=>fl(x,top+3,.65))}
 else if(des===17){crest(()=>{for(const [dx,hh] of[[-8,8],[-4,12],[0,9],[4,13],[8,8]]){
   g.beginPath();g.moveTo(dx-1.8,3);g.lineTo(dx,-hh);g.lineTo(dx+1.8,3);g.closePath();
   cbF(W||'#dff2ff',1.2)}});
  for(const sg of[-1,1])side(sg,x=>{g.strokeStyle=W||'#dff2ff';g.lineWidth=1.2;
   for(let i=0;i<3;i++){const a=i*Math.PI/3;g.beginPath();
    g.moveTo(x-Math.cos(a)*3,-6-Math.sin(a)*3);g.lineTo(x+Math.cos(a)*3,-6+Math.sin(a)*3);g.stroke()}})}
 else if(des===18){g.strokeStyle=W||'#3f9f5f';g.lineWidth=2.8;g.lineCap='round';g.beginPath();
  g.moveTo(cx,top+4);g.quadraticCurveTo(cx-4*(0.4+sP),top-3,cx,top-7);
  g.quadraticCurveTo(cx+3.4*(0.4+sP),top-10,cx+.6,top-12);g.stroke();
  g.beginPath();g.moveTo(cx-3.4,top-15);g.lineTo(cx+4.6,top-15);g.lineTo(cx+2.6,top-9.6);
  g.lineTo(cx-1.4,top-9.6);g.closePath();cbF(W||'#f2b04a',1.2);
  if(fv){g.fillStyle=W||'#14100c';g.beginPath();
   g.arc(cx-.4,top-12.6,.75,0,7);g.arc(cx+1.8,top-12.6,.75,0,7);g.fill()}}
 else if(des===19){const star=(x,y,rr)=>{g.beginPath();
   for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r2=i%2?rr*.45:rr;
    const px=x+Math.cos(a)*r2,py=y+Math.sin(a)*r2;i?g.lineTo(px,py):g.moveTo(px,py)}
   g.closePath();cbF(W||'#ffd34d',1.2)};
  star(cx,top-7,5.4);for(const sg of[-1,1])side(sg,x=>star(x,top+2,2.8))}
}
function cbHat2(h,col,rare,tm,lk,face,fz,sT,sP,psi,W){const hc=W||rare||col,fv=face.z>-.25,fw=Math.max(.3,fz);
 if(h==='Hjälm'){const met=W||(lk.set?col:'#6b7282'),met2=W||(lk.set?shadeC(col,.3):'#a9b8cf');
  const horn=s=>{const r=cbRot(s*Math.PI/2,psi,11.5);const o=Math.sign(r.x)||s,k=.35+.65*Math.abs(r.x)/11.5;g.beginPath();g.moveTo(r.x,-11);g.quadraticCurveTo(r.x+o*9*k,-14,r.x+o*8*k,-26);g.quadraticCurveTo(r.x+o*4*k,-18,r.x-o*2,-15);g.closePath();cbF(W||'#efe3c4',1.6)};
  const horns=lk.set==='g'||lk.vh;if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z<0)horn(s);
  const hcx=face.x*.16;g.beginPath();g.moveTo(hcx-12.6,-3);g.quadraticCurveTo(hcx-13.4,-17.5,hcx,-17.8);g.quadraticCurveTo(hcx+13.4,-17.5,hcx+12.6,-3);g.closePath();cbF(met,2);
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(face.x*.35+2*cP0(fz),-12,3.2,1.8,-.3,0,7);g.fill();
  cbRR(hcx-13.2,-6,26.4,5,2.4);cbF(met2,1.8);g.fillStyle='#e8eef8';for(const lon of [-1.25,-.62,0,.62,1.25]){const r=cbRot(lon,psi,11.8);if(r.z>.1){g.beginPath();g.arc(r.x,-3.5,.9,0,7);g.fill()}}
  if(fv){cbRR(face.x*.92-1.8*fw,-17,3.6*fw,13,1.6);cbF(met2,1.6);g.fillStyle='#e8eef8';for(const y of [-14,-10.5,-7]){g.beginPath();g.arc(face.x*.92,y,.8,0,7);g.fill()}}
  if(rare){const tx=-sT*3;g.beginPath();g.moveTo(tx-3,-17.5);g.quadraticCurveTo(tx-sT*4,-26,tx-sT*9+1,-24);g.quadraticCurveTo(tx-sT*4,-20,tx+3,-17.5);g.closePath();cbF(W||rare,1.4)}
  if(horns)for(const s of [-1,1])if(cbRot(s*Math.PI/2,psi,1).z>=0)horn(s)}
 else if(h==='Huva'){const pk=-sT*7;g.beginPath();g.moveTo(-14,8);g.quadraticCurveTo(-15.5,-19,pk*.5,-20.5);g.lineTo(pk,-23);g.quadraticCurveTo(pk*.5+4,-21,15.5*.9,-14);g.quadraticCurveTo(15.5,-4,14,8);g.closePath();
  if(fv){const ox=face.x*.78,rx=8.6*fw;g.moveTo(ox+rx,2);g.ellipse(ox,0,rx,10.5,0,0,Math.PI*2,true)}
  g.fillStyle=hc||'#3a3036';g.fill('evenodd');g.strokeStyle=OL;g.lineWidth=2;g.stroke();
  if(fv){g.save();g.beginPath();g.ellipse(face.x*.78,0,8.6*fw,10.5,0,0,7);g.clip();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.beginPath();g.ellipse(face.x*.78,-1,8.6*fw,10.5,0,Math.PI*1.05,Math.PI*1.95);g.stroke();g.restore()}}
 else if(h==='Spetshatt'){const lean=-sT*7,swy=Math.sin(tm*1.5)*1.5;g.beginPath();g.ellipse(0,-9,19,4.5,0,0,7);cbF(hc||'#5b3fa8',2);
  g.beginPath();g.moveTo(-11,-10);g.quadraticCurveTo(-6+lean*.3,-26,lean+2+swy,-36);g.quadraticCurveTo(lean+5,-30,lean*1.4+11+swy,-31);g.quadraticCurveTo(7+lean*.2,-24,11,-10);g.closePath();cbF(hc||'#5b3fa8',2);
  cbRR(-11.5,-14.5,23,5,1.6);cbF(W||'#e2b53a',1.6);if(fv){cbRR(face.x*.95-2.6*fw,-15,5.2*fw,6,1);cbF(W||'#5ad6c8',1.2)}}
 cbHelmOrn(h,lk.hv!=null?lk.hv:(typeof helmDesignOf==='function'?helmDesignOf('',h,lk.hr):0),col,rare,tm,lk,face,fz,sT,sP,psi,W)}
const cP0=v=>v;
/* hårkalott: hårlinjens höjd beror på var runt huvudet man är (lugg fram, tinningar på sidorna, nacke bak) så längden stämmer från alla vinklar */
function cbHairY(l,hs){l=Math.atan2(Math.sin(l),Math.cos(l));const a=Math.abs(l),sm=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0)));return t*t*(3-2*t)};
 const fr=hs===5?-6.8+2.1*Math.min(1,a/.8):-4.6-3.2*Math.abs(Math.sin(l*5.2+.3)),tmp=-.2,nape=hs===1?9.5:hs===5?7.6:6.2;let y=fr+(tmp-fr)*sm(.72,1.3,a);y=y+(nape-y)*sm(1.85,2.75,a);return y}
function cbHairCap(psi,col,colH,hs,face){const R2=12.2,N=30,pts=[];for(let i=0;i<=N;i++){const v=Math.PI/2-i*Math.PI/N;pts.push([R2*Math.sin(v),cbHairY(v-psi,hs)])}
 g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);const yl=pts[N][1],yr=pts[0][1];g.quadraticCurveTo(-13.4,-13.6,0,-13.9);g.quadraticCurveTo(13.4,-13.6,R2,yr);g.closePath();cbF(col,2);
 g.strokeStyle=colH;g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.moveTo(-5+face.x*.3,-12);g.quadraticCurveTo(face.x*.3,-13.2,5+face.x*.3,-12);g.stroke();
 if(hs===5&&face.z>.15){g.strokeStyle='rgba(35,23,19,.65)';g.lineWidth=1.4;g.beginPath();g.moveTo(face.x*.55,-13);g.quadraticCurveTo(face.x*.72,-10,face.x*.85,-6.8);g.stroke()}}


/* Vikingaflator bot/NPC: samma princip som spelarfiguren — flatorna
   projiceras fran var sin sida; framifran over brostet, bakifran over
   mantel/ryggskold (huvudet ritas sist), bortre flatan tonas ut nar
   den gar bakom kroppen i stallet for att ligga over axelskyddet. */
function cbBraids(psi,col,colS,colH,tm,mv,W){
 const rear=Math.cos(psi)<0;
 for(const side of [-1,1]){
  const r=cbRot(side*1.05,psi,11),z=r.z;
  const alpha=rear?1:Math.max(0,Math.min(1,(z+.45)/.45));
  if(alpha<=0)continue;
  const rootX=r.x,tipX=rootX*.7,sway=(mv?Math.sin(tm*10+side*1.7)*1.1:Math.sin(tm*2+side)*.4);
  const w=2.5+1.1*Math.abs(z);
  g.save();g.globalAlpha*=alpha;
  for(let j=0;j<7;j++){
   const u=j/6,x=rootX+(tipX-rootX)*u+Math.sin(u*2.2)*sway+(j%2?1:-1)*.85*(1-u*.35),y=-5+u*33;
   g.save();g.translate(x,y);g.rotate(side*(j%2?.5:-.5));
   g.beginPath();g.ellipse(0,0,w*(1-u*.3),3.1,0,0,7);cbF(W||(j%2?colH:col),1.1);
   g.restore();
  }
  g.save();g.translate(tipX+Math.sin(2.2)*sway,29.5);
  cbRR(-w*.72,-1.8,w*1.44,3.6,1.4);cbF(W||'#d7a24c',1);
  g.beginPath();g.moveTo(-2,1.8);g.quadraticCurveTo(0,8,2,1.8);g.lineTo(0,4);g.closePath();cbF(W||col,1);
  g.restore();g.restore();
 }
}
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
 if(mounted){if(fly)g.translate(0,-30+Math.sin(tm*3)*4);if(lk.ml)mountGlow(lk.ml,tm);if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);else{mFront=drawMount3(lk.mo,tw,wk,tm,mv,ref);mT=g.getTransform?g.getTransform():null}g.translate(0,ELEM(lk.mo)?-17:-30)}
 if(rc.sh)g.scale(rc.sh>1?1.02:1.08,rc.sh);
 // vridning
 let psi=tw;if(em==='vinka'||em==='jubla'||em==='buga'||em==='salut')psi=Math.max(-.6,Math.min(.6,psi));
 const sT=Math.sin(psi),sP=Math.abs(sT),cP=Math.cos(psi),ks=Math.max(-1,Math.min(1,sT*3)),back=cP<-.35,fa=Math.atan2(Math.sin(f),Math.abs(Math.cos(f))+.0001);
 const RL=lk.rl!=null&&!mounted?Math.min(1,lk.rl):null;if(RL!=null){const e=Math.sin(RL*Math.PI),fx2=sT,fy2=cP*.45;
  // rullning = framåtvolt (inte glidning): fartlinjerna är kvar, men efterbilderna och ihopsjunkningen är borta
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const yy=-36+i*7.5,len=18+e*26+(i%2)*8;g.strokeStyle='rgba(255,236,200,'+(.22*e)+')';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-fx2*8,yy-fy2*8);g.lineTo(-fx2*(8+len),yy-fy2*(8+len));g.stroke()}g.restore();
  g.translate(0,-48-e*12);g.rotate(L*RL*Math.PI*2);g.scale(.88,.88);g.translate(0,48)}
 const bb=ap[5]|0;g.scale((bb===1?.9:bb===2?1.12:1)*(fem?.95:1),bb===1?1.03:1);
 const so=lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null,W=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const run=mv&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,ph=wk,bob=mv?-Math.abs(Math.sin(ph))*1.6:Math.sin(tm*2.2)*.5;
 g.translate(0,bob);if(sk){g.translate(0,3);g.rotate(-.25)}if(sit)g.translate(0,6);

 if(spin>0)g.scale(Math.cos(spin*28),1);
 // färger
 const ac=lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?ACOL[lk.a]:'#6e5440',acS=shadeC(ac,-.3),acH=shadeC(ac,.25),robe=lk.a==='Klädnad'&&!so;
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
  if(lk.hd&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),wHand[0],wHand[1],.42,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W);
  if(showW&&ranged&&!att){g.save();g.translate(wHand[0],wHand[1]);g.rotate(-.2*sT);if(sT<0)g.scale(-1,1);cbWeapon(wb,wr,lk,tm,c);g.restore()}
  if(GX){if(sT<0&&GX!=='mine'){g.save();g.translate(wHand[0],wHand[1]);g.scale(-1,1);gxTool(GX,0,0,-aS,tm,gph,lk,GX0);g.restore()}else gxTool(GX,wHand[0],wHand[1],aS,tm,gph,lk,GX0)}
  if(lk.hd==='Klor'){const o=sT<-.1?-1:1;g.strokeStyle='#e8e1cf';g.lineWidth=1.3;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(wHand[0]+2*o,wHand[1]+i*2);g.lineTo(wHand[0]+8*o,wHand[1]+i*3);g.stroke()}}};
 const shieldArm=()=>{armL(sS.x,sHand,W||(robe?ac:acS),W||shadeC(glove,-.1),3.4);
  if(lk.hd&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),sHand[0],sHand[1],.42,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',W);
  if(lk.sh&&!dead){const sw2=.35+.65*Math.abs(sS.z<0?cP:1);g.save();g.translate(sHand[0]+(sS.z>=0?0:0),sHand[1]-4);g.scale(Math.max(.3,sS.z>=0?1-.55*sP:.5),1);g.beginPath();g.arc(0,0,8.6,0,7);cbF(W||'#9a5a2a',2.2);g.strokeStyle='rgba(60,25,10,.55)';g.lineWidth=1;for(const xx of [-4,0,4]){g.beginPath();g.moveTo(xx,-7.5);g.lineTo(xx+.6,7.5);g.stroke()}
   g.strokeStyle=W||'#8b98a8';g.lineWidth=2.2;g.beginPath();g.arc(0,0,8.6,0,7);g.stroke();if(sS.z>=-.2){g.beginPath();g.arc(0,0,2.8,0,7);cbF(W||'#9aa6b8',1.4);g.fillStyle='#fff';g.beginPath();g.arc(-.9,-.9,.9,0,7);g.fill()}g.restore()}};
 // mantel, vingar, svans
 const cape=()=>{if(lk.m==null)return;let cc=so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];if(lk.im){const h=(tm*60)%360;cc='hsl('+h+',75%,62%)'}const wv2=(mv?Math.sin(tm*12)*2:Math.sin(tm*2)*.8)+(typeof GFX!=='undefined'?GFX.gust*Math.sin(tm*9)*2.4:0),cw=(.5+.5*Math.abs(cP)),tr=-sT*(mv?9:5)+(typeof GFX!=='undefined'?GFX.gust*4:0);g.save();g.translate(-sT*4.5,0);
  g.beginPath();g.moveTo(-8*cw,-26);g.lineTo(8*cw,-26);g.lineTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.closePath();cbF(W||cc,2);g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.4;g.beginPath();g.moveTo(11*cw+tr+wv2*.3,-3+wv2);g.quadraticCurveTo(tr,0,-11*cw+tr-wv2*.3,-3-wv2);g.stroke();g.restore()};
 const WG=wing3(psi),wingPass=fr=>{const sides=[-1,1].filter(sd=>(WG.d[sd]>=0)===fr);if(!sides.length||dead)return;
  if(lk.wt&&!lk.wg){g.save();g.translate(0,-2);g.scale(.85,.85);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws,{sides,kx:WG.kx,ox:WG.ox,glow:!fr||sides.length===2});g.restore()}
  if(lk.wg){const s2=Math.sin(tm*20)*.15;const holy=cls==='paladin';g.fillStyle=holy?'#6a4a08':'#173a1a';g.strokeStyle=holy?'#ffd84a':'#7dff6a';g.lineWidth=1.5;for(const sd of sides){const k=WG.kx[sd],o=WG.ox[sd]*.85;g.beginPath();g.moveTo(o,-26);g.quadraticCurveTo(o+28*k,-58-s2*20,o+38*k,-24);g.lineTo(o+25*k,-28);g.lineTo(o+27*k,-12);g.lineTo(o+14*k,-22);g.closePath();g.fill();g.stroke()}}};
 wingPass(false);
 const tail=()=>{if(ap[7])drawTail(ap[7],hcol,tm,mv,psi)};
 if(cP>=0){cape();tail()}
 // ben (bortre först)
 const legY=-11,legL=sit?5:9.5,legs=[];
 for(const sd of [-1,1]){const r=cbRot(sd*Math.PI/2,psi,3.9*bw);legs.push({sd,x:r.x,z:r.z})}legs.sort((u,v)=>u.z-v.z);
 if(mounted){for(const lg of legs){const r=cbRot(lg.sd*Math.PI/2,psi,7.5);cbRR(r.x-2.8,legY,5.6,8,2);cbF(W||(lg.z<0?shadeC(pants,-.15):pants),1.8);cbRR(r.x-3.4+sT*1.2,legY+6,6.8,4.2,[2,3,1.6,1.6]);cbF(W||bootc,1.6)}}
 else for(const lg of legs){const k=run||mv?Math.sin(ph+(lg.sd>0?0:Math.PI)):0,lift=Math.max(0,k)*2.6*(.4+.6*Math.abs(cP)),dx=k*3.2*sT;const lx=lg.x+dx-2.8,ly=legY-lift;const dark=lg.z<0;
  if(!robe){cbRR(lx,ly,5.6,legL-2,1.6);cbF(W||(dark?shadeC(pants,-.15):pants),1.8)}
  GW(32);cbRR(lx-.8+sT*1.6-(sT<0?sP*1.2:0),ly+legL-4,7.2+sP*1.2,4.6,sT<0?[3,2,1.6,1.6]:[2,3,1.6,1.6]);cbF(W||(dark?shadeC(bootc,-.2):bootc),1.8);g.shadowBlur=0;
  if(lk.b!=null&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),lx+2.8,ly+legL-1.8,.42,lk.b>=1?RAR[lk.b].c:'#e2b04d',W)}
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
 if(cP<0){cape();tail()}wingPass(true);
 // huvud
 const hy=-39+(mv?-Math.abs(Math.sin(ph))*.4:Math.sin(tm*2.2+.5)*.3);g.save();g.translate(0,hy);if(att&&melee)g.rotate(p<.3?-.05:.04);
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
 g.shadowBlur=0;if(ap[6]){g.save();g.scale(1.25,1.25);drawHorns(ap[6],psi,null,7.7);g.restore()}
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
const _hurtPC=hurtP;hurtP=function(d,pvp,src){const r=_hurtPC.apply(this,arguments);if(hero&&!pvp&&d>0){const x=X11();const cap=wskCap();if((x.dsk||1)<cap&&Math.random()<.12*(1-(x.dsk||1)/cap)+.02){x.dsk=(x.dsk||1)+1;dirty=1;recalc()}}return r};
const _v11StCh=v11St;v11St=function(o){_v11StCh(o);if(!hero)return;const cap=wskCap(),w=Math.min(1,wskGet(curWb())/cap),dsk=Math.min(1,(X11().dsk||1)/cap);o.dmg*=1+.05*w;o.dodge=Math.min(.45,(o.dodge||0)+.02*dsk);o.wsk=w;o.dskR=dsk};
let charTab='char',charF=Math.PI/2,charDrag=null;
function charLook(){const o=Object.assign({},typeof LKF==='object'&&LKF?LKF:look());delete o.mo;delete o.gx;delete o.em;delete o.rl;delete o.sk;delete o.st;delete o.au;o.ap=hero.app;return o}
function charDraw(){const c=$('#charCv');if(!c||!hero)return;drawPrevOn(c,hero.cls,hero.race,charLook(),charF,1.3)}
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
  const mid=el('div',{className:'cmid'},cv,el('div',{className:'rotB'},Bt('⟲',()=>{charF+=Math.PI/8;charDraw()}),Bt('Framifrån',()=>{charF=Math.PI/2;charDraw()}),Bt('⟳',()=>{charF-=Math.PI/8;charDraw()})));
  const L=el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),R=el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen',...(hero.cls==='krigare'||hero.cls==='paladin'||hero.eq.skold?['skold']:[])].map(slot));
  const st=hero.st||{},row=(a,b,c)=>el('div',{className:'crow2'},el('span',{textContent:a}),el('b',{textContent:b,style:c?'color:'+c:''}));
  const box=(t,...rows)=>el('div',{className:'cbox'},el('div',{className:'cbh',textContent:t}),...rows);
  const stats=el('div',{className:'cstats'},
   box('Föremålsnivå',el('div',{className:'cil',textContent:String(ilvlAvg())}),el('div',{className:'small ctr',textContent:'Gearscore '+gearScore()})),
   box('Egenskaper',row('Styrka',(st.str|0)+(hero.cls==='krigare'?5:0)),row('Smidighet',(st.agi|0)+(hero.cls==='rogue'?10:0)),row('Intellekt',(st.int|0)+(hero.cls==='magiker'?10:hero.cls==='warlock'?5:0)),row('Uthållighet',st.sta|0),row('Skada',Math.round(S.dmg)),row('Rustning',S.def),row('Liv',S.mhp),row('Mana',S.mmp)),
   box('Förbättringar',row('Kritisk träff',pct(S.crit)),row('Undvika',pct(S.dodge)),row('Blockera',pct(S.block||0)),row('Träffchans',pct(S.hit||0)),row('Hastighet',pct((S.haste||1)-1)),row('Läkning',pct((S.healm||1)-1)),row('Rörelsefart',pct((S.spd||1)-1)),row('PvP-motstånd',S.res),row('Roll',ROLN?ROLN[myRole()]:'')));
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
function peerAt(wx,wy){let best=null,bd=1e9;for(const q of peers.values()){if(q.z!==Z.z||stealthHiddenPeer(q))continue;const d=Math.hypot(q.x-wx,q.y-26-wy);if(d<30&&d<bd){bd=d;best=q}}return best}
function pmClose(){const m=$('#pmenu');if(m)m.remove()}
function peerMenu(q,sx,sy){pmClose();if(!q)return;const iv=q.iv||{};
 const B2=(t,f,c)=>{const b=el('button',{type:'button',className:'btn'+(c?' '+c:''),textContent:t});b.onclick=e=>{e.stopPropagation();pmClose();f()};return b};
 const items=[B2('Inspektera',()=>{inspSel=q.id;inspTab='char';openPnl('pinsp')},'gold'),B2('Bjud in i grupp',()=>partyInvite(q)),...(isFrGu(q)?[B2('Gå med i grupp',()=>partyJoinReq(q),'gold')]:[]),...(q.z!==Z.z?[B2('Res dit',()=>peerTravel(q),'gold')]:[]),B2('Utmana till duell',()=>{if(duelChallenge(q))msg('Utmanade '+q.n+' till duell')}),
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
/* ===== Inbjudningsrutor (Robin 2026-12-31): EN kö för grupp/gruppförfrågan/
   duell/handel/klan/arena. Samma lilla ruta, samma storlek, nedräkning på
   alla, tidigast utgång först. Arena (10 s) får gå före långa inbjudningar;
   övriga väntar bakom öppen stor panel i stället för att poppa över den.
   Rutan ligger över stående-mobil-chatten (z 120 > 90) så den alltid syns. */
let miniK=null;const askQ=[];let askCur=null,askShownAt=0,askPumpT=0;
const ASK_KINDS=['dreq','treq','pinv','jreq','ginv'];
function askMeta(k){const now=Date.now();
 if(k==='pinv'&&pinv)return{exp:pinv.until||now+300000,total:300000,valid:()=>!!pinv,expire:()=>{pinv=null;msg('Gruppinbjudan gick ut')}};
 if(k==='jreq'&&jreq)return{exp:jreq.until||now+300000,total:300000,valid:()=>!!jreq,expire:()=>{pRecvJreq.delete(jreq.from);jreq=null;msg('Gruppförfrågan gick ut')}};
 if(k==='ginv'&&gInv)return{exp:gInv.until||now+300000,total:300000,valid:()=>!!gInv,expire:()=>{gInv=null;msg('Klaninbjudan gick ut')}};
 if(k==='dreq'&&dreq)return{exp:dreq.at+60000,total:60000,valid:()=>!!dreq,expire:()=>{dreq=null;msg('Duellutmaningen gick ut')}};
 if(k==='treq'&&treq)return{exp:treq.exp,total:60000,valid:()=>!!treq,expire:()=>{treq=null;msg('Handelsförfrågan gick ut')}};
 return null}
function askEnqueue(e){const i=askQ.findIndex(x=>x.key===e.key);if(i>=0)askQ.splice(i,1);
 if(askCur&&askCur.key===e.key){askCur=e;askRender();return}
 askQ.push(e);askQ.sort((a,b)=>a.exp-b.exp);
 /* brådskande (arena) går före en långsam ruta som visas; den återköas */
 if(askCur&&e.exp-Date.now()<15000&&askCur.exp-Date.now()>30000){askQ.push(askCur);askQ.sort((a,b)=>a.exp-b.exp);askCur=null}
 askPump()}
function askEnqueueKind(k){const m=askMeta(k);if(!m)return;
 askEnqueue(Object.assign({key:k,render:(T2,B)=>{pnlB.replaceChildren();PANELS[k](T2);B.replaceChildren(...[...pnlB.children])}},m))}
function askBoxEl(){let box=$('#askBox');if(!box){box=el('div',{id:'askBox',role:'dialog','aria-live':'polite'},
 el('div',{className:'mnh'}),el('div',{className:'mnb'}),
 el('div',{className:'askBar'},el('i')),el('div',{className:'askMeta'}));document.body.append(box)}return box}
function askRender(){const box=askBoxEl(),e=askCur;if(!e){box.hidden=true;miniK=null;return}
 miniK=e.key;box.hidden=false;askShownAt=Date.now();
 const T2=box.querySelector('.mnh'),B=box.querySelector('.mnb');T2.textContent='';B.replaceChildren();e.render(T2,B);
 if(!B.children.length){askResolve(e.key);return}
 /* tryckskydd: en ruta som poppar upp mitt i strid ska inte kunna
    accepteras av ett tryck som var menat för spelet */
 B.style.pointerEvents='none';setTimeout(()=>{if(askCur===e)B.style.pointerEvents=''},450);
 askTick()}
function askPump(){if(askCur)return;
 const now=Date.now();
 for(let i=askQ.length-1;i>=0;i--){const e=askQ[i];
  if(e.valid&&!e.valid())askQ.splice(i,1);
  else if(e.exp<=now){askQ.splice(i,1);try{e.expire&&e.expire()}catch(_){}}}
 if(!askQ.length){const b=$('#askBox');if(b)b.hidden=true;miniK=null;return}
 const e=askQ[0],urgent=e.exp-now<15000;
 if(!urgent&&typeof pnlK!=='undefined'&&pnlK)return; /* vänta bakom stor panel */
 askQ.shift();askCur=e;askRender()}
function askPumpSoon(){clearTimeout(askPumpT);askPumpT=setTimeout(askPump,60)}
function askResolve(key){const i=askQ.findIndex(x=>x.key===key);if(i>=0)askQ.splice(i,1);
 if(askCur&&askCur.key===key){askCur=null;const b=$('#askBox');if(b)b.hidden=true;miniK=null;askPumpSoon()}}
function askDone(){if(askCur)askResolve(askCur.key)}
function miniClose(){askDone()}
function askTick(){const box=$('#askBox');if(!box)return;
 if(askCur){const left=askCur.exp-Date.now();
  if((askCur.valid&&!askCur.valid())){askResolve(askCur.key);return}
  if(left<=0){const e=askCur;askCur=null;box.hidden=true;miniK=null;try{e.expire&&e.expire()}catch(_){}askPumpSoon();return}
  const bar=box.querySelector('.askBar i'),meta=box.querySelector('.askMeta');
  if(bar)bar.style.width=Math.max(0,Math.min(100,left/askCur.total*100))+'%';
  const s=Math.ceil(left/1000),t=s>=60?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+' s';
  if(meta)meta.textContent='Går ut om '+t+(askQ.length?' · +'+askQ.length+' till i kö':'')+' · Enter/X: ja · Esc/O: nej'}
 else if(askQ.length)askPump()}
setInterval(()=>{try{askTick()}catch(e){}},250);
/* PC + handkontroll: Enter/X = första valet, Esc/O = andra, med samma
   tryckskydd och släppkrav som PvE-arenarutan */
addEventListener('keydown',e=>{if(!askCur||Date.now()-askShownAt<450)return;
 const tag=(e.target&&e.target.tagName)||'';if(tag==='INPUT'||tag==='TEXTAREA')return;
 if(e.key!=='Enter'&&e.key!=='Escape')return;
 const btns=$('#askBox').querySelectorAll('.mnb button');const b=btns[e.key==='Enter'?0:1];
 if(b){e.preventDefault();e.stopPropagation();b.click()}},true);
{let prev=[true,true];
 setInterval(()=>{if(!askCur){prev=[true,true];return}
  let gp=null;try{for(const q of navigator.getGamepads())if(q&&q.connected){gp=q;break}}catch(e){}
  if(!gp)return;const bs=gp.buttons||[];
  for(const i of[0,1]){const pr=!!(bs[i]&&bs[i].pressed);
   if(pr&&!prev[i]&&Date.now()-askShownAt>=450){const b=$('#askBox').querySelectorAll('.mnb button')[i];if(b)b.click()}
   prev[i]=pr}},50)}
openPnl=function(k){if(k==='plr'&&plrSel){const q=peers.get(plrSel);if(q){const sx=(q.x-camX)*ZOOM,sy=(q.y-60-camY)*ZOOM;peerMenu(q,sx,sy);return}}
 if(ASK_KINDS.includes(k)){askEnqueueKind(k);return}return _openPnlS(k)};
const _closePnlS=closePnl;closePnl=function(){const r=_closePnlS.apply(this,arguments);askPumpSoon();return r};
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
 const stats=el('div',{className:'cstats'},box('Gearscore',el('div',{className:'cil',textContent:String(iv.gs||0)})),box('Om spelaren',row('Ras',RC[q.r]?RC[q.r].n:''),row('Klass',CL[q.c]?CL[q.c].n:''),row('Inriktning',iv.sp||'Ingen'),row('Roll',ROLN[peerRole(q)]),row('Fraktion',FAN[q.fa]||''),row('Klan',iv.gu||'Ingen'),row('Arenarating',iv.ar||1500),row('Prestationspoäng',iv.ac||0)));
 pnlB.append(el('div',{className:'cwin'},el('div',{className:'cpaper'},el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),el('div',{className:'cmid'},cvs,el('div',{className:'rotB'},Bt('⟲',()=>{inspF+=Math.PI/8;inspDraw()}),Bt('Framifrån',()=>{inspF=Math.PI/2;inspDraw()}),Bt('⟳',()=>{inspF-=Math.PI/8;inspDraw()}))),el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen'].map(slot))),stats));
 pnlB.append(el('div',{className:'row'},Bt('Bjud in i grupp',()=>partyInvite(q)),...(isFrGu(q)?[Bt('Gå med i grupp',()=>partyJoinReq(q),'gold')]:[]),...(q.z!==Z.z?[Bt('Res dit',()=>peerTravel(q),'gold')]:[]),Bt('Duell',()=>{if(duelChallenge(q))msg('Utmanade '+q.n)}),Bt('Viska',()=>{chatCh='w';whisperTo=q.id;whisperName=q.n;$('#chSel').value='w';closePnl();openChat()}),Bt('Handla',()=>{closePnl();tradeReq(q)})));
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
const ADMH=[['/invasion grant|add|remove|status|revoke <namn> [poäng]','Demoninvasionens belöningar (GM)'],['/hjälp','Visar kommandona'],['/admins','Visar alla admins'],['/admin lägg <namn>','Gör spelaren till admin'],['/admin ta <namn>','Tar bort admin'],['/ann <text>','Meddelande till alla'],['/tp <namn>','Teleportera dig till spelaren'],['/kalla <namn>','Kalla spelaren till dig'],['/kick <namn> [orsak]','Skicka spelaren till startskärmen'],['/guld <antal> [namn]','Ge guld (till dig eller spelaren)'],['/nivå <nivå> [namn]','Sätt nivå'],['/läk [namn]','Läk fullt'],['/gud','Odödlig på/av'],['/fart <1–5>','Ändra din fart']];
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
 if(c==='nilriket'){if(typeof nilAdminStart==='function')nilAdminStart();return}
 if(c==='fart'||c==='speed'){const n=Math.max(1,Math.min(5,num(a[0])||1));admSpeed=n;recalc();msg('Fart ×'+n);return}
 msg('Okänt kommando. Skriv /hjälp')}
let admSpeed=1;
const _v11StA=v11St;v11St=function(o){_v11StA(o);if(admSpeed>1&&isAdmin())o.spd*=admSpeed};
const _sendChatA=sendChat;sendChat=function(t){const s=clean(t);if(s[0]==='/'&&hero){const sp=s.indexOf(' '),c=(sp<0?s.slice(1):s.slice(1,sp)).toLowerCase(),args=sp<0?'':s.slice(sp+1);
  const ADMC=['hjälp','help','admins','admin','ann','tp','kalla','summon','kick','guld','gold','nivå','lvl','level','läk','heal','gud','god','fart','speed','nilriket'];
  if(ADMC.includes(c)){if(!isAdmin()){if(c==='hjälp'||c==='help'){addChat('s','Hjälp','/dansa /vinka /sitt /skratta /buga');return}msg('Bara admins kan använda det kommandot');return}admCmd(c,args);return}}
 return _sendChatA(t)};
PANELS.adm=T2=>{const q=peers.get(admSel);T2.textContent='Admin'+(q?' · '+q.n:'');if(!q){pnlB.append(Pp('Spelaren är inte här längre.'));return}
 pnlB.append(el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},Bt('Teleportera dit',()=>{closePnl();admCmd('tp',q.n)}),Bt('Kalla hit',()=>admCmd('kalla',q.n)),Bt('Läk',()=>admCmd('läk',q.n)),Bt('Ge 1000 guld',()=>admCmd('guld','1000 '+q.n)),Bt('Kicka',()=>admCmd('kick',q.n),'red'),
  ADMU.has(q.by)?Bt('Ta bort admin',()=>admSetList(false,q),'red'):Bt('Gör till admin',()=>admSetList(true,q),'gold')),
  Pp('Demoninvasion (GM):','small'),
  el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},
   Bt('Invasion: status',()=>window.gmInvasion&&gmInvasion('status',q.n)),
   Bt('Invasion: ge demonhund',()=>window.gmInvasion&&gmInvasion('grant',q.n),'gold'),
   Bt('Invasion: +5 poäng',()=>window.gmInvasion&&gmInvasion('add',q.n,5)),
   Bt('Invasion: −5 poäng',()=>window.gmInvasion&&gmInvasion('remove',q.n,5)),
   Bt('Invasion: återkalla',()=>window.gmInvasion&&gmInvasion('revoke',q.n),'red')),
  Pp('Skriv /hjälp i chatten för alla kommandon.','small'))};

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
const DRR=[['vanlig',0],['magisk',1],['sallsynt',2],['rare',2],['epic',3],['legendarisk',4],['leg',4],['legendary',4],['mythic',5]];
function admMk(s,b,r,lv,n){const rr=RAR[r],it={id:nid(),s,b,r,lv:Math.max(1,Math.min(60,lv|0)),dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0,n:b,v:0};
 baseStats(it,(.9+Math.random()*.2)*rr.m);
 for(let i=0;i<rr.a;i++)affRoll(it,pickAff(s),r)
 const low=b.toLowerCase();it.n=n||(r===3?PRE[Math.random()*PRE.length|0]+' '+low+' av '+SUF[Math.random()*SUF.length|0]:r>=1?PRE[Math.random()*PRE.length|0]+' '+low:r===4?LEG[s][Math.random()*LEG[s].length|0]:b);
 if(r>=4&&s==='vapen')it.fx=Object.keys(FXN)[Math.random()*4|0];if(r>=4)it.pw=randPw();it.v=value(it);return it}
function dropCat(){const C=[],cls=hero.cls;
 for(const s of SLOTS){if(s==='pet')continue;
  for(const b of SL[s])C.push({n:b,t:'Föremål',g:(lv,r)=>admMk(s,b,r==null?3:r,lv)});
  for(const n of (LEG[s]||[]))C.push({n,t:'Legendary',g:lv=>admMk(s,s==='vapen'&&CLW[cls]?CLW[cls][0]:SL[s][0],4,lv,n)})}
 for(const k in SETS)for(const s of SETSLOTS){const b=SL[s][0];C.push({n:setName(k,cls)+' '+b.toLowerCase(),t:'Set',g:lv=>mkSet(k,s,Math.max(1,lv),cls)})}
 C.push({n:'Odödlighetens mantel',t:'Mythic',g:()=>mkImmortal()});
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
 const lv=N||hero.lvl;let it=c.g(lv,r);if(r!=null&&c.t==='Legendary')it.r=3;
 it=fixItem(it)||it;const g=a();loot.push({x:P.x+Math.cos(g)*40,y:P.y+Math.sin(g)*25+20,k:'sak',it});
 fxAdd({k:'ring',x:P.x,y:P.y+20,r:50,c:RAR[it.r].c,t:.5,m:.5});snd('coin');msg('Släppte '+it.n+' (nivå '+it.lv+', '+RAR[it.r].n.toLowerCase()+')')}
ADMH.push(['/drop <namn> [nivå|antal]','Skapa föremål, material, husdjur eller riddjur (t.ex. /drop legendarisk svärd 30)']);
const _sendChatDR=sendChat;sendChat=function(t){const s=clean(t);const m=/^\/(drop|ge|item)\b\s*(.*)$/i.exec(s);if(m&&hero){if(!isAdmin()){msg('Bara admins kan använda det kommandot');return}admDrop(m[2]);return}return _sendChatDR(t)};

/* =================== raid: Nidhöggs näste =================== */
Object.assign(ZN,{drake:'Nidhöggs näste'});Object.assign(ZLV,{drake:[60,60]});Object.assign(PCOL,{drake:'#ff6a2a'});
PAL.drake=Object.assign({},PAL.vulkan,{fog:.5});WSUB.drake='Raid · Nidhögg';
if(WM.vulkan)WM.drake=[WM.vulkan[0]-90,WM.vulkan[1]-70];WL.push(['vulkan','drake']);
TI.nid={t:'Nidhöggs bane',c:'#ff6a2a',req:'Fäll Nidhögg',ok:h=>(h.cnt.nid||0)>=1};
const DRC={x:32,y:28};
GEN11.drake=(Z,R,carve,P2)=>{Z.M.fill(1);for(let x=3;x<=14;x++)carve(x,28,2);carve(32,28,19);carve(7,28,3);
 Z.portals=[{...P2(4.5,28.5),to:'vulkan'}];Z.sx=8.5*T;Z.sy=28.5*T;Z.safe={x:7.5,y:28.5,r:2.6};Z.drHome={x:(DRC.x+9.5)*T,y:(DRC.y+.5)*T};Z.drC={x:(DRC.x+.5)*T,y:(DRC.y+.5)*T};
 for(let k=0;k<20;k++){const a=k/20*6.28;Z.torches.push({x:(DRC.x+.5+Math.cos(a)*18)*T,y:(DRC.y+.5+Math.sin(a)*18)*T,post:1})}};
{const _gzDR=genZone;genZone=function(z){const Zn=_gzDR(z);try{if(z==='vulkan'){const s=openSpot(Zn,(Zn.C+7.5)*T,(Zn.C+6.5)*T);if(s)Zn.portals.push({x:s.x,y:s.y,to:'drake'})}}catch(e){}return Zn}}
{const _trDR=travel;travel=function(to,o){if(to==='drake'&&hero&&hero.lvl<58&&!isAdmin()){msg('Nidhöggs näste kräver nivå 58');return}return _trDR(to,o)}}

/* ---------- tillstånd ---------- */
const DRN='Nidhögg',DRP={hp:117647,ring:.4,cone:.65,ice:.35,penta:.09,slime:.035,claw:.13,flame:.05};
const DR={init:0,lead:false,ep:0,graceUntil:0,graceStart:0,hp:1,mhp:1,x:0,y:0,f:Math.PI,tg:'',ph:0,fly:0,flyT:0,dd:0,k:0,pt:0,rt:0,ev:[],eid:0,thr:{},tau:'',tauT:0,cd:{},en:0,mo:'',moT:0,emp:0};
const DM={x:0,y:0,r:58,raidb:1,drb:1,boss:1,hp:1,mhp:1,lv:62,db:{},t:3,hit:0,dead:1,f:Math.PI,fly:0,ph:0,wk:0};
let drRemote=null,drLastK=null,drLastPh=-1,drOn=0,drMeleeCd=0,drStack=0,drStackT=0,drFree=0,drAlt=0,drSeenRemote=0,drMaxEpSeen=0;const DEV=new Map();
const drPlayers=()=>{const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:myRole()}];for(const q of peers.values())if(q.z==='drake')a.push({id:q.id,x:q.x,y:q.y,dead:!!q.dead,ro:(q.lk&&q.lk.ro)||'dmg'});return a};
const drTargetable=()=>!DM.dead&&!DM.fly&&DM.mhp>1&&DM.ph>0;
function drReset(n){Object.assign(DR,{mhp:Math.round(DRP.hp*3.4),x:Z.drHome.x,y:Z.drHome.y,f:Math.PI,tg:'',ph:0,fly:0,flyT:0,dd:0,pt:0,ev:[],thr:{},tau:'',tauT:0,cd:{},en:0,mo:'',moT:0,emp:0,init:1});DR.hp=DR.mhp;DR.ep=(DR.ep||0)+1}
function drOut(){return{h:Math.round(DR.hp),m:DR.mhp,x:Math.round(DR.x),y:Math.round(DR.y),f:Math.round(DR.f*100)/100,tg:DR.tg,ph:DR.ph,fl:DR.fly,dd:DR.dd,k:DR.k,pt:DR.pt,en:DR.en,mo:DR.mo,ep:DR.ep||0,ev:DR.ev.slice(-30)}}
function drIn(s){if(!s||typeof s!=='object')return null;const n=v=>Number.isFinite(+v)?+v:0;
 return{h:n(s.h),m:n(s.m),x:n(s.x),y:n(s.y),f:n(s.f),tg:String(s.tg||'').slice(0,60),ph:Math.max(0,Math.min(5,n(s.ph)|0)),fl:s.fl?1:0,dd:s.dd?1:0,k:n(s.k),pt:n(s.pt),en:s.en?1:0,ep:Math.max(0,Math.min(1e6,n(s.ep)|0)),mo:String(s.mo||'').slice(0,60),
  ev:(Array.isArray(s.ev)?s.ev:[]).slice(0,34).filter(e=>e&&typeof e==='object').map(e=>({i:String(e.i||'').slice(0,40),k:String(e.k||'').slice(0,8),x:n(e.x),y:n(e.y),t:n(e.t),d:n(e.d),a:n(e.a),r:n(e.r),id:String(e.id||'').slice(0,60)}))}}
const drState=()=>DR.lead&&DR.init?drOut():drRemote;
/* (e) boss-nollställning: en ny ledare utan fjärrstate nollställde bossen direkt.
   Nu: (1) alla i draken sänder sitt senast kända state (pushPresence sänder
   drState() även som följare), (2) den som tappar ledarskapet sparar sitt
   live-state som drRemote innan det skrivs över, (3) en ny ledare tar det
   bästa kända fjärrstatet från vilken peer som helst (ep = nollställnings-
   generation, sedan lägst liv = färskast inom generationen), (4) finns inget
   state alls väntar ledaren en grace-period innan drReset — aldrig direkt
   vid övertagande/inträde. Wipe (alla döda) och tom arena nollställer
   fortfarande, via drLead som förut. */
const DR_GRACE=10000,DR_GRACE_ALONE=2000,DR_GRACE_MAX=60000;
const drValid=s=>!!s&&typeof s==='object'&&s.m>0;
const drBetter=(a,b)=>{if(!drValid(a))return false;if(!drValid(b))return true;if((a.ep||0)!==(b.ep||0))return(a.ep||0)>(b.ep||0);return a.h<b.h};
function drNoteSeen(s){if(drValid(s)){drSeenRemote=1;drMaxEpSeen=Math.max(drMaxEpSeen,s.ep||0)}}
function drBestRemote(lid){let best=null;
 const consider=s=>{drNoteSeen(s);if(drBetter(s,best))best=s};
 const lq=[...peers.values()].find(q=>q.id===lid);if(lq&&lq.dr)consider(lq.dr);
 consider(drRemote);
 for(const q of peers.values())if(q.z==='drake'&&q.id!==lid&&q.dr)consider(q.dr);
 return best}
function drAdoptRemote(s){Object.assign(DR,{hp:s.h,mhp:s.m,x:s.x,y:s.y,f:s.f,ph:s.ph,fly:s.fl,dd:s.dd,k:s.k,pt:s.pt,en:s.en,mo:'',ev:[],cd:{},rt:20,init:1,flyT:s.fl?12:0,ep:s.ep||0,graceUntil:0,graceStart:0});drNoteSeen(s)}

/* ---------- ledaren styr bossen ---------- */
function drEv(k,o){DR.ev.push(Object.assign({i:(++DR.eid)+'-'+String(myLab).slice(-4),k,t:1.6,d:0,x:0,y:0,a:0,r:0,id:''},o))}
function drSched(ps,dt){const alive=ps.filter(p=>!p.dead),cdm=DR.en?.6:1,ph=DR.ph,C=Z.drC;
 const tick=(k,every,first,fn)=>{if(DR.cd[k]==null)DR.cd[k]=first;DR.cd[k]-=dt;if(DR.cd[k]<=0){DR.cd[k]=every*cdm;fn()}};
 const pick=(n,noTank)=>{let a=alive.filter(p=>!noTank||p.id!==DR.tg);if(!a.length)a=alive;return a.slice().sort(()=>Math.random()-.5).slice(0,n)};
 const ground=ph===1||ph===3||ph===5;
 if(ground){
  tick('ring',ph===5?7:ph===3?8:9,5,()=>{for(const p of pick(ph===5?4:3,true))drEv('ring',{x:Math.round(p.x),y:Math.round(p.y),t:1.8,r:72})});
  tick('cone',ph===5?9:11,8,()=>{let far=null,fd=-1;for(const p of alive){const d=Math.hypot(p.x-DR.x,p.y-DR.y);if(d>fd){fd=d;far=p}}if(far){const a=Math.atan2(far.y-DR.y,far.x-DR.x);DR.f=a;drEv('cone',{x:Math.round(DR.x),y:Math.round(DR.y),a:Math.round(a*100)/100,t:1.7,r:330})}});
  tick('slime',ph===1?15:ph===3?12:10,10,()=>{for(const p of pick(ph===1?1:2,true))drEv('slime',{x:Math.round(p.x),y:Math.round(p.y),t:1.1,d:14,r:64})});
  if(ph>=3){tick('stun',ph===5?25:30,10,()=>{const p=pick(1,true)[0];if(p)drEv('stun',{id:p.id,t:1.5,x:Math.round(p.x),y:Math.round(p.y)})});
   tick('morph',ph===5?30:36,20,()=>{const o=pick(1,false)[0];if(o&&!DR.mo){DR.mo=o.id;DR.moT=12;drEv('morph',{id:o.id,t:.6,d:12})}})}
  if(ph===1||ph===3)tick('penta13',ph===1?20:16,12,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}));
  if(ph===5){tick('penta5',18,6,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}));
   tick('smoke5',40,15,()=>drEv('smoke',{t:.5,d:12}));tick('adds5',30,12,()=>drEv('adds',{t:.5}))}}
 else{// i luften
  tick('ice',DR.en?.7:1.1,1.5,()=>{for(let i=0;i<2;i++){const a=Math.random()*6.28,r=Math.random()*17*T;drEv('ice',{x:Math.round(C.x+Math.cos(a)*r),y:Math.round(C.y+Math.sin(a)*r),t:2,r:58})}});
  tick('iceP',4,2.5,()=>{for(const p of alive)drEv('ice',{x:Math.round(p.x),y:Math.round(p.y),t:2,r:58})});
  tick('flame',DR.en?.35:.5,1.2,()=>{const fx2=DR.x+Math.cos(DR.f)*90,fy2=DR.y+Math.sin(DR.f)*60;drEv('flame',{x:Math.round(fx2),y:Math.round(fy2),t:.45,d:6,r:54})});
  tick('penta',ph===4?8:11,ph===4?3:6,()=>drEv('penta',{x:Math.round(C.x),y:Math.round(C.y),a:Math.round(Math.random()*628)/100,t:2.6,d:5,r:Math.round(17.5*T)}))}}
function drLead(dt,ps){const now=Date.now(),alive=ps.filter(p=>!p.dead);
 if(DR.dd){DR.rt-=dt;if(DR.rt<=0)drReset(ps.length);return}
 // dra igång striden
 if(!DR.ph){let near=false;for(const p of alive)if(Math.hypot(p.x-DR.x,p.y-DR.y)<430)near=true;if(near||DR.hp<DR.mhp){DR.ph=1;DR.pt=now;DR.cd={}}else return}
 // wipe: hela gruppen död
 if(ps.length&&ps.every(p=>p.dead)){DR.wipeT=(DR.wipeT||0)+dt;if(DR.wipeT>1.5){DR.wipeT=0;drReset(ps.length);return}}else DR.wipeT=0;
 // wipe: ingen lever i salen
 const inArena=alive.filter(p=>Math.hypot(p.x-Z.drC.x,p.y-Z.drC.y)<20*T);DR.emp=inArena.length?0:DR.emp+dt;if(DR.emp>8){drReset(ps.length);return}
 if(!DR.en&&now-DR.pt>8*60e3){DR.en=1}
 // faser
 const f=DR.hp/DR.mhp;
 if(DR.ph===1&&f<=.7){DR.ph=2;DR.fly=1;DR.flyT=25;DR.cd={};drEv('adds',{t:1.5})}
 else if(DR.ph===3&&f<=.35){DR.ph=4;DR.fly=1;DR.flyT=20;DR.cd={};drEv('smoke',{t:.5,d:18});drEv('adds',{t:2})}
 if(DR.fly){DR.flyT-=dt;const C=Z.drC,a=now/3200;DR.x+=(C.x+Math.cos(a)*400-DR.x)*Math.min(1,dt*1.5);DR.y+=(C.y+Math.sin(a*2)*230-DR.y)*Math.min(1,dt*1.5);DR.f=Math.atan2(Math.cos(a*2)*460,-Math.sin(a)*400);
  if(DR.flyT<=0){DR.fly=0;DR.ph=DR.ph===2?3:5;DR.cd={}}}
 else{// mål: hån > hot > närmast
  let tg=null;if(DR.tau&&DR.tauT>now){tg=alive.find(p=>p.id===DR.tau)}
  if(!tg){let best=-1;for(const p of alive){const t2=DR.thr[p.id]||0;if(t2>best){best=t2;tg=p}}}
  if(!tg||!(DR.thr[tg.id]>0)){let bd=1e9;for(const p of alive){const d=Math.hypot(p.x-DR.x,p.y-DR.y);if(d<bd){bd=d;tg=p}}}
  DR.tg=tg?tg.id:'';if(tg){const d=Math.hypot(tg.x-DR.x,tg.y-DR.y);if(!DR.ev.some(e=>e.k==='cone'&&e.t>0))DR.f=Math.atan2(tg.y-DR.y,tg.x-DR.x);if(d>115){const sp=(DR.en?150:95)*dt,nx=DR.x+(tg.x-DR.x)/d*sp,ny=DR.y+(tg.y-DR.y)/d*sp;if(!blocked(nx,ny,30)){DR.x=nx;DR.y=ny}}}}
 if(DR.mo){DR.moT-=dt;if(DR.moT<=0)DR.mo=''}
 drSched(ps,dt);
 for(const e of DR.ev)e.t=Math.round((e.t-dt)*100)/100;DR.ev=DR.ev.filter(e=>e.t>-(e.d||0)-.4);
 if(DR.hp<=0){DR.hp=0;DR.dd=1;DR.k=now;DR.rt=90;DR.ev=[];DR.fly=0;DR.mo=''}}

/* ---------- varje klient ---------- */
function drTrue(frac,tag){if(P.dead>0||!S)return;const mit=1-S.def/(S.def+60);let d=frac*S.mhp/Math.max(.02,mit);if(DM.en)d*=2.5;hurtP(d);if(tag)pop(P.x,P.y-70,tag,'#ff8a5a')}
function drSegD(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,l=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((px-ax)*vx+(py-ay)*vy)/l));return Math.hypot(px-ax-vx*t,py-ay-vy*t)}
function drStar(e){const p=[];for(let i=0;i<5;i++){const a=e.a+i*Math.PI*2/5-Math.PI/2;p.push([e.x+Math.cos(a)*e.r,e.y+Math.sin(a)*e.r])}return[0,2,4,1,3,0].map(i=>p[i])}
function drUpdate(dt,now){if(!Z.drHome)return;drTick();
 const ps=drPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0],lead=lid===myLab;
 if(lead&&!DR.lead){DR.lead=true;DR.graceUntil=0;DR.graceStart=0;const rs=drBestRemote(lid);
  if(rs&&(!DR.init||drBetter(rs,{h:DR.hp,m:DR.mhp,ep:DR.ep||0})))drAdoptRemote(rs)}
 if(lead&&!DR.init){const rs=drBestRemote(lid);
  if(rs)drAdoptRemote(rs);
  else{if(!DR.graceUntil){DR.graceStart=now;DR.graceUntil=now+(ps.length<=1?DR_GRACE_ALONE:DR_GRACE)}
   if(now>=DR.graceUntil&&(!drSeenRemote||now>=DR.graceStart+DR_GRACE_MAX)){DR.ep=drMaxEpSeen||0;drReset(ps.length);DR.graceUntil=0;DR.graceStart=0}}}
 if(!lead){if(DR.lead&&DR.init)drRemote=drOut();DR.lead=false;DR.graceUntil=0;DR.graceStart=0;const rs=drBestRemote(lid);if(rs)drRemote=rs}
 if(DR.lead&&DR.init)drLead(dt,ps);
 const s=drState();if(!s||!s.m){DM.dead=1;return}
 DM.dead=s.dd?1:0;DM.mhp=s.m;if(DR.lead||Math.abs(DM.hp-s.h)>s.m*.02||DM.hp<s.h)DM.hp=s.h;DM.ph=s.ph;DM.en=s.en;DM.mo=s.mo;
 const pfly=DM.fly;DM.fly=s.fl;drAlt+=((s.fl?1:0)-drAlt)*Math.min(1,dt*1.6);
 const ox=DM.x,oy=DM.y;if(DR.lead){DM.x=DR.x;DM.y=DR.y}else{DM.x+=(s.x-DM.x)*Math.min(1,dt*6);DM.y+=(s.y-DM.y)*Math.min(1,dt*6);if(Math.hypot(s.x-DM.x,s.y-DM.y)>400){DM.x=s.x;DM.y=s.y}}
 DM.mv=Math.hypot(DM.x-ox,DM.y-oy)>.3||DM.fly;DM.wk+=dt*(DM.mv?4:0);DM.f+=Math.atan2(Math.sin(s.f-DM.f),Math.cos(s.f-DM.f))*Math.min(1,dt*5);DM.hit-=dt;DM.lunge=(DM.lunge||0)-dt;
 if(drLastK===null)drLastK=s.k||0;
 if(s.dd&&s.k&&s.k!==drLastK){drLastK=s.k;drReward()}
 if(s.ph!==drLastPh){if(drLastPh>0&&s.ph===0&&!s.dd){msg('Gruppen föll · Nidhögg återfår allt sitt liv');DEV.clear();mobs=mobs.filter(m=>!m.drAdd);drStack=0}if(drLastPh>=0&&!s.dd){if(s.ph===1)startCin(DRN,'Ni vågar störa mig i mitt näste? Jag gnager på världens rötter – och nu på era ben!',DM.x,DM.y,3);
   else if(s.ph===2)msg('Nidhögg lyfter! Se upp för istappar från taket');else if(s.ph===3)msg('Nidhögg landar – mörkret vaknar');else if(s.ph===4)msg('Nidhögg fyller salen med rök!');else if(s.ph===5)msg('Nidhögg är vansinnig – sista fasen!')}drLastPh=s.ph}
 if(s.en&&!DR._enMsg){DR._enMsg=1;msg('Nidhögg blir rasande!')}if(!s.en)DR._enMsg=0;
 // närstrid mot målet
 if(!s.dd&&s.ph&&!s.fl&&P.dead<=0){drMeleeCd-=dt;
  if(s.tg===myLab&&Math.hypot(DM.x-P.x,DM.y-P.y)<160&&drMeleeCd<=0){drMeleeCd=1.8;DM.lunge=.3;drStack=Math.min(10,drStack+1);drStackT=12;
   fxAdd({k:'arc',x:DM.x,y:DM.y,a:Math.atan2(P.y-DM.y,P.x-DM.x),r:170,t:.3,m:.3,boss:1});drClaw(drStack);
   pop(P.x,P.y-96,'Brännande klor ×'+drStack,'#ff6a2a');{const th0=(HRD[hrDf()]||HRD[0]).stk,th=th0||5;if(!th0){if(drStack===4)msg('Brännande klor ×4 · byt tank eller håll avstånd en stund!')}else if(drStack===th-1){msg('Brännande klor ×'+drStack+' · BYT TANK nu!');try{hrRop(0)}catch(e){}}else if(drStack>=th)msg('Brännande klor ×'+drStack+' · dödlig skada!')}}}
 if(drStack){drStackT-=dt;if(drStackT<=0){drStack=0}}
 // händelser
 for(const e of (s.ev||[])){if(!DEV.has(e.i))DEV.set(e.i,Object.assign({},e,{at:now+Math.max(0,e.t)*1000,done:0,tk:0}))}
 for(const [i,e] of DEV){const end=e.at+(e.d||0)*1000;
  if(now>end+3000){DEV.delete(i);continue}
  if(!e.done&&now>=e.at){e.done=1;drFire(e)}
  if(e.done&&now<end&&P.dead<=0){e.tk-=dt;if(e.tk<=0){e.tk=.5;
   if(e.k==='penta'){const pts=drStar(e);for(let j=0;j<5;j++)if(drSegD(P.x,P.y,pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1])<26){drTrue(DRP.penta);applyPDeb('burn');break}}
   if(e.k==='slime'&&Math.hypot(P.x-e.x,P.y-e.y)<e.r){drTrue(DRP.slime);P.db.slow={t:1,dps:0,tk:.5}}
   if(e.k==='flame'&&Math.hypot(P.x-e.x,(P.y-e.y)/.62)<e.r){drTrue(DRP.flame);applyPDeb('burn')}}}}
 // fastfrusen: andra spelare bryter loss dig
 if(P.db.stun&&P.db.stun.dr){let help=0;for(const q of peers.values())if(q.z==='drake'&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<75)help=1;if(help){drFree+=dt;if(drFree>=3){fxMark(P,'clean');delete P.db.stun;drFree=0;msg('Du bröts loss!');fxAdd({k:'boom',x:P.x,y:P.y,r:60,t:.4,m:.4,c:'frost'})}}}else drFree=0}
function drFire(e){const d=Math.hypot(P.x-e.x,P.y-e.y),alive=P.dead<=0;
 if(e.k==='flame'){const hx=DM.x+Math.cos(DM.f)*60,hy=DM.y-60-drAlt*150;fxAdd({k:'beam',x1:hx,y1:hy,x2:e.x,y2:e.y,c:'#ff8a2e',t:.35,m:.35});if(typeof gP==='function')for(let i=0;i<10;i++){const t=Math.random();gP({x:hx+(e.x-hx)*t+(Math.random()-.5)*14,y:hy+(e.y-hy)*t,vx:(Math.random()-.5)*40,vy:20,t:.4,c:Math.random()<.5?'#ffcf6a':'#ff6a1e',s:3,glow:1})}fxAdd({k:'boom',x:e.x,y:e.y,r:50,t:.35,m:.35});return}
 if(e.k==='ring'){fxAdd({k:'boom',x:e.x,y:e.y,r:e.r+10,t:.45,m:.45});if(alive&&d<e.r)drTrue(DRP.ring)}
 else if(e.k==='cone'){if(alive&&d<e.r){const a=Math.atan2(P.y-e.y,P.x-e.x);if(Math.abs(Math.atan2(Math.sin(a-e.a),Math.cos(a-e.a)))<.5){drTrue(DRP.cone,'Eldandning');applyPDeb('burn')}}}
 else if(e.k==='ice'){fxAdd({k:'boom',x:e.x,y:e.y,r:e.r,t:.4,m:.4,c:'frost'});if(alive&&d<e.r){drTrue(DRP.ice);applyPDeb('slow')}}
 else if(e.k==='stun'){if(e.id===myLab&&alive){P.db.stun={t:20,dps:0,tk:.5,dr:1};msg('Nidhöggs blick förstenar dig i 20 s · gruppen kan bryta loss dig genom att stå bredvid');pop(P.x,P.y-90,'Förstenad!','#ffcf3a')}else{const q=peers.get(e.id);if(q)msg((q.n||'En spelare')+' är förstenad · ställ dig bredvid för att bryta loss')}}
 else if(e.k==='adds'){if(alive)for(let i=0;i<2;i++){const a=Math.random()*6.28;const m=mkMobFrom(3,60,P.x+Math.cos(a)*240,P.y+Math.sin(a)*240,{local:1});m.night=0;m.drAdd=1;m.mhp*=30;m.hp=m.mhp;m.dmg*=14;m.tint='#ff5a1a';m.r*=.85;m.aggro=1;mobs.push(m)}msg('Drakungar kläcks!')}
 else if(e.k==='smoke')msg('Röken fyller salen…');
 else if(e.k==='morph'){const q=e.id===myLab?null:peers.get(e.id);msg('Nidhögg tar skepnad av '+(e.id===myLab?'dig':(q&&q.n)||'någon i gruppen')+'!')}}
function drHit(d){if(!drTargetable())return;DM.hit=.12;const th=d*(myRole()==='tank'?4:thrClsMul(hero&&hero.cls));if(DR.lead){DR.hp-=d;DR.thr[myLab]=(DR.thr[myLab]||0)+th}else if(room){room.emit('drd',{d:Math.round(d),th:Math.round(th)}).catch(()=>{});DM.hp-=d}}
function drTick(){if(!drOn&&room&&room.on){drOn=1;try{
 room.on('drd',m=>{if(!DR.lead||!Z||Z.z!=='drake'||m.sameTab||DR.dd||DR.fly||!DR.ph||!riOk(m.data&&m.data.ri))return;const d=Math.max(0,Math.min(2e5,num(m.data&&m.data.d))),th=Math.max(0,Math.min(1e6,num(m.data&&m.data.th)));DR.hp-=d;DR.thr[m.peer]=(DR.thr[m.peer]||0)+th},()=>{});
 room.on('drt',m=>{if(!DR.lead||!Z||Z.z!=='drake'||m.sameTab||!riOk(m.data&&m.data.ri))return;DR.tau=m.peer;DR.tauT=Date.now()+6000;let mx=0;for(const k in DR.thr)mx=Math.max(mx,DR.thr[k]);DR.thr[m.peer]=mx*1.2+100},()=>{})}catch(e){}}}
{const _tauDR=taunt;taunt=function(){const r=_tauDR();if(Z&&Z.z==='drake'&&drTargetable()&&Math.hypot(DM.x-P.x,DM.y-P.y)<320){if(DR.lead){DR.tau=myLab;DR.tauT=Date.now()+6000;let mx=0;for(const k in DR.thr)mx=Math.max(mx,DR.thr[k]);DR.thr[myLab]=mx*1.2+100}else if(room)room.emit('drt',{}).catch(()=>{});msg('Du hånar Nidhögg!')}return r}}
/* Steg 3 (N1): raidmekanik-meddelanden godtas bara från en känd spelare i samma zon, med cooldown per avsändare,
   högst ett hksr per avsändare och blodsugning (id), och för hkih inom räckhåll. */
const N1T=new Map();
function n1Ok(m,topic,cd,perId,near){const q=peers.get(m.peer);if(!q||q.z!==Z.z||q.dead)return false;if(near&&Math.hypot(q.x-P.x,q.y-P.y)>near)return false;const now=performance.now();
 if(N1T.size>400)N1T.clear();
 if(perId){const k=topic+':'+m.peer+':'+String(m.data&&m.data.id);if(N1T.has(k))return false;N1T.set(k,now)}
 if(cd){const k=topic+':'+m.peer;if(now-(N1T.get(k)||-1e9)<cd)return false;N1T.set(k,now)}return true}
function drReward(){if(Z.z!=='drake')return;cntAdd('nid');hero.cnt.nid=(hero.cnt.nid||0);msg('Nidhögg har fallit!');bossFx(DM.x,DM.y,true);gainMat('orb',5);bpXp(80);hero.gold+=800;pop(P.x,P.y-90,'+5 legendariska orber · +800 guld','#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});
 const ilv=Math.max(60,hero.lvl)+4,drops=[mkItem(ilv,.99,hero.cls,undefined,true),mkItem(ilv,.5,hero.cls,undefined,true),raidSetDrop('r',ilv)];if(Math.random()<.15)drops.push(raidSetDrop('l',ilv));if(Math.random()<.3)drops.push(mkPet('drake'));if(Math.random()<.15)drops.push(mkImmortal());
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:DM.x+Math.cos(a)*70,y:DM.y+50+Math.sin(a)*40,k:'sak',it})}dirty=1;save()}

/* ---------- koppling mot spelet ---------- */
{const _updDR=update;update=function(dt,now){_updDR(dt,now);if(hero&&Z&&Z.z==='drake')drUpdate(dt,performance.now())}}
{const _tgDR=targets;targets=function(){if(Z&&Z.z==='drake')return drTargetable()?[DM,...mobs]:mobs;return _tgDR()}}
{const _hbDR=hitBoss;hitBoss=function(d){if(Z&&Z.z==='drake'){drHit(d);return}return _hbDR(d)}}
{const _trDR2=travel;travel=function(to,o){const r=_trDR2(to,o);if(to==='drake'){DEV.clear();drRemote=null;DR.init=0;DR.lead=false;DM.dead=1;drLastK=null;drLastPh=-1;drStack=0;DR.graceUntil=0;DR.graceStart=0;DR.ep=0;drSeenRemote=0;drMaxEpSeen=0}return r}}

/* ---------- ritning: drake ---------- */
function drawNid(x,y,f,tm,o){o=o||{};const K=(o.k||2.5)*(o.rage?1.1:1),fly=o.alt||0,mv=o.mv,hit=o.hit>0,tw=Math.PI/2-f,sT=Math.sin(tw),cT=Math.cos(tw),Q=.45;
 const body=hit?'#ffb0a0':'#82161f',dark=hit?'#e07a70':'#3a0710',belly=hit?'#ffe0b0':'#d9a441',horn='#efe4d0',mem='#b0222c',HE=!(typeof GQ==='function')||GQ();
 g.save();g.translate(x,y);
 // skugga
 g.fillStyle='rgba(0,0,0,'+(.45-.2*fly)+')';g.beginPath();g.ellipse(0,6,(70+30*fly)*K/2.5,(22+8*fly)*K/2.5,0,0,7);g.fill();
 g.translate(0,-fly*150);g.scale(K,K);
 const Pp=(fw,sd,h)=>{const X=fw*sT-sd*cT,D=fw*cT+sd*sT;return[X,-h+D*Q,D]};
 const parts=[],add=(z,fn)=>parts.push({z,fn}),lw=1.6/K*2.2;
 const cap=(a,b,w,col)=>{g.lineCap='round';g.strokeStyle=OL;g.lineWidth=w+lw*2;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();
  if(HE&&w>3.5&&col!==horn){g.save();g.translate(0,w*.16);g.strokeStyle=shadeC(col,-.32);g.globalAlpha*=.55;g.lineWidth=w*.42;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore();g.save();g.translate(0,-w*.2);g.strokeStyle=shadeC(col,.34);g.globalAlpha*=.6;g.lineWidth=w*.26;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.restore()}};
 const ball=(p,r,col)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);if(HE){const gb=g.createRadialGradient(p[0]-r*.35,p[1]-r*.45,r*.1,p[0],p[1],r);gb.addColorStop(0,shadeC(col,.35));gb.addColorStop(.6,col);gb.addColorStop(1,shadeC(col,-.35));cbF(gb,lw)}else cbF(col,lw)};
 const run=mv?tm*7:0,bob=fly?Math.sin(tm*3)*2:mv?Math.abs(Math.sin(run))*1.2:Math.sin(tm*1.6)*.6,bh=24+bob,lunge=(o.lunge>0?6:0);
 // ben
 if(fly<.6)[[11,-7],[11,7],[-12,-8],[-12,8]].forEach(([fw,sd],i)=>{const ph=mv?Math.sin(run+(i%2?Math.PI:0)*((i>>1)?-1:1))*5:0,tuck=fly*14,top=Pp(fw,sd,bh-4),knee=Pp(fw+ph*.4-3,sd*1.15,bh*.5+tuck*.6),foot=Pp(fw+ph-tuck*.3,sd*1.1,Math.max(0,-ph*.2)+1+tuck);
  add(foot[2]-1,()=>{cap(top,knee,8,i<2?body:dark);cap(knee,foot,6.5,i<2?body:dark);for(const c of [-1.6,0,1.6]){const t2=Pp(fw+ph-tuck*.3+3.5,sd*1.1+c,1+tuck);cap(foot,t2,1.6,horn)}})});
 // svans
 {const n=9,pts=[];for(let i=0;i<=n;i++){const u=i/n,fw=-15-u*48,sd=Math.sin(tm*1.8-u*3)*u*10*(mv?1.3:1),h=bh-2-u*(fly?4:16)+Math.sin(u*3.1)*4;pts.push(Pp(fw,sd,h))}
  for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1];add((a[2]+b[2])/2-.5,()=>{cap(a,b,10-i*.9,i%2?body:shadeC(body,-.08));if(i%2===0){const m2=[(a[0]+b[0])/2,(a[1]+b[1])/2];g.beginPath();g.moveTo(m2[0]-2.5,m2[1]-3);g.lineTo(m2[0],m2[1]-9+i*.4);g.lineTo(m2[0]+2.5,m2[1]-3);g.closePath();cbF(horn,lw*.8)}})}
  const e=pts[n],e2=pts[n-1];add(e[2],()=>{const a=Math.atan2(e[1]-e2[1],e[0]-e2[0]);g.save();g.translate(e[0],e[1]);g.rotate(a);g.beginPath();g.moveTo(-2,-4);g.lineTo(9,0);g.lineTo(-2,4);g.closePath();cbF(dark,lw);g.restore()})}
 // vingar
 const flap=fly?Math.sin(tm*4.5):Math.sin(tm*1.3)*.25+(mv?Math.sin(tm*3)*.15:0),spread=.55+.45*Math.max(fly,.15);
 for(const sd of [-1,1]){const S2=sd,root=Pp(5,S2*7,bh+7),elb=Pp(-1,S2*(24+18*spread),bh+30+flap*16),wri=Pp(-10,S2*(40+26*spread),bh+24+flap*24),
   fing=[Pp(-30,S2*(42+22*spread),bh+2+flap*14),Pp(-26,S2*(28+14*spread),bh-2+flap*8),Pp(-16,S2*16,bh+2)],z=(root[2]+wri[2])/2;
  add(z,()=>{g.beginPath();g.moveTo(root[0],root[1]);g.lineTo(elb[0],elb[1]);g.lineTo(wri[0],wri[1]);let prev=wri;for(const p of fing){g.quadraticCurveTo((prev[0]+p[0])/2+2,(prev[1]+p[1])/2+5,p[0],p[1]);prev=p}g.lineTo(root[0],root[1]);g.closePath();
   const gr=g.createLinearGradient(root[0],root[1],fing[0][0],fing[0][1]);gr.addColorStop(0,hit?'#ffd0c0':shadeC(mem,-.35));gr.addColorStop(.55,hit?'#ffd0c0':mem);gr.addColorStop(1,hit?'#ffe0d0':shadeC(mem,.28));g.globalAlpha*=.92;cbF(gr,lw);g.globalAlpha/=.92;
   if(HE){g.save();g.clip();g.globalCompositeOperation='lighter';const lg=g.createRadialGradient(wri[0],wri[1],2,wri[0],wri[1],40);lg.addColorStop(0,'rgba(255,140,60,.28)');lg.addColorStop(1,'rgba(255,80,30,0)');g.fillStyle=lg;g.fillRect(wri[0]-45,wri[1]-45,90,90);g.globalCompositeOperation='source-over';
    g.strokeStyle='rgba(40,4,10,.35)';g.lineWidth=lw*.45;for(let k=0;k<fing.length;k++){const p=fing[k],q2=fing[k+1]||root;for(let s3=1;s3<3;s3++){const u=s3/3;g.beginPath();g.moveTo(wri[0]+(p[0]-wri[0])*u,wri[1]+(p[1]-wri[1])*u);g.quadraticCurveTo((p[0]+q2[0])/2,(p[1]+q2[1])/2+3,wri[0]+(q2[0]-wri[0])*u,wri[1]+(q2[1]-wri[1])*u);g.stroke()}}g.restore()}
   g.strokeStyle='rgba(30,4,8,.6)';g.lineWidth=lw*.9;for(const p of fing){g.beginPath();g.moveTo(wri[0],wri[1]);g.lineTo(p[0],p[1]);g.stroke()}
   cap(root,elb,4.2,dark);cap(elb,wri,3.4,dark);g.beginPath();g.moveTo(wri[0]-2,wri[1]);g.lineTo(wri[0]+2*S2,wri[1]-7);g.lineTo(wri[0]+2,wri[1]+1);g.closePath();cbF(horn,lw*.8)})}
 // kropp
 add(0,()=>{const pts=[Pp(-16,-8,bh),Pp(16,-9,bh+3),Pp(16,9,bh+3),Pp(-16,8,bh)],r=10;g.lineCap='round';g.lineJoin='round';g.strokeStyle=OL;g.lineWidth=r*2+lw*2;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.closePath();g.stroke();g.fillStyle=body;g.fill();g.strokeStyle=body;g.lineWidth=r*2;g.stroke();g.lineJoin='miter';
  const bl=[Pp(-13,-6,bh-8),Pp(14,-6,bh-6),Pp(14,6,bh-6),Pp(-13,6,bh-8)];g.fillStyle=belly;g.globalAlpha*=.9;g.beginPath();g.moveTo(bl[0][0],bl[0][1]);for(const q of bl)g.lineTo(q[0],q[1]);g.closePath();g.fill();g.globalAlpha/=.9;
  if(HE){g.save();g.strokeStyle='rgba(30,2,6,.35)';g.lineWidth=lw*.5;for(let i=-14;i<=14;i+=3.5)for(const sd2 of [-5,0,5]){const q=Pp(i,sd2,bh+5+Math.abs(sd2)*-.2);g.beginPath();g.arc(q[0],q[1],1.9,Math.PI*.15,Math.PI*.85);g.stroke()}
   g.globalCompositeOperation='lighter';const hc=Pp(10,0,bh-2),hp2=.5+.5*Math.sin(tm*2.2),gg=g.createRadialGradient(hc[0],hc[1],1,hc[0],hc[1],14);gg.addColorStop(0,'rgba(255,150,40,'+(.35+.25*hp2)+')');gg.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gg;g.beginPath();g.arc(hc[0],hc[1],14,0,7);g.fill();g.restore()}
  for(let i=-12;i<=14;i+=5){const s0=Pp(i,0,bh+10);g.beginPath();g.moveTo(s0[0]-2.6,s0[1]+1);g.lineTo(s0[0]+1,s0[1]-7);g.lineTo(s0[0]+2.6,s0[1]+1);g.closePath();cbF(horn,lw*.8)}});
 // hals och huvud
 const nb=Pp(14,0,bh+4),nm=Pp(22+lunge*.5,0,bh+14),hd=Pp(30+lunge,0,bh+22-lunge*.6),sn=Pp(42+lunge,0,bh+18-lunge*.6),jaw=Pp(40+lunge,0,bh+13-lunge*.3);
 add(hd[2]+.5,()=>{cap(nb,nm,11,body);cap(nm,hd,9.5,body);for(const p of [nm,Pp(26+lunge*.7,0,bh+19)]){g.beginPath();g.moveTo(p[0]-2,p[1]-4);g.lineTo(p[0]-1,p[1]-10);g.lineTo(p[0]+2,p[1]-4);g.closePath();cbF(horn,lw*.8)}
  const open=o.br?1:o.lunge>0?.6:.15;const jw=Pp(40+lunge,0,bh+13-lunge*.3-open*4);cap(hd,jw,6,dark);
  cap(hd,sn,8.5,body);ball(hd,7.4,body);
  for(const s2 of [-1,1]){const hb=Pp(27+lunge,s2*4.5,bh+27-lunge*.6),ht=Pp(17+lunge,s2*7,bh+33),hm=Pp(22+lunge,s2*7,bh+33);g.beginPath();g.moveTo(hb[0]-1.8,hb[1]);g.quadraticCurveTo(hm[0],hm[1]-3,ht[0],ht[1]);g.lineTo(hb[0]+1.8,hb[1]+.6);g.closePath();cbF(horn,lw*.9)}
  for(const s2 of [-1,1]){const e=Pp(36+lunge,s2*4.2,bh+23-lunge*.6);if(e[2]>hd[2]-3){g.save();g.shadowColor=o.rage?'#ff0600':'#ff8a1e';g.shadowBlur=HE?14:8;g.fillStyle=o.rage?'#ff1405':'#ffd34d';g.beginPath();g.ellipse(e[0],e[1],2.2,1.3,0,0,7);g.fill();g.fillStyle='#fff6c0';g.beginPath();g.ellipse(e[0]+.4,e[1]-.2,.8,.5,0,0,7);g.fill();g.restore();if(HE){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,140,40,.25)';g.beginPath();g.arc(e[0],e[1],5,0,7);g.fill();g.restore()}}}
  if(HE&&open>.3){g.save();g.fillStyle=horn;for(let k=0;k<4;k++){const tp=Pp(33+lunge+k*2.2,0,bh+14-lunge*.3-open*1.5);g.beginPath();g.moveTo(tp[0]-.8,tp[1]-1);g.lineTo(tp[0],tp[1]+1.8);g.lineTo(tp[0]+.8,tp[1]-1);g.fill()}if(o.br){g.globalCompositeOperation='lighter';const mp=Pp(40+lunge,0,bh+15-lunge*.3),mg=g.createRadialGradient(mp[0],mp[1],1,mp[0],mp[1],10);mg.addColorStop(0,'rgba(255,230,140,.9)');mg.addColorStop(1,'rgba(255,90,20,0)');g.fillStyle=mg;g.beginPath();g.arc(mp[0],mp[1],10,0,7);g.fill()}g.restore()}
  const ns=Pp(44+lunge,0,bh+19-lunge*.6);g.fillStyle='#1a0406';g.beginPath();g.arc(ns[0],ns[1],1,0,7);g.fill();
  if(o.rage){for(let j=0;j<4;j++){const v=(tm+j*.25)%1;g.fillStyle='rgba(255,235,219,'+(.38*(1-v))+')';g.beginPath();g.arc(ns[0]+Math.sin(tm*5+j)*v*6,ns[1]-v*16,1+v*4,0,7);g.fill()}}
  if(Math.sin(tm*1.3)>.9&&!o.br){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,120,40,.5)';g.beginPath();g.arc(ns[0]+3*sT,ns[1]-2,2.5+Math.random()*2,0,7);g.fill();g.globalCompositeOperation='source-over'}});
 parts.sort((a,b)=>a.z-b.z);for(const p of parts)p.fn();
 g.restore()}

/* ---------- ritning: markeringar, rök, HUD ---------- */
const drNowE=()=>{const now=performance.now(),a=[];for(const e of DEV.values())a.push(e);return{now,a}};
function drFloor(){if(!Z||Z.z!=='drake')return;const {now,a}=drNowE(),tm=now/1000;g.save();
 for(const e of a){if(e.k!=='flame')continue;const end=e.at+(e.d||0)*1000;if(now<e.at){const p=1-(e.at-now)/450;g.fillStyle='rgba(255,120,30,'+(.15+.2*p)+')';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.62*p,0,0,7);g.fill();continue}if(now>end)continue;const fade=Math.min(1,(end-now)/1200,(now-e.at)/200);g.save();g.globalAlpha=fade;const gr=g.createRadialGradient(e.x,e.y,4,e.x,e.y,e.r);gr.addColorStop(0,'rgba(255,200,80,.75)');gr.addColorStop(.6,'rgba(255,90,20,.5)');gr.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.62,0,0,7);g.fill();g.globalCompositeOperation='lighter';for(let k=0;k<5;k++){const fx3=e.x+Math.cos(k*1.3+e.x)*e.r*.55,fy3=e.y+Math.sin(k*1.7)*e.r*.3,fh=10+6*Math.sin(tm*12+k*2+e.x);g.fillStyle='rgba(255,'+(140+k*15)+',40,.8)';g.beginPath();g.moveTo(fx3-4,fy3);g.quadraticCurveTo(fx3,fy3-fh*2,fx3+4,fy3);g.fill()}g.restore()}
 for(const e of a){const left=(e.at-now)/1000,end=e.at+(e.d||0)*1000,on=now>=e.at&&now<end,warn=now<e.at;
  if(e.k==='ring'&&warn){const p=1-Math.max(0,left)/1.8;g.fillStyle='rgba(255,40,30,'+(.12+.2*p)+')';g.strokeStyle='rgba(255,70,50,.85)';g.lineWidth=2.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,90,60,.35)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill()}
  if(e.k==='cone'&&warn){const p=1-Math.max(0,left)/1.7;g.save();g.translate(e.x,e.y);g.scale(1,.62);g.fillStyle='rgba(255,110,20,'+(.12+.22*p)+')';g.strokeStyle='rgba(255,140,40,.9)';g.lineWidth=2.5;g.beginPath();g.moveTo(0,0);g.arc(0,0,e.r,e.a-.5,e.a+.5);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,160,60,.3)';g.beginPath();g.moveTo(0,0);g.arc(0,0,e.r*p,e.a-.5,e.a+.5);g.closePath();g.fill();g.restore()}
  if(e.k==='cone'&&now>=e.at&&now<e.at+700){const q=(now-e.at)/700;g.save();g.translate(e.x,e.y);g.scale(1,.62);g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const aa=e.a+(Math.random()-.5),rr=e.r*(q*.6+Math.random()*.5);g.fillStyle=i%3?'rgba(255,120,30,.45)':'rgba(255,230,120,.5)';g.beginPath();g.arc(Math.cos(aa)*rr,Math.sin(aa)*rr,10+Math.random()*16,0,7);g.fill()}g.restore()}
  if(e.k==='ice'&&warn){const p=1-Math.max(0,left)/2;g.fillStyle='rgba(20,40,60,'+(.2+.35*p)+')';g.beginPath();g.ellipse(e.x,e.y,e.r*(.4+.6*p),e.r*.6*(.4+.6*p),0,0,7);g.fill();g.strokeStyle='rgba(160,220,255,.7)';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.stroke()}
  if(e.k==='ice'&&!warn&&now<e.at+2500){g.globalAlpha=1-(now-e.at)/2500;g.fillStyle='#cfefff';for(let i=0;i<5;i++){const aa=i*1.3+e.x;g.beginPath();g.moveTo(e.x+Math.cos(aa)*6,e.y+Math.sin(aa)*4);g.lineTo(e.x+Math.cos(aa)*22,e.y+Math.sin(aa)*12-6);g.lineTo(e.x+Math.cos(aa+.3)*8,e.y+Math.sin(aa+.3)*5);g.fill()}g.globalAlpha=1}
  if(e.k==='penta'&&(warn||on)){const pts=drStar(e);g.save();g.translate(e.x,e.y);g.scale(1,.62);g.translate(-e.x,-e.y);
   g.strokeStyle=warn?'rgba(255,60,30,'+(.35+.35*Math.sin(tm*12))+')':'rgba(255,90,20,.9)';g.lineWidth=warn?3:5;g.beginPath();g.arc(e.x,e.y,e.r,0,7);g.stroke();
   g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.stroke();
   if(on){g.globalCompositeOperation='lighter';for(let j=0;j<5;j++){const A=pts[j],B=pts[j+1];for(let k=0;k<14;k++){const u=(k+((tm*3+j)%1))/14,fx2=A[0]+(B[0]-A[0])*u,fy=A[1]+(B[1]-A[1])*u,h=12+Math.sin(tm*20+k*2+j)*6;g.fillStyle=k%2?'rgba(255,120,20,.55)':'rgba(255,220,90,.5)';g.beginPath();g.ellipse(fx2,fy-h*.5,7,h,0,0,7);g.fill()}}g.globalCompositeOperation='source-over'}
   g.restore()}
  if(e.k==='slime'){if(warn){const p=1-Math.max(0,left)/1.1,sx=DM.x+(e.x-DM.x)*p,sy=DM.y-60+(e.y-DM.y+60)*p-Math.sin(p*Math.PI)*120;g.fillStyle='#6aff3a';g.strokeStyle=OL;g.lineWidth=2;g.beginPath();g.arc(sx,sy,9,0,7);g.fill();g.stroke();g.strokeStyle='rgba(120,255,80,.6)';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.stroke()}
   else if(on){const fade=Math.min(1,(end-now)/1500);g.globalAlpha=fade;const gr=g.createRadialGradient(e.x,e.y,4,e.x,e.y,e.r);gr.addColorStop(0,'rgba(140,255,80,.75)');gr.addColorStop(.7,'rgba(60,200,40,.55)');gr.addColorStop(1,'rgba(30,120,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();
    for(let k=0;k<4;k++){const bp=(tm*.8+k*.25)%1,bx=e.x+Math.cos(k*2.1+e.x)*e.r*.5,by=e.y+Math.sin(k*2.1)*e.r*.3;g.strokeStyle='rgba(200,255,160,'+(1-bp)*.8+')';g.lineWidth=1.2;g.beginPath();g.arc(bx,by,2+bp*6,0,7);g.stroke()}g.globalAlpha=1}}
  if(e.k==='stun'&&warn){const q=e.id===myLab?P:peers.get(e.id);if(q){g.strokeStyle='rgba(255,207,58,'+(.5+.4*Math.sin(tm*14))+')';g.lineWidth=3;g.beginPath();g.ellipse(q.x,q.y,40,24,0,0,7);g.stroke()}}}
 g.restore()}
{const _flDR=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flDR(x0,x1,y0,y1,tm);try{drFloor()}catch(e){}}}
function drCrystal(x,y,tm,prog){g.save();g.translate(x,y);g.globalAlpha=.75;const c='#ffcf3a';for(const [ox,h,w] of [[-12,46,12],[0,60,14],[12,44,12],[-5,34,10],[7,38,10]]){g.beginPath();g.moveTo(ox-w/2,2);g.lineTo(ox-w/2+2,-h+8);g.lineTo(ox,-h);g.lineTo(ox+w/2-2,-h+8);g.lineTo(ox+w/2,2);g.closePath();g.fillStyle='rgba(255,200,80,.45)';g.fill();g.strokeStyle=c;g.lineWidth=1.6;g.stroke()}
 g.globalAlpha=1;if(prog>0){g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(0,-30,34,-Math.PI/2,-Math.PI/2+prog*6.28);g.stroke()}g.restore()}
function drEnts(ents,tm){if(Z.z!=='drake')return;const s=drState();
 if(!DM.dead&&DM.mhp>1){if(DM.mo){const q=DM.mo===myLab?null:peers.get(DM.mo),lk=q?q.lk:LKF,c=q?q.c:hero.cls,r=q?q.r:hero.race;ents.push({y:DM.y,d:()=>{g.save();g.shadowColor='#ff3a1a';g.shadowBlur=10;drawHero(DM.x,DM.y,c,r,lk,DM.f,DM.wk,DM.lunge>0?.2:0,0,0,false,tm,DM);g.restore()}})}
  else{const br=(s&&s.ev||[]).some(e=>e.k==='cone'&&e.t>0&&e.t<1.7);ents.push({y:DM.y+(drAlt>.3?400:0),d:()=>drawNid(DM.x,DM.y,DM.f,tm,{alt:drAlt,rage:DM.en,mv:DM.mv,hit:DM.hit,lunge:DM.lunge,br})})}}
 if(P.db.stun&&P.db.stun.dr)ents.push({y:P.y+1,d:()=>drCrystal(P.x,P.y,tm,drFree/3)});
 for(const q of peers.values())if(q.z==='drake'&&q.drs)ents.push({y:q.y+1,d:()=>drCrystal(q.x,q.y,tm,0)})}
function drOverlay(){if(!Z||Z.z!=='drake')return;const {now,a}=drNowE(),tm=now/1000;
 // fallande istappar
 g.save();g.translate(-camX,-camY);for(const e of a){if(e.k!=='ice')continue;const left=(e.at-now)/1000;if(left>0&&left<.55){const h=left/.55*520;g.save();g.translate(e.x,e.y-h);g.beginPath();g.moveTo(-9,-46);g.lineTo(9,-46);g.lineTo(0,0);g.closePath();g.fillStyle='#dff6ff';g.fill();g.strokeStyle='#5aa0c8';g.lineWidth=2;g.stroke();g.restore()}}
 // namn ovanför draken
 if(!DM.dead&&DM.mhp>1&&!DM.mo)tag(DM.x,DM.y-170-drAlt*150,DRN+(DM.en?' · RASANDE':''),'#ff6a2a',null,'800 16px Cinzel,serif');
 if(!DM.dead&&DM.mo){const q=peers.get(DM.mo);tag(DM.x,DM.y-90,DM.mo===myLab?hero.name:(q&&q.n)||'?','#f3ead8')}
 g.restore();
 // rök
 let sm=0;for(const e of a)if(e.k==='smoke'&&now>=e.at&&now<e.at+e.d*1000)sm=Math.max(sm,Math.min(1,(now-e.at)/2000,(e.at+e.d*1000-now)/2000));
 if(sm>0){const px=P.x-camX,py=P.y-camY-30,gr=g.createRadialGradient(px,py,60,px,py,320);gr.addColorStop(0,'rgba(40,36,34,0)');gr.addColorStop(.5,'rgba(40,36,34,'+(.75*sm)+')');gr.addColorStop(1,'rgba(30,26,24,'+(.95*sm)+')');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const x=((i*173+tm*26*(i%2?1:-1))%(W+400)+W+400)%(W+400)-200,y=(i*131+Math.sin(tm*.4+i)*50)%H,r=140+i*14,gr2=g.createRadialGradient(x,y,0,x,y,r);gr2.addColorStop(0,'rgba(90,84,80,'+(.22*sm)+')');gr2.addColorStop(1,'rgba(90,84,80,0)');g.fillStyle=gr2;g.fillRect(x-r,y-r,r*2,r*2)}}
 // bossmätare
 if(DM.mhp>1&&(DM.ph>0||DM.dead)){const mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.24,200):Math.min(W*.36,340),x=(W-w)/2,y=mob?62:26,f=Math.max(0,DM.hp/DM.mhp);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,15,4);g.fill();const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#ff3a1a');gr.addColorStop(1,'#ffb02a');g.fillStyle=gr;g.fillRect(x,y,w*f,9);
  g.strokeStyle='#ffffff55';for(const q of [.7,.35]){g.beginPath();g.moveTo(x+w*q,y);g.lineTo(x+w*q,y+9);g.stroke()}
  g.font='800 12px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const ph=['','Fas 1','Fas 2 · i luften','Fas 3','Fas 4 · i luften','Fas 5'][DM.ph]||'';const t2=DM.dead?DRN+' är fälld':DRN+' · '+Math.ceil(f*100)+' % · '+ph+(DM.en?' · RASERI':'');g.strokeText(t2,W/2,y+26);g.fillStyle=DM.en?'#ff5a3a':'#ffd9a0';g.fillText(t2,W/2,y+26);
  if(drStack){const t3='Brännande klor ×'+drStack;g.strokeText(t3,W/2,y+42);g.fillStyle=drStack>=((HRD[hrDf()]||HRD[0]).stk||5)-1?'#ff3a1a':'#ffb02a';g.fillText(t3,W/2,y+42)}}}
{const _wDR=drawWeather;drawWeather=function(){_wDR();try{drOverlay()}catch(e){repErr&&repErr('drOverlay '+e.message,'')}}}

/* =================== raid: facklor som kallar fram bossar =================== */
const RTK=[6,7,8,9],RTC=['#e8e1cf','#8fd0ff','#a77de0','#ff3a2a'];// facklor från vänster och medurs
const RA={init:0,lead:false,ep:0,graceUntil:0,graceStart:0,df:0,ts:[0,0,0,0],rit:0,bs:[],kl:[],emp:0,rs:0,aid:0};
let raRemote=null,raOn=0,raMeleeCd={},raAddT=12,raSeenRemote=0,raMaxEpSeen=0;const raSeenK=new Set(),raAoe=new Map(),RAM={};
function raGrp(){if(typeof Z==='undefined'||!Z||Z.z!=='raid'||typeof peers==='undefined')return 9;let n=1;for(const q of peers.values())if(q.z==='raid'&&!q.dummy&&!String(q.id).startsWith('bot:'))n+=1;if(typeof BOTS!=='undefined')for(const b of BOTS)if(!b.dead)n+=1;return n}
const raSolo=()=>({a:1,d:1}); /* Robin 05:04: ingen gruppskalning i raiden – samma boss oavsett hur många ni är */
const raMul=n=>{const o=raSolo();return{hp:Math.pow(10,n-1),dmg:Math.pow(3,n-1)*o.d,arm:(1+.25*(n-1))*o.a}};
{const _gzRA=genZone;genZone=function(z){const Zn=_gzRA(z);if(z==='raid'){Zn.rtorch=[];for(let i=0;i<4;i++){const a=RTK[i]/12*Math.PI*2,x=(20.5+Math.cos(a)*13)*T,y=(20.5+Math.sin(a)*13)*T;Zn.rtorch.push({x,y,i});Zn.torches=Zn.torches.filter(t=>Math.hypot(t.x-x,t.y-y)>4)}}return Zn}}
const raPlayers=()=>{const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:myRole()}];for(const q of peers.values())if(q.z==='raid')a.push({id:q.id,x:q.x,y:q.y,dead:!!q.dead,ro:(q.lk&&q.lk.ro)||(q.bot&&q.role)||'dmg'});if(typeof BOTS!=='undefined'&&Z&&Z.z==='raid')for(const b of BOTS)if(!a.some(x=>x.id===b.id))a.push({id:b.id,x:b.x,y:b.y,dead:!!b.dead,ro:b.role==='heal'?'heal':b.role});return a};
function raOut(){return{df:RA.df,ts:RA.ts.slice(),rit:Math.round(RA.rit*10)/10,bs:RA.bs.map(b=>({i:b.i,h:Math.round(b.hp),m:b.mhp,x:Math.round(b.x),y:Math.round(b.y),tg:b.tg,n:b.n,ao:b.ao.slice(0,8)})),kl:RA.kl.slice(-6),rs:Math.round(RA.rs),ep:RA.ep||0}}
function raIn(s){if(!s||typeof s!=='object'||!Array.isArray(s.ts))return null;const n=v=>Number.isFinite(+v)?+v:0;
 return{df:Math.max(0,Math.min(2,n(s.df)|0)),ts:[0,1,2,3].map(i=>Math.max(0,Math.min(3,n(s.ts[i])|0))),rit:n(s.rit),rs:n(s.rs),ep:Math.max(0,Math.min(1e6,n(s.ep)|0)),
  bs:(Array.isArray(s.bs)?s.bs:[]).slice(0,4).filter(b=>b&&typeof b==='object').map(b=>({i:Math.max(0,Math.min(3,n(b.i)|0)),h:n(b.h),m:n(b.m),x:n(b.x),y:n(b.y),tg:String(b.tg||'').slice(0,60),n:Math.max(1,Math.min(4,n(b.n)|0)),
   ao:(Array.isArray(b.ao)?b.ao:[]).slice(0,10).filter(a=>a&&typeof a==='object').map(a=>({i:String(a.i||'').slice(0,30),x:n(a.x),y:n(a.y),t:n(a.t)}))})),
  kl:(Array.isArray(s.kl)?s.kl:[]).slice(0,8).filter(k=>k&&typeof k==='object').map(k=>({i:Math.max(0,Math.min(3,n(k.i)|0)),n:Math.max(1,Math.min(4,n(k.n)|0)),k:n(k.k),df:Math.max(0,Math.min(2,n(k.df)|0))}))}}
const raState=()=>RA.lead&&RA.init?raOut():raRemote;
/* (e) raid-parallellen till draken: samma grace + delat fjärrstate. En ny
   raidledare utan raRemote började med tom bs (bossarna försvann tills
   facklorna tändes igen). Wipe/tom arena/allt-klart nollställer fortfarande,
   via raLead som förut — varje sådan nollställning höjer ep. */
const RA_GRACE=10000,RA_GRACE_ALONE=2000,RA_GRACE_MAX=60000;
const raValid=s=>!!s&&typeof s==='object'&&Array.isArray(s.ts);
const raTsSum=s=>s.ts.reduce((a,v)=>a+(v||0),0);
const raHpTot=s=>(s.bs||[]).reduce((a,b)=>a+(b.h||0),0);
const raBetter=(a,b)=>{if(!raValid(a))return false;if(!raValid(b))return true;if((a.ep||0)!==(b.ep||0))return(a.ep||0)>(b.ep||0);if((a.kl||[]).length!==(b.kl||[]).length)return(a.kl||[]).length>(b.kl||[]).length;if(raTsSum(a)!==raTsSum(b))return raTsSum(a)>raTsSum(b);return raHpTot(a)<raHpTot(b)};
function raNoteSeen(s){if(raValid(s)){raSeenRemote=1;raMaxEpSeen=Math.max(raMaxEpSeen,s.ep||0)}}
function raBestRemote(lid){let best=null;
 const consider=s=>{raNoteSeen(s);if(raBetter(s,best))best=s};
 const lq=[...peers.values()].find(q=>q.id===lid);if(lq&&lq.ra)consider(lq.ra);
 consider(raRemote);
 for(const q of peers.values())if(q.z==='raid'&&q.id!==lid&&q.ra)consider(q.ra);
 return best}
function raAdoptRemote(s){Object.assign(RA,{df:s.df,ts:s.ts.slice(),rit:s.rit,kl:s.kl.slice(),init:1,ep:s.ep||0,graceUntil:0,graceStart:0,bs:s.bs.map(b=>({i:b.i,n:b.n,hp:b.h,mhp:b.m,x:b.x,y:b.y,tg:b.tg,aocd:3,ao:[],aid:0}))});raNoteSeen(s)}
function raSummon(ps){const list=[0,1,2,3].filter(i=>RA.ts[i]===1),n=list.length,M=raMul(n),df=DIFF[RA.df];
 for(const i of list){const rb=RB[i],t=Z.rtorch[i],mhp=Math.round(6000*3.6*rb.hp /* fast liv, ingen skalning efter antal spelare */*df.hp*M.hp);RA.ts[i]=2;
  RA.bs.push({i,n,hp:mhp,mhp,x:t.x+(20.5*T-t.x)*.35,y:t.y+(20.5*T-t.y)*.35,tg:'',aocd:3,ao:[],aid:0})}}
function raLead(dt,ps){const alive=ps.filter(p=>!p.dead);
 if(RA.rit>0){RA.rit-=dt;if(RA.rit<=0){RA.rit=0;raSummon(ps)}}
 // wipe: hela gruppen död
 if(RA.bs.length&&ps.length&&ps.every(p=>p.dead)){RA.wipeT=(RA.wipeT||0)+dt;if(RA.wipeT>1.5){RA.wipeT=0;RA.ep=(RA.ep||0)+1;for(const b of RA.bs)RA.ts[b.i]=0;RA.bs=[];RA.emp=0}}else RA.wipeT=0;
 if(RA.bs.length){const inA=alive.filter(p=>Math.hypot(p.x-20.5*T,p.y-20.5*T)<15*T);RA.emp=inA.length?0:RA.emp+dt;if(RA.emp>10){RA.ep=(RA.ep||0)+1;for(const b of RA.bs)RA.ts[b.i]=0;RA.bs=[];RA.emp=0}}
 // allt klart → återställ efter en stund
 if(RA.ts.every(v=>v===3)){RA.rs+=dt;if(RA.rs>120){RA.ep=(RA.ep||0)+1;RA.ts=[0,0,0,0];RA.rs=0}}else RA.rs=0;
 for(const b of RA.bs){const rb=RB[b.i];let best=null,bd=900;for(const p of alive){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<bd){bd=d;best=p}}
  {const tk=alive.find(q=>q.ro==='tank'&&Math.hypot(q.x-b.x,q.y-b.y)<900);if(tk){best=tk;bd=Math.hypot(tk.x-b.x,tk.y-b.y)}else if(typeof RTH!=='undefined'&&RTH[b.i]){let mx=0,mi=null;for(const p of alive){const v=RTH[b.i][p.id]||0;if(v>mx){mx=v;mi=p}}if(mi){best=mi;bd=Math.hypot(mi.x-b.x,mi.y-b.y)}}} /* Robin 04:33: raidbossen går på tanken (spelare eller bot) i stället för närmaste */
  if(b.tauT&&b.tauT>Date.now()){const tb=alive.find(q=>q.id===b.tau);if(tb){best=tb;bd=Math.hypot(tb.x-b.x,tb.y-b.y)}} /* hån: bossen går på tankbotten */
  b.tg=best?best.id:'';
  const enr=b.hp<b.mhp*.3,ph2=b.i===3&&b.hp<b.mhp*.6;
  if(best&&bd>85){const sp=(enr?100:70)*dt,nx=b.x+(best.x-b.x)/bd*sp,ny=b.y+(best.y-b.y)/bd*sp;let push=1;for(const o of RA.bs)if(o!==b&&Math.hypot(o.x-nx,o.y-ny)<80)push=0;if(push&&!blocked(nx,ny,30)){b.x=nx;b.y=ny}}
  b.aocd-=dt;if(b.aocd<=0){b.aocd=enr?3.5:ph2?4.5:rb.aoe;for(const p of alive.slice(0,6))b.ao.push({i:b.i+'-'+(++b.aid)+'-'+String(myLab).slice(-3),x:Math.round(p.x),y:Math.round(p.y),t:1.6})}
  for(const a of b.ao)a.t=Math.round((a.t-dt)*100)/100;b.ao=b.ao.filter(a=>a.t>-.3)}
 for(const b of RA.bs)if(b.hp<=0){RA.ts[b.i]=3;RA.kl.push({i:b.i,n:b.n,k:Date.now()+b.i,df:RA.df});if(RA.kl.length>8)RA.kl.shift()}
 RA.bs=RA.bs.filter(b=>b.hp>0)}
function raLight(i){if(!Z||Z.z!=='raid')return;const s=raState();if(s&&s.ts[i]!==0){msg(s.ts[i]===3?RB[i].n+' är redan besegrad · den kommer inte tillbaka förrän raiden återställs':RB[i].n+' är redan framkallad');return}
 if(RA.lead){RA.ts[i]=1;RA.rit=6}else if(room)room.emit('ral',{i}).catch(()=>{});msg('Facklan för '+RB[i].n+' tänds · ritualen börjar');snd('coin')}
function raHit(d,m){if(!m||m.ri==null)return;m.hit=.12;const b=RA.lead?RA.bs.find(x=>x.i===m.ri):null;if(RA.lead){if(b)b.hp-=d/raMul(b.n).arm}else if(room){room.emit('rad',{i:m.ri,d:Math.round(d)}).catch(()=>{});m.hp-=d/raMul(m.n||1).arm}}
function raTick(){if(!raOn&&room&&room.on){raOn=1;try{
 room.on('ral',m=>{if(!RA.lead||!Z||Z.z!=='raid'||m.sameTab||!riOk(m.data&&m.data.ri))return;const i=num(m.data&&m.data.i)|0;if(i>=0&&i<4&&RA.ts[i]===0){RA.ts[i]=1;RA.rit=6}},()=>{});
 room.on('rad',m=>{if(!RA.lead||!Z||Z.z!=='raid'||m.sameTab||!riOk(m.data&&m.data.ri))return;const i=num(m.data&&m.data.i)|0,d=Math.max(0,Math.min(5e6,num(m.data&&m.data.d)));const b=RA.bs.find(x=>x.i===i);if(b){b.hp-=d/raMul(b.n).arm;const mm=RAM[i];if(mm)mm.hit=.12}},()=>{})}catch(e){}}}
function raReward(k){const i=k.i,n=k.n,df=k.df,rb=RB[i];cntAdd('rboss');const ilv=Math.max(26,hero.lvl)+DIFF[df].ilv+6*(n-1);
 msg(rb.n+' har fallit!'+(n>1?' ('+n+' bossar samtidigt · starkare loot)':''));bossFx(RAM[i]?RAM[i].x:P.x,RAM[i]?RAM[i].y:P.y,true);
 const orbs=((i===3?2:1)+df)*n*n;gainMat('orb',orbs);bpXp(40*n);pop(P.x,P.y-90,'+'+orbs+' legendarisk'+(orbs>1?'a orber':' orb'),'#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});
 const boost=Math.min(.99,.35+df*.1+.15*(n-1)),drops=[];for(let j=0;j<n;j++)drops.push(mkItem(ilv,boost,hero.cls,undefined,true));drops.push(raidSetDrop('r',ilv));if(Math.random()<[.1,.2,.35][df])drops.push(raidSetDrop('l',ilv));
 if(i===3){hero.raids++;cntAdd('raids');if(df===1)cntAdd('raidH');if(df===2)cntAdd('raidM');const gd=250*(1+df)*n;hero.gold+=gd;pop(P.x,P.y-60,'+'+gd+' guld','#f2d04a');drops.push(raidSetDrop('r',ilv));
  if(Math.random()<.3*n)drops.push(mkPet(['drake','spokkatt','kraka'][Math.random()*3|0]));if(Math.random()<(.25+df*.1)*n){drops.push(mkImmortal());setTimeout(()=>msg('Odödlighetens mantel föll!'),2700)}storyProg('raid')}
 const bx=RAM[i]?RAM[i].x:P.x,by=RAM[i]?RAM[i].y:P.y;for(const it of drops){const a=Math.random()*6.28;loot.push({x:bx+Math.cos(a)*50,y:by+40+Math.sin(a)*30,k:'sak',it})}dirty=1;save()}
raidUpdate=function(dt,now){if(!Z.rtorch)return;raTick();BM.dead=1;BM.mhp=1;
 const ps=raPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0],lead=lid===myLab;
 if(lead&&!RA.lead){RA.lead=true;RA.graceUntil=0;RA.graceStart=0;const rs=raBestRemote(lid);
  if(rs&&(!RA.init||raBetter(rs,{df:RA.df,ts:RA.ts.slice(),rit:RA.rit,kl:RA.kl.slice(),bs:RA.bs.map(b=>({h:b.hp,m:b.mhp})),ep:RA.ep||0})))raAdoptRemote(rs)}
 if(lead&&!RA.init){const rs=raBestRemote(lid);
  if(rs)raAdoptRemote(rs);
  else{if(!RA.graceUntil){RA.graceStart=now;RA.graceUntil=now+(ps.length<=1?RA_GRACE_ALONE:RA_GRACE)}
   if(now>=RA.graceUntil&&(!raSeenRemote||now>=RA.graceStart+RA_GRACE_MAX)){RA.ep=raMaxEpSeen||0;RA.init=1;RA.graceUntil=0;RA.graceStart=0}}}
 if(!lead){if(RA.lead&&RA.init)raRemote=raOut();RA.lead=false;RA.graceUntil=0;RA.graceStart=0;const rs=raBestRemote(lid);if(rs)raRemote=rs}
 if(RA.lead&&RA.init)raLead(dt,ps);
 const s=raState();if(!s)return;
 // klientbossar
 const live=new Set();let cin=0;for(const b of s.bs){live.add(b.i);let m=RAM[b.i];if(!m){m=RAM[b.i]={x:b.x,y:b.y,r:46,boss:1,raidb:1,ri:b.i,st:b.i,t:RB[b.i].t,hp:b.h,mhp:b.m,lv:30,db:{},hit:0,lunge:0,ph:0,el:0,dead:0,n:b.n};if(!cin&&RA._ready){cin=1;const nn=s.bs.map(x=>RB[x.i].n),ln=s.bs.length>1?'Ni kallade på oss alla. Dumt.':BOSSL[b.i];startCin(nn.join(' & '),ln,b.x,b.y,2.5)}}
  m.dead=0;m.n=b.n;m.mhp=b.m;if(RA.lead||m.hp>b.h||Math.abs(m.hp-b.h)>b.m*.02)m.hp=b.h;m.tg=b.tg;
  if(RA.lead){m.x=b.x;m.y=b.y}else{m.x+=(b.x-m.x)*Math.min(1,dt*8);m.y+=(b.y-m.y)*Math.min(1,dt*8)}m.hit-=dt;m.lunge-=dt;
  const rb=RB[b.i],M=raMul(b.n),dmul=DIFF[s.df].dmg*rb.dmg*M.dmg,enr=b.h<b.m*.3;
  if(P.dead<=0){raMeleeCd[b.i]=(raMeleeCd[b.i]||0)-dt;if(b.tg===myLab&&Math.hypot(m.x-P.x,m.y-P.y)<105&&losClear(m.x,m.y,P.x,P.y)&&raMeleeCd[b.i]<=0){raMeleeCd[b.i]=b.i<=2&&enr?1.6/1.4:1.6;m.lunge=.25;fxAdd({k:'arc',x:m.x,y:m.y,a:Math.atan2(P.y-m.y,P.x-m.x),r:110,t:.25,m:.25,boss:1});(b.i<=2?gvHurt:hurtP)((b.i===2?(myRole()==='tank'?90+Math.random()*50:150+Math.random()*70):b.i===0?(myRole()==='tank'?70+Math.random()*50:120+Math.random()*69):b.i===1?(myRole()==='tank'?80+Math.random()*50:130+Math.random()*70):70*(enr?1.4:1))*dmul*(typeof hkMul==='function'?hkMul(b):1))}}
  for(const a of b.ao)if(!raAoe.has(a.i))raAoe.set(a.i,{x:a.x,y:a.y,at:now+Math.max(0,a.t)*1000,done:0,deb:rb.deb,dm:dmul,c:RTC[b.i],bi:b.i,bz:String(a.i).includes('-bz')?1:0});
  if(rb.adds&&P.dead<=0){raAddT-=dt;if(raAddT<=0){raAddT=12;for(let j=0;j<2;j++){const a=Math.random()*6.28,mm=mkMobFrom(2,30,P.x+Math.cos(a)*220,P.y+Math.sin(a)*220,{local:1});mm.mhp*=DIFF[s.df].hp*b.n;mm.hp=mm.mhp;mobs.push(mm)}msg('Skuggor dyker upp!')}}}
 {let wiped=0;for(const k in RAM)if(!live.has(+k)){if(s.ts[+k]===0)wiped=1;RAM[k].dead=1;delete RAM[k]}if(wiped){msg('Gruppen föll · bossarna försvinner och facklorna slocknar');raAoe.clear()}}
 for(const [i,a] of raAoe){if(!a.done&&now>=a.at){a.done=1;fxAdd({k:'boom',x:a.x,y:a.y,r:80,t:.45,m:.45,c:a.deb?'frost':''});if(typeof raAoeHit==='function'&&raAoeHit(a,i)){}else if(P.dead<=0&&Math.hypot(P.x-a.x,P.y-a.y)<78&&losClear(a.x,a.y,P.x,P.y)){(a.bi===0?gvHurt((220+Math.random()*100)*a.dm):hurtP(85*a.dm));if(a.deb)applyPDeb(a.deb)}}if(now-a.at>3000)raAoe.delete(i)}
 // belöningar
 for(const k of s.kl){const key=k.i+':'+k.k;if(raSeenK.has(key))continue;raSeenK.add(key);if(RA._ready)raReward(k)}RA._ready=1;
 // ritual: kort filmsekvens när bossarna kommer
 if(s.rit>0&&!RA._ritMsg){RA._ritMsg=1;msg('Ritualen börjar · fler facklor kan tändas i '+Math.ceil(s.rit)+' s')}if(!(s.rit>0))RA._ritMsg=0};
{const _tgRA=targets;targets=function(){if(Z&&Z.z==='raid'){const a=Object.values(RAM).filter(m=>!m.dead);return a.length?[...a,...mobs]:mobs}return _tgRA()}}
{const _hbRA=hitBoss;hitBoss=function(d,m){if(Z&&Z.z==='raid'){raHit(d,m);return}return _hbRA(d,m)}}
{const _trRA=travel;travel=function(to,o){const r=_trRA(to,o);if(to==='raid'){raRemote=null;RA.init=0;RA.lead=false;RA.bs=[];RA.ts=[0,0,0,0];RA.rit=0;RA._ready=0;raSeenK.clear();raAoe.clear();for(const k in RAM)delete RAM[k];RA.graceUntil=0;RA.graceStart=0;RA.ep=0;raSeenRemote=0;raMaxEpSeen=0}return r}}
{const _a10RA=act10;act10=function(){const r=_a10RA();if(r)return r;if(Z&&Z.z==='raid'&&Z.rtorch){const s=raState();for(const t of Z.rtorch)if(Math.hypot(t.x-P.x,t.y-P.y)<80){const st=s?s.ts[t.i]:0;if(st===0)return{k:'v10',l:'Tänd facklan · '+RB[t.i].n,f:()=>raLight(t.i)}}}return null}}
addEventListener('pointerdown',e=>{if(!hero||!Z||Z.z!=='raid'||!Z.rtorch||e.target!==cv||P.dead>0)return;if(e.pointerType==='mouse'&&e.button!==0)return;const w=gmWorld(e.clientX,e.clientY);
 for(const t of Z.rtorch)if(Math.hypot(w.x-t.x,w.y-(t.y-30))<42){if(Math.hypot(P.x-t.x,P.y-t.y)<190){e.preventDefault();e.stopImmediatePropagation();raLight(t.i)}return}},true);
/* ---------- ritning ---------- */
function drawRTorch(t,tm,st,rit){const c=RTC[t.i];g.save();g.translate(t.x,t.y);
 g.strokeStyle=st===0?'rgba(200,180,150,.25)':c;g.globalAlpha=st===3?.35:1;g.lineWidth=2;g.beginPath();g.ellipse(0,2,34,15,0,0,7);g.stroke();
 for(let k=0;k<6;k++){const a=k/6*6.28+tm*(st===1?2:.3);g.fillStyle=st===0?'rgba(200,180,150,.3)':c;g.fillRect(Math.cos(a)*34-2,2+Math.sin(a)*15-2,4,4)}g.globalAlpha=1;
 g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,2,12,5,0,0,7);g.fill();g.fillStyle='#2e2018';g.fillRect(-4,-44,8,46);g.fillStyle='#5a4028';g.beginPath();g.moveTo(-14,-50);g.lineTo(14,-50);g.lineTo(9,-40);g.lineTo(-9,-40);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=1.5;g.stroke();
 g.translate(0,-50);
 if(st===1||st===2){const f=Math.sin(tm*18+t.x)*2,big=st===2?1.5:1.1;g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(0,-10,2,0,-10,46*big);gr.addColorStop(0,c+'aa');gr.addColorStop(1,c+'00');g.fillStyle=gr;g.beginPath();g.arc(0,-10,46*big,0,7);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(-10*big,0);g.quadraticCurveTo(0,-34*big-f*2,10*big,0);g.fill();g.fillStyle='#fff6d0';g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(0,-18*big-f,5,0);g.fill();g.globalCompositeOperation='source-over'}
 else if(st===3){g.fillStyle='rgba(140,140,150,.5)';for(let k=0;k<3;k++){const p=(tm*.4+k/3)%1;g.globalAlpha=1-p;g.beginPath();g.arc(Math.sin(tm+k)*4,-p*40,4+p*6,0,7);g.fill()}g.globalAlpha=1}
 else{g.fillStyle='#1a1210';g.beginPath();g.ellipse(0,0,9,3,0,0,7);g.fill()}
 g.restore()}
{const _flRA=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flRA(x0,x1,y0,y1,tm);try{if(Z&&Z.z==='raid'&&Z.rtorch){const s=raState();if(s&&s.rit>0){const cx=20.5*T,cy=20.5*T;g.save();g.globalCompositeOperation='lighter';for(const t of Z.rtorch)if(s.ts[t.i]===1){g.strokeStyle=RTC[t.i];g.lineWidth=3+Math.sin(tm*10)*1.5;g.globalAlpha=.7;g.beginPath();g.moveTo(t.x,t.y);g.lineTo(cx,cy);g.stroke()}
  g.globalAlpha=.6;g.strokeStyle='#c45cff';g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,90+Math.sin(tm*4)*8,44,0,0,7);g.stroke();g.restore()}
  for(const [,a] of raAoe){if(a.done||a.bz)continue;const p=Math.max(0,Math.min(1,1-(a.at-performance.now())/1600));g.fillStyle='rgba(255,40,40,'+(.1+.25*p)+')';g.strokeStyle=a.c||'#ff4040';g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78,46,0,0,7);g.fill();g.stroke()}}}catch(e){}}}
function raEnts(ents,tm){if(Z.z!=='raid'||!Z.rtorch)return;const s=raState();for(const t of Z.rtorch)ents.push({y:t.y,d:()=>drawRTorch(t,tm,s?s.ts[t.i]:0)});for(const m of Object.values(RAM))if(!m.dead)ents.push({y:m.y,d:()=>drawMob(m,tm)})}
function raOverlay(){if(!Z||Z.z!=='raid'||!Z.rtorch)return;const s=raState();g.save();g.translate(-camX,-camY);
 for(const t of Z.rtorch){const st=s?s.ts[t.i]:0;tag(t.x,t.y-112,(t.i+1)+'. '+RB[t.i].n,st===3?'#8a8a8a':RTC[t.i],null,'800 13px Cinzel,serif');if(st===0&&Math.hypot(t.x-P.x,t.y-P.y)<220)tag(t.x,t.y-96,'Tänd facklan för att kalla fram','#cfc3a8')}
 for(const m of Object.values(RAM))if(!m.dead){const w=110,f=Math.max(0,m.hp/m.mhp),y=m.y-m.r*2-30;g.fillStyle='#000c';g.fillRect(m.x-w/2-2,y-2,w+4,9);g.fillStyle=RTC[m.ri];g.fillRect(m.x-w/2,y,w*f,5);tag(m.x,y-6,RB[m.ri].n+(m.n>1?' · ×'+m.n:''),RTC[m.ri])}
 g.restore();
 if(!s)return;const mob=!document.body.classList.contains('pc');let y=mob?62:26;g.font='800 '+(mob?10:12)+'px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';
 if(s.rit>0){const t2='Ritualen · '+Math.ceil(s.rit)+' s · tänd fler facklor för att kalla fram fler bossar samtidigt';g.strokeText(t2,W/2,y+10);g.fillStyle='#e7a6ff';g.fillText(t2,W/2,y+10);y+=24}
 for(const b of s.bs){const w=mob?Math.min(W*.22,180):Math.min(W*.3,280),x=(W-w)/2,f=Math.max(0,(RAM[b.i]?RAM[b.i].hp:b.h)/b.m);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.fill();g.fillStyle=RTC[b.i];g.fillRect(x,y,w*f,7);
  const t2=RB[b.i].n+' · '+DIFF[s.df].n+' · '+Math.ceil(f*100)+' %'+(b.n>1?' · '+b.n+' samtidigt':'');g.strokeText(t2,W/2,y+(mob?18:22));g.fillStyle='#ffd9a0';g.fillText(t2,W/2,y+(mob?18:22));y+=mob?26:34}
 if(s.ts.every(v=>v===3)){const t2='Alla bossar är fällda · raiden återställs om '+Math.max(0,Math.ceil(120-(s.rs||0)))+' s';g.strokeText(t2,W/2,y+10);g.fillStyle='#ffd9a0';g.fillText(t2,W/2,y+10)}}
{const _wRA=drawWeather;drawWeather=function(){_wRA();try{raOverlay()}catch(e){}}}
PANELS.raidd=T2=>{T2.textContent='Raidens väktare';const s=raState()||{df:0,ts:[0,0,0,0]};
 pnlB.append(Pp('Varje fackla i salen kallar fram en boss. Börja från första facklan till vänster. Tänd en fackla genom att gå fram till den och trycka Space eller knappen, eller klicka på den. När en fackla tänds börjar en ritual på 6 sekunder. Tänds fler facklor under ritualen kommer alla de bossarna samtidigt.',''));
 pnlB.append(H3('Flera bossar samtidigt'),el('div',{className:'list'},...[1,2,3,4].map(n=>{const M=raMul(n);return LI(n+(n>1?' bossar':' boss'),n===1?'Normal styrka':'×'+M.hp.toLocaleString('sv')+' liv · '+Math.round((M.arm-1)*100)+' % mer rustning · slår ×'+M.dmg+' hårdare · '+n*n+'× orber och '+n+' föremål var','#ffd9a0')})));
 pnlB.append(H3('Bossarna'),el('div',{className:'list'},...RB.map((b,i)=>LI((i+1)+'. '+b.n,['Fackla ej tänd','Ritual pågår','I strid','Besegrad'][s.ts[i]],RTC[i]))),Pp('En besegrad boss kommer inte tillbaka förrän alla fyra är fällda och raiden har återställts (2 minuter).','small','margin-top:6px'));
 const busy=s.ts.some(v=>v!==0);pnlB.append(H3('Svårighetsgrad'),Pp(RA.lead?'Du leder raiden. Svårighetsgraden kan bytas när inga facklor är tända.':'Bara raidens ledare kan byta svårighetsgrad.'),el('div',{className:'row'},...DIFF.map((d,i)=>Bt(d.n+(i?' · ×'+d.hp+' liv':''),()=>{if(!RA.lead||RA.ts.some(v=>v!==0))return;RA.df=i;msg('Svårighetsgrad: '+d.n);renderPnl()},i===s.df?'gold':'',!RA.lead||busy))))};

/* admin: teleportera var som helst via kartan */
{const _ztA=zoneTp;zoneTp=function(px,py){if(!isAdmin())return _ztA(px,py);if(P.dead>0)return;const s=openSpot(Z,px,py)||(!blocked(px,py,P.r)?{x:px,y:py}:null);if(!s){msg('Där går det inte att stå');return}closePnl();fxAdd({k:'puff',x:P.x,y:P.y,c:'#4ad0ff',t:.6,m:.6});P.x=s.x;P.y=s.y;P.px=P.x;P.py=P.y;MM=null;fxAdd({k:'ring',x:P.x,y:P.y,r:70,c:'#4ad0ff',t:.6,m:.6});snd('coin')}}
{const _wtA=worldTp;worldTp=function(z){if(!isAdmin())return _wtA(z);if(z===Z.z){msg('Du är redan här · klicka på zonkartan för att flytta dig inom zonen');return}closePnl();if(z==='dung1'){P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};travel('dung1',{keepDm:1})}else travel(z);msg('Admin: teleporterade till '+ZN[z])}}
{const _mapA=PANELS.map;PANELS.map=T2=>{_mapA(T2);try{if(mapTab==='zon'&&Z.exits){const c=pnlB.querySelector('canvas'),x=c&&c.getContext('2d');if(x&&c.width===640){const k=640/Z.N;for(const e of Z.exits){const g2=wGate(Z,e.d),px=(e.d==='w'?3:e.d==='e'?Z.N-3:g2.x+.5)*k,py=(e.d==='n'?3:e.d==='s'?Z.N-3:g2.y+.5)*k,t=(e.d==='n'?'↑ ':e.d==='s'?'↓ ':e.d==='w'?'← ':'→ ')+ZN[e.to];x.font='800 16px Cinzel,serif';x.textAlign=e.d==='w'?'left':e.d==='e'?'right':'center';x.lineWidth=5;x.strokeStyle='#000';x.strokeText(t,px,py+(e.d==='n'?14:e.d==='s'?-6:5));x.fillStyle=PCOL[e.to]||'#fff';x.fillText(t,px,py+(e.d==='n'?14:e.d==='s'?-6:5))}}}}catch(e){}if(isAdmin()&&mapTab!=='wp'){pnlB.append(el('div',{className:'row'},Bt('🏝️ GM Island',()=>{closePnl();travel('gmo')},'gold')));pnlB.append(Pp(mapTab==='zon'?'Admin: klicka var som helst på kartan för att teleportera dit direkt.':'Admin: klicka på vilken zon som helst för att resa dit direkt, utan waypoints eller nivåkrav.','small','text-align:center;color:#4ad0ff'))}}}
/* =================== sammanhängande värld: gå över zonkanten =================== */
const WGR={stad:{s:'aska'},aska:{n:'stad',w:'frost',e:'helv'},frost:{e:'aska',n:'vulkan'},helv:{w:'aska',n:'trask'},trask:{s:'helv',n:'oken'},oken:{s:'trask',w:'sjunken'},sjunken:{e:'oken',w:'himmel'},himmel:{e:'sjunken',s:'vulkan',w:'egypt'},vulkan:{n:'himmel',s:'frost',w:'borg'},borg:{e:'vulkan',n:'egypt'},egypt:{e:'himmel',s:'borg'}};
const WOPP={n:'s',s:'n',e:'w',w:'e'},WGW=3;// grindens halva bredd i rutor
const WOUT=new Set(Object.keys(WGR).filter(z=>z!=='stad'));
function wGate(Zn,d){const N=Zn.N;let c=Zn.z==='stad'?23:Math.floor(N/2);
 /* Egypten 420: grinden sitter mitt i segmentet mot grannen (nedre/östra halvan) */
 if(Zn.z==='egypt'&&(d==='e'||d==='s'))c=315;
 return d==='n'||d==='s'?{x:c,y:d==='n'?0:N-1}:{x:d==='w'?0:N-1,y:c}}
/* ---------- delat kantband: samma terräng på båda sidor om en delad kant ---------- */
// Båda zonerna räknar fram samma band från det sorterade zonparet — ingen zon behöver
// läsa grannens karta vid generering. Vatten möter vatten, land möter land, inga murar
// precis vid övergången. Vatten bara där ingen sida är lava och minst en sida har vatten;
// annars land. Vägen vid mitten hålls som land så den når fram till gränsen. Bandet går
// efter vägarna i wCarveGates, så det skriver även över hörn där murbygget annars hade
// klippt sönder landremsan — och wOpenEdges strandrör sedan bara rutor som fortfarande
// är mur, så bandet överlever dit.
const WBAND=12;
/* fiskeställen som tappat sitt vatten när kantbandet skrevs över (v175) flyttas till närmaste strand — annars hamnar flötet vid fötterna (fishBobber hittar inget vatten inom strålen/fallbacken). Ställen utan strand inom 80 rutor tas bort. */
function fixFishSpots(Zn){const N=Zn.N,M=Zn.M,t=(x,y)=>x<0||y<0||x>=N||y>=N?1:M[y*N+x];
 const shore=(x,y)=>t(x,y)===0&&(t(x+1,y)===3||t(x-1,y)===3||t(x,y+1)===3||t(x,y-1)===3);
 const seen=new Set();
 for(const f of Zn.fish){const tx=Math.floor(f.x/T),ty=Math.floor(f.y/T);
  if(shore(tx,ty)){seen.add(ty*N+tx);continue}
  let found=null;const q=[[tx,ty,0]],vis=new Set([ty*N+tx]);
  for(let h=0;h<q.length&&!found;h++){const [x,y,d]=q[h];if(d>=80)continue;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=ny*N+nx;
    if(nx<1||ny<1||nx>=N-1||ny>=N-1||vis.has(k))continue;vis.add(k);
    if(shore(nx,ny)&&!seen.has(k)){found=[nx,ny];break}q.push([nx,ny,d+1])}}
  if(found&&!seen.has(found[1]*N+found[0])){f.x=(found[0]+.5)*T;f.y=(found[1]+.5)*T;seen.add(found[1]*N+found[0])}
  else f._dry=1}
 Zn.fish=Zn.fish.filter(f=>!f._dry)}
function wEdgeBand(Zn){const z=Zn.z,G=WGR[z];if(!G)return;const N=Zn.N,M=Zn.M;
 const side=(d,k,j)=>d==='n'?[k,j]:d==='s'?[k,N-1-j]:d==='w'?[j,k]:[N-1-j,k];
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=v};
 const c=Math.floor(N/2);
 for(const d of ['n','s','e','w']){const to=G[d];if(!to||to==='stad'||z==='stad'||z==='egypt'||to==='egypt')continue;
  const water=!WLAVA.has(z)&&!WLAVA.has(to)&&(palOf(z).wat||palOf(to).wat);
  let sd=hash([z,to].sort().join('|')+':kantband');
  const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
  let left=0,depth=0;
  for(let k=0;k<N;k++){let w=0;
   if(left>0){left--;depth=Math.max(2,Math.min(8,depth+(rnd()<.5?-1:1)));w=depth}
   else if(water&&rnd()<.012){depth=3+((rnd()*5)|0);left=8+((rnd()*16)|0);w=depth}
   if(Math.abs(k-c)<=5||k<WBAND||k>=N-WBAND)w=0; // vägen + hörnen (där 3 zoner möts) är alltid land
   if(typeof BOAT_EDGE!=='undefined'&&BOAT_EDGE[z+'|'+d]&&Math.abs(k-c)<=2)w=99; // v222 · kanalen fortsätter genom kantbandet (vatten hela bandet)
   for(let j=0;j<WBAND;j++){const [x,y]=side(d,k,j);set(x,y,j<w?3:0)}}}}
function wCarveGates(Zn){const z=Zn.z,G=WGR[z];if(!G)return;const N=Zn.N,M=Zn.M;Zn.exits=[];let sd=hash(z+':kant');const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
 /* v237 · vägen (disk) får inte skriva över kanalen — båtens ben går centrum↔grind längs samma linje som vägen */
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=v},disk=(x0,y0,r)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r){const X=x0+x,Y=y0+y;if(X>0&&Y>0&&X<N-1&&Y<N-1&&!(Zn.canal&&Zn.canal.has(Y*N+X)))M[Y*N+X]=0}};
 const side=(d,k,j)=>d==='n'?[k,j]:d==='s'?[k,N-1-j]:d==='w'?[j,k]:[N-1-j,k];
 for(const d of ['n','s','e','w']){const to=G[d],full=to&&to!=='stad'&&z!=='stad'&&z!=='egypt'&&to!=='egypt';
  if(full){// helt öppen kant mot grannzonen
   for(let k=0;k<N;k++)for(let j=0;j<3;j++){const [x,y]=side(d,k,j);set(x,y,0)}
   for(let k=2;k<N-2;k++){if(rnd()<.06){const [x,y]=side(d,k,4+(rnd()*6|0));disk(x,y,1+(rnd()*2|0))}}
   Zn.exits.push({d,to,c:Math.floor(N/2),full:1})}
  else if(to&&(z==='egypt'||to==='egypt')){// v659 · segmentkant mot Egypten: öppen längs hela grannsegmentet, ingen mur (Robin: mur runt kartorna runt om)
   const lo=z==='egypt'?210:0,hi=z==='egypt'?N:210;let th=2;
   for(let k=0;k<N;k++){th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(5,th));
    if(k>=lo&&k<hi){for(let j=0;j<12;j++){const [x,y]=side(d,k,j);if(M[y*N+x]===1||M[y*N+x]===2)set(x,y,0)}} // öppen landremsa som kantbandet på fulla kanter, vatten/kanal orört
    else for(let j=0;j<th;j++){const [x,y]=side(d,k,j);set(x,y,1)}} // ytterdelen: mur som wOpenEdges gör strand av
   Zn.exits.push({d,to,c:z==='egypt'?315:105,seg:[lo,hi]})}
  else{// mur eller naturlig gräns
   let th=2;for(let k=0;k<N;k++){if(z!=='stad'){th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(5,th))}else th=1;for(let j=0;j<th;j++){const [x,y]=side(d,k,j);set(x,y,1)}}
   if(to){const g=wGate(Zn,d);for(let k=-WGW;k<=WGW;k++)for(let j=0;j<6;j++){const [x,y]=d==='n'||d==='s'?side(d,g.x+k,j):side(d,g.y+k,j);set(x,y,0)}Zn.exits.push({d,to,c:d==='n'||d==='s'?g.x:g.y})}}}
 // vägar från mitten till grannarna
 for(const d in G){if(z==='stad'){const g=wGate(Zn,d);for(let y=48;y<N-1;y++)for(let x=g.x-2;x<=g.x+2;x++)if(M[y*N+x]===1)M[y*N+x]=0;continue}
  const C=Zn.C,g=wGate(Zn,d),ex=d==='w'?3:d==='e'?N-4:g.x,ey=d==='n'?3:d==='s'?N-4:g.y,ns=Math.round(Math.hypot(ex-C,ey-C)*1.3);for(let s2=0;s2<=ns;s2++){const t=s2/ns;disk(Math.round(C+(ex-C)*t+Math.sin(t*7+d.charCodeAt(0))*4*(1-t)),Math.round(C+(ey-C)*t+Math.cos(t*6+d.charCodeAt(0))*4*(1-t)),2)}}
 // delat kantband över gränsen (efter vägarna, före skyltar/minikarta)
 wEdgeBand(Zn);
 fixFishSpots(Zn); // ställen som tappat sitt vatten i bandet flyttas till närmaste strand
 Zn.portals=Zn.portals.filter(p=>!(WOUT.has(p.to)||(z!=='stad'&&p.to==='stad')));
 Zn.labels=Zn.labels||[];for(const e of Zn.exits){const g=wGate(Zn,e.d),off=7,lx=e.d==='w'?off:e.d==='e'?N-1-off:g.x,ly=e.d==='n'?off:e.d==='s'?N-1-off:g.y;Zn.labels.push({x:(lx+.5)*T,y:(ly+.5)*T-30,t:(e.d==='n'?'↑ ':e.d==='s'?'↓ ':e.d==='w'?'← ':'→ ')+ZN[e.to]+(ZLV[e.to]?' · nv '+ZLV[e.to][0]+'–'+ZLV[e.to][1]:'')})}
 try{zeMini(Zn)}catch(e){}}
{const _gzW=genZone;genZone=function(z){const Zn=_gzW(z);try{if(WGR[z])wCarveGates(Zn)}catch(e){repErr&&repErr('wCarveGates '+e.message,z)}try{boatCarve(Zn)}catch(e){repErr&&repErr('boatCarve '+e.message,z)}return Zn}}
let wExitCd=0;
function wEdgeTick(dt){if(!hero||!Z||!Z.exits||P.dead>0||chan||(typeof ZE!=='undefined'&&ZE.on))return;wExitCd-=dt;if(wExitCd>0)return;const N=Z.N,tx=P.x/T,ty=P.y/T;
 for(const e of Z.exits){const along=e.d==='n'||e.d==='s'?tx:ty;if(e.seg){if(along<e.seg[0]||along>=e.seg[1])continue}else if(!e.full&&Math.abs(along-(e.c+.5))>WGW+1)continue;
  const out=e.d==='n'?ty<1.4:e.d==='s'?ty>N-1.4:e.d==='w'?tx<1.4:tx>N-1.4;if(!out)continue;
  const Zt=getZone(e.to),od=WOPP[e.d],gx=(Zt.exits||[]).find(x=>x.d===od);if(!gx)continue;const Nt=Zt.N,inw=4;
  const a2=e.full&&gx.full?along*Nt/N:gx.c+.5+(along-(e.c+.5));
  let x,y;if(od==='n'){x=a2;y=inw}else if(od==='s'){x=a2;y=Nt-1-inw}else if(od==='w'){x=inw;y=a2}else{x=Nt-1-inw;y=a2}
  const s=openSpot(Zt,x*T,y*T)||{x:x*T,y:y*T};wExitCd=1.5;const mounted=P.mounted;travel(e.to,{x:s.x,y:s.y});if(mounted&&!P.mounted)P.mounted=true;
  msg('Du går in i '+ZN[e.to]+(ZLV[e.to]?' · nivå '+ZLV[e.to][0]+'–'+ZLV[e.to][1]:''));return}}
{const _updW=update;update=function(dt,now){_updW(dt,now);try{wEdgeTick(dt)}catch(e){}}}
/* v222 · Färjan: båtens läge är en ren funktion av väggklockan (boatAt i 1-grund.js),
   samma för alla klienter — ingen server-state. BOAT_T kan sättas i test för att styra klockan. */
const BOATS=[{i:0,z:null,x:0,y:0,hd:0,dwell:false},{i:1,z:null,x:0,y:0,hd:0,dwell:false},{i:2,z:null,x:0,y:0,hd:0,dwell:false}];
function boatNow(){return(typeof BOAT_T!=='undefined'&&BOAT_T)?BOAT_T:Date.now()}
function boatTick(dt){if(!hero||!Z)return;
 for(const b of BOATS){const s=boatAt(boatNow(),b.i);b.z=s.z;b.x=s.x;b.y=s.y;b.hd=s.hd;b.dwell=s.dwell}
 if(!P.boat)return;const b=BOATS[P.boat.i];if(!b)return;
 if(b.z!==Z.z){travel(b.z,{x:b.x,y:b.y});return}
 let mx=0,my=0;if(joy){mx=joy.dx/56;my=joy.dy/56}
 if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;if(keys.has('w')||keys.has('arrowup'))my-=1;if(keys.has('s')||keys.has('arrowdown'))my+=1;
 const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
 P.boat.ox=Math.max(-30,Math.min(30,P.boat.ox+mx*60*dt));P.boat.oy=Math.max(-30,Math.min(30,P.boat.oy+my*60*dt));
 P.x=b.x+P.boat.ox;P.y=b.y+P.boat.oy;if(ml>.2){P.face=Math.atan2(my,mx);P.walk+=dt*8}}
function boatNear(){if(!hero||!Z||P.boat)return null;let best=null,bd=1e9;
 for(const b of BOATS){if(b.z!==Z.z)continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}
 return best&&bd<160?best:null}
function boardBoat(){const b=boatNear();if(!b)return;if(P.mounted)toggleMount();
 P.boat={i:b.i,ox:Math.max(-30,Math.min(30,P.x-b.x)),oy:Math.max(-30,Math.min(30,P.y-b.y))};
 addChat('s','System','Du gick ombord på '+BOAT_ROUTES[b.i].n+'.')}
function disembarkBoat(){if(!P.boat)return;const s=(typeof openSpot==='function')?openSpot(Z,P.x,P.y):null;
 if(s){P.x=s.x;P.y=s.y}else{P.x+=40}
 P.boat=null;addChat('s','System','Du gick iland.')}
function boatCarve(Zn){if(!Zn||!Zn.M)return;const N=Zn.N,M=Zn.M;Zn.canal=Zn.canal||new Set();Zn.labels=Zn.labels||[];
 const wet=(x0,x1,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){M[y*N+x]=3;Zn.canal.add(y*N+x)}};
 /* v241 · Kronstad: EN kanal — Dammen rakt söderut, sedan västerut till södra öppningen vid x=36
    (den gamla hamnbassängen vid x=20–26 och kanalen längs kanten är borta: det var dubbelhamnarna, #70) */
 if(Zn.z==='stad'){wet(49,53,62,71);wet(34,53,67,71)}
 /* Glödängarnas mynning mot staden: samma bredd och läge som Kronstads kanal (x 34–38 ↔ 103–107) */
 if(Zn.z==='aska')wet(103,107,0,14);
 /* v241 · rund bassäng vid varje kurva/stopp ute i världen (r≈3,4) — båtarna går i var sin fil och
    innerhörnet i kurvan hamnade annars på land */
 if(Zn.z!=='stad')for(const R of BOAT_ROUTES)for(const l of R.legs){if(l.z!==Zn.z)continue;for(const p of l.pts){if(p[0]<3||p[1]<3||p[0]>N-4||p[1]>N-4)continue;
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(dx*dx+dy*dy<=12){const x=p[0]+dx,y=p[1]+dy;if(x>0&&y>0&&x<N-1&&y<N-1){M[y*N+x]=3;Zn.canal.add(y*N+x)}}}}
 /* v659 · kanalen ska vara vatten hela vägen ut genom kanten: grind- och
    segmentremsorna ovan skriver land över mynningen (borg norr/egypt söder) */
 for(const R of BOAT_ROUTES)for(const l of R.legs){if(l.z!==Zn.z)continue;
  for(const q of [l.pts[0],l.pts[l.pts.length-1]]){ /* mynning genom yttersta raderna */
   if(q[1]>=N-1)wet(q[0]-2,q[0]+2,N-3,N-1);else if(q[1]<=0)wet(q[0]-2,q[0]+2,0,2);
   else if(q[0]>=N-1)wet(N-3,N-1,q[1]-2,q[1]+2);else if(q[0]<=0)wet(0,2,q[1]-2,q[1]+2)}}
 for(const i of Zn.canal)M[i]=3;
 /* v660 · Egyptens arena-ring återställs sist (postGen-karvningar och
    floden får inte öppna luckor i muren; portarna N/Ö/S/V förblir öppna) */
 if(Zn.z==='egypt'&&Zn.egyptArena){const AC=210,AR=34;
  for(let y=AC-AR-2;y<=AC+AR+2;y++)for(let x=AC-AR-2;x<=AC+AR+2;x++){
   const d=Math.hypot(x-AC,y-AC),gate=Math.abs(x-AC)<4||Math.abs(y-AC)<4;
   if(d<AR-1&&M[y*N+x]===3)M[y*N+x]=0;
   else if(d>=AR-1&&d<AR+1.4&&!gate)M[y*N+x]=1}}
 /* bryggor + skyltar bara vid ben med uppehåll (dw>0) — det är stoppen. Idempotent: körs den igen
    (eller har något redan lagt in en bryggskylt) blir det ändå bara en brygga per stopp. */
 Zn.docks=[];Zn.labels=Zn.labels.filter(l=>!(l.t&&l.t.indexOf('Brygga · ')===0));
 for(let bi=0;bi<BOAT_ROUTES.length;bi++){const R=BOAT_ROUTES[bi];
  for(const l of R.legs){if(l.z!==Zn.z||!l.dw)continue;const p=l.pts[0],dx=(p[0]+.5)*T,dy=(p[1]+.5)*T;
   const ex=Zn.docks.find(d=>Math.hypot(d.x-dx,d.y-dy)<24*4);
   if(ex){if(ex.lb.t.indexOf(R.n)<0)ex.lb.t+=' + '+R.n;continue}
   const lb={x:dx,y:dy-40,t:'Brygga · '+R.n};Zn.docks.push({x:dx,y:dy,n:R.n,bi,lb});Zn.labels.push(lb)}}
 boatClearCanal(Zn)}
/* v241 · inget får stå i kanalen: facklor i vattnet tas bort, waypoints/läger/fiskeplatser flyttas till torrt */
function boatClearCanal(Zn){const C=Zn.canal;if(!C||!C.size)return;const N=Zn.N,on=o=>o&&C.has(Math.floor(o.y/T)*N+Math.floor(o.x/T));
 if(Array.isArray(Zn.torches))Zn.torches=Zn.torches.filter(t=>t.ze||!on(t));
 for(const t of ['wps','camps','nodes','chests','decor'])if(Array.isArray(Zn[t]))for(const o of Zn[t])if(on(o)){const s=typeof openSpot==='function'?openSpot(Zn,o.x,o.y):null;if(s&&!on(s)){o.x=s.x;o.y=s.y}}}
/* v241 · kartändringar från molnet (zeApply) får inte måla land över kanalen — då åkte båten på torra rutor */
{const _zeB=zeApply;zeApply=function(Zn,d){_zeB(Zn,d);try{if(Zn&&Zn.canal&&Zn.canal.size){let ch=0;for(const i of Zn.canal)if(Zn.M[i]!==3){Zn.M[i]=3;ch=1}if(ch)zeMini(Zn)}}catch(e){}}}
{const _updB=update;update=function(dt,now){_updB(dt,now);try{boatTick(dt)}catch(e){if(typeof repErr==='function')repErr('boatTick: '+(e&&e.message||e),'boat')}}}
/* nya namn och ny världskarta */
Object.assign(ZN,{aska:'Glödängarna',frost:'Rimdalen',helv:'Brandgapet',trask:'Dimmyren',oken:'Sandhavet',sjunken:'Djupvikens ruiner',himmel:'Molntopparna',vulkan:'Eldfjället',borg:'Isborgen'});
{const col=c=>150+c*250,row=r=>110+r*220;Object.assign(WM,{stad:[col(2),row(1)],aska:[col(2),row(2)],frost:[col(1),row(2)],helv:[col(3),row(2)],trask:[col(3),row(1)],oken:[col(3),row(0)],sjunken:[col(2),row(0)],himmel:[col(1),row(0)],vulkan:[col(1),row(1)],borg:[col(0),row(1)],
 dung1:[785,455],raid:[505,232],bg:[795,232],raid2:[150,170],drake:[270,455]});
 WL.length=0;const seen=new Set();for(const a in WGR)for(const d in WGR[a]){const b=WGR[a][d],k=[a,b].sort().join('|');if(!seen.has(k)){seen.add(k);WL.push([a,b])}}}

/* ---------- ny världskarta: en sammanhängande målad karta ---------- */
const WGP={egypt:[0,0],himmel:[2,1],sjunken:[3,1],oken:[4,1],borg:[1,2],vulkan:[2,2],stad:[3,2],trask:[4,2],frost:[2,3],aska:[3,3],helv:[4,3]},WCS=260,WCOLS=5,WROWS=4;
const WSPAN={egypt:[2,2]};const wmSpan=z=>WSPAN[z]||[1,1];
const WINST={raid:'Ärkedemonens sal',dung1:'Valvets djup',raid2:'Isdrottningens palats',drake:'Nidhöggs näste',bg:'Slagfältet'};
function wmCellAt(px,py){const c=Math.floor(px/WCS),r=Math.floor(py/WCS);for(const z in WGP){const [sc,sr]=wmSpan(z);if(c>=WGP[z][0]&&c<WGP[z][0]+sc&&r>=WGP[z][1]&&r<WGP[z][1]+sr)return z}return null}
function wmToWorld(z,px,py){const [c,r]=WGP[z],[sc,sr]=wmSpan(z),u=(px-c*WCS)/(WCS*sc),v=(py-r*WCS)/(WCS*sr);if(z==='stad'){const s=72/210,o=(1-s)/2;return{x:((u-o)/s)*72*T,y:((v-o)/s)*72*T}}const N=getZone(z).N;return{x:u*N*T,y:v*N*T}}
function wmFromWorld(z,x,y){const [c,r]=WGP[z],[sc,sr]=wmSpan(z);if(z==='stad'){const s=72/210,o=(1-s)/2;return[c*WCS+(o+x/(72*T)*s)*WCS,r*WCS+(o+y/(72*T)*s)*WCS]}const N=getZone(z).N;return[c*WCS+x/(N*T)*WCS*sc,r*WCS+y/(N*T)*WCS*sr]}
// pergamentkarta i WoW-stil: guldgult land, kluddigt hav och brun kust
let WMP=null;
/* v598: cachen är permanent per storlek. Förut gick den ut efter 60 s och nollställdes
   vid stängning (v383), så pergamentet regenererades synkront (1-3 s frysning) vid
   varje öppning och en gång i minuten medan kartan var öppen. En 1040x780-canvas
   (~3 MB) kvar i minnet är billigare än frysningen; mellan-canvasarna släpps av GC. */
function wmParch(Wd,Hd){if(WMP&&WMP.k===Wd+'x'+Hd+'v677')return WMP.c;const mkC=()=>{const c=document.createElement('canvas');c.width=Wd;c.height=Hd;return c};
 const src=mkC();{const x=src.getContext('2d');
 // land
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 for(const z in WGP){const [c,r]=WGP[z],X0=c*WCS,Y0=r*WCS;
  if(z==='stad'){const a=getZone('aska');x.drawImage(a.mm,0,0,a.N,a.N*.35,X0,Y0,WCS,WCS);x.fillStyle='rgba(60,48,36,.55)';x.fillRect(X0,Y0,WCS,WCS);
   const s=72/210*WCS,o=(WCS-s)/2,zs=getZone('stad');x.strokeStyle='#8a6a44';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(X0+o+23.5/72*s,Y0+o+s);x.quadraticCurveTo(X0+WCS*.45,Y0+WCS*.85,X0+WCS/2,Y0+WCS);x.stroke();
   x.save();x.shadowColor='#000';x.shadowBlur=12;x.drawImage(zs.mm,X0+o,Y0+o,s,s);x.restore();x.strokeStyle='#d9a441';x.lineWidth=3;x.strokeRect(X0+o,Y0+o,s,s);continue}
  const zn=getZone(z),[sc2,sr2]=wmSpan(z);x.drawImage(zn.mm,X0,Y0,WCS*sc2,WCS*sr2);
}
 // mjuk övergång mellan sammanhängande zoner: kartorna speglas en bit in i varandra
 for(const z in WGP){if(z==='stad')continue;const [c,r]=WGP[z],za=getZone(z),Na=za.N;for(const d of ['e','s']){const nb=WGR[z]&&WGR[z][d];if(!nb||nb==='stad'||!WGP[nb])continue;const zb=getZone(nb),Nb=zb.N,b=Math.max(4,Math.round(Na*.05)),pa=WCS/Na,pb=WCS/Nb;
  for(let i=0;i<b;i++){x.globalAlpha=.6*Math.pow(1-(i+.5)/b,1.2);
   if(d==='e'){const X=(c+1)*WCS,Y=r*WCS;x.drawImage(zb.mm,i,0,1,Nb,X-(i+1)*pa,Y,pa,WCS);x.drawImage(za.mm,Na-1-i,0,1,Na,X+i*pb,Y,pb,WCS)}
   else{const X=c*WCS,Y=(r+1)*WCS;x.drawImage(zb.mm,0,i,Nb,1,X,Y-(i+1)*pa,WCS,pa);x.drawImage(za.mm,0,Na-1-i,Na,1,X,Y+i*pb,WCS,pb)}}x.globalAlpha=1}}
}
 // landmask med ojämn kust
 const mk=mkC(),m=mk.getContext('2d');m.filter='blur('+Math.round(WCS*.13)+'px)';m.fillStyle='#fff';
 const cellHas=(c,r)=>Object.keys(WGP).some(z=>{const[sc,sr]=wmSpan(z);return c>=WGP[z][0]&&c<WGP[z][0]+sc&&r>=WGP[z][1]&&r<WGP[z][1]+sr});
 for(const z in WGP){const [c,r]=WGP[z],[sc3,sr3]=wmSpan(z);
  /* v677: kanterna anpassade — land dras in från ytterkanter/hav så kartan
     blir mindre fyrkantig med vatten runt; delade kanter förblir sammanhängande */
  const L=cellHas(c-1,r)?-1:34,R=cellHas(c+sc3,r)?1:-34,Tp=cellHas(c,r-1)?-1:34,Bt=cellHas(c,r+sr3)?1:-34;
  m.fillRect(c*WCS+L,r*WCS+Tp,WCS*sc3+R-L,WCS*sr3+Bt-Tp)}m.filter='none';
 const id=m.getImageData(0,0,Wd,Hd),d=id.data,rim=m.createImageData(Wd,Hd),rd=rim.data;
 const nz=(X,Y)=>Math.sin(X*.013+Math.sin(Y*.011)*2.2)*.9+Math.sin(Y*.016+Math.cos(X*.009)*2.6)*.9+Math.sin(X*.05+Y*.031)*.35+Math.sin((X-Y)*.12)*.15;
 for(let Y=0;Y<Hd;Y++)for(let X=0;X<Wd;X++){const k=(Y*Wd+X)*4,ed=Math.min(X,Y,Wd-1-X,Hd-1-Y)/(WCS*.22),a=d[k+3]/255*Math.min(1,ed*ed*(3-2*Math.min(1,ed))+.0),th=.5+nz(X,Y)*.2;const inL=a>th||a>.94,inR=inL||a>th-.07;d[k]=d[k+1]=d[k+2]=255;d[k+3]=inL?255:0;rd[k]=rd[k+1]=rd[k+2]=255;rd[k+3]=inR?255:0}
 m.putImageData(id,0,0);const rk=mkC();rk.getContext('2d').putImageData(rim,0,0);
 // kustband för havets streck
 const band=mkC(),bg=band.getContext('2d');bg.filter='blur('+Math.round(WCS*.16)+'px)';bg.drawImage(mk,0,0);bg.filter='none';
 const o=mkC(),x=o.getContext('2d');
 // vatten runt landet (v677)
 const pg=x.createLinearGradient(0,0,Wd,Hd);pg.addColorStop(0,'#2a6a7e');pg.addColorStop(.5,'#1d5064');pg.addColorStop(1,'#123a4c');x.fillStyle=pg;x.fillRect(0,0,Wd,Hd);
 for(let i=0;i<260;i++){const cx=Math.random()*Wd,cy=Math.random()*Hd,r=14+Math.random()*46;
  x.strokeStyle='rgba(190,230,240,'+(.05+Math.random()*.1)+')';x.lineWidth=1.6;x.beginPath();
  x.arc(cx,cy,r,Math.PI*.15,Math.PI*.55);x.stroke();
  x.beginPath();x.arc(cx+r*.7,cy+5,r*.6,Math.PI*.15,Math.PI*.55);x.stroke()}
 for(let i=0;i<50;i++){const cx=Math.random()*Wd,cy=Math.random()*Hd,r=20+Math.random()*90,gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(10,40,55,'+(.05+Math.random()*.08)+')');gr.addColorStop(1,'rgba(10,40,55,0)');x.fillStyle=gr;x.fillRect(cx-r,cy-r,r*2,r*2)}
 // havets streck nära kusten
 const ht=mkC(),h=ht.getContext('2d');h.strokeStyle='rgba(220,245,250,.55)';h.lineWidth=1.5;for(let Y=3;Y<Hd;Y+=6){h.beginPath();let X=0;while(X<Wd){const L=20+Math.random()*60;h.moveTo(X,Y+Math.random());h.lineTo(X+L,Y+Math.random());X+=L+4+Math.random()*10}h.stroke()}
 h.globalCompositeOperation='destination-in';h.drawImage(band,0,0);h.drawImage(band,0,0);h.globalCompositeOperation='destination-out';h.drawImage(rk,0,0);x.drawImage(ht,0,0);
 // kustlinje: mörk rand och mjuk skugga
 x.save();x.shadowColor='rgba(60,35,10,.7)';x.shadowBlur=14;const rc=mkC(),r2=rc.getContext('2d');r2.drawImage(rk,0,0);r2.globalCompositeOperation='source-in';r2.fillStyle='#5a3a1a';r2.fillRect(0,0,Wd,Hd);x.drawImage(rc,0,0);x.restore();
 // land: zonernas detaljer tonade i guld
 const ld=mkC(),l=ld.getContext('2d');l.filter='blur(2px)';l.drawImage(src,0,0);l.filter='none';l.globalCompositeOperation='color';l.fillStyle='#d8a548';l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='screen';l.fillStyle='rgba(150,105,40,.55)';l.fillRect(0,0,Wd,Hd);l.globalCompositeOperation='soft-light';l.fillStyle='#f0c060';l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='source-over';l.globalAlpha=.42;l.fillStyle='#dcaa4e';l.fillRect(0,0,Wd,Hd);l.globalAlpha=1;const lg=l.createRadialGradient(Wd/2,Hd/2,0,Wd/2,Hd/2,Math.max(Wd,Hd)*.6);lg.addColorStop(0,'rgba(255,225,140,.22)');lg.addColorStop(1,'rgba(160,100,30,.18)');l.fillStyle=lg;l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='destination-in';l.drawImage(mk,0,0);x.drawImage(ld,0,0);
 // ljus kant innanför kusten
 const ie=mkC(),ig=ie.getContext('2d');ig.filter='blur(5px)';ig.drawImage(band,0,0);ig.filter='none';ig.globalCompositeOperation='source-in';ig.fillStyle='rgba(120,70,20,.0)';ig.fillRect(0,0,Wd,Hd);
 WMP={k:Wd+'x'+Hd+'v677',c:o};return o}
function drawWorldMap2(x,Wd,Hd){const tm=performance.now()/1000;
 /* v598: om pergamentgenereringen kastar (canvasminne på iPhone) ska kartan ändå
    synas med zoner/namn ovanpå en enkel bakgrund, inte som en tom ruta. Felet
    rapporteras så det syns i felloggen i stället för att sväljas. */
 try{x.drawImage(wmParch(Wd,Hd),0,0)}catch(e){
  if(typeof repErr==='function')repErr('Världskarta pergament: '+(e&&e.message||e),'karta');
  const pg=x.createLinearGradient(0,0,Wd,Hd);pg.addColorStop(0,'#cdb07a');pg.addColorStop(1,'#b8955c');
  x.fillStyle=pg;x.fillRect(0,0,Wd,Hd)}
 // svag skugga runt hela landet i stället för runt varje zon
 {const v=x.createRadialGradient(Wd/2,Hd/2,Math.min(Wd,Hd)*.3,Wd/2,Hd/2,Math.max(Wd,Hd)*.7);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=v;x.fillRect(0,0,Wd,Hd)}
 // gränser mellan zoner
 x.setLineDash([6,6]);x.strokeStyle='rgba(90,55,20,.45)';x.lineWidth=1.5;for(const z in WGP){const [c,r]=WGP[z];for(const d of ['e','s']){const nb=WGR[z]&&WGR[z][d];const [c2,r2]=d==='e'?[c+1,r]:[c,r+1];const other=Object.keys(WGP).find(k=>WGP[k][0]===c2&&WGP[k][1]===r2);if(!other)continue;if(nb)continue;x.beginPath();if(d==='e'){x.moveTo((c+1)*WCS,r*WCS);x.lineTo((c+1)*WCS,(r+1)*WCS)}else{x.moveTo(c*WCS,(r+1)*WCS);x.lineTo((c+1)*WCS,(r+1)*WCS)}if(!nb){x.setLineDash([]);x.strokeStyle='rgba(20,12,8,.9)';x.lineWidth=6}x.stroke();x.setLineDash([6,6]);x.strokeStyle='rgba(90,55,20,.45)';x.lineWidth=1.5}}x.setLineDash([]);
 // ingångar till instanser
 const icon=(px,py,col,label)=>{x.save();x.translate(px,py);x.fillStyle=col;x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.moveTo(0,-9);x.lineTo(8,0);x.lineTo(0,9);x.lineTo(-8,0);x.closePath();x.fill();x.stroke();x.font='700 12px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText(label,0,-13);x.fillStyle=col;x.fillText(label,0,-13);x.restore()};
 for(const z in WGP){const zn=getZone(z);for(const p of zn.portals)if(WINST[p.to]){const [px,py]=wmFromWorld(z,p.x,p.y);icon(px,py,PCOL[p.to]||'#fff',WINST[p.to])}
  for(const w of zn.wps||[])if(hero.wps.includes(w.id)){const [px,py]=wmFromWorld(z,w.x,w.y);x.fillStyle='#5ab0ff';x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.arc(px,py,4.5,0,7);x.fill();x.stroke()}}
 {const [c,r]=WGP.stad;icon(c*WCS+WCS*.84,r*WCS+WCS*.2,PCOL.bg||'#ff6a6a','Slagfältet')}
 // namn
 for(const z in WGP){const [c,r]=WGP[z],[sc4,sr4]=wmSpan(z),cx=c*WCS+WCS*sc4/2,cy=r*WCS+(z==='stad'?WCS*.17:WCS*sr4/2),col=PCOL[z]||'#e8d8b8',lv=ZLV[z]?'Nivå '+ZLV[z][0]+'–'+ZLV[z][1]:'Huvudstad';
  x.textAlign='center';x.font='800 '+(z==='stad'?20:19)+'px Cinzel,serif';x.lineWidth=6;x.strokeStyle='#000';x.strokeText(ZN[z],cx,cy);x.fillStyle=col;x.fillText(ZN[z],cx,cy);
  x.font='700 12px sans-serif';x.lineWidth=4;x.strokeText(lv,cx,cy+17);x.fillStyle='#f3e6c8';x.fillText(lv,cx,cy+17)}
 // världsbossen
 const wb=worldBoss();if(wb&&WGP[wb.z]){const [c,r]=WGP[wb.z];x.font='800 13px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText('Jättedraken!',c*WCS+WCS/2,r*WCS+WCS/2+38);x.fillStyle='#ff5a3a';x.fillText('Jättedraken!',c*WCS+WCS/2,r*WCS+WCS/2+38)}
 // grupp och du
 const dot=(z,wx,wy,col,rr,label)=>{if(!WGP[z])return;const [px,py]=wmFromWorld(z,wx,wy);x.fillStyle=col;x.strokeStyle='#000';x.lineWidth=2.5;x.beginPath();x.arc(px,py,rr,0,7);x.fill();x.stroke();if(label){x.font='800 12px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText(label,px,py-rr-4);x.fillStyle=col;x.fillText(label,px,py-rr-4)}};
 for(const m of partyPos())if(m.q)dot(m.q.z,m.q.x,m.q.y,'#8fd0ff',6,m.n);
 const here=Z.z.startsWith('hus:')||Z.z==='ghall'||Z.z.startsWith('hem:')?'stad':Z.z;if(WGP[here]){const hx=here===Z.z?P.x:36*T,hy=here===Z.z?P.y:36*T;const [px,py]=wmFromWorld(here,hx,hy);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.arc(px,py,14,0,7);x.stroke();dot(here,hx,hy,'#ffffff',7,'Du')}
 // kompass
 x.save();x.translate(WCS/2,WCS*3.5);x.strokeStyle='#5a3a1a';x.fillStyle='#5a3a1a';x.lineWidth=2;x.beginPath();x.arc(0,0,34,0,7);x.stroke();for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,-40);x.lineTo(6,-7);x.lineTo(-6,-7);x.closePath();x.fill()}x.font='800 15px Cinzel,serif';x.textAlign='center';x.fillText('N',0,-46);x.restore();
 x.save();x.translate(WCS*3.5,WCS/2);x.font='700 italic 22px Cinzel,serif';x.textAlign='center';x.fillStyle='rgba(80,48,18,.75)';x.fillText('Mörkervalv',0,0);x.font='600 13px sans-serif';x.fillText('Nordhavet',0,24);x.restore()}
{const _mapW=PANELS.map;PANELS.map=T2=>{if(mapTab!=='varld')return _mapW(T2);T2.textContent='Karta';pnlB.append(tabs(mapTab,[['zon',ZN[Z.z]||'Zonen'],['varld','Världen'],['wp','Waypoints']],k=>mapTab=k));
 const Wd=WCS*WCOLS,Hd=WCS*WROWS,c=el('canvas',{width:Wd,height:Hd,style:'width:100%;max-width:1040px;max-height:calc(100dvh - 140px);object-fit:contain;display:block;margin:0 auto;border-radius:10px;border:2px solid #6b5230;cursor:pointer'});pnlB.append(c);
 /* v598: rita direkt bara om pergamentet redan finns i cache. Annars platshållare
    + ritning nästa frame, så trycket svarar direkt i stället för att frysa
    skärmen under genereringen (dubbeltryck under frysningen köades och stängde
    panelen igen). Fel i ritningen fångas här så wrapperkedjan (tillbaka-knapp,
    storleksfit, båttimerns omritning var 500:e ms) alltid körs — förut kastade
    ett ritfel genom hela PANELS.map och lämnade flikar + tom ruta utan återförsök. */
 const drawMap=()=>{try{drawWorldMap2(c.getContext('2d'),Wd,Hd)}catch(e){
   if(typeof repErr==='function')repErr('Världskarta ritning: '+(e&&e.message||e),'karta')}};
 if(WMP&&WMP.k===Wd+'x'+Hd+'v677')drawMap();
 else{const x0=c.getContext('2d');x0.fillStyle='#2a1e16';x0.fillRect(0,0,Wd,Hd);
  x0.font='800 30px Cinzel,serif';x0.textAlign='center';x0.fillStyle='#e8d8b8';
  x0.fillText('Ritar kartan …',Wd/2,Hd/2);
  requestAnimationFrame(()=>{if(c.isConnected&&pnlK==='map'&&mapTab==='varld')drawMap()})}
 c.onclick=e=>{const p=cpos(c,e,Wd,Hd),z=wmCellAt(p.x,p.y);if(!z)return;if(typeof isAdmin==='function'&&isAdmin()){const w=wmToWorld(z,p.x,p.y);if(z===Z.z){zoneTp(w.x,w.y);return}const Zt=getZone(z),s=openSpot(Zt,w.x,w.y);closePnl();travel(z,s?{x:s.x,y:s.y}:null);msg('Admin: teleporterade till '+ZN[z]);return}worldTp(z)};
 for(const [k,n] of Object.entries(WINST)){}
 pnlB.append(Pp(isAdmin()?'Admin: klicka var som helst på kartan för att teleportera exakt dit.':'Tryck på en zon för att resa till en upplåst waypoint där. Blå prickar är dina waypoints, romber är ingångar till dungeons och raider.','small','margin-top:6px;text-align:center'));
 if(isAdmin())pnlB.append(el('div',{className:'row'},Bt('🏝️ GM Island',()=>{closePnl();travel('gmo')},'gold')))}}

/* =================== spellbok: 15 förmågor per klass, välj 5 till knapparna =================== */
const HOLY_SHIELD_CD=120,HOLY_SHIELD_RADIUS=140;
function holyShieldGroup(){
 const group=[P],inside=q=>!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=HOLY_SHIELD_RADIUS;
 for(const member of P.party?.mem||[]){
  const q=peers.get(member.p);
  if(member.p!==myLab&&q&&!q.bot&&!q.dummy&&q.z===Z.z&&inside(q)&&!enemyPeer(q)&&!group.includes(q))group.push(q);
 }
 for(const bot of BOTS)if(inside(bot))group.push(bot);
 return group;
}
function castHolyShield(ab){
 if(holyShieldLeft()>0)return false;
 const v=spAbsorbAmt(ab);
 startHolyShieldCd();
 for(const q of holyShieldGroup()){
  if(q===P)spGiveAbsorb(v,ab.n);
  else if(q.bot){
   q.absorb=Math.max(combatAbsorb(q),v);
   q.absT=performance.now()+spShieldSeconds(ab.n)*1000;
  }else spSend(q,{k:'abs',v,name:ab.n});
  fxAdd({k:'ring',x:q.x,y:q.y,r:36,c:'#ffe9a0',t:.5,m:.5});
 }
}
function holyShieldLeft(){return Math.max(0,((hero?.holyShieldUntil||0)-Date.now())/1000)}
function startHolyShieldCd(){
 hero.holyShieldUntil=Date.now()+HOLY_SHIELD_CD*1000;
 dirty=1;
}
function syncHolyShieldCd(){
 if(!hero?.holyShieldUntil)return;
 const left=holyShieldLeft();
 hero.sbar?.forEach((name,i)=>{if(name==='Helig sköld')P.acd[i]=left});
 if(!left)delete hero.holyShieldUntil;
}
const SPN={
 krigare:[
  {n:'Hån',lvl:4,mp:5,cd:8,t:'taunt',e:'phys',g:'shout'},
  {n:'Åskknall',lvl:6,mp:10,cd:6,t:'thunder',r:140,m:1.1,deb:'slow',dd:4,e:'earth',g:'quake'},
  {n:'Storma',lvl:8,mp:8,cd:12,t:'charge',range:360,m:.8,e:'phys',g:'sword'},
  {n:'Sköldslag',lvl:12,mp:10,cd:8,t:'target',range:110,m:2,deb:'stun',dd:1.5,e:'phys',g:'shield'},
  {n:'Exekvera',lvl:15,mp:14,cd:10,t:'execute',range:110,m:3,e:'blood',g:'sword'},
  {n:'Sköldblock',lvl:18,mp:8,cd:20,t:'buff',k:'dr',v:.5,dur:4,e:'phys',g:'shield'},
  {n:'Sista striden',lvl:25,mp:10,cd:90,t:'buff',k:'dr',v:.7,dur:8,heal:.3,e:'blood',g:'drop'},
  {n:'Skräckrop',lvl:30,mp:12,cd:30,t:'ring',r:170,m:.3,deb:'fear',dd:3,e:'shadow',g:'shout'},
  {n:'Hjältemod',lvl:40,mp:15,cd:60,t:'buff',k:'haste',v:1.3,dur:10,e:'blood',g:'shout'}],
 paladin:[
  {n:'Hån',lvl:4,mp:5,cd:8,t:'taunt',e:'holy',g:'shout'},
  {n:'Läkande hand',lvl:6,mp:14,cd:5,t:'allyheal',f:.3,e:'holy',g:'cross'},
  {n:'Konsekrering',lvl:8,mp:14,cd:10,t:'thunder',r:130,m:1,deb:'burn',dd:5,e:'holy',g:'sun'},
  {n:'Helig sköld',lvl:12,mp:16,cd:HOLY_SHIELD_CD,t:'absorb',fixedArea:true,partyShield:true,aim:1,r:HOLY_SHIELD_RADIUS,range:HOLY_SHIELD_RADIUS,v:.9,e:'holy',g:'shield'},
  {n:'Domens slag',lvl:15,mp:12,cd:8,t:'target',range:120,m:3,e:'holy',g:'hammer'},
  {n:'Välsignelse',lvl:18,mp:12,cd:8,t:'hotally',v:1,dur:4,e:'holy',g:'sun'},
  {n:'Försoning',lvl:30,mp:24,cd:20,t:'grpheal',f:.2,e:'holy',g:'cross'},
  {n:'Hämnande vrede',lvl:40,mp:20,cd:90,t:'buff',k:'dmg',v:1.3,dur:12,wings:1,e:'holy',g:'sun'}],
 prast:[
  {n:'Förnyelse',lvl:2,mp:10,cd:3,t:'hotally',v:1,dur:4,e:'holy',g:'sun'},
  {n:'Kraftord: Barriär',lvl:4,mp:14,cd:6,t:'absorb',v:1.4,e:'holy',g:'shield'},
  {n:'Kedjeläkning',lvl:6,mp:18,cd:3,t:'chainheal',f:.28,jumps:3,e:'holy',g:'cross'},
  {n:'Smärta',lvl:8,mp:10,cd:6,t:'dot',range:400,deb:'burn',m:.6,dd:10,e:'shadow',g:'eye'},
  {n:'Bleknande',lvl:12,mp:8,cd:30,t:'buff',k:'dodge',v:1,dur:3,fade:1,e:'shadow',g:'eye'},
  {n:'Psykiskt skrik',lvl:15,mp:14,cd:25,t:'ring',r:160,m:.3,deb:'fear',dd:3,e:'shadow',g:'shout'},
  {n:'Helig nova',lvl:18,mp:18,cd:8,t:'nova',r:150,m:1,f:.12,e:'holy',g:'sun'},
  {n:'Skyddande ande',lvl:30,mp:20,cd:60,t:'buff',k:'dr',v:.6,dur:8,e:'holy',g:'shield'},
  {n:'Hymn',lvl:40,mp:35,cd:60,t:'grpheal',f:.5,e:'holy',g:'cross'}],
 rogue:[
  {n:'Ryggstöt',lvl:1,mp:10,cd:4,t:'target',range:110,m:2.2,e:'phys',g:'dagger'},
  {n:'Dolkkast',lvl:6,mp:8,cd:5,t:'shot',m:1.8,e:'phys',g:'dagger'},
  {n:'Njurstöt',lvl:8,mp:12,cd:15,t:'target',range:110,m:1.5,deb:'stun',dd:3,e:'phys',g:'dagger'},
  {n:'Fläkta knivar',lvl:12,mp:14,cd:8,t:'ring',r:110,m:1.2,deb:'poison',dd:4,e:'poison',g:'whirl'},
  {n:'Garrott',lvl:15,mp:12,cd:10,t:'dot',range:110,deb:'poison',m:.8,dd:8,e:'blood',g:'drop'},
  {n:'Undanflykt',lvl:18,mp:10,cd:40,t:'buff',k:'dodge',v:1,dur:4,e:'shadow',g:'eye'},
  {n:'Blind',lvl:25,mp:12,cd:30,t:'target',range:200,m:.1,deb:'fear',dd:5,e:'shadow',g:'eye'},
  {n:'Vanish',lvl:30,mp:10,cd:120,t:'vanish',e:'shadow',g:'eye'},
  {n:'Smygattack',lvl:35,mp:16,cd:12,t:'target',range:110,m:3,deb:'stun',dd:2,e:'shadow',g:'dagger'},
  {n:'Adrenalin',lvl:40,mp:15,cd:60,t:'buff',k:'haste',v:1.5,dur:8,e:'blood',g:'drop'}],
 dh:[
  {n:'Demonbett',lvl:1,mp:8,cd:4,t:'target',range:110,m:2,e:'fel',g:'dagger'},
  {n:'Immolering',lvl:6,mp:12,cd:10,t:'ring',r:120,m:1,deb:'burn',dd:5,e:'fel',g:'sun'},
  {n:'Fel-rus',lvl:8,mp:10,cd:10,t:'blink',d:200,e:'fel',g:'bolt'},
  {n:'Kaosnova',lvl:12,mp:16,cd:30,t:'ring',r:140,m:.8,deb:'stun',dd:2,e:'fel',g:'quake'},
  {n:'Själsklyvning',lvl:15,mp:14,cd:8,t:'target',range:110,m:3,e:'shadow',g:'sword'},
  {n:'Glaivstorm',lvl:18,mp:16,cd:10,t:'volley',n2:5,spread:.25,k2:'glaiv',m:1,e:'phys',g:'whirl'},
  {n:'Mörker',lvl:25,mp:12,cd:40,t:'buff',k:'dodge',v:1,dur:4,e:'shadow',g:'eye'},
  {n:'Feleld',lvl:30,mp:14,cd:8,t:'dot',range:380,deb:'burn',m:.8,dd:8,e:'fel',g:'sun'},
  {n:'Vredesbrand',lvl:40,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'fel',g:'sun'}],
 jagare:[
  {n:'Arkant skott',lvl:1,mp:8,cd:4,t:'shot',m:2,e:'arcane',g:'bolt'},
  {n:'Mångskott',lvl:6,mp:12,cd:8,t:'volley',n2:5,spread:.18,k2:'pil',m:.9,e:'phys',g:'bolt'},
  {n:'Ormbett',lvl:8,mp:10,cd:8,t:'dot',range:420,deb:'poison',m:.7,dd:8,e:'poison',g:'drop'},
  {n:'Avstånd',lvl:12,mp:8,cd:14,t:'blink',d:200,e:'nature',g:'bolt'},
  {n:'Kallt öga',lvl:15,mp:12,cd:40,t:'buff',k:'crit',v:1,dur:5,e:'phys',g:'eye'},
  {n:'Eldpil',lvl:18,mp:14,cd:9,t:'shot',m:3,deb:'burn',dd:5,e:'fire',g:'sun'},
  {n:'Spikfälla',lvl:25,mp:14,cd:14,t:'ring',r:140,m:.8,deb:'slow',dd:5,e:'earth',g:'quake',aim:1,ground:1,range:300,trap:1},
  {n:'Dödande skott',lvl:35,mp:20,cd:14,t:'shot',m:5,e:'blood',g:'bolt'},
  {n:'Vilddjurets vrede',lvl:40,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'nature',g:'shout'}],
 magiker:[
  {n:'Frostbult',lvl:1,mp:10,cd:3,t:'shot',m:2,deb:'slow',dd:3,e:'frost',g:'bolt'},
  {n:'Arkan explosion',lvl:6,mp:18,cd:1,t:'ring',r:140,m:1.5,e:'arcane',g:'quake'},
  {n:'Flamstråle',lvl:12,mp:16,cd:10,t:'beam',len:320,m:2.5,e:'fire',g:'bolt'},
  {n:'Förvandla',lvl:15,mp:14,cd:25,t:'target',range:380,m:.05,deb:'fear',dd:6,e:'arcane',g:'eye'},
  {n:'Isspjut',lvl:18,mp:16,cd:8,t:'shot',m:3,deb:'freeze',dd:1.5,e:'frost',g:'bolt'},
  {n:'Isblock',lvl:20,mp:20,cd:60,t:'buff',k:'immune',v:1,dur:4,e:'frost',g:'shield'},
  {n:'Manasköld',lvl:30,mp:20,cd:30,t:'absorb',v:1,self:1,e:'arcane',g:'shield'},
  {n:'Meteor',lvl:40,mp:30,cd:30,t:'ring',r:180,m:3,deb:'burn',dd:6,e:'fire',g:'sun'}],
 warlock:[
  {n:'Skuggbult',lvl:1,mp:10,cd:3,t:'shot',m:2.2,e:'shadow',g:'bolt'},
  {n:'Förbannelse',lvl:6,mp:10,cd:8,t:'dot',range:420,deb:'poison',m:.6,dd:10,e:'shadow',g:'eye'},
  {n:'Eldsregn',lvl:8,mp:16,cd:10,t:'ring',r:140,m:1.2,deb:'burn',dd:5,e:'fire',g:'sun'},
  {n:'Dödsspiral',lvl:12,mp:14,cd:20,t:'target',range:380,m:2,deb:'fear',dd:2,heal:.15,e:'shadow',g:'drop'},
  {n:'Livstapp',lvl:15,mp:12,cd:15,t:'hot',f:.3,dur:6,e:'shadow',g:'drop'},
  {n:'Själssköld',lvl:18,mp:14,cd:30,t:'absorb',v:1.2,self:1,e:'shadow',g:'shield'},
  {n:'Skuggraseri',lvl:25,mp:18,cd:30,t:'ring',r:150,m:1,deb:'stun',dd:2,e:'shadow',g:'quake'},
  {n:'Demonform',lvl:35,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'fel',g:'sun'},
  {n:'Helvetesbrand',lvl:40,mp:25,cd:20,t:'ring',r:170,m:2.5,deb:'burn',dd:6,e:'fel',g:'sun'}],
 druid:[
  {n:'Vrede',lvl:1,mp:10,cd:3,t:'shot',m:2,e:'nature',g:'sun'},
  {n:'Månskott',lvl:6,mp:10,cd:8,t:'dot',range:400,deb:'burn',m:.7,dd:8,e:'arcane',g:'sun'},
  {n:'Livsblom',lvl:8,mp:12,cd:3,t:'hotally',v:1,dur:4,e:'nature',g:'drop'},
  {n:'Läkande beröring',lvl:10,mp:16,cd:5,t:'allyheal',f:.35,e:'nature',g:'cross'},
  {n:'Barkhud',lvl:15,mp:12,cd:40,t:'buff',k:'dr',v:.6,dur:8,e:'earth',g:'shield'},
  {n:'Tyfon',lvl:18,mp:16,cd:20,t:'ring',r:140,m:1,deb:'stun',dd:2,e:'nature',g:'whirl'},
  {n:'Orkan',lvl:25,mp:22,cd:30,t:'ring',r:170,m:1.6,deb:'slow',dd:4,e:'nature',g:'whirl'},
  {n:'Vildväxt',lvl:30,mp:24,cd:20,t:'grpheal',f:.25,e:'nature',g:'cross'}]};
for(const c in SPN)for(const s of SPN[c])if(!ICON[s.n])ICON[s.n]=[s.e||'arcane',s.g||'bolt'];
/* hela boken för en klass: grundförmågan, klassens gamla förmågor, de tre spec-förmågorna och de nya */
function spBook(cls){cls=cls||hero.cls;const base=_abBaseSP(),out=[];out.push(Object.assign({},base[0],{lvl:1}));
 for(const x of AB[cls]||[])out.push(x);if(UT[cls])out.push(UT[cls]);
 for(const sp of SPEC[cls]||[])if(SAB[sp.k])out.push(Object.assign({lvl:10,spec:sp.k,specN:sp.n},SAB[sp.k]));
 for(const x of SPN[cls]||[])if(!out.some(o=>o.n===x.n))out.push(x);
 return out.slice(0,cls==='rogue'?16:15)} /* rogue: Vanish ska få plats utan att Smygattack faller bort */
const _abBaseSP=abBase;
function spOK(ab){if(!ab)return 'Tom plats';if(hero.lvl<(ab.lvl||1))return 'Låses upp på nivå '+ab.lvl;if(ab.spec){const sp=specOf();if(!sp||sp.k!==ab.spec)return 'Kräver specen '+ab.specN;}return ''}
abBase=function(){const def=_abBaseSP();if(!hero||!Array.isArray(hero.sbar))return def;const book=spBook();
 return [0,1,2,3,4].map(i=>{const n=hero.sbar[i];const ab=n&&book.find(b=>b.n===n);if(!ab)return def[i]||{n:'Tom',lvl:1,t:'nospec',mp:0,cd:0};const why=spOK(ab);return why&&ab.spec?Object.assign({},ab,{t:'nospec',lockMsg:why}):ab})};
// grundförmågan körs via sin typ, inte via plats 1
{const _uaSP=useAb;useAb=function(i,tg){const ab=abList()[i];if(ab&&ab.lockMsg){msg(ab.lockMsg);return}return _uaSP(i,tg)}}
/* nya förmågetyper */
function spAlly(range,self){let best=self?{self:1,hp:P.hp/S.mhp}:null,bh=self?P.hp/S.mhp:1.01;for(const q of peers.values()){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;if(Math.hypot(q.x-P.x,q.y-P.y)>range)continue;const h=num(q.hp,1);if(h<bh){bh=h;best=q}}return best}
function spSend(q,o){if(room&&q&&q.id)room.emit('spx',Object.assign({to:q.id},o)).catch(()=>{})}
function spShieldSeconds(name){return name==='Helig sköld'?6:15}
function spAbsorbAmt(ab){
 const fraction=.2*(ab.v||1)*S.healm;
 return Math.round(S.mhp*(ab.n==='Helig sköld'?Math.min(.24,fraction):fraction));
}
function spHotAmt(ab){return Math.round(S.mhp*.05*(ab.v||1)*S.healm)}
function spGiveAbsorb(v,name){
 if(!(v>0)||P.dead>0)return;
 const old=buffV('absorb'),seconds=spShieldSeconds(name);
 // En annan sköld ska inte kunna förlänga Helig sköld till 15 s eller korta en starkare barriär.
 if(old>v&&P.buffs.absorb.name!==name&&(name==='Helig sköld'||P.buffs.absorb.name==='Helig sköld'))return;
 const amount=Math.max(old,v);
 const label=['Helig sköld','Kraftord: Barriär','Manasköld','Själssköld'].includes(name)?name:'Absorptionssköld';
 P.buffs.absorb={v:amount,until:performance.now()+seconds*1000,_m:seconds,name:old>v?P.buffs.absorb.name:label};
 pop(P.x,P.y-90,'Sköld '+amount,'#ffe9a0');
}
function spGiveHot(v,dur){P.hot={t:dur,f:v/S.mhp};pop(P.x,P.y-90,'+'+v+'/s','#7dff9a')}
function nextHealJump(done,cx,cy){
 let nx=null,bd=240;
 const cand=[...peers.values()].filter(q=>q.z===Z.z&&!q.dead&&!enemyPeer(q)&&!done.has(q.id));
 if(!done.has('me'))cand.push({self:1,x:P.x,y:P.y});
 for(const q of cand){const d=Math.hypot(q.x-cx,q.y-cy);if(d<bd){bd=d;nx=q}}
 return nx;
}
{const _caSP=castAb;castAb=function(ab){const D=dmgNow()*S.abm*(P.stealth?2:1);
 switch(ab.t){
 case 'taunt':taunt();fxAdd({k:'ring',x:P.x,y:P.y,r:230,c:'#ff5a3a',t:.5,m:.5});for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<230){m.aggro=1;combatHit();stealthBreak('attack')}pop(P.x,P.y-74,ab.n,'#ff8a5a');return;
 case 'thunder':actBreak();area(ab.r,ab.m*S.abm,(ELC[ab.e]||ELC.earth)[1],ab.deb,ab.dd);for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<ab.r+m.r){m.lth=(m.lth||0)+D*2;m.aggro=1}fxAdd({k:'shock',x:P.x,y:P.y,r:ab.r,t:.4,m:.4});return;
 case 'charge':{const t=nearest(ab.range);if(!t){msg('Inget mål');return false}actBreak();const a=Math.atan2(t.y-P.y,t.x-P.x),d=Math.max(0,Math.hypot(t.x-P.x,t.y-P.y)-(t.r||16)-24);fxAdd({k:'puff',x:P.x,y:P.y,c:'#c9b38a',t:.4,m:.4});for(let s=0;s<d;s+=16)move(P,Math.cos(a)*Math.min(16,d-s),Math.sin(a)*Math.min(16,d-s));P.face=a;if(Math.hypot(t.x-P.x,t.y-P.y)>(t.r||16)+60)return;if(t.id){pvpHit(t,D*ab.m,{k:'stun',dd:1,dps:0});return}hitMob(t,D*ab.m);if(!t.dead)applyDeb(t,'stun',1,0);return}
 case 'execute':{const t=nearest(ab.range);if(!t){msg('Inget mål');return false}actBreak();P.face=Math.atan2(t.y-P.y,t.x-P.x);const low=t.hp/t.mhp<.35;if(t.id){pvpHit(t,D*ab.m*(low?2:1));return}hitMob(t,D*ab.m*(low?2:1));if(low)pop(t.x,t.y-60,'Exekvera!','#ff3a4a');return}
 case 'chainheal':{let cur=spAlly(450,true);if(!cur){heal(ab.f*S.healm);return}let f=ab.f*S.healm,px=P.x,py=P.y;const done=new Set();
  for(let j=0;j<(ab.jumps||4)&&cur;j++){const cx=cur.self?P.x:cur.x,cy=cur.self?P.y:cur.y;fxAdd({k:'beam',x1:px,y1:py-20,x2:cx,y2:cy-20,c:'#fff3b0',t:.5,m:.5});
   fxAdd({k:'ring',x:cx,y:cy,r:30,c:'#ffe9a0',t:.4,m:.4});try{emit(cx,cy-24,5,{e:'holy',sp:70,life:.5,size:5,up:80,jit:20})}catch(e){}
   if(cur.self)heal(f);else{room&&room.emit('heal',{to:cur.id,f:Math.min(.8,f)}).catch(()=>{});pop(cx,cy-70,'+','#7dff9a',0,'other')}done.add(cur.self?'me':cur.id);px=cx;py=cy;f=ab.fseq?(ab.fseq[j+1]||0)*S.healm:f*.7;if(ab.fseq&&!f)break;
   cur=nextHealJump(done,cx,cy)}
  cntAdd('heals');thrHeal&&thrHeal(S.mhp*ab.f*S.healm);return}
 case 'absorb':{
  if(ab.partyShield)return castHolyShield(ab);
  const q=ab.self?null:spAlly(450,true),v=spAbsorbAmt(ab);if(!q||q.self)spGiveAbsorb(v,ab.n);else{spSend(q,{k:'abs',v,name:ab.n});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#ffe9a0',t:.5,m:.5});pop(q.x,q.y-70,'Sköld','#ffe9a0')}fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#ffe9a0',t:.5,m:.5});return}
 case 'hotally':{const q=spAlly(450,true),v=spHotAmt(ab);if(!q||q.self)spGiveHot(v,ab.dur);else{spSend(q,{k:'hot',v,d:ab.dur});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#7dff9a',t:.5,m:.5});pop(q.x,q.y-70,'+'+v+'/s','#7dff9a',0,'other')}return}
 case 'nova':area(ab.r,ab.m*S.abm,'#fff3b0');heal(ab.f*S.healm);healParty(ab.f*S.healm,1);return;
 case 'stealth':return castStealth();
 case 'vanish':castVanish();return}
 const r=_caSP.apply(this,arguments);if(r!==false&&ab.heal&&ab.t==='target')heal(ab.heal*S.healm);if(r!==false&&ab.fade)for(const m of mobs)if(m.lth)m.lth*=.3;return r}}
// osynlighet: rogues smyger inte längre av sig själva
AB.rogue[1]=Object.assign({},AB.rogue[1],{n:'Osynlighet',cd:5,mp:5});if(ICON['Försvinna'])ICON['Osynlighet']=ICON['Försvinna'];
// Skölden räknas av i hurtP efter försvar och före HP, duell och skadetext.
{const prev=die;die=function(){delete P.buffs.absorb;delete P.buffs.immune;return prev.apply(this,arguments)}}
let spOn=0;function onSpx(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero||P.dead>0)return;const q=healSenderOk(m);if(!q)return;
 /* steg 2 (c) D-R5: clamp relativt mottagarens maxliv i stället för absoluta tal.
    Ärlig absorb = kastarens mhp*0,2*v(≤1,4)*healm(≤~2) ≈ ≤0,57 kastar-mhp → tak
    60 % av mottagarens mhp. Ärlig HoT = kastar-mhp*0,05*healm ≈ ≤0,10/s i 4 s →
    tak 15 % av mottagarens mhp/s och max 6 s. */
 if(d.k==='abs'){
  if(d.name==='Helig sköld'&&(!P.party?.mem.some(x=>x.p===m.peer)||enemyPeer(q)))return;
  spGiveAbsorb(Math.max(0,Math.min(Math.round(S.mhp*.6),num(d.v)|0)),d.name);msg(q.n+' skyddar dig')}else if(d.k==='hot'){spGiveHot(Math.max(0,Math.min(Math.round(S.mhp*.15),num(d.v)|0)),Math.max(1,Math.min(6,num(d.d)||4)))}}
function spTick(){if(!spOn&&room&&room.on){spOn=1;try{room.on('spx',onSpx,()=>{})}catch(e){}}}
{const _uSP=update;update=function(dt,now){_uSP(dt,now);syncHolyShieldCd();spTick()}}
/* spellboken */
/* Manakostnad (Robin 2026-12-23, del 1): gamla mp*mmp/220 straffade
   maxmana/Intellekt — mer mana gjorde varje spell dyrare, så långa
   fighter blev sämre ju mer Int man hade. Nu skalar kostnaden med
   NIVÅ (skadan skalar med nivå): mp*(1+nivå/60), nivå 60 = 2x,
   nivå 1 ~1x. Maxmana/Int är ren vinst: större pool + magikerns
   1 % maxmana/s-regen gör långa fighter hållbara. Grundförmågan
   (Eldklot m.fl.) har fast kostnad som förut. */
const mpCost=ab=>ab&&ab.mpFix?ab.mp:!ab||!ab.mp||ab.t==='basic'||!S?(ab&&ab.mp||0):Math.round(ab.mp*(1+(hero?hero.lvl:1)/60));
{const _alMP=abList;abList=function(){return _alMP().map(a=>a&&a.mp&&a.t!=='basic'?Object.assign({},a,{mp:mpCost(a)}):a)}}
let spSel=null;
/* v206 · drag-and-drop på PC: dra en spell till slot 1-5 (samma spPlace som klick-tilldelning). spDragT hindrar
   att klickhanteraren också körs efter en dragning. */
let spDragT=0;
PANELS.spb=T2=>{T2.textContent='Spellbok · '+CL[hero.cls].n;const book=spBook(),bar=abList(),pc=document.body.classList.contains('pc');
 pnlB.append(Pp('Din klass har '+book.length+' förmågor. Välj vilka fem som ska ligga på knapparna 1–5: tryck på en förmåga och sedan på en plats.'+(pc?' På PC kan du också dra en förmåga till en plats.':''),'small'));
 pnlB.append(H3('Dina knappar'),el('div',{className:'spbar'},...bar.map((ab,i)=>{const b=el('button',{type:'button',className:'spslot'+(spSel?' pick':''),on:()=>{if(!spSel)return;spPlace(i,spSel)}},el('b',{textContent:String(i+1)}),pc?el('i',{className:'spic',style:'background-image:'+abIcon(ab.n)}):null,el('span',{textContent:ab.lockMsg?ab.n+' (låst)':ab.n}));
  if(pc){b.addEventListener('dragover',e=>{e.preventDefault();b.classList.add('drp')});b.addEventListener('dragleave',()=>b.classList.remove('drp'));b.addEventListener('drop',e=>{e.preventDefault();b.classList.remove('drp');const ab2=spBook().find(a=>a.n===e.dataTransfer.getData('text/plain'));if(!ab2)return;const why=spOK(ab2);if(why&&!ab2.spec){msg(why);return}spPlace(i,ab2)})}
  return b})));
 if(spSel)pnlB.append(Pp('Välj en plats för '+spSel.n+' · eller tryck på förmågan igen för att avbryta.','','color:#ffd97a'));
 pnlB.append(H3('Alla förmågor'),el('div',{className:'spgrid'},...book.map(ab=>{const why=spOK(ab),el2=(ICON[ab.n]||['arcane'])[0],col=(ELC[el2]||ELC.arcane)[1],onBar=bar.some(x=>x.n===ab.n);
  const card=el('button',{type:'button',className:'spcard'+(why?' lock':'')+(spSel&&spSel.n===ab.n?' sel':''),style:'border-color:'+col+'66',draggable:pc,on:()=>{if(Date.now()-spDragT<500)return;if(why&&!ab.spec){msg(why);return}spSel=spSel&&spSel.n===ab.n?null:ab;renderPnl()}},
   el('div',{className:'sph'},el('i',{style:'background:'+col+(pc?';background-image:'+abIcon(ab.n)+';background-size:cover':'')}),el('b',{textContent:ab.n,style:'color:'+col}),onBar?el('em',{textContent:'På knapp'}):null),
   el('div',{className:'spd',textContent:spDesc(ab)}),
   el('div',{className:'spm',textContent:(ab.t==='basic'?'Grundförmåga':(ab.mp?mpCost(ab)+' mana':'')+(ab.cd?' · '+ab.cd+' s':''))+(why?' · '+why:' · nivå '+(ab.lvl||1))}));
  if(pc)card.addEventListener('dragstart',e=>{spDragT=Date.now();e.dataTransfer.setData('text/plain',ab.n);e.dataTransfer.effectAllowed='copyMove'});
  return card})));
 pnlB.append(el('div',{className:'row',style:'margin-top:8px'},Bt('Återställ standard',()=>{hero.sbar?.forEach((name,i)=>{if(name==='Helig sköld')P.acd[i]=0});delete hero.sbar;dirty=1;spSel=null;msg('Knapparna återställda');renderPnl()})))};
function spPlace(i,ab){if(!Array.isArray(hero.sbar))hero.sbar=abList().map(a=>a.n);const j=hero.sbar.indexOf(ab.n);if(j>=0&&j!==i){hero.sbar[j]=hero.sbar[i];const t=P.acd[j];P.acd[j]=P.acd[i];P.acd[i]=t}else{P.acd[i]=hero.sbar[i]==='Helig sköld'?3:Math.max(P.acd[i]||0,3)}hero.sbar[i]=ab.n;syncHolyShieldCd();spSel=null;dirty=1;msg(ab.n+' ligger nu på knapp '+(i+1));renderPnl()}
const SPBK={dmg:'Mer skada',haste:'Snabbare attacker',dr:'Tar mindre skada',immune:'Immun mot all skada',dodge:'Undviker alla attacker',crit:'Alla träffar blir kritiska'};
function spDesc(ab){const pc=m=>Math.round((m||0)*100)+' %',deb=ab.deb?' och ger '+DEBN[ab.deb].toLowerCase()+(ab.dd?' i '+ab.dd+' s':''):'';
 switch(ab.t){case 'basic':return CL[hero.cls].d;
 case 'buff':return SPBK[ab.k]+(ab.k==='dr'?' ('+Math.round((1-ab.v)*100)+' %)':'')+' i '+ab.dur+' s'+(ab.n==='Gudomlig sköld'?'. Tar bort alla DoTs, stuns och debuffs och kan kastas även bedövad, frusen eller tystad':ab.n==='Isblock'?'. Du fryser fast i ett isblock: kan inte röra dig eller kasta, men alla DoTs, stuns och debuffs försvinner':'')+(ab.heal?' och läker '+pc(ab.heal)+' av ditt liv':'')+(ab.fade?'. Monstren glömmer dig':'');
 case 'ring':if(ab.n==='Arkan explosion')return 'En dimensionsboll formas runt dig och exploderar: 120–250 skada (skalar med din nivå) till alla fiender runt dig. Ingen nedkylning utöver den globala (1 s) — manan är bromsen';return 'Skadar alla runt dig ('+pc(ab.m)+' av din skada)'+deb;
 case 'thunder':return 'Skadar alla runt dig ('+pc(ab.m)+')'+deb+'. Drar till sig monstrens hot';
 case 'target':return 'Slag mot ett mål ('+pc(ab.m)+' av din skada)'+deb+(ab.heal?' och läker dig '+pc(ab.heal):'');
 case 'dot':return 'Skada över tid på ett mål'+deb;
 case 'shot':return 'Kraftig projektil ('+pc(ab.m)+')'+deb;
 case 'volley':return ab.n2+' projektiler ('+pc(ab.m)+' var)';
 case 'beam':return 'Stråle som skadar allt i en linje ('+pc(ab.m)+')';
 case 'blink':return 'Teleporterar dig framåt';
 case 'stealth':return 'Bli osynlig · 5 s nedkylning · går inte att kasta i combat (i världen räknas monster-aggro, i arena/duell/slagfält bara landade träffar) · tryck igen för att synas. Gång −20 %, första slaget dubbel skada. Motståndare ser dig inte alls, grupp/klan ser dig svagt. Bryts av landad träff, rullning, död eller om någon kommer inom 2 m. Slag i luften och missar sätter dig inte i combat';
 case 'vanish':return 'Försvinn mitt i strid · 2 min nedkylning. Första 3 s bryter varken skada eller upptäckt inom 2 m den, all aggro tappas och du lämnar combat. Övergår sedan i vanlig osynlighet';
 case 'hot':return 'Läker dig '+pc(ab.f)+' av ditt liv under '+ab.dur+' s';
 case 'allyheal':return 'Läker den i gruppen som behöver det mest ('+pc(ab.f)+' av deras liv)';
 case 'grpheal':return 'Läker dig och hela gruppen runt dig ('+pc(ab.f)+')';
 case 'taunt':return 'Hånar alla fiender runt dig så att de anfaller dig';
 case 'charge':return 'Stormar fram till närmaste fiende, slår och bedövar 1 s';
 case 'execute':return 'Kraftigt slag ('+pc(ab.m)+'), dubbel skada mot mål under 35 % liv';
 case 'chainheal':return 'Läker den som behöver det mest och studsar vidare till '+((ab.jumps||4)-1)+' till i närheten, 30 % svagare för varje studs';
 case 'absorb':return 'Sköld som tar upp '+(hero?spAbsorbAmt(ab):'')+' skada på '+(ab.partyShield?'dig och alla gruppmedlemmar i cirkeln runt dig':ab.self?'dig':'den i gruppen som behöver det mest')+' ('+spShieldSeconds(ab.n)+' s)'+(ab.n==='Helig sköld'?'. Fast nedkylning 120 s från kastet. Grundskydd 18 % av ditt maxliv, högst 24 % med läkningsbonus.':'');
 case 'hotally':return 'Läker +'+(hero?spHotAmt(ab):'')+' liv per sekund i '+ab.dur+' s på den som behöver det mest';
 case 'nova':return 'Skadar alla runt dig och läker dig och gruppen '+pc(ab.f);
 case 'hz':return ab.dur?'Lägger en ring av ljus på marken där du siktar. Alla i ringen läks '+pc(ab.f)+' varje sekund i '+ab.dur+' s':'Läker alla i en stor ring där du siktar ('+pc(ab.f)+' av deras liv)';
 case 'leap':return 'Hoppar dit du siktar'+(ab.m?' och skadar alla där du landar ('+pc(ab.m)+')':'');case 'tele':return 'Teleporterar dig dit du siktar';case 'gate':return 'Öppnar en portal dit du siktar';
 case 'wall':return 'Bygger en mur där du siktar';case 'tame':return 'Tämj ett vilddjur som slåss för dig';case 'summon':return 'Frammanar en demon som slåss för dig';case 'gate':return 'Öppnar en portal';case 'grpheal2':return '';
 default:return ab.d||''}}
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(pnlK==='spb')closePnl();else{spSel=null;openPnl('spb')}}},true);
/* sköldar */
SL.skold=['Rundsköld','Tornsköld','Drakfjällssköld','Riddarsköld','Spiksköld','Skallsköld','Solsköld'];SLN.skold='Sköld';LEG.skold=['Bastionen','Ekovalvet','Gryningsmuren'];
const TWOH=['Stav','Båge','Glaiv'],shieldCls=()=>!!hero&&(hero.cls==='krigare'||hero.cls==='paladin');
const shieldOK=()=>shieldCls()&&!!hero.eq.skold&&!(hero.eq.vapen&&TWOH.includes(hero.eq.vapen.b));
{const _mkSK=mkItem;mkItem=function(lv,boost,cls,slot){if(!slot&&cls==='rogue'&&Math.random()<.15)slot='dolk2';else if(!slot&&Math.random()<(shieldCls()?.18:.12))slot='skold';return _mkSK(lv,boost,cls,slot)}}
{const _etSK=equipToggle;equipToggle=function(it){if(it&&it.s==='dolk2'){const worn=hero.eq.dolk2&&hero.eq.dolk2.id===it.id;if(!worn&&hero.cls!=='rogue'){msg('Bara Rogues kan bära en andra dolk');return}
  if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq.dolk2=null;hero.bag.push(it)}else{const old=hero.eq.dolk2;hero.eq.dolk2=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);try{collect(it)}catch(e){}if(!(hero.eq.vapen&&hero.eq.vapen.b==='Dolk'))msg('Andra dolken aktiveras med en dolk i huvudhanden')}
  sel=null;recalc();LK=look();LKF=lkFull();dirty=1;renderPnl();return}
 if(it&&it.s==='skold'){const worn=hero.eq.skold&&hero.eq.skold.id===it.id;if(!worn){if(!shieldCls()){msg('Bara Warriors och Paladins kan bära sköld');return}if(hero.eq.vapen&&TWOH.includes(hero.eq.vapen.b)){msg('Du behöver ett enhandsvapen för att bära sköld');return}}
  if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq.skold=null;hero.bag.push(it)}else{const old=hero.eq.skold;hero.eq.skold=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);try{collect(it)}catch(e){}}
  sel=null;recalc();LK=look();LKF=lkFull();dirty=1;renderPnl();return}
 const r=_etSK(it);if(it&&it.s==='vapen'&&hero.eq.vapen===it&&TWOH.includes(it.b)&&hero.eq.skold){if(hero.bag.length<BAG){hero.bag.push(hero.eq.skold);hero.eq.skold=null;msg('Tvåhandsvapen · skölden lades i väskan');recalc();LKF=lkFull()}}return r}}
{const _fhSK=fixHero;fixHero=function(h){const n=_fhSK(h);if(n&&h){
 const now=Date.now();
 if(Number.isFinite(h.holyShieldUntil)&&h.holyShieldUntil>now)n.holyShieldUntil=Math.min(h.holyShieldUntil,now+HOLY_SHIELD_CD*1000);
 if(n.sk)delete n.sk['Helig sköld|cd'];
 const it=fixItem(h.eq&&h.eq.skold);if(it&&it.s==='skold')n.eq.skold=it;if(Array.isArray(h.sbar))n.sbar=h.sbar.slice(0,5).map(x=>String(x||'').slice(0,40))}return n}}
{const _v11SK=v11St;v11St=function(o){_v11SK(o);if(shieldOK())o.block=Math.min(.6,(o.block||0)+.12)}}

/* läkringar på marken */
const HZL=[],HZV=[];
AB.prast[0]={n:'Ljusbrunn',lvl:10,mp:20,cd:16,t:'hz',aim:1,range:420,r:130,f:.06,dur:6,e:'holy'};AB.prast[1]={n:'Bön om läkning',lvl:20,mp:24,cd:12,t:'hz',aim:1,range:420,r:140,f:.3,e:'holy'};
ICON['Ljusbrunn']=['holy','sun'];
SPN.prast=SPN.prast.filter(x=>x.n!=='Hymn');
for(const x of SPN.paladin)if(x.n==='Försoning')Object.assign(x,{t:'hz',aim:1,range:400,r:140,f:.25});
for(const x of SPN.druid)if(x.n==='Vildväxt')Object.assign(x,{t:'hz',aim:1,range:400,r:140,f:.05,dur:6});
function hzAllies(x,y,r){const a=[];if(Math.hypot(P.x-x,P.y-y)<r&&P.dead<=0)a.push(null);for(const q of peers.values())if(q.z===Z.z&&!q.dead&&!enemyPeer(q)&&Math.hypot(q.x-x,q.y-y)<r)a.push(q);return a}
function hzHeal(x,y,r,f){let n=0;for(const q of hzAllies(x,y,r)){n++;if(!q)heal(f);else{room&&room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{});pop(q.x,q.y-70,'+','#7dff9a',0,'other')}}if(n)cntAdd('heals');try{thrHeal(S.mhp*f*n)}catch(e){}return n}
{const _caHZ=castAim;castAim=function(ab,t){if(ab.t!=='hz')return _caHZ(ab,t);const c=clampAim(ab,t.x,t.y),f=ab.f*S.healm;P.face=Math.atan2(c.y-P.y,c.x-P.x);
 const z={x:c.x,y:c.y,r:ab.r,t:ab.dur||.9,m:ab.dur||.9,dur:!!ab.dur,c:hero.cls==='druid'?'nature':'holy'};HZV.push(z);
 if(ab.dur)HZL.push({x:c.x,y:c.y,r:ab.r,t:ab.dur,tk:0,f});else hzHeal(c.x,c.y,ab.r,f);
 if(room)room.emit('spx',{to:'*',k:'hz',z:Z.z,x:Math.round(c.x),y:Math.round(c.y),r:ab.r,d:ab.dur||.9,c:z.c}).catch(()=>{});
 fxAdd({k:'ring',x:c.x,y:c.y,r:ab.r,c:'#ffe9a0',t:.5,m:.5});pop(c.x,c.y-30,ab.n,'#ffe9a0');return}}
{const _uHZ=update;update=function(dt,now){_uHZ(dt,now);for(let i=HZL.length-1;i>=0;i--){const z=HZL[i];z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=1;hzHeal(z.x,z.y,z.r,z.f)}if(z.t<=0)HZL.splice(i,1)}for(let i=HZV.length-1;i>=0;i--){HZV[i].t-=dt;if(HZV[i].t<=0)HZV.splice(i,1)}}}
{const _flHZ=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flHZ(x0,x1,y0,y1,tm);try{for(const z of HZV){const a=Math.min(1,z.t/.5,(z.m-z.t)/.25+.2),col=z.c==='nature'?['125,255,106','200,255,170']:['255,233,160','255,250,220'];
 g.save();g.globalAlpha=Math.max(0,Math.min(1,a));const gr=g.createRadialGradient(z.x,z.y,4,z.x,z.y,z.r);gr.addColorStop(0,'rgba('+col[1]+',.35)');gr.addColorStop(.7,'rgba('+col[0]+',.18)');gr.addColorStop(1,'rgba('+col[0]+',.05)');g.fillStyle=gr;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.6,0,0,7);g.fill();
 g.strokeStyle='rgba('+col[0]+',.9)';g.lineWidth=3;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.6,0,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.ellipse(z.x,z.y,z.r*.8,z.r*.48,tm*.5,0,7);g.stroke();
 g.globalCompositeOperation='lighter';for(let k=0;k<10;k++){const p=(tm*.7+k*.1)%1,an=k*2.4+z.x,rr=z.r*(.2+.7*((k*37)%10)/10);g.fillStyle='rgba('+col[1]+','+(1-p)*.8+')';g.beginPath();g.arc(z.x+Math.cos(an)*rr,z.y+Math.sin(an)*rr*.6-p*40,2.5,0,7);g.fill()}g.restore()}}catch(e){}}}
{const _spxOn=spTick;spTick=function(){const was=spOn;_spxOn();if(!was&&spOn&&room&&room.on){try{room.on('spx',m=>{const d=m.data||{};if(d.to!=='*'||d.k!=='hz'||m.sameTab||!Z||d.z!==Z.z)return;const dur=Math.max(.5,Math.min(10,num(d.d)||1));HZV.push({x:num(d.x),y:num(d.y),r:Math.max(40,Math.min(200,num(d.r)||130)),t:dur,m:dur,dur:dur>1,c:d.c==='nature'?'nature':'holy'})},()=>{})}catch(e){}}}}

/* läkdocka i Kronstad */
const HD={id:'__lakdocka',hp:.55,abs:0,hot:null,log:[],burstT:6};
function hdPeer(){const st=Z.st&&Z.st.find(s=>s.k==='dummy'),bx=st?st.x+110:30*T,by=st?st.y+70:36*T;
 return{id:HD.id,dummy:1,z:'stad',x:bx,y:by,tx:bx,ty:by,px:bx,py:by,n:'Skadad rekryt',c:'krigare',r:'bask',fa:FA(hero.race),l:hero.lvl,hp:HD.hp,lk:{h:'Hjälm',a:'Brynja',w:'Svärd',sh:1,ap:fixAp(defAp('bask'))},f:Math.PI/2,wk:0,swing:0,dead:0,pv:0,u:'',by:'',iv:{},ar:1500,gn:'',sw:0}}
function hdHeal(f,who){const before=HD.hp;HD.hp=Math.min(1,HD.hp+f);const eff=HD.hp-before;HD.log.push({t:performance.now(),e:eff,o:f-eff});const q=peers.get(HD.id);if(q)pop(q.x,q.y-70,'+'+Math.round(eff*100)+' %','#7dff9a',0,'other')}
function hdTick(dt){peers.delete(HD.id);return;if(!hero||!Z||Z.z!=='stad'){peers.delete(HD.id);return}
 HD.hp=Math.max(.08,HD.hp-.03*dt);HD.burstT-=dt;if(HD.burstT<=0){HD.burstT=7+Math.random()*4;let d=.22;if(HD.abs>0){const u=Math.min(HD.abs,d);HD.abs-=u;d-=u}HD.hp=Math.max(.05,HD.hp-d);const q0=peers.get(HD.id);if(q0){pop(q0.x,q0.y-60,d>0?'-'+Math.round(d*100)+' %':'Absorberat','#ff6a5a',0,'other');fxAdd({k:'boom',x:q0.x,y:q0.y,r:40,t:.3,m:.3})}}
 if(HD.hot){HD.hot.t-=dt;hdHeal(HD.hot.f*dt);if(HD.hot.t<=0)HD.hot=null}
 const now=performance.now();HD.log=HD.log.filter(x=>now-x.t<10000);const q=hdPeer();q.hp=HD.hp;peers.set(HD.id,q)}
{const _uHD=update;update=function(dt,now){_uHD(dt,now);try{hdTick(dt);hdWrapEmit()}catch(e){}}}
function hdWrapEmit(){if(!room||room._hd)return;room._hd=1;const em=room.emit.bind(room);room.emit=(topic,data)=>{if(data&&data.to===HD.id){if(topic==='heal')hdHeal(Math.max(0,Math.min(.8,num(data.f))));else if(topic==='spx'){if(data.k==='abs')HD.abs=Math.max(HD.abs,num(data.v)/S.mhp);if(data.k==='hot')HD.hot={t:num(data.d)||4,f:num(data.v)/S.mhp}}return Promise.resolve()}return em(topic,data)}}
{const _paHD=peerAt;peerAt=function(x,y){const q=_paHD(x,y);return q&&q.dummy?null:q}}
{const _wHD=drawWeather;drawWeather=function(){_wHD();try{const q=peers.get(HD.id);if(!q||Z.z!=='stad')return;const sum=HD.log.reduce((a,x)=>a+x.e,0),ov=HD.log.reduce((a,x)=>a+x.o,0);g.save();g.translate(-camX,-camY);
 tag(q.x,q.y-112,'Läkdocka · '+Math.round(HD.hp*100)+' %'+(HD.abs>0?' · sköld '+Math.round(HD.abs*100)+' %':''),'#7dff9a');if(HD.log.length)tag(q.x,q.y-126,'Läkt '+Math.round(sum*100)+' % senaste 10 s'+(ov>0?' · överläkning '+Math.round(ov*100)+' %':''),'#ffe9a0');g.restore()}catch(e){}}}

/* =================== mål, gruppram, mätare, hemsten, sömlösa kanter, dungeon journal =================== */
/* ---------- 4: målsystem ---------- */
let TGT=null;
const tgtOK=m=>!!m&&!m.dead&&!m.stealth&&targets().includes(m);
function mobAt(wx,wy){let best=null,bd=1e9;for(const m of sphMobs(wx,wy,26+sphMaxR())){if(m.dead||m.stealth)continue;const hy=m.y-(m.r||16);const d=Math.hypot(m.x-wx,hy-wy);if(d<(m.r||16)+26&&d<bd){bd=d;best=m}}return best}
function setTgt(m){TGT=m||null;tgtUI(true)}
{const _nrT=nearest;nearest=function(range){if(tgtOK(TGT)&&Math.hypot(TGT.x-P.x,TGT.y-P.y)-(TGT.r||16)<range)return TGT;return _nrT(range)}}
{const _hmT=hitMob;hitMob=function(m,d,o){const before=m&&m.hp;const r=_hmT(m,d,o);try{if(m&&!(o&&o.dot)&&(!tgtOK(TGT))&&!m.dead)setTgt(m);const dealt=Math.max(0,(before||0)-(m?m.hp:0));if(dealt>0&&!(o&&o.noMeter))mtAdd('d',dealt)}catch(e){}return r}}
addEventListener('pointerdown',e=>{if(!hero||!Z||e.target!==cv||P.dead>0||(typeof ZE!=='undefined'&&ZE.on))return;const w=gmWorld(e.clientX,e.clientY),m=mobAt(w.x,w.y);if(m)setTgt(m);else if(e.pointerType==='mouse'&&e.button===0&&!e.shiftKey){/* klick på marken behåller målet */}},true);
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;const k=e.key.toLowerCase();if(k==='tab'){e.preventDefault();const list=targets().filter(m=>!m.dead&&!m.stealth&&Math.hypot(m.x-P.x,m.y-P.y)<600).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(!list.length){setTgt(null);return}const i=list.indexOf(TGT);setTgt(list[(i+1)%list.length])}},true);
function tgtName(m){if(m===DM)return 'Nidhögg';if(m.raidb&&m.ri!=null)return RB[m.ri].n;if(m.raidb)return RB[m.st||0]?RB[m.st||0].n:'Boss';if(m.rare)return m.rare;return (m.el?'Mäster-':'')+(MT[m.t]?MT[m.t].n:'Fiende').toLowerCase().replace(/^./,c=>c.toUpperCase())}
let tgtLast='';function tgtUI(force){let f=$('#tgtF');if(!tgtOK(TGT)){TGT=null;if(f)f.hidden=true;return}
 if(!f){f=el('div',{id:'tgtF'},el('div',{className:'tn'}),el('div',{className:'tb'},el('i'),el('span')),el('div',{className:'td'}),el('button',{type:'button',className:'tx',textContent:'×',on:()=>setTgt(null)}));document.body.append(f)}
 f.hidden=false;const m=TGT,fr=Math.max(0,m.hp/m.mhp),nm=tgtName(m)+' · nv '+(m.lv||'?'),db=Object.keys(m.db||{}).map(k=>DEBN[k]).join(' · ');const key=nm+'|'+Math.round(fr*200)+'|'+db;if(key===tgtLast&&!force)return;tgtLast=key;
 f.querySelector('.tn').textContent=nm;f.querySelector('.tn').style.color=m.raidb||m.wb?'#ff5a3a':m.rare?'#ff8a1e':m.el?'#ffcf6a':'#f3ead8';f.querySelector('.tb i').style.width=(fr*100)+'%';f.querySelector('.tb span').textContent=Math.ceil(fr*100)+' %';f.querySelector('.td').textContent=db}
{const _flT=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flT(x0,x1,y0,y1,tm);try{if(tgtOK(TGT)){const r=(TGT.r||16)+10;g.save();g.strokeStyle='rgba(255,70,50,.9)';g.lineWidth=2.5;g.setLineDash([8,5]);g.lineDashOffset=-tm*20;g.beginPath();g.ellipse(TGT.x,TGT.y+2,r,r*.45,0,0,7);g.stroke();g.restore()}if(allyF){const q=allyF==='me'?P:peers.get(allyF);if(q&&(allyF==='me'||q.z===Z.z)){g.save();g.strokeStyle='rgba(125,255,154,.85)';g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y+2,24,11,0,0,7);g.stroke();g.restore()}}}catch(e){}}}
/* ---------- 3: gruppram och läkfokus ---------- */
let allyF=null,pfLast='';
function pfList(){const a=[{id:'me',n:hero.name,c:hero.cls,hp:P.hp/S.mhp,dead:P.dead>0,ro:myRole(),far:false}];
 if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);a.push(q?{id:q.id,n:q.n,c:q.c,hp:num(q.hp,1),dead:!!q.dead,ro:(q.lk&&q.lk.ro)||'dmg',far:q.z!==Z.z||Math.hypot(q.x-P.x,q.y-P.y)>630}:{id:x.p,n:x.n,c:'krigare',hp:0,dead:false,off:1,far:true})}
 const d=peers.get('__lakdocka');if(d&&Z.z==='stad'&&Math.hypot(d.x-P.x,d.y-P.y)<320)a.push({id:d.id,n:d.n,c:'krigare',hp:d.hp,dead:false,ro:'tank',far:false,dummy:1});return a}
function pfUI(){let f=$('#partyF');const L=pfList();if(L.length<2||(!P.party&&!L.some(x=>x.dummy||x.bot))){if(f)f.hidden=true;return}
 if(!f){f=el('div',{id:'partyF'});document.body.append(f)}f.hidden=false;
 const key=L.map(x=>x.id+':'+Math.round(x.hp*100)+(x.dead?'d':'')+(x.far?'f':'')+(allyF===x.id?'*':'')).join('|');if(key===pfLast)return;pfLast=key;
 f.replaceChildren(...L.map(x=>{const col=(CL[x.c]||{}).col||'#888',b=el('button',{type:'button',className:'pf'+(allyF===x.id?' sel':'')+(x.far?' far':'')+(x.dead?' dead':''),on:()=>{allyF=allyF===x.id?null:x.id;pfLast='';pfUI();if(allyF)msg('Läkfokus: '+x.n)}},
  el('div',{className:'pn'},el('i',{style:'background:'+col}),el('span',{textContent:x.n}),el('em',{textContent:x.ro==='tank'?'🛡':x.ro==='heal'?'✚':''})),el('div',{className:'pb'},el('b',{style:'width:'+(x.dead?0:Math.max(0,Math.min(1,x.hp))*100)+'%;background:'+(x.hp<.35?'#ff3a3a':x.hp<.7?'#ffb02a':'#3fd07a')}),el('small',{textContent:x.dead?'Död':x.off?'Offline':Math.round(x.hp*100)+' %'})));return b}))}
{const _saF=spAlly;spAlly=function(range,self){if(allyF){if(allyF==='me')return{self:1,hp:P.hp/S.mhp};const q=peers.get(allyF);if(q&&q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=range)return q}return _saF(range,self)}}
{const _caF=castAb;castAb=function(ab){if(ab.t==='allyheal'&&allyF){const q=spAlly(450,true);if(q&&q.self){heal(ab.f*S.healm);return}if(q&&room){room.emit('heal',{to:q.id,f:Math.min(.8,ab.f*S.healm)}).catch(()=>{});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#7dff9a',t:.5,m:.5});pop(q.x,q.y-70,'Läkt','#7dff9a',0,'other');cntAdd('heals');return}}return _caF.apply(this,arguments)}}
/* ---------- 6: mätare för skada, läkning och hot ---------- */
const MTR={d:0,h:0,th:0,t0:0,last:0};let mtTab='d',mtOn=false,mtLast='';
function mtAdd(k,v){const now=performance.now();if(now-MTR.last>12000){MTR.d=0;MTR.h=0;MTR.th=0;MTR.t0=now}MTR.last=now;MTR[k]+=v;MTR.th+=k==='d'?v*THRM[myRole()]*thrClsMul(hero&&hero.cls):v*.5}
let mtSupp=0;function botMtAdd(b,k,v){if(!b||!(v>0))return;const now=performance.now();if(!b.mt||now-b.mt.last>12000)b.mt={d:0,h:0,th:0,t0:now,last:0};b.mt.last=now;b.mt[k]+=v;b.mt.th+=k==='d'?v*(b.role==='tank'?6:1):v*.5} /* botar i mätaren (Robin 2026-12-11): samma regler som MTR */
function botHealPlayer(b,f){const h0=P.hp;mtSupp++;try{heal(f)}finally{mtSupp--}botMtAdd(b,'h',P.hp-h0)} /* botens heal på spelaren krediteras boten, inte spelaren */
{const _heM=heal;heal=function(f){const b=P.hp;_heM(f);const v=P.hp-b;if(v>0&&!mtSupp)mtAdd('h',v)}}
{const _hdM=hdHeal;hdHeal=function(f,w){_hdM(f,w);mtAdd('h',f*S.mhp)}}
function mtWrapEmit(){if(!room||room._mt)return;room._mt=1;const em=room.emit.bind(room);room.emit=(topic,data)=>{try{if(topic==='heal'&&data&&data.to!==HD.id)mtAdd('h',num(data.f)*S.mhp*.95);if(topic==='spx'&&data&&data.k==='hot')mtAdd('h',num(data.v)*num(data.d||4)*.9)}catch(e){}return em(topic,data)}}
function mtRows(){const dur=s=>Math.max(1,s/1000),rows=[];const me=MTR.last?{n:hero.name,c:hero.cls,d:MTR.d,h:MTR.h,th:MTR.th,t:dur(MTR.last-MTR.t0)}:null;if(me)rows.push(me);
 for(const q of peers.values()){if(q.dummy||!q.mt||q.z!==Z.z)continue;if(!q.bot&&(!P.party||!P.party.mem.some(x=>x.p===q.id)))continue;rows.push({n:q.n,c:q.c,d:q.mt[0],h:q.mt[1],th:q.mt[2],t:Math.max(1,q.mt[3]/10)})}
 return rows.sort((a,b)=>b[mtTab]-a[mtTab])}
function mtUI(){let f=$('#meterF');if(!mtOn){if(f)f.hidden=true;return}if(!f){f=el('div',{id:'meterF'});document.body.append(f)}f.hidden=false;const rows=mtRows(),mx=Math.max(1,...rows.map(r=>r[mtTab]));
 const key=mtTab+'|'+rows.map(r=>r.n+Math.round(r[mtTab])).join(',');if(key===mtLast)return;mtLast=key;
 const head=el('div',{className:'mh'},...[['d','Skada'],['h','Läkning'],['th','Hot']].map(([k,n])=>el('button',{type:'button',className:mtTab===k?'on':'',textContent:n,on:()=>{mtTab=k;mtLast='';mtUI()}})),el('button',{type:'button',textContent:'↺',title:'Nollställ',on:()=>{MTR.d=MTR.h=MTR.th=0;MTR.last=0;for(const b of BOTS)b.mt=null;mtLast='';mtUI()}}),el('button',{type:'button',textContent:'×',on:()=>{mtOn=false;mtUI()}}));
 f.replaceChildren(head,...(rows.length?rows.map(r=>el('div',{className:'mr'},el('b',{style:'width:'+(r[mtTab]/mx*100)+'%;background:'+((CL[r.c]||{}).col||'#888')}),el('span',{textContent:r.n}),el('em',{textContent:mtFmt(r[mtTab])+(mtTab==='th'?'':' · '+mtFmt(r[mtTab]/r.t)+'/s')}))):[el('div',{className:'mr0',textContent:'Ingen strid än'})]))}
const mtFmt=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?(v/1e3).toFixed(0)+'k':v>=1e3?(v/1e3).toFixed(1)+'k':String(Math.round(v));
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='k'&&!e.ctrlKey){e.preventDefault();mtOn=!mtOn;mtLast='';mtUI()}},true);
/* ---------- 2: hemsten ---------- */
const hsHome=()=>hero.hs&&ZN[hero.hs.z]?hero.hs:{z:'stad',x:0,y:0,n:'Kronstad'};
function hearth(){if(!hero)return;const left=(hero.hsT||0)+15*60e3-Date.now();if(left>0){msg('Hemstenen är inte redo · '+Math.ceil(left/60e3)+' min kvar');return}if(!canTp())return;const h=hsHome(),zn=getZone(h.z),x=h.x||zn.sx,y=h.y||zn.sy;closePnl();
 chan={k:'mtp',to:{z:h.z,x,y,hs:1},t:6,m:6,x:P.x,y:P.y};fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#5ab0ff',t:.6,m:.6});msg('Hemstenen · reser hem till '+h.n+'…')}
{const _fmH=finishMtp;finishMtp=function(to){_fmH(to);if(to&&to.hs){hero.hsT=Date.now();dirty=1}}}
{const _a10H=act10;act10=function(){const r=_a10H();if(r)return r;if(!Z||!hero)return null;const w=(Z.wps||[]).find(w=>Math.hypot(w.x-P.x,w.y-P.y)<80),s=!w&&Z.z==='stad'?(Z.st||[]).find(s=>s.k==='wp'&&Math.hypot(s.x-P.x,s.y-P.y)<80):null,o=w||s;if(!o)return null;const h=hsHome();if(h.z===Z.z&&Math.hypot((h.x||0)-o.x,(h.y||0)-o.y)<120)return null;
 return{k:'v10',l:'Gör till hem för hemstenen',f:()=>{hero.hs={z:Z.z,x:o.x+40,y:o.y+30,n:Z.z==='stad'?'Kronstad':ZN[Z.z]};dirty=1;msg('Din hemsten leder nu till '+hero.hs.n)}}}}
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='y'&&!e.ctrlKey){e.preventDefault();hearth()}},true);
{const _fhH=fixHero;fixHero=function(h){const n=_fhH(h);if(n&&h){if(h.hs&&typeof h.hs==='object'&&ZN[h.hs.z])n.hs={z:String(h.hs.z),x:num(h.hs.x),y:num(h.hs.y),n:clean(h.hs.n||'').slice(0,30)};n.hsT=num(h.hsT);if(h.lk2&&typeof h.lk2==='object')n.lk2={w:String(h.lk2.w||''),b:(Array.isArray(h.lk2.b)?h.lk2.b:[]).map(String).slice(0,40)}}return n}}
/* ---------- 1: sömlösa kanter ---------- */
{const _flS=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flS(x0,x1,y0,y1,tm);try{if(!Z||!Z.exits)return;const N=Z.N,W2=N*T;
 for(const e of Z.exits){if(!e.full)continue;const _ptx=(typeof P!=='undefined'&&P)?P.x/T:1e9,_pty=(typeof P!=='undefined'&&P)?P.y/T:1e9,_pd=e.d==='n'?_pty:e.d==='s'?N-1-_pty:e.d==='w'?_ptx:N-1-_ptx;if(_pd>15)continue; // streaming steg 2 (v207): samma 15-rutorsgräns som wNbDraw — annars genereras grannen varje bildruta här
  const zt=getZone(e.to);if(!zt||!zt.mm)continue;const Nt=zt.N,s=T*N/Nt;
  let dx=0,dy=0;if(e.d==='e')dx=W2;else if(e.d==='w')dx=-Nt*s;else if(e.d==='s')dy=W2;else dy=-Nt*s;
  if(dx+Nt*s<camX||dx>camX+W/ZOOM+T||dy+Nt*s<camY||dy>camY+H/ZOOM+T)continue;
  g.save();g.imageSmoothingEnabled=false;g.globalAlpha=.85;g.drawImage(zt.mm,dx,dy,Nt*s,Nt*s);g.globalAlpha=1;
  const gx0=e.d==='e'?W2:e.d==='w'?0:0,gy0=e.d==='s'?W2:e.d==='n'?0:0,len=6*T,gr=e.d==='e'?g.createLinearGradient(W2,0,W2+len,0):e.d==='w'?g.createLinearGradient(0,0,-len,0):e.d==='s'?g.createLinearGradient(0,W2,0,W2+len):g.createLinearGradient(0,0,0,-len);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=gr;g.fillRect(dx,dy,Nt*s,Nt*s);g.restore()}}catch(e){}}}
/* ---------- 8: raid-lås och dungeon journal ---------- */
const NAMED={
 'raid:0':[['Gravvaktarens nyckel','ring','Ring'],['Benväktarens hjälm','hjalm','Hjälm'],['Kryptans klinga','vapen','Svärd']],
 'raid:1':[['Frostdrottningens krona','hjalm','Spetshatt'],['Iskall mantel','mantel','Mantel'],['Rimfrostens stav','vapen','Stav']],
 'raid:2':[['Själaslukarens klor','handskar','Klor'],['Skuggornas brynja','rustning','Läderrustning'],['Själsdolken','vapen','Dolk']],
 'raid:3':[['Ärkedemonens horn','hjalm','Hjälm'],['Helvetets axlar','axlar','Skallaxlar'],['Undergångens yxa','vapen','Yxa'],['Demonhjärtat','ring','Ring']],
 'raid2:b0':[['Frostväktarens sköld','skold','Tornsköld'],['Glaciärens stövlar','stovlar','Stövlar'],['Frostväktarens hammare','vapen','Klubba']],
 'raid2:b1':[['Isvävarens vingmantel','mantel','Mantel'],['Snöstormens båge','vapen','Båge'],['Isvävarens handskar','handskar','Handskar']],
 'raid2:b2':[['Isdrottningens tiara','hjalm','Spetshatt'],['Evig vinter','vapen','Stav'],['Drottningens isring','ring','Ring'],['Kristallbrynjan','rustning','Pansar']],
 'nid':[['Nidhöggs fjällsköld','skold','Drakfjällssköld'],['Världsträdets rot','vapen','Stav'],['Drakbanets klinga','vapen','Svärd'],['Nidhöggs öga','ring','Ring'],['Drakvingemantel','mantel','Mantel']]};
const JRN=[{n:'Ärkedemonens sal',z:'raid',lv:'Raid · 4 bossar · nivå 26+',d:'Tänd facklorna för att kalla fram bossarna. Flera samtidigt ger ×10 liv, +25 % rustning och ×3 skada per extra boss, men starkare loot.',b:[
  {id:'raid:0',n:'Gravvaktaren',d:'Röda cirklar faller under spelarna. Slå hårt i närstrid.'},{id:'raid:1',n:'Frostdrottningen',d:'Cirklar som fryser dig fast. Spring ur dem i tid.'},
  {id:'raid:2',n:'Själaslukaren',d:'Kallar på skuggor med jämna mellanrum. Döda dem innan de blir för många.'},{id:'raid:3',n:'Ärkedemonen',d:'Blir farligare under 60 % liv och rasar under 30 %. Fler cirklar ju närmare döden.'}]},
 {n:'Isdrottningens palats',z:'raid2',lv:'Raid · 3 bossar · nivå 58+',d:'Tre bossar i rad i det frusna palatset bakom Isborgen.',b:[{id:'raid2:b0',n:'Frostväktaren',d:'Stark närstridsboss med vakter.'},{id:'raid2:b1',n:'Isvävaren',d:'Snabb och svår att hålla fast.'},{id:'raid2:b2',n:'Isdrottningen',d:'Palatsets härskarinna. Släpper delar av det legendariska setet.'}]},
 {n:'Nidhöggs näste',z:'drake',lv:'Raid · 1 boss · nivå 58+',d:'Draken som gnager på världens rötter. Portalen finns i Eldfjället.',b:[{id:'nid',n:'Nidhögg',d:'Fem faser: eldandning, klor som staplas på tanken (byt tank), istappar från taket, pentagram av eld, rök, grönt slem, förstening i 20 s och han förvandlas till någon i gruppen. Rasar efter 8 minuter.'}]}];
const lkWeek=()=>weekKey();
function lkHas(id){return!!(hero.lk2&&hero.lk2.w===lkWeek()&&hero.lk2.b.includes(id))}
function lkTake(id){if(!hero.lk2||hero.lk2.w!==lkWeek())hero.lk2={w:lkWeek(),b:[]};if(hero.lk2.b.includes(id)){msg('Du har redan lootat den här bossen den här veckan · låset släpps på måndag');return false}hero.lk2.b.push(id);dirty=1;return true}
function namedDrop(id,lv,x,y){const L=NAMED[id];if(!L)return;const [n,s,b]=L[Math.random()*L.length|0];let it=admMk(s,b,4,lv,n);it.named=1;it=fixItem(it)||it;const a=Math.random()*6.28;loot.push({x:(x||P.x)+Math.cos(a)*60,y:(y||P.y)+50+Math.sin(a)*30,k:'sak',it});setTimeout(()=>msg('Namngivet föremål: '+n+'!'),1800)}
{const _rrL=raReward;raReward=function(k){const id='raid:'+k.i;if(!lkTake(id))return;_rrL(k);const m=RAM[k.i];namedDrop(id,Math.max(26,hero.lvl)+DIFF[k.df].ilv+6*(k.n-1)+2,m&&m.x,m&&m.y)}}
{const _drL=drReward;drReward=function(){if(Z.z!=='drake')return;if(!lkTake('nid')){cntAdd('nid');return}_drL();namedDrop('nid',Math.max(60,hero.lvl)+6,DM.x,DM.y)}}
function lkRaid2(cid,m){if(!lkTake(cid))return false;namedDrop(cid,Math.max(60,hero.lvl)+4,m.x,m.y);return true}
function jrnTp(inst){const from={raid:'stad',raid2:'borg',drake:'vulkan'}[inst];if(!from)return;if(!canTp())return;const zn=getZone(from),p=zn.portals.find(q=>q.to===inst);if(!p){msg('Hittar inte ingången');return}
 const s=openSpot(zn,p.x,p.y+70)||{x:p.x,y:p.y+70};closePnl();chan={k:'mtp',to:{z:from,x:s.x,y:s.y},t:3,m:3,x:P.x,y:P.y};fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#5ab0ff',t:.6,m:.6});msg('Teleporterar till ingången till '+ZN[inst]+'…')}
function jrnDaysLeft(){const d=new Date(),day=(d.getDay()+6)%7;return 7-day}
PANELS.journal=T2=>{T2.textContent='Dungeon Journal';pnlB.append(Pp('Alla raider, deras bossar och vad de kan släppa. Varje boss ger loot en gång per vecka. Låsen släpps på måndag (om '+jrnDaysLeft()+' dagar).','small'));
 for(const r of JRN){pnlB.append(H3(r.n),Pp(r.lv+' · '+r.d,'small'),el('div',{className:'row',style:'margin:2px 0 6px'},Bt('Teleportera till ingången',()=>jrnTp(r.z),'gold')));
  pnlB.append(el('div',{className:'jgrid'},...r.b.map(b=>el('div',{className:'jcard'+(lkHas(b.id)?' done':'')},el('div',{className:'jh'},el('b',{textContent:b.n}),el('em',{textContent:lkHas(b.id)?'✓ Lootad denna vecka':'Tillgänglig'})),el('div',{className:'jd',textContent:b.d}),
   el('div',{className:'jl'},...(NAMED[b.id]||[]).map(([n,s])=>el('span',{textContent:n+' · '+SLN[s],style:'color:'+RAR[4].c})))))))}};
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='l'&&!e.ctrlKey){e.preventDefault();if(pnlK==='journal')closePnl();else openPnl('journal')}},true);
/* ---------- uppdatering ---------- */
function mobTop(){if(document.body.classList.contains('pc'))return;const e=document.querySelector('.evt'),b=e&&e.offsetParent?e.getBoundingClientRect().bottom:90,top=Math.round(Math.max(70,b+6))+'px';for(const id of ['#partyF','#meterF']){const f=$(id);if(f&&!f.hidden&&f.style.top!==top)f.style.top=top}}
{const _uB6=update;update=function(dt,now){_uB6(dt,now);try{tgtUI()}catch(e){}try{pfUI();mobTop();mtWrapEmit();if(now-(mtUI._t||0)>250){mtUI._t=now;mtUI()}/* skademätaren bygger om DOM:en — 4 ggr/s räcker, direktanrop (K/tabb/↺) går fortfarande direkt */;if(allyF&&allyF!=='me'&&!peers.has(allyF))allyF=null}catch(e){}}}
{const _trB6=travel;travel=function(to,o){const r=_trB6(to,o);TGT=null;tgtUI(true);return r}}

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
 for(const s of SETSLOTS)out.push(mkSet('l',s,lv,cls));out.push(mkSet('l','vapen',lv,cls));out.push(mkImmortal());
 return out.map(it=>fixItem(it)||it)}
for(const c of Object.keys(CL)){PANELS['gmv_'+c]=T2=>{T2.textContent=CL[c].n+'-förrådet';if(!isAdmin()){pnlB.append(Pp('Bara för admins.'));return}
 const items=gmGear(c);pnlB.append(Pp('Toppgrejer för '+CL[c].n+' på nivå '+GMLV()+'. Allt är gratis för admins.'+(c==='krigare'||c==='paladin'?' Sköldarna ligger först i listan.':'')+(hero.cls!==c?' Obs: du spelar '+CL[hero.cls].n+', så vissa föremål passar inte din klass.':''),'small'));
 pnlB.append(el('div',{className:'row'},Bt('Utrusta allt direkt',()=>{const g2=gmGear(c);for(const it of g2){if(it.s==='skold'){if((hero.cls==='krigare'||hero.cls==='paladin')&&(!hero.eq.skold||it.r>hero.eq.skold.r))hero.eq.skold=it;continue}if(SLOTS.includes(it.s)&&!(it.set==='l'&&hero.eq[it.s]&&hero.eq[it.s].set==='l'))hero.eq[it.s]=it}recalc();LK=look();LKF=lkFull();P.hp=S.mhp;P.mp=S.mmp;dirty=1;msg('Fullt utrustad med toppgrejer');renderPnl()},'gold'),Bt('Fyll på drycker',()=>{hero.pots=Math.max(hero.pots,99);dirty=1;msg('99 drycker')})));
 pnlB.append(el('div',{className:'list'},...items.map(it=>{const row=LI(it.n,SLN[it.s]+' · nivå '+it.lv+' · '+RAR[it.r].n+(it.set?' · set':''),RAR[it.r].c);row.append(Bt('Ta',()=>{if(!bagAdd(it)){msg('Väskan är full');return}dirty=1;msg('La '+it.n+' i väskan');row.remove()}));return row})))}}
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

/* =================== grafik: ljus, väder, partiklar, animationer och gränssnitt =================== */
const GFX={lv:2,ftA:16,lowT:0,hiT:0,lastNow:0,wp:[],dec:[],amb:[],crit:[],lights:[],alive:new Set(),z:'',gust:0,gustT:0,gustTo:0,wet:0,flash:0,boltT:12,card:null,seen:new Set(),hurtT:0,lvlT:0,lvl0:0,swc0:0,abEl:'',abElT:0,camX0:0,camY0:0,stepT:0,mdT:0,foot:{},bloomC:null,fogC:null,beamC:{},redC:null,grainC:null,px:{}};
let GFX_EX='';
const isPC=()=>document.body.classList.contains('pc');
// kvalitet: 0 låg, 1 medel, 2 hög, 3 ultra. Auto = medel på mobil, hög på dator, sänks om spelet hackar
var GQ=function(){if(typeof SETG==='undefined')return 1;const m=SETG.fxm;if(m==='lo'||SETG.lowfx)return 0;if(m==='ul')return 3;if(m==='hi')return 2;if(m==='me')return 1;return Math.min(PTIER[pTier()].i,isPC()?2:1)};/* adaptiva partiklar: Auto följer FPS-nivån, tak som förut per enhet */
function gfxDPR(){if(typeof SETG==='undefined')return 2;if(SETG.lowfx)return 1.25;if(SETG.bsp==='pa')return 1.5;if(SETG.fxm==='ul')return 3;
 /* Surfplatta (Robin 2026-12-15) + gammal laptop (2026-12-22): i Auto
    takas DPR efter canvaspixlar på ALLA enheter — touch ~2,8 Mpx
    (Pad 6 1440x900/DPR2 ritade 5,2 Mpx), PC/laptop ~2,0 Mpx (Windows-
    skalning 125-150 % ritade full fysisk upplösning). Mobilens lilla
    canvas når aldrig taket, manuella nivåer (hi/me) behåller DPR 2
    som förut. Medium-nivån i Auto (<45 fps) sänker dessutom DPR till
    max 1,5 redan där. */
 let cap=2;
 try{if(typeof pMode==='function'&&pMode()==='auto'){
  const px=innerWidth*innerHeight,budget=navigator.maxTouchPoints>0?2.8e6:2.0e6;
  if(px>0)cap=Math.min(cap,Math.max(1,Math.sqrt(budget/px)));
  if(pTier()==='me')cap=Math.min(cap,1.5);
  if(typeof thermDPRCap==='function')cap=Math.min(cap,thermDPRCap());/* termisk regulator */
 }}catch(e){}
 return cap}
const GCAP=[0,140,300,450];
const ghash=(x,y)=>(((x*73856093)^(y*19349663))>>>0);
const GZTH={aska:{g:'#ffcf8a',ga:.07,amb:'leaf',crit:'fjaril',rays:1,out:1},frost:{g:'#9fd8ff',ga:.1,amb:'snow',crit:'fagel',snow:1,out:1},borg:{g:'#a8d8ff',ga:.1,amb:'snow',snow:1,out:1},helv:{g:'#ff6a3a',ga:.1,amb:'ember',lava:1,out:1},vulkan:{g:'#ff7a2a',ga:.1,amb:'ember',lava:1,out:1},drake:{g:'#ff5a2a',ga:.1,amb:'ember',lava:1,dung:1},trask:{g:'#8fd07a',ga:.09,amb:'firefly',crit:'eldfluga',fog:1,fogA:.25,out:1},oken:{g:'#ffcf7a',ga:.09,amb:'sand',crit:'fagel',sand:1,out:1},sjunken:{g:'#5ad0c8',ga:.1,amb:'bubble',rays:1,out:1},himmel:{g:'#efe6ff',ga:.05,amb:'cloud',crit:'fagel',out:1,wind:1},stad:{g:'#ffe0b0',ga:.05,amb:'leaf',crit:'duva',out:1},gmo:{g:'#a0f0ff',ga:.05,crit:'fjaril',amb:'leaf',out:1},bg:{g:'#ffd0a0',ga:.06,amb:'dust',out:1},larena:{g:'#ffd0a0',ga:.05,amb:'dust'}};
function gTheme(){const z=Z&&Z.z;if(!z)return{};if(Z.inside)return{g:'#ffd9a0',ga:.05,amb:'dust',dung:1};if(GZTH[z])return GZTH[z];if(/^dung|^raid|^torn/.test(z))return{g:'#8a9aff',ga:.08,amb:'dust',dung:1,fog:1};return{g:'#ffffff',ga:0,amb:'leaf',crit:'fjaril',out:1}}
const gOut=()=>{const t=gTheme();return!!t.out&&!Z.inside}
// cachade bilder
function gBeam(c){if(GFX.beamC[c])return GFX.beamC[c];const s=document.createElement('canvas');s.width=32;s.height=256;const x=s.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,32,256);
 const gh=x.createLinearGradient(0,0,32,0);gh.addColorStop(0,'rgba(0,0,0,1)');gh.addColorStop(.5,'rgba(0,0,0,0)');gh.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=gh;x.fillRect(0,0,32,256);return GFX.beamC[c]=s}
function gFog(){if(GFX.fogC)return GFX.fogC;const s=document.createElement('canvas');s.width=s.height=256;const x=s.getContext('2d');let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;
 for(let i=0;i<26;i++){const cx=R()*256,cy=R()*256,rr=30+R()*70;for(const ox of [-256,0,256])for(const oy of [-256,0,256]){const gr=x.createRadialGradient(cx+ox,cy+oy,0,cx+ox,cy+oy,rr);gr.addColorStop(0,'rgba(220,220,230,.22)');gr.addColorStop(1,'rgba(220,220,230,0)');x.fillStyle=gr;x.fillRect(cx+ox-rr,cy+oy-rr,rr*2,rr*2)}}return GFX.fogC=s}
function gRed(){const w=Math.round(W),h=Math.round(H);if(GFX.redC&&GFX.redC.width===w&&GFX.redC.height===h)return GFX.redC;const s=document.createElement('canvas');s.width=w;s.height=h;const x=s.getContext('2d'),gr=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.3,w/2,h/2,Math.max(w,h)*.7);gr.addColorStop(0,'rgba(140,0,0,0)');gr.addColorStop(1,'rgba(160,0,10,.85)');x.fillStyle=gr;x.fillRect(0,0,w,h);return GFX.redC=s}
function gGrain(){if(GFX.grainC)return GFX.grainC;const s=document.createElement('canvas');s.width=s.height=128;const x=s.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=120+Math.random()*100;d.data[i]=v;d.data[i+1]=v*.85;d.data[i+2]=v*.6;d.data[i+3]=40}x.putImageData(d,0,0);return GFX.grainC=s}

/* ---------- partiklar ---------- */
function gP(o){const q=GQ();/* slash/ring/rune/plus = vapen-/spelläsbarhet, skalas aldrig; övrig dekor följer partikelnivån */if(o.k!=='slash'&&o.k!=='ring'&&o.k!=='rune'&&o.k!=='plus'&&!pKeep())return;if(GFX.wp.length>=Math.round((GCAP[q]||110)*[1,.7,.45,.25][typeof thermLvl==='function'?thermLvl():0]))return;/* 6 partikelbudget efter värme */const p=poolGet('wp');p.vx=0;p.vy=0;p.g=0;p.t=.6;p.m=.6;p.s=3;p.c='#fff';p.k='dot';p.r=0;p.vr=0;p.lt=0;Object.assign(p,o);GFX.wp.push(p)}
function gLight(x,y,r,c,a){if(GFX.lights.length>=[24,16,10,6][typeof thermLvl==='function'?thermLvl():0])return;/* 6 ljusbudget */const o=poolGet('lights');o.x=x;o.y=y;o.r=r;o.c=c;o.a=a;GFX.lights.push(o)}
function gDec(o){const q=GQ();if(!q)return;if(o.k!=='corpse'&&!pKeep())return;if(GFX.dec.length>(q>=2?60:30))poolRel('dec',GFX.dec.shift());const d=poolGet('dec');d.t=10;d.m=10;d.a=0;d.r=10;Object.assign(d,o);GFX.dec.push(d)}
function gElFx(x,y,el,n){const E=ELC[el]||ELC.phys,R=Math.random;n=Math.max(1,pCount(n||6));
 for(let i=0;i<n;i++){const a=R()*6.28,sp=40+R()*110;
  if(el==='fire')gP({x,y,vx:Math.cos(a)*sp*.5,vy:-40-R()*90,t:.5+R()*.4,c:E[R()<.5?0:1],s:2+R()*2,glow:1});
  else if(el==='frost')gP({x,y,vx:Math.cos(a)*sp,vy:-60-R()*60,g:420,t:.6,c:E[R()<.5?0:1],k:'shard',s:3+R()*3,r:a,vr:(R()-.5)*12});
  else if(el==='poison'||el==='nature')gP({x,y,vx:Math.cos(a)*sp*.5,vy:-50-R()*60,g:380,t:.7,c:E[1],k:el==='nature'?'leaf':'drop',s:2.5+R()*1.5,r:a,vr:(R()-.5)*8});
  else if(el==='shadow'||el==='fel')gP({x:x+(R()-.5)*20,y,vx:(R()-.5)*30,vy:-30-R()*40,t:.9,c:E[1],s:4+R()*3,glow:1,k:'wisp'});
  else if(el==='holy')gP({x:x+(R()-.5)*24,y,vx:(R()-.5)*20,vy:-50-R()*50,t:.8,c:E[R()<.5?0:1],s:2+R()*2,glow:1,k:'star'});
  else if(el==='arcane'){if(i===0)gP({x,y,t:.45,c:E[1],k:'rune',s:30});gP({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.6,t:.4,c:E[0],s:2,glow:1})}
  else if(el==='blood')gP({x,y,vx:Math.cos(a)*sp*.6,vy:-60-R()*70,g:500,t:.6,c:E[2],k:'drop',s:2.4});
  else gP({x,y,vx:Math.cos(a)*sp*.6,vy:-40-R()*60,g:380,t:.5,c:E[2],k:'sq',s:2+R()*2})}}
function gStep(dt){for(const p of GFX.wp){p.t-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.k==='wisp'){p.vx*=.97;p.x+=Math.sin(p.t*9)*.4}}poolSweep('wp',GFX.wp,p=>p.t>0);
 for(const d of GFX.dec)d.t-=dt;poolSweep('dec',GFX.dec,d=>d.t>0)}
function gDrawP(tm){if(!GFX.wp.length)return;g.save();
 for(const p of GFX.wp){const a=Math.max(0,Math.min(1,p.t/p.m*1.6));if(p.glow){g.globalCompositeOperation='lighter';g.globalAlpha=a*.9;const r=p.s*4;g.drawImage(spr(p.c),p.x-r,p.y-r,r*2,r*2);g.globalCompositeOperation='source-over';continue}
  g.globalAlpha=a;g.fillStyle=p.c;g.strokeStyle=p.c;
  if(p.k==='shard'){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.beginPath();g.moveTo(0,-p.s);g.lineTo(p.s*.4,0);g.lineTo(0,p.s);g.lineTo(-p.s*.4,0);g.closePath();g.fill();g.restore()}
  else if(p.k==='leaf'){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.beginPath();g.ellipse(0,0,p.s*1.4,p.s*.6,0,0,7);g.fill();g.restore()}
  else if(p.k==='drop'){g.beginPath();g.ellipse(p.x,p.y,p.s*.7,p.s,0,0,7);g.fill()}
  else if(p.k==='star'){g.globalCompositeOperation='lighter';g.lineWidth=1.3;const s=p.s*1.6*a;g.beginPath();g.moveTo(p.x-s,p.y);g.lineTo(p.x+s,p.y);g.moveTo(p.x,p.y-s);g.lineTo(p.x,p.y+s);g.stroke();g.globalCompositeOperation='source-over'}
  else if(p.k==='rune'){const r=p.s*(1.2-p.t/p.m*.5);g.lineWidth=2;g.save();g.translate(p.x,p.y);g.scale(1,.6);g.beginPath();g.arc(0,0,r,0,7);g.stroke();for(let i=0;i<6;i++){const aa=i/6*6.28+tm*2;g.fillRect(Math.cos(aa)*r-2,Math.sin(aa)*r-2,4,4)}g.restore()}
  else if(p.k==='ring'){const r=p.s*(1.25-p.t/p.m);g.lineWidth=2.5;g.beginPath();g.ellipse(p.x,p.y,r,r*.55,0,0,7);g.stroke()}
  else if(p.k==='plus'){g.font='900 '+Math.round(p.s*4)+'px sans-serif';g.textAlign='center';g.fillText('+',p.x,p.y)}
  else if(p.k==='slash'){g.lineWidth=2.6*a;g.lineCap='round';g.beginPath();g.moveTo(p.x-Math.cos(p.r)*p.s,p.y-Math.sin(p.r)*p.s*.6);g.lineTo(p.x+Math.cos(p.r)*p.s,p.y+Math.sin(p.r)*p.s*.6);g.stroke()}
  else if(p.k==='bubble'){g.lineWidth=1.4;g.beginPath();g.arc(p.x,p.y,p.s*(1+(1-p.t/p.m)*.5),0,7);g.stroke()}
  else if(p.k==='splash'){const r=p.s*(1.3-p.t/p.m);g.lineWidth=1.2;g.beginPath();g.ellipse(p.x,p.y,r,r*.45,0,0,7);g.stroke()}
  else g.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
 g.restore()}

/* ---------- golvet: pölar, snö, fotspår, lik, vatten, lava, telegrafer ---------- */
// Spegla bara det som är ovanför ytan. Klipp varje våg mot vattnets rutor.
let waterMirror,waterWaves;
function drawWaterReflection(tm,q){
 const look=worldHeroLook(LKF),swim=look.sw&&!look.mo&&!look.gx&&look.rl==null&&!look.em&&!look.fo;
 if(look.mo||look.fo||look.ins||(!swim&&q<2))return;
 const x=P.x,y=P.y,line=y-(swim?14*(RC[hero.race]?.sh||1):0);
 const tx=Math.floor(x/T),ty=Math.floor(line/T);
 if(!swim&&Z.M[Math.floor((y+T*.55)/T)*Z.N+tx]!==3)return;
 if(!waterMirror){
  const canvas=document.createElement('canvas');canvas.width=160;canvas.height=112;
  waterMirror=canvas.getContext('2d');
  waterWaves=canvas.cloneNode().getContext('2d');
 }
 const screen=g;
 try{
  g=waterMirror;g.clearRect(0,0,160,112);g.save();
  g.translate(80,0);g.scale(1,-1);
  drawPhonePoseHero(0,y-line,hero.cls,hero.race,{...look,au:null,reflection:1},P._baseFacing??P.face,P.walk,P.swing,P.spin,0,false,tm,null);
 }finally{waterMirror.restore();g=screen}
 g.save();g.beginPath();
 for(let row=ty;row<=Math.floor((line+112)/T);row++)for(let col=tx-2;col<=tx+2;col++){
  if(col>=0&&col<Z.N&&Z.M[row*Z.N+col]===3)g.rect(col*T,row*T,T,T);
 }
 g.clip();
 const step=q>1?2:4;
 waterWaves.clearRect(0,0,160,112);
 for(let v=0;v<108;v+=step){
  const wave=Math.sin(v*.34-tm*4)+.48*Math.sin(v*.72+tm*3);
  waterWaves.globalAlpha=.48*(1-v/110);
  waterWaves.drawImage(waterMirror.canvas,0,v,160,step,wave*Math.min(1.6,v*.05),v,160,step);
 }
 g.drawImage(waterWaves.canvas,x-80,line,160,104);
 g.restore();
}
function gfxFloor(x0,x1,y0,y1,tm){const q=GQ();if(!q||!Z||!Z.M)return;const N=Z.N,M=Z.M,th=gTheme(),w=weather();
 // lik, blod, fotspår, sprickor
 for(const d of GFX.dec){const a=Math.min(1,d.t/Math.min(2.5,d.m));g.globalAlpha=a;
  if(d.k==='foot'){g.save();g.translate(d.x,d.y);g.rotate(d.a);g.fillStyle=d.c||'rgba(60,70,90,.35)';g.beginPath();g.ellipse(0,0,3.8,2.2,0,0,7);g.fill();g.restore()}
  else if(d.k==='blood'){g.fillStyle=d.c||'rgba(90,8,12,.55)';g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*.45,0,0,7);g.fill();g.beginPath();g.ellipse(d.x+d.r*.8,d.y+1,d.r*.3,d.r*.15,0,0,7);g.fill()}
  else if(d.k==='corpse'){g.fillStyle='rgba(20,10,10,.45)';g.beginPath();g.ellipse(d.x,d.y,d.r*1.2,d.r*.45,0,0,7);g.fill();g.fillStyle=d.c;g.globalAlpha=a*.55;g.beginPath();g.ellipse(d.x-d.r*.2,d.y-2,d.r*.8,d.r*.32,.2,0,7);g.fill();g.strokeStyle='#e8e1cfaa';g.lineWidth=1.6;g.beginPath();g.moveTo(d.x-d.r*.5,d.y-1);g.lineTo(d.x+d.r*.3,d.y-4);g.moveTo(d.x+d.r*.1,d.y+1);g.lineTo(d.x+d.r*.6,d.y-2);g.stroke()}
  else if(d.k==='crack'){g.strokeStyle='rgba(20,12,8,.7)';g.lineWidth=2;g.beginPath();for(let i=0;i<6;i++){const aa=d.a+i*1.05;g.moveTo(d.x,d.y);g.lineTo(d.x+Math.cos(aa)*d.r,d.y+Math.sin(aa)*d.r*.5)}g.stroke()}}
 g.globalAlpha=1;
 // pölar efter regn, snödrivor
 const wetA=GFX.wet,snowy=th.snow||(w&&w.k==='sno');
 if(wetA>.05||snowy){for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(M[ty*N+tx]!==0)continue;const h=ghash(tx,ty);
  if(wetA>.05&&h%19===0){const cx=(tx+.5)*T+(h%13-6),cy=(ty+.5)*T+(h%7-3),rw=18+h%14;g.globalAlpha=wetA*.55;g.fillStyle='#1a2a3a';g.beginPath();g.ellipse(cx,cy,rw,rw*.42,0,0,7);g.fill();g.globalAlpha=wetA*.35;g.strokeStyle='#cfe8ff';g.lineWidth=1;const rp=((tm*.8+h%10/10)%1);g.beginPath();g.ellipse(cx,cy,rw*rp,rw*.42*rp,0,0,7);g.stroke();g.fillStyle='#9fc8ff';g.globalAlpha=wetA*.25;g.beginPath();g.ellipse(cx-rw*.3,cy-2,rw*.35,2,0,0,7);g.fill()}
  if(snowy&&h%11===0){const cx=(tx+.5)*T+(h%17-8),cy=(ty+.5)*T+(h%9-4),rw=14+h%18;g.globalAlpha=.3;g.fillStyle='#f4f8ff';g.beginPath();g.ellipse(cx,cy,rw,rw*.38,0,0,7);g.fill();g.globalAlpha=.25;g.fillStyle='#c8d8f0';g.beginPath();g.ellipse(cx+2,cy+2,rw*.8,rw*.25,0,0,7);g.fill()}}g.globalAlpha=1}
 // vatten: skum vid kanterna och glitter; lava: bubblor
 const lava=!!th.lava;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(M[ty*N+tx]!==3)continue;const sx=tx*T,sy=ty*T,h=ghash(tx,ty);
  if(lava){g.globalCompositeOperation='lighter';g.globalAlpha=.18+.1*Math.sin(tm*2+h%9);g.drawImage(spr('#ff6a1e'),sx-T*.2,sy-T*.2,T*1.4,T*1.4);g.globalCompositeOperation='source-over';g.globalAlpha=1;
   if(Math.random()<.012*q)gP({x:sx+Math.random()*T,y:sy+Math.random()*T,vy:-6,t:.8,m:.8,c:'#ffb04a',k:'bubble',s:2+Math.random()*3});if(Math.random()<.006*q)gP({x:sx+Math.random()*T,y:sy+T*.5,vx:(Math.random()-.5)*20,vy:-70-Math.random()*60,g:60,t:1,c:'#ffcf6a',s:2,glow:1});continue}
  if(q<1)continue;const land=(dx,dy)=>{const v=M[(ty+dy)*N+tx+dx];return v!==3&&v!=null};g.strokeStyle='rgba(255,255,255,'+(.3+.15*Math.sin(tm*2+h))+')';g.lineWidth=2;
  const wv=k=>Math.sin(tm*2.4+k+h)*2.5;
  if(ty>0&&land(0,-1)){g.beginPath();g.moveTo(sx,sy+3+wv(0));g.quadraticCurveTo(sx+T/2,sy+6+wv(1),sx+T,sy+3+wv(2));g.stroke()}
  if(ty<N-1&&land(0,1)){g.beginPath();g.moveTo(sx,sy+T-4+wv(3));g.quadraticCurveTo(sx+T/2,sy+T-7+wv(4),sx+T,sy+T-4+wv(5));g.stroke()}
  if(tx>0&&land(-1,0)){g.beginPath();g.moveTo(sx+3+wv(6),sy);g.quadraticCurveTo(sx+6+wv(7),sy+T/2,sx+3+wv(8),sy+T);g.stroke()}
  if(tx<N-1&&land(1,0)){g.beginPath();g.moveTo(sx+T-3+wv(9),sy);g.quadraticCurveTo(sx+T-6+wv(1),sy+T/2,sx+T-3+wv(2),sy+T);g.stroke()}
  if(Math.random()<.01*q)gP({x:sx+Math.random()*T,y:sy+Math.random()*T,t:.5,m:.5,c:'#ffffff',k:'star',s:2})}
 if(!lava&&!P.dead&&!P.boat&&!P.lh)drawWaterReflection(tm,q);
 // telegrafer fylls upp
 try{const now=performance.now();if(Z.z==='drake'&&typeof DEV!=='undefined')for(const e of DEV.values()){if(now>=e.at)continue;const tot=(e.k==='ring'?1.8:e.k==='ice'?2:0);if(!tot)continue;const p=Math.max(0,Math.min(1,1-(e.at-now)/1000/tot));g.fillStyle=e.k==='ice'?'rgba(160,220,255,.22)':'rgba(255,60,30,.25)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill()}
  if(Z.z==='raid'&&typeof raAoe!=='undefined')for(const a of raAoe.values()){if(a.done||a.bz||now>=a.at)continue;const p=Math.max(0,Math.min(1,1-(a.at-now)/1600));g.strokeStyle=a.c||'#ff3a2a';g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78,47,0,0,7);g.stroke();g.fillStyle=(a.c||'#ff3a2a')+'44';g.beginPath();g.ellipse(a.x,a.y,78*p,47*p,0,0,7);g.fill()}}catch(e){}}

/* ---------- världen ovanpå: partiklar, kritter, projektilspår, lootstrålar ---------- */
function gfxWorld(tm){const q=GQ();if(!q)return;
 // projektilspår
 try{if(typeof shots!=='undefined')for(const s of shots){if(!s._tr||s._tr.length<2)continue;const e=typeof shotEl==='function'?shotEl(s):null,c=e&&ELC[e]?ELC[e][1]:'#e8f0ff';g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=1;i<s._tr.length;i++){const a=i/s._tr.length;g.globalAlpha=a*.55;g.strokeStyle=c;g.lineWidth=(e?6:2.5)*a;g.beginPath();g.moveTo(s._tr[i-1][0],s._tr[i-1][1]);g.lineTo(s._tr[i][0],s._tr[i][1]);g.stroke()}g.restore()}}catch(e){}
 gDrawP(tm);
 // kritter
 for(const c of GFX.crit){g.save();g.translate(c.x,c.y-c.h);const fl=Math.sin(tm*(c.flee?26:14)+c.ph);
  if(c.k==='fjaril'){g.fillStyle=c.c;for(const s of [-1,1]){g.beginPath();g.ellipse(s*3*Math.abs(fl),0,4*Math.abs(fl)+.5,3,s*.4,0,7);g.fill()}g.fillStyle='#2a1a10';g.fillRect(-.6,-2.5,1.2,5)}
  else if(c.k==='fagel'||c.k==='duva'){const col=c.k==='duva'?'#8a8a94':'#2a2a30';g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(-8,-fl*4);g.quadraticCurveTo(-3,-2,0,0);g.quadraticCurveTo(3,-2,8,-fl*4);g.stroke();if(c.h<4){g.fillStyle=col;g.beginPath();g.ellipse(0,0,5,3.2,0,0,7);g.fill();g.beginPath();g.arc(c.vx<0?-4:4,-2.5,2.2,0,7);g.fill()}}
  else if(c.k==='eldfluga'){g.globalCompositeOperation='lighter';g.globalAlpha=.5+.5*Math.sin(tm*4+c.ph);g.drawImage(spr('#d8ff6a'),-10,-10,20,20)}
  g.restore()}
 // ljuskällor från vapen samlas här och ritas i ljuspasset
}
{const _dl=drawLoot;drawLoot=function(l){_dl(l);if(!l||l.k!=='sak'||!l.it||GQ()<1)return;const r=l.it.r|0;if(r<2)return;const tm=performance.now()/1000;let c=RAR[r].c;if(r>=5)c='hsl('+((tm*90)%360)+',80%,70%)';
 g.save();g.translate(l.x,l.y);g.globalCompositeOperation='lighter';const h=150+r*45,w=10+r*5,pul=.55+.25*Math.sin(tm*3+l.x);g.globalAlpha=pul;g.drawImage(gBeam(r>=5?'#e7a6ff':c),-w/2,-h,w,h);g.globalAlpha=pul*.7;g.drawImage(spr(r>=5?'#e7a6ff':c),-26,-14,52,28);
 g.globalCompositeOperation='source-over';g.globalAlpha=.8;g.strokeStyle=c;g.lineWidth=1.5;const rr=14+((tm*1.2)%1)*14;g.globalAlpha=1-((tm*1.2)%1);g.beginPath();g.ellipse(0,0,rr,rr*.45,0,0,7);g.stroke();g.restore();
 if(Math.random()<.08)gP({x:l.x+(Math.random()-.5)*w,y:l.y-Math.random()*h*.6,vy:-30,t:.8,c,s:2,glow:1});gLight(l.x,l.y-20,70+r*15,c,.35)}}

/* ---------- ljus och atmosfär (skärmen) ---------- */
function gfxLight(){const q=GQ();if(!q||!Z)return;const th=gTheme(),tm=performance.now()/1000;
 g.save();g.translate(-camX,-camY);g.globalCompositeOperation='lighter';
 const night=gOut()&&isNight();if(th.dung||night){g.globalAlpha=night?.2:.14;g.drawImage(spr('#ffcf8a'),P.x-200,P.y-30-160,400,320)}
 for(const f of fx){if(f.k!=='boom'&&f.k!=='shock'&&f.k!=='pillar')continue;const p=f.t/f.m,c=f.c==='frost'?'#7fd0ff':typeof f.c==='string'&&f.c.startsWith('#')?f.c:'#ff8a2a',r=(f.r||60)*2.4;g.globalAlpha=p*.5;g.drawImage(spr(c),f.x-r,f.y-r*.8,r*2,r*1.6)}
 for(const l of GFX.lights){g.globalAlpha=l.a||.4;g.drawImage(spr(l.c),l.x-l.r,l.y-l.r*.8,l.r*2,l.r*1.6)}
 g.restore();poolClear('lights',GFX.lights);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 // bloom (hög kvalitet): förminskad kopia av bilden ovanpå med 'screen'
 if(q>=3){/* bloom bara Ultra (2026-12-22): Auto-PC (q<=2) slipper fullskärmspasset */try{const cw=cv.width,ch=cv.height,bw=Math.max(32,cw>>3),bh=Math.max(18,ch>>3);if(!GFX.bloomC||GFX.bloomC.width!==bw||GFX.bloomC.height!==bh){GFX.bloomC=document.createElement('canvas');GFX.bloomC.width=bw;GFX.bloomC.height=bh}
  const bx=GFX.bloomC.getContext('2d');bx.globalCompositeOperation='copy';bx.filter='brightness(.75) contrast(2.2)';bx.drawImage(cv,0,0,bw,bh);bx.filter='none';
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=.32;g.imageSmoothingEnabled=true;g.drawImage(GFX.bloomC,0,0,cw,ch);g.restore()}catch(e){}}
 // färgton per zon + dygnet. 2: på Low/Medium (eller termisk nivå>=1)
 // slås de två fullskärmspassen ihop till ETT soft-light-pass med
 // dygnsfärgen (starkast) och summerad alpha — en fullskärmsfill mindre
 // per frame. High/Ultra ritar exakt som förut.
 {let dc=null,da=0,dop='soft-light';
  if(gOut()){const p=dayPhase();if(p>.5&&p<.62){dc='#ff8a3a';da=Math.sin((p-.5)/.12*Math.PI)*.35}else if(p>=.62&&p<.97){dc='#3a4a8a';da=.22*Math.min(1,(p-.62)/.04,(.97-p)/.04);dop='multiply'}else if(p>=.97||p<.06){dc='#ff9ab0';const u=p>=.97?(p-.97)/.09:(p+.03)/.09;da=Math.sin(Math.min(1,u)*Math.PI)*.3}}
  const za=th.ga?Math.min(.5,th.ga*3):0,merge=q<=1||(typeof thermLvl==='function'&&thermLvl()>=1);
  if(merge){const c=dc&&da>.01?dc:(za?th.g:null),a=Math.min(.55,za+(dc?da:0));
   if(c&&a>.01){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()}}
  else{
   if(za){g.save();g.globalCompositeOperation='soft-light';g.globalAlpha=za;g.fillStyle=th.g;g.fillRect(0,0,W,H);g.restore()}
   if(dc&&da>.01){g.save();g.globalCompositeOperation=dop;g.globalAlpha=da;g.fillStyle=dc;g.fillRect(0,0,W,H);g.restore()}}}
 // volymetrisk dimma
 if(th.fog||th.dung){const fc=gFog(),ox=(((-camX*.6+tm*9)%256)+256)%256,oy=(((-camY*.6+tm*3)%256)+256)%256,fa=th.fogA??(th.dung?.5:.6);g.save();g.globalAlpha=fa;for(let x=ox-256;x<W;x+=256)for(let y=oy-256;y<H;y+=256)g.drawImage(fc,x,y);
  if(q>=2&&!(typeof thermLvl==='function'&&thermLvl()>=2)){const ox2=(((-camX*.85-tm*6)%256)+256)%256;g.globalAlpha=fa*.58;for(let x=ox2-256;x<W;x+=256)for(let y=oy-256;y<H;y+=256)g.drawImage(fc,x,y+40)}g.restore()}
 // ljusstrålar (skog, ruiner, dungeons)
 if((th.rays&&gOut()&&!isNight())||th.dung){g.save();g.globalCompositeOperation='lighter';const n=q>=2?5:3,col=th.dung?'#bcc8ff':th.rays&&Z.z==='sjunken'?'#9ff0e8':'#ffe6b0',bm=gBeam(col);
  for(let i=0;i<n;i++){const base=((i*347-camX*(th.dung?.9:.35))%(W+500)+W+500)%(W+500)-250,wd=50+(i*37)%70,a=(.05+.035*Math.sin(tm*.6+i*1.7))*(th.dung?1.2:1);g.globalAlpha=a;g.save();g.translate(base,-20);g.rotate(-.38);g.drawImage(bm,-wd/2,0,wd,H*1.5);g.restore()}g.restore()}
 // omgivningspartiklar
 gAmbDraw(tm);
 // vindstråk
 if(GFX.gust>.3&&gOut()){g.save();g.strokeStyle='rgba(255,255,255,'+((GFX.gust-.3)*.35)+')';g.lineWidth=1.2;for(let i=0;i<(q>=2?8:5);i++){const y=(i*97+Math.sin(i)*40)%H,x=((tm*520+i*233)%(W+300))-150;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40,y-6,x+90,y+Math.sin(tm*3+i)*6);g.stroke()}g.restore()}
 // blixt
 if(GFX.flash>0){g.save();g.globalAlpha=Math.min(.7,GFX.flash*.7);g.fillStyle='#eef4ff';g.fillRect(0,0,W,H);g.restore()}
 // rött i kanterna när du har lite liv
 if(hero&&P.dead<=0&&S&&P.hp<S.mhp*.35){const k=1-P.hp/(S.mhp*.35);g.save();g.globalAlpha=Math.min(.9,.2+k*(.6+.25*Math.sin(tm*6)));g.drawImage(gRed(),0,0,W,H);g.restore()}}
function gAmbDraw(tm){const q=GQ();if(!q||!GFX.amb.length)return;g.save();
 for(const a of GFX.amb){const al=Math.min(1,a.t*2,(a.m-a.t+.01)*3);g.globalAlpha=al*a.al;
  if(a.k==='leaf'){g.save();g.translate(a.x,a.y);g.rotate(a.r);g.scale(1,Math.sin(tm*3+a.ph));g.fillStyle=a.c;g.beginPath();g.ellipse(0,0,4,2,0,0,7);g.fill();g.restore()}
  else if(a.k==='ember'||a.k==='firefly'){g.globalCompositeOperation='lighter';const s=a.k==='firefly'?(.5+.5*Math.sin(tm*3+a.ph))*14:8;g.drawImage(spr(a.c),a.x-s,a.y-s,s*2,s*2);g.globalCompositeOperation='source-over'}
  else if(a.k==='snow'){g.fillStyle='#fff';g.beginPath();g.arc(a.x,a.y,a.s,0,7);g.fill()}
  else if(a.k==='sand'){g.strokeStyle=a.c;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x+14,a.y+1);g.stroke()}
  else if(a.k==='bubble'){g.strokeStyle='#bff0ff';g.lineWidth=1;g.beginPath();g.arc(a.x,a.y,a.s,0,7);g.stroke()}
  else if(a.k==='cloud'){g.drawImage(spr('#ffffff'),a.x-a.s*4,a.y-a.s*2,a.s*8,a.s*4)}
  else{g.fillStyle=a.c;g.fillRect(a.x,a.y,a.s,a.s)}}
 g.restore()}
function gAmbStep(dt){const q=GQ(),th=gTheme(),k=th.amb,R=Math.random;const want=!k?0:Math.round((q?[0,16,32,46][q]:16)*pScale()*(k==='cloud'?.25:1));
 const dx=camX-GFX.camX0,dy=camY-GFX.camY0;GFX.camX0=camX;GFX.camY0=camY;const jump=Math.abs(dx)>300||Math.abs(dy)>300;
 while(GFX.amb.length<want){const col={leaf:['#c8762a','#9a5a1a','#d8a03a','#6a8a2a'][R()*4|0],ember:R()<.5?'#ff9a2e':'#ffcf6a',firefly:'#d8ff6a',sand:'rgba(240,210,150,.6)',dust:'rgba(230,220,200,.5)',snow:'#fff',bubble:'#bff0ff',cloud:'#fff'}[k];
  const a2=poolGet('amb');a2.k=k;a2.x=R()*W;a2.y=k==='ember'||k==='bubble'?H+10:R()*H;a2.vx=0;a2.vy=0;a2.t=0;a2.m=4+R()*6;a2.c=col;a2.s=1+R()*2.4;a2.r=R()*6;a2.ph=R()*6;a2.al=k==='dust'?.5:k==='cloud'?.18:.85;GFX.amb.push(a2)}
 while(GFX.amb.length>want)poolRel('amb',GFX.amb.pop());
 for(const a of GFX.amb){a.t+=dt;const gst=GFX.gust*80;
  if(a.k==='leaf'){a.x+=(25+gst+Math.sin(a.t*2+a.ph)*20)*dt;a.y+=(28+Math.sin(a.t*3)*10)*dt;a.r+=dt*2}
  else if(a.k==='ember'){a.y-=(30+a.s*10)*dt;a.x+=(Math.sin(a.t*2+a.ph)*12+gst*.3)*dt}
  else if(a.k==='firefly'){a.x+=Math.sin(a.t*.7+a.ph)*18*dt;a.y+=Math.cos(a.t*.9+a.ph)*12*dt}
  else if(a.k==='snow'){a.y+=(25+a.s*12)*dt;a.x+=(Math.sin(a.t+a.ph)*10+gst*.5)*dt}
  else if(a.k==='sand'){a.x+=(160+gst*2)*dt;a.y+=Math.sin(a.t*3)*5*dt}
  else if(a.k==='bubble'){a.y-=(20+a.s*8)*dt;a.x+=Math.sin(a.t*3+a.ph)*8*dt}
  else if(a.k==='cloud'){a.x+=(8+gst*.2)*dt}
  else{a.x+=Math.sin(a.t*.5+a.ph)*6*dt;a.y+=(Math.cos(a.t*.4+a.ph)*5-3)*dt}
  if(!jump){a.x-=dx*.7;a.y-=dy*.7}
  if(a.t>a.m||a.x<-40||a.x>W+40||a.y<-40||a.y>H+40){a.t=0;a.m=4+R()*6;a.x=R()*W;a.y=a.k==='ember'||a.k==='bubble'?H+5:a.k==='snow'||a.k==='leaf'?-5:R()*H;if(a.k==='sand'||a.k==='cloud')a.x=-20}}}

/* ---------- uppdatering varje bildruta ---------- */
let gfxPrev=new Set();
function gfxUpdate(dt){if(!hero||!Z)return;const now=performance.now(),rdt=GFX.lastNow?Math.min(.1,(now-GFX.lastNow)/1000):dt;GFX.lastNow=now;
 // stabil bildfrekvens: sänk effekterna automatiskt om spelet hackar
 GFX.ftA=GFX.ftA*.95+rdt*1000*.05;/* adaptiva partiklar: FPS-nivån styrs av pTick (js/partiklar.js), GFX.lv används inte längre */
 const q=GQ(),th=gTheme(),w=weather(),R=Math.random;
 if(GFX.z!==Z.z){GFX.z=Z.z;poolClear('wp',GFX.wp);poolClear('dec',GFX.dec);poolClear('crit',GFX.crit);gfxPrev=new Set();GFX.seen=new Set();GFX.wet=0}
 gStep(dt);gAmbStep(rdt);
 GFX.hurtT=Math.max(0,GFX.hurtT-rdt);GFX.lvlT=Math.max(0,GFX.lvlT-rdt);GFX.abElT-=rdt;if(GFX.abElT<=0)GFX.abEl='';GFX.flash=Math.max(0,GFX.flash-rdt*3);
 if(GFX.lvl0&&hero.lvl>GFX.lvl0)GFX.lvlT=4;GFX.lvl0=hero.lvl;
 // vind
 GFX.gustT-=rdt;if(GFX.gustT<=0){GFX.gustT=5+R()*8;GFX.gustTo=gOut()?(th.wind||(w&&(w.k==='vind'||w.storm))?.5+R()*.5:R()<.4?R()*.8:0):0}GFX.gust+=(GFX.gustTo-GFX.gust)*Math.min(1,rdt*.8);
 // regn: blöta pölar, plask och blixtar
 const rain=w&&w.k==='regn';GFX.wet=Math.max(0,Math.min(1,GFX.wet+(rain?rdt/20:-rdt/60)));
 if(q&&rain){for(let i=0;i<q*2;i++){const x=camX+R()*W,y=camY+R()*H,tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]===0||Z.M[ty*Z.N+tx]===3)gP({x,y,t:.35,m:.35,c:'rgba(200,225,255,.7)',k:'splash',s:5+R()*4})}}
 if(gOut()&&(rain||(w&&w.storm))){GFX.boltT-=rdt;if(GFX.boltT<=0){GFX.boltT=9+R()*16;GFX.flash=1;try{const x=camX+R()*W,y=camY+R()*H*.7,pts=[];const sx=x+(R()-.5)*200,sy=y-520;for(let k=0;k<=10;k++){const t=k/10;pts.push([sx+(x-sx)*t+(R()-.5)*40*(1-t),sy+(y-sy)*t])}bolts.push({pts,t:.55})}catch(e){}setTimeout(gThunder,500+R()*1000)}}
 // fotspår i snö, sand och på blött golv
 if(q&&(th.snow||th.sand||(w&&w.k==='sno')||GFX.wet>.3)){const list=[[P,P.x,P.y,P.dead>0||(LKF&&LKF.mo)]];for(const p of peers.values())if(p.z===Z.z&&!p.dummy)list.push([p,p.x,p.y,p.dead||(p.lk&&p.lk.mo)]);
  for(const [o,x,y,skip] of list){if(skip)continue;const f=GFX.foot[o.id||'me']||(GFX.foot[o.id||'me']={x,y,s:1});const d=Math.hypot(x-f.x,y-f.y);if(d>400){f.x=x;f.y=y;continue}if(d>20){const a=Math.atan2(y-f.y,x-f.x);f.s=-f.s;const tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]===0)gDec({k:'foot',x:x+Math.cos(a+1.57)*4*f.s,y:y+2+Math.sin(a+1.57)*2*f.s,a,t:9,m:9,c:th.sand?'rgba(120,90,50,.3)':th.snow||(w&&w.k==='sno')?'rgba(90,110,150,.35)':'rgba(20,30,40,.25)'});f.x=x;f.y=y}}}
 // ridning: damm bakom hovarna, gnistor bakom flygande riddjur
 if(q&&LKF&&LKF.mo&&P.dead<=0){const o=GFX.foot.mount||(GFX.foot.mount={x:P.x,y:P.y});const d=Math.hypot(P.x-o.x,P.y-o.y);GFX.mdT-=rdt;if(d>2&&GFX.mdT<=0){GFX.mdT=.07;const fly=MOUNTS[LKF.mo]&&MOUNTS[LKF.mo].fly,a=Math.atan2(P.y-o.y,P.x-o.x);if(fly)gP({x:P.x-Math.cos(a)*20,y:P.y-30,vx:-Math.cos(a)*30,vy:10,t:.6,c:'#cfe8ff',s:2.4,glow:1});else{fxAdd({k:'dust',x:P.x-Math.cos(a)*22+(R()-.5)*10,y:P.y+2,t:.55,m:.55});if(R()<.3)fxAdd({k:'dust',x:P.x-Math.cos(a)*30,y:P.y+4,t:.7,m:.7})}}o.x=P.x;o.y=P.y}
 // projektilspår
 try{if(typeof shots!=='undefined')for(const s of shots){const tr=s._tr||(s._tr=[]);if(tr.length>=(q>=2?8:5)){const p=tr.shift();p[0]=s.x;p[1]=s.y-(s.h||18);tr.push(p)}else tr.push([s.x,s.y-(s.h||18)])}}catch(e){}
 // anfall per vapentyp
 if(P.swc!==GFX.swc0){if(GFX.swc0&&q)gAttackFx();GFX.swc0=P.swc}
 // dödsanimationer och lik
 const cur=new Set();for(const m of mobs){if(!m.dead&&m.hp>0){cur.add(m);m._gx=m.x;m._gy=m.y}}
 for(const m of gfxPrev)if(!cur.has(m)&&(m.dead||m.hp<=0))gDeath(m);gfxPrev=cur;
 // kritter
 gCritStep(rdt,th);
 // bossnamnskylt
 gCardCheck();if(GFX.card){GFX.card.t+=rdt;if(GFX.card.t>GFX.card.m)GFX.card=null}}
function gThunder(){try{if(!AC||!SETG.sfx)return;const t=AC.currentTime,len=1.6,b=AC.createBuffer(1,AC.sampleRate*len,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=180;const gn=AC.createGain();gn.gain.value=.35;s.connect(f);f.connect(gn);gn.connect(AC.destination);s.start(t)}catch(e){}}
function gDeath(m){const q=GQ();if(!q)return;const x=m._gx??m.x,y=m._gy??m.y,col=m.tint||(MT[m.t]&&MT[m.t].col)||'#a08070',big=m.boss||m.wb||m.raidb||m.rare,R=Math.random;
 const n=big?28:q>=2?14:8;for(let i=0;i<n;i++){const a=R()*6.28,sp=40+R()*(big?220:120);gP({x:x+(R()-.5)*m.r,y:y-m.r*(R()*1.4),vx:Math.cos(a)*sp*.6,vy:-40-R()*90,g:-30,t:.8+R()*.5,c:i%3?col:'#ffffff',s:2+R()*2.5,k:'sq'})}
 if(big){fxAdd({k:'boom',x,y,r:110,t:.6,m:.6});addShake(8,x,y);for(let i=0;i<10;i++)gP({x,y:y-30,vx:(R()-.5)*260,vy:-R()*200,g:200,t:1,c:'#ffcf6a',s:3,glow:1})}
 gDec({k:'corpse',x,y:y+2,r:Math.max(10,m.r),c:col,t:big?18:10,m:big?18:10})}
function gAttackFx(){const w=(LKF&&LKF.w)||CL[hero.cls].w,a=P.face,hx=P.x+Math.cos(a)*42,hy=P.y-14+Math.sin(a)*22,R=Math.random,el=GFX.abEl||weaponEl();
 if(w==='Yxa'||w==='Klubba'){if(R()<.5)gDec({k:'crack',x:hx,y:hy+12,a:R()*6,r:18+R()*10,t:2.5,m:2.5});for(let i=0;i<5;i++)fxAdd({k:'dust',x:hx+(R()-.5)*30,y:hy+12,t:.5,m:.5})}
 else if(w==='Dolk'||w==='Glaiv'){for(const s of [-1,1])gP({x:hx,y:hy-6,t:.18,m:.18,k:'slash',r:a+s*.8,s:16,c:'#f4f8ff'})}
 else if(w==='Båge'){gP({x:P.x+Math.cos(a)*14,y:P.y-30,t:.3,m:.3,k:'ring',s:12,c:'#fff3c0'});gP({x:P.x+Math.cos(a)*14,y:P.y-30,t:.3,c:'#fff3c0',s:3,glow:1})}
 else if(w==='Stav'){const E=ELC[el]||ELC.arcane;gP({x:P.x,y:P.y+2,t:.5,m:.5,k:'rune',s:22,c:E[1]});gP({x:P.x+Math.cos(a)*16,y:P.y-36,t:.35,c:E[0],s:4,glow:1})}
 else{for(let i=0;i<3;i++)gP({x:hx,y:hy-10,vx:Math.cos(a)*120+(R()-.5)*60,vy:-40-R()*60,g:300,t:.3,c:'#fff3c0',s:2})}}
function weaponEl(){const w=hero&&hero.eq.vapen;if(!w)return'';return w.en==='eld'?'fire':w.en==='frost'?'frost':w.en==='liv'?'nature':''}
function gCritStep(dt,th){const q=GQ(),R=Math.random;if(!th.crit||!gOut()||(isNight()&&th.crit!=='eldfluga')){poolClear('crit',GFX.crit);return}
 const want=Math.round((q>=2?6:3)*pScale());while(GFX.crit.length>want)poolRel('crit',GFX.crit.pop());while(GFX.crit.length<want){const a=R()*6.28,d=250+R()*300,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d*.7,tx=Math.floor(x/T),ty=Math.floor(y/T);if(Z.M[ty*Z.N+tx]!==0)break;
  const c2=poolGet('crit');c2.k=th.crit;c2.x=x;c2.y=y;c2.h=th.crit==='fjaril'?16+R()*14:th.crit==='eldfluga'?20+R()*20:0;c2.vx=0;c2.vy=0;c2.ph=R()*6;c2.t=0;c2.flee=0;c2.c=['#ffd34d','#7fd0ff','#ff8ab0','#ffffff'][R()*4|0];GFX.crit.push(c2)}
 for(const c of GFX.crit){c.t+=dt;const d=Math.hypot(P.x-c.x,P.y-c.y);
  if(!c.flee&&d<120){c.flee=1;const a=Math.atan2(c.y-P.y,c.x-P.x);c.vx=Math.cos(a)*(c.k==='fjaril'?90:200);c.vy=-60}
  if(c.flee){c.x+=c.vx*dt;c.y+=c.vy*dt*.4;c.h+=(c.k==='fjaril'?40:120)*dt}
  else{c.x+=Math.sin(c.t*.8+c.ph)*(c.k==='fjaril'?30:c.k==='eldfluga'?14:0)*dt;c.y+=Math.cos(c.t*.6+c.ph)*(c.k==='fjaril'?18:8)*dt;if(c.k==='duva'||c.k==='fagel')c.h=c.h>0?Math.max(0,c.h-30*dt):0}}
 poolSweep('crit',GFX.crit,c=>c.h<300&&Math.hypot(P.x-c.x,P.y-c.y)<900)}
function gCardCheck(){if(GFX.card||(typeof CIN!=='undefined'&&CIN))return;const sub={drake:'Världsrotens gnagare'};
 const show=(key,n,s,c)=>{if(GFX.seen.has(key))return;GFX.seen.add(key);GFX.card={n,s,c,t:0,m:3.4};snd&&snd('elite')};
 if(Z.z==='drake'&&typeof DM!=='undefined'&&DM.ph>0&&!DM.dead)return show('nid','NIDHÖGG',sub.drake,'#ff6a2a');
 if(typeof RAM!=='undefined')for(const k in RAM){const m=RAM[k];if(m&&!m.dead&&RB[m.ri])return show('rb'+m.ri,RB[m.ri].n.toUpperCase(),'Ärkedemonens väktare',RTC[m.ri])}
 for(const m of mobs)if((m.boss||m.wb)&&!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<650){const n=m.name||m.nm||(MT[m.t]&&MT[m.t].n)||'Boss';return show('m'+(m.cid||n),n.toUpperCase(),m.wb?'Världsboss':'Boss','#ff8a1e')}}
function gCardDraw(){const c=GFX.card;if(!c)return;const t=c.t,a=Math.min(1,t*3,(c.m-t)*2.5),bar=H*.1*Math.min(1,t*4,(c.m-t)*4);
 g.save();g.fillStyle='#000';g.globalAlpha=.85;g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);g.globalAlpha=a;g.textAlign='center';
 const fs=Math.round(Math.min(W*.085,58)),y=H*.42,sl=Math.min(1,t*1.6);g.font='900 '+fs+'px Cinzel,serif';g.lineWidth=8;g.strokeStyle='#000';g.shadowColor=c.c;g.shadowBlur=24;g.strokeText(c.n,W/2,y);g.fillStyle='#fff2d8';g.fillText(c.n,W/2,y);g.shadowBlur=0;
 g.strokeStyle=c.c;g.lineWidth=2;const lw=W*.22*sl;g.beginPath();g.moveTo(W/2-lw,y+fs*.32);g.lineTo(W/2+lw,y+fs*.32);g.stroke();
 g.font='700 '+Math.round(fs*.36)+'px Cinzel,serif';g.lineWidth=4;g.strokeStyle='#000';g.strokeText('— '+c.s+' —',W/2,y+fs*.75);g.fillStyle=c.c;g.fillText('— '+c.s+' —',W/2,y+fs*.75);g.restore()}

/* ---------- parallax bakom kartan, stjärnor ---------- */
function gParallax(){const q=GQ();if(q<2||!Z||Z.pal.sky||GM.on)return;const th=gTheme(),tm=performance.now()/1000,key=Z.z+(th.dung?'d':'o');
 let L=GFX.px[key];if(!L){L=GFX.px[key]=[];let r=ghash(Z.z.length*31,7)%9999+1;const RR=()=>(r=(r*16807)%2147483647)/2147483647;
  for(const [k,h,col] of th.dung?[[0,.5,'#14101a'],[1,.35,'#1c1622']]:[[0,.42,'#1a2030'],[1,.3,'#22283a']]){const c=document.createElement('canvas');c.width=1024;c.height=300;const x=c.getContext('2d');x.fillStyle=col;x.beginPath();x.moveTo(0,300);let y=300-h*300*RR();for(let i=0;i<=32;i++){y=Math.max(20,Math.min(290,y+(RR()-.5)*90*(th.dung?1.6:1)));x.lineTo(i*32,th.dung&&i%2?y-40:y)}x.lineTo(1024,300);x.closePath();x.fill();L.push(c)}}
 const sky=g.createLinearGradient(0,0,0,H);if(th.dung){sky.addColorStop(0,'#07060a');sky.addColorStop(1,'#120c10')}else if(isNight()){sky.addColorStop(0,'#050814');sky.addColorStop(1,'#141a2a')}else{sky.addColorStop(0,'#1a2638');sky.addColorStop(1,'#2a2a30')}
 g.fillStyle=sky;g.fillRect(0,0,W,H);
 if(!th.dung&&isNight()){g.fillStyle='#fff';for(let i=0;i<60;i++){const x=((i*263-camX*.05)%W+W)%W,y=((i*149-camY*.05)%(H*.7)+H*.7)%(H*.7);g.globalAlpha=.3+.5*Math.abs(Math.sin(tm*1.3+i));g.fillRect(x,y,1.6,1.6)}g.globalAlpha=1}
 L.forEach((c,i)=>{const f=i?.25:.12,ox=((-camX*f)%1024+1024)%1024,y=H*.35-camY*f*.3;for(let x=ox-1024;x<W;x+=1024)g.drawImage(c,x,y,1024,300)})}

/* ---------- krokar ---------- */
{const _d=draw;draw=function(now){const q=GQ();try{g.imageSmoothingEnabled=true;g.imageSmoothingQuality=q>=2?'high':'medium';g.lineJoin='round'}catch(e){}
 if(q>=2&&hero&&Z&&!Z.pal.sky){const of=g.fillRect;g.fillRect=function(x,y,w,h){g.fillRect=of;of.call(g,x,y,w,h);try{gParallax()}catch(e){}};try{_d(now)}finally{g.fillRect=of}}else _d(now);
 // skärpedjup i fotoläget
 if(document.body.classList.contains('photo')){try{const cw=cv.width,ch=cv.height;g.save();g.setTransform(1,0,0,1,0,0);for(const [y0,hh,b] of [[0,.12,5],[.12,.1,2.5],[.78,.1,2.5],[.88,.12,5]]){g.filter='blur('+b+'px)';g.drawImage(cv,0,ch*y0,cw,ch*hh,0,ch*y0,cw,ch*hh)}g.filter='none';g.restore()}catch(e){}}}}
{const _f=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_f(x0,x1,y0,y1,tm);try{gfxFloor(x0,x1,y0,y1,tm)}catch(e){}}}
{const _w=v5World;v5World=function(tm){_w(tm);try{gfxWorld(tm)}catch(e){}}}
{const _l=v5Light;v5Light=function(){_l();try{gfxLight()}catch(e){}}}
{const _w=drawWeather;drawWeather=function(){_w.apply(this,arguments);try{gCardDraw()}catch(e){}}}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);try{gfxUpdate(dt||0)}catch(e){}}}
{const _dd=drawDecor;const SW=/trad|gran|barr|pil|korall|julgran/;drawDecor=function(d,tm){const k=GFX.gust*.22+Math.sin(tm*1.7+d.ph)*.02*GFX.gust;if(GQ()&&gOut()&&Math.abs(k)>.004&&SW.test(d.k)){g.save();g.translate(d.x,d.y);g.transform(1,0,-k,1,0,0);g.translate(-d.x,-d.y);try{_dd(d,tm)}finally{g.restore()}}else _dd(d,tm)}}
{const _ua=useAb;useAb=function(i,tg){try{const ab=abList()[i];if(ab){GFX.abEl=ab.el||(ICON[ab.n]||[])[0]||'';GFX.abElT=.8}}catch(e){}return _ua.apply(this,arguments)}}
{const _hm=hitMob;hitMob=function(m,d,o){const n0=txt.length,r=_hm.apply(this,arguments);try{const q=GQ();if(m&&q&&!(o&&o.dot)){const el=(o&&(o.el||o.e))||GFX.abEl||weaponEl();
 for(let i=n0;i<txt.length;i++){const t=txt[i];if(!/^\d+!?$/.test(t.s))continue;const cr=t.s.endsWith('!');if(el&&ELC[el]&&!cr)t.c=ELC[el][0];t.x+=(Math.random()-.5)*14;if(cr&&+t.s.slice(0,-1)>S.dmg*3){addShake(6,m.x,m.y)} /* ingen hitstop vid stor krit (Robin 2026-12-15) */}
 if(el&&ELC[el])gElFx(m.x,m.y-(m.r||14),el,q>=2?7:4);else if(Math.random()<.3){gElFx(m.x,m.y-(m.r||14),'phys',3);if(Math.random()<.4)gDec({k:'blood',x:m.x+(Math.random()-.5)*20,y:m.y+3,r:5+Math.random()*7,t:8,m:8,c:/Skelett|Spöke|Ande/.test((MT[m.t]||{}).n||'')?'rgba(200,200,180,.35)':'rgba(90,8,12,.55)'})}}}catch(e){}return r}}
{const _h=hurtP;hurtP=function(d,pvp,src){const hp0=P.hp,r=_h.apply(this,arguments);try{const lost=hp0-P.hp;if(lost>0){GFX.hurtT=.25;if(S&&lost>S.mhp*.12)addShake(Math.min(9,3+lost/S.mhp*18))}}catch(e){}return r}}
// Aktiv läkning markeras i combat-effects.js och delas med andra spelare.
if(typeof drFire==='function'){const _df=drFire;drFire=function(e){_df(e);try{if(Math.hypot(P.x-e.x,P.y-e.y)<500){const k={ring:4,ice:3,cone:6,penta:4,adds:2}[e.k];if(k)addShake(k,e.x,e.y)}}catch(er){}}}
// figurer: lutning i fart, andning, träffreaktion, galopp, uttryck, glimtar, legendariska vapen, setrunor
function gfxExpr(ref){if(ref===P){if(GFX.lvlT>0)return'glad';if(P.dead<=0&&performance.now()-Math.max(P.lastAct||-1e9,P.swingT||-1e9)<2500)return'arg';return(LKF&&(LKF.em==='skratta'||LKF.em==='jubla'||LKF.em==='dans'))?'glad':''}
 if(ref&&ref.lk){if(ref.lk.em==='skratta'||ref.lk.em==='jubla'||ref.lk.em==='dans')return'glad';if(ref.swing>-1.5)return'arg'}return''}
function gRunes(x,y,set,tm){const so=SETC[set];if(!so)return;const c=so.t||so.a;g.save();g.translate(x,y+2);g.scale(1,.42);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.15*Math.sin(tm*3);g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.arc(0,0,30,0,7);g.stroke();g.lineWidth=1.2;g.beginPath();g.arc(0,0,22,0,7);g.stroke();
 g.fillStyle=c;for(let i=0;i<6;i++){const a=i/6*6.28+tm*.8;g.save();g.translate(Math.cos(a)*26,Math.sin(a)*26);g.rotate(a);g.fillRect(-2,-4,4,8);g.fillRect(-4,-1,8,2);g.restore()}g.restore()}
{const _dh=drawHero;drawHero=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const q=GQ();
 if(!ref||!q||dead||(lk&&(lk._ghost||lk.fo))){GFX_EX='';return _dh.apply(this,arguments)}
 if(ref._gt!==tm){const dx=x-(ref._gx??x),dy=y-(ref._gy??y),dtm=Math.max(.001,tm-(ref._gt??tm));ref._gv=Math.min(600,Math.hypot(dx,dy)/dtm)||0;ref._gdx=dx;ref._gx=x;ref._gy=y;ref._gt=tm}
 const mov=(ref._gv||0)>30,mtd=!!(lk&&lk.mo);GFX_EX=gfxExpr(ref);
 if(lk&&lk.set&&q>=1&&ref!==P&&peers.get(ref.id)!==ref)gRunes(x,y,lk.set,tm);
 g.save();const lean=mov&&!mtd&&!lk?.sw?Math.max(-.03,Math.min(.03,(ref._gdx||0)*.008)):0;let sx=1,sy=1,by=0;
 if(!mov&&!mtd&&!lk?.sw&&!(sw>0))sy=1+Math.sin(tm*2.4+(x%7))*.018;if(sw>0&&!mtd){const k=Math.min(1,sw/.27);sx=1+.06*k;sy=1-.05*k}if(mtd&&mov&&!(MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly))by=-Math.abs(Math.sin(tm*11))*3;
 const jit=ref===P&&GFX.hurtT>0?(Math.random()-.5)*4*GFX.hurtT/.25:0;g.translate(x+jit,y+by);g.rotate(lean);g.scale(sx,sy);g.translate(-x,-y);
 try{_dh.apply(this,arguments)}finally{g.restore();GFX_EX=''}
 if(!lk||!q)return;const side=Math.cos(f)>=0?1:-1,R=Math.random;
 if((lk.gl|0)&1){const vt=lk.gv?+lk.gv[0]||0:2.5,c=lk.wf&&FXC&&FXC[lk.wf]?FXC[lk.wf][0]:lk.gv?VG_C[vt]||'#ff9a2e':'#ff9a2e';if(vt>1&&R()<.05*vt*q)gP({x:x+side*12+(R()-.5)*10,y:y-30-R()*20,vy:-30,t:.7,c,s:1.6+vt*.3,glow:1});if(vt)gLight(x+side*10,y-30,28+vt*6,c,.05+vt*.04)}
 const best=Math.max(lk.ar|0,lk.hr|0,lk.xr|0,lk.hdr|0);if(best>=2&&R()<.02*q*best)gP({x:x+(R()-.5)*20,y:y-12-R()*34,t:.45,m:.45,c:RAR[best].c,k:'star',s:2.2})}}
{const _dm=drawMob;drawMob=function(m,tm){const q=GQ();if(!q)return _dm(m,tm);const boss=m.boss||m.wb||m.raidb;
 if(boss&&m.mhp>0&&m.hp/m.mhp<.3&&!m.dead){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.15*Math.sin(tm*6);const r=(m.r||40)*4;g.drawImage(spr('#ff2a0a'),m.x-r,m.y-r*.9,r*2,r*1.5);g.restore();if(Math.random()<.25)gP({x:m.x+(Math.random()-.5)*m.r*2,y:m.y-Math.random()*m.r*2,vy:-40,t:1,c:'rgba(40,30,30,.6)',s:6,k:'sq'})}
 if(m.hit>0&&!m.wb){g.save();const k=Math.min(1,m.hit/.12);g.translate(m.x+(Math.random()-.5)*3*k,m.y);g.scale(1+.1*k,1-.08*k);g.translate(-m.x,-m.y);try{_dm(m,tm)}finally{g.restore()}}else _dm(m,tm)}}
if(typeof drawNid==='function'){const _dn=drawNid;drawNid=function(x,y,f,tm,o){_dn(x,y,f,tm,o);try{if(!GQ()||!Z||Z.z!=='drake'||Math.abs(x-DM.x)>2)return;const alt=(o&&o.alt)||0,hy=y-60-alt*150,ph=DM.ph|0,en=DM.en;
 if(ph>=3||en){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=(ph>=5||en?.45:.25)+.1*Math.sin(tm*5);g.drawImage(spr(en?'#ff2a0a':'#ff6a1e'),x-200,hy-120,400,240);g.restore();
  const n=ph>=5||en?3:1;for(let i=0;i<n;i++)if(Math.random()<.6)gP({x:x+(Math.random()-.5)*160,y:hy+(Math.random()-.5)*60,vx:(Math.random()-.5)*30,vy:-60-Math.random()*80,t:.9,c:Math.random()<.5?'#ffcf6a':'#ff6a1e',s:3,glow:1});
  if(ph>=3){g.save();g.strokeStyle='rgba(255,170,60,'+(.5+.3*Math.sin(tm*4))+')';g.lineWidth=2.2;g.shadowColor='#ff6a1e';g.shadowBlur=10;for(let i=0;i<4;i++){const cx=x-50+i*32,cy=hy+((i*37)%30)-10;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+8,cy+10);g.lineTo(cx+2,cy+18);g.lineTo(cx+12,cy+28);g.stroke()}g.restore()}}}catch(e){}}}
if(typeof drawWorldMap2==='function'){const _wm=drawWorldMap2;drawWorldMap2=function(x,Wd,Hd){_wm(x,Wd,Hd);try{const tm=performance.now()/1000;x.save();
 x.globalAlpha=.35;const p=x.createPattern(gGrain(),'repeat');x.fillStyle=p;x.fillRect(0,0,Wd,Hd);
 x.globalAlpha=1;for(let i=0;i<6;i++){const cx=((i*233+tm*12)%(Wd+300))-150,cy=(i*157)%Hd,r=80+(i*29)%70,gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(60,35,10,.08)');gr.addColorStop(1,'rgba(60,35,10,0)');x.fillStyle=gr;x.fillRect(cx-r,cy-r,r*2,r*2)}
 const v=x.createRadialGradient(Wd/2,Hd/2,Math.min(Wd,Hd)*.35,Wd/2,Hd/2,Math.max(Wd,Hd)*.72);v.addColorStop(0,'rgba(60,30,10,0)');v.addColorStop(1,'rgba(60,30,10,.65)');x.fillStyle=v;x.fillRect(0,0,Wd,Hd);
 x.strokeStyle='rgba(80,50,20,.25)';x.lineWidth=1;x.beginPath();x.moveTo(Wd/2,0);x.lineTo(Wd/2,Hd);x.moveTo(0,Hd/2);x.lineTo(Wd,Hd/2);x.stroke();x.restore()}catch(e){}}}

/* ---------- färgning av rustning ---------- */
const DYES=[['Ingen',''],['Karmosin','#8a1a22'],['Kunglig blå','#23407a'],['Skogsgrön','#2e5a2a'],['Nattsvart','#1e1a22'],['Snövit','#d8d4cc'],['Guld','#b8902a'],['Purpur','#5a2a7a'],['Turkos','#1f6a6e'],['Rost','#8a4a1e'],['Rosa','#b0507a'],['Silver','#8a94a4']];
{const _lk=look;look=function(){const o=_lk();if(hero&&/^#[0-9a-f]{6}$/i.test(hero.dye||''))o.dy=hero.dye;return o}}
{const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&/^#[0-9a-f]{6}$/i.test(l.dy||''))o.dy=l.dy;return o}}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&/^#[0-9a-f]{6}$/i.test(h.dye||''))n.dye=h.dye;return n}}
PANELS.dye=T2=>{T2.textContent='Färgning';pnlB.append(Pp('Färga din rustning i valfri färg. Gratis, och du kan byta när du vill. Alla andra spelare ser färgen. Set-rustningar behåller sina egna färger.'));
 pnlB.append(el('div',{className:'row',style:'flex-wrap:wrap;gap:8px'},...DYES.map(([n,c])=>{const b=Bt(n,()=>{hero.dye=c;LK=look();try{LKF=lkFull()}catch(e){}dirty=1;save();msg(c?'Rustningen färgades '+n.toLowerCase():'Färgningen togs bort');renderPnl()},(hero.dye||'')===c?'gold':'');if(c){b.style.borderLeft='14px solid '+c}return b})))};
{const _mn=PANELS.meny;PANELS.meny=T2=>{_mn(T2);try{const v=[...pnlB.querySelectorAll('.mg')].find(x=>x.textContent==='Hjälten'),grid=v&&v.nextElementSibling;if(grid)grid.append(el('button',{type:'button',className:'mt',on:()=>{openPnl('dye')}},el('i',{textContent:'🎨'}),el('span',{textContent:'Färgning'})))}catch(e){}}}

/* ---------- gränssnitt: ramar, ikoner, övergångar ---------- */
{const st=document.createElement('style');st.textContent=`
#pnl:not([hidden]){animation:gPnlIn .2s cubic-bezier(.2,.9,.3,1.2)}
@keyframes gPnlIn{from{opacity:0;scale:.97;translate:0 12px}to{opacity:1;scale:1;translate:0 0}}
#pnl{box-shadow:0 20px 60px #000,inset 0 0 0 1px #c9a26a66,inset 0 0 0 4px #00000066,inset 0 0 0 5px #8a6a3a55}
.ab::before{content:"";position:absolute;inset:-2px;border-radius:50%;pointer-events:none;z-index:2;background:conic-gradient(from calc(var(--cd)*360deg),rgba(255,226,150,.95) 0 7deg,transparent 7deg);-webkit-mask:radial-gradient(circle,transparent 62%,#000 64%);mask:radial-gradient(circle,transparent 62%,#000 64%);opacity:1;transition:opacity .2s}
.ab[style*="--cd: 0;"]::before,.ab[style*="--cd:0;"]::before{opacity:0}
.ab.ready{animation:gReady .5s ease-out}@keyframes gReady{0%{box-shadow:0 0 0 2px #000,0 0 0 0 #ffe08a}50%{box-shadow:0 0 0 2px #000,0 0 26px 8px #ffe08a}100%{box-shadow:0 0 0 2px #000,0 0 0 0 #ffe08a00}}
.mb,.mt,.btn{transition:transform .08s,filter .15s}.mb:active,.mt:active,.btn:active{transform:scale(.94);filter:brightness(1.25)}
.mt{box-shadow:inset 0 1px #ffffff1a,inset 0 0 0 1px #c9a26a33}`;document.head.append(st)}

/* släng saker, 2 min återupplivning i raider, botar följer dina värden */
let binSel=null;
function binBtn(it,worn){const ask=binSel===it.id;return Bt(ask?'Säker? Tryck igen':'🗑 Släng',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!ask){binSel=it.id;renderPnl();return}binSel=null;if(worn)hero.eq[it.s]=null;else hero.bag=hero.bag.filter(x=>x.id!==it.id);sel=null;recalc();LK=look();try{LKF=lkFull()}catch(e){}dirty=1;msg(it.n+' slängdes');renderPnl()},ask?'red':'')}
const RAIDZ=['raid','raid2','drake'];
{const _dieR=die;die=function(pvp){_dieR(pvp);if(Z&&RAIDZ.includes(Z.z)){P.dead=120;msg('Du har fallit i raiden · du återuppstår om 2 minuter')}}}
{const _wR=drawWeather;drawWeather=function(){_wR.apply(this,arguments);try{if(P.dead>0&&hero&&Z&&RAIDZ.includes(Z.z)){const t=Math.ceil(P.dead),t2=(typeof raidFight==='function'&&raidFight())?'Du återuppstår när striden är över':'Du återuppstår om '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');g.save();g.setTransform(1,0,0,1,0,0);const fy=g.canvas.height*.53;g.font='800 '+Math.round(g.canvas.height*.055)+'px Cinzel,serif';g.textAlign='center';g.lineWidth=Math.max(4,g.canvas.height*.008);g.strokeStyle='#000';g.strokeText(t2,g.canvas.width/2,fy);g.fillStyle='#ffd9a0';g.fillText(t2,g.canvas.width/2,fy);g.restore()}}catch(e){}}}
{let bt=0;const _uBS=update;update=function(dt,now){_uBS.apply(this,arguments);bt-=dt||0;if(bt<=0){bt=2;try{if(typeof BOTS!=='undefined'&&BOTS.length)botStats()}catch(e){}}}}
/* =================== svåra raider: svårighetsgrad, tank-byte, soak, avbryt, markörer, rop, wipe-analys, sikte =================== */
const HRZ=['drake','raid'];
// svårighetsgrader för Nidhögg (fackelraiden har redan egna DIFF-värden för liv och skada)
const HRD=[
 {n:'Normal',hp:1,dmg:1,cast:24,castT:3.2,castF:.35,soak:0,need:1,stk:0,enr:8,c:'#cfc3a8'},
 {n:'Heroisk',hp:2,dmg:1.3,cast:15,castT:3,castF:.6,soak:18,need:2,stk:6,enr:7,c:'#7fd0ff'},
 {n:'Mytisk',hp:3.5,dmg:1.7,cast:10,castT:2.4,castF:.95,soak:14,need:3,stk:5,enr:6,c:'#ff7a3a'}];
const HR={cast:null,soak:[],tl:null,ev:[],eid:0,cd:{}};
let hrSrc=null,hrLast=null,hrKcd=0,hrSeen=new Set(),hrLastMech={},hrBan=null,hrRopT={};
const hrDf=()=>{if(!Z)return 0;if(Z.z==='drake'){if(DR.lead)return DR.df||0;return(drRemote&&drRemote.df)||0}if(Z.z==='raid'){const s=raState();return s?s.df||0:0}return 0};
const hrState=()=>{if(!Z)return null;const s=Z.z==='drake'?drState():Z.z==='raid'?raState():null;return s&&s.hr?s.hr:null};
const hrIsLead=()=>Z&&(Z.z==='drake'?DR.lead:Z.z==='raid'?RA.lead:false);
const hrInZ=()=>!!(hero&&Z&&HRZ.includes(Z.z));
function hrEv(k,o){HR.ev.push(Object.assign({i:(++HR.eid)+'-'+String(myLab).slice(-4),k,t:3},o))}
function hrOut(){return{c:HR.cast?{n:HR.cast.n,t:Math.round(HR.cast.t*10)/10,m:HR.cast.m,b:HR.cast.b}:null,s:HR.soak.map(c=>({i:c.i,x:c.x,y:c.y,t:Math.round(c.t*10)/10,r:c.r,n:c.n})),tl:HR.tl?{x:Math.round(HR.tl.x),y:Math.round(HR.tl.y),a:Math.round(HR.tl.a*100)/100,t:Math.round(HR.tl.t*10)/10}:null,ev:HR.ev.slice(-10).map(e=>Object.assign({},e,{t:Math.round(e.t*10)/10}))}}
function hrIn(h){if(!h||typeof h!=='object')return null;const n=v=>Number.isFinite(+v)?+v:0,st=v=>String(v||'').slice(0,40);
 return{c:h.c&&typeof h.c==='object'?{n:st(h.c.n),t:n(h.c.t),m:Math.max(.1,n(h.c.m)),b:n(h.c.b)|0}:null,
  s:(Array.isArray(h.s)?h.s:[]).slice(0,4).filter(c=>c&&typeof c==='object').map(c=>({i:n(c.i),x:n(c.x),y:n(c.y),t:n(c.t),r:Math.max(30,Math.min(150,n(c.r))),n:Math.max(1,Math.min(5,n(c.n)|0))})),
  tl:h.tl&&typeof h.tl==='object'?{x:n(h.tl.x),y:n(h.tl.y),a:n(h.tl.a),t:n(h.tl.t)}:null,
  ev:(Array.isArray(h.ev)?h.ev:[]).slice(0,12).filter(e=>e&&typeof e==='object').map(e=>({i:st(e.i),k:st(e.k).slice(0,8),t:n(e.t),c:st(e.c),n:st(e.n),f:Math.max(0,Math.min(2,n(e.f))),x:n(e.x),y:n(e.y),a:n(e.a),ids:(Array.isArray(e.ids)?e.ids:[]).slice(0,12).map(st)}))}}
// ledaren: avbrytbar spell, soak-cirklar och svansslag
function hrLead(dt,ps,df,act,bosses,C,R,tail){const D=HRD[df]||HRD[0];
 for(const e of HR.ev)e.t-=dt;HR.ev=HR.ev.filter(e=>e.t>0);
 if(!act){HR.cast=null;HR.soak=[];HR.tl=null;HR.cd={};return}
 const alive=ps.filter(p=>!p.dead);
 const cd=(k,first)=>{if(HR.cd[k]==null)HR.cd[k]=first;HR.cd[k]-=dt;return HR.cd[k]<=0};
 if(HR.cast){const b=bosses.find(x=>x.b===HR.cast.b);if(!b)HR.cast=null;else{HR.cast.t-=dt;if(HR.cast.t<=0){hrEv('blast',{c:HR.cast.n,f:D.castF});HR.cast=null}}}
 else if(bosses.length&&cd('c',8)){const b=bosses[Math.random()*bosses.length|0];HR.cd.c=(Z&&Z.z==='raid'&&b.b===0)?13+Math.random()*11:D.cast;HR.cast={n:b.cn,t:D.castT,m:D.castT,b:b.b}}
 if(D.soak){for(const c of HR.soak)c.t-=dt;
  for(const c of HR.soak)if(c.t<=0){const ins=alive.filter(p=>Math.hypot(p.x-c.x,p.y-c.y)<c.r);if(ins.length<c.n)hrEv('sfail',{f:.6,x:c.x,y:c.y,c:ins.length+'/'+c.n});else hrEv('sok',{x:c.x,y:c.y,ids:ins.map(p=>String(p.id)).slice(0,12)})}
  HR.soak=HR.soak.filter(c=>c.t>0);
  if(cd('s',12)){HR.cd.s=D.soak;const need=Math.max(1,Math.min(D.need,alive.length)),k=df>=2&&alive.length>=6?2:1;
   for(let j=0;j<k;j++){let x=C.x,y=C.y;for(let tries=0;tries<12;tries++){const a=Math.random()*6.28,r=(.2+.55*Math.random())*R;x=C.x+Math.cos(a)*r;y=C.y+Math.sin(a)*r;if(!blocked(x,y,40))break}
    HR.soak.push({i:++HR.eid,x:Math.round(x),y:Math.round(y),t:6,r:80,n:need})}}}
 if(tail&&df>=1){if(HR.tl){HR.tl.t-=dt;if(HR.tl.t<=0){hrEv('tail',{x:HR.tl.x,y:HR.tl.y,a:HR.tl.a});HR.tl=null}}else if(cd('t',10)){HR.cd.t=df>=2?9:13;HR.tl={x:tail.x,y:tail.y,a:tail.f,t:1.4}}}}
function hrKickLead(name){if(!HR.cast)return;hrEv('kick',{n:String(name).slice(0,30),c:HR.cast.n});HR.cast=null}
function hrKick(){if(!hrInZ()||P.dead>0)return;const h=hrState();if(!h||!h.c){msg('Bossen kastar inget just nu');return}if(hrKcd>0){msg('Avbryt är redo om '+Math.ceil(hrKcd)+' s');return}
 const b=hrCastPos(h.c);if(b&&Math.hypot(b.x-P.x,b.y-P.y)>520){msg('För långt bort för att avbryta');return}
 if(P.db.stun||P.db.freeze){msg('Du kan inte avbryta nu');return}
 hrKcd=15;P.swing=.3;P.swc++;snd('cast');fxAdd({k:'beam',x1:P.x,y1:P.y-30,x2:b?b.x:P.x,y2:b?b.y-40:P.y,c:'#7fd0ff',t:.35,m:.35});
 if(hrIsLead())hrKickLead(hero.name);else if(room)room.emit('hrk',{z:Z.z,n:hero.name}).catch(()=>{});hrUI()}
function hrCastPos(c){if(!c)return null;if(Z.z==='drake')return DM.dead?null:{x:DM.x,y:DM.y};const m=RAM[c.b];return m&&!m.dead?{x:m.x,y:m.y}:null}
/* Gravvaktaren: hans siffror är det man faktiskt tar (rustning räknas bort) */
function gvMit(){return 1}
function gvHurt(d){if(P.dead>0||!S)return 0;const h0=P.hp;hurtP(d);try{const took=h0-P.hp;if(took>0&&P.dead<=0&&!P.god){const want=d*(buffV('dr')||1);if(took<want){P.hp-=want-took;if(P.hp<=0){P.hp=0;die(false)}}}}catch(e){}return h0-P.hp}
function hrTrue(frac,label,mech){if(P.dead>0||!S)return;const mit=1-S.def/(S.def+60);hrSrc=label;try{hurtP(frac*S.mhp/Math.max(.02,mit))}finally{hrSrc=null}pop(P.x,P.y-74,label,'#ff8a5a');if(mech)hrMech(label)}

/* ---------- koppling: Nidhögg ---------- */
{const _o=drOut;drOut=function(){const o=_o();o.df=DR.df||0;o.hr=hrOut();return o}}
{const _i=drIn;drIn=function(s){const r=_i(s);if(r&&s){r.df=Math.max(0,Math.min(2,(+s.df)|0));r.hr=hrIn(s.hr)}return r}}
{const _r=drReset;drReset=function(n){_r(n);const D=HRD[DR.df||0];DR.mhp=Math.round(DR.mhp*D.hp);DR.hp=DR.mhp;HR.cast=null;HR.soak=[];HR.tl=null;HR.cd={}}}
{const _l=drLead;drLead=function(dt,ps){_l(dt,ps);const df=DR.df||0,D=HRD[df];
 if(DR.ph&&!DR.dd&&!DR.en&&Date.now()-DR.pt>D.enr*60e3)DR.en=1;
 const act=!!(DR.ph&&!DR.dd&&!DR.fly&&DR.init);
 hrLead(dt,ps,df,act,act?[{b:0,cn:'Ragnarök-vrål',x:DR.x,y:DR.y}]:[],Z.drC,14*T,{x:DR.x,y:DR.y,f:DR.f})}}
const HRL={[DRP.flame]:'Eldspår',[DRP.ring]:'Eldring',[DRP.cone]:'Eldandning',[DRP.ice]:'Istapp',[DRP.penta]:'Eldpentagram',[DRP.slime]:'Grön slime'};
const DRFX={[DRP.ring]:[300,400],[DRP.cone]:[500,600],[DRP.ice]:[280,360],[DRP.penta]:[60,90],[DRP.slime]:[30,50],[DRP.flame]:[40,60]};
{const _t=drTrue;drTrue=function(frac,tag){const lab=HRL[frac];hrSrc=lab||'Brännande klor';try{const m=(HRD[hrDf()]||HRD[0]).dmg,fx2=DRFX[frac];if(fx2){if(P.dead<=0&&S){gvHurt((fx2[0]+Math.random()*(fx2[1]-fx2[0]))*m*(DM.en?2.5:1));if(tag)pop(P.x,P.y-70,tag,'#ff8a5a')}}else _t(frac*m,tag)}finally{hrSrc=null}if(lab)hrMech(lab)}}
function drClaw(st){if(P.dead>0||!S)return;hrSrc='Brännande klor';try{const m=(HRD[hrDf()]||HRD[0]).dmg;gvHurt((myRole()==='tank'?100+Math.random()*50:180+Math.random()*70)*(1+.2*(st-1))*hrStkMul(st)*m*(DM.en?2.5:1))}finally{hrSrc=null}}
function hrStkMul(n){const th=(HRD[hrDf()]||HRD[0]).stk;if(!th||n<th)return 1;return 2+(n-th)}
{const _rw=drReward;drReward=function(){_rw();try{const df=hrDf();if(!df||Z.z!=='drake')return;cntAdd(df===2?'nidM':'nidH');const ilv=Math.max(60,hero.lvl)+4+df*8;
 const drops=[mkItem(ilv,.99,hero.cls,undefined,true)];if(df===1&&Math.random()<.25)drops.push(raidSetDrop('l',ilv));if(df===2)drops.push(mkItem(ilv,.99,hero.cls,undefined,true),raidSetDrop('r',ilv),raidSetDrop('l',ilv));gainMat('orb',df*3);hero.gold+=600*df;
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:DM.x+Math.cos(a)*80,y:DM.y+60+Math.sin(a)*40,k:'sak',it})}msg((df===2?'Mytisk':'Heroisk')+' Nidhögg fälld · extra loot!');save()}catch(e){}}}
TI.nidH={t:'Drakdräparen',c:'#7fd0ff',req:'Fäll Nidhögg på Heroisk',ok:h=>(h.cnt.nidH||0)>=1};
TI.nidM={t:'Mytisk drakdräpare',c:'#ff7a3a',req:'Fäll Nidhögg på Mytisk',ok:h=>(h.cnt.nidM||0)>=1};

/* ---------- koppling: fackelraiden ---------- */
{const _o=raOut;raOut=function(){const o=_o();o.hr=hrOut();return o}}
{const _i=raIn;raIn=function(s){const r=_i(s);if(r&&s)r.hr=hrIn(s.hr);return r}}
{const _l=raLead;raLead=function(dt,ps){_l(dt,ps);const act=RA.bs.length>0;
 hrLead(dt,ps,RA.df||0,act,RA.bs.map(b=>({b:b.i,cn:['Själsstorm','Frostens vrål','Skuggritual','Demonkall'][b.i]||'Mörk ritual',x:b.x,y:b.y})),{x:20.5*T,y:20.5*T},10*T,null)}}
{const _u=raidUpdate;raidUpdate=function(dt,now){let hitAoe=0;try{if(P.dead<=0&&Z&&Z.z==='raid')for(const a of raAoe.values())if(!a.done&&now>=a.at&&Math.hypot(P.x-a.x,P.y-a.y)<78)hitAoe=1}catch(e){}
 hrSrc=hitAoe?'Bosscirkel':'Bossens slag';try{return _u(dt,now)}finally{hrSrc=null;if(hitAoe)hrMech('Bosscirkel')}}}

/* ---------- avbryt-förfrågningar till ledaren ---------- */
let hrOn=0;function hrNet(){if(hrOn||!room||!room.on)return;hrOn=1;try{
 room.on('hrk',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z||!hrIsLead())return;if(!n1Ok(m,'hrk',15000))return;const q=peers.get(m.peer);hrKickLead((q&&q.n)||clean(String(m.data.n||'')).slice(0,30)||'någon')},()=>{});
 room.on('hrr',m=>{if(m.sameTab||!Z||!m.data)return;const q=peers.get(m.peer);if(!q)return;const same=m.data.z===Z.z,inP=P.party&&P.party.mem.some(x=>x.p===m.peer);if(!same&&!inP)return;hrShowRop(num(m.data.c)|0,q.n)},()=>{});
 room.on('hrm',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z)return;hrMarkApply(m.data,false)},()=>{});
 room.on('hrx',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z||!AT.on)return;const q=peers.get(m.peer),n=(q&&q.n)||'?',c=clean(String(m.data.c||'')).slice(0,30);
  if(m.data.k==='d'){if(!AT.deaths.some(d=>d.n===n&&Math.abs(d.t-num(m.data.t))<2))AT.deaths.push({n,c,t:num(m.data.t)})}else if(m.data.k==='m')atMech(n,c)},()=>{})}catch(e){}}

/* ---------- varje klient: händelser, försök, AI för botarnas avbrott ---------- */
const AT={on:0};let HRA=[],hrPrevAct=0;
function atMech(n,c){if(!AT.on)return;const o=AT.mech[n]=AT.mech[n]||{};o[c]=(o[c]||0)+1}
function hrMech(lab){if(!hrInZ()||!AT.on)return;atMech(hero.name,lab);const now=performance.now();if(room&&(!hrLastMech[lab]||now-hrLastMech[lab]>1500)){hrLastMech[lab]=now;room.emit('hrx',{z:Z.z,k:'m',c:lab}).catch(()=>{})}}
function hrBossFrac(){if(Z.z==='drake')return DM.mhp>1?Math.max(0,DM.hp/DM.mhp):1;let h=0,m=0;for(const b of Object.values(RAM))if(!b.dead){h+=Math.max(0,b.hp);m+=b.mhp}return m?h/m:1}
function hrActive(){if(Z.z==='drake')return DM.mhp>1&&DM.ph>0&&!DM.dead;return Object.values(RAM).some(m=>!m.dead)}
function hrClient(dt){hrNet();hrKcd=Math.max(0,hrKcd-dt);
 const act=hrActive(),s=Z.z==='drake'?drState():raState(),h=s&&s.hr;
 if(act&&!AT.on)Object.assign(AT,{on:1,t0:performance.now(),z:Z.z,df:hrDf(),deaths:[],mech:{},kicks:{},blast:0,sfail:0,sok:0,minF:1,ts0:Z.z==='raid'&&s?s.ts.slice():null,peak:1});
 if(AT.on){AT.minF=Math.min(AT.minF,hrBossFrac());AT.peak=Math.max(AT.peak,1+[...peers.values()].filter(q=>q.z===Z.z&&!q.dummy).length)}
 if(!act&&AT.on&&hrPrevAct){let win=false;if(Z.z==='drake')win=!!DM.dead;else if(s&&AT.ts0)win=s.ts.filter(v=>v===3).length>AT.ts0.filter(v=>v===3).length;atEnd(win)}
 hrPrevAct=act;
 if(h){for(const e of h.ev){if(hrSeen.has(e.i))continue;hrSeen.add(e.i);if(hrSeen.size>300)hrSeen=new Set([...hrSeen].slice(-150));
  if(e.k==='blast'){if(AT.on)AT.blast++;msg(e.c+' avbröts inte!');bossFx(P.x,P.y,false);if(P.dead<=0)hrTrue(e.f,'Ej avbruten: '+e.c,false)}
  else if(e.k==='kick'){const target=mobs.find(m=>m.raidb&&!m.dead);if(target)fxMark(target,'interrupt');if(AT.on)AT.kicks[e.n]=(AT.kicks[e.n]||0)+1;pop(P.x,P.y-110,e.n+' avbröt!','#7fd0ff')}
  else if(e.k==='sfail'){if(AT.on)AT.sfail++;fxAdd({k:'boom',x:e.x,y:e.y,r:160,t:.6,m:.6});msg('För få i cirkeln ('+e.c+') · hela raiden tar skada');if(P.dead<=0)hrTrue(e.f,'Soak missad',false)}
  else if(e.k==='sok'){if(AT.on)AT.sok++;fxAdd({k:'boom',x:e.x,y:e.y,r:90,t:.45,m:.45,c:'frost'});if(e.ids.includes(String(myLab))&&P.dead<=0)hrTrue(.18,'Soak',false)}
  else if(e.k==='tail'){fxAdd({k:'arc',x:e.x,y:e.y,a:e.a+Math.PI,r:240,t:.35,m:.35,boss:1});if(P.dead<=0){const d=Math.hypot(P.x-e.x,P.y-e.y),a=Math.atan2(P.y-e.y,P.x-e.x),back=e.a+Math.PI;
   if(d<240&&Math.abs(Math.atan2(Math.sin(a-back),Math.cos(a-back)))<.8){hrTrue(.5,'Svansslag',true);const nx=P.x+Math.cos(a)*140,ny=P.y+Math.sin(a)*140;if(!blocked(nx,ny,14)){P.x=nx;P.y=ny}}}}}}
 // botar kan avbryta (långsammare än en spelare)
 if(h&&h.c&&typeof BOTS!=='undefined'&&BOTS.length&&h.c.m-h.c.t>1.3){for(const b of BOTS){if(b.dead||(b.kcd||0)>performance.now())continue;b.kcd=performance.now()+20000;if(hrIsLead())hrKickLead(b.n);else if(room)room.emit('hrk',{z:Z.z,n:b.n}).catch(()=>{});break}}
 hrUI()}
function atEnd(win){const r=Object.assign({},AT,{res:win?'Seger':'Wipe',dur:(performance.now()-AT.t0)/1000,when:Date.now()});AT.on=0;HRA.unshift(r);HRA=HRA.slice(0,8);
 if(!win){setTimeout(()=>{if(hero){hrWipeSel=0;openPnl('hrwipe')}},1500)}else msg('Seger! Analysen finns under Meny → Raid-analys')}
{const _d=die;die=function(pvp){const was=P.dead>0;_d(pvp);if(was||!hrInZ()||!AT.on)return;const now=performance.now(),c=hrLast&&now-hrLast.t<4000?hrLast.src:'Okänd',t=Math.round((now-AT.t0)/100)/10;
 if(!AT.deaths.some(d=>d.n===hero.name&&Math.abs(d.t-t)<2))AT.deaths.push({n:hero.name,c,t});if(room)room.emit('hrx',{z:Z.z,k:'d',c,t}).catch(()=>{})}}
{const _h=hurtP;hurtP=function(d,pvp,src){const hp0=P.hp,dead0=P.dead>0,prev=hrLast,inz=hrInZ();if(inz)hrLast={t:performance.now(),src:hrSrc||(Z.z==='drake'?'Nidhöggs klor eller adds':'Bossens slag')};const r=_h.apply(this,arguments);if(inz&&P.hp>=hp0&&(dead0||P.dead<=0))hrLast=prev;return r}}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);if(hrInZ())try{hrClient(dt||0)}catch(e){repErr&&repErr('hrClient '+e.message,'')}else{if(AT.on)AT.on=0;hrUI()}}}
{const _tr=travel;travel=function(to,o){const r=_tr(to,o);HR.cast=null;HR.soak=[];HR.tl=null;HR.ev=[];HR.cd={};hrSeen.clear();AT.on=0;for(const k in HRM)delete HRM[k];return r}}

/* ---------- smart auto-target i raider (mobil och tangentbord) ---------- */
function hrSmart(range){const ok=m=>m&&!m.dead&&(m.hp==null||m.hp>0)&&targets().includes(m),dist=m=>Math.hypot(m.x-P.x,m.y-P.y)-(m.r||16),inR=m=>dist(m)<range;
 const byMark=k=>{const mk=HRM['t'+k];if(!mk)return null;const id=mk.id;const m=id==='nid'?DM:id.startsWith('rb')?RAM[+id.slice(2)]:null;return ok(m)&&inR(m)?m:null};
 let t=byMark(0)||byMark(1);if(t)return t;
 if(MM&&ok(MM.mob)&&inR(MM.mob))return MM.mob;
 const all=targets().filter(m=>ok(m)&&inR(m));if(!all.length)return null;
 const boss=all.filter(m=>m===DM||m.raidb||m.boss),adds=all.filter(m=>!(m===DM||m.raidb||m.boss));
 const role=myRole();
 // tanken plockar adds som jagar någon annan, healer/dps håller sig på bossen om inga adds är nära
 if(role==='tank'&&adds.length){adds.sort((a,b)=>dist(a)-dist(b));return adds[0]}
 const nearAdd=adds.filter(m=>dist(m)<90).sort((a,b)=>(a.hp/a.mhp)-(b.hp/b.mhp))[0];if(nearAdd)return nearAdd;
 if(tgtOK(TGT)&&inR(TGT))return TGT;
 if(boss.length){boss.sort((a,b)=>(a.hp/a.mhp)-(b.hp/b.mhp)||dist(a)-dist(b));return boss[0]}
 adds.sort((a,b)=>dist(a)-dist(b));return adds[0]}
{const _a=aim;aim=function(range){if(hrInZ()&&!mouseOn()&&lastIn!=='pad'&&P.dead<=0){const t=hrSmart(range);if(t){P.face=Math.atan2(t.y-P.y,t.x-P.x);P.lock=.35;if(TGT!==t)try{setTgt(t)}catch(e){}return t}}
 return _a(range)}}

/* ---------- 21: raidmarkörer ---------- */
const HMK=[['☠','#ffffff','Skalle'],['✖','#ff3a3a','Kryss'],['★','#ffd34d','Stjärna'],['●','#ff9a2a','Cirkel'],['◆','#c070ff','Diamant'],['▲','#5aff6a','Triangel'],['☾','#bfe0ff','Måne'],['■','#4a9aff','Fyrkant']];
const HRM={};
function hrMarkApply(d,local){const m=num(d.m)|0;if(d.op==='clr'){for(const k in HRM)delete HRM[k];if(!local)msg('Markörerna rensades');return}
 if(m<0||m>=HMK.length)return;for(const k in HRM)if(HRM[k].m===m)delete HRM[k];
 if(d.k==='g')HRM['g'+m]={k:'g',m,x:num(d.x),y:num(d.y)};else if(d.k==='t'){const id=String(d.id||'').slice(0,60);if(d.off){for(const k in HRM)if(HRM[k].id===id)delete HRM[k];return}for(const k in HRM)if(HRM[k].id===id)delete HRM[k];HRM['t'+m]={k:'t',m,id}}}
function hrMark(m,how){if(!hero||!Z)return;let d;
 if(how==='g')d={k:'g',m,x:Math.round(P.x),y:Math.round(P.y)};
 else if(how==='me')d={k:'t',m,id:String(myLab)};
 else{const t=TGT&&tgtOK(TGT)?TGT:null;let id='';if(t===DM)id='nid';else if(t&&t.ri!=null)id='rb'+t.ri;if(!id){msg('Välj Nidhögg eller en raidboss som mål först (eller lägg markören på marken)');return}d={k:'t',m,id}}
 d.z=Z.z;hrMarkApply(d,true);if(room)room.emit('hrm',d).catch(()=>{});snd('coin')}
function hrMarkClear(){hrMarkApply({op:'clr'},true);if(room)room.emit('hrm',{z:Z.z,op:'clr'}).catch(()=>{})}
function hrMarkPos(mk){if(mk.k==='g')return{x:mk.x,y:mk.y,g:1};const id=mk.id;
 if(id==='nid')return DM.dead||DM.mhp<=1?null:{x:DM.x,y:DM.y-195-drAlt*150};
 if(id.startsWith('rb')){const m=RAM[+id.slice(2)];return m&&!m.dead?{x:m.x,y:m.y-m.r*2-58}:null}
 if(id===String(myLab))return{x:P.x,y:P.y-132};const q=peers.get(id);return q&&q.z===Z.z?{x:q.x,y:q.y-132}:null}
function hrSym(x,y,m,sz,tm){const [ch,c]=HMK[m];g.save();g.translate(x,y+Math.sin(tm*3+m)*3);g.font='900 '+sz+'px "Segoe UI Symbol","Noto Sans Symbols 2",sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.shadowColor=c;g.shadowBlur=12;g.lineWidth=4;g.strokeStyle='#000';g.strokeText(ch,0,0);g.fillStyle=c;g.fillText(ch,0,0);g.restore()}

/* ---------- 25: snabbrop ---------- */
const HROP=[['Byt tank!','#ff6a2a'],['Avbryt!','#7fd0ff'],['Spring ut!','#ff3a3a'],['Samla ihop!','#ffd34d'],['Stå i cirkeln!','#c070ff'],['Heala tanken!','#7dff9a'],['Stoppa DPS!','#ff9a9a'],['Bra jobbat!','#f2d04a']];
function hrRop(c){if(!hero||!HROP[c])return;const now=performance.now();if(hrRopT.me&&now-hrRopT.me<1200)return;hrRopT.me=now;hrShowRop(c,hero.name);if(room)room.emit('hrr',{z:Z.z,c}).catch(()=>{})}
function hrShowRop(c,n){if(!HROP[c])return;const now=performance.now();if(hrRopT[n]&&now-hrRopT[n]<1000&&n!==hero.name)return;hrRopT[n]=now;hrBan={c,n,t:2.6,at:now};snd(c===7?'coin':'elite');addChat&&addChat('s',n,HROP[c][0])}

/* ---------- ritning ---------- */
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl(x0,x1,y0,y1,tm);if(!hrInZ())return;try{const h=hrState(),now=performance.now()/1000;g.save();
 if(h){for(const c of h.s){let n=0;const pts=[[P.x,P.y,P.dead>0]];for(const q of peers.values())if(q.z===Z.z&&!q.dummy)pts.push([q.x,q.y,q.dead]);for(const p of pts)if(!p[2]&&Math.hypot(p[0]-c.x,p[1]-c.y)<c.r)n++;
   const ok=n>=c.n,pul=.5+.5*Math.sin(now*8);g.fillStyle=ok?'rgba(150,90,255,.3)':'rgba(150,90,255,'+(.14+.12*pul)+')';g.strokeStyle=ok?'#d8b8ff':'#a070ff';g.lineWidth=4;g.beginPath();g.ellipse(c.x,c.y,c.r,c.r*.6,0,0,7);g.fill();g.stroke();
   g.lineWidth=2;g.beginPath();g.ellipse(c.x,c.y,c.r*Math.max(0,c.t)/6,c.r*.6*Math.max(0,c.t)/6,0,0,7);g.stroke();
   g.font='900 22px Cinzel,serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#000';const t2=n+'/'+c.n;g.strokeText(t2,c.x,c.y-4);g.fillStyle=ok?'#e8d8ff':'#ffffff';g.fillText(t2,c.x,c.y-4);
   g.font='800 12px Cinzel,serif';const t3=Math.max(0,c.t).toFixed(1)+' s';g.strokeText(t3,c.x,c.y+16);g.fillStyle='#d8c8ff';g.fillText(t3,c.x,c.y+16);g.textBaseline='alphabetic'}
  if(h.tl){g.save();g.translate(h.tl.x,h.tl.y);g.scale(1,.62);const p=1-Math.max(0,h.tl.t)/1.4,b=h.tl.a+Math.PI;g.fillStyle='rgba(255,50,30,'+(.12+.25*p)+')';g.strokeStyle='rgba(255,80,50,.9)';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.arc(0,0,240,b-.8,b+.8);g.closePath();g.fill();g.stroke();g.restore()}}
 for(const mk of Object.values(HRM))if(mk.k==='g'){const [,c]=HMK[mk.m];g.fillStyle=c+'33';g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(mk.x,mk.y,34,20,0,0,7);g.fill();g.stroke();hrSym(mk.x,mk.y-4,mk.m,30,now)}
 g.restore()}catch(e){}}}
{const _w=drawWeather;drawWeather=function(){_w.apply(this,arguments);if(!hero||!Z)return;try{const tm=performance.now()/1000;
 if(Object.keys(HRM).length){g.save();g.translate(-camX,-camY);for(const mk of Object.values(HRM))if(mk.k==='t'){const p=hrMarkPos(mk);if(p)hrSym(p.x,p.y,mk.m,30,tm)}g.restore()}
 if(hrInZ()){const h=hrState(),mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.3,230):Math.min(W*.36,340),x=(W-w)/2,y=mob?(Z.z==='drake'?116:70):(Z.z==='drake'?80:40);
  if(h&&h.c){const f=Math.max(0,Math.min(1,1-h.c.t/h.c.m));g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,18,4);g.fill();const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#2a7aff');gr.addColorStop(1,'#bfe6ff');g.fillStyle=gr;g.fillRect(x,y,w*f,12);
   g.font='800 11px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t2=h.c.n+' · '+Math.max(0,h.c.t).toFixed(1)+' s';g.strokeText(t2,W/2,y+10);g.fillStyle='#fff';g.fillText(t2,W/2,y+10)}
  else if(hrActive()){const df=hrDf(),D=HRD[df];g.font='800 11px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t2=(Z.z==='drake'?D.n:DIFF[df].n)+(Z.z==='drake'&&D.stk?' · byt tank vid ×'+(D.stk-1):'');g.strokeText(t2,W/2,y+10);g.fillStyle=D.c;g.fillText(t2,W/2,y+10)}}
 if(hrBan){const now=performance.now(),age=(now-hrBan.at)/1000;if(age>hrBan.t)hrBan=null;else{const [txt,c]=HROP[hrBan.c],a=Math.min(1,age*6,(hrBan.t-age)*2),sc=1+Math.max(0,.25-age)*1.2,fs=Math.round(Math.min(W*.075,46));
  g.save();g.globalAlpha=a;g.translate(W/2,H*.69);g.scale(sc,sc);g.textAlign='center';g.font='900 '+fs+'px Cinzel,serif';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=c;g.shadowColor=c;g.shadowBlur=18;g.fillText(txt,0,0);g.shadowBlur=0;
  g.font='800 '+Math.round(fs*.38)+'px "Alegreya Sans",sans-serif';g.lineWidth=4;g.strokeText('— '+hrBan.n,0,fs*.62);g.fillStyle='#f3ead8';g.fillText('— '+hrBan.n,0,fs*.62);g.restore()}}
}catch(e){}}}

/* ---------- knappar: avbryt och raidverktyg ---------- */
const hrCss=document.createElement('style');hrCss.textContent=`
#hrKick{position:fixed;z-index:31;width:64px;height:64px;border-radius:50%;border:3px solid #7fd0ff;background:radial-gradient(circle at 45% 35%,#2a6ab8,#081a3a);color:#fff;font:900 11px Cinzel,serif;box-shadow:0 0 0 2px #000,0 0 22px #3a8aff;display:grid;place-items:center;line-height:1.05;padding:0;text-shadow:0 1px 2px #000}
#hrKick[hidden],#hrBtn[hidden],#hrPop[hidden]{display:none!important}
#hrKick.cd{filter:grayscale(.9) brightness(.6)}#hrKick i{font-style:normal;font-size:22px;display:block}
#hrBtn{position:fixed;z-index:31;width:40px;height:40px;border-radius:8px;border:1.5px solid #8a6a3a;background:linear-gradient(#5a1a16,#2a0c0a);box-shadow:0 0 0 1.5px #000,0 4px 12px #000a;font-size:20px;padding:0;display:grid;place-items:center}
body:not(.pc) #hrBtn{width:36px;height:36px;font-size:18px}
#hrPop{position:fixed;z-index:60;background:linear-gradient(#2a1612,#140a08);border:1.5px solid #8a6a3a;border-radius:10px;padding:8px;box-shadow:0 0 0 1.5px #000,0 8px 26px #000c;width:min(330px,92vw)}
#hrPop h4{margin:2px 2px 6px;font:800 11px Cinzel,serif;color:var(--gold);letter-spacing:.06em;text-transform:uppercase}
#hrPop .g{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}
#hrPop button{border:1px solid #6a4a2a;border-radius:6px;background:#3a1e16;color:#f3ead8;font:700 12px "Alegreya Sans",sans-serif;padding:7px 2px;min-height:34px}
#hrPop .mk button{font-size:20px;padding:3px 0}#hrPop .row2{display:flex;gap:5px;flex-wrap:wrap}#hrPop .row2 button{flex:1;min-width:30%}
#hrPop .sel{outline:2px solid var(--gold)}`;document.head.append(hrCss);
const hrKickB=el('button',{id:'hrKick',type:'button',hidden:true},el('i',{textContent:'✋'}),el('span',{textContent:'AVBRYT'}));
const hrBtn=el('button',{id:'hrBtn',type:'button',hidden:true,title:'Raidverktyg (7)',textContent:'📣'});
const hrPop=el('div',{id:'hrPop',hidden:true});document.body.append(hrKickB,hrBtn,hrPop);
hrKickB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hrKick()});
hrBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hrPopToggle()});
let hrMkHow='t';
function hrPopToggle(force){const show=force!=null?force:hrPop.hidden;hrPop.hidden=!show;if(show)hrPopFill();hrPlace()}
function hrPopFill(){hrPop.replaceChildren();const B=(t,f,cls)=>{const b=el('button',{type:'button',textContent:t,className:cls||''});b.addEventListener('click',e=>{e.stopPropagation();f()});return b};
 hrPop.append(el('h4',{textContent:'Snabbrop till gruppen'}),el('div',{className:'g'},...HROP.map(([t,c],i)=>{const b=B(t,()=>{hrRop(i);hrPopToggle(false)});b.style.color=c;return b})));
 hrPop.append(el('h4',{textContent:'Markörer'}),el('div',{className:'row2',style:'margin-bottom:6px'},B('På målet',()=>{hrMkHow='t';hrPopFill()},hrMkHow==='t'?'sel':''),B('På marken',()=>{hrMkHow='g';hrPopFill()},hrMkHow==='g'?'sel':''),B('På mig',()=>{hrMkHow='me';hrPopFill()},hrMkHow==='me'?'sel':'')),
  el('div',{className:'g mk'},...HMK.map(([ch,c,n],i)=>{const b=B(ch,()=>{hrMark(i,hrMkHow);hrPopToggle(false)});b.style.color=c;b.title=n;return b})),
  el('div',{className:'row2'},B('Rensa markörer',()=>{hrMarkClear();hrPopToggle(false)}),B('Raid-analys',()=>{hrPopToggle(false);hrWipeSel=0;openPnl('hrwipe')}),B('Stäng',()=>hrPopToggle(false))))}
function hrPlace(){const mb=$('#bMenu');if(!mb)return;const r=mb.getBoundingClientRect();if(!r.width)return;hrBtn.style.left=Math.round(r.left-(r.width+6))+'px';hrBtn.style.top=Math.round(r.top)+'px';
 if(!hrPop.hidden){const pw=hrPop.offsetWidth||300;hrPop.style.left=Math.max(6,Math.min(innerWidth-pw-6,Math.round(r.right-pw)))+'px';hrPop.style.top=Math.round(r.bottom+6)+'px'}
 const mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.3,230):Math.min(W*.36,340),cv2=cv.getBoundingClientRect(),sx=cv2.width/W,y=(mob?(Z&&Z.z==='drake'?116:70):(Z&&Z.z==='drake'?80:40));
 hrKickB.style.left=Math.round(cv2.left+(W/2+w/2+12)*sx)+'px';hrKickB.style.top=Math.round(cv2.top+(y-22)*sx)+'px'}
let hrUIt=0;function hrUI(){const now=performance.now();if(now-hrUIt<120)return;hrUIt=now;
 const inP=!!(P&&P.party&&P.party.mem&&P.party.mem.length>1),showBtn=!!hero&&(hrInZ()||inP)&&!CIN;if(hrBtn.hidden===showBtn)hrBtn.hidden=!showBtn;if(!showBtn&&!hrPop.hidden)hrPop.hidden=true;
 const h=hrInZ()?hrState():null,b=h&&h.c?hrCastPos(h.c):null,near=b&&P.dead<=0&&Math.hypot(b.x-P.x,b.y-P.y)<=520;try{if(typeof updAtkBtn==='function')updAtkBtn()}catch(e){}hrKickB.hidden=!near||(typeof ATKMODE!=='undefined'&&ATKMODE==='kick');/* vid avbryt gör attack-knappen jobbet (js/3-strid.js) */
 if(near){hrKickB.classList.toggle('cd',hrKcd>0);hrKickB.lastChild.textContent=hrKcd>0?Math.ceil(hrKcd)+' s':'AVBRYT'+(document.body.classList.contains('pc')?' (6)':'')}
 if(showBtn||near)hrPlace()}
addEventListener('keydown',e=>{if(!hero||typing())return;if(e.key==='6'){hrKick();e.preventDefault()}else if(e.key==='7'){if(!hrBtn.hidden)hrPopToggle()}else if(e.key==='Escape'&&!hrPop.hidden)hrPopToggle(false)});
addEventListener('pointerdown',e=>{if(!hrPop.hidden&&!hrPop.contains(e.target)&&e.target!==hrBtn)hrPopToggle(false)},true);
addEventListener('resize',()=>{try{hrPlace()}catch(e){}});

/* ---------- 28: wipe-analys ---------- */
let hrWipeSel=0;const hrFmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
PANELS.hrwipe=T2=>{T2.textContent='Raid-analys';if(!HRA.length){pnlB.append(Pp('Inga försök än. Analysen fylls i automatiskt när ni slåss mot Nidhögg eller raidbossarna – vid en wipe öppnas den direkt.'));return}
 if(HRA.length>1)pnlB.append(el('div',{className:'row',style:'margin-top:0'},...HRA.map((r,i)=>Bt((i===0?'Senaste':'#'+(HRA.length-i))+' · '+r.res,()=>{hrWipeSel=i;renderPnl()},i===hrWipeSel?'gold':''))));
 const r=HRA[Math.min(hrWipeSel,HRA.length-1)],dn=r.z==='drake'?HRD[r.df].n:DIFF[r.df].n;
 pnlB.append(H3((r.z==='drake'?'Nidhögg':'Fackelraiden')+' · '+dn+' · '+r.res),kv([['Stridstid',hrFmt(r.dur)],['Bossens liv kvar',r.res==='Seger'?'0 %':Math.ceil(r.minF*100)+' %'],['Spelare',r.peak],['Döda',r.deaths.length]]));
 const ds=r.deaths.slice().sort((a,b)=>a.t-b.t);
 pnlB.append(H3('Dödsfall i ordning'));if(!ds.length)pnlB.append(Pp('Ingen dog. Snyggt!'));else{pnlB.append(Pp('Först ut: '+ds[0].n+' – '+ds[0].c+' vid '+hrFmt(ds[0].t),'','color:#ff9a7a;font-weight:700'));for(const d of ds.slice(0,12))pnlB.append(Pp(hrFmt(d.t)+' · '+d.n+' – '+d.c,'small'))}
 pnlB.append(H3('Mekaniker som träffade'));const names=Object.keys(r.mech);if(!names.length)pnlB.append(Pp('Ingen blev träffad av något som gick att undvika.'));
 for(const n of names.sort((a,b)=>Object.values(r.mech[b]).reduce((x,y)=>x+y,0)-Object.values(r.mech[a]).reduce((x,y)=>x+y,0)))pnlB.append(Pp(n+': '+Object.entries(r.mech[n]).map(([k,v])=>k+' ×'+v).join(', '),'small'));
 const kk=Object.entries(r.kicks);pnlB.append(H3('Avbrott'),kv([['Lyckade avbrott',kk.reduce((x,[,v])=>x+v,0)],['Missade (hela raiden tog skada)',r.blast],['Soak klarade / missade',r.sok+' / '+r.sfail]]));
 if(kk.length)pnlB.append(Pp(kk.sort((a,b)=>b[1]-a[1]).map(([n,v])=>n+' ×'+v).join(' · '),'small'));
 const tips=[];if(r.blast)tips.push('Bestäm en avbrottsordning innan pull (1, 2, 3 …). Avbryt har 15 s nedkylning, så på Mytisk måste minst två turas om.');
 if(r.sfail)tips.push('Minst '+(r.z==='drake'?HRD[r.df].need:2)+' spelare måste stå i de lila cirklarna innan de går av. Använd "Stå i cirkeln!" och en markör.');
 const all=Object.values(r.mech).reduce((o,m)=>{for(const k in m)o[k]=(o[k]||0)+m[k];return o},{});
 if(all['Svansslag'])tips.push('Stå inte bakom Nidhögg – svansen slår allt i en kon bakom henne. Stå på sidan.');
 if(all['Eldandning'])tips.push('Eldandningen går mot den som står längst bort – låt en spelare ta den långt från gruppen.');
 if(all['Eldpentagram']||all['Grön slime'])tips.push('Gå ut ur elden och slemmet direkt – skadan tickar varje halv sekund.');
 if(ds.some(d=>/klor/i.test(d.c)))tips.push('Tanken dog av Brännande klor. Byt tank (Hån) innan stackarna når gränsen.');
 if(!tips.length&&r.res!=='Seger')tips.push('Ingen tydlig miss – mer skada eller bättre helning behövs. Kolla mätaren (K).');
 if(tips.length)pnlB.append(H3('Tips till nästa försök'),...tips.map(t=>Pp('• '+t,'small')))};
{const _mn=PANELS.meny;PANELS.meny=T2=>{_mn(T2);try{const grids=[...pnlB.querySelectorAll('.mg')];const v=grids.find(g2=>g2.textContent==='Verktyg');const grid=v&&v.nextElementSibling;if(grid){
 grid.append(el('button',{type:'button',className:'mt',on:()=>{closePnl();hrWipeSel=0;openPnl('hrwipe')}},el('i',{textContent:'🧾'}),el('span',{textContent:'Raid-analys'})),
  el('button',{type:'button',className:'mt',on:()=>{closePnl();hrBtn.hidden=false;hrPopToggle(true)}},el('i',{textContent:'📣'}),el('span',{textContent:'Raidverktyg'})))}}catch(e){}}}

/* ---------- 1: välj svårighetsgrad för Nidhögg ---------- */
PANELS.hrdf=T2=>{T2.textContent='Nidhögg · svårighetsgrad';const cur=hrDf(),busy=DR.lead?(DR.ph>0||DR.dd):true;
 pnlB.append(Pp(DR.lead?(busy?'Du kan bara byta när Nidhögg inte är i strid.':'Du leder raiden och väljer svårighetsgrad.'):'Bara raidens ledare (den som varit längst i zonen) kan välja.'));
 HRD.forEach((d,i)=>{const lines=[i===0?'Grundmekanikerna och Ragnarök-vrål som ska avbrytas var 24:e s.':i===1?'×2 liv, ×1,3 skada. Lila soak-cirklar (minst 2 spelare), svansslag bakom henne, avbryt var 15:e s, byt tank vid ×5. Raseri efter 7 min.':'×3,5 liv, ×1,7 skada. Soak med 3 spelare (två cirklar i stora grupper), svansslag var 9:e s, avbryt var 10:e s (kräver turordning), byt tank vid ×4. Raseri efter 6 min.'];
  pnlB.append(el('div',{className:'card',style:'margin-top:8px;padding:8px;border:1px solid '+d.c+'66;border-radius:8px'},el('b',{textContent:d.n,style:'color:'+d.c}),Pp(lines[0],'small'),
   Bt(i===cur?'Vald':'Välj '+d.n,()=>{if(!DR.lead||busy)return;DR.df=i;drReset(drPlayers().length);msg('Nidhögg: '+d.n);renderPnl()},i===cur?'gold':'',!DR.lead||busy||i===cur)))});
 pnlB.append(Pp('Heroisk och Mytisk ger mer loot, fler orber och titlarna Drakdräparen och Mytisk drakdräpare.','small','margin-top:8px'))};
{const _a=act10;act10=function(){const r=_a();if(r)return r;if(hero&&Z&&Z.z==='drake'&&Z.safe&&Math.hypot(P.x/T-Z.safe.x,P.y/T-Z.safe.y)<Z.safe.r+1.5)return{k:'v10',l:'Svårighetsgrad · '+HRD[hrDf()].n,f:()=>openPnl('hrdf')};return r}}

/* =================== Själaslukaren: 90-sekunderscykel, blodsugning, smittat blod, vansinne, ormyngel och giftblod =================== */
RB[2].adds=0;RB[0].hp=9.3; /* Gravvaktaren: ~1,5–2 min för 5 (Robin 06:04) */ RB[1].hp=11.1; /* Frostdrottningen ~240 000 (Robin 06:55) */RB[2].hp=13; /* Själaslukaren ~280 000 (Robin 11:06) */RB[3].hp=56;
const HK={t0:0,seen:new Set(),drain:0,pb:0,pbTk:3,cb:0,cbTk:1,ins:0,insTk:0,clouds:[],sons:[],warned:0,on:0};
const hkB=()=>typeof RA!=='undefined'?RA.bs.find(b=>b.i===2):null;
// ledaren: tider räknas per strid
{const _l=raLead;raLead=function(dt,ps){_l(dt,ps);try{const b=hkB();if(!b){RA.hk=null;return}const h=RA.hk=RA.hk||{el:0,sip:45,cb:10,ins:22,son:6,w:0};const alive=ps.filter(p=>!p.dead);if(b.gvDie)return;h.el+=dt;
  const ev=(k,o)=>{if(typeof hrEv==='function')hrEv(k,Object.assign({t:4},o))};
  h.sip-=dt;if(h.sip<=5&&!h.w){h.w=1;ev('hkw',{})}if(h.sip<=0){h.sip=90;h.w=0;ev('hks',{})}
  h.cb-=dt;if(h.cb<=0&&alive.length){h.cb=14;const p=alive[Math.random()*alive.length|0];ev('hkc',{ids:[String(p.id)]})}
  h.ins-=dt;if(h.ins<=0&&alive.length>1){h.ins=25;const nt=alive.filter(p=>p.ro!=='tank'),pl=nt.length?nt:alive,tg=pl[Math.random()*pl.length|0];ev('hki',{ids:[String(tg.id)]})}
  h.son-=dt;if(h.son<=0){h.son=20;for(let j=0;j<2;j++){const a=Math.random()*6.28;ev('hko',{x:Math.round(20.5*T+Math.cos(a)*11*T),y:Math.round(20.5*T+Math.sin(a)*11*T)})}}
 }catch(e){}}}
// blodsugningens resultat: ledaren läker eller skadar bossen
const hkSipSeen=new Map(); /* Blodsugning: ett kast-id får bara verka en gång (J1-01) */
function hkSiphonResult(pois,id){const b=hkB();if(!b)return;if(id){const now=performance.now();if(hkSipSeen.has(id))return;for(const [k,t] of hkSipSeen)if(now-t>120000)hkSipSeen.delete(k);hkSipSeen.set(id,now)}if(pois)b.hp-=b.mhp*.08;else b.hp=Math.min(b.mhp,b.hp+b.mhp*.12)}
let hkOn=0;function hkNet(){if(hkOn||!room||!room.on)return;hkOn=1;try{
 room.on('hksr',m=>{if(m.sameTab||!RA.lead||!Z||!(Z.z==='raid'&&Z.rtorch))return;if(!n1Ok(m,'hksr',0,1))return;hkSiphonResult(!!(m.data&&m.data.p),m.data&&m.data.id)},()=>{});
 room.on('hkcb',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data||String(m.data.to)!==String(myLab))return;if(!HK.cb){HK.cb=20;HK.cbTk=1;msg('Smittat blod sprider sig till dig! Gå bort från de andra')}else HK.cb=20},()=>{});
 room.on('hkih',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data||String(m.data.to)!==String(myLab))return;if(!n1Ok(m,'hkih',1000,0,300))return;if(typeof hrTrue==='function')hrTrue(.05,'Vansinnig allierad',false)},()=>{});
 room.on('hkcl',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data)return;HK.clouds.push({x:num(m.data.x),y:num(m.data.y),t:15})},()=>{})}catch(e){}}
function hkCloud(x,y){HK.clouds.push({x,y,t:15});if(room)room.emit('hkcl',{x:Math.round(x),y:Math.round(y)}).catch(()=>{})}
// varje klient
function hkTick(dt){if(!hero||!Z||!(Z.z==='raid'&&Z.rtorch)){HK.on=0;HK.clouds=[];HK.sons=[];HK.cb=0;HK.ins=0;HK.drain=0;if(LKF&&LKF.ins)LKF=lkFull();return}hkNet();
 const m2=typeof RAM!=='undefined'?RAM[2]:null,act=!!(m2&&!m2.dead);if(act&&!HK.on){HK.on=1;HK.t0=performance.now()}if(!act)HK.on=0;
 const h=typeof hrState==='function'?hrState():null;
 if(h)for(const e of h.ev){if(!/^hk/.test(e.k)||HK.seen.has(e.i))continue;HK.seen.add(e.i);if(HK.seen.size>200)HK.seen=new Set([...HK.seen].slice(-100));
  if(e.k==='hkw'){msg('Själaslukaren förbereder Blodsugning! Hämta giftblod från ormarnas moln')}
  else if(e.k==='hks'){try{hkSipBots(e.i)}catch(err){}if(P.dead>0)continue;const pois=HK.pb>0;if(RA.lead)hkSiphonResult(pois,e.i);else if(room)room.emit('hksr',{p:pois?1:0,id:e.i}).catch(()=>{});
   P.db.stun={t:8,dps:0,tk:.5};if(pois){pop(P.x,P.y-110,'Giftblodet skadar Själaslukaren!','#ff6a6a')}else{HK.drain=8;pop(P.x,P.y-110,'Blodsugning! Bossen läker av dig','#7dff6a')}}
  else if(e.k==='hkc'){try{hkCbBot(e.ids)}catch(err){}if(e.ids.includes(String(myLab))&&P.dead<=0){HK.cb=20;HK.cbTk=1;if(typeof hrTrue==='function')hrTrue(.1,'Smittat blod',false);msg('Smittat blod! Håll avstånd från gruppen')}}
  else if(e.k==='hki'){try{hkMad(e.ids[0])}catch(err){}if(e.ids.includes(String(myLab))&&P.dead<=0){HK.ins=10;HK.insTk=1;LKF=lkFull();msg('Själaslukaren tar över ditt sinne!')}else{const q=peers.get(e.ids[0]);if(q)msg((q.n||'Någon')+' har drabbats av vansinne · håll er undan!')}}
  else if(e.k==='hko'){const mm=mkMobFrom(9,60,e.x,e.y,{local:1});mm.tint='#5aa04a';mm.mhp*=6*(DIFF[RA.df||0]||DIFF[0]).hp;mm.hp=mm.mhp;mm.dmg*=1.5;mm.hkSon=1;mobs.push(mm);HK.sons.push(mm)}}
 // döda ormar lämnar giftmoln
 for(const s of HK.sons)if((s.dead||s.hp<=0)&&!s._cl){s._cl=1;hkCloud(s.x,s.y);msg('Ett giftmoln bildas · gå in i det för att få Giftblod')}HK.sons=HK.sons.filter(s=>!s._cl&&mobs.includes(s));
 for(const c of HK.clouds)c.t-=dt;HK.clouds=HK.clouds.filter(c=>c.t>0);
 if(P.dead<=0)for(const c of HK.clouds)if(Math.hypot(P.x-c.x,(P.y-c.y)/.62)<70){if(HK.pb<=0)msg('Du har Giftblod i 60 s · skyddar mot Blodsugning');HK.pb=60;break}
 // giftblod: naturskada var 3:e sekund
 if(HK.pb>0){HK.pb-=dt;HK.pbTk-=dt;if(HK.pbTk<=0){HK.pbTk=3;if(P.dead<=0&&typeof hrTrue==='function')hrTrue(.02,'Giftblod',false)}}
 // blodsugning dränerar liv varje sekund
 if(HK.drain>0){const before=HK.drain;HK.drain-=dt;if(Math.floor(before)!==Math.floor(HK.drain)&&P.dead<=0&&typeof hrTrue==='function')hrTrue(.06,'Blodsugning',true)}
 // smittat blod: tick varje sekund och kan hoppa till andra i närheten
 if(HK.cb>0){HK.cb-=dt;HK.cbTk-=dt;if(HK.cbTk<=0){HK.cbTk=1;if(P.dead<=0&&typeof hrTrue==='function')hrTrue(.02,'Smittat blod',false);
   for(const q of peers.values())if(q.z===Z.z&&!q.dead&&!q.bot&&!q.dummy&&Math.hypot(q.x-P.x,q.y-P.y)<90&&Math.random()<.25&&room)room.emit('hkcb',{to:q.id}).catch(()=>{})}if(P.dead>0)HK.cb=0}
 // vansinne: du styrs av bossen, går mot närmaste allierade och slår dem
 if(HK.ins>0){HK.ins-=dt;P.db.stun={t:.2,dps:0,tk:.5};let best=null,bd=1e9;for(const q of peers.values()){if(q.z!==Z.z||q.dead||q.dummy||!Number.isFinite(q.x)||!Number.isFinite(q.y))continue;const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;best=q}}
  if(best){const d=bd||1;if(d>50){const nx=P.x+(best.x-P.x)/d*150*dt,ny=P.y+(best.y-P.y)/d*150*dt;if(!blocked(nx,ny,12)){P.x=nx;P.y=ny}}P.face=Math.atan2(best.y-P.y,best.x-P.x);HK.insTk-=dt;if(d<70&&HK.insTk<=0){HK.insTk=1.2;P.swing=.27;P.swc++;const bb=best.bot?BOTS.find(x=>x.id===best.id):null;if(bb){try{hkBotDmg(bb,bb.mhp*.05,'Vansinne')}catch(err){}}else if(room)room.emit('hkih',{to:best.id}).catch(()=>{})}}
  if(HK.ins<=0||P.dead>0){HK.ins=0;LKF=lkFull();if(P.db.stun&&P.db.stun.t<=.25)delete P.db.stun;msg('Du är fri från vansinnet')}}}
function stormBoltSafe(a,b,c){try{const pts=[],n=8;for(let k=0;k<=n;k++){const t=k/n;pts.push([a.x+(b.x-a.x)*t+(k&&k<n?(Math.random()-.5)*18:0),a.y-30+(b.y-a.y-20)*t])}bolts.push({pts,t:.45});fxAdd({k:'beam',x1:a.x,y1:a.y-30,x2:b.x,y2:b.y-40,c,t:.6,m:.6})}catch(e){}}
// bossens raseri: 5 % liv och efter 10 minuter
function hkMul(b){if(!b||b.i!==2)return 1;let m=1;const hp=b.hp!=null?b.hp:b.h,mhp=b.mhp||b.m;if(mhp&&hp<mhp*.05)m*=1.6;return m}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);try{hkTick(dt||0)}catch(e){repErr&&repErr('hkTick '+e.message,'')}}}
// giftmoln och vansinne syns
{const _f=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_f(x0,x1,y0,y1,tm);if(!Z||!(Z.z==='raid'&&Z.rtorch))return;try{for(const c of HK.clouds){const a=Math.min(1,c.t/2,(15-c.t)*3);g.save();g.globalAlpha=a*.75;const gr=g.createRadialGradient(c.x,c.y,6,c.x,c.y,70);gr.addColorStop(0,'rgba(140,255,90,.8)');gr.addColorStop(.6,'rgba(70,170,40,.5)');gr.addColorStop(1,'rgba(30,90,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(c.x,c.y,70,44,0,0,7);g.fill();
 for(let k=0;k<5;k++){const bp=(tm*.6+k*.2)%1;g.strokeStyle='rgba(200,255,160,'+(1-bp)*.8+')';g.lineWidth=1.4;g.beginPath();g.arc(c.x+Math.cos(k*2.1+c.x)*30,c.y+Math.sin(k*1.7)*16-bp*30,3+bp*4,0,7);g.stroke()}g.restore()}}catch(e){}}}
{const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.ins)o.ins=1;return o}}
{const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);if(HK.ins>0)o.ins=1;return o}}
{const _dh2=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){if(lk&&lk.ins&&!dead){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';g.globalAlpha=.6+.25*Math.sin(tm*6);g.drawImage(spr('#ff2a2a'),-80,-180,160,200);g.restore();g.save();g.translate(x,y);g.scale(2,2);try{return _dh2.call(this,0,0,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref)}finally{g.restore()}}return _dh2.apply(this,arguments)}}
{const _dwH=drawWeather;drawWeather=function(){_dwH.apply(this,arguments);try{if(!hero||!Z||!(Z.z==='raid'&&Z.rtorch))return;const lines=[];if(HK.pb>0)lines.push(['Giftblod '+Math.ceil(HK.pb)+' s','#9aff6a']);if(HK.cb>0)lines.push(['Smittat blod '+Math.ceil(HK.cb)+' s','#ff6a7a']);if(HK.ins>0)lines.push(['Vansinne '+Math.ceil(HK.ins)+' s','#d08aff']);
 {const st=typeof raState==='function'?raState():null;if(st&&st.bs&&st.bs.length){const o=raSolo();if(o.a>1)lines.push([o.a>2?'För få spelare: bossen tar 75 % mindre skada och slår 2,5× hårdare':'Bara två: bossen tar 50 % mindre skada och slår 1,6× hårdare','#ff9a4a'])}}if(HK.on&&RA.hk){const s=Math.max(0,Math.ceil(RA.hk.sip));lines.push(['Blodsugning om '+s+' s','#ffb0b0'])}
 g.save();g.font='800 13px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';lines.forEach(([t,c],i)=>{const y=132+i*18;g.strokeText(t,W/2,y);g.fillStyle=c;g.fillText(t,W/2,y)});g.restore()}catch(e){}}}


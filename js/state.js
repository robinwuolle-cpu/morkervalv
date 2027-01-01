/* Mörkervalv · state.js — världsstate: mobs/shots/fx/loot, meddelandekö, monsterhändelser
   Utbruten ur js/2-regler.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/2-regler.js; flytta inte script-taggen. */
/* =================== state =================== */
let mobs=[],shots=[],fx=[],txt=[],loot=[],fullMsg=0,portalCd=0,chan=null,campT=0;
const msgEl=$('#msg');let msgT=0,msgCur=null;const msgQ=[];
/* Robin 2026-12-14: mittentexter köas i stället för att skriva över varandra.
   Prioritet 2 = viktigt (seger/nivå/arena/invasion), 0 = smått (fel/zonnamn) med
   kortare visning. Dubbletter slås ihop, kön max 4 (lägsta prioritet åker ut),
   viktigt avbryter smått som visats >0,7 s. */
const msgPrio=s=>/^(Seger|Du föll|Nivå \d|Uppdrag klart|Kapitel|Zonen är befriad|Arena 1 mot 1 mot|PvE-arena|📢|Upplåst|Ny berättelse|Jättedraken har landat|.*har vaknat!)/.test(s)?2:/^(Inte nog|Väskan är full|Inget mål|Du är i strid|Vänta på grindarna|Läkedrycker|Det gick inte|Kräver|Du lämnade|Arenan ·|Lägret ·)/.test(s)||/ · nivå \d+$/.test(s)?0:1;
function msgShow(){const n=msgQ.shift();if(!n){msgCur=null;msgEl.classList.remove('on');return}msgCur=n;n.t0=performance.now();msgEl.textContent=n.s;msgEl.classList.add('on');clearTimeout(msgT);msgT=setTimeout(msgShow,n.d)}
function msg(s){s=String(s);const p=msgPrio(s);
 if((msgCur&&msgCur.s===s)||msgQ.some(q=>q.s===s))return;
 const item={s,p,d:p===2?2800:p===0?1400:2200};
 if(!msgCur){msgQ.push(item);msgShow();return}
 if(p>msgCur.p&&performance.now()-msgCur.t0>700){const old=msgCur;msgQ.unshift(item);if(old.p>0)msgQ.splice(1,0,old);msgShow();return}
 let i=msgQ.findIndex(q=>q.p<p);if(i<0)i=msgQ.length;msgQ.splice(i,0,item);
 while(msgQ.length>4)msgQ.pop()}
window.__msgState=()=>({cur:msgCur?msgCur.s:null,q:msgQ.map(q=>q.s)});
/* Stridstext-banor (v208): alla pops steg rakt upp från samma punkt och lade sig
   ovanpå varandra och namnplattan. pop() klassar nu varje text efter sträng/färg
   och ger den egen bana: skadesiffror sprids i sidled och driver utåt, skada på
   hjälten går åt vänster, heal åt höger, ord-labels (Kombo!, Rullattack m.fl.)
   stiger långsamt och staplas i sidled (±85 px — uppåt finns bara namnplattan),
   max stighöjd (cap) så inget driver upp i namnplattan, och max 7 pops per
   ankare — äldsta tonas ut snabbare i stället för att staplas. Färger/storlekar
   är orörda; renderingen i 5-grafik.js läser samma fält. */
const popLane=(s,c)=>{
 if(/^-\d+ HP$/.test(s))return 'hurt';
 if(c==='#7dff9a')return 'heal';
 if(/^[+-]?\d+!?$/.test(s))return 'dmg';
 if(s[0]==='+')return 'loot';
 return 'label'};
let popSide=0;
const pop=(x,y,s,c,sm,who)=>{if(who==='other')return; /* Robin 2026-12-15: stridstext bara egen — andras skada/heal taggas 'other' vid källan och visas aldrig; egen dmg, skada på mig och heals på mig orörda */
 const lane=popLane(s,c);let ox=0,vx=0,vy=34,cap=46;
 if(lane==='dmg'){ox=(popSide++%2?1:-1)*(18+Math.random()*12);vx=ox*2;cap=30}
 else if(lane==='hurt'){ox=-30-Math.random()*10;vx=-16;vy=26;cap=40}
 else if(lane==='heal'){ox=30+Math.random()*10;vx=16;vy=26;cap=40}
 else if(lane==='label'){ox=(Math.random()-.5)*10;vy=16;cap=14;
  let n=0;for(const t of txt)if(t.lane==='label'&&Math.abs(t.x-x)<170&&Math.abs(t.y-y)<60)n++;
  if(n>0)ox=(n%2?1:-1)*85*Math.ceil(n/2)}
 else{ox=(Math.random()-.5)*24;vy=30;cap=40}
 x+=ox;
 let near=0,old=null;for(const t of txt)if(Math.abs(t.x-x)<70&&Math.abs(t.y-y)<70){near++;if(!old)old=t}
 /* Robin 2026-12-14: stramare stridstext-tak i raid/invasion (32/5 i stället för
    48/7). Immune/Absorberat/AVBRYT visas alltid — de tränger undan äldsta oviktiga. */
 const imp=/^(Immune|Absorberat|AVBRYT)/.test(s);
 const busy=!!Z&&(Z.z==='raid'||(typeof invOn==='function'&&invOn())||(typeof __occHere==='function'&&__occHere()));
 if(near>=(busy?5:7)&&old&&!imp)old.t=Math.min(old.t,.2);
 while(txt.length>=(busy?32:48)){const v=txt.find(t=>!/^(Immune|Absorberat|AVBRYT)/.test(t.s));if(!v)break;txt.splice(txt.indexOf(v),1)}
 /* Robin 14:42: texter som hamnar ovanpå varandra staplas uppåt i stället för att täcka varandra */
 for(let k=0;k<6;k++){let hit=false;for(const t of txt)if(t.t>.35&&Math.abs(t.x-x)<56&&Math.abs(t.y-y)<15){hit=true;break}if(!hit)break;y-=16}
 const o=poolGet('txt');o.x=x;o.y=y;o.y0=y;o.s=s;o.c=c;o.t=1;o.sm=sm||0;o.lane=lane;o.vx=vx;o.vy=vy;o.cap=cap;txt.push(o)};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
const dayPhase=()=>(Date.now()/1000/1200)%1;
const isNight=()=>{const p=dayPhase();return p>.62&&p<.97};
const cntAdd=(k,v=1)=>{hero.cnt[k]=(hero.cnt[k]||0)+v};
function mkMobFrom(t,lv,x,y,o){const _m=mkMobFrom0(t,lv,x,y,o);if(_m.el&&!_m.rare&&!_m.boss&&!_m.wb&&!(o&&o.split)){const ks=Object.keys(EAF);_m.af=ks[(Math.random()*ks.length)|0];if(_m.af==='skold')_m.sh=_m.mhp*.4;_m.tt=3+Math.random()*3}return _m}
function mkMobFrom0(t,lv,x,y,o){o=o||{};const b=MT[t];const dm=P.dm,mp=isDung(Z.z)&&dm&&dm.lvl?dm.lvl:0,aff=mp?dm.aff:'';const el=!!o.el,rare=o.rare,boss=o.boss,wb=o.wb;
 const k=1+.35*(lv-1),hm=wb?60:boss?14:rare?5:el?3:1,night=isNight()?1.2:1;
 const hp=b.hp*k*hm*(1+.12*mp)*(aff==='forst'?1.25:1);
 return{x,y,hx:x,hy:y,t,lv,el:el||!!rare||!!boss||!!wb,rare,boss,wb,r:b.r*(wb?2.6:rare||boss?1.5:el?1.25:1),mhp:hp,hp,dmg:b.dmg*(1+.25*(lv-1))*(el?1.5:1)*(rare?1.8:1)*(boss?2.2:1)*(wb?3:1)*night*(1+.08*mp),
  sp:b.sp*(el?1.1:1)*(aff==='rasande'?1.25:1)*(wb?.8:1),xp:b.xp*(1+.3*(lv-1))*(el?4:1)*(rare?8:1)*(boss?20:1)*(wb?40:1)*(night>1?1.25:1),acd:0,wa:Math.random()*6.28,wt:0,hit:0,ph:Math.random()*6,lunge:0,idle:0,dead:0,db:{},myDmg:0,cid:o.cid||'',aff,aggro:0,local:!!o.local,dmLv:mp,dmAf:aff}}
let _wbC=null;function worldBoss(){const h=Math.floor(Date.now()/36e5),min=(Date.now()/6e4)%60;if(min>25)return null;if(_wbC&&_wbC.h===h)return{z:_wbC.z,h,min,camp:_wbC.camp};const z=WILD[hash('wb'+h)%WILD.length];const zone=ZONES[z]||getZone(z);if(!zone.camps.length)return null;const cp=zone.camps[hash('wbc'+h)%zone.camps.length];_wbC={h,z,camp:{id:'wb:'+h,x:cp.x,y:cp.y,t:9,lv:ZLV[z][1]+2,rare:'Jättedraken',wb:1}};return{z,h,min,camp:_wbC.camp}}
const respawnMs=c=>c.startsWith('raid2:')?144e5:/:secb$/.test(c)?864e5:c.startsWith('wev:')?18e5:c.startsWith('sb:')?864e5:/:hol$/.test(c)?6e5:c.startsWith('nil:')?864e5:c.startsWith('wb:')?36e5:/:r\d|:boss/.test(c)?600000:/krampus|pumpkung/.test(c)?900000:60000;
function campTick(){if(!wild())return;const now=Date.now(),list=Z.camps.slice(),wb=worldBoss();if(wb&&wb.z===Z.z)list.push(wb.camp);for(const c of sbCamps())if(c.z===Z.z)list.push(c.camp);for(const c of v11Camps())list.push(c);
 const active=new Set();for(const m of mobs)if(m.cid)active.add(m.cid);
 for(const c of list){if(mobs.length>=32)break;const st=Z.cs[c.id];if(active.has(c.id)||(st&&st.dead&&now<st.dead))continue;if(Math.hypot(c.x-P.x,c.y-P.y)>900)continue;
  const lv=c.lv||lvAt(c.x,c.y);const m=mkMobFrom(c.t,lv,c.x+((hash(c.id+':sx')%25)-12),c.y+((hash(c.id+':sy')%25)-12),{cid:c.id,rare:c.rare,boss:c.boss,wb:c.wb,el:!c.rare&&!c.boss&&(hash(c.id+Math.floor(now/6e5))%14===0)});m.wa=(hash(c.id+':wa')%628)/100;m.wt=1.5+(hash(c.id+':wt')%200)/100; /* v677: samma spawn/vandring start hos alla */
  if(st&&st.hp!=null&&now-st.hpT<60000){if(st.hp<=0)continue;m.hp=Math.min(m.mhp,st.hp)}mobs.push(m)}
 for(const m of mobs)if(m.cid&&Math.hypot(m.x-P.x,m.y-P.y)>1400){const s=Z.cs[m.cid]=Z.cs[m.cid]||{};s.hp=m.hp;s.hpT=now;m.gone=1}
 mobs=mobs.filter(m=>!m.gone)}
let lastWbH=-1;
function wbNotice(){const wb=worldBoss();if(!wb||wb.h===lastWbH||!hero)return;const st=getZone(wb.z).cs[wb.camp.id];if(st&&st.dead)return;lastWbH=wb.h;msg('Jättedraken har landat i '+ZN[wb.z]+'!')}

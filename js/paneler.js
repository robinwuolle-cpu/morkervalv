/* Mörkervalv · paneler.js — paneler: väska, handlare, karaktär, förhandsvisning
   Utbruten ur js/3-strid.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/3-strid.js; flytta inte script-taggen. */
/* =================== panels =================== */
const pnl=$('#pnl'),pnlB=$('#pnlB');let pnlK=null,sel=null,invTab='eq',ahTab='kop',ahSlot='alla',smTab='smide',barbTab='ut',socTab='van',bankTab='bank',topTab='l';let bagF=Math.PI/2,bagDrag=null;
function openPnl(k){pnlK=k;sel=null;if(k==='barber')barbAp=null;pnl.hidden=false;renderPnl()}
function closePnl(){if(pnlK==='trade'&&TR)tradeCancel(true);if(pnlK==='ah')ahSeller='';if(pnl&&document.activeElement&&pnl.contains(document.activeElement))document.activeElement.blur();pnlK=null;pnl.hidden=true}
function toggleInv(){if(pnlK==='inv')closePnl();else openPnl('inv')}
$('#pnlX').addEventListener('click',closePnl);
const iname=it=>it.n+(it.lp?' '+'★'.repeat(it.lp):'')+(it.up?' +'+it.up:'');
function statLines(it){return['dmg','def','hp','mp','res','crit','block','hit','dodge'].filter(k=>itemStat(it,k)).map(k=>'+'+itemStat(it,k)+(PCT.includes(k)?' % ':' ')+STN[k])}
/* v206 · symbol per föremålstyp i väskcellerna (Robin 21:07): hjälm/skor/svärd osv. */
const ITSYM={hjalm:'🪖',axlar:'🎽',mantel:'🧥',rustning:'🛡️',handskar:'🧤',stovlar:'👢',ring:'💍',skold:'🛡️',pet:'🐾',dolk2:'🗡️'};
const ITWSYM={Svärd:'⚔️',Yxa:'🪓',Klubba:'🔨',Dolk:'🗡️',Båge:'🏹',Stav:'🪄',Glaiv:'🌀'};
const itSym=it=>it.s==='vapen'?(ITWSYM[it.b]||'⚔️'):(ITSYM[it.s]||'');
function cell(it,label,onSel,off){const b=el('button',{type:'button',className:'cell'+(sel&&it&&sel.id===it.id?' sel':'')+(off?' off':'')});
 if(it){b.append(itemIconEl(it,40),el('span',{className:'cellBase',textContent:it.b+(it.up?' +'+it.up:''),style:'font-weight:700;color:'+RAR[it.r].c}),el('small',{className:'cellStat',textContent:it.s==='pet'?it.n:statLines(it)[0]||''}));if(label)b.append(el('small',{className:'slotLab',textContent:label}));if(it.lk)b.append(el('span',{className:'lkd',textContent:'🔒'}));if(isUpg(it))b.append(el('span',{className:'upg',textContent:'▲',title:'Bättre än det du bär'}));b.style.borderColor=RAR[it.r].c+'88';b.onclick=()=>{sel=it;if(onSel)onSel(it);renderPnl()}}
 else{b.append(el('small',{className:'slotLab',textContent:label||''}));b.disabled=true}return b}
function bagGrid(onSel,mark,list,size){list=list||hero.bag;size=size||BAG;const cells=[];for(let i=0;i<size;i++)cells.push(cell(list[i],'',onSel,mark&&list[i]&&mark(list[i])));return el('div',{className:'grid bag'},...cells)}
function tabs(cur,list,set){return el('div',{className:'tabs'},...list.map(([k,l])=>el('button',{type:'button',textContent:l,ariaPressed:String(cur===k),on:()=>{set(k);sel=null;renderPnl()}})))}
function kv(pairs){return el('div',{className:'kv'},...pairs.flatMap(([a,b])=>[el('span',{textContent:a}),el('span',{textContent:String(b)})]))}
const Bt=(t,on,cls,dis)=>el('button',{className:'btn'+(cls?' '+cls:''),type:'button',textContent:t,on,disabled:!!dis});
const LI=(title,sub,col,...btns)=>el('div',{className:'li'},el('div',null,el('b',{textContent:title,style:col?'color:'+col:''}),el('small',{textContent:sub||''})),btns.length?el('span',{style:'display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end'},...btns):null);
const Pp=(t,cls,st)=>el('p',{className:cls===undefined?'small':cls,textContent:t,style:st||''});
const H3=t=>el('h3',{textContent:t});
const bar=(v,c)=>el('div',{className:'xp',style:'height:8px;margin:4px 0'},el('i',{style:'width:'+Math.max(0,Math.min(100,v*100))+'%;background:'+(c||'var(--gold)')}));
const PANELS={};
function renderPnl(){if(!hero||!pnlK)return;pnlB.replaceChildren();const T2=$('#pnlT');const f=PANELS[pnlK];if(f)f(T2);else closePnl();pnl.classList.toggle('bagPnl',pnlK==='inv'&&invTab==='eq');pnl.classList.toggle('spbPnl',pnlK==='spb');pnl.classList.toggle('invPnl',pnlK==='inv')}
function itemCardBody(it){const d=el('div');
 const _ih=el('div',{style:'display:flex;gap:10px;align-items:center'});_ih.append(itemIconEl(it,64));
 const _it=el('div');_it.append(el('p',{textContent:iname(it),style:'font-weight:700;font-size:18px;color:'+RAR[it.r].c}),Pp(RAR[it.r].n+' '+(SLN[it.s]||'Sköld').toLowerCase()+' ('+it.b.toLowerCase()+') · nivå '+it.lv+(it.pvp?' · PvP':'')));_ih.append(_it);d.append(_ih);
 if(it.s==='pet')d.append(Pp('Ett husdjur som följer dig. Kan handlas och säljas tills du lär dig det.',''));
 for(const l of statLines(it))d.append(Pp(l,''));if(it.fx)d.append(Pp('Vapeneffekt: '+FXN[it.fx],'','color:'+FXC[it.fx][0]));
 if(it.en)d.append(Pp('Förtrollning: '+{eld:'Eld (brännskada)',frost:'Frost (saktar ner)',liv:'Livsstöld',skydd:'Skydd (+10 % försvar)'}[it.en],'','color:#c77dff'));
 if(it.so)d.append(Pp('Socklar: '+it.so.map(x=>x?GEMS[x].n:'tom').join(', '),'','color:#8fd0ff'));
 if(it.set)d.append(Pp('Set: '+setName(it.set,hero.cls)+' ('+(setCount()[it.set]||0)+'/'+(it.set==='l'?8:5)+' på dig) · 4 delar ger ett nytt utseende.','small','color:#9fe39a'));if(it.r>=4&&it.s!=='pet'&&it.s!=='ring')d.append(Pp('Lyser på din gubbe när du bär det.','small','color:#ff9a2e'));if(it.imm)d.append(Pp('Odödlig: överlever ett dödligt slag var femte minut.','','color:#e7a6ff'));
 if(it.s==='vapen'&&!CLW[hero.cls].includes(it.b))d.append(Pp(CL[hero.cls].n+' kan inte bära '+it.b.toLowerCase()+'.','small','color:#ff8a8a'));
 return d}
function itemDetail(it,buttons){const d=el('div',{className:'det'});if(!it){d.append(Pp('Tryck på ett föremål för att se det.'));return d}
 d.append(itemCardBody(it));
 const cur=hero.eq[it.s];if(cur&&cur.id!==it.id)d.append(Pp('Bär nu: '+iname(cur)+' ('+(statLines(cur).join(', ')||'inget')+')'));
 if(buttons&&buttons.length)d.append(el('div',{className:'row'},...buttons));if(pnlK==='inv'&&it.s!=='pet')d.append(el('div',{className:'row'},Bt(it.lk?'Lås upp':'Lås (kan inte säljas)',()=>{if(it.lk)delete it.lk;else it.lk=1;dirty=1;renderPnl()})));return d}
function itemActBtns(it,worn){return[Bt(worn?'Ta av':'Ta på',()=>equipToggle(it)),binBtn(it,worn),Bt(nearVendor()?'Sälj · '+it.v+' guld':'Sälj hos Handlaren',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!nearVendor()){startSellTrip(it);return}if(worn)hero.eq[it.s]=null;else hero.bag=hero.bag.filter(x=>x.id!==it.id);hero.gold+=it.v;sel=null;recalc();LK=look();dirty=1;renderPnl()},'red')]}
function itemCompare(it){const d=el('div',{className:'det'});const w=hero.eq[it.s];
 const card=(tag,itm)=>{const c=el('div',{className:'icard'});c.append(el('div',{className:'tag',textContent:tag}));if(itm)c.append(itemCardBody(itm));else c.append(Pp('Inget utrustat i denna plats.',''));return c};
 d.append(el('div',{className:'cmp2'},card('På dig',w&&w.id!==it.id?w:null),card('Detta',it)));

 d.append(el('div',{className:'row'},...itemActBtns(it,false)));
 if(pnlK==='inv'&&it.s!=='pet')d.append(el('div',{className:'row'},Bt(it.lk?'Lås upp':'Lås (kan inte säljas)',()=>{if(it.lk)delete it.lk;else it.lk=1;dirty=1;renderPnl()})));
 return d}
function equipToggle(it){const worn=hero.eq[it.s]&&hero.eq[it.s].id===it.id;if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq[it.s]=null;hero.bag.push(it)}else{if(it.s==='vapen'&&!CLW[hero.cls].includes(it.b)){msg('Din klass kan inte bära det');return}const old=hero.eq[it.s];hero.eq[it.s]=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);collect(it)}recalc();LK=look();dirty=1;renderPnl()}
const SETG=(()=>{try{return Object.assign({mus:1,sfx:1,d3:0},JSON.parse(localStorage.getItem('mv-set')||'{}'))}catch(e){return{mus:1,sfx:1,d3:0}}})();
const saveSet=()=>{try{localStorage.setItem('mv-set',JSON.stringify(SETG))}catch(e){}};
PANELS.inv=T2=>{T2.textContent=dispName(hero.name,hero.title)+' · '+hero.lvl;
 const values=[['Skada',Math.round(S.dmg)],['Försvar',S.def],['Liv',S.mhp],['Mana',S.mmp],['PvP-mot.',S.res]];
 if(invTab!=='eq')pnlB.append(el('div',{className:'stats'},...values.map(([label,value])=>el('div',null,el('b',{textContent:value}),label))));
 pnlB.append(tabs(invTab,[['eq','Utrustning'],['tal','Talanger'+(hero.sp||talPts()>talUsed()?' •':'')],['trad','Förmågeträd'+(skPts()>skUsed()?' •':'')],['mat','Material'],['quest','Uppdrag'],['stil','Stil'],['inst','Inställningar']],k=>invTab=k));
 if(invTab==='eq'){
  const slot=k=>{
   const it=hero.eq[k],label=SLN[k]||'Sköld',b=cell(it,label);
   b.classList.add('cslot');
   b.setAttribute('aria-label',label+': '+(it?iname(it):'tom'));
   if(!it)b.append(slotGhostEl(k,40));
   return b;
  };
  const bcv=el('canvas',{id:'bagCv',width:420,height:480});bcv.style.cssText='width:100%;max-width:340px;aspect-ratio:7/8;display:block;margin:0 auto;touch-action:none;cursor:grab';
  bcv.addEventListener('pointerdown',e=>{e.preventDefault();bagDrag={x:e.clientX,f:bagF};try{bcv.setPointerCapture(e.pointerId)}catch(_){}});
  bcv.addEventListener('pointermove',e=>{if(!bagDrag)return;bagF=bagDrag.f-(e.clientX-bagDrag.x)*.025;bagDraw()});
  const bup=()=>{bagDrag=null};bcv.addEventListener('pointerup',bup);bcv.addEventListener('pointercancel',bup);
  const stats=el('dl',{className:'charStats',ariaLabel:'Karaktärens värden'},...values.map(([label,value])=>
   el('div',null,el('dt',{textContent:label}),el('dd',{textContent:value}))));
  const mid=el('div',{className:'cmid'},bcv,stats,el('div',{className:'rotB'},Bt('⟲',()=>{bagF+=Math.PI/8;bagDraw()}),Bt('Framifrån',()=>{bagF=Math.PI/2;bagDraw()}),Bt('⟳',()=>{bagF-=Math.PI/8;bagDraw()})));
  const L=el('div',{className:'ccol'},...['hjalm','axlar','mantel','rustning'].map(slot)),R=el('div',{className:'ccol'},...['handskar','stovlar','ring','vapen',...(hero.cls==='krigare'||hero.cls==='paladin'||hero.eq.skold?['skold']:[]),...(hero.cls==='rogue'||hero.eq.dolk2?['dolk2']:[])].map(slot));
  const bagL=el('div',{className:'bagL'},H3('Karaktär'),el('div',{className:'cpaper'},L,mid,R));
  const bagR=el('div',{className:'bagR'},H3('Väska '+hero.bag.length+'/'+BAG),bagSearch(),bagGrid(),el('div',{className:'row',style:'margin-top:6px'},Bt('Rarity',()=>bagSort('r')),Bt('Plats',()=>bagSort('s')),Bt('Uppgr. först',()=>bagSort('u'))));
  pnlB.append(el('div',{className:'bag2'},bagL,bagR));
  const loop=()=>{if(!bcv.isConnected)return;bagDraw();requestAnimationFrame(loop)};requestAnimationFrame(loop);
  if(sel&&sel.s==='pet'){const it=sel,has=hero.pets.includes(it.pk);pnlB.append(itemDetail(it,[Bt(has?'Du har redan den':'Lär dig husdjuret',()=>{hero.pets.push(it.pk);hero.pet=it.pk;hero.bag=hero.bag.filter(x=>x.id!==it.id);sel=null;msg(PETS[it.pk].n+' följer dig nu');dirty=1;renderPnl()},'gold',has),binBtn(it,false),Bt(nearVendor()?'Sälj · '+it.v+' guld':'Sälj hos Handlaren',()=>{if(it.lk){msg('Föremålet är låst · lås upp det först');return}if(!nearVendor()){startSellTrip(it);return}hero.bag=hero.bag.filter(x=>x.id!==it.id);hero.gold+=it.v;sel=null;dirty=1;renderPnl()},'red')]))}
  else if(sel){const worn=hero.eq[sel.s]&&hero.eq[sel.s].id===sel.id;const it=sel;
   pnlB.append(worn?itemDetail(it,itemActBtns(it,true)):itemCompare(it))}else pnlB.append(itemDetail(null));
  pnlB.append(Pp('Guld: '+hero.gold+' · läkedrycker: '+hero.pots+' · ära: '+hero.honor+' · '+FAN[FA(hero.race)],'small','margin-top:10px'));
 }else if(invTab==='tal')pTal();else if(invTab==='trad'){hero.sk=hero.sk||{};pSkill()}
 else if(invTab==='stil'){pStil();pStil6()}
 else if(invTab==='quest')pQuestLog();
 else if(invTab==='inst'){
  pnlB.append(H3('Ljud'),el('div',{className:'row',style:'margin-top:0'},Bt('Musik: '+(SETG.mus?'på':'av'),()=>{SETG.mus=SETG.mus?0:1;saveSet();music();renderPnl()}),Bt('Ljudeffekter: '+(SETG.sfx?'på':'av'),()=>{SETG.sfx=SETG.sfx?0:1;saveSet();renderPnl()})));
  {const fm=SETG.fxm||'auto';pnlB.append(H3('Grafik'),el('div',{className:'row',style:'margin-top:0'},Bt('Partiklar: '+({auto:'Auto',lo:'Low',me:'Medium',hi:'High',ul:'Ultra'}[fm]||'Auto')+(fm==='auto'?' (just nu '+PTIER[pTier()].n+' '+Math.round(pScale()*100)+' %)':' '+Math.round(PTIER[fm].s*100)+' %'),()=>{const n={auto:'ul',ul:'hi',hi:'me',me:'lo',lo:'auto'}[fm]||'auto';SETG.fxm=n;pReset();pSetLow();saveSet();resize();renderPnl()}),Bt('Batterisparläge: '+({auto:'Auto',pa:'På',av:'Av'}[SETG.bsp||'auto']),()=>{SETG.bsp={auto:'pa',pa:'av',av:'auto'}[SETG.bsp||'auto'];saveSet();resize();msg({auto:'Batterispar Auto: 30 fps när du står still, har en meny öppen eller bildrutan är tung (gammal laptop)',pa:'Batterispar På: alltid 30 fps och lägre upplösning',av:'Batterispar Av: alltid 60 fps'}[SETG.bsp]);renderPnl()}),Bt('Visa FPS: '+(SETG.fps?'på':'av'),()=>{SETG.fps=SETG.fps?0:1;saveSet();renderPnl()}),Bt('3D-grafik: '+(SETG.d3?'på':'av'),()=>{SETG.d3=SETG.d3?0:1;saveSet();msg(SETG.d3?'3D-grafik på':'3D-grafik av — 2D-läge');renderPnl()})),Pp('Auto anpassar partikelmängden efter FPS (Ultra 100 % vid 55+, High 75 %, Medium 50 %, Low 25 % under 30) och återställer den gradvis. Viktiga stridseffekter visas alltid. Low sparar batteri. 3D-grafik är av som standard — slå på den här för att se världen i 3D igen.','small'))}
  pnlB.append(el('div',{className:'row'},Bt('Grafikläge: '+({sval:'Sval',bal:'Balanserad',max:'Max',anp:'Anpassad'}[gfxPreset()]),()=>{gfxPresetSet({sval:'bal',bal:'max',max:'sval',anp:'bal'}[gfxPreset()]);msg({sval:'Sval: 30 fps, låg upplösning, minst värme',bal:'Balanserad: termiska regulatorn styr',max:'Max: högsta kvalitet låst'}[gfxPreset()]);renderPnl()}),Bt('Prestandamätare: '+(SETG.perf?'på':'av'),()=>{SETG.perf=SETG.perf?0:1;if(SETG.perf)SETG.fps=1;saveSet();renderPnl()}),Bt('Större text/knappar: '+(SETG.a11y?'på':'av'),()=>{SETG.a11y=SETG.a11y?0:1;saveSet();a11ySync();renderPnl()}),Bt('Färgblindssäkra markeringar: '+(SETG.cb?'på':'av'),()=>{SETG.cb=SETG.cb?0:1;saveSet();a11ySync();renderPnl()})));
  const combatText=SETG.combatText??1;
  pnlB.append(Bt('Stridssiffror · '+['Små','Normala','Stora'][combatText],()=>{
   SETG.combatText=(combatText+1)%3;saveSet();renderPnl();
  }));
  pnlB.append(H3('Lägg spelet på hemskärmen'),Pp('Android (Chrome): öppna menyn med tre prickar och välj "Lägg till på startskärmen". iPhone (Safari): tryck på dela-knappen och välj "Lägg till på hemskärmen". Spelet öppnas då i helskärm som en app.',''));
  pnlB.append(H3('Kontroller'),Pp('Vänster tumme: gå. Höger tumme: attack och fem förmågor. Dra från en förmåga med blått eller guld ljus för att sikta (teleport, murar, hopp) och släpp för att kasta. Ett snabbt tryck kastar framåt. Dator: WASD, mellanslag, 1–5 (siktar mot muspekaren), T, E, F, I, O, M, R, Enter.',''));
  pnlB.append(el('div',{className:'row'},Bt('Byt hjälte',toStart)));
 }else{
  pnlB.append(H3('Material'),el('div',{className:'kv'},...Object.keys(MATN).flatMap(k=>{const sp=el('span',{style:'display:flex;align-items:center;gap:6px'});sp.append(thingIconEl('mat',k,28),document.createTextNode(MATN[k]));return[sp,el('span',{textContent:String(hero.mat[k]||0)})]})));
  pnlB.append(H3('Yrken (max 100)'),kv([['Gruvdrift',hero.prof.gruv],['Örtkunskap',hero.prof.ort],['Smide',hero.prof.smide],['Alkemi',hero.prof.alkemi],['Fiske',hero.prof.fiske],['Matlagning',hero.prof.matlag],['Flå',hero.prof.flan],['Juvelslipning',hero.prof.juvel],['Förtrollning',hero.prof.fortr]].map(([a,b])=>[a,Math.floor(b)])));
  pnlB.append(Pp('Glödängarna kräver 1, Rimdalen 25 och Brandgapet med zonerna bortom 60 i gruvdrift eller örtkunskap. Vilddjur ger läder automatiskt.'));
  pnlB.append(H3('Elixir och mat'));const now=performance.now(),fo=hero.food&&hero.food.until>Date.now()?hero.food:null;
  if(fo)pnlB.append(Pp('Mätt: '+FOODD[fo.k]+' i '+Math.ceil((fo.until-Date.now())/60000)+' min till','','color:#9fe39a'));
  const _fb=(kind,key,label,on,dis)=>{const b=Bt(label,on,'',dis);b.prepend(thingIconEl(kind,key,26));return b};
  pnlB.append(el('div',{className:'row',style:'margin-top:0'},
   _fb('elix','frost','Frostelixir ('+hero.elix.frost+')'+(P.bF>now?' · aktiv':''),()=>{hero.elix.frost--;P.bF=performance.now()+300000;recalc();msg('+25 % försvar i 5 minuter');dirty=1;renderPnl()},!hero.elix.frost),
   _fb('elix','eld','Eldelixir ('+hero.elix.eld+')'+(P.bE>now?' · aktiv':''),()=>{hero.elix.eld--;P.bE=performance.now()+300000;recalc();msg('+25 % skada i 5 minuter');dirty=1;renderPnl()},!hero.elix.eld),
   ...FOODK.map(k=>_fb('food',k,FOODN[k]+' ('+(hero.elix[k]||0)+')',()=>{hero.elix[k]--;hero.food={k,until:Date.now()+900000};recalc();msg('Mums! Effekten varar i 15 minuter');dirty=1;renderPnl()},!hero.elix[k]))));
  pnlB.append(H3('Meriter'),kv([['Dödade monster',hero.kills],['Ära',hero.honor],['PvP-segrar',hero.pvpk],['Arenarating',hero.ar],['Fällda Ärkedemoner',hero.raids],['Mytisk+ nyckel',hero.key],['Prestationspoäng',achPts()]]));
 }};
function pTal(){const sp=specOf(),s=hero.st;hero.sk=hero.sk||{};
 pnlB.append(H3('Klassbonus'),el('div',{className:'list'},LI(CLP[hero.cls].n,CLP[hero.cls].d,'')));
 if(hero.cls==='jagare'){pnlB.append(H3('Ditt djur'),el('div',{className:'tabs'},...[['varg','Varg · snabba bett'],['bjorn','Björn · tunga slag']].concat(hero.tamed&&hero.beast>=0?[['tamd',MT[hero.beast].n+' (tämjd)']]:[]).map(([k,n])=>el('button',{type:'button',textContent:n,ariaPressed:String(k==='tamd'?!!hero.useTamed:(!hero.useTamed&&(hero.pk||'varg')===k)),on:()=>{if(k==='tamd')hero.useTamed=1;else{hero.useTamed=0;hero.pk=k}P.cp=null;dirty=1;renderPnl()}}))))}
 const SN={str:['Styrka','Mer närstridsskada'],agi:['Smidighet','Kritisk chans och undvika'],int:['Intellekt','Mer magiskada och mana'],sta:['Uthållighet','Mer liv']};
 pnlB.append(H3('Statpoäng · '+hero.sp+' kvar (5 per nivå)'),el('div',{className:'list'},...Object.keys(SN).map(k=>LI(SN[k][0]+': '+s[k],SN[k][1],'',Bt('+1',()=>{if(hero.sp<1)return;hero.sp--;s[k]++;recalc();dirty=1;renderPnl()},'',hero.sp<1),Bt('+5',()=>{const n=Math.min(5,hero.sp);hero.sp-=n;s[k]+=n;recalc();dirty=1;renderPnl()},'',hero.sp<1)))));
 pnlB.append(kv([['Kritisk chans',Math.round(S.crit*100)+' %'],['Undvika',Math.round(S.dodge*100)+' %'],['Blockera',Math.round(S.block*100)+' %'],['Träffchans',Math.round(((S&&S.hit)||0)*100)+' %']]));
 pnlB.append(Bt('Återställ statpoäng · 100 guld',()=>{if(hero.gold<100){msg('Inte nog med guld');return}hero.gold-=100;const t=s.str+s.agi+s.int+s.sta;s.str=s.agi=s.int=s.sta=0;hero.sp+=t;recalc();dirty=1;renderPnl()},'',hero.gold<100));
 pnlB.append(H3('Specialisering'));
 if(hero.lvl<10)pnlB.append(Pp('Du väljer specialisering på nivå 10.'));
 else pnlB.append(el('div',{className:'list'},...SPEC[hero.cls].map(x=>LI(x.n+' · '+ROLEN[x.r],'Ger förmågan '+SAB[x.k].n+(x.r==='heal'?' som läker dina vänner':'')+'. '+{dmg:'+10 % skada',tank:'+20 % liv och +15 % försvar',heal:'+30 % läkning',speed:'+10 % attackfart'}[x.r],x.k===hero.tal.spec?'#f2d04a':'',
   Bt(x.k===hero.tal.spec?'Vald':hero.tal.spec?'Byt · 50 guld':'Välj',()=>{if(hero.tal.spec&&hero.gold<50){msg('Inte nog med guld');return}if(hero.tal.spec)hero.gold-=50;hero.tal={spec:x.k,p:{}};P.cp=null;recalc();msg('Du är nu '+x.n);dirty=1;renderPnl()},x.k===hero.tal.spec?'gold':'',x.k===hero.tal.spec)))));
 if(sp){const left=talPts()-talUsed();pnlB.append(H3('Talanger · '+left+' poäng kvar (1 var femte nivå)'));
  const L=[...TALT,TAL4[sp.r]];pnlB.append(el('div',{className:'list'},...L.map((t,i)=>{const r=talR(i);return LI(sp.n+': '+t.n+' '+r+'/3',t.d,'',Bt('+1',()=>{if(talPts()-talUsed()<1||r>=3)return;hero.tal.p[sp.k+':'+i]=r+1;recalc();dirty=1;renderPnl()},'',left<1||r>=3))})));
  pnlB.append(Bt('Återställ talanger · 50 guld',()=>{if(hero.gold<50){msg('Inte nog med guld');return}hero.gold-=50;hero.tal.p={};recalc();dirty=1;renderPnl()},'',hero.gold<50||!talUsed()))}
 pnlB.append(H3('Förmågor'),el('div',{className:'list'},...abList().map((a,i)=>LI((i+1)+'. '+a.n,(hero.lvl<a.lvl?'Låses upp på nivå '+a.lvl+' · ':'')+abDesc(a,i),hero.lvl<a.lvl?'#7a6a5a':''))))}
function abDesc(a,i){if(i===0)return CL[hero.cls].d+' · '+a.mp+' mana';if(a.t==='nospec')return 'Välj en specialisering först';const p=a.mp+' mana · '+a.cd+' s';
 const d={buff:{dmg:'Mer skada',haste:'Snabbare attacker',dr:'Tar mindre skada',immune:'Immun mot all skada',dodge:'Undviker alla attacker',crit:'Alla träffar blir kritiska'}[a.k]+' i '+a.dur+' s',ring:(a.ground?(a.dur?'Storm du placerar på marken, skadar och saktar ner i '+a.dur+' s':'Placera på marken, skadar alla i området'):'Skadar alla runt dig')+(a.deb?' och gör dem '+DEBN[a.deb].toLowerCase():''),target:'Kraftigt slag mot ett mål'+(a.deb?', '+DEBN[a.deb].toLowerCase():''),dot:'Skada över tid ('+(DEBN[a.deb]||'').toLowerCase()+')',shot:'Kraftig projektil',volley:a.n2+' projektiler',beam:'Skadar allt i en linje',blink:'Teleporterar dig framåt',stealth:'Bli osynlig · 5 s nedkylning · går inte att kasta i combat · gång −20 % · första slaget dubbel skada · bryts av landad träff, rullning eller upptäckt inom 2 m',vanish:'Försvinn mitt i strid · 2 min nedkylning · första 3 s bryter inte skada den · all aggro tappas · övergår i osynlighet',hot:'Läker dig över tid',allyheal:'Läker den skadade vän som står närmast, annars dig',tame:'Tämj ett skadat vilddjur, eller kalla på ditt djur',summon:'Frammanar en demon som slåss för dig',grpheal:'Läker dig och hela gruppen runt dig'+(a.dr?' och ger dig skydd':'')}[a.t]||'';return d+(a.taunt?' · Hån: fienderna runt dig anfaller dig':'')+' · '+p}
let stShowM=0;
let stLkF=null;function stilLayout(getLk){stLkF=getLk||null;const mk=pnlB.querySelector('.stmark');if(!mk)return;const left=el('div',{className:'stleft'}),right=el('div',{className:'stright'}),wrap=el('div',{className:'stwrap'},left,right);
 let n=mk.nextSibling;while(n){const nx=n.nextSibling;left.append(n);n=nx}mk.replaceWith(wrap);
 const cv=el('canvas',{width:560,height:680});right.append(cv,el('div',{className:'row',style:'justify-content:center;margin-top:6px'},Bt(stShowM?'Utan riddjur':'Visa på riddjur',()=>{stShowM=!stShowM;renderPnl()},'',!mountsOK().length)));
 const loop=()=>{if(!cv.isConnected)return;try{stilDraw(cv)}catch(e){}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function stilDraw(cv){const pc=cv.getContext('2d'),old=g,tm=performance.now()/1000;g=pc;try{pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,cv.width,cv.height);
 const lk=Object.assign({},stLkF?stLkF():lkFull(),{mo:undefined,fo:undefined,st:undefined,em:undefined,sk:undefined,rl:undefined});const mo=stShowM&&mountsOK().includes(hero.mount)?hero.mount:'';if(mo)lk.mo=mo;
 const wt=lk.wt||0,hs=wt?52*(.8+Math.min(10,wt)*.13)*1.15*.85+8:30,K=Math.min(5.6,(cv.width/2-12)/hs,(cv.height*.8-60)/(wt?(44*(.8+Math.min(10,wt)*.13)*1.15*.85+45):75))*(mo?.8:1),f=Math.PI/2+Math.sin(tm*.5)*1.1+tm*.0;
 pc.setTransform(K,0,0,K,0,0);const cx=cv.width/2/K,cy=cv.height*.8/K;
 if(hero.pet){g.save();g.translate(cx+34,cy+4);drawPet(hero.pet,0,0,tm,-1);g.restore()}
 drawHero(cx,cy,hero.cls,hero.race,lk,f,0,0,0,0,false,tm,null);
 pc.setTransform(1,0,0,1,0,0);const ty=cv.height*.8-(mo?96:74)*K;pc.font='800 34px Cinzel,serif';pc.textAlign='center';pc.lineWidth=7;pc.strokeStyle='#000';const nm=dispName(hero.name,hero.title);pc.strokeText(nm,cv.width/2,Math.max(70,ty));pc.fillStyle=hero.title?TI[hero.title].c:'#f3ead8';pc.fillText(nm,cv.width/2,Math.max(70,ty));
 if(hero.guild){pc.font='700 26px "Alegreya Sans",sans-serif';pc.lineWidth=5;pc.strokeText('<'+hero.guild.n+'>',cv.width/2,Math.max(30,ty)-36);pc.fillStyle='#7dff9a';pc.fillText('<'+hero.guild.n+'>',cv.width/2,Math.max(30,ty)-36)}}finally{g=old}}
function stPick(title,opts,cur,apply,total,have){let i=Math.max(0,opts.findIndex(o=>o.k===cur));const o=opts[i],n=opts.length;
 const go=d=>()=>{if(n<2)return;i=(i+d+n)%n;apply(opts[i].k);try{LKF=lkFull()}catch(e){}dirty=1;renderPnl()};
 const nb=(t,d)=>el('button',{type:'button',className:'btn',textContent:t,on:go(d),disabled:n<2,style:'min-width:44px;font-size:22px;padding:0 10px'});
 const mid=el('div',{className:'stmid'});if(o.ic)mid.append(thingIconEl(o.ic[0],o.ic[1],44));
 mid.append(el('div',{className:'stn',textContent:o.n,style:'color:'+o.c}),el('small',{textContent:(o.s?o.s+' · ':'')+(i+1)+' / '+n+(total?' · '+have+' av '+total+' upplåsta':'')}));
 pnlB.append(H3(title),el('div',{className:'stpick'},nb('‹',-1),mid,nb('›',1)))}
const tiOK=()=>Object.keys(TI).filter(k=>hero.unl.includes('ti:'+k)&&(k!=='gm'||(typeof isAdmin==='function'&&isAdmin())));
const mountsOK=()=>hero.mounts.filter(k=>MOUNTS[k]&&(!ELEM(k)||(typeof isAdmin==='function'&&isAdmin())));
function pStil(){pnlB.append(el('div',{className:'stmark'}));const row=(name,col,req,ok,active,on)=>LI(name,ok?'Upplåst':req,col,Bt(active?'Vald':'Välj',on,active?'gold':'',!ok));
 const set=(k,v)=>()=>{hero[k]=v;dirty=1;renderPnl()};
 const mOK=mountsOK();
 stPick('Titel',[{k:'',n:hero.name,c:'#f3ead8',s:'Ingen titel'},...tiOK().map(k=>({k,n:dispName(hero.name,k),c:TI[k].c}))],hero.title||'',v=>hero.title=v,Object.keys(TI).length-1,tiOK().length);
 stPick('Aura',[{k:'',n:'Ingen aura',c:'#a89c88'},...Object.keys(AU).filter(k=>hero.unl.includes('au:'+k)).map(k=>({k,n:AU[k].n,c:AU[k].c,ic:['aura',k]}))],hero.aura||'',v=>hero.aura=v,Object.keys(AU).length,Object.keys(AU).filter(k=>hero.unl.includes('au:'+k)).length);
 stPick('Riddjur · R eller hästknappen',mOK.length?mOK.map(k=>({k,n:MOUNTS[k].n,c:'#f3ead8',ic:['mount',k],s:(MOUNTS[k].fly?'Flyger':'')+(ELEM(k)?(MOUNTS[k].fly?' · ':'')+'Bara admins':'')})):[{k:'',n:'Inga riddjur än',c:'#a89c88',s:'Du får en häst på nivå 5'}],mOK.includes(hero.mount)?hero.mount:(mOK[0]||''),v=>{if(v){hero.mount=v;if(P.mounted){P.mounted=false;toggleMount()}}},Object.keys(MOUNTS).filter(k=>!ELEM(k)).length+(mOK.some(ELEM)?2:0),mOK.length);
 stPick('Husdjur',[{k:'',n:'Inget husdjur',c:'#a89c88'},...hero.pets.filter(k=>PETS[k]).map(k=>({k,n:PETS[k].n,c:'#f3ead8',ic:['pet',k]}))],hero.pet||'',v=>hero.pet=v,Object.keys(PETS).length,hero.pets.filter(k=>PETS[k]).length);
 const sc=setCount();pnlB.append(H3('Set'),kv(Object.keys(SETS).map(k=>[setName(k,hero.cls)+' set',(sc[k]||0)+'/'+(k==='l'?8:5)])),Pp('Set ger inga bonusar längre – 4 delar ger ett nytt utseende. Nybörjarens set köper du hos handlaren, Gladiatorns för ära och '+RSET[hero.cls]+' set får du i raiden. '+LSET[hero.cls]+' set smids av legendariska orber i smedjan.','small','margin-top:6px'));
 }
function pQuestLog(){ensureDaily();const s=STORY[hero.story];pnlB.append(H3('Berättelsen'),LI(s.n,s.ty==='done'?'Klar':'Framsteg '+hero.sb+'/'+s.c+' · läs under Berättelsen','#e7a6ff',Bt('Läs',()=>openPnl('story'),'gold')));
 const ids=Object.keys(hero.qa);pnlB.append(H3('Aktiva uppdrag ('+ids.length+'/6)'));if(!ids.length)pnlB.append(Pp('Inga. Uppdragsgivare står vid lägret i varje zon.'));
 pnlB.append(el('div',{className:'list'},...ids.map(id=>{const q=Q.find(x=>x.id===id);return LI(q.n+' · '+ZN[q.z],q.d+' '+hero.qa[id]+'/'+q.c,hero.qa[id]>=q.c?'#9fe39a':'',Bt('Avbryt',()=>{delete hero.qa[id];dirty=1;renderPnl()}))})));
 pnlB.append(H3('Zonkedjor — vägen till hjälte'));
 for(const z of Object.keys(QARC)){const L=qChain(z),dn=L.filter(q=>hero.qd.includes(q.id)).length,nx=L.find(q=>!hero.qd.includes(q.id));
  pnlB.append(LI(ZN[z]+' · '+dn+'/'+L.length,dn>=L.length?'🏆 Zonens väktare':'Nästa: '+(nx?nx.ch+'. '+nx.n+' · nivå '+nx.lv:''),dn>=L.length?'#9fe39a':''))}
 pnlB.append(Pp('Lindbyn har sin egen kedja med 21 steg.','small'));
 pnlB.append(H3('Dagliga och veckouppdrag'),Pp('Hämtas på anslagstavlan i Kronstad.'))}
function dailyRows(o,list,kind,extra){return o.ix.map(i=>{const q=list[i],k=q.k,cur=k==='pvpk'?hero.pvpk:(hero.cnt[k]||0),p=Math.max(0,cur-(o.b[k]||0)),done=o.done.includes(i);
 return LI(q.n,done?'Hämtad':Math.min(p,q.c)+'/'+q.c,done?'#7a6a5a':p>=q.c?'#9fe39a':'',Bt(done?'Klar':'Hämta',()=>{if(done||p<q.c)return;o.done.push(i);const lv=hero.lvl;if(kind==='d'){hero.gold+=lv*30;gainXp(need(Math.min(59,lv))*.15);addRep('vakt',100);cntAdd('dailies');bpXp(30);msg('+'+lv*30+' guld')}else{hero.gold+=lv*100;hero.honor+=50;gainMat('orb',3);bagAdd(mkItem(lv,.5,hero.cls));msg('+'+lv*100+' guld, 50 ära, 3 orber och ett föremål')}snd('coin');dirty=1;renderPnl()},'gold',done||p<q.c),extra?extra(i,q,p,done):null)})}
/* v197: finns det något dagligt mål kvar att hämta i dag? */
function dailyTodo(){ensureDaily();return!!(hero.dq&&hero.dq.done.length<hero.dq.ix.length)}
/* v197: Följ-knapp till dagliga mål — ett följt mål syns överst i spårningen (#qtrack) */
function dqFollowBtn(i,q,p,done){if(done)return null;const on=hero.dqf===i;
 return Bt(on?'Följer ✓':'Följ',()=>{hero.dqf=on?-1:i;dirty=1;renderPnl()},on?'gold':'')}
PANELS.daily=T2=>{T2.textContent='Dagens mål';ensureDaily();const lv=hero.lvl;
 pnlB.append(Pp('Tre nya mål varje dag. Belöning per mål: +'+lv*30+' guld · +15 % erfarenhet · +100 rykte hos Kronstads vakt · +30 säsongspoäng.',''));
 pnlB.append(el('div',{className:'list'},...dailyRows(hero.dq,DAILY,'d',dqFollowBtn)));
 pnlB.append(el('div',{className:'row'},Bt('Öppna anslagstavlan',()=>openPnl('board'),'gold'),Bt('Dölj i dag',()=>{hero.dqHide=dayKey();dirty=1;closePnl()})));
 pnlB.append(Pp('Målen hämtas på anslagstavlan i Kronstad. Tryck på Följ för att se målet överst i spårningen.','small','margin-top:8px'))};
PANELS.board=T2=>{T2.textContent='Anslagstavlan';ensureDaily();pnlB.append(H3('Dagens uppdrag'),el('div',{className:'list'},...dailyRows(hero.dq,DAILY,'d')),H3('Veckans uppdrag'),el('div',{className:'list'},...dailyRows(hero.wq,WEEKLY,'w')),Pp('Nya dagliga uppdrag varje dag och nya veckouppdrag varje måndag.','small','margin-top:8px'))};
/* v209: berättelse-cinematicen spelas aldrig automatiskt — den pausade spelet vid zonbesök.
   Nytt kapitel visas som toast (storyAdvance/dqCheck), texten läses här i efterhand, och varje
   kapitels cinematic kan spelas härifrån max en gång (hero.cinSeen, sparas via fixHero). */
function cinSeen(id){return !!(hero&&hero.cinSeen&&hero.cinSeen[id])}
function playStoryCin(id){if(!hero)return false;if(cinSeen(id)){msg('Cinematicen är redan visad');return false}
 let name,text,x,y,dur;if(id.slice(0,2)==='ch'){const i=+id.slice(2),c=STORY[i];if(!c)return false;name='Ärkemagikern Ilvara';text=c.txt.replace(/^Ilvara: /,'');const st3=Z&&Z.st?Z.st.find(s=>s.k==='story'):null;x=st3?st3.x:P.x;y=st3?st3.y:P.y;dur=5}
 else if(id.slice(0,3)==='dg:'){const D=VD[id.slice(3)];if(!D)return false;name=D.giver;text=D.q.intro+' Portalen till '+D.n+' finns här i '+ZN[D.host]+'.';x=P.x;y=P.y;dur=9}
 else return false;hero.cinSeen=hero.cinSeen||{};hero.cinSeen[id]=1;dirty=1;closePnl();try{startCin(name,text,x,y,dur)}catch(e){}return true}
PANELS.story=T2=>{T2.textContent='Berättelsen';const s=STORY[hero.story];pnlB.append(el('p',{textContent:s.txt,style:'font-style:italic;font-size:17px'}));
 if(s.ty!=='done'){pnlB.append(Pp('Kapitel '+(hero.story+1)+': '+s.n+' · '+hero.sb+'/'+s.c),bar(hero.sb/s.c,'#e7a6ff'));
  pnlB.append(el('div',{className:'row'},Bt(cinSeen('ch'+hero.story)?'Visad ✓':'Visa cinematic',()=>playStoryCin('ch'+hero.story),'',cinSeen('ch'+hero.story)),hero.sb>=s.c?Bt('Fortsätt berättelsen',()=>{const lv=hero.lvl;gainXp(need(Math.min(59,lv))*.4);hero.gold+=lv*40;bagAdd(mkItem(lv,.4,hero.cls));hero.story++;hero.sb=0;storyProg('check');msg('Kapitel klart! +'+lv*40+' guld');snd('lvl');dirty=1;playStoryCin('ch'+hero.story)},'gold'):null))}
 if(hero.story>0){pnlB.append(H3('Tidigare kapitel'));for(let i=0;i<hero.story;i++){const c=STORY[i];pnlB.append(LI('Kapitel '+(i+1)+': '+c.n,c.txt.replace(/^Ilvara: /,''),'#e7a6ff',Bt(cinSeen('ch'+i)?'Visad ✓':'Visa',()=>playStoryCin('ch'+i),'',cinSeen('ch'+i))))}}
 const dgs=Object.keys(hero.dgq||{}).filter(k=>VD[k]);if(dgs.length){pnlB.append(H3('Dungeonberättelser'));for(const k of dgs){const D=VD[k];pnlB.append(LI(D.giver+' · '+D.n,D.q.intro,D.col||'#e7a6ff',Bt(cinSeen('dg:'+k)?'Visad ✓':'Visa',()=>playStoryCin('dg:'+k),'',cinSeen('dg:'+k))))}}};
PANELS.qg=T2=>{const z=qgZone,L=qChain(z),arc=QARC[z];T2.textContent='Uppdrag · '+ZN[z];
 const doneN=L.filter(q=>hero.qd.includes(q.id)).length;
 pnlB.append(Pp((arc?arc.tema+' ':'')+'Kedja: '+doneN+'/'+L.length+' klara. Ett uppdrag i taget — nästa låses upp när det förra är inlämnat.','small'));
 pnlB.append(bar(L.length?doneN/L.length:0,'#d9a441'));
 const rows=[];
 for(const q of L){const done=hero.qd.includes(q.id),act=hero.qa[q.id]!=null,p=hero.qa[q.id]||0;
  if(done)continue;
  if(act){rows.push(LI(q.ch+'. '+q.n+' · nivå '+q.lv,(q.txt?q.txt+' ':'')+q.d+' '+p+'/'+q.c,p>=q.c?'#9fe39a':'',Bt(p>=q.c?'Lämna in':'Pågår',()=>{if(p>=q.c){questDone(q);renderPnl()}},'gold',p<q.c)));continue}
  if(qUnlocked(q)){rows.push(LI(q.ch+'. '+q.n+' · nivå '+q.lv,(q.txt?q.txt+' ':'')+q.d,'#e7c46a',Bt('Acceptera',()=>{if(Object.keys(hero.qa).length>=6){msg('Du kan ha 6 uppdrag samtidigt');return}if(!qUnlocked(q)){msg('Klara förra uppdraget i kedjan först');return}hero.qa[q.id]=0;msg('Nytt uppdrag: '+q.n);dirty=1;renderPnl()},'gold')));break}
  break}
 if(!rows.length)pnlB.append(Pp(doneN>=L.length?'🏆 Hela kedjan klar — du är '+ZN[z]+'s väktare.':'Inget nytt uppdrag just nu.',''));
 else pnlB.append(el('div',{className:'list'},...rows));
 if(doneN<L.length)pnlB.append(Pp('🔒 '+(L.length-doneN-rows.length)+' uppdrag kvar i kedjan efter detta. Belöning: erfarenhet, guld, rykte och ibland ett föremål. Sista uppdraget ger alltid föremål + 1 legendarisk orb.','small','margin-top:8px'))};
PANELS.qm=T2=>{T2.textContent='Kvartermästaren';pnlB.append(Pp('Rykte får du genom att döda monster och göra uppdrag i fraktionens zoner. Dagliga uppdrag ger rykte hos Kronstads vakt.'));
 for(const k in REP){const v=hero.rep[k]||0,l=repLv(v),next=REPL[l+1];pnlB.append(H3(REP[k]+' · '+REPL[l][1]),bar(next?(v-REPL[l][0])/(next[0]-REPL[l][0]):1,'#7dd04a'),Pp(next?v+' / '+next[0]+' till '+next[1]:'Max'));
  pnlB.append(el('div',{className:'list'},...QMI[k].map(o=>{const ok=l>=o.lv,price=[0,0,500,1500,5000][o.lv],own=(o.m&&hero.mounts.includes(o.m))||(o.tr&&X10().tr.includes(o.tr));return LI(o.n,(ok?'':'Kräver '+REPL[o.lv][1]+' · ')+price+' guld','',Bt(own?'Ägd':'Köp',()=>{if(!ok||hero.gold<price)return;if(o.tr)trailGive(o.tr);else if(o.m){hero.mounts.push(o.m);hero.mount=o.m}else{const it=o.it();it.v=value(it);if(!bagAdd(it)){msg('Väskan är full');return}}hero.gold-=price;msg('Köpte '+o.n);dirty=1;renderPnl()},'gold',!ok||hero.gold<price||own))})))}};
PANELS.dmaster=T2=>{T2.textContent='Valvväktaren';const a=curAff();pnlB.append(Pp('Valvets djup har tre våningar. Gravkungen väntar längst ner. Ta med en grupp om du kan.',''));
 pnlB.append(el('div',{className:'list'},LI('Normal','Monster på din nivå. Ingen tidsgräns.','',Bt('Gå ner',()=>{P.dm={lvl:0,aff:'',t0:Date.now(),lim:0};travel('dung1',{keepDm:1})},'gold')),
  LI('Mytisk+ '+hero.key,'Monster +'+(12*hero.key)+' % liv. 15 minuter. Veckans effekt: '+a.n+' – '+a.d+'. Klarar du i tid uppgraderas nyckeln.','#ff8a1e',Bt('Starta',()=>{P.dm={lvl:hero.key,aff:a.k,t0:Date.now(),lim:900000};travel('dung1',{keepDm:1});msg('Mytisk+ '+hero.key+' · klockan tickar!')},'gold'))))};
function dungDone(){cntAdd('dung');gainMat('orb',1);pop(P.x,P.y-90,'+1 legendarisk orb','#ff8a1e');if(Z.z==='dung3')storyProg('dung');const dm=P.dm;if(dm&&dm.lvl>0&&!dm.done&&!dm.rift){dm.done=1;const ok=Date.now()-dm.t0<=dm.lim;if(ok){hero.key=Math.min(30,hero.key+1);cntAdd('mplus');msg('Mytisk+ '+dm.lvl+' klarad i tid! Nyckeln är nu '+hero.key);for(let i=0;i<2;i++)bagAdd(mkItem(hero.lvl+Math.floor(dm.lvl/2),.4,hero.cls))}else{hero.key=Math.max(2,hero.key-1);msg('Tiden tog slut. Nyckeln sjönk till '+hero.key)}}else msg(Z.z==='dung5'?'Askdrottningen är besegrad!':'Gravkungen är besegrad!');dirty=1}
PANELS.tomte=T2=>{T2.textContent='Tomten';const ok=hero.gift!==dayKey();pnlB.append(el('p',{textContent:ok?'Ho ho ho! God jul, '+hero.name+'! Här är dagens julklapp.':'Kom tillbaka i morgon för en ny julklapp!',style:'font-style:italic;font-size:17px'}));
 if(ok)pnlB.append(el('div',{className:'row'},Bt('Öppna julklappen',()=>{hero.gift=dayKey();cntAdd('gift');const g2=100+hero.lvl*10;hero.gold+=g2;bagAdd(mkItem(hero.lvl,.3,hero.cls));if(Math.random()<.15)bagAdd(Object.assign(mkItem(Math.max(10,hero.lvl),.99,null,'hjalm'),{b:'Spetshatt',n:'Tomteluva'}));msg('+'+g2+' guld och en julklapp i väskan');snd('lvl');dirty=1;renderPnl()},'gold')));pnlB.append(Pp('Krampus härjar i Glödängarna under julen. Han kan släppa en tomteluva.','small','margin-top:8px'))};
PANELS.raidd=T2=>{T2.textContent='Raidens väktare';const s=bossState()||{st:0,df:0};pnlB.append(Pp('Raiden har fyra bossar i rad: '+RB.map(b=>b.n).join(', ')+'. Nästa boss kommer 15 sekunder efter att den förra fallit. Varje boss släpper alltid legendariska orber till alla i raiden (Ärkedemonen 2, +1 på Heroisk och +2 på Mytisk).',''));
 pnlB.append(kv([['Nuvarande boss',RB[s.st||0].n],['Svårighetsgrad',DIFF[s.df||0].n]]));
 pnlB.append(H3('Svårighetsgrad'),Pp(leaderNow?'Du leder raiden. Du kan byta innan första bossen har tagit skada.':'Bara raidens ledare kan byta svårighetsgrad.'),el('div',{className:'row'},...DIFF.map((d,i)=>Bt(d.n+(i?' · ×'+d.hp+' liv':''),()=>{if(!leaderNow||B.st!==0||B.hp<B.mhp)return;B.df=i;initBoss(raidPlayers().length);msg('Svårighetsgrad: '+d.n);renderPnl()},i===(s.df||0)?'gold':'',!leaderNow||B.st!==0||B.hp<B.mhp))),Pp('Heroisk och Mytisk ger bättre utrustning och större chans till Odödlighetens mantel.','small','margin-top:8px'))};
PANELS.wp=T2=>{T2.textContent='Waypoints';const inCombat=performance.now()-P.lastAct<5000;pnlB.append(Pp(inCombat?'Du kan inte resa mitt i strid.':'Rör vid waypointstenar i zonerna för att låsa upp dem.'));
 for(const z of ['stad',...WILD]){const zone=getZone(z);const ws=zone.wps;if(!ws.length)continue;pnlB.append(H3(ZN[z]),el('div',{className:'row',style:'margin-top:0'},...ws.map((w,i)=>{const ok=hero.wps.includes(w.id);return Bt(ok?(i===0?'Lägret':'Sten '+(i+1)):'Låst',()=>{if(!ok||inCombat)return;chan={k:'tp',w,t:2.5,m:2.5,x:P.x,y:P.y};closePnl();msg('Reser…')},ok?'':'',!ok||inCombat)})))}};
PANELS.bank=T2=>{T2.textContent='Banken';pnlB.append(tabs(bankTab,[['bank','Min bank'],['stash','Kontoförråd']],k=>bankTab=k));const isStash=bankTab==='stash',list=isStash?stash:hero.bank,cap=isStash?24:48;
 pnlB.append(Pp(isStash?'Kontoförrådet delas mellan alla dina hjältar.':'Tryck på ett föremål i väskan för att lägga in det, eller i banken för att ta ut det.'));
 pnlB.append(H3((isStash?'Förråd ':'Bank ')+list.length+'/'+cap),bagGrid(it=>{if(hero.bag.length>=BAG){msg('Väskan är full');sel=null;return}const i=list.indexOf(it);if(i>=0)list.splice(i,1);hero.bag.push(it);sel=null;dirty=1;if(isStash)stashDirty=1},null,list,cap));
 pnlB.append(H3('Väska'),bagGrid(it=>{if(list.length>=cap){msg('Fullt');sel=null;return}hero.bag=hero.bag.filter(x=>x.id!==it.id);list.push(it);sel=null;dirty=1;if(isStash)stashDirty=1}))};
let stash=[],stashDirty=0;
const COOK=[{n:'Grillad gädda',cost:{gadda:2},k:'liv',d:'+10 % liv i 15 min',req:1},{n:'Ålstuvning',cost:{al:2},k:'skada',d:'+8 % skada i 15 min',req:20},{n:'Djuphavsgryta',cost:{djupfisk:2,lakeort:1},k:'regen',d:'Snabb återhämtning i 15 min',req:40}];
PANELS.kock=T2=>{T2.textContent='Kocken';pnlB.append(Pp('Matlagning: '+Math.floor(hero.prof.matlag)+'. Fisk får du genom att fiska vid vatten, till exempel dammen i Kronstad.'));
 pnlB.append(el('div',{className:'list'},...COOK.map(r=>{const ok=hero.prof.matlag>=r.req&&canPay(r.cost);return LI(r.n,r.d+' · '+costTxt(r.cost)+(hero.prof.matlag<r.req?' · kräver '+r.req:''),'',Bt('Laga',()=>{pay(r.cost);hero.elix[r.k]=(hero.elix[r.k]||0)+1;skillUp('matlag',r.req);cntAdd('craft');msg('Lagade '+r.n+' (ät den i väskan)');dirty=1;renderPnl()},'gold',!ok))})))};
PANELS.juvel=T2=>{T2.textContent='Juveleraren';const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet');
 pnlB.append(Pp('Juvelslipning: '+Math.floor(hero.prof.juvel)+'. Ädelstenar hittar du ibland när du bryter malm. Rare- och Epic-föremål kan få en sockel, Legendary två.'));
 pnlB.append(kv(Object.keys(GEMS).map(k=>[GEMS[k].n+' (+'+GEMS[k].v+' '+STN[GEMS[k].k]+')',hero.mat[k]||0])));
 pnlB.append(H3('Välj föremål'),el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
 if(sel&&pool.includes(sel)){const it=sel,max=it.r>=4?2:it.r>=2?1:0,so=it.so||[];const bt=[];
  if(so.length<max)bt.push(Bt('Gör sockel · 150 guld',()=>{if(hero.gold<150)return;hero.gold-=150;it.so=[...so,''];profUp('juvel',2);cntAdd('craft');recalc();dirty=1;renderPnl()},'gold',hero.gold<150));
  if(so.includes(''))for(const gk in GEMS)if(hero.mat[gk])bt.push(Bt('Sätt in '+GEMS[gk].n,()=>{const i=it.so.indexOf('');if(i<0)return;it.so[i]=gk;hero.mat[gk]--;profUp('juvel',2);recalc();dirty=1;renderPnl()}));
  if(!max)pnlB.append(Pp('Bara Epic- och Legendary-föremål kan få socklar.','small','color:#ff8a8a'));pnlB.append(itemDetail(it,bt))}
 pnlB.append(H3('Tillverka'),LI('Ädelstensring','1 valfri ädelsten och 4 silvermalm ('+(hero.mat.silver||0)+')','',Bt('Tillverka',()=>{const gk=Object.keys(GEMS).find(k=>hero.mat[k]);if(!gk||(hero.mat.silver||0)<4||hero.bag.length>=BAG)return;hero.mat[gk]--;hero.mat.silver-=4;const it=mkItem(Math.max(10,hero.lvl),.1+hero.prof.juvel/300,null,'ring');if(it.r<3)it.r=3;it.so=[gk];it.n=GEMS[gk].n+'ring';it.v=value(it);bagAdd(it);profUp('juvel',3);cntAdd('craft');msg('Tillverkade '+it.n);dirty=1;renderPnl()},'gold',!Object.keys(GEMS).some(k=>hero.mat[k])||(hero.mat.silver||0)<4)))};
const ENCH=[{k:'eld',n:'Eld',slot:'vapen',cost:{stoft:6},d:'15 % chans att bränna fienden'},{k:'frost',n:'Frost',slot:'vapen',cost:{stoft:6},d:'15 % chans att sakta ner fienden'},{k:'liv',n:'Livsstöld',slot:'vapen',cost:{stoft:10,kristall:1},d:'Läker 4 % av skadan du gör'},{k:'skydd',n:'Skydd',slot:'rustning',cost:{stoft:8},d:'+10 % försvar på rustningen'}];
PANELS.fortr=T2=>{T2.textContent='Förtrollerskan';pnlB.append(Pp('Förtrollning: '+Math.floor(hero.prof.fortr)+'. Plocka isär Uncommon-föremål till stoft och förtrolla din utrustning.'),kv([['Magiskt stoft',hero.mat.stoft||0],['Magisk kristall',hero.mat.kristall||0]]));
 pnlB.append(H3('Plocka isär (tryck på ett Uncommon-föremål i väskan)'),bagGrid(it=>{if(it.lk){msg('Föremålet är låst');sel=null;return}if(it.r<1||it.s==='pet'){msg('Bara Uncommon-föremål');sel=null;return}hero.bag=hero.bag.filter(x=>x.id!==it.id);const n=it.r+(Math.random()*2|0);gainMat('stoft',n);if(it.r>=4)gainMat('kristall',1);profUp('fortr',1);msg('+'+n+' stoft'+(it.r>=4?' och en kristall':''));sel=null;dirty=1},it=>it.r<1||it.s==='pet'));
 pnlB.append(H3('Förtrolla'),el('div',{className:'list'},...ENCH.map(e=>{const it=hero.eq[e.slot];return LI(e.n+' · '+SLN[e.slot],e.d+' · '+costTxt(e.cost)+(it?'':' · bär inget '+SLN[e.slot].toLowerCase()),'',Bt('Förtrolla',()=>{if(!it||!canPay(e.cost))return;pay(e.cost);it.en=e.k;profUp('fortr',3);cntAdd('craft');recalc();LK=look();msg(iname(it)+' är förtrollat: '+e.n);dirty=1;renderPnl()},'gold',!it||!canPay(e.cost)))})))};
let tmPrev=null;const tmLook=()=>{if(!tmPrev)return lkFull();const sv=hero.tm[tmPrev.s];hero.tm[tmPrev.s]=tmPrev.o;let lk;try{lk=Object.assign({},lkFull(),look())}finally{if(sv==null)delete hero.tm[tmPrev.s];else hero.tm[tmPrev.s]=sv}return lk};
PANELS.barber=T2=>{T2.textContent='Barberaren';pnlB.append(tabs(barbTab,[['ut','Utseende'],['tm','Transmog']],k=>barbTab=k));
 if(barbTab==='ut'){if(!barbAp)barbAp=hero.app.slice();const c2=el('canvas',{width:240,height:200,style:'width:120px;height:100px;display:block;margin:0 auto'});pnlB.append(c2);drawPrevOn(c2,hero.cls,hero.race,Object.assign({},LK,{ap:barbAp}));
  pnlB.append(apControls(barbAp,()=>renderPnl()));pnlB.append(el('div',{className:'row'},Bt('Spara · 50 guld',()=>{if(hero.gold<50){msg('Inte nog med guld');return}hero.gold-=50;hero.app=barbAp.slice();barbAp=null;dirty=1;msg('Snyggt!');closePnl()},'gold'),Bt('Avbryt',()=>{barbAp=null;closePnl()})));return}
 pnlB.append(el('div',{className:'stmark'}),Pp('Transmog låter föremålen du bär se ut som andra föremål du någon gång haft. Tryck på ett utseende för att förhandsvisa, sedan Använd · 20 guld.'));
 if(tmPrev){const [b0]=tmPrev.o.split('|');pnlB.append(el('div',{className:'row'},Pp('Förhandsvisar: '+SLN[tmPrev.s]+' som '+b0,''),Bt('Använd · 20 guld',()=>{if(hero.gold<20){msg('Inte nog med guld');return}hero.gold-=20;hero.tm[tmPrev.s]=tmPrev.o;tmPrev=null;LK=look();LKF=lkFull();dirty=1;msg('Nytt utseende!');renderPnl()},'gold'),Bt('Avbryt',()=>{tmPrev=null;renderPnl()})))}
 for(const s of ['vapen','hjalm','axlar','rustning','handskar','stovlar','mantel']){const opts=hero.coll.filter(c=>c.startsWith(s+'|')).map(c=>c.slice(s.length+1));if(!opts.length)continue;
  pnlB.append(H3(SLN[s]+(hero.tm[s]?' · '+hero.tm[s].split('|')[0]:'')),el('div',{className:'tabs'},Bt('Eget',()=>{tmPrev=null;delete hero.tm[s];LK=look();LKF=lkFull();dirty=1;renderPnl()},!hero.tm[s]&&!(tmPrev&&tmPrev.s===s)?'gold':''),...opts.slice(-12).map(o=>{const [b,r]=o.split('|');const btn=Bt(b,()=>{tmPrev=hero.tm[s]===o?null:{s,o};renderPnl()},(tmPrev?tmPrev.s===s&&tmPrev.o===o:hero.tm[s]===o)?'gold':'');if(tmPrev&&tmPrev.s===s&&tmPrev.o===o)btn.style.outline='2px solid #fff';btn.style.color=RAR[+r].c;return btn})))}stilLayout(tmLook)};
function pVendor(T2){T2.textContent='Handlaren';
 pnlB.append(Pp('Guld: '+hero.gold+' · läkedrycker: '+hero.pots));
 const junk=hero.bag.filter(i=>i.r===0&&i.s!=='pet'&&!i.lk);
 pnlB.append(el('div',{className:'row'},Bt('Sälj ur väskan',()=>{sellSel=null;openPnl('sell')},'gold'),Bt('Köp läkedryck · 20 guld',()=>{if(hero.gold<20){msg('Inte nog med guld');return}hero.gold-=20;hero.pots++;dirty=1;renderPnl()},'gold'),Bt('Sälj alla vanliga ('+junk.length+')',()=>{let s=0;for(const i of junk)s+=i.v;hero.bag=hero.bag.filter(i=>!junk.includes(i));hero.gold+=s;msg('+'+s+' guld');dirty=1;renderPnl()},'',!junk.length)));
 pnlB.append(H3('Nybörjarens set · 40 guld per del'),el('div',{className:'row',style:'margin-top:0'},...SETSLOTS.map(k=>Bt(SLN[k],()=>{if(hero.gold<40){msg('Inte nog med guld');return}if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.gold-=40;bagAdd(mkSet('n',k,Math.max(5,Math.min(12,hero.lvl)),hero.cls));msg('Köpte '+SLN[k].toLowerCase()+' ur Nybörjarens set');dirty=1;renderPnl()}))));
 pnlB.append(H3('Stallet'),el('div',{className:'list'},...['skelett','raptor','grip'].map(k=>{const m=MOUNTS[k],own=hero.mounts.includes(k),lvOk=!m.lvl||hero.lvl>=m.lvl;return LI(m.n+(m.fly?' · flyger':''),own?'Du äger den':m.d,'',Bt(own?'Ägd':m.cost+' guld',()=>{if(own||!lvOk||hero.gold<m.cost)return;hero.gold-=m.cost;hero.mounts.push(k);hero.mount=k;msg('Nytt riddjur: '+m.n);dirty=1;renderPnl()},'gold',own||!lvOk||hero.gold<m.cost))})));
 pnlB.append(H3('Husdjur'),LI('Flygande lykta','Lyser upp mörkret runt dig','',Bt('500 guld',()=>{if(hero.gold<500)return;if(!bagAdd(mkPet('lykta'))){msg('Väskan är full');return}hero.gold-=500;msg('Lyktan ligger i väskan');dirty=1;renderPnl()},'gold',hero.gold<500)))}
PANELS.vendor=pVendor;
let barbAp=null;
function drawPrevOn(c2,cls2,race2,lk,pf,zm){const pc=c2.getContext('2d'),old=g,z=zm||1,K=2.25*c2.width/240*z;g=pc;pc.setTransform(1,0,0,1,0,0);pc.clearRect(0,0,c2.width,c2.height);pc.setTransform(K,0,0,K,53*K*(1/z-1),93*K*(1/z-1));try{drawHero(53,86,cls2,race2,lk,pf==null?Math.PI/2:pf,0,0,0,0,false,performance.now()/1000)}finally{g=old}}
function bagDraw(){const c=$('#bagCv');if(!c||!hero)return;try{drawPrevOn(c,hero.cls,hero.race,charLook(),bagF)}catch(e){}}
function setGen(ap,j){ap[9]=j;if(j===1){ap[2]=0;if(!ap[0]||ap[0]===4)ap[0]=1}}
function genButtons(ap,onCh){return el('div',{className:'tabs'},...GEN.map((v,j)=>{const b=el('button',{type:'button',textContent:v,on:()=>{setGen(ap,j);onCh()}});b.setAttribute('aria-pressed',String((ap[9]|0)===j));return b}))}
function apControls(ap,onCh){const wrap=el('div');const row=(label,list,i,sw)=>{wrap.append(el('h3',{className:'small',textContent:label,style:'margin:10px 0 6px'}),el('div',{className:'tabs'},...list.map((v,j)=>{const b=el('button',{type:'button',on:()=>{ap[i]=j;onCh()}});b.setAttribute('aria-pressed',String((ap[i]|0)===j));if(sw){b.style.cssText='width:40px;min-height:40px;padding:0;background:'+v;b.setAttribute('aria-label',label+' '+(j+1))}else b.textContent=v;return b})))};
 if(!ap.noGen){wrap.append(el('h3',{className:'small',textContent:'Kön',style:'margin:10px 0 6px'}),genButtons(ap,onCh))}row('Frisyr',HS,0);row('Hårfärg',HC,1,1);if((ap[9]|0)!==1)row('Skägg',BD,2);row('Krigsmålning',TP,3);row('Ögon',EC,4,1);row('Kropp',BOD,5);row('Horn',HRN,6);row('Svans',TAIL,7);row('Ärr',SCAR,8);return wrap}
const SMR=[{n:'Järnsmide',req:1,ilv:6,cost:{jarn:6}},{n:'Silversmide',req:25,ilv:14,cost:{silver:6,jarn:2}},{n:'Mörkstålssmide',req:60,ilv:25,cost:{mork:6,silver:2}},{n:'Mästersmide',req:85,ilv:45,cost:{mork:10,rubin:1}}];
const ALR=[{n:'Läkedrycker ×2',req:1,cost:{lakeort:2},f:()=>{hero.pots+=2}},{n:'Frostelixir (+25 % försvar)',req:20,cost:{frostblomma:2},f:()=>{hero.elix.frost++}},{n:'Eldelixir (+25 % skada)',req:45,cost:{eldrot:2,frostblomma:1},f:()=>{hero.elix.eld++}}];
const costTxt=c=>Object.keys(c).map(k=>c[k]+' '+MATN[k].toLowerCase()+' ('+(hero.mat[k]||0)+')').join(', ');
const canPay=c=>Object.keys(c).every(k=>(hero.mat[k]||0)>=c[k]);
const pay=c=>{for(const k in c)hero.mat[k]-=c[k]};
function skillUp(k,req){const s=hero.prof[k];hero.prof[k]=Math.min(100,Math.round((s+(s<req+30?3:1))*10)/10)}
let smSlot='vapen';
const UPC=[100,95,90,80,70,60,50,40,30,20];
let smSlotL='vapen';
const LSETC=()=>LSET[hero.cls]||'Titanens',legLv=()=>Math.min(65,Math.max(30,hero.lvl+3)),LCOST=s=>({orb:s==='vapen'||s==='rustning'?3:2,mork:4}),WCOST=t=>({orb:100*2**(t-1)});
function wingPrev(c2,t){const pc2=c2.getContext('2d'),old=g;g=pc2;try{pc2.setTransform(1,0,0,1,0,0);pc2.clearRect(0,0,c2.width,c2.height);const k2=1.3*Math.min(1,1.45/(.75+Math.min(10,t)*.14));pc2.setTransform(k2,0,0,k2,0,0);drawHero(120/k2,188/k2,hero.cls,hero.race,Object.assign({},LKF,{wt:t,mo:undefined,fo:undefined,st:undefined,em:undefined}),Math.PI/2,0,0,0,0,false,performance.now()/1000)}catch(e){}finally{g=old}}
function legendify(it){const m=RAR[4].m/RAR[it.r].m;for(const k of ['dmg','def','hp','mp','res','crit','block','hit','dodge'])it[k]=Math.round((it[k]||0)*m);for(let i=it.r;i<4;i++)affRoll(it,pickAff(it.s),3);if(!it.set&&LEG[it.s])it.n=LEG[it.s][Math.random()*LEG[it.s].length|0];if(it.s==='vapen'&&!it.fx)it.fx=Object.keys(FXN)[Math.random()*4|0];it.r=4}
function pLeg(){const t=hero.wing|0,sc=setCount().l||0;
 pnlB.append(Pp('Legendariska orber: '+(hero.mat.orb||0)+'. Varje raidboss släpper alltid orber (Ärkedemonen fler, och mer på Heroisk och Mytisk). De används till uppgraderingar och lysande vingar.'));
 if(0)pnlB.append(H3('Setbonus · '+sc+'/8 på dig'),el('div',{className:'list'},...[[2,SETS.l.b2],[4,SETS.l.bonus],[6,SETS.l.b6],[8,SETS.l.b8]].map(([n,d])=>LI(n+' delar',d,sc>=n?'#ff8a1e':'#7a6a5a'))));
 const c=LCOST(smSlotL),lv=legLv(),b=smSlotL==='vapen'?CLW[hero.cls][0]:SL[smSlotL][0],ok=canPay(c)&&hero.gold>=300;
 pnlB.append(Pp('Legendariska set faller endast från bossar.'));
 pnlB.append(H3('Uppgradera befintlig gear'),Pp('Upphöj ett befintligt legendariskt föremål upp till ★★★. Legendariska föremål får nytt namn och sken — stjärnorna ger ingen extra styrka. Set, socklar, förtrollningar och +nivåer behålls.','small'));
 {const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet'&&!i.imm&&i.r>=4);pnlB.append(el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
  if(sel&&pool.includes(sel)){const it=sel,leg=it.r>=4,lp=it.lp|0;
   if(leg&&lp>=3)pnlB.append(itemDetail(it,[Pp('Max ★★★','')]));
   else{const oc=leg?2:[4,3,2,2][it.r],gc=leg?300*(lp+1):200,ok=(hero.mat.orb||0)>=oc&&hero.gold>=gc;
    pnlB.append(itemDetail(it,[Pp((leg?'Upphöj till '+'★'.repeat(lp+1):'Gör legendariskt')+': '+oc+' orber ('+(hero.mat.orb||0)+') · '+gc+' guld',''),Bt(leg?'Upphöj':'Gör legendariskt',()=>{if(!leg||(hero.mat.orb||0)<oc||hero.gold<gc)return;hero.mat.orb-=oc;hero.gold-=gc;if(leg)it.lp=lp+1;it.v=value(it);collect(it);recalc();LK=look();skillUp('smide',60);cntAdd('craft');msg(iname(it)+'!');snd('lvl');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});dirty=1;renderPnl()},'gold',!ok)]))}}}
 pnlB.append(H3('Demonvingar · '+(t?'nivå '+t:'inga ännu')));const cw=el('canvas',{width:240,height:200,style:'width:180px;height:150px;display:block;margin:0 auto'});pnlB.append(cw);wingPrev(cw,Math.min(30,t+1));
 pnlB.append(Pp((t?'Nu: +'+2*t+' % på alla värden. Förhandsvisning av nivå '+(t+1)+'. ':'')+'Varje nivå ger +2 % på alla värden (skada, liv, mana, försvar och PvP-motstånd). Vingarna växer och glöder starkare för varje nivå. Priset dubblas varje gång.','small'));
 if(t<30){const n=t+1,wc=WCOST(n),ok2=canPay(wc);pnlB.append(LI(t?'Förstärk vingarna till nivå '+n:'Skapa demonvingar',costTxt(wc),'#ff5a2a',Bt(t?'Förstärk':'Skapa',()=>{if(!canPay(wc)||(hero.wing|0)!==t)return;pay(wc);hero.wing=n;hero.wingHide=false;recalc();msg(n===1?'Demonvingar växer ur din rygg!':'Vingarna växer · nivå '+n);snd('boss');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6},{k:'boom',x:P.x,y:P.y,r:90,t:.45,m:.45});dirty=1;renderPnl()},'gold',!ok2)))}}
PANELS.smith=T2=>{T2.textContent='Smedjan';pnlB.append(tabs(smTab,[['smide','Smide'],['leg','Legendariskt'],['lader','Läder'],['upp','Uppgradera']],k=>smTab=k));
 if(smTab==='smide'){pnlB.append(Pp('Smide: '+Math.floor(hero.prof.smide)+' · högre färdighet ger bättre chans till Epic-utrustning.'));
  pnlB.append(H3('Vad ska smidas?'),tabs(smSlot,['vapen','hjalm','axlar','rustning','handskar','stovlar'].map(k=>[k,SLN[k]]),k=>smSlot=k));
  pnlB.append(el('div',{className:'list'},...SMR.map(r=>{const ok=hero.prof.smide>=r.req&&canPay(r.cost);return LI(r.n+' · nivå '+r.ilv,costTxt(r.cost)+(hero.prof.smide<r.req?' · kräver smide '+r.req:''),'',Bt('Smid',()=>{if(hero.bag.length>=BAG){msg('Väskan är full');return}pay(r.cost);const it=mkItem(r.ilv,.05+hero.prof.smide/400,hero.cls,smSlot);bagAdd(it);skillUp('smide',r.req);cntAdd('craft');msg('Smidde: '+it.n);dirty=1;renderPnl()},'gold',!ok))})))}
 else if(smTab==='leg'){pLeg();pMountUp()}
 else if(smTab==='lader'){pnlB.append(Pp('Läder får du när du dödar vilddjur. Flå: '+Math.floor(hero.prof.flan)),LI('Läderutrustning · nivå '+hero.lvl,'6 läder ('+(hero.mat.lader||0)+')','',Bt('Tillverka',()=>{if(hero.bag.length>=BAG||(hero.mat.lader||0)<6)return;hero.mat.lader-=6;const it=mkItem(hero.lvl,.08+hero.prof.flan/300,hero.cls,['rustning','handskar','stovlar','axlar'][Math.random()*4|0]);bagAdd(it);profUp('flan',2);cntAdd('craft');msg('Tillverkade: '+it.n);dirty=1;renderPnl()},'gold',(hero.mat.lader||0)<6)))}
 else{const pool=[...Object.values(hero.eq).filter(Boolean),...hero.bag].filter(i=>i.s!=='pet');pnlB.append(Pp('Uppgradera ett föremål upp till +10. Varje nivå ger +8 % på alla värden. Från +4 kan ett misslyckande sänka nivån.'),el('div',{className:'grid bag'},...pool.map(it=>cell(it,''))));
  if(sel&&pool.includes(sel)){const it=sel,up=it.up||0;if(up>=10)pnlB.append(itemDetail(it,[Pp('Max nivå','')]));else{const ore=it.lv<14?'jarn':it.lv<25?'silver':'mork',gc=Math.round(40*(up+1)*(1+it.lv/20)),ch=UPC[up];
   pnlB.append(itemDetail(it,[Pp('+'+(up+1)+': '+ch+' % chans · '+gc+' guld · 2 '+MATN[ore].toLowerCase()+' ('+(hero.mat[ore]||0)+')',''),Bt('Uppgradera',()=>{if(hero.gold<gc||(hero.mat[ore]||0)<2)return;hero.gold-=gc;hero.mat[ore]-=2;if(Math.random()*100<ch){it.up=up+1;if(it.up>=7)cntAdd('up7');msg(iname(it)+'!');snd('lvl');fxAdd({k:'ring',x:P.x,y:P.y,r:80,c:'#ffd34d',t:.6,m:.6})}else if(up>=4){it.up=up-1;msg('Misslyckades! Föremålet tappade en nivå');snd('hurt')}else{msg('Misslyckades');snd('hurt')}skillUp('smide',1);recalc();dirty=1;renderPnl()},'gold',hero.gold<gc||(hero.mat[ore]||0)<2)]))}}}};
PANELS.alch=T2=>{T2.textContent='Alkemisten';pnlB.append(Pp('Alkemi: '+Math.floor(hero.prof.alkemi)));
 pnlB.append(el('div',{className:'list'},...ALR.map(r=>{const ok=hero.prof.alkemi>=r.req&&canPay(r.cost);return LI(r.n,costTxt(r.cost)+(hero.prof.alkemi<r.req?' · kräver alkemi '+r.req:''),'',Bt('Brygg',()=>{pay(r.cost);r.f();skillUp('alkemi',r.req);cntAdd('craft');msg('Bryggde: '+r.n);dirty=1;renderPnl()},'gold',!ok))})));
 pnlB.append(Pp('Elixiren dricker du i väskan under Material.','small','margin-top:8px'))};
PANELS.pvpv=T2=>{T2.textContent='Gladiatormästaren';const lv=Math.max(10,hero.lvl);pnlB.append(el('div',{className:'row',style:'font:800 18px Cinzel,serif;color:var(--gold);margin:2px 0 6px'},'Din ära: '+hero.honor),Pp('Ära får du genom att vinna slagfält (+60, förlust +20) och besegra spelare i PvP (+15).'),Pp('Arenarating: '+hero.ar+' (säsong '+hero.arS+') · '+FAN[FA(hero.race)]+'. I Brandgapet kan du bara anfalla den andra fraktionen. På Slagfältet slåss din grupp mot alla andra, oavsett fraktion. I arenan får alla slåss mot alla.'));
 pnlB.append(el('div',{className:'row'},Bt('Gå till Slagfältet',()=>travel('bg'),'gold')));
 pnlB.append(H3('PvP-utrustning'),el('div',{className:'list'},...SLOTS.map(k=>LI('Gladiatorns '+(k==='vapen'?CL[hero.cls].w:SL[k][0]).toLowerCase()+' · nivå '+lv,PVPCOST[k]+' ära',RAR[3].c,Bt('Köp',()=>{if(hero.honor<PVPCOST[k]){msg('Du behöver '+(PVPCOST[k]-hero.honor)+' ära till · du har '+hero.honor);return}if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.honor-=PVPCOST[k];bagAdd(mkPvp(k,lv,hero.cls));msg('Köpte PvP-utrustning');dirty=1;renderPnl()},hero.honor<PVPCOST[k]?'':'gold')))));
 const own=hero.mounts.includes('varg');pnlB.append(H3('Riddjur'),LI('Demonvarg',own?'Du äger den':'300 ära','#ff7a5a',Bt(own?'Ägd':'Köp',()=>{if(hero.honor<300){msg('Du behöver '+(300-hero.honor)+' ära till · du har '+hero.honor);return}hero.honor-=300;hero.mounts.push('varg');hero.mount='varg';msg('Nytt riddjur: Demonvarg');dirty=1;renderPnl()},own||hero.honor<300?'':'gold',own)));
 pnlB.append(H3('Prislistan'));bountyList(pnlB)};


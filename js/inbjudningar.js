/* Mörkervalv · inbjudningar.js — karaktärsfönster, klicka spelare, inbjudningskö
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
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

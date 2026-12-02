/* Mörkervalv · 11-start */
/* =================== start, characters =================== */
let cls='krigare',race='human',app=fixAp(defAp('human')),rReady=0;
let prevF=Math.PI/2,prevDrag=null;
function drawPrev(){drawPrevOn($('#prev'),cls,race,{w:CL[cls].w,ap:app},prevF)}
{const pv=$('#prev');if(pv){pv.style.touchAction='none';pv.style.cursor='grab';
 pv.addEventListener('pointerdown',e=>{e.preventDefault();prevDrag={x:e.clientX,f:prevF};try{pv.setPointerCapture(e.pointerId)}catch(_){}pv.style.cursor='grabbing'});
 pv.addEventListener('pointermove',e=>{if(!prevDrag)return;prevF=prevDrag.f-(e.clientX-prevDrag.x)*.025;drawPrev()});
 const up=()=>{prevDrag=null;pv.style.cursor='grab'};pv.addEventListener('pointerup',up);pv.addEventListener('pointercancel',up)}
 const rl=$('#rotL'),rr=$('#rotR'),rf=$('#rotF');if(rl)rl.onclick=()=>{prevF+=Math.PI/4;drawPrev()};if(rr)rr.onclick=()=>{prevF-=Math.PI/4;drawPrev()};if(rf)rf.onclick=()=>{prevF=Math.PI/2;drawPrev()}}
let mkOpen='';
function picker(){const cats=$('#mkCats');if(!cats)return;const K=Object.keys(RC),C=Object.keys(CL),fem=(app[9]|0)===1;
 const sw=c=>el('i',{className:'sw',style:'background:'+c});
 const AP=[['Frisyr',HS,0],['Hårfärg',HC,1,1],['Skägg',BD,2],['Krigsmålning',TP,3],['Ögon',EC,4,1],['Kropp',BOD,5],['Horn',HRN,6],['Svans',TAIL,7],['Ärr',SCAR,8]].filter(r=>!(fem&&r[2]===2));
 const rows=[{k:'gen',n:'Kön',len:2,cur:app[9]|0,set:j=>setGen(app,j),val:()=>GEN[app[9]|0],body:()=>genButtons(app,picker)},
  {k:'race',n:'Ras',len:K.length,cur:K.indexOf(race),set:j=>{const gx=app[9]|0;race=K[j];app=fixAp(defAp(race));setGen(app,gx)},val:()=>RC[race].n,
   body:()=>{const d=el('div',{className:'cls',role:'radiogroup'});d.append(...K.map(k=>{const b=el('button',{type:'button',on:()=>{const gx=app[9]|0;race=k;app=fixAp(defAp(k));setGen(app,gx);picker()}},el('b',{textContent:RC[k].n}),el('small',{textContent:RC[k].d}));b.setAttribute('aria-pressed',String(k===race));return b}));return d}},
  {k:'cls',n:'Klass',len:C.length,cur:C.indexOf(cls),set:j=>{cls=C[j]},val:()=>CL[cls].n,
   body:()=>{const d=el('div',{className:'cls',role:'radiogroup'});d.append(...C.map(k=>{const b=el('button',{type:'button',on:()=>{cls=k;picker()}},el('i',{style:'background:'+CL[k].col}),el('b',{textContent:CL[k].n}),el('small',{textContent:CL[k].d+' Klassbonus: '+CLP[k].d+'.'}));b.setAttribute('aria-pressed',String(k===cls));return b}));return d}},
  ...AP.map(([n,L,i,isC])=>({k:'a'+i,n,len:L.length,cur:app[i]|0,set:j=>{app[i]=j},val:()=>isC?sw(L[app[i]|0]):L[app[i]|0],
   body:()=>el('div',{className:'tabs'},...L.map((v,j)=>{const b=el('button',{type:'button',on:()=>{app[i]=j;picker()}});b.setAttribute('aria-pressed',String((app[i]|0)===j));if(isC){b.style.cssText='width:40px;min-height:40px;padding:0;background:'+v;b.setAttribute('aria-label',n+' '+(j+1))}else b.textContent=v;return b}))}))];
 cats.replaceChildren(...rows.map(r=>{const open=mkOpen===r.k,v=r.val();
  const step=d=>{r.set((r.cur+d+r.len)%r.len);picker()};
  const cl=el('button',{type:'button',className:'cl',on:()=>{mkOpen=open?'':r.k;picker()}},el('b',{textContent:r.n}),el('span',null,typeof v==='string'?document.createTextNode(v):v,document.createTextNode(open?' ▴':' ▾')));cl.setAttribute('aria-expanded',String(open));
  const box=el('div',{className:'cat'+(open?' open':'')},el('div',{className:'catH'},cl,el('button',{type:'button',className:'ar',textContent:'‹',on:()=>step(-1)}),el('button',{type:'button',className:'ar',textContent:'›',on:()=>step(1)})));
  box.querySelectorAll('.ar').forEach((b,i)=>b.setAttribute('aria-label',(i?'Nästa ':'Föregående ')+r.n.toLowerCase()));
  if(open)box.append(el('div',{className:'catB'},r.body()));return box}));
 $('#mkSum').textContent=GEN[app[9]|0]+' · '+RC[race].n+' · '+CL[cls].n;drawPrev()}
(function prevLoop(){if(!$('#newF').hidden&&!$('#start').hidden)drawPrev();setTimeout(()=>requestAnimationFrame(prevLoop),40)})();
function mergeR(a,b){const m=new Map();for(const h of [...a,...b]){const o=m.get(h.id);if(!o||h.t>o.t)m.set(h.id,h)}return[...m.values()]}
function setRoster(list,del){rosterDel=[...new Set([...rosterDel,...del])];roster=list.filter(h=>!rosterDel.includes(h.id)).sort((x,y)=>y.t-x.t).slice(0,8)}
function showMk(on){$('#start').classList.toggle('mk',!!on);$('#newF').hidden=!on;$('#selP').hidden=!!on;$('#start').scrollTop=0;if(on){$('#nm').value='';mkOpen='';prevF=Math.PI/2;picker()}else renderRoster()}
function renderRoster(){const c=$('#cont');c.replaceChildren();$('#warn').hidden=roster.length<8;$('#bNew').hidden=roster.length>=8;if(!roster.length){c.append(el('p',{className:'small ctr',textContent:rReady?'Du har inga hjältar än. Skapa din första!':'Hämtar dina hjältar …'}));return}
 c.append(el('h3',{className:'small',textContent:'Dina hjältar',style:'margin-bottom:6px'}),el('div',{className:'roster'},...roster.map(h=>{const del=el('button',{className:'btn',type:'button',textContent:'Radera'});
  del.onclick=()=>{if(del.dataset.s){roster=roster.filter(x=>x.id!==h.id);rosterDel.push(h.id);writeRoster();renderRoster()}else{del.dataset.s='1';del.textContent='Säkert?';del.classList.add('red');setTimeout(()=>{if(del.isConnected){delete del.dataset.s;del.textContent='Radera';del.classList.remove('red')}},3000)}};
  return el('div',{className:'rc'},el('div',null,el('b',{textContent:h.name}),el('small',{textContent:RC[h.race].n+' '+CL[h.cls].n+' · nivå '+h.lvl+(h.par?' · Paragon '+h.par:'')+' · '+FAN[FA(h.race)]})),el('span',{style:'display:flex;gap:6px'},el('button',{className:'btn gold',type:'button',textContent:'Spela',on:()=>begin(h)}),del))})))}
{let c=[],del=[];try{const r=JSON.parse(localStorage.getItem(RKEY)||'null');if(r){c=(Array.isArray(r.c)?r.c:[]).map(fixHero).filter(Boolean);del=Array.isArray(r.del)?r.del.map(String):[];if(Array.isArray(r.stash))stash=fixList(r.stash,24)}}catch(e){}
 try{const old=fixHero(JSON.parse(localStorage.getItem(KEY)||'null'));if(old){old.id='gammal';c.push(old)}}catch(e){}setRoster(mergeR(c,[]),del)}
picker();renderRoster();
$('#bNew').onclick=()=>{if(roster.length>=8){msg('Du har redan 8 hjältar');return}showMk(1)};$('#bBack').onclick=()=>showMk(0);
$('#bOut').hidden=!window.MV_FIREBASE;$('#bOut').onclick=async()=>{try{const u=await window.claude.use('user');if(u&&u.signOut)await u.signOut();else location.reload()}catch(e){location.reload()}};
cloud().then(r=>{rReady=1;if(r)setRoster(mergeR(roster,r.list),r.del);if(!hero&&!$('#start').classList.contains('mk')){if(roster.length)renderRoster();else showMk(1)}},()=>{rReady=1;if(!hero&&!$('#start').classList.contains('mk'))renderRoster()});
$('#newF').addEventListener('submit',e=>{e.preventDefault();const n=clean($('#nm').value).slice(0,16);if(!n){$('#nm').focus();return}if(roster.length>=8){msg('Du har redan 8 hjältar');return}$('#nm').value='';const h=newHero(n,cls,race);h.app=fixAp(app);begin(h)});
function begin(h){hero=h;P.lastAct=-1e9;P.bE=0;P.bF=0;P.dead=0;P.immCd=0;P.form=0;P.mounted=false;P.stealth=false;P.wg=0;P.buffs={};P.db={};P.acd=[0,0,0,0,0];P.rcd=0;P.cp=null;P.duel=null;P.party=null;P.dm=null;P.hot=null;P.em=null;P.lastAct=performance.now();lastK=null;gData=null;fortD=null;$('#bForm').hidden=h.cls!=='druid';try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();music()}catch(e){}ensureDaily();guildSub();fortLoad();if(hero.cls==='warlock'&&hero.tal.spec==='demono')P.cp={k:'imp',t:0,x:0,y:0,acd:0};LK=look();S=st();P.hp=S.mhp;P.mp=S.mmp;$('#start').hidden=true;document.body.classList.add('playing');lockLandscape();$('#bGm').hidden=!canGM;pfK='';P.leap=null;P.lh=0;P.gate=null;AIM=null;resize();lastJ='';{const l=hero.loc;if(l&&okZ(l.z)){const zn=getZone(l.z),zx=Math.max(T*1.5,Math.min((zn.N-1.5)*T,num(l.x))),zy=Math.max(T*1.5,Math.min((zn.N-1.5)*T,num(l.y)));travel(l.z,{x:zx,y:zy});if(blocked(P.x,P.y,P.r))landSafe()}else travel('stad')}P.px=P.x;P.py=P.y;if(P.cp){P.cp.x=P.x;P.cp.y=P.y}LKF=lkFull();P.roll=null;P.auto=null;CIN=null;loginCheck();checkUnlocks();save();msg('Välkommen tillbaka, '+hero.name+' · '+(ZN[Z.z]||'Kronstad'));
 try{const r=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function toStart(){if(TR)tradeCancel(true);if(P.party)partyLeave();topWrite();save();closePnl();if(gUnsub){gUnsub();gUnsub=null}hero=null;Z=null;mobs=[];shots=[];loot=[];document.body.classList.remove('playing');$('#start').hidden=false;showMk(0);
 if(room)room.presence({z:null,x:null,y:null,b:null}).catch(()=>{});presK=''}
let last=performance.now();
function frame(now){const rdt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;perfTick(rdt);let dt=slow>0?rdt*.3:rdt;if(hitStop>0){hitStop-=rdt;dt*=.05}slow-=rdt;flash-=rdt*1.4;for(const b of bolts)b.t-=rdt;if(bolts.length&&bolts.every(b=>b.t<=0))bolts=[];if(hero&&Z){const fa=performance.now();try{if(GM.on){draw(now);gmOverlay(now)}else{update(dt,now);draw(now)}v5Tick(rdt)}catch(e){frameErr(e)}const fd=performance.now()-fa;if(fd>400&&typeof repErr==='function')repErr('Lång frame '+Math.round(fd)+' ms · loot '+loot.length+' · väska '+hero.bag.length+'/'+BAG+' · zon '+(Z&&Z.z),'prestanda')}requestAnimationFrame(frame)}
requestAnimationFrame(frame);

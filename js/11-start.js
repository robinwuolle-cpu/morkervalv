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
/* =================== animerad lore: introfilm för nya hjältar, kan ses igen från menyn =================== */
const LORE=[
 {d:8.5,t:['Långt innan Kronstads murar restes fanns Valvet,','en port djupt under jorden, mellan vår värld och Avgrunden.']},
 {d:8,t:['De gamla kungarna byggde sina gyllene städer ovanpå porten.','De trodde att sten och guld kunde hålla mörkret borta.']},
 {d:8.5,t:['Men Ärkedemonen hörde deras girighet, och svarade.','Den gamla världen föll, och Sandhavet begravde den.']},
 {d:8,t:['Ur askan steg Nidhögg, draken som gnager på världens rötter.','I tusen år vaktade hon Valvets port.']},
 {d:8.5,t:['De överlevande byggde Kronstad på ruinerna.','Siaren Ilvara svor att hålla vakt över sigillen.']},
 {d:8.5,t:['Nu har sigillen spruckit. Kylan sprider sig från Rimdalen,','och demoner kryper upp ur Brandgapet.']},
 {d:9,t:['I sin sal väntar Ärkedemonens fyra väktare,','hungriga på själar.']},
 {d:10,t:['Kronstad behöver en hjälte.','Ilvara har kallat på dig.']}];
const LR={on:0,i:0,t:0,el:null,cv:null,cx:null,last:0,pt:[],stars:null};
function loreShow(){if(LR.on)return;LR.on=1;LR.i=0;LR.t=0;LR.pt=[];LR.last=performance.now();
 const ov=el('div',{id:'loreOv',style:'position:fixed;inset:0;z-index:9999;background:#000;touch-action:none;user-select:none'});
 const cv=el('canvas',{style:'position:absolute;inset:0;width:100%;height:100%'});
 const sk=el('button',{type:'button',className:'btn',textContent:'Hoppa över',style:'position:absolute;right:max(14px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));z-index:2;min-height:40px;opacity:.85'});
 sk.onclick=e=>{e.stopPropagation();loreEnd()};
 ov.addEventListener('pointerdown',e=>{if(e.target===sk)return;const sc=LORE[LR.i];if(!sc)return;if(LR.t<sc.d-1.2)LR.t=sc.d-1.2});
 ov.append(cv,sk);document.body.append(ov);LR.el=ov;LR.cv=cv;LR.cx=cv.getContext('2d');
 LR.stars=Array.from({length:160},()=>({x:Math.random(),y:Math.random()*.75,r:Math.random()*1.4+.3,p:Math.random()*6.28}));
 requestAnimationFrame(loreFrame)}
function loreEnd(){if(!LR.on)return;LR.on=0;if(LR.el){const e=LR.el;e.style.transition='opacity .6s';e.style.opacity='0';setTimeout(()=>e.remove(),650)}LR.el=null;try{if(hero)localStorage.setItem('mvLore:'+hero.id,'1')}catch(e){}}
function loreFrame(now){if(!LR.on)return;const dt=Math.min(.05,(now-LR.last)/1000);LR.last=now;
 const cv=LR.cv,dpr=Math.min(2,window.devicePixelRatio||1),w=innerWidth,h=innerHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 const c=LR.cx;c.setTransform(dpr,0,0,dpr,0,0);LR.t+=dt;const sc=LORE[LR.i];if(!sc){loreEnd();return}
 if(LR.t>=sc.d){LR.i++;LR.t=0;LR.pt=[];if(!LORE[LR.i]){loreEnd();return}}
 const S=LORE[LR.i],t=LR.t,k=t/S.d;c.clearRect(0,0,w,h);c.save();
 // långsam kameraåkning
 const z=1+.06*k;c.translate(w/2,h/2);c.scale(z,z);c.translate(-w/2,-h/2+(LR.i===3?0:-h*.02*k));
 try{LSC[LR.i](c,w,h,t,k,dt)}catch(e){}
 c.restore();
 // partiklar
 for(const p of LR.pt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}LR.pt=LR.pt.filter(p=>p.l>0);
 for(const p of LR.pt){c.globalAlpha=Math.min(1,p.l)*p.a;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()}c.globalAlpha=1;
 // filmremsor och text
 const bar=h*.11;c.fillStyle='#000';c.fillRect(0,0,w,bar);c.fillRect(0,h-bar,w,bar);
 const fs=Math.max(13,Math.min(22,w/44));c.font='600 '+fs+'px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';
 S.t.forEach((ln,j)=>{const a=Math.max(0,Math.min(1,(t-.6-j*1.6)/1.1,(S.d-.5-t)/.8));if(a<=0)return;c.globalAlpha=a;c.fillStyle='rgba(0,0,0,.6)';c.fillText(ln,w/2+1,h-bar-fs*(2.6-j*1.35)+1);c.fillStyle='#f1e6cf';c.fillText(ln,w/2,h-bar-fs*(2.6-j*1.35))});
 c.globalAlpha=1;
 // toning mellan scenerna
 const f=Math.max(0,1-t/.9,(t-(S.d-.9))/.9);if(f>0){c.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';c.fillRect(0,0,w,h)}
 // framsteg
 c.fillStyle='rgba(255,220,160,.35)';c.fillRect(0,h-3,w*((LR.i+k)/LORE.length),3);
 requestAnimationFrame(loreFrame)}
function lSky(c,w,h,a,b,d){const g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,a);g2.addColorStop(.6,b);g2.addColorStop(1,d||b);c.fillStyle=g2;c.fillRect(-w*.1,-h*.1,w*1.2,h*1.2)}
function lStars(c,w,h,t,al){for(const s of LR.stars){c.globalAlpha=al*(.5+.5*Math.sin(t*2+s.p));c.fillStyle='#fff';c.beginPath();c.arc(s.x*w,s.y*h,s.r,0,7);c.fill()}c.globalAlpha=1}
function lGlow(c,x,y,r,col,a){const g2=c.createRadialGradient(x,y,0,x,y,r);g2.addColorStop(0,col);g2.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a==null?1:a;c.fillStyle=g2;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1}
function lPart(x,y,vx,vy,r,c,l,a){if(LR.pt.length<400)LR.pt.push({x,y,vx,vy,r,c,l,a:a==null?1:a})}
function lCity(c,w,h,base,col,tilt,sink){c.fillStyle=col;const tw=[[.08,.22,.05],[.16,.34,.04],[.24,.18,.07],[.33,.46,.05],[.41,.27,.06],[.5,.58,.06],[.58,.3,.05],[.66,.4,.05],[.74,.2,.07],[.83,.36,.04],[.9,.24,.06]];
 tw.forEach(([x,ht,wd],i)=>{const X=x*w,hh=ht*h*.62,ww=wd*w,s=(sink||0)*(.6+.4*Math.sin(i*2.3)),r=(tilt||0)*Math.sin(i*1.7);c.save();c.translate(X,base+s*h*.5);c.rotate(r);
  c.fillRect(-ww/2,-hh,ww,hh);c.beginPath();if(i%3===0){c.arc(0,-hh,ww*.55,Math.PI,0)}else{c.moveTo(-ww*.6,-hh);c.lineTo(0,-hh-ww*1.6);c.lineTo(ww*.6,-hh)}c.fill();c.restore()});
 c.fillRect(-w*.1,base,w*1.2,h)}
const LSC=[
 // 0: Valvet, porten under jorden
 (c,w,h,t)=>{lSky(c,w,h,'#05040c','#0d0820','#120a18');lStars(c,w,h,t,1);const gy=h*.62;
  c.fillStyle='#07050a';c.beginPath();c.moveTo(-w*.1,gy);for(let x=-w*.1;x<=w*1.1;x+=w/24)c.lineTo(x,gy-Math.sin(x*.013)*h*.03-Math.sin(x*.041)*h*.015);c.lineTo(w*1.1,h*1.1);c.lineTo(-w*.1,h*1.1);c.fill();
  const cx=w/2,cy=h*.56,R=Math.min(w,h)*.24,p=.7+.3*Math.sin(t*2);lGlow(c,cx,cy,R*2.2,'rgba(150,60,255,.55)',p);
  c.save();c.translate(cx,cy);c.scale(1,.32);c.strokeStyle='rgba(200,140,255,'+(.5+.4*p)+')';c.lineWidth=3;c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.lineWidth=1.5;c.beginPath();c.arc(0,0,R*.78,0,7);c.stroke();
  c.rotate(t*.3);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle='rgba(230,190,255,.9)';c.fillRect(R*.86,-3,7,6)}c.restore();
  if(Math.random()<.5)lPart(cx+(Math.random()-.5)*R*1.4,cy,(Math.random()-.5)*8,-20-Math.random()*30,1.5+Math.random()*1.5,'#c08aff',2.5,.8)},
 // 1: de gyllene städerna
 (c,w,h,t)=>{lSky(c,w,h,'#3a1d3a','#e7924a','#f6c46a');lGlow(c,w*.5,h*.6,Math.max(w,h)*.5,'rgba(255,220,140,.9)',.9);c.fillStyle='#fff3c8';c.beginPath();c.arc(w*.5,h*.6,h*.09,0,7);c.fill();
  lCity(c,w,h,h*.72,'#4a2416');c.fillStyle='rgba(255,200,90,.85)';for(let i=0;i<40;i++){const x=((i*97)%100)/100*w,y=h*.72-((i*53)%40)/100*h*.5;if(Math.sin(t*3+i)>-.6)c.fillRect(x,y,3,4)}
  if(Math.random()<.3)lPart(Math.random()*w,h*.9,(Math.random()-.5)*6,-12,1.2,'#ffd88a',3,.6)},
 // 2: fallet
 (c,w,h,t,k)=>{lSky(c,w,h,'#1a0505','#7a1a0c','#c0461a');const sh=Math.sin(t*40)*Math.max(0,1-Math.abs(k-.35)*4)*4;c.save();c.translate(sh,0);
  lGlow(c,w*.5,h*.35,w*.45,'rgba(255,60,20,.5)',.8+.2*Math.sin(t*5));
  // demonens ögon i skyn
  const ea=Math.min(1,t/2);c.globalAlpha=ea;c.fillStyle='#ffdd55';[-1,1].forEach(s=>{c.save();c.translate(w*.5+s*w*.07,h*.24);c.rotate(s*.25);c.beginPath();c.ellipse(0,0,w*.035,h*.012,0,0,7);c.fill();c.restore()});c.globalAlpha=1;
  lCity(c,w,h,h*.72,'#1c0806',.25*k,k*.5);
  // sanden stiger
  const sy=h*(.98-k*.36);c.fillStyle='#b88a4a';c.beginPath();c.moveTo(-w*.1,sy);for(let x=-w*.1;x<=w*1.1;x+=w/30)c.lineTo(x,sy+Math.sin(x*.02+t)*h*.02);c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();c.restore();
  for(let i=0;i<3;i++)lPart(Math.random()*w,-10,(Math.random()-.3)*20,40+Math.random()*60,1+Math.random()*2,Math.random()<.5?'#ff7a3a':'#4a3a36',4,.8)},
 // 3: Nidhögg över månen
 (c,w,h,t,k)=>{lSky(c,w,h,'#020309','#0a1530','#101a2a');lStars(c,w,h,t,.8);const mx=w*.62,my=h*.36,mr=Math.min(w,h)*.2;lGlow(c,mx,my,mr*2.4,'rgba(200,220,255,.35)');
  c.fillStyle='#e8ecf4';c.beginPath();c.arc(mx,my,mr,0,7);c.fill();c.fillStyle='rgba(150,160,190,.35)';[[.3,-.2,.18],[-.35,.25,.12],[.1,.4,.1]].forEach(([a,b,r])=>{c.beginPath();c.arc(mx+a*mr,my+b*mr,r*mr,0,7);c.fill()});
  // draken
  const dx=w*(1.35-k*1.35),dy=h*(.42-Math.sin(k*3)*.06),S=Math.min(w,h)*.0033,fl=Math.sin(t*5);c.save();c.translate(dx,dy);c.scale(S,S);c.fillStyle='#05060a';
  c.beginPath();c.moveTo(60,0);c.quadraticCurveTo(20,-12,-30,-4);c.quadraticCurveTo(-80,4,-130,-10);c.quadraticCurveTo(-150,-16,-170,-4);c.quadraticCurveTo(-140,2,-90,14);c.quadraticCurveTo(-30,16,20,10);c.quadraticCurveTo(50,8,60,0);c.fill();
  c.beginPath();c.moveTo(60,0);c.lineTo(84,-8);c.lineTo(96,-2);c.lineTo(80,6);c.closePath();c.fill();c.beginPath();c.moveTo(82,-7);c.lineTo(92,-18);c.lineTo(86,-5);c.fill();
  [1,-1].forEach(s=>{c.beginPath();c.moveTo(10,-4);const wy=s>0?-90*fl-10:-60*fl+5;c.quadraticCurveTo(-10,wy-20,-30,wy-40*Math.abs(fl)-10);c.lineTo(-40,wy);c.lineTo(-55,wy*.8+10);c.lineTo(-70,wy*.5+10);c.quadraticCurveTo(-40,0,-20,2);c.closePath();c.globalAlpha=s>0?1:.75;c.fill()});
  c.globalAlpha=1;c.restore();
  c.fillStyle='#03040a';c.beginPath();c.moveTo(-w*.1,h*.86);for(let x=-w*.1;x<=w*1.1;x+=w/20)c.lineTo(x,h*(.8-Math.abs(Math.sin(x*.009))*.12));c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill()},
 // 4: Kronstad och Ilvara
 (c,w,h,t)=>{lSky(c,w,h,'#0b0f24','#2a2346','#3a2a3a');lStars(c,w,h,t,.7);
  c.fillStyle='#120e18';c.beginPath();c.ellipse(w*.55,h*.82,w*.6,h*.22,0,Math.PI,0);c.fill();
  for(let i=0;i<14;i++){const x=w*(.22+i*.047),bw=w*.035,bh=h*(.06+((i*7)%5)*.015),by=h*.66+Math.abs(i-6.5)*h*.012;c.fillStyle='#1c1622';c.fillRect(x,by-bh,bw,bh);c.beginPath();c.moveTo(x-3,by-bh);c.lineTo(x+bw/2,by-bh-bw*.7);c.lineTo(x+bw+3,by-bh);c.fill();c.fillStyle='rgba(255,190,90,'+(.6+.3*Math.sin(t*2+i))+')';c.fillRect(x+bw*.35,by-bh*.6,bw*.3,bh*.25)}
  c.fillStyle='#16121c';c.fillRect(w*.5,h*.42,w*.03,h*.22);c.beginPath();c.moveTo(w*.495,h*.42);c.lineTo(w*.515,h*.34);c.lineTo(w*.535,h*.42);c.fill();
  c.fillStyle='#050408';c.fillRect(-w*.1,h*.86,w*1.2,h*.3);
  // Ilvara
  const ix=w*.2,iy=h*.86,s=h*.0032;c.save();c.translate(ix,iy);c.scale(s,s);c.fillStyle='#050408';c.beginPath();c.moveTo(-28,0);c.quadraticCurveTo(-22,-60,-12,-100);c.quadraticCurveTo(0,-125,12,-100);c.quadraticCurveTo(22,-60,30+Math.sin(t*2)*3,0);c.fill();
  c.beginPath();c.arc(0,-108,11,0,7);c.fill();c.strokeStyle='#050408';c.lineWidth=4;c.beginPath();c.moveTo(14,-80);c.lineTo(40,-60);c.lineTo(42,-40);c.stroke();c.restore();
  lGlow(c,ix+42*s,iy-36*s,h*.12,'rgba(255,200,110,.9)',.8+.2*Math.sin(t*6));c.fillStyle='#ffe2a0';c.beginPath();c.arc(ix+42*s,iy-34*s,h*.008,0,7);c.fill();
  if(Math.random()<.3)lPart(Math.random()*w,h*(.5+Math.random()*.35),(Math.random()-.5)*12,(Math.random()-.5)*8,1.4,'#fff0a0',2.5,.7)},
 // 5: sigillen spricker, is och eld
 (c,w,h,t,k)=>{lSky(c,w,h,'#07050c','#120a1a','#0a0610');const gy=h*.45;c.fillStyle='#16101c';
  for(let i=0;i<16;i++){const x=w*(.1+i*.055),bh=h*(.05+((i*5)%4)*.02);c.fillRect(x,gy-bh,w*.04,bh)}c.fillStyle='#0c0810';c.fillRect(-w*.1,gy,w*1.2,h);
  // sprickor
  c.save();c.strokeStyle='rgba(190,110,255,.95)';c.shadowColor='#b060ff';c.shadowBlur=14;c.lineWidth=2.5;const L=Math.min(1,k*1.6);
  const br=(x,y,a,len,d)=>{if(d>4)return;const n=6;let px=x,py=y;c.beginPath();c.moveTo(px,py);for(let j=1;j<=n*L;j++){px+=Math.cos(a+Math.sin(j*3.1+d)*.5)*len/n;py+=Math.sin(a+Math.sin(j*3.1+d)*.5)*len/n;c.lineTo(px,py)}c.stroke();if(L>.4){br(px,py,a-.6,len*.6,d+1);br(px,py,a+.5,len*.55,d+1)}};
  br(w*.5,h*.95,-Math.PI/2,h*.3,0);c.restore();lGlow(c,w*.5,h*.95,h*.4,'rgba(150,60,255,.5)',.6+.3*Math.sin(t*3));
  // is till vänster
  c.fillStyle='rgba(170,220,255,.9)';for(let i=0;i<9;i++){const x=w*(.02+i*.035),hh=h*(.08+((i*3)%4)*.04)*Math.min(1,k*2);c.beginPath();c.moveTo(x,h);c.lineTo(x+w*.015,h-hh);c.lineTo(x+w*.03,h);c.fill()}lGlow(c,w*.12,h*.9,h*.35,'rgba(120,200,255,.5)');
  if(Math.random()<.5)lPart(Math.random()*w*.35,-5,10+Math.random()*10,30+Math.random()*20,1.5,'#e8f6ff',4,.9);
  // eld till höger
  lGlow(c,w*.88,h*.95,h*.4,'rgba(255,90,30,.7)',.7+.3*Math.sin(t*7));for(let i=0;i<3;i++)lPart(w*(.72+Math.random()*.3),h,(Math.random()-.5)*20,-60-Math.random()*60,1.5+Math.random()*2,Math.random()<.5?'#ffb040':'#ff5020',2,.9)},
 // 6: de fyra väktarna
 (c,w,h,t)=>{lSky(c,w,h,'#050306','#0e070c','#140810');const G=[['Gravvaktaren','#9ad08a'],['Frostdrottningen','#9fdcff'],['Själaslukaren','#c48aff'],['Ärkedemonen','#ff5a3a']];
  c.fillStyle='#0a060a';c.fillRect(-w*.1,h*.78,w*1.2,h*.4);
  G.forEach(([n,col],i)=>{const on=t-1-i*1.5;if(on<0)return;const x=w*(.17+i*.22),y=h*.74,a=Math.min(1,on/.6),fl=.8+.2*Math.sin(t*9+i*2);
   lGlow(c,x,y-h*.2,h*.33,col,.45*a*fl);
   // väktarens siluett
   const s=h*.0034*(i===3?1.25:1);c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=a;c.fillStyle='#030203';c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(-46,-70,-26,-110);c.lineTo(-40,-130);c.lineTo(-14,-122);c.quadraticCurveTo(0,-140,14,-122);c.lineTo(40,-130);c.lineTo(26,-110);c.quadraticCurveTo(46,-70,40,0);c.fill();
   if(i===3){c.beginPath();c.moveTo(-14,-128);c.quadraticCurveTo(-34,-160,-20,-176);c.quadraticCurveTo(-24,-150,-6,-130);c.fill();c.beginPath();c.moveTo(14,-128);c.quadraticCurveTo(34,-160,20,-176);c.quadraticCurveTo(24,-150,6,-130);c.fill()}
   c.fillStyle=col;c.shadowColor=col;c.shadowBlur=10;c.fillRect(-10,-118,6,3);c.fillRect(4,-118,6,3);c.restore();c.globalAlpha=1;
   // facklan
   c.fillStyle='#2a1a10';c.fillRect(x-w*.09,h*.6,4,h*.18);c.fillRect(x+w*.09-4,h*.6,4,h*.18);[x-w*.09+2,x+w*.09-2].forEach(fx=>{lGlow(c,fx,h*.59,h*.06,col,a*fl);if(Math.random()<.3*a)lPart(fx,h*.59,(Math.random()-.5)*6,-25,1.3,col,1,.8)});
   c.globalAlpha=a;c.font='800 '+Math.max(10,Math.min(16,w/60))+'px Cinzel,serif';c.textAlign='center';c.fillStyle=col;c.fillText(n,x,h*.2);c.globalAlpha=1})},
 // 7: hjälten i gryningen + titel
 (c,w,h,t)=>{lSky(c,w,h,'#1a1a3a','#c0605a','#ffb070');lGlow(c,w*.62,h*.7,Math.max(w,h)*.6,'rgba(255,200,120,.8)');
  c.save();c.globalAlpha=.18;c.fillStyle='#fff1c8';for(let i=0;i<9;i++){c.save();c.translate(w*.62,h*.72);c.rotate(-Math.PI/2+(i-4)*.17+Math.sin(t*.3)*.02);c.fillRect(-w*.01,0,w*.02,-Math.max(w,h));c.restore()}c.restore();
  c.fillStyle='#2a1a2a';c.beginPath();c.moveTo(-w*.1,h*.78);for(let x=-w*.1;x<=w*1.1;x+=w/16)c.lineTo(x,h*(.72-Math.abs(Math.sin(x*.006+1))*.08));c.lineTo(w*1.1,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();
  c.fillStyle='#08050a';c.beginPath();c.moveTo(-w*.1,h*.8);c.lineTo(w*.22,h*.8);c.quadraticCurveTo(w*.28,h*.82,w*.26,h*1.2);c.lineTo(-w*.1,h*1.2);c.fill();
  // hjälten
  const hx=w*.13,hy=h*.8,s=h*.0031;c.save();c.translate(hx,hy);c.scale(s,s);c.fillStyle='#08050a';
  c.beginPath();c.moveTo(-6,-92);c.quadraticCurveTo(-40-Math.sin(t*3)*8,-60,-60-Math.sin(t*2.4)*10,-14);c.lineTo(-20,-30);c.closePath();c.fill();
  c.fillRect(-12,-40,9,40);c.fillRect(3,-40,9,40);c.beginPath();c.moveTo(-16,-40);c.lineTo(-14,-90);c.lineTo(14,-90);c.lineTo(16,-40);c.fill();
  c.beginPath();c.ellipse(-18,-88,10,7,0,0,7);c.ellipse(18,-88,10,7,0,0,7);c.fill();c.beginPath();c.arc(0,-102,10,0,7);c.fill();
  c.lineWidth=6;c.strokeStyle='#08050a';c.beginPath();c.moveTo(16,-84);c.lineTo(30,-60);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(30,-60);c.lineTo(40,-140);c.stroke();
  c.strokeStyle='rgba(255,235,190,.8)';c.lineWidth=1.5;c.beginPath();c.moveTo(31,-70);c.lineTo(40,-140);c.stroke();c.restore();
  if(Math.random()<.3)lPart(Math.random()*w,h*.6+Math.random()*h*.2,30+Math.random()*30,-5,1.2,'#ffe0b0',3,.6);
  // titel
  const ta=Math.max(0,Math.min(1,(t-4.8)/1.4));if(ta>0){const fs=Math.max(30,Math.min(78,w/10));c.globalAlpha=ta;c.font='800 '+fs+'px Cinzel,serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=18;c.fillStyle='#f6dca0';c.fillText('MÖRKERVALV',w*.56,h*.32);c.shadowBlur=0;
   c.font='600 '+Math.max(12,fs*.24)+'px Cinzel,serif';c.fillStyle='#fff1d8';c.globalAlpha=Math.max(0,Math.min(1,(t-6.2)/1.2));c.fillText('Din saga börjar nu',w*.56,h*.32+fs*.75);c.globalAlpha=1}}];
// nya hjältar ser filmen en gång
{const _b=begin;begin=function(h){const r=_b.apply(this,arguments);try{if(h&&h.lvl===1&&!h.xp&&!h.kills&&!localStorage.getItem('mvLore:'+h.id))setTimeout(loreShow,400)}catch(e){}return r}}
// knapp i menyn
{const _m=PANELS.meny;PANELS.meny=function(T2){_m.apply(this,arguments);const b=el('button',{type:'button',className:'btn',textContent:'Se loren',style:'min-height:56px;width:100%;margin-top:8px'});b.onclick=()=>{closePnl();loreShow()};pnlB.append(b)}}

requestAnimationFrame(frame);

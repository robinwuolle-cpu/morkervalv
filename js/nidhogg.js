/* Mörkervalv · nidhogg.js — Nidhögg-rework, PvE-arena, topplistor, viskningar, interaktionsknapp
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
const NA={sq:0,pfly:0,plun:0,pdz:0,pdy:0,deadT:0,deadTm:0,pdead:1,hadAdd:0,acs:0,on:0,smk:0};
window.NA=NA;
{const _o=drOut;drOut=function(){const o=_o();o.dz=DR.daze>0?1:0;o.dy=DR.dying?1:0;return o}}
{const _i=drIn;drIn=function(s){const r=_i(s);if(r&&s){r.dz=s.dz?1:0;r.dy=s.dy?1:0}return r}}
{const _s=drSched;drSched=function(ps,dt){if(DR.daze>0||DR.dying)return;return _s(ps,dt)}}
function drBotSwap(b){if(!DR.lead||(b.drSt||0)<4)return;const o=BOTS.find(x=>x!==b&&x.role==='tank'&&!x.dead);if(!o||DR.tau===o.id&&DR.tauT>Date.now())return;DR.tau=o.id;DR.tauT=Date.now()+15000;o.drSt=0;pop(o.x,o.y-80,'Hån!','#ffcf3a');msg(o.n+' tar över Nidhögg (tankbyte)')}
{const _l=drLead;drLead=function(dt,ps){
 if(!DR.ph||DR.dd){DR.dying=0;DR.daze=0;DR.dwT=.03+Math.random()*.04;DR.acl={}}
 if(DR.dying){const t=(Date.now()-DR.dying)/1000,C=Z.drC;DR.hp=Math.max(1,DR.hp);DR.mo='';
  for(const e of DR.ev)e.t=Math.round((e.t-dt)*100)/100;DR.ev=DR.ev.filter(e=>e.t>-(e.d||0)-.4);
  if(t<2.6){DR.fly=1;const tx=C.x+Math.sin(t*7)*60,ty=C.y+Math.cos(t*5)*30;DR.x+=(tx-DR.x)*Math.min(1,dt*1.8);DR.y+=(ty-DR.y)*Math.min(1,dt*1.8);DR.f=Math.atan2(C.y-DR.y,C.x-DR.x)+Math.sin(t*9)*.4;return}
  if(!DR.crash){DR.crash=1;DR.fly=0;DR.x=C.x;DR.y=C.y;drEv('crash',{x:Math.round(C.x),y:Math.round(C.y),t:1.4,r:230});return}
  if(t<4.2)return;
  DR.dying=0;DR.crash=0;DR.hp=0;return _l(dt,ps)}
 if(DR.daze>0){DR.daze-=dt;const x=DR.x,y=DR.y,f=DR.f;_l(dt,ps);if(!DR.dd){DR.x=x;DR.y=y;DR.f=f}return}
 if(DR.ph===5&&!DR.fly&&!DR.dd&&DR.hp/DR.mhp<=(DR.dwT||.05)){DR.dying=Date.now();DR.crash=0;DR.ev=[];DR.hp=Math.max(1,DR.hp);return}
 const wf=DR.fly;if(!wf)DR.acl=DR.acl||{};
 _l(dt,ps);
 if(!wf&&DR.fly)DR.acl={};
 if(wf&&!DR.fly&&DR.ph&&!DR.dd){let ok=!mobs.some(m=>m.drAdd&&!m.dead)||P.dead>0;
  for(const p of ps)if(p.id!==myLab&&!String(p.id).startsWith('bot:')&&!p.dead&&!(DR.acl||{})[p.id])ok=false;
  if(ok){DR.daze=8;DR.cd={}}DR.acl={}}
 if(DR.lead&&drStack>=4&&myRole()==='tank'&&DR.tg===myLab){const o=BOTS.find(x=>x.role==='tank'&&!x.dead);if(o&&!(DR.tau===o.id&&DR.tauT>Date.now())){DR.tau=o.id;DR.tauT=Date.now()+15000;o.drSt=0;pop(o.x,o.y-80,'Hån!','#ffcf3a');msg(o.n+' tar över Nidhögg – låt dina stackar rinna av')}}}}
{const _h=drHit;drHit=function(d){const s=drState();if(s&&s.dz)d*=1.25;return _h(d)}}
{const _f=drFire;drFire=function(e){if(e.k!=='crash')return _f(e);
 const d=Math.hypot(P.x-e.x,P.y-e.y);addShake(14,e.x,e.y);
 fxAdd({k:'boom',x:e.x,y:e.y,r:e.r,t:.7,m:.7});fxAdd({k:'shock',x:e.x,y:e.y,r:e.r*1.5,c:'#ff8a2e',t:.8,m:.8});fxAdd({k:'shock',x:e.x,y:e.y,r:e.r*1.1,c:'#ffd27a',t:.6,m:.6});
 for(let i=0;i<40;i++){const a=Math.random()*6.28,v=80+Math.random()*260;gP({x:e.x+Math.cos(a)*20,y:e.y+Math.sin(a)*12,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-120,g:260,t:1+Math.random()*.8,c:Math.random()<.5?'#ffcf6a':'#ff5a1e',s:3+Math.random()*3,glow:1})}
 if(P.dead<=0&&d<e.r){gvHurt(300+Math.random()*100);pop(P.x,P.y-80,'Nedslag!','#ff6a2a')}}}
{const _fl=drFloor;drFloor=function(){_fl();if(!Z||Z.z!=='drake')return;const now=performance.now(),tm=now/1000;
 for(const e of DEV.values()){if(e.k!=='crash'||now>=e.at)continue;const p=1-Math.max(0,(e.at-now)/1000)/1.4;g.save();
  g.fillStyle='rgba(255,40,20,'+(.1+.22*p)+')';g.strokeStyle='rgba(255,'+(80+60*Math.sin(tm*14))+',40,.95)';g.lineWidth=4;g.beginPath();g.ellipse(e.x,e.y,e.r,e.r*.6,0,0,7);g.fill();g.stroke();
  g.fillStyle='rgba(255,120,40,.3)';g.beginPath();g.ellipse(e.x,e.y,e.r*p,e.r*.6*p,0,0,7);g.fill();g.restore()}}}
{const _u=drUpdate;drUpdate=function(dt,now){const s0=drState();if(s0&&s0.dz)drMeleeCd=Math.max(drMeleeCd,.4);
 if(room&&room.on&&!NA.on){NA.on=1;try{room.on('drac',m=>{if(DR.lead&&m&&m.data&&m.data.id&&riOk(m.data.ri))(DR.acl=DR.acl||{})[String(m.data.id).slice(0,60)]=1},()=>{})}catch(e){}}
 _u(dt,now);if(!Z||Z.z!=='drake')return;const s=drState();if(!s)return;const pn=performance.now();
 NA.sq=Math.max(0,NA.sq-dt*2.2);
 // döden: lik som tonar bort
 if(DM.dead&&!NA.pdead&&s.dd){NA.deadT=pn;NA.deadTm=pn/1000;NA.dx=DM.x;NA.dy=DM.y;NA.df=DM.f}NA.pdead=DM.dead;
 if(s.dd)return;
 // lyft och landning
 if(!NA.pfly&&s.fl&&!s.dy){NA.sq=.9;addShake(6,DM.x,DM.y);fxAdd({k:'shock',x:DM.x,y:DM.y,r:190,c:'#b89a70',t:.6,m:.6});for(let i=0;i<22;i++){const a=Math.random()*6.28;gP({x:DM.x+Math.cos(a)*40,y:DM.y+Math.sin(a)*20,vx:Math.cos(a)*180,vy:Math.sin(a)*70-20,t:.8,c:'rgba(180,160,130,.8)',s:5})}msg('Nidhögg slår med vingarna och lyfter!')}
 if(NA.pfly&&!s.fl&&!s.dy){NA.land=pn+900}
 if(NA.land&&pn>=NA.land){NA.land=0;NA.sq=1.2;addShake(10,DM.x,DM.y);fxAdd({k:'shock',x:DM.x,y:DM.y,r:240,c:'#b89a70',t:.7,m:.7});for(let i=0;i<30;i++){const a=Math.random()*6.28;gP({x:DM.x+Math.cos(a)*50,y:DM.y+Math.sin(a)*25,vx:Math.cos(a)*220,vy:Math.sin(a)*90-30,t:.9,c:'rgba(180,160,130,.85)',s:6})}pop(DM.x,DM.y-170,'VRÅÅÅL!','#ff8a2e')}
 NA.pfly=s.fl;
 // klor
 if(DM.lunge>.2&&NA.plun<=0){const q=s.tg===myLab?P:peers.get(s.tg);if(q){const a=Math.atan2(q.y-DM.y,q.x-DM.x)+1.2;for(let k=-1;k<=1;k++)gP({k:'slash',x:q.x+Math.cos(a)*k*9,y:q.y-26+Math.sin(a)*k*6,r:a,s:30,t:.45,m:.45,c:'#ff8a2e',glow:1})}addShake(3,DM.x,DM.y)}NA.plun=DM.lunge;
 // eldandning: rök ur näsborrarna
 const br=(s.ev||[]).some(e=>e.k==='cone'&&e.t>0);NA.smk-=dt;
 if(br&&NA.smk<=0){NA.smk=.08;const hx=DM.x+Math.cos(DM.f)*95,hy=DM.y-112+Math.sin(DM.f)*30-drAlt*150;gP({x:hx,y:hy,vx:(Math.random()-.5)*30,vy:-40-Math.random()*30,t:.9,c:'rgba(70,60,60,.55)',s:5+Math.random()*4})}
 else if(!br&&NA.smk<=-4+Math.random()*2){NA.smk=0;const hx=DM.x+Math.cos(DM.f)*95,hy=DM.y-112+Math.sin(DM.f)*30-drAlt*150;for(let i=0;i<4;i++)gP({x:hx,y:hy,vx:(Math.random()-.5)*20,vy:-30,t:1.2,c:'rgba(90,80,80,.4)',s:4})}
 // omtöckning
 if(s.dz&&!NA.pdz){msg('Alla drakungar fällda! Nidhögg landar omtöcknad · +25 % skada i 8 s');pop(DM.x,DM.y-180,'Omtöcknad!','#ffe14a')}NA.pdz=s.dz;
 if(s.dy&&!NA.pdy){msg('Nidhögg skriker och störtar mot mitten – spring ut ur ringen!');addShake(6)}NA.pdy=s.dy;
 // drakungar: rapportera när mina är döda
 if(s.fl){if(mobs.some(m=>m.drAdd&&!m.dead)){NA.hadAdd=1;NA.acs=0}else if(NA.hadAdd&&!NA.acs){NA.acs=1;if(DR.lead)(DR.acl=DR.acl||{})[myLab]=1;else if(room)try{room.emit('drac',{id:myLab}).catch(()=>{})}catch(e){}}}else{NA.hadAdd=0;NA.acs=0}
 // botar: bryt loss förstenad spelare
 if(P.db.stun&&P.db.stun.dr&&BOTS.some(b=>!b.dead&&Math.hypot(b.x-P.x,b.y-P.y)<75))drFree+=dt;
 for(const b of BOTS){if(b.drSt){b.drStT=(b.drStT||0)-dt;if(b.drStT<=0)b.drSt=0}}}}
{const _d=drawNid;drawNid=function(x,y,f,tm,o){o=o||{};const s=Z&&Z.z==='drake'?drState():null,alt=o.alt||0;
 g.save();if(NA.sq>0){const q=Math.sin(Math.min(1,NA.sq)*Math.PI*.5)*Math.min(1,NA.sq);g.translate(x,y);g.scale(1+q*.1,1-q*.16);g.translate(-x,-y)}
 if(o.corpse){g.globalAlpha*=o.corpse}
 try{_d(x,y,f,tm,o)}finally{g.restore()}
 if(o.corpse)return;
 try{const hx=x+Math.cos(f)*75,hy=y-115+Math.sin(f)*34-alt*150,cx=x+Math.cos(f)*25,cy=y-58+Math.sin(f)*11-alt*150;
  if(o.br){const k=.6+.4*Math.sin(tm*18);g.save();g.globalCompositeOperation='lighter';for(const [px,py,r] of [[cx,cy,46],[(cx+hx)/2,(cy+hy)/2,34],[hx,hy,28]]){const gr=g.createRadialGradient(px,py,2,px,py,r);gr.addColorStop(0,'rgba(255,190,70,'+(.45*k)+')');gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,r,0,7);g.fill()}g.restore()}
  if(s&&s.dz){g.save();for(let i=0;i<4;i++){const a=tm*3+i*1.57,sx=hx+Math.cos(a)*34,sy=hy-30+Math.sin(a)*10;g.fillStyle=i%2?'#ffe14a':'#fff3a0';g.beginPath();for(let j=0;j<10;j++){const r=j%2?3:8,aa=j*Math.PI/5+tm*4;g.lineTo(sx+Math.cos(aa)*r,sy+Math.sin(aa)*r)}g.closePath();g.fill()}g.restore()}
 }catch(e){}}}
{const _e=drEnts;drEnts=function(ents,tm){_e(ents,tm);if(Z.z!=='drake'||!DM.dead||!NA.deadT)return;const el=(performance.now()-NA.deadT)/1000;if(el>8)return;
 const a=el<2.5?1:Math.max(0,1-(el-2.5)/5.5);
 ents.push({y:NA.dy,d:()=>{g.save();g.translate(NA.dx,NA.dy);g.rotate(.12);g.scale(1,.86);g.translate(-NA.dx,-NA.dy);drawNid(NA.dx+3,NA.dy,NA.df,NA.deadTm,{alt:0,mv:0,hit:0,corpse:a});g.restore()}});
 if(el>1.5&&Math.random()<.6)gP({x:NA.dx+(Math.random()-.5)*180,y:NA.dy-Math.random()*60,vx:(Math.random()-.5)*20,vy:-40-Math.random()*50,t:1.4,c:Math.random()<.6?'#ff7a2a':'rgba(80,70,70,.6)',s:2+Math.random()*3,glow:1})}}
{const _b=botEnemy;botEnemy=function(){if(Z&&Z.z==='drake'){const s=drState();if(s&&s.fl){let best=null,bd=900;for(const m of mobs){if(!m.drAdd||m.dead)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m}}if(best)return best}}return _b()}}
{const _hz=botHazardSnapshot;botHazardSnapshot=function(now){const a=_hz(now);if(Z.z!=='drake')return a;
 for(const o of DEV.values()){const end=o.at+(o.d||0)*1000;
  if(o.k==='crash'&&!o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+25});
  if(o.k==='cone'&&!o.done)for(const da of [-.33,0,.33])a.push({k:'line',x:o.x,y:o.y,a:o.a+da,len:o.r+20,w:60});
  if((o.k==='flame'||o.k==='slime')&&now<end&&o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+8});
  if(o.k==='flame'&&!o.done)a.push({k:'circle',round:1,x:o.x,y:o.y,r:o.r+8});
  if(o.k==='penta'&&now<end){const pts=drStar(o);for(let j=0;j<5;j++){const A=pts[j],B=pts[j+1];a.push({k:'line',x:A[0],y:A[1],a:Math.atan2(B[1]-A[1],B[0]-A[0]),len:Math.hypot(B[0]-A[0],B[1]-A[1]),w:34})}}}
 return a}}
{const _bt=botTick;botTick=function(dt){const r=_bt.apply(this,arguments);try{if(Z.z==='drake'&&P.db.stun&&P.db.stun.dr){let best=null,bd=1e9;for(const b of BOTS){if(b.dead||b.role==='tank')continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}if(best&&bd>50)botMove(best,P.x+35,P.y+10,260,dt)}}catch(e){}return r}}

/* ---------- v329 Raidessens + uppgradera platsen direkt från föremålet (B/C) ---------- */
MATN.essens='Raidessens';
function essGain(key,base,mul,name){const wk=weekNo(),c=hero.cnt||(hero.cnt={});if(!c.ess||c.ess.wk!==wk)c.ess={wk,got:{}};
 if(c.ess.got[key]){setTimeout(()=>msg('Raidessens från '+name+' är redan hämtad denna vecka'),1800);return}
 c.ess.got[key]=1;const n=Math.round(base*mul);gainMat('essens',n);setTimeout(()=>{pop(P.x,P.y-120,'+'+n+' Raidessens','#c08cff');msg('+'+n+' Raidessens · uppgradera dina platser (tryck på ett föremål du har på dig)')},1800);dirty=1}
{const _r=raReward;raReward=function(k){const r=_r.apply(this,arguments);try{const i=k.i|0,rb=RB[i];essGain('r'+i,i===3?20:10,1+.5*(k.df|0),rb?rb.n:'bossen')}catch(e){}return r}}
{const _r=drReward;drReward=function(){const r=_r.apply(this,arguments);try{if(Z.z==='drake')essGain('nid',25,1+.5*(hrDf()|0),'Nidhögg')}catch(e){}return r}}
{const _f=itemDetail;itemDetail=function(it,buttons){try{if(hero&&it&&VO_SLOTS.includes(it.s)&&hero.eq&&hero.eq[it.s]===it){const up=hero.vu||(hero.vu={}),k=it.s,u=up[k]|0,mx=u>=VO_MAX,c=voCost(u),have=hero.mat.essens|0;
  const box=el('div',{className:'vupBox',style:'margin-top:8px;padding:8px;border:1px solid #7a4cc0;border-radius:8px;background:rgba(120,70,200,.12)'});
  box.append(el('div',{style:'font-weight:800;color:#c08cff'},'Platsnivå '+u+' / '+VO_MAX+' · +'+(u*VO_STEP*100).toFixed(2).replace('.',',')+' %'));
  if(mx)box.append(el('div',{className:'small'},'Max nivå ✔'));
  else{box.append(el('div',{className:'small'},'Nästa nivå: +'+((u+1)*VO_STEP*100).toFixed(2).replace('.',',')+' % · kostar '+c+' Raidessens (du har '+have+')'));
   box.append(Bt('⬆ Uppgradera',()=>{if((hero.mat.essens|0)<c){msg('Du behöver '+c+' Raidessens · fås från raidbossar');return}hero.mat.essens-=c;up[k]=u+1;recalc();try{snd('lvl')}catch(e){}fxAdd({k:'ring',x:P.x,y:P.y,r:70,c:'#c08cff',t:.5,m:.5});pop(P.x,P.y-90,(voN[k]||k)+' nivå '+(u+1),'#c08cff');dirty=1;try{save&&save()}catch(e){}renderPnl()},'gold',have<c))}
  buttons=(buttons||[]).concat([box])}}catch(e){}return _f.call(this,it,buttons)}}

/* ---------- Siktad normalattack (ersätter v331:s "casters utan sikte"): ranged
   normalattack siktas fritt som cone-spells — dra från attackknappen (touch),
   håll J + mus (tangentbord, Esc avbryter) eller håll A + höger spak
   (handkontroll, B avbryter); släpp skjuter exakt dit du siktar och kan missa.
   atkAimOk/atkAimFire i js/3-strid.js gäller igen; attack(tg) snappar aldrig
   till närmaste fiende. Håll/tryck utan sikte (atkHeld, höger musknapp,
   canvas-tryck) går fortfarande gamla vägen via aim(). ---------- */

/* Kategorierna styr både menyinnehåll och hjälteanimation. */
let selectedMenuGesture=null,menuGestureSequence=0;
function selectMenuGesture(label){
 const gesture=MENU_GESTURES[label];
 if(!gesture)return;
 selectedMenuGesture={id:gesture.id,sequence:++menuGestureSequence,at:performance.now()};
}
{
 const style=document.createElement('style');
 style.textContent=`
 @media (prefers-reduced-motion:no-preference){
  #pnlB:has(>.menuCategories) .mt i{transition:transform 140ms ease-out}
  #pnlB:has(>.menuCategories) .mt:is(:hover,:focus-visible) i{transform:translateY(-2px)}
  #pnlB:has(>.menuCategories) .mt:active i{transform:scale(.91)}
 }
  #pnlB:has(>.menuCategories){padding-top:0}
  #pnlB>.menuCategories{
   display:grid;grid-template-columns:repeat(auto-fit,minmax(93px,1fr));gap:4px;
   position:sticky;top:0;z-index:2;padding:6px 0;background:var(--panel);
  }
  .menuCategories button{
   min-height:44px;padding:3px 5px;border:1px solid var(--line);border-radius:8px;
   background:#211711;color:var(--ink);font:700 13px/1.1 'Alegreya Sans',sans-serif;
  }
  .menuCategories button[aria-pressed="true"]{border-color:var(--gold);color:var(--gold);background:#352517}
  .menuCategories~.mg,.menuCategories~.mtg:not(.menuActive){display:none}
  .menuCategories~.mtg.menuActive{margin-top:5px}
 `;
 document.head.append(style);
 const renderMenu=PANELS.meny;
 PANELS.meny=function(title){
  renderMenu(title);
  const groups=[...pnlB.querySelectorAll(':scope > .mg')].map(heading=>({
   label:heading.textContent,grid:heading.nextElementSibling,
  })).filter(group=>group.grid?.classList.contains('mtg'));
  if(!groups.length)return;
  const labels={'Mest använt':'Genvägar','Yrken och belöningar':'Yrken'};
  const select=(index,replay=true)=>{
   groups.forEach(({grid},i)=>{
    grid.classList.toggle('menuActive',i===index);
    buttons[i].setAttribute('aria-pressed',String(i===index));
   });
   pnlB.scrollTop=0;
   if(replay)selectMenuGesture(groups[index].label);
   if(replay&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    groups[index].grid.animate([{opacity:.55,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
     {duration:230,easing:'ease-out'});
   }
  };
  const buttons=groups.map(({label},index)=>el('button',{
   type:'button',textContent:labels[label]||label,on:()=>select(index),
  }));
  const categories=el('nav',{className:'menuCategories',ariaLabel:'Menykategorier'},...buttons);
  pnlB.prepend(categories);
  const previous=groups.findIndex(({label})=>MENU_GESTURES[label]?.id===selectedMenuGesture?.id);
  select(Math.max(previous,0),previous<0);
 };
}

/* Stående touchläge använder samma chattlogg och skrivfält som spelet. */
{
 const portrait=matchMedia('(orientation:portrait)');
 const touch=matchMedia('(pointer:coarse), (any-pointer:coarse)');
 const isPortrait=()=>{
  // Tangentbordet kan göra visningsytan bredare än hög trots att telefonen står upp.
  if(typeof window.orientation==='number')return window.orientation%180===0;
  const type=window.screen.orientation?.type;
  return type?type.startsWith('portrait'):portrait.matches;
 };
 const windowChat=document.querySelector('.chw');
 const feed=$('#clog');
 const channel=$('#chSel');
 const channelButton=el('button',{type:'button',className:'btn',ariaLabel:'Byt chattkanal',ariaExpanded:'false',ariaControls:'portraitChannels'});
 const channelList=el('div',{id:'portraitChannels',hidden:true,ariaLabel:'Chattkanaler'});
 const updateChannel=()=>{channelButton.textContent=(channel.selectedOptions[0]?.textContent||'Kanal')+' ▾'};
 const toggleChannels=open=>{
  channelList.hidden=!open;
  channelButton.setAttribute('aria-expanded',String(open));
 };
 channelButton.onclick=()=>toggleChannels(channelList.hidden);
 channel.addEventListener('change',updateChannel);
 for(const option of channel.options){
  channelList.append(el('button',{type:'button',className:'btn',textContent:option.textContent,on:()=>{
   channel.value=option.value;
   channel.dispatchEvent(new Event('change'));
   toggleChannels(false);
  }}));
 }
 const header=el('header',null,el('h2',{textContent:'Chatt'}),channelButton);
 const feedHome=document.createComment('chattlogg');
 const formHome=document.createComment('chattformulär');
 feed.before(feedHome);
 chatF.before(formHome);
 const view=el('section',{id:'portraitChat',ariaLabel:'Chatt',hidden:true},header,channelList);
 document.body.append(view);
 const mapPanelOpen=()=>pnlK==='map'&&!pnl.hidden;
 const bagPanelOpen=()=>pnlK==='inv'&&invTab==='eq'&&!pnl.hidden;
 const baseLook=lkFull,decodeLook=fixLook;
 lkFull=function(){
  const look=baseLook.apply(this,arguments);
  if(document.hidden)look.away=1;
  else if(!view.hidden){look.phone=document.activeElement===chatIn?2:1;
   if(document.activeElement===chatIn){look.typing=1;
    if(typeof chatCh!=='undefined'&&chatCh==='w'&&typeof whisperTo!=='undefined'&&whisperTo)look.typingTo=String(whisperTo)}}
  else{
   if(document.activeElement===chatIn&&!chatF.hidden){look.typing=1;
    if(typeof chatCh!=='undefined'&&chatCh==='w'&&typeof whisperTo!=='undefined'&&whisperTo)look.typingTo=String(whisperTo)}
   if(mapPanelOpen())look.map=1;
   else if(bagPanelOpen())look.bag=1;
   else if(pnlK==='meny'&&!pnl.hidden&&selectedMenuGesture){
    look.menuAct=[selectedMenuGesture.id,selectedMenuGesture.sequence];
   }
  }
  return look;
 };
 fixLook=function(data){
  const look=decodeLook.apply(this,arguments);
  if(data?.away===1)look.away=1;
  if(data?.phone===1||data?.phone===2)look.phone=data.phone;
  if(data?.map===1)look.map=1;
  if(data?.typing===1)look.typing=1;
  if(typeof data?.typingTo==='string')look.typingTo=data.typingTo;
  if(data?.bag===1)look.bag=1;
  const gesture=data?.menuAct;
  if(Array.isArray(gesture)&&gesture.length===2&&Number.isInteger(gesture[0])&&gesture[0]>=1&&
     gesture[0]<=menuGestureIcons.length&&Number.isSafeInteger(gesture[1])&&gesture[1]>0)look.menuAct=gesture;
  return look;
 };
 const publishPose=()=>{
  if(!hero||!Z)return;
  LKF=lkFull();
  if(!room)return;
  presT=-Infinity;
  pushPresence(performance.now());
 };
 const posePreview=el('canvas',{width:144,height:104,hidden:true,'aria-hidden':'true',
  style:'width:86px;height:62px;margin-left:auto;pointer-events:none'});
 $('#pnlX').before(posePreview);
 const poseCtx=posePreview.getContext('2d');
 const panelPose=()=>mapPanelOpen()?'map':bagPanelOpen()?'bag':pnlK==='meny'&&!pnl.hidden?'menu':null;
 let previewKind=null,previewStarted=0,previewFrame=0;
 function renderPosePreview(now){
  previewFrame=0;
  if(!hero||!previewKind)return;
  const age=(now-previewStarted)/1000,tm=now/1000,look={...LK,ap:hero.app},previous=g;
  g=poseCtx;
  poseCtx.clearRect(0,0,posePreview.width,posePreview.height);
  try{
   if(previewKind==='map')drawMapHero(71,99,hero.cls,hero.race,look,.42,0,tm,age);
   else if(previewKind==='bag')drawBagHero(63,99,hero.cls,hero.race,look,tm,age,null);
   else if(selectedMenuGesture){
    const gestureAge=(now-selectedMenuGesture.at)/1000;
    drawMenuHero(63,99,hero.cls,hero.race,look,tm,selectedMenuGesture.id,gestureAge);
   }
  }finally{g=previous}
  if(previewKind!=='map'||age<1)previewFrame=requestAnimationFrame(renderPosePreview);
 }
 function syncPosePanel(){
  const kind=hero?panelPose():null;
  if(kind===previewKind)return;
  if(previewKind==='menu')selectedMenuGesture=null;
  previewKind=kind;
  posePreview.hidden=!kind;
  cancelAnimationFrame(previewFrame);
  previewFrame=0;
  if(kind){
   previewStarted=performance.now();
   previewFrame=requestAnimationFrame(renderPosePreview);
  }
  publishPose();
 }
 const renderPanel=renderPnl,closePanel=closePnl;
 renderPnl=function(){
  const result=renderPanel.apply(this,arguments);
  syncPosePanel();
  return result;
 };
 closePnl=function(){
  const result=closePanel.apply(this,arguments);
  syncPosePanel();
  return result;
 };
 const renderHero=drawHero,phoneStarted=new WeakMap(),mapStarted=new WeakMap(),bags=new WeakMap(),menuGestures=new WeakMap();
 drawHero=function(x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref){
  const bagOpen=ref&&look?.bag&&!look.away&&!look.phone&&!dead;
  let bag=ref&&bags.get(ref);
  if(bagOpen&&(!bag||bag.closedAt!=null)){
   bag={openedAt:tm};bags.set(ref,bag);
  }else if(!bagOpen&&bag&&bag.closedAt==null)bag.closedAt=tm;
  const bagAge=bag?tm-bag.openedAt:0,closing=bag?.closedAt==null?null:tm-bag.closedAt;
  const canSearch=bag&&!look?.away&&!look?.phone&&!look?.map&&!dead&&!look?.fo&&!look?.mo&&!look?.sw&&!look?.cc&&!look?.gx&&look?.rl==null&&!look?.pb&&!look?.sm&&!(sw>0)&&!(spin>0);
  if(canSearch&&(closing==null||closing<BAG_CLOSE_TIME)){
   drawBagHero(x,y,cls,race,look,tm,bagAge,closing);
   if(look.typing)drawTypingDots(x,y,look,tm);
   return;
  }
  if(bag&&closing!=null)bags.delete(ref);
  const reading=ref&&look?.map&&!look.away&&!look.phone&&!dead;
  if(reading){
   if(!mapStarted.has(ref))mapStarted.set(ref,ref===P?previewStarted/1000:tm);
   if(!look.fo&&!look.mo&&!look.sw&&!look.cc&&!look.gx&&look.rl==null&&!look.pb&&!look.sm&&!(sw>0)&&!(spin>0)){
    drawMapHero(x,y,cls,race,look,f,hurt,tm,tm-mapStarted.get(ref));
    if(look.typing)drawTypingDots(x,y,look,tm);
    return;
   }
  }else if(ref)mapStarted.delete(ref);
  const menuAct=ref&&look?.menuAct;
  if(menuAct){
   let gesture=menuGestures.get(ref);
   if(!gesture||gesture.sequence!==menuAct[1]){
    gesture={sequence:menuAct[1],startedAt:ref===P&&selectedMenuGesture?selectedMenuGesture.at/1000:tm};
    menuGestures.set(ref,gesture);
   }
   const age=tm-gesture.startedAt;
   if(age>=0&&age<MENU_GESTURE_TIME&&!dead&&!look.mo&&!look.sw&&!look.fo&&!look.cc&&!look.gx&&
      look.rl==null&&!look.pb&&!look.sm&&!(sw>0)&&!(spin>0)){
    drawMenuHero(x,y,cls,race,look,tm,menuAct[0],age);
    if(look.typing)drawTypingDots(x,y,look,tm);
    return;
   }
  }else if(ref)menuGestures.delete(ref);
  const active=ref&&look?.phone&&!dead;
  if(active&&!look.fo&&!look.gx&&look.rl==null&&!look.pb&&!look.sw&&!(sw>0)&&!(spin>0)){
   if(!phoneStarted.has(ref))phoneStarted.set(ref,tm);
   const elapsed=Math.max(0,tm-phoneStarted.get(ref));
   const pose={...look,phoneLift:Math.min(1,elapsed/.3)};
   // En lätt sidovinkel gör att både handen och det hängda vapnet syns.
   const facing=Math.cos(f)<0?Math.PI-.42:.42;
   return drawPhonePoseHero(x,y,cls,race,pose,facing,wk,sw,spin,hurt,dead,tm,ref);
  }
  if(ref&&!active)phoneStarted.delete(ref);
  const result=renderHero.apply(this,arguments);
  if(ref&&look?.typing&&!look.away&&!look.phone&&!dead)drawTypingDots(x,y,look,tm);
  // Markören syns även bakifrån och när en annan pose skymmer telefonen.
  if(ref&&look?.phone&&!dead){
   g.save();g.translate(x+20,y-(look.mo?77:63));
   g.fillStyle='#191212';g.strokeStyle='#8cd8ff';g.lineWidth=1;
   g.beginPath();g.roundRect(-8,-9,16,18,4);g.fill();g.stroke();
   g.fillStyle='#8cd8ff';g.fillRect(-3,-5,6,9);
   if(look.phone===2){g.fillStyle='#fff';g.fillRect(-2,Math.sin(tm*10)*2,4,1)}
   g.restore();
  }
  return result;
 };
 const style=el('style');
 style.textContent=`
 #portraitChat[hidden],body.portraitChatOpen #rot{display:none!important}
 #portraitChat{position:fixed;inset:var(--chat-top,0px) 0 auto;z-index:90;height:var(--chat-height,100dvh);display:flex;flex-direction:column;gap:8px;
  padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));
  box-sizing:border-box;background:#140e0d;pointer-events:auto}
 #portraitChat header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none;border-bottom:1px solid var(--line);padding-bottom:4px}
 #portraitChat h2{color:var(--gold);font-size:20px;margin:0}
 #portraitChat:has(#chatIn:focus){padding-bottom:0}
 #portraitChat #clog{flex:1;min-height:0;height:auto;font-size:16px;line-height:1.35;padding:0;overscroll-behavior:contain}
 #portraitChat #clog>div{border:1px solid var(--line);border-radius:11px;background:#231a15;padding:6px 9px;margin:4px 0}
 #portraitChat #chat{position:static;width:100%;margin:0;max-width:none;flex:none}
 #portraitChat #chat>.crow:first-child{display:flex;flex-wrap:nowrap;align-items:stretch;gap:6px;padding:0;border:0;background:none}
 #portraitChat #chSel,#portraitChannels[hidden]{display:none!important}
 #portraitChannels{display:flex;flex-wrap:wrap;gap:4px;flex:none}
 #portraitChat header button,#portraitChannels button{min-height:44px}
 #portraitChat #chatIn{flex:1 1 0;min-width:0;width:auto;min-height:44px;font-size:16px}
 #portraitChat #chat button[type=submit]{order:1;display:grid;place-items:center;flex:0 0 44px;min-height:44px;margin:0;padding:0;font-size:0}
 #portraitChat #chat button[type=submit]::after{content:"↑";font-size:23px}
 #portraitChat #micB{flex:0 0 44px;min-width:44px;padding:0}
 #portraitChat #chClose,#portraitChat #emoRow{display:none!important}
 #tiltHint{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;opacity:.3;z-index:0}
 #tiltHint svg{display:block;margin:0 auto 8px}
 #tiltHint div{font:700 17px Cinzel,serif;color:#c9a86a;letter-spacing:.04em}
 `;
 document.head.append(style);
 /* vrid-mobilen-symbol i chattfönstret (Robin 16:44) */
 const tilt=el('div',{id:'tiltHint',ariaHidden:'true'});
 tilt.innerHTML='<svg width="118" height="118" viewBox="0 0 118 118">'
 +'<path d="M20 34 A46 46 0 0 1 84 22" fill="none" stroke="#c9a86a" stroke-width="3.5" stroke-linecap="round"/>'
 +'<path d="M84 10 L86 26 L71 21 Z" fill="#c9a86a"/>'
 +'<path d="M98 84 A46 46 0 0 1 34 96" fill="none" stroke="#c9a86a" stroke-width="3.5" stroke-linecap="round"/>'
 +'<path d="M34 108 L32 92 L47 97 Z" fill="#c9a86a"/>'
 +'<g transform="rotate(-90 59 59)"><rect x="40" y="24" width="38" height="70" rx="8" fill="#140e0d" stroke="#c9a86a" stroke-width="3"/>'
 +'<rect x="46" y="33" width="26" height="46" rx="3" fill="#c9a86a" opacity=".28"/>'
 +'<circle cx="59" cy="87" r="3" fill="#c9a86a"/></g></svg>'
 +'<div>Du chattar i stående läge</div><div style="font-size:14px;opacity:.85;margin-top:3px">Vrid mobilen för att spela</div>';
 view.append(tilt);
 /* skriver-indikator i stående chatt (Robin 18:04) */
 const typingEl=el('div',{id:'typingHint',ariaHidden:'true'});
 typingEl.innerHTML='<span id="typingName"></span> skriver<span class="tdots"><i>.</i><i>.</i><i>.</i></span>';
 typingEl.style.cssText='display:none;color:#e8a7d8;font-size:15px;padding:6px 9px';
 view.append(typingEl);
 const tstyle=document.createElement('style');
 tstyle.textContent='#typingHint .tdots i{font-style:normal;animation:tdot 1.2s infinite}#typingHint .tdots i:nth-child(2){animation-delay:.2s}#typingHint .tdots i:nth-child(3){animation-delay:.4s}@keyframes tdot{0%,60%,100%{opacity:.2}30%{opacity:1}}';
 document.head.append(tstyle);
 setInterval(()=>{try{
  if(view.hidden){typingEl.style.display='none';return}
  let who=null;
  for(const q of peers.values())if(q.lk&&q.lk.typing&&!q.dummy&&q.lk.typingTo===String(myLab)){who=q;break}
  if(who){typingEl.querySelector('#typingName').textContent=who.n;typingEl.style.display='block';if(feed.lastElementChild!==typingEl){feed.append(typingEl);feed.scrollTop=feed.scrollHeight}}
  else typingEl.style.display='none';
 }catch(e){}},400);
 const fit=()=>{
  const vv=window.visualViewport;
  view.style.setProperty('--chat-height',Math.round(vv?vv.height:innerHeight)+'px');
  view.style.setProperty('--chat-top',Math.round(vv?.offsetTop||0)+'px');
  if(!view.hidden)feed.scrollTop=feed.scrollHeight;
 };
 let wasOpen=false;
 const close=closeChat;
 closeChat=function(){
  if(view.hidden)return close();
  renderChatLog();
 };
 const sync=()=>{
  const active=(touch.matches||navigator.maxTouchPoints>0)&&isPortrait()&&document.body.classList.contains('playing');
  if(active===!view.hidden)return;
  document.body.classList.toggle('portraitChatOpen',active);
  if(active){
   wasOpen=!chatF.hidden;
   view.append(feed,chatF);
   view.hidden=false;
   windowChat.inert=true;
   chatF.hidden=false;
   channel.value=chatCh;
   updateChannel();
   placeChat();
   renderChatLog();
   fit();
  }else{
   chatIn.blur();
   feedHome.after(feed);
   formHome.after(chatF);
   toggleChannels(false);
   windowChat.inert=false;
   view.hidden=true;
   chatF.hidden=!wasOpen;
   placeChat();
   renderChatLog();
  }
  publishPose();
 };
 const publishFocus=()=>queueMicrotask(publishPose);
 chatIn.addEventListener('focus',publishFocus);
 chatIn.addEventListener('blur',publishFocus);
 document.addEventListener('visibilitychange',()=>{
  if(hero&&Z){
   const now=performance.now()/1000;
   if(document.hidden)P.tabJuggle={awayAt:now,z:Z.z,x:P.x,y:P.y};
   else if(P.tabJuggle)P.tabJuggle.backAt=now;
  }
  publishPose();
 });
 portrait.addEventListener('change',sync);
 window.visualViewport?.addEventListener('resize',fit);
 window.visualViewport?.addEventListener('scroll',fit);
 window.screen.orientation?.addEventListener('change',sync);
 addEventListener('orientationchange',()=>requestAnimationFrame(sync));
 addEventListener('resize',()=>{sync();fit()});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 sync();
 // Behåll helskärm där den stöds, men låt användaren vrida till chatten.
 lockLandscape=function(){
  if(!matchMedia('(pointer:coarse)').matches)return;
  try{document.documentElement.requestFullscreen?.({navigationUI:'hide'})?.catch(()=>{});}catch(e){}
 };
}

/* ---------- Steg 3 (klientdelen, Claude): veckolås som är fail-closed, raidbelöning en gång per boss och vecka ----------
   Låset är ett raidlock-dokument som reglerna bara låter skapas (aldrig ändras): set() på ett befintligt
   dokument nekas. Belöningen ges ENDAST när skapandet lyckades. Nätverksfel → belöningen köas och
   hämtas när anslutningen är tillbaka (samma vecka), så ärliga spelare förlorar inget. */
const RLFN={};
function rlLocal(){const c=hero.cnt||(hero.cnt={}),wk=weekNo();if(!c.rlw||c.rlw.wk!==wk)c.rlw={wk,got:{}};return c.rlw}
function rlClaim(key){return new Promise(res=>{if(typeof db==='undefined'||!db||!uid){res('local');return}
 const id='raidlock/'+uid+'_'+hero.id+'_'+weekKey()+(key?'_'+key:'');
 db.doc(id).set({k:key||'morgrim',t:Date.now()}).then(()=>res('ok')).catch(e=>{const c=String(e&&(e.code||e.message)||e||'');res(/permission/i.test(c)?'taken':'err')})})}
function rlGate(key,kind,data,already){const L=rlLocal();if(L.got[key]){if(already)already();return}
 L.got[key]=2; // 2 = pågår (stoppar dubbelanrop medan låset skrivs)
 rlClaim(key).then(r=>{if(r==='ok'||r==='local'){L.got[key]=1;dirty=1;try{RLFN[kind](data)}catch(e){console.error(e)}}
  else if(r==='taken'){L.got[key]=1;dirty=1;if(already)already()}
  else{delete L.got[key];const q=hero.cnt.rlq||(hero.cnt.rlq=[]);if(!q.some(x=>x.key===key))q.push({key,kind,data,wk:L.wk});dirty=1;msg('Kunde inte nå servern – belöningen hämtas automatiskt när anslutningen är tillbaka')}})}
setInterval(()=>{try{if(!hero||!hero.cnt||!hero.cnt.rlq||!hero.cnt.rlq.length)return;const wk=weekNo();hero.cnt.rlq=hero.cnt.rlq.filter(x=>x.wk===wk);for(const x of hero.cnt.rlq.splice(0)){rlGate(x.key,x.kind,x.data)}}catch(e){}},30000);
// raidbossarna (presence-nyckeln k kan roteras av ledaren – låset gör att bara första kill per vecka räknas)
{const _r=raReward;RLFN.ra=k=>_r(k);raReward=function(k){if(!k||!RB[k.i])return;rlGate('rb'+(k.i|0),'ra',{i:k.i|0,n:Math.max(1,Math.min(4,k.n|0)),df:Math.max(0,Math.min(2,k.df|0)),k:k.k},()=>msg(RB[k.i].n+' har fallit · belöningen är redan hämtad den här veckan'))}}
{const _r=raidReward;RLFN.ob=s=>_r(s);raidReward=function(s){const st=(s&&s.st)|0;if(!RB[st])return;rlGate('ob'+st,'ob',{st,df:Math.max(0,Math.min(2,(s&&s.df)|0))},()=>msg(RB[st].n+' har fallit · belöningen är redan hämtad den här veckan'))}}
{const _r=drReward;RLFN.nid=()=>{const z=Z.z;if(z!=='drake'){Z.z='drake';try{_r()}finally{Z.z=z}}else _r()};drReward=function(){if(Z.z!=='drake')return;rlGate('nid','nid',0,()=>msg('Nidhögg har fallit · belöningen är redan hämtad den här veckan'))}}
// Morgrim (Avgrundsporten): samma lås-id som förut (uid_hjälte_vecka) så redan hämtade veckor räknas
RLFN.av=()=>{const wk=weekNo();hero.cnt.rlk=wk;dirty=1;
 const [s,n]=AVLOOT[(Math.random()*AVLOOT.length)|0];let it=null;for(let i=0;i<300;i++){const t=mkItem(62,.97,hero.cls,s);if(!it||t.r>it.r)it=t;if(t.r>=4)break}it.n=n;it.ex='morgrim';try{it.v=value(it)}catch(e){}bagAdd(it);msg('Morgrims byte: '+n+'!');pop(P.x,P.y-90,n,'#ff8a1e');try{snd('lvl')}catch(e){}};
avLoot=function(){const wk=weekNo();hero.cnt=hero.cnt||{};if((hero.cnt.rlk|0)===wk){msg('Du har redan fått Morgrims byte den här veckan');return}
 rlGate('','av',0,()=>{hero.cnt.rlk=wk;msg('Du har redan fått Morgrims byte den här veckan')})};

/* ---------- v368 (Robin 11:18): rasförmågan och förmåga 5 (överst i bågen) borttagna ---------- */
{const st=document.createElement('style');st.textContent='#bA4{display:none!important}';document.head.append(st)}
{const _u=useAb;useAb=function(i,tg){if(i===4)return;return _u.apply(this,arguments)}}
{const _sp=PANELS.spb;PANELS.spb=function(T2){_sp.apply(this,arguments);try{const bar=pnlB.querySelector('.spbar');if(bar&&bar.children[4])bar.children[4].remove();for(const p of pnlB.querySelectorAll('p'))if(/Välj vilka fem/.test(p.textContent))p.textContent=p.textContent.replace('Välj vilka fem','Välj vilka fyra').replace('1–5','1–4')}catch(e){}}}
{const _am=aimMouse;aimMouse=function(i){if(i===4)return;return _am.apply(this,arguments)}}

/* ---------- v377 världskartan (Robin 11:45): visa hela världen på alla skärmar + tillbaka-knapp till zonen ----------
   Canvasen fick tidigare sin storlek via object-fit/max-height:100dvh, som äldre Safari inte klarar för <canvas> –
   kartan blev för stor och kapades. Nu räknas storleken ut i px så hela världen alltid ryms. */
{if(!document.getElementById('mapWorldCss')){const st=document.createElement('style');st.id='mapWorldCss';
 st.textContent='.panel.mapWorld header{margin-bottom:2px}.panel.mapWorld header h2{font-size:17px}'
 +'.panel.mapWorld .x{width:36px;height:36px}.panel.mapWorld .tabs{margin-bottom:4px}'
 +'.panel.mapWorld .tabs button{min-height:34px;font-size:13px}';
 document.head.append(st)}
const _m=PANELS.map;PANELS.map=function(T2){_m.apply(this,arguments);
 try{pnl.classList.toggle('mapWorld',mapTab==='varld')}catch(e){}
 if(mapTab!=='varld')return;try{
 const c=pnlB.querySelector('canvas');if(!c)return;
 const back=Bt('← '+(ZN[Z.z]||'Zonen'),()=>{mapTab='zon';renderPnl()});back.title='Tillbaka till zonen du är i';const tb=pnlB.querySelector('.tabs');if(tb){back.style.marginLeft='auto';tb.append(back)}else c.before(back);
 const hint=c.nextElementSibling;if(hint&&innerHeight<560)hint.remove();
 const fit=()=>{if(!c.isConnected){removeEventListener('resize',fit);return}const W=Math.max(120,pnlB.clientWidth-8),top=c.getBoundingClientRect().top,H=Math.max(120,innerHeight-top-(innerHeight<560?10:34)),k=Math.min(W/c.width,H/c.height);
  c.style.objectFit='';c.style.maxHeight='none';c.style.maxWidth='none';c.style.width=Math.floor(c.width*k)+'px';c.style.height=Math.floor(c.height*k)+'px'};
 requestAnimationFrame(fit);addEventListener('resize',fit)}catch(e){}}}

/* ---------- v383 karta fryser skärmen på iPhone (Robin 14:06): kartans canvasar (värld 1040x780 +
   pergament-cache + zon 640x640) låg kvar i den dolda panelen efter stängning och höll canvasminne;
   Safari kan då rensa spelcanvasens backing store -> frusen bild tills rotation tvingade resize().
   Nu släpps kartcanvasarna vid stängning och spelcanvasen allokeras om, som vid rotation.
   v598: pergament-cachen (WMP) behålls däremot — att nollställa den gjorde att
   varje öppning regenererade pergamentet synkront med frysning/tom karta som följd. */
{const _cp=closePnl;closePnl=function(){const wasMap=pnlK==='map';_cp.apply(this,arguments);
 try{pnl.classList.remove('mapWorld')}catch(e){}
 if(!wasMap)return;
 try{pnlB.replaceChildren()}catch(e){}
 requestAnimationFrame(()=>{try{resize()}catch(e){}try{if(typeof fitHud==='function')fitHud()}catch(e){}})}}

/* ---------- v384 PvE-arena: oändlig stege (Robin 14:13) ----------
   PvP orörd. PvE: en bot i taget, grindar efter 5 s, vinst = nästa nivå i oändlighet.
   Exponentiell skalning: liv x1,22/nivå, skada x1,14/nivå från 0,5x; AI:n blir smartare
   (sm 0 -> 1 vid nivå 4 -> 2/smart vid nivå 7), reaktion/GCD/cooldowns skärps med nivån. */
TOPF.a1='Arena PvP';TOPF.ap='Arena PvE';TOPF.ar='Arenarating · Brandgapet';
function arPveD(lvl){const k=lvl-1;return{h:.5*Math.pow(1.16,k),d:.5*Math.pow(1.16,k),re:Math.min(.95,.15+.09*k),sm:lvl<4?0:lvl<7?1:2,gcd:Math.max(.6,1-.05*k),acd:Math.max(.75,1-.03*k),cdm:Math.max(.5,1-.06*k),mp:1+Math.min(2,.25*k),sp:1+Math.min(.15,.015*k),n:'Nivå '+lvl}}
function arPveCls(){const c=Object.keys(CL).filter(k=>!CL[k].hidden&&ABCL[k]);return c[Math.random()*c.length|0]}
let arRestored=0;
async function arRestoreTop(){if(arRestored||!db||!uid||!hero)return;arRestored=1;
 try{const s2=await db.doc('top/h'+hash(uid+':'+hero.id)).get();if(!s2||!s2.exists)return;
  const v=s2.data()||{},r=arRec();let ch=0;
  if(num(v.ap)>(r.pve||0)){r.pve=num(v.ap)|0;ch=1}
  if(num(v.a1)>0&&(r.w+r.l)===0){r.r=num(v.a1)|0;ch=1}
  if(ch){dirty=1;try{save()}catch(e){}if(pnlK==='ar1')renderPnl()}}catch(e){}}
async function arPveStart(){if(AR.m){msg('Du är redan i en match');return}arLeave(true);await arRestoreTop();
 const lvl=Math.max(1,arRec().pve||1);
 arStart({mid:'pve'+Date.now().toString(36),opp:'bot',n:'Arenan · PvE',side:0,bot:{pve:lvl,cls:arPveCls()}});
 if(AR.m){AR.m.pve=lvl;AR.m.open=performance.now()+5000}
 msg('PvE-arena · Nivå '+lvl+' · Vinn för att gå upp i nivå — det tar aldrig slut')}
let arPveBox=null;
function arPveCloseBox(){if(arPveBox){arPveBox.remove();arPveBox=null}}
function arPveShowBox(title,text,btns){arPveCloseBox();
 
 arPveBox=el('div',{id:'arBox'});arPveBox.append(el('h3',{textContent:title}),el('div',{textContent:text}),
  el('div',{className:'row',style:'margin-top:12px'},...btns.map(([t,f,gold])=>Bt(t,()=>{arPveCloseBox();f()},gold?'gold':''))),
  el('div',{textContent:'✕ / Mellanslag: '+btns[0][0]+' · ○ / Esc: '+btns[1][0],style:'margin-top:8px;font-size:12px;opacity:.75'}));
 document.body.append(arPveBox);
 // handkontroll: X = första valet, Cirkel = andra (Robin 14:42). Knappen måste släppas
 // först, annars bekräftar ett hållet anfallshåll direkt när rutan dyker upp.
 {let prev=[true,true],prevSp=true,prevEsc=true;
  const pick=i=>{const btn=arPveBox&&arPveBox.querySelectorAll('button')[i];if(btn)btn.click()};
  const iv2=setInterval(()=>{if(!arPveBox){clearInterval(iv2);return}
   // PC: Mellanslag = fortsätt, Esc = avsluta (spAct/keys läses, spelets egna
   // keydown-lyssnare stoppar annars händelsen innan den når hit)
   const sp=typeof spAct!=='undefined'&&!!spAct;if(sp&&!prevSp){clearInterval(iv2);pick(0);return}prevSp=sp;
   const esc=typeof keys!=='undefined'&&keys.has('escape');if(esc&&!prevEsc){clearInterval(iv2);pick(1);return}prevEsc=esc;
   let gp=null;try{for(const q of navigator.getGamepads())if(q&&q.connected){gp=q;break}}catch(e){}
   if(!gp)return;const bs=gp.buttons||[];
   for(const i of[0,1]){const pr=!!(bs[i]&&bs[i].pressed);
    if(pr&&!prev[i]){clearInterval(iv2);pick(i);return}
    prev[i]=pr}},50)}
 const iv=setInterval(()=>{if(!arPveBox){clearInterval(iv);return}if(!AR.m||!arIn()){arPveCloseBox();clearInterval(iv)}},500)}
function arPveNext(lvl){const m=AR.m;if(!m)return;m.pve=lvl;m.state='wait';m.open=performance.now()+5000;m.gone=0;m.res=null;m.timeout=0;m.deadline=0;
 P.dead=0;P.hp=S.mhp;P.mp=S.mmp;P.db={};P.stealth=false;P.vanishUntil=0;P.stCdUntil=0;P.cmbUntil=0;P._inCombat=false;P.acd=[0,0,0,0,0];P.scd=0;P.x=AR_SPAWN_W.x;P.y=AR_SPAWN_W.y;P.face=0;
 if(Z.gates)for(const gt of Z.gates)for(let y=gt.y0;y<=gt.y1;y++)Z.fb.add(y*Z.N+gt.x);
 mobs=mobs.filter(x=>!x.arb);arSpawnBot(Z,{pve:lvl,cls:arPveCls()});msg('PvE-arena · Nivå '+lvl)}
function arPveQuit(){const m=AR.m;if(!m)return;const b=m.back;AR.m=null;P.duel=null;mobs=mobs.filter(x=>!x.arb);
 if(arIn())travel(b&&okZ(b.z)?b.z:'stad',b&&okZ(b.z)?{x:b.x,y:b.y}:{});P.dead=0;P.hp=S.mhp;P.mp=S.mmp}
{const _ae=arEnd;arEnd=function(win){const m=AR.m;
 if(m&&m.pve&&m.state!=='done'){const lvl=m.pve,r=arRec();m.state='done';m.res=win;
  if(win){r.pve=Math.max(r.pve||0,lvl);const gold=Math.round(15*Math.pow(lvl,1.6));hero.gold+=gold;dirty=1;try{save()}catch(e){}
   P.hp=S.mhp;P.mp=S.mmp;P.db={};mobs=mobs.filter(x=>!x.arb);try{snd('lvl')}catch(e){}
   arPveShowBox('Nivå '+lvl+' klar!','+'+gold+' guld · Bästa nivå: '+(r.pve||0)+'. Nästa motståndare är nivå '+(lvl+1)+' — starkare och smartare.',
    [['Fortsätt',()=>arPveNext(lvl+1),1],['Avsluta',()=>arPveQuit()]])}
  else{r.pve=Math.max(r.pve||0,lvl-1);dirty=1;try{save()}catch(e){}try{snd('die')}catch(e){}
   arPveShowBox(m.timeout?'Tiden tog slut på nivå '+lvl:'Du föll på nivå '+lvl,'Bästa nivå: '+(r.pve||0)+'. Försök igen på samma nivå eller avsluta.',
    [['Försöka igen',()=>arPveNext(lvl),1],['Avsluta',()=>arPveQuit()]])}
  return}
 return _ae.apply(this,arguments)}}
/* v387 arenaregler (Robin 14:34): tidsgräns 2 min i PvE, inga läkedrycker i arenan,
   inga förmågor medan nedräkningen pågår och grindarna är stängda.
   Undantag (Robin 2026-12-14 21:58): Osynlighet får kastas under nedräkningen —
   rogues ska kunna stå osynliga när grindarna öppnas (WoW-modellen v589);
   grind-spärren blockerade den och v589-proben missade det eftersom den
   kallade castStealth() direkt efter grindöppning. Attack, ult och alla
   andra förmågor är fortfarande låsta tills grindarna öppnas. */
{const _ao=arOpen;arOpen=function(){_ao.apply(this,arguments);const m=AR.m;if(m&&m.pve)m.deadline=performance.now()+120000}}
setInterval(()=>{const m=AR.m;if(m&&m.pve&&m.state==='fight'&&m.deadline&&performance.now()>m.deadline){m.timeout=1;m.deadline=0;arEnd(false)}},250);
{const _pot=potion;potion=function(){if(AR.m&&arIn()){msg('Läkedrycker är förbjudna i arenan');return}return _pot.apply(this,arguments)}}
{const _ua=useAb;useAb=function(i,tg){if(AR.m&&AR.m.state==='wait'&&arIn()){const ab=abList()[i];if(!ab||ab.t!=='stealth'){msg('Vänta på grindarna');return}}return _ua.apply(this,arguments)}}
{const _uu=ultUse;ultUse=function(){if(AR.m&&AR.m.state==='wait'&&arIn()){msg('Vänta på grindarna');return}return _uu.apply(this,arguments)}}
{const _atk=attack;attack=function(){if(AR.m&&AR.m.state==='wait'&&arIn()){msg('Vänta på grindarna');return}return _atk.apply(this,arguments)}}
/* v388 arenalistor i topplistan under menyknappen (Robin 14:36): pokalknappen vid
   minimapen öppnar Raidtopplistan — där ska Arena PvP och Arena PvE också finnas. */
const ARLB={data:{},t:{}};
function arlbLoad(f){if(!db||performance.now()-(ARLB.t[f]||-1e9)<20000)return;ARLB.t[f]=performance.now();
 db.collection('top').orderBy(f,'desc').limit(20).get().then(s2=>{
  ARLB.data[f]=s2.docs.map(d=>{const v=d.data()||{};return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}}).filter(r=>r.v>0);
  if(pnlK==='raidlb')renderPnl()}).catch(()=>{ARLB.data[f]=[]})}
{const _rl=PANELS.raidlb;PANELS.raidlb=function(T2){const k=RLB.sel;
 const arenaTabs=()=>{const row=pnlB.querySelector('div');if(!row)return;
  for(const [bk,bn] of [['arpvp','Arena PvP'],['arpve','Arena PvE']]){const b=Bt(bn,()=>{RLB.sel=bk;renderPnl()},bk===k?'gold':'');b.classList.add('rlbtab');row.append(b)}};
 if(k!=='arpvp'&&k!=='arpve'){_rl.apply(this,arguments);try{arenaTabs()}catch(e){}return}
 T2.textContent='Topplista';
 pnlB.append(el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px'},
  ...RLB_BOSS.map(([bk,bn])=>{const b=Bt(bn,()=>{RLB.sel=bk;renderPnl()},'');b.classList.add('rlbtab');return b})));
 arenaTabs();
 const f=k==='arpvp'?'a1':'ap';arlbLoad(f);const L=ARLB.data[f];
 pnlB.append(H3(k==='arpvp'?'Arena PvP · rating 1 mot 1':'Arena PvE · bästa nivå i stegen'));
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
 pnlB.append(el('div',{className:'list'},...L.map((r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
  i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:k==='arpve'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))})))))}}
/* v396 topplistan i kategorier (Robin 15:21): Raid / Arena / Spelare.
   Raid: bossar sorterade efter svårighetsgrad, world first + snabbaste/flest kills/skada/läkning.
   Arena: PvP-rating och PvE-nivå. Spelare: nivå, prestationer, guld, PvP-segrar, rift, raidtid, kill streak. */
const TLB={cat:'raid',boss:'raid_0',arena:'arpve',spel:'l',data:{},t:{}};
const TLB_DIFF={'raid_0':1,'raid_1':2,'raid_2':3,'raid_3':4,'drake':4,'raid2_b0':3,'raid2_b1':4,'raid2_b2':5};
const TLB_SPEL=[['l','Nivå'],['ac','Prestationer'],['g','Guld'],['pv','PvP-segrar'],['rf','Högsta rift'],['rt','Snabbaste raid'],['ks','Kill streak']];
function tlbLoad(f){if(!db||performance.now()-(TLB.t[f]||-1e9)<20000)return;TLB.t[f]=performance.now();
 const q=f==='rt'?db.collection('top').where('rt','>',0).orderBy('rt','asc').limit(20)
  :db.collection('top').orderBy(f,'desc').limit(20);
 q.get().then(s2=>{TLB.data[f]=s2.docs.map(d=>{const v=d.data()||{};
   return{n:clean(v.n).slice(0,16),c:CL[v.c]?v.c:'krigare',v:num(v[f]),gu:clean(v.gu).slice(0,20)}})
  .filter(r=>r.v>0);
  if(pnlK==='raidlb')renderPnl()}).catch(()=>{TLB.data[f]=[]})}
function tlbFmt(f,v){if(f==='l'){const lv=Math.floor(v),par=Math.round((v-lv)*100);
   return 'Nivå '+lv}
 if(f==='g')return Math.floor(v).toLocaleString('sv')+' guld';
 if(f==='rt')return fmtSec(v);
 if(f==='rf')return 'Rift '+Math.floor(v);
 return String(Math.floor(v))}

/* bläddring för topplistorna: 6 rader per sida i 2 kolumner, ingen scroll */
TLB.page=0;
function tlbPaged(L,rowFn){
 const per=6,pages=Math.max(1,Math.ceil(L.length/per));
 TLB.page=Math.max(0,Math.min(pages-1,TLB.page|0));
 const start=TLB.page*per;
 const grid=el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:6px'},
  ...L.slice(start,start+per).map((r,i)=>{const it=rowFn(r,start+i);it.style.padding='6px 10px';it.style.margin='0';return it}));
 const nav=el('div',{style:'display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px'});
 const mk=(txt,d,dis)=>{const b=Bt(txt,()=>{TLB.page+=d;renderPnl()});
  b.style.cssText='min-width:52px;min-height:42px;font-size:18px';b.disabled=!!dis;
  if(dis)b.style.opacity='.35';return b};
 nav.append(mk('◀',-1,TLB.page<=0),
  el('span',{textContent:'Sida '+(TLB.page+1)+' av '+pages,style:'font-weight:700;color:#c9a86a'}),
  mk('▶',1,TLB.page>=pages-1));
 return [grid,nav]}

{const _rl2=PANELS.raidlb;PANELS.raidlb=function(T2){
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:8px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='40px';return b}));
 const subRow=items=>el('div',{style:'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px'},...items);
 if(TLB.cat==='raid'){
  RLB.sel=TLB.boss;_rl2.apply(this,arguments);T2.textContent='Topplista';
  const oldTabs=pnlB.querySelector('div');if(oldTabs)oldTabs.remove();
  const bossTabs=subRow(RLB_BOSS.map(([bk,bn])=>{
   const b=Bt(bn+' '+'★'.repeat(TLB_DIFF[bk]||1),()=>{TLB.boss=bk;RLB.sel=bk;renderPnl()},bk===TLB.boss?'gold':'');
   b.classList.add('rlbtab');return b}));
  pnlB.prepend(catRow,bossTabs,
   Pp('Bossarna är sorterade efter svårighetsgrad, lättast först. Välj en boss för att se world first, snabbaste kill, flest kills och mest skada/läkning.','small'));
  return}
 if(TLB.cat==='arena'){
  pnlB.append(catRow,subRow([['arpvp','Arena PvP'],['arpve','Arena PvE']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.arena=k;TLB.page=0;renderPnl()},TLB.arena===k?'gold':'');b.classList.add('rlbtab');return b})));
  const f=TLB.arena==='arpvp'?'a1':'ap';arlbLoad(f);const L=ARLB.data[f];
  if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
  if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
  if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
  pnlB.append(...tlbPaged(L,(r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
   i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',
   el('b',{textContent:TLB.arena==='arpve'?'Nivå '+Math.floor(r.v):String(Math.floor(r.v))}))));
  return}
 // Spelare
 pnlB.append(catRow,subRow(TLB_SPEL.map(([k,n])=>{
  const b=Bt(n,()=>{TLB.spel=k;TLB.page=0;renderPnl()},TLB.spel===k?'gold':'');b.classList.add('rlbtab');return b})));
 const f=TLB.spel;tlbLoad(f);const L=TLB.data[f];
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!L){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 if(!L.length){pnlB.append(Pp('Ingen på listan ännu.','small'));return}
 pnlB.append(...tlbPaged(L,(r,i)=>LI((i+1)+'. '+r.n+(r.gu?' <'+r.gu+'>':''),CL[r.c].n,
  i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',el('b',{textContent:tlbFmt(f,r.v)}))))}}

/* v404 raidfliken som boss-karusell (Robin 16:20): svåraste bossen först,
   pilar bläddrar mellan bossarna, kort i rutnät 3 per rad. */
TLB.boss='raid2_b2';
const TLB_ORDER=['raid_0','raid_1','raid2_b0','raid_2','raid_3','drake','raid2_b1','raid2_b2'];
{const _rl3=PANELS.raidlb;PANELS.raidlb=function(T2){
 if(TLB.cat!=='raid')return _rl3.apply(this,arguments);
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:10px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='40px';return b}));
 pnlB.append(catRow);
 const idx=Math.max(0,TLB_ORDER.indexOf(TLB.boss)),bk=TLB_ORDER[idx];
 const bn=(RLB_BOSS.find(b=>b[0]===bk)||[,''])[1];
 const step=d=>{TLB.boss=TLB_ORDER[(idx+d+TLB_ORDER.length)%TLB_ORDER.length];RLB.sel=TLB.boss;renderPnl()};
 const arrow=(txt,d)=>{const b=Bt(txt,()=>step(d));b.style.cssText='min-width:48px;min-height:44px;font-size:20px;flex:none';return b};
 pnlB.append(el('div',{style:'display:flex;align-items:center;gap:8px;margin-bottom:4px'},
  arrow('◀',-1),
  el('div',{style:'flex:1;text-align:center;min-width:0'},
   el('div',{textContent:bn,style:'font:800 clamp(18px,4vw,26px) Cinzel,serif;color:#f2d04a;line-height:1.05'}),
   el('div',{textContent:'★'.repeat(TLB_DIFF[bk]||1)+' · '+(idx+1)+' av '+TLB_ORDER.length+' bossar',
    style:'color:#c9a86a;font-size:13px;margin-top:2px'})),
  arrow('▶',1)));
 if(!(bk in RLB.data)){RLB.data[bk]=null;rlbLoad(bk)}
 const d=RLB.data[bk];
 if(d===null){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 const cn=c=>(typeof CL!=='undefined'&&CL[c]&&CL[c].n)||c||'';
 const card=(title,rows)=>el('div',{style:'background:#140c0acc;border:1.5px solid #5a4a3a;border-radius:10px;padding:7px 9px;min-width:0'},
  el('div',{textContent:title,style:'font:700 11px Cinzel,serif;color:#c9a86a;letter-spacing:.06em;margin-bottom:4px'}),
  ...(rows.length?rows:[el('div',{textContent:'Ingen än — bli först!',style:'opacity:.65;font-size:13px'})]));
 const line=(main,sub,col)=>el('div',{style:'margin-bottom:3px'},
  el('div',{textContent:main,style:'font-weight:700;font-size:13px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'+(col?';color:'+col:'')}),
  sub?el('small',{textContent:sub,style:'display:block;opacity:.75;font-size:11px;line-height:1.2'}):null);
 const grid=el('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px'});
 // rad 1: world first, snabbaste, flest kills
 const wf=d.wf?[line('🏆 '+(d.wf.ns||[]).join(', ')+(d.wf.nb?' + '+d.wf.nb+' bottar':''),
   new Date(num(d.wf.d)).toLocaleDateString('sv-SE')+' · '+fmtSec(d.wf.t)+' · '+(DFN[d.wf.df|0]||''),'#ffd34d')]:[];
 grid.append(card('WORLD FIRST',wf));
 grid.append(card('SNABBASTE KILL',(d.fast||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+fmtSec(e.t),(e.ns||[]).join(', ')+(e.nb?' + '+e.nb+' bottar':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#ffd34d':''))));
 grid.append(card('FLEST KILLS',(d.kc||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.k),cn(e.c)+(e.l?' · nivå '+e.l:''),i===0?'#ffd34d':''))));
 // rad 2: skada, läkning, bossfakta
 grid.append(card('MEST SKADA /S',(d.dmg||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv'),cn(e.c)+(e.bot?' · bott':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#ff8a6a':''))));
 grid.append(card('MEST LÄKNING /S',(d.heal||[]).slice(0,3).map((e,i)=>
  line((i+1)+'. '+e.n+' · '+num(e.ps).toLocaleString('sv'),cn(e.c)+(e.bot?' · bott':'')+' · '+(DFN[e.df|0]||''),
   i===0?'#7dff9a':''))));
 const totKills=(d.kc||[]).reduce((a,e)=>a+num(e.k),0);
 grid.append(card('BOSSEN',[
  line('Svårighet '+'★'.repeat(TLB_DIFF[bk]||1),'av 5 stjärnor'),
  line(totKills?totKills+' kills registrerade':'Inga kills än',
   d.fast&&d.fast.length?'Snabbaste: '+fmtSec(d.fast[0].t):'')]));
 pnlB.append(grid)}}

/* v597 topplista-kategori Valvets prövning (Robin 2026-12-15 00:10):
   fjärde fliken i TOPPLISTA-panelen. Banorna bläddras med pilar som
   raidbossarna (v404-karusellen), top 10 tider per bana + egen rank
   även utanför top 10. Data: samma provning/-docs som banans egen
   🏆-panel, via PV.fetchLB/PV.lbFor i js/provning.js. */
TLB.pv=0;
const PVTLB={docs:null,loading:false,err:false};
{const _rl4=PANELS.raidlb;PANELS.raidlb=function(T2){
 if(TLB.cat!=='provning')return _rl4.apply(this,arguments);
 T2.textContent='Topplista';
 const catRow=el('div',{style:'display:flex;gap:6px;margin-bottom:6px'},
  ...[['raid','⚔️ Raid'],['arena','🏟️ Arena'],['spelare','👤 Spelare'],['provning','🏃 Prövning']].map(([k,n])=>{
   const b=Bt(n,()=>{TLB.cat=k;TLB.page=0;renderPnl()},TLB.cat===k?'gold':'');
   b.style.flex='1';b.style.minHeight='32px';b.style.padding='2px';return b}));
 pnlB.append(catRow);
 const levels=(typeof PV!=='undefined'&&PV.LEVELS?PV.LEVELS.slice(0,10):[])
  .map(l=>({id:l.id,n:l.n}));
 if(!levels.length){pnlB.append(Pp('Valvets prövning laddar …','small'));return}
 const idx=Math.max(0,Math.min(levels.length-1,TLB.pv|0));TLB.pv=idx;
 const lv=levels[idx];
 const step=d=>{TLB.pv=(idx+d+levels.length)%levels.length;renderPnl()};
 const arrow=(txt,d)=>{const b=Bt(txt,()=>step(d));
  b.style.cssText='min-width:48px;min-height:34px;font-size:20px;flex:none';return b};
 let ownBest=0;try{ownBest=(hero&&hero.pv&&hero.pv.best&&hero.pv.best[lv.id])||0}catch(e){}
 pnlB.append(el('div',{style:'display:flex;align-items:center;gap:8px;margin-bottom:4px'},
  arrow('◀',-1),
  el('div',{style:'flex:1;text-align:center;min-width:0'},
   el('div',{textContent:lv.n,style:'font:800 clamp(17px,3.6vw,23px) Cinzel,serif;color:#7dffc8;line-height:1.05'}),
   el('div',{className:'pvTlbSub',textContent:'Bana '+(idx+1)+' av '+levels.length+' · snabbaste tider'+(ownBest?' · ditt rekord '+ownBest.toFixed(1)+' s':''),
    style:'color:#c9a86a;font-size:13px;margin-top:2px'})),
  arrow('▶',1)));
 if(!db){pnlB.append(Pp('Topplistan kräver inloggning.','small'));return}
 if(!PVTLB.docs&&!PVTLB.loading&&typeof PV!=='undefined'&&PV.fetchLB){
  PVTLB.loading=true;PVTLB.err=false;
  PV.fetchLB().then(docs=>{PVTLB.docs=docs;PVTLB.loading=false;
   if(pnlK==='raidlb'&&TLB.cat==='provning')renderPnl()})
  .catch(()=>{PVTLB.loading=false;PVTLB.err=true;
   if(pnlK==='raidlb'&&TLB.cat==='provning')renderPnl()})}
 if(PVTLB.err){pnlB.append(Pp('Kunde inte läsa topplistan just nu.','small'));return}
 if(!PVTLB.docs){pnlB.append(Pp('Hämtar topplistan …','small'));return}
 const lb=PV.lbFor(lv.id,PVTLB.docs);
 /* egen rank synlig direkt i underrubriken — raden under top 10 kan
    hamna under kanten på mobil landscape (ingen scroll, Robin) */
 try{const sub=pnlB.querySelector('.pvTlbSub');
  if(sub&&lb.rank>0)sub.textContent+=' · din rank '+lb.rank+' av '+lb.total}catch(e){}
 if(!lb.rows.length){pnlB.append(Pp('Ingen har klarat banan än — bli först!','small'));return}
 const row=(r,i,me)=>{const it=LI((i+1)+'. '+r.n+(me?' (du)':''),'',
   me?'#ffe98a':i<3?['#f2d04a','#d8d2c4','#c97a3a'][i]:'',
   el('b',{textContent:r.t.toFixed(1)+' s'}));
  it.style.padding='2px 10px';it.style.margin='0';it.style.fontSize='13px';it.style.lineHeight='1.2';
  const sm=it.querySelector('small');if(sm)sm.style.display='none';return it};
 pnlB.append(el('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px'},
  ...lb.rows.map((r,i)=>row(r,i,lb.me&&r.id===lb.me.id))));
 if(lb.rank>10&&lb.me)
  pnlB.append(el('div',{style:'margin-top:6px;border-top:1px solid #5a4a3a;padding-top:6px'},
   row(lb.me,lb.rank-1,true)));
 else if(lb.rank>0)
  pnlB.append(Pp('Din rank: '+lb.rank+' av '+lb.total,'small','margin-top:8px;text-align:center'));
 else
  pnlB.append(Pp('Du har ingen tid på banan än — klara den via portalen i Kronstad!','small','margin-top:8px;text-align:center'));
}}

/* viskningsaviseringar
 (Robin 17:02): notis på mobilen när någon viskar,
   även när spelet ligger i bakgrunden. Kräver tillstånd (klockan i chatten
   eller Inställningar → Aviseringar). På iPhone krävs att spelet lagts
   till på hemskärmen för att notiser ska fungera. */
let swReg=null;
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').then(r=>swReg=r).catch(()=>{})}catch(e){}}
function whisperNotify(n,t){
 try{
  if(!window.Notification||Notification.permission!=='granted')return;
  if(!document.hidden)return; /* bara när man är urtabbad (Robin 17:17) */
  const opts={body:String(t).slice(0,140),icon:'icon192.png',badge:'icon192.png',
   tag:'viska-'+n,renotify:true,vibrate:[120,60,120]};
  if(swReg&&swReg.showNotification)swReg.showNotification('💬 '+n+' viskar till dig',opts).catch(()=>{});
  else new Notification('💬 '+n+' viskar till dig',opts);
 }catch(e){}}
{const _acW=addChat;addChat=function(ch,n,t){_acW(ch,n,t);
 if(ch==='w'&&hero&&n!==hero.name&&!String(n).startsWith(hero.name+' →'))
  whisperNotify(n,t)}}
/* klocka i chattfönstret för att slå på aviseringar */
setTimeout(()=>{try{
 const head=document.querySelector('#portraitChat header');if(!head)return;
 const bell=Bt('🔔',async()=>{
  try{
   if(!window.Notification){msg('Aviseringar stöds inte i den här webbläsaren. På iPhone: lägg till spelet på hemskärmen först.');return}
   const p=await Notification.requestPermission();
   if(p==='granted'){SETG.ntf=1;saveSet();msg('Aviseringar på — du får en notis när någon viskar till dig');bell.textContent='🔔✓'}
   else msg('Aviseringar är blockerade — tillåt dem i webbläsarens inställningar');
  }catch(e){msg('Aviseringar stöds inte här')}});
 bell.title='Aviseringar vid viskningar';
 if(window.Notification&&Notification.permission==='granted'&&SETG.ntf)bell.textContent='🔔✓';
 head.insertBefore(bell,head.children[1]||null);
}catch(e){}},800);

/* snabbkommando viska (Robin 17:08): /viska Namn meddelande, /w Namn, /r svar */
{const _scW=sendChat;sendChat=function(t){
 const s=String(t||'').trim();
 let m=/^\/(?:viska|w|tell)\s+(\S+)\s+([\s\S]+)$/i.exec(s);
 if(m){
  const name=m[1].toLowerCase();
  const q=[...peers.values()].find(x=>x.n&&x.n.toLowerCase()===name)
       ||[...peers.values()].find(x=>x.n&&x.n.toLowerCase().startsWith(name));
  if(!q){msg('Hittar ingen spelare som heter '+m[1]+' online');return}
  chatCh='w';whisperTo=q.id;whisperName=q.n;
  const sel=document.getElementById('chSel');if(sel)sel.value='w';
  return _scW(m[2]);
 }
 m=/^\/(?:r|svar)\s+([\s\S]+)$/i.exec(s);
 if(m){
  if(!whisperTo){msg('Ingen att svara — viska till någon först med /viska Namn');return}
  chatCh='w';const sel=document.getElementById('chSel');if(sel)sel.value='w';
  return _scW(m[1]);
 }
 return _scW(t)}}

/* spökpeer-rensning (Robin 17:13): frånkopplad spelare ska inte frysa
   spelet för andra. Presence skickas nu som hjärtslag var 5:e sekund;
   peer som inte hörts av på 20 s tas bort med avskedsanimation. */
setInterval(()=>{try{
 if(!hero||!Z)return;const now=performance.now();
 for(const [k,q] of [...lostPeers])if(now/1000-q.at>3)lostPeers.delete(k);
 while(lostPeers.size>4)lostPeers.delete(lostPeers.keys().next().value);
 for(const [k,q] of [...peers]){
  if(q.bot||q.dummy||String(k).startsWith('bot:'))continue;
  if(q.seenAt&&now-q.seenAt>20000){
   if(q.z===Z.z&&!q.dead)lostPeers.set(k,{x:q.x,y:q.y,z:q.z,cls:q.c,race:q.r,face:q.f,look:q.lk,at:now/1000});
   peers.delete(k);
  }
 }
}catch(e){}},2000);

/* onPeers-skydd (Robin 17:41): ett fel i peer-hanteringen får aldrig
   döda presence-lyssnaren och frysa spelet för den som står bredvid. */
{const _opSafe=onPeers;onPeers=function(ch){try{_opSafe(ch)}catch(e){if(typeof frameErr==='function')frameErr(e)}}}

/* attack-knappen blir aldrig interaktion (Robin 20:29): dölj ACT för updAtkBtn */
{if(typeof updAtkBtn==='function'){const _updAtk=updAtkBtn;
 updAtkBtn=function(){const a=ACT;ACT=null;try{_updAtk()}finally{ACT=a}}}}
/* egen interaktionsknapp ovanför attack (Robin 20:21, alternativ 1):
   attack ersätts aldrig; PC=Mellanslag (finns), kontroll=pil upp */
{const btn=document.createElement('button');btn.id='bInteract';btn.type='button';
 btn.style.cssText='position:fixed;z-index:34;width:76px;height:76px;border-radius:50%;border:3px solid #d9a441;background:radial-gradient(circle at 45% 35%,#5a3d16,#241503);color:#ffe9b0;font-size:26px;display:none;flex-direction:column;align-items:center;justify-content:center;gap:0;box-shadow:0 0 0 2px #000,0 6px 16px #000c;touch-action:none';
 btn.innerHTML='<span id="biIco"></span><span id="biLab" style="font-size:10px;line-height:1.1;max-width:68px"></span>';
 document.body.append(btn);
 const uiOpen=()=>{try{
   if(typeof pnlK!=='undefined'&&pnlK)return true;
   const q=document.querySelector('#lqBox');if(q&&q.style.display&&q.style.display!=='none')return true;
   const u=document.querySelector('#updBox');if(u&&!u.hidden&&getComputedStyle(u).display!=='none')return true;
   const a=document.querySelector('#askBox');if(a&&!a.hidden)return true;
  }catch(e){}return false};
 btn.addEventListener('pointerdown',e=>{e.preventDefault();
  if(uiOpen())return;
  if(typeof FG!=='undefined'&&FG){reelHeld=true;return}
  if(typeof ACT!=='undefined'&&ACT)doAct()});
 for(const ev of ['pointerup','pointercancel','pointerleave'])
  btn.addEventListener(ev,()=>{if(typeof reelHeld!=='undefined')reelHeld=false});
 let prevUp=false,lastLab='';
 setInterval(()=>{try{
  /* attack-knappen förblir attack */
  if(typeof ATKMODE!=='undefined'&&ATKMODE==='act'){ATKMODE='atk';
   const ba=document.querySelector('#bAtk');
   if(ba){ba.classList.remove('iact');if(typeof atkSVG!=='undefined')ba.innerHTML=atkSVG}}
  const a=(typeof ACT!=='undefined')?ACT:null;
  const ba=document.querySelector('#bAtk');
  /* Robin 2026-12-14 08:09: interact-knappen ska inte visas i arenan
     (Kolosseum ar1:, Lagarenan, arenacirkeln i Kronstad) eller i combat
     (stridshandling/träff senaste 5 s som mount-/res-reglerna, aggro-mob
     eller aktiv duell). Bara synligheten — Mellanslag/pil upp fungerar
     som förut, och portalen i invasionen går fortfarande att trycka på. */
  const hideAct=(()=>{try{if(typeof PV!=='undefined'&&PV.on)return true;
   if(typeof Z!=='undefined'&&Z&&(String(Z.z).startsWith('ar1:')||Z.z==='larena'||(typeof inArena==='function'&&inArena(P.x,P.y))))return true;
   if(typeof P!=='undefined'&&(performance.now()-(P.lastAct||-1e9)<5000||P.duel))return true;
   if(typeof mobs!=='undefined'&&mobs.some(m=>m.aggro&&!m.dead&&!m.dummy))return true;
  }catch(e){}return false})();
  if(a&&hero&&ba&&document.body.classList.contains('playing')&&!uiOpen()&&(!hideAct||a.lqc||a.show)){ /* questsaker (fällor/spår) + show-märkta (svamp/julklapp/Nilriket-kista i arenan, Robin 2026-12-23) syns även i arena/strid */
   const r=ba.getBoundingClientRect();
   btn.style.left=(r.left+r.width/2-38)+'px';
   btn.style.top=(r.top-86)+'px';
   btn.style.display='flex';
   const lab=a.l||'';
   if(lab!==lastLab){lastLab=lab;
    btn.querySelector('#biIco').textContent=(typeof atkIconFor==='function')?atkIconFor(a):'✦';
    btn.querySelector('#biLab').textContent=lab}
  }else{btn.style.display='none';lastLab=''}
  /* kontroll: pil upp (knapp 12) = interagera / håll in vid fiske */
  const gps=navigator.getGamepads?navigator.getGamepads():[];
  let up=false;
  for(const gp of gps)if(gp&&gp.buttons[12]&&gp.buttons[12].pressed)up=true;
  if(up&&!prevUp&&!uiOpen()){if(typeof FG!=='undefined'&&FG)reelHeld=true;
   else if(typeof ACT!=='undefined'&&ACT)doAct()}
  if(!up&&prevUp&&typeof reelHeld!=='undefined')reelHeld=false;
  prevUp=up;
 }catch(e){}},80);
}

{const _fh2=fixHero;fixHero=function(h){const n=_fh2(h);if(n&&h&&h.ar1&&typeof h.ar1==='object'&&n.ar1)n.ar1.pve=Math.max(0,num(h.ar1.pve)|0);return n}}
{const _ap=PANELS.ar1;PANELS.ar1=function(T2){_ap.apply(this,arguments);try{arRestoreTop();const r=arRec();
 pnlB.prepend(H3('PvE · Oändlig arena'),Pp('En motståndare i taget och grindarna öppnas efter 5 sekunder. Vinner du går du upp en nivå — motståndaren blir exponentiellt starkare och smartare, i oändlighet. Fullt liv, mana och nollställda cooldowns mellan nivåerna. Guld för varje seger. 2 minuters tidsgräns per fight, inga läkedrycker. Din bästa nivå: '+(r.pve||0)+'.','small'),
  el('div',{className:'row'},Bt('Starta PvE-arena · nivå '+Math.max(1,r.pve||1),()=>{closePnl();arPveStart()},'gold',!!AR.m)),H3('PvP · Arena 1 mot 1'))}catch(e){}}}
{const _dw2=drawWeather;drawWeather=function(){_dw2.apply(this,arguments);try{const m=AR.m;
 if(m&&m.pve&&arIn()){g.save();g.textAlign='center';g.font='800 20px Cinzel,serif';g.lineWidth=5;g.strokeStyle='#000';
  const t='PvE-arena · Nivå '+m.pve;g.strokeText(t,W/2,86);g.fillStyle='#ffcf6a';g.fillText(t,W/2,86);if(m.state==='fight'&&m.deadline){const s2=Math.max(0,Math.ceil((m.deadline-performance.now())/1000)),tt=Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0');g.font='800 16px Cinzel,serif';g.strokeText(tt,W/2,108);g.fillStyle=s2<=15?'#ff5a3a':'#f3e6c8';g.fillText(tt,W/2,108)}g.restore()}}catch(e){}}}

/* ---------- v378 Paladin som healerbot (Robin 12:12): "+ Healer (Paladin)" i bottpanelen ---------- */
var botHealCls='prast';
{const _ba=botAdd;botAdd=function(role){if(role!=='heal'||botHealCls!=='paladin')return _ba.apply(this,arguments);const n0=BOTS.length,old=BOTDEF.heal;
 BOTDEF.heal=Object.assign({},old,{cls:'paladin',lk:{h:'Hjälm',a:'Pansar',w:'Klubba',sh:1}});try{return _ba.apply(this,arguments)}finally{BOTDEF.heal=old;const b=BOTS[n0];if(b&&b.role==='heal'){b.n='Bot-Paladin'+BOTS.filter(x=>x.role==='heal'&&x.c==='paladin').length;try{botStats()}catch(e){}}}}}
{const _k=botAbKit;botAbKit=function(b){if(b.role!=='heal'||b.c!=='paladin')return _k.apply(this,arguments);const lv=hero.lvl|0,k=[{n:'Heligt ljus',cd:1.4,kind:'heal1',f:.26}];
 if(lv>=6)k.push({n:'Läkande hand',cd:5,kind:'heal1',f:.35});if(lv>=30)k.push({n:'Försoning',cd:20,kind:'healgrp',r:200,f:.2});if(lv>=15)k.push({n:'Domens slag',cd:8,kind:'hit',m:1.6,rng:140});return k}}
{const _p=botPickAb;botPickAb=function(b,en){const r=_p.apply(this,arguments);if(r||b.role!=='heal'||b.c!=='paladin'||!en)return r;
 const ab=botAbKit(b).find(a=>a.n==='Domens slag');if(ab&&(b.acd&&b.acd[ab.n]||0)<=0&&Math.hypot(en.x-b.x,en.y-b.y)<ab.rng&&losClear(b.x,b.y,en.x,en.y))return{ab,score:ab.m*botDmg(b)};return r}}

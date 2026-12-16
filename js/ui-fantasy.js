/* ===== Nytt UI: mörk fantasy (Robin 2026-12-16 03:10, skiss: artefakten "Mörkervalv · nytt UI (skiss)") =====
   1. Tema för alla paneler: varm mörk bakgrund, guldkant, Cinzel-rubrik, tydliga knappar.
   2. Sidomeny: när en panel har kategoriflikar (.tabs eller menyns nav) och skärmen är liggande/PC
      flyttas flikarna till en sidomeny till vänster och resten till en innehållsyta till höger.
   3. Sidbläddring: listor som inte ryms delas upp i sidor med ‹ › istället för scroll.
   Allt görs efter renderPnl (yttersta omslaget), så panelernas egen kod är orörd.
   Undantag: väskan (egen layout) och kartan. Stående mobil behåller flikarna överst. */
(function(){
const SKIP=new Set(['map','trade','login','pinv','barber']);
const css=document.createElement('style');
css.textContent=`
#pnl.panel{background:radial-gradient(120% 140% at 75% 0%,#3d2b18 0%,#1b140d 55%,#0d0a07 100%)}
#pnl.panel>header{border-bottom:1px solid rgba(214,166,72,.35)}
#pnlT{font-family:Cinzel,serif;font-weight:800;letter-spacing:.04em;background:linear-gradient(#f6dc96,#c08a2e);-webkit-background-clip:text;background-clip:text;color:transparent}
#pnlX{min-width:44px;min-height:44px;border-radius:12px;border:1px solid rgba(214,166,72,.45);background:rgba(255,226,170,.06);color:#f4e7c9}
#pnlB .btn,#pnlB .row button{border:1px solid rgba(214,166,72,.45);background:linear-gradient(#3a2a18,#221810);color:#f4e7c9}
#pnlB .btn:hover,#pnlB .row button:hover{border-color:#e2b04d}
#pnlB .tabs button{border:1px solid rgba(214,166,72,.3);background:rgba(20,13,8,.7);color:#d8c7a2}
#pnlB .tabs button[aria-pressed=true]{background:linear-gradient(135deg,#c08a2e,#8a5a1c);border-color:#e2b04d;color:#fff;box-shadow:0 6px 16px -8px #c08a2e}
/* panelen som fast ram: innehållet (inte hela panelen) får plats eller bläddras */
#pnl.panel.uiPanel{display:flex;flex-direction:column;overflow:hidden}
#pnl.panel.uiPanel>header{flex:none}
#pnl.panel.uiPanel>#pnlB{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
#pnl.panel.uiPanel>#pnlB.uiSide{overflow:hidden}
/* sidomeny */
#pnlB.uiSide{display:flex!important;flex-direction:row;gap:14px;overflow:hidden;min-height:0}
#pnlB.uiSide>.uiNav{flex:0 0 clamp(150px,19vw,230px);display:flex;flex-direction:column;gap:4px;overflow-y:auto;overscroll-behavior:contain;padding:8px;border-radius:14px;background:rgba(14,10,6,.72);border:1px solid rgba(214,166,72,.28);box-sizing:border-box}
#pnlB.uiSide>.uiNav>.tabs,#pnlB.uiSide>.uiNav>.menuCategories{display:flex!important;flex-direction:column;flex-wrap:nowrap;gap:4px;position:static;padding:0;background:none;margin:0}
#pnlB.uiSide>.uiNav button{display:flex;align-items:center;justify-content:flex-start;text-align:left;width:100%;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid transparent;background:transparent;color:#c4ae84;font:700 14px 'Alegreya Sans',sans-serif;box-shadow:none}
#pnlB.uiSide>.uiNav button:hover{border-color:rgba(214,166,72,.35);color:#f4e7c9}
#pnlB.uiSide>.uiNav button[aria-pressed=true]{background:linear-gradient(135deg,#c08a2e,#8a5a1c);color:#fff;border-color:#e2b04d;box-shadow:0 6px 18px -8px #c08a2e}
#pnlB.uiSide>.uiMain{flex:1 1 auto;min-width:0;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;gap:8px}
#pnlB.uiSide>.uiMain>*{flex:none}
#pnlB.uiSide>.uiNav>.uiNavExtra,#pnlB.uiSide>.uiNav>.uiNavExtra button{font-size:12.5px;min-height:40px;width:100%;margin:0}
/* huvudmenyn i sidomenyläge */
#pnlB.uiSide>.uiMain>.mg{display:none}
#pnlB.uiSide>.uiMain>.mtg:not(.menuActive){display:none}
#pnlB.uiSide>.uiMain>.mtg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin:0}
#pnlB.uiSide>.uiMain>.mtg>.mt{min-height:96px;gap:8px;padding:10px 6px;border-radius:12px;border:1px solid rgba(214,166,72,.38);background:linear-gradient(160deg,rgba(255,226,170,.10),rgba(0,0,0,.25));color:#f4e7c9;font:700 13px 'Alegreya Sans',sans-serif}
#pnlB.uiSide>.uiMain>.mtg>.mt:hover{border-color:#e2b04d;transform:translateY(-2px)}
#pnlB.uiSide>.uiMain>.mtg>.mt i{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;border:2px solid #e2b04d;background:radial-gradient(circle at 35% 30%,var(--uc,#8e2b2b),#120b06 120%);box-shadow:0 6px 14px -6px #000}
#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+1) i{--uc:#8e2b2b}#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+2) i{--uc:#2c5b8c}
#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+3) i{--uc:#2d7356}#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+4) i{--uc:#a8711c}
#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+5) i{--uc:#6d3b8e}#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+6) i{--uc:#9a4a1c}
#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+7) i{--uc:#3f6f7a}#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+8) i{--uc:#5e7a2a}
#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n+9) i{--uc:#8a2f5c}#pnlB.uiSide>.uiMain>.mtg>.mt:nth-child(10n) i{--uc:#7a5a2a}

/* väskan: flikarna som sidokolumn (CSS-grid, DOM orörd) */
.panel.bagPnl #pnlB.uiBagSide{display:grid!important;grid-template-columns:clamp(150px,19vw,230px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;column-gap:14px}
.panel.bagPnl #pnlB.uiBagSide>.tabs{grid-column:1;grid-row:1 / -1;display:flex;flex-direction:column;flex-wrap:nowrap;gap:4px;overflow-y:auto;padding:8px;border-radius:14px;background:rgba(14,10,6,.72);border:1px solid rgba(214,166,72,.28);align-self:stretch;margin:0}
.panel.bagPnl #pnlB.uiBagSide>.tabs button{display:flex;align-items:center;justify-content:flex-start;width:100%;min-height:42px;padding:0 12px;border-radius:10px;border:1px solid transparent;background:transparent;color:#c4ae84;font:700 14px 'Alegreya Sans',sans-serif;box-shadow:none}
.panel.bagPnl #pnlB.uiBagSide>.tabs button[aria-pressed=true]{background:linear-gradient(135deg,#c08a2e,#8a5a1c);color:#fff;border-color:#e2b04d;box-shadow:0 6px 18px -8px #c08a2e}
.panel.bagPnl #pnlB.uiBagSide>:not(.tabs){grid-column:2;min-width:0}
.panel.bagPnl #pnlB.uiBagSide>.bag2{min-height:0}
.panel.bagPnl .bagR .grid.bag.uiPaged{overflow:hidden!important}
.panel.bagPnl .grid.bag>*{border-radius:10px}
.panel.bagPnl .cslot{border-color:rgba(214,166,72,.45)!important;border-radius:10px}
.panel.bagPnl .bagL{border-radius:14px;background:radial-gradient(circle at 50% 35%,rgba(214,166,72,.18),rgba(0,0,0,0) 70%)}
/* sidbläddring */
.uiPg{display:flex;align-items:center;justify-content:center;gap:12px;padding:4px 0;flex:none}
.uiPg button{width:48px;height:34px;border-radius:10px;border:1px solid rgba(214,166,72,.45);background:rgba(255,226,170,.06);color:#f4e7c9;font-size:20px;line-height:1;cursor:pointer}
.uiPg button:disabled{opacity:.3;cursor:default}
.uiPg .uiDots{display:flex;gap:6px;align-items:center}
.uiPg .uiDots span{width:7px;height:7px;border-radius:4px;background:rgba(244,231,201,.3)}
.uiPg .uiDots span.on{width:18px;background:#e2b04d}
.uiPg .uiTxt{font-size:12px;color:#a99474;min-width:52px;text-align:center}
.uiHide{display:none!important}
`;
document.head.append(css);

const sideOk=()=>innerWidth>=640&&innerWidth>innerHeight*1.05||innerWidth>=900;
const PG=new Map(); // sidnummer per panel/flik/lista, så en omritning behåller sidan
let busy=0,obs=null;

function navOf(){
 for(const c of pnlB.children){if(c.matches&&c.matches('nav.menuCategories, .tabs'))return c}
 return null;
}
function side(){
 pnlB.classList.remove('uiSide','uiBagSide');
 const bag=pnl.classList.contains('bagPnl');
 const ok=pnlK&&!SKIP.has(pnlK)&&!bag;pnl.classList.toggle('uiPanel',!!ok);
 // väskan (Utrustning): egen fast layout, flikarna läggs i en sidokolumn med CSS-grid utan att flytta något
 if(bag){if(sideOk()&&pnlB.querySelector(':scope>.tabs'))pnlB.classList.add('uiBagSide');return null}
 if(!ok||!sideOk())return null;
 const t=navOf();if(!t)return null;
 const nav=document.createElement('div');nav.className='uiNav';
 const main=document.createElement('div');main.className='uiMain';
 const rest=[...pnlB.childNodes].filter(n=>n!==t);
 nav.append(t);main.append(...rest);
 pnlB.append(nav,main);pnlB.classList.add('uiSide');
 // huvudmenyn: nyheter och annat under rutnätet flyttas längst ned i sidomenyn så rutorna får hela ytan
 if(pnlK==='meny'){const extra=[...main.children].filter(c=>!c.matches('.mg, .mtg'));if(extra.length){const sp=document.createElement('div');sp.style.cssText='flex:1 1 auto;min-height:8px';nav.append(sp);for(const c of extra){if(/^H[1-6]$/.test(c.tagName))c.remove();else{c.classList.add('uiNavExtra');nav.append(c)}}}}
 return main;
}
function key(){const p=pnlB.querySelector('.uiNav [aria-pressed=true], .tabs [aria-pressed=true]');return pnlK+'|'+(p?p.textContent:'')}
const LISTSEL='.list, .mtg, .grid:not(.bag)';
const vis=e=>e.nodeType===1&&!e.classList.contains('uiPg')&&getComputedStyle(e).display!=='none';
function items(box){
 const out=[];
 for(const c of box.children){if(!vis(c))continue;
  if(c.matches(LISTSEL)&&c.children.length>=2){let row=null,top=null;
   for(const k of c.children){if(!vis(k))continue;const r=k.getBoundingClientRect();if(top===null||Math.abs(r.top-top)>2){row={els:[k],top:r.top,bot:r.bottom,box:c};out.push(row);top=r.top}else{row.els.push(k);row.bot=Math.max(row.bot,r.bottom)}}}
  else{const r=c.getBoundingClientRect();out.push({els:[c],top:r.top,bot:r.bottom,head:/^H[1-6]$/.test(c.tagName)||c.classList.contains('mg')})}}
 return out;
}
function paginate(box){
 if(!box)return;
 for(const e of box.querySelectorAll('.uiHide'))e.classList.remove('uiHide');
 for(const b of box.querySelectorAll('.uiPg'))b.remove();
 if(box.scrollHeight<=box.clientHeight+2)return;
 const its=items(box);if(its.length<2)return;
 const avail=box.clientHeight-50;if(avail<80)return;
 const pages=[];let cur=[],start=null;
 for(const it of its){if(start===null)start=it.top;
  if(cur.length&&it.bot-start>avail){
   // en rubrik ska inte stå ensam sist på en sida
   const moved=[];while(cur.length>1&&cur[cur.length-1].head)moved.unshift(cur.pop());
   pages.push(cur);cur=[...moved];start=(moved[0]||it).top}
  cur.push(it)}
 if(cur.length)pages.push(cur);
 if(pages.length<2)return;
 const k=key();let pg=Math.min(PG.get(k)||0,pages.length-1);
 const bar=document.createElement('div');bar.className='uiPg';
 const prev=document.createElement('button'),next=document.createElement('button'),dots=document.createElement('div'),txt=document.createElement('span');
 prev.type=next.type='button';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Föregående sida');next.setAttribute('aria-label','Nästa sida');dots.className='uiDots';txt.className='uiTxt';
 const lists=[...new Set(its.filter(x=>x.box).map(x=>x.box))];
 const show=()=>{pages.forEach((p,j)=>{for(const it of p)for(const el of it.els)el.classList.toggle('uiHide',j!==pg)});
  for(const l of lists){const any=[...l.children].some(c=>vis(c)&&!c.classList.contains('uiHide'));l.classList.toggle('uiHide',!any)}
  prev.disabled=pg<=0;next.disabled=pg>=pages.length-1;txt.textContent=(pg+1)+' / '+pages.length;
  dots.replaceChildren(...Array.from({length:Math.min(pages.length,8)},(_,j)=>{const s=document.createElement('span');if(j===Math.min(pg,7))s.className='on';return s}));PG.set(k,pg);box.scrollTop=0};
 prev.onclick=()=>{if(pg>0){pg--;show()}};next.onclick=()=>{if(pg<pages.length-1){pg++;show()}};
 bar.append(prev,dots,txt,next);box.append(bar);
 for(const l of lists)for(const c of l.children)c.classList.remove('uiHide');
 show();
 bar._pg=d=>{const n=Math.max(0,Math.min(pages.length-1,pg+d));if(n!==pg){pg=n;show()}};
 if(!box._uiSw){box._uiSw=1;let sx=null,sy=0;box.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY},{passive:true});
  box.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;const b=box.querySelector(':scope>.uiPg');if(b&&b._pg&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)b._pg(dx<0?1:-1)},{passive:true})}
}
function bagPage(){
 const g=pnl.classList.contains('bagPnl')&&pnlB.querySelector('.bagR .grid.bag');if(!g)return;
 for(const b of pnlB.querySelectorAll('.uiPgBag'))b.remove();
 g.classList.remove('uiPaged');const kids=[...g.children];for(const k of kids)k.classList.remove('uiHide');
 if(g.scrollHeight<=g.clientHeight+2||kids.length<2)return;
 const cs=getComputedStyle(g),cols=Math.max(1,cs.gridTemplateColumns.split(' ').filter(Boolean).length),gap=parseFloat(cs.rowGap)||4;
 const cellH=kids[0].offsetHeight||54;
 g.classList.add('uiPaged');
 const avail=g.clientHeight-40,rows=Math.max(1,Math.floor((avail+gap)/(cellH+gap))),per=rows*cols,pages=Math.ceil(kids.length/per);
 if(pages<2){g.classList.remove('uiPaged');return}
 let pg=Math.min(PG.get('bag')||0,pages-1);
 const bar=document.createElement('div');bar.className='uiPg uiPgBag';
 const prev=document.createElement('button'),next=document.createElement('button'),txt=document.createElement('span');
 prev.type=next.type='button';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Föregående sida i väskan');next.setAttribute('aria-label','Nästa sida i väskan');txt.className='uiTxt';
 const show=()=>{kids.forEach((k,j)=>k.classList.toggle('uiHide',Math.floor(j/per)!==pg));prev.disabled=pg<=0;next.disabled=pg>=pages-1;txt.textContent='Sida '+(pg+1)+' av '+pages;PG.set('bag',pg);g.scrollTop=0};
 prev.onclick=()=>{if(pg>0){pg--;show()}};next.onclick=()=>{if(pg<pages-1){pg++;show()}};
 bar.append(prev,txt,next);g.after(bar);show();
 bar._pg=d=>{const n=Math.max(0,Math.min(pages-1,pg+d));if(n!==pg){pg=n;show()}};
 let sx=null;g.addEventListener('pointerdown',e=>{sx=e.clientX},{passive:true});g.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>70)bar._pg(d<0?1:-1)},{passive:true});
}
function apply(){
 if(busy||!pnlK||pnl.hidden)return;busy=1;
 try{
  const main=side();
  requestAnimationFrame(()=>{try{
   if(pnl.classList.contains('bagPnl'))bagPage();else paginate(main||pnlB);
  }catch(e){}});
 }catch(e){console.error(e)}finally{busy=0}
}
// innehåll som läggs till i efterhand (t.ex. svar från Firestore) hamnar i innehållsytan
function watch(){
 if(obs)return;obs=new MutationObserver(ms=>{if(busy||!pnlB.classList.contains('uiSide'))return;const main=pnlB.querySelector(':scope>.uiMain');if(!main)return;
  for(const m of ms)for(const n of m.addedNodes){if(n.parentNode===pnlB&&n!==main&&!(n.classList&&n.classList.contains('uiNav')))main.append(n)}});
 obs.observe(pnlB,{childList:true});
}
const _rp=renderPnl;renderPnl=function(){const r=_rp.apply(this,arguments);try{watch();apply()}catch(e){}return r};
// menyns kategorier byter innehåll utan renderPnl: räkna om sidorna
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#pnlB .uiNav button, #pnlB .menuCategories button');if(b)requestAnimationFrame(()=>{try{paginate(pnlB.querySelector(':scope>.uiMain')||pnlB)}catch(e){}})},true);
// tangentbord på PC: piltangenter byter sida
addEventListener('keydown',e=>{if(!pnlK||pnl.hidden||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;
 const bar=pnlB.querySelector('.uiPg');if(!bar||!bar._pg)return;if(e.key==='ArrowRight'){bar._pg(1);e.preventDefault()}else if(e.key==='ArrowLeft'){bar._pg(-1);e.preventDefault()}});
let rz=0,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(Math.abs(innerWidth-lw)<40)return;lw=innerWidth;if(pnlK&&!pnl.hidden&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))renderPnl()},250)}); // bara vid vridning/ny bredd, inte när tangentbordet fälls upp
window.uiApply=apply;window.uiPaginate=paginate;
})();

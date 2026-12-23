/* ===== Nytt UI: mörk fantasy (Robin 2026-12-16 03:10, skiss: artefakten "Mörkervalv · nytt UI (skiss)") =====
   1. Tema för alla paneler: varm mörk bakgrund, guldkant, Cinzel-rubrik, tydliga knappar.
   2. Sidomeny: när en panel har kategoriflikar (.tabs eller menyns nav) och skärmen är liggande/PC
      flyttas flikarna till en sidomeny till vänster och resten till en innehållsyta till höger.
   3. Sidbläddring: listor som inte ryms delas upp i sidor med ‹ › istället för scroll.
   Allt görs efter renderPnl (yttersta omslaget), så panelernas egen kod är orörd.
   Undantag: väskan (egen layout) och kartan. Stående mobil behåller flikarna överst. */
(function(){
const SKIP=new Set(['trade','login','pinv','barber']);
let spbCat=0;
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
#pnlB.uiSide>.uiNav.uiTight{gap:2px;padding:6px}#pnlB.uiSide>.uiNav.uiTight button{min-height:34px;font-size:13px}#pnlB.uiSide>.uiNav.uiTight2 button{min-height:27px;font-size:12.5px;padding:0 10px}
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

/* karaktären i sidomenyläge: figuren och värdena får plats utan bläddring */
#pnlB.uiSide>.uiMain:has(>.cwin){overflow:hidden}
#pnlB.uiSide>.uiMain>.cwin{flex:1 1 auto;min-height:0;grid-template-columns:minmax(0,1.15fr) minmax(210px,1fr);gap:10px}
#pnlB.uiSide>.uiMain>.cwin>.cpaper{grid-template-columns:clamp(38px,6vw,52px) minmax(0,1fr) clamp(38px,6vw,52px);grid-template-rows:minmax(0,1fr);align-items:stretch;gap:4px;padding:6px;min-height:0;border-color:rgba(214,166,72,.4);background:radial-gradient(circle at 50% 40%,rgba(214,166,72,.2),#0d0808 75%)}
#pnlB.uiSide .cpaper .ccol{grid-template-rows:repeat(5,minmax(0,1fr));gap:4px;min-height:0}
#pnlB.uiSide .cpaper .cslot{min-height:0!important;padding:0;display:grid;place-items:center;border-color:rgba(214,166,72,.45)!important;border-radius:10px;font-size:10px;overflow:hidden}
#pnlB.uiSide .cpaper .cslot:has(.cslotIcon)>*{display:none}
#pnlB.uiSide .cpaper .cslot>.cslotIcon{display:block;font-size:clamp(14px,4.5dvh,24px);line-height:1}
#pnlB.uiSide .cpaper .cmid{grid-template-rows:minmax(0,1fr) auto;align-content:stretch;gap:3px;min-height:0;min-width:0}
#pnlB.uiSide .cpaper .cmid canvas{height:100%;width:100%;min-height:0;object-fit:contain}
#pnlB.uiSide>.uiMain>.cwin>.cstats{overflow-y:auto;overscroll-behavior:contain;min-height:0;align-content:start}
#pnlB.uiSide>.uiMain:has(>.cwin)>p.small{display:none}
/* spellboken: knapparna alltid överst, kategorierna i sidomenyn */
#pnlB.uiSide>.uiMain>.spbar{position:sticky;top:0;z-index:2;background:rgba(20,13,8,.92);border:1px solid rgba(214,166,72,.4);border-radius:12px;padding:6px;gap:6px}
#pnlB.uiSide>.uiMain>.spbar .spslot{border-color:rgba(214,166,72,.5);border-radius:10px;min-height:48px}
#pnlB.uiSide .spgrid{grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
#pnlB.uiSide .spcard{padding:8px 10px}
#pnlB.uiSide .spcard .spd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-height:2.7em;line-height:1.35}
#pnlB.uiSide>.uiMain>p.small:first-child{margin:0}
#pnlB.uiSide>.uiMain:has(>.spbar)>p.small:first-child,#pnlB.uiSide>.uiMain:has(>.spbar)>h3:not(.uiCat):not(.uiPin){display:none}
#pnlB.uiSide .spcard .spm{font-size:11px}
/* arenan: mot bot och mot spelare bredvid varandra */
#pnl.uiPanel>#pnlB:has(>.uiArena){display:flex;flex-direction:column}
.uiArena{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:1 1 auto!important;min-height:0}
.uiArena>section{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:14px;border:1px solid rgba(214,166,72,.4);background:linear-gradient(160deg,rgba(255,226,170,.08),rgba(0,0,0,.25));min-height:0;overflow-y:auto}
.uiArena>section>h2{margin:0;font:800 16px Cinzel,serif;color:#f2cf7a}
.uiArena>section h3{margin:4px 0 0}
.uiArena>section p{margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.uiArena>section .row{justify-content:flex-start;margin:0}
.uiArena .kv{margin:0}
@media (max-width:560px){.uiArena{grid-template-columns:1fr}}
/* kartan: flikarna i sidomenyn, kartan fyller resten */
#pnlB.uiSide .uiNav button[title="Tillbaka till zonen du är i"]{display:none}
#pnlB.uiSide>.uiMain.uiMapMain{overflow:hidden;align-items:center}
#pnlB .li>div{min-width:0}
#pnlB .li .btn{flex:none;white-space:nowrap}
/* sidbläddring */
.uiPg{display:flex;align-items:center;justify-content:center;gap:12px;padding:4px 0;flex:none}
.uiPg button{width:48px;height:34px;border-radius:10px;border:1px solid rgba(214,166,72,.45);background:rgba(255,226,170,.06);color:#f4e7c9;font-size:20px;line-height:1;cursor:pointer}
.uiPg button:disabled{opacity:.3;cursor:default}
.uiPg .uiDots{display:flex;gap:6px;align-items:center}
.uiPg .uiDots span{width:7px;height:7px;border-radius:4px;background:rgba(244,231,201,.3)}
.uiPg .uiDots span.on{width:18px;background:#e2b04d}
.uiPg .uiTxt{font-size:12px;color:#a99474;min-width:52px;text-align:center}
.uiHide,.uiCat{display:none!important}
/* ===== Menyer inuti: användarvänligt (Robin 2026-12-23) =====
   Större träffytor, tydligare rubriker, luft mellan rader, läsbar text,
   synligt fokus, mjuka kort — gäller alla paneler/menyer. */
#pnl.panel{border:1px solid rgba(214,166,72,.5);border-radius:18px;box-shadow:0 24px 70px -18px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,226,170,.14)}
#pnl.panel>header{padding:12px 16px 10px;gap:10px}
#pnlT{font-size:clamp(18px,3.4vw,24px)}
#pnlB{padding:12px 14px 16px;line-height:1.45;color:#f0e2c4}
#pnlB h2{font:800 17px Cinzel,serif;color:#f2cf7a;margin:14px 0 6px}
#pnlB h3{font:800 14px Cinzel,serif;letter-spacing:.05em;text-transform:uppercase;color:#e8c87a;margin:16px 0 8px;padding-bottom:5px;border-bottom:1px solid rgba(214,166,72,.28)}
#pnlB h3:first-child{margin-top:2px}
#pnlB p{margin:6px 0}
#pnlB .small,#pnlB small{color:#c9b58c;font-size:12.5px;line-height:1.45}
#pnlB .btn,#pnlB .row button{min-height:44px;padding:9px 16px;border-radius:12px;font-weight:700;cursor:pointer;transition:border-color .15s,transform .1s,background .15s}
#pnlB .btn:active,#pnlB .row button:active{transform:scale(.97)}
#pnlB .btn:disabled,#pnlB button:disabled{opacity:.42;cursor:default;transform:none}
#pnlB .btn.gold{background:linear-gradient(135deg,#d8a83e,#9a6a1c);color:#fff8e6;border-color:#f0c86a;box-shadow:0 8px 20px -10px #c08a2e}
#pnlB button:focus-visible,#pnlB input:focus-visible,#pnlB select:focus-visible,#pnlB textarea:focus-visible{outline:2px solid #ffd34d;outline-offset:2px}
#pnlB .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
#pnlB .tabs{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}
#pnlB .tabs button{min-height:44px;padding:8px 14px;border-radius:999px;font-weight:700;cursor:pointer}
#pnlB .list{display:flex;flex-direction:column;gap:6px}
#pnlB .list>*{border-radius:12px}
#pnlB .li,#pnlB .list .row{padding:10px 12px;border:1px solid rgba(214,166,72,.22);background:rgba(255,226,170,.05);margin:0}
#pnlB .kv{display:grid;gap:4px}
/* talangmenyn max synligt + clean (Robin 2026-12-23 22:52):
   listor i två kolumner när bredden räcker, kompakta rader,
   Build/stats tar minimal höjd så talangerna syns direkt */
#pnl.invPnl #pnlB .list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,255px),1fr));gap:6px}
#pnl.invPnl #pnlB .li{padding:6px 9px}
#pnl.invPnl #pnlB .list>.li:only-child{grid-column:1/-1}
#pnl.invPnl #pnlB h3{margin:10px 0 5px}
#pnl.invPnl #pnlB .buildRow{margin:0;gap:6px}
#pnl.invPnl #pnlB .buildRow .btn{min-height:38px;padding:6px 14px}
#pnl.invPnl #pnlB .stats{display:flex;flex-wrap:wrap;gap:2px 16px;font-size:12px}
#pnl.invPnl #pnlB .stats b{display:inline;font-size:15px;margin-right:4px}
@media (max-height:500px){#pnl.invPnl #pnlB .buildHint{display:none}
 #pnl.invPnl #pnlB .li .btn{min-height:36px;padding:5px 12px}}
#pnlB .kv>*{padding:7px 10px;border-radius:9px;background:rgba(0,0,0,.22)}
#pnlB input[type=text],#pnlB input[type=search],#pnlB input[type=number],#pnlB select,#pnlB textarea{min-height:44px;padding:9px 12px;border-radius:11px;border:1px solid rgba(214,166,72,.45);background:rgba(10,6,4,.75);color:#f4e7c9;font-size:16px}
#pnlB input[type=range]{accent-color:#e2b04d;min-height:32px}
#pnlB input[type=checkbox],#pnlB input[type=radio]{width:22px;height:22px;accent-color:#e2b04d;vertical-align:-6px;margin-right:7px}
#pnlB label{cursor:pointer}
#pnlB ::-webkit-scrollbar{width:9px;height:9px}
#pnlB ::-webkit-scrollbar-thumb{background:rgba(214,166,72,.45);border-radius:6px}
#pnlB ::-webkit-scrollbar-track{background:rgba(0,0,0,.25)}
/* huvudmenyn även stående mobil: stora tydliga rutor */
#pnlB .mtg{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
#pnlB .mtg>.mt{min-height:92px;border-radius:14px;border:1px solid rgba(214,166,72,.38);background:linear-gradient(160deg,rgba(255,226,170,.10),rgba(0,0,0,.25));color:#f4e7c9;font-weight:700;cursor:pointer}
#pnlB .mtg>.mt:active{transform:scale(.97)}
#pnlB .menuCategories{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}
#pnlB .menuCategories button{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid rgba(214,166,72,.35);background:rgba(20,13,8,.7);color:#d8c7a2;font-weight:700;cursor:pointer}
#pnlB .menuCategories button[aria-pressed=true]{background:linear-gradient(135deg,#c08a2e,#8a5a1c);color:#fff;border-color:#e2b04d}
#pnlB .spcard{border-radius:13px;border:1px solid rgba(214,166,72,.3);background:rgba(255,226,170,.05);padding:10px 12px}
#pnlB .cell{border-radius:11px}
@media (max-width:560px){#pnlB{padding:10px 10px 14px}#pnlB .btn,#pnlB .row button{min-height:46px}}
@media (prefers-reduced-motion:reduce){#pnlB .btn,#pnlB .mtg>.mt{transition:none}}

/* v677 menyfix: tomt innehåll + klippt sidomeny (Robins skärmbilder) */
#pnlB .menuCategories~.mg,#pnlB .menuCategories~.mtg:not(.menuActive){display:none!important}
#pnlB.uiSide>.uiNav{overflow-x:hidden;min-width:0}
#pnlB.uiSide>.uiNav button{min-width:0;white-space:normal;line-height:1.2;overflow-wrap:anywhere;flex:none}
#pnlB.uiSide>.uiNav>.tabs,#pnlB.uiSide>.uiNav>.menuCategories{flex:none;min-width:0}
#pnlB.uiSide>.uiNav>.uiNavExtra{flex:none;max-width:100%;overflow:hidden;overflow-wrap:anywhere}
#pnlB.uiSide>.uiMain{min-width:0}
#pnlB.uiSide .cpaper .cslot{font-size:8.5px;line-height:1.1;text-align:center;padding:2px;white-space:normal;overflow-wrap:normal;word-break:normal}
#pnlB.uiSide>.uiNav>.uiNavExtra{position:sticky;bottom:0;background:rgba(20,13,8,.96);z-index:1}
#pnlB .cmid .row button{min-width:0;flex:1 1 auto;font-size:13px;padding:0 6px}
#pnlB canvas{max-width:100%}
@media (max-height:500px){
 #pnl.panel>header{padding:6px 12px 4px}
 #pnlT{font-size:18px}
 #pnlB{padding:8px 10px 10px}
 #pnlB.uiSide>.uiNav button{min-height:36px;font-size:13px}
 .panel.bagPnl .bagR .row button{min-height:32px}
 #pnlB .mtg>.mt{min-height:78px}
}

/* v683 karaktär/väska-upplägg (Robins skärmbilder): buren utrustning syns,
   ikoner klipps inte, buildraden kläms inte till 0 px */
#pnlB .cslot{display:grid;align-content:center;justify-items:center;gap:1px;padding:3px 2px;overflow:hidden}
#pnlB .cslot>.iicon{display:block;width:min(38px,90%)!important;height:auto!important;aspect-ratio:1}
#pnlB .cslot .cellStat{display:none}
#pnlB .cslot .cellBase{display:none;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px;line-height:1.15}
#pnlB .cslot .slotLab{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px;line-height:1.15;color:#c9b58c}
@media (min-width:1000px){#pnlB .cslot .cellBase{display:block}}
#pnlB.uiSide>.uiMain>.cwin>.cpaper{grid-template-columns:clamp(56px,7.5vw,78px) minmax(0,1fr) clamp(56px,7.5vw,78px)}
#pnlB.uiSide .cpaper .cslot:has(.cslotIcon)>*{display:grid}
#pnlB .cstats .crow2{line-height:1.35;padding:1px 0}
#pnlB .cbox{padding:5px 10px 6px}
#pnlB .cil{font-size:22px;line-height:1.15}
/* väskrutnätet: fast radhöjd så cellerna aldrig klipper ikon/text */
#pnlB .grid.bag{grid-auto-rows:76px;align-content:start}
#pnlB .grid.bag .cell{gap:1px;padding:4px 3px}
#pnlB .grid.bag .cell .iicon{width:34px!important;height:34px!important}
#pnlB .grid.bag .cell .cellBase{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:1.15}
#pnlB .grid.bag .cell .cellStat{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;line-height:1.15}
/* buildraden: kompakt i väskan, aldrig ihopklämd */
@media (orientation:landscape) and (max-height:600px){
 #pnlB .bagR .srch{height:38px;min-height:38px}
 #pnlB .bagR>.row .btn{height:36px;min-height:36px}
 .panel.bagPnl #pnlB>.row .btn{height:36px;min-height:36px}
 #pnlB .buildRow.inBag{max-width:100%}
 #pnlB .buildRow.inBag .btn{flex:none}
}

@media (orientation:landscape) and (max-height:600px){
 .panel.bagPnl .bagR .srch{height:38px;min-height:38px}
 #pnlB .bagR>.row .btn{min-height:36px}
 #pnlB .uiPg{padding:2px 0}#pnlB .uiPg button{height:30px;width:44px}
 #pnlB .grid.bag{grid-auto-rows:64px}
 #pnlB .grid.bag .cell .iicon{width:28px!important;height:28px!important}
 .panel.bagPnl #pnlB>.row{margin:2px 0 0}
 .panel.bagPnl #pnlB>.row .btn{min-height:36px}
 #pnlB .buildRow.inBag{gap:4px;font-size:13px}
 #pnlB .buildRow.inBag .btn{padding:2px 8px;font-size:13px}
 .panel.bagPnl .bagR>h3{padding-right:178px}
}

.panel.bagPnl #pnlB .cslot>.iicon{width:min(25px,88%)!important}
.panel.bagPnl .bagR{position:relative}
#pnlB .buildRow.inBag{position:absolute;top:0;right:0;margin:0}
#pnlB .buildRow.inBag .btn{min-height:32px;padding:2px 10px}
.panel.bagPnl .bagR>h3{padding-right:196px;min-height:32px}
#pnlB .rotB{gap:6px;justify-content:center;flex-wrap:nowrap}
#pnlB .rotB .btn{min-height:38px;padding:4px 12px;white-space:nowrap}
@media (orientation:portrait){.panel.bagPnl #pnlB .cslot .slotLab{display:none}.panel.bagPnl #pnlB .cslot>.iicon{width:min(22px,88%)!important}}

#pnlB .buildRow{flex:none;margin:2px 0 8px}
#pnlB .buildRow.inBag{margin:0 0 4px;gap:6px;flex-wrap:nowrap}
#pnlB .buildRow.inBag .btn{min-height:36px;padding:4px 12px}
#pnlB .buildRow.inBag .buildHint{display:none}
.panel.bagPnl .bagR>h3{margin:0 0 2px}
@media (orientation:landscape) and (max-height:600px){
 .panel.bagPnl .bagR>.row{flex-wrap:nowrap;margin:4px 0 0}
 .panel.bagPnl .bagR>.row .btn{flex:1 1 0;min-width:0;min-height:36px;padding:0 4px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .panel.bagPnl .bagR .srch{min-height:38px;padding:6px 10px}
 #pnlB .grid.bag{grid-auto-rows:72px}
 #pnlB .cstats .crow2{font-size:12.5px;line-height:1.3}
}

/* v696 ALLA menyer: max synligt + clean, inga tomma sidor (Robin 23:45).
   Pagineringen är avstängd nedan — allt scrollar, inget göms på sida 2.
   Tätare rader, listor i kolumner när bredden räcker, bredare panel. */
@media (min-width:640px){#pnl.panel.uiPanel,#pnl.panel.bagPnl{width:min(97vw,1020px)}}
#pnlB .list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:6px}
#pnlB .list>.li:only-child{grid-column:1/-1}
#pnlB .kv{grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))}
#pnlB .li,#pnlB .list .row{padding:7px 10px}
#pnlB h3{margin:11px 0 5px}
#pnlB h2{margin:10px 0 4px}
#pnlB .tabs{position:sticky;top:-8px;z-index:3;background:rgba(20,13,8,.94);padding:6px 2px;margin:0 0 8px;border-radius:0 0 12px 12px}
#pnlB.uiSide .tabs{position:static;background:none;padding:0}
#pnlB .spgrid{grid-template-columns:repeat(auto-fill,minmax(min(100%,185px),1fr));gap:7px}
#pnlB .mtg{grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
#pnlB .mtg>.mt{min-height:82px}
#pnlB .btn,#pnlB .row button{min-height:42px;padding:7px 14px}
@media (max-height:500px){
 #pnlB{padding:6px 10px 8px;font-size:13.5px}
 #pnlB .btn,#pnlB .row button{min-height:36px;padding:5px 12px}
 #pnlB .tabs button,#pnlB .menuCategories button{min-height:36px;padding:5px 12px}
 #pnlB .li,#pnlB .list .row{padding:5px 8px}
 #pnlB h3{margin:8px 0 4px;font-size:13px}
 #pnlB .mtg>.mt{min-height:68px}
 #pnlB.uiSide>.uiMain{gap:5px}
 #pnlB .spbar .spslot{min-height:38px}
 #pnlB.uiSide>.uiMain:has(>.spbar)>p.small{display:none}
 #pnlB .buildRow{margin:0}
}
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
 if(ok&&pnlK==='ar1')arena();
 if(!ok||!sideOk())return null;
 if(pnlK==='spb')spbNav();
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
const LISTSEL='.list, .mtg, .spgrid, .kv, .grid';
const vis=e=>e.nodeType===1&&!e.classList.contains('uiPg')&&getComputedStyle(e).display!=='none';
function items(box){
 const out=[];
 for(const c of box.children){if(!vis(c)||c.classList.contains('uiPin')||c.matches('.tabs,.menuCategories,.spbar'))continue;
  if(c.matches(LISTSEL)&&c.children.length>=2){let row=null,top=null;
   for(const k of c.children){if(!vis(k))continue;const r=k.getBoundingClientRect();if(top===null||Math.abs(r.top-top)>2){row={els:[k],top:r.top,bot:r.bottom,box:c};out.push(row);top=r.top}else{row.els.push(k);row.bot=Math.max(row.bot,r.bottom)}}}
  else{const r=c.getBoundingClientRect();out.push({els:[c],top:r.top,bot:r.bottom,head:/^H[1-6]$/.test(c.tagName)||c.classList.contains('mg')})}}
 return out;
}
function paginate(box,extra){
 /* v696: ingen paginering i någon meny (Robin 23:45) — den gömde rader
    på sida 2+ och gav tomma sidor (spellbok 1/9, uppdateringar 1/18,
    talanger 1/11). Allt scrollar i stället, max synligt direkt. */
 return;
 if(!box)return;extra=extra||0;
 /* v694: topplistan (raidlb) har egen bläddring (tlbPaged, pilar) —
    paginera den inte ovanpå, då hamnade alla rader på sida 2 och
    Spelare/Arena-flikarna såg tomma ut (Robin 2026-12-23 22:19) */
 if(pnlK==='raidlb')return;
 /* v695: väskpanelen (Talanger/Förmågeträd/Material/…) pagineras
    inte — Build-raden + stats tog hela sida 1 i liggande mobil
    (1/11 med 0 talangrader synliga, Robin 2026-12-23 22:52).
    Innehållet scrollar i stället, allt nås utan tomma sidor. */
 if(pnlK==='inv')return;
 for(const e of box.querySelectorAll('.uiHide'))e.classList.remove('uiHide');
 for(const b of box.querySelectorAll('.uiPg'))b.remove();
 if(box.scrollHeight<=box.clientHeight+2)return;
 const its=items(box);if(its.length<2)return;
 const pinH=[...box.children].filter(c=>c.classList.contains('uiPin')&&vis(c)).reduce((a,c)=>a+c.offsetHeight+8,0);
 const avail=Math.max(60,box.clientHeight-44-pinH-extra);
 /* v677: ett enda block högre än sidan (karaktär/karta i stående mobil)
    ska scrollas, inte pagineras — annars blir sida 1 tom med bara flikar */
 if(its.some(it=>it.bot-it.top>avail))return;
 const pages=[];let cur=[],start=null;
 for(const it of its){if(start===null)start=it.top;
  if(cur.length&&it.bot-start>avail&&!cur.every(x=>x.head)){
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
 // en andra gång om sidan ändå inte ryms (marginaler/mellanrum som inte syns i mätningen)
 const ov=box.scrollHeight-box.clientHeight;if(ov>2&&!extra){paginate(box,ov+4);return}
 if(!box._uiSw){box._uiSw=1;let sx=null,sy=0;box.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY},{passive:true});
  box.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;const b=box.querySelector(':scope>.uiPg');if(b&&b._pg&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)b._pg(dx<0?1:-1)},{passive:true})}
}
// arenan: "mot bot" och "mot spelare" som två kort sida vid sida (rubrikerna avgör var avsnitten hamnar)
function arena(){
 if(pnlB.querySelector('.uiArena'))return;
 const secs=[];let cur=null;
 for(const c of [...pnlB.children]){if(c.tagName==='H3'){cur={h:c.textContent,els:[c]};secs.push(cur)}else if(cur)cur.els.push(c)}
 if(secs.length<2)return;
 const bot=document.createElement('section'),pvp=document.createElement('section');
 bot.innerHTML='<h2>Mot bot</h2>';pvp.innerHTML='<h2>Mot spelare</h2>';
 for(const x of secs){const isBot=/pve|bot|öva/i.test(x.h);(isBot?bot:pvp).append(...x.els)}
 const g=document.createElement('div');g.className='uiArena';g.append(bot,pvp);
 const first=pnlB.querySelector(':scope>h3');pnlB.insertBefore(g,first||null);
}
// spellboken: kategorierna (Healing, Damage …) blir flikar i sidomenyn, en kategori visas i taget
function spbNav(){
 const heads=[...pnlB.children].filter(c=>c.tagName==='H3'&&c.nextElementSibling&&c.nextElementSibling.classList.contains('spgrid'));
 if(heads.length<2)return;
 for(const h of pnlB.querySelectorAll(':scope>h3'))if(/^Alla förmågor$/.test(h.textContent))h.remove();
 if(spbCat>=heads.length)spbCat=0;
 const nav=document.createElement('div');nav.className='tabs';
 heads.forEach((h,i)=>{const b=document.createElement('button');b.type='button';b.textContent=h.textContent+' ('+h.nextElementSibling.children.length+')';b.setAttribute('aria-pressed',String(i===spbCat));
  b.onclick=()=>{spbCat=i;renderPnl()};nav.append(b);
  h.classList.toggle('uiCat',i!==spbCat);h.nextElementSibling.classList.toggle('uiCat',i!==spbCat)});
 pnlB.prepend(nav);
}
function pinSpb(box){const bar=box.querySelector(':scope>.spbar');if(!bar)return;bar.classList.add('uiPin');const h=bar.previousElementSibling;if(h&&h.tagName==='H3')h.classList.add('uiPin');const f=box.firstElementChild;if(f&&f.tagName==='P')f.classList.add('uiPin');const l=box.lastElementChild;const nav=pnlB.querySelector(':scope>.uiNav');if(l&&l.classList.contains('row')){if(nav){const sp=document.createElement('div');sp.style.cssText='flex:1 1 auto;min-height:8px';l.classList.add('uiNavExtra');nav.append(sp,l)}else l.classList.add('uiPin')}}
function mapFit(main){
 const c=main&&main.querySelector(':scope>canvas');if(!c||!c.width)return;
 const other=[...main.children].filter(x=>x!==c&&getComputedStyle(x).display!=='none').reduce((a,x)=>a+x.offsetHeight+8,0);
 const cs=getComputedStyle(main),padX=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0),padY=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0);
 const W=main.clientWidth-padX-4,H=main.clientHeight-padY-other-4,k=Math.min(W/c.width,H/c.height);if(!(k>0))return;
 c.style.objectFit='';c.style.maxWidth='none';c.style.maxHeight='none';c.style.width=Math.floor(c.width*k)+'px';c.style.height=Math.floor(c.height*k)+'px';c.style.flex='none';
}
function bagPage(){
 return; /* v696: väskan scrollar, ingen sidbläddring som gömmer föremål */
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
/* många flikar i sidomenyn (t.ex. spellbokens kategorier): krymp knapparna så alla syns */
function tight(){const n=pnlB.querySelector(':scope>.uiNav');if(!n)return;n.classList.remove('uiTight','uiTight2');if(n.querySelectorAll('button').length>6)n.classList.add('uiTight');if(n.querySelectorAll('button').length>8||innerHeight<500&&n.querySelectorAll('button').length>5)n.classList.add('uiTight2');
 const ov=()=>[n,...n.children].some(e=>e.scrollHeight>e.clientHeight+2);
 if(ov()){n.classList.add('uiTight');if(ov())n.classList.add('uiTight2')}}
function apply(){
 if(busy||!pnlK||pnl.hidden)return;busy=1;
 try{
  const main=side();
  if(SKIP.has(pnlK))return;
  requestAnimationFrame(()=>{try{
   if(pnl.classList.contains('bagPnl'))bagPage();else if(pnlK==='map'){if(main)main.classList.add('uiMapMain');mapFit(main||pnlB);if(!main)paginate(pnlB)}else if(!(main&&main.querySelector(':scope>.cwin'))){if(pnlK==='spb')pinSpb(main||pnlB);paginate(main||pnlB)}
   tight();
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
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#pnlB .uiNav button, #pnlB .menuCategories button');if(b&&!SKIP.has(pnlK))requestAnimationFrame(()=>{try{paginate(pnlB.querySelector(':scope>.uiMain')||pnlB)}catch(e){}})},true);
// tangentbord på PC: piltangenter byter sida
addEventListener('keydown',e=>{if(!pnlK||pnl.hidden||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;
 const bar=pnlB.querySelector('.uiPg');if(!bar||!bar._pg)return;if(e.key==='ArrowRight'){bar._pg(1);e.preventDefault()}else if(e.key==='ArrowLeft'){bar._pg(-1);e.preventDefault()}});
let rz=0,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(Math.abs(innerWidth-lw)<40)return;lw=innerWidth;if(pnlK&&!pnl.hidden&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))renderPnl()},250)}); // bara vid vridning/ny bredd, inte när tangentbordet fälls upp
window.uiApply=apply;window.uiPaginate=paginate;
})();

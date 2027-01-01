/* Mörkervalv · lindbyn.js — Lindbyn startzon: by, questkedja, introfilm, levande by
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* ================= Lindbyn · ny startzon steg 1 (Robin 2026-12-11) =================
   Mysig skogsby nivå 1-20: grusvägar, buskar, gamla hus man kan gå in i,
   folk som bor där och känner alla. Quest/intro = steg 2-3. */
ZN.lindbyn='Lindbyn';PCOL.lindbyn='#7ad06a';ZLV.lindbyn=[1,20];ZMOB.lindbyn=[4,0,1];
ZTIER.lindbyn=0;DECOR.lindbyn='barr';RARES.lindbyn=['Vargkungen Gråtand','Den gamla björnen Morra'];
PAL.lindbyn={f:['#3d5a2e','#406032','#3a552b','#436534'],w:['#3d5a2e','#3a552b','#416032','#38522a'],top:'#5a7a42',face:'#1e2e16',fog:.08,wat:'#2a5a6a'};
const LIND_HOUSES=[
 [91,92,8,6,'Astas bageri'],[110,91,10,7,'Borgmästarens hus'],[90,113,10,5,'Smedjan'],
 [110,111,11,7,'Värdshuset Linden'],[83,108,6,5,'Ylvas örtstuga'],[123,108,6,5,'Jägaren Björns stuga'],
 [97,82,6,4,'Majas hus'],[109,125,6,4,'Den övergivna stugan']];
const LIND_NPC=[
 ['Mormor Asta','folk',100,100,3,['Åh, en ny själ i Lindbyn! Kom, du ser hungrig ut.','Brödet är varmt än. Torvald säger att det doftar ända till smedjan.','Maja har tappat bort Plupp igen, stackars liten. Hunden älskar skogsbrynet.','Alla känner alla här, kära du. Snart känner vi dig också.']],
 ['Borgmästare Lind','folk',109,100,3,['Välkommen till Lindbyn. Jag är Lind, borgmästare — och lindträdet där är äldre än oss alla.','Vargarna har blivit djärvare i höst. Björn håller koll, men jag sover ändå dåligt.','När du är redo väntar Kronstad bortom portalen. Men ingen brådska.','Ebbe berättar historier vid brunnen. Hälften är sanna, tror jag.']],
 ['Jägaren Björn','folk',120,110,4,['...Du går tyst. Bra.','Vargspår vid norra staketet i morse. Flocken växer.','Plupp? Hunden följer alltid doften av Astas bröd. Kolla skogsbrynet.','Skogen ger, skogen tar. Respektera den så respekterar den dig.']],
 ['Lilla Maja','folk',101,90,3,['Har du sett Plupp? Han är liten och brun och jättesnäll!','Plupp sprang mot skogen när åskan gick. Jag ropar och ropar...','Mormor Asta säger att Plupp alltid kommer tillbaka. Men tänk om inte?','Om du hittar Plupp får du min finaste sten. Den glittrar!']],
 ['Smeden Torvald','folk',100,110,3,['Hör du hammaren? Det är Lindbyns hjärta, det.','Järnmalm finns i skogen om du letar. Jag betalar bra.','Astas bröd och min eld — byn klarar sig, ska du se.','Vargarna? Låt dem komma. Mina staket håller.']],
 ['Örtkvinnan Ylva','folk',90,110,3,['Läkeört växer där solen når mellan träden. Plocka försiktigt.','Du har resenärens ögon. Skogen kommer att pröva dig, men varsamt först.','Ebbe tror att Valvet drömmer. Jag tror att skogen lyssnar.','Te? Det smakar tallbarr och lugn.']],
 ['Gamle Ebbe','folk',103,104,2,['Sätt dig vid brunnen, unge. Har jag berättat om Valvet?','Under Kronstad sover något gammalt. Nidhögg, viskar de. Jag har hört vingarna.','Lindbyn var här före murarna, före portalerna. Vi minns.','Asta var ung en gång, tro det eller ej. Och jag var... också ung.']],
 ['Värdshusvärden Holger','folk',110,110,3,['Välkommen till Linden! Bästa soppan norr om Kronstad.','Resenärer berättar om demoner och drakar. Här berättar vi om vargar och väder.','Rummet uppe är ledigt. Utsikt över lindträdet ingår.','Betala med guld eller med en bra historia. Båda duger.']]];
GEN11.lindbyn=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,C=105;
 M.fill(1);
 /* bygläntan + ängar */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x-C,(y-C)*1.08);
  if(d<27+Math.sin(Math.atan2(y-C,x-C)*5)*2.5)M[y*N+x]=0}
 /* skogsvägar ut i fyra riktningar + stigar till gläntor */
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
  let x=C,y=C,a=Math.atan2(dy,dx);
  for(let s=0;s<95;s++){a+=(R()-.5)*.14;x+=Math.cos(a);y+=Math.sin(a);
   carve(Math.round(x),Math.round(y),s<30?2:1);
   if(s%22===21)carve(Math.round(x),Math.round(y),4+R()*3|0)}}
 /* damm sydväst om byn */
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-88,y-122)<6)M[y*N+x]=3;
 for(const [x,y] of [[84,118],[92,118],[84,125],[92,125]])Z.fish.push({x:x*T,y:y*T,f:'gadda',cd:0});
 /* husen */
 for(const [x0,y0,w,h,n] of LIND_HOUSES){
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;
  Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
 Z.doors=LIND_HOUSES.map(([x0,y0,w,h,n],i)=>({x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,to:'lindhus:'+i,l:'Gå in · '+n,n,i}));
 Z.labels.push({x:C*T,y:(C-13)*T,t:'Lindbyn'},{x:(C-17)*T,y:(C+14)*T,t:'Dammen'});
 /* brunn + lindträd i mitten (decor + facklor runt) */
 Z.decor.push({x:(C-2)*T,y:(C-2)*T,k:'pil',s:2.2,ph:0},{x:(C+3)*T,y:(C+2)*T,k:'barr',s:1.2,ph:2});
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;Z.torches.push({x:(C+.5+Math.cos(a)*6)*T,y:(C+.5+Math.sin(a)*6)*T,post:1})}
 for(const [x,y] of [[92,96],[118,96],[92,114],[118,114],[105,84],[105,126],[84,105],[126,105]])
  Z.torches.push({x:(x+.5)*T,y:(y+.5)*T,post:1});
 /* buskar/träd: tätt i skogen, glest i byn */
 for(let k=0,tries=0;k<520&&tries<9000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==0)continue;
  const d=Math.hypot(x-C,y-C);
  if(d<24&&R()<.82)continue;
  Z.decor.push({x:(x+.5)*T+(R()-.5)*20,y:(y+.5)*T,k:R()<.75?'barr':'pil',s:.8+R()*.6,ph:R()*6});k++}
 for(let k=0;k<90;k++){const a=R()*6.283,d=4+R()*20;
  const x=Math.round(C+Math.cos(a)*d),y=Math.round(C+Math.sin(a)*d);
  if(M[y*N+x]!==0)continue;
  Z.decor.push({x:(x+.5)*T,y:(y+.5)*T,k:R()<.5?'blomster':'pil',s:.55+R()*.4,ph:R()*6})}
 /* håll de breda vägarna (häst & vagn) fria från decor */
 Z.decor=Z.decor.filter(d=>{const tx=d.x/T,ty=d.y/T;
  if(Math.abs(tx-105.5)<2.2&&ty>74&&ty<137)return false;
  if(Math.abs(ty-105.5)<2.2&&tx>74&&tx<137)return false;
  const rd=Math.hypot(tx-105.5,ty-105.5);if(rd>1.6&&rd<5.4)return false;
  return true});
 /* noder: läkeört + järnmalm (tier 0) */
 for(let k=0,tries=0;k<56&&tries<8000;tries++){
  const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;
  if(M[y*N+x]!==0||Math.hypot(x-C,y-C)<16)continue;
  const ore=k%2===0;Z.nodes.push({x:(x+.5)*T,y:(y+.5)*T,ore,m:ore?'jarn':'lakeort',tier:0,cd:0,v:R()*6});k++}
 /* monster i skogen: vargar (frostvarg-typ), skelett, vandöda — nivå efter avstånd */
 const types=[4,4,4,0,1,2];
 for(let k=0,tries=0;k<95&&tries<12000;tries++){
  const x=3+R()*(N-6)|0,y=3+R()*(N-6)|0;
  if(M[y*N+x]!==0)continue;
  const d=Math.hypot(x-C,y-C);if(d<30)continue;
  if(Z.camps.some(c=>Math.hypot(c.x/T-.5-x,c.y/T-.5-y)<7))continue;
  const lv=Math.max(1,Math.min(20,1+Math.floor((d-30)/3.4)));
  Z.camps.push({id:'lindbyn:'+k,x:(x+.5)*T,y:(y+.5)*T,t:types[R()*types.length|0],lv});k++}
 RARES.lindbyn.forEach((nm,i)=>{
  const a=i*2.4+1,x=Math.round(C+Math.cos(a)*62),y=Math.round(C+Math.sin(a)*62);
  carve(x,y,5);Z.camps.push({id:'lindbyn:r'+i,x:(x+.5)*T,y:(y+.5)*T,t:4,lv:18+i*2,rare:nm})});
 /* Plupp i skogsbrynet */
 const plupp=mkNpc(['Plupp','folk','bask',C+24,C-18,1.5]);
 plupp.lines=['Voff! Voff voff!','*viftar på svansen*','Voff?'];
 Z.npcs.push(plupp);
 /* folket */
 for(const [n,k,x,y,rad,lines] of LIND_NPC){
  const npc=mkNpc([n,k,'bask',x,y,rad]);npc.lines=lines;Z.npcs.push(npc)}
 /* stationer */
 Z.st=[{k:'smith',...P2(96,110.5),n:'Smeden Torvald'},
       {k:'vendor',...P2(96,100.5),n:'Mormor Asta'},
       {k:'alch',...P2(86,114.5),n:'Örtkvinnan Ylva'},
       {k:'kock',...P2(115,109.5),n:'Värdshusvärden Holger'}];
 Z.portals=[]; /* Robin 2026-12-16: ingen portal ut – man lämnar byn med vagnen (LVAGN) */
 Z.wps=[{id:'lindbyn',x:(C+4.5)*T,y:(C+.5)*T,z:'lindbyn'}];
 /* Questmål + sällsynta bestar måste gå att nå (Robin 2026-12-16): flera låg i stängd skog.
    BFS från byn, sen skogsstig från närmaste nåbara ruta till varje mål + liten glänta. */
 {const tg=[[80,80],[130,80],[105,140],[85,72],[125,72],[105,58],[88,118],[112,130],[140,105],[68,105]];
  for(const c of Z.camps)if(c.rare)tg.push([Math.floor(c.x/T),Math.floor(c.y/T)]);
  const reach=()=>{const R2=new Uint8Array(N*N),st=[C*N+C];R2[st[0]]=1;
   while(st.length){const i=st.pop();for(const j of [i-1,i+1,i-N,i+N]){const x=j%N,y=j/N|0;
    if(x<1||y<1||x>=N-1||y>=N-1||R2[j]||M[j]!==0)continue;R2[j]=1;st.push(j)}}return R2};
  for(const [tx,ty] of tg){const R2=reach();if(R2[ty*N+tx]&&M[ty*N+tx]===0)continue;
   let bx=C,by=C,bd=1e9;for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(R2[y*N+x]){const d=(x-tx)**2+(y-ty)**2;if(d<bd){bd=d;bx=x;by=y}}
   const L=Math.ceil(Math.hypot(tx-bx,ty-by));for(let k=0;k<=L;k++)carve(Math.round(bx+(tx-bx)*k/L),Math.round(by+(ty-by)*k/L),1);
   carve(tx,ty,3)}}
 Z.sx=(C+.5)*T;Z.sy=(C+4.5)*T;Z.safe={x:C+.5,y:C+.5,r:26};
};
/* husinteriörer: samma mekanik som Kronstads hus, eget innehåll */
const LIND_IN=[
 {npc:['Mormor Asta',['Kom in, kom in! Ugnens värme räcker åt alla.','Receptet? Det sitter i händerna, kära du, inte på papper.']],f:[['fire',13,4,2],['table',9,7,2],['counter',5,5,4],['sack',4,10],['shelf',3,4,2],['rug',8,9,3]]},
 {npc:['Borgmästare Lind',['Kartan på väggen är äldre än jag. Byn har vuxit runt den.','Te? Asta säger att jag dricker för mycket. Hon har rätt, som vanligt.']],f:[['table',9,7,2],['shelf',4,4,3],['shelf',12,4,3],['rug',8,9,4],['chand',10,7],['chair',7,8],['chair',11,8]]},
 {st:['smith','Smeden Torvald'],f:[['forge',4,4,2],['anvil',8,6],['barrel',15,4],['rack',12,4,2],['crate',4,10]]},
 {st:['kock','Värdshusvärden Holger'],pat:[['Gamle Ebbe','En soppa till, Holger. Och sen berättar jag om draken igen.']],f:[['counter',4,5,5],['fire',13,4,2],['table',5,8,2],['table',10,8,2],['table',14,9,2],['barrel',3,7],['chair',4,8],['chair',9,8]]},
 {st:['alch','Örtkvinnan Ylva'],f:[['cauldron',8,6],['shelf',4,4,3],['shelf',12,4,3],['herbs',4,10],['table',14,8,2]]},
 {npc:['Jägaren Björn',['...Stäng dörren. Värmen rymmer.','Bågen på väggen var min fars. Den har aldrig svikit.']],f:[['bed',4,4],['fire',13,4,2],['table',9,7,2],['rack',12,8,2],['rug',8,9,3]]},
 {npc:['Lilla Maja',['Det här är mitt rum! Plupp sover där, på mattan.','Mamma säger att jag inte får gå till skogen själv. Men Plupp är ju där!']],f:[['bed',4,4],['rug',9,8,3],['table',12,7,2],['shelf',6,4,2]]},
 {f:[['bed',4,4],['table',9,7,2],['crate',14,9],['shelf',12,4,2]]}];
function lindInterior(i){i=Math.max(0,Math.min(LIND_HOUSES.length-1,i|0));
 const H0=LIND_HOUSES[i],D=LIND_IN[i],N=20,M=new Uint8Array(N*N).fill(1),V=new Uint8Array(N*N),R=rng(4000+i);
 for(let k=0;k<N*N;k++)V[k]=R()*4|0;
 for(let y=4;y<=11;y++)for(let x=3;x<=16;x++)M[y*N+x]=0;M[12*N+9]=0;M[12*N+10]=0;
 const Zi={z:'lindhus:'+i,N,M,V,pal:PAL.hus,inside:1,torches:[],portals:[],nodes:[],st:[],labels:[],npcs:[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:10,safe:null,fb:new Set(),furn:[],wl:new Map(),sx:10*T,sy:10.2*T,doors:[]};
 const ox=(H0[0]+Math.floor(H0[2]/2)+.5)*T,oy=(H0[1]+H0[3])*T+10;
 Zi.doors.push({x:10*T,y:12.4*T,to:'lindbyn',ox,oy:oy+T*.9,l:'Gå ut',out:1});
 for(const x of [5,14])Zi.torches.push({x:(x+.5)*T,y:4*T-2});
 Zi.torches.push({x:3*T+4,y:8*T},{x:17*T-4,y:8*T});
 for(const f of D.f){const [k,x,y,w]=f,ww=w||1;Zi.furn.push({k,x,y,w:ww});
  if(!['rug','chand','chair','herbs','net','sack'].includes(k))for(let j=0;j<ww;j++)Zi.fb.add(y*N+x+j)}
 if(D.st){const cnt=Zi.furn.find(f=>f.k==='counter');
  const sx=cnt?cnt.x+cnt.w/2:10,sy=cnt?Math.max(4.5,cnt.y-.4):6.5;
  Zi.st.push({k:D.st[0],x:sx*T,y:sy*T,n:D.st[1]})}
 if(D.npc){const n=mkNpc([D.npc[0],'folk','bask',9.5,6.5,1.2]);n.lines=D.npc[1];Zi.npcs.push(n)}
 for(const [nm,l] of D.pat||[]){const n=mkNpc([nm,'folk','bask',6+Zi.npcs.length*5,9.5,.6]);n.lines=[l];Zi.npcs.push(n)}
 ZN[Zi.z]=H0[4];
 const mm=document.createElement('canvas');mm.width=mm.height=N;
 const c=mm.getContext('2d');c.fillStyle='#1a120c';c.fillRect(0,0,N,N);
 c.fillStyle='#8a6a48';c.fillRect(3,4,14,8);c.fillRect(9,12,2,1);
 c.fillStyle='#4a3424';for(const k of Zi.fb)c.fillRect(k%N,k/N|0,1,1);
 Zi.mm=mm;return Zi}
{const _trL=travel;travel=function(to,o){
 if(typeof to==='string'&&to.startsWith('lindhus:')&&!ZONES[to])ZONES[to]=lindInterior(+to.slice(8));
 return _trL.apply(this,arguments)}}
{const _udL=useDoor;useDoor=function(d){
 if(d.out&&d.to==='lindbyn'){if(portalCd>0)return;travel('lindbyn',{x:d.ox,y:d.oy});resize();snd('coin');return}
 return _udL.apply(this,arguments)}}
/* portal i Kronstad till Lindbyn */
{const _pgL=postGen;postGen=function(Zn){const r=_pgL.apply(this,arguments);
 try{if(Zn&&Zn.z==='stad'&&!Zn.lindP){Zn.lindP=1;
  /* portalen ersatt av en vagn (Robin 2026-12-16), se LVAGN */
  Zn.labels.push({x:46.5*T,y:30.4*T,t:'Vagn till Lindbyn · nivå 1-20'})}}catch(e){}
 return r}}
/* nya hjältar börjar i Lindbyn; befintliga påverkas inte */
{const _nhL=newHero;newHero=function(){const h=_nhL.apply(this,arguments);
 h.loc={z:'lindbyn',x:105.5*T,y:109.5*T};h.lstart=1; /* lstart: lämnar Lindbyn bara med vagnen tills byn är klar */
 if(!h.wps.includes('lindbyn'))h.wps.push('lindbyn');
 return h}}
{const _bgL=begin;begin=function(h){
 /* Robin 2026-12-16: platsen måste läsas FÖRE inner-begin – den kör travel('stad') + save() som skriver över h.loc */
 const l0=h&&h.loc?{z:h.loc.z,x:h.loc.x,y:h.loc.y}:null;
 const r=_bgL.apply(this,arguments);
 try{const l=l0;if(l&&h)h.loc=l;
  if(l&&(l.z==='lindbyn'||String(l.z).startsWith('lindhus:'))&&Z&&Z.z!==l.z)
   travel(l.z,{x:num(l.x,105.5*T),y:num(l.y,109.5*T)})}catch(e){}
 return r}}

/* ================= Lindbyn polish: sagohus + golden hour (Robin 20:49) =================
   Gulligare hus, ingen dimma inomhus, soluppgångsljus, finare vägar/brunn. */
PAL.lindbyn={f:['#55703a','#5a783e','#506a35','#5f7f42'],w:['#55703a','#506a35','#5a783e','#4c6533'],top:'#7a9a52',face:'#2e4420',fog:.02,wat:'#3a7a8a'};
const LIND_STYLE=[
 {wall:'#f6dfae',roof:'#c2531f',door:'#7a4a26',acc:'#c96f4a',sc:1},
 {wall:'#e9e4f2',roof:'#46618f',door:'#4a3a5a',acc:'#d9a441',sc:1.22},
 {wall:'#d9b98c',roof:'#5e3d22',door:'#3a2a1e',acc:'#8d949c',sc:.72},
 {wall:'#f2cf8e',roof:'#93301f',door:'#5a2e1e',acc:'#3f8f4f',sc:1.38,floors:3},
 {wall:'#cfe6b4',roof:'#3e7a3e',door:'#2f5a2f',acc:'#7ab86a',sc:.8},
 {wall:'#b98d5f',roof:'#6e4c26',door:'#4a3420',acc:'#5a7a3a',sc:.8},
 {wall:'#f6c3d0',roof:'#d1567a',door:'#8a4a5a',acc:'#e88aa0',sc:.74},
 {wall:'#aaa294',roof:'#4e4e54',door:'#3e3a34',acc:'#6a7a5a',sc:.7,dead:1}];
function lindWin(x,y,w,h,S,lit){
 g.fillStyle='rgba(255,190,90,.35)';g.beginPath();g.ellipse(x+w/2,y+h/2,w*.95,h*.95,0,0,7);g.fill();
 g.fillStyle='#fff6e0';g.fillRect(x-3,y-3,w+6,h+6);
 g.fillStyle=lit?'#ffd98a':'#3a4450';g.fillRect(x,y,w,h);
 g.strokeStyle='#6b4a2e';g.lineWidth=2.5;g.strokeRect(x,y,w,h);
 g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.moveTo(x,y+h/2);g.lineTo(x+w,y+h/2);g.stroke();
 g.fillStyle='#7a4a26';g.fillRect(x-4,y+h+3,w+8,8);
 const cols=['#e86a8a','#f2d04a','#ffffff','#c96ae8'];
 for(let k=0;k<5;k++){g.fillStyle='#4a7a3a';g.beginPath();g.arc(x+4+k*(w-8)/4,y+h+2,5,0,7);g.fill();
  g.fillStyle=cols[k%4];g.beginPath();g.arc(x+4+k*(w-8)/4,y+h-1,3,0,7);g.fill()}
}
function lindHouse(i,tm){
 const H0=LIND_HOUSES[i],S=LIND_STYLE[i];
 const x=H0[0]*T-8,wd=H0[2]*T+16,base=(H0[1]+H0[3])*T+8,sc=S.sc||1,
  wallTop=base-196*sc*.68,roofTop=base-340*sc*.68,cx=x+wd/2; /* lägre hus, Robin 2027-01-01 */
 g.save();if(S.dead){g.translate(cx,base);g.rotate(-.022);g.translate(-cx,-base)}
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();
 g.moveTo(x+12,base);g.lineTo(x+wd-8,base);g.lineTo(x+wd-92,base+36);g.lineTo(x-80,base+36);g.closePath();g.fill();
 const wg=g.createLinearGradient(x,wallTop,x+wd,base);
 wg.addColorStop(0,S.wall);wg.addColorStop(.75,S.wall);wg.addColorStop(1,'#ffe3ae');
 g.fillStyle=wg;g.fillRect(x,wallTop,wd,base-wallTop);
 g.fillStyle='rgba(107,74,46,.85)';
 g.fillRect(x,wallTop,wd,7);g.fillRect(x,base-8,wd,8);g.fillRect(x,(wallTop+base)/2-3,wd,6);
 for(let k=0;k<=4;k++)g.fillRect(x+k*wd/4-3,wallTop,6,base-wallTop);
 g.fillStyle=S.wall;g.beginPath();g.moveTo(x+26,wallTop);g.lineTo(cx,roofTop+52);g.lineTo(x+wd-26,wallTop);g.closePath();g.fill();
 g.strokeStyle='rgba(107,74,46,.7)';g.lineWidth=4;g.beginPath();
 g.moveTo(cx,roofTop+52);g.lineTo(cx,wallTop);g.moveTo(x+26,wallTop);g.lineTo(x+wd-26,wallTop);g.stroke();
 g.fillStyle='#fff6e0';g.beginPath();g.arc(cx,wallTop-42,17,0,7);g.fill();
 g.fillStyle=S.dead?'#3a4450':'#ffd98a';g.beginPath();g.arc(cx,wallTop-42,13,0,7);g.fill();
 g.strokeStyle='#6b4a2e';g.lineWidth=2.5;g.beginPath();
 g.moveTo(cx-13,wallTop-42);g.lineTo(cx+13,wallTop-42);g.moveTo(cx,wallTop-55);g.lineTo(cx,wallTop-29);g.stroke();
 const rg=g.createLinearGradient(x,roofTop,x+wd,wallTop);
 rg.addColorStop(0,S.roof);rg.addColorStop(1,'#e89a5a');
 g.fillStyle=rg;g.beginPath();
 g.moveTo(x-22,wallTop+6);g.lineTo(cx,roofTop);g.lineTo(x+wd+22,wallTop+6);
 g.lineTo(x+wd-8,wallTop+26);g.lineTo(cx,roofTop+34);g.lineTo(x+8,wallTop+26);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;
 for(let r=1;r<=4;r++){const yy=roofTop+34+r*24,half=(wd/2+16)*(yy-roofTop)/(wallTop+6-roofTop);
  g.beginPath();g.moveTo(cx-half,yy);g.lineTo(cx+half,yy);g.stroke();
  for(let k=-4;k<=4;k++){const xx=cx+k*half/4.5;g.beginPath();g.arc(xx,yy,half/9,0,Math.PI);g.stroke()}}
 g.fillStyle='rgba(255,220,160,.85)';g.fillRect(cx-4,roofTop-3,8,10);
 const chx=x+wd*.72,chy=roofTop+58;
 g.fillStyle='#9a6a58';g.fillRect(chx,chy-46,26,58);
 g.fillStyle='#7a5040';g.fillRect(chx-3,chy-52,32,9);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(chx,chy-30,26,3);g.fillRect(chx,chy-14,26,3);
 if(!S.dead)for(let k=0;k<5;k++){const p=((tm*.14+k/5)%1);
  g.fillStyle='rgba(255,246,235,'+(.5*(1-p))+')';g.beginPath();
  g.arc(chx+13+Math.sin(tm+k*2)*6-p*34,chy-58-p*74,7+p*17,0,7);g.fill()}
 const wy1=wallTop+34*sc,wy2=base-118*Math.min(sc,1.15);
 if(S.floors===3){lindWin(x+wd*.14,(wy1+wy2)/2,34,42,S,!S.dead);
  lindWin(x+wd*.80-34,(wy1+wy2)/2,34,42,S,!S.dead)}
 lindWin(x+wd*.14,wy1,34,42,S,!S.dead);
 lindWin(x+wd*.80-34,wy1,34,42,S,!S.dead);
 lindWin(x+wd*.13,wy2,36,46,S,!S.dead);
 lindWin(x+wd*.81-36,wy2,36,46,S,!S.dead);
 const dcx=(H0[0]+Math.floor(H0[2]/2)+.5)*T,dx=dcx-24,dw=48,dh=86,dy=base-dh; /* dörr centrerad i öppningen, inte husets mitt (Robin 2026-12-27) */
 g.fillStyle='#fff6e0';g.beginPath();g.moveTo(dx-5,base);g.lineTo(dx-5,dy+18);
 g.quadraticCurveTo(dcx,dy-16,dx+dw+5,dy+18);g.lineTo(dx+dw+5,base);g.closePath();g.fill();
 g.fillStyle=S.door;g.beginPath();g.moveTo(dx,base);g.lineTo(dx,dy+18);
 g.quadraticCurveTo(dcx,dy-8,dx+dw,dy+18);g.lineTo(dx+dw,base);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=2;
 for(let k=1;k<4;k++){g.beginPath();g.moveTo(dx+k*dw/4,dy+12);g.lineTo(dx+k*dw/4,base);g.stroke()}
 g.fillStyle='#ffd34d';g.beginPath();g.arc(dx+dw-10,base-42,4,0,7);g.fill();
 g.fillStyle='#b8a888';g.beginPath();g.ellipse(dcx,base+6,40,9,0,0,7);g.fill();
 g.fillStyle='#cbb894';g.beginPath();g.ellipse(dcx,base+15,30,7,0,0,7);g.fill();
 if(!S.dead){const lx=dx+dw+22,ly=dy+26;
  g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(lx,ly,26+Math.sin(tm*5+i)*3,0,7);g.fill();
  g.fillStyle='#3a2a1e';g.fillRect(lx-6,ly-10,12,18);g.fillStyle='#ffd98a';g.fillRect(lx-4,ly-7,8,12)}
 for(let k=0;k<7;k++){const bx=x+18+k*(wd-36)/6;if(Math.abs(bx-dcx)<44)continue;
  g.fillStyle=k%2?'#4a7a3a':'#557f3e';g.beginPath();g.arc(bx,base-4,15,0,7);g.arc(bx+11,base-1,11,0,7);g.fill();
  const cols=['#e86a8a','#f2d04a','#ffffff'];
  for(let j=0;j<4;j++){g.fillStyle=cols[(k+j)%3];g.beginPath();
   g.arc(bx-8+j*6,base-10+((k*7+j*5)%9),2.6,0,7);g.fill()}}
 g.fillStyle='#e8dcc2';
 for(const dir of[-1,1])for(let k=0;k<5;k++){const fx2=cx+dir*(wd/2+16+k*22);
  g.fillRect(fx2-3,base-30,6,32);g.beginPath();g.moveTo(fx2-4,base-30);g.lineTo(fx2,base-40);g.lineTo(fx2+4,base-30);g.fill()}
 g.strokeStyle='#d8c8a8';g.lineWidth=4;g.beginPath();
 g.moveTo(cx-wd/2-110,base-18);g.lineTo(cx-wd/2-8,base-18);
 g.moveTo(cx+wd/2+8,base-18);g.lineTo(cx+wd/2+110,base-18);g.stroke();
 if(S.dead){g.fillStyle='rgba(74,110,58,.8)';
  for(let k=0;k<26;k++){const px=x+((k*53)%wd),py=wallTop+((k*37)%(base-wallTop));
   g.beginPath();g.arc(px,py,7+(k%4)*2,0,7);g.fill()}}
 g.restore();
}
function lindWell(tm){
 const cx=105.5*T,cy=106.6*T;
 g.save();g.translate(cx,cy);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(-34,16,74,17,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-7,-150,14,150);
 g.strokeStyle='#5a4030';g.lineWidth=9;g.beginPath();
 g.moveTo(0,-120);g.lineTo(-52,-168);g.moveTo(0,-132);g.lineTo(48,-180);g.moveTo(0,-104);g.lineTo(-30,-150);g.stroke();
 const sway=Math.sin(tm*1.1)*3;
 for(const [ox,oy,r,c] of [[-58,-186,58,'#5f8a3e'],[52,-196,62,'#6a9444'],[0,-226,72,'#74a04a'],[-26,-160,46,'#86ac52'],[34,-158,44,'#7aa24c']]){
  g.fillStyle=c;g.beginPath();g.arc(ox+sway,oy,r,0,7);g.fill()}
 g.fillStyle='rgba(255,214,130,.5)';
 for(let k=0;k<16;k++){g.beginPath();g.arc(38+((k*29)%70)+sway,-238+((k*41)%86),7,0,7);g.fill()}
 g.fillStyle='#f2d98a';
 for(let k=0;k<20;k++){g.beginPath();g.arc(-84+((k*47)%168)+sway,-244+((k*31)%104),2.6,0,7);g.fill()}
 g.fillStyle='#8a8078';g.beginPath();g.ellipse(0,0,52,22,0,0,7);g.fill();
 g.fillStyle='#a89c90';g.beginPath();g.ellipse(0,-7,52,22,0,0,7);g.fill();
 g.fillStyle='#2a4a5a';g.beginPath();g.ellipse(0,-8,40,15,0,0,7);g.fill();
 g.fillStyle='rgba(255,220,160,.65)';g.beginPath();g.ellipse(12,-11,20,6,0,0,7);g.fill();
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;
 for(let k=0;k<8;k++){const a=k/8*Math.PI*2;g.beginPath();
  g.moveTo(Math.cos(a)*40,-8+Math.sin(a)*15);g.lineTo(Math.cos(a)*52,-6+Math.sin(a)*21);g.stroke()}
 g.fillStyle='#6b4a2e';g.fillRect(-56,-96,9,92);g.fillRect(47,-96,9,92);
 g.fillStyle='#b4552d';g.beginPath();g.moveTo(-72,-92);g.lineTo(0,-136);g.lineTo(72,-92);
 g.lineTo(56,-84);g.lineTo(0,-118);g.lineTo(-56,-84);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=2;g.beginPath();g.moveTo(-46,-100);g.lineTo(46,-100);g.stroke();
 g.fillStyle='#8a6a44';g.fillRect(-52,-84,104,8);
 g.strokeStyle='#4a3420';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-80);g.lineTo(0,-44);g.stroke();
 g.fillStyle='#7a5a34';g.beginPath();g.moveTo(-11,-44);g.lineTo(11,-44);g.lineTo(8,-26);g.lineTo(-8,-26);g.closePath();g.fill();
 g.fillStyle='#5a7a8a';g.fillRect(-9,-46,18,4);
 for(const dir of[-1,1]){const lx=dir*62,ly=-34;
  g.fillStyle='#3a2a1e';g.fillRect(lx-2,ly,4,34);
  g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(lx,ly-8,22,0,7);g.fill();
  g.fillStyle='#ffd98a';g.fillRect(lx-5,ly-15,10,13)}
 const cols=['#e86a8a','#f2d04a','#ffffff','#c96ae8'];
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2,bx=Math.cos(a)*66,by=10+Math.sin(a)*18;
  g.fillStyle='#4a7a3a';g.beginPath();g.arc(bx,by,8,0,7);g.fill();
  g.fillStyle=cols[k%4];g.beginPath();g.arc(bx,by-4,3,0,7);g.fill()}
 g.restore();
}
function lindRoads(){
 const C=105.5*T;
 const path=(pts,wd)=>{for(const [col,w2] of [['#a8906a',wd+10],['#d8c096',wd],['#e6d2a8',wd-12]]){
   g.strokeStyle=col;g.lineWidth=w2;g.lineCap='round';g.lineJoin='round';g.beginPath();
   pts.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.stroke()}};
 path([[C,76*T],[C,134*T]],120);
 path([[76*T,C],[134*T,C]],120);
 g.strokeStyle='#a8906a';g.lineWidth=156;g.beginPath();g.arc(C,C,2.7*T,0,7);g.stroke();
 g.strokeStyle='#d8c096';g.lineWidth=126;g.beginPath();g.arc(C,C,2.7*T,0,7);g.stroke();
 for(const [x0,y0,w,h] of LIND_HOUSES){
  const dx=(x0+Math.floor(w/2)+.5)*T,dy=(y0+h)*T+16;
  const mx=Math.abs(dx-C)<Math.abs(dy-C)?dx:C,my=mx===dx?C:dy;
  path([[dx,dy],[mx,my]],78)}
 g.fillStyle='rgba(120,100,74,.55)';
 for(let k=0;k<260;k++){const vert=k%2,along=76+((k*37)%58),off=((k*23)%97)-48;
  const px=vert?C+off:along*T,py=vert?along*T:C+off;
  g.beginPath();g.ellipse(px,py,3.4,2.2,0,0,7);g.fill()}
}
{if(typeof v5Floor==='function'){const _lf=v5Floor;
 v5Floor=function(){const r=_lf.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn')lindRoads()}catch(e){}
  return r}}}
{if(typeof v6Ents==='function'){const _le=v6Ents;
 v6Ents=function(ents,vis,tm){const r=_le.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn'){
   LIND_HOUSES.forEach((H0,i)=>{const y=(H0[1]+H0[3])*T+8;
    if(vis({x:(H0[0]+H0[2]/2)*T,y},520))ents.push({y,d:()=>lindHouse(i,tm)})});
   if(vis({x:105.5*T,y:106.6*T},520))ents.push({y:106.6*T,d:()=>lindWell(tm)});
  }}catch(e){}
  return r}}}
/* golden hour-overlay + varmt ljus inomhus */
{if(typeof drawWeather==='function'){const _lw=drawWeather;
 drawWeather=function(){const r=_lw.apply(this,arguments);
  try{if(!hero||!Z)return r;const tm=performance.now()/1000;
   if(Z.z==='lindbyn'){
    const gr=g.createLinearGradient(W,0,0,H);
    gr.addColorStop(0,'rgba(255,166,66,.30)');gr.addColorStop(.45,'rgba(255,190,100,.13)');
    gr.addColorStop(1,'rgba(255,150,80,.05)');
    g.fillStyle=gr;g.fillRect(0,0,W,H);
    const sun=g.createRadialGradient(W*.94,H*.06,10,W*.94,H*.06,W*.55);
    sun.addColorStop(0,'rgba(255,226,160,.55)');sun.addColorStop(.25,'rgba(255,196,110,.22)');
    sun.addColorStop(1,'rgba(255,180,90,0)');
    g.fillStyle=sun;g.fillRect(0,0,W,H);
    g.save();g.globalCompositeOperation='lighter';
    for(let k=0;k<4;k++){g.fillStyle='rgba(255,210,130,'+(.05+.02*Math.sin(tm*.7+k))+')';
     g.beginPath();g.moveTo(W*.94,H*.06);
     g.lineTo(W*(.25+k*.16),H);g.lineTo(W*(.36+k*.16),H);g.closePath();g.fill()}
    g.restore();
    g.fillStyle='rgba(255,232,170,.75)';
    for(let k=0;k<36;k++){const px=((k*173+tm*(9+k%5)*3)%(W+40))-20;
     const py=(k*97)%H+Math.sin(tm*1.3+k)*9;
     g.beginPath();g.arc(px,py,1.6+(k%3)*.6,0,7);g.fill()}
    g.strokeStyle='rgba(60,44,30,.75)';g.lineWidth=2;g.lineCap='round';
    for(let k=0;k<3;k++){const bx=((tm*(26+k*7)+k*340)%(W+160))-80,by=H*.12+k*26+Math.sin(tm*2+k)*5;
     const flap=Math.sin(tm*9+k*2)*5;
     g.beginPath();g.moveTo(bx-9,by-flap);g.quadraticCurveTo(bx-3,by+2,bx,by);
     g.quadraticCurveTo(bx+3,by+2,bx+9,by-flap);g.stroke()}
   }else if(String(Z.z).startsWith('lindhus:')){
    const gr=g.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.72);
    gr.addColorStop(0,'rgba(255,214,150,.16)');gr.addColorStop(1,'rgba(255,180,100,0)');
    g.fillStyle=gr;g.fillRect(0,0,W,H);
   }
  }catch(e){}
  return r}}}

/* ================= Lindbyn på världskartan (Robin 21:05) =================
   Startbyn ligger sydväst om Kronstad. Markör med hus + namn + nivå på
   världskartan; klick reser dit med samma regler som andra zoner
   (upplåst waypoint krävs, resekostnad som specialmål via Kronstad). */
{try{TPANCH.lindbyn='stad'}catch(e){}}
const LIND_WM=[3*260+52,2*260+208]; /* stad-cellen (3,2) efter Egypten 5x4, sydvästra hörnet */
{if(typeof drawWorldMap2==='function'){const _lwm=drawWorldMap2;
 drawWorldMap2=function(x,Wd,Hd){_lwm.apply(this,arguments);try{
  const [px,py]=LIND_WM;
  /* stig från Kronstad till byn */
  x.save();x.strokeStyle='rgba(90,55,20,.55)';x.lineWidth=2.5;x.setLineDash([5,5]);
  x.beginPath();x.moveTo(px+16,py-14);x.quadraticCurveTo(px+52,py-58,3*260+130,2*260+150);x.stroke();x.setLineDash([]);
  /* grön glänta */
  const gr=x.createRadialGradient(px,py,4,px,py,44);
  gr.addColorStop(0,'rgba(122,208,106,.55)');gr.addColorStop(1,'rgba(122,208,106,0)');
  x.fillStyle=gr;x.beginPath();x.arc(px,py,44,0,7);x.fill();
  /* husikon */
  x.translate(px,py);
  x.fillStyle='#f3e2c2';x.strokeStyle='#000';x.lineWidth=2;
  x.beginPath();x.rect(-11,-2,22,15);x.fill();x.stroke();
  x.fillStyle='#b0502e';x.beginPath();x.moveTo(-14,-2);x.lineTo(0,-15);x.lineTo(14,-2);x.closePath();x.fill();x.stroke();
  x.fillStyle='#6a4326';x.fillRect(-3.5,4,7,9);
  x.fillStyle='#ffd97a';x.fillRect(-8.5,2,4,4);x.fillRect(4.5,2,4,4);
  x.restore();
  /* namn + nivå */
  x.save();x.textAlign='center';
  x.font='800 17px Cinzel,serif';x.lineWidth=6;x.strokeStyle='#000';
  x.strokeText('Lindbyn',px,py+32);x.fillStyle='#7ad06a';x.fillText('Lindbyn',px,py+32);
  x.font='700 12px sans-serif';x.lineWidth=4;
  x.strokeText('Nivå 1–20',px,py+48);x.fillStyle='#f3e6c8';x.fillText('Nivå 1–20',px,py+48);
  /* waypoint-prick om upplåst */
  if(hero&&hero.wps&&hero.wps.includes('lindbyn')){
   x.fillStyle='#5ab0ff';x.strokeStyle='#000';x.lineWidth=2;
   x.beginPath();x.arc(px+20,py-16,4.5,0,7);x.fill();x.stroke()}
  /* du är här */
  if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){
   x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;
   x.beginPath();x.arc(px,py,17,0,7);x.stroke();
   x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=2.5;
   x.beginPath();x.arc(px,py-24,7,0,7);x.fill();x.stroke();
   x.font='800 12px sans-serif';x.lineWidth=4;x.strokeStyle='#000';
   x.strokeText('Du',px,py-36);x.fillStyle='#fff';x.fillText('Du',px,py-36)}
  x.restore();
 }catch(e){}}}}
{const _lmap=PANELS.map;PANELS.map=function(T2){_lmap.apply(this,arguments);
 if(mapTab!=='varld')return;try{
  const c=pnlB.querySelector('canvas');if(!c||c._lindClick)return;c._lindClick=1;
  const orig=c.onclick;
  c.onclick=e=>{try{const p=cpos(c,e,c.width,c.height);
    if(Math.hypot(p.x-LIND_WM[0],p.y-LIND_WM[1])<58){
     if(typeof isAdmin==='function'&&isAdmin()){closePnl();travel('lindbyn');msg('Admin: teleporterade till Lindbyn');return}
     worldTp('lindbyn');return}}catch(err){}
   if(orig)orig(e)};
 }catch(e){}}}

/* ================= Lindbyn steg 2 · questkedja 1-20 (Robin 2026-12-11) =================
   Linjär kedja, progress i hero.lq {s:steg,n:framsteg,a:accepterad,v:besökta punkter}.
   Markörer !/? över NPC:er, dialogruta, tracker. Befintliga hjältar kan göra den. */
const LQ=[
 {g:'Mormor Asta',n:'Välkommen till Lindbyn',ty:'talk',tgt:'Mormor Asta',c:1,obj:'Prata med Mormor Asta',
  txt:'Åh, en ny själ! Du måste vara trött efter resan. Här — varmt bröd, direkt ur ugnen. Lindbyn tar hand om sina egna, och från och med nu räknas du dit. När du ätit: lilla Maja gråter vid sitt hus. Hennes hund Plupp är borta igen.',
  done:'Så ja. Nu ser du ut som folk igen. Gå och hjälp Maja, kära du — hon litar på främlingar med snälla ögon.'},
 {g:'Lilla Maja',n:'Plupp är borta',ty:'talk',tgt:'Plupp',c:1,obj:'Hitta Plupp i skogsbrynet (nordost)',
  txt:'Har du sett Plupp? Han är liten och brun och jättesnäll! Han sprang mot skogsbrynet i nordost när åskan gick. Jägaren Björn säger att Plupp följer doften av Astas bröd. Snälla, hitta honom!',
  done:'PLUPP! Du hittade honom! Här, du får min finaste sten — den glittrar, ser du? Mormor Asta säger att du är en av oss nu.'},
 {g:'Borgmästare Lind',n:'Vargar vid staketet',ty:'kill',t:4,c:5,obj:'Döda 5 vargar i skogen runt byn',
  txt:'Tack för att du hjälpte Maja. Men jag måste be om mer: vargarna har blivit djärvare. I morse fanns spår vid norra staketet. Björn är ute ensam och jag sover dåligt. Driv bort fem vargar, så får byn andrum.',
  done:'Fem vargar färre. Torvald kan laga staketet i lugn och ro. Du har Lindbyns tack — och min.'},
 {g:'Mormor Asta',n:'Astas mjöl',ty:'goto',pts:[[88,118]],c:1,obj:'Hämta mjölsäcken vid dammen (sydväst)',
  txt:'Kära du, Holger skulle ha lämnat en mjölsäck vid dammen men glömde den förstås — karln har huvudet fullt av sopprecept. Hämta den åt mig? Utan mjöl inget bröd, och utan bröd ingen by.',
  done:'Där är den! Du är en pärla. Holger får höra om det här, var så säker. Ta lite guld för besväret.'},
 {g:'Smeden Torvald',n:'Torvald behöver malm',ty:'mat',t:'jarn',c:6,obj:'Bryt 6 järnmalm i skogen',
  txt:'Hör du hammaren? Det är Lindbyns hjärta. Men järnet sinar, och staketet lagar sig inte självt. Bryt sex järnmalm åt mig i skogen så smider jag något fint åt dig längre fram.',
  done:'Bra malm, det här. Rent och tungt. Du har öga för sten, det märks.'},
 {g:'Örtkvinnan Ylva',n:'Ylvas örter',ty:'mat',t:'lakeort',c:8,obj:'Plocka 8 läkeört',
  txt:'Skogen prövar dig varsamt än så länge, resenär. Men vargarna blir fler och mina förråd tommare. Plocka åtta läkeört där solen når mellan träden — försiktigt, så rötterna får leva.',
  done:'Vackert plockat. Med dessa kan jag brygga åt hela byn. Skogen litar på dig, det känner jag.'},
 {g:'Värdshusvärden Holger',n:'Råttor i stugan',ty:'kill',t:0,c:6,obj:'Döda 6 skelett i skogen',
  txt:'Du, det kryper och knakar i den övergivna stugan söderut om nätterna. Gästerna klagar! Ebbe säger att det är gamla ben som vaknat. Benen har spritt sig ut i skogen runt byn. Rensa upp — sex av dem, minst — så bjuder jag på soppa.',
  done:'Tyst i stugan igen! Du är värd varenda sked soppa. Ebbe muttrar att du störde de döda, men han muttrar om allt.'},
 {g:'Jägaren Björn',n:'Björns fällor',ty:'goto',click:'fälla',pts:[[80,80],[130,80],[105,140]],c:3,obj:'Kontrollera Björns 3 fällor i skogen',
  txt:'...Du går tyst. Bra. Mina fällor behöver ses till — nordväst, nordost och söderut. Vargflocken växer och jag kan inte vara överallt. Gå försiktigt. Lämna fällorna som de är.',
  done:'Alla tre kontrollerade. Två tomma, en med spår runt. Flocken rör sig söderut. ...Tack.'},
 {g:'Jägaren Björn',n:'Något rör sig i skogen',ty:'goto',click:'spår',pts:[[85,72],[125,72],[105,58]],c:3,obj:'Undersök vargspåren norrut (3 platser)',
  txt:'Spåren är för många för en vanlig flock. Något leder dem. Följ spåren norrut — tre platser där marken är upptrampad. Se, men bli inte sedd.',
  done:'Du såg det också. Tassavtryck stora som tallrikar. Gråtand. Vargkungen. Ebbe har berättat om honom sen jag var liten.'},
 {g:'Gamle Ebbe',n:'Den övergivna stugan',ty:'goto',pts:[[112,130]],c:1,obj:'Gå till den övergivna stugan (söder) och leta',
  txt:'Sätt dig, unge. Stugan söderut — den var inte alltid övergiven. Där bodde en väktare en gång, före murarna. Leta där inne. Om dagboken finns kvar... ta den till mig. Och läs den inte högt i skogen.',
  done:'Dagboken! Efter alla dessa år. "När vargkungen ylar tre nätter i rad, vaknar det som sover under stenen." Hm. Det har ylat två nätter nu, unge.'},
 {g:'Gamle Ebbe',n:'Ebbes berättelse',ty:'talk',tgt:'Gamle Ebbe',c:1,obj:'Lyssna på Ebbe vid brunnen',
  txt:'Under Kronstad sover Valvet, och i Valvet sover Nidhögg. Lindbyn var här före allt det där — vi är väktarnas by, fast de flesta glömt det. Asta bakar, Torvald smider, Björn vaktar skogen. Och nu du. Ta väktarens gamla utrustning ur min kista — den väntar på rätt händer.',
  done:'Den passar dig. Som den väntade. Nu är du en av väktarna, vare sig du vill eller inte.'},
 {g:'Värdshusvärden Holger',n:'Den försvunna leveransen',ty:'goto',click:'vagn',pts:[[140,105]],c:1,obj:'Hitta Holgers vagn österut i skogen',
  txt:'Min leverans från Kronstad skulle kommit igår! Vagnen sågs österut i skogen, men kusken kom aldrig fram. Hitta vagnen åt mig — och var försiktig, det luktar oråd.',
  done:'Vagnen hittad, varorna kvar, kusken flydde till fots. Skelett på vägen, säger du? Det här är värre än vargar. Borgmästaren måste få veta.'},
 {g:'Borgmästare Lind',n:'Vargflocken växer',ty:'kill',t:4,c:10,obj:'Döda 10 vargar längre ut i skogen',
  txt:'Holgers leverans, Ebbes dagbok, Björns spår — allt pekar samma väg. Flocken samlas. Vi måste tunna ut den innan den vågar sig på byn. Tio vargar, längre ut den här gången. Ta drycker med dig.',
  done:'Tio färre. Men ylandet i natt... det var närmare. Ylva brygger något, gå till henne.'},
 {g:'Örtkvinnan Ylva',n:'Ylvas brygd',ty:'mat',t:'gadda',c:3,obj:'Fiska 3 gäddor i dammen (sydväst)',
  txt:'En brygd för mod och läkning inför det som kommer. Jag behöver gäddolja — fiska tre gäddor i dammen åt mig. Dammen är lugn, men skogen runt den är det inte längre.',
  done:'Fina gäddor. Brygden blir stark. Drick när natten kommer, resenär — och kom tillbaka till oss.'},
 {g:'Smeden Torvald',n:'Torvald smider',ty:'mat',t:'jarn',c:8,obj:'Bryt 8 järnmalm till Torvalds smide',
  txt:'Nu smider jag på allvar. Åtta järnmalm till, så får du ett vapen värdigt en väktare. Astas bröd och min eld — och ditt stål. Byn klarar sig, ska du se.',
  done:'Känn på den balansen! Det där är mitt bästa arbete på år. Bär det väl — Lindbyn räknar med dig nu.'},
 {g:'Jägaren Björn',n:'Den skadade främlingen',ty:'goto',click:'framling',pts:[[68,105]],c:1,obj:'Hitta den skadade mannen västerut i skogen',
  txt:'...Hörde rop västerut i gryningen. En man, skadad, ensam. Jag vågar inte lämna staketet. Hitta honom. Om han lever — få honom att prata.',
  done:'En budbärare från Kronstad, säger du? Vargarna tog hans häst. Han varnar för att flocken samlas under Gråtand — och att Kronstad behöver väktare. Det är dags, unge.'},
 {g:'Jägaren Björn',n:'Björns jakt',ty:'rare',c:1,obj:'Fäll en sällsynt best i skogen (Morra eller Gråtand)',
  txt:'Morra, den gamla björnen, har blivit galen av ylandet och river allt i sin väg. Eller så möter du Gråtand själv. En sällsynt best måste falla innan natten — annars faller vi.',
  done:'...Du gjorde det. Skogen blev tystare. Men Gråtand ylar fortfarande. En natt kvar, säger Ebbe.'},
 {g:'Borgmästare Lind',n:'Förbered byn',ty:'talkmulti',tgt:['Mormor Asta','Smeden Torvald','Örtkvinnan Ylva','Värdshusvärden Holger'],c:4,obj:'Prata med Asta, Torvald, Ylva och Holger',
  txt:'I natt kommer de, det känner vi alla. Gå runt till folket — Asta, Torvald, Ylva, Holger. Se till att alla är redo. Alla känner alla här, och i natt står vi tillsammans.',
  done:'Alla är redo. Asta har bakat åt vakten, Torvald har vässat allt, Ylva har brygden, Holger har soppan. Och du har oss. Vid brunnen, när mörkret faller.'},
 {g:'Borgmästare Lind',n:'Vargarnas natt',ty:'kill',t:4,c:8,obj:'Försvara byn: döda 8 vargar',
  txt:'De kommer! Vid brunnen, alla! Håll vägarna — åtta vargar minst måste falla innan flocken viker. Lindbyn faller inte i natt!',
  done:'Flocken viker! Men Gråtand står kvar i skogsbrynet och stirrar på dig. Det här är mellan er två nu.'},
 {g:'Gamle Ebbe',n:'Vargkungen Gråtand',ty:'rare',rn:'Vargkungen Gråtand',c:1,obj:'Fäll Vargkungen Gråtand',
  txt:'Tre nätter har han ylat, unge. Dagboken säger att väktaren måste möta honom ensam. Ta Ylvas brygd, Torvalds stål och Astas bröd i fickan. Och kom tillbaka. Det är en order från en gammal man.',
  done:'Gråtand är död... och skogen andas igen. Du är Lindbyns väktare nu, på riktigt. Borgmästaren väntar — Kronstad kallar.'},
 {g:'Borgmästare Lind',n:'Till Kronstad',ty:'talk',tgt:'Borgmästare Lind',c:1,obj:'Prata med Borgmästare Lind',
  txt:'Du kom som främling och blev en av oss. Maja gråter för att du ska åka, Asta har packat bröd för en vecka, och Ebbe säger att Valvet drömmer om dig nu. Kusken väntar med vagnen vid byns södra utfart. Lindbyn kommer alltid att vara ditt hem — kom tillbaka när världen blir för stor.',
  done:'Gå nu, väktare. Och du — skriv. Asta kommer att fråga varje dag annars.'}];
function lqState(){if(!hero.lq||typeof hero.lq!=='object')hero.lq={s:0,n:0,a:0,v:0};return hero.lq}
function lqCur(){const s=lqState();return s.s<LQ.length?LQ[s.s]:null}
function lqProg(){const q=lqCur(),s=lqState();if(!q||!s.a)return 0;
 if(q.ty==='mat')return Math.min(q.c,hero.mat[q.t]||0);return Math.min(q.c,s.n||0)}
function lqReady(){const q=lqCur();return q&&lqState().a&&lqProg()>=q.c}
function lqXp(i){return i>=LQ.length-1?Math.round(need(19)*1.5):Math.round(need(Math.min(19,i+1))*.7)}
function lqAccept(){const s=lqState(),q=lqCur();if(!q||s.a)return;s.a=1;s.n=0;s.v=0;
 if(q.ty==='talk'&&q.tgt===q.g)s.n=1;
 msg('Nytt uppdrag: '+q.n);try{snd('quest')}catch(e){}dirty=1;save();lqUi()}
function lqComplete(){const s=lqState(),q=lqCur();if(!q||!lqReady())return;
 if(q.ty==='mat')hero.mat[q.t]=Math.max(0,(hero.mat[q.t]||0)-q.c);
 const xp=lqXp(s.s),g=25*(s.s+1);hero.gold+=g;gainXp(xp);cntAdd('quests');
 if(s.s===0||s.s===5||s.s===13)hero.pots+=2;
 if(s.s===10||s.s===14){const it=mkItem(Math.max(5,hero.lvl),.5,hero.cls,'vapen');if(!bagAdd(it))msg('Väskan full — föremålet gick förlorat');else msg('Du fick: '+it.n)}
 if(s.s===LQ.length-1){const it=Object.assign(mkItem(25,.99,hero.cls,'mantel'),{n:'Lindbyns väktarmantel',r:4});if(bagAdd(it))msg('Du fick: '+it.n);hero.pots+=5}
 msg('Uppdrag klart: '+q.n+' · +'+g+' guld');try{snd('lvl')}catch(e){}
 s.s++;s.n=0;s.a=0;s.v=0;dirty=1;save();lqUi()}
function lqBump(v){const s=lqState(),q=lqCur();if(!q||!s.a)return;
 const before=lqProg();s.n=Math.min(q.c,(s.n||0)+v);
 if(lqProg()>before){msg(q.n+': '+lqProg()+'/'+q.c);if(lqReady())msg('Uppdrag klart att lämna in: '+q.n+' — gå till '+q.g)}dirty=1;lqUi()}
/* dialogruta */
let lqBox=null;
function lqDialog(npcName){const q=lqCur(),s=lqState();if(!q)return false;
 const isGiver=npcName===q.g;
 if(!s.a&&!isGiver)return false;
 if(s.a&&!isGiver&&!(q.ty==='talk'&&npcName===q.tgt)&&!(q.ty==='talkmulti'&&q.tgt.includes(npcName)))return false;
 if(s.a&&q.ty==='talk'&&npcName===q.tgt&&npcName!==q.g&&s.n<1){s.n=1;msg(q.n+': mål klart — tillbaka till '+q.g);dirty=1}
 if(s.a&&q.ty==='talkmulti'&&q.tgt.includes(npcName)){const ix=q.tgt.indexOf(npcName);
  if(!(s.v>>ix&1)){s.v|=1<<ix;s.n=q.tgt.filter((_,j)=>s.v>>j&1).length;
   msg(npcName+': redo ('+s.n+'/'+q.c+')');dirty=1}}
 if(!isGiver)return true;
 if(!lqBox){lqBox=document.createElement('div');lqBox.id='lqBox';
  lqBox.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9000;max-height:92vh;overflow:auto;box-sizing:border-box;width:min(560px,92vw);background:rgba(24,18,10,.96);border:2px solid #d9a441;border-radius:14px;padding:16px 18px;color:#f3e6c8;font-family:inherit;box-shadow:0 8px 30px rgba(0,0,0,.6)';
  document.body.appendChild(lqBox)}
 const ready=lqReady();
 lqBox.innerHTML='<div style="font-size:13px;color:#d9a441;letter-spacing:.06em">'+(ready?'UPPDRAG KLART':'UPPDRAG · LINDBYN '+(s.s+1)+'/'+LQ.length)+'</div>'
  +'<div style="font-size:19px;font-weight:700;margin:2px 0">'+q.n+'</div>'
  +'<div style="font-size:13px;color:#cbb98a;margin-bottom:8px">'+q.g+'</div>'
  +'<div style="font-size:15px;line-height:1.45">'+(ready?q.done:q.txt)+'</div>'
  +'<div style="margin-top:10px;font-size:14px;color:#ffe9a8">🎯 '+q.obj+(s.a?' · '+lqProg()+'/'+q.c:'')+'</div>'
  +'<div style="margin-top:8px;font-size:13px;color:#cbb98a">Belöning: '+lqXp(s.s)+' XP · '+(25*(s.s+1))+' guld</div>'
  +'<div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">'
  +'<button id="lqClose" style="min-height:46px;padding:10px 18px;border-radius:10px;border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:15px">Stäng</button>'
  +(!s.a?'<button id="lqOk" style="min-height:46px;min-width:140px;padding:10px 22px;border-radius:10px;border:0;background:#d9a441;color:#2a1c05;font-weight:700;font-size:15px">Acceptera</button>':'')
  +(ready?'<button id="lqOk" style="min-height:46px;min-width:140px;padding:10px 22px;border-radius:10px;border:0;background:#7ad06a;color:#12260a;font-weight:700;font-size:15px">Lämna in</button>':'')
  +'</div>';
 lqBox.style.display='block';
 lqBox.querySelector('#lqClose').onclick=()=>{lqBox.style.display='none'};
 const ok=lqBox.querySelector('#lqOk');
 if(ok)ok.onclick=()=>{if(lqReady())lqComplete();else lqAccept();
  const nq=lqCur();if(nq&&nq.g===npcName&&(!lqState().a||lqReady()))lqDialog(npcName);else lqBox.style.display='none';lqUi()};
 return true}
/* vart ska man? (Robin 2026-12-16): pil + avstånd i trackern mot nästa mål */
function lqTarget(){const q=lqCur(),s=lqState();if(!q||!Z)return null;
 const npcAt=nm=>{const n=Z.npcs.find(x=>x.n===nm);return n?[n.x,n.y]:null};
 const near=a=>{let b=null,bd=1e18;for(const p of a){if(!p)continue;const d=(p[0]-P.x)**2+(p[1]-P.y)**2;if(d<bd){bd=d;b=p}}return b};
 if(!s.a||lqReady())return npcAt(q.g);
 if(q.ty==='talk')return npcAt(q.tgt);
 if(q.ty==='talkmulti')return near(q.tgt.filter((_,i)=>!(s.v>>i&1)).map(npcAt));
 if(q.ty==='goto')return near(q.pts.filter((_,i)=>!(s.v>>i&1)).map(p=>[(p[0]+.5)*T,(p[1]+.5)*T]));
 if(q.ty==='rare')return near(Z.camps.filter(c=>c.rare&&(!q.rn||c.rare===q.rn)).map(c=>[c.x,c.y]));
 if(q.ty==='mat'&&q.t==='gadda')return near(Z.fish.map(f=>[f.x,f.y]));
 if(q.ty==='mat'){const now=performance.now();return near(Z.nodes.filter(n=>n.m===q.t&&now>=n.cd).map(n=>[n.x,n.y]))||near(Z.nodes.filter(n=>n.m===q.t).map(n=>[n.x,n.y]))}
 if(q.ty==='kill')return near(Z.camps.filter(c=>!c.rare&&c.t===q.t).map(c=>[c.x,c.y]));
 return null}
/* tracker + markörer */
let lqTrack=null,lqMarks=[];
function lqUi(){if(!hero)return;const q=lqCur(),s=lqState();
 if(!lqTrack){lqTrack=document.createElement('div');lqTrack.id='lqTrack';
  lqTrack.style.cssText='position:fixed;left:10px;top:205px;z-index:34;max-width:230px;background:rgba(24,18,10,.72);border:1px solid rgba(217,164,65,.6);border-radius:10px;padding:8px 10px;color:#f3e6c8;font-size:13px;pointer-events:none';
  document.body.appendChild(lqTrack)}
 const uiOpen=(typeof pnlK!=='undefined'&&pnlK)||(lqBox&&lqBox.style.display&&lqBox.style.display!=='none');
 if(!q||!Z||uiOpen||!(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){lqTrack.style.display='none'}
 else{lqTrack.style.display='block';
  const tg=Z.z==='lindbyn'?lqTarget():null;let ar='';
  if(tg){const dx=tg[0]-P.x,dy=tg[1]-P.y,d=Math.hypot(dx,dy);
   ar=d<90?'<br><span style="color:#7ad06a">● Du är framme</span>':'<br><span style="display:inline-block;color:#7ad06a;font-size:16px;transform:rotate('+Math.atan2(dy,dx).toFixed(2)+'rad)">➜</span> <span style="color:#cbb98a">'+Math.round(d/T)+' m</span>'}
  lqTrack.innerHTML='<b style="color:#d9a441">🌿 Lindbyn '+(s.s+1)+'/'+LQ.length+'</b><br>'+q.n+'<br><span style="color:#ffe9a8">'+(s.a?q.obj+' · '+lqProg()+'/'+q.c:'Prata med '+q.g+' (!)')+'</span>'+ar}
 for(const m of lqMarks)m.remove();lqMarks=[];
 if(!q||!Z||uiOpen||Z.z!=='lindbyn')return;
 const cv=document.querySelector('canvas');if(!cv)return;const r=cv.getBoundingClientRect();
 for(const npc of Z.npcs){let mark=null;
  if(!s.a&&npc.n===q.g)mark='!';
  else if(s.a&&lqReady()&&npc.n===q.g)mark='?';
  else if(s.a&&q.ty==='talk'&&npc.n===q.tgt&&s.n<1)mark='?';
  else if(s.a&&q.ty==='talkmulti'&&q.tgt.includes(npc.n)&&!(s.v>>q.tgt.indexOf(npc.n)&1))mark='?';
  if(!mark)continue;
  const sx=r.left+(npc.x-camX)/W*r.width,sy=r.top+(npc.y-70-camY)/H*r.height;
  if(sx<r.left||sx>r.right||sy<r.top||sy>r.bottom)continue;
  const d=document.createElement('div');d.textContent=mark;
  d.style.cssText='position:fixed;z-index:34;pointer-events:none;font-size:30px;font-weight:900;color:'+(mark==='!'?'#ffe14d':'#7ad06a')+';text-shadow:0 2px 4px #000;transform:translate(-50%,-100%);left:'+sx+'px;top:'+sy+'px';
  document.body.appendChild(d);lqMarks.push(d)}}
setInterval(()=>{try{if(hero&&Z){lqUi();
 const q=lqCur(),s=lqState();
 if(q&&s.a&&q.ty==='goto'&&!q.click&&Z.z==='lindbyn'){q.pts.forEach((p,i)=>{
  if(s.v>>i&1)return;
  if(Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T)<110){s.v|=1<<i;s.n=q.pts.filter((_,j)=>s.v>>j&1).length;
   msg(q.n+': '+s.n+'/'+q.c+(lqReady()?' — tillbaka till '+q.g:''));dirty=1;lqUi()}})}
 }}catch(e){}},250);
/* hooks */
/* Svårt att acceptera (Robin 2026-12-16): npcUpdate anropar npcSay av sig själv inom 420 px, och eftersom
   lqDialog returnerade true nollställdes aldrig n.ns → rutan byggdes om varje bildruta och knapparna byttes ut
   under fingret. Nu: rutan öppnas bara när man pratar (interagera-knappen) eller en gång när man går fram till
   uppdragsgivaren (<100 px); bakgrundspratet går som vanligt. */
let LQTAP=0,lqSeen='';
{const _d=doAct;doAct=function(){LQTAP=1;try{return _d.apply(this,arguments)}finally{LQTAP=0}}}
{const _ns=npcSay;npcSay=function(n,now){try{if(hero&&Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))){
  if(LQTAP){if(lqDialog(n.n))return}
  else{const q=lqCur(),s=lqState();
   if(q&&Math.hypot(P.x-n.x,P.y-n.y)<160){
    if(s.a&&n.n!==q.g)lqDialog(n.n)}}}}catch(e){}
 return _ns.apply(this,arguments)}}
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||(typeof pnl!=='undefined'&&!pnl.hidden)||(lqBox&&lqBox.style.display==='block'))return;
 const q=lqCur(),s=lqState();if(!q||(s.a&&!lqReady()))return;const n=Z.npcs.find(x=>x.n===q.g);if(!n||Math.hypot(P.x-n.x,P.y-n.y)>100)return;
 const k=s.s+'|'+s.a+'|'+lqReady();if(k===lqSeen)return;lqSeen=k;lqDialog(q.g)}catch(e){}},300);
/* pil vid hjälten mot nästa questmål + ljuspelare vid målet (Robin 2026-12-16) */
let lqTgC=null,lqTgT=0;
{const _dq=draw;draw=function(now){_dq(now);try{
 if(!hero||!Z||Z.z!=='lindbyn'||P.dead>0||(typeof pnlK!=='undefined'&&pnlK)||(lqBox&&lqBox.style.display==='block'))return;
 if(now-lqTgT>200){lqTgT=now;lqTgC=lqTarget()}const tg=lqTgC;if(!tg)return;
 const px=P.x-camX,py=P.y-camY,dx=tg[0]-P.x,dy=tg[1]-P.y,d=Math.hypot(dx,dy);
 g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 const tx=tg[0]-camX,ty=tg[1]-camY,pu=.5+.5*Math.sin(now/260);
 if(tx>-40&&tx<W+40&&ty>-40&&ty<H+40){ /* ljuspelare + ring vid målet */
  const gr=g.createLinearGradient(0,ty-120,0,ty);gr.addColorStop(0,'rgba(255,215,110,0)');gr.addColorStop(1,'rgba(255,215,110,'+(.35+.2*pu)+')');
  g.fillStyle=gr;g.fillRect(tx-10,ty-120,20,120);
  g.strokeStyle='rgba(255,215,110,'+(.55+.35*pu)+')';g.lineWidth=3;g.beginPath();g.ellipse(tx,ty,22+6*pu,9+3*pu,0,0,Math.PI*2);g.stroke()}
 if(d>90){const a=Math.atan2(dy,dx),R=54+4*pu;
  g.translate(px+Math.cos(a)*R,py-14+Math.sin(a)*R);g.rotate(a);
  g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=6;
  g.fillStyle='#ffd76e';g.strokeStyle='#3a2408';g.lineWidth=2.5;
  g.beginPath();g.moveTo(22,0);g.lineTo(-10,-15);g.lineTo(-3,0);g.lineTo(-10,15);g.closePath();g.stroke();g.fill()}
 g.restore()}catch(e){}}}
/* Saker man ska undersöka syns och kräver ett tryck (Robin 2026-12-16): Björns fällor (quest 8), vargspåren (quest 9) */
const LQCLK={fälla:{lbl:'Kontrollera fällan',hint:'Tryck för att kontrollera',
  say:['Fällan är tom — men orörd.','Tom. Någon har nosat runt den.','Spår i leran runt fällan — stora tassar.']},
 vagn:{lbl:'Undersök vagnen',hint:'Tryck för att undersöka',
  say:['Vagnen ligger på sidan. Varorna är kvar — men kusken är borta. Benrester längs vägen…']},
 framling:{lbl:'Prata med främlingen',hint:'Tryck för att prata',
  say:['Främlingen: "…Budbärare… från Kronstad. Vargarna tog min häst vid västra stigen. Flocken samlas — under Gråtand. Säg det till byn…"']},
 spår:{lbl:'Undersök spåren',hint:'Tryck för att undersöka',
  say:['Färska spår, många vargar — de rör sig i flock.','Marken är upptrampad. De har vilat här i natt.','Ett avtryck stort som en tallrik bland de andra…']}};
let lqTrapFx=[];
function lqClkQ(){const q=lqCur(),s=lqState();return Z&&Z.z==='lindbyn'&&q&&q.click&&s.a?q:null}
function lqTrapCheck(i){const q=lqClkQ(),s=lqState();if(!q||s.v>>i&1)return;const K=LQCLK[q.click];
 s.v|=1<<i;s.n=q.pts.filter((_,j)=>s.v>>j&1).length;
 lqTrapFx.push({i,t:performance.now(),q:s.s});try{snd('quest')}catch(e){}
 msg(K.say[i%K.say.length]+' ('+s.n+'/'+q.c+')'+(lqReady()?' — tillbaka till '+q.g:''));
 dirty=1;lqTgT=0;lqUi()}
function lqTrapNear(r){const q=lqClkQ(),s=lqState();if(!q)return -1;let b=-1,bd=r;
 q.pts.forEach((p,i)=>{if(s.v>>i&1)return;const d=Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T);if(d<bd){bd=d;b=i}});return b}
{const _fa2=findAct;findAct=function(){const a=_fa2.apply(this,arguments);try{if(!(P.dead>0)){const i=lqTrapNear(lqCur()&&lqCur().click==='vagn'?140:110);if(i>=0&&(!a||a.k!=='mon'))return{k:'v10',lqc:1,l:LQCLK[lqCur().click].lbl,f:()=>lqTrapCheck(i)}}}catch(e){}return a}}
/* tryck direkt på saken */
cv.addEventListener('pointerdown',e=>{try{const q=lqClkQ();if(!q)return;const r=cv.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*W+camX,wy=(e.clientY-r.top)/r.height*H+camY;
 const s=lqState();q.pts.forEach((p,i)=>{if(s.v>>i&1)return;const tx=(p[0]+.5)*T,ty=(p[1]+.5)*T;
  if(Math.hypot(wx-tx,wy-ty)<(q.click==='fälla'?34:q.click==='vagn'?64:q.click==='framling'?44:48)){e.stopPropagation();e.preventDefault();
   if(Math.hypot(P.x-tx,P.y-ty)<(q.click==='vagn'?140:110))lqTrapCheck(i);else msg('Gå närmare')}})}catch(err){}},true);
function lqDrawTrap(x,y,done,now){g.save();g.translate(x,y);g.scale(1.5,1.5);
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(0,4,20,7,0,0,Math.PI*2);g.fill();
 g.strokeStyle='#6b5a44';g.lineWidth=2;g.beginPath();g.moveTo(14,2);g.quadraticCurveTo(24,10,30,4);g.stroke(); /* kedja */
 g.fillStyle='#4a3a28';g.fillRect(28,0,4,8);
 g.strokeStyle=done?'#8c8c86':'#b9b9b0';g.lineWidth=3;g.beginPath();g.ellipse(0,0,16,7,0,0,Math.PI*2);g.stroke();
 g.fillStyle=done?'#7d7d77':'#d8d8cf';
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2,cx=Math.cos(a)*16,cy=Math.sin(a)*7;g.beginPath();
  if(done){g.moveTo(cx-2,cy);g.lineTo(cx*.55,cy*.55-3);g.lineTo(cx+2,cy)}else{g.moveTo(cx-2.5,cy);g.lineTo(cx,cy-6);g.lineTo(cx+2.5,cy)}g.fill()}
 g.fillStyle='#5a4a36';g.beginPath();g.ellipse(0,0,5,2.5,0,0,Math.PI*2);g.fill();
 g.restore()}
/* tassavtryck: dyna + fyra tår */
function lqPaw(x,y,a,sc,al){g.save();g.translate(x,y);g.rotate(a+Math.PI/2);g.scale(sc,sc*.8);g.globalAlpha=al;g.fillStyle='#2e2114';
 g.beginPath();g.ellipse(0,3,4.2,3.6,0,0,Math.PI*2);g.fill();
 for(const [tx,ty] of [[-4.2,-2.6],[-1.5,-5],[1.5,-5],[4.2,-2.6]]){g.beginPath();g.ellipse(tx,ty,1.6,2,0,0,Math.PI*2);g.fill()}
 g.restore()}
function lqDrawTracks(x,y,i,done,now){const al=done?.3:.75;
 g.save();g.fillStyle='rgba(80,58,34,.13)';g.beginPath();g.ellipse(x,y,56,22,0,0,Math.PI*2);g.fill();g.restore(); /* upptrampad mark */
 /* två vargspår som korsar platsen, varje steg växlar vänster/höger tass */
 const trails=[[.5,0],[2.6,7]];
 for(const [a,sh] of trails){const ca=Math.cos(a),sa=Math.sin(a);
  for(let t=-5;t<=5;t++){const side=(t&1)?1:-1,o=t*22+sh,px=x+ca*o-sa*side*7,py=y+(sa*o+ca*side*7)*.55;
   lqPaw(px,py,Math.atan2(sa*.55,ca),1.45,al*(1-Math.abs(t)/7))}}
 if(i===2){lqPaw(x+10,y-3,.5,2.8,done?.35:.85);lqPaw(x-26,y+6,.5,2.8,done?.3:.75)} /* Gråtands avtryck */
 }
/* den skadade främlingen: sitter mot en sten, röd mantel, förband på benet, väska bredvid */
function lqDrawStranger(x,y,done,now){g.save();g.translate(x,y);g.scale(1.75,1.75);
 const br=Math.sin(now/700)*.6; /* andas */
 g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(2,10,30,9,0,0,Math.PI*2);g.fill();
 g.fillStyle='#7d7f86';g.strokeStyle='#4c4e55';g.lineWidth=1.5;g.beginPath();g.ellipse(-10,-4,18,13,0,0,Math.PI*2);g.fill();g.stroke(); /* sten */
 g.fillStyle='#93959c';g.beginPath();g.ellipse(-14,-9,8,5,-.3,0,Math.PI*2);g.fill();
 if(!done){g.fillStyle='rgba(140,20,20,.55)';for(const [bx,by,r] of [[16,10,2.2],[22,6,1.6],[10,13,1.4],[27,12,1.2]]){g.beginPath();g.arc(bx,by,r,0,Math.PI*2);g.fill()}}
 /* ben utsträckta */
 g.strokeStyle='#4a3a2a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(0,4);g.lineTo(18,8);g.moveTo(0,6);g.lineTo(16,13);g.stroke();
 g.fillStyle='#2b1f15';g.beginPath();g.ellipse(20,8,3,2.4,0,0,Math.PI*2);g.ellipse(18,13.5,3,2.4,0,0,Math.PI*2);g.fill();
 g.strokeStyle='#efe9dc';g.lineWidth=5;g.lineCap='butt';g.beginPath();g.moveTo(8,9.6);g.lineTo(12,11.2);g.stroke(); /* förband */
 g.fillStyle='#b02a2a';g.beginPath();g.arc(10,10.4,1.6,0,Math.PI*2);g.fill();
 /* kropp + mantel */
 g.fillStyle='#8e2a24';g.beginPath();g.moveTo(-8,-8);g.quadraticCurveTo(-12,4,-6,8);g.lineTo(6,7);g.quadraticCurveTo(8,-4,2,-10);g.closePath();g.fill();
 g.fillStyle='#6b5a40';g.fillRect(-4,-9+br*.3,8,13);
 g.strokeStyle='#3a2a1a';g.lineWidth=1.2;g.beginPath();g.moveTo(-4,-1);g.lineTo(4,-1);g.stroke(); /* bälte */
 g.strokeStyle='#d9b08c';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(3,-6);g.quadraticCurveTo(10,0,9,4);g.stroke(); /* arm håller om sidan */
 /* huvud */
 g.fillStyle='#e2b994';g.beginPath();g.arc(-1,-15+br*.3,5.5,0,Math.PI*2);g.fill();
 g.fillStyle='#4a3020';g.beginPath();g.arc(-1,-17+br*.3,5.6,Math.PI*1.05,Math.PI*1.95);g.fill();
 g.strokeStyle='#3a2a1a';g.lineWidth=1;g.beginPath();g.moveTo(-3,-15);g.lineTo(-1.5,-15);g.moveTo(1,-15);g.lineTo(2.5,-15);g.stroke(); /* slutna ögon */
 if(done){g.strokeStyle='#efe9dc';g.lineWidth=2;g.beginPath();g.arc(-1,-16,6,Math.PI*1.1,Math.PI*1.6);g.stroke()} /* bandage på huvudet */
 /* budväska med sigill */
 g.fillStyle='#7a5630';g.strokeStyle='#3a2513';g.lineWidth=1.2;g.fillRect(-26,4,11,8);g.strokeRect(-26,4,11,8);
 g.fillStyle='#c9a24a';g.beginPath();g.arc(-20.5,8,1.8,0,Math.PI*2);g.fill();
 g.restore();
 g.save();g.fillStyle='#f3e6c8';g.font='bold 11px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=3;g.fillText('Skadad främling',x,y-62);g.restore()}
/* Holgers vagn: vält kärra, lossat hjul, utspillda lådor och tunnor, ben vid vägen */
function lqDrawWagon(x,y,done,now){g.save();g.translate(x,y);g.scale(1.35,1.35);
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,8,44,12,0,0,Math.PI*2);g.fill();
 g.fillStyle='rgba(90,66,40,.22)';g.beginPath();g.ellipse(-6,10,50,9,0,0,Math.PI*2);g.fill(); /* hjulspår */
 g.save();g.rotate(-.32); /* vagnskorgen på sidan */
 g.fillStyle='#6e4a2a';g.strokeStyle='#3a2513';g.lineWidth=2;g.fillRect(-30,-16,52,22);g.strokeRect(-30,-16,52,22);
 g.strokeStyle='#4f331b';g.lineWidth=1.5;for(let k=-22;k<20;k+=10){g.beginPath();g.moveTo(k,-16);g.lineTo(k,6);g.stroke()}
 g.fillStyle='#8a6038';g.fillRect(-30,-19,52,4); /* kant */
 g.strokeStyle='#5a3c20';g.lineWidth=3;g.beginPath();g.moveTo(22,-4);g.lineTo(44,-12);g.stroke(); /* skakel */
 g.restore();
 const wheel=(wx,wy,r)=>{g.strokeStyle='#3a2513';g.lineWidth=3;g.beginPath();g.ellipse(wx,wy,r,r*.85,0,0,Math.PI*2);g.stroke();
  g.lineWidth=1.6;for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.beginPath();g.moveTo(wx,wy);g.lineTo(wx+Math.cos(a)*r,wy+Math.sin(a)*r*.85);g.stroke()}
  g.fillStyle='#5a3c20';g.beginPath();g.arc(wx,wy,2.5,0,Math.PI*2);g.fill()};
 wheel(-14,6,9);wheel(30,10,10); /* lossat hjul bredvid */
 if(!done){ /* utspillda varor */
  const crate=(cx,cy)=>{g.fillStyle='#a77a45';g.strokeStyle='#5a3c20';g.lineWidth=1.5;g.fillRect(cx-6,cy-6,12,10);g.strokeRect(cx-6,cy-6,12,10);g.beginPath();g.moveTo(cx-6,cy-6);g.lineTo(cx+6,cy+4);g.stroke()};
  crate(-40,8);crate(-30,14);
  g.fillStyle='#7b5230';g.beginPath();g.ellipse(14,16,8,5,.3,0,Math.PI*2);g.fill();g.strokeStyle='#3a2513';g.lineWidth=1.2;g.stroke(); /* tunna */
  g.fillStyle='#e8dcc0';g.beginPath();g.ellipse(-44,18,3,2,0,0,Math.PI*2);g.fill(); /* mjölsäck/spill */
 }
 g.strokeStyle='#e8e2d0';g.lineWidth=2.2;g.lineCap='round'; /* ben */
 g.beginPath();g.moveTo(40,20);g.lineTo(52,16);g.moveTo(44,24);g.lineTo(50,26);g.stroke();
 g.fillStyle='#ece6d4';g.beginPath();g.arc(56,20,3.4,0,Math.PI*2);g.fill();
 g.restore()}
{const _dt=draw;draw=function(now){_dt(now);try{if(!hero||!Z||Z.z!=='lindbyn')return;const s=lqState();
 g.save();g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);
 LQ.forEach((q,qi)=>{if(!q.click||s.s<qi)return;if(q.click==='spår'&&s.s>qi)return; /* spåren försvinner efter questen */
  const act=s.s===qi&&s.a;if(s.s===qi&&!s.a&&q.click==='spår')return;
  q.pts.forEach((p,i)=>{const x=(p[0]+.5)*T-camX,y=(p[1]+.5)*T-camY;if(x<-80||x>W+80||y<-80||y>H+80)return;
   const done=s.s>qi||(act&&(s.v>>i&1));if(s.s>qi&&!done)return;
   if(q.click==='fälla')lqDrawTrap(x,y,done,now);else if(q.click==='vagn')lqDrawWagon(x,y,done,now);else if(q.click==='framling'){if(s.s>qi)return;lqDrawStranger(x,y,done,now)}else lqDrawTracks(x,y,i,done,now);
   if(act&&!done){const pu=.5+.5*Math.sin(now/300),rx=q.click==='fälla'?36:q.click==='vagn'?70:q.click==='framling'?56:52,ry=q.click==='fälla'?16:q.click==='vagn'?26:q.click==='framling'?20:22;
    g.strokeStyle='rgba(255,215,110,'+(.35+.4*pu)+')';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,rx+5*pu,ry+2*pu,0,0,Math.PI*2);g.stroke();
    if(Math.hypot(P.x-(p[0]+.5)*T,P.y-(p[1]+.5)*T)<(q.click==='vagn'?140:110)){g.fillStyle='#ffe9a8';g.font='bold 12px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=4;g.fillText(LQCLK[q.click].hint,x,y-ry-14);g.shadowBlur=0}}
   if(done&&act||done&&q.click!=='spår'){g.fillStyle='#7ad06a';g.font='bold 18px sans-serif';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=3;g.fillText('✓',x,y-18);g.shadowBlur=0}})});
 lqTrapFx=lqTrapFx.filter(f=>now-f.t<900);for(const f of lqTrapFx){const p=LQ[f.q].pts[f.i],k=(now-f.t)/900,x=(p[0]+.5)*T-camX,y=(p[1]+.5)*T-camY;
  g.strokeStyle='rgba(255,230,140,'+(1-k)+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y,20+40*k,8+16*k,0,0,Math.PI*2);g.stroke()}
 g.restore()}catch(e){}}}
/* Sällsynt best för questen saknades (Robin 2026-12-16 "finns ingen vargkung här"): lägrets best har 10 min
   respawn och kan vara dödad av en själv (Björns jakt) eller av någon annan. Under en rare-quest får man nu en
   egen best vid lägret när den riktiga inte finns där. */
let lqRareT=0;
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||P.dead>0)return;const q=lqCur(),s=lqState();
 if(!q||q.ty!=='rare'||!s.a||lqReady())return;
 const cs=Z.camps.filter(c=>c.rare&&(!q.rn||c.rare===q.rn));
 for(const c of cs){if(Math.hypot(c.x-P.x,c.y-P.y)>520)continue;
  if(mobs.some(m=>!m.dead&&m.rare===c.rare&&Math.hypot(m.x-c.x,m.y-c.y)<900))return;
  if(Date.now()-lqRareT<4000)return;lqRareT=Date.now();
  const m=mkMobFrom(c.t,c.lv||lvAt(c.x,c.y),c.x,c.y,{rare:c.rare,local:1});m.lqRare=1;mobs.push(m);
  msg(c.rare+' kliver fram ur skogen!');try{fxAdd({k:'ring',x:c.x,y:c.y,r:120,c:'#ffd76e',t:.6,m:.6})}catch(e){}
  return}}catch(e){}},700);
/* gick man ifrån uppdragsgivaren öppnas rutan igen när man kommer tillbaka */
setInterval(()=>{try{if(!hero||!Z||Z.z!=='lindbyn'||!lqSeen)return;const q=lqCur();if(!q)return;const n=Z.npcs.find(x=>x.n===q.g);if(n&&Math.hypot(P.x-n.x,P.y-n.y)>220)lqSeen=''}catch(e){}},500);
/* uppdragsgivare/mål i Lindbyn går att prata med på lite längre håll (de vandrar) */
{const _fa=findAct;findAct=function(){const a=_fa.apply(this,arguments);try{if(Z&&Z.z==='lindbyn'&&(!a||a.k!=='npc')&&!(P.dead>0)){const q=lqCur(),s=lqState();if(q){
  const want=new Set([q.g]);if(s.a&&q.ty==='talk')want.add(q.tgt);if(s.a&&q.ty==='talkmulti')q.tgt.forEach(t=>want.add(t));
  let b=null,bd=110;for(const n of Z.npcs){if(!want.has(n.n))continue;const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<bd){bd=d;b=n}}
  if(b&&(!a||a.k==='peer'))return{k:'npc',n:b,l:'Prata med '+b.n}}}}catch(e){}return a}}
/* Enter/E bekräftar rutan på PC */
addEventListener('keydown',e=>{if(!lqBox||lqBox.style.display!=='block')return;if(e.key==='Enter'){const b=lqBox.querySelector('#lqOk');if(b){e.preventDefault();b.click()}}else if(e.key==='Escape')lqBox.style.display='none'});
{const _qk=questKill;questKill=function(m){const r=_qk.apply(this,arguments);
 try{const q=lqCur();if(q&&lqState().a&&Z&&Z.z==='lindbyn'){
  if(q.ty==='kill'&&(q.t<0||q.t===m.t))lqBump(1);
  else if(q.ty==='rare'&&m.rare&&(!q.rn||m.rare===q.rn))lqBump(1)}}catch(e){}return r}}
{const _qm=questMat;questMat=function(k,v){const r=_qm.apply(this,arguments);
 try{const q=lqCur();if(q&&lqState().a&&q.ty==='mat'&&q.t===k){msg(q.n+': '+lqProg()+'/'+q.c);lqUi()}}catch(e){}return r}}

/* ================= Lindbyn steg 3 · introfilm + dialogscener (Robin 2026-12-12) =================
   Introfilm en gång per ny hjälte (hero.lintro), dialogscener vid nyckelquest.
   Canvas-scen i lore-stil, skippbar. Rör inte lore-cinematicen. */
const LIND_INTRO_TXT=[
 [1.2,'Lindbyn. En liten by vid skogens rand,','där alla känner alla.'],
 [7,'Här bakar Asta brödet, Torvald smider stålet','och gamle Ebbe minns det alla andra glömt.'],
 [13,'Men vargarna har kommit närmare än någonsin.','Tre nätter i rad har något ylat i skogen...'],
 [19,'Mormor Asta:  ”Åh, en ny själ i byn!','Kom, du ser hungrig ut.”']];
let lindIntroOn=0;
function lindIntroShow(){
 if(lindIntroOn)return;lindIntroOn=1;
 const el=document.createElement('div');el.id='lindIntro';
 el.style.cssText='position:fixed;inset:0;z-index:90;background:#1a1208;cursor:pointer';
 const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:100%;display:block';
 el.appendChild(cv);
 const skip=document.createElement('button');skip.textContent='Hoppa över ▸';
 skip.style.cssText='position:absolute;right:16px;bottom:16px;padding:10px 18px;border-radius:10px;border:1px solid rgba(255,233,168,.6);background:rgba(24,18,10,.7);color:#ffe9a8;font-size:15px;cursor:pointer';
 el.appendChild(skip);document.body.appendChild(el);
 try{snd('quest')}catch(e){}
 const t0=performance.now();let raf=0,done=0;
 const birds=[];for(let i=0;i<14;i++)birds.push({x:Math.random(),y:.12+Math.random()*.25,s:.008+Math.random()*.012,p:Math.random()*6.28});
 const smoke=[];for(let i=0;i<40;i++)smoke.push({h:i%6,p:Math.random()});
 function house(g,x,y,w,h,wall,roof,t){
  g.fillStyle='rgba(60,35,15,.35)';g.beginPath();g.ellipse(x+w/2,y+h+4,w*.62,7,0,0,6.29);g.fill();
  g.fillStyle=wall;g.fillRect(x,y,w,h);
  g.strokeStyle='rgba(90,55,25,.55)';g.lineWidth=2;g.strokeRect(x,y,w,h);
  g.beginPath();g.moveTo(x-w*.08,y);g.lineTo(x+w/2,y-h*.62);g.lineTo(x+w*1.08,y);g.closePath();
  g.fillStyle=roof;g.fill();g.strokeStyle='rgba(60,30,10,.5)';g.stroke();
  g.fillStyle='#8a7a6a';g.fillRect(x+w*.68,y-h*.55,w*.1,h*.34);
  const fl=.85+.15*Math.sin(t*7+x);
  g.fillStyle='rgba(255,190,80,'+fl+')';
  g.fillRect(x+w*.16,y+h*.3,w*.16,h*.24);g.fillRect(x+w*.66,y+h*.3,w*.16,h*.24);
  g.strokeStyle='rgba(90,55,25,.8)';g.lineWidth=1.5;
  g.strokeRect(x+w*.16,y+h*.3,w*.16,h*.24);g.strokeRect(x+w*.66,y+h*.3,w*.16,h*.24);
  g.fillStyle='#6a4526';g.fillRect(x+w*.42,y+h*.42,w*.16,h*.58);
  g.fillStyle='#ffd98a';g.beginPath();g.arc(x+w*.53,y+h*.72,2,0,6.29);g.fill()}
 function frame(now){
  if(done)return;
  const t=(now-t0)/1000;
  if(t>25.5){finish();return}
  const W2=cv.width=cv.clientWidth*devicePixelRatio,H2=cv.height=cv.clientHeight*devicePixelRatio;
  const g=cv.getContext('2d');g.scale(devicePixelRatio,devicePixelRatio);
  const W3=cv.clientWidth,H3=cv.clientHeight,u=Math.min(W3/900,H3/500);
  /* kamera: svep in och zooma mjukt mot byn */
  const cam=Math.min(1,t/22),ease=cam*cam*(3-2*cam);
  const zoom=1+ease*.55,panX=(1-ease)*-W3*.06,panY=ease*H3*.05;
  /* himmel: soluppgång */
  const sky=g.createLinearGradient(0,0,0,H3);
  sky.addColorStop(0,'#2e3a5e');sky.addColorStop(.38,'#7a5a7e');sky.addColorStop(.62,'#e88a5a');sky.addColorStop(.8,'#ffc46a');sky.addColorStop(1,'#ffe9a8');
  g.fillStyle=sky;g.fillRect(0,0,W3,H3);
  /* sol som stiger */
  const sunX=W3*.72,sunY=H3*(.78-Math.min(1,t/18)*.3);
  const sg=g.createRadialGradient(sunX,sunY,0,sunX,sunY,H3*.55);
  sg.addColorStop(0,'rgba(255,240,190,.95)');sg.addColorStop(.18,'rgba(255,205,110,.65)');sg.addColorStop(1,'rgba(255,180,90,0)');
  g.fillStyle=sg;g.fillRect(0,0,W3,H3);
  g.fillStyle='#fff3c8';g.beginPath();g.arc(sunX,sunY,26*u+10,0,6.29);g.fill();
  g.save();g.translate(W3/2+panX,H3*.72+panY);g.scale(zoom,zoom);g.translate(-W3/2,-H3*.72);
  /* berg + skog silhuetter */
  g.fillStyle='#4a4460';g.beginPath();g.moveTo(-W3*.2,H3*.72);
  for(let x=-W3*.2;x<=W3*1.2;x+=W3/14)g.lineTo(x,H3*(.5+.1*Math.sin(x*.004+2)));
  g.lineTo(W3*1.2,H3*.72);g.closePath();g.fill();
  g.fillStyle='#33482e';g.beginPath();g.moveTo(-W3*.2,H3*.78);
  for(let x=-W3*.2;x<=W3*1.2;x+=18){const hh=H3*.66-((x*37)%23+23)%23;g.lineTo(x,hh);g.lineTo(x+9,H3*.78)}
  g.lineTo(W3*1.2,H3*.78);g.closePath();g.fill();
  /* äng */
  const me=g.createLinearGradient(0,H3*.7,0,H3);
  me.addColorStop(0,'#7a9a4a');me.addColorStop(1,'#4a6a32');
  g.fillStyle=me;g.fillRect(-W3*.2,H3*.72,W3*1.4,H3*.4);
  /* grusväg in mot brunnen */
  g.fillStyle='#d8c49a';g.beginPath();
  g.moveTo(W3*.44,H3*1.02);g.lineTo(W3*.495,H3*.76);g.lineTo(W3*.515,H3*.76);g.lineTo(W3*.6,H3*1.02);g.closePath();g.fill();
  g.fillStyle='rgba(160,135,95,.5)';
  for(let i=0;i<26;i++){const yy=H3*(.78+((i*53)%20)/90),ww=(yy-H3*.72)*.16;g.beginPath();g.arc(W3*.505+Math.sin(i*7)*ww,yy,2.2*u+1,0,6.29);g.fill()}
  /* hus */
  const hy=H3*.72;
  const houses=[[.06,.95,'#f6dfae','#c2531f'],[.2,1.25,'#e9e4f2','#46618f'],[.34,.8,'#f2c9d4','#a04a5e'],[.6,.85,'#d9e8c8','#5a7a3a'],[.72,1.35,'#f6dfae','#8a4a2a'],[.87,.9,'#d9b98c','#5e3d22']];
  for(const[hx,hs,wall,roof]of houses)house(g,W3*hx,hy-58*u*hs,86*u*hs,58*u*hs,wall,roof,t);
  /* rök ur skorstenar */
  for(const s of smoke){const[hx,hs]=houses[s.h];const p=(s.p+t*.045)%1;
   const sx=W3*hx+86*u*hs*.73+Math.sin(p*9+s.h)*8*p,sy=hy-58*u*hs-58*u*hs*.55-p*70*u;
   g.fillStyle='rgba(255,245,230,'+(0.5*(1-p))+')';g.beginPath();g.arc(sx,sy,(4+p*13)*u+2,0,6.29);g.fill()}
  /* lindträdet + brunnen i centrum */
  const tx=W3*.505,ty=hy+6*u;
  g.strokeStyle='#5a3d22';g.lineWidth=9*u+3;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx-4*u,ty-52*u,tx-16*u,ty-84*u);g.stroke();
  g.lineWidth=6*u+2;g.beginPath();g.moveTo(tx,ty-30*u);g.quadraticCurveTo(tx+14*u,ty-60*u,tx+30*u,ty-78*u);g.stroke();
  for(let i=0;i<26;i++){const a=i*2.4,r=(26+((i*29)%30))*u;
   const lx=tx+Math.cos(a)*r*1.25,ly=ty-92*u+Math.sin(a)*r*.62;
   g.fillStyle=i%3?'rgba(106,150,62,.92)':'rgba(190,170,80,.92)';
   g.beginPath();g.arc(lx,ly,(13+((i*17)%10))*u+4,0,6.29);g.fill()}
  g.fillStyle='#8a7a6a';g.fillRect(tx-52*u,ty+16*u,30*u,16*u);
  g.fillStyle='#6a4a2e';g.beginPath();g.moveTo(tx-56*u,ty+16*u);g.lineTo(tx-37*u,ty+2*u);g.lineTo(tx-18*u,ty+16*u);g.closePath();g.fill();
  g.fillStyle='#3a5a6a';g.fillRect(tx-48*u,ty+19*u,22*u,5*u);
  /* blommor */
  for(let i=0;i<70;i++){const fx=((i*137)%100)/100*W3,fy=H3*(.8+((i*61)%18)/100);
   g.fillStyle=['#ffd98a','#f2a9c4','#fff3c8','#c9a9f2'][i%4];
   g.beginPath();g.arc(fx,fy,2.4*u+1,0,6.29);g.fill()}
  g.restore();
  /* fåglar */
  g.strokeStyle='rgba(40,35,55,.85)';g.lineWidth=2;
  for(const b of birds){const bx=((b.x+t*b.s)%1.15-.07)*W3,by=b.y*H3+Math.sin(t*1.3+b.p)*6;
   const w=Math.sin(t*9+b.p)*5*u+3;
   g.beginPath();g.moveTo(bx-8*u-3,by-w);g.quadraticCurveTo(bx,by+3,bx,by);g.quadraticCurveTo(bx,by+3,bx+8*u+3,by-w);g.stroke()}
  /* vinjett + letterbox */
  const vg=g.createRadialGradient(W3/2,H3/2,H3*.42,W3/2,H3/2,H3*.95);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,10,4,.55)');
  g.fillStyle=vg;g.fillRect(0,0,W3,H3);
  g.fillStyle='rgba(10,6,3,.92)';g.fillRect(0,0,W3,H3*.07);g.fillRect(0,H3*.93,W3,H3*.07);
  /* titel */
  const ta=t<1?0:t<2.4?(t-1)/1.4:t<5.4?1:Math.max(0,1-(t-5.4)/1.2);
  if(ta>0){g.globalAlpha=ta;g.textAlign='center';
   g.fillStyle='#ffe9a8';g.font='700 '+Math.round(46*u+18)+'px Georgia,serif';
   g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=14;
   g.fillText('L I N D B Y N',W3/2,H3*.24);
   g.font='italic '+Math.round(17*u+8)+'px Georgia,serif';g.fillStyle='#f3e6c8';
   g.fillText('— där alla känner alla —',W3/2,H3*.24+34*u+14);
   g.shadowBlur=0;g.globalAlpha=1}
  /* berättarrader */
  for(const[st,l1,l2]of LIND_INTRO_TXT){
   const a=t<st?0:t<st+1?(t-st):t<st+4.6?1:Math.max(0,1-(t-st-4.6)/1);
   if(a<=0)continue;g.globalAlpha=a;g.textAlign='center';
   g.font='italic '+Math.round(21*u+9)+'px Georgia,serif';
   g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=10;g.fillStyle='#fff6dd';
   g.fillText(l1,W3/2,H3*.845);g.fillText(l2,W3/2,H3*.845+30*u+12);
   g.shadowBlur=0;g.globalAlpha=1}
  raf=requestAnimationFrame(frame)}
 function finish(){if(done)return;done=1;cancelAnimationFrame(raf);
  el.style.transition='opacity .7s';el.style.opacity='0';
  setTimeout(()=>{el.remove();lindIntroOn=0;
   try{msg('🌿 Välkommen till Lindbyn! Prata med Mormor Asta (!)') ;lqUi()}catch(e){}},720)}
 el.addEventListener('pointerdown',e=>{e.preventDefault();finish()});
 raf=requestAnimationFrame(frame)}
/* dialogscener: flerstegsrepliker med porträtt */
const LIND_SCENES={
 ebbe:[['👴','Gamle Ebbe','Sätt dig vid brunnen, unge. Det här tar en stund — och det är viktigt.'],
  ['👴','Gamle Ebbe','Under Kronstad sover Valvet. I Valvet sover Nidhögg, draken som åt stjärnor. De flesta tror det är en saga.'],
  ['👩‍🍳','Mormor Asta','Ebbe berättar sagor för alla nya, kära du. Men... den här sagan har han aldrig berättat med den rösten förut.'],
  ['👴','Gamle Ebbe','Lindbyn var väktarnas by, före murarna, före kronan. Vi vaktade skogen så att inget skulle väcka det som sover.'],
  ['👴','Gamle Ebbe','Asta bakar. Torvald smider. Björn vaktar stigen. Ylva känner örterna. Och nu — nu har vi dig.'],
  ['👴','Gamle Ebbe','Ta väktarens gamla utrustning ur min kista. Den har väntat på rätt händer i sextio år.']],
 framl:[['🏹','Jägaren Björn','...Han lever. Budbärare från Kronstad. Vargarna tog hästen vid västra stigen.'],
  ['🧔','Den skadade främlingen','Flocken... samlas. Under en stor grå best. Kronstad behöver väktare — Ilvara skickade mig att varna er.'],
  ['👩‍🍳','Mormor Asta','Så, så. Drick soppan, kära du. Holger, hämta filtar! Ylva, hans ben!'],
  ['🏹','Jägaren Björn','Gråtand samlar flocken för en sista natt. ...Det är dags att förbereda byn.']],
 natt:[['🎩','Borgmästare Lind','Hör ni det? Ylandet. Det är här nu. Alla till brunnen — Asta, Torvald, Ylva, Holger, Maja!'],
  ['👧','Lilla Maja','Plupp är rädd... men jag är inte rädd. Du är ju här.'],
  ['🔨','Smeden Torvald','Staketet håller, borgmästaren. Och mitt stål håller. Låt dem komma.'],
  ['🌿','Örtkvinnan Ylva','Brygden är redo. Skogen håller andan, resenär. I natt avgörs det.'],
  ['🎩','Borgmästare Lind','Lindbyn faller inte i natt. Inte så länge vi står tillsammans. Håll vägarna!']],
 avsked:[['🎩','Borgmästare Lind','Så. Portalen är öppen och Kronstad väntar. Du kom som främling, '+''+'och du åker som en av oss.'],
  ['👧','Lilla Maja','Plupp och jag ska vakta din plats vid brunnen. Kom tillbaka snart, snälla?'],
  ['👩‍🍳','Mormor Asta','Bröd för en vecka i packningen, kära du. Och skriv! Jag frågar borgmästaren varje dag annars.'],
  ['👴','Gamle Ebbe','Valvet drömmer om dig nu, unge. Men kom ihåg — Lindbyn är hemma. Alltid.'],
  ['🎩','Borgmästare Lind','Gå nu, väktare. Och du — tack. För allt.']]};
let lindSceneOn=0;
function lindScene(key){
 const lines=LIND_SCENES[key];if(!lines||lindSceneOn)return;lindSceneOn=1;
 let i=0;
 const el=document.createElement('div');el.id='lindScene';
 el.style.cssText='position:fixed;left:50%;bottom:9%;transform:translateX(-50%);z-index:80;width:min(580px,93vw);background:rgba(24,18,10,.96);border:2px solid #d9a441;border-radius:16px;padding:16px 18px;color:#f3e6c8;box-shadow:0 10px 36px rgba(0,0,0,.65);cursor:pointer';
 document.body.appendChild(el);
 function draw(){const[face,name,txt]=lines[i];
  el.innerHTML='<div style="display:flex;gap:14px;align-items:flex-start">'
   +'<div style="font-size:44px;line-height:1;background:rgba(217,164,65,.16);border:1px solid rgba(217,164,65,.55);border-radius:50%;width:64px;height:64px;display:flex;align-items:center;justify-content:center;flex:none">'+face+'</div>'
   +'<div style="flex:1"><div style="font-size:13px;color:#d9a441;letter-spacing:.06em">'+name.toUpperCase()+'</div>'
   +'<div style="font-size:16px;line-height:1.5;margin-top:3px">'+txt+'</div></div></div>'
   +'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">'
   +'<span style="font-size:12px;color:#cbb98a">'+(i+1)+' / '+lines.length+'</span>'
   +'<span><button id="lsSkip" style="padding:8px 14px;border-radius:9px;border:1px solid #8a6a34;background:#3a2c16;color:#f3e6c8;font-size:14px;margin-right:8px">Hoppa över</button>'
   +'<button id="lsNext" style="padding:9px 20px;border-radius:9px;border:0;background:#d9a441;color:#2a1c05;font-weight:700;font-size:15px">'+(i<lines.length-1?'Nästa ▸':'Klart')+'</button></span></div>';
  el.querySelector('#lsNext').onclick=e=>{e.stopPropagation();next()};
  el.querySelector('#lsSkip').onclick=e=>{e.stopPropagation();close()}}
 function next(){i++;try{snd('pick')}catch(e){}if(i>=lines.length)close();else draw()}
 function close(){el.remove();lindSceneOn=0}
 el.onclick=()=>next();
 draw()}
/* triggers */
{const _la=lqAccept;lqAccept=function(){const s=lqState().s;const r=_la.apply(this,arguments);
 try{if(s===10)setTimeout(()=>lindScene('ebbe'),350);
  if(s===18)setTimeout(()=>lindScene('natt'),350)}catch(e){}return r}}
{const _lc=lqComplete;lqComplete=function(){const s=lqState().s;const r=_lc.apply(this,arguments);
 try{if(s===15)setTimeout(()=>lindScene('framl'),350);
  if(s===LQ.length-1)setTimeout(()=>lindScene('avsked'),600)}catch(e){}return r}}
/* intro en gång per ny hjälte; befintliga hjältar får den aldrig */
/* okZ() känner inte lindbyn: loc skrivs annars över till Kronstad vid begin/save.
   Fånga färsk hjälte FÖRE inner-begin, res till Lindbyn efteråt, och låt locNow
   bevara lindbyn/lindhus så omladdning hamnar rätt. */
{const _lnI=locNow;locNow=function(){try{if(Z&&(Z.z==='lindbyn'||String(Z.z).startsWith('lindhus:'))&&!GM.on&&!P.boat)
  return{z:Z.z,x:Math.round(P.x),y:Math.round(P.y)}}catch(e){}return _lnI.apply(this,arguments)}}
{const _bgI=begin;begin=function(h){
 const fresh=!!(h&&!h.lintro&&(h.lvl||1)<=1&&(!h.lq||!h.lq.s)&&h.loc&&h.loc.z==='lindbyn');
 const r=_bgI.apply(this,arguments);
 try{if(h&&!h.lintro){
  h.lintro=1;
  if(fresh){try{if(Z&&Z.z!=='lindbyn')travel('lindbyn',{x:105.5*T,y:109.5*T})}catch(e){}
   h.loc={z:'lindbyn',x:105.5*T,y:109.5*T}}
  dirty=1;save();
  if(fresh){const wait=()=>{try{if(typeof LR!=='undefined'&&LR.on){setTimeout(wait,600);return}}catch(e){}
    lindIntroShow()};setTimeout(wait,700)}
 }}catch(e){}return r}}
/* questfönstret ska ALLTID gå att stänga (Robin 2026-12-12): ✕, tryck utanför,
   Esc, ○ på kontrollen — och det får inte öppnas igen direkt av npcSay. */
let lqSuppressUntil=0,lqPadPrev=1;
function lqCloseBox(){try{if(lqBox)lqBox.style.display='none'}catch(e){}
 lqSuppressUntil=Date.now()+1800}
{const _nsI=npcSay;npcSay=function(n,now){
 if(Date.now()<lqSuppressUntil)return;
 return _nsI.apply(this,arguments)}}
document.addEventListener('pointerdown',e=>{
 try{if(lqBox&&lqBox.style.display!=='none'&&!lqBox.contains(e.target))lqCloseBox();
  const sc=document.getElementById('lindScene');
  if(sc&&!sc.contains(e.target)){sc.remove();lindSceneOn=0}}catch(err){}},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){lqCloseBox();
  const sc=document.getElementById('lindScene');if(sc){sc.remove();lindSceneOn=0}}});
setInterval(()=>{try{
 /* stor ✕-knapp på questdialogen */
 if(lqBox&&lqBox.style.display!=='none'&&!lqBox.querySelector('#lqX')){
  const x=document.createElement('button');x.id='lqX';x.textContent='✕';
  x.style.cssText='position:absolute;top:8px;right:8px;width:44px;height:44px;border-radius:50%;border:1px solid #8a6a34;background:#3a2c16;color:#ffe9a8;font-size:20px;cursor:pointer;z-index:2';
  x.onclick=e=>{e.stopPropagation();lqCloseBox()};
  lqBox.style.position='fixed';lqBox.appendChild(x)}
 /* ○ (knapp 1) på kontrollen stänger */
 const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g&&g.connected);
 const pressed=gp&&gp.buttons[1]&&gp.buttons[1].pressed?1:0;
 if(pressed&&!lqPadPrev){lqCloseBox();
  const sc=document.getElementById('lindScene');if(sc){sc.remove();lindSceneOn=0}}
 lqPadPrev=pressed}catch(e){}},120);

/* ---------- Stridsstatusar på figuren, synkade via befintlig look-närvaro ---------- */
const combatFx={stone:1,immune:2,absorb:4,poison:8,bleed:16,slow:32,root:64,poisonTick:128,bleedTick:256,silence:512};
const combatVisuals=new WeakMap();
function combatAbsorb(actor){
 if(actor===P)return P.dead>0?0:buffV('absorb');
 if(actor.sh>0)return actor.sh;
 return actor.absorb>0&&(actor.absT==null||actor.absT>performance.now())?actor.absorb:0;
}
function combatMask(actor,look){
 const db=actor.db||{},F=combatFx;
 let mask=(look?.combatFx||0)|(look?.ds?F.immune:0)|
  (look?.cc==='stun'?F.stone:look?.cc==='freeze'?F.root:0);
 // Den egna figuren får aldrig ärva sköldar från en äldre nätverksbild.
 if(actor===P)mask&=~(F.absorb|F.immune);
 if(db.silence)mask|=F.silence;
 if(db.stun)mask|=F.stone;
 if(db.freeze||db.root)mask|=F.root;
 else if(db.slow)mask|=F.slow;
 const poison=fxDot(db,"poison"),bleed=fxDot(db,"bleed");
 if(poison)mask|=F.poison|((poison.dps>0&&poison.tk>.35)?F.poisonTick:0);
 if(bleed)mask|=F.bleed|((bleed.dps>0&&bleed.tk>.35)?F.bleedTick:0);
 if(actor===P?P.dead<=0&&buffV('immune')&&!(typeof ibOn==='function'&&ibOn()):actor.shield>0&&!(actor.ib>0))mask|=F.immune;
 if(combatAbsorb(actor))mask|=F.absorb;
 return mask|fxStatus(actor);
}
function combatVisual(actor){
 let state=combatVisuals.get(actor);
 if(!state){state={mask:0};combatVisuals.set(actor,state)}
 return state;
}
{const previous=lkFull;lkFull=function(){
 const look=previous.apply(this,arguments),mask=P.dead>0?0:combatMask(P);
 if(mask)look.combatFx=mask;
 if(P.dead<=0){
  fxObserve(P);
  if(mask&combatFx.absorb)look.cracks=fxCapacity(P);
  const events=fxPacket(P);if(events)look.pulses=events;
 }
 const hit=combatVisuals.get(P)?.hit;
 if(hit!=null&&performance.now()/1000-hit<.36&&(mask&(combatFx.immune|combatFx.absorb)))
  look.combatHit=Math.floor(hit*1000)%65535+1;
 return look;
}}
{const previous=fixLook;fixLook=function(look){
 const clean=previous.apply(this,arguments);
 if(Number.isInteger(look?.combatFx)&&look.combatFx>0&&look.combatFx<=fxLimit)clean.combatFx=look.combatFx;
 if(Number.isInteger(look?.cracks)&&look.cracks>=0&&look.cracks<=3)clean.cracks=look.cracks;
 if(Array.isArray(look?.pulses))clean.pulses=look.pulses.slice(0,fxNames.length).filter(v=>Number.isInteger(v)&&v>=0&&v<1048576);
 if(Number.isInteger(look?.combatHit)&&look.combatHit>0&&look.combatHit<=65535)clean.combatHit=look.combatHit;
 return clean;
}}
{const previous=hurtP;hurtP=function(d){
 const alive=P.dead<=0,absorb=combatAbsorb(P),immune=buffV('immune');
 if(absorb)fxCapacity(P);
 const result=previous.apply(this,arguments);
 if(alive&&d>0&&!CIN&&(immune||absorb>combatAbsorb(P)))combatVisual(P).hit=performance.now()/1000;
 return result;
}}
{const previous=hitMob;hitMob=function(m,d){
 const alive=m&&!m.dead;
 const absorb=alive?combatAbsorb(m):0,immune=alive&&m.ai&&m.shield>0;
 if(absorb)fxCapacity(m);
 const result=previous.apply(this,arguments);
 if(alive&&d>0&&(immune||absorb>combatAbsorb(m)))combatVisual(m).hit=performance.now()/1000;
 return result;
}}

function combatCanvas(w=1,h=1){return el('canvas',{width:w,height:h}).getContext('2d')}
const combatSprite=combatCanvas(),combatTint=combatCanvas();
function combatClear(ctx,w,h){
 if(ctx.canvas.width<w)ctx.canvas.width=w;
 if(ctx.canvas.height<h)ctx.canvas.height=h;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
}
function combatCapture(render,x,y,r,top,w,h){
 combatClear(combatSprite,w,h);
 const main=g;g=combatSprite;
 g.save();g.translate(r-x,top-y);
 try{render()}finally{g.restore();g=main}
 return combatSprite.canvas;
}
function combatStone(sprite,r,top,w,h){
 const normal=combatCanvas(w,h),gray=combatCanvas(w,h);
 normal.drawImage(sprite,0,0,w,h,0,0,w,h);gray.drawImage(normal.canvas,0,0);
 gray.globalCompositeOperation='color';gray.fillStyle='#777';gray.fillRect(0,0,w,h);
 gray.globalCompositeOperation='destination-in';gray.drawImage(normal.canvas,0,0);
 gray.globalCompositeOperation='source-atop';
 gray.fillStyle='rgba(134,139,145,.22)';gray.fillRect(0,0,w,h);
 gray.strokeStyle='rgba(30,34,41,.65)';gray.lineWidth=1.3;
 for(let i=0;i<5;i++){
  const x=r+(i%2?7:-13),y=top-12-i*13;
  gray.beginPath();gray.moveTo(x-7,y-5);gray.lineTo(x,y);
  gray.lineTo(x-3,y+4);gray.lineTo(x+8,y+7);gray.stroke();
 }
 return {normal:normal.canvas,gray:gray.canvas};
}
function combatOutline(sprite,x,y,w,h,color,width,alpha){
 combatClear(combatTint,w,h);
 combatTint.drawImage(sprite,0,0,w,h,0,0,w,h);
 combatTint.globalCompositeOperation='source-in';combatTint.fillStyle=color;
 combatTint.fillRect(0,0,w,h);combatTint.globalCompositeOperation='source-over';
 g.save();g.globalAlpha*=alpha;
 for(const [dx,dy] of [[-width,0],[width,0],[0,-width],[0,width]])
  g.drawImage(combatTint.canvas,0,0,w,h,x+dx,y+dy,w,h);
 g.restore();
}
function combatIce(x,y,r,root,tm){
 g.save();g.translate(x,y);
 g.globalAlpha*=root?.9:.65+.12*Math.sin(tm*5);
 g.fillStyle='rgba(144,228,255,.25)';g.strokeStyle='#98dcff';g.lineWidth=1.5;
 g.beginPath();g.ellipse(0,1,r,r*.28,0,0,7);g.fill();g.stroke();
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,px=Math.cos(a)*r*.8,py=Math.sin(a)*r*.25;
  const h=(root?16:6)+(i%3)*(root?5:3);
  g.fillStyle=i%2?'#bceeff':'#5cb9ee';g.beginPath();g.moveTo(px-4,py);
  g.lineTo(px+2,py-h);g.lineTo(px+5,py);g.closePath();g.fill();
 }
 g.restore();
}
function combatBubble(x,y,r,ry,immune,hit,tm,level){
 g.save();g.translate(x,y-ry*.77);g.scale(1,ry/r);
 const shine=Math.max(0,Math.min(1,1-(tm-(hit??-1))/.34));
 const glass=g.createRadialGradient(-r*.25,-r*.28,r*.18,0,0,r);
 glass.addColorStop(0,'rgba(255,244,197,.02)');
 glass.addColorStop(.78,'rgba(255,197,72,.06)');
 glass.addColorStop(1,'rgba(255,225,130,.38)');
 g.fillStyle=glass;g.strokeStyle=immune?'#fff0a1':'rgba(255,208,92,.82)';
 g.lineWidth=immune?2.3:1.55;
 g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();
 g.strokeStyle='rgba(255,246,198,.65)';g.lineWidth=1.6;
 g.beginPath();g.arc(0,0,r*.86,3.8,4.55);g.stroke();
 if(shine>0){
  g.globalAlpha*=shine;g.strokeStyle='#fff7ce';g.lineWidth=immune?3:2;
  g.beginPath();g.ellipse(0,r*(.75-shine),r*(.78+shine*.15),r*.21,.12,0,7);g.stroke();
  if(!immune&&level){g.beginPath();g.moveTo(r*.83,-r*.28);g.lineTo(r*.61,-r*.13);g.lineTo(r*.7,r*.06);g.lineTo(r*.49,r*.2);g.stroke()}
 }
 g.restore();
}
function combatFragments(x,y,r,age,color){
 if(age<0||age>=.38)return;
 const t=age/.38;
 g.save();g.globalAlpha*=1-t;g.fillStyle=color;
 for(let i=0;i<8;i++){
  const a=i*2.399,px=x+Math.cos(a)*r*(.3+t),py=y+Math.sin(a)*r*.66+t*t*23;
  g.beginPath();g.moveTo(px-3,py+1);g.lineTo(px+1,py-4);g.lineTo(px+4,py+2);g.closePath();g.fill();
 }
 g.restore();
}
function drawCombatActor(actor,look,x,y,tm,mask,radius,mob,render){
 const now=performance.now(),s=fxState(actor),F=combatFx;
 if(actor!==P){
  if(mob||actor.ai||actor.arb)fxObserve(actor);
  else fxReceive(actor,look?.pulses);
 }
 if(mob&&now<s.exp)mask|=s.net;
 const active=mask||fxNames.some(k=>now-s.at[k]<500);
 if(!active&&!combatVisuals.has(actor))return render();
 const face=actor.face??actor.f??0;
 const old=fxGear,block=fxAge(s,'block',now);
 fxGear={rage:mask&F.rage,power:mask&F.power,recoil:block<.48?7*Math.sin(block*6.54):0};
 g.save();
 try{
  if(mask&(F.fear|F.tired|F.rage)&&!(mask&F.stone)){
   g.translate(x,y);
   if(mask&F.fear)g.translate(Math.sin(tm*44)*1.8,0);
   if(mask&F.tired){g.rotate(.09*Math.cos(face));g.scale(1,.92+.035*Math.sin(tm*6))}
   if(mask&F.rage)g.scale(1.13,1.13);
   g.translate(-x,-y);
  }
  drawCombatBody(actor,look,x,y,tm,mask,radius,mob,render,s,now,face);
  if(active)fxDecor(mask,s,x,y,radius,tm,now,face,mob);
 }finally{g.restore();fxGear=old}
}
function drawCombatBody(actor,look,x,y,tm,mask,radius,mob,render,s,now,face){
 const F=combatFx,state=combatVisuals.get(actor);
 const dodge=fxAge(s,'dodge',now);
 const trail=!SETG.lowfx&&(dodge<.76||((mask&F.speed)&&(actor.walk||actor.wk||actor.roll||look?.rl!=null)));
 if(!mask&&!state&&!trail)return render();
 const visual=state||combatVisual(actor);
 if(look?.combatHit&&look.combatHit!==visual.sawHit){visual.hit=tm;visual.sawHit=look.combatHit}
 if((visual.mask&F.absorb)&&!(mask&(F.absorb|F.immune)))visual.shieldEnded=tm;
 const stone=!!(mask&F.stone),colors=mask&(F.poison|F.bleed|F.silence);
 if(!stone&&visual.stone){visual.stone=null;visual.stoneEnded=tm}
 visual.mask=mask;
 if(stone||colors||trail||(mask&F.armor)){
  const r=Math.ceil(Math.max(110,radius*5)),top=Math.ceil(Math.max(165,radius*6)),w=r*2,h=top+44;
  const sprite=stone&&visual.stone?visual.stone.normal:combatCapture(render,x,y,r,top,w,h);
  if(stone&&!visual.stone){visual.stone=combatStone(sprite,r,top,w,h);visual.stoneSince=tm}
  if(trail){
   g.save();g.globalAlpha*=dodge<.76?.36*(1-dodge/.76):.18;
   for(let j=1;j<=2;j++){
    const L=j*(dodge<.76?10+19*dodge:10);
    g.drawImage(sprite,0,0,w,h,x-r-L*Math.cos(face),y-top-L*Math.sin(face),w,h);g.globalAlpha*=.5;
   }
   g.restore();
  }
  if(mask&F.armor)combatOutline(sprite,x-r,y-top,w,h,'#80caff',2,.8);
  if(colors&F.silence)combatOutline(sprite,x-r,y-top,w,h,DEBC.silence,colors&(F.poison|F.bleed)?7:4.5,.85+.14*Math.sin(tm*6));
  if(colors&F.poison)combatOutline(sprite,x-r,y-top,w,h,DEBC.poison,4.5,mask&F.poisonTick?1:.94);
  if(colors&F.bleed)combatOutline(sprite,x-r,y-top,w,h,'#ff314d',colors&F.poison?2:4.5,mask&F.bleedTick?1:.78);
  g.drawImage(sprite,0,0,w,h,x-r,y-top,w,h);
  if(mask&F.armor){
   combatClear(combatTint,w,h);combatTint.drawImage(sprite,0,0,w,h,0,0,w,h);
   combatTint.globalCompositeOperation='source-in';
   const v=top-(tm*50)%95,glint=combatTint.createLinearGradient(r-10,v-12,r,v+12);
   glint.addColorStop(0,'#468fff30');glint.addColorStop(.5,'#c7fcffad');glint.addColorStop(1,'#468fff30');
   combatTint.fillStyle=glint;combatTint.fillRect(r-18,top-44,36,39);
   combatTint.globalCompositeOperation='source-over';g.drawImage(combatTint.canvas,0,0,w,h,x-r,y-top,w,h);
  }
  if(stone){
   const reach=Math.min(1,Math.max(0,(tm-visual.stoneSince)/.23));
   g.save();g.beginPath();g.rect(x-r,y+44-h*reach,w,h*reach);g.clip();
   g.drawImage(visual.stone.gray,x-r,y-top);g.restore();
  }
 }else render();
 if(!(mask&F.chain)&&mask&(F.slow|F.root))combatIce(x,y,radius,!!(mask&F.root),tm);
 const bubbleR=mob?Math.max(28,radius*1.35):look?.mo?49:35;
 const bubbleY=mob?Math.max(37,radius*1.65):look?.mo?55:48;
 if(mask&(F.immune|F.absorb)){
  const level=mask&F.immune?0:combatAbsorb(actor)?fxCapacity(actor):look?.cracks??s.cracks??0;
  g.save();if(level===3)g.globalAlpha*=.79+.2*Math.sin(tm*11);
  combatBubble(x,y,bubbleR,bubbleY,!!(mask&F.immune),visual.hit,tm,level);
  fxCracks(x,y,bubbleR,bubbleY,level,tm);g.restore();
 }
 combatFragments(x,y-radius,Math.max(23,radius),tm-(visual.stoneEnded??-1),'#a6abb2');
 combatFragments(x,y-bubbleY*.77,bubbleR,tm-(visual.shieldEnded??-1),'#ffdf84');
 if(!mask&&tm-(visual.stoneEnded??-1)>=.38&&tm-(visual.shieldEnded??-1)>=.38)combatVisuals.delete(actor);
}

{const previous=drawHero;drawHero=function(x,y,cls,race,look,f,wk,sw,spin,hurt,dead,tm,ref){
 if(!ref||g.canvas!==cv||(!ref.db&&ref!==P&&peers.get(ref.id)!==ref))return previous.apply(this,arguments);
 if(dead||(look?.st&&ref!==P)){combatVisuals.delete(ref);return previous.apply(this,arguments)}
 const local=ref===P,player=local||peers.get(ref.id)===ref;
 if(local&&!!look?.pb!==!!guardActive())look={...look,pb:guardActive()?1:0};
 const mask=combatMask(ref,look);
 const pose=mask&combatFx.stone&&look?.cc?{...look,cc:undefined}:look;
 const radius=look?.mo||look?.ins?33:Number.isFinite(ref.r)&&ref.r>0?ref.r:17;
 const result=drawCombatActor(ref,look,x,y,tm,mask,radius,false,
  ()=>previous.call(this,x,y,cls,race,pose,f,wk,sw,spin,hurt,dead,tm,ref));
 if(player&&look?.pb){
  if(ref.guardAt==null)ref.guardAt=tm;
  const age=local?(performance.now()-P.par.t0)/1000:tm-ref.guardAt;
  if(local||age<=.65)drawGuard(x,y,f,Math.max(0,age));
 }else ref.guardAt=null;
 return result;
}}
{const previous=drawPeerHero;drawPeerHero=function(q,tm){
 if(!q.dead&&!q.lk?.st&&combatMask(q,q.lk))
  return drawHero(q.x,q.y,q.c,q.r,worldHeroLook(q.lk),q.f,q.wk,q.swing,q.spin||0,0,q.dead,tm,q);
 return previous.apply(this,arguments);
}}
{const previous=drawMob;drawMob=function(m,tm){
 if(!m||m.ai||m.arb||g.canvas!==cv)return previous.apply(this,arguments);
 if(m.dead){combatVisuals.delete(m);return previous.apply(this,arguments)}
 return drawCombatActor(m,m.lk,m.x,m.y,tm,combatMask(m,m.lk),m.r||17,true,()=>previous.apply(this,arguments));
}}

/* ================= Lindbyn polish 2 · levande by (Robin 2026-12-12) =================
   Byliv: skyltar, marknadsstånd, tvättlina, vimplar, höns, katt, fjärilar,
   vedstaplar/tunnor/kärra, trädgårdar, NPC:er som möts och småpratar,
   rikare interiörer och fågelkvitter. Inga quest-/balansändringar. */
const LIND_SIGN=['Bageri','Borgmästare','Smedja','Värdshus Linden','Örtstuga','Jägarstuga','Majas hus','Övergivet'];
function lindSign(i,tm){
 const H0=LIND_HOUSES[i],cx=(H0[0]+Math.floor(H0[2]/2)+.5)*T,base=(H0[1]+H0[3])*T+8;
 const x=cx+52,y=base,sw=Math.sin(tm*1.6+i*1.7)*.045;
 g.save();g.translate(x,y);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,26,6,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-3,-92,6,92);g.fillRect(-3,-92,44,6);
 g.translate(20,-86);g.rotate(sw);
 g.strokeStyle='#3a2a1e';g.lineWidth=2;g.beginPath();
 g.moveTo(-16,0);g.lineTo(-16,10);g.moveTo(16,0);g.lineTo(16,10);g.stroke();
 const t=LIND_SIGN[i];g.font='700 14px Georgia,serif';
 const w=Math.max(64,g.measureText(t).width+22);
 g.fillStyle='#7a5230';g.beginPath();g.roundRect(-w/2,10,w,30,6);g.fill();
 g.fillStyle='#8f6238';g.beginPath();g.roundRect(-w/2+3,13,w-6,24,5);g.fill();
 g.strokeStyle='#5a3a20';g.lineWidth=2;g.beginPath();g.roundRect(-w/2,10,w,30,6);g.stroke();
 g.fillStyle='#ffe9b8';g.textAlign='center';g.textBaseline='middle';
 g.fillText(t,0,26);
 g.restore();
}
function lindStall(tm){
 const x=100.2*T,y=110.6*T;g.save();g.translate(x,y);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(0,6,86,15,0,0,7);g.fill();
 g.fillStyle='#5a4030';g.fillRect(-72,-84,7,88);g.fillRect(65,-84,7,88);
 for(let k=0;k<8;k++){g.fillStyle=k%2?'#c2531f':'#f6ead2';
  g.beginPath();g.moveTo(-86+k*21.5,-84);g.lineTo(-64.5+k*21.5,-84);
  g.lineTo(-72+k*21.5,-118);g.lineTo(-93+k*21.5,-118);g.closePath();g.fill()}
 g.fillStyle='#7a5230';g.fillRect(-78,-34,156,12);
 g.fillStyle='#5a3a20';g.fillRect(-78,-22,156,26);
 g.fillStyle='#8f6238';g.fillRect(-78,-34,156,4);
 const goods=[['#d94a3a',-58],['#f2b04a',-30],['#7ab86a',-2],['#e8c46a',28],['#c96ae8',54]];
 for(const [c,gx] of goods){g.fillStyle='#9a6a42';g.fillRect(gx-13,-48,26,15);
  for(let k=0;k<5;k++){g.fillStyle=c;g.beginPath();
   g.arc(gx-8+(k%3)*8,-50-Math.floor(k/3)*7,5,0,7);g.fill()}}
 g.fillStyle='#6a4426';g.beginPath();g.ellipse(-92,2,15,19,0,0,7);g.fill();
 g.strokeStyle='#2a1a0e';g.lineWidth=3;g.beginPath();
 g.moveTo(-106,-4);g.lineTo(-78,-4);g.moveTo(-106,10);g.lineTo(-78,10);g.stroke();
 g.fillStyle='#b89a6a';g.beginPath();g.ellipse(92,4,15,13,0,0,7);g.fill();
 g.fillStyle='#8a6a40';g.fillRect(88,-12,8,7);
 const sway=Math.sin(tm*2)*2;
 g.fillStyle='#3a2a1e';g.fillRect(-2,-132,4,14);
 g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(0,-108,24,0,7);g.fill();
 g.fillStyle='#ffd98a';g.fillRect(-5,-116+sway*.2,10,13);
 g.restore();
}
function lindLaundry(tm){
 const x1=99.2*T,x2=103.4*T,y=99.3*T;g.save();
 g.fillStyle='#5a4030';g.fillRect(x1-3,y-78,6,80);g.fillRect(x2-3,y-78,6,80);
 g.strokeStyle='rgba(240,230,210,.9)';g.lineWidth=2;g.beginPath();
 g.moveTo(x1,y-76);g.quadraticCurveTo((x1+x2)/2,y-64,x2,y-76);g.stroke();
 const cols=['#f6ead2','#e88aa0','#8ab8e8','#f2d98a','#a8d89a','#f6ead2'];
 for(let k=0;k<6;k++){const f=.08+k*.16,cx=x1+(x2-x1)*f;
  const cy=y-76+Math.sin(f*Math.PI)*6,wave=Math.sin(tm*2.6+k*1.4)*3;
  g.fillStyle=cols[k];g.beginPath();
  g.moveTo(cx-13,cy);g.lineTo(cx+13,cy);
  g.lineTo(cx+13+wave,cy+30);g.quadraticCurveTo(cx,cy+36+wave*.5,cx-13+wave,cy+30);
  g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.08)';g.fillRect(cx-13,cy,26,4)}
 g.restore();
}
function lindBunting(x1,y1,x2,y2,tm){
 const cols=['#e86a8a','#f2d04a','#7ab86a','#6ab8e8','#c96ae8','#f29a4a'];
 g.save();g.strokeStyle='rgba(90,64,48,.85)';g.lineWidth=2;g.beginPath();
 g.moveTo(x1,y1);g.quadraticCurveTo((x1+x2)/2,Math.max(y1,y2)+34,x2,y2);g.stroke();
 for(let k=0;k<11;k++){const f=.05+k*.09;
  const px=x1+(x2-x1)*f,py=y1+(y2-y1)*f+Math.sin(f*Math.PI)*30;
  const fl=Math.sin(tm*3+k*1.3)*2;
  g.fillStyle=cols[k%6];g.beginPath();
  g.moveTo(px-9,py);g.lineTo(px+9,py);g.lineTo(px+fl,py+20);g.closePath();g.fill()}
 g.restore();
}
function lindProps(tm){
 /* vedstaplar + tunnor + kärra */
 const wood=(x,y)=>{g.save();g.translate(x,y);
  g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,4,44,9,0,0,7);g.fill();
  for(let r=0;r<3;r++)for(let k=0;k<5-r;k++){
   const lx=-36+k*18+r*9,ly=-8-r*15;
   g.fillStyle='#8a5f36';g.beginPath();g.arc(lx,ly,8.5,0,7);g.fill();
   g.fillStyle='#c9a26a';g.beginPath();g.arc(lx,ly,6,0,7);g.fill();
   g.strokeStyle='#9a743f';g.lineWidth=1.5;g.beginPath();g.arc(lx,ly,3,0,7);g.stroke()}
  g.restore()};
 wood(102.5*T,117.6*T);wood(121.5*T,113.8*T);wood(96.5*T,98.6*T);
 const barrel=(x,y)=>{g.save();g.translate(x,y);
  g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,16,17,5,0,0,7);g.fill();
  g.fillStyle='#6a4426';g.beginPath();g.ellipse(0,0,16,20,0,0,7);g.fill();
  g.strokeStyle='#2a1a0e';g.lineWidth=3;g.beginPath();
  g.moveTo(-15,-7);g.lineTo(15,-7);g.moveTo(-15,8);g.lineTo(15,8);g.stroke();
  g.fillStyle='#8a5a32';g.beginPath();g.ellipse(0,-15,13,5,0,0,7);g.fill();g.restore()};
 barrel(109.3*T,118.8*T);barrel(110.1*T,119.1*T);barrel(99.6*T,98.9*T);barrel(114.2*T,101.2*T);
 /* kärra vid smedjan */
 g.save();g.translate(101.8*T,119.8*T);g.rotate(-.04);
 g.fillStyle='rgba(58,38,18,.28)';g.beginPath();g.ellipse(0,14,72,13,0,0,7);g.fill();
 g.fillStyle='#7a5230';g.fillRect(-58,-26,116,30);
 g.fillStyle='#8f6238';g.fillRect(-58,-26,116,7);
 g.strokeStyle='#5a3a20';g.lineWidth=3;g.strokeRect(-58,-26,116,30);
 for(let k=0;k<4;k++){g.fillStyle='#c9a26a';g.beginPath();
  g.ellipse(-38+k*25,-32,15,9,0,0,7);g.fill()}
 g.strokeStyle='#4a3420';g.lineWidth=5;g.beginPath();
 g.moveTo(56,-8);g.lineTo(96,8);g.moveTo(56,2);g.lineTo(96,14);g.stroke();
 for(const dir of[-1,1]){g.save();g.translate(dir*40,12);
  g.strokeStyle='#4a3420';g.lineWidth=5;g.beginPath();g.arc(0,0,17,0,7);g.stroke();
  g.lineWidth=3;for(let k=0;k<4;k++){const a=k*Math.PI/4;
   g.beginPath();g.moveTo(-Math.cos(a)*16,-Math.sin(a)*16);
   g.lineTo(Math.cos(a)*16,Math.sin(a)*16);g.stroke()}
  g.fillStyle='#2a1a0e';g.beginPath();g.arc(0,0,4,0,7);g.fill();g.restore()}
 g.restore();
 /* trädgårdar: odlingsbäddar med grönt + blommor */
 const garden=(x,y,w)=>{g.save();g.translate(x,y);
  g.fillStyle='#5a4230';g.beginPath();g.roundRect(-w/2,-14,w,34,8);g.fill();
  g.fillStyle='#6a4e38';g.beginPath();g.roundRect(-w/2+4,-10,w-8,26,6);g.fill();
  const cols=['#7ab86a','#a8d89a','#e86a8a','#f2d04a','#ffffff'];
  for(let k=0;k<Math.floor(w/16);k++)for(let r=0;r<2;r++){
   const px=-w/2+12+k*16,py=-2+r*13;
   g.fillStyle='#4a7a3a';g.beginPath();g.arc(px,py,6,0,7);g.fill();
   g.fillStyle=cols[(k+r*2)%5];g.beginPath();g.arc(px,py-3,3,0,7);g.fill()}
  g.restore()};
 garden(86.5*T,114.8*T,150);garden(95.5*T,87.6*T,120);garden(118.5*T,99.4*T,130);
}
function lindChicken(cx,cy,tm,seed,col){
 const a=tm*.14+seed*2.1,x=cx+Math.cos(a)*(34+seed*9),y=cy+Math.sin(a*1.3)*(20+seed*5);
 const dir=Math.cos(a+1.57)>0?1:-1,peck=Math.max(0,Math.sin(tm*2.2+seed*3))>.86?1:0;
 g.save();g.translate(x,y);g.scale(dir,1);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,13,4,0,0,7);g.fill();
 g.strokeStyle='#d98a3a';g.lineWidth=2;g.beginPath();
 g.moveTo(-3,-2);g.lineTo(-3,3);g.moveTo(4,-2);g.lineTo(4,3);g.stroke();
 g.fillStyle=col;g.beginPath();g.ellipse(0,-9,13,9,-.25,0,7);g.fill();
 g.beginPath();g.moveTo(-11,-13);g.lineTo(-19,-22);g.lineTo(-7,-18);g.closePath();g.fill();
 const hy=peck?-6:-19,hx=peck?15:11;
 g.beginPath();g.arc(hx,hy,6,0,7);g.fill();
 g.fillStyle='#e84a3a';g.beginPath();g.arc(hx-1,hy-6,3.4,0,7);g.arc(hx+3,hy-5,2.6,0,7);g.fill();
 g.fillStyle='#f2a03a';g.beginPath();g.moveTo(hx+5,hy-1);g.lineTo(hx+11,hy+1);g.lineTo(hx+5,hy+3);g.closePath();g.fill();
 g.fillStyle='#2a1a0e';g.beginPath();g.arc(hx+2,hy-1,1.4,0,7);g.fill();
 g.restore();
}
function lindCat(tm){
 const f=(Math.sin(tm*.07)+1)/2,x=(102+f*7)*T,y=(108.6+Math.sin(tm*.07+1.2)*1.1)*T;
 const dir=Math.cos(tm*.07)>0?1:-1,step=Math.sin(tm*7)*3;
 g.save();g.translate(x,y);g.scale(dir,1);
 g.fillStyle='rgba(58,38,18,.25)';g.beginPath();g.ellipse(0,3,17,5,0,0,7);g.fill();
 g.strokeStyle='#d98a3a';g.lineWidth=4;g.lineCap='round';g.beginPath();
 g.moveTo(-14,-10);g.quadraticCurveTo(-26,-16,-24,-30+Math.sin(tm*2.4)*4);g.stroke();
 g.fillStyle='#e89a4a';g.beginPath();g.ellipse(0,-10,17,10,0,0,7);g.fill();
 g.strokeStyle='#c47a2e';g.lineWidth=3;g.beginPath();
 for(let k=0;k<3;k++){g.moveTo(-7+k*7,-19);g.lineTo(-7+k*7,-12)}g.stroke();
 g.strokeStyle='#d98a3a';g.lineWidth=4;g.beginPath();
 g.moveTo(-10,-4);g.lineTo(-10+step,3);g.moveTo(9,-4);g.lineTo(9-step,3);g.stroke();
 g.fillStyle='#e89a4a';g.beginPath();g.arc(16,-17,8,0,7);g.fill();
 g.beginPath();g.moveTo(10,-22);g.lineTo(11,-30);g.lineTo(16,-24);g.closePath();g.fill();
 g.beginPath();g.moveTo(18,-24);g.lineTo(22,-30);g.lineTo(23,-21);g.closePath();g.fill();
 g.fillStyle='#f6ead2';g.beginPath();g.ellipse(19,-13,5,4,0,0,7);g.fill();
 g.fillStyle='#2a1a0e';g.beginPath();g.arc(18,-18,1.6,0,7);g.fill();
 g.restore();
}
function lindButterflies(tm){
 const cols=['#e86ae8','#f2d04a','#6ab8e8','#f29a4a','#ffffff','#e86a8a'];
 for(let k=0;k<7;k++){
  const cx=(100+((k*37)%13))*T,cy=(101+((k*23)%10))*T;
  const x=cx+Math.sin(tm*.5+k*2.2)*46,y=cy+Math.cos(tm*.7+k*1.7)*26-24;
  const flap=Math.abs(Math.sin(tm*11+k*2))*.9+.15;
  g.save();g.translate(x,y);g.fillStyle=cols[k%6];
  for(const dir of[-1,1]){g.save();g.scale(dir*flap,1);
   g.beginPath();g.ellipse(6,-2,7,4.5,-.5,0,7);g.fill();
   g.beginPath();g.ellipse(5,3,5.5,3.6,.5,0,7);g.fill();g.restore()}
  g.fillStyle='#3a2a1e';g.beginPath();g.ellipse(0,0,1.8,5,0,0,7);g.fill();
  g.restore()}
}
{if(typeof v6Ents==='function'){const _lp2=v6Ents;
 v6Ents=function(ents,vis,tm){const r=_lp2.apply(this,arguments);
  try{if(Z&&Z.z==='lindbyn'){
   LIND_HOUSES.forEach((H0,i)=>{const y=(H0[1]+H0[3])*T+8;
    if(vis({x:(H0[0]+H0[2]/2)*T,y},560))ents.push({y:y+2,d:()=>lindSign(i,tm)})});
   if(vis({x:100.2*T,y:110.6*T},560))ents.push({y:110.6*T+4,d:()=>lindStall(tm)});
   if(vis({x:101.3*T,y:99.3*T},560))ents.push({y:99.3*T+2,d:()=>lindLaundry(tm)});
   if(vis({x:105.5*T,y:106*T},700))ents.push({y:112*T,d:()=>{
     lindBunting(101.6*T,101.8*T,109.4*T,101.8*T,tm);
     lindBunting(101.6*T,110.2*T,109.4*T,110.2*T,tm)}});
   if(vis({x:105*T,y:110*T},760))ents.push({y:113*T,d:()=>lindProps(tm)});
   if(vis({x:103*T,y:109*T},620))ents.push({y:111.5*T,d:()=>{
     lindChicken(102.6*T,110.8*T,tm,1,'#f6ead2');
     lindChicken(103.4*T,111.4*T,tm,2,'#c98a5a');
     lindChicken(97.5*T,100.4*T,tm,3,'#f6ead2');
     lindChicken(98.3*T,101*T,tm,4,'#8a6a4a');
     lindChicken(113.5*T,109.8*T,tm,5,'#e8d8b8');
     lindCat(tm);lindButterflies(tm)}});
  }else if(Z&&String(Z.z).startsWith('lindhus:')){
   const i=+Z.z.slice(8);
   ents.push({y:-1e8,d:()=>lindInLight(i,tm)});
   ents.push({y:11.6*T,d:()=>lindInDetails(i,tm)});
  }}catch(e){}
  return r}}}
/* --- rikare interiörer: extra möbler + smådetaljer + fönsterljus --- */
const LIND_FURN2=[
 [['shelf',14,4,2],['sack',15,10],['barrel',4,10],['chair',7,8],['chair',11,8]],
 [['chest',15,10],['mirror',15,4,2],['chair',8,9],['shelf',7,4,2]],
 [['barrel',13,10],['barrel',14,10],['crate',15,7],['rack',6,4,2],['sack',11,10]],
 [['barrel',15,7],['table',7,10,2],['chair',6,10],['chair',12,8],['chand',7,7],['shelf',15,4,2]],
 [['herbs',3,7],['herbs',15,7],['herbs',6,10],['sack',14,10],['loom',14,4,2]],
 [['crate',4,10],['sack',6,10],['chair',11,8],['barrel',15,10]],
 [['chest',14,10],['chair',11,8],['rug',4,8,3],['shelf',14,4,2]],
 [['crate',5,10],['barrel',15,10],['net',13,4,3],['chair',7,9],['sack',11,10]]];
{const _li2=lindInterior;lindInterior=function(i){
 const Zi=_li2.apply(this,arguments);
 try{for(const f of LIND_FURN2[i]||[]){const [k,x,y,w]=f,ww=w||1;
   Zi.furn.push({k,x,y,w:ww});
   if(!['rug','chand','chair','herbs','net','sack','mirror'].includes(k))
    for(let j=0;j<ww;j++)Zi.fb.add(y*Zi.N+x+j)}}catch(e){}
 return Zi}}
function lindInLight(i,tm){
 /* varma fönsterljusfläckar på golvet + ljusstrimma */
 g.save();
 for(const [x,y] of [[5.5,7.5],[13.5,8.5]]){
  const gr=g.createRadialGradient(x*T,y*T,8,x*T,y*T,120);
  gr.addColorStop(0,'rgba(255,220,150,.34)');gr.addColorStop(1,'rgba(255,220,150,0)');
  g.fillStyle=gr;g.beginPath();g.ellipse(x*T,y*T,120,64,-.35,0,7);g.fill()}
 g.fillStyle='rgba(255,232,180,.13)';
 g.beginPath();g.moveTo(4.6*T,4.2*T);g.lineTo(6.6*T,4.2*T);
 g.lineTo(9*T,10.6*T);g.lineTo(6.4*T,10.6*T);g.closePath();g.fill();
 g.restore();
}
function lindInDetails(i,tm){
 g.save();
 const loaf=(x,y)=>{g.fillStyle='#c98a4a';g.beginPath();g.ellipse(x,y,13,8,0,0,7);g.fill();
  g.strokeStyle='#9a6430';g.lineWidth=2;g.beginPath();
  g.moveTo(x-6,y-4);g.lineTo(x-2,y+1);g.moveTo(x+1,y-5);g.lineTo(x+5,y);g.stroke()};
 const bottle=(x,y,c)=>{g.fillStyle=c;g.fillRect(x-4,y-14,8,14);
  g.fillRect(x-2,y-19,4,6);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x-3,y-12,2,9)};
 const mug=(x,y)=>{g.fillStyle='#d8c8a8';g.fillRect(x-5,y-8,10,9);
  g.strokeStyle='#d8c8a8';g.lineWidth=2;g.beginPath();g.arc(x+7,y-4,3.4,-1.2,1.2);g.stroke();
  g.fillStyle='#8a5a2a';g.fillRect(x-5,y-8,10,3)};
 if(i===0){loaf(6.2*T,5.1*T);loaf(7.1*T,5.15*T);loaf(9.6*T,7.1*T);loaf(10.4*T,7.15*T);
  g.fillStyle='#f6ead2';for(let k=0;k<7;k++){g.beginPath();
   g.arc((5.6+k*.32)*T,10.7*T,4,0,7);g.fill()}}
 else if(i===1){for(let k=0;k<5;k++){g.fillStyle=['#8a2a2a','#2a5a8a','#3a7a3a','#c9a26a','#6a3a8a'][k];
   g.fillRect((9.2+k*.28)*T,6.72*T,10,15)}
  bottle(11.6*T,7.1*T,'#3a7a5a');mug(8.6*T,7.1*T);
  g.fillStyle='#e8dcc2';g.fillRect(13.2*T,4.1*T,34,26);
  g.strokeStyle='#8a6a44';g.lineWidth=2;g.strokeRect(13.2*T,4.1*T,34,26);
  g.strokeStyle='#7ab86a';g.beginPath();g.moveTo(13.4*T,4.55*T);
  g.quadraticCurveTo(13.75*T,4.25*T,14.05*T,4.5*T);g.stroke();
  g.fillStyle='#c2531f';g.beginPath();g.arc(13.85*T,4.42*T,3,0,7);g.fill()}
 else if(i===2){const gl=.5+Math.sin(tm*6)*.25;
  g.globalCompositeOperation='lighter';
  const gr=g.createRadialGradient(8.5*T,6.2*T,4,8.5*T,6.2*T,70);
  gr.addColorStop(0,'rgba(255,170,70,'+gl+')');gr.addColorStop(1,'rgba(255,120,40,0)');
  g.fillStyle=gr;g.beginPath();g.arc(8.5*T,6.2*T,70,0,7);g.fill();
  g.globalCompositeOperation='source-over';
  g.strokeStyle='#5a4a3a';g.lineWidth=4;g.beginPath();
  g.moveTo(10.2*T,10.4*T);g.lineTo(11*T,9.6*T);g.stroke();
  g.fillStyle='#6a6a74';g.fillRect(10.85*T,9.35*T,18,10)}
 else if(i===3){mug(5.6*T,8.1*T);mug(10.6*T,8.1*T);mug(14.6*T,9.1*T);mug(7.6*T,10.1*T);
  bottle(4.8*T,5.1*T,'#7a3a2a');bottle(5.3*T,5.1*T,'#3a7a5a');bottle(5.8*T,5.1*T,'#c9a26a');
  loaf(11.4*T,8.15*T)}
 else if(i===4){bottle(4.6*T,4.15*T,'#5aff7a');bottle(5.2*T,4.15*T,'#c96ae8');
  bottle(12.6*T,4.15*T,'#6ab8e8');bottle(13.2*T,4.15*T,'#f2d04a');
  bottle(14.6*T,8.1*T,'#e86a8a');mug(13.8*T,8.1*T)}
 else if(i===5){g.strokeStyle='#8a6a44';g.lineWidth=3;g.beginPath();
  g.arc(14.5*T,5.2*T,26,-1.2,1.2);g.stroke();
  g.strokeStyle='rgba(240,230,210,.8)';g.lineWidth=1.5;g.beginPath();
  g.moveTo(14.5*T+Math.cos(-1.2)*26,5.2*T+Math.sin(-1.2)*26);
  g.lineTo(14.5*T+Math.cos(1.2)*26,5.2*T+Math.sin(1.2)*26);g.stroke();
  g.fillStyle='#7a5230';for(let k=0;k<3;k++)g.fillRect((5.4+k*.3)*T,10.55*T,9,22)}
 else if(i===6){g.fillStyle='#e84a6a';g.beginPath();g.arc(8.2*T,10.5*T,11,0,7);g.fill();
  g.fillStyle='#f6ead2';g.beginPath();g.arc(8.2*T,10.5*T,11,-.6,.9);g.lineTo(8.2*T,10.5*T);g.fill();
  const bc=['#e86a8a','#6ab8e8','#f2d04a'];
  bc.forEach((c,k)=>{g.fillStyle=c;g.fillRect((10.4+k*.42)*T,10.35*T,17,17);
   g.fillStyle='#fff';g.font='700 12px Georgia,serif';g.textAlign='center';
   g.fillText('ABC'[k],(10.4+k*.42)*T+8.5,10.35*T+13)});
  g.fillStyle='#c98a5a';g.beginPath();g.ellipse(5.6*T,8.6*T,10,13,0,0,7);g.fill();
  g.beginPath();g.arc(5.6*T,8.15*T,8,0,7);g.fill();
  g.beginPath();g.arc(5.35*T,7.9*T,4,0,7);g.arc(5.85*T,7.9*T,4,0,7);g.fill();
  g.fillStyle='#2a1a0e';g.beginPath();g.arc(5.45*T,8.1*T,1.5,0,7);
  g.arc(5.75*T,8.1*T,1.5,0,7);g.fill()}
 else if(i===7){g.strokeStyle='rgba(230,230,240,.55)';g.lineWidth=1.5;
  for(const [cx,cy,dir] of [[3.2,4.2,1],[16.8,4.2,-1],[3.2,11,-1]]){
   for(let k=0;k<5;k++){const a=k/4*Math.PI/2;
    g.beginPath();g.moveTo(cx*T,cy*T);
    g.lineTo(cx*T+Math.cos(a)*dir*44,cy*T+Math.sin(a)*(dir>0?44:-44));g.stroke()}
   for(let r=14;r<46;r+=10){g.beginPath();
    g.arc(cx*T,cy*T,r,dir>0?0:Math.PI,dir>0?Math.PI/2:Math.PI*1.5);g.stroke()}}
  g.fillStyle='rgba(160,170,180,.16)';g.fillRect(3*T,4*T,14*T,8*T)}
 g.restore();
}
/* --- NPC:er möts och småpratar: alla känner alla --- */
const LIND_CHAT=[
 ['Mormor Asta','Värdshusvärden Holger',100.8,108.6,['Holger, soppan i går — vad hade du i?','Hemlighet, Asta. Men brödet ditt gör halva jobbet.','Smickrare där. Plupp har du inte sett?','Inte sedan i morse. Han kommer hem till middagen.']],
 ['Borgmästare Lind','Gamle Ebbe',104.2,108.8,['Ebbe, tror du vargarna drar sig undan snart?','Skogen bestämmer, Lind. Vi bara lyssnar.','Du låter som Ylva.','Ylva låter som mig. Det är skillnad.']],
 ['Örtkvinnan Ylva','Lilla Maja',94.8,89.2,['Maja, se så fina blommorna blivit.','Plupp brukar nosa på dem! Han nyser alltid.','Då hittar han hem på doften, ska du se.','Tror du det? På riktigt?']],
 ['Smeden Torvald','Jägaren Björn',101.5,114.8,['Björn, spåren vid staketet?','Färska. Flocken testar oss.','Staketet håller. Jag har förstärkt det.','Bra. Jag håller skogen.']],
 ['Mormor Asta','Lilla Maja',100.6,101.8,['Maja lilla, har du ätit i dag?','Jag letar efter Plupp först!','Bröd i fickan, så orkar du leta.','Tack mormor Asta! Du är bäst.']],
 ['Gamle Ebbe','Värdshusvärden Holger',107.8,109.4,['Holger, en soppa till. Och sen draken.','Du har berättat om draken hundra gånger, Ebbe.','Hundraett, om soppan är god.','Då blir det hundraett.']]];
let lindChatIdx=0,lindChatBusy=null;
function lindChatRestore(){
 if(!lindChatBusy||!Z||Z.z!=='lindbyn')return;
 for(const n of lindChatBusy){if(n._lh){n.hx=n._lh[0];n.hy=n._lh[1];n.rad=n._lh[2];
  n.tx=n.hx;n.ty=n.hy;n.wait=0}}
 lindChatBusy=null}
setInterval(()=>{try{
 if(!hero||!Z||Z.z!=='lindbyn')return;
 if(document.getElementById('lindScene'))return;
 if(typeof lqBox!=='undefined'&&lqBox&&lqBox.style.display!=='none')return;
 lindChatRestore();
 const [an,bn,mx,my,lines]=LIND_CHAT[lindChatIdx++%LIND_CHAT.length];
 const A=Z.npcs.find(n=>n.n===an),B=Z.npcs.find(n=>n.n===bn);
 if(!A||!B)return;
 lindChatBusy=[A,B];
 [[A,mx-.9,my],[B,mx+.9,my]].forEach(([n,px,py])=>{
  if(!n._lh)n._lh=[n.hx,n.hy,n.rad];
  n.hx=px*T;n.hy=py*T;n.rad=.45*T;n.tx=n.hx;n.ty=n.hy;n.wait=0;n.ns=99});
 lines.forEach((l,k)=>{setTimeout(()=>{try{
   if(!Z||Z.z!=='lindbyn')return;
   const n=k%2?B:A;n.say=l;n.bub=performance.now();n.ns=99;
   n.f=Math.atan2((k%2?A:B).y-n.y,(k%2?A:B).x-n.x)}catch(e){}},4200+k*3600)});
}catch(e){}},21000);
/* --- fågelkvitter i Lindbyn (respekterar ljudinställningen) --- */
setInterval(()=>{try{
 if(!hero||!Z||Z.z!=='lindbyn')return;
 if(typeof AC==='undefined'||!AC||AC.state!=='running')return;
 if(typeof SETG!=='undefined'&&!SETG.sfx)return;
 if(Math.random()>.55)return;
 const t0=AC.currentTime+.05,notes=2+(Math.random()*3|0);
 for(let k=0;k<notes;k++){const o=AC.createOscillator(),gn=AC.createGain();
  const f=2300+Math.random()*1300,t=t0+k*(.14+Math.random()*.08);
  o.type='sine';o.frequency.setValueAtTime(f,t);
  o.frequency.exponentialRampToValueAtTime(f*(1.18+Math.random()*.25),t+.07);
  o.frequency.exponentialRampToValueAtTime(f*.92,t+.13);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.016,t+.02);
  gn.gain.exponentialRampToValueAtTime(.0001,t+.15);
  o.connect(gn).connect(AC.destination);o.start(t);o.stop(t+.18)}
}catch(e){}},4200);

/* v445 login polish: hjälp, version, mjuk ambient efter första tryck */
(function(){try{
 const bh=$('#bHelp'),hm=$('#helpModal'),hx=$('#bHelpX');
 const hmClose=()=>{if(hm)hm.hidden=true};
 if(bh&&hm)bh.onclick=()=>{hm.hidden=false};
 if(hx)hx.onclick=hmClose;
 if(hm)hm.addEventListener('pointerdown',e=>{if(e.target===hm)hmClose()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hmClose()});
 const v=$('#lgVer');if(v&&typeof BUILD!=='undefined')v.textContent='Mörkervalv v'+BUILD;
 let started=0,gain=null;
 const stop=()=>{if(gain){try{gain.gain.setTargetAtTime(0,AC.currentTime,.4)}catch(e){}gain=null}};
 document.addEventListener('pointerdown',function once(){document.removeEventListener('pointerdown',once);
  try{if(started||typeof SETG==='undefined'||!SETG.mus)return;const st=$('#start');if(!st||st.hidden)return;started=1;
   if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume();
   gain=AC.createGain();gain.gain.value=0;gain.gain.setTargetAtTime(.05,AC.currentTime,1.2);
   const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;gain.connect(f);f.connect(AC.destination);
   [146.8,220,293.7,349.2].forEach((fr,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=i?'sine':'triangle';o.frequency.value=fr;g.gain.value=.25/(i+1);o.connect(g);g.connect(gain);o.start()});
   const iv=setInterval(()=>{const s2=$('#start');if(!s2||s2.hidden){clearInterval(iv);stop()}},800);
  }catch(e){}});
}catch(e){}})();

/* v449 · unika klannamn + unika spelarnamn (Robin 2026-12-12).
   Register i Firestore: klannamn/<normerat namn> och namn/<normerat namn>.
   Äldre dubbletter hittas genom skanning av guilds- resp. top-samlingen.
   Klienttvingat (serverregler saknas ännu, steg 3 vilar): bara egen klan/egen
   hjälte ändras, aldrig andras data. */
(function(){try{
const nnNorm=s=>clean(s).toLowerCase().replace(/\s+/g,' ');
const nnKey=s=>encodeURIComponent(nnNorm(s));
const clanAge=d=>{const m=(d&&d.m)||{};let t=Infinity;for(const k in m)t=Math.min(t,num(m[k]&&m[k].t)||Infinity);return t};
async function scanGuilds(){try{const s=await db.collection('guilds').limit(400).get();return s.docs.map(d=>({id:d.id,d:d.data()||{}}))}catch(e){return[]}}
async function clanNameTaken(name,exceptId){
 const n=nnNorm(name);if(!db)return false;
 try{const r=await db.doc('klannamn/'+nnKey(name)).get();const gid=r.exists?(r.data()||{}).gid:null;
  if(gid&&gid!==exceptId){/* registerpost vars klan raderats ska inte blockera namnet för evigt */
   try{const g=await db.doc('guilds/'+gid).get();if(g.exists)return true}catch(e){return true}}}catch(e){}
 const all=await scanGuilds();
 return all.some(g=>g.id!==exceptId&&nnNorm(g.d.n)===n)}
/* egen klan med samma namn (grundad vid tidigare försök men hjälten hann
   inte sparas): återta den i stället för "namnet är upptaget" för evigt */
async function ownClanByName(name){
 const n=nnNorm(name);const all=await scanGuilds();
 const hit=all.find(g=>nnNorm(g.d.n)===n&&(g.d.o===uid||(g.d.m&&g.d.m[uid])));
 return hit?{id:hit.id,n:clean(hit.d.n).slice(0,20)}:null}
async function claimClanName(name,gid){try{await db.doc('klannamn/'+nnKey(name)).set({n:clean(name).slice(0,20),gid,o:uid,t:Date.now()})}catch(e){}}
/* skapa klan: neka upptaget namn */
const _guildCreate=guildCreate;
guildCreate=async function(name){
 name=clean(name).slice(0,20);
 if(name.length>=3&&db&&uid&&hero&&!hero.guild){
  const own=await ownClanByName(name);
  if(own){hero.guild=own;guildSub();dirty=1;try{save()}catch(e){}msg('Du är redan med i klanen '+own.n+' — den är återtagen');renderPnl();return null}
  if(hero.gold>=100&&await clanNameTaken(name,null)){const t='Klannamnet "'+name+'" är redan upptaget — välj ett annat';msg(t);return t}}
 const before=hero&&hero.guild;
 const err=await _guildCreate(name);
 if(hero&&hero.guild&&hero.guild!==before)claimClanName(hero.guild.n,hero.guild.id);
 return err};
/* tvingande namnbyte för ledare av yngre dubblettklan; avbryt = upplös klanen */
let clanDlgOpen=false;
function clanRenameDialog(){
 if(clanDlgOpen||!hero||!hero.guild)return;clanDlgOpen=true;
 const old=hero.guild.n;
 const inp=el('input',{maxLength:20,placeholder:'Nytt klannamn',value:old+' II'});
 const err=el('p',{className:'small',style:'color:#ff8a6a'});
 const done=()=>{clanDlgOpen=false;closePnl()};
 const save=async()=>{
  const name=clean(inp.value).slice(0,20);
  if(name.length<3){err.textContent='Namnet måste ha minst 3 tecken.';return}
  if(nnNorm(name)===nnNorm(old)){err.textContent='Det är samma namn som nu — välj ett annat.';return}
  if(await clanNameTaken(name,hero.guild.id)){err.textContent='"'+name+'" är också upptaget — välj ett annat.';return}
  try{
   await db.doc('guilds/'+hero.guild.id).update({n:name});
   hero.guild.n=name;if(gData)gData.n=name;
   claimClanName(name,hero.guild.id);dirty=1;save0();
   msg('Klanen heter nu '+name);done();renderPnl();
  }catch(e){err.textContent='Det gick inte att spara — försök igen.'}};
 const disband=async()=>{
  try{await db.doc('guilds/'+hero.guild.id).delete()}catch(e){}
  hero.guild=null;gData=null;dirty=1;save0();
  msg('Klanen "'+old+'" upplöstes');done();renderPnl()};
 PANELS.klannamn=T2=>{T2.textContent='Klannamnet är upptaget';
  pnlB.append(
   Pp('En äldre klan heter redan "'+old+'". Klannamn måste vara unika, så du som klanledare måste byta namn på din klan.',''),
   inp,err,
   el('div',{className:'row'},Bt('Byt namn',save,'gold')),
   Pp('Varning: stänger du den här rutan utan att byta namn upplöses klanen "'+old+'" direkt.','small','color:#ff8a6a'),
   el('div',{className:'row'},Bt('Upplös klanen',disband,'red')))};
 openPnl('klannamn');
 /* stängning via ✕/utanför/Esc = avbryt = upplös (Robins regel) */
 const iv=setInterval(()=>{if(pnlK!=='klannamn'){clearInterval(iv);if(clanDlgOpen){clanDlgOpen=false;disband()}}},400)}
function save0(){try{save()}catch(e){}}
async function clanDupCheck(){
 if(!db||!uid||!hero||!hero.guild||clanDlgOpen)return;
 try{
  const mine=await db.doc('guilds/'+hero.guild.id).get();
  if(!mine.exists)return;
  const md=mine.data()||{};
  if(md.o!==uid)return; /* bara ledaren tvingas */
  const all=await scanGuilds();
  const n=nnNorm(md.n||hero.guild.n);
  const older=all.filter(g=>g.id!==hero.guild.id&&nnNorm(g.d.n)===n&&clanAge(g.d)<clanAge(md));
  if(older.length){clanRenameDialog();return}
  claimClanName(md.n||hero.guild.n,hero.guild.id);
 }catch(e){}}
/* unika spelarnamn */
async function heroNameTaken(name,exceptHid){
 const n=nnNorm(name);if(!db)return false;
 try{const r=await db.doc('namn/'+nnKey(name)).get();if(r.exists&&(r.data()||{}).hid!==exceptHid)return true}catch(e){}
 try{const s=await db.collection('top').limit(400).get();
  return s.docs.some(d=>{const v=d.data()||{};return nnNorm(v.n)===n&&d.id!=='h'+hash(uid+':'+exceptHid)})}catch(e){return false}}
async function claimHeroName(name,hid){try{await db.doc('namn/'+nnKey(name)).set({n:clean(name).slice(0,16),hid,o:uid,t:Date.now()})}catch(e){}}
async function heroDupCheck(){
 if(!db||!uid||!hero)return;
 try{
  const reg=await db.doc('namn/'+nnKey(hero.name)).get();
  if(reg.exists&&(reg.data()||{}).hid===hero.id)return; /* namnet är vårt */
  const taken=await heroNameTaken(hero.name,hero.id);
  if(!taken){claimHeroName(hero.name,hero.id);return}
  /* äldre hjälte med samma namn finns: byt till Namn-<slumpnummer> */
  const base=hero.name.replace(/-\d+$/,'');
  for(let i=0;i<12;i++){
   const cand=(base+'-'+(100+Math.floor(Math.random()*9900))).slice(0,16);
   if(!(await heroNameTaken(cand,hero.id))){
    const old=hero.name;hero.name=cand;dirty=1;save0();
    claimHeroName(cand,hero.id);
    msg('Namnet "'+old+'" var upptaget — du heter nu '+cand);
    try{addChat('s','System','Namnet "'+old+'" tillhörde en äldre hjälte. Ditt nya namn är '+cand+'.')}catch(e){}
    return}}
 }catch(e){}}
/* hjälteskapande: neka upptaget namn */
document.addEventListener('submit',async e=>{
 if(!e.target||e.target.id!=='newF')return;
 const inp=document.querySelector('#nm');const n=clean(inp&&inp.value).slice(0,16);
 if(!n||!db||!uid)return;
 if(roster.some(h=>nnNorm(h.name)===nnNorm(n))){e.preventDefault();e.stopImmediatePropagation();msg('Du har redan en hjälte som heter '+n);return}
 /* synkron del klar; asynkron kontroll via register/top innan skapande */
 e.preventDefault();e.stopImmediatePropagation();
 if(await heroNameTaken(n,null)){msg('Namnet "'+n+'" är redan upptaget — välj ett annat');if(inp)inp.focus();return}
 if(roster.length>=8){msg('Du har redan 8 hjältar');return}
 const h=newHero(n,cls,race);h.app=fixAp(app);if(inp)inp.value='';
 claimHeroName(n,h.id);begin(h)},true);
/* kör kontrollerna vid inloggning */
const _loginCheck=loginCheck;
loginCheck=function(){const r=_loginCheck.apply(this,arguments);
 setTimeout(()=>{heroDupCheck();clanDupCheck()},2500);return r};
window.__unikNamn={clanNameTaken,heroNameTaken,clanDupCheck,heroDupCheck,clanRenameDialog};
}catch(e){try{console.error('uniknamn',e)}catch(_){}}})();


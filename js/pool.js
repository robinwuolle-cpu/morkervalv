/* Mörkervalv · pool — object pooling för kortlivade grafikobjekt (Performance Update steg 2)
   Poolar: fx (magiska effekter/ringar/rök/eld), txt (flytande skadesiffror), shots (projektiler),
   PT (partiklar inkl. rök/eld), GFX.wp (väder/stridspartiklar), GFX.dec (markdekor/lootspår),
   GFX.amb (omgivningspartiklar), GFX.crit (kritter), GFX.lights (ljuskällor, looteffekter),
   TRP (spårpartiklar). Bara grafik/tillfälliga objekt — ingen balans, träffsäkerhet, livslängd
   eller synk ändras: samma fält, samma värden, samma ordning i arrayerna.
   Full återställning: poolGet raderar ALLA nycklar på det återanvända objektet innan det fylls
   på nytt (viktigt: t.ex. fx.pe och shots.sent får aldrig följa med till nästa liv).
   Begränsade poolstorlekar per kategori; överskott släpps till GC som förut.
   poolSweep städar arrayen på plats (samma array-identitet, ingen ny array per frame)
   och lämnar döda objekt till poolen. */
const POOL={
 cap:{fx:256,txt:96,shots:128,pt:512,wp:512,dec:96,amb:64,crit:16,lights:160,trp:256},
 free:{fx:[],txt:[],shots:[],pt:[],wp:[],dec:[],amb:[],crit:[],lights:[],trp:[]},
 stats:{}};
for(const k in POOL.cap)POOL.stats[k]={get:0,reuse:0,release:0,drop:0};
function poolGet(cat){
 const st=POOL.stats[cat];st.get++;
 const o=POOL.free[cat].pop();
 if(!o)return {};
 st.reuse++;
 for(const k in o)delete o[k];
 return o;
}
function poolRel(cat,o){
 if(!o||typeof o!=='object')return;
 const f=POOL.free[cat];
 if(f.length>=POOL.cap[cat]){POOL.stats[cat].drop++;return}
 POOL.stats[cat].release++;
 f.push(o);
}
/* Städa på plats: behåll objekt där keep(o) är sann, lämna resten till poolen.
   Ordningen på kvarvarande objekt är densamma som med Array.filter. */
function poolSweep(cat,arr,keep){
 let w=0;
 for(let r=0;r<arr.length;r++){
  const o=arr[r];
  if(keep(o))arr[w++]=o;
  else poolRel(cat,o);
 }
 arr.length=w;
 return arr;
}
/* Töm arrayen och lämna alla objekt till poolen (zonbyte/respawn/testslut). */
function poolClear(cat,arr){
 for(let i=0;i<arr.length;i++)poolRel(cat,arr[i]);
 arr.length=0;
 return arr;
}
/* fxAdd ersätter fx.push vid alla anropsställen: samma argument (ett eller flera
   effektobjekt), men det levande objektet tas ur poolen och fälten kopieras över.
   Literalen vid anropsstället dör direkt i ung generationen; det långlivade
   objektet återanvänds i stället för att allokeras om och om igen. */
function fxAdd(){
 for(let i=0;i<arguments.length;i++){
  const src=arguments[i];
  /* adaptiva partiklar: bara kosmetiskt damm/gnistor skalas, aldrig ring/beam/boom/shock/pillar/puff */
  if((src.k==='dust'||src.k==='spark')&&typeof pKeep==='function'&&!pKeep())continue;
  const o=poolGet('fx');
  for(const k in src)o[k]=src[k];
  fx.push(o);
 }
 return fx.length;
}

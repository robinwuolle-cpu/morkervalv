/* Spell poses and effects shared by the canvas and WebGL characters. */
const SpellMotion = (() => {
 const motions = {
  sweep: {dur:.58, arms:[1.9,.85,.7,.5,.75,.4], lean:.2, yaw:1.05},
  thrust:{dur:.46, arms:[1.55,.18,.1,1.05,1,.25], lean:.34, yaw:.32},
  slam:  {dur:.7, arms:[2.8,.4,.18,2.1,.55,.3], lean:.55, yaw:.18},
  guard: {dur:.7, arms:[.85,1.3,.16,1.55,1.1,.05], lean:-.17, yaw:.23},
  rise:  {dur:.82, arms:[2.35,.2,.4,2.55,.18,.48], lean:-.14, yaw:0},
  cast:  {dur:.66, arms:[1.3,.42,.18,1.9,.24,.31], lean:.19, yaw:.11},
  dash:  {dur:.48, arms:[.24,.35,.55,.43,.48,.64], lean:.65, yaw:.28}
 };
 const palettes = {
  steel:'#ffab68', earth:'#e2a36a', rage:'#ff5349', guard:'#f5d992',
  shadow:'#b778fa', poison:'#00843d', cut:'#ff6378',
  holy:'#ffe193', heal:'#a1fbd1', frost:'#8be5ff', fire:'#ff753e', arcane:'#b1a0ff'
 };
 // One recipe per spell, including specializations and the ultimate.
 const groups = {
  prast: [
   ['cast','holy','ray','Helig eld'], ['rise','heal','cross','Förnyelse','Kedjeläkning','Bön om läkning','Helande ström'],
   ['guard','holy','halo','Kraftord: Barriär','Skyddande ande'], ['dash','holy','streak','Ljussprång'],
   ['cast','shadow','ray','Smärta','Sinnesplåga'], ['rise','heal','halo','Ljusbrunn'],
   ['guard','shadow','halo','Bleknande'], ['rise','shadow','burst','Psykiskt skrik'],
   ['rise','holy','burst','Helig nova'], ['cast','holy','cross','Botgöring'],
   ['rise','holy','crown','Gudomlig hymn','Välsignelsens ring']
  ],
  rogue: [
   ['dash','shadow','streak','Skuggsteg','Skuggsprång','Smygattack'],
   ['thrust','cut','ray','Ryggstöt','Njurstöt','Garrott','Mordförsök'],
   ['thrust','steel','streak','Dolkkast'], ['thrust','poison','burst','Gift'],
   ['sweep','steel','arc','Fläkta knivar','Klingstorm'], ['guard','steel','halo','Undanflykt'],
   ['dash','shadow','halo','Försvinna'], ['thrust','shadow','burst','Blind'],
   ['sweep','shadow','arc','Skuggdans'], ['sweep','cut','crown','Tusen dolkar','Virvelslice']
  ],
  krigare: [
   ['sweep','steel','arc','Virvelvind'], ['rise','rage','burst','Hån','Stridsrop','Skräckrop'],
   ['slam','earth','burst','Åskknall','Chockvåg'], ['slam','earth','streak','Heroiskt hopp'],
   ['dash','steel','streak','Storma'], ['thrust','guard','ray','Sköldslag'],
   ['slam','cut','arc','Exekvera','Dödsstöt'], ['guard','guard','halo','Sköldblock','Sköldvägg'],
   ['guard','rage','halo','Sista striden'], ['sweep','rage','arc','Blodtörst'],
   ['slam','earth','crown','Titanslaget','Jordbävning']
  ],
  paladin: [
   ['rise','holy','crown','Gudomligt sken','Gryningens dom'],
   ['guard','holy','halo','Gudomlig sköld','Helig sköld'],
   ['slam','holy','burst','Domens slag','Rättvisans hammare','Konsekrering'],
   ['rise','heal','cross','Läkande hand','Läkande ljus','Försoning']
  ],
  magiker: [
   ['cast','fire','ray','Eldklot','Flamstråle'], ['cast','frost','ray','Frostbult','Isspjut'],
   ['guard','arcane','halo','Magisk mur','Manasköld'], ['rise','arcane','burst','Arkan explosion'],
   ['slam','frost','burst','Frostnova'], ['cast','arcane','burst','Förvandla'],
   ['dash','arcane','streak','Blink','Teleport'], ['guard','frost','halo','Isblock'],
   ['slam','fire','crown','Meteor','Meteorregn'], ['cast','arcane','ray','Arkana missiler'],
   ['rise','fire','ray','Pyroblast'], ['rise','frost','crown','Isstorm']
  ]
 };
 const recipes = {};
 for (const [cls, rows] of Object.entries(groups)) {
  recipes[cls] = new Map();
  for (const [pose, element, shape, ...names] of rows) {
   for (const name of names) {
    const color = palettes[element];
    const rgb = [1,3,5].map(i => parseInt(color.slice(i,i+2),16)/255);
    recipes[cls].set(name, {pose, shape, color, rgb, ...motions[pose]});
   }
  }
 }
 const get = (cls,name) => recipes[cls]?.get(name);
 const read = value => Array.isArray(value) && value.length === 3 &&
  Number.isSafeInteger(value[2]) && value[2] > 0 && get(value[0],value[1]) ? value : null;
 function sample(state, token, seconds) {
  const valid = read(token);
  if (!valid) return null;
  const [cls,name,id] = valid;
  if (state.spellId !== id || state.spellName !== name || state.spellClass !== cls || seconds < state.spellStart) {
   state.spellId=id;
   state.spellName=name;
   state.spellClass=cls;
   state.spellStart=seconds;
  }
  const motion=get(cls,name), progress=(seconds-state.spellStart)/motion.dur;
  if (progress >= 1) return null;
  const weight=Math.sin(Math.PI*progress);
  return {motion,progress,weight};
 }
 function canvas(g, effect, facing, depth, lowFx) {
  const {motion,progress:p,weight:w}=effect;
  const side=Math.sin(facing), forward=side*26, y=-45+Math.cos(facing)*depth;
  const count=lowFx?4:9;
  g.save();
  if (!lowFx) {g.shadowColor=motion.color;g.shadowBlur=8}
  g.strokeStyle=g.fillStyle=motion.color;
  g.lineCap='round';
  g.globalAlpha*=w*.85;
  g.lineWidth=2+w*3;
  g.beginPath();
  if (motion.shape==='arc') {
   g.ellipse(0,y,18+p*30,9+p*12,side*.4,-2+p*2,.4+p*2);
  } else if (motion.shape==='ray'||motion.shape==='streak') {
   const reach=motion.shape==='ray'?24+p*36:-12-p*40;
   for (let i=-1;i<=1;i++) {
    g.moveTo(forward*.35,y+i*7);
    g.lineTo(forward+side*reach,y+i*11-Math.cos(facing)*reach*.48);
   }
  } else {
   const r=(motion.shape==='halo'?21:10)+p*29;
   g.ellipse(0,motion.shape==='halo'?y:-5,r,r*.45,0,0,2*Math.PI);
  }
  g.stroke();
  for (let i=0;i<count;i++) {
   const a=i/count*2*Math.PI+p*3, r=10+p*(motion.shape==='crown'?55:30);
   const x=Math.cos(a)*r, h=y+Math.sin(a)*r*.65-(motion.shape==='crown'?p*34:0);
   g.beginPath();
   if (motion.shape==='cross') {
    g.moveTo(x-3,h);g.lineTo(x+3,h);g.moveTo(x,h-3);g.lineTo(x,h+3);g.stroke();
   } else {
    g.arc(x,h,1.2+w*(i%3)*.65,0,2*Math.PI);g.fill();
   }
  }
  g.restore();
 }
 return {get,read,sample,canvas};
})();

/* Motion amplitude is shared by the canvas and the WebGL zone. */
const EnemyMotion = (() => {
 const styles={
  strike:{color:'#ffad72',rgb:[1,.68,.45],lean:.38,lift:.08,spread:.05},
  shot:{color:'#b8a4ff',rgb:[.72,.64,1],lean:.18,lift:.18,spread:.11},
  heal:{color:'#80f3ae',rgb:[.5,.95,.68],lean:-.06,lift:.22,spread:.15},
  line:{color:'#ff7952',rgb:[1,.47,.32],lean:.44,lift:.15,spread:.1},
  area:{color:'#ffab63',rgb:[1,.67,.39],lean:-.12,lift:.35,spread:.2},
  channel:{color:'#d9a3ff',rgb:[.85,.64,1],lean:-.08,lift:.19,spread:.13}
 };
 function pose(state) {
  const style=state&&styles[state[0]], p=state?.[1];
  if(!style||!Number.isFinite(p)||p<0||p>=1)return null;
  const pulse=Math.sin(Math.PI*p);
  const power=state[0]==='strike'?pulse:Math.max(p*.75,pulse*.55);
  return {...style,power};
 }
 return {pose};
})();

/* Mörkervalv · 2-regler */
/* =================== rules =================== */
const CL={
 krigare:{n:'Warrior',col:'#b8323a',hp:72,mp:35,dmg:9,rng:64,cd:.45,sc:18,w:'Svärd',st:'m',sk:'Virvelvind',d:'Tålig närstrid. Virvelvind träffar alla runt dig.'},
 paladin:{n:'Paladin',col:'#d9a441',hp:68,mp:40,dmg:8.5,rng:62,cd:.48,sc:20,w:'Klubba',st:'m',sk:'Heligt ljus',d:'Heligt ljus läker dig och bränner fiender runt dig.'},
 rogue:{n:'Rogue',col:'#4a4a58',hp:56,mp:30,dmg:7.5,rng:56,cd:.3,sc:16,w:'Dolk',st:'m',sk:'Skuggsteg',d:'Snabba hugg. Skuggsteg tar dig bakom fienden.'},
 dh:{n:'Demon Hunter',col:'#2f7a3a',hp:62,mp:32,dmg:8.5,rng:70,cd:.38,sc:18,w:'Glaiv',st:'m',sk:'Kaosrus',d:'Glaiver och fart. Kaosrus skär genom allt i vägen.'},
 jagare:{n:'Hunter',col:'#6b8f3f',hp:55,mp:30,dmg:7,rng:420,cd:.38,sc:16,w:'Båge',st:'pil',sk:'Pilregn',d:'Pilar på avstånd och ett djur som slåss vid din sida.'},
 magiker:{n:'Mage',col:'#4a6fd8',hp:45,mp:50,dmg:8,rng:380,cd:.5,sc:20,w:'Stav',st:'bolt',bc:'#9fb8ff',gc:'#5a7dff',sk:'Eldklot',d:'Magiska blixtar. Eldklot exploderar och lämnar brinnande mark i 4 s.'},
 warlock:{n:'Warlock',col:'#6a2f8f',hp:50,mp:48,dmg:7.5,rng:380,cd:.5,sc:20,w:'Stav',st:'bolt',bc:'#c77dff',gc:'#7a2fbf',sk:'Själsdränering',d:'Skuggmagi. Själsdränering stjäl liv.'},
 druid:{n:'Druid',col:'#8a5a2b',hp:55,mp:45,dmg:7.5,rng:360,cd:.48,sc:20,w:'Stav',st:'bolt',bc:'#9be07a',gc:'#3f9f3f',sk:'Naturens vrede',d:'Naturmagi. Naturens vrede läker och slår runt dig.'}};
const RC={
 bask:{n:'Baskaraktär',skin:'#e0b896',hair:'#6a4426',d:'+10 % erfarenhet'},
 human:{n:'Människa',skin:'#e0b896',hair:'#6a4426',d:'+10 % erfarenhet',hidden:1}};
const PCN={krigare:'#ff9b8f',paladin:'#ffd97a',rogue:'#d6d6e6',dh:'#8fe39a',jagare:'#c7e39a',magiker:'#a9bcff',warlock:'#d9a6ff',druid:'#e8b77a'};
const MT=[
 {n:'Skelett',col:'#e8e1cf',hp:22,dmg:5,sp:72,r:13,xp:8},
 {n:'Vandöd',col:'#6f8f4a',hp:34,dmg:7,sp:52,r:15,xp:11,deb:['poison',.12]},
 {n:'Gast',col:'#9aa6d6',hp:18,dmg:6,sp:115,r:12,xp:10,deb:['silence',.15]},
 {n:'Demon',col:'#b3122a',hp:70,dmg:12,sp:82,r:19,xp:30,deb:['burn',.2]},
 {n:'Frostvarg',col:'#cfe3f2',hp:30,dmg:8,sp:125,r:15,xp:14,deb:['slow',.25],beast:1},
 {n:'Lavagolem',col:'#4a2a20',hp:110,dmg:15,sp:45,r:22,xp:40,deb:['burn',.15]},
 {n:'Sumpkrok',col:'#5f8a3a',hp:48,dmg:10,sp:60,r:17,xp:20,deb:['poison',.3]},
 {n:'Skorpion',col:'#c08a3a',hp:44,dmg:11,sp:95,r:16,xp:22,deb:['poison',.25],beast:1},
 {n:'Drunknad',col:'#4fa0a0',hp:60,dmg:12,sp:55,r:16,xp:26,deb:['slow',.3]},
 {n:'Stormörn',col:'#e8e0ff',hp:42,dmg:13,sp:140,r:15,xp:28,deb:['freeze',.12],beast:1},
 {n:'Vit orm',col:'#f4f1e6',hp:85,dmg:16,sp:95,r:16,xp:44,deb:['poison',.3]},
 {n:'Sfinxvakt',col:'#c9a35e',hp:150,dmg:18,sp:55,r:21,xp:60,deb:['stun',.12]},
 {n:'Faraopräst',col:'#7a4a9a',hp:95,dmg:19,sp:70,r:15,xp:55,deb:['silence',.2]}];
const DEBN={poison:'Förgiftad',burn:'Brinner',slow:'Långsam',freeze:'Frusen',silence:'Tystad',stun:'Bedövad',fear:'Rädd',dazed:'Dazed'};
const DEBC={poison:'#00843d',burn:'#ff8a2e',slow:'#8fd0ff',freeze:'#bfe8ff',silence:'#c45cff',stun:'#ffd34d',fear:'#d6d6e6',dazed:'#ffd34d'};
/* specs, talents, abilities */
const SPEC={
 krigare:[{k:'vapen',n:'Vapen',r:'dmg'},{k:'raseri',n:'Raseri',r:'speed'},{k:'skydd',n:'Skydd',r:'tank'}],
 paladin:[{k:'helig',n:'Helig',r:'heal'},{k:'skydd',n:'Skydd',r:'tank'},{k:'vederg',n:'Vedergällning',r:'dmg'}],
 rogue:[{k:'mord',n:'Mord',r:'dmg'},{k:'strid',n:'Strid',r:'speed'},{k:'skarpa',n:'Skärpa',r:'dmg'}],
 dh:[{k:'forodelse',n:'Förödelse',r:'dmg'},{k:'hamnd',n:'Hämnd',r:'tank'},{k:'kaos',n:'Kaos',r:'speed'}],
 jagare:[{k:'bestar',n:'Bestar',r:'dmg'},{k:'skytte',n:'Skytte',r:'dmg'},{k:'overlev',n:'Överlevnad',r:'speed'}],
 magiker:[{k:'arkan',n:'Arkan',r:'dmg'},{k:'eld',n:'Eld',r:'dmg'},{k:'frost',n:'Frost',r:'speed'}],
 warlock:[{k:'plaga',n:'Plåga',r:'dmg'},{k:'demono',n:'Demonologi',r:'dmg'},{k:'forstor',n:'Förstörelse',r:'speed'}],
 druid:[{k:'balans',n:'Balans',r:'dmg'},{k:'vildhet',n:'Vildhet',r:'speed'},{k:'aterst',n:'Återställning',r:'heal'}]};
const TALT=[{n:'Skärpa',d:'+3 % skada per rank'},{n:'Uthållighet',d:'+4 % liv per rank'},{n:'Precision',d:'+2 % kritisk chans per rank'}];
const TAL4={dmg:{n:'Förödelse',d:'+8 % förmågeskada per rank'},tank:{n:'Bastion',d:'+6 % försvar och +2 % undvika per rank'},heal:{n:'Ljusflöde',d:'+12 % läkning per rank'},speed:{n:'Snabbhet',d:'−6 % nedkylning och +3 % fart per rank'}};
const ROLEN={dmg:'Skada',tank:'Tank',heal:'Helare',speed:'Snabbhet'};
/* abilities: index 0 is the class skill (CL.sk); 1 at lvl 10, 2 at lvl 20, 3 = spec ability at lvl 10 when a spec is chosen */
const AB={
 krigare:[{n:'Stridsrop',lvl:10,mp:15,cd:20,t:'buff',k:'dmg',v:1.3,dur:8},{n:'Chockvåg',lvl:20,mp:18,cd:12,t:'ring',r:120,m:1.2,deb:'stun',dd:2}],
 paladin:[{n:'Rättvisans hammare',lvl:10,mp:15,cd:10,t:'target',m:2,range:300,deb:'stun',dd:2.5,hammer:1},{n:'Gudomlig sköld',lvl:20,mp:20,cd:60,t:'buff',k:'immune',v:1,dur:4}],
 rogue:[{n:'Gift',lvl:10,mp:12,cd:8,t:'dot',range:120,deb:'poison',m:.5,dd:6,aimT:1},{n:'Försvinna',lvl:20,mp:15,cd:30,t:'stealth'}],
 dh:[{n:'Ögonstråle',lvl:10,mp:18,cd:10,t:'beam',len:300,m:2.5,cone:.25,range:300},{n:'Undanglidning',lvl:20,mp:15,cd:30,t:'buff',k:'dodge',v:1,dur:3}],
 jagare:[{n:'Frostfälla',lvl:10,mp:15,cd:14,t:'ring',r:130,m:.6,deb:'freeze',dd:3,aim:1,ground:1,range:300,trap:1},{n:'Snabbskytte',lvl:20,mp:15,cd:25,t:'buff',k:'haste',v:1.5,dur:6}],
 magiker:[{n:'Frostnova',lvl:10,mp:18,cd:12,t:'ring',r:140,m:.8,deb:'freeze',dd:3},{n:'Blink',lvl:20,mp:12,cd:10,t:'blink',d:220}],
 warlock:[{n:'Korruption',lvl:10,mp:14,cd:6,t:'dot',range:420,deb:'burn',m:.6,dd:8,aimT:1},{n:'Rädsla',lvl:20,mp:15,cd:15,t:'target',m:.3,range:380,deb:'fear',dd:4,aimT:1}],
 druid:[{n:'Rötter',lvl:10,mp:14,cd:10,t:'target',m:.5,range:380,deb:'freeze',dd:3,aimT:1},{n:'Föryngring',lvl:20,mp:18,cd:15,t:'hot',f:.35,dur:8}]};
const SAB={
 vapen:{n:'Dödsstöt',mp:20,cd:9,t:'target',m:4,range:110,aimT:1},raseri:{n:'Blodtörst',mp:15,cd:20,t:'buff',k:'haste',v:1.4,dur:8,heal:.15},skydd:{n:'Sköldvägg',mp:15,cd:40,t:'buff',k:'dr',v:.5,dur:6},
 helig:{n:'Läkande ljus',mp:20,cd:6,t:'allyheal',f:.35},vederg:{n:'Gudomlig storm',mp:22,cd:10,t:'ring',r:130,m:2.5},
 mord:{n:'Mordförsök',mp:18,cd:8,t:'target',m:3.2,range:110,bonusDeb:'poison',aimT:1},strid:{n:'Klingstorm',mp:20,cd:12,t:'ring',r:110,m:2},skarpa:{n:'Skuggdans',mp:18,cd:30,t:'buff',k:'crit',v:1,dur:4},
 forodelse:{n:'Metamorfos',mp:25,cd:45,t:'buff',k:'dmg',v:1.4,dur:10,wings:1},hamnd:{n:'Demonspikar',mp:15,cd:20,t:'buff',k:'dr',v:.6,dur:6},kaos:{n:'Glaivkast',mp:18,cd:8,t:'volley',n2:3,spread:.3,k2:'glaiv',m:1.3,cone:.3,range:480},
 bestar:{n:'Tämj djur',mp:20,cd:20,t:'tame'},skytte:{n:'Siktat skott',mp:18,cd:8,t:'shot',m:4,cone:.25,range:500},overlev:{n:'Explosiv fälla',mp:18,cd:12,t:'ring',r:120,m:2,deb:'burn',dd:4,aim:1,ground:1,range:300,trap:1},
 arkan:{n:'Arkana missiler',mp:20,cd:6,t:'volley',n2:5,spread:.12,k2:'bolt',m:.8,cone:.3,range:480},eld:{n:'Pyroblast',mp:25,cd:9,t:'shot',m:4,deb:'burn',dd:5,cone:.25,range:500},frost:{n:'Isstorm',mp:24,cd:12,t:'ring',r:160,m:2,deb:'slow',dd:4},
 plaga:{n:'Själseld',mp:20,cd:7,t:'shot',m:3,cone:.25,range:500},demono:{n:'Frammana demon',mp:25,cd:20,t:'summon'},forstor:{n:'Kaosbult',mp:22,cd:8,t:'shot',m:4,cone:.25,range:500},
 balans:{n:'Stjärnfall',mp:22,cd:10,t:'ring',r:150,m:2.5},vildhet:{n:'Riv',mp:16,cd:8,t:'dot',range:120,deb:'poison',m:1,dd:6,aimT:1},aterst:{n:'Läkande blom',mp:20,cd:6,t:'allyheal',f:.35}};
const CLP={krigare:{n:'Krigarhjärta',d:'+10 % maxliv, +5 styrka och +4 % blockchans'},paladin:{n:'Helig aura',d:'+10 % läkning och +10 % försvar'},rogue:{n:'Skuggfotad',d:'+10 smidighet, +5 % kritisk chans och +10 % rörelsefart'},dh:{n:'Demonsyn',d:'+5 % undvikande och +10 % attackfart'},
 jagare:{n:'Spårare',d:'+20 % rörelsefart · ser malmådror och örter på minikartan och får pilar mot dem'},magiker:{n:'Arkant intellekt',d:'+10 intellekt · återfår 5 % av maxmana var 5:e sekund'},warlock:{n:'Själsband',d:'+5 intellekt · 5 % av skadan du gör läker dig'},druid:{n:'Naturens ande',d:'+10 % läkning, dubbel livsåterhämtning och ser örter på minikartan'}};
const AFF=[{k:'brinn',n:'Brinnande',d:'Monster exploderar när de dör'},{k:'forst',n:'Förstärkt',d:'Monster har 25 % mer liv'},{k:'rasande',n:'Rasande',d:'Monster är 25 % snabbare'},{k:'blod',n:'Blodtörstig',d:'Monster läker 2 % liv per sekund'}];
const weekNo=()=>Math.floor((Date.now()/864e5+3)/7);
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const weekKey=()=>'v'+weekNo();
const monthKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)};
const curAff=()=>AFF[weekNo()%AFF.length];
/* reputation */
const REP={vakt:'Kronstads vakt',aska:'Askväktarna',jagare:'Frostjägarna',djup:'Djupets väktare'};
const REPL=[[0,'Neutral'],[3000,'Vänlig'],[9000,'Ärad'],[21000,'Vördad'],[42000,'Upphöjd']];
const repLv=v=>{let i=0;for(let k=0;k<REPL.length;k++)if(v>=REPL[k][0])i=k;return i};
/* quests */
const Q=[
 {id:'a1',z:'aska',n:'Benhögarna',d:'Döda 10 skelett i Glödängarna.',ty:'kill',t:0,c:10},
 {id:'a2',z:'aska',n:'Läkande örter',d:'Plocka 6 läkeört.',ty:'mat',t:'lakeort',c:6},
 {id:'a3',z:'aska',n:'Den grå vargen',d:'Fäll en sällsynt fiende i Glödängarna.',ty:'rare',c:1},
 {id:'f1',z:'frost',n:'Vargjakt',d:'Döda 12 frostvargar.',ty:'kill',t:4,c:12},
 {id:'f2',z:'frost',n:'Frostblommor',d:'Plocka 6 frostblommor.',ty:'mat',t:'frostblomma',c:6},
 {id:'f3',z:'frost',n:'Isklo',d:'Fäll en sällsynt fiende i Rimdalen.',ty:'rare',c:1},
 {id:'h1',z:'helv',n:'Demonrensning',d:'Döda 12 demoner.',ty:'kill',t:3,c:12},
 {id:'h2',z:'helv',n:'Mörk malm',d:'Bryt 8 mörkmalm.',ty:'mat',t:'mork',c:8},
 {id:'t1',z:'trask',n:'Sumpens skräck',d:'Döda 12 sumpkrokar.',ty:'kill',t:6,c:12},
 {id:'t2',z:'trask',n:'Fiske i dimman',d:'Fiska 5 träskål.',ty:'mat',t:'al',c:5},
 {id:'o1',z:'oken',n:'Gaddar i sanden',d:'Döda 12 skorpioner.',ty:'kill',t:7,c:12},
 {id:'o2',z:'oken',n:'Sandkungen',d:'Fäll en sällsynt fiende i Sandhavet.',ty:'rare',c:1},
 {id:'s1',z:'sjunken',n:'De drunknade',d:'Döda 14 drunknade.',ty:'kill',t:8,c:14},
 {id:'s2',z:'sjunken',n:'Djuphavsfångst',d:'Fiska 5 djuphavsfiskar.',ty:'mat',t:'djupfisk',c:5},
 {id:'m1',z:'himmel',n:'Stormens vingar',d:'Döda 14 stormörnar.',ty:'kill',t:9,c:14},
 {id:'m2',z:'himmel',n:'Stormfursten',d:'Fäll en sällsynt fiende på Molntopparna.',ty:'rare',c:1},
 {id:'v1',z:'vulkan',n:'Glödens hjärta',d:'Döda 20 lavagolemer.',ty:'kill',t:5,c:20},
 {id:'v2',z:'vulkan',n:'Magmaherren',d:'Fäll en sällsynt fiende på Eldfjället.',ty:'rare',c:1},
 {id:'b1',z:'borg',n:'Isens vargar',d:'Döda 20 frostvargar.',ty:'kill',t:4,c:20},
 {id:'b2',z:'borg',n:'Den frusne kungen',d:'Fäll en sällsynt fiende i Isborgen.',ty:'rare',c:1},
 {id:'e1',z:'egypt',n:'Vita ormar',d:'Döda 20 vita ormar i Nilriket.',ty:'kill',t:10,c:20},
 {id:'e2',z:'egypt',n:'Sfinxens vakt',d:'Döda 12 sfinxvakter.',ty:'kill',t:11,c:12},
 {id:'e3',z:'egypt',n:'Faraons förbannelse',d:'Fäll en sällsynt fiende i Nilriket.',ty:'rare',c:1}];

/* v697 · Questkedjor per zon (Robin 2026-12-24): 24 uppdrag i varje vildzon,
   en rak kedja genom zonens kapitel i historien om hur Mörkervalv blev som det
   blev och hur man blir en hjälte. Lindbyn har redan sin kedja (21 steg, LQ).
   Gamla uppdrag behåller id och ligger först i kedjan — sparade qa/qd gäller. */
const QARC={
 aska:{g:'Spejaren Edda',foe:'Askvargen Grå',rel:'den första glödstenen',pl:'de brända ängarna',mat:['jarn','lakeort'],tema:'Här började fallet: Valvets första spricka öppnades under Glödängarna och de döda reste sig ur askan.'},
 frost:{g:'Jägaren Halvar',foe:'Isklo',rel:'vinterhjärtat',pl:'de frusna passen',mat:['silver','frostblomma'],tema:'När Valvet sprack frös norr fast mitt i en vinter som aldrig släppte taget. Rimdalen minns världen före murarna.'},
 helv:{g:'Demonjägaren Vex',foe:'Kedjemästaren',rel:'kedjan som band porten',pl:'brandgapets djup',mat:['mork','eldrot'],tema:'Brandgapet är såret där demonerna först tog sig igenom. Varje demon bär Valvets märke — och någon smidde märket.'},
 trask:{g:'Häxan Murk',foe:'Sumpmodern',rel:'dimnyckeln',pl:'dimmyrens hjärta',mat:['mork','al'],tema:'Dimmyren svalde en hel armé som marscherade mot Valvet. Häxan Murk var där. Hon vet vad som hände — och vad som vaknar.'},
 oken:{g:'Karavanledaren Sefa',foe:'Sandkungen',rel:'solskivan',pl:'de begravda ruinerna',mat:['mork','eldrot'],tema:'Under Sandhavet ligger den gamla världen begravd: städerna som byggde Valvet och trodde de kunde låsa in mörkret för evigt.'},
 sjunken:{g:'Dykaren Tor',foe:'Den drunknade kaptenen',rel:'tidvattnets klocka',pl:'de sjunkna gatorna',mat:['mork','djupfisk'],tema:'Djupviken sjönk på en natt när Valvets väktare svek sin post. De drunknade vaktar fortfarande gatorna de dog på.'},
 himmel:{g:'Stormprästen Aira',foe:'Stormfursten',rel:'stormens krona',pl:'molntopparnas altar',mat:['mork','eldrot'],tema:'På Molntopparna stod väktarnas sista fäste. Härifrån ser man hela Mörkervalv — och härifrån föll den sista väktaren.'},
 vulkan:{g:'Smeden Brand',foe:'Magmaherren',rel:'glödens hjärta',pl:'eldbergets inre',mat:['mork','eldrot'],tema:'Eldfjället är Valvets smedja: här smiddes låsen, kedjorna och svärden. Elden minns händerna som formade den.'},
 borg:{g:'Riddaren Frej',foe:'Den frusne kungen',rel:'isens sigill',pl:'isborgens salar',mat:['mork','frostblomma'],tema:'Isborgen var kungarnas sista tillflykt när mörkret kom. Den frusne kungen sitter ännu på sin tron och väntar på en hjälte värdig sigillet.'},
 egypt:{g:'Översteprästen Kha',foe:'Sfinxens väktare',rel:'solens öga',pl:'nilrikets gravar',mat:['mork','eldrot'],tema:'Nilriket är äldre än Valvet självt. Faraonerna visste vad som sov under världen — och byggde pyramiderna som lås, inte gravar.'}};
const QTIT=['Första spåren','Väktarens varning','Det som rör sig','Askan berättar','Spår i mörkret','Den gamla vägen','Tecken och omen','Första prövningen','Djupare in','De fallnas namn','Väktarnas ed','Mörkret svarar','Sprickan vidgas','Det som vaktar','Gamla synder','Andra prövningen','Hjärtat av zonen','Sanningen under ytan','Väktarens arv','Natten före','Det sista låset','Hjältens val','Stormen samlas','Zonens väktare'];
const QACT=['{g} möter dig vid lägret. "{tema} Börja här, hjälte — visa att du vågar stanna kvar när andra vänder om."',
 '{g} pekar mot {pl}. "Spåren leder dit. {foe} rör sig igen, och det är ingen slump att du kom just nu. Väktarna valdes aldrig — de stannade."',
 '"Du har sett det själv nu", säger {g}. "{rel} måste hittas innan {foe} gör det. Det var så Mörkervalv blev som det blev: ingen hann först."',
 '{g} sänker rösten. "Det här är prövningen som skiljer äventyrare från hjältar. Klarar du den är zonen din att vakta — och historien din att bära vidare."',
 '"Nästan där", säger {g}. "{pl} döljer det sista. Känn hur marken drar i dig? Det är Valvet som drömmer. En hjälte är den som går vidare ändå."',
 '{g} räcker dig handen. "Det sista steget är ditt ensam. Fäll {foe}, ta {rel} och bli den väktare zonen väntat på. Så blir man en hjälte i Mörkervalv."'];
(function buildQChains(){const zones=Object.keys(QARC);
 for(const z of zones){const arc=QARC[z],old=Q.filter(q=>q.z===z),lv=ZLV[z]||[1,10],mobs=ZMOB[z]||[0];
  old.forEach((q,i)=>{q.ch=i+1;q.lv=Math.round(lv[0]+(lv[1]-lv[0])*i/23);q.txt=arc.g+': "'+arc.tema+'"';q.g=arc.g});
  for(let i=old.length;i<24;i++){const step=i+1,act=Math.min(5,Math.floor(i/4));
   const pat=i%8;let ty,t,c,d;
   if(i===23||pat===7){ty='rare';c=1;d='Fäll en sällsynt fiende i '+ZN[z]+'.'}
   else if(pat===2||pat===6){ty='mat';t=arc.mat[pat===2?0:1];c=5+Math.floor(i/3);d='Samla '+c+' '+MATN[t].toLowerCase()+' i '+ZN[z]+'.'}
   else if(pat===1||pat===5){ty='killz';c=12+Math.floor(i/2);d='Döda '+c+' monster i '+ZN[z]+'.'}
   else{ty='kill';t=mobs[i%mobs.length];c=8+Math.floor(i/2);d='Döda '+c+' '+MT[t].n.toLowerCase()+' i '+ZN[z]+'.'}
   Q.push({id:z+'c'+step,z,n:QTIT[i],d,ty,t,c,ch:step,g:arc.g,
    lv:Math.round(lv[0]+(lv[1]-lv[0])*i/23),
    txt:QACT[act].replace('{g}',arc.g).replace('{tema}',arc.tema).replace('{foe}',arc.foe).replace('{rel}',arc.rel).replace('{pl}',arc.pl)});}}
 Q.sort((a,b)=>0);})();
const qChain=z=>Q.filter(q=>q.z===z).sort((a,b)=>(a.ch||0)-(b.ch||0));
const qPrev=q=>{const L=qChain(q.z),i=L.findIndex(x=>x.id===q.id);return i>0?L[i-1]:null};
const qUnlocked=q=>{const p=qPrev(q);return !p||hero.qd.includes(p.id)||hero.qa[q.id]!=null||hero.qd.includes(q.id)};

const STORY=[
 {n:'Kallelsen',txt:'Ilvara: Välkommen, hjälte. Något har vaknat i Valvet under Kronstad. Börja i Glödängarna och visa vad du går för. Döda 10 monster där.',ty:'killz',z:'aska',c:10},
 {n:'Kylan i norr',txt:'Ilvara: Spejarna säger att kylan sprider sig från Rimdalen. Res dit och nå nivå 10.',ty:'lvl',c:10},
 {n:'Askans väktare',txt:'Ilvara: Demonerna i Brandgapet bär Valvets märke. Döda 15 demoner.',ty:'kill',t:3,c:15},
 {n:'Djupet kallar',txt:'Ilvara: Valvets djup ligger under Glödängarna. Gå ner och besegra Gravkungen på tredje våningen.',ty:'dung',c:1},
 {n:'Träskets hemlighet',txt:'Ilvara: Häxan Murk i Dimmyren vet mer. Nå nivå 30.',ty:'lvl',c:30},
 {n:'Sanden minns',txt:'Ilvara: I Sandhavet ligger ruinerna av den gamla världen. Fäll två sällsynta fiender var som helst.',ty:'rare',c:2},
 {n:'Mot himlen',txt:'Ilvara: Bara en väg återstår. Nå Molntopparna.',ty:'zone',z:'himmel',c:1},
 {n:'Ärkedemonen',txt:'Ilvara: Det är dags. Samla dina vänner och fäll Ärkedemonen i hans sal.',ty:'raid',c:1},
 {n:'Epilog',txt:'Ilvara: Kronstad är räddat, för den här gången. Ditt namn sjungs av barden. Tack, hjälte.',ty:'done',c:0}];
const DAILY=[{k:'kills',n:'Döda 30 monster',c:30},{k:'gather',n:'Samla 10 material',c:10},{k:'pvpk',n:'Vinn 1 PvP-strid',c:1},{k:'fish',n:'Fiska 5 gånger',c:5},{k:'craft',n:'Tillverka 3 saker',c:3},{k:'rares',n:'Fäll 1 sällsynt fiende',c:1},{k:'quests',n:'Slutför 2 uppdrag',c:2}];
const WEEKLY=[{k:'raids',n:'Fäll Ärkedemonen',c:1},{k:'mplus',n:'Klara en Mytisk+ i tid',c:1},{k:'bgw',n:'Vinn 3 slagfält',c:3},{k:'dung',n:'Klara Valvets djup 3 gånger',c:3},{k:'wb',n:'Fäll världsbossen',c:1}];
/* achievements */
const ACH=[
 ['lv10','Äventyrare','Nå nivå 10',10,h=>h.lvl>=10],['lv30','Veteran','Nå nivå 30',10,h=>h.lvl>=30],['lv60','Mästare','Nå nivå 60',25,h=>h.lvl>=60],['par10','Mästarträd','Lägg ut alla 60 poäng i Mästarträdet',25,h=>!!h.x10&&!!h.x10.pt&&Object.values(h.x10.pt).reduce((a,b)=>a+b,0)>=60],
 ['k100','Monsterjägare','Döda 100 monster',10,h=>h.cnt.kills>=100],['k1000','Slaktare','Döda 1 000 monster',25,h=>h.cnt.kills>=1000],['rare5','Sällsynt fångst','Fäll 5 sällsynta fiender',15,h=>h.cnt.rares>=5],
 ['wb1','Drakdräpare','Fäll världsbossen',25,h=>h.cnt.wb>=1],['dung1','Valvets djup','Besegra Gravkungen',15,h=>h.cnt.dung>=1],['mp5','Mytisk','Klara Mytisk+ 5 i tid',25,h=>h.key>=6],
 ['raid1','Demonfällare','Fäll Ärkedemonen',25,h=>h.raids>=1],['raidH','Heroisk','Fäll Ärkedemonen på Heroisk',25,h=>(h.cnt.raidH||0)>=1],['raidM','Mytisk raid','Fäll Ärkedemonen på Mytisk',50,h=>(h.cnt.raidM||0)>=1],
 ['pvp1','Första blodet','Vinn en PvP-strid',10,h=>h.pvpk>=1],['pvp25','Krigare','Vinn 25 PvP-strider',25,h=>h.pvpk>=25],['duel5','Duellant','Vinn 5 dueller',10,h=>h.cnt.duels>=5],['bg5','Slagfältshjälte','Vinn 5 slagfält',25,h=>h.cnt.bgw>=5],['ar1800','Gladiator','Nå 1 800 i arenarating',50,h=>h.ar>=1800],
 ['g50','Samlare','Samla 50 material',10,h=>h.cnt.gather>=50],['f20','Fiskare','Fiska 20 gånger',10,h=>h.cnt.fish>=20],['c20','Hantverkare','Tillverka 20 saker',15,h=>h.cnt.craft>=20],['up7','Smeden','Uppgradera ett föremål till +7',25,h=>(h.cnt.up7||0)>=1],
 ['q10','Hjälpsam','Slutför 10 uppdrag',15,h=>h.cnt.quests>=10],['story','Kronstads räddare','Slutför berättelsen',50,h=>h.story>=8],['chest5','Skattjägare','Öppna 5 dolda kistor',15,h=>h.cnt.chests>=5],['wp10','Upptäcktsresande','Lås upp 10 waypoints',15,h=>h.wps.length>=10],
 ['rep','Upphöjd','Nå Upphöjd hos en fraktion',50,h=>Object.values(h.rep).some(v=>v>=42000)],['gold','Rik','Ha 10 000 guld',25,h=>h.gold>=10000],['pet3','Djurvän','Samla 3 husdjur',15,h=>h.pets.length>=3],['mount3','Ryttare','Äg 3 riddjur',15,h=>h.mounts.length>=3],
 ['fly','Himlens herre','Äg ett flygande riddjur',25,h=>h.mounts.some(k=>MOUNTS[k]&&MOUNTS[k].fly)],['imm','Odödlig','Få Odödlighetens mantel',50,h=>[...Object.values(h.eq),...h.bag,...h.bank].some(i=>i&&i.imm)],['guild','Gemenskap','Gå med i en klan',10,h=>!!h.guild],['friend','Vänskap','Lägg till en vän',5,h=>h.fr.length>=1],
 ['daily7','Trogen','Hämta 7 dagliga belöningar',15,h=>h.cnt.dailies>=7],['befriare','Befriaren','Befria en demonockuperad zon',50,h=>(h.cnt.befriare||0)>=1],['beskyddare','Valvets beskyddare','Nå 25/25 invasionsprogression',50,h=>(h.cnt.invprog||0)>=625],['jul','God jul','Öppna en julklapp från Tomten',10,h=>(h.cnt.gift||0)>=1]];
/* mounts */
const MOUNTS={hast:{n:'Häst',c:'#7a4a2a',m:'#2a1a10',d:'Gratis från nivå 5'},skelett:{n:'Obsidionskorpion',c:'#393143',m:'#a34cf0',d:'800 guld',cost:800},raptor:{n:'Raptor',c:'#3f8f4f',m:'#d9a441',d:'800 guld',cost:800},varg:{n:'Demonvarg',c:'#5a0e18',m:'#ff5a1e',d:'Fäll Ärkedemonen eller köp för 300 ära'},
 krigshast:{n:'Krigshäst',c:'#8d949c',m:'#b3122a',d:'Upphöjd hos Kronstads vakt'},snoleopard:{n:'Snöleopard',c:'#e8eef5',m:'#5a6a7a',d:'Upphöjd hos Frostjägarna',cat:1},askodla:{n:'Asködla',c:'#8a2a1a',m:'#ffb347',d:'Upphöjd hos Askväktarna'},
 demonhund:{n:'Demonhund',c:'#17121f',m:'#ff2a2a',d:'25/25 invasionsprogression'},grip:{n:'Gripen',c:'#c9a26a',m:'#f3ead8',d:'3 000 guld · nivå 40 · flyger',cost:3000,lvl:40,fly:1},manta:{n:'Djuphavsrocka',c:'#2a6a8a',m:'#8fd0ff',d:'Upphöjd hos Djupets väktare · flyger',fly:1}};
const QMI={vakt:[{lv:2,n:'Väktarens axlar',it:()=>Object.assign(mkItem(30,.99,null,'axlar'),{n:'Väktarens axlar',r:3})},{lv:3,n:'Kronstads fana (mantel)',it:()=>Object.assign(mkItem(40,.99,null,'mantel'),{n:'Kronstads fana',r:3})},{lv:4,n:'Krigshäst',m:'krigshast'}],
 aska:[{lv:2,n:'Askans handskar',it:()=>Object.assign(mkItem(30,.99,null,'handskar'),{n:'Askans handskar',r:3})},{lv:3,n:'Glödens ring',it:()=>Object.assign(mkItem(40,.99,null,'ring'),{n:'Glödens ring',r:3})},{lv:4,n:'Asködla',m:'askodla'}],
 jagare:[{lv:2,n:'Jägarens stövlar',it:()=>Object.assign(mkItem(30,.99,null,'stovlar'),{n:'Jägarens stövlar',r:3})},{lv:3,n:'Frostens huva',it:()=>Object.assign(mkItem(40,.99,null,'hjalm'),{n:'Frostens huva',b:'Huva',r:3})},{lv:4,n:'Snöleopard',m:'snoleopard'}],
 djup:[{lv:2,n:'Djupets bröstplåt',it:()=>Object.assign(mkItem(40,.99,null,'rustning'),{n:'Djupets bröstplåt',r:3})},{lv:3,n:'Tidvattnets vapen',it:()=>Object.assign(mkItem(50,.99,hero.cls,'vapen'),{n:'Tidvattnets klinga',r:3})},{lv:4,n:'Djuphavsrocka',m:'manta'}]};
const SLOTS=['vapen','hjalm','axlar','rustning','handskar','stovlar','mantel','ring'];
const SETSLOTS=['hjalm','axlar','rustning','handskar','stovlar'];
const SLN={vapen:'Vapen',hjalm:'Huvud',axlar:'Axlar',rustning:'Rustning',handskar:'Händer',stovlar:'Stövlar',mantel:'Mantel',ring:'Smycke',pet:'Husdjur',dolk2:'Andra dolken'};
const SL={vapen:['Svärd','Yxa','Klubba','Dolk','Båge','Stav','Glaiv'],hjalm:['Hjälm','Huva','Spetshatt'],axlar:['Axelskydd','Skallaxlar','Kristallaxlar','Pälskrage'],handskar:['Handskar','Klor'],pet:['Husdjur'],rustning:['Brynja','Läderrustning','Klädnad','Pansar'],stovlar:['Stövlar','Kängor'],mantel:['Mantel','Cape'],ring:['Ring','Amulett','Talisman'],dolk2:['Dolk']};
const CLW={krigare:['Svärd','Yxa','Klubba'],paladin:['Klubba','Svärd','Yxa'],rogue:['Dolk','Svärd'],dh:['Glaiv','Dolk'],jagare:['Båge','Dolk'],magiker:['Stav','Dolk'],warlock:['Stav','Dolk'],druid:['Stav','Klubba']};
const RAR=[{n:'Common',c:'#c8c8c8',m:1,a:0},{n:'Uncommon',c:'#3ade4a',m:1.3,a:1},{n:'Rare',c:'#38bdf8',m:1.5,a:1},{n:'Epic',c:'#b45cff',m:1.7,a:2},{n:'Legendary',c:'#ff8a1e',m:2.4,a:3},{n:'Mythic',c:'#ff3a3a',m:3,a:4}];
const PRE=['Kungens','Skuggans','Kråkans','Valvets','Drakens','Häxans','Vargens','Gravens'];
const SUF=['glöd','frost','ödet','smärta','skuggor','storm'];
const LEG={vapen:['Gravsång','Själaklyvaren','Nattens tand'],hjalm:['Benkronan','Vaktens visir','Askans huva'],rustning:['Askmanteln','Järnvargens skal','Likvaktarens kåpa'],stovlar:['Skuggsteg','Glödgångarna'],axlar:['Domedagens axlar','Titanens bördor'],handskar:['Själsgreppet','Blodklorna'],mantel:['Kråkvingen','Blodfanan'],ring:['Morgonstjärnan','Ormens öga','Blodstenen'],dolk2:['Nattens tvilling','Skuggans andra tand','Tystnadens eko']};
const STN={dmg:'skada',def:'försvar',hp:'liv',mp:'mana',res:'PvP-motstånd',crit:'kritisk chans',block:'blockchans',hit:'träffchans',dodge:'undvika'};
const PCT=['crit','block','hit','dodge'];
const AFFPOOL={vapen:[['dmg',4],['crit',2],['hit',2],['def',1]],hjalm:[['def',3],['hp',2],['crit',1],['hit',1],['mp',1]],axlar:[['def',3],['hp',2],['crit',1],['hit',1]],rustning:[['def',4],['hp',3],['crit',1],['hit',1]],handskar:[['dmg',2],['def',2],['crit',2],['hit',2],['hp',1]],stovlar:[['def',3],['dodge',2],['hp',1],['hit',1]],mantel:[['def',2],['mp',2],['dodge',2],['hp',1]],ring:[['dmg',2],['crit',2],['hit',2],['hp',1],['mp',1]],skold:[['block',4],['def',3],['hp',2]],dolk2:[['dmg',4],['crit',2],['hit',2],['dodge',1]]};
function pickAff(s){const t=AFFPOOL[s]||AFFPOOL.rustning;let tot=0;for(const [,w] of t)tot+=w;let r=Math.random()*tot;for(const [k,w] of t){r-=w;if(r<=0)return k}return t[0][0]}
function affRoll(it,k,r){if(PCT.includes(k))it[k]+=1+((Math.random()*(2+r))|0);else it[k]+=Math.round((k==='dmg'?1+it.lv*.8:k==='def'?2+it.lv:4+it.lv*2.5)*(.6+Math.random()*.6))}
const BAG=24;
let iid=0;
const nid=()=>Date.now().toString(36)+(iid++).toString(36)+(Math.random()*1e4|0).toString(36);
function baseStats(it,q){const lv=it.lv;
 if(it.s==='vapen')it.dmg=Math.round((2+lv*1.6)*q);
 else if(it.s==='hjalm'){it.def=Math.round((2+lv*1.2)*q);it.hp=Math.round(lv*1.5*q)}
 else if(it.s==='rustning'){it.def=Math.round((3+lv*2.2)*q);it.hp=Math.round(lv*2*q)}
 else if(it.s==='axlar'){it.def=Math.round((1.5+lv*1.3)*q);it.hp=Math.round(lv*q)}
 else if(it.s==='handskar'){it.dmg=Math.round((1+lv*.5)*q);it.def=Math.round((1+lv*.6)*q)}
 else if(it.s==='stovlar')it.def=Math.round((1+lv)*q);
 else if(it.s==='mantel'){it.def=Math.round((1+lv*.8)*q);it.mp=Math.round(lv*1.5*q)}
 else if(it.s==='dolk2')it.dmg=Math.round((2+lv*1.6)*q);
 else if(it.s==='skold'){it.def=Math.round((3+lv*2)*q);it.hp=Math.round(lv*1.2*q)}
 else{it.hp=Math.round((4+lv*3)*q*.6);it.mp=Math.round((3+lv*2)*q*.6)}}
function value(it){return Math.max(1,Math.round((it.dmg*3+it.def*2+it.hp+it.mp+it.res*2+(it.crit||0)*10+(it.block||0)*10+(it.hit||0)*8+(it.dodge||0)*8)*(1+it.r*.6)/2))}
function mkItem(lv,boost,cls,slot,bossLoot=false){
 const x=Math.random()-boost,r=bossLoot&&x<.012?4:x<.08?3:x<.18?2:x<.40?1:0,rr=RAR[r];
 const s=slot||SLOTS[Math.random()*SLOTS.length|0];
 const b=s==='vapen'&&cls&&Math.random()<.7?CLW[cls][Math.random()*CLW[cls].length|0]:SL[s][Math.random()*SL[s].length|0];
 const it={id:nid(),s,b,r,lv:Math.max(1,Math.round(lv)),dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0,n:b,v:0};
 baseStats(it,(.8+Math.random()*.4)*rr.m);
 for(let i=0;i<rr.a;i++)affRoll(it,pickAff(s),r)
 const pre=PRE[Math.random()*PRE.length|0],low=b.toLowerCase();
 it.n=r===4?LEG[s][Math.random()*LEG[s].length|0]:r===3?pre+' '+low+' av '+SUF[Math.random()*SUF.length|0]:r>=1?pre+' '+low:b;
 if(r>=4&&s==='vapen')it.fx=Object.keys(FXN)[Math.random()*4|0];if(r>=4)it.pw=randPw();
 it.v=value(it);return it}
function mkPvp(slot,lv,cls){const b=slot==='vapen'?CL[cls].w:SL[slot][0];const it={id:nid(),s:slot,b,r:3,lv,dmg:0,def:0,hp:0,mp:0,res:Math.round(6+lv*1.2),n:'Gladiatorns '+b.toLowerCase(),v:0,pvp:1};if(SETSLOTS.includes(slot))it.set='g';baseStats(it,1.6);it.v=value(it);return it}
function mkImmortal(){const it={id:nid(),s:'mantel',b:'Mantel',r:5,lv:28,dmg:15,def:30,hp:150,mp:60,res:20,n:'Odödlighetens mantel',v:0,imm:1};it.v=value(it);return it}
const PVPCOST={vapen:120,hjalm:80,axlar:80,rustning:120,handskar:80,stovlar:60,mantel:80,ring:100};
const FXN={eld:'Eld',is:'Is',blixt:'Blixt',skugga:'Skugga'},FXC={eld:['#ff8a2e','#ffd34d'],is:['#bfe8ff','#ffffff'],blixt:['#fff6a0','#9fd0ff'],skugga:['#a77de0','#2a1040']};
const SETS={n:{n:'Nybörjarens',bonus:'+10 % liv',b2:'+5 % erfarenhet',r:1},g:{n:'Gladiatorns',bonus:'+15 PvP-motstånd',b2:'+5 PvP-motstånd',r:3},r:{n:'',bonus:'+10 % skada',b2:'+5 % skada',r:4},l:{n:'Legendariska',b2:'+8 % skada',bonus:'+10 % liv och försvar',b6:'+8 % kritisk chans',b8:'+15 % skada och starkare sken',r:4}};
const RSET={krigare:'Ärkedräparens',paladin:'Ljusbringarens',rogue:'Skuggvävarens',dh:'Kaosvandrarens',jagare:'Vildmarkens',magiker:'Stjärnvävarens',warlock:'Själaslukarens',druid:'Lunddväktarens'};
const LSET={krigare:'Titanens',paladin:'Gryningens',rogue:'Nattens',dh:'Avgrundens',jagare:'Vildjaktens',magiker:'Tidvävarens',warlock:'Mörkerpaktens',druid:'Urskogens'};
const setName=(k,cls)=>k==='r'?(RSET[cls]||'Ärkedräparens'):k==='l'?(LSET[cls]||'Titanens'):SETS[k].n;
function mkSet(k,slot,lv,cls){const S0=SETS[k],b=k==='l'&&slot==='vapen'?(CLW[cls]||['Svärd'])[0]:SL[slot][0];const it={id:nid(),s:slot,b,r:S0.r,lv,dmg:0,def:0,hp:0,mp:0,res:k==='g'?Math.round(6+lv*1.2):0,n:setName(k,cls)+' '+b.toLowerCase(),v:0,set:k};baseStats(it,RAR[S0.r].m*(k==='r'?1.1:k==='l'?1.25:1));if(k==='r')it.dmg+=Math.round(2+lv*.4);if(k==='l'){it.dmg+=Math.round(3+lv*.5);if(slot==='vapen')it.fx=Object.keys(FXN)[Math.random()*4|0];it.pw=randPw()}if(k==='g')it.pvp=1;it.v=value(it);return it}
/* v730 Robin: set-items ska droppa i raids. Saknad del prioriteras så setet går att komplettera. */
function setSlotPick(k){const slots=k==='l'?[...SETSLOTS,'vapen']:SETSLOTS,own=new Set();try{for(const it of [...Object.values(hero.eq||{}),...(hero.bag||[]),...(hero.bank||[])])if(it&&it.set===k)own.add(it.s)}catch(e){}const miss=slots.filter(s=>!own.has(s)),pool=miss.length?miss:slots;return pool[Math.random()*pool.length|0]}
function raidSetDrop(k,lv){const it=mkSet(k,setSlotPick(k),lv,hero.cls);setTimeout(()=>msg('Set-del föll: '+it.n+' · plocka upp den vid bossen'),900);return it}
const PETS={drake:{n:'Liten drake',d:'Sällsynt byte från mästarmonster och Ärkedemonen'},spokkatt:{n:'Spökkatt',d:'Sällsynt byte från mästarmonster och Ärkedemonen'},lykta:{n:'Flygande lykta',d:'Köps hos handlaren för 500 guld'},kraka:{n:'Kråka',d:'Sällsynt byte från mästarmonster och Ärkedemonen'}};
function mkPet(pk){return{id:nid(),s:'pet',b:'Husdjur',pk,r:4,lv:1,dmg:0,def:0,hp:0,mp:0,res:0,n:PETS[pk].n,v:250}}
const AU={runor:{n:'Runcirkel',c:'#7fb4ff',req:'Nå nivå 10',ok:h=>h.lvl>=10},flammor:{n:'Flammor',c:'#ff8a2e',req:'Döda 100 monster',ok:h=>h.kills>=100},skugg:{n:'Skuggrök',c:'#a77de0',req:'Vinn 5 PvP-strider',ok:h=>h.pvpk>=5},ljus:{n:'Ljuspelare',c:'#ffe9a0',req:'Fäll Ärkedemonen',ok:h=>h.raids>=1},frost:{n:'Frostdimma',c:'#bfe8ff',req:'Nå nivå 25',ok:h=>h.lvl>=25},guld:{n:'Guldglans',c:'#f2d04a',req:'Ha 2 000 guld på en gång',ok:h=>h.gold>=2000}};
const TI={gm:{t:'Game Master',pre:1,c:'#4ad0ff',req:'Bara admins',ok:h=>typeof isAdmin==='function'&&isAdmin()},ododlig:{t:'Odödliga',pre:1,c:'#e7a6ff',req:'Få Odödlighetens mantel',ok:h=>[...Object.values(h.eq),...h.bag].some(i=>i&&i.imm)},gladiator:{t:'Gladiator',pre:1,c:'#ff6b6b',req:'Vinn 10 PvP-strider',ok:h=>h.pvpk>=10},hjalte:{t:'Kronstads hjälte',c:'#f2d04a',req:'Fäll Ärkedemonen',ok:h=>h.raids>=1},demon:{t:'Demondräparen',c:'#ff8a1e',req:'Döda 300 monster',ok:h=>h.kills>=300},smed:{t:'Mästersmeden',c:'#c9d4e0',req:'Nå 50 i smide',ok:h=>h.prof.smide>=50},rik:{t:'den Rike',c:'#ffd97a',req:'Ha 3 000 guld på en gång',ok:h=>h.gold>=3000},veteran:{t:'Veteranen',pre:1,c:'#9fe39a',req:'Nå nivå 30',ok:h=>h.lvl>=30},beskyddare:{t:'Valvets beskyddare',pre:1,c:'#c77dff',req:'Nå 25/25 invasionsprogression',ok:h=>(h.cnt.invprog||0)>=625},valvmastare:{t:'Valvmästaren',pre:1,c:'#7dffc8',req:'Klara Valvets prövning',ok:h=>!!(h.pv&&h.pv.runs>0)},djur:{t:'Djurvännen',c:'#9be07a',req:'Samla 3 husdjur',ok:h=>h.pets.length>=3}};
const dispName=(n,t)=>TI[t]?(TI[t].pre?TI[t].t+' '+n:n+', '+TI[t].t):n;
const HS=['Kort','Långt','Hästsvans','Mohikan','Kal'],HC=['#1a1a1a','#5a3a22','#8a4a22','#c0392b','#d9b26a','#e8e8e8','#2c3a7a','#3a6ad8','#7a3ab0'],BD=['Inget skägg','Kort','Långt','Flätat'],TP=['Ingen','Ränder','Runa','Skallmask'],EC=['#1a1010','#3a7ad8','#3f9f3f','#ffe14d','#ff3b3b','#c45cff','#dfe8f2'];
const defAp=r=>[0,{human:1,bask:1}[r]??1,0,0,0];
const GEN=['Man','Kvinna'];
const fixAp=a=>[HS,HC,BD,TP,EC,BOD,HRN,TAIL,SCAR,GEN].map((L,i)=>Math.max(0,Math.min(L.length-1,num(a&&a[i])|0)));


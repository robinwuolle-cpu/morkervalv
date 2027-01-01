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

/* =================== hero =================== */
const KEY='morkervalv-hjalte';
let hero=null,S=null;
const P={buffs:{},db:{},acd:[0,0,0,0,0],rcd:0,em:null,cp:null,duel:null,party:null,dm:null,hot:null,lastAct:0,stealth:false,mounted:false,form:0,wg:0,px:0,py:0,dustT:0,x:0,y:0,r:14,hp:1,mp:1,cd:0,scd:0,face:0,swing:0,spin:0,walk:0,dead:0,hurt:0,lock:0,swc:0,say:'',bub:-1e9,immCd:0,bE:0,bF:0,pvpDeath:0,town:null,boat:null};
function newHero(name,cls,race){return{v:5,id:nid(),race:RC[race]?race:'bask',name,cls,lvl:1,xp:0,gold:0,pots:3,eq:{vapen:null,hjalm:null,axlar:null,rustning:null,handskar:null,stovlar:null,mantel:null,ring:null},bag:[],kills:0,honor:0,pvpk:0,mat:{},
 prof:{gruv:1,ort:1,smide:1,alkemi:1,fiske:1,matlag:1,flan:1,juvel:1,fortr:1},elix:{frost:0,eld:0},raids:0,t:0,app:defAp(race),unl:[],pets:[],pet:'',mounts:[],mount:'',aura:'',title:'',
 st:{str:0,agi:0,int:0,sta:0},sp:0,tal:{spec:'',p:{}},par:0,pxp:0,talB:0,cnt:{},rep:{vakt:0,aska:0,jagare:0,djup:0},wps:['stad'],ch:[],qa:{},qd:[],story:0,sb:0,cinSeen:{},dq:null,wq:null,dqf:-1,glog:'',dqHide:'',key:2,ar:1500,arS:monthKey(),bank:[],guild:null,fr:[],food:null,beast:-1,coll:[],tm:{},gift:'',wing:0,tut:0,ach:[],vmon:{dex:[],seen:[],team:[],box:[],act:0,balls:10}}}
function fixItem(it){if(!it||typeof it!=='object'||!SL[it.s])return null;const b=String(it.b||'');const o={id:String(it.id||nid()).slice(0,40),s:it.s,b:SL[it.s].includes(b)?b:SL[it.s][0],r:Math.max(0,Math.min(5,num(it.r)|0)),lv:Math.max(1,Math.min(99,num(it.lv,1)|0)),n:clean(it.n||it.b||'Föremål').slice(0,40)};
 for(const k of ['dmg','def','hp','mp','res'])o[k]=Math.max(0,Math.min(5000,num(it[k])|0));for(const k of ['crit','block','hit','dodge'])o[k]=Math.max(0,Math.min(50,num(it[k])|0));o.v=Math.max(1,Math.min(1e6,num(it.v,1)|0));if(it.pvp)o.pvp=1;if(it.imm)o.imm=1;if(SETS[it.set])o.set=it.set;if(FXN[it.fx])o.fx=it.fx;if(it.lk)o.lk=1;if(it.s==='pet'){if(!PETS[it.pk])return null;o.pk=it.pk}
 const up=Math.max(0,Math.min(10,num(it.up)|0));if(up)o.up=up;const lp=Math.max(0,Math.min(3,num(it.lp)|0));if(lp&&o.r>=4)o.lp=lp;if(Array.isArray(it.so))o.so=it.so.slice(0,2).map(x=>GEMS[x]?x:'');if(['eld','liv','frost','skydd'].includes(it.en))o.en=it.en;if(RUNES[it.ru])o.ru=it.ru;return o}
const fixList=(a,n)=>(Array.isArray(a)?a:[]).map(fixItem).filter(Boolean).slice(0,n);
function fixHero(h){if(!h||typeof h!=='object'||!CL[h.cls])return null;const n=newHero(clean(h.name||'Hjälte').slice(0,16)||'Hjälte',h.cls,h.race);n.id=clean(h.id).slice(0,40)||'gammal';
 /* blå Rare flyttade indexen +1 (Epic 2→3, Legendary 3→4, Mythic 4→5) — migrera saves med v<5 en gång */
 if(!h.v||h.v<5){const br=o=>{if(o&&typeof o.r==='number'&&o.r>=2&&o.r<=4)o.r++};for(const k of [...SLOTS,'skold'])br(h.eq&&h.eq[k]);for(const a of [h.bag,h.bank])if(Array.isArray(a))for(const it of a)br(it);
  const bk=s=>{if(typeof s!=='string')return s;const q=s.split('|'),r=+q[q.length-1];if(q.length>=2&&r>=2&&r<=4){q[q.length-1]=String(r+1);return q.join('|')}return s};
  if(Array.isArray(h.coll))h.coll=h.coll.map(bk);if(h.tm&&typeof h.tm==='object')for(const k in h.tm)h.tm[k]=bk(h.tm[k])}
 for(const k of [...SLOTS,'dolk2']){const it=fixItem(h.eq&&h.eq[k]);if(it&&it.s===k)n.eq[k]=it}
 n.lvl=Math.max(1,Math.min(60,num(h.lvl,1)|0));n.xp=Math.max(0,num(h.xp));n.gold=Math.max(0,num(h.gold)|0);n.pots=Math.max(0,num(h.pots)|0);
 // Valvorber och platsnivåer finns i sparfilen sedan v223.
 n.vo=Math.max(0,Math.min(2147483647,Math.floor(num(h.vo))));
 n.vu={};
 for(const k of [...SLOTS,'skold']){
  const level=Math.max(0,Math.min(50,Math.floor(num(h.vu&&h.vu[k]))));
  if(level>0)n.vu[k]=level;
 }
 n.bag=fixList(h.bag,BAG);n.bank=fixList(h.bank,48);n.kills=num(h.kills)|0;n.honor=Math.max(0,num(h.honor)|0);n.pvpk=num(h.pvpk)|0;n.raids=num(h.raids)|0;n.t=num(h.t);
 for(const k in MATN)n.mat[k]=Math.max(0,num(h.mat&&h.mat[k])|0);for(const k in n.prof)n.prof[k]=Math.max(1,Math.min(100,num(h.prof&&h.prof[k],1)));for(const k of [...Object.keys(n.elix),...FOODK])n.elix[k]=Math.max(0,num(h.elix&&h.elix[k])|0);
 if(Array.isArray(h.app))n.app=fixAp(h.app);n.unl=(Array.isArray(h.unl)?h.unl:[]).map(String).filter(x=>x.length<24).slice(0,120);n.pets=(Array.isArray(h.pets)?h.pets:[]).filter(k=>PETS[k]);n.pet=n.pets.includes(h.pet)?h.pet:'';
 n.mounts=(Array.isArray(h.mounts)?h.mounts:[]).filter(k=>MOUNTS[k]);n.mount=n.mounts.includes(h.mount)?h.mount:'';n.aura=AU[h.aura]&&n.unl.includes('au:'+h.aura)?h.aura:'';n.title=TI[h.title]&&n.unl.includes('ti:'+h.title)?h.title:'';
 const s=h.st||{};for(const k in n.st)n.st[k]=Math.max(0,num(s[k])|0);const spent=n.st.str+n.st.agi+n.st.int+n.st.sta;n.sp=Math.max(0,(n.lvl-1)*5-spent);
 if(h.tal&&typeof h.tal==='object'){const sp=SPEC[n.cls].find(x=>x.k===h.tal.spec);if(sp){n.tal.spec=sp.k;for(let i=0;i<4;i++){const v=num(h.tal.p&&h.tal.p[sp.k+':'+i])|0;if(v>0)n.tal.p[sp.k+':'+i]=Math.min(3,v)}}}
 /* Paragon borttagen (Robin 2026-12-13): intjänade talangpoäng från paragon behålls i talB, par/pxp nollas */n.talB=Math.max(0,Math.min(10,num(h.talB)|0),Math.floor(Math.min(100,Math.max(0,num(h.par)|0))/10));n.par=0;n.pxp=0;const c=h.cnt||{};for(const k in c)if(typeof c[k]==='number'&&k.length<12)n.cnt[k]=Math.max(0,c[k]|0);
 for(const k in n.rep)n.rep[k]=Math.max(0,Math.min(99999,num(h.rep&&h.rep[k])|0));
 n.wps=[...new Set(['stad',...(Array.isArray(h.wps)?h.wps:[]).map(String).filter(x=>x.length<20)])];n.ch=(Array.isArray(h.ch)?h.ch:[]).map(String).slice(0,200);
 const qa=h.qa||{};for(const k in qa)if(Q.find(q=>q.id===k))n.qa[k]=Math.max(0,num(qa[k])|0);n.qd=(Array.isArray(h.qd)?h.qd:[]).filter(k=>Q.find(q=>q.id===k));
 n.story=Math.max(0,Math.min(STORY.length-1,num(h.story)|0));n.sb=num(h.sb)|0;
 if(h.lintro)n.lintro=1;
 if(h.lq&&typeof h.lq==='object')n.lq={s:Math.max(0,Math.min(99,num(h.lq.s)|0)),n:Math.max(0,num(h.lq.n)|0),a:h.lq.a?1:0,v:Math.max(0,num(h.lq.v)|0)};
 /* v209: visade berättelse-cinematics (ch<i> / dg:<nyckel>) — överlever omladdning via fixHero */
 if(h.cinSeen&&typeof h.cinSeen==='object'){n.cinSeen={};for(const k in h.cinSeen){if(h.cinSeen[k]&&(/^ch\d+$/.test(k)||/^dg:[a-z0-9]+$/.test(k)))n.cinSeen[k]=1;if(Object.keys(n.cinSeen).length>=40)break}}
 if(h.dq&&typeof h.dq==='object')n.dq={d:String(h.dq.d||''),ix:(Array.isArray(h.dq.ix)?h.dq.ix:[]).map(x=>num(x)|0).slice(0,3),b:Object.assign({},h.dq.b||{}),done:(Array.isArray(h.dq.done)?h.dq.done:[]).map(x=>num(x)|0)};
 /* v197: följt dagligt mål (-1 = inget), senaste sedda guildloggsraden, dag då dagspanelen dolts */
 n.dqf=(num(h.dqf,-1)|0)>=0&&(num(h.dqf,-1)|0)<DAILY.length?num(h.dqf,-1)|0:-1;
 n.glog=typeof h.glog==='string'?clean(h.glog).slice(0,90):'';
 n.dqHide=typeof h.dqHide==='string'?h.dqHide.slice(0,10):'';
 if(h.wq&&typeof h.wq==='object')n.wq={d:String(h.wq.d||''),ix:(Array.isArray(h.wq.ix)?h.wq.ix:[]).map(x=>num(x)|0).slice(0,2),b:Object.assign({},h.wq.b||{}),done:(Array.isArray(h.wq.done)?h.wq.done:[]).map(x=>num(x)|0)};
 n.key=Math.max(2,Math.min(30,num(h.key,2)|0));n.ar=Math.max(0,Math.min(4000,num(h.ar,1500)|0));
 if(h.ar1&&typeof h.ar1==='object')n.ar1={w:Math.max(0,num(h.ar1.w)|0),l:Math.max(0,num(h.ar1.l)|0),r:Math.max(0,Math.min(5000,num(h.ar1.r)|0))||1000,pve:Math.max(0,num(h.ar1.pve)|0)};n.arS=String(h.arS||monthKey());if(n.arS!==monthKey()){n.ar=1500;n.arS=monthKey()}
 if(h.guild&&typeof h.guild==='object'&&h.guild.id)n.guild={id:clean(h.guild.id).slice(0,40),n:clean(h.guild.n).slice(0,20)};
 n.fr=(Array.isArray(h.fr)?h.fr:[]).filter(f=>f&&f.u).map(f=>({u:String(f.u).slice(0,80),n:clean(f.n).slice(0,16)})).slice(0,50);
 if(h.food&&h.food.k)n.food={k:String(h.food.k),until:num(h.food.until)};n.beast=num(h.beast,-1)|0;
 n.coll=(Array.isArray(h.coll)?h.coll:[]).map(String).filter(x=>x.length<30).slice(0,400);const tm=h.tm||{};for(const k of [...SLOTS,'skold'])if(typeof tm[k]==='string'&&n.coll.includes(k+'|'+tm[k]))n.tm[k]=tm[k];
 n.gift=String(h.gift||'');if(h.loc&&typeof h.loc==='object'&&(okZ(h.loc.z)||h.loc.z==='lindbyn'||/^lindhus:/.test(String(h.loc.z))))n.loc={z:String(h.loc.z),x:num(h.loc.x),y:num(h.loc.y)};n.wing=Math.max(0,Math.min(30,num(h.wing)|0));n.wingHide=!!h.wingHide;n.wingV=Math.max(0,Math.min(30,num(h.wingV)|0));n.jr=Math.max(0,Math.min(99,num(h.jr)|0));n.salT=Math.max(0,num(h.salT));n.x10=fixX10(h.x10);{const _ptu=Object.values(n.x10.pt).reduce((a,b)=>a+b,0);if(_ptu>n.lvl)for(const k in n.x10.pt)n.x10.pt[k]=0}/* Mästarträd: poäng över nivåtaket återställs för omfördelning */n.x11=fixX11(h.x11);n.tut=h.tut==null?99:Math.max(0,Math.min(99,num(h.tut)|0));if(h.bp&&typeof h.bp==='object')n.bp={s:String(h.bp.s||''),xp:Math.max(0,Math.min(3000,num(h.bp.xp)|0)),cl:(Array.isArray(h.bp.cl)?h.bp.cl:[]).map(String).slice(0,60),pr:h.bp.pr?1:0};if(h.lg&&typeof h.lg==='object')n.lg={d:num(h.lg.d)|0,st:Math.max(0,num(h.lg.st)|0),c:num(h.lg.c)|0};n.riftLv=Math.max(1,Math.min(200,num(h.riftLv,1)|0));n.riftBest=Math.max(0,Math.min(200,num(h.riftBest)|0));n.mtl=Math.max(0,Math.min(10,num(h.mtl)|0));n.wsk=(Array.isArray(h.wsk)?h.wsk:[]).filter(k=>WSK[k]);n.ws=WSK[h.ws]?h.ws:'demon';n.home=(Array.isArray(h.home)?h.home:[]).filter(k=>HOMEF[k]);if(h.pvw&&typeof h.pvw==='object')n.pvw={w:String(h.pvw.w||''),k:Math.max(0,num(h.pvw.k)|0)};n.ach=(Array.isArray(h.ach)?h.ach:[]).map(String).filter(x=>ACH.find(a=>a[0]===x));
 if(h.pv&&typeof h.pv==='object'){const pv=h.pv,best={},cleared={},ghost={};
  if(pv.best&&typeof pv.best==='object')for(const k in pv.best)if(/^[a-z]{2,12}$/.test(k))best[k]=Math.max(0,Math.min(3600,num(pv.best[k])));
  if(pv.cleared&&typeof pv.cleared==='object')for(const k in pv.cleared)if(/^[a-z]{2,12}$/.test(k)&&pv.cleared[k])cleared[k]=1;
  if(pv.ghost&&typeof pv.ghost==='object')for(const k in pv.ghost)if(/^[a-z]{2,12}$/.test(k)&&Array.isArray(pv.ghost[k]))
   ghost[k]=pv.ghost[k].slice(0,900).map(q=>Array.isArray(q)?[num(q[0])|0,num(q[1])|0]:[0,0]);
  /* Valvets prövning v596: 10 historiebanor, unlocked = högsta upplåsta (0-9) */
  n.pv={best,cleared,ghost,unlocked:Math.max(0,Math.min(9,num(pv.unlocked)|0)),
   runs:Math.max(0,num(pv.runs)|0),deaths:Math.max(0,num(pv.deaths)|0),first:Math.max(0,num(pv.first)),
   chests:(Array.isArray(pv.chests)?pv.chests:[]).map(String).filter(x=>/^[a-z0-9]{2,16}$/.test(x)).slice(0,40),
   rd:String(pv.rd||'').slice(0,10)}}
 /* v701: valvmonster (151 arter) — dex/sedda/lag/valv/aktiv/klot överlever omladdning */
 {const v=h.vmon&&typeof h.vmon==='object'?h.vmon:{};
  const fm=m=>m&&typeof m==='object'&&m.id>=1&&m.id<=151?{id:m.id|0,lv:Math.max(1,Math.min(60,num(m.lv,1)|0)),xp:Math.max(0,num(m.xp)),hp:Math.max(0,num(m.hp)),bond:Math.max(0,Math.min(999,num(m.bond)|0)),...(m.astral?{astral:1}:{}),...([45,118,150,151].includes(num(m.reg)|0)?{reg:num(m.reg)|0}:{})}:null; /* Fas 3 astral, Fas 5 vänskap+mytisk reg */
  n.vmon={dex:[...new Set((Array.isArray(v.dex)?v.dex:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))],
   seen:[...new Set((Array.isArray(v.seen)?v.seen:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))],
   team:(Array.isArray(v.team)?v.team:[]).map(fm).filter(Boolean).slice(0,6),
   box:(Array.isArray(v.box)?v.box:[]).map(fm).filter(Boolean).slice(0,90),
   act:0,balls:Math.max(0,Math.min(999,v.balls==null?10:num(v.balls)|0)),sig2:Math.max(0,Math.min(999,num(v.sig2)|0))};
  n.vmon.act=Math.max(0,Math.min(Math.max(0,n.vmon.team.length-1),num(v.act)|0));
  /* v706 VALV LEGACY Fas 1: registerflagga + legacy-snapshot (rollback) */
  n.vmon.reg=v.reg?1:0;
  n.vmon.astral=[...new Set((Array.isArray(v.astral)?v.astral:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))];
  const lg=v.legacy&&typeof v.legacy==='object'?v.legacy:null;
  const ids=a=>[...new Set((Array.isArray(a)?a:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))].slice(0,151);
  n.vmon.legacy=lg?{dex:ids(lg.dex),seen:ids(lg.seen),team:ids(lg.team),box:ids(lg.box)}:null;
  /* Fas 5 endgame: elementstenar/prestationer/titel/mytiska prövningar */
  n.vmon.stones=Math.max(0,Math.min(999,num(v.stones)|0));
  n.vmon.mile=[...new Set((Array.isArray(v.mile)?v.mile:[]).map(x=>num(x)|0).filter(x=>[25,50,75,100,125,151].includes(x)))];
  n.vmon.title=typeof v.title==='string'?v.title.slice(0,48):'';
  n.vmon.mythDex=[...new Set((Array.isArray(v.mythDex)?v.mythDex:[]).map(x=>num(x)|0).filter(x=>[45,118,150,151].includes(x)))];
  n.vmon.mythSeen=[...new Set((Array.isArray(v.mythSeen)?v.mythSeen:[]).map(x=>num(x)|0).filter(x=>[45,118,150,151].includes(x)))];
  {const my=v.myth&&typeof v.myth==='object'?v.myth:{};n.vmon.myth={};
   for(const k of[45,118,150,151]){const o=my[k];
    if(o&&typeof o==='object')n.vmon.myth[k]={g:o.g?1:0,done:o.done?1:0}}}
  /* Fas 4: duell/hybrid-rank (lokal, ej serververifierad) överlever omladdning */
  {const rk=v.rank&&typeof v.rank==='object'?v.rank:{};
   const one=o=>({pts:Math.max(0,Math.min(99999,num(o&&o.pts)|0)),
    w:Math.max(0,num(o&&o.w)|0),l:Math.max(0,num(o&&o.l)|0)});
   n.vmon.rank={d:one(rk.d),h:one(rk.h),
    season:typeof rk.season==='string'?rk.season.slice(0,7):'',
    best:typeof rk.best==='string'?rk.best.slice(0,24):''}}}
 if(!n.ach.length&&n.unl.length===0){}
 return n}
function itemStat(it,k){let v=(it[k]||0)*(1+.08*(it.up||0))*(1+.12*(it.lp||0));if(it.so)for(const gk of it.so)if(GEMS[gk]&&GEMS[gk].k===k)v+=GEMS[gk].v;if(k==='def'&&it.en==='skydd')v*=1.1;return Math.round(v)}
function setCount(){const c={};for(const k of SLOTS){const it=hero.eq[k];if(it&&it.set&&(it.set==='l'||SETSLOTS.includes(k)))c[it.set]=(c[it.set]||0)+1}return c}
function activeSet(){const c=setCount();for(const k in c)if(c[k]>=4)return k;return ''}
function specOf(){return (SPEC[hero.cls]||[]).find(s=>s.k===hero.tal.spec)||null}
function talR(i){const sp=hero.tal.spec;return sp?hero.tal.p[sp+':'+i]||0:0}
const talPts=()=>Math.max(0,Math.floor((hero.lvl-5)/5))+(hero.talB|0);/* talB = behållna talangpoäng från gamla paragon */
const talUsed=()=>Object.values(hero.tal.p).reduce((a,b)=>a+b,0);
/* arena-botens spegelbygge: samma antal utlagda talentpoäng som spelaren, samma
   fördelning över raderna (max 3/rad), och en spec i botens klass med samma roll
   som spelarens spec (annars klassens första spec). Botens förmågor väljs därefter. */
function arBotBuild(cls){const sp=specOf(),role=sp?sp.r:'',list=SPEC[cls]||[];
 const spec=(role&&list.find(s=>s.r===role))||list[0]||null,p={};let used=0;
 if(spec)for(let i=0;i<4;i++){const v=Math.min(3,talR(i));if(v>0){p[spec.k+':'+i]=v;used+=v}}
 return{spec:spec?spec.k:'',role:spec?spec.r:'',p,used,avail:talPts()}}
function arBotTalR(m,i){return m&&m.tal&&m.tal.p?(m.tal.p[m.tal.spec+':'+i]||0):0}
function buffV(k){const b=P.buffs[k];return b&&b.until>performance.now()?b.v:0}
let fortMine=false;
/* Dubbla dolkar (Robin 2026-12-14): rogue med Dolk i bada handerna.
   Andra dolkens stats raknas till 25 % och primary attack far en extra
   offhand-traff pa 40 % skada med 40 % langre cooldown (3-strid) —
   totalt ungefar +10 % DPS mot enkel dolk, som skoldens forsvar varde. */
const dualOK=()=>!!hero&&hero.cls==='rogue'&&hero.eq.vapen&&hero.eq.vapen.b==='Dolk'&&hero.eq.dolk2&&hero.eq.dolk2.b==='Dolk';
function st(){const c=CL[hero.cls],l=hero.lvl;let d=0,df=0,hp=0,mp=0,res=0,cr=0,bl=0,ht=0,dg=0;
 for(const k of [...SLOTS,'skold','dolk2']){const it=hero.eq[k];if(k==='skold'&&!(typeof shieldOK==='function'&&shieldOK()))continue;if(k==='dolk2'&&!dualOK())continue;if(it){const f=k==='dolk2'?.25:1;d+=itemStat(it,'dmg')*f;df+=itemStat(it,'def')*f;hp+=itemStat(it,'hp')*f;mp+=itemStat(it,'mp')*f;res+=itemStat(it,'res')*f;cr+=itemStat(it,'crit')*f;bl+=itemStat(it,'block')*f;ht+=itemStat(it,'hit')*f;dg+=itemStat(it,'dodge')*f}}
 const now=performance.now(),sp=specOf(),role=sp?sp.r:'',cl=hero.cls,s=Object.assign({},hero.st),melee=c.st==='m',par=1;if(cl==='krigare')s.str+=5;if(cl==='rogue')s.agi+=10;if(cl==='magiker')s.int+=10;if(cl==='warlock')s.int+=5;
 let dm=(c.dmg+(l-1)*2.2+d+(melee?s.str:s.int)*.35)*(P.bE>now?1.25:1)*(1+.03*talR(0))*(role==='dmg'?1.1:1)*par;
 let de=(df*(P.bF>now?1.25:1))*(1+(role==='tank'?.06*talR(3):0))*(role==='tank'?1.15:1);
 let mhp=(c.hp+(l-1)*12+hp+s.sta*5)*(1+.04*talR(1))*(role==='tank'?1.2:1)*par;
 const mmp=(c.mp+(l-1)*5+mp+s.int*3);
 const o={dmg:dm,def:Math.round(de),res,mhp:Math.round(mhp),mmp:Math.round(mmp),crit:Math.min(.7,.05+s.agi*.0005+.02*talR(2)+cr/100),dodge:Math.min(.35,.03+s.agi*.0004+(role==='tank'?.02*talR(3):0)+dg/100),
  block:(hero.cls==='krigare'||hero.cls==='paladin')?Math.min(.4,.08+de*.0001+bl/100):0,hit:Math.min(.2,ht/100),abm:1+(role==='dmg'?.08*talR(3):0),healm:1+(role==='heal'?.3+.12*talR(3):0),cdm:1-(role==='speed'?.06*talR(3):0),spd:1+(role==='speed'?.03*talR(3):0),haste:role==='speed'?1.1:1,xpm:1,regen:0};
{const wt=hero.wing|0;if(wt){const f=1+.02*wt;o.dmg*=f;o.mhp=Math.round(o.mhp*f);o.mmp=Math.round(o.mmp*f);o.def=Math.round(o.def*f);o.res=Math.round(o.res*f)}}
 if(typeof P!=='undefined'&&P.buffs&&buffV('ultpriest')){o.def=Math.round(o.def*1.25);o.crit=Math.min(.72,o.crit+.02);o.hit=Math.min(.21,o.hit+.01)} /* Välsignelsens ring (ultimates.js) */
 if(cl==='krigare'){o.mhp=Math.round(o.mhp*1.1);o.block=Math.min(.45,o.block+.04)}if(cl==='paladin'){o.healm+=.1;o.def=Math.round(o.def*1.1)}if(cl==='rogue'){o.crit=Math.min(.65,o.crit+.05);o.spd*=1.1}if(cl==='dh'){o.dodge=Math.min(.4,o.dodge+.05);o.haste*=1.1}if(cl==='jagare')o.spd*=1.2;if(cl==='druid')o.healm+=.1;
 if(P.form===1){o.def=Math.round(o.def*1.5+5);o.mhp=Math.round(o.mhp*1.2)}if(P.form===2)o.dmg*=1.1;
 const f=hero.food&&hero.food.until>Date.now()?hero.food.k:'';if(f==='liv')o.mhp=Math.round(o.mhp*1.1);if(f==='skada')o.dmg*=1.08;if(f==='regen')o.regen=2;
 o.pw={};for(const k of SLOTS){const it=hero.eq[k];if(it&&it.pw)o.pw[it.pw]=(o.pw[it.pw]||0)+1}if(hero.guild&&gData&&gData.up&&gData.up.ban)o.dmg*=1.03;if(Z&&Z.z==='helv'&&fortMine)o.dmg*=1.05;v10St(o);v11St(o);
 return o}
function recalc(){S=st();P.hp=Math.min(P.hp,S.mhp);P.mp=Math.min(P.mp,S.mmp)}
const need=l=>Math.floor(40*l**1.6);
const parNeed=()=>2*need(60);
/* 20 hjälmdesigner (Robin 2026-12-23): samma design på ikonen (itemikoner.js)
   och buren på figuren i 18 vinklar (cbHat2 i 10-v11.js). Designen härleds
   deterministiskt ur föremålets namn+bas+rarity — samma hjälm ser likadan ut
   hos alla, olika namn ger olika design. lk.hv bär den över nätverket. */
const HELM_DESIGNS=['Klassisk','Horn','Vingar','Krona','Plym','Visir','Spik','Halvmåne','Sol','Drakfjäll','Ben','Kristall','Fjäder','Kedja','Runor','Öga','Flamma','Is','Orm','Stjärna'];
const HELM_FIXED={'Benkronan':10,'Vaktens visir':5,'Askans huva':16,'Morgrims krona':3,'Frostens huva':17,'Ärkedemonens horn':1,'Frostdrottningens krona':17,'Isdrottningens tiara':11,'Benväktarens hjälm':10,'Tomteluva':12,'Pumphuvudet':15};
function helmDesignOf(n,b,r){if(n&&HELM_FIXED[n]!=null)return HELM_FIXED[n];
 const str=(n||'')+'|'+(b||'')+'|'+(r|0);let h=2166136261;
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
 return (h>>>0)%20}
/* 20 designer även för axlar/sköld/rustning/vapen/handskar/stövlar
   (Robin 2026-12-23): samma 20 teman som hjälmen, ornamentet formas
   per plats. Samma design på ikonen (itemikoner.js) och buren i 18
   vinklar (10-v11/5-grafik). lk.xv=axlar, lk.av=rustning, lk.sv=sköld
   (+lk.shr), lk.wv=vapen, lk.hdv=handskar, lk.bv=stövlar, lk.d2v=dolk2. */
const DESIGN_FIXED={
 axlar:{'Domedagens axlar':10,'Titanens bördor':9,'Väktarens axlar':5,'Väktarens axelskydd':5,'Helvetets axlar':16},
 rustning:{'Askmanteln':16,'Järnvargens skal':9,'Likvaktarens kåpa':10,'Djupets bröstplåt':17,'Kristallbrynjan':11,'Skuggornas brynja':15},
 skold:{'Bastionen':5,'Ekovalvet':12,'Gryningsmuren':8,'Frostväktarens sköld':17,'Nidhöggs fjällsköld':9},
 vapen:{'Gravsång':10,'Själaklyvaren':15,'Nattens tand':7,'Tidvattnets klinga':11,'Frostväktarens hammare':17,'Snöstormens båge':17},
 dolk2:{'Nattens tvilling':7,'Skuggans andra tand':7,'Tystnadens eko':15},
 handskar:{'Själsgreppet':15,'Blodklorna':16,'Askans handskar':16,'Isvävarens handskar':17,'Själaslukarens klor':10},
 stovlar:{'Skuggsteg':7,'Glödgångarna':16,'Jägarens stövlar':12,'Glaciärens stövlar':17}};
function designOf(slot,n,b,r){const f=DESIGN_FIXED[slot];if(n&&f&&f[n]!=null)return f[n];
 const str=slot+'|'+(n||'')+'|'+(b||'')+'|'+(r|0);let h=2166136261;
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
 return (h>>>0)%20}
function look(){const e=hero.eq,o={};const tm=(k,it)=>{const v=hero.tm[k];if(v){const [b,r]=v.split('|');return{b,r:+r}}return it?{b:it.b,r:it.r}:null};
 let v;if(v=tm('vapen',e.vapen)){o.w=v.b;o.wr=v.r;o.wv=designOf('vapen',hero.tm.vapen?'':(e.vapen&&e.vapen.n),v.b,v.r);if(e.vapen&&e.vapen.fx)o.wf=e.vapen.fx;else if(e.vapen&&e.vapen.en==='eld')o.wf='eld';else if(e.vapen&&e.vapen.en==='frost')o.wf='is'}
 if(v=tm('hjalm',e.hjalm)){o.h=v.b;o.hr=v.r;o.hv=helmDesignOf(hero.tm.hjalm?'':(e.hjalm&&e.hjalm.n),v.b,v.r);if(e.hjalm?.set==='l'&&!hero.tm.hjalm)o.hs='l'}if(v=tm('rustning',e.rustning)){o.a=v.b;o.ar=v.r;o.av=designOf('rustning',hero.tm.rustning?'':(e.rustning&&e.rustning.n),v.b,v.r)}if(v=tm('axlar',e.axlar)){o.x=v.b;o.xr=v.r;o.xv=designOf('axlar',hero.tm.axlar?'':(e.axlar&&e.axlar.n),v.b,v.r)}if(v=tm('handskar',e.handskar)){o.hd=v.b;o.hdr=v.r;o.hdv=designOf('handskar',hero.tm.handskar?'':(e.handskar&&e.handskar.n),v.b,v.r)}
 if(dualOK()){o.d2=e.dolk2.r+1;o.d2v=designOf('dolk2',e.dolk2.n,e.dolk2.b,e.dolk2.r);if(e.dolk2.fx)o.d2f=e.dolk2.fx}if(v=tm('stovlar',e.stovlar)){o.b=v.r;o.bv=designOf('stovlar',hero.tm.stovlar?'':(e.stovlar&&e.stovlar.n),v.b,v.r)}if(v=tm('mantel',e.mantel)){o.m=v.r;if(e.mantel&&e.mantel.imm)o.im=1}const s=activeSet();if(s)o.set=s;let gl=0;[['vapen',1],['hjalm',2],['axlar',4],['rustning',8],['handskar',16],['stovlar',32],['mantel',64]].forEach(([k,b])=>{if(e[k]&&e[k].r>=4)gl|=b});if(gl)o.gl=gl;return o}
function fixLook(l){const o={};if(!l||typeof l!=='object')return o;const r=v=>Math.max(0,Math.min(5,num(v)|0));if(SL.vapen.includes(l.w)){o.w=l.w;o.wr=r(l.wr);if(l.wv!=null)o.wv=Math.max(0,Math.min(19,num(l.wv)|0))}if(SL.hjalm.includes(l.h)){o.h=l.h;o.hr=r(l.hr);if(l.hv!=null)o.hv=Math.max(0,Math.min(19,num(l.hv)|0));if(l.hs==='l')o.hs='l'}if(SL.rustning.includes(l.a)){o.a=l.a;o.ar=r(l.ar);if(l.av!=null)o.av=Math.max(0,Math.min(19,num(l.av)|0))}if(l.b!=null){o.b=r(l.b);if(l.bv!=null)o.bv=Math.max(0,Math.min(19,num(l.bv)|0))}if(l.m!=null)o.m=r(l.m);if(l.im)o.im=1;
 if(FXN[l.wf])o.wf=l.wf;if(l.d2!=null){o.d2=Math.max(1,Math.min(6,num(l.d2)|0));if(l.d2v!=null)o.d2v=Math.max(0,Math.min(19,num(l.d2v)|0))}if(FXN[l.d2f])o.d2f=l.d2f;if(SL.axlar.includes(l.x)){o.x=l.x;o.xr=r(l.xr);if(l.xv!=null)o.xv=Math.max(0,Math.min(19,num(l.xv)|0))}if(SL.handskar.includes(l.hd)){o.hd=l.hd;o.hdr=r(l.hdr);if(l.hdv!=null)o.hdv=Math.max(0,Math.min(19,num(l.hdv)|0))}if(SETS[l.set])o.set=l.set;if(l.gl)o.gl=num(l.gl)&127;if(l.sk)o.sk=1;if(l.sw)o.sw=1;if(l.cc==='stun'||l.cc==='freeze')o.cc=l.cc;if(typeof l.rl==='number')o.rl=Math.max(0,Math.min(1,l.rl));if(l.ml)o.ml=Math.max(1,Math.min(10,num(l.ml)|0));if(WSK[l.ws])o.ws=l.ws;if(l.wt)o.wt=Math.max(1,Math.min(30,num(l.wt)|0));if(AU[l.au])o.au=l.au;if(TI[l.ti])o.ti=l.ti;if(MOUNTS[l.mo])o.mo=l.mo;if(PETS[l.pe])o.pe=l.pe;if(l.fo===1||l.fo===2)o.fo=l.fo;if(l.st)o.st=1;if(l.wg)o.wg=1;if(Array.isArray(l.ap))o.ap=fixAp(l.ap);if(typeof l.sc==='string'&&/^#[0-9a-fA-F]{6}$/.test(l.sc))o.sc=l.sc;
 if(EMO[l.em])o.em=l.em;if(Array.isArray(l.cp)&&(l.cp[0]==='imp'||l.cp[0]==='beast'||l.cp[0]==='varg'||l.cp[0]==='bjorn'))o.cp=[l.cp[0],Math.max(0,Math.min(MT.length-1,num(l.cp[1])|0))];return o}
const EMO={dans:'Dansa',vinka:'Vinka',sitt:'Sitta',skratta:'Skratta',buga:'Buga'};
function lkFull(){const now=performance.now();return Object.assign({},LK,{ap:hero.app,sc:hero.race&&RC[hero.race]?RC[hero.race].skin:undefined,sk:P.skid?1:undefined,rl:P.roll?Math.round(Math.min(1,P.roll.t/P.roll.m)*100)/100:undefined,ml:P.mounted&&hero.mtl?hero.mtl:undefined,ws:hero.ws&&hero.ws!=='demon'?hero.ws:undefined,wt:hero.wing&&!hero.wingHide?(hero.wingV&&hero.wingV<=hero.wing?hero.wingV:hero.wing):undefined,au:hero.aura||undefined,ti:hero.title||undefined,mo:P.mounted&&hero.mount?hero.mount:undefined,pe:hero.pet||undefined,fo:P.form||undefined,st:P.stealth?(performance.now()<(P.vanishUntil||0)?2:1):undefined,sw:(typeof swimDeep==='function'&&Z&&swimDeep(P.x,P.y))?1:undefined,cc:(P.db&&P.db.freeze)?'freeze':(P.db&&P.db.stun&&!P.db.stun.dr)?'stun':undefined,wg:P.wg>0||buffV('wings')?1:undefined,em:P.em&&(P.em.k==='sitt'||P.em.k==='sova'||now-P.em.t<4000)?P.em.k:undefined,cp:P.cp?[P.cp.k,P.cp.t]:undefined})}
let LKF={};
let LK={};


/* =================== state =================== */
let mobs=[],shots=[],fx=[],txt=[],loot=[],fullMsg=0,portalCd=0,chan=null,campT=0;
const msgEl=$('#msg');let msgT=0,msgCur=null;const msgQ=[];
/* Robin 2026-12-14: mittentexter köas i stället för att skriva över varandra.
   Prioritet 2 = viktigt (seger/nivå/arena/invasion), 0 = smått (fel/zonnamn) med
   kortare visning. Dubbletter slås ihop, kön max 4 (lägsta prioritet åker ut),
   viktigt avbryter smått som visats >0,7 s. */
const msgPrio=s=>/^(Seger|Du föll|Nivå \d|Uppdrag klart|Kapitel|Zonen är befriad|Arena 1 mot 1 mot|PvE-arena|📢|Upplåst|Ny berättelse|Jättedraken har landat|.*har vaknat!)/.test(s)?2:/^(Inte nog|Väskan är full|Inget mål|Du är i strid|Vänta på grindarna|Läkedrycker|Det gick inte|Kräver|Du lämnade|Arenan ·|Lägret ·)/.test(s)||/ · nivå \d+$/.test(s)?0:1;
function msgShow(){const n=msgQ.shift();if(!n){msgCur=null;msgEl.classList.remove('on');return}msgCur=n;n.t0=performance.now();msgEl.textContent=n.s;msgEl.classList.add('on');clearTimeout(msgT);msgT=setTimeout(msgShow,n.d)}
function msg(s){s=String(s);const p=msgPrio(s);
 if((msgCur&&msgCur.s===s)||msgQ.some(q=>q.s===s))return;
 const item={s,p,d:p===2?2800:p===0?1400:2200};
 if(!msgCur){msgQ.push(item);msgShow();return}
 if(p>msgCur.p&&performance.now()-msgCur.t0>700){const old=msgCur;msgQ.unshift(item);if(old.p>0)msgQ.splice(1,0,old);msgShow();return}
 let i=msgQ.findIndex(q=>q.p<p);if(i<0)i=msgQ.length;msgQ.splice(i,0,item);
 while(msgQ.length>4)msgQ.pop()}
window.__msgState=()=>({cur:msgCur?msgCur.s:null,q:msgQ.map(q=>q.s)});
/* Stridstext-banor (v208): alla pops steg rakt upp från samma punkt och lade sig
   ovanpå varandra och namnplattan. pop() klassar nu varje text efter sträng/färg
   och ger den egen bana: skadesiffror sprids i sidled och driver utåt, skada på
   hjälten går åt vänster, heal åt höger, ord-labels (Kombo!, Rullattack m.fl.)
   stiger långsamt och staplas i sidled (±85 px — uppåt finns bara namnplattan),
   max stighöjd (cap) så inget driver upp i namnplattan, och max 7 pops per
   ankare — äldsta tonas ut snabbare i stället för att staplas. Färger/storlekar
   är orörda; renderingen i 5-grafik.js läser samma fält. */
const popLane=(s,c)=>{
 if(/^-\d+ HP$/.test(s))return 'hurt';
 if(c==='#7dff9a')return 'heal';
 if(/^[+-]?\d+!?$/.test(s))return 'dmg';
 if(s[0]==='+')return 'loot';
 return 'label'};
let popSide=0;
const pop=(x,y,s,c,sm,who)=>{if(who==='other')return; /* Robin 2026-12-15: stridstext bara egen — andras skada/heal taggas 'other' vid källan och visas aldrig; egen dmg, skada på mig och heals på mig orörda */
 const lane=popLane(s,c);let ox=0,vx=0,vy=34,cap=46;
 if(lane==='dmg'){ox=(popSide++%2?1:-1)*(18+Math.random()*12);vx=ox*2;cap=30}
 else if(lane==='hurt'){ox=-30-Math.random()*10;vx=-16;vy=26;cap=40}
 else if(lane==='heal'){ox=30+Math.random()*10;vx=16;vy=26;cap=40}
 else if(lane==='label'){ox=(Math.random()-.5)*10;vy=16;cap=14;
  let n=0;for(const t of txt)if(t.lane==='label'&&Math.abs(t.x-x)<170&&Math.abs(t.y-y)<60)n++;
  if(n>0)ox=(n%2?1:-1)*85*Math.ceil(n/2)}
 else{ox=(Math.random()-.5)*24;vy=30;cap=40}
 x+=ox;
 let near=0,old=null;for(const t of txt)if(Math.abs(t.x-x)<70&&Math.abs(t.y-y)<70){near++;if(!old)old=t}
 /* Robin 2026-12-14: stramare stridstext-tak i raid/invasion (32/5 i stället för
    48/7). Immune/Absorberat/AVBRYT visas alltid — de tränger undan äldsta oviktiga. */
 const imp=/^(Immune|Absorberat|AVBRYT)/.test(s);
 const busy=!!Z&&(Z.z==='raid'||(typeof invOn==='function'&&invOn())||(typeof __occHere==='function'&&__occHere()));
 if(near>=(busy?5:7)&&old&&!imp)old.t=Math.min(old.t,.2);
 while(txt.length>=(busy?32:48)){const v=txt.find(t=>!/^(Immune|Absorberat|AVBRYT)/.test(t.s));if(!v)break;txt.splice(txt.indexOf(v),1)}
 /* Robin 14:42: texter som hamnar ovanpå varandra staplas uppåt i stället för att täcka varandra */
 for(let k=0;k<6;k++){let hit=false;for(const t of txt)if(t.t>.35&&Math.abs(t.x-x)<56&&Math.abs(t.y-y)<15){hit=true;break}if(!hit)break;y-=16}
 const o=poolGet('txt');o.x=x;o.y=y;o.y0=y;o.s=s;o.c=c;o.t=1;o.sm=sm||0;o.lane=lane;o.vx=vx;o.vy=vy;o.cap=cap;txt.push(o)};
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return d};
const dayPhase=()=>(Date.now()/1000/1200)%1;
const isNight=()=>{const p=dayPhase();return p>.62&&p<.97};
const cntAdd=(k,v=1)=>{hero.cnt[k]=(hero.cnt[k]||0)+v};
function mkMobFrom(t,lv,x,y,o){const _m=mkMobFrom0(t,lv,x,y,o);if(_m.el&&!_m.rare&&!_m.boss&&!_m.wb&&!(o&&o.split)){const ks=Object.keys(EAF);_m.af=ks[(Math.random()*ks.length)|0];if(_m.af==='skold')_m.sh=_m.mhp*.4;_m.tt=3+Math.random()*3}return _m}
function mkMobFrom0(t,lv,x,y,o){o=o||{};const b=MT[t];const dm=P.dm,mp=isDung(Z.z)&&dm&&dm.lvl?dm.lvl:0,aff=mp?dm.aff:'';const el=!!o.el,rare=o.rare,boss=o.boss,wb=o.wb;
 const k=1+.35*(lv-1),hm=wb?60:boss?14:rare?5:el?3:1,night=isNight()?1.2:1;
 const hp=b.hp*k*hm*(1+.12*mp)*(aff==='forst'?1.25:1);
 return{x,y,hx:x,hy:y,t,lv,el:el||!!rare||!!boss||!!wb,rare,boss,wb,r:b.r*(wb?2.6:rare||boss?1.5:el?1.25:1),mhp:hp,hp,dmg:b.dmg*(1+.25*(lv-1))*(el?1.5:1)*(rare?1.8:1)*(boss?2.2:1)*(wb?3:1)*night*(1+.08*mp),
  sp:b.sp*(el?1.1:1)*(aff==='rasande'?1.25:1)*(wb?.8:1),xp:b.xp*(1+.3*(lv-1))*(el?4:1)*(rare?8:1)*(boss?20:1)*(wb?40:1)*(night>1?1.25:1),acd:0,wa:Math.random()*6.28,wt:0,hit:0,ph:Math.random()*6,lunge:0,idle:0,dead:0,db:{},myDmg:0,cid:o.cid||'',aff,aggro:0,local:!!o.local,dmLv:mp,dmAf:aff}}
let _wbC=null;function worldBoss(){const h=Math.floor(Date.now()/36e5),min=(Date.now()/6e4)%60;if(min>25)return null;if(_wbC&&_wbC.h===h)return{z:_wbC.z,h,min,camp:_wbC.camp};const z=WILD[hash('wb'+h)%WILD.length];const zone=ZONES[z]||getZone(z);if(!zone.camps.length)return null;const cp=zone.camps[hash('wbc'+h)%zone.camps.length];_wbC={h,z,camp:{id:'wb:'+h,x:cp.x,y:cp.y,t:9,lv:ZLV[z][1]+2,rare:'Jättedraken',wb:1}};return{z,h,min,camp:_wbC.camp}}
const respawnMs=c=>c.startsWith('raid2:')?144e5:/:secb$/.test(c)?864e5:c.startsWith('wev:')?18e5:c.startsWith('sb:')?864e5:/:hol$/.test(c)?6e5:c.startsWith('nil:')?864e5:c.startsWith('wb:')?36e5:/:r\d|:boss/.test(c)?600000:/krampus|pumpkung/.test(c)?900000:60000;
function campTick(){if(!wild())return;const now=Date.now(),list=Z.camps.slice(),wb=worldBoss();if(wb&&wb.z===Z.z)list.push(wb.camp);for(const c of sbCamps())if(c.z===Z.z)list.push(c.camp);for(const c of v11Camps())list.push(c);
 const active=new Set();for(const m of mobs)if(m.cid)active.add(m.cid);
 for(const c of list){if(mobs.length>=32)break;const st=Z.cs[c.id];if(active.has(c.id)||(st&&st.dead&&now<st.dead))continue;if(Math.hypot(c.x-P.x,c.y-P.y)>900)continue;
  const lv=c.lv||lvAt(c.x,c.y);const m=mkMobFrom(c.t,lv,c.x+((hash(c.id+':sx')%25)-12),c.y+((hash(c.id+':sy')%25)-12),{cid:c.id,rare:c.rare,boss:c.boss,wb:c.wb,el:!c.rare&&!c.boss&&(hash(c.id+Math.floor(now/6e5))%14===0)});m.wa=(hash(c.id+':wa')%628)/100;m.wt=1.5+(hash(c.id+':wt')%200)/100; /* v677: samma spawn/vandring start hos alla */
  if(st&&st.hp!=null&&now-st.hpT<60000){if(st.hp<=0)continue;m.hp=Math.min(m.mhp,st.hp)}mobs.push(m)}
 for(const m of mobs)if(m.cid&&Math.hypot(m.x-P.x,m.y-P.y)>1400){const s=Z.cs[m.cid]=Z.cs[m.cid]||{};s.hp=m.hp;s.hpT=now;m.gone=1}
 mobs=mobs.filter(m=>!m.gone)}
let lastWbH=-1;
function wbNotice(){const wb=worldBoss();if(!wb||wb.h===lastWbH||!hero)return;const st=getZone(wb.z).cs[wb.camp.id];if(st&&st.dead)return;lastWbH=wb.h;msg('Jättedraken har landat i '+ZN[wb.z]+'!')}
/* Raid-instanser (Robin 2026-12-14): Ärkedemonens sal, Isdrottningens palats
   och Nidhöggs näste är egna sessioner med id, som dungeons. Id:t härleds ur
   party-id:t (delat av alla medlemmar) så hela partyt hamnar i samma instans
   oavsett vem som går in först; solo utan party får ett eget id per inträde.
   Presence bär ri, zonrummet blir rooms/z-<zon>_<id>, peers i annan instans
   får effektiv zon '<zon>#<id>' i onPeers och räknas då ingenstans som "här"
   (ritning, bossledare, heal, aggro). Boss/belöning/veckolås per instans via
   befintlig ledarval + lkTake. Ingen gruppskalning (Robins beslut 2026-12-10). */
const RAIDINST_Z=['raid','raid2','drake']; /* RAIDZ finns redan i 10-v11 */
const isRaidZ=z=>RAIDINST_Z.includes(z);
let raidInst=null; /* {z,id} medan man är i en raidinstans */
const raidInstId=z=>(typeof P!=='undefined'&&P.party&&P.party.id)
 ?z+'#'+hash('party:'+P.party.id).toString(36)
 :z+'#s'+hash('solo:'+(typeof myLab!=='undefined'?myLab:'me')+':'+Date.now()+':'+Math.random()).toString(36);
const riOk=ri=>!ri||!!((raidInst&&raidInst.id===ri)||(typeof bgInst!=='undefined'&&bgInst&&bgInst.id===ri)); /* händelse utan ri = äldre klient, släpps igenom; slagfältsmatch (slagfalt.js) räknas som raid-instans */
/* shared monster events */
const dmgBuf=new Map();
function shareDmg(m,d){if(!m.cid||!room)return;dmgBuf.set(m.cid,(dmgBuf.get(m.cid)||0)+d)}
function flushDmg(){if(!room||!dmgBuf.size||!Z)return;for(const [c,d] of dmgBuf)room.emit('mob',{z:Z.z,c,d:Math.round(d)}).catch(()=>{});dmgBuf.clear()}
const mobSeen=new Set();
function onMob(m){const d=m.data||{};if(m.sameTab||!Z||!hero||d.z!==Z.z||!riOk(d.ri))return;if(d._rs!=null){const k=m.peer+':'+d._rs;if(mobSeen.has(k))return;mobSeen.add(k);if(mobSeen.size>400){const a=[...mobSeen];mobSeen.clear();for(const x of a.slice(-200))mobSeen.add(x)}}const c=String(d.c||'').slice(0,40);if(!c)return;const mob=mobs.find(x=>x.cid===c);
 if(d.k){(Z.cs[c]=Z.cs[c]||{}).dead=Date.now()+respawnMs(c);const q=peers.get(m.peer);const pn=P.party&&q&&P.party.mem.some(x=>x.p===m.peer)&&Math.hypot(q.x-P.x,q.y-P.y)<1200;
  if(mob&&!mob.dead){mob.dead=1;fxAdd({k:'puff',x:mob.x,y:mob.y,c:MT[mob.t].col,t:.5,m:.5});if(mob.myDmg>0)reward(mob,1);else if(pn)gainXp(Math.round(mob.xp*.8))}
  else if(!mob&&pn)gainXp(Math.min(20000,num(d.x))*.8);return}
 const dd=Math.max(0,Math.min(1e6,num(d.d)));
 if(mob&&!mob.dead){mob.hp=Math.max(1,mob.hp-dd);mob.hit=.08}
 else{const s=Z.cs[c]=Z.cs[c]||{};s.hp=(s.hp!=null&&Date.now()-s.hpT<60000?s.hp:1e9)-dd;s.hpT=Date.now()}}

/* =================== raid: four bosses, difficulties =================== */
const RB=[{n:'Gravvaktaren',hp:.7,dmg:1,aoe:6,t:0},{n:'Frostdrottningen',hp:.85,dmg:1,aoe:5,deb:'freeze',t:2},{n:'Själaslukaren',hp:.95,dmg:1.1,aoe:7,adds:1,t:2},{n:'Ärkedemonen',hp:1.3,dmg:1.25,aoe:6,t:3}];
const DIFF=[{n:'Normal',hp:1,dmg:1,ilv:0},{n:'Heroisk',hp:2,dmg:1.5,ilv:10},{n:'Mytisk',hp:4,dmg:2.2,ilv:20}];
const BM={x:0,y:0,r:46,boss:1,raidb:1,hp:1,mhp:1,t:3,ph:0,hit:0,lunge:0,el:0,lv:30,dead:1,db:{},st:0};
const B={hp:0,mhp:0,x:0,y:0,tg:'',ao:[],k:0,dead:0,rt:0,aocd:4,aoid:0,init:0,st:0,df:0,pt:0};
let leaderNow=false,lastK=null,meleeCd=0,remoteB=null,addT=8;const aoeSeen=new Map();
function initBoss(n){const rb=RB[B.st],df=DIFF[B.df];B.mhp=Math.round(6000*3.6*rb.hp*df.hp);B.hp=B.mhp;B.x=Z.boss.x;B.y=Z.boss.y;B.dead=0;B.ao=[];B.aocd=4;B.init=1;if(B.st===0)B.pt=0}
function bossState(){return leaderNow?{h:B.hp,m:B.mhp,x:B.x,y:B.y,tg:B.tg,ao:B.ao,k:B.k,dd:B.dead,st:B.st,df:B.df,pt:B.pt}:remoteB}
function raidPlayers(){const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:typeof myRole==='function'?myRole():''}];for(const q of peers.values())if(q.z==='raid')a.push({id:q.id,x:q.x,y:q.y,dead:q.dead,ro:(q.lk&&q.lk.ro)||(q.bot&&q.role)||'dmg'});if(typeof BOTS!=='undefined'&&Z&&Z.z==='raid')for(const b of BOTS)if(!a.some(x=>x.id===b.id))a.push({id:b.id,x:b.x,y:b.y,dead:!!b.dead,ro:b.role==='heal'?'heal':b.role});return a}
function raidUpdate(dt,now){
 const ps=raidPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0];const lead=lid===myLab;
 if(lead&&!leaderNow){leaderNow=true;if(remoteB&&remoteB.m){Object.assign(B,{hp:remoteB.h,mhp:remoteB.m,x:remoteB.x,y:remoteB.y,k:remoteB.k,dead:remoteB.dd,st:remoteB.st||0,df:remoteB.df||0,pt:remoteB.pt||0,rt:15,ao:[],init:1})}else if(!B.init)initBoss(ps.length)}
 if(!lead){leaderNow=false;const q=[...peers.values()].find(q=>q.id===lid);remoteB=q&&q.b?q.b:remoteB}
 if(leaderNow){const rb=RB[B.st];
  if(B.dead){B.rt-=dt;if(B.rt<=0){B.st=B.st<3?B.st+1:0;initBoss(ps.length)}}
  else{let best=null,bd=900;for(const p of ps){if(p.dead)continue;const d=Math.hypot(p.x-B.x,p.y-B.y);if(d<bd){bd=d;best=p}}{const tk=ps.find(p=>!p.dead&&p.ro==='tank'&&Math.hypot(p.x-B.x,p.y-B.y)<900);if(tk){best=tk;bd=Math.hypot(tk.x-B.x,tk.y-B.y)}}B.tg=best?best.id:'';
   if(B.hp<B.mhp&&!B.pt)B.pt=Date.now();
   const enr=B.hp<B.mhp*.3,ph2=B.st===3&&B.hp<B.mhp*.6;if(best&&bd>85){const sp=(enr?100:70)*dt;const nx=B.x+(best.x-B.x)/bd*sp,ny=B.y+(best.y-B.y)/bd*sp;if(!blocked(nx,ny,30)){B.x=nx;B.y=ny}}
   B.aocd-=dt;if(B.aocd<=0){B.aocd=enr?3.5:ph2?4.5:rb.aoe;for(const p of ps.slice(0,6))if(!p.dead){B.ao.push({i:++B.aoid+'-'+(myLab||'me').slice(0,4),x:Math.round(p.x),y:Math.round(p.y),t:1.6});if(enr&&B.st===3)B.ao.push({i:++B.aoid+'-'+(myLab||'me').slice(0,4),x:Math.round(p.x+(Math.random()-.5)*200),y:Math.round(p.y+(Math.random()-.5)*200),t:1.9})}}
   for(const a of B.ao)a.t=Math.round((a.t-dt)*100)/100;B.ao=B.ao.filter(a=>a.t>-.3);
   if(B.hp<=0){B.hp=0;B.dead=1;B.k=Date.now();B.rt=B.st<3?15:60;B.ao=[]}}}
 const s=bossState();if(!s||!s.m){BM.dead=1;return}
 const rb=RB[s.st||0]||RB[0],dmul=(DIFF[s.df||0]||DIFF[0]).dmg*rb.dmg;
 BM.dead=s.dd?1:0;BM.mhp=s.m;BM.hp=s.h;BM.st=s.st||0;BM.t=rb.t;
 if(leaderNow){BM.x=B.x;BM.y=B.y}else{BM.x+=(s.x-BM.x)*Math.min(1,dt*8);BM.y+=(s.y-BM.y)*Math.min(1,dt*8);if(Math.hypot(s.x-BM.x,s.y-BM.y)>300){BM.x=s.x;BM.y=s.y}}
 BM.hit-=dt;BM.lunge-=dt;
 if(lastK===null)lastK=s.k||0;
 if(s.dd&&s.k&&s.k!==lastK){lastK=s.k;raidReward(s)}
 if(!s.dd&&P.dead<=0){meleeCd-=dt;const enr=s.h<s.m*.3;
  if(s.tg===myLab&&Math.hypot(BM.x-P.x,BM.y-P.y)<105&&losClear(BM.x,BM.y,P.x,P.y)&&meleeCd<=0){meleeCd=1.6;BM.lunge=.25;fxAdd({k:'arc',x:BM.x,y:BM.y,a:Math.atan2(P.y-BM.y,P.x-BM.x),r:110,t:.25,m:.25,boss:1});hurtP(70*dmul*(enr?1.4:1))}
  for(const a of (s.ao||[])){if(!aoeSeen.has(a.i))aoeSeen.set(a.i,{x:a.x,y:a.y,at:now+Math.max(0,a.t)*1000,done:0,deb:rb.deb,dm:dmul})}
  if(rb.adds){addT-=dt;if(addT<=0){addT=12;for(let i=0;i<2;i++){const a=Math.random()*6.28;const m=mkMobFrom(2,30,P.x+Math.cos(a)*220,P.y+Math.sin(a)*220,{local:1});m.mhp*=(DIFF[s.df||0]||DIFF[0]).hp;m.hp=m.mhp;mobs.push(m)}msg('Skuggor dyker upp!')}}}
 for(const [i,a] of aoeSeen){if(!a.done&&now>=a.at){a.done=1;fxAdd({k:'boom',x:a.x,y:a.y,r:80,t:.45,m:.45,c:a.deb?'frost':''});if(P.dead<=0&&Z.z==='raid'&&Math.hypot(P.x-a.x,P.y-a.y)<78&&losClear(a.x,a.y,P.x,P.y)){hurtP(85*a.dm);if(a.deb)applyPDeb(a.deb)}}if(now-a.at>3000)aoeSeen.delete(i)}}
function hitBoss(d){if(BM.dead)return;BM.hit=.12;if(leaderNow){B.hp-=d}else if(room){room.emit('rdmg',{d:Math.round(d)}).catch(()=>{});BM.hp-=d}}
function raidReward(s){const st=s.st||0,df=s.df||0,ilv=Math.max(26,hero.lvl)+DIFF[df].ilv;cntAdd('rboss');const rb=RB[st];msg(rb.n+' har fallit!');bossFx(BM.x,BM.y,true);const orbs=(st===3?2:1)+df;gainMat('orb',orbs);bpXp(40);pop(P.x,P.y-90,'+'+orbs+' legendarisk orb','#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});setTimeout(()=>msg('+'+orbs+' legendarisk'+(orbs>1?'a orber':' orb')+' · smid i smedjan'),1400);
 const drops=[mkItem(ilv,.35+df*.1,hero.cls,undefined,true),raidSetDrop('r',ilv)];if(Math.random()<[.1,.2,.35][df])drops.push(raidSetDrop('l',ilv));
 if(st===3){hero.raids++;cntAdd('raids');if(df===1)cntAdd('raidH');if(df===2)cntAdd('raidM');hero.gold+=250*(1+df);pop(P.x,P.y-60,'+'+250*(1+df)+' guld','#f2d04a');
  if(s.pt){const t=s.k-s.pt;if(t>0&&(!hero.cnt.rt||t<hero.cnt.rt))hero.cnt.rt=t}
  drops.push(raidSetDrop('r',ilv));if(Math.random()<.3)drops.push(mkPet(['drake','spokkatt','kraka'][Math.random()*3|0]));if(Math.random()<.25+df*.1){drops.push(mkImmortal());setTimeout(()=>msg('Odödlighetens mantel föll!'),2700)}storyProg('raid')}
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:BM.x+Math.cos(a)*50,y:BM.y+40+Math.sin(a)*30,k:'sak',it})}save()}


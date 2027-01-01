/* Mörkervalv · patchnotes.js — uppdateringar: veckans patch (UPD_PATCHES)
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* =================== Uppdateringar: veckans patch (Robin 2026-12-12) ===================
   Kuraterad sammanfattning av senaste veckans versioner som EN patch.
   Uppdatera varje vecka: lägg ett nytt objekt överst i UPD_PATCHES
   (id = högsta versionen i patchen, cats = kategorier med spelarvänliga punkter,
    vers = [version, datum, en rad] nyast först). NYTT-badge visas tills
   spelaren öppnat fliken (localStorage mv_upd_seen). */
(function(){try{
const UPD_PATCHES=[{
 id:711,from:701,to:711,dates:'24–25 december 2026',title:'THE VALV LEGACY — 151 valvmonster',
 intro:'Valvmonster har vuxit till ett eget spel i spelet: 151 arter med element, sällsynthet och lexikon, team 3 + reserv 3, kommandon, sigillfångst, dueller och rankning — och nu endgame med mytiska prövningar, världshändelser och samlingsprestationer. Allt utan server och utan kostnad; handel/auktionshus väntar på ett serverbeslut.',
 cats:[
  ['🔮 Valvmonster & Valvlexikon',[
   '151 egna arter i 12 element (Eld, Vatten, Natur, Jord, Blixt, Frost, Vind, Helig, Skugga, Demon, Ande, Kosmisk) och 6 sällsyntheter, ritade i 18 vinklar. Varje vildzon har sin artpool; vattenarter håller sig vid vatten, Natur vid gräs, Eld aldrig vid vatten.',
   'Fånga med Valvsigill (starka sigill +18 % chans). Försvaga först — du själv gör 90 % mindre skada mot vilda valvmonster, så låt ditt monster slåss: i öppen värld slåss valvmonster bara mot valvmonster.',
   'Team 3 + reserv 3, kommandon Attackera/Försvara/Följ/Stanna/Återvänd/Special/Byt (handkontroll: D-pad ◀/▶). I arena, slagfält, dungeon och raid slåss monstret hybrid vid din sida.',
   '✦ Astral variant: 1 av 4096 möten får annan färg och gnistor — bara utseende, ingen styrkefördel.']],
  ['⚔️ Duell & rankning',[
   'Valvduell: ditt team 3 mot bottens team 3, bara monster slåss. Hybridarena: du + ditt monster mot arenabot + dess monster i Kolosseum.',
   'Stats normaliseras och nivån matchas, elementfördel ger ×1,3 — sällsynthet auto-vinner inte. Rankning Brons → Valvlegend sparas på hjälten (lokal, ej serververifierad, kosmetisk).']],
  ['🏆 Endgame (nytt)',[
   'Mytiska Sylvaruun, Noxarion, Aetherion och Chronovyr fås bara via var sin prövning: lexikonframsteg + rätt element i teamet + besegra en väktare i rätt zon med ditt monster. Sedan är fångsten garanterad. Aldrig slump.',
   'Världshändelser varannan timme (klockan halv, 30 min, samma schema för alla): 🌌 Astral storm (astralchans 1/64), 🌕 Blodmåne (Skugga/Demon flockas), 🌿 Andevandring (dubbel vänskap). Schema i 🔮 → 🏆 Endgame, förvarning i chatten.',
   'Avancerade evolutioner utöver nivå: 💛 vänskap, 💎 elementsten (bossdrop: raidboss 60 %, dungeonboss 35 %) och 🌙 plats/tid på natten. Bossar kan också lämna en fångstbar avkomma 🐣.',
   'Samlingsprestationer vid 25/50/75/100/125/151 arter med guld, sigill, stenar och titlar — komplett lexikon ger 🌟 Valvets fullbordare.']],
 ],
 vers:[
  [711,'25 dec','Världshändelser: astral storm, blodmåne, andevandring + schema i Endgame-fliken'],
  [710,'25 dec','Endgame: mytiska prövningar, bossdrop/avkomma, vänskap/sten/plats-evolution, prestationer'],
  [709,'25 dec','Valvduell, hybridarena, matchmaking mot bottar, rankning Brons–Valvlegend'],
  [708,'25 dec','Alla 151 arter kompletta, zonpooler, astral 1/4096'],
  [707,'25 dec','20 prototyparter, kommandon, hybridstrid, starka sigill'],
  [706,'25 dec','Register med 151 arter, Valvlexikon, team 3 + reserv 3'],
  [705,'25 dec','Spelaren gör 90 % mindre skada mot valvmonster'],
  [704,'25 dec','Valv mot valv i öppen värld, habitat vid vatten/gräs'],
  [703,'25 dec','🔮-knapp i HUD'],
  [702,'25 dec','Aktivt valvmonster slåss, levlar, evolverar, syns för andra'],
  [701,'24 dec','151 valvmonster i 18 vinklar: fånga, lag, dex'],
 ]},{
 id:684,from:562,to:684,dates:'13–23 december 2026',title:'Nilriket, julfestivalen & den stora putsningen',
 intro:'Tio dagar, över hundra versioner: en helt ny jättezon i nordväst med pyramider, sfinx och farao, ett arena-event två gånger om dagen, julfestival med shaman-tomte och magiska flugsvampar — plus unika ikoner på nästan allt, 20 designer per utrustningsplats, lägre ping och en mobil som inte längre blir varm. Här är allt, version för version längst ner.',
 cats:[
  ['🏜️ Nilriket — ny zon',[
   'Nilriket: ny zon nivå 55–60 i nordväst, fyra gånger så stor som en vanlig zon och två gånger två rutor på världskartan (kartan är nu 5×4). Sju pyramider med guldtoppar, Sfinxen, Faraons tron och bossen Farao Amun-Ra (nivå 62).',
   'Vita ormar med armar och faraohatt, sfinxvakter och faraopräster — alla i 18 vinklar. Översteprästen Kha ger tre uppdrag, zonen har egen musik.',
   'Nilen rinner genom hela zonen norr till söder med fiskeplatser. Båtarna går in i floden till en enda hållplats vid arenans sydport — och båtarnas rutt är lagad, de hoppar inte längre över delar av vägen.',
   'Stor öppen PvP-arena mitt i zonen med mur, fyra portar och obelisker. Murarna runt zonerna är borta — kanterna är öppen mark och strand.',
   'Arena-event klockan 12:00 och 21:00: en skattkista spawnar i PvP-cirkeln och tar 10 sekunder att öppna — tar du skada avbryts öppningen. Bara en spelare kan plundra den. Samtidigt vaknar jättebossen Solväktaren Ra, tre gånger större än en vanlig boss. När han dör öppnas en zombieportal och 12 zombies väller ut.']],
  ['🎄 Julfestivalen',[
   'Den 24 december prick 00:01 förvandlas Nilrikets arena till julfestival (till 27 december 00:00): jättestor julgran i mitten med blinkande ljus, shaman-tomte med flugsvampshatt som berättar den gamla historien, åtta renar med glödande röd näsa framför släden, polkagrisar, brasor och snöfall.',
   '12 julklappar under granen kan öppnas en gång om dagen: guld, chans på orb och föremål.',
   'Ät en röd flugsvamp i ringen runt granen så får du en slumpad effekt i en timme: jätteform, miniform, djurform (björn eller katt), tomteform som läker, snögubbeform som tål mer, regnbågsmagi, studsform — eller svävande i 60 sekunder, då du kan flyga över väggar och murar. Tomte, snögubbe och djur syns i 18 vinklar för alla spelare.']],
  ['⚔️ Buildknappar & synk',[
   'PvE/PvP-buildknappar i väskan och spellboken: ett tryck ställer om allting till klassens meta-build — specialisering, förmågor på knapparna, talanger, statpoäng, förmågeträd och mästarträd. Tank och healer behåller sin roll. Gratis, men inte mitt i strid.',
   'Alla ser samma sak: monster spawnar på samma plats för alla, en spelare styr varje monster och delar position och liv — ingen slåss längre mot tomma luften. Eventmonster syns för alla, och PvP-träffar på orimligt avstånd räknas inte.',
   'Lägre ping i öppna världen: direktlänk (WebRTC) till närmaste spelarna i samma zon, avståndsstyrd uppdatering — nära spelare rör sig mjukare. Firebase är reserv som förut.',
   'Rogue-osynlighet enligt WoW-modellen: 5 sekunders nedkylning, första slaget dubbelt, upptäcks inom 2 meter — och arenabottarna ser dig inte. Vanish fungerar mitt i strid.',
   'Valvets prövning: plattformszon via portal i Kronstad med 10 historiebanor, party-multiplayer i samma instans och topplista. Marshmallow Duel: 1v1/2v2/3v3 på plattformar, mot bottar direkt eller kö mot spelare.']],
  ['🎨 Ikoner & designer',[
   'Unika ikoner på nästan allting: varje föremål har egen form, färg och detaljer efter bas, rarity och namn — i väskan, banken, hos handlaren, på marken och i samlingsalbumet. Material, mat, runor, riddjur och husdjur har också egna ikoner. Inga emoji längre.',
   '20 designer var för hjälm, axlar, sköld och rustning — Horn, Vingar, Krona, Plym, Visir, Spik, Halvmåne, Sol, Drakfjäll, Ben, Kristall, Fjäder, Kedja, Runor, Öga, Flamma, Is, Orm, Stjärna och Klassisk. Samma design på ikonen och buren på figuren i alla 18 vinklar, och andra spelare ser samma.',
   'Monster, bossar, husdjur och hunterdjur i 18 vinklar. Nidhögg är omgjord till röd drake. Långt hår faller rätt över mantel och sköld.',
   'Nytt mörkt fantasy-UI: sidomenyer, större knappar, användarvänligare menyer inuti — och karaktär/väska-upplägget är omgjort så buren utrustning syns med ikon och platsnamn.',
   'Kartorna är mindre fyrkantiga: blått vatten med vågor runt om, ojämn kustlinje och sandkant på både zonkartan och världskartan.']],
  ['📱 Prestanda & värme',[
   'Mobilen blir inte lika varm: termisk regulator sänker upplösning och effekter stegvis innan telefonen blir varm, golv och dekor cachas, figurer och monster cachas som sprites, menyer vilar på 20 fps.',
   'Grafiklägen Sval / Balanserad / Max i inställningarna, plus prestandamätare som visar logik, ritning, värmenivå och ping.',
   'Gammal laptop: spelet startar i lagom kvalitet på PC, skuggglöd stängs av på lägre nivåer, golvet förritas och 30 fps slår till automatiskt när bildrutan är tung.',
   'Mindre data: smalare nätverkspaket, auktionshuset lyssnar bara när det behövs, surfplattan takas i upplösning och bildhastighet.']],
  ['🏰 Lindbyn & världen',[
   'Lindbyns questkedja genomgången: vargspår på marken, fällor som syns och ska kontrolleras, försvunnen leverans och skadad främling som faktiskt syns, questpil vid hjälten.',
   'Vagn mellan Lindbyn och Kronstad i stället för portaler. Gäddor i Lindbyns vatten.',
   'Isblock för magiker (immun 4 sekunder, rensar debuffs), Arkan explosion omarbetad, andedräkt i frostzonen, Eldklot lämnar brinnande mark.',
   'Spellanimationer syns för andra spelare, dash och block likaså. Party-frames i kompakt stil uppe till vänster, stridssiffror visar bara dina egna.']],
  ['🐛 Buggfixar',[
   'Buren utrustning syntes inte i väskan på mobil — fixat. Interact-knappen kom inte upp vid flugsvamparna i arenan — fixat, även för julklappar och Nilrikets kista.',
   'Space hoppar i hinderbanan i stället för att öppna spelarpanelen. Hinderbanan har flytande joystick, större hoppknapp och ljudeffekter.',
   'Raidbossar tog ingen skada av basattacker, parering och husdjur — allt fixat. Bot-tankens aggro höjd så healern får vara i fred.',
   'Offline-spöken och dubbla sessioner städade, monster fastnar inte längre mot väggar, bottarna skakar inte fram och tillbaka.',
   'Menyer som visade tomt innehåll eller klippt sidomeny är fixade — alla paneler granskade i stående, liggande och på PC.']],
 ],
 vers:[
  [684,'23 dec','Uppdateringstexten påfylld: patchen v562–v684'],
  [683,'23 dec','Karaktär/väska: buren utrustning syns, ikoner klipps inte'],
  [682,'23 dec','Tomte/snögubbe/djur 18 vinklar, sväv flyger över väggar, effekter 1 timme'],
  [681,'23 dec','Interact-knappen syns för svamp/julklapp/kista i arenan'],
  [680,'23 dec','Klickbara flugsvampar: jätte/mini/djur/tomte/snögubbe m.m.'],
  [679,'23 dec','Julfestival i Nilrikets arena 24 dec 00:01'],
  [678,'23 dec','PvP/PvE-buildknappar ställer om hela builden'],
  [677,'23 dec','Synk: alla ser samma monster, menyer och karta fixade'],
  [676,'23 dec','20 designer axlar/sköld/rustning + användarvänliga menyer'],
  [675,'23 dec','Arena-cirkeln lika stor som arenamuren'],
  [674,'23 dec','20 hjälmdesigner, ikon och buren'],
  [673,'23 dec','Unika item-ikoner på nästan allting'],
  [672,'23 dec','Solväktaren Ra 3× större + zombieportal'],
  [671,'23 dec','Nilriket-event 12:00/21:00: kista + jätteboss'],
  [670,'23 dec','Egypten byter namn till Nilriket'],
  [669,'23 dec','WebRTC i öppna världen + lägre ping'],
  [668,'23 dec','Hero-cache: gång, effekter och minnestak fixade'],
  [667,'22 dec','Admin kan summona 25 låtsasspelare (/fake25)'],
  [666,'22 dec','Ljudbudget, snabbare start, smartare nätverk'],
  [665,'22 dec','Sprite-cache för figurer, väggcache, billigare canvas'],
  [664,'22 dec','Prestandamätare, Sval/Balanserad/Max, tillgänglighet'],
  [663,'22 dec','Nätverkssparläge, platt CSS, textcache'],
  [662,'22 dec','Monster-/dekor-cache, billigare vatten'],
  [661,'22 dec','Termisk regulator, sammanslagna skärmpass, menyvila'],
  [660,'22 dec','Nilen förbunden, båt-pathing fixad, stor arena'],
  [659,'22 dec','Båtstopp i Egypten, murarna runt zonerna bort'],
  [658,'22 dec','Egypten: ny zon 420×420 i nordväst'],
  [657,'22 dec','Prestanda för gammal laptop steg 1–5'],
  [656,'16 dec','Vagnen i Kronstad flyttad från statyn'],
  [655,'16 dec','Vagn Lindbyn ↔ Kronstad i stället för portaler'],
  [654,'16 dec','Inloggning i Lindbyn hamnade i Kronstad — fixat'],
  [653,'16 dec','Vargkungen Gråtand saknades — fixat'],
  [652,'16 dec','Gäddor i Lindbyn, slag i luften ger inte strid'],
  [651,'16 dec','Den skadade främlingen syns i skogen'],
  [650,'16 dec','Den försvunna leveransen syns på marken'],
  [649,'16 dec','Vargspår + interaktionsknapp vid fällor'],
  [648,'16 dec','Batterisparläge mot varm mobil'],
  [647,'16 dec','Björns fällor syns och kontrolleras'],
  [646,'16 dec','Questpil vid hjälten i Lindbyn'],
  [645,'16 dec','Lättare att acceptera quester'],
  [644,'16 dec','Lindbyns questkedja + spellbokens kategorier'],
  [643,'16 dec','Nytt UI steg 3: karta, spellbok, karaktär, arena'],
  [642,'16 dec','Nytt UI steg 2: väskan'],
  [641,'16 dec','Nytt UI: mörk fantasy steg 1'],
  [640,'16 dec','Rensning'],
  [639,'15 dec','Bot-tank threat 6× även mot Nidhögg'],
  [638,'15 dec','Bot-tankens aggro höjd'],
  [637,'15 dec','Långhår över mantel/sköld i alla vinklar'],
  [636,'15 dec','Marshmallow-arenan som originalet'],
  [635,'15 dec','Offline-spöken, Marshmallow-RTC, helskärm efter duell'],
  [634,'15 dec','Marshmallow Duel i helskärm'],
  [633,'15 dec','Marshmallow Duel: portal, kö, 1v1/2v2/3v3'],
  [632,'15 dec','Space öppnar inte spelarpanelen i hinderbanan'],
  [631,'15 dec','Space/W hoppar i hinderbanan'],
  [630,'15 dec','Handkontroll robust i hinderbanan'],
  [629,'15 dec','Runringen bort, dash/block syns för andra'],
  [628,'15 dec','Hinderbana: flytande joystick + ljud'],
  [627,'15 dec','Hinderbana: touch-joystick + större hoppknapp'],
  [626,'15 dec','Offline-randen borttagen helt'],
  [625,'15 dec','Offline-silhuetten var prestandatjuven'],
  [624,'15 dec','Surfplatta: 60 fps-tak'],
  [623,'15 dec','Surfplatta: upplösningstak i Auto'],
  [622,'15 dec','Dataminskning: utseende bara vid ändring'],
  [621,'15 dec','Dataminskning: auktionshus-lyssnare vid behov'],
  [620,'15 dec','Dataminskning: smalare beacon'],
  [619,'15 dec','Hunterdjur i 18 vinklar'],
  [618,'15 dec','Husdjur attackerar raidbossar'],
  [617,'15 dec','Parering träffar raidbossar'],
  [616,'15 dec','Basattacker skadar raidbossar igen'],
  [615,'15 dec','WebRTC i demoninvasionens cirkel'],
  [614,'15 dec','Demoner i 18 vinklar'],
  [613,'15 dec','Raidbossar i 18 vinklar'],
  [612,'15 dec','Urskogens djur i 18 vinklar'],
  [611,'15 dec','Nya figuren på party/ghost och arenabottar'],
  [610,'15 dec','Monster familj 1 i 18 vinklar'],
  [609,'15 dec','Horn och svans i 18 vinklar'],
  [608,'15 dec','Checkpoints aldrig på rörlig mark'],
  [607,'15 dec','Monster pathfinding runt väggar'],
  [606,'15 dec','Bottarna skakar inte längre'],
  [605,'15 dec','Mindre avatar + smalare target frame'],
  [604,'15 dec','Uppdateringsloopen utredd, cache-bust-regel'],
  [603,'15 dec','Ingen slowmotion vid krit/explosion'],
  [602,'15 dec','Party-frames kompakt stil'],
  [601,'15 dec','Stridstext bara egen'],
  [600,'15 dec','Bottar i formation i stället för klump'],
  [599,'15 dec','Party-frames uppe till vänster'],
  [598,'15 dec','Världskartan syntes ibland inte — fixat'],
  [597,'15 dec','Topplista: Prövning som fjärde flik'],
  [596,'14 dec','Valvets prövning: 10 historiebanor'],
  [595,'14 dec','Valvets prövning: party-multiplayer'],
  [594,'14 dec','Valvets prövning: plattformszon via portal'],
  [593,'14 dec','Skademätaren lättare att hitta på mobil'],
  [592,'14 dec','Rogue 25 % mindre threat'],
  [591,'14 dec','Nidhögg omgjord till röd drake'],
  [590,'14 dec','Osynlighet i arenan från start fixad'],
  [589,'14 dec','Osynlighet enligt WoW-modellen'],
  [588,'14 dec','Osynliga ses på 2 m, bottar blinda, HP-platta'],
  [587,'14 dec','Bossar med fighting-animationer'],
  [586,'14 dec','Raid-instanser per party'],
  [585,'14 dec','RTC-ms på pingens plats'],
  [584,'14 dec','WebRTC i dungeon/grupp'],
  [583,'14 dec','Rogue-osynlighet och Vanish'],
  [582,'14 dec','GM/admin synligt för admin i live-vyn'],
  [581,'14 dec','Städade skärmtexter'],
  [580,'14 dec','Rogue med två dolkar'],
  [579,'14 dec','Interact-knappen dold i arena/combat'],
  [578,'14 dec','Mobilpose med telefonen'],
  [577,'14 dec','HUD-porträtt med nya spriten'],
  [576,'14 dec','Arena PvP och Kolosseum fixade'],
  [575,'14 dec','Eldklot lämnar brinnande mark'],
  [574,'14 dec','Spellanimationer syns för andra del 2'],
  [573,'14 dec','Spellanimationer syns för andra del 1'],
  [572,'14 dec','Städsteg: död kod bort'],
  [571,'14 dec','GM-panel'],
  [570,'14 dec','Mjukare kamera'],
  [569,'14 dec','Adaptiva partikeleffekter'],
  [568,'14 dec','Spatial hashing'],
  [567,'14 dec','Prestanda: mätning + object pooling'],
  [566,'14 dec','Arkan explosion omarbetad'],
  [565,'14 dec','Andedräkt i kyla + Isblock'],
  [564,'14 dec','Spawn på gångbar mark'],
  [563,'14 dec','Ockupationscirkel på kartorna'],
  [562,'14 dec','Ockupationsfix: ljud/blixt-loop borta'],
 ]},
{
 id:561,from:456,to:561,dates:'12–13 december 2026',title:'Demoninvasionen & den stora putsningen',
 intro:'Två intensiva dygn: demonerna invaderar världen, Paragon blev Mästarträd, båtarna fick bryggor och sällskap, chatten flyttade in i stående läge — och figuren, vapnen, frisyrerna och riddjuren har granskats vinkel för vinkel. Här är allt, version för version längst ner.',
 cats:[
  ['👹 Demoninvasion',[
   'Demoninvasion: varje heltimme öppnas en portal i en slumpmässig vildzon (aldrig Kronstad eller Lindbyn) i 30 minuter. Sex nya demoner med lila markrök — Avgrundshund, Valvets bödel, Själsslukare, Avgrundsspindel, Portalväktare och bossen Mal\'Zareth.',
   'Fäll 25 demoner tillsammans, oavsett grupp, så vaknar Mal\'Zareth med kedjor, rädsla, summons och enrage. Efteråt: stäng portalen själv med en 3 sekunders kanalisering.',
   'Alla aktiva spelare i den röda cirkeln får framsteg vid varje gemensam kill — max +1 per invasion, AFK räknas inte. Vid 25/25 väntar titeln Valvets beskyddare och demonhund-riddjuret.',
   'Misslyckas ni ockuperas zonen av demoner: lila himmel, svarta kristaller, korrumperade monster, +50 % XP. Befria zonen för dubbla belöningar och prestationen Befriaren.',
   'Invasionen syns nu på världskartan med pulserande röd zon, 👹 och nedräkning — och arean är nästan dubbelt så stor, demonerna sprids ut i stället för att stå på varandra.',
   'Nedräkning på både zonkartan och världskartan, och Mal\'Zareth står kvar med samma liv om du dör under invasionen.',
   'Invasionen är nerbalanserad efter speltest (Mal\'Zareth hade staplad skalning) och buggarna med dubbla bossar, tät dimma och fast bossliv är fixade.']],
  ['✨ Nytt',[
   'Mästarträdet ersätter Paragon: 1 poäng per nivå, nivå 60 = 60 poäng, samma grenar. Gamla poäng över taket återställs att fördela om, intjänade talangpoäng behålls.',
   'Gripen har fått nytt utseende: örn fram med krokig näbb och fjäderkrage, lejon bak, lagerdelade vingar med mörka spetsar, örnklor och röd sadelfilt med guldtrim.',
   'Demonhunden är ombyggd till en riktig demonvarg med galoppkänsla — svävfas, kroppsvåg och lila rök under tassarna. Ridormen och obsidianskorpionen är nya riddjursutseenden.',
   'Glödande runcirkel under dig och andra spelare, i klassens färg med roterande runor (försvinner när du simmar i djupt vatten).',
   'WebRTC-prototyp i arena 1v1 och duell: direktlänk mellan spelarna för lägre fördröjning, med Firebase som reserv. Ms-siffran i minimapen visar RTC-rundturen när direktlänken är öppen, annars Firebase-pingen — samma plats hela tiden.']],
  ['⚔️ Strid, sköldar & riddjur',[
   'Helig sköld skyddar dig och gruppmedlemmar nära dig i 6 sekunder. Gudomlig sköld ger full immunitet i 4 sekunder och rensar nu allt — DoTs, stuns och debuffs — och går att kasta även när du är stunnad.',
   'Sköldtexten säger alltid "Absorberat X" när skölden tar smällen, aldrig Immune. Riktig immunitet visar fortfarande Immune.',
   'Sikten för alla nio klasser: målmarkering och kast delar fiendeval, med markering för Hån, läkningar, kedjor och landningsplatser.',
   'Riddjur: du kan inte sitta upp i strid, och en träff som ryttare kan göra dig dazed — avramling och 50 % slow i 3 sekunder. Flygande riddjur kan inte dazas.',
   'Bossloot uppstramat: Legendary är sällsyntare, ryktesgear är Epic och legendariskt smide är borttaget.']],
  ['🎨 Figur, vapen & frisyrer',[
   'Gånganimationen uppstyrd i alla riktningar: armarna svingar, axlarna rullar, fötterna håller sig under kroppen med tån i färdriktningen — även rakt upp och rakt ned.',
   'Alla sju vapen (svärd, yxa, klubba, dolk, glaiv, båge, stav) har samma korrekta lagerordning som svärdet: bakom kroppen bakifrån, aldrig genom ansikte, mantel eller sköld — i gång och i primary attack.',
   'Alla fem frisyrer granskade: långt hår draperas över mantel och sköld bakifrån i ett sammanhängande fall, hästsvansen mindre styv, hjälmband per frisyr, botarnas mohikan och hästsvans syns ordentligt.',
   'Helhetsgranskning av figuren i 18 vinklar: ben och fötter syns under rustningskjolen, huva och stav fixade, bågen större, simning med kroppen vid ytan, sittande med korsade ben, NPC:er i samma proportioner som spelaren.',
   'Offline-spelare får röd/grå varningsstreck-silhuett som hugger figuren, med "· offline" efter namnet. Din egen gamla session dyker inte längre upp som en spökkopia bredvid dig.',
   'Transmog hos barberaren: bara unika utseenden ur hela samlingen, bläddra med pilar, spara allt på en gång — och nu även sköld som egen transmog-plats. Barberaren har samma stuk och ingen scroll.']],
  ['💬 Chatt i stående läge',[
   'Portrait-chatten är ombyggd: online-lista med gröna prickar, tryck på ett namn för att viska direkt, kanalflikar Alla/Klan/Grupp/Viska med oläst-prickar och tidsstämplar.',
   'Viska-fliken är nu trådar per person med senaste meddelandet, oläst-prick och snabbväxling mellan samtal.',
   'Reaktioner 👍❤️😂 på meddelanden och svarscitat i stående läge. Viskning ger ljud och vibration, och Tillbaka till spelet försöker helskärm och liggande läge.']],
  ['⛵ Båtar, kartor & minimap',[
   'Hamnbryggor vid alla båtstopp: plankor på pålar, lyktor, tunnor, rep och en förtöjd roddbåt.',
   'Tre båtar på samma rutt — Färjan, Skytteln och Måsungen — så det kommer en båt till varje hamn ungefär var tredje minut. Båtarna syns i realtid på världskartan, zonkartan och minimapen.',
   'Minimapen visar zonnamn i guld, ping, verklig tid och fps: PING · TID · FPS, med tiden störst.',
   'Världskartan visas fast i helvy igen (zoomen borttagen) och zonklick reser direkt. Editor- och adminverktyg syns bara i dev-läge.',
   'Enter World-knappen är större framför portalen och portalen syns mer. Skapa hjälte ryms på en skärm utan scroll, med tre karaktärsfält och radera-dialog.']],
  ['📱 Prestanda & nätverk',[
   'Mindre lagg mellan karaktärer: positioner skickas oftare och i smalare paket, och varje zon har nu ett eget rum så du bara tar emot trafik från din egen zon.',
   'Prestanda steg 4: osynliga spelare ritas inte längre, minimapen uppdateras smartare, bloom kostar hälften, figurer lättare på mobilkvalitet, minnesläckor tätade och världskartan regenereras inte längre i onödan.',
   'Ping-mätare i minimapen visar verklig rundtur i millisekunder.']],
  ['🐛 Buggfixar',[
   'Handkontroll-sikte som avbröts mitt i framen kraschade spelet (AIM-felet) — fixat.',
   'Armar och händer syntes genom skölden bakifrån — fixat i alla riktningar, till fots och till häst.',
   'Ridningen återställd till läget där galoppen satt, efter att benfixarna gjort den sämre.',
   'Namnplattan dubblerades vid ridning och offline-markeringen var en stor cirkel — båda fixade.']],
 ],
 vers:[
  [561,'13 dec','Invasion varje heltimme i 30 min, timers på kartorna, bossen kvar vid död + uppdateringslistan påfylld'],
  [560,'13 dec','Gripen snyggad, invasion på världskartan + större area'],
  [559,'13 dec','Alla frisyrer: korrekt lagerordning'],
  [558,'13 dec','Alla vapen med svärdets lagerordning, attack fixad'],
  [557,'13 dec','Svärdet bakom kroppen bakifrån'],
  [556,'13 dec','Fötterna i gång upp och ned uppstyrda'],
  [555,'13 dec','Gånganimation med sköld+vapen på ryggen'],
  [554,'13 dec','Ridningen återställd till galoppläget'],
  [553,'13 dec','Ridben bakifrån fixade'],
  [552,'13 dec','Ridben i profil fixade'],
  [551,'13 dec','Dubbel namnplatta + offline-silhuett fixade'],
  [550,'13 dec','Helhetsgranskning: figur och ridning i 18 vinklar'],
  [549,'13 dec','Ryttarens ben roterar med sadeln'],
  [548,'13 dec','Byxorna syns vid ridning från sidorna'],
  [547,'13 dec','Varningsstreck på offline-spelare'],
  [546,'13 dec','Offline-silhuett + demonhunden galopperar'],
  [545,'13 dec','Händer genom skölden fixade'],
  [544,'13 dec','Demonhunden: starkare galoppkänsla'],
  [543,'13 dec','Armar genom skölden + demonhundens löpcykel'],
  [542,'13 dec','Demonhunden: mjuka övergångar i 16 riktningar'],
  [541,'13 dec','Återställning av arm-overlay'],
  [540,'13 dec','Demonhunden ombyggd, armar/ryggutrustning fixade'],
  [539,'13 dec','Ryggsköld och arm-overlay'],
  [538,'13 dec','AIM-felet med handkontroll-sikte fixat'],
  [537,'13 dec','Transmog för sköld hos barberaren'],
  [536,'13 dec','Demoninvasion: en boss, dimma och bossliv fixade'],
  [535,'13 dec','GM-system för invasionsbelöningar'],
  [534,'13 dec','Prestanda: presence-parsning cachad'],
  [533,'13 dec','Demoninvasionen nerbalanserad + prestandaspikar'],
  [532,'13 dec','Prestanda: lättare figurer på mobil'],
  [531,'13 dec','Prestanda: culling, minimap och bloom'],
  [529,'13 dec','Demoninvasion: luckor täppta'],
  [528,'13 dec','Demoninvasionen: sex demoner och Mal\'Zareth'],
  [527,'13 dec','WebRTC-prototyp i arena och duell'],
  [526,'13 dec','Paragon bort — Mästarträdet kopplat till nivå'],
  [525,'13 dec','Demoninvasion del 1: portal och röda cirklar'],
  [524,'13 dec','Barberaren i samma stuk, ingen scroll'],
  [523,'13 dec','Ridormens tunga och skorpionsvans putsade'],
  [521,'13 dec','Ridormen slätare med ringar'],
  [519,'13 dec','Minimap: PING · TID · FPS'],
  [518,'13 dec','Skorpionsvansen flyttad bakåt'],
  [517,'13 dec','Obsidianskorpion som riddjur'],
  [516,'13 dec','Versionsnummer i minimapen'],
  [515,'13 dec','FPS i minimapen'],
  [514,'13 dec','Invasion i slumpmässig vildzon'],
  [513,'13 dec','Ridorm: sadel och ryttare justerade'],
  [512,'13 dec','Ridorm: buk, svans och skugga'],
  [511,'13 dec','Steg i djupled med fotlyft'],
  [510,'13 dec','Ridormsgrepp med båda armarna'],
  [509,'13 dec','Armpendling vid gång'],
  [507,'13 dec','Riddjursregler live: ingen mount i strid, dazed'],
  [506,'13 dec','Riddjur: dazed vid träff som ryttare'],
  [505,'13 dec','Stabil ridarm'],
  [504,'13 dec','Runcirkel under karaktären'],
  [503,'13 dec','Ridvapnet vinklat nedåt-bakåt'],
  [502,'13 dec','Ridorm ersätter hästen grafiskt'],
  [501,'13 dec','Häst och krigshäst med ledade ben'],
  [500,'13 dec','Zoom på världskartan borttagen'],
  [499,'13 dec','Ping bredvid tiden i minimapen'],
  [498,'13 dec','Ping-mätare i millisekunder'],
  [497,'13 dec','Synk: rum per zon, 33 ms nära'],
  [496,'13 dec','Platefamiljer per klass'],
  [495,'12 dec','Transmog-panelen: unika utseenden, spara allt'],
  [494,'12 dec','Mindre lagg mellan karaktärer'],
  [493,'12 dec','Equipment passform justerad'],
  [492,'12 dec','Bossloot uppstramat'],
  [491,'12 dec','Ryggutrustningens rotation korrigerad'],
  [490,'12 dec','Gudomlig sköld rensar allt'],
  [489,'12 dec','Sköldtext: alltid Absorberat X'],
  [488,'12 dec','Svärdsoverlay i idle'],
  [487,'12 dec','Gryningshjälmens grafik'],
  [486,'12 dec','Gryningshjälm för paladin'],
  [485,'12 dec','Svärdsvinkel i spelrenderaren'],
  [484,'12 dec','Portrait-chatt: viska-trådar per person'],
  [483,'12 dec','Portrait-chatt: online på en rad'],
  [480,'12 dec','Portrait-chatt: online-lista med sök'],
  [479,'12 dec','Återställning av animations-rollback'],
  [478,'12 dec','Portrait-chatt: reaktioner och svarscitat'],
  [477,'12 dec','Portrait-chatt: oläst-ljud och tillbaka-knapp'],
  [476,'12 dec','Portrait-chatt: online-lista och kanalflikar'],
  [475,'12 dec','Minimap: verklig tid'],
  [474,'12 dec','Minimap: klockslag i runskrift'],
  [473,'12 dec','Primary attack V3'],
  [472,'12 dec','Minimap: zonnamn och dygnstid'],
  [471,'12 dec','Primary attack V2'],
  [470,'12 dec','Båtarna på zonkartan'],
  [469,'12 dec','Tre båtar, båt på minimapen'],
  [468,'12 dec','Editor/admin bara i dev-läge'],
  [467,'12 dec','Ny gemensam 360°-hjältemodell'],
  [466,'12 dec','Enter World större, portalen syns mer'],
  [465,'12 dec','Enter World-knapp'],
  [464,'12 dec','Gång, vatten och block'],
  [463,'12 dec','Zoom på världskartan'],
  [462,'12 dec','Båtarna i realtid på världskartan'],
  [461,'12 dec','Hamnbryggor vid båtstoppen'],
  [460,'12 dec','Helig sköld för gruppen'],
  [459,'12 dec','Skapa hjälte: Detaljer-raden bort'],
  [458,'12 dec','Skapa hjälte på en skärm'],
  [457,'12 dec','Login: tre karaktärsfält + radera-dialog'],
  [456,'12 dec','Sikten för alla nio klasser'],
 ]},
{
 id:455,from:143,to:455,dates:'6–12 december 2026',title:'Veckans patch',
 intro:'En hel vecka av Mörkervalv i en patch: en ny startby att växa upp i, en oändlig arena, klaner med unika namn och en loginsida värd en saga. Här är det viktigaste — version för version längst ner.',
 cats:[
  ['✨ Nytt',[
   'Lindbyn — ny startzon nivå 1–20: mysig skogsby i golden hour med 8 hus att gå in i, folk som känner varandra, höns, katt och småprat vid brunnen.',
   '21 quest i Lindbyn: hitta Plupp, driv bort vargarna, lös mysteriet i den övergivna stugan och försvara byn i Vargarnas natt — belöningen är Lindbyns väktarmantel.',
   'Introfilm för nya hjältar: soluppgång över Lindbyn, berättarröst och dialogscener med byborna.',
   'PvE-arena: oändlig stege med allt starkare motståndare, valruta efter varje match och guld per seger. Hur högt når du?',
   'Världskarta: se hela världen, Lindbyn sydväst om Kronstad, res med waypoint.',
   'Skademätare (K): skada, läkning och hot — bottarna syns också i mätaren.']],
  ['🏰 Värld & zoner',[
   'Lindbyn på världskartan med portal till Kronstad och tillbaka.',
   'Zonerna flyter ihop: vatten och mark stämmer vid gränserna, världen laddas runt dig för att spara data.',
   'Färjor på fasta rutter mellan zonerna — båten stannar vid varje zons centrum.',
   'Kronstad i varmare dagsljus med solstrimmor, fler färger och gryning i lore-filmen.',
   'Lore-cinematicen upputsad: rikare scener, melodi per scen, Nidhögg flyger genom bilden i takt med vinden.']],
  ['⚔️ Strid & balans',[
   'Arenabottar på Svår är mycket tuffare och smartare: de sparar burst och CC till rätt ögonblick, helar sig och siktar framför dig. Max 5 spells, precis som du.',
   'Nya stridseffekter: stenstaty, gyllene bubbla, gift, blödning, is och lila kontur för tystnad. Helig sköld ombalanserad.',
   'Siktade förmågor kräver skicklighet — sikta med markmål eller kona, tom punkt är en miss. Projektiler har raka sikten och träffmarkering.',
   'Tankar håller aggro: nya monster går först på tanken, healer kan heala i fred. Priest nerfad lite, paladin kan vara healerbot.',
   'Botar i gruppen syns i skademätaren och helar inte längre åt fel håll i statistiken.']],
  ['👥 Klaner & socialt',[
   'Guild heter nu Klan överallt — klanhall, klankrig, klanbank och klanledare.',
   'Unika namn: klannamn och spelarnamn kan inte längre krocka. Dubbletter tvingas byta eller får ett nummer efter namnet.',
   'Viskningar: /viska Namn och /r för att svara, notis på mobilen när du är urtabbad, och "skriver..."-indikator när någon viskar till just dig.',
   'Chatt i stående läge med vrid-symbol, topplistor i kategorier (Raid, Arena, Spelare) som bläddras med pilar i stället för scroll.',
   'Namnskylten sitter lägre, närmare huvudet — utan klan åker namnet ner mot hp-baren.']],
  ['🎨 Grafik & UI',[
   'Ny loginsida: levande portal med fladdrande facklor och blinkande ögon, sagolik MÖRKERVALV-titel med horn och demonsvans, runskrift med glow.',
   '"Logga in som <hjälte>" framför portalen är tydligaste knappen när du redan har en hjälte. + Ny hjälte och Logga ut i hörnen.',
   'Hjältekort med klassikon, nivå-badge och var hjälten befinner sig.',
   'Baskaraktären har ny figur med löpcykel, mantel, sköldgrepp och poser för chatt, karta och avsked.',
   'Spelet är nu helt 2D — 3D är borttaget så allt flyter bättre på mobilen.']],
  ['📱 Mobil & kontroll',[
   'Egen interaktionsknapp ovanför attack (fiska, prata, handla) — attacken förblir alltid attack. Mellanslag på PC, pil upp på kontrollen.',
   'Interaktionsknappen och quest-trackern döljs när en panel är öppen, så inget skymmer handlaren.',
   'Handkontroll: ny standard, sikta med höger spak, X/Mellanslag fortsätter i arenan, ○/Esc avslutar.',
   'Dödsrapporten går att kryssa ner, questfönstret stängs med ✕, tryck utanför, Esc eller ○.']],
  ['🐛 Buggfixar',[
   'Avskedsanimationen kraschade spelet om den som loggade ut bar hjälm — fixat, bilden zoomar inte längre sönder.',
   'Frusen skärm efter kartan på iPhone fixad, arenanivån tappas inte längre vid omstart.',
   'Fuskskydd: dueller kräver egen utmaning, rating bara för observerad död, handel med nonce och guldtak.',
   'Fiska vart som helst där det finns vatten, flötet och konan beter sig som de ska.']],
 ],
 vers:[
  [455,'12 dec','Uppdateringar-fliken: veckans patch samlad på ett ställe'],
  [454,'12 dec','Loginsidans undertext som glödande runskrift'],
  [453,'12 dec','"Logga in som"-knapp + Så spelar du-modal'],
  [452,'12 dec','Spela-knappen framför portalen, ingen play-ikon'],
  [451,'12 dec','Sikten för projektiler och förmågor'],
  [450,'12 dec','Interaktionsknapp döljs över paneler, login utan stående-tvång'],
  [449,'12 dec','Klan i stället för guild, unika namn, lägre namnskylt'],
  [448,'12 dec','Ny sagolik titel på loginsidan'],
  [447,'12 dec','Helig sköld varannan minut'],
  [446,'12 dec','Loginsidan finslipad: levande portal, Spela tydligast'],
  [444,'12 dec','Lindbyn polish: levande by med skyltar, höns och småprat'],
  [443,'12 dec','Helig sköld och skadevisning'],
  [442,'12 dec','Mörkgrönt gift'],
  [441,'12 dec','Stridseffekter och dynamiska sköldar'],
  [440,'12 dec','Stridseffekter: staty, bubbla, gift, blödning, is'],
  [439,'12 dec','Lindbyn steg 3: introfilm + dialogscener'],
  [438,'11 dec','Lindbyn steg 2: questkedja 1–20'],
  [437,'11 dec','Lindbyn på världskartan'],
  [435,'11 dec','Lindbyn: hus i olika storlekar, 3x bredare vägar'],
  [433,'11 dec','Lindbyn: sagohus + golden hour, ingen dimma inomhus'],
  [432,'11 dec','Lindbyn steg 1: ny startzon'],
  [431,'11 dec','Attack förblir attack'],
  [430,'11 dec','Egen interaktionsknapp ovanför attack'],
  [429,'11 dec','Skriver-indikator bara vid viskning till dig'],
  [425,'11 dec','Hjälmen i avskedet ritas på riktigt (kraschfix)'],
  [418,'11 dec','Viskningsnotis bara urtabbad'],
  [415,'11 dec','Snabbkommando /viska och /r'],
  [414,'11 dec','Viskningsaviseringar på mobilen'],
  [413,'11 dec','Vrid-symbol i stående chatt'],
  [408,'11 dec','Nidhögg flyger genom bilden i lore-filmen'],
  [407,'11 dec','Topplistan bläddras med pilar'],
  [404,'11 dec','Raidtopplistan som boss-karusell'],
  [399,'11 dec','Tränings- och läkdockan borttagna ur Kronstad'],
  [396,'11 dec','Topplista i kategorier: Raid, Arena, Spelare'],
  [394,'11 dec','Lore-cinematicen upputsad'],
  [393,'11 dec','Arenabottarna begränsas till 5 spells'],
  [391,'11 dec','Arenanivån tappas inte vid omstart'],
  [387,'11 dec','PvE-arena: tidsgräns, regler, ny skalning'],
  [384,'11 dec','PvE-arena: oändlig stege'],
  [383,'11 dec','Frusen skärm efter kartan fixad'],
  [382,'11 dec','Smartare arenabot på Svår'],
  [379,'11 dec','Botarna i skademätaren'],
  [378,'11 dec','Priest-nerf, paladin som healerbot'],
  [377,'11 dec','Världskartan'],
  [365,'11 dec','Server-skydd i klienten: identitet och raid-lås'],
  [363,'11 dec','Fuskskydd i klienten'],
  [360,'11 dec','Trasiga saker lagade: slagfält, Nära-chatt, bossar'],
 ]}];
const updSeen=()=>{try{return Number(localStorage.getItem('mv_upd_seen'))||0}catch(e){return 0}};
const updNew=()=>UPD_PATCHES.length&&updSeen()<UPD_PATCHES[0].id;
function updBadge(){const b=document.querySelector('#bMenu');if(!b)return;
 let d=b.querySelector('.updDot');
 if(updNew()){if(!d){d=document.createElement('span');d.className='updDot';d.textContent='NYTT';
   d.style.cssText='position:absolute;top:-7px;right:-9px;background:#c0392b;color:#fff;font:800 8px/1.5 sans-serif;padding:0 5px;border-radius:8px;pointer-events:none;box-shadow:0 1px 4px #000a';
   if(getComputedStyle(b).position==='static')b.style.position='relative';b.append(d)}}
 else if(d)d.remove()}
PANELS.updates=T2=>{T2.textContent='Uppdateringar';
 try{localStorage.setItem('mv_upd_seen',String(UPD_PATCHES[0].id))}catch(e){}
 setTimeout(updBadge,50);
 for(const p of UPD_PATCHES){
  pnlB.append(el('div',{style:'text-align:center;margin:2px 0 4px'},
   el('div',{textContent:'📜 '+p.title+' · v'+p.from+'–v'+p.to,style:'font:700 19px Cinzel,serif;color:#ffd97a;text-shadow:0 0 12px #ff9a2e66'}),
   el('div',{textContent:p.dates,style:'font-size:12px;color:#cbbaa0;letter-spacing:.12em;text-transform:uppercase'})));
  pnlB.append(Pp(p.intro,''));
  for(const [cat,pts] of p.cats){pnlB.append(H3(cat));
   const ul=el('ul',{style:'margin:2px 0 10px;padding-left:20px'});
   for(const t of pts)ul.append(el('li',{textContent:t,style:'margin:3px 0;font-size:14px;line-height:1.45'}));
   pnlB.append(ul)}
  const det=el('details',{style:'margin-top:6px'});
  det.append(el('summary',{textContent:'Alla versioner i patchen ('+p.vers.length+' st) — tryck för att fälla ut',
   style:'cursor:pointer;color:#ffd97a;font-weight:700;padding:8px 2px'}));
  for(const [v,d,t] of p.vers)det.append(LI('v'+v+' · '+t,d,''));
  pnlB.append(det);
  pnlB.append(Pp('Tack för att du spelar Mörkervalv! Nästa patch samlar nästa veckas uppdateringar här.','small'))}};
const _menyUpd=PANELS.meny;
PANELS.meny=T2=>{_menyUpd(T2);
 const b=el('button',{type:'button',className:'btn',style:'min-height:56px;width:100%',
  textContent:'📰 Uppdateringar'+(updNew()?'  •  NYTT':'')});
 if(updNew())b.style.borderColor='#c0392b';
 b.onclick=()=>openPnl('updates');
 pnlB.append(H3('Nyheter'),b)};
updBadge();setInterval(updBadge,4000);
window.__updates={UPD_PATCHES,updNew};
}catch(e){try{console.error('updates',e)}catch(_){}}})();

/* v461 · Hamnbryggor vid båtstoppen (Robin: bryggor där båten stannar, längs
   strandkanten). BÅTLOGIKEN ÄR ORÖRD: rutter/tider/boatAt/BOAT_ROUTES ändras
   inte — bara visuell bryggdekor vid de befintliga stoppen (Zn.docks från
   boatCarve, dvs. ben med dw>0 i BOAT_ROUTES). Bryggan läggs längs stranden
   på den sida av stoppet som terrängen passar bäst, med plankor på pålar,
   repstaket med öppning mot båten, lyktor, tunnor, skylt med zonnamn och en
   liten roddbåt. Däckrutor som var vatten görs torra (M=0) så man kan stå
   på bryggan utan att simma; kanalen/båtens väg blockeras inte. */
(function(){
 const PIER_LEN=7.5*T,PIER_WID=1.55*T;
 function pierStops(){const out=[],seen=new Set();
  try{for(const R of BOAT_ROUTES)for(const l of R.legs){if(!l.dw)continue;
   const k=l.z+'|'+l.pts[0][0]+','+l.pts[0][1];if(seen.has(k))continue;seen.add(k);
   out.push({z:l.z,x:(l.pts[0][0]+.5)*T,y:(l.pts[0][1]+.5)*T})}}catch(e){}
  return out}
 function pierGeom(Zn,stop){
  const N=Zn.N,M=Zn.M;let best=null;
  for(const [sx,sy] of [[0,-1],[1,0],[0,1],[-1,0]])for(const dist of [1.9,2.2,2.5,2.8]){
   const cx=stop.x+sx*dist*T,cy=stop.y+sy*dist*T,ax=sy!==0?1:0,ay=sx!==0?1:0;
   let water=0,floor=0,wall=0,tot=0;
   for(let u=-PIER_LEN/2;u<=PIER_LEN/2;u+=T/2)for(let v=-PIER_WID/2;v<=PIER_WID/2;v+=T/2){
    const px=cx+ax*u+sx*v,py=cy+ay*u+sy*v,tx=Math.floor(px/T),ty=Math.floor(py/T);
    if(tx<1||ty<1||tx>=N-1||ty>=N-1){wall++;tot++;continue}
    const m=M[ty*N+tx];tot++;if(m===3)water++;else if(m===0)floor++;else wall++}
   let score=-Math.abs(water/tot-.45)*3-wall/tot*6;
   const busy=[...(Zn.portals||[]),...(Zn.st||[]),...(Zn.wps||[]),...(Zn.npcs||[])];
   for(const o of busy){const du=(o.x-cx)*ax+(o.y-cy)*ay,dv=(o.x-cx)*sx+(o.y-cy)*sy;
    if(Math.abs(du)<PIER_LEN/2&&Math.abs(dv)<PIER_WID/2+18)score-=2.5}
   if(sy===-1)score+=.15; /* norra stranden föredras vid lika */
   if(!best||score>best.score)best={score,x:cx,y:cy,sx,sy,ax,ay}}
  return best}
 function pierSetup(Zn){
  if(!Zn||!Zn.M||Zn.__pier461)return;Zn.__pier461=1;
  const stops=pierStops().filter(s=>s.z===Zn.z);if(!stops.length||!Zn.docks)return;
  for(const d of Zn.docks){
   const stop=stops.reduce((a,s)=>Math.hypot(s.x-d.x,s.y-d.y)<Math.hypot(a.x-d.x,a.y-d.y)?s:a,stops[0]);
   const gm=pierGeom(Zn,stop);if(!gm)continue;
   const name=ZN[Zn.z]||Zn.z;
   d.pier={x:gm.x,y:gm.y,ax:gm.ax,ay:gm.ay,wx:-gm.sx,wy:-gm.sy,len:PIER_LEN,wid:PIER_WID,name};
   d.x=gm.x;d.y=gm.y;
   /* torrt däck: vattenrutor under bryggan blir gångbara plankor */
   const N=Zn.N;
   for(let ty=1;ty<N-1;ty++)for(let tx=1;tx<N-1;tx++){
    const px=(tx+.5)*T-gm.x,py=(ty+.5)*T-gm.y;
    const du=px*gm.ax+py*gm.ay,dv=px*gm.sx+py*gm.sy;
    if(Math.abs(du)<=PIER_LEN/2&&Math.abs(dv)<=PIER_WID/2&&Zn.M[ty*N+tx]===3)Zn.M[ty*N+tx]=0}
   /* rensa dekor/facklor som hamnat på däcket */
   const onDeck=o=>{const du=(o.x-gm.x)*gm.ax+(o.y-gm.y)*gm.ay,dv=(o.x-gm.x)*gm.sx+(o.y-gm.y)*gm.sy;
    return Math.abs(du)<PIER_LEN/2+8&&Math.abs(dv)<PIER_WID/2+8};
   if(Array.isArray(Zn.decor))Zn.decor=Zn.decor.filter(o=>!onDeck(o));
   if(Array.isArray(Zn.torches))Zn.torches=Zn.torches.filter(o=>o.ze||!onDeck(o));
   if(d.lb){Zn.labels=Zn.labels.filter(l=>l!==d.lb);d.lb=null} /* skylten på bryggan räcker */
  }}
 {const _pgPier=postGen;postGen=function(Zn){const r=_pgPier.apply(this,arguments);
   try{pierSetup(r&&r.M?r:Zn)}catch(e){}return r}}
 function pierLantern(x,y,tm,ph){const fl=.85+Math.sin(tm*7+ph)*.15;
  const gr=g.createRadialGradient(x,y-30,2,x,y-30,44*fl);
  gr.addColorStop(0,'rgba(255,190,90,.5)');gr.addColorStop(1,'rgba(255,160,60,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x,y-30,44*fl,0,7);g.fill();
  g.fillStyle='#3a2a1a';g.fillRect(x-2,y-30,4,32);
  g.fillStyle='#2a1c10';g.fillRect(x-7,y-42,14,15);
  g.fillStyle='#ffcf7a';g.fillRect(x-4.5,y-39.5,9,10);
  g.fillStyle='#4a3018';g.beginPath();g.moveTo(x-9,y-42);g.lineTo(x+9,y-42);g.lineTo(x,y-50);g.closePath();g.fill()}
 function pierBarrel(x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+3,13*s,5*s,0,0,7);g.fill();
  g.fillStyle='#7a5230';g.beginPath();g.ellipse(x,y-9*s,11*s,12*s,0,0,7);g.fill();
  g.fillStyle='#8f6238';g.beginPath();g.ellipse(x,y-19*s,9*s,4*s,0,0,7);g.fill();
  g.strokeStyle='#4a3018';g.lineWidth=2;
  for(const dy of [-16,-9,-2]){g.beginPath();g.ellipse(x,y+dy*s,11*s,4.5*s,0,0,Math.PI);g.stroke()}}
 function pierCrate(x,y,s){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+3,15*s,5*s,0,0,7);g.fill();
  g.fillStyle='#8a653c';g.fillRect(x-14*s,y-24*s,28*s,24*s);
  g.strokeStyle='#5a3d20';g.lineWidth=2;g.strokeRect(x-14*s,y-24*s,28*s,24*s);
  g.beginPath();g.moveTo(x-14*s,y-24*s);g.lineTo(x+14*s,y);g.moveTo(x+14*s,y-24*s);g.lineTo(x-14*s,y);g.stroke()}
 if(typeof drawDock==='function'){
  const _drawDockOld=drawDock;
  drawDock=function(d,tm){
   const p=d&&d.pier;if(!p)return _drawDockOld(d,tm);
   const L=p.len,W=p.wid,ang=Math.atan2(p.wx,-p.wy);
   g.save();g.translate(p.x,p.y);g.rotate(ang);
   /* skugga i vattnet + pålar */
   g.fillStyle='rgba(0,0,0,.30)';g.beginPath();g.roundRect(-L/2+6,-W/2+14,L,W,12);g.fill();
   for(let x=-L/2+22;x<L/2;x+=54)for(const y of [W/2-4,-W/2+10]){
    g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.ellipse(x,y+9,11,4.5,0,0,7);g.fill();
    g.fillStyle='#4a3018';g.beginPath();g.arc(x,y+6,7,0,7);g.fill();
    g.fillStyle='#6b4a2a';g.beginPath();g.arc(x,y+4,6,0,7);g.fill()}
   /* landgång mot båten (mitten) */
   g.fillStyle='#8a653c';g.beginPath();g.roundRect(-23,W/2-4,46,44,5);g.fill();
   g.strokeStyle='#5a3d20';g.lineWidth=2;
   for(let y=W/2+6;y<W/2+38;y+=11){g.beginPath();g.moveTo(-23,y);g.lineTo(23,y);g.stroke()}
   /* däck: plankor tvärs över */
   g.fillStyle='#7a5a34';g.beginPath();g.roundRect(-L/2,-W/2,L,W,10);g.fill();
   for(let x=-L/2,i=0;x<L/2;x+=26,i++){g.fillStyle=i%2?'rgba(255,220,170,.07)':'rgba(40,22,8,.10)';
    g.fillRect(x,-W/2+3,13,W-6)}
   g.strokeStyle='rgba(58,38,18,.65)';g.lineWidth=1.6;
   for(let x=-L/2+26;x<L/2;x+=26){g.beginPath();g.moveTo(x,-W/2+3);g.lineTo(x,W/2-3);g.stroke()}
   g.strokeStyle='#4a3018';g.lineWidth=5;
   g.beginPath();g.moveTo(-L/2+4,-W/2+4);g.lineTo(L/2-4,-W/2+4);g.stroke();
   g.beginPath();g.moveTo(-L/2+4,W/2-4);g.lineTo(L/2-4,W/2-4);g.stroke();
   g.fillStyle='rgba(30,18,8,.8)';
   for(let x=-L/2+20;x<L/2;x+=52)for(const y of [-W/2+11,W/2-11]){g.beginPath();g.arc(x,y,1.8,0,7);g.fill()}
   /* repstaket längs vattenkanten, öppning i mitten mot båten */
   const posts=[];for(let x=-L/2+16;x<=L/2-10;x+=72)posts.push(x);
   g.strokeStyle='#c9a86a';g.lineWidth=2.4;
   for(let i=0;i<posts.length-1;i++){const x0=posts[i],x1=posts[i+1];
    if(x0<-52&&x1>52)continue;
    g.beginPath();g.moveTo(x0,W/2-8-24);g.quadraticCurveTo((x0+x1)/2,W/2-8-15,x1,W/2-8-24);g.stroke()}
   for(const x of posts){g.fillStyle='#4a3018';g.fillRect(x-3,W/2-8-27,6,29);
    g.fillStyle='#6b4a2a';g.beginPath();g.arc(x,W/2-8-27,4.5,0,7);g.fill()}
   /* repupprullning + nät på däcket */
   g.strokeStyle='#b3925a';g.lineWidth=3;
   for(const r of [13,9,5]){g.beginPath();g.ellipse(-L/2+64,W/2-24,r,r*.55,0,0,7);g.stroke()}
   g.strokeStyle='rgba(190,170,130,.55)';g.lineWidth=1.2;
   for(let i=0;i<5;i++){g.beginPath();g.moveTo(L/2-118+i*13,-W/2+8);g.lineTo(L/2-104+i*13,W/2-26);g.stroke();
    g.beginPath();g.moveTo(L/2-118+i*13,W/2-26);g.lineTo(L/2-104+i*13,-W/2+8);g.stroke()}
   g.restore();
   /* tunnor/lådor + lyktor (världskoordinater, upprätt) */
   const at=(u,v)=>({x:p.x+p.ax*u-p.wx*v,y:p.y+p.ay*u-p.wy*v});
   let q=at(L/2-42,W/2-20);pierBarrel(q.x,q.y,1);q=at(L/2-70,W/2-14);pierBarrel(q.x,q.y,.8);
   q=at(L/2-108,W/2-18);pierCrate(q.x,q.y,1);
   q=at(-L/2+18,W/2-14);pierLantern(q.x,q.y,tm,p.x);
   q=at(L/2-18,W/2-14);pierLantern(q.x,q.y,tm,p.y);
   /* liten roddbåt förtöjd vid bryggänden */
   const rb=at(L/2-58,-(W/2+36)),bob=Math.sin(tm*1.7+p.x)*2.5;
   g.save();g.translate(rb.x,rb.y+bob);g.rotate(Math.atan2(p.ay,p.ax)+.16*Math.sin(tm*.9));
   g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(0,5,52,15,0,0,7);g.fill();
   g.fillStyle='#5a3d24';g.beginPath();g.moveTo(-46,0);g.quadraticCurveTo(-20,-17,22,-15);g.lineTo(46,0);
   g.quadraticCurveTo(22,15,-20,17);g.quadraticCurveTo(-38,10,-46,0);g.fill();
   g.fillStyle='#7a5a34';g.beginPath();g.moveTo(-40,0);g.quadraticCurveTo(-16,-12,20,-11);g.lineTo(39,0);
   g.quadraticCurveTo(20,11,-16,12);g.quadraticCurveTo(-32,7,-40,0);g.fill();
   g.fillStyle='#8a6a44';g.fillRect(-16,-11,8,22);g.fillRect(10,-10,8,20);
   g.strokeStyle='#3a2412';g.lineWidth=2.4;g.beginPath();g.moveTo(-46,0);
   g.quadraticCurveTo(-20,-17,22,-15);g.lineTo(46,0);g.quadraticCurveTo(22,15,-20,17);
   g.quadraticCurveTo(-38,10,-46,0);g.stroke();g.restore();
   /* skylt med zonnamn vid landänden */
   const sp=at(-L/2+46,W/2-16);
   g.fillStyle='#3a2a1a';g.fillRect(sp.x-3,sp.y-58,6,60);
   g.font='800 16px Cinzel,serif';const txt='⚓ '+p.name,tw=g.measureText(txt).width+30;
   g.fillStyle='#5a3d20';g.beginPath();g.roundRect(sp.x-tw/2,sp.y-92,tw,34,7);g.fill();
   g.strokeStyle='#d9a441';g.lineWidth=2;g.beginPath();g.roundRect(sp.x-tw/2,sp.y-92,tw,34,7);g.stroke();
   g.fillStyle='#ffe9b0';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,sp.x,sp.y-74);
   g.textBaseline='alphabetic';
  }}
 window.__pier={stops:pierStops,setup:pierSetup};
})();


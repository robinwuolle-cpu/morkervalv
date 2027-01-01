# Filkarta · Mörkervalv (v732)

Koden är kategoriserad i egna filer per system (Robin 2027-01-02). Alla filer
är klassiska script som delar globaler — **laddordningen i index.html/test.html
är viktig och får inte ändras** utan att man vet att wrappers (kod som lindar
in tidigare funktioner) fortfarande träffar rätt. Nya system läggs i egen fil
sist i laddordningen, som förut (hus.js, gear.js …).

## Spelaren & grunder
- `js/player.js` — spelaren: hero, P, newHero, utseende/look, sparformat
- `js/1-grund.js` — världen/zoner, båtar, kollision, flygning
- `js/2-regler.js` — regler: klasser, förmågor, quest, mounts, set-drop
- `js/state.js` — världsstate: mobs/shots/fx/loot, meddelandekö
- `js/4-system.js`, `js/pool.js`, `js/spatial.js`, `js/partiklar.js`, `js/kamera.js`

## Strid & input
- `js/3-strid.js` — strid, siktade attacker, resor/insamling, quest
- `js/input.js` — tangenter/touch, interaktionsknapp, fiske
- `js/skill-aim.js`, `js/combat-effects.js`, `js/spell-motion.js`, `js/ultimates.js`
- `js/klass-effekter.js` — paladin-effekter, buffs/debuffs, rullning
- `js/magi-vagn.js` — andedräkt/Isblock, Arkan explosion, Eldklot, vagnen

## Figurer & ritning
- `js/5-grafik.js` — världsritning: dekor, båtar, stationer, riddjur
- `js/hjalteritning.js` — drawHero, peers, hjälm, vault
- `js/monsterritning.js` — drake/monster 18 vinklar, loot, väder
- `js/ritloop.js` — huvudritloopen draw()
- `js/figurer.js` — blockfigurer, 360-figurer/riddjur
- `js/hjaltefigurer.js` — hjältelika figurer, raidset-ritning
- `js/hero360.js`, `js/gear.js`, `js/itemikoner.js`, `js/atmosfar.js` (ljus/väder/partiklar)

## Paneler & socialt
- `js/paneler.js` — väska/handlare/karaktärspaneler
- `js/socialt.js` — chatt, party, klan, vänner, auktion, handel
- `js/inbjudningar.js` — karaktärsfönster, inbjudningskö
- `js/kartor-chatt.js` — kartor/minimap, portrait-chatt
- `js/ui-fantasy.js`, `js/12-hudfit.js`, `js/party-frames.js`, `js/buildknapp.js`
- `js/spellbok.js`, `js/kronstad.js`, `js/startflode.js`

## Innehåll & zoner
- `js/lindbyn.js` — Lindbyn startzon (by, questkedja, intro)
- `js/lore.js` + `js/berattelse.js` — introfilm, berättarröst, huvudberättelse
- `js/dungeon.js` — Urskogens hjärta + zondungeons
- `js/arena.js`, `js/duel.js`, `js/slagfalt.js`, `js/provning.js` (Valvets prövning)
- `js/nilriket.js`, `js/demoner.js` (demoninvasion), `js/julfestival.js`, `js/nyar.js`
- `js/hus.js`, `js/vagn.js`, `js/baneditor.js`

## Raid & bossar
- `js/raid.js` — raid-instanser, raidbossar/svårigheter
- `js/raid-nidhogg.js` — Nidhöggs näste + fackelraiden
- `js/raid-bottar.js` — threat/roller, bottar, raidboss-mekanik
- `js/raid-verktyg.js` — markörer, rop, wipe-analys, Själaslukaren
- `js/nidhogg.js` — Nidhögg-rework, PvE-arena, topplistor
- `js/boss-anim.js`, `js/bottar.js` (GM Island + bottar)

## Valvmonster
- `js/valvmonster.js`, `js/valvregister.js`, `js/valvspawn.js`

## Ljud, nätverk, admin, övrigt
- `js/ljud.js` — ljudmotor, effekter, musik per zon
- `js/multiplayer.js` — multiplayer + sparning
- `js/natverk.js` — ping, WebRTC
- `js/peer-spells.js` — andras spells synliga
- `js/admin.js` — admins, /kommandon, zonredigering (`js/gmpanel.js` laddas bara för admins)
- `js/varldskarta.js` — sammanhängande värld + världskarta
- `js/patchnotes.js` — veckans patch (UPD_PATCHES)
- `js/spelsystem.js` — dödsrapport, stat-system, båtregler m.m.
- `js/6-v5.js`, `js/7-v6.js`, `js/8-v7-v9.js`, `js/9-v10.js`, `js/10-v11.js`,
  `js/11-start.js` — äldre versionslager som ännu inte brutits ut helt;
  de innehåller wrappers mot tidigare filer och ska röras försiktigt.

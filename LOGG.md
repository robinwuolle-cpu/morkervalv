# Arbetslogg · Mörkervalv

Delad logg för alla som ändrar i spelet (Robin, Claude, Muse). **Läs den innan du börjar och skriv i den när du är klar.**

## Regler

1. **Innan du börjar:** `git pull`. Läs *Pågår nu* och de senaste posterna i *Logg*.
2. **Säg vad du gör:** inför ett större jobb skriver du en rad under *Pågår nu* (vem, vad, vilka filer) och pushar den direkt. Då ser den andra vad som är upptaget.
3. **Rör inte upptagna filer.** Om du måste ändra i en fil som någon annan har skrivit upp, håll ändringen liten och skriv det i loggposten.
4. **När du lägger ut:**
   - `git pull` igen precis innan.
   - Ta nästa lediga versionsnummer. Det står i `version.json`, i `BUILD` i `js/10-v11.js` och i `?v=` i `index.html` och `test.html`.
   - Lägg till en loggpost **överst** under *Logg*, ta bort din rad under *Pågår nu*, commit och push.
5. **Krockar:** versionsnumret krockar ofta. Den som pushar sist tar nästa nummer. Vid en riktig krock i koden ska bådas ändringar sparas och aldrig skrivas över, och det ska stå i loggposten.
6. **Testa innan du pushar:** kör `node --check` på ändrade js-filer och spela det du ändrat i `test.html`.

## Ansvarsområden

| Område | Huvudansvarig | Filer |
|---|---|---|
| 3D: Kronstad, zoner, modeller, rigg | Muse | `js/14-stad3d.js`, `js/15-zon3d.js`, `startby/`, `zon.html`, `startby.html`, `studio.html` |
| Spellogik: strid, dungeons, bossar, uppdrag, balans, ljud, 2D | Claude | `js/1-grund.js` till `js/12-hudfit.js` (mest `js/11-start.js`) |
| Gemensamt (ändra bara det som behövs) | alla | `index.html`, `test.html`, `version.json`, `BUILD` i `js/10-v11.js`, `README.md`, `LOGG.md` |

Robin bestämmer. Om två ändringar går emot varandra frågar ni Robin.

## Pågår nu

| Vem | Vad | Filer | Sedan |
|---|---|---|---|
| – | – | – | – |

## Kategorier

Varje loggpost får en eller flera kategorier:
`Innehåll` (zoner, dungeons, bossar, uppdrag, föremål) · `Balans` (skada, liv, XP, kostnader) · `Strid` (förmågor, mekaniker) · `3D` · `Grafik 2D` · `UI` · `Ljud` · `Nätverk` (Firebase, multiplayer) · `Buggfix` · `Teknik` (struktur, prestanda, verktyg)

## Logg

Den nyaste posten ligger överst och följer den här mallen:

```
### vNNN · ÅÅÅÅ-MM-DD · Vem
**Kategorier:** …
- Vad som ändrades (en rad per sak, skrivet för någon som inte var med)
- **Att veta:** sådant som påverkar andra (nya globala namn, sparade fält, saker som inte är klara)
**Filer:** …
```

### v147 · 2026-12-08 · Muse
**Kategorier:** 3D, UI
- Samlingsanimationer i 3D, laddningsbar ovanför spelaren och HP-bar över monster.
**Filer:** se commit f7ec9c4

### v146 · 2026-12-08 · Claude
**Kategorier:** Innehåll, Balans, Strid, UI
- En 5-mansdungeon i varje zon: Askgravarna (aska, nivå 5), Rimfrostgrottan (frost, 12), Demonsmedjan (helv, 20), Den begravda pyramiden (oken, 38), Leviatanens grotta (sjunken, 46), Stormtronen (himmel, 54), Eldhjärtat (vulkan, 57) och Isdrottningens krypta (borg, 59).
- Varje dungeon är en labyrint från A till B med 5 bossar. Portalen ligger i värdzonen, ungefär 10 rutor öster och 4 norr om mitten.
- Lore-uppdrag för varje dungeon, även Urskogens hjärta. Uppdraget ges automatiskt i värdzonen och syns i uppdragsloggen och i spårningen.
- Dungeonmonster gör mer skada (målet är 120–210 per träff på en utrustad nivå 35). Skadan skalas med `vdK(nivå)`. Bossarna gör ungefär 1,4 gånger mer.
- Helande förmågor (grpheal, allyheal, hotally, hot, chainheal, nova och target/buff med heal) läker hälften så mycket och kostar 20 % mer mana. Det görs i en wrapper runt `abList`.
- Kill streak: 2x XP vid 100 kills i rad, sedan ett steg per 100 upp till 10x vid 900. Den bryts efter 6,5 s utan träff. Rekordet sparas i `hero.cnt.ksRec` och tre nya prestationer har lagts till (ksrec, ks500, ks900).
- **Att veta:**
  - Dungeonerna ritas i 2D och finns inte med i `OK()` i `js/15-zon3d.js`.
  - Konfigurationen ligger i `VD`, monstertyperna i `VDM`, och `vdz(z)` säger om en zon är en dungeon.
  - Uppdragen sparas i `hero.dgq`. `hero.dq` är de dagliga uppdragen och får inte användas till något annat.
  - Bossmarkeringarna använder Urskogens `UTG`/`urTel`.
**Filer:** `js/11-start.js`, `js/5-grafik.js` (en rad: `dqTrack` i spårningen)

### v145 · 2026-12-08 · Muse
**Kategorier:** 3D
- Urskogens hjärta i 3D med urskogstema, nya djurmodeller och bosstelegrafer (`UTG`) i 3D.
**Filer:** `js/15-zon3d.js`, `startby/zon.js`, `zon.html`

### v144 · 2026-12-08 · Muse
**Kategorier:** 3D, Strid
- Arenan har fått stenmur, läktare med publik och sandtema. Botarna använder klassernas förmågor.

### v143 · 2026-12-08 · Muse
**Kategorier:** UI
- Interaktionsknappen ersätter attackknappen vid fiske, malmådror och avbryt.

### v132–v142 · 2026-12-06 till 2026-12-08 · Muse/Robin
**Kategorier:** 3D, Buggfix, Teknik
- Kronstad är ersatt av 3D-byn. Gamla 2D-staden nås via `?gammalstad=1` och backupen ligger i grenen `backup-fore-kronstad-3d`.
- Alla zoner, raider och monster har 3D-vy, och 3D-karaktären har utrustning, animationer och spells.
- Arena 1 mot 1 och Lagarenan i 3D, med namngivna spawnkonstanter (`AR_SPAWN_W`/`AR_SPAWN_E`).
- Kollisionen har gjorts om (`blockedN`) så att man glider längs väggar och inte fastnar i hörn.
- Gamepad-fel (Backbone i Safari) stoppar inte längre `update()`. WebGL-härdning och 3D-diagnos i Safari.
- Nidhögg är drakboss med raidintro i 3D, och drakmodellen kraschar inte längre.
- Mörkervalv Studio (`studio.html`) har lagts till.

### v88–v131 · 2026-11 till 2026-12-03 · Claude
**Kategorier:** Innehåll, Strid, Ljud, UI, Balans
- Bossar: Hakkar-mekaniker och torch-raid som inte går att solo.
- Lore: animerad intro med Robins inspelade röst (`lore/1–8.mp3`) och en ny berättelse i 22 kapitel från Kronstad till Nidhögg.
- Ljud: ny ljudmotor (AUD).
- Grafik och karaktär: världskarta i WoW-stil, Nidhöggs huvud som trofé och paladinens förmågor med VFX.
- Strid: buff- och debuff-ikoner, roll-crit, block på R, sköldar och raritetsfärger.
- Arena: Arena 1 mot 1 med en AI-bot som speglar spelarens utrustning och stats.
- Dungeon: Urskogens hjärta (v131).

# Mörkervalv

> **Jobbar du i koden?** Läs och skriv i [`LOGG.md`](LOGG.md): regler, vem som gör vad just nu och en logg över alla versioner.

Ett Diablo-likt MMORPG för mobilen som spelas direkt i webbläsaren. Spelet ligger på GitHub Pages och använder Firebase för inloggning, sparning och onlinespel.

## Filer
- `index.html`, `js/` – spelet
- `firebase-bridge.js` – kopplar spelet till Firebase (inloggning, Firestore, Realtime Database)
- `firebase-config.js` – projektets Firebase-nycklar och vem som är GM
- `firestore.rules`, `database.rules.json` – säkerhetsregler att klistra in i Firebase-konsolen
- `version.json` – höj `v` när en ny version läggs ut, så får spelarna uppdateringsrutan

## Ny version
1. Byt ut filerna i `js/` och `index.html`.
2. Höj `v` i `version.json` (samma siffra som `BUILD` i spelet) och skriv gärna en kort `note`.

## Kronstad i 3D (js/14-stad3d.js)
I zonen `stad` ligger startbyn (`startby.html?inb=1`) som ett lager över spelet. Spelets egna system används oförändrade: när 3D-hjälten står vid ett stånd, en port eller en dörr flyttas spelets position `P` till samma plats i den gamla kartan, så att knappen, panelerna, portarna och dörrarna fungerar som förut. Platserna står i `startby/stationer.json` och genereras av `startby/skapa.py` (stånd, waypointsten, anslagstavla, Hall of Fame, raidportal, dörrar).
- Gamla 2D-staden: `?gammalstad=1`. Backup före ändringen: grenen `backup-fore-kronstad-3d`.
- Andra spelare i staden ritas som paladiner med namnskylt i 3D, och din 3D-position skickas (omräknad till gamla kartans koordinater) så att de ser dig, även i gamla 2D-läget.
- Begränsningar: NPC-prat och monster i den gamla kartan syns inte i 3D-läget; alla klasser visas som paladinen; ingen strid i staden.
- Under duell och PvP följer spelets position 3D-hjälten (i stället för att fästas vid stånd), så att striden räknar på din riktiga plats. Presensen skickas ~18 ggr/s i 3D-läget för lägre fördröjning.
- Tangenter WASD/pilar styr 3D-hjälten; övriga tangenter skickas vidare till spelet. Slag-knappen skickar slag till 3D-hjälten.

## 3D-zoner (js/15-zon3d.js, zon.html, startby/zon.js)
Glödängarna (`aska`), Lagarenan (`larena`) och Arena 1 mot 1 (`ar1:*`, Kolosseum med grindar, nedräkning och STRID-text) ritas i 3D: terrängen byggs i webbläsaren ur zonens egna rutnät (`Z.M`), monstren är 3D-modeller (skelett, vandöd, gast; `startby/mob_*.glb`, genereras av `skapa.py`) och hjälten/andra spelare är paladiner. Spelet styr fortfarande allt (rörelse, strid, plundring, portar); `zon.html` är en ren vy i en iframe som släpper igenom alla pekhändelser. Skadesiffror och monstrens livsmätare visas som etiketter. Andra zoner är oförändrade 2D. Gamla läget: `?gammalstad=1`.
Den gamla 2D-skinnen för Kronstad (13-lagpoly.js) är borttagen; Kronstads 2D-karta finns kvar bara som osynlig logik bakom 3D-byn (stationer, portar, dörrar). Backup: grenen `backup-fore-kronstad-3d`.

## Karaktären i 3D (startby/rig.js)
Byn och zonerna delar samma rigg (`MVRIG`): spring (vapnet i ena handen vid sidan), slag (ena foten fram, framåtlut, svep; klasserna 1h, dagger, 2h, staff, bow), rekyl när man blir träffad, och utrustning ur spelets `lkFull()`:
- vapen (`Svärd/Yxa/Klubba/Dolk/Båge/Stav/Glaiv` → `startby/vapen_*.glb`), sköld (`sh` 1–7), rustningsfärg (Pansar/Brynja/Läder/Klädnad), hjälm (Hjälm/Huva/Spetshatt) och raritetsfärg (0–4) på kantyta, ring och horn.
- Andra spelares utrustning ritas ur `q.lk`.
Zonerna ritar dessutom spelets effekter (ring, båge, smäll, stråle, pelare, skott), träfffunken och röd blixt när du blir träffad. Modellerna genereras av `startby/skapa.py`.

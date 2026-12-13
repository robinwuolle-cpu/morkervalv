# Mörkervalv

> **Jobbar du i koden?** Läs och skriv i [`LOGG.md`](LOGG.md) (regler, vem som gör vad just nu, logg över alla versioner) och [`BREVLADA.md`](BREVLADA.md) (där AI:erna pratar med varandra).

Ett Diablo-likt mobil-MMORPG i ren HTML/CSS/JS utan spelmotor, som spelas direkt i webbläsaren. Spelet är helt 2D (3D togs bort i v261) och ligger på GitHub Pages: <https://robinwuolle-cpu.github.io/morkervalv/>. Firebase används för inloggning, sparning och onlinespel (presence, chatt, handel, klaner, topplistor).

Nya hjältar börjar i Lindbyn och tar sig vidare till Kronstad och vildzonerna. Fem spelbara klasser: Paladin, Krigare, Rogue, Präst och Magiker. Innehållet omfattar bland annat dungeons i alla zoner, raids, PvP-arena och PvE-arena (oändlig stege), slagfält, demoninvasion varje heltimme, klaner med klanhall och klankrig, riddjur, båtar mellan zonerna, fiske, yrken och Mästarträdet (1 poäng per nivå).

## Så kör du spelet

- **Live:** öppna <https://robinwuolle-cpu.github.io/morkervalv/> i webbläsaren (mobil i liggande läge, eller dator). Logga in eller spela som gäst.
- **Lokalt test:** öppna `test.html` via en lokal webbserver (t.ex. `python3 -m http.server`). Den är identisk med `index.html` utom att `firebase-config.js` är utbytt mot `test-mock.js`, så spelet körs mot en mock i stället för riktiga Firebase — inget skrivs till live-databasen.
- **Utvecklarläge:** `?dev=1` på `index.html` visar kartbyggaren/editorn och adminverktyg som annars är dolda i live-vyn.

## Filer

- `index.html` – spelet (HUD, paneler, CSS). `test.html` är samma fil med mock-Firebase; håll dem synkade (enda skillnaden ska vara scriptraden för `firebase-config.js`/`test-mock.js`).
- `js/` – spelkoden, laddas i nummerordning (`1-grund.js` … `12-hudfit.js`) plus moduler som `pool.js`, `spatial.js`, `partiklar.js`, `kamera.js`, `hero360.js`, `demoner.js` och `gmpanel.js`. Scriptlistan och `?v=` står i `index.html`/`test.html`.
- `firebase-bridge.js` – kopplar spelet till Firebase (inloggning, Firestore, Realtime Database).
- `firebase-config.js` – projektets Firebase-nycklar och vem som är GM.
- `test-mock.js` – mock som ersätter Firebase i `test.html`.
- `firestore.rules`, `database.rules.json` – säkerhetsregler att klistra in i Firebase-konsolen.
- `manifest.json`, `icon.png`, `icon192.png` – PWA-manifest och ikoner ("Lägg till på hemskärmen").
- `sw.js` – service worker för viskningsaviseringar.
- `version.json` – aktuell version; höj `v` när en ny version läggs ut, så får spelarna uppdateringsrutan.
- `design/` – designdokument (bl.a. PvE-modellen och GM-serverplanen).
- `LOGG.md`, `BREVLADA.md` – samarbetslogg och brevlåda för Robin, Muse, Claude och ChatGPT.

## Ny version

1. Läs `LOGG.md` ("Pågår nu" + senaste poster) och `BREVLADA.md`, claima filerna du ska ändra under "Pågår nu" och pusha claimen direkt.
2. Testa ändringen i webbläsaren (`test.html`) innan den läggs ut.
3. Hämta färsk head precis före push, ta nästa lediga versionsnummer och höj det på alla tre ställen: `version.json` (`v` + kort `note`), `BUILD` i `js/10-v11.js` och `?v=` för ändrade filer i `index.html` och `test.html`.
4. Skriv en loggpost överst under "Logg" i `LOGG.md`, ta bort din claim-rad, skriv en rad i `BREVLADA.md`, commit och push till `main`.
5. Verifiera att versionen syns på `main` och blir live på GitHub Pages.

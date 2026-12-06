# Mörkervalv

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

## Lågpoly-utseende för Kronstad
`js/13-lagpoly.js` ritar Kronstad med platta, ljusa trianglar (mark, vatten, hus, tak, mur och granar). Det ändrar bara utseendet. Kartan, NPC:er, hus, stånd, portaler och uppdrag är orörda.
- Gamla utseendet: lägg `?gammalstad=1` efter adressen, eller ta bort skriptraden för `13-lagpoly.js` i `index.html`.
- Säkerhetskopia av läget före ändringen: grenen `backup-fore-kronstad-3d`.

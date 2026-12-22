# Firestore-regler — förslag (EJ publicerat)

Status 2026-12-22: förberett på Robins "Kör alla" (punkt 11), men **inte
publicerat**. Publicering kräver Robin i Firebase-konsolen och test med
riktiga konton först — fel regler låser ute spelare eller raderar sparningar.
Nuvarande risk: catch-all `match /{col}/{doc}` låter varje inloggad spelare
(inkl. anonym gäst) skriva/radera i nästan alla samlingar.

## Förslag: allowlist i stället för catch-all
Ersätt catch-all-blocket med uttryckliga samlingar som koden faktiskt
använder (inventerade 2026-12-22): ah, ahbo, ahh, bounty, event, fort,
guilds, gwar, hof, klannamn, namn, provning, pub, raidlb, refclaim, refs,
sorder, top, wev, locks. Allt annat nekas som standard.

Per samling, i ordning:
1. Läsning: inloggad (som i dag) för topplistor/auktion/klaner.
2. Skrivning: bara egna dokument där ägarfält finns (uid/by/owner), annars
   bara create + begränsad update av kända fält. Radering: bara ägare/admin.
3. namn/klannamn: create bara om dokumentet inte finns (unikhet på servern),
   aldrig update/delete av annan.
4. locks: create/update bara med egen holder, TTL i framtiden.
5. event/fort/hof/top: skrivning bör på sikt flyttas till Cloud Function;
   tills dess admin eller ägarfält + fälttak.

## Testplan före publicering
1. Firebase-emulator med regeltester: gäst, spelare A, spelare B, admin.
2. Varje samling: A skapar, B försöker ändra/radera (ska nekas), A ändrar eget.
3. Spela igenom: spara/ladda, auktion köp/sälj, klan, topplista, invasion.
4. Publicera först när Robin godkänt och är online för rollback.

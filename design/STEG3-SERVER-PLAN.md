# Steg 3 · Server-sidan · plan (Claude, 2026-12-11)

Status: **VILANDE** (Robin 09:52: skippa allt som kräver honom i Firebase). Det som gick utan konsolen är gjort i v365: identitetskontroll i bryggan, fail-closed veckolås via befintliga `raidlock`-regeln, raidbelöning en gång per boss och vecka, avsändarkontroll för raidmekaniken. Resten nedan väntar.

Bas: main efter v364 (9d85c7a). Bygger på fynden i BREVLADA #95–#98.

---

## 0. Ärlig utgångspunkt

Spelet är **klient-auktoritativt**: striden, loot och hjälten räknas i spelarens webbläsare. Hjälten sparas som en enda JSON-text (`data/users/{uid}/…` med `{hero:"\u0001J{…}"}`), så Firestore-regler kan inte se inuti den.

Det betyder:
- **Det går att stänga:** identitet, dubblering via handel och AH, belöningar som ska komma en gång per vecka, rating och ära, samt vem som får skriva vilka samlingar.
- **Det går inte att stänga utan att flytta hela striden till en server:** att en fuskare hittar på loot från monster, eller påstår att han dödade en boss. Det kan vi bara begränsa med tak, rimlighetskontroller, veckolås och logg.

Planen siktar på det första och begränsar det andra.

---

## 1. Faser (i byggordning)

Varje fas är en egen version och styrs av en **flagga** i `meta/flags`, till exempel `{srvTrade:1}`. Klienten använder den nya vägen bara när flaggan är på, och annars den gamla. Det gör att varje fas kan slås av direkt (se avsnitt 5, Rollback).

### Fas A · Identitet i RTDB (fynd 3, del av 5) – inga Cloud Functions behövs
- **Regel:** en händelse i `ev/$topic/$id` måste ha `p` = en egen peer, alltså `root/rooms/$room/peers/{p}/by === auth.uid`. Då kan ingen skicka i någon annans namn.
- **Bryggan** skriver ett okodat fält `z` (zon) på peer-noden.
- **Regel:** boss-mekanikämnena (`hksr`, `hkih`, `hrk` med flera) kräver att avsändarens peer har `z` = raidzonen. De kräver också en cooldown per uid och ämne via noden `rl/{uid}/{topic}`. Den skrivs atomiskt tillsammans med händelsen (multi-path update) och kräver `now - förra >= N ms`.
- **Klient:** `emit` för de begränsade ämnena går via `update()` med båda sökvägarna. Mottagarna använder `m.by` (uid) som sann identitet där det spelar roll.
- **Risk:** låg. Det är bara regler plus en liten ändring i bryggan.

### Fas B · Firestore-regler per samling + admin på servern (fynd 6, 8)
- Catch-all-regeln `match /{col}/{doc}` tas bort. Varje samling får en egen regel. Utkast:

| Samling | Läs | Skriv |
|---|---|---|
| `data/users/{uid}/…` | ägaren | ägaren tills Fas D, därefter **bara servern** |
| `meta`, `maps` | alla (`meta/admins` bara admin) | admin |
| `errs` | admin | `create` för inloggad, storlek begränsad |
| `raidlock`, `lock/*`, `ledger/*` (nya) | ägaren | **bara servern** |
| `top`, `raidlb`, `hof` | alla inloggade | eget dokument-id (`uid…`), fält och gränser kontrolleras, eller servern |
| `ah`, `ahbo`, `ahh` | alla inloggade | **bara servern** (Fas C2), `ahh` via servern |
| `guilds`, `gwar`, `fort` | alla inloggade | medlemmar och ledare enligt fält i dokumentet (`members` innehåller uid), annars servern |
| `sorder` | alla inloggade | skaparen och den som tagit ordern |
| `pub`, `refs`, `refclaim`, `bounty`, `event`, `wev` | alla inloggade | per samling: skapare-uid i dokumentet, bara `create` där det räcker |
| `locks/*` (bryggans `acquire`) | inloggad | inloggad, men bara fälten `h` och `u` med `u <= now + 60 s` |

- **Admin:** sätts som custom claim `admin:true` av funktionen `setAdmin`. Den får bara anropas av robinwuolle@gmail.com eller en befintlig admin. Reglerna läser `request.auth.token.admin`. `meta/admins` läses inte längre av alla, och `canEdit()` i klienten läser claimet.

### Fas C · Cloud Functions för ekonomin (fynd 1, 2, 4, 9)
Alla skriver till hjältedokumentet på servern i en **transaktion** och ökar `rev`. Server-ägda fält ligger i ett separat dokument, `data/users/{uid}/srv/{heroId}`. Det gäller valvorber, Raidessens, ära, rating, lås och en handelslogg.

- **C1 Handel:** `tradePropose`, `tradeAccept` och `tradeCommit`.
  - Båda klienterna skickar sitt erbjudande, alltså föremåls-id och guld, till servern.
  - Servern kontrollerar att föremålen finns i den **sparade** väskan hos respektive hjälte och att guldet räcker.
  - Byte sker atomiskt i båda dokumenten. Föremålens id läggs i `ledger/moved/{itemId}` så att samma id inte kan dyka upp igen hos givaren.
- **C2 Auktionshuset:** `ahList`, `ahBuy`, `ahCancel` och `ahCollect` med deposition på servern.
  - Det är samma dubbleringsrisk som vid handel.
  - Dessutom kan i dag vem som helst skriva om andras annonser.
- **C3 Raidbelöning:** `claimRaid({boss, df})`.
  - Varje spelare hämtar **sin egen** belöning, så ledaren kan inte dela ut åt andra.
  - Låset `uid_hero_boss_vecka` skrivs i samma transaktion som belöningen. Låset är **fail-closed**, alltså ingen belöning om låset inte gick att skriva.
  - "Bevis" för kill: servern skrev en session när fighten startade (`raidPull`). Spelaren måste stå i sessionen, och det måste ha gått minst N sekunder sedan start.
  - Gäller raidbossarna, Nidhögg, Morgrim/Avgrundsporten (valvorber) och Raidessens (v329, som i dag är helt lokal).
- **C4 PvP:** `duelOpen`, där båda godkänner och servern skapar en match.
  - `duelResult` kräver förlorarens egen rapport, eller båda.
  - Lagrating går samma väg.
  - `pvpKill`: offret rapporterar sin död, och servern ger ära till dödaren. Tak per par och dag, och fallande ära vid upprepning.
  - Rating och ära ägs av servern.

### Fas D · Sparning via servern (fynd 7)
- `save()` anropar `saveHero({id, hero, rev})` ungefär var 30:e sekund och vid viktiga händelser. Den lokala backupen i localStorage är kvar.
- Servern:
  - Kastar sparningen om `rev` är gammal, till exempel efter en handel. Klienten får då serverns hjälte och läser in den igen.
  - Skriver alltid över server-ägda fälten med sina egna värden.
  - Kontrollerar rimlighet: nivå/XP/paragon ≤ tak, guldökning ≤ tak × tid sedan förra sparningen, inga föremåls-id som redan har flyttats, och föremålsnivå och värden inom vad `mkItem` kan ge.
  - Vid fel **klipps** värdet ned till taket och skrivs i `audit/`. Ärliga spelare ska aldrig få något förstört.
- När Fas D är på blir `data/users/**` skrivskyddat för klienten.
- **Migrering:** den första `saveHero` tar den sparade hjälten som utgångsläge (`rev:0`). Inget skrivs om i förväg.

### Fas E · Raidmekanik (fynd 5)
- Fas A ger kontroll av avsändaren, krav på att stå i raiden och en cooldown.
- Full validering av mekanikerna på servern kräver en auktoritativ bossimulering. Det ingår **inte** i steg 3, och jag föreslår att det skjuts till senare.

---

## 2. Teknik
- `functions/` (Node 20, `firebase-functions` v2, `firebase-admin`), region **europe-west1**, samma som RTDB.
- Alla funktioner är callable (`onCall`), kräver `auth`, kontrollerar indata med egna enkla scheman, och är idempotenta med `reqId`.
- Bryggan får `caps.fn(name)`, som är `httpsCallable` via `firebase-functions.js` från samma CDN som resten.
- **Test:**
  - Ren logik testas med enhetstester i Node, här.
  - Regler och funktioner testas mot **Firebase Emulator** i GitHub Actions, där npm och Java fungerar.
  - Klientflöden testas i probe och test.html med en utökad `test-mock.js`, där callables kör samma logik i processen.
  - Dessutom två riktiga webbläsare mot emulatorn i CI.

## 3. Kostnad (Blaze, uppskattning)
- 20 spelare × 4 h/dag ger cirka 300 000 anrop/månad, och gratiskvoten är 2 miljoner.
- Läsningar och skrivningar i Firestore ryms i stort sett i gratisnivån.
- **Förväntat:** 0 kr. Jag föreslår ändå ett budgetlarm på 50 kr/månad.

## 4. Det Robin behöver göra i konsolen (sammanfattning – exakta klick per fas när fasen är klar)
1. Kontrollera eller byta till **Blaze-planen** och lägga in ett budgetlarm. Cloud Functions kräver Blaze.
2. Göra en **backup** av Firestore (Import/Export) före Fas B.
3. Välja deployväg för Functions:
   - **(Rekommenderat) GitHub Actions:** du skapar en tjänstkontonyckel en gång och lägger den som hemlighet i repot. Därefter trycker du "Run workflow" när en fas är godkänd.
   - **Eller** Firebase CLI på din dator.
4. Klistra in regler, RTDB och Firestore, och trycka **Publicera** per fas.
5. Godkänna varje version och flaggan i `meta/flags`.

## 5. Rollback
- **Klient:** flaggan av i `meta/flags`, så används den gamla vägen direkt. Ingen ny version behövs.
- **Regler:** den föregående regelfilen sparas som `firestore.rules.prev` och `database.rules.prev.json`. Klistra in den och publicera.
- **Functions:** kan ligga kvar avstängda (flaggan av). Inga data skrivs om, eftersom servern bara lägger till fält (`rev`, `srv/`).
- **Hjältar:** backup från steg 4.2, och spelarnas localStorage-backup finns kvar.

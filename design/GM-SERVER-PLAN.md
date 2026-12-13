# GM-panel: vad som kräver serverstöd (steg 6, 2026-12-13)

GM-panelen (`js/gmpanel.js`) bygger vidare på befintligt GM-system.
Det här dokumentet beskriver exakt vilka funktioner som **inte** är
aktiverade, varför, och vad Robin behöver besluta/göra i Firebase för
att aktivera dem säkert. Ingenting här är deployat: inga Firebase-regler
är ändrade och inga Cloud Functions finns ännu.

## Principen

En klientflagga (`isAdmin()`/`canGM`) räcker för att **visa** panelen,
men inte för att **tvinga** något på en annan spelare. Allt som en
annan spelares klient applicerar kan en fuskare förfalska om servern
inte verifierar avsändaren. Därför:

- **Aktiverat nu** (befintliga mönster, oförändrad säkerhetsnivå):
  - Spelarlista, inspektera, teleportera *dig själv* till en spelare.
  - Befintliga adm-kommandon via RTDB-rummet `adm` (kalla hit, kicka,
    läk, ge guld, sätt nivå, annons). Mottagaren kräver att avsändarens
    uid finns i `meta/admins` (ADMU). De loggas nu också i `gmlogg/`.
  - Invasionsbelöningar via `/invasion` (`gminv/<uid>_<hjälteid>`-
    dokument som mottagaren applicerar idempotent med stigande `rev`,
    fungerar offline, loggas i `gmlogg/`).
  - Allt som bara rör GM:en själv eller GM:ens egen klient: belöningar
    till sig själv, lokala testmonster, lokalt väderoverride,
    Monster/Spell-editor (lokalt testläge), simulatorer, prestanda.
- **Låst i UI, ej aktiverat** (kräver server nedan):
  - Mute / ban / unban av en annan spelare.
  - Återuppliva en annan spelare.
  - Teleportera en annan spelare till en vald punkt/zon.
  - Ge föremål, riddjur, titlar eller EXP till en annan spelare.
  - Starta/avsluta demoninvasionen globalt, globalt väder/tid.

## Varför de låsta inte kan göras i klienten

1. **Mute/ban** måste gälla även om spelaren laddar om, byter hjälte
   eller ignorerar klientkoden. En flagga i spelarens egen save kan
   spelaren själv ta bort. Bannet måste kontrolleras av servern vid
   inloggning/chatt, inte av den bannades klient.
2. **Belöningar till andra** (föremål/mount/titel/EXP) skrivs i dag av
   mottagarens egen klient till den egna saven. Om GM:ens klient fick
   skriva ett "ge X"-dokument som mottagaren applicerar, kan vem som
   helst skriva samma dokument till sig själv — så länge
   Firestore-reglerna inte begränsar skrivningen till admins **och**
   reglerna faktiskt är deployade. Samma gäller i dag för `gminv`:
   reglerna finns förberedda men gäller live först när Robin deployar
   dem (se kommentaren i `js/demoner.js`).
3. **Teleportera/återuppliva andra** via RTDB `adm` skulle utöka den
   befintliga ytan: mottagaren litar på att `m.by` är avsändarens
   verkliga uid. Det bygger på RTDB-reglerna för peer-noderna
   (skriv bara din egen nod). Innan fler tvångskommandon läggs till
   bör den kedjan verifieras server-side (se nedan).
4. **Global invasion/väder/tid** är deterministiska från klockan
   (`evOn`/`evZone`/`weather`), samma för alla klienter utan synk.
   En global start/stopp kräver ett serverägt tillståndsdokument som
   alla klienter läser — och som bara admins kan skriva.

## Vad som krävs i Firebase (Robins beslut + konsol)

### A. Admin-claim (grunden för allt annat)

I dag är admin = uid i Firestore-dokumentet `meta/admins` (ADMU) eller
`canGM` (e-post i `MV_ADMINS` via `firebase-bridge.js`). För server-
verifiering bör admin i stället vara en **custom claim** på
Firebase Auth-kontot (`admin: true`), satt med Admin SDK. Då kan både
Firestore-regler, RTDB-regler och Cloud Functions kontrollera
`request.auth.token.admin == true` utan att lita på ett dokument som
klienter kan skriva.

Robin behöver: köra ett litet Admin SDK-skript (eller be om det) som
sätter claimen på Robins (och ev. fler admins) uid, en gång.

### B. Firestore-regler (deploy i konsolen)

Minst dessa begränsningar, utöver dagens regler:

- `gminv/{id}`, `gmlogg/{id}`: skriv bara om admin-claim; läs bara
  ägaren (`resource.data.uid == request.auth.uid`) resp. admin.
- `meta/admins`: skriv bara admin (i dag kan en admin-klient skriva;
  utan deployade regler kan i värsta fall vem som helst).
- Nya samlingar för serverfunktionerna nedan: `gmact/` (åtgärder),
  `bans/` (mute/ban), `event/gm` (global invasion/väder): skriv bara
  via Cloud Functions (klientskrivning nekad helt), läs enligt behov.
- Hjältesaves (`data/users/{uid}/...`): bara ägaren — redan förutsatt,
  men verifiera att catch-all-regeln som tillåter inloggade att skriva
  nästan allt (känd kritisk anmärkning från kodgranskningen) är borta.

Robin behöver: klistra in/deploya reglerna i Firebase-konsolen
(Firestore → Rules, RTDB → Rules) och bekräfta att de är live.
**Detta är det viktigaste steget** — det gör även befintliga
`gminv`/`gmlogg`/`meta/admins` säkra på riktigt.

### C. Cloud Functions (en callable per åtgärd)

En HTTPS-callable funktion `gmAction` räcker, med server-side kontroll
i varje gren:

1. Verifiera `context.auth.token.admin === true`, annars avvisa.
2. Validera åtgärd + mål + belopp mot vitlistor/tak (t.ex. guld ≤
   1 000 000, EXP ≤ en nivå, föremål ur samma katalog som `/drop`).
3. Utför skrivningen med Admin SDK:
   - **Belöningar till andra:** skriv `gmact/<uid>_<hjälteid>` med
     absolut läge + stigande `rev` (samma mönster som `gminv`);
     mottagarens klient applicerar idempotent. Alternativt skriv
     direkt i mottagarens save med transaktion (kräver att saven inte
     samtidigt skrivs av spelaren — `gmact`-mönstret är säkrare).
   - **Mute/ban/unban:** skriv `bans/<uid>` `{muteUntil, banUntil,
     reason, by, t}`. Klienten läser sitt eget dokument vid inloggning
     och blockerar chatt/inloggning i UI — men den verkliga spärren är
     att chatt-/presence-skrivningar i RTDB-reglerna nekas för
     bannade uid:n (regeln slår upp `bans/` via Admin SDK-spegeln i
     RTDB, t.ex. `bans/<uid>` som bara functions skriver).
   - **Teleportera/återuppliva andra:** skriv `gmact`-dokument med
     `{cmd:'tp'|'revive', z, x, y, rev}`; mottagaren applicerar.
     Eftersom bara functions kan skriva `gmact` kan det inte förfalskas.
   - **Global invasion/väder:** skriv `event/gm` `{invForce:{z,until},
     wx, by, t}`; klienterna läser det och låter det vinna över
     klockans deterministiska val. Kräver en liten klientändring i
     `evOn/evZone/weather` när funktionen aktiveras.
4. Logga varje åtgärd i `gmlogg/` server-side (uid, tid, mål, åtgärd,
   belopp) — loggen kan då inte förfalskas eller hoppas över.

Robin behöver: Firebase-projektet på Blaze-plan (Cloud Functions
kräver det), deploya funktionerna (`firebase deploy --only functions`)
och säga till så kopplas panelens låsta knappar till `gmAction`.

### D. RTDB-regler för befintliga adm-kommandon

Verifiera att peer-noderna i RTDB bara kan skrivas av ägaren
(`auth.uid === $uid`) så att `m.by` i `adm`-rummet verkligen är
avsändaren. Om det inte går att garantera bör även kalla/kick/guld/
nivå flyttas till `gmact`-mönstret ovan och `adm`-rummet stängas för
tvångskommandon.

## Rekommenderad ordning

1. **Deploya Firestore/RTDB-reglerna** (B + D) — säkrar det som redan
   finns (`gminv`, `gmlogg`, `meta/admins`, saves). Ingen kodändring.
2. **Admin-claim** (A) på Robins uid.
3. **Cloud Function `gmAction`** (C) + koppla panelens låsta knappar.
   Då aktiveras mute/ban/unban, återuppliva/teleportera andra,
   belöningar till andra och global invasion/väder.

Tills dess förblir knapparna låsta i panelen med hänvisning hit.

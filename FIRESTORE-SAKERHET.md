# Firestore-säkerhet (Robin punkt 2, 2026-12-23)

## Problemet

De gamla reglerna hade en catch-all sist:

```
match /{col}/{doc} {
  allow read: if signedIn();
  allow write: if signedIn() && !(col in ['meta','maps','errs','data',…]);
}
```

Varje inloggad spelare — även en anonym gäst — kunde alltså skriva över
eller radera nästan alla delade dokument: andras topplisteposter,
auktionsannonser, klaner, namnregister, beställningar. Det var den
kritiska anmärkningen från kodgranskningen.

## Vad som är gjort (lokalt, ej publicerat)

- `firestore.rules`: explicit regel per samling (alla 28 samlingar koden
  använder), ingen catch-all, allt annat nekas. Ägarbindning där det går:
  hjältar (`data/users/{uid}`), raidlock/gminv/invstat/provning (id-prefix),
  topplista/hjältesida/värvning (nytt `u`-fält = uid, sätts av klienten),
  namn/klannamn (`o`), auktionshus (säljaren raderar, köparen får bara
  markera såld), köpordrar (bara f 0→1), smidesbeställningar (bara
  open→klar för smeden), lås (hållarbindning + utgångstid), klaner
  (ägarfältet låst, namnbyte/radering bara ägaren). Delade räknare
  (event/fort/hof/wev/raidlb/gwar/ahh/bounty) kan skrivas av inloggade
  men inte raderas av andra än admin.
- `database.rules.json` (RTDB): roten nekar uttryckligen, peer/event
  ägarbindning som förut plus storlekstak (30 000 tecken) på presence-
  och event-payload.
- Klient: `u:uid` tillagt i topWrite (3-strid), pubWrite (10-v11),
  refs/refclaim (9-v10). Gamla dokument utan `u` får skrivas över en
  gång av ägaren och claimas då — ingen migration behövs.
- `verktyg/firestore-regeltest.mjs`: 58 kontroller (samling↔regel,
  ingen catch-all, nyckelspärrar, RTDB). Kör `node verktyg/firestore-regeltest.mjs`.

## Vad testet inte bevisar

Det finns ingen Firebase-emulator i den här miljön (kräver Java +
firebase-tools), så reglerna är **inte** körda mot riktiga Firestore.
Statiskt test + genomläsning är beviset hittills. Innan publicering:
testa fallen nedan i Firebase Console → Firestore Database → Rules →
**Rules Playground** (simulera som inloggad användare med valfri uid,
t.ex. `alice`, och dokument som redan finns med fälten nedan).

| # | Simulera | Förväntat |
|---|----------|-----------|
| 1 | get `data/users/bob/roster` som alice | Nekas |
| 2 | set `top/h123` `{u:'bob',l:60}` som alice | Nekas |
| 3 | set `top/h123` `{u:'alice',l:60}` som alice | Tillåts |
| 4 | delete `ah/x` där dokumentet har `s:'bob'` som alice | Nekas |
| 5 | update `ah/x` (`s:'bob',sold:0,p:100`) → `sold:1,b:'alice'` | Tillåts |
| 6 | update samma men `p:1` | Nekas |
| 7 | delete `guilds/g1` där `o:'bob'` som alice | Nekas |
| 8 | update `guilds/g1` med `o:'alice'` (ägarbyte) | Nekas |
| 9 | set `raidlock/bob_hero_2026w52` som alice | Nekas |
| 10 | update befintlig `raidlock/alice_…` som alice | Nekas |
| 11 | set `gminv/alice_h1` som alice (ej admin) | Nekas |
| 12 | set `vad-som-helst/x` som alice | Nekas (ingen catch-all) |
| 13 | set `namn/robins-namn` `{o:'alice'}` när dokumentet har `o:'bob'` | Nekas |

## Robins steg (bara du kan göra detta)

1. Firebase Console → ditt projekt → **Firestore Database → Rules**.
2. Klistra in hela `firestore.rules` från repot, **Publish**.
3. **Realtime Database → Rules**: klistra in `database.rules.json`, Publish.
4. Starta spelet, logga in som vanligt, kolla att hjälten laddas,
   auktionshuset/topplistan/klanen fungerar. Fel i konsolen
   (`permission-denied`) = någon regel är för snäv — säg till så justerar vi.
5. Ordning spelar roll: publicera gärna reglerna **efter** att klienten
   med `u`-fälten är live (annars nekas toppliste-/hjältesideskrivningar
   från gamla klienter tills de laddar om — ofarligt, de skrivs om senare).

## Kvarvarande risker (ärligt)

- **Klanbank/-guld**: medlemskartan i `guilds` sparas som JSON-text
  (bryggan), så regler kan inte se vem som är medlem. En inloggad
  främling kan fortfarande skriva klanens bank/guld (men inte byta
  ägare, namn eller radera klanen). Riktig fix: medlemsdokument
  `guilds/{id}/mem/{uid}` som reglerna kan slå upp + klientändring vid
  gå med/lämna/sparka. Eget steg, kräver Robins beslut.
- **Delade räknare** (invasion/Nilriket/fort/HoF/raidtopplista/krig/
  pris på huvudet): en gäst kan förfalska ett värde (t.ex. sätta sig
  som fortägare) men inte radera. Riktig fix: Cloud Functions som enda
  skrivare — serverdelen som vilar sedan steg 3 (kostnad/Blaze-beslut
  hos Robin, se GM-SERVER-PLAN).
- **Egen hjälte**: spelaren äger sin save och kan fuska med egna
  värden (guld/nivå) — det stoppar inga regler, bara servervalidering.
- Admin = e-postlista + `meta/admins`. Custom claim (`admin: true`)
  vore starkare (GM-SERVER-PLAN punkt A) men kräver Admin SDK-skript.

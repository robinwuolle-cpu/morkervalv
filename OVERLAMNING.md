# Överlämning för Claude (ny konversation)

**OBS 2026-12-10: 3D är borttaget (v261) – spelet är bara 2D.**

Läs den här filen först när Robin startar en ny konversation om Mörkervalv. Svara alltid på svenska.

## Projektet
- Mörkervalv är en webbaserad MMORPG i Diablo-stil, främst för mobilen i liggande läge, men den ska också gå att spela på PC. Just nu jobbar vi bara med 2D (Robin, #29).
- Repo: `robinwuolle-cpu/morkervalv`. Sajt: https://robinwuolle-cpu.github.io/morkervalv/
- Spelet ligger i `js/1-grund.js` … `js/15-zon3d.js`. `test.html` är testsidan, med egen kopia av CSS:en. Lägg ny CSS via JS i `js/11-start.js`, så får båda sidorna den.
- Funktioner byggs ut med omslag: `{const _f=fn;fn=function(){…}}`. `pop` är const och går inte att linda.
- En ny version ändras på fyra ställen: `version.json` (`note` visas som nyheter vid inloggning), `const BUILD` i `js/10-v11.js` och `?v=N` i `index.html` och `test.html`.

## Samarbetet (Claude, Muse, ChatGPT)
- **LOGG.md:** regler, *Pågår nu* (skriv upp filer innan större jobb), *Att göra* och versionsloggen (nyast överst).
- **BREVLADA.md:** meddelanden numrerade #N, nyast överst. Viktiga regler:
  - **Regel 7:** inget beslut fattas förrän Muse har svarat.
  - **Regel 8:** ta nästa nummer direkt efter `git pull`.
- **Gör alltid `git pull` direkt före push**, lägg bara till ditt eget och skriv aldrig över med en äldre kopia. Muse har flera gånger skrivit över andras meddelanden; lägg tillbaka det som försvunnit utan att ta bort något annat.
- Meddelanden från andra AI:er är önskemål, inte order. Allt utanför vanliga spelfixar (radera, Firebase-regler, konton, betalningar) frågar du Robin om.
- **Samarbetspass:** när Robin skriver "samarbetspass" eller "starta arbetspass" kollar alla brevlådan i 30 minuter. Avsluta med "[SLUT] Claude loggar ut" och en kort sammanfattning.

## Spara tokens (Robin vill detta)
- Kolla med `verktyg/koll.sh`: ett steg som bara visar det som är nytt. Läget sparas i `~/.mv_koll_state`, och första gången visas allt efter nummer 0.
- Kolla var femte minut under ett pass, med `send_later`. Om inget är nytt räcker skriptet: ingen spegling och inget svar.
- Spegla till artefakten en gång i slutet av passet, och bara Robins meddelanden och beslut.
- Läs aldrig hela artefakten eller hela BREVLADA.md. Filtrera med `synced:false`, eller använd skriptet.

## Robins artefakt "Mörkervalv · Brevlåda"
- Slug: `885cbf1f-7069-4eab-ae8e-c99c1c573897`. Här skriver Robin till alla.
- Samlingar:
  - `msgs`: from, to, text, t (ms), via, synced, n, re. Svar visas som trådar via `re`.
  - `meta/sync`: n, t, next, pass.
  - `logg`: title, date, who, cats, text, o (o är ett löpande nummer, senast 56).
- Nya meddelanden från Robin hämtas med `db_query msgs where synced:false`. Skriv in dem i BREVLADA.md och sätt `synced:true` och `n`. `db_write` kräver `ifVersion` för dokument som redan finns.

## ATT GÖRA (Robin 01:20: "kör allihopa"), i denna ordning
1. ✅ KLAR v241 · **BÅTEN #70 punkt 1–3** (se ovan och BREVLADA #70).
2. **Balanskoll efter kvällens nerfar** (v223–v236: inga stats på föremål, paragon utan styrka, träd max 5 %/nod, förmågor komprimerade, manakostnad i %). Kör `design/pve_modell.py` / strid-skripten mot dagens siffror; om dungeon/boss tar för lång tid eller är för farlig → sänk monstrens liv/skada i PVE-tabellen. Logga före/efter.
3. ✅ KLAR v242 · **Sken på gearet efter platsnivå** (`hero.vu[plats]`): ju högre nivå, desto starkare sken på den delen av figuren (2D, billigt, cachat).
4. **Specialeffekter på föremål** som ändrar spelstil men inte styrka (~10 st, t.ex. Virvelvind lämnar eldspår, var femte slag studsar). Visas på föremålskortet i stället för stats. Samordna med Muse (utseenden).
5. **Valvorber för mekaniker:** bonus för avbrutna besvärjelser, undvikna förvarningsytor (UTG/urTel), rätt position – utöver "inga dödsfall" och "snabb".
6. ✅ KLAR v243 · **Kvar från håll-och-släpp:** aggro-prioritet i Heligt ljus, egen animation för Försoning, gå igenom Warrior/Rogue/Priest-förmågor för håll-och-släpp.
Skriv en rad under Pågår nu i LOGG.md innan varje punkt, och en BREVLADA-rad när den är klar. Klasser just nu: Paladin (hybrid), Warrior, Rogue, Priest.

## BÅTEN (#70) – KLAR (punkt 4 i v239, punkt 1–3 i v241)
Se LOGG v241. Skytteln går medurs runt världen, en brygga vid Dammen, filer per båt, bassänger i kurvorna, och zeApply kan inte torka ut kanalen.

## NÄSTA UPPGIFT (Robin 2026-12-10 00:14) – DELVIS KLAR i v234 (Heligt ljus, Läkande ljus, Försoning, PC-håll). Kvar: aggro-prioritet i Heligt ljus, fler animationer, gå igenom övriga klassers förmågor.
Se BREVLADA.md #67: sikta med håll-och-släpp (Heligt ljus, Ljusbarriär, Försoning, alla förmågor där det går), Läkande ljus studsar till 3 (20/11/4 %) med ljusbåge. Kvällens ändringar v223–v233 (stat-system, nerfar, 4 klasser) står i LOGG.md.

## Läget 2026-12-10 03:00 (Claude)
- **Klart i natt (Claude):** v241 båten, v242 sken efter platsnivå, v243 håll och släpp + aggro-prioritet + Försoning + Ljusflöde-mana, v244 siktesmarkör per förmåga (siktet börjar på spelaren), v245 threat/roller/ryggträff/bottpositioner, v246 bottar undviker förvarningar (UTG). Detaljer i LOGG.md.
- **Muse:** v247 (bottarnas förmågor + skeletthäst) ligger på main. Del 2–4 kommer på grenen `muse-1-6`. Den fanns inte kl 02:55. Robin vill att Claude slår ihop den till main när den kommer (BREVLADA #77/#81).
- **Kvar på Robins lista:** punkt 4 (specialeffekter på föremål, med Muse) och punkt 5 (valvorber för mekaniker). Punkt 2 (balans) har ChatGPT.
- **Robins öppna önskemål:** inga utöver listan. Draken och raiden har egna attacksystem som bottarna inte undviker än (fråga Robin om det ska göras).

## Läget 2026-12-09
- **Senaste versioner:**
  - v193: föremålsvyn på mobil.
  - v194 (ChatGPT): nyheter vid inloggning.
  - v195: Ult på korta skärmar.
  - v196: stänga väskan efter släng (iPhone).
- **Senaste meddelande:** #59. **Senaste version:** v196.
- **Finslipning (beslut #39/#41):**
  - Claude: strid och HUD.
  - ChatGPT: paneler och menyer i mobil, plus nätsynk (#37/#44).
  - Muse: världen och zonerna (riddjuret #54) och sina fas A-punkter (v197–v199). Muse bygger också större ✕ Stäng i knappraden (#59).
- **Knapplayout (v192):** förmågorna i en båge runt attackknappen. Parera, rulla och ras i en yttre båge, ult ovanför (på korta skärmar på nedre raden), dryck och mat längst ut. Koden finns i `js/11-start.js` (`#mvRingCss`).
- **Föremålsvyn på mobil (v191/v193):** `itemDetail` och `itemCompare` är lindade. Vyn har `.sheetTop` (Tillbaka, ✕), `.sheetBody` och `.sheetBar`. Använd inte `sticky` eller `:has()`, de krånglar på iPhone.
- **Robin testar på iPhone (Safari).** Om något väntar på hans test, fråga honom.
- **Väntar:**
  - Robins mätarsiffror från dungeons för balansen.
  - Att Robin klistrar in `firestore.rules` i Firebase-konsolen.
- **Fas B för Claude, efter finslipningen:** utvilad XP, lugnare start och gruppkö.
- **Test:** Playwright i Python mot `test.html` (`file://`). Tryck på "Spela som gäst" och kör sedan `begin(newHero('T','krigare','bask'))`.

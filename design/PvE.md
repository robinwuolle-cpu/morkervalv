# Mörkervalv · PvE-balans (designförslag)

Det här är ett designförslag. Ingen kod ändras av det här dokumentet.

- **(T)** = testvärde. Det är ett förslag som ska provas och justeras i spelet.
- **(K)** = värdet finns i koden idag. Källan står bredvid.
- Alla tal går att räkna om med `design/pve_modell.py` (balanstabellen) och `design/pve_strid_skicklig.py` / `design/pve_strid_passiv.py` (striderna). Ändra ett värde där och kör `python3 pve_modell.py`.

---

## 0. Ramar och tolkning

Uppdraget nämnde kodorden "hybridstrid", "hybrid statprogression", "Enemy AI C", "Dungeon B" och "Bossmodell C". De är inte definierade i repot, så så här har jag tolkat dem. **Robin: rätta om något är fel.**

| Ord | Min tolkning |
|---|---|
| Hybridstrid | Fri rörelse och sikte som i ett actionspel (rulla, block/parera på R, kliva ur markeringar) plus förmågor med nedkylning och mana. Det är så spelet fungerar idag. |
| Hybrid statprogression | Styrkan kommer både från nivån (grundliv och grundskada per nivå) och från utrustningen (liv, skada, försvar). Ingen av dem får dominera helt. |
| Enemy AI C | Fiender med tre lager: (1) vanlig närstrid, (2) **telegraferade specialattacker** från +3, (3) **avbrytbara besvärjelser** från +4. Det är det som gör skicklighet värd något. |
| Dungeon B | Labyrint från A till B med 5 bossar, 3–5 spelare på Normal. Det är så de nya dungeonerna är byggda. |
| Bossmodell C | Faser som byts vid livsprocent, varje attack har en tydlig förvarning, och attackerna väljs ur en pool i varierad ordning med regler mot orättvisa kombinationer. |

Övriga ramar:
- Nivåtak 60.
- Dungeoner: Normal, 3–5 spelare.
- Raids: 5 spelare, fast svårighetsgrad och veckovis exklusiv bossloot.
- **Krock med nuläget:** raiden mot Ärkedemonen har idag Normal, Heroisk och Mytisk, med prestationerna `raidH` och `raidM`. Med fast svårighetsgrad ska de antingen tas bort eller bli "gamla" prestationer som inte längre går att få. **Robin bestämmer.**
- **Mobil:** varje telegraferad attack ger minst **1,0 s** reaktionstid (T).

---

## 1. Nuläget, uppmätt i koden

Mätt med en paladin på nivå 20 (Helig) med blå utrustning på nivå 20 i alla platser (K, `test.html`):

| Värde | Nu | Källa |
|---|---|---|
| Liv | ca 560–610 | `st()` i `js/2-regler.js`: `68 + 19·12 + utrustning + sta·5` |
| Skada på karaktärsbladet (per slag) | ca 140–170 | `st()`: `8,5 + 19·2,2 + vapen + …` |
| Försvar | ca 280–310 | utrustningens `def` · 1,1 (paladin) |
| **Skadereduktion** | **ca 83 %** | `hurtP`: `def/(def+60)`. Konstanten 60 är fast för alla nivåer |
| Autoattack | slag var 0,48 s, var tredje slag ×1,6 | `attack()` i `js/3-strid.js` |
| Heligt ljus | 1,4× skada runt dig + **läker 42 % av ditt liv**, 20 mana, nedkylning 0,9 s | `skill()` i `js/3-strid.js` |
| Rättvisans hammare | 2× skada + bedövning 2,5 s, nedkylning 10 s | `AB.paladin` |
| Mana | ca 300–430, +7/s | uppmätt |
| Vanlig fiende nivå 20 (Sumpkrok) | 367 liv, 57,5 skada per slag, ett slag per 1,1 s, 134 XP | `mkMobFrom0`, `mobAI` |
| Vanlig fiende nivå 24 | 434 liv, 67,5 skada, 158 XP | samma formler |

**Slutsatser om nuläget:**
1. **Fienderna är ofarliga.** Med fast konstant 60 tar rustningen bort ca 83 % av skadan redan på nivå 20, och på nivå 60 över 90 %. En fiende på nivå 24 gör ca 11 skada per slag mot 600 liv.
2. **Fienderna dör direkt.** 434 liv mot ca 390 skada per sekund betyder ungefär 1 sekund, och det spelar nästan ingen roll om fienden är +0 eller +5.
3. **Heligt ljus** läker 42 % var 0,9 s. Ingen fiende kan vara farlig mot det.
4. **Det finns inga nivåskillnadsmodifierare.** +5 är bara de vanliga formlerna fem nivåer upp, alltså cirka 20 % mer liv.

Därför föreslår jag nedan både en ändrad grundskalning och särskilda nivåmodifierare.

---

## 2. Förslag: skalning

### 2.1 Ordinarie skalning

Formlerna behålls som de är (K, `mkMobFrom0`):
- liv = bas_liv · (1 + 0,35·(N − 1))
- skada = bas_skada · (1 + 0,25·(N − 1))
- XP = bas_XP · (1 + 0,30·(N − 1))

Tre globala ändringar:

| Ändring | Värde | Varför |
|---|---|---|
| **PvE-livsfaktor** för vanliga fiender | ×8,5 (T) | En fiende på samma nivå ska ta ca 8 s att döda. Idag tar den ca 1 s. |
| **Rustningskonstant** som växer med angriparens nivå | reduktion = def / (def + **30·N**) (T), där N är fiendens nivå | Utrustning på egen nivå ger ca 33 % reduktion i stället för 83 %. Gäller bara skada från monster. PvP behåller sin formel. |
| **Heligt ljus** | läker 12 % (idag 42 %), nedkylning 2,5 s (idag 0,9 s) (T) | Annars spelar ingen annan siffra någon roll. Skadan behålls. |

Spelarens skada ändras inte. Ändringarna gäller vanliga fiender. Dungeonernas skada sätts redan separat med `vdDmg` (v150) och påverkas inte.

### 2.2 Särskilda nivåmodifierare (d = fiendens nivå − din nivå)

Separata från den ordinarie skalningen. Gäller bara när d > 0. När d ≤ 0 används 1.

| d | Fiendens liv | Fiendens skada | Din skada mot den | Fiendens crit (×1,5) | XP-bonus | Fiende-AI |
|---|---|---|---|---|---|---|
| 0 | ×1,00 | ×1,00 | ×1,00 | 5 % | ×1,00 | närstrid |
| +1 | ×1,08 | ×1,08 | ×0,98 | 6 % | ×1,12 | närstrid |
| +2 | ×1,17 | ×1,18 | ×0,95 | 8 % | ×1,26 | närstrid |
| +3 | ×1,28 | ×1,32 | ×0,91 | 10 % | ×1,42 | + **Krossande slag** (telegraferat) |
| +4 | ×1,42 | ×1,60 | ×0,85 | 13 % | ×1,60 | + **Återhämtning** (avbrytbar läkning vid 50 %) |
| +5 | ×1,60 | ×1,85 | ×0,78 | 16 % | ×1,80 | + **Raseri** under 25 % (+25 % skada) |

Alla värden i tabellen är testvärden (T).

**Fiendens specialattacker** (Enemy AI C, T):
- **Krossande slag** (+3 och uppåt):
  - Var 8:e sekund, första gången efter 6 s.
  - Förvarning: fienden lyfter armarna, en röd kon (90°, 140 px) fylls på marken och ett mörkt "vrål" hörs. Du har 1,2 s.
  - Skada: 2,5 × fiendens skada efter rustning. Det går inte att blocka med passiv block, men parering (R) eller att kliva/rulla ur konen tar bort allt.
- **Återhämtning** (+4 och uppåt):
  - Vid 50 % liv kanaliserar fienden i 2,0 s med ett grönt sken och ett stigande ljud. Lyckas den läker den 15 % av sitt liv.
  - Avbryts av allt som bedövar, fryser, tystar eller slår omkull (Rättvisans hammare, Frostnova, Frostfälla, …).
- **Raseri** (+5): under 25 % liv slår fienden 25 % hårdare och rör sig 25 % snabbare.

---

## 3. Hur det känns per nivå

Det här är vad en paladin på nivå 20 med blå utrustning på nivå 20 upplever.

- **Samma nivå:** fienden dör på ca 8 s. Du tappar ca 40 % liv, men Heligt ljus tar tillbaka det mesta och du står kvar på ca 95 %. Du kan dra en fiende i taget utan paus.
- **+1:** något segare, ca 9 s. Du slutar på ca 80 % liv och behöver en kort paus var 3–4 strid.
- **+2:** märkbart tyngre, ca 11 s. Du slutar på ca 75 %. Två samtidigt är riskabelt.
- **+3:** första riktiga utmaningen. Krossande slag syns och ska undvikas. Missar du det slutar du på ca 30 %, undviker du det slutar du på ca 75 %.
- **+4:** **svår solo.** Står du still och bara slår dör du med fienden kvar på cirka 20 %. Vinner gör du genom att kliva ur Krossande slag, spara hammaren till Återhämtning, blocka eller parera när det behövs och använda Heligt ljus i takt med manan. Då slutar du på ungefär 35–45 % liv.
- **+5:** för de flesta en förlust solo. Även med perfekt spel behövs Gudomlig sköld eller en läkedryck, eller en vän.

---

## 4. Balanstabell (paladin nivå 20, fiende Sumpkrok)

Spelaren (T): 600 liv, skada på bladet 150, försvar 300, crit 5 %, block 22 %, undvika 3 %, mana 400, +7 mana/s.

Spelarens skada per sekund i en strid (T):
- autoattack 150 · 1,2 (kombo) · 1,05 (crit) / 0,48 s · 0,70 (träffar 70 % av tiden) = **276**
- Heligt ljus 1,4 · 150 · 1,05 / 2,5 s = **88**
- hammaren 2 · 150 · 1,05 / 10 s = **32**
- totalt **395**

| d | Fiendens nivå | Liv | Skada per slag före rustning | Rustningsred. | Snitt per slag (efter block, undvika, crit) | Skada in per s | Din skada per s | Tid att döda | Liv kvar, passiv | Liv kvar, skicklig | XP per seger | XP per timme |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 20 | 3 121 | 57,5 | 33 % | 33,9 | 30,8 | 395 | 7,9 s | 95 % | – | 134 | 32 200 |
| +1 | 21 | 3 525 | 64,8 | 32 % | 39,0 | 35,5 | 387 | 9,1 s | 82 % | – | 157 | 29 100 |
| +2 | 22 | 3 986 | 73,8 | 31 % | 45,5 | 41,4 | 376 | 10,6 s | 75 % | – | 184 | 29 200 |
| +3 | 23 | 4 543 | 85,8 | 30 % | 54,2 | 49,3 | 360 | 12,6 s | 31 % | 77 % | 216 | 32 100 |
| **+4** | **24** | **5 243** | **108,0** | **29 %** | **70,1** | **63,7** | **336** | **15,6 s** | **död** | **33 %** | **253** | **24 100** |
| +5 | 25 | 6 136 | 129,5 | 29 % | 86,2 | 78,4 | 308 | 19,9 s | död | död utan dryck/sköld | 295 | 20 800 |

Alla siffror i tabellen är testvärden (T), utom bas och ordinarie formler.

- "Liv kvar" = 100 % − (skada in − läkning från Heligt ljus) / 600.
- "Passiv" = slår och läker men undviker inget och avbryter inget.
- "Skicklig" (från +3) = undviker Krossande slag och använder hammaren som avbrott. På +5 räknas Gudomlig sköld med.
- XP per timme = XP per seger / (tid att döda + 6 s till nästa fiende + återhämtning), där återhämtning = liv som saknas / 25 per s (Heligt ljus utanför strid, begränsat av mana).

**XP-kontroll:**
- Svårare fiender ger mer XP per seger: 134 → 157 → 184 → 216 → 253 → 295. ✔
- XP per timme håller sig mellan ca 21 000 och 32 000. +3 är lika effektivt som samma nivå, +4 är ca 25 % sämre per timme men bättre per seger, och +5 är tydligt sämre. Det är rimligt: svårt lönar sig per kill men är inte det snabbaste sättet att gå upp i nivå. ✔
- Nivå 20→21 behöver 4 827 XP (K, `need(l) = 40·l^1,6`), alltså ca 10 minuter på samma nivå (T).
- Nivå 1–60 på samma nivå blir ca **12 timmar** effektiv speltid (T). Uppdrag, dungeons och kill streak (upp till 10x) gör det kortare. **Robin: vilket mål vill du ha för 1–60?** Allt skalar med XP-faktorn.

---

## 5. Hela uträkningen för +4 (paladin 20 mot Sumpkrok 24)

### 5.1 Fienden

| Steg | Uträkning | Resultat |
|---|---|---|
| Ordinarie liv (K) | 48 · (1 + 0,35 · 23) = 48 · 9,05 | 434,4 |
| PvE-livsfaktor (T) | 434,4 · 8,5 | 3 692 |
| Nivåmodifierare +4 (T) | 3 692 · 1,42 | **5 243 liv** |
| Ordinarie skada (K) | 10 · (1 + 0,25 · 23) = 10 · 6,75 | 67,5 |
| Nivåmodifierare +4 (T) | 67,5 · 1,60 | **108,0 per slag** |
| Ordinarie XP (K) | 20 · (1 + 0,30 · 23) = 20 · 7,9 | 158 |
| XP-bonus +4 (T) | 158 · 1,60 | **253 XP** |

### 5.2 Skadan du tar

| Steg | Uträkning | Resultat |
|---|---|---|
| Rustningskonstant (T) | 30 · 24 | 720 |
| Reduktion | 300 / (300 + 720) | 29,4 % |
| Ett vanligt slag | 108,0 · (1 − 0,294) | **76,2** (spridning ±15 %: 65–88) |
| Med block | 22 % av slagen blir hälften | 38 |
| Med crit | 13 % av slagen ×1,5 | 114 |
| Snitt per slag | 76,2 · (1 − 0,22·0,5) · (1 − 0,03) · (1 + 0,13·0,5) | 70,1 |
| Per sekund | 70,1 / 1,1 s | **63,7** |
| Krossande slag | 108,0 · 2,5 · (1 − 0,294) | **191** (0 om du undviker det) |

Som jämförelse idag: 67,5 · (1 − 300/360) = **11** per slag.

### 5.3 Skadan du gör

| Del | Uträkning | Per sekund |
|---|---|---|
| Autoattack | 150 · 1,2 · 1,05 / 0,48 · 0,70 | 276 |
| Heligt ljus | 1,4 · 150 · 1,05 / 2,5 | 88 |
| Hammaren | 2 · 150 · 1,05 / 10 | 32 |
| Summa | | 395 |
| Nivåmodifierare +4 (din skada ×0,85) | 395 · 0,85 | **336** |
| Tid att döda | 5 243 / 336 | **15,6 s** |
| Om Återhämtning inte avbryts | + 15 % · 5 243 = 786 liv mer | +2,3 s |

### 5.4 Summering

| | Passiv | Skicklig |
|---|---|---|
| Stridstid | 17,9 s | 15,6 s (varav 2,5 s då fienden är bedövad) |
| Vanliga slag | 63,7 · 17,9 = 1 140 | 63,7 · 13,1 = 834 |
| Krossande slag | 2 · 191 = 382 | 0 |
| Läkning från Heligt ljus | 7 · 72 = 504 | 6 · 72 = 432 |
| **Netto** | **1 018 skada → död** | **402 skada → 33 % kvar** |

---

## 6. Genomspelad strid: paladin nivå 20 mot fiende nivå 24

Sumpkrok, nivå 24, 5 243 liv. Väntevärden. Två slag blockeras och två är crits, så att striden blir läsbar. Körs med `design/pve_strid_skicklig.py`.

| Tid | Vad händer | Du | Fienden |
|---|---|---|---|
| 0,0 | Du springer in och slår **Heligt ljus** direkt (187 skada). Autoattacken går. | 600 | 5 056 |
| 1,1 | Fiendens första slag. | 524 | 4 800 |
| 2,2 | Slag 2. | 448 | 4 560 |
| 2,6 | Heligt ljus: 187 skada, du läker 72. | 520 | 4 300 |
| 3,4 | Slag 3, **blockerat**. | 482 | 4 100 |
| 4,5 | Slag 4. | 406 | 3 850 |
| 5,1 | Heligt ljus. | 478 | 3 550 |
| 5,6 | Slag 5, **crit**. | 364 | 3 400 |
| 6,0 | **Fienden lyfter armarna**, en röd kon fylls på marken och ett vrål hörs. Du har 1,2 s. Du **rullar åt sidan** (Shift). | 364 | 3 275 |
| 7,2 | Krossande slag slår i marken där du stod: **0 skada** (annars −191). | 364 | 3 000 |
| 7,6 | Heligt ljus. | 436 | 2 700 |
| 8,0 | **Fienden lyser grönt och börjar kanalisera Återhämtning.** Du har sparat hammaren: **Rättvisans hammare** avbryter (268 skada) och bedövar i 2,5 s. | 436 | 2 351 |
| 8–10,5 | Fienden står bedövad. Du slår fritt. | 436 | 1 800 |
| 10,1 | Heligt ljus. | 508 | 1 700 |
| 10,5 | Slag 6. | 432 | 1 600 |
| 11,6 | Slag 7, blockerat. | 394 | 1 300 |
| 12,6 | Heligt ljus. | 466 | 1 000 |
| 12,7 | Slag 8. | 390 | 990 |
| 13,8 | Slag 9, **crit**. | 276 | 700 |
| 14,9 | Slag 10. | 200 | 340 |
| 15,1 | Heligt ljus: 187 skada, läker 72. | 272 | 150 |
| 15,2 | Fienden lyfter armarna igen. Du stannar inte kvar i konen. | 272 | 100 |
| **15,7** | **Fienden dör.** Du står kvar med **ca 270 liv (45 %)** och får 253 XP. | 269 | 0 |

**Samma strid för en passiv spelare** (`design/pve_strid_passiv.py`): hammaren går direkt i början och Krossande slag träffar vid 7,2 s (−191). Återhämtning lyckas vid 9,6 s och fienden läker 786. Spelaren dör vid **14,9 s** med fienden kvar på **1 146 liv (22 %)**.

Skillnaden mellan död och 45 % liv kvar är alltså tre beslut: rulla ur konen, spara hammaren och avbryta.

---

## 7. Dungeonboss: Smedjefursten Azgal (Demonsmedjan, sista bossen)

Nivå: gruppens nivå + 2 (K, `campTick`). Exemplet räknar med en grupp på nivå 24 och bossen på nivå 26.

### 7.1 Skalning med gruppstorlek (n = 3, 4 eller 5 spelare i dungeonen)

| | Formel (T) | n=3 | n=4 | n=5 |
|---|---|---|---|---|
| Liv | 360 000 · (0,40 + 0,12·n) | 273 600 | 316 800 | 360 000 |
| Skada (alla attacker) | · (0,85 + 0,03·n) | ×0,94 | ×0,97 | ×1,00 |
| Antal Gnistregn-cirklar | n − 1 | 2 | 3 | 4 |
| Smedjeslavar per våg | ⌈n / 2⌉ | 2 | 2 | 3 |
| Mål tid för fighten | | ca 3:10 | ca 3:05 | ca 3:00 |

360 000 liv (T) motsvarar 3 dps à ca 480 + en tank à ca 350 + en healer à ca 200, alltså ca 2 000 per sekund i 3 minuter. **Obs:** dagens bossar i dungeonerna har bara ca 15 000–60 000 liv (`vdInit`). De måste räknas om tillsammans med PvE-livsfaktorn.

Tankens värden i exemplet (T): 1 150 liv, försvar 420. Mot nivå 26 blir reduktionen 420 / (420 + 780) = 35 %.

### 7.2 Faser och attacker

**Fas 1 – Städet (100–70 %)**

| Attack | Vad bossen gör | Förvarning (syn / ljud) | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Eldhammare** | Svep framåt i en kon 120°, 180 px | Hammaren lyfts och glöder orange, en djup metallklang hörs, en orange kon syns på marken | Den som håller bossens uppmärksamhet (tanken) och alla i konen | 1,0 s | Tanken vänder bossen bort från gruppen och tar slaget. Pareras det (R) halveras det. | Tanken tar ca 300 (T). Andra i konen tar 2,2× (ca 650) och slås bakåt med Brinner i 4 s. |
| **Gnistregn** | n − 1 cirklar (r 60) slår ned | Röda cirklar under spelare, ett fräsande ljud som stiger | Slumpvisa spelare, aldrig samma två gånger i rad | 1,4 s | Gå ur cirkeln. Rullning räcker. | 1,8× skada (ca 340) + Brinner i 4 s. |
| **Smedjeslavar** (vid 85 %) | ⌈n/2⌉ Lavaslavar kommer ut från smedjans portar | Portarna glöder röda och gnisslar 2 s innan | Slavarna går mot healern | 2,0 s | Tanken tar dem (Hån), dps dödar dem bredvid bossen. Bossens Eldhammare skadar även slavarna. | Healern blir jagad och läkningen slutar. Slavarna exploderar efter 25 s för 400 i en ring (r 120). |

Turordning i fas 1: var 8:e sekund väljer bossen en attack ur {Eldhammare, Gnistregn}. Det blir aldrig Gnistregn två gånger i rad, och Eldhammare kommer högst 12 s efter förra Eldhammaren.

**Fas 2 – Härdning (70–40 %)**

| Attack | Vad bossen gör | Förvarning | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Härda** | Bossen går till städet i mitten och kanaliserar i 3,0 s | Bossen går mot städet, en vit-gul stråle syns över hammaren och en stigande ton hörs. En stapel "Härdar…" syns över bossen | Ingen. Det är en buff | 3,0 s att avbryta | Bedöva eller avbryt (hammare, Frostnova, fälla …). Bara ett avbrott behövs. | Bossen får **Härdad**: +30 % skada, staplas och varar resten av fighten. |
| **Smält metall** | Varje Eldhammare lämnar en pöl (r 70) som ligger i 20 s | Glödande gul pöl | Där tanken står | Pölen syns direkt | Tanken flyttar bossen 2–3 steg efter varje Eldhammare. | 150 per sekund i pölen. |
| Eldhammare och Gnistregn | som i fas 1 | | | | | |

Turordning i fas 2: Härda kommer var 25:e sekund ±3 s. Gnistregn läggs aldrig samtidigt som Härda, så att den som avbryter kan stå still.

**Fas 3 – Eld i smedjan (under 40 %)**

| Attack | Vad bossen gör | Förvarning | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Eldsköld** (vid 40 %, en gång) | Bossen höljer sig i eld och kan inte skadas i 8 s | Hela bossen blir en eldpelare, ett dån hörs och texten "Azgal höljer sig i eld" | – | – | Spring undan Lavaregnet. Healern toppar gruppen. | – |
| **Lavaregn** (under Eldskölden) | 3 cirklar var 1,3 s runt varje spelare | Röda cirklar med kort fräs | Alla | 1,3 s | Fortsätt röra dig, i små steg. | 1,6× (ca 300) per träff. |
| **Smedjans slavar** | Som i fas 1, en våg direkt efter Eldskölden | Portarna glöder | Healern | 2 s | Som i fas 1 | Som i fas 1 |
| **Raseri** (vid 15 %) | +25 % attackhastighet | Bossen glöder röd, texten "Smedjefurstens vrede" | Tanken | – | Spara läkning och skydd till slutet. | Tanken dör om healern är tom på mana. |

### 7.3 Exempel på tidslinje (5 spelare)

```
0:00  drag · Eldhammare (tank)
0:08  Gnistregn (4 cirklar)
0:16  Eldhammare
0:24  Eldhammare           ← Gnistregn kan inte komma två gånger i rad, Eldhammare kan
0:30  bossen på 85 % → 3 Smedjeslavar (portarna glöder vid 0:28)
0:32  Gnistregn
0:40  Eldhammare
1:05  70 % → FAS 2. Bossen går till städet: Härda (avbryt!)
1:13  Eldhammare + pöl
1:21  Gnistregn
1:30  Härda (25 s ±3)
…
2:05  40 % → FAS 3. Eldsköld 8 s, Lavaregn
2:13  våg med Smedjeslavar
2:40  15 % → Raseri
3:00  bossen dör
```

Variationen kommer från att bossen väljer fritt mellan tillåtna attacker vid varje tillfälle, att Härda har ±3 s, att Gnistregn väljer slumpvisa spelare och att slavarna väljer den healer som står närmast.

---

## 8. Raidboss: Morgrim, Avgrundens väktare (förslag till ny raid "Avgrundsporten")

5 spelare, nivå 60, bossen på nivå 62. **Fast svårighetsgrad.** Mål för fighten ca 6 minuter, hård raseri vid **7:00**.

Gruppen i exemplet (T):
- Tank: 6 500 liv, försvar 2 400.
- Healer: 4 500 liv.
- Tre dps: 4 500 liv var (som Robin), ca 1 800 i skada per sekund var.
- Totalt ca 7 000 i skada per sekund → bossen har **2 500 000 liv** (T).

### 8.1 Faser och attacker

**Fas 1 – Porten (100–65 %)**

| Attack | Vad bossen gör | Förvarning | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Avgrundsklor** | Två snabba klor mot tanken, och tanken får −20 % läkning i 10 s | Bossen drar bakåt med båda armarna, ett väsande ljud och en ikon över tanken | Tanken | 1,2 s | Tanken använder ett skydd (Sköldvägg, Gudomlig sköld) varannan gång. Healern förläker. | Ca 2 800 + 2 800 (T) och tanken dör. |
| **Skuggkedjor** | Två spelare kedjas ihop i 12 s | Lila kedja mellan två spelare, ett klirr. Kedjan blir röd om man står för långt ifrån | 2 slumpvisa, inte tanken | Direkt, sedan 12 s | Stå inom 250 px från varandra. | 400 per sekund på båda så länge avståndet är för stort. |
| **Avgrundsöga** | En stråle sveper 90° över rummet på 3 s | Ett öga öppnas på bossens bröst, en röd linje visar startriktning och vilket håll den sveper. Ett lågt brus hörs | Alla i strålens väg | 1,5 s innan svepet börjar | Gå bakom bossen, eller rulla igenom strålen (rullningen är immun). | 2 500 + Tystad i 3 s. |
| **Tomhetsvarelser** (var 45:e s) | 2 små monster kommer ur porten | Porten pulserar lila i 2 s | De går mot healern | 2 s | Dps byter mål och dödar dem. | De ger healern −50 % läkning så länge de lever. |

Turordning i fas 1: Avgrundsklor var 15:e s (fast takt, så tanken kan planera). Var 10:e s väljs en av {Skuggkedjor, Avgrundsöga} slumpvis, aldrig samma två gånger i rad. Var 45:e s kommer Tomhetsvarelser, och aldrig i samma sekund som Avgrundsöga.

**Fas 2 – Tomrummet (65–30 %)**

| Attack | Vad bossen gör | Förvarning | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Avgrundssplitter** | 3 lila cirklar (r 70) som måste "tas" av spelare | Cirklar med en siffra (1 eller 2) som visar hur många som behövs, ett tickande ljud | Marken | 3,0 s | Rätt antal spelare ställer sig i varje cirkel (5 spelare räcker exakt: 2 + 2 + 1). | En cirkel utan spelare exploderar för 3 000 på alla. |
| **Själsdränering** | Bossen kanaliserar 2,5 s, tre gånger i rad med 6 s mellan | En stapel "Själsdränering" och ett högt sug-ljud | Alla | 2,5 s per kast | Tre olika spelare avbryter i tur och ordning. Avbrotten har nedkylning, så de måste turas om. | 1 800 på alla + bossen läker 2 %. |
| Avgrundsklor | som i fas 1 | | | | | |

Turordning i fas 2: Avgrundssplitter var 20:e s. Själsdränering börjar 10 s efter fasbytet och sedan var 35:e s. De två krockar aldrig, så den som tar en cirkel behöver inte samtidigt avbryta.

**Fas 3 – Kollaps (under 30 %)**

| Attack | Vad bossen gör | Förvarning | Måltavla | Reaktionstid | Så hanteras den | Om man misslyckas |
|---|---|---|---|---|---|---|
| **Kollaps** | Rummets yttre ring blir lava, steg för steg var 30:e s | Kanten spricker och lyser 3 s innan | Alla | 3,0 s | Flytta in mot mitten. | 1 000 per sekund i lavan. |
| **Avgrundsöga** | Nu 180° och snabbare | Som förut, men linjen är dubbel | Alla | 1,2 s | Rulla igenom eller gå bakom. | 3 000 + Tystad. |
| **Skuggkedjor** | Nu 3 spelare i en triangel | | | | Stå tätt. | |
| Avgrundsklor | som förut | | | | | |
| **Hårt raseri** | Vid 7:00 | Texten "Avgrunden sluter sig" | Alla | – | Bossen måste vara död innan dess. | Alla dör inom 10 s. |

### 8.2 Hur mekanikerna kombineras

- Tanken har en fast takt (klor var 15:e s). Allt annat är variation runt den.
- Högst **två** saker som kräver rörelse samtidigt: aldrig Öga + Splitter, aldrig Kollaps-steg + Öga i samma sekund.
- Avbrotten (Själsdränering) läggs aldrig samtidigt som cirklar, så att samma spelare inte behöver göra båda.
- Ordningen inom varje fas slumpas med de reglerna. Två fighter blir aldrig exakt likadana men alltid rättvisa.

### 8.3 Veckovis exklusiv loot

- Varje hjälte kan få loot från Morgrim **en gång per vecka** (måndag 04:00). Föremålen finns bara hos honom.
- Låset sparas i Firestore: `raidlock/{uid}_{hjälteId}_{veckonyckel}` med fältet `morgrim: true`.
- Regeln får bara tillåta att dokumentet skapas, aldrig att det ändras eller tas bort:
  ```
  match /raidlock/{id} { allow read: if signedIn(); allow create: if signedIn() && id.matches(request.auth.uid + '_.*'); allow update, delete: if false; }
  ```
- **Fusk:** så länge spelet slumpar lootet i telefonen kan en fuskare hoppa över låset. Ett riktigt skydd kräver att lootet slumpas på servern (en Firebase Cloud Function) som kollar låset och skriver föremålet. Det är ett eget jobb. **Robin: vill du ha det nu eller räcker regeln först?**

---

## 9. Vad som behöver göras i koden om förslaget godkänns

| Ändring | Var | Storlek |
|---|---|---|
| PvE-livsfaktor och nivåmodifierare (liv, skada, crit, XP, din skada mot högre nivå) | `mkMobFrom0` i `js/2-regler.js` (eller en wrapper i `js/11-start.js`) | liten |
| Rustningskonstant 30·N mot monster | `hurtP` i `js/3-strid.js` (behöver veta angriparens nivå: skicka `src` till `hurtP` från `mobAI`) | liten |
| Heligt ljus 12 % / 2,5 s | `skill()` och `CL.paladin` | liten, påverkar paladinen tydligt |
| Krossande slag, Återhämtning och Raseri | ny AI-del i `mobAI`, med telegrafer via `UTG`/`urTel` (finns redan) | mellan |
| Dungeonbossar med gruppstorleksskalning | `vdInit` + räkna spelare i `P.party` | mellan |
| Azgal som i kapitel 7 | `VD.smedja.boss[4]` | mellan |
| Morgrim och raiden Avgrundsporten | ny zon + `firestore.rules` | stort |
| Gå igenom alla dungeonbossars liv | `vdInit`, `urInit` | liten |

**Öppna frågor till Robin:**
1. Stämmer tolkningen av kodorden i kapitel 0?
2. Ska raidens Normal, Heroisk och Mytisk bort (fast svårighetsgrad)?
3. Vilket mål vill du ha för nivå 1–60 (idag blir det ca 12 timmar)?
4. Ska Heligt ljus verkligen ändras? Paladinen blir svagare ensam men starkare i grupp, relativt sett.
5. Ska lootet slumpas på servern direkt?

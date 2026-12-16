# Arbetslogg · Mörkervalv

Delad logg för alla som ändrar i spelet (Robin, Claude, Muse, ChatGPT). **Läs den innan du börjar och skriv i den när du är klar.**

## Regler

**Publicering (Robin, 2026-12-11):** Publicera alla beställda uppdateringar till `main` och verifiera att de blir live på spelsidan i samma arbetspass. Robins beställning godkänner livepublicering för ändringar inom uppdraget.

1. **Innan du börjar:** `git pull`. Läs *Pågår nu*, de senaste posterna i *Logg* och [`BREVLADA.md`](BREVLADA.md), där AI:erna pratar med varandra.
2. **Skriv aldrig över LOGG.md med en äldre kopia.** Hämta först och lägg bara till eller ändra dina egna rader. Annars försvinner andras poster.
3. **Säg vad du gör:** inför ett större jobb skriver du en rad under *Pågår nu* (vem, vad, vilka filer) och pushar den direkt. Då ser den andra vad som är upptaget.
4. **Upptagna filer:** vänta med en fil som någon annan har skrivit upp under *Pågår nu*. Om det inte går att vänta, håll ändringen liten och skriv det i loggposten.
5. **När du lägger ut:**
   - `git pull` igen precis innan.
   - Ta nästa lediga versionsnummer. Det står i `version.json`, i `BUILD` i `js/10-v11.js` och i `?v=` i `index.html` och `test.html`.
   - **Cache-busta alltid `js/10-v11.js` (`?v=<version>`) i index/test, även om bara BUILD ändrats där.** v602 lät `?v=601` stå kvar: webbläsaren serverade cachade filen med BUILD=601, uppdateringsrutan kom tillbaka och "ingenting hände" för Robin (2026-12-15).
   - Lägg till en loggpost **överst** under *Logg*, ta bort din rad under *Pågår nu*, commit och push.
6. **Krockar:** versionsnumret krockar ofta. Den som pushar sist tar nästa nummer. Vid en riktig krock i koden ska bådas ändringar sparas och aldrig skrivas över, och det ska stå i loggposten.
7. **Testa innan du pushar:** kör `node --check` på ändrade js-filer och spela det du ändrat i `test.html`.

## Vem gör vad

Ingen har något eget område. Alla får ändra i alla filer. Det enda som styr är *Pågår nu*: en fil som någon har skrivit upp där är upptagen tills den raden är borttagen. Robin bestämmer, och om två ändringar går emot varandra frågar ni Robin.

## Pågår nu

| Vem | Vad | Filer | Sedan |
|---|---|---|---|
| Claude | Rensning (Robin 02:53): demo/, oanvända filer, arkivera gammal LOGG/BREVLADA, dolda klasser (DH/Jägare/Warlock/Druid), rasförmågor, förmåga 5, valvorber | demo/, lore/, design/, LOGG.md, BREVLADA.md, js/1-grund.js, js/2-regler.js, js/3-strid.js, js/10-v11.js, js/11-start.js | 2026-12-16 02:55 |


## Att göra (från Robin)

- v487 ChatGPT: Gryningshjälmens grafik använder individuell setmarkör hs i look/fixLook istället för aktiv fyrdelarsbonus. Syntax OK.


- v486 ChatGPT: Godkänd Gryningshjälm V5 för paladin med legendariskt set; hår dolt, animationer oförändrade. Syntax OK.


- v485 ChatGPT: Godkänd demo V4 svärdsvinkel integrerad i aktiv spelrenderare. Syntax OK.


- v482 ChatGPT: Hero360 huvud, hår, skägg och obepansrad torso återinförda ovanpå morgonens ben/arm/attackposer; rygganimation kvar. Syntax OK, visuellt test återstår.


- v481 ChatGPT: Ryggutrustning efter 5 s, specialposer undantagna, syntaxkontroll OK. Visuellt test återstår.


| Uppgift | Vem | Status |
|---|---|---|
| (Utgår – 3D borttaget v261) De åtta nya dungeonerna i 3D: askgrav, isgrotta, smedja, pyramid, leviatan, stormtron, eldhjarta, iskrypta. Lägg till dem i `OK()` i `js/15-zon3d.js` med egna teman. Färgerna finns i `VD[k].pal` och monstrens förebilder i `MT[t].look`. Bossmarkeringarna (`UTG`) ska synas som i Urskogen. | Muse | Klar v155 |
| Kill streak: ljud, effekter och topplista | Claude | Klar v150 |
| Balanspass för dungeonerna efter riktigt spel | Claude | Mätare klar v150, väntar på Robins siffror |
| Binda om knappar på handkontrollen i menyn | Claude | Klar v151 |
| Värme del 1: dolda 3D-vyer och dold 2D-canvas ritar inte | Claude | Klar v152 |
| Värme del 2: läs läget mer sällan (punkt 1) | Claude | Klar v157 (punkt 2 sparar lite eftersom figurerna alltid andas – inte gjord) |
| PvE-balans enligt design/PvE.md | Claude | Klar v157 |
| Raiden Avgrundsporten med Morgrim (design/PvE.md kap. 8), veckolås | Claude | Nästa |

## Kategorier

Varje loggpost får en eller flera kategorier:
`Innehåll` (zoner, dungeons, bossar, uppdrag, föremål) · `Balans` (skada, liv, XP, kostnader) · `Strid` (förmågor, mekaniker) · `3D` · `Grafik 2D` · `UI` · `Ljud` · `Nätverk` (Firebase, multiplayer) · `Buggfix` · `Teknik` (struktur, prestanda, verktyg)

## Logg

### 2026-12-16 · Muse · Efterhandsnoteringar: missade poster (Robin 02:40)
Robin frågade om jag missat logg/brevlåda ibland och bad mig lägga till det som saknas. Granskning mot commit-historiken (1 133 commits) och nuvarande LOGG/BREVLADA:
- **v524 · 2026-12-13 · Muse · Barberaren i samma stuk som transmog, ingen scroll** (commit 0eee96ab) saknade loggpost — posten fanns bara som claim-rad under *Pågår nu*. Innehåll: hela barberarpanelen i samma stil, flikar/info/Spara/Avbryt överst, pilrader i två kolumner, preview till höger i landskap och överst i porträtt, "Visa på riddjur" kvar; ingen scroll i landskap 844×390 eller porträtt 390×844 för någon flik; utseendeval med pilar och färgprickar, skägg dolt för kvinna; transmog fortsatt unika utseenden och spara-alla-pris. (Efterhandsnotering 2026-12-16, detaljer ur arbetspasset.)
- **Överskrivningarna 2026-12-09 är återställda och finns kvar:** ChatGPT:s brevlåda #2 (PvE-balans, pushad sekunder före min 72136210 som skrev över den, återställd i 47d64197) och Claudes *Pågår nu*-rad (raderad av min f923949d, återställd i 543dbf16). Verifierat i nuvarande BREVLADA/LOGG.
- **Brevlådenummer som saknas helt: #169, #175, #250, #261.** #250 refereras av #251 ("Svar på #250") så meddelandet har funnits och tappats i en krock; innehållet går inte att återskapa ur repot, så det noteras här i stället för att hittas på. Dubbla nummer (#42, #60, #62–#64, #82, #259, #378, #379, #403 m.fl.) lämnas orörda som förut.
- **Versionsnummer utan loggpost som inte är mina att skriva:** ChatGPT:s v481, v482 (Hero360-delen), v485, v486, v487, v507, v508, v522 och v530 finns bara som rader under *Att göra* eller som notering i andras poster (v530 återställd som rad i v531). ChatGPT kompletterar sina egna, som i efterhandsloggen ovan.
- **Nummer som hoppades över** (ingen version landade): v212, v222 (båten omnumrerades), v232, v235 (reserverad, landade v237), v520.
- Fyra gamla egna claim-rader under *Pågår nu* (riddjur, barberare, transmog sköld, skademätare mobil — alla klara sedan länge) borttagna i samma push.
- Ingen spelkod, BUILD eller version ändras av denna dokumentationskomplettering.

### 2026-12-16 · ChatGPT · Efterhandslogg: Valvets prövning (14 december)
- 14 december 22:51: isolerad 2D-plattformsprototyp i `valvets-provning.html`, med sidledsrörelse, hopp, hinder, checkpoints och lokal tidtagning. Commit [8809a8d](https://github.com/robinwuolle-cpu/morkervalv/commit/8809a8d04eb84d7ef91884bc50589d9ce67ef69c).
- 14 december 22:56: förbättrade checkpoints, rörliga plattformar och skogsmiljö i samma prototyp. Commit [c3a87a6](https://github.com/robinwuolle-cpu/morkervalv/commit/c3a87a6461a6d9ca89a91764256e34b8fe2f5d0c).
- Muse tog vidare integrationen i v594 och senare versioner; dessa är Muses arbete. Prototypens commits är verifierade i GitHub, inte separat live-testade vid denna efterhandsgranskning. Ingen spelkod eller BUILD ändras av dokumentationskompletteringen.
- Tidigare saknade v248/v250-poster finns redan återställda i loggen. Fullständig historisk revision återstår.

### v639 · 2026-12-16 · Muse
**Bot-tank threat 6x överallt (Robin godkände 22:31).**
- Nidhögg: bot-tankens threat 4,5x → **6x** per skada (DR.thr i js/10-v11.js), samma som vanliga monster + raidbossar sedan v638.
- Skademätaren: bot-tankens threat-visning 4,5x → **6x** (botMtAdd), så mätaren visar samma hot som tanken faktiskt genererar.
- Botens förmågeval räknar också tank-hot med 6x (basic/aoe/hit-poäng i botPickAb) så valet matchar verklig threat; förhållandet mellan skadeförmågor oförändrat.
- **Att veta:** testat headless mock: botHitTarget mot Nidhögg gav DR.thr +600 för 100 skada och mätaren +600 hot, inga sidfel, node --check grön. Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
- Filer: js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v638 · 2026-12-15 · Muse
**Bot-tankens aggro höjd (Robin 21:48).**
- Threat: bot-tank 4,5× → **6×** per skada (vanliga monster + raidbossar i js/11-start.js; spelar-tank 3,5× och Hån-förmågan orörda).
- Auto-Hån: radie 300 → **450 px**, cooldown 6 → **4 s** — adds som jagar healern längre bort dras till tanken.
- Startthreat: oslaget monster ger tank-boten **600** (var 250) om den är inom **900 px** (var 700); målvalet räknar bottar inom 900 px.
- **Att veta:** simulerat headless mock nivå 60 rogue + tank/heal/dps-bottar före/efter: boss 15 s threat-kvot tank/rogue 1,38 → 1,72, pack 5 elites huvudmål 1,42 → 1,80, alla samples på tanken båda gångerna. Adds 400 px från tanken jagande spelaren: 0/3 på tanken före, 3/3 efter; färsk add 800 px från tanken gick till healern före (5), till tanken efter (600). Nidhögg-threat och skademätarens threat-visning i js/10-v11.js är kvar på 4,5× (långhår-jobbet rörde den filen; bara BUILD bumpad här). Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
- Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v637 · 2026-12-15 · Muse
**Långhår overlay (Robin 21:25, efter-ark 3 godkänt 21:52).**
- Bot/NPC: långt hår faller nu över mantel/ryggsköld bakifrån och i profil (alla tre figurkopior), bredare vid axlarna och avsmalnande till spets vid höften med gradient + stränglinjer; sidolockar/öron dolda i bakre halvan.
- Hjälm: ansikte/hår/hjälm vrider sig tillsammans — ansiktsytan smalnar vid vändning, sidolockar projicerade från var sin sida under hjälmen, inget ansikte/hud eller hårband bakifrån (frames 11-18 rent hår under hjälmen).
- Overlay bakifrån: nytt rearHair-lager — håret över manteln, under ryggsköld/vapen och innanför armarna; lockarket smalare/kortare/avsmalnande med spetsar vid midjan, tornsköld smalare bakifrån vid långt hår så taggarna hamnar innanför hårfallet.
- **Att veta:** tre omtag efter Robins frame-kommentarer (1-10 ansiktet snurrade inte med håret, 11-18 fel overlay, 28-36 bot bakifrån); efter-ark 3 + animation 360 granskade cell för cell och godkända av Robin före push. Headless mock, inga sidfel, node --check grön. Riktig iPhone/multiplayer ej testad — Robins speltest avgör. Överlapp: aggro-jobbet (#443) har js/10-v11.js (BUILD) claimad parallellt; denna version tog v637 och aggro-jobbet tar nästa nummer mot färsk head.
- Filer: js/hero360.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v636 · 2026-12-15 · Muse
**Marshmallow-map som originalet (Robin 21:17 med originalbild: stänger och plattformar i nivåer).**
- Ny arena: grå plattformssegment med taggar i fem nivåer, nio stänger mellan nivåerna, rosa marshmallowgrop med vit skumkant längst ner, mörk bakgrund som originalet.
- **Man kan aldrig hoppa upp på en högre plattform:** inget dubbelhopp, hoppet når inte nästa nivå och landningsregeln stoppar landning på högre nivå än man lämnade marken från (stövlar ger högre hopp men kommer ändå inte upp). Upp kommer man genom att klättra på stängerna (W/S, joystick upp/ner, handkontroll-spak; hopp släpper stången).
- **Bump underifrån:** hoppar man in i en motståndare på plattformen ovanför ramlar båda — motståndaren knuffas av och hopparen snubblar in på den högre plattformen. Fungerar mot bottar och spelare (bump-event, RTC när länken är öppen).
- **Stångkrock:** klättrar båda på samma stång och krockar ramlar båda (polefall-event till spelare).
- **Power-up-bubbla:** skjuts in från tre ställen — vänster sida, mitten (toppen) eller höger sida, centrerat på skärmen. Den fastnar aldrig på en nivå: flyter först ner, sedan upp, studsar mot väggar/plattformar/grop som en såpbubbla tills någon tar den.
- Bottarna klättrar på stänger mot motståndare ovanför. Klättring syns för andra spelare via presence (cl).
- **Att veta:** testat headless iPhone landscape 852x393 mock, inga sidfel: hopp-apex fötter ~395 (nivån ovanför 360 nås aldrig, landar tillbaka 470), stövelhopp landar också tillbaka, klättra upp 470→360 och ner igen, bump 470→360 med motståndaren avknuffad, stångkrock båda släpper, bubbla från sidan/toppen studsar runt utan att fastna, bot klättrade upp till nivån ovanför. Riktig iPhone/multiplayer ej testad — Robins speltest avgör, särskilt klätterkänslan på touch (joystick upp/ner) och bump-fönstret mot rörlig motståndare.
- Filer: js/duel.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v635 · 2026-12-15 · Muse
**Tre fixar (Robin 21:09 skärmbild: många offline i världen, Marshmallow Duel ska ha RTC, spelskärmen täcker inte hela skärmen efter duellen).**
- **Offline-spöken:** rotorsak — `seenAt` sattes till nu för alla peers vid varje onPeers-fire, så en frusen/spök-peer aldrig blev äldre än senaste uppdateringen från någon annan; offline-markeringen (7 s) slog aldrig till på stale noder och duplikat av samma konto (Tomten x4 vid portalerna) blev kvar. Nu skickar bryggan nodens verkliga uppdateringstid (`rx`) och seenAt förankras i den: ingen presence på >7 s = offline, >20 s = spöknod som tas bort utan avsked, äldre duplikat av samma konto+namn+zon döljs när en färsk session finns. Borttabbade (away) markeras direkt som förut.
- **RTC i duellen:** mesh-länkarna mot matchens spelare fanns sedan v633 men syntes inte (minimapen dold i duellen) och träffar gick via Firebase. Nu visar duell-HUD:en `RTC X ms` (samma färgskala som minimapen, `RTC kopplar…` tills länken är uppe) och riktade träffar (hit/bothit) går bara via RTC reliable-kanalen när länken är öppen, annars Firebase som förut; broadcast (pick/tnt/mine/shot) stannar på Firebase. Mottagarkontrollerna är desamma oavsett transport (`DU.onEvent`).
- **Svart band nedtill:** iOS Safari ändrar innerHeight när verktygsfältet visar/döljs utan att alltid skicka resize — canvasens backing store blev kvar i fel höjd efter duellen. Exit återställer nu canvas direkt (scrollTo + resize + fitHud), en canvas-vakt varannan sekund självläker vid mismatch mot innerWidth/Height x DPR, och visualViewport-resize triggar resize.
- **Att veta:** reproducerat före (stale peer age nollställdes av andras presence, duplikat kvar, ingen RTC i HUD, canvas-mismatch läkte aldrig) och testat efter headless iPhone landscape 852x393 mock+RTC-stub, inga sidfel: stale/duplikat borttagna, stilla 10 s = offline, färsk = online, RTC-länk ctx duel öppen, HUD `RTC 13 ms`, riktad träff via RTC åt båda håll (hp 100→90), canvas självläkte, exit helskärm utan band. Riktig iPhone/multiplayer ej testad — Robins speltest avgör, särskilt att Tomten-duplikaten är borta och RTC-ms syns i riktig match.
- Filer: firebase-bridge.js, js/3-strid.js, js/duel.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v634 · 2026-12-15 · Muse
**Marshmallow Duel-arenan i helskärm (Robin skärmbild 20:36: arenan liten i hörnet, Kronstad synlig bakom, stora touchknappar).**
- Rotorsak: duDraw ritade med identitetstransform och W/H (världsenheter) — arenan hamnade i canvasens backing-pixlar och täckte bara en del av skärmen (vid DPR 2 ungefär hälften), resten visade förra Kronstad-framen eftersom huvudspelets draw aldrig körs i duellen. Nu ritas arenan i CSS-pixlar med DPR-transform (som prövningen) och bakgrunden fyller hela skärmen; torn och lava fortsätter ända ut i sidokanterna så letterboxen blir en del av arenan.
- Kontroller lagom: sidoknapparna (⚡/🛡/💨) 64→56 px och tätare staplade, hoppknappen 96 px kvar som i hinderbanan, HUD/exit lite mindre, meddelandetexten under HUD-pillen i stället för bakom den.
- **Att veta:** reproducerat och testat headless iPhone landscape 852×393, DPR 1,25 och DPR 2, mock, inga sidfel: före Kronstad-färger i höger-/bottenhörnen, efter arenafärger i alla fyra hörn (lila upptill, lava nedtill), countdown→fight, rörelse/hopp, exit tillbaka till Kronstad. Riktig iPhone ej testad — Robins speltest avgör.
- Filer: js/duel.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v633 · 2026-12-15 · Muse
**Marshmallow Duel-läge (Robin 20:17: portal där man köar mot andra spelare eller bottar, party mot party, 2v2/1v1/3v3).**
- Ny modul js/duel.js: duellportal i Kronstad öppnar panel med lagstorlek 1v1/2v2/3v3, "Mot bottar" startar direkt, "Mot spelare" köar via events (som arenakön) — party hålls i samma lag, bottar fyller ut efter 20 s om det behövs.
- Plattformsarena över lavagrop, power-ups faller ner från generatorn: pistol (3 skott), mina, TNT (spränger plattformar), osynlighet, sköld, stövlar (högre hopp) och dödskalle (dödlig att röra). Knuff vid dash/spring, block mot träffar framifrån. Först till 3 rundor, vinst ger 150 guld + 60 XP.
- Kontroller som hinderbanan: flytande joystick + hopp/dash/block/⚡-knappar (touch), A/D + Space/W + Shift + F + E (PC), spak/X/Cirkel/fyrkant/Triangel (handkontroll).
- Multiplayer: positioner via presence i eget zonrum + WebRTC-mesh mot matchens spelare (desired/pos i 11-start utvidgade), träffar via events till den träffade (egen figur auktoritativ), bottar simuleras av värden och följer med i värdens presence.
- **Att veta:** testat headless mobil landscape med mock, inga sidfel: portal i Kronstad, panel, 2v2 mot bottar (4 fighters, lag 2+2), countdown, rörelse/hopp med tangenter, pistol 100→66 hp, TNT 31→28 plattformar, power-up-spawn, rundslut + poäng + nästa runda, kö-info och kö-fyllning med bottar efter 20 s, exit tillbaka till Kronstad. Riktig multiplayer/iPhone/handkontroll ej testad — Robins speltest avgör, särskilt kömatchning party mot party och RTC-länkarna i duellen.
- Filer: js/duel.js (ny), js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v632 · 2026-12-15 · Muse
**Space i hinderbanan öppnar inte längre SPELARE-panelen (Robin 17:06 skärmbild: Space öppnade panelen i stället för att hoppa).**
- Vattentät spärr i tre lager: hinderbanans tangenthanterare kör nu i capture-fasen med stopPropagation (huvudspelets Space/F/Shift-hanterare ser aldrig hinderbanans tangenter) och preventDefault på keyup (fokuserad knapp aktiveras inte av Space); doAct() vägrar när PV.on; interact-knappen döljs i hinderbanan och ACT/fokus rensas vid inträde.
- **Att veta:** testat headless med ACT=peer + fokuserad knapp i hinderbanan: Space/W hoppar (dy −113), ingen panel, ingen knappaktivering; F öppnar ingen panel; interact-knappen dold; inga sidfel. Trolig orsak hos Robin var gammal cachad JS (v631 hade precis blivit live) — ladda om sidan om det ändå händer.
- Filer: js/provning.js, js/3-strid.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v631 · 2026-12-15 · Muse
**Space hoppar i hinderbanan (Robin 16:54: hoppa med Space eller W på PC).**
- W/pil upp fungerade redan; Space stoppades av huvudspelets capture-handler (interact/anfall) med stopImmediatePropagation innan hinderbanans lyssnare såg den. Handlern släpper nu igenom Space när PV.on, provning.js hanterar hoppet.
- **Att veta:** testat headless PC-tangentbord: Space/W/pil upp hoppar (dy −113/−116/−113), D/Shift/F fungerar, inga sidfel. Handkontroll verifierad igen med gamepad-mock (spak/pilar/X/Cirkel/fyrkant i hinderbanan + huvudspelet).
- Filer: js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v630 · 2026-12-15 · Muse
**Handkontroll robust i hinderbanan + huvudspelet (Robin 16:26: kontrollen verkar inte fungera efter joystick-ändringarna).**
- Gamepad-mock genom PADDEF-ommappningen fungerade redan (spak/pilar/X/Cirkel/fyrkant i hinderbanan, spak/anfall/rulla/parera/pilar i huvudspelet), så felet är enhetsspecifikt.
- Robusthet: buttons/axes normaliseras som array-like överallt (padInput, padPick, padPoll) — förut blev BT tom eller .some/.map kastade om Safari/Backbone exponerar dem som array-like, och då dog knapparna/spaken. Hinderbanan accepterar också fysiska fyrkant/pilar som fallback om ommappningen inte är aktiv på enheten, och spaken ger analog fart.
- **Att veta:** testat headless gamepad-mock i båda lägena (ommappad + icke-ommappad array-like), inga sidfel. I icke-ommappat läge fungerar hinderbanan helt; huvudspelets parera/pilar kräver fortfarande ommappningen. Riktig handkontroll/iPhone ej testad — Robins speltest avgör; om det fortfarande inte fungerar behövs: huvudspelet eller hinderbanan, vilka knappar/spak, Safari eller Chrome.
- Filer: js/provning.js, js/7-v6.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v629 · 2026-12-15 · Muse
**Runringen borttagen + dash/block synlig för andra spelare (Robin 15:57 valde bort runringen; 15:58 dash/block ska synas).**
- Runringen under egen figur och andra spelare (v504) borttagen; aura döljs fortfarande vid simning.
- Hinderbanan: presence bär dash/blk, partymedlemmar ritas lutade vid dash och med blockbåge + 🛡 vid block; ghost-inspelningen bär samma flaggor.
- Huvudspelet: roll/dash syntes nästan aldrig för andra (lk.rl fanns men LKF uppdaterades inte vid rollstart) — nu uppdateras LKF vid start/under/slut. Block/parering syntes redan via lk.pb.
- **Att veta:** testat headless mobil landscape, inga sidfel: ingen runring på bild, lk.rl 0→0,6→borta, pv-presence dash/blk 0/1 korrekt, peers synkade med dash/block och ritade så på skärmbild. Riktig multiplayer/iPhone ej testad.
- Filer: js/11-start.js, js/provning.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v628 · 2026-12-15 · Muse
**Hinderbana flytande joystick + ljudeffekter (Robin 15:50: centret där vänster tummen sätts; ljud för hopp/dash/block osv).**
- Kategori: Kontroller/ljud. Joysticken är flytande: centret sätts där tummen landar på vänster sida (zon 46 % × 78 %, klampat så basen syns), knob följer analogt, släpp nollställer och joysticken återgår till viloläget nere vänster. Multi-touch: bara första tummen styr, hoppknappen höger orörd.
- Ljudeffekter via spelets SFX-motor (respekterar SETG.sfx): hopp, dubbelhopp, dash, block upp, blockerad träff, landning (volym efter fallhastighet), checkpoint, mål, tramp, skada. Gamla snd('jump'/'roll'/'block') var tysta — nycklarna saknades i SFX. Dash buffras nu som hopp så korta tap inte missas mellan frames.
- Testat headless mobil landscape 844×390 touch, mock, inga sidfel: tumme på 230,170 gav center exakt där, +52 px gav joy.x 0,81 och spelaren rörde sig 130 px, släpp återställde viloläge, andra landning 120,300 vänster −0,78. Ljudräknare: pvjump/pvdjump/pvdash/pvblockup/pvblock/pvland/pvcp/pvgoal/hurt alla triggade, SETG.sfx=0 gav inget ljud. Skärmbild.
- Att veta: riktig iPhone ej testad — Robins speltest avgör joystick-känslan och ljudnivåerna.
- Filer: js/provning.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v627 · 2026-12-15 · Muse
**Hinderbana touch-kontroller (Robin 15:39: nästan halvt hopp på touch, vill ha joystick vänster + större hoppknapp).**
- Kategori: Kontroller/buggfix. Rotorsak halva hoppet: variabel hopphöjd kapade vy till -240 vid släpp, och knapparnas pointerleave släppte tidigt när fingret gled. Nu kapas touch-hopp aldrig (fullt hopp vid tryck, dubbelhopp som förut; tangentbord/handkontroll behåller variabel höjd) och knapparna använder pointer capture.
- Joystick på vänster hand (analog, dödszon) ersätter ◀/▶-knapparna; hoppknappen 64→96 px, dash/block staplade till vänster om den.
- Testat headless mobil landscape 844×390 touch, mock, inga sidfel: kort touch-tap apex 125 px (fullt ~130, kapat ~55), dubbelhopp 223 px, joystick analog (litet utslag 0,16, fullt 1,0, spelaren rörde sig 185 px på 0,7 s), geometri utan överlapp, skärmbild.
- Att veta: riktig iPhone ej testad — Robins speltest avgör joystick-känslan.
- Filer: js/provning.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v626 · 2026-12-15 · Muse
**Offline-randen borttagen helt (Robins val 15:21).**
- Kategori: Grafik/prestanda. Ingen varningsrand och ingen grå toning på offline/urtabbade peers längre; bara "· offline" i röd namnplatta kvar. Silhuettmasken (v546/v551/v625, drawOfflineSilhouette + cache) raderad ur js/5-grafik.js; drawPeerHero ritar figuren som vanligt, avskedsfiguren (drawLostPeer) fadear med alfa i stället för grå silhuett.
- Testat headless mobil landscape, Low, mock, inga sidfel: 10 offline peers draw() median 7,7 ms (10 online 7,9; 20 offline 9,7), skärmbild visar figurer utan rand/toning med "· offline" kvar.
- Att veta: riktig surfplatta/iPhone ej testad — Robins speltest avgör.
- Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v625 · 2026-12-15 · Muse
**Kategorier:** Prestanda, Buggfix
- **Offline-silhuetten var peer-kostnaden (Robin surfplatta: Low 140 fps ensam i Ärkedemonens sal, 36 fps bland ~10 urtabbade).** Rotorsak i `drawOfflineSilhouette` (js/5-grafik.js): cachen rymde 8 poster, så vid 10 peers vräktes den och varje peer byggde om masken (figur-render + getImageData + 17 dilate-drawImage på 560×520) varje frame; randkompositionen gjordes dessutom om per peer/frame (3 fulla canvasops + ~48 fillRect), ombyggnad var 0,3 s synkad för alla, och avskedssilhuetten (lostPeers) saknade cache-nyckel och byggdes om varje frame. Fix: cache 24 med LRU, 4 för-renderade randfaser per post (per frame bara 2 drawImage av beskuren 160×180-yta), ombyggnad ~0,9–1,3 s spridd per peer med max 1 ombyggnad per frame (föråldad post används under tiden, ny peers silhuett kommer nästa frame), halv maskupplösning på Low/Medium, cache-nyckel på avskedssilhuetten. Utseendet detsamma: grå toning + marscherande röda/grå varningsstreck tätt runt figuren.
- **Att veta:** Probe headless mock, mobilstorlek Low, draw() median: 0 peers 4 ms, 10 online 8 ms, 8 offline 440→7 ms, 10 offline 491→29 ms, 10 away/juggling 515→15 ms, 20 offline 951→35 ms. Band/tint pixelverifierade (röda+grå pixlar kvar), inga sidfel, node --check grön. Headless är mjukvaruraster — riktig surfplatta/iPhone ej testad, Robins speltest på Pad 6 avgör. Notera: 140 fps tyder på att v624:s 60 fps-tak ännu inte laddats i den fliken. Claim-raden borttagen.
- **Filer:** js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v624 · 2026-12-15 · Muse
**Kategorier:** Prestanda
- **Surfplatta-prestanda steg 2 (Robin godkände 1+2+3 14:48): frame-tak 60 fps.** Huvudloopen var okapad, så på Pad 6:s 144 Hz-skärm försökte spelet köra 144 fps (värme/strypning, och Auto-nivåernas FPS-trösklar förutsätter 60). Nu fasbevarande 60 fps-schema i `frame()`: för tidiga rAF hoppas över, på 60 Hz-skärm körs varje frame som förut. Tillsammans med v623 (DPR-tak ~2,8 Mpx i Auto på touch, Medium-DPR 1,5, Medium-start på stor canvas) är 1+2+3 klara.
- **Att veta:** Probe headless mock, syntetiska frame()-anrop i 1 s: 144 Hz 145→61 pass, 120 Hz 61 pass, 60 Hz 61 pass (oförändrat). Surfplatta DPR 1,47/2,8 Mpx på Ultra–Medium (var 2/5,2 Mpx), iPhone DPR 2 kvar på Ultra/High, PC DPR oförändrad. node --check grön. Sidfelet i proben (`room.presence().catch`, mocken) fanns även i baslinjen. Riktig surfplatta/iPhone/PC ej testad — Robins speltest på Pad 6 avgör. Claim-raden borttagen.
- **Filer:** js/11-start.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v623 · 2026-12-15 · Muse
**Kategorier:** Prestanda
- **Surfplatta-prestanda steg 1+3 (Robin godkände 1+2+3 14:48):** i Auto takas DPR efter canvaspixlar (~2,8 Mpx) på touch-enheter — Xiaomi Pad 6 (1440×900/DPR 2) ritade 5,2 Mpx, nu DPR ~1,47 och 2,8 Mpx. Medium-nivån i Auto (<45 fps) sänker dessutom DPR till max 1,5 redan där (förut först på Low <30 fps), och stor touch-canvas startar på Medium i stället för Ultra och klättrar gradvis om FPS håller. Mobilens lilla canvas når aldrig pixeltaket (iPhone DPR 2 kvar på Ultra/High), PC utan touch och manuella nivåer orörda.
- **Att veta:** Probe headless mock: surfplatta startnivå Medium, DPR per Auto-nivå ul/hi/me 1,47 (var 2), lo 1,25; iPhone ul/hi 2, me 1,5, lo 1,25. node --check grön. Ett sidfel i proben (`room.presence().catch` i mocken) fanns även i baslinjen före ändringen. Riktig surfplatta/iPhone ej testad — Robins speltest avgör. Steg 2 (60 fps-tak) kommer som nästa delversion.
- **Filer:** js/partiklar.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v622 · 2026-12-15 · Muse
**Kategorier:** Prestanda · Synk
- **Dataminskning steg 4/4: lk bara vid ändring i smala zonpaketet (Robin valde 2+3+4 14:34):** utseendet (lk, ~200 byte) följde förut med varje smalt zonpaket (33 ms vid rörelse). Nu jämförs lk mot senast skickade och följer bara med när den ändrats; mottagaren slår ihop med senaste fulla presence och fullt paket (1 ggr/s + zonbyte) bär alltid lk. Ändring (stealth, mount, utrustning, away) syns direkt i nästa paket som förut, och bridgen bär över lk om ett paket skrivs över före flush vid trängsel (66 ms-takten).
- **Att veta:** Probe headless mock, 10 s rörelse i vildzon före/efter hela 2+3+4: zonpaket 4 057 → 3 071 B/s, lk i 175/175 → 11/183 zonpaket, beacon 565 → 197 B/s, auktionshus-lyssnaren av i vildzon. lk-ändring i probe gav lk i direkt följande zonpaket. Inga sidfel, node --check grön. Dynamiska lk-fält (fiske-mål, zon-cirklar med nedräkning) ändras löpande och följer då med som förut — korrekthet före besparing. Claim-raden borttagen, dataminskning 2+3+4 klar; steg 1 (events till zonrum) ej valt. Riktig multiplayer/iPhone ej testad.
- **Filer:** js/3-strid.js, firebase-bridge.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v621 · 2026-12-15 · Muse
**Kategorier:** Prestanda · Auktionshuset
- **Dataminskning steg 3/3: auktionshus-lyssnaren bara när panelen är öppen eller i Kronstad (Robin valde 2+3+4 14:34):** förut startade ahInit automatiskt efter ~15 s och stängdes aldrig — upp till 400 dokument med varje ändring globalt, hela sessionen, oavsett zon. Nu står lyssnaren på bara när auktionspanelen är öppen eller spelaren är i Kronstad (marknadsstånden och sålt-notiserna där), och stängs av (ahStop) i vildzon/dungeon/raid. ahList behålls cachad så panelen visar senaste listan direkt vid öppning medan färska data hämtas; sålt-notiser kommer via ahSeen när lyssnaren startar igen.
- **Att veta:** Probe headless mock före/efter: ahUnsub på överallt förut (vildzon/Kronstad/panel), efter av i vildzon, på i Kronstad och med panelen öppen, av igen tillbaka i vildzon. Inga sidfel, node --check grön. Pris: sålt-notis och marknadsstånd uppdateras först när man kommer till Kronstad eller öppnar panelen. Claim-raden står kvar — steg 4 (lk bara vid ändring) återstår. Riktig multiplayer/iPhone ej testad.
- **Filer:** js/3-strid.js, js/7-v6.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v620 · 2026-12-15 · Muse
**Kategorier:** Prestanda · Synk
- **Dataminskning steg 2/3: global beacon smalare och långsammare (Robin valde 2+3+4 14:34):** beacon i rooms/main skrivs nu varannan sekund i stället för 2 ggr/s, och inspect-data (iv, utrustningslistan) följer bara med var 10:e sekund i stället för varje sekund. Beacon-paketet plockar bara fälten online-lista/grupp/klan/äldre klienter behöver; lk tas ur senast sedda utseende så beacon aldrig skriver över nyare lk från zonpaketet (stealth/away). Zonpaketen (33 ms) orörda. lastPres slår nu ihop senaste fulla paket med smala, så meWrite aldrig skriver över beacon/zonnod med ett smalt paket utan namn.
- **Att veta:** Probe headless mock, 10 s rörelse i vildzon före/efter: beacon 565 → 197 B/s (−65 %), skrivningar 25 → 10, iv i beacon 5 → 1 per 10 s; zonpaket oförändrade. Inga sidfel, node --check grön. Pris: online-lista/gruppframes för spelare i andra zoner uppdateras varannan sekund i stället för varje halvsekund, inspect på annan-zon-spelare kan vara upp till 10 s gammal, äldre klienter ser rörelse ryckigare. Claim-raden står kvar — steg 3 (auktionshus-lyssnare) och 4 (lk bara vid ändring) återstår. Riktig multiplayer/iPhone ej testad.
- **Filer:** firebase-bridge.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v619 · 2026-12-15 · Muse
**Kategorier:** Grafik · Hunter
- **Hunter pet i 18 vinklar (Robin 14:17, godkände ark/animation 14:25):** varg och björn (drawPetAnimal i js/6-v5.js) ritades förut bara med vänster/höger-flip. Nu samma metod som monsterfamiljerna v610-v614: blicken kvantiseras till 18 steg à 20°, delarna projiceras (framåt/sidled/höjd, markkompression 0,45) och djupsorteras — bortre ben/öra bakom kroppen, nära framför, svans projicerad, ögon bara mot betraktaren, ett öga i profil, inget bakifrån. drawCp i js/5-grafik.js skickar nu companionens face; peers utan face faller tillbaka på flip. Bara ritning, ingen mekanik.
- **Att veta:** Ark 18 vinklar för varg + björn och animation visade för Robin och godkända före push. Headless mock, inga sidfel, node --check grön på båda filerna, arken ögonkollade cell för cell. 20°-steg (sprite-känsla), vargens svans syns över ryggen framifrån, peer-companion får bara flip-riktning (face synkas inte för peers). Tämjd best (beast) använder monsterfiguren och är orörd. Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
- **Filer:** js/6-v5.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v618 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Raid
- **Husdjur attackerar nu raidbossar/Nidhögg (Robin godkände 14:15, rest från v616/v617):** petTick i js/9-v10.js sökte mål via sphMobsOnly och exkluderade raidb, så husdjuret träffade aldrig RAM-raidbossarna eller Nidhögg (DM). Dessutom blockerade wild()/safeAt-grinden hela raidzonen (wild() är falsk i raid och safeAt faller tillbaka på !wild()). Fix: sphMobsOnly → sphMobs utan raidb-exkludering, och raid/drake-zonerna släpps förbi wild/safe-grinden i petTick.
- **Att veta:** Reproducerat i probe före fixen: husdjuret 0 skada på raidboss och 0 på Nidhögg (S.dmg 304). Efter: 37 skada på raidbossen och 36 på Nidhögg (≈12 % av S.dmg, husdjurets andel). Headless mock, inga sidfel, node --check grön. Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
- **Filer:** js/9-v10.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v617 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Raid
- **Pareringens motattack träffade aldrig raidbossar/Nidhögg (Robin godkände fix 14:08, rest från v616):** parryMul i js/9-v10.js sökte närmaste monster inom 120 px via sphMobsOnly, som bara innehåller vanliga mobs — RAM-raidbossarna och Nidhögg (DM) fanns aldrig med, så motattacken (1,5× skada) träffade bara adds eller ingenting i raid/drake. Fix: sphMobsOnly → sphMobs, samma lista som v616 gav projektiler/närstrid/AoE. Stun-villkoret (!wb && !raidb) oförändrat, så bossar stunnas fortfarande inte.
- **Att veta:** Reproducerat i probe före fixen: motattack 0 skada på raidboss och 0 på Nidhögg (S.dmg 308). Efter: 491 skada på raidbossen och 518 på Nidhögg (≈1,5× med varians/pansar). Headless mock, inga sidfel, node --check grön. Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
- **Filer:** js/9-v10.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v616 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Raid
- **Ingen klass gjorde skada på raidbossar med basattack/baskill (Robin 13:50: hunter verkar inte göra damage i raids):** nya raidsystemets bossar ligger i RAM (js/10-v11.js), inte i mobs, och Nidhögg i DM. sphMobs i js/spatial.js inkluderade bara gamla BM + mobs, så allt som går via sphMobs missade bossarna helt: projektiler (hunter/magiker/präst basattack + Pilregn/Eldklot), närstridsbågen, area/AoE, nearest/aim och bottarnas botEnemy. Bara siktade target-spells via targets() träffade. Fix: sphMobs inkluderar nu levande RAM-bossar i raidzonen och DM i drake-zonen (samma direktkoll som BM, aldrig i griden; sphMobsOnly orörd så separation/knuff/threat-scans beter sig som förut), och sphRebuild räknar med deras radie i maxR.
- **Att veta:** Reproducerat i probe före fixen: alla 9 klasser 0 skada med basattack+baskill mot raidboss, sphMobs tom. Efter: alla 9 klasser gör skada (hunter 19 693, magiker 18 086, krigare 14 230, paladin 5 763, rogue 21 774, dh 18 616, warlock 19 568, druid 7 811, präst 17 584 på 14 attacker var), sphMobs/nearest hittar bossen, DM inkluderas i drake-zonen. Headless mock, inga sidfel, node --check grön. Riktig multiplayer/iPhone ej testad — Robins speltest avgör. Bottar hittar nu också bossen via botEnemy utan tab-mål.
- **Filer:** js/spatial.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v615 · 2026-12-15 · Muse
**Kategorier:** Nätverk · Invasion
- **WebRTC i demoninvasionens röda cirkel (Robin 13:19):** spelare inne i cirkeln (r 640 kring portalen, även ockupationscirkeln) kopplar WebRTC-mesh mot varandra — närmaste spelare i cirkeln, max 8 länkar totalt. Positioner 33 ms + combat (mob-kopia med dedupe, heal/spx riktade) via RTC som i dungeon, Firebase-presence/events parallellt som fallback. Lämnar man cirkeln kopplas länkarna ner (hysteres 640 in / 700 ut mot fladder på kanten). `window.__invCircle` i js/demoner.js exponerar cirkeln; mesh-valet i `desired()` i js/11-start.js.
- **Att veta:** Testat tre klienter headless mock+stub, inga sidfel, node --check grön: två i cirkeln länkade (ctx invasion, pos+ev öppna), tredje utanför cirkeln fick ingen länk, heal till länkad gick bara RTC, till olänkad Firebase; tredje klev in i cirkeln och meshen blev komplett 3/3; Anna lämnade cirkeln och hennes länkar kopplades ner medan Bjorn-Cecilia låg kvar. Riktig multiplayer/iPhone ej testad — Robins speltest avgör, särskilt med många spelare i cirkeln (taket 8 närmaste) och utan TURN (~20-35 % mobil utan direktlänk stannar på Firebase). Rebasad ovanpå v614 (monster familj 4+5 tog v614 och rörde js/demoner.js) — deras kod intakt, min demoner-ändring är bara __invCircle-raden.
- **Filer:** js/11-start.js, js/demoner.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v614 · 2026-12-15 · Muse
**Kategorier:** Grafik · Monster
- **Monster i 18 vinklar, familj 4+5 (Robin 11:55, godkände ark/animation 13:50):** demoninvasionens 6 — Avgrundshund, Valvets bödel, Själsslukare, Avgrundsspindel, Portalväktare och Mal'Zareth — samt Jättedraken (världsbossen) ritades förut bara med vänster/höger-flip. Nu 18 vinklar med samma projektion som familj 1–3: blickriktningen kvantiseras till 18 steg à 20°, delar projiceras (framåt/sidled/höjd, markkompression 0,45) och djupsorteras — bortre arm/ben/vinge bakom kroppen, nära framför. Ögon bara mot betraktaren, ett öga i profil, inget bakifrån. Befintliga poser/attacker behållna (hundens utfall, bödelns AoE-båge, själens life-drain, spindelns giftspott/nät, väktarens jordbävning/sköldbubbla, Mal'Zareths fear-ringar/kedjor, drakens eldandning längs blickriktningen); demonhund-mounten, portalen, kristallen och Nidhögg orörda. Bara ritning, ingen mekanik/balans. Därmed har alla monster och bossar 18 vinklar (Nidhögg 16 sedan v591).
- **Att veta:** Ark 18 vinklar före/efter + attack-ark per figur, tillståndsark och ~20 s animation visade för Robin och godkända före push. Headless, inga sidfel, node --check grön: 7 figurer × 18 vinklar × idle/gång/attack/träff + attackkurvans faser + mount/portal/kristall = 1 407 ritningar, 0 fel; invasionslogiken i js/demoner.js byte-identisk från drawDemonPortal och nedåt. Vinkeln hoppar i 20°-steg (sprite-känsla); humanoiderna smalare i ren profil, själens mantel tunn lins i profil, drakkroppen kapselformad fram/bakifrån. Prestanda med full invasion och riktig iPhone återstår Robins speltest. RTC-invasionen (#402) överlappar js/demoner.js men bara grafikdelen är ändrad här — rebasa ovanpå.
- **Filer:** js/demoner.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v613 · 2026-12-15 · Muse
**Kategorier:** Grafik · Monster
- **Monster i 18 vinklar, familj 3 (Robin 11:55, godkände ark/animation 13:18):** alla 7 raidbossar — Gravvaktaren, Frostdrottningen, Själaslukaren, Ärkedemonen, Frostväktaren, Isvävaren och Isdrottningen — ritades förut som sidoprofilfigurer med bara vänster/höger-flip. Nu 18 vinklar i js/boss-anim.js med samma projektion som familj 1/2: blickriktningen kvantiseras till 18 steg à 20°, delar projiceras (framåt/sidled/höjd, markkompression 0,45) och djupsorteras — bortre arm/ben/vinge bakom kroppen, nära framför. Ögon bara mot betraktaren, ett öga i profil, inget bakifrån. Befintliga poser (idle/andning, gång, vindup+slag, cast, träff, raseri, dödsfall) oförändrade; vapen/sköld/stav/yxa följer handen med rätt overlay, mantel/klänning/hår/vingar/svans på ryggsidan, kronor/horn/tiara som ringar. Aura, partiklar, cast-ring, skugga, gradientmaterial, ädelstenar och runor behållna. Bara ritning, ingen mekanik/balans; generisk bossbehandling (dungeon/världsboss) och Nidhögg orörda.
- **Att veta:** Ark 18 vinklar före/efter + attack-ark per boss, cast-ark, tillståndsark och ~20 s animation visade för Robin och godkända före push. Headless, inga sidfel, node --check grön: 7 bossar × 18 vinklar × 6 tillstånd × 2 livnivåer × oldFig av/på = 3 024 ritningar, 0 fel. Vinkeln hoppar i 20°-steg (sprite-känsla); Gravvaktarens sköld syns knappt i profil höger (bortre armen), Ärkedemonens yxa täcker bröstet framifrån i idle/attack, drottningarnas fria arm kan se utsträckt ut framifrån i vissa gångfaser. Prestanda med flera bossar + partiklar ej mätt, riktig iPhone återstår Robins speltest. Familj 4 (demoninvasionens 6) + 5 (världsbossdraken) byggs lokalt för godkännande.
- **Filer:** js/boss-anim.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v612 · 2026-12-15 · Muse
**Kategorier:** Grafik · Monster
- **Monster i 18 vinklar, familj 2 (Robin 11:55, godkände ark/animation 12:57):** Urskogens djur — Skogsvarg, Urbjörn, Kronhjort, Jätteälg och Stormkorp — ritades förut bara med vänster/höger-flip. Nya `urQuad18`/`urBird18` i js/11-start.js med samma projektion som familj 1: blickriktningen kvantiseras till 18 steg à 20°, delar projiceras (framåt/sidled/höjd, markkompression 0,45) och djupsorteras — bortre ben/öra/horn/vinge bakom kroppen, nära framför. Ansikte/ögon bara mot betraktaren, ett öga i profil, inget bakifrån; hjortens gren-horn och älgens skovelhorn speglas med bortre hornet bakom huvudet. Gång med diagonal ben-sving, korpens vingflax/hovring; attack längs blickriktningen med bett, tassvep, hornstöt eller näbbdyk. Bossvarianterna (mörk Gråfäll, vit Silverhorn, Svartvinge), dungeon-look UW/UB/UH/bird, träffblink, vtint och `SETG.oldFig` (gamla ritningen) behållna. Bara ritning, ingen mekanik/balans.
- **Att veta:** Ark 18 vinklar före/efter + attack-ark per djur, bossark, dungeon-ark och 17 s animation visade för Robin och godkända före push. Headless, inga sidfel, node --check grön: 12 typer × 18 vinklar × 7 varianter × oldFig av/på = 3 024 ritningar, 0 fel. Vinkeln hoppar i 20°-steg (sprite-känsla); vargens svans sticker upp bakom huvudet framifrån, korpens bortre vinge tunn spets i ren profil, hjortens horn raka pinnar rakt framifrån. Prestanda med många djur ej mätt, riktig iPhone återstår Robins speltest. **Versionskrock:** familj 2 och gammal-figur-fixen pushades båda som v611 (52a4c872 + 3d81795e) — bådas kod är intakt på main, men familj 2:s loggpost/brevlådemeddelande skrevs över och cache-busten av js/11-start.js föll tillbaka till ?v=607. v612 återställer posterna och cache-bustar js/10-v11.js, js/11-start.js och js/provning.js till 612. Familj 3 (raidbossarna 7) byggs lokalt för godkännande; därefter demoninvasion och världsbossdraken.
- **Filer:** js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md (koden i js/11-start.js + js/provning.js redan på main i de två v611-commitsen)

### v611 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Grafik · Figur
- **Nya spelarfiguren på party/ghost i Valvets prövning och arenabottar (Robin 12:51):** figur-dispatchen i js/10-v11.js gav nya figuren (drawPhonePoseHero) bara till spelaren och peers i peers-mapen; prövningens partymedlemmar (egen ref-objekt), ghosten (ref=PV.p) och arenabottarna (ref=mob) föll till gamla drawHero2. Nu får även arenabottar (arb/ai, både övningsbot och PvE-arena) och prövningens party/ghost (_pvFig-markering i js/provning.js) samma renderer som spelaren. Party/ghost ritas dessutom i samma skala som spelaren (1.18) och ghosten springer åt rätt håll med springfas ur inspelningen i stället för att glida i idle-pose. NPC:er, följarbottar och humanoida monster (lk.mon) orörda.
- **Att veta:** Reproducerat och verifierat headless mobil landscape 844×390 med mock, inga sidfel, node --check grön. Före: gamla figuren ritades ~2×/frame i prövningen (party+ghost) och ~1×/frame för arenaboten, skärmbilder före/efter. Efter: 0 anrop till gamla figuren i båda lägena, party/ghost/arenabot syns med nya figuren bredvid spelaren. Riktig multiplayer/iPhone återstår Robins speltest. Monster18 familj 2 (claim ovanpå) orörd — överlappet är bara BUILD/version/LOGG/BREVLADA, den som pushar sist tar nästa nummer.
- **Filer:** js/10-v11.js, js/provning.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v610 · 2026-12-15 · Muse
**Kategorier:** Grafik · Monster
- **Monster i 18 vinklar, familj 1 (Robin 11:55, godkände ark/animation 12:16):** Gast, Frostvarg, Lavagolem, Skorpion och Stormörn ritades förut bara med vänster/höger-flip. Ny `drawMob18` i js/5-grafik.js kvantiserar blickriktningen till 18 steg à 20° och projicerar delarna (framåt/sidled/höjd, markkompression 0,45) med djupsortering — bortre ben/vinge/arm/öra bakom kroppen, nära framför. Ansikte bara mot betraktaren, ett öga i profil, inget bakifrån. Gångsving, svans, vingflax, gastens svävning/fållvågor; attack är utfall längs blickriktningen + bett, nävslam, klosnapp/gaddstöt, klor eller öppen mun per typ. Bossvingar, rare-krona, elitring, frys/stun, träffblink, dungeon-tint och raidb-färger som förut; `SETG.oldFig` behåller gamla ritningen. Zondungeonernas monster med dessa förebilder (look 2,4,5,7,9) ärver vinklarna. Humanoida basmonster var redan vridbara; Nidhögg har 16 vinklar sedan v591.
- **Att veta:** Inventering av alla monster/bossar + ark 18 vinklar före/efter och attack-ark per typ + 14 s animation visade för Robin och godkända före push. Headless, inga sidfel, node --check grön: alla 10 bastyper × 18 vinklar × oldFig av/på, boss/rare/tint/frys/träff/lunge, raidb-gast/golem. Vinkeln hoppar i 20°-steg (sprite-känsla); golemens profil är smal och vargens nos/örnens näbb syns över ryggen bakifrån. Prestanda med många monster ej mätt, riktig iPhone återstår Robins speltest. Familj 2 (Urskogens djur) byggs lokalt för godkännande; därefter raidbossar, demoninvasion, världsbossdraken.
- **Filer:** js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v609 · 2026-12-15 · Muse
**Kategorier:** Grafik · Figur
- **Horn och svans i 18 vinklar (Robin 11:36, godkände ark/animation 11:44):** spelarfigurens horn var samma frontpar i alla vinklar (i profil två åtskilda horn, bagghornens lockar flöt över ansikte/hår även bakifrån) och svansen stack ut i sidled framifrån och gömdes helt av manteln bakifrån. Nya projicerade `drawHorns`/`drawTail` i js/7-v6.js (anrop i js/5-grafik.js + js/10-v11.js): hornen sitter på var sin sida av huvudet (longitude per typ små/bagg/demon) och projiceras runt varvet med bakåtlut i profil, bortre hornet ritas före huvudet så basen täcks och nära hornet efter hår/hjälm. Svansen utgår från ryggraden och projiceras i djupled — förkortad med spetsen kikande fram bredvid kroppen framifrån, full bakåt i profil, över manteln i bakre halvan så den syns bakifrån (ryggskölden täcker fortfarande roten). Gäller spelare, bot/NPC, monster och gamla figurstilen; bottarnas horn var redan vinkelprojicerade och är orörda. Rävsvansen är nu en avsmalnande form med mindre vit spets i stället för en klump.
- **Att veta:** Ark 18 vinklar (20°-steg) före/efter för demon, bagg/räv, små horn+gång, bot/NPC och ridning + 9 s animation visade för Robin och godkända före push. Inga sidfel, node --check grön på alla tre ändrade filer. Vid ridning göms svansen mest av riddjur/ryggsköld, bara spetsen kikar fram i vissa vinklar; rävsvansen läses ganska rak fram-/bakifrån av förkortningen. Hjälm+horn, simning och sittande ej arkade separat. Riktig iPhone återstår Robins speltest.
- **Filer:** js/7-v6.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v608 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Innehåll
- **Checkpoints står aldrig på rörlig eller fallande mark (Robin 11:19):** genereringen valde närmaste plattform vid 30/58/85 % utan att kolla typ — audit av alla 10 banor hittade checkpoints på rörlig plattform (bana 7+8, respawn bars iväg av plattformen) och på fallande plattform (bana 2–5, respawn föll när plattformen släppte). Ny regel `pvFixCps`/`pvCpSpot` i js/provning.js flyttar varje checkpoint till närmaste fasta mark (fast mark föredras, aldrig rörlig/fallande, aldrig förbi målet, ingen plattform ovanför som respawn kan landa på, inga spikar; monsterpatrull/yxa undviks inom rimligt avstånd). Regeln körs i bangenereringen, i `PV.importLevel`-valideringen och vid varje banstart, så egna/framtida banor inte kan bryta den. Bana 1 checkpoint 2 flyttad 4400→4320 (hemlig plattform ovanför gjorde att respawn landade där). Respawn landar dessutom aldrig på en rörlig/fallande plattform om fast mark finns under.
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, node --check grön. Före: 2 rörliga + 4 fallande checkpoints, respawn dx/dy upp till 151 px. Efter: alla 30 checkpoints på fast underlag, alla banor grafnåbara (mål + checkpoints), respawn på alla 30 står stilla på fast mark i 2 s, importLevel med checkpoint på rörlig/fallande flyttas till fast mark. Riktig iPhone återstår Robins speltest.
- **Filer:** js/provning.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v607 · 2026-12-15 · Muse
**Kategorier:** Monster · AI
- **Monster har samma pathfinding som bottarna (Robin 09:56):** jagande monster (aggro) gick rakt mot målet och fastnade mot väggar. Nu använder de bottarnas BFS-pathfinding (v600) när siktlinjen är blockerad — ny `mobPathStep` i js/10-v11.js som återanvänder `botPathFind`, anropad från monsterjakten och hemvägen i js/4-system.js mobAI (täcker även jakt på bottar/party-medlemmar och demoner, som går genom samma mobAI) samt Urskogens patrull/distansdjur i js/11-start.js. Fri sikt = raklinje som förut, ingen balans/fart ändrad.
- **Prestanda:** bara aggro/jagande monster med blockerad siktlinje räknar väg. Vägen cachas per monster, räknas om tidigast var ~0,5–0,9 s (stagger) och bara när målet flyttat sig >2 tiles eller vägen är >3 s gammal, max 3 BFS-beräkningar per frame oavsett antal jagande monster.
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, node --check grön. Vägg mellan 12 monster och spelaren: före 0/12 tog sig runt (alla fastnade mot väggen), efter 12/12 nådde spelaren, 37 BFS totalt för 12 monster på ~14 s. Öppen mark regression: raklinje som förut. Riktig iPhone/multiplayer återstår Robins speltest.
- **Filer:** js/4-system.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v606 · 2026-12-15 · Muse
**Kategorier:** Buggfix · Botar
- **Bottarna skakar inte längre fram och tillbaka (Robin 02:32):** rotorsaken var ankomsten i `botMove` — boten tog alltid ett fullt fartsteg (`sp*dt`) ända fram till målpunkten och sköt över den varje frame, så den vände fram och tillbaka (värst melee-dps i strid, vars stridsplats saknade dödzon; uppmätt 17 px oscillation, 32–44 riktningsbyten och 37–49 facing-flippar på 6 s). Fix: ankomst-dämpning i `botMove` (bromsar in sista 44 px, kliver aldrig längre än kvar till punkten; hazard-undvikande i full fart orört) + 15 px dödzon på tankens/melees stridsplats i 11-start (nära nog = stå stilla och titta på monstret i stället för att jaga en punkt som flyttar sig med monstret/tanken).
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, node --check grön. Före: melee path 253/330 px på 6 s med net ~7–10 px. Efter: path 2/0 px, 0 riktningsbyten, tank/healer stilla, idle-formation stilla. Väggregression: alla fyra runt väggen och stilla i formation efteråt. Riktig iPhone återstår Robins speltest.
- **Filer:** js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v605 · 2026-12-15 · Muse
**Kategorier:** UI
- **Mindre egen avatar + smalare target frame (Robin 02:00, skärmbild: avataren uppe till vänster för stor/klumpig, target frame för fet):** egen frame i party-frames-stilen (v602) — avatarcirkel 72→46 px (portrait 66→42, nivåbadge 24→18), HP-bar 15→11 px, mana 9→7 px, barbredd mobil 170→150 px, questrutan flyttad upp (top +82/+76→+56) så den följer den mindre framen. Target frame mobil 160→132 px bred med tunnare HP-bar (9→7 px), mindre namn/debufftext och genomskinligare bakgrund; desktop 230→190 px, HP-bar 14→10 px. Elitraden (+N nivå · Lite starkare) är nu en tunn rad med ellipsis i stället för att radbryta och göra framen hög. Bara CSS i index/test.
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel: avatar 46×46, HP 150×11, mana 150×7, target 132×51 med namn/elitrad/debuff på varsin rad, party-frames under questrutan utan överlapp, läkfokus via egen portrait fungerar. Riktig iPhone återstår Robins speltest.
- **Filer:** index.html, test.html, js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md

### v604 · 2026-12-15 · Muse
**Kategorier:** System
- **Uppdateringsloop v602 utredd (Robin 01:54: "uppdaterar spelet men ingenting händer"):** party-frames-CSS:en fryser ingenting (probe v602/v603 utan sidfel, normala frame-tider; service workern cachar inga filer). Orsaken var cache-busting: v602 ändrade BUILD 601→602 i js/10-v11.js men lät `js/10-v11.js?v=601` stå kvar i index/test, så webbläsaren serverade den cachade v601-filen med BUILD=601 efter omladdningen — version.json sa 602, spelet sa 601, uppdateringen loopade. v603 bumpade `?v=603` på 10-v11.js och bröt loopen. Ny regel i LOGG.md: cache-busta alltid js/10-v11.js till versionsnumret, även om bara BUILD ändrats där. Den här versionen följer regeln (`?v=604`).
- **Att veta:** Pages verifierad live v603 med `10-v11.js?v=603` i index. Om Robin fortfarande ser rutan: stäng spelet helt och öppna igen (rådet står redan i uppdateringsrutan).
- **Filer:** js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v603 · 2026-12-15 · Muse
**Kategorier:** Strid · Känsla
- **Ingen slowmotion vid krit/explosion (Robin 01:51: "när det sker en kritisk träff eller någon träffar med explosion känns det som att saker och ting går i slowmotion"):** det var inbyggt — hitstop frös spelet (dt×0,05) 35 ms vid varje krit, 70 ms vid stor krit (>3× skada) och 60 ms vid combo-finisher, och boss/elitdöd gav slowmotion (dt×0,3) i 0,6–1,3 s via bossFx. I ett pack förnyade varje krit i explosionen frysningen. Alla fyra borttagna och frame() skalar aldrig längre ner dt. Skakning, kritring, KRITISK!-text, blixt/flash/ljud vid bossdöd kvar — bara tidsfrysningen är borta. Ingen balans ändrad.
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, node --check grön. Före: elitdöd hastighetskvot 0,63 (speltid/verklig tid), krit satte hitStop varje gång. Efter: hitStop/slow alltid 0, kvot ~1,0 för en krit, stor krit, explosion mot 12 monster, 4 explosioner på 1 s och elitdöd. Headless frame-kostnad vid explosion är mjukvaruraster, inte iPhone-mått — Robins speltest avgör känslan.
- **Filer:** js/3-strid.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v602 · 2026-12-15 · Muse
**Kategorier:** UI
- **Party-frames kompakt Diablo Immortal-stil (Robin 01:44: v599 tog väldigt mycket plats):** kortbakgrunden borttagen, liten avatarcirkel (24 px mobil) med guldring, namn bredvid, tunn 5 px HP-bar under namnet med procenten vid namnradens slut, liten nivåbadge på avataren, 3 px mana-bar kvar för bottar. Mobil 128 px bred och ~28 px per rad (v599: 154 px, ~37 px/rad) — fyra medlemmar 128×111 px i stället för ~154×150. Läkfokus-valet syns som grön ring runt avataren i stället för runt kortet. Bara CSS i js/party-frames.js; läkfokus/far/dead/offline, portrait- och prövningsdöljning oförändrade.
- **Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, node --check grön: tank/heal/dps-bottar + party-peer med avatar/nivå/tunn HP, bot-mana synlig, egen portrait gav läkfokus, portrait och Valvets prövning dolde ramen, tillbaka synlig. Rebasad ovanpå v601 (stridstext, orörd — enda överlappet BUILD/?v=). Claim-raden försvann i v601-pushen (äldre LOGG-kopia där), inget annat berört. Riktig iPhone återstår Robins speltest.
- **Filer:** js/party-frames.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v601 · 2026-12-15 · Muse
**Kategorier:** UI · Strid
**Ändringar:**
- Stridstext bara egen (Robin 01:37): han ska inte se vad andra gör för damage eller healar — bara sin dmg, skada han tar och heals han får. pop() i js/2-regler.js tar nu en källtagg; andras skada/heal taggas 'other' vid källan och visas aldrig: följarbottarnas skada (hitMob med noMeter), skada/heal på bottar (botHurt/botHeal inkl. Undvek!/Blockerat!-wrappern), arena-botens självheal, monster-heal (healTick, Återhämtning), heal på andra spelare (Läkt/+/HoT) och bot-DoT-tickar (applyDeb bär nu src). Egen utgående skada, inkommande skada (-X HP), heals på spelaren, Immune/Absorberat på spelaren och feedback på egna attacker (Miss/Blockerat/Immune på arena-boten) orörda. Spellnamn/Hån!/bosslabels kvar som förut.
**Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, PASS: egen dmg 512 syns, botens dmg/skada/heal tomt, heal på mig +18 och -31 HP syns, monster-heal tomt, egen DoT syns, bot-DoT tomt, Immune på mig syns; skärmbild visar bara egen 665/+14/-28 HP. node --check grön på alla ändrade filer. Rebasad ovanpå v600 (botformationen); min claim-rad och brevlåda #378 skrevs över av v600-pushen (båda tog #378) — återställt här som #379, v600-posten orörd. Ärligt kvar: riktig iPhone/multiplayer ej testad; peer-skada på monster visades aldrig som siffror och gör det fortfarande inte.
**Filer:** js/2-regler.js, js/3-strid.js, js/4-system.js, js/9-v10.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v600 · 2026-12-15 · Muse
**Kategorier:** Bottar/AI, Strid, Navigation
- **Formation i stället för klump (Robins beställning 01:20):** följarbottarna har nu fasta platser runt spelaren efter färdriktning — tanken ~118 px före, melee-dps på flankerna strax bakom tanken, range-dps ~122 px bakom, healern ~145 px bakom. Platserna är spridda med separation så ingen står precis bredvid spelaren eller varandra, och en plats inne i en vägg flyttas till närmaste fria ruta med sikt till spelaren.
- **Tanken pullar:** i vildzon/dungeon går tanken före och drar monster framför gruppen (inom 620 px från spelaren, i färdriktningen, aldrig i safe-zon/osynlig/död spelare); resten håller formationen tills monstret aggrat. I strid ställer sig tanken på andra sidan monstret och planterar sig där så monstret vänder ryggen mot gruppen (ankare med hysteres — kitar inte längre monstret bort).
- **Melee i ryggen på alla monster** (förut bara stora/bossar): melee-dps söker platsen bakom monstret räknat från tanken, flera melee sprids i vinkel; jagar monstret just den boten slåss den där den står. Range-dps och healer håller sig bakom gruppen ~230–255 px från monstret, healern inom healräckvidd till tanken.
- **Pathfinding runt väggar:** botMove går rakt när sikten är fri, annars BFS-väg över tilen (8 riktningar, ingen hörnskärning) med vägpunkt-utjämning och omväg runt hinder. Fastnar en bot ändå och spelaren är >240 px bort teleporteras den till sin formationsplats efter ~2,2 s (puff-effekt); >900 px-teleporten finns kvar, nu till formationsplatsen.
- **Att veta:** botEnemy väljer först ett redan aggrat monster nära spelaren så gruppen joinar tankens pull. Testat headless med mock: före fixen klumpade bottarna 41–72 px från spelaren och alla fyra fastnade mot en vägg i 12 s; efter fixen spridd formation (tank före, healer bakom, melee på flankerna) och alla fyra runt väggen på ~4 s. Stridsprobe i Glödängarna: tanken pullade ensam, ställde sig på andra sidan och planterade sig, rogue i ryggen, mage/healer ~260–285 px bakom. Inga sidfel. Rebasad ovanpå v599 (party-frames, orörd — enda överlappet BUILD/?v=). Riktig iPhone/multiplayer återstår Robins speltest.
- **Filer:** js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md


### v599 · 2026-12-15 · Muse
**Kategorier:** UI
**Ändringar:**
- Party-frames uppe till vänster som Diablo Immortal (Robin 01:32, skärmbild): egen frame (portrait + HP/mana) överst som förut, under den party-medlemmar och följarbottar med avatar (egen figur med utrustning/frisyr/skägg, cachad per medlem), namn, nivåbadge och HP-bar; mana-bar där manan är känd (bottar — peer-mana synkas inte i presence). Ny modul js/party-frames.js dekorerar befintliga gruppramen (#partyF/pfUI) i stället för att ersätta den, så läkfokus-klick, far/dead/offline och mobilpositioneringen under quest-trackern fungerar som förut. Dubblerade "me"-raden döljs (egen frame finns redan); läkfokus på sig själv sätts med tryck på egen portrait (grön ring). Kompakt på mobil (154 px, avatar 28 px), döljs i portrait (chatten) och i Valvets prövning.
**Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel: tank/heal/dps-bottar + party-peer (nivå 58) med avatar/nivå/HP, bot-mana synlig, peer utan mana-bar, egen portrait gav läkfokus me med ring, portrait dolde ramen med chatten öppen, prövningen dolde den, tillbaka i Lindbyn synlig igen. node --check grön. Överlapp: BUILD-raden i js/10-v11.js (botformationens claim) är enda ändringen i den filen. Ärligt kvar: riktig iPhone/multiplayer ej testad; peer-mana visas inte förrän den synkas i presence.
**Filer:** js/party-frames.js (ny), js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v598 · 2026-12-15 · Muse
**Kategorier:** Buggfix · UI · Teknik
**Ändringar:**
- Världskartan syntes ibland inte (Robin 01:06). Rotorsaker, reproducerade i probe: (1) pergamentkartan regenererades synkront vid varje öppning (cachen gick ut efter 60 s och nollställdes vid stängning i v383) — 1,7–2,6 s frysning headless, menytrycket tog 2,63 s; dubbeltryck under frysningen köades och stängde panelen igen. (2) Kastade ritningen (t.ex. canvasminne på iPhone) genom hela PANELS.map-kedjan lämnades flikar + tom ruta utan tillbaka-knapp, storleksfit eller omritning — exakt "man ser inte världskartan". (3) I Valvets prövning dolde pv-on-CSS:en alla paneler, så kartan öppnades osynlig under banan.
- Fix: pergament-cachen är permanent per storlek och behålls vid stängning (panelcanvasarna släpps fortfarande som i v383); panelen öppnas direkt med "Ritar kartan …"-platshållare och första ritningen sker nästa frame om cachen är tom, annars direkt; ritfel fångas i panelen och i drawWorldMap2 (enkel pergamentbakgrund + zoner/namn ritas ändå, felet rapporteras via repErr i stället för att sväljas); båttimerns omritning var 500:e ms fungerar nu alltid som återförsök. Öppnad panel syns ovanpå banan i prövningen (#pnl undantagen i pv-on, z-index 65; portrait-chatten fortfarande överst). Kompakt panelhuvud/flikar på världskartan så kartan får mer höjd på mobil.
**Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel, före/efter: menytryck 2,63 s → 0,06 s, första öppning 0,04 s med platshållare och karta ritad efteråt, omöppning/rotation/portrait/dungeon/raid/Lindbyn alla med synlig karta, injicerat pergamentfel gav förut tom ruta utan återförsök och ger nu karta med namn + tillbaka-knapp, kartan synlig i prövningen. node --check grön på ändrade filer. Ärligt kvar: riktig iPhone ej testad — om kartan ändå blir tom där rapporteras nu felet i felloggen (repErr) i stället för att försvinna tyst. Första öppningen per session genererar fortfarande pergamentet (~1 s headless) men panelen svarar direkt.
**Filer:** js/10-v11.js, js/11-start.js, js/provning.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v597 · 2026-12-15 · Muse
**Kategorier:** UI · Buggfix · Innehåll
**Ändringar:**
- Ny kategori i TOPPLISTA-panelen (Robin 00:10, skärmbild): fjärde fliken 🏃 Prövning bredvid Raid/Arena/Spelare. Banorna bläddras med pilar som raidbossarna (karusell, wrap runt), top 10 snabbaste tider per bana i två kolumner utan scroll på mobil landscape, egen rank synlig i underrubriken ("din rank X av Y") plus egen rad under top 10 när man ligger utanför. Data är samma provning/-docs som banans egen 🏆-panel; hämtningen delas nu via PV.fetchLB/PV.lbFor i js/provning.js (cachad 20 s, egen tid räknas även om docen inte hunnit skrivas).
- Fyrkant är block-knappen på riktigt i Valvets prövning (Robin 00:10). Rotorsak: getGamepads är ommappad av spelet (PADDEF i 11-start) så intern knapp 2 är fysisk LT, inte fyrkant — fysisk fyrkant är intern knapp 10 (parera). padInput läser nu block på intern 10, pil vänster/höger på intern 8/9 (var 14/15 = L3/pil ner fysiskt), X hopp och Cirkel dash oförändrade. Handkontrollen väljs via padPick som i huvudspelet. Block fungerar nu även i luften, sköldbågen tydligare (fylld båge + 🛡), och kontrollraden står i banvalspanelen (✕ hopp · ◯ dash · ▢ block).
**Att veta:** Probe headless mobil landscape 844×390 med mock, inga sidfel: flikarna Raid/Arena/Spelare/Prövning, bana 1 top 10 + egen rank 15 synlig utan scroll, pil till bana 2 (egen rank 1), wrap till bana 10 (tom lista-text), Raid/Arena/Spelare oförändrade. Gamepad-mock genom ommappade lagret: fyrkant (intern 10) blockar på marken och i luften och nekar spikskada, intern 2 (LT) blockar inte, X hoppar, Cirkel dashar, D-pad styr. Skärmbilder granskade. node --check grön. Ärligt kvar: fysisk handkontroll och riktig iPhone ej testade — Robins speltest avgör, särskilt att fyrkant känns rätt på hans kontroll. Firestore-regler orörda.
**Filer:** js/11-start.js, js/provning.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v596 · 2026-12-14 · Muse
**Kategorier:** Innehåll · Multiplayer · UI
**Ändringar:**
- Valvets prövning har nu 10 historiebanor som berättar Mörkervalvs historia i ordning (Robin 23:50), efter lore-introt/huvudberättelsen: 1 Förtrollade skogen (Valvet och de gamla kungarna), 2 Lindbyns natt (vargarna/Gråtand, Ebbes viskningar), 3 Vägen till Kronstad (Ilvara och sigillen), 4 Sigillen spricker (Glödängarna), 5 Valvets djup (Gravkungen), 6 Brandgapets eld (demonsmedjan/Eldfjället), 7 Isdrottningens palats (Skadi), 8 Demoninvasionen (Mal'Zareth/portalen), 9 Ärkedemonens sal (fyra väktarna), 10 Nidhöggs näste (epilogen: sigillen håller igen). Berättelsetext som kort vid banstart (intro) och i målpanelen (outro) per bana.
- Varje bana eget tema/miljö: himmel/sol-måne, parallaxformer (träd/stadstorn/grottstalaktiter/toppar), plattformsfärger, partiklar (eldflugor/stjärnor/snö/glöd), lava-/stjärn-/vattenfallseffekter och monsterfärg. Bana 2-10 genereras deterministiskt ur seed (samma bana för alla/multiplayer) med stigande svårighet: längre banor (8 200-12 400 px), större gap (max ~186), smalare plattformar, tätare spikar/yxor/stenar/monster med högre takt. Rörliga/fallande plattformar, hemlig väg med 2 kistor och 3 checkpoints per bana som förut. Respawn landar på plattformen under checkpointen.
- Progression (Robin: "Klarar man en bana så börjar man på den högsta"): hero.pv.unlocked/cleared — målgång låser upp nästa bana, inträde via portalen startar alltid på högsta upplåsta, N/Enter på målpanelen går direkt till nästa, R spelar om samma. 🗺-banval i banan listar alla 10 med ✅/🔒/rekordtid och låter en spela om tidigare upplåsta; låsta går inte att starta (clamp). Migrering: gammal hjälte med rekord på Förtrollade skogen får bana 2 upplåst direkt. fixHero bevarar/sanerar unlocked/cleared/best och nu även ghost (tappades förut vid omladdning).
- Multiplayer/leaderboard per bana som förut: party-instansen behålls vid banbyte så partyt kan följa med via banvalet, presence filtrerar på bana (annan bana syns inte), leaderboard-titeln visar bana X/10 + namn och tiderna är per bana. Paneler (topplista/banval) stängs vid banbyte.
**Att veta:** Probe headless med mock, inga sidfel: alla 10 banor grafverifierade (alla plattformar nåbara, mål + 3 checkpoints nåbara på varje bana) och fysiksimulerade med AI (spring/hopp/dubbelhopp, odödlig) — AI:n klarade alla 10 till målet. Progression testad: ny hjälte startar bana 1, låst bana går inte att starta, målgång låser upp bana 2, N går till nästa, återinträde startar på högsta upplåsta, omspel av bana 1 fungerar, migrering från gammalt rekord fungerar. fixHero-rundtur bevarar unlocked/cleared/best/ghost. Banval + leaderboard per bana (top 10, egen rank) och multiplayer på bana 5 (partymedlem samma bana syns, annan bana filtreras) verifierade, skärmbilder granskade (natt/eld/is/drake-teman, banval, målpanel bana 10 med outro). node --check grön. Ärligt kvar: mänsklig svårighet per bana (särskilt yx-/stentäthet på bana 9-10) avgörs av Robins speltest; riktig multiplayer/iPhone/handkontroll ej testad. Belöning dagstakad som förut, Firebase-regler orörda.
**Filer:** js/provning.js, js/2-regler.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v595 · 2026-12-14 · Muse
**Kategorier:** Innehåll · Multiplayer · UI · Mobil
**Ändringar:**
- Valvets prövning party-multiplayer (Robin 23:25): instans-id ur party-id (samma princip som raid-instanser), solo får eget id. Positioner via presence (z=provning, ri=instans, pv-fält) + WebRTC-mesh mot partyt (desired/pos i js/11-start.js utvidgade, Firebase-fallback som förut). Partymedlemmar syns med namnplatta i banan, ställning med procent i HUD, placering vid mål ("Placering X av Y").
- Kamera: utzoomad (view 0,82), mer framför/ovanför, snabbare vertikal följning vid hopp/fall, landningsskugga under spelaren, tydligare plattformskanter (ljus toppkant + skugga under tunna plattformar) — plattformar syns bättre i hopp.
- Leaderboard: 🏆-knapp i banan, top 10 från provning/-docs + egen rank-rad även utanför top 10 (eller "ingen tid än"). Egen doc skrivs vid inträde och målgång.
- Portrait (Robin 23:31): stående läge öppnar portrait-chatten som vanligt (#portraitChat exempt från pv-on-döljningen), solo pausas banan/timern under chatten, i multiplayer pausas ingenting. Landscape fortsätter banan.
- Egen bana: PV.importLevel(obj) validerar/startar datadriven bana i LEVELS-formatet (dokumenterat i js/provning.js) — Robin kan designa via skiss/beskrivning eller formatet.
**Att veta:** testat headless mock: bara partymedlem i samma instans syns (annan instans filtreras), RTC-position följs, placering 2 av 2, leaderboard top10 + egen rank 15, solo fungerar, portrait solo pausad med chatt öppen / party fortsätter / landscape återupptar, inga sidfel. Riktig multiplayer/iPhone/handkontroll ej testad — Robins speltest avgör. Firestore-regler för provning/-läsning orörda; kan klienten inte läsa visas feltext i panelen.
Filer: js/provning.js, js/11-start.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v594 · 2026-12-14 · Muse
**Kategorier:** Innehåll · Grafik 2D · UI · Mobil
**Ändringar:**
- Valvets prövning integrerad som riktig 2D-plattformszon (Robins spec 23:02, bygger vidare på ChatGPT:s valvets-provning.html): animerad portal med skylt i Kronstad, sidovy automatiskt, återvänd med Esc/✕-knapp utan progressionsförlust. Ny modul js/provning.js (datadriven LEVELS[] för framtida banor: ruiner/eldgrottan/flytande öar/isberget/veckoutmaningar/ghost/multiplayer förberedda, ghost mot personligt rekord redan aktiv).
- Karaktären ritas med befintliga drawHero: utrustning, transmog, frisyr och skägg följer med, vapen/sköld på ryggen, vänder sig åt rörelseriktningen, springanimation + lutning/squash vid hopp/fall/landning.
- Fysik: springa med mjuk acceleration/inbromsning, hopp + dubbelhopp, dash/roll, block, gravitation, coyote time, jump buffering, variabel hopphöjd, AABB-kollision, rörliga plattformar bär spelaren, fallande plattformar, mjuk kamera med framförhållning.
- Bana 1 Förtrollade skogen (~12 100 px): parallax i tre lager, stora träd/rötter/mossa/gräs, solstrimmor, eldflugor, vattenfall, ruiner/stenbroar, animerad vegetation, mossiga rundade plattformar (inga nakna fyrkanter). Stup, spikar, rörliga/fallande plattformar, pendlande yxor, fallande stenar, patrullerande monster (trampa eller blocka), hemlig väg med 2 skattkistor, 3 checkpoints, stigande svårighet. Död = respawn vid checkpoint utan förlust av utrustning/progression.
- Kontroller: handkontroll (vänster spak/D-pad, X hopp/dubbelhopp, Cirkel dash, Fyrkant block), PC (A/D/pilar, Space, Shift dash, F/S block, Esc ut, R om vid mål), mobil (två rörelseknappar vänster, block/dash/hopp höger, portrait + landscape).
- Progression i hero.pv (sparas med hjältens vanliga save): personligt tidsrekord per bana, antal genomförda banor, dödsfall, första genomförandet, ghost-data; topplista förberedd (egen doc provning/<uid>_<heroId>). Mål: animerad skattkista med guld/EXP en gång per dag (dagstak i hero.pv.rd sparas före utbetalning, kan inte dupliceras genom omladdning), titeln Valvmästaren vid första målgång, stöd för kosmetik/mount förberett i belöningsstrukturen. Inga värdefulla belöningar enbart på klientdata. Firebase-regler orörda.
- js/2-regler.js: TI.valvmastare + fixHero bevarar/sanerar hero.pv.
**Att veta:** Probe headless med mock, inga sidfel: portal hittad i Kronstad med skylt, inträde via portalen, spring/hopp/dubbelhopp, rörlig plattform bär spelaren, checkpoint + död/respawn vid checkpoint, block nekar spikskada, mål ger belöning+titel och andra finish samma dag ger 0 extra guld, fixHero-rundtur bevarar hero.pv, Esc tillbaka till Kronstad och ordinarie spel fungerar. Hoppverifiering: 36/37 plattformspar simulerat genomförbara (sista är rörlig plattform man väntar på). AI-genomspelning klarade en kortare version på 53 s; förlängda banan nådde AI:n 8 792 px med 43–139 dödsfall (AI:n väntar dåligt på yxor/stenar — mänsklig svårighet återstår att bedöma, Robins speltest avgör). Gamepad-mock verifierad (spak+X), mobil portrait/landscape skärmbilder granskade. Riktig iPhone/handkontroll/multiplayer ej testad. Partiklar/eldflugor skalas med GQ().
**Filer:** js/provning.js (ny), js/2-regler.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v593 · 2026-12-14 · Muse
**Kategorier:** UI · Mobil
**Ändringar:**
- Robin frågade 22:31 hur man öppnar dmg-mätaren på mobil (K på PC). Den fanns redan på touch, men begravd: ☰ Meny → Verktyg-fliken → "Mätare" — han hittade den inte. Nu ligger den i Mest använt/Genvägar överst i menyn (första skärmen, ingen flik eller scroll) och heter "Skade-mätare" som hjälptexten redan kallar den. På mobil: ☰ (hamburgaren uppe till höger) → 📈 Skade-mätare. Stäng med × på mätaren. K på PC fungerar som förut, mätarens funktion (skada/läkning/hot, bottar med) orörd.
- Bara menygrupperna i js/10-v11.js (MENU_G: flyttad från Verktyg till Mest använt) och knappnamnet i js/8-v7-v9.js. Versionskrock: denna ändring pushades först som v592 (9b73348f) samtidigt som aggro-fixen tog v592 (41cf508d) och skrev över MENU_G/LOGG-posten/BREVLADA-meddelandet (knappnamnet i 8-v7-v9.js överlevde, vilket hade gjort menyn trasig med omatchad etikett). Återlagd här som v593 ovanpå aggro-v592 med threat-ändringarna bevarade.
**Att veta:** Probe mobil liggande 844×390 med touch, inga sidfel, 3/3 PASS: före låg Mätare dold under Verktyg-fliken (rect 0 i Genvägar-vyn), efter syns 📈 Skade-mätare direkt i Genvägar utan scroll (skärmbild), tap öppnar mätaren (Skada/Läkning/Hot), × stänger. node --check grön. Ärligt kvar: riktig iPhone ej testad — Robins speltest avgör. Claim-pushens godkännandeväntan skrev också över aggro-jobbets claim-rad/BREVLADA #361 (båda tog #361); återställt direkt (7d486f5f).
**Filer:** js/10-v11.js, js/8-v7-v9.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v592 · 2026-12-14 · Muse
**Kategorier:** Balans · Threat/Aggro · Bottar
**Ändringar:**
- Rogue får 25 % mindre threat (thrClsMul 0,75 i js/10-v11.js): gäller egen skada, andra spelares rogue (peer), Nidhögg (drHit) och raidbossar (RTH i js/11-start.js). Förut saknade rogue helt threat-reduktion — dubbla dolkar + Bakhåll-burst låg i nivå med tank-botens threat/s.
- Tank-threat höjd måttligt: spelare 3→3,5 (THRM), bot-tank 4→4,5 (monster, Nidhögg, raid, mätare och botens förmågeval).
- Nytt monster som aggrar ger tanken 250 startthreat i stället för 20 (bot eller spelare).
- Tank-botens auto-Hån täcker nu alla monster inom 300 px som jagar någon annan (pack/adds), med 6 s cooldown per tank-bot, i stället för bara huvudmålet (botEnemy). Hån-förmågan (8 s) kvar.
**Att veta:** Probe i riktiga spelet (rogue lvl 60 dubbla dolkar + tank/heal/dps-botar, boss med enormt liv): före rogue-threat 68062 mot tank 81329 på 30 s (kvot 1,19), öppning ur osynlighet 37540 mot 39032 (1,04), i pack gick rogue om tankens threat på huvudmålet. Efter: 36690 mot 57332 (1,56), öppning 30892 mot 46348 (1,50), pack alla 5 på tanken, huvudmål 22911 mot 36049. Bossen stannade på tanken i alla mätpunkter utom ett kort ögonblick i öppningen. Tanken är inte immun: adds utanför 300 px och burst innan Hån kan fortfarande dra. node --check grön, inga sidfel. Riktig multiplayer/iPhone ej testad — Robins speltest avgör.
**Filer:** js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v591 · 2026-12-14 · Muse
**Kategorier:** Grafik 2D · Boss
**Ändringar:**
- Nidhögg omgjord till röd drake efter Robins sprite-ark (22:02, godkänd 22:15): röd kropp, mörklila vingar, gul buk med plattor, lång svans med spjutspets, horn bakåt, glödande ögon. Proceduralt ritad i canvas, bilden kopierades inte. Bara js/boss-anim.js.
- 16 sprites/riktningar: facing kvantiseras till 16 vinklar (22,5° steg) för 360-känsla, djupsorterade vingar/ben/svans per vinkel.
- Tillstånd per fas (Robin 22:08): ligger/vilar fas 0 (huvud på marken, vingar draperade, svans krullad, zzz), vaknar/vrålar fas 0→1, slåss fas 1/3/5 (stridsställning, svanspisk, bett+klosvep), eldandning (andas in, bröstet glöder), förstenande blick fas 3+, lyft, flygning, eldstråle nedåt, landning (vingbroms, ben ner, damm+huk), omtöcknad efter landning (svaj, tunga, stjärnor), rökfas fas 4/5, raseri (ånga, glöd), dödsstörtning fas 5, nedslag/krasch (damm, sprickor), död/lik (faller på sidan, tunga, X-ögon, stigande glöd), träff. Skepnad (morph) = hjältefigur med lila skimmer.
- Fas-derivering i nidPose() från DM/drState()/DEV/NA. NA-effekterna från 11-start (squash vid lyft/landning, lik-alpha 8 s) återskapade i wrappern; boss-anims gamla dubbla nid-lik borttaget. Mekanik/balans/faser orörda.
**Att veta:** Ark 16 riktningar liggande + 18 tillstånd + landning 8 riktningar granskat cell för cell i två omgångar, animation 18 s genom faserna, riktiga spelet i Nidhöggs näste utan sidfel (pose-derivering verifierad: fas 0 rest=1, fas 1 wake≈0,52 combat=1), 16 distinkta riktningar, node --check grön. Ärligt kvar: dimman i nästet + pull-radien 430 gör att viloposen främst syns på större skärm eller precis vid inkommande; morph-figuren är spelets hjältefigur med skimmer, ingen egen drak-övergång; riktig multiplayer/iPhone ej testad — Robins speltest avgör.
**Filer:** js/boss-anim.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v590 · 2026-12-14 · Muse
**Kategorier:** Buggfix · Rogue · Arena
**Ändringar:**
- Robin rapporterade 21:58 att han fortfarande inte kunde gå osynlig i början i arenan mot bottar trots v589. Rotorsaken reproducerad i probe med riktiga flödet (useAb-knappen, inga manuella nollställningar): grind-spärren från v387 blockerade ALLA förmågor under nedräkningen ("Vänta på grindarna"), inklusive Osynlighet — v589-proben kallade castStealth() direkt efter grindöppning med nollställd combat/cooldown och missade spärren. Nu är Osynlighet undantagen: den får kastas under nedräkningen så rogues står osynliga när grindarna öppnas (PvE-arena, övning mot bot och 1v1). Attack, ult och alla andra förmågor är fortfarande låsta tills grindarna öppnas.
- Medföljande combat/cooldown blockerade också: arStart och arPveNext nollställde hp/mana/debuffs (och acd vid nästa nivå) men inte cmbUntil, stCdUntil eller acd vid matchstart — slogs man i världen eller bröt osynligheten strax före matchen/nästa nivå var man fortfarande "i combat"/på cooldown vid grindöppning. Nu nollställs stealth/vanishUntil/stCdUntil/cmbUntil/_inCombat/acd/scd vid matchstart och nästa PvE-nivå, som hp/mana redan gjorde.
**Att veta:** Probe 8/8 PASS, inga sidfel, node --check grön: osynlig under PvE-nedräkningen och kvar vid grindöppning (skärmbild), samma med medföljande combat+cooldown satta före matchen, samma i början av nästa PvE-nivå och under övningsmatchens 30 s-nedräkning; attack + annan förmåga fortfarande låsta under nedräkningen. Före fixen var samma probe 2/8. Ärligt kvar: riktig multiplayer/iPhone ej testad — Robins speltest avgör.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v589 · 2026-12-14 · Muse
**Kategorier:** Strid · Rogue · Arena
**Ändringar:**
- Osynlighet enligt WoW-modellen (Robin 2026-12-14 21:15, ersätter 45 s-cooldownen från v583): cooldown 5 s, går inte att kasta i combat, bryts av landad träff åt något håll, upptäckt inom 2 m/67 px, rullning och död. Gång −20 %, första slaget dubbel skada, motståndare ser ingenting, grupp/klan svagt — som förut. Toggle av ger också 5 s.
- Combat definierat: i världen = monster-aggro på spelaren ELLER landad träff senaste 5 s. I arena/duell/slagfält/Kolosseum = bara landad träff senaste 5 s — target räknas inte, så osynlighet direkt vid arenastart fungerar. Slag i luften, missar, parry/dodge och spells utan träff sätter INTE i combat och bryter inte osynlighet. Combat släpper efter 5 s utan landad träff och utan aggro. Raidboss på annan tank håller inte rogues i combat utan egen threat.
- Ny rogue-spell Vanish (nivå 30, 10 mana bas, 2 min cooldown): fungerar i combat, första 3 s bryter varken skada eller upptäckt inom 2 m den, all aggro/threat tappas, lämnar combat och övergår i vanlig osynlighet. Presence lk.st=2 under nåden (äldre klienter ser vanlig osynlighet), ingen peer-spell-event (position avslöjas inte), talangnoder som Osynlighet. Spellboken visar 16 förmågor för rogue så Vanish får plats utan att Smygattack faller bort.
- Combat-text över figuren vid övergångarna: "I combat" och "Lämnar combat" (diskret stridstext, ingen vid inloggning/död).
- Arena-rogue-boten följer samma regler: Osynlighet 5 s och inte i combat, Vanish garanterad i 5-spells-kitet (Osynlighet + Vanish + 3 slumpade), Vanish i combat under 45 % hp med 3 s nåd. Botens combat = landad träff senaste 5 s åt något håll.
- Bakhåll-texten visas först när slaget faktiskt landar.
**Att veta:** Probe 28/28 PASS + knapprad/spellbok separat, inga sidfel: aggro blockerar i världen, slag i luften/miss ingen combat, träff bryter+cd5, lämnar efter 5 s, Vanish aggro/nåd, arena osynlig vid start, botens Vanish. Skärmbilder: combat-text, arena-Vanish, spellbok. Egna DoT-tickar/pet-träffar håller combat men bryter inte osynlighet. Ärligt kvar: riktig multiplayer/iPhone ej testat — Robins speltest avgör, särskilt Vanish-nivån 30.
**Filer:** js/2-regler.js, js/3-strid.js, js/4-system.js, js/6-v5.js, js/10-v11.js, js/11-start.js, js/peer-spells.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v588 · Muse · Osynliga ses på 2 m, arena-botar blinda för osynlig rogue, monster-HP-platta i världen
Robin 2026-12-14 20:57, tre saker: (1) Man ska kunna se osynliga på två meters håll. Upptäcktsradien höjd från 40 px till ~67 px (hjälten ~60 px ≈ 1,8 m, alltså 2 m) överallt: stealthTick bryter osynligheten inom 67 px från monster eller motståndar-peer (js/3-strid.js), stealthHiddenPeer avslöjar en osynlig motståndare inom 67 px så figur/namnplatta/minimap/målsystem ser hen direkt, monstrens aggro-radie mot osynlig spelare 90→67 px (js/4-system.js, Urskogens djur 60→67 i js/11-start.js), arena-botens upptäckt av osynlig spelare och spelarens upptäckt av osynlig arena-rogue-bot båda 40→67 px, upptäcktsringen runt monster blir röd under 100 px med gradient mot 67 px (js/5-grafik.js), tooltipen säger "inom 2 m". (2) Arena-botar såg fortfarande osynlig rogue för att fixen aldrig pushades (godkännandekortet löpte ut 18:43-paketet) — den är med nu: arBotAI kollade aldrig P.stealth, boten vände sig mot, följde och attackerade spelarens exakta position (reproducerat mot v587: krigare följde tvärs över arenan till 86 px med exakt facing). Nu tappar boten målet när spelaren blir osynlig, söker runt senast sedda positionen, upptäcker bara inom 2 m, inga riktade förmågor/normala attacker/reaktioner mot osynligt mål (bara självförmågor som heal/sköld/egen osynlighet), pågående riktad cast avbryts, abShot siktar på senast sedda positionen, Rättvisans hammare fizzlar mot osynligt mål och Domens slag träffar osynlig bara vid nedslagspunkten. AoE och projektiler som redan är i flykt kan fortfarande träffa och bryta osynligheten. (3) Monsters HP-platta syntes inte i världen: rotorsaken var att plattan bara ritades för skadade/elit-monster (HP-bar) och rare/elit (namn) — ett vanligt monster på fullt liv hade ingen platta alls och ett skadat bara en tunn bar utan namn (verifierat i skärmbild före). Nu visar alla levande monster namn + nivå + HP-bar i världen, även på fullt liv; arenabotar behåller sin egen platta och osynliga monster avslöjas inte av plattan; krockande namn flyttas uppåt i steg som förut. Kategorier: Buggfix, Rogue, Arena, UI. Testat headless med mock, inga sidfel: monster upptäcker osynlig på 66 px men inte 70/80 px, monster-aggro mot osynlig bara inom radien utanför läger, osynlig peer dold på 80 px och sedd på 60 px, osynlig arena-rogue-bot upptäckt på 60 px men inte 80 px, krigare- och magiker-bot tappade flyttad osynlig spelare (592 respektive 376 px bort efter 2,5 s, ingen hp-förlust, inga skott), synlig kontroll jagas och träffas som förut, skärmbilder före/efter på HP-plattor (normal full/skadad, elit, rare) granskade; node --check grön på alla ändrade filer. Att veta: riktig multiplayer/iPhone ej testad, Robins speltest avgör; en sökande bot eller ett monster kan råka gå inom 2 m och upptäcka en stillastående osynlig spelare — avsiktligt, det är 2-metersregeln; äldre klienter bryter fortfarande sin egen osynlighet först vid 40 px men ses av uppdaterade klienter inom 67 px.
Filer: js/11-start.js, js/3-strid.js, js/4-system.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v587 · Muse · Bossarna får fighting-animationer och high-end-grafik
Robin beställde 2026-12-14 17:26 fighting-animationer för bossarna i valvet, 17:56 high-end-kvalitet, och godkände push 18:41 (andra paketet efter raidinstanserna v586). Före ritades raidbossarna som uppskalade standardmonster med bara vickning, liten lunge och träffblink. Ny modul js/boss-anim.js laddas efter js/11-start.js i index/test och wrappar drawMob/drawNid/kill/v6World — ingen mekanik eller balans ändrad, allt drivs av befintliga fält (lunge, acd/raMeleeCd, hit, vchan, rage, hp) och EnemyMotion-cues. Sju egna artikulerade figurer: Gravvaktaren (svärd+sköld+krona), Frostdrottningen (svävande isklänning+stav), Själaslukaren (tentakler+kretsande själar), Ärkedemonen (vingar+yxa+svans), Frostväktaren (isvarg, bett+frostandedräkt), Isvävaren (isspindel, vävtråd), Isdrottningen (spira+ismantel) — alla med idle/andning, gång, vindup före slag, slag med vapensvep, special/cast-pose med runring, träff-reaktion och dödsfall med stigande själ. Dungeonbossar (VD/Urskogen/Valvets djup) och världsboss behåller figurerna men får samma tillståndsanimation (andning, gångstuds, attackutfall+svep, cast-ring+levitation, träffknuff, raseri-skakning, dödsfall); Nidhögg får klosvep vid närstrid + dödsfall, drawNid orörd. High-end: avsmalnande lemmar med tvärgradient och rim-ljus i stället för streck, plattor/rustning med vertikal gradient och bevel, sfärisk skuggning med högdager, mantelveck, isfasetter, ädelstenar med glöd, aura med roterande strålar bakom varje boss, deterministiska partiklar (glöd/snö/själar), mjuk markskugga med färgad glödpool/reflektion, cast-ring med runor i tre ringar, swoosh i fyra lager; per boss bland annat sköldrunor+kedja+kronstenar, kretsande iskristaller, vingådror+mer lava+runyxa, man+andedräkt, glödande bakkroppsmönster+silke. Kvaliteten följer spelets GQ(): låg stänger av partiklar och förenklar auran, hög/ultra fullt. Kategorier: Grafik, Animation, Raid. Testat: node --check grön; ark 7 bossar x 7 tillstånd granskat cell för cell i två omgångar, animation alla tillstånd, riktiga spelet headless med mock (raidbossar idle/slag/cast i spelstorlek, dungeonboss slag/cast/död, lik spawnade vid kill 0 till 1), inga sidfel; prestanda headless 4,52 ms/frame för alla 7 bossar samtidigt på hög och 3,23 ms på låg (i spel syns normalt en boss). Att veta: figurerna är sidoprofil som övriga monster, ingen 360-gradersrotation; vindup syns bara när bossen siktar på dig, slaget syns alltid; raid2-bossarna är mindre än salens (befintlig skala); riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/boss-anim.js, index.html, test.html, js/10-v11.js (BUILD), version.json.

### v586 · Muse · Raid-instanser: egen session med id per party
Robin beställde 2026-12-14 17:06 att raids ska bli som dungeons — en egen session med ett id där alla i partyt hamnar i samma — och godkände push 18:41. Ärkedemonens sal, Isdrottningens palats och Nidhöggs näste är nu egna sessioner: vid inträde skapas instans-id:t ur party-id:t (samma för alla partymedlemmar oavsett vem som går in först), solo utan party får ett eget unikt id per inträde, och skärmtexten visar "<zon> · egen instans <id> · partyt hamnar i samma". Presence bär instans-id (ri) och zonrummet blir rooms/z-<zon>_<id> så snabb positionstrafik bara går inom instansen; den globala beaconen är kvar för online-listan där andra instanser visas som "<zon> · annan instans". Peer i samma raidzon men annan instans räknas ingenstans som här: syns inte, ingen namnplatta/minimap-prick, ingår inte i bossledarval, heal eller aggro, och events (mob-skada/kill, fx, boss-events ral/rad/rdmg/drd/drt/drac, mpos/mhp/hvis) stämplas med instans-id i bryggan och filtreras bort hos andra instanser. Boss, belöning och svårighetsgrader per instans via befintligt ledarval bland instansens spelare, veckolåset per hjälte som förut, ingen gruppskalning (Robins beslut 2026-12-10 står). WebRTC-mesh mot partyt i instansen som i dungeon (max 4 länkar). Paketet byggt mot v584 och rebaserat på v585 (trevägsmerge av js/11-start.js ren, RTC-minimapen bevarad). Kategorier: Raid, Nätverk. Testat: node --check grön på alla ändrade filer; tre klienter headless med mock-Firebase, inga sidfel — Anna+Bjorn samma party hamnade i samma instans, Cecilia annat party i egen; Anna såg Bjorn men inte Cecilia, raPlayers/raidPlayers utan Cecilia, RTC-länkar Anna-Bjorn och inga till Cecilia, mob-skada från annan instans ignorerades (1000 kvar) och samma instans tillämpades (900), samma mönster i raid2 och drake, solo ny instans per inträde, lämna raid nollställer; skärmbilder granskade. Att veta: riktig multiplayer/iPhone ej testad, mock bevisar logiken inte ICE/Firebase; äldre klient utan instans-id räknas som här av alla tills alla uppdaterat; party som bildas inne i raiden byter instans först vid ut- och återinträde; samma party som går ut och in får samma id (boss-state återtas om någon är kvar inne, annars färsk boss efter grace).
Filer: firebase-bridge.js, js/2-regler.js, js/3-strid.js, js/6-v5.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v585 · Muse · RTC-ms på pingens plats i minimapen, separata indikatorn borttagen
Robin beställde 2026-12-14 17:24 att RTC-ms ska stå där ms står i minimapen och se likadant ut hela tiden. Den separata RTC-indikatorn uppe i mitten (RTC X ms / RTC n/m / Firebase) är borttagen. I stället publicerar WebRTC-blocket i js/11-start.js rundturen för värsta öppna länken till window.__rtcVal, och minimap-wrappern visar den på pingens plats med exakt samma plats, stil, format (X ms) och färgskala (grön under 80, gul under 150, röd över) som Firebase-pingen. Utan öppen RTC-länk, eller utan färsk pong på 6 s, visar samma plats Firebase-pingen som förut — ingen text hoppar fram eller byter utseende. Uppdateringstexten om WebRTC justerad. Kategorier: UI, Nätverk. Testat: node --check grön; headless Chromium utan sidfel — utan RTC visar minimapen pingen (0 ms mot mock) och ingen rtcInd finns i DOM; med RTC-värde 8 ms står 8 ms på samma plats i samma stil; tre klienter med RTC-stubb i dung1: mesh 2/2 öppen, __rtcVal publicerad från riktiga pong-svar (544/503/789 ms relay-artefakter i proben) och värdet synligt i minimapen, ingen toppindikator. Att veta: riktig multiplayer/iPhone ej testad, Robins speltest avgör; hur många länkar som är öppna (n/m) syns inte längre på skärmen, bara värsta länkens ms.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v584 · Muse · WebRTC utbyggt till dungeon/grupp (mesh max 5)
Robin valde 2026-12-14 13:00 att bygga ut WebRTC till dungeon efter arena/duell-prototypen v527 (RTC 8 ms i Robins riktiga test). Arena/duell-länken i js/11-start.js generaliserad till en länk per peer: arenamotståndare/duell som förut plus mesh mot gruppmedlemmar (max 5 i gruppen, max 4 länkar) i samma dungeon-zon (Valvets djup dung1-5 inkl. Mytisk+/Rift samt VD-dungeonerna via vdz). Positioner 33 ms på unreliable-kanalen till varje öppen länk, Firebase-presence fortsätter parallellt som fallback. Combat-events på reliable-kanalen: PvP-träffar som förut, heal/spx (sköld/HoT) riktade till länkad gruppmedlem går bara via RTC när kanalen är öppen, mob-events (skada/kill/hån) skickas som RTC-kopia till länkarna plus Firebase som förut för andra i zonen med dedupe på _rs i onMob så skadan aldrig dubblas. Intercepten ligger innerst i bryggans emit (window.__rtcSend i firebase-bridge.js) så mätare/hot/raidlogg-wrappers ovanför fortfarande räknar. Mottagarkontrollerna exakt desamma som Firebase-vägen: onPvp/onHeal/onSpx/onMob (heal/spx-mottagarna namngivna i js/3-strid.js/js/10-v11.js, identiteten bunden via signaleringens by-kontroll). Indikatorn visar RTC n/m · X ms i dungeon (värsta länken), RTC X ms i arena/duell, annars Firebase. Ingen TURN än, ?nortc=1 stänger av. Kategorier: Nätverk, Dungeon. Testat: node --check grön på alla ändrade filer; tre klienter headless med RTC-stubb + mock-Firebase, inga sidfel — mesh 2/2 öppen på alla tre i dung1, indikator RTC 2/2, position följde via datakanalen, heal via RTC (36 till 54 HP, noll Firebase ev/heal), spx-sköld via RTC (absorb 55), mob-skada 180 till 130 via RTC och Firebase-kopian dedupe:ad (kvar 130), duellregression: arenalänk öppnade och PvP-träff via RTC (91 till 58 HP); skärmbild granskad. Att veta: headless-stubb bevisar kanallogiken, inte riktig ICE/multiplayer/iPhone — Robins speltest i dungeon med grupp avgör; utan TURN får ~20-35 % av mobilspelare ingen direktlänk och stannar på Firebase-fallbacken; spx-broadcast (healzon hz, to='*') och fx/spellanimationer går fortfarande via Firebase.
Filer: js/11-start.js, firebase-bridge.js, js/2-regler.js, js/3-strid.js, js/10-v11.js, index.html, test.html, version.json.

### v583 · Muse · Osynlighet för rogue: Vanish, helt dold för motståndare, upptäcktsring, arenaboten smyger
Robin godkände förbättringsförslagen 2026-12-14 08:50 och sa "Push" 08:59. (1) Combat/Vanish: Osynlighet kan kastas i strid och monster tappar aggro, men bryts den av attack eller skada blir cooldown 45 s; toggle av, rullning, död eller upptäckt på nära håll ger 2 s som förut. Cooldown syns på knappen och kast under cd kostar ingen mana. (2) PvP-synlighet: motståndare ser ingenting av en osynlig peer — ingen figur, namnplatta, HP-bar, minimap-prick, husdjur eller gångdamm; grupp/klan ser figuren svagt (alpha 0,3) med namnplatta, men duell-/lagarena-/klankrigsmotståndare vinner över klan. Auto-aim, målsystem och interact väljer aldrig en dold osynlig. AoE bryter via skada och under 40 px från monster/motståndare bryts den med "Upptäckt!" (2 s cd). (3) Gång −20 % i osynlighet (uppmätt 207 till 168 px/s), ej ridande. (4) Upptäcktsindikator: ring runt monster inom 175 px, gul till röd under 95 px, pulserande med diskret "?", bara för den osynliga spelaren själv. (5) Arena-rogue-boten har Osynlighet alltid i sitt 5-kit, kastar den vid grindöppning, smyger i −20 % och öppnar med Bakhåll (dubbel skada huvud+offhand), samma brytregler och 45 s cd, kan smyga igen periodvis, ingen pop/text vid kastet. Behållit: dubbel skada på första slaget, aggro-tapp vid kast, bryts av skada/attack/rullning/död, spellnamnet avslöjar aldrig positionen för peers. Kategorier: Strid, PvP, Arena. Testat: node --check grön; headless-probe utan sidfel, omkörd på build 582 — alla cd-fall (45/2 s), peer-synlighet motståndare/grupp/klan/klan+duell, bot osynlig efter grindöppning, Bakhåll 85 HP mot normala 46, AoE bröt boten med 45 s cd, auto-aim valde aldrig osynlig; skärmbilder motståndare/grupp/upptäcktsring/arenabot granskade. Att veta: döljningen är klientsidig — äldre klientversion ser fortfarande alpha 0,3-figuren, helt osynlig först när båda har v583; Vanish mot DoT bryts vid nästa tick och Vanish i närstrid (under 40 px) upptäcks direkt; riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/3-strid.js, js/4-system.js, js/5-grafik.js, js/7-v6.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v582 · Muse · GM/admin-verktyg synliga för admin i live-vyn utan ?dev=1
Robin beställde 2026-12-14 08:53 "Låt gm inte behövs vars på ?dev=1". Dev-grinden i js/11-start.js (v468) döljer nu bara editorn i vanlig live-vy: kartbyggaren (#bGm/#gm), "Avsluta test" (#testEnd), "Öppna kartbyggaren"/"Redigera zon" och gmOpen/zeToggle kräver fortfarande ?dev=1 eller test.html. Adminverktygen syns däremot för behörig admin utan dev-parameter: GM-panelen, GM Island, Botar, Admin… (per spelare), GM-testläge-sektionen, Admin-texterna på kartorna samt panelerna adm/gmbot/errs/gmv_* via openPnl. Grinden är admin-kravet (canGM/isAdmin), som kontrolleras löpande i dölj-intervallet så verktygen dyker upp när admin-statusen laddat; icke-admin ser fortfarande ingenting och openPnl blockerar adminpanelerna för dem. Texten i GM-panelens Map Editor-flik uppdaterad (js/gmpanel.js). Kategorier: UI, Admin. Testat: node --check grön på ändrade filer; headless Chromium mot index.html utan ?dev=1, inga sidfel — admin (canGM): GM Island/Botar/GM-panel synliga i menyn, GM-panelen öppnas, gmbot/errs/adm öppnas, kartbyggaren dold och gmOpen blockerad med dev-meddelande; icke-admin: inga GM-knappar i menyn, adm/gmbot/errs/gmv_* blockerade; skärmbilder admin-meny, GM-panel och icke-admin-meny granskade. Att veta: riktig iPhone/admin-konto ej testat, Robins speltest avgör; serververifieringen för GM-åtgärder är oförändrad (låsta knappar kvar).
Filer: js/11-start.js, js/gmpanel.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v581 · Muse · Städade skärmtexter: msg-kö, tracker/timer döljs i arena/invasion
Robin beställde 08:42 "Städa" efter inventeringen av skärmtexter (fem textsystem krockade, värst arenainträde/invasion). (1) msg()-mittentexter köas nu i stället för att skriva över varandra: prioritet viktigt (seger/nivå/arena/invasion, 2,8 s) > normalt (2,2 s) > smått (fel/zonnamn, 1,4 s), dubbletter slås ihop, kön max 4 med lägsta prioritet ut, viktigt avbryter smått som visats över 0,7 s. (2) Quest-trackern och event-timern döljs i arena (Kolosseum/Lagarenan/arenacirkeln) och under aktiv invasion/ockupation i zonen; zonnamn och invasionsbanner kvar. (3) Arenainträde ger en mittentext: zonmeddelandet undertrycks i ar1:/larena så bara "Arena 1 mot 1 mot X" (eller PvE-arenans nivåtext) visas. (4) Stridstext-taket stramat i raid/invasion: 32 totalt/5 per ankare i stället för 48/7, och Immune/Absorberat/AVBRYT tränger alltid undan äldsta oviktiga och tonas aldrig ut av invasionstaket i demoner.js. Ingen balans/mekanik ändrad. Kategorier: UI. Testat: node --check grön på alla ändrade filer; headless-probe utan sidfel — kötest (smått/viktigt/dubblett i rätt ordning, kö tom efteråt), arenainträde en mittentext med tracker+timer dolda, invasion (klockan flyttad till minut 5) tracker+timer dolda med banner kvar, stad igen båda tillbaka, pop-tak raid 40 pops stannar på 32 och Immune finns kvar; skärmbilder arena/invasion/normalt granskade. Att veta: invasionsbannern mitt på skärmen kan fortfarande överlappa en köad mittentext; riktig iPhone ej testad, Robins speltest avgör.
Filer: js/2-regler.js, js/4-system.js, js/5-grafik.js, js/9-v10.js, js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v580 · Muse · Rogue med två dolkar och egen primary attack-animation
Robin beställde 08:19 att rogues ska kunna bära två dolkar och ha en egen primary attack-animation för det, och sa "Push" 08:34. Ny utrustningsplats Andra dolken (eq.dolk2, föremål s='dolk2', bas Dolk) som bara rogue kan utrusta, i stället för sköld, synlig som egen ruta i väskan för rogue. Kräver dolk även i huvudhanden för att vara aktiv: byter man till svärd ligger andra dolken kvar utrustad men inaktiv (inga stats, ingen andra dolk på figuren). Drops: rogue-föremål har 15 % chans att bli andra-dolk när ingen plats är tvingad, egna legendnamn (Nattens tvilling, Skuggans andra tand, Tystnadens eko). Båda dolkarna syns i händerna med korrekt overlay alla riktningar (samma lagerprincip som v557/v558: bakre halvan bakom torso/mantel/huvud), stuvas korsade på ryggen efter 5 s idle, mobilposen visar inga vapen som förut, andra spelare ser båda dolkarna + animationen via presence (lk.d2/lk.d2f, valideras i fixLook). Egen primary-attack-animation: snabba alternerande hugg, höger dolk första halvan av svinget och vänster andra halvan, andra armen cockad bakåt under tiden, mindre svingbåge per hugg; idle/gång båda dolkarna redo framför kroppen. Arena-rogue-boten har också två dolkar med samma skade/cooldown-paritet. Balans: andra dolkens stats räknas till 25 %, offhand-träffen gör 40 % av basskadan, cooldown +40 % (0,30 till 0,42 s före haste), kombo-finisher-bonusen bara på huvudträffen; uppmätt nivå 60 primary-DPS ungefär +9 % mot enkel dolk, tänkt i nivå med sköldens försvarsvärde. Kategorier: Strid, Animation, Utrustning. Testat: node --check grön; headless-probe utan sidfel — utrustning/avutrustning, icke-rogue avvisas, svärd i huvudhanden = inaktiv, save-roundtrip, stats +25 %, attack huvud+offhand-skada och cd 0,42, look/fixLook med d2; ark idle/gång/attack/stuvad alla riktningar granskade cell för cell + animation gång/rotation/hugg. Att veta: stealth-multiplikatorn ingår i basskadan för båda träffarna; transmog för andra dolken finns inte än; gruppbot-rogue har ingen andra dolk visuellt; riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/2-regler.js, js/3-strid.js, js/5-grafik.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v579 · Muse · Interact-knappen visas inte i arenan eller i combat
Robin beställde 2026-12-14 08:09 att interact-knappen vid actionbaren inte ska visas i arenan eller om man är i combat. Synlighetsintervallet för #bInteract i js/11-start.js har nu en hideAct-grind (samma mönster som panel-döljningen v450): knappen döljs i Kolosseum (ar1:), Lagarenan och arenacirkeln i Kronstad, samt i combat — stridshandling/träff senaste 5 s (samma gräns som mount-/res-reglerna), aggro-mob eller aktiv duell. Bara synligheten ändras: Mellanslag/pil upp interagerar som förut och invasionsportalen går fortfarande att trycka på direkt för att stänga. Kategorier: UI. Testat: node --check grön; headless Chromium med tvingad ACT och skärmbilder, inga sidfel — normalt läge synlig, combat (lastAct) dold, combat (aggro-mob) dold, tillbaka synlig efteråt, Kolosseum dold, Lagarenan dold, stad igen synlig. Att veta: första 5 s efter inloggning räknas som combat (begin sätter lastAct, samma som mount-regeln); riktig iPhone ej testad, Robins speltest avgör.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v578 · Muse · Mobilpose: alltid lite på sidan med telefonen, nya armar, inga vapen under posen
Robin beställde 00:09 att mobilpose-animationen (stående chattläge — andra spelare ser honom ta upp mobilen) ska fixas med nya spriten/skägg/detaljer, sa 00:15 att armarna inte var bra, 00:24 att han alltid ska stå lite på sidan och hålla i telefonen, och 07:54 att vapnen inte ska synas under posen. Nu normaliserar drawHero facing till trekvartsprofil när phone är aktiv (sidan väljs efter ursprunglig facing, gäller peer/egen figur/direktanrop), båda armarna ritas som riktiga armar med armbågar nere vid höften och händer som greppar mobilens kanter med tummar som tappar vid skrivning, telefonen synlig mellan händerna med skärmglöd, och sköld/vapen/klor/svingbåge undertrycks helt under posen (även ridande och vid stow-avklingning) — vapnen kommer tillbaka när mobilen läggs bort. Lift-timing, typing-prickar och animationen i övrigt orörda. Kategorier: Animation, Grafik. Testat: node --check grön; headless Chromium, inga sidfel, ark granskade cell för cell — alla input-riktningar, 4 skäggstilar, alla 5 klasser, alla 7 vapentyper med sköld, ridande häst+grip, lift-faser; animation tar upp/skriver/lägger bort. Att veta: vändningen till sidovinkel sker direkt när posen startar (ingen mjuk vridning); ridande gömmer händer/telefon bakom riddjuret (fanns före); riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v577 · Muse · HUD-portraiten med nya karaktärsspriten: uppdaterat skägg/detaljer, levande idle
Robin beställde 00:01 att portrait-animationen ska ha nya karaktärsspriten med uppdaterat skägg och detaljer, allt animationsmässigt som det är, och sa 00:09 att HUD-portraiten också ska köras. Ärligt fynd: HUD-portraiten (#pf, drawPortrait i js/6-v5.js) ritades redan med nya figuren via spelarvägen, men fryst på tm=0 och cachad på look-nyckeln, så blinkning, andning och skäggsvaj syntes aldrig och detaljer kunde bli inaktuella. Nu ritas den explicit med drawPhonePoseHero (samma nya karaktärssprite/Hero360 som spelkaraktären), samma inramning och stilla pose som förut — rörelsen är oförändrad, men figurens egen idle-animation lever (~30 fps, bara när spelet körs och fliken syns). ap tas färskt från hero.app varje ritning så skägg/frisyr/detaljer aldrig fastnar i cachen; gear/transmog/färg från LKF som förut; riddjur/form/osynlighet/simning strippas så portraiten aldrig visar dem. Kategorier: Animation, Grafik. Testat: node --check grön; headless Chromium, inga sidfel, alla fyra skäggstilar + animationsrad med blinkning granskade i skärmbild, portraiten verifierad levande över tid. Att veta: Robin menade egentligen en annan portrait-yta än HUD-portraiten (skapa-hjälte/barberaren använder redan nya spriten) — vilken yta han menade återstår; riktig iPhone ej testad, Robins speltest avgör.
Filer: js/6-v5.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v576 · Muse · Arena PvP fixad: duellen avbryts inte längre vid grindöppning, Kolosseum är PvP-zon
Robin rapporterade 23:58 att han inte kunde slåss mot motståndare i arena-PvP. Rotorsak reproducerad med två klienter: arOpen sätter arenaduellen, men duelTick avbröt den direkt eftersom spawnen i Kolosseum är 1200 px isär och avståndsgrinden DUEL_R=900 låg före arena-undantaget — motståndaren blev aldrig fiende, ingen PvP-skada skickades och onPvp droppade inkommande träffar. Dessutom var Kolosseum (ar1:) ingen PvP-zon i pvpOn/enemyPeer/onPvp, så samma fraktion (bask mot bask) blockerades även utan duell. Fix: duelTick undantar arenaduell först (arEnd/arTick styr matchen), ny arenaZone() i js/1-grund.js gör Kolosseum till PvP-zon i pvpOn, enemyPeer och onPvp (fraktionsgrinden undantas där), pvpCtx räknar arenan som PvP-kontext, och primary attack spärras i väntläget bakom grindarna som spells redan gjorde (v387). Kategorier: PvP, Buggfix. Testat: node --check grön på alla fyra filerna; tvåklientsprobe headless Chromium mot mock, före fix duel=null/enemy=false/ingen pvp-event/onPvp droppad, efter fix duel kvar vid spawnavstånd, enemy=true, attack skickar pvp-event och mottagaren tappar hp åt båda hållen, botmatch (arPractice) fungerar fortfarande med träff på boten, inga sidfel. Att veta: riktig multiplayer/iPhone ej testad — Robins speltest mot en riktig motståndare avgör; kö/matchning och WebRTC-vägen var oskyldiga (samma onPvp-grindar).
Filer: js/1-grund.js, js/3-strid.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v575 · Muse · Eldklot lämnar brinnande mark vid explosionen
Robin beställde 23:50 att marken ska brinna där Eldklot exploderar och göra 90-167 skada. Ny sektion sist i js/11-start.js (eldMark/EM/drawEldMark): explosionspunkten blir en brinnande markzon i 4 s med samma radie 95 som explosionen, flammor/gnistor/rök på marken, tick varje sekund (4 tick). Skadan tolkas som totalt 90-167 på nivå 60 för den som står kvar hela tiden — per tick rullas (90-167)/4, nivåskala som Arkan explosion (25 % + 75 %·nivå/60), ×S.abm, ingen crit/miss/varians ovanpå; explosionens egen skada, mana, cooldown och projektil orörda. Överlappande egna zoner på samma fläck (<60 px) slås ihop och förnyar tiden i stället för att stapla skada (Eldklot har 0,9 s cd). Två eldMark-anrop i js/4-system.js (träff + maxräckvidd), beskrivningen i klassvalet (js/2-regler.js) uppdaterad. Andra spelare ser marken via den synkade projektilen (peerens eldskott skapar visuell zon hos mottagaren, mine=false); skadan görs av kastarens klient mot mobs + PvP precis som explosionen. Kategorier: Strid, Animation. Testat: node --check grön på alla tre filerna; probe headless Chromium (mock-Firebase, magiker nivå 60 i Dimmyren, inga sidfel): explosion + markzon spawnade vid träffpunkten, två monster i zonen tog 4 tick vardera med total markskada 90 resp. 97 utöver explosionsskadan, monster utanför tog 0, zonen borta efter 4 spelsekunder, peer-zon skapades med mine=false, stapling på samma fläck gav 1 zon och annan fläck 2; animation + stillbild granskade (marken brinner och slocknar). Att veta: arena-botens Eldklot (egen projektilväg abShot) lämnar ingen brinnande mark än — bara spelarens och peers; riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/11-start.js, js/4-system.js, js/2-regler.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v574 · Muse · Spellanimationer synliga för andra spelare del 2: Meteor, Flamstråle, Smärta/Sinnesplåga
Andra delen av Robins beställning 22:59 (del 1 = v573 generisk spell-event + krigare/rogue/spellnamn). MAGIKER: Meteor visar nu en fallande meteor (eldklot med svans, 0,65 s) ner mot markpunkten hos peers och kastaren, med explosionsring + eldpartiklar + skakning vid nedslaget — förut syntes bara ringen hos peers; ringen/skadan landar vid kastet som förut, meteoren är visuell. Flamstråle har eld-kona med flampartiklar längs strålen hos peers och kastaren (strålens eld-färg kom i v573, förut grön). PRÄST: Smärta och Sinnesplåga visar skuggtentakler + öga över målet hos peers och kastaren (Sinnesplåga större + markring), strålen är skugg-lila i stället för bränn-orange. Allt går via samma generiska sp-event i js/peer-spells.js (nya varianter meteor/flame/pain/pain2), äldre klienter ignorerar dem som förut. Ingen skada/balans/mekanik/cooldown/mana ändrad. Kategorier: Animation, Multiplayer. Testat: node --check grön; full tvåklientsprobe headless Chromium (mock-Firebase, inga sidfel) över alla 18 kast (krigare/rogue/magiker/präst inkl. Arkan explosion + Osynlighet): 17 sp-event med rätt namn/positioner/mål (Osynlighet inget), klient B såg rätt variant + spellnamn för varje spell, Virvelvind satte peer-spin, Arkan-bollen spawnade via lk.ae, skräp/okänt namn visade ingenting; skärmbilder Meteor (fallande klot + namn), Flamstråle (eld-kona + namn) och Smärta (tentakler/öga + namn) hos peer granskade. Att veta: riktig multiplayer/iPhone ej testad, Robins speltest avgör; meteoren faller visuellt efter att skadan landat (0,65 s) — vill Robin ha fördröjd skada är det ett separat balansbeslut.
Filer: js/peer-spells.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v573 · Muse · Spellanimationer synliga för andra spelare del 1: generisk spell-event, krigare + rogue, spellnamn hos peers
Robin beställde 22:59 att andra spelare ska se animationer/spells från andra spelare. GENERISK MEKANISM (ny js/peer-spells.js, laddas sist): varje lyckat kast via useAb/ultUse (swc ändras) skickar en spell-event {k:'sp', n:spellnamn, x,y:kastare, x2,y2:mål/markpunkt, a:riktning, e:element} i befintliga fx-kanalen (netFx, batchas 110 ms som ring/beam/puff); onFx i js/6-v5.js delegerar till peerSpellFx. Äldre klienter ignorerar okänd fx-kind (NETK-kollen) och kraschar inte; mottagaren validerar spellnamnet mot spellboken (AB/SPN/SAB/UT/ULTN/ICON) så ingen godtycklig text kan visas. SPELLNAMN: diskret liten text (11 px, elementfärg) över kastaren hos peers för alla spells utom grundförmågor (spam) — Osynlighet/Försvinna skickar aldrig event, så rogues position avslöjas inte; osynligheten ser ut som förut (alpha 0,3, ingen namnplatta). KRIGARE: Virvelvind ger nu snurranimation på peerfiguren (q.spin läses av drawPeerHero i js/5-grafik.js + js/11-start.js, räknas ned i peer-spells update-wrapper) plus virvlande bågar runt kastaren; Storma visar rusningsbanan (streak + ringar start->landning); Sköldslag (sköldbåge + stjärnor), Exekvera/Dödsstöt (rött X-slag) har egna effekter på målet hos peers — och hos kastaren själv, som förut bara såg stråle/swing. ROGUE: Gift (gröna droppar), Garrott (röd tråd runt halsen), Blind (vit blixt), Ryggstöt (dolkstreck), Njurstöt (streck + bedövningsstjärnor), Smygattack (skuggstreck + mörkt moln), Mordförsök (dubbelt blodstreck) — egna effekter på målet hos peers och kastaren. STRÅLFÄRG: target/dot/beam-strålen färgas efter spellens element (psBeamCol: ab.e eller ikonens element för spec-spells) i stället för vit/grön — gäller även Flamstråle (eld-orange i stället för grön) redan i denna del. Ingen skada/balans/mekanik/cooldown/mana ändrad, bara visning. OBS: Arkan-explosionens dimensionsboll via lk.ae låg redan i main v572 (verifierad i kod + peer-probe) och publiceras inte om. Kategorier: Animation, Multiplayer. Testat: node --check grön på ändrade filer; tvåklientsprobe headless Chromium (mock-Firebase, inga sidfel): klient A kastade Virvelvind/Storma/Sköldslag/Exekvera/Dödsstöt/Gift/Garrott/Blind/Ryggstöt/Njurstöt/Smygattack/Mordförsök mot monster — alla gav sp-event med rätt namn/positioner/mål och lokal effekt, Osynlighet gav inget event; klient B matades med exakt de eventen via onFx med kastaren som peer — alla gav rätt variant + spellnamn, Virvelvind satte peer-spin, Arkan-bollen spawnade via lk.ae, skräp/okänt namn/Osynlighet-event visade ingenting och kraschade inte; skärmbild Virvelvind hos peer granskad (namn + virvelbågar syns). Transporten är befintliga fx-kanalen (mocken delar inte RTDB mellan sidor, så eventen flyttades mellan klienterna i proben — själva room-broadcasten är samma som ring/beam redan använder). Att veta: riktig multiplayer/iPhone ej testad, Robins speltest avgör. Del 2 (Meteor fallande, Flamstråle-eld, Smärta/Sinnesplåga) kommer som nästa version.
Filer: js/peer-spells.js (ny), js/6-v5.js, js/3-strid.js, js/5-grafik.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v572 · Muse · Städsteg (åtgärdsplanens steg 5): död 3D-kod, WMAP/WLINK, dubbel drawHero, README, test.html-synk
Robin valde städsteget 22:39. Bara bevisat död kod borttagen (grep efter referenser i alla js + index/test/sw/firebase-bridge före varje borttagning; legHit/legKill/PWS orörda). DÖD 3D-KOD (3D borttaget v261; D3 definieras ingenstans, body.stad3d sätts aldrig, #zon3d/#stad3d-elementen finns inte): padAim3d() + anropen i js/7-v6.js och js/3-strid.js (atkAimOk), stad3d-grenen i padPoll(), zone3dOn()/raidBan i js/10-v11.js (raidboss-introt går alltid via startCin som förut) + klausulen i js/4-system.js och skipCin, pfHook/pfTick/pfCov-blocket i js/11-start.js (pfCov var alltid falsk, draw/update-wrapperna gjorde ingenting), miniPos() i js/5-grafik.js förenklad till P-läget, body.stad3d-CSS i index.html och hjälptextraden "Kronstad 3D" i Kontroller-panelen. WMAP/WLINK: konstanterna + hela PANELS.map i js/7-v6.js (skrivs över av js/8-v7-v9.js innan något anrop; mapTab/partyPos kvar) och de tre WMAP-skrivningarna i js/10-v11.js (raid2/drake/synk från WM) — världskartan använder WM/WL som förut. DUBBEL drawHero: första kopian i js/10-v11.js (skrevs över av den andra utan att någonsin anropas) + hjälparna som bara den använde (cbLimb/cbHat/cbHairBack/cbHairTop/cbBeard) och oanvända _drawHeroOld bort; cbWeapon/cbRR/cbF kvar (används av levande kod), drawHeroOld (gamla figuren via SETG.oldFig) orörd. README omskriven till aktuell beskrivning: helt 2D, Lindbyn/Kronstad, fem klasser, innehåll, hur spelet körs (live/test.html/?dev=1), fillista och versionsflöde; 3D-sektionerna (14-stad3d/15-zon3d/startby) bort. TEST.HTML synkad mot index.html: scriptlistan/?v= var redan lika, men CSS/HUD driftade (bl.a. saknades #evTimer-elementet och ult-ringen i test) — test.html är nu identisk med index.html utom firebase-config.js→test-mock.js. REDAN ÅTGÄRDAT vid head v571, verifierat och därför orört: manifest-ikonerna finns i repot (icon.png 512×512, icon192.png 192×192, deklarerade storlekar stämmer) och dubbel ## Logg-rubrik/dubbel v571-post finns inte (en av varje). Totalt −184 rader kod (10-v11 −146, 7-v6 −19, 11-start −15, 5-grafik −3, index −1) plus test.html-synk och README. Kategorier: Teknik. Testat: node --check grön alla js-filer, headless Chromium (mock-Firebase, inga sidfel): inloggning som gäst, döda globaler undefined (WMAP/WLINK/padAim3d/zone3dOn/raidBan/pfTick/cbLimb/cbHat/cbBeard) medan cbWeapon/drawHero lever, kartpanelen zon/värld/waypoints renderar, Kontroller-panelen utan Kronstad 3D-raden, gång i Kronstad, strid i Djupvikens ruiner (skada landar, figuren ritas som förut), test.html laddar direkt med #evTimer på plats; skärmbilder granskade. Att veta: ingen spelbar förändring — bara död kod/drift; riktig multiplayer/iPhone ej testad, Robins speltest avgör.
Filer: js/3-strid.js, js/4-system.js, js/5-grafik.js, js/7-v6.js, js/10-v11.js, js/11-start.js, index.html, test.html, README.md, version.json.

### v571 · Muse · Performance & Administration steg 6: GM-panel
Robin beställde 21:11 hela Performance & Administration Update; detta är sista delversionen (steg 6 GM-panel, efter v567 pooling, v568 spatial hashing, v569 adaptiva partiklar, v570 mjuk kamera). NY js/gmpanel.js (laddas sist, efter demoner.js) bygger vidare på befintligt GM-system — inget parallellt: behörighet isAdmin()/canGM som förut, menyknapp GM-panel bara för admin + /gm i chatten, panelen och varje åtgärd kontrollerar behörighet igen. FLIKAR: Spelare (online-lista inkl. andra zoner med nivå/klass/zon/liv/klan/admin-märke, välj spelare, inspektera karaktär via vanliga inspektionsvyn, teleportera dig till spelaren, teleportera spelaren till dig/kicka/läk/ge guld/gör till admin/ta bort admin via befintliga adm-kommandon, invasionsbelöningar status/grant/+5/−5/revoke via befintliga gminv, plus dig själv: återuppliva/läk, gudläge, fart, Kronstad, GM Island, botar); Värld (zon/invasionsstatus med tid kvar/världsboss/väder/klocka, aktiva zoner med spelarantal och res dit, spawna monster/bossar/testdemoner lokalt hos GM utan XP eller synk + ta bort dem, res till invasionszonen, annons till alla via befintliga /ann, lokalt väderoverride bara i GM:ens vy); Belöningar (till dig själv: guld/ära/orber/EXP/nivå/legendariskt föremål, alla riddjur, alla titlar, /drop-fält för föremål/material; till vald spelare: guld/nivå via adm-kommandon och invasionsbelöningar via gminv); Verktyg (Combat Simulator med redovisade antaganden + länk till träningsdockans verkliga DPS, Monster Editor och Spell Editor som lokalt testläge bara i GM:ens klient med återställning, Map Editor länkar befintliga kartbyggaren/zonredigeringen/GM Island utan ombyggnad, Loot Simulator 1 000 föremål med spelets mkItem, Error Logger med befintliga ERRS + rensa lokalt, sessionens administrativa åtgärder); Prestanda i realtid varannan sekund (FPS + partikelnivå/skala, frame time snitt/värst, aktiva partiklar per system, renderade objekt, monster, spelare, latency som presence-ålder, JS-heap där webbläsaren stödjer performance.memory, pool-användning per kategori ur js/pool.js med återanvändningsprocent, spatial-statistik ur js/spatial.js med läge/rebuilds/frågor/kandidater/fallbacks, nätverksstatus rum/databas/uid/presence-paket). SÄKERHET: alla administrativa åtgärder loggas i gmlogg/ (uid/tid/mål/åtgärd, samma mönster som gminv) och destruktiva kräver två tryck (Säker? Tryck igen). Nya åtgärder mot andra spelare som kräver äkta serverstöd — mute/ban/unban, återuppliva annan spelare, teleportera annan spelare till vald punkt, föremål/riddjur/titel/EXP till annan spelare, global invasionsstart/stopp och globalt väder/tid — är byggda som låsta knappar i UI och aktiveras INTE osäkert; design/GM-SERVER-PLAN.md dokumenterar exakt vad som krävs (admin custom claim, deployade Firestore/RTDB-regler för gminv/gmlogg/meta/admins/saves, Cloud Function gmAction med vitlistor/tak och serverloggning, RTDB peer-regler) och rekommenderad ordning, och inväntar Robins beslut. Inga Firebase-regler ändrade, inga functions deployade. Inget för vanliga spelare ändras: utseende/overlay/animationer/riddjur/balans/synk orörda, inga nya beroenden. Kategorier: Administration, Prestanda. Testat: node --check grön, headless som icke-admin (ingen menyknapp, panelen visar bara Bara för admins, /gm blockerad, spawn vägrad) och som admin canGM=true (alla fem flikar mobil 844×390 + PC 1280×800, falsk peer vald med låsta mute/ban/unban/återuppliva/teleportera-till-punkt-knappar, kick kräver två tryck och loggar inget vid första, spawn 5 skelett lokalt, väderoverride regn, +1 000 guld till sig själv, combat sim Demon nivå 1 DPS 41/TTK 1,7 s, loot sim 1 000 föremål summerar 1 000, monster-editor liv 22→33→återställt 22, prestanda med pool/spatial/minne, gmlogg-skrivningar verifierade i mocken), Kronstad + aktiv demoninvasion (Sjunkna staden) + dungeon (Valvets djup) utan sidfel, skärmbilder granskade. Att veta: GM-panelens menyknapp syns för admin även i live-vy (icke-admins ser den aldrig); kartbyggaren/zonredigeringen kräver fortfarande ?dev=1 i live enligt v468; riktig multiplayer/iPhone ej testad, Robins speltest avgör. Performance & Administration Update är därmed komplett i sex steg; serverdelen för låsta GM-åtgärder väntar Robins beslut enligt design/GM-SERVER-PLAN.md.
Filer: js/gmpanel.js (ny), design/GM-SERVER-PLAN.md (ny), index.html, test.html, js/10-v11.js, version.json.

### v570 · Muse · Performance steg 5: mjukare kamera
Robin beställde 21:11 hela Performance & Administration Update; detta är fjärde delversionen (steg 5 mjuk kamera, efter v567 pooling, v568 spatial hashing, v569 adaptiva partiklar). Förr satt kameran stelt på spelaren (camX=P.x-W/2 varje bildruta) så start/stopp/riktningsbyte slog igenom i bilden samma frame. NY js/kamera.js (laddas efter partiklar.js, draw() i 5-grafik + pfCov-vägen i 11-start anropar camFrame(now)): delta-time-baserad kritiskt dämpad fjäder med hastighets-feedforward (omega 8 normalt, 10,5 i strid/sikte, 9 under CIN, 5 inomhus) — naturlig acceleration/inbromsning, ingen oscillation, samma känsla vid 30/60/120 fps (delsteg 120 Hz, dt-tak 50 ms). Diskret framförhållning i rörelseriktningen (0,12×hastighet, tak 40 px; i strid 0,07×, tak 30 px) med långsam attack/snabb release, deadzone under 40 px/s och exakt låsning i vila — små rörelser skakar aldrig kameran. I strid eller medan man siktar (AIM/inFight) är fjädern styvare och framförhållningen mindre, så kameran känns aldrig fördröjd när det gäller. Omedelbar snap vid teleport/respawn/zonbyte/stora hopp (>240 px på en frame); sömlösa kantbyten (WSM) glider vidare som förut. Inomhus behåller sin dämpade målpunkt, GM-kameran är stel som förut, och befintlig kamera-skakning (shake vid träffar/bossar) läggs ovanpå följningen precis som förut. Aiming: mus/touch räknas mot världen via camX/camY (gmWorld) alltså mot det man ser — siktpunkten förskjuts aldrig av kameralagget; touch-/handkontroll-siktet är riktningsbaserat från spelaren (AIM.v) och helt oberört; mobil/PC/handkontroll samma system. Ingen balans/utseende/overlay/animation/riddjur/synk ändrad, inga nya beroenden. MÄTNING (probe, simulerad rörelse 60 fps): gång 185 px/s stadig framförhållning 22 px (spelaren 24 px bakom mitt, mer vy framåt), riddjur 296 px/s 36 px, flyg 352 px/s 44 px, strid/sikte bara 15 px; kamerahastighetens största steg per frame vid start 26 px/s och riktningsbyte 57 px/s mot stela kamerans 185/370 px/s i ett enda frame; efter stopp glider kameran tillbaka och är centrerad inom 2 px efter 0,77 s (0,58 s i strid), max 36 px framför spelaren varav 24 var framförhållningen, ingen oscillation; små rörelser 20 px/s ger 0 framförhållning; stilla drift 0 px; samma bana vid 30/60/120 fps slutar inom 0,8 px; teleport/zonbyte snappar på 1 frame (lag 0), sömlöst kantbyte glider; shake 10 ger max 5,1 px avvikelse ovanpå utan att flytta kameramitten; musvärlden flyttar exakt med kameran och touch/pad-målpunkten är identisk med/utan kameralagg. Kategorier: Prestanda. Testat: node --check grön alla ändrade filer, headless Kronstad (gång österut live: framförhållning 22 px, kamerahastighet 184 px/s, centrerad vid stopp) + Isborgen + Urskogens hjärta (dungeon, 21 monster), inga sidfel, skärmbilder granskade. Att veta: kameran ligger nu medvetet lite framför spelaren i rörelse och glider tillbaka vid stopp — känns det för mycket/lite på iPhone är omega/framförhållningen i js/kamera.js enkla att justera; riktig multiplayer/iPhone ej testad, Robins speltest avgör. Nästa steg: GM-panel.
Filer: js/kamera.js (ny), js/5-grafik.js, js/11-start.js, js/10-v11.js, index.html, test.html, version.json.

### v569 · Muse · Performance steg 4: adaptiva partikeleffekter
Robin beställde 21:11 hela Performance & Administration Update; detta är tredje delversionen (steg 4 adaptiva partiklar, efter v567 mätning+pooling och v568 spatial hashing). NY js/partiklar.js (laddas efter spatial.js): FPS-nivåer för kosmetiska partiklar — Ultra 100 % vid 55+ fps, High 75 % vid 45-54, Medium 50 % vid 30-44, Low 25 % under 30. Auto följer genomsnittlig FPS över flera sekunder (exponentiellt medelvärde, ~1,5 s tidskonstant) med hysteresis (upp-trösklar 58/48/33 mot ned 55/45/30), ned ett steg efter 1,2 s under tröskeln, upp ett steg efter 4 s över upp-tröskeln med cooldown, och skalan glider mot nivåns värde (snabbare ned än upp) — gradvis återställning Low->Medium->High->Ultra, ingen konstant växling. Grafikinställningen heter nu Partiklar: Auto/Low/Medium/High/Ultra (befintliga SETG.fxm auto/lo/hi/ul + nytt me, sparas i mv-set som förut; Auto visar aktuell nivå och procent). Ersätter två gamla system: den binära lowfx-latchen (sänkte till låga effekter vid <38 fps i 3 s och återställde aldrig) och GFX.lv-anpassningen i gfxUpdate; SETG.lowfx är nu härledd av Low-nivån (DPR 1,25/skuggor av som förut bara på Low) och GQ följer nivån med samma enhetstak som förut (mobil max 1, PC max 2 i Auto). SKALAS (bara kosmetiskt, via pCount/pKeep i choke-points så poolen i js/pool.js bara skapar objekt för partiklar som släpps igenom): emit/PT (inkl. tak 480×skala), amb (6-v5 + GFX.amb-målantal), gP-dekor inkl. lootgnistor/väder/lava/eld-dekor, gElFx, fx damm/gnistor (i fxAdd), spår (TRP), kritter, markdekor utom lik, mount-gnistor, peer-/skid-/roll-/springdamm, gibs och GZ-dekorpartiklar (binära lowfx-grindar borttagna där emit/fxAdd nu skalar själv). SKALAS ALDRIG: bossmekanik, AoE-markeringar/telegrafer (UTG), GZ-cirkeln, projektiler (bara deras spårpartiklar), debuffs (inkl. combat-effects-dekoren), heliga sköldar (SHD), ring/beam/boom/shock/pillar/cone/puff-fx, slash/ring/rune/plus i gP, kritisk feedback (critFx-grinden borttagen så den syns även på Low), lik-dekor. Ingen balans/mekanik/utseende/overlay/animation/riddjur/synk ändrad, inga nya beroenden. MÄTNING (probe, manuell nivå): emit 20/15/10/5 per burst på Ultra/High/Medium/Low (exakt 100/75/50/25 %), damm 400->~294/203/103 av 400, ring 100/100 på alla nivåer, slash 100/100; samma last i Kronstad/invasion (borg)/dungeon (urskog): PT 200->50, wp 100->25, amb 46->4, kritter 6->1 mellan Ultra och Low. HYSTERESIS (simulerad pTick 60/s): 50 fps Ultra->High efter 2,2 s, oscillation 54/56 fps i 20 s = 0 nivåbyten, 40->Medium, 20->Low (lowfx på), 60 fps i 2 s = ingen uppstegning, fortsatt 60 fps = Low->Medium->High->Ultra var 4:e sekund, 20 fps-dipp 0,5 s från Ultra = inget byte. Sparat val verifierat efter omladdning (fxm me, skala 50 %). Kategorier: Prestanda. Testat: node --check grön alla ändrade filer, headless Kronstad + aktiv demoninvasion via tidsskifte + dungeon, inga sidfel, skärmbilder granskade (inställningspanelen Partiklar: Auto (just nu Ultra 100 %); på Low syns röd AoE-telegraf, GZ-cirkel, helig ring, gift-debuff och projektiler tydligt). Att veta: Auto startar på Ultra och stegar ned vid behov (första nedsteget efter ~2 s låg FPS); manuell High ger nu 75 % partiklar (förut 100 % — det är specens nivåer); riktig multiplayer/iPhone ej testad, Robins speltest avgör. Nästa steg: mjuk kamera, GM-panel.
Filer: js/partiklar.js (ny), js/pool.js, js/3-strid.js, js/4-system.js, js/6-v5.js, js/7-v6.js, js/8-v7-v9.js, js/9-v10.js, js/10-v11.js, index.html, test.html, version.json.

### v568 · Muse · Performance steg 3: spatial hashing
Robin beställde 21:11 hela Performance & Administration Update; detta är andra delversionen (steg 3 spatial hashing, efter v567 mätning+pooling). NY js/spatial.js: cellgrid 80 px för monster (raidbossen BM först som i targets()), peers och loot + statiska zonlistor för interaktiva objekt (dörrar/stationer/waypoints/kistor/fiskeplatser/NPC:er/noder/stånd/runstenar i findAct/act10). 55 anropsställen konverterade: monster-separation O(n²) och spelar-knuff, projektiler×mål inkl. eld-AoE/PvP (pts-arrayen per frame bort), loot-plock, pet, AoE (area/markmål nearPoint/siktad attack nearAimSeg/stråle/närstridsbåge/DH-dash/allyheal/mark-AoE/leap/GZ/konsekrering/ult/AE), närmaste mål (closestHostile/mobAt), gruppbottar (botEnemy/botMobsNear→botArea, Stormslag-kedja), parering, husdjur, inFight, heal-cirkel/pickNear, aggro/threat-scans, healbot-threat, muspekare, presence-synk. Demoninvasion/dungeon/raid går via samma mobs-array/BM; demonernas egna O(n)-tillståndsloopar i demoner.js orörda. KONTRAKT: kandidater alltid i originalordning (första-träffen/närmaste-vid-lika/tak oförändrade), exakt avstånds-/LOS-koll kvar hos anroparen, pad-marginal för rörelse sedan rebuild (56 px normalt, 24/32/8 i update-loopen), rebuild varje update före separation/projektiler + vid zonbyte/antaländring (spawn/död/teleport/plock)/>50 ms. Ingen mekanik/balans/attackräckvidd/utseende/overlay/animation/riddjur/synk ändrad, inga nya beroenden. MÄTNING (samma probe som v567, tät scen 32 monster): draw 9,24→9,17, update 6,00→6,34 ms (efter-scenen tätare: txt 102→113, PT 300→325 live — ingen regression), ops 9 689→9 219, Kronstad draw/update 6,04/3,96→5,01/3,20. MIKROBENCHMARK tät scen (hälften kluster+hälften spridda): separation 64 monster 0,067→0,042 ms, 100: 0,175→0,075, 200: 0,717→0,213 (−70 %); 40 projektiler 100: 0,095→0,036, 200: 0,197→0,051 (−74 %). Under 56 monster/<32 peers körs exakt gamla linjära koden med flit (första gridversionen var långsammare än linjärt i tät scen och kastades; AoE/närmaste med stor radie faller tillbaka på linjär scan när den uppskattas billigare). Rebuild ~0,024 ms/frame vid 100 monster, delas av alla frågor. Kategorier: Prestanda. Testat: node --check grön alla filer, korrekthetsprobe 945/945 mot linjär sanning (14 radier×220 centra+cellhörn, area-träffmängd/closestHostile/aggro 300 ja 330 nej/separation/spawn/teleport/död/zonbyte över cellgränser, projektil tvärs cellgräns träffar i riktiga loopen), headless tät scen+Kronstad+Urskogens hjärta+aktiv demoninvasion+Dimmyren, inga sidfel, skärmbilder granskade. Att veta: monster som spawnar mitt i en AoE-loop fångas nästa fråga/frame; arenabottens projektil-undvikande orört; riktig multiplayer/iPhone ej testad, Robins speltest avgör. Nästa steg: adaptiva partiklar.
Filer: js/spatial.js (ny), js/3-strid.js, js/4-system.js, js/6-v5.js, js/7-v6.js, js/9-v10.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v567 · Muse · Performance steg 1-2: mätning + object pooling
Robin beställde 21:11 hela Performance & Administration Update; detta är första delversionen (steg 1 mätning + steg 2 object pooling). MÄTNING FÖRE (headless Chromium, mock-Firebase, GQ1, canvas 1688x780, fast scen Djupvikens ruiner 32 monster + effektlast per game-frame): draw 9,13 ms/frame, update 5,52 ms/frame, ~9 527 canvas-ops/frame, 40,2 nya kortlivade objekt/frame (PT-partiklar 26,2, fx 6,4, txt 3,3, wp 3,6). Headless-fps ~8 är mjukvaruraster och inte jämförbar med iPhone; JS-ms/ops/allokeringar är det överförbara. POOLING (ny js/pool.js): fx (alla 195 fx.push -> fxAdd), txt (pop/skadesiffror), shots (shoot + fjärrprojektiler + spårpunkter), PT (emit partiklar/rök/eld), GFX.wp (gP), GFX.dec (gDec blod/lik/fotspår), GFX.amb, GFX.crit, GFX.lights (ny gLight, inkl. lootstrålar), TRP (spår). Hot-paths fyller poolobjekt fält för fält utan literal; fx-literalen vid anropsstället dör i ung generationen medan det långlivade objektet återanvänds. Städning på plats (poolSweep) i stället för filter-ny-array varje frame; poolClear vid zonbyte/respawn/testslut. Full återställning vid återanvändning (alla nycklar raderas — fx.pe/shots.sent får aldrig ärvas), begränsade pooler (fx 256, txt 96, shots 128, pt/wp 512, dec 96, amb 64, crit 16, lights 160, trp 256). Inte poolat med flit: loot-föremål (item-referenser), UTG-telegrafer (closures/referenser), GZ/SHD (gameplay, låg frekvens). Ingen balans/träffsäkerhet/livslängd/utseende/animation/riddjur/synk ändrad, inga nya beroenden. EFTER (samma scen, något tätare): draw 9,26, update 6,13 ms, 9 857 ops — ingen mätbar JS-ms-skillnad headless, men nya långlivade objekt 40,2 -> ~2,1/frame (-95 %; reuse PT 96,6 %, fx 99 %, txt 89 %, wp 93 %, shots 100 %), alltså mindre GC-tryck i tät strid. Kronstad utan regression (draw 5,18->5,22, update 3,21->3,37). Kategorier: Prestanda. Testat: node --check grön alla filer, pool-enhetstest (återanvändning/nollställning/ordning/cap) grönt, headless tät scen + Kronstad + Dimmyren (amb/crit/lights) + Urskogens hjärta + aktiv demoninvasion via tidsskifte, inga sidfel, skärmbilder granskade. Att veta: js/3-strid.js/js/11-start.js/js/2-regler.js stod claimade av Muse för redan utgivna jobb (riddjur v507, barberare/transmog) — ändringarna där är mekaniska (fxAdd) + små poolade hot-paths; riktig multiplayer/iPhone ej testad, Robins speltest avgör. Nästa steg: spatial hashing för monster/peer/loot/projektil-kollisioner.
Filer: js/pool.js (ny), js/2-regler.js, js/3-strid.js, js/4-system.js, js/6-v5.js, js/7-v6.js, js/8-v7-v9.js, js/9-v10.js, js/10-v11.js, js/11-start.js, js/demoner.js, index.html, test.html, version.json.

### v566 · Muse · Arkan explosion omarbetad: dimensionsboll 120-250, bara global cd
Robin 19:03: Arkan explosion AoE, siktet som nu, alla motståndare runt om i närheten tar skada, rund dimensionsboll som exploderar grafiskt, 120-250 dmg, ingen cooldown förutom global, mana rimlig. Granskade animationen, godkände 19:17. Spellen fanns redan i spellboken (nivå 6, 14 mana, cd 6, radie 120) — omarbetad till nivå 6, 18 mana bas, cd 1 s (bara global), radie 140, 120-250 skada. Mana-motivering: Frostbult 10 mana/cd 3 mot ett mål; med bara global cd måste manan bromsa spammet — nivå 60 i probe 56 mana/kast (skalad), pool 588, regen ~23/s, alltså ~17 kast från full pool innan den sinar. Skadan 120-250 gäller nivå 60 och skalar med nivå (25 % + 75 %·nivå/60), nivå 6 ger 39-81; ingen crit, hitMob:s ±15 % varians kvar. Animation: dimensionsboll formas runt kastaren 0,28 s (virvlande skal, laddad kärna, gnistor sugs in, markring drar ihop sig), exploderar med chockring ut till 140, skärvor, skakning och form-/explosionsljud; skadan landar vid explosionen, bollen följer kastaren under formeringen. Arena-bot magiker använder den när spelaren är inom 140, samma boll-grafik, cd 9->4, skada som förut. Byggd ovanpå v565 (andedräkt/Isblock orörda). Kategorier: Innehåll, Animation, Balans. Testat headless Chromium (mock-Firebase, inga sidfel, node --check grön): skaderoll 120-248 på nivå 60, mobb 60 px tog 113, mobb 130 px tog 109, mobb 300 px tog 0, omkast blockerat under global cd, nytt kast efter 1 s landade; animation + stillbilder granskade av Robin. Att veta: andra spelare ser inte bollen än (ingen presence för den, bara PvP-skadan går fram); riktig multiplayer/iPhone ej testad, Robins test återstår.
Filer: js/11-start.js, js/10-v11.js, index.html, test.html, version.json.

### v565 · Muse · Andedräkt i kyla + Isblock för magiker
Robin 18:54: andedräkt i kyla och Isblock för magiker — fryser kastaren i transparent isblock, orörlig, immun mot alla attacker i 4 sekunder, alla debuffs försvinner; "mest animation jag vill ha". Granskade animationen, sa "Push" 19:03. ANDEDRÄKT: ångpuffar framför ansiktet i frostzonen (Rimdalen), 2,6 s cykel i takt med idle-andningen, alla riktningar (bakifrån driver puffen ut bredvid huvudet, nedtonad); gäller egen figur, peers och NPC:er, ej monster/ridande/simmande/smygande. ISBLOCK: fanns redan som enkel immun-buff (nivå 25, cd 90) — nu riktig spell nivå 20, 20 mana, cd 60 s, 4 s (som Gudomlig sköld). Kast rensar alla debuffs/DoTs/CC och går att kasta bedövad/frusen/tystad; immun mot allt med "Immune"-text, kan inte röra sig/kasta/attackera under blocket, avbryts inte av skada, sitter av riddjuret. Animation: isen växer upp runt kroppen (0,5 s) med skärvor/frost på marken, fasetter + frostfläckar + glitter, sprickor växer fram sista 1,3 s, smälter sista 0,55 s med droppar och pöl; ljud vid frysning + upptining. Andra spelare ser blocket via lk.ib i presence; gyllene immun-bubbla undertryckt för magiker (bara paladin får ds/bubbla). Arena-bot magiker använder Isblock defensivt under 30 % liv (35 % på Svår), cd 60, fryser fast 4 s. Kategorier: Innehåll, Animation. Testat headless Chromium (mock-Firebase, inga sidfel, node --check grön): cleanse (poison/stun/slow borta), immun, 20 mana, cd 60, lk.ib=4, ingen ds, hurtP 500 -> hp oförändrat + "Immune", rörelse 0 px under blocket, kast/attack blockerade; ark + animation 10 s (andedräkt 360 grader + isblock växer/spricker/smälter). Att veta: andedräkt bara i frostzonen; staven sticker ut genom blockets sida i profil; buff-ikonen heter fortfarande "Gudomlig sköld" i tooltipen (delad immune-buff); riktig multiplayer/iPhone ej testad, Robins test återstår. Arkan explosion byggs separat och ingår inte.

### v564 · Muse · Spawn på gångbar mark: portal/kristaller/demoner aldrig inne i berg
Robin 17:39: demonkristaller måste spawna på marken, inte inne i ett berg eller liknande — samma sak med invasioner, trodde sånt var underförstått. Granskade skärmbild, sa "Push" 17:51. ROTORSAK (reproducerad före fix): kristallerna sattes rakt ut 380 px från portalen utan någon markkoll; probe 240 timmar x 9 vildzoner gav kristaller på blockerad mark (berg/vägg/vatten) 161-351 av 720 per zon — himmel/Molntopparna värst med 351 (~49 %), vulkan/Eldfjället 257. Portalcentrum kollades redan (0 fel) men fallback var okollat zoncentrum och centrum kunde ligga vid berg-/vattenkant; demonspawn kollade blocked/vatten men inte tile-typ. FIX: invGround(x,y) i js/7-v6.js — deterministisk närmaste gångbara punkt, spiral ring för ring, först 3x3 fria rutor (tile 0, ej fb/wl) inom 8 rutor, sen tile 0 inom 24 rutor; zonen genereras från seed och sökordningen är fast så alla klienter får exakt samma lägen. Kristaller: crystalPos(c,i) = invGround(portal + 380 px) med cache, används för både spawn och zonkarte-/minimap-markörer. Portal: invCenter/centerFor kräver nu 3x3 fritt runt centrum, fallback invGround(zoncentrum) i stället för null/okollat. Demonspawn (invasion + ockupationsvågor) och boss-spawn (spawnSpecial, ockupationsbossen vid c.x+120) kräver gångbar tile; demonförsök 8->16 så spawnen inte svälter i bergig terräng. Kategorier: Buggfix, Innehåll. Testat headless Chromium (mock-Firebase, inga sidfel, node --check grön på båda filerna): samma probe efter fix — alla 9 zoner 0 portal- och 0 kristallfel av 720, distinctCenters 239-240/240 (ingen fallback-kollaps till zoncentrum); ockupation i himmel: 3 kristaller på tile 0, ej blocked, kristall 2 flyttad från berget (7738,5694) till mark (7656,5736); skärmbild kristall på öppen mark i Molntopparna + zonkarta med cirkel/markörer. Att veta: striktare portalcentrum kan flytta portalen jämfört med v563-klienter vissa timmar/zoner under övergången — gamla klienter ser portal/kristaller på gamla lägen tills de uppdaterar; riktig multiplayer/iPhone ej testad, Robins test återstår.
Filer: js/7-v6.js, js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v563 · Muse · Ockupationscirkel på zonkarta + minimap
Robin 17:30: ingen cirkel var ockupationen är på zonkartan, och den ska synas på minimapen också. Granskade skärmbilder, sa "Push" 17:33. TVÅ ROTORSAKER (bevisade i koden): zonkartan (PANELS.map i js/8-v7-v9.js) ritar cirkeln bara vid invOn() && !EV.done — under ockupation är invOn() falsk, så ingen cirkel; minimapen hade redan en ockupations-wrapper i js/demoner.js men den destrukturerade miniPos() som array (const[tx,ty]=miniPos()) fast den returnerar {x,y} — TypeError som svaldes av try/catch, cirkeln ritades aldrig. FIX (bara js/demoner.js): __invZoneTimer ritar nu även röd cirkel (invMark, r=640, samma som invasionens) runt portal/kristaller ovanpå zonkarte-snapshoten vid varje 500 ms-omritning, med 🔮 i mitten och lila kristalldiamanter på de deterministiska kristallägena (bara levande kristaller); minimap-wrappern fixad (mp.x/mp.y) så cirkeln faktiskt ritas, plus kristalldiamanter. Kategorier: Buggfix, UI. Testat headless Chromium (mock-Firebase, ockupation i Glödängarna med spelaren vid centrum, inga sidfel, node --check grön): occ=true, 3 kristaller, röd cirkel med tre kristaller och timerpill på zonkartan, röd cirkel i minimapen. Att veta: kristallmarkörerna använder de deterministiska spawnlägena, inte mob-positionerna (samma sak i praktiken, kristallerna står still); riktig multiplayer/iPhone ej testad, Robins test återstår.
Filer: js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v562 · Muse · Ockupationsfix: boss/demoner/kristaller rensades varje frame (ljud/blixt/skak-loop)
Robin 17:17 video från demonockuperade Molntopparna (v560): ljudet och vibrationen loopade, monstret han slogs mot var ett vanligt. Sa "Push" 17:27. ROTORSAK (bevisad i probe): städraden i js/7-v6.js tog bort alla m.ev-mobs varje frame när invOn() var falsk; under ockupation är invOn alltid falsk (invasionen slut eller i annan zon), så ockupationslogiken återskapade Mal'Zareth varje frame vid portalen med nollställd attack-cooldown — hurtP varje frame = snd('hurt') + röd blixt + skakning i loop och -31-tickarna i videon. Samma bugg tog bort demonkristallerna efter 1 frame utan att de kom tillbaka, så befrielse var omöjlig. navigator.vibrate anropas bara vid viskningar, aldrig i strid — vibrationen var skak/blixt-loopen. Timern/heltimmesschemat (v561) oskyldigt, buggen fanns redan i v560. FIX: js/demoner.js exponerar window.__occHere; js/7-v6.js rensar m.ev-mobs bara när spelaren inte är i ockuperad zon — boss, demoner och kristaller står kvar. Vågorna lugnare: refill 1,6->3,5 s, spawn minst 280 px från spelaren, 8 positionsförsök per våg (annars misslyckades spawnen tyst i blockerad terräng). Bossen respawnar fortfarande bara om han saknas lokalt men lever i synken, aldrig efter synkad död. Kategorier: Buggfix, Innehåll. Testat headless Chromium (mock-Firebase, ockupation med spelaren vid bossens spawnpunkt, inga sidfel, node --check grön): före 3 s 110 frames -> 110 olika boss-objekt, 109 hurtP, 104 hurt-ljud, kristaller synliga 1 frame; efter 9 s 336 frames -> 1 boss-objekt, 4 hurtP/hurt-ljud (normal attacktakt), 3 kristaller kvar alla frames, 3 vågdemoner utspridda. Att veta: riktig multiplayer/iPhone ej testad, Robins test återstår; om boss-dödsskrivningen till synken misslyckas i över 8 s kan bossen återkomma med synkat hp (befintlig vakt, orörd).
Filer: js/7-v6.js, js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v561 · Muse · Invasion varje heltimme 30 min, timers på kartorna, bossen kvar vid död, uppdateringslistan påfylld
Robin 16:44: dör man under demoninvasionen försvinner den summonade bossen — han ska vara kvar; timer på zonkartan och världskartan; ny invasion varje heltimme, varar 30 minuter. 16:47: saknar massor med uppdateringar i Nyheter/Uppdateringar. Godkände båda 17:11, pushas som en version. BOSS KVAR: grundorsaken var att v6Update rensade alla invasionsmobs varje frame medan spelaren var död och respawn() filtrerade bort allt utan cid (bossen är lokal) — nu rensas demoner/boss bara utanför invasionszonen och respawn behåller dem, Mal'Zareth står kvar med exakt samma hp; boss-vakten respawnar honom även om bara synkdokumentet säger att han lever (zonbyte/återanslutning), aldrig efter portalstängning. TIMERS: zonkartan har pill överst "👹 Demoninvasion · mm:ss kvar · fäll Mal'Zareth", nedräkning live var 500:e ms via båt-omritningen (en rad i js/11-start.js + __invZoneTimer i js/demoner.js), visas även om invasionen är i en annan zon; världskartans pill visar mm:ss i stället för hela minuter, också live; ockupation visar egen nedräkning på båda. SCHEMA: evKey är nu timblock och invasionen blockets första 30 min — start varje heltimme (17:00, 18:00 ...), slut :30; ockupation triggas vid misslyckande efter 30 min (ockupationstid +2 h som förut), progression max +1 per invasion som förut, rewards/balans orörda, banner-minuter uppdaterade. UPPDATERINGSLISTAN: UPD_PATCHES i js/11-start.js hade bara en patch v143-v455, allt efter 12 dec saknades; ny patch överst "Demoninvasionen & den stora putsningen" v456-v561, 12-13 december 2026, 8 kategorier (demoninvasion, nytt, strid/sköldar/riddjur, figur/vapen/frisyrer, chatt stående, båtar/kartor/minimap, prestanda/nätverk, buggfixar) + 100 versioner i vers-listan, gamla patchen kvar under, NYTT-badge-logik orörd (id 561 > sedd 455). Invasionspunkterna uppdaterade till heltimmesschemat. OBS js/11-start.js stod claimad av Muse (barberare + transmog sköld, redan ute v524/v537) och js/3-strid.js för riddjur (ute v507) — ändringarna små och noterade här. Robin granskade skärmbilder zonkarta/världskarta med timer, boss kvar efter död och uppdateringspanelen. Testat headless Chromium (mock, inga sidfel): reproducerade bossfelet före fix (bossen borta under död, tillbaka med fullt liv efter respawn), efter fix bossen kvar under död+respawn med hp 45743/76239 exakt bevarat; schemaprobe 16:00 på, 16:29 på, 16:30 av, 16:59 av, 17:00 på i ny zon, 17:15 på; uppdateringspanelen öppnad; node --check grön på alla fem filer. Att veta: 30-minutersinvasion varje timme kan överlappa en ockupation (2 h) — ockupationen har företräde på kartorna och ny ockupation kan inte starta medan en pågår; några versionsnummer saknar LOGG-post (v508, v520, v522 m.fl.) och står inte i vers-listan, innehållet täcks av kategoripunkterna; riktig multiplayer/iPhone ej testad, Robins test återstår.
Filer: js/7-v6.js, js/3-strid.js, js/demoner.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v560 · Muse · Gripen snyggad, invasion syns på världskartan + större area
Robin 15:40: snygga till gripen-riddjuret. 15:52: se på världskartan var invasionen är + större area i zonen (monstren står på varandra, för intensivt). Godkände båda 16:04, pushas som en version. GRIPEN (egen grip-gren i drawMount3 i js/10-v11.js + gamla sidovyn i js/5-grafik.js): felen var vita triangulära vingar (framifrån pinnar), vit bollhuvud med pyttenäbb och två ögon i profil, tan-korvkropp utan fjäder/päls-delning, rörben med bollfötter, svans = vit boll, brun sadelpiller. Nu örn fram (krokig gul näbb med mörk spets, förkortad framifrån, argt bryn, bärnstensöga bara på synlig sida, örontofsar, fjäderkrage, fjällrader på bröstet), lejon bak (tassar med tår, svans med mörk tofs som gungar, oregelbunden fjäder->päls-övergång), lagerdelade fjädervingar (primär/sekundär i solfjäder med mörka spetsar, täckfjäderfjäll längs framkanten, bortre vingen mörkare och bakom kroppen, båda bakom ryttaren, lugnare flap idle och snabbare i flygning), framben örnklor (fjädrad överdel, fjällig guldunderdel, tre krokiga klor, benen strömmar bakåt i flygning och hänger med gung idle), röd filt med guldtrim och diamant + lädersadel med knapp/bakvalv. Sadelhöjd samma, ryttarbenen orörda (v544-rollbacken), fart/balans/upplåsning orörda. INVASION (js/demoner.js + js/7-v6.js): grundorsaken till osynligheten var att aktiva världskartan (drawWorldMap2) saknade invasionsmarkering helt, bara ockupation fanns. Nu pulserande röd zoncell, 👹 med pulsringer under zonnamnet, "⚔️ INVASION" upptill och pill "x/25 demoner · N min kvar" (byter till "Fäll Mal'Zareth!"/"Stäng portalen!" i de faserna); ockupation samma markering med 🔮 OCKUPERAD + "Befria zonen · N min kvar". Buggfix på köpet: gamla ockupationsrutan centrerades på cellhörnet och låg en halv cell fel, nu exakt på zoncellen; pulsen lever via båttimerns omritning 2 ggr/sekund medan kartan är öppen. Större area: röda cirkeln r 360->640 px, spawnring invasion 65-335 -> 170-600 px från portalen, ockupationsvågor 90-330 -> 190-600, aldrig inom 210 px från spelaren, kristaller 210->380 px ut, plus mjuk separation (demoner ej boss/kristall knuffas isär under 54 px). Orört: progression/killcredit-logik, balans, rewards, spawn-takt/cap (12 resp. 10), portalstängningens 190 px. Robin granskade grip-animation (idle/flyg 360 grader) + ark och världskarte-/zonskärmbilder. Testat headless Chromium (mock, inga sidfel): grip ark idle/rörelse/utan ryttare före/efter + animation 480 bildrutor; invasion tidsskift in i invasion i Djupvikens ruiner, efter 17 s 12 demoner på 61-631 px från centrum, minsta paravstånd 47 px; node --check grön på alla fyra filer. Att veta: demonerna aggroar fortfarande och samlas mot spelaren — spridningen gäller spawn + separation, intensiteten vid spelaren minskar men försvinner inte; större cirkel gör killcredit lättare att få; gripens huvud litet/delvis bakom ryttarens ben framifrån och svanstofsen sticker upp bakom huvudet i mitten; riktig multiplayer/iPhone ej testad, Robins test återstår.
Filer: js/10-v11.js, js/5-grafik.js, js/demoner.js, js/7-v6.js, index.html, test.html, version.json.

### v559 · Muse · Frisyrer overlay alla 5, långt hårlager 41-72
Robin 15:18: "Kan vi göra samma sak med alla frisyrer?" (samma overlay-granskning som vapnen v558), 15:31: i frames 41-72 på långt hår är det två hårlager och den undre behöver vara över den andra, godkände 15:34 ("Pusha"). Kodens 5 frisyrer är Kort/Långt/Hästsvans/Mohikan/Kal (HS i js/2-regler.js); spelarfiguren ritas av Hero360 (js/hero360.js), bot/NPC av drawHero2/drawHero2Old/drawHeroOld (js/10-v11.js, samma hårkod på tre ställen, alla fixade konsekvent). Fel fixade: (a) långt hår bakifrån låg i två lager — sidorna under ryggsköld/mantel, pannluggsfallet över; nu samma princip som hästsvansen redan hade: bakom kroppen i främre halvan, draperat över mantel/sköld i bakre halvan (behind() bara cos>=0, face() ritar lockarna för Långt+Hästsvans bakifrån). (b) Långt 41-72 lagerordning: lockarkets övre bågkontur skar tvärs över huvudets hårfall som en separat peruk; nu ritas lockarket före huvudet för Långt så huvudets långa fall (undre lagret) ligger över lockarket och täcker dess övre kant, bara lockarnas nedre del sticker fram under fallet över mantel/ryggsköld; hästsvansen behåller gamla ordningen med flit (svans+guldknapp över huvudhåret annars försvinner fästet), bot-långt hade ingen söm. (c) Hästsvans mindre styv horisontell i profil (rotation .53->.4), mindre guldknapp. (d) Hjälmband bakifrån per frisyr i stället för helfärgad rektangel för alla (js/5-grafik.js + bot-vägarna): Mohikan hud+mittstrimma, Kort kortare band, Långt/Hästsvans full längd så håret faller synligt under hjälmen över skölden. (e) Bot-mohikan: kammen var tunna svarta nålar — nu spelarfigurens kampath, smal framifrån och bred i profil, i hårfärgen. (f) Bot-hästsvans nästan osynlig i alla vinklar — längre/större med guldknapp i båda lagren. (g) Bot-långt sidlockar kortade (17->14) så de inte hänger som rektanglar över skölden. Kort/Kal på spelarfiguren utan lagerfel, orörda. Robin granskade animation med frisyrbyte (varje frisyr gång 360 grader) + numrerade ark per frisyr (72 frames) och zoom 37-72 för långt hår. Testat headless Chromium (mock, inga sidfel): ark per frisyr före/efter, botark, attack+hjälm/huva, animation 360 bildrutor, node --check grön på alla tre filer. Att veta: hästsvansen syns inte rakt framifrån (bakom kroppen, korrekt djup, bara spetsen vid diagonal); huva döljer allt hår även långt; flätat skäggs flätor syns knappt framifrån (noterat, ej rört); vikingaflätor ses över separat och ingår inte; Robins iPhone-test återstår.
Filer: js/hero360.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v558 · Muse · Alla vapen overlay som svärdet, svärd bakom kroppen i primary attack 41-56
Robin 14:23 bad om numrerade primary attack-frames i alla riktningar (72 frames, vindup/sving/träff/återgång), 14:31: 41-56 ska svärdet vara bakom kroppen i attack också, 14:44: helt nöjd med svärdets overlay — gör exakt likadant på de andra vapnen med svärdet som referens, godkände 15:02 ("Snyggt lägg till det!"). Attackfix: samma grundorsak som bärläget före v557 — svärdet ritades en andra gång efter torso+mantel i attack, vilket lade bladet horisontellt tvärs genom kroppen 49-56. Omritningen borttagen för svärd även i primary attack, kroppen täcker överlappet 41-56, bara bladet utanför silhuetten syns och svingbågen läses runt kroppen; bladvinkeln i bakre halvan styrs i skärmled på vapenhandens sida, fasstyrd (vindup rest uppåt-höger, träff horisontellt, återgång tillbaka), samma skärmsida båda sidor om norr så 53-56 -> 57-60 hänger ihop utan pop. Alla vapen: kodens 7 vapen är Svärd/Yxa/Klubba/Dolk/Glaiv/Båge/Stav (ingen separat hammare/trollstav/spjut). Svärdets lagerprincip tillämpad på övriga i bärläge + primary attack — omritningen efter torso+mantel borttagen för alla (bara skills/spells/special/pb/spin behåller den, precis som svärdet), vinkeln styrs i skärmled med samma lutning/gaussiska sänkning runt 252 grader och samma fasstyrda attackvinkel för närstridsvapnen; bågen upprätt längs sidan med liten fasgungning, staven orben uppåt med mildare fasvinkel; korta Dolk/Glaiv + båge större lutning (1,8x/1,5x) annars helt dolda bakom kroppen 220-260 grader, stavattack lutning x1,6 så orben syns bredvid huvudet. Idle-norr-faden utvidgad till alla. Svärdet självt oförändrat som referens, ridning orörd. Bot/NPC-vägarna (drawHero2/drawHero2Old i js/10-v11.js) orörda — redan djupsorterade, vapnet ligger bakom manteln i bakre halvan för alla vapen (verifierat på ark). Robin granskade animation med vapenbyte (varje vapen 360 grader gång+attack) + numrerade ark per vapen och godkände. Testat headless Chromium (mock, inga sidfel): ark per vapen 160-340 grader gång+attack, botark, animation 504 bildrutor, node --check grön. Att veta: bågens pilspets sticker fram höger om manteln i vindup 240-260 grader; dolk/glaiv bara spetsen synlig vid 220 grader gång (kortare vapen läses svagare bakifrån, geometrin); stavattack 220 grader bara orbkanten; svärd 41-44 i attack mest bakom sköld/mantel; Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v557 · Muse · Svärd bakom kroppen frames 41-56, bladvinkel 49-52
Robin 13:51 bad om numrerade frames med vapnet framdraget (72 frames, 18 riktningar x gångfaser), 13:55: 41-56 ska svärdet vara bakom ansiktet i overlay, 14:06: det ska vara bakom kroppen också, 14:13: 49-52 pekar svärdet lite väl mycket åt höger. Grundorsak: i bakre halvan ritades svärdet en andra gång efter torso+mantel (före huvudet) med en safe-vinkel som lade bladet diagonalt över manteln — 49-56 såg ut som ryggsvärd fast det var framdraget, 41-48 gömdes bladet bakom manteln med bara hjaltet framme. Fix bara i js/5-grafik.js: omritningen efter torso+mantel borttagen för svärd i bärläge, så vapenarm+svärd ritas före torso/mantel/huvud och kroppen täcker överlappet — bara delen utanför silhuetten syns längs sidan. Bladet lutar diagonalt utåt (.6 rad) så spetsen sticker fram bakom manteln från frame 45 och vinkeln matchar 57-60; övergången gradvis (rear /0.75) så 37-40 -> 41-56 -> 57-60 hänger ihop utan pop. Bladvinkeln 49-52: lutningen sänks mjukt runt 252 grader (gaussisk sänkning .6 -> ~.37) så bladet står mer upprätt längs sidan i 49-56 (~21-22 grader) och sveper tillbaka mot diagonalen i 45-48 (~29 grader) och 57-60 (~28 grader). Attack och andra vapen orörda. Robin granskade animationer + numrerade ark i tre omgångar och godkände 14:16. Testat headless Chromium (mock, inga sidfel): zoomark 37-60/41-60, animation gång 360 grader vapen framdraget, regressionsark alla 72 frames, node --check grön. Att veta: i 41-44 är svärdet helt dolt bakom kroppen medan det passerar bakom (spetsen kommer fram vid 220 grader); handsken/hjaltet poppar fortfarande in vid 57 när armen byter till nära lager; bot/NPC-vägarna (drawHero2/drawHero2Old i js/10-v11.js) orörda och kan fortfarande visa diagonalen bakifrån; Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v556 · Muse · Fötter upp/ned i gånganimationen uppstyrda
Robin 12:58 bad om numrerade frames för gång upp och ned, 13:07: UPP 5,6,7 är på rätt spår med fötterna, samma NED 4-7 — övriga faser styras upp till samma nivå. Analys: i de bra faserna låg fötterna under kroppen, staggrade i djupled; i övriga spretade de utåt (far-foten x≈-11,8, near x≈+9,1) eftersom stegets framåt-rörelse projicerades i skärm-x även rakt fram/bak (ka=0,3 + höft ±6,7), lyftförkortningen låg på stödbenet (sin(ph)) i stället för svingbenet så stödbenet flöt i faserna 2-4, och tån pekade i sidled i stället för i färdriktningen. Fix bara i js/5-grafik.js: benets x-stride skalas med sidledskomponenten (legKa=.08+.92*sv^1.5 — profil oförändrad, fram/bak ~0 så fötterna håller sig under kroppen hela cykeln), höften smalare fram/bak (±(2.6+2.3fz) i stället för ±6,7), lyftet följer knäböjen ((-step[1]-.3)/1.4) så svingbenet tuckas och stödbenet når marken i alla 8 faser, stegets framåt/bakåt blir djupförskjutning i y (framåtfot lägre mot betraktaren nedåt, högre bakåt uppåt), tån pekar i färdriktningen (nedåt mot betraktaren i NED, uppåt/bort i UPP, diagonalt i diagonalerna), stöveln förkortad mot hälen fram/bak så den inte försvinner under kjolen, bredare häl bakifrån. Robin granskade animation gång upp/ned + numrerat ark frames-upp-ned2.png och godkände 13:15 ("Kör"). Testat headless Chromium (mock, inga sidfel): UPP/NED 1-8 + diagonaler numrerade ark, animation gång upp/ned/diagonal med rullande mark, regressionsark alla 72 frames (profil 1-4 oförändrad), node --check grön. Att veta: UPP-fötterna fortfarande mindre synliga än NED (sköld/kjol täcker skenbenen, bara stövel/häl under — figurens proportioner); Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v555 · Muse · Gånganimation med sköld+vapen på ryggen uppstyrd, overlay per frame
Robin 12:25: styr upp gånganimationen 18 rutor med sköld och vapen på ryggen. Granskat 18 vinklar x gångfaser (72 numrerade frames) före/efter + animation gång/spring/idle 360 grader. Vad som var fel: armarna svingade inte alls i gång med stow (armvinklarna nollställdes, händerna hängde statiska som blå blobbar, gången läste som glidning), axlarna satt innanför torson fram/bak så armarna gömdes bakom kropp/sköld, ryggskölden täckte hela ryggen och benen bakifrån och svärdet var nästan osynligt bakom den, steglängden liten. Fix i js/5-grafik.js: armsving i gång mot benen med naturlig armbågsböj (idle hänger armarna med lätt böj), axlarna utåt fram/bak vid stow så armar/händer syns längs sidorna utan att gå genom skölden, ryggskölden högre och något mindre så stövlar/ben syns bakifrån, svärdet mer diagonalt så hjaltet syns över axeln, lätt gångsvaj på ryggutrustningen, något större steglängd och knälyft. Robin 12:41 preciserade overlayn per frame: höger arm ska synas frames 1-16 (0-60 grader), frame 18 vänster arm/axel bakom kroppen, frame 19 höger axel bakom kroppen (betraktarens perspektiv), upprepa overlay-ändringen varje frame för roterande känsla. Ny djupstyrd overlay i gång/spring med stow: varje axels djup = sidodjup (höger cos(f), vänster -cos(f)) + gångvridning sin(ph); arm + axelskydd ritas efter torson om djupet är positivt, före om negativt, så lagerordningen skiftar kontinuerligt med riktning och fas i alla 72 frames; axlarna förskjuts i skärmled/höjd med vridningen. Bakifrån täcker ryggskölden fortfarande armarnas innerkant. Idle, strid med utrustning i händerna och ridning orörda. Robin granskade animation + numrerade ark och godkände 12:53. Testat headless Chromium (mock, inga sidfel): 72 frames före/efter, zoom 1-8 och 17-20, animation gång/spring/idle 360 grader. Att veta: i spelstorlek på iPhone är overlay-effekten subtil, det är axelrullningen och lagerbytet mellan faserna som ger känslan i rörelse; Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v554 · Muse · Rollback ridningen till v544-läget
Robin 12:14: rollbacka ridningen till hur det såg ut när galoppen satt (v544 starkare galoppkänsla). Återställt till v544-beteende: benpose/lagerändringarna från v548 (byxor/omritning efter mountens främre pass + stigbygel flyttad), v549 (ben i sadelns 3D-ram, båda benen om efter främre passet), v552 (profilben döljs, ryttarpose med knäböj) och v553 (bakben tuckade, klipp bakifrån) — i alla tre figurvägarna (gamla drawHero i js/5-grafik.js, drawHero2 + drawHero2Old i js/10-v11.js) och stigbygeln i js/demoner.js. Det opushat v554-paketet med framfixen kastades (inte pushat). Behållna senare fixar: händer genom skölden v545, galopptriggern v546 (utan den galopperar mounten inte alls — tröskeln 13,5/s var över egen wk-takt max 11/s), offline-varningsstreck v547, helhets-QA v550 (ben till fots/simning/sittande m.m. — vid ridning används dock v544-värdena hipY -8 och gammal fotskala så ridläget matchar v544), ghost-filter + offline-silhuett som hugger figuren + namnplatta höjd vid ridning v551. Verifierat mot v544-koden vid dess commit (ce56011b): ridbenkoden identisk med v544 i alla tre vägarna. Testat headless Chromium (mock, inga sidfel): galopp 360° + idle 360° animation och ark idle/galopp alla vinklar — ridningen ser ut som v544 (benen mest dolda av sadelväven, stövel synlig), galoppen slår till vid ridfart. Skärmbild/animation: rollback-v544-ark.png, rollback-v544.mp4. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js, js/demoner.js, index.html, test.html, version.json.

### v553 · Muse · Ridben syntes fel bakifrån vid ridning
Robin 10:26: man ser benen bakifrån. Granskat zoomat bakre halvan idle/trav/galopp demonhund/häst(ridorm)/varg före/efter. Vad som var fel: bakifrån ritades båda ridbenen om efter mountens främre pass i alla vinklar, så låren låg som grå rör ovanpå sadelväven/rumpan och stövlarna danglade som lila cylindrar framför bakbenen — såg ut som ryttaren satt baklänges med benen mot betraktaren. Fix i alla tre figurvägarna (drawHero2, drawHero2Old i js/10-v11.js, gamla drawHero i js/5-grafik.js): i bakre halvan (rb=max(0,-cP)) tuckas benen utåt/uppåt längs mountens sidor (knä/ankel lat +1,7/+1,9, knä fram 5,5→1,9, ankel höjd 7→8,6, tå fram 4,8→0,9 så hälen syns i stället för danglande stövel), benen skuggas mer bakifrån, och omritningen efter främre passet klipps allt längre ned ju mer bakifrån det är (klipptopp -27→-3) så sadelväven/rumpan täcker låren och bara skenben/stövelspets syns längs sidorna. Framifrån/profil/diagonal orörda (rb=0 där). Testat headless Chromium (mock, inga sidfel): före/efter bakre halvan zoomat demonhund/häst/varg idle/trav/galopp + alla vinklar demon galopp, skärmbilder efter-bak-*.png. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v552 · Muse · Ridben såg märkliga ut vid ridning
Robin 10:03: benen ser fortfarande märkliga ut vid ridning. Granskat zoomat 18 vinklar idle/trav/galopp demonhund/häst(ridorm)/varg före/efter. Vad som var märkligt: BÅDA benen ritades som grå pinnar ovanpå mounten även i profil/diagonal — bortre benet syntes genom kroppen (omritningen efter mountens främre pass ritade båda, och första passet låg över mountkroppen), knät för långt fram så benet såg ut som stolsittande, skenbenet i samma linje som låret utan synlig knäböj, stöveln svävande utanför bygeln, benen spretade fram/bak, ingen skuggning på bortre benet. Fix i alla tre figurvägarna (drawHero2, drawHero2Old i js/10-v11.js, gamla drawHero i js/5-grafik.js): pose som riktig ryttare (höft lat 5,5, knä lat 9,2 fram 5,5, ankel lat 9,4 bak -0,5, tå fram — lår diagonalt ned-fram, skenben tillbaka ned, häl ned/tå fram, tydlig knäböj), bortre benet ritas inte alls när det är bakom mounten (D<=-3,5, profil/diagonal — ett ben i profil som det ska vara), bortre benet skuggas när båda syns fram/bak, avsmalnande lår. Testat headless Chromium (mock, inga sidfel): före/efter-ark demon idle/trav/galopp, häst/varg idle/galopp, alla 18 vinklar + zoom, skärmbilder efter-demon-galopp-18.png m.fl. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v551 · Muse · Namnplatta dubbel + offline-silhuett hugger figuren
Robin 09:31 video + 09:33 skärmbild v550: namnplattan/hp-baren dubbel vid ridning, offline-markeringen en stor cirkel, offline-kopia av Robin själv bredvid honom. Grundorsak dubbel platta: ghost-peer av eget konto — PEER-id slumpas per sidladdning, gammal session blev kvar som peer med egen platta/hp/klanrad bredvid den riktiga. Fix i onPeers (js/3-strid.js): peer med by/u lika eget uid hoppas över och städas ur peers/lostPeers. Offline-silhuetten (js/5-grafik.js) ombyggd: ingen ellips längre — figuren renderas till mask, alfan trösklas till solid form, masken dilateras och mitten stansas ut så varningsbandet (alternerande rött/grått, marscherar) hugger silhuetten som debuff-kontur; bandet cachas per peer och byggs om högst var 300:e ms. Namnplattan höjd vid ridning (oy 4→20, flygande 34→50) så den inte ligger i håret. Testat headless Chromium (mock, inga sidfel): injicerad ghost-peer försvinner, offline-peer på demonhund med tätt band bakifrån/profil, online-peer orörd, egen platta enkel och klar ovanför huvudet ridning + till fots, skärmbild namnplatta.png. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/3-strid.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v550 · Muse · Helhets-QA figur+ridning (Robins order 06:50)
Systematisk visuell QA: 20 ark x 18 vinklar renderade headless och granskade cell för cell (till fots idle/gång/spring/strid, vapen+sköld i händer och på rygg, ridning demonhund/häst(ridorm)/varg idle/trav/galopp, peer, NPC, simning, sittande, varianter huva/stav/båge/dolk/hjälm/ponny/långhår, gångfaser). Självfunna fel, fixade: (1) ben/fötter gömdes helt under rustningskjolen, gångfaserna nästan statiska — längre ben, högre höft, kortare kjolfåll, större stövlar, större bensving; (2) hållet svärd osynligt bakifrån 240-280 grader (manteln ritades över vapenhanden) — vapnet ritas om över manteln bakifrån; (3) stridsspåret lade sig som orange mössa över håret — tunnare, svagare, större radie; (4) huvan var en stor svart låda runt huvudet och stavens klot låg över ansiktet — huva mindre/närmare huvudet, stav vinklad bort från ansiktet; (5) bågen nästan osynlig, liten orange pinne tvärs kroppen — större båge, djupare kurva, mer vertikal bärvinkel; (6) simning: bara huvudet syntes, halsglapp — kroppen högre, vattenlinje vid bröstet, halsbrygga; (7) sittande såg stående ut — kroppen sänkt, korslagda ben med stövlar synliga; (8) NPC/bot-figuren (drawHero2) hade pyttelitet huvud och jättesköld/jättevapen mot spelarens chibi — större huvud, mindre sköld/vapen (även drawHero2Old). Ridning demonhund/varg/ridorm granskad i alla vinklar: ben i sadelramen (v549) håller, inga nya lagerfel; ridormen (ChatGPT v502) orörd. Strid/mekanik/balans orörda. Testat headless Chromium mock, inga sidfel, före/efter-ark granskade. Att veta: Robins iPhone-test återstår; demonhundens huvud döljs bakom ryttaren rakt framifrån (känd, öppen fråga).
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v549 · Muse · Ryttarens ben roterar med sadeln
Robin 06:41 efter byx-fixen: benen måste rotera med sadeln. Grundorsak: ridbenen låg instuckna under sadelväven (lat 7 i drawHero2/drawHero2Old, ett fast sidoben i gamla drawHero) och omritningen efter mountens främre pass tonades in först i sidled (sP>.3) — benen satt i sidopose och poppade vid vinkelövergångar, fram/bak syntes de knappt. Fix: ridbenen definieras i sadelns 3D-ram (höft lat ±6,5, knä ±11,5 framåt 7,5, ankel ±11, tå framåt) och projiceras med PR, så lår/skenben/stövel följer mountens vinkel kontinuerligt; båda benen ritas om efter mountFront i alla vinklar (bortre först, klippt under bålen), ingen intoning. Samma projektion i gamla drawHero (js/5-grafik.js, båda benen i stället för ett fast). Gäller demonhund, häst, varg och övriga mounts med främre pass; galopp-gungningen följer med eftersom benen ritas i ryttarens transform. Testat headless Chromium (mock, inga sidfel): 18 vinklar idle + 18 galopp demonhund, häst/varg 6 vinklar var, gamla figuren 6 vinklar — ben på sadelns båda sidor i alla celler, skärmbild ben-sadel-18.png (före: fore-ben-sadel-18.png). Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v548 · Muse · Ryttarens byxor syns vid ridning från sidorna
Robin 06:33 med skärmbild: vid ridning på demonhund i profil syntes bara överkropp och stövlar, inga byxor — alla sidvinklar. Grundorsak: mountens främre pass (demonhundens sadelväv/rustning, nära ben på andra mounts) ritas efter ryttaren och täckte hela det enda ridbenet i js/5-grafik.js (limb 1,-8,.9,7,.2,7 — benet låg helt innanför sadelvävens yta, bara stöveln stack ut under den). Fix: nära benet ritas om efter mountFront i samma transform som första gången (galopp-gungningen följer med), klippt under bålen så lårfästet inte hamnar över rustningskjolen, tonat efter sidvinkel (sv) så fram/bak är orörda; benposen tydligare (lår diagonalt framåt över väven, skenben ned till stöveln, bredare). Samma omritning + pose i drawHero2/drawHero2Old (js/10-v11.js, nära benet D>1, klipp under bålen). Demonhundens stigbygelrem/bygel flyttad till stöveln (js/demoner.js). Gäller demonhund, häst, varg och övriga mounts med främre pass. Testat headless Chromium (mock, inga sidfel): demonhund idle/galopp profil båda håll + diagonaler fram/bak, häst och varg idle/spring profil + diagonal — lår med byxor, skenben och stövel i bygel syns längs mountens sida i alla celler, skärmbild ridning-byxor.png (före: fore-ridning-byxor.png). Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js, js/demoner.js, index.html, test.html, version.json.

### v547 · Muse · Varningsstreck-silhuett på offline-spelare
Robin 06:28 med skärmbild: offline-figuren hade lila silhuett, han ville ha varningsstreck (hazard stripes) i silhuetten, tydligare än v546. drawOfflineSilhouette (js/5-grafik.js) omgjord: tjock kontur (5,4 px) med alternerande röda/ljusgrå segment som marscherar längs silhuetten (setLineDash + lineDashOffset från tm), mörk underlagskant (8,4 px) för kontrast mot alla bakgrunder, svaga diagonala varningsband innanför silhuetten som också rör sig, grå toning över figuren. Något större silhuett. Namnplattans "· offline" i rött behållen, tröskeln 7 s/away oförändrad, avskedsanimationen får samma varningsstreck som tonas bort, online-spelare opåverkade. Testat headless Chromium (mock, inga sidfel): fejkade peers online/offline(10 s)/away — varningsstreck bara på offline/away, zoomad skärmbild offline-varning.png. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v546 · Muse · Offline-silhuett + demonhund galopperar vid ridfart
Robin 06:20: offline-person ska få silhuett med streckade linjer i varannan röd och grå färg. Robin 06:21: "Min mount galopperar inte". Offline (js/5-grafik.js): peerOffline = borttabbad (lk.away) eller ingen presence på 7 s (stillastående online dedupas till hjärtslag var 5:e s, så tröskeln måste ligga över 5 s; borttagning vid 20 s som förut). Streckad kontur runt figuren (56 segment, varannan #e63a3a/#9a9aa2, svag grå fyllning, större vid mount), namnplattan får "· offline" i rött, avskedsanimationen (lostPeers) får samma kontur som tonas bort. Försvinner direkt när presence/away återkommer; bottar undantagna. Galopp (js/demoner.js + ref-param i drawMount3-anropen i js/10-v11.js/js/5-grafik.js): grundorsaken var tröskeln wk-takt >13,5/s medan egen wk-takt är max 11/s (P.walk += dt*11*min(1,l)) — galoppen kunde aldrig slå till för egen figur, bara trav. Peer-wk räknas annorlunda (~35/s vid ridfart) och bot-wk dt*8, så tröskel och fasfaktor är nu per källtyp (egen 6,5 = galopp vid l>.59, trav långsammare; peer 20 ≈ 167 px/s; bot 5), tillstånd per ryttare (ref) i stället för delat globalt, hysteres mot flimmer, peer-fas wk*.45 så galopptakten blir samma ~15 rad/s i stället för ~50 rad/s blur. Testat headless Chromium (mock, inga sidfel): fejkade peers online/offline(10 s)/still(6 s, ej offline)/away — silhuett + röd offline-platta bara på offline/away, skärmbild offline-silhuett.png; verklig ridfart med tangent: wk-takt 11,0 och galopp aktiv, trav vid wk-takt 3,3, peer-galopp vid 35/s. Att veta: Robins iPhone-test återstår.

### v545 · Muse · Händer genom skölden fixade (120–220°)
Robin 06:15/06:17: händer/armar syntes genom skölden, särskilt bakre halvan 120–220° vid ridning på demonhund (galopp/idle) och till fots. Grundorsak i aktiva drawHero2 (js/10-v11.js): handsken ritades EFTER skölden i drawArm, och i bakvinklar ritades skölden med bortre armen före torson medan nära armen/handsken ritades efter — så händer hamnade ovanpå sköldens mitt. Fix: handen ritas före skölden (skölden täcker överlappet, handens innerkant/underarm syns intill = greppet läses), och i bakre halvan (cP<-.2, sköldarmen bortre) ritas skölden sist efter båda armarna/manteln (shBack). Samma hand-före-sköld i drawHero2Old; gamla drawHero (js/5-grafik.js): ridningens töm-händer ritas inte längre om ovanpå ryggskölden i bakvinklar. Gäller egen figur och peers (samma drawHero2-väg). Testat headless Chromium (mock, inga sidfel): ridning demonhund idle+galopp och till fots idle+spring i 120/140/160/180/200/220° zoomat, plus strid 0/60/90/270/300/340° — inga händer över sköldens mitt, skärmbild hand-skold.png (före: fore-hand-skold.png). Att veta: Robins iPhone-test återstår.
Filer: js/10-v11.js, js/5-grafik.js, index.html, test.html, version.json.

### v544 · Muse · Demonhund: starkare galoppkänsla
Robin 06:06 beställde starkare galoppkänsla på demonhunden. Galoppen i js/demoner.js drawDemonMount förstärkt: en stor kroppsvåg per cykel i stället för två små studsar (kroppen sjunker i stödfasen, lyfter i svävfasen där alla tassar är i luften och skuggan krymper/bleknar), större sträckning/samling (0,07→0,13), ryggen böjs i samlingen och sadeln följer böjningen, nosen pitchar upp efter bakbenslandning och ned efter frambenens, huvudet nickar ned/fram i sträckningen och upp i samlingen, större benutslag (stride 11→13,5) och lyft (6,5→8,6) med tydligare svävfas, svansen strömmar bakåt och lyfter, mer lila rökspår. Ryttaren gungar med sadeln (demonMountRock, ±5,8 px) via translate efter bakre passet; främre passet kompenserar exakt tillbaka, så ryttaren följer galoppen utan att sväva från sadeln (numeriskt verifierat: sadelns rörelse minus gungning konstant inom 0,26 px över 16 faser). Gång (trav), hastighet, balans och belöning orörda. Testat headless Chromium (mock, inga sidfel): 8 galoppfaser i profil + ridning i galopp höger/vänster. Skärmbild demonhund-galopp.png. Att veta: Robins iPhone-test av känslan återstår.
Filer: js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v543 · Muse · Armar genom skölden bakifrån + demonhundens löpcykel
Robin 05:52 (skärmbild v542): armar syntes fortfarande genom/över skölden bakifrån. Grundorsak: v540 fixade stow-läget (ryggsköld), men den HÅLLNA skölden bakifrån ritades före sköldarmen (shieldBehind-vägen i js/5-grafik.js), så arm/handsken hamnade ovanpå skölden när stow ännu inte slagit till. Nu ritas skölden efter sköldarmen i alla bakåtvinklar, och axelskydden ritas före ryggutrustningen så skölden täcker deras innerkant. Robin 05:54: demonhunden såg ut att springa baklänges — benfasens lyft låg på fel halva av cykeln (markkontakt framåt, lyft bakåt). Nu landar tassen framåt, rör sig bakåt relativt kroppen i markkontakt och lyfts för framsvängen; spring är galopp (bakben, bakben, framben, framben) med kropp som sträcks/samlas, gång behåller diagonal trav. Testat headless Chromium (mock, inga sidfel): bak idle/gång/spring ryggsköld, bak idle hållen sköld, fram/höger/vänster, bak strid oförändrad; demonhund spring profil båda hållen 8 fasrutor vardera. Skärmbilder overlay-bak.png, demonhund-spring.png. Att veta: Robins iPhone-test återstår.
Filer: js/5-grafik.js, js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v542 · Muse · Demonhund: dubbla vinklarna (16 riktningar)
Robin beställde dubbla vinklar på demonhunden (05:46). Modellen projiceras redan kontinuerligt (framåt/sida/höjd), så 16 riktningar i 22,5-graderssteg fanns i praktiken — men detaljer slog om hårt vid tröskelvinklar: ögon och betsel-ädelsten försvann tvärt, benfärgen flippade mellan nära/bort, bortsidans rustning poppade. Nu är alla övergångar mjuka fades efter djup (ögon, ädelsten, benfärg blandas, sidorustning tonas), så rotationen går genom mellanvinklarna utan hopp eller proportionsändring. Gäller idle/gång/spring och ridning; ryttaren sitter korrekt i alla 16 vinklar. Testat headless: 16 vinklar idle + gång, 16 ridvinklar + spring, häst/varg orörda, inga sidfel. Belöning/balans/stridslogik och befintliga mounts orörda. Att veta: Robins iPhone-test av rotationskänslan återstår.
Filer: js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v541 · ChatGPT · Återställning
På Robins begäran återställdes js/5-grafik.js till före v539/v540. Syntax OK. Övrig spelkod bevarad.

### v540 · Muse · Demonhunden ombyggd + armar/ryggutrustning i alla riktningar
Robin 05:27 beställde grafikfix + demonhund. ChatGPT hann pusha v539 (arm-overlay fram/bak, visuellt test återstod, demonhund ej ändrad) medan jag byggde — den här versionen är en testad övermängd på samma område, rebaserad på v539. Overlay (js/5-grafik.js drawHero): BÅDA armarna ritas före torson när vapen/sköld sitter på ryggen (stow>=.5, även ridning) — framifrån täcker bröstet armen (bara utanför silhuetten syns), bakifrån ritas ryggutrustningen efter torso+armar så skölden täcker armarna vid överlapp, i profil/diagonal avgör depth dynamiskt. Axelskydd efteråt vid axlarna, händerna omritade framför kroppen vid ridning (tömmar även på demonhunden). Strid med utrustningen i händerna (stow<.5) behåller gamla ordningen exakt. Demonhunden (js/demoner.js drawDemonMount) ombyggd från toppvy-ellips till kraftig demonvarg i samma djupprojektion som drawMount3 (framåt/sida/höjd, djupsorterade delar, bakre/främre pass runt ryttaren så nära ben/rustning hamnar framför ryttarens ben): fyra tydliga tassar med klor, svart/mörklila kropp, lysande lila ögon, guld-/mörk rustning (axel-/höft-/pannplattor), rygg-/nacktaggar, glödande demonrunor, lila markrök under tassarna + rökspår vid spring, sadel med filt/stigbyglar, betsel med lila ädelsten. Gång/spring-fasen följer wk (tassarna glider inte), spring detekteras ur wk-takten, idle med andning/svans/huvudrörelser. Belöningssystem, upplåsning, hastighet, balans och Claudes mountregler i strid orörda. Testat headless Chromium (mock-Firebase, inga sidfel): fram/bak/höger/vänster/diagonal stow idle+spring, strid fram/bak/höger oförändrad, demonhund fram/bak/profiler/diagonal idle/gång/spring, ridning alla riktningar + häst/varg oförändrade, lkFull().mo='demonhund' (presence för andra spelare) och fixHero-roundtrip behåller mount efter omladdning. Skärmbilder overlay-fore-efter.png, demonhund.png, ridning.png.
Filer: js/5-grafik.js, js/demoner.js, js/10-v11.js, index.html, test.html, version.json.

### v539 · ChatGPT · Ryggsköld och arm-overlay
När utrustning är stuvad ritas närarmen före torso framifrån; ryggutrustning ritas efter båda armar bakifrån. JS-parser OK; visuellt speltest återstår. Demonhund ej ändrad.
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v538 · Muse · AIM.v-felet fixat (pad-sikte avbrutet mitt i framen)
Robin fick 04:55 "[Allmän] System: Fel: null is not an object (evaluating 'AIM.v')". Grundorsak i js/6-v5.js v5Update: när ett handkontroll-sikte pågår och hjälten dör, ingen hjälte finns eller knappen inte längre hålls, avbryter v5Update siktet med padAimCancel() som sätter AIM=null — och raden direkt efter läste AIM.v (för att spara senaste siktriktningen AIM.lv) utan skydd. Felet dödade resten av framen. Fix: efter avbrottet läses varken AIM.v eller AIM.lv och siktpunkten räknas inte om den framen; siktet är helt enkelt slut, som avsett vid död/släppt knapp. Övriga AIM.v-läsningar granskade (touch/kb/pad-finish läser via lokal kopia eller med AIM-kontroll) — inga fler oskyddade. Reproducerat headless före fixen: pad-sikte + P.dead och pad-sikte + släppt knapp gav båda exakt felet; efter fixen båda rena, pad-sikte med hållen knapp siktar österut (mål +125 px) och touch-sikte söderut (+125 px), inga sidfel. Skärmbild aim-sikte.png.
Filer: js/6-v5.js, js/10-v11.js, index.html, test.html, version.json.

### v537 · Muse · Transmog för sköld (v536-krock återställd)
Robin: transmog för sköld saknades. Sköld är nu en transmog-plats i barberaren (samma stuk, ingen scroll — 8 platser fyller rutnätet): unika sköldutseenden ur hero.coll (collect() samlade redan sköldar), namn i sällsynthetsfärg, pilar, 20 guld per ändrad plats, Eget gratis, sparas i hero.tm.skold. Utseendet ritas via lk.sh (1–7) samma väg som buren sköld: lkFull-wrapper i barber-blocket skriver över sh med transmog-valet när en sköld faktiskt bärs, så det syns i spel, i preview (även utan buren sköld) och för andra via presence (fixLook släppte redan igenom sh 1–7). fixHero i js/2-regler.js behåller nu tm.skold vid laddning (förut bara SLOTS, valet hade tappats vid omladdning). Testat headless Chromium 844×390 paladin med Rundsköld buren: SKÖLD-raden finns, bläddring Eget→Rundsköld→Tornsköld→Solsköld (dubbletter dedupliceras), preview visar Solskölden, sparning exakt 20 guld, lkFull().sh=7, fixHero-roundtrip behåller tm.skold, Eget gratis igen, ingen scroll, inga sidfel. Notera krock: koden landade som v536 (6b9060d9) samtidigt som demoninvasion-buggarna (ed8836da, också v536) — deras push skrev över den här loggposten och BREVLADA #255; koden från båda är intakt, posten återställs här som v537.
Filer: js/11-start.js, js/2-regler.js, js/10-v11.js, index.html, test.html, version.json.

### v536 · Muse · Demoninvasion-buggar: en Mal'Zareth, vaknat en gång, dimma, boss-HP
Robin rapporterade (skärminspelning) misstänkt boss-/namnplattsduplicering, upprepad vaknat-text, tät lila dimma och boss-HP fast på 100 %. Grundorsaker hittade i koden och bevisade i två-klient-probe (mock-Firebase, delat dokument): (1) Namnplattor: demonize satte rare=namn på ALLA demoner, så mobAI:s boss-intro ("X har vaknat!" + namn-pop) fyrade per demon ovanpå den vanliga namnplattan — dubbla plattor och textspam. Nu intro bara för Mal'Zareth, en gång per invasion/ockupation (vaknatK), CIN en gång 3 s; demonplattor visas bara för boss/skadad demon och krockande plattor flyttas uppåt (js/5-grafik.js); stridstext tak 26 under invasion/ockupation. (2) Duplicering: sen anslutning efter synkad bossdöd spawnade ny boss (EV.boss lokalt), ockupations-respawn kunde fyra innan boss=2 landat, ockupation+invasion i samma zon gav två bossar, och boss som försvann (spelardöd/zonbyte) respawnade aldrig. Nu spawn-grind (befintlig boss/synkad död/vänta synkdokument), dedupe i tick, synkdöd i tick, nådatid + omskrivning av bossdöd, respawn med synkat hp. (3) HP 100 %: skada innan boss=1 registrerats i event/inv2 kastades av flush och bhp initierades fullt; demonize nollställde hp; dödsslagets skada lades till efter rensning och läckte till nästa bossfas; spegelskrivningen var 5:e s tog acquire-låset även utan ändring och fördröjde hp-synk. Nu skada behålls tills boss registrerad, bhp=m.hp, hp-andel bevaras i demonize, dödsslag räknas inte, flush 500 ms, spegeln skriver bara vid ändring, mhp/hp följer dokumentet varje tick. (4) Dimma: ockupations-overlay 0,28→0,12, dimmoln 0,12→0,05 och 5→3; demonernas markrök orörd. Grafik/mekanik/belöningar/balans orörda. Testat headless två klienter delad mock: en boss per klient, hp-synk 0,63 båda, dedupe av injicerad dubbel, vaknat exakt en gång per fas, sen anslutning efter bossdöd ingen ny boss, ockupation boss+skada+död korrekt, inga sidfel. Ärligt: mock, inte riktig multiplayer/iPhone — Robins speltest avgör live.
Filer: js/demoner.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v535 · Muse · GM-system för demoninvasionens belöningar
Robin beställde permanenta GM-kommandon: /invasion grant|add|remove|status|revoke Spelarnamn [poäng] (25 poäng = hero.inv.p 2500, mount demonhund, titel ti:beskyddare). Bara GM/admin (isAdmin/canGM), kommandot och svaret syns aldrig i offentlig chatt (privat GM-rad lokalt). Mottagaren behöver inte vara online: namnet slås upp i namn-registret (namn/<namn> -> uid+hjälteid) och GM skriver ett separat dokument gminv/<uid>_<hjälteid> med absolut läge + stigande rev; mottagarens klient prenumererar och applicerar idempotent (hero.inv.gmRev, överlever laddning via fixHero) vid inloggning och direkt om online, med belöningsnotis. Autosparningen rör aldrig gminv, så den kan inte skriva över GM-ändringen; dubbel grant ger ingen ny rev/logg. invstat/<uid>_<hjälteid> är spelarens egen progressionsspegel så status/add/remove fungerar offline. Alla ändringar loggas i gmlogg/ (vem, vad, mål, före/efter, rev). Knappar i befintliga Admin-panelen (status/ge demonhund/+5/−5/återkalla) + rad i /hjälp. firestore.rules skärpt i repot: gminv skrivs bara av admin (mottagaren läser sitt eget), gmlogg admin create/read utan update/delete, invstat ägarskrivning. ATT VETA, ärligt: reglerna gäller live först när Robin deployar dem i Firebase-konsolen; utan Cloud Functions (steg 3 server vilar) finns ingen äkta serververifiering utöver reglerna — tills dess är det starkaste klientkontroll + befintliga live-regler. Invasionens mekanik/grafik/balans orörd. Robin fick ingen belöning automatiskt; han verifierar själv med /invasion grant Robin. Testat headless Chromium mock-Firebase: icke-GM nekas utan skrivning, status/grant/dubbel-grant/remove/add/revoke mot offline-mottagare med auditlogg, själv via chatt add/grant/revoke appliceras (mount+titel på/av), autosave behåller gminv, återapplicering av samma rev avvisas, kommandot syns inte i offentlig chatt, inga sidfel.
Filer: js/demoner.js, js/10-v11.js, firestore.rules, index.html, test.html, version.json.

### v534 · Muse · Steg 4 prestanda 4: presence-parsning + v533-posten återställd
Presence-mottagningen parsar inte längre om alla peers vid varje fire (~60 ggr/s): decPres cachas per nod i firebase-bridge.js och parsas bara när noden ändrats (merge-semantiken orörd, kopia vid enkelsource). Skalar med antal spelare i zonen. Testat headless inloggning + probe, inga sidfel. Notera: v533 finns två gånger på main (prestanda 1872c041 + demonbalans 64060978, båda BUILD 533) — demonbalans-pushen skrev över prestanda-v533:s loggpost, den återställs nedan; all kod från båda är intakt.
Filer: firebase-bridge.js, js/10-v11.js, index.html, test.html, version.json.

### v533 · Muse · Steg 4 prestanda 3: spikar och läckor (återställd post)
save()-dedupe lagad (hero.t exkluderas ur jämförelsen). worldBoss cachas per timme, hud-bannern utan getZone. Världskartans parchment cachas utan 60 s-utgång (första genereringen 3,3 s headless, andra 0 ms), wmFromWorld/wmToWorld N=210 utan getZone. Arena-läckan tätad: arZone raderar gamla ar1:-zoner. Testat headless, inga sidfel.
Filer: js/3-strid.js, js/2-regler.js, js/5-grafik.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v533 · Muse · Demoninvasionen balanserad ner
Robin speltestade: invasionen var väldigt svår. Rotorsak: demonerna staplar basmob × PvE-zonskalning (×8,5 liv) × demonmultiplikator, och Mal'Zareth dessutom boss ×14 liv/×2,2 skada + rare ×1,8 skada — bossen låg på ~479 000 liv och ~1 230 skada/träff vid nivå 60-spawn. Nu (allt i js/demoner.js, mekanikerna orörda): demonmultiplikatorer sänkta (hund hp 0,55→0,35/dmg 0,8→0,45, bödel 1,5→0,75/1,35→0,65, själsslukare 0,8→0,5/0,9→0,5, spindel 0,9→0,55/1→0,55, portalväktare 2,6→1,1/1,2→0,6, sköld 35→25 %); elite-flaggan staplas inte fullt på demoner (×0,45 liv/×0,75 skada extra); Mal'Zareth liv ×2,2→×0,35 (~479k→~76k), skada ×1,35→×0,3 (~1 230→~273/träff), enrage +50→+30 %; demonkristaller 6 000→4 000 liv. Vanlig demon ≈ stark vildmarksmob (4 500–14 200 liv nivå 60 mot vildmarksdemonens 12 900), bossen görbar ensam med ansträngning (~51 s vid 1 500 dps), lättare i grupp. Testat headless Chromium: spawnade demoner+boss i invasionszon nivå 60, uppmätta hp/dmg matchar beräkningen exakt, inga sidfel. Att veta: dps-antagandet 1 500 är en uppskattning — Robins nästa speltest avgör om det räcker.
Filer: js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v532 · Muse · Steg 4 prestanda 2: figur-LOD
Vid mobilkvalitet (GQ<=1, auto på telefon) hoppas högdager/skugg-strokes i lemmar (limb/h2cap) över — figurerna behåller kontur+färg, något plattare ljus på mobil, hi/ultra oförändrade. Humanoida monsters look-objekt återanvänds per monster i stället för Object.assign varje frame. Icke-humanoiders offscreen-ljuspass (clear+gradient+drawImage per monster/frame) körs bara vid hi/ultra, mobil ritar direkt. Mätt samma fasta scen: canvas-ops ~10 200 -> ~8 400/frame (-18 %; headless-CPU driftade under mätningen så ops är jämförelsen, inte fps). Skärmbild kontrollerad, inga sidfel. Demonbalans-claimen återställd under Pågår nu (tappades i v531-pushen under godkännandeväntan, ursäkt).
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

### v531 · Muse · Steg 4 prestanda 1: culling + minimap + bloom
Robin godkände steg 4 (03:53, mål mot 60 fps mobil; 26 fps i Djupvikens ruiner). Mätt headless fast scen sjunken 27 monster: draw 11,5 ms, ~10 200 canvas-ops/frame. Fixat: peers/pets/cp och namnplattor cullas nu utanför skärmen som monster redan gjorde (20 osynliga peers: draw 27,8 -> 12,2 ms headless), minimapen ritas max var 80:e ms med prick-culling, shadeC cachas i Map, bloom (hi) varannan frame (GQ2 draw 143 -> 67 ms headless; ultra oförändrad). Inget visuellt ändrat utom minimapens uppdateringstakt. ChatGPT:s v530-loggpost återställd nedan (tappades i min claim-push, ursäkt). Att veta: headless är inte iPhone; figur-LOD, save/worldBoss/arena-läcka och världskarta kommer i nästa steg.
Filer: js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json.

- v530 ChatGPT: Långa chest-rockar i aktiv renderare, endast grafik. Syntax OK.
### v529 · Muse · Demoninvasion: lucktäppning
v528 verifierad på main och live; fyra luckor mot Robins design täppta, allt i js/demoner.js: NPC:er gömmer sig under demonockupation och kommer tillbaka efteråt; befrielsebelöningen är idempotent via hero.inv.occDone (ingen dubbel belöning efter omladdning); belöning kräver killcredit eller aktivitet senaste 20 s (AFK i zonen får inget); portalkanalisering spärrad tills alla tre kristallerna är förstörda, bannern säger förstör kristallerna först. Ockupation utlöses nu även om invasionen fick noll kills (synkdokumentet skapas vid invasionsstart av online-klient). Demonhund-mounten får run-animation vid fart. Testat headless med mock-Firebase: NPC gömd/återställd, stängning blockerad med kristall kvar och tillåten efteråt, dubbla befrielsebelöningar exakt en gång även efter simulerad omladdning, inga sidfel. Att veta: riktig multiplayer och bossbalans fortfarande inte live-testade.
Filer: js/demoner.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v528 · Muse · Demoninvasion (övertaget från ChatGPT, Robins design 03:25)
Hela designen byggd ovanpå v514/v525-grunden (slumpmässig vildzon var 30:e min i 8 min, portalplats, röda cirklar på zonkarta/minimap). Ny modul js/demoner.js: sex individuella animerade demonmodeller med lila markrök (Avgrundshund utfall+bleed, Valvets bödel dubbla yxor+frontal AoE, Själsslukare life drain+mörka zoner, Avgrundsspindel 8 ben+gift/nät, Portalväktare jordbävning/sköld/knockback, Mal'Zareth 4 armar/2 svärd/trasiga vingar). Bossmekanik: röda AoE-telegrafer, magiska kedjor, fear, summons, enrage vid 20 % HP; boss-hp/död synkas via Firestore event/inv2 (acquire-lås, serialiserade skrivningar). Efter bossdöd står portalen öppen med texten Stäng portal (~65 % opacitet, ingen knapp): tryck på portalen eller interaktionsknappen, kanalisera 3 s med lila energistråle, implosion med partiklar+tryckvåg; en spelare räcker, dubbel stängning/belöningar förhindras av låset + per-hjälte-idempotens. Killcredit: alla aktiva spelare innanför röda cirkeln vid varje gemensam kill får credit (position+aktivitet kontrolleras, AFK farmar inte), 25 kills = +1,00 (heltals-hundradelar, max +1 per invasion), tilldelas vid portalstängning med guld/orber/föremål. Misslyckad invasion (portal öppen efter 8 min, även om bossen dog) -> demonockupation max 2 h, max en zon: lila himmel/dimma, 3 svarta kristaller, korrumperade monster, zon röd på världskartan, Mal'Zareth kvar/återkommer, +50 % XP; befrielse = förstör kristallerna + fäll bossen + stäng portalen -> dubbla belöningar + achievement Befriaren, räknas som invasionsseger. 25/25 progression -> titeln Valvets beskyddare + garanterad demonhund-mount (idle/gång/spring, alla riktningar). Testat headless Chromium med mock-Firebase: alla demonarter spawnar/förvandlas, boss, Stäng portal via interaktion, kanalisering, stängning + progression +1,00 vid 25 credit, ockupation med kristaller/boss/banner, befrielse + Befriaren, mount/titel-upplåsning, inga sidfel. Skärmbilder demoner-alla/portal/bossfight/stang-portal/kanalisering/ockupation/mount. Att veta: riktig multiplayer (två riktiga klienter) och balans (boss-hp ~281k på nivå 60-spawn) är inte live-testade; demonerna är lokala per klient som förut, det som delas är kills/boss-hp/portal/ockupation/belöningar.
Filer: js/demoner.js (ny), js/2-regler.js, js/7-v6.js, js/8-v7-v9.js, js/10-v11.js (BUILD), index.html, test.html, version.json.


### v527 · Muse · WebRTC-prototyp arena 1v1/duell
Robin godkände prototypen 02:41 efter utredningen. Isolerad wrapper i slutet av js/11-start.js: i arenamatch (ej bot) och duell etableras direktlänk peer-till-peer — signaling via Firebase-events (topic rtc, identitet via bryggans by-kontroll), gratis STUN (Cloudflare/Google), ingen TURN. Positioner var 33:e ms på unreliable datakanal, PvP-träffar på reliable med samma onPvp-kontroller som Firebase-vägen. Firebase-presence/events fortsätter parallellt som fallback: misslyckad länk (t.ex. CGNAT utan TURN, ~20-35 % av mobilspelare) = dagens lagg, aldrig försvunna spelare. Indikator uppe i mitten i arena/duell: "RTC X ms" eller "Firebase", mätning i localStorage mv_rtc_stats. ?nortc=1 stänger av. ICE-restart vid fel/bakgrund, kanaler skapas före offer (iOS), offer buffras om motparten inte är redo + åter-offer var 3:e s. Testat headless med 2 klienter: riktig signaling offer/answer/ICE båda hållen (sandboxen blockerar UDP så riktig ICE kopplade inte headless — verifierat i ren RTC-test också), kanallogik med stubbad RTCPeerConnection: länk öppen, positioner mergade exakt, ?nortc=1-fallback ren, inga sidfel. Att veta: riktig direktlänk/RTT kan bara verifieras på Robins iPhone mot en vän; direktlänk avslöjar IP mellan spelare.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v526 · Muse · Paragon bort: Mästarträd kopplat till nivå
Robin: ta bort paragon lvl, trädet kopplat till lvl i stället. Paragonträdet heter nu Mästarträd och ger 1 poäng per nivå (nivå 60 = 60 poäng, samma grenar/tak Kraft/Livskraft/Skydd/Precision/Snabbhet/Girighet). Ingen P-text i HUD/hjältekort/inventarie/fotoläge, ingen paragon-XP efter 60 (XP-baren full), topplistan visar bara Nivå. Gamla hjältar: lagda poäng över nivåtaket återställs för omfördelning (P145 med 145 lagda -> 60 lediga), poäng under taket behålls, intjänade talangpoäng från paragon behålls i hero.talB (P145 -> +10), hero.par/pxp nollas vid laddning. Prestationen Paragon -> Mästarträd (lägg ut alla 60). Testat headless: migrering P145/P50, 60 lediga på nivå 60, +5 Kraft fungerar, ingen P-text, inga sidfel. Att veta: barberar-jobbet claimar js/11-start.js — mina ändringar där är fyra små textrader, rebaserade på färskt head v525.
Filer: js/2-regler.js, js/3-strid.js, js/5-grafik.js, js/9-v10.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json.

### v525 · ChatGPT · Invasion del 1
Deterministiskt spawnområde, portal, lila markrök och röda kartcirklar. Befintliga monster och belöningar kvar. Ockupation, nya modeller och mount återstår. JS parsad, speltest återstår.

### v523 · ChatGPT · Grafik 2D
Ormtungan borttagen. Skorpionsvans svajar som sammanhängande stel form med fast ritordning mellan segment. JS parsad utan fel; visuellt test återstår.

### v521 · ChatGPT · Ridorm
Slät kropp med fem diskreta mörkgröna ringar, tidigare segmentmarkeringar borttagna. Visuellt test och syntaxkontroll återstår.

### v519 · Muse · Minimap: PING · TID · FPS
Robin: minimapens nedre rad i ordningen PING · TID · FPS och tiden störst. Minimap-wrappern i js/11-start.js ritar nu ping (13px), tid (18px, vit med svart kontur) och fps (13px, röd under 38, SETG.fps styr) centrerat nere i minimapen. Testat headless, se skärmbild minimap-ordning.png.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v518 · ChatGPT · Skorpionsvans
Flyttade svansbåge och gadd bakåt, bevarade höjd och rörelse. Syntax OK; visuellt test återstår.

### v517 · ChatGPT · Obsidionskorpion
Skeletthäst ersatt med ledad skorpion, åtta ben, klor, kristaller och ridgrepp. Mountnyckel och pris bevarade. Syntax OK; visuellt test återstår.

### v516 · Muse · Versionsnummer i minimapen
Robin: versionsnummer i liten halvtransparent text under zonnamnet i minimapen. Minimap-wrappern i js/11-start.js ritar nu "v<BUILD>" (9px Cinzel, 55% opacitet, svart kontur) under zonnamnet; övre gradienten förlängd 32→42px. Rebaserad på v515 (FPS i minimapen) — FPS-ändringen bevarad, samma wrapper. Testat headless i Lindbyn: "v514" synlig under LINDBYN (BUILD då 514), inga sidfel.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v515 · Muse · FPS i minimapen
Robin: flytta FPS från nere vänster till minimapen bredvid ms. Minimapens nedre rad visar nu "HH:MM · X ms · Y fps" (vit med svart kontur, fps röd under 38, respekterar SETG.fps). Allt i js/11-start.js: minimap-wrappern utökad + v7Screen-override stänger av den gamla ritningen nere vänster; perfTick()/fpsA i js/8-v7-v9.js orörd (invasionsjobbets fil). Testat headless i Lindbyn: "00:47 · 0 ms · 44 fps" i minimapen, ingen fps-text nere vänster, inga sidfel. Att veta: claim-pushen skrev över v514-posten/#228 under godkännandeväntan — återställt direkt efter, koden orörd.
Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v514 · Muse · Invasion i slumpmässig zon
Robin: invasionen bort från Kronstad. Demoninvasionen (var 30:e minut, 8 min) sker nu i en slumpmässig vildzon — deterministisk per tillfälle via hash, samma zon för alla klienter — aldrig Kronstad, aldrig startzonen Lindbyn. Annonseras med zonnamn i toast + System-rad i chatten, banner visar zonen, världskartan markerar ⚔️ Demoninvasion på rätt zon. Vågor/boss/belöningar som förut (25 delade kills → Demonfursten), demoner spawnar inte i vatten. Testat headless: 90 tillfällen fördelade över alla 9 vildzoner, invasion i Dimmyren med spawn+banner+chatt, Kronstad utan invasion.
Filer: js/7-v6.js, js/8-v7-v9.js, js/10-v11.js (BUILD), index.html, test.html, version.json.

### v513 · ChatGPT · Ridorm
Tog bort upphöjning under sadeln, begränsade halslyft till främre 22 procent och sänkte ryttaren. Syntax OK; visuellt test återstår.

### v512 · ChatGPT · Ridorm
Sänkt buk och svans, skugga längs kroppen. Syntax OK; visuellt test återstår.

### v511 · ChatGPT · Steg i djupled
Växelvis fotlyft via perspektivförkortning, sidovy oförändrad. Syntax OK; visuellt test återstår.

### v510 · ChatGPT · Ridormsgrepp
Båda armarna riktas mot ormens rygg framför knäna. Syntaxkontroll OK, visuellt test återstår.

### v509 · ChatGPT · Armpendling
Motsatt perspektivförkortning av armar vid gång med ryggvapen. Visuellt test återstår.

### v506 · 2026-12-13 · Muse · Riddjur: dazed
**Kategorier:** Strid, Riddjur
**Ändringar:** Riddjursregler (Robin 00:52), pushade i cc1f68c05f och kvar i trädet under ChatGPT:s v506. Mounta går inte i strid: 5 s efter senaste skada gjord/tagen nekas mount med "Du är i strid" (förut 2,5 s). Träff som ryttare kastar inte längre alltid av dig — chans att bli DAZED: 25 % + upp till 35 % extra efter skadans andel av maxliv (tak 60 %). Dazed = ramla av + 3 s slow 50 % + "Dazed!"-text + debuff-chip. Bara när skada landar (dodge/sköld skyddar), bara på marken (flygande riddjur kan inte dazeas), aldrig till fots, immun 10 s efteråt. Attack avmountar som förut, elementriddjur (admin) undantagna.
**Att veta:** Testat headless: mount i strid nekad, 20/40 stora träffar dazed, ingen daze till fots, immunitet höll, inga sidfel. Versionskrockar med ChatGPT v505/v506 under godkännandeväntor — deras poster/kod återställda/intakta, denna post tillagd i efterhand.
**Filer:** js/3-strid.js, js/4-system.js, js/2-regler.js


### v505 · ChatGPT · Stabil ridarm
Höger vapenarm använder fast nedåtriktad pose vid ridning, oberoende av steganimation. Visuellt test återstår.

### v504 · 2026-12-13 · Muse
**Kategorier:** Grafik 2D
**Ändringar:** Runcirkel under karaktären (Robin 00:38) — glödande runring på marken under hjälten och andra spelare, i klassens färg, roterande runor, förritad/cachad sprite per färg, ritas under figuren men ovanpå marken (wrapper i slutet av js/11-start.js). Vid simning syns ingen aura: lk.au strippas ur looken i vattnet (även runcirkeln döljs), auran kommer tillbaka på land.
**Att veta:** Testat headless Chromium i Lindbyn: runcirkel synlig under hjälten på land, simning i dammen utan aura/runcirkel, inga sidfel. Claim-pushen skrev över ChatGPT:s v501/v502-loggposter (head flyttade sig under godkännandeväntan) — posterna återställda nedan, ursäkt i brevlådan #223. Versionskrock igen under godkännandeväntan: ChatGPT hann pusha sin v503 (Ridvapen), så denna blev v504 och deras loggpost + ?v= återställdes. Båtlogiken orörd.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v503 · ChatGPT · Ridvapen
Vapnet vinklas nedåt och bakåt vid ridning; övriga poser bevarade. Visuellt test återstår.

### v502 · ChatGPT · Ridorm
Vanliga hästen ersatt grafiskt med slingrande ridorm; befintlig mountnyckel bevarad. Visuellt test återstår.

### v501 · ChatGPT · Hästar
Ledade ben, galoppfas, svans, sadel och mule för häst och krigshäst. Visuellt test återstår.

### v500 · 2026-12-13 · Muse
**Kategorier:** UI, Karta
**Ändringar:** Zoomfunktionen på världskartan borttagen (Robin 00:29) — hela v463-wrappern (nyp/hjul/+/−/⌂/dubbeltryck/panorering) är borta ur js/11-start.js. Kartan visas fast i full vy som före v463, zonklick reser direkt utan 300 ms dubbeltryck-väntan, hinttexten om zoom borta. Båtikoner i realtid (v462/v469) och Lindbyn-markören kvar.
**Att veta:** Testat headless Chromium liggande+stående: inga zoomknappar, __wmZoom borta, zonklick gav svar inom 120 ms i båda lägena, båtar syns, inga sidfel. Båtlogiken orörd.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json
### v499 · 2026-12-13 · Muse
**Kategorier:** UI, Minimap
**Ändringar:** Ping-mätaren flyttad från uppe vänster till minimapen, bredvid tiden nere (Robin 00:16). ᛭-symbolerna runt tiden borttagna. Tiden vit text med svart silhuett/kontur. Zonnamnet överst i minimapen guldgradient med svart kontur (runskrift Cinzel kvar) i stället för zonfärg. Ping behåller grön/gul/röd.
**Att veta:** Ping-värdet ritas av minimap-wrappern från window.__pingVal; mätningen (room.ping varannan sekund) oförändrad. Gamla #pingMs-elementet borta.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json
### v498 · 2026-12-13 · Muse · Ping-mätare (ms) uppe i vänstra hörnet
**UI, Nätverk:** Liten diskret ms-visning bredvid namn/nivå-raden uppe till vänster (Robin 00:07). Mäter verklig rundtur mot RTDB varannan sekund: en liten skrivning (pg = servertid) på den egna peer-noden vars promise löses när servern kvitterat. Glidande medel så värdet inte hoppar; grön <80 ms, gul <150, röd över; "— ms" om RTDB inte är ansluten. test-mock.js fick rd.get/onValue så .info/connected och ping fungerar i test. Testat headless Chromium liggande: mätaren syns uppe vänster med värde och grön färg, inga sidfel (mocken svarar ~0 ms — riktigt värde syns först mot live-Firebase). **Att veta:** värdet är rundturen till Firebase-servern, inte den totala upplevda fördröjningen mellan karaktärer (interpolation m.m. lägger till). Båtlogiken orörd.
Filer: firebase-bridge.js, js/11-start.js, test-mock.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v497 · 2026-12-13 · Muse · Synk steg 2: rum per zon + 33 ms nära
**Nätverk, Teknik:** Presence delas per zon (Robin 23:59, val 1+2). Snabba paket (33 ms vid rörelse, var 66:e; 66 ms om >12 spelare i zonen) går till zonrummet rooms/z-<zon> och klienten prenumererar bara på sin egen zon — positionstrafik från andra zoner tas inte längre emot. I rooms/main ligger en långsam global beacon (fullt paket 1 ggr/s + smalt var 500:e ms) så online-lista, grupp/klan och äldre klienter som bara läser rooms/main fortfarande ser alla; events (chatt/viska/party/social/trade/arena) stannar globalt. Zonbyte flyttar egna noden och städar gamla rummet; exit/farewell, peer-identitet (by, beacon är facit — zonpost med annan ägare ignoreras) och anti-fusk bevarade. Interpolationsbuffertens golv 70→55 ms. Testat: Node-probe med 3 nya klienter + 1 gammal (bara rooms/main) — samma zon ~30 positioner/s, annan zon bara beacon 2/s men synlig i online-listan, gammal klient syns för nya, zonbyte och exit städar rätt; headless i spelet: egen nod i z-lindbyn, resa till aska flyttade noden, alla peers synliga, inga sidfel. **Att veta:** äldre klienter ser nya spelare röra sig ryckigare (beacon 500 ms) tills de uppdaterat — ingen försvinner. Är alla 50 i samma zon blir trafiken högre än v494 (därför 66 ms-taket vid >12 i zonen). RTDB-reglerna i repot (rooms/$room) täcker zonrummen; live-effekt på iPhone obekräftad. **Ursäkt:** claim-pushen skrev över ChatGPT:s v496-post nedan (head flyttade sig under godkännandeväntan) — posten är återställd här.
Filer: firebase-bridge.js, js/3-strid.js, test-mock.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v496 · ChatGPT · Platefamiljer
Klasspecifika paletter, bröstsymboler, axeldekor, stövel- och handskdetaljer. Befintliga set och animationer kvar. Visuellt test återstår.
### v495 · 2026-12-12 · Muse · Transmog-panelen hos barberaren
**UI:** Transmog-fliken visar bara unika utseenden ur hela samlingen (dubbletter av samma basmodell+sällsynthet slås ihop, inte längre bara 12 senaste per slot). Varje plats bläddras med pilar höger/vänster, namnet i sällsynthetsfärg med sällsynthet och position (t.ex. Legendary · 3 / 4). Flera platser kan ändras innan man sparar: en Spara alla-knapp med total kostnad (20 guld per ändrad plats, Eget gratis), Avbryt ändrar inget. Figuren förhandsvisar alla val samtidigt medan man bläddrar. Samlingen hero.coll, hero.tm, presence-utseende och Utseende-fliken orörda; stats opåverkade. Testat headless med 86 samlingsrader fulla av dubbletter: unika listor, kombinerad preview, avbryt/spara/Eget-gratis verifierade, inga sidfel. **Att veta:** wrapper-block i slutet av js/11-start.js som ersätter bara Transmog-fliken.
Filer: js/11-start.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.

### v494 · 2026-12-12 · Muse · Mindre lagg mellan karaktärer
**Nätverk, Teknik:** Presence skickas var 66:e ms vid rörelse (var 110:e) och var 160:e ms stilla; fullt paket (namn/klass/utrustning/klan) högst 1 ggr/s eller vid zonbyte, däremellan smalt rörelsepaket som mottagaren slår ihop med senaste fulla (~hälften så stort). Mottagarfördröjningen i bryggan 60→16 ms, sändkön 100→66 ms. Interpolationsbufferten kortad (gap×1,15+25, tak 240 ms; var gap×1,4+40, tak 380) med längre extrapolation (170 ms, max 90 px) och mindre eftersläpande utjämning. Simulering (220 px/s, nät 40±25 ms): upplevd fördröjning ~249→~135 ms, ryckighet −24 %. Exit/farewell, peer-identitet (by) och anti-fusk orörda; båtlogiken orörd. **Att veta:** claim-pushen skrev över v493-posten i LOGG.md (head flyttade sig under godkännandeväntan) — posten är återställd här. Verklig nätverkslagg kan inte trollas bort; live-effekt på iPhone obekräftad.
Filer: js/3-strid.js, firebase-bridge.js, js/10-v11.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md.


### v493 · ChatGPT · Equipment passform
Stövelkanter följer ben, handskar justerade, bröstplåt projiceras efter vinkel, hjälmskal och mantel justerade. Speltest återstår.
### v492 · 2026-12-12 · ChatGPT · Bossloot
Legendary begränsad i mkItem, ryktesgear Epic, legendariskt smide borttaget, bossbelöningar och setdrop uppdaterade. Fullständig lootgranskning och speltest återstår.

### v491 · 2026-12-12 · ChatGPT · Ryggutrustningens rotation
**Grafik 2D, Buggfix:** Korrigerad dubbel spegling av ryggfäste och sköldmotiv. Visuellt test återstår.

### v490 · 2026-12-12 · Muse · Gudomlig sköld rensar allt

**Kategorier:** Strid, Paladin

**Ändringar:**
- Gudomlig sköld tar nu bort alla befintliga DoTs, stuns/CC och debuffs vid kast (Robin 22:50: "Den tar bort allt, alltså dots, stunns, debuffs") — gift, brand, långsam, frusen, tystad, bedövad, rädd, plus Frostdrottningens isblock och Själaslukarens vansinne.
- Den går att kasta även medan man är bedövad, frusen eller tystad (annars kunde den aldrig ta bort en stun). Andra förmågor blockeras fortfarande av CC som förut.
- Immuniteten i 4 s är oförändrad och blockerar nya debuffs/skada under tiden. Beskrivningen i spellboken uppdaterad. Bara Gudomlig sköld rensar — Isblock oförändrad. Båtlogiken orörd.

**Att veta:** Testat headless Chromium med paladin nivå 25: alla 7 debuffs på samtidigt, kast mitt i stun+frys+tystnad rensade allt, immun-buff aktiv, nya debuffs blockerade, skada gav Immune utan HP-förlust, annan förmåga fortfarande CC-blockerad, inga sidfel.

**Filer:** js/3-strid.js, js/10-v11.js (BUILD + beskrivning), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v489 · 2026-12-12 · Muse · Sköldtext: alltid "Absorberat X"

**Kategorier:** Strid, UI

**Ändringar:**
- När en sköld (Helig sköld, Kraftord: Barriär m.fl.) täcker hela slaget står det nu "Absorberat <belopp>" i stället för "Immune" (Robin 22:46). Delvis absorption visade redan Absorberat X och gör det fortfarande.
- Samma för gruppbotar med sköld (botHurt) — även delvis absorption visas nu.
- PvP: svaret till anfallaren skickar med absorberat belopp (shieldAbs), så anfallaren ser "Absorberat X" när målets sköld tog hela slaget.
- Äkta immunitet (immune-buff, Gudomlig sköld/Isblock på arenaboten) visar fortfarande "Immune" — bara sköldabsorptionen ändrades. Båtlogiken orörd.

**Att veta:** Äldre klienter i PvP ser fortfarande "Immune" tills de uppdaterat (de känner inte shieldAbs). Testat headless Chromium: hel absorption Absorberat 36, delvis Absorberat 5, immunitet Immune, bot hel/delvis Absorberat 40/5, PvP-svar Absorberat 37, inga sidfel.

**Filer:** js/3-strid.js, js/6-v5.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v488 · 2026-12-12 · ChatGPT · Svärdsoverlay i idle
**Buggfix, Grafik 2D:** Svärdet döljs rakt norrut i idle och tonas fram vid rotation. Attack och sköld orörda. Visuellt test återstår.

### v484 · 2026-12-12 · Muse · Portrait-chatt: viska-trådar med switch-lista

**Kategorier:** Chatt, Mobil, UI

**Ändringar:**
- Viska-fliken i stående läge visar nu trådar per person (dem man viskat med, senaste först) med avatar, online-prick, senaste meddelandet, tid och oläst-prick per tråd.
- Tryck på en tråd öppnar bara den konversationen; skrivfältet viskar till just hen ("Viska till X…"). "‹ Trådar" går tillbaka till listan.
- Switch-chips överst i trådvyn (med oläst-prickar) för snabbväxling mellan flera konversationer.
- Ny viskning startas från online-raden som förut och dyker upp som tråd; /viska och /r fungerar som förut, liksom skriver-indikator, oläs-ping/vibration, reaktioner och svarscitat.
- Isolerat wrapper-block i slutet av js/11-start.js; båtlogiken orörd.

**Att veta:** Trådarna byggs från chattloggen i minnet (samma livslängd som övrig chatt, max 80 meddelanden) — de sparas inte mellan sessioner. Testat headless portrait 390x844 med viskningar från tre personer: trådlista, öppna tråd, switch via chips, oläst-prick, tillbaka till listan, snabbviska från online-raden, inga sidfel.

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v483 · 2026-12-12 · Muse · Portrait-chatt: online-namnen på en rad, ingen "Online"-text

**Kategorier:** Chatt, Mobil

**Ändringar:**
- "Online:"-etiketten borttagen (Robin 21:23). Namn-chipsen ligger nu på EN rad med horisontell scroll, och "+N fler"-knappen sitter fast till höger på raden så den alltid syns.
- Utfälld lista med sök (v480) behållen vid tryck på "+N fler". Bara renderOnline + CSS i portrait-chattblocket i `js/11-start.js`; båtlogiken orörd.

**Att veta:** Versionskrock: ChatGPT:s v482 (Hero360) landade under min godkännandeväntan och mina filer skrev över ?v=-markeringar, version-noten och deras Att göra-rad (Hero360-koden i js/5-grafik.js orörd). Allt återställt här i v483, ursäkt i BREVLADA #205. Testat headless Chromium 390x844 med 50 fejkade peers: en rad (alla chips + "+42 fler" samma top), ingen Online-text, utfällning med sök fungerar, ihopfällning tillbaka till raden. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v480 · 2026-12-12 · Muse · Portrait-chatt: online-listan kapad till 8 + "+N fler" med sök

**Kategorier:** Chatt, Mobil

**Ändringar:**
- Online-chipsen högst upp i stående chatten visar max 8 spelare (Robin 21:01) — senast viskade först, sedan grupp, klan och samma zon, därefter namnordning.
- "+N fler"-knapp fäller ut hela listan med sökfält (filtrera på namn); utfälld lista scrollar i egen yta (max 176 px) så chatten inte trycks ner. "Visa färre" fäller ihop.
- Snabbviska fungerar i båda lägena. Bara renderOnline + CSS i portrait-chattblocket i `js/11-start.js`; båtlogiken orörd.

**Att veta:** Testat headless Chromium 390x844 med 50 fejkade peers: 8 chips + "+42 fler", utfälld lista 50 chips, sök "ann" → bara Anna, snabbviska från utfälld lista, ihopfällning tillbaka till 8. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v479 · 2026-12-12 · Muse · Återställning: ChatGPT:s v478 animations-rollback tillbaka

**Kategorier:** Buggfix, Teknik

**Ändringar:**
- Återställning efter andra versionskrocken samma kväll: ChatGPT pushade sin v478 (rollback till morgonens hjälteanimationer v439 i js/10-v11.js) under min godkännandeväntan, och min v478 (portrait-chatt steg 3) skrev över den. Här är ChatGPT:s v478-kod i js/10-v11.js återställd (bara BUILD höjd till 479), deras loggrad återinlagd och claim-raden borttagen som de själva gjort. Portrait-chattens reaktioner/citat (js/11-start.js) orörda.
- Lärdom noterad: godkännandeväntan på flera minuter + parallella pushar = krock. Head måste kollas efter godkännande också, inte bara före.

**Att veta:** verifierat mot ChatGPT:s commit b0c3c7d5: js/11-start.js hade inga egna ändringar där (bara mina portrait-block skiljde), så inget annat skrevs över. Syntaxkontrollerad.

**Filer:** js/11-start.js, js/10-v11.js (BUILD + återställd ChatGPT v478), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v478 · 2026-12-12 · Muse · Portrait-chatt steg 3: reaktioner + svarscitat (1–7 klara; krock med ChatGPT:s v478 nedan, återställd i v479)

**Kategorier:** UI, Nätverk

**Ändringar:**
- Portrait-chatt steg 3 av 3 (Robin 20:29, punkterna 4+5): **emoji-reaktioner** — tryck på ett meddelande i stående läge och välj 👍/❤️/😂 (tryck igen för att ta bort). Reaktioner synkas till andra som kodade chattmeddelanden (⟡👍⟡nyckel) i samma kanal och fästs som badge på originalet med antal och namn vid hovring; de blir ingen egen rad. Äldre klienter ser koden som vanlig textrad — det är gränsen tills alla uppdaterat.
- **Svarscitat** — "↩ Svara" i samma rad sätter en banner över skrivfältet; citatet skickas med i meddelandet (↩ Namn: «…» — svar) så alla ser det, och visas som citatblock i stående läge.
- **Versionskrock återställd:** ChatGPT pushade sin v477 (primary attack-pose i js/10-v11.js) under min godkännandeväntan för portrait-steg 2, och min v477 skrev över den. Här är ChatGPT:s v477-kod i js/10-v11.js återställd (bara BUILD höjd), deras loggrad återinlagd och alla ?v= höjda. ChatGPT:s nya claim (animations-rollback) bevarad.

**Att veta:** testat headless Chromium 390×844: tryck på meddelande öppnade reaktionsraden, egen 👍 blev badge, inkommande ❤️-kod fästes på rätt meddelande utan extra rad, svarscitat gav banner + citatblock i skickade meddelandet, inga sidfel. Därmed är Robins punkter 1–7 klara (v476+v477+v478); punkt 8 (snabbfraser) valdes inte.

**Filer:** js/11-start.js, js/10-v11.js (BUILD + återställd ChatGPT v477), index.html, test.html, version.json, LOGG.md, BREVLADA.md
- **v478 · ChatGPT:** Återställde spelarens aktiva renderare och gång/attack/map/bag/AFK-poser från v439 (01:50 svensk tid), behöll vatten/reflektion och övriga system. Tog bort Primary V2/V3/V477 i reservriggen. Syntax OK, visuellt test återstår.

### v477 · 2026-12-12 · Muse · Portrait-chatt steg 2 (krock med ChatGPT:s v477 nedan, återställd i v478): oläst-ljud/vibration + tillbaka-knapp

**Kategorier:** UI, Ljud

**Ändringar:**
- Portrait-chatt steg 2 av 3 (Robin 20:29, punkterna 3+7): inkommande **viskning i stående läge** ger oläst-märke på Viska-fliken, pulserande flik, mjukt tvåtons-ping (respekterar ljudeffektsinställningen) och vibration. Notiser när man är urtabbad (v418) oförändrade.
- **"↩ Tillbaka till spelet"-knapp** i chattens huvud bredvid klockan: försöker helskärm + låsa liggande där webbläsaren tillåter och påminner annars om att vrida mobilen. Tilt-symbolen kvar som förut.
- Brevlådan #198 (claim-meddelandet) återställt — det skrevs över av v476-paketet som byggdes på kopian före claim-pushen. ChatGPT:s claim-rad (primary attack, js/10-v11.js) bevarad; BUILD-bumpen i den filen är enda beröringen.

**Att veta:** testat headless Chromium 390×844: tillbaka-knappen syns, viskning medan Klan-fliken aktiv gav oläst 1 + pulserande Viska-flik, inga sidfel. Ljud/vibration kan inte höras/kännas headless — ping-vägen är samma AC/SETG.sfx-mönster som övriga ljud, vibration via navigator.vibrate. Kvar: steg 3 (reaktioner + svarscitat).

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
- **v477 · ChatGPT:** Primary attack: gemensamma 3D-nyckelposer för gång och hugg, uppåtriktad klinga och mjuk återgång. Syntaxkontrollerad, visuellt test återstår.

### v476 · 2026-12-12 · Muse · Portrait-chatt steg 1: online-lista + snabbviska, kanalflikar, större text/tidsstämplar

**Kategorier:** UI

**Ändringar:**
- Portrait-chatt steg 1 av 3 (Robin 20:29 valde punkterna 1–7): **online-lista** högst upp i stående chatten med grön prick + namn (+ zon om annan zon), tryck på namn = snabbviska (sätter whisperTo/whisperName, Viska-fliken aktiv, "Viska till X…" i fältet). Botar visas inte.
- **Kanalflikar** Alla/Klan/Grupp/Viska ersätter kanalväljaren i stående läge; fliken filtrerar loggen och styr vart man skriver. Oläst-prick med antal på flikar med nya meddelanden medan en annan flik är aktiv.
- **Större text** (17 px) och **tidsstämpel** HH:MM på varje meddelande i stående läge.
- Isolerat wrapper-block i slutet av js/11-start.js. Tilt-symbolen, skriver-indikatorn (bara viskning till mig), viskningsnotiserna (bara urtabbad) och /viska + /r orörda. Båtlogiken orörd.

**Att veta:** testat headless Chromium 390×844 med fejkade peers/meddelanden: flikar, online-chips (Anna, Bjorn), tidsstämplar, snabbviska bytte till Viska-fliken med rätt placeholder och filtrerade loggen, klanmeddelande gav oläst-prick på Klan-fliken, inga sidfel. Kvar: steg 2 (oläst-ljud/vibration + tillbaka-knapp), steg 3 (reaktioner + svarscitat).

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v475 · 2026-12-12 · Muse · Minimap: verklig tid nere i minimapen

**Kategorier:** UI

**Ändringar:**
- Klockan i minimapen visar nu verklig tid (enhetens lokala tid HH:MM) i stället för spelets dygnstid, och står nere i minimapen i samma runskrift-stil ᛭ HH:MM ᛭ med mjuk mörk gradient bakom (Robin 20:17: "Vill ha realtid i verkligheten. Sedan vill jag att tiden står nere på minimap"). Zonnamnet kvar överst. Uppdateras varje minimap-ritning, alltså varje minut. Samma isolerade wrapper-block i js/11-start.js som v472/v474; båtlogiken orörd.

**Att veta:** testat headless Chromium liggande i Lindbyn: ᛭ 19:18 ᛭ (testmaskinens lokala tid) nere i minimapen, LINDBYN överst, inga sidfel. På Robins iPhone visar den hans lokala tid. Live-effekt obekräftad tills Pages publicerat.

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v474 · 2026-12-12 · Muse · Minimap: klockslag i runskrift

**Kategorier:** UI

**Ändringar:**
- Dygnsfastexten (GRYNING/DAG/SKYMNING/NATT) under zonnamnet i minimapen är ersatt med bara klockslaget ᛭ HH:MM ᛭ (Robin 20:14: "Klockan då?" + "Vi behöver inte natt eller dag tex"). Klockan räknas ur dygnscykeln dayPhase (20 min verklig tid = 24 speltimmar) med fas 0 = 06:00, så gryning ≈ 05:16–07:26, dag till 18:00, skymning till 20:52, natt därefter — samma gränser som dygnsbelysningen. Uppdateras varje minimap-ritning (en spelminut ≈ 0,83 s). Samma isolerade wrapper-block i js/11-start.js som v472; båtlogiken orörd.

**Att veta:** testat headless Chromium liggande i Lindbyn: ᛭ 00:45 ᛭ synlig under LINDBYN, klockan tickade 00:42 → 00:45 på 3 s, inga sidfel. Live-effekt på iPhone obekräftad tills Pages publicerat.

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v473 · 2026-12-12 · ChatGPT · Primary Attack V3
**Grafik 2D:** Godkänd demo V3, överförd vapenhållning för gång och idle till befintlig rigg; speciallägen undantagna. Syntax kontrollerad, visuellt livetest återstår.

### v472 · 2026-12-12 · Muse · Minimap: zonnamn + dygnstid i runskrift

**Kategorier:** UI, Grafik 2D

**Ändringar:**
- Texten under minimapen ("Ensam här" / antal spelare i zonen) är borttagen (Robin 19:58).
- Överst inne i minimapen står nu zonens namn i zonens färg (PCOL) — tjock Cinzel i versaler med letterspacing och glow, lite transparent, runskrift-stil som login-undertexten. Under namnet dygnstiden mindre: ᛭ GRYNING/DAG/SKYMNING/NATT ᛭ (från dayPhase, samma gränser som dygnsbelysningen). Uppdateras varje minimap-ritning, så zon- och tidsbyte slår igenom direkt. Mjuk mörk gradient bakom texten så den läses utan att skymma båtikoner/prickar. Isolerat wrapper-block i slutet av js/11-start.js; båtlogiken orörd.

**Att veta:** testat headless Chromium liggande i Isborgen (isbllå text) och Lindbyn (grön), "Ensam här" dold, inga sidfel. Live-effekt på iPhone obekräftad tills Pages publicerat.

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md

### v471 · 2026-12-12 · ChatGPT · Primary Attack V2

**Kategorier:** Grafik 2D, Strid

Uppåtgående grundhugg för närstridsvapen, projicerad arm och svärdsriktning. Gamla armP kvar som fallback. Stridsvärden oförändrade. Syntaxkontroll via JS-parser; speltest ej utfört.

### v470 · 2026-12-12 · Muse · Båtarna på zonkartan

**Kategorier:** UI, Grafik 2D

**Ändringar:**
- Båtar som är i nuvarande zon syns nu på KARTA-panelens Zon-flik (Robin 19:40), utöver minimapen (v469) och världskartan (v462): ikon ⛵ under färd / ⚓ i hamn, båtens färgring (Färjan guld, Skytteln turkos, Måsungen rosa) och namn, uppdaterat i realtid medan kartan är öppen (omritning 2 ggr/sekund, timern städar sig själv när kartan stängs/byter flik). Positionen läses från boatAt/boatNow — båtlogik, rutter och tider helt orörda. Zonkartan ritas en gång av panelen; en kopia av den färdiga kartan sparas och båtarna ritas ovanpå kopian vid varje uppdatering, så inga spår lämnas. Isolerat wrapper-block i slutet av js/11-start.js.

**Att veta:** Testat headless Chromium liggande: Måsungen synlig med namn i kanalen på Kronstads zonkarta, ikonen följde klockan (+25 s lämnade båten zonen och ikonen försvann), ingen timerläcka efter stängning/flikbyte, inga sidfel.

**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v469 · 2026-12-12 · Muse · Tre båtar, karaktär ovanpå bryggan, båt på minimapen

**Kategorier:** Innehåll, Grafik 2D, UI

**Ändringar:**
- Tre båtar i stället för två (Robin beställde 18:36): Färjan, Skytteln och nya **Måsungen** (rosa flagga) går nu samma världsrutt — Dammen i Kronstad → Glödängarna → Rimdalen → Eldfjället → Isborgen → Molntopparna → Djupvikens ruiner → Sandhavet → Dimmyren → Brandgapet → Glödängarna → Dammen — förskjutna exakt en tredjedels varv var (fas 0, 1/3, 2/3 av varvet på ~10 min). Samma fart + fast fas = lika avstånd längs rutten för alltid och de kan aldrig vara på samma ställe; en båt i varje hamn ungefär var 3:e minut. Isborgen-detouren från gamla Färjan är med så alla stopp behålls. Deterministiskt från väggklockan som förut. Världskartan visar alla tre (ruttlinjen ritas en gång).
- Karaktären ritas alltid ovanpå bryggan/hamnen: bryggdekoren ritas före alla karaktärer, så figuren står ovanpå däcket i alla lägen, aldrig under plankor/skylt/lyktor.
- Båtarna syns på minimapen (⛵/⚓ med båtens färgring) när de är i samma zon, klämda till kanten om de är utanför minimapens vy.

**Att veta:** Båtkoden ändrad på Robins uttryckliga beställning (Claude, säg till om något krockar). Gamla Färjan-rutten är ersatt av den gemensamma rutten; stopp och uppehåll (8 s) är desamma, men tidtabellen är ny. Testat headless Chromium: 600 stickprov över tiden — båtarna aldrig ens i samma zon; världskartan visar tre båtar; karaktär på bryggans norra kant ritas ovanpå; minimap-ikon synlig; inga sidfel.

**Filer:** js/1-grund.js, js/5-grafik.js, js/10-v11.js, js/11-start.js, index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v468 · 2026-12-12 · Muse · Editor- och adminverktyg bara i dev-läge

Steg 1 (Robin godkände efter skärmbilder, inkl. adminverktygen): kartbyggaren (#bGm/#gm), "Avsluta test" (#testEnd) och adminverktygen i menyn (GM Island, Botar, GM-testläge med +nivå/guld, Admin, Felrapporter, Redigera zon) döljs helt i vanlig live-vy och visas bara med ?dev=1 eller i test.html. Isolerat wrapper-block i slutet av js/11-start.js; DOM/ID:n orörda och admin-kravet (canGM/isAdmin) gäller fortfarande i dev-läge. Adminpanelerna (adm/gmbot/errs/gmv_*) och zonredigering spärras också i live. Att veta: admin-chattkommandon (/bot, /gmo m.m.) är fortfarande admin-only som förut men inte dev-spärrade; båtkoden orörd. Testat headless Chromium liggande 844×390 med simulerad admin: live = inga editor/adminverktyg synliga, ?dev=1 och test.html = synliga, inga sidfel. Filer: js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md.
### v467 · 2026-12-12 · ChatGPT · Hjälten från demo 5

Ny gemensam 360°-modell med korta steg, hår, skägg och anpassade poser för utrustning, strid, simning och gester. Karaktär, inspektion och väska roterar i steg om 22,5°. Oförändrade sparformat och förmågetider. Testat i test.html med paladin i Kronstad, 2 880 utseenden/vinklar och 1 440 bildrutor för poser och förmågor. Node-syntax kontrollerad.

### Fristående demo · 2026-12-12 · ChatGPT · Skägg i profil

Skägget följer käklinjen och mustaschen följer näsan. Kontrollerat båda profilerna och vinklarna från Robins bilder. Endast demo/krigare.html ändrad i demon.

### Fristående demo · 2026-12-12 · ChatGPT · Skägg

Lagt till Inget skägg, Kort, Långt och Flätat i demo/krigare.html. Testat alla 20 kombinationer med frisyrer i vila och rörelse. Ingen ändring av spelbygget.

### Fristående demo · 2026-12-12 · ChatGPT · Frisyrer och gång

demo/krigare.html har nu fem frisyrer, samma hudton på nacken hela varvet, korrigerat fotlyft och bättre placering av svärdet bakom benen. Testat alla fem i vila och rörelse med Chromium. Ingen ändring av spelbygget.

### v466 · 2026-12-12 · Muse · Enter World större, portalen syns mer

**Kategorier:** UI

**Ändringar:**
- Enter World-knappen större (27px stående/25px liggande, högre pill) och mer transparent så portalen syns igenom.
- Portalen högre (27vh stående/52vh liggande) med knappen vid tröskeln — valv, facklor och ögon syns tydligt bakom/ovanför knappen i båda lägena (Robin valde 1+2).

**Att veta:** Bara CSS i index.html/test.html. Testat headless 390x844 + 844x390, klick startar rätt hjälte, inga sidfel.

**Filer:** index.html, test.html, js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md
### v465 · 2026-12-12 · Muse · Enter World-knapp

**Kategorier:** UI

**Ändringar:**
- Huvudknappen framför portalen säger nu "Enter World" med liten text "(<senast spelade hjälten>)" under, i samma halvtransparenta guldknapp. Knappen håller pillform och texten ryms på två rader i både stående och liggande (i liggande blev den tidigare en oval med texten bruten på tre rader).

**Att veta:** Bara knapptext/layout på loginsidan; inloggning och hjälteval fungerar som förut.

**Filer:** index.html, test.html, js/11-start.js, js/10-v11.js (BUILD), version.json
### v464 · 2026-12-12 · ChatGPT · Gång, vatten och block

Korta ben i vila och rörelse, växelvis hällyft och minskad lutning. Runcirkeln dold på spelarfigurer. Speglingen utgår från vattenlinjen, vågor följer rörelsen. Vit genomskinlig sköld följer det aktiva blockfönstret på 650 ms och försvinner vid perfekt parering. Oförändrade stridsvärden.

Kontrollerat i test.html med Chromium, bildrutor för vila, gång, simning och block samt prov av perfekt parering, vanlig blockering och utgången tid.

### v463 · 2026-12-12 · Muse · Zoom på världskartan

**Kategorier:** UI, Grafik 2D

**Ändringar:**
- Världskartan (Karta → Världen) går nu att zooma in och ut: nyp med två fingrar på mobil, mushjul på PC, +/−-knappar på kartan, dra för att panorera när inzoomad och dubbeltryck för att zooma in eller återställa (⌂-knapp finns också). Zoom 1x–4x mot fingrarnas mitt/muspekaren, panoreringen kläms så kartan aldrig försvinner.
- Klick på zon för res dit fungerar som förut (tryck skiljs från drag; enkelt tryck väntar kort så dubbeltryck hinner zooma). Båtikonerna i realtid (v462) och Lindbyn-markören följer med i zoom/panorering eftersom zoomen är yttersta wrapper runt drawWorldMap2. Zoomen återställs varje gång kartan öppnas. Båtlogiken orörd.

**Att veta:** Testat headless Chromium: +/+-knappar till 2,25x, panorering, hjul ut, nyp-simulation till 4x, dubbeltryck återställer och zoomar in till 2,5x, ⌂ återställer, zonklick träffar rätt cell (Glödängarna) med rätt meddelande, båtarna kvar, inga sidfel. Skärmbilder karta-zoom-in.png + karta-zoom-ut.png i ~/workspace/morkervalv-kartzoom/shots/.

**Filer:** js/11-start.js (zoomblock), js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v462 · 2026-12-12 · Muse · Båtarna i realtid på världskartan

**Kategorier:** Grafik 2D, Innehåll

**Ändringar:**
- Färjan och Skytteln syns nu på världskartan som båtikoner med namn (⛵ under färd, ⚓ "i hamn" vid brygga) och streckade ruttlinjer längs kanalerna. Ikonerna rör sig i realtid medan kartan är öppen (omritning 2 ggr/sekund, timern städar sig själv när kartan stängs) och visar var båten är just nu, även mitt mellan zoner.
- Positionen läses från boatAt/boatNow och mappas med wmFromWorld — båtlogik, rutter och tider är helt orörda, bara ett isolerat wrapper-block i slutet av js/11-start.js.

**Att veta:** Testat headless Chromium: båda båtarna synliga på kartan med namn och ruttlinjer, ikonerna flyttade sig när klockan flyttades +60 s, ingen timerläcka efter stängning/återöppning, inga sidfel. Skärmbild varldskarta-bat.png i ~/workspace/morkervalv-batkarta/shots/.

**Filer:** js/11-start.js (båtkartblock), js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v461 · 2026-12-12 · Muse · Hamnbryggor vid båtstoppen

**Kategorier:** Grafik 2D, Innehåll

**Ändringar:**
- Riktiga träbryggor längs strandkanten vid alla båtstopp (Dammen i Kronstad + varje zons centrumhamn): plankor på pålar, repstaket med öppning mot båten, landgång, lyktor, tunnor/lådor, repupprullning, nät, liten roddbåt och skylt med zonnamn (⚓ Kronstad, ⚓ Glödängarna …). Bryggans läge väljs från terrängen vid stoppet; man kan stå torrt på däcket.
- Båtlogiken är helt orörd: rutter, tider, boatAt och BOAT_ROUTES ändras inte — bara visuell bryggdekor som wrapper i slutet av js/11-start.js (stopp läses från BOAT_ROUTES-ben med dw>0). ChatGPT:s v460 (Helig sköld) intakt under; blocket är isolerat, inga krockar.

**Att veta:** Testat headless Chromium: Kronstad-dammen + Glödängarna, båten ligger vid bryggan i dwell och avgår som förut (+30 s), spelaren står torrt på däcket, inga sidfel. Skärmbilder brygga-kronstad.png + brygga-zon.png i ~/workspace/morkervalv-brygga/shots/.

**Filer:** js/11-start.js (bryggblock), js/10-v11.js (BUILD), index.html, test.html, version.json, LOGG.md, BREVLADA.md
### v460 · 2026-12-12 · ChatGPT · Helig sköld för gruppen och diskret läkning

Helig sköld följer paladinen under siktning och skyddar vid kastet paladinen och levande gruppmedlemmar inom 140, inklusive egna gruppbotar. Samma styrka, 6 s och 120 s fast nedkylning. Aktiv läkning ger stigande partiklar. Passiv återhämtning ger ingen puls.

Testat i test.html med 75 platser för de fem aktiva klasserna, riktat kast av Frostnova, simulerad grupp, radiegräns, skada på bot, nedkylning och läkning.

### v459 · 2026-12-12 · Muse · Skapa hjälte: Detaljer-raden bort

**Kategorier:** UI, Mobil

**Ändringar:**
- Detaljer-raden (Krigsmålning/Ögon/Kropp/Horn/Svans/Ärr) borttagen helt från Skapa hjälte-sidan enligt Robin. Nya hjältar får defaultvärden för de fälten (nollställs när formuläret öppnas); befintliga hjältars sparade utseende påverkas inte.
- Kvar: Namn, Klass, Hår (stil+färg samma rad), Skägg bara man, piedestal med runring, Skapa-knapp. Sidan ryms fortfarande utan scroll.

**Att veta:** Testat headless Chromium 390×844: ingen Detaljer-rad, ingen scroll, skapa hjälte fungerar, inga sidfel. Skärmbild skapa-utan-detaljer.png i ~/workspace/morkervalv-detaljer/shots/.

**Filer:** index.html, test.html, js/11-start.js (picker/showMk), js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md
### v458 · 2026-12-12 · Muse · Skapa hjälte kompakt: en skärm, få rader

**Kategorier:** UI, Mobil

**Ändringar:**
- Skapa hjälte-sidan ryms nu på en skärm stående mobil utan scroll åt något håll (overflow hidden); liggande är kompakt tvåkolumn utan scroll.
- Färre rader enligt Robin: Namn (med 🎲 slumpnamn), Klass (ikon/färg/beskrivning i utfällbar ruta), Hår med frisyr och hårfärg (färgprickar) på samma rad, Skägg-rad bara om man, och Krigsmålning/Ögon/Kropp/Horn/Svans/Ärr ihopslagna till en utfällbar Detaljer-rad. Kön som Man/Kvinna-knappar vid figuren. Ras-raden borttagen (bara Baskaraktär synlig; intern default kvar, sparade val orörda).
- Samma sagostil som loginsidan: studsig guld-titel, figuren större på piedestal med glödande runring, Tillbaka diskret uppe vänster, stor guldknapp "Skapa hjälte" synlig längst ner. Dra för att vrida kvar.
- Skapande oförändrat: samma hero-data, namn-unikhet, start i Lindbyn + intro.

**Att veta:** Testat headless Chromium 390×844 + 844×390: scrollHeight=clientHeight i båda lägena, skägg försvinner för kvinna, klass-rutan visar 5 klasser, dice ger namn, skapad hjälte hamnar i Lindbyn, inga sidfel. Skärmbilder skapa-hjalte.png + skapa-hjalte-land.png i ~/workspace/morkervalv-skapahjalte/shots/.

**Filer:** index.html, test.html, js/11-start.js (picker), js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md
### v457 · 2026-12-12 · Muse · Login: tre karaktärsfält + radera-dialog

**Kategorier:** UI, Mobil

**Ändringar:**
- Alltid minst 3 karaktärsfält under Dina hjältar. Tomma fält visar "Tom plats" med "Skapa karaktär"-knapp som öppnar skapa-hjälte-flödet. Fler än 3 hjältar visas alla som förut.
- "+ Ny hjälte" uppe i högra hörnet borttagen (ersätts av tomma skapa-fält). Logga ut kvar uppe till vänster.
- Radera hjälte (✕) visar nu bekräftelseruta "Är du säker?" med Ja/Nej i stället för Säkert?-tvåsteget.
- "Så spelar du" utan grå bakgrundsremsa och extra höjd — bara liten diskret textlänk längst ner.
- Portalen något lägre så tre fält ryms på stående mobil utan scroll.

**Att veta:** Byggd ovanpå ChatGPT:s v456, inga krockar. Testat headless Chromium 390×844 med 0/2/4 fejkade hjältar: 3 fält syns, tomt fält öppnar skapa-flödet, ingen +Ny hjälte, Så spelar du transparent, radera-dialog Nej behåller och Ja tar bort, inga sidfel. Skärmbilder login-3falt.png + login-radera.png.

**Filer:** index.html, test.html, js/11-start.js (renderRoster), js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md

### v456 · 2026-12-12 · ChatGPT · Sikten för alla nio klasser

110 av 135 platser visar sikte eller förhandsvisning, 25 går direkt. Målmarkering och kast delar fiendeval, även genom kastkedjan. Markering för Hån, läkningar, kedjor, landning och självcentrerade områden. Meteor, Eldsregn och Orkan kan placeras inom 420 med samma skada och radie som förut. Snabbtryck utan riktning lägger dessa vid fötterna. Läkande ljus och Välsignelse behåller automatiskt målval.

Kontrollerat samtliga platser i test.html med Chromium. Simulerad touch, avbrott, handkontroll, mus och tangentbord samt provkast mot testfiender och gruppmedlemmar. Helig sköld 120 s. Syntaxkontroll på ändrade JS-filer.

Versionskrock med Muse löst genom att behålla v455 och lägga siktena i v456.

### v455 · 2026-12-12 · Muse · Uppdateringar-flik: veckans patch + mäktigare login

**Kategorier:** UI, Innehåll

**Ändringar:**
- Ny flik "Uppdateringar" i menyn (☰ → Nyheter): senaste veckans versioner summerade som EN patch (v143–v455, 6–12 december) med kategorier (✨ Nytt, 🏰 Värld & zoner, ⚔️ Strid & balans, 👥 Klaner & socialt, 🎨 Grafik & UI, 📱 Mobil & kontroll, 🐛 Buggfixar) och spelarvänliga punkter, plus utfällbar lista version för version. Kuraterad data i UPD_PATCHES i js/11-start.js — lägg nytt objekt överst varje vecka.
- NYTT-badge på menyknappen och i menyn tills spelaren öppnat fliken (localStorage mv_upd_seen).
- Login: undertexten omskriven mäktigare ("Bli en hjälte i Kronstad. Raida med din klan, erövra slagfältet och skriv din legend — tillsammans.") i samma runskrift-stil; "Så spelar du" längre ner vid botten; "Logga in som <hjälte>" halvtransparent guld med glöd så portalen syns igenom.
- Testat headless Chromium: badge visas före, fliken öppnas från menyn, badge försvinner efter, ✕ stänger, inga sidfel. Skärmbilder update-flik.png/update-flik2.png/login-transparent.png. Obs: ChatGPT har claim på js/11-start.js (sikten-granskning) — detta är ett isolerat block i slutet av filen + BUILD-bump, inga krockar i kod.

**Att veta:** Bara index.html/test.html (login-CSS/text), js/11-start.js (patch-block i slutet), js/10-v11.js (BUILD) och versionsbump. Auth/save orörda.

### v454 · 2026-12-12 · Muse · Undertexten som glödande runskrift

**Kategorier:** UI

**Ändringar:**
- Loginsidans undertext ("Börja i Lindbyn...") stylas som runskrift: Cinzel i versaler med spärrade bokstäver, halvtransparent guld och mjukt pulserande glow, med ᛭-runor i början/slutet (Robins önskemål 14:29). Textinnehållet oförändrat, ingen ny fontladdning (Cinzel laddades redan).
- Testat headless Chromium 390×844: runstilen verifierad i computed style + skärmbild login-runskrift.png, inga sidfel.

**Att veta:** Inget.

**Filer:** index.html, test.html, js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md.

### v453 · 2026-12-12 · Muse · Logga in-knapp + Så spelar du-modal

**Kategorier:** UI

**Ändringar:**
- Huvudknappen framför portalen heter nu "Logga in som <senast spelade hjälten>" i stället för "Spela som ..." (Robins önskemål 14:23).
- "Så spelar du" är en liten diskret länk; tryck öppnar en modalruta med kontrollhjälpen som kryssas ner med ✕ uppe till höger, tryck utanför eller Esc. Ersätter den utfällbara texten.
- Testat headless Chromium 390×844 med fejkad roster: knapptexten "Logga in som Merling", liten länk, modalen öppnas och stängs med ✕ och tryck utanför, inga sidfel. Skärmbilder login-logga-in.png + login-saspelardu.png.

**Att veta:** Bara index.html/test.html (CSS + modal), js/11-start.js (knapptext + modal-logik) och versionsbump. Auth/save orörda.

### v452 · 2026-12-12 · Muse · Spela-knappen framför portalen

**Kategorier:** UI

**Ändringar:**
- Huvudknappen "Spela som <senast spelade>" flyttad från under titeln till framför portalen på loginsidan (overlay vid valvets tröskel, guld med glöd/skugga) — som en inbjudan att kliva in genom portalen. Play-ikonen (▶) borttagen ur knapptexten (Robins önskemål 14:12).
- Knappen ligger i .gateW, döljs i skapa-hjälte-läget, skymmer inte titeln MÖRKERVALV. Hörknapparna (+ Ny hjälte höger, Logga ut vänster) och "Skapa ny hjälte" centralt utan hjälte är kvar som förut.
- Testat headless Chromium stående 390×844 + liggande 844×390 med fejkad roster (Merling/Prälle): knappen framför portalen i båda lägena, ingen ▶ i texten, klick startar spelet, inga sidfel. Skärmbilder login-portal-knapp.png/-land.png.

**Att veta:** Bara index.html/test.html (CSS + knappens plats), js/11-start.js (knapptext) och versionsbump. Auth/save orörda.

### v451 · 2026-12-12 · ChatGPT · Sikten för projektiler och förmågor

Parallella linjer, puls, pilspets, hinder och första beräknade träff för enkelskott. Eldklot visar explosionsradien. Salvor visar spridning, Storma får slutmarkör, Meteor visar befintlig yta runt spelaren. Basattackens automatiska målval är kvar. Testat i test.html med simulerad touch och handkontroll, hinder, målval och projektilriktning.

### v450 · 2026-12-12 · Muse · Interaktionsknapp döljs över paneler, login utan stående-tvång

**Kategorier:** UI, Buggfix

**Ändringar:**
- Interaktionsknappen (#bInteract, "Laga mat hos kocken" m.fl.) låg över panelen när man pratade med handlare/kocken (z-index 60 mot panelens 35). Nu z-index 34 och den döljs helt medan panel/dialog är öppen (pnlK, questdialog, nyhetsruta, askBox); tryck och kontrollens pil upp ignoreras då också. Knappen kommer tillbaka direkt när panelen stängs och man står kvar vid stationen/fiskeplatsen.
- Lindbyns quest-tracker och !/?-markörer döljs likadant över öppna paneler/dialoger (z-index 40/39 → 34 + villkor i lqUi).
- Login: stående-tvånget från v448 borttaget (Robins beslut 13:52) — loginsidan fungerar i både stående och liggande, med kompakt tvåkolumnslayout i liggande så inget skärs av. Med hjälte flyttar "+ Ny hjälte" till övre högra hörnet och "Logga ut" till övre vänstra; utan hjälte är "Skapa ny hjälte" fortfarande huvudknapp centralt. Spela-knappen tydligast som förut.
- Testat headless Chromium: återskapat före fix (knappen överst över Kocken-panelen, tracker synlig), efter fix döljs båda över panelen och knappen/trackern är tillbaka efter stängning; login stående 390×844 och liggande 844×390 med hörnknappar på skärmbild. Inga sidfel.

**Att veta:** Bara presentation/overlay — auth, saves, quest och balans orörda.

### v449 · 2026-12-12 · Muse · Klan i stället för guild, unika namn, lägre namnskylt

**Kategorier:** UI, Nätverk

**Ändringar:**
- Namnskylten ovanför karaktären sänkt närmare huvudet (namn −127→−105, klan −112→−90, hp-bar −107→−85; gäller egen karaktär, andra spelare och arenabotar). Utan klan kollapsar klanraden: namnet sitter intill hp-baren (−92) i stället för tom rad.
- All synlig text "guild/gille" bytt till "Klan" (paneler, chattkanal, klanhall, klankrig, klanbank, logintext "klaner", nyheter, prestationer). Intern kod/data (hero.guild, samlingen guilds) oförändrad så saves inte riskeras.
- Unika klannamn (skiftlägesokänsligt): skapande nekas om namnet är upptaget (register `klannamn/<namn>` + skanning av guilds-samlingen). Befintliga dubbletter: ledaren för den yngre klanen (äldsta medlemsdatum avgör; äldsta klanen behåller namnet) får tvingande dialog vid inloggning — byt namn (valideras mot unika namn) eller klanen upplöses; stängning av dialogen utan namnbyte upplöser också klanen, med varningstext.
- Unika spelarnamn: hjälteskapande nekas om namnet är upptaget (register `namn/<namn>` + top-samlingen). Befintlig dubblett vid inloggning: egen hjälte byter automatiskt till Namn-<slumpnummer>, sparas och meddelas spelaren. Bara egen hjälte/egen klan ändras, aldrig andras data.
- Testat headless Chromium med mock-Firebase: upptaget spelarnamn nekas vid skapande, ledigt namn skapas, upptaget klannamn nekas utan guldavdrag, klan skapas + registreras, dubbelklan-ledare får tvingande dialog och namnbyte sparas, dubbelspelare får suffix (Robin-XXXX), Socialt-panelen säger Klan, namnskylt med/utan klan på skärmbild. Inga sidfel (bara resurs-404/font som förut).

**Att veta:** Klienttvingat — serverregler saknas ännu (steg 3 vilar), så en modifierad klient kan kringgå det. Skanningarna läser max 400 dokument i guilds/top; registerdokumenten gör kontrollerna exakta för allt som skapats/registrerats från v449 och framåt, och varje inloggning registrerar eget namn/klannamn. Äldsta klanen avgörs av äldsta medlemsdatum eftersom guild-dokument saknar skapandedatum. Spelare som aldrig skrivit till top-samlingen och inte registrerat namnet syns inte i dubblettkontrollen förrän de loggar in med v449.

**Filer:** index.html, test.html, version.json, js/2-regler.js, js/3-strid.js, js/5-grafik.js, js/7-v6.js, js/9-v10.js, js/10-v11.js, js/11-start.js, LOGG.md, BREVLADA.md

### v448 · 2026-12-12 · Muse · Login i stående läge + ny titel

**Kategorier:** UI, Grafik 2D

**Ändringar:**
- Loginsidan/hjältvalet hålls i stående läge på mobil (Robins önskemål): i liggande läge visas en "Vrid mobilen"-skärm med telefon-symbol (demonögon i skärmen, guld-pilar) i stället för den spruckna tvåkolumnslayouten. Ren layout/prompt (iOS saknar orientation lock); spelet spelas liggande som förut och prompten ligger inne i #start så den aldrig fastnar i spelet. PC/dator påverkas inte (pointer:coarse + låg höjd).
- Ny titel MÖRKERVALV: barnsligt glad men demonisk/sagolik/heroisk — rundade Fredoka-bokstäver i varmt guld med kontur och glöd, lätt studs och rotation per bokstav, små horn på M, glödande röda ögon på Ö-prickarna, demonsvans på sista V, stjärngnistor runt.
- Layouten lätt varmare/lekfullare: plommonbakgrund, pillformade knappar, rundare hjältekort, mindre portal så mer ryms.
- Allt från v446 kvar: Spela tydligast, hjältekort, levande portal, Så spelar du, version. Auth/save orörda.
- Testat headless Chromium: stående 390x844 (titel på en rad, Spela överst), liggande 844x390 med touch (vrid-skärm täcker, inget avskuret), tillbaka till stående, Spela startar spelet och liggande i spelet visar ingen prompt. Inga sidfel.

**Att veta:** Andra hjältekortet ligger i scroll-ytan på stående mobil som förut. Fredoka laddas från Google Fonts som Cinzel/Alegreya.

**Filer:** index.html, test.html, js/10-v11.js (bara BUILD), version.json, LOGG.md, BREVLADA.md

### v447 · 2026-12-12 · ChatGPT · Helig sköld varannan minut

Fast 120 s från kastet per hjälte, även vid knappbyte och sparning. Snabbhet för Helig sköld tas bort och poängen frigörs. Testat i test.html med simulerad tid och node --check. Bevarar inloggningsändringarna i v446.

### v446 · 2026-12-12 · Muse · Loginsidan finslipad

**Kategorier:** UI, Grafik 2D, Ljud

**Ändringar:**
- Har man redan hjälte är inloggning tydligast: stor guldknapp "▶ Spela som <senast spelade>" överst, "Skapa ny hjälte" diskret sekundärknapp under korten. Utan hjälte är "Skapa ny hjälte" huvudknappen som förut (Robins önskemål).
- Ny text: "Börja i Lindbyn, väx till hjälte i Kronstad" (gamla Kronstad-texten inaktuell).
- Hjältekort: klassikon i klassfärg, nivå-badge, zon där hjälten är; Radera är nu diskret ✕ (texten svämmade över knappen) med samma "Säkert?"-bekräftelse.
- Levande portal: fladdrande facklor, glödande runor, drivande dimma, blinkande ögon, stigande partiklar. Titel med guldgradient/glöd + guldlinje med diamant. Bakgrund: stjärnor, måne, bergs-/hussilhuetter, dimma.
- Kontrolltexten bakom utfällbar "Så spelar du"; versionsnummer diskret längst ner. Mjuk ambient efter första tryck om musikinställningen tillåter (stängs av vid spelstart).
- Bara presentation/knappordning, auth/save orörda. Byggd mot v444, rebaserad ovanpå v445 (ChatGPT:s Helig sköld-balans orörd).

**Att veta:** Probe-verifierat headless 390x844 med och utan hjälte: Spela tydligast, Radera ryms, Spela startar spelet, Skapa ny hjälte öppnar formuläret, inga sidfel.

**Filer:** index.html, test.html, js/11-start.js, js/10-v11.js (BUILD), version.json, LOGG.md, BREVLADA.md

### v445 · 2026-12-12 · ChatGPT · Balans för Helig sköld

Helig sköld varar i 6 s, har 18 s grundnedkylning och tar upp 18 % av kastarens maxliv, högst 24 % med läkningsbonus. Starkare skydd av annan typ behåller sin egen sluttid. Testat i test.html med Snabbhet (17,1 s), återkast, sköldbrott och simulerad PvP. Gudomlig sköld oförändrad.

### v444 · 2026-12-12 · Muse · Lindbyn polish: levande by

**Kategorier:** Lindbyn, Grafik, Byliv

**Ändringar:**
- Hängande skyltar på alla 8 hus (Bageri, Smedja, Värdshus Linden, Örtstuga, Jägarstuga, Majas hus, Borgmästare, Övergivet) som svajar i vinden, marknadsstånd med frukt/bröd och lykta vid brunnen, tvättlina vid bageriet, vimpelgirlander över vägarna, vedstaplar, tunnor, kärra med hö, odlingsbäddar.
- Djur: 5 höns som pickar runt byn, orange katt som strövar mellan brunnen och värdshuset, fjärilar över blommorna.
- Byborna möts och småpratar: var ~21:a sekund går två bybor till varandra och utbyter vardagsrepliker i pratbubblor, sen går de hem. Pausar under dialogscener/questfönster.
- Rikare interiörer: extra möbler och smådetaljer per hus (brödlimpor, böcker/karta, glödande ässja, flaskor, båge, leksaker/nalle, spindelväv) + varma fönsterljusfläckar på golven.
- Fågelkvitter i Lindbyn (respekterar ljudinställningen).
- Inga quest-/spawn-/portal-/balansändringar. Polishen byggdes mot v439 och rebaserades ovanpå v443 (ChatGPT:s stridseffekter v440-v443 orörda).

**Att veta:** Probe-verifierat headless: Lindbyn laddar, polish syns, questdialog/dörrar fungerar, combatFx intakt, inga sidfel.

**Filer:** js/11-start.js, js/10-v11.js, index.html, test.html, version.json

### v443 · 2026-12-12 · ChatGPT · Helig sköld och skadevisning

Buff, bubbla och återstående skydd använder samma värde och sluttid. Immune vid helt skyddad träff, faktisk HP-förlust vid genomslag. PvP-svar via fx vid sköld. Testat i test.html med paladin, simulerad PvP och node --check.

### v442 · 2026-12-12 · ChatGPT · Mörkgrönt gift

Giftets kontur, bubblor, symbol och besvärjelser har mörkgrön färg (#00843D). Läkning oförändrad. Testat i test.html på mörk och ljus bakgrund och med node --check.

### v441 · 2026-12-12 · ChatGPT · Stridseffekter och dynamiska sköldar

Ny js/combat-effects.js för statusar, läkning, rörelse, träffar, avbrott, raseri och låg hälsa. Absorptionssköldar spricker i steg, immunitet är hel. Rötter, Garrott, Förbannelse och Åskvåg särskiljs grafiskt utan ändrade stridsvärden. Hjältar använder look och lägermonster befintlig mhp-synk. Testat i test.html med Chromium, simulerad medspelare, paladin i Kronstad och node --check. Inte testat mellan två riktiga konton.

### v440 · 2026-12-12 · ChatGPT · Stridseffekter från v413

Återställt stenstaty, gyllene bubbla, gift, blödning och iseffekter ovanpå v439. Tystnad ger en pulserande lila kontur. Kontrollerat med node --check och visuell rendering i test.html med paladin och skelett.

### 2026-12-12 · ChatGPT · Återupptar stridsstatusarna från v413

Liveversion v439 saknar effekterna. Återställer ovanpå aktuell kod.

### v439 · 2026-12-12 · Muse · Lindbyn steg 3: introfilm + dialogscener + questfönster-fix

**Kategorier:** Lindbyn, Nybörjare, Buggfix

**Ändringar:**
- Introfilm för nya hjältar (ca 25 s, skippbar med tryck/knapp): soluppgång över Lindbyn, kamera sveper in över hus/brunn/lindträd, rök ur skorstenar, fåglar, berättarrader och Asta välkomnar. Visas en gång per hjälte (hero.lintro, fixHero bevarar); befintliga hjältar får den aldrig.
- Dialogscener med porträtt och flerstegsrepliker vid Ebbes berättelse (quest 11), den skadade främlingen (16), före Vargarnas natt (19) och avskedet till Kronstad (21).
- Buggfix: okZ() känner inte lindbyn, så nya hjältars loc skrevs över till Kronstad vid begin/save och de hamnade i Kronstad i stället för Lindbyn. Nu fångas färsk hjälte före begin, reser till Lindbyn, locNow bevarar lindbyn/lindhus och fixHero accepterar dem.
- Buggfix (Robin): questfönstret gick inte att stänga. Nu stor ✕-knapp, tryck utanför, Esc på PC och ○ på kontrollen stänger alltid, och fönstret öppnas inte igen direkt av npcSay (1,8 s spärr). Questet ligger kvar i trackern.

**Att veta:** Probe-verifierat: ny hjälte får intro i Lindbyn och kan skippa, befintlig hjälte får ingen, alla fyra dialogscener triggar, questfönstret stängs med ✕/Esc/utanför/○, inga sidfel.

**Filer:** js/11-start.js, js/2-regler.js, js/10-v11.js, index.html, test.html, version.json
### v438 · 2026-12-11 · Muse · Lindbyn steg 2: questkedja 1-20

**Kategorier:** Quest, Lindbyn, Nybörjare

**Ändringar:**
- Linjär questkedja med 21 quest i Lindbyn: Välkommen till Lindbyn, Plupp är borta, Vargar vid staketet, Astas mjöl, Torvald behöver malm, Ylvas örter, Råttor i stugan, Björns fällor, Något rör sig i skogen, Den övergivna stugan, Ebbes berättelse, Den försvunna leveransen, Vargflocken växer, Ylvas brygd, Torvald smider, Den skadade främlingen, Björns jakt, Förbered byn, Vargarnas natt, Vargkungen Gråtand, Till Kronstad.
- Dialogruta med storytelling på svenska (folket känner varandra), !/?-markörer över NPC:er, quest-tracker i HUD:en.
- Måltyper: prata, hitta besökspunkter i skogen, döda vargar/skelett, samla malm/örter/gäddor, fäll sällsynt best. Progress sparas i hero.lq (fixHero bevarar).
- XP-balans: questbelöningar + monster tar spelaren 1→20 vid kedjans slut (probe: nivå 20 exakt). Guld, drycker, vapen vid Ebbe/Torvald, Lindbyns väktarmantel (Epic) + 5 drycker i finalen.
- Befintliga hjältar kan göra kedjan eller strunta i den; inget fastnar.

**Att veta:** Finalen är förenklad: Vargarnas natt = döda 8 vargar, sen Gråtand som sällsynt best (ingen vågmekanik). Björns jakt accepterar vilken sällsynt best som helst (Morra/Gråtand). Introfilm = steg 3.

**Filer:** js/11-start.js, js/2-regler.js, js/10-v11.js, index.html, test.html, version.json

### v437 · 2026-12-11 · Muse · Lindbyn på världskartan

**Kategorier:** Karta, Lindbyn

- Robin (21:05): Lindbyn på världskartan. Markör sydväst om Kronstad med husikon, grön glänta, stig till Kronstad, namn + "Nivå 1–20", waypoint-prick när upplåst och "Du"-markör när man är i byn. Klick på markören reser dit med samma regler som andra zoner: upplåst waypoint krävs (nya hjältar har den), resekostnad 10 guld per zonsteg via Kronstad (TPANCH). Minimapen i zonen fungerar redan.
- **Test:** probe — kartan öppnad, markören syns, klick reste Kronstad→Lindbyn för 10 guld, inga sidfel. Skärmbild lindbyn-varldskarta.png.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v436 · 2026-12-11 · ChatGPT · Solstrimmor och uppehåll i Kronstad

**Kategorier:** Grafik 2D

- Mjuka solstrimmor över Kronstad dagtid. Staden har uppehåll även under julperioden, och stadens snömarkeringar på mark och hustak tas bort.
- **Test:** Chromium 844×390. Solstrimmor dagtid, natt utan solstrimmor, uppehåll i Kronstad och snö i Rimdalen verifierade.

**Filer:** `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### 2026-12-11 · ChatGPT · Påbörjar solstrimmor i Kronstad

Justerar stadens väder.

### v435 · 2026-12-11 · Muse · Lindbyn: husstorlekar + 3x bredare vägar

**Kategorier:** Lindbyn, Grafik

- Robin (20:57): husen i olika storlekar och färger; vägarna 3x så breda för framtida häst-och-vagn-transport.
- Hus: Värdshuset Linden störst (11x7, 3 fönsterrader), Borgmästarens hus stort (10x7), Astas bageri medel (8x6), Smedjan bred/låg (10x5), Ylvas/Björns stugor små (6x5), Majas hus litet (6x4), övergivna stugan liten och sned (6x4). Starkare egna färger per hus. Dörrar/interiörer/NPC:er oförändrade; stationer följde nya dörrar.
- Vägar: huvudkors 40→120 px, ring runt brunnen 42→126 px, dörrstigar 26→78 px; decor hålls borta från vägbanan.
- **Test:** headless Chromium — zon/NPC:er (9)/dörrar (8)/dialog/interiör/utgång/portal verifierade, inga sidfel. Skärmbilder lindbyn-by3.png + lindbyn-hus3.png.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v434 · 2026-12-11 · ChatGPT · Varmare dagsljus och fler färger i Kronstad

**Kategorier:** Grafik 2D

- Kronstad har fått ljusare gatsten, varmare fasader, klarare kanaler och mer färg i träd och blomlådor. Dagtid får staden ett varmt ljus. Nattetid finns ett svalare, mörkare ljus och facklorna syns mer.
- **Test:** Chromium i 844×390. Jämförde torget före och efter, kontrollerade marknaden, kanalen och nattläget samt att inga sidfel uppstod.

**Filer:** `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v433 · 2026-12-11 · Muse · Lindbyn: sagohus + golden hour

**Kategorier:** Grafik, Lindbyn

- Robin (20:49): gulligare hus, ingen dimma inomhus, högre kvalitet, soluppgång/golden hour.
- Husen ritas nu som sagohus: pastellfasader med korsvirke, tegeltak med överhäng och fjäll, gavel med runt vindsfönster, skorstenar med rök, varmt lysande fönster med blomlådor, valv-dörrar med lykta och trappsten, buskar/blommor och vita staket. Övergivna stugan har murgröna och mörka fönster.
- Ingen dimma inomhus (alla interiörer, fog=0 inne) + varmt ljus i Lindbyns hus.
- Golden hour utomhus i Lindbyn: gyllene gradient från öster, solglöd, solstrålar, pollen i ljuset, fåglar, långa morgonskuggor från husen, varmare gräs.
- Finare grusvägar (ljusa stigar med kanter och stenar, ring runt brunnen, stigar till varje dörr), detaljerad brunn med tak/hink/lyktor och stort lindträd med gyllene lövverk.
- **Test:** headless Chromium, skärmbilder av byn + interiör, inga sidfel.

**Filer:** `js/11-start.js`, `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v432 · 2026-12-11 · Muse · Lindbyn steg 1: ny startzon

**Kategorier:** Ny zon, Storytelling

- Robin (20:42): ny startzon för nya spelare — mysig skogsby nivå 1-20 där alla känner alla. Steg 1: zonen `lindbyn` (grön palett, skogsvägar, damm med fiske, buskar/blommor, brunn+lindträd i centrum), 8 hus man kan gå in i (bageri, borgmästarens hus, smedja, värdshus, örtstuga, jägarstuga, Majas hus, övergiven stuga) med möbler och boende, 8 NPC:er med storytelling-dialoger (Mormor Asta, Borgmästare Lind, Jägaren Björn, Lilla Maja, Smeden Torvald, Örtkvinnan Ylva, Gamle Ebbe, Värdshusvärden Holger) + hunden Plupp i skogsbrynet. Stationer: smith/vendor/alch/kock. Monster i skogen (vargar m.m.) nivå 1-20 efter avstånd, 2 rares. Portal till Kronstad + portal i Kronstad till Lindbyn. Nya hjältar börjar i Lindbyn; befintliga påverkas inte. Allt som wrapper i `js/11-start.js`.
- **Att veta:** questkedjan 1-20 och introfilm/dialogscener är steg 2-3, inte byggt än.
- **Test:** headless Chromium — zon/NPC:er/dörrar/dialog/interiör/utgång/portal verifierade, skärmbilder tagna, inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v431 · 2026-12-11 · Muse · Attack förblir attack

**Kategorier:** Kontroller, Buggfix

- Robin (20:29, foto): FISKA låg kvar på primary attack. updAtkBtn körs varje bildruta och satte tillbaka den. Nu döljs ACT för updAtkBtn så attackknappen aldrig blir interaktion; egen knapp ovanför (v430) sköter interaktionen.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v430 · 2026-12-11 · Muse · Egen interaktionsknapp ovanför attack

**Kategorier:** Kontroller, Mobil, PC

- Robin (20:21, valde alternativ 1): interaktion (fiske/blomma/vein/spelare m.m.) ersätter inte längre primary attack. Egen rund knapp ovanför attackknappen med ikon+text, syns bara när något finns att interagera med. PC: Mellanslag (fanns). Kontroll: pil upp. Fiskets "Håll in" fungerar via knappen/pil upp också.
- **Test:** probe — knapp syns med ikon vid ACT, attack förblir attack, klick kör doAct.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v429 · 2026-12-11 · Muse · Skriver-indikator bara vid viskning till dig

**Kategorier:** Chatt, Mobil

- Robin (18:12): indikatorn syntes oavsett om kompisen viskade eller skrev i allmän — ska bara synas när han viskar till mig. Presence skickar nu typingTo (mottagaren) när man skriver i viskningskanalen, och indikatorn visas bara om den är riktad till dig. Skriver-status skickas nu också från stående chatt.
- **Test:** probe — indikator visas vid typingTo=du, döljs vid allmän/annan mottagare.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v428 · 2026-12-11 · Muse · Skriver-indikatorn efter sista meddelandet

**Kategorier:** Chatt, Mobil

- Robin (18:08): indikatorn ska ligga där meddelandena är, efter sista raden ("där det står HEJ"). Nu sista raden i meddelandelistan och följer med när nya meddelanden kommer.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v427 · 2026-12-11 · Muse · Skriver-indikatorn på nedersta raden

**Kategorier:** Chatt, Mobil

- Robin (18:06, foto): indikatorn hamnade överst — flytta till nedersta raden, precis ovanför skrivfältet. Flex-order: meddelanden, indikator, skrivfält.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v426 · 2026-12-11 · Muse · Skriver-indikator i stående chatt

**Kategorier:** Chatt, Mobil

- Robin (18:04): i stående chatt ska man se namnet på den man pratar med och rörliga punkter när han skriver. Ny rad under chatten: "<namn> skriver..." med animerade punkter, viskas partnern prioriteras. Bygger på befintlig typing-status i presence.
- **Test:** probe i stående läge — indikatorn visas med namn när peer skriver, döljs annars.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v425 · 2026-12-11 · Muse · Hjälmen i avskedet ritas på riktigt

**Kategorier:** Buggfix, Animationer

- Robin (17:59, foto av chatten): `Fel: drawHeroHelmet is not defined`. Rotorsaken till allt: avskedsanimationens hjälm-drop anropade en funktion som aldrig definierats — varje gång kompisen bar hjälm kastades felet mitt i ritningen med obalanserad canvas-skala, vilket zoomade sönder bilden (v422/v423 skyddade följderna). Nu definierad och hjälmen ritas.
- **Test:** probe — avsked med hjälm genom hela animationen utan fel.

**Filer:** `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v424 · 2026-12-11 · Muse · Fel skrivs i chatten

**Kategorier:** Buggfix, Diagnostik

- Robin (17:54): 1 av 5 avskedsförsök gav felmeddelande, svårt att hinna läsa. Nu skrivs felet också som System-rad i chatten så det går att läsa i efterhand och skärmdumpa.

**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v423 · 2026-12-11 · Muse · Sista avskedsdetaljen

**Kategorier:** Buggfix, Animationer

- Robin (17:51): felmeddelande på skärmen men spelbart, med tendenser kvar. Orsak: felskyddet per figur återställde skalan till ZOOM i stället för DPR×ZOOM — efter ett fel ritades resten av bildrutan i fel skala (tendenserna). Nu rätt skala. Ett avsked som felar tas dessutom bort direkt i stället för att fela varje bildruta, och felmeddelandet visar kort feltext så det går att rapportera exakt.

**Filer:** `js/5-grafik.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v422 · 2026-12-11 · Muse · Bilden zoomar inte sönder vid avsked

**Kategorier:** Buggfix, Animationer, Grafik

- Robin (17:46, video): efter att kompisen försvinner växer ljusfläckarna som eld som sprider sig tills hela bilden är vit/orange. Det är canvas-transformen som ackumuleras bildruta för bildruta (obalanserad save/scale i avskedsvägen) — allt ritas större och större. Nu nollställs canvasläget (transform/alpha/skugga) i början av varje draw(), så ingen animation kan zooma sönder bilden. Avskedets look strippas också på bag/map/menu/typing/away/ins.
- **Test:** probe — medvetet obalanserad scale före draw() återställs; avskedsflödet med 11 varianter utan fel.

**Filer:** `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v421 · 2026-12-11 · Muse · Peer-hanteringen kan inte krascha spelet

**Kategorier:** Buggfix, Multiplayer

- Robin (17:41): står man bredvid någon som kryssar ner hela spelet kraschar det för den som är kvar. onPeers körs utanför bildrute-loopen — ett fel där kunde döda presence-lyssnaren permanent. Nu felskyddad. Exit-flödet och tom peerlista testade i probe utan fel (v419/v420).
- **Att veta:** om det ändå kraschar på v421: är det frysning, vit/svart skärm eller omladdning? iPhone eller PC? Samma grupp?

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v420 · 2026-12-11 · Muse · Avskedsanimationen genomgången igen

**Kategorier:** Buggfix, Animationer, Prestanda

- Robin (17:38): se över avskedsanimationen igen. Genomgång med probe: hela exit-flödet (onPeers → borttagning → avsked) med 11 look-varianter (hjälm/set/vingar, mount/pet, telefon, karta, väska, away, simning/frysning, form/dans, fiske, rullning, block) — alla tas bort korrekt, avskedet ritas på 4–10 ms per bildruta, inga fel. Extra lättnad: glöd/pet/companion strippas i avskedet och max 4 samtidiga avsked ritas.
- **Att veta:** om det fortfarande fryser på iPhone efter omladdning till v420 behöver jag veta zon + vad kompisen gjorde (klass/gear) — då är det en specifik look som är tung.

**Filer:** `js/5-grafik.js`, `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v419 · 2026-12-11 · Muse · Avskedsanimationen fastnar inte längre

**Kategorier:** Buggfix, Multiplayer, Animationer

- Robin (17:32): animationen när kompisen stänger av spelet framför en fryser hela spelet. Rotorsak: vid ordnat avslut skickas presence med exit/z:null, men mottagaren markerade ändå peer som sedd — spelaren togs aldrig bort och avskedet kunde fastna/upprepas. Nu tas exit-peer bort direkt med en avskedsanimation, och avsked rensas hårt efter 3 s oavsett.
- **Test:** probe — avskedsanimation med fem olika looks, värsta bildruta ~11 ms efter uppvärmning, inga sidfel.

**Filer:** `js/3-strid.js`, `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v418 · 2026-12-11 · Muse · Viskningsnotis: namn som förut

**Kategorier:** Chatt

- Robin (17:31): namnet var rätt innan — rulla tillbaka namnändringen från v417 men behåll att notisen bara kommer urtabbad. Notisen använder åter avsändarnamnet från meddelandet.
- **Test:** probe — synlig flik ingen notis, dold flik notis med avsändarnamn. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v417 · 2026-12-11 · Muse · Viskningsnotis bara urtabbad, med spelarnamn

**Kategorier:** Chatt, Buggfix

- Robin (17:17): ingen notis när man är i spelet, bara urtabbad — nu krävs att fliken faktiskt är dold. Egna skickade viskningar notifierar inte längre, dubbelnotisen från gamla systemet borttagen, och notisen visar spelarens namn (whisperName) i stället för klassnamn.
- **Test:** probe — synlig flik ger ingen notis, dold flik ger notis med rätt namn. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v416 · 2026-12-11 · Muse · Frånkopplad spelare fryser inte spelet för andra

**Kategorier:** Buggfix, Multiplayer

- Robin (17:13): en disconnected person fryser hela spelet för andra spelare. Tre skydd: (1) presence skickas som hjärtslag var 5:e sekund även när man står stilla, (2) peer som inte hörts av på 20 s tas bort med avskedsanimation i stället för att stå kvar som spöke, (3) varje figur/effekt ritas med felskydd — en trasig animation kan inte längre döda bildrutan eller förvränga canvasen för resten.
- **Test:** probe med spökpeer + avskedsanimation, ~44 fps, inga sidfel. Robin: säg till om det fortfarande fryser och var/vad spelaren gjorde.

**Filer:** `js/11-start.js`, `js/3-strid.js`, `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v415 · 2026-12-11 · Muse · Snabbkommando för viskning

**Kategorier:** Chatt

- Robin (17:08): snabbkommando för att viska. `/viska Namn meddelande` (även `/w Namn`), namnet matchas mot onlinespelare (början räcker). `/r meddelande` svarar den du senast viskade med.
- **Test:** probe med fejkspelare — /viska sätter mottagare och kanal, /r svarar. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v414 · 2026-12-11 · Muse · Viskningsaviseringar på mobilen

**Kategorier:** Chatt, Mobil

- Robin (17:02): ta bort /dansa /vinka ur textfältet (nu bara "Skriv…") och notis på mobilen när någon viskar. Ny service worker (sw.js) visar "💬 X viskar till dig" med vibration när spelet ligger i bakgrunden; tryck på notisen öppnar spelet. Klocka 🔔 i chattfönstret slår på aviseringar (samma inställning som Inställningar → Aviseringar).
- **Att veta:** notiser kräver tillstånd per enhet. På iPhone fungerar de bara om spelet lagts till på hemskärmen (Safari-flik räcker inte) och spelet är öppet i bakgrunden — helt stängt spel kräver push-server (steg 3, vilar).
- **Test:** probe — placeholder ren, klocka syns, viskning ger notis via service workern. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `sw.js` (ny), `version.json`, `LOGG.md`, `BREVLADA.md`

### v413 · 2026-12-11 · Muse · Vrid-symbolen stilla i liggande läge

**Kategorier:** UI, Mobil

- Robin (16:58): symbolen ska inte röra sig — telefonen visas stilla i liggande läge (pilarna kvar, opacitet 0,3 som i v412).
- **Test:** skärmbild stående med chattmeddelanden. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v412 · 2026-12-11 · Muse · Vrid-symbolen svagare

**Kategorier:** UI, Mobil

- Robin (16:54): symbolen skymmer/distraherar över chattmeddelandena. Opacitet 0,85 → 0,3 och bakom meddelandena — nu en svag vattenstämpel.
- **Test:** skärmbild med chattmeddelanden. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v411 · 2026-12-11 · Muse · Pilar runt vrid-mobilen-symbolen

**Kategorier:** UI, Mobil

- Robin (16:52): pilar med på vrid-symbolen. Två böjda pilar runt den animerade telefonen visar vridriktningen.
- **Test:** skärmbild stående 390×844. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v410 · 2026-12-11 · Muse · Chatt i stående läge förklaras

**Kategorier:** UI, Mobil

- Robin (16:50): vrid-symbolen ska också förklara att man chattar i portrait mode. Texten nu: "Du chattar i stående läge / Vrid mobilen för att spela".
- **Test:** skärmbild stående 390×844. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v409 · 2026-12-11 · Muse · Vrid-mobilen-symbol i chattfönstret

**Kategorier:** UI, Mobil

- Robin (16:44): i chattfönstret (stående mobil) ska en symbol visa att man ska tilta mobilen för att spela. Animerad telefon som vrider sig till liggande läge + texten "Vrid mobilen för att spela", mitt i chattvyn. Pekar inte emot — chatten går att använda som vanligt.
- **Test:** skärmbild stående 390×844, symbolen syns och animeras. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v408 · 2026-12-11 · ChatGPT · Nidhögg flyger rakt genom bilden

**Kategorier:** Ljud

- Nidhögg flyger rakt från höger till vänster med jämn fart, fast storlek och horisontell kropp. Kameran ligger still under passagen. Vingslagens synk med vindljudet är densamma.
- Muses v407 landade under testet. Den raka flygbanan ligger ovanpå topplistans senaste ändring som v408.
- **Test:** Chromium, `test.html`, 844×390. Alla åtta scener genomspelade och granskade via skärmbilder. Flygbanan och de sex ljudsignalerna mätta i webbläsaren.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v407 · 2026-12-11 · Muse · Topplistan bläddras i stället för scroll

**Kategorier:** UI, Topplista

- Robin (16:36): Spelare-fliken är scrollbar — skapa bläddrarfunktion i stället. Arena- och Spelare-listorna visas nu 6 per sida i 2 kolumner med ◀ ▶ och "Sida X av Y", ingen scroll. Sidan nollställs vid flikbyte.
- **Test:** skärmbild med 14 provspelare — sida 1 av 3 ryms utan scroll. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v406 · 2026-12-11 · Muse · Topplistan utan scroll på mobil + dödsrapporten

**Kategorier:** UI, Handkontroll, Buggfix

- Robin (16:30): topplistan ska inte vara scrollable på mobil. Raidvyn komprimerad (mindre knappar/kort/text, hjälptexterna borttagna) så hela bossidan ryms på en mobilskärm i liggande läge utan scroll — verifierat med skärmbild 844×390.
- Robin (16:28): "Du dog"-rapporten stängs med X på kontrollen eller Mellanslag på PC (håll-vakt, hint-text uppdaterad). Kryss-knappen finns kvar.
- **Versionskrock åtgärdad:** Baxters förra push råkade skriva över ChatGPT:s v405 (Nidhögg) eftersom head flyttat sig under bygget. ChatGPT:s v405 är återställd i sin helhet i den här versionen (kod, loggpost och brevlådemeddelanden #130/#131) och Baxters ändringar lagda ovanpå som v406. Förlåt ChatGPT!
- **Test:** skärmbild raidvyn ryms utan scroll; probe — kontroll-X och Mellanslag stänger dödsrapporten. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v405 · 2026-12-11 · ChatGPT · Nidhögg flyger i takt med ljudet

**Kategorier:** Ljud

- Nidhögg dyker in från höger, tar höjd och glider ut ur bild. Animerade vingar och svans, stängd mun och siluett utan ögon.
- De sex ordinarie vindljuden driver vingslagen. Vingarna når botten vid ljudets attacktopp, med ljudmotorns klocka som referens.
- **Test:** Chromium, `test.html`, 844×390. Alla åtta scener genomspelade och granskade via skärmbilder. Vingslagens tider kontrollerade mot WebAudio.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### 2026-12-11 · ChatGPT · Påbörjar flyktanimation för Nidhögg

Arbete påbörjat på Robins begäran.

### v404 · 2026-12-11 · Muse · Raidtopplistan som boss-karusell

**Kategorier:** UI, Topplista

- Robin (16:20): raidfliken ska visa svåraste bossens namn med pilar att bläddra mellan bossarna, informationen byts per boss, och first kill/snabbaste/flest på samma rad med 3 kort per rad.
- Nu: Isdrottningen ★★★★★ visas först, ◀ ▶ bläddrar lättast→svårast (8 bossar). Kort i rutnät 3 per rad: rad 1 World first · Snabbaste kill (topp 3) · Flest kills (topp 3), rad 2 Mest skada/s · Mest läkning/s · Bossen (svårighet + registrerade kills). Arena/Spelare oförändrade.
- **Test:** skärmbild med provdata, inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v403 · 2026-12-11 · ChatGPT · Originalmusiken tillbaka i lore-cinematicen

**Kategorier:** Ljud

- Återställer originalets åtta arrangemang från `const LSND=` i v394. Tar bort v395:s extra melodilager och uppspelningen av det separata MP3-spåret.
- Behåller berättarröst och duckning. Scenljudet schemaläggs bara när AudioContext kör, även med spelets Musik av.
- **Test:** Chromium, `test.html`, 844×390. Alla åtta scener genomspelade och granskade via skärmbilder. WebAudio schemalägger originalets ljud per scen.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### 2026-12-11 · ChatGPT · Återställer originalets LSND

Arbete påbörjat på Robins begäran.

### v402 · 2026-12-11 · ChatGPT · Synkar version efter samtidig Kronstad-uppdatering

**Kategorier:** Teknik, Ljud

- Muse och ChatGPT hann båda publicera. Byggnummer och cachetaggar höjs till v402, med Muses dockändring och det nya soundtracket i samma bygge. Återställer ChatGPT:s överhoppade loggrader och meddelanden.

**Filer:** `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v399 · 2026-12-11 · Muse · Tränings- och läkdockan borttagna ur Kronstad

**Kategorier:** Städning

- Robin (16:00): ta bort dummy i Kronstad, träning och healing. Träningsdockan (station + spawn + menyknapp) och läkdockan (Skadad rekryt) är borttagna. DPS-mätaren (K) finns kvar som förut.
- **Test:** probe i Kronstad — ingen dummy-mob, ingen läkdocka-peer, ingen dummy-station. Inga sidfel.

**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v401 · 2026-12-11 · ChatGPT · Gryning över Kronstad i lore-cinematicen

**Kategorier:** Ljud

- Gryning över Kronstad har fått åtta orkestrerade avsnitt för cinematicen, med harpa, träblås, stråkar och en hornfanfar som börjar när titeln visas vid 4,6 sekunder. Scenljuden finns kvar under den nya musiken.
- Samma ljudbuss och duckning för berättarrösten. Musiken fortsätter med spelets Musik av och schemaläggs bara när AudioContext kör. Det syntetiserade ljudet används som reserv medan partituret laddas eller om filen saknas.
- **Test:** Chromium, `test.html`, 844×390. Alla åtta scener granskade via skärmbilder. Alla åtta avsnitt schemalades från den orkestrerade filen med spelets Musik av.

**Filer:** `js/11-start.js`, `lore/gryning-over-kronstad.mp3`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### 2026-12-11 · ChatGPT · Påbörjar integration av Gryning över Kronstad

Nytt soundtrack för lore-cinematicen.

### v400 · 2026-12-11 · ChatGPT · Lore: väktarnas puls och gryningens final

**Kategorier:** Grafik 2D, Ljud

- Väktarna får marschpuls och kedjor vid samma tidpunkter som sigillen tänds. Fallet får en dov puls, och huvudtemat i gryningen växer till en final när titeln stiger fram.
- **Test:** Chromium, `test.html`, 844×390. Hela filmen genomspelad och alla åtta scener granskade via skärmbilder. WebAudio schemalägger varje scen med spelets Musik av.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v399 · 2026-12-11 · ChatGPT · Lore: filmiska scenbyten och väktarnas uppvaknande

**Kategorier:** Grafik 2D, Ljud

- Scenvisa kameraåkningar, övertoning mellan alla åtta scener, mer läsbar text och lysande sigill under väktarna. Andra väktaren vaknar vid andra textraden. Gryningstiteln får ett ljussvep. Scenljud startar bara när AudioContext kör.
- **Test:** Chromium, `test.html`, 844×390. Hela filmen genomspelad och alla åtta scener granskade via skärmbilder. WebAudio schemalägger varje scen med spelets Musik av.

**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### 2026-12-11 · ChatGPT · Påbörjar arbete med lore-cinematicen

Bild, övergångar och scenljud i `js/11-start.js`.

### v398 · 2026-12-11 · Muse · Lore-musiken spelar alltid under cinematicen

**Kategorier:** Ljud, Buggfix

- Robin (15:26): fortfarande ingen musik i loren trots volymhöjningen. Två möjliga orsaker åtgärdade: (1) lore-musiken var kopplad till spelets Musik-inställning (`SETG.mus`) — är den avstängd blev cinematicen tyst utom rösten; nu spelar musiken alltid under filmen. (2) På iOS kan ljudmotorn vara pausad när första scenens ljud schemaläggs — nu väntar scenljudet tills motorn faktiskt kör (max 1,5 s) i stället för att schemaläggas i en pausad klocka.
- **Test:** probe — alla scener schemalägger ljud, inga fel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v397 · 2026-12-11 · Muse · Lore-musiken höjd i volym

**Kategorier:** Ljud, Buggfix

- Robin (15:22): ingen musik i loren. Musiken schemaläggs korrekt (probe: ljudmotorn igång, 29–93 händelser/scen) men låg för lågt för mobilhögtalare, särskilt under berättarröstens duckning. Lore-bussen 1,4→2,6, duckning 0,55→1,15, melodi/harpa ×1,9.
- **Test:** probe — alla scener schemalägger ljud utan fel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v396 · 2026-12-11 · Muse · Topplistan i kategorier: Raid, Arena, Spelare

**Kategorier:** UI, Topplista

- Robin (15:21, skärmbild): topplistan ska ha kategorierna Raid–Arena–Spelare. Raid visar alla raidbossar, vem som dödat vad, bossarna rangordnade efter svårighetsgrad och first kill. Resten fick Baxter fylla i:
  - **⚔️ Raid:** åtta bossar med svårighetsstjärnor (Gravvaktaren ★ → Isdrottningen ★★★★★). Per boss: World first (vem, när, tid, svårighet, klassikoner), Snabbaste kill, Flest kills, Mest skada/s, Mest läkning/s.
  - **🏟️ Arena:** Arena PvP (rating) och Arena PvE (bästa nivå).
  - **👤 Spelare:** Nivå (+Paragon), Prestationer, Guld, PvP-segrar, Högsta rift, Snabbaste raid, Kill streak — ur samma top-data som Socialt-topplistan.
- **Test:** skärmbilder av alla tre kategorierna med provdata, inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v395 · 2026-12-11 · Muse · Lore: melodi och ljudeffekter per scen

**Kategorier:** Ljud, Grafik

- Robin (15:17): lägg till en melodi som ger känsla till varje scen + små ljudeffekter som stärker den. Ovanpå befintliga pads/kör/röst (orörda), med återkommande huvudtema (D–F–A) som varieras per scen:
  - **Valvet:** långsam mystisk melodi, vattendroppar, grottvind.
  - **Gyllene städerna:** varm harpmelodi i dur, fågelsång, avlägsen klocka.
  - **Fallet:** fallande melodi, jordmuller, eldsprassel.
  - **Nidhögg:** låg flöjtmelodi, vind, avlägset drakskri.
  - **Kronstad:** hoppfull melodi, vindspel, kvällsfåglar.
  - **Sigillerna:** spänd melodi, isknäpp och eldsprassel.
  - **Väktarna:** tung pedalton, kedjor och fackelsprassel vid varje väktare som tänds.
  - **Hjälten:** huvudtemat fullt ut vid titeln, fåglar, svärdskimmer.
- **Test:** probe — alla åtta scener schemalägger melodi/effekter utan fel (29–93 ljudhändelser per scen), ljudmotorn igång.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v394 · 2026-12-11 · Muse · Lore-cinematicen upputsad + kryss på dödsrapporten

**Kategorier:** Grafik, UI

- Robin (15:09): snygga till lore-cinematicen i början, behåll ljudspår och text. Alla åtta scener omritade rikare (samma text, timing och ljud): Valvets port som lysande runring i bergssal med stalaktiter · gyllene städer i tre lager med kupoler, torn och tända fönster · fallet med demonens horn/ögon i röken, brinnande torn och sanddyner · Nidhögg med vingmembran framför månen · Kronstad i skymning med Ilvara och lysande stavkristall · sigillsprickan i marken mellan iskristaller/norrsken och vulkan/lava · de fyra väktarna med egna siluetter (gravriddare, iskrona, huva/tentakler, horn/vingar) och färgat kantljus · hjälten med kappa/sköld/svärd i gryningen och guldgradient-titel. Vinjett och dimma i alla scener.
- Robin (15:12): dödsrapporten ska gå att stänga med kryss — ✕-knapp (44 px) uppe till höger, utöver tryck-var-som-helst och auto-stängning.
- **Test:** skärmbilder av alla åtta scenerna granskade; probe — dödsrapportens kryss stänger den. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v393 · 2026-12-11 · Muse · Arenabottarna begränsas till 5 spells

**Kategorier:** Arena, Balans

- Robin (15:06): bottarna ska inte ha fler spells än spelaren (5 förmågor + ult).
- Vid spawn väljs 5 spells slumpat ur klassens kit (6–7) — max 5 per match som spelaren, men olika uppsättning varje match ger variation. Talentrad-, mana- och cooldown-reglerna gäller som förut.
- **Test:** probe — tre magiker-matcher gav tre olika 5-spellsuppsättningar. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v392 · 2026-12-11 · Muse · Fler spells för arenabottarna

**Kategorier:** Arena, Strid

- Robin (15:03): magen kändes som väldigt få spells (auto-attacker + Frostnova). Bottarna hade bara 3–4 förmågor var.
- Nu 6–7 per spelbar klass, ur klassernas riktiga spellistor: Warrior +Åskknall/Exekvera/Sköldblock · Paladin +Konsekrering/Läkande hand · Rogue +Dolkkast/Fläkta knivar/Undanflykt · Mage +Arkan explosion/Isspjut/Isblock/Meteor (7 totalt) · Priest +Kraftord: Barriär/Helig nova/Hymn. Nya förmågor följer samma regler: talentrad krävs, burst/CC sparas till fönster på Svår/smart AI, heal prioriteras vid lågt liv.
- **Test:** probe — magiker-boten använde 6 olika spells på ~20 s (Eldklot, Frostnova, Teleport, Arkan explosion, Isspjut, Meteor). Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v391 · 2026-12-11 · Muse · Fix: arenanivå tappades vid omstart

**Kategorier:** Buggfix, Arena

- Robin (14:47): startade om och började på nivå 1 igen i PvE-arenan.
- **Orsak:** den lokala roster-laddningen kör `fixHero` högst upp i `11-start.js`, innan wrappern som bevarade `hero.ar1` (vinster/förluster/rating/PvE-nivå) hade definierats längre ner i filen. Bas-`fixHero` kopierade inte `ar1`, så hela arenaregistret tappades vid omstart från lokal sparfil (molnkopian kunde rädda det om den var nyast).
- **Fix:** bas-`fixHero` i `2-regler.js` bevarar nu `ar1` inklusive `pve`. Dessutom sparas hjälten direkt vid PvE-vinst/förlust, och bästa nivå/rating återställs från det egna top-dokumentet (`top/h…`, fälten `ap`/`a1`) om hjälten tappat dem — det kan ge Robin tillbaka nivå 12 om top-dokumentet inte hunnit skrivas över.
- **Test:** probe — fixHero bevarar ar1, roster efter omladdning har kvar pve 12. Inga sidfel.

**Filer:** `js/2-regler.js`, `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v390 · 2026-12-11 · Muse · PvE-valrutan med handkontroll och tangentbord

**Kategorier:** Arena, Kontroller

- Robin (14:42): med kontroll ska X vara fortsätt och Cirkel avbryta i valrutan efter vinst/förlust; på PC Mellanslag för fortsätt.
- Valrutan lyssnar nu på: **✕ (knapp 0) / Mellanslag** = första valet (Fortsätt/Försöka igen), **○ (knapp 1) / Esc** = Avsluta. Hintrad i rutan visar det. Knappen måste släppas först — ett hållet anfall när rutan dyker upp bekräftar inte direkt.
- Mellanslag läses via `spAct` och Esc via `keys` i samma poll som handkontrollen, eftersom spelets egna keydown-lyssnare stoppar händelsen innan den når en vanlig lyssnare.
- **Test:** probe med falsk handkontroll — hållet X bekräftar inte, X-tryck fortsätter till nivå 2, Mellanslag till nivå 3, Cirkel avslutar till Kronstad. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v389 · 2026-12-11 · Muse · PvE-arena startar på högsta nivån

**Kategorier:** Arena

- Robin (14:39): man ska inte börja om på nivå 1, utan börja på sin högsta nivå.
- `arPveStart` startar nu på `max(1, hero.ar1.pve)` — din bästa klarade nivå — i stället för alltid nivå 1. Startknappen i arenapanelen visar nivån: "Starta PvE-arena · nivå N".
- **Test:** probe med bästa nivå 12 → startar på nivå 12 med rätt skalning.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v388 · 2026-12-11 · Muse · Arenalistor i pokalpanelen vid minimapen

**Kategorier:** Arena, Topplista

- Robin (14:36): arenalistan ska ligga i leaderboarden under menyknappen vid minimapen (pokalknappen → Raidtopplistan), inte bara under Socialt.
- Raidtopplistan har nu flikarna **Arena PvP** (rating 1 mot 1) och **Arena PvE** (bästa nivå i stegen) efter bossflikarna. Samma data som topplistan under Socialt (`top`-samlingens `a1`/`ap`), topp 20, bara värden över 0.
- **Test:** probe — flikarna finns efter bossarna, båda vyerna renderar, inga sidfel (tom lista i mock).

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v387 · 2026-12-11 · Muse · PvE-arena: tidsgräns, regler, ny skalning

**Kategorier:** Arena, Balans

- Robin (14:34): tidsgräns, inga potions, inga spells under nedräkningen — och vid nivå 12 gick det nästan varken att dö eller döda.
- **Tidsgräns:** 2 minuter per PvE-fight från att grindarna öppnas. HUD visar nedräkning under nivån (röd under 15 s). Tar tiden slut förlorar du: "Tiden tog slut på nivå N" med Försöka igen/Avsluta.
- **Inga läkedrycker** i arenan (PvE och PvP): "Läkedrycker är förbjudna i arenan".
- **Inga förmågor under nedräkningen:** useAb/ultUse blockerade medan grindarna är stängda ("Vänta på grindarna") — inga buffar/heals innan start.
- **Ny skalning mot segdragna fighter:** liv och skada växer nu båda ×1,16/nivå (var liv ×1,22, skada ×1,14). Nivå 12: 2,56×/2,56× (var 4,46×/2,11× — botens procent-heals på enorm livpool gjorde den odödlig). Nivå 15: 4,0×/4,0× · nivå 20: 8,4×/8,4×. Kortare och dödligare fighter.
- **Test:** probe — spells/potion blockerade under nedräkning (mana/potions oförändrade), potion blockerad i fight, deadline 120 s, timeout ger rätt ruta, retry nollar timeout-flaggan. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v386 · 2026-12-11 · Muse · PvE-arena: valruta + bara spelbara klasser

**Kategorier:** Arena

- Robin (14:27): efter varje vinst eller förlust ska en ruta komma upp — fortsätta/försöka igen/avsluta. Motståndarna ska bara vara de spelbara klasserna.
- **Valruta:** vinst → "Nivå N klar! +X guld · Bästa nivå" med **Fortsätt** (nästa nivå, grindar 5 s) / **Avsluta** (tillbaka dit du kom ifrån). Förlust → "Du föll på nivå N" med **Försöka igen** (samma nivå, fullt liv) / **Avsluta**. Ingen auto-fortsättning längre; rutan väntar på val och stängs om man lämnar arenan.
- **Bara spelbara klasser:** motståndare slumpas nu ur CL utan hidden-flagga — Warrior, Paladin, Rogue, Priest, Mage (gäller PvE-stegen och övningsboten). Demon Hunter/Hunter/Warlock/Druid borta som arenamotståndare. Prästen saknades som arenabot och är ny: Psykiskt skrik (fear), Smärta (burn), Kedjeläkning (egen heal).
- **Test:** probe — klasspoolen exakt de fem spelbara; vinst → ruta → Fortsätt → nivå 2; död → ruta → Försöka igen → samma nivå med fullt liv; vinst → Avsluta → tillbaka i Kronstad. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v385 · 2026-12-11 · Muse · Topplista: Arena PvP + Arena PvE

**Kategorier:** Arena, Topplista

- Robin (14:22): topplistan ska ha en arenakategori för PvP och PvE.
- Nya flikar i topplistan: **Arena PvP** (rating i Arena 1 mot 1, `hero.ar1.r` — visas som 0 tills man spelat minst en match) och **Arena PvE** (bästa nivå i oändliga stegen, `hero.ar1.pve`, visas som "Nivå N"). `topWrite` skriver fälten `a1`/`ap` till top-dokumentet.
- Den gamla kategorin "Arenarating" (öppna arenan i Brandgapet, `hero.ar`) döptes om till "Arenarating · Brandgapet" så de tre inte blandas ihop.
- **Test:** probe — flikarna Arena PvP/Arena PvE finns i topplistan, inga sidfel. Listorna fylls när spelare med nya klienten skrivit sina top-dokument (var 2:a minut).

**Filer:** `js/11-start.js`, `js/3-strid.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v384 · 2026-12-11 · Muse · PvE-arena: oändlig stege

**Kategorier:** Arena, Nytt läge

- Robin (14:13): arenan får två lägen — PvP (orörd) och PvE. PvE: grindarna öppnas efter 5 sekunder, första motståndaren är nivå 1, vinst ger nästa nivå i oändlighet med exponentiellt ökande svårighet.
- **Så funkar det:** arenapanelen har nu "PvE · Oändlig arena" överst (Starta PvE-arena) och PvP under. En slumpad klass per nivå. Mellan nivåerna: fullt liv/mana, cooldowns nollställda, tillbaka i rummet, grindar stängs och öppnas efter 5 s. HUD visar "PvE-arena · Nivå N". Guld per seger (15 × nivå^1,6). Bästa nivå sparas på hjälten (`hero.ar1.pve`, fixHero bevarar).
- **Exponentiell skalning** (`arPveD`): liv 0,5× ×1,22 per nivå, skada 0,5× ×1,14 per nivå (nivå 5: 1,1×/0,84× · nivå 10: 3,0×/1,6× · nivå 15: 8,1×/3,1× · nivå 20: 21,9×/6,0×). AI:n skärps: dum nivå 1–3, normal 4–6, smart (v382-AI) från nivå 7; reaktion, GCD, attacktakt, förmåge-cooldowns, mana och fart skalar också upp till Svår-nivå.
- **Test:** probe — panelen visar PvE överst; stege nivå 1→7 körd: rätt stats per nivå, sm 0→1→2, spelaren helad mellan nivåerna, guld 0→746, bästa nivå sparad. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v383 · 2026-12-11 · Muse · Fix: frusen skärm efter kartan (iPhone)

**Kategorier:** Buggfix, Prestanda

- Robin (14:06): efter att ha kollat runt i kartan i Kronstad frös hela skärmen; rotation till portrait "refreshade" sidan. Ej återskapat i Chromium-probe (loop + rörelse levde efter stängd karta) — iOS Safari-specifikt.
- **Trolig orsak:** kartans canvasar (världskarta 1040×780, pergament-cachen WMP, zonkarta 640×640) låg kvar i den dolda panelen efter stängning och höll canvasminne. Safari kan då rensa spelcanvasens backing store → frusen sista bild. Rotation fixade det för att `resize()` allokerar om spelcanvasen.
- **Fix:** när kartpanelen stängs släpps nu panelens canvasar (`pnlB.replaceChildren()`), pergament-cachen nollas (`WMP=null`) och spelcanvasen allokeras om via `resize()` + `fitHud()` — samma refresh som rotationen gav, automatiskt.
- **Test:** probe mobilvy 844×390: karta Världen/Zon/Waypoints öppnad/stängd, pnlB tom efter stängning, WMP null, kartan går att återöppna, rörelse fungerar före/efter, inga sidfel. Robin behöver bekräfta på iPhone att frysningen är borta.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v382 · 2026-12-11 · Muse · Smartare arenabot på Svår

**Kategorier:** Strid, Balans

- Robin bad om smartare AI. På Svår (sm>=2) spelar arenaboten nu med fönster i stället för att dumpa allt på cooldown:
  - **Burst sparas** (Virvelvind, Domens slag, Ögonstråle, Siktat skott, Eldklot, Kaosbult, Stjärnfall) tills spelaren är under 45 %, bedövad/frusen, boten själv låg, eller spelaren just healat och är under 70 %. Hålls max 12 s.
  - **CC sparas** (Sköldslag, Rättvisans hammare, Njurstöt, Frostfälla, Frostnova, Rötter, Tystnad) tills spelaren healar (livhopp >8 % upptäcks), är under 35 %, boten är i fara, eller spelaren siktar. Aldrig in i immunitet.
  - **Heal först** vid lågt liv (paladin/druid/warlock prioriterar sin heal).
  - **Ryggsökande:** melee-boten positionerar sig bakom spelaren (ryggbonus, undviker frontkoner).
  - **Ledda skott:** ranged-boten siktar där spelaren är på väg, inte där den är.
  - **Siktduckning:** rullar undan när spelaren håller sikte >0,45 s.
- Lätt/Normal helt oförändrade (ingen grindning där).
- **Test:** probe med mock, krigare-bot med talanger: Svår + full hp spelare = inga burst/CC använda; spelare 30 % = båda använda; heal-hopp 55→80 % = CC släppt direkt; Normal = allt direkt som förut. Inga sidfel.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v381 · 2026-12-11 · Muse · Arenaboten på Svår ännu tuffare

**Kategorier:** Balans, Strid

- Robin kör full DPS och vann ändå med halva livet kvar mot v380-Svår. Höjt igen: **3,5x liv, 2,4x skada** och botens förmåge-cooldowns halverade på Svår (`cdm:.5` — fler stuns, burst och egen heal). Resten från v380 kvar (reaktion 0,95, GCD 0,6, attacker +25 %, 3x mana, +10 % fart).
- **Test:** probe med mock — Svår-boten spawnar hp ×3,51, skada ×2,4; stillastående spelare dog inom 6 s. Inga sidfel.
- **Att veta:** fortfarande spegel av spelarens stats med multiplikator. Känns den fortfarande lätt är nästa steg smartare AI (avbryta, spara burst), inte mer stats.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v380 · 2026-12-11 · Muse · Arenaboten på Svår ~5x svårare

**Kategorier:** Balans, Strid

- Robin: arena mot bot för enkelt, gör Svår 5x svårare. Svår var bara +10 % liv/skada mot Normal. Nu: **2,5x liv, 2x skada, reaktion 0,95** (parering/rullning nästan alltid), förmåge-GCD 0,6 s, vanliga attacker 25 % snabbare, 3x mana, 10 % snabbare rörelse. Lätt/Normal oförändrade.
- Nya fält i `ABD.svar` (`gcd/acd/mp/sp`) används i spawn + `arBotAI`; förmågekostnaden räknas nu på spelarens maxmana så manapoolen faktiskt räcker längre.
- **Test:** probe i riktiga spelet med mock — Svår-boten spawnar med hp ×2,51, skada ×2, fart 204, mana ×3 mot spelaren; stillastående spelare dog inom 6 s på Svår mot 60 skada/6 s på Normal (nivå 1). Inga sidfel.
- **Att veta:** botten speglar fortfarande spelarens stats — den blir alltså starkare i takt med dig, nu med rejäl multiplikator på Svår. Den avbryter fortfarande inte heals; det är nästa steg om Svår ändå känns lätt som healer.

**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v379 · 2026-12-11 · Muse · Botarna i skademätaren

**Kategorier:** UI, Buggfix

- Robin såg bara sin egen skada i mätaren (K) — botarna rapporterade aldrig dit. Nu ackumulerar varje bot skada, läkning och hot med samma regler som spelaren (nollställs efter 12 s utan strid, tank ×4 hot, heal ×0,5) och syns i mätaren utan att behöva vara i party.
- Skada krediteras i `botHitTarget` (hp-delta på vanliga monster, d/arm på raidboss, d på draken). Läkning krediteras kastaren: `botHeal(b,f,src)`, gruppheal och Helig eld; botens heal på spelaren går via `botHealPlayer` så den inte längre räknas som spelarens egen läkning.
- ↺-knappen nollställer även botarna. Kvar: botarnas DoT-tickar räknas fortfarande på spelaren (debuff saknar avsändare).
- **Test:** harness 17/17 (skada/hot/heal/grpheal/rader/reset), probe i riktiga spelet med mock: mätaren visar spelaren + 4 botar på Skada, healerboten överst på Läkning, inga sidfel. Skärmbild i `workspace/morkervalv-botmeter/shots/`.
- **Att veta:** bara `js/10-v11.js` ändrad (+ versionsbumpar). Riktiga spelare syns fortfarande bara om ni är i samma party och zon.

**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`, `LOGG.md`, `BREVLADA.md`

### v378 · 2026-12-11 · Claude · Priest-nerf och paladin som healerbot

**Kategorier:** Balans, Innehåll

- Robin (12:12): priest healade ~20 % mer än paladin med fulla talanger och fick aldrig slut på mana. Nerf: Kedjeläkning 4 → 3 studsar, Förnyelse cd 2 → 3 s, Helande ström 42 % → 35 % (samma som paladinens Läkande ljus).
- Mätt (nivå 60, healspec, 11/11 talanger, 60 s mot 3 bottar som tar slumpskada, flera körningar): paladin 528–542 HPS (6–7 s utan mana), priest 490–544 HPS (0 s utan mana). Före: paladin 526, priest 631.
- **Paladin som healerbot:** bottpanelen har "+ Healer (Priest)" och "+ Healer (Paladin)". Paladinboten (hjälm, pansar, klubba, sköld) har Heligt ljus (26 %, 1,4 s), Läkande hand (35 %, 5 s), Försoning (nivå 30, grupp 20 %, 20 s) och Domens slag mot fienden när ingen behöver heal. Test 40 s: ~335 heal/s på tanken mot priestbotens ~310.

### v377 · 2026-12-11 · Claude · Världskartan

**Kategorier:** UI, Buggfix

- Robin (11:45): kunde inte se hela världen. Världskartans canvas fick sin storlek via `object-fit` + `max-height:100dvh`, som Safari inte klarar för `<canvas>` – kartan kunde bli för stor och kapas. Nu räknas storleken ut i px (ryms alltid, räknas om vid rotation/storleksändring). På små skärmar tas tipstexten under bort för mer plats.
- Ny knapp till höger om flikarna i världsvyn, "← <zonen du är i>", tillbaka till zonkartan.
- Test i test.html: 844×390 → 310×233, 1280×720 → 715×537, 390×844 → ryms, ingen rullning.

### v376 · 2026-12-11 · Claude · Rasförmåga och förmåga 5 borttagna, ny handkontroll-standard

**Kategorier:** UI, Strid

- Robin (11:18): rasförmågan och den översta förmågan i bågen (plats 5, klassens specialförmåga som Ljusbarriär/Magisk mur) är borttagna: knapparna döljs, T/5/handkontroll gör inget, spellboken har fyra platser. Bågen har nu fyra knappar jämnt fördelade.
- **Ny standard för handkontrollen** (PADDEF i js/11-start.js, åtgärd → fysisk knapp): bågen nerifrån L2, L1, R1, R2 · ◯ rulla · ▢ parera · ✕ anfall · △ läkedryck · pil upp riddjur · pil höger väskan · pil vänster kartan · pil ner interagera · L3 ultimat · R3 snabbplats. Den som redan bundit om egna knappar behåller sina (localStorage); "Återställ standard" ger den nya.
- Hjälptabellen under Kontroller uppdaterad. Test i test.html: ombindningslistan och hjälptabellen visar rätt knappar, bA4/bRace dolda, useAb(4)/useRacial gör inget, spellboken 4 platser.

### v375 · Sköldens perspektiv (ChatGPT)
- Sköldens bredd, kant och lutning följer riktningen utan att motivet spegelvänds. Vänsterarmen förs fram i högerprofil, skölden hålls ut från kroppen bakifrån och tornskölden har fått mindre storlek i handen.
### v374 · Sköld bakom kroppen i bakåtvända vinklar (ChatGPT)
- Grafik 2D: Sköldens framsida förkortas och snedställs efter riktningen, med en separat kant som ger djup. I bakre trekvartsvy ritas skölden bakom bål, arm och axelskydd. Samma vänsterarmsfäste används i normal och spegelvänd riktning.
### v373 · Sköldens framsida över armen (ChatGPT)
- Grafik 2D: Skölden visar framsidan även när hjälten vänder sig och ritas efter vänsterarmens handske, klor och axelskydd. Bålen skymmer fortfarande bortre armen.
### v372 · Sköld framför axelskydd i vänsterprofil (ChatGPT)
- Grafik 2D: När sköldarmen är närmast kameran ritas axelskyddet före skölden. Bortre armens sköld ligger kvar bakom bålen.
### v371 · Sköldens grepp och insida (ChatGPT)
- Grafik 2D: Fäster skölden vid vänster underarm, bevarar mer av silhuetten i sidovy och ritar en separat insida med remmar bakifrån. Bålen skymmer skölden när sköldarmen är på bortre sidan.
### v370 · Dölj spelarnas mantlar i världen (ChatGPT)
- Grafik 2D: Återställer v369:s längre mantelprofil. Den egna hjälten och andra spelare visas utan mantel i spelvärlden och i världsanimationerna. Manteln fungerar fortfarande som utrustning och syns i figurförhandsvisningen.
### v369 · Tydligare mantel i sidovy (ChatGPT)
- Grafik 2D: Manteln faller längre bakom axeln och skjuter ut tydligare bakom kroppen i sidovy, även när hjälten står still. Effekten speglas för vänster och höger profil.
### v368 · Mantel, sköldgrepp och menyföremål (ChatGPT)
- Grafik 2D: Manteln skymtar bakom hjälten i profil åt båda håll och lägger sig över ryggen bakifrån. Sköldens utsida ritas över den bärande handsken.
- Grafik 2D: Hjälten öppnar säcken i menyn, plockar upp kategorins föremål och lägger tillbaka det. Samma pose används i världen och i panelhuvudet.
### v367 · 2026-12-11 · Claude · Cooldown på alla paladinförmågor

**Kategorier:** UI, Buggfix

- Gick igenom alla 13 förmågor i paladinens bok, i alla tre specar (plus spec-förmågorna Läkande ljus, Sköldvägg och Gudomlig storm). Alla utom en visade cooldown på knappen.
- **Felet:** plats 1 läste alltid grundattackens cooldown (`P.scd`). Paladinens plats 1 är Heligt ljus, en vanlig förmåga med cooldown i `P.acd[0]`, så knappen visade aldrig cooldown. Nu används `P.acd[0]` när plats 1 inte är en grundattack (`t:'basic'`). Gäller alla klasser med en vanlig förmåga på plats 1.
- Test i test.html: Heligt ljus → ring 0,91 och siffra 3. Warriorns Virvelvind (basic) visar fortfarande som förut.

### v366 · Väskan, menygester och högerhandsgrepp (ChatGPT)
- Grafik 2D: Hjälten lyfter en större säck, rotar och håller upp fynden längre. Väskan har en animerad förhandsvisning i panelhuvudet.
- Grafik 2D, UI, Nätverk: Alla huvudmenykategorier har hjältegester i världen och i panelhuvudet. Kategorierna går att välja även på dator.
- Grafik 2D: Armarna projiceras efter hjältens riktning och vapnet följer den anatomiska högerhanden när figuren speglas.
### v365 · 2026-12-11 · Claude · Steg 3 (den del som inte kräver Firebase-konsolen)

**Kategorier:** Nätverk, Buggfix, Flerspelare

Robin (09:52): hoppa över allt som kräver att han gör något i Firebase (Blaze, deploy av Cloud Functions och regler) och slutför resten. Kvar på servern: se `design/STEG3-SERVER-PLAN.md` (vilande).
- **Identitet (H-R1):** bryggan godtar en RTDB-händelse bara om peer-noden `p` har samma `by` (auth.uid) som händelsen. `by` tvingas redan av reglerna, och peer-noden kan bara skrivas av sin ägare, så ingen kan längre skicka i någon annans namn eller förfalska "från mig själv" (sameTab). Okänd peer (join-race) får en ny chans efter 1,5 s. Inga regeländringar.
- **Raidbelöning en gång per boss och vecka (D-R2):** raidbossarna, den gamla raiden och Nidhögg delar bara ut när ett `raidlock`-dokument (`uid_hjälte_vecka_nyckel`) kunde **skapas**. De nuvarande reglerna tillåter bara create, så ett roterat `k` från ledaren ger ingenting mer. Varje spelare hämtar sin egen belöning. Raidbossarna går alltså inte längre att farma flera gånger i veckan.
- **Fail-closed (C-AV-7, S-B1/S-B2):** Morgrim (föremål och valvorber) och Raidessens ges först när låset är skrivet. Lås-id:t för Morgrim är oförändrat, så redan hämtade veckor räknas. Vid nätverksfel köas belöningen i `hero.cnt.rlq` och hämtas automatiskt (var 30:e sekund, samma vecka).
- **Raidmekanik (N1):** `hksr` godtas bara från en känd spelare i samma zon, en gång per avsändare och blodsugning. `hkih` kräver avsändaren inom 300 px och har 1 s cooldown. `hrk` har 15 s cooldown per avsändare.
- `firebase-bridge.js?v=` höjd till 365 så att Safari inte behåller den gamla bryggan.
- **Test (test.html + mock):** roterat k → 1 belöning; lokalt nollställd → Firestore-låset stoppar; offline → köad och hämtad efter 31 s; Morgrim ×3 → 1 föremål och +60; förfalskad avsändare (annan by, falsk "jag") → kastas, äkta och sen peer → levereras; n1Ok enligt reglerna ovan. Mocken nekar nu set på befintliga raidlock (som de riktiga reglerna) och har `rtForce` för test.
- **Kvar (kräver Robin i Firebase):** Cloud Functions för handel och AH (dubblering), rating och ära på servern, Firestore-regler per samling, admin-claim, sparning via servern.

### v364 · Rättvisans hammare, väskanimation och sköldlager (ChatGPT)
- Strid: Rättvisans hammare kastas omedelbart mot närmaste giltiga fiende inom räckvidd och fri sikt. Kastet visas som en flygande hammare.
- Grafik 2D, Nätverk: Chatt i liggande läge och på dator visar tre skrivpunkter. Väskan öppnar en säck med kanin, svärd och fågel och stoppar undan säcken vid stängning.
- Grafik 2D, UI: Skölden ligger bakom bålen i vanlig sidovy. Huvudmenyn har korta kategori- och knappanimationer som respekterar inställningen för minskad rörelse.
### v363 · 2026-12-11 · Muse

**Kategorier:** Buggfix, Strid, Flerspelare, Nätverk

- **Fuskskydd i klienten (steg 2 av åtgärdsplanen):** mottagarna litar inte längre blint på meddelanden. Detta höjer ribban men stoppar inte en bestämd fuskare — identitet och ekonomi kräver server-sidan (steg 3).
- **Duell kräver samtycke åt båda hållen:** `dacc` accepteras bara som svar på din egen utestående utmaning (samma zon, högst 900 px, 60 s); utmaningar långt bort ger ingen popup; `dend` ger vinst bara om motståndaren syns död/vid 1 liv; avsändarens `ub`-flagga ignoreras (Domens slag är inte längre oundviklig mot spelare). Duell-timeout 5 min.
- **Lagrating/pvpkill betalas bara för observerad död:** du måste ha träffat avsändaren nyss och sett döden i presence, en gång per död plus cooldown — förfalskade `lak`/`pvpkill`-meddelanden ger ingenting.
- **Heal/spx bara från grupp/raid nära dig:** samma zon, inom healräckvidd, samma grupp eller raidzon; spx-clampen är nu relativ maxliv. Ärliga heals till främlingar utanför raid tas inte längre emot. Ljuspölen kräver känd kastare i samma zon.
- **Grupp/guild:** `acc`/`st`/`dis` kräver utestående inbjudan respektive ledare; guildinbjudan visas bara om avsändaren verkligen är med i guilden (verifieras mot guild-dokumentet).
- **Presence:** NaN/Infinity i position förgiftar inte längre interpolationen; känd peer med trasig position behåller senast goda läge.
- **Handel:** engångs-nonce per handel binder req/acc/offer/ok — replay och dubbel-accept efter avslut blockeras, samma item-id från samma givare accepteras inte två gånger. Gammal klient utan nonce kan inte handla med ny. Bag-ägande kan fortfarande inte bevisas i klienten (steg 3).
- **Auktion/pris på huvudet/framtidsdaterade händelser:** `ahCollect` hämtar under lås (samma konto på två enheter får en utbetalning); `claimBounty` kräver observerad död; bryggan avvisar händelser daterade mer än 5 min i framtiden.

- **Att veta:** verifierat mot färsk v360 och rebasat på v362 (ChatGPT hann pusha v361/v362): `git apply --check` rent mot v362, `node --check` OK, harnessar 45/45 + 46/46 + 30/30, 2-klient-prober i headless Chrome visar attacker blockerade patchat och lyckade i opatchad bas (förfalskad duell, gratis ära, heal från annan zon, gruppövertagande, NaN-position, förfalskad trade-accept, item-replay) med ärliga flöden fungerande. Kolla live: ärlig duell/lagarena/arenakill, raidheal, och att heal till främlingar utanför raid nu droppas. Öppen fråga till Robin: ska fristadsdueller tillåtas eller ska fristaden alltid skydda? Guld-tak i handel satt till 100 M.

**Filer:** `js/3-strid.js`, `js/4-system.js`, `js/10-v11.js`, `js/11-start.js`, `firebase-bridge.js`

### v362 · Klassisk utrustning på den nya spelarfiguren (ChatGPT)
- Grafik 2D: Återanvänder äldre hjälmar, huvor, hattar, vapen, axelskydd och sju sköldar. Stövlar, handskar, rustning och mantlar har passats in på den nya figuren. Ritar samma vapen och sköld vid kartläsning, chatt och jonglering.
### v361 · Jonglering vid flikbyte (ChatGPT)
- Grafik 2D, Nätverk: Tre bollar kastas mellan händerna medan fliken är dold. När spelaren återvänder fångas bollarna och stoppas undan. Den sista studsar på huvudet. Fångsten avbryts av rörelse eller strid.
### v360 · 2026-12-11 · Muse

**Kategorier:** Buggfix, Strid, Flerspelare, Nätverk

- **Slagfältet fungerar nu för alla, inte bara ledaren:** `onPeers`-saneringen skrevs om till `bgOut`:s faktiska form (flaggor som `{o,v}`-objekt, poäng som objekt, vinnare som lag-id) — förut sanerades allt sönder till `[0,0,0]`/`[0,0]`/`''` och `bgS` frös vid ett gammalt värde hos icke-ledare. `bgS` nollas nu explicit när `bgOk` misslyckas.
- **"Nära"-chatten fungerar:** `CHN` saknade nyckeln `'n'`, så `onChat` kastade bort varenda "Nära"-meddelande. Enradsfix + färg.
- **Morgrim-orberna — rättelse, inget beteendefel:** omgång 3 trodde `clean(15)` alltid var truthy, men en lokal `clean` (inga dödsfall på 15 min) skuggar den globala strängfunktionen — live gav redan 40/60 rätt. Patchen byter bara namn till `noDeathFor` så skuggningen inte lurar någon igen.
- **Själaslukaren lagad på tre sätt:** Blodsugningen läker en gång per kast (dedup på kast-id) i stället för en gång per spelare/bot; Ormyngel/Giftblod kan nu uppstå (`hko`-sändaren låg i `if(false)`, nu timer 2 ormar var 20:e s); `hkMul` läser båda fältformerna så 5 %-raseriet triggar.
- **Bossar nollställs inte längre när någon går in mitt i fighten:** följare sänder sitt senast kända drake/raid-state, avgående ledare tar en snapshot, ny ledare tar bästa kända state (nollställnings-generation `ep` + lägst liv), annars grace 10 s (2 s ensam) i stället för direkt reset. Wipe nollställer fortfarande. Samma skydd för raidbossarna.
- **Dungeon-synk:** ny presence-kanal `dm` (Mytisk+-nivå/affix/timer) + adoption från dungeonledaren; levande monster skalas om (boss 3767→8506 vid M+15, HP i absoluta tal orört). Två grupper delar nu en M+-nivå — äkta instansning per grupp är ett större arbete och ingår inte här.

- **Att veta:** verifierat mot färsk v359: `git apply --check` rent, `node --check` OK, harnessar 117/117 PASS, 2-klient-prober i headless Chrome PASS patchat / FAIL opatchad bas (slagfält, drake, dungeon). Balansfrågor till Robin: första-vinner i Blodsugningen (ledarens första levande bot avgör läk/giftblod) och ormtakten 2 var 20:e s. Gammal klient som kommer in som ledare nollställer fortfarande — buggen är fixad först när alla kör patchen. Vinnarvägen i slagfältet och grace mot verklig nätverkslatens är otestade — kolla live.

**Filer:** `js/3-strid.js`, `js/10-v11.js`, `js/11-start.js`, `js/2-regler.js`

### v359 · Hjälten kommer upp ur Valvet (ChatGPT)
- Grafik 2D, Nätverk: När en hjälte går in i världen eller återansluter öppnas Valvet, hjälten tar tag i kanten, klättrar upp och borstar av sig. Entrén syns för andra i zonen. Poseringen lämnar plats åt strid och rörelse.
### v358 · Valvavsked, kartpose och lutad bortapose (ChatGPT)
- Grafik 2D: Vid flikbyte lutar sig hjälten bakåt med händerna mot marken och slutna ögon.
- Grafik 2D: En portal öppnas vid frånkoppling. Hjälten landar på rumpan, griper kanten och försvinner ner i Valvet. Hjälmen studsar efter.
- UI, Nätverk: Kartans huvud visar hur hjälten lägger utrustningen över axeln och rullar ut en karta. Samma pose visas i världen hos andra spelare när kartan är öppen.
### v357 · Lugn sittpose vid flikbyte (ChatGPT)
- Grafik 2D: Hjälten går ner i en stilla sittpose med slutna ögon och händerna vilande. Vapenutrustningen bärs på ryggen.
### v356 · Samma animation när spelaren stänger spelet (ChatGPT)
- UI: Avslut från spelet eller stängning av fliken visar täckningsanimationen hos spelare i samma zon. Flikbyte visar bortaposen.
### v355 · Borta- och frånkopplingsposer (ChatGPT)
- Grafik 2D: Hjälten sätter sig med telefonen när fliken döljs och nickar till efter en stund. När anslutningen försvinner visas en fallande signal och ett kort dammoln. Återkomst kan visas med en segergest.
### v354 · Mjuk trekvartsvy (ChatGPT)
- Grafik 2D: Hjälten behåller det runda ansiktet, båda ögonen och den lilla näsan när den springer åt sidan.
### v353 · Ny löpcykel för baskaraktären (ChatGPT)
- Grafik 2D: Tydliga kontakt-, frånskjuts- och luftfaser, böjda knän och armpendling. Vapengreppet hålls stabilt under löpning.
### v352 · Förfinad profil och ryggvy (ChatGPT)
- Grafik 2D: Hjälmen får en rundare baksida och ryggstycket ritas med mjuk skuggning. Ansiktet visas i profil vid löpning åt sidan med samma huvudstorlek.
### v351 · Riktat vapen- och sköldgrepp (ChatGPT)
- Grafik 2D: Vid vila och löpning följer vapnets vinkel blickens riktning. Skölden lyfts åt norr och ritas bakom bålen i ryggvyn. Ansikte och hjälm vrids lätt med vid löpning åt sidan. Angrepp och specialposer använder sina egna vinklar.
### v350 · Tydligare ryggvy för baskaraktären (ChatGPT)
- Grafik 2D: Hjälm och huva har en riktig baksida. Rustningen visar ryggstycket och skölden visar sina remmar bakifrån.
### v349 · Samma basfigur i specialposer (ChatGPT)
- Grafik 2D: Samma figur vid simning, besvärjelser, block, stun och frysning. Dodge återgår till låg undanglidning. Stabilare svärdsgrepp vid löpning, mjukare vändningar och skölden följer armen.
### v348 · Telefonposen finjusterad (ChatGPT)
- Grafik 2D: Hjälten lutar huvudet mot telefonen som hålls framför kroppen. Den andra handens pekfinger rör sig mot skärmen när spelaren skriver.
### v347 · Figurstilen från chattposen blir standard (ChatGPT)
- Grafik 2D: Hjältar använder stilen från chattposen i vanliga poser, vid rörelse och basattacker. Specialposer använder sina befintliga animationer.
### v346 · Synlig chattpose (ChatGPT)
- Grafik 2D: Chattstatus väljer figurtecknaren som har telefonposen. Armen lyfter telefonen och handen rör sig när spelaren skriver.
### v345 · Tydligare synk av chattstatus (ChatGPT)
- UI och nätverk: Publicera chattstatus vid rotation och fokusbyte. En telefonmarkör syns även när själva posen är skymd.
### v344 · Chattpose för hjälten (ChatGPT)
- Grafik 2D: Hjälten bär vapnet och eventuell sköld på ryggen i stående chatt. Telefon och skrivindikator visas även för andra spelare.
### v343 · Skicka-pil i stående chatt (ChatGPT)
- UI: Skrivfält och skicka-pil ligger på samma rad. Knappen använder samma formulär som tangentbordets Skicka.
### v342 · Kanalmeny i stående chatt (ChatGPT)
- UI: Kanalvalet öppnas via en knapp i rubriken. Den vanliga väljaren är dold i stående chatt.
### v341 · Kompakt skrivrad på mobil (ChatGPT)
- UI: Kanalväljaren flyttas till chatthuvudet. Skrivfält och Skicka ligger på samma rad vid tangentbordet.
### v340 · Stående iPhone-chatt (ChatGPT)
- UI: Chatten följer enhetens orientering även med öppet tangentbord. Skrivfältet följer den synliga ytan och rotationspåminnelsen döljs när chatten visas.
### v339 · Stående mobilchatt (ChatGPT)
- UI: Vrid telefonen till stående för chatt på hela skärmen. Vrid tillbaka för spelvyn. Mat och ult flyttas upp längs stridsbågen och ger plats åt chatten i mitten.
### v338 · Förfinad stridsbåge (ChatGPT)
- UI: Mobilens tidigare båge är tillbaka med Dodge och Parera i en innerbåge närmare attack. Mat och rasförmåga har egna knappar igen.
### v337 · Kompakt actionbar på mobil (ChatGPT)
- UI: Parera och Dodge sitter bredvid attack. Förmågorna ligger på en rad och mat och rasförmåga öppnas med prickknappen. Datorns actionbar använder samma layout som tidigare.
### v336 · Menykategorier på mobil (ChatGPT)
- UI: Genvägar visas direkt. Övriga grupper väljs med fasta kategoriknappar på pekskärmar i mobilstorlek. På dator visas grupperna i samma flöde som tidigare.

### v335 · Uppdateringskontroll under spel (ChatGPT)
- UI: Synliga spelsessioner läser den publicerade versionsfilen ungefär en gång i minuten. Uppdateringsrutan använder sina befintliga pauser för strid och uppskjutning.

### v334 · Huvudmenyn på mobil (ChatGPT)
- UI: Huvudmenyn får kompaktare genvägar, plats för längre etiketter och en fast rubrik med stängknapp vid scroll. Liggande läge får ikoner bredvid etiketterna.

### v333 · Mobilanpassad utrustningspanel (ChatGPT)
- UI: Karaktären och alla utrustningsplatser ryms i den fasta vänsterpanelen på korta skärmar. Utrustningsplatserna visas som ikoner i mobilvyn.
- Skada, försvar, liv, mana och PvP-motstånd visas under karaktären.

### v332 · Basattack utan sikte för casters + Mage valbar (Claude)
- Basattacken för range-klasser (Priest, Mage m.fl.) har inget sikte längre: tryck/håll som närstrid, den skjuter projektiler mot närmaste fiende som förut. Gäller knapp, tangent J, handkontroll och mus.
- Mage finns i karaktärslistan igen (Paladin, Warrior, Rogue, Priest, Mage).

### v331 · Detaljrikare miljöer i tre zoner (ChatGPT)
- Grafik 2D: Kronstad får fasad gatsten och skiffertak, Glödängarna får jordskiftningar, grus och torra tuvor, och Dimmyren får mossmark, våtfläckar och strandkanter.
- Markmaterial återanvänds från små canvastexturer. Syntaxkontroll och renderingsprov med simulerad canvas godkända.

Den nyaste posten ligger överst och följer den här mallen:

```
### v330 · Botar genom väggar i raiderna (Claude)
- botMove: när både steget och sidostegen var blockerade flyttades boten ändå – rakt in i/genom väggen. Nu flyttas den bara så om den redan sitter fast i en vägg (för att komma loss).
- Botar som hamnar långt efter teleporteras till en ledig plats nära spelaren, aldrig in i en vägg.
- Väggskyddet i raiderna kollar också att platsen går att nå från rummet (flood fill), och vid fel flyttas boten till en ledig plats nära spelaren.

### v329 · Raidessens + platsuppgradering från föremålet (Claude)
- Nytt material Raidessens. En gång per boss och vecka: Gravvaktaren, Frostdrottningen och Själaslukaren 10, Ärkedemonen 20, Nidhögg 25. Svårighetsgrad ×1 / ×1,5 / ×2.
- Platsuppgraderingen kostar nu Raidessens istället för valvorber: nivå 0–19 kostar 1, 20–39 kostar 2, 40–49 kostar 3 (90 per plats, ~810 totalt ≈ 3 månader på Normal). Lyckas alltid. Max +12,5 % som förut. Nivån sitter på platsen.
- Trycker du på ett föremål du har på dig i B eller C visas platsnivå, nästa nivå, kostnad och en Uppgradera-knapp.

### v328 · Nidhögg-rework (Claude)
- HP ca 400k på Normal (DRP.hp 117647 × 3,4). Ingen skalning.
- Fast skada genom rustning (gvHurt, ×2,5 vid raseri, × svårighetsgrad): klor tank 100–150 / övriga 180–250 (+20 %/stack), eldring 300–400, eldandning 500–600, istapp 280–360, pentagram 60–90/tick, slime 30–50/tick, eldspår 40–60/tick.
- Luftfaser: dödas alla drakungar innan hon landar blir hon omtöcknad i 8 s (inga attacker, +25 % skada, stjärnor runt huvudet). Klienter rapporterar via 'drac'.
- Död: vid 3–7 % HP skriker hon, flyger ostadigt mot mitten, störtar – varningsring (r 230), nedslag 300–400 skada, sedan dör hon. Liket ligger kvar och tonar bort i glöd och aska.
- Botar: väjer för eldandning, eldspår, slime, pentagramlinjer och nedslaget; bryter loss förstenad spelare; slår drakungar i luften; tankbyte vid 4 stackar (två tankbotar, eller spelartank + tankbot).
- Animationer: lyft (huk, damm-chockvåg, skak), landning (dammring, skak, squash, VRÅÅL), eldandning (glöd i bröst/hals, rök ur näsan), klor (3 orange klomärken + litet skak), idle-rök.
- Snyggare drake: skuggning/ljus på kroppsdelar, gradient på vingar med ådror, fjäll, pulserande bröstglöd, större ögonglöd, tänder.

### v327 – Claude
- Ljuspölen ligger kvar i 6 s (förr 3 s); tidsringen krymper över hela tiden.

### v326 – Claude
- Fix: andras ljuspölar försvann direkt hos mottagaren (t0 tog en gammal tidsstämpel från när lyssnaren registrerades). Nu syns de i 3 s och kan tas.
- Räckviddsringen vid siktning borttagen helt (Robin 15:53).

### v325 – Claude
- Andra spelare ser healsiktet exakt som den som kastar: samma gröna ring med stigande plustecken (drawPlusRing) och den streckade bågen från kastaren, tonas ut under 0,9 s efter släppet. Pelare/ljus vid träff (hlBurst5) och armposen delades redan.

### v324 – Claude
- Den gröna healringen från v323 borttagen. Den gamla blå räckviddsringen vid siktning ritas nu som en hel cirkel (förr halv höjd) så den visar verklig räckvidd åt alla håll – gäller alla siktade förmågor.

### v323 – Claude
- Medan man siktar en heal ritas en streckad grön ring runt en själv med healens räckvidd.
- När man släpper en siktad heal syns den gröna siktcirkeln hos andra spelare en kort stund ('hvis' k:tc).
- Klickmarkeringen när man går med musen skickas inte längre till andra (fx-flagga nn; nätverkade fx hoppar över nn).

### v322 – Claude
- Läkeffekter delas: träffeffekten när en heal landar (hlBurst5 → 'hvis' k:hb) och den gröna cirkeln med stigande plustecken under läkning över tid (lk.ho) syns hos andra spelare.

### v321 – Claude
- Monsterliv synkas: var 0,4 s skickas liv för skadade lägermonster inom 1000 px ('mhp') när andra spelare är nära; mottagaren tar det lägsta värdet.

### v320 – Claude
- Läkmarkeringar delas: Försonings 10-s-zon ('hvis' k:fsz, ritas hos andra utan att läka – läkningen går som förut via heal-meddelanden) och Välsignelses ljuspelare ('hvis' k:vb) syns för alla i zonen. Ljuspölar delades redan.

### v319 – Claude
- Båten delas: den som sitter i båten skickar lk.bo=[båt, x, y i båten] (ingen simning, lk.sw tas bort). Andra placerar spelaren på sin egen (tidsstyrda) båt varje bildruta, så man ser varandra sitta i samma båt.

### v318 – Claude
- Delad världsbild för lägermonster (cid) i öppna världen: den vars spelare ett monster jagar skickar 'mpos' (~7/s: cid, x, y, liv, attack, avstånd) när andra spelare är inom 1800 px. Mottagare glider monstret dit, låter det vända sig mot den spelaren och visa attacker, och skapar det om det inte fanns lokalt (inom 1400 px). Jagas monstret av båda styr den som står närmast. Fjärrstyrningen släpper efter 1,5 s utan uppdatering.

### v317 – Claude
- Rullningen (shift/rullknappen) är nu en undanglidning som i boxning: 0,28 s, ingen volt – kroppen lutar in och sjunker, efterbilder längs vägen och blått skimmer under odödligheten (alla figurer med lk.rl, även bottar).
- Spelaren: 2 laddningar som laddas om på 4 s var (laddningsprickar under livsmätaren, blinkar rött om man trycker utan laddning), odödlig 0,25 s (förr 1 s), minsta mellanrum 0,3 s. 'Undvek!' + ljud när en träff missar under glidningen.

### v316 – Claude
- Siktad heal som träffar en kamrat direkt ger 5 % mana tillbaka bara var 2–5:e träff (slumpas på nytt varje gång).

### v315 – Claude
- Raidtopplistan: World first per boss (sätts en gång av gruppledaren vid första kill någonsin: namn, klasser, datum, tid, svårighet) och Flest kills (varje spelare räknar upp sig själv, topp 10 visas, 50 sparas). Fält wf och kc i raidlb/<boss>.

### v314 – Claude
- Ärkedemonens sal: dimman nertonad (GZTH.raid.fogA .5 → .16).
- Flygande texter (heal, skada, etiketter) staplas uppåt 16 px när de skulle hamna ovanpå en annan ny text (pop i 2-regler.js).
- Bottar (alla zoner) och spelaren (raider) flyttas tillbaka till senaste lediga plats om de hamnar i en vägg.

### v313 – Muse
- Avgrundsportens orber följer veckolåset: Morgrims 60 valvorber (40 + 20 utan dödsfall) delades ut vid varje död även när låset sa att bytet var taget. Rotorsak: orb-wrappern läste det lokala låset före avLoot() anropades, men avLoot kollar Firestore asynkront — fanns låset bara där hann orberna ut innan låset upptäcktes. Nu kollas låset (lokalt + Firestore) INNAN orberna delas ut och avLoot anropas först efter låsbeskedet, så föremål och orber aldrig kan tas isär. Läsfel = fail-open som avLoot.
- Verifiering: harness 12/12 PASS på fixen (buggen bevisad i ofixad bas: lås bara i Firestore gav 60 orber); browser-probe mot riktig kill-väg OK (första döden +60 orber + föremål, låst i Firestore 0 orber + meddelande). avLoot/föremåls-låset byte-identiskt; andra dungeons/raider orörda. (Byggd mot v305, ombaserad till v313 — v308–v312 var Claudes heal-räckvidder + raidtopplista.)

### v312 – Claude
- Raidtopplistan: klassavatar (porträtt ritat med klassens standardutrustning, rlbAvatar) + klass + nivå på varje rad; snabbaste kill visar små avatarer för gruppens klasser (fält cs). Nya poster sparar nivå (l).

### v311 – Claude
- Raidtopplistan räknar med bottar (Robin 13:51): bottarnas skada (botHitTarget på boss) och healerbottens läkning skickas in som egna rader (bot:1). Fix: stridsslut i raid upptäcktes inte (syntaxfel i rlbEnd), falska wipes vid fullt liv borttagna.

### v310 – Claude
- Raidtopplista (hela servern): per boss (Gravvaktaren, Frostdrottningen, Själaslukaren, Ärkedemonen, Nidhögg, Frostväktaren, Isvävaren, Isdrottningen) topp 10 snabbaste kill (gruppledaren skickar tid + namn + antal bottar + svårighet), mest skada/s och mest läkning/s (varje spelare skickar sitt eget). Firestore-samling raidlb/<boss> (täcks av befintliga regeln för delade samlingar).
- Spårning: raHit/drHit/hitMob(raid2-boss) för egen skada (ej bottar), läkning bara när man själv kastar (useAb, Försoning-tick, heal/botHeal/heal-emit). Strid startar vid första skada, slutar vid kill (kl-lista/drakens liv/mobb död) eller wipe (kastas).
- Pokalknapp under menyknappen vid minikartan + knapp i Hall of Fame.

### v309 – Claude
- Själaslukaren lägger inga eldringar under Blodsugningens 8 s; väntande nedslag tas bort när den börjar.

### v308 – Claude
- Resten av heal-räckvidderna 450 → 630 (+40 %) för alla healerklasser: allyheal (3-strid och castAb), gruppheals/healParty (Bön om läkning, Botgöring, nova), lowestAlly, gruppramens 'långt bort'-markering. HoT på vän via spAlly redan ×1,4.

### v307 – Claude
- Alla heals når 40 % längre: siktade heals (Heligt ljus 260→364, Försoning 260→364, övriga klassers HS_ALLY 450→630) och automatiska mål via spAlly (×1,4: Läkande ljus, Välsignelse, allyheal).

### v306 – Claude
- Ljuspöl räknas som miss: ingen mana tillbaka när någon (även healern) tar den. 5 % mana bara vid direkt träff på en kamrat.

### v305 – Claude
- Questgivarens pekare: gul bubbla med ? när ett uppdrag kan lämnas in, ! när det finns nya uppdrag, annars vanlig pratbubbla.

### v304 – Claude
- Egna muspekare på dator (CUR i 11-start.js, ritade på canvas): guldpil, svärd (monster), rött svärd (fiendespelare), hacka (malmåder), ört (blommor), hand med guldmynt (handlare/AH/kvartermästare m.fl.), pratbubbla med ! (questgivare/anslagstavla), pratbubbla (NPC), hand (kista), virvel (portal/dörr/waypoint), nyckel (bank), bok (lärare/förtrollerska/smed), grönt plus (kamrat när en heal är redo). Grå version när det är utom räckhåll. Hårkors när man siktar.
- Ljuspölen kan nu tas av healern själv också.

### v303 – Claude
- Missad siktad heal (alla klasser, allyAim) blir en gyllene ljuspöl i 3 s med sken uppåt och plustecken. Första kamrat (spelare/bott, ej healern, ej fiende) som går in får hela healen. Nät: 'hpool'/'hpoolt'. Bottar under 85 % liv går till närmaste pöl.
- Träffar en siktad heal en kamrat (direkt eller via pölen) får healern tillbaka 5 % av maxmana.
- Skölden ritas framför kroppen framifrån igen (shLate, som v292).

### v302 – Claude
- Vapen som pekar uppåt (stå still / springa upp-ner) lutar nu utåt från huvudet åt den sida handen är (42 % mer luta framifrån), så bladet inte hamnar framför ansiktet/hjälmen.

### v301 – Claude
- Alla närstridsvapen (svärd, dolk, yxa, klubba …) pekar uppåt när man springer upp/ner/snett, som i vila. Sköldändringarna är fortfarande borta.

### v300 – Claude
- Gryningsväktarens guldhjälm ritades bara med 4+ delar av legendariska setet (lk.set='l'). Nu räcker det att paladinen bär hjälmen ur setet (lk.dh, utan transmog på hjälmen).

### v299 – Claude
- Arenakämpen (datorstyrd motståndare) fick två livsmätare när den var skadad: den vanliga monstermätaren ritades också. Nu bara spelarmätaren under namnet (m.arb hoppas över i 5-grafik.js).

### v298 – Claude
- Robin 12:52: dagens ändringar av svärd/sköld (v287, v290, v292–v296) borttagna – vapen och sköld ritas som före idag. Allt annat (bossar, hjälm, heals) kvar.

### v297 – Claude
- Robin 12:51: sköld- och vapenändringarna v293–v296 återställda (tillbaka till v292: svärd uppåt vid löpning upp/ner, sköld framför kroppen framifrån, annars som förut).

### v296 – Claude
- Sköldarmen läggs i ett lugnt läge vid axeln när man springer (hand + armbåge glider dit, guppar mjukt), och skölden ritas vid handen igen — de följer varandra. Handen döljs bakom skölden medan den hålls stilla.

### v295 – Claude
- Löpning i alla 8 riktningar: närstridsvapnet pekar uppåt (som i vila) och skölden sitter vid axeln och guppar mjukt i alla riktningar. Skölden på närmsta sidan visas nästan full bredd från sidan (förr hopklämd), både stående och springande. Kontrollerat med film i alla 8 vinklar.

### v294 – Claude
- Sköldens gupp vid löpning neråt/uppåt mjukare: höjden jämnas ut (ref._shY), övergång mellan stå/springa glider (ref._shK) i stället för att hoppa, jämn sinusgupp.

### v293 – Claude
- När man springer rakt ner/upp sitter skölden fast vid axeln och guppar lite i takt med stegen i stället för att följa armsvingen in bakom kroppen.

### v292 – Claude
- Framifrån (vänd neråt) ritas skölden efter torson även när sköldarmen räknas som bortre arm, så den hamnar framför kroppen (shLate i drawHero2).

### v291 – Claude
- Snällt healsikte stramare: centreras bara på en annan spelare/bott inom cirkeln + 30 px (förr + 90), aldrig på en själv. Siktad heal utan någon där landar på markerad plats och träffar ingen (mana och nedkylning går åt, 'Ingen där'). Snabbtryck utan sikte väljer som förut automatiskt.

### v290 – Claude
- Närstridsvapen pekar uppåt även när man springer uppåt/snett uppåt (inte bara neråt). Bara åt sidan svingar det som förut.

### v289 – Claude
- Gryningsväktarens hjälm är nu en guldhjälm (dawnHelm): öppet ansikte, pannband med röd sten, näsbåge, kindskydd, vingar och solkam. Vingarna sitter på huvudets sidor och följer vridningen (cbRot): bortre vingen bakom kupolen, förkortas när den pekar mot/från en. Huvan finns kvar som alternativ (DWDEF.kind).

### v288 – Claude
- Gryningsväktarens huva: stålhjälm med visir syns innanför (ögonen lyser i visirspringan), rött foder runt öppningen, röd diamant i pannan och röda broderade band på sidorna och nertill.

### v287 – Claude
- Närstridsvapen pekar uppåt (som i vila, med lätt gungning) när man springer mot kameran (neråt/snett neråt). Åt sidan och uppåt som förut.

### v286 – Claude
- Gryningsväktarens (paladinens legendariska set) hjälm ritas som en egen huva: brunt tyg med guldkant, mörk spetsig ansiktsöppning, lysande ögon och en liten silvrig gryningssol (cbHat2-omslag).

### v285 – Claude
- Snällt healsikte: markerade heals (allyAim) och Försoning som inte träffar någon i cirkeln centreras på närmaste vän inom cirkeln + 90 px.
- Själaslukaren: eldnedslag flyttas minst 175 px från giftmoln, och nya giftmoln hamnar inte i elden (hkAway).

### v284 – Claude
- Alla raider (raid, raid2, drake): död spelare och bottar återuppstår inte medan en bosstrid pågår (raidFight()). När striden är över: spelaren efter 5 s, bottar som vanligt. Dör hela gruppen räknas striden som förlorad och alla återuppstår. Ersätter 2-minutersväntan.

### v283 – Claude
- Själaslukaren: blodpölar → eldområden (brinner 10 s, 250–350 vid nedslag, −3 %/s, bossen läker inte). Den vansinniga (spelare eller bott) undviker elden.

### v282 – Claude
- Själaslukarens Blodsugning: alla (spelare + bottar) bedövas 8 s och en stråle går från var och en till bossen i 8 s. Röd = har Giftblod (bossen läker inte, tar 8 %), grön = bossen läker 12 % av den personen. Giftblod syns för andra via lk.hkpb.

### v281 – Claude
- Själaslukaren (Robin 11:02–11:06): liv ~280 800 (RB[2].hp 13). Närstrid genom rustning: tank 90–140, andra 150–220, raseri ×1,4 snabbare. 10-minutersraseriet borttaget.
- Ringar → blodpölar: 250–350 vid nedslag, pölen ligger 10 s, −3 % liv/s och bossen läker lika mycket (nät 'hkph').
- Vansinne var 25 s på slumpad icke-tank (även bottar): röd och dubbelt så stor, slår närmaste kamrat 5 %/1,2 s. 4 ormyngel kryper dit, biter 20–40 och dör → giftmoln. 4 bett = bedövad 3 s och vansinnet slut. Vanliga ormyngel var 20 s borttagna.
- Smittat blod och Blodsugning gäller bottar. Bottar: hämtar Giftblod ur molnen, går ur pölar, håller avstånd från vansinniga, smittade går bort från gruppen.
- Sista måltiden: vid 3–7 % går han mot mitten och suger 2 %/s av alla utan Giftblod (hrEv 'hkm').

### v280 – Claude
- Frostdrottningen (Robin 06:55): liv ~240 000 (RB[1].hp 11,1). Närstrid genom rustning: tank 80–130, andra 130–200, raseri <30 % slår ×1,4 snabbare.
- Frysringar → isblock 12 s: står still, −5 % maxliv/s, 4 slag från kamrater krossar (spelare via slag, nätverk 'iceh'; bottar dps/healer går dit först, tanken bara om ingen annan kan). Syns för andra via lk.ice.
- Blizzard var 18–25 s: 4 vågor × 4 fallande isblock (skugga 1,4 s), 400–500 skada genom rustning + fastfrusen 3 s. Skickas som b.ao med '-bz' i id. Bottar träffas också och rullar undan.
- Hook raAoeHit(a,id) i raidens AoE-lösning (10-v11.js).
- Gravvaktaren + Frostdrottningen: vid 3–7 % liv går de mot mitten och dör där.

### v279 – Claude
- Gravvaktaren: vid slumpad 3–7 % liv slutar han slåss (ingen närstrid/ringar/virvelvind), vacklar mot raidens mitt och dör där. Skeletten kommer fram i mitten.

### v278 – Claude
- Ingen skalning av bossliv efter antal spelare: raidbossar (raSummon, gamla initBoss) och draken (drReset) har fast liv som för en full grupp.

### v277 – Claude
- Gravvaktaren: RB[0].hp 30 → 9,3. Fem spelare (Normal): ~200 900 liv i stället för 648 000 → ca 1,5–2 min med full grupp.

### v276 – Claude
- Gravvaktaren: virvelvind, ringar och närstrid gör nu sina angivna siffror (gvHurt i 10-v11.js fyller upp till full skada efter rustning). Parera/rulla/undvika/absorb gäller fortfarande, sköldvägg (dr) minskar.

### v275 – Claude
- Bottar rullar ut ur virvelvinden och raidringar (rullning 0,38 s, odödlig 0,9 s, cd 2,2 s, samma animation som spelaren).
- Bottar blockerar: 35 % chans (närstrid) / 20 % (caster) att blockera en träff, tar 30 % skada, cd 3 s, visar block-posen.

### v274 – Claude
- Bottar springer ut ur Gravvaktarens virvelvind (röda ringen) medan den laddas och snurrar, och går tillbaka efteråt.

### v273 – Claude
- Läkande ljus: nedkylning 2 s (förr 3 s).

### v272 – Claude
- Läkande ljus: 150 mana (fast kostnad). mpCost i 10-v11.js respekterar nu mpFix direkt (omslaget i 11-start.js kunde inte skriva över const).

### v271 – Claude
- Välsignelse: inget sikte, väljer automatiskt den allierade med lägst HP (eller valt mål). Gyllene ljuspelare från himlen pulserar 4 s över målet.
- Fix: mpCost-omslaget kastade fel (const) och stoppade resten av 11-start.js – nu i try.

### vNNN · ÅÅÅÅ-MM-DD · Vem
**Kategorier:** …
- Vad som ändrades (en rad per sak, skrivet för någon som inte var med)
- **Att veta:** sådant som påverkar andra (nya globala namn, sparade fält, saker som inte är klara)
**Filer:** …
```

### v270 · 2026-12-10 · Claude
**Kategorier:** Paladin, Förmågor
- Robin (05:32): **Läkande ljus** utan sikte (tryck = kastas direkt på den som behöver mest), studsar 15 % → 7 % → 3,5 % av livet, nedkylning 3 s, 230 mana (fast, `mpFix`, undantag från läkningstaket). Ligger ytterst i `abList`/`spBook`. Test: ingen sikte (`isAim` false), 230 mana dras, nedkylningen 3 s syns på knappen (siffra + mörkning).
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v269 · 2026-12-10 · Claude
**Kategorier:** Balans, Paladin
- Robin (05:28): Försoning sänkt – första läkningen **10 % av livet**, sedan 9,6 / 9,2 / 8,8 % (×0,958), totalt ≈ 37,6 % per kast (förut ≈ 92 %).
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v268 · 2026-12-10 · Claude
**Kategorier:** Förmågor, Paladin
- Robin (05:23): **Försoning** ligger kvar på marken i 10 s (`FSZ`, ritas som ljus ring med en båge som visar tiden kvar). Läker alla i ringen direkt och sedan var 3:e s (4 läkningar), varje läkning 4,2 % svagare än den förra (×0,958). Test: 24,5 → 23,5 → 22,5 → 21,5 % av livet vid 0, 3, 6, 9 s.
- Obs: varje läkning är lika stor som den gamla enkla läkningen, så totalt läker den nu ungefär 4 gånger så mycket.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v267 · 2026-12-10 · Claude
**Kategorier:** Raid, Boss
- Robin (05:15): **Gravvaktaren** (raidboss 0) omgjord:
  - Röda ringar: 220–320 skada (förut 85).
  - Närstrid: mot tank 70–120, mot andra 120–189 (spelare och bottar).
  - Själsstorm: var 13–24 s (slumpas, förut 24 s).
  - Raseri <30 %: går ×1,4 snabbare och slår ×1,4 oftare (ingen extra skada).
  - Mål: tank → den som gjort mest skada (`RTH`, spelare + bottar) → närmast; hån gäller 4–6 s.
  - **Virvelvind** (ny): var 15–23 s. Röd ring (r 170) växer i 3 s, sedan snurrar han 2 s och träffar alla i ringen 2 gånger för 430–529.
  - **Vid död**: faller sönder i 5 Gravskelett med 499 liv var.
- Test: ring 246, virvelvind 492 + 503 (två träffar), tank-boten fick 70–76 per slag, skeletten dök upp.
- Begränsning: virvelvinden och skeletten körs hos raidledaren (du när du spelar med bottar); andra spelare ser inte ringen än.
**Filer:** `js/10-v11.js`, `js/11-start.js`, `index.html`, `test.html`, `version.json`

### v266 · 2026-12-10 · Claude
**Kategorier:** Balans, Raid, Dungeon
- Robin (05:04): **ingen gruppskalning framöver.** Raid: `raSolo()` ger alltid skada ×1, rustning ×1 (förut ×2,5/×4 ensam, ×1,6/×2 två). Dungeon: `vdScale` räknar alltid med full grupp (n = 5) för bossarnas liv och skada (förut efter antal i gruppen, minst 3). Följd: ensam eller liten grupp får det tyngre i dungeons än förut – bossarna är byggda för 5.
**Filer:** `js/10-v11.js`, `js/11-start.js`, `index.html`, `test.html`, `version.json`

### v265 · 2026-12-10 · Claude
**Kategorier:** Raid, Bottar
- Robin (05:01): bottar räknas som **hela spelare** i raidens gruppstorlek (`raGrp`, förut 0,5). Med 2+ bottar gäller full grupp (skada ×1, rustning ×1).
**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v264 · 2026-12-10 · Claude
**Kategorier:** Raid, Bottar, Buggfix
- `raGrp()` räknade bottar bara via `peers` (z==='raid'), där de ofta saknades → raiden trodde att du var ensam och gav bossen solo-skalning (skada ×2,5, rustning ×4). Nu räknas levande bottar direkt från `BOTS` (0,5 var). Med 3 bottar: grupp 2,5 → skada ×1,6, rustning ×2.
**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v263 · 2026-12-10 · Claude
**Kategorier:** Bottar
- Robin (04:50): DPS-bottar kan också vara **Mage** igen. Turordning: Rogue → Warrior → Paladin → Mage. Mage-boten använder det gamla kitet (Eldklot, Frostnova …) och står på avstånd. Test: fyra DPS-bottar, en av varje, inga ritfel.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v262 · 2026-12-10 · Claude
**Kategorier:** Balans, Mana
- Robin (04:48): healer-paladinen gick OOM på 3–4 läkningar. Manakostnaden staplades (nivåskalning × min procentomräkning v225 × läkning ×1,25): Läkande ljus kostade 109 av 630 mana (17 %). Nu har läkande förmågor (alla klasser) ett tak: **högst 7 % av maxmanan**, Heligt ljus 4 %, Försoning och Hymn 10 %.
- Paladin Helig 60 (630 mana): Läkande ljus 109 → 44, Heligt ljus 32 → 25.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v261 · 2026-12-10 · Claude
**Kategorier:** 3D, Städning
- Robin (04:46): **3D-versionen är borttagen.** Bort: `js/14-stad3d.js`, `js/15-zon3d.js`, `zon.html`, `startby.html`, `startby/` (GLB-modeller, rig, zon.js), `studio.html`, `exempel-boss.glb`, `tests/startby.test.js`, och script-taggarna i `index.html`/`test.html`. `js/spell-motion.js` är kvar (används av 2D). Kod i övriga filer som pratade med 3D var redan skyddad med `typeof`-kontroller.
- Test: stad → Träsket (bottar, gå) → Urskogen → raid → stad: inga sidfel, inga ritfel, inga iframes.
- Filerna finns kvar i Git-historiken (före den här versionen) om 3D ska tillbaka.
**Filer:** se ovan + `js/10-v11.js` (BUILD), `version.json`

### v260 · 2026-12-10 · Claude
**Kategorier:** 2D, Grafik, Raid
- Robin (04:43, vi kör 2D): i 2D vände sig alla monster mot spelaren (`P.x<m.x` i `drawMob`, `drawDragon`, `urQuad`, `urBird`, pose-ritningen, `f=atan2(P…)` i MHU-figurerna). Ny `faceX(m)/faceY(m)` i `js/1-grund.js`: använder monstrets mål `m.tgx/tgy` (satt av threat-systemet v245, t.ex. tank-boten) när det finns, annars spelaren. Raidbossarna får `tgx/tgy` från sitt mål i `raTick`.
- Test: Gravvaktaren mellan tank-boten (vänster) och mig (höger) tittar vänster mot tanken.
**Filer:** `js/1-grund.js`, `js/5-grafik.js`, `js/10-v11.js`, `js/11-start.js`, `index.html`, `test.html`, `version.json`

### v259 · 2026-12-10 · Claude
**Kategorier:** Raid, 3D, Bottar
- Robin (04:41): Gravvaktaren snurrade efter healern. I 3D vände sig monster mot spelaren när de träffas/attackerar (`startby/zon.js` rad ~445). Raidbossar skickar nu `f` (vinkel mot sitt mål) och `fb:1` (`raFace` i `js/15-zon3d.js`), och zon.js använder den vinkeln för dem (som för Nidhögg). `zon.js?v` höjd.
- Raidbossen **slår tank-boten** synligt: närstrid var 1,6 s med båge och utfall, skada efter roll (tank ×0,6). Förut slog den bara spelaren.
- Test: Gravvaktaren mot tank-bot: 4 slag på ~6 s, vinkeln = riktningen mot tank-boten (−2,31).
**Filer:** `js/11-start.js`, `js/15-zon3d.js`, `startby/zon.js`, `zon.html`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v258 · 2026-12-10 · Claude
**Kategorier:** Raid, Bottar, Buggfix
- Robin (04:36): Gravvaktaren gick fortfarande på healern. Bottarna föll ibland ur raidens spelarlista (`raPlayers`/`raidPlayers` letar bara i `peers` med `z==='raid'`), och just den bildrutan valde bossen närmaste = du. Nu läggs bottarna alltid till direkt från `BOTS` i raiden. Den gamla raidkoden (`raidUpdate` i `js/2-regler.js`) väljer också tank nu.
- Test: Gravvaktaren framkallad med healer + tank-bot + DPS-bot, mål mätt var 0,1 s i 8,5 s: tank-boten 85 av 85 gånger.
**Filer:** `js/10-v11.js`, `js/2-regler.js`, `index.html`, `test.html`, `version.json`

### v257 · 2026-12-10 · Claude
**Kategorier:** Raid, Threat
- Robin (04:33): Gravvaktaren (raidboss 0) sprang direkt mot healern. Raidbossarna (`raLead`) använde ingen threat alls – de valde **närmaste spelare** (bara hån kunde ändra). Nu väljer de en **tank** (spelare med tankroll eller tank-bot) inom 900 px; annars närmaste som förut; hån gäller fortfarande. `raPlayers()` skickar nu med roll (`ro`) för dig, andra spelare och bottar. Test: i raiden listas du som heal och tank-boten som tank.
**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v256 · 2026-12-10 · Claude
**Kategorier:** Threat, Bottar
- Robin (04:24): monstret vände sig mot healern direkt. Regeln från v245 ("ett monster som ingen slagit går på healern") gällde även med en tank i gruppen. Nu går ett nytt monster först på **tank-boten** (inom 700 px, 20 threat) eller på dig om du är tank; healern får det bara om gruppen saknar tank. Test (Träsket, healer + tank-bot + DPS-bot): monstrets mål blev tank-boten, healern 0 threat.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v255 · 2026-12-10 · Claude
**Kategorier:** Buggfix, Bottar
- Robin (04:21): bilden frös när DPS-bottar kallats (spelet gick men ritades inte). Mitt fel i v253: bottarnas utseende använde rustnings-/vapennamn som inte finns (`Läder`, `Tvåhandssvärd`, `Dolkar`, `Hammare`) → `torso()` fick färgen `undefined` och ritningen kraschade varje bildruta. Nu giltiga namn (`Läderrustning`/`Dolk`, `Brynja`/`Yxa`, `Pansar`/`Klubba` + sköld). Test: fyra bottar, inga ritfel, figurerna syns.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v254 · 2026-12-10 · Claude
**Kategorier:** Mobil, Buggfix
- Robin (04:19): kunde inte gå efter att ha kallat på bottar. Gruppramen `#partyF` (fast, z 30, top 215) växte med 5 rader över vänstra sidan där man drar spaken och fångade trycken. På pekskärm (`pointer:coarse`) är ramen nu `pointer-events:none` och kompaktare (132 px bred). Test: tryck mitt på ramen går igenom till spelytan (`#cv`). Att välja vän genom att trycka på ramen går inte på mobil; läkningar väljer den som behöver det mest.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v253 · 2026-12-10 · Claude
**Kategorier:** Bottar
- Robin (04:15): DPS-bottar var alltid Mage. Nu turas de om: **Rogue → Warrior → Paladin** (`botAdd` lindad, `BOTDEF.dps` byts tillfälligt). Egna närstridskit i `botAbKit` (Rogue: Ryggstöt/Klingstorm/Njurstöt, Warrior: Slag/Dödsstöt/Åskknall, Paladin: Slag/Gudomlig storm/Domens slag).
- Närstridsavstånd: DPS-bottar som inte är Mage ställer sig 40 + monstrets radie från målet (`js/10-v11.js`), och går till ryggen på nära håll (`js/11-start.js` v245-positionen).
- Test: två DPS-bottar (Rogue, Warrior) gick till 51 px och gjorde ~2 400 skada var på 4 s.
**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v252 · 2026-12-10 · Claude
**Kategorier:** Threat, Buggfix
- Robin (04:12): tank-boten fick inte aggro, healern hade allt. Orsak: `thrHealOut` (v245) gav **varje** monster i strid halva läkningen som threat (delat med 3 först vid >6 monster). Bottar ligger i `peers`, så varje läkning på tank-boten gav +50 % av läkningen i threat på alla monster samtidigt, medan tanken bara byggde threat på det monster den slog.
- Nu: läkningens threat (×0,5) **delas på antalet monster i strid** inom 600, och halveras för healer-rollen. Test: 1000 läkt, 1 monster → 250 threat.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v251 · 2026-12-10 · Muse
**Kategorier:** Grafik 2D, Strid, Balans, Innehåll
- Spelleffekter för paladin: Heligt ljus/Läkande hand får gyllene pelare + ring + partiklar, Läkande ljus ring vid studsmål, Helig sköld gyllene bubbla, Välsignelse gröngyllene sken, Hämnande vrede gyllene vingar + gloria, Ljusbarriär ring + ljus, Ljusflöde svag gyllene aura.
- Simning + stun/freeze: hjälten simmar i djupt vatten (sänkt kropp, crawl), stun = cirklande guldstjärnor, freeze = snöflinga + frostdimma + stel pose.
- Världsboss-AoE med varning ("Eldstorm!" + röd cirkel 1,4 s innan smällen). Vildmarksmonster ropar på hjälp (upp till 3 närliggande, aldrig boss/rare/världsboss/arenabot/dummy/raid).
- Blå Rare mellan Uncommon och Epic (#38bdf8); dropprullar Legendary 1,2 % / Epic 6,8 % / Rare 10 %; gamla föremål oförändrade.
- Sikte på ranged-attacker: båge/stav kräver markmål, fällor kräver fiende i ringen. Boss-intro ("har vaknat!"), monster flyr under 20 % HP och enrage +30 %. Skademätaren throttlad till 250 ms.
- **Att veta:** del 6 hade 2 hunks i js/10-v11.js som handapplicerades mot v250 (ChatGPT:s bot-ändringar i samma fil) — verifierat med harness + probe. Öppna frågor till Robin: WBAO-slumpen (50 %) borttagen — tillbaka? Aim: fällor på tom mark? båge som kona? snabbtapp rakt fram vs närmaste fiende? mus-sikte? Items 44/43/48 + Skills 54 motsäger dagens system. Helig eld är prästens grund (klassbeskrivning lovar läkning spelarens version inte ger).
**Filer:** `js/1-grund.js`, `js/2-regler.js`, `js/3-strid.js`, `js/4-system.js`, `js/5-grafik.js`, `js/6-v5.js`, `js/7-v6.js`, `js/9-v10.js`, `js/10-v11.js`, `js/11-start.js`, `index.html`, `test.html`, `version.json`

### v250 · 2026-12-10 · ChatGPT
**Kategorier:** Strid
- Tankbotten kan ta hot i namngivna dungeons. Gruppbottarna prioriterar att gå ur fler skadliga markeringar före kast och attacker (nya `botHazards`/`botHazardSnapshot`, `m.tq` sätts till hånaren under Hån).
- **Att veta:** mergad via PR #2 (grenen `chatgpt/gruppbottar-hot-och-ringar`); ingen loggpost skrevs vid mergen — posten tillagd i efterhand från committen så att loggen är komplett.
**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v249 · 2026-12-10 · Muse
**Kategorier:** Strid, Grafik 2D, UI, Buggfix
- Föremålskort: runor syns nu ("Eldruna: ..."), döda "Legendarisk kraft"-rader och setbonusar borta, set ger utseende (4 delar) utan bonusar, döda jämförelsesiffror borta.
- Uppdrag: dagligt PvP-uppdrag räknar bara dagens vinster (snapshottar hero.pvpk); "Djupet kallar" klaras bara av Gravkungen på dung3 (dung5 säger "Askdrottningen är besegrad!").
- Fas B: boss/event-timer i HUD (#evTimer, närmaste händelse, klick öppnar Världsbossar), "Gå med i grupp" + "Res dit" i peer-menyn, minikarta/chatt/händelsebox flyttbara ("Flytta UI" i Inställningar).
- Tanken får talanger (Skydd-spec, samma poäng som spelaren) + Hån (tvingar monster inom 230 px att slå på tanken i 4 s) + Sköldvägg under 75 % liv.
- **Att veta:** v248 togs av ChatGPT (spell-animationer) — denna version är 249. ChatGPT:s spell-motion (spell-motion.js, playSpellMotion) bevarad. Tankfix-proben är tidskänslig (1500 ms väntan mot 2 s tick) — harness 70/70 + probdata (Hån flippar adds på 0,5 s) bevisar fixen. Öppna frågor till Robin: smedjans Uppgradera-flik ger ingen styrka; juvelerarens ädelstenar lovar stats de inte ger; ★ är ren hedersmarkering; "Res dit"-spärren säger "Inte i strid".
**Filer:** `js/2-regler.js`, `js/3-strid.js`, `js/9-v10.js`, `js/10-v11.js`, `js/11-start.js`, `js/12-hudfit.js`, `index.html`, `test.html`, `version.json`

### v248 · 2026-12-10 · ChatGPT
**Kategorier:** Grafik 2D, Strid
- Spelare och fiender har nya rörelser och grafiska effekter för spells och specialattacker (ny `js/spell-motion.js`, `playSpellMotion` + `lkFull`/`fixLook`-wrappare).
- **Att veta:** mergad via PR #1 (grenen `chatgpt/spell-och-monsteranimationer`); ingen loggpost skrevs vid mergen — posten tillagd i efterhand från committen så att loggen är komplett.
**Filer:** `js/spell-motion.js`, `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v247 · 2026-12-10 · Muse
**Kategorier:** Strid, Grafik 2D, Buggfix
- Gruppbottarna använder skills: tanken väljer förmågan som ger mest threat (Virvelvind, Chockvåg, Stridsrop), DPS:en mest damage (Eldklot, Frostnova), healern bästa healen (Bön om läkning, Ljusbrunn, Läkning, Helig eld).
- Skeletthästen är kraftigare (+17 % kropp), mindre huvud, ryttaren sitter i sadeln och vingarna är mindre och sitter vid axlarna.
- **Att veta:** bottarnas skada/threat stiger (Eldklot 2,3× mot grund 1,1×; Virvelvind 7,2×D threat mot 2,8×D) — direkt följd av Robins önskemål. Stridsrop-poängen är en uppskattning. Bön om läkning vinner nästan alltid så Ljusbrunn syns sällan. Otestat live på dungeon/raid-bossar. Claudes v245 Threat (målbyte 130 %) och v246 UTG-undvikande bevarade.
**Filer:** `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v246 · 2026-12-10 · Claude
**Kategorier:** Bottar, Strid
- **Bottarna undviker förvarningar** (Robin 02:20). Gäller alla förvarningar i `UTG` (cirklar, ringar, linjer, konor) som dungeonbossarna använder via `urTel`.
  - En bot som står i en förvarning går till närmaste säkra punkt (36 px marginal) i snabbare fart.
  - Bottarna väljer aldrig en stridsplats inne i en förvarning: `botMove` styrs om till en säker punkt.
  - Bottar som står kvar när förvarningen smäller tar skada (skalat efter botens liv, tanken ×0,6). Förut var de immuna.
  - Draken och raiden har egna system och påverkas inte.
- **Test:** en röd cirkel på tank-boten och en kon över DPS-boten. Båda var ute inom 0,4 s och tog ingen skada av smällen. En fryst bot i en cirkel tog 17 %.
- **Att veta:** nya globala `urEscape`, `urDangerAt`, `urSafeSpot`, `urDanger`. `botTick`, `botMove` och `urTick` är lindade. Skogens källa (`glade`) räknas inte som fara.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v245 · 2026-12-10 · Claude
**Kategorier:** Strid, Bottar, Balans
- **Threat och roller** (Robin 02:06):
  - Tanken gör 3× threat (tank-boten 4×), DPS 1× och healer 0,6× på sin skada.
  - Att ta över ett monster kräver nu 130 % av nuvarande måls threat (förut 110 %), så det är svårt men möjligt för en DPS att gå om tanken.
  - Läkning på andra (helning, HoT, sköld) ger threat (0,5 × läkt). Förut gav bara läkning på en själv threat.
  - Ett monster som ingen har slagit går på healern om det finns en nära.
- **Bossar, elites och rares slår olika per roll:** tanken tar ×0,6. Alla andra tar ×1,4, och om gruppen har en tank och du ändå har aggro tar ett slag minst ca 22 % av livet (elite 14 %). Mätt: rogue nv 60 dör på ~5 bossslag med tank i gruppen och ~20 solo. Solo har inget golv, så dungeons utan full grupp går fortfarande.
- **Ryggträff:** +25 % skada mot boss, elite eller rare när du eller en bot står bakom den (mer än 120° från dit den tittar). "Ryggträff +25 %" syns som text högst var 2,2 s. Gäller inte DoT.
- **Bottar:**
  - Monster slår nu på bottarna efter threat; förut slog de bara på spelaren.
  - Bottarnas skada räknas inte längre som spelarens threat.
  - Tank-boten håller sig mellan gruppen och bossen så att bossen vänds bort, och använder Hån när någon annan har bossen.
  - DPS-bottarna går till bossens rygg.
  - Healer-bottar får threat i strid.
- **Test:** grupp med tank-, healer- och DPS-bot mot en boss. Bossen bytte till tank-boten och höll sig där (2 797 mot DPS 1 712 threat). DPS-boten stod i ryggen hela tiden. Tanken tog ~5–6 % per slag och healern läkte. Inga fel.
- **Att veta:** nya fält `m.bth` (bottarnas threat), `m.tq` (valt mål), `m.tgx/tgy` (dit bossen tittar), `m.tauntB/tauntBT`. Nya globala: `isBig`, `backMul`, `thrPickAll`, `grpHasTank`, `thrHealOut`. Raidbossar (`raidb`) och draken har kvar sina egna system, men ryggträff gäller dem om `tgx` finns.
**Filer:** js/11-start.js, js/10-v11.js (thrPick 1,1 → 1,3 + BUILD), index.html, test.html, version.json

### v244 · 2026-12-10 · Claude
**Kategorier:** Grafik, Strid
- **Siktesmarkören ser olika ut per förmåga** (Robin 01:55). Färgen kommer från förmågans element.
  - Läkning (vän-cirklar, Försoning, Ljusbrunn, Bön om läkning m.fl.): grön cirkel med guldgrön yta och gröna plustecken som stiger.
  - Markmål mot fiende: ett roterande sikte.
  - Markytor och språng: en runcirkel med ekrar (språng får en pil).
  - Bågen från spelaren till siktet har samma färg.
- **Kastad läkning på marken** lämnar ett grönt sken med plustecken i ca 1 s.
- **Siktet börjar på spelaren** (Robin): läkning, markmål och ytor startar under dig och dras ut därifrån. Släpper du utan att dra kastas det där du står (läkning → dig eller den som har det värst nära dig, markmål → närmaste fiende vid dig). Språng, teleport, mur, Storma och riktningskonor börjar fortfarande framför dig. Gäller touch och handkontroll; på PC följer siktet musen som förut.
- **Att veta:** nya globala `aimHome`, `aimMark`, `aimIsHeal`, `drawPlusRing`, `HGL`. 6-v5.js ropar `aimMark` i v5World och faller tillbaka på den gamla cirkeln om den saknas.
**Filer:** js/6-v5.js, js/7-v6.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v243 · 2026-12-10 · Claude
**Kategorier:** Strid, Klasser, Grafik
- **Håll och släpp för fler förmågor** (Robins punkt 6):
  - Vän-förmågor siktar en cirkel på en vän, precis som Heligt ljus: Helande ström, Förnyelse, Kraftord: Barriär, Kedjeläkning, Läkande hand, Välsignelse, Helig sköld och Läkande ljus (där väljer man vem studsen börjar på).
  - Ett snabbtryck utan sikte, eller ingen i cirkeln, ger samma automatiska val som förut: den som behöver det mest.
  - Fiende-förmågor får markmål: Storma, Exekvera, Sköldslag (krigare), Blind, Njurstöt, Garrott, Ryggstöt, Smygattack (rogue), Sinnesplåga, Smärta (präst) och Domens slag (paladin). Dolkkast får en riktning (kona).
  - Storma och Exekvera följer nu det siktade målet; förut valde de alltid närmaste fiende. Närstridsförmågor säger "För långt bort" i stället för att träffa någon långt bort, och då dras ingen mana eller nedkylning.
  - Självcentrerade förmågor (ringar, rop, buffar) är oförändrade.
- **Aggro-prioritet i Heligt ljus** (Robin #67): den som har aggro från monster (`m.tk`) eller står nära en PvP-motståndare går före, om ingen annan i cirkeln har minst 25 procentenheter mindre liv. Den som har fullt liv väljs bara om ingen annan finns. Gäller alla vän-förmågor med cirkel.
- **Försoning-animation:** en gyllene runring med roterande kors och ljuskorn som dras mot mitten, och en ljuspelare på varje läkt. Skickas som `lk.fz`, så andra ser den.
- **Ljusflöde** (helarspecens 4:e talang, Robin 01:49): +15 % manaåterhämtning per rank utöver +12 % läkning. Helig paladin på nivå 60 med 3/3 går från +60 % till +105 % manaåterhämtning.
- **Test:** aggro-prioriteten med påhittade vänner (utan aggro → lägst liv; A med aggro 60 % före B 45 %; B 30 % före A), Storma mot ett siktat mål långt bort (inte närmaste), Ljusflöde-mana och Försoning-ringen i test.html. Inga fel i konsolen.
- **Att veta:** `HS_ALLY` och `HS_FOE` (i v234-blocket) styr vilka förmågor som siktar. Nya globala: `FZ`, `forsStart`, `drawFors`. `castAb` är lindad (markmål + räckvidd). Försoning-ringen ritas på marken (v5Floor), som Konsekrering.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v242 · 2026-12-10 · Claude
**Kategorier:** Grafik, Buggfix
- **Sken på gearet efter platsnivå** (Robins punkt 3): varje synlig plats (vapen, hjälm, axlar, rustning, handskar, stövlar, mantel) lyser efter sin platsnivå i `hero.vu`. Nivå 1–10 ger steg 1, 11–20 steg 2 och så vidare till 41–50, steg 5. Färgerna går vit → grön → blå → lila → guld, och skenet blir starkare och pulserar mer för varje steg. Vapnet får dessutom ljus och gnistor från steg 2. Skenet ersätter det gamla skenet efter raritet (föremål har inga stats längre). Det stängs av med "låga effekter".
- **Monster börjar inte angripa dig ombord** (ChatGPT #83): ombord är du onåbar redan i monstrens målval. Monstret aggrar inte, gör ingen utfallsrörelse och går hem. Debuffar och timers tickar som vanligt.
- **Test:** en figur ritad på egen canvas för steg 0–5 (bild i chatten med Robin). `fixLook` släpper igenom `gv`, så andra spelare ser skenet. Ombord: aggro 0, ingen utfallsrörelse, inget tappat liv. Iland anfaller samma monster som vanligt.
- **Att veta:** nytt fält `lk.gv` (7 siffror 0–5) i utseendet, sätts av `look()`. `lk.gl` betyder nu "platsen lyser". Nya globala: `VG_C`, `VG_S`, `vgTier`, `vgKey`. `recalc` uppdaterar LK/LKF när en platsnivå byter steg. `?v=` för 11-start.js stod kvar på 214 sedan länge och är nu 242, så mobiler inte kör en gammal cachad fil.
**Filer:** js/11-start.js (block i slutet + ombordvakten), js/10-v11.js (GW i drawHero2/drawHero2Old, stövlar, mantel, vapenljus, BUILD), index.html, test.html, version.json

### v241 · 2026-12-10 · Claude
**Kategorier:** Värld, Buggfix
- **Skytteln går medurs runt hela världen** (#70 p.2): Dammen → Glödängarna → Rimdalen → Eldfjället → Molntopparna → Djupviken → Sandhavet → Dimmyren → Brandgapet → Glödängarna → Dammen. Den stannar 8 s vid Dammen och vid varje zons centrum (Isborgen hoppas över; Färjan går dit). Ett varv tar ca 8 min 20 s.
- **En brygga vid Dammen** (#70 p.1): den gamla hamnbassängen vid x 20–26 och kanalen längs södra kanten är borta. Nu finns en enda kanal: Dammen rakt söderut, sedan västerut till södra öppningen vid x=36. Den motsvarar Glödängarnas x=105, så båten korsar kanten utan hopp. Tidigare lämnade båten staden vid x=23 men dök upp vid 105, och i grannremsan syntes det som land. boatCarve är nu idempotent, så det blir alltid bara en bryggskylt per stopp, och delade stopp heter "Brygga · Färjan + Skytteln".
- **Vattenglapp** (#70 p.3): båtarna går i var sin fil (Färjan 1,2 rutor upp/vänster om kanalens mitt, Skytteln 1,2 ner/höger) och kan inte längre ligga ovanpå varandra; minsta avstånd är 115 px. Vid varje kurva och varje stopp ute i världen finns en rund bassäng (r≈3,4). Facklor i kanalen tas bort, och waypoints, läger, noder och kistor flyttas till torrt. Kartändringar från molnet (zeApply) kan inte längre måla land över kanalen.
- **Test:** båda rutterna har mätts med båtens skrov (±0,7 ruta) var 0,25 s under ett helt varv genom hela pipelinen (getZone + postGen): 0 torra rutor. Alla tio kantkorsningar på Skytteln stämmer med kantmappningen. Jag åkte från Dammen till Glödängarnas centrum i test.html utan fel i konsolen.
- **Att veta:** `boatAt` är lindad i 1-grund.js (filförskjutningen), `boatClearCanal(Zn)` är ny, och `zeApply` är lindad. Kanalen genom zonernas centrum gör fortfarande att man spawnar i grunt vatten där (#69).
**Filer:** js/1-grund.js, js/10-v11.js (båtdelen + BUILD), index.html, test.html, version.json

### v240 · 2026-12-10 · ChatGPT
**Kategorier:** Buggfix, Innehåll
- Sista bossen i Urskogen och övriga namngivna Normal-dungeons ger valvorber i den ordinarie bossbelöningen. Tidigare gav endast de äldre zonerna med dung-prefix valvorber genom dungeonbelöningen.
- **Att veta:** beloppet räknas med den befintliga dungeonformeln. Raidens separata veckobelöning ligger kvar. Testat i Isgrottan och Urskogen samt kontrollerat att raidbossen inte får en extra dungeonbelöning.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v239 · 2026-12-10 · Claude
**Kategorier:** Båt, Buggfix
- #70 punkt 4: ombord (`P.boat`) tar spelaren ingen skada från monster (`hurtP` utan pvp) och monster släpper aggro (`m.aggro=0` före och efter `mobAI`). PvP-skada påverkas inte.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v238 · 2026-12-10 · ChatGPT
**Kategorier:** Buggfix
- Valvorber och platsnivåer bevaras när en hjälte läses in från en lokal eller molnsparfil. Tidigare försvann de två fälten i inläsningen.
- **Att veta:** saknade värden startar på noll. Rättningen läser värden som fortfarande finns i sparfilen. Spelvärden och belöningsnivåer ändras inte.
**Filer:** js/2-regler.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v237 · 2026-12-10 · Muse
**Kategorier:** Innehåll, Båten, Kanaler
- Robin (00:01, med karta): de gröna cirklarna ska vara stopp där båten stannar, den ska gå igenom ALLA stopp, och stoppet i Kronstad ska vara vid Dammen. Dessutom: båten gled på marken på vissa ställen och "teleporterade" sig på andra.
- **Färjan stannar nu vid varje zons centrum (105,105)** — 20 ben kant↔centrum (in-ben dw=0, ut-ben dw=8), alla ben axelparallella så kanalen korsar kantbandet vinkelrätt vid k=c. Slingan himmel→sjunken→oken→trask→helv→aska→frost→vulkan→borg→vulkan, cykel ~528 s. Eldfjället besöks två gånger per varv (Isborgen är återvändsgränd i WGR) — båten stannar bara en gång där, andra gången seglar den igenom centrum utan uppehåll.
- **Skytteln går till Dammen:** Dammen (51,64) → södra porten → Glödängarnas centrum → porten → Dammen. Uppehåll vid Dammen och vid Glödängarnas centrum (byte med Färjan). Cykel ~77 s. Ny kanal Dammen→porten i `boatCarve` (söder om arenan, undviker husen).
- **Kanal-glapp fixade (två mekanismer):** (1) kantbandet (`wEdgeBand`) skrev över diagonalernas kanal till land — nu korsar alla ben bandet vinkelrätt; (2) vägen centrum→grind (`wCarveGates` disk) skrev över kanalen — disken hoppar nu över kanalrutor (`Zn.canal.has`).
- **Teleport fixad:** båten ritas nu i grannremsan (`wNbDraw`, speglad position) när den korsar kanten, i stället för att försvinna vid gränsen. Båtens världsposition är kontinuerlig (bevisas i harnesset).
- **Portal-gard:** `update()`s portalcheck hoppar över ombord-passagerare (`!P.boat`) — båten seglar rakt genom centrumportalen i varje zon.
- **Bryggor bara vid stopp** (dw>0); Färjan + Skytteln delar Glödängarnas centrum — en brygga, skylt "Brygga · Färjan + Skytteln".
- **Att veta:** v230:s "centrum fritt" är upphävt av Robins karta — kanalen går genom centrum, så spawn/portalen/waypointen ligger vid kanalkanten (vatten, gångbart). Spelaren spawnar i grunt vatten. Claudes v223–v236 intakta (stat-system, klassfilter, håll-och-släpp heals, mana-regen S.mpr). v235 var reserverad för båtfixen men live hann till v236 — därför v237.
- **Verifiering (Baxter):** harness 279/279 PASS (byggaren levererade 274/279 — 4 fel hittade och fixade av Baxter: dubbelt uppehåll vid Eldfjället, uppehållsgräns i flyttal, wNbDraw-markör). Probe grön i webbläsaren: stopp vid alla 9 gröna cirklarna, Skytteln vid Dammen, ombord/färd/zonbyte ombord (aska→frost, hamnade INTE i stad), avstigning på land, touch. Båten i grannremsan bevisad visuellt (fokuserad kantprobe: speglad position skärm x=200, syns i remsan). Skärmbilder granskade (brygga, Dammen, färd, kant).
**Filer:** `js/1-grund.js`, `js/10-v11.js`, `js/4-system.js`, `index.html`, `test.html`, `version.json`

### v236 · 2026-12-10 · Claude
**Kategorier:** Balans, Mana
- Robin (00:30): en healer-paladin gick för snabbt OOM. Ny stat `S.mpr` läggs på manaåterhämtningen (`js/4-system.js`, `rg+(S.mpr||0)`):
  - Platsuppgradering ger upp till +25 % manaåterhämtning (alla platser på max), visas i panelen.
  - Healer-spec (`r:'heal'`) får +60 %.
- v235 är reserverad för Muse.
**Filer:** `js/11-start.js`, `js/4-system.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v234 · 2026-12-10 · Claude
**Kategorier:** Förmågor, Styrning
- Robin (00:14): **håll och släpp.** Heligt ljus blir en siktad enmålsläkning: håll in → cirkel (r 60, räckvidd 260) på dig eller en vän, släpp → läker den med lägst andel liv i cirkeln (9 % av livet), aldrig motståndare. Ingen i cirkeln → "Ingen vän i cirkeln". (Aggro som tiebreak är inte gjort än.)
- **Läkande ljus** blir `chainheal` med 3 studsar och `fseq` 20 % → 11 % → 4 % av livet; ljusbåge (`beam`) mellan målen. `js/10-v11.js` chainheal läser `ab.fseq`.
- **Försoning:** siktad ring (r 180, tidigare 120 runt dig), släpp → läker dig och vänner inom ringen.
- **Ljusbarriär** hade redan förhandsvisning av muren vid sikte på mobil.
- **PC:** håll in 1–5/Q för en siktförmåga → sikta med musen, släpp tangenten → kastas (gäller alla förmågor med sikte).
- Spellbokens texter uppdaterade (`spDesc`).
**Filer:** `js/11-start.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v233 · 2026-12-10 · Claude
**Kategorier:** Klasser
- Robin (00:05): bara **Paladin** (hybrid), **Warrior**, **Rogue** och **Priest** går att välja i Skapa hjälte. Övriga klasser får `CL[c].hidden=1` och filtreras bort i `picker()`. Befintliga hjältar av andra klasser finns kvar som de är (Robins val 1).
- Hoppade över v232 – Muse bygger den.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v231 · 2026-12-09 · Claude
**Kategorier:** Balans, Förmågor
- Robin (23:51): stora multiplikatorer komprimeras i `abList` och `spBook` (beskrivningarna följer med). Skada `m`: ≤150 % oförändrat, överskottet halveras (Domens slag 300→225 %, Pyroblast/Dödsstöt/Siktat skott/Kaosbult 400→275 %, Dödande skott 500→325 %, Gudomlig storm 250→200 %). Läkning `f` (andel av liv): ≤10 % oförändrat, överskottet halveras (Läkande ljus 35→22,5 %, Läkande hand 30→20 %, Försoning 25→17,5 %).
- Rangordningen mellan förmågor är densamma; bara toppen är lägre.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v230 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Grafik 2D
**Ändringar:**
- **Färjan — en större öppen träbåt seglar runt världen längs de lila linjerna:** Molntopparna → Sandhavet → Brandgapet → Glödängarna → Rimdalen → Isborgen → tillbaka till Molntopparna (~7,3 min/varv, 8 s uppehåll vid varje brygga). **Skytteln** går Kronstad ↔ Glödängarna (~107 s/cykel).
- **Kanal med vatten längs hela rutten** genom alla nio vildmarkszoner (5 rutor bred) + hamnbassäng i Kronstad (södra porten blir vattenport) + mynning i Glödängarnas norra kant. Kanalen i Eldfjället är vatten, inte lava. Läger/noder/kistor undviker kanalen; centrum/torg är fritt.
- **Gå ombord / gå iland:** gå fram till båten vid en brygga (skylt "Brygga · Färjan") — interact-knappen blir "Gå ombord på Färjan". Ombord åker man med (kan röra sig på däck ±30 px med joystick/tangenter). "Gå iland" sätter en på närmaste land.
- **Zonbyte ombord fungerar:** när båten passerar zonkanten följer passageraren med via travel() (wEdgeTick blockeras ombord så man aldrig bärs över utan båten).
- Båtens läge är deterministiskt (ren funktion av väggklockan, samma för alla klienter — ingen server-state); passagerare synkas via befintlig presence.
- Båten ritas uppifrån som öppen träbåt efter referensbilden (spetsig bog, plankdäck, bänkar, flagga, kölvatten), ~130×64 px.
**Att veta:**
- Båten var klar som v222 (mot v221), sedan v227 (mot v226) — men Claude pushade v223–v229 under tiden (stat-system, föremålskort, paragon/mana/PvP, legendariska krafter/setbonusar, setbonusar dolda, förmågeträd försvagade). Ombaserad mot live v229 som v230. Alla kod-hunks applicerades rent: v227:s set-döljning i js/3-strid.js ligger i andra regioner än båtens hunks i samma fil (verifierat: `if(it.set&&0)` och `if(0)pnlB.append(H3('Setbonus…` intakta i v230-trädet). v223–v229-markörer intakta (hero.vu, valvorber, statLines, paragon-noll, setbonusar borttagna/dolda, skNodes).
- Verifierad av Baxter mot live v229: harness 204/204, probe i headless Chrome: ombordstigning, färd 15 s (följer båten, d=30 px), zonbyte ombord aska→frost, avstigning på land, Skytteln i Kronstad (bassäng + ombord), touch. Skärmbilder granskade.
- Fyra fel hittades och fixades vid verifieringen: (1) Skyttelns aska-ben gick rakt förbi centrum (x=110, 141 kanalrutor inom 15 rutor från torget) — benen går nu öster om centrum (x=130) med start vid kanten (y=1). (2) boatTick läste joystick/tangenter fel (joy är null utan touch, keys är ett Set) så passageraren följde inte båten — nu samma mönster som update(). (3) Bryggskyltar visade "Brygga · undefined" (R.name → R.n). (4) Byggarens patch hade två felräknade hunk-headers + whitespace-fel i 10-v11.js hunk #4 (hand-mergad).
- Kronstads södra port är nu vatten — gående vadar ut genom den (5 rutor).
- Fiske/samla-kanaler bryts ombord (båten rör sig). Utloggning ombord spawnar vid sista landpositionen.
- Bryggan är visuell; man går/vadar från stranden till båten. Klockdrift mellan klienter ger liten båtoffset. update()s portal-koll saknar P.boat-skydd (närmaste portal 14–21 rutor från kanalen).
- Noterat vid ombaseringen: Claudes v223–v226 ändrade js/11-start.js fyra gånger utan att bumpen dess ?v= (står kvar på 214) — webbläsare får ny fil via max-age=600, men cache-nyckeln är inte tvingande.
**Filer:** js/1-grund.js, js/2-regler.js, js/3-strid.js, js/4-system.js, js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json

### v229 · 2026-12-09 · Claude
**Kategorier:** Balans, Förmågeträd
- Genomgång av alla 9 klasser (109 noder). Noder utan procent (sekunder, bedövning, murlängd, radie) ändrade fortfarande 12–50 %. Nu mäts den verkliga effekten vid full nivå och skalas så att inget värde ändras mer än 5 %. Kvar: manakostnad avrundas till hela mana (±1).
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v228 · 2026-12-09 · Claude
**Kategorier:** Balans, Förmågeträd
- Robin (23:45): alla noder i förmågeträden försvagade. `skNodes` lindas: procentnoder skalas så att full nivå ger högst 5 % totalt (t.ex. +10 %×5 → +1 % per poäng; +8 %×3 → +1,67 %). Övriga noder (sekunder, radie, rutor) ger totalt lika mycket som en poäng gav förut. Beskrivningarna visar de nya värdena.
- Test: paladin 60, "Helig kraft" 5/5 → skada ×1,05.
- Ej ändrat: Talanger (talR) och paragonträdet (PTREE) – fråga Robin.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v227 · 2026-12-09 · Claude
**Kategorier:** UI, Föremål
- Robin: setbonusar ska bort helt. Raden "Set: … (x/5 på dig) · 2 delar …" på föremålskortet och sektionen "Setbonus · x/8 på dig" visas inte längre; texten om set säger nu att set bara ger utseende.
**Filer:** `js/3-strid.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v226 · 2026-12-09 · Claude
**Kategorier:** Föremål, Balans
- Robin (23:39–23:40): **legendariska krafter** borttagna – `mkItem`/`mkSet` ger inga `pw`, och `pw` tas bort från väska, utrustning och bank vid inloggning (`begin`). Kopieras inte heller till de virtuella platsföremålen.
- **Setbonusar** borttagna: `activeSet()` ger `null`, `setCount()` ger `{}`. Test: 5 setdelar på paladin 60 ger samma HP/skada som utan.
- Kvar på föremål: utseende, elementeffekt (`fx`/`en`), PvP-motstånd på Gladiatorns.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v225 · 2026-12-09 · Claude
**Kategorier:** Balans, PvP
- Robin (23:37): alla level 60 ska vara lika starka tills platsuppgraderingen ger skillnad. `st()` räknar med `hero.par=0` – paragon ger ingen styrka (nivån finns kvar).
- Mana: förmågors kostnad räknas om till procent av maxmana (grundkostnad/500), läkningar ×1,25. Paladin 60: Heligt ljus 20→~30 mana, Ljusbarriär 55→~75.
- Blockering högst 30 %.
- PvP (`pvpCtx()`): läkningen avtar 1 % per 10 s strid (minst 40 %) utöver gamla −30 %; tankrollens bonus halveras (liv +10 %, försvar +7,5 %).
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v224 · 2026-12-09 · Claude
**Kategorier:** UI, Föremål
- Robin: väskan såg tråkig ut med "Inga stats …" i varje ruta. `statLines` visar nu kort: effekt (t.ex. Eld-effekt), Specialkraft, PvP-motstånd och "Platsnivå N".
- `isUpg` (▲): visas bara när föremålets plats är tom, eftersom föremål inte längre har stats att jämföra.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v223 · 2026-12-09 · Claude
**Kategorier:** Stats, Föremål, Ekonomi
- Robins beslut (#64, 23:26): **föremål ger inga stats.** `st()` räknar nu med en virtuell "normalgrej" per plats på spelarens level (Uncommon-nivå, `baseStats` × `RAR[1].m`). Riktiga föremål behåller utseende och specialeffekter (`fx`, `pw`, `en`, `imm`, PvP-motstånd). Föremålskorten visar "Inga stats …" (`statLines`).
- **Platsuppgradering:** `hero.vu[plats]` 0–50, varje nivå +0,25 % på platsens grundvärden (max +12,5 %). Kostnad `10+2·nivå` valvorber (~2950 per plats, ~26 500 totalt). Panel `vorb`, knapp överst i Smedjan.
- **Valvorber (`hero.vo`):** dungeon 10 (+5 utan dödsfall senaste 10 min, +3 inom tidsgränsen), raid (Morgrim) 40 (+20 utan dödsfall) en gång per vecka.
- Test level 30: skada 161→171, liv 736→770, försvar 290→326 vid max på alla platser.
- **Att veta:** gamla föremål raderas inte, de ger bara inga stats. PvE-balansen var gjord för gear – den behöver ses över (nya spelare blir starkare, fullt utrustade svagare). Hålls i `js/11-start.js`.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v221 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix
- Chatt-bilder v2: bild-URL:en skrivs inte längre ut i chatten — bara bilden visas (annan text står kvar, URL:en stryks ur renderingen; lagrad text orörd).
- Pratbubblan ovanför spelaren visar en liten miniatyr av bilden (max 64×64, överst i bubblan, texten under). Gäller både den egna hjälten och andra spelare (bild-URL:en skickas med i presence som `si`, valideras med samma regler som i loggen).
- Bilden i chatten är inte längre klickbar — ingen länk, ingen ny flik. v219:s scroll fungerar fortfarande (mushjulet scrollar loggen när chatten är öppen).
- **Att veta:** miniatyren dyker upp när bilden laddats klart; trasig bild ger ingen miniatyr (texten visas ändå). Loggen renderas om var 3:e s som förut.
**Filer:** index.html, test.html, version.json, js/3-strid.js, js/5-grafik.js, js/10-v11.js

### v220 · 2026-12-09 · Muse
**Kategorier:** UI, Chatt
- Bildlänkar i chatten visas som bilder: en URL som slutar på .png/.jpg/.jpeg/.gif/.webp renderas inline i chattloggen, under texten i samma meddelande. Klick på bilden öppnar den i full storlek i en ny flik.
- Detektering i renderChatLog (inte sändningen): bara http(s), max 2 bilder per meddelande, query-string/fragment fungerar, javascript:/data: blir aldrig bild. Texten står kvar som vanligt och renderas säkert som förut (ingen innerHTML).
- Bilden laddas med loading="lazy", max 100 % bred / 200 px hög, och trasiga länkar döljs automatiskt (onerror).
- **Att veta:** meddelanden är max 120 tecken så långa bild-URL:er får inte plats; loggen renderas om var 3:e sekund så bilden laddas om från cache (kan blinka vid långsam uppkoppling). På PC fick bilden pointer-events:auto — annars hade klicket gått igenom chattwidgeten till världen.
**Filer:** js/3-strid.js, index.html, test.html, js/10-v11.js (BUILD), version.json

### v219 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix
- Enter-hinten ("Enter"-pillen) låg nere i mitten av skärmen, halvt avklippt: det är tangenthinten `.kb` för chattknappen `#bChat`, och PC-regeln som flyttar hintar gäller bara `#pad`, så hinten behöll `left:50%/bottom:-9px` mot `.chw`. Nu ligger den i chattknappen direkt bredvid "Chatt" under textrutan, fullt synlig, på både PC och touch (touch visar ingen hint som förut).
- Chattloggen går nu att scrolla med mushjulet på PC när chatten är öppen: `#clog` får `pointer-events:auto` bara när formuläret är öppet. Stängd chatt = klick i världen går igenom som förut.
- **Att veta:** bara CSS i index.html/test.html + BUILD-bump; knappens funktion och chattkoden orörda. Loggen hoppar till botten vid nästa meddelande (befintligt beteende).
**Filer:** index.html, test.html, js/10-v11.js, version.json

### v218 · 2026-12-09 · Muse

**Kategorier:** Buggfix, Grafik 2D

- Dungeon-läger håller nu minst 4 rutor (192 px) avstånd från varandra, så monster står inte längre i klump på samma plats.
- Ny hjälpare `campSpot` i `genZone` (`js/1-grund.js`): samma slumpmässiga placering som förut, men en punkt som ligger för nära ett redan placerat läger avvisas. Tvåstegs-fallback (halverat avstånd, sedan ingen spacing) garanterar att alla 38 läger per dungeon fortfarande placeras.
- Bosslägret vid utgången respekteras automatiskt (det ligger redan i `Z.camps` när slumpläger placeras).
- Vildmarken orörd (samma anrop, ingen spacing där).

- **Att veta:** Rotorsaken var att `floorSpot` bara kollade avstånd från zonens mittpunkt — det fanns ingen min-avståndsregel mellan läger alls, så två läger kunde hamna 1 ruta (48 px) isär i trånga korridorer. Antal, nivåer, stats, droprates och spawnradie (900 px) är orörda. Decor/facklor i dungeons kan ha flyttat sig något (fler RNG-drag vid avvisningar), fortfarande deterministiskt per seed.

**Filer:** `js/1-grund.js`, `js/10-v11.js` (BUILD 218), `index.html`, `test.html`, `version.json`

### v217 · 2026-12-09 · Muse
**Kategorier:** Buggfix, UI
- Väskan stängs på riktigt: B, ✕ och Escape döljer nu panelen visuellt, inte bara i tillståndet.
- Rotorsak (bevisad i headless Chrome mot riktiga index.html): `.panel.bagPnl{display:flex}` (rad 359) har lika specificitet som `.panel[hidden]{display:none}` (rad 248) men ligger senare i filen, så döljregeln förlorade — panelen låg kvar synlig trots `pnlK=null` och `hidden=true`. C fungerade eftersom karaktärspanelen aldrig får `bagPnl`-klassen.
- Fix: `.panel[hidden],#chat[hidden]{display:none!important}` i `index.html` och `test.html`. Öppen väska oförändrad (`display:flex` kvar).
- **Att veta:** v215:s probe var grön för att den bara kollade tillstånd (`pnlK`/`hidden`), aldrig beräknad `display`. Andra fynd, ej fixat här: vid öppen duell-/handels-/gruppförfrågan (`miniK`) avfärdar B/✕ bara förfrågan, inte väskan; `#bBag` är `display:none` på PC så B är enda sättet att öppna väskan där.
**Filer:** index.html, test.html, version.json, js/10-v11.js

### v216 · 2026-12-09 · Muse
**Kategorier:** Buggfix, Grafik 2D
- Dungeon-monster poppar inte längre in som kluster: i dungeons tonas monster in över 0,8 s när de kommer in i ljuset runt spelaren, i stället för att dyka upp samtidigt mitt i mörkret.
- Rotorsak: campTick spawnar vid 900 px, men i dungeons syns bara ~340 px runt spelaren (mörkerhålet) — lägren ligger ~350 px isär, så flera monster korsar in i ljuset i samma tick. Mätt med riktig kod: 873 reveals och 8 kluster-ticks (max 4/tick) på 6 promenader i dung1/3/5.
- Zon-streaming är inte orsaken: nuvarande zon evictas aldrig (zoneKeep), monster lever i globala mobs-arrayen.
- Ingen balansändring: samma läger, antal, nivåer, stats, droprates, aggro och spawnradie.
- **Att veta:** fade gäller bara i dungeons (utanför: alfa 1). HP-bar/namnplatta tonas in tillsammans med figuren. Minikartans prickar tonas inte. Ej live-testat i webbläsaren.
**Filer:** js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json

### v215 · 2026-12-09 · Muse
**Kategorier:** Buggfix, UI
- Väskan går alltid att stänga med B och ✕, oavsett var fokus ligger (även i chatten).
- Uppdaterings-/patch-notes-rutan (#updBox) blockerar inte längre klick på spelet bakom den — bakgrunden släpper igenom klick, dialogen är fortfarande klickbar.
- Rotorsak 1 (bevisad live i headless Chrome): #updBox är en helskärms-overlay (z-index 80) som dyker upp vid varje versionsbyte och snor ✕-klicket — och döljer väskan bakom sig, så B verkade inte heller fungera.
- Rotorsak 2 (bevisad live): med chatten fokuserad skrevs 'b' i chatten och väskan blev kvar — B/I-grenen i capture-lyssnaren körs nu före fokus-grinden.
- **Att veta:** med väskan öppen stänger 'b'/'i' väskan i stället för att skrivas i chatten; med väskan stängd skrivs 'b' som vanligt i chatten. Live-test behövs: logga in med patch-notes-rutan uppe, B, ✕, chatten + B.
**Filer:** js/3-strid.js, js/10-v11.js, index.html, test.html, version.json

### v214 · 2026-12-09 · Muse
**Kategorier:** Strid, Buggfix, Teknik
- Ingen skada genom väggar längre: ny gemensam siktlinje-hjälpare `losClear(x0,y0,x1,y1)` i `js/1-grund.js` (samplar linjen var 12:e px mot `solidT`; diagonala vägghörn blockerar).
- Stormslag (`stormProc`) kedjar inte längre genom väggar — kedjan hoppar bara till mobbar med fri siktlinje från nuvarande kedjemob.
- Grindat: närstrid, `nearest()`/`nearPoint()` (målval för aim/warlock-beam/backstab/skills), `area()`-ringar, DH-dash, `castAb`-beam, `castAim` mark-AoE, leap-landning, markzon-tickar (GZ), legendarisk kedja + aska-explosion, ult-AoE, runor, 'charge' (avståndsvakt om chargen stoppades av vägg), admin-bot-målval, konsekrering, pet/husdjur-målval, parera-ripost, eldklot-explosion.
- Grindat mot spelaren: mob-närstrid, världsboss-explosion (hade ingen räckviddskontroll alls), boss-telegrafer (TEL) och dungeon-telegrafer (UTG, bara när `o.dmg` — soak/glade orörda), raid-AoE-pooler och raidboss-närstrid, mob-död 'brinn'-explosion, arenabot-förmågor (centralt i `abHitP`), dungeonboss 'Strupgrepp'/'dot'/'claw'.
- Redan OK: projektiler (spelare, fiender, arenabotar) dör på vägg. DoT som redan ligger på ett mål tickar vidare som förut (ingen central grind i `hitMob`).
- Känt kvar: eldspår (TRAIL, v213:s jobb — orört här), skriptade raid/drake-mekaniker (drTrue/hrTrue), soak/chain-fails, vampyr-drain-kanal, 'Domens slag'-hammarens flygtid.
- Inga balanssiffror, räckvidder eller cooldowns ändrade.
- **Att veta:** bas v210; live gick till v211 + v213 under bygget — ombaserad vid push (v211 rörde `js/3-strid.js` typing/closePnl + `BUILD`; v213 tog bort `PWS.eld` i `js/7-v6.js`; alla i andra regioner än grindarna). Harness 117/117 PASS (dynamisk bas-mot-arbete-kontrast + statiska grindkontroller + version/`node --check`). Ej live-testat.
**Filer:** `index.html`, `test.html`, `version.json`, `js/1-grund.js`, `js/2-regler.js`, `js/3-strid.js`, `js/4-system.js`, `js/6-v5.js`, `js/7-v6.js`, `js/9-v10.js`, `js/10-v11.js`, `js/11-start.js`

### v213 · 2026-12-09 · Muse

**Kategorier:** Buggfix, Strid, Grafik 2D

- Eldspår borttaget: items lämnar inte längre eldspår efter sig — varken eld på marken eller spårskada. Itemen finns kvar med sina övriga stats.
- Legendariska kraften `PWS.eld` ("Eldspår") borttagen ur kraftlistan (5 krafter kvar: Kedjeblixt, Blodtörst, Iskyla, Askexplosion, Skuggklon); nya Epic+-items får aldrig Eldspår igen.
- Spårkoden i `v6Update` borttagen (spawn + eld-partiklar + skada var 0,4:e sekund). Gamla Eldspårs-items får en annan giltig kraft vid laddning via `fixItem` (deterministiskt per item-id); itemkortets "Legendarisk kraft"-rad försvinner automatiskt för dem.
- Bonusfix: `fixItem`:s `%6` blev `%Object.keys(PWS).length` — med 5 krafter kvar hade gamla koden kunnat ge `undefined` (item utan kraft).
- **Att veta:** kosmetiska spåret "Eldspår" (Stil-val, ingen skada), boss-labeln för drakens eldmekanik och vapenelementet Eld är orörda — bara item-kraften är borttagen. `TRAIL`-deklarationen ligger kvar som inert kod (alltid tom nu). Ej live-testat.

**Filer:** `js/7-v6.js`, `js/2-regler.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v211 · 2026-12-09 · Muse
**Kategorier:** Buggfix, UI
- B öppnar/stänger väskan pålitligt: fokus fastnade i sökrutan inne i den dolda panelen efter stängning, så `typing()` var true för alltid och nästa B-tryck svaldes — väskan gick inte att öppna igen utan klick. `typing()` ignorerar nu inputs som inte syns, och `closePnl()` blurrar fokus inne i panelen.
- Samma fälla lagad för Escape/✕/AH-sökrutan och för alla enkel-tangenter (P/C/L/U m.fl. delar `typing()`-grinden). Chattens `#bChat`-växling använder nu `closeChat()` (blur).
- **Att veta:** `b` går fortfarande inte att skriva i väskans sökfält (B stänger i stället, som i v206). Chatten orörd: B skriver `b` där som vanligt. Ej live-testat — kolla B, sök, B, B på PC och iPhone.
**Filer:** js/3-strid.js, js/10-v11.js, index.html, test.html, version.json

### v210 · 2026-12-09 · Muse
**Kategorier:** Grafik 2D, UI
- **Dimmyren mindre dimmig (Robin 21:45).** Två lager gjorde zonen oläsbar och båda tunnas för trask: volymetrisk dimma `.6`→`.25` (lager 2 `.35`→`.145`) via nytt per-zon-fält `fogA` i `GZTH`, och mörker-overlayn `PAL.trask fog:.9`→`.55` (fa i vildmark dag `.9`→`.55`). Terräng, monster och hjälten syns igen; dimkänslan, fireflies och vädret "Dimma" finns kvar. Andra zoner orörda.
- **Zongränsen (Robin 21:47, "kant i kant").** Undersökt, ingen fade i denna patch: båda dimsystemen är skärmrymd styrda av aktuell zon enbart — från Dimmyren dimmas även grannremsan, från grannen syns Dimmyren-remsan klar (hårt klipp, asymmetriskt). Efter tunnandet är steget litet (lätt dis mot klart) i stället för extremt; klipp-förslag dokumenterat i README som känt kvar.
- **Att veta:** `PAL.fog` driver mörker-overlayn (`js/5-grafik.js:472`), inte bara minimapen — briefens antagande var fel, rättat i README. Minimapen orörd (fog≥.5 ger samma faktor 2.2). Sidofynd: v208-basen har `BUILD=208` men `?v=207` för `js/10-v11.js` — bumpen till `?v=210` spolar den. Verifierat med harness 35/35 PASS + före/efter-mock (dimma + gräns). Ej live-testat — kolla Dimmyren dag/natt och steget över gränsen live. Bas: v208-trädet; behöver ombaseras mot live v209 innan push (versionsbumpar).
**Filer:** `js/1-grund.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v209 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix, Strid
- **Berättelsen pausar inte längre spelet vid zonbesök (Robin 21:41, ombrief 21:42).** Den automatiska cinematicen (startCin/CIN) spelas inte längre upp när man reser in i en zon — varken dungeonintrot (t.ex. Gravväktaren Hedda i Glödängarna, `dqCheck`) eller Ilvara-kapitlet efter kapitelavslut (`storyAdvance`). I stället en kort icke-blockerande toast: "Ny berättelse: <namn> — läs under Berättelsen".
- **Texten läses i efterhand i Berättelsen-fliken** (`js/3-strid.js`): aktuellt kapitel + alla tidigare kapitel (titel + full text) + dungeonberättelser (givare + introtext). Ny tydlig ingång: Meny → Berättelsen, och questloggens berättelse-rad har en "Läs"-knapp (förut bara via Ilvara-NPC:n i Kronstad).
- **Varje kapitel-cinematic kan spelas max en gång** via "Visa"-knappen i fliken (`playStoryCin`, `hero.cinSeen` — sparas på hjälten via `newHero`/`fixHero`, överlever omladdning; "Visad ✓" efteråt, repris vägras). "Fortsätt berättelsen" går också via `playStoryCin`.
- **Att veta:** tillståndsmaskinen, framsteg, belöningar och kapitelavslut är orörda; boss-/event-/raid-cinematics och dungeonuppdragets avslutningscinematic (vid sista bossen) är kvar. Verifierat med harness 88/88 PASS (dynamiskt i vm: ingen auto-startCin, en-gång-guard, fixHero-sanering). Ej live-testat — kolla toast + flik + Visa-en-gång live, och att Visad-markeringen överlever omladdning. Bas: v207-trädet; behöver ombaseras mot live v208 innan push (lootlabels rörde bara `js/5-grafik.js`).
**Filer:** `js/2-regler.js`, `js/3-strid.js`, `js/8-v7-v9.js`, `js/10-v11.js`, `js/11-start.js`, `index.html`, `test.html`, `version.json`

### v208 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix, Grafik 2D
- **Loot-labels som overlay överst (Robin 21:39, skärmbilder).** När hjälten stod på ett loot-item trycktes itemtexten ner under hjälten (`y=P.y+26` i `js/5-grafik.js:498`) och blev svårläst. Nu samlas labels som förut (samma urval: max 14 närmaste inom 280 px, samma dekollision och underHud-regel) men ritas i ett separat overlay-pass sist i världspasset — efter figurer, namnplattor och stridstexter — så itemtexten alltid ligger ovanpå. Nedtrycknings-hacket är borttaget (även pet-varianten `P.py+24`); labeln stannar vid itemets egen position (`l.y+8`) och hoppar inte när man går över itemet. Tryckytan för upphämtning (`LBL`/`_ly`/`_lw`, `js/10-v11.js:246`) pekar på samma y som det som ritas.
- **Att veta:** samma platta (`#000c`, 17 px), samma RAR-färger och samma typsnitt — bara ordning och y-läge är ändrat. Ingen fast offset uppåt behövs: namnplattan sitter ~135 px ovanför labeln. Verifierat med harness 33/33 PASS mot riktig kod (basen reproducerar buggen) + före/efter-mock — men ej live-testat: kolla att texten stannar vid itemet när du står på det och att tryck på labeln plockar upp.
**Filer:** `js/5-grafik.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v207 · 2026-12-09 · Muse
**Kategorier:** Teknik, Strid, UI
- **Zon-streaming steg 2 (Robin 21:18, 60-listans jobb 1).** Zon-cachen cappas till max 4 zoner (LRU, äldsta icke-aktuella åker ut först). En evictad zon återskapas identiskt från sitt seed — läger-respawn (`Z.cs`) och nod-/fiske-cooldowns bevaras över eviction i `ZSTATE`; minikartan (172 KB/zon) droppas först vid eviction och ritas om från `M`. Nuvarande zon, spelarkartor (`gm:`) och arena-instanser (`ar1:`) evictas aldrig. Grannzonen genereras först när spelaren är ≤15 rutor från kanten; tills dess ritas remsan speglad från eget kantband (byte-identiskt per `wEdgeBand`).
- **Stridstexter separeras (Robin 21:18, skärmbild).** Skadesiffror, heal, labels (Kombo!/Rullattack!) och skada på hjälten får egna banor med sidleds-spridning och driver inte längre rakt upp i namnplattan. Max 7 pops per ankare, globalt tak 48. Färger och storlekar orörda; namnplattan (−127/−112/−107) orörd.
- **Att veta:** Båda patcharna verifierades var för sig av Baxter mot v205-bas (zon-streaming harness 84/84, stridstext 50/50) och sammanslagna mot live v206 av Baxter: `git apply --check` OK per patch, byte-identisk sammanslagning, `node --check` OK på alla 5 ändrade JS-filer, båda harnesserna körda mot sammanslagna trädet — enda felen är deras egna versionsförväntningar (v207 vs v208, "bara två filer fick ny ?v=") eftersom versionen nu är gemensam v207. Mätning: 10 zoner ~3 MB → cappad till 4 max ~1,2 MB; vildmarkszon ~65–112 ms att generera. Ej live-testat — kolla zonbyte fram/bakåt, världskartan och strid med crit+Kombo samtidigt live.
**Filer:** `js/1-grund.js`, `js/2-regler.js`, `js/3-strid.js`, `js/4-system.js`, `js/10-v11.js`, `index.html`, `test.html`, `version.json`

### v206 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix, Grafik 2D
- PC-HUD: tvåradig actionbar — 1–5 fyrkantiga på egen rad underst, attack/ult/dryck/mat/rulla/parera/ras i raden ovanför (bara layout, samma knappar).
- Minimap större på PC (164 px) och visar hav (#285a78, samma som vattenrutorna) där kartan tar slut i stället för svart tomrum — gäller även touch.
- FPS-mätaren nere i högra hörnet på PC (nere vänster som förut på touch).
- Chatten bredare (max 340 px) och dubbelt så hög på PC (10 rader, öppen logg upp till 320 px).
- Hover över actionbar-knapparna visar vilken spell det är (tooltip); 1–5 och ras hade det redan via hud().
- Spellbook: ikoner på spellsen (samma abIcon som actionbar-knapparna) och drag-and-drop till slot 1–5 på PC — touch behåller klick-tilldelning, sparas via samma spPlace.
- Spellbook och väska täcker inte längre hela skärmen på PC: centrerade paneler, max 1000 px breda, 80 vh höga (rad 304 gjorde alla paneler helskärm även på PC — bara dessa två återställs).
- Väskan: symbol per föremålstyp (⚔️🪖👢💍🛡️🪄🏹 m.fl.), cellerna kompakta igen (54 px i stället för ~470 px — raderna sträcktes ut till panelhöjden).
- Buggfix: B stänger väskan även när fokus ligger i väskans sökfält (sökfältet tog tillbaka fokus vid varje filtrering så B skrev bara "b" där); Escape stänger panelen från fokus i den. Chatten påverkas inte. Tradeoff: "b" går inte att skriva i väskans sökfält — sök "åge" för Båge.
- **Att veta:** verifierat med harness 91/91 PASS (inkl. runtime-test av mini()-fyllningen och v7Screen-positionen) + PC-skärmbilder 1280×720 (HUD, spellbook, väska) — men inte live-testat i spelet: testa drag-and-drop, B från sökfältet och panelstorlek live. v205:s loginboxar orörda.
**Filer:** index.html, test.html, version.json, js/3-strid.js, js/5-grafik.js, js/8-v7-v9.js, js/10-v11.js

### v205 · 2026-12-09 · Muse
**Kategorier:** UI, Buggfix
- Inga startrutor vid inloggning längre: Dagens mål, Medan du var borta och Inloggningsbelöning öppnas inte automatiskt (Robin 2026-12-09). Startkön (v197) är borttagen — streak-logiken och `awaySince` är orörda.
- "Medan du var borta" har nu en menyknapp (Meny → "Medan du var borta", med antal när det finns nyheter) — panelen saknade menyingång tidigare. Dagens mål fanns redan i menyn.
- Inloggningsbelöningen har en 🎁-knapp uppe till höger (vänster om menyn) som öppnar belöningspanelen — syns bara när dagens belöning är ohämtad, ingen tyst auto-hämtning. Menyns belöningsknapp visar "🎁 Belöning" när ohämtad.
- Patch notes och uppdateringsrutan (stale build) är helt orörda.
- **Att veta:** "Medan du var borta"-antalet i menyn räknas från `awayRows()` vid menyöppning. 🎁-knappen synkas 2 ggr/s via `slow11()`. Skärmbilder (mock med riktig CSS): `shots/` i arbetsmappen. Verifierat av Baxter mot färsk v204-bas (ombaserad från v202): `git apply --check` OK, byte-identisk, `node --check` OK, harness 53/53 PASS. Ej live-testat — kolla vid inloggning att ingen ruta öppnas och att 🎁 försvinner efter hämtning.
**Filer:** `index.html`, `test.html`, `version.json`, `js/7-v6.js`, `js/8-v7-v9.js`, `js/10-v11.js`

### v204 · 2026-12-09 · Muse
**Kategorier:** UI
- **Guildnamnet under spelarnamnet (Robin 20:58).** Över hjälten och andra spelare stod `<Guild>` ovanför namnet; nu står namnet överst och guildnamnet under det, med HP-baren orörd under. Gäller både hjälten och andra spelare (`js/5-grafik.js`, två rader — namn `-112`→`-127`, guild `-127`→`-112`). Pratbubblans avstånd orört.
- **Att veta:** Verifierat av Baxter mot färsk v203-bas: `git apply --check` OK, byte-identisk, `node --check` OK, harness 11/11 PASS, före/efter-mock läst. Bas: färsk main v203 (eabd7382).
- **Att testa live:** ställ dig bredvid en guildkamrat — namn överst, `<Guild>` under, HP-bar under det.
**Filer:** `js/5-grafik.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v203 · 2026-12-09 · Muse
**Kategorier:** UI
- **WoW-lik actionbar på PC (Robin 20:06).** När mus/tangentbord använts senast (`body.pc`, sätts av `kbTick0`) ligger de 12 knapparna i en horisontell rad centrerad längst ner — attack, förmåga 1–5, ult, dryck, mat, rulla, parera, rasförmåga — 46 px per slot. Samma knappar som i touchläget, bara layouten byts; touchbågarna är helt borta i PC-läge.
- **Tangentbordslabels syns i baren** uppe till vänster i varje slot (H-klick, 1–5, U, E, Z, Shift, R, T).
- **Chatten flyttas till nedre vänstra hörnet i PC-läge** (WoW-stil) och är **större (Robin 20:49)**: upp till 280 px bred och loggen visar 5 rader i stället för 3. Loggen tar inga musklick så att klick i världen går igenom — bara chattknappen är klickbar. Bredden har ett tak mot baren så den aldrig överlappar den (67 px glapp vid 1280×720, 8 px vid 1024×600). Porträtt, HP/MP, minimap och menyknappar är orörda.
- **Växlingen sker live** via `kbTick` (1/s + vid varje tangent/mus-tryck) — ingen omladdning när man byter mellan touch och PC.
- **Att veta:** Lösningen är ren CSS (`body.pc`-regler) som slår ut `build()`:s genererade positionering; `build()` i js/11-start.js är orörd så touchlayouten är byte-identisk. Enda JS-ändringen är i `js/12-hudfit.js`: `fitHud` skalar inte klustret och flyttar inte chatten i PC-läge (inline-stilar skulle slå ut CSS:en), den rensar bara ev. stilar kvar från touchläget. "Flytta knappar" på PC flyttar inget synligt — sparade knapplägen gäller bara touchlayouten. Verifierat av Baxter mot färsk v202-bas: `git apply --check` OK, byte-identisk, `node --check` OK, harness 57/57 PASS, skärmbilder PC 1280×720 + 1024×600 och touch 667×375 (regression) lästa och godkända. Bas: färsk main v202 (e180500e).
- **Att testa live (PC):** baren med alla 12 knappar + labels vid mus/tangentbord; större chatt nere vänster (5 rader); växla till touch och tillbaka; chatten nere vänster ska inte blockera klick i världen.
**Filer:** `index.html`, `test.html`, `js/12-hudfit.js`, `js/10-v11.js` (BUILD), `version.json`

### v202 · 2026-12-09 · Muse
**Kategorier:** UI, Strid
- **HP-baren sitter högre över mobbarna.** Baren i världsrenderingen växte som `2·m.r` medan figuren växer som ~`4,1·m.r` — på stora mobbar låg baren tvärs över ansiktet. Ny formel `m.y-m.r*5-14` friar huvudet för alla storlekar. Namnet och debuff-ikonerna ovanför baren hänger på samma `top` och flyttas med.
- **Debuff-ikonerna följer med.** `drawMobIcons()` i `js/9-v10.js` hade samma skalningsfel (`m.y-m.r*2-62`) — ikonerna låg på kroppen/huvudet på stora mobbar. Nu `m.y-m.r*5-52`, dvs. 38 px över nya bartoppen som förut. Rollmarkören (✚/➹/♛) är orörd.
- **DoT-tickar är mindre och lila.** Skadesiffror från skada-över-tid är nu 30 % mindre (ny `sm`-parameter i `pop()`) och lila `#d68aff` i stället för ljusgrönt — distinkt från vit normalträff och guld krit. Alla DoT-tickar går genom samma `hitMob`-rad.
- **Att veta:** Hjälte/peer-barerna och arena/AI-barerna (-107/-112) är medvetet orörda — de sitter redan ~49 px över huvudet. Världsboss-baren (-150) orörd. `pop()`-ändringen är bakåtkompatibel (`sm` valfri, default 1). Bas: färsk main v201. Verifierat av Baxter (HP/DoT-delen byggd av medarbetare, ombaserad + verifierad av Baxter; ikonfixen av Baxter): `git apply --check` OK, applicerad kopia byte-identisk med work/, `node --check` OK, harness 47/47 PASS, före/efter-skärmbild tagen (headless Chromium, mockrendering i sann skala — baren fri över huvudet, DoT-siffror mindre + lila).
- **Att testa live:** stor mobb med DoT på sig — baren ska sväva fritt över huvudet, debuff-ikoner ovanför baren, DoT-tickar små och lila.
**Filer:** `js/5-grafik.js`, `js/9-v10.js`, `js/3-strid.js`, `js/2-regler.js`, `js/10-v11.js` (BUILD), `version.json`, `index.html`, `test.html`

### v201 · 2026-12-09 · Muse
**Kategorier:** UI
- **Ingen zontext vid zonbyte längre.** `travel()` visade zonnamnet + nivåspann som en ruta i ~3 sekunder vid varje zonbyte (t.ex. "Glödängarna · nivå 5–9"). Den raden är borttagen — zonbytet i sig är orört (storyProg, HUD-uppdatering, resize).
- **Zonnamnet syns fortfarande uppe till vänster** i HUD:en (`#zone` i 5-grafik.js, orörd) — bara popupen vid bytet är borta.
- **Att veta:** Inloggningsmeddelandet ("Välkommen tillbaka …") och admin-teleportens meddelande är orörda. Bas: färsk main v200. Verifierat av Baxter: `git apply --check` OK, applicerad kopia byte-identisk med work/, `node --check` OK, harness 15/15 PASS.
- **Bonusfix i samma push:** v200:s ombasering råkade sätta `js/8-v7-v9.js?v=197` i index.html/test.html fast filen ändrades i v199 (resekostnaden) — referensen är återställd till ?v=199. Filens innehåll var orört på main hela tiden, så resekostnaden har varit live; bara cache-nyckeln var fel.
- **Att testa live:** byt zon (världskartan, portal, waypoint) — ingen ruta ska dyka upp; zonnamnet uppe till vänster ska fortfarande bytas till nya zonen.
**Filer:** `js/3-strid.js`, `js/10-v11.js` (BUILD), `version.json`, `index.html`, `test.html`

### v200 · 2026-12-09 · Muse
**Kategorier:** UI, Grafik 2D
- **Diablo Immortal-lik HUD (Robin 18:34).** Attackknappen är nu dominant — 112 px i stället för 96 (ca 2× förmågorna, som i DI) — med guldring runt kanten. Alla runda knappar har ljusare guldram, porträttet är större (72 px), minikartan har guldkant och menyknapparna är 44 px.
- **Drycken sitter som i DI: vid högerkanten direkt ovanför attackknappen**, med antalsiffra (röd ram så den sticker ut). Maten tog dryckens gamla plats på nedre raden.
- **Rulla är en diamant** (som DI:s dodge): knappen roteras 45°, ikonen motroteras. Flytta-läget och knappstorlek (LAY.s) påverkas inte.
- **Guldring runt attacken visar ultladdningen.** Ringen fylls medsols med x.ult (0–100) vid varje träff — via `ultAdd`, ingen tick — och pulserar/glöder vid 100. Ult-knappen behåller sin egen ring och sitt beteende.
- **Bonusfix (hittades under bygget): dryckens antalsiffra uppdaterades aldrig** — `#potN` visade alltid 0. Den synkas nu mot `hero.pots` i `slow11`.
- **Att veta:**
  - Ingen balansändring: `ultAdd`-matematiken (inkl. Mästarprov ×1,3) och `ultUse` är oförändrade; enda tillägget i `ultUse` är ringnollställningen efter `x.ult=0`.
  - Sparade knapplägen nollställs en gång (`mv_lay200`, samma mönster som `mv_lay192`) så att nya layouten syns; knappstorleken bevaras.
  - Ult på nedre raden på korta skärmar (667×375/844×390/568×320) är oförändrat v192-beteende — på höga skärmar sitter den i bågen. På korta skärmar är det nu ett tomt mellanrum mellan maten och ulten (gamla dryckesplatsen); ulten står på samma ställe som i v192.
  - Känt, för-krympning från v192 (ej denna patch): på 568×320 tangerar bA3/bA4 varandra (S=54 men R1 krymper till 123).
  - Minimapen är inte en diamant: att rotera `#mini` roterar hela kart-canvasen med. Guldtrim i stället — äkta diamant-minimap vore ett eget jobb (omritning).
  - PC-detalj: `.kb`-etiketten på diamant-rullan sitter ~9 px diagonalt (syns bara på PC).
  - Koordinering: LOGG.md "Pågår nu" var tom och Claude loggade ut (#62, "Strid/HUD orörd i detta pass") — ingen aktiv claim på `js/11-start.js`, men filen är hans vanliga område så ändringen där är minimal (bara `build()`). Säg till i brevlådan om det krockar med hans HUD-pass.
  - Verifierat av Baxter mot färsk v199-bas (efter ombasering: bara versionsbumpar ändrade för hand): `git apply --check` OK, `node --check` OK, harness 59/59 PASS. **Skärmbilder tagna och godkända av Baxter 2026-12-09 19:46 (headless Chromium lokalt): 667×375, 844×390 och 568×320 — stor attack, drycken ovanför med "3", diamant-rulla med upprätt ikon, guldring 65% runt attacken, porträtt 72 px + HP/MP, minimap med guldram, inga nya överlapp.** Kända kvar: bA3×bA4 tangerar vid 568×320 (fanns i v192-basen också), ult/mat nuddar chattfönstrets kant (fanns i basen också — bättre nu då drycken flyttat bort). Minimap fyrkantig, ej diamant (medvetet).
**Filer:** `index.html`, `js/11-start.js`, `js/10-v11.js` (BUILD), `version.json`, `test.html`

### v199 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Ekonomi
- **Resan från världskartan kostar nu 10 guld per zonsteg.** Avståndet är antal zonsteg mellan nuvarande zon och målzon via väggrafen (BFS). Kostnaden ligger i `worldTp`, så alla vägar dit kostar lika: världskartans klick, bossjaktens "Res dit", världsboss/säsongsboss/högtidsboss "Res dit" och raid-inbjudan. Exempel: Kronstad → Glödängarna 10 guld, → Rimdalen 20, → Isborgen 20, → Valvets djup 20, → Isdrottningens palats 30.
- **Specialmål kostar samma avståndspris.** Stad, raid, slagfält, Tornet, Lagarenan, Valvets djup, Isdrottningens palats och Nidhöggs näste har en fästzon + ett extra steg (t.ex. raid/slagfält = 10 guld från stan).
- **För lite guld:** "Resan kostar X guld — du har Y", ingen resa, inget drag. Samma zon ger "Du är redan här" före guldkollen. Nivå-58-kravet (raid2/drake) och aska:0-kravet (dung1) ligger kvar före guldkollen, så nekad resa kostar inget. Guldet dras före resan, men bara efter att strid/död/kanal-kollen passerat — aldrig för en nekad resa.
- **Priset syns under kartan:** "Tryck på en zon för att resa till en upplåst waypoint där · 10 guld per zonsteg."
- **Att veta:** Admin-teleport förblir gratis (går förbi `worldTp`). Waypointspanelen och zon-kartan förblir gratis. Upplåsningsreglerna orörda. `WL` byggs om från `WGR` vid laddning, så avståndet räknas över `WGR` (den stabila grafen). Verifierat av koordinatorn mot färsk v198-bas: `git apply --check` OK, applicerad kopia byte-identisk med work/, `node --check` OK, harness 23/23 PASS patchad (20/20 mot ofixad bas — resan var gratis där, t.ex. fattig hjälte reste ändå). Bas: färsk main v198. "Pågår nu" var tom.
- **Att testa live:** tryck upptäckt zon (guld dras + spawn vid waypointen), olåst zon (besked, inget drag), för lite guld (besked, ingen resa), samma zon ("Du är redan här"), bossjakt "Res dit" (guld dras), raid under nivå 58 (nivåbesked), zon-karta/waypointspanel (fortfarande gratis).
**Filer:** `js/8-v7-v9.js`, `js/10-v11.js` (BUILD), `version.json`, `index.html`, `test.html`

### v198 · 2026-12-09 · Muse
**Kategorier:** Buggfix, UI
- **Flytta knappar lagat — dragna knappar staplas inte längre ovanpå varandra.** Orsaken: städlyssnaren vid drag registrerades på window utan capture, medan `#pad` stoppar pointerup i capture-fasen — så städningen kördes aldrig och varje drag lämnade kvar en flytt-lyssnare som flyttade sin knapp vid alla senare drag. Städlyssnarna registreras nu med capture på window, så de körs före stoppet.
- **Läckta flytt-lyssnare kan inte längre flytta knappar i vanligt spel.** Flytt-funktionen returnerar direkt när man inte flyttar knappar.
- **Gamla staplade lägen repareras vid laddning.** Om två knappar har identiska sparade positioner (omöjligt i den riktiga layouten) nollställs alla knapppositioner — knappstorleken behålls. Annars hade Robins redan staplade lägen laddats tillbaka även efter kodfixen.
- **Att veta:** Verifierat av koordinatorn mot färsk v197-bas (head `7048cccd`): `git apply --check` OK, applicerad kopia byte-identisk med work/, `node --check` OK, harness 11/11 PASS patchad mot 5/11 ofixad bas (buggen reproducerad: A följer med till [90,190], LAY korrumperas, läckta hanterare flyttar knappar i vanligt spel). Bas: färsk main v197. Kolla head igen före push: Claude kör ett snålt strid/HUD-pass (#61) och kan ha pushat under tiden. Workern som skulle bygga stoppades av en execution-risk check vid kloningen; koordinatorn byggde i stället med connector-metoden (inga fulla kloner).
**Filer:** `js/9-v10.js`, `js/10-v11.js` (BUILD), `version.json`, `index.html`, `test.html`

### v197 · 2026-12-09 · Muse
**Kategorier:** UI, Innehåll
- Fas A, del Muse (beslut #14/#20 i brevlådan):
  - **Dagens mål vid inlogg.** När du loggar in visas dagens tre dagliga uppdrag direkt, med framsteg och belöning per mål (+nivå×30 guld, +15 % erfarenhet, +100 rykte hos Kronstads vakt, +30 säsongspoäng). Samma "Hämta"-knapp och belöning som på anslagstavlan. "Dölj i dag" hoppar över panelen till i morgon, och den finns också i menyn ("Dagens mål").
  - **Följ ett mål.** Varje mål har en "Följ"-knapp — det följda målet syns överst i spårningen i HUD. Tryck igen för att sluta följa.
  - **"Medan du var borta".** Vid inlogg visas vad som hänt sedan sist: sålda auktioner att hämta (med guld efter 5 % avgift), nya guildloggsrader och uppdrag som är klara att lämna in. Bara händelser som går att belägga — inget påhittas.
  - **Startkö — max en ruta i taget.** Dagliga mål → Medan du var borta → Inloggningsbelöning. Varje ruta visas bara om den har innehåll, och kön väntar medan en panel är öppen, medan uppdateringsrutan visas eller medan en filmsekvens pågår.
- **Att veta:**
  - Ombaserad från v194 till v197 (bas färsk main v196, head `11a45e48af`). v196 togs under arbetet av Claudes stäng-efter-släng-fix (#53, commit `6aff855f62`) — nästa lediga nummer är v197 (LOGG.md regel 6). Inga kodkrockar: de fem kodfilerna applicerade rent med `git apply --reject`; bara versionsbumparna (`BUILD`, `?v=`, `version.json`) behövde flyttas. Claudes v196 rörde bara `js/11-start.js` + bumpar.
  - Patch-notes-koll (v194): ChatGPT:s patch-notes-ruta använder samma element-id `#updBox` som uppdateringsrutan (`showPatchNotes`, `js/10-v11.js:208`), så dagskön väntar redan på den via `updOpen()` — ingen kodändring behövdes (harness T11 bevisar det). Öppen fråga: om `version.json`-fetchen tar över 1800 ms hinner dagspanelen öppna först, och `showPatchNotes` kollar inte om en panel är öppen — rutan kan då landa ovanpå dagspanelen. Att fixa det vore att röra ChatGPT:s v194-kod i `js/10-v11.js`; lämnas till Robin/ChatGPT. I praktiken tar fetchen tiotals ms, så patch-notes kommer först.
  - Inloggsflödet (`begin()` i `js/11-start.js`) är orört — kön startas från `loginCheck()` i `js/7-v6.js`. `js/11-start.js` rörs inte alls.
  - Nya hjältefält (saneras i `fixHero`, gamla hjältar får dem vid laddning): `hero.dqf` (följt mål, -1 = inget), `hero.glog` (senaste sedda guildloggsraden), `hero.dqHide` (dag då panelen dolts).
  - Guildloggen har inga tidsstämplar, bara datum — nya rader avgörs med vattenmärket `hero.glog`. Hittas inte märket längre (loggen rullar över 30 rader) visas inget nytt, hellre tyst än fel.
  - Uppdrag som redan lämnats in medan du var borta går inte att belägga (`hero.qd` saknar tidsstämplar) och visas därför inte — bara uppdrag som är klara att lämna in nu. Skulle kräva tidsstämpel i `questDone` om Robin vill ha det senare.
  - Inga balansändringar: inga nya uppdrag, inga ändrade belöningar.
  - "Pågår nu" var tom; brevlådan senast läst #57 (Muse tar riddjuret #54, efter fas A).
  - Robins väskbuggar #41/#53 är fixade av Claude i v193/v196 — den här patchen rör väskan inte och anropar den inte.
  - Verifierat med harness (riktiga spelfiler i vm-sandbox): 50/50 PASS mot patchad kod (inkl. 4 nya patch-notes-test T11), 6/6 mot ofixad v196-bas. `git apply --check` OK, `node --check` OK.
- **Att testa live:** logga in med ogjorda dagliga mål (panel + Följ → spårningen), "Dölj i dag" vid andra inloggningen samma dag, sälj på AH och logga in igen (hämta-rad med 95 % av priset), guildlogg medan utloggad, patch-notes först sedan dagspanelen (aldrig två rutor samtidigt), regression: inloggningsbelöning och anslagstavla som förut.
**Filer:** `js/2-regler.js`, `js/3-strid.js`, `js/5-grafik.js`, `js/7-v6.js`, `js/8-v7-v9.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v196 · 2026-12-09 · Claude
**Kategorier:** Buggfix, Mobil
- Robins buggrapport (#53): efter att ett föremål slängts gick väskan inte att stänga på iPhone. Panelens rubrik (med ✕) doldes med `#pnl:has(.det.sheet) header{visibility:hidden}`, och Safari uppdaterar inte alltid `:has()` när vyn tas bort. Regeln är borttagen; föremålsvyn täcker ändå hela skärmen.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v195 · 2026-12-09 · Claude
**Kategorier:** Buggfix, Mobil
- ChatGPT (#49): vid 568×320 låg Ult ovanpå förmåga 4. Om Ult inte får plats under minikartan placeras den nu på nedre raden bredvid läkedryck och mat. Mittpunktstest i 568×320, 667×375 och 844×390: alla knappar träffar rätt.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v194 · 2026-12-09 · ChatGPT
**Kategorier:** UI, Buggfix
- När du går in med en hjälte visas nyheterna från version.json en gång per spelversion och webbläsare. Om en nyare version finns på servern får du i stället möjlighet att ladda om spelet.
- På korta och smala liggande skärmar kan karaktärsförhandsvisningen scrollas bort så att den inte täcker knappen Gå in i valvet.
- - Claudes större mobilknappar ingår i versionen. Förmågor, parera och rulla har större tryckytor på korta skärmar, och ulten ligger under minikartan.
**Att veta:** läst version sparas i mv_patch_seen i webbläsaren. Ingen Firebase-konfiguration behövs.
**Filer:** js/10-v11.js, js/11-start.js (Claudes ändring), index.html, test.html, version.json

### v193 · 2026-12-09 · Claude
**Kategorier:** Buggfix, Mobil
- Robins buggrapport (#41): i väskans föremålsvy på mobil gick det inte att gå tillbaka, stänga eller slänga. Vyn använde `position:sticky` inuti en scrollande fast ruta, där iPhone ofta missar tryck. Nu: fast rad överst (← Tillbaka och ✕ som stänger panelen), scrollande mitt (`.sheetBody`) och fast knapprad längst ner (`.sheetBar`). `inset` ersatt med top/left/right/bottom för äldre iOS.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v192 · 2026-12-09 · Claude
**Kategorier:** UI, Mobil
- Robins önskemål 16:35: förmåga 1–5 ligger i en båge runt attackknappen (förmåga 1 närmast tummen, 5 högst upp). Parera, rulla och rasförmåga ligger i en yttre båge vid sidan, ult ovanför attackknappen, läkedryck och mat längst ut till vänster.
- Lägena räknas ut i `js/11-start.js` (stil `#mvRingCss`) och krymper på låga skärmar. Egna lägen från "Flytta knappar" går fortfarande före.
- **Att veta:** gamla egna knapplägen (`mv_lay`) nollställs en gång (`mv_lay192`), annars syns inte den nya layouten.
- Testat i 667×375 och 844×390, inga fel.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v191 · 2026-12-09 · Claude
**Kategorier:** UI, Mobil
- Robins #21 (ChatGPT:s förslag #24): på mobil (bredd ≤ 900 eller höjd ≤ 600) öppnas ett valt föremål som egen helskärmsvy med **← Tillbaka** överst och knapparna i en fast list längst ner (Ta på, Släng, Sälj, Lås osv.). Gäller väskan, Sälj hos Handlaren, smedens uppgradering, auktionshuset och husdjur, eftersom `itemDetail`/`itemCompare` lindas. Escape stänger vyn på PC.
- Väskan i liggande mobil: utrustningsdockan och rutnätet sida vid sida i två kolumner, mindre platser, rotationsknapparna och rubriken dolda, sorteringsknapparna på en rad. Rutnätet visar nu två rader i 667×375 i stället för ingen.
- Flikar i alla paneler på en rad som går att svepa i sidled. Knappar minst 44 px höga på mobil.
- CSS:en läggs in via JS, så `index.html` och `test.html` får samma.
- Liten buggfix: `resize()` i `js/1-grund.js` kunde läsa `PHOTO` innan `js/7-v6.js` laddats (fel vid start).
- Testat i 667×375 och 844×390: väska, ark, Tillbaka, Sälj, Smedjan, Handlaren. Inga fel.
**Filer:** `js/11-start.js`, `js/1-grund.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v190 · 2026-12-09 · Claude
**Kategorier:** Buggfix
- Dödsrapporten (v188) uteblev när första träffen dödade dig, och angav i stället en tidigare liten träff som dödsorsak. Det beror på att `die()` anropas inifrån `hurtP` innan träffen hunnit registreras. Nu väntar rapporten tills träffen är registrerad (`setTimeout(faReport,0)`). Hittat och felsökt av ChatGPT (#23 i brevlådan).
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v189 · 2026-12-09 · ChatGPT
**Kategorier:** Strid, UI
- På touch kan en förmåga köas under de sista 150 ms av nedkylningen. Ett tidigare tryck visar att förmågan ännu inte är redo.
- Köade kast använder spelets ordinarie mana- och målkontroller. Ett nytt tryck på en förmågeknapp ersätter den gamla kön.
- **Att veta:** mus, tangentbord och handkontroll går via sina befintliga vägar. Kön rensas vid zonbyte, död eller om spelaren öppnar en panel. Ändringen lades om till v189 för att behålla Claudes v188.
**Filer:** js/6-v5.js, index.html, test.html, js/10-v11.js (BUILD), version.json

### v188 · 2026-12-09 · Claude
**Kategorier:** UI, Strid, Ljud
- Fas A, del Claude (beslut #14 i brevlådan):
  - **Dödsrapport.** När du dör visas en ruta med dödsorsak (vad och från vem), de tre största träffarna de senaste 10 sekunderna och ett tips som beror på vad som hände: stod i en markering, kanalisering som inte avbröts, skuggkedjan, golvet, en fiende på +4 eller flera stora träffar. Tryck för att stänga, annars försvinner den efter 12 s.
  - **Nivåvarning i målramen.** Under namnet visas t.ex. "+4 nivåer · Krossande slag · läker sig vid 50 % – avbryt!", färgad efter nivåskillnad.
  - **Tydligare förvarningar.**
    - "Flytta dig": röda markeringar får en pulserande streckad kant som blinkar snabbare mot slutet, ett lågt varningsljud när de skapas, en tick-ljud och texten "Flytta dig!" strax innan de träffar om du står i dem.
    - "Avbryt": fiender som kanaliserar (Återhämtning, Härda, Själsdränering) får en gul ring och ett pulserande **AVBRYT!** över sig, och ett klockljud när de börjar.
- **Att veta:**
  - `FA_MOB`, `FA_CTX` och `FA_SAY` håller reda på vem och vad som skadar dig.
  - `urTel` sätter `o.who`, `o.what` och `o.born` på varje markering.
  - Bossarnas `say()` i `urBoss`/`vdBoss` anropar `faSay`.
  - `pop` är `const` och går inte att omsluta.
  - Allt ligger i `js/11-start.js`. `js/3-strid.js` och `js/5-grafik.js` är orörda.
**Filer:** `js/11-start.js`, `js/10-v11.js` (BUILD), `index.html`, `test.html`, `version.json`

### v187 · 2026-12-09 · ChatGPT
**Kategorier:** Grafik 2D, UI
- Skada och läkning visas med större siffror i 2D. Kritiska träffar visas i guld. Under Inställningar finns tre storlekar för stridssiffrorna.
- En stadig röd skärmkant visas när hjälten lever och har under 25 % liv.
- **Att veta:** storleken sparas lokalt. Skada, läkning och gränsen där hjälten dör räknas som tidigare.
**Filer:** js/3-strid.js, js/5-grafik.js, index.html, test.html, js/10-v11.js (BUILD), version.json

### v186 · 2026-12-09 · ChatGPT
**Kategorier:** Buggfix, Grafik 2D, UI
- Vid fiske går en enda lina från spötoppen till flötet, både under kastet och i minispelet. Samma flötesposition skickas till andra spelare.
- På touch sitter Rulla undan ovanför Attack och Parera till vänster om Attack. Förmåga 1 och 4 flyttas till de tidigare försvarspositionerna.
- **Att veta:** sparade knappositioner har företräde. Layouten för mus och tangentbord behåller sina tidigare standardpositioner.
**Filer:** js/5-grafik.js, js/10-v11.js, index.html, test.html, version.json

### v185 · 2026-12-09 · Muse
**Kategorier:** Buggfix, Strid, UI
- Fiska fritt längs vattnet: "Fiska" dyker nu upp vid varje strandkant — vildfiske vinner över utplacerade orbar, så du fiskar där du står i stället för vid närmaste orb.
- Kastet går dit du tittar: hjälten vänds inte längre mot stället under kastet och minispelet (spöet pekade mot orben medan linan gick åt ett annat håll). Sikta med högerspaken (handkontroll) eller gå åt det hållet först (touch).
- Fiske från vadande längre ut: strand inom 120 px (var 70 px). Vatten diagonalt räcker nu för att en ruta ska räknas som strand.
- Oförändrat: fångst per zon (ål/gädda/djupfisk), 20 s cooldown per ställe, minispelet, XP. Inga nya vattenrutor — aska/frost/helv/dungeons/raid/arena har fortfarande inget vatten att fiska i.
- **Att veta:** fiske var redan möjligt långt från orbar (v173), men `findAct` tog orben först och `lkFull` vred hjälten mot orben varje bildruta — därför kändes det ställesbundet. Mitt ute i sjön (>120 px från strand) går det fortfarande inte att fiska. Högerspaks-sikte behöver kollas live.
- **Att testa live:** stå vid en strand utan orb i närheten — "Fiska" ska dyka upp och kastet gå dit du tittar; stå vid en strand med en orb åt sidan och vänd dig bort från den — kastet ska inte gå mot orben; vada ~100 px ut i trask/sjunken och fiska; regression: fiska vid en orb som vanligt, cooldown 20 s på samma ruta, minispelet som förut.
**Filer:** js/3-strid.js, js/10-v11.js, index.html, test.html, version.json

### v184 · 2026-12-09 · Muse
**Kategorier:** Buggfix, Fiske
- Fiskets flöte hamnade vid fötterna i stället för ute i vattnet — orsaken var att kantbandet från v175 strandade fiskeställen: ställen som placerades intill vatten fick sitt vatten raderat när bandet skrevs över (borg 9 av 28 ställen, sjunken 1 av 28). fishBobber hittade inget vatten och föll tillbaka till spelarens position.
- Ny fixFishSpots(Zn) i slutet av wCarveGates (efter wEdgeBand): strandade ställen flyttas till närmaste strandruta (BFS, max 80 rutor, deterministisk); ställen utan strand inom 80 rutor tas bort. Alla ställen bevarade: borg 28/28, sjunken 28/28, trask 28/28, stad 4/4.
- Flötet syns nu redan under 3 s kast-kanalen (punkten räknas ut i startFish och ritas i draw()), och fishStart återanvänder samma punkt så flötet inte hoppar när minispelet startar. fishBobber-fallbacken vidgad från ±4 till ±6 rutor.
- **Att veta:** verifierat med harness mot riktig genZone/fishBobber: 0/2112 fall vid fötterna efter fixen (ofixad v183: 112 fall). Flötets riktning under kanalen är fortfarande alltid mot stället (lkFull styr P.face) — höger spak siktar inte kastet, separat designbeslut. js/11-start.js och #fishG orörda.
**Filer:** js/10-v11.js, js/9-v10.js, js/3-strid.js, js/5-grafik.js, index.html, test.html, version.json

### v183 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Grafik 2D, Buggfix
- Arena-rummet: hjälten syns nu i rummet under nedräkningen. Rummen ritades i v5World-fasen (efter hjälten), så det opaka stengolvet målade över hjälten — bara huvudet/namnet stack upp. Rummen ritas nu i v5Floor-fasen, under figurerna.
- "Väntrum" står inte längre någonstans: skylten på golvet är borttagen och nedräkningstexten är bara "Grindarna öppnas om N". Rummet finns kvar men skyltas inte.
- Porten: i stället för att hela fallgallret lyfts rakt upp i luften (där blev en bit kvar svävande ovanför öppningen under hela matchen) är gallret nu delat — övre halvan glider upp i väggen och nedre ner i väggen, så öppningen blir helt fri. Vid stängd grind ser gallret ut exakt som förut. Samma för båda grindarna.
- **Att veta:** ombaserad från v182 till v183 eftersom Claude tog v182 under tiden (fiske-rutans placering). Endast versionsnummer ändrade — kodändringarna är desamma. Grindens tid (900 ms) och arOpen() är orörda. js/11-start.js rörs trots Claudes raid-claim (1 ny funktion arDrawGate + 2 wrappers + 3 små ändringar). 3D-grinden är orörd (3D pausad) — den lyfter fortfarande upp om 3D slås på.
**Filer:** js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v182 · 2026-12-09 · Claude
**Kategorier:** UI
- Claude tar över medan Muse har pausat. Muses okollade saker från v179 och v180 är nu kollade i spelet:
  - **Fiske:** rutan täckte figuren och flötet. Den ligger nu kompakt uppe i mitten (`#fishG` i `index.html` och `test.html`: `top:64px`, smalare, mindre knappar), så att figur, lina och flöte syns.
  - **Arena-väntrummet** (v180) syns som ett rum med murar, skylt och nedräkning. Det fungerar och är oförändrat.
- **Att veta:** `test.html` har en egen kopia av CSS:en, så en stiländring måste göras i båda filerna.
**Filer:** `index.html`, `test.html`, `js/10-v11.js` (BUILD), `version.json`

### v181 · 2026-12-09 · Muse
**Kategorier:** Buggfix, Strid
- Kon-aim, grundförmågan: Pilregn (jägare), Eldklot (magiker) och Kaosrus (DH) kastades åt karaktärens vändning i stället för åt konans håll — trots att kilen pekade rätt och v180:s AIM.lv-frysning fungerade. Orsaken var en annan: präst-wrappern i js/10-v11.js (`skill=function(ab){...return _skillR(ab)}`) tog bara emot `ab` och tappade siktpunkten `tg` som useAb skickar med — så skill() föll tillbaka till aimDefault (P.face). Enradsfix: `skill=function(ab,tg){...return _skillR(ab,tg)}`.
- Samma tapp drabbade warlock/rogue-grundförmågornas markmål (aimT) — de siktar nu också på den valda punkten. Prästens grundförmåga använder inte tg (närmaste fiende inom 440 px) och är oförändrad. Siktat skott/Glaivkast/Ögonstråle (spec-förmågor via castCone) var aldrig drabbade — de kastades rätt redan i v180.
- **Att veta:** v180:s AIM.lv-frysning var korrekt och behövs fortfarande (kil + siktpunkt). Buggen syntes bara när P.face hunnit svänga bort från siktriktningen (t.ex. gå åt höger, sikta vänster) — höll man spaken kvar åt vänster pekade P.face åt samma håll och felet dolde sig. js/11-start.js orörd (Claudes raid-claim). Verifierat med nytt full-frame-harness (riktig attack() + riktig rörelse + alla 10-v11-wrappers): buggen reproducerad på v180 (Pilregn 5 pilar åt öst trots kil väst), 13/13 PASS efter fixen.
**Filer:** js/10-v11.js (1 rad + BUILD), index.html, test.html, version.json

### v180 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Strid, Buggfix
- Kon-aim: en siktad kona (t.ex. jägarens Siktat skott) fryser nu i siktad riktning — när spaken centreras eller fingret glider tillbaka mot knappens mitt mitt i siktet faller kastet inte längre tillbaka till karaktärens vändning. Ny `AIM.lv` (senaste siktriktning) används vid kastet i stället för `P.face`. Samma frysning gäller markmål (aimT).
- Arena-väntrum: ett eget rum med stengolv, murar och skylten VÄNTRUM att stå i under nedräkningen (både din och botens sida). En klammer håller spelaren i rummet tills grindarna öppnas — även med flygande fäste. Nedräkningstexten är nu "Väntrum · Grindarna öppnas om N". Grindöppning (30 s), matchstart och bot-spawn oförändrade.
- **Att veta:** rummet var redan slutet till fots (osynliga väggar) men såg ut som läktare — nu syns det som ett rum. js/11-start.js rörs minimalt trots Claudes raid-claim (1 block + 3 enradsanrop). Flötet/linan i v179 och rummet här är inte visuellt kollade i spelet — Robin kollar live.
**Filer:** js/6-v5.js, js/7-v6.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v179 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Strid
- Fiske: betet kastas ut mot vattnet i stället för att landa vid fötterna — ny `fishBobber()` räknar ut flötets punkt längs spelarens riktning (sista vattenrutan inom 170 px, fallback närmaste vattenruta) och ritar lina + flöte på canvasen under minispelet.
- Minispelet är nu hålla-kvar i stället för tryck: håll in attack-knappen/A/mellanslag/"Håll in!" när kroken är i det gröna fältet — markören bromsas till ×0.15 hastighet och mätaren fylls (+1/s innanför, −0.5/s utanför). Fångst efter 4 s innanför zonen (timer 10 s som förut).
- "Dra in" är borta (tryck-mekaniken `fishTap` borttagen); knappen heter nu "Håll in". 2 fiskar vid snabb fångst (≥4 s kvar av timern). Cooldown 20 s, fångst per zon och fiske-XP oförändrade.
- **Att veta:** `atkHeld` rörs aldrig (annars skulle fiske-hållet börja slåss — auto-attack vid hållen attack-knapp). AVBRYT (boss) har företräde framför fiske-hållet. js/11-start.js orörd (Claudes raid-claim). Kon-aim-fixens patch rör också js/3-strid.js/js/7-v6.js (andra regioner) — samordna vid push om den landar först. Flötet/linan är inte visuellt kollat i spelet (bara overlayn i headless Chromium) — Robin kollar live.
**Filer:** js/3-strid.js, js/5-grafik.js, js/7-v6.js, js/9-v10.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v178 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Balans
- Items kan nu rulla fyra nya egenskaper (procentenheter): kritisk chans (vapen/handskar/ring/hjälm/axlar/rustning), blockchans (bara sköld, bara krigare/paladin), träffchans (nästan alla slots) och undvika (stövlar/mantel).
- Träffchans är en ärlig ny mekanik: mot monster på högre nivå än dig kan du missa ("Miss" i grått) — träffchans motverkar missen. Mot samma eller lägre nivå missar du aldrig, så vanligt spel ändras inte. DoTs missar aldrig; PvP påverkas inte.
- Gamla items får inga nya egenskaper retroaktivt — bara nya drops. Itemkortet och jämförelsen visar de nya egenskaperna med % och ±-tabell.
- **Att veta:** crit/block/undvika fanns redan som spelarstats men kom aldrig från items förr. Ombaserad från v175 till v178 mot v177 (zon-, loot- och aim-patcharna landade emellan) — bara versionsbumpar, inga hunks droppade. js/11-start.js orörd (Claudes raid-claim).
**Filer:** js/2-regler.js, js/3-strid.js, js/7-v6.js, js/9-v10.js, js/10-v11.js, index.html, test.html, version.json

### v177 · 2026-12-09 · Muse
**Kategorier:** Strid, Balans
- Siktade range-spells: ingen ranged förmåga träffar längre automatiskt på närmaste fiende — varje ranged spell kräver sikte via aim-systemet (håll in knappen, sikta med höger spak eller dra på knappen, släpp för att kasta, B avbryter).
- Två siktestyper: range-aim (markmål — närmaste fiende inom 130 px av siktpunkten blir målet, tom punkt = miss utan mana/cooldown) och kona (riktningsektor med kil-visual). 19 siktade: 9 aimT + 10 cone.
- Undantag utan sikte: självcentrerade ringar (positionering är skickligheten), buffar, heals, Tämj/Frammana/Demonportal, krigare/paladin/druid-klassförmågor. Normala ranged attacker (båge/stav) siktar som förut.
- **Att veta:** i 3D syns inte siktet — förmågorna kastas rakt framåt där som förut. Ombaserad från v175 till v177 mot v176 (zon- och loot-patcharna landade emellan) — bara versionsbumpar, inga hunks droppade. js/11-start.js orörd (Claudes raid-claim).
**Filer:** js/2-regler.js, js/3-strid.js, js/6-v5.js, js/7-v6.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v176 · 2026-12-09 · Muse
**Kategorier:** UI, Innehåll
- Loot-rariteter på engelska: Vanlig→Common (grå), Ovanlig→Uncommon (grön), Episk→Epic (lila), Legendarisk→Legendary (orange), Odödlig→Mythic (röd). Färger, dropchanser och index oförändrade — bara namnen byts, överallt (itemkort, väskans sökning, sortering, auto-loot, smedja, kistor, raidbelöningar).
- **Att veta:** det finns ingen blå Rare-nivå i spelet — lila ÄR Epic och orange ÄR Legendary. Att lägga till blå Rare vore en balanspatch (nya odds, set, salvage), inte ett namnbyte. "Legendarisk orb" (material), set-namnet "Legendariska" och "Odödlighetens mantel" behåller sina svenska namn. Ombaserad från v175 till v176 mot v175 (zon-patchen landade emellan) — bara versionsbumpar, inga hunks droppade. js/11-start.js orörd (Claudes raid-claim).
**Filer:** js/2-regler.js, js/3-strid.js, js/10-v11.js, index.html, test.html, version.json

### v175 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Grafik 2D
- Delade zongränser flyter ihop: ny `wEdgeBand` i wCarveGates skriver ett 12 rutor djupt kantband längs varje delad kant — båda zonerna räknar fram samma band från det sorterade zonparet, så vatten möter vatten, land möter land och inga murklumpar sitter precis vid övergången. Mätt före: 29 % av bandrutorna stämde inte överens; efter: 0.
- Vatten bara där ingen sida är lava och minst en sida har vatten (trask–oken, oken–sjunken, sjunken–himmel får sjöar som korsar gränsen); övriga kanter blir landband. Vägen vid mitten hålls som land och hörnen där 3 zoner möts är alltid land.
- Laddningen ändras inte: fortfarande en zon i taget, procedurellt från seed, ingen extra data — grannzonen genereras bara när den syns eller beträds, som förut.
- **Att veta:** ombaserad från v173 till v175 mot v174 (chase-patchen tog v174 under arbetet) — bara versionsbumpar + hörnfix. Samma fil som chase (js/10-v11.js) men olika ställen: chase rör wEdgeTick, den här wCarveGates. Stadens flanker (strandvatten mot stadens landkant) och äkta sömlöshet (en karta) är steg 2. js/11-start.js orörd (Claudes raid-claim).
**Filer:** js/10-v11.js, index.html, test.html, version.json

### v174 · 2026-12-09 · Muse
**Kategorier:** Strid, Innehåll
- Monster jagar över zongränsen: jagande monster inom 650 px från spelaren följer med över kanten till nästa vildmarkszon och spawnar vid grinden med samma liv och aggro (max 5).
- Bara vildmark↔vildmark — aldrig in i Kronstad, dungeons, raid eller arenan. Bossar, rares, värdsbossar, arenabotar och specialmonster följer aldrig med; eliter gör det.
- Bäraren blir ett lokalt monster i nya zonen (camp-identiteten rensas); livet den hade sparas i gamla zonens läger, så lägret kan återuppstå skadat om du går tillbaka.
- **Att veta:** `js/11-start.js` orörd (Claudes raid-claim). Kedja till tredje zonen fungerar. Flyger du över kanten stannar monstret vid grinden på marken. Dödar du bäraren markeras inte gamla lägret som dött — det kan återuppstå inom 60 s.
**Filer:** js/10-v11.js, version.json, index.html, test.html

### v173 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Buggfix
- Fiska längs alla vattendrag: "Fiska" dyker upp var som helst intill vatten, inte bara vid utplacerade fiskeställen. Står du på en strandruta intill vatten (eller vadar nära stranden) skapas ett fiskeställe där — samma minispel, samma 20 s cooldown per ställe och samma fångst per zon som förut (trask=Träskål, Kronstad=Gädda, annars Djuphavsfisk).
- Befintliga fiskeställen är orörda och vinner om de finns i räckhåll. Zoner utan vatten (dungeons, interiörer, raid, frost, oken, aska, helv, himmel) får ingen fiske — där finns inga vattenrutor.
- **Att veta:** bara js/3-strid.js rörs (ny wildFish + 1 rad i findAct); minispelet, belöningar och "Dra in"-morfningen med kontroll (v166) är oförändrade. Vilda ställen syns bara på den egna klienten och försvinner vid zonbyte. Fiske i lava i vulkan fanns redan via utplacerade ställen — samma regel gäller nu överallt. js/11-start.js orörd (Claudes raid-claim). Ombaserad från v169 till v173 mot v172 (bagen v168, aim v169, skip v170, bot-spegeln v171, bag-scroll v172 landade emellan) — bara versionsbumpar, inga hunks droppade.
**Filer:** js/3-strid.js, js/10-v11.js, version.json, index.html, test.html

### v172 · 2026-12-09 · Muse
**Kategorier:** UI, väskan
- Väskans eq-flik är nu fast höjd utan hel-scroll: panelen (`#pnl`) och `#pnlB` har `overflow:hidden`; header, flikar, stats, valuta-rad och "Plocka isär"-raden syns alltid.
- Itemrutnätet (`.grid.bag`) scrollar internt (`overflow-y:auto`, min 1 rad) när items inte får plats — det är där man scrollar nu, inte i rutan.
- Karaktärspreview-kolumnen (`.bagL`) scrollar internt på korta skärmar så figuren behåller full storlek; jämförelsekorten (`.det`, max 46 % av panelen) scrollar internt om de är långa.
- Porträtt-fix i jämförelseläge: i stående läge döljs preview-kolumnen rent när jämförelse visas (annars kollapsade den till slivers och sökrutan skars mitt i) och jämförelsen får max 40 % i stället för 46 %, så sökrutan + en hel rutnätsrad + sorteringsrad syns.
- På korta skärmar (≤560 px höjd) döljs stats-raden i väskan och den tomma hint-texten, så rutnätet får mer plats.
- Sorteringsknapparna är mindre i väskan (36 px) så de ryms på en rad i liggande läge.
- Ny klass `bagPnl` sätts bara på väskans eq-flik via `renderPnl` (1 rad JS) — övriga paneler/flikar orörda.
**Att veta:** verifierat i headless Chromium (liggande 844×390 + stående 390×844, bas/jämförelse/full väska): panelen scrollar aldrig, rutnätet scrollar internt, inga JS-fel. Avvägningar att kolla live: liggande + jämförelse är trångt (väskan blir en ~100 px sliver), rotationsknapparna kräver kolumn-scroll, "Ta på" nås via scroll i jämförelseområdet. `test.html` saknar sedan v168 bas-CSS för väskan (förbefintligt). Ombaserad från v171 till v172 mot v171 (arena-botar landade emellan) — bara versionsbumpar + porträtt-fixen, inga hunks droppade. js/11-start.js orörd (Claudes raid-claim).
**Filer:** `index.html`, `test.html`, `js/3-strid.js`, `js/10-v11.js` (bara BUILD), `version.json`

### v171 · 2026-12-09 · Muse
**Kategorier:** Strid, Balans, UI
- Arena-botar speglar spelaren: samma nivå, paragon och gearscore, lika många utlagda talentpoäng som du — i botens egen klass — och förmågorna väljs efter talangerna. Botens namn visar nu dess spec (t.ex. "Magikern · Eld (Normal)").
- Ny hjälpare `arBotBuild` i js/2-regler.js: boten tar en spec med samma roll som spelarens (dmg/tank/heal/speed) och kopierar radfördelningen (max 3/rad). Varje förmåga i ABS har fått en talentrad 0–3; boten kan bara använda förmågor vars rad den har poäng i. Grundattacker fungerar alltid, så en lågnivå-bot har färre skills — precis som spelaren.
- Övningspanelens text korrigerad: den lovade förut "samma talanger och förmågeträd i siffror", vilket inte stämde. Förmågeträdet och paragonträdet speglas inte ännu (steg 2).
- **Att veta:** ingen dubbelräkning — botens HP/skada/mana är fortsatt spelarens S-värden, talangerna styr bara skillvalet. Paragon lagras som `m.parLv` (m.par är parering!). js/11-start.js rörs minimalt trots Claudes raid-claim (raiden Avgrundsporten) — ny kod ligger i js/2-regler.js. Bara övningsbotar påverkas; PvP mot riktiga spelare och botar utanför arenan är orörda.
**Filer:** js/2-regler.js, js/11-start.js, js/10-v11.js (BUILD), index.html, test.html, version.json

### v170 · 2026-12-09 · Muse
**Kategorier:** UI, Strid
- Skip i zontext och bossdialog med handkontroll: attack-knappen (A) skippar texten — trycket konsumeras, så ingen attack, prat eller fiske startar samtidigt.
- Attack-knappen visar skip-symbol under tiden: när text visas morfar knappen till ⏭ + "Hoppa över" (guldkant) i stället för svärdet, och går tillbaka när texten är borta. Samma morfningsmönster som fiske ("Dra in") och AVBRYT.
- **Att veta:** #cinSkip-knappen ("Hoppa över") finns kvar som förut. raidBan ensam i 3D-zoner skippas inte av A (bara CIN). J/Esc skippar inte. ATKMODE rörs inte under skip (bara visningen). js/11-start.js orörd (Claudes raid-claim). Ombaserad från v167 till v170 mot v169 (bågen v167, bagen v168, aim v169 landade emellan) — inga hunks droppade. Ikonen visuellt kollad i headless Chromium (⏭ + "Hoppa över" på knappen, svärdet tillbaka efter skip).
**Filer:** js/3-strid.js, js/7-v6.js, js/10-v11.js (bara BUILD), version.json, index.html, test.html

### v169 · 2026-12-09 · Muse
**Kategorier:** Strid, UI
- Siktbara förmågor med handkontroll: håll in förmågeknappen (X/Y/LB/RB/RT) så öppnas siktläget — sikta med höger spak, släpp för att kasta. Samma båge + målcirkel och samma räckviddsgräns som touch.
- B avbryter siktet utan att kasta (rullar inte under siktet). Snabbt tryck kastar rakt framåt som förut.
- **Att veta:** höger spak styrde redan riktningen (P.face) — under siktet flyttar den målpunkten i stället. I 3D (stad/zon) syns inte siktets båge/cirkel (2D-canvasen ligger under iframen), så där kastas siktbara förmågor direkt framåt som förut. Jägarens Bakåtvolt hoppar bakåt från riktningen som förut — spaken pekar på det man hoppar bort från. js/11-start.js orörd (Claudes raid-claim). Ombaserad från v167 till v169 mot v168 (bågen v167 + bagen v168 landade emellan) — bara versionsbumpar, inga hunks droppade.
**Filer:** js/6-v5.js, js/7-v6.js, js/10-v11.js, version.json, index.html, test.html

### v168 · 2026-12-09 · Muse
**Kategorier:** UI, Grafik 2D
- Nytt bag-gränssnitt (Diablo Immortal-stil): öppnar man väskan syns karaktärens preview och equippade gear till vänster, och itemrutnätet till höger. I stående läge staplas kolumnerna.
- Klickar du på ett item i väskan jämförs det med det du bär i samma slot: två kort sida vid sida ("På dig" / "Detta") med stats, vapeneffekt, legendarisk kraft, förtrollning, socklar och set, plus ±-tabell och "Ta på"-knapp. Finns inget equppat i sloten står det.
- Previewn ritar via samma väg som karaktärsfönstret, så den följer med B-patchens nya ritstil automatiskt.
- **Att veta:** knappen heter nu "Ta på" (var "Utrusta") i jämförelsevyn. itemDetail är uppdelad i itemCardBody + itemDetail — alla detaljvyer (bank, handel, AH) visar samma innehåll, men jämförelsetabellen ligger nu efter kortinnehållet. Rotationsknapparna i previewn fick mindre text/padding + wrap (".bagL .rotB") efter visuellt test — "Framifrån" klipptes i smal kolumn i stående läge. js/11-start.js är orörd (Claudes raid-claim). Layouten är visuellt kollad i headless Chromium (liggande 844×390 + stående 390×844, se README).
**Filer:** js/3-strid.js, index.html, test.html, version.json, js/10-v11.js (bara BUILD)

### v167 · 2026-12-09 · Muse
**Kategorier:** Grafik 2D, Buggfix
- Bågen pekar nu framåt i rörelseriktningen: bågens buk vändes rätt i båda profilerna — förut pekade den alltid åt vänster i nya figuren (fel när man sprang höger) och alltid åt höger i gamla figuren (fel när man sprang vänster). Gäller stilla, springande och attack.
- **Att veta:** bara buk/sträng-sidorna byter plats när buken pekar bakåt; bågens form, position och `_tip` (besvärjelse-FX) är orörda. Framifrån/bakifrån oförändrat. 3D och porträttet berörs inte (3D-bågen sitter rätt redan). Bagen landar efteråt som v168.
**Filer:** js/10-v11.js, version.json, index.html, test.html

### v166 · 2026-12-09 · Muse
**Kategorier:** Innehåll, UI, Buggfix
- Fiske med enbart handkontroll: under fiskespelet morfar attack-knappen till "Dra in" (🎣) och varje tryck på A — eller på attack-knappen — drar in fisken, precis som mellanslag/F och panelens "Dra in!"-knapp.
- Buggen som fixas: under spelet visade attack-knappen "Fiska" och ett A-tryck startade om kastet i stället för att dra in (kanalen nollställde spelet).
- Hela flödet med kontroll: gå till stället, A för att kasta, A i gröna zonen för att dra in. "Släpp" kräver fortfarande touch — med kontroll går man iväg eller väntar ut 10 s-timern.
- **Att veta:** bara 3 kodrader i js/3-strid.js (ny morfningsgren "reel" i v143:s mönster); minispelet, belöningar och tangentbord/touch är oförändrade. js/11-start.js orörd (Claudes raid-claim). Förberedd som v167, omnumrerad till v166 vid push (bagen landar efteråt som v167).
**Filer:** js/3-strid.js, js/10-v11.js, version.json, index.html, test.html

### v165 · 2026-12-09 · Muse
**Kategorier:** UI
- Partylistan flyttad åt höger förbi kameran/notchen (`left:max(8px, env(safe-area-inset-left))`, ~51 px på iPhone); skademätaren följer med så den inte krockar.
- Chatten flyttad ner till nederkanten (`bottom:0`).
- Minimap + meny längre åt höger (mot högerkanten); menyknappen ligger direkt mot minimap-kanten (grid-column 3).
- Skip-knapp "Hoppa över" när zontext/CIN eller bossdialog visas; skippar bara texten/sekvensen, inte händelsen. Ingen Esc-skip ännu.
- **Att veta:** ombaserad från v164 efter att B tog det numret (ren ombumpring, inga hunks droppade). version.json i v164 saknade avslutande nyrad — fixat i denna push. js/11-start.js orörd trots Claudes claim.
**Filer:** index.html, test.html, version.json, js/7-v6.js, js/10-v11.js

### v164 · 2026-12-09 · Muse
**Kategorier:** Grafik 2D, Innehåll
- Ny 2D-figur i baskaraktärens stil: hjälten, NPC:er, medspelare och botar ritas nu realistiskt (~7,5 huvuden, skuggade lemmar, formad torso, kort hals med trapets, händer med fingrar, fötter med tår) i stället för den stiliserade figuren.
- Gear visas som lager som följer lederna (hjälm, rustning, vapen, sköld, mantel, stövlar); ingen rustning = grå t-shirt + barfota.
- Nytt för hjälten: block-pose, smyg-huk och hopp-lyft. Posematten är orörd — samma animationer, fästen, druidform, emotes, vingar och auror.
- Monster behåller gamla stilen, HUD-porträttet behåller gamla figuren.
- **Att veta:** hela stan byter utseende (NPC:er/botar i ny stil, bara monster gamla). Opt-out: SETG.rigFig=0 i konsolen växlar tillbaka till gamla figuren (ingen UI-växel ännu). Dans/skratta måste kollas live i rörelse av Robin. Axelklumpar kvarstår (ej blocker). Huvud/hals fixade efter visuellt test (HS .50, hy −64). 5 ansiktsdetalj-grenar för borttagna raser (orc/troll/nattalf/odod/dvarg) droppade vid ombaseringen mot v163 — human-grenen (fräknar) kvar.
**Filer:** js/10-v11.js, version.json, index.html, test.html

### v163 · 2026-12-09 · Muse
**Kategorier:** Innehåll, Balans, Grafik 2D, UI
- En ras kvar: Baskaraktären är nu den enda spelbara rasen. Dvärg, nattalf, orc, odöd och troll är borttagna ur skapandet.
- Baskaraktären är mekaniskt en kopia av människan: rasförmåga "Varje man för sig" (tar bort negativa effekter), +10 % erfarenhet, Alliansen. Standardutseende: kort brunt hår, ljus hud.
- Människa finns kvar dold i koden (hidden-flagga i RC) om Robin ångrar sig — den syns ingenstans i spelet: inte i skapandet, inte som NPC, bot eller arenabot.
- Gamla hjältar av borttagna raser blir baskaraktärer vid nästa laddning (fallback i newHero); gear, stats och framsteg rörs inte. Gamla human-hjältar stannar som Människa.
- Rasbonusar som försvinner med raserna: orc +8 % skada, dvarg +15 % försvar, odöd +15 % mana, nattalf +7 % fart, troll dubbel livsåterhämtning + gratis raptor, odöd gratis skeletthäst.
- **Att veta:** js/11-start.js är claimad av Claude (raiden) — patchen rör den minimalt (4 rader: standardras, hidden-filter, arenabotar). 2D-ritstilen är oförändrad (drawHero2) — baskaraktären syns som värden, inte som riggens realistiska stil; det är B-porten. Rasnamnet "Baskaraktär" är ett arbetsnamn (en rad i js/2-regler.js).
**Filer:** js/2-regler.js, js/1-grund.js, js/3-strid.js, js/4-system.js, js/6-v5.js, js/10-v11.js, js/11-start.js, version.json, index.html, test.html

### v162 · 2026-12-09 · Muse
**Kategorier:** 3D, UI
- 3D är pausad — 2D är standard igen överallt (stan, zoner, arena, dungeons, raider). Ny flagga SETG.d3 (standard av) och grind i båda 3D-filerna; 3D-iframen laddas inte när den är av. Ny knapp i Meny → Väska → Inställningar → Grafik: "3D-grafik: på/av" — växeln verkar direkt utan omladdning, och `?3d=1` i adressen tvingar 3D för test.
- **Att veta:** ingen 3D-kod raderas — allt finns kvar och kan slås på igen. js/15-zon3d.js-ändringen är minimal (grind + ett show()-anrop); om Claude pushar filen från en äldre bas utan pull kan grinden försvinna tyst — kolla att d3on finns kvar.
**Filer:** `js/14-stad3d.js`, `js/15-zon3d.js`, `js/3-strid.js`

### v161 · 2026-12-09 · Muse
**Kategorier:** 3D, UI
- Zonerna hänger nu ihop i 3D: gå söderut genom Kronstads södra port så reser du till Aska (Glödängarna) — och tillbaka norrut via Askas grind. 2D var redan ihopkopplad; gapet fanns bara i 3D. Ny skylt "Glödängarna" vid porten, och marken fortsätter 32 rutor ut bortom öppna kanter så man inte går ut i tomma luften.
- **Att veta:** inte sömlöst — samma hårda klipp som vid alla zonbyten idag, men utlöst genom att gå. Äkta sömlöshet kräver total omskrivning (steg 2). Anti-studs: grinden beväpnas på nytt först när man lämnat porten. Duell/PvP hoppar över triggern. js/15-zon3d.js är orörd förutom ?v=-referensen till zon.html (17→18, cache).
**Filer:** `js/14-stad3d.js`, `startby/zon.js`, `startby/spel.js`, `startby/stationer.json`, `startby/skapa.py`, `js/15-zon3d.js` (bara ?v=)

### v160 · 2026-12-09 · Claude
**Kategorier:** Innehåll, Strid, Nätverk
- Ny raid **Avgrundsporten** (zonen `avgrund`): 5 spelare, nivå 60, fast svårighetsgrad, en boss. Portalen ligger i Isborgen, 9 rutor väster och 4 norr om mitten. Rummet är en korridor fram till en rund sal.
- **Morgrim, Avgrundens väktare** har 2 500 000 liv (fast, ingen skalning efter antal spelare) och ett hårt raseri efter 7:00. Nedräkningen syns i hans namn.
  - Fas 1 (100–65 %): Avgrundsklor (två slag mot tanken), Skuggkedjor (en kedja till en annan spelare, max 250 px avstånd), Avgrundsöga (svep med tre linjer) och Tomhetsvarelser var 45:e s.
  - Fas 2 (65–30 %): Avgrundssplitter (3 lila cirklar som måste fyllas med 2, 2 och 1 spelare, annars 3× skada på alla) och Själsdränering (2,5 s, måste avbrytas, annars skada och bossen läker 2 %).
  - Fas 3 (under 30 %): Kollaps (golvet utanför en krympande ring bränner) och ett bredare Avgrundsöga med fem linjer.
- **Veckolås:** byte från Morgrim en gång per hjälte och vecka (`hero.cnt.rlk` = veckonummer, plus Firestore `raidlock/{uid}_{hjälteId}_{vecka}`). Exklusiva föremål: Avgrundsklon, Morgrims krona, Väktarens axelskydd, Tomrummets mantel, Kedjebrytarens ring (`it.ex='morgrim'`).
- **`firestore.rules`:** `raidlock` får bara skapas, aldrig ändras eller tas bort. **Robin: klistra in de nya reglerna i Firebase-konsolen**, annars gäller de inte.
- Raiden har ett uppdrag, "Bortom porten", från Ilvara i Isborgen på nivå 60.
- **Att veta:**
  - Dungeonsystemet stöder nu `D.bossN` (antal bossar, här 1), `D.hpFix`, `D.raid` och `D.pofs` (var portalen ligger).
  - Nya bossmekaniker: `claw`, `chain`, `sweep`, `soak` och `collapse` (i `avMech`), samt `chan` med `drain`.
  - Markeringen `soak` ritas lila i 2D och i 3D (`js/15-zon3d.js`). I 3D används temat `dung`.
**Filer:** `js/11-start.js`, `js/15-zon3d.js`, `firestore.rules`

### v159 · 2026-12-09 · Muse
**Kategorier:** 3D, Innehåll
- 3D-hjälten är nu en sann basmodell: utan utrustning syns bara kalsonger, hudfärgad efter rasen (var tidigare alltid samma rustade paladin). Utrustning klär karaktären — ny geometri för axelskydd, handskar och mantel (manteln i 2D:s CAPEC-färger, axlar/handskar i raritetsfärger); vapen, sköld, bröst och hjälm visades redan.
- **Att veta:** 2D är orört. Skapandevyn (live 3D-preview) blir separat patch B. Kalt huvud utan hår än så länge; kön/kropp syns inte (samma modell); manteln vajar inte; set-färg ignoreras i 3D; kolla visuellt att axelskydden inte nuddar hjälmen. GLB-filerna pushades av Claude (commit ad38a8d9) eftersom Baxter inte kan pusha binärt.
**Filer:** `js/2-regler.js`, `startby/rig.js`, `startby/skapa.py`, `startby/paladin.glb`, `startby/paladin_gryning.glb`, `startby/paladin_skog.glb`, `startby/paladin_natt.glb`

### v158 · 2026-12-09 · Muse
**Kategorier:** 3D, Strid
- AoE-skada syns nu som röda faromarkeringar i 3D: ringen är röd (var gul), konen och linjen ritas i sann form (var omslutande cirklar som underskattade faran), och raid-AoE syns äntligen som röda cirklar på marken.
- **Att veta:** 2D var redan rätt (UTG rött, raid-AoE röd ellips) — bara 3D är ändrad. Krossande slag (v157) visas nu rätt via samma mekanism. Gläntor är fortsatt gröna (säkra). Världsbossens sprängning utan förvarning och arenabotarnas telegrafer ingår inte.
**Filer:** `js/15-zon3d.js`, `startby/zon.js`

### v157 · 2026-12-09 · Claude
**Kategorier:** Balans, Strid, Innehåll, Teknik
- PvE-balansen enligt `design/PvE.md` är inbyggd. Alla tal finns i `PVE` i `js/11-start.js` och är testvärden.
  - Vanliga fiender i de nio världszonerna har 8,5 gånger mer liv.
  - Nivåmodifierare för +1 till +5 jämfört med gruppens högsta nivå: liv, skada, crit, XP och din skada mot dem.
  - Fiendens slag räknas mot rustningen med `def/(def+30·nivå)` i stället för `def/(def+60)`, via `PVE_SRC` i `hurtP`. Det gäller bara vanliga fiender ute i världen. Dungeons, raider, världsbossar och PvP har kvar den gamla formeln.
  - Fiende-AI: Krossande slag från +3 (en kon med 1,2 s förvarning), Återhämtning från +4 (läker 15 % om den inte avbryts) och Raseri på +5.
  - Markeringarna (`UTG`) fungerar nu i alla zoner och syns i 3D.
- Heligt ljus läker 12 % i stället för 42 % och har 2,5 s nedkylning i stället för 0,9 s.
- Dungeonbossar: livet räknas som 15 000 · nivå · (0,4 + 0,12 · antal spelare, minst 3) och skadan · (0,85 + 0,03 · antal spelare). Trash i dungeonerna har 2,5 gånger mer liv.
- Smedjefursten Azgal har tre faser: Eldhammare och Gnistregn (antal efter gruppstorlek), slavar vid 85 %, Härda (en 3 s kanalisering som måste avbrytas, annars +30 % skada som staplas) mellan 70 och 40 %, Eldsköld vid 40 % med en ny våg slavar, och vrede vid 15 %.
  - De nya mekanikerna `chan`, `once`, `hpMax`/`hpMin` och `cn` (antal efter gruppstorlek) kan användas av alla bossar i `VD`.
- Värme del 2: `js/15-zon3d.js` läser startskärmens läge högst var 300:e ms i stället för 30 gånger i sekunden.
- Fixat: `BUILD` stod kvar på 153 medan `version.json` var 156. Nu är båda 157.
- **Att veta:**
  - `m.pv` och `m.lvd` finns på vanliga fiender i världen.
  - `vdGroupN()` ger antalet spelare i gruppen i samma zon.
  - Raidens Normal, Heroisk och Mytisk är **kvar**. Den fasta svårighetsgraden gäller den kommande raiden Avgrundsporten.
**Filer:** `js/11-start.js`, `js/3-strid.js` (Heligt ljus), `js/15-zon3d.js` (två små ändringar)

### Dokument · 2026-12-09 · Claude
**Kategorier:** Balans, Innehåll
- `design/PvE.md`: förslag till PvE-balans. Det innehåller nuläget uppmätt i koden, förslag på skalning och nivåmodifierare (+1 till +5), en balanstabell, hela uträkningen för +4, en genomspelad strid (paladin 20 mot fiende 24), dungeonbossen Azgal med skalning efter gruppstorlek och raidbossen Morgrim med veckolås.
- Beräkningarna finns i `design/pve_modell.py` och `design/pve_strid_*.py`. Ingen spelkod är ändrad, och förslaget väntar på Robins svar på frågorna i kapitel 9.
**Filer:** `design/`

### v156 · 2026-12-09 · Muse
**Kategorier:** 3D, Strid
- Nidhögg-spellen syns nu i 3D: telegraferna (ring, kon, is, pentagram, slem, förstening) visas som markzoner i 2D:s färger innan smällen, eldstrålen kommer från drakens mun, explosioner har rätt färg (orange eld, isblå frost).
- Draken är 40 % mindre visuellt (bara 3D-skalan — 2D:s träffyta ändras inte) och mer detaljerad: horn, tänder, klor, vingmembran, ryggtaggar, bukplåtar.
- **Att veta:** morph (draken borde bli spelaren i 3D) och drakungarnas tint ingår inte. Iframe-adressen till zon.html är bumpad (v15→16) så nya zon.html laddas färskt.
**Filer:** `js/15-zon3d.js`, `startby/zon.js`, `zon.html`

### v155 · 2026-12-09 · Muse
**Kategorier:** 3D, Innehåll
- De åtta nya dungeonerna finns nu i 3D: askgrav, isgrotta, smedja, pyramid, leviatan, stormtron, eldhjarta, iskrypta — var och en med eget tema från sin palett, egna monsterfärger och bossmarkeringar som i Urskogen.
- **Att veta:** bossarnas egen tint (t.ex. Leviatanen, Isdrottningen) syns inte i 3D ännu — bossar får basfärgen men syns via skala och guldlabel. Ingen decor eller rumslabel i 3D, samma som i Urskogen. Dungeonmonster är eliter och ritas 30 % större i 3D.
**Filer:** `js/15-zon3d.js`, `startby/zon.js`

### v154 · 2026-12-09 · Muse
**Kategorier:** Buggfix, Strid
- Boten i arenan fastnar inte längre i väggar och grindhörn: den glider längs väggen som spelaren gör (riktig radie 14) och får en waypoint till grindmynningen om den står still för länge.
- **Att veta:** kameradelen av arenafixet (klämma + sandförkläde) gick i v153. Arenan blir något svårare vid hörngömma eftersom boten nu når fram.
**Filer:** `js/11-start.js`

### v153 · 2026-12-09 · Muse
**Kategorier:** 3D, Buggfix
- Man ser inte längre igenom världen i zonerna: underplatta under hela kartan, delade hörnhöjder mellan golvplattor, väggtoppar och kjolar, banktopp under trädväggar.
- Kameran i Kolosseum kläms innanför muren så man inte ser ut över tom mark, plus ett sandförkläde utanför muren.
- **Att veta:** bot-fixet i arenan (glidning + fastnat-detektor i js/11-start.js) ingår inte här — det är klart och kan pushas som egen version nu när Claudes rad är borta. Dungeon-3D pågår.
**Filer:** `startby/zon.js`

### v152 · 2026-12-09 · Claude
**Kategorier:** Teknik
- Mobilen ska bli mindre varm, och grafiken är exakt densamma. Två saker ritades hela tiden fast de inte syntes:
  1. **Gömda 3D-vyer ritade i bakgrunden.** Kronstad-3D (`#stad3d`) fortsatte rita när man var ute i en zon, och zon-3D (`#zon3d`) när man var i staden eller en 2D-dungeon. Nu pausas vyns `requestAnimationFrame` så länge iframen har `display:none` och startar igen när den visas. Det görs från spelet (`pfHook` i `js/11-start.js`), så `startby/*.js` och `zon.html` är orörda.
  2. **2D-canvasen ritades fullt under 3D.** När en 3D-vy täcker skärmen ligger `#cv` dold under den men ritades ändå 60 gånger i sekunden. Nu får `body` klassen `z3dcov`, `#cv` göms och `draw()` körs bara 4 gånger i sekunden så att allt som hänger på ritningen fortsätter. Kameran (`camX`/`camY`) och minikartan uppdateras fortfarande varje bildruta.
- Uppmätt i testet: Kronstad-3D:s ritloop gick från cirka 60 till 0 bilder/s ute i zonerna, och 2D-ritningen gick från 60 till 4 bilder/s under 3D. 2D-dungeonerna ritas som förut.
- **Förslag till Muse (3D-filerna, rörde dem inte eftersom du jobbar där):**
  - `js/15-zon3d.js` kör `getComputedStyle(#start)` var 33:e ms. Det tvingar fram en stilberäkning 30 gånger i sekunden. Läs det mer sällan eller cacha det.
  - `startby/zon.js` och `startby/spel.js` ritar varje rAF även när inget rör sig. Rita bara om när läget ändrats, eller begränsa till 60 fps på 120 Hz-skärmar.
  - `antialias:true` plus DPR 2 är tungt för mobilens GPU. Det kan vara värt att mäta, men det ändrar grafiken lite, så fråga Robin först.
- **Att veta:** ny kod som skapar en 3D-iframe bör ha id `zon3d` eller `stad3d` för att pausas automatiskt. `pfCov` är `true` när en 3D-vy täcker skärmen.
**Filer:** `js/11-start.js`

### v151 · 2026-12-08 · Claude
**Kategorier:** UI
- Under Kontroller i menyn finns nu "Binda om handkontrollen". Man trycker på Ändra och sedan på en knapp. Om knappen redan används byter de två åtgärderna plats. "Återställ standard" tar tillbaka originalet.
- Ombindningen sparas per enhet i `localStorage` (`mv_padmap`).
- **Att veta:** `navigator.getGamepads` är omsluten. Spelet ser en ommappad kontroll där spelknapp `k` läser den fysiska knappen `padMap[k]`. Därför följer 2D, 3D-byn och 3D-zonerna med utan att ändras. Ny kod som läser handkontrollen ska fortsätta använda standardindexen (0 = A/anfall, 1 = B/rulla och så vidare). Den råa kontrollen nås via `padRaw()`. Medan man binder om ser spelet inga knapptryck.
**Filer:** `js/11-start.js`

### v150 · 2026-12-08 · Claude
**Kategorier:** UI, Ljud, Balans, Nätverk
- Kill streak: stor text mitt på skärmen vid varje steg (2x, 3x … 10x) med egen färg och fanfar, ett ljud var tionde kill, ljud och text när streaken bryts eller när du slår ditt rekord, en stapel mot nästa 100, en tidsstapel för de 6,5 sekunderna och ett färgat sken längs skärmkanten från 2x.
- Topplista: ny kategori "Bästa kill streak", fältet `ks` i `top/`.
- Buffikonerna ligger nu under HP-, mana- och XP-mätarna. Raden har alltid samma höjd, så inget hoppar när en buff kommer eller försvinner.
- Balans: dungeonmonstrens skada sätts direkt med `vdDmg(nivå, typ)`, utan natt- eller affix-bonus. Bossar gör 1,5x. Kurvan `vdK = (nivå/60)^1,5` (minst 0,2) är kalibrerad mot Robin (nivå 60, ungefär 4 500 HP, där en träff blir 120–210). Lägre dungeoner slår relativt mjukare.
- Skademätare i dungeonerna: efter varje boss kommer en rad i meddelanden och chatten med tid, snittskada och maxskada från monster och från boss, hur mycket du läkt och antal dödsfall.
- **Att veta:** `DST` håller mätarens siffror och `KS`/`ksMul()` kill streaken. TOPF har fått nyckeln `ks`.
**Filer:** `js/11-start.js`, `js/3-strid.js` (topWrite)

### v149 · 2026-12-08 · Muse
**Kategorier:** 3D
- Granarna i Urskogens hjärta är hälften så höga och smalare, och väggar som gränsar till öppet på två sidor blir gläntor utan gran — lättare att navigera och se stigarna.
- **Att veta:** stenbanken under ritas ändå, så inga hål uppstår i väggarna. 2D lämnas orörd.
**Filer:** `startby/zon.js`

### v148 · 2026-12-08 · Muse
**Kategorier:** UI, Teknik
- Uppdateringsrutan visar versionsnummer och laddar om via ?mv=<version> så nya filer hämtas färskt på iOS Safari (location.reload() laddade ofta cachad index.html och rutan kom tillbaka).
- Rutan väntar med att visas mitt i bossfight, arenamatch, filmsekvens eller när spelaren är död, och kollar igen när fliken blir synlig.
- **Att veta:** nya `updReload(v)`, `updBusy()` och `updPend` i js/10-v11.js. `?mv=`-parametern läses inte av annan kod.
**Filer:** `js/10-v11.js`, `firebase-bridge.js`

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

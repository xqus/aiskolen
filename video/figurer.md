# Figurene

Alle figurene er tegnet i samme stil som Boble i designsystemet: flate former, blekk-strek på 7 px per 200 px høyde, runde hjørner og linjeender, prikk-øyne og smil. De finnes som SVG i [figurer/svg/](figurer/svg/) og som kode i [figurer/figurer.js](figurer/figurer.js), der du kan bytte armer, øyne og munn per bilde. Karakterarket i Claude Design (https://claude.ai/artifact/Wdqa89UdZ5kz8Dv6VA4V6x) viser alle sammen.

Lag SVG-filene på nytt etter en endring: `node video/figurer/lag-svg.cjs`.

## Boble (hovedfigur)

**Hvem:** Fortelleren. Snakker til seeren med fortellerstemmen (Grady, se stemme.md). Nysgjerrig, litt klønete, alltid på seerens side. Tar lappen sammen med seeren, litt foran.

**Ser ut som:** Den firkantede, gule snakkeboblen fra logoen, med halen nede til venstre, stokkarmer med prikk-hender, to bein og gule sko.

**Regler (fra designsystemet):**
- Kroppen er alltid `sol` (#F2C14E), streken `blekk` (#1B2733), skoene `sol`. Ikke bytt farge på Boble, heller ikke for å vise humør. Humøret vises med øyne, munn og armer.
- Én Boble per bilde.
- Ingen tekst inne i Boble. Ansiktet er alltid synlig.
- Boble tar aldri plassen fra innholdet. I skjermopptak står Boble i et hjørne, maks en tredjedel av høyden.
- Boble er den som snakker. Når Boble er i bildet og talen går, har Boble lip sync (se under). Ute av bildet er Boble voiceover.
- Ingen andre figurer snakker. Vakta, Stempelet og hverdagsfolkene reagerer med mimikk, kroppsspråk og lydeffekter.

**Positurer (armer):** `hvile`, `vinker`, `peker`, `jubler`, `tenker`, `viser`, `holder`, `skuldre` (vet ikke).

**Dreining:** `front`, `tre-kvart`, `side`, `bak`. Bruk side og bak bare i overganger (Boble går inn eller ut av bildet).

**Øyne:** `apne` (vanlig), `blunk`, `glade` (^ ^), `opp` (tenker), `side` (ser på noe ved siden av), `store` (overrasket), `skeptisk` (rynker brynene).

**Munnformer til lyd og lip sync:**

| Form | Brukes til |
|---|---|
| smil | hvile, lytter |
| A (lukket strek) | m, b, p og pauser |
| B (liten åpen) | de fleste konsonanter |
| C (vid åpen) | a, æ, latter |
| D (rund) | o, å, u |
| E (bred) | e, i, y |
| oi | «oi!», overrasket |
| stor | jubel, «ja!» |

**Lip sync (når Boble snakker i bildet):**

1. Lag munnformene fra lydklippet med [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync) (gratis, åpen kildekode). Bruk `--recognizer phonetic`, som virker på norsk: `rhubarb -r phonetic -f json -o rute3.json rute3.wav`.
2. Oversett Rhubarb-formene til Bobles munner:

| Rhubarb | Boble |
|---|---|
| X (stille) | smil |
| A (m, b, p) | A |
| B (de fleste konsonanter), G (f, v), H (l) | B |
| C (e, æ) | E |
| D (a) | C |
| E (o, å), F (u, w) | D |

3. Bytt munn per bilde med `figurer.js` (`KLFigurer.boble({ armer, oyne, munn })`), eller med de ferdige SVG-ene `boble-munn-A` … `boble-munn-E`.
4. Hold hver munnform minst 2 bilder (ca. 0,07 s), og la munnen gå til `smil` i pauser over 0,3 s.
5. Mangler Rhubarb: åpne og lukk munnen etter lydstyrken (B/C når det er lyd, A når det er stille). Det ser enklere ut, men holder i Shorts.

Positurer og øyne kan fortsatt byttes mens Boble snakker, men bare én ting om gangen (for eksempel armene, ikke armene og hele figuren samtidig).

**Blunk:** hvert 3.–5. sekund, i 2 bilder (ca. 0,07 s). Aldri i takt.

**Gange:** bytt mellom `boble-gange-a` og `boble-gange-b` hver 0,2 s, og flytt figuren 6–8 px per bilde. Liten hopp-bevegelse (4 px opp og ned) i takt.

**Bevegelse:** Boble kommer inn med et lite sprett (litt over målet, så tilbake). Ved jubel: hopp på 40 px, landing med litt «squash» (skaler 1,06 bred og 0,94 høy i 2 bilder).

## Vakta (fareskiltet)

**Hvem:** Den som sier «Stopp litt!». Skeptisk, men snill. Dukker opp ved vanlige feil, svindel og kildekritikk, og går igjen når faren er forklart.

**Ser ut som:** En varseltrekant i `rogn` med lys flate inni, ansikt med rynkede bryn, stokkarmer og lyse rogn-sko.

**Positurer:** `hvile`, `stopp` (hånden opp), `peker`, `hender` (begge hender opp, «oi!»).

**Regler:** Vakta skal advare, ikke skremme. Ingen sinte munner, ingen sirener eller blinking. Vakta står alltid sammen med ordene «Vanlig feil» eller «Vær på vakt» og en løsning («Gjør heller dette»).

**Lyd:** en kort, dyp «bonk» eller to-tonet «dutt-dutt» når Vakta kommer inn.

## Stempelet («Bestått»)

**Hvem:** Den som feirer. Kommer bare på slutten, når sjekklisten er ferdig.

**Ser ut som:** Et rundt stempel i `mose-lys` med stiplet ring og hake, litt på skrå, med glade øyne og stor munn.

**Positurer:** `jubler`, `hvile`, `tommel`.

**Bevegelse og lyd:** «dunk» ned på skjermen, en liten rist i bildet (4 px, 0,15 s), så teksten «Bestått». Et lite tusj-pling.

## Hverdagsfolk

Enkle mennesker med prikk-øyne og smil, ulike hudtoner og hår. Ingen detaljerte ansikter. De er seerne: de har problemet videoen løser, og de jubler til slutt.

| Navn (fritt å bytte) | Ser ut som | Typiske historier |
|---|---|---|
| Randi | pensjonist, grått hår i knute, briller, fjord-genser | svindel-SMS, barnebarn, julebrev, slektsforskning |
| Jonas | småbarnsforelder, kort hår og skjegg, mose-genser | ukemeny, hytta, bilen, regnskap |
| Amira | ungdom, krøllete hår, hettegenser i rogn | lekser, kildekritikk, sosiale medier |

Hver person finnes i positurene `hvile`, `mobil` (holder telefonen) og `vinker`.

## Rekvisitter

- **L-skiltet**: vignett, merke i hjørnet, overgang («L» glir over skjermen).
- **Lappen** (førerkort-faktaboksen): workshop-trailere og starten av lange videoer.
- **Veien med midtstripe**: overganger mellom deler og fremdrift.
- **Claude-vinduet** (forenklet): animerte forklaringer. Ekte skjermopptak er best i «Kopier og prøv», men når det ikke finnes opptak, kan «Kopier og prøv» lages med det forenklede vinduet: prompten skrives og sendes, svaret vises som grå linjer med én eller to markerte nøkkelsetninger. Ikke dikt opp lange svar. Bruk aldri Anthropic sin logo eller stjerne.
- **Gnister** (fireuddet stjerne i sol): «aha!». Maks tre i bildet.

## Nye figurer og positurer

1. Tegn i samme stil (se reglene over) eller lag et utkast med Higgsfield (Nano Banana 2 eller Recraft vektor) med Boble-SVG-en som referanse, og tegn det om til SVG.
2. Legg det inn i `figurer.js`, så det kan styres per bilde.
3. Kjør `node video/figurer/lag-svg.cjs` og oppdater karakterarket.

Bruk aldri KI-generert video av Boble (bilde-til-video) uten å se gjennom hvert bilde: modellene endrer gjerne fasong, farge og antall fingre. Animasjon fra SVG-ene er tryggere og billigere.

# KI-lappen video: instruks til Claude Code

Denne fila kopieres til arbeidsmappen for video (`~/KI-lappen-video/CLAUDE.md`). Den gjelder alle videoer for KI-lappen (kilappen.no).

## Hvem og hva

- KI-lappen lærer vanlige folk i Norge å bruke KI. Seerne er ikke tekniske. Enkel, vennlig bokmål. Skriv «du».
- Skriv «Claude» der det går, ellers «assistenten» eller «KI-en». Aldri «han» eller «hun» om KI.
- Kjørelæreren er fortellerstemmen, laget med Higgsfield (alltid samme stemme, se `aiskolen/video/stemme.md`). Boble er eleven og snakker ikke med ord.

## Les først

Instruks-pakken ligger i `aiskolen/video/`:
- `konsept.md`: seriene og det faste forløpet (Problemet → Vignett → Ideen → Kopier og prøv → Vanlig feil → Sjekkliste → Neste time)
- `figurer.md`: Boble, Vakta, Stempelet og hverdagsfolk, med regler
- `stilguide.md`: farger, skrift, bevegelse, lyd, undertekster, trygg sone, KI-merking
- `formater.md`: YouTube lang, Shorts, Reels, karusell, Stories
- `maler/`: manus, storyboard, trailere, publisering og ferdige bestillinger
- `look/ki-lappen-video.css` + `look/fonts/`: utseendet (kopier inn i hvert prosjekt)
- `figurer/svg/`: alle figurene som SVG; `figurer/figurer.js` når munn og øyne skal byttes per bilde

**Repoet er fasit.** Alt du trenger (konsept, figurer som SVG, stil, fonter, maler og manus) ligger i `aiskolen/video/`. Karakterarket i Claude Design er bare en oversikt for mennesker, og du trenger ikke åpne det. Er det uenighet mellom karakterarket og filene i repoet, gjelder repoet.

Innholdet til videoene hentes fra leksjonene i `aiskolen/innhold/kurs/` (kurs) og `aiskolen/innhold/blogg/` (KI-posten).

## Arbeidsmåte (alltid)

1. **Manus først.** Bruk malen for formatet. Ca. 130 ord per minutt tale. Vis manuset og vent på godkjenning.
2. **Storyboard før animasjon.** Én rute per setning eller avsnitt, med nummer, tid og hva som vises. Gjerne A/B-forslag på ruter der det er tvil. Vent på «Storyboardet er godkjent».
3. **Lag filmen med HyperFrames** (bruk `/hyperframes`-skillen) i `prosjekter/ÅÅÅÅ-MM-DD-kort-navn/`. Kopier inn `look/` og figurene du trenger.
4. **Forhåndsvis i nettleseren.** Rett med tidspunkt («ved 0:12 …»). Rendre først når Audun sier at den er god.
5. **Lyd:** Lag talen med Higgsfield etter `stemme.md`: spør om pris først, ett lydklipp per avsnitt, bruk uttaleteksten. La Audun høre før du bygger videre. Lærdom fra video 001: korte setninger kan bli uttalt dansk, så lag dem i samme klipp som nabosetningen og del klippet ved pausen med ffmpeg (`silencedetect`). Ikke bruk `batch_size` over 1 (ett klipp, full pris for alle). Lydklippene bestemmer lengden på rutene, ikke tidene i manuset. Kjør Whisper (norsk modell) på talen for ordtidsstempler, og sett grafikk og undertekster på ordene. Musikk lavt under talen, ferdig mix ca. −14 LUFS.
6. **Undertekster:** brent inn i Shorts og Reels, SRT-fil til lange YouTube-videoer. Les korrektur på navn: Claude, KI-lappen, Boble.
7. **Publiseringspakke:** tittel, beskrivelse med kapitler, KI-merking, emneknagger, miniatyrbilde. Se `maler/publisering.md`.
8. **Lær av hver film:** spør hva Audun rettet, og foreslå en endring i instruks-pakken (i repoet) hvis det er noe som bør gjelde neste gang.

## Faste regler

- Shorts og Reels: sentrer alt på x = 540, innenfor 150–930 px. Undertekster 56 px, maks to linjer (se stilguide.md).
- Følg designsystemet: papirbakgrunn, harde kanter, ingen gradienter, glass eller 3D. Én handlingsfarge (fjord).
- Boble er alltid gul (`sol`), én Boble per bilde, ingen tekst inne i Boble.
- Rolig tempo. Ingen blinking eller raske kutt. Tekst står lenge nok til å leses.
- Bruk aldri Anthropic sin logo eller stjerne som pynt. Claude-appen vises bare i ekte skjermopptak.
- Ingen ekte personer i KI-lagde bilder, ingen klonede stemmer, ingen deepfakes.
- Spør om pris før du bruker noe som koster penger eller kreditter (Higgsfield, HyperFrames Pro, skyrendring).
- Videofiler legges aldri i git. Bare manus, storyboard og HTML-kilder kan lagres i repoet.
- Sjekk påstander om Claude mot support.claude.com før de havner i en video. Merk forskjeller mellom abonnement og mobil/PC.

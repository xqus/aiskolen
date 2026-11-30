# Installer videoverktøyene (for Audun)

Dette setter opp redigeringsoppsettet fra videoen på din egen datamaskin, med Claude Code som gjør jobben. Du trenger ca. 20–30 minutter, og det meste er venting.

## Hva som installeres

| Verktøy | Hva det gjør | Pris |
|---|---|---|
| **Claude Code** | Claude på datamaskinen, som lager og redigerer filmene for deg | i abonnementet ditt |
| **Node.js 22 eller nyere** | trengs for å kjøre HyperFrames | gratis |
| **FFmpeg** | gjør bilder og lyd om til videofil, klipper og justerer lyd | gratis |
| **HyperFrames** (fra HeyGen) | redigeringsprogrammet fra videoen: lager film av HTML, med forhåndsvisning i nettleseren før den rendres | gratis og åpen kildekode |
| **HyperFrames-skillene til Claude Code** | lærer Claude Code hvordan HyperFrames brukes (planlegge, animere, undertekster, rendre) | gratis |
| **Whisper** (whisper.cpp) | gjør tale om til tekst med tidspunkt for hvert ord, lokalt på maskinen | gratis |
| **NB-Whisper** fra Nasjonalbiblioteket | Whisper-modell trent på norsk, som skriver bokmål mye bedre | gratis |
| **Higgsfield-koblingen i Claude Code** | lager fortellerstemmen (og musikk og lydeffekter). Allerede satt opp hos Audun | kreditter |
| *Valgfritt:* **HyperFrames Studio** | egen app der du kan redigere ved å peke og skrive. Gratisplan finnes | gratis / Pro 25 USD i mnd |

Alt kjører på maskinen din. Opptakene sendes ikke noe sted, bortsett fra det du selv ber Claude se på.

## Før du starter

- En Mac (Apple Silicon er raskest) eller en Windows-PC. På Windows anbefaler HyperFrames og Whisper ofte WSL; Claude Code ordner det hvis du sier at du bruker Windows.
- Minst 10 GB ledig plass (modeller og videofiler er store).
- Claude Code. Har du det ikke: følg «Install Claude Code» på https://code.claude.com/docs (Mac: én linje i Terminal), eller bruk Claude Code-fanen i Claude-appen på datamaskinen.

## Steg 1: Lag en mappe og start Claude Code

1. Åpne Terminal (Mac) eller PowerShell (Windows).
2. Skriv:

```bash
mkdir -p ~/KI-lappen-video
cd ~/KI-lappen-video
claude
```

## Steg 2: Lim inn denne bestillingen

Kopier hele blokken og lim den inn i Claude Code. Claude Code spør om lov før hver installasjon. Les hva det vil gjøre, og si ja når det stemmer med listen over.

```text
Hei! Jeg vil sette opp en arbeidsplass for å lage videoer til KI-lappen (kilappen.no) i denne mappen.
Gjør dette, ett steg om gangen, og forklar kort på norsk hva du gjør før du ber om lov:

1. Sjekk hva som allerede er installert: Node.js (må være 22 eller nyere), FFmpeg, Git og Homebrew (på Mac).
   Installer det som mangler. På Mac: bruk Homebrew. På Windows: si fra, så finner vi beste vei.
2. Klon repoet mitt xqus/aiskolen inn i undermappen «aiskolen» (bruk GitHub-innloggingen min; spør hvis det trengs).
   Instruks-pakken for video ligger i aiskolen/video/. Les aiskolen/video/README.md og aiskolen/video/CLAUDE.md.
3. Lag CLAUDE.md i denne mappen med bare linjen «@aiskolen/video/CLAUDE.md» (da leses instruksen rett fra repoet, og blir ny hver gang jeg puller), og lag mappene «prosjekter» og «lyd».
4. Installer HyperFrames-pluginen til Claude Code:
   claude plugin marketplace add heygen-com/hyperframes
   claude plugin install hyperframes@hyperframes
   (Dette er den offisielle fra github.com/heygen-com/hyperframes. Ikke installer kopier fra andre.)
5. Installer whisper.cpp (på Mac: brew install whisper-cpp).
   Last ned en norsk modell: se etter NB-Whisper fra Nasjonalbiblioteket (NbAiLab på Hugging Face) i ggml-format
   (medium eller large). Finnes den ikke i ggml-format, bruk OpenAI sin «large-v3-turbo» for whisper.cpp.
   Legg modellen i ~/KI-lappen-video/modeller/ og fortell meg hvilken du valgte.
   Installer også Rhubarb Lip Sync (github.com/DanielSWolf/rhubarb-lip-sync, siste utgivelse for maskinen min) til munnbevegelsene til Boble.
6. Test oppsettet:
   a) Lag et testprosjekt med HyperFrames i prosjekter/test: 5 sekunder, 1080×1920, papirbakgrunn,
      Boble fra aiskolen/video/figurer/svg/boble-vinker.svg som spretter inn, og tittelen «Hei fra KI-lappen»
      med fontene og fargene fra aiskolen/video/look/.
   b) Åpne forhåndsvisningen i nettleseren, så jeg kan se den.
   c) Når jeg sier at den ser bra ut: rendre den til MP4.
   d) Ta opp 10 sekunder lyd (eller bruk en lydfil jeg gir deg) og lag en transkripsjon med tidspunkt for hvert ord.
7. Til slutt: skriv en kort oppsummering i OPPSETT.md i denne mappen: hva som er installert, versjonene,
   hvor modellen ligger, og kommandoene for forhåndsvisning, rendring og transkripsjon.
```

Når testfilmen spilles av og transkripsjonen ser riktig ut, er alt klart.

## Steg 3 (valgfritt): HyperFrames Studio

Vil du heller redigere ved å peke og skrive enn i Terminal? Last ned HyperFrames Studio fra https://hyperframes.studio (Mac, Windows og Linux). Gratisplanen holder til å begynne med. Studio kan bruke din egen Claude Code, så du trenger ikke Pro for å bruke Claude. Pro gir HeyGen sine egne video-, stemme- og musikkmodeller og koster penger.

## Etterpå: slik lager du en video

Start Claude Code i `~/KI-lappen-video` og skriv for eksempel:

```text
Lag en Short i serien «Ett minutt med Boble» om leksjon 3 i grunnkurset (gode spørsmål gir gode svar).
Følg instruks-pakken i aiskolen/video. Start med manus og storyboard, og vent på at jeg godkjenner.
```

Flere ferdige bestillinger: [maler/bestillinger.md](maler/bestillinger.md).

## Vedlikehold

- Oppdater HyperFrames-skillene av og til: kjør `/plugin` i Claude Code, velg Marketplaces → hyperframes → Enable auto-update.
- Hent nyeste instruks-pakke: Claude Code gjør `git -C aiskolen pull` selv ved start (står i CLAUDE.md).
- **Har du en gammel kopi av CLAUDE.md** i `~/KI-lappen-video`: erstatt hele innholdet med linjen `@aiskolen/video/CLAUDE.md`. Da trenger du aldri kopiere den igjen.
- Ferdige videoer tar mye plass. Flytt dem til en ekstern disk eller sky når de er publisert. Legg aldri videofiler i git-repoet.

## Hvis noe går galt

- **«command not found: claude»:** lukk og åpne Terminal på nytt.
- **HyperFrames klager på Node-versjonen:** be Claude Code installere Node 22 (for eksempel med Homebrew eller nvm).
- **Rendringen er treg:** normalt for lange videoer. Rendre bare når forhåndsvisningen er godkjent. HyperFrames kan også rendre i skyen (`hyperframes cloud render`), men det krever innlogging.
- **Whisper skriver «Klod» i stedet for «Claude»:** gi Whisper en liste med ord (prompt) som Claude, KI-lappen, Boble, Higgsfield. Be Claude Code legge det inn som standard.

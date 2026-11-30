# Stilguide for video

Video bygger på designsystem v1 (https://claude.ai/artifact/HoAVZsBQAHCNhLSRsV8nMN). Alt her er tilpasset bevegelse og små mobilskjermer. CSS-en ligger i [look/ki-lappen-video.css](look/ki-lappen-video.css), fontene i [look/fonts/](look/fonts/).

## Bildet

- **Bakgrunn:** alltid `papir` (#F7F3EC). Lange videoer kan bruke `fjord-lys` eller `sol-lys` som bakgrunn for en hel del, for å skille delene.
- **Kort som klistremerker:** `flate` med blekk-strek og den harde skyggen (8 px rett ned i video). Ingen myke skygger, glass, gradienter eller 3D.
- **Én handlingsfarge:** `fjord` for det seeren skal gjøre (prompten, knappen, «Abonner»). `sol` er Boble og markeringstusjen. `mose` = riktig, `rogn` = feil. Mose og rogn står alltid med et ord eller tegn (✓, !).
- **Én sterk aksent per bilde,** som i illustrasjonene.
- **Strek:** 4 px på 1080 px bredde (6 px på 1920). Figurene: 7 px per 200 px høyde, skaler hele figuren.
- **Malte fjordbilder** (fra forsiden) kan brukes som bakgrunn i vignetten og på miniatyrbilder, men aldri med flate illustrasjoner oppå, unntatt Boble.

## Skrift

| Bruk | Skrift | Størrelse 16:9 (1920) | Størrelse 9:16 (1080) |
|---|---|---|---|
| Titler | Amulya Bold | 96–120 px | 84–100 px |
| Nøkkelord og tall | Amulya Bold | 160–240 px | 140–200 px |
| Brødtekst på kort | Synonym | 40–48 px | 40–44 px |
| Prompt («Kopier og prøv») | Synonym | 36–40 px | 36–40 px |
| Undertekster | Amulya Bold | 52 px | 56 px, maks to linjer |

- Overskrifter som setninger: stor forbokstav bare først. «Gode spørsmål gir gode svar».
- Maks 7 ord på et titteltkort. Maks 3 linjer på et kort.
- Uthev med markeringstusjen (gul strek bak ordet), ikke med farge på teksten.
- Ingen emoji i bildet.

## Bevegelse

**Grunntempo: rolig og vennlig.** Én takt = 0,5 s.

| Hva | Inn | Ut | Kurve |
|---|---|---|---|
| Figurer og kort | 1 takt, med lite sprett (overskyting ca. 6 %) | 0,5 takt | `--inn` |
| Tekst | 0,5–1 takt, glir 24 px opp og tones inn | 0,5 takt | `--rolig` |
| Overgang mellom deler | L-skiltet eller veien sveiper over, 1 takt | | `--rolig` |
| Kamera (zoom inn på skjermopptak) | 1–2 takter, maks 1,6× | | `--rolig` |

- **Ting står stille lenge nok til å bli lest:** minst 1 s per 4 ord, pluss 1 s.
- **Én ting beveger seg om gangen.** Kommer et kort inn, står Boble stille.
- **Ingen blinking, ristende tekst eller raske kutt hvert sekund.** Unntak: Stempelet gir en liten rist (4 px, 0,15 s).
- **Klikk i skjermopptak:** gul ring (`sol`) som vokser og forsvinner på 0,4 s, som i GIF-ene på nettsiden.
- **Tidspunkt for animasjon følger talen:** grafikk kommer inn på ordet den viser (bruk ordtidsstemplene fra Whisper).

## Lyd

- **Tale:** fortellerstemmen fra Higgsfield, alltid den samme (se [stemme.md](stemme.md)). Lag talen avsnitt for avsnitt, ikke hele manuset i ett, så du kan lage ett avsnitt på nytt uten å betale for alt. Talen er alltid tydeligst.
- **Musikk:** rolig, lys, akustisk (gitar, piano, lett perkusjon). Ca. −20 dB under talen (ca. −28 LUFS for musikken alene), litt høyere i vignetten og sluttskjermen. Bruk musikk med klar lisens: YouTube Audio Library, Instagram sitt bibliotek, eller musikk laget i Higgsfield (sjekk lisensen der).
- **Lydlogo:** et lite tusj-«pling» (to toner opp) i vignetten og når Stempelet lander. Samme lyd hver gang.
- **Faste lyder:** pling (aha, tall dukker opp), myk «swoosh» (overganger), «bonk» (Vakta), «dunk» (Stempel), tasteklikk (prompt skrives). Lavt, aldri over talen.
- **Ferdig mix:** ca. −14 LUFS for YouTube og Instagram. HyperFrames eller ffmpeg (`loudnorm`) kan justere.
- **KI-stemme:** fortellerstemmen er KI-laget og merkes alltid (se under). Den skal aldri etterligne en ekte person, og vi kloner ikke andres stemmer.

## Undertekster og tekst

- **Shorts og Reels:** undertekster brent inn i bildet, alltid. De fleste ser uten lyd.
- **Lange YouTube-videoer:** last opp undertekstfil (SRT) på bokmål. Ikke brenn inn.
- Maks to linjer, ca. 32 tegn per linje, del ved naturlige pauser.
- Ordet som sies nå kan markeres med sol-bakgrunn (karaoke-stil), men bare i Shorts og Reels.
- Les gjennom: Whisper skriver feil på navn (Claude blir ofte «Klod»), «KI» og norske stedsnavn.

## Trygg sone (Shorts og Reels, 1080×1920)

Knappene og beskrivelsen i appene dekker deler av bildet. Hold tekst og ansikter innenfor:

- topp: 220 px fri
- bunn: 420 px fri
- høyre: 150 px fri (knappene)
- venstre: 150 px fri (samme som høyre, så innholdet står midt i bildet)

**Sentrer på midten av bildet (x = 540), ikke i sonen.** Sonen er asymmetrisk, så innhold sentrert i den havner 39 px for langt til venstre. Sentrer i stedet innenfor 150–930 px (venstre og høyre 150 px, i video 001 gjaldt det også tittel, kort og undertekster). Undertekster: 56 px, ramme 820 px bred sentrert på 540, maks to linjer (del lange setninger i to blokker).

**Kort og punktlister (video 003):** Tekst i kort brytes lett til to linjer, og da vokser kortet og havner oppå neste. Gi punktkort bredde nok til lengste tekst på én linje (ca. 610 px ved 40 px skrift), og sett radavstand minst 125 px, ikke bare høyde + luft. Sjekk den lengste teksten i snapshot før du godkjenner storyboardet.

`.kl-trygg` i CSS-en har topp, bunn og høyre som over; venstre er satt til 150 px så den er symmetrisk. Miniatyrbildet til Shorts er et bilde fra filmen; velg et der Boble og tittelen er i midten.

## Ærlighet og merking av KI

- **Si det når KI er brukt.** Fast linje i beskrivelsen: «Animasjonene er laget med hjelp av Claude og HyperFrames. Fortellerstemmen er laget med KI (Higgsfield).» Juster etter hva som faktisk er brukt.
- **YouTube:** kryss av for «endret eller syntetisk innhold» når noe realistisk er laget med KI (for eksempel en KI-stemme som høres ut som en ekte person, eller et realistisk bilde). Tydelig tegnede figurer trenger det normalt ikke. Sjekk YouTube sin hjelpeside når du er i tvil.
- **Instagram:** slå på «KI-info» når bilde eller video er laget eller tydelig endret med KI.
- **EUs KI-lov:** fra 2. desember 2026 skal KI-verktøy merke det de lager, og den som deler en deepfake skal si fra. Vi lager ikke deepfakes, og viser aldri ekte personer i KI-lagde bilder eller med klonet stemme.
- **Skjermopptak av Claude:** vis ekte bruk, ikke pyntede svar. Får Claude noe feil, er det en god «Vanlig feil».
- Ikke bruk Anthropic sin logo, stjerne eller farger som merke for kanalen. Claude-appen vises bare i skjermopptak.

## Personvern i opptak

- Bruk en egen nettleserprofil eller konto for opptak, uten egne samtaler i sidelisten.
- Ikke vis e-post, telefonnummer, navn på andre eller ekte dokumenter. Lag eksempeldata (med Claude).
- Sjekk hele opptaket før publisering: varsler og faner kan avsløre mye.

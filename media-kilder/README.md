# Kilder for GIF-animasjoner

Hver GIF er en liten HTML-side med en `render(t)`-funksjon. Slik lager du GIF-en:

```bash
mkdir -p frames && node frames.cjs "$PWD/01-kopier-og-prov.html" frames 13 15 800 500
ffmpeg -framerate 15 -i frames/f%04d.png \
  -vf "split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" \
  ../innhold/media/grunnkurs/01-hva-er-ki/kopier-og-prov.gif
```

Argumenter til frames.cjs: html-fil, mappe, varighet (sek), bilder per sek, bredde, høyde. Krever Playwright og ffmpeg.

Kildene laster `stil.css` (skrifter fra node_modules, så kjør `npm ci` først). Fargene kan også kopieres fra `farger.sed`, som oversetter den gamle paletten til den nye.

## Stilguide for illustrasjoner og GIF-er

Mockup i Claude Design: https://claude.ai/artifact/KFMdg3i1griPZR1gZ4jh6o (tavla «Illustrasjonsstil»).

**Formspråk.** Flate former, mørk strek på 4–5 px (`#1B2733`) med runde ender og hjørner, store runde hjørner på flater. Én varm aksentfarge per bilde. Ingen gradienter, skygger eller emoji.

**Maskoten Boble.** En gul snakkeboble med to øyne og et smil (se `src/favicon.svg`). Boble står for Claude i illustrasjonene. Glad (gul) for tips, tenker (blå `#DCE7F1`) for forklaringer, varsler (rosa `#F6DDD3`, åpen munn) for «vær på vakt». Bruk aldri Anthropic sin logo eller stjerne, og ikke kopier knapper eller logoer fra Claude-appen.

**Folk.** Hverdagsfolk med varierte hudtoner, alder og frisyrer. Bare øyne og munn, ingen detaljerte ansikter.

**Skjermer.** Enkle rammer i `#FFFDF8` med mørk strek. Tekst som ikke skal leses er grå streker (`#B7C3CE`).

**Farger**

| Navn | Hex | Bruk |
|---|---|---|
| Papir | `#F7F3EC` | bakgrunn |
| Hvit | `#FFFDF8` | kort, vinduer |
| Blekk | `#1B2733` | strek og tekst |
| Fjord | `#1E4E79` | hovedfarge, knapper, fremheving |
| Is | `#DCE7F1` | lys blå flate, brukerens meldinger |
| Sol | `#F2C14E` | Boble, gule markeringer (lys: `#FCEFD0`) |
| Mose | `#2F8A5F` | riktig, fullført (lys: Lyng `#E3EEE7`) |
| Rogn | `#E36B4B` | advarsel, «vær på vakt» (lys: `#F6DDD3`) |

**Skrift.** Overskrifter: Bricolage Grotesque 800. Brødtekst: Inter. Begge er selvhostet. I SVG-filer som vises med `<img>` lastes ikke skriftene, så bruk `font-family="Inter, Arial, sans-serif"` og la god plass rundt teksten.

**GIF-er.** 800 × 500, 15 bilder per sekund, 6–14 sekunder, rolig tempo og ingen blinking. Hold dem under 300 kB.

**Alt-tekst.** Hver illustrasjon har `<title>` og `<desc>` i SVG-en, og alt-tekst i leksjonen som sier hva bildet viser.

## Samtale-animasjoner (fra leksjon 2)

`chat-motor.js` lager «Kopier og prøv»-animasjoner av en samtale. Lag en liten HTML-fil som setter `window.CFG` (se `02-kopier-og-prov.html`) og laster motoren. Varigheten regnes ut automatisk.

```bash
node lag-gif.cjs 02-kopier-og-prov.html ../innhold/media/grunnkurs/02-din-forste-samtale/kopier-og-prov.gif
```

`lag-gif.cjs` tar bildene, lager GIF-en med ffmpeg og leser varigheten fra `window.DUR`. Andre animasjoner kan også bruke den, så lenge de setter `window.DUR` og har en `render(t)`-funksjon.

## Artifact-animasjoner (Claude-kurset)

`artefakt-motor.js` virker som `chat-motor.js`, men åpner et panel til høyre der artifacten bygges opp. Hver runde i `window.CFG.runder` har `art`: en liste med HTML-blokker. Blokker eller deler med `class="ny"` blir markert i gult når de endres. Se `claude-01-kopier-og-prov.html`.

```bash
node lag-gif.cjs claude-01-kopier-og-prov.html ../innhold/media/claude/01-artifacts/kopier-og-prov.gif
```

Illustrasjonene (hero, vanlig feil) til Claude-kurset lages av `claude-illustrasjoner.py` (`python3 claude-illustrasjoner.py`).

## Grunnkurset, leksjon 5–9 (trygg KI hjemme og på jobb)

Illustrasjonene lages av `grunnkurs/lag-svg.py` (kjør `python3 media-kilder/grunnkurs/lag-svg.py` fra repo-roten). GIF-ene lages fra `grunnkurs-NN-kopier-og-prov.html` med `lag-gif.cjs`. Samtale-animasjonene i grunnkurset setter `plassholder: 'Skriv til KI-assistenten …'` siden kurset er verktøynøytralt.

## Klikk-animasjoner («Slik gjør du det»)

`ui-motor.js` tegner et forenklet Claude-grensesnitt (sidemeny, meldingsfelt, menyer) og viser med en peker og en gul ring hvor du skal trykke. Ingen logo, og brukeren heter Kari.

- `ui-prosjekt.js`: felles oppskrift for «lag et prosjekt» (styres av `window.P = { navn, instruks }`).
- `ui-oppskrifter.js`: de andre oppskriftene. HTML-filen setter `window.OPPSKRIFT = 'navn'`.
- Et steg er `{ skjerm, pek: 'data-id', tekst }`, `{ skjerm, skriv: 'data-id', verdi, tekst }` eller `{ skjerm, tekst, hold, utenNummer: true }`.
- Engelske knappenavn skal stemme med support.claude.com. Sjekk dem når Claude endrer grensesnittet.

```bash
node lag-gif.cjs ui-08-last-opp.html ../innhold/media/claude/08-filer-og-bilder/last-opp.gif
find ../innhold/media -name '*.siste.png' -delete
```

## Workshopen «Ditt eget designsystem»

«Kopier og prøv»-GIF-ene lages fra `workshop-ds-NN.html` med `artefakt-motor.js`. Felles byggeklosser (fargeprøver, rader) ligger i `ds-felles.js`, som lastes først. Klikk-GIF-ene er oppskriftene `ds-output-design`, `ds-higgsfield` og `ds-innstillinger` i `ui-oppskrifter.js` (HTML-filer `ui-ds-*.html`). Toppbildene lages av `workshop-illustrasjoner.py`.

## Workshopen «Nettside med inspirasjon»

Som over, men med `workshop-ns-NN.html` og `ns-felles.js` (lager landingssiden til «Bakeriet»). Klikk-GIF-en for eksport er oppskriften `ns-eksport` (`ui-ns-eksport.html`).

## Workshopen «Bilder til sosiale medier»

`workshop-sm-NN.html` med `sm-felles.js` (små innlegg i Bakeriets design) og `ds-felles.js`.

## Workshopen «Video og animasjon»

`workshop-va-NN.html` med `va-felles.js` (avspiller, tidslinje, lydspor, storyboard) og `ds-felles.js`.

# Fortellerstemmen

Audun bestemte 2026-11-29 at voiceover lages med Higgsfield, ikke med egen stemme. Higgsfield er koblet til Claude Code på Auduns maskin. Fra 2026-11-30 er det **Boble** som snakker med denne stemmen (se konsept.md). Audun er aldri med i bildet eller på lyd.

## Valgt stemme

| | |
|---|---|
| Stemme | **Grady** (oppsettet «Grady jevnere»), valgt av Audun 2026-11-29 |
| Modell i Higgsfield | **Eleven v4** (ElevenLabs) |
| Innstillinger | stabilitet **0,75**, likhet **0,8** |
| Språk | norsk bokmål, østnorsk uttale |
| Pris per minutt tale | *fylles inn* (sjekk med Higgsfield før hver video) |

Når stemmen er valgt, brukes den i **alle** videoer. Bytt bare om Audun ber om det, og oppdater da denne fila.

## Hvis stemmen skal byttes

1. Be Claude Code liste stemmene i Higgsfield som kan norsk, og si hva en prøve koster.
2. Lag den samme prøvesetningen med 3 stemmer:
   «Hei! Jeg heter Boble, og dette er kå-i-lappen. I dag lærer du å skrive en god beskjed til Klåd.»
   (Det er Boble som snakker i videoene, så stemmen må passe til Boble.)
3. Audun hører og velger. Ønsket preg: rolig, varm, voksen, tydelig, litt smil i stemmen. Ikke reklamestemme.
4. Skriv valget inn i tabellen over og commit.

## Uttale

KI-stemmer uttaler ofte navn og forkortelser feil. Manus har to tekster: **teksten** (som vises i undertekster) og **uttaleteksten** (som sendes til stemmen). Bytt bare ordene i lista under.

| Skrives | Uttaleteksten | Merknad |
|---|---|---|
| Claude | Klåd | engelsk uttale, én stavelse |
| KI | kå-i | |
| KI-en | kå-i-en | |
| KI-lappen | KI - Lappen | «kå-i-lappen» og «K I-lappen» ble feil i Eleven v4 (video 001); stor L og mellomrom rundt bindestreken ga riktig uttale |
| kilappen.no | KI - Lappen punktum no | |
| prompt | prompt | sjekk: skal ikke bli «prompte» |
| ChatGPT | tsjætt-dji-pi-ti | |
| Higgsfield | higgs-fild | |

Legg til nye ord her hver gang stemmen uttaler noe feil.

## Regler

- Lag talen avsnitt for avsnitt (én fil per rute eller del), så et avsnitt kan lages på nytt uten å betale for alt.
- Spør om pris før du lager noe. Hold deg innenfor det Audun har sagt ja til.
- Audun hører talen før den bygges inn i videoen.
- Kjør Whisper på den ferdige talen for ordtidsstempler. Undertekstene bruker *teksten*, ikke uttaleteksten.
- **Korte setninger kan bli dansk** i Eleven v4 (video 001, rute 1 og 5). Lag korte avsnitt sammen med nabosetningen i ett klipp, og del klippet ved pausen med ffmpeg (`silencedetect`) etterpå.
- `batch_size` over 1 gir bare ett klipp tilbake, men trekker pris for alle variantene. Ikke bruk det.
- Higgsfield tar maks 6 samtidige jobber: send 6 om gangen (resten gir «Rate limit»). Sjekk status med `jobs_wait` før du sender noe på nytt; en jobb som ser fast ut kan allerede være ferdig (video 006: to klipp ble betalt to ganger).
- Merk alltid i beskrivelsen at fortellerstemmen er laget med KI.
- Ingen kloning av andres stemmer, og stemmen skal ikke etterligne en kjent person.

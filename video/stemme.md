# Fortellerstemmen

Audun bestemte 2026-11-29 at voiceover lages med Higgsfield, ikke med egen stemme. Higgsfield er koblet til Claude Code på Auduns maskin.

## Valgt stemme

| | |
|---|---|
| Stemme | *valgt av Audun 2026-11-29 i Higgsfield*: navn/ID skrives inn her ved første video |
| Modell i Higgsfield | *fylles inn* |
| Innstillinger | *fylles inn* (fart, stabilitet, stil) |
| Språk | norsk bokmål, østnorsk uttale |
| Pris per minutt tale | *fylles inn* (sjekk med Higgsfield før hver video) |

Når stemmen er valgt, brukes den i **alle** videoer. Bytt bare om Audun ber om det, og oppdater da denne fila.

## Hvis stemmen skal byttes

1. Be Claude Code liste stemmene i Higgsfield som kan norsk, og si hva en prøve koster.
2. Lag den samme prøvesetningen med 3 stemmer:
   «Hei! Jeg heter Boble, og dette er kå-i-lappen. I dag lærer du å skrive en god beskjed til Klåd.»
   (Boble snakker ikke i videoene; setningen er bare en prøve.)
3. Audun hører og velger. Ønsket preg: rolig, varm, voksen, tydelig, litt smil i stemmen. Ikke reklamestemme.
4. Skriv valget inn i tabellen over og commit.

## Uttale

KI-stemmer uttaler ofte navn og forkortelser feil. Manus har to tekster: **teksten** (som vises i undertekster) og **uttaleteksten** (som sendes til stemmen). Bytt bare ordene i lista under.

| Skrives | Uttaleteksten | Merknad |
|---|---|---|
| Claude | Klåd | engelsk uttale, én stavelse |
| KI | kå-i | |
| KI-en | kå-i-en | |
| KI-lappen | kå-i-lappen | |
| kilappen.no | kå-i-lappen punktum no | |
| prompt | prompt | sjekk: skal ikke bli «prompte» |
| ChatGPT | tsjætt-dji-pi-ti | |
| Higgsfield | higgs-fild | |

Legg til nye ord her hver gang stemmen uttaler noe feil.

## Regler

- Lag talen avsnitt for avsnitt (én fil per rute eller del), så et avsnitt kan lages på nytt uten å betale for alt.
- Spør om pris før du lager noe. Hold deg innenfor det Audun har sagt ja til.
- Audun hører talen før den bygges inn i videoen.
- Kjør Whisper på den ferdige talen for ordtidsstempler. Undertekstene bruker *teksten*, ikke uttaleteksten.
- Merk alltid i beskrivelsen at fortellerstemmen er laget med KI.
- Ingen kloning av andres stemmer, og stemmen skal ikke etterligne en kjent person.

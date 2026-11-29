# YouTube-kanalen: kanalpakke

Alt som trengs for å sette opp KI-lappen på YouTube. Shorts er hovedformatet, lange videoer («Kjøretimen») kommer i tillegg. Bildene følger designsystemet (Amulya + Synonym, papir, fjord og sol, lappen-motivet), og logoen er den firkantede Boble med L-skilt.

## Bildene

| Fil | Mål | Hvor i YouTube Studio |
|---|---|---|
| [avatar.png](avatar.png) | 800 × 800 | Tilpasning → Merkevare → Bilde. Papirbakgrunn (anbefalt). |
| [avatar-fjord.png](avatar-fjord.png) | 800 × 800 | Alternativ med fjordblå bakgrunn, skiller seg mer ut i lister. Velg én. |
| [banner.png](banner.png) | 2560 × 1440 | Tilpasning → Merkevare → Bannerbilde |
| [banner-trygg-sone.png](banner-trygg-sone.png) | 2560 × 1440 | Bare til sjekk: viser hva som synes på TV, PC, nettbrett og mobil. Ikke last opp. |
| [vannmerke.png](vannmerke.png) | 150 × 150, gjennomsiktig | Tilpasning → Merkevare → Vannmerke for video. Vis «Hele videoen». |

- YouTube viser profilbildet som en sirkel. Boble og L-skiltet ligger innenfor sirkelen.
- Banneret: logo, navn, slagord og nettadressen ligger i den trygge sonen (1546 × 423 midt i bildet), så alt viktig synes på mobil. L-skiltet til venstre og Stempelet til høyre er pynt som bare synes på PC og TV. Én Boble per bilde, som i designsystemet.
- Vannmerket vises på lange videoer. Shorts viser det ikke.
- Lag bildene på nytt etter en endring: `node video/kanal/lag-bilder.cjs` (krever Playwright). Kildene er HTML i [kilder/](kilder/).

## Navn og handle

- **Kanalnavn:** KI-lappen
- **Handle, førstevalg:** `@kilappen` (samme som nettadressen, lett å si og skrive)
- **Reserver, i denne rekkefølgen:** `@ki-lappen`, `@kilappen.no`, `@kilappen_no`

Jeg fikk ikke sjekket om de er ledige (YouTube er stengt fra min maskin). Skriv inn førstevalget i Studio, så sier YouTube fra med en gang.

## Kanalbeskrivelse

Lim inn under Tilpasning → Grunnleggende info → Beskrivelse (maks 1000 tegn, denne er ca. 640):

```text
Lær KI på enkel norsk. Én ting om gangen.

KI-lappen er som en kjøretime for kunstig intelligens. Korte videoer viser hvordan du bruker Claude og andre KI-verktøy i hverdagen: skrive bedre beskjeder, lage ukemeny, sjekke fakta og unngå svindel. Ingen forkunnskaper trengs.

Her finner du:
• Ett minutt med Boble: ett tips på under ett minutt
• Vakta!: svindel og kildekritikk
• Før og etter: en vag beskjed mot en god
• KI-ord: ett ord forklart enkelt
• Kjøretimen: hele leksjoner, steg for steg

Alle kursene er gratis på kilappen.no.

Om videoene: Fortellerstemmen er laget med KI (Higgsfield). Animasjonene er laget med hjelp av Claude. Skjermopptakene er ekte.
KI-lappen er et uavhengig kurs og er ikke laget av eller tilknyttet Anthropic.
```

## Lenker

Tilpasning → Grunnleggende info → Lenker. Den første vises ved siden av beskrivelsen.

| Tittel | Adresse |
|---|---|
| Gratis KI-kurs | https://kilappen.no |
| Alle kursene | https://kilappen.no/kurs/ |
| Workshops | https://kilappen.no/workshops/ |
| KI-posten (nyhetsbrev) | https://kilappen.no/ki-posten/ |

Legg til Instagram når kontoen finnes. Kontakt-e-post (for henvendelser) fylles inn av Audun.

## Nøkkelord

Innstillinger → Kanal → Grunnleggende info → Nøkkelord:

```text
KI-lappen, kunstig intelligens, KI, KI på norsk, lær KI, KI for nybegynnere, Claude, Claude på norsk, prompt, gode prompter, KI i hverdagen, KI-svindel, kildekritikk, personvern, digital hverdag, KI-kurs, gratis KI-kurs, chatbot, KI-tips
```

## Standardverdier for opplasting

Innstillinger → Standardverdier for opplasting. Da står dette ferdig i hver nye video, og du bytter bare ut det i hakeparentes.

**Tittel:** la stå tom (skrives per video).

**Beskrivelse (Shorts, standard):**

```text
[Én setning om hva du lærer.]

Hele leksjonen er gratis: https://kilappen.no/[sti]

Fortellerstemmen er laget med KI (Higgsfield). KI-lappen er et uavhengig kurs og er ikke tilknyttet Anthropic.

#kilappen #KI #Claude
```

For lange videoer, bruk beskrivelsen med kapitler i [../maler/publisering.md](../maler/publisering.md).

**Andre standardverdier:**

- Synlighet: Privat (du publiserer selv etter sjekklisten)
- Kategori: Utdanning
- Språk i videoen og tittel/beskrivelse: norsk (bokmål)
- Lisens: Standard YouTube-lisens
- Kommentarer: på, «Hold tilbake potensielt upassende kommentarer»
- Tagger: `KI-lappen, KI, kunstig intelligens, Claude, KI på norsk, KI-tips`

**Per video (kan ikke settes som standard):**

- Målgruppe: «Nei, ikke laget for barn».
- Endret eller syntetisk innhold: YouTube krever avkrysning når noe realistisk er laget med KI (for eksempel en ekte person som sier noe de ikke har sagt). Animasjonene og fortellerstemmen trenger det normalt ikke, men vi opplyser alltid om stemmen i beskrivelsen. Er du i tvil: kryss av.

## Kanaloppsett

- **Land:** Norge. **Kanalens språk:** norsk.
- **Spillelister** (én per serie): «Ett minutt med Boble», «Vakta! Svindel og kildekritikk», «Før og etter», «KI-ord», «Ukas KI-post på 60», «Kjøretimen».
- **Startsiden** (Tilpasning → Oppsett): Shorts øverst, så spillelistene i rekkefølgen over. Kanaltraileren for de som ikke abonnerer ennå.
- **Fest en kommentar** på hver video med lenken til leksjonen.

## Kanaltrailer (idé, ca. 30 s, 16:9 og 9:16)

Vises for de som ikke abonnerer ennå. Følger det faste forløpet i kortversjon.

| Tid | Bilde | Stemmen (Grady) |
|---|---|---|
| 0–4 s | Randi ser forvirret på mobilen. Boble titter inn fra siden. | «Har du hørt om KI, men vet ikke helt hvor du skal begynne?» |
| 4–8 s | Vignetten: L-skiltet glir inn, Boble hopper på, «KI-lappen» + pling. | «Da er du på rett sted. Dette er KI - Lappen.» |
| 8–16 s | Tre korte klipp: en prompt skrives, Vakta bråstopper en svindel-SMS, et «Før og etter»-kort. | «Her lærer du én ting om gangen: å skrive gode beskjeder til Klåd, å sjekke fakta, og å kjenne igjen svindel.» |
| 16–24 s | Boble kjører på veien med stiplet midtstripe, sjekkliste hukes av. | «Korte videoer på enkel norsk, og ingen forkunnskaper trengs.» |
| 24–30 s | Stempelet stempler «Bestått». Sluttkort: logo, «Gratis kurs på kilappen.no», Abonner-knapp i fjordblått. | «Abonner, og ta lappen sammen med oss. Alle kursene er gratis på KI - Lappen punktum no.» |

Ca. 70 ord, passer med Grady sitt tempo (ca. 2,4 ord i sekundet). Uttaletekst er brukt i stemmekolonnen (se [../stemme.md](../stemme.md)). Lag den som en vanlig videobestilling i `video/prosjekter/` når du vil ha den.

## Sjekkliste for oppsettet

- [ ] Kanal opprettet med navnet KI-lappen og handle
- [ ] Profilbilde, banner og vannmerke lastet opp, sjekket på mobil
- [ ] Beskrivelse, lenker og nøkkelord lagt inn
- [ ] Standardverdier for opplasting satt
- [ ] Spillelistene opprettet
- [ ] Kanalen lenket fra kilappen.no (bunnen av siden) og fra KI-posten
- [ ] Video 001 lastet opp (privat først)

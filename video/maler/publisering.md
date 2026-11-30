# Mal: publisering

## YouTube (lang)

**Tittel** (maks ca. 60 tegn synlig): hva seeren får til. «Få Claude til å lage ukemenyen»

**Beskrivelse:**

```text
[To setninger om hva du lærer.]

Hele leksjonen (gratis): https://kilappen.no/[sti]

Kapitler
0:00 [Problemet]
0:23 Hva du lærer
0:45 Ideen på ett minutt
2:00 Kopier og prøv
6:00 Vanlig feil
8:00 Sjekkliste

Prompten fra videoen:
[prompten]

Gjelder: [gratis / Pro / Max · mobil / PC]

Om videoen: Animasjonene er laget med hjelp av Claude og HyperFrames. Fortellerstemmen er laget med KI (Higgsfield). Skjermopptakene er ekte.
KI-lappen er et uavhengig kurs og er ikke laget av eller tilknyttet Anthropic.
```

**Innstillinger:** Språk norsk (bokmål). Undertekstfil (SRT) lastet opp. Sluttskjerm og kort lagt inn. «Endret eller syntetisk innhold»: kryss av hvis noe realistisk er laget med KI. Laget for barn: nei.

## Shorts

Tittel med kroken. Beskrivelse: én setning + lenke til leksjonen. Koble Shorten til den lange videoen («relatert video») når den finnes.

## Instagram (Reels og karusell)

```text
[Kroken, én linje.]

[2–3 korte linjer med poenget.]

Lagre innlegget, så finner du det igjen. Hele leksjonen er gratis på kilappen.no (lenke i profilen).

#kilappen #kunstigintelligens #KI #claude #lærkI #digitalhverdag
```

Slå på «KI-info» hvis bilde eller video er laget eller tydelig endret med KI. Alt-tekst på karusellkortene.

## Sjekkliste før du trykker «Publiser»

- [ ] Undertekster lest korrektur (Claude, KI-lappen, Boble, stedsnavn).
- [ ] Ingen personlige opplysninger i skjermopptak (sideliste, varsler, faner, e-post).
- [ ] Påstander om Claude sjekket mot support.claude.com, med dato.
- [ ] Abonnement og mobil/PC-forskjeller nevnt.
- [ ] Uttale sjekket (Claude, KI, kilappen.no, norske ord).
- [ ] Lyd: tale tydelig, musikk lav, ferdig mix ca. −14 LUFS.
- [ ] KI-merking riktig (beskrivelse + plattformens avkrysning).
- [ ] Lenke til riktig leksjon på kilappen.no virker.
- [ ] Miniatyrbilde lesbart i liten størrelse.
- [ ] Lagt inn i arbeidslista med lenke når den er ute.

## Ferdigstilling av en Short (rekkefølge)

1. Rendre med `hyperframes render -q delivery`.
2. Normaliser lyden til −14 LUFS i to pass (`loudnorm=I=-14:TP=-1.5:LRA=11`, mål først, så `linear=true`), kopier videostrømmen uten omkoding.
3. Lag SRT fra undertekst-klippene i `compositions/undertekster.html` (samme tekst som er brent inn).
4. Velg forsidebilde fra en ferdig frame (`hyperframes snapshot --at`) der hovedmotivet er tydelig. Ikke ta første sekund.
5. Skriv `publisering.txt` i prosjektmappen (YouTube Shorts + Instagram, KI-merking), og sjekk at leksjonslenken gir 200.

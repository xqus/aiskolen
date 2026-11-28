---
nummer: NN
nivå: 1            # nivåene står i kursets kurs.yml (innhold/kurs/<kurs-id>/kurs.yml)
tittel: Tittel som et spørsmål eller en handling
slug: kort-slug
lesetid: 4 minutter
gjelder: [alle]    # f.eks. [alle] | [betalt] | [pro, max, ultra] | [team, enterprise]
plattform: [nett, pc, mobil]   # fjern det som ikke støttes
sist_sjekket: ÅÅÅÅ-MM-DD
media:
  forsidebilde: /media/KURS-ID/NN-slug/hero.svg
kilder:
  - https://support.claude.com/...
neste: NN-neste-slug   # valgfritt; uten går leksjonen videre til neste nummer i kurset
---

<!--
LEKSJONSMAL for KI-lappen (alle kursene)
Kopier denne fila til kurs/<kurs-id>/leksjoner/NN-kort-slug.md og fyll ut. Slett alle kommentarer.

Regler (fra prosjektbriefen):
- 3–5 minutter, ÉN idé per leksjon. Rundt 400–600 ord i hoveddelen.
- Omtale av Claude: skriv «Claude» der det går. Trenger du et pronomen, bruk «assistenten» eller «KI-en»,
  og «det» bare der det ikke skurrer (aldri rett etter navnet). Aldri «han»/«hun», Claude er ikke et menneske.
- Enkelt, vennlig bokmål. Si «du». Korte setninger. Forklar ord som «prompt» første gang.
- Hverdagseksempler: e-poster, brev til kommunen/NAV/Skatteetaten, matplaner, studier.
- Avanserte funksjoner: sjekk support.claude.com samme dag, beskriv bare det som finnes nå,
  og før opp kildene og datoen i frontmatter.
- Merk abonnement og plattform i frontmatter (gjelder, plattform) og med «Gjelder»-boksen. Ikke oppgi priser
  (de endres og varierer per land); lenk heller til claude.com/pricing om nødvendig.
- Medier (påkrevd i HVER leksjon), egenhostet under /media/KURS-ID/NN-slug/, alltid med alt-tekst:
  * 1 forsidebilde (hero.svg) øverst, i kursets illustrasjonsstil.
  * Minst 1 GIF-animasjon som viser handlingen i «Kopier og prøv» eller «Slik gjør du det».
  * 1 illustrasjon til «Vanlig feil».
  * Gjerne 1 animasjon eller illustrasjon til «Ideen på ett minutt».
  GIF: maks ca. 15 sek, 800 px bred, 15 bilder/sek, helst under 300 kB.
  Følg stilguiden i media-kilder/README.md (farger, strek, skrift, maskoten Boble).
  Boble står for Claude. Bruk aldri Anthropic sin logo. Ekte skjermopptak av claude.ai kan erstatte
  animasjonene senere; ta dem opp på nytt når grensesnittet endres.
-->


# Tittel

![Alt-tekst: hva bildet viser](/media/KURS-ID/NN-slug/hero.svg)

> **I denne leksjonen lærer du** … (én setning).

<!-- Bare hvis funksjonen ikke gjelder alle eller alle plattformer: -->
> **Gjelder:** Betalte abonnement (Pro, Max, Ultra) · Nett og PC-app, ikke mobil ennå.

## Ideen på ett minutt

<!-- Gjerne en animasjon eller illustrasjon som viser ideen. -->

<!-- 1–3 korte avsnitt + eventuelt en punktliste. Avslutt gjerne med en fet tommelfingerregel. -->

## Slik gjør du det

<!-- Valgfri seksjon. Nummererte steg, maks 5. Én GIF per steg-gruppe.
![Alt-tekst som beskriver hva som skjer](/media/KURS-ID/NN-slug/steg-1.gif) -->

## Kopier og prøv

Åpne Claude, lim inn teksten under, og trykk send:

![Animasjon: hva som skjer steg for steg](/media/KURS-ID/NN-slug/kopier-og-prov.gif)

```text
Prompten her. Konkret hverdagsoppgave. Kort nok til å lese på ti sekunder.
```

**Hva skjer?** Hva leseren bør se i svaret.

**Prøv også:** En liten variant eller et oppfølgingsspørsmål.

## Vanlig feil

**Feilen i én setning.**

![Alt-tekst: illustrasjon av feilen og det riktige alternativet](/media/KURS-ID/NN-slug/vanlig-feil.svg)

Hvorfor det skjer, og hva som går galt.

**Gjør heller dette:** Det konkrete rådet.

## Sjekkliste

- [ ] Jeg vet …
- [ ] Jeg har prøvd …
- [ ] (3–4 punkter, minst ett «jeg har gjort»-punkt)

---

**Neste leksjon:** [Tittel](NN-neste-slug)

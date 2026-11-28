---
nummer: 5
nivå: 2
tittel: Hva skjer med det du skriver?
slug: hva-skjer-med-dataene
lesetid: 5 minutter
gjelder: [alle]
plattform: [nett, pc, mobil]
sist_sjekket: 2026-11-28
media:
  forsidebilde: /media/grunnkurs/05-hva-skjer-med-dataene/hero.svg
kilder:
  - https://www.datatilsynet.no/personvern-pa-ulike-omrader/kunstig-intelligens-og-personvern/personvern-og-generativ-ki-slik-beskytter-du-deg-selv-og-andre/
  - https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data
  - https://www.anthropic.com/news/updates-to-our-consumer-terms
  - https://support.claude.com/en/articles/10593882-share-and-unshare-chats
  - https://support.claude.com/en/articles/16762437-public-links-for-shared-chats
---

# Hva skjer med det du skriver?

![En melding reiser fra en mobil til en server. Derfra går tre veier: til historikken, til et arkiv merket «trening?» og til en delt lenke.](/media/grunnkurs/05-hva-skjer-med-dataene/hero.svg)

> **I denne leksjonen lærer du** hvor samtalene dine havner, hvor lenge de blir liggende, og hvilke små valg som bestemmer det.

## Ideen på ett minutt

Når du skriver til en KI-assistent, for eksempel Claude, ChatGPT eller Copilot, blir ikke meldingen værende på mobilen din. Den sendes til selskapet bak tjenesten, behandles på deres maskiner og **lagres der**. Derfra kan samtalen havne tre steder:

![Tre veier fra samtalen: historikken din, treningsdata for nye KI-modeller, og en delt lenke som andre kan åpne.](/media/grunnkurs/05-hva-skjer-med-dataene/tre-veier.svg)

1. **I historikken din.** Den ligger der til du sletter den. Sletter du, forsvinner den som regel også fra selskapets systemer etter en stund (hos Claude innen 30 dager).
2. **I treningsdata.** Mange tjenester kan bruke samtaler til å lære opp neste versjon av KI-en. Hos de fleste kan du slå det av. Hos Claude bestemmer bryteren for modellforbedring dette, og står den på, kan samtalene lagres i opptil fem år uten navnet ditt knyttet til seg.
3. **Hos andre.** Deler du en samtale, lager du en kopi som andre kan lese. Er det en åpen lenke, kan alle som får lenken lese den, og du har ikke kontroll over hvem den sendes videre til.

Det er også to ting mange ikke vet:

- **Tommel opp eller ned er ikke bare et klikk.** Gir du tilbakemelding, sender du som regel hele samtalen med til selskapet, og den kan brukes til å forbedre KI-en. Hos Claude lagres slike tilbakemeldinger i fem år, selv om du har slått av trening.
- **Gratis og betalt privatkonto er like her.** Det er forskjellen mellom *privat* og *jobb* som teller. Det ser vi på i leksjonen [Privat konto eller jobbkonto?](07-privat-eller-jobbkonto).

**Tommelfingerregel:** Skriv som om samtalen blir lagret og kan bli lest, for det kan den.

## Slik sjekker du din egen tjeneste

Datatilsynet anbefaler at du selv finner ut hvordan tjenesten bruker dataene dine. Se etter tre ting i innstillingene eller personvernerklæringen:

1. **Trening:** Kan samtalene brukes til å trene KI-en, og hvor slår jeg det av?
2. **Lagring:** Hvor lenge lagres samtalene, og hva skjer når jeg sletter?
3. **Deling:** Har jeg delt samtaler med lenke? I Claude finner du dem under *Settings → Privacy → Shared chats*.

Hvordan du gjør dette i Claude, viser vi i leksjonen [Trygg bruk](04-trygg-bruk).

## Kopier og prøv

Du kan få KI-en til å hjelpe deg å lese personvernerklæringen. Lim inn teksten under, og bytt ut navnet på tjenesten:

![Animasjon: Spørsmålet om personvernerklæringen sendes. KI-en svarer med punkter om trening, lagring og hvordan du slår av trening, og minner om å sjekke tjenestens offisielle side.](/media/grunnkurs/05-hva-skjer-med-dataene/kopier-og-prov.gif)

```text
Jeg bruker [NAVN PÅ TJENESTEN] som privatperson.
Forklar enkelt: Brukes samtalene mine til å trene KI-en, hvor lenge lagres de, og hvordan slår jeg av trening?
Si tydelig hvis du er usikker, og gi meg lenken til den offisielle siden der jeg kan sjekke selv.
```

**Hva skjer?** Du får en kort oversikt og en lenke. Åpne lenken og sjekk at det stemmer, for reglene endres ofte, og KI-en kan ha gammel kunnskap.

**Prøv også:** Lim inn en del av personvernerklæringen selv, og be om en forklaring «som til en 12-åring».

## Vanlig feil

**Å tro at slettede samtaler forsvinner med en gang, og overalt.**

![Til venstre en samtale som slettes med en søppelbøtte, merket «Borte fra historikken nå». Til høyre en kalender med 30 dager og en delt lenke som fortsatt er åpen, merket «Kan finnes et stykke til».](/media/grunnkurs/05-hva-skjer-med-dataene/vanlig-feil.svg)

Sletter du en samtale, forsvinner den fra listen din med en gang. Men selskapet kan trenge litt tid på å slette den fra systemene sine. Har du delt samtalen, kan andre ha tatt kopi. Og er den allerede brukt til trening, kan den ikke tas ut av en ferdig KI-modell.

**Gjør heller dette:** Tenk før du skriver, ikke etterpå. Slå av trening hvis du ikke vil bidra, og del samtaler med lenke bare når du vet hvem som får den.

## Sjekkliste

- [ ] Jeg vet at det jeg skriver, lagres hos selskapet bak tjenesten.
- [ ] Jeg har sjekket om samtalene mine brukes til trening, og valgt selv.
- [ ] Jeg vet at tommel opp og ned sender samtalen til selskapet.
- [ ] Jeg vet hvor jeg ser og fjerner delte samtaler.

---
nummer: 11
nivå: 3
tittel: "Koblinger: la Claude bruke e-post, kalender og Drive"
slug: koblinger
lesetid: 5 minutter
gjelder: [alle]
plattform: [nett, pc, mobil]
sist_sjekket: 2026-11-28
media:
  forsidebilde: /media/claude/11-koblinger/hero.svg
kilder:
  - https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
  - https://support.claude.com/en/articles/10166901-use-google-workspace-connectors
  - https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
neste: 12-skills
---

# Koblinger: la Claude bruke e-post, kalender og Drive

![Boble i midten med kabler ut til tre ikoner: en konvolutt for e-post, en kalender og en mappe for filer. Hver kabel har en liten lås.](/media/claude/11-koblinger/hero.svg)

> **I denne leksjonen lærer du** å koble Claude til appene dine, og å bestemme hva Claude får lov til å gjøre der.

## Ideen på ett minutt

Til nå har du kopiert ting inn til Claude. Med **koblinger** (på engelsk *connectors*) kan Claude hente det selv, og også gjøre ting for deg, i apper du bruker:

- **Gmail:** finne en gammel e-post, oppsummere en lang tråd, skrive et utkast til svar.
- **Google Kalender:** finne ledige kvelder, lage en avtale, flytte et møte.
- **Google Drive:** finne og lese dokumenter, regneark og PDF-er.

Det finnes mange flere koblinger i katalogen, for eksempel til Notion, Canva og andre tjenester.

Claude får **de samme rettighetene som du har** i appen, og ser bare det du ber om. Anthropic trener ikke modellene på data fra Gmail, Kalender og Drive. Men limer du innhold derfra inn i en vanlig samtale, gjelder de vanlige personverninnstillingene (se [grunnkurset](grunnkurs/04-trygg-bruk)).

Google-koblingene finnes i alle abonnement. På jobb (Team og Enterprise) må arbeidsgiveren slå dem på først.

**Tommelfingerregel:** Koble til det du trenger, ikke alt du har.

## Slik gjør du det

Menyene kan stå på engelsk. Sett opp koblinger på nett eller PC. Det går også på mobilen, men der er det fortsatt i beta.

1. **Åpne katalogen.** Gå til *Customize → Connectors* (på nett: [claude.ai/connectors](https://claude.ai/connectors)) og trykk **+**.
2. **Koble til.** Velg for eksempel Google Calendar, trykk **Connect**, og logg inn med Google-kontoen din.
3. **Slå den på i samtalen.** Trykk **+** i meldingsfeltet, pek på **Connectors**, og slå på det du vil bruke i denne samtalen.
4. **Spør som vanlig.** «Hva har jeg i kalenderen på fredag?»
5. **Godkjenn handlinger.** Før Claude sender en e-post, deler eller sletter noe, spør Claude om lov. Velg **Always ask** for verktøy der du alltid vil godkjenne selv.

Vil du koble fra, gå til *Customize → Connectors*, velg koblingen og trykk **Disconnect**.

![Animasjon: Slik kobler du til en app: trykk Customize i sidemenyen, så + for å åpne katalogen. Velg Google Calendar, trykk Connect og logg inn. Grensesnittet er forenklet.](/media/claude/11-koblinger/koble-til.gif)

![Animasjon: Slik slår du på en kobling i en samtale: trykk + i meldingsfeltet, pek på Connectors, og slå på Google Calendar. Grensesnittet er forenklet.](/media/claude/11-koblinger/sla-pa-kobling.gif)

## Kopier og prøv

Koble til Google Calendar, slå den på i samtalen, lim inn teksten under, og trykk send:

![Animasjon: Spørsmålet om middag med venner sendes. Claude viser «Leser Google Calendar», og svarer med to ledige kvelder: tirsdag og torsdag. Så ber brukeren om en avtale torsdag kl. 18, og Claude ber om godkjenning med knappene «Tillat» og «Avvis».](/media/claude/11-koblinger/kopier-og-prov.gif)

```text
Se i kalenderen min neste uke, og finn to kvelder etter kl. 17 der jeg er ledig for middag med venner. Ikke legg inn noe ennå.
```

**Hva skjer?** Claude leser kalenderen og foreslår to kvelder. Siden du skrev «ikke legg inn noe ennå», endrer Claude ingenting.

**Prøv også:** Skriv «Legg inn middag torsdag kl. 18». Se at Claude ber om lov før avtalen lages.

## Vanlig feil

**Å la Claude sende og slette uten å se over først.**

![Til venstre Claude som sender tre e-poster på rad uten at noen ser over, merket med rødt kryss. Til høyre et utkast til e-post med knappene «Tillat» og «Avvis», og en hånd som leser før den trykker, merket med grønn hake.](/media/claude/11-koblinger/vanlig-feil.svg)

Det er lett å trykke «tillat alltid» for å slippe spørsmålene. Men da kan Claude sende en e-post med feil mottaker eller feil innhold før du rekker å se den.

**Gjør heller dette:** Be Claude lage **utkast** i stedet for å sende. Les gjennom, og send selv. La godkjenningen stå på for alt som sender, deler eller sletter.

## Sjekkliste

- [ ] Jeg vet hva en kobling er, og hvilke Google-apper Claude kan bruke.
- [ ] Jeg har koblet til minst én app.
- [ ] Jeg har slått koblingen på i en samtale og stilt et spørsmål.
- [ ] Jeg vet hvordan jeg godkjenner handlinger og kobler fra igjen.

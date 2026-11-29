---
nummer: 3
nivå: 1
tittel: "Regneark og dashbord: få orden på tallene"
slug: regneark-og-dashbord
lesetid: 5 minutter
gjelder: [pro, max, ultra, team, enterprise]
plattform: [nett, pc, mobil]
sist_sjekket: 2026-11-28
media:
  forsidebilde: /media/claude/03-regneark-og-dashbord/hero.svg
kilder:
  - https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets
  - https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
  - https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
neste: 04-sma-verktoy
---

# Regneark og dashbord: få orden på tallene

![Et regneark med kolonner for utgifter, og et søylediagram ved siden av. Nederst står Boble og en kalkulator.](/media/claude/03-regneark-og-dashbord/hero.svg)

> **I denne leksjonen lærer du** å lage et regneark sammen med Claude, og å sjekke at tallene stemmer.

> **Gjelder:** Betalte abonnement (Pro, Max, Ultra, Team, Enterprise). Begge funksjonene er i beta, altså under utprøving. Med gratisversjonen kan du be Claude lage en Excel-fil som du laster ned i stedet.

## Ideen på ett minutt

To artifact-typer handler om **tall**:

- **Regneark (Sheets)** er et regneark inne i Claude. Du og Claude jobber i de samme cellene. Claude kan lage faner, formler, nedtrekkslister, avkrysningsbokser og diagrammer. Formlene står synlige i cellene, så du kan se hvordan alt er regnet ut. Du kan hente inn en fil fra Excel, Google Sheets eller CSV, og laste ned som Excel (.xlsx) eller CSV.
- **Dashbord (Dashboards)** er en side med diagrammer som henter tall fra apper du har koblet til Claude, for eksempel på jobben. Hvert diagram viser hvor tallene kommer fra, og når de sist ble hentet. Det er mest nyttig i jobbsammenheng, og vi ser på koblinger i en senere leksjon.

**Ideer til regneark:**

- Husholdningsbudsjett med inntekter, faste utgifter og hva som er igjen.
- Dugnadsliste for borettslaget med navn, oppgave og avkrysning.
- Treningslogg med diagram over hvor langt du har gått hver uke.
- Oversikt over hvem som skylder hva etter en felles ferie.

**Tommelfingerregel:** La Claude bygge regnearket, men sjekk alltid én sum selv.

## Slik gjør du det

1. **Bestill i en vanlig samtale.** Skriv «Lag et regneark for …», eller gå til **Artifacts** i sidemenyen og velg **Sheets**.
2. **Be om endringer** i samtalen, eller skriv rett i cellene.
3. **Få hjelp i en celle.** Skriv `=` og beskriv med ord hva formelen skal gjøre, og velg **Write this formula**. Viser en celle en feil, marker den og velg **Fix with Claude**.
4. **Angre.** Når Claude er ferdig, vises et kort med det som er endret. Der kan du trykke **Undo**. Under **Version history** finner du eldre versjoner.
5. **Last ned.** Velg Excel (.xlsx) eller CSV. PDF kommer senere.

![Animasjon: Slik finner du det: trykk Artifacts i sidemenyen, velg Sheets, beskriv regnearket og trykk Create. Et husholdningsbudsjett med inntekt, husleie, mat og strøm dukker opp. Grensesnittet er forenklet.](/media/claude/03-regneark-og-dashbord/lag-regneark.gif)

## Kopier og prøv

Åpne Claude, lim inn teksten under, og trykk send:

![Animasjon: Bestillingen på budsjettet sendes. Et regneark åpner seg til høyre med inntekter og utgifter for en måned. Så ber brukeren om en rad som viser hva som er igjen, og raden kommer til nederst med summen markert.](/media/claude/03-regneark-og-dashbord/kopier-og-prov.gif)

```text
Lag et regneark for husholdningsbudsjettet vårt. Inntekt: 52 000 kr i måneden. Utgifter: husleie 14 500, strøm 1 800, mat 9 000, transport 2 400, forsikring 1 100, barnehage 3 300. Vis hver utgift i prosent av inntekten.
```

**Hva skjer?** Claude lager et regneark med inntekt, utgifter og en kolonne med prosent. Tallene er regnet ut med formler.

**Prøv også:** Skriv «Legg til en rad nederst som viser hvor mye som er igjen hver måned». Klikk så på summen og se formelen. Prøv å endre strømutgiften selv, og se at resten regnes om.

## Vanlig feil

**Å stole på summene uten å sjekke.**

![Til venstre et regneark der summen er markert med rødt, fordi en rad ikke er tatt med, merket med rødt kryss. Til høyre det samme regnearket med alle radene, og formelen «= SUM(B2:B7)» vises over med en pil til summen, merket med grønn hake.](/media/claude/03-regneark-og-dashbord/vanlig-feil.svg)

Regnearket ser ryddig ut, og da er det lett å tro at alt stemmer. Men en formel kan mangle en rad, eller et tall kan være skrevet inn feil.

**Gjør heller dette:** Klikk på summen og les formelen. Regn ut én sum selv, på kalkulatoren eller i hodet. Du kan også spørre: «Gå gjennom formlene og si fra om noe ser rart ut.»

## Sjekkliste

- [ ] Jeg vet at regneark og dashbord krever betalt abonnement og er i beta.
- [ ] Jeg har laget et regneark med Claude, eller en Excel-fil med gratisversjonen.
- [ ] Jeg har klikket på en sum og lest formelen.
- [ ] Jeg vet hvordan jeg angrer en endring Claude har gjort.

---

**Neste leksjon:** [Små verktøy du lager selv](04-sma-verktoy)

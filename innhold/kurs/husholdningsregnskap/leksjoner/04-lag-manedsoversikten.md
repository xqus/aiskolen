---
nummer: 4
tittel: "Lag månedsoversikten"
slug: lag-manedsoversikten
lesetid: 5 minutter
gjelder: [alle]
plattform: [nett, pc]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/husholdningsregnskap/04-lag-manedsoversikten/hero.svg
kilder:
  - https://support.claude.com/en/articles/18324300-get-started-with-claude-sheets
  - https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude
---

# Lag månedsoversikten

![Et regneark med kategoriene bolig, mat, transport og moro, og en rad «Igjen» markert i grønt. Ved siden av står et kakediagram. Boble peker på summen.](/media/husholdningsregnskap/04-lag-manedsoversikten/hero.svg)

> **I dette steget lærer du** å gjøre sorteringen om til et regneark med formler, slik at du kan se hvordan alt er regnet ut.

> **Gjelder:** Regneark inne i Claude (Sheets) krever betalt abonnement og er i beta. Med gratisversjonen ber du om en Excel-fil i stedet, og åpner den i Excel, Numbers eller Google Regneark.

## Ideen på ett minutt

En tabell i samtalen er fin å se på, men den forsvinner i neste samtale. Et **regneark** kan du ta vare på, legge til nye måneder i, og sjekke selv.

Be om **formler**, ikke ferdige tall. En formel som «=SUM(B2:B9)» viser hvordan summen er regnet ut. Da kan du sjekke den, og den regner riktig når du endrer et tall. (Les mer i [Regneark-leksjonen](claude/03-regneark-og-dashbord).)

**Tommelfingerregel:** Stemmer summen av utgiftene med det som gikk ut av kontoen? Da kan du stole på oversikten.

## Kopier og prøv

Fortsett i samme samtale, og lim inn:

```text
Lag et regneark med månedsoversikten for november.
Kolonner: Kategori, Kroner, Andel av inntekten.
Øverst: inntekt. Nederst: sum utgifter og hva som er igjen.
Bruk formler, ikke faste tall, for summer og prosenter.
Lag et kakediagram over utgiftene.
```

Med gratisversjonen: legg til «Lag det som en Excel-fil jeg kan laste ned.»

![Animasjon: Claude lager regnearket «Regnskap november» med inntekt 39 450 kr, åtte kategorier, sum utgifter 35 300 kr og en rad «Igjen» på 4 150 kr markert i grønt. Formelen B12 = B2 − B11 vises under.](/media/husholdningsregnskap/04-lag-manedsoversikten/kopier-og-prov.gif)

**Hva skjer?** Claude lager regnearket. Klikk på cellen med summen og se at det står en formel der. Sammenlign sum utgifter med det nettbanken sier at gikk ut i november.

**Prøv også:** «Legg til en fane for desember med de samme kategoriene, klar til neste måned.»

## Vanlig feil

**Å stole på summen uten å sjekke den.**

Har en rad falt ut, eller er en overføring til sparekontoen regnet som en utgift, blir hele oversikten feil.

**Gjør heller dette:** Sjekk to ting: at sum utgifter stemmer med nettbanken, og at overføringer mellom dine egne kontoer ikke er regnet med. Be Claude rette det som ikke stemmer.

## Sjekkliste

- [ ] Jeg har et regneark (eller en Excel-fil) med månedsoversikten.
- [ ] Summene er formler, ikke faste tall.
- [ ] Sum utgifter stemmer med nettbanken.
- [ ] Overføringer mellom egne kontoer er ikke regnet som utgifter.

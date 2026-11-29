---
nummer: 2
tittel: "Hent tallene fra nettbanken"
slug: hent-tallene-fra-banken
lesetid: 5 minutter
gjelder: [alle]
plattform: [nett, pc]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/husholdningsregnskap/02-hent-tallene-fra-banken/hero.svg
kilder:
  - https://support.claude.com/en/articles/8241126-upload-files-to-claude
  - https://support.claude.com/en/articles/9517075-what-are-projects
---

# Hent tallene fra nettbanken

![En nettbank på en skjerm med knappen «Eksporter», og en pil til en fil som heter november.csv der kolonnen med kontonummer er strøket over. Boble ser på.](/media/husholdningsregnskap/02-hent-tallene-fra-banken/hero.svg)

> **I dette steget lærer du** å hente ut en måned med transaksjoner fra nettbanken, rydde bort det Claude ikke trenger, og laste filen opp.

> **Gjelder:** Alle abonnement. Det er enklest på PC eller Mac, fordi du må laste ned en fil fra nettbanken.

## Ideen på ett minutt

De fleste norske nettbanker lar deg laste ned transaksjonene for en periode som en fil. Den heter ofte **CSV** eller **Excel**. En CSV-fil er en enkel tabell med tekst, der hver linje er en betaling.

Claude kan lese en slik fil og sortere hver linje i kategoriene dine. Det er mye raskere enn å skrive av tallene.

Men filen inneholder ofte mer enn du trenger: kontonummer, navn på folk du har betalt til, og referanser. Rydd bort det før du laster opp.

**Tommelfingerregel:** Last bare opp de kolonnene Claude trenger: dato, tekst og beløp.

## Slik gjør du det

1. **Last ned fra banken.** Gå til kontoen i nettbanken og se etter **Eksporter**, **Last ned** eller et lite nedlastingsikon ved listen over transaksjoner. Velg forrige måned og formatet **CSV** eller **Excel**. Navnene varierer fra bank til bank.
2. **Rydd i filen.** Åpne filen i Excel, Numbers eller Google Regneark. Slett kolonnene med kontonummer og annet du ikke vil dele. Behold dato, tekst og beløp. Lagre.
3. **Last opp til samtalen.** Start en ny samtale inne i prosjektet «Regnskap», trykk **+** og velg filen. Hver fil kan være opptil 30 MB, og en måned med transaksjoner er mye mindre enn det.

Ikke legg månedsfilen under **Files** i selve prosjektet. Der hører det faste hjemme. Last den opp i samtalen for måneden, så holder du månedene fra hverandre.

![Animasjon: Slik laster du opp filen: inne i prosjektet «Regnskap» trykker du + nede til venstre i meldingsfeltet, velger Add files or photos, velger CSV-filen og trykker Open. Grensesnittet er forenklet.](/media/husholdningsregnskap/02-hent-tallene-fra-banken/last-opp.gif)

## Kopier og prøv

Last opp filen i en ny samtale i prosjektet, og lim inn:

```text
Her er transaksjonene for november. Les filen og fortell meg:
1. Hvor mange transaksjoner det er.
2. Hva som kom inn og hva som gikk ut totalt.
3. Om det er noe i filen som ser rart ut, for eksempel dobbeltføringer.
Ikke sorter i kategorier ennå.
```

![Animasjon: Brukeren laster opp filen november.csv og ber Claude lese den. Claude svarer at det er 64 transaksjoner, 39 450 kr inn og 35 300 kr ut, og at én betaling ser ut til å være trukket to ganger.](/media/husholdningsregnskap/02-hent-tallene-fra-banken/kopier-og-prov.gif)

**Hva skjer?** Claude gir deg en rask oversikt. Sjekk at summene stemmer med det nettbanken viser. Gjør de ikke det, mangler det kanskje noen linjer i filen.

## Vanlig feil

**Å ta et skjermbilde av nettbanken i stedet for å laste ned filen.**

Claude kan lese skjermbilder, men da får du bare med det som var synlig på skjermen, og det er lett å gå glipp av linjer. Et skjermbilde viser også ofte navn, kontonummer og saldo.

**Gjør heller dette:** Last ned hele måneden som fil, og rydd bort det du ikke vil dele.

## Sjekkliste

- [ ] Jeg har funnet ut hvor nettbanken min lar meg laste ned transaksjoner.
- [ ] Jeg har slettet kolonner med kontonummer og annet Claude ikke trenger.
- [ ] Jeg har lastet opp filen i en ny samtale i prosjektet.
- [ ] Jeg har sjekket at summene stemmer med nettbanken.

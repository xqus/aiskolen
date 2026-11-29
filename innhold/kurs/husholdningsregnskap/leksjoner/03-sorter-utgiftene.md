---
nummer: 3
tittel: "Sorter utgiftene i kategorier"
slug: sorter-utgiftene
lesetid: 4 minutter
gjelder: [alle]
plattform: [nett, pc, mobil]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/husholdningsregnskap/03-sorter-utgiftene/hero.svg
kilder:
  - https://support.claude.com/en/articles/8241126-upload-files-to-claude
---

# Sorter utgiftene i kategorier

![Fire kurver merket Mat, Bolig, Transport og Moro, med kvitteringer som faller ned i dem. En kvittering med spørsmålstegn er markert i gult. Boble sorterer.](/media/husholdningsregnskap/03-sorter-utgiftene/hero.svg)

> **I dette steget lærer du** å få Claude til å sortere alle utgiftene, og å rette opp det som havner feil.

## Ideen på ett minutt

Nå har Claude tallene for måneden. Neste steg er å legge hver betaling i en kategori. Claude kjenner kategoriene fra instruksjonene i prosjektet, og vet at «REMA 1000» er mat og «Ruter» er transport.

Men noen linjer er umulige å gjette. Er «Vipps 450» en bursdagsgave eller en dugnadsavgift? Derfor ba du Claude om å spørre ved usikkerhet. Det er du som vet svaret.

**Tommelfingerregel:** Les gjennom listen over usikre linjer. Det er der feilene skjuler seg.

## Kopier og prøv

Fortsett i samme samtale som i forrige steg, og lim inn:

```text
Sorter alle utgiftene i kategoriene våre.
Vis en tabell med sum per kategori.
Under tabellen: list opp linjene du er usikker på, og spør meg hvor de hører hjemme.
```

![Animasjon: Claude svarer med en tabell med sum per kategori, og lister tre usikre linjer: Vipps 450 kr, Clas Ohlson 389 kr og Apotek 1 214 kr. Brukeren svarer at Vipps var bursdagsgave og hører til Moro, og Claude oppdaterer tabellen.](/media/husholdningsregnskap/03-sorter-utgiftene/kopier-og-prov.gif)

**Hva skjer?** Du får en tabell og en kort liste med spørsmål. Svar på spørsmålene, for eksempel «Vipps 450 var en bursdagsgave, legg den under Moro». Claude oppdaterer summene.

**Prøv også:** «Lag en regel: alt fra Vipps til Ola er Barn (lommepenger).» Be Claude skrive regelen i en liste du kan lime inn i prosjektinstruksjonene, så husker Claude regelen neste måned.

## Vanlig feil

**Å godta sorteringen uten å se på den.**

Claude kan gjøre feil, særlig med butikker som selger mye forskjellig. En handel på Clas Ohlson kan være både strøm (lyspærer), moro (gave) og hus (verktøy).

**Gjør heller dette:** Se over de største beløpene og de usikre linjene. Det tar to minutter og gjør oversikten til å stole på.

## Sjekkliste

- [ ] Claude har sortert utgiftene og vist sum per kategori.
- [ ] Jeg har svart på spørsmålene om de usikre linjene.
- [ ] Jeg har sett over de største beløpene.
- [ ] Jeg har lagt til minst én fast regel i prosjektinstruksjonene.

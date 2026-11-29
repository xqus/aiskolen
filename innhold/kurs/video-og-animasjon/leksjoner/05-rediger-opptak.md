---
nummer: 5
tittel: "Rediger opptak med tekst og tidsstempler"
slug: rediger-opptak
lesetid: 5 minutter
gjelder: [pro, max, ultra, team, enterprise]
plattform: [pc]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/video-og-animasjon/05-rediger-opptak/hero.svg
kilder:
  - https://support.claude.com/en/articles/14552382-your-first-day-in-claude-code
  - https://github.com/openai/whisper
---

# Rediger opptak med tekst og tidsstempler

![En filmstripe der to biter er klippet ut med en saks, og under den en tekst der hvert ord har et lite tidspunkt. Boble holder saksen.](/media/video-og-animasjon/05-rediger-opptak/hero.svg)

> **I dette steget lærer du** å la Claude Code klippe et eget videoopptak, ved å gjøre talen om til tekst med tidspunkt for hvert ord.

## Ideen på ett minutt

Har du filmet deg selv, for eksempel en hilsen eller en forklaring, kan Claude hjelpe med klippingen. Hemmeligheten er en **transkripsjon med tidspunkt for hvert ord**. Da vet Claude nøyaktig når hvert ord blir sagt, og kan:

- klippe bort pauser, «eh» og feilstarter,
- sette grafikk og undertekster på riktig ord,
- lage en kort versjon til sosiale medier.

Til dette brukes et gratis program som heter **Whisper**. Det gjør tale om til tekst og kjører på din egen datamaskin, så opptaket ikke sendes til andre. Claude Code kan installere og bruke det for deg.

Dette steget krever **Claude Code på datamaskinen** (se [Claude Code-leksjonen](claude/15-claude-code)). Det fungerer ikke i mobilappen.

**Tommelfingerregel:** Klipp først, pynt etterpå. Grafikk på et uklippet opptak må gjøres på nytt.

## Slik gjør du det

1. Legg videoopptaket i en egen mappe på datamaskinen.
2. Åpne Claude Code i den mappen.
3. Lim inn bestillingen under. Claude Code spør om lov før det installerer noe. Les hva det vil gjøre før du sier ja.
4. Se på den klippede versjonen. Be om endringer med tidspunkt.

## Kopier og prøv

```text
I denne mappen ligger opptaket hilsen.mp4.
1. Installer Whisper og lag en transkripsjon med tidspunkt for hvert ord. Kjør alt lokalt på maskinen.
2. Klipp bort pauser over ett sekund, «eh» og setninger jeg begynner på nytt.
3. Legg på undertekster i designsystemet vårt for video.
Vis meg en liste over det du klipper bort før du lager den nye filen.
```

![Animasjon: Brukeren ber Claude Code klippe opptaket. Claude viser en transkripsjon med tidspunkt, markerer tre pauser og to «eh» i rødt, og lister klippene. Etter godkjenning vises en ny tidslinje som er 18 sekunder kortere.](/media/video-og-animasjon/05-rediger-opptak/kopier-og-prov.gif)

**Hva skjer?** Claude finner pausene og feilene ut fra teksten, viser deg hva som klippes, og lager en ny, strammere film.

## Vanlig feil

**Å la Claude Code gjøre alt uten å se hva som skjer.**

Claude Code kan installere programmer og endre filer på datamaskinen. Det er nyttig, men du bør vite hva som skjer.

**Gjør heller dette:** Jobb i en egen mappe med en kopi av opptaket. Les hver forespørsel om tillatelse før du trykker ja. Be Claude forklare hvis du er usikker.

## Sjekkliste

- [ ] Jeg har Claude Code på datamaskinen og en egen mappe med en kopi av opptaket.
- [ ] Jeg har fått en transkripsjon med tidspunkt for hvert ord.
- [ ] Jeg har sett listen over klipp før den nye filen ble laget.
- [ ] Underteksten stemmer med det som blir sagt.

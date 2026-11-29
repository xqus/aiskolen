---
nummer: 3
tittel: "Animer filmen"
slug: animer-filmen
lesetid: 5 minutter
gjelder: [pro, max, ultra, team, enterprise]
plattform: [nett, pc]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/video-og-animasjon/03-animer-filmen/hero.svg
kilder:
  - https://support.claude.com/en/articles/14604416-get-started-with-claude-design
  - https://claude.com/connectors/hyperframes-heygen
---

# Animer filmen

![En nettleser som spiller av en film, med en tidslinje og en pil videre til en filmrull merket MP4. Boble holder en fjernkontroll.](/media/video-og-animasjon/03-animer-filmen/hero.svg)

> **I dette steget lærer du** å gjøre storyboardet om til en film, se den raskt i nettleseren, og lage den ferdige filen til slutt.

## Ideen på ett minutt

Når storyboardet er godkjent, er det mye lettere for Claude å animere. Claude bygger filmen med kode, scene for scene.

Den smarte rekkefølgen er:

1. **Se filmen som en nettside først.** Claude lager filmen som HTML, som spilles av rett i nettleseren. Det går raskt, og du kan be om endringer uten å vente. Et gratis verktøy for dette er **HyperFrames** fra HeyGen, som også finnes som kobling i Claude.
2. **Lag den ferdige videofilen til slutt.** Det kalles å *rendre*, og tar mest tid. Gjør det bare når du er fornøyd.

Fra Claude Design kan du også sende et design videre med **Export → Send to** og velge HyperFrames.

**Tommelfingerregel:** Rendre én gang, til slutt. Alle endringer gjør du mens filmen er en nettside.

## Slik gjør du det

1. Gå tilbake til samtalen med det godkjente storyboardet.
2. Lim inn bestillingen under.
3. Se forhåndsvisningen. Be om endringer med tidspunkt: «Ved 0:12, la teksten stå lenger.»
4. Når filmen er god, be Claude rendre den som MP4. Bruker du Claude Code, skjer det på din egen datamaskin.

Store filmer bruker mye av grensen din. Be gjerne Claude bruke en billigere modell til hjelpearbeidet, for eksempel: «Bruk en billigere modell til underoppgavene.»

## Kopier og prøv

```text
Animer filmen etter storyboardet vi godkjente, i designsystemet vårt for video.
Lag den først som HTML som jeg kan spille av og se i nettleseren, ikke som ferdig videofil.
Vis meg forhåndsvisningen, så sier jeg fra om endringer før du rendrer.
```

![Animasjon: Brukeren ber Claude animere etter storyboardet. Et panel viser en avspiller med filmen: tittelen glir inn, tre kaker vises med priser, og en tidslinje går fra 0:00 til 0:45. Brukeren skriver «Ved 0:12, la prisene stå lenger», og tidslinjen oppdateres.](/media/video-og-animasjon/03-animer-filmen/kopier-og-prov.gif)

**Hva skjer?** Du ser filmen nesten med en gang, og kan rette tempo og tekst før den ferdige filen lages.

## Vanlig feil

**Å rendre for hver lille endring.**

Rendring kan ta lang tid og bruke mye av datamaskinen. Gjør du det etter hver endring, går dagen med til venting.

**Gjør heller dette:** Samle alle endringene mens filmen er en nettside. Rendre én gang når alt sitter.

## Sjekkliste

- [ ] Jeg har fått filmen som en forhåndsvisning i nettleseren.
- [ ] Jeg har gitt tilbakemelding med tidspunkter.
- [ ] Jeg har rendret den ferdige filen bare én gang, til slutt.
- [ ] Jeg har sett hele filmen fra start til slutt før jeg delte den.

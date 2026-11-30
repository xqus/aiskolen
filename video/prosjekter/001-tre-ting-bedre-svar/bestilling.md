# Bestilling til Claude Code: video 001

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn alt i blokken under.

```text
Vi skal lage den første KI-lappen-videoen: en Short i serien «Ett minutt med Boble».
Manuset og storyboardet ligger i aiskolen/video/prosjekter/001-tre-ting-bedre-svar/manus.md.
Følg instruks-pakken i aiskolen/video (CLAUDE.md, stilguide.md, formater.md, figurer.md, stemme.md).
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Lag prosjektet i prosjekter/2026-11-tre-ting-bedre-svar/. Gjør det i denne rekkefølgen og stopp der jeg skal si ja:

1. Les manus.md og leksjonen den bygger på. Si fra hvis noe i manuset ikke stemmer med leksjonen. Jeg godkjenner manuset.

2. Stemme: bruk stemmen i aiskolen/video/stemme.md: Grady, Eleven v4, stabilitet 0,75, likhet 0,8 («Grady jevnere»).
   Ikke lag prøver med andre stemmer.

3. Voiceover: si hva hele talen koster først. Lag så én lydfil per rute (7 filer) med uttaleteksten (U:) der den finnes.
   La meg høre alle sammen. STOPP. Lag på nytt bare de rutene jeg ber om.
   Nye uttaleord legger du inn i stemme.md.

4. Kjør Whisper (norsk modell) på hver lydfil og lag ordtidsstempler. Undertekstene skal bruke teksten fra manuset, ikke uttaleteksten.

5. Animasjon med HyperFrames (/hyperframes-skillen): 1080×1920, 30 bilder/s.
   Kopier inn aiskolen/video/look/ og figurene fra aiskolen/video/figurer/svg/ som manuset nevner.
   Følg storyboardet rute for rute, sett grafikken på ordene, undertekster brent inn i trygg sone, fremdriftslinje i rute 3–5.
   Boble: blunk hvert 3.–5. sekund (bytt til boble-oyne-blunk.svg i 2 bilder). Én ting beveger seg om gangen.
   Musikk og lydeffekter: bruk gratis lisensierte lyder eller Higgsfield (si pris først).
   Åpne forhåndsvisningen i nettleseren. STOPP. Jeg gir tilbakemelding med tidspunkt.

6. Når jeg sier at den er god: rendre til MP4 (H.264, AAC, ca. −14 LUFS). Lag også en SRT-fil.
   Ta et forsidebilde (1080×1920) fra rute 7.

7. Skriv publiseringstekstene fra manus.md i publisering.txt i prosjektmappen, og sjekk at lenken til leksjonen virker.

8. Til slutt: «Lær av filmen» fra aiskolen/video/maler/bestillinger.md. Foreslå endringer i instruks-pakken,
   og commit dem (sammen med stemme.md) til main i aiskolen etter at jeg har sett dem. Ingen videofiler i git.
```

**Forventet kostnad:** ca. 45 s tale i Higgsfield, og eventuelt musikk. Claude Code sier prisen før hvert steg.

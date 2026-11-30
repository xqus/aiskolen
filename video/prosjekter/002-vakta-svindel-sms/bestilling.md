# Bestilling til Claude Code: video 002

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn alt i blokken under. Vil du lage flere videoer i samme økt, bruk heller [samlebestillingen](../SAMLEBESTILLING-002-005.md).

```text
Vi skal lage video 002: en Short i serien «Vakta!» om svindel-SMS. Hovedkanalen er YouTube Shorts.
Manuset og storyboardet ligger i aiskolen/video/prosjekter/002-vakta-svindel-sms/manus.md.
Følg instruks-pakken i aiskolen/video (CLAUDE.md, stilguide.md, formater.md, figurer.md, stemme.md),
og bruk det vi lærte i video 001 (det står nå i stemme.md, stilguide.md og CLAUDE.md).
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Du kan gjenbruke oppsett og komponenter fra prosjekter/2026-11-tre-ting-bedre-svar/ (undertekster, fremdriftslinje, Boble med blunk).
Lag prosjektet i prosjekter/2026-11-vakta-svindel-sms/. Stopp der jeg skal si ja:

1. Les manus.md og leksjonen den bygger på. Si fra hvis noe ikke stemmer med leksjonen. Jeg godkjenner manuset.

2. Voiceover med Grady (stemme.md). Si hva hele talen koster først.
   Lag én lydfil per rute med tale (7 filer; rute 2 er stille), med uttaleteksten (U:) der den finnes. Ikke bruk batch_size.
   La meg høre alle sammen. STOPP. Lag på nytt bare de rutene jeg ber om. Nye uttaleord (sjekk «BankID») legger du inn i stemme.md.

3. Kjør Whisper (norsk modell) på lydfilene og lag ordtidsstempler. Undertekstene bruker teksten fra manuset, ikke uttaleteksten.

4. Animasjon med HyperFrames: 1080×1920, 30 bilder/s. Lydklippene bestemmer lengden på hver rute; rute 2 er 3 s stille.
   Figurer fra aiskolen/video/figurer/svg/: vakta-stopp, vakta-hvile, vakta-peker, vakta-hender, folk-randi-mobil, folk-randi, boble-peker, boble-vinker, l-skilt.
   Alt sentrert på x = 540 innenfor 150–930 px. Undertekster 56 px, maks to linjer. Én ting beveger seg om gangen.
   SMS-kortet er en enkel, nøytral meldingsboble (ingen ekte app eller logo).
   Musikk og lydeffekter: gratis lisensierte lyder eller Higgsfield (si pris først). Ingen sirener eller blinking.
   Åpne forhåndsvisningen i nettleseren. STOPP. Jeg gir tilbakemelding med tidspunkt.

5. Når jeg sier at den er god: rendre til MP4 (H.264, AAC, ca. −14 LUFS), SRT-fil og et forsidebilde (1080×1920) fra rute 1.

6. Skriv publiseringstekstene fra manus.md i publisering.txt, og sjekk at lenken til leksjonen virker.

7. «Lær av filmen»: foreslå endringer i instruks-pakken, oppdater status i aiskolen/video/prosjekter/README.md og manus.md,
   og commit til main etter at jeg har sett endringene. Ingen videofiler i git.
```

**Forventet kostnad:** ca. 48 s tale i Higgsfield, og eventuelt musikk. Claude Code sier prisen før hvert steg.

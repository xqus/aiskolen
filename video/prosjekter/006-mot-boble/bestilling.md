# Bestilling til Claude Code: video 006

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn alt i blokken under.

```text
Vi skal lage video 006: en Short som presenterer Boble og KI-lappen. Den blir kanalens første opplasting.
Manuset og storyboardet ligger i aiskolen/video/prosjekter/006-mot-boble/manus.md.
Følg instruks-pakken i aiskolen/video (CLAUDE.md, konsept.md, figurer.md, stilguide.md, formater.md, stemme.md).
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Alt du trenger ligger i repoet. Du trenger ikke åpne karakterarket i Claude Design.
Gjenbruk oppsett og komponenter fra prosjekter/2026-11-tre-ting-bedre-svar/ (undertekster, fremdriftslinje, Boble med blunk),
og fra prosjekter/_felles/ hvis den finnes.
Lag prosjektet i prosjekter/2026-12-mot-boble/. Stopp der jeg skal si ja:

1. Les manus.md, konsept.md og figurer.md. Si fra hvis noe i manuset ikke stemmer med konseptet eller figurreglene. Jeg godkjenner manuset.

2. Voiceover med Grady (stemme.md). Si hva hele talen koster først.
   Lag én lydfil per rute (7 filer) med uttaleteksten (U:) der den finnes. Ikke bruk batch_size.
   La meg høre alle sammen. STOPP. Lag på nytt bare de rutene jeg ber om. Nye uttaleord legger du inn i stemme.md.

3. Kjør Whisper (norsk modell) på lydfilene og lag ordtidsstempler. Undertekstene bruker teksten fra manuset, ikke uttaleteksten.

4. Animasjon med HyperFrames: 1080×1920, 30 bilder/s. Lydklippene bestemmer lengden på hver rute.
   Figurer fra aiskolen/video/figurer/svg/: boble-gange-a, boble-gange-b, boble-snu-tre-kvart, boble-snu-side, boble-vinker, boble-skuldre,
   boble-oyne-store, boble-peker, boble-munn-oi, boble-jubler, boble-hvile, boble-oyne-side, boble-oyne-blunk,
   folk-randi, folk-jonas, folk-amira, vakta-stopp, stempel-jubler, l-skilt.
   Veien med midtstripe og navneskiltet finnes i look/ki-lappen-video.css (.kl-vei, .kl-navneskilt).
   Lip sync: lag munnformene med Rhubarb (--recognizer phonetic) og bytt munn med figurer/figurer.js etter tabellen i figurer.md.
   Mangler Rhubarb, installer det først (INSTALLER.md) eller bruk reserveløsningen i figurer.md.
   Alt sentrert på x = 540 innenfor 150–930 px. Undertekster 56 px, maks to linjer. Én ting beveger seg om gangen.
   Gangen: bytt gange-a og gange-b hver 0,2 s, flytt 6–8 px per bilde, 4 px hopp i takt (figurer.md).
   Siste sekund skal kunne gå i loop til første bilde.
   Musikk og lydeffekter: gratis lisensierte lyder eller Higgsfield (si pris først).
   Åpne forhåndsvisningen i nettleseren. STOPP. Jeg gir tilbakemelding med tidspunkt.

5. Når jeg sier at den er god: rendre til MP4 (H.264, AAC, ca. −14 LUFS), SRT-fil og et forsidebilde (1080×1920) fra rute 1.

6. Skriv publiseringstekstene fra manus.md i publisering.txt, og sjekk at kilappen.no svarer.

7. «Lær av filmen»: foreslå endringer i instruks-pakken, oppdater status i aiskolen/video/prosjekter/README.md og manus.md,
   og commit til main etter at jeg har sett endringene. Ingen videofiler i git.
   Legg gangen, vignett-delene og navneskiltet i prosjekter/_felles/, så video 007 kan bruke dem.
```

**Forventet kostnad:** ca. 50 s tale i Higgsfield, og eventuelt musikk. Claude Code sier prisen før hvert steg.

**Før opplasting:** Kanalen bør være satt opp etter [kanal/README.md](../../kanal/README.md) (profilbilde, banner, beskrivelse, standardverdier).

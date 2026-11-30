# Bestilling til Claude Code: video 003

Start Claude Code i `~/KI-lappen-video` (den henter nyeste instruks og bestillinger fra repoet selv), og lim inn blokken. Vil du lage flere videoer i samme økt, bruk heller [samlebestillingen](../SAMLEBESTILLING-002-005.md).

```text
Vi skal lage video 003: Short «Langt brev? Få det i tre punkter» (Ett minutt med Boble). Hovedkanalen er YouTube Shorts.
Manuset og storyboardet ligger i aiskolen/video/prosjekter/003-brev-i-tre-punkter/manus.md.
Følg instruks-pakken i aiskolen/video (CLAUDE.md, stilguide.md, formater.md, figurer.md, stemme.md), med lærdommene fra video 001.
Boble er fortelleren: talen er Boble som snakker, med lip sync når Boble er i bildet (figurer.md, Rhubarb). Ingen ekte personer i bildet.
Gjenbruk oppsett og komponenter fra tidligere prosjekter i prosjekter/ (undertekster, fremdriftslinje, Boble med blunk, prompt-kort).
Lag prosjektet i prosjekter/2026-11-brev-i-tre-punkter/. Stopp der jeg skal si ja:

1. Les manus.md og leksjonen den bygger på. Si fra hvis noe ikke stemmer med leksjonen. Jeg godkjenner manuset.
2. Voiceover med Grady (stemme.md). Si hva det koster først. Én lydfil per rute (6 filer), uttaleteksten (U:) der den finnes, ingen batch_size.
   La meg høre. STOPP. Nye uttaleord legger du inn i stemme.md.
3. Whisper (norsk modell) for ordtidsstempler. Undertekstene bruker teksten fra manuset.
4. HyperFrames: 1080×1920, 30 bilder/s. Lydklippene bestemmer lengden. Figurer: folk-randi, boble-skuldre, boble-peker, boble-oyne-glade, boble-vinker, vakta-peker, l-skilt.
   Alt sentrert på x = 540 innenfor 150–930 px, undertekster 56 px, maks to linjer, én ting beveger seg om gangen.
   Musikk og effekter: gratis lisensierte lyder eller Higgsfield (si pris først). Forhåndsvisning i nettleseren. STOPP.
5. Når jeg sier at den er god: MP4 (H.264, AAC, ca. −14 LUFS), SRT og forsidebilde (1080×1920) fra rute 6.
6. Publiseringstekstene fra manus.md i publisering.txt. Sjekk at lenken til leksjonen virker.
7. «Lær av filmen»: foreslå endringer i instruks-pakken, oppdater status i prosjekter/README.md og manus.md, og commit til main etter at jeg har sett dem. Ingen videofiler i git.
```

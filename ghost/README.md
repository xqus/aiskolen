# KI-lappen på Ghost

Her ligger alt som skal til for å flytte KI-lappen fra den statiske siden til en Ghost du drifter selv. Den statiske siden og publiseringen med releases virker som før, helt til du bytter DNS.

| Fil | Hva |
|---|---|
| `tema/` | Ghost-temaet «ki-lappen»: samme design, fremdrift, kopier-knapper, sjekklister og «Se alle leksjonene» |
| `lag-tema.mjs` | Pakker temaet til `ghost/bygg/ki-lappen-tema.zip` (med skrifter og illustrasjoner) |
| `flytt.mjs` | Flytter kurs, leksjoner, workshops, blogg og Om-siden inn i Ghost via Admin-API-et |
| `ghost-api.mjs` | Liten Admin-API-klient (ingen ekstra pakker) |
| `routes.yaml`, `redirects.yaml` | Fast oppsett, lages av `flytt.mjs`. Lastes opp én gang og trenger ikke endres for nye kurs eller leksjoner |

Temaet krever **Ghost 6** og er sjekket med gscan («compatible with Ghost 6.x»).

## Slik henger det sammen i Ghost

Ghost har bare innlegg, sider og tagger. Kursene er bygd av dem slik:

| KI-lappen | I Ghost |
|---|---|
| Et kurs, f.eks. Claude-kurset | En **side** med slug `claude` og den interne taggen `#kurs` (workshops: `#workshop`). Utdrag = kort tekst på forsiden, meta description = ingressen, «Featured» = «Start her» |
| Leksjonene i kurset | **Innlegg** med taggene `Claude-kurset` (første tagg, slug `claude`), `#leksjon` og nivået, f.eks. `Claude-kurset · nivå 2` (slug `claude-niva-2`) |
| Nivåene | Tagger med slug `<kurs>-niva-N`. **Beskrivelsen** på taggen er navnet på nivået («Smartere samtaler») |
| Steg i en workshop | Innlegg med workshop-taggen og `#steg` (ingen nivå) |
| Rekkefølgen | Leksjonene sorteres etter slug, så slugen starter med nummeret: `06-prosjekter` |
| Blogginnlegg | Alle andre innlegg. Stikkordene blir vanlige tagger (`/emne/<tagg>/`) |

Adressene blir de samme som i dag: `/claude/06-prosjekter/`, `/workshops/`, `/blogg/2026-11-29-…/`, `/om/`. RSS flytter til `/blogg/rss/`, og `/blogg/feed.xml` sendes videre dit. Fremdriften ligger i nettleseren med de samme nøklene som før (`ki-lappen:<kurs>:v1`), så de som har begynt på et kurs, beholder fremdriften når du bytter.

Leksjonene lagres som helt vanlig innhold i Ghost (avsnitt, lister, bilder og kodeblokker), så de er enkle å redigere. Temaet gjør resten når siden vises:

- Kodeblokker blir «Kopier og prøv»-bokser med kopier-knapp.
- Punktlisten under overskriften **Sjekkliste** blir avkrysningsbokser som huskes.
- Seksjonen **Vanlig feil** får gul boks, og avsnitt som starter med **Tommelfingerregel:** eller **Tips:** blir tipsboks.
- Sitatet som starter med «**I denne leksjonen lærer du**» blir ingress.
- **Kilder** nederst blir en sammenleggbar boks (i blogginnlegg en blå boks).
- «Leksjon 6 av 15», nummer på kortene og «Fortsett kurset» regnes ut fra rekkefølgen.

## Lage nytt innhold rett i Ghost

Du trenger verken GitHub, skript eller Claude for dette. Temaet finner kurs, nivåer og leksjoner ut fra taggene, og `routes.yaml` er den samme for alltid.

**Ny leksjon i et kurs som finnes:**
1. Posts → New post. Skriv leksjonen med overskriftene du kjenner: «Ideen på ett minutt», «Kopier og prøv» (med en kodeblokk), «Vanlig feil» og «Sjekkliste» (en punktliste).
2. Start gjerne med et sitat: «**I denne leksjonen lærer du** …».
3. I innstillingene til innlegget (tannhjulet):
   - **Post URL** (slug): nummer først, f.eks. `16-nye-funksjoner`. Nummeret bestemmer rekkefølgen.
   - **Tags**: kurs-taggen først (f.eks. `Claude-kurset`), så `#leksjon`, så nivået (f.eks. `Claude-kurset · nivå 4`). For workshops: workshop-taggen og `#steg`.
   - **Feature image** blir bildet øverst og på kortet. **Excerpt** blir teksten som vises i Google.
4. Publish. Leksjonen dukker opp på kurssiden, i fremdriften og på forsiden med en gang, på `/claude/16-nye-funksjoner/`.

**Nytt kurs:**
1. Tags → New tag: navnet på kurset (f.eks. «ChatGPT-kurset») med slug `chatgpt`. Lag også én tagg per nivå med slug `chatgpt-niva-1`, `chatgpt-niva-2` … og skriv navnet på nivået i **Description**.
2. Pages → New page med tittel «ChatGPT-kurset» og **samme slug** (`chatgpt`). Legg på den interne taggen `#kurs` (eller `#workshop` for en workshop). Excerpt = teksten på forsidekortet, Meta description = ingressen på kurssiden, Featured = «Start her». Det du skriver i selve siden (f.eks. «Ta grunnkurset først» eller planen for en workshop), vises under toppen.
3. Lag leksjonene som over. Kurset kommer på forsiden, sortert etter publiseringsdato.

**Blogginnlegg:** et helt vanlig innlegg uten `#leksjon`/`#steg`. Det havner på `/blogg/` automatisk.

**KI-posten (morgenoppgaven):** Hver morgen kl. 06:41 skriver Claude dagens KI-posten i `innhold/blogg/` og pusher det til en egen gren. Flyten **KI-posten til Ghost** (`.github/workflows/ghost-utkast.yml`) sender nye innlegg til Ghost som **utkast** med illustrasjonen som feature image. Du finner det under Posts → Drafts, ser over og trykker Publish (og sender som nyhetsbrev hvis du vil). Innlegg som finnes i Ghost fra før røres ikke. Flyten kan også startes for hånd med ett filnavn.

## Det jeg trenger fra deg

1. **Ghost 6** satt opp og nåbar på en adresse (gjerne en testadresse først, f.eks. `https://ny.kilappen.no`). Fortell meg versjonen (Settings → About).
2. **En Staff access token** (anbefalt): Ghost → Settings → Staff → ditt navn → *Staff access token* → Generate. Den kan alt du kan, også innstillinger, ruter og omdirigeringer.
   Vil du heller bruke en vanlig integrasjon (Settings → Integrations → Add custom integration → *Admin API key*), går innhold og tema fint, men innstillinger, `routes.yaml` og `redirects.yaml` må du laste opp selv. Skriptet sier fra om hva.
3. **Profilen din** i Ghost (Settings → Staff): navn «Audun», slug `audun`, bio og profilbilde (avataren ligger i `innhold/media/forfatter/audun.svg`, eller bruk PNG-en fra Claude Design). Bunnen av sidene og bylinen i bloggen henter herfra.

Nøkkelen skal **aldri** inn i repoet eller i en chat. Du kan bruke den på to måter:

**A. Med GitHub Actions (enklest, du trenger ikke noe på egen maskin):**
1. GitHub → repoet → **Settings → Secrets and variables → Actions → New repository secret**. Navn: `GHOST_ADMIN_API_KEY`, verdi: tokenen.
2. **Actions → Flytt til Ghost → Run workflow.** Velg gjerne «Tørrkjøring» først for å se at alt ser riktig ut.
Adressen er `https://kilappen.no`. Vil du teste mot en annen adresse, legg inn variabelen `GHOST_URL` under *Variables* i samme meny.

**B. Fra din egen maskin:** kopier `ghost/.env.eksempel` til `ghost/.env` i din egen klone av repoet og fyll inn. Filen finnes bare hos deg, git tar den aldri med:

```
GHOST_URL=https://ny.kilappen.no
GHOST_ADMIN_API_KEY=6512…:a1b2…
```

## Flytte innholdet

```bash
npm ci
npm run ghost:sjekk                       # pakker temaet og sjekker det med gscan
npm run ghost:flytt -- --tørrkjøring      # viser hva som ville blitt sendt (ghost/bygg/tørrkjøring/)
npm run ghost:flytt -- --med-tema         # laster opp temaet og flytter alt
```

Kallene går ett om gangen med en liten pause imellom (`GHOST_PAUSE`, sekunder, standard 0.5. I GitHub-flyten velger du pausen når du starter den, standard 1). Første gang tar det noen minutter, fordi alle bildene og GIF-ene lastes opp. Skriptet husker dem i `ghost/.bildekart-<vert>.json`, så neste gang går det fort. Du kan kjøre det så ofte du vil: det som finnes, oppdateres. Endringer du har gjort i Ghost blir da overskrevet. Vil du unngå det, bruk `--bare-nye`.

Andre valg: `--bare=kurs`, `--bare=blogg`, `--fil=innhold/blogg/2026-11-29-x.md` (ett innlegg eller én leksjon) og `--utkast` (nye blogginnlegg som utkast).

Temaet alene kan også lastes opp for hånd: Settings → Design & branding → Change theme → Upload theme → `ghost/bygg/ki-lappen-tema.zip`.

## Innstillinger i Ghost

Skriptet setter disse når du bruker en Staff access token. Ellers gjør du det selv:

- **General:** tittel «KI-lappen», beskrivelse, **Publication language `nb`** (gir norske datoer), tidssone Europe/Oslo.
- **Navigation:** Kursene `/#kurs`, Workshops `/workshops/`, Blogg `/blogg/`, Om KI-lappen `/om/`. Sekundærmenyen (bunnen): de samme pluss Personvern `/om/#personvern`.
- **Labs:** last opp `ghost/routes.yaml` (Routes) og `ghost/redirects.yaml` (Redirects). Det gjøres én gang.
- **Design → Theme settings:** overskriften på forsiden, kopier-teksten, «kurs som kommer», forfatter-slug og om nyhetsbrevet skal vises.

## Ingen sporing

Temaet laster ingenting fra andre nettsteder og har ingen analyse. Ghost selv kan legge til noe, så sjekk dette i din Ghost:

- **Settings → Analytics:** slå av alt (Ghost 6 har innebygd statistikk via Tinybird, som bare virker hvis den er satt opp).
- **KI-posten (nyhetsbrevet):** Slå på medlemmer under Settings → Membership (Subscription access: «Anyone can sign up», bare gratis). Temaet viser da «Få KI-posten» i toppen og et påmeldingsskjema nederst på alle sider (kan slås av under Design → Theme settings). Under Settings → Newsletters: navnet «KI-posten», og slå **av** «open tracking» og «click tracking». Når du publiserer et innlegg i KI-posten, velg «Publish and email». For leksjoner velger du «Publish only».
- **Workshop-steg krever gratis medlemskap:** Flytteskriptet setter «Post access: Members only» på alle steg (#steg). Lager du et nytt steg direkte i Ghost, velg det samme under Post settings → Post access. Kursleksjonene (#leksjon) skal stå på «Public». Workshop-sidene er åpne, så alle ser planen og stegtitlene. Er man ikke medlem, viser temaet ingressen og en boks med «Bli gratis medlem» / «Jeg er allerede medlem». Members må være slått på (se over), ellers kan ingen melde seg inn.
- **Portal-skriptet:** Er medlemmer slått på, legger Ghost inn Portal-skriptet (fra jsDelivr) og søkeskriptet. Vil du ha dem fra din egen server, sett `portal.url` og `sodoSearch.url`/`sodoSearch.styles` i `config.production.json`. Slår du på nyhetsbrevet, sjekk at Om-siden stemmer (den sier at kursene er åpne og workshopene krever gratis medlemskap).
- **E-post-sporing:** Settings → Newsletters → slå av «open tracking» og «click tracking» hvis du sender nyhetsbrev.

SEO tar Ghost seg av: `canonical`, Open Graph og Twitter-kort (delingsbildene lastes opp som OG-bilder), `sitemap.xml`, `robots.txt` og strukturerte data. Adressene er de samme som i dag, og gamle adresser sendes videre med 301.

## Bytte over

1. Test alt på testadressen.
2. Sett `url` i Ghost til `https://kilappen.no` og kjør `npm run ghost:flytt` en gang til, slik at lenkene i innholdet peker riktig.
3. Pek DNS for kilappen.no til Ghost-serveren.
4. Den statiske siden kan ligge i ro på statichost som reserve til du er sikker.

## Den daglige bloggjobben

Den planlagte oppgaven lager i dag en PR med et Markdown-innlegg, og en release publiserer det. Forslaget er å beholde PR-en som «godkjenning», men la en GitHub Action sende innlegget til Ghost når PR-en merges:

1. Legg `GHOST_URL` og `GHOST_ADMIN_API_KEY` (en integrasjonsnøkkel holder) inn som hemmeligheter i GitHub.
2. Bytt release-steget i `.github/workflows/blogg-release.yml` med `node ghost/flytt.mjs --fil=innhold/blogg/<nytt innlegg>.md`.
3. Oppgaven trenger ikke endres, siden den fortsatt skriver Markdown og åpner PR.

Alternativt kan oppgaven sende innlegget rett til Ghost som **utkast** (`--utkast`), så godkjenner du det i Ghost i stedet for i GitHub. Da må nøkkelen ligge som hemmelighet i miljøet oppgaven kjører i. Ingen av delene er endret ennå.

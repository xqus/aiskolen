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
| Et kurs, f.eks. Claude-kurset | En **side** med slug `claude` og den interne taggen `#kurs` (workshops: `#workshop`). Utdrag = kort tekst på kurskortet (`/kurs/`), meta description = ingressen, «Featured» = «Start her» |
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
3. Lag leksjonene som over. Kurset kommer på `/kurs/` og som et eget stopp på veien på forsiden, sortert etter publiseringsdato.

**Blogginnlegg:** et helt vanlig innlegg uten `#leksjon`/`#steg`. Det havner på `/blogg/` automatisk.

**KI-posten (ukeoppgaven):** En daglig nyhetssjekk (06:47) logger KI-nyheter i nyhetsloggen. Søndag kl. 05:53 skriver Claude ukens KI-posten ut fra ukens funn i `innhold/blogg/` og pusher det til en egen gren. Flyten **KI-posten til Ghost** (`.github/workflows/ghost-utkast.yml`) sender nye innlegg til Ghost som **utkast** med illustrasjonen som feature image. Du finner det under Posts → Drafts, ser over og trykker Publish mandag morgen (og sender som nyhetsbrev hvis du vil). Innlegg som finnes i Ghost fra før røres ikke. Flyten kan også startes for hånd med ett filnavn.

## Det jeg trenger fra deg

1. **Ghost 6** satt opp og nåbar på en adresse (gjerne en testadresse først, f.eks. `https://ny.kilappen.no`). Fortell meg versjonen (Settings → About).
2. **En Staff access token** (anbefalt): Ghost → Settings → Staff → ditt navn → *Staff access token* → Generate. Den kan alt du kan, også innstillinger, ruter og omdirigeringer.
   Vil du heller bruke en vanlig integrasjon (Settings → Integrations → Add custom integration → *Admin API key*), går innhold og tema fint, men innstillinger, `routes.yaml` og `redirects.yaml` må du laste opp selv. Skriptet sier fra om hva.
3. **Profilen din** i Ghost (Settings → Staff): navn «Audun», slug `audun`, bio og profilbilde (avataren ligger i `innhold/media/forfatter/audun.svg`, eller bruk PNG-en fra Claude Design). Bunnen av sidene og bylinen i bloggen henter herfra.

Nøkkelen skal **aldri** inn i repoet eller i en chat. Du kan bruke den på to måter:

**A. Med GitHub Actions (enklest, du trenger ikke noe på egen maskin):**
1. GitHub → repoet → **Settings → Secrets and variables → Actions → New repository secret**. Navn: `GHOST_ADMIN_API_KEY`, verdi: tokenen.
2. Det er alt. **Synk til Ghost** går av seg selv ved hver push til main (se under).
Adressen er `https://kilappen.no`. Vil du teste mot en annen adresse, legg inn variabelen `GHOST_URL` under *Variables* i samme meny.

**B. Fra din egen maskin:** kopier `ghost/.env.eksempel` til `ghost/.env` i din egen klone av repoet og fyll inn. Filen finnes bare hos deg, git tar den aldri med:

```
GHOST_URL=https://ny.kilappen.no
GHOST_ADMIN_API_KEY=6512…:a1b2…
```

## Synk mellom GitHub og Ghost

Repoet er kilden for det Claude lager, og Ghost er der du publiserer og retter. Tre GitHub-flyter holder dem i takt:

| Flyt | Når | Hva |
|---|---|---|
| **Synk til Ghost** (`ghost-flytt.yml`) | Ved push til main som endrer `innhold/` eller `ghost/tema/`. Kan også startes for hånd. | Sender bare det som er endret siden forrige synk: kurssider, leksjoner, steg, KI-posten, Om-siden, bilder, innstillinger, ruter og temaet. |
| **Sikkerhetskopi av Ghost** (`ghost-backup.yml`) | Hver natt kl. 03:17. Kan også startes for hånd. | Henter alt innhold fra Ghost til `ghost/backup/`, også det du har laget eller endret i Ghost. |
| **KI-posten til Ghost** (`ghost-utkast.yml`) | Når morgenoppgaven pusher et nytt innlegg til en `claude/…`-gren. | Lager innlegget som utkast i Ghost. |

**Reglene for synken:**
- Det som ikke er endret, hoppes over uten å spørre Ghost. Hva som er sendt, huskes i `ghost/tilstand/` (committes av flyten). Krasjer en kjøring, fortsetter neste der den stoppet.
- **Det du har endret i Ghost blir ikke overskrevet.** Har en side eller et innlegg fått en ny `updated_at` i Ghost etter forrige synk, hoppes den over, og oppsummeringen på kjøringen sier hvilke. Skal versjonen i repoet vinne, start flyten for hånd med målet og «tving».
- Nye sider og innlegg blir **utkast**. Du publiserer dem i Ghost. Status (publisert/utkast) endres aldri på noe som finnes fra før.
- Ghost kan svare 500 eller 503 når serveren er presset. Da venter skriptet og prøver igjen.

**Starte for hånd** (Actions → Synk til Ghost → Run workflow). Feltet «mål» tar en komma-liste:
`claude` (et helt kurs) · `claude/07-minne` (én leksjon) · `innhold/blogg/2026-11-29-x.md` (én fil) · `blogg` · `om` · `innstillinger` · `ruter` · `kurs` · `alt`. Tomt betyr alt som er endret.

Claude kan bestille det samme i en commit til main, med linjene `Ghost-mål: claude/07-minne` og eventuelt `Ghost-tving: ja` i commit-meldingen. Skal ingen innholdsfil endres, legges en linje i `ghost/bestilling.txt` i samme commit, så flyten starter.

**Sikkerhetskopien** ligger i `ghost/backup/`: én JSON-fil per innlegg (`innlegg/`) og side (`sider/`) med HTML og Lexical, pluss `tagger.json`, `innstillinger.json`, `routes.yaml`, `redirects.yaml` og bilder du har lastet opp i Ghost (`filer/`). Bilder som kommer fra `innhold/media/`, ligger der fra før og kopieres ikke. Medlemmer, e-postadresser og brukerkontoer tas ikke med, siden repoet er offentlig. Merk at utkast i Ghost også havner i den offentlige sikkerhetskopien. Git-historikken gir deg alle tidligere versjoner.

**Fra egen maskin:**

```bash
npm ci
npm run ghost:sjekk                                  # pakker temaet og sjekker det med gscan
npm run ghost:flytt -- --tørrkjøring                 # viser hva som ville blitt sendt (ghost/bygg/tørrkjøring/)
npm run ghost:flytt -- --med-tema                    # sender det som er endret, også temaet
npm run ghost:flytt -- --mål=claude/07-minne --tving # én leksjon, også om den er endret i Ghost
npm run ghost:backup                                 # sikkerhetskopi til ghost/backup/
```

Andre valg: `--alt-på-nytt` (send selv om det ikke er endret), `--publiser-nye` (nye sider og innlegg publiseres med en gang), `--bare-nye` (bare lag det som mangler). Kallene går ett om gangen med en pause imellom (`GHOST_PAUSE`, sekunder, standard 0.5, i GitHub-flyten 1).

Temaet alene kan også lastes opp for hånd: Settings → Design & branding → Change theme → Upload theme → `ghost/bygg/ki-lappen-tema.zip`.

## Innstillinger i Ghost

Skriptet setter disse når du bruker en Staff access token. Ellers gjør du det selv:

- **General:** tittel «KI-lappen», beskrivelse, **Publication language `nb`** (gir norske datoer), tidssone Europe/Oslo.
- **Navigation:** Kursene `/kurs/`, Workshops `/workshops/`, Blogg `/blogg/`, Om KI-lappen `/om/`. Sekundærmenyen (bunnen): de samme pluss Personvern `/om/#personvern`.
- **Labs:** last opp `ghost/routes.yaml` (Routes) og `ghost/redirects.yaml` (Redirects). Det gjøres én gang.
- **Design → Theme settings:** overskriften og ingressen på forsiden, kopier-teksten, «kurs som kommer», forfatter-slug og om nyhetsbrevet skal vises.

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
2. Sett `url` i Ghost til `https://kilappen.no` og kjør Synk til Ghost for hånd med «send på nytt», slik at lenkene i innholdet peker riktig.
3. Pek DNS for kilappen.no til Ghost-serveren.
4. Den statiske siden kan ligge i ro på statichost som reserve til du er sikker.

## Den ukentlige bloggjobben

Søndagsoppgaven skriver innlegget (med mandagens dato) i `innhold/blogg/` på en `claude/…`-gren, og «KI-posten til Ghost» lager det som utkast i Ghost. Du ser over og publiserer i Ghost. Når innlegget senere kommer på main, rører ikke synken det, fordi det allerede finnes i Ghost og ikke ble sendt av synken. Skal en rettelse fra repoet inn i et slikt innlegg, start synken for hånd med filen som mål og «tving».

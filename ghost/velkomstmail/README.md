# Velkomstmail til KI-posten

E-posten nye gratis-medlemmer får når de melder seg på KI-posten. Ghost sender den selv
(Settings → Membership → Welcome emails). Ghost har ikke API for velkomstmailen, så teksten limes inn for hånd.

- Bilder (PNG, 1200×600, vises 600 px brede): `ghost/tema/assets/bilder/epost/`. De følger med temaet og ligger da på
  `https://kilappen.no/assets/bilder/epost/<navn>.png`. E-post viser ikke SVG.
- Kilder: `kilder/*.html` (Boble-figurene fra temaet + designsystem v1). Lag PNG på nytt: `node ghost/velkomstmail/kilder/lag-png.cjs`.
- Claude Design-lerretet for KI-posten har de tre bildene under «Velkomstmail».

## Slik legger du den inn i Ghost

1. Gå til **Settings → Membership → Welcome emails**, slå på velkomstmail for **gratis medlemmer** og trykk **Edit**.
2. **Emne:** lim inn emnelinjen under.
3. **Tekst:** lim inn teksten under, avsnitt for avsnitt. Lenkene settes med Ctrl/Cmd+K.
4. **Bilder:** der det står `[Bilde …]`, lag et bildekort (+ → Image) og last opp PNG-en.
   Feiler opplastingen (bildebehandlingen har gitt 502 før), bruk et **HTML-kort** med linjen som står under bildet.
5. **Knapp:** der det står `[Knapp …]`, lag et knappekort (+ → Button) med tekst og lenke.
6. Sjekk at **svar-til-adressen** er en du leser (avsnittet «Svar gjerne på denne e-posten» lover at du leser svar). Hvis ikke, stryk avsnittet.
7. Trykk **Test** for å sende til deg selv, se på mobil og PC, og trykk **Save**.

---

**Emne:** Velkommen til KI-posten! Her kan du begynne

**Forhåndstekst** (hvis feltet finnes): Hver mandag får du ukens KI-nytt, forklart enkelt. Til da: tre steder å starte.

---

[Bilde 1: 01-velkommen.png. Alt-tekst: «Boble vinker ved en åpen konvolutt med et brev der det står Velkommen!, foran fjell og fjord»]

```html
<img src="https://kilappen.no/assets/bilder/epost/01-velkommen.png" width="600" alt="Boble vinker ved en åpen konvolutt med et brev der det står Velkommen!, foran fjell og fjord" style="width:100%;max-width:600px;height:auto;display:block;border-radius:12px">
```

## Hei, og velkommen!

Så hyggelig at du vil ha KI-posten! Jeg heter Audun, og jeg lager KI-lappen: gratis, norske nettkurs for deg som vil lære å bruke KI trygt og smart, uten fagprat.

**Hver mandag morgen** får du KI-posten i innboksen. Der forklarer jeg det viktigste som har skjedd innen KI den siste uka, på vanlig norsk og alltid med lenker til kildene, så du kan sjekke selv.

Du trenger ikke vente til mandag for å komme i gang. Her er tre veier du kan gå.

[Bilde 2: 02-tre-veier.png. Alt-tekst: «Tre veiskilt langs en vei: 1 Grunnkurset, 2 Claude-kurset, 3 Workshops»]

```html
<img src="https://kilappen.no/assets/bilder/epost/02-tre-veier.png" width="600" alt="Tre veiskilt langs en vei: 1 Grunnkurset, 2 Claude-kurset, 3 Workshops" style="width:100%;max-width:600px;height:auto;display:block;border-radius:12px">
```

### 1. Grunnkurset: KI forklart fra start

Korte leksjoner på 3–5 minutter om hva KI er, hvordan du spør så du får gode svar, og hvordan du bruker KI trygt. Det passer uansett om du bruker ChatGPT, Claude eller noe annet. Første leksjon tar under fem minutter, og etterpå har du hatt din første samtale med en KI.

[Knapp: «Start grunnkurset» → https://kilappen.no/grunnkurs/01-hva-er-ki/]

### 2. Claude-kurset: bli god i ett verktøy

Bruker du Claude? Da lærer du her å få mer ut av det: prosjekter, filer og bilder, nettsøk og mye mer, ett lite steg om gangen.
[Se Claude-kurset](https://kilappen.no/claude/)

### 3. Workshops: lag noe nyttig

Små, praktiske kurs der du lager noe du faktisk får bruk for, som en ukemeny med handleliste, et husholdningsregnskap eller en plan for hytta. Nå som du er medlem, er alle stegene åpne for deg.
[Se alle workshopene](https://kilappen.no/workshops/)

[Bilde 3: 03-hver-mandag.png. Alt-tekst: «En kalender der det står Mandag og KI-posten, ved siden av en konvolutt, en kaffekopp og Boble som jubler»]

```html
<img src="https://kilappen.no/assets/bilder/epost/03-hver-mandag.png" width="600" alt="En kalender der det står Mandag og KI-posten, ved siden av en konvolutt, en kaffekopp og Boble som jubler" style="width:100%;max-width:600px;height:auto;display:block;border-radius:12px">
```

### Lurer du på noe?

Svar gjerne på denne e-posten og fortell hva du lurer på om KI. Jeg leser alt, og gode spørsmål kan bli egne saker i KI-posten.

**Et lite løfte:** Vi lagrer bare e-postadressen din (og navnet ditt, hvis du har gitt det). Vi sporer deg ikke, verken på siden eller i e-postene. Du kan melde deg av når du vil, med lenken nederst i hver KI-post. Les mer om [personvern](https://kilappen.no/om/#personvern).

Velkommen skal du være!

Audun

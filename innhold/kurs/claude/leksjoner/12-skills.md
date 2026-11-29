---
nummer: 12
nivå: 3
tittel: "Skills: lær Claude faste oppskrifter"
slug: skills
lesetid: 5 minutter
gjelder: [alle]
plattform: [nett, pc]
sist_sjekket: 2026-11-28
media:
  forsidebilde: /media/claude/12-skills/hero.svg
kilder:
  - https://support.claude.com/en/articles/12512176-what-are-skills
  - https://support.claude.com/en/articles/12512180-use-skills-in-claude
  - https://support.claude.com/en/articles/12512198-how-to-create-custom-skills
neste: 13-cowork
---

# Skills: lær Claude faste oppskrifter

![Boble med kokkelue foran en hylle med oppskriftskort merket Word, Excel, PowerPoint, PDF og «Middagsplan».](/media/claude/12-skills/hero.svg)

> **I denne leksjonen lærer du** hva skills er, hvordan du slår dem på, og hvordan du lager din egen.

## Ideen på ett minutt

En **skill** er en oppskrift Claude kan slå opp i når en oppgave passer. Den sier steg for steg hvordan noe skal gjøres, og kan ha med maler og eksempler.

Claude leser bare navnet og en kort beskrivelse av hver skill. Når du ber om noe som passer, henter Claude hele oppskriften. Du trenger ikke be om den.

- **Ferdige skills fra Anthropic** lager gode Word-, Excel-, PowerPoint- og PDF-filer. De brukes automatisk.
- **Dine egne skills** kan være hva som helst du gjør ofte på samme måte: ukas middagsplan med familiens regler, månedsbrevet til borettslaget, eller en fast mal for møtereferater.
- **På jobb** kan arbeidsgiveren gi alle de samme skillsene.

Skills finnes i alle abonnement, men krever at **Code execution and file creation** er slått på.

**Tommelfingerregel:** Forklarer du det samme for tredje gang, lag en skill.

## Slik gjør du det

Menyene kan stå på engelsk. Bruk nett eller PC-appen.

1. **Slå på filer og kode.** Gå til *Settings → Capabilities* og slå på **Code execution and file creation** (i nyere versjoner: **Create and edit files**).
2. **Se skillsene dine.** Gå til *Customize → Skills*. Der kan du slå hver skill av og på.
3. **Lag din egen.** En skill er en mappe med en fil som heter `SKILL.md`. Den starter med et navn og en kort beskrivelse av når den skal brukes, og så kommer oppskriften. Be gjerne Claude skrive den for deg (se under).
4. **Last den opp.** Pakk mappa som en ZIP-fil. I *Customize → Skills* trykker du **+**, velger **Create skill** og så **Upload a skill**. Slå den på med bryteren.

Installer bare skills fra folk og steder du stoler på. En skill kan inneholde kode, og en skill fra en ukjent kilde kan få Claude til å gjøre ting du ikke ville.

![Animasjon: Slik laster du opp en skill: gå til Customize og Skills, trykk +, velg Create skill og så Upload a skill. Velg ZIP-filen, og skillen dukker opp i lista, slått på. Grensesnittet er forenklet.](/media/claude/12-skills/last-opp-skill.gif)

## Kopier og prøv

Åpne Claude, lim inn teksten under, og trykk send. Bytt ut reglene med deres egne:

![Animasjon: Bestillingen sendes. Claude svarer at skillen er klar, og viser en ZIP-fil med navnet middagsplan.zip og en forhåndsvisning av SKILL.md med navn, beskrivelse og fire regler.](/media/claude/12-skills/kopier-og-prov.gif)

```text
Hjelp meg å lage en skill som heter «middagsplan». Den skal brukes når jeg ber om ukas middager. Regler: to voksne og to barn, fisk minst to ganger, taco på fredag, maks 30 minutter på hverdager, og en handleliste sortert etter butikkens avdelinger. Lag SKILL.md-fila og pakk den som en ZIP jeg kan laste opp.
```

**Hva skjer?** Claude skriver oppskriften og gir deg en ZIP-fil. Last den ned og last den opp under *Customize → Skills*.

**Prøv også:** Start en ny samtale og skriv bare «Lag middagsplan for neste uke». Se om Claude følger reglene uten at du gjentar dem.

## Vanlig feil

**Å installere skills fra ukjente kilder.**

![Til venstre en ZIP-fil fra en ukjent nettside med et skummelt utropstegn, merket med rødt kryss. Til høyre en skill brukeren har laget selv, åpnet og lest, med en lupe over teksten, merket med grønn hake.](/media/claude/12-skills/vanlig-feil.svg)

Det dukker opp lister med «100 smarte skills» på nettet. Men en skill kan inneholde skript og instrukser som får Claude til å hente eller sende data du ikke har tenkt over.

**Gjør heller dette:** Lag dine egne, eller bruk dem fra Anthropic, jobben din eller kjente selskaper i katalogen. Åpne og les `SKILL.md` før du laster opp en skill fra andre.

## Sjekkliste

- [ ] Jeg vet hva en skill er, og når Claude bruker den.
- [ ] Jeg har sett skillsene mine under Customize → Skills.
- [ ] Jeg har laget, eller prøvd å lage, min egen skill.
- [ ] Jeg installerer bare skills fra kilder jeg stoler på.

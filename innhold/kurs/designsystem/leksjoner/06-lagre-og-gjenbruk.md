---
nummer: 6
tittel: "Lagre designsystemet og bruk det igjen"
slug: lagre-og-gjenbruk
lesetid: 5 minutter
gjelder: [pro, max, ultra, team, enterprise]
plattform: [nett, pc]
sist_sjekket: 2026-11-29
media:
  forsidebilde: /media/designsystem/06-lagre-og-gjenbruk/hero.svg
kilder:
  - https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design
  - https://support.claude.com/en/articles/14604416-get-started-with-claude-design
  - https://support.claude.com/en/articles/12512198-how-to-create-custom-skills
---

# Lagre designsystemet og bruk det igjen

![Et designsystem-ark i midten med piler ut til en plakat, en nettside og et innlegg på mobil, som alle har de samme fargene og logoen. Boble holder en nøkkel.](/media/designsystem/06-lagre-og-gjenbruk/hero.svg)

> **I dette steget lærer du** hvor designsystemet ligger, hvordan du bruker det i nye samtaler, og hvordan du lager en fast oppskrift som sparer både tid og penger.

## Ideen på ett minutt

Når designsystemet er ferdig, blir det et **artifact** som Claude kan bruke i alle samtaler, også i Claude Code. Du finner det i innstillingene under **Design systems**. Der kan du se, åpne og endre det, og du kan ha flere, for eksempel ett for bedriften og ett for korpset.

Etterpå holder det å be om det du trenger: «Lag en plakat for julemarkedet i designsystemet vårt.» Da får du riktige farger, fonter og logo med en gang.

Vil du ha det enda enklere, kan du gjøre arbeidsmåten om til en **skill**. En skill er en fast oppskrift Claude følger. (Les mer i [Skills-leksjonen](claude/12-skills).)

**Tommelfingerregel:** Gjør det grundig én gang med den beste modellen. Lag så en skill av det, og la en billigere modell bruke skillen etterpå. Det gir nesten like gode resultater, og du bruker mindre av grensen din.

## Slik gjør du det

Menyene kan stå på engelsk.

![Animasjon: Slik finner du designsystemene: trykk navnet ditt nede til venstre, velg Settings, så Capabilities, og trykk Manage ved Design systems. Designsystemet ditt står i lista. Grensesnittet er forenklet.](/media/designsystem/06-lagre-og-gjenbruk/innstillinger.gif)

1. Trykk navnet ditt nede til venstre og velg **Settings**.
2. Gå til **Capabilities** og trykk **Manage** ved **Design systems**. Finner du det ikke der, se etter **Design systems** direkte i innstillingene.
3. Sjekk at designsystemet ditt står i lista. Åpne det for å se det, og be om endringer i samtalen ved siden av.
4. Start en ny samtale og prøv bestillingen under.

Bruker du Claude på jobb med Enterprise, kan administratoren bestemme hvem som får lage og endre designsystemer.

## Kopier og prøv

Prøv designsystemet i en ny samtale:

```text
Lag en plakat i A4 for [julemarked lørdag 12. desember kl. 10–15], i designsystemet vårt.
Bruk logoen og maskoten, og hold deg til fargene og fontene i designsystemet.
```

Når du er fornøyd, be Claude lage en skill:

```text
Lag en skill som heter «husstil». Den skal alltid bruke designsystemet vårt,
spørre hva jeg skal lage og hvem det er for, og vise to varianter før jeg velger.
```

![Animasjon: Brukeren ber om en plakat for julemarkedet i designsystemet. Claude lager plakaten med logoen, de riktige fargene og fontene. Så ber brukeren om en skill som heter husstil, og Claude bekrefter at den er laget.](/media/designsystem/06-lagre-og-gjenbruk/kopier-og-prov.gif)

**Hva skjer?** Plakaten får ditt utseende uten at du forklarer fargene på nytt. Neste gang kan du bare skrive «/husstil» eller be om noe i stilen deres.

## Vanlig feil

**Å glemme designsystemet når noe endres.**

Bytter du logo eller legger til en ny farge, men ikke oppdaterer designsystemet, fortsetter Claude med det gamle. Da får du blandede resultater.

**Gjør heller dette:** Åpne designsystemet og be om endringen der: «Oppdater designsystemet: vi har ny logo, og aksentfargen er nå #E36B4B.» Da følger alt du lager etterpå med.

## Sjekkliste

- [ ] Jeg har funnet designsystemet under Design systems i innstillingene.
- [ ] Jeg har laget noe nytt i en ny samtale, og det fikk riktig utseende.
- [ ] Jeg har laget en skill for arbeidsmåten min.
- [ ] Jeg vet hvordan jeg oppdaterer designsystemet når noe endres.

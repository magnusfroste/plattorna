# Koncept – Plattorna

**En sak:** Jordens endogena och exogena processer – hur krafter inne i jorden och på ytan
formar och förändrar landskapet. Geografi åk 4–6.

**Målgrupp:** åk 4–6 (10–12 år). Kan läsa korta meningar; frågan läses också upp.

**Kärnmekanik (touch först):** en scen ritas i kod (SVG) högst upp. Frågan står under bilden och
läses upp. Under frågan tre stora kort; eleven trycker på det som stämmer. Ett tryck, ingen
dragning, ingen text att läsa för att förstå vad man ska göra (frågan hörs också).

**Nivåer (en sak per nivå):**
- Nivå 1 – Jordens inre krafter (endogena): plattgränser – krock → bergskedja, isär → magma/vulkan,
  förbi → jordbävning, havsplatta under kontinent → djuphavsgrav, magma genom spricka → vulkan.
- Nivå 2 – Krafter som nöter ned (exogena): frostvittring, floderosion, vinderosion, glaciärerosion,
  växtrotens vittring.
- Nivå 3 – Vad krafterna lämnar efter sig: avlagring (delta, sanddyn, morän), rundslipade stenar och
  glaciärdalar.

**5-minuterssession:** 15 uppgifter i tre nivåer, 5 per nivå. "En runda till"-knapp och nivåknapp.

**Belöning barnet kan berätta om:** stjärnor per nivå och en slutruta ("Vilken geolog du är!").
Fel kostar inget – efter ett fel en uppmaning att titta igen, efter två pulserar rätt kort.

**Vad barnet lär:** att känna igen och namnge de krafter som bygger upp och nöter ned landskapet,
och att skilja på vad som händer inne i jorden och på ytan.

**Lgr22 (ordagrant ur get_curriculum):**
- GE.4-6.1.1 – "Introduktion till jordens endogena och exogena processer, samt hur dessa formar och
  förändrar landskapet."

**Varför det funkar på iPad:** en scen + tre stora kort (299×76 px), allt ryms utan sidscroll i
1024×768, 768×1024, 390×844 och 1440×900. Frågan läses upp, så appen fungerar med ljudet avstängt
och för den som har svårt att läsa. Kottens hörn är tomt i alla nio kombinationer (start/spel/slut ×
tre storlekar).

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: hela rundan spelad med äkta touch (Input.dispatchTouchEvent).
2. Allt ryms på skärmen: scrollHeight−innerHeight = 0 och scrollWidth−innerWidth = 0 i fyra storlekar.
3. Svensk text i barnets nivå, korta meningar; frågan skrivs OCH läses upp.
4. Återkoppling + nytt försök: rätt svar ger stjärna (första försöket) och förklaring; fel kostar
   ingen stjärna, efter två försök pulserar rätt kort.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
6. Korrekt fakta: verify.cjs prövar 15 uppgifter mot data, att rätt svar inte står i frågan, att
   varje replik har en mp3-fil och att ingen talsyntes finns i koden.

## Validering (annan agent)
Se avsnittet längst ned – hård kritik och go/no-go.

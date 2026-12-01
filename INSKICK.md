# Inskick – Plattorna (katalogen)

- **Titel:** Plattorna
- **URL:** https://plattorna.shipholm.dev
- **Skapare:** Magnus Froste
- **Status:** pending
- **Kategorier:** Samhälle (ämne) · 3–6 (årskurs) · Öva (typ) · Alla enheter (enhet)
- **Lgr22:** GE.4-6.1.1
- **Bild:** 1200×900, spelmoment (vulkan-scenen i nivå 1)

## Kort beskrivning (description)
Jordens krafter formar landskapet. Titta på bilden och tryck på det som stämmer – plattgränser,
vulkaner, jordbävningar, vittring, erosion och avlagring. Geografi åk 4–6.

## Lång beskrivning (long_description)
Plattorna tränar jordens endogena och exogena processer. En scen ritas upp och eleven trycker på
det av tre kort som stämmer. Frågan står skriven och läses också upp.

Tre nivåer, fem uppgifter i varje:
• Nivå 1 – Jordens inre krafter (endogena): vad som händer vid en plattgräns när plattorna krockar
  (bergskedja), glider isär (magma stiger upp, vulkan), glider förbi varandra (jordbävning) eller
  när en havsplatta böjs ned under en kontinent (djuphavsgrav).
• Nivå 2 – Krafter som nöter ned (exogena): frostvittring, floderosion, vinderosion, glaciärerosion
  och växtrotens vittring.
• Nivå 3 – Vad krafterna lämnar efter sig: avlagring (floddelta, sanddyn, morän), rundslipade stenar
  och glaciärdalar.

Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna. Efter ett
fel kommer en uppmaning att titta igen, efter två försök pulserar rätt kort. All text finns också
skriven, så appen fungerar med ljudet avstängt.

Appen lär: att känna igen och namnge de krafter som bygger upp och nöter ned landskapet, och att
skilja på vad som händer inne i jorden och på ytan.

## Koppling till Lgr22 (get_curriculum, ordagrant)
- **GE.4-6.1.1** – "Introduktion till jordens endogena och exogena processer, samt hur dessa formar
  och förändrar landskapet."

## Teknik
Statisk app (HTML/CSS/JS, ingen byggkedja). Alla scener ritas i kod (SVG) – inga bildfiler, ingen
tredjeparts-CDN. Allt ljud är inspelat (sv-SE-SofieNeural, rate −4 %), 38 mp3. Ingen talsyntes i
koden (`grep -c speechSynthesis` = 0). Ingen inloggning, inga annonser, inga länkar ut, inga
tredjepartsskript utom `https://www.skolappar.org/kotten.js`.

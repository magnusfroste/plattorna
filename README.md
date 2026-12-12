# Plattorna

Jordens krafter formar landskapet. Titta på bilden och tryck på det som stämmer – plattgränser, vulkaner, jordbävningar, vittring, erosion och avlagring. Geografi åk 4–6.

![Plattorna](public/kort.png)

**Spela:** https://plattorna.skolappar.org · **På Skolappar:** [skolappar.org/app/plattorna](https://www.skolappar.org/app/plattorna) · öppen källkod (MIT)

## Om appen

Plattorna tränar jordens endogena och exogena processer. En scen ritas upp och eleven trycker på det av tre kort som stämmer. Frågan står skriven och läses också upp.

Tre nivåer, fem uppgifter i varje:
• Nivå 1 – Jordens inre krafter (endogena): vad som händer vid en plattgräns när plattorna krockar (bergskedja), glider isär (magma stiger upp, vulkan), glider förbi varandra (jordbävning) eller när en havsplatta böjs ned under en kontinent (djuphavsgrav).
• Nivå 2 – Krafter som nöter ned (exogena): frostvittring, floderosion, vinderosion, glaciärerosion och växtrotens vittring.
• Nivå 3 – Vad krafterna lämnar efter sig: avlagring (floddelta, sanddyn, morän), rundslipade stenar och glaciärdalar.

Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna. Efter ett fel kommer en uppmaning att titta igen, efter två försök pulserar rätt kort. All text finns också skriven, så appen fungerar med ljudet avstängt.

Appen lär: att känna igen och namnge de krafter som bygger upp och nöter ned landskapet, och att skilja på vad som händer inne i jorden och på ytan.

## Läroplanen

Plattorna följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 4–6 – Geografiska förhållanden, mönster och processer:** Introduktion till jordens endogena och exogena processer, samt hur dessa formar och förändrar landskapet. (GE.4-6.1.1)

## Om Skolappar

Plattorna är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Plattorna körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

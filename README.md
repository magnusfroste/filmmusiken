# Filmmusiken – musikens betydelse i film och spel

Varför känns en scen läskig innan något har hänt? Lyssna, titta och välj bland tre kort: ledmotiv, underläggsmusik, tystnad, stinger, dur och moll, adaptiv musik i lager, loopar, speljud och rättigheter. Femton uppgifter i tre nivåer, musik åk 7–9.

![Filmmusiken – musikens betydelse i film och spel](public/kort.png)

**Spela:** https://filmmusiken.skolappar.org · **På Skolappar:** [skolappar.org/app/filmmusiken](https://www.skolappar.org/app/filmmusiken) · öppen källkod (MIT)

## Om appen

Musik åk 7–9: musikens funktion i film och spel. Varje uppgift visar en ritad scen – en filmduk, en radio i bild, en mörk källare, en spelkontroll – och eleven väljer bland tre kort vad musikgreppet heter eller vad det gör med känslan. Nivå 1 Filmens ljudspår: ledmotiv, underläggsmusik som bara publiken hör, musik i bilden, tystnad som grepp, stinger. Nivå 2 Hur musiken styr känslan: dur och moll, tempo, låga stråkar, kontrast mellan bild och musik, musik som byter betydelse. Nivå 3 Spel, reklam och rättigheter: adaptiv musik i lager, loopar, ljud som information i spel, jingel och att fråga om rättigheter innan man lånar en låt. Fel svar kostar ingen stjärna: eleven får en ledtråd och provar igen, och varje rätt svar följs av en skriven och uppläst förklaring som sätter ord på varför musikvalet fungerar. Stjärna bara när eleven svarat rätt direkt, 15 av 15 möjliga. Ingen klocka, inget som tar slut, ingen inloggning, inga länkar ut. Fakta från Skolverkets kursplan i musik (Lgr22) och vedertagen filmmusik- och spelmusikterminologi.

## Läroplanen

Filmmusiken följer Lgr22 och tränar det här centrala innehållet:

- **Musik, åk 7–9 – Musikens sammanhang och funktioner:** Hur musik används som meningsskapande uttrycksform i olika medier, till exempel i film och spel. (MU.7-9.3.2)
- **Musik, åk 7–9 – Musikens sammanhang och funktioner:** Rättigheter och skyldigheter vid bruk av musik i olika sammanhang. (MU.7-9.3.3)

## Om Skolappar

Filmmusiken är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Filmmusiken körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

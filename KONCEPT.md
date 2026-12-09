# Filmmusiken – koncept

**Mål (en sak):** eleven ska förstå att musik i film och spel är ett språk som berättar något –
vem som är på väg, vad scenen ska kännas som, vad som just hände i spelet.

**Målgrupp:** musik åk 7–9 (13–15 år). Fungerar även som repetition i åk 6.

**Kärnmekanik (touch först):** en scen ritas i SVG (filmduk, radio, mörk källare, spelkontroll …)
och eleven väljer bland tre kort vad musikgreppet heter eller vad det gör. Ett tryck per uppgift,
inga drag, inga tidsgränser. Rätt svar ger en förklaring som sätter ord på varför.

**5-minuterssession:** tre nivåer × fem uppgifter = 15 uppgifter, ca 4–5 minuter.

**Belöning barnet kan berätta om:** stjärnorna (max 15) och att eleven kan sätta namn på det den
hört – ledmotiv, stinger, adaptiv musik – och kan förklara varför tystnaden före en chock känns.

**Vad eleven lär:** ledmotiv, underläggsmusik (underscore), musik i bilden (source music), tystnad
som grepp, stinger, dur/moll och tempo som känslosignaler, kontrast mellan bild och musik,
adaptiv musik i lager, loopar, ljud som information i spel, jingel och upphovsrätt.

**Lgr22 (ordagrant ur kursplanen, musik åk 7–9):**
- MU.7-9.3.2 ”Hur musik används som meningsskapande uttrycksform i olika medier, till exempel i film och spel.”
- MU.7-9.3.3 ”Rättigheter och skyldigheter vid bruk av musik i olika sammanhang.”

**Varför det funkar på iPad:** allt ryms på en skärm (HUD + fråga + bild + tre kort), korten är
minst 72 px höga och 88 px breda, ingen scroll, ingen hover, inget som kräver två fingrar.
Rösten (omni) läser frågan och förklaringen; ljudknappen stänger av allt ljud.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: en touch på ett kort räcker; rätt/fel-markering och förklaring syns.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` vid
   1024×768, 768×1024, 390×844 och 1440×900.
3. Svensk text i elevens nivå, å/ä/ö, ”du” – inga engelska etiketter i spelet.
4. Återkoppling + nytt försök: ett fel svar ger en ledtråd och ett nytt försök, men stjärnan kommer
   bara när första svaret är rätt; rätt svar ger en förklaring som står kvar (och läses klart) tills
   eleven trycker på Nästa.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga cookies eller analyser utöver kodsnutten.
6. Korrekt fakta: varje förklaring bygger på vedertagen filmmusik-/spelmusikterminologi; källan
   anges på startskärmen (Skolverkets kursplan + NE:s filmmusikartikel).
7. Röst: 38 mp3 (omni), `grep -c speechSynthesis` = 0, alla repliker har fil.
8. Kottens hörn: inget legible i 80×80 px uppe till vänster (HUD har 92 px vänstermarginal).

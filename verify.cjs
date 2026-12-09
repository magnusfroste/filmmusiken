/* verify.cjs – Filmmusiken. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.FM;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 60, "uppgift " + (i + 1) + " har förklaring på minst 60 tecken");
  ok(!!u.ritning, "uppgift " + (i + 1) + " har ritning");
  ok(u.fraga.includes("?"), "uppgift " + (i + 1) + " är en fråga");
  ok(u.alt[u.r].length <= 42, "uppgift " + (i + 1) + ": rätt svar ryms på ett kort");
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// ritningar som app.js kan rita
const app = fs.readFileSync("./public/app.js", "utf8");
const ritningar = new Set(D.UPPGIFTER.map(u => u.ritning));
ritningar.forEach(r => {
  ok(app.includes("function " + r + "Svg"), "app.js saknar " + r + "Svg");
});

// fakta – rätt svar ska vara det som står i facit, inte bara index 0
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
ok(q("hjälten kommer in").alt[q("hjälten kommer in").r] === "Ett ledmotiv", "ledmotiv = melodi för en person");
ok(q("men de hör den inte själva").alt[q("men de hör den inte själva").r] === "Underläggsmusik", "underläggsmusik = bara publiken hör");
ok(q("sätter på radion").alt[q("sätter på radion").r] === "Musik i bilden", "radio = musik i bilden");
ok(q("strax innan något otäckt").alt[q("strax innan något otäckt").r].includes("spänningen"), "tystnad = starkare spänning");
ok(q("monstret dyker upp").alt[q("monstret dyker upp").r] === "En stinger", "stinger = kort högt ackord");
ok(q("glad och ljus").alt[q("glad och ljus").r].includes("Dur"), "glad scen = dur");
ok(q("förlorat en vän").alt[q("förlorat en vän").r].includes("moll"), "sorglig scen = moll");
ok(q("biljakt").alt[q("biljakt").r].includes("Snabbt tempo"), "jakt = snabbt tempo");
ok(q("mörk källare").alt[q("mörk källare").r].includes("Låga, långa stråkar"), "obehag = låga stråkar");
ok(q("Glad musik spelas").alt[q("Glad musik spelas").r].includes("Kontrasten"), "kontrast = starkare obehag");
ok(q("fienden närmar sig").alt[q("fienden närmar sig").r] === "Adaptiv musik i lager", "spel = adaptiv musik i lager");
ok(q("korta musikslinga").alt[q("korta musikslinga").r] === "En loop", "loop = upprepad slinga");
ok(q("hittar en skatt").alt[q("hittar en skatt").r] === "Att ge spelaren information", "spel-ljud = information");
ok(q("känner igen ett märke").alt[q("känner igen ett märke").r] === "En jingel", "reklam = jingel");
ok(q("känd låt i din egen film").alt[q("känd låt i din egen film").r].includes("rättigheterna"), "låt i film = fråga om rättigheter");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA + " " + D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
ok(html.includes('lang="sv"'), "lang=sv");
const lankar = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map(m => m[1]);
ok(lankar.filter(h => !h.startsWith("#") && !h.startsWith("./") && !h.startsWith("https://www.skolappar.org/")).length === 0, "inga länkar ut utom katalogen: " + lankar.join(","));
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);

/* Filmmusiken – spel. Musikens betydelse i film och spel, musik åk 7–9. */
(function () {
  "use strict";
  var D = window.FM;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  var sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var K = "#22303a", A = "#2f5d7c", L = "#d7e3ea", S1 = "#e8b53a", RED = "#b5493f", PAPER = "#fdf8ec";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 19) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function note(x, y, s, fill) {
    s = s || 1; fill = fill || S1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="10" ry="7" transform="rotate(-20)" fill="' + fill + '"/>' +
      '<rect x="7" y="-34" width="4" height="34" fill="' + fill + '"/>' +
      '<path d="M11 -34 q14 4 14 16" stroke="' + fill + '" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  }

  /* ---------- ritningar ---------- */
  function dukSvg() {
    var s = "";
    s += '<rect x="40" y="42" width="320" height="180" rx="8" fill="' + K + '"/>';
    s += '<rect x="58" y="58" width="284" height="148" rx="4" fill="#f4ead2"/>';
    s += '<path d="M178 104 L246 132 L178 160 Z" fill="' + A + '"/>';
    s += note(286, 176, 0.7, S1);
    s += '<path d="M40 42 q-18 90 0 180 h20 q-14 -90 0 -180 Z" fill="' + RED + '"/>';
    s += '<path d="M360 42 q18 90 0 180 h-20 q14 -90 0 -180 Z" fill="' + RED + '"/>';
    s += '<rect x="60" y="234" width="280" height="12" rx="6" fill="' + A + '"/>';
    s += txt(200, 278, "filmduken", 20);
    return svg(s);
  }

  function ledmotivSvg() {
    var s = "";
    s += '<circle cx="150" cy="96" r="30" fill="' + PAPER + '" stroke="' + K + '" stroke-width="4"/>';
    s += '<path d="M118 196 q0 -58 32 -58 q32 0 32 58 Z" fill="' + A + '"/>';
    s += '<circle cx="140" cy="94" r="3.5" fill="' + K + '"/><circle cx="160" cy="94" r="3.5" fill="' + K + '"/>';
    s += '<path d="M142 108 q8 7 16 0" stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += note(236, 108, 1.5, S1);
    s += note(292, 92, 1.1, S1);
    s += '<path d="M222 152 q28 18 58 6" stroke="' + A + '" stroke-width="4" fill="none" stroke-dasharray="7 7"/>';
    s += txt(200, 250, "hjälten kommer in", 19);
    return svg(s);
  }

  function radioSvg() {
    var s = "";
    s += '<rect x="86" y="110" width="190" height="120" rx="12" fill="' + A + '"/>';
    s += '<circle cx="140" cy="170" r="34" fill="' + PAPER + '"/>';
    s += '<circle cx="140" cy="170" r="12" fill="' + K + '"/>';
    s += '<rect x="192" y="140" width="66" height="16" rx="5" fill="' + L + '"/>';
    s += '<rect x="192" y="168" width="40" height="10" rx="5" fill="' + S1 + '"/>';
    s += '<circle cx="250" cy="196" r="9" fill="' + PAPER + '"/>';
    s += '<path d="M100 110 l18 -26" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M292 150 q26 10 26 30" stroke="' + S1 + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += '<path d="M306 132 q42 18 42 48" stroke="' + S1 + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += txt(200, 272, "en radio i filmen", 19);
    return svg(s);
  }

  function tystnadSvg() {
    var s = "";
    s += '<path d="M112 128 h40 l52 -40 v124 l-52 -40 h-40 Z" fill="' + A + '"/>';
    s += '<line x1="86" y1="86" x2="310" y2="216" stroke="' + RED + '" stroke-width="12" stroke-linecap="round"/>';
    s += '<circle cx="200" cy="148" r="104" fill="none" stroke="' + L + '" stroke-width="6" stroke-dasharray="10 12"/>';
    s += txt(200, 268, "strax innan …", 20);
    return svg(s);
  }

  function stingerSvg() {
    var s = "";
    s += '<path d="M200 46 L222 104 L286 82 L246 130 L302 160 L236 158 L240 224 L200 176 L160 224 L164 158 L98 160 L154 130 L114 82 L178 104 Z" fill="' + S1 + '" stroke="#b98a1c" stroke-width="4"/>';
    s += txt(200, 148, "!", 56, K, 700);
    s += txt(200, 268, "monstret dyker upp", 19);
    return svg(s);
  }

  function durSvg() {
    var s = "";
    s += '<circle cx="200" cy="104" r="44" fill="' + S1 + '"/>';
    for (var a = 0; a < 8; a++) {
      var ang = a * Math.PI / 4;
      s += '<line x1="' + (200 + Math.cos(ang) * 56) + '" y1="' + (104 + Math.sin(ang) * 56) + '" x2="' +
        (200 + Math.cos(ang) * 74) + '" y2="' + (104 + Math.sin(ang) * 74) + '" stroke="' + S1 + '" stroke-width="6" stroke-linecap="round"/>';
    }
    s += '<path d="M40 232 q60 -46 120 0 q60 -46 120 0 q30 -22 80 0 v60 h-320 Z" fill="' + L + '"/>';
    s += note(120, 210, 0.8, A) + note(196, 196, 0.8, A) + note(272, 210, 0.8, A);
    s += txt(200, 286, "en glad scen", 19);
    return svg(s);
  }

  function mollSvg() {
    var s = "";
    s += '<path d="M96 120 a40 40 0 0 1 40 -40 a48 48 0 0 1 92 -8 a36 36 0 0 1 36 48 Z" fill="' + L + '" stroke="' + A + '" stroke-width="4"/>';
    for (var i = 0; i < 6; i++) {
      s += '<line x1="' + (112 + i * 34) + '" y1="140" x2="' + (100 + i * 34) + '" y2="192" stroke="' + A + '" stroke-width="4" stroke-linecap="round"/>';
    }
    s += note(200, 250, 1.2, A);
    s += '<path d="M170 262 q30 12 60 0" stroke="' + A + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += txt(200, 292, "en sorglig scen", 18);
    return svg(s);
  }

  function jaktSvg() {
    var s = "";
    s += '<rect x="120" y="150" width="170" height="56" rx="16" fill="' + RED + '"/>';
    s += '<path d="M150 150 l26 -34 h58 l22 34 Z" fill="' + RED + '"/>';
    s += '<rect x="182" y="122" width="46" height="24" rx="4" fill="' + L + '"/>';
    s += '<circle cx="156" cy="208" r="18" fill="' + K + '"/><circle cx="256" cy="208" r="18" fill="' + K + '"/>';
    for (var i = 0; i < 3; i++) {
      s += '<line x1="' + (60 - i * 4) + '" y1="' + (160 + i * 22) + '" x2="' + (104 - i * 12) + '" y2="' + (160 + i * 22) + '" stroke="' + A + '" stroke-width="6" stroke-linecap="round"/>';
    }
    s += note(320, 120, 0.9, S1);
    s += txt(200, 272, "en biljakt", 20);
    return svg(s);
  }

  function strangarSvg() {
    /* en mörk källare: trappa ner, en ensam lampa och en dörr på glänt */
    var s = "";
    s += '<rect x="70" y="40" width="260" height="196" rx="6" fill="#2b3740"/>';
    s += '<path d="M70 236 h260" stroke="#1b252c" stroke-width="6"/>';
    for (var i = 0; i < 5; i++) s += '<rect x="' + (78 + i * 22) + '" y="' + (120 + i * 23) + '" width="' + (110 - i * 22) + '" height="23" fill="#4a5864"/>';
    s += '<line x1="250" y1="40" x2="250" y2="92" stroke="#11181d" stroke-width="3"/>';
    s += '<path d="M236 92 h28 l-6 14 h-16 z" fill="#11181d"/>';
    s += '<path d="M244 106 l-46 128 h104 l-46 -128 z" fill="' + S1 + '" opacity=".22"/>';
    s += '<circle cx="250" cy="110" r="6" fill="' + S1 + '"/>';
    s += '<rect x="286" y="120" width="34" height="116" fill="#1b252c"/>';
    s += '<path d="M286 120 l20 8 v100 l-20 8 z" fill="#3a4852"/>';
    s += txt(200, 284, "en mörk källare", 19);
    return svg(s);
  }

  function kontrastSvg() {
    var s = "";
    s += '<circle cx="200" cy="140" r="86" fill="' + PAPER + '" stroke="' + K + '" stroke-width="4"/>';
    s += '<path d="M200 54 a86 86 0 0 1 0 172 Z" fill="' + A + '"/>';
    s += '<circle cx="168" cy="120" r="7" fill="' + K + '"/><circle cx="232" cy="120" r="7" fill="' + PAPER + '"/>';
    s += '<path d="M156 176 q44 30 88 0" stroke="' + K + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += note(72, 84, 1.1, S1) + note(330, 84, 1.1, S1);
    s += txt(200, 268, "en obehaglig scen", 19);
    return svg(s);
  }

  function lagerSvg() {
    var s = "";
    var h = [26, 44, 62, 80], f = [L, "#9fc0d2", A, S1];
    for (var i = 0; i < 4; i++) {
      s += '<rect x="' + (88 + i * 56) + '" y="' + (216 - h[i]) + '" width="44" height="' + h[i] + '" rx="6" fill="' + f[i] + '"/>';
    }
    s += '<line x1="76" y1="218" x2="330" y2="218" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M96 70 q44 -24 88 0 q44 24 88 0" stroke="' + A + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += txt(200, 264, "fienden närmar sig", 19);
    return svg(s);
  }

  function loopSvg() {
    var s = "";
    s += '<path d="M200 62 a78 78 0 1 1 -70 44" fill="none" stroke="' + A + '" stroke-width="14" stroke-linecap="round"/>';
    s += '<path d="M96 82 l34 30 l-44 12 Z" fill="' + A + '"/>';
    s += note(200, 178, 1.2, S1);
    s += txt(200, 268, "musiken i spelet", 20);
    return svg(s);
  }

  function plingSvg() {
    var s = "";
    s += '<rect x="96" y="130" width="208" height="86" rx="42" fill="' + A + '"/>';
    s += '<circle cx="140" cy="172" r="18" fill="' + PAPER + '"/>';
    s += '<circle cx="246" cy="188" r="13" fill="' + PAPER + '"/><circle cx="286" cy="188" r="13" fill="' + PAPER + '"/>';
    s += '<circle cx="248" cy="160" r="7" fill="' + S1 + '"/>';
    s += '<path d="M200 130 v-34" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="200" cy="66" r="26" fill="' + S1 + '"/>';
    s += txt(200, 74, "★", 28, K, 700);
    s += '<path d="M320 96 q22 10 22 30" stroke="' + S1 + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += txt(200, 264, "en skatt hittas", 19);
    return svg(s);
  }

  function jingelSvg() {
    var s = "";
    s += '<rect x="120" y="110" width="76" height="126" rx="12" fill="' + RED + '"/>';
    s += '<rect x="140" y="72" width="36" height="42" rx="6" fill="' + K + '"/>';
    s += '<rect x="132" y="150" width="52" height="46" rx="6" fill="' + PAPER + '"/>';
    s += note(236, 120, 1.1, S1) + note(292, 96, 0.9, S1) + note(322, 140, 0.8, S1);
    s += txt(200, 272, "reklam", 19);
    return svg(s);
  }

  function rattigheterSvg() {
    var s = "";
    s += '<rect x="112" y="46" width="176" height="204" rx="10" fill="' + PAPER + '" stroke="' + K + '" stroke-width="4"/>';
    s += '<line x1="140" y1="96" x2="260" y2="96" stroke="' + L + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<line x1="140" y1="124" x2="260" y2="124" stroke="' + L + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<line x1="140" y1="152" x2="214" y2="152" stroke="' + L + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<circle cx="216" cy="200" r="30" fill="' + A + '"/>';
    s += txt(216, 212, "©", 36, PAPER, 700);
    s += txt(200, 284, "en känd låt", 19);
    return svg(s);
  }

  function rita(u) {
    var r = u.ritning, h;
    if (r === "ledmotiv") h = ledmotivSvg();
    else if (r === "radio") h = radioSvg();
    else if (r === "tystnad") h = tystnadSvg();
    else if (r === "stinger") h = stingerSvg();
    else if (r === "dur") h = durSvg();
    else if (r === "moll") h = mollSvg();
    else if (r === "jakt") h = jaktSvg();
    else if (r === "strangar") h = strangarSvg();
    else if (r === "kontrast") h = kontrastSvg();
    else if (r === "lager") h = lagerSvg();
    else if (r === "loop") h = loopSvg();
    else if (r === "pling") h = plingSvg();
    else if (r === "jingel") h = jingelSvg();
    else if (r === "rattigheter") h = rattigheterSvg();
    else h = dukSvg();
    scen.innerHTML = h;
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nasta").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    $("spela").scrollTop = 0;
    sparr();
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = D.RATT + " " + u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) { forklaring.textContent = D.FEL1; prata(D.FEL1); }
      else { markera(u.r, "puls"); forklaring.textContent = D.FEL2; prata(D.FEL2); skicka("hint"); }
      forklaring.hidden = false;
      sparr();
    }
  }

  /* Förklaringen står kvar tills barnet trycker på Nästa – rösten får läsa klart. */
  function visaNasta() {
    var b = $("nasta");
    b.hidden = false;
    b.textContent = (S.idx === items().length - 1) ? "Klar" : "Nästa";
    sparr();
    /* på en liten skärm: rulla spelvyn (inte sidan) så att Nästa syns */
    var sp = $("spela"), rb = b.getBoundingClientRect(), rs = sp.getBoundingClientRect();
    if (rb.bottom > rs.bottom) sp.scrollTop += rb.bottom - rs.bottom + 10;
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    $("nasta").hidden = true;
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    /* efter sista nivån direkt till slutskärmen */
    if (S.niva >= 3) { slut(); return; }
    var antal = items().length, nivans = S.stjarnor - S.nivaStart;
    $("niva-titel").textContent = "Nivån är klar!";
    $("niva-stjarnor").textContent = antal + " uppgifter gjorda · " + nivans + " av " + antal + " stjärnor";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = "Nästa nivå";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      S.niva++; S.idx = 0; S.nivaStart = S.stjarnor;
      $("spela").hidden = false; visa();
      skicka("level", S.niva);
      prata(D.NIVAER[S.niva - 1].intro);
    };
  }

  function slut() {
    $("spela").hidden = true;
    $("slutskarm").hidden = false;
    sparr();
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("nasta").addEventListener("click", nasta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu };
})();

/* 10) Parameterform → Koordinatenform mit dem Kreuzprodukt-Schema (nur dieser Weg) */
/* --- gemeinsam: Koordinatenform, Normalenvektor (wird in jede Seite kopiert) --- */
const XN = ["x₁", "x₂", "x₃"], KC = ["k1", "k3", "ka"];
const nn = arw("n");
const kfL = n => expr(n.map((c, i) => [c, XN[i]]));
const kf = (n, d, name = "E") => `${name}: ${kfL(n)} = ${num(d)}`;
/* Koordinatenform mit farbigen Zahlen; one = auch die 1 zeigen */
const kfCol = (n, d, one) => { let h = "", first = true;
  n.forEach((c, i) => { if (c === 0) return; const a = Math.abs(c);
    h += (first ? (c < 0 ? "−" : "") : (c < 0 ? " − " : " + ")) + (a === 1 && !one ? "" : `<span class="${KC[i]}">${a}</span>`) + XN[i]; first = false; });
  return `<span>E: ${h} = ${d == null ? "d" : num(d)}</span>`; };
const nCol = n => vec(n.map((x, i) => `<span class="${KC[i]}">${num(x)}</span>`));
/* n · P als Einsetz-Zeile, nur Glieder mit Zahl ≠ 0 */
const dotLn = (n, P) => { const ix = [0, 1, 2].filter(i => n[i] !== 0); return ix.map((i, k) => (k ? " + " : "") + (k ? par(n[i]) : num(n[i])) + "·" + par(P[i])).join(""); };
const dotSum = (n, P) => { const ix = [0, 1, 2].filter(i => n[i] !== 0); return ix.map((i, k) => { const x = n[i] * P[i]; return k ? (x < 0 ? " − " + (-x) : " + " + x) : num(x); }).join(""); };
const nz3 = n => [0, 1, 2].filter(i => n[i] !== 0);
/* rechter Winkel als echtes Quadrat im Raum: Ecke c, Richtungen a und b (werden auf Länge k gebracht) */
const rq = (f, c, a, b, o = {}) => { const k = o.k || .5, ua = mul(k / len3(a), a), ub = mul(k / len3(b), b);
  return f.path([add(c, ua), add(add(c, ua), ub), add(c, ub)], { col: o.col || COL.ink, w: 1.6, d: o.d }); };
const np = arw("p"), nu = arw("u"), nv = arw("v");
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const pf = (p, u, v) => `E: ${xv} = ${p.every(x => x === 0) ? "" : vec(p) + " + "}${vr} · ${vec(u)} + ${vs} · ${vec(v)}`;
const p0 = [2, 1, 5], u0 = [1, -1, 0], v0 = [1, -3, 4], N0 = cross(u0, v0), n0 = [2, 2, 1], d0 = 11;
const SUB = ["₁", "₂", "₃"], PAIR = [[1, 2], [2, 0], [0, 1]];
/* Schema: u und v nebeneinander, die ersten beiden Zeilen unten noch einmal. pair = welches n gerade dran ist */
function schema(u, v, o = {}) {
  const rows = [0, 1, 2, 0, 1], X1 = 34, X2 = 104, H = 34, Y = k => 26 + k * H, w = 220, h = Y(4) + 16;
  const val = (a, i, n) => o.letters ? `${n}${SUB[i]}` : num(a[i]);
  const k0 = o.pair == null ? -1 : o.pair + 1, dd = o.d ?? 0;
  const colOf = (k, side) => k0 < 0 ? "var(--ink)" : (k === k0 && side === 0) || (k === k0 + 1 && side === 1) ? "var(--c3)" : (k === k0 + 1 && side === 0) || (k === k0 && side === 1) ? "var(--c1)" : "var(--ink)";
  let s = `<svg class="fig small" viewBox="0 0 ${w} ${h}" style="max-width:240px" role="img" aria-label="Schema Kreuzprodukt">`;
  s += `<text x="${X1}" y="12" text-anchor="middle" font-size="15" font-weight="800" fill="var(--c2)">${o.letters ? "u" : "u"}</text><text x="${X2}" y="12" text-anchor="middle" font-size="15" font-weight="800" fill="var(--cb)">v</text>`;
  rows.forEach((i, k) => {
    const rep = k >= 3, top = k === 0, cls = rep && o.rep != null ? ` class="ani" style="--d:${o.rep}s"` : "";
    const fill = side => top ? "var(--muted)" : colOf(k, side);
    s += `<g${cls}><text x="${X1}" y="${Y(k) + 12}" text-anchor="middle" font-size="19" font-weight="700" fill="${fill(0)}">${val(u, i, "u")}</text><text x="${X2}" y="${Y(k) + 12}" text-anchor="middle" font-size="19" font-weight="700" fill="${fill(1)}">${val(v, i, "v")}</text></g>`;
    if (k === 2) s += `<line${o.rep != null ? ` class="ani" style="--d:${o.rep}s"` : ""} x1="10" y1="${Y(3) - 6}" x2="${X2 + 26}" y2="${Y(3) - 6}" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/>`;
  });
  if (o.strike) s += `<line class="ani" style="--d:${o.strike}s" x1="12" y1="${Y(0) + 6}" x2="${X2 + 24}" y2="${Y(0) + 6}" stroke="var(--muted)" stroke-width="2"/>`;
  if (k0 > 0) {
    const ya = Y(k0) + 6, yb = Y(k0 + 1) + 6;
    s += `<line class="drw" style="--d:${dd}s" pathLength="1" x1="${X1 + 16}" y1="${ya}" x2="${X2 - 16}" y2="${yb}" stroke="var(--c3)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<line class="drw" style="--d:${dd + 1.2}s" pathLength="1" x1="${X1 + 16}" y1="${yb}" x2="${X2 - 16}" y2="${ya}" stroke="var(--c1)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<text class="ani" style="--d:${dd + 2}s" x="${X2 + 34}" y="${(ya + yb) / 2 + 6}" font-size="18" font-weight="800" fill="var(--ca)">→ n${SUB[o.pair]}</text>`;
  }
  if (o.labels) [0, 1, 2].forEach(j => { const yy = (Y(j + 1) + Y(j + 2)) / 2 + 12; s += `<text${AC(o.labels)}${A(o.labels + j * .5)} x="${X2 + 34}" y="${yy}" font-size="17" font-weight="800" fill="var(--ca)">→ n${SUB[j]}</text>`; });
  return s + `</svg>`;
}
/* Rechnung für n_j: grün mal grün, minus rot mal rot */
const nLine = (u, v, j, letters) => { const [a, b] = PAIR[j];
  return letters ? `n${SUB[j]} = <span class="k3">u${SUB[a]}·v${SUB[b]}</span> − <span class="k1">u${SUB[b]}·v${SUB[a]}</span>`
    : `n${SUB[j]} = <span class="k3">${par(u[a])}·${par(v[b])}</span> − <span class="k1">${par(u[b])}·${par(v[a])}</span>`; };
const nCalc = (u, v, j) => { const [a, b] = PAIR[j], x = u[a] * v[b], y = u[b] * v[a]; return `= ${num(x)} − ${par(y)} = ${num(x - y)}`; };
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 25, ax: [[-1, 3], [-4, 4], [-1, 9]] });
  f.poly([[-.3, -.2], [1.3, -.2], [1.3, 1.05], [-.3, 1.05]].map(([a, b]) => add(p0, add(mul(a, u0), mul(b, v0)))), { d: o.E });
  f.point(p0, "P", { col: COL.ink, d: o.E, dx: -2, dy: 24 });
  f.arrow(p0, add(p0, u0), { col: COL.bl, d: o.uv, lab: "u", side: 1 }).arrow(p0, add(p0, v0), { col: COL.b, d: o.uv == null ? null : o.uv + .5, lab: "v", side: 1 });
  if ("n" in o) { f.arrow(p0, add(p0, n0), { col: COL.a, d: o.n, lab: "n", side: -1 });
    const dq = o.n == null ? null : o.n + 1; rq(f, p0, u0, n0, { col: COL.a, d: dq, k: .45 }); rq(f, p0, v0, n0, { col: COL.a, d: dq, k: .45 }); }
  return f.svg();
};
const step = (k, t, d, cls = "") => `<div class="m ${cls}${AC(d)}"${A(d)}><span class="exn">${k}</span>${t}</div>`;
const nStep = (j, title) => ({ eyebrow: "Schritt 2 · Kreuzprodukt", title, dur: 12000, html: () =>
  `<div class="figrow">${schema(u0, v0, { pair: j, d: .3 })}<div>${M(nLine(u0, v0, j), 1.6)}${M(nCalc(u0, v0, j), 2.8, "res")}</div></div>` +
  say(j === 0 ? "Grün mal grün, minus rot mal rot. Vorzeichen in Klammern!" : j === 1 ? "Eine Zeile tiefer: wieder über Kreuz mal, dann minus." : "Noch eine Zeile tiefer. Minus minus gibt plus: −3 − (−1) = −3 + 1.", 3.8) });
const APP = {
  key: "param-koord",
  steps: [
    { eyebrow: "Einstieg", title: "Von der Parameterform zur Koordinatenform", dur: 13000, html: () =>
      M(pf(p0, u0, v0), 0, "box") + fig({ E: .6, uv: 1.2, n: 2.8 }) +
      say(`Für die Koordinatenform brauchen wir einen Normalenvektor ${nn}. Er muss senkrecht auf <b>beiden</b> Spannvektoren ${nu} und ${nv} stehen.`, 4) },
    { eyebrow: "Das Werkzeug", title: "Das Schema fürs Kreuzprodukt", dur: 13000, html: () =>
      say(`So bekommst du ${nn} = ${nu} × ${nv}: Schreibe ${nu} und ${nv} nebeneinander. Darunter schreibst du die ersten beiden Zeilen noch einmal.`, 0) +
      `<div class="figrow">${schema(u0, v0, { letters: true, rep: 1.4, strike: 2.6, labels: 3.4 })}<div>${say("Die oberste Zeile brauchst du nicht, du kannst sie durchstreichen.", 2.6)}${say("Je zwei Zeilen ergeben eine Zahl von n.", 3.4)}</div></div>` },
    { eyebrow: "Das Werkzeug", title: "Über Kreuz mal, dann minus", dur: 13000, html: () =>
      `<div class="figrow">${schema(u0, v0, { letters: true, pair: 0, d: .3 })}<div>${M(nLine(u0, v0, 0, true), 2.4, "box")}</div></div>` +
      say("Erst die grüne Linie (nach unten): mal. Dann die rote Linie (nach oben): mal. Grün minus Rot.", 3.4) +
      rule("Merke", M(nLine(u0, v0, 0, true)) + M(nLine(u0, v0, 1, true)) + M(nLine(u0, v0, 2, true)), 5) },
    { eyebrow: "Schritt 1", title: "Punkt und Spannvektoren ablesen", dur: 11000, html: () =>
      M(pf(p0, u0, v0), null, "box") +
      M(grp(pt("P", p0), `${nu} = ${vec(u0, "k2")}`, `${nv} = ${vec(v0, "kb")}`), .8, "res") +
      say("Vorne steht der Punkt. Hinter r steht u, hinter s steht v.", 2) },
    { eyebrow: "Schritt 2 · Kreuzprodukt", title: "Schema aufschreiben", dur: 10000, html: () =>
      `<div class="figrow">${schema(u0, v0, { rep: 1, strike: 2 })}<div>${say(`Erst ${nu} und ${nv} nebeneinander, dann die ersten beiden Zeilen noch einmal darunter.`, .2)}</div></div>` },
    nStep(0, "n₁ berechnen"), nStep(1, "n₂ berechnen"), nStep(2, "n₃ berechnen"),
    { eyebrow: "Schritt 3", title: "Kürzen", dur: 12000, html: () =>
      M(`${nn} = ${vec(N0)}`, null, "box") +
      say("Alle drei Zahlen sind durch 2 teilbar und alle negativ. Teile durch −2. Dann wird alles kleiner und positiv.", .4) +
      M(`${vec(N0)} : (−2) = ${vec(n0)} &nbsp; ⇒ &nbsp; ${nn} = ${vec(n0)}`, 1.8, "res") +
      say("Das darfst du: Ein Vielfaches eines Normalenvektors ist auch ein Normalenvektor.", 3.2) },
    { eyebrow: "Probe", title: "Steht n wirklich senkrecht?", dur: 12000, html: () =>
      M(`${nn} · ${nu} = 2·1 + 2·(−1) + 1·0 = 2 − 2 + 0 = 0 ✓`, .3, "box") +
      M(`${nn} · ${nv} = 2·1 + 2·(−3) + 1·4 = 2 − 6 + 4 = 0 ✓`, 1.6, "box") +
      say(`Beide Ergebnisse sind 0. Also steht ${nn} senkrecht auf ${nu} und auf ${nv}.`, 2.8) + fig({ n: 3.6 }) },
    { eyebrow: "Schritt 4 und 5", title: "d berechnen, Gleichung aufschreiben", dur: 13000, html: () =>
      M(grp(`${nn} = ${vec(n0)}`, pt("P", p0)), null, "box") +
      say("Wie in Stunde 2: Zahlen von n vor die x, d = Normalenvektor mal Punkt.", .3) +
      step(4, `d = ${dotLn(n0, p0)} = ${dotSum(n0, p0)} = ${d0}`, 1.4) +
      step(5, kf(n0, d0), 2.8, "res") },
    { eyebrow: "Zusammenfassung", title: "Parameterform → Koordinatenform", dur: 13000, html: () =>
      rule("So gehst du vor", `<ol><li><b>Ablesen:</b> Punkt P und die Spannvektoren ${nu}, ${nv}.</li><li><b>Kreuzprodukt:</b> Schema aufschreiben, über Kreuz mal, dann minus.</li><li><b>Kürzen:</b> Haben alle Zahlen einen gemeinsamen Teiler? Dann teilen.</li><li><b>d berechnen:</b> d = Normalenvektor mal Punkt.</li><li><b>Gleichung</b> aufschreiben. Probe: ${nn} · ${nu} = 0 und ${nn} · ${nv} = 0.</li></ol>`, 0) }
  ],
  exercises: (() => {
    const mk = kind => () => {
      const p = kind === 2 ? [0, 0, 0] : [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
      const u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], N = cross(u, v);
      const g = gcd(gcd(N[0], N[1]), N[2]);
      ensure(g > 0 && u.filter(x => x).length >= 2 && v.filter(x => x).length >= 2 && N.every(x => Math.abs(x) <= 15));
      const allNeg = N.every(x => x <= 0);
      if (kind === 1) ensure(g > 1); else ensure(g === 1 && !allNeg);
      const k = allNeg ? -g : g, n = N.map(x => x / k), d = dot3(n, p);
      const steps = [{ t: "Schritt 1: Ablesen und Schema", say: `Schreibe ${nu} und ${nv} nebeneinander, die ersten beiden Zeilen noch einmal darunter.`, m: `<div class="figrow">${schema(u, v, { strike: .1 })}<div>${M(grp(pt("P", p), `${nu} = ${vec(u)}`, `${nv} = ${vec(v)}`))}</div></div>` }];
      [0, 1, 2].forEach(j => { const [a, b] = PAIR[j];
        steps.push({ t: `Schritt 2: n${SUB[j]} berechnen`, say: "Über Kreuz mal, dann minus: grün mal grün, minus rot mal rot.",
          m: `<div class="figrow">${schema(u, v, { pair: j })}<div>${M(`${nLine(u, v, j)} = ${B(N[j])}`)}</div></div>`,
          tips: ["Negative Zahlen in Klammern. Minus minus gibt plus.", `${par(u[a])}·${par(v[b])} = ${num(u[a] * v[b])} &nbsp; und &nbsp; ${par(u[b])}·${par(v[a])} = ${num(u[b] * v[a])}`] }); });
      if (k !== 1) steps.push({ t: "Schritt 3: Kürzen", say: `${nn} = ${vec(N)}. Alle Zahlen sind durch ${Math.abs(k)} teilbar${allNeg ? " und alle negativ. Teile durch " + num(k) : ". Teile durch " + k}.`,
        m: M(`${vec(N)} : ${par(k)} = ${vecB(n)}`), tips: [`Rechne jede Zahl : ${par(k)}.`] });
      steps.push({ t: "Schritt 4: d berechnen", say: "d = Normalenvektor mal Punkt.", m: M(`d = ${dotLn(n, p)} = ${B(d)}`), tips: ["Negative Zahlen in Klammern.", dotSum(n, p)] });
      steps.push({ t: "Schritt 5: Gleichung aufschreiben", say: "Zahlen von n vor die x, rechts d.", m: M(kf(n, d), null, "res") });
      return { title: "Parameterform → Koordinatenform", q: `Bestimme eine Gleichung der Ebene E in Koordinatenform.<div class="m">${pf(p, u, v)}</div>`, steps, done: M(kf(n, d)) };
    };
    return [mk(0), mk(1), mk(2)];
  })()
};

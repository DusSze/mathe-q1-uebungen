/* 10) Parameterform → Koordinatenform, nur mit dem Kreuzprodukt (GK) */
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
/* Einsetzen farbig: x₁ rot, x₂ grün, x₃ orange – dieselbe Farbe im Punkt bzw. Stützvektor */
const XS = i => `<span class="${KC[i]}">${XN[i]}</span>`;
const kfLX = n => expr(n.map((c, i) => [c, XS(i)]));
const kfX = (n, d, name = "E") => `<span>${name}: ${kfLX(n)} = ${d == null ? "d" : num(d)}</span>`;
const vecX = P => vec(P.map((x, i) => `<span class="${KC[i]}">${num(x)}</span>`));
const ptX = (name, P) => `<span class="pt">${name}(${P.map((x, i) => `<span class="${KC[i]}">${num(x)}</span>`).join(" | ")})</span>`;
const xAssign = P => `<span>${P.map((x, i) => `<span class="${KC[i]}">${XN[i]} = ${num(x)}</span>`).join(" &nbsp;&nbsp; ")}</span>`;
const dotLnX = (n, P) => { const ix = [0, 1, 2].filter(i => n[i] !== 0); return ix.map((i, k) => (k ? " + " : "") + (k ? par(n[i]) : num(n[i])) + "·" + `<span class="${KC[i]}">${par(P[i])}</span>`).join(""); };
/* rechter Winkel als echtes Quadrat im Raum: Ecke c, Richtungen a und b (werden auf Länge k gebracht) */
const rq = (f, c, a, b, o = {}) => { const k = o.k || .5, ua = mul(k / len3(a), a), ub = mul(k / len3(b), b);
  return f.path([add(c, ua), add(add(c, ua), ub), add(c, ub)], { col: o.col || COL.ink, w: 1.6, d: o.d }); };
const np = arw("p"), nu = arw("u"), nv = arw("v"), nAB = arw("AB"), nAC = arw("AC");
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const pf = (p, u, v) => `E: ${xv} = ${p.every(x => x === 0) ? "" : vec(p) + " + "}${vr} · ${vec(u)} + ${vs} · ${vec(v)}`;
/* Beispiel aus der Doppelstunde, Teil 1 */
const p0 = [1, 1, 1], u0 = [1, 0, 1], v0 = [0, 1, 2], n0 = cross(u0, v0), d0 = dot3(n0, p0);
/* Teil 2: drei Punkte */
const A0 = [1, 0, 0], B0 = [0, 2, 0], C0 = [0, 0, 3], uA = sub(B0, A0), vA = sub(C0, A0), nA = cross(uA, vA), dA = dot3(nA, A0);
const SUB = ["₁", "₂", "₃"], PAIR = [[1, 2], [2, 0], [0, 1]];
/* Eselsbrücke: u × v nebeneinander, darunter beide noch einmal (6 Zeilen), erste und letzte Zeile streichen.
   o: letters, pair (0,1,2 = n1,n2,n3), d (Verzögerung Kreuz), rep (Verzögerung 2. Block), strike (Verzögerung Streichen), labels */
function schema(u, v, o = {}) {
  const rows = [0, 1, 2, 0, 1, 2], X1 = 48, X2 = 146, H = 31, Y = k => 34 + k * H, w = 262, h = Y(5) + 22;
  const val = (a, i, n) => o.letters ? `${n}${SUB[i]}` : num(a[i]);
  const k0 = o.pair == null ? -1 : o.pair + 1, dd = o.d ?? 0;
  const colOf = (k, side) => k0 < 0 ? "var(--ink)" : (k === k0 && side === 0) || (k === k0 + 1 && side === 1) ? "var(--c3)" : (k === k0 + 1 && side === 0) || (k === k0 && side === 1) ? "var(--c1)" : "var(--ink)";
  const an = dl => typeof dl === "number" ? ` class="ani" style="--d:${dl}s"` : "";
  /* Klammern eines Vektors um Zeilen a..a+2 */
  const brk = (x, a, col, dl) => { const t = Y(a) - 8, b = Y(a + 2) + 18, m = (t + b) / 2;
    return `<g${an(dl)} fill="none" stroke="${col}" stroke-width="2.2"><path d="M${x - 22},${t} Q${x - 36},${m} ${x - 22},${b}"/><path d="M${x + 22},${t} Q${x + 36},${m} ${x + 22},${b}"/></g>`; };
  let s = `<svg class="fig small" viewBox="0 0 ${w} ${h}" style="max-width:250px" role="img" aria-label="Eselsbrücke Kreuzprodukt">`;
  s += `<text x="${X1}" y="14" text-anchor="middle" font-size="16" font-weight="800" fill="var(--c2)">u</text><text x="${X2}" y="14" text-anchor="middle" font-size="16" font-weight="800" fill="var(--cb)">v</text>`;
  s += brk(X1, 0, "var(--c2)") + brk(X2, 0, "var(--cb)") + `<text x="${(X1 + X2) / 2}" y="${Y(1) + 14}" text-anchor="middle" font-size="26" font-weight="800" fill="var(--ink)">×</text>`;
  if (!o.half) s += brk(X1, 3, "var(--c2)", o.rep) + brk(X2, 3, "var(--cb)", o.rep);
  rows.forEach((i, k) => {
    if (o.half && k >= 3) return;
    const out = k === 0 || k === 5, fill = side => out && o.strike ? "var(--muted)" : colOf(k, side);
    s += `<g${k >= 3 ? an(o.rep) : ""}><text x="${X1}" y="${Y(k) + 12}" text-anchor="middle" font-size="19" font-weight="700" fill="${fill(0)}">${val(u, i, "u")}</text><text x="${X2}" y="${Y(k) + 12}" text-anchor="middle" font-size="19" font-weight="700" fill="${fill(1)}">${val(v, i, "v")}</text></g>`;
  });
  if (o.strike) [0, 5].forEach(k => { s += `<line${an(o.strike)} x1="8" y1="${Y(k) + 5}" x2="${X2 + 34}" y2="${Y(k) + 5}" stroke="var(--c1)" stroke-width="2.6" stroke-linecap="round"/>`; });
  if (k0 > 0) {
    const ya = Y(k0) + 6, yb = Y(k0 + 1) + 6;
    s += `<line class="drw" style="--d:${dd}s" pathLength="1" x1="${X1 + 14}" y1="${ya}" x2="${X2 - 14}" y2="${yb}" stroke="var(--c3)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<line class="drw" style="--d:${dd + 1.2}s" pathLength="1" x1="${X1 + 14}" y1="${yb}" x2="${X2 - 14}" y2="${ya}" stroke="var(--c1)" stroke-width="3" stroke-linecap="round"/>`;
    s += `<text class="ani" style="--d:${dd + 2}s" x="${X2 + 42}" y="${(ya + yb) / 2 + 6}" font-size="18" font-weight="800" fill="var(--ca)">→ n${SUB[o.pair]}</text>`;
  }
  if (o.labels != null) [0, 1, 2].forEach(j => { const yy = (Y(j + 1) + Y(j + 2)) / 2 + 12; s += `<text${an(o.labels + j * .5)} x="${X2 + 42}" y="${yy}" font-size="17" font-weight="800" fill="var(--ca)">→ n${SUB[j]}</text>`; });
  return s + `</svg>`;
}
/* Rechnung für n_j: grün mal grün, minus rot mal rot */
const nLine = (u, v, j, letters) => { const [a, b] = PAIR[j];
  return letters ? `n${SUB[j]} = <span class="k3">u${SUB[a]}·v${SUB[b]}</span> − <span class="k1">u${SUB[b]}·v${SUB[a]}</span>`
    : `n${SUB[j]} = <span class="k3">${par(u[a])}·${par(v[b])}</span> − <span class="k1">${par(u[b])}·${par(v[a])}</span>`; };
const nCalc = (u, v, j) => { const [a, b] = PAIR[j], x = u[a] * v[b], y = u[b] * v[a]; return `= ${num(x)} − ${par(y)} = ${num(x - y)}`; };
const fig1 = (o = {}) => {
  const f = new Fig({ dim: 3, s: 30, ax: [[-1, 3], [-2, 4], [-1, 4]] });
  f.poly([[-.6, -.4], [1.5, -.4], [1.5, 1.2], [-.6, 1.2]].map(([a, b]) => add(p0, add(mul(a, u0), mul(b, v0)))), { d: o.E });
  f.point(p0, "P", { col: COL.ink, d: o.E, dx: 8, dy: 20 });
  f.arrow(p0, add(p0, u0), { col: COL.bl, d: o.uv, lab: "u", side: -1, ld: 14 }).arrow(p0, add(p0, v0), { col: COL.b, d: o.uv == null ? null : o.uv + .5, lab: "v", side: 1 });
  if ("n" in o) { f.arrow(p0, add(p0, n0), { col: COL.a, d: o.n, lab: "n", side: -1 });
    const dq = o.n == null ? null : o.n + 1; rq(f, p0, u0, n0, { col: COL.a, d: dq, k: .4 }); rq(f, p0, v0, n0, { col: COL.a, d: dq, k: .4 }); }
  return f.svg();
};
const fig2 = (o = {}) => {
  const f = new Fig({ dim: 3, s: 34, ax: [[-1, 3], [-1, 3], [-1, 4]] });
  f.poly([A0, B0, C0], { d: o.E });
  f.point(A0, "A", { col: COL.ink, d: o.P, dx: -14, dy: 16 }).point(B0, "B", { col: COL.ink, d: o.P, dy: 18 }).point(C0, "C", { col: COL.ink, d: o.P, dx: 10 });
  if ("uv" in o) f.arrow(A0, B0, { col: COL.bl, d: o.uv, lab: "u", side: 1 }).arrow(A0, C0, { col: COL.b, d: o.uv == null ? null : o.uv + .6, lab: "v", side: -1 });
  return f.svg();
};
const step = (k, t, d, cls = "") => `<div class="m ${cls}${AC(d)}"${A(d)}><span class="exn">${k}</span>${t}</div>`;
const nStep = (u, v, j, eb) => ({ eyebrow: eb, title: `n${SUB[j]} berechnen`, dur: 12000, html: () =>
  `<div class="figrow">${schema(u, v, { pair: j, d: .3, strike: true })}<div>${M(nLine(u, v, j), 1.6)}${M(nCalc(u, v, j), 2.8, "res")}${j > 0 ? M(`${nn} = ${vec([0, 1, 2].map(i => i < j ? cross(u, v)[i] : "?"))}`, null) : ""}</div></div>` +
  say(j === 0 ? "Grün mal grün, minus rot mal rot. Negative Zahlen in Klammern!" : j === 1 ? "Eine Zeile tiefer: wieder über Kreuz mal, dann minus." : "Noch eine Zeile tiefer, dann ist n fertig.", 3.8) });
const nFull = (u, v) => [0, 1, 2].map(j => M(`${nLine(u, v, j)} ${nCalc(u, v, j)}`)).join("");
const APP = {
  key: "param-koord-kp",
  steps: [
    { eyebrow: "Einstieg", title: "Von der Parameterform zur Koordinatenform", dur: 13000, html: () =>
      M(pf(p0, u0, v0), 0, "box") + fig1({ E: .6, uv: 1.2, n: 2.8 }) +
      say(`Für die Koordinatenform brauchen wir einen Normalenvektor ${nn}. Er muss senkrecht auf <b>beiden</b> Spannvektoren ${nu} und ${nv} stehen. Den bekommen wir mit dem Kreuzprodukt ${nn} = ${nu} × ${nv}.`, 4) },
    { eyebrow: "Schritt 1", title: "Ablesen", dur: 10000, html: () =>
      M(pf(p0, u0, v0), null, "box") +
      M(grp(`${np} = ${vec(p0)}`, `${nu} = ${vec(u0, "k2")}`, `${nv} = ${vec(v0, "kb")}`), .8, "res") +
      say("Vorne steht der Stützvektor. Hinter r steht u, hinter s steht v.", 2) },
    { eyebrow: "Eselsbrücke", title: "u und v nebeneinander, mit Kreuz", dur: 9000, html: () =>
      `<div class="figrow">${schema(u0, v0, { letters: true, half: true })}<div>${say(`Schreibe ${nu} und ${nv} nebeneinander und mach ein Kreuz × dazwischen.`, .3)}</div></div>` },
    { eyebrow: "Eselsbrücke", title: "Darunter noch einmal", dur: 9000, html: () =>
      `<div class="figrow">${schema(u0, v0, { letters: true, rep: .6 })}<div>${say(`Schreibe ${nu} und ${nv} darunter noch einmal hin.`, 1.4)}</div></div>` },
    { eyebrow: "Eselsbrücke", title: "Oberste und unterste Zeile streichen", dur: 11000, html: () =>
      `<div class="figrow">${schema(u0, v0, { letters: true, strike: .6, labels: 2 })}<div>${say("Streiche die oberste und die unterste Zeile. Es bleiben vier Zeilen.", .3)}${say("Je zwei Zeilen untereinander ergeben eine Zahl von n.", 2)}</div></div>` },
    { eyebrow: "Eselsbrücke", title: "Über Kreuz mal, dann minus", dur: 14000, html: () =>
      `<div class="figrow">${schema(u0, v0, { letters: true, pair: 0, d: .3, strike: true })}<div>${M(nLine(u0, v0, 0, true), 2.4, "box")}</div></div>` +
      say("Erst die grüne Linie (links oben · rechts unten), dann die rote Linie (links unten · rechts oben). Grün minus Rot.", 3.4) +
      rule("Merke", M(nLine(u0, v0, 0, true)) + M(nLine(u0, v0, 1, true)) + M(nLine(u0, v0, 2, true)), 5) },
    { eyebrow: "Schritt 2", title: "Jetzt mit Zahlen", dur: 10000, html: () =>
      `<div class="figrow">${schema(u0, v0, { rep: .8, strike: 1.8 })}<div>${say(`Genauso mit den Zahlen: ${nu} und ${nv} nebeneinander, darunter noch einmal, oberste und unterste Zeile streichen.`, .2)}</div></div>` },
    nStep(u0, v0, 0, "Schritt 2"), nStep(u0, v0, 1, "Schritt 2"), nStep(u0, v0, 2, "Schritt 2"),
    { eyebrow: "Schritt 3", title: "Probe: Steht n senkrecht?", dur: 12000, html: () =>
      M(`${nn} = ${vec(n0)}`, null, "res") +
      M(`${nn} · ${nu} = ${dotLn(n0, u0)} = ${dotSum(n0, u0)} = 0 ✓`, .6, "box") +
      M(`${nn} · ${nv} = ${dotLn(n0, v0)} = ${dotSum(n0, v0)} = 0 ✓`, 1.8, "box") +
      say(`Beide Ergebnisse sind 0. Also steht ${nn} senkrecht auf ${nu} und auf ${nv}.`, 3) + fig1({ n: 3.8 }) },
    { eyebrow: "Schritt 4", title: "Normalenvektor in die Koordinatenform", dur: 11000, html: () =>
      M(`${nn} = ${nCol(n0)}`, null, "res") +
      say("Die Zahlen von n kommen vor x₁, x₂ und x₃. Rechts steht d, das kennen wir noch nicht.", .4) +
      M(kfCol(n0, null, true), 1.6, "box") + say("Kürzer geschrieben:", 2.6) + M(kfCol(n0, null), 3.2, "box") },
    { eyebrow: "Schritt 5", title: "Stützvektor einsetzen", dur: 13000, html: () =>
      M(`E: ${kfLX(n0)} = d`, null, "box") +
      say("Zurück zur Parameterform: Der Stützvektor ist ein Punkt der Ebene. Ihn setzen wir für x₁, x₂, x₃ ein.", .3) +
      M(`E: ${xv} = <span class="hl">${vec(p0)}</span> + ${vr} · ${vec(u0)} + ${vs} · ${vec(v0)} &nbsp; ⇒ &nbsp; ${np} = ${vecX(p0)}`, 1.4, "box") +
      M(xAssign(p0), 2) + M(`d = ${dotLnX(n0, p0)} = ${dotSum(n0, p0)} = ${num(d0)}`, 3, "res") },
    { eyebrow: "Schritt 6", title: "Ebenengleichung aufstellen", dur: 10000, html: () =>
      say("Setze d in den Ansatz ein. Fertig!", 0) + M(kf(n0, d0), .8, "res") +
      say("Kontrolle: Der Stützvektor erfüllt die Gleichung, denn genau so haben wir d berechnet.", 2) },
    { eyebrow: "Zusammenfassung", title: "Parameterform → Koordinatenform", dur: 13000, html: () =>
      rule("So gehst du vor", `<ol><li>${np}, ${nu}, ${nv} ablesen.</li><li>${nn} = ${nu} × ${nv} mit der Eselsbrücke: nebeneinander, darunter noch einmal, oberste und unterste Zeile streichen, über Kreuz mal, dann minus.</li><li>Probe: ${nn} · ${nu} = 0 und ${nn} · ${nv} = 0.</li><li>d = ${nn} · ${np}.</li><li>n₁x₁ + n₂x₂ + n₃x₃ = d aufschreiben.</li></ol>`, 0) +
      say("Du darfst die Gleichung mit (−1) malnehmen oder durch eine Zahl teilen. Die Ebene bleibt dieselbe.", 1.4) }
  ],
  exercises: (() => {
    /* Kreuzprodukt kleinschrittig: erst Lücken (Faktoren), dann ausrechnen */
    const crossSteps = (u, v, N) => [0, 1, 2].flatMap(j => { const [a, b] = PAIR[j], x = u[a] * v[b], y = u[b] * v[a];
      return [
        { t: `n${SUB[j]}: Lücken ausfüllen`, say: "Grüne Linie: links oben · rechts unten. Rote Linie: links unten · rechts oben. Trage die vier Zahlen in die Klammern ein, auch das Minus.",
          m: `<div class="figrow">${schema(u, v, { pair: j, strike: true })}<div>${M(`n${SUB[j]} = <span class="k3">(${B(u[a])})·(${B(v[b])})</span> − <span class="k1">(${B(u[b])})·(${B(v[a])})</span>`)}</div></div>`,
          tips: ["Schau auf die beiden Zeilen neben dem Pfeil. Zuerst die grüne Linie, dann die rote. Negative Zahlen kommen in Klammern, z. B. (−2)·(−1).", `Grün: ${par(u[a])}·${par(v[b])}. &nbsp; Rot: ${par(u[b])}·${par(v[a])}.`] },
        { t: `n${SUB[j]}: ausrechnen`, say: "Rechne die beiden Produkte aus. Dann grün minus rot.",
          m: M(`n${SUB[j]} = <span class="k3">${par(u[a])}·${par(v[b])}</span> − <span class="k1">${par(u[b])}·${par(v[a])}</span> = ${B(x)} − ${B(y, { shown: par(y) })} = ${B(N[j])}`),
          tips: ["Minus mal Minus gibt Plus. Minus minus gibt plus: 2 − (−3) = 5.", `${par(u[a])}·${par(v[b])} = ${num(x)}, &nbsp; ${par(u[b])}·${par(v[a])} = ${num(y)}, &nbsp; ${num(x)} − ${par(y)} = ${num(N[j])}`] }]; });
    const tail = (p, N, d, pn, pv) => [
      { t: "Normalenvektor aufschreiben", say: "Schreibe n₁, n₂, n₃ untereinander.", m: M(`${nn} = ${vecB(N)}`), tips: [`n₁ = ${num(N[0])}, n₂ = ${num(N[1])}, n₃ = ${num(N[2])}`] },
      { t: "Koordinatenform: Ansatz", say: "Die Zahlen von n kommen vor x₁, x₂, x₃. Rechts steht noch d.", m: M(`E: ${B(N[0])}x₁ + ${B(N[1])}x₂ + ${B(N[2])}x₃ = d`), tips: ["Oberste Zahl von n vor x₁, mittlere vor x₂, unterste vor x₃."] },
      { t: `${pn} einsetzen`, say: `Hier ist noch einmal der ${pn}. Setze ihn für x₁, x₂, x₃ ein, dann bekommst du d.`,
        m: M(`E: ${kfLX(N)} = d`, null, "box") + M(`${pv} = ${vecX(p)}`, null, "res") + M(xAssign(p)) + M(`d = ${dotLnX(N, p) || "0"} = ${B(d)}`), tips: ["Negative Zahlen in Klammern.", dotSum(N, p) || "Alles 0, also d = 0."] },
      { t: "Ebenengleichung aufstellen", say: "Schreibe die ganze Gleichung auf.", m: M(`E: ${B(N[0])}x₁ + ${B(N[1])}x₂ + ${B(N[2])}x₃ = ${B(d)}`),
        tips: [`Vorne die Zahlen von ${nn} = ${vec(N)}, rechts d = ${num(d)}.`] }];
    const okUV = (u, v, N) => u.filter(x => x).length >= 2 && v.filter(x => x).length >= 2 && N.some(x => x) && N.every(x => Math.abs(x) <= 15);
    const sche = (u, v) => ({ t: "Eselsbrücke aufschreiben", say: `${nu} und ${nv} nebeneinander mit ×, darunter beide noch einmal. Oberste und unterste Zeile streichen.`, m: `<div class="figrow">${schema(u, v, { strike: true })}<div></div></div>` });
    const genParam = origin => () => {
      const p = origin ? [0, 0, 0] : [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
      const u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], N = cross(u, v), d = dot3(N, p);
      ensure(okUV(u, v, N) && Math.abs(d) <= 40);
      return { title: "Parameterform → Koordinatenform", q: `Bestimme eine Gleichung der Ebene E in Koordinatenform.<div class="m">${pf(p, u, v)}</div>`,
        steps: [{ t: "Stützvektor und Spannvektoren ablesen", say: "Vorne steht der Stützvektor, hinter r und s stehen die Spannvektoren.", m: M(grp(`${np} = ${vecB(p)}`, `${nu} = ${vecB(u)}`, `${nv} = ${vecB(v)}`)), tips: ["p steht ohne r und s. u steht hinter r, v hinter s."] },
          sche(u, v), ...crossSteps(u, v, N), ...tail(p, N, d, "Stützvektor", np)], done: M(kf(N, d)) };
    };
    const gen3P = () => {
      const A = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
      const Bp = add(A, u), Cp = add(A, v), N = cross(u, v), d = dot3(N, A);
      ensure(okUV(u, v, N) && Math.abs(d) <= 40 && [...Bp, ...Cp].every(x => Math.abs(x) <= 6));
      return { title: "Ebene aus drei Punkten", q: `Die Punkte ${pt("A", A)}, ${pt("B", Bp)} und ${pt("C", Cp)} legen eine Ebene E fest. Bestimme eine Koordinatengleichung von E.`,
        steps: [
          { t: "Spannvektoren u = B − A und v = C − A", say: "Ziehe von B und von C jeweils A ab. Der Stützvektor ist A.", m: M(grp(`${nu} = ${vec(Bp)} − ${vec(A)} = ${vecB(u)}`)) + M(grp(`${nv} = ${vec(Cp)} − ${vec(A)} = ${vecB(v)}`)),
            tips: ["Zeile für Zeile rechnen: oben minus oben, Mitte minus Mitte, unten minus unten.", "Minus minus gibt plus: z. B. 2 − (−3) = 5."] },
          { t: "Parameterform", say: "Damit hast du die Parameterform.", m: M(pf(A, u, v), null, "box") },
          sche(u, v), ...crossSteps(u, v, N), ...tail(A, N, d, "Stützvektor (Punkt A)", `${np} = A`),
          { t: "Probe mit B und C", say: "Setze B und C ein. Es muss auch d herauskommen.", m: M(`B: ${dotLnX(N, Bp) || "0"} = ${dot3(N, Bp)} ✓`) + M(`C: ${dotLnX(N, Cp) || "0"} = ${dot3(N, Cp)} ✓`) }],
        done: M(kf(N, d)) };
    };
    return [genParam(false), genParam(true), genParam(false)];
  })()
};

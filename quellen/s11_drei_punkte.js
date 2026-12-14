/* 11) Ebene aus drei Punkten: Parameterform, dann Koordinatenform mit dem Kreuzprodukt (GK) */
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
  key: "drei-punkte-kp",
  steps: [
    { eyebrow: "Einstieg", title: "Drei Punkte, eine Ebene", dur: 12000, html: () =>
      M(grp(pt("A", A0), pt("B", B0), pt("C", C0)), 0, "box") + fig2({ E: .6, P: .2, uv: 2.2 }) +
      say(`Drei Punkte legen eine Ebene fest. Wir machen daraus eine Parameterform: Stützpunkt A, Spannvektoren ${nAB} und ${nAC}.`, 3.4) },
    { eyebrow: "Schritt 1 und 2", title: "Parameterform aufstellen", dur: 14000, html: () =>
      M(grp(pt("A", A0), pt("B", B0), pt("C", C0)), null, "box") +
      step(1, `Stützvektor: &nbsp; ${np} = A = ${vec(A0)}`, .6) +
      step(2, `${nu} = ${nAB} = B − A = ${vec(B0)} − ${vec(A0)} = ${vec(uA)}`, 1.8) +
      M(`${nv} = ${nAC} = C − A = ${vec(C0)} − ${vec(A0)} = ${vec(vA)}`, 3) +
      M(pf(A0, uA, vA), 4.4, "res") },
    { eyebrow: "Schritt 3 · Kreuzprodukt", title: "Eselsbrücke aufschreiben", dur: 12000, html: () =>
      M(pf(A0, uA, vA), null, "box") +
      `<div class="figrow">${schema(uA, vA, { rep: .8, strike: 1.8 })}<div>${say(`${nu} und ${nv} nebeneinander mit ×, darunter beide noch einmal. Dann die oberste und die unterste Zeile streichen.`, .2)}</div></div>` },
    nStep(uA, vA, 0, "Schritt 3 · Kreuzprodukt"), nStep(uA, vA, 1, "Schritt 3 · Kreuzprodukt"), nStep(uA, vA, 2, "Schritt 3 · Kreuzprodukt"),
    { eyebrow: "Schritt 4 bis 6", title: "d, Gleichung und Probe", dur: 15000, html: () =>
      M(grp(`${nn} = ${vec(nA)}`, `${np} = A = ${vec(A0)}`), null, "box") +
      step(4, `d = ${dotLn(nA, A0)} = ${dotSum(nA, A0)} = ${dA}`, .6) +
      step(5, kf(nA, dA), 1.8, "res") +
      step(6, `Probe B: &nbsp; ${dotLn(nA, B0)} = ${dot3(nA, B0)} ✓`, 3) + M(`Probe C: &nbsp; ${dotLn(nA, C0)} = ${dot3(nA, C0)} ✓`, 3.6) +
      say("B und C geben auch d. Die Gleichung stimmt.", 4.4) },
    { eyebrow: "Zusammenfassung", title: "Ebene aus drei Punkten", dur: 13000, html: () =>
      rule("So gehst du vor", `<ol><li>Stützvektor: ${np} = A.</li><li>Spannvektoren: ${nu} = B − A, &nbsp; ${nv} = C − A. Jetzt hast du die Parameterform.</li><li>${nn} = ${nu} × ${nv} mit der Eselsbrücke: nebeneinander, darunter noch einmal, oberste und unterste Zeile streichen, über Kreuz mal, dann minus.</li><li>d = ${nn} · ${np}.</li><li>n₁x₁ + n₂x₂ + n₃x₃ = d aufschreiben.</li><li>Probe: B und C einsetzen, es muss auch d herauskommen.</li></ol>`, 0) +
      say("Du darfst die Gleichung mit (−1) malnehmen oder durch eine Zahl teilen. Die Ebene bleibt dieselbe.", 1.4) }
  ],
  exercises: (() => {
    const crossSteps = (u, v, N) => [0, 1, 2].map(j => { const [a, b] = PAIR[j];
      return { t: `n${SUB[j]} berechnen`, say: "Über Kreuz mal, dann minus: grün mal grün, minus rot mal rot.",
        m: `<div class="figrow">${schema(u, v, { pair: j, strike: true })}<div>${M(`${nLine(u, v, j)} = ${B(N[j])}`)}</div></div>`,
        tips: ["Negative Zahlen in Klammern. Minus minus gibt plus.", `${par(u[a])}·${par(v[b])} = ${num(u[a] * v[b])} &nbsp; und &nbsp; ${par(u[b])}·${par(v[a])} = ${num(u[b] * v[a])}`] }; });
    const tail = (p, N, d, pn) => [
      { t: "d berechnen", say: `d = Normalenvektor mal ${pn}.`, m: M(`d = ${dotLn(N, p)} = ${B(d)}`), tips: ["Negative Zahlen in Klammern.", dotSum(N, p) || "0"] },
      { t: "Gleichung aufschreiben", say: "Zahlen von n vor die x, rechts d.", m: M(kf(N, d), null, "res") }];
    const okUV = (u, v, N) => u.filter(x => x).length >= 2 && v.filter(x => x).length >= 2 && N.some(x => x) && N.every(x => Math.abs(x) <= 15);
    const genParam = origin => () => {
      const p = origin ? [0, 0, 0] : [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
      const u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], N = cross(u, v), d = dot3(N, p);
      ensure(okUV(u, v, N) && Math.abs(d) <= 40);
      return { title: "Parameterform → Koordinatenform", q: `Bestimme eine Gleichung der Ebene E in Koordinatenform.<div class="m">${pf(p, u, v)}</div>`,
        steps: [{ t: "Ablesen und Eselsbrücke", say: `${nu} und ${nv} nebeneinander, darunter noch einmal, oberste und unterste Zeile streichen.`, m: `<div class="figrow">${schema(u, v, { strike: true })}<div>${M(grp(`${np} = ${vec(p)}`, `${nu} = ${vec(u)}`, `${nv} = ${vec(v)}`))}</div></div>` },
          ...crossSteps(u, v, N), ...tail(p, N, d, "Stützvektor")], done: M(kf(N, d)) };
    };
    const gen3P = () => {
      const A = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], u = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
      const Bp = add(A, u), Cp = add(A, v), N = cross(u, v), d = dot3(N, A);
      ensure(okUV(u, v, N) && Math.abs(d) <= 40 && [...Bp, ...Cp].every(x => Math.abs(x) <= 6));
      return { title: "Ebene aus drei Punkten", q: `Die Punkte ${pt("A", A)}, ${pt("B", Bp)} und ${pt("C", Cp)} legen eine Ebene E fest. Bestimme eine Koordinatengleichung von E.`,
        steps: [
          { t: "Spannvektoren u = B − A und v = C − A", say: "Ziehe von B und von C jeweils A ab.", m: M(grp(`${nu} = ${vec(Bp)} − ${vec(A)} = ${vecB(u)}`, `${nv} = ${vec(Cp)} − ${vec(A)} = ${vecB(v)}`)),
            tips: ["Zeile für Zeile rechnen: oben minus oben, Mitte minus Mitte, unten minus unten.", "Minus minus gibt plus: z. B. 2 − (−3) = 5."] },
          { t: "Eselsbrücke aufschreiben", say: `${np} = A. Dann ${nu} und ${nv} nebeneinander, darunter noch einmal, oberste und unterste Zeile streichen.`, m: `<div class="figrow">${schema(u, v, { strike: true })}<div>${M(pf(A, u, v))}</div></div>` },
          ...crossSteps(u, v, N), ...tail(A, N, d, "Stützpunkt A"),
          { t: "Probe mit B und C", say: "Setze B und C ein. Es muss auch d herauskommen.", m: M(`B: ${dotLn(N, Bp)} = ${dot3(N, Bp)} ✓ &nbsp;&nbsp; C: ${dotLn(N, Cp)} = ${dot3(N, Cp)} ✓`) }],
        done: M(kf(N, d)) };
    };
    return [gen3P, gen3P, gen3P];
  })()
};

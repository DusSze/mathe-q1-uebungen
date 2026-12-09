/* 9) Normalenform: Normalenform → Koordinatenform und Koordinatenform → Normalenform */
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
const np = arw("p"), nPX = arw("PX");
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => mul(1 / len3(a), a);
const basis = n => { const e = Math.abs(n[0]) < .9 * len3(n) ? [1, 0, 0] : [0, 1, 0], u = unit(cross(n, e)); return [u, unit(cross(n, u))]; };
const BR = (c) => `<span style="font-size:2.3em;font-weight:300;line-height:1">${c}</span>`;
const nf = (p, n, pv) => `E: ${BR("[")}${xv} − ${pv || vec(p)}${BR("]")} · ${vec(n)} = 0`;
const p0 = [2, 2, 0], n0 = [2, 3, 5], d0 = 10;
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 26, ax: [[-1, 4], [-1, 6], [-1, 6]] }), [u, v] = basis(n0), r = 2.2;
  f.poly([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => add(p0, add(mul(a * r, u), mul(b * r, v)))), { d: o.E });
  f.point(p0, "P", { col: COL.bl, d: o.E, dx: -12, dy: 18 });
  f.arrow(p0, add(p0, n0), { col: COL.a, d: o.n, lab: "n", side: -1 });
  if ("X" in o) { const X = add(p0, add(mul(1.8, u), mul(1.2, v))); const dX = o.X;
    f.arrow(p0, X, { col: COL.b, d: dX, lab: "PX", side: 1, ld: 18 }).point(X, "X", { col: COL.b, d: dX == null ? null : dX + .6 });
    rq(f, p0, sub(X, p0), n0, { col: COL.a, d: dX == null ? null : dX + 1.4, k: .5 }); }
  return f.svg();
};
const step = (k, t, d, cls = "") => `<div class="m ${cls}${AC(d)}"${A(d)}><span class="exn">${k}</span>${t}</div>`;
const R_ = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const APP = {
  key: "normalenform",
  steps: [
    { eyebrow: "Einstieg", title: "Die Normalenform", dur: 13000, html: () =>
      rule("Normalenform", M(`E: ${BR("[")}${xv} − ${np}${BR("]")} · ${nn} = 0`), 0) +
      say(`${np} ist der Ortsvektor des Punktes P (Stützvektor), ${nn} ist der Normalenvektor.`, 1) +
      say("Ein Beispiel:", 2.2) + M(nf(p0, n0), 2.8, "box") +
      M(`⇒ &nbsp; ${pt("P", p0)} &nbsp; und &nbsp; ${nn} = ${vec(n0)}`, 4, "res") +
      say("Die Normalenform enthält also dieselben Infos wie in Stunde 2: einen Punkt und einen Normalenvektor.", 5) },
    { eyebrow: "Warum?", title: "Warum steht da „= 0“?", dur: 14000, html: () =>
      fig({ E: .2, n: .8, X: 1.8 }) +
      say(`X ist irgendein Punkt der Ebene. Der Pfeil ${nPX} liegt in der Ebene, also steht ${nn} senkrecht darauf.`, 3.6) +
      say(`Senkrecht heißt: Skalarprodukt 0. Und ${nPX} = ${xv} − ${np}. Das ist genau die Normalenform.`, 5.2) },
    { eyebrow: "Normalenform → Koordinatenform", title: "Schritt 1: n und P ablesen", dur: 13000, html: () =>
      M(`E: ${BR("[")}${xv} − ${vec(p0, "k3")}${BR("]")} · ${vec(n0, "ka")} = 0`, null, "box") +
      step(1, `Normalenvektor hinten ablesen: &nbsp; <span class="ka">${nn} = ${vec(n0)}</span> &nbsp; ⇒ &nbsp; E: ${kfL(n0)} = d`, .6) +
      step(2, `Punkt vorne ablesen: &nbsp; <span class="k3">${pt("P", p0)}</span>`, 2.4) },
    { eyebrow: "Normalenform → Koordinatenform", title: "Schritt 2: d berechnen", dur: 12000, html: () =>
      M(`E: ${kfL(n0)} = d &nbsp; und &nbsp; ${pt("P", p0)}`, null, "box") +
      step(3, `d = ${dotLn(n0, p0)} = ${n0.map((c, i) => c * p0[i]).join(" + ")} = ${d0}`, .6) +
      say("Wie in Stunde 2: d = Normalenvektor mal Punkt. Hier kommt auch 5·0 vor, das gibt 0.", 2) +
      step(4, kf(n0, d0), 3.2, "res") },
    { eyebrow: "Koordinatenform → Normalenform", title: "Schritt 1: n ablesen", dur: 11000, html: () =>
      say("Jetzt andersherum. Gegeben ist eine Koordinatenform:", 0) +
      M(kfCol([2, 5, 3], 12), .6, "box") +
      step(1, `Normalenvektor ablesen: &nbsp; ${nn} = ${nCol([2, 5, 3])}`, 1.8) +
      say("Für die Normalenform brauchen wir noch einen Punkt der Ebene.", 3.2) },
    { eyebrow: "Koordinatenform → Normalenform", title: "Schritt 2: einen Punkt finden", dur: 15000, html: () =>
      M(kf([2, 5, 3], 12), null, "box") +
      say("Setze zwei Koordinaten 0, hier x₁ = 0 und x₂ = 0. Dann bleibt nur x₃ übrig.", .3) +
      sheet(lgs([R_("", "2·0 + 5·0 + 3x₃", "12", { d: 1.6 }), R_("⇔", "3x₃", "12", { d: 2.6, op: ": 3", opd: 3.4 }), R_("⇔", "x₃", "4", { cls: "fin", d: 4.2 })])) +
      M(`⇒ &nbsp; ${pt("P", [0, 0, 4])} &nbsp;&nbsp; Probe: 2·0 + 5·0 + 3·4 = 12 ✓`, 5.2, "res") },
    { eyebrow: "Koordinatenform → Normalenform", title: "Schritt 3: Normalenform aufschreiben", dur: 11000, html: () =>
      M(`${nn} = ${vec([2, 5, 3])} &nbsp; und &nbsp; ${pt("P", [0, 0, 4])}`, null, "box") +
      say(`Setze den Punkt vorne und ${nn} hinten ein.`, .4) + M(nf([0, 0, 4], [2, 5, 3]), 1.4, "res") +
      say("Andere Punkte sind auch richtig, wenn die Probe stimmt.", 2.6) },
    { eyebrow: "Tipp", title: "Welches x behalte ich?", dur: 15000, html: () =>
      M(kf([4, 3, 5], 15), 0, "box") +
      say("Behalte ein x, bei dem die Division aufgeht. Probiere die Zahlen vor den x der Reihe nach:", .6) +
      step("x₁", "4x₁ = 15 ⇒ 15 : 4 geht nicht glatt ✗", 1.8) +
      step("x₂", "3x₂ = 15 ⇒ x₂ = 5 ✓", 3) +
      M(`⇒ &nbsp; ${pt("P", [0, 5, 0])} &nbsp;&nbsp; Probe: 4·0 + 3·5 + 5·0 = 15 ✓`, 4.2, "res") +
      warn("Fehlt ein x (Zahl 0), kannst du es nicht behalten. Nimm ein anderes x.", 5.4) },
    { eyebrow: "Zusammenfassung", title: "Normalenform ↔ Koordinatenform", dur: 13000, html: () =>
      rule("Normalenform → Koordinatenform", `<ol><li>${nn} hinten ablesen ⇒ Zahlen vor x₁, x₂, x₃.</li><li>Punkt P vorne ablesen.</li><li>d = Normalenvektor mal Punkt.</li><li>Gleichung aufschreiben.</li></ol>`, 0) +
      rule("Koordinatenform → Normalenform", `<ol><li>${nn} ablesen.</li><li>Punkt finden: zwei Koordinaten = 0, die dritte ausrechnen.</li><li>Punkt vorne, ${nn} hinten in ${BR("[")}${xv} − ${np}${BR("]")} · ${nn} = 0 einsetzen.</li></ol>`, 1.2) }
  ],
  exercises: (() => {
    const genA = () => {
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], p = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)];
      if (Math.random() < .4) n[rnd(0, 2)] = 0;
      const d = dot3(n, p); ensure(Math.abs(d) <= 30 && n.filter(x => x).length >= 2 && p.some(x => x < 0));
      return { title: "In Koordinatenform umwandeln", q: `Gib eine Koordinatengleichung der Ebene E an.<div class="m">${nf(p, n)}</div>`,
        steps: [
          { t: "n hinten ablesen ⇒ Ansatz", say: "Die Zahlen des hinteren Vektors kommen vor x₁, x₂, x₃.", m: M(`E: ${B(n[0])}x₁ + ${B(n[1])}x₂ + ${B(n[2])}x₃ = d`), tips: ["Der Normalenvektor steht hinter dem Malpunkt."] },
          { t: "Punkt vorne ablesen", say: "Der Vektor hinter dem Minus ist der Punkt.", m: M(`P( ${B(p[0])} | ${B(p[1])} | ${B(p[2])} )`), tips: [`Lies den Vektor in der Klammer hinter ${xv} − ab.`] },
          { t: "d berechnen", say: "d = Normalenvektor mal Punkt.", m: M(`d = ${dotLn(n, p)} = ${B(d)}`), tips: ["Negative Zahlen in Klammern.", dotSum(n, p)] },
          { t: "Gleichung aufschreiben", say: "Setze d in den Ansatz ein.", m: M(kf(n, d), null, "res") }],
        done: M(kf(n, d)) };
    };
    const toNF = zero => () => {
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)]; if (zero) n[rnd(0, 2)] = 0;
      const ok = [0, 1, 2].filter(i => n[i] !== 0), j = pick(ok), xj = nz(-6, 6), d = n[j] * xj;
      ensure(Math.abs(d) <= 36);
      const o = [0, 1, 2].filter(i => i !== j), P = [0, 0, 0]; P[j] = xj;
      return { title: "In Normalenform umwandeln", q: `Gib eine Normalenform der Ebene E an.<div class="m">${kf(n, d)}</div>`,
        steps: [
          { t: "Normalenvektor ablesen", say: "Die Zahlen vor x₁, x₂, x₃.", m: M(`${nn} = ${vecB(n)}`), tips: ["Nur x ⇒ 1. Das Minus gehört zur Zahl. Fehlt ein x ⇒ 0."] },
          { t: "Einen Punkt finden", say: `Setze ${XN[o[0]]} = 0 und ${XN[o[1]]} = 0. Rechne ${XN[j]} aus.`,
            m: M(`${term(n[j], XN[j], true)} = ${num(d)} &nbsp; ⇒ &nbsp; ${XN[j]} = ${B(xj)}`), tips: [`Teile ${num(d)} durch ${num(n[j])}.`, "Minus durch Minus gibt Plus."] },
          { t: "Punkt aufschreiben", say: "Die beiden Nullen und dein Ergebnis.", m: M(`P( ${B(P[0])} | ${B(P[1])} | ${B(P[2])} )`), tips: [`${XN[o[0]]} = 0, ${XN[o[1]]} = 0, ${XN[j]} = ${num(xj)}`] },
          { t: "Normalenform aufschreiben", say: `Punkt vorne, ${nn} hinten.`, m: M(nf(P, n), null, "res") }],
        done: M(nf(P, n)) };
    };
    return [genA, toNF(false), toNF(true)];
  })()
};

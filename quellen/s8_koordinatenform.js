/* 8) Koordinatenform aufstellen: aus Normalenvektor und Punkt, d = Normalenvektor mal Punkt */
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
const n0 = [-1, 3, 4], P0 = [2, -1, 3], d0 = 7;
/* Ebenenstück durch P senkrecht zu n (echt im Raum berechnet) */
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => mul(1 / len3(a), a);
const patch = (P, n, r) => { const e = Math.abs(n[0]) < .9 * len3(n) ? [1, 0, 0] : [0, 1, 0], u = unit(cross(n, e)), v = unit(cross(n, u));
  return [add(P, add(mul(r, u), mul(r, v))), add(P, add(mul(-r, u), mul(r, v))), add(P, add(mul(-r, u), mul(-r, v))), add(P, add(mul(r, u), mul(-r, v)))]; };
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 24, ax: [[-1, 4], [-3, 4], [-1, 7]] });
  if ("E" in o) f.poly(patch(P0, n0, 2.2), { d: o.E });
  f.walk(P0, { d: o.P });
  f.point(P0, "P", { col: COL.bl, d: o.P, dx: 10, dy: 16 });
  if ("n" in o) { const cu = patch(P0, n0, 1)[0]; f.arrow(P0, add(P0, n0), { col: COL.a, d: o.n, lab: "n", side: 1 }); if ("E" in o) rq(f, P0, sub(cu, P0), n0, { col: COL.a, d: o.E == null ? null : o.E + .6, k: .6 }); }
  return f.svg();
};
const step = (k, t, d, cls = "") => `<div class="m ${cls}${AC(d)}"${A(d)}><span class="exn">${k}</span>${t}</div>`;
const given = (n, P, Pn = "P") => grp(`Gegeben: &nbsp; ${nn} = ${vec(n)}`, `und &nbsp; ${pt(Pn, P)}`);
const APP = {
  key: "koordinatenform",
  steps: [
    { eyebrow: "Einstieg", title: "Normalenvektor und Punkt gegeben", dur: 12000, html: () =>
      M(given(n0, P0), 0, "box") + fig({ P: .8, n: 1.6, E: 2.8 }) +
      say(`Durch P geht genau eine Ebene, auf der ${nn} senkrecht steht. Wir suchen ihre Koordinatenform.`, 3.8) },
    { eyebrow: "Schritt 1", title: "Ansatz: Zahlen von n vor die x", dur: 12000, html: () =>
      M(given(n0, P0), null, "box") +
      say(`Die Zahlen von ${nn} kommen vor x₁, x₂ und x₃. Rechts steht d. Das kennen wir noch nicht.`, .3) +
      M(`${nn} = ${nCol(n0)} &nbsp; ⇒ &nbsp; ${kfCol(n0, null, true)}`, 1.4, "box") +
      say("Statt −1x₁ schreibt man kurz −x₁:", 2.8) + M(kfCol(n0, null), 3.6, "res") },
    { eyebrow: "Schritt 2", title: "d berechnen", dur: 14000, html: () =>
      M(`E: ${kfLX(n0)} = d &nbsp; und &nbsp; ${ptX("P", P0)}`, null, "box") +
      say("P liegt in der Ebene. Also muss die Punktprobe mit P stimmen. Setze P ein: Was herauskommt, ist d.", .3) +
      M(xAssign(P0), 1.2) + M(`d = ${dotLnX(n0, P0)}`, 1.8, "box") + M(`= ${dotSum(n0, P0)}`, 3, "box") + M(`= ${d0}`, 4.2, "res") },
    { eyebrow: "Schritt 3", title: "Gleichung aufschreiben", dur: 11000, html: () =>
      say("Setze d = 7 in den Ansatz ein. Fertig!", 0) + M(kf(n0, d0), .8, "res") + fig({ P: null, n: null, E: null }) +
      rule("Merksatz", `d = „Normalenvektor mal Punkt“`, 2) },
    { eyebrow: "Achtung", title: "Eine 0 im Normalenvektor", dur: 14000, html: () => {
      const n = [2, 0, 1], P = [3, 5, 1];
      return M(given(n, P), 0, "box") +
        step(1, `Ansatz: &nbsp; E: 2x₁ + 0x₂ + 1x₃ = d`, .8) +
        step(2, `d = ${n.map((c, i) => (i ? " + " : "") + c + "·" + par(P[i])).join("")} = 6 + 0 + 1 = 7`, 2.2) +
        step(3, kf(n, 7), 3.6, "res") +
        say("0·x₂ fällt weg, deshalb fehlt x₂. Statt 1x₃ schreibt man x₃.", 4.8); } },
    { eyebrow: "Zusammenfassung", title: "Koordinatenform in 3 Schritten", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li><b>Ansatz:</b> Zahlen von ${nn} vor x₁, x₂, x₃ schreiben, rechts steht d.</li><li><b>d berechnen:</b> Koordinaten von P einsetzen und ausrechnen.</li><li><b>Ergebnis:</b> Gleichung mit der Zahl d aufschreiben.</li></ol>`, 0) +
      rule("Merksatz", `d = „Normalenvektor mal Punkt“. Eine 0 in ${nn} ⇒ dieses x fällt weg.`, 1.2) }
  ],
  exercises: (() => {
    let flip = Math.random() < .5;
    const ansatz = n => ({ t: "Ansatz", say: `Schreibe die Zahlen von ${nn} vor x₁, x₂, x₃. Rechts steht d.`,
      m: M(`E: ${B(n[0])}x₁ + ${B(n[1])}x₂ + ${B(n[2])}x₃ = d`), tips: ["Die Zahlen von oben nach unten: erste vor x₁, zweite vor x₂, dritte vor x₃.", `${num(n[0])}, ${num(n[1])}, ${num(n[2])}`] });
    const dStep = (n, P) => ({ t: "d berechnen", say: "Setze die Koordinaten von P ein und rechne aus.", m: M(grp(`E: ${kfLX(n)} = d`, ptX("P", P))) + M(xAssign(P)) + M(`d = ${dotLnX(n, P)} = ${B(dot3(n, P))}`),
      tips: ["Negative Zahlen in Klammern. Minus mal Minus gibt Plus.", `${dotSum(n, P)}`] });
    const fin = (n, d) => ({ t: "Gleichung aufschreiben", say: "Setze d in den Ansatz ein.", m: M(kf(n, d), null, "res") });
    const mk = zero => () => {
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)]; if (zero) n[rnd(0, 2)] = 0;
      const P = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)], d = dot3(n, P);
      ensure(Math.abs(d) <= 30 && P.some(x => x < 0) && n.some(x => x < 0));
      return { title: "Koordinatenform aufstellen", q: `Bestimme eine Koordinatengleichung der Ebene E.<div class="m">${given(n, P)}</div>`,
        steps: [ansatz(n), dStep(n, P), fin(n, d)], done: M(kf(n, d)) };
    };
    return [mk(false), mk(true), mk(false)];
  })()
};

/* 12) Punktprobe mit der Koordinatenform */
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
const n0 = [3, 2, 4], d0 = 12, A0 = [4, 0, 0], B0 = [0, 6, 0], C0 = [0, 0, 3], P0 = [2, 1, 1], Q0 = [2, 1, 2];
const nAB = arw("AB");
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 26, ax: [[-1, 5], [-1, 7], [-1, 5]] });
  f.poly([A0, B0, C0], { d: o.E });
  if ("AB" in o) f.point(A0, "A", { col: COL.ink, d: o.AB, dx: -14, dy: 14 }).point(B0, "B", { col: COL.ink, d: o.AB, dy: 18 })
    .arrow(A0, B0, { col: COL.b, d: o.AB == null ? null : o.AB + .4, lab: "AB", side: 1, ld: 18 });
  if ("n" in o) { const dn = o.n; f.arrow(P0, add(P0, n0), { col: COL.a, d: dn, lab: "n", side: 1 }); rq(f, P0, sub(B0, A0), n0, { col: COL.a, d: dn == null ? null : dn + 1 }); }
  if ("P" in o) f.point(P0, "P", { col: COL.bl, d: o.P, dx: 10, dy: 16 });
  if ("Q" in o) { f.path([P0, Q0], { dash: "4 4", col: COL.ax, d: o.Q }); f.point(Q0, "Q", { col: COL.r, d: o.Q, dx: -12 }); }
  if (o.lab !== false) f.text([.6, 3.6, .5], "E", { col: "var(--c2)", fs: 18, d: o.E });
  return f.svg();
};
const MC = t => `<div class="m" style="font-size:18px;justify-content:center">${t}</div>`;
const step = (k, t, d) => `<div class="m${AC(d)}"${A(d)}><span class="exn">${k}</span>${t}</div>`;
const APP = {
  key: "punktprobe-kf",
  steps: [
    { eyebrow: "Einstieg", title: "Liegt der Punkt in der Ebene?", dur: 11000, html: () =>
      M(grp(kf(n0, d0), pt("P", P0), pt("Q", Q0)), 0, "box") + fig({ P: .8, Q: 1.4 }) +
      say("Im Bild sieht man es nicht sicher. Mit der Koordinatenform geht die Probe schnell: einsetzen, ausrechnen, mit d vergleichen.", 2.4) },
    { eyebrow: "Beispiel 1", title: "Liegt P in E?", dur: 14000, html: () =>
      M(grp(kfX(n0, d0), ptX("P", P0)), 0, "box") + M(xAssign(P0), .4) +
      step(1, `Einsetzen: &nbsp; ${dotLnX(n0, P0)}`, .8) +
      step(2, `Ausrechnen: &nbsp; = ${dotSum(n0, P0)} = 12`, 2) +
      step(3, `Vergleichen mit d: &nbsp; 12 = 12`, 3.2) +
      verdict("ok", "Es kommt genau d heraus. <b>P liegt in E.</b>", 4.2) + fig({ P: 5 }) },
    { eyebrow: "Beispiel 2", title: "Liegt Q in E?", dur: 14000, html: () =>
      M(grp(kfX(n0, d0), ptX("Q", Q0)), 0, "box") + M(xAssign(Q0), .4) +
      step(1, `Einsetzen: &nbsp; ${dotLnX(n0, Q0)}`, .8) +
      step(2, `Ausrechnen: &nbsp; = ${dotSum(n0, Q0)} = 16`, 2) +
      step(3, `Vergleichen mit d: &nbsp; 16 ≠ 12`, 3.2) +
      verdict("no", "Es kommt nicht d heraus. <b>Q liegt nicht in E.</b>", 4.2) +
      fig({ P: null, Q: 5 }) + say("Im Bild siehst du: Q liegt eine Einheit über P, also über der Ebene.", 6) },
    { eyebrow: "Achtung", title: "Negative Zahlen in Klammern", dur: 13000, html: () => {
      const n = [1, -2, 3], D = [-7, 1, 3];
      return M(grp(kfX(n, 0), ptX("D", D)), 0, "box") + M(xAssign(D), .4) +
        say("Schreibe beim Einsetzen jede negative Zahl in Klammern. Dann gehen keine Minuszeichen verloren.", .8) +
        step(1, `Einsetzen: &nbsp; ${dotLnX(n, D)}`, 2) + step(2, `Ausrechnen: &nbsp; = ${dotSum(n, D)} = 0`, 3.2) +
        verdict("ok", "0 = 0. <b>D liegt in E.</b>", 4.4); } },
    { eyebrow: "Zusammenfassung", title: "Punktprobe mit der Koordinatenform", dur: 11000, html: () =>
      rule("So gehst du vor", `<ol><li>Koordinaten des Punktes für x₁, x₂, x₃ einsetzen. Negative Zahlen in Klammern.</li><li>Ausrechnen.</li><li>Kommt d heraus ⇒ Punkt liegt in E. Sonst ⇒ liegt nicht in E.</li></ol>`, 0) }
  ],
  exercises: (() => {
    let flip = Math.random() < .5;
    const trapN = () => { const n = [nz(-6, 6), nz(-6, 6), nz(-6, 6)], j = rnd(0, 2); n[j] = pick([1, -1, 0]); if (Math.random() < .5) { const k = (j + 1) % 3; n[k] = -Math.abs(n[k]); } return n; };
    const probe = (n, d, Pn, P, on, tipsExtra = []) => [
      { t: "Einsetzen und multiplizieren", say: "Setze die Koordinaten des Punktes ein. Rechne jedes Produkt aus.", m: M(xAssign(P)) + M(`${dotLnX(n, P)} = ${nz3(n).map((i, k) => (k ? " + " : "") + B(n[i] * P[i])).join("")}`),
        tips: ["Negative Zahlen in Klammern. Minus mal Minus gibt Plus.", nz3(n).map(i => `${par(n[i])}·${par(P[i])} = ${num(n[i] * P[i])}`).join(", &nbsp; ")] },
      { t: "Zusammenrechnen", say: "Addiere die Ergebnisse.", m: M(`${dotSum(n, P)} = ${B(dot3(n, P))}`), tips: [`Rechne von links nach rechts.`] },
      { t: "Vergleichen mit d", say: `Kommt d = ${num(d)} heraus?`, choice: { opts: [`Ja ⇒ ${Pn} liegt in E`, `Nein ⇒ ${Pn} liegt nicht in E`], ans: on ? 0 : 1, cls: on ? "ok" : "no" },
        tips: [`Dein Ergebnis ist ${num(dot3(n, P))}, rechts steht d = ${num(d)}.`] }];
    const genB = () => {
      const on = (flip = !flip), Pn = pick(["P", "Q", "R", "S"]);
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], P = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)];
      const d = dot3(n, P) + (on ? 0 : nz(-4, 4)); ensure(Math.abs(d) <= 30 && P.some(x => x < 0));
      return { title: `Liegt ${Pn} in E?`, q: `Prüfe, ob der Punkt ${ptX(Pn, P)} in der Ebene E liegt.<div class="m">${kfX(n, d)}</div>`,
        steps: probe(n, d, Pn, P, on), done: M(on ? `${Pn} liegt in E.` : `${Pn} liegt nicht in E.`) };
    };
    const genB2 = () => {
      const on = (flip = !flip), Pn = pick(["P", "Q", "R", "S"]);
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)]; n[rnd(0, 2)] = 0; const P = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)];
      const d = dot3(n, P) + (on ? 0 : nz(-4, 4)); ensure(Math.abs(d) <= 30 && P.some(x => x < 0));
      return { title: `Liegt ${Pn} in E?`, q: `Prüfe, ob der Punkt ${ptX(Pn, P)} in der Ebene E liegt.<div class="m">${kfX(n, d)}</div>`,
        steps: probe(n, d, Pn, P, on), done: M(on ? `${Pn} liegt in E.` : `${Pn} liegt nicht in E.`) };
    };
    return [genB, genB2, genB];
  })()
};

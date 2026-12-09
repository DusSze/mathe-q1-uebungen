/* 7) Normalenvektor: was er ist, aus der Koordinatenform ablesen, Punktprobe */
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
  key: "normalenvektor",
  steps: [
    { eyebrow: "Einstieg", title: "Was ist ein Normalenvektor?", dur: 11000, html: () =>
      fig({ E: .2, n: 1.2 }) +
      say(`Stell dir einen Tisch vor: Das ist die Ebene E. Ein Bleistift steht genau senkrecht darauf. Das ist der <b>Normalenvektor</b> ${nn}.`, 2.4) +
      say("Senkrecht heißt: Er steht im 90°-Winkel auf der Ebene.", 4) },
    { eyebrow: "Schritt 1", title: "Senkrecht heißt: Skalarprodukt 0", dur: 13000, html: () =>
      fig({ n: null, AB: .3 }) +
      say(`${nAB} ist eine Richtung in der Ebene. Wir prüfen, ob ${nn} = ${vec(n0)} darauf senkrecht steht.`, 1.2) +
      M(`${nn} · ${nAB} = ${vec(n0)} · ${vec(sub(B0, A0))}`, 2.4, "box") +
      M(`= 3·(−4) + 2·6 + 4·0 = −12 + 12 + 0 = 0`, 3.6, "res") +
      say("Ergebnis 0, also stehen die beiden Pfeile senkrecht aufeinander.", 4.8) },
    { eyebrow: "Schritt 2", title: "Die Koordinatenform", dur: 12000, html: () =>
      say("Die Ebene aus dem Bild hat diese Gleichung. So sieht eine <b>Koordinatenform</b> aus:", 0) +
      M(kf(n0, d0), .6, "box") +
      say("Links stehen x₁, x₂, x₃ mit Zahlen davor. Rechts steht nur eine Zahl, sie heißt d.", 1.8) +
      say(`Vergleiche mit dem Normalenvektor ${nn} = ${vec(n0)}. Fällt dir etwas auf?`, 3.4) },
    { eyebrow: "Schritt 3", title: "Normalenvektor vorne ablesen", dur: 12000, html: () =>
      M(kfCol(n0, d0), null, "box") +
      M(`${nn} = ${nCol(n0)}`, .6, "res") +
      say("Die Zahlen vor x₁, x₂ und x₃ bilden den Normalenvektor. Die Zahl d brauchst du dafür nicht.", 1.6) +
      rule("Merke", M(`E: <span class="k1">a</span>·x₁ + <span class="k3">b</span>·x₂ + <span class="ka">c</span>·x₃ = d &nbsp; ⇒ &nbsp; ${nn} = ${vec(['<span class="k1">a</span>', '<span class="k3">b</span>', '<span class="ka">c</span>'])}`), 2.8) },
    { eyebrow: "Schritt 4", title: "Drei Stolperfallen", dur: 14000, html: () =>
      say("Beim Ablesen passieren drei Fehler besonders oft:", 0) +
      `<div class="cards4"><div class="ani" style="--d:.6s"><b>1 · Steht nur x, ist die Zahl 1</b>${MC(`E: x₁ − 2x₂ + 3x₃ = 0`)}${MC(`${nn} = ${vec([1, -2, 3])}`)}</div>` +
      `<div class="ani" style="--d:2.2s"><b>2 · Das Minus gehört zur Zahl</b>${MC(`E: 2x₁ + 2x₂ − x₃ = 6`)}${MC(`${nn} = ${vec([2, 2, -1])}`)}</div>` +
      `<div class="ani" style="--d:3.8s"><b>3 · Fehlt ein x, ist die Zahl 0</b>${MC(`E: 4x₂ − 5x₃ = 11`)}${MC(`${nn} = ${vec([0, 4, -5])}`)}</div></div>` },
    { eyebrow: "Schritt 5", title: "Punktprobe: Liegt P in E?", dur: 14000, html: () =>
      M(grp(kf(n0, d0), pt("P", P0)), 0, "box") +
      step(1, `Einsetzen: &nbsp; ${dotLn(n0, P0)}`, .8) +
      step(2, `Ausrechnen: &nbsp; = ${dotSum(n0, P0)} = 12`, 2) +
      step(3, `Vergleichen mit d: &nbsp; 12 = 12`, 3.2) +
      verdict("ok", "Es kommt genau d heraus. <b>P liegt in E.</b>", 4.2) + fig({ P: 5 }) },
    { eyebrow: "Gegenbeispiel", title: "Liegt Q in E?", dur: 14000, html: () =>
      M(grp(kf(n0, d0), pt("Q", Q0)), 0, "box") +
      step(1, `Einsetzen: &nbsp; ${dotLn(n0, Q0)}`, .8) +
      step(2, `Ausrechnen: &nbsp; = ${dotSum(n0, Q0)} = 16`, 2) +
      step(3, `Vergleichen mit d: &nbsp; 16 ≠ 12`, 3.2) +
      verdict("no", "Es kommt nicht d heraus. <b>Q liegt nicht in E.</b>", 4.2) +
      fig({ P: null, Q: 5 }) + say("Im Bild siehst du: Q liegt eine Einheit über P, also über der Ebene.", 6) },
    { eyebrow: "Achtung", title: "Negative Zahlen in Klammern", dur: 13000, html: () => {
      const n = [1, -2, 3], D = [-7, 1, 3];
      return M(grp(kf(n, 0), pt("D", D)), 0, "box") +
        say("Schreibe beim Einsetzen jede negative Zahl in Klammern. Dann gehen keine Minuszeichen verloren.", .8) +
        step(1, `Einsetzen: &nbsp; ${dotLn(n, D)}`, 2) + step(2, `Ausrechnen: &nbsp; = ${dotSum(n, D)} = 0`, 3.2) +
        verdict("ok", "0 = 0. <b>D liegt in E.</b>", 4.4); } },
    { eyebrow: "Zusammenfassung", title: "Normalenvektor und Punktprobe", dur: 12000, html: () =>
      rule("Normalenvektor ablesen", `<ul><li>${nn} steht senkrecht auf der Ebene.</li><li>Die Zahlen vor x₁, x₂, x₃ bilden ${nn}.</li><li>Nur x ⇒ 1. &nbsp; Minus gehört zur Zahl. &nbsp; Kein x ⇒ 0.</li></ul>`, 0) +
      rule("Punktprobe", `<ol><li>Koordinaten des Punktes für x₁, x₂, x₃ einsetzen.</li><li>Ausrechnen.</li><li>Kommt d heraus ⇒ Punkt liegt in E. Sonst ⇒ liegt nicht in E.</li></ol>`, 1.2) }
  ],
  exercises: (() => {
    let flip = Math.random() < .5;
    /* Normalenvektor mit Stolperfalle (1, −1 oder 0) */
    const trapN = () => { const n = [nz(-6, 6), nz(-6, 6), nz(-6, 6)], j = rnd(0, 2); n[j] = pick([1, -1, 0]); if (Math.random() < .5) { const k = (j + 1) % 3; n[k] = -Math.abs(n[k]); } return n; };
    const probe = (n, d, Pn, P, on, tipsExtra = []) => [
      { t: "Einsetzen und multiplizieren", say: "Setze die Koordinaten des Punktes ein. Rechne jedes Produkt aus.", m: M(`${dotLn(n, P)} = ${nz3(n).map((i, k) => (k ? " + " : "") + B(n[i] * P[i])).join("")}`),
        tips: ["Negative Zahlen in Klammern. Minus mal Minus gibt Plus.", nz3(n).map(i => `${par(n[i])}·${par(P[i])} = ${num(n[i] * P[i])}`).join(", &nbsp; ")] },
      { t: "Zusammenrechnen", say: "Addiere die Ergebnisse.", m: M(`${dotSum(n, P)} = ${B(dot3(n, P))}`), tips: [`Rechne von links nach rechts.`] },
      { t: "Vergleichen mit d", say: `Kommt d = ${num(d)} heraus?`, choice: { opts: [`Ja ⇒ ${Pn} liegt in E`, `Nein ⇒ ${Pn} liegt nicht in E`], ans: on ? 0 : 1, cls: on ? "ok" : "no" },
        tips: [`Dein Ergebnis ist ${num(dot3(n, P))}, rechts steht d = ${num(d)}.`] }];
    const genA = () => {
      const n = trapN(), d = rnd(-12, 12); ensure(n.filter(x => x).length >= 2);
      return { title: "Normalenvektor ablesen", q: `Gib einen Normalenvektor der Ebene E an.<div class="m">${kf(n, d)}</div>`,
        steps: [{ t: "Zahlen vor x₁, x₂, x₃ ablesen", say: "Schreibe die Zahlen vor x₁, x₂ und x₃ untereinander.", m: M(`${nn} = ${vecB(n)}`),
          tips: ["Nur x ⇒ 1. Das Minus gehört zur Zahl. Fehlt ein x ⇒ 0.", `Vor x₁ steht ${num(n[0])}, vor x₂ steht ${num(n[1])}, vor x₃ steht ${num(n[2])}.`] }],
        done: M(`${nn} = ${vec(n)}`) };
    };
    const genB = () => {
      const on = (flip = !flip), Pn = pick(["P", "Q", "R", "S"]);
      const n = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], P = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)];
      const d = dot3(n, P) + (on ? 0 : nz(-4, 4)); ensure(Math.abs(d) <= 30 && P.some(x => x < 0));
      return { title: `Liegt ${Pn} in E?`, q: `Prüfe, ob der Punkt ${pt(Pn, P)} in der Ebene E liegt.<div class="m">${kf(n, d)}</div>`,
        steps: probe(n, d, Pn, P, on), done: M(on ? `${Pn} liegt in E.` : `${Pn} liegt nicht in E.`) };
    };
    const genC = () => {
      const on = (flip = !flip), n = trapN(), P = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)];
      const d = dot3(n, P) + (on ? 0 : nz(-3, 3)); ensure(Math.abs(d) <= 25 && n.filter(x => x).length >= 2);
      return { title: "Normalenvektor und Punktprobe", q: `Gegeben ist die Ebene E und der Punkt ${pt("P", P)}.<div class="m">${kf(n, d)}</div>a) Gib einen Normalenvektor an. &nbsp; b) Liegt P in E?`,
        steps: [{ t: "a) Normalenvektor ablesen", say: "Schreibe die Zahlen vor x₁, x₂, x₃ untereinander.", m: M(`${nn} = ${vecB(n)}`),
          tips: ["Nur x ⇒ 1. Das Minus gehört zur Zahl. Fehlt ein x ⇒ 0."] }, ...probe(n, d, "P", P, on)],
        done: M(`${nn} = ${vec(n)}, &nbsp; ${on ? "P liegt in E." : "P liegt nicht in E."}`) };
    };
    return [genA, genB, genC];
  })()
};

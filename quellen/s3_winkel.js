/* 3) Winkel zwischen zwei Vektoren: Skalarprodukt, Längen, cos-Formel, cos⁻¹ */
const na = arw("a"), nb = arw("b"), nc = arw("c");
const DEG = x => x * 180 / Math.PI;
/* Zeichnung in der Ebene der beiden Pfeile: a waagerecht, b im echten Winkel */
function planeFig(la, lb, alpha, o = {}) {
  const f = new Fig({ dim: 2, s: o.s || 40, axes: false }), r = alpha * Math.PI / 180;
  const S = [0, 0], Ea = [la, 0], Eb = [lb * Math.cos(r), lb * Math.sin(r)];
  f.fit(-20, 20); f.fit(-20, -20);
  if (o.arc) f.raw(arcSvg([0, 0], o.right ? 0 : 34, 0, r, { d: o.arcD }));
  if (o.right) f.rangle(S, Ea, Eb, { d: o.arcD, col: "var(--ca)" });
  f.arrow(S, Ea, { col: COL.bl, lab: o.la || "a", side: 1, d: o.d1 }).arrow(S, Eb, { col: COL.b, lab: o.lb || "b", side: r > 1.7 ? 1 : -1, d: o.d2 });
  if (o.alab) { const t = r / 2, R = 58; const p = [R * Math.cos(t) + 4, -R * Math.sin(t)]; f.fit(p[0] + 40, p[1], 10);
    f.raw(`<text${o.arcD != null ? ` class="ani"${A(o.arcD + .4)}` : ""} x="${p[0]}" y="${p[1] + 5}" fill="var(--ca)" font-size="17" font-weight="800">${o.alab}</text>`); }
  f.point(S, "", { r: 4 });
  return f.svg("small");
}
const rowsCol = ["k1", "k3", "ka"];
const cvec = v => vec(v.map((x, i) => `<span class="${rowsCol[i]}">${num(x)}</span>`));
const dotLine = (a, b) => a.map((x, i) => `<span class="${rowsCol[i]}">${par(x)} · ${par(b[i])}</span>`).join(" + ");
const prods = (a, b) => a.map((x, i) => x * b[i]);
const sumStr = arr => arr.map((x, i) => i === 0 ? num(x) : (x < 0 ? " − " + (-x) : " + " + x)).join("");
const lenLine = v => `${root(v.map(sq).join(" + "))} = ${root(v.map(x => x * x).join(" + "))}`;
const bigFr = (z, n) => `<span class="fr big"><span>${z}</span><span>${n}</span></span>`;
const a0 = [2, 2, 1], b0 = [4, 0, 3], al0 = DEG(Math.acos(11 / 15));

const APP = {
  key: "vektor-winkel",
  steps: [
    { eyebrow: "Einstieg", title: "Zwei Pfeile, ein Winkel", dur: 10000, html: () =>
      say("Gesucht ist der Winkel α zwischen zwei Vektoren. Beide Pfeile starten im selben Punkt.", 0) +
      M(grp(`${na} = ${vec(a0)}`, `${nb} = ${vec(b0)}`), .6, "box") +
      planeFig(3, 5, al0, { arc: true, arcD: 2.2, alab: "α = ?", d1: .9, d2: 1.4 }) +
      say("Die Zeichnung zeigt die Ebene, in der beide Pfeile liegen. Wir berechnen α in vier Schritten.", 3) },
    { eyebrow: "Schritt 1", title: "Das Skalarprodukt", dur: 12000, html: () =>
      say("Multipliziere die Zahlen, die in derselben Zeile stehen. Dann addiere.", 0) +
      M(`${na} · ${nb} = ${cvec(a0)} · ${cvec(b0)}`, .6, "box") +
      M(`= ${dotLine(a0, b0)}`, 1.8, "box") + M(`= 8 + 0 + 3 = 11`, 3, "res") +
      rule("Skalarprodukt", `${na} · ${nb} = a₁·b₁ + a₂·b₂ + a₃·b₃ &nbsp; Das Ergebnis ist eine Zahl, kein Vektor.`, 4) },
    { eyebrow: "Schritt 2", title: "Die Längen der Vektoren", dur: 11000, html: () =>
      say("Berechne die Länge von beiden Vektoren, wie du es schon kennst.", 0) +
      M(`|${na}| = ${lenLine(a0)} = ${root(9)} = 3`, .8, "box") +
      M(`|${nb}| = ${lenLine(b0)} = ${root(25)} = 5`, 2.2, "box") },
    { eyebrow: "Schritt 3", title: "In die Formel einsetzen", dur: 11000, html: () =>
      rule("Formel", M(`cos α = ${bigFr(`${na} · ${nb}`, `|${na}| · |${nb}|`)}`), 0) +
      say("Setze das Skalarprodukt oben und die beiden Längen unten ein.", .8) +
      M(`cos α = ${bigFr("11", "3 · 5")} = ${bigFr("11", "15")}`, 1.8, "res") },
    { eyebrow: "Schritt 4", title: "Mit dem Taschenrechner zum Winkel", dur: 13000, html: () =>
      say("Jetzt kennst du cos α. Den Winkel bekommst du mit der Taste cos⁻¹ (meist SHIFT + cos).", 0) +
      M(`α = cos⁻¹${"("}${bigFr("11", "15")}${")"} ≈ ${dec(al0)}°`, 1, "res") +
      planeFig(3, 5, al0, { arc: true, arcD: 2, alab: `α ≈ ${dec(al0)}°` }) +
      warn("Der Taschenrechner muss auf <b>DEG</b> (Grad) stehen. Tippe den Bruch 11/15 ein und runde nicht zwischendurch.", 3) },
    { eyebrow: "Stumpfer Winkel", title: "Wenn das Skalarprodukt negativ ist", dur: 13000, html: () => {
      const a = [1, 2, 2], b = [4, 0, -3], al = DEG(Math.acos(-2 / 15));
      return M(grp(`${na} = ${vec(a)}`, `${nb} = ${vec(b)}`), 0, "box") +
        M(`${na} · ${nb} = ${dotLine(a, b)} = ${sumStr(prods(a, b))} = −2`, .8) +
        M(`|${na}| = 3, &nbsp; |${nb}| = 5 &nbsp; ⇒ &nbsp; cos α = ${bigFr("−2", "15")}`, 2) +
        M(`α = cos⁻¹(${bigFr("−2", "15")}) ≈ ${dec(al)}°`, 3.2, "res") +
        planeFig(3, 5, al, { arc: true, arcD: 4, alab: `${dec(al)}°`, s: 34 }) +
        say("Negatives Skalarprodukt ⇒ der Winkel ist stumpf, also größer als 90°.", 4.6); } },
    { eyebrow: "Sonderfall", title: "Skalarprodukt 0: genau 90°", dur: 12000, html: () => {
      const a = [2, 1, 2], c = [1, 0, -1];
      return M(grp(`${na} = ${vec(a)}`, `${nc} = ${vec(c)}`), 0, "box") +
        M(`${na} · ${nc} = ${dotLine(a, c)} = ${sumStr(prods(a, c))} = 0`, .8) +
        say("Oben im Bruch steht dann 0. Also ist cos α = 0.", 1.6) + M(`cos α = 0 &nbsp; ⇒ &nbsp; α = cos⁻¹(0) = 90°`, 2.4, "res") +
        planeFig(3, Math.SQRT2, 90, { right: true, arcD: 3, lb: "c", s: 40 }) +
        rule("Merke", `${na} · ${nc} = 0 &nbsp;⇔&nbsp; ${na} und ${nc} sind <b>orthogonal</b> (stehen senkrecht aufeinander).`, 3.6); } },
    { eyebrow: "Zusammenfassung", title: "Winkel in vier Schritten", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Skalarprodukt ${na} · ${nb} = a₁·b₁ + a₂·b₂ + a₃·b₃</li><li>Längen |${na}| und |${nb}|</li><li>cos α = ${bigFr(`${na} · ${nb}`, `|${na}| · |${nb}|`)}</li><li>α = cos⁻¹(…) mit dem Taschenrechner (DEG)</li></ol>`, 0) +
      rule("Gut zu wissen", `<ul><li>Skalarprodukt negativ ⇒ α ist stumpf (über 90°).</li><li>Skalarprodukt 0 ⇒ α = 90°, die Vektoren sind orthogonal.</li></ul>`, 1) }
  ],
  exercises: (() => {
    const ang = neg => () => {
      const { v: a, L: La } = niceVec(8), { v: b, L: Lb } = niceVec(8), d = dot3(a, b), c = d / (La * Lb);
      ensure(d !== 0 && Math.abs(c) < .97 && (neg ? d < 0 : d > 0));
      const al = DEG(Math.acos(c)), g = gcd(d, La * Lb), z = d / g, n = La * Lb / g;
      return { title: "Winkel zwischen zwei Vektoren", q: `Berechne den Winkel α zwischen ${na} = ${vec(a)} und ${nb} = ${vec(b)}. Runde auf zwei Nachkommastellen.`,
        steps: [
          { t: "Schritt 1: Skalarprodukt", say: "Multipliziere Zeile für Zeile und addiere.", m: M(`${na} · ${nb} = ${dotLine(a, b)} = ${sumStr(prods(a, b))} = ${B(d)}`),
            tips: ["Obere Zahl mal obere Zahl, mittlere mal mittlere, untere mal untere.", `Produkte: ${sumStr(prods(a, b))}`] },
          { t: "Schritt 2: Länge von a", m: M(`|${na}| = ${lenLine(a)} = ${B(La)}`), tips: [`Summe der Quadrate: ${a.map(x => x * x).reduce((x, y) => x + y)}`] },
          { t: "Schritt 3: Länge von b", m: M(`|${nb}| = ${lenLine(b)} = ${B(Lb)}`), tips: [`Summe der Quadrate: ${b.map(x => x * x).reduce((x, y) => x + y)}`] },
          { t: "Schritt 4: In die Formel einsetzen", say: "Skalarprodukt oben, Produkt der Längen unten.", m: M(`cos α = ${bigFr(`${na} · ${nb}`, `|${na}| · |${nb}|`)} = ${bigFr(num(d), `${La} · ${Lb}`)}${n !== La * Lb ? ` = ${n === 1 ? num(z) : bigFr(num(z), n)}` : ""}`) },
          { t: "Schritt 5: Winkel mit cos⁻¹", say: "Taschenrechner auf DEG. Nicht zwischendurch runden.",
            m: M(`α = cos⁻¹(${bigFr(num(d), La * Lb)}) ≈ ${B(Math.round(al * 100) / 100, { tol: .011, w: 1, shown: dec(al) })} °`), tips: [`Tippe: SHIFT cos ( ${d} : ${La * Lb} ) =`] }],
        done: M(`α ≈ ${dec(al)}°${d < 0 ? " (stumpf, weil das Skalarprodukt negativ ist)" : ""}`) };
    };
    const orth = () => {
      const a = [nz(-4, 4), nz(-4, 4), rnd(-4, 4)], o = Math.random() < .5, b = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], d = dot3(a, b);
      ensure(b.filter(x => x).length >= 2 && (o ? d === 0 : d !== 0 && Math.abs(d) <= 3));
      return { title: "Orthogonal oder nicht?", q: `Stehen ${na} = ${vec(a)} und ${nb} = ${vec(b)} senkrecht aufeinander (orthogonal)?`,
        steps: [
          { t: "Skalarprodukt berechnen", say: "Multipliziere Zeile für Zeile und addiere.", m: M(`${na} · ${nb} = ${dotLine(a, b)} = ${sumStr(prods(a, b))} = ${B(d)}`), tips: [`Produkte: ${sumStr(prods(a, b))}`] },
          { t: "Entscheiden", say: "Ist das Skalarprodukt 0, sind die Vektoren orthogonal.",
            choice: { opts: ["Skalarprodukt 0 ⇒ orthogonal (α = 90°)", "Skalarprodukt nicht 0 ⇒ nicht orthogonal"], ans: o ? 0 : 1, cls: o ? "ok" : "no" }, tips: ["Vergleiche dein Ergebnis mit 0."] }],
        done: M(o ? "Die Vektoren sind orthogonal." : "Die Vektoren sind nicht orthogonal.") };
    };
    return [ang(false), orth, ang(true)];
  })()
};

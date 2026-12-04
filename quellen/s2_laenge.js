/* 2) Länge von Vektoren (Betrag) und Abstand zweier Punkte */
const nv = arw("v"), bv = `|${nv}|`, nAB = arw("AB");
const P0 = [1, 1], P1 = [5, 4];
const fig2 = () => new Fig({ dim: 2, s: 34, ax: [[0, 6], [0, 5]] });
const sqSum = v => v.map(sq).join(" + ");
const sqVals = v => v.map(x => x * x).join(" + ");
const APP = {
  key: "vektor-laenge",
  steps: [
    { eyebrow: "Einstieg", title: "Wie lang ist der Pfeil?", dur: 9000, html: () => {
      const f = fig2().arrow(P0, P1, { col: COL.bl, d: .3, lab: "v", side: -1 });
      return say(`Der Vektor ${nv} = ${vec([4, 3])} ist ein Pfeil: 4 nach rechts, 3 nach oben.`, 0) + f.svg() +
        say(`Die Länge des Pfeils schreibt man ${bv} (sprich: „Betrag von v“).`, 1.6) +
        say("Messen ist ungenau. Deshalb rechnen wir die Länge aus.", 3); } },
    { eyebrow: "Idee", title: "Ein rechtwinkliges Dreieck", dur: 10000, html: () => {
      const f = fig2().arrow(P0, P1, { col: COL.bl, lab: "v", side: -1 })
        .path([P0, [5, 1]], { col: COL.r, w: 4, d: .4, draw: true }).text([3, 1], "4", { col: COL.r, dy: 20, d: 1 })
        .path([[5, 1], P1], { col: COL.gr, w: 4, d: 1.4, draw: true }).text([5, 2.5], "3", { col: COL.gr, dx: 14, d: 2 })
        .rangle([5, 1], [4, 1], [5, 2], { d: 2.4 });
      return say("Gehe 4 nach rechts und 3 nach oben. So entsteht ein rechtwinkliges Dreieck.", 0) + f.svg() +
        say(`Der Pfeil ${nv} ist die längste Seite, die Hypotenuse. Also hilft der Satz des Pythagoras.`, 3); } },
    { eyebrow: "Rechnen", title: "Satz des Pythagoras", dur: 11000, html: () =>
      say("Hypotenuse² = Kathete² + Kathete²", 0) +
      M(`${bv}² = <span class="k1">4</span>² + <span class="k3">3</span>² = 16 + 9 = 25`, .8, "box") +
      M(`${bv} = ${root("25")} = 5`, 2.2, "res") +
      say("Der Pfeil ist 5 Einheiten lang.", 3.2) +
      rule("In der Ebene", `${arw("v")} = ${vec(["v₁", "v₂"])} hat die Länge ${bv} = ${root("v₁² + v₂²")}`, 4.2) },
    { eyebrow: "Im Raum", title: "Eine Zahl mehr", dur: 13000, html: () => {
      const v = [2, 4, 4], O = [0, 0, 0];
      const f = new Fig({ dim: 3, s: 24, ax: [[-1, 3], [-1, 5], [-1, 5]] });
      const c = (a, b, c3) => [a, b, c3];
      const e = [[c(0, 0, 0), c(2, 0, 0)], [c(2, 0, 0), c(2, 4, 0)], [c(2, 4, 0), c(0, 4, 0)], [c(0, 4, 0), c(0, 0, 0)],
        [c(0, 0, 4), c(2, 0, 4)], [c(2, 0, 4), c(2, 4, 4)], [c(2, 4, 4), c(0, 4, 4)], [c(0, 4, 4), c(0, 0, 4)],
        [c(0, 0, 0), c(0, 0, 4)], [c(2, 0, 0), c(2, 0, 4)], [c(2, 4, 0), c(2, 4, 4)], [c(0, 4, 0), c(0, 4, 4)]];
      e.forEach(([p, q]) => f.path([p, q], { dash: "5 4", col: COL.ax, w: 1.4, d: .3 }));
      f.path([O, [2, 0, 0]], { col: COL.r, w: 4, d: .9, draw: true }).path([[2, 0, 0], [2, 4, 0]], { col: COL.gr, w: 4, d: 1.5, draw: true })
        .path([[2, 4, 0], v], { col: COL.a, w: 4, d: 2.1, draw: true }).arrow(O, v, { col: COL.bl, d: 2.8, lab: "v", side: -1 });
      return say(`Im Raum hat ${nv} drei Zahlen. Der Pfeil ist dann die Diagonale eines Quaders.`, 0) + M(`${nv} = ${vec(['<span class="k1">2</span>', '<span class="k3">4</span>', '<span class="ka">4</span>'])}`, .2) + f.svg() +
        M(`${bv} = ${root('<span class="k1">2</span>² + <span class="k3">4</span>² + <span class="ka">4</span>²')} = ${root("4 + 16 + 16")} = ${root("36")} = 6`, 3.6, "box") +
        rule("Im Raum", `${nv} = ${vec(["v₁", "v₂", "v₃"])} hat die Länge ${bv} = ${root("v₁² + v₂² + v₃²")}`, 4.8); } },
    { eyebrow: "Achtung", title: "Negative Zahlen quadrieren", dur: 11000, html: () => {
      const v = [2, -3, 6];
      return say(`Berechne die Länge von ${nv} = ${vec(v)}.`, 0) +
        M(`${bv} = ${root(sqSum(v))}`, .8, "box") + M(`= ${root(sqVals(v))}`, 1.8, "box") + M(`= ${root("49")} = 7`, 2.8, "res") +
        warn("Ein Quadrat ist nie negativ: (−3)² = (−3) · (−3) = 9. Im Taschenrechner Klammern setzen! −3² ohne Klammer ergibt −9.", 3.8); } },
    { eyebrow: "Runden", title: "Die Wurzel geht nicht immer auf", dur: 10000, html: () => {
      const v = [1, 2, 3];
      return say(`Berechne die Länge von ${nv} = ${vec(v)}.`, 0) +
        M(`${bv} = ${root(sqSum(v))} = ${root(sqVals(v))} = ${root("14")}`, .8, "box") +
        M(`${bv} ≈ 3,74`, 2.2, "res") +
        say("√14 ist keine ganze Zahl. Runde auf zwei Nachkommastellen: 3,7416… ≈ 3,74.", 3.2); } },
    { eyebrow: "Anwendung", title: "Abstand zweier Punkte", dur: 14000, html: () => {
      const Pa = [1, 2, -1], Pb = [3, -1, 5], d = sub(Pb, Pa);
      const f = new Fig({ dim: 3, s: 26, ax: [[-1, 3], [-2, 3], [-2, 5]] }).point(Pa, "A", { col: COL.a, dx: -10, dy: 16 }).point(Pb, "B", { col: COL.bl })
        .arrow(Pa, Pb, { col: COL.ink, d: .4, lab: "AB", side: 1 });
      return say(`Wie weit sind ${pt("A", Pa)} und ${pt("B", Pb)} voneinander entfernt? Der Abstand ist die Länge von ${nAB}.`, 0) +
        `<div class="signs ani"${A(.6)}><span class="on">Schritt 1: Vektor ${nAB}</span><span class="on">Schritt 2: Länge</span></div>` + f.svg("small") +
        M(`<span class="cm">Schritt 1:</span> ${nAB} = ${vec(Pb.map((b, i) => `${num(b)} − ${par(Pa[i])}`))} = ${vec(d)}`, 1.6, "box") +
        M(`<span class="cm">Schritt 2:</span> |${nAB}| = ${root(sqSum(d))} = ${root(sqVals(d))} = ${root("49")} = 7`, 3.2, "box") +
        say("A und B sind 7 Längeneinheiten voneinander entfernt.", 4.6); } },
    { eyebrow: "Zusammenfassung", title: "Das Wichtigste", dur: 12000, html: () =>
      rule("Länge eines Vektors", `${bv} = ${root("v₁² + v₂² + v₃²")}<ul><li>Jede Zahl quadrieren, addieren, Wurzel ziehen.</li><li>(−3)² = 9: Quadrate sind nie negativ.</li><li>Geht die Wurzel nicht auf: auf zwei Nachkommastellen runden.</li></ul>`, 0) +
      rule("Abstand zweier Punkte A und B", `<ol><li>${nAB} = B − A berechnen.</li><li>Die Länge |${nAB}| berechnen.</li></ol>`, 1) }
  ],
  exercises: [
    () => { const { v, L } = niceVec(9), s = L * L;
      return { title: "Länge eines Vektors", q: `Berechne die Länge des Vektors ${nv} = ${vec(v)}.`,
        steps: [
          { t: "Formel aufschreiben", say: "Jede Zahl quadrieren, addieren, dann die Wurzel ziehen.", m: M(`${bv} = ${root(sqSum(v))}`) },
          { t: "Quadrate ausrechnen und addieren", say: "Quadrate sind nie negativ.", m: M(`${sqSum(v)} = ${sqVals(v)} = ${B(s)}`),
            tips: [`${v.map(x => `${sq(x)} = ${x * x}`).join(", ")}`] },
          { t: "Wurzel ziehen", say: `Welche Zahl mal sich selbst ergibt ${s}?`, m: M(`${bv} = ${root(s)} = ${B(L)}`), tips: [`${L} · ${L} = ${s}`] }],
        done: M(`${bv} = ${L}`) }; },
    () => { const { v: d, L } = niceVec(8); const Pa = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], Pb = add(Pa, d); ensure(Pb.every(x => Math.abs(x) <= 9)); const s = L * L;
      return { title: "Abstand zweier Punkte", q: `Berechne den Abstand der Punkte ${pt("A", Pa)} und ${pt("B", Pb)}.`,
        steps: [
          { t: "Schritt 1: Vektor AB", say: "Spitze minus Fuß, Zeile für Zeile.", m: M(`${nAB} = ${vec(Pb.map((b, i) => `${num(b)} − ${par(Pa[i])}`))} = ${vecB(d)}`),
            tips: ["Rechne B − A.", `Obere Zeile: ${num(Pb[0])} − ${par(Pa[0])} = ${num(d[0])}`] },
          { t: "Schritt 2: Quadrate addieren", say: "Jetzt die Länge von AB berechnen.", m: M(`${sqSum(d)} = ${sqVals(d)} = ${B(s)}`), tips: [`${d.map(x => `${sq(x)} = ${x * x}`).join(", ")}`] },
          { t: "Schritt 3: Wurzel ziehen", m: M(`|${nAB}| = ${root(s)} = ${B(L)}`), tips: [`${L} · ${L} = ${s}`] }],
        done: M(`Der Abstand von A und B ist ${L}.`) }; },
    () => { const w = [nz(-6, 6), nz(-6, 6), rnd(-6, 6)], s = dot3(w, w); ensure(Math.sqrt(s) % 1 !== 0 && s <= 90); const l = Math.sqrt(s), nw = arw("w");
      return { title: "Länge mit Runden", q: `Berechne die Länge des Vektors ${nw} = ${vec(w)}. Runde auf zwei Nachkommastellen.`,
        steps: [
          { t: "Quadrate ausrechnen und addieren", say: "Quadrate sind nie negativ.", m: M(`${sqSum(w)} = ${sqVals(w)} = ${B(s)}`), tips: [`${w.map(x => `${sq(x)} = ${x * x}`).join(", ")}`] },
          { t: "Wurzel ziehen und runden", say: `Tippe √${s} in den Taschenrechner und runde auf zwei Stellen nach dem Komma.`,
            m: M(`|${nw}| = ${root(s)} ≈ ${B(Math.round(l * 100) / 100, { tol: .0051, w: 1, shown: dec(l) })}`), tips: [`√${s} = ${l.toFixed(5).replace(".", ",")}…`] }],
        done: M(`|${nw}| ≈ ${dec(l)}`) }; }
  ]
};

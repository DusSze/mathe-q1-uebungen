/* 1) Vektoren bestimmen: Verbindungsvektor AB = B − A ("Spitze minus Fuß") */
const nAB = arw("AB"), nBA = arw("BA"), nOA = arw("OA");
const A2 = [1, 1], B2 = [5, 4];
const fig2 = () => new Fig({ dim: 2, s: 34, ax: [[0, 6], [0, 5]] });
const diffVec = (P, Q, cP = "k2", cQ = "ka") => vec(P.map((b, i) => `<span class="${cP}">${num(b)}</span> − <span class="${cQ}">${par(Q[i])}</span>`));
const A3 = [2, 1, 1], B3 = [0, 4, 3];
const fig3 = () => new Fig({ dim: 3, s: 30, ax: [[-1, 3], [-1, 5], [-1, 4]] });

const APP = {
  key: "vektoren-bestimmen",
  steps: [
    { eyebrow: "Einstieg", title: "Ein Pfeil von A nach B", dur: 9000, html: () => {
      const f = fig2().point(A2, "A(1 | 1)", { col: COL.a, d: .2, dx: -8, dy: 18 }).point(B2, "B(5 | 4)", { col: COL.bl, d: .5 })
        .arrow(A2, B2, { col: COL.ink, d: 1.3, lab: "AB", side: -1 });
      return say("Gegeben sind zwei Punkte A und B.", 0) + f.svg() +
        say(`Ein <b>Vektor</b> ist ein Pfeil. Der Pfeil von A nach B heißt ${nAB} (sprich: „Vektor AB“).`, 1.6) +
        say(`A ist der <b class="ka">Fuß</b> (Anfang), B ist die <b class="k2">Spitze</b> (Ende).`, 3.2);
    } },
    { eyebrow: "In der Ebene", title: "Wie weit nach rechts? Wie weit nach oben?", dur: 11000, html: () => {
      const f = fig2().point(A2, "A", { col: COL.a, dx: -16, dy: 18 }).point(B2, "B", { col: COL.bl }).arrow(A2, B2, { col: COL.ink })
        .path([A2, [5, 1]], { col: COL.r, w: 4, d: .5, draw: true }).text([3, 1], "4 nach rechts", { col: COL.r, dy: 20, d: 1.2 })
        .path([[5, 1], B2], { col: COL.gr, w: 4, d: 2, draw: true }).text([5, 2.5], "3 nach oben", { col: COL.gr, dx: 12, anchor: "start", d: 2.7 });
      return say("Der Pfeil sagt dir, wie du von A nach B kommst.", 0) + f.svg() +
        M(`${nAB} = ${vec(['<span class="k1">4</span>', '<span class="k3">3</span>'])} <span class="cm">← nach rechts<br>← nach oben</span>`, 3.5, "box") +
        say("Die obere Zahl gehört zu x, die untere zu y.", 4.5);
    } },
    { eyebrow: "Rechnen statt zählen", title: "Spitze minus Fuß", dur: 11000, html: () =>
      say(`Zählen ist mühsam. Schneller geht es mit Rechnen: Du rechnest <b class="k2">Spitze</b> minus <b class="ka">Fuß</b>.`, 0) +
      M(grp(pt('<span class="ka">A</span>', A2), pt('<span class="k2">B</span>', B2)), .6) +
      M(`${nAB} = <span class="k2">B</span> − <span class="ka">A</span> = ${diffVec(B2, A2)}`, 1.4, "box") +
      M(`${nAB} = ${vec(sub(B2, A2))}`, 3, "res") +
      say("Das passt zum Zählen: 4 nach rechts, 3 nach oben.", 4) +
      rule("Merke", `${nAB} = B − A &nbsp; („Spitze minus Fuß“), Zeile für Zeile.`, 5) },
    { eyebrow: "Im Raum", title: "Drei Koordinaten, drei Zeilen", dur: 13000, html: () => {
      const f = fig3().walk(A3, { d: .2 }).walk(B3, { d: .2 }).point(A3, "A", { col: COL.a, d: .2, dx: -10, dy: -8 }).point(B3, "B", { col: COL.bl, d: .2 })
        .arrow(A3, B3, { col: COL.ink, d: 1, lab: "AB", side: -1 });
      return say(`Im Raum hat jeder Punkt drei Koordinaten: ${pt('<span class="ka">A</span>', A3)} und ${pt('<span class="k2">B</span>', B3)}. Du rechnest genauso, nur mit drei Zeilen.`, 0) +
        f.svg() +
        M(`${nAB} = ${diffVec(B3, A3)}`, 2.2, "box") +
        M(`${nAB} = ${vec(sub(B3, A3))}`, 3.6, "res") +
        say("Die gestrichelten Linien zeigen, wo die Punkte im Raum liegen.", 4.6);
    } },
    { eyebrow: "Achtung", title: "Minus minus gibt plus", dur: 12000, html: () => {
      const P = [3, -2, 1], Q = [1, 4, -3];
      return say(`Gegeben: ${pt('<span class="ka">A</span>', P)} und ${pt('<span class="k2">B</span>', Q)}. Setze negative Zahlen in Klammern.`, 0) +
        M(`${nAB} = ${diffVec(Q, P)}`, .8, "box") +
        M(`<span class="cm">Zeile 1:</span> 1 − 3 = −2`, 1.8) +
        M(`<span class="cm">Zeile 2:</span> 4 − (−2) = <span class="hl">4 + 2</span> = 6`, 2.8) +
        M(`<span class="cm">Zeile 3:</span> −3 − 1 = −4`, 3.8) +
        M(`${nAB} = ${vec(sub(Q, P))}`, 4.8, "res") +
        warn("Ein Minus vor einer negativen Zahl wird zu Plus: − (−2) = + 2.", 5.6);
    } },
    { eyebrow: "Umgekehrt", title: "Der Pfeil von B nach A", dur: 11000, html: () => {
      const f = fig2().point(A2, "A", { col: COL.a, dx: -16, dy: 18 }).point(B2, "B", { col: COL.bl })
        .arrow(A2, B2, { col: COL.ax, w: 2.2 })
        .arrow(B2, A2, { col: COL.b, d: .6, lab: "BA", side: -1, ld: 20 });
      return say(`Jetzt ist B der Fuß und A die Spitze. Also rechnest du A − B.`, 0) + f.svg() +
        M(`${nBA} = <span class="ka">A</span> − <span class="k2">B</span> = ${diffVec(A2, B2, "ka", "k2")} = ${vec(sub(A2, B2))}`, 2, "box") +
        say(`Vergleiche mit ${nAB} = ${vec(sub(B2, A2))}: Der Pfeil ist gleich lang, zeigt aber in die Gegenrichtung. Alle Vorzeichen drehen sich um.`, 3.4) +
        rule("Merke", `${nBA} = −${nAB}`, 5);
    } },
    { eyebrow: "Besonderer Vektor", title: "Der Ortsvektor", dur: 11000, html: () => {
      const P = [2, 3, 4], O = [0, 0, 0];
      const f = new Fig({ dim: 3, s: 28, ax: [[-1, 3], [-1, 4], [-1, 5]] }).point(O, "O", { dx: -16, dy: 18 }).walk(P, { d: .2 })
        .point(P, "A(2 | 3 | 4)", { col: COL.a, d: .2 }).arrow(O, P, { col: COL.g, d: 1, lab: "OA", side: 1 });
      return say(`Der Pfeil vom Ursprung O(0 | 0 | 0) zu einem Punkt A heißt <b>Ortsvektor</b> von A.`, 0) + f.svg() +
        M(`${nOA} = A − O = ${vec(P.map(x => `${x} − 0`))} = ${vec(P)}`, 2.2, "box") +
        say("Der Ortsvektor hat also genau die Koordinaten des Punktes.", 3.6);
    } },
    { eyebrow: "Zusammenfassung", title: "Das Wichtigste", dur: 12000, html: () =>
      rule("Vektor zwischen zwei Punkten", `<ul><li>${nAB} = B − A („Spitze minus Fuß“), Zeile für Zeile.</li><li>Negative Zahlen in Klammern: − (−2) = + 2.</li></ul>`, 0) +
      rule("Gegenrichtung", `<ul><li>${nBA} = A − B = −${nAB}</li></ul>`, .8) +
      rule("Ortsvektor", `<ul><li>${nOA} hat dieselben Zahlen wie der Punkt A.</li></ul>`, 1.6) },
    { eyebrow: "Probier es selbst", title: "Drei Aufgaben zum Üben", quiz: true }
  ],
  makeTasks() {
    const one = (nF, nS, F, S, extraTip) => {
      const r = sub(S, F), nv = arw(nF + nS);
      return {
        q: `Gegeben sind ${pt(nF, F)} und ${pt(nS, S)}. Bestimme den Vektor ${nv}.`,
        lines: [["Rechne Spitze minus Fuß, Zeile für Zeile.", `${nv} = ${vecB(r)}`]],
        tips: [`Bei ${nv} ist ${nF} der Fuß und ${nS} die Spitze. Rechne ${nS} − ${nF}.`,
          `${nv} = ${vec(S.map((b, i) => `${num(b)} − ${par(F[i])}`))}`,
          extraTip || `Rechne jede Zeile einzeln aus. Erste Zeile: ${num(S[0])} − ${par(F[0])} = ${num(r[0])}.`],
        sol: M(`${nv} = ${nS} − ${nF} = ${vec(S.map((b, i) => `${num(b)} − ${par(F[i])}`))} = ${vec(r)}`),
        done: `${nv} = (${r.map(num).join(" | ")})`
      };
    };
    const t1 = tryGen(() => { const F = [rnd(0, 5), rnd(0, 5), rnd(0, 5)], S = [rnd(0, 6), rnd(0, 6), rnd(0, 6)]; const r = sub(S, F); ensure(r.filter(x => x).length === 3 && r.some(x => x < 0)); return one("A", "B", F, S); });
    const t2 = tryGen(() => { const F = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)], S = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; const r = sub(S, F); ensure(r.every(x => x) && F.filter(x => x < 0).length >= 2); const i = F.findIndex(x => x < 0);
      return one("C", "D", F, S, `Minus minus gibt plus: ${num(S[i])} − ${par(F[i])} = ${num(S[i])} + ${-F[i]} = ${num(r[i])}.`); });
    const t3 = tryGen(() => { const P = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)], Q = [rnd(-4, 5), rnd(-4, 5), rnd(-4, 5)]; ensure(sub(P, Q).every(x => x) && Q.some(x => x < 0));
      const t = one("Q", "P", Q, P); t.q = `Gegeben sind ${pt("P", P)} und ${pt("Q", Q)}. Bestimme den Vektor ${arw("QP")}. Achtung: Er zeigt von Q nach P.`; return t; });
    return [t1, t2, t3];
  }
};

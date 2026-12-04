/* 4) Gerade aus zwei Punkten: Stützvektor p = OA, Richtungsvektor u = AB, g: x = p + t·u */
const np = arw("p"), nu = arw("u"), nAB = arw("AB"), nOA = arw("OA");
const A0 = [2, 1, 3], B0 = [1, 3, 2], u0 = sub(B0, A0);
const fig = () => new Fig({ dim: 3, s: 30, ax: [[-1, 4], [-2, 6], [-1, 5]] });
const gEq = (p, u, par = vt) => `g: ${xv} = ${vec(p)} + ${par} · ${vec(u)}`;
const diffVec = (S, F) => vec(S.map((b, i) => `${num(b)} − ${par(F[i])}`));
const ptOn = (p, u, t) => add(p, mul(t, u));
const APP = {
  key: "gerade-aufstellen",
  steps: [
    { eyebrow: "Einstieg", title: "Zwei Punkte, eine Gerade", dur: 10000, html: () => {
      const f = fig().walk(A0).walk(B0).point(A0, "A", { col: COL.a, dx: -10, dy: -10 }).point(B0, "B", { col: COL.bl })
        .line(A0, u0, -1.5, 2.5, { d: 1, lab: "g" });
      return say(`Gegeben sind zwei Punkte ${pt("A", A0)} und ${pt("B", B0)}.`, 0) + f.svg() +
        say("Durch zwei Punkte geht genau eine Gerade g. Wir beschreiben g mit einer Gleichung.", 2); } },
    { eyebrow: "Schritt 1", title: "Der Stützvektor", dur: 11000, html: () => {
      const f = fig().line(A0, u0, -1.5, 2.5, { lab: "g", col: COL.ax }).point(A0, "A", { col: COL.a, dx: -10, dy: -10 }).point(B0, "B", { col: COL.bl })
        .point([0, 0, 0], "O", { dx: -16, dy: 16 }).arrow([0, 0, 0], A0, { col: COL.g, d: .8, lab: "p", side: 1 });
      return say("Du brauchst einen Startpunkt auf g. Nimm A als <b>Stützpunkt</b>.", 0) + f.svg() +
        say(`Der Pfeil vom Ursprung O zu A ist der <b>Stützvektor</b> ${np}. Er ist der Ortsvektor von A.`, 2) +
        M(`${np} = ${nOA} = ${vec(A0)}`, 3.2, "res"); } },
    { eyebrow: "Schritt 2", title: "Der Richtungsvektor", dur: 12000, html: () => {
      const f = fig().line(A0, u0, -1.5, 2.5, { lab: "g", col: COL.ax }).point([0, 0, 0], "O", { dx: -16, dy: 16 }).arrow([0, 0, 0], A0, { col: COL.g, lab: "p", side: 1 })
        .point(A0, "A", { col: COL.a, dx: -10, dy: -10 }).point(B0, "B", { col: COL.bl }).arrow(A0, B0, { col: COL.r, w: 3.8, d: .8, lab: "u", side: -1 });
      return say("Jetzt brauchst du die Richtung von g. Sie zeigt von A nach B.", 0) + f.svg() +
        say(`Der <b>Richtungsvektor</b> ${nu} ist der Vektor ${nAB}: Spitze minus Fuß.`, 2) +
        M(`${nu} = ${nAB} = B − A = ${diffVec(B0, A0)} = ${vec(u0)}`, 3.2, "res"); } },
    { eyebrow: "Schritt 3", title: "Die Geradengleichung", dur: 11000, html: () =>
      rule("Geradengleichung in Parameterform", M(`g: ${xv} = ${np} + ${vt} · ${nu}`), 0) +
      say("Setze den Stützvektor und den Richtungsvektor ein.", .9) +
      M(gEq(A0, u0), 1.8, "res") +
      say(`${vt} heißt <b>Parameter</b>. Für ${vt} darfst du jede Zahl einsetzen.`, 3) },
    { eyebrow: "Was macht t?", title: "Jede Zahl für t gibt einen Punkt auf g", dur: 15000, html: () => {
      const f = fig().line(A0, u0, -1.5, 2.5, { lab: "g", col: COL.ax }).arrow([0, 0, 0], A0, { col: COL.g, lab: "p", side: 1 });
      [[0, .3], [1, 1.3], [2, 2.3], [-1, 3.3]].forEach(([t, d]) => f.point(ptOn(A0, u0, t), `t = ${num(t)}`, { col: COL.r, d, dx: t === -1 ? -10 : 9, dy: t === -1 ? 18 : -9, fs: 13 }));
      const T = (t, d) => M(`${vt} = ${num(t)}: &nbsp; ${vec(A0)} + ${par(t)} · ${vec(u0)} = ${vec(ptOn(A0, u0, t))}`, d, "box");
      return say(`Bei ${vt} = 0 bist du in A, bei ${vt} = 1 in B. Mit ${vt} = 2 gehst du zweimal ${nu} weit, mit ${vt} = −1 in die Gegenrichtung.`, 0) + f.svg() +
        T(2, 2.6) + T(-1, 3.6); } },
    { eyebrow: "Zusammenfassung", title: "Gerade durch A und B", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Stützvektor: ${np} = ${nOA} (Koordinaten von A)</li><li>Richtungsvektor: ${nu} = ${nAB} = B − A</li><li>Einsetzen: g: ${xv} = ${np} + ${vt} · ${nu}</li></ol>`, 0) +
      rule("Gut zu wissen", "Du könntest auch B als Stützpunkt nehmen. Dann sieht die Gleichung anders aus, beschreibt aber dieselbe Gerade. In den Aufgaben nimmst du immer den ersten Punkt als Stützpunkt.", 1) },
    { eyebrow: "Probier es selbst", title: "Drei Aufgaben zum Üben", quiz: true }
  ],
  makeTasks() {
    const base = (nF, nS, F, S) => {
      const u = sub(S, F), nv = arw(nF + nS);
      return { u, nv,
        lines: [[`Stützvektor (Ortsvektor von ${nF})`, `${np} = ${vecB(F)}`], [`Richtungsvektor ${nv} = ${nS} − ${nF}`, `${nu} = ${vecB(u)}`]],
        tips: [`Der Stützvektor hat dieselben Zahlen wie der Punkt ${nF}.`, `Richtungsvektor: Spitze minus Fuß: ${nu} = ${diffVec(S, F)}`, `Danach einsetzen: g: x = ${np} + t · ${nu}.`],
        sol: M(`${np} = ${arw("O" + nF)} = ${vec(F)}`) + M(`${nu} = ${nv} = ${diffVec(S, F)} = ${vec(u)}`) + M(gEq(F, u), null, "res"),
        done: `g: x = (${F.map(num).join(" | ")}) + t · (${u.map(num).join(" | ")})` };
    };
    const mk = (nF, nS, lo, hi, neg) => tryGen(() => { const F = [rnd(lo, hi), rnd(lo, hi), rnd(lo, hi)], S = [rnd(lo, hi), rnd(lo, hi), rnd(lo, hi)]; const u = sub(S, F);
      ensure(u.filter(x => x).length >= 2 && (!neg || F.some(x => x < 0))); const t = base(nF, nS, F, S);
      t.q = `Stelle eine Gleichung der Geraden g durch ${pt(nF, F)} und ${pt(nS, S)} auf. Nimm ${nF} als Stützpunkt.`; return t; });
    const F3 = tryGen(() => { const F = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], S = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], u = sub(S, F), k = pick([2, -1, 3, -2]), Q = ptOn(F, u, k);
      ensure(u.filter(x => x).length >= 2 && Q.every(x => Math.abs(x) <= 12)); return { F, S, u, k, Q }; });
    const { F, S, u, k, Q } = F3;
    const T3 = { q: `Die Gerade g geht durch ${pt("P", F)} und ${pt("Q", S)}, mit P als Stützpunkt. Bestimme den Richtungsvektor und den Punkt von g, den du für ${vt} = ${num(k)} erhältst.`,
      lines: [["Richtungsvektor (Spitze minus Fuß)", `${nu} = ${arw("PQ")} = ${vecB(u)}`], [`Punkt für ${vt} = ${num(k)}`, `${vec(F)} + ${par(k)} · ${nu} = ${vecB(Q)}`]],
      tips: [`${nu} = Q − P = ${diffVec(S, F)}`, `Rechne zuerst ${par(k)} · ${nu} = ${vec(mul(k, u))}.`, `Dann addierst du den Stützvektor Zeile für Zeile: ${F.map((x, i) => `${num(x)} + ${par(k * u[i])}`).join(", ")}.`],
      sol: M(`${nu} = ${arw("PQ")} = ${diffVec(S, F)} = ${vec(u)}`) + M(gEq(F, u)) + M(`${vt} = ${num(k)}: &nbsp; ${vec(F)} + ${par(k)} · ${vec(u)} = ${vec(F)} + ${vec(mul(k, u))} = ${vec(Q)}`, null, "res"),
      done: `Der Punkt ist (${Q.map(num).join(" | ")}).` };
    return [mk("A", "B", 0, 5, false), mk("C", "D", -4, 4, true), T3];
  }
};

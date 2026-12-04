/* 5) Punktprobe Punkt – Gerade: Gleichsetzen, LGS mit t, jede Zeile nach t auflösen, vergleichen */
const np = arw("p"), nu = arw("u");
const L3 = ["I", "II", "III"];
const gEq = (p, u) => `g: ${xv} = ${vec(p)} + ${vt} · ${vec(u)}`;
/* LGS-Blöcke der Punktprobe; d = Verzögerung der Zeilen, od = Verzögerung der Umformungen (null = statisch, false = ohne Umformung) */
function pp(p, u, R) {
  const c = R.map((x, i) => x - p[i]), ts = c.map((x, i) => u[i] === 0 ? null : rat(x, u[i]));
  const row1 = i => expr([[p[i], ""], [u[i], vt]]);
  return { c, ts,
    b1: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: row1(i), rhs: num(R[i]), op: od !== false && p[i] !== 0 ? opAdd(-p[i]) : "", opd: od, d }))),
    b2: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: u[i] === 0 ? "0" : term(u[i], vt, true), rhs: num(c[i]), cls: p[i] !== 0 ? "chg" : "", op: od !== false && u[i] !== 1 && u[i] !== 0 ? ": " + par(u[i]) : "", opd: od, d }))),
    b3: d => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: u[i] === 0 ? "0" : vt, rhs: u[i] === 0 ? num(c[i]) : fr(ts[i]), cls: u[i] !== 1 && u[i] !== 0 ? "fin" : "", d })))
  };
}
const p0 = [2, 1, 0], u0 = [-1, 2, 1], R0 = add(p0, mul(2, u0)), C0 = [0, 5, 4];
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 30, ax: [[-1, 3], [-1, 6], [-1, 5]] }).line(p0, u0, -.8, 3, { lab: "g" });
  if (o.R !== false) f.point(R0, "R", { col: COL.bl, d: o.dR, dx: 8, dy: 18 });
  if (o.C) f.point(C0, "C", { col: COL.r, d: o.dC });
  return f.svg();
};
const vecEq = (p, u, R) => `${vec(p)} + ${vt} · ${vec(u)} = ${vec(R)}`;
const APP = {
  key: "punktprobe-gerade",
  steps: [
    { eyebrow: "Einstieg", title: "Liegt der Punkt auf der Geraden?", dur: 10000, html: () =>
      M(grp(gEq(p0, u0), pt("R", R0)), 0, "box") + fig({ C: true, dR: .8, dC: 1.4 }) +
      say("Im Bild sieht man es nicht sicher: Ein Punkt kann vor oder hinter der Geraden liegen. Deshalb rechnen wir.", 2.2) },
    { eyebrow: "Schritt 1", title: "Gleichsetzen", dur: 10000, html: () =>
      say(`R liegt auf g, wenn es eine Zahl ${vt} gibt, mit der die Geradengleichung genau den Punkt R ergibt.`, 0) +
      say("Setze die Gleichung von g mit dem Ortsvektor von R gleich.", 1.2) +
      M(vecEq(p0, u0, R0), 2.2, "box") },
    { eyebrow: "Schritt 2", title: "LGS aufstellen", dur: 11000, html: () => {
      const s = pp(p0, u0, R0);
      return M(vecEq(p0, u0, R0), null, "box") + say("Schreibe die Vektorgleichung Zeile für Zeile als LGS auf.", .3) + sheet(s.b1(1.2, false)) +
        say(`Zeile I: obere Zahlen, Zeile II: mittlere Zahlen, Zeile III: untere Zahlen. Steht vorne eine 0, fällt sie weg.`, 2.4); } },
    { eyebrow: "Schritt 3", title: "Ordnen: Zahlen nach rechts", dur: 12000, html: () => {
      const s = pp(p0, u0, R0);
      return say(`Bringe die Zahl ohne ${vt} auf die rechte Seite. Die Umformung steht rechts hinter dem Strich.`, 0) +
        sheet(s.b1(null, .9), s.b2(2.4, false)) + say("Unten steht das neue, vollständige LGS. Geänderte Zeilen sind grün.", 3.4); } },
    { eyebrow: "Schritt 4", title: `Jede Zeile nach t auflösen`, dur: 12000, html: () => {
      const s = pp(p0, u0, R0);
      return say(`Teile jede Zeile durch die Zahl vor ${vt}.`, 0) + sheet(s.b1(null), s.b2(null, .9), s.b3(2.4)) +
        say("Minus durch Minus gibt Plus.", 3.4); } },
    { eyebrow: "Schritt 5", title: "Vergleichen", dur: 11000, html: () =>
      say(`Vergleiche die drei Werte für ${vt}: I: ${vt} = 2, II: ${vt} = 2, III: ${vt} = 2.`, 0) +
      verdict("ok", `Alle drei Werte sind gleich. <b>R liegt auf g</b> (bei ${vt} = 2).`, 1.2) + fig({ dR: 2 }) +
      M(`Probe: ${vec(p0)} + 2 · ${vec(u0)} = ${vec(R0)} ✓`, 2.8) },
    { eyebrow: "Zweites Beispiel", title: "Liegt C auf g?", dur: 15000, html: () => {
      const s = pp(p0, u0, C0);
      return M(grp(gEq(p0, u0), pt("C", C0)), 0, "box") + sheet(s.b1(.6, 1.4), s.b2(2.2, 3), s.b3(3.8)) +
        verdict("no", `I und II ergeben ${vt} = 2, aber III ergibt ${vt} = 4. Das ist ein Widerspruch. <b>C liegt nicht auf g.</b>`, 5) + fig({ C: true, R: false, dC: 6 }); } },
    { eyebrow: "Sonderfall", title: "Eine 0 im Richtungsvektor", dur: 13000, html: () => {
      const p = [1, 3, 2], u = [2, 0, -1], R = [5, 3, 0], s = pp(p, u, R);
      return M(grp(gEq(p, u), pt("R", R)), 0, "box") + sheet(s.b1(.6, 1.4), s.b2(2.2, 3), s.b3(3.8)) +
        say(`In Zeile II steht 0 = 0. Das ist immer wahr und sagt nichts über ${vt}. Entscheidend sind I und III: beide ${vt} = 2.`, 4.8) +
        verdict("ok", `R liegt auf g. Wäre in II eine falsche Aussage (z. B. 0 = 1), läge R nicht auf g.`, 6); } },
    { eyebrow: "Zusammenfassung", title: "Punktprobe in fünf Schritten", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Gleichung von g mit dem Punkt gleichsetzen.</li><li>LGS mit I, II, III aufstellen.</li><li>Ordnen: Zahlen nach rechts.</li><li>Jede Zeile nach ${vt} auflösen.</li><li>Vergleichen: Immer dasselbe ${vt} ⇒ Punkt liegt auf g. Verschiedene Werte ⇒ Punkt liegt nicht auf g.</li></ol>`, 0) },
    { eyebrow: "Probier es selbst", title: "Drei Aufgaben zum Üben", quiz: true }
  ],
  makeTasks() {
    const names = shuffle(["R", "C", "D", "K"]), ons = shuffle([true, false, Math.random() < .5]);
    return ons.map((on, k) => tryGen(() => {
      const p = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], u = [nz(-3, 3), nz(-3, 3), nz(-3, 3)], t0 = nz(-3, 3);
      const R = add(p, mul(t0, u));
      if (!on) { const j = rnd(0, 2); R[j] += nz(-2, 2) * u[j]; }
      ensure(R.every(x => Math.abs(x) <= 12) && p.some(x => x));
      const s = pp(p, u, R), n = names[k];
      const OPT = [`${n} liegt auf g`, `${n} liegt nicht auf g`];
      return { q: `Prüfe, ob der Punkt ${pt(n, R)} auf der Geraden g liegt. &nbsp; ${gEq(p, u)}`,
        lines: [[`Löse jede Zeile des LGS nach ${vt} auf.`, `I: ${vt} = ${B(s.ts[0][0] / s.ts[0][1])} &nbsp; II: ${vt} = ${B(s.ts[1][0] / s.ts[1][1])} &nbsp; III: ${vt} = ${B(s.ts[2][0] / s.ts[2][1])}`],
          ["Vergleiche und entscheide.", SEL(OPT[on ? 0 : 1], OPT)]],
        tips: [`Setze gleich: ${vecEq(p, u, R)}. Schreibe das als LGS mit I, II, III.`,
          `Ordnen: ${[0, 1, 2].map(i => `${L3[i]}: ${term(u[i], vt, true)} = ${num(s.c[i])}`).join(", &nbsp; ")}`,
          `Teile durch die Zahl vor ${vt}. Gleiche Werte ⇒ liegt auf g, verschiedene ⇒ liegt nicht auf g.`],
        sol: M(vecEq(p, u, R)) + sheet(s.b1(null), s.b2(null), s.b3(null)) +
          verdict(on ? "ok" : "no", on ? `Alle Werte sind gleich (${vt} = ${num(t0)}). ${n} liegt auf g.` : `Die Werte für ${vt} sind nicht alle gleich. Widerspruch: ${n} liegt nicht auf g.`),
        done: on ? `${n} liegt auf g.` : `${n} liegt nicht auf g.` };
    }));
  }
};

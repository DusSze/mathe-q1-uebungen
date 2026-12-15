/* 5) Punktprobe Punkt – Gerade: Gleichsetzen, LGS mit t, t aus einer Zeile berechnen, in alle anderen Zeilen einsetzen */
const np = arw("p"), nu = arw("u");
const L3 = ["I", "II", "III"];
const gEq = (p, u) => `g: ${xv} = ${vec(p, "ka")} + ${vt} · ${vec(u, "k2")}`;
/* LGS-Blöcke der Punktprobe; d = Verzögerung der Zeilen, od = Verzögerung der Umformungen (null = statisch, false = ohne Umformung) */
function pp(p, u, R) {
  const c = R.map((x, i) => x - p[i]), ts = c.map((x, i) => u[i] === 0 ? null : rat(x, u[i]));
  const row1 = i => expr([[p[i], ""], [u[i], vt]]);
  return { c, ts,
    b1: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: row1(i), rhs: num(R[i]), op: od !== false && p[i] !== 0 ? opAdd(-p[i]) : "", opd: od, d }))),
    b2: (d, od, bx) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: u[i] === 0 ? "0" : term(u[i], vt, true), rhs: bx && p[i] !== 0 ? B(c[i]) : num(c[i]), cls: p[i] !== 0 ? "chg" : "", op: od !== false && u[i] !== 1 && u[i] !== 0 ? ": " + par(u[i]) : "", opd: od, d }))),
    b3: (d, bx) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: u[i] === 0 ? "0" : vt, rhs: u[i] === 0 ? num(c[i]) : bx && u[i] !== 1 ? B(ts[i][0] / ts[i][1], { shown: fr(ts[i]) }) : fr(ts[i]), cls: u[i] !== 1 && u[i] !== 0 ? "fin" : "", d })))
  };
}
const p0 = [2, 1, 0], u0 = [-1, 2, 1], R0 = add(p0, mul(2, u0)), C0 = [0, 5, 4];
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 30, ax: [[-1, 3], [-1, 6], [-1, 5]] }).line(p0, u0, -.8, 3, { lab: "g" });
  if (o.R !== false) f.point(R0, "R", { col: COL.bl, d: o.dR, dx: 8, dy: 18 });
  if (o.C) f.point(C0, "C", { col: COL.r, d: o.dC });
  return f.svg();
};
const vecEq = (p, u, R) => `${vec(p, "ka")} + ${vt} · ${vec(u, "k2")} = ${vec(R, "kg")}`;
/* Punktprobe Punkt – Gerade: Parameter aus EINER Zeile bestimmen, dann in ALLE anderen Zeilen einsetzen und prüfen
   p + par·u = R; V = Parameter (vt oder vr); colR = Klasse für R */
function ppOne(p, u, R, V, colR = "") {
  const j = [0, 1, 2].find(i => u[i] !== 0), c = R.map((x, i) => x - p[i]), t0 = rat(c[j], u[j]), tT = t0[1] === 1 ? par(t0[0]) : `(${fr(t0)})`;
  const oth = [0, 1, 2].filter(i => i !== j);
  const val = i => rat(p[i] * t0[1] + u[i] * t0[0], t0[1]), ok = i => { const q = val(i); return q[0] === R[i] * q[1]; };
  const Rc = i => colR ? `<span class="${colR}">${num(R[i])}</span>` : num(R[i]);
  const lhsC = i => !colR ? expr([[p[i], ""], [u[i], V]]) : u[i] === 0 ? `<span class="ka">${num(p[i])}</span>` : p[i] === 0 ? `<span class="k2">${term(u[i], V, true)}</span>` :
    `<span class="ka">${num(p[i])}</span> ${u[i] < 0 ? "−" : "+"} <span class="k2">${term(Math.abs(u[i]), V, true)}</span>`;
  const raw = i => ({ l: L3[i], lhs: lhsC(i), rhs: Rc(i) });
  return { j, t0, tT, oth, same: oth.every(ok), ok, val,
    b1: (d) => lgs([0, 1, 2].map(i => Object.assign(raw(i), { d }))),
    bJ: (d, bx) => { const rows = [Object.assign(raw(j), { op: p[j] ? opAdd(-p[j]) : (u[j] !== 1 ? ": " + par(u[j]) : ""), opd: d })];
      if (p[j]) rows.push({ l: "⇔", lhs: term(u[j], V, true), rhs: num(c[j]), op: u[j] !== 1 ? ": " + par(u[j]) : "", opd: d, cls: "chg" });
      if (u[j] !== 1) rows.push({ l: "⇔", lhs: V, rhs: bx ? B(t0[0] / t0[1], { shown: fr(t0) }) : fr(t0), cls: "fin" });
      else rows[rows.length - 1].cls = "fin";
      return lgs(rows.map(r => Object.assign({ d }, r)), { head: `Aus Zeile ${L3[j]}:`, d }); },
    bIns: (d, d2, bx) => lgs(oth.flatMap(i => { const q = val(i);
      return [{ l: L3[i], lhs: colR ? (p[i] ? `<span class="ka">${num(p[i])}</span> + ` : "") + `<span class="k2">${par(u[i])}</span> · ` + tT : (p[i] ? num(p[i]) + " + " : "") + par(u[i]) + " · " + tT, rhs: Rc(i), d },
        { l: "⇔", lhs: bx ? B(q[0] / q[1], { shown: fr(q) }) : fr(q), rhs: Rc(i), eq: bx ? "=?" : ok(i) ? "=" : "≠", cls: bx ? "" : ok(i) ? "fin" : "chg", d: d2 }]; }),
      { head: `Setze ${V} = ${fr(t0)} in ${oth.map(i => L3[i]).join(" und ")} ein:`, d }) };
}
const APP = {
  key: "punktprobe-gerade",
  steps: [
    { eyebrow: "Einstieg", title: "Liegt der Punkt auf der Geraden?", dur: 10000, html: () =>
      M(grp(gEq(p0, u0), `<span class="kg">${pt("R", R0)}</span>`), 0, "box") + fig({ C: true, dR: .8, dC: 1.4 }) +
      say("Im Bild sieht man es nicht sicher: Ein Punkt kann vor oder hinter der Geraden liegen. Deshalb rechnen wir.", 2.2) },
    { eyebrow: "Schritt 1", title: "Gleichsetzen", dur: 10000, html: () =>
      say(`R liegt auf g, wenn es eine Zahl ${vt} gibt, mit der die Geradengleichung genau den Punkt R ergibt.`, 0) +
      say("Setze die Gleichung von g mit dem Ortsvektor von R gleich.", 1.2) +
      M(vecEq(p0, u0, R0), 2.2, "box") },
    { eyebrow: "Schritt 2", title: "LGS aufstellen", dur: 11000, html: () => {
      const P = ppOne(p0, u0, R0, vt, "kg");
      return M(vecEq(p0, u0, R0), null, "box") + say("Schreibe die Vektorgleichung Zeile für Zeile als LGS auf.", .3) + sheet(P.b1(1.2)) +
        say(`Woher kommen die Zahlen? <span class="ka">Orange</span>: Stützvektor von g. <span class="k2">Blau</span>: Richtungsvektor von g. <span class="kg">Türkis</span>: der Punkt R. Zeile I: obere Zahlen, II: mittlere, III: untere. Steht vorne eine 0, fällt sie weg.`, 2.4); } },
    { eyebrow: "Schritt 3", title: "t aus einer Zeile berechnen", dur: 12000, html: () => {
      const P = ppOne(p0, u0, R0, vt, "kg");
      return say(`Nimm eine Zeile, hier Zeile I, und löse sie nach ${vt} auf. Die Umformung steht rechts hinter dem Strich.`, 0) +
        sheet(P.b1(null), P.bJ(1)); } },
    { eyebrow: "Schritt 4", title: "t in alle anderen Zeilen einsetzen", dur: 13000, html: () => {
      const P = ppOne(p0, u0, R0, vt, "kg");
      return say(`Setze ${vt} = ${fr(P.t0)} in II und III ein. Es muss überall dasselbe herauskommen wie rechts.`, 0) +
        sheet(P.bJ(null), P.bIns(1, 2)) +
        verdict("ok", `Überall wahre Aussagen. <b>R liegt auf g</b> (bei ${vt} = ${fr(P.t0)}).`, 3.2) + fig({ dR: 3.6 }); } },
    { eyebrow: "Zweites Beispiel", title: "Liegt C auf g?", dur: 15000, html: () => {
      const P = ppOne(p0, u0, C0, vt, "kg");
      return M(grp(gEq(p0, u0), `<span class="kg">${pt("C", C0)}</span>`), 0, "box") + sheet(P.b1(.6), P.bJ(1.6), P.bIns(2.8, 3.6)) +
        verdict("no", `${vt} = ${fr(P.t0)} aus Zeile I passt nicht in Zeile III (falsche Aussage). <b>C liegt nicht auf g.</b>`, 4.8) + fig({ C: true, R: false, dC: 5.6 }); } },
    { eyebrow: "Sonderfall", title: "Eine 0 im Richtungsvektor", dur: 14000, html: () => {
      const p = [1, 3, 2], u = [2, 0, -1], R = [5, 3, 0], P = ppOne(p, u, R, vt, "kg");
      return M(grp(gEq(p, u), `<span class="kg">${pt("R", R)}</span>`), 0, "box") + sheet(P.b1(.6), P.bJ(1.6), P.bIns(2.8, 3.6)) +
        say(`In Zeile II steht 0 · ${vt}, da ist es egal, welches ${vt} man einsetzt. Wichtig ist nur: Es muss eine wahre Aussage herauskommen.`, 4.8) +
        verdict("ok", `Überall wahre Aussagen. R liegt auf g.`, 6); } },
    { eyebrow: "Zusammenfassung", title: "Punktprobe in fünf Schritten", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Gleichung von g mit dem Punkt gleichsetzen.</li><li>LGS mit I, II, III aufstellen.</li><li>Aus einer Zeile ${vt} berechnen.</li><li>${vt} in alle anderen Zeilen einsetzen.</li><li>Überall wahre Aussagen ⇒ Punkt liegt auf g. Eine falsche Aussage ⇒ Punkt liegt nicht auf g.</li></ol>`, 0) }
  ],
  exercises: (() => {
    const names = ["R", "C", "D", "K"]; let flip = Math.random() < .5;
    const gen = () => {
      const on = (flip = !flip), n = pick(names);
      const p = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], u = [nz(-3, 3), nz(-3, 3), nz(-3, 3)], t0 = nz(-3, 3);
      const R = add(p, mul(t0, u));
      if (!on) { const j = rnd(1, 2); R[j] += nz(-2, 2) * u[j]; }
      ensure(R.every(x => Math.abs(x) <= 12) && p.some(x => x) && u.some(x => x !== 1));
      const P = ppOne(p, u, R, vt, "kg"); ensure(P.same === on);
      return { title: `Liegt ${n} auf g?`, q: `Prüfe, ob der Punkt ${pt(n, R)} auf der Geraden g liegt.<div class="m">${gEq(p, u)}</div>`,
        steps: [
          { t: "Schritt 1: Gleichsetzen", say: `Setze die Gleichung von g mit dem Ortsvektor von ${n} gleich.`, m: M(vecEq(p, u, R)) },
          { t: "Schritt 2: LGS aufstellen", say: "Schreibe die Vektorgleichung Zeile für Zeile als LGS auf.", m: sheet(P.b1(null)) },
          { t: `Schritt 3: ${vt} aus Zeile ${L3[P.j]}`, say: `Löse Zeile ${L3[P.j]} nach ${vt} auf. Brüche schreibst du so: 7/3.`, m: sheet(P.bJ(null, true)),
            tips: ["Erst die Zahl ohne t nach rechts bringen, dann durch die Zahl vor t teilen.", `${vt} = (${num(R[P.j])} ${opAdd(-p[P.j])}) : ${par(u[P.j])}`] },
          { t: `Schritt 4: ${vt} in die anderen Zeilen einsetzen`, say: `Setze ${vt} = ${fr(P.t0)} in ${P.oth.map(i => L3[i]).join(" und ")} ein. Rechne die linke Seite aus.`, m: sheet(P.bIns(null, null, true)),
            tips: ["Erst mal rechnen, dann plus. Negative Zahlen in Klammern."] },
          { t: "Schritt 5: Entscheiden", say: "Kommt in allen Zeilen dasselbe heraus wie rechts?",
            choice: { opts: [`Ja, überall wahre Aussagen ⇒ ${n} liegt auf g`, `Nein, eine falsche Aussage ⇒ ${n} liegt nicht auf g`], ans: on ? 0 : 1, cls: on ? "ok" : "no" } }],
        done: M(on ? `${n} liegt auf g (mit ${vt} = ${num(t0)}).` : `${n} liegt nicht auf g.`) };
    };
    return [gen, gen, gen];
  })()
};

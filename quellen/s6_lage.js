/* 6) Lagebeziehung zweier Geraden: Vielfache? (v = k·u farbig) → Punktprobe (Parameter aus einer Zeile, in alle anderen einsetzen) bzw. LGS mit r und s */
const nu = arw("u"), nv = arw("v"), nq = arw("q");
const L3 = ["I", "II", "III"];
/* Farben: u (Richtung g) blau, v (Richtung h) lila, q (Stützvektor h, Punkt Q) türkis */
const gEq = (p, u, o = {}) => `g: ${xv} = ${o.all ? `${vec(p, "ka")} + ${vr} · ${vec(u, "k2")}` : `${vec(p)} + ${vr} · ${vec(u, o.u ? "k2" : "")}`}`;
const hEq = (q, v, o = {}) => `h: ${xv} = ${o.q ? `<span class="hl">${vec(q, "kg")}</span>` : vec(q)} + ${vs} · ${vec(v, o.v ? "kb" : "")}`;
const kEq = (u, v) => `${nv} = ${vk} · ${nu} &nbsp; ⇒ &nbsp; ${vec(v, "kb")} = ${vk} · ${vec(u, "k2")}`;
const LAGE = ["identisch", "echt parallel", "schneiden sich", "windschief"];
/* Schritt 1: v = k·u – k aus Zeile I berechnen, in II und III einsetzen */
function kcheck(u, v) {
  const k0 = rat(v[0], u[0]), kT = k0[1] === 1 ? par(k0[0]) : `(${fr(k0)})`;
  const res = [1, 2].map(i => rat(u[i] * k0[0], k0[1])), ok = res.map((r, j) => r[0] === v[j + 1] * r[1]), same = ok[0] && ok[1];
  return { k0, same, ok,
    b1: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: `<span class="kb">${num(v[i])}</span>`, rhs: `<span class="k2">${u[i] === 1 ? "" : u[i] === -1 ? "−" : num(u[i])}</span>${vk}`, op: i === 0 && od !== false && u[0] !== 1 ? ": " + par(u[0]) : "", opd: od, d }))),
    bK: (d, bx) => lgs([{ l: "I", lhs: vk, rhs: bx && u[0] !== 1 ? B(k0[0] / k0[1], { shown: fr(k0) }) : fr(k0), cls: "fin", d }], { head: "Aus I:", d }),
    bIns: (d, d2, bx) => lgs([1, 2].flatMap((i, j) => [
      { l: L3[i], lhs: num(v[i]), rhs: `${par(u[i])} · ${kT}`, d },
      { l: "⇔", lhs: num(v[i]), rhs: bx ? B(res[j][0] / res[j][1], { shown: fr(res[j]) }) : fr(res[j]), eq: bx ? "=?" : ok[j] ? "=" : "≠", cls: bx ? "" : ok[j] ? "fin" : "chg", d: d2 }]),
      { head: `Setze ${vk} = ${fr(k0)} in II und III ein:`, d }) };
}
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
/* Gleichsetzen p + r·u = q + s·v und lösen (r aus II entfernen) */
function solveRS(p, u, q, v) {
  const c = sub(q, p), a = u, b = v.map(x => -x);
  const g = gcd(a[0], a[1]); let mu = a[0] / g, nu2 = a[1] / g; if (mu < 0) { mu = -mu; nu2 = -nu2; }
  const Bs = mu * b[1] - nu2 * b[0], Cs = mu * c[1] - nu2 * c[0];
  const s0 = rat(Cs, Bs), sv = s0[0] / s0[1];
  const rq = rat(c[0] - b[0] * s0[0] / s0[1] * 1, 1);
  const r0 = (c[0] - b[0] * sv) / a[0], L = a[2] * r0 + b[2] * sv, ok = Math.abs(L - c[2]) < 1e-9;
  const KA = t => `<span class="ka">${t}</span>`, KG = t => `<span class="kg">${t}</span>`;
  const raw = i => ({ l: L3[i], lhs: (p[i] ? KA(num(p[i])) : "") + (u[i] ? term(u[i], vr, !p[i]) : (p[i] ? "" : "0")), rhs: (q[i] ? num(q[i]) : "") + (v[i] ? KG(term(v[i], vs, !q[i])) : (q[i] ? "" : "0")) });
  const opOrd = i => [p[i] ? KA(opAdd(-p[i])) : "", v[i] ? KG((v[i] > 0 ? "− " : "+ ") + term(Math.abs(v[i]), vs, true)) : ""].filter(Boolean).join(" ");
  const ord = (i, bx) => ({ l: L3[i], lhs: (a[i] ? term(a[i], vr, true) : "") + (b[i] ? KG(term(b[i], vs, !a[i])) : (a[i] ? "" : "0")), rhs: bx ? B(c[i]) : KA(num(c[i])) });
  const comb = (mu === 1 ? "" : mu + "·") + "II" + (nu2 < 0 ? " + " : " − ") + (Math.abs(nu2) === 1 ? "" : Math.abs(nu2) + "·") + "I";
  const S = add(p, mul(r0, u));
  return { a, b, c, mu, nu: nu2, Bs, Cs, s0: sv, r0, L, ok, S, comb,
    bA: (d, od) => lgs([0, 1, 2].map(i => Object.assign(raw(i), { op: od !== false ? opOrd(i) : "", opd: od, d }))),
    bB: (d, od, bx) => lgs([0, 1, 2].map(i => Object.assign(ord(i, bx), { cls: "chg", d, op: i === 1 && od !== false ? comb : "", opd: od }))),
    bC: (d, od, bx) => lgs([ord(0), { l: "II", lhs: bx ? B(Bs) + vs : term(Bs, vs, true), rhs: bx ? B(Cs) : num(Cs), cls: "chg", op: od !== false && Bs !== 1 ? ": " + par(Bs) : "", opd: od }, ord(2)].map(r => Object.assign(r, { d }))),
    bD: (d, bx) => lgs([ord(0), { l: "II", lhs: vs, rhs: bx ? B(sv) : num(sv), cls: "fin" }, ord(2)].map(r => Object.assign(r, { d }))),
    bR: (d, d2, d3, bx) => { const pr = -b[0] * 0 + b[0] * sv;
      return lgs([{ l: "⇒", lhs: `${term(a[0], vr, true)}${b[0] ? (b[0] < 0 ? " − " : " + ") + Math.abs(b[0]) + "·" + par(sv) : ""}`, rhs: num(c[0]), d },
        { l: "⇔", lhs: `${term(a[0], vr, true)}${pr ? " " + opAdd(pr) : ""}`, rhs: num(c[0]), op: pr ? opAdd(-pr) : "", opd: d2, d },
        { l: "⇔", lhs: term(a[0], vr, true), rhs: bx && a[0] === 1 ? B(c[0] - pr) : num(c[0] - pr), op: a[0] !== 1 ? ": " + par(a[0]) : "", opd: d3, d: d2, cls: a[0] === 1 ? "fin" : "" }]
        .concat(a[0] !== 1 ? [{ l: "⇔", lhs: vr, rhs: bx ? B(r0) : num(r0), cls: "fin", d: d3 }] : []), { head: `Setze ${vs} = ${num(sv)} in I ein:`, d }); },
    bIII: (d, d2, bx) => lgs([{ l: "⇒", lhs: [[a[2], r0], [b[2], sv]].filter(([x]) => x).map(([x, val], i) => (i ? (x < 0 ? " − " : " + ") : (x < 0 ? "−" : "")) + Math.abs(x) + "·" + par(val)).join("") || "0", rhs: num(c[2]), d },
      { l: "⇔", lhs: bx ? B(L) : num(L), rhs: num(c[2]), eq: bx ? "=?" : ok ? "=" : "≠", cls: ok && !bx ? "fin" : "", d: d2 }], { head: `Setze ${vr} = ${num(r0)} und ${vs} = ${num(sv)} in III ein:`, d }) };
}
/* kleine Skizzen der vier Fälle */
const mini = k => {
  const L = (x1, y1, x2, y2, c, w = 3, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const T = (x, y, t, c) => `<text x="${x}" y="${y}" fill="${c}" font-family="Times New Roman, serif" font-style="italic" font-weight="700" font-size="17">${t}</text>`;
  const g = "var(--c2)", h = "var(--cb)";
  const body = [
    L(10, 70, 150, 20, g, 6) + L(10, 70, 150, 20, h, 2.5, 'stroke-dasharray="7 6"') + T(118, 46, "g = h", "var(--ink)"),
    L(10, 60, 150, 15, g) + L(10, 85, 150, 40, h) + T(150, 14, "g", g) + T(150, 56, "h", h),
    L(10, 80, 150, 15, g) + L(10, 20, 150, 75, h) + `<circle cx="${80}" cy="${47.5}" r="5" fill="var(--c1)"/>` + T(84, 70, "S", "var(--c1)") + T(150, 14, "g", g) + T(150, 92, "h", h),
    L(10, 75, 150, 20, g) + L(10, 20, 150, 80, "var(--card)", 12) + L(10, 20, 150, 80, h) + T(150, 18, "g", g) + T(150, 98, "h", h)][k];
  return `<svg viewBox="0 0 170 100" style="width:100%;max-width:170px">${body}</svg>`;
};
const cases4 = d => `<div class="cards4">${[["identisch", "g und h sind dieselbe Gerade."], ["echt parallel", "Gleiche Richtung, kein gemeinsamer Punkt."], ["schneiden sich", "Genau ein gemeinsamer Punkt S."], ["windschief", "Verschiedene Richtung, kein gemeinsamer Punkt. Nur im Raum möglich."]]
  .map(([t, s], i) => `<div class="${d != null ? "ani" : ""}"${A(d != null ? d + i * .7 : null)}>${mini(i)}<b>${t}</b><small>${s}</small></div>`).join("")}</div>`;
const tree = d => `<div class="tree">
  <div class="q${AC(d)}"${A(d)}>Schritt 1: Sind die Richtungsvektoren ${nu} und ${nv} Vielfache voneinander? <small>Erst ${nv} = ${vk} · ${nu} aufschreiben, dann LGS: ${vk} aus Zeile I berechnen, in II und III einsetzen</small></div>
  <div class="br"><div class="col${AC(d == null ? null : d + 1)}"${A(d == null ? null : d + 1)}><span class="yn">Ja</span><div>Schritt 2: Liegt der Stützpunkt Q von h auf g? <small>Punktprobe: ${vr} aus einer Zeile, in die anderen einsetzen</small></div><div class="end"><span>ja: identisch</span><span>nein: echt parallel</span></div></div>
  <div class="col${AC(d == null ? null : d + 2)}"${A(d == null ? null : d + 2)}><span class="yn">Nein</span><div>Schritt 2: g und h gleichsetzen und das LGS lösen. <small>r und s mit I und II, Kontrolle mit III</small></div><div class="end"><span>wahr: schneiden sich</span><span>falsch: windschief</span></div></div></div></div>`;
/* Beispiele */
const E1 = { p: [1, 2, 0], u: [2, -1, 3], q: [3, 0, 5], v: [-4, 2, -6] };
const E2 = { p: [1, 0, 3], u: [1, 2, -1], q: [2, 5, 3], v: [-1, 1, 2] };
const E3 = { p: [1, 0, 3], u: [1, 2, -1], q: [2, 5, 5], v: [-1, 1, 2] };
const ex = (E, d = 0, o = {}) => M(grp(gEq(E.p, E.u, o)), d, "box") + M(grp(hEq(E.q, E.v, o)), d, "box");
const APP = {
  key: "lagebeziehung-geraden",
  steps: [
    { eyebrow: "Einstieg", title: "Vier Möglichkeiten", dur: 12000, html: () =>
      say("Zwei Geraden g und h im Raum können auf vier Arten zueinander liegen.", 0) + cases4(.6) },
    { eyebrow: "Überblick", title: "Der Fahrplan", dur: 13000, html: () =>
      say("Welche Lage vorliegt, findest du in zwei Schritten heraus.", 0) + tree(.6) },
    { eyebrow: "Beispiel 1 · Schritt 1", title: "Richtungsvektoren aufschreiben", dur: 13000, html: () =>
      ex(E1, 0, { u: true, v: true }) +
      say(`Der Richtungsvektor von g ist <span class="k2"><b>${nu}</b></span>, der von h ist <span class="kb"><b>${nv}</b></span>. Sind sie Vielfache, dann gibt es eine Zahl ${vk} mit ${nv} = ${vk} · ${nu}.`, .6) +
      M(kEq(E1.u, E1.v), 2, "box") + say("Schreib das immer zuerst so hin. Erst danach machst du daraus das LGS.", 3.4) },
    { eyebrow: "Beispiel 1 · Schritt 1", title: "Als LGS schreiben und k bestimmen", dur: 15000, html: () => {
      const K = kcheck(E1.u, E1.v);
      return M(kEq(E1.u, E1.v), null, "box") + say(`Jede Zeile der Vektorgleichung wird eine Zeile im LGS. Berechne ${vk} aus Zeile I und setze es in II und III ein.`, .3) +
        sheet(K.b1(1.2, 2), K.bK(2.6), K.bIns(3.6, 4.4)) + verdict("info", `${vk} = −2 passt in allen Zeilen. Die Richtungsvektoren sind Vielfache. g und h sind <b>identisch oder echt parallel</b>.`, 5.4); } },
    { eyebrow: "Beispiel 1 · Schritt 2", title: "Woher kommt der Punkt Q?", dur: 16000, html: () =>
      say("Wir wissen jetzt: g und h sind parallel. Es gibt noch zwei Möglichkeiten: identisch oder echt parallel.", 0) +
      M(grp(hEq(E1.q, E1.v, { q: true })), .8, "box") +
      say(`Wir nehmen <b>einen</b> Punkt von h, und zwar den einfachsten: den <b>Stützvektor von h</b> (markiert). Er gehört zum Punkt <span class="kg"><b>Q</b></span>.`, 1.4) +
      M(`${vec(E1.q, "kg")} &nbsp; ⇒ &nbsp; <span class="kg">${pt("Q", E1.q)}</span>`, 2.6, "res") +
      rule("Warum gerade dieser Punkt?", `<ul><li>Liegt <span class="kg">Q</span> auch auf g, dann haben die parallelen Geraden einen gemeinsamen Punkt. Dann liegen sie ganz aufeinander: <b>identisch</b>.</li><li>Liegt <span class="kg">Q</span> nicht auf g, dann haben sie keinen gemeinsamen Punkt: <b>echt parallel</b>.</li><li>Man könnte jeden Punkt von h nehmen. Der Stützvektor ist nur am einfachsten, weil man ihn direkt ablesen kann.</li></ul>`, 3.6) },
    { eyebrow: "Beispiel 1 · Schritt 2", title: "Punktprobe: Liegt Q auf g?", dur: 17000, html: () => {
      const P = ppOne(E1.p, E1.u, E1.q, vr, "kg");
      return M(grp(gEq(E1.p, E1.u, { all: true }), hEq(E1.q, E1.v, { q: true })), 0, "box") +
        rule("Welche Gerade nehme ich? Woher kommen die Zahlen?", `<ul><li><b>Linke Seite:</b> die ganze Gleichung von <b>g</b> (abschreiben, Farben wie oben).</li><li><b>Rechte Seite:</b> der Punkt <span class="kg"><b>Q</b></span>, also der <span class="kg">Stützvektor von h</span>.</li><li>Umgekehrt geht es auch: Stützpunkt von g in die Gleichung von h. Das Ergebnis ist dasselbe.</li></ul>`, .5) +
        M(`g = <span class="kg">Q</span>: &nbsp; ${vec(E1.p, "ka")} + ${vr} · ${vec(E1.u, "k2")} = ${vec(E1.q, "kg")}`, 1.2, "box") + sheet(P.b1(1.6), P.bJ(2.8), P.bIns(4.2, 5)) +
        verdict("no", `${vr} = ${fr(P.t0)} aus Zeile ${L3[P.j]} passt nicht in die anderen Zeilen. <span class="kg">Q</span> liegt nicht auf g. Also sind g und h <b>echt parallel</b>.`, 6); } },
    { eyebrow: "Beispiel 2 · Schritt 1", title: "Sind die Richtungsvektoren Vielfache?", dur: 15000, html: () => {
      const K = kcheck(E2.u, E2.v);
      return ex(E2, 0, { u: true, v: true }) + M(kEq(E2.u, E2.v), .8, "box") + sheet(K.b1(1.8, 2.6), K.bK(3.2), K.bIns(4.2, 5)) +
        verdict("info", `${vk} = ${fr(K.k0)} aus Zeile I passt nicht in Zeile II (falsche Aussage). Keine Vielfachen. g und h <b>schneiden sich oder sind windschief</b>.`, 6); } },
    { eyebrow: "Beispiel 2 · Schritt 2", title: "Gleichsetzen und ordnen", dur: 15000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      return say("Gibt es einen gemeinsamen Punkt? Setze die beiden Geradengleichungen gleich.", 0) +
        M(`${vec(E2.p)} + ${vr} · ${vec(E2.u)} = ${vec(E2.q)} + ${vs} · ${vec(E2.v)}`, .6, "box") +
        sheet(S.bA(1.6, 2.6), S.bB(3.6, false)) +
        say(`Ordne so: ${vr} und ${vs} nach links, Zahlen nach rechts. <span class="ka"><b>Orange</b></span>: die Zahl wandert nach rechts. <span class="kg"><b>Türkis</b></span>: der ${vs}-Teil wandert nach links. Die Umformung steht farbig hinter dem Strich.`, 4.6); } },
    { eyebrow: "Beispiel 2 · Schritt 2", title: "s berechnen (mit I und II)", dur: 15000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      return say(`Mit I und II berechnest du ${vr} und ${vs}. III bleibt stehen, sie ist später die Kontrolle. Rechne ${S.comb}, dann fällt ${vr} in II weg.`, 0) +
        sheet(S.bB(null, 1.2), S.bC(2.2, 3.2), S.bD(4)); } },
    { eyebrow: "Beispiel 2 · Schritt 2", title: "r berechnen", dur: 13000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      return sheet(S.bD(null), S.bR(.6, 1.6, 2.6)) + say(`Jetzt kennst du ${vr} = ${num(S.r0)} und ${vs} = ${num(S.s0)}.`, 3.4); } },
    { eyebrow: "Beispiel 2 · Schritt 2", title: "Kontrolle mit III", dur: 12000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      return sheet(S.bD(null), S.bIII(.6, 1.6)) +
        verdict("ok", `Wahre Aussage. ${vr} und ${vs} passen in alle drei Zeilen. g und h <b>schneiden sich</b>.`, 2.6); } },
    { eyebrow: "Beispiel 2 · Schnittpunkt", title: "Den Schnittpunkt S berechnen", dur: 17000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      const f = new Fig({ dim: 3, s: 26, ax: [[-1, 5], [-1, 6], [-1, 4]] }).line(E2.p, E2.u, -1, 3.2, { lab: "g", col: COL.bl })
        .line(E2.q, E2.v, -2.5, 1, { lab: "h", col: COL.b, d: .3 }).point(S.S, "S", { col: COL.r, d: 2.6 });
      return say(`Setze ${vr} = ${num(S.r0)} in die Gleichung von <b>g</b> ein.`, 0) +
        warn(`<b>Aufpassen:</b> ${vr} gehört zu <b>g</b>, ${vs} gehört zu <b>h</b>. Setzt du ${vr} in h ein (oder ${vs} in g), kommt ein falscher Punkt heraus! Welche Gerade du nimmst, ist aber egal: ${vr} in g und ${vs} in h ergeben denselben Punkt.`, .4) +
        M(`g: ${vec(E2.p)} + <span class="k2">${S.r0}</span> · ${vec(E2.u, "k2")} = ${vec(E2.p)} + ${vec(mul(S.r0, E2.u), "k2")} = ${vec(S.S)}`, 1.2, "res") +
        say(`Probe: Setze ${vs} = ${num(S.s0)} in die Gleichung von <b>h</b> ein. Es muss derselbe Punkt herauskommen.`, 2.4) +
        M(`h: ${vec(E2.q)} + <span class="kb">${par(S.s0)}</span> · ${vec(E2.v, "kb")} = ${vec(E2.q)} + ${vec(mul(S.s0, E2.v), "kb")} = ${vec(S.S)} &nbsp;✓`, 3, "res") +
        f.svg() + say(`Beide Wege ergeben denselben Punkt. Du brauchst also nur einen davon, der andere ist die Probe. Der Schnittpunkt ist ${pt("S", S.S)}.`, 4.2); } },
    { eyebrow: "Beispiel 3", title: "Wenn III nicht passt: windschief", dur: 16000, html: () => {
      const S = solveRS(E3.p, E3.u, E3.q, E3.v);
      return ex(E3) + say(`Die Richtungsvektoren sind dieselben wie in Beispiel 2, also keine Vielfachen. Nur der Stützvektor von h ist anders.`, .5) +
        sheet(S.bB(1.5, false)) + say(`I und II sind wie in Beispiel 2. Also ist wieder ${vr} = ${num(S.r0)} und ${vs} = ${num(S.s0)}.`, 2.5) +
        sheet(S.bIII(3.4, 4.2)) + verdict("no", `Falsche Aussage (Widerspruch). Es gibt keinen gemeinsamen Punkt. g und h sind <b>windschief</b>.`, 5.2); } },
    { eyebrow: "Zusammenfassung", title: "Der Fahrplan auf einen Blick", dur: 12000, html: () => tree(null) +
      rule("Tipps", `<ul><li>Bei der Kontrolle mit III: wahre Aussage ⇒ Schnittpunkt berechnen.</li><li>Passt ${vk} aus Zeile I nicht in II oder III, sind die Richtungsvektoren keine Vielfachen.</li></ul>`, .4) }
  ],
  exercises: (() => {
    let order = shuffle([0, 1, 2, 3]), oi = 0;
    const gen = () => {
      const kind = order[oi++ % 4];
      const p = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], u = [nz(-3, 3), nz(-3, 3), nz(-3, 3)];
      let q, v;
      if (kind < 2) { v = mul(pick([2, -1, -2, 3]), u); q = add(p, mul(nz(-2, 2), u)); if (kind === 1) { const j = rnd(0, 2); q[j] += pick([1, -1, 2]); } }
      else { v = [nz(-3, 3), nz(-3, 3), rnd(-3, 3)]; const S = [rnd(-3, 5), rnd(-3, 5), rnd(-3, 5)], r0 = nz(-2, 2), s0 = nz(-2, 2);
        p.splice(0, 3, ...sub(S, mul(r0, u))); q = sub(S, mul(s0, v)); if (kind === 3) q[2] += nz(-2, 2); }
      ensure([...p, ...q, ...v].every(x => Math.abs(x) <= 10) && u.some(x => x !== 1));
      const K = kcheck(u, v); ensure(kind < 2 ? K.same : !K.same);
      const steps = [
        { t: "Schritt 1: Richtungsvektoren aufschreiben", say: `Schreibe zuerst die Vektorgleichung ${nv} = ${vk} · ${nu} hin. ${nu} ist der Richtungsvektor von g, ${nv} der von h.`,
          m: M(grp(gEq(p, u, { u: true }), hEq(q, v, { v: true }))) + M(`${nv} = ${vk} · ${nu} &nbsp; ⇒ &nbsp; ${vecB(v)} = ${vk} · ${vecB(u)}`),
          tips: [`Links der Vektor hinter ${vs} (aus h), rechts der Vektor hinter ${vr} (aus g).`] },
        { t: `Schritt 1a: LGS und ${vk} aus Zeile I`, say: `Prüfe ${nv} = ${vk} · ${nu}. Löse Zeile I nach ${vk} auf (Brüche als 1/2).`, m: sheet(K.b1(null), K.bK(null, true)),
          tips: [`${num(v[0])} : ${par(u[0])}`] },
        { t: `Schritt 1b: ${vk} in II und III einsetzen`, say: "Rechne die rechte Seite aus. Kommt dieselbe Zahl wie links heraus?", m: sheet(K.bIns(null, null, true)),
          tips: [`Rechne ${par(u[1])} · ${fr(K.k0)} und ${par(u[2])} · ${fr(K.k0)}.`] },
        { t: "Entscheiden", say: `Passt ${vk} in allen Zeilen?`, choice: { opts: [`Ja, ${vk} passt überall ⇒ Vielfache (identisch oder echt parallel)`, `Nein, ${vk} passt nicht überall ⇒ keine Vielfachen (schneiden oder windschief)`], ans: kind < 2 ? 0 : 1 } }];
      let doneTxt;
      if (kind < 2) {
        const P = ppOne(p, u, q, vr, "kg");
        steps.push({ t: "Schritt 2: Woher kommt Q?", say: `Nimm den Stützvektor von h (markiert). Er gehört zum Punkt Q. Schreibe Q auf.`,
          m: M(grp(hEq(q, v, { q: true }))) + M(`Q( ${B(q[0])} | ${B(q[1])} | ${B(q[2])} )`), tips: [`Der Vektor vorne in der Gleichung von h, ohne ${vs}.`] },
          { t: "Gleichsetzen: g = Q", say: `Links steht die ganze Gleichung von <b>g</b>, rechts der Punkt <span class="kg">Q</span> (Stützvektor von h). So entsteht das LGS.`, m: M(grp(gEq(p, u, { all: true }), hEq(q, v, { q: true }))) + M(`${vec(p, "ka")} + ${vr} · ${vec(u, "k2")} = ${vec(q, "kg")}`) + sheet(P.b1(null)) },
          { t: `${vr} aus Zeile ${L3[P.j]} berechnen`, say: `Löse Zeile ${L3[P.j]} nach ${vr} auf. Brüche als 1/2.`, m: sheet(P.bJ(null, true)),
            tips: ["Erst die Zahl ohne r nach rechts bringen, dann durch die Zahl vor r teilen."] },
          { t: `${vr} in die anderen Zeilen einsetzen`, say: `Setze ${vr} = ${fr(P.t0)} in ${P.oth.map(i => L3[i]).join(" und ")} ein und rechne die linke Seite aus.`, m: sheet(P.bIns(null, null, true)),
            tips: ["Erst mal rechnen, dann plus."] },
          { t: "Entscheiden", say: `Kommt in allen Zeilen dasselbe heraus wie rechts?`, choice: { opts: ["Ja, überall wahre Aussagen ⇒ Q liegt auf g ⇒ g und h sind identisch", "Nein, eine falsche Aussage ⇒ Q liegt nicht auf g ⇒ g und h sind echt parallel"], ans: kind, cls: kind ? "no" : "ok" } });
        doneTxt = kind === 0 ? "g und h sind identisch." : "g und h sind echt parallel.";
      } else {
        const S = solveRS(p, u, q, v);
        ensure(S.Bs !== 0 && Number.isInteger(S.s0) && Number.isInteger(S.r0) && S.S.every(x => Math.abs(x) <= 12));
        steps.push(
          { t: "Schritt 2: Gleichsetzen und ordnen", say: `${vr} und ${vs} nach links, Zahlen nach rechts. Schreibe das geordnete LGS auf.`,
            m: M(`${vec(p)} + ${vr} · ${vec(u)} = ${vec(q)} + ${vs} · ${vec(v)}`) + sheet(S.bA(null), S.bB(null, false, true)),
            tips: [[0, 1, 2].map(i => `${L3[i]}: ${num(q[i])} ${opAdd(-p[i])} = ${num(S.c[i])}`).join(", &nbsp; ")] },
          { t: `${vr} aus II entfernen`, say: `Rechne ${S.comb}. III bleibt für die Kontrolle stehen.`, m: sheet(S.bB(null), S.bC(null, false, true)),
            tips: [`Spalte für Spalte: ${S.mu === 1 ? "" : S.mu + "·"}(Zahl aus II) ${S.nu < 0 ? "+" : "−"} ${Math.abs(S.nu) === 1 ? "" : Math.abs(S.nu) + "·"}(Zahl aus I). Bei ${vr} kommt 0 heraus.`] },
          { t: `${vs} berechnen`, say: `Teile II durch die Zahl vor ${vs}.`, m: sheet(S.bC(null), S.bD(null, true)), tips: [`${num(S.Cs)} : ${par(S.Bs)}`] },
          { t: `${vr} berechnen`, say: `Setze ${vs} in I ein.`, m: sheet(S.bR(null, null, null, true)), tips: [`Rechne ${S.b[0] ? Math.abs(S.b[0]) + "·" + par(S.s0) : ""} aus und bringe es auf die rechte Seite.`] },
          { t: "Kontrolle mit III", say: `Setze ${vr} und ${vs} in III ein und rechne die linke Seite aus.`, m: sheet(S.bIII(null, null, true)), tips: ["Erst die Produkte, dann addieren."] },
          { t: "Entscheiden", say: "Steht links und rechts dieselbe Zahl?", choice: { opts: ["Wahre Aussage ⇒ g und h schneiden sich", "Falsche Aussage ⇒ g und h sind windschief"], ans: kind - 2, cls: kind === 2 ? "ok" : "no" } });
        if (kind === 2) steps.push({ t: "Schnittpunkt berechnen", say: `Setze ${vr} = ${num(S.r0)} in <b>g</b> ein. Aufpassen: ${vr} gehört zu g, ${vs} gehört zu h. (Genauso gut: ${vs} in h, das ergibt denselben Punkt.)`, m: M(`${vec(p)} + ${par(S.r0)} · ${vec(u)} = ${vec(p)} + ${vec(mul(S.r0, u))} = ${vecB(S.S)}`),
          tips: [`Erst ${par(S.r0)} · ${nu} = ${vec(mul(S.r0, u))}, dann Zeile für Zeile addieren.`] });
        doneTxt = kind === 2 ? `g und h schneiden sich in ${pt("S", S.S)}.` : "g und h sind windschief.";
      }
      return { title: "Lage von g und h", q: `Untersuche die Lage der Geraden g und h.<div class="m">${gEq(p, u)}</div><div class="m">${hEq(q, v)}</div>`, steps, done: M(doneTxt) };
    };
    return [gen];
  })()
};

/* 6) Lagebeziehung zweier Geraden: Vielfache? → Punktprobe bzw. LGS mit r und s */
const nu = arw("u"), nv = arw("v"), nq = arw("q");
const L3 = ["I", "II", "III"];
const gEq = (p, u) => `g: ${xv} = ${vec(p)} + ${vr} · ${vec(u)}`;
const hEq = (q, v) => `h: ${xv} = ${vec(q)} + ${vs} · ${vec(v)}`;
const LAGE = ["identisch", "echt parallel", "schneiden sich", "windschief"];
/* Schritt 1: v = k·u – k aus Zeile I berechnen, in II und III einsetzen */
function kcheck(u, v) {
  const k0 = rat(v[0], u[0]), kT = k0[1] === 1 ? par(k0[0]) : `(${fr(k0)})`;
  const res = [1, 2].map(i => rat(u[i] * k0[0], k0[1])), ok = res.map((r, j) => r[0] === v[j + 1] * r[1]), same = ok[0] && ok[1];
  return { k0, same, ok,
    b1: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: num(v[i]), rhs: term(u[i], vk, true), op: i === 0 && od !== false && u[0] !== 1 ? ": " + par(u[0]) : "", opd: od, d }))),
    bK: (d, bx) => lgs([{ l: "I", lhs: vk, rhs: bx && u[0] !== 1 ? B(k0[0] / k0[1], { shown: fr(k0) }) : fr(k0), cls: "fin", d }], { head: "Aus I:", d }),
    bIns: (d, d2, bx) => lgs([1, 2].flatMap((i, j) => [
      { l: L3[i], lhs: num(v[i]), rhs: `${par(u[i])} · ${kT}`, d },
      { l: "⇔", lhs: num(v[i]), rhs: bx ? B(res[j][0] / res[j][1], { shown: fr(res[j]) }) : fr(res[j]), eq: bx ? "=?" : ok[j] ? "=" : "≠", cls: bx ? "" : ok[j] ? "fin" : "chg", d: d2 }]),
      { head: `Setze ${vk} = ${fr(k0)} in II und III ein:`, d }) };
}
/* Punktprobe Q in g mit Parameter r */
function ppr(p, u, R) {
  const c = R.map((x, i) => x - p[i]), ts = c.map((x, i) => rat(x, u[i]));
  const same = ts.every(t => t[0] * ts[0][1] === ts[0][0] * t[1]);
  return { ts, same,
    b1: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: expr([[p[i], ""], [u[i], vr]]), rhs: num(R[i]), op: od !== false && p[i] !== 0 ? opAdd(-p[i]) : "", opd: od, d }))),
    b2: (d, od) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: term(u[i], vr, true), rhs: num(c[i]), cls: p[i] ? "chg" : "", op: od !== false && u[i] !== 1 ? ": " + par(u[i]) : "", opd: od, d }))),
    b3: (d, bx) => lgs([0, 1, 2].map(i => ({ l: L3[i], lhs: vr, rhs: bx && u[i] !== 1 ? B(ts[i][0] / ts[i][1], { shown: fr(ts[i]) }) : fr(ts[i]), cls: "fin", d }))) };
}
/* Gleichsetzen p + r·u = q + s·v und lösen (r aus II entfernen) */
function solveRS(p, u, q, v) {
  const c = sub(q, p), a = u, b = v.map(x => -x);
  const g = gcd(a[0], a[1]); let mu = a[0] / g, nu2 = a[1] / g; if (mu < 0) { mu = -mu; nu2 = -nu2; }
  const Bs = mu * b[1] - nu2 * b[0], Cs = mu * c[1] - nu2 * c[0];
  const s0 = rat(Cs, Bs), sv = s0[0] / s0[1];
  const rq = rat(c[0] - b[0] * s0[0] / s0[1] * 1, 1);
  const r0 = (c[0] - b[0] * sv) / a[0], L = a[2] * r0 + b[2] * sv, ok = Math.abs(L - c[2]) < 1e-9;
  const raw = i => ({ l: L3[i], lhs: expr([[p[i], ""], [u[i], vr]]), rhs: expr([[q[i], ""], [v[i], vs]]) });
  const opOrd = i => [p[i] ? opAdd(-p[i]) : "", v[i] ? (v[i] > 0 ? "− " : "+ ") + term(Math.abs(v[i]), vs, true) : ""].filter(Boolean).join(" ");
  const ord = (i, bx) => ({ l: L3[i], lhs: expr([[a[i], vr], [b[i], vs]]), rhs: bx ? B(c[i]) : num(c[i]) });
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
  <div class="q${AC(d)}"${A(d)}>Schritt 1: Sind die Richtungsvektoren ${nu} und ${nv} Vielfache voneinander? <small>Prüfe ${nv} = ${vk} · ${nu}: ${vk} aus Zeile I berechnen, in II und III einsetzen</small></div>
  <div class="br"><div class="col${AC(d == null ? null : d + 1)}"${A(d == null ? null : d + 1)}><span class="yn">Ja</span><div>Schritt 2: Liegt der Stützpunkt Q von h auf g? <small>Punktprobe</small></div><div class="end"><span>ja: identisch</span><span>nein: echt parallel</span></div></div>
  <div class="col${AC(d == null ? null : d + 2)}"${A(d == null ? null : d + 2)}><span class="yn">Nein</span><div>Schritt 2: g und h gleichsetzen und das LGS lösen. <small>r und s mit I und II, Kontrolle mit III</small></div><div class="end"><span>wahr: schneiden sich</span><span>falsch: windschief</span></div></div></div></div>`;
/* Beispiele */
const E1 = { p: [1, 2, 0], u: [2, -1, 3], q: [3, 0, 5], v: [-4, 2, -6] };
const E2 = { p: [1, 0, 3], u: [1, 2, -1], q: [2, 5, 3], v: [-1, 1, 2] };
const E3 = { p: [1, 0, 3], u: [1, 2, -1], q: [2, 5, 5], v: [-1, 1, 2] };
const ex = (E, d = 0) => M(grp(gEq(E.p, E.u)), d, "box") + M(grp(hEq(E.q, E.v)), d, "box");
const APP = {
  key: "lagebeziehung-geraden",
  steps: [
    { eyebrow: "Einstieg", title: "Vier Möglichkeiten", dur: 12000, html: () =>
      say("Zwei Geraden g und h im Raum können auf vier Arten zueinander liegen.", 0) + cases4(.6) },
    { eyebrow: "Überblick", title: "Der Fahrplan", dur: 13000, html: () =>
      say("Welche Lage vorliegt, findest du in zwei Schritten heraus.", 0) + tree(.6) },
    { eyebrow: "Beispiel 1 · Schritt 1", title: "Sind die Richtungsvektoren Vielfache?", dur: 15000, html: () => {
      const K = kcheck(E1.u, E1.v);
      return ex(E1) + say(`Prüfe, ob es eine Zahl ${vk} gibt mit ${nv} = ${vk} · ${nu}. Berechne ${vk} aus Zeile I und setze es in II und III ein.`, .5) +
        sheet(K.b1(1.4, 2.2), K.bK(2.8), K.bIns(3.8, 4.6)) + verdict("info", `${vk} = −2 passt in allen Zeilen. Die Richtungsvektoren sind Vielfache. g und h sind <b>identisch oder echt parallel</b>.`, 5.6); } },
    { eyebrow: "Beispiel 1 · Schritt 2", title: "Punktprobe: Liegt Q auf g?", dur: 15000, html: () => {
      const P = ppr(E1.p, E1.u, E1.q);
      return say(`Der Stützpunkt von h ist ${pt("Q", E1.q)}. Setze g mit Q gleich.`, 0) +
        M(`${vec(E1.p)} + ${vr} · ${vec(E1.u)} = ${vec(E1.q)}`, .6, "box") + sheet(P.b1(1.2, 2), P.b2(2.6, 3.4), P.b3(4)) +
        verdict("no", `Die Werte für ${vr} sind verschieden. Q liegt nicht auf g. Also sind g und h <b>echt parallel</b>.`, 5.2); } },
    { eyebrow: "Beispiel 2 · Schritt 1", title: "Sind die Richtungsvektoren Vielfache?", dur: 13000, html: () => {
      const K = kcheck(E2.u, E2.v);
      return ex(E2) + sheet(K.b1(.8, 1.6), K.bK(2.2), K.bIns(3.2, 4)) +
        verdict("info", `${vk} = ${fr(K.k0)} aus Zeile I passt nicht in Zeile II (falsche Aussage). Keine Vielfachen. g und h <b>schneiden sich oder sind windschief</b>.`, 5); } },
    { eyebrow: "Beispiel 2 · Schritt 2", title: "Gleichsetzen und ordnen", dur: 15000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      return say("Gibt es einen gemeinsamen Punkt? Setze die beiden Geradengleichungen gleich.", 0) +
        M(`${vec(E2.p)} + ${vr} · ${vec(E2.u)} = ${vec(E2.q)} + ${vs} · ${vec(E2.v)}`, .6, "box") +
        sheet(S.bA(1.6, 2.6), S.bB(3.6, false)) +
        say(`Ordne so: ${vr} und ${vs} nach links, Zahlen nach rechts.`, 4.6); } },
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
    { eyebrow: "Beispiel 2 · Schnittpunkt", title: "Den Schnittpunkt S berechnen", dur: 14000, html: () => {
      const S = solveRS(E2.p, E2.u, E2.q, E2.v);
      const f = new Fig({ dim: 3, s: 26, ax: [[-1, 5], [-1, 6], [-1, 4]] }).line(E2.p, E2.u, -1, 3.2, { lab: "g", col: COL.bl })
        .line(E2.q, E2.v, -2.5, 1, { lab: "h", col: COL.b, d: .3 }).point(S.S, "S", { col: COL.r, d: 2.6 });
      return say(`Setze ${vr} = ${num(S.r0)} in die Gleichung von g ein.`, 0) +
        M(`${vec(E2.p)} + ${S.r0} · ${vec(E2.u)} = ${vec(E2.p)} + ${vec(mul(S.r0, E2.u))} = ${vec(S.S)}`, .8, "res") +
        f.svg() + say(`Der Schnittpunkt ist ${pt("S", S.S)}. Zur Probe kannst du auch ${vs} = ${num(S.s0)} in h einsetzen.`, 3.2); } },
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
        { t: `Schritt 1a: ${vk} aus Zeile I`, say: `Prüfe ${nv} = ${vk} · ${nu}. Löse Zeile I nach ${vk} auf (Brüche als 1/2).`, m: sheet(K.b1(null), K.bK(null, true)),
          tips: [`${num(v[0])} : ${par(u[0])}`] },
        { t: `Schritt 1b: ${vk} in II und III einsetzen`, say: "Rechne die rechte Seite aus. Kommt dieselbe Zahl wie links heraus?", m: sheet(K.bIns(null, null, true)),
          tips: [`Rechne ${par(u[1])} · ${fr(K.k0)} und ${par(u[2])} · ${fr(K.k0)}.`] },
        { t: "Entscheiden", say: `Passt ${vk} in allen Zeilen?`, choice: { opts: [`Ja, ${vk} passt überall ⇒ Vielfache (identisch oder echt parallel)`, `Nein, ${vk} passt nicht überall ⇒ keine Vielfachen (schneiden oder windschief)`], ans: kind < 2 ? 0 : 1 } }];
      let doneTxt;
      if (kind < 2) {
        const P = ppr(p, u, q);
        steps.push({ t: "Schritt 2: Punktprobe mit Q", say: `Liegt der Stützpunkt ${pt("Q", q)} von h auf g? Setze gleich und löse jede Zeile nach ${vr} auf.`,
          m: M(`${vec(p)} + ${vr} · ${vec(u)} = ${vec(q)}`) + sheet(P.b1(null), P.b2(null), P.b3(null, true)),
          tips: ["Erst die Zahl ohne r nach rechts bringen, dann durch die Zahl vor r teilen."] },
          { t: "Entscheiden", say: `Ist ${vr} in allen Zeilen gleich?`, choice: { opts: ["Ja ⇒ Q liegt auf g ⇒ g und h sind identisch", "Nein ⇒ Q liegt nicht auf g ⇒ g und h sind echt parallel"], ans: kind, cls: kind ? "no" : "ok" } });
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
        if (kind === 2) steps.push({ t: "Schnittpunkt berechnen", say: `Setze ${vr} = ${num(S.r0)} in g ein.`, m: M(`${vec(p)} + ${par(S.r0)} · ${vec(u)} = ${vec(p)} + ${vec(mul(S.r0, u))} = ${vecB(S.S)}`),
          tips: [`Erst ${par(S.r0)} · ${nu} = ${vec(mul(S.r0, u))}, dann Zeile für Zeile addieren.`] });
        doneTxt = kind === 2 ? `g und h schneiden sich in ${pt("S", S.S)}.` : "g und h sind windschief.";
      }
      return { title: "Lage von g und h", q: `Untersuche die Lage der Geraden g und h.<div class="m">${gEq(p, u)}</div><div class="m">${hEq(q, v)}</div>`, steps, done: M(doneTxt) };
    };
    return [gen];
  })()
};

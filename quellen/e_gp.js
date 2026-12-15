/* Erklärung: Ebene aus Gerade und Punkt (g: x = p + t·u, Punkt R, Stützpunkt Q, v = QR) */
const np = arw("p"), nu = arw("u"), nv = arw("v"), nQR = arw("QR");
const KB = x => `<span class="kb">${x}</span>`, K2 = x => `<span class="k2">${x}</span>`;
const R_ = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const p0 = [1, 0, 2], u0 = [2, 1, -1], PR = [3, 4, 1], v0 = sub(PR, p0);
const gEq = `g: ${xv} = ${vec(p0)} + ${vt} · ${vec(u0)}`;
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 28, ax: [[-1, 3], [-1, 5], [-1, 4]] });
  if (o.E != null) f.poly([add(p0, add(mul(-.8, u0), mul(-.3, v0))), add(p0, add(mul(1.8, u0), mul(-.3, v0))), add(p0, add(mul(1.8, u0), mul(1.3, v0))), add(p0, add(mul(-.8, u0), mul(1.3, v0)))], { d: o.E });
  f.line(p0, u0, -.8, 1.8, { lab: "g", col: COL.ink }).point(p0, "Q", { col: COL.g, dx: -16, dy: 16 }).point(PR, "R", { col: COL.a });
  if (o.u != null) f.arrow(p0, add(p0, u0), { col: COL.r, d: o.u, lab: "u", side: 1 });
  if (o.v != null) f.arrow(p0, PR, { col: COL.a, d: o.v, lab: "v", side: -1 });
  return f.svg();
};
const APP = {
  key: "gp-erkl",
  steps: [
    { eyebrow: "Einstieg", title: "Eine Gerade und ein Punkt", dur: 10000, html: () =>
      M(grp(gEq, pt("R", PR)), 0, "box") + fig({ E: 1.6 }) +
      say("Liegt R nicht auf g, dann gibt es genau eine Ebene, in der g und R liegen.", 2.4) },
    { eyebrow: "Schritt 1", title: "Von g übernehmen", dur: 11000, html: () =>
      say(`g liegt ganz in der Ebene. Übernimm den Stützvektor ${np} und den Richtungsvektor ${nu} (1. Spannvektor). Der Stützpunkt von g heißt Q.`, 0) + fig({ u: .8 }) +
      M(grp(`${np} = ${vec(p0)}`, `${nu} = ${vec(u0)}`), 2, "box") },
    { eyebrow: "Schritt 2", title: "Der 2. Spannvektor v = QR", dur: 11000, html: () =>
      say(`Der 2. Spannvektor zeigt vom Stützpunkt Q zum Punkt R: Spitze minus Fuß.`, 0) + fig({ u: null, v: .6 }) +
      M(`${nv} = ${nQR} = ${vec(PR.map((b, i) => `${num(b)} − ${par(p0[i])}`))} = ${vec(v0)}`, 2, "box") },
    { eyebrow: "Schritt 3", title: "Liegt R auf g? Erst die Vektorgleichung", dur: 11000, html: () =>
      say(`Läge R auf g, wäre ${nv} ein Vielfaches von ${nu}. Dann gibt es eine Zahl ${vk} mit ${nv} = ${vk} · ${nu}.`, 0) +
      M(`${nv} = ${vk} · ${nu} &nbsp;⇒&nbsp; ${vec(v0, "kb")} = ${vk} · ${vec(u0, "k2")}`, 1.4, "box") +
      say("Schreib das immer zuerst so hin. Erst danach machst du daraus das LGS.", 2.8) },
    { eyebrow: "Schritt 3", title: "Als LGS: k aus Zeile I, in II und III einsetzen", dur: 14000, html: () =>
      M(`${vec(v0, "kb")} = ${vk} · ${vec(u0, "k2")}`, 0, "box") +
      sheet(lgs([R_("I", KB("2"), K2(`2${vk}`), { op: ": 2", opd: 1.8 }), R_("II", KB("4"), K2(vk)), R_("III", KB("−1"), K2(`−${vk}`))], { d: .8 }),
        lgs([R_("I", vk, "1", { cls: "fin" })], { head: "Aus I:", d: 2.6 }),
        lgs([R_("II", KB("4"), `${K2("1")} · 1`, { d: 3.8 }), R_("⇔", KB("4"), "1", { eq: "≠", cls: "chg", d: 4.3 }), R_("III", KB("−1"), `${K2("(−1)")} · 1`, { d: 4.8 }), R_("⇔", KB("−1"), "−1", { cls: "fin", d: 5.3 })], { head: `Setze ${vk} = 1 in II und III ein:`, d: 3.8 })) +
      verdict("ok", `${vk} passt nicht in II ⇒ ${nv} ist kein Vielfaches von ${nu}. <b>R liegt nicht auf g</b>, es gibt eine Ebene.`, 6) },
    { eyebrow: "Schritt 4", title: "Die Ebenengleichung", dur: 11000, html: () =>
      rule("Ebene", M(`E: ${xv} = ${np} + ${vr} · ${nu} + ${vs} · ${nv}`), 0) +
      M(`E: ${xv} = ${vec(p0)} + ${vr} · ${vec(u0)} + ${vs} · ${vec(v0)}`, 1, "res") + fig({ E: 2, u: null, v: null }) },
    { eyebrow: "Zusammenfassung", title: "Ebene aus Gerade und Punkt", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Von g übernehmen: Stützvektor ${np} und Richtungsvektor ${nu}.</li><li>2. Spannvektor: ${nv} = ${nQR} = R − Q.</li><li>Liegt R auf g? ${nv} = ${vk} · ${nu}: ${vk} aus Zeile I berechnen, in II und III einsetzen. Passt ${vk} überall ⇒ R liegt auf g ⇒ keine Ebene.</li><li>Sonst: E: ${xv} = ${np} + ${vr} · ${nu} + ${vs} · ${nv}</li></ol>`, 0) }
  ]
};

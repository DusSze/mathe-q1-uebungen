/* Erklärung: Ebene aus drei Punkten (mit Kollinearitätsprüfung: k aus I, in II und III einsetzen) */
const nAB = arw("AB"), nAC = arw("AC"), nOA = arw("OA");
const R = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const PA = [1, 2, 0], PB = [3, 1, 2], PC = [2, 4, 1], vAB = sub(PB, PA), vAC = sub(PC, PA);
const dv = (S, F) => vec(S.map((b, i) => `${num(b)} − ${par(F[i])}`));
const fig = (o = {}) => {
  const f = new Fig({ dim: 3, s: 28, ax: [[-1, 3], [-1, 6], [-1, 4]] });
  if (o.E) f.poly([add(PA, mul(-.6, add(vAB, vAC))), add(PA, add(mul(1.6, vAB), mul(-.6, vAC))), add(PA, add(mul(1.6, vAB), mul(1.6, vAC))), add(PA, add(mul(-.6, vAB), mul(1.6, vAC)))], { d: o.E });
  f.point(PA, "A", { col: COL.a, dx: -14, dy: 16 }).point(PB, "B", { col: COL.bl }).point(PC, "C", { col: COL.b });
  if (o.v != null) f.arrow(PA, PB, { col: COL.bl, d: o.v, lab: "AB", side: 1 }).arrow(PA, PC, { col: COL.b, d: o.v + .8, lab: "AC", side: -1 });
  return f.svg();
};
const APP = {
  key: "ebene-erkl",
  steps: [
    { eyebrow: "Einstieg", title: "Drei Punkte, eine Ebene?", dur: 10000, html: () =>
      M(grp(pt("A", PA), pt("B", PB), pt("C", PC)), 0, "box") + fig({ E: 1.4 }) +
      say("Drei Punkte legen eine Ebene fest, wenn sie <b>nicht</b> auf einer Geraden liegen.", 2.2) },
    { eyebrow: "Schritt 1", title: "Verbindungsvektoren AB und AC", dur: 12000, html: () =>
      say("Berechne die Vektoren von A nach B und von A nach C: Spitze minus Fuß.", 0) + fig({ v: .6 }) +
      M(`${nAB} = ${dv(PB, PA)} = ${vec(vAB)}`, 2.2, "box") + M(`${nAC} = ${dv(PC, PA)} = ${vec(vAC)}`, 3.2, "box") },
    { eyebrow: "Schritt 2", title: "Kollinear? Erst die Vektorgleichung", dur: 11000, html: () =>
      say(`Liegen A, B, C auf einer Geraden, dann zeigen ${nAB} und ${nAC} in dieselbe Richtung. Dann gibt es eine Zahl ${vk} mit ${nAB} = ${vk} · ${nAC}.`, 0) +
      M(`${nAB} = ${vk} · ${nAC} &nbsp;⇒&nbsp; ${vec(vAB, "kb")} = ${vk} · ${vec(vAC, "k2")}`, 1.4, "box") +
      say("Schreib das immer zuerst so hin. Erst danach machst du daraus das LGS.", 2.8) },
    { eyebrow: "Schritt 2", title: "Als LGS schreiben, k aus Zeile I", dur: 12000, html: () =>
      M(`${vec(vAB, "kb")} = ${vk} · ${vec(vAC, "k2")}`, 0, "box") +
      say(`Jede Zeile der Vektorgleichung wird eine Zeile im LGS.`, .4) +
      sheet(lgs([0, 1, 2].map(i => R(["I", "II", "III"][i], `<span class="kb">${num(vAB[i])}</span>`, `<span class="k2">${term(vAC[i], vk, true)}</span>`)), { d: 1 }),
        lgs([R("I", vk, "2", { cls: "fin" })], { head: "Aus I: (hier steht schon nur k)", d: 2.4 })) +
      say(`Zeile I ergibt ${vk} = 2. Jetzt prüfst du, ob ${vk} = 2 auch in II und III passt.`, 3.4) },
    { eyebrow: "Schritt 2", title: "k in II und III einsetzen", dur: 12000, html: () =>
      sheet(lgs([R("II", '<span class="kb">−1</span>', '<span class="k2">2</span> · 2', { d: .4 }), R("⇔", "−1", "4", { eq: "≠", cls: "chg", d: 1.2 }), R("III", '<span class="kb">2</span>', '<span class="k2">1</span> · 2', { d: 2 }), R("⇔", "2", "2", { cls: "fin", d: 2.8 })], { head: `Setze ${vk} = 2 in II und III ein:`, d: .4 })) +
      verdict("ok", `In II kommt eine falsche Aussage heraus. ${vk} passt nicht überall ⇒ ${nAB} und ${nAC} sind <b>nicht kollinear</b>. A, B und C legen eine Ebene fest.`, 3.8) +
      warn("Passt k in allen Zeilen, sind die Vektoren kollinear. Dann liegen A, B, C auf einer Geraden und es gibt <b>keine</b> Ebene.", 5) },
    { eyebrow: "Schritt 3", title: "Die Ebenengleichung", dur: 12000, html: () =>
      rule("Ebene in Parameterform", M(`E: ${xv} = ${nOA} + ${vr} · ${nAB} + ${vs} · ${nAC}`), 0) +
      say(`Stützvektor ist der Ortsvektor von A. Spannvektoren sind ${nAB} und ${nAC}.`, .8) +
      M(`E: ${xv} = ${vec(PA)} + ${vr} · ${vec(vAB)} + ${vs} · ${vec(vAC)}`, 1.8, "res") + fig({ E: 2.8, v: null }) },
    { eyebrow: "Zusammenfassung", title: "Ebene aus drei Punkten", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>${nAB} = B − A und ${nAC} = C − A berechnen.</li><li>Kollinear? ${nAB} = ${vk} · ${nAC} als LGS: ${vk} aus Zeile I berechnen, in II und III einsetzen.</li><li>Passt ${vk} überall ⇒ kollinear ⇒ keine Ebene. Sonst: nicht kollinear.</li><li>E: ${xv} = ${nOA} + ${vr} · ${nAB} + ${vs} · ${nAC}</li></ol>`, 0) }
  ]
};

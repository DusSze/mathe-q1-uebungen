/* Erklärung: Punktprobe Punkt – Ebene (r und s mit I und II, Kontrolle mit III) */
const R_ = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const p = [1, 2, 0], u = [1, 1, 0], v = [2, -1, 1], P0 = [5, 3, 1], P1 = [5, 3, 2];
const eEq = `E: ${xv} = ${vec(p)} + ${vr} · ${vec(u)} + ${vs} · ${vec(v)}`;
const APP = {
  key: "pp-erkl",
  steps: [
    { eyebrow: "Einstieg", title: "Liegt der Punkt in der Ebene?", dur: 9000, html: () =>
      M(grp(eEq, pt("P", P0)), 0, "box") +
      say(`P liegt in E, wenn es Zahlen ${vr} und ${vs} gibt, mit denen die Ebenengleichung genau P ergibt.`, .8) },
    { eyebrow: "Schritt 1", title: "Gleichsetzen und LGS aufstellen", dur: 12000, html: () =>
      M(`${vec(p)} + ${vr} · ${vec(u)} + ${vs} · ${vec(v)} = ${vec(P0)}`, 0, "box") +
      sheet(lgs([R_("I", `1 + ${vr} + 2${vs}`, "5", { op: "− 1", opd: 2 }), R_("II", `2 + ${vr} − ${vs}`, "3", { op: "− 2", opd: 2 }), R_("III", vs, "1")], { d: .8 }),
        lgs([R_("I", `${vr} + 2${vs}`, "4", { cls: "chg" }), R_("II", `${vr} − ${vs}`, "1", { cls: "chg" }), R_("III", vs, "1")], { d: 3 })) +
      say("Ordnen: Zahlen ohne r und s nach rechts. Steht im Vektor eine 0, fällt der Teil weg.", 4) },
    { eyebrow: "Schritt 2", title: "r und s mit I und II", dur: 14000, html: () =>
      say(`III bleibt stehen, sie ist die Kontrolle. Rechne II − I, dann fällt ${vr} weg.`, 0) +
      sheet(lgs([R_("I", `${vr} + 2${vs}`, "4"), R_("II", `${vr} − ${vs}`, "1", { op: "II − I", opd: 1 }), R_("III", vs, "1")], { d: .4 }),
        lgs([R_("I", `${vr} + 2${vs}`, "4"), R_("II", `−3${vs}`, "−3", { cls: "chg", op: ": (−3)", opd: 2.6 }), R_("III", vs, "1")], { d: 1.8 }),
        lgs([R_("I", `${vr} + 2${vs}`, "4"), R_("II", vs, "1", { cls: "fin" }), R_("III", vs, "1")], { d: 3.2 }),
        lgs([R_("⇒", `${vr} + 2·1`, "4", { op: "− 2", opd: 4.8 }), R_("⇔", vr, "2", { cls: "fin", d: 5.2 })], { head: `Setze ${vs} = 1 in I ein:`, d: 4.2 })) },
    { eyebrow: "Schritt 3", title: "Kontrolle mit III", dur: 11000, html: () =>
      sheet(lgs([R_("⇒", "0·2 + 1·1", "1"), R_("⇔", "1", "1", { cls: "fin", d: 1.2 })], { head: `Setze ${vr} = 2 und ${vs} = 1 in III ein:`, d: .4 })) +
      verdict("ok", "Wahre Aussage. <b>P liegt in der Ebene E</b>.", 2.2) +
      M(`Probe: ${vec(p)} + 2 · ${vec(u)} + 1 · ${vec(v)} = ${vec(P0)} ✓`, 3.2) },
    { eyebrow: "Gegenbeispiel", title: "Wenn III nicht passt", dur: 12000, html: () =>
      M(grp(eEq, pt("P", P1)), 0, "box") +
      say(`Nur die dritte Koordinate ist anders. I und II sind gleich, also wieder ${vr} = 2 und ${vs} = 1.`, .8) +
      sheet(lgs([R_("⇒", "0·2 + 1·1", "2"), R_("⇔", "1", "2", { eq: "≠", cls: "chg", d: 2.6 })], { head: `Setze ${vr} = 2 und ${vs} = 1 in III ein:`, d: 1.8 })) +
      verdict("no", "Falsche Aussage (Widerspruch). <b>P liegt nicht in E</b>.", 3.6) },
    { eyebrow: "Zusammenfassung", title: "Punktprobe bei Ebenen", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Ortsvektor von P mit der Ebenengleichung gleichsetzen.</li><li>LGS (I, II, III) aufstellen und ordnen: Zahlen nach rechts.</li><li>Mit I und II ${vr} und ${vs} berechnen (III bleibt stehen).</li><li>Kontrolle: ${vr} und ${vs} in III einsetzen.</li><li>Wahre Aussage ⇒ P liegt in E. Falsche Aussage ⇒ P liegt nicht in E.</li></ol>`, 0) }
  ]
};

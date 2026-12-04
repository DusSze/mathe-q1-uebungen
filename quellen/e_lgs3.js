/* Erklärung: LGS mit 3 Variablen (Gauß-Algorithmus) */
const x1 = V("x₁", "vr"), x2 = V("x₂", "vs"), x3 = V("x₃", "vt");
const R = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const I0 = () => R("I", `${x1} + ${x2} + ${x3}`, "6");
const APP = {
  key: "lgs3-erkl",
  steps: [
    { eyebrow: "Einstieg", title: "Drei Gleichungen, drei Variablen", dur: 10000, html: () =>
      sheet(lgs([I0(), R("II", `2${x1} − ${x2} + ${x3}`, "3"), R("III", `${x1} + 2${x2} − ${x3}`, "2")], { d: 0 })) +
      say(`Gesucht sind ${x1}, ${x2} und ${x3}, die alle drei Gleichungen erfüllen.`, .8) +
      rule("Ziel: die Stufenform", `Unten steht nur noch eine Variable, darüber zwei, ganz oben drei. Dann kannst du von unten nach oben ausrechnen.`, 1.8) },
    { eyebrow: "Schritt 1", title: "x₁ aus II entfernen", dur: 13000, html: () =>
      say(`In II steht 2${x1}, in I steht ${x1}. Rechne II − 2·I, dann fällt ${x1} weg. I bleibt stehen.`, 0) +
      sheet(lgs([I0(), R("II", `2${x1} − ${x2} + ${x3}`, "3", { op: "II − 2·I", opd: 1 }), R("III", `${x1} + 2${x2} − ${x3}`, "2")], { d: .4 }),
        lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9", { cls: "chg" }), R("III", `${x1} + 2${x2} − ${x3}`, "2")], { d: 2.2 })) +
      say("Spalte für Spalte: 2 − 2·1 = 0, −1 − 2·1 = −3, 1 − 2·1 = −1, 3 − 2·6 = −9.", 3.4) },
    { eyebrow: "Schritt 1", title: "x₁ aus III entfernen", dur: 12000, html: () =>
      say(`In III steht ${x1}, in I auch. Rechne III − I.`, 0) +
      sheet(lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9"), R("III", `${x1} + 2${x2} − ${x3}`, "2", { op: "III − I", opd: 1 })], { d: .4 }),
        lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9"), R("III", `${x2} − 2${x3}`, "−4", { cls: "chg" })], { d: 2.2 })) },
    { eyebrow: "Schritt 2", title: "x₂ aus III entfernen: Stufenform", dur: 13000, html: () =>
      say(`Jetzt mit II die Variable ${x2} aus III entfernen. In II steht −3${x2}, in III ${x2}: Rechne 3·III + II.`, 0) +
      sheet(lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9"), R("III", `${x2} − 2${x3}`, "−4", { op: "3·III + II", opd: 1 })], { d: .4 }),
        lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9"), R("III", `−7${x3}`, "−21", { cls: "chg", op: ": (−7)", opd: 3.4 })], { d: 2.2 }),
        lgs([I0(), R("II", `−3${x2} − ${x3}`, "−9"), R("III", x3, "3", { cls: "fin" })], { d: 4.2 })) +
      say("Das ist die Stufenform. Aus III kannst du x₃ direkt ablesen.", 5) },
    { eyebrow: "Schritt 3", title: "Von unten nach oben einsetzen", dur: 14000, html: () =>
      sheet(lgs([R("⇒", `−3${x2} − 3`, "−9", { op: "+ 3", opd: 1.2 }), R("⇔", `−3${x2}`, "−6", { op: ": (−3)", opd: 2.2, d: 1.6 }), R("⇔", x2, "2", { cls: "fin", d: 2.6 })], { head: `Setze ${x3} = 3 in II ein:`, d: .4 }),
        lgs([R("⇒", `${x1} + 2 + 3`, "6", { op: "− 5", opd: 4.4 }), R("⇔", x1, "1", { cls: "fin", d: 4.8 })], { head: `Setze ${x2} = 2 und ${x3} = 3 in I ein:`, d: 3.6 })) +
      M(`𝕃 = {(1 | 2 | 3)}`, 5.6, "res") + say("Probe in II und III: 2 − 2 + 3 = 3 ✓ und 1 + 4 − 3 = 2 ✓", 6.4) },
    { eyebrow: "Zusammenfassung", title: "Gauß-Algorithmus", dur: 12000, html: () =>
      rule("So gehst du vor", `<ol><li>Mit I die Variable ${x1} aus II und III entfernen. I bleibt stehen.</li><li>Mit II die Variable ${x2} aus III entfernen: Stufenform.</li><li>III nach ${x3} auflösen.</li><li>Von unten nach oben einsetzen.</li><li>𝕃 notieren und Probe machen.</li></ol>`, 0) +
      warn("Nach jedem Schritt das ganze LGS neu aufschreiben. Die Umformung steht rechts hinter dem Strich, z. B. „II − 2·I“.", 1) }
  ]
};

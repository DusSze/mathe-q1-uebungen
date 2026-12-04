/* Erklärung: LGS mit 2 Variablen (Einsetzungs-, Gleichsetzungs-, Additionsverfahren) */
const x = V("x", "vr"), y = V("y", "vs");
const R = (l, lhs, rhs, o = {}) => Object.assign({ l, lhs, rhs }, o);
const APP = {
  key: "lgs2-erkl",
  steps: [
    { eyebrow: "Einstieg", title: "Was ist ein LGS?", dur: 10000, html: () =>
      say(`Ein lineares Gleichungssystem (LGS) besteht aus zwei Gleichungen mit zwei Variablen ${x} und ${y}.`, 0) +
      sheet(lgs([R("I", `${x} + ${y}`, "5"), R("II", `${x} − ${y}`, "1")], { d: .8 })) +
      say(`Gesucht sind Zahlen für ${x} und ${y}, die <b>beide</b> Gleichungen erfüllen. Hier: ${x} = 3 und ${y} = 2.`, 1.8) +
      rule("Drei Verfahren", "<ol><li>Einsetzungsverfahren</li><li>Gleichsetzungsverfahren</li><li>Additionsverfahren</li></ol>Bei allen dreien ist die Idee gleich: Eine Variable fällt weg.", 3) },
    { eyebrow: "Einsetzungsverfahren", title: "Eine Gleichung ist schon nach y aufgelöst", dur: 13000, html: () =>
      sheet(lgs([R("I", y, `2${x} − 1`), R("II", `3${x} + ${y}`, "9")], { d: 0 })) +
      say(`In I steht schon „${y} = …“. Setze den Term 2${x} − 1 für ${y} in II ein. Klammer setzen!`, .8) +
      sheet(lgs([R("", `3${x} + (2${x} − 1)`, "9", { d: 1.8 }), R("⇔", `5${x} − 1`, "9", { op: "+ 1", opd: 3, d: 2.6 }), R("⇔", `5${x}`, "10", { op: ": 5", opd: 4.2, d: 3.6 }), R("⇔", x, "2", { cls: "fin", d: 4.8 })], { head: "I in II einsetzen:", d: 1.8 })) },
    { eyebrow: "Einsetzungsverfahren", title: "Die zweite Variable berechnen", dur: 11000, html: () =>
      say(`Setze ${x} = 2 in I ein.`, 0) +
      sheet(lgs([R("⇒", y, "2 · 2 − 1", { d: .6 }), R("⇔", y, "3", { cls: "fin", d: 1.4 })], { head: `Setze ${x} = 2 in I ein:`, d: .6 })) +
      M(`𝕃 = {(2 | 3)}`, 2.4, "res") +
      say(`Probe in II: 3 · 2 + 3 = 9 ✓`, 3.2) },
    { eyebrow: "Gleichsetzungsverfahren", title: "Beide Gleichungen „y = …“", dur: 13000, html: () =>
      sheet(lgs([R("I", y, `2${x} − 1`), R("II", y, `−${x} + 5`)], { d: 0 })) +
      say(`Beide Gleichungen sind nach ${y} aufgelöst. Dann müssen die rechten Seiten gleich sein.`, .8) +
      sheet(lgs([R("", `2${x} − 1`, `−${x} + 5`, { op: `+ ${x}`, opd: 2.6, d: 1.8 }), R("⇔", `3${x} − 1`, "5", { op: "+ 1", opd: 3.8, d: 3.2 }), R("⇔", `3${x}`, "6", { op: ": 3", opd: 5, d: 4.4 }), R("⇔", x, "2", { cls: "fin", d: 5.6 })], { head: "Rechte Seiten gleichsetzen:", d: 1.8 })) +
      say(`Dann ${x} = 2 in I einsetzen: ${y} = 2 · 2 − 1 = 3. Also 𝕃 = {(2 | 3)}.`, 6.4) },
    { eyebrow: "Additionsverfahren", title: "Eine Variable fällt beim Addieren weg", dur: 13000, html: () =>
      sheet(lgs([R("I", `2${x} + 3${y}`, "13"), R("II", `4${x} − 3${y}`, "−1", { op: "II + I", opd: 1.2 })], { d: 0 })) +
      say(`In I steht +3${y}, in II steht −3${y}. Addierst du die Gleichungen, fällt ${y} weg.`, .6) +
      sheet(lgs([R("I", `2${x} + 3${y}`, "13", { d: 2 }), R("II", `6${x}`, "12", { cls: "chg", op: ": 6", opd: 3.2, d: 2 })]),
        lgs([R("I", `2${x} + 3${y}`, "13", { d: 3.8 }), R("II", x, "2", { cls: "fin", d: 3.8 })])) +
      say("Schreibe nach jedem Schritt das ganze LGS neu auf.", 4.6) },
    { eyebrow: "Additionsverfahren", title: "Erst multiplizieren, dann addieren", dur: 13000, html: () =>
      say(`Manchmal passt es nicht sofort. Dann multiplizierst du eine Gleichung so, dass vor ${y} Gegenzahlen stehen.`, 0) +
      sheet(lgs([R("I", `${x} + 2${y}`, "8", { op: "· 3", opd: 1.4 }), R("II", `2${x} − 3${y}`, "−5", { op: "· 2", opd: 1.4 })], { d: .6 }),
        lgs([R("I", `3${x} + 6${y}`, "24", { cls: "chg" }), R("II", `4${x} − 6${y}`, "−10", { cls: "chg", op: "II + I", opd: 3 })], { d: 2.2 }),
        lgs([R("I", `3${x} + 6${y}`, "24"), R("II", `7${x}`, "14", { cls: "chg", op: ": 7", opd: 4.4 })], { d: 3.6 }),
        lgs([R("I", `3${x} + 6${y}`, "24"), R("II", x, "2", { cls: "fin" })], { d: 5 })) +
      say(`Dann ${x} = 2 in I einsetzen: 2 + 2${y} = 8 ⇔ ${y} = 3.`, 5.8) },
    { eyebrow: "Zusammenfassung", title: "Welches Verfahren wann?", dur: 12000, html: () =>
      rule("Einsetzungsverfahren", `Eine Gleichung ist schon nach ${x} oder ${y} aufgelöst. Term in die <b>andere</b> Gleichung einsetzen (Klammer!).`, 0) +
      rule("Gleichsetzungsverfahren", `Beide Gleichungen sind nach derselben Variablen aufgelöst. Rechte Seiten gleichsetzen.`, .8) +
      rule("Additionsverfahren", `Vor einer Variablen stehen Gegenzahlen (oder du machst sie passend). Gleichungen addieren.`, 1.6) +
      rule("Immer am Ende", `Die zweite Variable berechnen, 𝕃 = {(${x} | ${y})} notieren, Probe machen.`, 2.4) }
  ]
};

/* ===== Baukasten für die Q1-Erklärseiten (Animationen) ===== */
/* --- Zahlen und Schreibweise --- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let v; do { v = rnd(a, b); } while (v === 0); return v; };
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const ensure = c => { if (!c) throw "retry"; };
const tryGen = gen => { for (let i = 0; i < 20000; i++) { try { return gen(); } catch (e) { if (e !== "retry") throw e; } } throw new Error("keine Aufgabe"); };
const num = n => (n < 0 ? "−" + (-n) : "" + n);
const par = n => (n < 0 ? "(−" + (-n) + ")" : "" + n);
/* Dezimalzahl mit Komma, d Nachkommastellen */
const dec = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace(".", ","); return s.startsWith("-") ? "−" + s.slice(1) : s; };
/* Brüche [z, n] */
const rat = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fr = ([n, d]) => d === 1 ? num(n) : `${n < 0 ? "−" : ""}<span class="fr"><span>${Math.abs(n)}</span><span>${d}</span></span>`;
const frp = q => q[1] === 1 ? par(q[0]) : `(${fr(q)})`;
const V = (name, cls = "") => `<span class="v ${cls}">${name}</span>`;
const vt = V("t", "vt"), vr = V("r", "vr"), vs = V("s", "vs"), vk = V("k", "vt");
const arw = name => `<span class="ar">${name}</span>`;
const xv = arw("x");
const vec = (arr, cls = "") => `<span class="vec ${cls}">${arr.map(x => `<span>${typeof x === "number" ? num(x) : x}</span>`).join("")}</span>`;
const pt = (name, P) => `<span class="pt">${name}(${P.map(num).join(" | ")})</span>`;
const grp = (...parts) => parts.map(p => `<span class="grp">${p}</span>`).join("");
const sq = n => `${par(n)}²`;
const root = inner => `<span class="sqrt">√<span>${inner}</span></span>`;
const len3 = a => Math.hypot(...a);
const dot3 = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const sub = (b, a) => b.map((x, i) => x - a[i]);
const add = (a, b) => a.map((x, i) => x + b[i]);
const mul = (k, a) => a.map(x => k * x);
/* Term c·v mit Vorzeichen; first = erstes Glied */
function term(c, v, first) {
  if (c === 0) return "";
  const a = Math.abs(c), body = v ? (a === 1 ? "" : a) + v : "" + a;
  return first ? (c < 0 ? "−" : "") + body : ` ${c < 0 ? "−" : "+"} ${body}`;
}
const expr = terms => { let h = "", first = true; for (const [c, v] of terms) { if (c === 0) continue; h += term(c, v, first); first = false; } return h || "0"; };
const opAdd = c => (c < 0 ? "− " + (-c) : "+ " + c);
/* Animation: Verzögerung in Sekunden */
const A = d => d == null ? "" : ` style="--d:${d}s"`;
const AC = d => d == null ? "" : " ani";
const say = (t, d) => `<p class="say${AC(d)}"${A(d)}>${t}</p>`;
const M = (html, d, cls = "") => `<div class="m ${cls}${AC(d)}"${A(d)}>${html}</div>`;
const rule = (h, body, d) => `<div class="rule${AC(d)}"${A(d)}><b class="h">${h}</b>${body}</div>`;
const warn = (body, d) => `<div class="warnbox${AC(d)}"${A(d)}>${body}</div>`;
const verdict = (cls, body, d) => `<div class="verdict ${cls}${AC(d)}"${A(d)}>${body}</div>`;

/* --- LGS-Block: Zeilen {l, lhs, rhs, op, cls, d} – Umformung mit Dirigentenstrich rechts --- */
function lgs(rows, o = {}) {
  let h = `<div class="blk">`;
  if (o.head) h += `<div class="head${AC(o.d)}"${A(o.d)}>${o.head}</div>`;
  rows.forEach(r => {
    const d = r.d ?? o.d, hl = r.cls ? " " + r.cls : "";
    const cell = (cls, x) => `<div class="c ${cls}${hl}${AC(d)}"${A(d)}><span>${x}</span></div>`;
    h += cell("lab", r.l) + cell("lhs", r.lhs) + cell("eq", r.eq || "=") + cell("rhs", r.rhs);
    const od = r.opd ?? d;
    h += r.op ? `<div class="c op${AC(od)}"${A(od)}><span>${r.op}</span></div>` : `<div class="c op empty"></div>`;
  });
  return h + `</div>`;
}
const sheet = (...blocks) => `<div class="sheet">${blocks.join("")}</div>`;

/* --- Zeichnungen: 2D-Gitter oder 3D-Schrägbild (x1 schräg nach vorn, x2 nach rechts, x3 nach oben) --- */
const COL = { a: "var(--ca)", b: "var(--cb)", g: "var(--cg)", r: "var(--c1)", bl: "var(--c2)", gr: "var(--c3)", ink: "var(--ink)", ax: "var(--axis)" };
class Fig {
  constructor(o) {
    this.o = Object.assign({ dim: 3, s: 26, ax: [[-1, 5], [-1, 5], [-1, 5]], grid: true }, o);
    this.parts = []; this.box = [1e9, 1e9, -1e9, -1e9];
    const c = 0.3536;
    this.P = this.o.dim === 2 ? p => [this.o.s * p[0], -this.o.s * p[1]]
      : p => [this.o.s * (p[1] - c * p[0]), -this.o.s * (p[2] - c * p[0])];
    if (this.o.axes !== false) this.axes();
  }
  fit(x, y, r = 0) { const b = this.box; b[0] = Math.min(b[0], x - r); b[1] = Math.min(b[1], y - r); b[2] = Math.max(b[2], x + r); b[3] = Math.max(b[3], y + r); }
  add(h) { this.parts.push(h); return this; }
  axes() {
    const o = this.o, s = [];
    if (o.dim === 2) {
      const [[x0, x1], [y0, y1]] = o.ax;
      if (o.grid) for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        if (x < x1) { const p = this.P([x, y]), q = this.P([x + 1, y]); s.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--grid)" stroke-width="1"/>`); }
        if (y < y1) { const p = this.P([x, y]), q = this.P([x, y + 1]); s.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--grid)" stroke-width="1"/>`); }
      }
      s.push(this.axisLine([x0 - .3, 0], [x1 + .6, 0], "x"), this.axisLine([0, y0 - .3], [0, y1 + .6], "y"));
      for (let x = x0; x <= x1; x++) if (x) { const p = this.P([x, 0]); s.push(`<text x="${p[0]}" y="${p[1] + 15}" font-size="10" fill="var(--muted)" text-anchor="middle">${num(x)}</text>`); }
      for (let y = y0; y <= y1; y++) if (y) { const p = this.P([0, y]); s.push(`<text x="${p[0] - 9}" y="${p[1] + 4}" font-size="10" fill="var(--muted)" text-anchor="end">${num(y)}</text>`); }
    } else {
      const names = ["x₁", "x₂", "x₃"];
      for (let i = 0; i < 3; i++) {
        const a = [0, 0, 0], b = [0, 0, 0]; a[i] = o.ax[i][0] - .2; b[i] = o.ax[i][1] + .8;
        s.push(this.axisLine(a, b, names[i]));
        for (let k = o.ax[i][0]; k <= o.ax[i][1]; k++) if (k) {
          const p = [0, 0, 0]; p[i] = k; const q = this.P(p), t = i === 1 ? [0, 4] : [4, 0];
          s.push(`<line x1="${q[0] - t[0]}" y1="${q[1] - t[1]}" x2="${q[0] + t[0]}" y2="${q[1] + t[1]}" stroke="var(--axis)" stroke-width="1.2"/>`);
        }
      }
    }
    this.parts.push(`<g>${s.join("")}</g>`);
  }
  axisLine(a, b, name) {
    const p = this.P(a), q = this.P(b); this.fit(...p); this.fit(...q, 14);
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]), h = 8;
    const l = [q[0] - h * Math.cos(ang - .4), q[1] - h * Math.sin(ang - .4)], r = [q[0] - h * Math.cos(ang + .4), q[1] - h * Math.sin(ang + .4)];
    const lx = q[0] + 13 * Math.cos(ang) + (Math.abs(Math.cos(ang)) > .9 ? 0 : 10), ly = q[1] + 13 * Math.sin(ang) + (Math.abs(Math.cos(ang)) > .9 ? 4 : 0);
    return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--axis)" stroke-width="1.6"/><polygon points="${q[0]},${q[1]} ${l[0]},${l[1]} ${r[0]},${r[1]}" fill="var(--axis)"/>` +
      `<text x="${lx}" y="${ly}" font-size="14" font-style="italic" fill="var(--muted)" text-anchor="middle">${name}</text>`;
  }
  /* Pfeil von a nach b; o: col, w, lab, side (Beschriftung links/rechts), d (Verzögerung), dash */
  arrow(a, b, o = {}) {
    const p = this.P(a), q = this.P(b), col = o.col || COL.ink, w = o.w || 3.2;
    this.fit(...p); this.fit(...q);
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]), h = 12, L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const e = [q[0] - (h - 2) * Math.cos(ang), q[1] - (h - 2) * Math.sin(ang)];
    const l = [q[0] - h * Math.cos(ang - .42), q[1] - h * Math.sin(ang - .42)], r = [q[0] - h * Math.cos(ang + .42), q[1] - h * Math.sin(ang + .42)];
    const d = o.d;
    let s = `<g${d != null ? ` class="ani"${A(d)}` : ""}>`;
    s += L > h ? `<line class="${d != null ? "drw" : ""}"${A(d)} pathLength="1" x1="${p[0]}" y1="${p[1]}" x2="${e[0]}" y2="${e[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>` : "";
    s += `<polygon class="${d != null ? "ani" : ""}"${A(d != null ? d + .7 : null)} points="${q[0]},${q[1]} ${l[0]},${l[1]} ${r[0]},${r[1]}" fill="${col}"/>`;
    if (o.lab) {
      const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], side = o.side || 1, dd = o.ld || 16;
      const nx = -Math.sin(ang) * side, ny = Math.cos(ang) * side;
      const x = m[0] + nx * dd + (o.lx || 0), y = m[1] + ny * dd + (o.ly || 0);
      this.fit(x, y, 16);
      s += `<g class="${d != null ? "ani" : ""}"${A(d != null ? d + .8 : null)}>${this.label(x, y, o.lab, col, o.vecLab !== false)}</g>`;
    }
    return this.add(s + `</g>`);
  }
  label(x, y, t, col, vecLab) {
    const len = t.replace(/<[^>]+>/g, "").length, wd = 8.5 * len;
    return `<text x="${x}" y="${y + 6}" fill="${col}" font-family="Times New Roman, serif" font-style="italic" font-weight="700" font-size="19" text-anchor="middle">${t}</text>` +
      (vecLab ? `<path d="M${x - wd / 2} ${y - 11} h${wd} m-3.5 -3.5 l3.5 3.5 l-3.5 3.5" stroke="${col}" stroke-width="1.6" fill="none"/>` : "");
  }
  /* Punkt mit Name; o: col, d, dx, dy, coords (Koordinaten anzeigen) */
  point(a, name, o = {}) {
    const p = this.P(a), col = o.col || COL.ink, d = o.d;
    const tx = p[0] + (o.dx ?? 9), ty = p[1] + (o.dy ?? -9);
    this.fit(...p, 6); if (name) this.fit(tx + (o.dx < 0 ? -40 : 40), ty, 10);
    return this.add(`<g${d != null ? ` class="ani"${A(d)}` : ""}><circle cx="${p[0]}" cy="${p[1]}" r="${o.r || 5}" fill="${col}" stroke="var(--card)" stroke-width="1.5"/>` +
      (name ? `<text x="${tx}" y="${ty}" fill="${col}" font-size="${o.fs || 15}" font-weight="800" text-anchor="${o.dx < 0 ? "end" : "start"}">${name}</text>` : "") + `</g>`);
  }
  /* Strecke / Linienzug */
  path(pts, o = {}) {
    const P = pts.map(p => this.P(p)); P.forEach(p => this.fit(...p));
    const d = o.d, dr = o.draw && d != null;
    return this.add(`<polyline class="${dr ? "drw" : d != null ? "ani" : ""}"${A(d)} ${dr ? 'pathLength="1"' : ""} points="${P.map(p => p.join(",")).join(" ")}" fill="none" stroke="${o.col || COL.ax}" stroke-width="${o.w || 2}" ${o.dash && !dr ? `stroke-dasharray="${o.dash}"` : ""} stroke-linecap="round" stroke-linejoin="round" opacity="${o.op ?? 1}"/>`);
  }
  /* Gerade durch a mit Richtung u, von t0 bis t1 */
  line(a, u, t0, t1, o = {}) {
    const p = add(a, mul(t0, u)), q = add(a, mul(t1, u));
    this.path([p, q], Object.assign({ w: 2.4, col: COL.ink, draw: true }, o));
    if (o.lab) { const P = this.P(q); this.fit(P[0] + 12, P[1], 14); this.add(`<text${o.d != null ? ` class="ani"${A(o.d + .6)}` : ""} x="${P[0] + (o.lx ?? 10)}" y="${P[1] + (o.ly ?? 4)}" fill="${o.col || COL.ink}" font-family="Times New Roman, serif" font-style="italic" font-weight="700" font-size="19">${o.lab}</text>`); }
    return this;
  }
  /* Koordinatenweg von O zum Punkt (gestrichelt) */
  walk(a, o = {}) {
    const pts = this.o.dim === 2 ? [[a[0], 0], a] : [[a[0], 0, 0], [a[0], a[1], 0], a];
    return this.path(pts, Object.assign({ dash: "4 4", col: COL.ax, w: 1.6 }, o));
  }
  text(a, t, o = {}) { const p = this.P(a); this.fit(p[0], p[1], 20); return this.add(`<text${o.d != null ? ` class="ani"${A(o.d)}` : ""} x="${p[0] + (o.dx || 0)}" y="${p[1] + (o.dy || 0)}" fill="${o.col || COL.ink}" font-size="${o.fs || 15}" font-weight="${o.fw || 700}" text-anchor="${o.anchor || "middle"}">${t}</text>`); }
  /* rechter Winkel am Punkt v zwischen Richtungen (Bildschirm) */
  rangle(v, a, b, o = {}) {
    const V0 = this.P(v), Pa = this.P(a), Pb = this.P(b), k = 11;
    const ua = [(Pa[0] - V0[0]), (Pa[1] - V0[1])], ub = [(Pb[0] - V0[0]), (Pb[1] - V0[1])];
    const la = Math.hypot(...ua), lb = Math.hypot(...ub);
    const p1 = [V0[0] + ua[0] / la * k, V0[1] + ua[1] / la * k], p3 = [V0[0] + ub[0] / lb * k, V0[1] + ub[1] / lb * k], p2 = [p1[0] + ub[0] / lb * k, p1[1] + ub[1] / lb * k];
    return this.add(`<path${o.d != null ? ` class="ani"${A(o.d)}` : ""} d="M${p1.join(",")} L${p2.join(",")} L${p3.join(",")}" fill="none" stroke="${o.col || COL.ink}" stroke-width="1.8"/><circle${o.d != null ? ` class="ani"${A(o.d)}` : ""} cx="${(V0[0] + p2[0]) / 2}" cy="${(V0[1] + p2[1]) / 2}" r="1.8" fill="${o.col || COL.ink}"/>`);
  }
  raw(h) { return this.add(h); }
  /* gefüllte Fläche (z. B. Ebenenstück) */
  poly(pts, o = {}) { const P = pts.map(p => this.P(p)); P.forEach(p => this.fit(...p));
    return this.add(`<polygon${o.d != null ? ` class="ani"${A(o.d)}` : ""} points="${P.map(p => p.join(",")).join(" ")}" fill="${o.fill || "rgba(10,91,214,.12)"}" stroke="${o.col || "rgba(10,91,214,.5)"}" stroke-width="1.5"/>`); }
  svg(cls = "") {
    const b = this.box, m = 10;
    return `<svg class="fig ${cls}" viewBox="${b[0] - m} ${b[1] - m} ${b[2] - b[0] + 2 * m} ${b[3] - b[1] + 2 * m}" role="img" aria-label="Zeichnung">${this.parts.join("")}</svg>`;
  }
}
/* Winkelbogen in einer ebenen Zeichnung (Bildschirmkoordinaten) */
function arcSvg(c, r, a1, a2, o = {}) {
  const p1 = [c[0] + r * Math.cos(a1), c[1] - r * Math.sin(a1)], p2 = [c[0] + r * Math.cos(a2), c[1] - r * Math.sin(a2)];
  const big = Math.abs(a2 - a1) > Math.PI ? 1 : 0;
  return `<path${o.d != null ? ` class="ani"${A(o.d)}` : ""} d="M${c[0]},${c[1]} L${p1[0]},${p1[1]} A${r},${r} 0 ${big} 0 ${p2[0]},${p2[1]} Z" fill="${o.fill || "rgba(224,123,0,.2)"}" stroke="${o.col || "var(--ca)"}" stroke-width="2.2"/>`;
}

/* ===== Engine: Erklärung (Folien) + Übung (Selbst rechnen / Vormachen / Neue Aufgabe) ===== */
/* Kästchen in Übungsschritten: B() gibt einen Platzhalter ⟦i⟧ zurück, die Antwort steht in BX */
let BX = [];
const fmtNum = x => Number.isInteger(x) ? num(x) : dec(x, 2).replace(/,?0+$/, "");
const B = (ans, o = {}) => { BX.push({ ans, tol: o.tol ?? (Number.isInteger(ans) ? 1e-9 : 6e-4), shown: o.shown ?? fmtNum(ans), w: o.w }); return "⟦" + (BX.length - 1) + "⟧"; };
const vecB = arr => vec(arr.map(x => B(x)));
/* Übungsaufgabe bauen: gen liefert { title, q, steps: [{ t, say, m, how, tips, choice }], done } */
const makeEx = gen => tryGen(() => { BX = []; const T = gen(); T.boxes = BX; return T; });

function startApp(APP) {
  const $ = id => document.getElementById(id);
  const stage = $("stage"), prog = $("progress"), prev = $("prev"), next = $("next"), playBtn = $("play");
  const steps = APP.steps, key = "q1anim-" + APP.key;
  const LINK = APP.target; /* nur Erklärung: Übungen liegen auf der Seite APP.target */
  if (LINK) APP.exercises = [() => ({ title: "", q: "", steps: [], done: "" })];
  let mode = "erkl", cur = 0, timer = null, task = null, solved = [], gi = Math.floor(Math.random() * APP.exercises.length);
  const newTask = () => { gi = (gi + 1) % APP.exercises.length; task = makeEx(APP.exercises[gi]); solved = []; cur = 0; };
  window.__task = () => task;

  /* ---------- Darstellung ---------- */
  const inputHTML = i => `<input class="box${task.boxes[i].w ? " w" : ""}" data-i="${i}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ergebnis">`;
  const fill = (h, live) => (h || "").replace(/⟦(\d+)⟧/g, (_, i) => live ? inputHTML(+i) : `<span class="hl">${task.boxes[+i].shown}</span>`);
  const nSteps = () => task.steps.length;
  const isLive = j => mode === "ueben" && j === cur && !solved[j];

  function renderEx(animate) {
    const n = nSteps(), s = cur > 0 ? task.steps[cur - 1] : null;
    let head = cur === 0 ? `<p class="eyebrow">${mode === "vor" ? "Vormachen" : "Selbst rechnen"} · Aufgabe</p><h2>${task.title}</h2>`
      : `<p class="eyebrow">${mode === "vor" ? "Vormachen" : "Selbst rechnen"} · Schritt ${cur} von ${n}</p><h2>${s.t}</h2>${s.say ? `<p class="say">${s.say}</p>` : ""}`;
    let body = `<div class="exq">${task.q}</div><div class="exlist">`;
    task.steps.forEach((st, k) => {
      const j = k + 1; if (j > cur) return;
      const live = isLive(j), fresh = animate && j === cur ? " ani" : "";
      body += `<div class="exstep${j === cur ? " now" : ""}${fresh}" style="--d:.15s"><div class="exh"><span class="exn">${j}</span>${st.t}</div>` +
        (st.m ? `<div class="exm">${fill(st.m, live)}</div>` : "") +
        (st.how && !live ? `<div class="exhow">${fill(st.how, false)}</div>` : "") +
        (st.choice && !live ? `<div class="verdict ${st.choice.cls || "info"}">${st.choice.opts[st.choice.ans]}</div>` : "") + `</div>`;
    });
    body += `</div>`;
    if (mode === "ueben" && cur === 0) body += `<div class="actions"><button class="btn primary" id="go" type="button">Los geht's ▶</button></div>`;
    if (mode === "ueben" && cur > 0 && !solved[cur]) {
      const tl = s.tips && s.tips.length ? `<button class="link" id="tip" type="button" data-n="0">Tipp 1 anzeigen</button>` : "";
      if (s.choice) body += `<div class="actions"><div class="choices">${s.choice.opts.map((o, i) => `<button class="btn choice" data-c="${i}" type="button">${o}</button>`).join("")}</div>${tl}</div>`;
      else if (/⟦\d+⟧/.test(s.m || "")) body += `<div class="actions"><button class="btn primary" id="check" type="button">Prüfen</button>${tl}<button class="link" id="show" type="button">Lösung zeigen</button></div>`;
      else body += `<div class="actions"><button class="btn primary" id="go" type="button">Verstanden, weiter ▶</button></div>`;
      body += `<div id="tips"></div><div id="out"></div>`;
    }
    if (cur === n && (mode === "vor" || solved[n])) body += `<div class="fin-card${animate ? " ani" : ""}" style="--d:.4s"><h3>${mode === "ueben" ? "Super, geschafft! 🎉" : "Fertig!"}</h3>${task.done}
      <div class="actions"><button class="btn primary" id="again2" type="button">🎲 Neue Aufgabe</button>${mode === "vor" ? `<button class="btn ghost" id="toUeben" type="button">✏️ Jetzt selbst rechnen</button>` : ""}</div></div>`;
    stage.innerHTML = head + body;
    prog.innerHTML = Array.from({ length: n + 1 }, (_, i) => `<button type="button" data-go="${i}" ${i === cur ? 'aria-current="step"' : ""} class="${i < cur ? "done" : ""}" ${mode === "ueben" ? "disabled" : ""}>${i === 0 ? "▶" : i}</button>`).join("");
    if (animate && cur > 0) setTimeout(() => { const el = stage.querySelector(".exstep.now"); if (el) { const r = el.getBoundingClientRect(); const over = r.bottom - window.innerHeight + 140; if (over > 0) window.scrollBy({ top: over, behavior: "smooth" }); } }, 100);
    const first = stage.querySelector("input.box"); if (first && animate && mode === "ueben") setTimeout(() => first.focus({ preventScroll: true }), 500);
  }
  function renderErkl(animate) {
    const s = steps[cur];
    stage.innerHTML = `<p class="eyebrow">${s.eyebrow}</p><h2>${s.title}</h2>${s.html()}<button class="replay" type="button" id="again">Animation nochmal abspielen</button>` +
      (cur === steps.length - 1 ? (LINK ? `<div class="actions"><a class="btn primary" href="${LINK}#vor" style="text-decoration:none">👀 Beispiel vormachen lassen</a><a class="btn ghost" href="${LINK}#ueben" style="text-decoration:none">✏️ Selbst rechnen</a></div>`
        : `<div class="actions"><button class="btn primary" id="toVor" type="button">👀 Beispiel vormachen lassen</button><button class="btn ghost" id="toUeben" type="button">✏️ Selbst rechnen</button></div>`) : "");
    prog.innerHTML = steps.map((_, i) => `<button type="button" data-go="${i}" ${i === cur ? 'aria-current="step"' : ""} class="${i < cur ? "done" : ""}" aria-label="Schritt ${i + 1}">${i + 1}</button>`).join("");
    try { localStorage.setItem(key, cur); } catch (e) {}
  }
  function render(animate = true) {
    stage.className = animate ? "anim" : "";
    document.querySelectorAll("#modes [data-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode));
    $("controls").style.display = mode === "ueben" ? "none" : "";
    const last = mode === "erkl" ? steps.length - 1 : nSteps();
    prev.disabled = cur === 0;
    next.textContent = cur === last ? (mode === "erkl" ? "Von vorne" : "Neue Aufgabe") : "Weiter";
    if (mode === "erkl") renderErkl(animate); else renderEx(animate);
  }
  function setMode(m, fresh) { stopPlay(); if (m !== "erkl" && (fresh || mode === "erkl" || !task || (m === "ueben" && mode === "vor"))) newTask(); if (m === "ueben" && mode === "vor") { solved = []; } mode = m; cur = m === "ueben" ? 1 : 0; render(); $("card").scrollIntoView({ block: "start", behavior: "smooth" }); }
  function go(i) {
    const last = mode === "erkl" ? steps.length - 1 : nSteps();
    if (i > last) { if (mode === "erkl") i = 0; else { newTask(); i = 0; } }
    cur = Math.max(0, i); render();
  }

  /* ---------- Prüfen ---------- */
  function parse(s) {
    s = s.replace(/[−–]/g, "-").replace(/\s+/g, "").replace(",", ".").replace(/°$/, "");
    if (s === "") return null;
    let m = s.match(/^([+-]?)(\d+(?:\.\d+)?|\.\d+)(?:\/(\d+(?:\.\d+)?))?$/);
    if (!m) { m = s.match(/^\((-?\d+(?:\.\d+)?)\)$/); return m ? Number(m[1]) : NaN; }
    const v = Number(m[2]) / (m[3] ? Number(m[3]) : 1);
    return m[1] === "-" ? -v : v;
  }
  function advance() { if (cur < nSteps()) { cur++; render(); } else render(false); }
  function check() {
    let empty = 0, wrong = 0;
    stage.querySelectorAll("input.box").forEach(inp => {
      inp.classList.remove("ok", "bad"); const v = parse(inp.value); if (v === null) { empty++; return; }
      const b = task.boxes[+inp.dataset.i], ok = !isNaN(v) && Math.abs(v - b.ans) <= b.tol;
      inp.classList.add(ok ? "ok" : "bad"); if (!ok) wrong++;
    });
    const out = $("out");
    if (!wrong && !empty) { out.innerHTML = `<div class="fb ok">Richtig! ✓</div>`; solved[cur] = true; setTimeout(advance, 800); }
    else if (wrong) out.innerHTML = `<div class="fb no">Die orangen Kästchen stimmen noch nicht. Achte auf die Vorzeichen und schau dir einen Tipp an.</div>`;
    else out.innerHTML = `<div class="fb no">Bisher alles richtig. Fülle noch die leeren Kästchen aus.</div>`;
  }
  function choose(btn) {
    const s = task.steps[cur - 1], i = +btn.dataset.c;
    if (i === s.choice.ans) { btn.classList.add("right"); stage.querySelectorAll(".choice").forEach(b => b.disabled = true); $("out").innerHTML = `<div class="fb ok">Richtig! ✓</div>`; solved[cur] = true; setTimeout(advance, 800); }
    else { btn.classList.add("wrong"); $("out").innerHTML = `<div class="fb no">${s.choice.why || "Das stimmt noch nicht. Schau dir den Tipp an."}</div>`; }
  }
  function showTip(btn) {
    const t = task.steps[cur - 1].tips, n = +btn.dataset.n; if (n >= t.length) return;
    $("tips").insertAdjacentHTML("beforeend", `<div class="hint">💡 <b>Tipp ${n + 1}:</b> ${fill(t[n], false)}</div>`);
    btn.dataset.n = n + 1; if (n + 1 >= t.length) { btn.textContent = "Alle Tipps angezeigt"; btn.disabled = true; } else btn.textContent = `Tipp ${n + 2} anzeigen`;
  }

  /* ---------- Abspielen ---------- */
  function schedule() {
    clearTimeout(timer);
    const last = mode === "erkl" ? steps.length - 1 : nSteps();
    if (cur >= last) { timer = setTimeout(stopPlay, 100); return; }
    const d = mode === "erkl" ? (steps[cur].dur || 10000) : 6500;
    timer = setTimeout(() => { go(cur + 1); schedule(); }, d);
  }
  function startPlay() { const last = mode === "erkl" ? steps.length - 1 : nSteps(); if (cur >= last) { if (mode === "vor") newTask(); cur = 0; } playBtn.textContent = "⏸ Pause"; playBtn.setAttribute("aria-pressed", "true"); render(); schedule(); }
  function stopPlay() { clearTimeout(timer); timer = null; playBtn.textContent = "▶ Automatisch abspielen"; playBtn.setAttribute("aria-pressed", "false"); }

  playBtn.addEventListener("click", () => (timer ? stopPlay() : startPlay()));
  prev.addEventListener("click", () => { stopPlay(); cur > 0 && go(cur - 1); });
  next.addEventListener("click", () => { stopPlay(); go(cur + 1); });
  prog.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b && !b.disabled) { stopPlay(); go(+b.dataset.go); } });
  if (!LINK) $("modes").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    if (b.id === "newTask") { stopPlay(); if (mode === "erkl") mode = "ueben"; newTask(); cur = mode === "ueben" ? 1 : 0; render(); } else setMode(b.dataset.mode); });
  stage.addEventListener("click", e => {
    const id = e.target.id;
    if (id === "again") { stage.className = ""; void stage.offsetWidth; stage.className = "anim"; }
    if (id === "toVor") setMode("vor");
    if (id === "toUeben") setMode("ueben", mode === "vor");
    if (id === "again2") { newTask(); cur = mode === "ueben" ? 1 : 0; render(); }
    if (id === "go") { solved[cur] = true; advance(); }
    if (id === "check") check();
    if (id === "show") { solved[cur] = true; render(false); setTimeout(advance, 1600); }
    if (id === "tip") showTip(e.target);
    const c = e.target.closest(".choice"); if (c && !c.disabled) choose(c);
  });
  stage.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("input.box")) check(); });
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, select") || mode === "ueben") return;
    if (e.key === "ArrowRight") next.click();
    if (e.key === "ArrowLeft" && cur > 0) prev.click();
  });
  try { const s0 = parseInt(localStorage.getItem(key), 10); if (s0 >= 0 && s0 < steps.length) cur = s0; } catch (e) {}
  render();
}
/* Vektoren mit ganzzahliger Länge: |(a,b,c)| = L */
const NICE = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [3, 4, 12, 13], [0, 3, 4, 5], [0, 6, 8, 10], [2, 4, 4, 6], [3, 6, 6, 9], [0, 5, 12, 13], [2, 2, 1, 3], [1, 2, 2, 3], [4, 4, 2, 6], [6, 3, 2, 7]];
const niceVec = (max = 12) => tryGen(() => { const t = pick(NICE); const v = shuffle(t.slice(0, 3)).map(x => x * pick([1, -1])); ensure(v.every(x => Math.abs(x) <= max)); return { v, L: t[3] }; });

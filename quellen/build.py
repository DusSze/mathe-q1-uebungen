"""Baut die Erklärseiten (Animationen) der Q1-App: kit.css + kit.js + <seite>.js -> ../<datei>.html
Aufruf: python3 quellen/build.py"""
import json, pathlib
Q = pathlib.Path(__file__).parent
ROOT = Q.parent
SEITEN = [
    # datei, quelle, titel, untertitel, logo
    ("vektoren-bestimmen.html", "s1_vektoren.js", "Vektoren bestimmen", "Verbindungsvektor zwischen zwei Punkten", "A→B"),
    ("vektor-laenge.html", "s2_laenge.js", "Länge von Vektoren", "Betrag eines Vektors und Abstand zweier Punkte", "|v|"),
    ("vektor-winkel.html", "s3_winkel.js", "Winkel zwischen Vektoren", "Skalarprodukt und Kosinus-Formel", "∢ α"),
    ("gerade-aufstellen.html", "s4_gerade.js", "Gerade aus zwei Punkten", "Stützvektor und Richtungsvektor", "g:"),
    ("punktprobe-gerade.html", "s5_punktprobe.js", "Punktprobe bei Geraden", "Liegt der Punkt auf der Geraden?", "R∈g ?"),
    ("lagebeziehung-geraden.html", "s6_lage.js", "Lagebeziehung von Geraden", "identisch, parallel, schneidend oder windschief", "g | h"),
]
css = (Q / "kit.css").read_text()
kit = (Q / "kit.js").read_text()
for datei, quelle, titel, unter, logo in SEITEN:
    if not (Q / quelle).exists():
        continue
    js = (Q / quelle).read_text()
    html = f"""<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titel}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Lexend:wght@400;500;700&display=swap">
<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0033ff"><link rel="apple-touch-icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes">
<style>
{css}</style>
</head>
<body>
<div class="wrap">
  <a class="back" href="index.html">← Alle Übungen</a>
  <header class="bar">
    <div class="logo" aria-hidden="true"><div>{logo}</div></div>
    <div>
      <h1>{titel}</h1>
      <p>Mathematik Q1 · {unter} · Schritt für Schritt erklärt</p>
    </div>
  </header>
  <main class="card" id="card" aria-live="polite">
    <nav class="progress" id="progress" aria-label="Schritte"></nav>
    <div id="stage"></div>
    <div class="controls">
      <button class="btn ghost" id="prev" type="button">Zurück</button>
      <button class="btn play" id="play" type="button">▶ Automatisch abspielen</button>
      <button class="btn primary" id="next" type="button">Weiter</button>
    </div>
  </main>
  <footer>Tipp: Mit „Automatisch abspielen“ läuft die Erklärung wie ein Video. Du kannst auch mit den Pfeiltasten ← → blättern. Am Ende kannst du selbst üben – mit „Neue Aufgaben“ so oft du willst.</footer>
</div>
<script>
{kit}
{js}
startApp(APP);
</script>
</body>
</html>
"""
    (ROOT / datei).write_text(html)
    print("gebaut:", datei, len(html))

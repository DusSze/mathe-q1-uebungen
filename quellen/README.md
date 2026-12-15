# Quellen der Erklärseiten (Animationen)

Die Erklärseiten (Vektoren bestimmen bis Lagebeziehung, dazu Normalenvektor, Punktprobe mit der Koordinatenform, Koordinatenform, Parameterform → Koordinatenform, Drei Punkte → Koordinatenform) werden aus diesen Dateien gebaut:

- `kit.css`, `kit.js`: gemeinsames Aussehen, Folien-Engine (Weiter/Zurück/Automatisch abspielen), 3D-Schrägbilder, LGS mit Dirigentenstrich, Übungen mit Prüfen/Tipps/Lösung
- `s1_vektoren.js` … `s12_punktprobe_kf.js`: Inhalt je Seite (Folien + Zufallsgenerator der Übungen)

Bauen: `python3 quellen/build.py` schreibt die fertigen HTML-Dateien ins Hauptverzeichnis.

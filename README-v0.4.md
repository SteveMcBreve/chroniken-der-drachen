# Chroniken der Drachen – Version 0.4
## Die elfische Lernakademie

Kostenloses, statisches D&D-2024-Kampagnenportal. Grundlage ist die vollständige Version 0.3.3; Lexika, PDF-Importer, Charakterbogen und Archiv bleiben erhalten. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. Alle bisher gekennzeichneten unsicheren Lizenzen bleiben unter Vorbehalt.

## Installation / Update
1. Exportiere alle vorhandenen Charaktere als JSON-Sicherung und sichere den Projektordner.
2. Entpacke die ZIP-Datei. Öffne den Ordner `elfenportal-0.4` in Visual Studio Code.
3. Bei einem Update kopiere den **Inhalt** dieses Ordners (inkl. `.nojekyll`) in dein bestehendes Projekt. Ersetze gleichnamige Dateien, behalte eigene Anpassungen nur nach einem Vergleich bei.
4. Öffne `index.html` oder starte im Projektordner einen lokalen Webserver mit Python: Windows `py -m http.server 8000`; macOS/Linux `python3 -m http.server 8000`. Öffne `http://localhost:8000/#academy`.
5. Für GitHub Pages: Übertrage alle Projektdateien in das bisherige Repository, `index.html` muss in der veröffentlichten Wurzel liegen. Bei einer Neuinstallation: öffentliches Repository erstellen, Dateien hochladen, Settings → Pages → Deploy from a branch → main / (root) → Save. Nach erfolgreichem Deployment ist `https://BENUTZERNAME.github.io/REPOSITORY/#academy` erreichbar. Keine Veröffentlichung wurde durch diese ZIP vorgenommen.

## Lernakademie
- 18 frei wählbare Kapitel, 36 Wissensfragen mit Feedback, ein durchsuchbarer Lernpfad.
- 12 Kapitel mit Rechnern oder Würfelübungen (darunter Attributsrechner, Initiative, Angriff, Konzentration und TP); weitere Kapitel mit Praxisfragen. Das Abschlussabenteuer enthält vier Szenen mit Würfelentscheidungen.
- 15 Zustände im Kurzglossar. Die Texte sind eigene Erklärungen, keine vollständigen Buchtexte.
- Ein Kapitel gilt als abgeschlossen, wenn beide Fragen richtig beantwortet sind. Kapitel 18 verlangt zusätzlich den Abschluss aller vier Szenen. Der Fortschritt wird unter `chroniken-academy-v1` im lokalen Browserspeicher abgelegt. Das Zurücksetzen betrifft ausschließlich die Akademie.
- Lernwürfe und Ressourcen sind vom echten Charakterspielstand getrennt. Das Abschlussabenteuer ist eine unverbindliche Übungsgeschichte, kein festgelegter Weltkanon.

## Projektstruktur (neue Dateien)
- `data/academy.js`: Kapitel, Fragen, Erklärungen, Zustandsübersicht.
- `js/academy-core.js`: Würfel- und Rechenlogik.
- `js/academy-ui.js`: Navigation, Übungen, Quiz, Fortschritt und Abenteuer.
- `tests/academy.test.js`: Logiktests.
- `index.html`, `js/app.js`, `css/style.css`: Navigation und Layout erweitert.
- `README-v0.3.3.md`: bisherige Anleitung; ältere Anleitungen bleiben erhalten.

## Tests
Mit installiertem Node.js im Projektordner ausführen:
```
node tests/academy.test.js
node tests/sheet.test.js
node tests/archive.test.js
```
Die drei Tests und die JavaScript-Syntaxprüfung waren erfolgreich. Chromium-Oberflächentest mit eingebetteter HTML-Datei: 18 Kapitel, Rechner, falsche/richtige Antworten, Abschlussabenteuer, Navigation aller bisherigen Seiten, Fortschritt im simulierten Browserspeicher und 390-px-Ansicht bestanden. Direkte Datei- und Webnavigation wurde in der Testumgebung blockiert; echte dauerhafte Speicherung über Seitenneuladen und GitHub Pages bleiben ungetestet. Die bestehenden PDF-Importdateien sind unverändert; die drei Original-PDFs wurden für dieses Update nicht erneut importiert. Keine privaten Charakterdaten im Projekt.

## Quellen und Grenzen
- https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game
- https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary
- https://www.dndbeyond.com/sources/dnd/br-2024
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

Eigenständige deutschsprachige Lerntexte zu D&D 2024 mit englischen Originalbezeichnungen. Sonderregeln, situative Modifikatoren und alle Wechselwirkungen sind nicht vollständig automatisiert. Bei Detailfragen gelten die offiziellen Regeln und eure Spielleitung. Lokale Daten sind nicht geräteübergreifend synchronisiert. Die eigenständige HTML-Datei ist als Offline-Vorschau gedacht; produktiv empfiehlt sich die ZIP-Fassung auf derselben Website-Adresse wie bisher. Browserdaten können bei einem Wechsel der Adresse oder Löschung der Browserdaten verloren gehen. Kein API-Schlüssel, keine Datenbank, kein externer Dienst nötig.

Nächste geplante Version: 0.5 – Hintergründe und Talente.

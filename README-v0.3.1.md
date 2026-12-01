# Chroniken der Drachen – Version 0.3.1

Elfisches D&D-Kampagnenportal: PDF-Charakterimport. Alle bisherigen Kataloge und Werkzeuge der Version 0.3 bleiben erhalten. Die beiden Regelwerke von 2014 bleiben ausgeschlossen.

## Installation / Update

1. ZIP entpacken. Den alten Projektordner sichern.
2. In Visual Studio Code den Ordner `elfenportal-0.3.1` öffnen. Bei einem Update die Dateien des neuen Ordners in das bisherige Projekt kopieren (Ordnerstruktur beibehalten). Eigene Änderungen vorher sichern.
3. `index.html` in einem aktuellen Browser öffnen oder einen lokalen Webserver starten:
   - Windows: `py -m http.server 8000`
   - macOS/Linux: `python3 -m http.server 8000`
   - Adresse: `http://localhost:8000/#import`
4. Für GitHub Pages die Dateien im vorhandenen Repository aktualisieren. `index.html` muss direkt im veröffentlichten Ordner liegen. Bei einem neuen Repository: Settings → Pages → Deploy from a branch → main → / (root) → Save. GitHub Pages ist öffentlich. Keine Charakter-PDFs, JSON-Sicherungen oder SL-Geheimnisse in das öffentliche Repository laden.

## Charakterimport

1. In D&D Beyond den Charakter öffnen und unter Manage → Export to PDF als PDF exportieren.
2. Im Portal „Charakterimport“ auswählen und die PDF-Datei (max. 20 MB) öffnen.
3. Grunddaten, Kampfwerte, Attribute, Fertigkeiten, Angriffe, Ausrüstung, Zauber und Merkmale kontrollieren. Die Vorschau zeigt fehlende Trefferpunkte als leer an. Die Zauberliste enthält auch nicht vorbereitete Zauber; die P/O-Markierungen sind Originalwerte, keine automatisch interpretierte Vorbereitung.
4. Grunddaten und einige weitere Werte direkt bearbeiten. Über „Alle Original-Textfelder bearbeiten“ beliebige Textfelder suchen und korrigieren (leere Felder ggf. einblenden). Nach Änderungen „Vorschau aktualisieren“ wählen.
5. Bestätigung ankreuzen. „Charakter speichern“ speichert lokal; „JSON exportieren“ erstellt eine Sicherung. Diese lässt sich im selben Bereich wieder importieren. Über „Meine lokalen Charaktere“ können gespeicherte Kopien geöffnet oder gelöscht werden. Beim Öffnen und erneuten Speichern einer vorhandenen Kopie wird diese aktualisiert; erneuter PDF-/JSON-Import erstellt eine neue Kopie.

## Datenschutz und Grenzen

- Keine API, kein Server-Upload und keine externen Bibliotheken. Das PDF wird ausschließlich im Browser verarbeitet. Die Website ist offline nutzbar. LocalStorage speichert bestätigte Charakterdaten unverschlüsselt; auf gemeinsam genutzten Geräten nicht speichern. Browserdaten können gelöscht werden. JSON-Sicherungen privat aufbewahren. Keine Synchronisation zwischen Geräten.
- Spezieller Parser für die beobachteten D&D-Beyond-Originalexporte (PDFsharp, klassische XRef-Tabelle, direkte Text-Widgets). PDF.js wurde für diese Ausgabe nicht eingebunden; ein externes Bibliothekspaket war in der Entwicklungsumgebung nicht verfügbar. Keine PDF-Skripte oder Anhänge werden ausgeführt. Andere PDF-Formate, Scans, verschlüsselte oder inkrementell geänderte PDFs, Bilder und nicht-textbasierte Kontrollkästchen werden nicht unterstützt. Bei abweichendem Format bitte neuen Originalexport erstellen.
- Keine automatische Neuberechnung von Werten, kein automatisches Erkennen einer Unterklasse, keine automatischen Trefferpunkt- oder Zauberplatz-Tracker und keine Rückschreibung in D&D Beyond. Diese folgen in späteren Versionen. Zaubergrade werden aus der Position unter der zugehörigen Überschrift auf derselben PDF-Seite ermittelt; bei unklarer Zuordnung wird „Unklar“ angezeigt. Duplikate bleiben erhalten. Bei anderen Exportvarianten kann die Darstellung weiterer Seiten unvollständig sein; immer mit dem Original vergleichen.
- Die hochgeladenen privaten Beispiel-PDFs und deren extrahierte Daten sind NICHT im Quellcode, ZIP oder der eigenständigen HTML enthalten.
- Die Website enthält weiterhin eigene Zusammenfassungen. Importierte persönliche PDF-Texte werden nur lokal angezeigt; nicht öffentlich verteilen.

## Dateien

`js/pdf-import.js` – PDF-Parser und strukturierte Feldzuordnung; `js/character-import-ui.js` – Upload, Vorschau, Bearbeitung, lokale Speicherung und JSON; `js/app.js` – Navigation und bestehende Funktionen; `css/style.css` – Styling. Die restliche Struktur entspricht Version 0.3. Weitere Details zur bisherigen Version: README-v0.3.md.

## Tests

- Alle drei bereitgestellten Original-PDFs: 767 Textformularfelder je Datei, Werte mit PyMuPDF abgeglichen, keine Abweichungen.
- Browser (Chromium, eingebettete HTML-Datei): PDF-Upload aller drei Beispiele, Bearbeitung, Vorschau-Aktualisierung, Speicherung innerhalb einer Sitzung, Öffnen, JSON-Export und -Reimport, bestehende Navigation, Smartphone-Breite 390 px ohne Seitenüberlauf.
- Die Testumgebung blockiert echte Datei-/Webadressen und LocalStorage; daher ist die dauerhafte Speicherung nach Browserneustart nicht verifiziert. Die Website meldet bei Speicherproblemen den Sitzungsmodus. GitHub-Pages-Deployment nicht durchgeführt.

## Nächste Schritte

0.3.2 – interaktiver Spielcharakterbogen: Trefferpunkte, Würfeln, Zauberplätze, Rast und Ressourcen. 0.3.3 – erweiterte Charakterverwaltung. 0.4 – interaktives Regelhandbuch.

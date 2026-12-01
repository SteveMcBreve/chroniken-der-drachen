# Chroniken der Drachen – Version 0.3.2

Interaktiver Spielcharakterbogen auf Basis von Version 0.3.1. Elfisches Design, bestehende Regel-, Spezies- und Klassenlexika sowie PDF-Import bleiben erhalten. Keine kostenpflichtigen Dienste, keine API, keine zusätzlichen Bibliotheken im Browser.

## Installation / Update

1. Vor dem Update alle Charaktere im bisherigen Portal als JSON sichern; Projektordner ebenfalls sichern.
2. ZIP entpacken und den Inhalt von `elfenportal-0.3.2` in den bisherigen Projektordner kopieren. Eigene Anpassungen vorher sichern. `index.html` muss direkt im Projektordner liegen.
3. In VS Code den Projektordner öffnen. Lokal `py -m http.server 8000` (Windows) bzw. `python3 -m http.server 8000` (macOS/Linux) im Terminal ausführen und `http://localhost:8000/#sheet` im Browser aufrufen. Alternativ `index.html` oder die separat bereitgestellte eigenständige HTML-Datei öffnen. Browser können Dateizugriff und Speicherung bei file:-Adressen unterschiedlich behandeln; der Webserver ist empfohlen.
4. Online: Dateien im bisherigen GitHub-Pages-Repository aktualisieren. Bei neuem Repository: Settings → Pages → Deploy from a branch → main → / (root) → Save. Die bisherige URL bleibt bei gleicher Repository-Konfiguration erhalten. Keine privaten PDF-Dateien oder JSON-Sicherungen ins öffentliche Repository laden.
5. Vorhandene lokale Charaktere werden beim gleichen Browser und derselben Origin (Protokoll, Host, Port) aus dem unveränderten Speicher gelesen. An einer anderen Adresse JSON importieren. Bei Speicherproblemen erscheint ein Hinweis; Sicherung exportieren.

## Spielbeginn

- Unter Charakterimport ein D&D-Beyond-Original-PDF laden, Vorschau prüfen, bestätigen, speichern. Oder eine bestehende JSON-Sicherung importieren und bestätigen.
- Bei gespeicherten Charakteren „Spielen“ auswählen oder Menüpunkt „Charakterbogen“ öffnen. Zwischen lokalen Charakteren kann oben gewechselt werden.
- Unter „Spielwerte festlegen / korrigieren“ aktuelle und temporäre TP eintragen. Fehlende Werte werden nicht geraten. „Ausdrücklich: volle TP, 0 temporäre TP“ nur wählen, wenn dies stimmt.
- Im Bereich Magie & Rast die tatsächlich verfügbaren Trefferwürfel, Zauberplätze und Ressourcen über „Festlegen“ eintragen. Fehlt ein Pool, ergänzen. Das Bard-Beispiel enthielt keine Zauberplätze im Export, obwohl die Klasse grundsätzlich Zauberplätze besitzt. Die Website leitet solche fehlenden Angaben nicht automatisch her.
- Rastregeneration pro Pool: `none` = manuell, `long` = volle Regeneration bei langer Rast, `short` = voll bei kurzer/langer Rast, `one` = kurze Rast +1, lange voll. Prüfe individuelle Sonderregeln, insbesondere Paktmagie und Multiclassing.
- Kampf: Wurfmodus wählen, Attribute, Rettungswürfe, Initiative und Angriffe anklicken. Der tatsächliche PDF-Bonus wird verwendet. Schaden und kritischen Schaden getrennt würfeln; einfache Ausdrücke wie 1d6+2 Piercing werden unterstützt. Komplexe Formeln manuell würfeln. Endgültigen eingehenden Schaden nach Resistenzen eingeben. Temporäre TP werden zuerst abgezogen; Heilung erhöht aktuelle TP höchstens bis zum Maximum.
- Bei 0 TP können Todesrettungswürfe gewürfelt und zusätzliche Fehlschläge manuell ergänzt werden. Kritische Treffer auf 0 TP erfordern ggf. einen zusätzlichen Fehlschlag. Sonderfälle (z.B. Schaden bei 0 TP mit temporären TP, automatische Bewusstlosigkeit, Wiederbelebung, Konzentrationsverlust) mit der SL klären. Der Todesstatus kann ausdrücklich korrigiert werden.
- Rasten nur nach SL-Bestätigung. Kurze Rast regeneriert konfigurierte Ressourcen und erlaubt gezieltes Ausgeben verfügbarer Trefferwürfel. Lange Rast stellt TP und Trefferwürfel nach den 2024-Regeln wieder her und löscht temporäre TP; weitere Sonderregeln und Zustände manuell abwickeln.
- Zauber suchen, Originalangaben lesen, Konzentration markieren. Zauberplätze werden bewusst manuell verbraucht; keine automatische Prüfung von Vorbereitung, Ziel, Komponenten, Zaubergrad oder kostenfreien Anwendungen.
- Persönliche Notizen und die letzten 30 Protokolleinträge werden lokal gespeichert. JSON-Sicherung im Charakterbogen enthält die PDF-Felder und den aktuellen Spielstand. Ältere JSON-Dateien funktionieren weiterhin. Der neue Spielstand ist getrennt von den importierten Feldern. Korrekturen am Originalimport verändern einen bestehenden Spielstand nicht automatisch.

## Datenschutz und Grenzen

Lokale unverschlüsselte Speicherung im Browser, keine Synchronisierung, keine gemeinsame SL-Verwaltung. Nicht auf gemeinsam genutzten Geräten speichern. Browserdaten können gelöscht werden; JSON-Sicherungen privat aufbewahren. Beispiel-PDFs und private Daten sind nicht in den ausgelieferten Dateien enthalten. Der PDF-Parser ist weiterhin auf die bekannten D&D-Beyond-Originalexporte beschränkt; keine OCR oder allgemeine PDF-Unterstützung. Die beiden Regelwerke von 2014 bleiben ausgeschlossen; ältere freigegebene Erweiterungen sind wie zuvor gekennzeichnet. Die Rastautomatik folgt 2024, bei Legacy-Klassen muss die SL Abweichungen manuell verwalten. Keine Rückschreibung an D&D Beyond und keine automatisch angewendeten Zustandsmodifikatoren. Inventar und Originalfähigkeiten sind lesbar; Inventaränderungen erfolgen im Importbereich. Die Spielwerte sind keine vollständige Regel-Engine.

## Quellcode

`js/sheet-core.js`: reine Spielmechanik und Spielzustand. `js/sheet-ui.js`: Oberfläche und Bedienung. `js/character-import-ui.js`: gemeinsamer lokaler Speicher und JSON. `js/pdf-import.js`: unveränderter Parser. `tests/sheet.test.js`: Logiktests (optional mit Node.js: `node tests/sheet.test.js`). Frühere Dokumentation: README-v0.3.1.md, README-v0.3.md.

Regelreferenzen: https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game ; https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary ; https://www.dndbeyond.com/sources/dnd/br-2024/character-classes . Eigene Zusammenfassungen; importierte Regeltexte werden nur lokal angezeigt.

## Tests

- Drei Original-PDFs: jeweils 767 Formularfelder, bekannte Ressourcen/Zauberplatz-Maxima und fehlende aktuelle TP erkannt.
- Node.js: Trefferpunkte, temporäre TP, Heilung, Würfe, kritischer Schaden, Todesrettungswürfe, Ressourcen, kurze/lange Rast, Normalisierung eines serialisierten Spielstandes.
- Chromium: eingebettete HTML-Datei, Upload aller drei PDFs, bestätigtes Speichern im Sitzungsspeicher, Spielansicht öffnen, Schaden, Attributswurf, lange Rast, Ressourcenansicht und 390-px-Ansicht ohne horizontale Seitenüberbreite. Direkte Datei- und Webadressen sind in der Testumgebung blockiert; dauerhafte Speicherung nach Neustart und echte Online-Veröffentlichung sind nicht verifiziert.

Nächste Version: 0.3.3 – erweiterte Charakterverwaltung, zuverlässige Sicherungs-/Wiederherstellungsabläufe und weitere Bedienverbesserungen.

# Chroniken der Drachen – Version 1.0

Das elfische Charakterportal für D&D 2024. Vollständiges kumulatives Projekt auf Basis von 0.9.2, keine früheren Installationen nötig. Statische Website: HTML, CSS, JavaScript, keine Server-Datenbank oder API. Deutscher Text, englische Originalnamen.

## Neu in 1.0

- Persönliches Dashboard: aktive Charaktere öffnen, Lernfortschritt, Quiz und gespeicherte Konzepte ansehen.
- Fünf Navigationsgruppen (Einstieg, Lexikon, Charaktere, Spielen, Archiv); die mobile Schnellnavigation bleibt erhalten.
- Zauberlexikon mit 44 ausgewählten Zaubern (Grad 0–3), deutsch/englisch, Suche, Grad, Wirkung und Konzentrationsfilter. Eigene kurze Beschreibungen; keine vollständige Klassenliste oder Zauberregeln. Quellen: [D&D Beyond 2024 – Spells](https://www.dndbeyond.com/sources/dnd/br-2024/spells), [Spell Descriptions](https://www.dndbeyond.com/sources/dnd/br-2024/spell-descriptions).
- Heldenschmiede: prüft zusätzlich den Grad bekannter Zauber; nicht im Lexikon enthaltene Zauber werden als manuell zu prüfen markiert. Verlinkung zur Zauberübersicht.
- PDF-Import: widersprüchliche nichtleere Kernfelder werden abgelehnt; der unterstützte PDFsharp-Parser ist weiterhin auf die Originalexporte begrenzt.
- Gesamtsicherung: 11 bekannte Portal-Speicherbereiche, einschließlich der neuen Anzeigeeinstellungen. Ausschließlich im Backup vorhandene Bereiche werden ersetzt; fehlende bleiben unangetastet. Vorabprüfung, Bestätigung und bestmögliche Rücknahme bei Speicherfehlern. Keine Zusammenführung innerhalb eines Datenbereichs. Keine fremden Website-Daten und kein Service-Worker-Cache.
- Textgröße Normal/Groß und optional kompakteres Dashboard.
- Bestehende PWA und Offline-Integritätsprüfung; 125 Projektdateien.

## Starten – MacBook Neo / macOS (Apple Silicon) und Windows

1. ZIP entpacken; den Ordner `elfenportal-1.0` in Visual Studio Code öffnen. Auf macOS die ARM64-Ausgabe von VS Code wählen.
2. Optional die Erweiterung Live Server installieren; Rechtsklick auf `index.html` > Open with Live Server. Die angezeigte Adresse im Browser verwenden.
3. Alternativ mit installiertem Python 3 im Projektordner im Terminal starten:

```bash
# macOS
python3 -m http.server 8000 --bind 127.0.0.1
```

```powershell
# Windows
py -m http.server 8000 --bind 127.0.0.1
```

Adresse: http://localhost:8000/ (Strg/Control+C stoppt den Server). Die zusätzliche HTML-Einzeldatei dient als Vorschau; Installation und Service Worker benötigen das vollständige Projekt über HTTPS oder localhost.

## Benutzung

| Bereich | Route | Aufgabe |
|---|---|---|
| Dashboard | #home | Persönlicher Einstieg und aktive Charaktere |
| Regeln / Akademie | #rules / #academy | Grundregeln, 18 Kapitel, Übungen, Abschlussabenteuer |
| Lexika | #species / #classes / #subclasses / #backgrounds / #feats / #spells | Charakteroptionen entdecken, Quellen prüfen |
| Charaktertest | #character | 24 Fragen; Empfehlungen in Konzept übernehmen |
| Konzepte | #concepts | Drei Entwürfe und Gruppenvergleich |
| Heldenschmiede | #builder | Stufe-1-Charakter erstellen; Sonderregeln durch SL prüfen |
| PDF-Import | #import | D&D Beyond: Manage > Export to PDF; Datei einlesen, Vorschau prüfen, speichern |
| Charakterbogen | #sheet | Spielen, Würfelproben, Ressourcen, Inventar |
| Verwaltung | #archive | Charaktere, Einzel-JSON, Sicherungen, Porträts, PDF-Updates |
| Schnellansichten | #quick / #quick-magic / #quick-items / #quick-dice | Smartphone-Spielansicht, gleiche lokale Daten |
| Werkstatt | #tools | Initiative, Gruppenkasse, Beute, Tagebuch und Rechner |
| Gesamtsicherung | #settings | Alle bekannten gespeicherten Bereiche sichern und wiederherstellen |
| App | #app | Installieren, Offline-Paket prüfen, aktualisieren |
| Welt | #world | Noch nicht verbindlich ausgearbeitete Kampagnenwelt |
| Quellen | #sources | Bibliothek und Quellen |

## Daten sichern / Update von früheren Versionen

- Vor einem Update den alten Projektordner und alle bisher verfügbaren JSON-Sicherungen sichern. Bei 0.9.2 gibt es noch keine Gesamtsicherung; nutze die bisherigen Einzel-Exporte.
- Neue ZIP-Datei vollständig entpacken, nicht stufenweise alte Releases installieren. Bei eigenem Quellcode Änderungen zusammenführen statt ungeprüft überschreiben.
- Dieselbe Browseradresse einschließlich Protokoll und Port verwenden, damit die alten lokalen Schlüssel weiterhin erreichbar sind. Andere Browser, Profile, Geräte und installierte Web-Apps können eigene Datenspeicher besitzen.
- Ab Version 1.0 unter Einstellungen & Sicherung > Alles als JSON sichern. Sichere die Datei privat, nicht im öffentlichen GitHub-Repository.
- Wiederherstellen: aktuelle Gesamtsicherung zuerst exportieren, andere Tabs schließen, JSON wählen, Zusammenfassung prüfen, Ersetzen bestätigen. Die Anwendung lädt neu. Das Backup ersetzt nur enthaltene Datenbereiche; es ist keine Merge-Funktion. Bei Speicherfehlern wird versucht, alle zuvor vorhandenen Werte wiederherzustellen. Die Dateivalidierung prüft Grundstrukturen, nicht sämtliche individuellen Spielregeln.
- Browserdaten können gelöscht werden oder Speichergrenzen erreichen. Externe Sicherungen bleiben erforderlich. Kein Cloud-Abgleich.

## Online veröffentlichen (GitHub Pages)

1. Kostenloses öffentliches GitHub-Repository erstellen (z. B. chroniken-der-drachen).
2. Die Inhalte dieses Projektordners in dessen Wurzel kopieren, einschließlich `.nojekyll`, `.gitattributes` und der Unterordner. `index.html` muss direkt auf der obersten Ebene liegen. Auf dem Mac zeigt Cmd+Shift+. im Finder versteckte Dateien.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save. Sobald das Deployment erfolgreich ist, die dort angezeigte HTTPS-Adresse an die Spielerinnen geben. Rechner darf danach ausgeschaltet sein.
4. Für spätere Releases Projektdateien im gleichen Repository aktualisieren. Private PDFs, exportierte JSON-Daten und SL-Geheimnisse gehören niemals in das öffentliche Repository.

## Installierbare Web-App

- Zuerst über HTTPS oder localhost öffnen. App & Offline öffnen, Offline-Paket vollständig prüfen. Offline-Status ist keine Garantie gegen browserseitiges Löschen der Daten.
- iPhone/iPad: Safari > Teilen > Zum Home-Bildschirm > ggf. Als Web-App öffnen > Hinzufügen.
- Android: Chrome-Menü > App installieren / Zum Startbildschirm hinzufügen.
- macOS Safari: Ablage > Zum Dock hinzufügen; Chrome: angebotene App-Installation.
- Nach einem neuen Deployment in App & Offline nach Updates suchen, vorbereitetes Update erst außerhalb der Sitzung übernehmen. Charakterdaten vom Dateicache getrennt.
- Bei eigenen Änderungen an HTML, CSS, JS oder Assets unbedingt `python3 scripts/build-pwa.py` (Mac) bzw. `py scripts/build-pwa.py` (Windows) ausführen, bevor du veröffentlichst. Fertige Releases sind bereits gebaut.

## Entwicklung und Tests

Node.js 20+ (ARM64 auf Mac) ist nur für Tests erforderlich. Im Projektordner `node tests/portal.test.js` ausführen. Unter macOS alle Tests: `for f in tests/*.test.js; do node "$f" || exit 1; done`. In Windows PowerShell: `Get-ChildItem tests/*.test.js | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { throw 'Test fehlgeschlagen' } }`.

Neue Dateien: `data/spells.js`, `js/portal-core.js`, `js/portal-ui.js`, `css/portal.css`, `tests/portal.test.js`. Die bestehenden Module und Storage-Keys bleiben erhalten.

Tatsächlich geprüft: elf Node-Testsuiten, Syntax der JS-/Datendateien, drei Original-PDFs mit je 767 Textformularfeldern und ohne widersprüchliche Kernfelder. Chromium mit eingebetteter HTML-Datei und simuliertem localStorage: 24 Seitenrouten bei 320, 390 und 1280 CSS-Pixeln, Suche/Filter, mobile Navigation, Anzeigeeinstellungen, JSON-Erzeugung und Dateiauswahl/Vorschau; Restore-Logik über Core-Funktion getestet. Kein echter Datei-Download oder Reload-Integrationstest; direkte Navigation zu lokalen/externen Testadressen blockiert. Service Worker mit realen Projektdateien und simulierten Schnittstellen geprüft. Reale Persistenz, iPhone, Android, MacBook, HTTPS-Deployment und Flugmodus bleiben offen.

## Grenzen und Quellen

Das Projekt ist eine Spielhilfe, kein vollständiger Regelautomat. Stufe-1-Editor und ausgewählte Regelprüfungen, kein vollständiges Multiclassing oder automatisches Level-up. Der PDF-Parser unterstützt keine Scans, verschlüsselten oder flach gerenderten Bögen. Zauberlexikon ist ein Einstieg mit 44 Einträgen und nicht vollständig. Die Bibliothek beruht auf den Screenshots; Kontolizenzen und Partnerinhalte sind nicht direkt verifiziert. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. Für Details gelten die Originalregelwerke und eure Spielleitung.

Eigene Zusammenfassungen und Wappen, inoffizielles Fanprojekt. Keine privaten Beispieldaten im Projekt. Die bisherigen README-Dateien dokumentieren die Module ausführlicher. In Version 1.1 folgt die eigene Kampagnenwelt; Weltkarte, NPCs, Fraktionen, Questtagebuch, Nutzerkonten, geschützter SL-Bereich und Drachengefährten sind noch geplant.

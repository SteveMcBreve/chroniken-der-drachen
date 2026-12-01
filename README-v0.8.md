# Chroniken der Drachen – Version 0.8

## Die Schmiede der Helden
Vollständiges, statisches Projekt auf Basis von Version 0.7. Kein Server-Backend, kein npm install, kein API-Schlüssel. D&D 2024; Basic Rules 2014 und Player's Handbook 2014 bleiben ausgeschlossen. Artificer orientiert sich an Tasha 2020 und ist nur bei eingeblendeten Erweiterungen auswählbar. Ältere Spezies/Hintergründe und Drittanbieteroptionen benötigen Freigabe und manuelle Kontrolle.

### Schnellstart (macOS / MacBook Neo und Windows)
1. ZIP entpacken, im Finder/Explorer den Ordner `elfenportal-0.8` finden.
2. In [Visual Studio Code](https://code.visualstudio.com/download) (macOS: Apple Silicon) den gesamten Ordner öffnen.
3. Die Erweiterung Live Server installieren, Rechtsklick auf `index.html` > Open with Live Server. Alternativ einen lokalen Webserver starten, siehe unten.
4. Auf `Charakter erstellen` klicken oder `/#builder` an die lokale URL anhängen. Alle bisherigen Versionen sind im Paket enthalten. Es ist keine vorherige Installation nötig.

macOS-Terminal (im Projektordner, Python 3 vorausgesetzt):
```sh
python3 -m http.server 8000 --bind 127.0.0.1
```
Windows PowerShell (Python vorausgesetzt):
```powershell
py -m http.server 8000 --bind 127.0.0.1
```
Öffne http://localhost:8000/#builder. Beenden mit Ctrl+C (auch am Mac). `python3 --version` bzw. `py --version` prüft Python. Alternativ ist die separate HTML-Datei ein direkt aufrufbarer Test ohne Server; Browser können bei file:// die Speicherung einschränken. Für regelmäßige Nutzung eine feste HTTP-Adresse verwenden.

### Update von 0.7 (oder älter)
Vorher Charaktere inkl. Spielstand, Homebrew und Konzepte als JSON exportieren und den alten Projektordner sichern. Eigene Codeänderungen bei Bedarf zusammenführen statt überschreiben. Den Inhalt des entpackten Ordners in den bisherigen Projektordner kopieren. Browser, Protokoll, Host und Port möglichst unverändert lassen. Entwürfe und Charaktere bleiben nur im Browser; keine Cloud-Synchronisierung. Lernfortschritt und andere lokale Daten ohne Export sind nicht automatisch gesichert.

### Online-Veröffentlichung
- Öffentliches GitHub-Repository anlegen oder bestehendes öffnen. Inhalt des Projektordners (nicht den übergeordneten Ordner) hochladen, inklusive `.nojekyll` und aller Unterordner. Auf macOS: Cmd+Shift+. zeigt versteckte Dateien im Finder.
- GitHub: Settings > Pages > Deploy from a branch > main > / (root) > Save. Nach erfolgreicher Bereitstellung ist die URL `https://BENUTZERNAME.github.io/REPOSITORY/` verfügbar. Der Mac muss danach nicht eingeschaltet sein.
- Keine persönlichen PDFs, JSON-Sicherungen oder geheimen SL-Notizen in das öffentliche Repository laden. Das Paket enthält keine privaten Beispielcharaktere. GitHub Pages wurde nicht live veröffentlicht oder getestet.

### Sieben Schritte
1. Identität: Name, optional Spielername und lokales Porträt.
2. Herkunft: Spezies, Abstammung, Klasse, Hintergrund; Unterklasse nur als späterer Plan.
3. Attribute: Standard Array, 27-Punkte-Kauf oder manuelle Werte; Herkunftsboni prüfen.
4. Übungen: Klassenfertigkeiten, Zusatzübungen, Rogue-Expertise, Herkunftstalente, Klassenorden/Kampfstil, Werkzeuge, Sprachen und manuelle Sonderentscheidungen.
5. Ausrüstung: ausgewählte Standardrüstung, Schild, Waffe und deren Werte, zusätzliche Gegenstände, Restgold. Keine automatische Budget- oder Startpaketprüfung.
6. Magie: englische Namen der Klassenzauber, Anzahlprüfung, Zauberbuch bei Wizard, Zusatzzauber und Geschichte. Keine vollständige Zauberliste oder automatische Prüfung der Zauberlistenzugehörigkeit. Zusätzliche Zauber im Format `0: Name` oder `1: Name` je Zeile. Zauberattribut und freie Anwendungen aus Spezies/Talenten manuell dokumentieren.
7. Prüfen & Spielen: Pflichtfehler beheben, restliche Entscheidungen von SL prüfen lassen, bestätigen. Erst jetzt wird ein neuer Charakter im Archiv erzeugt und im Spielbogen geöffnet. Der neue Charakter beginnt mit vollen Ressourcen; vorhandene Charaktere bleiben unverändert.

Konzepte übernehmen: `Charaktervergleich` öffnen, gewünschten Platz auswählen und `Aktuelles Konzept in die Heldenschmiede übernehmen` klicken. Die Bestätigung ersetzt nur den aktuellen Heldenschmiede-Entwurf. Das Konzept bleibt erhalten; geplante höhere Stufen werden nicht übernommen. Charaktertest -> Konzept -> Heldenschmiede -> Charakterbogen.

### Automatisch berechnet
Attributsmodifikatoren, Übungsbonus +2, Klassenrettungswürfe, geübte Fertigkeiten und Rogue-Expertise, passive Wahrnehmung/Insight/Investigation, Basis-TP, ausgewählte Herkunfts- und Speziesboni (Tough, Dwarf, Alert), RK für Standardrüstungen und Schild, Barbarian/Monk Unarmored Defense, ausgewählte Waffenangriffe und Schaden, Zauberplätze und Klassen-Zauber-SG. Eine Auswahl an Stufe-1-Ressourcen wird initialisiert. Neue Charaktere verwenden das gleiche interne Feldschema wie PDF-Importe; keine PDF wird erzeugt. Die genaue Wirkung von Fähigkeiten steht im Quellenbuch. Zauber- oder Waffensonderregeln, Ausrüstungswechselwirkungen, Größenwahl, einige Speziesboni, Waffenmeisterschaften, Herkunftstalente und andere Spezialfälle werden nicht vollständig automatisiert. Bei älteren Quellen, Sonderoptionen und manuellen Eingaben sind die angezeigten Grundwerte ein Ausgangspunkt; in Charakterimport > Originalfelder können Werte nach SL-Prüfung korrigiert werden. Kein automatischer Stufenaufstieg, kein Multiclassing, kein vollständiger Regelvalidator.

### Quellcode
`js/builder-core.js` – Berechnungen und Adapter zum bestehenden Charakterformat.
`js/builder-ui.js` – mehrstufige Oberfläche und Entwurfsspeicher.
`js/character-import-ui.js` – neue Archive.create-Methode, bestehende Datenstruktur.
`js/concept-ui.js` – Übergabe des aktiven Konzeptes.
`js/app.js`, `index.html`, `css/style.css` – Navigation und Gestaltung.
`tests/builder.test.js` – Testfälle für Kämpfer, Barbar, Magier und Fehlerfälle. Alte Tests bleiben erhalten.

Mit [Node.js LTS](https://nodejs.org/en/download) (macOS Apple Silicon oder Windows) im Projektordner `node tests/builder.test.js` ausführen. Alle Testdateien einzeln per `node tests/DATEI.test.js` starten. macOS: `for f in tests/*.test.js; do node "$f" || break; done`. Windows PowerShell: `Get-ChildItem tests/*.test.js | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { throw 'Test fehlgeschlagen' } }`.

### Prüfstatus
Sieben Node-Test-Suiten bestanden; Chromium-UI-Test mit eingebetteter HTML-Datei und simuliertem localStorage: sieben Schritte, Waldelfen-Kämpfer, Übergabe zum Charakterbogen, Konzepttransfer, Mobilansicht 390px. Direkte Datei-Navigation in Testumgebung blockiert. Safari, echter MacBook Neo, dauerhafte Browserspeicherung, Porträt-Upload und GitHub Pages sind nicht separat verifiziert. PDF-Parser ist unverändert; die drei Original-PDFs wurden für dieses Update nicht erneut getestet. Weitere Profile und Lizenzen bleiben wie in Version 0.7 gekennzeichnet.

### Regelquellen
Eigene Kurzbeschreibungen, keine vollständigen Buchtexte. Regelbasis und Nachschlagelinks:
- https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character
- https://www.dndbeyond.com/sources/dnd/br-2024/character-classes
- https://www.dndbeyond.com/sources/dnd/br-2024/character-origins
- https://www.dndbeyond.com/sources/dnd/br-2024/equipment
- https://www.dndbeyond.com/spells
Ältere und Partneroptionen: siehe Bibliothek. Kein offizielles Wizards-of-the-Coast-Produkt.

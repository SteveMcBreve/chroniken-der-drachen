# Chroniken der Drachen – Version 0.3.3

Elfisches D&D-Portal, Deutsch mit englischen Originalbezeichnungen. Regelbasis 2024; Artificer aus Tasha 2020. Die bisherigen Spezies- und Klassenlexika, PDF-Import und der interaktive Charakterbogen bleiben enthalten. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. Heliana und Drops bleiben unter Vorbehalt.

## Installation / Update
1. In der bisherigen Website jeden Charakter als JSON sichern (Charakterbogen / JSON-Sicherung). Archivierte Charaktere später über die Charakterverwaltung exportieren.
2. Den bisherigen Projektordner vollständig sichern.
3. ZIP entpacken; Inhalt des Ordners `elfenportal-0.3.3` in den bisherigen Ordner kopieren und Dateien ersetzen. Keine privaten PDF- oder JSON-Dateien ins öffentliche Repository laden.
4. Lokal: `index.html` öffnen oder im Projektordner `py -m http.server 8000` (Windows) bzw. `python3 -m http.server 8000` (macOS/Linux) ausführen. Im Browser `http://localhost:8000/#archive` öffnen. Dieselbe Adresse, derselbe Port und Browser wie vorher sind wichtig für localStorage. Die eigenständige HTML-Datei ist zum Ausprobieren geeignet, aber ihr Speicher kann sich vom gehosteten Portal unterscheiden.
5. GitHub Pages: Inhalt des Ordners ins bestehende öffentliche Repository übernehmen (index.html im Root). Unter Settings → Pages → Deploy from a branch → main / (root) veröffentlichen. Bei unveränderter URL bleibt der Browser-Origin gleich. Kein API-Schlüssel, keine laufenden Dienste nötig. Online-Deployment wurde nicht ausgeführt.

## Neu: Charakterverwaltung (`#archive`)
- Aktive und archivierte Charaktere filtern. Archivieren ist reversibel und blendet den Charakter aus dem normalen Spielbereich aus. Duplizieren übernimmt Spielstand und Inventar, erzeugt eine neue ID und eigene Historie.
- Porträt aus JPG/PNG/WebP (max. 10 MB), lokale Umwandlung zu JPEG, maximal 384 Pixel Kantenlänge. SVG und externe Bild-URLs werden nicht importiert.
- Münzen CP/SP/EP/GP/PP getrennt ändern. Inventarzeilen einzeln bearbeiten, hinzufügen oder entfernen. Gleiche Namen bleiben getrennt. Gewicht wird als Freitext geführt; Traglast im Spielbogen stammt weiterhin aus dem letzten PDF. Keine automatische Preis-/Währungsumrechnung.
- Eigene Fähigkeiten mit Beschreibung hinzufügen oder entfernen. Sie erscheinen unter Fähigkeiten im Spielbogen. Verbrauchbare Ressourcen sind weiterhin unter Magie & Rast im Spielbogen anlegbar.
- Sicherung vor jeder Verwaltungsänderung und bei der ersten Spielaktion nach zehn Minuten seit der letzten Sicherung. Maximal fünf Sicherungspunkte pro Charakter, bis zu 60 Verwaltungsprotokolleinträge. Wiederherstellung legt zuvor einen Sicherungspunkt an. Kein Hintergrundtimer; bei geschlossenem Browser passiert nichts. Alle Sicherungen sind lokal und unverschlüsselt; JSON-Export sichert sie extern. Bei Speicherfehler wird der Stand in der aktuellen Sitzung behalten und ein Hinweis angezeigt. Browser-Speicher ist begrenzt, besonders bei vielen Porträts/Backups. JSON-Dateien nicht öffentlich teilen. Nur einen Tab zur Bearbeitung verwenden, sonst können ältere Zustände neuere überschreiben.

## PDF-Update nach Stufenaufstieg
1. Charakter auswählen, `PDF aktualisieren · Level-up` öffnen und neuen D&D-Beyond-Originalexport wählen.
2. Name, Spezies, Klasse/Stufe, Max-TP und RK vergleichen. Identität ausdrücklich bestätigen; es gibt keine zuverlässige automatische Identitätsprüfung.
3. Inventar und Münzen standardmäßig behalten; optional die neuen PDF-Werte übernehmen. Beide Varianten werden vorher gesichert. Änderungen im Spielinventar beeinflussen nicht die PDF-Originalwerte.
4. Update übernehmen. PDF-Felder werden ersetzt; aktuelle TP bleiben gleich, höchstens bis zum neuen Maximum. Temp-TP, Notizen, Zustände, Konzentration, Todesstatus und Protokoll bleiben erhalten. Eindeutig passende Ressourcen übernehmen ihre bisherige Restanzahl, begrenzt auf das neue Maximum. Neu erkannte Pools bleiben unbekannt; alte nicht eindeutig zuordenbare Pools bleiben zur manuellen Kontrolle erhalten. Kein automatischer Ressourcenbonus oder Auffüllen bei Level-up. Mehrdeutige Pools, Multiclassing und Sonderregeln im Spielbogen prüfen. Begrenzung auf 12 Zauberplatz-/Trefferwürfelpools bzw. 50 Ressourcen wie in 0.3.2.
5. Neue Werte in `#import` prüfen und in `#sheet` spielen. Alte Stände können aus den Sicherungen wiederhergestellt werden.

## Daten und Grenzen
Unveränderter lokaler Speicherschlüssel `chroniken-imported-characters-v1` für Kompatibilität. Zusätzliche Felder `management` und `backups` erweitern die bisherige Struktur (`schemaVersion: 1`). JSON-Reimport erstellt eine neue Kopie und übernimmt diese Felder; keine Synchronisierung. Originaldaten sind vom laufenden Inventar getrennt. PDFs mit abweichender Struktur, Scans und verschlüsselte Dateien werden vom bestehenden Spezialparser nicht unterstützt. Keine automatische Regel-Engine. Beispiel-PDFs und persönliche Charakterdaten werden nicht mitgeliefert.

## Tests
`node tests/sheet.test.js` und `node tests/archive.test.js` (Node.js 18+). JavaScript-Syntax: `node --check js/archive-core.js` usw. Die UI wurde in Chromium mit eingebetteter HTML-Datei und simuliertem localStorage geprüft: PDF-Import, Inventar, Münzen, Update, Duplizieren, Archivieren, Wiederherstellen, Smartphone-Breite. Echte Browserpersistenz und GitHub Pages noch nicht geprüft.

Weitere historische Anleitungen: README-v0.3.md, README-v0.3.1.md, README-v0.3.2.md.

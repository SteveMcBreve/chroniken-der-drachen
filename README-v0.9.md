# Chroniken der Drachen – Version 0.9
## Werkzeuge der Abenteurer

Dieses Paket ist eine vollständige Weiterentwicklung von Version 0.8. Keine vorherige Version installieren. Die elfischen Lexika, Lernakademie, Charakterfindung, Charaktererstellung Stufe 1, PDF-Import und Charakterverwaltung bleiben enthalten. Die Basic Rules 2014 und das Player's Handbook 2014 bleiben ausgeschlossen.

## Start auf macOS (auch MacBook Neo / Apple Silicon) und Windows
1. ZIP entpacken; den Ordner `elfenportal-0.9` in Visual Studio Code öffnen. Auf macOS die Apple-Silicon-Version von VS Code verwenden.
2. Optional die Erweiterung Live Server installieren; Rechtsklick auf `index.html` → Open with Live Server. Alternativ bei vorhandenem Python 3 im Projektordner starten:
   - macOS: `python3 -m http.server 8000 --bind 127.0.0.1`
   - Windows: `py -m http.server 8000 --bind 127.0.0.1`
3. `http://localhost:8000/#tools` im Browser öffnen (bei Live Server dessen Port und Adresse verwenden). Die eigenständige HTML-Datei kann ebenfalls direkt geöffnet werden; Browserspeicher bei Datei-URLs ist nicht garantiert.
4. Stoppen des Python-Servers: Ctrl+C. Chrome wird als Entwicklungsbrowser empfohlen; Safari und echte Mobilgeräte noch separat prüfen.

## Update und Hosting
Vor dem Update Charaktere, Konzepte, Homebrew und (ab 0.9) Werkstattdaten als JSON sichern. Den alten Projektordner kopieren. Alle Dateien aus diesem vollständigen Paket übernehmen, ohne eigene Änderungen ungeprüft zu überschreiben. Möglichst dieselbe Browser-Origin (Protokoll, Host, Port) weiterverwenden. GitHub Pages: sämtliche Inhalte des Projektordners einschließlich `.nojekyll` ins bestehende öffentliche Repository übernehmen; `Settings → Pages → Deploy from a branch → main → / (root)`. Veröffentlichung erst nach erfolgreichem Deployment. Keine privaten PDF-Dateien oder JSON-Sicherungen ins öffentliche Repository laden. Keine Datenbank, API oder kostenpflichtige Bibliothek erforderlich.

## Werkstatt
- Würfel: W/d-Schreibweise, kombinierte Summen/Differenzen, kritische Verdopplung von Würfeln, W20 mit Vorteil/Nachteil, letzte 30 Ergebnisse.
- Kampf: Teilnehmer manuell oder aus dem Charakterarchiv per Initiativewurf hinzufügen. Absteigend sortiert; bei Gleichstand Eingabereihenfolge, über Pfeile veränderbar. Start/Nächster Zug; Rundenwechsel. Zustandsmarker können manuell entfernt werden oder zählen bei jedem Rundenwechsel herunter. Abgelaufene Marker bleiben sichtbar; kein automatischer Regelfolge-Effekt. Initiative-Reihenfolge bei Änderungen mitten in einer Runde manuell kontrollieren.
- Schadensrechner: pro Schadenstyp, Resistenz halbiert mit Abrundung, Verwundbarkeit verdoppelt, Immunität ergibt null. Keine automatische Anwendung auf Trefferpunkte.
- Magie: Konzentrationsrettungswurf nach 2024 (SG max. 30); vorhandene Zauberplätze anzeigen und zum Magie-Tab des Charakterbogens wechseln. Keine automatische Zauberausführung.
- Ausrüstung: durchsuchbare Auswahl einfacher Waffen, Rüstungen und Gegenstände aus dem Editor. Keine vollständige Ausrüstungs- oder Magiegegenstandsdatenbank. Traglast in lb nach Stärke und Größe, ohne spezielle Merkmale.
- Kasse: getrennte fünf Münzbestände; Währungsrechner; Beuteaufteilung als Vorschlag in Kupferwert, Rest anzeigen; Gegenstände und Empfänger notieren. Keine automatische Übertragung an persönliche Inventare. Keine gemeinsame Cloud-Kasse.
- Tagebuch: lokale Einträge; Werkstattdaten exportieren und nach Bestätigung aus JSON wiederherstellen (ersetzt nur Werkstattdaten, keine Charaktere).
- Stufenaufstieg: Vorschau für Einzelklassen, nächste Stufe, TP (einschließlich KON-Änderung) und Übungsbonus. Zusätzliche TP pro Stufe manuell angeben; keine vollständige Stufenaufstiegsautomatik. Charaktere weiterhin per PDF-Update oder manueller Korrektur aktualisieren.

## Technische Struktur
`js/tools-core.js` enthält die reine Berechnungs- und Validierungslogik. `js/tools-ui.js` verbindet Formulare mit der Logik und speichert die Werkstatt unter `chroniken-session-tools-v1` im lokalen Browserspeicher. `js/app.js` registriert die Route `#tools`; `js/sheet-ui.js` erlaubt optional das direkte Öffnen des Magie-Tabs. Die bestehenden Speicher-Keys wurden nicht geändert. Die Standalone-Fassung enthält Skripte und SVGs eingebettet.

## Tests
Bei installiertem Node.js im Projektordner:
- macOS: `for f in tests/*.test.js; do node "$f" || break; done`
- Windows PowerShell: `Get-ChildItem tests/*.test.js | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { throw 'Test fehlgeschlagen' } }`

Acht Test-Suiten bestanden. Chromium-UI geprüft mit eingebetteter HTML und simuliertem localStorage (lokale HTTP-Navigation blockiert). Werkzeuge einschließlich Würfel, Kampf, Marker, Schaden, Kasse, Beute, Tagebuch, Suche, Traglast, Konzentration, Stufenplanung; Mobilbreite 390 px ohne horizontalen Überlauf im Kampf-Tab. Alte Hauptseiten aufrufbar. JSON-Wiederherstellung validiert in Logiktests. Die Browser-Dateidialoge für Werkstatt-JSON, tatsächliche Dauerhaftigkeit, Safari, echte Handys, Online-Deployment und erneuter PDF-Import nicht separat geprüft. Keine privaten Beispielcharaktere im Paket.

## Quellen und Grenzen
Eigene Zusammenfassungen und Spielhilfen nach D&D 2024. Regelreferenzen:
- https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game
- https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary
- https://www.dndbeyond.com/sources/dnd/br-2024/equipment
- https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character

Die bisherige Quellen- und Lizenzkennzeichnung bleibt erhalten. Das Projekt ist kein vollständiger Regelvalidator. Nächste Schritte: 0.9.1 Smartphone-Optimierung, 0.9.2 PWA/Offline-Modus, 1.0 Konsolidierung.

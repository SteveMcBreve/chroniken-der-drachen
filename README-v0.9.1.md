# Chroniken der Drachen – Version 0.9.1

Vollständiges kumulatives Projekt: D&D-Charakterportal im elfischen Stil. Diese Version enthält die Module von 0.1 bis 0.9 und ergänzt eine mobile Schnellspielansicht. Die bisherigen Regel- und Katalogdaten wurden nicht ersetzt. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. Das Projekt ist eine inoffizielle Spielhilfe; Lizenzen und Sonderregeln bitte mit der Spielleitung prüfen.

## Neu
- Feste Schnellnavigation unterhalb der Seite bei bis zu 850 CSS-Pixeln Breite: Kampf, Magie, Inventar, Würfel, Regeln. Auf breiteren Displays sind Schnellkampf und die vier Schnellansichten über die normale Navigation bzw. die Schnellansicht erreichbar.
- `#quick`: kompakte Trefferpunkte, temporäre TP, RK, Initiative, Tempo, Angriffe, Schadenswürfe, Todesrettungswürfe, Fähigkeiten und aktuelle Zustände. Unbekannte TP müssen im vollständigen Bogen festgelegt werden. Schaden nach Resistenz/Immunität eingeben. Keine automatische Konzentrationsprobe.
- `#quick-magic`: Zauberplätze und Klassenressourcen einzeln verbrauchen oder zurückgeben, Zauber und Fähigkeiten nachschlagen, KON-Rettungswurf, Link zu Rast und vollständiger Ressourcenverwaltung. Keine automatische Zauberausführung.
- `#quick-items`: vorhandene Inventarmengen und die fünf persönlichen Währungen ändern. Neue Gegenstände und Details im Archiv bearbeiten. Unbekannte Bestände werden nicht geraten.
- `#quick-dice`: sieben Würfelgrößen, eigene Formeln, kritische Schadenswürfe, W20 mit Vorteil/Nachteil. Freie Schnellwürfe sind unabhängig vom Protokoll der Werkstatt; Charakterwürfe landen im bestehenden Charakterprotokoll.
- Favoriten für Angriffe, Zauber und Fähigkeiten, je Charakter im lokalen Browser gespeichert. Sie stehen oben und lassen sich filtern. Der Favoritenschlüssel nutzt die Eigenschaften eines Eintrags; exakt gleich benannte/identische Einträge können gemeinsam markiert werden. Nach einem PDF-Update können geänderte Einträge erneut markiert werden. Favoriten sind nicht Teil bisheriger Charakter-JSON-Sicherungen.
- Größere Touchflächen (44 CSS-Pixel Mindesthöhe für zentrale Buttons), mobile Eingaben in 16px, Safe-Area-Abstände, Tablet- und Querformat-Anpassungen, umbrochene Texte und scrollbare Vergleichstabellen.

## Erstinstallation (MacBook Neo, macOS und Windows)
1. Die ZIP-Datei vollständig entpacken; der Ordner `elfenportal-0.9.1` enthält `index.html`.
2. Den Ordner in Visual Studio Code öffnen. Optional die Erweiterung Live Server installieren; Rechtsklick auf `index.html` → Open with Live Server.
3. Alternativ mit installiertem Python 3 im Projektordner starten:

macOS: `python3 -m http.server 8000 --bind 127.0.0.1`

Windows: `py -m http.server 8000 --bind 127.0.0.1`

Im Browser `http://localhost:8000/#quick` öffnen. Alle Dateien sind statisch, ohne npm, Buildschritt oder API-Schlüssel. Die separat bereitgestellte HTML-Fassung kann direkt zum Ausprobieren geöffnet werden; dauerhafte Speicherung über `file://` ist browserabhängig. Verwende für echtes Spielen möglichst eine feste HTTP(S)-Adresse.

## Update von einer beliebigen früheren Version
1. Charaktere, Konzepte, Homebrew und Werkstatt als JSON sichern, soweit die vorhandenen Exportfunktionen reichen. Projektordner und eigene Änderungen zusätzlich sichern.
2. Alle Dateien aus dieser ZIP übernehmen, einschließlich neuer Ordner und `.nojekyll`. Unter macOS zeigt Cmd+Shift+. versteckte Dateien im Finder an.
3. Dieselbe Website-Adresse, denselben Browser und dasselbe Browserprofil verwenden. Die vorhandenen Speicher-Schlüssel wurden nicht geändert. Kein erneuter Import nötig, sofern lokale Daten vorhanden sind. Andere Adressen (auch Portwechsel), andere Browser oder Geräte besitzen einen separaten Speicher.
4. Bei GitHub Pages die aktualisierten Dateien im bestehenden Repository veröffentlichen. Die index.html muss im konfigurierten Veröffentlichungsordner liegen. Pages: Settings → Pages → Deploy from a branch → main → / (root), sofern so eingerichtet. Private Daten und PDFs niemals in das öffentliche Repository laden.

## Auf dem Smartphone
Die veröffentlichte HTTPS-Adresse im Browser öffnen; unter 851 CSS-Pixeln erscheint die untere Schnellnavigation. Auf einem Desktop führt der Menüpunkt Schnellkampf zur gleichen Ansicht. `localhost` auf dem Handy verweist auf das Handy selbst; für Handys die Online-Adresse nutzen. Die Beispielbilder zeigen einen synthetischen Testcharakter, der nicht im Projekt enthalten ist.

## Technische Struktur
- `css/mobile.css`: mobile Layouts, sichere Bildschirmränder, Schnellansichten.
- `js/mobile-core.js`: kleine Helfer für Favoriten, Mengen, Münzen.
- `js/mobile-ui.js`: Schnellansichten mit gemeinsamer Charakterverwaltung und Spiellogik.
- `js/app.js`, `js/sheet-ui.js`, `index.html`: Integration in die vorhandene Navigation.
- `tests/mobile.test.js`: Tests der neuen Helfer. Alle neun Tests unter `tests/` lassen sich einzeln mit `node tests/mobile.test.js` bzw. `node tests/sheet.test.js` etc. ausführen (Node.js optional, nur für Tests).

## Tests / Grenzen
Neun JavaScript-Testsuiten bestanden. Chromium-Browsertest der eingebetteten HTML-Fassung mit simuliertem localStorage: Trefferpunkte, temporäre TP, Heilung, Angriffe, Favoriten, Zauberplätze, Münzen, Inventarmengen, Würfelformeln, Übergabe an den bisherigen Charakterbogen und Schreibzugriffe auf den simulierten Speicher geprüft. 22 Routen bei 320, 360, 390, 430, 768, 844 (Querformat), 1024 und 1280 CSS-Pixeln geprüft; kein dokumentweiter horizontaler Überlauf. Die Testumgebung blockierte lokale HTTP-Navigation. Kein echter iOS-/Android-/Safari-Gerätetest, kein Nachweis echter dauerhafter Speicherung, kein erneuter Test der Original-PDFs und keine Veröffentlichung durchgeführt. Keine PWA, kein garantierter Offline-Modus, keine geräteübergreifende Synchronisation. Charakterdaten bleiben lokal/unverschlüsselt; regelmäßige JSON-Sicherung empfohlen. Vollständige Regelautomatisierung und Stufenaufstiege sind weiterhin begrenzt.

Nächste geplante Version: 0.9.2 – PWA, installierbare Web-App und Offline-Modus.

# Chroniken der Drachen – Version 0.5

## Hintergrund- und Talentlexikon
Statisches D&D-2024-Portal, auf der vollständigen Version 0.4 aufgebaut. Spezies, Klassen, Lernakademie, PDF-Importer, Charakterbogen und Archiv bleiben erhalten. Keine kostenpflichtigen Dienste oder API-Schlüssel. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen.

## Neu
- 22 Hintergründe: 16 PHB 2024, 2 Spelljammer, 1 Curse of Strahd: Character Options, 3 Humblewood. Grounded ersetzt den zuvor fälschlich als Humblewood-Hintergrund aufgeführten Avium Student.
- 102 Talente: 75 PHB 2024 (10 Origin, 43 General, 10 Fighting Style, 12 Epic Boon), 15 Xanathar, 5 Tasha (nicht in PHB 2024 neu aufgelegte Optionen), 7 Humblewood. Ältere Talente sind als Prüfoptionen markiert.
- Suche, Quellen-, Attribut-, Kategorien- und Mindeststufenfilter; die Stufenfilter sind keine vollständige Zulässigkeitsprüfung.
- Hintergründe verlinken auf das passende Herkunftstalent. Charakterabgleich anhand von Hintergrundname und ausdrücklich benannten Talenten im PDF-Original. Keine automatische Vergabe, Regelprüfung oder Attributsanpassung.
- Eigene Hintergründe und Talente lokal anlegen, entfernen sowie als separate JSON-Datei exportieren und importieren. Maximal 100 eigene Einträge. Diese sind nicht Teil der Charakter-JSON-Sicherung. Import ergänzt bestehende Einträge; bei wiederholtem Import können Duplikate entstehen.
- Weltideen sind unverbindliche Inspiration, keine festgelegte Kampagnenwelt.

## Installation / Update
1. Sichere deinen bisherigen Projektordner, alle Charaktere als JSON sowie ggf. weitere lokale Daten. Nicht den Browserspeicher löschen.
2. Entpacke die ZIP-Datei und öffne `elfenportal-0.5` in VS Code. Bei einem Update kopiere den Inhalt in deinen vorhandenen Projektordner; eigene Codeänderungen zuvor sichern und zusammenführen.
3. Öffne `index.html` oder starte im Ordner einen lokalen Webserver (`py -m http.server 8000` auf Windows; `python3 -m http.server 8000` auf macOS/Linux, sofern Python installiert ist).
4. Öffne http://localhost:8000/#backgrounds oder http://localhost:8000/#feats.
5. Für GitHub Pages die Dateien im bisherigen Repository ersetzen. `index.html` muss im veröffentlichten Stammverzeichnis liegen. Bei erstmaliger Einrichtung: öffentliches Repository, Settings → Pages → Deploy from a branch → main → / (root) → Save. Die echte URL zeigt GitHub nach dem Deployment. Die Website ist öffentlich: keine privaten PDFs oder Spielleitergeheimnisse in das Repository hochladen.
6. Verwende dieselbe Website-Adresse und denselben Browser wie zuvor, um auf lokale Spielstände zuzugreifen. Keine Synchronisation. Die separate HTML-Datei eignet sich zur Offline-Vorschau, aber lokale Daten verschiedener Adressen sind nicht gemeinsam verfügbar.

## Quellen und Grenzen
Eigene deutschsprachige Kurzbeschreibungen mit englischen Originalnamen; deutsche Talentnamen sind Orientierungshilfen und nicht durchgehend offizielle Übersetzungen. Keine vollständigen Regeltexte. Die 2024-Hintergründe enthalten Attribute, Fertigkeiten, Werkzeuge und Herkunftstalent, aber keine vollständigen Startausrüstungspakete. Bei älteren Hintergründen gelten die 2024-Anpassungsregeln, sofern anwendbar; Detailwerte aus Humblewood sind teilweise offen. Die tatsächlichen Kontolizenzen sind nicht geprüft. Heliana, Beyond Drops, World of Warcraft Play-Along Pack und Baldur’s Gate Gazetteer sind nicht vollständig in diesem neuen Modul erfasst. Ältere Speziesvoraussetzungen (z. B. Half-Orc) nicht automatisch umdeuten. Freigabe und genaue Regelmechanik durch die Spielleitung prüfen.

- https://www.dndbeyond.com/posts/1785-the-backgrounds-and-origin-feats-in-the-2024
- https://www.dndbeyond.com/sources/dnd/phb-2024
- https://www.dndbeyond.com/sources/dnd/br-2024/feats
- https://www.aidedd.org/feat/
- https://dungeonmister.com/guides/backgrounds-in-dnd-2024/
- https://www.dndbeyond.com/sources/dnd/sais
- https://www.dndbeyond.com/sources/dnd/xgte
- https://www.dndbeyond.com/sources/dnd/tcoe
- https://www.dndbeyond.com/posts/1663-exploring-the-player-options-of-the-humblewood
- https://www.dndbeyond.com/backgrounds
- https://www.dndbeyond.com/feats

## Testen
Node.js nur für Entwicklertests, nicht zum Betrieb nötig. Im Projektordner `node tests/origins.test.js`, `node tests/academy.test.js`, `node tests/sheet.test.js` und `node tests/archive.test.js` ausführen. Optional `node tests/origins.test.js PFAD_ZUR_PDF` für kompatible Beispiel-PDFs. Private Test-PDFs sind nicht enthalten. Die Browserprüfung wurde per eingebetteter HTML-Fassung mit simuliertem Browserspeicher durchgeführt, weil direkte lokale Dateiaufrufe blockiert waren. Echte dauerhafte Speicherung, GitHub-Deployment und Homebrew-JSON-Dateidialoge sind nicht im Browser verifiziert.

# Chroniken der Drachen – Das elfische Archiv

**Aktuelle Version: 1.0.14.3 · Spielerfassung**  
**Offline-Paket: 127 Dateien**

**Nur diese Spielerfassung** darf auf GitHub Pages veröffentlicht werden.

Inoffizielles D&D-Lern- und Kampagnenportal. Regelbasis 2024; ältere und Partnerinhalte sind zu prüfen. Keine Anmeldung oder Cloud-Synchronisierung erforderlich.

## Neu in Version 1.0.14.3

- Lernakademie: eigene Lektion „Würfelkunde – W4 bis W100“, Würfelübersicht, Würfelschreibweise, Prozentwurf, vier Wissensfragen und eine Praxisaufgabe. 66 Lektionen und 330 Aufgaben; bestehende IDs und Kursstände bleiben kompatibel.
- Startseite: Hinweis bei vollständig vorbereitetem Update bzw. erforderlichem Neuladen, direkte Übernahme nach Bestätigung. Automatische Prüfung beim Start, Wiederverbinden, Rückkehr zur Seite und regelmäßig bei sichtbarer Seite. Kein erzwungenes Neuladen und keine Änderung am Speicherformat.
- Lexikon und private Prüfaufträge unverändert.

## Funktionen

- Lernakademie mit 66 Lektionen, Übungen und Prüfung; Charaktertest mit 120 Fragen im Pool; Charakterverwaltung auf D&D Beyond.
- Durchsuchbares Lexikon, Filter, Merkliste und Verlauf, Würfelwerkstatt, Spielhilfen und Rechner, Gruppenkasse und Sitzungstagebuch.
- Lokale Datenspeicherung, Gesamtsicherung und Offline-Paket mit Update-Hinweis auf der Startseite.

## Lexikonbestand

**963 Einträge**, davon 911 regulär sichtbar und 52 Optionen mit ausstehender Kampagnenfreigabe. 179 SRD-Referenzprofile. Quellenabgleich ist keine vollständige redaktionelle Prüfung.

| Kategorie | Gesamt | Regulär | SRD-Profile |
|---|---:|---:|---:|
| Spezies | 69 | 57 | 0 |
| Klassen | 13 | 13 | 0 |
| Unterklassen | 111 | 101 | 0 |
| Hintergründe | 22 | 19 | 0 |
| Talente | 102 | 75 | 0 |
| Zauber | 220 | 220 | 69 |
| Ausrüstung | 120 | 120 | 24 |
| Waffen | 38 | 38 | 0 |
| Rüstungen & Schilde | 13 | 13 | 0 |
| Magische Gegenstände | 77 | 77 | 56 |
| Monster | 101 | 101 | 25 |
| Regeln | 77 | 77 | 5 |

## Installation und Update

1. In der bisherigen Version unter Archiv → Einstellungen & Sicherung eine Gesamtsicherung exportieren. Alte Version behalten.
2. ZIP vollständig in einen **neuen Ordner** entpacken; nicht über die alte Version kopieren.
3. Terminal im Projektordner: `python3 scripts/check-pwa.py` (macOS) oder `py scripts/check-pwa.py` (Windows). Erwartet: 127/127 Dateien.
4. Alten Webserver mit Strg+C beenden; `python3 scripts/serve.py` bzw. `py scripts/serve.py` ausführen.
5. http://127.0.0.1:5500/#app öffnen. Unter Archiv → App & Offline nach Updates suchen, wartendes Update übernehmen und Version 1.0.14.3 sowie 127/127 Dateien prüfen. Keine Browserdaten löschen.

Bei gleicher Origin (Protokoll, Host, Port) bleiben lokale Daten erhalten. Beim Domainwechsel vorher exportieren und anschließend importieren. Das Offline-Paket neu installieren. Bei Prüfsummenfehlern zunächst Original-ZIP frisch entpacken.

## Entwicklung und Veröffentlichung

Für den Build sind Python 3 und Node.js 20+ erforderlich; die ausgelieferte Website benötigt kein Node.js. Die zentrale Versionsnummer steht in `index.html` (`chroniken-release`). Neue Release-Notiz an erster Stelle in `scripts/release-notes.json` ergänzen. `python3 scripts/build-pwa.py` erstellt Offline-Paket, README und CHANGELOG. `python3 scripts/build-docs.py --check` prüft die Dokumentation, ohne sie zu ändern. `python3 scripts/check-pwa.py` prüft die Offline-Dateien. Alle `tests/*.test.js` einzeln mit Node.js ausführen.

Für GitHub Pages die Inhalte des entpackten Spielerordners ins vorgesehene Repository-Verzeichnis kopieren, einschließlich README.md und CHANGELOG.md. Geänderte, neue und entfernte Dateien committen und pushen. Die öffentliche URL möglichst beibehalten.

## Lizenz und Quellen

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

Eigene deutsche Kurzfassungen und Beispiele, ausgewählte Werte mit Quellenabschnitt. Nicht sämtliche Regeln und Sonderfälle sind abgedeckt. Andere Einträge sind Kurzorientierungen; fehlende Werte sind keine Nullwerte.

## Änderungsprotokoll und Roadmap

Das vollständige [Änderungsprotokoll](CHANGELOG.md) enthält auch ältere Versionen. Nächster Schwerpunkt: weitere fachliche Vervollständigung und Stabilitätsprüfung vor 1.1. Danach Weltenarchiv, Karte, Fraktionen, Chronik, Backend und später KI. Keine automatische Kampagnenfreigabe.

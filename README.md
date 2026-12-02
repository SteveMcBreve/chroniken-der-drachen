# Version 1.0.7 – W20-Verlauf und konkrete Prüfaufträge

- Eigene scrollbare Historie unter der W20-Probe, identisches Format, maximal fünf sichtbare Zeilen pro Liste; zusammen weiterhin 300 Würfe. Neue W20-Einträge enthalten Modus, Einzelwürfe, gewählten Würfel, Bonus und Ergebnis. Vorhandene bekannte W20-Protokolltexte werden zugeordnet; nicht eindeutig erkennbare ältere Würfe bleiben im Werkstattverlauf. Keine erfundenen Zeitstempel oder Boni.
- Lokale Speicher- und Backup-Schlüssel bleiben unverändert. Praxistest 1.0.6: 30/31 bestanden.

# Version 1.0.6 – Würfelverlauf und Lexikon-Transparenz

- Maximal fünf sichtbare Würfelprotokollzeilen, scrollbar; bis zu 300 Einträge lokal. Neue Würfe erhalten einen ISO-Zeitstempel. Ältere Würfe werden ohne erfundenes Datum übernommen.
- Lexikon: sichtbare und gesamte Anzahl werden unterschieden; Zusatzoptionen bleiben als ungeprüft gekennzeichnet und können über den vorhandenen Filter angezeigt werden. Seitenzahl auch unten.
- Der private SL-Prüfbereich ist ausschließlich in der separat bereitgestellten lokalen SL-Fassung enthalten. Diese nicht veröffentlichen.

# Chroniken der Drachen – Das elfische Archiv | 1.0.7

Inoffizielles, nicht kommerzielles D&D-Lern- und Kampagnenportal. Regelbasis 2024; ältere und Partnerinhalte sind zu prüfen. Keine API, keine Anmeldung, keine Cloud-Synchronisierung erforderlich.

## Start und Update
1. In der alten Version 1.0.6 unter Einstellungen & Sicherung eine Gesamtsicherung herunterladen. Alte Version behalten.
2. ZIP vollständig in einen **neuen Ordner** entpacken. Nicht über die alte Version kopieren.
3. Projektordner in VS Code öffnen. Im Terminal `python3 scripts/check-pwa.py` (macOS) bzw. `py scripts/check-pwa.py` (Windows) ausführen.
4. Python-Webserver der alten Version mit Strg+C beenden. Im neuen Ordner `python3 scripts/serve.py` bzw. `py scripts/serve.py` ausführen. Alternativ `python3 -m http.server 5500 --bind 127.0.0.1` (Windows: `py`).
5. Dieselbe Adresse wie bisher öffnen: http://127.0.0.1:5500/#app. Unter Archiv → App & Offline nach Updates suchen, ein wartendes Update übernehmen und prüfen, ob Version 1.0.7 und 124/124 Dateien angezeigt werden. Keine Browserdaten löschen. Nicht gleichzeitig Live Server verwenden.
6. App & Offline: 124/124 Dateien erwartet. Bei Integritätsfehler zuerst `check-pwa.py` ausführen. Nur nach absichtlichen eigenen Quellcodeänderungen `scripts/build-pwa.py` ausführen.

Browserdaten bleiben bei gleicher Browser-Instanz und Origin (Protokoll, Host, Port) erhalten. Alte Charakter-/Builderdaten werden nicht mehr angezeigt, aber weder gelöscht noch verändert; sie sind weiterhin Bestandteil einer Gesamtsicherung. Alte Charakter-Hashes führen zum Charaktertest; alte Schnellansichten zur unabhängigen Werkstatt. Der alte Test wird mit 24 bisherigen Fragen migriert; ein Neustart ermöglicht die Standardauswahl von 40 zufälligen Fragen. Eine Vertiefung erhält alte Antworten und Reihenfolgen.

## Neu in 1.0.5
- Gemeinsamer Index aller zwölf Lexika: 852 Einträge (800 standardmäßig sichtbar), einschließlich der bereits bestehenden Profile; eigene Homebrew-Einträge werden dynamisch ergänzt. Neue Ausrüstungs-, Waffen-, Rüstungs-, magische Gegenstands- und Monsterseiten, erweiterte Zauberliste bis Grad 9 und Regelbegriffe.
- Deutsche/englische Suche, Quell- und Regelwerksfilter, bereichsspezifische Filter, Merkliste und letzte 50 besuchte Einträge. Lokaler Speicher `chroniken-lexicon-v1` wird in die Gesamtsicherung aufgenommen. Vorhandene Fachlexika, Favoriten und Lernfortschritt bleiben unverändert; die gemeinsame Merkliste ist separat.
- Querverweise von Charakterempfehlungen, Klassen, Unterklassen, Hintergründen, Waffen und Zaubern. Nur ausgewählte Zauber besitzen eine Klassenzuordnung. Kein Anspruch auf vollständige Klassenlisten oder alle Buchinhalte.
- Die geplanten Mengen sind teilweise erreicht: 188 Zauber, 96 Ausrüstungseinträge, 38 Waffen, 13 Rüstungen/Schilde, 47 magische Gegenstände, 81 Monster (6 mit geprüften RK/TP/HG) und 72 Regelbegriffe. Keine vollständigen Monsterwerteblöcke; nicht geprüfte Werte nicht ergänzt. Die Inhalte sind Kurzorientierung und noch nicht vollständig fachlich einzeln geprüft.
- Praxistest der Vorversion 1.0.4: 34/34 bestanden (Nutzerrückmeldung).

### Lizenz und Quellen
This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
Ausgewählte Tabellen und Eckdaten sind übertragen, gekürzt und teilweise ins Deutsche übertragen (SRD S. 91–95, 258–259). Andere Einträge sind eigenständige Kurzorientierungen; keine vollständigen geschützten Buchtexte. Deutsche Namen sind redaktionelle Orientierungshilfen. Externe Links führen in Originalquellen oder Verzeichnisse, nicht zwingend zu einem individuellen Eintrag.

## Neu in 1.0.4 (historisch)
- 13 Kapitel, 65 Lektionen, 260 Wissensfragen und 65 angewandte Praxisaufgaben (Auswahl oder Zahleneingabe); 3 Lernstufen, zufällige Reihenfolge, Wiederholung, Glossar und Abschlussprüfung mit 12/24/36 Fragen (80 % zum Bestehen).
- Eigener lokaler Kursstand inklusive laufendem Versuch, Fehlerliste, bestandenen Lektionen und Prüfung. In Gesamtsicherung enthalten. Der bisherige Kurzlehrgang (18 Lektionen) samt Fortschritt und Drachenabenteuer bleibt separat zugänglich. Kein PDF-Import und keine echte Charakterverwaltung.
- Eigenständig formulierte Lerntexte mit Links auf die offiziellen Basic Rules 2024 und D&D Beyond. Aufgaben sind Lernmodelle, kein vollständiger Regelsimulator; Kontofunktionen werden nur erklärt.
- Praxistest der Vorversion 1.0.3: 11/11 bestanden (Nutzerrückmeldung).

## Neu in 1.0.3 (historisch)
- Ursprüngliches zweispaltiges Werkstattlayout aus 1.0.1 wiederhergestellt. Nur die Würfelauswahl ist als kompakte Dreiergruppe mit kleinen SVG-Symbolen angeordnet.
- Separate Offline-Hilfe entfernt; Paketprüfung, Ergänzung und Updates bleiben unter Archiv → App & Offline verfügbar.
- Praxistest der Vorversion 1.0.2: 16/16 bestanden (Nutzerrückmeldung).

## Neu in 1.0.2 (historisch)
- Dropdowns verwenden Schaltflächen mit aria-expanded und synchrones Schließen vor dem Öffnen des nächsten Menüs; keine nativen details-Toggle-Ereignisse mehr.
- Würfelwerkstatt: drei Würfel pro Reihe (unter 341 px zwei), sieben lokale SVG-Illustrationen, keine zusätzlichen Netzwerkanfragen.
- Online-Reparaturseite recovery.html liegt absichtlich außerhalb des Offline-Dateicaches. Sie prüft Serverdateien mittels SHA-256 und kann einen wartenden Worker aktivieren. Kein Löschen lokaler Daten, kein automatisches Erzwingen eines Updates.
- Startskript sendet Cache-Control: no-store; Service-Worker-Cache bleibt unabhängig. PWA-Status unterscheidet alte und aktuelle Version.
- Tatsächliche Safari/PWA-Installation bleibt zu testen; HTTP-Browsernavigation ist in der Entwicklungsumgebung gesperrt.

## Neu in 1.0.1
- Heldenschmiede, PDF-Importer, Charakterbogen, Charakterverwaltung, zugehörige Schnellansichten und JavaScript-Abhängigkeiten entfernt. D&D Beyond übernimmt Charaktere vollständig. Vergleich speichert nur unverbindliche Konzepte.
- Charaktertest unter Charaktere: 120 handredigierte Fragen, acht Kategorien zu je 15 Fragen. 24/40/64/96/120 Fragen je nach Tiefe; zufällige Auswahl ohne Wiederholung, gespeicherte Antwortreihenfolge, Überspringen, Wiederaufnahme, Vertiefung. Empfehlungen sind redaktionell gewichtet, nicht wissenschaftlich validiert. Weitergabe an Charaktervergleich und externe Links.
- Eigenständige Würfelwerkstatt: Auswahl verschiedener Würfel, Mengen, Modifikator, Formel, W20 Vorteil/Nachteil, kritische Würfel und Verlauf. Weitere unabhängige Werkzeuge (Initiative, Schadensrechner, Konzentration, Ausrüstungsreferenz, Gruppenkasse, Sitzungstagebuch) bleiben.
- Navigation: gegenseitiges Schließen der Dropdowns, Escape, ASCII-CSS-Escape für Pfeile. Checkbox-/Radio-Layout korrigiert, PWA-Meta ergänzt. Bibliothek enthält zusätzliche Direktlinks und explizite Bibliothekslinks für nicht eindeutig überprüfte Ziele. Konto-Freischaltung nicht geprüft.
- PWA neu erstellt; Integritätsprüfung und Startskript ergänzt. Frühere README-Dateien sind historische Dokumentation.

## Tests
Node.js 20+ (keine npm-Pakete): `node tests/path-session.test.js` oder alle `tests/*.test.js` einzeln ausführen. Zehn Testsuiten: Lexikon, erweiterte Lernakademie, Akademie, Konzepte, Herkunft, Testauswahl, Empfehlungen, Sicherung, PWA-Simulation, Werkzeuge. Zusätzlich wurde die Oberfläche in einem isolierten Chromium-DOM-Test mit simuliertem Browserspeicher geprüft; echte HTTP-Navigation war in der Entwicklungsumgebung gesperrt. Keine vollständige physische Safari-/Opera-/iOS-/Windows-/PWA-Installation geprüft.

## Nächste praktische Tests
Startseite, alle Menüs und Links; Safari-Dropdowns; Checkboxen der Lernakademie; Charaktertest 40 Fragen, Neustart, Vertiefung, Wiederaufnahme, Transfer in Vergleich; gemischte Würfel; Sicherung alter und neuer Daten; Offline-Paket und tatsächlicher Offline-Start. Neue Akademie: Kapitel, Aufgaben, Fortschritt, Fehlerwiederholung, Prüfung und Altkurs prüfen. Danach Lexika vervollständigen. Externe D&D-Beyond-Seiten erfordern Internet und ggf. Konto. Weltkarte, Fraktionen, Questverwaltung und KI sind noch nicht implementiert; Sitzungstagebuch ist vorhanden.


## Version 1.0.8
Neue unabhängige Rechner unter Spielen → Spielhilfen & Rechner. Keine Charakterverwaltung, keine API. Initiativetracker nur in der SL-Fassung sichtbar; bisherige Daten bleiben im Backup. Quellen: https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game ; https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary ; https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox ; https://www.dndbeyond.com/sources/dnd/basic-rules-2014/building-combat-encounters . Generatoren sind eigene Ideen, keine offiziellen Tabellen. Rechner sind temporäre Rechenhilfen, keine Charakterdaten.

## Version 1.0.9
Zauberhilfe mit Schrittfolge, Beispielen und Platzprüfung; Erklärung identischer Traglast bei Klein und Mittel. Private Fassung: direkter Initiativetracker und erweiterte kreative Generatoren. Keine Änderung an bisherigen Speicherformaten oder Lexikondaten.

## Version 1.0.10
Stabiler Referenzstand 1.0.9: 54/54 Praxistests bestanden. In der privaten Fassung: Schatzgenerator mit zehn Fund-/Belohnungssituationen plus neutraler Auswahl, kontextbezogenen Gegenständen und Hinweisen. Alle 96 Begegnungen haben eigenständig verfasste Situationsbeschreibungen, Komplikationen, Ansätze und mögliche Folgen. Umfang und Schatztyp bleiben unabhängig; Werte sind eigene SL-Schätzungen, keine offiziellen Tabellen. Keine Änderung der Speicherformate. Spielerfassung erhält nur die Versionsaktualisierung. Lexikonvervollständigung folgt in einer späteren Version.

## Version 1.0.11 – SRD-Referenzprofile
98 manuell abgeglichene Referenzprofile (59 Zauber, 16 Monster, 23 magische Gegenstände), englische SRD-Seiten 107–116, 161–162, 212, 235–236, 290, 325–326, 343–344 und 364. Deutsche Kurzfassungen und Praxisbeispiele sind redaktionell, nicht vollständige Originaltexte. Bestehende IDs und Freigaben bleiben erhalten. Quellenabgleich bedeutet keine unabhängige Vollprüfung; Prüfarchiv behält Aufgaben und Notizen. Der vollständige Datendownload war nicht möglich.

## Version 1.0.12
Begegnungsentwurf in der lokalen SL-Fassung automatisch gespeichert (inkl. Gesamtsicherung), direkte Monstersuche, nachvollziehbarer SRD-Schatzpool mit dynamischer Anzahl, erweiterte Gegenstandsprofile. Schriftrollen sind nach Grad getrennte Varianten; konkreten Zauber legt SL fest. Ungeprüfte Kurzprofile bleiben außerhalb des SRD-Schatzpools.

## Version 1.0.13

Praxistest 1.0.12: 48/48 bestanden. Die neue Funktion ist nur in der privaten SL-Fassung enthalten. Im Begegnungsrechner „In Initiativetracker übernehmen“ wählen, dort die Vorschau prüfen und Gegner als einzelnen Teilnehmer hinzufügen oder einen neuen Kampf beginnen. Optional können Platzhalter für die Charaktere übernommen werden. Initiative und Namen lassen sich pro Teilnehmer bearbeiten; importierte Teilnehmer benötigen einen tatsächlich eingetragenen Initiativwert, bevor der Kampf weiterläuft. Bestehende Kämpfe werden nur nach Bestätigung ersetzt oder ergänzt. Maximal 100 Teilnehmer insgesamt. Der gespeicherte Begegnungsentwurf bleibt unverändert. Spielerfassung: Versionsaktualisierung ohne private Funktion. Lexikondaten unverändert; weitere Lexikonerweiterung verschoben auf 1.0.14.

## Version 1.0.13.1 – Hotfix Versionsanzeige

Die Versionsnummer wird zentral im Meta-Tag `chroniken-release` in `index.html` gepflegt. Startseite, Werkstatt, Charaktertest, Fußzeile, Offline-Verwaltung, Worker-Build und Vorschau verwenden diese Angabe. Keine Änderungen an Spielmechaniken, Speicherformaten oder Lexikondaten.

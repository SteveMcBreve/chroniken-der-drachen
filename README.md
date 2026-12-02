# Chroniken der Drachen – Das elfische Archiv

**Aktuelle Version: 1.0.13.1 · Spielerfassung**  
**Offline-Paket: 127 Dateien**

Inoffizielles, nicht kommerzielles D&D-Lern- und Kampagnenportal. Regelbasis 2024; ältere und Partnerinhalte sind zu prüfen. Keine API, keine Anmeldung, keine Cloud-Synchronisierung erforderlich.

## Aktueller Funktionsumfang

- Lernakademie: 13 Kapitel, 65 Lektionen, 325 Aufgaben, drei Lernstufen, Wiederholung und Abschlussprüfung.
- Charaktertest: 120 Fragen im Pool, fünf Testumfänge, Charaktervergleich und Verweise zu D&D Beyond. Die Charakterverwaltung erfolgt auf D&D Beyond.
- Lexikon: 917 Einträge in zwölf Kategorien (865 regulär sichtbar, 52 Optionen mit ausstehender Kampagnenfreigabe); 122 SRD-Referenzprofile. Keine vollständige fachliche Einzelprüfung.
- Würfelwerkstatt und W20-Probe mit getrennten lokalen Verläufen, Spielhilfen und Rechner, Gruppenkasse und Sitzungstagebuch.
- Lokale Datenspeicherung, Gesamtsicherung und Offline-Paket.
- Die separat bereitgestellte private Spielleiterfassung enthält weitere Werkzeuge und das Prüfarchiv. Sie darf nicht öffentlich bereitgestellt werden.

## Installation und Update

1. In der bisherigen Version unter Archiv → Einstellungen & Sicherung eine Gesamtsicherung herunterladen. Alte Version behalten.
2. ZIP vollständig in einen **neuen Ordner** entpacken. Nicht über die alte Version kopieren.
3. Projektordner in VS Code öffnen. Im Terminal `python3 scripts/check-pwa.py` (macOS) bzw. `py scripts/check-pwa.py` (Windows) ausführen. Erwartet: 127/127 Dateien.
4. Python-Webserver der alten Version mit Strg+C beenden. Im neuen Ordner `python3 scripts/serve.py` bzw. `py scripts/serve.py` ausführen.
5. Dieselbe Adresse wie bisher öffnen: http://127.0.0.1:5500/#app. Unter Archiv → App & Offline nach Updates suchen, ein wartendes Update übernehmen und Version 1.0.13.1 sowie 127/127 Dateien prüfen. Keine Browserdaten löschen. Nicht gleichzeitig Live Server verwenden.
6. Bei Integritätsfehlern zuerst `check-pwa.py` ausführen. Nur nach absichtlichen eigenen Änderungen an den Offline-Dateien `scripts/build-pwa.py` ausführen.

Browserdaten bleiben bei gleicher Browser-Instanz und Origin (Protokoll, Host, Port) erhalten. Beim Wechsel der Domain eine Gesamtsicherung exportieren und unter der neuen Adresse importieren. Alte Charakter-/Builderdaten werden nicht mehr angezeigt, aber weder gelöscht noch verändert; sie bleiben Bestandteil der Gesamtsicherung.

## Veröffentlichung über GitHub Pages

Nur die Spielerfassung veröffentlichen. Die Inhalte des entpackten Projektordners in das vorgesehene Repository-Verzeichnis kopieren, einschließlich dieser README.md. Änderungen committen und in den vorgesehenen Branch pushen. Die bisherige Website-Adresse möglichst beibehalten.

## Lizenz und Quellen

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.
Ausgewählte Tabellen und Eckdaten sind übertragen, gekürzt und teilweise ins Deutsche übertragen (SRD S. 91–95, 258–259). Andere Einträge sind eigenständige Kurzorientierungen; keine vollständigen geschützten Buchtexte. Deutsche Namen sind redaktionelle Orientierungshilfen. Externe Links führen in Originalquellen oder Verzeichnisse, nicht zwingend zu einem individuellen Eintrag.

## Tests und aktueller Prüfstand

Node.js 20+ (keine npm-Pakete): `node tests/path-session.test.js` oder alle `tests/*.test.js` einzeln ausführen. Für Version 1.0.13.1 wurden 11 Testsuiten und 127 Offline-Prüfsummen der Spielerfassung als bestanden gemeldet; die isolierte Chromium-Prüfung ersetzt keinen tatsächlichen Safari- oder Offline-Praxistest. Version 1.0.12 ist mit 48/48 bestandenen Praxistests der letzte vollständig bestätigte Referenzstand. Der Praxistest der Begegnungsübernahme (1.0.13) und des Versions-Hotfixes (1.0.13.1) ist noch nicht vollständig zurückgemeldet.

## Änderungsprotokoll (neueste Version zuerst)

### Version 1.0.13.1 – Hotfix Versionsanzeige

Die Versionsnummer wird zentral im Meta-Tag `chroniken-release` in `index.html` gepflegt. Startseite, Werkstatt, Charaktertest, Fußzeile, Offline-Verwaltung, Worker-Build und Vorschau verwenden diese Angabe. Keine Änderungen an Spielmechaniken, Speicherformaten oder Lexikondaten.

### Version 1.0.13

Praxistest 1.0.12: 48/48 bestanden. Die neue Funktion ist nur in der privaten SL-Fassung enthalten. Im Begegnungsrechner „In Initiativetracker übernehmen“ wählen, dort die Vorschau prüfen und Gegner als einzelnen Teilnehmer hinzufügen oder einen neuen Kampf beginnen. Optional können Platzhalter für die Charaktere übernommen werden. Initiative und Namen lassen sich pro Teilnehmer bearbeiten; importierte Teilnehmer benötigen einen tatsächlich eingetragenen Initiativwert, bevor der Kampf weiterläuft. Bestehende Kämpfe werden nur nach Bestätigung ersetzt oder ergänzt. Maximal 100 Teilnehmer insgesamt. Der gespeicherte Begegnungsentwurf bleibt unverändert. Spielerfassung: Versionsaktualisierung ohne private Funktion. Lexikondaten unverändert; weitere Lexikonerweiterung verschoben auf 1.0.14.

### Version 1.0.12
Begegnungsentwurf in der lokalen SL-Fassung automatisch gespeichert (inkl. Gesamtsicherung), direkte Monstersuche, nachvollziehbarer SRD-Schatzpool mit dynamischer Anzahl, erweiterte Gegenstandsprofile. Schriftrollen sind nach Grad getrennte Varianten; konkreten Zauber legt SL fest. Ungeprüfte Kurzprofile bleiben außerhalb des SRD-Schatzpools.

### Version 1.0.11 – SRD-Referenzprofile
98 manuell abgeglichene Referenzprofile (59 Zauber, 16 Monster, 23 magische Gegenstände), englische SRD-Seiten 107–116, 161–162, 212, 235–236, 290, 325–326, 343–344 und 364. Deutsche Kurzfassungen und Praxisbeispiele sind redaktionell, nicht vollständige Originaltexte. Bestehende IDs und Freigaben bleiben erhalten. Quellenabgleich bedeutet keine unabhängige Vollprüfung; Prüfarchiv behält Aufgaben und Notizen. Der vollständige Datendownload war nicht möglich.

### Version 1.0.10
Stabiler Referenzstand 1.0.9: 54/54 Praxistests bestanden. In der privaten Fassung: Schatzgenerator mit zehn Fund-/Belohnungssituationen plus neutraler Auswahl, kontextbezogenen Gegenständen und Hinweisen. Alle 96 Begegnungen haben eigenständig verfasste Situationsbeschreibungen, Komplikationen, Ansätze und mögliche Folgen. Umfang und Schatztyp bleiben unabhängig; Werte sind eigene SL-Schätzungen, keine offiziellen Tabellen. Keine Änderung der Speicherformate. Spielerfassung erhält nur die Versionsaktualisierung. Lexikonvervollständigung folgt in einer späteren Version.

### Version 1.0.9
Zauberhilfe mit Schrittfolge, Beispielen und Platzprüfung; Erklärung identischer Traglast bei Klein und Mittel. Private Fassung: direkter Initiativetracker und erweiterte kreative Generatoren. Keine Änderung an bisherigen Speicherformaten oder Lexikondaten.

### Version 1.0.8
Neue unabhängige Rechner unter Spielen → Spielhilfen & Rechner. Keine Charakterverwaltung, keine API. Initiativetracker nur in der SL-Fassung sichtbar; bisherige Daten bleiben im Backup. Quellen: https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game ; https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary ; https://www.dndbeyond.com/sources/dnd/br-2024/dms-toolbox ; https://www.dndbeyond.com/sources/dnd/basic-rules-2014/building-combat-encounters . Generatoren sind eigene Ideen, keine offiziellen Tabellen. Rechner sind temporäre Rechenhilfen, keine Charakterdaten.

### Version 1.0.7 – W20-Verlauf und konkrete Prüfaufträge

- Eigene scrollbare Historie unter der W20-Probe, identisches Format, maximal fünf sichtbare Zeilen pro Liste; zusammen weiterhin 300 Würfe. Neue W20-Einträge enthalten Modus, Einzelwürfe, gewählten Würfel, Bonus und Ergebnis. Vorhandene bekannte W20-Protokolltexte werden zugeordnet; nicht eindeutig erkennbare ältere Würfe bleiben im Werkstattverlauf. Keine erfundenen Zeitstempel oder Boni.
- Lokale Speicher- und Backup-Schlüssel bleiben unverändert. Praxistest 1.0.6: 30/31 bestanden.

### Version 1.0.6 – Würfelverlauf und Lexikon-Transparenz

- Maximal fünf sichtbare Würfelprotokollzeilen, scrollbar; bis zu 300 Einträge lokal. Neue Würfe erhalten einen ISO-Zeitstempel. Ältere Würfe werden ohne erfundenes Datum übernommen.
- Lexikon: sichtbare und gesamte Anzahl werden unterschieden; Zusatzoptionen bleiben als ungeprüft gekennzeichnet und können über den vorhandenen Filter angezeigt werden. Seitenzahl auch unten.
- Der private SL-Prüfbereich ist ausschließlich in der separat bereitgestellten lokalen SL-Fassung enthalten. Diese nicht veröffentlichen.

### Version 1.0.5 (historisch)
- Gemeinsamer Index aller zwölf Lexika: 852 Einträge (800 standardmäßig sichtbar), einschließlich der bereits bestehenden Profile; eigene Homebrew-Einträge werden dynamisch ergänzt. Neue Ausrüstungs-, Waffen-, Rüstungs-, magische Gegenstands- und Monsterseiten, erweiterte Zauberliste bis Grad 9 und Regelbegriffe.
- Deutsche/englische Suche, Quell- und Regelwerksfilter, bereichsspezifische Filter, Merkliste und letzte 50 besuchte Einträge. Lokaler Speicher `chroniken-lexicon-v1` wird in die Gesamtsicherung aufgenommen. Vorhandene Fachlexika, Favoriten und Lernfortschritt bleiben unverändert; die gemeinsame Merkliste ist separat.
- Querverweise von Charakterempfehlungen, Klassen, Unterklassen, Hintergründen, Waffen und Zaubern. Nur ausgewählte Zauber besitzen eine Klassenzuordnung. Kein Anspruch auf vollständige Klassenlisten oder alle Buchinhalte.
- Die geplanten Mengen sind teilweise erreicht: 188 Zauber, 96 Ausrüstungseinträge, 38 Waffen, 13 Rüstungen/Schilde, 47 magische Gegenstände, 81 Monster (6 mit geprüften RK/TP/HG) und 72 Regelbegriffe. Keine vollständigen Monsterwerteblöcke; nicht geprüfte Werte nicht ergänzt. Die Inhalte sind Kurzorientierung und noch nicht vollständig fachlich einzeln geprüft.
- Praxistest der Vorversion 1.0.4: 34/34 bestanden (Nutzerrückmeldung).

### Version 1.0.4 (historisch)
- 13 Kapitel, 65 Lektionen, 260 Wissensfragen und 65 angewandte Praxisaufgaben (Auswahl oder Zahleneingabe); 3 Lernstufen, zufällige Reihenfolge, Wiederholung, Glossar und Abschlussprüfung mit 12/24/36 Fragen (80 % zum Bestehen).
- Eigener lokaler Kursstand inklusive laufendem Versuch, Fehlerliste, bestandenen Lektionen und Prüfung. In Gesamtsicherung enthalten. Der bisherige Kurzlehrgang (18 Lektionen) samt Fortschritt und Drachenabenteuer bleibt separat zugänglich. Kein PDF-Import und keine echte Charakterverwaltung.
- Eigenständig formulierte Lerntexte mit Links auf die offiziellen Basic Rules 2024 und D&D Beyond. Aufgaben sind Lernmodelle, kein vollständiger Regelsimulator; Kontofunktionen werden nur erklärt.
- Praxistest der Vorversion 1.0.3: 11/11 bestanden (Nutzerrückmeldung).

### Version 1.0.3 (historisch)
- Ursprüngliches zweispaltiges Werkstattlayout aus 1.0.1 wiederhergestellt. Nur die Würfelauswahl ist als kompakte Dreiergruppe mit kleinen SVG-Symbolen angeordnet.
- Separate Offline-Hilfe entfernt; Paketprüfung, Ergänzung und Updates bleiben unter Archiv → App & Offline verfügbar.
- Praxistest der Vorversion 1.0.2: 16/16 bestanden (Nutzerrückmeldung).

### Version 1.0.2 (historisch)
- Dropdowns verwenden Schaltflächen mit aria-expanded und synchrones Schließen vor dem Öffnen des nächsten Menüs; keine nativen details-Toggle-Ereignisse mehr.
- Würfelwerkstatt: drei Würfel pro Reihe (unter 341 px zwei), sieben lokale SVG-Illustrationen, keine zusätzlichen Netzwerkanfragen.
- Online-Reparaturseite recovery.html liegt absichtlich außerhalb des Offline-Dateicaches. Sie prüft Serverdateien mittels SHA-256 und kann einen wartenden Worker aktivieren. Kein Löschen lokaler Daten, kein automatisches Erzwingen eines Updates.
- Startskript sendet Cache-Control: no-store; Service-Worker-Cache bleibt unabhängig. PWA-Status unterscheidet alte und aktuelle Version.
- Tatsächliche Safari/PWA-Installation bleibt zu testen; HTTP-Browsernavigation ist in der Entwicklungsumgebung gesperrt.

### Version 1.0.1 (historisch)
- Heldenschmiede, PDF-Importer, Charakterbogen, Charakterverwaltung, zugehörige Schnellansichten und JavaScript-Abhängigkeiten entfernt. D&D Beyond übernimmt Charaktere vollständig. Vergleich speichert nur unverbindliche Konzepte.
- Charaktertest unter Charaktere: 120 handredigierte Fragen, acht Kategorien zu je 15 Fragen. 24/40/64/96/120 Fragen je nach Tiefe; zufällige Auswahl ohne Wiederholung, gespeicherte Antwortreihenfolge, Überspringen, Wiederaufnahme, Vertiefung. Empfehlungen sind redaktionell gewichtet, nicht wissenschaftlich validiert. Weitergabe an Charaktervergleich und externe Links.
- Eigenständige Würfelwerkstatt: Auswahl verschiedener Würfel, Mengen, Modifikator, Formel, W20 Vorteil/Nachteil, kritische Würfel und Verlauf. Weitere unabhängige Werkzeuge (Initiative, Schadensrechner, Konzentration, Ausrüstungsreferenz, Gruppenkasse, Sitzungstagebuch) bleiben.
- Navigation: gegenseitiges Schließen der Dropdowns, Escape, ASCII-CSS-Escape für Pfeile. Checkbox-/Radio-Layout korrigiert, PWA-Meta ergänzt. Bibliothek enthält zusätzliche Direktlinks und explizite Bibliothekslinks für nicht eindeutig überprüfte Ziele. Konto-Freischaltung nicht geprüft.
- PWA neu erstellt; Integritätsprüfung und Startskript ergänzt. Frühere README-Dateien sind historische Dokumentation.

## Weiterentwicklung

- 1.0.14: Weitere Lexikondaten und Prüfarchiv.
- 1.0.15: Abschließende Stabilitätsprüfung.
- 1.1: Eigene Kampagnenwelt.
- Später: Weltkarte, Fraktionen, NPCs, Kampagnenchronik, Quests, Benutzerkonten, geschützter Spielleiterbereich und Drachenlexikon. KI-Integration erst nach Fertigstellung und Stabilisierung der Website.

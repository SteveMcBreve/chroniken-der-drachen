# Chroniken der Drachen – Version 0.6

## Die Halle der Möglichkeiten – Charakterkonzepte & Gruppenvergleich

Das elfische Portal ist weiterhin eine statische Website ohne Backend, KI-API oder zusätzliche Bibliotheken. Alle Module aus 0.5 und früher sind weiterhin vorhanden. Deutsch mit englischen D&D-Originalbezeichnungen. Die Basic Rules 2014 und das Player's Handbook 2014 bleiben ausgeschlossen.

### Update / Installation
1. Exportiere deine Charaktere im bisherigen Charakterarchiv als JSON und die eigenen Hintergründe/Talente separat. Sichere den bisherigen Projektordner.
2. Entpacke die ZIP-Datei. Öffne den Ordner `elfenportal-0.6` in VS Code. Bei einem Update kopiere dessen Inhalt in den bisherigen Ordner (Dateien ersetzen; eigene Änderungen ggf. vorher zusammenführen).
3. Öffne `index.html` oder starte im Projektordner `py -m http.server 8000` (Windows) bzw. `python3 -m http.server 8000` (macOS/Linux). Python wird nur für den optionalen Webserver benötigt.
4. Rufe `http://localhost:8000/#concepts` auf. Die eigenständige HTML-Datei ist eine Alternative zum schnellen Ausprobieren; sie gehört nicht zusätzlich in das GitHub-Repository.
5. GitHub Pages: Lade den **Inhalt** des Projektordners in dein bestehendes öffentliches Repository (index.html auf oberster Ebene). `Settings > Pages > Deploy from a branch > main > / (root)`. Committe alle Dateien inklusive neuer JS-Dateien. Verwende dieselbe Website-Adresse wie bisher, damit die lokalen Daten unter demselben Browser-Ursprung erhalten bleiben. GitHub Pages ist öffentlich: keine privaten PDFs, Spielstände, Geheimnisse oder Zugangsdaten hochladen.

### Benutzung
- Menü **Charaktervergleich**: drei unabhängige Konzeptplätze. Die Beispielentwürfe lassen sich ändern. Name, Spezies, Abstammung, Klasse, Hintergrund, geplante Unterklasse, Zielstufe, Wunschtalent und Notizen sind unabhängig voneinander einstellbar. Die Auswahl der Abstammungen basiert auf vorhandenen Katalogdaten; die Detailprofile erläutern weitere Varianten.
- Standard Array: 15/14/13/12/10/8 jeweils einmal. Point Buy: 27 Punkte, Basiswerte 8–15; unter 27 bleibt ein Hinweis, über 27 erscheint ein Fehler. Manuelle Basiswerte brauchen SL-Freigabe. Der Vorschlag verwendet dieselben Standardwerte (auch als 27-Punkte-Verteilung) in einer redaktionell gewählten Reihenfolge; beim Kämpfer optional DEX-orientiert.
- Hintergrundboni: +2/+1 auf unterschiedliche zulässige Attribute oder +1 auf drei zulässige Attribute. Bei älteren Hintergründen ist die 2024-Anpassung mit der SL zu prüfen. Es werden nur Startwerte dargestellt, selbst wenn eine spätere Zielstufe gewählt ist. Keine automatische Anwendung von Talentboni, Stufenaufstiegen oder Spezies-Sonderregeln.
- Wunschtalent: ausgewählte Mindeststufen/Attributsvoraussetzungen werden geprüft. Die Anzeige bedeutet ausdrücklich nicht, dass die Klasse auf dieser Stufe einen Talentplatz hat. Andere Voraussetzungen, Wiederholbarkeit, Training, zusätzliche Merkmale und ältere/Partnerinhalte manuell prüfen.
- Unterklassen sind Planungsoptionen ab Stufe 3. Empfehlungen sind Inspiration, keine Einschränkung.
- Vergleich: Klassenwerte 0–5 aus dem bestehenden Katalog; sie sind redaktionell und bilden keine konkrete Kampfleistung ab. Keine automatische Optimierung und keine vorgeschriebene Gruppenzusammensetzung.
- Gruppenübersicht: pro Platz Konzept oder gespeicherter, nicht archivierter Charakter. PDF-Charaktere werden nur gelesen, nicht verändert. Bei Mehrklassen oder nicht eindeutigem Klassennamen keine Klassenbewertung. Doppelte importierte Charaktere werden gewarnt. Hintergrundfertigkeiten von Konzepten sind noch keine vollständig gewählten Fertigkeiten. Ausgeprägte Klassenbewertung = 4 oder 5 auf der redaktionellen Skala.
- Merkliste: bis zu 40 eigenständige Entwürfe. Der Arbeitsbereich wird lokal gespeichert. JSON-Sicherung speichert die Konzepte, nicht die tatsächlichen PDF-Charakterdaten; beim Laden werden die Verknüpfungen zu importierten Charakteren bewusst geleert. Sichere echte Charaktere gesondert im Charakterarchiv. JSON-Wiederherstellung ersetzt den Arbeitsbereich und die Merkliste nach Bestätigung.
- Die Beispiele sind unverbindliche Charakterideen, keine neue Kampagnen-Lore. Die Konzeptauswahl verwendet die v0.5-Kataloge, nicht das separate Homebrew-Archiv; dieses bleibt unter Hintergründe/Talente erreichbar. Das tatsächliche D&D-Beyond-Lizenzinventar ist nicht direkt geprüft.

### Projektdateien
`js/concept-core.js` – Berechnung, Validierung, ausgewählte Talentprüfungen, Gruppenaggregation.  
`js/concept-ui.js` – Entwurfsoberfläche, Merkliste, JSON, Vergleich.  
`tests/concept.test.js` – neue Logiktests.  
`js/app.js`, `css/style.css`, `index.html` – Integration und responsives Layout.  
Alle bisherigen Datenmodule und Spiellogik sind unverändert.

### Tests
Mit Node.js (optional, für Entwicklung) im Projektordner `node tests/concept.test.js` ausführen. Weitere Testdateien: sheet.test.js, archive.test.js, academy.test.js, origins.test.js. Alle fünf bestanden in der Entwicklungsumgebung. Alle JS-Dateien per `node --check` geprüft. Die Browserprüfung in Chromium erfolgte mit der eingebetteten HTML-Datei und simuliertem localStorage (Datei-Navigation blockiert). Geprüft: Konzeptwechsel, 27-Punkte-Berechnung, fehlerhafte Verteilung, Talentwarnungen, Geschick-Kämpfer, Merkliste, drei echte PDF-Modelle im Gruppenvergleich, Duplikatwarnung, Navigation, JSON-Export/-Import und 390 px ohne horizontalen Überlauf. Keine Seitenfehler bei dieser Prüfung. Keine echte Online-Veröffentlichung, keine dauerhafte Browserspeicherung über Sitzungen hinweg verifiziert. Die drei privaten Test-PDFs und ihre Inhalte sind nicht enthalten.

### Regelquellen
- https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character
- https://www.dndbeyond.com/sources/dnd/br-2024/feats
- https://www.dndbeyond.com/sources/dnd/br-2024/character-classes

Eigenständige Kurzbeschreibungen, keine vollständigen Buchtexte. Frühere README-Dateien enthalten weitere Hinweise und Quellen.

### Nächste Version
0.7 – Ausführlicher Charakterfindungstest mit gewichteten Interessen, Empfehlungen, Erklärungen und Übergabe eines gewählten Konzepts. Noch nicht umgesetzt.

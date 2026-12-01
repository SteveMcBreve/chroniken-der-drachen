# Chroniken der Drachen – Version 0.7
## Der Pfad des Schicksals
Statische, deutschsprachige D&D-Einsteigerwebsite mit englischen Originalbezeichnungen. Die Version baut auf dem vollständigen ZIP von 0.6 auf. Kein Backend, kein API-Schlüssel, keine externen Bibliotheken.

### Neu in 0.7
- 24 Fragen in acht Themenbereichen, optional überspringen, zurückgehen, ändern oder ab acht Antworten Zwischenergebnis anzeigen.
- Drei Klassen, fünf Spezies, drei Hintergründe und bis zu drei Unterklassen zur ausgewählten Klasse; Begründung aus passenden Interessensmerkmalen.
- Standardmäßig keine unbestätigten Spezies/Unterklassen, keine Humblewood-Partneroptionen und keine älteren Hintergründe; über den Schalter zuschaltbar. Ältere reguläre Erweiterungen bleiben sichtbar. Freischaltungen weiterhin durch SL prüfen.
- Übernahme eines frei kombinierbaren Vorschlags in einen von drei Konzeptplätzen mit Bestätigung. Der ausgewählte Platz wird ersetzt (auch eine dort gewählte Gruppenreferenz wechselt zurück zum Konzept); die übrigen Plätze, Merkliste und importierte Charaktere bleiben unverändert. Startwerte aus Standard Array und Herkunftsboni. Unterklasse ist nur geplant und kann offenbleiben. Abstammung ist im Konzepteditor zu wählen.
- Antworten und Fortschritt lokal gespeichert (Schlüssel `chroniken-path-v1`); es gibt einen Fragebogen pro Browser/Website, keine getrennten Spielerprofile. Ergebnis-Auswahl wird nicht dauerhaft gespeichert. Die übernommenen Konzepte nutzen den bestehenden Speicherschlüssel `chroniken-concepts-v1`.
- Keine KI oder Persönlichkeitsdiagnose: Gewichtung der gewählten Interessen, normalisiert nach Anzahl der Tags, bei Gleichstand alphabetisch. Besonders gewichtet werden die direkten Völkerpräferenzen. Bewertungen und Tags sind redaktionell; keine optimierte oder vollständig regelgeprüfte Charaktererstellung. Bei weniger passenden Optionen sind ergänzende Vorschläge möglich. Die Charaktererstellung folgt in 0.8.

### Lokal starten
1. ZIP entpacken; den Ordner `elfenportal-0.7` in VS Code öffnen.
2. Terminal in diesem Ordner öffnen. Windows: `py -m http.server 8000`; macOS/Linux: `python3 -m http.server 8000` (Python muss installiert sein).
3. `http://localhost:8000/#character` öffnen. Alternativ `index.html` direkt öffnen; Dateiaufrufe können beim lokalen Speichern browserabhängig sein. Die separat bereitgestellte eigenständige HTML-Datei enthält alle Ressourcen.

### Update von 0.6 / Veröffentlichung
- Charaktere, Homebrew und Konzepte als JSON sichern und den alten Projektordner kopieren.
- Den Inhalt von `elfenportal-0.7` in den vorhandenen Projektordner kopieren, vorhandene Dateien ersetzen. Gleiche Adresse und gleiches Browserprofil behalten, damit alte lokale Speicherschlüssel weiterverwendet werden.
- GitHub Pages: Inhalt des Ordners (nicht den übergeordneten Ordner) in das bisherige öffentliche Repository hochladen bzw. committen. `index.html` und `.nojekyll` müssen im Root liegen. Unter Settings → Pages: Deploy from a branch, main, / (root). Nach erfolgreichem Deployment ist `https://BENUTZERNAME.github.io/REPOSITORY/#character` erreichbar. Hilfeseite: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Keine persönlichen PDFs, JSON-Sicherungen oder geheimen SL-Notizen in das öffentliche Repository aufnehmen. Keine automatische Synchronisierung; GitHub-Deployment nicht durchgeführt.

### Dateien und Tests
`data/path-questions.js` (Fragen), `js/path-core.js` (Scoring und Entwurf), `js/path-ui.js` (Testoberfläche); `js/concept-ui.js` enthält die Übergabeschnittstelle. `css/style.css`, `index.html`, `js/app.js` aktualisiert. `tests/path.test.js` ergänzt.
Mit Node.js im Projektordner: `node tests/path.test.js`; die bisherigen fünf Tests können unverändert ausgeführt werden. Die sechs Suites sowie Syntax und ZIP-Integrität wurden geprüft. Browserprüfung mit eingebetteter HTML-Datei und simuliertem localStorage (direkte Dateiaufrufe blockiert): Fragebogen, Vor/Zurück, Skip, Auswertung, Auswahl, Unterklasse offen, Konzeptübernahme, gespeicherter Wert im simulierten Speicher, Mobilbreite und Reset. Dauerhafte Speicherung im realen Browser und Online-Deployment sind nicht verifiziert. PDF-Importer unverändert und Original-PDFs nicht erneut getestet.

### Regelbasis und Quellen
Vorhandener Katalog aus den zuvor gezeigten Büchern, eigene Zusammenfassungen. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. 2024-Basis, Artificer aus Tasha 2020; ältere Inhalte und Partner-/Abo-Optionen sind zu prüfen. Keine neuen Quellenbuchinhalte oder privaten Charakterdaten im Update. Katalog und Regeln sind keine vollständige Lizenzprüfung. Bisherige Anleitungen in den README-v*.md-Dateien.

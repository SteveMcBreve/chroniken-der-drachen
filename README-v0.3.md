# Chroniken der Drachen – Version 0.3

Das elfische Archiv · Deutsch mit englischen D&D-Bezeichnungen · statische Website ohne Backend.

## Lokal starten

1. ZIP entpacken und den Ordner `elfenportal-0.3` in Visual Studio Code öffnen.
2. `index.html` im Browser öffnen. Alternativ einen lokalen Server im Projektordner starten:

   Windows: `py -m http.server 8000`

   macOS/Linux: `python3 -m http.server 8000`

3. `http://localhost:8000` aufrufen. Strg+C beendet den Server. Keine npm-Installation, keine API-Schlüssel, keine Datenbank.

## Update von 0.2

Sichere deinen alten Projektordner und ggf. eigene Änderungen. Ersetze den Inhalt durch die Dateien der neuen Version (nicht den übergeordneten Ordner in das bestehende Repository kopieren). Die relativen Pfade müssen erhalten bleiben. Browser-Merklisten bleiben bei identischem Origin normalerweise erhalten; bei anderer Adresse oder Browserprofil nicht. Bei eigenen Änderungen zuerst die Dateien vergleichen.

## Kostenlos veröffentlichen

1. Auf GitHub ein öffentliches Repository `chroniken-der-drachen` erstellen oder das bereits bestehende verwenden.
2. Den **Inhalt** von `elfenportal-0.3` in das Repository hochladen und committen. `index.html` liegt direkt im Repository-Wurzelverzeichnis, zusammen mit `assets`, `css`, `data`, `js`, `.nojekyll` und `README.md`.
3. Unter Settings → Pages → Build and deployment „Deploy from a branch“ wählen, Branch `main`, Ordner `/ (root)`, Save.
4. Nach erfolgreichem Deployment ist die Adresse `https://DEIN-BENUTZERNAME.github.io/chroniken-der-drachen/`. Bei einem bereits veröffentlichten Repository ändert sich die Adresse nicht.

Dokumentation: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

Öffentliches Hosting: keine geheimen SL-Notizen, persönlichen Daten, Tokens oder Buchkopien hochladen. Es wurde noch kein Live-Deployment durchgeführt.

## Version 0.3

- 13 Klassenprofile mit Wappen, Kernmechaniken, Ausrüstungsideen, Zaubersystem, Spieltipps, Stärken und Einschränkungen.
- Stufen 1–20 je Klasse als ausgewählte Meilensteine, nicht als vollständiger Regeltext; Übungsbonus setzt voraus, dass nur eine Klasse gewählt wird.
- 111 Unterklasseneinträge mit eigenen Kurzbeschreibungen: 101 im Basiskatalog, 10 unter Vorbehalt.
- Filter nach Schwierigkeit, Spielweise und Zaubersystem, Suche auch nach Unterklassennamen, lokale Merkliste und Vergleich von bis zu drei Klassen.
- Alle Module aus 0.2 bleiben erhalten: Speziesprofile, Merkliste und Vergleich, Grundregeln, Hintergründe, Kurztest, Würfel, Weltplatzhalter und Bibliothek.
- Neue Dateien: `data/class-profiles.js`, `assets/classes/*.svg`. Navigation in `js/app.js`, Design in `css/style.css`. Daten und Darstellung sind getrennt.

## Quellen und Grenzen

Die Bibliothek basiert auf den Screenshots, nicht auf einem verknüpften Konto. Grundklassen nach PHB 2024; Artificer ausdrücklich nach Tasha (2020), nicht nach der neueren Eberron-Fassung. Ältere Unterklassen müssen ggf. angepasst werden. Heliana Teil 1/2 und Drops bleiben unter Vorbehalt. Partnerinhalte erfordern SL-Freigabe. Basic Rules (2014) und PHB (2014) ausgeschlossen. Katalogzahlen sind Datenbestandszahlen, keine bestätigten Kontolizenzen oder Garantie vollständiger Abdeckung.

- https://www.dndbeyond.com/sources/dnd/br-2024/character-classes
- https://www.dndbeyond.com/posts/1810-updates-in-the-players-handbook-2024
- https://www.dndbeyond.com/sources/dnd/tcoe
- https://www.dndbeyond.com/sources/dnd/xgte
- https://www.dndbeyond.com/posts/854-artificer-101-a-beginners-guide-to-making-magical
- https://www.dndbeyond.com/posts/1667-the-humblewood-campaign-setting-arrives-to-d-d
- https://www.dndbeyond.com/sources/dnd/hgtmh1
- https://www.dndbeyond.com/sources/dnd/hgtmh2
- https://www.dndbeyond.com/posts/2252-d-d-beyonds-october-drop-shadowfell-secrets
- https://www.dndbeyond.com/posts/2106-whats-new-with-the-artificer-in-eberron-forge-of

Inoffizielles, nicht kommerzielles Fanprojekt. Eigene Zusammenfassungen und SVG-Wappen, keine offiziellen Bilder oder vollständigen Buchtexte. Deutsche Begriffe sind teilweise eigene Übersetzungen. Die Bewertungen sind subjektive Orientierung und keine offiziellen Werte. Charakterideen sind nicht verbindlicher Weltkanon.

## Teststatus

JS-Syntax geprüft; Browserprüfung der eingebetteten HTML-Fassung: Klassenliste, 20 Stufen, Unterklassendialog und Zurück, Vergleich, Merkliste innerhalb einer Sitzung, Suche, unbestätigte Filter, Speziesroute und 390px Bildschirmbreite. Direktnavigation zu lokalen Dateien und Test-Webadresse wurde in der Umgebung blockiert. Dauerhaftes localStorage und tatsächliches GitHub-Pages-Deployment nicht geprüft.

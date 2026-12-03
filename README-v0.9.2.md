# Chroniken der Drachen – Version 0.9.2

Vollständiges kumulatives Projekt (0.1–0.9.2). Elfisches D&D-Portal, Regelbasis 2024, bisherige Lexika, PDF-Importer, Charakterbogen, Lernakademie, Charaktereditor, Spielerwerkzeuge und mobile Schnellansichten. Basic Rules (2014) und Player’s Handbook (2014) bleiben ausgeschlossen. Die Lizenz- und Regelhinweise früherer Versionen gelten weiterhin.

## Neu: Progressive Web App (PWA)
- `#app` – App-Installation, Netzwerkstatus, Offline-Paket prüfen/reparieren, Updateprüfung und bewusste Updateübernahme.
- Eigenes elfisches App-Icon, PNG in 180/192/512 Pixeln, maskierbares Icon für Android, Web-App-Manifest mit Schnellzugriffen.
- 121 statische Dateien werden im Offline-Paket vorgehalten (rund 0,72 MB Nutzdaten, ohne Browser-Overhead). Alle Dateien werden beim Download mit SHA-256 verifiziert. Fehlgeschlagene Updates übernehmen nicht die Kontrolle über eine vorhandene funktionierende Version.
- Externe Quellenlinks bleiben online. Private PDFs und JSON-Dateien werden nicht als Webressourcen zwischengespeichert. Charaktere bleiben im bisherigen lokalen Browserspeicher. Keine Konto-Synchronisierung.
- Neues Paket wird nach Start, Rückkehr zur App (gedrosselt) oder Wiederverbindung gesucht. Ein bereits geöffneter Spielstand wird nicht ohne Benutzeraktion absichtlich neu geladen. Falls alle alten App-Tabs geschlossen werden, kann der Browser ein vorbereitetes Update automatisch aktivieren.
- Die Offline-Prüfung zählt vorhandene Cache-Einträge; beim Einrichten und Reparieren wird deren Inhalt per Prüfsumme geprüft. Online-Status ist nur die Browser-Meldung, nicht zwingend ein Nachweis für Internetzugang.

## Erstinstallation auf MacBook Neo / macOS / Windows
1. ZIP vollständig entpacken. `elfenportal-0.9.2` enthält das gesamte Projekt. Alte Versionen sind nicht erforderlich.
2. In VS Code den Projektordner öffnen. Erweiterung Live Server installieren; Rechtsklick auf `index.html` → Open with Live Server. Alternativ Python 3 nutzen:

macOS: `python3 -m http.server 8000 --bind 127.0.0.1`

Windows: `py -m http.server 8000 --bind 127.0.0.1`

3. `http://localhost:8000/#app` öffnen (bei Live Server dessen feste Adresse). Auf **Offline-Paket bereit** warten. Unter `App & Offline` alle 121 Dateien prüfen.
4. Die einzelne HTML-Fassung ist nur eine portable Vorschau; Service Worker und Installation benötigen HTTPS oder einen lokalen HTTP-Server auf localhost/127.0.0.1. HTTP über die private LAN-IP eines anderen Geräts ist dafür normalerweise nicht ausreichend.

## Online auf GitHub Pages veröffentlichen
1. Neues öffentliches Repository (oder bestehendes Repository weiterverwenden). Die Dateien IN `elfenportal-0.9.2` inklusive `.nojekyll`, `.gitattributes`, `manifest.webmanifest`, `sw.js` und aller Unterordner in dessen Veröffentlichungsordner übernehmen. Keine privaten Charakter-PDFs oder Spielstände hochladen.
2. Settings → Pages → Deploy from a branch → main → / (root), sofern so konfiguriert. Die Website-Adresse bleibt beim Update desselben Repositorys gleich.
3. Nach erfolgreichem Deployment die HTTPS-Adresse öffnen und Offline-Paket prüfen. Erst dann App installieren und offline testen. Die relativen Pfade funktionieren auch bei GitHub-Projektseiten in einem Unterordner. Die ZIP-Datei selbst muss nicht hochgeladen werden.

## Installation auf Geräten
- iPhone/iPad: veröffentlichte HTTPS-Adresse in Safari öffnen → Teilen → Zum Home-Bildschirm → Hinzufügen (falls angeboten, Als Web-App öffnen aktivieren).
- Android/Chrome: Browser-Menü → App installieren oder Zum Startbildschirm hinzufügen. Der Installationsbutton im Portal wird angezeigt, wenn der Browser ein entsprechendes Ereignis bereitstellt.
- macOS/Safari: Ablage → Zum Dock hinzufügen; Chrome/Edge: Installationssymbol bzw. Browser-Menü. Windows Chrome/Edge: Installationssymbol bzw. Browser-Menü. Die Menünamen variieren je nach Version.
- Nicht alle Browser unterstützen dieselben Installationsmöglichkeiten; App-Verknüpfungen und installierte Fenster werden vom Betriebssystem bereitgestellt.

## Offline-Praxistest
1. Im Browser bzw. in der installierten App online öffnen; unter App & Offline auf vollständiges Paket warten.
2. In der Ziel-App einen Testcharakter erstellen oder eine JSON-Sicherung importieren. App und normale Browserseite können getrennte Datenspeicher besitzen, insbesondere auf Apple-Geräten.
3. Flugmodus aktivieren (auch WLAN ausschalten), App schließen und neu öffnen. Regelwerk, Spezies, Schnellkampf und Würfel testen. Trefferpunkte ändern, App schließen und wieder öffnen. Prüfen, ob Werte erhalten bleiben.
4. Verbindung wieder einschalten. Unter App & Offline nach Updates suchen. Bei fehlenden Dateien „Fehlende Dateien ergänzen“ verwenden.
5. Regelmäßig JSON-Sicherungen erstellen. Offline-Paket ist kein Backup. Browser dürfen Speicher bei Platzmangel löschen; das Löschen von Website-Daten kann Charaktere und Fortschritt entfernen. Es gibt keine Garantie für unbegrenzte Offline-Verfügbarkeit.

## Update von einer beliebigen bisherigen Version
Charaktere, Konzepte, Homebrew und Werkstatt als JSON sichern, Projektordner und eigene Änderungen sichern. Vollständiges neues ZIP übernehmen. Gleiche Website-Adresse, Browser und Browserprofil beibehalten, soweit möglich. Die bisherigen Speicherschlüssel wurden nicht geändert. Neue PWA kann jedoch auf manchen Plattformen einen eigenen Speicher haben: vor dem Wechsel exportieren und bei Bedarf importieren. Bei einer vorbereiteten neuen Version unter App & Offline „Update übernehmen“ wählen, offene Eingaben zuvor sichern und weitere App-Tabs schließen. Offline-Paket-Updates löschen keine lokalen Charakterdaten. Externe JSON-Sicherungen bleiben wichtig.

## Weiterentwicklung in VS Code
`manifest.webmanifest` beschreibt die App, `css/pwa.css` gestaltet die App-Ansicht, `js/pwa-ui.js` verbindet Service Worker und Oberfläche. `scripts/sw-template.js` ist die Worker-Vorlage, `scripts/build-pwa.py` generiert `sw.js` mit Dateiliste, Prüfsummen und Build-ID. **Nach jeder Änderung an index.html, manifest.webmanifest, assets/, css/, data/ oder js/ oder an der Worker-Vorlage muss `sw.js` neu erzeugt werden.** Sonst schlagen neue Offline-Installationen fehl oder alte Dateien bleiben im Cache. Neue Release-Nummer im Generator und in der UI setzen. Befehle im Projektordner:

macOS: `python3 scripts/build-pwa.py`

Windows: `py scripts/build-pwa.py`

Anschließend alles gemeinsam veröffentlichen. Die automatisch erzeugte Build-ID unterscheidet auch Änderungen innerhalb derselben Versionsnummer. `.gitattributes` hält Textdateien auf LF; bei abweichenden Bytes kann die Prüfsumme fehlschlagen. Keine zusätzlichen npm-Pakete nötig. Die App selbst benötigt keine Python-Installation; der Generator dient nur der Entwicklung.

## Tests
Node.js 20 oder neuer: `node tests/pwa.test.js`; die neun bisherigen Testdateien können ebenfalls einzeln mit `node` ausgeführt werden. Der neue Test verwendet tatsächliche Projektdateien und simulierte Service-Worker-/Cache-APIs. Er prüft sämtliche Offline-Dateien, Prüfsummen, Offline-Navigation, Reparatur, fehlerhafte Updates, manuelle Aktivierung und Cache-Isolation. Echter Service-Worker-Browser-Test und Installation auf iOS/Android/macOS/Windows sind noch nicht verifiziert, da die Browser-Testumgebung lokale HTTP-Navigation blockiert. Die einzelne HTML-Vorschau kann separat auf Bedienbarkeit geprüft werden, aber nicht auf PWA-Funktion.

Quellen: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation ; https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing ; https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable

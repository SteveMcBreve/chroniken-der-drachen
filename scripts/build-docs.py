#!/usr/bin/env python3
"""Generate README and CHANGELOG from release metadata and the actual lexicon. Requires Node.js 20+."""
from pathlib import Path
import json, re, subprocess, sys
root = Path(__file__).resolve().parent.parent
version = re.search(r'<meta name="chroniken-release" content="([0-9.]+)">', (root/'index.html').read_text(encoding='utf-8')).group(1)
worker=(root/'sw.js').read_text(encoding='utf-8')
if json.loads(re.search(r'const RELEASE = ("[^"]+");',worker).group(1)) != version:
    sys.exit('Offline-Paket und HTML haben unterschiedliche Versionen. build-pwa.py ausführen.')
files=len(json.loads(re.search(r'const FILES = (\{.*?\});',worker,re.S).group(1)))
stats=json.loads(subprocess.check_output(['node',str(root/'scripts/release-stats.js')],text=True,encoding='utf-8'))
notes=json.loads((root/'scripts/release-notes.json').read_text(encoding='utf-8'))
if not notes or notes[0]['version']!=version or len({n['version'] for n in notes})!=len(notes):
    sys.exit('Aktuelle Release-Notiz fehlt oder Version ist doppelt. scripts/release-notes.json ergänzen.')
sl=stats['sl']; port=5501 if sl else 5500
edition='Private Spielleiterfassung' if sl else 'Spielerfassung'
private='**NICHT VERÖFFENTLICHEN.** Ausschließlich lokal auf dem eigenen Rechner verwenden. Kein Kontoschutz. Keine privaten Sicherungen hochladen.\n\n' if sl else '**Nur diese Spielerfassung** darf auf GitHub Pages veröffentlicht werden.\n\n'
changelog='# Änderungsprotokoll\n\nNeueste Version zuerst. Historische Funktionsangaben gelten für die jeweilige Version.\n\n'+'\n\n'.join('## Version '+n['version']+n.get('title','')+'\n\n'+n['body'].strip() for n in notes)+'\n'
rows='\n'.join(f"| {r['label']} | {r['total']} | {r['regular']} | {r['reference']} |" for r in stats['byCat'])
sl_details=f"- Private Spielleiterwerkzeuge: Begegnungsrechner, Monstersuche, Initiativetracker, Schatzfund, NPC- und Begegnungsgenerator. Prüfarchiv mit {stats['review']} Aufträgen, Prioritäten und lokalem Notizverlauf (bis zu 20 frühere Fassungen pro Auftrag).\n" if sl else ''
readme=f'''# Chroniken der Drachen – Das elfische Archiv

**Aktuelle Version: {version} · {edition}**  
**Offline-Paket: {files} Dateien**

{private}Inoffizielles D&D-Lern- und Kampagnenportal. Regelbasis 2024; ältere und Partnerinhalte sind zu prüfen. Keine Anmeldung oder Cloud-Synchronisierung erforderlich.

## Neu in Version {version}

{notes[0]['body']}

## Funktionen

- Lernakademie mit {stats['lessons']} Lektionen, Übungen und Prüfung; Charaktertest mit 120 Fragen im Pool; Charakterverwaltung auf D&D Beyond.
- Durchsuchbares Lexikon, Filter, Merkliste und Verlauf, Würfelwerkstatt, Spielhilfen und Rechner, Gruppenkasse und Sitzungstagebuch.
- Lokale Datenspeicherung, Gesamtsicherung und Offline-Paket mit Update-Hinweis auf der Startseite.
{sl_details}
## Lexikonbestand

**{stats['total']} Einträge**, davon {stats['regular']} regulär sichtbar und {stats['conditional']} Optionen mit ausstehender Kampagnenfreigabe. {stats['reference']} SRD-Referenzprofile. Quellenabgleich ist keine vollständige redaktionelle Prüfung.

| Kategorie | Gesamt | Regulär | SRD-Profile |
|---|---:|---:|---:|
{rows}

## Installation und Update

1. In der bisherigen Version unter Archiv → Einstellungen & Sicherung eine Gesamtsicherung exportieren. Alte Version behalten.
2. ZIP vollständig in einen **neuen Ordner** entpacken; nicht über die alte Version kopieren.
3. Terminal im Projektordner: `python3 scripts/check-pwa.py` (macOS) oder `py scripts/check-pwa.py` (Windows). Erwartet: {files}/{files} Dateien.
4. Alten Webserver mit Strg+C beenden; `python3 scripts/serve.py` bzw. `py scripts/serve.py` ausführen.
5. http://127.0.0.1:{port}/#app öffnen. Unter Archiv → App & Offline nach Updates suchen, wartendes Update übernehmen und Version {version} sowie {files}/{files} Dateien prüfen. Keine Browserdaten löschen.

Bei gleicher Origin (Protokoll, Host, Port) bleiben lokale Daten erhalten. Beim Domainwechsel vorher exportieren und anschließend importieren. Das Offline-Paket neu installieren. Bei Prüfsummenfehlern zunächst Original-ZIP frisch entpacken.

## Entwicklung und Veröffentlichung

Für den Build sind Python 3 und Node.js 20+ erforderlich; die ausgelieferte Website benötigt kein Node.js. Die zentrale Versionsnummer steht in `index.html` (`chroniken-release`). Neue Release-Notiz an erster Stelle in `scripts/release-notes.json` ergänzen. `python3 scripts/build-pwa.py` erstellt Offline-Paket, README und CHANGELOG. `python3 scripts/build-docs.py --check` prüft die Dokumentation, ohne sie zu ändern. `python3 scripts/check-pwa.py` prüft die Offline-Dateien. Alle `tests/*.test.js` einzeln mit Node.js ausführen.

'''+('Die private Fassung niemals in ein öffentliches Repository kopieren.\n' if sl else 'Für GitHub Pages die Inhalte des entpackten Spielerordners ins vorgesehene Repository-Verzeichnis kopieren, einschließlich README.md und CHANGELOG.md. Geänderte, neue und entfernte Dateien committen und pushen. Die öffentliche URL möglichst beibehalten.\n')+'''
## Lizenz und Quellen

This work includes material from the System Reference Document 5.2.1 (“SRD 5.2.1”) by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.

Eigene deutsche Kurzfassungen und Beispiele, ausgewählte Werte mit Quellenabschnitt. Nicht sämtliche Regeln und Sonderfälle sind abgedeckt. Andere Einträge sind Kurzorientierungen; fehlende Werte sind keine Nullwerte.

## Änderungsprotokoll und Roadmap

Das vollständige [Änderungsprotokoll](CHANGELOG.md) enthält auch ältere Versionen. Nächster Schwerpunkt: weitere fachliche Vervollständigung und Stabilitätsprüfung vor 1.1. Danach Weltenarchiv, Karte, Fraktionen, Chronik, Backend und später KI. Keine automatische Kampagnenfreigabe.
'''
for name,content in [('README.md',readme),('CHANGELOG.md',changelog)]:
    path=root/name
    if '--check' in sys.argv:
        if not path.exists() or path.read_text(encoding='utf-8')!=content:sys.exit(f'{name} ist veraltet. Build ausführen.')
    else:path.write_text(content,encoding='utf-8')
print(f'Dokumentation {version}: {stats["total"]} Einträge, {files} Offline-Dateien, {edition}.')

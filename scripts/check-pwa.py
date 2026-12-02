#!/usr/bin/env python3
"""Read-only verification of the released offline package. Python 3, no dependencies."""
from pathlib import Path
import hashlib, json, re, sys
root = Path(__file__).resolve().parent.parent
try:
    source = (root / 'sw.js').read_text(encoding='utf-8')
    match = re.search(r'const FILES = (\{.*?\});', source, re.S)
    files = json.loads(match.group(1))
    release = json.loads(re.search(r'const RELEASE = ("[^"]+");', source).group(1))
    html_release = re.search(r'<meta name="chroniken-release" content="([0-9]+(?:\.[0-9]+)+)">', (root/'index.html').read_text(encoding='utf-8')).group(1)
    if release != html_release:
        sys.exit(f'Versionskonflikt: HTML {html_release}, Offline-Paket {release}')
except (OSError, ValueError, AttributeError) as err:
    sys.exit(f'Prüfsummenliste konnte nicht gelesen werden: {err}')
errors = []
for name, expected in files.items():
    file = root / name
    if not file.is_file():
        errors.append(f'FEHLT: {name}')
    elif hashlib.sha256(file.read_bytes()).hexdigest() != expected:
        errors.append(f'ABWEICHUNG: {name}')
for error in errors:
    print(error)
print(f'{len(files)-len(errors)}/{len(files)} Dateien stimmen mit dem Offline-Paket überein.')
if errors:
    print('Original-ZIP frisch entpacken; Prüfsummen nicht blind neu erzeugen.')
    sys.exit(1)

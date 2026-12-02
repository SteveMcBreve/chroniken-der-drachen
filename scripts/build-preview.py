#!/usr/bin/env python3
"""Generate a single-file preview. Service workers are intentionally unavailable in it."""
from pathlib import Path
import base64,mimetypes,re,sys
root=Path(__file__).resolve().parent.parent
s=(root/'index.html').read_text(encoding='utf-8')
version=re.search(r'<meta name="chroniken-release" content="([0-9]+(?:\.[0-9]+)+)">',s).group(1)
s=re.sub(r'<link rel="manifest"[^>]+>','',s)
s=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>\n'+(root/m[1]).read_text(encoding='utf-8').replace('../assets/','assets/')+'\n</style>',s)
s=re.sub(r'<script defer src="([^"]+)"></script>',lambda m:'<script>\n'+(root/m[1]).read_text(encoding='utf-8').replace('</script','<\\/script')+'\n</script>',s)
for p in sorted((root/'assets').rglob('*'),key=lambda p:-len(p.as_posix())):
    if p.is_file():
        uri='data:'+ (mimetypes.guess_type(p.name)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
        s=s.replace(p.relative_to(root).as_posix(),uri)
# Inline defer scripts are moved to the end of body so elements exist when executed.
scripts=re.findall(r'<script>\n.*?</script>',s,re.S)
s=re.sub(r'<script>\n.*?</script>','',s,flags=re.S)
s=s.replace('</body>','\n'+'\n'.join(scripts)+'\n</body>')
Path(sys.argv[1] if len(sys.argv)>1 else root.parent/f'Chroniken-der-Drachen-v{version}.html').write_text(s,encoding='utf-8')

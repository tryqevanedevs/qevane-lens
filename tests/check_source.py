from pathlib import Path
from html.parser import HTMLParser
import sys

root = Path(__file__).resolve().parents[1]
class LocalAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.missing = []
    def handle_starttag(self, tag, attrs):
        for key, val in attrs:
            if key not in ('src', 'href') or not val or val.startswith(('#', '/', 'https:', 'http:', 'data:', 'mailto:', 'javascript:')):
                continue
            target = val.split('?')[0].split('#')[0]
            if target and not (root / target).exists():
                self.missing.append(target)

p = LocalAssets()
p.feed((root / 'index.html').read_text(encoding='utf-8'))
if p.missing:
    sys.exit('Missing assets: ' + ', '.join(p.missing))
for name in ('app.js', 'style.css', 'assets/background.webp', 'assets/logo.png'):
    assert (root / name).stat().st_size > 0, name
print('Static source checks passed')

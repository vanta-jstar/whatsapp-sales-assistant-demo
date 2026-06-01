from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
index = ROOT / "index.html"
css = ROOT / "styles.css"
js = ROOT / "app.js"

required_files = [index, css, js, ROOT / "README.md"]
missing = [str(path.name) for path in required_files if not path.exists()]
if missing:
    raise SystemExit(f"Missing files: {', '.join(missing)}")

html = index.read_text(encoding="utf-8")
css_text = css.read_text(encoding="utf-8")
js_text = js.read_text(encoding="utf-8")

required_text = [
    "WhatsApp Sales Assistant Setup",
    "₦15,000",
    "Food vendor",
    "Thrift/Fashion",
    "Beauty/Service",
    "Client onboarding",
    "WhatsApp DM",
    "Instagram DM",
    "Facebook post/comment",
    "script src=\"app.js\"",
    "link rel=\"stylesheet\" href=\"styles.css\"",
]

for text in required_text:
    if text not in html:
        raise SystemExit(f"Required text not found in index.html: {text}")

for flow_key in ["food", "fashion", "beauty"]:
    if f"{flow_key}:" not in js_text:
        raise SystemExit(f"Missing JS flow: {flow_key}")

for selector in [".hero", ".chat-panel", "@media (min-width: 760px)"]:
    if selector not in css_text:
        raise SystemExit(f"Missing CSS selector: {selector}")

class LinkScriptParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stylesheets = []
        self.scripts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.stylesheets.append(attrs.get("href"))
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs.get("src"))

parser = LinkScriptParser()
parser.feed(html)
for asset in parser.stylesheets + parser.scripts:
    if not (ROOT / asset).exists():
        raise SystemExit(f"Referenced asset missing: {asset}")

print("SMOKE TEST PASSED")
print(f"Verified {len(required_text)} required page markers, 3 demo flows, and local asset references.")

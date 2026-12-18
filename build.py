"""Rebuild the portable VANDEE demo from the editable files using Python 3."""
from pathlib import Path
from base64 import b64encode
import re
import json

root = Path(__file__).resolve().parent
assets = root / "assets"


def data(path, content_type):
    return "data:" + content_type + ";base64," + b64encode(path.read_bytes()).decode()


def text(name):
    return (assets / name).read_text(encoding="utf8")


def links(source):
    return re.sub(r'href="(index|design-system|credits)\.html', r'href="?page=\1', source)


pages = {}
for key in ("index", "design-system", "credits"):
    original = (root / (key + ".html")).read_text(encoding="utf8")
    body = links(original.split("<body>")[1].split("</body>")[0])
    pages[key] = {
        "title": re.search(r"<title>(.*?)</title>", original)[1].replace("&amp;", "&"),
        "content": re.sub(r'src="assets/images/(.+?)\.jpg"', r'data-photo="\1"', body),
        "styles": text("shop.css" if key == "index" else "guide.css"),
    }

css = re.sub(r'url\([\'"]?(fonts/[^)]*?\.woff2)[\'"]?\)',
             lambda m: "url(" + data(assets / m[1], "font/woff2") + ")", text("system.css"))
images = {p.stem: data(p, "image/jpeg") for p in sorted((assets / "images").glob("*.jpg"))}
licenses = "\n".join(p.read_text() for p in sorted((assets / "fonts").glob("*.txt")))
shared = links(text("system.js")).replace("'index.html'", "'?page=index'").replace("assets/images/${id}.jpg", "${photos[id]}")
bundle = """<!doctype html><html lang="th"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content=""><link rel="icon" href="assets/mark.svg"><title>VANDEE</title>
<style>""" + css + """</style></head><body>
<script>
const photos = """ + json.dumps(images) + """;
const views = """ + json.dumps(pages).replace("<",r"\u003c") + """;
const requested = new URLSearchParams(location.search).get('page');
const active = Object.hasOwn(views,requested) ? requested : 'index';
const sheet = document.createElement('style');
sheet.textContent = views[active].styles;
document.head.append(sheet);
document.title = views[active].title;
document.body.insertAdjacentHTML('afterbegin', views[active].content);
document.querySelectorAll('[data-photo]').forEach(el => el.src=photos[el.dataset.photo]);
""" + shared + text("catalog.js") + """
if (active === 'index') {
""" + text("shop.js") + """
} else if (active === 'design-system') {
""" + text("guide.js") + """
}
</script>
<script type="text/plain" id="font-licences">""" + licenses + """</script></body></html>"""
bundle = bundle.replace("assets/mark.svg", data(assets / "mark.svg", "image/svg+xml"))
(root.parent / "VANDEE.html").write_text(bundle, encoding="utf8")

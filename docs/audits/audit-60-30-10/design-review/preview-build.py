"""Prepare a disposable copy of a public dist for local review."""
from pathlib import Path
import shutil
import sys

dist = Path(sys.argv[1])
review = dist / "__revisao"
review.mkdir(exist_ok=True)
shutil.copyfile(Path(__file__).with_name("preview.css"), review / "preview.css")

for pathname in ("index.html", "formacao/index.html"):
    page = dist / pathname
    html = page.read_text()
    stylesheet = '<link rel="stylesheet" href="/__revisao/preview.css">'
    if stylesheet not in html:
        page.write_text(html.replace("</head>", f"{stylesheet}\n</head>", 1))

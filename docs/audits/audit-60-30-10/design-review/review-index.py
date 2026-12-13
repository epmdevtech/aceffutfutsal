"""Publish the comparison index and selected evidence to the review copy."""
from pathlib import Path
import shutil
import sys

here = Path(__file__).resolve().parent
review = Path(sys.argv[1]) / "__revisao"
review.mkdir(exist_ok=True)
candidate = Path(sys.argv[2]) if len(sys.argv) > 2 else None
review_label = "Candidato implementado · revisão G5" if candidate else "Proposta para G1 e G2"
result_dir = candidate / "screenshots" if candidate else here / "screenshots"
as_is = review / "as-is"
to_be = review / "to-be"
for target, source in ((as_is, here.parent / "evidence/screenshots"),
                       (to_be, result_dir)):
    target.mkdir(exist_ok=True)
    for page in ("home", "formacao"):
        for file in source.glob(f"{page}-*.png"):
            shutil.copyfile(file, target / file.name)

comparisons = []
for route, name, slug in (("formacao", "Formação", "formacao"), ("", "Home", "home")):
    rows = []
    for width, height in ((360, 800), (390, 844), (768, 1024), (1440, 900), (1920, 1080)):
        cols = []
        for variant, caption in (("as-is", "AS-IS"), ("to-be", "Candidato" if candidate else "TO-BE")):
            file = f"{variant}/{slug}-{width}"
            cols.append(f'''<figure>
              <figcaption>{caption}</figcaption>
              <a href="{file}-inicio.png"><img src="{file}-inicio.png" loading="lazy"
                alt="{name} {caption} em {width} px" width="{width}" height="{height}"></a>
              <a href="{file}-pagina.png">Página inteira {caption}</a>
            </figure>''')
        opened = " open" if width == (390 if route else 768) else ""
        rows.append(f'<details{opened}><summary>{width} × {height}</summary><div class="pair">{"".join(cols)}</div></details>')
    comparisons.append(f'<section><h2>{name}</h2><p><a href="/{route}">Abrir prévia interativa</a></p>{"".join(rows)}</section>')

(review / "index.html").write_text(f'''<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Aceffut · Revisão de design</title>
<style>
*{{box-sizing:border-box}} body{{margin:0;color:#252122;background:#fff;font:1rem/1.55 system-ui,sans-serif}}
header{{background:#790e20;color:#fff}} header div,main{{max-width:1200px;margin:auto;padding:1.5rem}}
h1,h2{{line-height:1.15}} section+section{{margin-top:3rem}} a{{color:#700c12}}
details{{border-top:1px solid #e4dcdd;padding:.75rem 0}} summary{{cursor:pointer;font-weight:700}}
.pair{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}}
figure{{margin:1rem 0 0}} figcaption{{font-weight:700}} img{{width:100%;height:auto;border:1px solid #e4dcdd}}
:focus-visible{{outline:2px solid #700c12;outline-offset:3px}}
</style>
<header><div><h1>Aceffut · Revisão de design</h1><p>Formação e CTA da Home · {review_label}</p></div></header>
<main><p>Compare as duas versões por largura. Abra a prévia interativa para testar os controles no navegador.</p>
{"".join(comparisons)}</main>
</html>
''')

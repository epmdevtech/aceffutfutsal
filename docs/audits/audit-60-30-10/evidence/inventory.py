"""Run from any directory, with the audit under docs/audits."""
import re,csv
from pathlib import Path
from PIL import Image
e=Path(__file__).resolve().parent
root=e.parents[3]
out=e/'measurements'
patterns={
 'literal':r'#[0-9a-fA-F]{3,8}\b|(?:rgba?|hsla?|oklch|color-mix)\(|\b(?:transparent|currentColor|white|black)\b',
 'token':r'--[\w-]+',
 'util':r'\b(?:[\w-]+:)*(?:bg|border|text|ring|outline|fill|stroke|shadow|placeholder|decoration)-[\w\[\]#/%.-]+',
 'style':r'style=|\b(?:fill|stroke)=|box-shadow:|background(?:-image)?:|outline:|opacity:|@media [^{]+'
}
with (out/'inventario.csv').open('w') as f:
 w=csv.writer(f);w.writerow(['tipo','arquivo','linha','ocorrencia'])
 for file in sorted([*(root/'src').rglob('*'),*(root/'public').rglob('*.svg'),root/'index.html']):
  if file.suffix not in ('.css','.tsx','.ts','.svg','.html'):continue
  for n,line in enumerate(file.read_text().splitlines(),1):
   for typ,pat in patterns.items():
    for m in re.finditer(pat,line):w.writerow([typ,file.relative_to(root),n,m.group().rstrip()])
with (out/'marca.csv').open('w') as f:
 w=csv.writer(f);w.writerow(['arquivo','RGB','pixels_opacos'])
 for file in sorted([*(root/'public/images/brand').glob('*'),*(root/'public/favicon').glob('*')]):
  im=Image.open(file).convert('RGBA')
  from collections import Counter
  for rgb,count in Counter((r,g,b) for r,g,b,a in im.getdata() if a>=250).most_common(8):
   w.writerow([file.relative_to(root),'#%02X%02X%02X'%rgb,count])

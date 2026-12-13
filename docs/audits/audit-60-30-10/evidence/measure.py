"""Estimate page composition on a systematic grid in CSS pixels."""
from pathlib import Path
import csv,json,colorsys,statistics
from functools import lru_cache
from collections import Counter,defaultdict
from PIL import Image
e=Path(__file__).resolve().parent
m=e/'measurements'
families=['branco','vermelho','dourado','neutros','outras']
@lru_cache(maxsize=65536)
def classify(pixel):
 r,g,b=pixel
 h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
 if min(pixel)>=224 and max(pixel)-min(pixel)<=26:return 0
 if (h*360<=18 or h*360>=335) and s>=.42 and v>=.10:return 1
 if 35<=h*360<=55 and s>=.34 and v>=.42:return 2
 if s<.42 or v<.10:return 3
 return 4
def sample(im,mask,offset):
 pix=im.load();bits=mask.load();all_=Counter();ui=Counter()
 for y in range(offset,im.height,8):
  for x in range(offset,im.width,8):
   c=classify(pix[x,y]);all_[c]+=1
   if not bits[x,y]:ui[c]+=1
 def pct(count):
  return [100*count[i]/sum(count.values()) for i in range(5)]
 return pct(all_),pct(ui),100*(1-sum(ui.values())/sum(all_.values()))
rows=[]
for d in json.loads((m/'dom.json').read_text()):
 name=d['name']; mask=Image.open(m/(name+'-mask.png'))
 for scope in ['inicio','pagina']:
  im=Image.open(e/'screenshots'/(name+'-'+scope+'.png')).convert('RGB')
  a,b,media=sample(im,mask,2);c,f,_=sample(im,mask,6)
  for kind,vals,check in [('total',a,c),('interface',b,f)]:
   rows.append([d['route'],d['width'],scope,kind,*[round(v,3) for v in vals],round(media,3),round(max(abs(x-y) for x,y in zip(vals,check)),3)])
with (m/'distribuicao.csv').open('w') as f:
 w=csv.writer(f);w.writerow(['rota','largura','recorte','denominador',*families,'midia_no_total','sensibilidade_pp']);w.writerows(rows)

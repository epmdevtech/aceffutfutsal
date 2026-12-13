from PIL import Image, ImageChops
import sys
im=Image.open(sys.argv[1]).convert('RGB')
r,g,b=im.split()
delta=ImageChops.subtract(g,ImageChops.lighter(r,b))
delta.point(lambda x: 255 if x>180 else 0).convert('1').save(sys.argv[2])

#!/usr/bin/env bash
# ark.sh ut.png kolumner bildhöjd a b c …  → lägger prov-bilder sida vid sida
cd "$(dirname "$0")/ut"; python - "$@" <<'P'
import sys
from PIL import Image
u,k,h,*n=sys.argv[1:]; k=int(k); h=int(h)
a=[Image.open(f+'.png').convert('RGB') for f in n]; a=[x.resize((int(x.width*h/x.height),h)) for x in a]
w=max(x.width for x in a); r=(len(a)+k-1)//k; o=Image.new('RGB',(w*k,h*r))
for i,x in enumerate(a): o.paste(x,(i%k*w,i//k*h))
o.save(u)
P

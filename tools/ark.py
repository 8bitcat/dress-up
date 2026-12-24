import sys,glob
from PIL import Image
ut,k,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
f=[x for m in sys.argv[4:] for x in sorted(glob.glob(m))]
ims=[Image.open(x).convert('RGB') for x in f]
ims=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in ims]
h=max(i.height for i in ims);s=Image.new('RGB',(w*k,h*-(-len(ims)//k)))
for n,i in enumerate(ims):s.paste(i,(n%k*w,n//k*h))
s.save(ut,quality=90)

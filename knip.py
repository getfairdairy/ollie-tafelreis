# python3 knip.py vel.png naam1,naam2,...  [max] -> public/art/naam.webp
import sys;from PIL import Image
f,names=sys.argv[1],sys.argv[2].split(',');mx=int(sys.argv[3]) if len(sys.argv)>3 else 300
m=Image.open(f).convert('RGBA');W,H=m.size;a=m.getchannel('A').point(lambda v:255 if v>24 else 0)
def cut(img,vert,mid,span):
    best=None
    for p in range(int(mid-span),int(mid+span)):
        s=img.crop((p,0,p+1,img.height) if vert else (0,p,img.width,p+1)).histogram()[255]
        k=(s,abs(p-mid))
        if best is None or k<best[0]:best=(k,p)
    if best[0][0]:print('LET OP: geen lege strook bij',mid,best)
    return best[1]
y=cut(a,False,H/2,H*.12);i=0
for t,b in((0,y),(y,H)):
    r=a.crop((0,t,W,b));xs=[0,cut(r,True,W/3,W*.09),cut(r,True,2*W/3,W*.09),W]
    for c in range(3):
        box=(xs[c],t,xs[c+1],b);bb=a.crop(box).getbbox();o=m.crop(box).crop(bb)
        o.thumbnail((mx,mx),Image.LANCZOS);o.save(f'public/art/{names[i]}.webp',quality=86,method=6);print(names[i],o.size);i+=1

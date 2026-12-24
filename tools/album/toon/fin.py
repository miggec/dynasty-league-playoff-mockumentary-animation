from PIL import Image, ImageFilter
import glob,os
t=0
for f in glob.glob('raw/*.png'):
    o='fin/'+os.path.basename(f)[:-4]+'.webp'; Image.open(f).resize((480,576),Image.LANCZOS).save(o,quality=78,method=6); t+=os.path.getsize(o)
print(t//1024,'KB'); a=Image.open('team.png').convert('RGBA'); a=a.resize((1800,round(a.height*1800/a.width)),Image.LANCZOS); al=a.split()[3].point(lambda v:255 if v>90 else 0)
d=al
for _ in range(2): d=d.filter(ImageFilter.MaxFilter(13))
d=d.filter(ImageFilter.GaussianBlur(3)).point(lambda v:max(0,min(255,(v-110)*6)))
o=Image.new('RGBA',a.size,(255,255,255,0)); o.putalpha(d); o=Image.alpha_composite(o,a); o=o.crop(o.getbbox()); o.save('fin/team.webp',quality=86,method=6); print(o.size,os.path.getsize('fin/team.webp')//1024); b=Image.new('RGB',o.size,'#e4412b'); b.paste(o,(0,0),o); b.save('t.png')

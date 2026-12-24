import sys
sys.path.append('/Users/AdamMiller/Library/Python/3.9/lib/python/site-packages')
import os, glob
from PIL import Image, ImageDraw
def main(d):
    files=sorted(glob.glob(os.path.join(d,'[0-9][0-9][0-9].jpg')))
    info=[]
    per=15; cols=5; cell=300
    for s in range(0,len(files),per):
        chunk=files[s:s+per]
        rows=(len(chunk)+cols-1)//cols
        sheet=Image.new('RGB',(cols*cell,rows*cell),(20,20,20))
        dr=ImageDraw.Draw(sheet)
        for k,f in enumerate(chunk):
            try:
                im=Image.open(f); im.load(); w,h=im.size
                info.append((os.path.basename(f),w,h))
                im=im.convert('RGB'); im.thumbnail((cell-8,cell-8))
                x=(k%cols)*cell+(cell-im.width)//2; y=(k//cols)*cell+(cell-im.height)//2
                sheet.paste(im,(x,y))
            except Exception as e:
                info.append((os.path.basename(f),0,0))
            x0=(k%cols)*cell; y0=(k//cols)*cell
            dr.rectangle([x0,y0,x0+62,y0+26],fill=(0,0,0)); dr.text((x0+6,y0+6),os.path.basename(f)[:3],fill=(255,255,0))
        sheet.save(os.path.join(d,f'_sheet{s//per+1}.jpg'),quality=80)
    return info
for d in sys.argv[1:]:
    info=main(d)
    sizes=[w for _,w,_ in info]
    print(os.path.basename(os.path.dirname(os.path.dirname(d))), len(info), 'min w',min(sizes), 'median w', sorted(sizes)[len(sizes)//2])

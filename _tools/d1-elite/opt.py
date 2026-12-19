# Shrink heavy photos in a site img folder without changing names or shapes.
import sys, os, glob
from PIL import Image
D = sys.argv[1]
saved = 0
for f in sorted(glob.glob(D + '/img/**/*.jpg', recursive=True)):
    if '/store/' in f or '/alumni/' in f or '/staff/' in f or 'headshots' in f or f.endswith('og.jpg'): continue
    kb = os.path.getsize(f) // 1024
    im = Image.open(f); w, h = im.size
    if kb < 170 and w <= 1280: continue
    im = im.convert('RGB')
    if w > 1280: im = im.resize((1280, round(1280 * h / w)), Image.LANCZOS)
    tmp = f + '.tmp'
    im.save(tmp, 'JPEG', quality=80, optimize=True, progressive=True)
    nk = os.path.getsize(tmp) // 1024
    if nk < kb * 0.9:
        os.replace(tmp, f); saved += kb - nk; print('%-34s %4d -> %4d KB  %s -> %s' % (os.path.basename(f), kb, nk, (w, h), im.size))
    else:
        os.remove(tmp)
print('saved', saved, 'KB')

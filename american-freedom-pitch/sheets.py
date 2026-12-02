# usage: python3 sheets.py PDF OUTPREFIX [pages per sheet=6] [first page] [last page]
import sys, fitz
from PIL import Image
doc = fitz.open(sys.argv[1]); pre = sys.argv[2]
per = int(sys.argv[3]) if len(sys.argv) > 3 else 6
a = int(sys.argv[4]) - 1 if len(sys.argv) > 4 else 0
b = int(sys.argv[5]) if len(sys.argv) > 5 else len(doc)
cols = 3 if per > 4 else per
pages = list(range(a, b))
for s in range(0, len(pages), per):
    chunk = pages[s:s + per]
    ims = []
    for i in chunk:
        pix = doc[i].get_pixmap(dpi=70 if per > 4 else 110)
        ims.append(Image.frombytes("RGB", (pix.width, pix.height), pix.samples))
    w, h = ims[0].size
    rows = (len(ims) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (w + 10) + 10, rows * (h + 10) + 10), "#888")
    for k, im in enumerate(ims):
        sheet.paste(im, (10 + (k % cols) * (w + 10), 10 + (k // cols) * (h + 10)))
    out = f"{pre}-{chunk[0] + 1}.jpg"
    sheet.save(out, quality=85); print(out, sheet.size)

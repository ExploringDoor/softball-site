# usage: python3 stitch.py NAME  -> joins img/NAME-t0.jpg, -t1, -t2 (800 wide each) into img/NAME.jpg (2400 wide)
import sys
from PIL import Image
n = sys.argv[1]
ts = [Image.open(f"img/{n}-t{i}.jpg").convert("RGB") for i in range(3)]
h = min(t.height for t in ts)
out = Image.new("RGB", (800 * 3, h), "white")
for i, t in enumerate(ts):
    out.paste(t.crop((0, 0, 800, h)), (800 * i, 0))
out.save(f"img/{n}.jpg", quality=90)
print(n, out.size)

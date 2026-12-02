#!/bin/bash
# usage: bash save.sh NAME  -> copies the newest in-app browser screenshot to img/NAME.jpg and prints its size
D=/Users/AdamMiller/.claude/projects/-Users-AdamMiller-Desktop-softball-site--claude-worktrees-american-freedom-softball-redesign-238a80/3949c7c3-ead0-442f-832e-722ba45c1455
HERE=/Users/AdamMiller/Desktop/softball-site/.claude/worktrees/american-freedom-softball-redesign-238a80/american-freedom-pitch
python3 - "$D" "$HERE/img/$1.jpg" <<'PY'
import glob, os, sys, shutil
from PIL import Image
fs = glob.glob(sys.argv[1] + '/**/mcp-Claude_Browser-blob-*', recursive=True)
f = max(fs, key=os.path.getmtime)
shutil.copy(f, sys.argv[2])
print(os.path.basename(sys.argv[2]), Image.open(sys.argv[2]).size, 'from', os.path.basename(f))
PY

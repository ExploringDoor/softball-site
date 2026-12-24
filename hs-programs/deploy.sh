#!/bin/bash
# Put one sample site online (hidden from search). Usage: bash deploy.sh <slug> <vercel-project-name>
# Builds into a scratch folder, adds the analytics tag, links the Vercel project, deploys, checks a deep link.
set -u
SLUG="$1"; NAME="$2"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="${TMPDIR_DEPLOY:-/private/tmp/claude-501/s/965056066532/scratchpad/deploy}/$NAME"
V=$(ls -t ~/.npm/_npx/*/node_modules/.bin/vercel | head -1)
cd "$HERE/$SLUG" || exit 1
rm -rf "$OUT"; mkdir -p "$OUT"
node ../node_modules/vite/bin/vite.js build --outDir "$OUT" --emptyOutDir 2>&1 | tail -2 || exit 1
test -f "$OUT/index.html" || { echo "BUILD FAILED"; exit 1; }
cp vercel.json "$OUT/"
python3 - "$OUT/index.html" <<'PY'
import sys
p=sys.argv[1]; s=open(p).read()
if '/_vercel/insights/script.js' not in s:
    s=s.replace('</head>','<script defer src="/_vercel/insights/script.js"></script></head>')
assert 'noindex' in s, 'noindex meta missing'
open(p,'w').write(s)
PY
cd "$OUT" || exit 1
"$V" project add "$NAME" >/dev/null 2>&1
"$V" link --yes --project "$NAME" >/dev/null 2>&1
rm -f .env.local
"$V" deploy --prod --yes 2>&1 | grep -E '"productionUrl"|"readyState"|rror' | head -4
rm -f .env.local
python3 - <<'PY'
import json,os,urllib.request
pj=json.load(open('.vercel/project.json'))
tok=json.load(open(os.path.expanduser('~/Library/Application Support/com.vercel.cli/auth.json')))['token']
req=urllib.request.Request(f"https://api.vercel.com/v1/web/insights/toggle?projectId={pj['projectId']}&teamId={pj['orgId']}",data=b'{"value":true}',method='POST',headers={'Authorization':'Bearer '+tok,'Content-Type':'application/json'})
try:
    print('analytics toggle', urllib.request.urlopen(req,timeout=30).status)
except Exception as e:
    print('analytics toggle failed', str(e)[:80])
PY
sleep 3
for path in "" "championships" "stats"; do curl -s -o /dev/null -D - "https://$NAME.vercel.app/$path" | grep -i -E "^HTTP|x-robots" | tr '\r\n' '  '; echo " /$path"; done

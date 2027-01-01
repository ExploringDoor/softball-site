#!/bin/bash
# Put one sample site online, hidden from search engines.
#   bash deploy2.sh <slug> <vercel-project-name>
# Refuses to go up if the scrub finds anything, if the noindex tag is missing, or if the link
# preview points at the wrong address. Builds into a scratch folder, never into the repo.
set -u
SLUG="${1:?slug}"; NAME="${2:?project name}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SCRATCH="${DEPLOY_TMP:?set DEPLOY_TMP to a scratch folder}"
OUT="$SCRATCH/$NAME"
V="$(ls -t "$HOME"/.npm/_npx/*/node_modules/.bin/vercel | head -1)"
[ -x "$V" ] || { echo "vercel command not found"; exit 1; }
bash "$HERE/scrub2.sh" "$SLUG" || { echo "STOPPED: scrub is not clean"; exit 1; }
rm -rf "$OUT"; mkdir -p "$OUT"
cd "$HERE/$SLUG" || exit 1
node ../node_modules/vite/bin/vite.js build --outDir "$OUT" --emptyOutDir > "$SCRATCH/$NAME.log" 2>&1 || { tail -20 "$SCRATCH/$NAME.log"; echo "STOPPED: build failed"; exit 1; }
tail -2 "$SCRATCH/$NAME.log"
cp vercel.json "$OUT/"
python3 -I - "$OUT" "$NAME" <<'PY'
import os, re, sys
out, name = sys.argv[1], sys.argv[2]
p = os.path.join(out, 'index.html'); s = open(p).read()
bad = []
if 'noindex' not in s: bad.append('noindex tag missing')
if f'https://{name}.vercel.app/og.jpg' not in s: bad.append('og:image does not point at this site')
if not os.path.exists(os.path.join(out, 'og.jpg')): bad.append('og.jpg missing')
js = ''.join(open(os.path.join(r, f), errors='replace').read() for r, _, fs in os.walk(out) for f in fs if f.endswith('.js'))
if '__site' in js: bad.append('dev hooks are in the build')
if bad: print('STOPPED:', '; '.join(bad)); sys.exit(1)
if '/_vercel/insights/script.js' not in s:
    s = s.replace('</head>', '<script defer src="/_vercel/insights/script.js"></script></head>')
    open(p, 'w').write(s)
total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(out) for f in fs)
print(f'ready: {total / 1e6:.1f} MB')
PY
[ $? -eq 0 ] || exit 1
cd "$OUT" || exit 1
"$V" project add "$NAME" >/dev/null 2>&1
"$V" link --yes --project "$NAME" >/dev/null 2>&1
rm -f .env.local
"$V" deploy --prod --yes > "$SCRATCH/$NAME.deploy.log" 2>&1
rm -f .env.local
grep -E '"productionUrl"|"readyState"|rror' "$SCRATCH/$NAME.deploy.log" | head -4
python3 - <<'PY'
import json, os, urllib.request
pj = json.load(open('.vercel/project.json'))
tok = json.load(open(os.path.expanduser('~/Library/Application Support/com.vercel.cli/auth.json')))['token']
req = urllib.request.Request(f"https://api.vercel.com/v1/web/insights/toggle?projectId={pj['projectId']}&teamId={pj['orgId']}", data=b'{"value":true}', method='POST', headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
try:
    print('analytics', urllib.request.urlopen(req, timeout=30).status)
except Exception as e:
    print('analytics failed', str(e)[:80])
PY
sleep 4
for path in "" championships roster stats og.jpg; do
  printf '%s ' "/$path"; curl -s -o /dev/null -D - "https://$NAME.vercel.app/$path" | tr -d '\r' | grep -i -E '^HTTP|^x-robots|^content-type' | tr '\n' ' '; echo
done
rm -rf "$OUT"

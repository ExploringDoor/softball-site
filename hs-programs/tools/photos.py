#!/usr/bin/env python3
"""Picture tool for the program sites. Run it from hs-programs with:

  python3 -I tools/photos.py sheet <slug> <list.json> [--from 0] [--count 40] [--name pass1] [--skip host] [--only host]
      Looks at the pictures in a list and writes ONE numbered contact sheet to <slug>/_work/.
      The pictures themselves are never written to disk.

  python3 -I tools/photos.py save <slug> <picks.json>
      Saves only the shrunk copy of each pick into <slug>/public/. Originals never touch the disk.
      picks.json: [{ "url": "", "page": "", "out": "photos/2025-state-team.jpg", "max": 1400,
                     "crop": [left, top, right, bottom] as shares of the picture (optional),
                     "credit": "", "license": "", "who": "" }]
      Every save is written down in <slug>/research/photos-saved.json.

  python3 -I tools/photos.py list <slug>
      What is saved, how big, and anything that carries a photographer's name inside the file.

list.json may be research/photos.json as it is (it reads imageUrl or url).

Rules built in: robots.txt is read once per host and obeyed (rules for Claude-User, or the * rules);
the off limits hosts are refused; one request at a time with a pause; a host that answers with a
refusal is dropped for the rest of the run; location data and other metadata inside a picture are
removed; the client name is honest and generic.
"""
import fcntl, io, json, os, re, subprocess, sys, tempfile, time
from urllib.parse import urlsplit, unquote

sys.path.append('/Users/AdamMiller/Library/Python/3.9/lib/python/site-packages')
from PIL import Image, ImageDraw, ImageFont, ImageOps  # noqa: E402

Image.MAX_IMAGE_PIXELS = 90_000_000
AGENT = 'program-site-photo-tool/1.0'
OFF_LIMITS = ('hendricken.com', '150.msjnet.edu',      # both show a bot check
              'nj.com', 'delawareonline.com', 'warriors-sports.com', 'cityofbasketballlove.com', 'instagram.com',
              'cdninstagram.com', 'fbcdn.net', 'facebook.com', 'twitter.com', 'x.com', 'twimg.com', 'maxpreps.com',
              'maxpreps.io', 'gettyimages.com', 'apimages.com', 'imagn.com', 'on3.com', '247sports.com', 'rivals.com')
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
robots, dropped, pages = {}, {}, {}


def in_turn(host):
    """One request at a time per host for every copy of this tool running on this Mac."""
    gap = 6.0 if host.endswith('wikimedia.org') else 1.2
    f = open(os.path.join(tempfile.gettempdir(), 'hs-photo-' + re.sub(r'[^a-z0-9.]', '_', host.lower()) + '.turn'), 'a+')
    fcntl.flock(f, fcntl.LOCK_EX)
    f.seek(0)
    try:
        wait = gap - (time.time() - float(f.read() or 0))
    except ValueError:
        wait = 0
    if 0 < wait <= gap:
        time.sleep(wait)
    f.seek(0); f.truncate(); f.write(str(time.time())); f.flush()
    f.close()


def curl(url, limit):
    """Bytes and status of one public address. Nothing is written to disk."""
    r = subprocess.run(['curl', '-sS', '-L', '--max-redirs', '5', '--max-time', '60', '--max-filesize', str(limit),
                        '-A', AGENT, '-w', '\n@@%{http_code} %{content_type}', '--', url], capture_output=True)
    body, _, tail = r.stdout.rpartition(b'\n@@')
    code, _, ctype = tail.decode('latin1').partition(' ')
    return body, int(code or 0), ctype.strip()


def rules_for(host, scheme):
    if host in robots:
        return robots[host]
    body, code, _ = curl(f'{scheme}://{host}/robots.txt', 2_000_000)
    groups, agents, open_group = [], [], True
    if code == 200:
        for raw in body.decode('utf8', 'replace').splitlines():
            line = raw.split('#')[0].strip()
            if ':' not in line:
                continue
            k, v = (x.strip() for x in line.split(':', 1))
            k = k.lower()
            if k == 'user-agent':
                if not open_group or not groups:
                    groups.append((set(), []))
                    open_group = True
                groups[-1][0].add(v.lower())
            elif k in ('allow', 'disallow') and groups:
                open_group = False
                if v:
                    groups[-1][1].append((k == 'allow', v))
            elif groups:
                open_group = False
    named = [r for names, rs in groups if 'claude-user' in names for r in rs]
    has_named = any('claude-user' in names for names, _ in groups)
    star = [r for names, rs in groups if '*' in names for r in rs]
    robots[host] = named if has_named else star
    return robots[host]


def allowed(url):
    p = urlsplit(url)
    if p.scheme == 'file':
        return True, ''
    host = p.netloc.lower()
    if any(host == h or host.endswith('.' + h) for h in OFF_LIMITS):
        return False, 'off limits host'
    if host in dropped:
        return False, dropped[host]
    path = unquote(p.path or '/') + (('?' + p.query) if p.query else '')
    best = None
    for allow, pat in rules_for(host, p.scheme):
        rx = '^' + re.escape(unquote(pat)).replace(r'\*', '.*').replace(r'\$', '$')
        if re.match(rx, path) and (best is None or len(pat) > best[1] or (len(pat) == best[1] and allow)):
            best = (allow, len(pat))
    return (True, '') if best is None or best[0] else (False, 'robots.txt says no')


def load(url):
    """(image, note). The picture is opened in memory only."""
    ok, why = allowed(url)
    if not ok:
        return None, why
    host = urlsplit(url).netloc
    in_turn(host)
    body, code, ctype = curl(url, 45_000_000)
    if code in (401, 403, 429, 503):
        dropped[host] = f'host answered {code}, left alone for this run' + (' (asked too often: try again in 15 minutes)' if code == 429 else '')
        return None, dropped[host]
    if code != 200 and not url.startswith('file:'):
        return None, f'answered {code}'
    try:
        im = Image.open(io.BytesIO(body))
        ex = im.getexif() or {}
        owner = ' / '.join(str(ex.get(t)).strip() for t in (315, 33432) if ex.get(t))
        im = ImageOps.exif_transpose(im)
        im.load()
        im.info['owner'] = owner
        return im, owner
    except Exception as e:
        if 'html' in (ctype or '').lower():       # a web page instead of a picture: often a bot check. Twice is enough
            pages[host] = pages.get(host, 0) + 1
            if pages[host] >= 2:
                dropped[host] = 'host answers with a web page (bot check?), left alone for this run'
        return None, f'not a picture ({ctype}, {len(body)} bytes, {str(e)[:60]})'


def url_of(row):
    return row.get('url') or row.get('imageUrl') or ''


def sheet(slug, path, start, count, name, skip='', only=''):
    rows = json.load(open(path))
    rows = rows if isinstance(rows, list) else rows.get('photos', [])
    todo = [(i, r) for i, r in enumerate(rows) if url_of(r) and not (skip and skip in url_of(r)) and only in url_of(r)][start:start + count]
    if not todo:
        print('nothing to show')
        return
    W, H, COLS = 300, 250, 6
    n = (len(todo) + COLS - 1) // COLS
    out = Image.new('RGB', (COLS * W, max(1, n) * (H + 34)), (24, 24, 28))
    d = ImageDraw.Draw(out)
    font = ImageFont.load_default()
    for k, (i, r) in enumerate(todo):
        x, y = (k % COLS) * W, (k // COLS) * (H + 34)
        im, note = load(url_of(r))
        if im is None:
            d.text((x + 8, y + 90), f'#{i} {note}'[:44], fill=(255, 150, 150), font=font)
            print(f'#{i} NO  {note}  {url_of(r)[:120]}')
            continue
        size = f'{im.width}x{im.height}'
        t = im.convert('RGBA')
        t.thumbnail((W - 8, H - 4))
        plate = Image.new('RGBA', t.size, (110, 110, 118, 255))
        plate.alpha_composite(t)
        out.paste(plate.convert('RGB'), (x + (W - t.width) // 2, y + (H - t.height) // 2))
        d.text((x + 6, y + H + 2), f'#{i} {size}', fill=(255, 226, 120), font=font)
        d.text((x + 6, y + H + 15), f"{r.get('kind', '')} {r.get('who') or r.get('what') or ''}"[:46].encode('latin1', 'replace').decode('latin1'), fill=(220, 220, 226), font=font)
        print(f"#{i} ok  {size}  {r.get('kind', '')}  {(r.get('who') or r.get('what') or '')[:60]}{'  INSIDE THE FILE: ' + note if note else ''}")
    os.makedirs(f'{HERE}/{slug}/_work', exist_ok=True)
    dest = f'{HERE}/{slug}/_work/sheet-{name}-{start:03d}.jpg'
    out.save(dest, quality=72)
    print('sheet:', dest, os.path.getsize(dest) // 1024, 'KB')


def save(slug, path):
    picks = json.load(open(path))
    logf = f'{HERE}/{slug}/research/photos-saved.json'
    log = json.load(open(logf)) if os.path.exists(logf) else []
    byout = {r['out']: r for r in log}
    good = 0
    for r in picks:
        out = r['out'].lstrip('/')
        if '..' in out or not re.match(r'^[\w./-]+\.(jpg|png|webp)$', out):
            print('BAD NAME', out)
            continue
        im, note = load(url_of(r))
        if im is None:
            print('NO  ', out, '|', note)
            continue
        if r.get('crop'):
            l, t, rr, b = r['crop']
            im = im.crop((round(l * im.width), round(t * im.height), round(rr * im.width), round(b * im.height)))
        cap = int(r.get('max', 1200))
        if max(im.size) > cap:
            im.thumbnail((cap, cap), Image.LANCZOS)
        dest = f'{HERE}/{slug}/public/{out}'
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        # A fresh picture: no location, camera or owner data goes along.
        if out.endswith('.jpg'):
            clean = Image.new('RGB', im.size, (255, 255, 255))
            rgba = im.convert('RGBA')
            clean.paste(rgba.convert('RGB'), mask=rgba.split()[3])
            clean.save(dest, quality=int(r.get('quality', 80)), optimize=True, progressive=True)
        else:
            clean = im.convert('RGBA')
            clean.info = {}
            clean.save(dest, **({'optimize': True} if out.endswith('.png') else {'quality': 84, 'method': 6}))
        kb = os.path.getsize(dest) // 1024
        byout[out] = {'out': out, 'w': clean.width, 'h': clean.height, 'kb': kb, 'url': url_of(r), 'page': r.get('page') or r.get('pageUrl', ''),
                      'credit': r.get('credit', ''), 'license': r.get('license', ''), 'who': r.get('who', ''), 'insideFile': note}
        good += 1
        print(f'ok   {out}  {clean.width}x{clean.height}  {kb} KB{"  INSIDE THE FILE: " + note if note else ""}')
    os.makedirs(os.path.dirname(logf), exist_ok=True)
    json.dump(sorted(byout.values(), key=lambda x: x['out']), open(logf, 'w'), indent=1, ensure_ascii=False)
    print(f'{good} of {len(picks)} saved. Whole folder: {sum(v["kb"] for v in byout.values()) // 1024} MB in {len(byout)} pictures.')


def show(slug):
    log = json.load(open(f'{HERE}/{slug}/research/photos-saved.json'))
    for r in log:
        there = os.path.exists(f"{HERE}/{slug}/public/{r['out']}")
        print(f"{'  ' if there else 'GONE '}{r['out']}  {r['w']}x{r['h']}  {r['kb']} KB  {r['who']}  {('NAME INSIDE: ' + r['insideFile']) if r.get('insideFile') else ''}")
    print(len(log), 'pictures,', sum(r['kb'] for r in log) // 1024, 'MB')


if __name__ == '__main__':
    a = sys.argv[1:]
    opt = lambda k, d: a[a.index(k) + 1] if k in a else d
    if len(a) >= 3 and a[0] == 'sheet':
        sheet(a[1], a[2], int(opt('--from', 0)), int(opt('--count', 40)), re.sub(r'\W', '', opt('--name', 'look')), opt('--skip', ''), opt('--only', ''))
    elif len(a) >= 3 and a[0] == 'save':
        save(a[1], a[2])
    elif len(a) >= 2 and a[0] == 'list':
        show(a[1])
    else:
        print(__doc__)

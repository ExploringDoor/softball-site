import http.server, json, os, re, urllib.parse
BASE="/Users/AdamMiller/Desktop/softball-site/.claude/worktrees/trusting-cartwright-e1ecb0/hs-programs"
PAGE=b"""<!doctype html><meta charset=utf-8><title>collector</title><body style="font:16px sans-serif;background:#111;color:#eee"><div id=s>starting</div><script>
(async()=>{const s=document.getElementById('s');let d;try{d=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch(e){s.textContent='bad hash';return}
let ok=0,bad=0;const caps=[];
for(const [i,src,alt,href] of d.items){try{const r=await fetch(src);const b=await r.blob();await fetch('/save?slug='+d.slug+'&sub='+(d.sub||'ig')+'&i='+i,{method:'POST',body:b});ok++;caps.push({i,alt,href,bytes:b.size})}catch(e){bad++;caps.push({i,alt,href,error:String(e)})}
s.textContent=d.slug+' saved '+ok+' failed '+bad+' of '+d.items.length}
await fetch('/caps?slug='+d.slug+'&sub='+(d.sub||'ig'),{method:'POST',body:JSON.stringify(caps)});s.textContent='DONE '+d.slug+' saved '+ok+' failed '+bad;document.title='DONE '+ok+'/'+bad})()
</script>"""
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        self.send_response(200); self.send_header('Content-Type','text/html'); self.end_headers(); self.wfile.write(PAGE)
    def do_POST(self):
        u=urllib.parse.urlparse(self.path); q=urllib.parse.parse_qs(u.query)
        slug=q.get('slug',[''])[0]
        if not re.fullmatch(r'[a-z0-9-]+',slug): self.send_response(400); self.end_headers(); return
        n=int(self.headers.get('Content-Length','0')); body=self.rfile.read(n)
        sub=q.get('sub',['ig'])[0]
        if sub not in ('ig','ig2','ig3'): sub='ig'
        d=os.path.join(BASE,slug,'_work',sub); os.makedirs(d,exist_ok=True)
        if u.path=='/save':
            i=int(q.get('i',['0'])[0]); open(os.path.join(d,f'{i:03d}.jpg'),'wb').write(body)
        elif u.path=='/caps':
            open(os.path.join(d,'captions.json'),'wb').write(body)
        self.send_response(200); self.end_headers(); self.wfile.write(b'ok')
http.server.ThreadingHTTPServer(('127.0.0.1',8399),H).serve_forever()

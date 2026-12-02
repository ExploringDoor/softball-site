/* Empire Basketball sample: things a coach posts from the Coach Desk on THIS device (localStorage).
   Loaded on every page right after data-more.js and before pages.js.
   - eh_titles: [{id, date, p:null, event, team, girls, photo?}]  -> merged into window.EYA.titles
   - eh_news:   [{id, d, p:null, k, h, t, photo?}]                  -> merged into window.EYA.news
   - eh_banner: {text, link, on}                                    -> gold bar under the header
   Photos are moved out of the items into window.EYA.localPhoto[key]; each item gets item.photoKey. */
(function () {
  var E = window.EYA; if (!E || E.__local) return; E.__local = 1;
  E.localPhoto = E.localPhoto || {};
  var ISO = /^\d{4}-\d{2}-\d{2}$/, IMG = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;

  function read(k, fb) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? fb : v; } catch (e) { return fb; } }
  function str(v, max) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max || 200); }
  /* put each local item in date order (newest first) without reshuffling the club's own list;
     on the same date the local item goes first */
  function merge(list, items, dk) {
    items.sort(function (a, b) { return a[dk] < b[dk] ? 1 : a[dk] > b[dk] ? -1 : 0; });
    for (var j = items.length - 1; j >= 0; j--) {
      var it = items[j], i = 0;
      while (i < list.length && list[i][dk] > it[dk]) i++;
      list.splice(i, 0, it);
    }
  }
  function photo(raw, key, it) { if (raw.photo && IMG.test(raw.photo)) { E.localPhoto[key] = raw.photo; it.photoKey = key; } }

  /* ---------- titles ---------- */
  if (Array.isArray(E.titles)) {
    var lt = [];
    read('eh_titles', []).forEach(function (r, i) {
      if (!r || !ISO.test(r.date) || !str(r.team) || !str(r.event)) return;
      var it = { date: r.date, p: null, event: str(r.event, 120), team: str(r.team, 60), girls: !!r.girls, local: true, id: str(r.id, 40) || ('lt' + i) };
      photo(r, 't_' + it.id, it); lt.push(it);
    });
    merge(E.titles, lt, 'date');
  }

  /* ---------- news ---------- */
  if (Array.isArray(E.news)) {
    var ln = [], kinds = E.newsKinds || {}, k0 = Object.keys(kinds)[0] || 'teams';
    read('eh_news', []).forEach(function (r, i) {
      if (!r || !ISO.test(r.d) || !str(r.h)) return;
      var it = { d: r.d, p: null, k: kinds[r.k] ? r.k : k0, h: str(r.h, 120), t: str(r.t, 600), local: true, id: str(r.id, 40) || ('ln' + i) };
      photo(r, 'n_' + it.id, it); ln.push(it);
    });
    merge(E.news, ln, 'd');
  }

  /* ---------- announcement bar ---------- */
  var b = read('eh_banner', null);
  E.banner = b && b.on && str(b.text) ? { text: str(b.text, 160), link: str(b.link, 300), on: true } : null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeLink(u) { u = str(u, 300); if (!u) return ''; if (/^https?:\/\//i.test(u)) return u; if (/^[a-z0-9][\w-]*\.html(#[\w-]*)?$/i.test(u) || /^#[\w-]+$/.test(u)) return u; return ''; }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'b' + (h >>> 0).toString(36); }
  var HIDE = 'eh_banner_hide';

  function css() {
    if (document.getElementById('ehl-css')) return;
    var s = document.createElement('style'); s.id = 'ehl-css';
    s.textContent =
      '.ehl-bar{background:var(--gold,#c9ab5b);color:#0b0a08;border-bottom:1px solid rgba(0,0,0,.25)}' +
      '.ehl-bar__in{display:flex;align-items:center;gap:12px;min-height:46px;padding-top:4px;padding-bottom:4px}' +
      '.ehl-bar p{margin:0;flex:1;min-width:0;font:700 15px/1.35 var(--body,system-ui,sans-serif);overflow-wrap:anywhere}' +
      '.ehl-bar a{color:#0b0a08;font-weight:800;text-underline-offset:3px;white-space:nowrap;display:inline-block;padding:6px 0}' +
      '.ehl-bar button{flex:none;width:44px;height:44px;margin-right:-10px;border:0;background:none;color:#0b0a08;font:900 22px/1 var(--disp,Impact,sans-serif);cursor:pointer}' +
      '.ehl-bar button:focus-visible{outline:2px solid #0b0a08;outline-offset:-4px}' +
      '.tcard__pic--none{display:grid;place-items:center;background:var(--floor,#14120e);border-bottom:1px solid var(--rule,rgba(233,220,186,.16))}' +
      '.tcard__pic--none span{font:900 clamp(34px,6vw,46px)/1 var(--disp,Impact,sans-serif);text-transform:uppercase;letter-spacing:.04em;color:var(--gold,#c9ab5b);padding:0 16px;text-align:center}' +
      '@media print{.ehl-bar{display:none}}';
    document.head.appendChild(s);
  }
  css();

  /* draw (or redraw) the bar; the Coach Desk calls this after saving so the change shows right away */
  function showBanner(bn) {
    var old = document.getElementById('ehl-bar'); if (old) old.remove();
    if (!bn || !bn.on || !str(bn.text)) return;
    var text = str(bn.text, 160), link = safeLink(bn.link), id = hash(text + '|' + link);
    try { if (sessionStorage.getItem(HIDE) === id) return; } catch (e) { }
    var hd = document.querySelector('.hd'); if (!hd) return;
    var bar = document.createElement('div'); bar.id = 'ehl-bar'; bar.className = 'ehl-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Announcement');
    bar.innerHTML = '<div class="wrap ehl-bar__in"><p>' + esc(text) + (link ? ' <a href="' + esc(link) + '"' + (/^https?:/i.test(link) ? ' target="_blank" rel="noopener"' : '') + '>See details</a>' : '') + '</p><button type="button" aria-label="Hide this announcement">X</button></div>';
    bar.querySelector('button').addEventListener('click', function () { try { sessionStorage.setItem(HIDE, id); } catch (e) { } bar.remove(); });
    hd.parentNode.insertBefore(bar, hd.nextSibling);
  }
  window.EYA_LOCAL = { showBanner: showBanner, safeLink: safeLink };

  function go() { showBanner(E.banner); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else setTimeout(go, 0);
})();

/* The club's own changes, put into the site's data BEFORE js/site.js draws the page.
   window.D1LIVE comes from /api/live (the saved changes). A change made on this phone a moment ago is kept in
   localStorage too, so the person who saved it sees it at once, before the few seconds of caching run out.

   doc.data: { "D1.coaches.#joe-fridrich.line": "new words", "D1.teams.#b7.roster": ["a", "b"] }
             a path into window.D1 or window.D1STORE. "#id" picks the list entry with that id.
   doc.text: words typed over text that is written in js/site.js itself. js/edit.js puts those on after the draw.
   doc.img:  { "hash of a picture's address as the site was built": "the new picture's address" }. js/edit.js swaps those after the draw.

   When someone signed in is changing a page, every word that comes from the data is wrapped in two unseen marks
   so js/edit.js can tell exactly which piece of data each word on the screen came from. */
(function () {
  'use strict';
  var LS = null, SS = null;
  try { LS = window.localStorage; SS = window.sessionStorage; LS.getItem('x'); } catch (e) { LS = SS = null; }
  function get(s, k) { try { return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function set(s, k, v) { try { if (s) { if (v == null) s.removeItem(k); else s.setItem(k, v); } } catch (e) {} }

  var doc = window.D1LIVE || null;
  try {
    var mine = JSON.parse(get(LS, 'd1e_doc') || 'null');
    if (mine && mine.at && (!doc || !doc.at || mine.at > doc.at)) doc = mine;
    else if (mine) set(LS, 'd1e_doc', null);
  } catch (e) {}
  doc = doc && typeof doc === 'object' ? doc : {};
  doc.data = doc.data && typeof doc.data === 'object' ? doc.data : {};
  doc.text = doc.text && typeof doc.text === 'object' ? doc.text : {};
  doc.img = doc.img && typeof doc.img === 'object' ? doc.img : {};

  var ROOTS = { D1: window.D1, D1STORE: window.D1STORE };
  var signedIn = !!get(LS, 'd1e_key');
  var editing = signedIn && get(SS, 'd1e_edit') === '1';

  /* If a saved change ever stops a page from drawing, the page loads once more without the changes. */
  var skip = doc.at && get(SS, 'd1e_skip') === doc.at;
  var drawn = false;
  window.addEventListener('error', function () {
    if (drawn) return;
    if (editing) { set(SS, 'd1e_edit', null); location.reload(); return; }
    if (skip || !doc.at || !Object.keys(doc.data).length) return;
    set(SS, 'd1e_skip', doc.at);
    location.reload();
  });
  window.addEventListener('DOMContentLoaded', function () { drawn = true; });

  function step(cur, seg) {
    if (cur == null || typeof cur !== 'object') return undefined;
    if (Array.isArray(cur)) {
      if (seg.charAt(0) === '#') { for (var i = 0; i < cur.length; i++) if (cur[i] && cur[i].id === seg.slice(1)) return i; return undefined; }
      return /^\d+$/.test(seg) && +seg < cur.length ? +seg : undefined;
    }
    return Object.prototype.hasOwnProperty.call(cur, seg) ? seg : undefined;
  }
  function put(path, val) {
    var a = path.split('.'), cur = ROOTS[a[0]], k;
    for (var i = 1; i < a.length - 1; i++) { k = step(cur, a[i]); if (k === undefined) return; cur = cur[k]; }
    k = step(cur, a[a.length - 1]);
    if (k === undefined) return;
    var old = cur[k];
    if (typeof old === 'string' && typeof val === 'string' && val) cur[k] = val;
    else if (Array.isArray(old) && Array.isArray(val) && old.every(isStr) && val.every(isStr)) cur[k] = val.slice();
  }
  function isStr(x) { return typeof x === 'string'; }
  if (!skip) Object.keys(doc.data).forEach(function (p) { try { put(p, doc.data[p]); } catch (e) {} });

  /* ---------- the marks, only while someone signed in is changing a page ---------- */
  /* Words the pages use to decide things, or that are addresses and file names. These are never marked. */
  var NEVER = { id: 1, g: 1, level: 1, mark: 1, block: 1, gym: 1, photo: 1, f: 1, url: 1, instagram: 1, facebook: 1, gearStore: 1, currentSite: 1,
    who: 1, coaches: 1, grades: 1, shirts: 1, asOf: 1, fee: 1 };
  /* Lists of plain lines that can grow and shrink. Every other list keeps its length. */
  var LISTS = { roster: 1, covers: 1, notCovered: 1 };
  var marks = [];           /* marks[n] = { path, was }   or for one line of a list { path, at, was } */
  var lists = {};           /* path of every list of plain lines (a roster) -> its lines as they are now */
  var S = '', M = '', E = '';
  function enc(n) { return String(n).replace(/\d/g, function (d) { return String.fromCharCode(0xE010 + (+d)); }); }
  function wrap(s, m) { marks.push(m); return S + enc(marks.length - 1) + M + s + E; }
  function walk(o, path, key) {
    if (Array.isArray(o)) {
      if (LISTS[key] && o.length && o.every(isStr)) {
        lists[path] = o.slice();
        o.forEach(function (s, i) { o[i] = wrap(s, { path: path, at: i, was: s }); });
        return;
      }
      o.forEach(function (v, i) {
        var seg = v && typeof v === 'object' && typeof v.id === 'string' ? '#' + v.id : String(i);
        if (typeof v === 'string') o[i] = wrap(v, { path: path + '.' + seg, was: v });
        else walk(v, path + '.' + seg, '');
      });
      return;
    }
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach(function (k) {
      if (NEVER[k]) return;
      if (typeof o[k] === 'string') { if (o[k]) o[k] = wrap(o[k], { path: path + '.' + k, was: o[k] }); }
      else walk(o[k], path + '.' + k, k);
    });
  }
  if (editing) {
    try {
      walk(window.D1, 'D1', '');
      if (window.D1STORE) {
        var st = window.D1STORE;
        if (st.line) st.line = wrap(st.line, { path: 'D1STORE.line', was: st.line });
        (st.items || []).forEach(function (it) {
          ['name', 'text'].forEach(function (k) { if (it[k]) it[k] = wrap(it[k], { path: 'D1STORE.items.#' + it.id + '.' + k, was: it[k] }); });
        });
      }
    } catch (e) { editing = false; }
  }

  /* True when a saved change touches something the calendar files in cal/ were written from. js/site.js then leaves the calendar links out. */
  var calStale = !skip && Object.keys(doc.data).some(function (p) { return /^D1\.(blocks|gyms|tryouts\.sessions)\.|^D1\.teams\.[^.]+\.name$/.test(p); });

  window.D1E = { calStale: calStale, doc: doc, marks: marks, lists: lists, editing: editing, signedIn: signedIn, skipped: !!skip,
    get: get, set: set, LS: LS, SS: SS, S: S, M: M, E: E };
})();

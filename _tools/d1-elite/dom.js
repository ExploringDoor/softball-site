/* A small DOM, enough to run js/site.js in Node, click through the store, and watch what it stores or sends. Scratchpad only. */
'use strict';
const vm = require('vm');
const fs = require('fs');

const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link']);
function decode(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }
function encode(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

class El {
  constructor(tag, attrs, doc) { this.tag = tag; this.attrs = attrs || {}; this.children = []; this.parent = null; this.listeners = {}; this.doc = doc; this.style = {}; }
  get tagName() { return this.tag.toUpperCase(); }
  get parentNode() { return this.parent; }
  get hidden() { return 'hidden' in this.attrs; }
  set hidden(v) { if (v) this.attrs.hidden = ''; else delete this.attrs.hidden; }
  get className() { return this.attrs.class || ''; }
  set className(v) { this.attrs.class = v; }
  get id() { return this.attrs.id || ''; }
  get name() { return this.attrs.name || ''; }
  get type() { return this.attrs.type || (this.tag === 'input' ? 'text' : ''); }
  get classList() { const el = this; return {
    add(c) { const a = el.className.split(/\s+/).filter(Boolean); if (!a.includes(c)) a.push(c); el.className = a.join(' '); },
    remove(c) { el.className = el.className.split(/\s+/).filter(x => x && x !== c).join(' '); },
    contains(c) { return el.className.split(/\s+/).includes(c); } }; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  hasAttribute(k) { return k in this.attrs; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  removeAttribute(k) { delete this.attrs[k]; }
  /* form state */
  get value() {
    if (this.tag === 'select') { if (this._value !== undefined) return this._value; const o = this.querySelectorAll('option'); const s = o.find(x => 'selected' in x.attrs) || o[0]; return s ? (s.getAttribute('value') !== null ? s.getAttribute('value') : s.textContent) : ''; }
    return this._value !== undefined ? this._value : (this.attrs.value || '');
  }
  set value(v) { this._value = String(v); }
  get checked() { return this._checked !== undefined ? this._checked : 'checked' in this.attrs; }
  set checked(v) {
    if (v && this.type === 'radio' && this.doc) this.doc.body.querySelectorAll('input').forEach(o => { if (o !== this && o.type === 'radio' && o.name === this.name) o._checked = false; });
    this._checked = !!v;
  }
  /* events, with bubbling */
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  fire(t, init) {
    const ev = Object.assign({ type: t, target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } }, init || {});
    let n = this;
    while (n) { (n.listeners && n.listeners[t] || []).slice().forEach(fn => fn.call(n, ev)); n = n.parent; }
    return ev;
  }
  click() { this.fire('click'); }
  focus() { if (this.doc) this.doc.activeElement = this; }
  appendChild(c) { c.parent = this; this.children.push(c); return c; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(c => c !== this); }
  get textContent() { return this.children.map(c => typeof c === 'string' ? decode(c) : c.textContent).join(''); }
  set textContent(v) { this.children = [encode(v)]; }
  all() { const out = []; (function walk(n) { n.children.forEach(c => { if (typeof c !== 'string') { out.push(c); walk(c); } }); })(this); return out; }
  matches(comp) { /* compound: tag#id.class[attr][attr="v"] */
    const m = /^([a-zA-Z0-9]*)((?:[#.][\w-]+|\[[\w-]+(?:="[^"]*")?\])*)$/.exec(comp); if (!m) throw new Error('selector ' + comp);
    if (m[1] && m[1] !== this.tag) return false;
    return (m[2].match(/[#.][\w-]+|\[[\w-]+(?:="[^"]*")?\]/g) || []).every(x => {
      if (x[0] === '#') return this.id === x.slice(1);
      if (x[0] === '.') return this.classList.contains(x.slice(1));
      const a = /^\[([\w-]+)(?:="([^"]*)")?\]$/.exec(x);
      return a[2] === undefined ? a[1] in this.attrs : this.attrs[a[1]] === a[2];
    });
  }
  matchesSel(sel, scope) {
    return sel.split(',').some(one => {
      const parts = one.trim().split(/\s+/);
      if (!this.matches(parts[parts.length - 1])) return false;
      let k = parts.length - 2, a = this.parent;
      while (k >= 0 && a && a.matches) { if (a.matches(parts[k])) k--; if (a === scope) break; a = a.parent; }
      return k < 0;
    });
  }
  querySelectorAll(sel) { return this.all().filter(el => el.matchesSel(sel, this)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { let n = this; while (n && n.matchesSel) { if (n.matchesSel(sel, null)) return n; n = n.parent; } return null; }
  get outerHTML() { return '<' + this.tag + Object.keys(this.attrs).map(k => ' ' + k + (this.attrs[k] === '' ? '' : '="' + this.attrs[k] + '"')).join('') + '>' + (VOID.has(this.tag) ? '' : this.innerHTML + '</' + this.tag + '>'); }
  set innerHTML(html) { this.children = []; parseInto(this, String(html), this.doc); }
  get innerHTML() { return this.children.map(c => typeof c === 'string' ? c : c.outerHTML).join(''); }
}

function parseInto(root, html, doc) {
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^\s=>\/]+(?:="[^"]*")?)*)\s*(\/?)>/g;
  let cur = root, last = 0, m;
  while ((m = re.exec(html))) {
    if (m.index > last) cur.children.push(html.slice(last, m.index));
    last = re.lastIndex;
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) {
      if (cur === root) throw new Error('unbalanced </' + tag + '> near ' + html.slice(Math.max(0, m.index - 80), m.index + 20));
      if (cur.tag !== tag) throw new Error('mis-nested </' + tag + '>, open is <' + cur.tag + '> near ' + html.slice(Math.max(0, m.index - 80), m.index + 20));
      cur = cur.parent;
    } else {
      const attrs = {}; const ar = /([^\s=>\/]+)(?:="([^"]*)")?/g; let x;
      while ((x = ar.exec(m[3]))) attrs[x[1]] = x[2] === undefined ? '' : x[2];
      const el = new El(tag, attrs, doc); el.parent = cur; cur.children.push(el);
      if (!m[4] && !VOID.has(tag)) cur = el;
    }
  }
  if (last < html.length) cur.children.push(html.slice(last));
  if (cur !== root) throw new Error('unclosed <' + cur.tag + '>');
}

/* a Storage that remembers everything ever written to it */
function storage(name, log) {
  const data = {};
  return { data,
    getItem(k) { log.push([name, 'get', k]); return k in data ? data[k] : null; },
    setItem(k, v) { log.push([name, 'set', k, String(v)]); data[k] = String(v); },
    removeItem(k) { log.push([name, 'remove', k]); delete data[k]; },
    clear() { log.push([name, 'clear']); Object.keys(data).forEach(k => delete data[k]); },
    get length() { return Object.keys(data).length; }, key(i) { return Object.keys(data)[i] || null; } };
}

/* run the site for one page. opts: { dir, page, search, today, session (kept between pages), log, noStore, noSample, noSession } */
function run(opts) {
  const dir = opts.dir, log = opts.log || [];
  const doc = { title: '', activeElement: null, cookieWrites: [] };
  Object.defineProperty(doc, 'cookie', { get() { return ''; }, set(v) { doc.cookieWrites.push(v); log.push(['cookie', 'set', v]); } });
  const body = new El('body', { 'data-page': opts.page }, doc), app = new El('div', { id: 'app' }, doc);
  body.appendChild(app); doc.body = body;
  doc.getElementById = id => body.all().find(e => e.id === id) || null;
  doc.querySelector = s => body.querySelector(s); doc.querySelectorAll = s => body.querySelectorAll(s);
  doc.createElement = t => new El(t, {}, doc);
  const RealDate = Date, today = opts.today;
  const FakeDate = today ? class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(today[0], today[1] - 1, today[2], 12); } } : RealDate;
  const net = name => function () { log.push(['network', name, Array.from(arguments).map(String).join(' ')]); throw new Error('network call: ' + name); };
  const session = opts.session || storage('session', log), local = storage('local', log);
  const winL = {};
  const hist = [];
  const win = { history: { replaceState(a, b, u) { hist.push(String(u)); } }, matchMedia(q) { return { matches: !!opts.standalone && /standalone/.test(q) }; }, addEventListener(t, fn) { (winL[t] = winL[t] || []).push(fn); }, fetch: net('fetch'), XMLHttpRequest: net('XMLHttpRequest'), WebSocket: net('WebSocket'), EventSource: net('EventSource'), Image: net('Image'), open: net('window.open'), localStorage: local };
  if (opts.noSession) Object.defineProperty(win, 'sessionStorage', { get() { throw new Error('SecurityError: storage is off'); } });
  else win.sessionStorage = session;
  const location = { search: opts.search || '', href: 'http://localhost/' + opts.page + '.html' + (opts.search || '') };
  ['assign', 'replace', 'reload'].forEach(k => { location[k] = net('location.' + k); });
  const ctx = vm.createContext({ window: win, document: doc, location, URLSearchParams, navigator: Object.assign({ sendBeacon: net('sendBeacon'), serviceWorker: { register: net('serviceWorker.register') } }, opts.iosStandalone ? { standalone: true } : {}), caches: { open: net('caches.open') }, Date: FakeDate, console, Math, String, Number, Array, Object, JSON, parseInt, parseFloat, isNaN,
    fetch: win.fetch, XMLHttpRequest: win.XMLHttpRequest, WebSocket: win.WebSocket, EventSource: win.EventSource, Image: win.Image, localStorage: local, sessionStorage: opts.noSession ? undefined : session });
  vm.runInContext(fs.readFileSync(dir + '/js/data.js', 'utf8'), ctx);
  if (!opts.noSample) vm.runInContext(fs.readFileSync(dir + '/js/sample.js', 'utf8'), ctx);
  if (!opts.noStore && fs.existsSync(dir + '/js/store.js')) vm.runInContext(fs.readFileSync(dir + '/js/store.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(dir + '/js/site.js', 'utf8'), ctx);
  const r = { app, doc, win, body, log, session, local, hist, get html() { return app.innerHTML; } };
  r.$ = id => doc.getElementById(id);
  r.winFire = (t, ev) => (winL[t] || []).forEach(fn => fn(ev || {}));
  return r;
}
function text(html) { return decode(html.replace(/<svg[\s\S]*?<\/svg>/g, m => ' ' + (m.match(/<text[^>]*>([^<]*)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, '')).join(' ') + ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); }
module.exports = { run, text, El, decode, storage };

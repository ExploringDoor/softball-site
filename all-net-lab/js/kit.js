/* All Net Shooting Lab: the shared kit every tool page uses. Plain JavaScript, no libraries.
   No timers, no animation, no network calls: it sends nothing anywhere.
   Sample choices stay in this tab (sessionStorage). Only the five spot test keeps scores on this phone (localStorage).
   Reads window.LAB (js/data.js), window.LABX (js/data-tools.js) and, on the pages that load it, window.LABSAMPLE
   (js/data-sample.js). They are read when a helper runs, not when this file loads. Sets window.KIT.
   Script order on every page: data.js, data-tools.js, data-sample.js (book, pass, sample, team-rentals only),
   site.js, kit.js, then the page's own script. */
(function () {
  'use strict';
  var W = window, D = document;
  var KIT = { v: 1 };
  var hasOwn = Object.prototype.hasOwnProperty;
  var isArray = Array.isArray || function (a) { return Object.prototype.toString.call(a) === '[object Array]'; };

  function lab() { return W.LAB || { plans: {} }; }
  function labx() { return W.LABX || {}; }
  function sampleData() { return W.LABSAMPLE || null; }

  /* ---------- small helpers ---------- */

  function $(sel, root) { return (root || D).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || D).querySelectorAll(sel)); }

  /* a number from a number or a numeric string; anything else is NaN */
  function num(v) {
    if (typeof v === 'number') return v;
    if (typeof v === 'string' && v.trim() !== '') return Number(v);
    return NaN;
  }
  /* a whole number from a number or a string of up to 4 digits; anything else is NaN */
  function whole(v) {
    if (typeof v === 'number') return isFinite(v) && Math.floor(v) === v ? v : NaN;
    if (typeof v === 'string' && /^\d{1,4}$/.test(v)) return parseInt(v, 10);
    return NaN;
  }

  /* 7200 -> '7,200' */
  function fmt(n) {
    n = num(n);
    if (!isFinite(n)) return '';
    n = Math.round(n);
    var s = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return n < 0 ? '-' + s : s;
  }

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  /* money(115) -> '$115', money(14.375) -> '$14.38', money(25, true) -> '$25.00' */
  function cents100(n) { return Math.round(Math.abs(n) * 100 + 1e-6); }
  function money(n, two) {
    n = num(n);
    if (!isFinite(n)) return '';
    var c = cents100(n), dollars = Math.floor(c / 100), rest = c % 100;
    var tail = rest || two ? '.' + (rest < 10 ? '0' : '') + rest : '';
    return (n < 0 && c ? '-' : '') + '$' + fmt(dollars) + tail;
  }
  /* moneyRange(25, 28.75) -> '$25.00 to $28.75', moneyRange(115, 130) -> '$115 to $130' */
  function moneyRange(lo, hi) {
    lo = num(lo); hi = num(hi);
    if (!isFinite(lo) || !isFinite(hi)) return '';
    var two = cents100(lo) % 100 !== 0 || cents100(hi) % 100 !== 0;
    return money(lo, two) + ' to ' + money(hi, two);
  }
  /* priceRange('s2') -> '$115 to $130 a month', from LAB.plans */
  function priceRange(id) {
    var plans = lab().plans || {}, p = hasOwn.call(plans, id) ? plans[id] : null;
    return p ? money(p.lo) + ' to ' + money(p.hi) + ' ' + p.per : '';
  }
  /* cents a shot: cents(1.597) -> '1.6', cents(0.6875) -> '0.69' */
  function cents(x) {
    x = num(x);
    if (!isFinite(x) || x < 0) return '';
    var two = Math.round(x * 100 + 1e-9) / 100;
    if (two >= 1) return (Math.round(x * 10 + 1e-9) / 10).toFixed(1);
    return two.toFixed(2);
  }
  /* pct3(98, 205) -> '.478', pct3(10, 10) -> '1.000', pct3(3, 0) -> '' */
  function pct3(made, taken) {
    made = num(made); taken = num(taken);
    if (!(taken > 0) || !isFinite(made) || made < 0) return '';
    var r = Math.round(made / taken * 1000 + 1e-9);
    if (r >= 1000) return (r / 1000).toFixed(3);
    return '.' + ('00' + r).slice(-3);
  }

  /* ---------- time, built only on LABX.hours, never on today's date ---------- */

  /* clock(1005) -> '4:45 PM' (minutes after midnight) */
  function clock(min) {
    min = num(min);
    if (!isFinite(min)) return '';
    min = ((Math.round(min) % 1440) + 1440) % 1440;
    var h = Math.floor(min / 60), m = min % 60;
    return (h % 12 || 12) + ':' + (m < 10 ? '0' : '') + m + ' ' + (h < 12 ? 'AM' : 'PM');
  }
  /* span(960, 45) -> '4:00 PM to 4:45 PM' */
  function span(start, len) {
    start = num(start); len = num(len);
    if (!isFinite(start) || !isFinite(len)) return '';
    return clock(start) + ' to ' + clock(start + len);
  }
  /* dur(45) -> '45 min', dur(60) -> '1 hour', dur(90) -> '1 hour 30 min' */
  function dur(min) {
    min = Math.round(num(min));
    if (!(min > 0)) return '';
    var H = Math.floor(min / 60), M = min % 60;
    if (!H) return M + ' min';
    return H + (H === 1 ? ' hour' : ' hours') + (M ? ' ' + M + ' min' : '');
  }
  function kindOf(kind) {
    var h = labx().hours;
    if (!h) { warn('js/data-tools.js is not loaded, so LABX.hours is missing.'); return null; }
    return typeof kind === 'string' && hasOwn.call(h, kind) ? h[kind] : null;
  }
  /* hoursFor('school') -> {open: 780, close: 1320, name: 'School day', long: 'School year weekday',
     text: '1:00 PM to 10:00 PM', hours: 9}. null for anything but 'school', 'free' or 'weekend'. */
  function hoursFor(kind) {
    var h = kindOf(kind);
    if (!h) return null;
    return { open: h.open, close: h.close, name: h.name, long: h.long, text: clock(h.open) + ' to ' + clock(h.close), hours: (h.close - h.open) / 60 };
  }
  /* starts('school', 45) -> [780, 825, ... 1275]: back to back from opening, the last one ends by closing */
  function starts(kind, len) {
    var h = kindOf(kind), out = [], t;
    len = num(len);
    if (!h || !(len > 0)) return out;
    for (t = h.open; t + len <= h.close; t += len) out.push(t);
    return out;
  }
  /* partOf(min) -> 'am' before 12:00 PM, 'pm' from 12:00 PM to 4:59 PM, 'eve' from 5:00 PM */
  function partOf(min) {
    min = num(min);
    if (!isFinite(min)) return '';
    return min < 720 ? 'am' : min < 1020 ? 'pm' : 'eve';
  }
  /* planFor(sessions a week) -> 's1' for 1, 's2' for 2, 'su' for 3 or more, '' for anything else */
  function planFor(n) {
    n = Math.floor(num(n));
    if (!(n >= 1)) return '';
    return n === 1 ? 's1' : n === 2 ? 's2' : 'su';
  }

  /* ---------- the address and storage ---------- */

  /* q('m', /s1|s2|su/) -> the ?m value only when the WHOLE value matches (the pattern is anchored for you).
     q('g', ['5000', '10000']) -> the value only when it is in the list. Anything else -> ''. */
  function q(name, test) {
    var v, re, flags;
    try { v = new URLSearchParams(W.location.search).get(name); } catch (e) { return ''; }
    if (!v || v.length > 40 || !test) return '';
    if (isArray(test)) {
      for (var i = 0; i < test.length; i++) if (String(test[i]) === v) return v;
      return '';
    }
    if (typeof test.source === 'string' && typeof test.test === 'function') {
      flags = typeof test.flags === 'string' ? test.flags.replace(/[gy]/g, '') : (test.ignoreCase ? 'i' : '');
      re = new RegExp('^(?:' + test.source + ')$', flags);
      return re.test(v) ? v : '';
    }
    return '';
  }

  var KEYS = { booking: 'anl_booking', home: 'anl_home', tests: 'anl_tests' };
  /* JSON in sessionStorage or localStorage, every call in try and catch, so private browsing never breaks a page */
  function store(kind, allowed) {
    function area() { try { return W[kind] || null; } catch (e) { return null; } }
    return {
      get: function (key) {
        if (!allowed(String(key))) return null;
        try {
          var s = area(), v = s ? s.getItem(key) : null;
          return v == null ? null : JSON.parse(v);
        } catch (e) { return null; }
      },
      set: function (key, val) {
        if (!allowed(String(key))) return false;
        try {
          var s = area();
          if (!s) return false;
          s.setItem(key, JSON.stringify(val));
          return true;
        } catch (e) { return false; }
      },
      del: function (key) {
        if (!allowed(String(key))) return false;
        try {
          var s = area();
          if (s) s.removeItem(key);
          return !!s;
        } catch (e) { return false; }
      }
    };
  }
  /* sessionStorage: any key that starts with anl_ (in use: anl_booking, anl_home) */
  var session = store('sessionStorage', function (k) { return /^anl_[a-z0-9_]{1,30}$/.test(k); });
  /* localStorage: anl_tests only. Written only by js/test.js, read by js/tools.js. */
  var phone = store('localStorage', function (k) { return k === KEYS.tests; });

  /* ---------- the sample booking ---------- */

  var RE_M = /^(s1|s2|su)$/, RE_D = /^(school|free|weekend)$/;
  /* clean(o) -> {m, d, t, b, u} with only valid values, or null. m s1, s2 or su; d school, free or weekend;
     t a start from KIT.starts(d, LAB.plans[m].mins); b 1 to 5; u 0 or 1 (missing means 0).
     clean(o, true) -> whichever of those keys are valid, possibly {} (a partial pick for book.html). */
  function cleanBooking(o, partial) {
    if (!o || typeof o !== 'object') return partial ? {} : null;
    var plans = lab().plans || {}, bays = labx().bays || 5;
    var m = typeof o.m === 'string' && RE_M.test(o.m) && plans[o.m] ? o.m : '';
    var d = typeof o.d === 'string' && RE_D.test(o.d) ? o.d : '';
    var t = whole(o.t), b = whole(o.b), u = whole(o.u), out;
    b = b >= 1 && b <= bays ? b : 0;
    u = u === 0 || u === 1 ? u : -1;
    var tOk = !!(m && d) && starts(d, plans[m].mins).indexOf(t) > -1;
    if (!partial) {
      if (!m || !d || !b || !tOk) return null;
      return { m: m, d: d, t: t, b: b, u: u === 1 ? 1 : 0 };
    }
    out = {};
    if (m) out.m = m;
    if (d) out.d = d;
    if (tOk) out.t = t;
    if (b) out.b = b;
    if (u !== -1) out.u = u;
    return out;
  }
  var booking = {
    clean: cleanBooking,
    /* the booking held in this tab, cleaned, or null */
    get: function () { return cleanBooking(session.get(KEYS.booking)); },
    /* holds a complete booking in this tab. Returns the clean booking, or null when it is incomplete or the tab
       cannot store it (then send the visitor to 'pass.html?' + KIT.booking.toQuery(o) instead). */
    set: function (o) {
      var c = cleanBooking(o);
      if (!c) return null;
      return session.set(KEYS.booking, c) ? c : null;
    },
    clear: function () { return session.del(KEYS.booking); },
    /* reads ?m ?d ?t ?b ?u. fromQuery() -> a partial pick, possibly {}. fromQuery(true) -> a full booking or null. */
    fromQuery: function (full) {
      var raw = { m: q('m', RE_M), d: q('d', RE_D), t: q('t', /\d{3,4}/), b: q('b', /\d/), u: q('u', /[01]/) };
      return cleanBooking(raw, !full);
    },
    /* toQuery({m: 's2', d: 'school', t: 960, b: 3, u: 1}) -> 'm=s2&d=school&t=960&b=3&u=1' (no '?'). Only valid keys. */
    toQuery: function (o) {
      var c = cleanBooking(o, true), parts = [];
      ['m', 'd', 't', 'b', 'u'].forEach(function (k) { if (hasOwn.call(c, k)) parts.push(k + '=' + encodeURIComponent(c[k])); });
      return parts.join('&');
    }
  };

  /* the five character string for one start in LABSAMPLE.taken ('weekend' reads the 'free' tables), or '' */
  function takenRow(d, len, t) {
    var S = sampleData(), key, tab, i;
    if (!S || !S.taken) return '';
    key = d === 'school' ? 'school' : d === 'free' || d === 'weekend' ? 'free' : '';
    tab = key ? S.taken[key + String(num(len))] : null;
    if (!tab) return '';
    i = starts(d, len).indexOf(whole(t));
    return i > -1 && typeof tab[i] === 'string' ? tab[i] : '';
  }
  /* taken('school', 45, 960, 2) -> true when bay 2 is taken at that start in the sample tables */
  function taken(d, len, t, b) {
    var r = takenRow(d, len, t), n = whole(b);
    return !!r && n >= 1 && n <= r.length && r.charAt(n - 1) === '1';
  }
  /* openCount('school', 45, 1005) -> 0 (that start is full). 0 also when the start or the table is missing. */
  function openCount(d, len, t) {
    var r = takenRow(d, len, t), n = 0, i;
    for (i = 0; i < r.length; i++) if (r.charAt(i) !== '1') n++;
    return n;
  }
  /* person(4, 2) -> the LABSAMPLE.people entry booked in school45 row 4 (0 based), bay 2, or null when open */
  function person(row, bay) {
    var S = sampleData(), tab = S && S.taken ? S.taken.school45 : null, k = 0, i, j;
    row = whole(row); bay = whole(bay);
    if (!tab || !S.people || !(row >= 0) || row >= tab.length || !(bay >= 1) || bay > tab[row].length) return null;
    if (tab[row].charAt(bay - 1) !== '1') return null;
    for (i = 0; i < row; i++) for (j = 0; j < tab[i].length; j++) if (tab[i].charAt(j) === '1') k++;
    for (j = 0; j < bay - 1; j++) if (tab[row].charAt(j) === '1') k++;
    return S.people[k] || null;
  }

  /* ---------- drawings ---------- */

  /* 11 spots on a 400 by 300 half court, hoop at the top. Radius 29, so each spot is about 48px across at 335px
     wide, and no two spots touch. Court order: left corner, left wing, top of the key, right wing, right corner. */
  var SPOTS = [
    { id: 'lc3', name: 'Left corner three', short: 'Left corner', range: 'three', x: 31, y: 50 },
    { id: 'lw3', name: 'Left wing three', short: 'Left wing', range: 'three', x: 80, y: 190 },
    { id: 'top3', name: 'Top of the key three', short: 'Top of the key', range: 'three', x: 200, y: 239 },
    { id: 'rw3', name: 'Right wing three', short: 'Right wing', range: 'three', x: 320, y: 190 },
    { id: 'rc3', name: 'Right corner three', short: 'Right corner', range: 'three', x: 369, y: 50 },
    { id: 'lc2', name: 'Left corner two', short: 'Left corner', range: 'two', x: 93, y: 50 },
    { id: 'lw2', name: 'Left wing two', short: 'Left wing', range: 'two', x: 124, y: 146 },
    { id: 'top2', name: 'Top of the key two', short: 'Top of the key', range: 'two', x: 200, y: 177 },
    { id: 'rw2', name: 'Right wing two', short: 'Right wing', range: 'two', x: 276, y: 146 },
    { id: 'rc2', name: 'Right corner two', short: 'Right corner', range: 'two', x: 307, y: 50 },
    { id: 'ft', name: 'Free throw line', short: 'Free throw line', range: 'ft', x: 200, y: 114 }
  ];
  var SPOT_R = 29;
  function spotById(id) {
    for (var i = 0; i < SPOTS.length; i++) if (SPOTS[i].id === id) return SPOTS[i];
    return null;
  }
  /* courtSvg(['lc3', 'lw3'], {lc3: '8'}) -> svg markup: court lines, then one g.spot per id (role=button,
     tabindex 0, data-spot=id, aria-label = the spot name) holding a circle and a text (empty when no label).
     labels may be an object by id or an array in the same order as ids. No ids -> all 11 spots.
     Put it in a div class "plan court" with innerHTML. */
  function courtSvg(ids, labels, opts) {
    var list = ids && ids.length ? ids : SPOTS.map(function (s) { return s.id; });
    var out = '';
    opts = opts || {};
    list.forEach(function (id, i) {
      var s = spotById(id), text;
      if (!s) return;
      text = labels == null ? '' : isArray(labels) ? labels[i] : labels[id];
      text = text == null ? '' : String(text);
      out += '<g class="spot" data-spot="' + s.id + '" role="button" tabindex="0" aria-label="' + esc(s.name) + '">' +
        '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + SPOT_R + '"/>' +
        '<text x="' + s.x + '" y="' + s.y + '" dy="0.35em">' + esc(text) + '</text></g>';
    });
    return '<svg class="court-svg" viewBox="0 0 400 300" role="group" aria-label="' + esc(opts.label || 'Half court with shooting spots') + '">' +
      '<path class="ln" d="M1 299V1H399V299"/>' +
      '<rect class="ln" x="168" y="1" width="64" height="113"/>' +
      '<path class="ln" d="M62 1V70A138 138 0 0 0 338 70V1"/>' +
      '<line class="wall" x1="182" y1="58" x2="218" y2="58"/>' +
      '<circle class="rim" cx="200" cy="70" r="7.5"/>' +
      out + '</svg>';
  }

  /* a small fixed hash and number stream, so the same seed always draws the same pass (never Math.random) */
  function hash(str) {
    var h = 2166136261, i;
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function stream(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* passCode(seed) -> svg markup of the sample door code: a 21 by 21 block pattern set by the seed, light blocks
     with nothing behind them (it sits on the dark pass card), the site's red rim rings in three corners where a
     real code has finder squares, and a red band across the middle reading SAMPLE. No camera reads it as a code. */
  function passCode(seed) {
    var next = stream(hash(String(seed == null ? '' : seed))), d = '', x, y, v, corner;
    for (y = 0; y < 21; y++) {
      for (x = 0; x < 21; x++) {
        v = next();
        corner = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
        if (corner || (y >= 9 && y <= 11)) continue;
        if (v < 0.5) d += 'M' + (x * 10 + 1) + ' ' + (y * 10 + 1) + 'h8v8h-8z';
      }
    }
    function ring(cx, cy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="none" stroke="#ff4d4d" stroke-width="7"/>'; }
    return '<svg class="passcode" viewBox="0 0 210 210" width="200" height="200" role="img" aria-label="Sample door code. A drawing, not a working code.">' +
      '<path d="' + d + '" fill="#e9e5dd"/>' + ring(40, 40) + ring(170, 40) + ring(40, 170) +
      '<rect x="0" y="90" width="210" height="30" fill="#dc2626"/>' +
      '<text x="105" y="105" dy="0.35em" text-anchor="middle" fill="#ffffff" font-family="IBM Plex Mono, ui-monospace, Menlo, monospace" font-weight="500" font-size="18">SAMPLE</text>' +
      '</svg>';
  }
  /* hatchDef('bayHatch') -> a <pattern> for your own svg <defs>; then fill="url(#bayHatch)" on taken shapes.
     For html elements use class="hatch" instead. */
  function hatchDef(id, color) {
    return '<pattern id="' + esc(id || 'kHatch') + '" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="2" height="6" fill="' + esc(color || '#6b665e') + '"/></pattern>';
  }

  /* ---------- page helpers ---------- */

  /* sample('book') -> the fixed sentence LABSAMPLE.lines.book ('' when js/data-sample.js is not loaded) */
  function sample(key) {
    var S = sampleData();
    return S && S.lines && typeof S.lines[key] === 'string' ? S.lines[key] : '';
  }
  /* rule('members') -> 'Access is member only. No walk ins.' One of the lab's five rules, with a full stop.
     Keys: cameras, members, waiver, adult, respect. */
  function rule(key) {
    var X = labx(), i = (X.ruleKeys || []).indexOf(key), s = i > -1 && X.rules ? X.rules[i] : '';
    if (!s) return '';
    return /[.!?]$/.test(s) ? s : s + '.';
  }
  /* notPosted('faq') -> the LABX.notPosted rows whose show list has that page. notPosted() -> all twelve. */
  function notPosted(tag) {
    return (labx().notPosted || []).filter(function (r) { return !tag || r.show.indexOf(tag) > -1; });
  }

  function absUrl(u) {
    try { return new URL(u || W.location.href, W.location.href).href; } catch (e) { return String(u || W.location.href); }
  }
  /* share(button, {title, text, url}) wires the phone's own share sheet. With no share sheet the button reads
     'Copy link' and copies the address. With neither, the button is removed. data may also be a function that
     returns {title, text, url} when tapped, for words that change (a score). url may be relative. */
  function share(btn, data) {
    if (!btn) return false;
    var nav = W.navigator || {};
    var canShare = typeof nav.share === 'function';
    var canCopy = !!(nav.clipboard && typeof nav.clipboard.writeText === 'function');
    if (!canShare && !canCopy) {
      if (btn.parentNode) btn.parentNode.removeChild(btn);
      return false;
    }
    if (!canShare) btn.textContent = 'Copy link';
    btn.addEventListener('click', function () {
      var o = (typeof data === 'function' ? data() : data) || {}, url = absUrl(o.url), p, payload;
      function copy() {
        if (!canCopy) return;
        try {
          nav.clipboard.writeText(url).then(function () { btn.textContent = 'Link copied'; }, function () { btn.textContent = 'Could not copy'; });
        } catch (e) { btn.textContent = 'Could not copy'; }
      }
      if (!canShare) { copy(); return; }
      payload = { url: url };
      if (o.title) payload.title = o.title;
      if (o.text) payload.text = o.text;
      try { p = nav.share(payload); } catch (e) { copy(); return; }
      if (p && typeof p.then === 'function') p.then(null, function (err) { if (!err || err.name !== 'AbortError') copy(); });
    });
    return true;
  }

  function standalone() {
    try { if (W.matchMedia && W.matchMedia('(display-mode: standalone)').matches) return true; } catch (e) { /* older browser */ }
    return !!(W.navigator && W.navigator.standalone === true);
  }
  /* homeCard(el) fills an empty div with the home screen card. Phones only (css hides it from 700px). Not drawn
     when the site already runs from the home screen, or after 'Not now' in this tab. Returns true when drawn. */
  function homeCard(el) {
    if (!el) return false;
    if (standalone() || session.get(KEYS.home) === 1) {
      el.innerHTML = '';
      el.hidden = true;
      return false;
    }
    el.classList.add('homecard');
    el.innerHTML = '<img src="img/icon-192.png" width="56" height="56" alt="">' +
      '<div><h2>Keep this sample site on your home screen</h2>' +
      '<ol><li>On an iPhone, tap the Share button.</li><li>Then tap Add to Home Screen.</li></ol>' +
      '<p>On Android, open the browser menu, then tap Add to Home screen.</p>' +
      '<button type="button" class="go">Not now</button></div>';
    el.hidden = false;
    $('button', el).addEventListener('click', function () {
      el.hidden = true;
      session.set(KEYS.home, 1);
    });
    return true;
  }

  /* onReturn(fn) runs fn when the Back button brings a page back from the browser's memory (pageshow) */
  function onReturn(fn) {
    W.addEventListener('pageshow', function (e) { if (e.persisted) fn(e); });
  }
  /* onPress(el, fn): tap, Enter and Space all run fn. For svg g, div or span with role=button and tabindex 0.
     A real button or link already does this, so only the tap is wired for those. */
  function onPress(el, fn) {
    if (!el || typeof fn !== 'function') return;
    el.addEventListener('click', function (e) { fn.call(el, e); });
    if (el.tagName === 'BUTTON' || el.tagName === 'A') return;
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); fn.call(el, e); }
    });
  }
  /* oneOf(group, fn): the .kchip buttons inside group act as one choice. Each chip carries data-v. A tap presses
     it, unpresses the others and calls fn(value, chip). Tapping the pressed chip does nothing.
     Returns {get(), set(value, quiet), chips}; set with a value no chip has unpresses them all. */
  function oneOf(group, fn) {
    if (!group) return null;
    var chips = $all('.kchip', group);
    function val(c) { return c.getAttribute('data-v') || ''; }
    function get() {
      for (var i = 0; i < chips.length; i++) if (chips[i].getAttribute('aria-pressed') === 'true') return val(chips[i]);
      return '';
    }
    function set(v, quiet) {
      var hit = null;
      chips.forEach(function (c) {
        var on = v != null && val(c) === String(v);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) hit = c;
      });
      if (hit && !quiet && fn) fn(String(v), hit);
      return !!hit;
    }
    chips.forEach(function (c) {
      if (c.getAttribute('aria-pressed') !== 'true') c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', function () {
        if (c.getAttribute('aria-pressed') === 'true') return;
        set(val(c));
      });
    });
    return { get: get, set: set, chips: chips };
  }
  /* anyOf(group, fn): each .kchip in group turns on and off by itself (days of the week). fn(values, chip).
     Returns {get() -> values in page order, set(values), chips}. */
  function anyOf(group, fn) {
    if (!group) return null;
    var chips = $all('.kchip', group);
    function get() {
      return chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.getAttribute('data-v') || ''; });
    }
    function set(list) {
      list = isArray(list) ? list.map(String) : [];
      chips.forEach(function (c) { c.setAttribute('aria-pressed', list.indexOf(c.getAttribute('data-v') || '') > -1 ? 'true' : 'false'); });
    }
    chips.forEach(function (c) {
      if (c.getAttribute('aria-pressed') !== 'true') c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', function () {
        c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        if (fn) fn(get(), c);
      });
    });
    return { get: get, set: set, chips: chips };
  }
  /* stepper(el, {min, max, value, onChange}) wires a .kstep: the minus and plus buttons stop at min and max.
     Returns {get(), set(n, quiet)}. */
  function stepper(el, opts) {
    if (!el) return null;
    opts = opts || {};
    var min = num(opts.min), max = num(opts.max), v = num(opts.value);
    var out = $('.kstep-n', el), minus = $('[data-step="-1"]', el), plus = $('[data-step="1"]', el);
    if (!isFinite(min)) min = 0;
    if (!isFinite(max)) max = 99;
    if (!isFinite(v)) v = min;
    v = Math.max(min, Math.min(max, Math.round(v)));
    function draw() {
      if (out) out.textContent = String(v);
      if (minus) minus.disabled = v <= min;
      if (plus) plus.disabled = v >= max;
    }
    function set(n, quiet) {
      n = Math.round(num(n));
      if (!isFinite(n)) return v;
      v = Math.max(min, Math.min(max, n));
      draw();
      if (!quiet && typeof opts.onChange === 'function') opts.onChange(v);
      return v;
    }
    if (minus) minus.addEventListener('click', function () { set(v - 1); });
    if (plus) plus.addEventListener('click', function () { set(v + 1); });
    draw();
    return { get: function () { return v; }, set: set };
  }

  var warned = false;
  function warn(msg) {
    if (warned || !W.console || !W.console.warn) return;
    warned = true;
    W.console.warn('KIT: ' + msg);
  }

  /* ---------- the kit ---------- */

  KIT.$ = $;
  KIT.$all = $all;
  KIT.fmt = fmt;
  KIT.esc = esc;
  KIT.money = money;
  KIT.moneyRange = moneyRange;
  KIT.priceRange = priceRange;
  KIT.cents = cents;
  KIT.pct3 = pct3;
  KIT.clock = clock;
  KIT.span = span;
  KIT.dur = dur;
  KIT.hoursFor = hoursFor;
  KIT.starts = starts;
  KIT.partOf = partOf;
  KIT.planFor = planFor;
  KIT.q = q;
  KIT.session = session;
  KIT.phone = phone;
  KIT.booking = booking;
  KIT.takenRow = takenRow;
  KIT.taken = taken;
  KIT.openCount = openCount;
  KIT.person = person;
  KIT.SPOTS = SPOTS;
  KIT.spot = spotById;
  KIT.courtSvg = courtSvg;
  KIT.passCode = passCode;
  KIT.hatchDef = hatchDef;
  KIT.sample = sample;
  KIT.rule = rule;
  KIT.notPosted = notPosted;
  KIT.share = share;
  KIT.homeCard = homeCard;
  KIT.onReturn = onReturn;
  KIT.onPress = onPress;
  KIT.oneOf = oneOf;
  KIT.anyOf = anyOf;
  KIT.stepper = stepper;
  KIT.KEYS = KEYS;
  KIT.PARTS = { am: 'Morning', pm: 'Afternoon', eve: 'Evening' };
  KIT.LABELS = { concept: 'Concept picture. The lab is not built yet.', face: 'Sample member. Not a real person.' };
  W.KIT = KIT;

  /* ---------- the menu, on every page ---------- */

  /* 'book.html', '/all-net-lab/book.html?x=1', 'book' -> 'book' */
  function norm(h) {
    h = String(h || '').split('#')[0].split('?')[0];
    try { h = decodeURIComponent(h); } catch (e) { /* keep it as it is */ }
    h = h.split('/').pop().toLowerCase().replace(/\.html?$/, '');
    return h || 'index';
  }
  (function menu() {
    var btn = $('.menu-btn'), nav = $('#nav');
    var here = norm((D.body && D.body.getAttribute('data-nav')) || W.location.pathname);
    function close(focus) {
      if (!nav || !nav.classList.contains('open')) return;
      nav.classList.remove('open');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Menu';
        if (focus) btn.focus();
      }
    }
    if (nav) {
      /* Escape closes the open menu; tapping a link in it closes it, so Back never returns to an open menu */
      D.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Esc') close(true); });
      nav.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a') : null;
        if (a) close(false);
      });
      onReturn(function () { close(false); });
    }
    /* the current page is marked here, so the header is the same bytes on every page */
    $all('#nav a, .strip a, .top a.btn').forEach(function (a) {
      if (norm(a.getAttribute('href')) === here) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  })();
})();

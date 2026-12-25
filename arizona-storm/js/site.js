/* Arizona Storm Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws every page. */
(function () {
  'use strict';
  var D = window.STORM, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var AGES = ['10U', '12U', '14U', '16U', '18U'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var TODAY = '2026-12-24';

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function rnd(seed) { var a = seed * 7919 + 13; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function byAge(a) { return D.teams.filter(function (t) { return t.age === a; }); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  /* a player belongs to a team, or to a group when one public profile page covers more than one team */
  function unit(p) { var g = D.groups[p.t[0]]; return g ? { n: 'Storm ' + g.n, co: g.co, href: 'teams.html?q=' + p.t[0] + '#names', label: 'Storm ' + g.n } : (function (t) { return { n: full(t), co: t.co, href: 'team.html?t=' + t.id, label: 'Storm ' + full(t) }; })(team(p.t[0])); }
  function full(t) { return t.age + ' ' + t.n; }
  function college(n) { var c = null; D.classes.forEach(function (y) { y.l.forEach(function (x) { if (x[0].toLowerCase() === n.toLowerCase()) c = x[1]; }); }); return c; }
  function tel(p) { return 'tel:+1' + p.replace(/\D/g, ''); }
  function dparts(s) { var a = s.split('-'); return { y: +a[0], m: +a[1] - 1, d: +a[2] }; }
  function range(e) {
    var a = dparts(e.s), b = dparts(e.e);
    return a.m === b.m ? MON[a.m] + ' ' + a.d + ' to ' + b.d : MON[a.m] + ' ' + a.d + ' to ' + MON[b.m] + ' ' + b.d;
  }
  function names(L) { return L.length > 1 ? L.slice(0, -1).join(', ') + ' and ' + L[L.length - 1] : (L[0] || ''); }

  /* ---------- lightning ---------- */
  function jag(x1, y1, x2, y2, n, amp, r) {
    var P = [[x1, y1]], dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
    for (var i = 1; i < n; i++) { var k = i / n, o = (i % 2 ? 1 : -1) * amp * (.55 + r() * .6); P.push([x1 + dx * k + nx * o, y1 + dy * k + ny * o]); }
    P.push([x2, y2]); return P;
  }
  function taper(P, w0, w1) {
    var a = [], b = [], n = P.length;
    for (var i = 0; i < n; i++) {
      var p = P[Math.max(0, i - 1)], q = P[Math.min(n - 1, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      var w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      a.push([P[i][0] - dy / L * w, P[i][1] + dx / L * w]); b.unshift([P[i][0] + dy / L * w, P[i][1] - dx / L * w]);
    }
    return 'M' + a.concat(b).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z';
  }
  var BOLT = [[.5, 0], [.98, 0], [.66, .3], [.9, .3], [.5, .6], [.7, .6], [.06, 1], [.36, .67], [.16, .67], [.42, .37], [.2, .37]];
  var ZAP = 'M' + BOLT.map(function (b) { return (b[0] * 70).toFixed(1) + ' ' + (b[1] * 150).toFixed(1); }).join('L') + 'Z';
  function bolt(d) { return '<path class="bo" d="' + d + '"/>'; }
  function boltFill(d) { return '<path class="bf" d="' + d + '"/>'; }

  /* ---------- the storm shelf: five puffs, each sized by how many teams that age has ---------- */
  var SIZE = [.195, .24, .3, .262, .243], CY = [.138, .19, .212, .172, .206];
  function shelfGeo(W) {
    var core = Math.min(W, 640), ov = .06 * core, x = (W - core) / 2, out = [];
    AGES.forEach(function (a, i) { var d = SIZE[i] * core, r = i ? d / 2 : d * .44; out.push({ a: a, x: x + r + (i ? 0 : .015 * core), y: CY[i] * core + (d / 2 - r), r: r }); x += d - ov; });
    return { W: W, core: core, p: out, h: .385 * core };
  }
  function shelfSVG(g, sel) {
    var c = g.core, W = g.W, extra = [], r = rnd(5), i;
    function circ(x, y, rad, f) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rad.toFixed(1) + '" fill="' + f + '"/>'; }
    var side = (W - c) / 2, step = c * .15;
    for (i = 0; i * step < side + step; i++) {
      var rr = c * (.13 - Math.min(.06, i * .012)) * (.85 + r() * .4);
      extra.push([(side - i * step - step * .25), c * (.1 - Math.min(.07, i * .016)), rr]); extra.push([(W - side + i * step + step * .25), c * (.11 - Math.min(.07, i * .016)), rr * (.9 + r() * .3)]);
    }
    var s = '<svg class="shelf-svg" viewBox="0 0 ' + W + ' ' + g.h.toFixed(0) + '" width="' + W + '" height="' + g.h.toFixed(0) + '" aria-hidden="true"><defs>' + g.p.map(function (p, k) { return '<linearGradient id="arc' + k + '" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' + (p.y + p.r * .34).toFixed(1) + '" y2="' + (p.y + p.r * .8).toFixed(1) + '"><stop offset="0" stop-color="#0b0b0e"/><stop offset="1" stop-color="#554b78"/></linearGradient>'; }).join('') + '</defs>';
    var all = g.p.map(function (p) { return [p.x, p.y, p.r]; }).concat(extra);
    all.forEach(function (p, k) { s += circ(p[0] + (k % 2 ? 1 : -1) * c * .05, p[1] + c * .038, p[2] * .88, '#8d6d9b'); });
    all.forEach(function (p, k) { s += circ(p[0] + (k % 2 ? -1 : 1) * c * .035, p[1] + c * .024, p[2] * .93, '#40335f'); });
    all.forEach(function (p) { s += circ(p[0] + c * .006, p[1] + c * .0115, p[2], '#ffc72b'); });
    extra.forEach(function (p) { s += circ(p[0], p[1], p[2], '#0b0b0e'); });
    s += '<rect x="0" y="0" width="' + W + '" height="' + (c * .15).toFixed(1) + '" fill="#0b0b0e"/>';
    /* the chosen puff turns gold; the others keep a soft lower edge so they read as cloud */
    g.p.slice().sort(function (a, b) { return (a.a === sel ? 1 : 0) - (b.a === sel ? 1 : 0) || a.r - b.r; }).forEach(function (p) {
      s += circ(p.x, p.y, p.r, '#0b0b0e') + (p.a === sel ? circ(p.x, p.y, p.r * .955, '#ffc72b') : '');
      if (p.a !== sel) { var q = p.r - 1.5, a0 = .36, a1 = Math.PI - .36; s += '<path d="M' + (p.x + q * Math.cos(a0)).toFixed(1) + ' ' + (p.y + q * Math.sin(a0)).toFixed(1) + 'A' + q.toFixed(1) + ' ' + q.toFixed(1) + ' 0 0 1 ' + (p.x + q * Math.cos(a1)).toFixed(1) + ' ' + (p.y + q * Math.sin(a1)).toFixed(1) + '" fill="none" stroke="url(#arc' + AGES.indexOf(p.a) + ')" stroke-width="' + Math.max(1.6, c * .005).toFixed(1) + '"/>'; }
    });
    return s + '</svg>';
  }
  function shelfEdge() { return '<div class="edge" data-edge></div>'; }
  function drawEdges() {
    $$('[data-edge]').forEach(function (el) {
      var W = Math.max(320, el.clientWidth), g = shelfGeo(W), k = W > 700 ? .55 : .74, s = '', x = -8, i = page.length % 5, r = rnd(page.length * 3 + page.charCodeAt(0));
      /* a lower, longer run of the same five puffs for inner pages */
      var L = [], ord = [2, 0, 4, 1, 3];
      while (x < W + 60) { var q = g.p[ord[i % 5]], rad = q.r * k * (.9 + r() * .25); L.push([x, 4 + r() * 8, rad]); x += rad * 1.45; i++; }
      var H = Math.ceil(Math.max.apply(null, L.map(function (p) { return p[1] + p[2]; })) + 9);
      function c(a, b, d, f) { return '<path d="M' + (a - d).toFixed(1) + ' ' + b.toFixed(1) + 'A' + d.toFixed(1) + ' ' + d.toFixed(1) + ' 0 0 0 ' + (a + d).toFixed(1) + ' ' + b.toFixed(1) + 'Z" fill="' + f + '"/>'; }
      L.forEach(function (p, j) { s += c(p[0] + (j % 2 ? 9 : -9), p[1] + 6, p[2] * .92, '#40335f'); });
      L.forEach(function (p) { s += c(p[0] + 1.6, p[1] + 3, p[2], '#ffc72b'); });
      L.forEach(function (p) { s += c(p[0], p[1], p[2], '#0b0b0e'); });
      el.innerHTML = '<svg width="' + W + '" height="' + (H + 3) + '" viewBox="0 -3 ' + W + ' ' + (H + 3) + '" aria-hidden="true">' + s + '<rect x="-9" y="-12" width="' + (W + 18) + '" height="31" fill="#0b0b0e"/>' + '</svg>';
      el.style.height = H + 'px'; el.style.marginBottom = -H + 'px'; el.firstChild.style.top = (-5 - (el.getBoundingClientRect().top + scrollY) % 1) + 'px';
    });
  }

  /* ---------- team finder ---------- */
  function finderHTML(scene) {
    return '<div class="shelf" data-shelf></div><div class="forks" data-forks aria-live="polite"></div>' +
      (scene ? '<div class="scene" data-scene><img src="img/scene.webp" width="1128" height="770" alt="The 18U, 16U and 14U National Teams in black Storm hoodies on the beach at sunset, October 2026"></div>' : '') +
      '<svg class="skybolts" data-bolts aria-hidden="true"></svg>';
  }
  function mountFinder(el, opt) {
    opt = opt || {}; var sel = opt.sel || null, lastW = 0;
    function draw(anim) {
      var W = el.clientWidth, g = shelfGeo(W), sh = $('[data-shelf]', el), fk = $('[data-forks]', el), sc = $('[data-scene]', el), sv = $('[data-bolts]', el); lastW = W;
      sh.style.height = g.h + 'px';
      sh.innerHTML = shelfSVG(g, sel) + g.p.map(function (p) {
        var n = byAge(p.a).length;
        return '<button type="button" class="puff' + (sel === p.a ? ' on' : '') + '" data-age="' + p.a + '" aria-pressed="' + (sel === p.a) + '" aria-label="' + p.a + ', ' + n + ' teams" style="left:' + (p.x - p.r).toFixed(1) + 'px;top:' + (p.y - p.r).toFixed(1) + 'px;width:' + (p.r * 2).toFixed(1) + 'px;height:' + (p.r * 2).toFixed(1) + 'px;--r:' + p.r.toFixed(1) + 'px"><b>' + p.a + '</b><span>' + n + ' teams</span></button>';
      }).join('');
      var top = sh.offsetTop, s = '', shBot = top + g.h, P = {};
      g.p.forEach(function (p) { P[p.a] = p; });
      if (sel) {
        var L = byAge(sel), wide = W >= 760, tw = wide ? 284 : Math.floor((W - 24 - 46) / 2), gap = wide ? 90 : 46, cx = W / 2, row = wide ? 80 : W < 350 ? 98 : 81, off = row / 2, pad = 34;
        var foot = pad + Math.ceil(L.length / 2) * row + (L.length % 2 ? 0 : off) + (wide ? 14 : 8), h = foot + 78; fk.style.height = h + 'px';
        fk.innerHTML = L.map(function (t, i) {
          var left = i % 2 === 0, y = pad + Math.floor(i / 2) * row + (left ? 0 : off), x = left ? cx - gap / 2 - tw : cx + gap / 2;
          return '<a class="tag" href="team.html?t=' + t.id + '" style="left:' + x + 'px;top:' + y + 'px;width:' + tw + 'px"><b>' + esc(t.n) + '</b><span>' + esc(t.co.length ? names(t.co) : 'Coach ' + t.n) + '</span></a>';
        }).join('') + '<a class="newhere" href="tryouts.html?age=' + sel + '" style="top:' + foot + 'px"><b>New to ' + sel + '?</b> Tell us about your player</a>';
        var r = rnd(sel.charCodeAt(1) + 3), p = P[sel], y0 = top + p.y + p.r - 6, base = shBot, last = base + foot + 8;
        /* the outer puffs hang higher, so their bolt drops clear of the cloud before it turns in */
        var mx = p.x + (cx - p.x) * .07, my = base - 2, drop = my - y0 > 18, trunk = drop ? jag(p.x, y0, mx, my, 2, 5, r).concat(jag(mx, my, cx, base + pad - 2, 3, 8, r).slice(1)) : jag(p.x, y0, cx, base + pad + 14, 3, 11, r), n = Math.max(2, Math.round((last - base - pad) / 26));
        trunk = trunk.concat(jag(cx, trunk[trunk.length - 1][1], cx, last, n, wide ? 10 : 6, r).slice(1));
        var d = [taper(trunk, wide ? 15 : 12, 2.5)];
        L.forEach(function (t, i) {
          var left = i % 2 === 0, y = base + pad + i * off + 29, ys = y - 20, x = left ? cx - gap / 2 + 2 : cx + gap / 2 - 2, xs = cx;
          for (var j = 1; j < trunk.length; j++) if (trunk[j - 1][1] <= ys && trunk[j][1] >= ys) xs = trunk[j - 1][0] + (trunk[j][0] - trunk[j - 1][0]) * (ys - trunk[j - 1][1]) / ((trunk[j][1] - trunk[j - 1][1]) || 1);
          d.push(taper([[xs, ys], [xs + (x - xs) * .55, ys + (y - ys) * .25], [xs + (x - xs) * .5, ys + (y - ys) * .7], [x, y]], wide ? 5.5 : 4.4, 2.5));
        });
        s = d.map(bolt).join('') + d.map(boltFill).join('');
      } else {
        fk.style.height = '0px'; fk.innerHTML = '';
        if (sc) {
          var hz = sc.offsetTop + sc.offsetHeight * .425, d2 = [];
          [['12U', 0, 1, 1], ['14U', .02, 1.18, 1], ['18U', .01, 1, -1]].forEach(function (q) {
            var p2 = P[q[0]], y2 = p2.y + p2.r + top - 5, h2 = (hz - y2) * (q[2] > 1 ? 1 : .94), w2 = Math.min(h2 * .42, 110), x2 = p2.x + q[1] * W - w2 * .5;
            d2.push('M' + BOLT.map(function (b) { return (x2 + (q[3] > 0 ? b[0] : 1 - b[0]) * w2).toFixed(1) + ' ' + (y2 + b[1] * h2).toFixed(1); }).join('L') + 'Z');
          });
          s = d2.map(bolt).join('') + d2.map(boltFill).join('');
        }
      }
      var H = el.clientHeight; sv.setAttribute('viewBox', '0 0 ' + W + ' ' + H); sv.setAttribute('width', W); sv.setAttribute('height', H); sv.innerHTML = s;
      sv.classList.remove('hit'); if (anim) { void sv.getBoundingClientRect(); sv.classList.add('hit'); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.puff'); if (!b) return;
      var a = b.getAttribute('data-age'); sel = sel === a && !opt.keep ? null : a; draw(true);
      var nb = $('.puff[data-age="' + a + '"]', el); if (nb) nb.focus({ preventScroll: true });
      if (sel) {
        var shTop = $('[data-shelf]', el).getBoundingClientRect().top, fr = $('[data-forks]', el).getBoundingClientRect();
        if (fr.bottom > innerHeight && shTop > 0) window.scrollBy({ top: Math.min(shTop - 6, fr.bottom - innerHeight + 14), behavior: 'smooth' });
      }
      if (opt.onpick) opt.onpick(sel);
    });
    var im = $('[data-scene] img', el); if (im && !im.complete) im.addEventListener('load', function () { draw(); });
    addEventListener('resize', function () { if (el.clientWidth !== lastW) draw(); });
    draw(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { draw(); });
    return { set: function (a) { sel = a; draw(true); } };
  }

  /* ---------- the field: tap a position ---------- */
  var SPOT = { LF: [60, 138], CF: [180, 92], RF: [300, 138], SS: [122, 192], '2B': [238, 192], '3B': [78, 246], '1B': [282, 246], P: [180, 256], C: [180, 340] };
  var POSN = { P: 'Pitcher', C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', LF: 'Left field', CF: 'Center field', RF: 'Right field', OF: 'Outfield', INF: 'Infield', UTL: 'Utility' };
  function exact(pl, pos) { return pl.pos.indexOf(pos) > -1; }
  function plays(pl, pos) {
    if (pl.pos.indexOf(pos) > -1) return true;
    if (/F$/.test(pos) && pos !== 'INF') return pl.pos.indexOf('OF') > -1;
    if (pos === '1B' || pos === '2B' || pos === '3B' || pos === 'SS') return pl.pos.indexOf('INF') > -1;
    return false;
  }
  function fieldSVG(on, count, tap) {
    var s = '<svg class="field" viewBox="0 38 360 332" role="group" aria-label="Softball field">' +
      '<path d="M180 352L-33 139A301 301 0 0 1 393 139Z" fill="#5c8a37" stroke="#ffc72b" stroke-width="8"/>' +
      '<path d="M180 352L48 220A172 172 0 0 1 312 220Z" fill="#c9502e"/>' +
      '<path d="M180 352L-28 144M180 352L388 144" stroke="#fff" stroke-width="3" fill="none"/><circle cx="180" cy="262" r="32" fill="none" stroke="#fff" stroke-width="2.5"/>' +
      '<g fill="#fff"><path d="M180 163l8 8-8 8-8-8z"/><path d="M90 254l8 8-8 8-8-8z" transform="translate(1 0)"/><path d="M270 254l8 8-8 8-8-8z" transform="translate(-1 0)"/></g>';
    Object.keys(SPOT).forEach(function (k) {
      var p = SPOT[k], lit = on.indexOf(k) > -1;
      s += '<g class="spot' + (lit ? ' on' : '') + (tap ? ' tap' : '') + '" data-pos="' + k + '"' + (tap ? ' role="button" tabindex="0" aria-pressed="' + lit + '" aria-label="' + POSN[k] + (count ? ', ' + count[k] + ' players' : '') + '"' : '') + ' transform="translate(' + p[0] + ' ' + p[1] + ')"><circle r="25"/><text y="' + (count ? 0 : 6) + '">' + k + '</text>' + (count ? '<text class="ct" y="14">' + count[k] + '</text>' : '') + '</g>';
    });
    return s + '</svg>';
  }
  function onSpot(el, fn) {
    function go(e) { var g = e.target.closest && e.target.closest('.spot.tap'); if (!g) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } fn(g.getAttribute('data-pos')); }
    el.addEventListener('click', go); el.addEventListener('keydown', go);
  }

  /* ---------- chrome ---------- */
  var MAIN = [['teams.html', 'Teams'], ['players.html', 'Players'], ['wall.html', 'College wall'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['facility.html', 'Facility'], ['contact.html', 'Contact']];
  var MORE = [['new-player.html', 'New players'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['news.html', 'News']];
  var NAV = MAIN.slice(0, 5).concat([MORE[0], MAIN[5]], MORE.slice(1), [MAIN[6]]);
  function header() {
    var here = location.pathname.split('/').pop() || 'index.html';
    function lnk(n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="top' + (page === 'home' ? ' home' : '') + '"><div class="wrap bar"><a class="logo" href="index.html" aria-label="Arizona Storm Fastpitch home"><img src="img/logo.webp" width="760" height="337" alt="Arizona Storm Fastpitch"></a>' +
      '<nav class="desknav" aria-label="Main">' + MAIN.map(lnk).join('') + '<div class="more"><button type="button" aria-expanded="false" aria-controls="morelist"' + (MORE.some(function (n) { return n[0] === here; }) ? ' class="cur"' : '') + '>More<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true"><path d="M1.5 1.5L6 6l4.5-4.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg></button><div id="morelist" hidden>' + MORE.map(lnk).join('') + '</div></div></nav>' +
      '<button type="button" class="menu" aria-expanded="false" aria-controls="sheet"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 6h18M3 12h13M3 18h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>Menu</button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet-top"><img src="img/logo.webp" width="760" height="337" alt=""><button type="button" class="menu close">Close</button></div><nav aria-label="Menu">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav><p class="sheet-call">Questions? <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><div class="foot-row"><img src="img/logo.webp" width="760" height="337" alt="Arizona Storm Fastpitch" loading="lazy"><p>' + C.addr + ', Arizona<br><a href="' + tel(C.phone) + '">' + C.phone + '</a><br>501(c)(3) nonprofit club</p></div>' +
      '<p class="foot-links">' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</p>' +
      '<p class="foot-note">Sample site built for Arizona Storm Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function head(h, p, extra) { return '<section class="phead"><div class="wrap"><h1>' + h + '</h1>' + (p ? '<p class="lede">' + p + '</p>' : '') + (extra || '') + '</div></section>'; }
  function draw(html) { app.innerHTML = header() + '<main>' + html + '</main>' + footer(); drawEdges(); }

  /* ---------- shared pieces ---------- */
  function dateTile(e) { var a = dparts(e.s), b = dparts(e.e); return '<span class="dt"><i>' + MON[a.m] + (a.m === b.m ? '' : ' to ' + MON[b.m]) + '</i><b>' + a.d + '<em>to</em>' + b.d + '</b></span>'; }
  function evRow(e, showTeams) {
    var t = (e.t || []).map(team).filter(Boolean);
    return '<li class="ev">' + dateTile(e) + '<div><h3>' + esc(e.n) + '</h3><p>' + esc(e.l) + '</p>' + (showTeams && t.length ? '<p class="evt">' + t.map(function (x) { return '<a href="team.html?t=' + x.id + '">' + esc(full(x)) + '</a>'; }).join('') + '</p>' : '') + '</div></li>';
  }
  var INK = ['#16161a', '#c5281c', '#0b7a4b', '#d2500f', '#4c2f86', '#16161a', '#c5281c'];
  var HAND = ['h1', 'h2', 'h3'];
  function sig(n, c, i) {
    var r = rnd(n.length * 31 + n.charCodeAt(0) * 7 + n.charCodeAt(n.length - 1) + i), rot = (r() * 13 - 6.5).toFixed(1), k = INK[Math.floor(r() * INK.length)], f = HAND[Math.floor(r() * 3)];
    return '<span class="sig ' + f + '" style="color:' + k + ';transform:rotate(' + rot + 'deg)" data-q="' + esc((n + ' ' + c).toLowerCase()) + '">' + esc(n) + (c ? '<small>' + esc(c) + '</small>' : '') + '</span>';
  }
  function boardHTML(list, label, mid) {
    var h = '', m = Math.floor(list.length / 2);
    list.forEach(function (p, i) { if (mid && i === m) h += '<img class="board-logo" src="img/logo-ink.webp" width="760" height="333" alt="">'; h += sig(p[0], p[1], i); });
    return '<div class="board"><div class="sheetpaper">' + h + '</div><span class="plate">' + label + '</span></div>';
  }
  var PORT = [['Mataya Olson', 'UCF', 2027], ['Taylor Johns', 'Georgia', 2026], ['Sienna Caro', 'Duke', 2026], ['Kalani Higa', 'Cal Poly', 2026], ['Sydnee Williams', 'LSU', 2026], ['Madi Babasa', 'Arizona', 2026], ['Brooklyn Hart', 'Tulsa', 2028], ['Brielle Gardiner', 'Texas A&M', 2027], ['Deschanel Donovan', 'Oregon', 2027], ['Kelsey Rolls', 'San Diego', 2026], ['Violet Mitchell', 'Arizona', 2026], ['Mimi Botticelli', 'Boise State', 2026], ['Anna Plotke', 'Maryland', 2028], ['Aniyah Jaiman', 'Jacksonville State', 2026], ['Bri Smith', 'Utah State', 2026]];
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var FACE = { 'kalani-higa': 1, 'kelsey-rolls': 1, 'mataya-olson': 1, 'brooklyn-hart': 1, 'anna-plotke': 1 };
  /* a game ball signed in the same three pens as the wall */
  function ball(n, i) {
    var a = n.split(' '), first = a.shift(), last = a.join(' '), f = HAND[i % 3], st = '';
    [[58, 1], [262, -1]].forEach(function (c) {
      for (var t = -36; t <= 36; t += 12) { var g = t * Math.PI / 180, rx = 78, cx = c[0] - c[1] * 62, x = cx + c[1] * rx * Math.cos(g), y = 160 + 132 * Math.sin(g), nx = c[1] * Math.cos(g), ny = Math.sin(g) * .62; st += 'M' + (x - nx * 9 - ny * 3).toFixed(1) + ' ' + (y - ny * 9 - 5).toFixed(1) + 'L' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + (x + nx * 9).toFixed(1) + ' ' + (y + ny * 9 - 5).toFixed(1); }
    });
    var L = Math.max(first.length, last.length), fs = Math.min(f === 'h1' ? 38 : 54, (f === 'h1' ? 238 : f === 'h2' ? 400 : 330) / L);
    return '<svg class="ball" viewBox="0 0 320 320" aria-hidden="true"><circle cx="160" cy="160" r="138" fill="#ecee3f"/><path d="M160 298A138 138 0 0 0 287 106A150 150 0 0 1 104 286A138 138 0 0 0 160 298Z" fill="#c9cb22"/>' +
      '<path d="' + st + '" fill="none" stroke="#c5281c" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="' + f + '" style="font-size:' + fs.toFixed(1) + 'px" fill="#16161a" text-anchor="middle" transform="rotate(' + [-9, -6, -11][i % 3] + ' 160 160)"><text x="156" y="' + (160 - fs * .12).toFixed(1) + '">' + esc(first) + '</text><text x="164" y="' + (160 + fs * .82).toFixed(1) + '">' + esc(last) + '</text></g></svg>';
  }
  function snap(p, i) {
    var pl = D.players[slug(p[0])], in1 = (FACE[slug(p[0])] ? '<img src="img/players/' + slug(p[0]) + '.webp" width="320" height="320" loading="lazy" alt="' + esc(p[0]) + ', ' + esc(p[1]) + '">' : ball(p[0], i)) + '<b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + ', ' + p[2] + '</span>';
    var st = 'style="transform:rotate(' + ([-1.6, 1.2, -.7, 1.8, -1.1][i % 5]) + 'deg)"';
    return pl ? '<a class="snap" ' + st + ' href="player.html?p=' + pl.id + '">' + in1 + '</a>' : '<div class="snap" ' + st + '>' + in1 + '</div>';
  }

  /* ---------- sample forms ---------- */
  function fld(l, name, type, extra) { return '<label class="f"><span>' + l + '</span><input name="' + name + '" type="' + (type || 'text') + '" ' + (extra || '') + '></label>'; }
  function selF(l, name, opts) { return '<label class="f"><span>' + l + '</span><select name="' + name + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; }
  function wireForms() {
    $$('form[data-sample]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var d = document.createElement('div'); d.className = 'done'; d.setAttribute('tabindex', '-1');
        d.innerHTML = '<b>' + esc(f.getAttribute('data-ok') || 'Got it.') + '</b><p>This is a sample site, so nothing was sent. On the finished site this goes straight to the club.</p>';
        f.replaceWith(d); d.focus();
      });
    });
  }
  function phoneCard(t) { return '<p class="callus">' + (t || 'Rather talk to a person?') + ' Corey Mathis, president: <a href="' + tel(C.phone) + '">' + C.phone + '</a> or <a href="mailto:' + C.email + '">' + C.email + '</a></p>'; }

  /* ---------- 2026 finishes ----------
     Finishes and dated news: posts on https://www.facebook.com/profile.php?id=100057436420439 (read Dec 24, 2026)
     PGF divisions and places: PGF's own 2026 order of finish, https://pgfnationals.com/order-of-finish-1
     Sydnee Williams, PGF All-American Game: https://lsusports.net/news/2026/07/24/four-incoming-tigers-to-play-in-prestigious-2026-pgf-all-american-game
     Tairia Mims / Flowers: listed under UCLA on /az-storm-college-recruiting/; medals and current job from https://en.wikipedia.org/wiki/Tairia_Flowers
     2018 and 2023 PGF third places: read off the trophies in the club's own lobby photos (the age on the 2023 one cannot be read)
     Names in PORT: the 2026 National team sheet in the club's own site media, name printed beside each photo. Photos in a college uniform are not used; those players get a signed ball.
     New player steps: /new-player/  Family rules: the club's Parent Player Guidelines PDF  Tryout nights: the club's August 2026 flyer on Facebook */
  var PGF = [['3rd', 'Decker', '16U Platinum'], ['3rd', 'Captain', '16U Premier'], ['5th', 'Mathis', '18U Premier'], ['5th', 'Beach-Day', '14U Platinum'], ['5th', 'Boone/Ramirez', '14U Platinum']];
  var OTHER = [['2nd', 'Skaggs 16U', 'TCS Nationals, July 2026'], ['3rd', 'Mathis 18U', 'Top Club National Championship Invitational, 2026'], ['5th', 'Mathis 18U', 'PGF June Premier Invitational, 2026'], ['1st', 'Storm Carroll', 'Tournament champions, 5 and 0, September 2026']];
  function finish(L) { return '<ul class="fin">' + L.map(function (f) { return '<li><b>' + f[0].replace(/(\d)(\w+)/, '$1<sup>$2</sup>') + '</b><span><strong>' + f[1] + '</strong>' + f[2] + '</span></li>'; }).join('') + '</ul>'; }
  function photo(src, w, h, alt, cap) { return '<figure class="ph"><img src="img/' + src + '" width="' + w + '" height="' + h + '" loading="lazy" alt="' + esc(alt) + '">' + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>'; }

  var P = {};

  /* ================= HOME ================= */
  P.home = function () {
    var next = D.ev.filter(function (e) { return e.s >= TODAY; }).slice(0, 3);
    var wall = [], pick = [[2, [0, 1, 2, 6, 8, 25]], [1, [0, 1, 5]], [0, [0, 1, 5]], [3, [2, 3, 5]], [4, [1, 5, 14]], [5, [1, 2, 3]], [6, [0, 3, 7]]];
    pick.forEach(function (x) { x[1].forEach(function (n) { wall.push(D.classes[x[0]].l[n]); }); });
    wall.push(D.earlier.filter(function (x) { return x[0] === 'Tairia Mims'; })[0]);
    wall = wall.map(function (p, i) { return [i * 11 % wall.length, p]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    draw(
      '<section class="hero" id="find" data-finder><div class="storm wrap"><h1>Which Storm team is yours?</h1><p>Girls travel softball around Phoenix, 10U to 18U. Tap an age and follow the lightning.</p><p class="way"><a class="go" href="tryouts.html">New here? Tell us about your player</a></p></div>' + finderHTML(true) + '</section>' +

      '<section class="rain sec"><div class="wrap two"><div><h2>Next on the calendar</h2><p class="body">January is all in Arizona.</p><p><a class="go" href="schedule.html">See the 2026 storm track</a></p></div><ul class="evs">' + next.map(function (e) { return evRow(e, true); }).join('') + '</ul></div></section>' +

      '<section class="gold sec"><div class="wrap two wide-r"><div><h2>Five Storm teams finished in the top five at PGF Nationals last summer.</h2>' + finish(PGF) + '</div><div class="stack">' +
      photo('team-decker-16u.webp', 1300, 890, 'Storm Decker 16U with medals and the 2026 third place trophy', 'Decker 16U, third in Platinum, July 2026') + photo('team-mathis-18u.webp', 1300, 709, 'Storm Mathis 18U with medals and a nationals plaque', 'Mathis 18U, fifth in Premier, July 2026') + '</div></div></section>' +

      '<section class="wallbg sec"><div class="wrap"><div class="two"><div><h2>The wall in Tempe</h2><p class="body">Rick Beach started the Storm more than 36 years ago. Walk into our building today and you see framed boards covered in player signatures. We made one here for every name on our college list: ' + D.tot + ' players, ' + D.schools + ' schools.</p><p><a class="go" href="wall.html">Find a name on the wall</a></p><p class="body goldline"><a href="wall.html#gold">One of these names has an Olympic gold medal.</a></p></div><img class="wallpic" src="img/fac/signed-boards.webp" width="870" height="575" loading="lazy" alt="Framed boards covered in player signatures around the Storm logo at the club building in Tempe"></div>' + boardHTML(wall, 'College list', true) + '</div></section>' +

      '<section class="lab sec"><div class="wrap two"><div><h2>Our own building in Tempe</h2><p class="body">Climate controlled, with several cages. All of our teams train here, and hitters and coaches see the numbers right away.</p><ul class="gear"><li><b>Rapsodo</b>ball flight and spin</li><li><b>FlightScope</b>launch and trajectory</li><li><b>PitchLogic</b>pitching simulation and timing</li></ul><p class="addr"><a href="' + C.map + '" target="_blank" rel="noopener">' + C.addr + '</a></p><p><a class="go" href="facility.html">Look inside</a></p></div><div class="pair"><img src="img/fac/cage-lane.webp" width="667" height="1100" loading="lazy" alt="Hitting lane with red clay turf and white batter\'s box lines"><img src="img/fac/trophies.webp" width="741" height="1300" loading="lazy" alt="Trophy case with a PGF third place trophy, Storm shirts and signed boards above"></div></div></section>' +

      '<section class="huddle"><img src="img/huddle.webp" width="592" height="730" loading="lazy" alt="Storm players in black and gold jerseys with hands raised in a huddle"><div class="huddle-t"><h2>Want to play for the Storm?</h2><p>Tryouts for 2026-2027 were in August, and players do join mid season. Tell us about your daughter and the coach for her age can call you.</p><p><a class="go dark" href="tryouts.html">Tell us about your player</a></p></div></section>'
    );
    mountFinder($('[data-finder]'), {});
  };

  /* ================= TEAMS ================= */
  P.teams = function () {
    var want = AGES.indexOf(qs('age')) > -1 ? qs('age') : '16U';
    draw('<section class="hero teamsky" data-finder><div class="storm wrap"><h1>Every Storm team</h1><p>Most teams go by the coach\'s last name. Tap an age.</p></div>' + finderHTML(false) + '</section>' +
      '<section class="rain sec" id="names"><div class="wrap"><h2>Know the coach\'s name?</h2><label class="search"><span>Type a team or coach</span><input type="search" id="tq" placeholder="Captain, Wick, Garcia" autocomplete="off"></label><div class="agegrid" id="tl"></div></div></section>');
    mountFinder($('[data-finder]'), { sel: want, keep: true });
    function list(q) {
      q = q.trim().toLowerCase();
      var h = AGES.slice().reverse().map(function (a) {
        var L = byAge(a).filter(function (t) { return !q || (full(t) + ' ' + t.co.concat(t.asst).join(' ')).toLowerCase().indexOf(q) > -1; });
        return L.length ? '<div class="ageblk"><h3><span>' + a + '</span></h3><ul>' + L.map(function (t) { return '<li><a href="team.html?t=' + t.id + '"><b>' + esc(t.n) + '</b><span>' + esc(t.co.length ? names(t.co) : 'Coach ' + t.n) + '</span></a></li>'; }).join('') + '</ul></div>' : '';
      }).join('');
      $('#tl').innerHTML = h || '<p class="body">No team matches that. Try a last name, or call Corey at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>';
    }
    var q0 = qs('q') || ''; $('#tq').value = q0; list(q0); if (q0) $('#names').scrollIntoView(); $('#tq').addEventListener('input', function () { list(this.value); });
  };

  /* ================= ONE TEAM ================= */
  P.team = function () {
    var t = team(qs('t')) || team('16u-national'), kin = byAge(t.age), older = /18U|16U/.test(t.age), dk = /decker/.test(t.id), nat = t.id === '18u-national';
    document.title = full(t) + ' | Arizona Storm Fastpitch';
    var R = t.r.map(function (x) { return typeof x === 'string' ? D.players[x] : x; });
    /* nine current names or more is a roster. Fewer is a few players worth a look, and the form leads the page. */
    var roster = R.filter(function (p) { return !p.sheet; }).length > 8, lead = roster || nat, ros = '';
    if (R.length) {
      var yrs = {}; R.forEach(function (p) { (yrs[p.g] = yrs[p.g] || []).push(p); });
      ros = Object.keys(yrs).sort().map(function (y) {
        return '<div class="cls"><h3>Class of ' + y + '</h3><ul class="ros">' + yrs[y].map(function (p) {
          var i = (p.img ? '<img class="rosface" src="img/players/' + p.id + '.webp" width="320" height="320" loading="lazy" alt="">' : '<span class="no' + (p.num ? '' : ' ring') + '">' + esc(p.num) + '</span>') + '<span class="nm"><b>' + esc(p.n) + '</b><i>' + p.pos.slice(0, 4).map(function (z) { return POSN[z]; }).join(', ') + (p.img && p.num ? (p.pos.length ? ', number ' : 'Number ') + p.num : '') + '</i>' + (p.c ? '<em>' + esc(college(p.n) || p.c) + '</em>' : '') + '</span>';
          return '<li>' + (p.id ? '<a href="player.html?p=' + p.id + '">' + i + '</a>' : '<div>' + i + '</div>') + '</li>';
        }).join('') + '</ul></div>';
      }).join('');
    }
    var ev = D.ev.filter(function (e) { return e.t.indexOf(t.id) > -1; }), up = ev.filter(function (e) { return e.s >= TODAY; }), past = ev.filter(function (e) { return e.s < TODAY && e.s >= '2026-08-01'; }).reverse();
    var beach = ['team-national-beach.webp', 1194, 838, 'The 18U, 16U and 14U National Teams on the beach', 'The 18U, 16U and 14U National Teams, October 2026'];
    var pic = { '18u-national': ['team-mathis-18u.webp', 1300, 709, 'Mathis 18U with medals at the 2026 PGF Nationals', 'Mathis 18U, 2026 PGF Nationals'], '16u-national': beach, '14u-national': beach, '16u-decker': ['team-decker-16u.webp', 1300, 890, 'Decker 16U with medals and the 2026 third place trophy', 'Decker 16U, 2026 PGF Nationals'] }[t.id];
    var list = R.length ? '<h2>' + (roster ? 'Roster' : 'Players to watch') + '</h2><p class="note">' + (nat ? 'The five with a college next to their name are from last season\'s National team sheet, April 2026.' : !older ? 'Last initials only for our younger players.' : roster ? 'College coaches: tap a player for her page.' : 'Players with a public recruiting profile. College coaches: tap one for her page.') + '</p>' + ros : '';
    var ask = '<h2>Ask about this team</h2><p class="body">Have a player for Storm ' + esc(full(t)) + '? Send a few details and ' + (t.co.length ? 'Coach ' + esc(t.co[0].split(' ').slice(-1)[0]) : 'the coach') + ' can get back to you about practice times, open spots and what a season looks like.</p>' + askForm(t);
    draw('<section class="phead teamhead"><div class="wrap"><div class="bigpuff"><b>' + t.age + '</b></div><div><h1>' + esc(t.n) + '</h1><p class="lede">' + (t.co.length ? (t.co.length > 1 ? 'Coaches ' : 'Coach ') + esc(names(t.co)) : 'Coach ' + esc(t.n)) + (t.asst.length ? '<br><span class="asst">with ' + esc(names(t.asst)) + '</span>' : '') + '</p></div></div></section>' + shelfEdge() +
      '<section class="rain sec undershelf"><div class="wrap two' + (lead ? ' wide-l' : '') + '"><div>' + (lead ? list : ask + (list ? '<div class="watch">' + list + '</div>' : '')) +
      '</div><aside>' + (pic ? photo.apply(null, pic) : '') + (up.length ? '<h2>Coming up</h2><ul class="evs">' + up.map(function (e) { return evRow(e); }).join('') + '</ul>' : '') + (past.length ? '<h2>Fall 2026</h2><ul class="evs">' + past.map(function (e) { return evRow(e); }).join('') + '</ul>' : '') +
      (dk ? '<h2>College coaches</h2><p class="body">Storm Decker players with a recruiting profile are all on the players page.</p><p><a class="go" href="players.html?g=decker">See the Decker players</a></p>' : '') +
      '<h2>More ' + t.age + ' teams</h2><p class="kin">' + kin.map(function (k) { return k.id === t.id ? '' : '<a href="team.html?t=' + k.id + '">' + esc(k.n) + '</a>'; }).join('') + '</p></aside></div></section>' +
      (lead ? '<section class="gold sec"><div class="wrap narrow">' + ask + '</div></section>' : ''));
    wireForms();
  };
  function askForm(t) { return '<form class="form" data-sample data-ok="Thanks. Your note is ready for Storm ' + esc(full(t)) + '.">' + fld('Your name', 'n', 'text', 'required autocomplete="name"') + fld('Phone or email', 'c', 'text', 'required') + '<div class="f2">' + fld('Player\'s first name', 'p') + fld('Birth year', 'b', 'text', 'inputmode="numeric" maxlength="4"') + '</div><button class="btn">Send to the coach</button><p class="tiny">Sample form. Nothing is sent.</p></form>'; }

  /* ================= PLAYERS BOARD ================= */
  P.players = function () {
    var grp = D.groups[qs('g')] ? qs('g') : null;
    var ALL = Object.keys(D.players).map(function (k) { return D.players[k]; }).filter(function (p) { return !grp || p.t[0] === grp; }).sort(function (a, b) { var x = a.n.split(' ').pop(), y = b.n.split(' ').pop(); return x < y ? -1 : x > y ? 1 : 0; });
    var pos = null, yr = null, open = false, ONE = { P: 'pitcher', C: 'catcher', '1B': 'first base', '2B': 'second base', '3B': 'third base', SS: 'shortstop', LF: 'left field', CF: 'center field', RF: 'right field' };
    draw('<section class="phead"><div class="wrap"><h1>College coaches, tap the position you need</h1><p class="lede">' + (grp ? 'Storm ' + D.groups[grp].n + ' players only. <a href="players.html">Show everyone</a>' : 'Storm players, classes of 2027 to 2030, with a public recruiting profile.') + '</p></div></section>' + shelfEdge() +
      '<section class="turf sec undershelf board9"><div class="wrap two"><div class="fieldbox" id="fb"></div><div id="res"><h2 id="cnt" aria-live="polite"></h2><div class="chips yrs" id="yr"></div><div id="pl"></div><p id="more"></p></div></div></section>' +
      '<section class="rain sec"><div class="wrap narrow"><h2>Seeing us in person</h2><p class="body">Our organizational workouts typically draw 30 to 50 schools. For a full profile sheet, film or a coach\'s number, call Corey Mathis at <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p><p><a class="go" href="schedule.html">Where our teams play next</a></p></div></section>');
    function inY(p) { return !yr || p.g === yr; }
    function row(p) {
      var c = p.c ? college(p.n) || p.c : null, u = unit(p);
      return '<li><a href="player.html?p=' + p.id + '">' + (p.img ? '<img src="img/players/' + p.id + '.webp" width="320" height="320" loading="lazy" alt="">' : '<span class="yr' + (p.num ? '' : ' ring') + '">' + esc(p.num) + '</span>') + '<span class="nm"><b>' + esc(p.n) + '</b><i>Class of ' + p.g + ', ' + (p.pos.length ? p.pos.slice(0, 3).join(', ') + ', ' : '') + esc(u.n) + '</i>' + (c ? '<em>' + esc(c) + '</em>' : '') + '</span></a></li>';
    }
    function run() {
      /* the number on each spot counts only players who list that exact spot; plain OF and INF listings get their own group below */
      var ct = {}; Object.keys(SPOT).forEach(function (k) { ct[k] = ALL.filter(function (p) { return inY(p) && exact(p, k); }).length; });
      $('#fb').innerHTML = fieldSVG(pos ? [pos] : [], ct, true);
      $('#yr').innerHTML = [null, 2027, 2028, 2029, 2030].map(function (y) { return '<button type="button" class="chip' + (y === yr ? ' on' : '') + '" data-y="' + (y || '') + '" aria-pressed="' + (y === yr) + '"' + (y ? '' : ' aria-label="All classes"') + '>' + (y || 'All') + '</button>'; }).join('');
      var A = ALL.filter(function (p) { return inY(p) && (!pos || exact(p, pos)); }), B = pos ? ALL.filter(function (p) { return inY(p) && !exact(p, pos) && plays(p, pos); }) : [], out = /F$/.test(pos || '');
      var n = A.length, a = open || n < 19 ? A : A.slice(0, 14), b = open ? B : B.slice(0, 6);
      $('#cnt').textContent = (!pos ? n + ' player' + (n === 1 ? '' : 's') : pos === 'P' || pos === 'C' ? n + ' ' + ONE[pos] + (n === 1 ? '' : 's') : n + (n === 1 ? ' plays ' : ' play ') + ONE[pos]) + (yr ? ', class of ' + yr : '');
      $('#pl').innerHTML = (a.length ? '<ul class="plist">' + a.map(row).join('') + '</ul>' : '<p class="none">' + (B.length ? 'Nobody in this class lists that exact spot.' : 'Nobody in this class lists it. Try all classes.') + '</p>') +
        (b.length ? '<h3 class="sub">' + B.length + ' more listed ' + (out ? 'as outfield' : 'as infield') + '</h3><ul class="plist">' + b.map(row).join('') + '</ul>' : '');
      $('#more').innerHTML = A.length + B.length > a.length + b.length ? '<button type="button" class="btn" id="mb">' + (B.length ? 'Show everyone' : 'Show all ' + n) + '</button>' : '';
      var mb = $('#mb'); if (mb) mb.onclick = function () { open = true; run(); };
    }
    /* after a tap, put the field at the top of the screen so the number, the classes and the first names all show under it */
    function show() {
      var f = $('#fb').getBoundingClientRect(), l = $('#pl').getBoundingClientRect();
      if (l.top + 150 > innerHeight && f.top > 8) scrollBy({ top: Math.min(f.top - 8, l.top + 150 - innerHeight + 60), behavior: 'smooth' });
    }
    run(); onSpot($('#fb'), function (k) { pos = pos === k ? null : k; open = false; run(); var g = $('#fb .spot[data-pos="' + k + '"]'); if (g && g.focus) g.focus({ preventScroll: true }); show(); });
    $('#yr').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; yr = +b.getAttribute('data-y') || null; open = false; run(); show(); });
  };

  /* ================= ONE PLAYER ================= */
  P.player = function () {
    var p = D.players[qs('p')] || D.players['cora-bane'], u = unit(p);
    document.title = p.n + ', ' + p.g + ' | Arizona Storm Fastpitch';
    var lit = Object.keys(SPOT).filter(function (k) { return plays(p, k); });
    var com = college(p.n);
    /* players read off last season's National sheet get no team calendar */
    var ev = p.sheet ? [] : D.ev.filter(function (e) { return p.t.some(function (x) { return e.t.indexOf(x) > -1; }); }), up = ev.filter(function (e) { return e.s >= TODAY; }), past = ev.filter(function (e) { return e.s < TODAY && e.s >= '2026-08-01'; }).slice(-4).reverse();
    var first = p.n.split(' ')[0];
    draw('<section class="phead playerhead"><div class="wrap">' + (p.img ? '<img class="face" src="img/players/' + p.id + '.webp" width="320" height="320" alt="' + esc(p.n) + '">' : p.num ? '<div class="bigpuff"><b>' + esc(p.num) + '</b></div>' : '') + '<div><h1>' + esc(p.n) + '</h1><p class="lede">Class of ' + p.g + (p.img && p.num ? ', number ' + p.num : '') + '<br><a href="' + u.href + '">' + esc(u.label) + '</a>' + (com ? '<br><strong class="com">Committed: ' + esc(com) + '</strong>' : '') + '</p></div></div></section>' + shelfEdge() +
      (lit.length ? '<section class="turf sec undershelf"><div class="wrap two"><div class="fieldbox">' + fieldSVG(lit, null, false) + '</div><div><h2>Where ' + esc(first) + ' plays</h2><p class="poslist">' + p.pos.map(function (z) { return '<span>' + POSN[z] + '</span>'; }).join('') + '</p><p class="body">Coach: ' + esc(names(u.co)) + '</p></div></div></section>' : '') +
      '<section class="rain sec' + (lit.length ? '' : ' undershelf') + '"><div class="wrap two"><div>' + (up.length ? '<h2>See her next</h2><ul class="evs">' + up.map(function (e) { return evRow(e); }).join('') + '</ul>' : past.length ? '<h2>Where her team played this fall</h2><ul class="evs">' + past.map(function (e) { return evRow(e); }).join('') + '</ul>' : '<h2>See her play</h2><p class="body">Call Corey Mathis at <a href="' + tel(C.phone) + '">' + C.phone + '</a> and he will tell you where the team is next.</p>') + '</div><div><h2>College coaches</h2><p class="body">Send questions about ' + esc(first) + ' to the club and we will get back to you.</p><form class="form" data-sample data-ok="Thanks, Coach. Your note about ' + esc(first) + ' is ready for the club.">' + fld('Coach name', 'n', 'text', 'required autocomplete="name"') + fld('School', 's', 'text', 'required') + fld('Email', 'e', 'email', 'required autocomplete="email"') + '<button class="btn">Ask about ' + esc(first) + '</button><p class="tiny">Sample form. Nothing is sent.</p></form></div></div></section>');
    wireForms();
  };

  /* ================= THE WALL ================= */
  P.wall = function () {
    var B = [['2026', D.classes[2].l], ['2027 and 2028', D.classes[1].l.concat(D.classes[0].l)], ['2025', D.classes[3].l], ['2024', D.classes[4].l], ['2023', D.classes[5].l], ['2022', D.classes[6].l], ['Before 2022', D.earlier]], cur = 0;
    var EV = D.classes.reduce(function (a, c) { return a.concat(c.l.map(function (x) { return [x[0], x[1], c.y]; })); }, []).concat(D.earlier.map(function (x) { return [x[0], x[1], 'before 2022']; }));
    draw('<section class="phead"><div class="wrap"><h1>' + D.tot + ' names on the wall</h1><p class="lede">Every player on the Storm\'s college list, at ' + D.schools + ' schools. Find your name, or your school.</p></div></section>' + shelfEdge() +
      '<section class="wallbg sec undershelf"><div class="wrap"><label class="search"><span>Search a name or a college</span><input type="search" id="wq" placeholder="Arizona, Texas, Kroening" autocomplete="off"></label><div class="chips wallchips" id="wc"></div><div id="wb"></div></div></section>' +
      '<section class="rain sec"><div class="wrap"><h2>Off the 18U National roster</h2><p class="body">Fifteen players from the 2026 National team sheet and the colleges they picked.</p><div class="snaps">' + PORT.map(snap).join('') + '</div></div></section>' +
      (function () { var A = window.STORM_ALUMNI || []; return A.length ? '<section class="gold sec"><div class="wrap"><h2>A few who went before them</h2><div class="snaps">' + A.map(function (p, i) { return '<div class="snap" style="transform:rotate(' + ([1.3, -1.2, .8, -1.7, 1.1][i % 5]) + 'deg)"><img src="img/alumni/' + p[3] + '.webp" width="320" height="320" loading="lazy" alt="' + esc(p[0]) + '"><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + (p[2] ? ', ' + p[2] : '') + '</span></div>'; }).join('') + '</div></div></section>' : ''; })() +
      '<section class="medal sec" id="gold"><div class="wrap two"><div><h2>One of them has an Olympic gold medal</h2><p class="body">Tairia Mims is on our list under UCLA. As Tairia Flowers she won gold with the United States in Athens in 2004 and silver in Beijing in 2008. Today she is the head coach at Loyola Marymount.</p></div><div><h2>Three came back to help run it</h2><p class="body">Brittany DeLorenzo (Lavine) played at Brown and coaches <a href="team.html?t=16u-lavine">16U Lavine</a>. Erica Beach played at Arizona State and coaches <a href="team.html?t=12u-beach">12U Beach</a>. Rylee Burgarello (Holtorf) played at Washington and sits on our board.</p></div></div></section>');
    function board() {
      $('#wc').innerHTML = B.map(function (b, i) { return '<button type="button" class="chip' + (i === cur ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + (i === cur) + '">' + b[0] + '</button>'; }).join('');
      $('#wb').innerHTML = boardHTML(B[cur][1], B[cur][0] + ', ' + B[cur][1].length + ' names', true);
    }
    board(); if (location.hash === '#gold') $('#gold').scrollIntoView(); $('#wc').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; cur = +b.getAttribute('data-i'); $('#wq').value = ''; board(); });
    $('#wq').addEventListener('input', function () {
      var q = this.value.trim().toLowerCase(); if (q.length < 2) { board(); return; }
      var L = EV.filter(function (x) { return (x[0] + ' ' + x[1]).toLowerCase().indexOf(q) > -1; });
      $$('#wc .chip').forEach(function (c) { c.classList.remove('on'); });
      $('#wb').innerHTML = L.length ? boardHTML(L.map(function (x) { return [x[0], x[1] + (typeof x[2] === 'number' ? ' ' + x[2] : '')]; }), L.length + (L.length === 1 ? ' name' : ' names') + ' found', false) : '<div class="board"><div class="sheetpaper"><p class="nohit">No one by that name yet.</p></div></div>';
    });
  };

  /* ================= SCHEDULE: STORM TRACK ================= */
  var REG = { home: ['Around Phoenix', /, AZ$|^Arizona$/], ca: ['Southern California', /CA$/], tx: ['Texas', /TX$/], fl: ['Florida', /FL$/], ga: ['Georgia', /GA$/], co: ['Colorado', /CO$/], ks: ['Kansas', /KS$/], il: ['Illinois', /IL$/] };
  P.schedule = function () {
    var up = D.ev.filter(function (e) { return e.s >= TODAY; }), past = D.ev.filter(function (e) { return e.s < TODAY; }).reverse(), sel = 'co', G = D.geo;
    draw('<section class="track"><div class="wrap"><h1>Where the Storm hits</h1><p class="lede">Eight states since June. Tap a strike to see who played there.</p></div><div class="mapwrap wrap" id="map"></div><p class="wrap key">The number is how many events we played there since June.</p></section>' +
      '<section class="rain sec"><div class="wrap two"><div><h2 id="rh"></h2><ul class="evs" id="rl"></ul></div><div><h2>Coming up</h2><ul class="evs">' + up.map(function (e) { return evRow(e, true); }).join('') + '</ul><p class="note">Dates come from the calendars our teams keep on SportsRecruits. Teams add events all season, so check with your coach before you book a room.</p></div></div></section>' +
      '<section class="gold sec"><div class="wrap two"><div><h2>2026 PGF Nationals</h2>' + finish(PGF) + '</div><div><h2>Also in 2026</h2>' + finish(OTHER) + '<p class="note">Highlights the club posted, not every result.</p></div></div></section>');
    function map() {
      var r = rnd(4), h = G.pt.home, s = '<svg class="usmap" viewBox="-14 -10 1028 ' + (G.h + 24) + '" role="group" aria-label="Map of states where Storm teams played"><path class="us" d="' + G.us + '"/>';
      Object.keys(G.st).forEach(function (k) { s += '<path class="st' + (k === 'AZ' ? ' az' : '') + (sel === (k === 'AZ' ? 'home' : k.toLowerCase()) ? ' on' : '') + '" d="' + G.st[k] + '"/>'; });
      /* one forked strike out of Tempe: Kansas carries on to Illinois, Texas carries on to Florida */
      var B = [['home', 'ca', 13, 6], ['home', 'co', 17, 6], ['home', 'ks', 20, 10], ['ks', 'il', 10, 4], ['home', 'ga', 18, 4], ['home', 'tx', 20, 10], ['tx', 'fl', 10, 4]].map(function (q) { var a = G.pt[q[0]], p = G.pt[q[1]], dx = p[0] - a[0], dy = p[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); return taper(jag(a[0], a[1], p[0], p[1], Math.max(3, Math.round(L / 66)), Math.min(17, 7 + L * .03), r), q[2], q[3]); });
      s += B.map(bolt).join('') + B.map(boltFill).join('');
      Object.keys(G.pt).forEach(function (k) {
        var p = G.pt[k], n = past.filter(function (e) { return REG[k][1].test(e.l); }).length;
        s += '<g class="hit' + (sel === k ? ' on' : '') + '" role="button" tabindex="0" data-k="' + k + '" aria-pressed="' + (sel === k) + '" aria-label="' + REG[k][0] + ', ' + n + ' events" transform="translate(' + p[0] + ' ' + p[1] + ')"><circle r="58" class="ghost"/><circle r="' + (k === 'home' ? 40 : 34) + '"/><text y="13">' + n + '</text></g>';
      });
      $('#map').innerHTML = s + '</svg>';
      var L = past.filter(function (e) { return REG[sel][1].test(e.l); });
      $('#rh').textContent = REG[sel][0] + ', ' + L.length + (L.length === 1 ? ' event' : ' events'); $('#rl').innerHTML = L.map(function (e) { return evRow(e, true); }).join('');
    }
    map();
    function go(e) { var g = e.target.closest && e.target.closest('.hit'); if (!g) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } sel = g.getAttribute('data-k'); map(); var x = $('#map .hit[data-k="' + sel + '"]'); if (x && x.focus) x.focus({ preventScroll: true }); }
    $('#map').addEventListener('click', go); $('#map').addEventListener('keydown', go);
  };

  /* ================= TRYOUTS ================= */
  P.tryouts = function () {
    var on = [], want = AGES.indexOf(qs('age')) > -1 ? qs('age') : null;
    draw('<section class="huddle first lineup"><img src="img/team-lineup.webp" width="1300" height="792" alt="Eighteen Storm players in black jerseys and pinstripe pants lined up on the grass"><div class="huddle-t"><h1>Tell us about your player</h1><p>Our 2026-2027 tryouts ran August 3 to 8. Players do join mid season, so do not wait for next summer to say hello.</p></div></section>' +
      '<section class="gold sec formsec"><div class="wrap two"><form class="form" data-sample id="tf" data-ok="Thanks. She is on the list."><h2>About her</h2><div class="f2">' + fld('Player\'s first name', 'p', 'text', 'required') + fld('Birth year', 'b', 'text', 'inputmode="numeric" maxlength="4" required') + '</div><p class="flabel">Age group</p><div class="chips" id="ag">' + AGES.map(function (a) { return '<button type="button" class="chip' + (a === want ? ' on' : '') + '" data-a="' + a + '" aria-pressed="' + (a === want) + '">' + a + '</button>'; }).join('') + '<button type="button" class="chip" data-a="7 or 8 years old" aria-pressed="false">7 or 8 years old</button></div>' +
      '<p class="flabel">Tap where she plays</p><div class="fieldbox small" id="tfb"></div><p class="picked" id="pk" aria-live="polite"></p>' + fld('Team she plays for now', 't') + '<h2>About you</h2>' + fld('Your name', 'n', 'text', 'required autocomplete="name"') + '<div class="f2">' + fld('Phone', 'ph', 'tel', 'required autocomplete="tel"') + fld('Email', 'e', 'email', 'autocomplete="email"') + '</div><button class="btn">Send it to the Storm</button><p class="tiny">Sample form. Nothing is sent.</p></form>' +
      '<div class="how"><h2>How our tryouts run</h2><ul class="steps"><li><b>5:30</b><span>Check in.</span></li><li><b>6:00</b><span>Workout with the coaches for your age group.</span></li><li><b>8:30</b><span>Done for the night.</span></li></ul><p class="body">In August each age had its own night: National teams first, then 18U, 16U, 14U, 12U and 10U through the week.</p><p class="body">In the Phoenix area we have coaching in place from 7 and 8 year olds through seniors in high school.</p>' + phoneCard() + '</div></div></section>');
    function fd() { $('#tfb').innerHTML = fieldSVG(on, null, true); $('#pk').textContent = on.length ? names(on.map(function (k) { return POSN[k]; })) : 'Pick as many as you like.'; }
    fd(); onSpot($('#tfb'), function (k) { var i = on.indexOf(k); if (i > -1) on.splice(i, 1); else on.push(k); fd(); });
    $('#ag').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; $$('#ag .chip').forEach(function (c) { var o = c === b; c.classList.toggle('on', o); c.setAttribute('aria-pressed', o); }); });
    wireForms();
  };

  /* ================= NEW PLAYER ================= */
  P.newplayer = function () {
    var KEY = 'azstorm_new', st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
    var S = [['Order your player pack', 'It comes with pants. There are two packs: one for National teams and one for everyone else. The custom jerseys run big, so go one size down.', C.nike, 'Open the Nike store'], ['Order your helmet and bat bag', 'These come from the Cleats store.', C.cleats, 'Open the Cleats store'], ['Do the paperwork and pay the fee', 'Everything is on one form. Try the sample below.', '#paper', 'Go to the form']];
    draw(head('New to the Storm? Do these three things.', 'Tick them off as you go. Your phone remembers where you left off.') + shelfEdge() +
      '<section class="rain sec undershelf"><div class="wrap narrow"><ol class="todo" id="td"></ol><p class="note">Every player orders a new pack each season, unless she joined mid season the year before. Single jerseys cannot be ordered on their own.</p></div></section>' +
      '<section class="turf sec"><div class="wrap narrow"><h2>What we ask of every family</h2><ul class="asks"><li>Be on the field and warming up 15 minutes before practice or a game.</li><li>If she has to miss, she calls or emails the coach herself. Not mom, not dad.</li><li>Only players and coaches in the dugout. Pack drinks and snacks ahead of time.</li><li>Playing time is earned, and the coaches decide it.</li></ul><p class="note">The short version of our parent and player guidelines.</p></div></section>' +
      '<section class="gold sec" id="paper"><div class="wrap narrow"><h2>Player paperwork</h2><form class="form" data-sample data-ok="Paperwork filled in."><div class="f2">' + fld('Player\'s name', 'p', 'text', 'required') + fld('Birth year', 'b', 'text', 'inputmode="numeric" maxlength="4"') + '</div>' + selF('Storm team', 't', D.teams.map(full)) + fld('Parent or guardian', 'g', 'text', 'required autocomplete="name"') + '<div class="f2">' + fld('Phone', 'ph', 'tel', 'autocomplete="tel"') + fld('Email', 'e', 'email', 'autocomplete="email"') + '</div><label class="ck"><input type="checkbox" required><span>I have read the parent and player guidelines.</span></label><button class="btn">Finish paperwork</button><p class="tiny">Sample form. Nothing is sent and no card is asked for. On the finished site the fee is paid here too.</p></form>' + phoneCard('Stuck on a step?') + '</div></section>');
    function dr() { $('#td').innerHTML = S.map(function (s, i) { return '<li class="' + (st[i] ? 'ok' : '') + '"><button type="button" class="tick" data-i="' + i + '" aria-pressed="' + !!st[i] + '" aria-label="Mark step ' + (i + 1) + ' done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg><b>' + (i + 1) + '</b></button><div><h2>' + s[0] + '</h2><p>' + s[1] + '</p><a class="go" href="' + s[2] + '"' + (s[2][0] === '#' ? '' : ' target="_blank" rel="noopener"') + '>' + s[3] + '</a></div></li>'; }).join(''); }
    dr(); $('#td').addEventListener('click', function (e) { var b = e.target.closest('.tick'); if (!b) return; var i = b.getAttribute('data-i'); st[i] = !st[i]; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (x) { } dr(); });
    wireForms();
  };

  /* ================= FACILITY ================= */
  P.facility = function () {
    draw(head('Storm headquarters', 'Climate controlled training space in Tempe. All of our teams train here.', '<p class="addr"><a class="go" href="' + C.map + '" target="_blank" rel="noopener">' + C.addr + '</a></p>') +
      '<section class="cages"><img src="img/fac/cage-lane.webp" width="667" height="1100" alt="Long hitting lane with netting and a gold stripe along the black wall"><img src="img/fac/cage-plate.webp" width="672" height="1100" alt="Home plate and batter\'s box on red clay turf inside the cage"></section>' +
      '<section class="gold sec"><div class="wrap"><h2>What the building measures</h2><ul class="tools"><li><b>Rapsodo</b><span>Ball flight and spin data.</span></li><li><b>FlightScope</b><span>Launch numbers and the full path of the ball in 3D.</span></li><li><b>PitchLogic</b><span>Pitching simulation and timing drills.</span></li><li><b>Video</b><span>Watch the swing back next to the numbers, right away.</span></li></ul><p class="body">The cages adjust, the machines are automated, and coaches use the numbers to work on exit velocity, launch angle, plate discipline and pitch recognition.</p></div></section>' +
      '<section class="clay sec"><div class="wrap two lobby"><div><h2>In the lobby</h2><p class="body">Signed boards on the wall, hats and trophies underneath. We made our own version of those boards for <a href="wall.html">the college wall</a>.</p>' + photo('fac/signed-boards.webp', 870, 575, 'Framed boards covered in player signatures around the Storm logo', 'The signed boards') + '</div><div class="facgrid">' + photo('fac/trophies.webp', 741, 1300, 'Trophy case with a PGF third place trophy, Storm shirts and signed boards above', 'PGF third place, Premier, 2023') + photo('fac/hats.webp', 753, 1300, 'Storm hats, a PGF trophy and signed boards in the lobby', 'PGF third place, 14U Premier, 2018') + '</div></div></section>' +
      '<section class="rain sec"><div class="wrap narrow"><h2>Want to see it?</h2><p class="body">We are at <a href="' + C.map + '" target="_blank" rel="noopener">' + C.addr + '</a>. Call first and set a time.</p>' + phoneCard('Talk to') + '</div></section>');
  };

  /* ================= COACHES / ABOUT ================= */
  P.coaches = function () {
    var BD = [['Corey Mathis', 'President and CEO'], ['Deryk Sexton', 'Vice President'], ['Beckie Mathis', 'Treasurer'], ['Steve Captain', 'Secretary and Operations'], ['Brad Downes', 'Softball Operations'], ['Todd Judge', 'Director of Player Development'], ['Rick Beach', 'Founder and Director'], ['James Carroll', 'Director'], ['Kailey Pomeroy', 'Director'], ['Rylee Burgarello (Holtorf)', 'Director']];
    draw(head('The people running the Storm', 'Rick Beach founded the Storm more than 36 years ago. Corey Mathis runs it today and coaches the 18U National team.') + shelfEdge() +
      '<section class="rain sec undershelf"><div class="wrap two wide-l"><div><h2>Coaches by age</h2>' + AGES.slice().reverse().map(function (a) { return '<div class="ageblk"><h3><span>' + a + '</span></h3><ul>' + byAge(a).map(function (t) { return '<li><a href="team.html?t=' + t.id + '"><b>' + esc(t.co.length ? names(t.co) : 'Coach ' + t.n) + '</b><span>' + esc(t.n) + (t.asst.length ? ', with ' + esc(names(t.asst)) : '') + '</span></a></li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' +
      '<aside><h2>Board of directors</h2><ul class="bd">' + BD.map(function (b) { return '<li><b>' + b[0] + '</b><span>' + b[1] + '</span></li>'; }).join('') + '</ul></aside></div></section>' +
      '<section class="gold sec"><div class="wrap two"><div><h2>What we are</h2><p class="body">A state and federally registered 501(c)(3) nonprofit girls fastpitch club. Our teams play on the best fields against the best competition, and we are the only Arizona organization with Premier division berths at Premier Girls Fastpitch in every age group.</p><p class="body">We expect a lot: commitment, hard work, sacrifice, teamwork and accountability.</p></div><div><h2>Help pay for it</h2><p class="body">We are always looking for partners and sponsors. The Storm is a registered nonprofit, EIN ' + C.ein + '.</p>' + phoneCard('To sponsor a team, talk to') + '</div></div></section>');
  };

  /* ================= PHOTOS ================= */
  P.photos = function () {
    var G = [['team-national-beach.webp', 1194, 838, 'National Teams in black Storm hoodies on the beach at sunset', '18U, 16U and 14U National Teams, October 2026'],
      ['team-decker-16u.webp', 1300, 890, 'Decker 16U with medals and a trophy', 'Decker 16U, third in Platinum, July 2026'], ['team-lineup.webp', 1300, 792, 'Eighteen Storm players in black jerseys and pinstripe pants lined up in front of the PGF tent', 'Storm at PGF, July 2026'], ['team-mathis-18u.webp', 1300, 709, 'Mathis 18U with medals and a plaque', 'Mathis 18U, fifth in Premier, July 2026'], ['team-pgf-banner.webp', 1272, 780, 'Fifteen Storm players under the PGF National Championships banner', 'Under the PGF Nationals banner, July 2026'], ['huddle.webp', 592, 730, 'Storm players in black and gold with hands raised in a huddle', 'Hands up in the huddle, June 2026'],
      ['fac/signed-boards.webp', 870, 575, 'Framed boards covered in player signatures', 'The signed boards'], ['fac/hats.webp', 753, 1300, 'Hats, trophies and signed boards in the lobby', 'Hats and trophies in the lobby'], ['fac/trophies.webp', 741, 1300, 'Trophy case under the signed boards', 'The trophy case'], ['fac/cage-lane.webp', 667, 1100, 'Hitting lane at Storm headquarters', 'Hitting lane'], ['fac/cage-plate.webp', 672, 1100, 'Home plate on red clay turf inside the cage', 'Clay turf plate']];
    function b(g, i) { return '<button type="button" class="gph" data-i="' + i + '"><img src="img/' + g[0] + '" width="' + g[1] + '" height="' + g[2] + '"' + (i ? ' loading="lazy"' : '') + ' alt="' + esc(g[3]) + '"><span>' + g[4] + '</span></button>'; }
    draw(head('Photos', 'Tap one to see the whole picture.') + shelfEdge() + '<div id="gal"><section class="sunset">' + b(G[0], 0) + '</section><section class="rain sec"><div class="wrap"><h2>Teams</h2><div class="gal g2">' + G.slice(1, 6).map(function (g, i) { return b(g, i + 1); }).join('') + '</div></div></section><section class="wallbg sec"><div class="wrap"><h2>The building</h2><div class="gal">' + G.slice(6).map(function (g, i) { return b(g, i + 6); }).join('') + '</div></div></section></div><div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><img alt=""><p></p><button type="button" class="menu close">Close</button></div>');
    var lb = $('#lb'), back = null;
    function shut() { lb.hidden = true; document.body.style.overflow = ''; if (back) back.focus(); }
    $('#gal').addEventListener('click', function (e) { var b = e.target.closest('.gph'); if (!b) return; back = b; var g = G[+b.getAttribute('data-i')]; $('img', lb).src = 'img/' + g[0]; $('img', lb).alt = g[3]; $('p', lb).textContent = g[4]; lb.hidden = false; document.body.style.overflow = 'hidden'; $('.close', lb).focus(); });
    lb.addEventListener('click', shut); addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) shut(); });
  };

  /* ================= NEWS ================= */
  P.news = function () {
    var N = [
      ['October 24, 2026', 'National teams take over the beach', 'Our 18U, 16U and 14U National teams got together on the sand for one picture at sunset.', 'team-national-beach.webp', 1194, 838],
      ['September 8, 2026', 'Storm Carroll goes 5 and 0', 'Storm Carroll won its tournament without a loss.'],
      ['August 2, 2026', 'Two 14U teams finish fifth at PGF Nationals', 'Beach-Day and Boone/Ramirez each played 10 games in six days and each came home fifth in 14U Platinum. Beach-Day won eight of its ten.'],
      ['July 27, 2026', 'Skaggs 16U second at TCS Nationals', 'Coach Allie Skaggs and her 16U group finished runner up.'],
      ['July 24, 2026', 'Decker and Captain third, Mathis fifth', 'Decker took third in 16U Platinum. Captain took third in 16U Premier. Mathis finished fifth in 18U Premier. The team also took third at the Top Club National Championship Invitational, where they were the only Arizona team.', 'team-decker-16u.webp', 1300, 890],
      ['July 24, 2026', 'Sydnee Williams picked for the PGF All-American Game', 'The LSU signee, three seasons with Storm Mathis, was named to the West team for the game in Irvine, California. LSU announced it.', 'ball']
    ];
    draw(head('Storm news') + shelfEdge() + '<section class="rain sec undershelf"><div class="wrap narrow news">' + N.map(function (n) { return '<article' + (n[3] === 'ball' ? ' class="sm"' : '') + '>' + (n[3] === 'ball' ? ball('Sydnee Williams', 1) : n[3] ? '<img src="img/' + n[3] + '" width="' + n[4] + '" height="' + n[5] + '" loading="lazy" alt="' + esc(n[1]) + '">' : '') + '<div><p class="when">' + n[0] + '</p><h2>' + n[1] + '</h2><p class="body">' + n[2] + '</p></div></article>'; }).join('') + '</div></section>');
  };

  /* ================= CONTACT ================= */
  P.contact = function () {
    draw('<div class="phead slim"></div>' + shelfEdge() + '<section class="callsky"><div class="wrap"><h1>Call Corey</h1><p class="lede">Corey Mathis is the club president and coaches 18U National. For recruiting, tryouts or anything about the program, start with him.</p><div class="callbolt" aria-hidden="true"><svg viewBox="0 0 70 150" preserveAspectRatio="none"><path class="bo" d="' + ZAP + '"/><path class="bf" d="' + ZAP + '"/></svg></div><p class="bigcall"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a class="em" href="mailto:' + C.email + '">' + C.email + '</a></p></div></section>' +
      '<section class="rain sec"><div class="wrap two"><div><h2>Or send a note</h2><form class="form" data-sample data-ok="Your note is ready.">' + fld('Your name', 'n', 'text', 'required autocomplete="name"') + fld('Phone or email', 'c', 'text', 'required') + selF('What is it about?', 'w', ['Joining a team', 'Recruiting a player', 'My player\'s account or gear', 'Sponsoring', 'Something else']) + '<label class="f"><span>Message</span><textarea name="m" rows="4"></textarea></label><button class="btn">Send</button><p class="tiny">Sample form. Nothing is sent.</p></form></div><div class="side"><h2>Looking for one coach?</h2><p class="body">Todd Judge directs player development. Every team page has its own coach.</p><p><a class="go" href="teams.html">Find the team</a></p><h2>The building</h2><p><a class="go" href="' + C.map + '" target="_blank" rel="noopener">' + C.addr + '</a></p><h2>Gear</h2><p><a class="go" href="' + C.nike + '" target="_blank" rel="noopener">Nike team store</a></p><p><a class="go" href="' + C.cleats + '" target="_blank" rel="noopener">Helmets and bat bags</a></p><h2>Follow along</h2><p><a class="go" href="' + C.fb + '" target="_blank" rel="noopener">Storm on Facebook</a></p></div></div></section>');
    wireForms();
  };

  (P[page] || P.home)();

  /* desktop More */
  var more = $('.more'), mbt = $('button', more), mls = $('#morelist');
  function mt(o) { mls.hidden = !o; mbt.setAttribute('aria-expanded', o); }
  mbt.addEventListener('click', function () { mt(mls.hidden); });
  document.addEventListener('click', function (e) { if (!more.contains(e.target)) mt(false); });
  more.addEventListener('keydown', function (e) { if (e.key === 'Escape') { mt(false); mbt.focus(); } });

  /* menu */
  var sheet = $('#sheet'), mb = $('.bar .menu');
  function tog(o) { sheet.hidden = !o; mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; (o ? $('.close', sheet) : mb).focus(); }
  mb.addEventListener('click', function () { tog(true); }); $('.close', sheet).addEventListener('click', function () { tog(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) tog(false); });
  var ew = innerWidth; addEventListener('resize', function () { if (innerWidth !== ew) { ew = innerWidth; drawEdges(); } });
})();

(function () {
'use strict';
var D = window.DATA;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var here = location.pathname.split('/').pop() || 'index.html';
var TEL = 'tel:+1' + D.club.phone.replace(/\D/g, '');

/* menu */
var menu = document.createElement('nav');
menu.className = 'menu'; menu.id = 'menu'; menu.setAttribute('aria-label', 'Pages');
function link(p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; }
menu.innerHTML = '<button class="menu-btn menu-close" type="button">Close</button>' +
  '<div class="big">' + D.pages.map(link).join('') + '</div><div class="two">' + D.pages2.map(link).join('') + '</div>' +
  '<a class="call" href="' + TEL + '">Call or text KJ, <b>' + D.club.phone + '</b></a>';
document.body.appendChild(menu);
var mb = $('.top .menu-btn');
function setMenu(o) {
  menu.classList.toggle('is-open', o); mb.setAttribute('aria-expanded', o);
  document.documentElement.style.overflow = o ? 'hidden' : '';
  (o ? $('.menu-close', menu) : mb).focus({ preventScroll: true });
}
mb.addEventListener('click', function () { setMenu(true); });
$('.menu-close', menu).addEventListener('click', function () { setMenu(false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

/* footer */
var f = document.createElement('footer'); f.className = 'foot';
f.innerHTML = '<p><b>' + D.club.name + '</b><br>' + D.club.street + ', ' + D.club.city + '<br><a href="' + TEL + '">' + D.club.phone + '</a> <a href="mailto:' + D.club.email + '">' + D.club.email + '</a> <a href="' + D.club.facebook + '" rel="noopener">Facebook</a> <a href="' + D.club.store + '" rel="noopener">Team store</a></p><p class="sample">Sample site built for Illinois Patriots Baseball by Main Line Web Design. Not the club’s official site.</p>';
document.body.appendChild(f);

/* any name in the club hand: ink('Kingston D.') gives markup with our own capitals. Needs the #pen shapes in the page. */
var PENS = document.getElementById('penK') ? '' : 'img/pens.svg';
window.ink = function (name) {
  return window.penLetters(name.replace(/[&<>]/g, '')).map(function (t) {
    return typeof t === 'string' ? t : t[1] === 'gap' ? '<i class="gap"> </i>' : '<i class="pen ' + t[1] + '">' + t[0] + '<svg viewBox="0 0 1000 1000" aria-hidden="true"><use href="' + PENS + '#pen' + t[1] + '"/></svg></i>';
  }).join('');
};

/* 2026 ledger */
var t = $('#titles');
if (t) t.innerHTML = D.titles2026.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1].replace('&', '&amp;').replace(/ (?=f)/g, ' \u200a') + '</span></li>'; }).join('');

/* the names: tap one, the ink goes red and the school is written under it */
var field = $('.ink-field');
if (field) {
  var names = $$('.n', field), note = $('.note', field), foot = $('.deed-foot'), said = $('#said'), G;
  var geo = function (b) { // a name in its own straight frame
    var c = getComputedStyle(b), v = function (p) { return parseFloat(c.getPropertyValue(p)); }, s = parseFloat(c.fontSize);
    return { l: b.offsetLeft, t: b.offsetTop + s * v('--bl'), w: b.offsetWidth, s: s, r: v('--r') * Math.PI / 180, k: Math.tan(v('--k') * Math.PI / 180), c: v('--c') };
  };
  var measure = function () { G = names.map(geo); };
  var pick = function (x, y) { // nearest name to the thumb, so crossing ink never misses
    var best = -1, bd = 1e9;
    G.forEach(function (g, i) {
      var dx = x - g.l, dy = y - g.t, u = dx * Math.cos(g.r) + dy * Math.sin(g.r), v = -dx * Math.sin(g.r) + dy * Math.cos(g.r);
      u = (u - g.k * v) / g.c;
      var ox = Math.max(0, -u, u - g.w), oy = Math.max(0, -.62 * g.s - v, v - .12 * g.s);
      var d = Math.hypot(ox, oy) + Math.abs(v + .22 * g.s) * .12;
      if (d < bd) { bd = d; best = i; }
    });
    return bd < 70 ? best : -1;
  };
  // Puts the school on the freest paper next to the name: under it, or over it when the button would hide it or there is more room.
  // Returns how far the page has to move for the answer to be seen (0 most of the time).
  var place = function (i) {
    var b = names[i], wide = matchMedia('(min-width:900px)').matches, I = wide ? INK.desk : INK.phone, W = field.clientWidth, g = G[i];
    var u = g.s / parseFloat(getComputedStyle(b).getPropertyValue('--s')), col = I.col * u;
    var who = names.map(function (n) { return I.n[n.getAttribute('aria-label').split('. ')[0]]; }), me = who[i];
    var fr = field.getBoundingClientRect(), low = (foot && foot.offsetHeight ? foot.getBoundingClientRect().top : innerHeight) - 8 - fr.top, high = 6 - fr.top;
    note.classList.toggle('is-kj', b.classList.contains('kj'));
    note.style.width = ''; note.style.left = note.style.top = '0';
    var t = note.firstChild; t.textContent = note.lastChild.textContent = b.dataset.note;
    var rg = document.createRange(); rg.selectNodeContents(t);
    var nw = Math.ceil(rg.getBoundingClientRect().width) + 1; note.style.width = nw + 'px';
    var nr = note.getBoundingClientRect(), rows = [].map.call(rg.getClientRects(), function (q) { return { l: q.left - nr.left, r: q.right - nr.left, t: q.top - nr.top + 3, b: q.bottom - nr.top - 3 }; });
    var nh = note.offsetHeight;
    var edge = function (p, l, r, side) { // lowest or highest ink of a name between two points
      var a = Math.max(0, Math.floor(l / col) - p[0]), z = Math.min(p[1].length - 1, Math.floor(r / col) - p[0]), v = side ? -1e4 : 1e4;
      for (var c = a; c <= z; c++) v = side ? Math.max(v, p[2][c] * u) : Math.min(v, p[1][c] * u);
      return v;
    };
    var x0 = me[0] * col, x1 = x0 + me[1].length * col, best = null;
    var from = Math.max(2, Math.min(x0 - 4, W - nw - 2)), to = Math.max(from, Math.min(x1 - nw * .5, W - nw - 2));
    [1, 0].forEach(function (under) {
      for (var x = from; x <= to; x += 5) {
        var y = under ? -1e4 : 1e4;
        rows.forEach(function (q) { y = under ? Math.max(y, edge(me, x + q.l - 3, x + q.r + 3, 1) + 4 - q.t) : Math.min(y, edge(me, x + q.l - 3, x + q.r + 3, 0) - 4 - q.b); });
        if (Math.abs(y) > 9e3 || y < -4) continue;
        var ink = 0; // how much of the other names the note would cover. Never across KJ's flourish if there is any other way
        who.forEach(function (p, j) { if (j !== i) rows.forEach(function (q) {
          for (var c = 0; c < p[1].length; c++) { var X = (p[0] + c) * col; if (X + col > x + q.l - 5 && X < x + q.r + 5) ink += Math.max(0, Math.min(p[2][c] * u, y + q.b + 5) - Math.max(p[1][c] * u, y + q.t - 5)) * col * (names[j].classList.contains('kj') ? 7 : 1); }
        }); });
        var mid = g.t + (x + nw / 2 - g.l) * Math.sin(g.r);
        var cost = Math.abs((under ? y : y + nh) - mid) + ink / (u * 24) + (under ? 0 : 16) + Math.abs(x + nw / 2 - (x0 + x1) / 2) * .06;
        var miss = Math.max(0, y + nh - low, high - y); // out of sight by this much: the page would have to move
        cost += miss ? 8 + miss * .5 : 0;
        if (!best || cost < best.c) best = { x: x, y: y, c: cost };
      }
    });
    var o = best;
    note.style.left = o.x + 'px'; note.style.top = o.y + 'px';
    // a name that loses its letters to the note goes pale as a whole, so no half words are left standing around it
    who.forEach(function (p, j) {
      var lost = 0, n = p[1].length, c, mid, X;
      if (j !== i) for (c = 0; c < n; c++) {
        X = (p[0] + c) * col; mid = G[j].t + (X - G[j].l) * Math.sin(G[j].r) - G[j].s * .2; // the middle of its small letters
        var top = p[1][c] * u, low2 = Math.min(p[2][c] * u, mid + G[j].s * .28), tall = low2 - top; // letters without their tails
        if (rows.some(function (q) { return X + col > o.x + q.l && X < o.x + q.r && (mid > o.y + q.t - G[j].s * .3 && mid < o.y + q.b + G[j].s * .3 || Math.min(low2, o.y + q.b + 2) - Math.max(top, o.y + q.t - 2) > tall * .25); })) lost++;
      }
      names[j].classList.toggle('is-under', lost > n * .05);
    });
    return Math.max(0, o.y + nh - low, g.t + 4 - low) || Math.min(0, o.y - high);
  };
  var on = Math.max(0, names.findIndex(function (b) { return b.classList.contains('is-on'); }));
  var choose = function (i, quiet) {
    names[on].classList.remove('is-on'); names[on].setAttribute('aria-pressed', 'false'); names[on].tabIndex = -1;
    on = i;
    var b = names[i]; b.classList.add('is-on'); b.setAttribute('aria-pressed', 'true'); b.tabIndex = 0;
    var move = place(i); if (!quiet && Math.abs(move) > .5) scrollBy(0, move);
    if (!quiet) said.textContent = b.getAttribute('aria-label');
  };
  names.forEach(function (b) { b.tabIndex = -1; });
  var lastTap = null; // a second tap on the same spot of the glass keeps the name, also when the page moved under the thumb
  field.addEventListener('click', function (e) {
    var i, t = lastTap, same = t && e.detail && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 30;
    if (same && (e.timeStamp - t.at < 500 || t.moved && e.timeStamp - t.at < 2500 && Math.abs(scrollY - t.y1) < 2)) { t.at = e.timeStamp; return; }
    var y0 = scrollY;
    if (e.detail === 0) i = names.indexOf(e.target.closest('.n')); // keyboard and screen readers
    else { var r = field.getBoundingClientRect(); i = pick(e.clientX - r.left, e.clientY - r.top); }
    if (i >= 0) choose(i);
    lastTap = e.detail ? { x: e.clientX, y: e.clientY, at: e.timeStamp, y1: scrollY, moved: Math.abs(scrollY - y0) > 1 } : null;
  });
  field.addEventListener('keydown', function (e) {
    var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    var i = (on + d + names.length) % names.length; choose(i); names[i].focus();
  });
  var ready = function () { measure(); choose(on, true); };
  ready();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('30px Meddon', 'K'), document.fonts.load('15px "Libre Caslon Text"', 'K')]).then(ready, ready);
  var W0 = innerWidth;
  addEventListener('resize', function () { if (innerWidth !== W0) { W0 = innerWidth; ready(); } });
}
})();

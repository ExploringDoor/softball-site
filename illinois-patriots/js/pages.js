/* What the pages behind the first screen do. Needs data.js and site.js (menu, footer, ink). */
(function () {
'use strict';
var D = window.DATA;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var TEL = 'tel:+1' + D.club.phone.replace(/\D/g, '');
var CALL = '<a href="' + TEL + '">' + D.club.phone + '</a>';

/* the first name stays in this tab only, so Home and Tryouts share it. It never goes into an address. */
var store = {
  get: function (k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } },
  set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
var clean = function (v) { v = v.replace(/[<>&"\d]/g, '').replace(/\s+/g, ' ').replace(/^ /, '').slice(0, 22); return v.charAt(0).toUpperCase() + v.slice(1); };
var esc = function (v) { return v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

/* these capitals start left of where the name begins, and these tails hang low. In em, from the font. */
var LEFT = { A: .42, G: .52, O: .62, U: .62, V: .8, H: .25, Y: .32, W: .12, N: .12 };
var hang = function (n) { return /[GY]|z/.test(n) ? .75 : /y/.test(n) ? .62 : /[gjf]/.test(n) ? .5 : /[pqJUQ]/.test(n) ? .42 : .2; };

/* sign('Owen', line): writes the name on the line, as big as fits */
var sign = function (v, el) {
  var s = $('.s', el), n = clean(v).trim();
  s.style.fontSize = ''; s.innerHTML = window.ink(n); s.style.marginLeft = (LEFT[n.charAt(0)] || 0) + 'em';
  var room = el.clientWidth - s.offsetLeft - 14, w = s.offsetWidth;
  if (w > room) s.style.fontSize = parseFloat(getComputedStyle(s).fontSize) * room / w + 'px';
  return n;
};
$$('input[data-sign]').forEach(function (i) {
  var el = $(i.dataset.sign);
  var go = function () { var n = sign(i.value, el); if (i.dataset.keep) { store.set('player', n); document.dispatchEvent(new CustomEvent('named', { detail: n })); } };
  if (i.dataset.keep && !i.value) i.value = store.get('player');
  i.addEventListener('input', go); go();
  if (document.fonts) document.fonts.load('50px Meddon', 'K').then(go, go);
});

/* sending: the form goes away, one plain sentence stays. Nothing is sent anywhere. */
var send = function (form, html, after, top) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; d.setAttribute('role', 'status'); d.innerHTML = html();
    form.parentNode.replaceChild(d, form); if (after) after();
    d.focus({ preventScroll: true });
    scrollTo(0, top ? 0 : Math.max(0, scrollY + d.getBoundingClientRect().top - 20));
  });
};

/* a small signature for lists made on the page. Same name, same hand. */
var small = function (n, size) {
  var h = 7, i; for (i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 9973;
  if (n.length > 14) size = Math.round(size * .86);
  return '<span class="s" aria-hidden="true" style="--s:' + size + 'px;--sd:' + size + 'px;--r:' + (h % 50 / 10 - 3.4).toFixed(1) + 'deg;--k:' + (h % 23 - 10) + 'deg;--x:' + (.88 + h % 17 / 100).toFixed(2) + ';--w:' + (h % 3 ? 0 : .5) + ';--l:' + (LEFT[n.charAt(0)] || 0) + ';--b:' + hang(n) + '">' + window.ink(n) + '</span>';
};

var fit = function (box) { // no signature wider than its line
  $$('.s', box).forEach(function (x) { var room = x.parentNode.clientWidth - 6, c = getComputedStyle(x), w = x.offsetWidth * parseFloat(c.getPropertyValue('--x')) * 1.05; if (w > room) x.style.fontSize = parseFloat(c.fontSize) * room / w + 'px'; });
};
/* home: the last section */
var ask = $('#ask');
if (ask) {
  document.addEventListener('named', function (e) { $('button', ask).textContent = e.detail ? 'Ask about a spot for ' + e.detail : 'Ask about a spot'; });
  $('input', ask).dispatchEvent(new Event('input'));
  ask.addEventListener('submit', function (e) { e.preventDefault(); location.href = 'tryouts.html'; });
}

/* tryouts */
var tf = $('#tryform');
if (tf) {
  var btn = $('#trysend'), name = '', age = '', ans = $('#ageanswer');
  var label = function () { btn.textContent = age ? 'Ask about ' + age + (name ? ' for ' + name : '') : name ? 'Ask about a spot for ' + name : 'Ask about a spot'; };
  document.addEventListener('named', function (e) { name = e.detail; label(); });
  var setAge = function (a) {
    age = a;
    var row = D.ages.filter(function (r) { return r[0] === a; })[0], hc = [];
    D.teams.forEach(function (t) { if (t.age === a && hc.indexOf(t.head) < 0) hc.push(t.head); });
    ans.className = 'answer is-set';
    ans.innerHTML = '<div class="co' + (hc.length > 1 ? ' pair' : '') + '">' + hc.map(function (n) {
      var of = D.teams.filter(function (t) { return t.age === a && t.head === n && t.color; }).map(function (t) { return t.color; });
      return '<div class="sig">' + small(n, hc.length > 1 ? 24 : 38) + '<span class="pr"><span>' + n + '</span><i>' + (hc.length > 1 ? 'coaches ' + of.join(' and ') : 'head coach') + '</i></span></div>';
    }).join('') + '</div><p>' + row[1] + '</p>';
    fit(ans); label();
  };
  var radios = $$('[name=age]', tf);
  radios.forEach(function (r) { r.addEventListener('change', function () { setAge(r.value); }); });
  var want = (location.search.match(/age=([\w-]+)/) || [])[1];
  radios.forEach(function (r) { if (want ? r.value.replace('/', '-') === want : r.checked) { r.checked = true; setAge(r.value); } });
  $('#first').dispatchEvent(new Event('input'));
  send(tf, function () {
    return '<svg class="wax" viewBox="0 0 200 200" aria-hidden="true"><use href="img/seal.svg#seal"/></svg><p>' + esc(name) + ' is on the sheet. This is a sample site, so nothing was sent.</p><p>To ask for real, call or text KJ at ' + CALL + '.</p>';
  }, function () { $('#h').textContent = 'Signed.'; $('#when').hidden = true; $('#cap').textContent = age + ', asked about a spot'; }, true);
}

/* rosters from 15U up: tap a name and everybody from his high school turns red */
$$('.roster[data-tap]').forEach(function (ul) {
  ul.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', ul).forEach(function (x) { var on = x.dataset.school === b.dataset.school; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
  });
});

var inked = function (f) { f(); if (document.fonts) document.fonts.load('50px Meddon', 'K').then(f, f); };

/* teams: which high school */
var hs = $('#hs');
if (hs) {
  var show = function () {
    var out = [];
    D.teams.forEach(function (t) { t.players.forEach(function (p) { if (p[1] === hs.value) out.push([p[0], t]); }); });
    $('#found').innerHTML = '<ul class="roster">' + out.map(function (o) {
      return '<li class="sig" style="--h:52px">' + small(o[0], innerWidth < 900 ? 27 : 32) + '<span class="pr"><span>' + o[0] + '</span><i>' + o[1].age.replace('/', '<span class="sl">/</span>') + (o[1].color ? ' ' + o[1].color : '') + '</i></span></li>';
    }).join('') + '</ul>';
    fit($('#found'));
  };
  hs.addEventListener('change', show); inked(show);
}

/* lessons and clinics: mark a box, the total moves */
var of = $('#order');
if (of) {
  var qty = {}, last = {}, form = $('#orderform'), sw = $('#swap'), go = $('#go'), price = {}, names = {};
  D.shop.forEach(function (x) { price[x[0]] = x[2]; names[x[0]] = x[1] + (/^(catching|infield|arm|hitting)$/.test(x[0]) ? ' clinic' : ''); });
  var money = function (n) { return '$' + n.toLocaleString('en-US'); };
  var sum = function () { return D.shop.reduce(function (a, x) { return a + (qty[x[0]] || 0) * x[2]; }, 0); };
  var lines = function () {
    return D.shop.filter(function (x) { return qty[x[0]]; }).map(function (x) {
      var q = qty[x[0]]; return '<li><span>' + (x[0] === 'lesson' && q > 1 ? q + ' single lessons with KJ' : names[x[0]]) + '</span><i></i><span>' + money(q * x[2]) + '</span></li>';
    }).join('') + '<li class="sum"><span>Total</span><i></i><span>' + money(sum()) + '</span></li>';
  };
  var draw = function () {
    $$('.row', of).forEach(function (r) {
      var q = qty[r.dataset.k] || 0, n = $('.qty b', r);
      r.classList.toggle('on', q > 0); $('.hit', r).setAttribute('aria-pressed', q > 0);
      $('.pr', r).textContent = money((q || 1) * price[r.dataset.k]);
      if (n) n.textContent = q + (q === 1 ? ' lesson' : ' lessons');
    });
    var s = sum(); $('#sum').textContent = money(s); go.textContent = s ? 'Sign up' : 'Mark a box';
    sw.innerHTML = qty.lesson >= 4 && !qty.four ? '<button type="button">Four single lessons are $240. The four pack is $210. Tap here to switch.</button>' : '';
    $('#bill').innerHTML = s ? lines() : '<li>Nothing is marked yet.</li>';
    $('button[type=submit]', form).disabled = !s;
  };
  of.addEventListener('click', function (e) {
    var b = e.target.closest('button'), r = e.target.closest('.row'), k = r && r.dataset.k; if (!b) return;
    if (b.dataset.d) { qty[k] = Math.max(0, Math.min(12, (qty[k] || 0) + +b.dataset.d)); last[k] = e.timeStamp; }
    else if (sw.contains(b)) { qty.four = 1; qty.lesson -= 4; }
    else { if (e.timeStamp - (last[k] || -999) < 400) return; last[k] = e.timeStamp; qty[k] = qty[k] ? 0 : 1; } // a double tap marks once
    draw();
  });
  go.addEventListener('click', function () { (sum() ? $('#signup') : of).scrollIntoView(); });
  draw();
  send(form, function () {
    return '<p>Here is your list. This is a sample site, so nothing was sent and nothing was charged.</p><ul class="bill">' + lines() + '</ul><p>To book for real, call or text KJ at ' + CALL + '.</p>';
  }, function () { var b = $('.bar'); b.parentNode.removeChild(b); $$('.order .hit,.order .qty button').forEach(function (x) { x.disabled = true; }); });
}

/* college list: by school, by name, and one search line */
if ($('#colleges')) {
  var mode = 'school', q = $('#q');
  var schools = function (x) { return D.schoolsOf[x[0]] || [x[1]]; };
  var fold = function (v) { return v.toLowerCase().replace(/[^a-z ]/g, '').replace(/\buis\b/, 'university of illinois springfield').replace(/\bmizzou\b/, 'missouri').trim(); };
  var last2 = function (n) { return n.replace(/^\S+ /, ''); };
  var part = function (list) {
    var f = fold(q.value), by = {}, ok = function (n, s) { return !f || fold(n).indexOf(f) >= 0 || fold(s).indexOf(f) >= 0; };
    if (mode === 'name') return list.filter(function (x) { return ok(x[0], schools(x).join(' ') + ' ' + x[1]); }).sort(function (a, b) { return last2(a[0]) < last2(b[0]) ? -1 : 1; })
      .map(function (x) { return '<div class="sc">' + small(x[0], 30) + '<h3>' + x[0] + '</h3><p class="it">' + x[1].replace(/ (?=f)/g, '  ') + '</p></div>'; }).join('');
    list.forEach(function (x) { schools(x).forEach(function (s) { if (ok(x[0], s + (x[1].indexOf(s) === 0 ? ' ' + x[1] : ''))) (by[s] = by[s] || []).push(x[0]); }); });
    return Object.keys(by).sort().map(function (s) { return '<div class="sc"><h3>' + s + '</h3>' + by[s].map(function (n) { return '<span class="sr">' + n + '. </span>' + small(n, 27); }).join('') + '</div>'; }).join('');
  };
  var draw2 = function () {
    var a = part(D.college), b = part(D.trainees);
    $('#c1').innerHTML = a || '<p class="none">Nobody here by that name or school.</p>'; $('#c2').innerHTML = b;
    $('#g1').hidden = !a && !!b; $('#g2').hidden = !b;
  };
  q.addEventListener('input', draw2);
  $$('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () { mode = b.dataset.m; $$('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw2(); });
  });
  draw2();
}

/* photos: tap to see one whole */
var pr = $('.prints');
if (pr) {
  var L = document.createElement('div'), at = 0, all = $$('button', pr);
  L.className = 'light'; L.setAttribute('role', 'dialog'); L.setAttribute('aria-modal', 'true'); L.setAttribute('aria-label', 'Photo');
  L.innerHTML = '<button class="menu-btn" type="button">Close</button><img alt="" src="' + $('img', pr).src + '"><p></p><nav><button type="button" data-g="-1">Previous</button><button type="button" data-g="1">Next</button></nav>';
  document.body.appendChild(L);
  var open = function (i) {
    at = (i + D.photos.length) % D.photos.length;
    var p = D.photos[at], im = $('img', L); im.width = p[1]; im.height = p[2]; im.src = 'img/' + p[0] + '.webp'; im.alt = p[3];
    $('p', L).textContent = p[3];
    if (!L.classList.contains('is-open')) { L.classList.add('is-open'); document.documentElement.style.overflow = 'hidden'; history.pushState({ photo: 1 }, ''); }
  };
  var hide = function () { if (!L.classList.contains('is-open')) return; L.classList.remove('is-open'); document.documentElement.style.overflow = ''; all[at].focus({ preventScroll: true }); shutAt = Date.now(); };
  var shut = function () { hide(); if (history.state && history.state.photo) history.back(); }, shutAt = 0, openAt = 0; // the back button of the phone closes the photo too
  addEventListener('popstate', hide);
  pr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && Date.now() - shutAt > 400) { open(all.indexOf(b)); openAt = Date.now(); $('.menu-btn', L).focus({ preventScroll: true }); } });
  L.addEventListener('click', function (e) {
    var g = e.target.closest('[data-g]');
    if (g) open(at + +g.dataset.g); else if (!e.target.closest('img') && Date.now() - openAt > 400) shut();
  });
  document.addEventListener('keydown', function (e) {
    if (!L.classList.contains('is-open')) return;
    if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1);
  });
}

/* the letter to KJ */
var lt = $('#letter');
if (lt) {
  var line = $('#lsign');
  send(lt, function () { return '<p>Good letter. This is a sample site, so nothing was sent.</p><p>To reach KJ for real, call or text ' + CALL + '.</p>'; },
    function () { $('.done').insertBefore(line, $('.done').firstChild); });
}
})();

(function () {
  'use strict';
  var S = window.SPIRIT, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var team = function (id) { return S.teams.filter(function (t) { return t.id === id; })[0]; };
  var label = function (t) { return t.age + ' ' + (t.id === '9u-haslett' ? 'K. Haslett' : t.id === '11u-haslett' ? 'D. Haslett' : t.coach.split(' ').pop()); };
  var money = function (n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var byAge = function (a) { return S.teams.filter(function (t) { return t.ages.indexOf(a) > -1; })[0]; };

  /* menu */
  var menu = $('#menu'), opener = $('.top .menu-btn');
  function setMenu(open) { menu.hidden = !open; opener.setAttribute('aria-expanded', open); document.documentElement.classList.toggle('locked', open); (open ? $('.menu-x') : opener).focus(); }
  opener.addEventListener('click', function () { setMenu(true); });
  $('.menu-x').addEventListener('click', function () { setMenu(false); });

  /* home: the gold bar comes back once the bridge has scrolled away */
  var hero = $('.span-home');
  if (hero && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { $('.top').classList.toggle('on', !es[0].isIntersecting); }).observe(hero);

  /* team card, used by the slider and the birthday picker */
  function card(t, extra) {
    return '<span class="mini" aria-hidden="true">' + t.cells.map(function (c) { return '<b>' + c + '</b>'; }).join('') + '</span><div class="fc"><h2>' + esc(label(t)) + '</h2><p class="coach">Coach ' + esc(t.coach) + '</p><p class="note">' + esc(t.note) + (extra ? ' ' + extra : '') + '</p><p class="acts"><a class="btn" href="team-' + t.id + '.html">See this team</a><a class="lnk" href="tryouts.html?team=' + t.id + '#ask">Ask about a tryout</a></p></div>';
  }
  var also = 'Sixteens can also play for Coach Baumgardner on <a href="team-18u-baumgardner.html">16U/18U</a>.';

  /* home slider */
  var age = $('#age');
  if (age) {
    var fc = $('#fcard'), ticks = $$('.ticks button');
    var show = function () {
      var i = +age.value; ticks.forEach(function (b, j) { b.classList.toggle('on', i === j); });
      age.setAttribute('aria-valuetext', ticks[i].textContent); fc.innerHTML = card(S.teams[i], i === 7 ? also : '');
    };
    age.addEventListener('input', show);
    ticks.forEach(function (b) { b.addEventListener('click', function () { age.value = b.dataset.i; show(); }); });
    if (+age.value !== 4) show();
  }

  /* winter dates: what is next */
  var today = new Date(); today.setHours(0, 0, 0, 0);
  $$('.hang').forEach(function (h) {
    var marked = false;
    $$('li', h).forEach(function (li) {
      var p = li.dataset.d.split('-'), d = new Date(+p[0], p[1] - 1, +p[2]);
      if (d < today) { li.classList.add('past'); li.insertAdjacentHTML('beforeend', '<em>Past</em>'); }
      else if (!marked) { marked = true; li.classList.add('next'); li.insertAdjacentHTML('beforeend', '<em>Next</em>'); }
    });
  });

  /* schedule: the tower shows the next date */
  if ($('.nx')) {
    var up = S.winter.filter(function (w) { var p = w.d.split('-'); return new Date(+p[0], p[1] - 1, +p[2]) >= today; })[0];
    if (up) $$('svg.nx').forEach(function (v) { var q = up.d.split('-'), t = $$('.tw', v); t[0].textContent = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][q[1] - 1]; t[1].textContent = +q[2]; });
  }

  /* players board */
  var pl = $('#plist');
  if (pl) {
    var pick = { p: '', t: '', g: '' }, spots = $$('.spot'), clear = $('#pclear');
    var apply = function () {
      var n = 0; $$('li', pl).forEach(function (li) {
        var ok = (!pick.p || li.dataset.p.split(' ').indexOf(pick.p) > -1) && (!pick.t || li.dataset.t === pick.t) && (!pick.g || li.dataset.g === pick.g);
        li.hidden = !ok; if (ok) n++;
      });
      $('#pc').textContent = n; $('#pnone').hidden = n > 0; clear.hidden = !(pick.p || pick.t || pick.g);
      spots.forEach(function (s) { s.setAttribute('aria-pressed', s.dataset.p === pick.p); });
      $$('.chips button').forEach(function (b) { var k = 't' in b.dataset ? 't' : 'g'; b.classList.toggle('on', b.dataset[k] === pick[k]); });
    };
    spots.forEach(function (s) {
      var go = function () { pick.p = pick.p === s.dataset.p ? '' : s.dataset.p; apply(); };
      s.addEventListener('click', go); s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    $$('.chips button').forEach(function (b) { b.addEventListener('click', function () { if ('t' in b.dataset) pick.t = b.dataset.t; else pick.g = b.dataset.g; apply(); }); });
    clear.addEventListener('click', function () { pick = { p: '', t: '', g: '' }; apply(); });
  }

  /* college search */
  var cq = $('#cq');
  if (cq) cq.addEventListener('input', function () {
    var q = cq.value.trim().toLowerCase(), n = 0;
    $$('#cols .col').forEach(function (d) { var ok = !q || d.dataset.k.indexOf(q) > -1; d.hidden = !ok; d.open = !!q && ok; if (ok) n++; });
    $('#cnone').hidden = n > 0;
  });

  /* tryouts: birthday to team, and team to coach */
  var bm = $('#bm'), by = $('#by');
  if (bm) {
    var calc = function () {
      var out = $('#acard'); if (!bm.value || !by.value) { out.hidden = true; return; }
      var a = 2026 - by.value - (+bm.value > 8 ? 1 : 0), t = byAge(Math.max(9, a));
      out.hidden = false; out.innerHTML = t ? card(t, a === 16 ? also : '') : '';
      if (t) { $('#team').value = t.id; coach(); }
    };
    var coach = function () { var t = team($('#team').value); $('#tocoach').textContent = t ? 'This one goes to Coach ' + t.coach + '.' : ''; };
    bm.addEventListener('change', calc); by.addEventListener('change', calc); $('#team').addEventListener('change', coach);
    var want = new URLSearchParams(location.search).get('team'); if (want && team(want)) { $('#team').value = want; coach(); }
  }

  /* fees */
  var pays = $('#pays');
  if (pays) {
    var bill = function (f) {
      var each = money(Math.round((f - S.fees.deposit) / S.fees.months * 100) / 100); $('#ftot').textContent = money(f); $('#feach').textContent = each;
      $$('li b', pays).forEach(function (b, i) { b.textContent = i === 0 ? '$350' : i === 7 ? money(f) : each; });
    };
    $$('.seg button').forEach(function (b) { b.addEventListener('click', function () { $$('.seg button').forEach(function (x) { x.classList.toggle('on', x === b); }); bill(+b.dataset.fee); }); });
  }

  /* forms: samples, nothing leaves the page */
  function mark(el) {
    var no = !el.checkValidity(), er = document.getElementById(el.id + '-e'); el.classList.toggle('bad', no); if (no) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (er) { if (!er.dataset.t) er.dataset.t = er.textContent; er.textContent = no && el.validity.typeMismatch ? 'That email is missing something' : er.dataset.t; er.classList.toggle('on', no); }
    return no;
  }
  function check(box) { var bad = null; $$('input,select,textarea', box).forEach(function (el) { if (mark(el) && !bad) bad = el; }); if (bad) bad.focus(); return !bad; }
  $$('.sf input,.sf select,.sf textarea').forEach(function (el) { ['input', 'change'].forEach(function (ev) { el.addEventListener(ev, function () { if (el.classList.contains('bad')) mark(el); }); }); });
  $$('form[data-sample]').forEach(function (fm) {
    fm.addEventListener('submit', function (e) {
      e.preventDefault(); if (!check(fm)) return;
      $$('button,fieldset', fm).forEach(function (b) { if (b.tagName === 'FIELDSET') b.hidden = true; else b.disabled = true; });
      var d = $('.done', fm); d.hidden = false; d.focus();
    });
  });
  var ap = $('#apply');
  if (ap) {
    var sets = $$('fieldset', ap), steps = $$('.steps li'), at = 0;
    var step = function (i) { at = i; sets.forEach(function (s, j) { s.hidden = j !== i; }); steps.forEach(function (s, j) { s.classList.toggle('on', j <= i); }); };
    $$('[data-next]', ap).forEach(function (b) { b.addEventListener('click', function () { if (check(sets[at])) step(at + 1); }); });
    $$('[data-back]', ap).forEach(function (b) { b.addEventListener('click', function () { step(at - 1); }); });
    $('#aage').addEventListener('change', function () {
      var t = byAge(+this.value); $('#afit').textContent = t ? 'That is ' + label(t) + ', Coach ' + t.coach + '.' : '';
      if (t && t.fee) $('#afee').textContent = money(t.fee) + ' for the season, nonrefundable. $350 when she accepts a spot, then six payments of ' + money(Math.round((t.fee - 350) / 6 * 100) / 100) + ', September through February.';
    });
  }

  /* photos: open one, then step or swipe through the rest */
  var lb, zs = $$('.zoom'), at0 = 0, x0 = null;
  function shut() { lb.hidden = true; document.documentElement.classList.remove('locked'); zs[at0].focus(); }
  function put(i) { at0 = (i + zs.length) % zs.length; var im = $('img', zs[at0]), big = $('img', lb); big.src = im.currentSrc || im.src; big.alt = im.alt; $('span', lb).textContent = zs[at0].dataset.cap; }
  zs.forEach(function (z, i) {
    z.addEventListener('click', function () {
      if (!lb) {
        lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo');
        lb.innerHTML = '<img alt=""><p><span aria-live="polite"></span><button type="button" class="nav" data-go="-1">Previous</button><button type="button" class="nav" data-go="1">Next</button><button type="button" class="x">Close</button></p>'; document.body.appendChild(lb);
        $$('.nav', lb).forEach(function (b) { b.hidden = zs.length < 2; b.addEventListener('click', function () { put(at0 + +b.dataset.go); }); });
        lb.addEventListener('click', function (e) { if (e.target === lb || e.target.className === 'x') shut(); });
        lb.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
        lb.addEventListener('touchend', function (e) { if (x0 === null || zs.length < 2) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) put(at0 + (dx < 0 ? 1 : -1)); });
      }
      put(i); lb.hidden = false; document.documentElement.classList.add('locked'); $('.x', lb).focus();
    });
  });
  document.addEventListener('keydown', function (e) { if (lb && !lb.hidden && zs.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { put(at0 + (e.key === 'ArrowRight' ? 1 : -1)); return; } if (e.key !== 'Escape') return; if (lb && !lb.hidden) shut(); else if (!menu.hidden) setMenu(false); });
})();

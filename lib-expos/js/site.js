/* LIB Expos: header, menu, footer, the pump. No libraries. */
(function () {
  var L = window.LIB, $ = function (s, r) { return (r || document).querySelector(s); };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- header and menu ---- */
  var head = $('[data-header]');
  if (head) {
    var here = location.pathname.split('/').pop() || 'index.html', lost = document.body.classList.contains('lost') ? '/' : '';
    head.innerHTML = '<a class="name" href="' + lost + 'index.html">LIB Expos<span>Baseball, Cedar Knolls, NJ</span></a>' +
      (document.body.classList.contains('home') ? '' : '<nav class="links" aria-label="Main">' + [0, 1, 2, 5, 7].map(function (n) { var p = L.pages[n]; return '<a href="' + lost + p[1] + '"' + (p[1] === here ? ' aria-current="page"' : '') + '>' + p[0].replace('College list', 'Colleges') + '</a>'; }).join('') + '</nav>') +
      '<button class="menu-btn" type="button" aria-haspopup="dialog">Menu</button>';
    var d = document.createElement('dialog');
    d.className = 'menu'; d.setAttribute('aria-label', 'Menu');
    d.innerHTML = '<div class="menu-head"><a class="name" href="' + lost + 'index.html">LIB Expos</a><button class="menu-btn" type="button">Close</button></div><ul>' +
      L.pages.map(function (p) { return '<li><a href="' + lost + p[1] + '">' + p[0] + '<span>' + p[2] + '</span></a></li>'; }).join('') + '</ul>';
    document.body.appendChild(d);
    $('.menu-btn', head).onclick = function () { d.showModal(); };
    $('.menu-btn', d).onclick = function () { d.close(); };
  }

  /* ---- drums ---- */
  var DIG = '0123456789'.split(''), DIGB = '012345678\u00a09'.split(''),
    MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'TO', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  function Drum(set, word) {
    this.set = set; this.i = -1;
    this.el = document.createElement('span'); this.el.className = 'drum' + (word ? ' word' : '');
    this.reel = document.createElement('span'); this.reel.className = 'reel';
    this.reel.innerHTML = [0, 1, 2, 3].map(function () { return set.map(function (c) { return '<i>' + c + '</i>'; }).join(''); }).join('');
    this.el.appendChild(this.reel);
  }
  // share of the reel to move so character n sits in the middle of the window
  Drum.prototype.at = function (n) { return 'translateY(calc(var(--h)*' + (0.17 - n * 0.66 - (this.lean || 0)).toFixed(3) + '))'; };
  Drum.prototype.show = function (ch, turns, ms) {
    var n = this.set.length, t = this.set.indexOf(ch), from = this.i < 0 ? t : this.i, same = t === from;
    this.i = t;
    var end = this.at(t + n); this.reel.style.transform = end;
    if (still.matches || !ms || (same && !turns)) return;
    // rolls up from where it was and stops on the new one
    var start = this.at(from + n), go = t + n * turns + (t < from ? n : 0) + n;
    if (go > n * 4 - 2) go -= n;
    var a = this.reel.animate([{ transform: start }, { transform: this.at(go + 0.12), offset: 0.86 }, { transform: this.at(go) }], { duration: ms, easing: 'cubic-bezier(.2,.6,.3,1)' });
    if (this.a) this.a.cancel();
    this.a = a; setTimeout(function () { a.cancel(); }, ms + 60);   // a stuck wheel can never show a wrong price
  };
  function bank(where, sets, word) { return sets.map(function (s) { var x = new Drum(s, word); where.appendChild(x.el); return x; }); }

  /* ---- the pump ---- */
  var pump = $('#pump');
  if (pump) {
    var q = function (n) { return $('[data-drums=' + n + ']', pump); }, all = function (n) { return pump.querySelectorAll('[data-' + n + ']'); };
    var put = function (n, words) { $('[data-' + n + ']', pump).textContent = words; };
    var top = bank(q('top'), [['$', '1'].concat(DIGB.slice(2)), DIGB, DIGB, DIG]), hours = bank(q('hours'), [DIG, DIG]),
      month = bank(q('month'), [MON], true), day = bank(q('day'), [DIG, DIG]);
    top[3].lean = hours[1].lean = day[1].lean = 0.13;   // the last wheel never stops dead center
    var ORDER = ['teams', 'young', 'older', 'catching'], now;
    var set = function (key, roll) {
      var c = L.classes[key]; now = key;
      top.forEach(function (x, i) { x.show(c.topDrums[i], i > 1 ? 1 : 0, roll ? 420 + i * 130 : 0); });
      hours.forEach(function (x, i) { x.show(c.hours[i], i, roll ? 520 + i * 160 : 0); });
      month[0].show(c.month, 0, roll ? 640 : 0);
      day.forEach(function (x, i) { x.show(c.day[i], 0, roll ? 640 : 0); });
      put('top', c.top); put('left', c.left || 'Total hours'); put('right', 'right' in c ? c.right : 'Starts'); put('school', c.school);
      put('when', c.when); put('time', c.time + ' '); if (c.ask) $('[data-time]', pump).insertAdjacentHTML('beforeend', '<u>' + c.ask + '</u>'); put('big', c.big || 'Fill him up'); put('button', c.button);
      all('fill').forEach(function (a) { a.href = c.href; });
      if (roll && !still.matches) $('.ball', pump).animate([{ transform: 'rotate(-28deg)' }, { transform: 'rotate(692deg)' }], { duration: 900, easing: 'cubic-bezier(.2,.6,.3,1)' });
      $('#say').textContent = c.say;
      all('key').forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.key === key);
        b.parentNode.classList.toggle('down', L.classes[b.dataset.key].grade === c.grade);
      });
    };
    set('young', false);
    // the half you touch is the class you get
    all('key').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.key, true); }); });
    // a tap on the counters is a tap on the next button. The white strip is only words, except when it asks about tryouts.
    $('.glass', pump).addEventListener('click', function (e) {
      if (!e.target.closest('.ticket')) set(ORDER[(ORDER.indexOf(now) + 1) % 4], true);
      else if (now === 'teams') location.href = 'tryouts.html';
    });
    // squeeze the nozzle: the lever goes in, the wheels roll, then it goes where the big button goes
    $('.squeeze', pump).addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || still.matches) return;
      e.preventDefault(); var to = this.href;
      pump.classList.add('squeezed'); set(now, true);
      setTimeout(function () { pump.classList.remove('squeezed'); location.href = to; }, 850);
    });
  }

  /* ---- eleven small pumps ---- */
  var early = function (p, s) { return s && parseInt(s, 10) < parseInt(p, 10) ? s : p; };   // practice or speed work, whichever is first
  var minis = $('[data-minis]');
  if (minis) minis.innerHTML = L.teams.map(function (t) {
    return '<li><a class="mini" href="teams.html#' + t.id + '"><b>' + t.age + (t.side ? '<i>' + t.side + '</i>' : '') + '</b>' +
      '<span class="win"><span>Mon <em>' + early(t.mon, t.monS) + '</em></span><span>' + t.day + ' <em>' + early(t.also, t.alsoS) + '</em></span></span></a></li>';
  }).join('') + '<li><a class="mini ask" href="tryouts.html"><b>New?</b><span class="win"><span>Ask us about a&nbsp;spot.</span></span></a></li>';

  /* ---- footer ---- */
  var foot = $('[data-footer]'), c = L.club;
  if (foot) foot.innerHTML = '<img src="' + (document.body.classList.contains('lost') ? '/' : '') + 'img/logo-edge.svg" width="176" height="60" alt="Locked In Baseball"><p>' + c.street + ', ' + c.town +
    '<br><a href="tel:' + c.tel + '">' + c.phone + '</a> &nbsp; <a href="mailto:' + c.email + '">' + c.email + '</a></p>' +
    '<small>Sample site built for LIB Expos by Main Line Web Design. Not the club’s official site.</small>';

  /* ================= inner pages ================= */
  var NB = '\u00a0', each = function (s, f, r) { [].forEach.call((r || document).querySelectorAll(s), f); };
  var param = function (n) { return new URLSearchParams(location.search).get(n); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var press = function (list, on) { [].forEach.call(list, function (b) { b.setAttribute('aria-pressed', b === on); }); };

  /* any counter: <span class="drums" data-roll="$450">. _ is a blank wheel, : is a thin one */
  function Counter(el) { this.el = el; this.w = []; el.textContent = ''; }
  Counter.prototype.show = function (text, roll) {
    var me = this, ch = text.replace(/_/g, NB).split('');
    if (ch.length !== me.w.length) {
      var cash = 'money' in me.el.dataset;
      me.el.textContent = ''; me.w = ch.map(function (c, i) {
        var d = new Drum(cash && i < 2 ? [NB, '$'].concat(i ? DIG : []) : c === ':' ? [':', NB] : c === '$' ? ['$', NB] : DIGB);
        if (c === ':') d.el.classList.add('thin');
        if (i === ch.length - 1 && ch.length > 1) d.lean = 0.13;
        me.el.appendChild(d.el); return d;
      });
    }
    if ('money' in me.el.dataset) me.w[0].el.hidden = ch[0] === NB;
    me.w.forEach(function (d, i) { d.show(ch[i], i && ch[i] !== ':' ? 1 : 0, roll ? 420 + i * 120 : 0); });
    me.el.setAttribute('aria-label', text.replace(/_/g, ''));
  };
  each('[data-roll]', function (el) { el.counter = new Counter(el); el.counter.show(el.dataset.roll, false); });

  /* ---- big picture ---- */
  var look;
  document.addEventListener('click', function (e) {
    var i = e.target.closest('[data-zoom]'); if (!i || i.closest('a')) return;
    if (!look) {
      look = document.createElement('dialog'); look.className = 'look'; look.setAttribute('aria-label', 'Photo');
      look.innerHTML = '<button class="menu-btn" type="button">Close</button><img alt="">';
      document.body.appendChild(look); look.addEventListener('click', function () { look.close(); });
    }
    var big = $('img', look); big.width = i.getAttribute('width'); big.height = i.getAttribute('height'); big.src = i.dataset.zoom; big.alt = i.alt; look.showModal();
  });

  /* ---- a form is sent: it turns into a receipt. Nothing leaves the page. ---- */
  function wire(form, check, rows) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('.err', form), f = form.elements, v = function (n) { return f[n] ? f[n].value.trim() : ''; }, no = check(), bad = no && no[0], at = no && no[1], where = null;
      if (!bad) ['player', 'parent', 'phone'].some(function (n) { if (!v(n)) { where = f[n]; bad = { player: 'We need his first name.', parent: 'We need your name.', phone: 'We need a number to call.' }[n]; } return bad; });
      if (!bad && v('phone').replace(/\D/g, '').length < 10) { where = f.phone; bad = 'That number looks short. Ten digits.'; }
      if (bad) { at = at || where.closest('.slot'); var ks = $('.keys', at); if (ks) ks.after(err); else at.appendChild(err); err.textContent = bad; err.hidden = false; at.scrollIntoView({ block: 'center' }); if (where) where.focus({ preventScroll: true }); return; }
      var r = document.createElement('div'); r.className = 'receipt done'; r.tabIndex = -1;
      r.innerHTML = '<p class="r-top">Locked In Baseball, Cedar Knolls</p><h2>This is where ' + esc(v('player')) + '’s slip would print.</h2><ul>' +
        rows().map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') +
        '</ul><p class="plain">This is a sample site, so nothing was sent' + (form === tr ? '' : ' and nobody was charged') + '. For a real spot today, call us at <a href="tel:' + L.club.tel + '">' + L.club.phone + '</a>.</p>';
      form.querySelectorAll('fieldset,.slots,.lines,.fill,.err,.or,.sign-here,[data-lines],[data-tline],.checks,[data-note],[data-title]').forEach(function (x) { x.remove(); });
      ($('.sheet', form) || form).insertBefore(r, $('.door', form)); r.focus({ preventScroll: true }); r.scrollIntoView({ block: 'center' });
    });
  }

  /* ---- teams: when do I drop him off ---- */
  var MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var PLACE = { u: 'USABL', d: 'Diamond Nation', p: 'Perfect Game', c: 'CPBA' }, FULL = { Tue: 'Tuesday', Thu: 'Thursday' };
  var min = function (t) { var x = t.split(':'); return x[0] * 60 + +x[1]; };
  var nm = function (t) { return t.age + (t.side ? ' ' + t.side : ''); };
  var falls = function (t) { return t.fall.split(' ').map(function (x) { var m = x.slice(1).split('/'); return { p: PLACE[x[0]], m: MO[m[0] - 1], d: m[1] }; }); };
  function dayBox(name, p, s) {
    var due = early(p, s), rows = [[p, 'Practice']]; if (s) rows.push([s, 'Speed, agility and arm care']);
    rows.sort(function (a, b) { return min(a[0]) - min(b[0]); });
    return '<div class="day"><h3><span>' + name + '<b>Be here at</b></span><span class="drums lg" data-due="' + due + '" role="img"></span></h3><p class="slip">' +
      rows.map(function (r) { return '<span>' + r[1] + '<em>' + r[0] + '</em></span>'; }).join('') + '</p></div>';
  }
  var lot = $('[data-teams]');
  if (lot) {
    lot.innerHTML = L.teams.map(function (t) {
      return '<li><button type="button" class="mini" id="' + t.id + '" aria-expanded="false"><b>' + t.age + (t.side ? '<i>' + t.side + '</i>' : '') + '</b><span class="win"><span>Mon + ' + t.day + '</span></span></button></li>';
    }).join('') + '<li><a class="mini" href="tryouts.html"><b>New?</b><span class="win"><span>Ask us</span></span></a></li>';
    var week = document.createElement('li'); week.className = 'week'; week.setAttribute('aria-live', 'polite');
    var openTeam = function (b, move) {
      var t = L.teams.filter(function (x) { return x.id === b.id; })[0], li = b.parentNode, items = [].filter.call(lot.children, function (x) { return x !== week; });
      if (b.getAttribute('aria-expanded') !== 'true') {
        each('.mini[aria-expanded]', function (x) { x.setAttribute('aria-expanded', x === b); }, lot);
        week.remove();
        var last = items.filter(function (x) { return Math.abs(x.offsetTop - li.offsetTop) < 4; }).pop();
        var more = '';
        if (t.photo) more += '<figure><a href="' + t.page + '"><img src="img/' + t.photo + '-800.webp" width="800" height="' + t.photoH + '" alt="' + t.cap + '"></a><figcaption>' + t.cap + ' <a href="' + t.page + '">See more</a></figcaption></figure>';
        if (t.fall && !t.photo) { var by = {}; falls(t).forEach(function (f) { (by[f.p] = by[f.p] || []).push(f.m.slice(0, 3) + ' ' + f.d); });
          more += '<p><b>' + (t.age === '15U' ? '15U' : nm(t)) + ' on the fall 2026 schedule.</b> ' + Object.keys(by).map(function (k) { return k + ': ' + by[k].join(', ') + '.'; }).join(' ') + '</p>'; }
        week.innerHTML = '<div class="weekbox' + (t.photo ? ' pic2' : '') + '"><h2>' + nm(t) + ' this winter</h2>' + dayBox('Monday', t.mon, t.monS) + dayBox(FULL[t.day], t.also, t.alsoS) +
          '<div class="more"><a class="fill" href="tryouts.html?team=' + t.id + '"><b>Ask about ' + nm(t) + '</b><span>For spring and summer 2027</span></a>' + more + '</div></div>';
        last.after(week);
        each('[data-due]', function (d) { var c = new Counter(d); c.show('0:00', false); c.show(d.dataset.due, true); }, week);
      }
      if (move) { var r = week.getBoundingClientRect(), y = li.getBoundingClientRect().top; if (r.bottom > innerHeight || y < 0) scrollTo({ top: scrollY + y - 12, behavior: still.matches || move === 'now' ? 'auto' : 'smooth' }); }
    };
    lot.addEventListener('click', function (e) { var b = e.target.closest('button.mini'); if (b) { openTeam(b, true); history.replaceState(null, '', '#' + b.id); } });
    var fromHash = function () { var b = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (b && b.classList.contains('mini')) openTeam(b, 'now'); };
    fromHash(); addEventListener('hashchange', fromHash); addEventListener('load', fromHash);
    var wide = innerWidth; addEventListener('resize', function () { if (innerWidth === wide) return; wide = innerWidth; var b = $('.mini[aria-expanded=true]', lot); if (b) { b.setAttribute('aria-expanded', 'false'); openTeam(b); } });
  }
  each('[data-fall]', function (el) {
    var t = L.teams.filter(function (x) { return x.id === el.dataset.fall; })[0]; el.classList.add('where');
    el.innerHTML = falls(t).map(function (f) { return '<li><b>' + f.d + '</b>' + f.m + '<span>' + f.p + '</span></li>'; }).join('');
  });
  // eight weeks in a row from the first day
  each('[data-dates]', function (el) {
    var p = el.dataset.dates.split('-'), h = '';
    for (var i = 0; i < 8; i++) { var d = new Date(+p[0], p[1] - 1, +p[2] + i * 7); h += '<li><b>' + d.getDate() + '</b>' + MO[d.getMonth()] + '</li>'; }
    el.innerHTML = h;
  });

  /* ---- 13U Blue: three keys, three banners ---- */
  var three = $('[data-three]');
  if (three) {
    var B = { 1: ['13u-blue-2026-spring-swing', '13U Blue under the lights with the 2026 Spring Swing Champions banner'], 2: ['13u-blue-2026-spring-fever', '13U Blue with the 2026 Spring Fever Champions banner'], 3: ['13u-blue-2026-fathers-day-banner', '13U Blue with the 2026 Father\u2019s Day Classic Champions banner'] };
    var pic = $('.three-pic img', three), keys = three.querySelectorAll('.key');
    three.addEventListener('click', function (e) {
      var k = e.target.closest('.key'); if (!k || k.getAttribute('aria-pressed') === 'true') return;
      var b = B[k.dataset.n]; press(keys, k);
      pic.previousElementSibling.srcset = 'img/' + b[0] + '.webp'; pic.src = 'img/' + b[0] + '-800.webp'; pic.alt = b[1]; pic.dataset.zoom = 'img/' + b[0] + '.webp';
      $('[data-roll]', three).counter.show(k.dataset.n, true);
    });
  }

  /* ---- Gas Academy ---- */
  var gas = $('[data-gas]'), money = function (n) { return '$' + String(n).replace(/(\d)(\d{3})$/, '$1,$2'); };
  if (gas) {
    var G = L.gas, s = { age: 0, week: param('class') === 'older' ? 2 : 1, phase: '', c: false }, tot = $('[data-roll]', gas).counter, q = function (n) { return $('[data-q=' + n + ']', gas); };
    var kidOld = function () { return s.age >= 15; };
    var sum = function () { return (s.week === 2 ? G.twice : G.once) + (kidOld() && s.phase === 'no' ? G.evaluation : 0) + (s.c ? G.catching : 0); };
    var lines = function () {
      var r = [[s.week === 2 ? 'Twice a week, 8 weeks' : 'Wednesdays, 8 weeks', '$' + (s.week === 2 ? G.twice : G.once)]];
      if (kidOld() && s.phase === 'no') r.push(['Motor Preference evaluation', '$' + G.evaluation]);
      if (s.c) r.push(['Catching, 8 Saturdays', '$' + G.catching]);
      return r;
    };
    var paint = function (roll) {
      if (s.age && s.age < 13) s.week = 1; if (kidOld()) s.week = 2;
      var t = String(sum()); tot.show((t.length < 4 ? '_' : '') + '$' + t, roll);
      $('[data-lines]', gas).innerHTML = lines().map(function (r) { return '<span class="li">' + r[0] + '<b>' + r[1] + '</b></span>'; }).join('');
      q('week').hidden = !(s.age === 13 || s.age === 14); q('phase').hidden = !kidOld();
      each('[data-age]', function (b) { b.setAttribute('aria-pressed', +b.dataset.age === s.age); }, gas);
      each('[data-week]', function (b) { b.setAttribute('aria-pressed', +b.dataset.week === s.week); }, gas);
      each('[data-phase]', function (b) { b.setAttribute('aria-pressed', b.dataset.phase === s.phase); }, gas);
      $('[data-catch]', gas).setAttribute('aria-pressed', s.c);
      $('[data-catchline]', gas).textContent = !s.age ? 'Saturdays from January 9' : 'Saturdays at ' + (s.age < 13 ? '12:30' : '1:30') + (s.week === 2 ? '. Ask us how it fits' : ', from January 9');
      $('[data-sum]', gas).textContent = s.age ? s.age + ' years old, ' + money(sum()) + (kidOld() && !s.phase ? ' so far' : '') : 'Pick his age first';
      $('.err', gas).hidden = true;
    };
    gas.addEventListener('click', function (e) {
      var b = e.target.closest('.key'); if (!b) return; var d = b.dataset;
      if (d.age) s.age = +d.age; else if (d.week) s.week = +d.week; else if (d.phase) s.phase = d.phase; else if ('catch' in d) s.c = !s.c;
      paint(true);
    });
    wire(gas, function () { return !s.age ? ['Tap his age, so the price is right.', $('fieldset', gas)] : kidOld() && !s.phase ? ['Was he in Phase 1? Tap yes or no.', $('[data-q=phase] .keys', gas).parentNode] : null; },
      function () { return [['Age', s.age]].concat(lines(), [['Total', money(sum())]]); });
    paint(false);
  }
  var gauge = $('[data-gauge]');
  if (gauge) {
    var SAY = { 1: '15 minutes getting ready to throw.', 2: '30 minutes of bullpen, two pitchers at a time.', 3: '15 minutes after he throws. Then he is yours again.' }, ANG = { 1: -67.5, 2: 0, 3: 67.5 };
    var part = function (n) {
      press(gauge.querySelectorAll('[data-part]'), $('[data-part="' + n + '"]', gauge));
      each('[data-arc]', function (a) { a.classList.toggle('on', a.dataset.arc === String(n)); }, gauge);
      $('.needle', gauge).style.transform = 'rotate(' + ANG[n] + 'deg)'; $('.say', gauge).textContent = SAY[n];
    };
    gauge.addEventListener('click', function (e) { var b = e.target.closest('[data-part],[data-arc]'); if (b) part(b.dataset.part || b.dataset.arc); });
    part(2);
  }

  /* ---- catching ---- */
  var clip = $('[data-clip]');
  if (clip) {
    var ck, TICK = '<svg viewBox="0 0 26 26" aria-hidden="true"><path fill="none" stroke="#073369" stroke-width="3" d="M3 3H23V23H3Z"/><path fill="none" stroke="#5FA000" stroke-width="5" d="M5 13L11 19L25 2"/></svg>', clocks = document.querySelectorAll('.shop-words [data-roll]');
    var cat = function (k, roll) {
      ck = k; var c = L.catching[k];
      press(document.querySelectorAll('[data-cat]'), $('[data-cat=' + k + ']'));
      clocks[0].counter.show((c.time.length < 5 ? '_' : '') + c.time, roll);
      if (!$('[data-title]', clip)) return;
      $('[data-title]', clip).textContent = c.title; $('[data-note]', clip).textContent = c.note;
      $('[data-checks]', clip).innerHTML = c.list.map(function (x) { return '<li>' + x + TICK + '</li>'; }).join('');
      $('[data-sum]', clip).textContent = c.ages + ', $' + L.gas.catching;
    };
    each('[data-cat]', function (b) { b.addEventListener('click', function () { cat(b.dataset.cat, true); }); });
    wire(clip, function () { return null; }, function () { var c = L.catching[ck]; return [['Class', c.ages], ['Time', 'Saturdays, ' + c.time], ['First day', 'January 9'], ['Total', '$' + L.gas.catching]]; });
    cat('older', false);
  }

  /* ---- tryouts ---- */
  var tr = $('[data-try]');
  if (tr) {
    var pick = '', plain = '', tset = function (id) {
      var ts = L.teams.filter(function (t) { return t.id === id || t.age.toLowerCase() === id; }), age = id === 'futures' ? id : ts.length ? ts[0].age.toLowerCase() : ''; if (!age) return;
      pick = age; plain = id === 'futures' ? 'Expos Futures, 7U to 9U' : ts.length === 1 ? nm(ts[0]) : ts[0].age;
      press(tr.querySelectorAll('[data-t]'), $('[data-t="' + age + '"]', tr));
      $('[data-tline]', tr).textContent = id === 'futures' ? 'Expos Futures is new. Winter training starts in February, twice a week.' :
        ts.length === 1 ? nm(ts[0]) + ' is in the building Mondays and ' + FULL[ts[0].day] + 's this winter.' :
        'Two ' + ts[0].age + ' teams, Blue and Black. Mondays for both, plus ' + ts.map(function (t) { return FULL[t.day] + ' for ' + t.side; }).sort().reverse().join(' or ') + '.';
      $('[data-tbig]', tr).textContent = 'Ask about ' + (id === 'futures' ? 'Futures' : plain); $('.err', tr).hidden = true;
    };
    tr.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) tset(b.dataset.t); });
    wire(tr, function () { return pick ? null : ['Tap his age first.', $('fieldset', tr)]; }, function () { var p = tr.elements.position.value.trim(); return [['Asking about', plain]].concat(p ? [['Plays', esc(p)]] : []); });
    if (param('team')) tset(param('team'));
  }

  /* ---- winter hours ---- */
  var board = $('[data-board]');
  if (board) {
    var DAYS = [['Mon', 1], ['Tue', 2], ['Wed', 3], ['Thu', 4], ['Sat', 6]], bar = $('[data-days]'), plates = function (l, c) { return '<div class="pl ' + c + '">' + l.map(function (t) { return '<a href="teams.html#' + t.id + '">' + nm(t) + '</a>'; }).join('') + '</div>'; };
    var showDay = function (n, roll) {
      press(bar.children, bar.querySelector('[data-d="' + n + '"]'));
      if (n === 'Wed') { board.innerHTML = '<div class="solo"><h2>Pitchers</h2><p>Gas Academy, Wednesday nights from January 6 to February 24, 8U to 18U. One hour each. You get your time with his age group.</p><a class="fill" href="gas-academy.html"><b>See the prices</b><span>$450 or $650</span></a></div>'; return; }
      var hrs = {}, add = function (t, h, k) { hrs[h] = hrs[h] || { p: [], s: [] }; hrs[h][k].push(t); };
      if (n === 'Sat') { board.innerHTML = '<div class="hr"><span class="drums" data-h="12:30"></span><div><p>Catching, 8U to 12U</p></div></div><div class="hr"><span class="drums" data-h="_1:30"></span><div><p>Catching, 13U to 18U</p></div></div><div class="solo"><p>Eight Saturdays, January 9 to February 27.</p><a class="fill" href="catching.html"><b>Catching class</b><span>$320</span></a></div>'; }
      else {
        L.teams.forEach(function (t) { if (n === 'Mon') { add(t, t.mon, 'p'); if (t.monS) add(t, t.monS, 's'); } else if (t.day === n) { add(t, t.also, 'p'); if (t.alsoS) add(t, t.alsoS, 's'); } });
        board.innerHTML = Object.keys(hrs).sort(function (a, b) { return min(a) - min(b); }).map(function (h) {
          return '<div class="hr"><span class="drums" data-h="' + h + '"></span><div>' + (hrs[h].p.length ? '<p>Practice</p>' + plates(hrs[h].p, '') : '') + (hrs[h].s.length ? '<p>Speed, agility, arm care</p>' + plates(hrs[h].s, 's') : '') + '</div></div>';
        }).join('');
      }
      each('[data-h]', function (d) { d.setAttribute('role', 'img'); var c = new Counter(d); if (roll) c.show(d.dataset.h.replace(/\d/g, '0'), false); c.show(d.dataset.h, roll); }, board);
    };
    bar.innerHTML = DAYS.map(function (d) { return '<button type="button" class="key" data-d="' + d[0] + '">' + d[0] + '</button>'; }).join('');
    bar.addEventListener('click', function (e) { var b = e.target.closest('.key'); if (b) showDay(b.dataset.d, true); });
    var dow = new Date().getDay(), up = DAYS.filter(function (d) { return d[1] >= dow; })[0] || DAYS[0];
    showDay(dow === 0 ? 'Mon' : up[0], false);
  }

  /* ---- slide in letters ---- */
  function letters(el, text, max) {
    // break into as few tracks as fit
    var rows = [], line = '', cap = 11;
    text.split(' ').forEach(function (w) { if (line && (line + ' ' + w).length > cap) { rows.push(line); line = w; } else line = line ? line + ' ' + w : w; }); rows.push(line);
    var most = Math.max.apply(0, rows.map(function (r) { return r.length; })), w = el.clientWidth || 300, t = Math.min(max || 46, (w - 8) / most / 0.92);
    el.innerHTML = rows.map(function (r, n) {
      return '<span class="track" style="--t:' + t.toFixed(1) + 'px">' + r.split('').map(function (c, i) { var k = (c.charCodeAt(0) * 7 + i * 5 + n) % 11; return '<i class="' + (c === ' ' ? 'sp' : k === 3 ? 'tip' : k === 8 && /\w/.test(c) ? 'odd' : '') + '">' + (c === ' ' ? '' : esc(c)) + '</i>'; }).join('') + '</span>';
    }).join('');
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', text);
  }
  each('[data-letters]', function (el) { letters(el, el.dataset.letters, +el.dataset.max || 0); });
  var sign = $('[data-sign]');
  if (sign) {
    var list = $('[data-list]'), at = 0, C = L.colleges.concat(L.pros), face = $('[data-school]', sign), who = $('[data-names]', sign), find = $('[data-find]', sign);
    // typed words and list words are cleaned the same way: no apostrophes or periods, "&" is "and", a hyphen is a space
    var clean = function (x, gap, amp) { return x.toLowerCase().replace(/[\u2018\u2019\u02bc'`\u00b4]/g, gap || '').replace(/\./g, '').replace(/&/g, amp || ' and ').replace(/[^a-z0-9]+/g, ' ').trim(); };
    // O'Rourke is kept as "orourke" and as "o rourke", Franklin & Marshall with and without the "and"
    var forms = function (x) { return [clean(x), clean(x, ' '), clean(x, '', ' ')]; };
    var tight = function (x) { return x.replace(/ /g, ''); };
    var begins = function (text, q) { return forms(text).some(function (f) { return tight(f).indexOf(tight(q)) === 0; }); };
    // a match starts at the start of a word, spaces do not count: "pr" is not Springfield, "rourke" and "o rourke" are O'Rourke
    var hits = function (text, q) { return forms(text).some(function (f) { var w = f.split(' '); return w.some(function (_, i) { return w.slice(i).join('').indexOf(tight(q)) === 0; }); }); };
    var put2 = function (n, keep) { at = n; letters(face, C[n][0], innerWidth > 899 ? 62 : 44); who.textContent = C[n][1].join(', ');
      each('button', function (b) { b.setAttribute('aria-pressed', +b.dataset.i === n); }, list);
      if (!keep) { var b = $('[data-i="' + n + '"]', list); if (b) list.parentNode.scrollTop = b.parentNode.offsetTop - list.offsetTop - 60; } };
    var nope = function () { draw(''); at = -1; letters(face, 'NOT YET', innerWidth > 899 ? 62 : 44); who.textContent = 'No school or name like that on our list.'; };
    // a name was typed: the sign shows his school and only him
    var seek = function () { var q = clean(find.value), h = draw(find.value); if (h === -1) return nope(); if (h < 0) { if (at < 0) put2(idx(FIRST[turn]), true); return; } put2(h, true);
      if (!hits(C[h][0], q) && !hits(L.also[C[h][0]] || '', q)) who.textContent = C[h][1].filter(function (n) { return hits(n, q); }).join(', '); };
    var draw = function (text) {
      var q = clean(text), hit = -1;
      list.innerHTML = C.map(function (c, i) { var ok = !q || hits(c[0], q) || hits(L.also[c[0]] || '', q) || c[1].some(function (n) { return hits(n, q); }); if (ok && (hit < 0 || (begins(c[0], q) && !begins(C[hit][0], q)))) hit = i; return ok ? '<li><button type="button" data-i="' + i + '"><b>' + c[0] + '</b>' + c[1].join(', ') + '</button></li>' : ''; }).join('');
      $('.none').hidden = hit > -1; return q ? hit : -2;
    };
    draw('');
    var FIRST = ['Michigan', 'Stanford', 'Maryland', 'Boston College', 'Arizona', 'Vanderbilt', 'Notre Dame', 'Lehigh', 'Villanova', 'Penn', 'Seton Hall', 'Virginia', 'Lafayette', 'Brown', 'Wake Forest', 'Rutgers', 'Cornell', 'Duke'], turn = 0;
    var idx = function (n) { return C.map(function (c) { return c[0]; }).indexOf(n); };
    $('[data-change]', sign).addEventListener('click', function () { turn = (turn + 1) % FIRST.length; if (find.value) { find.value = ''; draw(''); } put2(idx(FIRST[turn])); });
    find.addEventListener('input', function () { seek(); });
    $('[data-clear]').addEventListener('click', function () { find.value = ''; draw(''); put2(idx(FIRST[turn]), true); });
    find.addEventListener('keydown', function (e) { if (e.key === 'Enter') find.blur(); });
    list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { put2(+b.dataset.i, true); if (innerWidth < 900) sign.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' }); } });
    if (param('q')) { find.value = param('q'); seek(); } else put2(idx('Michigan'), true);
    if (document.fonts) document.fonts.ready.then(function () { if (find.value) seek(); else put2(at, true); });
  }

  /* ---- home: roll a ball over the hose and the bell rings ---- */
  var drive = $('.drive');
  if (drive) drive.addEventListener('click', function () {
    if (drive.classList.contains('rung')) return;
    drive.classList.add('rung'); $('span', drive).textContent = 'Ding ding. We heard you.';
    setTimeout(function () { drive.classList.remove('rung'); }, 1900);
  });
})();

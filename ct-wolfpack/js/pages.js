/* The rooms behind the other doors. Each block runs only on the page that has its holder. */
(function () {
  var D = window.CTW, $ = function (s) { return document.querySelector(s); }, usd = function (n) { return '$' + n; };
  var tel = function (n) { return 'tel:+1' + n.replace(/\D/g, ''); };
  var MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var DAY = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var fig = function (p, cap, eager) { return '<img src="img/' + p[0] + '.webp" width="' + p[1] + '" height="' + p[2] + '" alt="' + (cap || p[3]) + '"' + (eager ? '' : ' loading="lazy"') + '>'; };

  /* ---------- my list: what somebody picked on The Cage and in the Weight Room. It stays while he walks between the two. ---------- */
  var bag = { get: function () { try { return JSON.parse(sessionStorage.getItem('ctw-list')) || []; } catch (e) { return []; } },
    set: function (l) { try { sessionStorage.setItem('ctw-list', JSON.stringify(l)); } catch (e) {} },
    has: function (k) { return this.get().some(function (x) { return x.k === k; }); },
    put: function (x, group) { var l = this.get().filter(function (y) { return y.k !== x.k && !(group && y.g === group); }); x.g = group || ''; l.push(x); this.set(l); },
    out: function (k) { this.set(this.get().filter(function (y) { return y.k !== k; })); } };

  /* ---------- programs.html: the season wall ---------- */
  if ($('#runs')) {
    // March 1 to August 31 is 184 days; the tape is cut to the real dates.
    var start = Date.UTC(2027, 2, 1), day = function (d) { return (Date.UTC(2027, d[0] - 1, d[1]) - start) / 864e5; }, pc = function (n) { return (n / 184 * 100).toFixed(2) + '%'; };
    var lines = [0, 31, 61, 92, 122, 153].map(function (n) { return '<i class="mo" style="--m:' + pc(n) + '"></i>'; }).join('');
    $('#runs').innerHTML = D.programs.map(function (p) {
      var l = day(p.from), n = day(p.to) - l + 1, side = n > 88 ? 'in1' : l > 60 ? 'bef' : 'aft';
      return '<div class="run">' + lines + '<button class="bar1" aria-expanded="false" aria-controls="s-' + p.id + '" data-id="' + p.id + '"><b>' + p.age + ' <small>' + p.season + '</small></b><em>' + usd(p.price) + '</em>' +
        '<span class="tape" style="--l:' + pc(l) + ';--n:' + pc(n) + '"><i></i><span class="' + side + '">' + p.dates + '</span></span></button><div class="slot"></div></div>';
    }).join('');
    var sheets = {}, wide = matchMedia('(min-width:900px)');
    D.programs.forEach(function (p) {
      var s = document.createElement('section'); s.className = 'cloth sheet'; s.id = 's-' + p.id; s.hidden = true;
      s.innerHTML = (p.photo ? '<figure>' + fig(p.photo) + '<figcaption>' + p.photo[3] + '</figcaption></figure>' : '') +
        '<div class="in2"><h3>' + p.age + ' ' + p.season + '</h3><ul><li><b>' + p.dates + ', 2027</b></li><li>' + [p.games].concat(p.has).join('</li><li>') + '</li><li>The Batting Cage, unlimited, ' + p.use + '</li><li>Registration runs to ' + p.reg + ', 2027</li></ul>' +
        '<div class="cost">' + usd(p.price) + '<span>uniform is extra,<br>payment plans available</span></div>' + (p.where ? '<p>' + p.where + '</p>' : '') +
        '<a class="mat" href="join.html?p=' + p.id + '">Ask about a spot, ' + p.age.replace(/ /g, '\u00a0') + '</a></div>';
      sheets[p.id] = s;
    });
    var openId, place = function () { D.programs.forEach(function (p) { (wide.matches ? $('#side') : $('.bar1[data-id="' + p.id + '"]').parentNode.querySelector('.slot')).appendChild(sheets[p.id]); }); };
    var pick = function (id, still) {
      var b = $('.bar1[data-id="' + id + '"]'), y = b.getBoundingClientRect().top; openId = id;
      D.programs.forEach(function (p) { sheets[p.id].hidden = p.id !== id; $('.bar1[data-id="' + p.id + '"]').setAttribute('aria-expanded', p.id === id); });
      if (still) return;
      if (!wide.matches) { scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); scrollBy({ top: b.getBoundingClientRect().top - 10, behavior: 'smooth' }); }   // the strip you tapped goes to the top, its banner is right under it
    };
    var shut = function () { openId = ''; D.programs.forEach(function (p) { sheets[p.id].hidden = true; $('.bar1[data-id="' + p.id + '"]').setAttribute('aria-expanded', 'false'); }); };
    place(); wide.addEventListener('change', function () { place(); if (wide.matches && !openId) pick(D.programs[0].id, 1); });
    $('#runs').onclick = function (e) { var b = e.target.closest('.bar1'); if (!b || CTW.twice(b)) return; if (b.dataset.id !== openId) pick(b.dataset.id); else if (!wide.matches) shut(); };
    var want = function () { return D.programs.some(function (p) { return p.id === location.hash.slice(1); }) && location.hash.slice(1); };
    if (want() || wide.matches) pick(want() || D.programs[0].id, 1);   // on a phone the wall starts whole, all five shut
    if (want()) requestAnimationFrame(function () { $('.bar1[data-id="' + openId + '"]').scrollIntoView({ behavior: 'instant', block: 'start' }); scrollBy({ top: -10, behavior: 'instant' }); });
    addEventListener('hashchange', function () { if (want()) pick(want()); });
  }

  /* ---------- cage.html ---------- */
  if ($('#clinics')) {
    var W = D.winter, utc = function (s) { return Date.parse(s + 'T00:00:00Z'); };
    // Every date of one weekday between the first and last printed day, without the closed week
    var dates = function (wd) { var o = []; for (var t = utc(W.from); t <= utc(W.to); t += 864e5) if (new Date(t).getUTCDay() === wd && (t < utc(W.offFrom) || t > utc(W.offTo))) o.push(t); return o; };
    var say = function (ts) { var m = -1; return ts.map(function (t, i) { var d = new Date(t), k = d.getUTCMonth(), nx = i + 1 < ts.length ? new Date(ts[i + 1]).getUTCMonth() : -1, s = k === m ? (nx === k ? ', ' : ' and ') : (i ? ', ' : '') + MON[k] + ' '; m = k; return s + d.getUTCDate(); }).join(''); };
    var dayName = function (ds) { return ds.map(function (d) { return DAY[d]; }).join(' and '); };
    var age = 0;
    $('#ages').innerHTML = W.ages.map(function (a, i) { return '<button class="pick" data-i="' + i + '"><small>Ages</small>' + a.age + '</button>'; }).join('');
    var clinics = function () {
      var a = W.ages[age];
      document.querySelectorAll('#ages .pick').forEach(function (b, i) { b.setAttribute('aria-pressed', i === age); });
      $('#clinics').className = 'clinics' + (a.clinics.length < 2 ? ' solo' : '');
      $('#clinics').innerHTML = a.clinics.map(function (c) {
        if (c.opts) { var any = c.opts.some(function (o) { return bag.has(o[0] + '-6'); });
          return '<div class="clinic"><div class="hd"><h3>' + c.name + '</h3><em>' + usd(c.price) + ' each</em></div><p>' + c.more + '</p><p class="tapd">Tap an hour</p><div class="days" style="--c:3">' + c.opts.map(function (o) {
            return '<button class="tile" data-c="' + o[0] + '" data-d="6" aria-pressed="' + bag.has(o[0] + '-6') + '">' + o[1] + '<small>' + o[2].replace(' PM', '\u00a0PM') + '</small></button>'; }).join('') + '</div>' + (any ? '<p class="when"><b>Saturdays:</b> ' + say(dates(6)) + '.</p>' : '') + '</div>'; }
        var on = c.days.filter(function (d) { return bag.has(c.id + '-' + d.join('')); });
        return '<div class="clinic"><div class="hd"><h3>' + c.name + '</h3><em>' + usd(c.price) + '</em></div><p>' + (c.days[0].length === 1 && c.days[0][0] === 6 ? 'Saturdays, ' : c.days[0].length === 1 ? 'One day a week, ' : '') + c.time + '.' + (c.more ? ' ' + c.more : '') + '</p>' + (c.days.length > 1 ? '<p class="tapd">' + (c.days[0].length > 1 ? 'Tap his two nights' : 'Tap a day') + '</p>' : '') +
          '<div class="days" style="--c:' + (c.days.length) + '">' + c.days.map(function (d) {
            var k = c.id + '-' + d.join(''), yes = bag.has(k), t = c.days.length === 1 ? (yes ? 'Saturdays are on my list' : 'Put it on my list') : d.length > 1 ? DAY[d[0]].slice(0, 3) + ' and ' + DAY[d[1]].slice(0, 3) : DAY[d[0]].slice(0, 3);
            return '<button class="tile" data-c="' + c.id + '" data-d="' + d.join('') + '" aria-pressed="' + yes + '" aria-label="' + c.name + ', ' + dayName(d) + '">' + t + '</button>'; }).join('') + '</div>' +
          on.map(function (d) { return '<p class="when">' + d.map(function (x) { return '<b>' + DAY[x] + 's:</b> ' + say(dates(x)) + '.'; }).join('<br>') + '</p>'; }).join('') + '</div>';
      }).join('');
    };
    // a Saturday hour stands on its own, so it gets its own name and time
    var pickc = function (a, id) { var o, c = a.clinics.find(function (x) { return x.id === id || x.opts && (o = x.opts.find(function (y) { return y[0] === id; })); }); return o ? { id: o[0], name: o[1], time: o[2], price: c.price } : c; };
    $('#ages').onclick = function (e) { var b = e.target.closest('.pick'); if (b) { age = +b.dataset.i; clinics(); } };
    $('#clinics').onclick = function (e) {
      var b = e.target.closest('.tile'); if (!b || CTW.twice(b.dataset.c + b.dataset.d)) return;
      var a = W.ages[age], c = pickc(a, b.dataset.c), d = b.dataset.d.split('').map(Number), k = c.id + '-' + b.dataset.d;
      bag.has(k) ? bag.out(k) : bag.put({ k: k, name: c.name + ', ages\u00a0' + a.age.replace(/ /g, '\u00a0'), when: dayName(d) + 's, ' + c.time + '. ' + (d[0] === 6 ? 'January 30 to March 13' : 'January 25 to March 14'), price: c.price }, c.one ? c.id : '');
      all(); var n = $('#clinics [data-c="' + c.id + '"][data-d="' + b.dataset.d + '"]'); if (n) n.focus({ preventScroll: true });
    };

    // rows on the price board
    var rows = {
      turns: D.turns.map(function (t) { return { k: 't-' + t[0], label: t[0] + ' <small>' + t[1] + (t[1] > 1 ? ' turns' : ' turn') + (t[1] === 60 ? ', only $2 a turn' : '') + '</small>', name: t[0], when: t[1] + (t[1] > 1 ? ' turns' : ' turn') + ' in the cage, ' + t[1] * 10 + ' pitches', price: t[2], n: t[1] * 10 }; }),
      tunnels: D.tunnels.map(function (t, i) { return { k: 'u-' + i, label: t[0].replace(/ with (.*)/, ' <small>with $1</small>'), name: 'A tunnel, ' + t[0], when: '', price: t[1] }; }),
      member: [{ k: 'm', label: 'One month, one person', name: 'Monthly membership', when: 'Cages and tunnels as much as he wants', price: D.membership }],
      lessons: D.lessons.map(function (l) { return { k: 'l-' + l[0], label: l[0] + (l[0] > 1 ? ' lessons' : ' lesson') + (l[0] > 1 ? ' <small>' + usd(l[1] / l[0]) + ' each</small>' : ''), name: l[0] + (l[0] > 1 ? ' lessons' : ' lesson'), when: 'One on one, 30 minutes', price: l[1] }; }),
      strength: D.strength.months.map(function (m) { return { k: 's-' + m[0], label: m[0] + (m[1] ? ' <small>' + m[1] + '</small>' : ''), name: 'Strength, ' + m[0], when: 'Monday to Thursday, as much as he wants', price: D.strength.price }; }) };
    var many = { strength: 1 };                      // months add up, everything else is one from the group
    var boards = function () {
      Object.keys(rows).forEach(function (g) {
        $('#' + g).innerHTML = rows[g].map(function (r) { return '<button class="pick price" data-g="' + g + '" data-k="' + r.k + '" aria-pressed="' + bag.has(r.k) + '"><b>' + r.label + '</b><em>' + usd(r.price) + '</em></button>'; }).join('');
      });
    };
    // one yellow ball for each pitch, thirty in a row. Before a pick the floor is full: that is a Grand Slam.
    var floor = function (r) {
      r = r || rows.turns[rows.turns.length - 1];
      var n = r.n, full = Math.floor(n / 30), rest = n % 30;
      document.querySelector('.balls').style.setProperty('--rows', Math.max(2, Math.ceil(n / 30)));
      $('#ballpath').setAttribute('d', (full ? 'M0 ' + (200 - full * 10) + 'H300V200H0Z' : '') + (rest ? 'M0 ' + (190 - full * 10) + 'H' + rest * 10 + 'V' + (200 - full * 10) + 'H0Z' : ''));
      $('#ballsay').textContent = 'A ' + r.name + ' is ' + n + ' pitches.';
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.price'); if (!b || CTW.twice(b.dataset.k)) return;
      var g = b.dataset.g, r = rows[g].find(function (x) { return x.k === b.dataset.k; });
      bag.has(r.k) ? bag.out(r.k) : bag.put({ k: r.k, name: r.name, when: r.when, price: r.price }, many[g] ? '' : g);
      if (g === 'turns') floor(bag.has(r.k) ? r : null);
      all(); $('[data-k="' + r.k + '"]').focus({ preventScroll: true });
    });
    var mine = function () {
      var l = bag.get(), t = l.reduce(function (s, x) { return s + x.price; }, 0);
      $('#tot').classList.toggle('on', l.length > 0 && !seen); document.body.classList.toggle('hasbag', l.length > 0);
      $('#totn').textContent = l.length + (l.length === 1 ? ' thing' : ' things') + ' on my list'; $('#tots').textContent = usd(t);
      if (!$('#mine')) return;
      $('#mine').innerHTML = l.length ? '<ul>' + l.map(function (x) { return '<li><div><b>' + x.name + '</b>' + x.when + '</div><em>' + usd(x.price) + '</em><button data-out="' + x.k + '" aria-label="Take ' + x.name + ' off my list">&times;</button></li>'; }).join('') + '</ul><div class="sum"><span>Total</span><span>' + usd(t) + '</span></div>'
        : '<p class="hint">Nothing on it yet. Tap a price on this page and it lands here, or call the building at <a class="em" href="' + tel(D.building.phone) + '">' + D.building.phone + '</a>.</p>';
      $('#sendform').hidden = !l.length;
    };
    var seen = false, all = function () { clinics(); boards(); mine(); };
    $('#mine').onclick = function (e) { var b = e.target.closest('[data-out]'); if (b) { bag.out(b.dataset.out); all(); if (b.dataset.out.indexOf('t-') === 0) floor(null); } };
    new IntersectionObserver(function (es) { seen = es[0].isIntersecting; $('#tot').classList.toggle('on', bag.get().length > 0 && !seen); }, { rootMargin: '0px 0px -30% 0px' }).observe($('#list'));
    all(); floor(rows.turns.find(function (r) { return bag.has(r.k); }));
    $('#sendform').onsubmit = function (e) {
      e.preventDefault(); if (!CTW.check(this)) return;
      bag.set([]); CTW.sent($('#listbox'), ['Got it. On the real site this goes to Chris.', 'This is a sample, so nothing was sent.']); $('#tot').classList.remove('on'); document.body.classList.remove('hasbag'); clinics(); boards(); floor(null);
    };
    if (location.hash) requestAnimationFrame(function () { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); });
  }

  /* ---------- weight-room.html: a plate on the bar for every class ---------- */
  if ($('#wk')) {
    var S = D.strength, onb = {}, month = 0;
    $('#wk').innerHTML = S.days.map(function (d) { return '<h3>' + d.slice(0, 3) + '</h3>'; }).join('') + S.times.map(function (t) { return S.days.map(function (d) { return '<button class="tile" data-s="' + d + ' ' + t + '" aria-pressed="false" aria-label="' + d + ' ' + t + '">' + t + '</button>'; }).join(''); }).join('');
    $('#mo').innerHTML = S.months.map(function (m, i) { return '<button class="tile" data-m="' + i + '" aria-pressed="' + (i === 0) + '">' + m[0] + '</button>'; }).join('');
    var load = function () {
      var n = Object.keys(onb).filter(function (k) { return onb[k]; }).length;
      // Plates go on one side, then the other, against the collar. Red first, the rest black, like the rack.
      document.querySelectorAll('#bar [data-p]').forEach(function (p) { p.style.visibility = +p.dataset.p < n ? 'visible' : 'hidden'; });
      $('#say').innerHTML = (n ? n + (n === 1 ? ' night a week. ' : ' classes a week. ') : 'Tap a class. ') + '<span>' + (n ? 'Still ' : '') + '$199 a month.</span>';
    };
    $('#wk').onclick = function (e) { var b = e.target.closest('.tile'); if (!b || CTW.twice(b)) return; onb[b.dataset.s] = !onb[b.dataset.s]; b.setAttribute('aria-pressed', !!onb[b.dataset.s]); load(); };
    var name = function () { $('#putm').textContent = 'Put ' + S.months[month][0] + ' on my list'; $('#mnote').textContent = S.months[month][1] ? S.months[month][0] + ': ' + S.months[month][1] + '.' : 'March is the last month.'; };
    $('#mo').onclick = function (e) { var b = e.target.closest('.tile'); if (!b) return; month = +b.dataset.m; this.querySelectorAll('.tile').forEach(function (x, i) { x.setAttribute('aria-pressed', i === month); }); name(); };
    $('#putm').onclick = function () { var m = S.months[month][0], c = Object.keys(onb).filter(function (k) { return onb[k]; }); bag.put({ k: 's-' + m, name: 'Strength, ' + m, when: c.length ? c.join(', ') : 'Monday to Thursday, as much as he wants', price: S.price }, ''); };
    load(); name();
  }

  /* ---------- titles.html ---------- */
  if ($('#shelves')) {
    var tro = function (t, eager) { return '<figure class="tro" id="' + t.id + '"><a href="img/' + t.img + '.webp" data-look="' + (t.age ? t.age + ', ' : '') + t.name + ', ' + t.when + '">' + fig([t.img, t.w, t.h], t.alt, eager) + '</a><figcaption class="tb"><div><b>' + t.name + '</b><span>' + (t.age ? t.age + ', ' : '') + t.when + '. ' + t.more + '</span></div></figcaption></figure>'; };
    var by = function (id) { return D.shelf.find(function (t) { return t.id === id; }); };
    document.querySelectorAll('[data-shelf]').forEach(function (el, n) { el.innerHTML = '<div class="on1">' + el.dataset.shelf.split(' ').map(function (id) { return tro(by(id), !n); }).join('') + '</div>'; });
    var bb = D.beachBash; $('#beach').innerHTML = '<div><b>' + bb.name + '</b><span>' + bb.age + ', ' + bb.when + '.</span></div>';
  }

  /* ---------- college.html ---------- */
  if ($('#names')) {
    var tidy = function (s) { return s.replace(/ University$/, '').replace(/^University of /, ''); }, how = 'school';
    var draw = function () {
      var plain = function (s) { return s.toLowerCase().replace(/[.'\u2018\u2019]/g, '').replace(/\s+/g, ' ').trim(); }, q = plain($('#q').value), hit = D.colleges.filter(function (c) { return plain(c[0] + ' ' + c[1]).indexOf(q) > -1; }), g = {};
      var last = function (n) { return n.split(' ').pop(); }, note = function (n) { return n === 'Garrett Stonehouse' ? '<small>Now our Director of Recruiting & Player Development</small>' : ''; };
      if (how === 'school') hit.forEach(function (c) { (g[tidy(c[1])] = g[tidy(c[1])] || []).push(c[0]); });
      else hit.forEach(function (c) { g[c[0]] = [tidy(c[1])]; });
      $('#names').className = 'names' + (how === 'name' ? ' byname' : ''); $('#names').innerHTML = Object.keys(g).sort(function (a, b) { return how === 'school' ? a.localeCompare(b) : last(a).localeCompare(last(b)) || a.localeCompare(b); }).map(function (k) {
        return '<div class="sch"><h3>' + k + '</h3><p>' + g[k].map(function (n) { return n + (how === 'school' ? note(n) : ''); }).join('<br>') + (how === 'name' ? note(k) : '') + '</p></div>'; }).join('');
      $('#count').textContent = !q ? D.colleges.length + ' names.' : hit.length ? hit.length + (hit.length === 1 ? ' name.' : ' names.') : 'Nobody by that name or school yet.';
    };
    $('#q').oninput = draw;
    $('#sort').onclick = function (e) { var b = e.target.closest('.tile'); if (!b) return; how = b.dataset.how; this.querySelectorAll('.tile').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); };
    draw();
  }

  /* ---------- coaches.html ---------- */
  if ($('#bros')) $('#bros').innerHTML = ['chris', 'mike'].map(function (k) { var p = D.staff[k]; return '<article class="cloth"><h2><span class="vh">' + p.name + '</span><svg class="lt" aria-hidden="true"><text x="3" y=".93em">' + p.name + '</text></svg></h2><p class="role">' + p.role + '</p><dl>' + p.facts.map(function (f) { return '<dt>' + f[0] + '</dt><dd>' + f[1] + '</dd>'; }).join('') + '</dl></article>'; }).join('');

  /* ---------- join.html ---------- */
  CTW.check = function (f) {                        // the few things we insist on, and a phone or an email Chris can really use
    var bad = null; f.querySelectorAll('[required]').forEach(function (i) {
      var v = i.value.trim(), ok = i.name === 'reach' ? /\S@\S+\.\S/.test(v) || v.replace(/\D/g, '').length >= 10 : i.name === 'age' ? /\d/.test(v) : v;
      if (!ok && !bad) bad = i; });
    var e = f.querySelector('.err'); e.hidden = !bad;
    if (bad) { e.textContent = bad.name === 'reach' && bad.value.trim() ? 'That does not look right. Type a phone with all 10 digits, or an email with the @.' : 'We still need: ' + bad.dataset.need + '.'; bad.focus(); }
    return !bad;
  };
  if ($('#evalform')) {
    var sel = $('#which'), f = $('#evalform');
    sel.innerHTML = D.programs.map(function (p) { return '<option value="' + p.id + '">' + p.age + ' ' + p.season + '</option>'; }).join('') + '<option value="">Not sure yet</option>';
    var ask = new URLSearchParams(location.search).get('p'); sel.value = D.programs.some(function (p) { return p.id === ask; }) ? ask : '';
    var nameit = function () { var p = D.programs.find(function (x) { return x.id === sel.value; }); $('#sendit').textContent = p ? 'Ask about ' + p.age + ' ' + p.season : 'Set up his eval'; };
    sel.onchange = nameit; nameit();
    f.onsubmit = function (e) { e.preventDefault(); if (!CTW.check(f)) return;
      CTW.sent($('#evalbox'), ['Got it. Chris would have this now.', 'This is a sample site, so nothing was sent. On the real one he would get back to you to set a time.']); };
  }

  /* ---------- photos.html: find the wolf. data-at holds every wolf in the picture: x, y, half width, half height in picture pixels ---------- */
  if ($('#hunt')) {
    var NS = 'http://www.w3.org/2000/svg', spots = [].slice.call(document.querySelectorAll('.spot')), total = 0, got;
    try { got = JSON.parse(sessionStorage.getItem('ctw-wolf')) || {}; } catch (e) { got = {}; }
    var ring = function (w) {                      // one stroke of yellow chalk that does not quite meet
      var x = w[0], y = w[1], a = w[2] * 1.12, b = w[3] * 1.12, p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + (x + a * .35) + ' ' + (y - b * 1.02) + 'C' + (x - a * .7) + ' ' + (y - b * 1.2) + ' ' + (x - a * 1.12) + ' ' + (y - b * .5) + ' ' + (x - a * 1.02) + ' ' + (y + b * .1) + 'S' + (x - a * .45) + ' ' + (y + b * 1.08) + ' ' + (x + a * .12) + ' ' + (y + b * 1.02) + 'S' + (x + a * 1.12) + ' ' + (y + b * .5) + ' ' + (x + a) + ' ' + (y - b * .15) + 'S' + (x + a * .5) + ' ' + (y - b * 1.02) + ' ' + (x - a * .1) + ' ' + (y - b * .93));
      p.setAttribute('pathLength', 100); return p; };
    spots.forEach(function (f, s) {
      var im = f.querySelector('img'), W = im.getAttribute('width'), H = im.getAttribute('height'), v = document.createElementNS(NS, 'svg');
      f.w = f.dataset.at.split(';').map(function (t) { return t.split(',').map(Number); }); f.s = s; total += f.w.length;
      v.setAttribute('viewBox', '0 0 ' + W + ' ' + H); v.setAttribute('aria-hidden', 'true'); f.querySelector('.pic').appendChild(v);
      f.hint = f.querySelector('span').textContent; f.v = v;
      if (f.hasAttribute('data-free')) got[s + '.0'] = 1;
    });
    var count = function () { return Object.keys(got).length; };
    var tell = function (f) {                      // the line under a picture: the hint, then how many so far, then where he was
      var n = f.w.filter(function (w, i) { return got[f.s + '.' + i]; }).length, all = n === f.w.length, b = f.querySelector('button');
      f.querySelector('span').textContent = all ? f.querySelector('span').dataset.ans : n ? n + ' of ' + f.w.length + ' in this one.' : f.hint;
      f.classList.toggle('done', all); if (b) b.style.visibility = all ? 'hidden' : '';
    };
    var bar = function () {
      var n = count(), all = n === total;
      $('#packn').textContent = all ? 'All ' + total + '. He is bigger in person.' : n + ' of ' + total;
      $('#pack').classList.toggle('all', all); $('#again').hidden = !all;
      $('#pack').querySelectorAll('img').forEach(function (x, i) { x.className = i < n ? 'in' : ''; });
    };
    var find = function (f, i, still) { got[f.s + '.' + i] = 1; var p = ring(f.w[i]); if (!still) p.setAttribute('class', 'new'); f.v.appendChild(p); };
    var keep = function (f) { try { sessionStorage.setItem('ctw-wolf', JSON.stringify(got)); } catch (e) {} tell(f); bar(); };
    var start = function () { spots.forEach(function (f) { f.v.textContent = ''; f.w.forEach(function (w, i) { if (got[f.s + '.' + i]) find(f, i, 1); }); tell(f); }); bar(); };
    $('.wolves').innerHTML = new Array(total + 1).join('<img src="img/wolf-mini.webp" width="62" height="81" alt="">');
    start();
    var at = 0, ax, ay;
    $('.spots').onclick = function (e) {
      var f = e.target.closest('.spot'); if (!f) return;
      if (e.target.closest('button')) { f.w.forEach(function (w, i) { if (!got[f.s + '.' + i]) find(f, i); }); return keep(f); }
      var r = f.v.getBoundingClientRect(), k = f.w && r.width / f.v.viewBox.baseVal.width, x = e.clientX - r.left, y = e.clientY - r.top;
      if (!e.target.closest('.pic')) return;
      if (Date.now() - at < 400 && Math.abs(x - ax) + Math.abs(y - ay) < 12) return; at = Date.now(); ax = x; ay = y;   // a double tap is one tap
      var best = -1, near = 1e9, had = false;
      f.w.forEach(function (w, i) {                // a finger is wide: anything within 24 pixels of him counts, the closest one first
        var dx = Math.abs(x - w[0] * k), dy = Math.abs(y - w[1] * k), hit = dx <= Math.max(24, w[2] * k) && dy <= Math.max(24, w[3] * k), d = dx + dy;
        if (!hit) return; if (got[f.s + '.' + i]) had = true; else if (d < near) { near = d; best = i; } });
      if (best > -1) { find(f, best); return keep(f); }
      if (had) return;
      var c = document.createElementNS(NS, 'path'), u = 9 / k; x /= k; y /= k; c.setAttribute('class', 'miss');   // not there: a small chalk cross that goes away
      c.setAttribute('d', 'M' + (x - u) + ' ' + (y - u) + 'L' + (x + u) + ' ' + (y + u) + 'M' + (x + u) + ' ' + (y - u) + 'L' + (x - u) + ' ' + (y + u)); f.v.appendChild(c); setTimeout(function () { c.remove(); }, 700);
    };
    $('#again').onclick = function () { got = {}; got[spots.findIndex(function (f) { return f.hasAttribute('data-free'); }) + '.0'] = 1; try { sessionStorage.removeItem('ctw-wolf'); } catch (e) {} start(); $('#hunt').scrollIntoView({ block: 'start', behavior: 'instant' }); };
  }

  /* ---------- contact.html ---------- */
  if ($('#hrs')) {
    var now = DAY.indexOf(new Date().toLocaleDateString('en-US', { weekday: 'long', timeZone: 'America/New_York' }));
    if (CTW.offday) now = -1;                      // Christmas and New Year’s: no day is marked
    $('#hrs').innerHTML = D.hours.map(function (h) { return '<tr' + (h[2] === now ? ' class="now"' : '') + '><th scope="row">' + h[0] + '</th><td>' + h[1] + '</td></tr>'; }).join('');
    var o = $('.outside'), s = $('.sw');
    var flip = function () { var d = o.classList.toggle('dark'); s.setAttribute('aria-pressed', d); s.querySelector('span').textContent = d ? 'Night' : 'Day'; };
    s.onclick = flip; $('.outside .pics').onclick = flip;
  }

  /* ---------- 404.html ---------- */
  if ($('.leaves2')) $('.leaves2').onclick = function () { var l = this; l.classList.remove('rattle'); void l.offsetWidth; l.classList.add('rattle'); $('#lk').textContent = 'Locked. The Wolf Den is open.'; };
})();

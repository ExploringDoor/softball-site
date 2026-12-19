/* All Net Shooting Lab: sample.html, one made up day seen from both sides. Plain JavaScript.
   Everything it draws comes from js/data-sample.js (made up) except the lab's own lines: plan names from
   js/data.js, the five bays, the hours and the rules from js/data-tools.js.
   No timers, no network, nothing kept on the phone. It only reads the sample booking held in this tab, through
   KIT.booking.get(), and never writes it.
   Totals are summed here from the spot numbers, never typed. */
(function () {
  'use strict';
  var K = window.KIT, S = window.LABSAMPLE, LAB = window.LAB, X = window.LABX;
  if (!K || !S || !LAB || !X) return;
  var $ = K.$, D = document;

  function two(n) { return (n < 10 ? '0' : '') + n; }
  function sum(a) { var t = 0; for (var i = 0; i < a.length; i++) t += a[i]; return t; }
  function text(el, s) { if (el) el.textContent = s; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  /* one of four fixed fills by rate, worked in whole numbers so .400 and .500 land on the right side */
  function rateClass(made, taken) {
    if (!taken) return 'r0';
    if (made * 1000 >= taken * 600) return 'r3';
    if (made * 1000 >= taken * 500) return 'r2';
    if (made * 1000 >= taken * 400) return 'r1';
    return 'r0';
  }

  /* ---------- the side picker: one face at a time ---------- */
  var faces = { member: $('#sm-member'), bays: $('#sm-bays'), door: $('#sm-door') };
  function showFace(v) {
    Object.keys(faces).forEach(function (k) { if (faces[k]) faces[k].hidden = k !== v; });
  }
  K.oneOf($('#sm-pick'), showFace);
  text($('#sm-line'), K.sample('sample') || $('#sm-line').textContent);

  /* ---------- FACE 1, Member ---------- */
  var M = S.member, plan = LAB.plans[M.plan];
  text($('#sm-member-h'), M.name + ', ' + M.age + '.');
  text($('#sm-meta'), (plan ? plan.name + '. ' : '') + 'Last session, ' + M.mins + ' minutes.');

  /* spot numbers in KIT.SPOTS court order: threes, then twos, then the free throw line */
  var spotData = {}, ti = 0, wi = 0;
  K.SPOTS.forEach(function (s) {
    if (s.range === 'three') spotData[s.id] = { m: M.threes[ti++], t: M.threesOf };
    else if (s.range === 'two') spotData[s.id] = { m: M.twos[wi++], t: M.twosOf };
    else spotData[s.id] = { m: M.ft, t: M.ftOf };
  });
  var split = [
    { name: 'Threes', m: sum(M.threes), t: M.threes.length * M.threesOf },
    { name: 'Twos', m: sum(M.twos), t: M.twos.length * M.twosOf },
    { name: 'Free throws', m: M.ft, t: M.ftOf }
  ];
  var makes = sum(split.map(function (r) { return r.m; }));
  var takes = sum(split.map(function (r) { return r.t; }));
  text($('#sm-takes'), K.fmt(takes));
  text($('#sm-makes'), K.fmt(makes));
  text($('#sm-rate'), K.pct3(makes, takes));
  text($('#sm-run'), String(M.run));

  var court = $('#sm-court'), spotLine = $('#sm-spot');
  var labels = {};
  Object.keys(spotData).forEach(function (id) { labels[id] = spotData[id].m + '/' + spotData[id].t; });
  court.innerHTML = K.courtSvg(null, labels, { label: 'Half court with the sample member\'s makes at 11 spots' });
  K.$all('.spot', court).forEach(function (g) {
    var id = g.getAttribute('data-spot'), s = K.spot(id), d = spotData[id];
    g.classList.add(rateClass(d.m, d.t));
    g.setAttribute('aria-label', s.name + ', ' + d.m + ' of ' + d.t);
    K.onPress(g, function () {
      K.$all('.spot.on', court).forEach(function (o) { o.classList.remove('on'); });
      g.classList.add('on');
      text(spotLine, s.name + '. ' + d.m + ' of ' + d.t + '. ' + K.pct3(d.m, d.t) + '.');
    });
  });

  var dl = $('#sm-split');
  split.forEach(function (r) {
    var row = D.createElement('div'), dt = D.createElement('dt'), dd = D.createElement('dd'), b = D.createElement('b');
    dt.textContent = r.name;
    dd.textContent = r.m + ' of ' + r.t + ' ';
    b.textContent = K.pct3(r.m, r.t);
    dd.appendChild(b);
    row.appendChild(dt);
    row.appendChild(dd);
    dl.appendChild(row);
  });

  /* ---------- FACE 2, The lab: bays (a school day, 45 minute sessions) ---------- */
  var LEN = 45, DAY = 'school';
  var starts = K.starts(DAY, LEN), tab = S.taken.school45, bays = X.bays || 5;
  var board = $('#sm-board'), cellLine = $('#sm-cell'), other = $('#sm-other');
  var picked = '', you = null;

  /* the sample booking held in this tab, when it is a 45 minute school day session on an open bay */
  function readYou() {
    var b = K.booking.get(), p, row;
    you = null;
    if (!b) return 'none';
    p = LAB.plans[b.m];
    row = starts.indexOf(b.t);
    if (b.d !== DAY || !p || p.mins !== LEN || row < 0) return 'other';
    if (K.taken(DAY, LEN, b.t, b.b)) return 'none';
    you = { row: row, bay: b.b };
    return 'here';
  }
  function youLine() { return 'You, just now. Bay ' + two(you.bay) + ', ' + K.span(starts[you.row], LEN) + '.'; }
  function bookedCount() {
    var n = 0;
    tab.forEach(function (r) { for (var i = 0; i < r.length; i++) if (r.charAt(i) === '1') n++; });
    return n;
  }
  function drawStatus() {
    var n = bookedCount() + (you ? 1 : 0), total = bays * starts.length;
    text($('#sm-count'), 'Sample school day. ' + n + ' of ' + total + ' sessions booked.');
    text($('#sm-count-w'), '(' + bays + ' bays x ' + starts.length + ' sessions of ' + LEN + ' minutes' + (you ? ', yours included' : '') + ')');
  }
  function cellSay(row, bay) {
    var t = starts[row], p;
    if (you && you.row === row && you.bay === bay) return youLine();
    p = K.person(row, bay);
    if (!p) return 'Bay ' + two(bay) + ', ' + K.clock(t) + '. Open.';
    return 'Bay ' + two(bay) + ', ' + K.span(t, LEN) + '. ' + p.n + ', ' + p.age + '. ' +
      (LAB.plans[p.plan] ? LAB.plans[p.plan].name + '.' : '') + (p.age <= X.adultAge ? ' Comes with an adult.' : '');
  }
  function drawBoard() {
    var part = parts ? parts.get() : 'pm', head = D.createElement('div'), i, b;
    board.innerHTML = '';
    board.setAttribute('aria-label', 'Sample board, five bays, ' + (K.PARTS[part] || '').toLowerCase());
    head.className = 'sm-row sm-head';
    head.setAttribute('aria-hidden', 'true');
    head.innerHTML = '<span class="sm-t">Start</span>';
    for (b = 1; b <= bays; b++) head.innerHTML += '<span class="sm-bay"><i></i>' + two(b) + '</span>';
    board.appendChild(head);
    for (i = 0; i < starts.length; i++) {
      if (K.partOf(starts[i]) !== part) continue;
      board.appendChild(drawRow(i));
    }
  }
  function drawRow(row) {
    var line = D.createElement('div'), t = D.createElement('span'), b;
    line.className = 'sm-row';
    t.className = 'sm-t';
    t.textContent = K.clock(starts[row]);
    line.appendChild(t);
    for (b = 1; b <= bays; b++) line.appendChild(drawCell(row, b));
    return line;
  }
  function drawCell(row, bay) {
    var c = D.createElement('button'), p = K.person(row, bay), key = row + '-' + bay, when = K.clock(starts[row]);
    c.type = 'button';
    c.className = 'sm-cell';
    if (you && you.row === row && you.bay === bay) {
      c.className += ' you';
      c.textContent = 'YOU';
      c.setAttribute('aria-label', 'Bay ' + two(bay) + ', ' + when + ', your sample booking');
    } else if (p) {
      c.className += ' booked';
      c.textContent = p.n.split(' ')[0];
      c.setAttribute('aria-label', 'Bay ' + two(bay) + ', ' + when + ', ' + p.n);
    } else {
      c.setAttribute('aria-label', 'Bay ' + two(bay) + ', ' + when + ', open');
    }
    if (picked === key) c.classList.add('on');
    c.setAttribute('aria-pressed', picked === key ? 'true' : 'false');
    c.addEventListener('click', function () {
      picked = key;
      K.$all('.sm-cell.on', board).forEach(function (o) { o.classList.remove('on'); o.setAttribute('aria-pressed', 'false'); });
      c.classList.add('on');
      c.setAttribute('aria-pressed', 'true');
      text(cellLine, cellSay(row, bay));
    });
    return c;
  }
  var parts = K.oneOf($('#sm-parts'), drawBoard);
  function setUpBoard() {
    var state = readYou();
    other.hidden = state !== 'other';
    drawStatus();
    picked = '';
    if (you) {
      parts.set(K.partOf(starts[you.row]), true);
      picked = you.row + '-' + you.bay;
      text(cellLine, youLine());
    } else {
      text(cellLine, 'Tap a bay to read it.');
    }
    drawBoard();
  }
  setUpBoard();

  /* ---------- FACE 3, The lab: door log ---------- */
  var log = $('#sm-log'), times = [];
  S.door.forEach(function (d) {
    var li = D.createElement('li'), tm = D.createElement('span'), say = D.createElement('span'), at, t, p;
    if (d.refused) {
      at = d.at;
      say.textContent = 'Code not accepted. No booking in this window.';
      li.className = 'no';
    } else {
      t = starts[d.row];
      p = K.person(d.row, d.bay);
      if (t == null || !p) return;
      at = t - d.before;
      say.textContent = 'Door opened. ' + p.n + ', Bay ' + two(d.bay) + ', ' + K.clock(t) + ' session.';
    }
    tm.className = 'sm-at';
    tm.textContent = K.clock(at);
    times.push(at);
    li.appendChild(tm);
    li.appendChild(say);
    log.appendChild(li);
  });
  if (times.length) {
    text($('#sm-door-s'), 'Sample school day. ' + plural(times.length, 'scan', 'scans') + ' at the door, ' +
      K.clock(Math.min.apply(null, times)) + ' to ' + K.clock(Math.max.apply(null, times)) + '.');
  }
  text($('#sm-rules span'), K.rule('cameras') + ' ' + K.rule('members'));

  /* Back brings the page back from memory: the held booking may have changed on book.html */
  K.onReturn(setUpBoard);
})();

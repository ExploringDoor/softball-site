/* American Freedom sample, round 8: club calendar.
   REAL: the two December events come from the club's own posts (window.AF_EXT.NEXT, set in more.js).
   SAMPLE: the camp dates (same as the camps page) and the 2027 AF tournaments (window.AF_EXT.HOSTED, set in x-host.js).
   Every event can go to a phone calendar as an .ics file built in the browser (X.ics, also from x-host.js). */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOWS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var CAT = { club: 'Club event', camp: 'Camp or clinic', tourney: 'AF tournament' };
  var CATP = { club: 'Club events', camp: 'Camps and clinics', tourney: 'AF tournaments' };
  var ORDER = ['club', 'camp', 'tourney'];
  var MONTHS = []; /* December 2026 through July 2027 */
  for (var i = 0; i < 8; i++) { var md = new Date(2026, 11 + i, 1); MONTHS.push([md.getFullYear(), md.getMonth()]); }

  /* SAMPLE: the three camp dates the camps page already shows */
  var CAMPS = [
    { id: 'winter-clinic-2027', name: 'Winter College Exposure Clinic', date: '2027-01-16', prog: 2, blocks: [['Who', 'Grad classes 2027 to 2030'], ['Times', 'Posted with sign up']] },
    { id: 'spring-camp-2027', name: 'Spring Break Skills Camp', date: '2027-03-13', prog: 1, blocks: [['Ages', '8 to 14'], ['Skills', 'Hitting, pitching, catching, fielding'], ['Times', 'Posted with sign up']] },
    { id: 'summer-clinic-2027', name: 'Summer College Exposure Clinic', date: '2027-06-10', prog: 2, blocks: [['Who', 'Grad classes 2027 to 2031'], ['Times', 'Posted with sign up']] }
  ];

  function pad(n) { return ('0' + n).slice(-2); }
  function iso(y, m0, d) { return y + '-' + pad(m0 + 1) + '-' + pad(d); }
  function dobj(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  var NOW = new Date(), TODAY = iso(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
  function away(s) { var a = dobj(TODAY), b = dobj(s); return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }
  function rel(e) {
    var a = away(e.start), b = away(e.end);
    if (b < 0) return 'Done';
    if (a <= 0) return a === 0 && b === 0 ? 'Today' : 'Happening now';
    if (a === 1) return 'Tomorrow';
    if (a < 45) return 'In ' + a + ' days';
    return 'In about ' + Math.round(a / 30.4) + ' months';
  }
  function longDate(e) {
    var a = dobj(e.start), b = dobj(e.end);
    if (e.start === e.end) return DOWL[a.getDay()] + ', ' + MONL[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear();
    return DOWL[a.getDay()] + ' to ' + DOWL[b.getDay()] + ', ' + MONL[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONL[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear();
  }
  function shortDate(e) {
    var a = dobj(e.start), b = dobj(e.end);
    return DOWS[a.getDay()] + ' ' + MONS[a.getMonth()] + ' ' + a.getDate() + (e.start === e.end ? '' : ' to ' + DOWS[b.getDay()] + ' ' + (a.getMonth() === b.getMonth() ? '' : MONS[b.getMonth()] + ' ') + b.getDate());
  }
  function tile(e) {
    var a = dobj(e.start), b = dobj(e.end);
    return '<span class="ev__date calendar__tile"><i>' + MONS[a.getMonth()] + '</i><b>' + a.getDate() + '</b>' + (e.start !== e.end ? '<small>to ' + (a.getMonth() === b.getMonth() ? '' : MONS[b.getMonth()] + ' ') + b.getDate() + '</small>' : '') + '</span>';
  }
  function maps(e) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.place + ' ' + e.addr); }

  function allEvents(H) {
    var out = [], F = (H.A && H.A.facility) || {}, PR = (H.A && H.A.programs) || [];
    (X.NEXT || []).forEach(function (e) {
      out.push({ id: 'club-' + e.id, cat: 'club', name: e.name, start: e.date, end: e.date, place: e.place, addr: e.addr, blocks: e.blocks, text: e.text, real: true,
        href: 'tryouts.html#ev-' + e.id, go: /tryout/i.test(e.name) ? 'Tryout details and sign up' : 'Details and sign up' });
    });
    CAMPS.forEach(function (c) {
      var p = PR[c.prog], txt = p && p.text ? p.text.split('. ')[0].replace(/\.$/, '') + '.' : '';
      out.push({ id: c.id, cat: 'camp', name: c.name, start: c.date, end: c.date, place: F.name || 'INPOWERiQ Performance Center', addr: F.address || 'McKinney, TX', blocks: c.blocks, text: txt, real: false, href: 'camps.html#signup', go: 'Save a spot' });
    });
    (X.HOSTED || []).forEach(function (h) {
      out.push({ id: h.id, cat: 'tourney', name: h.name, start: h.start, end: h.end, place: h.place, addr: h.addr, blocks: h.blocks, text: h.text, real: false, href: 'host.html?enter=' + h.id + '#enter', go: 'Enter a team' });
    });
    return out.sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : (b.end > a.end ? 1 : -1); });
  }
  function toIcs(e) {
    return { uid: 'af-' + e.id + '-' + e.start.replace(/-/g, ''), start: e.start, end: e.end, title: e.name + ' (American Freedom)', location: e.place + ', ' + e.addr,
      desc: e.blocks.map(function (b) { return b[0] + ': ' + b[1]; }).join('\n') + (e.text ? '\n\n' + e.text : '') + '\n\n' + (e.real ? 'From the club\'s own post.' : 'Sample date from the American Freedom sample site.') };
  }

  /* ---------- page shell (the grid, list and details fill in from init) ---------- */
  X.pages.calendar = function (H) {
    var all = allEvents(H), real = all.filter(function (e) { return e.real; }).length;
    return H.pageHead('Club <span class="wm">calendar</span>', 'Club events, camps and AF tournaments in one place. Tap an event for times, directions and a one tap add to your phone.', null,
        '<div class="ph__act"><button type="button" class="btn btn--ink" data-csub>Subscribe to the calendar</button><a class="more" href="schedule.html">Team schedules ' + H.I.arrow + '</a></div><p class="calendar__ok" data-csubok role="status"></p>') +
      '<section class="sec sec--tight"><div class="wrap"><div class="calendar" id="cal">' +
      '<div class="calendar__legend" role="group" aria-label="Show on the calendar">' + ORDER.map(function (c) { return '<button type="button" class="calendar__lg" data-ccat="' + c + '" aria-pressed="true"><i class="calendar__sw calendar-' + c + '" aria-hidden="true"></i>' + CATP[c] + '</button>'; }).join('') +
      '<span class="calendar__lgtoday"><i aria-hidden="true"></i>Today</span></div>' +
      '<div class="calendar__months" id="calMonths" role="group" aria-label="Jump to a month"></div>' +
      '<div class="calendar__main"><div class="calendar__box"><div class="calendar__head"><button type="button" class="calendar__nav" id="calPrev" aria-label="Previous month">' + H.I.back + '</button>' +
      '<h2 class="calendar__title" id="calTitle" aria-live="polite"></h2><button type="button" class="calendar__nav" id="calNext" aria-label="Next month">' + H.I.arrow + '</button></div>' +
      '<div class="calendar__dow" aria-hidden="true">' + DOWS.map(function (d) { return '<span>' + d + '</span>'; }).join('') + '</div><div class="calendar__grid" id="calGrid"></div></div>' +
      '<div class="calendar__side"><div class="calendar__list" id="calList"></div><div class="calendar__det" id="calDet" aria-live="polite"></div></div></div></div>' +
      '<div class="blk blk--ink calendar__sub"><div><h2>Every event on your phone</h2><p>One file adds all ' + all.length + ' events to Apple, Google or Outlook calendar. In the full build this is a live link, so new events and changes show up on their own.</p></div>' +
      '<div class="calendar__subact"><button type="button" class="btn btn--red" data-csub>Subscribe</button><p class="calendar__ok" data-csubok role="status"></p></div></div>' +
      '<p class="note">' + (real ? 'The ' + (real === 2 ? 'two' : real) + ' December events are from the club\'s own posts. ' : '') + 'Camp and AF tournament dates are samples. Team tournaments live on each <a href="schedule.html">team schedule</a>. In the full build, the club adds an event once and it shows up here, on the home page and on every subscribed phone.</p>' +
      '</div></section>';
  };

  X.init.calendar = function (H) {
    var esc = H.esc, ALL = allEvents(H), on = { club: true, camp: true, tourney: true };
    var grid = document.getElementById('calGrid'), list = document.getElementById('calList'), det = document.getElementById('calDet');
    if (!grid) return;
    var byId = function (id) { return ALL.filter(function (e) { return e.id === id; })[0]; };
    var shown = function () { return ALL.filter(function (e) { return on[e.cat]; }); };
    var monthOf = function (s) { var p = s.split('-'); for (var k = 0; k < MONTHS.length; k++) if (MONTHS[k][0] === +p[0] && MONTHS[k][1] === +p[1] - 1) return k; return -1; };
    var inMonth = function (evs, k) { var y = MONTHS[k][0], m = MONTHS[k][1], a = iso(y, m, 1), b = iso(y, m, new Date(y, m + 1, 0).getDate()); return evs.filter(function (e) { return e.start <= b && e.end >= a; }); };
    var onDay = function (evs, d) { return evs.filter(function (e) { return e.start <= d && e.end >= d; }); };

    /* starting month: ?m=2027-06, or ?e=event id, or this month, or the nearest end of the range */
    var mi = -1, sel = '', qm = H.qs.get('m'), qe = H.qs.get('e');
    if (qe && byId(qe)) { sel = qe; mi = monthOf(byId(qe).start); }
    if (mi < 0 && qm) mi = monthOf(qm + '-01');
    if (mi < 0) mi = monthOf(TODAY);
    if (mi < 0) mi = TODAY < iso(MONTHS[0][0], MONTHS[0][1], 1) ? 0 : MONTHS.length - 1;

    var pick = function () {
      var m = inMonth(shown(), mi);
      if (sel && m.some(function (e) { return e.id === sel; })) return;
      var up = m.filter(function (e) { return e.end >= TODAY; });
      sel = (up[0] || m[0] || {}).id || '';
    };

    var drawMonths = function () {
      var S = shown();
      var strip = document.getElementById('calMonths');
      strip.innerHTML = MONTHS.map(function (mm, k) {
        var n = inMonth(S, k).length;
        return '<button type="button" class="calendar__mo" data-cm="' + k + '" aria-pressed="' + (k === mi) + '"><b>' + MONS[mm[1]] + '</b><span>' + (k === 0 || mm[1] === 0 ? mm[0] : '&nbsp;') + '</span><em' + (n ? '' : ' class="is-zero"') + '>' + (n || 'None') + '</em></button>';
      }).join('');
      var cur = strip.querySelector('[aria-pressed="true"]'); /* keep the chosen month in view on a phone, without moving the page */
      if (cur && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = Math.max(0, cur.offsetLeft - strip.offsetLeft - (strip.clientWidth - cur.offsetWidth) / 2);
    };
    var drawGrid = function () {
      var y = MONTHS[mi][0], m = MONTHS[mi][1], S = shown(), lead = new Date(y, m, 1).getDay(), nd = new Date(y, m + 1, 0).getDate(), cells = [];
      document.getElementById('calTitle').textContent = MONL[m] + ' ' + y;
      document.getElementById('calPrev').disabled = mi === 0;
      document.getElementById('calNext').disabled = mi === MONTHS.length - 1;
      for (var k = 0; k < lead; k++) cells.push('<div class="calendar__cell is-out" aria-hidden="true"></div>');
      for (var d = 1; d <= nd; d++) {
        var di = iso(y, m, d), dow = (lead + d - 1) % 7, evs = onDay(S, di), cls = 'calendar__cell';
        if (di === TODAY) cls += ' is-today';
        if (di < TODAY) cls += ' is-past';
        if (evs.length) cls += ' has-ev';
        if (sel && evs.some(function (e) { return e.id === sel; })) cls += ' is-sel';
        var num = '<span class="calendar__num">' + d + '</span>';
        if (!evs.length) { cells.push('<div class="' + cls + '"><span class="calendar__day"' + (di === TODAY ? ' aria-label="' + d + ', today"' : '') + '>' + num + '</span></div>'); continue; }
        var label = DOWL[dow] + ', ' + MONL[m] + ' ' + d + (di === TODAY ? ', today' : '') + ': ' + evs.map(function (e) { return e.name; }).join(', ');
        cells.push('<div class="' + cls + '"><button type="button" class="calendar__day" data-cday="' + di + '" aria-label="' + esc(label) + '">' + num +
          '<span class="calendar__dots" aria-hidden="true">' + evs.map(function (e) { return '<i class="calendar-' + e.cat + '"></i>'; }).join('') + '</span></button>' +
          '<div class="calendar__chips">' + evs.map(function (e) {
            var st = e.start === di, en = e.end === di;
            return '<button type="button" class="calendar__chip calendar-' + e.cat + (st ? '' : ' is-cont') + (en ? '' : ' is-more') + '" data-cev="' + e.id + '" aria-pressed="' + (e.id === sel) + '" aria-label="' + esc(e.name) + '">' +
              '<span' + (st || dow === 0 ? '' : ' class="calendar__cc"') + '>' + esc(e.name) + '</span></button>';
          }).join('') + '</div></div>');
      }
      while (cells.length % 7) cells.push('<div class="calendar__cell is-out" aria-hidden="true"></div>');
      grid.innerHTML = cells.join('');
    };
    var drawList = function () {
      var y = MONTHS[mi][0], m = MONTHS[mi][1], S = shown(), evs = inMonth(S, mi), any = inMonth(ALL, mi).length;
      var head = '<h3 class="calendar__lh">' + MONL[m] + ' ' + y + '<span>' + (evs.length ? evs.length + (evs.length === 1 ? ' event' : ' events') : 'No events') + '</span></h3>';
      if (!evs.length) {
        var last = iso(y, m, new Date(y, m + 1, 0).getDate()), nx = S.filter(function (e) { return e.start > last; })[0];
        list.innerHTML = head + '<div class="calendar__empty"><p>' + (any ? 'Nothing here with these colors turned off.' : 'Nothing on the club calendar in ' + MONL[m] + '. Team tournaments are on each <a href="schedule.html">team schedule</a>.') + '</p>' +
          (nx ? '<button type="button" class="btn btn--sm btn--ink" data-cjump="' + nx.id + '">Next up: ' + esc(nx.name) + ', ' + MONS[dobj(nx.start).getMonth()] + '&nbsp;' + dobj(nx.start).getDate() + '</button>' : '') + '</div>';
        return;
      }
      list.innerHTML = head + '<div class="calendar__rows">' + evs.map(function (e) {
        return '<button type="button" class="calendar__row" data-cev="' + e.id + '" aria-pressed="' + (e.id === sel) + '">' + tile(e) +
          '<span class="calendar__rt"><b>' + esc(e.name) + '</b><span>' + esc(shortDate(e)) + ' / ' + esc(e.place) + '</span>' +
          '<span class="calendar__tags"><span class="calendar__cat calendar-' + e.cat + '">' + CAT[e.cat] + '</span>' + (e.real ? '<span class="calendar__real">From the club\'s post</span>' : H.sample('Sample')) + '</span></span></button>';
      }).join('') + '</div>';
    };
    var drawDet = function () {
      var e = sel && byId(sel);
      if (!e || !on[e.cat] || !inMonth([e], mi).length) { det.innerHTML = ''; det.hidden = true; return; }
      det.hidden = false;
      det.innerHTML = '<div class="calendar__dtop calendar-' + e.cat + '"><span>' + CAT[e.cat] + '</span>' + (e.real ? '<span class="calendar__real">From the club\'s post</span>' : H.sample('Sample date')) + '</div>' +
        '<div class="calendar__db"><p class="calendar__dwhen">' + esc(longDate(e)) + ' <span>' + rel(e) + '</span></p><h3>' + esc(e.name) + '</h3>' + (e.text ? '<p class="calendar__dtxt">' + esc(e.text) + '</p>' : '') +
        '<div class="nx__times">' + e.blocks.map(function (b) { return '<div><b>' + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div>'; }).join('') + '</div>' +
        '<div class="calendar__dplace"><b>' + esc(e.place) + '</b><span>' + esc(e.addr) + '</span></div>' +
        '<div class="calendar__dact">' + (X.ics ? '<button type="button" class="btn btn--sm btn--red" data-cics="' + e.id + '">Add to calendar</button>' : '') +
        '<a class="btn btn--sm" target="_blank" rel="noopener" href="' + maps(e) + '">Directions</a></div>' +
        '<a class="more" href="' + e.href + '">' + esc(e.go) + ' ' + H.I.arrow + '</a></div>';
    };
    var remember = function () {
      try { var u = new URL(location.href); u.searchParams.set('m', iso(MONTHS[mi][0], MONTHS[mi][1], 1).slice(0, 7)); if (sel) u.searchParams.set('e', sel); else u.searchParams.delete('e'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (err) { }
    };
    var draw = function () { drawMonths(); drawGrid(); drawList(); drawDet(); remember(); };
    var reveal = function () {
      if (det.hidden) return;
      var r = det.getBoundingClientRect();
      if (r.top > window.innerHeight - 140 || r.bottom < 90) det.scrollIntoView({ block: 'start' });
    };
    var go = function (k) { if (k < 0 || k >= MONTHS.length) return; mi = k; pick(); draw(); };

    document.getElementById('calPrev').addEventListener('click', function () { go(mi - 1); });
    document.getElementById('calNext').addEventListener('click', function () { go(mi + 1); });
    var subOk = function (msg) { document.querySelectorAll('[data-csubok]').forEach(function (p) { p.textContent = msg; p.classList.add('on'); }); };
    document.addEventListener('click', function (ev) {
      var t = ev.target, b;
      if ((b = t.closest('[data-cm]'))) { go(+b.dataset.cm); return; }
      if ((b = t.closest('[data-ccat]'))) {
        var c = b.dataset.ccat, n = ORDER.filter(function (k) { return on[k]; }).length;
        if (on[c] && n === 1) { ORDER.forEach(function (k) { on[k] = true; }); } else on[c] = !on[c]; /* never hide everything: turning off the last one shows all again */
        document.querySelectorAll('[data-ccat]').forEach(function (x) { x.setAttribute('aria-pressed', String(on[x.dataset.ccat])); });
        pick(); draw(); return;
      }
      if ((b = t.closest('[data-cday]'))) { var d = onDay(shown(), b.dataset.cday); if (d.length) { sel = d[0].id; draw(); reveal(); } return; }
      if ((b = t.closest('[data-cev]'))) { sel = b.dataset.cev; draw(); reveal(); return; }
      if ((b = t.closest('[data-cjump]'))) { var e = byId(b.dataset.cjump); if (e) { sel = e.id; mi = monthOf(e.start); draw(); } return; }
      if ((b = t.closest('[data-cics]'))) { var x = byId(b.dataset.cics); if (x && X.ics) { X.ics.save([toIcs(x)], 'american-freedom-' + x.id + '.ics'); b.textContent = 'Added. Check your downloads'; } return; }
      if ((b = t.closest('[data-csub]'))) {
        if (!X.ics) return;
        X.ics.save(ALL.map(toIcs), 'american-freedom-calendar.ics', 'American Freedom Softball');
        subOk('Downloaded american-freedom-calendar.ics with all ' + ALL.length + ' events. Open it and your calendar app adds them.');
      }
    });
    pick(); draw();
  };
})();

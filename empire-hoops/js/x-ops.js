/* Empire Basketball sample: the shared "operations" engine behind the Front Office, the gyms page,
   team practice times and the sign up page. Gyms, practice times, gym closures, program spots and
   sign ups all live in this browser (localStorage) in the sample:
   eh_locs (gym list), eh_practice (weekly practice times), eh_closures (closed or moved days),
   eh_progset (spots, open or closed, waitlist per program), eh_regs (sign ups, written by register.html).
   Real facts: Empire Gym and its address, Portledge (2026 summer camp), Hofstra (Island Invitational),
   Basketball City (tournament games), Little Dribblers Saturdays 9 to 10 AM, training weekdays 4 to 6 PM.
   SAMPLE: the two county practice gyms, court names, team practice times and every spot count. */
(function () {
  var D = window.EYA;
  var WK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var WS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function H() { return window.EYA_H; }
  function get(k, fb) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch (e) { return fb; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { var h = H(); return h ? h.today() : new Date(new Date().toDateString()); }
  function day(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function mins(t) { var p = String(t || '0:0').split(':'); return (+p[0]) * 60 + (+p[1] || 0); }
  function clock(t, ap) { var m = mins(t), h = Math.floor(m / 60), mm = m % 60, s = (h % 12 || 12) + ':' + pad(mm); return ap === false ? s : s + (h < 12 ? ' AM' : ' PM'); }
  function span(a, b) { var sa = mins(a) < 720, sb = mins(b) < 720; return clock(a, sa !== sb) + ' to ' + clock(b); }
  function niceDay(s) { var d = day(s); return WS[d.getDay()] + ', ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate(); }
  function mapUrl(l) { return l.map || (l.addr ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.name + ', ' + l.addr) : l.mapq ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.mapq) : ''); }

  /* ---------- gyms ---------- */
  var SEED_LOCS = [
    { id: 'empire', name: 'Empire Gym', town: 'Huntington', addr: '423 Park Ave., Huntington, NY 11743', map: D.gym.map, kind: 'home', courts: ['Main court', 'Side court'], photo: 162,
      what: 'Home of Empire. Training, Little Dribblers, boot camps, tryouts and team practices.', notes: '' },
    { id: 'nassau', name: 'Nassau practice gym', town: 'Nassau County', addr: '', kind: 'practice', courts: ['Court 1'], sample: true,
      what: 'Team practices for Nassau families.', notes: '' },
    { id: 'suffolk', name: 'Suffolk practice gym', town: 'Suffolk County', addr: '', kind: 'practice', courts: ['Court 1'], sample: true,
      what: 'Team practices for Suffolk families.', notes: '' },
    { id: 'portledge', name: 'Portledge School', town: 'Locust Valley', addr: '', mapq: 'Portledge School, Locust Valley, NY', kind: 'camp', courts: ['Chen Center Gymnasium'],
      what: 'Empire Summer Camp, August 2026, in the Chen Center Gymnasium.', notes: '' },
    { id: 'hofstra', name: 'Hofstra University', town: 'Hempstead', addr: '', mapq: 'Hofstra University, Hempstead, NY', kind: 'games', courts: [],
      what: 'Hofstra Island Invitational, with Empire as title sponsor, November 2026.', notes: '' },
    { id: 'bbcity', name: 'Basketball City', town: 'New York', addr: '', mapq: 'Basketball City, New York, NY', kind: 'games', courts: [],
      what: 'Tournament games for the older teams.', notes: '' }
  ];
  function locs() { var l = get('eh_locs', null); return Array.isArray(l) && l.length ? l : SEED_LOCS.map(function (x) { return JSON.parse(JSON.stringify(x)); }); }
  function saveLocs(l) { return put('eh_locs', l); }
  function loc(id) { return locs().filter(function (l) { return l.id === id; })[0] || null; }
  var KINDS = { home: 'Home gym', practice: 'Practice gym', camp: 'Camps', games: 'Games and events' };

  /* ---------- teams and weekly practice times ---------- */
  var CURRENT = ['4th Grade Boyd', '5th Grade Serrano', '11U Sosa', '7th Grade Greene', '8th Grade Altenord', '16U Klein', '16U Serrano'];
  var PROGRAM_ROWS = ['Little Dribblers', 'Private training'];
  var SEED_PRACTICE = [
    { id: 'p1', team: 'Little Dribblers', loc: 'empire', court: 'Main court', days: [6], start: '09:00', end: '10:00', real: true },
    { id: 'p2', team: 'Private training', loc: 'empire', court: 'Side court', days: [1, 2, 3, 4, 5], start: '16:00', end: '18:00', real: true },
    { id: 'p3', team: '4th Grade Boyd', loc: 'empire', court: 'Main court', days: [1, 3], start: '18:00', end: '19:15' },
    { id: 'p4', team: '5th Grade Serrano', loc: 'empire', court: 'Main court', days: [2, 4], start: '18:00', end: '19:15' },
    { id: 'p5', team: '11U Sosa', loc: 'empire', court: 'Main court', days: [1, 3], start: '19:15', end: '20:30' },
    { id: 'p6', team: '7th Grade Greene', loc: 'nassau', court: 'Court 1', days: [2, 4], start: '19:00', end: '20:30' },
    { id: 'p7', team: '8th Grade Altenord', loc: 'suffolk', court: 'Court 1', days: [1, 4], start: '19:00', end: '20:30' },
    { id: 'p8', team: '16U Klein', loc: 'empire', court: 'Main court', days: [2, 4], start: '20:30', end: '22:00' },
    { id: 'p9', team: '16U Serrano', loc: 'nassau', court: 'Court 1', days: [1, 3], start: '20:30', end: '22:00' }
  ];
  function practice() { var p = get('eh_practice', null); return Array.isArray(p) ? p : SEED_PRACTICE.map(function (x) { return JSON.parse(JSON.stringify(x)); }); }
  function savePractice(p) { return put('eh_practice', p); }
  function overlap(a, b) { return a.loc === b.loc && a.court === b.court && a.days.some(function (d) { return b.days.indexOf(d) >= 0; }) && mins(a.start) < mins(b.end) && mins(b.start) < mins(a.end); }
  function conflicts(list, one) {
    list = list || practice(); var out = [];
    (one ? [one] : list).forEach(function (a, i) {
      list.forEach(function (b, j) { if (a.id === b.id || (!one && j <= i)) return; if (overlap(a, b)) out.push([a, b]); });
    });
    return out;
  }

  /* ---------- closed or moved days ---------- */
  function closures() { var c = get('eh_closures', []); return Array.isArray(c) ? c : []; }
  function saveClosures(c) { return put('eh_closures', c); }
  function closureOn(locId, ds) { return closures().filter(function (c) { return c.loc === locId && c.date === ds; })[0] || null; }
  /* every practice in the next n days, with any closure applied */
  function upcoming(n, filter) {
    var t = today(), out = [], P = practice();
    for (var k = 0; k < (n || 7); k++) {
      var d = addDays(t, k), ds = iso(d), w = d.getDay();
      P.forEach(function (p) {
        if (p.days.indexOf(w) < 0 || (filter && !filter(p))) return;
        var c = closureOn(p.loc, ds), o = { date: ds, dow: w, p: p, status: 'on', loc: p.loc, court: p.court };
        if (c) { o.reason = c.reason || ''; if (c.kind === 'moved' && c.to) { o.status = 'moved'; o.loc = c.to; o.court = c.toCourt || ''; } else o.status = 'off'; }
        out.push(o);
      });
    }
    return out.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : mins(a.p.start) - mins(b.p.start); });
  }
  function gymStatus(id, ds) {
    ds = ds || iso(today()); var c = closureOn(id, ds);
    if (!c) return { k: 'open', label: 'Open' };
    return c.kind === 'moved' ? { k: 'moved', label: 'Closed, practices moved', c: c } : { k: 'off', label: 'Closed', c: c };
  }

  /* ---------- programs people sign up for, with spots ---------- */
  function nthMonday(y, m, n) { var first = new Date(y, m, 1).getDay(); return new Date(y, m, 1 + ((8 - first) % 7) + (n - 1) * 7); }
  function holidays() {
    var t = today(), y = t.getFullYear(), out = [];
    [['mlk', 'MLK Day', function (yy) { return nthMonday(yy, 0, 3); }], ['pres', 'Presidents\' Day', function (yy) { return nthMonday(yy, 1, 3); }],
      ['col', 'Columbus Day', function (yy) { return nthMonday(yy, 9, 2); }], ['vet', 'Veterans Day', function (yy) { return new Date(yy, 10, 11); }]].forEach(function (x) {
      var d = x[2](y); if (d < t) d = x[2](y + 1);
      out.push({ id: x[0] + d.getFullYear(), name: x[1], iso: iso(d) });
    });
    return out.sort(function (a, b) { return a.iso < b.iso ? -1 : 1; });
  }
  function springYear() { var t = today(); return t.getMonth() >= 6 ? t.getFullYear() + 1 : t.getFullYear(); }
  /* defaults are SAMPLE numbers the office changes on the Programs tab */
  function baseProgs() {
    var out = [], t = today(), sp = D.springTryout;
    out.push({ id: 'tryout-spring', prog: 'tryout', key: 'spring', name: 'Spring ' + springYear() + ' tryout', when: sp && sp.label ? sp.label : 'Dates not posted yet', fee: D.winterTryout.fee, cap: 180, loc: 'empire', group: 'Tryouts' });
    D.dribblers.sessions.forEach(function (s) {
      if (t > day(s.end)) return;
      out.push({ id: 'dribblers-' + s.n, prog: 'dribblers', key: s.n, name: 'Little Dribblers, Session ' + s.n, when: niceDay(s.start).replace(/^\w+, /, '') + ' to ' + niceDay(s.end).replace(/^\w+, /, ''), fee: D.dribblers.price, cap: 24, loc: 'empire', group: 'Little Dribblers', now: t >= day(s.start) });
    });
    holidays().forEach(function (h) { out.push({ id: 'bootcamp-' + h.id, prog: 'bootcamp', key: h.id, name: h.name + ' boot camp', when: niceDay(h.iso), fee: null, cap: 40, loc: 'empire', group: 'Holiday boot camps', iso: h.iso }); });
    return out;
  }
  function progSet() { var s = get('eh_progset', {}); return s && typeof s === 'object' ? s : {}; }
  function saveProgSet(s) { return put('eh_progset', s); }
  function programs() {
    var set = progSet(), R = regs();
    return baseProgs().map(function (p) {
      var o = set[p.id] || {};
      p.cap = o.cap > 0 ? +o.cap : p.cap; p.open = o.open !== false; p.wait = o.wait !== false; p.custom = !!set[p.id];
      var mine = R.filter(function (r) { return regHas(r, p.id); });
      p.taken = mine.filter(function (r) { return (r.status || 'confirmed') === 'confirmed'; }).length;
      p.waiting = mine.filter(function (r) { return r.status === 'waitlist'; }).length;
      p.left = Math.max(0, p.cap - p.taken); p.full = p.left === 0;
      p.state = !p.open ? 'closed' : p.full ? (p.wait ? 'waitlist' : 'full') : 'open';
      return p;
    });
  }
  function program(id) { return programs().filter(function (p) { return p.id === id; })[0] || null; }

  /* ---------- sign ups ---------- */
  function regs() { var r = get('eh_regs', []); return Array.isArray(r) ? r.filter(function (x) { return x && x.code; }) : []; }
  function saveRegs(r) { return put('eh_regs', r); }
  function regIds(r) {
    if (r.program === 'tryout') return ['tryout-' + (r.season || 'spring')];
    if (r.program === 'dribblers') return (r.sess || []).map(function (n) { return 'dribblers-' + n; });
    if (r.program === 'bootcamp') {
      if (r.dayIds) return r.dayIds.map(function (x) { return 'bootcamp-' + x; });
      var H2 = holidays(); return (r.days || []).map(function (s) { var m = /(\d{4}-\d{2}-\d{2})/.exec(s); var h = m && H2.filter(function (x) { return x.iso === m[1]; })[0]; return h ? 'bootcamp-' + h.id : ''; }).filter(Boolean);
    }
    return [];
  }
  function regHas(r, pid) { return r.status !== 'cancelled' && regIds(r).indexOf(pid) >= 0; }
  function grade(r) { return r.div || r.dgrade || r.bgrade || ''; }
  function isPaid(r) { return r.paid != null ? !!r.paid : !!r.total && r.pay && r.pay !== 'later' && r.pay !== 'none'; }
  function owed(r) { return r.status === 'cancelled' || r.status === 'waitlist' || !r.total || isPaid(r) ? 0 : r.total; }
  function waitPos(r) {
    if (r.status !== 'waitlist') return 0;
    var id = regIds(r)[0], line = regs().filter(function (x) { return x.status === 'waitlist' && regIds(x)[0] === id; }).sort(function (a, b) { return a.at < b.at ? -1 : 1; });
    for (var i = 0; i < line.length; i++) if (line[i].code === r.code) return i + 1;
    return 0;
  }

  /* ---------- shared pieces for the public pages ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var PIN = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function myTeam() { try { return localStorage.getItem('eh_myteam') || ''; } catch (e) { return ''; } }
  function setMyTeam(t) { try { localStorage.setItem('eh_myteam', t); } catch (e) { } }
  /* one row per practice: day, time, gym and court, with moved or cancelled days called out */
  function weekList(occ, o) {
    o = o || {};
    if (!occ.length) return '<p class="pw__none">' + (o.none || 'No practices in the next 7 days.') + '</p>';
    var t = iso(today());
    return '<ol class="pw">' + occ.map(function (x) {
      var L = loc(x.loc) || { name: 'Gym to be set' }, from = loc(x.p.loc) || {}, u = mapUrl(L), d = day(x.date);
      var where = x.status === 'moved' ? '<b class="pw__moved">Moved to ' + esc(L.name) + (x.court ? ', ' + esc(x.court) : '') + '</b><span>Was ' + esc(from.name || '') + (x.reason ? '. ' + esc(x.reason) : '') + '</span>'
        : x.status === 'off' ? '<b class="pw__off">Cancelled</b><span>' + esc(from.name || '') + ' is closed' + (x.reason ? '. ' + esc(x.reason) : '') + '</span>'
        : '<b>' + esc(L.name) + '</b><span>' + esc(x.court || L.town || '') + '</span>';
      return '<li class="pw__r pw__r--' + x.status + '"><div class="pw__d"><i>' + (x.date === t ? 'Today' : WS[d.getDay()]) + '</i><b>' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate() + '</b></div>' +
        '<div class="pw__m">' + (o.team ? '<span class="pw__t">' + esc(x.p.team) + '</span>' : '') + '<span class="pw__time">' + span(x.p.start, x.p.end) + '</span><div class="pw__w">' + where + '</div></div>' +
        (x.status !== 'off' && u ? '<a class="pw__go" href="' + u + '" target="_blank" rel="noopener" aria-label="Directions to ' + esc(L.name) + '">' + PIN + '</a>' : '<span></span>') + '</li>';
    }).join('') + '</ol>';
  }
  /* a calendar file with each weekly practice repeating through the end of March */
  function icsFor(team) {
    var P = practice().filter(function (p) { return p.team === team; }); if (!P.length) return null;
    var BY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], t = today(), until = (t.getMonth() >= 6 ? t.getFullYear() + 1 : t.getFullYear()) + '0331T235959';
    var ev = P.map(function (p) {
      var first = null; for (var k = 0; k < 7; k++) { var d = addDays(t, k); if (p.days.indexOf(d.getDay()) >= 0) { first = d; break; } }
      var L = loc(p.loc) || { name: '' }, ds = iso(first).replace(/-/g, '');
      return ['BEGIN:VEVENT', 'UID:' + p.id + '-' + ds + '@empire-practice', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
        'DTSTART:' + ds + 'T' + p.start.replace(':', '') + '00', 'DTEND:' + ds + 'T' + p.end.replace(':', '') + '00',
        'RRULE:FREQ=WEEKLY;BYDAY=' + p.days.map(function (x) { return BY[x]; }).join(',') + ';UNTIL=' + until,
        'SUMMARY:' + team + ' practice', 'LOCATION:' + (L.name + (L.addr ? ', ' + L.addr : '') + (p.court ? ', ' + p.court : '')).replace(/,/g, '\\,'), 'END:VEVENT'].join('\r\n');
    });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Empire Basketball//Sample//EN'].concat(ev).concat(['END:VCALENDAR']).join('\r\n');
  }
  function saveIcs(team) {
    var s = icsFor(team); if (!s) return;
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'empire-' + team.toLowerCase().replace(/\W+/g, '-') + '-practices.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800);
  }
  function teamsWithPractice() { var s = {}; practice().forEach(function (p) { s[p.team] = 1; }); return CURRENT.concat(PROGRAM_ROWS).filter(function (t) { return s[t]; }).concat(Object.keys(s).filter(function (t) { return CURRENT.indexOf(t) < 0 && PROGRAM_ROWS.indexOf(t) < 0; })); }

  window.EYA_OPS = {
    esc: esc, PIN: PIN, myTeam: myTeam, setMyTeam: setMyTeam, weekList: weekList, icsFor: icsFor, saveIcs: saveIcs, teamsWithPractice: teamsWithPractice,
    WK: WK, WS: WS, KINDS: KINDS, CURRENT: CURRENT, PROGRAM_ROWS: PROGRAM_ROWS,
    iso: iso, day: day, today: today, addDays: addDays, mins: mins, clock: clock, span: span, niceDay: niceDay, mapUrl: mapUrl,
    locs: locs, saveLocs: saveLocs, loc: loc, seedLocs: function () { return SEED_LOCS; },
    practice: practice, savePractice: savePractice, seedPractice: function () { return SEED_PRACTICE; }, conflicts: conflicts, overlap: overlap,
    closures: closures, saveClosures: saveClosures, closureOn: closureOn, upcoming: upcoming, gymStatus: gymStatus,
    holidays: holidays, programs: programs, program: program, progSet: progSet, saveProgSet: saveProgSet,
    regs: regs, saveRegs: saveRegs, regIds: regIds, regHas: regHas, grade: grade, isPaid: isPaid, owed: owed, waitPos: waitPos
  };
})();

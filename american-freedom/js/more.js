/* American Freedom sample, round 6: tryouts, showcase finder, footprint map, parents page, director's office.
   Registers pages and blocks into window.AF_EXT; site.js passes its helpers in as H. */
(function () {
  'use strict';
  var X = window.AF_EXT = { pages: {}, init: {}, blocks: {}, after: [] };

  /* ---------- REAL: the club's own December 2026 posts (Facebook, read 2026-12-01) ---------- */
  var NEXT = [
    { id: 'hit', date: '2026-12-05', day: 'Saturday', name: 'Open Hitting Workout', tag: 'Free', photo: 'f1673561539330894',
      text: 'Any 10U to 18U player is welcome, whether you play for American Freedom, another team, or are looking for a team. Grab your bat, bring a teammate, and come during your age group\'s hitting block. No cost, just show up and hit.',
      place: 'Hard Knocks Training Facility', addr: '5894 SE Hwy 114, Haslet, TX 76052',
      blocks: [['10U and 12U', '9:30 AM to 11:00 AM'], ['14U', '11:30 AM to 1:00 PM'], ['16U and 18U', '1:30 PM to 3:00 PM']] },
    { id: 'try', date: '2026-12-13', day: 'Sunday', name: 'Organizational Tryouts', tag: 'Tryout', photo: 'f2634007719952933',
      text: 'Individual athletes, coaches and teams interested in American Freedom: we want to see you.',
      place: 'Zadow Park', addr: '3001 McKinney St., Melissa, TX 75454',
      blocks: [['Session 1: 10U and 12U', '10:00 AM to 12:30 PM, check in 9:30 AM'], ['Session 2: 14U to 16U', '1:00 PM to 5:00 PM, check in 12:30 PM'], ['Pitchers and catchers', '1:00 PM to 2:00 PM'], ['All other positions', '2:00 PM to 5:00 PM']] }
  ];
  var DAVID = { name: 'Coach David', phone: '214-952-7218' };
  X.NEXT = NEXT; X.DAVID = DAVID;
  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dparts(s) { var p = s.split('-'); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function daysAway(s) { var p = dparts(s), t = new Date(), a = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()), b = Date.UTC(p.y, p.m - 1, p.d); return Math.round((b - a) / 864e5); }
  function when(s) { var n = daysAway(s); return n < 0 ? 'Done' : n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : 'In ' + n + ' days'; }
  function upcoming() { return NEXT.filter(function (e) { return daysAway(e.date) >= 0; }); }
  X.bar = function () { var u = upcoming(); return u.length ? [u.map(function (e) { return e.name + ' ' + MONS[dparts(e.date).m - 1] + ' ' + dparts(e.date).d; }).join(' / '), 'tryouts.html'] : null; };

  function ics(e) {
    var p = dparts(e.date), d = p.y + ('0' + p.m).slice(-2) + ('0' + p.d).slice(-2), nx = new Date(Date.UTC(p.y, p.m - 1, p.d + 1)), d2 = nx.getUTCFullYear() + ('0' + (nx.getUTCMonth() + 1)).slice(-2) + ('0' + nx.getUTCDate()).slice(-2);
    var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//American Freedom//EN', 'BEGIN:VEVENT', 'UID:af-' + e.id + '-' + d + '@americanfreedom', 'DTSTAMP:' + d + 'T000000Z', 'DTSTART;VALUE=DATE:' + d, 'DTEND;VALUE=DATE:' + d2,
      'SUMMARY:American Freedom ' + e.name, 'LOCATION:' + e.place + ', ' + e.addr.replace(/,/g, '\\,'), 'DESCRIPTION:' + e.blocks.map(function (b) { return b[0] + ': ' + b[1]; }).join('\\n'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = 'american-freedom-' + e.id + '.ics'; document.body.appendChild(a); a.click(); a.remove();
  }
  function nextCard(H, e, big) {
    var p = dparts(e.date), esc = H.esc;
    return '<article class="nx' + (big ? ' nx--big' : '') + '" id="ev-' + e.id + '"><div class="nx__pic"><img src="' + H.ph(e.photo, !big) + '" alt=""><span class="nx__tag">' + esc(e.tag) + '</span></div><div class="nx__b">' +
      '<div class="nx__top"><div class="ev__date"><i>' + MONS[p.m - 1] + '</i><b>' + p.d + '</b></div><div><p class="nx__when">' + esc(e.day) + ' / ' + when(e.date) + '</p><h3>' + esc(e.name) + '</h3><p class="nx__place">' + esc(e.place) + ', ' + esc(e.addr) + '</p></div></div>' +
      (big ? '<p class="nx__txt">' + esc(e.text) + '</p>' : '') +
      '<div class="nx__times">' + e.blocks.map(function (b) { return '<div><b>' + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div>'; }).join('') + '</div>' +
      '<div class="nx__act">' + (big ? '<a class="btn btn--sm btn--red" href="#signup" data-pick="' + e.id + '">Sign up</a>' : '<a class="btn btn--sm btn--red" href="tryouts.html#ev-' + e.id + '">Details and sign up</a>') +
      '<button type="button" class="btn btn--sm" data-ics="' + e.id + '">Add to calendar</button><a class="btn btn--sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.place + ' ' + e.addr) + '">Directions</a></div></div></article>';
  }
  X.blocks.next = function (H) {
    var u = upcoming(); if (!u.length) return '';
    return '<section class="sec sec--tight" style="padding-top:44px"><div class="wrap"><div class="sec__head"><p class="kicker">Coming up</p><h2 class="disp">Come see <span class="wm">us.</span></h2><p>Open to every player, on any team or no team yet.</p></div><div class="nxs">' + u.map(function (e) { return nextCard(H, e); }).join('') + '</div></div></section>';
  };

  /* ---------- Tryouts ---------- */
  X.pages.tryouts = function (H) {
    var esc = H.esc, u = upcoming();
    var regs = H.A.regions.filter(function (r) { return r.director && r.id !== 'dfw'; });
    return '<section class="bighero"><img src="' + H.ph('f2634007719952933') + '" alt="An American Freedom infielder diving for a ball" style="object-position:50% 45%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Players, coaches and teams</p><h1 class="disp">Tryouts</h1><p>Every player gets a fair look and a spot at the right level: National, Gold or Open.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="nxs nxs--big">' + (u.length ? u.map(function (e) { return nextCard(H, e, true); }).join('') : '<div class="empty"><h3>Next tryout dates coming soon</h3><p>Sign up below and we will text you the dates.</p></div>') + '</div>' +
      '<p class="note">Dates, times and places are from the club\'s own posts. Questions: ' + DAVID.name + ', <a href="tel:' + DAVID.phone.replace(/\D/g, '') + '">' + DAVID.phone + '</a>.</p></div></section>' +
      '<section class="sec sec--soft" id="signup"><div class="wrap split"><div><p class="kicker">Save a spot</p><h2 class="disp" style="font-size:clamp(28px,7vw,48px);margin:10px 0 14px">Sign up in <span class="wm">one minute.</span></h2>' +
      '<p class="lead">Pick the day, tell us about your player, and we will tell you which session to come to.</p>' +
      '<div class="cards mt" style="grid-template-columns:1fr"><div class="card"><h3>What happens next</h3><ul><li>You get a confirmation text with the session and check in time.</li><li>At check in, your player gets a tryout number.</li><li>Coaches from every level watch, so she is placed on the team that fits.</li></ul><span class="smp" style="margin-top:10px">How the full build works</span></div></div></div>' +
      '<div class="blk blk--ink"><div class="blk__top"><h2>Tryout sign up</h2>' + H.sample() + '</div><form class="form" data-sample data-kind="Tryout sign up" novalidate>' +
      H.select('tE', 'Which day', u.length ? u.map(function (e) { return e.name + ', ' + e.day + ' ' + MONS[dparts(e.date).m - 1] + ' ' + dparts(e.date).d; }) : ['Next tryout']) +
      '<div class="two">' + H.field('tN', 'Player name', 'text', 1) + H.select('tA', 'Age group', ['10U', '12U', '14U', '16U', '18U']) + '</div>' +
      '<p class="tsess" id="tSess"></p>' +
      '<div class="two">' + H.field('tP', 'Positions', 'text') + H.field('tG', 'Graduation year', 'text', 0, ' inputmode="numeric"') + '</div>' +
      '<div class="two">' + H.field('tT', 'Current team, if any', 'text') + H.field('tPa', 'Parent name', 'text', 1) + '</div>' +
      '<div class="two">' + H.field('tEm', 'Parent email', 'email', 1) + H.field('tPh', 'Parent phone', 'tel', 1) + '</div>' +
      '<div><button class="btn btn--red" type="submit">Save my spot</button></div>' + H.okMsg() + '</form></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><h2 class="disp">Not near Dallas?</h2><p>Each region runs its own tryouts. Call or text the regional director.</p></div><div class="staff">' +
      regs.map(function (r) { return H.staffRow(r.director.name, 'Regional Director, ' + r.name, r.director); }).join('') + H.staffRow(H.A.leaders[0].name, 'All other regions', H.A.leaders[0]) + '</div>' +
      '<div class="pgrid" style="margin-top:34px"><div class="blk"><h2>Three levels</h2><p>Open teams play a regional schedule. Gold teams play at least five national events. National teams compete for national championships and can add players from every AF team in their age group.</p><a class="more" href="about.html">How the club is built ' + H.I.arrow + '</a></div>' +
      '<div class="blk"><h2>What it costs</h2><p>Every player pays a small yearly club fee: $100 to $200 depending on age and region. Each team sets its own team fee for tournaments, uniforms and insurance.</p><a class="more" href="parents.html#fees">See the fees ' + H.I.arrow + '</a></div></div></div></section>';
  };
  X.init.tryouts = function (H) {
    var a = document.getElementById('tA'), ev = document.getElementById('tE'), out = document.getElementById('tSess');
    var show = function () {
      var try13 = /Tryouts/.test(ev.value), v = a.value, t;
      if (try13) t = v === '10U' || v === '12U' ? 'Session 1: 10:00 AM to 12:30 PM. Check in at 9:30 AM.' : v === '18U' ? '18U is not listed on this tryout. Call ' + DAVID.name + ' at ' + DAVID.phone + '.' : 'Session 2: check in at 12:30 PM. Pitchers and catchers 1:00 to 2:00 PM, everyone else 2:00 to 5:00 PM.';
      else t = v === '14U' ? 'Hitting block: 11:30 AM to 1:00 PM.' : v === '16U' || v === '18U' ? 'Hitting block: 1:30 PM to 3:00 PM.' : 'Hitting block: 9:30 AM to 11:00 AM.';
      out.textContent = t;
    };
    a.addEventListener('change', show); ev.addEventListener('change', show); show();
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { var i = NEXT.map(function (x) { return x.id; }).indexOf(b.dataset.pick); var u = upcoming(); var k = u.indexOf(NEXT[i]); if (k > -1) { ev.selectedIndex = k; show(); } } });
  };
  X.after.push(function () {
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-ics]'); if (b) { var ev = NEXT.filter(function (x) { return x.id === b.dataset.ics; })[0]; if (ev) ics(ev); } });
  });

  /* ---------- Showcase finder for college coaches ---------- */
  var SHOW = /showcase|exposure|college|idt|alliance|nationals|national championship|pgf|sparkler|fireworks|top club|scholarship|mcdonald/i;
  function evKey(n) { return n.toLowerCase().replace(/20\d\d|[^a-z ]/g, '').replace(/\b(the|usssa|af)\b/g, '').replace(/\s+/g, ' ').trim(); }
  function showcases(H) {
    var m = {};
    H.TEAMS.forEach(function (t) { t.events.forEach(function (e) {
      if (!SHOW.test(e[1])) return; var k = evKey(e[1]); if (k.length < 4) return;
      if (!m[k]) m[k] = { key: k.replace(/ /g, '-'), name: e[1], when: e[0], place: e[2], logo: '', teams: [] };
      var s = m[k]; if (!s.logo && e[4] && !/circle|premier|af-featured|af-logo|download|chatgpt/.test(e[4])) s.logo = e[4]; if (!s.place && e[2]) s.place = e[2];
      if (s.teams.indexOf(t) < 0) s.teams.push(t);
    }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.teams.length - a.teams.length || b.teams.reduce(function (x, t) { return x + t.roster.length; }, 0) - a.teams.reduce(function (x, t) { return x + t.roster.length; }, 0); });
  }
  X.pages.showcases = function (H) {
    var esc = H.esc, L = showcases(H), key = H.qs.get('e');
    var s = key && L.filter(function (x) { return x.key === key; })[0];
    if (s) {
      var rows = [];
      s.teams.forEach(function (t) { t.roster.forEach(function (p) { rows.push([p, t]); }); });
      rows.sort(function (a, b) { return (a[0].grad || '9999').localeCompare(b[0].grad || '9999') || (a[0].l || '').localeCompare(b[0].l || ''); });
      return H.pageHead(esc(s.name), 'Scout sheet: every American Freedom player on a team that lists this event. ' + esc(s.place || '') + (s.when ? ' / ' + esc(s.when) : ''), ['showcases.html', 'All showcases'],
        '<div class="ph__act noprint"><button type="button" class="btn btn--sm btn--ink" data-print>Print or save as PDF</button><a class="btn btn--sm" href="players.html">Open the player board</a></div>') +
        '<section class="sec sec--tight"><div class="wrap"><div class="chips" style="margin:0 0 18px">' + s.teams.map(function (t) { return '<a class="chip" href="team.html?t=' + t.id + '">' + esc(t.name) + (H.coachOf(t) ? ' / ' + esc(H.coachOf(t)) : '') + '</a>'; }).join('') + '</div>' +
        '<div class="sheetbox" style="margin-top:0"><div class="sheetbox__top"><h3>' + rows.length + ' players</h3></div><div class="tblwrap"><table class="tbl"><thead><tr><th>Class</th><th>Player</th><th>#</th><th>Position</th><th>Team</th><th>Hometown or school</th><th>Committed</th></tr></thead><tbody>' +
        rows.map(function (r) { var p = r[0]; return '<tr><td>' + esc(p.grad || '') + '</td><td><a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a></td><td>' + esc(p.n || '') + '</td><td>' + esc(p.pos || '') + '</td><td>' + esc(r[1].name) + '</td><td>' + esc(p.home || p.hs || '') + '</td><td>' + esc(p.commit || '') + '</td></tr>'; }).join('') +
        '</tbody></table></div></div><p class="note">Built from each team\'s posted schedule and roster. In the full build, coaches confirm their event list and this sheet goes out to college coaches the week before.</p></div></section>';
    }
    var states = {};
    L.forEach(function (x) { var st = stateOf(x.place + ' ' + x.name); x.st = st; if (st) states[st] = (states[st] || 0) + 1; });
    return H.pageHead('Showcase <span class="wm">finder</span>', 'For college coaches: the showcases and national events American Freedom teams play, which AF teams are there, and a printable scout sheet of every player on those teams.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="filters"><div class="filters__row" role="group" aria-label="State"><span class="filters__lab">State</span><button type="button" class="chip" data-sst="" aria-pressed="true">All</button>' +
      Object.keys(states).sort(function (a, b) { return states[b] - states[a]; }).map(function (k) { return '<button type="button" class="chip" data-sst="' + k + '" aria-pressed="false">' + k + ' <b>' + states[k] + '</b></button>'; }).join('') + '</div>' +
      '<div class="filters__row" role="group" aria-label="Age"><span class="filters__lab">Age</span><button type="button" class="chip" data-sag="" aria-pressed="true">All</button>' + ['18U', '16U', '14U', '12U', '10U'].map(function (a) { return '<button type="button" class="chip" data-sag="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div></div>' +
      '<div class="scs" id="scs">' + L.map(function (x) {
        var n = x.teams.reduce(function (a, t) { return a + t.roster.length; }, 0);
        return '<article class="sc" data-st="' + (x.st || '') + '" data-ages="' + x.teams.map(function (t) { return t.age; }).join(' ') + '">' + (x.logo ? '<img class="sc__logo" src="img/ev/' + x.logo + '.webp" loading="lazy" alt="">' : '<img class="sc__logo" src="img/logo.webp" alt="" style="padding:8px">') +
          '<div class="sc__b"><p class="sc__when">' + esc(x.when || '') + (x.st ? ' / ' + x.st : '') + '</p><h3>' + esc(x.name) + '</h3><p class="sc__place">' + esc(x.place || 'Location to be posted') + '</p>' +
          '<p class="sc__teams">' + x.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>'; }).join(' ') + '</p>' +
          '<a class="btn btn--sm btn--ink" href="showcases.html?e=' + x.key + '">Scout sheet: ' + n + ' players</a></div></article>';
      }).join('') + '</div><p style="text-align:center;margin-top:18px"><button type="button" class="btn" id="scMore" hidden></button></p><p class="note">From the schedules each team posted, so some dates are from last season. In the full build every team keeps its own schedule current and this page fills itself in.</p></div></section>';
  };
  X.init.showcases = function () {
    if (!document.getElementById('scMore')) return; /* a scout sheet has no event list to filter */
    var st = '', ag = '', draw = function () {
      document.querySelectorAll('.sc').forEach(function (c) { c.hidden = (st && c.dataset.st !== st) || (ag && (' ' + c.dataset.ages + ' ').indexOf(' ' + ag + ' ') < 0); });
      document.querySelectorAll('[data-sst]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sst === st)); });
      document.querySelectorAll('[data-sag]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sag === ag)); });
    };
    document.querySelectorAll('[data-sst]').forEach(function (b) { b.addEventListener('click', function () { st = b.dataset.sst; draw(); }); });
    document.querySelectorAll('[data-sag]').forEach(function (b) { b.addEventListener('click', function () { ag = b.dataset.sag; draw(); }); });
    var all = [].slice.call(document.querySelectorAll('.sc')), more = document.getElementById('scMore'), lim = 18;
    var cap = function () { var n = 0; all.forEach(function (c) { if (c.hidden) return; n++; c.classList.toggle('sc--x', n > lim); }); more.hidden = n <= lim; more.textContent = 'Show all ' + n + ' events'; };
    var d0 = draw; draw = function () { d0(); cap(); };
    more.addEventListener('click', function () { lim = 999; cap(); });
    document.querySelectorAll('[data-sst],[data-sag]').forEach(function (b) { b.addEventListener('click', cap); });
    cap();
  };

  /* ---------- Footprint map: a tile map of the states ---------- */
  var GRID = { AK: [0, 0], ME: [0, 10], WI: [1, 5], VT: [1, 9], NH: [1, 10], WA: [2, 0], ID: [2, 1], MT: [2, 2], ND: [2, 3], MN: [2, 4], IL: [2, 5], MI: [2, 6], NY: [2, 8], MA: [2, 9],
    OR: [3, 0], NV: [3, 1], WY: [3, 2], SD: [3, 3], IA: [3, 4], IN: [3, 5], OH: [3, 6], PA: [3, 7], NJ: [3, 8], CT: [3, 9], RI: [3, 10], CA: [4, 0], UT: [4, 1], CO: [4, 2], NE: [4, 3], MO: [4, 4], KY: [4, 5], WV: [4, 6], VA: [4, 7], MD: [4, 8], DE: [4, 9],
    AZ: [5, 1], NM: [5, 2], KS: [5, 3], AR: [5, 4], TN: [5, 5], NC: [5, 6], SC: [5, 7], DC: [5, 8], OK: [6, 3], LA: [6, 4], MS: [6, 5], AL: [6, 6], GA: [6, 7], HI: [7, 0], TX: [7, 3], FL: [7, 8] };
  var NAMES = { TX: 'Texas', CO: 'Colorado', NV: 'Nevada', MO: 'Missouri', OK: 'Oklahoma', AR: 'Arkansas', AZ: 'Arizona', NM: 'New Mexico', CA: 'California', OH: 'Ohio', KS: 'Kansas', LA: 'Louisiana', TN: 'Tennessee', IL: 'Illinois', IN: 'Indiana', OR: 'Oregon', FL: 'Florida', GA: 'Georgia', AL: 'Alabama' };
  var LONG = { texas: 'TX', colorado: 'CO', oklahoma: 'OK', missouri: 'MO', nevada: 'NV', arizona: 'AZ', arkansas: 'AR', california: 'CA', ohio: 'OH', kansas: 'KS', indiana: 'IN', tennessee: 'TN', louisiana: 'LA', 'new mexico': 'NM', oregon: 'OR', illinois: 'IL', florida: 'FL' };
  function stateOf(s) {
    s = s || ''; var m = s.match(/,\s*([A-Za-z]{2})\.?\s*(\d{5})?\s*$/) || s.match(/\b(TX|OK|AR|CO|AZ|NM|NV|MO|OH|CA|FL|OR|KS|LA|TN|GA|AL|MS|IL|IN)\b/);
    if (m && GRID[m[1].toUpperCase()]) return m[1].toUpperCase();
    var low = s.toLowerCase(); for (var k in LONG) if (low.indexOf(k) > -1) return LONG[k];
    return '';
  }
  function footprint(H) {
    var home = {}, played = {};
    H.TEAMS.forEach(function (t) { var st = { Texas: 'TX', Colorado: 'CO', Nevada: 'NV', Missouri: 'MO' }[H.REG[t.reg].st]; (home[st] = home[st] || []).push(t); t.events.forEach(function (e) { var s = stateOf(e[2]) || stateOf(e[1]); if (s) { (played[s] = played[s] || {}); played[s][e[1]] = (played[s][e[1]] || []).concat([t]); } }); });
    return { home: home, played: played };
  }
  X.blocks.map = function (H) {
    var f = footprint(H), esc = H.esc;
    var tiles = Object.keys(GRID).map(function (k) {
      var g = GRID[k], cls = f.home[k] ? 'is-home' : f.played[k] ? 'is-play' : '';
      return '<button type="button" class="fp__t ' + cls + '" style="grid-row:' + (g[0] + 1) + ';grid-column:' + (g[1] + 1) + '" data-fp="' + k + '"' + (cls ? '' : ' disabled') + ' aria-label="' + (NAMES[k] || k) + '">' + k + '</button>';
    }).join('');
    var nPlay = Object.keys(f.played).length;
    return '<section class="sec sec--ink"><div class="wrap fp"><div><p class="kicker">National footprint</p><h2 class="disp" style="font-size:clamp(28px,7vw,52px);margin:12px 0 14px">Based in 4 states. <span class="wm">Playing in ' + nPlay + '.</span></h2>' +
      '<p class="lead" style="color:#c5d3e0">American Freedom teams live in Texas, Colorado, Nevada and Missouri, and travel to tournaments and showcases across the country. Tap a state.</p>' +
      '<div class="fp__key"><span><i class="is-home"></i>AF teams based here</span><span><i class="is-play"></i>AF teams have played here</span></div><div class="fp__info" id="fpInfo" aria-live="polite"></div></div>' +
      '<div class="fp__map" role="group" aria-label="States">' + tiles + '</div></div></section>';
  };
  X.after.push(function (H) {
    var info = document.getElementById('fpInfo'); if (!info) return;
    var f = footprint(H), esc = H.esc;
    var show = function (k) {
      document.querySelectorAll('[data-fp]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fp === k)); });
      var h = f.home[k], p = f.played[k] || {}, evs = Object.keys(p);
      info.innerHTML = '<b>' + esc(NAMES[k] || k) + '</b>' + (h ? '<span>' + h.length + ' AF teams based here</span>' : '') + (evs.length ? '<span>' + evs.length + ' events on AF schedules: ' + esc(evs.slice(0, 5).join(', ')) + (evs.length > 5 ? ' and more' : '') + '</span>' : '') +
        (h ? '<a href="teams.html' + (k === 'TX' ? '' : '?r=' + ({ CO: 'co', NV: 'lv', MO: 'stl' })[k]) + '">See the teams ' + H.I.arrow + '</a>' : '<a href="showcases.html">Showcase finder ' + H.I.arrow + '</a>');
    };
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-fp]'); if (b) show(b.dataset.fp); });
    show('TX');
  });

  /* ---------- Parents page, from the club's own handbook ---------- */
  function section(name) {
    var d = (window.AF_DOCS || {}).handbook; if (!d) return [];
    var B = d.blocks, i = -1; B.forEach(function (b, k) { if (i < 0 && b[0] === 'h' && b[1].indexOf(name) > -1) i = k; });
    if (i < 0) return []; var out = []; for (var k = i + 1; k < B.length && B[k][0] !== 'h'; k++) out.push(B[k]); return out;
  }
  function blocksHtml(H, bl) {
    var html = '', inList = false;
    bl.forEach(function (b) { if (b[0] !== 'li' && inList) { html += '</ul>'; inList = false; } if (b[0] === 'li') { if (!inList) { html += '<ul>'; inList = true; } html += '<li>' + H.esc(b[1]) + '</li>'; } else if (b[0] === 's') html += '<h4>' + H.esc(b[1]) + '</h4>'; else html += '<p>' + H.esc(b[1]) + '</p>'; });
    return html + (inList ? '</ul>' : '');
  }
  X.pages.parents = function (H) {
    var esc = H.esc;
    var VALUES = ['WE ARE ONE TEAM', 'WE PURSUE EXCELLENCE', 'WE ARE ACCOUNTABLE', 'WE ARE POSITIVE ROLE MODELS', 'WE COMMUNICATE HONESTLY', 'WE PREPARE', 'WE CARE', 'WE ALL LEAD'];
    var FAQ = [['Who do I talk to if I have a concern?', 'OPEN DOOR POLICY'], ['How are players placed and moved between teams?', 'ROSTER MANAGEMENT'], ['What is expected of parents at games?', 'PARENT DECORUM'], ['What is expected of players?', 'PLAYER DECORUM'],
      ['Can she play pick-up with another team?', 'PICK-UP PLAY'], ['What about camps, clinics and showcases?', 'CAMPS, CLINICS AND SHOWCASES'], ['What are the social media rules?', 'SOCIAL MEDIA GUIDELINES'], ['What should she wear?', 'ATTIRE'], ['What does game day look like?', 'GAME DAY GUIDELINES']];
    return '<section class="bighero"><img src="' + H.ph('f1673560462664335') + '" alt="Teammates celebrating together" style="object-position:50% 35%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">For families</p><h1 class="disp">Parents</h1><p>What it costs, what we expect, and who to call. In the club\'s own words, from its handbook.</p></div></section>' +
      '<section class="sec sec--tight" id="fees"><div class="wrap"><div class="sec__head"><p class="kicker">Club fees</p><h2 class="disp">Simple and <span class="wm">affordable.</span></h2><p>Each player pays a yearly club fee based on location, split between fall and spring.</p></div>' +
      '<div class="fees"><div class="fee"><span class="tag tag--ink">DFW teams</span><div><b>$150</b><span>10U and under / $75 fall, $75 spring</span></div><div><b>$200</b><span>12U and older / $100 fall, $100 spring</span></div></div>' +
      '<div class="fee"><span class="tag">Teams outside DFW</span><div><b>$100</b><span>10U and under / $50 fall, $50 spring</span></div><div><b>$150</b><span>12U and older / $75 fall, $75 spring</span></div></div></div>' +
      '<p class="note">From the AF handbook. The DFW fee includes weekly facility access for team workouts, monthly organizational workouts and individual facility use when available. Each team sets its own team fee to cover equipment, insurance, scheduling and tournaments.</p></div></section>' +
      '<section class="sec sec--ink"><div class="wrap"><div class="sec__head"><p class="kicker">The culture</p><h2 class="disp">How we do <span class="wm">things.</span></h2></div><div class="vals">' +
      VALUES.map(function (v) { var b = section(v)[0]; return '<div class="val"><h3>' + esc(v.charAt(0) + v.slice(1).toLowerCase()) + '</h3>' + (b ? '<p>' + esc(b[1]) + '</p>' : '') + '</div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap split"><div><div class="sec__head"><h2 class="disp">Common questions</h2><p>Answers come straight from the American Freedom organizational handbook.</p></div><div class="faq">' +
      FAQ.map(function (q) { var bl = section(q[1]); return bl.length ? '<details><summary>' + esc(q[0]) + '</summary><div class="faq__a">' + blocksHtml(H, bl) + '</div></details>' : ''; }).join('') + '</div>' +
      '<p class="mt"><a class="btn btn--ink" href="doc.html?d=handbook">Read the full handbook ' + H.I.arrow + '</a></p></div>' +
      '<div class="side"><figure class="frame"><img src="' + H.ph('f1307746304299935', 1) + '" alt="An American Freedom team with coaches"></figure><div class="card"><h3>Your regional director</h3><p>Questions about your team, tryouts or fees go to the director for your region.</p><a class="more" href="coaches.html">Find yours ' + H.I.arrow + '</a></div>' +
      '<div class="card"><h3>Registration and payments</h3><p>Families register, pay and shop in the American Freedom app.</p><a class="more" href="app.html">About the app ' + H.I.arrow + '</a></div></div></div></section>';
  };

  /* ---------- Director's office (sample admin) ---------- */
  var CODE = '2006';
  function inbox(H) { return H.sget('af_inbox', []); }
  function ago(t) { var m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' hr ago' : Math.round(m / 1440) + ' days ago'; }
  var SAMPLE_IN = [
    ['Tryout sign up', [['Which day', 'Organizational Tryouts, Sunday Dec 13'], ['Player name', 'Sample player A'], ['Age group', '12U'], ['Positions', 'SS, P'], ['Parent email', 'sample@example.com']]],
    ['Tryout sign up', [['Which day', 'Organizational Tryouts, Sunday Dec 13'], ['Player name', 'Sample player B'], ['Age group', '14U'], ['Positions', 'C'], ['Parent email', 'sample@example.com']]],
    ['Tryout sign up', [['Which day', 'Open Hitting Workout, Saturday Dec 5'], ['Player name', 'Sample player C'], ['Age group', '16U'], ['Positions', 'OF'], ['Parent email', 'sample@example.com']]],
    ['Join us', [['I am a', 'Team that wants to join'], ['Your name', 'Sample coach'], ['Region', 'Houston'], ['Team name', 'Sample 12U team']]],
    ['Ask about a player', [['Your name', 'Sample college coach'], ['School or program', 'Sample University'], ['What would you like to know?', 'Is she open to a visit this spring?']]],
    ['Lesson booking', [['Instructor', 'Shayne Starkey'], ['Time', 'Saturday 10:00 am'], ['Player name', 'Sample player D']]],
    ['Store order', [['Items', 'Navy logo hoodie (M), Navy trucker hat'], ['Total', '$85']]]
  ];
  X.pages.office = function (H) {
    var ok = sessionStorage.getItem('af_office') === '1';
    if (!ok) return H.pageHead('Director\'s <span class="wm">office</span>', 'The private side of the site for the national director, regional directors and coaches.') +
      '<section class="sec sec--tight"><div class="wrap narrow"><div class="blk blk--ink"><h2>Sign in</h2><p style="margin-top:8px;color:#c5d3e0">Sample site: the demo code is <b style="color:#fff">' + CODE + '</b>. The real office uses each person\'s own sign in.</p><form class="form" id="offF" style="margin-top:14px">' + H.field('offC', 'Code', 'text', 1, ' inputmode="numeric" autocomplete="off"') + '<div><button class="btn btn--red" type="submit">Open the office</button></div><p class="form__ok" id="offBad" style="background:#fdecea">That code is not right.</p></form></div></div></section>';
    var T = H.TEAMS, esc = H.esc, ib = inbox(H);
    var stale = T.filter(function (t) { return !t.mod || t.mod < '2026-01'; }), noRoster = T.filter(function (t) { return !t.roster.length; }), noSched = T.filter(function (t) { return !t.events.length; }), noCoach = T.filter(function (t) { return !t.staff.length; });
    var players = T.reduce(function (a, t) { return a + t.roster.length; }, 0);
    var tabs = [['overview', 'Overview'], ['inbox', 'Inbox (' + ib.length + ')'], ['checkin', 'Tryout check in'], ['teams', 'All teams'], ['coaches', 'Coach compliance'], ['message', 'Message families']];
    var cur = (location.hash || '#overview').slice(1);
    var panel = '';
    if (cur === 'inbox') {
      panel = '<div class="blk__top"><h2>Everything families sent through the site</h2><span>' + (ib.length ? '<button type="button" class="btn btn--sm" id="offClear">Clear</button>' : '') + ' <button type="button" class="btn btn--sm btn--ink" id="offSample">Add sample messages</button></span></div>' +
        (ib.length ? ib.map(function (r) { return '<div class="inb"><div class="inb__top"><b>' + esc(r.kind) + '</b><span>' + ago(r.when) + '</span></div><dl>' + r.fields.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl></div>'; }).join('') :
          '<div class="slot">Nothing yet. Fill in any form on the site (tryouts, join us, contact, a lesson booking, the store) and it lands here.</div>');
    } else if (cur === 'checkin') {
      var tr = ib.filter(function (r) { return r.kind === 'Tryout sign up'; }), chk = H.sget('af_checkin', {});
      panel = '<div class="blk__top"><h2>Tryout check in</h2><span><button type="button" class="btn btn--sm btn--ink" id="offSample">Add sample players</button> <button type="button" class="btn btn--sm" data-print>Print list</button></span></div>' +
        (tr.length ? '<div class="tblwrap"><table class="tbl"><thead><tr><th>Number</th><th>Player</th><th>Age</th><th>Positions</th><th>Day</th><th></th></tr></thead><tbody>' + tr.map(function (r, i) {
          var g = function (k) { var f = r.fields.filter(function (x) { return x[0] === k; })[0]; return f ? f[1] : ''; }, id = String(r.when) + i, n = chk[id];
          return '<tr><td>' + (n ? '<b class="tnum">' + n + '</b>' : '') + '</td><td>' + esc(g('Player name')) + '</td><td>' + esc(g('Age group')) + '</td><td>' + esc(g('Positions')) + '</td><td>' + esc(g('Which day')) + '</td><td>' + (n ? 'Checked in' : '<button type="button" class="btn btn--sm btn--red" data-chk="' + id + '">Check in</button>') + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="slot">No sign ups yet. Sign up on the Tryouts page, or add sample players.</div>');
    } else if (cur === 'teams') {
      panel = '<div class="blk__top"><h2>All ' + T.length + ' teams</h2></div><div class="tblwrap"><table class="tbl"><thead><tr><th>Team</th><th>Region</th><th>Head coach</th><th>Players</th><th>Events</th><th>Last updated</th></tr></thead><tbody>' +
        T.map(function (t) { var m = t.mod ? t.mod.slice(5) + '/' + t.mod.slice(0, 4) : 'Never'; return '<tr><td><a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a></td><td>' + esc(H.REG[t.reg].name) + '</td><td>' + (H.coachOf(t) ? esc(H.coachOf(t)) : '<span class="flag">Missing</span>') + '</td><td>' + (t.roster.length || '<span class="flag">0</span>') + '</td><td>' + (t.events.length || '<span class="flag">0</span>') + '</td><td>' + (stale.indexOf(t) > -1 ? '<span class="flag">' + m + '</span>' : m) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    } else if (cur === 'coaches') {
      var CHK = ['Background check', 'SafeSport', 'Concussion course', 'SURGE training'], hash = function (s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h; };
      var ppl = Object.keys(H.PEOPLE).map(function (k) { return H.PEOPLE[k]; }).filter(function (p) { return p.teams.length || p.region; }).sort(function (a, b) { return a.name.localeCompare(b.name); });
      var stat = function (p, i) { var h = (hash(p.name) >> i) % 15; return h === 0 ? 'missing' : h === 1 ? 'due' : 'ok'; };
      var miss = ppl.filter(function (p) { return CHK.some(function (c, i) { return stat(p, i) !== 'ok'; }); }).length;
      panel = '<div class="blk__top"><h2>Coach compliance</h2>' + H.sample() + '</div><p class="mute" style="margin-bottom:14px">' + ppl.length + ' coaches and directors. ' + miss + ' need something before the season. Statuses are sample data.</p>' +
        '<div class="tblwrap"><table class="tbl"><thead><tr><th>Coach</th><th>Team or region</th>' + CHK.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '<th></th></tr></thead><tbody>' +
        ppl.map(function (p) { var bad = CHK.some(function (c, i) { return stat(p, i) !== 'ok'; }); return '<tr><td><a href="coach.html?c=' + p.id + '">' + esc(p.name) + '</a></td><td>' + esc(p.teams.length ? p.teams.map(function (x) { return x[0].name; }).join(', ') : p.region.name) + '</td>' +
          CHK.map(function (c, i) { var st = stat(p, i); return '<td>' + (st === 'ok' ? '<span class="okk">Done</span>' : st === 'due' ? '<span class="flag">Due Jan 1</span>' : '<span class="flag">Missing</span>') + '</td>'; }).join('') +
          '<td>' + (bad ? '<button type="button" class="btn btn--sm" data-remind="' + esc(p.name) + '">Send reminder</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    } else if (cur === 'message') {
      panel = '<div class="blk__top"><h2>Message families</h2>' + H.sample('Sends nothing') + '</div><form class="form" id="msgF"><div class="two">' + H.select('mTo', 'Send to', ['Every family in the club'].concat(H.A.regions.map(function (r) { return 'Region: ' + r.name; }), ['10U', '12U', '14U', '16U', '18U'].map(function (a) { return 'Age group: ' + a; }), T.map(function (t) { return 'Team: ' + t.name; }))) +
        H.select('mHow', 'How', ['Text and email', 'Text only', 'Email only']) + '</div><p class="tsess" id="mCount"></p>' + H.field('mSub', 'Subject', 'text') + '<div class="fld"><label for="mBody">Message</label><textarea id="mBody">Reminder: Organizational Tryouts are Sunday, December 13 at Zadow Park in Melissa. Check in starts at 9:30 AM for 10U and 12U.</textarea></div>' +
        '<div><button class="btn btn--red" type="submit">Send</button></div><p class="form__ok" id="msgOk"></p></form>';
    } else {
      panel = '<div class="nums"><div><b>' + T.length + '</b><span>Teams</span></div><div><b>' + players + '</b><span>Rostered players</span></div><div><b>' + ib.length + '</b><span>New in the inbox</span></div><div><b>' + upcoming().length + '</b><span>Club events coming up</span></div></div>' +
        '<div class="pgrid"><div class="blk"><h2>Needs attention</h2><ul class="attn">' +
        '<li><b>' + stale.length + '</b> teams have not updated their page since 2025 or earlier</li><li><b>' + noRoster.length + '</b> teams have no roster posted</li><li><b>' + noSched.length + '</b> teams have no schedule posted</li><li><b>' + noCoach.length + '</b> teams have no head coach listed</li></ul>' +
        '<a class="more" href="#teams">See every team ' + H.I.arrow + '</a></div>' +
        '<div class="blk"><h2>What the full office does</h2><ul class="attn attn--plain"><li>Each coach updates their own roster, schedule and photos from their phone</li><li>Every form on the site lands here, sorted by region</li><li>Tryout sign up, check in and numbers</li><li>Texts and emails to a team, an age group, a region or everyone</li><li>College coach questions go straight to the player\'s coach</li><li>Lesson bookings and store orders in one list</li></ul></div></div>';
    }
    return H.pageHead('Director\'s <span class="wm">office</span>', 'Sample: what the national director sees after signing in.', null, '<div class="ph__act"><button type="button" class="btn btn--sm" id="offOut">Sign out</button></div>') +
      '<nav class="ctabs" aria-label="Office"><div class="wrap">' + tabs.map(function (t) { return '<a href="#' + t[0] + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</div></nav>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="blk office">' + panel + '</div></div></section>';
  };
  X.init.office = function (H) {
    var rerender = function () { if (!location.hash || document.querySelector('.ctabs a[href="' + location.hash + '"]')) location.reload(); }; /* only the office tabs redraw the page */
    window.addEventListener('hashchange', rerender);
    var f = document.getElementById('offF');
    if (f) f.addEventListener('submit', function (e) { e.preventDefault(); if (document.getElementById('offC').value.trim() === CODE) { sessionStorage.setItem('af_office', '1'); location.hash = '#overview'; location.reload(); } else document.getElementById('offBad').classList.add('on'); });
    var out = document.getElementById('offOut'); if (out) out.addEventListener('click', function () { sessionStorage.removeItem('af_office'); location.hash = ''; location.reload(); });
    var sm = document.getElementById('offSample');
    if (sm) sm.addEventListener('click', function () { var ib = inbox(H), now = Date.now(); SAMPLE_IN.forEach(function (s, i) { ib.push({ kind: s[0], when: now - (i + 1) * 3700e3, fields: s[1] }); }); ib.sort(function (a, b) { return b.when - a.when; }); H.sset('af_inbox', ib); location.reload(); });
    var cl = document.getElementById('offClear'); if (cl) cl.addEventListener('click', function () { H.sset('af_inbox', []); location.reload(); });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-chk]'); if (!b) return; var c = H.sget('af_checkin', {}), n = 101 + Object.keys(c).length; c[b.dataset.chk] = n; H.sset('af_checkin', c); location.reload(); });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-remind]'); if (b) { b.textContent = 'Reminder sent (sample)'; b.disabled = true; } });
    var mf = document.getElementById('msgF');
    if (mf) {
      var to = document.getElementById('mTo'), cnt = document.getElementById('mCount');
      var count = function () {
        var v = to.value, T = H.TEAMS, list = v.indexOf('Region: ') === 0 ? T.filter(function (t) { return H.REG[t.reg].name === v.slice(8); }) : v.indexOf('Age group: ') === 0 ? T.filter(function (t) { return t.age === v.slice(11); }) : v.indexOf('Team: ') === 0 ? T.filter(function (t) { return t.name === v.slice(6); }) : T;
        cnt.textContent = 'This would reach about ' + list.reduce(function (a, t) { return a + t.roster.length; }, 0) + ' families on ' + list.length + (list.length === 1 ? ' team.' : ' teams.');
      };
      to.addEventListener('change', count); count();
      mf.addEventListener('submit', function (e) { e.preventDefault(); var ok = document.getElementById('msgOk'); ok.textContent = 'Sample site, so nothing was sent. ' + cnt.textContent.replace('This would reach', 'In the full build this goes to'); ok.classList.add('on'); });
    }
  };
})();

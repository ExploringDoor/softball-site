/* American Freedom sample, round 8: AF tournaments (events the club hosts).
   The past events come straight from the schedules AF teams posted (js/data.js). The 2027 dates are SAMPLE data,
   shared with the club calendar through window.AF_EXT.HOSTED. Also owns a small .ics builder (X.ics) the calendar reuses. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var AGE_ALL = ['8U', '10U', '12U', '14U', '16U', '18U'];
  var VENUE = { place: 'Heritage Yards', addr: 'Plano, TX' };

  /* ---------- SAMPLE: next season (dates made up for the demo, labeled on every screen) ---------- */
  var HOSTED = [
    { id: 'af-invite-2027', name: 'American Freedom Invite', start: '2027-04-17', end: '2027-04-18', days: 'Saturday and Sunday', ages: ['8U', '10U', '12U', '14U'], college: false, logo: '',
      text: 'A spring weekend for the younger divisions, 8U to 14U.' },
    { id: 'af-exposure-2027', name: 'AF Exposure Weekend', start: '2027-06-25', end: '2027-06-27', days: 'Friday to Sunday', ages: ['14U', '16U', '18U'], college: true, logo: '',
      text: 'Three days for 14U to 18U teams, with college coaches invited to watch.' },
    { id: 'af-summer-2027', name: 'AF Summer Invite', start: '2027-07-09', end: '2027-07-11', days: 'Friday to Sunday', ages: AGE_ALL.slice(), college: true, logo: 'af-summer-invite-2',
      text: 'The club\'s summer invite, every division from 8U to 18U. College coaches invited for 14U and up.' }
  ];
  HOSTED.forEach(function (h) {
    h.place = VENUE.place; h.addr = VENUE.addr; h.sample = true;
    h.divs = h.ages[0] + (h.ages.length > 1 ? ' to ' + h.ages[h.ages.length - 1] : '');
    h.blocks = [['Divisions', h.divs], ['Days', h.days]].concat(h.college ? [['College coaches', 'Invited']] : []).concat([['Entry fee', 'Set by the club']]);
  });
  X.HOSTED = HOSTED;

  function dparts(s) { var p = s.split('-'); return { y: +p[0], m: +p[1], d: +p[2] }; }
  function dateObj(s) { var p = dparts(s); return new Date(p.y, p.m - 1, p.d); }
  function rangeShort(h) { var a = dparts(h.start), b = dparts(h.end); return MONS[a.m - 1] + ' ' + a.d + (h.end === h.start ? '' : ' to ' + (a.m === b.m ? '' : MONS[b.m - 1] + ' ') + b.d) + ', ' + a.y; }
  function rangeLong(h) {
    var a = dateObj(h.start), b = dateObj(h.end);
    if (h.end === h.start) return DOWL[a.getDay()] + ', ' + MONL[a.getMonth()] + ' ' + a.getDate() + ', ' + a.getFullYear();
    return DOWL[a.getDay()] + ' to ' + DOWL[b.getDay()] + ', ' + MONL[a.getMonth()] + ' ' + a.getDate() + ' to ' + (a.getMonth() === b.getMonth() ? '' : MONL[b.getMonth()] + ' ') + b.getDate() + ', ' + b.getFullYear();
  }
  X.hostDates = { short: rangeShort, long: rangeLong };

  /* ---------- .ics files, built in the browser ---------- */
  function pad(n) { return ('0' + n).slice(-2); }
  function icsEsc(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { var out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function ymd(s) { return s.replace(/-/g, ''); }
  function dayAfter(s) { var p = dparts(s), d = new Date(Date.UTC(p.y, p.m - 1, p.d + 1)); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); }
  /* items: { uid, start 'YYYY-MM-DD', end, title, location, desc } as all day events */
  function icsText(items, calName) {
    var n = new Date(), stamp = n.getUTCFullYear() + pad(n.getUTCMonth() + 1) + pad(n.getUTCDate()) + 'T' + pad(n.getUTCHours()) + pad(n.getUTCMinutes()) + pad(n.getUTCSeconds()) + 'Z';
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//American Freedom Softball//Club calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    if (calName) L.push('X-WR-CALNAME:' + icsEsc(calName), 'X-WR-TIMEZONE:America/Chicago');
    items.forEach(function (e) {
      L.push('BEGIN:VEVENT', 'UID:' + e.uid + '@americanfreedomsoftball', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + ymd(e.start), 'DTEND;VALUE=DATE:' + dayAfter(e.end || e.start),
        'SUMMARY:' + icsEsc(e.title), 'LOCATION:' + icsEsc(e.location), 'DESCRIPTION:' + icsEsc(e.desc), 'TRANSP:TRANSPARENT', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }
  var lastUrl = null;
  function icsSave(items, file, calName) {
    if (lastUrl) { try { URL.revokeObjectURL(lastUrl); } catch (e) { } }
    lastUrl = URL.createObjectURL(new Blob([icsText(items, calName)], { type: 'text/calendar;charset=utf-8' }));
    var a = document.createElement('a'); a.href = lastUrl; a.download = file; document.body.appendChild(a); a.click(); a.remove();
  }
  X.ics = { text: icsText, save: icsSave };
  function hostedIcs(h) {
    return { uid: h.id, start: h.start, end: h.end, title: h.name + ' (American Freedom)', location: h.place + ', ' + h.addr,
      desc: h.blocks.map(function (b) { return b[0] + ': ' + b[1]; }).join('\n') + '\nSample date from the American Freedom sample site.' };
  }
  X.hostedIcs = hostedIcs;

  /* ---------- REAL: hosted events as AF teams posted them on their schedules ---------- */
  var HOST_RE = /(^|[^a-z])(american freedom|af)([^a-z]|$)/i;
  var NOT_RE = /scrimmage|practice|tryout|workout|camp|clinic|meeting|banquet|party|picture|photo/i;
  var KINDS = [
    { key: 'summer', name: 'AF Summer Invite', re: /summer/i },
    { key: 'fall', name: 'AF Fall Invite', re: /fall/i },
    { key: 'exposure', name: 'AF Exposure Weekend', re: /exposure|showcase/i },
    { key: 'invite', name: 'American Freedom Invite', re: /invit/i }
  ];
  function ageN(a) { return parseInt(a, 10) || 0; }
  function hostedPast(H) {
    var G = {}, order = [];
    H.TEAMS.forEach(function (t) {
      t.events.forEach(function (e) {
        var nm = String(e[1] || '');
        if (!HOST_RE.test(nm) || NOT_RE.test(nm) || /^\s*\d{1,2}u\b/i.test(nm)) return; /* the club's own event names, never a team name */
        var hay = nm + ' ' + (e[4] || ''), k = null; /* a team that posted the Summer Invitational logo posted the summer invite */
        for (var i = 0; i < KINDS.length; i++) if (KINDS[i].re.test(hay)) { k = KINDS[i]; break; }
        var key = k ? k.key : H.slug(nm.replace(/20\d\d/g, ''));
        if (!G[key]) { G[key] = { key: key, name: k ? k.name : nm, rows: [] }; order.push(key); }
        G[key].rows.push({ t: t, e: e });
      });
    });
    return order.map(function (key) {
      var g = G[key], logos = {}, places = {}, md = [];
      g.rows.sort(function (a, b) { return ageN(b.t.age) - ageN(a.t.age) || a.t.name.localeCompare(b.t.name); });
      g.rows.forEach(function (r) {
        var lg = r.e[4]; if (lg) logos[lg] = (logos[lg] || 0) + 1;
        var pl = r.e[2] && r.e[2] !== 'Location' ? r.e[2] : ''; if (pl) places[pl] = (places[pl] || 0) + 1;
        if (r.e[5]) md.push(r.e[5] * 100 + (+r.e[6] || 15));
      });
      var score = function (k) { return (/invit/.test(k) ? 300 : /(^|-)af-/.test(k) ? 200 : 100) + logos[k]; };
      g.logo = Object.keys(logos).sort(function (a, b) { return score(b) - score(a); })[0] || '';
      if (g.logo === 'af-featured-3-150x95-1') g.logo = 'af-featured-3';
      var pk = Object.keys(places);
      g.place = pk.filter(function (p) { return /heritage/i.test(p); })[0] || pk.sort(function (a, b) { return places[b] - places[a] || b.length - a.length; })[0] || '';
      if (md.length) { md.sort(function (a, b) { return a - b; }); var mid = md[Math.floor((md.length - 1) / 2)], m = Math.floor(mid / 100), d = mid % 100; g.when = (d <= 10 ? 'early ' : d <= 20 ? 'mid ' : 'late ') + MONL[m - 1]; }
      var tm = []; g.rows.forEach(function (r) { if (tm.indexOf(r.t) < 0) tm.push(r.t); }); g.teams = tm;
      g.ages = AGE_ALL.concat(['9U']).filter(function (a) { return tm.some(function (t) { return t.age === a; }); }).sort(function (a, b) { return ageN(a) - ageN(b); });
      return g;
    }).sort(function (a, b) { return b.teams.length - a.teams.length; });
  }
  X.hostedPast = hostedPast;

  function dateTile(h) {
    var a = dparts(h.start), b = dparts(h.end);
    return '<div class="ev__date host__date"><i>' + MONS[a.m - 1] + '</i><b>' + a.d + '</b>' + (h.end !== h.start ? '<small>to ' + (a.m === b.m ? '' : MONS[b.m - 1] + ' ') + b.d + '</small>' : '') + '</div>';
  }
  function maps(q) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }

  function pastCard(H, g) {
    var esc = H.esc;
    return '<article class="host__ev" id="ev-' + esc(g.key) + '">' +
      '<div class="host__evtop"><span class="host__logo">' + (g.logo ? '<img src="img/ev/' + esc(g.logo) + '.webp" loading="lazy" alt="">' : '<img src="img/logo.webp" alt="" class="host__af">') + '</span>' +
      '<div class="host__evtxt">' + (g.when ? '<p class="host__when">Usually ' + esc(g.when) + '</p>' : '') + '<h3>' + esc(g.name) + '</h3>' + (g.place ? '<p class="host__place">' + esc(g.place) + '</p>' : '') + '</div></div>' +
      '<div class="host__count"><b>' + g.teams.length + '</b><span>AF ' + (g.teams.length === 1 ? 'team has' : 'teams have') + ' it on their schedule</span><span class="host__ages">' + g.ages.map(function (a) { return '<span class="tag">' + a + '</span>'; }).join('') + '</span></div>' +
      '<ul class="host__rows">' + g.rows.map(function (r) {
        var e = r.e, pl = e[2] && e[2] !== 'Location' ? e[2] : '';
        return '<li><a href="team.html?t=' + esc(r.t.id) + '"><span class="host__tn">' + esc(r.t.name) + '</span><span class="host__td">' + esc(e[0] || 'Date not posted') + '</span>' +
          '<span class="host__as">Posted as ' + esc(e[1]) + (pl ? ', ' + esc(pl) : '') + '</span></a></li>';
      }).join('') + '</ul></article>';
  }
  function nextCard(H, h) {
    var esc = H.esc;
    return '<article class="host__nx" id="nx-' + h.id + '">' +
      '<div class="host__nxtop' + (h.logo ? ' host__nxtop--logo' : '') + '">' + dateTile(h) + '<div class="host__evtxt"><p class="host__when">' + esc(h.days) + ', ' + dparts(h.start).y + '</p><h3>' + esc(h.name) + '</h3><p class="host__place">' + esc(h.place) + ', ' + esc(h.addr) + '</p></div>' +
      (h.logo ? '<img class="host__nxlogo" src="img/ev/' + esc(h.logo) + '.webp" loading="lazy" alt="">' : '') + '</div>' +
      '<p class="host__txt">' + esc(h.text) + '</p>' +
      '<div class="host__divs" aria-label="Age divisions">' + AGE_ALL.map(function (a) { var on = h.ages.indexOf(a) > -1; return '<span class="host__div' + (on ? '' : ' host__div--off') + '"' + (on ? '' : ' aria-hidden="true"') + '>' + a + '</span>'; }).join('') + '</div>' +
      '<dl class="host__facts">' + (h.college ? '<div><dt>College coaches</dt><dd>Invited</dd></div>' : '<div><dt>Divisions</dt><dd>' + esc(h.divs) + '</dd></div>') + '<div><dt>Entry fee</dt><dd>Set by the club</dd></div></dl>' +
      '<div class="host__act"><a class="btn btn--sm btn--red" href="#enter" data-hent="' + h.id + '">Enter a team</a><button type="button" class="btn btn--sm" data-hics="' + h.id + '">Add to calendar</button>' +
      '<a class="btn btn--sm" target="_blank" rel="noopener" href="' + maps(h.place + ' ' + h.addr) + '">Directions</a></div></article>';
  }

  /* ---------- the page ---------- */
  X.pages.host = function (H) {
    var esc = H.esc, P = hostedPast(H);
    var teams = [], regs = [];
    P.forEach(function (g) { g.teams.forEach(function (t) { if (teams.indexOf(t) < 0) teams.push(t); var r = H.REG[t.reg]; if (r && regs.indexOf(r) < 0) regs.push(r); }); });
    var ages = teams.map(function (t) { return ageN(t.age); }).filter(Boolean).sort(function (a, b) { return a - b; });
    var listings = P.reduce(function (a, g) { return a + g.rows.length; }, 0);
    return '<section class="bighero"><img src="' + H.ph('f4996056663748015') + '" alt="American Freedom players on the field at an evening tournament game" style="object-position:50% 40%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Hosted by American Freedom</p>' +
      '<h1 class="disp">AF <span class="wm wm--onink">tournaments</span></h1><p>The club\'s own invites and exposure weekends in Plano, Texas, and the AF teams that played them.</p></div></section>' +
      '<section class="facts"><div class="wrap facts__in">' +
      '<div class="fact"><b>' + P.length + '</b><span>AF tournaments on team schedules</span></div>' +
      '<div class="fact"><b>' + teams.length + '</b><span>AF teams have played them</span></div>' +
      (ages.length ? '<div class="fact"><b>' + ages[0] + 'U<i>to</i>' + ages[ages.length - 1] + 'U</b><span>Age groups that played</span></div>' : '') +
      '<div class="fact"><b>' + regs.length + '</b><span>Regions sent teams: ' + esc(regs.map(function (r) { return r.name; }).join(', ')) + '</span></div></div></section>' +

      '<section class="sec sec--tight" id="past"><div class="wrap"><div class="sec__head"><p class="kicker">On AF schedules</p><h2 class="disp">Our <span class="wm">tournaments.</span></h2>' +
      '<p>Each event below comes from the schedules AF teams posted, ' + listings + ' listings in all. Same event, different spellings, grouped together. Tap a team for its page.</p></div>' +
      (P.length ? '<div class="host__evs">' + P.map(function (g) { return pastCard(H, g); }).join('') + '</div>' : '<div class="empty"><h3>No hosted events posted yet</h3><p>They show up here as soon as a team adds one to its schedule.</p></div>') +
      '<p class="note">Dates and places exactly as each team posted them, so some are from past seasons. In the full build, the tournament director posts each event once and every team schedule links to it.</p></div></section>' +

      '<section class="sec sec--soft" id="next"><div class="wrap"><div class="sec__head"><p class="kicker">2027</p><h2 class="disp">Next <span class="wm">season.</span> ' + H.sample('Sample dates') + '</h2>' +
      '<p>How the next season of AF tournaments will look. The dates here are made up for the sample; the club sets the real ones.</p></div>' +
      '<div class="host__nxs">' + HOSTED.map(function (h) { return nextCard(H, h); }).join('') + '</div>' +
      '<p class="mt"><a class="more" href="calendar.html?m=' + HOSTED[0].start.slice(0, 7) + '">See them on the club calendar ' + H.I.arrow + '</a></p></div></section>' +

      '<section class="sec" id="enter"><div class="wrap split"><div><p class="kicker">Bring your team</p><h2 class="disp" style="font-size:clamp(28px,7vw,48px);margin:10px 0 14px">Play in an <span class="wm">AF tournament.</span></h2>' +
      '<p class="lead">Pick the tournament and your division, tell us who coaches the team, and the tournament director gets back to you with the details.</p>' +
      '<div class="cards mt" style="grid-template-columns:1fr"><div class="card"><h3>What happens next</h3><ul><li>Your entry lands in the director\'s inbox, sorted by tournament.</li><li>The director confirms your division and sends the entry fee and schedule.</li><li>Your team shows up on the tournament page and on the club calendar.</li></ul><span class="smp" style="margin-top:10px">How the full build works</span></div></div>' +
      '<p class="mt" style="font-weight:600">Questions about an event: <a href="contact.html">contact the club</a>.</p></div>' +
      '<div class="blk blk--ink"><div class="blk__top"><h2>Tournament entry</h2>' + H.sample() + '</div><form class="form" data-sample data-kind="Tournament entry" novalidate>' +
      '<div class="fld"><label for="hT">Tournament</label><select id="hT" name="hT">' + HOSTED.map(function (h) { return '<option>' + esc(h.name + ', ' + rangeShort(h)) + '</option>'; }).join('') + '</select></div>' +
      '<p class="tsess" id="hInfo"></p>' +
      '<div class="two">' + H.field('hN', 'Team name', 'text', 1) + '<div class="fld"><label for="hA">Age division</label><select id="hA" name="hA"></select></div></div>' +
      '<div class="two">' + H.field('hC', 'Head coach', 'text', 1) + H.field('hP', 'Phone', 'tel', 1, ' autocomplete="tel"') + '</div>' +
      H.field('hE', 'Email', 'email', 1, ' autocomplete="email"') +
      '<div><button class="btn btn--red" type="submit">Send our entry</button></div>' + H.okMsg() + '</form></div></div></section>';
  };

  X.init.host = function (H) {
    var sel = document.getElementById('hT'), age = document.getElementById('hA'), info = document.getElementById('hInfo');
    if (!sel) return;
    var byId = function (id) { return HOSTED.filter(function (h) { return h.id === id; })[0]; };
    var sync = function () {
      var h = HOSTED[sel.selectedIndex] || HOSTED[0], keep = age.value;
      age.innerHTML = h.ages.map(function (a) { return '<option>' + a + '</option>'; }).join('');
      if (h.ages.indexOf(keep) > -1) age.value = keep;
      info.textContent = rangeLong(h) + '. ' + h.place + ', ' + h.addr + '. Divisions ' + h.divs + (h.college ? ', college coaches invited.' : '.') + ' Entry fee set by the club.';
    };
    sel.addEventListener('change', sync);
    var pick = function (id) { var h = byId(id); if (h) sel.selectedIndex = HOSTED.indexOf(h); return h; };
    pick(H.qs.get('enter'));
    sync();
    document.addEventListener('click', function (e) {
      var en = e.target.closest('[data-hent]');
      if (en && pick(en.dataset.hent)) sync();
      var ic = e.target.closest('[data-hics]');
      if (ic) { var h = byId(ic.dataset.hics); if (h) { icsSave([hostedIcs(h)], 'american-freedom-' + h.id + '.ics'); ic.textContent = 'Added. Check your downloads'; } }
    });
  };

  /* ---------- home page teaser ---------- */
  X.blocks.hostTeaser = function (H) {
    var esc = H.esc, P = hostedPast(H), n = 0, seen = [];
    P.forEach(function (g) { g.teams.forEach(function (t) { if (seen.indexOf(t) < 0) { seen.push(t); n++; } }); });
    return '<section class="sec sec--ink host-teaser"><div class="wrap split host-teaser__in"><div><p class="kicker">Hosted by American Freedom</p>' +
      '<h2 class="disp" style="font-size:clamp(28px,7.4vw,54px);margin:12px 0 16px">Our own <span class="wm">tournaments.</span></h2>' +
      '<p class="lead" style="color:#c5d3e0">Invites and exposure weekends in Plano, Texas. ' + (P.length ? P.length + ' of them are on AF team schedules, played by ' + n + ' AF teams.' : '') + '</p>' +
      '<div class="hero__cta"><a class="btn btn--red" href="host.html">See AF tournaments ' + H.I.arrow + '</a><a class="btn btn--line" href="host.html#enter">Enter a team</a></div></div>' +
      '<div class="host-teaser__list"><p class="host-teaser__lab">Next season ' + H.sample('Sample dates') + '</p>' + HOSTED.map(function (h) {
        return '<a class="host-teaser__row" href="host.html#nx-' + h.id + '">' + dateTile(h) + '<span class="host-teaser__t"><b>' + esc(h.name) + '</b><span>' + esc(h.divs) + (h.college ? ' / college coaches invited' : '') + '</span></span></a>';
      }).join('') + '</div></div></section>';
  };
})();

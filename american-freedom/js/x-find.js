/* American Freedom sample: "Find your team" (find.html) and the home page teaser block (X.blocks.findTeaser).
   Four questions, one per screen: grad year (or age group), region, level, position.
   Her age group comes from the grad years on the club's own rosters: for each class we count which age group
   holds most of its players. A roster posted in an earlier season is lined up to this season first (those players
   have moved up a year since), and grad years that cannot belong to that age group are skipped as typos.
   Results are real AF teams. The tryout is the club's real December tryout from more.js (X.NEXT).
   Answers live in the page address (find.html?g=2030&r=dfw&l=gold&p=P), so Back from a team page lands on the results.
   Nothing is stored; the "Send me this list" form is a normal sample form (lands in the Director's office inbox). */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var AGEN = { '18U': 18, '16U': 16, '14U': 14, '12U': 12, '10U': 10, '9U': 9, '8U': 8 };
  var GRADE = ['Senior', 'Junior', 'Sophomore', 'Freshman', '8th grade', '7th grade'];
  var LEVELS = [['open', 'Open', 'Regional play and development'], ['gold', 'Gold', 'A national schedule'], ['national', 'National', 'National championships, by application'], ['any', 'Not sure', 'Show me every level']];
  var POS = [['P', 'Pitcher', 'pitchers', 'pitcher', 'In the circle'], ['C', 'Catcher', 'catchers', 'catcher', 'Behind the plate'], ['IF', 'Infield', 'infielders', 'infielder', '1B, 2B, 3B or SS'], ['OF', 'Outfield', 'outfielders', 'outfielder', 'LF, CF or RF'], ['UTL', 'Utility', 'utility players', 'utility player', 'Plays all over'], ['any', 'Not sure yet', '', '', 'Show every team']];
  /* rough middle of each region, only used to list the closest teams first */
  var GEO = { dfw: [33.1, -96.7], texoma: [33.7, -96.6], etx: [32.4, -95.1], ctx: [30.3, -97.7], htx: [30.3, -95.5], wtx: [35.2, -101.8], co: [39.7, -104.9], lv: [36.2, -115.1], stl: [38.7, -90.5] };
  var MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* the season runs fall to summer and is named for the summer: Dec 2026 is the 2027 season, and a 2027 grad is a senior */
  function seasonOf(y, m) { return m >= 8 ? y + 1 : y; }
  function nowSeason() { var d = new Date(); return seasonOf(d.getFullYear(), d.getMonth() + 1); }
  function teamSeason(t) { return t.mod ? seasonOf(+t.mod.slice(0, 4), +t.mod.slice(5, 7)) : nowSeason(); }
  function gradYears() { var s = nowSeason(), a = []; for (var i = 0; i < GRADE.length; i++) a.push(s + i); return a; }
  function gradeOf(y) { var i = +y - nowSeason(); return GRADE[i] || ''; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* ---------- grad year to age group, from the rosters ---------- */
  var MAP = null;
  function gradMap(H) {
    if (MAP) return MAP;
    var S = nowSeason(), m = {};
    H.TEAMS.forEach(function (t) {
      var n = AGEN[t.age]; if (!n) return;
      var shift = S - teamSeason(t);
      t.roster.forEach(function (p) {
        var g = parseInt(p.grad, 10); if (!g) return;
        g += shift; /* last season's 14U roster holds this season's 16U players, so its class counts one year younger at 14U */
        if (Math.abs(g - (S + 18 - n)) > 2) return; /* a grad year that cannot fit this age group is a typo on the roster */
        if (!m[g]) m[g] = {};
        m[g][t.age] = (m[g][t.age] || 0) + 1;
      });
    });
    MAP = m; return m;
  }
  function guessAge(grad) { var n = 18 - (grad - nowSeason()); n = Math.max(8, Math.min(18, n + (n % 2))); return n + 'U'; }
  function ageFor(H, grad) {
    var c = gradMap(H)[grad] || {}, ages = Object.keys(c).sort(function (a, b) { return c[b] - c[a] || AGEN[b] - AGEN[a]; });
    var tot = ages.reduce(function (a, k) { return a + c[k]; }, 0);
    if (!tot) return { age: guessAge(grad), alt: '', n: 0, altN: 0, tot: 0 };
    var alt = ages[1] && c[ages[1]] / tot >= 0.25 ? ages[1] : '';
    return { age: ages[0], alt: alt, n: c[ages[0]], altN: alt ? c[alt] : 0, tot: tot };
  }
  function topClass(H, age) {
    var m = gradMap(H), best = '', bn = 0;
    Object.keys(m).forEach(function (g) { var v = m[g][age] || 0; if (v > bn) { bn = v; best = g; } });
    return best;
  }
  X.findAgeFor = function (H, grad) { return ageFor(H, +grad); };

  /* ---------- ranking ---------- */
  function miles(a, b) {
    var r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 3959 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }
  function lvlScore(t, want) {
    var l = t.lvl || '';
    if (want === 'national') return { National: 3, Platinum: 2, Premier: 2, Gold: 1 }[l] || 0;
    if (want === 'gold') return { Gold: 3, Platinum: 2, Premier: 2, National: 1 }[l] || (l ? 0 : 1);
    if (want === 'open') return l ? (l === 'Gold' ? 1 : 0) : 3;
    return 0;
  }
  function rank(H, age, reg, want) {
    var home = GEO[reg], d = {};
    var list = H.TEAMS.filter(function (t) { return t.age === age; });
    list.forEach(function (t) { d[t.id] = home && GEO[t.reg] ? miles(home, GEO[t.reg]) : 0; });
    return list.sort(function (a, b) {
      return ((a.reg === reg ? 0 : 1) - (b.reg === reg ? 0 : 1)) || (d[a.id] - d[b.id]) || (lvlScore(b, want) - lvlScore(a, want)) || (b.roster.length - a.roster.length) || a.name.localeCompare(b.name);
    });
  }
  function atPos(t, pos) { return t.roster.filter(function (p) { return (p.groups || []).indexOf(pos) > -1; }).length; }

  /* ---------- the club's next tryout (X.NEXT, from more.js) ---------- */
  function daysAway(s) { var p = s.split('-'), t = new Date(); return Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); }
  function tryout() { return (X.NEXT || []).filter(function (e) { return /tryout/i.test(e.name) && daysAway(e.date) >= 0; })[0] || null; }
  function agesIn(label) {
    var m = label.match(/(\d+)U/g) || [], n = m.map(function (x) { return parseInt(x, 10); });
    if (n.length === 2 && /\bto\b/.test(label)) { var a = []; for (var i = n[0]; i <= n[1]; i++) a.push(i); return a; }
    return n;
  }
  /* which rows of the tryout are hers: the session for her age, then the position block inside it */
  function herRows(e, age, pos) {
    var n = AGEN[age], rows = [], sess = -1;
    e.blocks.forEach(function (b, i) { if (sess < 0 && agesIn(b[0]).indexOf(n) > -1) sess = i; });
    if (sess < 0) return rows;
    rows.push(sess);
    /* the rows under a session (until the next "Session" row) split it by position */
    for (var i = sess + 1; i < e.blocks.length && !/^session/i.test(e.blocks[i][0]); i++) {
      var lab = e.blocks[i][0];
      if (/pitchers|catchers/i.test(lab) && (pos === 'P' || pos === 'C')) rows.push(i);
      else if (/other positions/i.test(lab) && pos !== 'P' && pos !== 'C' && pos !== 'any') rows.push(i);
    }
    return rows;
  }

  /* ---------- state in the address bar ---------- */
  function readState(H) {
    var q = H.qs, s = { g: '', a: '', r: '', l: '', p: '' }, years = gradYears().map(String);
    var g = q.get('g') || '';
    if (years.indexOf(g) > -1 || g === 'young') s.g = g;
    if (s.g === 'young' && AGEN[q.get('a')]) s.a = q.get('a');
    var r = q.get('r') || '';
    if (H.REG[r] || r === 'else') s.r = r;
    var l = q.get('l') || ''; if (LEVELS.some(function (x) { return x[0] === l; })) s.l = l;
    var p = q.get('p') || ''; if (POS.some(function (x) { return x[0] === p; })) s.p = p;
    return s;
  }
  function writeState(s) {
    var a = [];
    ['g', 'a', 'r', 'l', 'p'].forEach(function (k) { if (s[k]) a.push(k + '=' + encodeURIComponent(s[k])); });
    try { history.replaceState(null, '', location.pathname + (a.length ? '?' + a.join('&') : '')); } catch (e) { }
  }
  function firstGap(s) { return !s.g || (s.g === 'young' && !s.a) ? 0 : !s.r ? 1 : !s.l ? 2 : !s.p ? 3 : 4; }

  /* ---------- question screens ---------- */
  function opt(key, val, big, small, on, cls) {
    return '<button type="button" class="find-opt' + (cls ? ' ' + cls : '') + '" data-fk="' + key + '" data-fv="' + val + '" aria-pressed="' + (on ? 'true' : 'false') + '"><b>' + big + '</b>' + (small ? '<span>' + small + '</span>' : '') + '</button>';
  }
  function screen(H, step, s, young) {
    var esc = H.esc, head, help, body;
    if (step === 0 && !young) {
      head = 'What year does she graduate high school?';
      help = 'Her grade this school year is under each one.';
      body = '<div class="find-opts find-opts--2">' + gradYears().map(function (y) { return opt('g', y, y, gradeOf(y), s.g === String(y)); }).join('') + '</div>' +
        '<button type="button" class="find-young" data-fyoung="1"' + (s.g === 'young' ? ' aria-pressed="true"' : '') + '>Younger than 7th grade, or not sure of her grad year ' + H.I.arrow + '</button>';
    } else if (step === 0) {
      head = 'What age group does she play now?';
      help = 'Use the age group on her current team. 10U means 10 and under.';
      body = '<div class="find-opts find-opts--3">' + ['8U', '9U', '10U', '12U', '14U', '16U', '18U'].map(function (a) {
        var n = H.TEAMS.filter(function (t) { return t.age === a; }).length;
        return opt('a', a, a, plural(n, 'AF team', 'AF teams'), s.a === a);
      }).join('') + '</div>';
    } else if (step === 1) {
      head = 'Where do you live?';
      help = 'American Freedom has teams in ' + H.A.regions.length + ' regions.';
      body = '<div class="find-opts find-opts--2 find-opts--reg">' + H.A.regions.map(function (r) {
        return opt('r', r.id, esc(r.name), (r.st !== r.name ? '<i>' + esc(r.st) + '</i>' : '') + plural(r.teams.length, 'team', 'teams'), s.r === r.id);
      }).join('') + opt('r', 'else', 'Somewhere else', 'Another state or city', s.r === 'else', 'find-opt--else') + '</div>';
    } else if (step === 2) {
      head = 'What level do you want?';
      help = 'Every AF age group plays at three levels. Coaches place each player where she fits.';
      body = '<div class="find-opts find-opts--lvl">' + LEVELS.map(function (l) { return opt('l', l[0], l[1], l[2], s.l === l[0]); }).join('') + '</div>';
    } else {
      head = 'What is her main position?';
      help = 'We will count how many players at her position each team has now.';
      body = '<div class="find-opts find-opts--2">' + POS.map(function (p) { return opt('p', p[0], p[1], p[4], s.p === p[0]); }).join('') + '</div>';
    }
    return '<h2 class="find-q__h" id="fndH" tabindex="-1">' + head + '</h2><p class="find-q__help">' + help + '</p>' + body;
  }

  /* ---------- results ---------- */
  function teamCard(H, t, s, reg) {
    var esc = H.esc, c = H.coachOf(t), pos = POS.filter(function (x) { return x[0] === s.p; })[0], n = t.roster.length;
    var tags = (t.reg === reg ? '<span class="tag tag--red">Near you</span>' : '') + (s.l && s.l !== 'any' && lvlScore(t, s.l) === 3 && t.lvl ? '<span class="tag tag--ink">Level match</span>' : '') + (t.lvl ? '<span class="tag">' + esc(t.lvl) + '</span>' : '');
    var stats = '<span class="find-team__st"><b>' + (n || 'TBA') + '</b>' + (n ? (n === 1 ? 'player' : 'players') : 'roster') + '</span>';
    if (pos && pos[0] !== 'any' && n) { var k = atPos(t, pos[0]); stats += '<span class="find-team__st"><b>' + k + '</b>' + (k === 1 ? pos[3] : pos[2]) + ' now</span>'; }
    var pic = t.photo ? '<span class="find-team__pic"><img src="' + t.photo.replace('.webp', '-sm.webp') + '" loading="lazy" alt=""></span>' : '<span class="find-team__pic find-team__pic--logo"><img src="img/logo.webp" loading="lazy" alt=""></span>';
    return '<a class="find-team" href="team.html?t=' + t.id + '">' + pic + '<span class="find-team__b">' + (tags ? '<span class="find-team__tags">' + tags + '</span>' : '') +
      '<span class="find-team__name">' + esc(t.name) + '</span><span class="find-team__meta">' + (c ? 'Coach <b>' + esc(c) + '</b>' : 'Coach to be posted') + ' / ' + esc(H.REG[t.reg].name) + '</span>' +
      '<span class="find-team__sts">' + stats + (n ? '' : '<span class="find-team__st find-team__st--x">Roster not posted yet</span>') + '</span>' +
      '<span class="find-team__go">Team page ' + H.I.arrow + '</span></span></a>';
  }
  function director(H, reg) {
    var r = H.REG[reg], L = H.A.leaders[0];
    if (r && r.director) return { html: H.staffRow(r.director.name, 'Regional Director, ' + r.name, r.director), name: r.director.name, phone: r.director.phone };
    return { html: H.staffRow(L.name, L.role + (r ? ', and the contact for ' + r.name : ''), L, L.photo), name: L.name, phone: L.phone };
  }
  function results(H, s, ageOverride) {
    var esc = H.esc, young = s.g === 'young', info = young ? null : ageFor(H, +s.g);
    var age = ageOverride || (young ? s.a : info.age), reg = s.r === 'else' ? '' : s.r, R = H.REG[reg];
    var list = rank(H, age, reg, s.l), inReg = list.filter(function (t) { return t.reg === reg; });
    var lvl = LEVELS.filter(function (x) { return x[0] === s.l; })[0], pos = POS.filter(function (x) { return x[0] === s.p; })[0];
    var out = {};

    /* summary */
    var big, fine;
    if (young) {
      var tc = topClass(H, age), nTeams = H.TEAMS.filter(function (t) { return t.age === age; }).length;
      big = 'American Freedom has ' + plural(nTeams, 'team', 'teams') + ' at ' + age + '.';
      fine = tc ? 'This season, AF ' + age + ' teams are mostly the class of ' + tc + ', from the grad years on their rosters.' : 'These teams have not posted grad years yet.';
    } else if (info.tot) {
      big = 'Most ' + s.g + ' grads play ' + info.age + ' on American Freedom teams.';
      fine = 'From the grad years on every AF roster: ' + info.n + ' of ' + info.tot + ' players in her class play ' + info.age + (info.alt ? ', and ' + info.altN + ' play ' + info.alt : '') + '. Rosters from past seasons are lined up to this one, since those players have moved up a year.';
    } else {
      big = 'A ' + s.g + ' grad usually plays ' + info.age + '.';
      fine = 'No AF roster lists her class yet, so this is our best guess. Her coach will confirm it.';
    }
    var ageChips = !young && info.alt ? '<div class="find-ages" role="group" aria-label="Age group"><span>Show teams for</span>' + [info.age, info.alt].map(function (a) { return '<button type="button" class="chip" data-fage="' + a + '" aria-pressed="' + (a === age) + '">' + a + '</button>'; }).join('') + '</div>' : '';
    out.sum = '<div class="find-sum__age"><span>Her age group</span><b>' + esc(age) + '</b></div><div class="find-sum__txt"><p class="find-sum__big">' + esc(big) + '</p><p class="find-sum__fine">' + esc(fine) + '</p>' +
      '<div class="find-ans">' + [young ? age + ' player' : 'Class of ' + s.g, R ? R.name : 'Somewhere else', lvl[0] === 'any' ? 'Any level' : lvl[1] + ' level', pos[0] === 'any' ? 'Any position' : pos[1]].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      ageChips + '<div class="find-sum__act"><button type="button" class="btn btn--sm" data-fgo="0">Change answers</button><button type="button" class="btn btn--sm btn--line" data-freset="1">Start over</button></div></div>';

    /* plain note about her region */
    var states = H.A.regions.map(function (r) { return r.st; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), d = director(H, reg);
    if (!reg) out.note = '<div class="find-note"><b>American Freedom teams are in ' + esc(states.slice(0, -1).join(', ') + ' and ' + states[states.length - 1]) + '.</b><span>Here are all ' + plural(list.length, 'team', 'teams') + ' at ' + esc(age) + '. If you live somewhere else, call ' + esc(d.name) + (d.phone ? ' at ' + esc(d.phone) : '') + ' about the closest team, or about starting one where you live.</span></div>';
    else if (!inReg.length) {
      var near = list.map(function (t) { return H.REG[t.reg].name; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 2);
      out.note = '<div class="find-note find-note--x"><b>There is no ' + esc(age) + ' team in ' + esc(R.name) + ' right now.</b><span>' + (list.length ? 'The closest ' + esc(age) + ' teams are in ' + esc(near.join(' and ')) + ', listed below. ' : '') + 'Call ' + esc(d.name) + (d.phone ? ' at ' + esc(d.phone) : '') + ' to ask about a spot near you.</span></div>';
    } else out.note = '';
    out.head = !list.length ? 'No ' + age + ' teams yet' : reg && inReg.length ? 'Best matches for her' : reg ? 'Closest ' + age + ' teams' : 'All teams at ' + age;
    var first = Math.max(4, Math.min(inReg.length, 6));
    out.list = list.length ? list.slice(0, first).map(function (t) { return teamCard(H, t, s, reg); }).join('') : '<div class="empty"><h3>No ' + esc(age) + ' teams listed</h3><p>Call the director below. New teams start when enough families ask.</p></div>';
    out.more = list.length > first ? '<button type="button" class="btn find-morebtn" data-fmore="1">Show all ' + plural(list.length, 'team', 'teams') + ' at ' + age + ' ' + H.I.arrow + '</button><div class="find-teams find-teams--more" id="fndMoreList" hidden>' + list.slice(first).map(function (t) { return teamCard(H, t, s, reg); }).join('') + '</div>' : '';

    /* tryout */
    var e = tryout(), tryHtml;
    if (e) {
      var p = e.date.split('-'), rows = herRows(e, age, s.p), fine2;
      fine2 = rows.length ? 'Her rows are marked. ' : age + ' is not on this tryout. Call ' + (X.DAVID ? X.DAVID.name + ' at ' + X.DAVID.phone : d.name) + ' about ' + age + ' tryouts. ';
      if (reg && reg !== 'dfw') fine2 += 'This tryout is near Dallas. For tryouts in ' + R.name + ', call ' + d.name + (d.phone ? ' at ' + d.phone : '') + '.';
      if (!reg) fine2 += 'This tryout is near Dallas. Outside Texas, ask ' + d.name + ' about tryouts near you.';
      tryHtml = '<div class="find-try"><div class="find-try__top"><div class="ev__date"><i>' + MONS[+p[1] - 1] + '</i><b>' + (+p[2]) + '</b></div><div><p class="find-try__k">Next tryout / ' + esc(e.day) + '</p><h3>' + esc(e.name) + '</h3><p class="find-try__pl">' + esc(e.place) + ', ' + esc(e.addr) + '</p></div></div>' +
        '<div class="find-try__rows">' + e.blocks.map(function (b, i) { var on = rows.indexOf(i) > -1; return '<div' + (on ? ' class="is-her"' : '') + '><b>' + (on ? '<span class="find-try__her">Her</span>' : '') + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div>'; }).join('') + '</div>' +
        '<p class="find-try__fine">' + esc(fine2) + '</p><div class="find-try__act"><a class="btn btn--red" href="tryouts.html#signup">Sign up for tryouts ' + H.I.arrow + '</a><a class="btn btn--sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.place + ' ' + e.addr) + '">Directions</a></div></div>';
    } else {
      tryHtml = '<div class="find-try"><h3>Next tryout dates coming soon</h3><p class="find-try__fine">Sign up and the club will text you the dates.</p><div class="find-try__act"><a class="btn btn--red" href="tryouts.html#signup">Tryout sign up ' + H.I.arrow + '</a></div></div>';
    }
    out.tryout = tryHtml;
    out.who = '<h3 class="find-h3">Who to call</h3><div class="staff find-staff">' + d.html + '</div>';
    out.answers = [young ? age + ' player' : 'Class of ' + s.g + ' (' + age + ')', R ? R.name : 'Somewhere else', lvl[0] === 'any' ? 'Any level' : lvl[1] + ' level', pos[0] === 'any' ? 'Any position' : pos[1]].join(', ');
    out.teams = list.slice(0, 6).map(function (t) { return t.name + (H.coachOf(t) ? ' (Coach ' + H.coachOf(t) + ')' : ''); }).join('; ');
    return out;
  }

  /* ---------- page ---------- */
  X.pages.find = function (H) {
    return H.pageHead('Find your <span class="wm">team</span>', 'Four quick questions. We match her to real American Freedom teams from the club\'s own rosters, then show you the next tryout.') +
      '<section class="sec sec--tight find-sec"><div class="wrap">' +
      '<div class="find-box" id="fndBox"><div class="find-box__pic" aria-hidden="true"><img src="' + H.ph('f1673560462664335') + '" loading="lazy" alt=""><span class="find-box__cap">' + H.TEAMS.length + ' teams / ' + H.A.regions.length + ' regions / 8U to 18U</span></div>' +
      '<div class="find-box__q"><div class="find-top"><button type="button" class="find-back" id="fndBack">' + H.I.back + '<span>Back</span></button><span class="find-step" id="fndStep">Question 1 of 4</span></div>' +
      '<div class="find-prog" id="fndProg" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="find-q" id="fndQs"></div></div></div>' +

      '<div class="find-res" id="fndRes" hidden>' +
      '<div class="find-sum" id="fndSum"></div><div id="fndNote"></div>' +
      '<h2 class="grouphead find-head" id="fndHead">Best matches</h2><div class="find-teams" id="fndList"></div><div id="fndMore"></div>' +
      '<div class="find-low"><div id="fndTry"></div><div class="find-low__side"><div id="fndWho"></div>' +
      '<div class="blk blk--ink find-send"><div class="blk__top"><h2>Send me this list</h2>' + H.sample() + '</div><p class="find-send__p">Get these teams, their coaches and the tryout details by email, ready for when you call.</p>' +
      '<form class="form" data-sample data-kind="Find my team" novalidate><input type="hidden" id="fndA" data-label="Her answers" value=""><input type="hidden" id="fndT" data-label="Teams" value="">' +
      H.field('fndN', 'Parent name', 'text', 1, ' autocomplete="name"') + '<div class="two">' + H.field('fndE', 'Email', 'email', 1, ' autocomplete="email"') + H.field('fndP', 'Phone', 'tel', 0, ' autocomplete="tel"') + '</div>' +
      '<div><button class="btn btn--red" type="submit">Send me this list</button></div>' + H.okMsg() + '</form></div></div></div>' +
      '<p class="note">Teams, coaches and roster counts come from what each team has posted on the current American Freedom site. Coaches place every player after tryouts, so a level is never a promise.</p>' +
      '</div></div></section>';
  };

  X.init.find = function (H) {
    var s = readState(H), step = firstGap(s), young = s.g === 'young', ageOv = '';
    var box = document.getElementById('fndBox'), res = document.getElementById('fndRes'), qs = document.getElementById('fndQs');
    var back = document.getElementById('fndBack'), stepEl = document.getElementById('fndStep'), prog = document.getElementById('fndProg').children;
    function q(id) { return document.getElementById(id); }
    function inView(el) { var r = el.getBoundingClientRect(); if (r.top < 70 || r.top > window.innerHeight * 0.6) el.scrollIntoView({ block: 'start' }); }

    function draw(focus) {
      writeState(s);
      if (step >= 4) {
        box.hidden = true; res.hidden = false;
        var o = results(H, s, ageOv);
        q('fndSum').innerHTML = o.sum; q('fndNote').innerHTML = o.note; q('fndHead').textContent = o.head;
        q('fndList').innerHTML = o.list; q('fndMore').innerHTML = o.more; q('fndTry').innerHTML = o.tryout; q('fndWho').innerHTML = o.who;
        q('fndA').value = o.answers; q('fndT').value = o.teams;
        if (focus) { inView(res); }
        return;
      }
      box.hidden = false; res.hidden = true;
      qs.innerHTML = screen(H, step, s, young && step === 0);
      stepEl.textContent = 'Question ' + (step + 1) + ' of 4';
      back.hidden = step === 0 && !young;
      for (var i = 0; i < prog.length; i++) prog[i].className = i < step ? 'is-done' : i === step ? 'is-on' : '';
      if (focus) { inView(box); var h = q('fndH'); if (h) h.focus({ preventScroll: true }); }
    }

    /* every answer moves one screen forward; earlier answers stay marked, so "Change answers" is a quick walk through */
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-fk]');
      if (o && box.contains(o)) {
        var k = o.dataset.fk, v = o.dataset.fv;
        if (k === 'g') { s.g = v; s.a = ''; young = false; } else s[k] = v;
        ageOv = ''; step = Math.min(4, step + 1);
        draw(true); return;
      }
      if (e.target.closest('[data-fyoung]')) { young = true; s.g = 'young'; draw(true); return; }
      if (e.target.closest('#fndBack')) {
        if (step === 0 && young) { young = false; if (!s.a) s.g = ''; }
        else { step = Math.max(0, step - 1); young = step === 0 && s.g === 'young'; }
        draw(true); return;
      }
      if (e.target.closest('[data-fgo]')) { step = 0; young = s.g === 'young'; draw(true); return; }
      if (e.target.closest('[data-freset]')) { s = { g: '', a: '', r: '', l: '', p: '' }; young = false; ageOv = ''; step = 0; draw(true); return; }
      var ag = e.target.closest('[data-fage]');
      if (ag) { ageOv = ag.dataset.fage; draw(false); return; }
      var mb = e.target.closest('[data-fmore]');
      if (mb) { var l = q('fndMoreList'); l.hidden = false; mb.hidden = true; var f = l.querySelector('a'); if (f) f.focus({ preventScroll: true }); }
    });
    draw(false);
  };

  /* ---------- home page block: the first question, inline ---------- */
  X.blocks.findTeaser = function (H) {
    return '<section class="sec sec--tight find-tz-sec"><div class="wrap"><div class="find-tz">' +
      '<div class="find-tz__head"><p class="kicker">New to American Freedom?</p><h2 class="disp">Find her <span class="wm">team.</span></h2><p>Four quick questions, then real AF teams near you, the coach to call and the next tryout.</p></div>' +
      '<div class="find-tz__q"><p class="find-tz__step"><span>Question 1 of 4</span><i aria-hidden="true"><b></b><b></b><b></b><b></b></i></p><h3>What year does she graduate high school?</h3><div class="find-tz__opts">' +
      gradYears().map(function (y) { return '<a href="find.html?g=' + y + '"><b>' + y + '</b><span>' + gradeOf(y) + '</span></a>'; }).join('') + '</div>' +
      '<a class="find-tz__young" href="find.html?g=young">Younger, or not sure of her grad year ' + H.I.arrow + '</a></div>' +
      '</div></div></section>';
  };
})();

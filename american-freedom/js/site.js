/* American Freedom sample: one script renders every page from js/data.js (teams, rosters, schedules, commitments)
   and js/content.js (the club's own words). No framework, no timers, nothing loops. */
(function () {
  'use strict';
  var A = window.AF, D = window.AF_DATA;
  var page = document.body.dataset.page;
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);

  /* storage that still works when the browser blocks it */
  var mem = {};
  function sget(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function ph(id, sm) { return 'img/ph/' + id + (sm ? '-sm' : '') + '.webp'; }
  function shot(id, alt, sm) { return '<figure class="shot"><img src="' + ph(id, sm) + '" loading="lazy" alt="' + (alt || '') + '"></figure>'; }
  var MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var REGPIC = { dfw: 'img/teams/16u-af-national-sm.webp', etx: 'img/teams/10u-af-etx-rakowska-sm.webp', htx: 'img/teams/14u-af-htx-national-sm.webp', wtx: 'img/teams/18u-af-wtx-sm.webp', co: 'img/teams/16u-af-co-gold-sm.webp', stl: 'img/teams/14u-af-stl-2k10-sm.webp', ctx: 'img/ph/11134-sm.webp', texoma: 'img/ph/8161-sm.webp', lv: 'img/ph/12764-sm.webp' };
  var GALLERY = ['f1673561539330894', 'f1673560462664335', 'f2634007719952933', 6299, 'f1673562479330800', 'f1673563192664062', 'f1673561972664184', 12764, 'f1673559425997772', 'f1673559809331067', 'f1673560369331011', 'f1673560542664327', 'f1673560759330972', 'f1673561022664279', 'f1673561692664212', 'f1673562385997476', 'f1673562679330780', 'f1673562919330756', 'f1673563035997411', 'f3728700193817008', 'f4996056650414683', 'f4996056663748015', 'f2555154927838213', 'f1307746304299935', 'f1325288622545703', 'f1696907848717110', 'f1696907882050440', 'f1536011804806716', 'f1549363303471566', 'f1150935146647719', 6308, 13458, 11937, 8536, 6300, 6305, 11146, 8534, 12907, 6425, 11134, 8531, 12209, 7212, 8530, 13072, 6307, 11345, 8535, 12665, 9721, 7743, 11933, 8161, 7737, 9959, 11389, 8533, 12794, 10096, 7746, 6417, 9722, 8178, 8865, 12163, 9704, 6301, 13436, 10801, 11048, 13634, 6313];
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }

  /* ---------- data ---------- */
  /* the club's posted schedules use dashes: show date ranges with "to" and other dashes as commas */
  var DASH = /\s*[-–—]+\s*/;
  D.teams.forEach(function (t) { t.events.forEach(function (e) {
    var r = String(e[0] || '').replace(/(^|[^\d])0(\d)/g, '$1$2').split(DASH); /* 06/05 reads as 6/5, like the rest */
    /* some posted schedules put the wrong picture next to an event: never show the AF Premier badge or the Triple Crown logo on someone else's event */
    if (e[4] === 'af-premier-circle-logo' && !/american freedom|\bAF\b/i.test(e[1])) e[4] = '';
    if (/^triple-crown/.test(e[4] || '') && !/triple crown|\bTCS?\b/i.test(e[1])) e[4] = '';
    if (r.length === 2 && /\d/.test(r[0]) && /\d/.test(r[1])) e[0] = r[0] === r[1] ? r[0] : r[0] + ' to ' + r[1];
    e[1] = String(e[1] || '').replace(/\s+[-–—]+\s+/g, ', ');
    e[2] = String(e[2] || '').replace(/\s+[-–—]+\s+/g, ', ');
  }); });
  (D.commits || []).forEach(function (c) { c[2] = String(c[2] || '').replace(/\s+[-–—]+\s+/g, ' '); });
  var AGES =['18U', '16U', '14U', '12U', '10U', '9U', '8U'];
  var RECRUIT_AGES = ['18U', '16U', '14U']; /* only these ages get a page on the college coach board */
  var FIRST_CLASS = 2027;
  var TEAMS = D.teams, REG = {}, TBY = {}, PLAYERS = [], PBY = {};
  A.regions.forEach(function (r) { REG[r.id] = r; r.teams = []; });
  TEAMS.forEach(function (t) {
    TBY[t.id] = t; REG[t.reg].teams.push(t);
    t.board = RECRUIT_AGES.indexOf(t.age) > -1;
    /* two teams typed their roster in all caps: show those like every other team (a team-wide check, so initials like KP stay as typed) */
    var caps = t.roster.filter(function (p) { return p.l && /[A-Z]{2}/.test(p.l) && p.l === p.l.toUpperCase(); }).length > t.roster.length / 2;
    var expClass = 2045 - parseInt(t.age, 10); /* the class a player of this age group graduates with in the 2027 season */
    t.roster.forEach(function (p, i) {
      ['f', 'l', 'home', 'hs'].forEach(function (k) {
        var v = p[k]; if (!v || !/[A-Z]{2}/.test(v) || v !== v.toUpperCase() || (!caps && (k === 'f' || k === 'l'))) return;
        p[k] = v.toLowerCase().replace(/(^|[\s'\-\/(.])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }).replace(/\bMc([a-z])/g, function (m, c) { return 'Mc' + c.toUpperCase(); });
      });
      ['home', 'hs', 'pos'].forEach(function (k) { if (p[k]) p[k] = String(p[k]).replace(/\s+,/g, ',').replace(/,\s*([A-Za-z]{2})$/, function (m, s) { return ', ' + s.toUpperCase(); }); });
      /* a few rosters list a number in the class column that cannot be a graduation year (a 10U "Class of 2026"): leave it blank instead */
      if (+p.grad && Math.abs(+p.grad - expClass) > 4) p.grad = '';
      p.name =((p.f || '') + ' ' + (p.l || '')).replace(/\s+/g, ' ').trim();
      p.team = t.id;
      var id = t.id + '--' + slug(p.name); if (PBY[id]) id += '-' + i;
      p.id = id; PBY[id] = p;
      var s = p.pos || '';
      p.groups = [];
      if (/(^|[^a-z])(p|rhp|lhp)([^a-z]|$)|pitch/i.test(s)) p.groups.push('P');
      if (/(^|[^a-z])c([^a-z]|$)|catch/i.test(s)) p.groups.push('C');
      if (/1b|2b|3b|ss|(^|[^a-z])(mi|mif|if|ci)([^a-z]|$)|1st|2nd|3rd|short|infield|middle/i.test(s)) p.groups.push('IF');
      if (/of|outfield|(^|[^a-z])(cf|lf|rf)([^a-z]|$)/i.test(s)) p.groups.push('OF');
      if (/ut/i.test(s)) p.groups.push('UTL');
      p.board = t.board && !(+p.grad && +p.grad < FIRST_CLASS); /* classes that already graduated stay on the team page only */
      if (p.board) PLAYERS.push(p);
    });
  });
  var FACES = window.AF_FACES || {}, WALL = window.AF_WALL || [];
  function colKey(n) { return String(n).toLowerCase().replace(/\buniv\.?(?=\s|$)/g, 'university').replace(/^ut[- ]/, 'university of texas-').replace(/\bat\b/g, '-').replace(/\bthe\b/g, '').replace(/[^a-z]/g, ''); }
  function pipeline() {
    var m = {};
    COMMITS.forEach(function (c) { var k = colKey(c[2]); if (!k) return; if (!m[k]) m[k] = { key: k, n: 0, names: {}, div: c[3] }; m[k].n++; m[k].names[c[2]] = (m[k].names[c[2]] || 0) + 1; if (!m[k].div && c[3]) m[k].div = c[3]; });
    return Object.keys(m).map(function (k) { var x = m[k]; x.name = Object.keys(x.names).sort(function (a, b) { return x.names[b] - x.names[a]; })[0].replace(/\bUniv\.?(?=\s|$)/g, 'University').replace(/\s*-\s*/g, ' ').replace(/[.\s]+$/, ''); return x; }).filter(function (x) { return x.n >= 3; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 15);
  }
  function divTag(k) { return k ? '<span class="tag' + (k === 'D1' ? ' tag--ink' : '') + '">' + (k.charAt(0) === 'D' ? 'Div. ' + ['I', 'II', 'III'][+k.charAt(1) - 1] : k) + '</span>' : ''; }
  function wall(n, cls) { return '<div class="wall ' + (cls || '') + '">' + WALL.slice(0, n || WALL.length).map(function (w) { return '<figure><img src="img/alum/p-' + w[0] + '.webp" loading="lazy" alt="' + esc(w[1]) + '"><figcaption><b>' + esc(w[1]) + '</b><span>' + esc(w[2]) + '</span><i>' + divTag(w[3]) + (w[4] ? '<span class="tag">' + w[4] + '</span>' : '') + '</i></figcaption></figure>'; }).join('') + '</div>'; }
  function avatar(name) { var f = FACES[name]; return f ? '<img class="cm__av" src="img/alum/' + f + '.webp" loading="lazy" alt="' + esc(name) + '">' : '<span class="cm__av" aria-hidden="true">' + ini(name) + '</span>'; }
  /* everyone with a role: coaches, regional directors, national directors, instructors */
  var PEOPLE = {};
  function person(name) { var k = slug(name); if (!PEOPLE[k]) PEOPLE[k] = { id: k, name: name, roles: [], teams: [], bio: [] }; return PEOPLE[k]; }
  TEAMS.forEach(function (t) { t.staff.forEach(function (st) { var p = person(st[0]); p.teams.push([t, st[1]]); var c = A.coachContact[st[0]]; if (c) { p.phone = p.phone || c.phone; p.email = p.email || c.email; } }); });
  A.regions.forEach(function (r) { if (r.director) { var p = person(r.director.name); p.roles.push('Regional Director, ' + r.name); p.region = r; p.phone = r.director.phone || p.phone; p.email = r.director.email || p.email; } });
  A.instructors.forEach(function (x, i) { var p = person(x.name); p.roles.push(x.role); p.photo = x.photo; p.phone = p.phone || x.phone; p.bio = [x.lead].concat(x.more); p.instructor = i; });
  (window.AF_NEWCOACH || []).forEach(function (x) { var p = person(x.name); p.roles.push('Head Coach, ' + x.team); p.photo = x.photo; p.isNew = true; });
  A.leaders.forEach(function (l) { var p = person(l.name); p.roles.unshift(l.role); p.photo = l.photo || p.photo; p.phone = l.phone || p.phone; p.email = l.email || p.email; });
  (function () { var kb = person('Kevin Blaskowski'); kb.bio = [A.director.lead].concat(A.director.more); kb.facts = A.director.facts; kb.big = 'img/staff/blaskowski.webp'; })();
  function coachOf(t) { return t.staff.length ? t.staff[0][0] : ''; }
  function shortlist() { return sget('af_list', []).filter(function (id) { return PBY[id]; }); }
  var COMMITS = D.commits; /* [year, name, college, division, team] */
  var DIVN = { D1: 'NCAA Div. I', D2: 'NCAA Div. II', D3: 'NCAA Div. III', NAIA: 'NAIA', NJCAA: 'NJCAA', '': 'College' };
  var STATES = A.regions.map(function (r) { return r.st; }).filter(function (s, i, a) { return a.indexOf(s) === i; });

  /* ---------- icons ---------- */
  var I = {
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    find: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.4 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z"/></svg>'
  };

  /* ---------- chrome ---------- */
  var NAV = [
    ['index.html', 'Home', 'home'], ['teams.html', 'Teams', 'teams'], ['players.html', 'Players', 'players'], ['recruiting.html', 'Recruiting', 'recruiting'],
    ['training.html', 'Training', 'training'], ['tryouts.html', 'Tryouts', 'tryouts'], ['store.html', 'Store', 'store'], ['about.html', 'About', 'about']
  ];
  var here = { team: 'teams', player: 'players', leadership: 'about', coach: 'about', doc: 'join', facility: 'training', camps: 'training', commits: 'recruiting', showcases: 'recruiting', parents: 'about', posts: 'training', profile: 'players', combine: 'training', scores: 'teams', host: 'teams', calendar: 'teams', sponsor: 'about', tour: 'about', stats: 'teams', textin: 'teams', family: 'players', find: 'teams', roadmap: 'recruiting', practice: 'training', fundraise: 'about' }[page] || page;
  var FOOT = [
    ['The club', [['about.html', 'About'], ['leadership.html', 'Leadership'], ['coaches.html', 'Coaches by region'], ['teams.html', 'Teams'], ['schedule.html', 'Team schedules'], ['scores.html', 'Weekend results'], ['textin.html', 'Text in a box score'], ['stats.html', 'Season stats'], ['calendar.html', 'Club calendar'], ['host.html', 'AF tournaments'], ['photos.html', 'Photos'], ['news.html', 'News'], ['fundraise.html', 'Team fundraisers'], ['sponsor.html', 'Sponsor the club'], ['office.html', 'Director\'s office']]],
    ['Players', [['family.html', 'Family hub'], ['find.html', 'Find your team'], ['tryouts.html', 'Tryouts'], ['parents.html', 'Parents'], ['my-profile.html', 'Build her profile'], ['roadmap.html', 'Recruiting road map'], ['players.html', 'Player board'], ['showcases.html', 'Showcase finder'], ['commits.html', 'College commitments'], ['join.html', 'Join us'], ['doc.html?d=handbook', 'Handbook'], ['app.html', 'AF app'], ['contact.html', 'Contact']]],
    ['Training and gear', [['facility.html', 'Facility'], ['training.html', 'Instructors and training'], ['camps.html', 'Camps and clinics'], ['combine.html', 'Combine results'], ['practice.html', 'Coach practice planner'], ['store.html', 'Team store'], ['partners.html', 'Partners'], ['posts.html', 'Post studio']]]
  ];
  var SOC = [[A.club.instagram, 'Instagram', 'ig', '@afsoftball'], [A.club.facebook, 'Facebook', 'fb', 'American Freedom Softball'], [A.club.twitter, 'X', 'x', '@AFSball']];
  var SICON = {
    ig: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none"/></svg>',
    fb: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.3l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>'
  };
  function socBtns(cls) { return '<div class="' + cls + '">' + SOC.map(function (x) { return '<a href="' + x[0] + '" target="_blank" rel="noopener" aria-label="American Freedom on ' + x[1] + '">' + SICON[x[2]] + '<span>' + x[1] + '</span></a>'; }).join('') + '</div>'; }
  /* real partners and sponsors, logos taken from the footer and partners page of the club's current site */
  var SPONS = [['ipc', 'INPOWERiQ Performance Center'], ['3n2', '3N2 Team Clutch'], ['oakley', 'Oakley'], ['lizardskins', 'Lizard Skins'], ['bownet', 'Bownet'], ['rapsodo', 'Rapsodo'], ['sportsrecruits', 'Sports Recruits'], ['agl', 'Athletes Go Live']];
  function sponsorStrip() {
    return '<section class="spons-strip" aria-label="Partners and sponsors"><div class="wrap spons-strip__in"><span class="spons-strip__lab">Partners</span><div class="spons-strip__row">' +
      SPONS.concat([['alliance', 'Alliance Fastpitch'], ['tfl', 'Texas Fastpitch League']]).map(function (x) { return '<a href="partners.html" title="' + x[1] + '"><img src="img/spon/' + x[0] + '.webp" loading="lazy" alt="' + x[1] + '"></a>'; }).join('') +
      '</div><a class="spons-strip__cta" href="sponsor.html">Become a sponsor</a></div></section>';
  }

  function flink(n) { return '<a href="' + n[0] + '"' + (n[2] ? ' target="_blank" rel="noopener"' : '') + '>' + n[1] + '</a>'; }
  function header() {
    var links = NAV.slice(1).map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === here ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    var sheetList = NAV.concat([['parents.html', 'Parents', 'parents'], ['showcases.html', 'Showcase finder', 'showcases'], ['commits.html', 'Commits', 'commits'], ['photos.html', 'Photos', 'photos'], ['camps.html', 'Camps and clinics', 'camps'], ['join.html', 'Join us', 'join'], ['coaches.html', 'Coaches', 'coaches'], ['schedule.html', 'Schedules', 'schedule'], ['contact.html', 'Contact', 'contact']]), sheetHrefs = sheetList.map(function (n) { return n[0]; });
    var sheet = sheetList.map(function (n, i) { return '<a class="sheet__link" href="' + n[0] + '"' + (n[2] === here ? ' aria-current="page"' : '') + '><span>' + ('0' + (i + 1)).slice(-2) + '</span>' + n[1] + '</a>'; }).join('');
    var logo = '<img src="img/logo.webp" width="300" height="348" alt="">';
    return '<a class="skip" href="#main">Skip to content</a>' +
      (function () { var b = X.bar && X.bar(); return b ? '<a class="bar" href="' + b[1] + '">' + esc(b[0]) + ' ' + I.arrow + '</a>' : '<a class="bar" href="app.html">Registration, payments and team stores are in the AF app ' + I.arrow + '</a>'; })() +
      '<header class="top"><div class="wrap top__in">' +
      '<a class="top__logo" href="index.html" aria-label="American Freedom home">' + logo + '<span>American<i>Freedom</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + links + '<button type="button" class="more__btn" id="moreBtn" aria-expanded="false" aria-controls="morePanel">More <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav>' +
      '<div class="more__panel" id="morePanel" hidden>' + FOOT.map(function (g) { return '<div class="more__col"><b>' + g[0] + '</b>' + g[1].map(flink).join('') + '</div>'; }).join('') + '<p class="more__foot"><a href="tour.html">Tour everything this site does ' + I.arrow + '</a></p></div>' +
      '<div class="top__act"><button class="top__find" id="findOpen" type="button" aria-label="Search the site">' + I.find + '</button><a class="btn btn--sm btn--ink" href="join.html">Join us</a>' +
      '<button class="menu-btn" id="menuOpen" aria-haspopup="dialog" aria-controls="sheet">Menu</button></div>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu"><div class="sheet__top">' + logo +
      '<button class="menu-btn" id="menuClose">Close</button></div><div class="sheet__links">' + sheet + '</div>' +
      '<div class="sheet__more"><b>More</b><div>' + FOOT.reduce(function (a, g) { return a.concat(g[1]); }, []).filter(function (n) { return sheetHrefs.indexOf(n[0]) < 0; }).map(flink).join('') + '</div></div>' +
      socBtns('sheet__soc') + '</div>' +
      '<dialog class="find" id="findDlg" aria-label="Search"><div class="find__bar"><input id="findQ" type="search" placeholder="Search teams, players, coaches" autocomplete="off" aria-label="Search the site"><button type="button" id="findX">Close</button></div><div id="findR" class="find__r"></div></dialog>';
  }
  var FOOTQ = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['scores.html', 'Results'], ['recruiting.html', 'Recruiting'], ['training.html', 'Training'], ['store.html', 'Store'], ['contact.html', 'Contact'], ['tour.html', 'Site tour']];
  function footer() {
    return sponsorStrip() + '<footer class="foot"><span class="stripes" aria-hidden="true"></span><div class="foot__body"><div class="wrap foot__mini">' +
      '<a class="foot__logo" href="index.html" aria-label="American Freedom home"><img src="img/logo.webp" width="300" height="348" alt=""><span>American<i>Freedom</i></span></a>' +
      '<nav class="foot__q" aria-label="Footer">' + FOOTQ.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="foot__icons">' + SOC.map(function (x) { return '<a href="' + x[0] + '" target="_blank" rel="noopener" aria-label="American Freedom on ' + x[1] + '">' + SICON[x[2]] + '</a>'; }).join('') + '</div></div>' +
      '<div class="wrap foot__fine"><span>Travel softball, ' + esc(A.club.ages) + ', since ' + A.club.founded + '</span><span>Sample site by Main Line Web Design</span></div></div></footer>';
  }

  function pageHead(title, sub, crumb, extra) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<a class="crumb" href="' + crumb[0] + '">' + I.back + esc(crumb[1]) + '</a>' : '') +
      '<h1 class="disp">' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + (extra || '') + '</div></section>';
  }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function paras(a) { return a.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }

  /* ---------- shared pieces ---------- */
  function teamRow(t) {
    var c = coachOf(t), nm = t.name.replace(/^\d+U\s+/, '');
    return '<a class="trow" href="team.html?t=' + t.id + '" aria-label="' + esc(t.name) + '">' +
      '<span class="trow__age" aria-hidden="true">' + t.age.replace('U', '') + '<i>U</i></span>' +
      '<span class="trow__txt"><span class="trow__name">' + esc(nm) + '</span>' +
      '<span class="trow__coach">' + (c ? 'Coach <b>' + esc(c) + '</b> / ' : '') + esc(REG[t.reg].name) + (t.roster.length ? ' / ' + t.roster.length + ' players' : '') + '</span></span>' +
      (t.photo ? '<span class="trow__pic"><img src="' + t.photo.replace('.webp', '-sm.webp') + '" loading="lazy" alt=""></span>' : '<span class="trow__pic trow__pic--logo"><img src="img/' + (BADGE[t.lvl] && BADGE_AGE[t.lvl] === t.age ? BADGE[t.lvl] : 'logo') + '.webp" loading="lazy" alt=""></span>') + '</a>';
  }
  var BADGE = { National: 'badge-national', Platinum: 'badge-platinum', Premier: 'badge-premier' };
  var BADGE_AGE = { National: '18U', Platinum: '14U', Premier: '14U' }; /* the age is printed on each badge */
  function starBtn(p) {
    var on = shortlist().indexOf(p.id) > -1;
    return '<button type="button" class="star" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Save ') + esc(p.name) + (on ? ' from my list' : ' to my list') + '">' + I.star + '</button>';
  }
  function playerRow(p) {
    var t = TBY[p.team];
    return '<div class="prow"><span class="prow__n" aria-hidden="true">' + esc(p.n || '') + '</span><a href="player.html?p=' + p.id + '" style="text-decoration:none;min-width:0">' +
      '<span class="prow__name">' + esc(p.name) + '</span>' +
      '<span class="prow__meta">' + (p.pos ? '<b>' + esc(p.pos) + '</b>' : '') + (p.grad ? '<span>Class of ' + esc(p.grad) + '</span>' : '') + '<span>' + esc(t.name) + '</span></span>' +
      (p.commit ? '<span class="prow__commit">Committed: ' + esc(p.commit) + '</span>' : '') + '</a>' + starBtn(p) + '</div>';
  }
  function staffRow(name, role, c, photo) {
    c = c || {}; var pp = PEOPLE[slug(name)]; photo = photo || (pp && pp.photo);
    var name2 = pp ? '<a href="coach.html?c=' + pp.id + '" style="text-decoration:none">' + esc(name) + '</a>' : esc(name);
    return '<div class="st">' + (photo ? '<img src="' + photo + '" loading="lazy" alt="' + esc(name) + '">' : '<span class="st__ph" aria-hidden="true">' + ini(name) + '</span>') +
      '<div><b>' + name2 + '</b><span>' + esc(role) + '</span>' + (pp ? '<a class="st__more" href="coach.html?c=' + pp.id + '">View profile</a>' : '') +
      (c.phone || c.email ? '<div class="st__c">' + (c.phone ? '<a href="tel:' + c.phone.replace(/\D/g, '') + '">' + c.phone + '</a>' : '') + (c.email ? '<a href="mailto:' + c.email + '">' + c.email + '</a>' : '') + '</div>' : '') + '</div></div>';
  }
  function eventRow(e) {
    var place = e[2] === 'Location' ? '' : e[2];
    var date = e[5] ? '<div class="ev__date"><i>' + MON[e[5]] + '</i><b>' + e[6] + '</b></div>' : '<div class="ev__date ev__date--raw">' + esc(e[0]) + '</div>';
    return '<div class="ev">' + date + '<div>' + (e[5] ? '<div class="ev__when">' + esc(e[0]) + (e[3] ? ' / ' + esc(e[3]) : '') + '</div>' : '') + '<h3>' + esc(e[1]) + '</h3>' +
      (place ? '<div class="ev__place">' + esc(place) + ' / <a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place) + '" target="_blank" rel="noopener">Map</a></div>' : '') + '</div>' +
      (e[4] ? '<img class="ev__logo" src="img/ev/' + e[4] + '.webp" loading="lazy" alt="">' : '') + '</div>';
  }
  function levels() {
    return '<div class="season">' + A.levels.map(function (s) { return '<div class="season__row"><span class="season__n" aria-hidden="true">' + s.n + '</span><div><h3>' + esc(s.name) + '</h3><div class="season__when">' + esc(s.when) + '</div></div><p>' + esc(s.text) + '</p></div>'; }).join('') + '</div>';
  }
  function field(id, label, type, req, extra) {
    return '<div class="fld"><label for="' + id + '">' + label + '</label>' + (type === 'textarea' ? '<textarea id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '></textarea>' :
      '<input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (extra || '') + '>') + '</div>';
  }
  function select(id, label, opts) {
    return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>';
  }
  function okMsg() { return '<p class="form__ok" role="status">Thanks. This is a sample site, so nothing was sent. On the real site this goes straight to the right person at American Freedom.</p>'; }
  function joinCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><p class="kicker">Players, coaches and teams</p><h2 class="disp">Join American Freedom.</h2>' +
      '<p>We are always looking to add quality players, coaches and teams. Tell us who you are and the right person will reach out.</p>' +
      '<a class="btn" href="join.html">Join us ' + I.arrow + '</a></div>' +
      '<figure class="cta__pic"><img src="img/clinic.webp" width="1024" height="769" loading="lazy" alt="Players from many teams at an American Freedom clinic"></figure></div></section>';
  }
  function regTile(r, href, on) {
    var pic = REGPIC[r.id];
    return '<a class="reg" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '><span class="reg__pic"><img src="' + pic + '" loading="lazy" alt=""></span>' +
      '<span class="reg__txt"><span class="reg__st">' + esc(r.st === r.name ? 'Region' : r.st) + '</span><b>' + esc(r.name) + '</b><span>' + r.teams.length + (r.teams.length === 1 ? ' team' : ' teams') + '</span></span></a>';
  }
  function regionTiles(cur, base) {
    return '<div class="regs">' + A.regions.map(function (r) { return regTile(r, base + (cur === r.id ? '' : '?r=' + r.id) + (base === 'schedule.html' ? '#sl' : ''), cur === r.id); }).join('') + '</div>';
  }
  function pcard(pic, tag, title, text, list, btn) {
    return '<div class="pcard"><div class="pcard__pic"><img src="' + pic + '" loading="lazy" alt="">' + (tag ? '<span class="tag tag--red">' + esc(tag) + '</span>' : '') + '</div><div class="pcard__b"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      (list ? '<ul>' + list.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '') + (btn || '') + '</div></div>';
  }
  var PROGPIC = { 'private': ph(6308), camps: 'img/clinic.webp', clinics: ph(6301), rentals: ph(6417) };

  /* ---------- pages ---------- */
  var P = {};

  var DOORS = [
    ['Parents', 'Her schedule, her coach, last weekend\'s results and paperwork, all in one place.', 'f1673560462664335', [['family.html', 'Family hub'], ['tryouts.html', 'Tryouts'], ['parents.html', 'Fees and questions']]],
    ['Players', 'Your recruiting page, your numbers and your road to college.', 6308, [['my-profile.html', 'Build my profile'], ['roadmap.html', 'Road map'], ['combine.html', 'Combine']]],
    ['College coaches', 'Every AF player by class and position, and where to see her play.', 'f1673562479330800', [['players.html', 'Player board'], ['showcases.html', 'Showcase finder'], ['stats.html', 'Stats']]],
    ['Coaches', 'Practice plans, game day posts and box scores by text.', 12764, [['practice.html', 'Coach hub'], ['posts.html', 'Post studio'], ['textin.html', 'Text in scores']]]
  ];
  var MORE = [
    ['training.html', 'Lessons and training', 'Hitting, pitching and catching instructors', ph(6308, 1)],
    ['camps.html', 'Camps and clinics', 'In front of 20 to 30 college coaches a year', 'img/clinic.webp'],
    ['facility.html', 'INPOWERiQ', 'The club\'s home in McKinney', 'img/facility.webp'],
    ['host.html', 'AF tournaments', 'The club\'s own invites and exposure events', ph('f1307746304299935', 1)],
    ['combine.html', 'Combine', 'Exit velo, speed and power, tested', ph(6417, 1)],
    ['fundraise.html', 'Team fundraisers', 'Help a team get to nationals', ph('f1673563192664062', 1)],
    ['store.html', 'Team store', 'Hoodies, tees, hats and bags', 'img/store/hoodie.webp'],
    ['photos.html', 'Photos', '73 photos from AF teams', ph('f2634007719952933', 1)]
  ];
  P.home = function () {
    var latest = COMMITS.slice(0, 6);
    return '<section class="hero"><div class="wrap hero__in"><div class="hero__txt">' +
      '<p class="kicker">Travel softball / ' + esc(A.club.ages) + ' / Since ' + A.club.founded + '</p>' +
      '<h1 class="disp">The right fit <span class="wm">for every player.</span></h1>' +
      '<p class="hero__sub">A national-level program that sticks with its players, develops them, and helps each one get recruited to the school that fits her.</p>' +
      '<div class="hero__cta"><a class="btn btn--ink" href="teams.html">Find a team ' + I.arrow + '</a><a class="btn" href="join.html">Join us</a></div></div>' +
      '<div class="collage"><figure class="shot"><img src="' + ph(6299) + '" srcset="' + ph(6299, 1) + ' 640w, ' + ph(6299) + ' 1500w" sizes="(max-width: 900px) 55vw, 420px" fetchpriority="high" alt="An American Freedom pitcher in her delivery"></figure><figure class="shot"><img src="' + ph('f1673561539330894', 1) + '" alt="An American Freedom hitter locked in at the plate"></figure><figure class="shot"><img src="' + ph('f1673560462664335', 1) + '" alt="Teammates celebrating at the dugout"></figure></div>' +
      '</div><span class="stripes" aria-hidden="true"></span></section>' +

      '<section class="facts"><div class="wrap facts__in">' +
      '<div class="fact"><b>' + TEAMS.length + '</b><span>Teams from ' + esc(A.club.ages) + '</span></div>' +
      '<div class="fact"><b>' + A.regions.length + '</b><span>Regions in ' + STATES.join(', ') + '</span></div>' +
      '<div class="fact"><b>300<i>plus</i></b><span>Players committed since 2006</span></div>' +
      '<div class="fact"><b>100<i>plus</i></b><span>To NCAA Division I programs</span></div></div></section>' +

      '<section class="doors"><div class="wrap"><div class="doors__head"><h2 class="disp">Start <span class="wm">here.</span></h2><a class="doors__new" href="find.html"><b>New to AF?</b> Find her team in four questions ' + I.arrow + '</a></div><div class="doors__grid">' +
      DOORS.map(function (d) { return '<div class="door"><a class="door__pic" href="' + d[3][0][0] + '"><img src="' + ph(d[2], 1) + '" loading="lazy" alt=""><span class="door__t"><small>For</small>' + d[0] + '</span></a><p>' + d[1] + '</p><ul>' + d[3].map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + I.arrow + '</a></li>'; }).join('') + '</ul></div>'; }).join('') +
      '</div></div></section>' +
      (X.blocks.next ? X.blocks.next(H).replace('class="nxs"', 'class="nxs nxs--row"') : '') +
      (X.blocks.scoresStrip ? X.blocks.scoresStrip(H) : '') +
      '<section class="sec"><div class="wrap recruit"><div><p class="kicker">For college coaches</p>' +
      '<h2 class="disp">Find your next <span class="wm">recruit.</span></h2>' +
      '<p class="lead">Every 14U, 16U and 18U player in the club is on one board. Sort by class, position and region, see her team\'s schedule, and save the ones you like to your own list.</p>' +
      '<div class="chips"><a class="chip" href="players.html?grad=2027">Class of 2027</a><a class="chip" href="players.html?grad=2028">Class of 2028</a><a class="chip" href="players.html?grad=2029">Class of 2029</a><a class="chip" href="players.html?pos=P">Pitchers</a><a class="chip" href="players.html?pos=C">Catchers</a><a class="chip" href="players.html?open=1">Uncommitted</a></div>' +
      '<p class="mt"><a class="more" href="players.html">Open the player board ' + I.arrow + '</a></p></div>' +
      '<ol class="lineup" aria-label="Recent college commitments">' + latest.map(function (c, i) { return '<li><a href="commits.html"><span class="lineup__n">' + (i + 1) + '</span>' + avatar(c[1]) + '<span class="lineup__name">' + esc(c[1]) + '<i>' + esc(c[2]) + '</i></span><span class="lineup__pos">' + esc(c[3] || '') + '<i>' + c[0] + '</i></span></a></li>'; }).join('') + '</ol>' +
      '</div></section>' +

      '<section class="pano"><img src="' + ph(11937) + '" loading="lazy" alt="Hundreds of American Freedom players and coaches in one photo"><div class="pano__txt"><h2 class="disp">One club. <span class="wm wm--onink">' + TEAMS.length + ' teams.</span></h2><p>From 8U to 18U, in ' + STATES.join(', ') + '. Every team wears the same letters and plays for the same thing.</p></div></section>' +
      (X.blocks.map ? X.blocks.map(H) : '') +
      '<section class="sec sec--tight regs-home"><div class="wrap"><div class="sec__head" style="margin-bottom:16px"><h2 class="disp">Pick your region</h2><p>' + TEAMS.length + ' teams in ' + A.regions.length + ' regions.</p></div>' +
      '<div class="regs regs--row">' + A.regions.map(function (r) { return regTile(r, 'teams.html?r=' + r.id + '#tl', false); }).join('') + '</div></div></section>' +
      '<section class="wayband"><img src="' + ph('f1673560462664335') + '" loading="lazy" alt=""><div class="wrap wayband__in"><p class="kicker">The American Freedom way</p><blockquote class="disp">' + esc(A.club.principle) + '</blockquote>' +
      '<p class="wayband__sub">Three levels in every age group, Open, Gold and National, so every player competes where she fits.</p><div class="hero__cta"><a class="btn btn--red" href="about.html">Read the AF way ' + I.arrow + '</a><a class="btn btn--line" href="about.html#levels">The three levels</a></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><p class="kicker">More from American Freedom</p><h2 class="disp">Everything <span class="wm">AF.</span></h2></div><div class="tiles">' +
      MORE.map(function (m) { return '<a class="tile" href="' + m[0] + '"><img src="' + m[3] + '" loading="lazy" alt=""><span class="tile__t"><b>' + m[1] + '</b><span>' + m[2] + '</span></span></a>'; }).join('') + '</div></div></section>' +
      '<section class="sec follow"><div class="wrap"><div class="sec__head"><p class="kicker">Follow along</p><h2 class="disp">Game days, commits and <span class="wm">big moments.</span></h2><p>Every weekend, every commitment and every new team, posted first on the club\'s social media.</p></div>' +
      '<div class="follow__cards">' + SOC.map(function (x) { return '<a class="follow__c follow__c--' + x[2] + '" href="' + x[0] + '" target="_blank" rel="noopener"><span class="follow__i">' + SICON[x[2]] + '</span><span class="follow__t"><b>' + x[1] + '</b><span>' + esc(x[3]) + '</span>' + (x[2] === 'ig' ? '<small>389 posts / 1,185 followers</small>' : '') + '</span><span class="follow__go">Follow ' + I.arrow + '</span></a>'; }).join('') + '</div>' +
      '<div class="follow__pics">' + ['f1673562479330800', 'f2634007719952933', 'f1673560462664335', 'f4996056650414683', 'f1673563192664062', 12764].map(function (id) { return '<a href="' + A.club.instagram + '" target="_blank" rel="noopener" aria-label="See more on Instagram"><img src="' + ph(id, 1) + '" loading="lazy" alt=""></a>'; }).join('') + '</div></div></section>' +
      joinCta();
  };

  P.teams = function () {
    var r = REG[qs.get('r')] ? qs.get('r') : '', age = AGES.indexOf(qs.get('age')) > -1 ? qs.get('age') : '';
    var list = TEAMS.filter(function (t) { return (!r || t.reg === r) && (!age || t.age === age); });
    var q = function (rr, aa) { var a = []; if (rr) a.push('r=' + rr); if (aa) a.push('age=' + aa); return 'teams.html' + (a.length ? '?' + a.join('&') : '') + '#tl'; };
    var dir = r && REG[r].director, ages = AGES.filter(function (a) { return TEAMS.some(function (t) { return t.age === a; }); });
    var groups = AGES.map(function (a) { var g = list.filter(function (t) { return t.age === a; }); return g.length ? '<h2 class="agehead">' + a + ' <span>' + g.length + (g.length === 1 ? ' team' : ' teams') + '</span></h2><div class="trows">' + g.map(teamRow).join('') + '</div>' : ''; }).join('');
    var what = (r ? REG[r].name : 'All regions') + (age ? ', ' + age : '');
    return pageHead('Teams', TEAMS.length + ' teams in ' + A.regions.length + ' regions, ' + esc(A.club.ages) + '. Tap a team for its roster, coaches and schedule.') +
      '<section class="sec sec--tight" style="padding-top:10px"><div class="wrap">' +
      '<div class="filters tfil"><div class="filters__row" role="group" aria-label="Region"><span class="filters__lab">Region</span><a class="chip" href="' + q('', age) + '"' + (!r ? ' aria-current="true"' : '') + '>All</a>' +
      A.regions.map(function (x) { return '<a class="chip" href="' + q(x.id, age) + '"' + (r === x.id ? ' aria-current="true"' : '') + '>' + esc(x.name.replace(' / North Texas', '')) + ' <b>' + x.teams.length + '</b></a>'; }).join('') + '</div>' +
      '<div class="filters__row" role="group" aria-label="Age group"><span class="filters__lab">Age</span><a class="chip" href="' + q(r, '') + '"' + (!age ? ' aria-current="true"' : '') + '>All</a>' +
      ages.map(function (a) { return '<a class="chip" href="' + q(r, a) + '"' + (age === a ? ' aria-current="true"' : '') + '>' + a + '</a>'; }).join('') + '</div></div>' +
      '<div id="tl" class="tl"><p class="tl__head"><b>' + list.length + (list.length === 1 ? ' team' : ' teams') + '</b> / ' + esc(what) + (r || age ? ' <a href="teams.html#tl">Clear</a>' : '') + '</p>' +
      (dir ? '<div class="staff" style="margin:4px 0 6px">' + staffRow(dir.name, 'Regional Director, ' + REG[r].name, dir) + '</div>' : '') +
      (groups || '<div class="empty"><h3>No teams here yet</h3><p>Try another region or age group.</p></div>') + '</div>' +
      '</div></section>' + joinCta();
  };

  P.team = function () {
    var t = TBY[qs.get('t')] || TEAMS[0], r = REG[t.reg], yrs = t.roster.map(function (p) { return +p.grad; }).filter(Boolean).sort();
    var com = t.roster.filter(function (p) { return p.commit; }).length;
    var cols = [['n', '#'], ['name', 'Player'], ['pos', 'Position'], ['grad', 'Class'], ['by', 'Birth year'], ['home', 'Hometown'], ['hs', 'High school'], ['commit', 'Committed']].filter(function (c) { return c[0] === 'name' || t.roster.some(function (p) { return p[c[0]]; }); });
    var staff = t.staff.map(function (s) { return staffRow(s[0], s[1], A.coachContact[s[0]]); }).join('') + (r.director ? staffRow(r.director.name, 'Regional Director, ' + r.name, r.director) : '');
    var idx = TEAMS.indexOf(t), prev = TEAMS[(idx + TEAMS.length - 1) % TEAMS.length], next = TEAMS[(idx + 1) % TEAMS.length];
    var heroPic = t.photo || ph(['f1673562479330800', 'f2634007719952933', 'f1673560462664335', 6308][idx % 4]);
    var badge = BADGE[t.lvl] && BADGE_AGE[t.lvl] === t.age ? '<img class="thero__badge" src="img/' + BADGE[t.lvl] + '.webp" alt="' + esc(t.lvl) + ' badge">' : '';
    var nm = t.name.replace(/^\d+U\s+/, '');
    var nav = [['roster', 'Roster'], ['schedule', 'Schedule'], ['results', 'Results'], ['stats', 'Stats'], ['coaches', 'Coaches'], ['support', 'Follow and support']];
    return '<section class="thero' + (t.photo ? '' : ' thero--nophoto') + '"><img class="thero__bg" src="' + heroPic + '" alt="' + esc(t.name) + (t.photo ? ' team photo' : '') + '">' +
      '<div class="wrap thero__in"><a class="crumb thero__crumb" href="teams.html?r=' + t.reg + '#tl">' + I.back + esc(r.name) + ' teams</a>' +
      '<div class="thero__id"><span class="thero__age">' + t.age.replace('U', '') + '<i>U</i></span><div class="thero__nm"><p class="kicker">' + esc(r.name) + (r.st !== 'Texas' && r.st !== r.name ? ', ' + esc(r.st) : '') + (t.lvl ? ' / ' + esc(t.lvl) : '') + '</p><h1 class="disp">' + esc(nm) + '</h1>' +
      (coachOf(t) ? '<p class="thero__coach">Head coach <a href="coach.html?c=' + slug(coachOf(t)) + '">' + esc(coachOf(t)) + '</a></p>' : '') + '</div>' + badge + '</div>' +
      '<div class="thero__nums"><div><b>' + (t.roster.length || 'TBA') + '</b><span>Players</span></div><div><b' + (yrs.length > 1 && yrs[0] !== yrs[yrs.length - 1] ? ' class="sm"' : '') + '>' + (yrs.length ? (yrs[0] === yrs[yrs.length - 1] ? yrs[0] : '\u2019' + String(yrs[0]).slice(2) + ' to \u2019' + String(yrs[yrs.length - 1]).slice(2)) : 'TBA') + '</b><span>Grad classes</span></div><div><b>' + (t.events.length || 'TBA') + '</b><span>Events posted</span></div><div><b>' + com + '</b><span>Committed</span></div></div></div></section>' +
      '<nav class="tnav noprint" aria-label="On this page"><div class="wrap">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div></nav>' +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="sheetbox" id="roster"><div class="sheetbox__top"><h3>Roster</h3>' + (t.roster.length ? '<button type="button" data-print class="noprint">Print roster</button>' : '') + '</div>' +
      (t.roster.length ? '<div class="rt">' + t.roster.map(function (p) {
        var inner = '<span class="rt__n"><b>' + esc(p.n || '') + '</b><i>' + esc(p.pos || '') + '</i></span><span class="rt__t"><b>' + esc(p.name) + '</b><span>' + esc([p.grad ? 'Class of ' + p.grad : (p.by ? 'Born ' + p.by : ''), p.home || p.hs].filter(Boolean).join(' / ')) + '</span>' + (p.commit ? '<em>' + esc(p.commit) + '</em>' : '') + '</span>';
        return '<a href="player.html?p=' + p.id + '">' + inner + '</a>';
      }).join('') + '</div>' : '') +
      (t.roster.length ? '<div class="tblwrap printonly"><table class="tbl"><thead><tr>' + cols.map(function (c) { return '<th>' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        t.roster.map(function (p) { return '<tr>' + cols.map(function (c) { return '<td>' + (c[0] === 'name' ? '<a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a>' : esc(p[c[0]] || '')) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' :
        '<p style="padding:18px 16px" class="mute">This team has not posted its roster yet.</p>') + '</div>' +
      '<h2 class="agehead tsec" id="schedule" style="margin-top:44px">' + esc(t.evLabel ? t.evLabel.replace(/\s+/g, ' ') : 'Schedule') + '</h2>' +
      (t.events.length ? '<div class="evs">' + t.events.map(eventRow).join('') + '</div>' : '<p class="mute">This team has not posted its schedule yet.</p>') +
      '<div class="chips noprint" style="margin-top:26px">' + (t.agl ? '<span class="chip">Athletes Go Live ID ' + esc(t.agl) + '</span>' : '') + (t.social || []).map(function (s) { return '<a class="chip" href="' + esc(s) + '" target="_blank" rel="noopener">' + (/instagram/.test(s) ? 'Team Instagram' : /facebook/.test(s) ? 'Team Facebook' : 'Team X') + '</a>'; }).join('') + '</div>' +
      '<div class="tsec" id="results">' + (X.blocks.teamScores ? X.blocks.teamScores(H, t) : '') + '</div>' +
      '<div class="tsec" id="stats" style="margin-top:30px">' + (X.blocks.teamStats ? X.blocks.teamStats(H, t) : '') + '</div>' +
      (staff ? '<h2 class="agehead tsec" id="coaches">Coaches</h2><div class="staff">' + staff + '</div>' : '<span id="coaches"></span>') +
      '<div class="tsec" id="support">' +
      (X.blocks.teamFund ? '<div class="noprint" style="margin-top:30px">' + X.blocks.teamFund(H, t) + '</div>' : '') +
      '<div class="pgrid noprint" style="margin-top:30px"><div class="blk blk--ink"><div class="blk__top"><h2>Follow ' + esc(t.name) + '</h2>' + sample() + '</div><p style="color:#c5d3e0">Get a text when the schedule changes, a game is moved, or results go up.</p>' +
        '<form class="form" data-sample data-kind="Team text alerts" novalidate style="margin-top:12px"><input type="hidden" id="fwT" data-label="Team" value="' + esc(t.name) + '"><div class="two">' + field('fwN', 'Your name', 'text', 1) + field('fwP', 'Mobile number', 'tel', 1) + '</div>' + select('fwW', 'I am a', ['Parent or family', 'Player', 'Fan', 'College coach']) + '<div><button class="btn btn--red" type="submit">Follow this team</button></div>' + okMsg() + '</form></div>' +
        '<div class="blk"><h2>Coach tools</h2><p>Make this team\'s posts in club colors, ready for Instagram.</p><div class="hero__cta" style="margin-top:14px"><a class="btn btn--sm btn--red" href="textin.html">Text in a box score</a><a class="btn btn--sm btn--ink" href="posts.html?t=gameday&team=' + t.id + '">Game day post</a><a class="btn btn--sm" href="posts.html?t=mvp&team=' + t.id + (t.roster[0] ? '&p=' + t.roster[0].id : '') + '">MVP post</a><button type="button" class="btn btn--sm" data-print>Print roster</button></div></div></div>' +
      '</div>' +
      '<p class="note noprint">Roster and schedule are shown exactly as this team has them posted on the current American Freedom site' + (t.mod ? ' (last changed ' + t.mod.slice(5) + '/' + t.mod.slice(0, 4) + ')' : '') + '. In the finished site each coach updates their own team from their phone.</p>' +
      '<div class="pn2 noprint"><a href="team.html?t=' + prev.id + '">' + I.back + '<span><i>Previous team</i>' + esc(prev.name) + '</span></a><a href="team.html?t=' + next.id + '"><span><i>Next team</i>' + esc(next.name) + '</span>' + I.arrow + '</a></div>' +
      '</div></section>';
  };

  P.players = function () {
    var ycount = {}; PLAYERS.forEach(function (p) { if (p.grad) ycount[p.grad] = (ycount[p.grad] || 0) + 1; });
    var years = Object.keys(ycount).filter(function (g) { return ycount[g] >= 3 && +g <= FIRST_CLASS + 5; }).sort(); /* a stray class or two, or a 12 year old playing up, does not get its own button */
    return pageHead('Player <span class="wm">board</span>', 'For college coaches: every 14U, 16U and 18U player on an American Freedom roster. Tap a star to save a player to your own list. Younger teams are listed on their team pages only.') +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="filters"><div class="filters__in">' +
      '<div class="fld"><label for="fQ">Search by name, hometown or school</label><input id="fQ" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="fR">Region</label><select id="fR"><option value="">All regions</option>' + A.regions.filter(function (r) { return r.teams.some(function (t) { return t.board; }); }).map(function (r) { return '<option value="' + r.id + '">' + esc(r.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="filters__row" role="group" aria-label="Class"><span class="filters__lab">Class</span>' + years.map(function (y) { return '<button type="button" class="chip" data-f="grad" data-v="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div>' +
      '<div class="filters__row" role="group" aria-label="Position"><span class="filters__lab">Position</span>' + [['P', 'Pitcher'], ['C', 'Catcher'], ['IF', 'Infield'], ['OF', 'Outfield'], ['UTL', 'Utility']].map(function (x) { return '<button type="button" class="chip" data-f="pos" data-v="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="filters__row" role="group" aria-label="Age and status"><span class="filters__lab">Team</span>' + RECRUIT_AGES.map(function (a) { return '<button type="button" class="chip" data-f="age" data-v="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') +
      '<button type="button" class="chip" data-f="open" data-v="1" aria-pressed="false">Uncommitted</button><button type="button" class="chip" data-f="mine" data-v="1" aria-pressed="false">My list <b id="mineN">0</b></button></div></div>' +
      '<div class="listbar"><p class="count"><b id="pCount">0</b> players</p><button type="button" class="btn btn--sm" id="pClear">Clear filters</button></div>' +
      '<div class="mine" id="mineBar" hidden><span>Your saved players stay on this device.</span><button type="button" class="btn btn--sm" id="mineMail">Email my list</button><button type="button" class="btn btn--sm" data-print>Print my list</button></div>' +
      '<div class="prows" id="pList"></div><p class="mt" style="text-align:center"><button type="button" class="btn" id="pMore" hidden>Show more players</button></p>' +
      '</div></section>';
  };

  P.player = function () {
    var p = PBY[qs.get('p')] || PLAYERS[0], t = TBY[p.team], r = REG[t.reg];
    var mates = t.roster, i = mates.indexOf(p), prev = mates[(i + mates.length - 1) % mates.length], next = mates[(i + 1) % mates.length];
    var on = shortlist().indexOf(p.id) > -1, c = coachOf(t);
    var dl = [['Team', t.name], ['Region', r.name + (r.name.indexOf(r.st) < 0 ? ', ' + r.st : '')], ['Positions', p.pos], ['Class', p.grad], ['Hometown', p.home], ['High school', p.hs], ['College', p.commit]].filter(function (x) { return x[1]; });
    var pp = X.blocks.profilePhoto ? X.blocks.profilePhoto(H, p) : '';
    var heroPic = t.photo || ph(['f1673562479330800', 'f2634007719952933', 'f1673560462664335', 6308][(i < 0 ? 0 : i) % 4]);
    return '<section class="phero"><img class="phero__bg" src="' + heroPic + '" alt=""><div class="wrap phero__in">' +
      '<a class="crumb thero__crumb" href="team.html?t=' + t.id + '">' + I.back + esc(t.name) + '</a>' +
      '<div class="phero__main"><div class="phero__num" aria-label="Jersey number">' + esc(p.n || '') + '</div>' +
      (pp ? '<img class="phero__ph" src="' + pp + '" alt="' + esc(p.name) + '">' : '') +
      '<div class="phero__id"><p class="kicker">' + (p.grad ? 'Class of ' + esc(p.grad) + ' / ' : '') + esc(t.name) + '</p><h1 class="disp"><span>' + esc(p.f || '') + '</span><span class="wm wm--onink">' + esc(p.l || '') + '</span></h1>' +
      '<div class="phero__tags">' + (p.pos ? '<span>' + esc(p.pos) + '</span>' : '') + (t.lvl ? '<span>' + esc(t.lvl) + ' level</span>' : '') + (p.commit ? '<span class="is-commit">Committed: ' + esc(p.commit) + '</span>' : '') + '</div></div></div>' +
      '<div class="phero__facts">' + dl.filter(function (x) { return x[0] !== 'Team'; }).slice(0, 4).map(function (x) { return '<div><span>' + x[0] + '</span><b>' + esc(x[1]) + '</b></div>'; }).join('') + '</div>' +
      '<div class="pp__act phero__act noprint"><button type="button" class="star star--btn" data-star="' + p.id + '" aria-pressed="' + on + '">' + I.star + '<span>' + (on ? 'Saved to my list' : 'Save to my list') + '</span></button>' +
      '<a class="btn btn--sm" href="' + esc(p.sr || A.club.sportsRecruits) + '" target="_blank" rel="noopener">Sports Recruits</a><a class="btn btn--sm" href="posts.html?t=card&p=' + p.id + '">Her player card</a>' + (p.commit ? '<a class="btn btn--sm" href="posts.html?t=commit&p=' + p.id + '">Committed post</a>' : '') + '</div></div></section>' +
      '<section class="sec sec--tight"><div class="wrap pgrid">' +
      '<div class="blk blk--wide"><div class="blk__top"><h2>Her team\'s schedule</h2><a class="more" href="team.html?t=' + t.id + '">Full team page</a></div>' + (t.events.length ? '<div class="evs">' + t.events.slice(0, 6).map(eventRow).join('') + '</div>' : '<p class="mute">Her team has not posted its schedule yet.</p>') + '</div>' +
      (X.blocks.playerStats ? '<div class="blk blk--wide">' + X.blocks.playerStats(H, p) + '</div>' : '') +
      (X.blocks.profile ? '<div class="blk blk--wide">' + X.blocks.profile(H, p) + '</div>' : '') +
      '<div class="blk"><div class="blk__top"><h2>Her coaches</h2></div><div class="staff" style="grid-template-columns:1fr">' + (c ? t.staff.map(function (s) { return staffRow(s[0], s[1] + ', ' + t.name, A.coachContact[s[0]]); }).join('') : '') + (r.director ? staffRow(r.director.name, 'Regional Director, ' + r.name, r.director) : '') + staffRow(A.leaders[0].name, A.leaders[0].role, A.leaders[0], A.leaders[0].photo) + '</div></div>' +
      '<div class="blk blk--ink blk--wide noprint"><div class="blk__top"><h2>College coaches: ask about ' + esc(p.f || 'her') + '</h2>' + sample() + '</div>' +
      '<form class="form" data-sample novalidate><div class="two">' + field('aN', 'Your name', 'text', 1) + field('aS', 'School or program', 'text', 1) + '</div><div class="two">' + field('aE', 'Email', 'email', 1) + field('aP', 'Phone', 'tel') + '</div>' + field('aM', 'What would you like to know?', 'textarea') +
      '<div><button class="btn btn--red" type="submit">Send to her coach</button></div>' + okMsg() + '</form></div>' +
      '</div><div class="wrap"><div class="pn2 noprint"><a href="player.html?p=' + prev.id + '">' + I.back + '<span><i>Previous</i>' + esc(prev.name) + '</span></a><a href="player.html?p=' + next.id + '"><span><i>Next</i>' + esc(next.name) + '</span>' + I.arrow + '</a></div></div></section>';
  };

  function bigEvents() {
    var m = {};
    TEAMS.forEach(function (t) { var seen = {}; t.events.forEach(function (e) {
      var k = e[1].toLowerCase().replace(/20\d\d|[^a-z ]/g, '').replace(/\b(the|usssa|pgf|af|american freedom)\b/g, '').replace(/\s+/g, ' ').trim(); if (k.length < 5 || seen[k]) return; seen[k] = 1;
      if (!m[k]) m[k] = { name: e[1], n: 0, logo: '' }; m[k].n++; if (!m[k].logo && e[4] && !/circle|premier|af-featured|af-logo|download|chatgpt|img-/.test(e[4])) m[k].logo = e[4];
    }); });
    return Object.keys(m).map(function (k) { return m[k]; }).filter(function (b) { return b.n >= 3; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
  }
  P.coach = function () {
    var p = PEOPLE[qs.get('c')] || PEOPLE['kevin-blaskowski'], parts = p.name.split(' '), first = parts[0], last = parts.slice(1).join(' ');
    var roles = p.roles.concat(p.teams.map(function (x) { return (x[1] || 'Coach') + ', ' + x[0].name; }));
    var regs = p.teams.map(function (x) { return x[0].reg; }).filter(function (r, i, a) { return a.indexOf(r) === i; });
    var kids = p.teams.reduce(function (a, x) { return a + x[0].roster.length; }, 0);
    return '<section class="pp"><div class="wrap"><a class="crumb" href="coaches.html">' + I.back + 'Coaches</a><div class="pp__in" style="margin-top:18px">' +
      (p.big || p.photo ? '<figure class="frame" style="max-width:420px"><img src="' + (p.big || p.photo) + '" alt="' + esc(p.name) + '" style="aspect-ratio:4/5;object-fit:cover;object-position:50% 15%"></figure>' :
        '<div class="pp__card"><img src="img/logo.webp" width="300" height="348" alt=""><div class="pp__num" style="font-size:84px"><small>American Freedom</small>' + ini(p.name) + '</div><p>' + esc(roles[0] || 'Coach') + '</p></div>') +
      '<div class="pp__head"><p class="kicker">' + esc(p.roles[0] || (p.teams.length ? REG[p.teams[0][0].reg].name : 'American Freedom')) + '</p>' +
      '<h1 class="disp">' + esc(first) + ' <span class="wm">' + esc(last) + '</span></h1>' +
      '<div class="pp__tags">' + roles.filter(function (r, i) { return !(i === 0 && p.roles[0]); }).map(function (r, i) { return '<span class="tag' + (i ? '' : ' tag--ink') + '">' + esc(r) + '</span>'; }) /* the first role is already the line above the name */.join('') + '</div>' +
      (p.facts ? '<div class="nums" style="margin:22px 0 0">' + p.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>' :
        (p.teams.length ? '<div class="nums" style="margin:22px 0 0;grid-template-columns:repeat(3,1fr)"><div><b>' + p.teams.length + '</b><span>' + (p.teams.length === 1 ? 'Team' : 'Teams') + '</span></div><div><b>' + (kids || 'TBA') + '</b><span>Players</span></div><div><b style="font-size:17px;line-height:1.3">' + esc(regs.map(function (r) { return REG[r].name; }).join(', ').replace('DFW / North Texas', 'DFW')) + '</b><span>Region</span></div></div>' : '')) +
      '<div class="pp__act noprint">' + (p.phone ? '<a class="btn btn--ink" href="tel:' + p.phone.replace(/\D/g, '') + '">Call ' + p.phone + '</a>' : '') + (p.email ? '<a class="btn" href="mailto:' + p.email + '">Email</a>' : '') + (p.instructor != null ? '<a class="btn btn--red" href="training.html#book">Book a lesson</a>' : '') + '<a class="btn" href="posts.html?t=coach&c=' + p.id + '">Welcome post</a>' + (!p.phone && !p.email ? '<a class="btn" href="#ask">Send a message</a>' : '') + '</div></div></div></div></section>' +
      '<section class="sec sec--tight"><div class="wrap pgrid">' +
      (p.bio.length ? '<div class="blk blk--wide"><div class="blk__top"><h2>About ' + esc(first) + '</h2></div><div class="prose"><p class="lead">' + esc(p.bio[0]) + '</p>' + paras(p.bio.slice(1)) + '</div></div>' : '') +
      (p.teams.length ? '<div class="blk blk--wide"><div class="blk__top"><h2>' + esc(first) + '\'s ' + (p.teams.length === 1 ? 'team' : 'teams') + '</h2></div><div class="trows">' + p.teams.map(function (x) { return teamRow(x[0]); }).join('') + '</div></div>' : '') +
      (p.region ? '<div class="blk blk--wide"><div class="blk__top"><h2>' + esc(p.region.name) + ' region</h2><a class="more" href="teams.html?r=' + p.region.id + '">All ' + p.region.teams.length + ' teams</a></div><div class="trows">' + p.region.teams.slice(0, 6).map(teamRow).join('') + '</div></div>' : '') +
      (!p.bio.length ? '<div class="blk"><div class="blk__top"><h2>Bio and photo</h2>' + sample('Coming in the full build') + '</div><div class="slot">Each coach adds their own photo, playing and coaching background and a note to families from their phone.</div></div>' : '') +
      '<div class="blk blk--ink' + (p.bio.length ? ' blk--wide' : '') + ' noprint" id="ask"><div class="blk__top"><h2>Message ' + esc(first) + '</h2>' + sample() + '</div><form class="form" data-sample novalidate><div class="two">' + field('qN', 'Your name', 'text', 1) + field('qE', 'Email', 'email', 1) + '</div>' + field('qM', 'Message', 'textarea', 1) + '<div><button class="btn btn--red" type="submit">Send</button></div>' + okMsg() + '</form></div>' +
      '</div></section>';
  };

  P.schedule = function () {
    var r = REG[qs.get('r')] ? qs.get('r') : '';
    var list = TEAMS.filter(function (t) { return (!r || t.reg === r) && t.events.length; });
    var none = TEAMS.filter(function (t) { return (!r || t.reg === r) && !t.events.length; });
    return pageHead('Team <span class="wm">schedules</span>', 'Where each American Freedom team plays, as posted by its coach. Pick a region, then open a team.') +
      '<section class="sec sec--tight"><div class="wrap">' + (r ? '' : '<h2 class="grouphead">Where American Freedom shows up</h2><div class="bigev" style="margin-bottom:40px">' + bigEvents().map(function (b) { return '<div>' + (b.logo ? '<img src="img/ev/' + b.logo + '.webp" loading="lazy" alt="">' : '<img src="img/logo.webp" alt="">') + '<b>' + esc(b.name) + '</b><span>' + b.n + ' AF teams</span></div>'; }).join('') + '</div><h2 class="grouphead">By region and team</h2>') + regionTiles(r, 'schedule.html') +
      '<div class="faq" id="sl" style="margin-top:30px;scroll-margin-top:96px">' + list.map(function (t, i) {
        return '<details' + (r && i === 0 ? ' open' : '') + '><summary>' + esc(t.name) + ' <span class="mute" style="font-weight:400">/ ' + esc(REG[t.reg].name) + ' / ' + t.events.length + ' events</span></summary><div style="padding:0 16px 16px"><div class="evs">' + t.events.map(eventRow).join('') + '</div><p class="mt"><a class="more" href="team.html?t=' + t.id + '">Team page and roster ' + I.arrow + '</a></p></div></details>';
      }).join('') + '</div>' +
      (none.length ? '<p class="note">No schedule posted yet: ' + none.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>'; }).join(', ') + '.</p>' : '') +
      '<p class="note">In the finished site this becomes one club calendar: every team enters its events once, families add them to their phone calendar, and college coaches see which AF teams are at each showcase.</p>' +
      '</div></section>';
  };

  P.coaches = function () {
    return pageHead('Coaches', 'Every American Freedom team and its head coach, by region, with the regional director to call.') +
      '<section class="sec sec--tight"><div class="wrap"><h2 class="agehead">New this fall <span>Head coaches the club just announced</span></h2><div class="staff" style="margin-bottom:10px">' + (window.AF_NEWCOACH || []).map(function (x) { return staffRow(x.name, 'Head Coach, ' + x.team); }).join('') + '</div>' + A.regions.map(function (r) {
        return '<h2 class="agehead" id="' + r.id + '">' + esc(r.name) + (r.st !== r.name ? ' <span>' + esc(r.st) + '</span>' : '') + '</h2>' +
          (r.director ? '<div class="staff" style="margin-bottom:14px">' + staffRow(r.director.name, 'Regional Director', r.director) + '</div>' : '') +
          '<div class="sheetbox" style="margin-top:0"><div class="tblwrap"><table class="tbl" style="min-width:480px"><thead><tr><th>Team</th><th>Coach</th><th>Role</th><th>Contact</th></tr></thead><tbody>' +
          r.teams.map(function (t) {
            var rows = t.staff.length ? t.staff : [['To be posted', '']];
            return rows.map(function (s, i) { var c = A.coachContact[s[0]]; return '<tr><td>' + (i ? '' : '<a href="team.html?t=' + t.id + '">' + esc(t.name) + '</a>') + '</td><td>' + (PEOPLE[slug(s[0])] ? '<a href="coach.html?c=' + slug(s[0]) + '">' + esc(s[0]) + '</a>' : esc(s[0])) + '</td><td>' + esc(s[1]) + '</td><td>' + (c ? '<a href="tel:' + c.phone.replace(/\D/g, '') + '">' + c.phone + '</a>' : '') + '</td></tr>'; }).join('');
          }).join('') + '</tbody></table></div></div>';
      }).join('') + '</div></section>' + joinCta();
  };

  P.commits = function () {
    var by = {}; COMMITS.forEach(function (c) { by[c[3]] = (by[c[3]] || 0) + 1; });
    var max = Math.max.apply(null, Object.keys(by).map(function (k) { return by[k]; }));
    var cur = TEAMS.reduce(function (a, t) { return a.concat(t.roster.filter(function (p) { return p.commit; }).map(function (p) { return [p, t]; })); }, []);
    return pageHead('College <span class="wm">commitments</span>', 'More than 300 players committed since 2006, more than 100 of them to NCAA Division I programs.') +
      '<section class="sec sec--tight"><div class="wrap">' + wall() +
      '<div class="pgrid" style="margin-top:34px"><div class="blk blk--ink"><h2>Classes of 2015 to 2025, by level</h2><div class="bars mt">' + ['D1', 'D2', 'D3', 'NAIA', 'NJCAA'].map(function (k) { return '<button type="button" data-div="' + k + '" data-jump aria-pressed="false"><span>' + (k.charAt(0) === 'D' ? 'Div. ' + ['I', 'II', 'III'][+k.charAt(1) - 1] : k) + '</span><i style="width:' + Math.round(by[k] / max * 100) + '%"></i><span>' + by[k] + '</span></button>'; }).join('') + '</div><p class="fine" style="color:#c5d3e0">Tap a level to see those players. ' + COMMITS.length + ' are listed by name. The club total goes back to 2006.</p></div>' +
      '<div class="blk"><h2>Where they have played</h2><p>PAC-12, Big XII, SEC, The American, Big East, Conference USA, Sunbelt, Mountain West, Western Athletic, Southland, Big South, Missouri Valley, Pacific Coast and the Southern Conference, plus some of the top nationally-ranked Div. II, Div. III, NAIA and NJCAA programs in the nation.</p><a class="btn btn--ink" href="players.html?open=1">See uncommitted players ' + I.arrow + '</a></div></div>' +
      (cur.length ? '<h2 class="cyear">On current rosters <span>' + cur.length + ' committed players</span></h2><div class="cm">' + cur.map(function (x) { return '<div class="cm__row">' + avatar(x[0].name) + '<b>' + '<a href="player.html?p=' + x[0].id + '">' + esc(x[0].name) + '</a>' + '</b><i>' + esc(x[0].commit) + ' / ' + esc(x[1].name) + '</i>' + (x[0].grad ? '<span class="tag">' + esc(x[0].grad) + '</span>' : '') + '</div>'; }).join('') + '</div>' : '') +
      '<h2 class="cyear" style="margin-top:44px">The pipeline <span>Colleges with the most AF players since 2015. Tap one.</span></h2><div class="pipe">' + pipeline().map(function (x) { return '<button type="button" class="pipe__c" data-col="' + x.key + '" aria-pressed="false"><b>' + x.n + '</b><span>' + esc(x.name) + '</span>' + divTag(x.div) + '</button>'; }).join('') + '</div>' +
      '<div class="filters" style="margin-top:40px"><div class="fld"><label for="cQ">Search past classes by player or college</label><input id="cQ" type="search" autocomplete="off"></div>' +
      '<div class="filters__row" role="group" aria-label="Level"><span class="filters__lab">Level</span>' + ['D1', 'D2', 'D3', 'NAIA', 'NJCAA'].map(function (k) { return '<button type="button" class="chip" data-div="' + k + '" aria-pressed="false">' + DIVN[k] + '</button>'; }).join('') + '</div></div>' +
      '<h2 class="grouphead" id="cHead" style="margin-top:30px;scroll-margin-top:100px"></h2><div id="cList"></div></div></section>';
  };

  P.about = function () {
    return pageHead('The American Freedom <span class="wm">way</span>', 'Founded in ' + A.club.founded + ' as a single 12U team. Today: ' + TEAMS.length + ' teams in ' + A.regions.length + ' regions across ' + STATES.join(', ') + '.') +
      '<section class="sec sec--tight"><div class="wrap split"><div class="prose"><p class="lead">' + esc(A.way[0]) + '</p><p class="quote">' + esc(A.club.principle) + '</p>' + paras(A.way.slice(1)) + '</div>' +
      '<div class="side"><figure class="frame"><img src="' + ph(6300) + '" alt="An American Freedom team with a National Champions banner"><figcaption>National champions</figcaption></figure>' +
      A.pillars.map(function (p) { return '<div class="card"><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="pano"><img src="' + ph(11937) + '" loading="lazy" alt="Hundreds of American Freedom players and coaches in one photo"></section>' + (X.blocks.map ? X.blocks.map(H) : '') +
      '<section class="sec sec--ink" id="levels" style="scroll-margin-top:90px"><div class="wrap"><div class="sec__head"><p class="kicker">How the club is built</p><h2 class="disp">Three levels in <span class="wm">every age group.</span></h2><p>American Freedom offers playing opportunities in the 8U through 18U age divisions. Teams are open to all players and the goal is to find the right team fit for each player.</p></div>' + levels() + '</div></section>' +
      '<section class="sec"><div class="wrap split"><div class="prose"><p class="kicker">The record</p><h2 class="disp" style="font-size:clamp(26px,6.6vw,44px);margin:12px 0 16px">Our model works.</h2>' + paras(A.record) + '<p><a class="more" href="commits.html">See the college commitments ' + I.arrow + '</a></p></div>' +
      '<div class="prose"><p class="kicker">Growth</p><h2 class="disp" style="font-size:clamp(26px,6.6vw,44px);margin:12px 0 16px">Quality over quantity.</h2>' + paras(A.growth) + '</div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><h2 class="disp">National club directors</h2></div><div class="staff">' + A.leaders.map(function (l) { return staffRow(l.name, l.role, l, l.photo); }).join('') + '</div><p class="mt"><a class="more" href="leadership.html">About our director ' + I.arrow + '</a></p></div></section>' + joinCta();
  };

  P.leadership = function () {
    var d = A.director;
    return pageHead('Leadership', 'The people who run American Freedom nationally. Regional directors are listed with their teams.', ['about.html', 'About']) +
      '<section class="sec sec--tight"><div class="wrap"><div class="staff">' + A.leaders.map(function (l) { return staffRow(l.name, l.role, l, l.photo); }).join('') + '</div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap split"><figure class="frame"><img src="img/staff/blaskowski.webp" width="900" height="1260" loading="lazy" alt="Kevin Blaskowski"></figure>' +
      '<div class="prose"><p class="kicker">National Program Director</p><h2 class="disp" style="font-size:clamp(28px,7.4vw,54px);margin:12px 0 16px">Kevin <span class="wm">Blaskowski</span></h2><p class="lead">' + esc(d.lead) + '</p>' +
      '<div class="nums" style="margin:22px 0">' + d.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>' + paras(d.more) + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="sec__head"><h2 class="disp">Regional directors</h2></div><div class="staff">' + A.regions.filter(function (r) { return r.director; }).map(function (r) { return staffRow(r.director.name, r.name, r.director); }).join('') + '</div><p class="mt"><a class="more" href="coaches.html">Every coach by region ' + I.arrow + '</a></p></div></section>';
  };

  P.recruiting = function () {
    return pageHead('Recruiting', 'We help every player who wants to play in college find the right fit for her, without regard to division of play.') +
      '<section class="sec sec--tight"><div class="wrap split"><div class="prose">' + paras(A.recruiting.slice(0, 2)) + '<p class="quote">Since 2017, over 90% of American Freedom players who wanted to play at the collegiate level have received scholarship opportunities to fulfill their goals.</p>' + paras(A.recruiting.slice(2)) + '</div>' +
      '<div class="side"><figure class="frame"><img src="img/recruit.webp" width="1000" height="1272" loading="lazy" alt="An American Freedom player on her college signing day" style="aspect-ratio:4/4.4;object-fit:cover;object-position:50% 20%"></figure></div></div></section>' +
      '<section class="sec sec--ink"><div class="wrap"><div class="sec__head"><p class="kicker">For college coaches</p><h2 class="disp">Start with the <span class="wm">player board.</span></h2><p>' + PLAYERS.length + ' players from 14U to 18U, with class, position, hometown, team and that team\'s schedule.</p></div>' +
      '<div class="hero__cta"><a class="btn btn--red" href="players.html">Open the player board ' + I.arrow + '</a><a class="btn btn--line" href="showcases.html">Showcase finder</a><a class="btn btn--line" href="commits.html">College commitments</a><a class="btn btn--line" href="' + A.club.sportsRecruits + '" target="_blank" rel="noopener">AF on Sports Recruits</a></div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><p class="kicker">Where they went</p><h2 class="disp">Committed.</h2></div>' + wall(12, 'wall--5') + '<p class="mt"><a class="more" href="commits.html">Every commitment since 2015 ' + I.arrow + '</a></p></div></section>' +
      (X.blocks.roadmapTeaser ? X.blocks.roadmapTeaser(H) : '') +
      '<section class="sec"><div class="wrap"><div class="sec__head"><h2 class="disp">Recruiting tools every family gets</h2><p>American Freedom encourages players to use recruiting services as a resource in the process.</p></div><div class="cards">' + A.recruitTools.map(function (x) { return '<div class="card"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>' +
      '<div class="staff mt" style="margin-top:30px">' + staffRow(A.leaders[0].name, A.leaders[0].role, A.leaders[0], A.leaders[0].photo) + staffRow(A.leaders[2].name, A.leaders[2].role) + '</div></div></section>';
  };

  P.join = function () {
    var regs = ['Not sure yet'].concat(A.regions.map(function (r) { return r.name; }));
    return pageHead('Join <span class="wm">us</span>', 'American Freedom is always looking to add quality players, coaches and teams.') +
      '<section class="sec sec--tight"><div class="wrap split"><div class="prose">' + paras(A.join.intro) +
      '<h3>Read first</h3><ul><li><a href="doc.html?d=handbook">AF Softball organizational handbook</a></li><li><a href="doc.html?d=teaminfo">Information for teams interested in joining</a></li><li><a href="about.html">The American Freedom way and the three levels</a></li></ul></div>' +
      '<div class="blk blk--ink"><div class="blk__top"><h2>Tell us who you are</h2>' + sample() + '</div>' +
      '<form class="form" data-sample novalidate>' + select('jW', 'I am a', ['Player or parent', 'Coach', 'Team that wants to join', 'Someone who wants to start a region']) +
      '<div class="two">' + field('jN', 'Your name', 'text', 1) + field('jE', 'Email', 'email', 1) + '</div><div class="two">' + field('jP', 'Phone', 'tel') + select('jR', 'Region', regs) + '</div>' +
      '<div class="two" data-for="Player or parent">' + field('jPl', 'Player name', 'text') + select('jA', 'Age group', AGES) + '</div>' +
      '<div class="two" data-for="Player or parent">' + field('jPos', 'Positions', 'text') + field('jG', 'Graduation year', 'text', 0, ' inputmode="numeric"') + '</div>' +
      '<div class="two" data-for="Team that wants to join" hidden>' + field('jT', 'Team name', 'text') + select('jTA', 'Team age group', AGES) + '</div>' +
      field('jM', 'Anything else we should know', 'textarea') + '<div><button class="btn btn--red" type="submit">Send</button></div>' + okMsg() + '</form>' +
      '<p class="fine" style="color:#c5d3e0">Today these go through the club\'s Google forms: <a href="' + A.club.tryoutForm + '" target="_blank" rel="noopener">player tryout and coach form</a>.</p></div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><h2 class="disp">Who to call in your region</h2></div><div class="staff">' + A.regions.filter(function (r) { return r.director; }).map(function (r) { return staffRow(r.director.name, r.name, r.director); }).join('') + staffRow(A.leaders[0].name, 'National Program Director, all other regions', A.leaders[0]) + '</div></div></section>';
  };

  P.facility = function () {
    var f = A.facility, rent = A.programs[3];
    return pageHead('The <span class="wm">facility</span>', esc(f.name) + ', ' + esc(f.address) + '. The home of American Freedom Softball.') +
      '<section class="sec sec--tight"><div class="wrap"><figure class="tphoto" style="margin-top:0"><img src="img/facility.webp" width="1323" height="744" alt="INPOWERiQ Performance Center at night with a Welcome American Freedom sign"></figure>' +
      '<div class="split" style="margin-top:40px"><div class="prose">' + paras(f.text) + '<div class="hero__cta"><a class="btn btn--ink" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(f.name + ' ' + f.address) + '" target="_blank" rel="noopener">Directions ' + I.arrow + '</a><a class="btn" href="' + f.ig + '" target="_blank" rel="noopener">INPOWERiQ on Instagram</a></div></div>' +
      '<div class="side"><div class="card"><h3>What is inside</h3><ul>' + f.has.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card" id="rentals"><span class="kicker">' + esc(rent.kicker) + '</span><h3>' + esc(rent.name) + '</h3><p>' + esc(rent.text) + '</p><ul>' + rent.list.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul><a class="more" href="contact.html">Ask about team rental hours ' + I.arrow + '</a></div></div></div>' +
      '<div class="strip" style="margin-top:40px">' + shot(6417, 'Indoor batting cages', 1) + shot(6301, 'Players and coaches on the indoor turf', 1) + shot(11048, 'A team on the indoor turf', 1) + shot(7212, 'A full clinic group indoors', 1) + '</div>' +
      '</div></section>' +
      '<section class="sec sec--ink"><div class="wrap"><div class="sec__head"><h2 class="disp">Train with <span class="wm">our instructors.</span></h2><p>Private lessons, camps and college exposure clinics, open to players from every organization.</p></div><a class="btn btn--red" href="training.html">Instructors and training ' + I.arrow + '</a></div></section>';
  };

  P.training = function () {
    return '<section class="bighero"><img src="' + ph('f1673561539330894') + '" alt="An American Freedom hitter locked in at the plate" style="object-position:50% 22%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Open to players from every organization</p><h1 class="disp">Training</h1><p>Private lessons, camps and college exposure clinics with American Freedom instructors.</p></div></section>' +
      '<section class="sec sec--tight"><div class="wrap"><div class="pcards pcards--4">' + A.programs.map(function (g) {
        return pcard(PROGPIC[g.id], g.kicker, g.name, g.text, g.list, '<a class="btn btn--sm btn--ink" href="' + (g.id === 'rentals' ? 'contact.html' : g.id === 'private' ? '#instructors' : 'camps.html') + '">' + (g.id === 'rentals' ? 'Ask about hours' : g.id === 'private' ? 'Meet the instructors' : 'Dates and sign up') + '</a>');
      }).join('') + '</div></div></section>' +
      (X.blocks.practiceTeaser ? X.blocks.practiceTeaser(H) : '') +
      '<section class="sec sec--soft" id="instructors"><div class="wrap"><div class="sec__head"><h2 class="disp">Instructors</h2></div>' + A.instructors.map(function (x) {
        return '<div class="ins"><img src="' + x.photo + '" loading="lazy" alt="' + esc(x.name) + '"><div><h3><a href="coach.html?c=' + slug(x.name) + '" style="text-decoration:none">' + esc(x.name) + '</a></h3><span class="kicker">' + esc(x.role) + '</span><p>' + esc(x.lead) + '</p>' +
          '<details><summary>More about ' + esc(x.name.split(' ')[0]) + '</summary>' + paras(x.more) + '</details>' +
          '<p class="mt hero__cta" style="margin-top:14px"><a class="btn btn--sm btn--ink" href="#book" data-bk="' + A.instructors.indexOf(x) + '">See open times and book</a><a class="btn btn--sm" href="tel:' + x.phone.replace(/\D/g, '') + '">Call ' + x.phone + '</a></p></div></div>';
      }).join('') + '</div></section>' +
      '<section class="sec" id="book"><div class="wrap"><div class="sec__head"><p class="kicker">Private lessons</p><h2 class="disp">Book a <span class="wm">lesson.</span> ' + sample('Sample times') + '</h2><p>Pick an instructor, a day and an open time. Crossed out times are already taken.</p></div>' +
      '<div class="bk"><div class="bk__who" role="group" aria-label="Instructor">' + A.instructors.map(function (x, i) { return '<button type="button" data-who="' + i + '" aria-pressed="' + (i === 0) + '"><img src="' + x.photo + '" alt="">' + esc(x.name) + '</button>'; }).join('') + '</div>' +
      '<div class="bk__days" id="bkDays" role="group" aria-label="Day"></div><p class="bk__lab" id="bkLab"></p><div class="bk__slots" id="bkSlots"></div>' +
      '<div class="bk__form" id="bkForm" hidden><form class="form" id="bkF" novalidate><p style="font-weight:700" id="bkPick"></p><div class="two">' + field('bN', 'Player name', 'text', 1) + field('bA', 'Age or grad year', 'text') + '</div><div class="two">' + field('bE', 'Parent email', 'email', 1) + field('bP', 'Parent phone', 'tel', 1) + '</div>' + field('bW', 'What she wants to work on', 'textarea') +
      '<div><button class="btn btn--red" type="submit">Reserve this time</button></div></form></div>' +
      '<p class="form__ok" id="bkOk" role="status" style="margin:14px"></p></div>' +
      '<p class="note">These open times are sample data. In the finished site each instructor sets their own hours from their phone, a booked time disappears for everyone else, and both the family and the instructor get a confirmation text.</p></div></section>' +
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><h2 class="disp">Where it happens</h2><p>' + esc(A.facility.name) + ', ' + esc(A.facility.address) + '.</p></div><div class="strip">' + shot(6417, 'Indoor batting cages', 1) + shot(6301, 'Players and coaches on the indoor turf', 1) + shot(11048, 'A team on the indoor turf', 1) + shot(6313, 'Bat bags and helmets', 1) + '</div><div class="hero__cta"><a class="btn btn--ink" href="facility.html">See the facility ' + I.arrow + '</a></div></div></section>';
  };

  P.camps = function () {
    var camps = A.programs[1], clin = A.programs[2];
    return '<section class="bighero"><img src="img/clinic.webp" alt="Players from many teams at an American Freedom clinic"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Since 2009</p><h1 class="disp">Camps and <span class="wm wm--onink">clinics</span></h1><p>20 to 30 college coaches a year. More than 350 players from clubs across the Southwest.</p></div></section>' +
      '<section class="facts"><div class="wrap facts__in"><div class="fact"><b>2009</b><span>First American Freedom camp</span></div><div class="fact"><b>20<i>to</i>30</b><span>College coaches each year</span></div><div class="fact"><b>350<i>plus</i></b><span>Players from across the Southwest</span></div><div class="fact"><b>3</b><span>Seasons: spring, summer, winter</span></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="pcards">' +
      pcard(ph(6301), clin.kicker, clin.name, clin.text, clin.list, '<a class="btn btn--sm btn--ink" href="#dates">See dates</a>') +
      pcard(ph(7743), camps.kicker, camps.name, camps.text, camps.list, '<a class="btn btn--sm btn--ink" href="#dates">See dates</a>') + '</div></div></section>' +
      '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><h2 class="disp">What a clinic day looks like</h2></div><div class="strip">' + shot(8535, 'Infielder in her ready position', 1) + shot(6305, 'Catcher receiving a pitch', 1) + shot(8530, 'Pitcher mid delivery', 1) + shot(6425, 'Hitter loading her swing', 1) + '</div>' +
      '<div class="cards mt" style="margin-top:22px"><div class="card"><h3>College exposure</h3><p>Coaches from some of the state\'s best softball programs run stations and watch every player.</p></div><div class="card"><h3>Real numbers</h3><p>Rapsodo and Blast Motion data on your swing and your pitches, so you know what to work on.</p></div><div class="card"><h3>Every club welcome</h3><p>These camps exist to help all players on all travel clubs, especially those not on a top national team yet.</p></div></div></div></section>' +
      '<section class="sec" id="dates"><div class="wrap split"><div><div class="sec__head"><h2 class="disp">Next dates ' + sample('Sample dates') + '</h2><p>The current site does not list dates, so these three show how sign-up will look.</p></div><div class="dates">' +
      [['Jan', '16', 'Winter College Exposure Clinic', 'Grad classes 2027 to 2030 / INPOWERiQ, McKinney'], ['Mar', '13', 'Spring Break Skills Camp', 'Ages 8 to 14 / hitting, pitching, catching, fielding'], ['Jun', '10', 'Summer College Exposure Clinic', 'Grad classes 2027 to 2031 / INPOWERiQ, McKinney']].map(function (d) {
        return '<div class="dt"><div class="ev__date"><i>' + d[0] + '</i><b>' + d[1] + '</b></div><div><b>' + d[2] + '</b><span>' + d[3] + '</span></div><a class="btn btn--sm btn--ink" href="#signup" data-camp="' + d[2] + '">Sign up</a></div>'; }).join('') + '</div></div>' +
      '<div class="blk blk--ink" id="signup"><div class="blk__top"><h2>Save a spot</h2>' + sample() + '</div><form class="form" data-sample novalidate>' + select('kC', 'Which one', ['Winter College Exposure Clinic', 'Spring Break Skills Camp', 'Summer College Exposure Clinic']) +
      '<div class="two">' + field('kN', 'Player name', 'text', 1) + field('kG', 'Graduation year', 'text', 0, ' inputmode="numeric"') + '</div><div class="two">' + field('kP', 'Positions', 'text') + field('kT', 'Current team', 'text') + '</div><div class="two">' + field('kE', 'Parent email', 'email', 1) + field('kPh', 'Parent phone', 'tel') + '</div>' +
      '<div><button class="btn btn--red" type="submit">Save my spot</button></div>' + okMsg() + '</form></div></div></section>';
  };

  var STORE = [
    { id: 'hoodie', name: 'Navy logo hoodie', price: 55, note: 'Midweight fleece, youth and adult', sizes: ['YM', 'YL', 'S', 'M', 'L', 'XL'], tag: 'Best seller' },
    { id: 'tee-red', name: 'Red game day tee', price: 28, note: 'Soft performance fabric', sizes: ['YM', 'YL', 'S', 'M', 'L', 'XL'] },
    { id: 'quarterzip', name: 'Coaches quarter zip', price: 62, note: 'Lightweight pullover', sizes: ['S', 'M', 'L', 'XL', '2XL'] },
    { id: 'hat', name: 'Navy trucker hat', price: 30, note: 'Snapback, one size', sizes: [] },
    { id: 'tee-sky', name: 'Sky blue fan tee', price: 26, note: 'Matches the Sunday uniforms', sizes: ['YM', 'YL', 'S', 'M', 'L', 'XL'], tag: 'New' },
    { id: 'bag', name: 'Bat backpack', price: 85, note: 'Two bat sleeves, helmet clip', sizes: [] },
    { id: 'crew', name: 'Softball mom crewneck', price: 48, note: 'Heather gray fleece', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 'tumbler', name: '30 oz tumbler', price: 32, note: 'Stainless, keeps ice all tournament', sizes: [] }
  ];
  P.store = function () {
    return pageHead('Team <span class="wm">store</span>', 'American Freedom gear for players, parents and fans. ' + sample('Sample items and prices')) +
      '<section class="sec sec--tight"><div class="wrap"><div class="shop">' + STORE.map(function (x) {
        return '<div class="item"><div class="item__pic"><img src="img/store/' + x.id + '.webp" loading="lazy" alt="' + esc(x.name) + '"></div><div class="item__b">' + (x.tag ? '<span class="tag tag--red item__tag">' + x.tag + '</span>' : '') + '<b>' + esc(x.name) + '</b><span>' + esc(x.note) + '</span><span class="item__p">$' + x.price + '</span>' +
          (x.sizes.length ? '<div class="sizes" role="group" aria-label="Size">' + x.sizes.map(function (z, i) { return '<button type="button" aria-pressed="' + (i === 2 ? 'true' : 'false') + '">' + z + '</button>'; }).join('') + '</div>' : '') +
          '<button type="button" class="btn btn--ink" data-add="' + x.id + '">Add to cart</button></div></div>';
      }).join('') + '</div><div class="cartbar" id="cartbar" hidden><span id="cartTxt"></span><button type="button" class="btn" id="cartGo">Check out</button></div>' +
      '<p class="form__ok" id="cartMsg" role="status" style="margin-top:14px">This is a sample store, so nothing was ordered. On the real site checkout runs through the club\'s own payment account or its app.</p>' +
      '<div class="pgrid" style="margin-top:44px"><div class="blk"><h2>The stores they use today</h2><p>Until the new store is live, orders still go through the club\'s current stores.</p><div class="hero__cta"><a class="btn btn--sm" href="' + A.club.fanWear + '" target="_blank" rel="noopener">Fan wear store</a><a class="btn btn--sm" href="' + A.club.teamStore + '" target="_blank" rel="noopener">Team apparel store</a></div></div>' +
      '<div class="blk blk--ink"><h2>Team orders</h2><p>Uniforms and equipment for a whole team go through ' + esc(A.teamOrders.name) + ', ' + esc(A.teamOrders.role) + ', <a href="tel:' + A.teamOrders.phone.replace(/\D/g, '') + '">' + A.teamOrders.phone + '</a>.</p><a class="btn" href="partners.html">Official partners ' + I.arrow + '</a></div></div>' +
      '</div></section>';
  };

  P.photos = function () {
    return pageHead('Photos', 'American Freedom teams from Texas, Colorado, Missouri and Nevada. Tap a photo to see it full size.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="gal">' + GALLERY.map(function (id, i) { return '<button type="button" data-lb="' + i + '" aria-label="Open photo ' + (i + 1) + '"><img src="' + ph(id, 1) + '" loading="' + (i < 6 ? 'eager' : 'lazy') + '" alt=""></button>'; }).join('') + '</div></div></section>' +
      '<dialog class="lb" id="lb"><div class="lb__in"><div class="lb__bar"><span id="lbN"></span><button type="button" id="lbX">Close</button></div><div class="lb__mid"><img id="lbImg" alt=""></div><div class="lb__nav"><button type="button" id="lbP">Previous</button><button type="button" id="lbNx">Next</button></div></div></dialog>';
  };

  P.partners = function () {
    var o = A.teamOrders;
    return pageHead('Partners', 'The brands and platforms every American Freedom team has access to.') +
      '<section class="sec sec--tight"><div class="wrap">' +
      '<div class="pgrid" style="margin-bottom:40px"><div class="blk blk--ink"><h2>Fan wear</h2><p>American Freedom gear for parents, grandparents and fans.</p><a class="btn" href="' + A.club.fanWear + '" target="_blank" rel="noopener">Open the fan wear store ' + I.arrow + '</a></div>' +
      '<div class="blk"><h2>Team apparel and equipment</h2><p>Team orders are processed through ' + esc(o.name) + ', ' + esc(o.role) + ', <a href="tel:' + o.phone.replace(/\D/g, '') + '">' + o.phone + '</a>. Partner stores are also inside the AF app.</p><a class="btn btn--ink" href="' + A.club.teamStore + '" target="_blank" rel="noopener">Open the team store ' + I.arrow + '</a></div></div>' +
      A.partners.map(function (g) { return '<h2 class="grouphead">' + esc(g[0]) + '</h2><div class="cards">' + g[1].map(function (x) { return '<div class="card"><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></div>'; }).join('') + '</div>'; }).join('') +
      '</div></section>';
  };

  P.doc = function () {
    var k = qs.get('d') === 'teaminfo' ? 'teaminfo' : 'handbook', d = (window.AF_DOCS || {})[k], heads = [], html = '', inList = false;
    d.blocks.forEach(function (b) { b[1] = String(b[1]).replace(/\s+[-–—]\s*$/, ':').replace(/\s+--\s+/g, ', ').replace(/\s+[-–—]\s+/g, ': '); });
    d.blocks.forEach(function (b, i) {
      if (b[0] !== 'li' && inList) { html += '</ul>'; inList = false; }
      if (b[0] === 'h') { heads.push([i, b[1]]); html += '<h2 id="s' + i + '">' + esc(b[1].charAt(0) + b[1].slice(1).toLowerCase()) + '</h2>'; }
      else if (b[0] === 's') html += '<h3>' + esc(b[1]) + '</h3>';
      else if (b[0] === 'li') { if (!inList) { html += '<ul>'; inList = true; } html += '<li>' + esc(b[1]) + '</li>'; }
      else html += '<p>' + esc(b[1]) + '</p>';
    });
    if (inList) html += '</ul>';
    var other = k === 'handbook' ? ['doc.html?d=teaminfo', 'Information for prospective teams'] : ['doc.html?d=handbook', 'Organizational handbook'];
    return pageHead(esc(d.title), 'From American Freedom Softball, in the club\'s own words.', ['join.html', 'Join us'], '<div class="ph__act noprint"><button type="button" class="btn btn--sm" data-print>Print or save as PDF</button><a class="btn btn--sm" href="' + other[0] + '">' + other[1] + '</a></div>') +
      '<section class="sec sec--tight"><div class="wrap"><div class="doc"><details class="toc noprint"' + (heads.length < 18 ? ' open' : '') + '><summary><b style="display:inline">Jump to a section (' + heads.length + ')</b></summary>' + heads.map(function (h) { return '<a href="#s' + h[0] + '">' + esc(h[1].charAt(0) + h[1].slice(1).toLowerCase()) + '</a>'; }).join('') + '</details>' + html + '</div></div></section>' + joinCta();
  };

  P.news = function () {
    return pageHead('News', 'From the club.') + '<section class="sec sec--tight"><div class="wrap narrow"><div class="nws">' + A.news.map(function (n) {
      return '<article class="nw"><p class="nw__d">' + esc(n.date) + '</p><h3>' + esc(n.title) + '</h3>' + paras(n.text) + '</article>';
    }).join('') + '</div><p class="note">These are the two posts on the current site. In the finished site, coaches post results and commitments from their phone and they show up here and on the team page.</p></div></section>';
  };

  P.contact = function () {
    return pageHead('Contact', 'Send a note and it reaches the right person, or call a director directly.') +
      '<section class="sec sec--tight"><div class="wrap split"><div class="blk blk--ink"><div class="blk__top"><h2>Send a message</h2>' + sample() + '</div>' +
      '<form class="form" data-sample novalidate><div class="two">' + field('cN', 'Your name', 'text', 1) + field('cE', 'Email', 'email', 1) + '</div><div class="two">' + field('cP', 'Phone', 'tel') +
      select('cT', 'This is about', ['Joining a team', 'Bringing my team to AF', 'Coaching', 'Recruiting a player', 'Lessons, camps or clinics', 'Facility and team rentals', 'Sponsorship', 'Something else']) + '</div>' +
      select('cR', 'Region', ['Not sure'].concat(A.regions.map(function (r) { return r.name; }))) + field('cM', 'Message', 'textarea', 1) + '<div><button class="btn btn--red" type="submit">Send</button></div>' + okMsg() + '</form></div>' +
      '<div class="side"><h2 class="grouphead">National</h2><div class="staff" style="grid-template-columns:1fr">' + A.leaders.map(function (l) { return staffRow(l.name, l.role, l, l.photo); }).join('') + '</div>' +
      '<h2 class="grouphead">Regional directors</h2><div class="staff" style="grid-template-columns:1fr">' + A.regions.filter(function (r) { return r.director; }).map(function (r) { return staffRow(r.director.name, r.name, r.director); }).join('') + '</div>' +
      '<div class="card"><h3>' + esc(A.facility.name) + '</h3><p>' + esc(A.facility.address) + '</p><a class="more" href="facility.html">The facility ' + I.arrow + '</a></div></div></div></section>';
  };

  P.app = function () {
    return pageHead('The AF <span class="wm">app</span>', 'Registration, payments and the partner stores live in the American Freedom app. This site and the app work as one.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="cards">' +
      [['Registration and payments', 'Families register and pay for the season in the app. Buttons on this site open the right screen for each team.'],
       ['Partner stores', '3N2 game wear and fan wear, Mizuno equipment, lululemon, Oakley and Lizard Skins are all in the app at club pricing.'],
       ['Recruiting tab', 'Grad Better college planning and each player\'s recruiting tools are in the Recruiting tab.']].map(function (x) { return '<div class="card"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      '<div class="pgrid" style="margin-top:22px"><div class="blk blk--ink"><div class="blk__top"><h2>Open the app</h2>' + sample('Links added at launch') + '</div><p>The App Store and Google Play buttons and the member sign in go here, connected to the club\'s app provider.</p></div>' +
      '<div class="blk"><h2>New to American Freedom?</h2><p>Start with the Join us page. Once a player is placed on a team, her family gets the app invite from the coach.</p><a class="btn btn--ink" href="join.html">Join us ' + I.arrow + '</a></div></div>' +
      '</div></section>';
  };

  /* ---------- render ---------- */
  var X = window.AF_EXT || { pages: {}, init: {}, blocks: {}, after: [] };
  var H = { A: A, D: D, TEAMS: TEAMS, REG: REG, TBY: TBY, PLAYERS: PLAYERS, PBY: PBY, PEOPLE: PEOPLE, COMMITS: COMMITS, qs: qs, page: page, esc: esc, slug: slug, ini: ini, ph: ph, shot: shot,
    pageHead: pageHead, sample: sample, paras: paras, field: field, select: select, okMsg: okMsg, teamRow: teamRow, eventRow: eventRow, staffRow: staffRow, playerRow: playerRow, I: I, MON: MON,
    sget: sget, sset: sset, joinCta: joinCta, AGES: AGES, coachOf: coachOf };
  Object.keys(X.pages || {}).forEach(function (k) { P[k] = function () { return X.pages[k](H); }; });
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  /* team, player, coach and handbook pages are shared as links: name the browser tab after what is on the page */
  var tabName = page === 'team' ? (TBY[qs.get('t')] || TEAMS[0]).name : page === 'player' ? (PBY[qs.get('p')] || PLAYERS[0]).name : page === 'coach' ? (PEOPLE[qs.get('c')] || PEOPLE['kevin-blaskowski']).name : (/^(doc)$/.test(page) || (page === 'showcases' && qs.get('e'))) && app.querySelector('main h1') ? app.querySelector('main h1').textContent : ''; /* textContent: innerText comes back in capitals */
  if (tabName) document.title = tabName.replace(/\s+/g, ' ').trim() + ' | American Freedom Softball';

  /* menu + more */
  var sheet = document.getElementById('sheet');
  document.getElementById('menuOpen').addEventListener('click', function () { sheet.classList.add('open'); document.documentElement.style.overflow = 'hidden'; document.getElementById('menuClose').focus(); });
  function closeMenu() { sheet.classList.remove('open'); document.documentElement.style.overflow = ''; }
  document.getElementById('menuClose').addEventListener('click', closeMenu);
  var moreBtn = document.getElementById('moreBtn'), morePanel = document.getElementById('morePanel');
  function closeMore(back) { if (morePanel.hidden) return; morePanel.hidden = true; moreBtn.setAttribute('aria-expanded', 'false'); if (back) moreBtn.focus(); }
  moreBtn.addEventListener('click', function () { var open = morePanel.hidden; morePanel.hidden = !open; moreBtn.setAttribute('aria-expanded', String(open)); });
  document.addEventListener('click', function (e) { if (!morePanel.hidden && !e.target.closest('#morePanel') && !e.target.closest('#moreBtn')) closeMore(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMore(true); closeMenu(); } });

  /* shared clicks: print, stars */
  var onStar = null;
  document.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-print]')) { window.print(); return; }
    var st = ev.target.closest('[data-star]');
    if (st) {
      ev.preventDefault();
      var l = shortlist(), id = st.dataset.star, i = l.indexOf(id);
      if (i > -1) l.splice(i, 1); else l.push(id);
      sset('af_list', l); st.setAttribute('aria-pressed', String(i < 0));
      var sp = st.querySelector('span'); if (sp) sp.textContent = i < 0 ? 'Saved to my list' : 'Save to my list';
      if (onStar) onStar();
    }
  });

  /* sample forms: check the required boxes, then say plainly that nothing was sent */
  function logForm(f, kind, extra) {
    var rec = { kind: kind, when: Date.now(), fields: [] };
    if (f) f.querySelectorAll('input,select,textarea').forEach(function (el) { var v = (el.value || '').trim(); if (!v || el.type === 'submit' || el.type === 'search') return; var lab = f.querySelector('label[for="' + el.id + '"]'); rec.fields.push([el.dataset.label || (lab ? lab.textContent : (el.name || el.id)), v]); });
    if (extra) rec.fields = extra.concat(rec.fields);
    var ib = sget('af_inbox', []); ib.unshift(rec); sset('af_inbox', ib.slice(0, 200));
  }
  document.querySelectorAll('form[data-sample]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      f.querySelectorAll('[required]').forEach(function (el) { var no = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim())); el.classList.toggle('bad', no); if (no && !bad) bad = el; });
      if (bad) { bad.focus(); return; }
      logForm(f, f.dataset.kind || { join: 'Join us', contact: 'Contact', camps: 'Camp sign up', player: 'Ask about a player', coach: 'Message to a coach' }[page] || 'Form');
      f.querySelector('.form__ok').classList.add('on');
    });
  });
  var jw = document.getElementById('jW');
  if (jw) jw.addEventListener('change', function () { document.querySelectorAll('[data-for]').forEach(function (el) { el.hidden = el.dataset.for !== jw.value; }); });

  /* store (sample cart) */
  var cart = [];
  document.addEventListener('click', function (ev) {
    var sz = ev.target.closest('.sizes button');
    if (sz) { sz.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === sz)); }); return; }
    var add = ev.target.closest('[data-add]');
    if (add) {
      var it = STORE.filter(function (x) { return x.id === add.dataset.add; })[0]; cart.push(it); add.textContent = 'Added';
      var bar = document.getElementById('cartbar'); bar.hidden = false;
      document.getElementById('cartTxt').textContent = cart.length + (cart.length === 1 ? ' item' : ' items') + ' / $' + cart.reduce(function (a, x) { return a + x.price; }, 0);
      return;
    }
    if (ev.target.closest('#cartGo')) { logForm(null, 'Store order', [['Items', cart.map(function (x) { return x.name; }).join(', ')], ['Total', '$' + cart.reduce(function (a, x) { return a + x.price; }, 0)]]); document.getElementById('cartMsg').classList.add('on'); document.getElementById('cartMsg').scrollIntoView({ block: 'center' }); return; }
    var cb = ev.target.closest('[data-camp]'); if (cb) { var kc = document.getElementById('kC'); if (kc) kc.value = cb.dataset.camp; }
  });

  /* lesson booking (sample: open times are made by a fixed pattern, bookings stay on this device) */
  var bkDays = document.getElementById('bkDays');
  if (bkDays) {
    var bw = 0, bd = null, bs = '', booked = sget('af_book', {});
    var DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], days = [];
    for (var di = 1; di <= 14; di++) { var dt = new Date(); dt.setDate(dt.getDate() + di); days.push(dt); }
    var key = function (d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
    var slotsFor = function (w, d) {
      var wd = d.getDay(), out = [];
      if (wd === 0 || (w === 1 && wd === 3) || (w === 2 && wd === 1)) return out;
      var times = wd === 6 ? ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'] : ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30', '7:00', '7:30'];
      times.forEach(function (t, i) { var taken = ((d.getDate() * 7 + i * 3 + w * 5) % 5) < 2; /* about 2 in 5 times taken, different each day */ out.push([t + (wd === 6 && i < 6 ? ' am' : ' pm'), taken]); });
      return out;
    };
    var openCount = function (w, d) { return slotsFor(w, d).filter(function (x) { return !x[1] && !booked[w + '|' + key(d) + '|' + x[0]]; }).length; };
    var bdraw = function () {
      /* open on the first day that still has a free time, never on a day marked Off */
      if (!bd || !openCount(bw, bd)) bd = days.filter(function (d) { return openCount(bw, d); })[0] || days[0];
      document.querySelectorAll('[data-who]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.who === bw)); });
      bkDays.innerHTML = days.map(function (d, i) { var n = slotsFor(bw, d).filter(function (x) { return !x[1] && !booked[bw + '|' + key(d) + '|' + x[0]]; }).length; return '<button type="button" data-day="' + i + '" aria-pressed="' + (key(d) === key(bd)) + '"' + (n ? '' : ' disabled') + '><i>' + DN[d.getDay()] + '</i><b>' + d.getDate() + '</b><small>' + (n ? n + ' open' : 'Off') + '</small></button>'; }).join('');
      document.getElementById('bkLab').textContent = A.instructors[bw].name + ', ' + DN[bd.getDay()] + ' ' + MON[bd.getMonth() + 1] + ' ' + bd.getDate() + ' / 30 minute lessons';
      document.getElementById('bkSlots').innerHTML = slotsFor(bw, bd).map(function (x) { var mine = booked[bw + '|' + key(bd) + '|' + x[0]]; return '<button type="button" data-slot="' + x[0] + '"' + (mine ? ' class="mine" disabled' : x[1] ? ' disabled' : '') + ' aria-pressed="' + (bs === x[0]) + '">' + (mine ? 'Yours ' : '') + x[0] + '</button>'; }).join('');
      document.getElementById('bkForm').hidden = !bs;
      if (bs) document.getElementById('bkPick').textContent = 'Lesson with ' + A.instructors[bw].name + ' on ' + DN[bd.getDay()] + ' ' + MON[bd.getMonth() + 1] + ' ' + bd.getDate() + ' at ' + bs;
    };
    document.addEventListener('click', function (ev) {
      var w = ev.target.closest('[data-who]'), pre = ev.target.closest('[data-bk]'), d = ev.target.closest('[data-day]'), sl = ev.target.closest('[data-slot]');
      if (w || pre) { bw = +(w ? w.dataset.who : pre.dataset.bk); bs = ''; bd = null; bdraw(); }
      else if (d) { bd = days[+d.dataset.day]; bs = ''; bdraw(); }
      else if (sl) { bs = sl.dataset.slot; document.getElementById('bkOk').classList.remove('on'); bdraw(); document.getElementById('bN').focus(); }
    });
    document.getElementById('bkF').addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      e.target.querySelectorAll('[required]').forEach(function (el) { var no = !el.value.trim(); el.classList.toggle('bad', no); if (no && !bad) bad = el; });
      if (bad) { bad.focus(); return; }
      booked[bw + '|' + key(bd) + '|' + bs] = 1; sset('af_book', booked);
      logForm(e.target, 'Lesson booking', [['Lesson', document.getElementById('bkPick').textContent]]);
      var ok = document.getElementById('bkOk'); ok.textContent = 'Reserved: ' + document.getElementById('bkPick').textContent + '. This is a sample, so nothing was sent and no one was charged.'; ok.classList.add('on'); bs = ''; bdraw();
    });
    bdraw();
  }

  /* photo gallery */
  var lb = document.getElementById('lb');
  if (lb) {
    var li = 0, lshow = function (i) { li = (i + GALLERY.length) % GALLERY.length; document.getElementById('lbImg').src = ph(GALLERY[li]); document.getElementById('lbN').textContent = (li + 1) + ' of ' + GALLERY.length; };
    document.addEventListener('click', function (ev) { var b = ev.target.closest('[data-lb]'); if (b) { lshow(+b.dataset.lb); lb.showModal(); } });
    document.getElementById('lbX').addEventListener('click', function () { lb.close(); });
    document.getElementById('lbP').addEventListener('click', function () { lshow(li - 1); });
    document.getElementById('lbNx').addEventListener('click', function () { lshow(li + 1); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') lshow(li + 1); if (e.key === 'ArrowLeft') lshow(li - 1); });
  }

  /* player board */
  if (page === 'players') {
    var F = { grad: qs.get('grad') || '', pos: qs.get('pos') || '', age: qs.get('age') || '', open: qs.get('open') || '', mine: '', r: qs.get('r') || '', q: '' }, shown = 60;
    var list = document.getElementById('pList'), moreB = document.getElementById('pMore'), fq = document.getElementById('fQ'), fr = document.getElementById('fR');
    fr.value = F.r;
    var draw = function () {
      var mine = shortlist(), q = F.q.toLowerCase();
      var out = PLAYERS.filter(function (p) {
        var t = TBY[p.team];
        return (!F.grad || p.grad === F.grad) && (!F.pos || p.groups.indexOf(F.pos) > -1) && (!F.age || t.age === F.age) && (!F.open || !p.commit) && (!F.mine || mine.indexOf(p.id) > -1) && (!F.r || t.reg === F.r) &&
          (!q || (p.name + ' ' + (p.home || '') + ' ' + (p.hs || '') + ' ' + t.name + ' ' + (p.commit || '')).toLowerCase().indexOf(q) > -1);
      }).sort(function (a, b) { return (a.grad || '9999').localeCompare(b.grad || '9999') || (a.l || '').localeCompare(b.l || ''); });
      document.getElementById('pCount').textContent = out.length;
      document.getElementById('mineN').textContent = mine.length;
      document.getElementById('mineBar').hidden = !F.mine || !mine.length;
      list.innerHTML = out.length ? out.slice(0, shown).map(playerRow).join('') : '<div class="empty"><h3>' + (F.mine ? 'Your list is empty' : 'No players match') + '</h3><p>' + (F.mine ? 'Tap the star on any player to save her here.' : 'Try clearing a filter.') + '</p></div>';
      moreB.hidden = out.length <= shown;
      document.querySelectorAll('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', String(F[b.dataset.f] === b.dataset.v)); });
    };
    document.querySelectorAll('[data-f]').forEach(function (b) { b.addEventListener('click', function () { F[b.dataset.f] = F[b.dataset.f] === b.dataset.v ? '' : b.dataset.v; shown = 60; draw(); }); });
    fq.addEventListener('input', function () { F.q = fq.value.trim(); shown = 60; draw(); });
    fr.addEventListener('change', function () { F.r = fr.value; shown = 60; draw(); });
    moreB.addEventListener('click', function () { shown += 60; draw(); });
    document.getElementById('pClear').addEventListener('click', function () { F = { grad: '', pos: '', age: '', open: '', mine: '', r: '', q: '' }; fq.value = ''; fr.value = ''; shown = 60; draw(); });
    document.getElementById('mineMail').addEventListener('click', function () {
      var body = shortlist().map(function (id) { var p = PBY[id], t = TBY[p.team]; return p.name + ', ' + (p.pos || '') + ', class of ' + (p.grad || '?') + ', ' + t.name + (coachOf(t) ? ' (Coach ' + coachOf(t) + ')' : ''); }).join('\n');
      location.href = 'mailto:?subject=' + encodeURIComponent('My American Freedom player list') + '&body=' + encodeURIComponent(body);
    });
    onStar = draw; draw();
  }

  /* commitments */
  if (page === 'commits') {
    var cdiv = '', ccol = '', cq = document.getElementById('cQ'), cl = document.getElementById('cList');
    var cdraw = function () {
      var q = cq.value.trim().toLowerCase(), years = {}, order = [];
      COMMITS.forEach(function (c) { if ((cdiv && c[3] !== cdiv) || (ccol && colKey(c[2]) !== ccol) || (q && (c[1] + ' ' + c[2] + ' ' + c[4]).toLowerCase().indexOf(q) < 0)) return; if (!years[c[0]]) { years[c[0]] = []; order.push(c[0]); } years[c[0]].push(c); });
      var tot = order.reduce(function (a, y) { return a + years[y].length; }, 0); document.getElementById('cHead').textContent = (ccol ? (document.querySelector('[data-col="' + ccol + '"] span') || {}).textContent + ': ' : cdiv ? DIVN[cdiv] + ': ' : 'All levels: ') + tot + ' players';
      document.querySelectorAll('[data-col]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.col === ccol)); });
      cl.innerHTML = order.length ? order.map(function (y, n) { return '<details class="cy"' + (n === 0 || q || cdiv ? ' open' : '') + '><summary>Class of ' + y + ' <span>' + years[y].length + (years[y].length === 1 ? ' player' : ' players') + '</span></summary><div class="cm">' + years[y].map(function (c) { return '<div class="cm__row">' + avatar(c[1]) + '<b>' + esc(c[1]) + '</b><i>' + esc(c[2]) + (c[4] ? ' / ' + esc(c[4]) : '') + '</i>' + (c[3] ? '<span class="tag' + (c[3] === 'D1' ? ' tag--ink' : '') + '">' + (c[3].charAt(0) === 'D' ? 'Div. ' + ['I', 'II', 'III'][+c[3].charAt(1) - 1] : c[3]) + '</span>' : '') + '</div>'; }).join('') + '</div></details>'; }).join('') : '<div class="empty" style="margin-top:22px"><h3>No matches</h3><p>Try a different name or college.</p></div>';
      document.querySelectorAll('[data-div]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.div === cdiv)); });
    };
    document.querySelectorAll('[data-div]').forEach(function (b) { b.addEventListener('click', function () { cdiv = cdiv === b.dataset.div ? '' : b.dataset.div; cdraw(); if (b.hasAttribute('data-jump') && cdiv) document.getElementById('cHead').scrollIntoView({ block: 'start' }); }); });
    document.querySelectorAll('[data-col]').forEach(function (b) { b.addEventListener('click', function () { ccol = ccol === b.dataset.col ? '' : b.dataset.col; cdraw(); if (ccol) document.getElementById('cHead').scrollIntoView({ block: 'start' }); }); });
    cq.addEventListener('input', cdraw); cdraw();
  }

  /* one feature failing must never take the menu, search or print buttons down with it */
  function safe(fn) { try { fn(H); } catch (e) { if (window.console) console.error(e); } }
  if (X.init && X.init[page]) safe(X.init[page]);
  (X.after || []).forEach(safe);

  /* search */
  var fd = document.getElementById('findDlg'), fqq = document.getElementById('findQ'), frr = document.getElementById('findR');
  var IDX = null;
  function buildIdx() {
    IDX = [];
    FOOT.forEach(function (g) { g[1].forEach(function (n) { if (!n[2]) IDX.push([n[1], 'Page', n[0], n[1]]); }); });
    A.regions.forEach(function (r) { IDX.push([r.name, 'Region, ' + r.teams.length + ' teams', 'teams.html?r=' + r.id, r.name + ' ' + r.st + (r.director ? ' ' + r.director.name : '')]); });
    TEAMS.forEach(function (t) { IDX.push([t.name, 'Team, ' + REG[t.reg].name + (coachOf(t) ? ', Coach ' + coachOf(t) : ''), 'team.html?t=' + t.id, t.name + ' ' + t.staff.map(function (s) { return s[0]; }).join(' ') + ' ' + REG[t.reg].name]); });
    PLAYERS.forEach(function (p) { var t = TBY[p.team]; IDX.push([p.name, 'Player, ' + t.name + (p.grad ? ', ' + p.grad : ''), 'player.html?p=' + p.id, p.name + ' ' + (p.home || '') + ' ' + (p.hs || '')]); });
    Object.keys(PEOPLE).forEach(function (k) { var p = PEOPLE[k]; IDX.push([p.name, p.roles[0] || ((p.teams[0][1] || 'Coach') + ', ' + p.teams[0][0].name), 'coach.html?c=' + k, p.name]); });
  }
  var findDraw = function () {
    var q = fqq.value.trim().toLowerCase();
    if (q.length < 2) { frr.innerHTML = '<p class="mute">Type a team, a player, a coach or a region.</p>'; return; }
    if (!IDX) buildIdx();
    var hits = IDX.filter(function (x) { return x[3].toLowerCase().indexOf(q) > -1; }).slice(0, 30);
    frr.innerHTML = hits.length ? hits.map(function (x) { return '<a href="' + x[2] + '"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></a>'; }).join('') : '<p>Nothing found for that.</p>';
  };
  document.getElementById('findOpen').addEventListener('click', function () { if (fd.showModal) fd.showModal(); else fd.setAttribute('open', ''); fqq.value = ''; findDraw(); fqq.focus(); });
  document.getElementById('findX').addEventListener('click', function () { fd.close(); });
  fd.addEventListener('click', function (e) { if (e.target === fd) fd.close(); });
  fqq.addEventListener('input', findDraw);
})();

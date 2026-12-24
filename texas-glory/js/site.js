/* Texas Glory Fastpitch sample site. Plain JS, no build step.
   data.js = teams, rosters, results (generated from the club's public pages). content.js = hand-entered club copy. This file draws each page. */
(function () {
  'use strict';
  var D = window.TG, X = window.TGX, C = X.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var KEY = 'txglory_';
  var AGES = ['18U', '16U', '14U', '12U', '10U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function sget(k) { try { return JSON.parse(localStorage.getItem(KEY + k)); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { } }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function halo() { return '<svg viewBox="0 0 30 14" aria-hidden="true"><ellipse cx="15" cy="7" rx="12.5" ry="4.6" fill="none" stroke="#b39a2e" stroke-width="2.6"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + halo() + '<span>' + t + '</span></p>'; }
  function pic(src, ratio, alt, full, cls, pos) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(alt) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + (/navy/.test(cls || '') ? ' on-dark' : '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, extra) { return '<div class="hd2">' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (extra || '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '" ' + (extra || '') + '>' + opts.map(function (o) { return Array.isArray(o) ? '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>' : '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function tel(p) { return 'tel:' + String(p).replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + String(p).replace(/\D/g, ''); }
  function initials(n) { var w = n.replace(/"[^"]*"/g, '').trim().split(/\s+/); return ((w[0] || '')[0] || '') + ((w.length > 1 ? w[w.length - 1] : '')[0] || ''); }
  function team(id) { for (var i = 0; i < D.teams.length; i++) if (D.teams[i].id === +id) return D.teams[i]; return null; }
  function region(t) { return D.regions[t.r]; }
  function regShort(r) { return r.replace('Home Base / DFW - North Texas', 'DFW / North Texas (home base)'); }
  function tname(t) { return t.id === 1 ? '18U Texas Glory' : t.n; }
  function isHS(c) { c = +c; return c >= 2027 && c <= 2030; }
  function pphoto(pid) { var p = D.pp[pid]; return p && p.ph ? 'img/players/' + pid + '.webp' : ''; }
  function placeCls(p) { return /^(1st|champ|co-?champ)/i.test(p) ? ' is-1' : (/qualif|pool winner|final 4/i.test(p) ? ' is-q' : ''); }
  function placeTxt(p) { return /qualif/i.test(p) ? 'Qualified' : p.replace(/Co-?Champs?/i, 'Co-Champs').replace(/^Champions?$/i, 'Champs'); }

  var players = null;
  function allPlayers() {
    if (players) return players;
    players = []; var seen = {};
    D.teams.forEach(function (t) { t.ro.forEach(function (r) { if (r[1] && !seen[r[1]]) { seen[r[1]] = 1; players.push({ num: r[0], id: r[1], name: r[2], hs: r[3], cls: r[4], pos: r[5], col: r[6], t: t }); } }); });
    return players;
  }
  function player(pid) { var a = allPlayers(); for (var i = 0; i < a.length; i++) if (a[i].id === +pid) return a[i]; return null; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Results'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps']];
  var MORE = [['coaches.html', 'Coaches'], ['about.html', 'About and The Glory Way'], ['shootout.html', 'Summer Shootout'], ['facility.html', 'The Halo'], ['news.html', 'News'], ['photos.html', 'Photos'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<div class="pipe pipe--thin" aria-hidden="true"></div><header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Texas Glory Fastpitch home"><img src="img/logo.png" alt="Texas Glory Fast-Pitch Softball" width="656" height="572"><b>Texas Glory<i>Fastpitch</i></b></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="teams.html">Find a team</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call the club: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div></div>';
  }
  function footer() {
    return '<div class="pipe" aria-hidden="true"></div><footer class="ft"><div class="wrap">' +
      '<div class="ft__top"><a class="ft__logo" href="index.html"><img src="img/logo.png" alt="Texas Glory Fast-Pitch Softball" width="656" height="572" loading="lazy"></a>' +
      '<p>Texas Glory Fastpitch, ' + C.city + '. Since ' + C.founded + '.<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__note">Sample site built for Texas Glory Fastpitch by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer><div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button" id="lbClose" aria-label="Close photo">&times;</button><img id="lbImg" alt=""><p id="lbCap"></p></div>';
  }
  function phero(title, sub, crumb) { return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>'; }
  function cta(h, p, btns) { return '<section class="cta"><div class="wrap"><div><h2>' + h + '</h2><p>' + p + '</p></div><div class="row">' + btns + '</div></div></section>'; }
  function tryCta() { return cta('Want to wear the halo?', 'The tryout request form is open all year. Pick a team or a region and a coach will contact you.', '<a class="btn btn--white" href="tryouts.html#request">Request a tryout</a><a class="btn btn--ghost" href="teams.html">Find a team</a>'); }

  function headCoach(t) { return t.l && t.c.length ? t.c[0][0] : ''; }
  function trow(t) {
    var sub = [regShort(region(t)).replace(' (home base)', '')]; if (headCoach(t)) sub.push('Coach ' + headCoach(t)); if (t.ro.length) sub.push(t.ro.length + ' players');
    return '<a class="trow" href="team.html?t=' + t.id + '">' + (t.img ? '<div class="pic"><img src="img/teams/' + t.id + '.webp" alt="" loading="lazy"></div>' : '<div class="trow__mono" aria-hidden="true">' + t.a + '</div>') +
      '<div><b>' + esc(tname(t)) + '</b><span>' + esc(sub.join(' · ')) + '</span></div><i aria-hidden="true"></i></a>';
  }
  function tcard(t) { return '<a class="tcard" href="team.html?t=' + t.id + '">' + pic('img/teams/' + t.id + '.webp', '2/1', tname(t)) + '<div class="tcard__b"><b>' + esc(tname(t)) + '</b><span>' + esc(regShort(region(t))) + (headCoach(t) ? ' · Coach ' + esc(headCoach(t)) : '') + '</span></div></a>'; }
  function pmono(name, small) { return '<div class="pmono" aria-hidden="true">' + esc(initials(name).toUpperCase()) + (small ? '<small>' + esc(small) + '</small>' : '') + '</div>'; }
  function pcard(p) {
    var ph = pphoto(p.id);
    return '<a class="pcard" href="player.html?p=' + p.id + '">' + (ph ? '<div class="pic"><img src="' + ph + '" alt="' + esc(p.name) + '" loading="lazy" width="300" height="400"></div>' : pmono(p.name, 'Class of ' + p.cls)) +
      '<div class="pcard__b"><b>' + esc(p.name) + '</b><span>' + esc(p.cls + ' · ' + (p.pos || 'Player')) + '</span><span>' + esc(tname(p.t)) + '</span>' + (p.col ? '<em>Committed: ' + esc(p.col) + '</em>' : '') + '</div></a>';
  }
  function cmtCard(c) {
    var inner = (c[6] ? '<div class="pic"><img src="img/players/' + c[0] + '.webp" alt="' + esc(c[1]) + '" loading="lazy" width="300" height="400"></div>' : pmono(c[1])) + '<div class="cmt__b"><b>' + esc(c[1]) + '</b><span>' + esc(c[4]) + '</span><i>Class of ' + c[2] + (c[3] ? ' · ' + esc(c[3]) : '') + '</i></div>';
    var p = player(c[0]);
    return p && isHS(p.cls) ? '<a class="cmt" href="player.html?p=' + c[0] + '">' + inner + '</a>' : '<div class="cmt">' + inner + '</div>';
  }
  function resRow(r) { return '<li><div class="res__p' + placeCls(r[3]) + '">' + esc(placeTxt(r[3])) + '</div><div><b>' + (r[4] ? '<a href="team.html?t=' + r[4] + '" style="color:inherit">' + esc(r[1]) + '</a>' : esc(r[1])) + '</b><span>' + esc(r[0]) + ' · ' + esc(r[2]) + '</span></div></li>'; }
  function coachCards(t) {
    return '<div class="coach">' + t.c.map(function (c) {
      return '<div class="coach__c"><div class="mono" aria-hidden="true">' + esc(initials(c[0]).toUpperCase()) + '</div><div><b>' + esc(c[0]) + '</b>' +
        (c[3] && X.bios[c[3]] ? '<a href="coaches.html#bio-' + c[3] + '">Read bio</a>' : '') + (c[2] ? '<a href="' + tel(c[2]) + '">' + esc(c[2]) + '</a>' : '') + (c[1] ? '<a href="mailto:' + esc(c[1]) + '">' + esc(c[1]) + '</a>' : '') + '</div></div>';
    }).join('') + '</div>';
  }
  function teamOptions(filter) { return D.teams.filter(filter || function () { return true; }).map(function (t) { return [t.id, tname(t) + ' (' + regShort(region(t)).replace(' (home base)', '') + ')']; }); }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var feat = [287, 2, 6, 309, 198, 451].map(team).filter(function (t) { return t && t.img; });
    var recent = D.res.slice(0, 60).filter(function (r) { return /^(1st|champ|co-?champ|2nd)/i.test(r[3]); }).slice(0, 6);
    var cm = (window.TGC || []).filter(function (c) { return c[6] && c[2] >= 2027; }).slice(0, 14);
    return '<section class="hero"><div class="hero__grid">' +
      '<div class="hero__ph"><img src="img/teams/1.webp" alt="18U Texas Glory team photo, fall 2026" width="800" height="400" fetchpriority="high"><span class="hero__tag">18U Texas Glory</span></div>' +
      '<div class="hero__b">' + eyebrow('2026 USA Softball Gold National Champions') + '<h1>Be your <em>best.</em></h1>' +
      '<p class="hero__sub">Texas Glory Fastpitch. Girls travel softball out of McKinney, Texas since May 2000, with ' + D.teams.length + ' teams from 10U to 18U and ' + D.nCommits.toLocaleString() + ' players sent on to college ball.</p>' +
      '<div class="row"><a class="btn btn--red" href="teams.html">Find a team</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div>' +
      '<p class="hero__cap">Photo: 18U Texas Glory after qualifying for the 2027 Alliance championship series, October 2026.</p></div></div></section>' +
      '<div class="tick" aria-label="Club headlines"><ul>' + X.ticker.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<section class="finder on-dark"><div class="wrap"><h2>Find your team in two taps</h2><p>' + D.teams.length + ' Texas Glory teams in ' + D.regions.length + ' regions. Pick an age, a region, or type a coach\'s name.</p>' +
      '<div class="chips" role="group" aria-label="Age group">' + AGES.map(function (a) { return '<a class="chip" href="teams.html?a=' + a + '">' + a + '</a>'; }).join('') + '<a class="chip" href="teams.html">All teams</a></div>' +
      '<form class="finder__row" action="teams.html" method="get">' + select('r', 'Region', [['', 'All ' + D.regions.length + ' regions']].concat(D.regions.map(function (r, i) { return [i, regShort(r)]; }))) + field('q', 'Team or coach', 'search', 'placeholder="Try Gold, Houston or Rhodes"') + '<button class="btn btn--white" type="submit">Show teams</button></form></div></section>' +
      sec('sec--white', hd2('On the record', 'Since May 2000', 'Every number here is from the club\'s own pages.') + '<div class="proof">' + X.proof.map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('') + '</div>') +
      sec('', hd2('Next level', 'Committed', D.nCommits.toLocaleString() + ' Glory players have committed to ' + D.nColleges + ' colleges. Search every one by name, class or school.', '<a class="lnk" href="commits.html">See all commitments</a>') +
        '<div class="ribbon" tabindex="0" aria-label="Recent commitments, swipe sideways">' + cm.map(cmtCard).join('') + '</div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('2026 results', 'Winning this fall', 'The club posted ' + D.nRes2026 + ' tournament results in 2026. These are the latest titles and finals.', '<a class="lnk" href="schedule.html">All results and history</a>') + '</div><ul class="res">' + recent.map(resRow).join('') + '</ul></div>') +
      sec('sec--bone', hd2('Teams', 'Home base: DFW', 'Every team has its own page with the roster, coaches, schedule and results.', '<a class="lnk" href="teams.html">All ' + D.teams.length + ' teams</a>') + '<div class="tcards">' + feat.map(tcard).join('') + '</div>') +
      sec('sec--white', '<div class="split"><div>' + hd2('The Glory Way', '36 fundamentals', 'Twelve for leadership, twelve mechanical and twelve for the mental game. It is how every Glory team is coached.') + '<ul class="ticks"><li>' + X.way[0][1][2] + '</li><li>' + X.way[2][1][0] + '</li><li>' + X.way[1][1][10] + '</li></ul><a class="btn btn--blue" href="about.html#way">Read The Glory Way</a></div>' +
        '<div>' + pic('img/club2.webp', '1600/646', 'Texas Glory team photo from the club\'s home page', 'img/club2.webp') + '<p class="cap">From the club\'s home page.</p></div></div>') +
      sec('', '<div class="split"><div>' + hd2('Tryouts', '2026/2027 tryouts', '18U, 16U and 14U tryouts are held each August at The Halo in Gunter. 12U, 10U and 8U players contact teams directly or use the request form.') + '<a class="btn btn--red" href="tryouts.html">Tryout details and request form</a></div>' +
        '<div>' + hd2('Camps', 'Skills and Drills', 'An intro to fast-pitch for athletes born 2015 to 2018. $40 a session at The Halo, t-shirt included.') + '<a class="btn btn--line" href="camps.html">Camps and college exposure</a></div></div>') +
      sec('sec--bone', hd2('Glory news', 'From the November newsletter', '', '<a class="lnk" href="news.html">All news</a>') + '<div class="news">' + X.news.slice(0, 4).map(newsItem).join('') + '</div>') +
      tryCta();
  };
  function newsItem(n) { return '<article class="nitem"><time>' + esc(n.d) + '</time><h3>' + esc(n.h) + '</h3><p>' + esc(n.t) + '</p></article>'; }

  /* ---------- TEAMS ---------- */
  P.teams = function () {
    return phero('Teams', D.teams.length + ' Texas Glory teams in ' + D.regions.length + ' regions. Filter by age or region, or search a team or coach.') +
      '<div class="sticky"><div class="wrap">' +
      '<div class="chips" id="ageChips" role="group" aria-label="Age group"><button class="chip" data-a="" aria-pressed="true">All ages</button>' + AGES.map(function (a) { return '<button class="chip" data-a="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div>' +
      '<div class="two" style="margin-top:8px">' + select('fr', 'Region', [['', 'All regions']].concat(D.regions.map(function (r, i) { return [i, regShort(r) + ' (' + D.teams.filter(function (t) { return t.r === i; }).length + ')']; }))) + field('fq', 'Search', 'search', 'placeholder="Team or coach"') + '</div>' +
      '</div></div>' +
      sec('', '<p class="count" id="tcount" aria-live="polite"></p><div class="tlist" id="tlist"></div><p class="fine" style="margin-top:16px">Team names and regions are exactly as the club lists them. Age chips group teams by the age or birth year in each name.</p>') + tryCta();
  };
  function teamsInit() {
    var st = { a: qs('a') || '', r: qs('r') || '', q: qs('q') || '' };
    var chips = document.querySelectorAll('#ageChips .chip'), fr = document.getElementById('fr'), fq = document.getElementById('fq');
    fr.value = st.r; fq.value = st.q;
    function draw() {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-a') === st.a ? 'true' : 'false'); });
      var q = st.q.trim().toLowerCase();
      var list = D.teams.filter(function (t) {
        if (st.a && t.a !== st.a) return false;
        if (st.r !== '' && t.r !== +st.r) return false;
        if (q) { var hay = (t.n + ' ' + region(t) + ' ' + t.c.map(function (c) { return c[0]; }).join(' ')).toLowerCase(); if (hay.indexOf(q) < 0) return false; }
        return true;
      });
      document.getElementById('tcount').textContent = list.length === D.teams.length ? 'All ' + list.length + ' teams' : (list.length === 1 ? '1 team matches' : list.length + ' teams match');
      document.getElementById('tlist').innerHTML = list.length ? list.map(trow).join('') : '<div class="empty">No team matches that. Clear a filter, or <a href="tryouts.html#request">send a tryout request</a> and the club will point you to the right coach.</div>';
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { st.a = c.getAttribute('data-a'); draw(); }); });
    fr.addEventListener('change', function () { st.r = fr.value; draw(); });
    fq.addEventListener('input', function () { st.q = fq.value; draw(); });
    draw();
  }

  /* ---------- TEAM ---------- */
  P.team = function () {
    var t = team(qs('t')) || team(1), hc = t.l ? t.c[0] : null;
    var hsAge = t.a === '18U' || t.a === '16U';
    var ros = t.ro.length ? '<ul class="ros">' + t.ro.map(function (r) {
      var hs = isHS(r[4]), line = [r[4], r[5]].filter(Boolean);
      if (hs && r[3]) line.push(r[3]);
      return '<li><div class="ros__n">' + esc(r[0]) + '</div><div><b>' + (hs && r[1] ? '<a href="player.html?p=' + r[1] + '">' + esc(r[2]) + '</a>' : esc(r[2])) + '</b><span>' + esc(line.join(' · ')) + '</span>' + (r[6] ? '<em>' + esc(r[6]) + '</em>' : '') + '</div></li>';
    }).join('') + '</ul>' : '<div class="empty"><b>Roster not posted yet.</b> The club\'s page for this team has no roster today. When the coach adds players they show here with number, class and position, and high school age players get their own recruiting page.</div>';
    var commits = t.ro.filter(function (r) { return r[6]; }).length;
    return phero(esc(tname(t)), esc(regShort(region(t))) + (hc ? ' · Coach ' + esc(hc[0]) : ''), '<a href="teams.html">Teams</a> / ' + t.a) +
      sec('sec--white', '<div class="split split--wide"><div>' + (t.img ? pic('img/teams/' + t.id + '.webp', '2/1', tname(t) + ' team photo', 'img/teams/' + t.id + '.webp') + '<p class="cap">Team photo from the club\'s team page.</p>' : '<div class="empty">Team photo goes here. The club has not posted one for this team.</div>') + '</div>' +
        '<div><dl class="facts"><div><dt>Region</dt><dd>' + esc(regShort(region(t))) + '</dd></div><div><dt>Roster</dt><dd>' + (t.ro.length ? t.ro.length + ' players' + (commits ? ', ' + commits + ' committed' : '') : 'Not posted yet') + '</dd></div>' + (t.h.length ? '<div><dt>Latest</dt><dd>' + esc(t.h[0][1]) + ': ' + esc(t.h[0][2]) + '</dd></div>' : '') + '</dl>' +
        '<div class="row"><a class="btn btn--red" href="tryouts.html?t=' + t.id + '#request">Ask about a tryout</a>' + (hc && hc[2] ? '<a class="btn btn--line" href="' + sms(hc[2]) + '">Text Coach ' + esc(hc[0].split(' ').slice(-1)[0]) + '</a>' : '') + '</div></div></div>') +
      sec('', hd2('2026 roster', 'Players', hsAge ? 'Tap a player for her recruiting page.' : '') + ros) +
      (t.c.length ? sec('sec--bone', hd2('Staff', 'Coaches', 'Contact details as posted on the club\'s Coaches and Contacts page.') + coachCards(t)) : '') +
      sec('sec--white', '<div class="split"><div>' + hd2('Fall 2026', 'Schedule') + (t.s.length ? '<ul class="evl">' + t.s.map(function (e) { return '<li><time>' + esc(e[0].replace(/(January|February|March|April|June|July|August|September|October|November|December)/, function (m) { return m.slice(0, 3); })) + '</time><div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></div></li>'; }).join('') + '</ul><p class="fine">As posted on the club\'s team page. 2027 dates show here when the coach adds them.</p>' : '<div class="empty">No schedule posted for this team yet.</div>') + '</div>' +
        '<div>' + hd2('Results', 'Top finishes') + (t.h.length ? '<ul class="res">' + t.h.slice(0, 12).map(function (h) { return '<li><div class="res__p' + placeCls(h[2]) + '">' + esc(placeTxt(h[2])) + '</div><div><b>' + esc(h[1]) + '</b><span>' + esc(h[0]) + '</span></div></li>'; }).join('') + '</ul><p class="fine">Highlights from this team\'s result history on the club site: titles, top five finishes and qualifiers.</p>' : '<div class="empty">No results posted for this team yet.</div>') + '</div></div>') + tryCta();
  };

  /* ---------- PLAYERS BOARD ---------- */
  P.players = function () {
    var list = allPlayers().filter(function (p) { return isHS(p.cls); });
    return phero('Players', 'For college coaches: ' + list.length + ' high school age Texas Glory players, classes of 2027 to 2030. Filter, then tap a player for her page.') +
      sec('', '<div class="chips" id="clsChips" role="group" aria-label="Class"><button class="chip" data-c="" aria-pressed="true">All classes</button>' + [2027, 2028, 2029, 2030].map(function (y) { return '<button class="chip" data-c="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="filters" style="margin-top:8px">' + field('pq', 'Search', 'search', 'placeholder="Player, high school or college"') + select('ppos', 'Position', [['', 'Any position'], ['HP', 'Pitcher'], ['C', 'Catcher'], ['1B', 'First base'], ['2B', 'Second base'], ['3B', 'Third base'], ['SS', 'Shortstop'], ['OF', 'Outfield']]) + select('pst', 'Status', [['', 'Committed and uncommitted'], ['u', 'Uncommitted only'], ['c', 'Committed only']]) + select('preg', 'Region', [['', 'All regions']].concat(D.regions.map(function (r, i) { return [i, regShort(r)]; }))) + '</div>' +
        '<p class="count" id="pcount" aria-live="polite"></p><div class="board" id="board"></div><div class="more"><button class="btn btn--line" id="pmore" type="button">Show more players</button></div>' +
        '<p class="fine" style="margin-top:18px">Names, classes, positions, high schools and commitments are as posted on the club\'s team rosters. Photos are the club\'s own roster headshots, shown for 16U and 18U players only. Want to see what a full profile can hold? Open the <a href="player.html?p=sample">sample player page</a>.</p>');
  };
  function playersInit() {
    var all = allPlayers().filter(function (p) { return isHS(p.cls); });
    all.sort(function (a, b) { var pa = pphoto(a.id) ? 0 : 1, pb = pphoto(b.id) ? 0 : 1; return pa - pb || a.cls - b.cls || a.name.localeCompare(b.name); });
    var st = { c: qs('c') || '', q: '', pos: '', s: '', r: '', n: 30 };
    var chips = document.querySelectorAll('#clsChips .chip');
    function draw() {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-c') === st.c ? 'true' : 'false'); });
      var q = st.q.trim().toLowerCase();
      var list = all.filter(function (p) {
        if (st.c && p.cls !== st.c) return false;
        if (st.pos && (' ' + p.pos + ' ').indexOf(st.pos === 'C' ? ' C ' : st.pos) < 0) return false;
        if (st.s === 'u' && p.col) return false; if (st.s === 'c' && !p.col) return false;
        if (st.r !== '' && p.t.r !== +st.r) return false;
        if (q && (p.name + ' ' + p.hs + ' ' + p.col + ' ' + p.t.n).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      document.getElementById('pcount').textContent = list.length + (list.length === 1 ? ' player' : ' players');
      document.getElementById('board').innerHTML = list.length ? list.slice(0, st.n).map(pcard).join('') : '<div class="empty" style="grid-column:1/-1">No player matches. Clear a filter and try again.</div>';
      document.getElementById('pmore').hidden = list.length <= st.n;
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { st.c = c.getAttribute('data-c'); st.n = 30; draw(); }); });
    [['pq', 'q', 'input'], ['ppos', 'pos', 'change'], ['pst', 's', 'change'], ['preg', 'r', 'change']].forEach(function (f) { document.getElementById(f[0]).addEventListener(f[2], function (e) { st[f[1]] = e.target.value; st.n = 30; draw(); }); });
    document.getElementById('pmore').addEventListener('click', function () { st.n += 30; draw(); });
    draw();
  }

  /* ---------- PLAYER ---------- */
  var SAMPLE = { name: 'Sample Player', cls: '2028', pos: 'SS 2B', num: '00', hs: 'Sample High School', ht: '5\'6', b: 'Left', t: 'Right', meas: [['Home to first', '2.85'], ['Overhand velocity', '62 mph'], ['Exit velocity', '68 mph'], ['Pop time', 'n/a']], acc: ['2026 District Newcomer of the Year', '2026 Academic All-District', 'Texas Glory Summer Shootout All-Tournament Team'], about: 'This paragraph is where a player says who she is, what she wants to study and what kind of program she is looking for. Coaches read it in the stands between games.' };
  P.player = function () {
    var id = qs('p'), s = id === 'sample', p = s ? null : player(id);
    if (!s && (!p || !isHS(p.cls))) { s = true; }
    if (s) {
      var t1 = team(287);
      return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">Players</a> / Sample profile</p><div class="pp"><div class="pp__ph">' + pmono('Sample Player', 'Photo goes here') + '</div><div><h1>Sample Player ' + smp() + '</h1><span class="badge badge--gold">Uncommitted</span><p>Class of ' + SAMPLE.cls + ' · ' + SAMPLE.pos + ' · #' + SAMPLE.num + '</p><p class="fine">This page is a made-up player, built to show everything a Texas Glory recruiting page can hold. No real player is described here.</p></div></div></div></section>' +
        sec('sec--white', '<div class="split"><div>' + hd2('Measurables', 'The numbers ' + smp()) + '<div class="meas">' + SAMPLE.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><dl class="facts" style="margin-top:14px"><div><dt>Bats / Throws</dt><dd>' + SAMPLE.b + ' / ' + SAMPLE.t + '</dd></div><div><dt>Height</dt><dd>' + SAMPLE.ht + '</dd></div><div><dt>High school</dt><dd>' + SAMPLE.hs + '</dd></div><div><dt>Team</dt><dd>A Texas Glory team</dd></div><div><dt>Skills clip</dt><dd>A link to her video opens in a new tab. Nothing plays on its own.</dd></div></dl></div>' +
          '<div>' + hd2('About', 'In her words ' + smp()) + '<p>' + SAMPLE.about + '</p><h3 class="h3">Accomplishments ' + smp() + '</h3><ul class="acc">' + SAMPLE.acc.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul></div></div>') +
        sec('sec--navy', '<div class="split"><div>' + hd2('For college coaches', 'Ask about this player', 'The message goes to her Texas Glory coach, never to the player.') + '</div><form class="sample-form">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<button class="btn btn--white" type="submit">Send to her coach</button>' + formNote() + '</form></div>') +
        sec('', '<p class="center"><a class="btn btn--blue" href="players.html">Back to the real players board</a></p>');
    }
    var t = p.t, x = D.pp[p.id] || {}, ph = pphoto(p.id), hc = t.l ? t.c[0] : null;
    var facts = [['Team', '<a href="team.html?t=' + t.id + '">' + esc(tname(t)) + '</a>'], ['Class', esc(p.cls)], ['Position', esc(p.pos || '')]];
    if (p.hs) facts.push(['High school', esc(p.hs)]);
    if (x.b || x.t) facts.push(['Bats / Throws', esc((x.b || '?') + ' / ' + (x.t || '?'))]);
    if (x.ht) facts.push(['Height', esc(x.ht)]);
    if (hc) facts.push(['Club coach', esc(hc[0])]);
    var tourn = t.s.filter(function (e) { return !/practice|tryout|workout|scrimmage/i.test(e[1]); });
    return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">Players</a> / <a href="team.html?t=' + t.id + '">' + esc(tname(t)) + '</a></p><div class="pp"><div class="pp__ph">' + (ph ? '<div class="pic"><img src="' + ph + '" alt="' + esc(p.name) + '" width="300" height="400" style="object-position:50% 12%"></div>' : pmono(p.name, '#' + p.num)) + '</div>' +
      '<div><h1>' + esc(p.name) + '</h1>' + (p.col ? '<span class="badge">Committed to ' + esc(p.col) + '</span>' : '<span class="badge badge--gold">Uncommitted</span>') + '<p>Class of ' + esc(p.cls) + ' · ' + esc(p.pos || 'Player') + ' · #' + esc(p.num) + '</p></div></div></div></section>' +
      sec('sec--white', '<div class="split"><div>' + hd2('Profile', 'The basics') + '<dl class="facts">' + facts.filter(function (f) { return f[1]; }).map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl><p class="fine" style="margin-top:10px">Only what the club posts on her team roster and player page is shown. No contact details for players.</p></div>' +
        '<div>' + (x.acc ? hd2('Honors', 'Accomplishments') + '<ul class="acc">' + x.acc.slice(0, 10).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' + (x.accn > 10 ? '<p class="fine" style="margin-top:8px">' + (x.accn - 10) + ' more on the club\'s player page.</p>' : '') : hd2('Honors', 'Accomplishments') + '<div class="empty">Nothing posted yet. Awards and honors show here as the club adds them.</div>') + '</div></div>') +
      sec('', '<div class="split"><div>' + hd2('Where to watch her', esc(tname(t))) + (tourn.length ? '<ul class="evl">' + tourn.map(function (e) { return '<li><time>' + esc(e[0].replace(/([A-Z][a-z]{2})[a-z]+/, '$1')) + '</time><div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></div></li>'; }).join('') + '</ul><p class="fine">Fall 2026 events as posted on the club\'s team page.</p>' : '<div class="empty">No events posted for this team yet.</div>') + '</div>' +
        '<div>' + hd2('Team results', 'Top finishes') + (t.h.length ? '<ul class="res">' + t.h.slice(0, 6).map(function (h) { return '<li><div class="res__p' + placeCls(h[2]) + '">' + esc(placeTxt(h[2])) + '</div><div><b>' + esc(h[1]) + '</b><span>' + esc(h[0]) + '</span></div></li>'; }).join('') + '</ul>' : '<div class="empty">No results posted yet.</div>') + '</div></div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('For college coaches', 'Ask about ' + esc(p.name.split(' ')[0]), 'Your note goes to her Texas Glory coach' + (hc ? ', ' + esc(hc[0]) : '') + '. Never to the player.') + '</div><form class="sample-form">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + field('c_email', 'Email', 'email', 'required') + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg"></textarea></div><button class="btn btn--white" type="submit">Send to her coach</button>' + formNote() + '</form></div>');
  };

  /* ---------- COMMITS ---------- */
  P.commits = function () {
    var yrs = []; window.TGC.forEach(function (c) { if (yrs.indexOf(c[2]) < 0) yrs.push(c[2]); });
    return phero('College commitments', D.nCommits.toLocaleString() + ' Texas Glory players, ' + D.nColleges + ' colleges, classes of ' + yrs[yrs.length - 1] + ' to ' + yrs[0] + '. Straight from the club\'s alumni list.') +
      sec('', field('cq', 'Search a player or a college', 'search', 'placeholder="Try Oklahoma, Baylor or a last name"') +
        '<div class="chips" id="yrChips" role="group" aria-label="Class"><button class="chip" data-y="new" aria-pressed="true">2027 and 2028</button>' + yrs.map(function (y) { return '<button class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div>' +
        '<p class="count" id="ccount" aria-live="polite"></p><div id="cout"></div><div class="more"><button class="btn btn--line" id="cmore" type="button">Show more</button></div>') +
      sec('sec--navy', hd2('Where they go', 'Most common destinations', 'Counted from the club\'s alumni list.') + '<ul class="dest">' + D.dest.map(function (d) { return '<li><span>' + esc(d[0]) + '</span><b>' + d[1] + '</b></li>'; }).join('') + '</ul>') +
      sec('sec--white', hd2('Player accolades', 'Earned in high school and college', 'Counts from the club\'s Player Accolades page.') + '<div class="proof">' + X.accolades.map(function (a) { return '<div><b>' + a[0] + '</b><span>' + a[1] + '</span></div>'; }).join('') + '</div>') + tryCta();
  };
  function commitsInit() {
    var st = { y: 'new', q: '', n: 60 }, chips = document.querySelectorAll('#yrChips .chip');
    function draw() {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', !st.q.trim() && c.getAttribute('data-y') === String(st.y) ? 'true' : 'false'); });
      var q = st.q.trim().toLowerCase();
      var list = window.TGC.filter(function (c) { return q ? (c[1] + ' ' + c[4]).toLowerCase().indexOf(q) >= 0 : (st.y === 'new' ? c[2] >= 2027 : c[2] === +st.y); });
      document.getElementById('ccount').textContent = list.length + (list.length === 1 ? ' commitment' : ' commitments') + (q ? ' match "' + st.q.trim() + '"' : (st.y === 'new' ? ', classes of 2027 and 2028' : ', class of ' + st.y));
      var cards = !q && (st.y === 'new' || +st.y >= 2026), out;
      if (!list.length) out = '<div class="empty">No match. Try a last name or a school.</div>';
      else if (cards) out = '<div class="cgrid">' + list.slice(0, st.n).map(cmtCard).join('') + '</div>';
      else out = '<ul class="clist">' + list.slice(0, st.n * 2).map(function (c) { return '<li><b>' + esc(c[1]) + '</b><span>' + esc(c[4]) + (q ? ' · ' + c[2] : '') + '</span></li>'; }).join('') + '</ul>';
      document.getElementById('cout').innerHTML = out;
      document.getElementById('cmore').hidden = list.length <= (cards ? st.n : st.n * 2);
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { var y = c.getAttribute('data-y'); st.y = y === 'new' ? y : +y; st.q = ''; document.getElementById('cq').value = ''; st.n = 60; draw(); }); });
    document.getElementById('cq').addEventListener('input', function (e) { st.q = e.target.value; st.n = 60; draw(); });
    document.getElementById('cmore').addEventListener('click', function () { st.n += 60; draw(); });
    draw();
  }

  /* ---------- SCHEDULE AND RESULTS ---------- */
  P.schedule = function () {
    var byYear = {}; D.big.forEach(function (b) { var y = b.slice(0, 4); if (!/^\d{4}$/.test(y)) y = 'Rankings'; (byYear[y] = byYear[y] || []).push(b); });
    var years = Object.keys(byYear).filter(function (y) { return y !== 'Rankings'; }).sort().reverse();
    var withSched = D.teams.filter(function (t) { return t.s.length; });
    return phero('Results and schedule', 'The club posted ' + D.nRes2026 + ' tournament results in 2026. Titles, top five finishes and qualifiers are shown here.') +
      sec('', hd2('2026', 'Tournament results', 'Results shown are highlights: championships, top five finishes and national qualifiers.') +
        '<div class="chips" id="rChips" role="group" aria-label="Age group"><button class="chip" data-a="" aria-pressed="true">All ages</button>' + AGES.map(function (a) { return '<button class="chip" data-a="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '<button class="chip" data-a="1" aria-pressed="false">Titles only</button></div>' +
        '<p class="count" id="rcount" aria-live="polite"></p><ul class="res res--2" id="rlist"></ul><div class="more"><button class="btn btn--line" id="rmore" type="button">Show more results</button></div>') +
      sec('sec--bone', hd2('Team schedules', 'Fall 2026 by team', 'Pick a team to see the schedule its coach posted. 2027 dates show here as coaches add them.') + select('sTeam', 'Team', withSched.map(function (t) { return [t.id, tname(t) + ' (' + regShort(region(t)).replace(' (home base)', '') + ')']; })) + '<div id="sOut"></div>') +
      sec('sec--white', hd2('Big event history', 'Since 2001', 'From the club\'s Big Event Results page.') + years.map(function (y, i) { return '<details class="fold"' + (i === 0 ? ' open' : '') + '><summary>' + y + '<small>' + byYear[y].length + ' listed</small></summary><ul>' + byYear[y].map(function (b) { return '<li>' + esc(b.replace(/^\d{4}\s*-?\s*/, '')) + '</li>'; }).join('') + '</ul></details>'; }).join('')) + tryCta();
  };
  function scheduleInit() {
    var st = { a: '', n: 24 }, chips = document.querySelectorAll('#rChips .chip');
    function draw() {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-a') === st.a ? 'true' : 'false'); });
      var list = D.res.filter(function (r) { if (!st.a) return true; if (st.a === '1') return /^(1st|champ|co-?champ)/i.test(r[3]); return new RegExp('\\b' + st.a.replace('U', '') + 'u\\b', 'i').test(r[0]); });
      document.getElementById('rcount').textContent = list.length + ' results';
      document.getElementById('rlist').innerHTML = list.slice(0, st.n).map(resRow).join('');
      document.getElementById('rmore').hidden = list.length <= st.n;
    }
    chips.forEach(function (c) { c.addEventListener('click', function () { st.a = c.getAttribute('data-a'); st.n = 24; draw(); }); });
    document.getElementById('rmore').addEventListener('click', function () { st.n += 48; draw(); });
    var sel = document.getElementById('sTeam');
    function sched() { var t = team(sel.value); document.getElementById('sOut').innerHTML = '<ul class="evl evl--2">' + t.s.map(function (e) { return '<li><time>' + esc(e[0].replace(/([A-Z][a-z]{2})[a-z]+/g, '$1')) + '</time><div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></div></li>'; }).join('') + '</ul><p class="fine"><a href="team.html?t=' + t.id + '">Open the ' + esc(tname(t)) + ' team page</a></p>'; }
    sel.addEventListener('change', sched); sched(); draw();
  }

  /* ---------- TRYOUTS ---------- */
  function teamPicker(pref) {
    return '<div class="lbl" style="margin-bottom:6px">Age group</div><div class="seg" role="radiogroup" aria-label="Age group" id="' + pref + 'Age">' + ['Any'].concat(AGES).slice(0, 6).map(function (a, i) { return '<label><input type="radio" name="' + pref + 'age" value="' + (i ? a : '') + '"' + (i === 0 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div><div style="height:12px"></div>' +
      select(pref + 'Reg', 'Region', [['', 'Any region']].concat(D.regions.map(function (r, i) { return [i, regShort(r)]; }))) + select(pref + 'Team', 'Team (optional)', [['', 'No specific team']]);
  }
  function teamPickerInit(pref, preset) {
    var reg = document.getElementById(pref + 'Reg'), tm = document.getElementById(pref + 'Team'), radios = document.querySelectorAll('input[name="' + pref + 'age"]');
    function fill(keep) {
      var a = ''; radios.forEach(function (r) { if (r.checked) a = r.value; });
      var list = D.teams.filter(function (t) { return (!a || t.a === a) && (reg.value === '' || t.r === +reg.value); });
      tm.innerHTML = '<option value="">No specific team (' + list.length + ' match)</option>' + list.map(function (t) { return '<option value="' + t.id + '">' + esc(tname(t)) + (headCoach(t) ? ', Coach ' + esc(headCoach(t)) : '') + '</option>'; }).join('');
      if (keep) tm.value = keep;
    }
    radios.forEach(function (r) { r.addEventListener('change', function () { fill(); }); }); reg.addEventListener('change', function () { fill(); });
    var t = preset && team(preset);
    if (t) { radios.forEach(function (r) { r.checked = r.value === t.a; }); reg.value = t.r; fill(t.id); } else fill();
  }
  P.tryouts = function () {
    var T = X.tryouts;
    return phero('Tryouts', T.season + ' Texas Glory DFW area tryouts. ' + T.line + '.') +
      sec('', '<div class="split"><div>' + hd2('2026/2027 season', 'DFW tryout days', 'All held at ' + X.halo.name + ', ' + X.halo.addr + '. No spikes.') +
        T.blocks.map(function (b) { return '<div class="try"><h3>' + b.age + ' <span style="color:var(--red)">' + b.who + '</span></h3><p class="when">' + b.date + (b.time ? ', ' + b.time : '') + '</p><p>' + b.note + '</p></div>'; }).join('') +
        '<p class="fine">These are the dates the club posted for the 2026/2027 season. They have passed; the request form stays open all year, and next summer\'s dates go here as soon as they are set.</p></div>' +
        '<div>' + hd2('Why Glory', 'What our athletes get') + '<ul class="ticks">' + T.exposure.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + pic('img/teams/287.webp', '2/1', '18U Texas Glory (Gold) team photo', 'img/teams/287.webp') + '<p class="cap">18U Texas Glory (Gold), qualified for the 2027 Alliance championship series.</p></div></div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('Tryout request', 'Tell us about your player', 'Pick an age and a region and we route it to the right coach. If you:') + '<ul class="ticks">' + T.come.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p>please come to tryouts.</p></div>' +
        '<form class="sample-form" id="request" data-done="Tryout request ready. On the live site this goes to the coach of the team you picked and to the club office.">' + teamPicker('ty') + field('ty_name', 'Player name', 'text', 'required') + '<div class="two">' + field('ty_dob', 'Birthday', 'date') + select('ty_grad', 'Graduation year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036', '2037', '2038', '2039']) + '</div>' + field('ty_hs', 'School', 'text') + '<div class="two">' + field('ty_city', 'City', 'text') + field('ty_state', 'State', 'text', 'value="Texas"') + '</div>' + select('ty_exp', 'Experience', ['1+ seasons of club/select fastpitch', '1+ seasons of rec fastpitch', 'No organized experience', 'Other']) + '<div class="two">' + field('ty_email', 'Parent email', 'email', 'required') + field('ty_phone', 'Parent mobile', 'tel', 'required') + '</div><button class="btn btn--white" type="submit">Send tryout request</button>' + formNote() + '</form></div>') +
      sec('sec--white', '<div class="split"><div>' + hd2('Coaches', 'Bring your team to Glory', 'Texas Glory has teams in ' + D.regions.length + ' regions. Coaches can ask to bring an existing team or start a new one.') + '<a class="btn btn--blue" href="contact.html#join">Become a Texas Glory team</a></div><div>' + hd2('Younger players', 'Start with Skills and Drills', 'Athletes born 2015 to 2018 can meet the club at a $40 intro session at The Halo.') + '<a class="btn btn--line" href="camps.html">See camps</a></div></div>');
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return phero('Register', 'Made a Texas Glory team? This is where a family finishes the paperwork. ' + smp('Sample flow')) +
      sec('', '<div class="split"><form class="form--card sample-form" id="regForm" data-done="Registration complete. On the live site the family gets a confirmation and the coach sees the player on the roster."><h2>Team</h2>' + teamPicker('rg') + '<h2>Player</h2>' + field('r_player', 'Player name', 'text', 'required') + '<div class="two">' + field('r_dob', 'Date of birth', 'date', 'required') + select('r_grad', 'Graduation year', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036']) + '</div><div class="two">' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number wanted', 'text', 'maxlength="2" inputmode="numeric"') + '</div><h2>Parent or guardian</h2>' + field('r_parent', 'Name', 'text', 'required') + '<div class="two">' + field('r_phone', 'Mobile', 'tel', 'required') + field('r_email', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I have read The Glory Way and agree to the club code of conduct.</span></label><button class="btn btn--red" type="submit">Finish registration</button>' + formNote() + '<p class="fine">No payment is taken on this sample and no card fields are shown. The club sets its own fees.</p></form>' +
        '<div>' + hd2('What happens next', 'After you register') + '<ul class="ticks"><li>The player shows on her team roster with number, class and position.</li><li>High school age players get a recruiting page college coaches can find from the Players board.</li><li>The team schedule and results sit on the same team page all season.</li><li>Commitments move to the College Commitments list the day they happen.</li></ul>' + pic('img/teams/6.webp', '2/1', '14U Texas Glory (Gold) team photo', 'img/teams/6.webp') + '<p class="cap">14U Texas Glory (Gold).</p><p class="fine">Team stores the club links to today: ' + X.stores.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a>'; }).join(', ') + '.</p></div></div>');
  };

  /* ---------- CAMPS ---------- */
  P.camps = function () {
    var sk = X.camps[0];
    return phero('Camps and clinics', 'Intro sessions for young players, open workouts, and college exposure camps tied to the biggest weekends of the summer.') +
      sec('', '<div class="split"><div>' + hd2('For players born 2015 to 2018', sk.name, sk.sub + '.') + '<p>' + sk.text + '</p><dl class="facts"><div><dt>Where</dt><dd>' + X.halo.name + ', ' + X.halo.addr + '</dd></div><div><dt>Cost</dt><dd>' + sk.price + '</dd></div><div><dt>Includes</dt><dd>2 hours of training and a Texas Glory t-shirt</dd></div><div><dt>2026 dates</dt><dd>Mar 22, Apr 19, May 17, Jun 9 and Jul 14</dd></div></dl><div class="row"><a class="btn btn--red" href="#signup">Sign up</a></div></div>' +
        '<div>' + pic('img/teams/451.webp', '2/1', '10U Texas Glory team photo', 'img/teams/451.webp') + '<p class="cap">10U Texas Glory.</p></div></div>') +
      sec('sec--bone', hd2('Sign up', 'Skills and Drills sign up', 'Pick a birth year, tap the sessions you want and the total adds itself up.') +
        '<form class="form--card sample-form" id="signup" data-done="You are signed up. On the live site the family gets a confirmation and the club gets the list for each session.">' +
        '<div class="step"><b>1</b><span>Athlete\'s birth year</span></div><div class="seg" role="radiogroup" aria-label="Birth year">' + ['2015', '2016', '2017', '2018'].map(function (y, i) { return '<label><input type="radio" name="k_year" value="' + y + '"' + (i === 1 ? ' checked' : '') + '><span>' + y + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Tap the sessions you want</span></div><div class="opts" id="kOpts">' + X.skillSessions.map(function (s) { return '<label class="opt"><input type="checkbox" name="k_s" value="' + s[0] + '"><span class="opt__t" aria-hidden="true"></span><span><b>' + s[1] + ', 2027</b><small>' + s[2] + ' at The Halo</small></span><em>$40</em></label>'; }).join('') + '</div><p class="fine" style="margin-top:8px">' + smp('Sample dates') + ' 2027 sessions are not posted yet. These follow last year\'s pattern to show how sign up works. The $40 price is the club\'s.</p>' +
        '<div class="total"><span id="kCount">No sessions picked</span><b id="kTotal">$0</b></div>' +
        '<div class="step"><b>3</b><span>Athlete and parent</span></div>' + field('k_name', 'Athlete\'s first and last name', 'text', 'required') + select('k_exp', 'Athlete\'s experience', ['No organized experience', '1+ seasons of rec fast-pitch', '1+ seasons of club/select fast-pitch']) + '<div class="two">' + select('k_size', 'T-shirt size', ['YS', 'YM', 'YL', 'YXL', 'S', 'M']) + select('k_color', 'T-shirt color', ['Red', 'White', 'Blue', 'Gray']) + '</div>' + field('k_parent', 'Parent or guardian name', 'text', 'required') + '<div class="two">' + field('k_phone', 'Parent cell', 'tel', 'required') + field('k_email', 'Parent email', 'email', 'required') + '</div><button class="btn btn--red" type="submit">Sign up</button>' + formNote() + '<p class="fine">No payment is taken here. The club takes Skills and Drills payments by Venmo or PayPal.</p></form>') +
      sec('', hd2('Also on the club calendar', 'Workouts and college exposure', 'Each of these was listed on the club\'s camps page or newsletter for 2026.') + '<div class="camps">' + X.camps.slice(1).map(function (c) { return '<article class="camp"><h3>' + c.name + '</h3><p class="when">' + c.when + ' · ' + c.where + '</p><p>' + c.text + '</p><p class="fine">Price for 2027: not posted.</p></article>'; }).join('') + '</div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('College exposure', 'Get the 2027 camp dates', 'Leave a number and we text you the day sign up opens for the Shootout College Camp and the TFL Exposure Camp.') + '</div><form class="sample-form" data-done="Got it. On the live site you would get one text when camp sign up opens.">' + field('e_name', 'Player name', 'text', 'required') + '<div class="two">' + select('e_grad', 'Grad year', ['2027', '2028', '2029', '2030', '2031']) + field('e_phone', 'Mobile', 'tel', 'required') + '</div><button class="btn btn--white" type="submit">Text me when it opens</button>' + formNote() + '</form></div>') + tryCta();
  };
  function campsInit() {
    var opts = document.querySelectorAll('#kOpts .opt');
    function tot() { var n = 0; opts.forEach(function (o) { var on = o.querySelector('input').checked; o.classList.toggle('is-on', on); if (on) n++; }); document.getElementById('kCount').textContent = n ? n + (n === 1 ? ' session' : ' sessions') + ' at $40' : 'No sessions picked'; document.getElementById('kTotal').textContent = '$' + n * 40; }
    opts.forEach(function (o) { o.querySelector('input').addEventListener('change', tot); }); tot();
  }

  /* ---------- SHOOTOUT ---------- */
  P.shootout = function () {
    var S = X.shootout, champs = D.big.filter(function (b) { return /Summer Shootout/i.test(b); });
    return phero('Summer Shootout', 'The Texas Glory Summer Shootout: 14U, 16U and 18U in McKinney, Plano and Little Elm every June, with a college camp the night before.') +
      sec('', '<div class="split"><div>' + hd2('The event', 'How it runs', 'Details below are from the 2025 Shootout, the latest edition on the club\'s tournaments page. 2027 dates are not posted yet.') + '<dl class="facts"><div><dt>Last held</dt><dd>' + S.last + '</dd></div><div><dt>Entry fee</dt><dd>$' + S.fee + '.00</dd></div><div><dt>Guarantee</dt><dd>' + S.guarantee + '</dd></div><div><dt>Format</dt><dd>' + S.format + '</dd></div><div><dt>Games</dt><dd>' + S.time + '</dd></div><div><dt>Rules</dt><dd>' + S.rules + '</dd></div><div><dt>Umpires</dt><dd>Pay at the plate: ' + S.pap + '</dd></div><div><dt>Gate</dt><dd>' + S.gate + '</dd></div></dl></div>' +
        '<div>' + hd2('Three parks', 'Where each age plays') + S.parks.map(function (p) { return '<div class="try"><h3>' + p[0] + ' <span style="color:var(--red)">' + p[1] + '</span></h3><p>' + p[2] + '</p><p class="fine">2025 field: ' + p[3] + '</p></div>'; }).join('') + '</div></div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('Enter a team', 'Hold a spot for 2027', 'Pick the age group, add your team and the entry fee shows before you send.') + '<div class="total" style="border-color:rgba(255,255,255,.4)"><span id="shAge">18U entry</span><b id="shFee" style="color:#fff">$' + S.fee + '</b></div><p class="fine">' + smp('Sample') + ' Uses the 2025 entry fee. The 2027 fee is not posted.</p></div>' +
        '<form class="sample-form" id="shForm" data-done="Entry request ready. On the live site the tournament director gets it and replies with payment details.">' + '<div class="lbl" style="margin-bottom:6px">Age group</div><div class="seg seg--3" role="radiogroup" aria-label="Age group">' + ['14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="sh_age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div><div style="height:12px"></div>' + field('sh_team', 'Team name', 'text', 'required') + '<div class="two">' + field('sh_city', 'City', 'text') + field('sh_state', 'State', 'text') + '</div>' + field('sh_coach', 'Head coach', 'text', 'required') + '<div class="two">' + field('sh_phone', 'Mobile', 'tel', 'required') + field('sh_email', 'Email', 'email', 'required') + '</div><button class="btn btn--white" type="submit">Request entry</button>' + formNote() + '</form></div>') +
      sec('sec--white', '<div class="split"><div>' + hd2('Glory at the Shootout', 'Home wins') + '<ul class="ticks">' + champs.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul><p class="fine">From the club\'s Big Event Results page.</p></div><div>' + hd2('Refunds', '2025 refund policy') + '<ul class="ticks">' + S.refund.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul><p class="fine">The $250 administrative fee is not refunded if the event cannot be rained out before noon the day before it starts.</p>' + hd2('College camp', 'The night before') + '<p>' + X.camps[2].text + '</p><a class="btn btn--line" href="camps.html">Camps and exposure</a></div></div>');
  };
  function shootoutInit() { document.querySelectorAll('input[name="sh_age"]').forEach(function (r) { r.addEventListener('change', function () { document.getElementById('shAge').textContent = r.value + ' entry'; }); }); }

  /* ---------- FACILITY ---------- */
  P.facility = function () {
    var atHalo = []; D.teams.forEach(function (t) { t.s.forEach(function (e) { if (/halo/i.test(e[2]) && atHalo.length < 8 && !atHalo.some(function (x) { return x[1] === e[1] && x[0] === e[0]; })) atHalo.push([e[0], e[1], tname(t)]); }); });
    return phero('The Halo', 'Texas Glory\'s training home in Gunter, north of McKinney. Tryouts, practices and Skills and Drills all happen here.') +
      sec('', '<div class="split"><div>' + hd2('Find it', X.halo.name) + '<dl class="facts"><div><dt>Address</dt><dd>' + X.halo.addr + '</dd></div><div><dt>Tryouts</dt><dd>18U, 16U and 14U tryout days each August. No spikes.</dd></div><div><dt>Practice</dt><dd>Where the club\'s top teams practice.</dd></div><div><dt>Camps</dt><dd>Skills and Drills intro sessions for athletes born 2015 to 2018.</dd></div></dl><div class="row"><a class="btn btn--red" href="' + X.halo.map + '" target="_blank" rel="noopener">Open in Maps</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div>' +
        '<div>' + hd2('On the calendar', 'At The Halo, fall 2026') + '<ul class="evl">' + atHalo.map(function (e) { return '<li><time>' + esc(e[0].replace(/([A-Z][a-z]{2})[a-z]+/g, '$1')) + '</time><div><b>' + esc(e[1]) + '</b><span>' + esc(e[2]) + '</span></div></li>'; }).join('') + '</ul><p class="fine">From the schedules coaches posted on their team pages.</p></div></div>') +
      sec('sec--bone', hd2('Photos', 'Photos of The Halo go here', 'The club has not posted pictures of The Halo. A few good shots of the place in use would make this page.') + '<div class="empty">Space for 6 to 8 photos of The Halo. No stock photos are used on this sample.</div>') + tryCta();
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    var n = 0, seen = {}; D.teams.forEach(function (t) { t.c.forEach(function (c) { if (!seen[c[0]]) { seen[c[0]] = 1; n++; } }); });
    return phero('Coaches', 'More than 100 coaches across ' + D.teams.length + ' teams. The staff was named ATEC/NFCA Regional Coaching Staff of the Year in 2025 and 2026.') +
      sec('', hd2('Leadership', 'Meet the staff') + [1, 6, 7].map(function (k) { var b = X.bios[k]; return '<article class="bio" id="bio-' + k + '"><div style="display:flex;gap:14px;align-items:center"><div class="mono" aria-hidden="true">' + esc(initials(b.name).toUpperCase()) + '</div><div><h3>' + esc(b.name) + '</h3></div></div><p class="role">' + esc(b.role) + '</p>' + b.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<a class="lnk" href="team.html?t=' + b.team + '">' + esc(tname(team(b.team))) + ' team page</a></article>'; }).join('') + '<p class="fine">Bios are condensed from the club\'s coach pages. The club has not posted coach photos, so initials stand in.</p>') +
      sec('sec--bone', hd2('Directory', 'Find a coach', 'Search a name or pick a region. Each coach links to the team page with contact details.') + '<div class="two">' + field('kq', 'Search', 'search', 'placeholder="Coach or team"') + select('kr', 'Region', [['', 'All regions']].concat(D.regions.map(function (r, i) { return [i, regShort(r)]; }))) + '</div><p class="count" id="kcount" aria-live="polite"></p><div class="coach" id="klist"></div><div class="more"><button class="btn btn--line" id="kmore" type="button">Show more coaches</button></div>') +
      sec('sec--white', hd2('Lessons', 'Endorsed trainers', 'Private instructors the club endorses in the DFW / North Texas home base.') + '<div class="split">' + X.trainers.map(function (g) { return '<div><h3 class="h3" style="margin-top:0">' + g[0] + '</h3><ul class="ticks">' + g[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') + tryCta();
  };
  function coachesInit() {
    var rows = []; D.teams.forEach(function (t) { t.c.forEach(function (c) { rows.push({ n: c[0], t: t, bio: c[3] }); }); });
    var st = { q: '', r: '', n: 16 };
    function draw() {
      var q = st.q.trim().toLowerCase();
      var list = rows.filter(function (x) { return (st.r === '' || x.t.r === +st.r) && (!q || (x.n + ' ' + x.t.n).toLowerCase().indexOf(q) >= 0); });
      document.getElementById('kcount').textContent = list.length + ' coaching spots';
      document.getElementById('klist').innerHTML = list.slice(0, st.n).map(function (x) { return '<div class="coach__c"><div class="mono" aria-hidden="true">' + esc(initials(x.n).toUpperCase()) + '</div><div><b>' + esc(x.n) + '</b><span>' + esc(regShort(region(x.t))) + '</span><a href="team.html?t=' + x.t.id + '">' + esc(tname(x.t)) + '</a>' + (x.bio && X.bios[x.bio] ? '<a href="#bio-' + x.bio + '">Bio</a>' : '') + '</div></div>'; }).join('') || '<div class="empty">No coach matches.</div>';
      document.getElementById('kmore').hidden = list.length <= st.n;
    }
    document.getElementById('kq').addEventListener('input', function (e) { st.q = e.target.value; st.n = 16; draw(); });
    document.getElementById('kr').addEventListener('change', function (e) { st.r = e.target.value; st.n = 16; draw(); });
    document.getElementById('kmore').addEventListener('click', function () { st.n += 40; draw(); }); draw();
  }

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return phero('About Texas Glory', 'A competitive youth fast-pitch program, founded in McKinney in May 2000, built to develop players who can compete at the highest levels in the country and earn a college scholarship.') +
      sec('sec--white', '<div class="split"><div>' + hd2('Mission', 'Be your best') + '<p>' + X.mission[0] + '</p><ul class="ticks">' + X.interests.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div><div>' + pic('img/club3.webp', '1600/646', 'Texas Glory team photo from the club\'s home page', 'img/club3.webp') + '<p class="cap">From the club\'s home page.</p><p style="margin-top:14px">' + X.mission[1] + '</p><p>' + X.mission[2] + '</p></div></div>') +
      sec('sec--navy', hd2('The Glory Way', '36 fundamentals', 'Twelve each for leadership, mechanics and the mental game.') + '<div class="tabs chips" id="wayTabs" role="tablist">' + X.way.map(function (w, i) { return '<button class="chip" role="tab" data-i="' + i + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">12 ' + w[0] + '</button>'; }).join('') + '</div><ol class="way" id="wayList"></ol>', 'way') +
      sec('', hd2('History', 'Year by year', 'Highlights from the club\'s own lists.') + X.history.map(function (h, i) { return '<details class="fold"' + (i < 2 ? ' open' : '') + '><summary>' + h[0] + '</summary><ul>' + h[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>'; }).join('') + '<p style="margin-top:16px"><a class="lnk" href="schedule.html">Full big event history</a></p>') +
      sec('sec--bone', hd2('By the numbers', 'Player accolades', 'Counts from the club\'s Player Accolades page.') + '<div class="proof">' + X.accolades.slice(0, 8).map(function (a) { return '<div><b>' + a[0] + '</b><span>' + a[1] + '</span></div>'; }).join('') + '</div><p style="margin-top:16px"><a class="lnk" href="commits.html">College commitments</a></p>') + tryCta();
  };
  function aboutInit() {
    var tabs = document.querySelectorAll('#wayTabs .chip'), list = document.getElementById('wayList');
    function show(i) { tabs.forEach(function (t) { t.setAttribute('aria-pressed', +t.getAttribute('data-i') === i ? 'true' : 'false'); }); list.innerHTML = X.way[i][1].map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join(''); }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(+t.getAttribute('data-i')); }); }); show(0);
  }

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    var ts = D.teams.filter(function (t) { return t.img && t.id !== 416; });
    return phero('Photos', ts.length + ' team photos from the club\'s team pages, plus three from its home page. Tap any photo to see it full size.') +
      sec('', '<div class="chips" id="phChips" role="group" aria-label="Age group"><button class="chip" data-a="" aria-pressed="true">All</button>' + AGES.map(function (a) { return '<button class="chip" data-a="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div><div class="mason" id="phGrid" style="margin-top:14px">' +
        [1, 2, 3].map(function (i) { return '<figure data-a="club">' + pic('img/club' + i + '.webp', '1600/646', 'Texas Glory team photo from the club\'s home page', 'img/club' + i + '.webp') + '<figcaption>From the club\'s home page</figcaption></figure>'; }).join('') +
        ts.map(function (t) { return '<figure data-a="' + t.a + '">' + pic('img/teams/' + t.id + '.webp', '2/1', tname(t), 'img/teams/' + t.id + '.webp') + '<figcaption><a href="team.html?t=' + t.id + '">' + esc(tname(t)) + '</a></figcaption></figure>'; }).join('') + '</div>');
  };
  function photosInit() {
    var chips = document.querySelectorAll('#phChips .chip');
    chips.forEach(function (c) { c.addEventListener('click', function () { var a = c.getAttribute('data-a'); chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); }); document.querySelectorAll('#phGrid figure').forEach(function (f) { f.hidden = !!a && f.getAttribute('data-a') !== a; }); }); });
  }

  /* ---------- NEWS ---------- */
  P.news = function () {
    return phero('News', 'From the Texas Glory newsletter, Volume 16, No. 11, November 2026.') +
      sec('', '<div class="news">' + X.news.map(newsItem).join('') + '</div>') +
      sec('sec--bone', '<div class="split"><div>' + hd2('Newsletter', 'Every issue, back to 2023', 'The club publishes a monthly newsletter. Recent issues open in a new tab.') + '<ul class="ticks">' + X.letters.map(function (l) { return '<li><a href="https://docs.google.com/presentation/d/' + l[1] + '/edit?usp=sharing" target="_blank" rel="noopener">' + l[0] + '</a></li>'; }).join('') + '</ul></div>' +
        '<form class="form--card sample-form" data-done="You are on the list. On the live site the next newsletter lands in your inbox."><h3>Get the newsletter by email</h3>' + field('n_name', 'Your name', 'text', 'required') + field('n_email', 'Email', 'email', 'required') + select('n_who', 'I am a', ['Glory parent', 'Glory player', 'Glory alum', 'College coach', 'Friend of the club']) + '<button class="btn btn--red" type="submit">Sign me up</button>' + formNote() + '</form></div>') + tryCta();
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    return phero('Contact', 'Call or email the club office, or find the coach of any team in two taps.') +
      sec('', '<div class="split"><div>' + hd2('Club office', 'Texas Glory Fastpitch') + '<dl class="facts"><div><dt>Phone</dt><dd><a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Mail</dt><dd>' + C.addr + '</dd></div><div><dt>Training</dt><dd><a href="facility.html">' + X.halo.name + '</a>, ' + X.halo.addr + '</dd></div><div><dt>Follow</dt><dd><a href="' + C.x + '" target="_blank" rel="noopener">X</a> · <a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a></dd></div></dl><div class="row"><a class="btn btn--red" href="teams.html">Find a team\'s coach</a><a class="btn btn--line" href="coaches.html">Coach directory</a></div></div>' +
        '<form class="form--card sample-form" data-done="Message ready. On the live site it goes to the club office."><h3>Send the club a message</h3>' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_email', 'Email', 'email', 'required') + field('m_phone', 'Mobile', 'tel') + '</div>' + select('m_about', 'About', ['Tryouts', 'A specific team', 'Camps', 'Summer Shootout', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" required></textarea></div><button class="btn btn--red" type="submit">Send message</button>' + formNote() + '</form></div>') +
      sec('sec--navy', '<div class="split"><div>' + hd2('Coaches', 'Become a Texas Glory team', 'Bring your team or start a new one. Tell us where you are and what age you coach.') + '<ul class="ticks"><li>' + D.teams.length + ' teams in ' + D.regions.length + ' regions, from Texas to Pennsylvania</li><li>The Glory Way: one set of fundamentals for every team</li><li>A team page, roster and recruiting pages for your players</li></ul></div>' +
        '<form class="sample-form" id="join" data-done="Thanks, Coach. On the live site this goes to the club office and someone calls you.">' + field('j_name', 'Your name', 'text', 'required') + '<div class="two">' + field('j_city', 'City', 'text', 'required') + field('j_state', 'State', 'text', 'required') + '</div><div class="two">' + field('j_email', 'Email', 'email', 'required') + field('j_phone', 'Phone', 'tel', 'required') + '</div><div class="two">' + select('j_age', 'Age group', ['18U', '16U', '14U', '12U', '10U', '8U']) + field('j_years', 'Years coaching', 'text', 'inputmode="numeric"') + '</div>' + select('j_what', 'I want to', ['Bring my team', 'Start a new team']) + '<div class="fld"><label for="j_msg">Comments</label><textarea id="j_msg" maxlength="280"></textarea></div><button class="btn btn--white" type="submit">Send to the club</button>' + formNote() + '</form></div>');
  };

  /* ---------- shared behavior ---------- */
  function wire() {
    var btn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
    btn.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.style.overflow = open ? 'hidden' : ''; });
    var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
    function openLb(el) { lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbClose').focus(); }
    function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; }
    document.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (e.target === lb || e.target.id === 'lbClose') closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); openLb(e.target); } });
    document.addEventListener('submit', function (e) {
      var f = e.target; if (!f.classList.contains('sample-form')) return; e.preventDefault();
      var old = f.querySelector('.done'); if (old) old.remove();
      var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status');
      d.innerHTML = '<b>Sample site: nothing was sent</b><p style="margin:6px 0 0">' + esc(f.getAttribute('data-done') || 'On the live site this goes to the club.') + ' Nothing you typed left this page.</p>';
      f.appendChild(d); d.scrollIntoView({ block: 'nearest' });
    });
  }

  var titles = { home: 'Texas Glory Fastpitch', teams: 'Teams', team: 'Team', players: 'Players', player: 'Player', commits: 'College commitments', schedule: 'Results and schedule', tryouts: 'Tryouts', register: 'Register', camps: 'Camps and clinics', shootout: 'Summer Shootout', facility: 'The Halo', coaches: 'Coaches', about: 'About', photos: 'Photos', news: 'News', contact: 'Contact' };
  var inits = { teams: teamsInit, players: playersInit, commits: commitsInit, schedule: scheduleInit, camps: campsInit, shootout: shootoutInit, coaches: coachesInit, about: aboutInit, photos: photosInit };
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  wire();
  if (inits[page]) inits[page]();
  if (page === 'tryouts') teamPickerInit('ty', qs('t'));
  if (page === 'register') teamPickerInit('rg', qs('t'));
  if (page === 'team') { var tt = team(qs('t')) || team(1); document.title = tname(tt) + ' | Texas Glory Fastpitch'; }
  if (page === 'player') { var pl = player(qs('p')); document.title = (pl && isHS(pl.cls) ? pl.name : 'Sample Player') + ' | Texas Glory Fastpitch'; }
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 0); }
})();

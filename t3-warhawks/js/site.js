/* T3 Warhawks sample site. Plain JS, no build step. data.js and gen.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.T3, G = window.T3GEN, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var REG = { CLE: 'Cleveland', CBUS: 'Columbus' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function money(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  function pic(src, ratio, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(k, h, p) { return '<div class="hd2">' + kick(k) + '<h2>' + h + '</h2>' + (p ? '<p class="lede">' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function ticks(a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function team(id) { return G.teams.filter(function (t) { return t.id === id; })[0]; }
  function rec(t) { return t.w + ' - ' + t.l + (t.t ? ' - ' + t.t : ''); }
  function staffBy(name) { return G.staff.filter(function (s) { return s.n === name || s.n.replace('Allan', 'Al') === name || s.n.replace('Steve', 'Stephen') === name; })[0]; }
  function initials(n) { var p = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }

  var NAV = [['teams.html', 'Teams'], ['training.html', 'Training'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['facility.html', 'Facility']];
  var MORE = [['tryouts.html', 'Tryouts'], ['players.html', 'Players board'], ['events.html', 'Select Invites'], ['register.html', 'Register'], ['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<div class="hdw"><div class="top"><div class="wrap"><span>Avon and Columbus, Ohio</span><span class="top__soc">' + C.social.map(function (s) { return '<a href="' + s[1] + '" rel="noopener">' + s[0] + '</a>'; }).join('') + '<a href="' + C.shop + '" rel="noopener">Team shop</a></span><a href="' + tel(C.phone) + '">' + C.phone + '</a></div></div>' +
      '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="T3 Warhawks Baseball home"><img src="img/logo.png" alt="T3 Warhawks Baseball" width="600" height="600"></a>' +
      '<a class="hd__word" href="index.html">T3 Warhawks<small>Baseball</small></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red btn--sm hd__cta" href="training.html#ipd">Book training</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><span>Menu</span></button>' +
      '</div></header></div>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo.png" alt="" width="600" height="600"><button class="sheet__x" id="menuX">Close</button></div>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '<span aria-hidden="true">&rsaquo;</span></a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<a class="btn btn--red" href="training.html#ipd" style="width:100%">Book training</a>' +
      '<p class="sheet__call" style="margin-top:16px">Call the front desk: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__in">' +
      '<div class="ft__id"><img src="img/logo.png" alt="" width="600" height="600" loading="lazy"><div><b>T3 Warhawks Baseball</b><span>' + C.address + '</span></div></div>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '</div><p class="ft__note">Sample site built for T3 Warhawks Baseball by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
      '<div class="lb" id="lb" hidden><button class="lb__p" id="lbP">Prev</button><button class="lb__n" id="lbN">Next</button><button class="lb__x" id="lbX">Close</button><img id="lbI" alt=""></div>';
  }
  function phero(title, sub, crumb, img, pos) {
    var c = '<p class="crumb"><a href="index.html">Home</a> / ' + (crumb || title) + '</p><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '');
    if (img) return '<section class="phero phero--img"><div class="phero__img"><img src="' + img + '" alt="" style="object-position:' + (pos || '50% 50%') + '"></div><div class="wrap">' + c + '</div></section>';
    return '<section class="phero"><div class="wrap">' + c + '</div></section>';
  }
  function teamCard(t) {
    return '<a class="tc" href="team.html?id=' + t.id + '"><div class="tc__a">' + (t.age === 'College' ? 'COL' : t.age) + '<small>' + (t.reg === 'CLE' ? 'CLE' : 'CBUS') + '</small></div><div class="tc__n"><b>' + esc(t.name) + '</b><span>' + (t.age === 'College' ? 'Coaches: ' : 'Head coach: ') + esc(t.coach) + '</span></div><div class="tc__r">' + rec(t) + '<small>Summer 2026</small></div></a>';
  }
  function staffCard(s, open) {
    var img = s.ph ? pic('img/staff/' + s.ph + '.webp', '4/5', s.n) : '<div class="sf__no"><img src="img/hawk.png" alt="" loading="lazy"></div>';
    var bio = (s.c.length || s.p.length) ? '<details' + (open ? ' open' : '') + '><summary>Experience</summary>' + (s.c.length ? '<h4>Coaching</h4><ul>' + s.c.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + (s.p.length ? '<h4>Playing</h4><ul>' + s.p.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</details>' : '';
    return '<div class="sf">' + img + '<div class="sf__b"><b>' + esc(s.n) + '</b><span>' + esc(s.role.replace(/\//g, ' / ').replace(/\s+/g, ' ')) + '</span></div>' + bio + '</div>';
  }
  function commitRow(c) { return '<div class="crow"><b>' + esc(c[0]) + '</b><em>' + esc(c[2]) + '</em><span>' + esc(c[1] || '') + '</span><i>' + esc(c[3]) + '</i></div>'; }
  function faceCard(c) {
    var f = G.faces[c[0]];
    return '<div class="fc">' + (f ? pic('img/alumni/' + f + '.webp', '4/5', c[0]) : '<div class="fc__i" aria-hidden="true">' + initials(c[0]) + '</div>') + '<div class="fc__b"><b>' + esc(c[0]) + '</b><span>' + esc(c[2]) + '</span><i>Class of ' + esc(c[3]) + (c[1] ? ', ' + esc(c[1]) : '') + '</i></div></div>';
  }
  function dateTile(s) { var d = dt(s); return '<div class="dt__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + ' ' + d.getFullYear() + '</i></div>'; }
  function dateList(n) { return '<div class="datelist">' + D.dates.slice(0, n || 9).map(function (e) { return '<a class="dt" href="' + e.link + '">' + dateTile(e.d) + '<div><b>' + e.t + '</b><p>' + e.w + '</p></div></a>'; }).join('') + '</div>'; }
  function trainCta() {
    return sec('sec--red sec--tight', '<div class="split"><div>' + kick('Train with us') + '<h2>Winter work starts on Tuesday nights</h2><p class="lede">IPD Academies Session 2 runs February 9 to April 27 at T3 Avon. Session caps apply.</p></div><div class="btns"><a class="btn" href="training.html#ipd">Sign up for IPD</a><a class="btn btn--line" href="training.html#lessons">Book a lesson</a></div></div>');
  }
  function doors() {
    var d = [['ipd', 'img/fac/mounds.webp', 'IPD Academies', 'Position work on Tuesday nights, 12 academies a session, about 5 players for each coach.', 'From $500 a session'], ['lessons', 'img/train/lesson.webp', 'Private lessons', 'Hitting, pitching, catching and fielding. 30 or 60 minutes, ages 6 and up. Pick your coach.', 'Pick a coach'], ['velo', 'img/train/speed2.webp', 'VELO strength and speed', 'Baseball strength training for ages 12 to 18, Monday to Thursday afternoons.', 'Free first assessment'], ['cages', 'img/fac/cages2.webp', 'Cages and turf', '9 cages, bullpens and two indoor turf fields for teams and families.', 'Request a time']];
    return '<div class="grid4">' + d.map(function (x) { return '<a class="door" href="training.html#' + x[0] + '">' + pic(x[1], '16/10', x[2]) + '<div class="door__b"><h3>' + x[2] + '</h3><p>' + x[3] + '</p><span class="door__p">' + x[4] + '</span></div></a>'; }).join('') + '</div>';
  }

  var P = {};

  /* ---------------- HOME ---------------- */
  P.home = function () {
    var c27 = G.commits.filter(function (c) { return c[3] === '2027'; });
    var faces = G.commits.filter(function (c) { return G.faces[c[0]]; }).slice(0, 6);
    var max = 191;
    return '<section class="hero"><div class="hero__img"><img src="img/photos/huddle.webp" alt="T3 Warhawks players on the turf at T3 Performance in front of the wall of college plaques" fetchpriority="high"></div><div class="wrap hero__txt"><span class="hero__where">Avon and Columbus, Ohio</span><h1>T3 Warhawks <span>Baseball</span></h1><p>Teams from 8U to college, one indoor home at T3 Performance, and 507 players sent on to college baseball since 2014.</p><div class="btns"><a class="btn btn--red" href="training.html">Train with us</a><a class="btn btn--line" href="teams.html">Find a team</a></div></div></section>' +
      sec('sec--ink sec--tight', '<div class="nums">' + D.numbers.map(function (n) { return '<div><b>' + n.n + '</b><span>' + n.l + '</span><i>' + n.s + '</i></div>'; }).join('') + '</div><p class="src">Commit numbers are the club\'s own count. Team count and wins are from the club\'s 2026 summer team pages and each team\'s public GameChanger record.</p>') +
      sec('', '<div class="split">' + '<div>' + kick('The program') + '<h2>Everything a player needs, in one program</h2><p class="lede" style="margin-top:14px">' + D.about + '</p><div class="btns"><a class="btn" href="about.html">About the Warhawks</a><a class="more" href="tryouts.html" style="align-self:center">Tryout info</a></div></div><div>' + pic('img/photos/runner.webp', '3/2', 'A T3 Warhawks base runner breaking for second', '', 'img/photos/runner.webp') + '</div></div>') +
      sec('sec--ink', hd2('T3 Performance', 'Training is built in', 'The Warhawks train where they try out: T3 Performance in Avon. Lessons, position academies, strength work and cage time are all a tap away.') + doors() + '<div class="btns"><a class="btn btn--red" href="training.html">See all training</a><a class="btn btn--line" href="facility.html">Tour the facility</a></div>') +
      sec('sec--paper', hd2('The 3 pillars', 'What the program stands on', D.pillarsLine) + '<div class="grid3">' + D.pillars.map(function (p, i) { return '<div class="pil">' + pic(p.img, '16/9', p.t) + '<div class="pil__b"><span class="pil__n">0' + (i + 1) + '</span><h3>' + p.t + '</h3><ul>' + p.items.slice(0, 5).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><details><summary>Show all ' + p.items.length + '</summary><ul style="margin-top:0">' + p.items.slice(5).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></details></div></div>'; }).join('') + '</div>') +
      sec('', hd2('2026 summer teams', '40 teams, two cities', 'Every team the club lists, with its head coach and the record on its public GameChanger page.') + '<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" data-reg="CLE">Cleveland</button><button class="tab" role="tab" aria-selected="false" data-reg="CBUS">Columbus</button></div><div class="chips" id="ageChips" style="margin-bottom:16px"></div><div class="tlist tlist--3" id="homeTeams"></div><div class="btns"><a class="btn" href="teams.html">All 40 teams</a></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + kick('College commits') + '<h2>507 commits to 117 schools since 2014</h2><div class="bars" style="margin:24px 0">' + D.commitSplit.map(function (b) { return '<div class="bar"><span>' + b[0] + '</span><i style="width:' + Math.round(b[1] / max * 100) + '%"></i><b>' + b[1] + '</b></div>'; }).join('') + '</div><p class="fine">Counts from the club\'s College Commits page.</p></div><div>' + kick('Class of 2027') + '<h3 style="margin-bottom:8px">' + c27.length + ' names on the list so far</h3>' + c27.slice(0, 6).map(commitRow).join('') + '<div class="btns"><a class="btn btn--red" href="commits.html">See every commit</a></div></div></div>' +
        '<div style="margin-top:38px">' + kick('In college now') + '<div class="faces">' + faces.map(faceCard).join('') + '</div><p class="fine" style="margin-top:10px">Headshots are official college roster photos. More on the commits page.</p></div>') +
      sec('sec--red', hd2('The Warhawk Way', 'Just a few of the items that make us who we are') + '<div class="way">' + D.way.map(function (w) { return '<div><b>' + w[0] + '</b><span>' + w[1] + '</span></div>'; }).join('') + '</div>') +
      sec('sec--paper', '<div class="split split--top"><div>' + hd2('What\'s next', 'Dates on the calendar') + dateList(4) + '<div class="btns"><a class="more" href="schedule.html">Full schedule and 2026 results</a></div></div><div>' + hd2('Select Invites', 'College coaches, all turf, no gate fees') + D.invites.map(function (v) { return '<a class="dt" href="events.html" style="margin-bottom:10px">' + dateTile(v.start) + '<div><b>' + v.name + ', ' + v.edition + '</b><p>' + v.dates + '. ' + v.filled[0] + ' of ' + v.filled[1] + ' teams locked in. ' + v.colleges.total + ' colleges attended in ' + v.colleges.year + '.</p></div></a>'; }).join('') + '</div></div>') +
      sec('', hd2('Inside T3 Performance', 'Two buildings. 60,000 square feet of turf. 9 cages.') + '<div class="strip">' + ['turf1', 'cages2', 'weights1', 'mounds'].map(function (k) { return pic('img/fac/' + k + '.webp', '4/3', 'T3 Performance, Avon', '', 'img/fac/' + k + '.webp'); }).join('') + '</div><div class="btns"><a class="btn" href="facility.html">See the facility</a><a class="more" href="photos.html" style="align-self:center">All photos</a></div>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Talk to a director') + '<h2>Questions about a team or a tryout?</h2><p class="lede" style="margin-top:12px">Ryan Rua runs baseball operations and recruiting. Eight pro seasons, four in the majors with the Texas Rangers, and on staff at T3 since 2019.</p><div class="btns"><a class="btn btn--red" href="contact.html">Contact the club</a><a class="btn btn--line" href="coaches.html">Meet the staff</a></div></div><div class="call"><a href="tel:4405414108">Ryan Rua, Cleveland<span>440-541-4108</span></a><a href="tel:4195601779">Andrew Westbrook, Columbus<span>419-560-1779</span></a><a href="' + tel(C.phone) + '">T3 front desk<span>' + C.phone + '</span></a></div></div>');
  };

  /* ---------------- TEAMS ---------------- */
  P.teams = function () {
    var groups = [['CLE', '8U to 14U', 'Cleveland, 8U to 14U'], ['CLE', '15U to 18U', 'Cleveland, 15U to 18U'], ['CLE', 'College', 'Collegiate'], ['CBUS', '9U to 14U', 'Columbus, 9U to 14U'], ['CBUS', '15U to 18U', 'Columbus, 15U to 18U']];
    var tot = G.teams.reduce(function (a, t) { a.w += t.w; a.l += t.l; a.t += t.t; return a; }, { w: 0, l: 0, t: 0 });
    return phero('Teams', 'Every 2026 summer team the club lists, with its head coach and season record.', 'Teams', 'img/photos/flag.webp', '50% 45%') +
      sec('', '<div class="nums nums--light" style="margin-bottom:8px"><div><b>40</b><span>Teams</span><i>26 Cleveland, 13 Columbus, 1 collegiate</i></div><div><b>' + tot.w + '</b><span>Wins</span><i>Summer 2026</i></div><div><b>' + tot.l + '</b><span>Losses</span><i>Summer 2026</i></div><div><b>' + tot.t + '</b><span>Ties</span><i>Summer 2026</i></div></div><p class="src">Teams and head coaches are from the club\'s 2026 Summer Team Rosters pages. Records are the ones shown on each team\'s public GameChanger page.</p>' +
        '<div class="chips" style="margin-top:22px">' + groups.map(function (g, i) { return '<a class="chip" href="#g' + i + '">' + g[2] + '</a>'; }).join('') + '</div>' +
        groups.map(function (g, i) { var l = G.teams.filter(function (t) { return t.reg === g[0] && t.grp === g[1]; }); return '<div class="grp" id="g' + i + '"><h3>' + g[2] + '</h3><span>' + l.length + (l.length === 1 ? ' team' : ' teams') + '</span></div><div class="tlist">' + l.map(teamCard).join('') + '</div>'; }).join('')) +
      sec('sec--paper', '<div class="split split--top"><div>' + hd2('How teams are built', 'By depth chart, not by zip code') + '<p>We have players from all over the state but we do not create teams based on home location. Our teams are created by players who best fit a well rounded depth chart, playing time, talent, and college recruitment.</p><p>Warhawk teams only play in tournaments. Our 8U to 13U teams are coached by volunteer dads. 15U to College are 100% always paid head and assistant coaches.</p><div class="btns"><a class="btn" href="tryouts.html">Tryout info</a></div></div><div>' + pic('img/photos/huddle.webp', '3/2', 'Warhawks players at T3 Performance', '', 'img/photos/huddle.webp') + '</div></div>') + trainCta();
  };

  P.team = function () {
    var t = team(qs('id')) || G.teams[7], g = G.games[t.id] || [], s = t.age === 'College' ? null : staffBy(t.coach);
    var hs = /1[5-8]U|College/.test(t.age);
    var byMon = {}; g.forEach(function (x) { var m = x[0].slice(0, 7); (byMon[m] = byMon[m] || []).push(x); });
    function row(x) { var d = dt(x[0]), r = x[3] > x[4] ? 'W' : x[3] < x[4] ? 'L' : 'T'; return '<div class="res"><time>' + MON[d.getMonth()] + ' ' + d.getDate() + '</time><i class="wl ' + r + '">' + r + '</i><span>' + (x[2] === 'A' ? 'at ' : 'vs ') + esc(x[1]) + '</span><b>' + x[3] + ' - ' + x[4] + '</b></div>'; }
    var months = Object.keys(byMon).sort().reverse();
    var same = G.teams.filter(function (o) { return o.age === t.age && o.reg === t.reg && o.id !== t.id; });
    return phero(t.name, REG[t.reg] + (t.age === 'College' ? '. Summer collegiate team.' : '. ' + t.age + ' in summer 2026.'), '<a href="teams.html">Teams</a> / ' + esc(t.name)) +
      sec('', '<div class="nums nums--light"><div><b>' + rec(t) + '</b><span>Record</span><i>Summer 2026, GameChanger</i></div><div><b>' + t.rf + '</b><span>Runs scored</span><i>In ' + t.n + ' posted games</i></div><div><b>' + t.ra + '</b><span>Runs allowed</span><i>In ' + t.n + ' posted games</i></div><div><b>' + (t.n ? (t.rf / t.n).toFixed(1) : '0') + '</b><span>Runs a game</span><i>Worked out from posted scores</i></div></div>' +
        '<p class="src">Record as shown on the team\'s <a href="https://web.gc.com/teams/' + t.gc + '" rel="noopener">public GameChanger page</a>. Run totals are added up from the final scores posted there.</p>' +
        '<div class="split split--top" style="margin-top:34px"><div>' + kick(t.age === 'College' ? 'Coaches' : 'Head coach') + '<h2 style="margin-bottom:16px">' + esc(t.coach) + '</h2>' + (s ? '<div style="max-width:300px">' + staffCard(s, true) + '</div>' : '<p>' + (t.age === 'College' ? 'Kody Bledsoe is the club\'s Player Development Coordinator and one of its lead instructors.' : 'Our 8U to 13U teams are coached by volunteer dads. 15U and up are led by paid head and assistant coaches.') + '</p>') +
        '<h3 style="margin:30px 0 6px">Roster</h3><p class="fine">The club does not post rosters publicly, so none are shown here. On the live site a coach adds the roster once and it shows on this page, with a recruiting page for each high school age player.</p><table class="rost"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Grad</th></tr></thead><tbody><tr><td>00</td><td>Roster spot ' + smp() + '</td><td>SS</td><td>2028</td></tr><tr><td>00</td><td>Roster spot ' + smp() + '</td><td>RHP</td><td>2028</td></tr></tbody></table>' + (hs ? '<div class="btns"><a class="btn btn--line" href="player.html">See a sample player page</a></div>' : '') + '</div>' +
        '<div>' + kick('2026 results') + '<h2 style="margin-bottom:14px">' + t.n + ' games</h2>' + months.map(function (m, i) { var d = dt(m + '-01'); return '<details class="mon"' + (i === 0 ? ' open' : '') + '><summary>' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()] + '<span>' + byMon[m].length + ' games</span></summary>' + byMon[m].slice().reverse().map(row).join('') + '</details>'; }).join('') + '<p class="src">Opponents and final scores as posted on GameChanger.</p></div></div>') +
      (same.length ? sec('sec--paper', hd2('Same age group', 'Other ' + t.age + ' ' + REG[t.reg] + ' teams') + '<div class="tlist">' + same.map(teamCard).join('') + '</div>') : '') + trainCta();
  };

  /* ---------------- PLAYERS BOARD + SAMPLE PLAYER ---------------- */
  P.players = function () {
    var S = D.samplePlayer, cur = G.commits.filter(function (c) { return +c[3] >= 2027; });
    return phero('Players board', 'For college coaches. Committed players by class, and profile pages for players still looking.', 'Players') +
      sec('', hd2('Uncommitted', 'Player profiles') + '<div class="tlist"><a class="pc pc--s" href="player.html"><div class="pc__i">' + S.initials + '</div><div><b>' + S.name + ' ' + smp() + '</b><span>' + S.pos + ', Class of ' + S.grad + ', ' + S.ht + ', ' + S.wt + '</span><em>Open the sample profile</em></div></a></div><p class="fine" style="margin-top:12px">The club does not post rosters or player measurables publicly, so one made up player shows what a profile looks like. On the live site every 15U to 18U player gets a page like this, and college coaches can filter by class and position.</p>' +
        '<div class="grp"><h3>Committed, classes of 2027 and 2028</h3><span>' + cur.length + ' players</span></div><div class="tlist tlist--3">' + cur.map(function (c) { return '<div class="pc"><div class="pc__i">' + initials(c[0]) + '</div><div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + ', Class of ' + c[3] + '</span><em>' + esc(c[2]) + '</em></div></div>'; }).join('') + '</div><p class="src">Names, high schools and colleges are from the club\'s College Commits page.</p>') +
      sec('sec--ink', '<div class="split"><div>' + kick('College coaches') + '<h2>Want a player\'s info sheet?</h2><p class="lede" style="margin-top:12px">The club keeps a player info sheet ready for college coaches at all times. Ask the recruiting advisor for your region.</p></div><div class="call"><a href="mailto:rrua@t3warhawks.com">Ryan Rua, Cleveland<span>rrua@t3warhawks.com</span></a><a href="mailto:awestbrook@t3warhawks.com">Andrew Westbrook, Columbus<span>awestbrook@t3warhawks.com</span></a></div></div>');
  };
  P.player = function () {
    var S = D.samplePlayer;
    return '<section class="phero"><div class="wrap"><p class="crumb"><a href="players.html">Players</a> / Sample profile</p><div class="pp__id"><div class="pp__av">' + S.initials + '</div><div><h1 style="font-size:clamp(28px,7.4vw,56px)">' + S.name + '</h1><p style="margin-top:8px">' + S.pos + ' &middot; Class of ' + S.grad + ' &middot; No. ' + S.num + '</p></div></div><p style="font-size:14.5px">' + smp('Sample profile') + ' Every name, number and stat on this page is made up to show the layout. No real player is shown.</p></div></section>' +
      sec('', '<div class="pp"><div>' + kick('Measurables') + '<div class="meas">' + S.measurables.map(function (m) { return '<div><b>' + m[1] + '<small>' + m[2] + '</small></b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p class="fine" style="margin-top:8px">' + smp() + ' On the live site these come from Scout Day and T3 testing (Hit Trax, Rapsodo and Stalker), with the date of each test.</p></div>' +
        '<div class="split split--top"><div>' + kick('Profile') + '<dl class="kv"><dt>Bats / throws</dt><dd>' + S.bt + '</dd><dt>Height / weight</dt><dd>' + S.ht + ', ' + S.wt + '</dd><dt>High school</dt><dd>' + S.hs + '</dd><dt>GPA</dt><dd>' + S.gpa + '</dd><dt>Team</dt><dd>' + S.team + '</dd><dt>Status</dt><dd>Uncommitted</dd></dl><p class="fine">' + smp() + '</p></div><div>' + kick('Video') + '<div class="vid">' + S.video.map(function (v) { return '<div><i aria-hidden="true"></i><span><b>' + v + '</b><br><span class="fine">Video link slot. Paste a YouTube or Hudl link.</span></span></div>'; }).join('') + '</div></div></div>' +
        '<div>' + kick('Hitting') + '<div class="scrollx"><table class="stat"><thead><tr><th>Season</th><th>G</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>SB</th><th>AVG</th><th>OBP</th><th>SLG</th></tr></thead><tbody>' + S.hitting.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div>' + kick('Pitching') + '<div class="scrollx"><table class="stat"><thead><tr><th>Season</th><th>G</th><th>IP</th><th>W</th><th>L</th><th>H</th><th>BB</th><th>K</th><th>ERA</th><th>WHIP</th></tr></thead><tbody>' + S.pitching.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="fine" style="margin-top:8px">' + smp() + ' Sample stat lines.</p></div></div>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Coach contact') + '<h2>Ask about this player</h2><p class="lede" style="margin-top:12px">College coaches go through the club. Ryan Rua is Director of Baseball Operations and Recruiting Advisor.</p></div><div class="call"><a href="tel:4405414108">Call Ryan Rua<span>440-541-4108</span></a><a href="mailto:rrua@t3warhawks.com">Email<span>rrua@t3warhawks.com</span></a></div></div>');
  };

  /* ---------------- COMMITS ---------------- */
  P.commits = function () {
    var norm = { 'Baldwin Wallace University': 'Baldwin Wallace', 'Lorain County Community College': 'Lorain County CC', 'Otterbein University': 'Otterbein', 'University Of Findlay': 'University of Findlay', 'Mount Union': 'Mount Union' };
    var cnt = {}; G.commits.forEach(function (c) { var k = norm[c[2]] || c[2]; cnt[k] = (cnt[k] || 0) + 1; });
    var top = Object.keys(cnt).map(function (k) { return [k, cnt[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 12);
    var years = []; G.commits.forEach(function (c) { if (years.indexOf(c[3]) < 0) years.push(c[3]); });
    var faces = G.commits.filter(function (c) { return G.faces[c[0]]; });
    var pros = G.commits.filter(function (c) { return /Texas Rangers/.test(c[2]); });
    return phero('College commits', '507 college commits to 117 schools since 2014.', 'Commits', 'img/photos/huddle.webp', '50% 30%') +
      sec('', '<div class="nums nums--light">' + D.commitSplit.map(function (b) { return '<div><b>' + b[1] + '</b><span>' + b[0] + ' commits</span><i>Since 2014</i></div>'; }).join('') + '</div><p class="src">Counts from the club\'s College Commits page.</p>') +
      sec('sec--paper', hd2('In college now', 'Warhawks on college rosters', 'Official roster headshots from each player\'s college athletics site. A photo is shown only where the name, the school and the high school all match the club\'s list.') + '<div class="faces">' + faces.map(faceCard).join('') + '</div><p class="src">' + faces.length + ' headshots, each from the college\'s own baseball roster page.</p>') +
      sec('sec--ink', hd2('Where they go', 'The 12 schools with the most Warhawks') + '<div class="plq">' + top.map(function (t) { return '<div><b>' + t[1] + '</b><span>' + esc(t[0]) + '</span></div>'; }).join('') + '</div><p class="src">Counted from the club\'s public commit list.</p>' +
        '<div style="margin-top:34px">' + kick('Drafted') + '<h3 style="margin-bottom:6px">Pro ball</h3>' + pros.map(commitRow).join('') + '<p class="src">Listed with an MLB team on the club\'s commit list.</p></div>') +
      sec('', hd2('The full list', 'Every commit since 2014', 'Search a name, a high school or a college.') + '<div class="two" style="margin-bottom:16px">' + '<div class="fld"><label for="cq">Search</label><input id="cq" type="search" placeholder="Name, high school or college" autocomplete="off"></div><div class="fld"><label for="cy">Grad year</label><select id="cy"><option value="">All years</option>' + years.map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select></div></div><p class="fine" id="cn"></p><div id="clist"></div><div class="btns"><button class="btn btn--line" id="cmore" type="button">Show more</button></div><p class="src">Names, high schools, colleges and grad years exactly as listed on the club\'s College Commits page.</p>') + trainCta();
  };

  /* ---------------- SCHEDULE ---------------- */
  P.schedule = function () {
    return phero('Schedule and results', 'What is coming up, and every 2026 summer result by team.', 'Schedule') +
      sec('', '<div class="split split--top"><div>' + hd2('Coming up', 'On the calendar') + dateList() + '<p class="src">Dates from the club\'s IPD Academies flyer and Select Invite pages. 2027 summer tournament schedules post here team by team once the club releases them.</p></div><div>' + hd2('2026 results', 'Pick a team') + '<div class="two"><div class="fld"><label for="sreg">Region</label><select id="sreg"><option value="CLE">Cleveland</option><option value="CBUS">Columbus</option></select></div><div class="fld"><label for="steam">Team</label><select id="steam"></select></div></div><div id="sres" style="margin-top:14px"></div><p class="src">Final scores as posted on each team\'s public GameChanger page.</p></div></div>') +
      sec('sec--paper', hd2('How the summer runs', 'Tournaments only') + '<div class="grid3"><div class="loc"><b>No leagues</b><p>Warhawk teams only play in tournaments.</p></div><div class="loc"><b>In season practice</b><p>Baseball practices 1 to 2 times per week with roaming instructional coaches.</p></div><div class="loc"><b>Fall ball</b><p>Optional fall development and games for players on a T3 club. <a href="training.html#fall">Details</a></p></div></div>') + trainCta();
  };

  /* ---------------- TRYOUTS ---------------- */
  P.tryouts = function () {
    var T = D.tryouts;
    return phero('Tryouts', 'How Warhawks tryouts work in Cleveland and Columbus.', 'Tryouts', 'img/photos/flag.webp', '50% 40%') +
      sec('', '<div class="split split--top"><div>' + hd2('2027 season', 'Tryouts ran in July') + '<p class="lede">Tryouts for the 2027 summer teams were held in July 2026. The dates below are from the club\'s flyers and show how the three weeks were laid out. Looking for a spot now? Use the form and a director will reach out.</p>' + '<div class="tabs" role="tablist" style="margin-top:20px">' + T.regions.map(function (r, i) { return '<button class="tab" role="tab" aria-selected="' + (i === 0) + '" data-try="' + r.id + '">' + r.name + '</button>'; }).join('') + '</div>' +
        T.regions.map(function (r, i) { return '<div data-trybox="' + r.id + '"' + (i ? ' hidden' : '') + '><div class="loc" style="margin-bottom:14px"><b>' + r.where + '</b><p>' + r.addr + '</p></div><table class="price"><thead><tr><th>Age group</th><th>July 2026 dates</th></tr></thead><tbody>' + r.groups.map(function (g) { return '<tr><td><b>' + g[0] + '</b></td><td>' + g[1].join('<br>') + '</td></tr>'; }).join('') + '</tbody></table><div style="max-width:260px;margin-top:16px">' + pic(r.flyer, '1236/1600', r.name + ' tryout flyer', 'pic--flyer', r.flyer) + '<p class="cap">The club\'s flyer. Tap to open.</p></div></div>'; }).join('') + '</div>' +
        '<div>' + kick('Good to know') + ticks(T.rules) + '<p><b>What to wear.</b> ' + T.attire + '</p><p><b>Which age group.</b> ' + T.ageRule + '</p><p><b>Cannot make a date?</b> A private tryout option for an additional cost is available during registration for 15U to 18U only.</p><p class="fine">In Cleveland, T3 Baseball runs tryouts for three of its clubs together, the Warhawks included.</p></div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd2('Ask about a spot', 'Tell us about your player', 'Free to ask. A director for your region gets back to you.') + ticks(['Open roster spots come up during the year', 'Get a text when 2028 season tryout dates post', '15U to 18U can ask for a private tryout']) + '</div><form class="form card sample-form" data-done="Thanks. On the live site this goes straight to the director for your region and you get a text back."><div class="two">' + field('t_player', 'Player name', 'text', 'required') + select('t_age', '2027 age group', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U', 'College']) + '</div><div class="two">' + select('t_reg', 'Region', ['Cleveland', 'Columbus']) + select('t_pos', 'Primary position', ['Pitcher', 'Catcher', 'Infield', 'Outfield']) + '</div><div class="two">' + field('t_grad', 'High school grad year', 'text', 'inputmode="numeric" placeholder="2030"') + field('t_team', 'Current team', 'text') + '</div><div class="two">' + field('t_parent', 'Parent name', 'text', 'required') + field('t_phone', 'Mobile', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email', 'required') + '<label class="chk"><input type="checkbox" name="t_text"> <span>Text me when 2028 season tryout dates post.</span></label><button class="btn btn--red" type="submit">Send to a director</button>' + formNote() + '</form></div>');
  };

  /* ---------------- REGISTER ---------------- */
  P.register = function () {
    return phero('Register', 'Accept a roster spot and get set up for the season.', 'Register') +
      sec('', '<div class="split split--top"><form class="form card sample-form" data-done="You are registered (sample). On the live site the family gets a confirmation and a payment link, and the director sees the player on the team list."><h3>Player registration ' + smp('Sample form') + '</h3><div class="two">' + field('r_player', 'Player name', 'text', 'required') + field('r_dob', 'Date of birth', 'date', 'required') + '</div><div class="two"><div class="fld"><label for="r_team">Team offered</label><select id="r_team" name="r_team">' + G.teams.map(function (t) { return '<option>' + REG[t.reg] + ' ' + esc(t.name) + '</option>'; }).join('') + '</select></div>' + field('r_grad', 'High school grad year', 'text', 'inputmode="numeric"') + '</div><div class="two">' + select('r_top', 'Jersey top size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_hat', 'Hat size', ['S/M', 'M/L', 'L/XL']) + '</div><div class="two">' + field('r_parent', 'Parent name', 'text', 'required') + field('r_phone', 'Mobile', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') + select('r_pay', 'How you will pay', ['Pay in full', 'Installment plan']) + '<label class="chk"><input type="checkbox" required> <span>I have read the player and parent expectations.</span></label><button class="btn btn--red" type="submit">Register</button><p class="form__note">Sample form. No card details are asked for and nothing is sent or saved. Team fees are not posted publicly, so none are shown here.</p></form>' +
        '<div>' + kick('What is included') + '<h2 style="margin-bottom:8px">In your team package</h2>' + ticks(['Baseball practices 1 to 2 times per week', 'Athletic training sessions included', 'Year around structured training', 'Access to Hit Trax, Rapsodo and Stalker gun', 'Marucci uniforms and apparel through the online team store']) + '<h3 style="margin-top:24px">Extra fees</h3><p>There is one additional fee for our uniform package. Then we have optional added fees that include lessons, camps, and additional athlete training on top of what is provided in our team packages.</p><div class="btns"><a class="btn btn--line" href="training.html">Optional training</a><a class="more" href="' + C.shop + '" rel="noopener" style="align-self:center">Marucci team shop</a></div></div></div>');
  };

  /* ---------------- COACHES ---------------- */
  P.coaches = function () {
    function list(reg) { return G.staff.filter(function (s) { return s.reg === reg; }); }
    return phero('Directors and instructors', 'Former big leaguers, college coaches and high school head coaches, on the turf every week.', 'Coaches') +
      sec('', hd2('Directors', 'Meet your T3 Warhawks directors') + '<div class="form">' + D.directors.map(function (d) { return '<div class="dir">' + pic('img/staff/' + d.ph + '.webp', '4/5', d.n) + '<div class="dir__b"><h3 style="margin-top:16px">' + d.n + '</h3><span>' + d.role + '</span><p>' + d.bio + '</p><div class="dir__c"><a class="btn btn--sm" href="' + tel(d.phone) + '">' + d.phone + '</a><a class="btn btn--sm btn--line" href="mailto:' + d.email + '">' + d.email + '</a></div></div></div>'; }).join('') + '</div>') +
      sec('sec--paper', hd2('Instructors', 'The people running the reps', 'Tap Experience on any card for coaching and playing history, as the club lists it.') + '<div class="tabs" role="tablist"><button class="tab" role="tab" aria-selected="true" data-staff="CLE">Cleveland (' + list('CLE').length + ')</button><button class="tab" role="tab" aria-selected="false" data-staff="CBUS">Columbus (' + list('CBUS').length + ')</button></div><div class="staff" data-staffbox="CLE">' + list('CLE').map(function (s) { return staffCard(s); }).join('') + '</div><div class="staff" data-staffbox="CBUS" hidden>' + list('CBUS').map(function (s) { return staffCard(s); }).join('') + '</div><p class="src">Names, roles, photos and experience from the club\'s Cleveland and Columbus instructor pages. A hawk shows where the club has not posted a photo.</p>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Lessons') + '<h2>Want one of them for a lesson?</h2><p class="lede" style="margin-top:12px">Pick a skill, pick a coach and ask for a time.</p></div><div class="btns"><a class="btn btn--red" href="training.html#lessons">Book a lesson</a></div></div>');
  };

  /* ---------------- ABOUT ---------------- */
  P.about = function () {
    return phero('About the program', D.pillarsLine, 'About', 'img/photos/runner.webp', '50% 30%') +
      sec('', '<div class="split split--top"><div>' + hd2('Who we are', 'An elite youth baseball program in Northeast and Central Ohio') + '<p class="lede">' + D.about + '</p><div class="btns"><a class="btn" href="teams.html">See the teams</a><a class="btn btn--line" href="coaches.html">Meet the staff</a></div></div><div>' + kick('How we got here') + '<ul class="tl">' + D.history.map(function (h) { return '<li><b>' + h[0] + '</b>' + h[1] + '</li>'; }).join('') + '</ul><p class="src">From the club\'s director bios and commit page, and Prep Baseball Ohio\'s 2022 and 2024 organization write ups.</p></div></div>') +
      sec('sec--red', hd2('The Warhawk Way', 'Just a few of the items that make us who we are') + '<div class="way">' + D.way.map(function (w) { return '<div><b>' + w[0] + '</b><span>' + w[1] + '</span></div>'; }).join('') + '</div>') +
      sec('sec--paper', hd2('The 3 pillars', 'What every family gets') + '<div class="grid3">' + D.pillars.map(function (p, i) { return '<div class="pil"><div class="pil__b"><span class="pil__n">0' + (i + 1) + '</span><h3>' + p.t + '</h3><ul>' + p.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>'; }).join('') + '</div><div style="max-width:220px;margin-top:18px">' + pic('img/flyers/pillars.webp', '1543/1600', 'The club\'s full 3 pillars chart', 'pic--flyer', 'img/flyers/pillars.webp') + '<p class="cap">The club\'s full chart. Tap to open.</p></div>') +
      sec('', '<div class="split split--top"><div>' + hd2('Titles', 'Tournament championships') + D.titles.map(function (t) { return '<div class="crow"><b>' + t[1] + '</b><em>' + t[2] + '</em><span>' + t[3] + '</span><i>' + t[0] + '</i></div>'; }).join('') + '<p class="src">As reported by Prep Baseball Ohio, 2024 Summer Org Wrapup. More titles go here as the club adds them.</p></div><div>' + hd2('Questions', 'Frequently asked') + '<div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div></div>') + trainCta();
  };

  /* ---------------- FACILITY ---------------- */
  P.facility = function () {
    var F = D.facility;
    return phero('Facility', 'T3 Warhawks x T3 Performance. Two state of the art buildings in Avon.', 'Facility', 'img/fac/turf1.webp', '50% 60%') +
      sec('', '<div class="nums nums--light">' + F.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div><div class="split split--top" style="margin-top:34px"><div>' + hd2('Home turf', 'We own the building. We do not rent.') + '<p class="lede">T3 Warhawks have a state of the art home indoor facility at T3 Performance in Avon, OH: 2 buildings with over 60,000 square feet of turf space, 9 batting cages, high level equipment and technology access, along with 2 fully equipped weight rooms.</p>' + ticks(F.list) + '<div class="btns"><a class="btn btn--red" href="training.html#cages">Request cage or turf time</a></div></div><div>' + pic('img/fac/weights1.webp', '16/9', 'Weight room and sprint lanes', '', 'img/fac/weights1.webp') + '<div style="height:8px"></div>' + pic('img/fac/cages2.webp', '16/9', 'Batting cages', '', 'img/fac/cages2.webp') + '</div></div>') +
      sec('sec--ink', hd2('Look around', 'Inside the two buildings') + '<div class="mason">' + F.photos.map(function (p) { return pic('img/fac/' + p[0] + '.webp', p[1] + '/' + p[2], p[3], '', 'img/fac/' + p[0] + '.webp'); }).join('') + '</div><p class="src">Photos from the club\'s facility page and T3 Performance.</p>') +
      sec('sec--paper', hd2('Locations', 'Four T3 Performance sites') + '<div class="grid2">' + F.locations.map(function (l) { return '<div class="loc"><b>' + l[0] + '</b><p>' + l[1] + '</p><p>' + l[3] + '</p><p><a href="' + tel(l[2]) + '">' + l[2] + '</a> &middot; <a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('T3 Performance ' + l[1]) + '" rel="noopener">Directions</a></p></div>'; }).join('') + '</div>') + trainCta();
  };

  /* ---------------- TRAINING ---------------- */
  P.training = function () {
    var I = D.ipd, L = D.lessons, V = D.velo;
    var jump = [['ipd', 'IPD Academies'], ['lessons', 'Lessons'], ['velo', 'VELO strength'], ['cages', 'Cages and turf'], ['fall', 'Fall ball']];
    var ipdForm = '<form class="flow" id="ipdForm" novalidate>' +
      '<div class="flow__step"><b>1</b><span>Player\'s age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + I.ages.map(function (a, i) { return '<label><input type="radio" name="i_age" value="' + a.id + '"' + (i === 1 ? ' checked' : '') + '><span>' + a.label + '</span></label>'; }).join('') + '</div>' +
      '<div class="flow__step"><b>2</b><span>On a T3 club team?</span></div><div class="seg seg--2" role="radiogroup" aria-label="Club player"><label><input type="radio" name="i_club" value="club" checked><span>Yes, T3 club<small>Warhawks, Lumberjacks, Legends, Force, Sluggers</small></span></label><label><input type="radio" name="i_club" value="non"><span>Not yet<small>Open to non club players</small></span></label></div>' +
      '<div class="flow__step"><b>3</b><span>Tap the sessions you want</span></div><div class="opts">' + I.sessions.map(function (s) { return '<label class="opt" data-s="' + s.id + '"><input type="checkbox" name="i_sess" value="' + s.id + '"' + (s.id === 's2' ? ' checked' : '') + '><span class="opt__t" aria-hidden="true"></span><span class="opt__b"><b>' + s.name + '</b><span>' + s.dates + '. Tuesdays, <span class="opt__time"></span></span><i>' + s.count + ' academies. ' + s.note + '</i></span><span class="opt__p"></span></label>'; }).join('') + '</div>' +
      '<div class="flow__step"><b>4</b><span>Primary position</span></div><div class="seg seg--2" role="radiogroup" aria-label="Primary position">' + I.positions.map(function (p, i) { return '<label><input type="radio" name="i_pos" value="' + p + '"' + (i === 2 ? ' checked' : '') + '><span>' + p + '</span></label>'; }).join('') + '</div>' +
      '<div class="flow__step"><b>5</b><span>Add on</span></div><div class="opts"><label class="opt" data-s="velo"><input type="checkbox" name="i_velo" value="1"><span class="opt__t" aria-hidden="true"></span><span class="opt__b"><b>VELO movement assessment</b><span>60 minutes, one on one with a T3 performance coach. Ages 12 to 18.</span></span><span class="opt__p">Free</span></label></div>' +
      '<div class="flow__step"><b>6</b><span>Player and parent</span></div><div class="form"><div class="two">' + field('i_player', 'Player name', 'text', 'required autocomplete="off"') + field('i_parent', 'Parent name', 'text', 'required autocomplete="name"') + '</div><div class="two">' + field('i_phone', 'Mobile', 'tel', 'required autocomplete="tel"') + field('i_email', 'Email', 'email', 'required autocomplete="email"') + '</div>' +
      '<div class="seg seg--2" role="radiogroup" aria-label="Payment"><label><input type="radio" name="i_pay" value="full" checked><span>Pay in full</span></label><label><input type="radio" name="i_pay" value="plan"><span>Installment plan</span></label></div>' +
      '<label class="chk"><input type="checkbox" id="i_waiver"> <span>I agree to the T3 Performance waiver.</span></label></div>' +
      '<div class="sum" aria-live="polite"><div class="sum__l" id="ipdLines"></div><div class="sum__t"><span>Total</span><b id="ipdTot">$0</b></div><p class="sum__p" id="ipdPlan"></p></div><p class="err" id="ipdErr" hidden></p>' +
      '<div class="btns"><button class="btn btn--red" type="submit" style="flex:1">Reserve the spot</button></div>' + formNote() + '<p class="form__note" style="margin-top:6px">Sessions, times and prices are from the club\'s IPD Academies flyer. On the live site the parent pays here and gets a confirmation text, and T3 sees every sign up in one list with the session caps counted for them.</p></form>';
    return phero('Training', 'Position academies, private lessons, strength and speed, and cage time. All under one roof at T3 Performance.', 'Training', 'img/fac/mounds.webp', '50% 55%') +
      '<div class="jumpbar"><div class="wrap"><div class="jump">' + jump.map(function (j) { return '<a class="chip" href="#' + j[0] + '">' + j[1] + '</a>'; }).join('') + '</div></div></div>' +
      sec('', '<div class="split split--top"><div>' + hd2('IPD Academies', 'Individual Position Development', 'IPDs are additional training sessions designed to give players a deep focus on their primary position through high rep work, skill development, and detailed instruction. Hitting instruction is also included.') + ticks(I.facts) + '</div><div><div class="scrollx"><table class="price"><thead><tr><th>Ages</th><th>Package</th><th>Non club</th><th>T3 club</th></tr></thead><tbody><tr><td><b>8U to 14U</b></td><td>1 session (12)</td><td>$750</td><td><b>$600</b></td></tr><tr><td><b>8U to 14U</b></td><td>Both (24)</td><td>$1,300</td><td><b>$1,000</b></td></tr><tr><td><b>15U to 18U</b></td><td>Session 1 only</td><td>$500</td><td><b>$500</b></td></tr></tbody></table></div><p class="fine" style="margin-top:8px">Installment plans available. Prices from the club\'s flyer.</p><div style="display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:center;margin-top:14px">' + pic('img/flyers/ipd.webp', '1102/1427', 'IPD Academies flyer', 'pic--flyer', 'img/flyers/ipd.webp') + '<p class="cap" style="margin:0">The club\'s IPD flyer. Tap to open it full size.</p></div></div></div>', 'ipd') +
      sec('sec--ink', hd2('IPD sign up', 'Reserve a spot in about a minute', 'Pick the age group, tap the sessions and see the total before you pay.') + '<div class="split split--top split--wide"><div class="card" id="ipdCard">' + ipdForm + '</div><div class="ipdside">' + pic('img/photos/bp.webp', '3/2', 'Hitting work in the cages with ball tracking', '', 'img/photos/bp.webp') + '<p class="cap">Cage work at T3 Performance.</p></div></div>', 'ipd-signup') +
      sec('', hd2('Private lessons', 'Pick a skill. Pick your coach.', L.line) + '<div class="nums nums--light" style="margin-bottom:26px">' + L.facts.map(function (f) { return '<div><b style="font-size:clamp(24px,6.4vw,38px)">' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '<div><b style="font-size:clamp(24px,6.4vw,38px)">3</b><span>Lesson sites</span><i>Avon, Beachwood, Lorain</i></div></div>' +
        '<form class="form sample-form" id="lessonForm" data-done="Lesson request received (sample). On the live site the coach gets the request, confirms a time and the family gets a text."><div><span class="lbl">Skill</span><div class="chips" id="skillChips" style="margin-top:8px">' + L.skills.map(function (s, i) { return '<button type="button" class="chip" aria-pressed="' + (i === 0) + '" data-skill="' + s + '">' + s + '</button>'; }).join('') + '</div></div><div><span class="lbl">Region</span><div class="chips" id="lregChips" style="margin-top:8px"><button type="button" class="chip" aria-pressed="true" data-lreg="CLE">Cleveland</button><button type="button" class="chip" aria-pressed="false" data-lreg="CBUS">Columbus</button></div></div><div><span class="lbl">Coach <span id="coachCount" class="fine" style="text-transform:none;letter-spacing:0"></span></span><div class="coachpick" id="coachPick" style="margin-top:8px"></div></div><div class="two">' + select('l_len', 'Lesson length', ['30 minutes', '60 minutes']) + select('l_where', 'Location', L.where) + '</div><div class="two">' + select('l_when', 'Best time', ['Weekday after school', 'Weekday evening', 'Saturday', 'Sunday']) + field('l_player', 'Player name and age', 'text', 'required') + '</div><div class="two">' + field('l_parent', 'Parent name', 'text', 'required') + field('l_phone', 'Mobile', 'tel', 'required') + '</div><button class="btn btn--red" type="submit">Request this lesson</button>' + formNote() + '<p class="form__note">Coaches and specialties are from the club\'s instructor pages. Lesson rates are not posted publicly, so no price is shown; on the live site each coach\'s rate and open times show here.</p></form>', 'lessons') +
      sec('sec--paper', '<div class="split split--top"><div>' + hd2('VELO', 'Strength and speed for baseball players', V.line) + ticks(V.facts) + '<h3 style="margin:22px 0 8px">Inside a VELO class</h3><div class="chips">' + V.blocks.map(function (b, i) { return '<span class="chip" style="cursor:default">' + (i + 1) + '. ' + b + '</span>'; }).join('') + '</div><p class="src">From T3 Performance\'s VELO page.</p></div><div>' + pic('img/train/speed1.webp', '3/2', 'Sprint work on the turf at T3 Performance', '', 'img/train/speed1.webp') + '<form class="form card sample-form" style="margin-top:16px" data-done="Assessment request received (sample). On the live site T3 confirms a time by text."><h3>Book the free assessment</h3><div class="two">' + field('v_player', 'Athlete name', 'text', 'required') + select('v_age', 'Age', ['12', '13', '14', '15', '16', '17', '18']) + '</div><div class="two">' + field('v_parent', 'Parent name', 'text', 'required') + field('v_phone', 'Mobile', 'tel', 'required') + '</div>' + select('v_goal', 'Main goal', ['Throw harder', 'Run faster', 'Hit for more power', 'Stay healthy all season']) + '<button class="btn btn--red" type="submit">Request my assessment</button>' + formNote() + '</form></div></div>', 'velo') +
      sec('', '<div class="split split--top"><div>' + hd2('Cages and turf', 'Rent a cage, a bullpen or the field', D.rentals.line) + ticks(['9 batting cages', 'Bullpens for pitching sessions', '2 turf fields: 180 by 150 feet and 150 by 130 feet', 'Full and half fields, with nets to split or combine space']) + '<div class="strip" style="grid-template-columns:1fr 1fr">' + pic('img/fac/cages1.webp', '4/3', 'Cage lanes', '', 'img/fac/cages1.webp') + pic('img/fac/turf3.webp', '4/3', 'Turf field', '', 'img/fac/turf3.webp') + '</div></div><form class="form card sample-form" data-done="Rental request received (sample). On the live site T3 answers with pricing and open times, and approved rentals land on the facility calendar."><h3>Request a time</h3><div><span class="lbl">Space</span><div class="seg seg--2 seg--light" style="margin-top:8px">' + D.rentals.spaces.map(function (s, i) { return '<label><input type="radio" name="c_space" value="' + s + '"' + (i === 0 ? ' checked' : '') + '><span>' + s + '</span></label>'; }).join('') + '</div></div><div class="two">' + field('c_date', 'Date', 'date', 'required') + select('c_time', 'Start time', ['3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM']) + '</div><div class="two">' + select('c_len', 'How long', ['30 minutes', '1 hour', '90 minutes', '2 hours']) + select('c_loc', 'Location', ['Avon', 'Lorain']) + '</div><div class="two">' + field('c_name', 'Your name or team', 'text', 'required') + field('c_phone', 'Mobile', 'tel', 'required') + '</div><button class="btn btn--red" type="submit">Send request</button>' + formNote() + '<p class="form__note">Rental pricing is not posted publicly, so none is shown.</p></form></div>', 'cages') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd2('Fall ball', 'Fall development and games', D.fall.line) + ticks(D.fall.facts) + '<p class="fine">2026 fall registration closed August 16. Questions: ' + D.fall.contact + '.</p></div><div class="strip" style="grid-template-columns:1fr 1fr">' + pic('img/flyers/fall-cle.webp', '1024/1536', 'Cleveland fall ball flyer', 'pic--flyer', 'img/flyers/fall-cle.webp') + pic('img/flyers/fall-cbus.webp', '1024/1536', 'Columbus fall ball flyer', 'pic--flyer', 'img/flyers/fall-cbus.webp') + '<p class="cap" style="grid-column:1/-1">The club\'s 2026 fall ball flyers. Tap to open.</p></div></div>', 'fall') +
      '<div class="sticky-total" id="stickyTotal" hidden><div><b id="stTot">$0</b><span id="stLine"></span></div><a class="btn btn--red btn--sm" href="#ipdErr">Review</a></div>';
  };

  /* ---------------- EVENTS ---------------- */
  P.events = function () {
    return phero('Select Invites', 'Two invite only round robins the Warhawks host for 16U and 17U teams, in front of college coaches.', 'Select Invites', 'img/photos/jennings.webp', '50% 50%') +
      sec('', '<div class="grid2">' + D.invites.map(function (v) {
        var c = v.colleges;
        return '<div class="inv"><div class="inv__h"><span class="hero__where">' + v.edition + '</span><h2>' + v.name + '</h2><p>' + v.dates + ' &middot; ' + v.days + '</p></div><div class="inv__b"><b>' + v.filled[0] + ' of ' + v.filled[1] + ' teams locked in</b><div class="meter"><i style="width:' + Math.round(v.filled[0] / v.filled[1] * 100) + '%"></i></div><dl class="kv"><dt>Who</dt><dd>' + v.who + '</dd><dt>Format</dt><dd>4 game round robin on turf</dd><dt>Entry</dt><dd>' + v.fee + '</dd><dt>Coverage</dt><dd>' + v.cover + '</dd><dt>Director</dt><dd>Jeff Segal, <a href="tel:2489100123">248-910-0123</a></dd></dl>' +
          '<h3 style="margin:18px 0 8px">Where</h3>' + v.venues.map(function (x) { return '<div class="crow" style="grid-template-columns:1fr"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') +
          '<h3 style="margin:20px 0 4px">' + c.total + ' colleges came in ' + c.year + '</h3><p class="fine">' + c.split + '</p><details class="cols"><summary class="more" style="display:inline-block;cursor:pointer;margin-top:6px">Show the schools</summary><h4>Division I</h4>' + c.d1.join(', ') + '<h4>Division II</h4>' + c.d2.join(', ') + '<h4>Division III</h4>' + c.d3.join(', ') + '<h4>JUCO / NAIA</h4>' + c.other.join(', ') + '</details>' +
          (v.past.length > 1 ? '<h3 style="margin:20px 0 8px">Colleges by year</h3><div class="bars">' + v.past.map(function (p) { return '<div class="bar" style="grid-template-columns:52px 1fr 36px"><span>' + p[0] + '</span><i style="width:' + Math.round(p[1] / 37 * 100) + '%"></i><b>' + p[1] + '</b></div>'; }).join('') + '</div>' : '') + '</div></div>';
      }).join('') + '</div><p class="src">Dates, fees, team counts, venues and college lists are from the club\'s NEO Select Invite and Columbus Select Invite pages.</p>') +
      sec('sec--ink', '<div class="split split--top"><div>' + hd2('Structure and rules', 'A round robin built for showcasing', 'Focused on players showcasing their talent against elite competition on all turf fields in front of numerous college coaches.') + ticks(D.inviteRules) + '</div><div>' + kick('Who is coming in 2027') + '<p>' + D.inviteOrgs + '.</p><p class="fine">Organizations listed for the 2027 NEO Select Invite so far.</p><form class="form card sample-form" style="margin-top:18px" data-done="Invite request received (sample). On the live site this goes to the event director."><h3>Ask for an invite</h3>' + field('e_org', 'Organization and team', 'text', 'required') + '<div class="two">' + select('e_ev', 'Event', ['NEO Select Invite', 'Columbus Select Invite', 'Both']) + select('e_age', 'Age', ['16U', '17U']) + '</div><div class="two">' + field('e_name', 'Coach name', 'text', 'required') + field('e_phone', 'Mobile', 'tel', 'required') + '</div><button class="btn btn--red" type="submit">Send request</button>' + formNote() + '</form></div></div>') +
      sec('', hd2('The fields', 'All turf') + '<div class="strip">' + ['jennings', 'venue1', 'venue2', 'venue3'].map(function (k) { return pic('img/photos/' + k + '.webp', '4/3', 'Select Invite turf field', '', 'img/photos/' + k + '.webp'); }).join('') + '</div><p class="src">Venue photos from the club\'s event pages.</p>');
  };

  /* ---------------- PHOTOS ---------------- */
  P.photos = function () {
    var a = [['photos/huddle', '3/2', 'Warhawks players in front of the plaque wall'], ['photos/runner', '3/2', 'On the bases'], ['photos/flag', '947/627', 'Team huddle under the flag'], ['train/lesson', '3/2', 'One on one work on the turf'], ['photos/bp', '1115/721', 'Cage work with ball tracking'], ['train/speed2', '1500/876', 'Speed work'], ['train/catch', '2/3', 'Catching lesson'], ['train/speed1', '3/2', 'Sprint starts'], ['train/cage', '5/4', 'In the cage'], ['train/gym', '3/2', 'Weight room']];
    return phero('Photos', 'Players, training and the building.', 'Photos') +
      sec('', hd2('Warhawks', 'Players and training') + '<div class="mason">' + a.map(function (p) { return pic('img/' + p[0] + '.webp', p[1], p[2], '', 'img/' + p[0] + '.webp'); }).join('') + '</div>') +
      sec('sec--ink', hd2('T3 Performance', 'The facility') + '<div class="mason">' + D.facility.photos.map(function (p) { return pic('img/fac/' + p[0] + '.webp', p[1] + '/' + p[2], p[3], '', 'img/fac/' + p[0] + '.webp'); }).join('') + '</div><p class="src">All photos are from the club\'s site and T3 Performance\'s site. Follow the club on <a href="' + C.social[0][1] + '" rel="noopener">Instagram</a> for more.</p>');
  };

  /* ---------------- NEWS ---------------- */
  P.news = function () {
    return phero('News', 'What is happening around the program.', 'News') +
      sec('sec--paper', '<div class="grid2">' + D.news.map(function (n) { return '<article class="nw">' + pic(n.img, '16/9', n.t) + '<div class="nw__b"><span class="nw__tag">' + n.tag + '</span><h3>' + n.t + '</h3>' + n.p.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '<a class="more" href="' + n.link[1] + '">' + n.link[0] + '</a><p class="src">Source: ' + n.src + '.</p></div></article>'; }).join('') + '</div><p class="fine" style="margin-top:18px">These posts were written for this sample from facts on the club\'s own pages and the sources named. On the live site the club posts its own news from a phone.</p>');
  };

  /* ---------------- CONTACT ---------------- */
  P.contact = function () {
    return phero('Contact', 'Reach a director or the front desk at T3 Performance.', 'Contact') +
      sec('', '<div class="split split--top"><div>' + hd2('Directors', 'Go straight to the right person') + '<div class="call">' + D.directors.map(function (d) { return '<a href="' + tel(d.phone) + '"><span style="color:inherit;font-weight:700;font-size:inherit">' + d.n + '<br><span>' + d.role + '</span></span><span>' + d.phone + '</span></a>'; }).join('') + '</div><div class="loc" style="margin-top:16px"><b>T3 Performance, Avon</b><p>' + C.address + '</p><p><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p><p><a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('T3 Performance ' + C.address) + '" rel="noopener">Directions</a></p></div><div class="chips" style="margin-top:16px">' + C.social.map(function (s) { return '<a class="chip" href="' + s[1] + '" rel="noopener">' + s[0] + '</a>'; }).join('') + '</div></div>' +
        '<form class="form card sample-form" data-done="Message received (sample). On the live site this goes to the right director by email and text."><h3>Send a message</h3>' + select('m_about', 'What is this about?', ['A team or tryout', 'Lessons or IPD Academies', 'College recruiting', 'Select Invites', 'Cage or turf rental', 'Something else']) + select('m_reg', 'Region', ['Cleveland', 'Columbus']) + '<div class="two">' + field('m_name', 'Your name', 'text', 'required') + field('m_phone', 'Mobile', 'tel') + '</div>' + field('m_email', 'Email', 'email', 'required') + area('m_msg', 'Message') + '<button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>');
  };

  /* ---------------- render ---------------- */
  var key = page === 'index' ? 'home' : page;
  app.innerHTML = header() + '<main>' + (P[key] ? P[key]() : '') + '</main>' + footer();

  /* menu */
  var sheet = document.getElementById('sheet'), mb = document.getElementById('menuBtn');
  function menu(o) { sheet.hidden = !o; mb.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('noscroll', o); }
  mb.addEventListener('click', function () { menu(true); });
  document.getElementById('menuX').addEventListener('click', function () { menu(false); });
  sheet.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu(false); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbI'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var p = e.target.closest && e.target.closest('[data-full]'); if (p) openLb(p); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) closeLb(); else if (!sheet.hidden) menu(false); } if (!lb.hidden && e.key === 'ArrowRight') show(at + 1); if (!lb.hidden && e.key === 'ArrowLeft') show(at - 1); if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement); });
  document.getElementById('lbX').addEventListener('click', closeLb);
  document.getElementById('lbP').addEventListener('click', function () { show(at - 1); });
  document.getElementById('lbN').addEventListener('click', function () { show(at + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* generic tabs */
  function tabs(attr, box) {
    var btns = document.querySelectorAll('[' + attr + ']');
    Array.prototype.forEach.call(btns, function (b) { b.addEventListener('click', function () { Array.prototype.forEach.call(btns, function (x) { x.setAttribute('aria-selected', x === b); }); Array.prototype.forEach.call(document.querySelectorAll('[' + box + ']'), function (x) { x.hidden = x.getAttribute(box) !== b.getAttribute(attr); }); }); });
  }
  tabs('data-try', 'data-trybox'); tabs('data-staff', 'data-staffbox');

  /* sample forms */
  function ticket() { return 'T3-' + Math.floor(1000 + Math.random() * 9000); }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
      d.innerHTML = '<h3>Got it</h3><p>' + esc(f.getAttribute('data-done') || 'Thanks.') + '</p><p class="tix">Reference ' + ticket() + ' ' + smp() + '</p><p class="form__note">This is a sample site. Nothing was sent, saved or charged.</p>';
      f.replaceWith(d); d.focus(); d.scrollIntoView({ block: 'center' });
    });
  });

  /* home: team finder */
  var ht = document.getElementById('homeTeams');
  if (ht) {
    var hreg = 'CLE', hage = '', chips = document.getElementById('ageChips');
    var drawHome = function () {
      var l = G.teams.filter(function (t) { return t.reg === hreg; }), ages = [];
      l.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
      if (ages.indexOf(hage) < 0) hage = ages.indexOf('12U') >= 0 ? '12U' : ages[0];
      chips.innerHTML = ages.map(function (a) { return '<button type="button" class="chip" aria-pressed="' + (a === hage) + '" data-age="' + a + '">' + a + '</button>'; }).join('');
      ht.innerHTML = l.filter(function (t) { return t.age === hage; }).map(teamCard).join('');
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('[data-age]'); if (b) { hage = b.getAttribute('data-age'); drawHome(); } });
    Array.prototype.forEach.call(document.querySelectorAll('[data-reg]'), function (b) { b.addEventListener('click', function () { hreg = b.getAttribute('data-reg'); Array.prototype.forEach.call(document.querySelectorAll('[data-reg]'), function (x) { x.setAttribute('aria-selected', x === b); }); drawHome(); }); });
    drawHome();
  }

  /* commits: search */
  var cl = document.getElementById('clist');
  if (cl) {
    var cq = document.getElementById('cq'), cy = document.getElementById('cy'), cn = document.getElementById('cn'), cm = document.getElementById('cmore'), lim = 40;
    var drawC = function () {
      var q = cq.value.trim().toLowerCase(), y = cy.value;
      var l = G.commits.filter(function (c) { return (!y || c[3] === y) && (!q || (c[0] + ' ' + c[1] + ' ' + c[2]).toLowerCase().indexOf(q) >= 0); });
      cn.textContent = l.length + (l.length === 1 ? ' commit' : ' commits') + (q || y ? ' match' : ' on the club\'s list');
      cl.innerHTML = l.slice(0, lim).map(commitRow).join('') || '<p class="empty">No one matches that search.</p>';
      cm.hidden = l.length <= lim; cm.textContent = 'Show ' + Math.min(60, l.length - lim) + ' more';
    };
    cq.addEventListener('input', function () { lim = 40; drawC(); }); cy.addEventListener('change', function () { lim = 40; drawC(); });
    cm.addEventListener('click', function () { lim += 60; drawC(); });
    drawC();
  }

  /* schedule: results by team */
  var sres = document.getElementById('sres');
  if (sres) {
    var sreg = document.getElementById('sreg'), steam = document.getElementById('steam');
    var fill = function () { steam.innerHTML = G.teams.filter(function (t) { return t.reg === sreg.value; }).map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join(''); drawS(); };
    var drawS = function () {
      var t = team(steam.value), g = (G.games[t.id] || []).slice().reverse();
      sres.innerHTML = '<div class="tc" style="grid-template-columns:1fr auto;margin-bottom:8px"><div class="tc__n"><b>' + esc(t.name) + '</b><span>' + esc(t.coach) + '</span></div><div class="tc__r">' + rec(t) + '<small>GameChanger</small></div></div>' + g.slice(0, 12).map(function (x) { var d = dt(x[0]), r = x[3] > x[4] ? 'W' : x[3] < x[4] ? 'L' : 'T'; return '<div class="res"><time>' + MON[d.getMonth()] + ' ' + d.getDate() + '</time><i class="wl ' + r + '">' + r + '</i><span>' + (x[2] === 'A' ? 'at ' : 'vs ') + esc(x[1]) + '</span><b>' + x[3] + ' - ' + x[4] + '</b></div>'; }).join('') + '<div class="btns"><a class="btn btn--line btn--sm" href="team.html?id=' + t.id + '">All ' + g.length + ' games</a></div>';
    };
    sreg.addEventListener('change', fill); steam.addEventListener('change', drawS); fill();
  }

  /* training: lesson coach picker */
  var cpk = document.getElementById('coachPick');
  if (cpk) {
    var skill = 'Hitting', lreg = 'CLE';
    var KEY = { Hitting: /hitting/i, Pitching: /pitching/i, Catching: /catching/i, Infield: /infield|defense/i, Outfield: /outfield|defense/i };
    var drawP = function () {
      var l = G.staff.filter(function (s) { return s.reg === lreg && KEY[skill].test(s.role); });
      document.getElementById('coachCount').textContent = '(' + l.length + ' ' + skill.toLowerCase() + ' coaches)';
      cpk.innerHTML = l.map(function (s, i) { return '<label class="cp"><input type="radio" name="l_coach" value="' + esc(s.n) + '"' + (i === 0 ? ' checked' : '') + '>' + (s.ph ? pic('img/staff/' + s.ph + '.webp', '1/1', s.n) : '<div class="sf__no"><img src="img/hawk.png" alt="" loading="lazy"></div>') + '<b>' + esc(s.n) + '</b><span>' + esc((s.p[0] || s.c[0] || s.role).slice(0, 60)) + '</span></label>'; }).join('') || '<p class="empty">No coach listed for that skill yet.</p>';
    };
    document.getElementById('skillChips').addEventListener('click', function (e) { var b = e.target.closest('[data-skill]'); if (!b) return; skill = b.getAttribute('data-skill'); Array.prototype.forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); drawP(); });
    document.getElementById('lregChips').addEventListener('click', function (e) { var b = e.target.closest('[data-lreg]'); if (!b) return; lreg = b.getAttribute('data-lreg'); Array.prototype.forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); drawP(); });
    drawP();
  }

  /* training: IPD sign up with a running total */
  var ipd = document.getElementById('ipdForm');
  if (ipd) {
    var I = D.ipd, st = document.getElementById('stickyTotal'), err = document.getElementById('ipdErr');
    document.body.classList.add('has-total');
    var val = function (n) { var r = ipd.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ''; };
    var state = function () {
      var age = val('i_age'), club = val('i_club'), hs = age === 'h';
      var picks = Array.prototype.map.call(ipd.querySelectorAll('input[name="i_sess"]:checked'), function (x) { return x.value; });
      var total = hs ? (picks.length ? I.price.hs : 0) : (picks.length ? I.price.young[club][picks.length] : 0);
      return { age: age, club: club, hs: hs, picks: picks, total: total, velo: ipd.querySelector('input[name="i_velo"]').checked };
    };
    var calc = function () {
      var age = val('i_age'), hs = age === 'h', club = val('i_club');
      I.sessions.forEach(function (s) {
        var o = ipd.querySelector('.opt[data-s="' + s.id + '"]'), inp = o.querySelector('input'), ok = !!s.times[age];
        if (!ok) inp.checked = false; inp.disabled = !ok; o.classList.toggle('off', !ok);
        o.querySelector('.opt__time').textContent = ok ? s.times[age] : 'not offered for 15U to 18U';
        o.querySelector('.opt__p').innerHTML = ok ? money(hs ? I.price.hs : I.price.young[club][1]) + '<small>' + (hs ? 'club and non club' : 'one session') + '</small>' : '';
      });
      var vo = ipd.querySelector('.opt[data-s="velo"]'), vi = vo.querySelector('input'), vok = age !== 'y';
      if (!vok) vi.checked = false; vi.disabled = !vok; vo.classList.toggle('off', !vok);
      var S = state(), lines = [], one = S.hs ? I.price.hs : I.price.young[S.club][1];
      S.picks.forEach(function (id) { var s = I.sessions.filter(function (x) { return x.id === id; })[0]; lines.push('<div><span>' + s.name + ', ' + s.dates + '</span><span>' + money(one) + '</span></div>'); });
      if (!S.hs && S.picks.length === 2) lines.push('<div class="save"><span>Both sessions price</span><span>- ' + money(one * 2 - S.total) + '</span></div>');
      if (S.velo) lines.push('<div><span>VELO movement assessment</span><span>Free</span></div>');
      document.getElementById('ipdLines').innerHTML = lines.join('') || '<div><span class="fine">Tap a session above to add it.</span><span></span></div>';
      document.getElementById('ipdTot').textContent = money(S.total);
      document.getElementById('ipdPlan').innerHTML = S.total ? (val('i_pay') === 'plan' ? '2 payments of ' + money(S.total / 2) + ' ' + smp('Sample split') + ' The flyer says installment plans are available; the split is set by T3.' : (S.club === 'club' && !S.hs ? 'T3 club price applied.' : (S.hs ? '15U to 18U: one price for club and non club players.' : 'Non club price. T3 club players pay less.'))) : '';
      document.getElementById('stTot').textContent = money(S.total);
      document.getElementById('stLine').textContent = S.picks.length ? S.picks.length + (S.picks.length === 1 ? ' session' : ' sessions') + ', ' + I.ages.filter(function (a) { return a.id === S.age; })[0].label : 'No session picked yet';
      if (!err.hidden) err.hidden = true;
    };
    ipd.addEventListener('change', calc); calc();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { st.hidden = !en[0].isIntersecting; }, { rootMargin: '0px 0px -120px 0px' }).observe(document.getElementById('ipd-signup'));
    st.querySelector('a').addEventListener('click', function (e) { e.preventDefault(); document.querySelector('.sum').scrollIntoView({ block: 'center' }); });
    ipd.addEventListener('submit', function (e) {
      e.preventDefault();
      var S = state(), need = ['i_player', 'i_parent', 'i_phone', 'i_email'].filter(function (id) { return !document.getElementById(id).value.trim(); });
      var msg = !S.picks.length ? 'Pick at least one session.' : need.length ? 'Fill in the player and parent details.' : !/^\S+@\S+\.\S+$/.test(document.getElementById('i_email').value) ? 'Check the email address.' : !document.getElementById('i_waiver').checked ? 'Tick the waiver box to finish.' : '';
      if (msg) { err.textContent = msg; err.hidden = false; err.scrollIntoView({ block: 'center' }); if (need.length && S.picks.length) document.getElementById(need[0]).focus(); return; }
      var ageL = I.ages.filter(function (a) { return a.id === S.age; })[0].label, card = document.getElementById('ipdCard');
      var rows = S.picks.map(function (id) { var s = I.sessions.filter(function (x) { return x.id === id; })[0]; return '<dt>' + s.name + '</dt><dd>' + s.dates + '. Tuesdays, ' + s.times[S.age] + '</dd>'; }).join('');
      card.innerHTML = '<div class="done" role="status" tabindex="-1"><h3>' + esc(document.getElementById('i_player').value) + ' is in ' + smp('Sample confirmation') + '</h3><p>IPD Academies, ' + ageL + ', ' + esc(val('i_pos')) + ' group.</p><dl>' + rows + '<dt>Where</dt><dd>T3 Performance, Building 1, 1965 Recreation Lane, Avon</dd>' + (S.velo ? '<dt>Add on</dt><dd>Free VELO movement assessment. T3 will text a time.</dd>' : '') + '<dt>Total</dt><dd><b>' + money(S.total) + '</b>' + (val('i_pay') === 'plan' ? ', on an installment plan' : ', paid in full') + '</dd><dt>Receipt to</dt><dd>' + esc(document.getElementById('i_email').value) + '</dd></dl><p class="tix">Reference ' + ticket() + '</p><p class="form__note">This is a sample site. Nothing was sent, saved or charged. On the live site this screen follows a real card payment and the parent gets a text.</p><div class="btns"><a class="btn btn--line btn--sm" href="training.html#ipd-signup" onclick="location.reload()">Start over</a></div></div>';
      st.hidden = true; document.body.classList.remove('has-total');
      var dn = card.querySelector('.done'); dn.focus(); dn.scrollIntoView({ block: 'center' });
    });
  }
})();

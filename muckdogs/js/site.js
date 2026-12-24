/* Muckdogs Baseball Club sample site. Plain JS, no build step. data.js and data-gen.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MD, G = window.MDG, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }
  function ini(n) { var w = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function range(a, b) { var x = dt(a), y = dt(b); return x.getMonth() === y.getMonth() ? MONL[x.getMonth()] + ' ' + x.getDate() + ' to ' + y.getDate() : MONL[x.getMonth()] + ' ' + x.getDate() + ' to ' + MONL[y.getMonth()] + ' ' + y.getDate(); }
  function tile(s) { var d = dt(s); return '<div class="dt"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function pen(t, cls) { return '<span class="pen ' + (cls || '') + '">' + t + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function pic(src, ratio, alt, full, pos) { return '<div class="pic" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tdim(id) { var d = G.img.teams[id]; return d[0] + '/' + d[1]; }
  function staff(n) { return D.staff.filter(function (s) { return s.name === n; })[0]; }
  function face(n, cls) { var s = staff(n); return s && !s.nophoto ? '<img src="img/coaches/' + slug(n) + '.webp" alt="' + esc(n) + '" loading="lazy">' : '<span class="mono">' + ini(n) + '</span>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function fence(c) { return '<div class="fence ' + (c ? 'fence--' + c : '') + '" aria-hidden="true"></div>'; }
  function hd2(p, h, sub) { return '<div class="hd2">' + (p ? pen(p) + '<br>' : '') + '<h2>' + h + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function seg(name, opts, checked, type) { return '<div class="seg" role="group">' + opts.map(function (o, i) { return '<label><input type="' + (type || 'radio') + '" name="' + name + '" value="' + esc(o) + '"' + (i === checked ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }

  /* schedules */
  function schedFor(t) {
    var k = t.sched, s = D.scheds[k];
    if (k === 'y21') s = D.scheds.y.map(function (e) { return e[0] === '2026-11-14' ? ['2026-11-21', '2026-11-22', e[2], e[3]] : e; });
    if (k === 'y14') s = D.scheds.y.concat(D.scheds.summer.slice(1)).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    return s;
  }
  function evRow(e, extra) {
    var past = dt(e[1]) < TODAY;
    return '<div class="ev' + (e[4] ? ' is-host' : '') + (past ? ' is-past' : '') + '">' + tile(e[0]) + '<div><h3>' + esc(e[2]) + (e[4] ? '<span class="ev__tag">We host</span>' : '') + '</h3><p>' + range(e[0], e[1]) + ', ' + e[0].slice(0, 4) + '. ' + esc(e[3]) + (extra ? '. ' + extra : '') + '</p></div></div>';
  }
  function evList(s) {
    var up = s.filter(function (e) { return dt(e[1]) >= TODAY; }), past = s.filter(function (e) { return dt(e[1]) < TODAY; });
    return (up.length ? '<h3 style="margin:0 0 4px">Coming up</h3>' + up.map(function (e) { return evRow(e); }).join('') : '') + (past.length ? '<details class="cls" style="margin-top:14px"><summary>Already played <span>' + past.length + ' events</span></summary>' + past.map(function (e) { return evRow(e); }).join('') + '</details>' : '');
  }
  function ribbon(t) {
    var champ = { 2010: 'World Series champs', 2014: 'World Series champs' };
    return '<ul class="rib">' + t.history.map(function (h) { var c = t.id === '19u' && champ[h[0]]; return '<li' + (c ? ' class="is-champ"' : '') + '><span>' + h[0] + '</span><b>' + h[1] + '</b>' + (c ? '<em>' + c + '</em>' : '') + '</li>'; }).join('') + '</ul>';
  }

  /* players board: the four high school fall and winter rosters */
  var HS = ['18u-red', '18u-black', '16u-red', '16u-black'];
  function players() {
    var out = [];
    HS.forEach(function (id) { G.rosters[id].forEach(function (r) { out.push({ id: slug(r[1]) + '-' + id, num: r[0], name: r[1], grad: r[2], bt: r[3], school: r[4], ht: r[5], pos: r[6], team: team(id) }); }); });
    return out;
  }
  var COMMIT = { 'Jaxon McCann': 'Feather River College' };
  /* where a college roster photo was taken, when it is not the player's last stop */
  var PHOTO_AT = { 'Sam Gamboa': 'University of Nevada', 'Jack Helmholz': 'University of Nevada' };

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tournaments.html', 'Tournaments'], ['camps.html', 'Training']];
  var MORE = [['coaches.html', 'Coaches'], ['facility.html', 'Indoor facility'], ['about.html', 'About the club'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Join the club'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Muckdogs Baseball Club home"><img src="img/logo.webp" alt="Muckdogs Baseball Club" width="600" height="394"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><b><i></i><i></i><i></i></b><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Bret Pagni: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__in"><div><div class="ft__top"><b>Muckdogs Baseball Club</b><span>Sparks, Nevada. Since 2003.</span></div>' +
      '<div class="ft__links">' + NAV.concat(MORE).concat([['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div></div>' +
      '<div><a href="' + tel(C.phone) + '">' + C.phone + '</a> Bret Pagni<br><a href="mailto:' + C.email + '">' + C.email + '</a><br>' + C.academy.addr + '</div></div>' +
      '<p class="ft__note">Sample site built for Muckdogs Baseball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(title, sub, crumb, back) {
    return '<section class="ph"><div class="wrap">' + (back ? '<a class="crumb" href="' + back[0] + '">' + back[1] + '</a><br>' : '') + pen(crumb || 'Muckdogs Baseball Club') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + fence();
  }
  function tcard(t) {
    var d = G.img.teams[t.id], r = Math.max(1.3, Math.min(1.78, d[0] / d[1]));
    return '<a class="tcard" href="team.html?t=' + t.id + '">' + pic('img/teams/t/' + t.id + '.webp', r.toFixed(3), 'Muckdogs ' + t.name + ' team photo', '', '50% 45%') + '<div class="tcard__b"><div><span class="tcard__t">' + t.tag + '</span><h3>' + t.name + '</h3><p>' + t.coaches.map(function (c) { return c[0]; }).join(', ') + '</p></div><span class="go" aria-hidden="true"></span></div></a>';
  }
  function proCard(p) {
    return '<div class="pcard"><div class="pic">' + (p.photo ? '<img src="img/' + p.photo + '.webp" alt="' + esc(p.name) + '" loading="lazy">' : '<span class="mono">' + ini(p.name) + '</span>') + '</div><div class="pcard__b">' + (p.mlb ? '<em class="tagm">Major leagues</em>' : '') + '<b>' + esc(p.name) + '</b><span>' + esc(p.line) + '</span><i>' + esc(p.note) + '</i></div></div>';
  }
  function lastStop(path) { var parts = path.split(/,\s(?=[A-Z])/), p = parts[parts.length - 1]; for (var i = parts.length - 1; i >= 0; i--) { if (!/draft pick|Draft Pick/.test(parts[i])) { p = parts[i]; break; } } return p.replace(/\s*\(.*$/, '').replace(/\s'\d\d.*$/, ''); }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Individual tryouts, any week</h2><p>Tryouts are arranged one player at a time. Tell Bret about your player and he sets up a look.</p></div><div class="btns"><a class="btn" href="tryouts.html">Ask for a tryout</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  }
  function staffCard(s) {
    return '<article class="stf' + (s.lead ? ' stf--lead' : '') + '" id="' + slug(s.name) + '"><div class="pic">' + face(s.name) + '</div><div class="stf__b"><h3>' + esc(s.name) + '</h3><p class="stf__r">' + esc(s.role) + '</p>' + (s.spec ? '<p class="stf__s">' + esc(s.spec) + '</p>' : '') + '<p class="stf__bio">' + esc(s.bio) + '</p></div></article>';
  }

  var P = {};

  P.home = function () {
    var c26 = G.classes.filter(function (c) { return c[0] === 2026; })[0], t19 = team('19u');
    var next = D.events.filter(function (e) { return dt(e.end) >= TODAY; }).slice(0, 4);
    var faces = ['Bret Pagni', 'Ken Camel', 'Cade Monardo', 'Anthony Calton', 'Thomas Sertic', 'Aiden Vestbie', 'Benny Peck', 'Caleb Sumsion', 'Trevor Womack', 'Luke Stuber', 'Logan Martin', 'Andrew Stinson', 'Chris Rosa', 'Tyler Ramelli', 'Raistlin Salla', 'Brenden Coffindaffer'];
    return '<section class="hero"><div class="pic hero__pic" data-full="img/teams/18u-red.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/hero.webp" alt="The Muckdogs 18U Red team at Golden Eagle Regional Park" fetchpriority="high"></div>' +
      '<div class="hero__txt">' + pen('Sparks, Nevada. Since 2003') + '<h1>340 Muckdogs to college baseball. <em>Three to the big leagues.</em></h1><p class="hero__sub">Thirteen teams for ages 8 to 19, a full time indoor facility, and a staff that mostly wore the uniform first.</p><div class="btns"><a class="btn" href="tryouts.html">Ask for a tryout</a><a class="btn btn--line" href="commits.html">See the alumni</a></div><p class="hero__cap">Pictured: the 2026-27 18U Red at Golden Eagle Regional Park.</p></div></section>' + fence() +

      sec('', hd2('Where they went', 'The numbers the club stands on') + '<ul class="nums nums--dark">' + D.numbers.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul><p class="fine" style="margin-top:16px">Figures as the club states them on its own site.</p>') +

      sec('sec--ink', hd2('Pro ball', 'From Golden Eagle to the show', 'Fifteen Muckdogs have been drafted. Three have reached the major leagues.') + '<div class="pgrid pgrid--6">' + D.pros.slice(0, 6).map(proCard).join('') + '</div><div class="btns"><a class="btn btn--white" href="commits.html">Every Muckdog who played on</a></div>') + fence('bone') +

      sec('sec--bone', hd2('Teams', 'Thirteen teams, 9U to 19U', 'Year round youth teams, fall and winter high school teams, and three summer teams that never have to leave town.') + '<div class="tgrid">' + ['19u', '18u-black', '9u'].map(function (i) { return tcard(team(i)); }).join('') + '</div><div class="tlist" style="margin-top:14px">' + D.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.name.replace(' Summer Team', '') + '<small>' + t.tag + '</small></a>'; }).join('') + '</div>') +

      sec('sec--ink', hd2('The flagship', 'The 19U, summer by summer', 'Eight straight summers of 40 wins or more from 2007 to 2014, two World Series titles, and 53-4 in 2017.') + ribbon(t19) + '<p class="fine" style="margin-top:14px">Highlights: winning seasons as listed on the club\'s 19U page. The club lists no 2020 season.</p><div class="btns"><a class="btn btn--white" href="team.html?t=19u">The 19U</a><a class="btn btn--line" href="schedule.html">Schedule and results</a></div>') + fence() +

      sec('', '<div class="split split--top"><div>' + pen('December 28 to 30') + '<h2>Winter Skills Baseball Program</h2><p class="lead" style="margin-top:14px">Three mornings at the academy for ages 5 to 14, grouped by age and ability. 9:00 AM to 1:00 PM. Thirty athletes per session.</p><p>Led by Mike Jenkins, Cade Monardo, Aiden Vestbie and more of the Muckdogs staff.</p><div class="btns"><a class="btn" href="camps.html#signup">Sign up, $140</a><a class="btn btn--line" href="camps.html">Lessons and cages</a></div></div>' +
        '<div>' + pen('2027', 'pen--ink') + '<h2>Tournaments we host</h2><div style="margin-top:10px">' + next.map(function (e) { return evRow([e.start, e.end, e.name, e.ages + '. ' + money(e.fee) + ' entry'], ''); }).join('') + '</div><div class="btns"><a class="btn btn--ink" href="tournaments.html">All seven, and team entry</a></div></div></div>') +

      sec('sec--bone', '<div class="split"><div>' + pic('img/facility/t/128.webp', '4/3', 'The turf infield area inside the academy', 'img/facility/128.webp', '50% 50%') + '</div><div>' + pen('539 Vista Blvd.') + '<h2>8,700 square feet, open all year</h2><p class="lead" style="margin-top:14px">Six cages, two mounds, a 60 by 60 turf infield and thirty foot ceilings. Every Muckdogs team practices here, and members can use it outside of practice.</p><div class="btns"><a class="btn btn--ink" href="facility.html">See the facility</a></div></div></div>') +

      sec('', hd2('Class of 2026', c26[1].length + ' players signed', 'Every graduating class since 2017 has sent fourteen or more Muckdogs to college programs.') + '<ul class="cls__l" style="border-bottom:1px solid var(--line)">' + c26[1].slice(0, 8).map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><em>' + esc(r[2]) + '</em></li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--ink" href="commits.html#classes">All ' + c26[1].length + ', and every class back to 2013</a></div>') +

      sec('sec--ink', '<div class="split"><div>' + pen('Coaching staff') + '<h2>Most of them were Muckdogs first</h2><p class="lead" style="margin-top:14px">Players come up through the club, go play in college, and come home to coach the next group. Bret Pagni and Ken Camel have run it together since day one.</p><div class="btns"><a class="btn btn--white" href="coaches.html">Meet the staff</a></div></div><div class="faces">' + faces.map(function (n) { return '<a class="pic" href="coaches.html#' + slug(n) + '" aria-label="' + esc(n) + '">' + face(n) + '</a>'; }).join('') + '</div></div>') +

      fence() + '<section class="sec sec--tight"><div class="wrap"><div class="split"><div><img src="img/logo.webp" alt="Muckdogs Baseball Club logo" width="600" height="394" loading="lazy" style="width:min(100%,380px);height:auto;margin:0 auto"></div><div><h2>Good students. Good citizens. Good ballplayers.</h2><ul class="ticks" style="margin-top:14px">' + C.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--line" href="about.html">About the club</a></div></div></div></div></section>' +
      tryCta();
  };

  P.teams = function () {
    function grp(title, sub, ids) { return hd2('', title, sub) + '<div class="tgrid">' + ids.map(function (i) { return tcard(team(i)); }).join('') + '</div>'; }
    return hero('Teams', 'Thirteen teams, exactly as the club lists them. Tap a team for its roster, coaches, practice times and schedule.', '2026-27') +
      sec('', grp('Summer teams', 'All local, 35 games or more, wood bats, small rosters. Mid May to late July.', ['19u', '17u', '16u'])) +
      sec('sec--bone', grp('High school, fall and winter', 'Two teams at 18U and two at 16U, August through January.', ['18u-red', '18u-black', '16u-red', '16u-black'])) +
      sec('', grp('Youth, year round', 'August through July, with weekday practice indoors and Sundays at Golden Eagle.', ['14u', '13u', '12u', '11u', '10u', '9u'])) + tryCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], ro = G.rosters[t.id] || [], isHS = HS.indexOf(t.id) > -1, hasSchool = ro.some(function (r) { return r[4]; }), hasGrad = ro.some(function (r) { return r[2]; });
    var main = ro.filter(function (r) { return !r[7]; }), taxi = ro.filter(function (r) { return r[7]; });
    function table(rows) {
      return '<div class="tblw"><table class="tbl"><thead><tr><th>No.</th><th>Player</th>' + (hasGrad ? '<th>Class</th>' : '') + '<th>B/T</th><th class="hide-s">Positions</th>' + (hasSchool ? '<th class="hide-s">School</th>' : '') + '</tr></thead><tbody>' + rows.map(function (r) {
        var nm = isHS ? '<a href="player.html?p=' + slug(r[1]) + '-' + t.id + '">' + esc(r[1]) + '</a>' : esc(r[1]);
        return '<tr><td class="n">' + esc(r[0]) + '</td><td><b>' + nm + '</b><span class="sub">' + esc(r[6]) + (r[4] ? ' / ' + esc(r[4]) : '') + '</span></td>' + (hasGrad ? '<td>' + esc(r[2]) + '</td>' : '') + '<td>' + esc(r[3]) + '</td><td class="hide-s">' + esc(r[6]) + '</td>' + (hasSchool ? '<td class="hide-s">' + esc(r[4]) + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div>';
    }
    var s = schedFor(t);
    return '<section class="ph ph--pic">' + pic('img/teams/' + t.id + '.webp', tdim(t.id), 'Muckdogs ' + t.name + ' team photo', 'img/teams/' + t.id + '.webp', '50% 50%') + '<div class="wrap"><a class="crumb" href="teams.html">All teams</a><br>' + pen(t.tag) + '<h1>Muckdogs ' + t.name + '</h1><p class="ph__sub">' + t.coaches.map(function (c) { return c[1] + ' ' + c[0]; }).join('. ') + '.</p></div></section>' + fence() +
      (t.about ? sec('sec--tight', '<p class="lead" style="max-width:820px;margin:0">' + t.about + (t.opp ? ' ' + t.opp : '') + '</p>') : '') +
      sec(t.about ? 'sec--bone' : '', '<div class="split split--top split--wide"><div>' + hd2('Roster', main.length + ' players', t.rosterNote + '.' + (isHS ? ' Tap a name for the player\'s recruiting page.' : '')) + table(main) + (taxi.length ? '<h3 style="margin:26px 0 8px">Taxi and practice squad</h3>' + table(taxi) : '') + '<p class="fine" style="margin-top:12px">Roster as the club publishes it on its team page.</p></div>' +
        '<div>' + hd2('Staff', 'Coaches') + '<div class="sgrid" style="grid-template-columns:1fr 1fr">' + t.coaches.map(function (c) { return '<a class="stf" href="coaches.html#' + slug(c[0]) + '" style="text-decoration:none"><div class="pic">' + face(c[0]) + '</div><div class="stf__b"><h3>' + esc(c[0]) + '</h3><p class="stf__r">' + c[1] + '</p></div></a>'; }).join('') + '</div>' +
        (t.practice ? '<h3 style="margin:28px 0 8px">Practice</h3><ul class="rows">' + t.practice.map(function (p) { return '<li><b>' + p[0] + ', ' + p[1] + '</b><span>' + (p[2] === 'Academy' ? C.academy.name : p[2]) + (p[3] ? '. ' + p[3] : '') + '</span></li>'; }).join('') + '</ul>' : '<h3 style="margin:28px 0 8px">Home field</h3><ul class="rows"><li><b>' + C.park.name + '</b><span>' + C.park.addr + '</span></li></ul>') + '</div></div>') +
      sec(t.about ? '' : 'sec--bone', hd2('Schedule', t.sched === 'summer' ? 'Summer 2027 tournaments' : '2026-27 tournaments', t.sched === 'summer' ? 'The four tournaments the club hosts, plus the NCS World Series in Sparks in mid July and a regular season that brings the game count to 35.' : 'From the club\'s team schedule page.') + evList(s)) +
      (t.history ? sec('sec--ink', hd2('Year by year', 'Summer records') + ribbon(t) + '<p class="fine" style="margin-top:14px">Highlights: seasons at .500 or better, as listed on the club\'s team page.</p>') + fence('red') : '') + tryCta();
  };

  P.players = function () {
    var ps = players(), years = ['2027', '2028', '2029', '2030'];
    return hero('Players', 'For college coaches. Every high school age Muckdog on the 2026-27 fall and winter rosters, by graduating class.', 'Recruiting board') +
      sec('', '<div class="split split--top" style="margin-bottom:26px"><div><p class="lead">' + ps.length + ' players on four teams. Each has a page you can send to a coach.</p><p>Recruiting runs through Ken Camel, the club\'s College Recruiting Coordinator: <a class="lnk" href="' + tel(C.phone2) + '">' + C.phone2 + '</a></p></div><div><a class="tile" href="player.html" style="display:block;text-decoration:none"><h3>See a full sample page ' + smp() + '</h3><p>What a player page looks like with video and measurables filled in.</p></a></div></div>' +
        '<input class="search" id="q" type="search" placeholder="Search a name, school or position" aria-label="Search players">' +
        '<div class="chips" id="chips"><button class="chip" data-y="" aria-pressed="true">All classes</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="tblw"><table class="tbl"><thead><tr><th>Player</th><th>Class</th><th class="hide-s">Positions</th><th class="hide-s">High school</th><th>Team</th></tr></thead><tbody>' + ps.sort(function (a, b) { return a.grad === b.grad ? (a.name.split(' ').pop() < b.name.split(' ').pop() ? -1 : 1) : (a.grad < b.grad ? -1 : 1); }).map(function (p) {
          return '<tr class="frow" data-y="' + p.grad + '" data-s="' + esc((p.name + ' ' + p.school + ' ' + p.pos + ' ' + p.team.name).toLowerCase()) + '"><td><b><a href="player.html?p=' + p.id + '">' + esc(p.name) + '</a></b>' + (COMMIT[p.name] ? ' <span class="lv lv--D1">Committed</span>' : '') + '<span class="sub">' + esc(p.pos) + ' / ' + esc(p.school) + '</span></td><td>' + p.grad + '</td><td class="hide-s">' + esc(p.pos) + '</td><td class="hide-s">' + esc(p.school) + '</td><td>' + p.team.name + '</td></tr>';
        }).join('') + '</tbody></table></div><p id="none" class="fine" hidden>No players match that search.</p><p class="fine" style="margin-top:14px">Names, classes, positions and high schools are as the club publishes them on its team pages.</p>');
  };

  P.player = function () {
    var id = qs('p'), p = players().filter(function (x) { return x.id === id; })[0], S = D.samplePlayer, sample = !p;
    if (sample) p = { num: S.num, name: S.name, grad: S.grad, bt: S.bt, pos: S.pos, school: S.school, ht: S.ht, team: team('18u-red') };
    var kv = [['Class', p.grad], ['Bats / Throws', p.bt], ['Positions', p.pos], ['High school', p.school]].concat(p.ht ? [['Height', p.ht]] : []).concat([['Team', 'Muckdogs ' + p.team.name]]);
    return '<section class="sec" style="padding-top:26px"><div class="wrap"><a class="crumb" href="players.html" style="color:var(--mute)">All players</a><div class="pl"><div class="pl__card"><div class="pl__top"><div class="pl__num">' + esc(p.num || '') + '</div><h1>' + esc(p.name) + '</h1><p class="pl__meta">' + (sample ? smp('Sample page, not a real player') : 'Class of ' + p.grad + '. ' + esc(p.school) + '.') + '</p>' + (COMMIT[p.name] ? '<p style="margin:12px 0 0">' + pen('Committed: ' + COMMIT[p.name]) + '</p>' : '') + '</div><div class="kv">' + kv.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div></div>' +
      '<div><h2>Recruiting page</h2><p class="lead" style="margin-top:12px">' + (sample ? S.about : esc(p.name.split(' ')[0]) + ' plays for the Muckdogs ' + p.team.name + ' under ' + p.team.coaches.map(function (c) { return c[0]; }).join(' and ') + '.') + '</p>' +
      '<h3 style="margin:24px 0 8px">Video</h3><div class="vid"><div>' + (sample ? 'A skills video sits here. ' : 'No video added yet. ') + 'Ken Camel shoots and edits recruiting videos for Muckdogs players.</div></div>' +
      '<h3 style="margin:24px 0 8px">Measurables</h3><div class="kv" style="border:1px solid var(--line);border-radius:6px;overflow:hidden;background:var(--ink);color:#fff">' + S.measurables.map(function (m) { return '<div><span>' + m + '</span><b class="todo">Added by the family</b></div>'; }).join('') + '</div><p class="fine" style="margin-top:8px">Nothing is shown here until the player and the club enter it. No numbers on this page are made up.</p>' +
      '<h3 style="margin:24px 0 8px">Where to see ' + (sample ? 'him' : esc(p.name.split(' ')[0])) + ' play</h3>' + schedFor(p.team).filter(function (e) { return dt(e[1]) >= TODAY; }).slice(0, 3).map(function (e) { return evRow(e); }).join('') + '<p style="margin-top:10px"><a class="lnk" href="team.html?t=' + p.team.id + '">Full ' + p.team.name + ' schedule and roster</a></p>' +
      '<form class="form form--card sample-form" style="margin-top:26px"><h3>College coaches: ask about this player</h3><p class="fine" style="margin:0">Goes to Ken Camel, College Recruiting Coordinator. Players\' own contact details are never shown on this site.</p><div class="two">' + field('c_name', 'Your name', 'text', 'required') + field('c_school', 'College', 'text', 'required') + '</div>' + field('c_email', 'Email', 'email', 'required') + '<button class="btn" type="submit">Send to the club</button>' + formNote() + '</form>' +
      '<div class="btns"><button class="btn btn--line" id="copy" type="button">Copy link to this page</button></div></div></div></div></section>';
  };

  P.commits = function () {
    var withPh = G.alumni.filter(function (a) { return a[3]; });
    var lv = ['PRO', 'D1', 'D2', 'D3', 'NAIA', 'JC'], lvName = { PRO: 'Pro ball', D1: 'Division One', D2: 'Division Two', D3: 'Division Three', NAIA: 'NAIA', JC: 'Junior college' };
    return hero('Alumni', 'Since 2003 the club has helped more than 340 players go on to college baseball. This is the list, name by name.', 'Next level') +
      sec('', '<ul class="nums nums--dark">' + D.numbers.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--ink', hd2('Pro ball', 'Drafted and signed', 'Three Muckdogs have reached the major leagues.') + '<div class="pgrid pgrid--6">' + D.pros.map(proCard).join('') + '</div><p class="fine" style="margin-top:14px">From the club\'s own news list and alumni page. Photos only where the club or the player\'s college roster page shows one.</p>') + fence('bone') +
      sec('sec--bone', hd2('Faces', 'Muckdogs who played on', 'Photos from the club and from college roster pages.') + '<div class="pgrid pgrid--sm">' + withPh.filter(function (a) { return !D.pros.some(function (p) { return p.name === a[0] && p.photo; }); }).map(function (a) { return '<div class="pcard"><div class="pic" data-full="img/' + a[3] + '.webp" tabindex="0" role="button" aria-label="Open photo of ' + esc(a[0]) + '"><img src="img/' + a[3] + '.webp" alt="' + esc(a[0]) + '" loading="lazy"></div><div class="pcard__b"><b>' + esc(a[0]) + '</b><span>' + esc(PHOTO_AT[a[0]] || lastStop(a[1])) + '</span></div></div>'; }).join('') + '</div>') +
      sec('', hd2('Signing classes', 'Class by class', 'Where each player came from and where he signed, as the club posts it every year.') + G.classes.map(function (c, i) { return '<details class="cls"' + (i === 1 ? ' open' : '') + '><summary>Class of ' + c[0] + ' <span>' + c[1].length + (c[1].length === 1 ? ' player so far' : ' players') + '</span></summary><ul class="cls__l">' + c[1].map(function (r) { return '<li><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span><em>' + esc(r[2]) + '</em></li>'; }).join('') + '</ul></details>'; }).join(''), 'classes') +
      sec('sec--bone', hd2('The whole list', G.alumni.length + ' names', 'Every Muckdog on the club\'s alumni page and every stop he made.') +
        '<input class="search" id="q" type="search" placeholder="Search a player or a college" aria-label="Search alumni">' +
        '<div class="chips" id="chips"><button class="chip" data-y="" aria-pressed="true">Everyone</button>' + lv.map(function (l) { return '<button class="chip" data-y="' + l + '" aria-pressed="false">' + lvName[l] + '</button>'; }).join('') + '</div>' +
        '<div class="acols is-clip" id="acols">' + G.alumni.map(function (a) { return '<div class="arow frow" data-y="' + a[2].join(' ') + '" data-s="' + esc((a[0] + ' ' + a[1]).toLowerCase()) + '"><div class="arow__p">' + (a[3] ? '<img src="img/' + a[3] + '.webp" alt="" loading="lazy">' : ini(a[0])) + '</div><div><b>' + esc(a[0]) + a[2].filter(function (l) { return l === 'PRO' || l === 'D1'; }).map(function (l) { return '<span class="lv lv--' + l + '">' + l + '</span>'; }).join('') + '</b><span>' + esc(a[1]) + '</span></div></div>'; }).join('') + '</div><div class="btns" id="moreWrap"><button class="btn btn--ink" type="button" id="more">Show all ' + G.alumni.length + ' names</button></div><p id="none" class="fine" hidden>No one matches that search.</p>', 'list') + tryCta();
  };

  P.schedule = function () {
    var cur = qs('t') || '18u-red';
    var all = [];
    D.teams.forEach(function (t) { schedFor(t).forEach(function (e) { if (dt(e[1]) >= TODAY) { var k = e[0] + e[2]; var f = all.filter(function (x) { return x.k === k; })[0]; if (!f) { f = { k: k, e: e, teams: [] }; all.push(f); } f.teams.push(t.name.replace(' Summer Team', '')); } }); });
    all.sort(function (a, b) { return a.e[0] < b.e[0] ? -1 : 1; });
    return hero('Schedule and results', 'Every team\'s tournament schedule in one place, and the record book going back to 2006.', '2026-27') +
      sec('', hd2('Next up', 'The next four weekends') + all.slice(0, 4).map(function (x) { return evRow(x.e, x.teams.join(', ')); }).join('')) +
      sec('sec--bone', hd2('By team', 'Pick a team') + '<div class="chips" id="tabs">' + D.teams.map(function (t) { return '<button class="chip" data-t="' + t.id + '" aria-pressed="' + (t.id === cur) + '">' + t.name.replace(' Summer Team', '') + '</button>'; }).join('') + '</div>' + D.teams.map(function (t) { return '<div class="tabp" data-t="' + t.id + '"' + (t.id === cur ? '' : ' hidden') + '><h3 style="margin:6px 0 10px">Muckdogs ' + t.name + '</h3>' + evList(schedFor(t)) + (t.sched === 'summer' ? '<p class="fine" style="margin-top:12px">Also on the summer calendar: the NCS World Series in Sparks in mid July, and regular season games that bring the total to 35.</p>' : '') + '<p style="margin-top:14px"><a class="lnk" href="team.html?t=' + t.id + '">' + t.name + ' roster and practice times</a></p></div>'; }).join('') + '<p class="fine" style="margin-top:18px">Dates and sites are from each team\'s schedule page on the club\'s site. Game times post the week of each event.</p>') +
      sec('', hd2('Record book', 'Titles and top finishes') + '<ul class="rows">' + D.titles.map(function (t) { return '<li><b>' + t.year + '. ' + t.what + '</b><span>' + t.note + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--ink', ['19u', '17u', '16u'].map(function (i) { var t = team(i); return '<h3 style="margin:0 0 12px">' + t.name + '</h3>' + ribbon(t) + '<div style="height:26px"></div>'; }).join('') + '<p class="fine">Results shown are highlights: seasons at .500 or better, as listed on the club\'s team pages. The club lists no 2020 summer season.</p>') + fence('red') + tryCta();
  };

  P.tryouts = function () {
    return hero('Tryouts', 'The Muckdogs arrange individual tryouts. Tell the club about your player and Bret Pagni sets up a time.', 'Join the club') +
      sec('', hd2('Who the club is looking for', 'Open spots right now') + '<div class="tiles">' + D.tryouts.map(function (t) { return '<div class="tile"><span class="tcard__t">' + t.season + '</span><h3>' + t.name + '</h3><p><b>' + t.who + '</b></p><p style="margin-top:8px">' + t.note + '</p></div>'; }).join('') + '</div><p class="fine" style="margin-top:14px">Age cutoffs and class years are from the club\'s home page.</p>') +
      sec('sec--ink', '<div class="split split--top"><div>' + pen('How it works') + '<h2>One player at a time</h2><ul class="ticks" style="margin-top:16px"><li>Send the form or call Bret</li><li>He sets up an individual tryout at the academy or at Golden Eagle</li><li>You hear where your player fits and what the season looks like</li></ul><p style="margin-top:18px">Call or text Bret Pagni: <a class="lnk" href="' + tel(C.phone) + '">' + C.phone + '</a></p><p class="fine">The club looks for players who are athletic, smart and coachable, from good families, between the ages of eight and nineteen.</p></div>' +
        '<form class="form form--card sample-form" id="signup">' + step(1, 'Age group') + seg('t_age', ['9U', '10U', '11U', '12U', '13U', '14U', '16U', '18U', 'Summer 16U / 17U / 19U'], 0) + step(2, 'Player') + '<div class="two">' + field('t_first', 'First name', 'text', 'required') + field('t_last', 'Last name', 'text', 'required') + '</div><div class="two">' + field('t_dob', 'Birthdate', 'date', 'required') + field('t_team', 'Current team', 'text') + '</div><div class="two">' + field('t_p1', 'Primary position', 'text') + field('t_p2', 'Secondary position', 'text') + '</div><div class="two"><div><span class="lbl">Bats</span>' + seg('t_b', ['Right', 'Left', 'Switch'], 0) + '</div><div><span class="lbl">Throws</span>' + seg('t_t', ['Right', 'Left'], 0) + '</div></div>' + step(3, 'Parent or guardian') + '<div class="two">' + field('t_par', 'Name', 'text', 'required') + field('t_ph', 'Mobile', 'tel', 'required') + '</div>' + field('t_em', 'Email', 'email', 'required') + '<button class="btn" type="submit">Ask for a tryout</button>' + formNote() + '</form></div>') + fence() +
      sec('', '<div class="split"><div><h2>What a Muckdog gets</h2><ul class="ticks" style="margin-top:14px"><li>Weekday practice indoors and Sundays at Golden Eagle Regional Park</li><li>Use of the indoor facility outside of practice, included in the membership</li><li>Under Armour uniforms, head to toe</li><li>Club pricing on Marucci, Oakley, Wilson and Axe Bat gear</li><li>A recruiting coordinator on staff for high school players</li></ul></div><div>' + pic('img/teams/t/9u.webp', '4/3', 'The Muckdogs 9U team', 'img/teams/9u.webp', '50% 50%') + '<p class="cap">The 2026-27 9U at Golden Eagle Regional Park.</p></div></div>');
  };

  P.register = function () {
    return hero('Join the club', 'One form for the three things families ask about: a spot on a team, private lessons, and workouts.', 'Register') +
      sec('', '<div class="split split--top"><form class="form form--card sample-form">' + step(1, 'What are you interested in?') + seg('r_int', ['Competitive play', 'Instructional lessons', 'Baseball workouts'], 0, 'checkbox') + step(2, 'Player') + '<div class="two">' + field('r_first', 'First name', 'text', 'required') + field('r_last', 'Last name', 'text', 'required') + '</div><div class="two">' + field('r_dob', 'Birthdate', 'date', 'required') + select('r_age', 'Age group', D.teams.map(function (t) { return t.name; })) + '</div><div class="two">' + field('r_p1', 'Primary position') + field('r_p2', 'Secondary position') + '</div><div class="two"><div><span class="lbl">Bats</span>' + seg('r_b', ['Right', 'Left', 'Switch'], 0) + '</div><div><span class="lbl">Throws</span>' + seg('r_t', ['Right', 'Left'], 0) + '</div></div>' + step(3, 'Parent or guardian') + '<div class="two">' + field('r_pf', 'First name', 'text', 'required') + field('r_pl', 'Last name', 'text', 'required') + '</div><div class="two">' + field('r_ph', 'Contact number', 'tel', 'required') + field('r_em', 'Email address', 'email', 'required') + '</div>' + field('r_ref', 'Referred by') +
        '<div class="sum"><div class="sum__row"><span>Monthly membership <small>set by the club for each team</small></span><b>' + smp('Sample') + '</b></div><div class="sum__tot"><span>Due today</span><b>$0</b></div></div><label class="chk"><input type="checkbox" required> <span>I have read the Muckdogs code of conduct for players and parents.</span></label><button class="btn" type="submit">Send registration</button>' + formNote() + '<p class="fine" style="margin:0">The fields match the club\'s own Join form. The club does not post its membership amount, so none is shown. On the live site a family could pay the first month here by card. No card fields are on this sample.</p></form>' +
        '<div><h2>What the membership covers</h2><ul class="ticks" style="margin-top:14px"><li>A roster spot and a full tournament schedule</li><li>Team practices indoors and at Golden Eagle Regional Park</li><li>Facility access outside of practice</li><li>Under Armour uniforms and practice gear</li><li>Club pricing with Marucci, Oakley, Wilson and Axe Bat</li></ul><div style="margin-top:24px">' + pic('img/teams/t/12u.webp', '4/3', 'The Muckdogs 12U team', 'img/teams/12u.webp', '50% 50%') + '</div><p class="cap">The 2026-27 12U.</p></div></div>');
  };

  P.tournaments = function () {
    return hero('Tournaments', 'Seven tournaments in 2027 at Golden Eagle Regional Park in Sparks. Wood bat events all summer for 14U through 19U.', 'We host') +
      sec('', '<div class="split split--top"><div><h2>Why teams keep coming up the hill</h2><ul class="ticks" style="margin-top:14px">' + D.eventPerks.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine" style="margin-top:14px">The three 9U to 14U tournaments are run together with Scorpions Baseball and the Reno Mustangs.</p></div><div>' + pic('img/teams/t/19u.webp', '16/9', 'The Muckdogs 19U summer team', 'img/teams/19u.webp', '50% 50%') + '<p class="cap">The 19U plays in all four summer tournaments.</p></div></div>') +
      sec('sec--bone', hd2('2027', 'The seven events', 'Fees, guarantees and fields as posted on each tournament page.') + '<div class="evgrid" style="display:grid;gap:14px">' + D.events.map(function (e) {
        return '<article class="evc" id="' + e.id + '"><div class="evc__h">' + tile(e.start) + '<div><h3>' + e.name + '</h3><p>' + range(e.start, e.end) + ', 2027. ' + e.site + '.</p></div></div><div class="evc__m"><div><span>Entry</span><b>' + money(e.fee) + '</b></div><div><span>Ages</span><b>' + e.ages + '</b></div></div><div class="evc__m"><div style="grid-column:1/-1;border-right:0"><span>Format</span><b style="font-size:21px">' + e.games + (e.bat ? '. ' + e.bat : '') + '</b></div></div>' +
          (e.field ? '<details class="evc__f"><summary>Teams in so far</summary>' + e.field.map(function (f) { return '<p><b>' + f[0] + '</b>' + f[1].map(esc).join(', ') + '</p>'; }).join('') + '</details>' : (e.cap ? '<div class="evc__f"><p>' + e.cap + '</p></div>' : '')) + '<a class="evc__a" href="#enter" data-pick="' + e.id + '">Enter a team</a></article>';
      }).join('') + '</div><p class="fine" style="margin-top:14px">Summer events also ask each team for three new baseballs per game.</p>') +
      sec('sec--ink', '<div class="split split--top"><div>' + pen('Team entry') + '<h2>Enter in a minute</h2><p class="lead" style="margin-top:14px">Pick the tournament, tap your division, and see the total before you send it.</p><p>Tournament Director: Bret Pagni, <a class="lnk" href="' + tel(C.phone) + '">' + C.phone + '</a><br>Assistant Tournament Director: Ken Camel, <a class="lnk" href="' + tel(C.phone2) + '">' + C.phone2 + '</a></p><p class="fine">Today teams lock a spot by mailing a check or sending a Zelle payment. On the live site the entry fee is paid right here and the field list updates on its own.</p></div>' +
        '<form class="form form--card sample-form" id="entryForm">' + step(1, 'Tournament') + '<div class="fld"><label for="e_ev">Pick one</label><select id="e_ev" name="e_ev">' + D.events.map(function (e) { return '<option value="' + e.id + '">' + e.name + ', ' + range(e.start, e.end) + '</option>'; }).join('') + '</select></div>' + step(2, 'Division') + '<div id="e_divs"></div><p class="fine" style="margin:0">Entering more than one team? Tap each division.</p>' + step(3, 'Team and coach') + field('e_team', 'Team name', 'text', 'required') + '<div class="two">' + field('e_coach', 'Head coach', 'text', 'required') + field('e_city', 'City and state', 'text', 'required') + '</div><div class="two">' + field('e_ph', 'Mobile', 'tel', 'required') + field('e_em', 'Email', 'email', 'required') + '</div><div class="sum" aria-live="polite"><div id="e_list"></div><div class="sum__tot"><span>Entry total</span><b id="e_tot">$0</b></div></div><p class="err" id="e_err" hidden>Tap at least one division.</p><button class="btn" type="submit">Send entry</button>' + formNote() + '</form></div>', 'enter');
  };

  P.camps = function () {
    var w = D.training[0];
    return hero('Training', 'Winter Skills, private lessons, cage time and college recruiting help, all out of the academy on Vista Boulevard.', "Bret's Baseball and Softball Academy") +
      sec('', '<div class="split split--top"><div>' + pen('December 28, 29 and 30') + '<h2>Winter Skills Baseball Program</h2><p class="lead" style="margin-top:14px">Three mornings of instruction for ages 5 to 14. Players are grouped by age and ability.</p><ul class="rows"><li><b>When</b><span>Monday, Tuesday and Wednesday, December 28 to 30, 2026. 9:00 AM to 1:00 PM.</span></li><li><b>Where</b><span>' + C.academy.name + ', ' + C.academy.addr + '. Behind the Vista Business Park, with parking on the south side and out front.</span></li><li><b>Cost</b><span>$140 per athlete. It was $130 for families who registered by December 14.</span></li><li><b>Spots</b><span>Thirty athletes per session, so sign up ahead.</span></li><li><b>Wear</b><span>Tennis shoes, no cleats. Baseball pants or sweats and long sleeves.</span></li><li><b>Instructors</b><span>Mike Jenkins, Cade Monardo, Aiden Vestbie and more.</span></li></ul><div class="btns"><a class="btn" href="#signup">Sign up</a></div></div><div><div class="faces" style="grid-template-columns:repeat(3,1fr)">' + ['Mike Jenkins', 'Cade Monardo', 'Aiden Vestbie'].map(function (n) { return '<div><div class="pic" style="aspect-ratio:4/5">' + face(n) + '</div><p class="cap" style="font-weight:700;color:var(--ink)">' + n + '</p></div>'; }).join('') + '</div><div style="margin-top:14px">' + pic('img/facility/t/126.webp', '4/3', 'Batting cages inside the academy', 'img/facility/126.webp', '50% 50%') + '</div><p class="cap">Inside the academy.</p></div></div>') +
      sec('sec--bone', hd2('Sign up', 'Tap what you want', 'Camp, cage time, team practices and recruiting help on one form, with a running total.') +
        '<form class="form form--card sample-form" id="trainForm" style="max-width:820px">' + step(1, "Player's level") + seg('k_lvl', ['Ages 5 to 8', '9U', '10U', '11U', '12U', '13U', '14U', 'High school'], 1) + step(2, 'Tap what you want') + '<div class="opts">' + D.training.map(function (t) {
          return '<label class="opt" data-id="' + t.id + '"' + (t.group ? ' data-group="' + t.group + '"' : '') + '><input type="checkbox" name="k_pick" value="' + t.id + '"><span class="opt__t" aria-hidden="true"></span><span class="opt__b"><b>' + t.name + '</b><span>' + t.when + '. ' + t.who + '. ' + t.note + '</span></span><span class="opt__p"><em>' + money(t.price) + '</em><small>' + t.unit + '</small></span>' + (t.qty ? '<span class="qty"><button type="button" data-d="-1" aria-label="One less">&minus;</button><output>1</output><button type="button" data-d="1" aria-label="One more">+</button><span>' + (t.id === 'winter' ? 'athletes' : t.id === 'cage' ? 'hours' : 'sessions') + '</span></span>' : '') + '</label>';
        }).join('') + '<label class="opt" data-id="lesson"><input type="checkbox" name="k_pick" value="lesson"><span class="opt__t" aria-hidden="true"></span><span class="opt__b"><b>Private lessons</b><span>Pitching, hitting, fielding, catching or base running, one on one. With ' + D.lessonCoaches.join(', ').replace(/, ([^,]*)$/, ' or $1') + '.</span></span><span class="opt__p"><small>Rate set by each instructor</small></span></label></div>' +
          step(3, 'Player and parent') + '<div class="two">' + field('k_pl', 'Player name', 'text', 'required') + field('k_par', 'Parent name', 'text', 'required') + '</div><div class="two">' + field('k_ph', 'Mobile', 'tel', 'required') + field('k_em', 'Email', 'email', 'required') + '</div><label class="chk"><input type="checkbox" required> <span>I give consent for emergency medical treatment and accept the academy\'s release of liability.</span></label><div class="sum" aria-live="polite"><div id="k_list"><p class="fine" style="margin:0">Tap something above to add it.</p></div><div class="sum__tot"><span>Total</span><b id="k_tot">$0</b></div></div><p class="err" id="k_err" hidden>Tap at least one thing to sign up for.</p><button class="btn" type="submit">Sign up</button>' + formNote() + '<p class="fine" style="margin:0">Every price here is the club\'s own posted price. Today the Winter Skills form is a sheet families print, cut and mail in with a check. On the live site they sign up and pay here, and the club sees one list.</p></form>', 'signup') +
      sec('', '<div class="split split--top"><div>' + pen('Private instruction') + '<h2>One on one lessons</h2><p class="lead" style="margin-top:14px">Pitching, batting, fielding, base running, catching, or whatever part of the game a player wants to work on. Baseball and softball.</p><p>Each instructor sets his own rates and schedule.</p><div class="btns"><a class="btn btn--ink" href="#signup">Ask about lessons</a></div></div><div class="sgrid" style="grid-template-columns:1fr 1fr">' + D.lessonCoaches.map(function (n) { return '<a class="stf" href="coaches.html#' + slug(n) + '" style="text-decoration:none"><div class="pic">' + face(n) + '</div><div class="stf__b"><h3>' + n + '</h3><p class="stf__r">Private Baseball Instructor</p></div></a>'; }).join('') + '</div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + pen('High school players') + '<h2>College recruiting, run by Ken Camel</h2><p class="lead" style="margin-top:14px">Ken has been getting Muckdogs in front of college coaches since 2003. The recruiting service puts that on a schedule.</p><div class="tiles tiles--2" style="margin-top:18px"><div class="tile"><p class="price">$575<small>one year</small></p><p>August before senior year through the following July.</p></div><div class="tile"><p class="price">$1,000<small>two years</small></p><p>August before junior year through July of senior year.</p></div><div class="tile"><p class="price">$75<small>per video</small></p><p>A recruiting video: the shoot, the edit and the upload.</p></div></div></div><div><h3 style="margin-bottom:10px">What families get</h3><ul class="ticks">' + D.recruiting.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine" style="margin-top:16px">The club is plain about it: enrolling does not guarantee a scholarship offer. College baseball is very competitive, and a recruiting program is one of many things a player needs to be doing.</p><p>Ken Camel: <a class="lnk" href="' + tel(C.phone2) + '">' + C.phone2 + '</a></p></div></div>') + fence('red') + tryCta();
  };

  P.facility = function () {
    var F = D.facility;
    return '<section class="ph ph--pic">' + pic('img/facility/128.webp', '16/9', 'The turf infield area inside the academy', 'img/facility/128.webp', '50% 50%') + '<div class="wrap">' + pen(C.academy.addr) + '<h1>Indoor facility</h1><p class="ph__sub">' + C.academy.name + '. Home of the Muckdogs, and open to the public.</p></div></section>' + fence() +
      sec('', '<ul class="facts">' + F.facts.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul>') +
      sec('sec--bone', '<div class="split split--top"><div><h2>Built for a full practice</h2><p class="lead" style="margin-top:14px">Take batting practice, field ground balls and fly balls, and throw bullpens, all under one roof.</p><ul class="ticks">' + F.points.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="mason mason--2">' + G.img.facility.filter(function (f) { return f[0] !== 128; }).slice(0, 4).map(function (f) { return pic('img/facility/t/' + f[0] + '.webp', f[1] + '/' + f[2], 'Inside the academy', 'img/facility/' + f[0] + '.webp', '50% 50%'); }).join('') + '</div></div>') +
      sec('', hd2('Open to the public', 'Rent the cages or the whole floor') + '<div class="tiles tiles--2">' + F.rent.map(function (r) { return '<div class="tile"><h3>' + r[0] + '</h3><p class="price">' + r[1] + '<small>' + r[2] + '</small></p></div>'; }).join('') + '</div><div class="btns"><a class="btn" href="camps.html#signup">Book time</a><a class="btn btn--line" href="' + tel(C.office) + '">Call ' + C.office + '</a></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + pen('Indoors') + '<h2>The academy</h2><p style="margin-top:12px">' + C.academy.addr + '<br>' + C.office + '</p><p>Weekday practices all year, plus weekend practices and meetings in the winter.</p><a class="lnk" href="' + C.academy.map + '" target="_blank" rel="noopener">Open in Maps</a></div><div>' + pen('Outdoors') + '<h2>Golden Eagle Regional Park</h2><p style="margin-top:12px">' + C.park.addr + '</p><p>The all turf complex in north Sparks. Every Muckdogs team practices here on Sundays, the summer teams play their home games here, and all seven hosted tournaments are played here.</p><a class="lnk" href="' + C.park.map + '" target="_blank" rel="noopener">Open in Maps</a></div></div>') + fence() +
      sec('', hd2('', 'More from inside') + '<div class="mason">' + G.img.facility.map(function (f) { return pic('img/facility/t/' + f[0] + '.webp', f[1] + '/' + f[2], 'Inside the academy', 'img/facility/' + f[0] + '.webp', '50% 50%'); }).join('') + '</div>');
  };

  P.coaches = function () {
    return hero('Coaching staff', 'Twenty five coaches and instructors. More than half of them played for the Muckdogs.', 'Staff') +
      sec('', '<div class="sgrid">' + D.staff.map(staffCard).join('') + '</div><p class="fine" style="margin-top:16px">Roles and backgrounds are condensed from the club\'s Coaching Staff page. Photos are the club\'s own.</p>') + tryCta();
  };

  P.about = function () {
    return hero('About the club', 'Hard nosed, heads up baseball out of Northern Nevada since 2003.', 'Our mission') +
      sec('', '<div class="split"><div><img src="img/logo.webp" alt="Muckdogs Baseball Club logo" width="600" height="394" style="width:min(100%,440px);height:auto;margin:0 auto"></div><div><h2>What the club is for</h2><p class="lead" style="margin-top:14px">' + C.mission + '</p><ul class="ticks">' + C.goals.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + pen('Our history') + '<h2>Two teams in 2003. Thirteen now.</h2><p class="lead" style="margin-top:14px">Bret Pagni and Ken Camel started the Muckdogs in 2003 with a 12U and a 14U. Today the club runs thirteen teams from 9U to 19U and is one of the most competitive organizations in Northern Nevada and Northern California.</p><p>When a Muckdogs team takes the field you can count on two things: they play hard every pitch, and they respect the game and the team across from them.</p></div><div><ul class="rows">' + D.titles.slice().sort(function (a, b) { return a.year - b.year; }).map(function (t) { return '<li><b>' + t.year + '</b><span style="color:#fff">' + t.what + '. <span style="display:inline;color:#c9c4bb">' + t.note + '</span></span></li>'; }).join('') + '</ul></div></div>') + fence() +
      sec('', '<div class="split"><div>' + pic('img/ws2010.webp', '500/275', 'The 2010 Joe DiMaggio World Series champion Muckdogs 19U', '', '50% 50%') + '<p class="cap">The 2010 Joe DiMaggio World Series champions. The club\'s photo is small, so it is shown small.</p></div><div><h2>The summer of 2010</h2><p class="lead" style="margin-top:14px">The 19U went through the Joe DiMaggio World Series without a loss. It was the club\'s first World Series title.</p><div class="btns"><a class="btn btn--ink" href="schedule.html">The record book</a></div></div></div>') +
      sec('sec--bone', '<ul class="nums nums--dark">' + D.numbers.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul><div class="btns"><a class="btn" href="commits.html">Meet the alumni</a></div>') +
      sec('', '<div class="split split--top"><div><h2>Outfitted by Under Armour</h2><p class="lead" style="margin-top:14px">Jerseys, pants, socks and practice shirts, head to toe. Families also get club pricing with Marucci, Oakley, Wilson and Axe Bat.</p></div><div><h2>Sister organization</h2><p class="lead" style="margin-top:14px">Nevada Lightning Fastpitch, a travel softball organization established in 1990, trains out of the same academy. Bret Pagni is its President.</p></div></div>') +
      sec('sec--red', '<p class="quote">"' + D.quote.text + '"</p><p class="quote__who">' + D.quote.who + '</p>') + tryCta();
  };

  P.photos = function () {
    var items = [];
    D.teams.forEach(function (t) { var d = G.img.teams[t.id]; items.push({ t: 'img/teams/t/' + t.id + '.webp', f: 'img/teams/' + t.id + '.webp', w: d[0], h: d[1], y: t.sched === 'summer' ? 2026 : 2026, cap: t.name + ', ' + (t.sched === 'summer' ? '2026' : '2026-27') }); });
    G.img.years.slice().reverse().forEach(function (y) { items.push({ t: 'img/years/t/' + y[0] + '.webp', f: 'img/years/' + y[0] + '.webp', w: y[1], h: y[2], y: y[3], cap: (D.yearCaps[y[0]] ? D.yearCaps[y[0]] + ', ' : '') + y[3] }); });
    var ys = []; items.forEach(function (i) { if (ys.indexOf(i.y) < 0) ys.push(i.y); });
    return hero('Photos', 'Team pictures from 2019 to this season, and a look inside the academy.', 'Through the years') +
      sec('', '<div class="chips" id="chips"><button class="chip" data-y="" aria-pressed="true">All</button>' + ys.map(function (y) { return '<button class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '<button class="chip" data-y="fac" aria-pressed="false">Facility</button></div><div class="mason">' + items.map(function (i) { return '<figure class="frow" data-y="' + i.y + '">' + pic(i.t, i.w + '/' + i.h, 'Muckdogs team photo, ' + i.cap, i.f, '50% 50%') + '<figcaption>' + i.cap + '</figcaption></figure>'; }).join('') + G.img.facility.map(function (f) { return '<figure class="frow" data-y="fac">' + pic('img/facility/t/' + f[0] + '.webp', f[1] + '/' + f[2], 'Inside the academy', 'img/facility/' + f[0] + '.webp', '50% 50%') + '<figcaption>The academy</figcaption></figure>'; }).join('') + '</div><p class="fine" style="margin-top:14px">All photos are the club\'s own, from its website.</p>');
  };

  P.news = function () {
    return hero('News', "Bret's Blog, straight from the General Manager, and Muckdogs making news in pro ball.", 'Dugout news') +
      sec('', '<div class="split split--top split--wide"><div>' + hd2("Bret's Blog", 'From the GM') + D.news.map(function (n) { var d = dt(n.date); return '<article class="ev" style="align-items:start">' + tile(n.date) + '<div><h3>' + esc(n.title) + '</h3><p style="font-size:13px">' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '</p><p style="color:var(--ink);font-size:16px;margin-top:6px">' + esc(n.text) + '</p></div></article>'; }).join('') + '<p class="fine" style="margin-top:14px">Titles and dates are Bret\'s. Each post is summarized here in a line or two.</p></div>' +
        '<div>' + hd2('In the news', 'Muckdogs in pro ball') + '<ul class="rows">' + D.press.map(function (p) { return '<li style="grid-template-columns:1fr"><b><a href="' + p[2] + '" target="_blank" rel="noopener" style="text-decoration:none;border-bottom:2px solid var(--red)">' + esc(p[0]) + '</a></b><span>' + p[1] + '. Opens the outside article.</span></li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--ink" href="commits.html">All alumni</a></div></div></div>') + tryCta();
  };

  P.contact = function () {
    return hero('Contact', 'Every number and address the club posts, on one page.', 'Reach us') +
      sec('', '<div class="split split--top"><div><ul class="rows"><li><b>Bret Pagni</b><span>General Manager and Owner. Tryouts, tournaments, scheduling games.<br><a class="lnk" href="' + tel(C.phone) + '">' + C.phone + '</a> &nbsp; <a class="lnk" href="mailto:' + C.email + '">' + C.email + '</a></span></li><li><b>Ken Camel</b><span>Assistant General Manager. College recruiting, the 19U, lessons.<br><a class="lnk" href="' + tel(C.phone2) + '">' + C.phone2 + '</a> &nbsp; <a class="lnk" href="mailto:' + C.email2 + '">' + C.email2 + '</a></span></li><li><b>Academy office</b><span>Cage rentals, team practices and tours.<br><a class="lnk" href="' + tel(C.office) + '">' + C.office + '</a></span></li><li><b>Follow</b><span><a class="lnk" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> &nbsp; <a class="lnk" href="' + C.twitter + '" target="_blank" rel="noopener">X / Twitter</a></span></li></ul></div>' +
        '<form class="form form--card sample-form"><h3>Send a message</h3>' + field('m_name', 'Your name', 'text', 'required') + '<div class="two">' + field('m_ph', 'Phone', 'tel') + field('m_em', 'Email', 'email', 'required') + '</div>' + select('m_sub', 'About', ['Tryouts', 'Scheduling a game', 'Entering a tournament', 'Lessons or cage rental', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" name="m_msg" required></textarea></div><button class="btn" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--bone', '<div class="tiles tiles--2"><div class="tile"><span class="tcard__t">Indoors</span><h3>' + C.academy.name + '</h3><p>' + C.academy.addr + '</p><p style="margin-top:10px"><a class="lnk" href="' + C.academy.map + '" target="_blank" rel="noopener">Open in Maps</a></p></div><div class="tile"><span class="tcard__t">Outdoors</span><h3>' + C.park.name + '</h3><p>' + C.park.addr + '</p><p style="margin-top:10px"><a class="lnk" href="' + C.park.map + '" target="_blank" rel="noopener">Open in Maps</a></p></div></div>');
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><img alt=""><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';
  if (page === 'team') { var tt = team(qs('t')); if (tt) document.title = 'Muckdogs ' + tt.name + ' | Muckdogs Baseball Club'; }
  if (page === 'player') { var pp = players().filter(function (x) { return x.id === qs('p'); })[0]; document.title = (pp ? pp.name + ', class of ' + pp.grad : 'Sample Player') + ' | Muckdogs Baseball Club'; }

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('span').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* tournament entry: tournament, divisions, running total */
  var ef = document.getElementById('entryForm');
  if (ef) {
    var sel = document.getElementById('e_ev'), divs = document.getElementById('e_divs');
    var evt = function () { return D.events.filter(function (e) { return e.id === sel.value; })[0]; };
    var calcE = function () {
      var e = evt(), picked = Array.prototype.map.call(ef.querySelectorAll('input[name=e_div]:checked'), function (i) { return i.value; });
      document.getElementById('e_list').innerHTML = picked.length ? picked.map(function (d) { return '<div class="sum__row"><span>' + e.name + ' <small>' + d + '</small></span><b>' + money(e.fee) + '</b></div>'; }).join('') : '<p class="fine" style="margin:0">Tap a division above.</p>';
      document.getElementById('e_tot').textContent = money(picked.length * e.fee);
      if (picked.length) document.getElementById('e_err').hidden = true;
    };
    var drawDivs = function () { divs.innerHTML = seg('e_div', evt().divs, -1, 'checkbox'); calcE(); };
    sel.addEventListener('change', drawDivs); ef.addEventListener('change', calcE);
    document.addEventListener('click', function (e) { var a = e.target.closest('[data-pick]'); if (a) { sel.value = a.getAttribute('data-pick'); drawDivs(); } });
    ef.addEventListener('submit', function (e) { if (!ef.querySelector('input[name=e_div]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('e_err').hidden = false; divs.scrollIntoView({ block: 'center' }); } });
    drawDivs();
  }

  /* training sign up: picks, quantities, running total */
  var tf = document.getElementById('trainForm');
  if (tf) {
    var calcT = function () {
      var rows = [], total = 0, any = false;
      Array.prototype.forEach.call(tf.querySelectorAll('.opt'), function (el) {
        var on = el.querySelector('input').checked, id = el.getAttribute('data-id'); el.classList.toggle('is-on', on); if (!on) return; any = true;
        if (id === 'lesson') { rows.push(['Private lessons', 'the instructor follows up with rates', null]); return; }
        var t = D.training.filter(function (x) { return x.id === id; })[0], q = el.querySelector('output') ? +el.querySelector('output').textContent : 1;
        rows.push([t.name, q > 1 ? q + ' x ' + money(t.price) : t.unit, t.price * q]); total += t.price * q;
      });
      document.getElementById('k_list').innerHTML = rows.length ? rows.map(function (r) { return '<div class="sum__row"><span>' + r[0] + ' <small>' + r[1] + '</small></span><b>' + (r[2] == null ? '' : money(r[2])) + '</b></div>'; }).join('') : '<p class="fine" style="margin:0">Tap something above to add it.</p>';
      document.getElementById('k_tot').textContent = money(total);
      if (any) document.getElementById('k_err').hidden = true;
    };
    tf.addEventListener('change', function (e) {
      var o = e.target.closest('.opt');
      if (o && o.getAttribute('data-group') && e.target.checked) Array.prototype.forEach.call(tf.querySelectorAll('.opt[data-group="' + o.getAttribute('data-group') + '"]'), function (x) { if (x !== o) x.querySelector('input').checked = false; });
      calcT();
    });
    tf.addEventListener('click', function (e) { var b = e.target.closest('.qty button'); if (!b) return; e.preventDefault(); var out = b.parentNode.querySelector('output'); out.textContent = Math.max(1, Math.min(12, +out.textContent + (+b.getAttribute('data-d')))); calcT(); });
    tf.addEventListener('submit', function (e) { if (!tf.querySelector('input[name=k_pick]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); document.getElementById('k_err').hidden = false; tf.querySelector('.opts').scrollIntoView({ block: 'center' }); } });
    calcT();
  }

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); f.innerHTML = '<div class="done">' + pen('Sample site') + '<h2>Thanks, that worked.</h2><p>This is a sample site, so nothing was sent and nothing was saved. On the live site this goes straight to the club.</p></div>'; f.scrollIntoView({ block: 'center' }); });
  });

  /* chips + search */
  var chips = document.getElementById('chips');
  if (chips) {
    var q = document.getElementById('q'), y = '';
    var unclip = function () { var ac = document.getElementById('acols'); if (ac) { ac.classList.remove('is-clip'); document.getElementById('moreWrap').hidden = true; } };
    var mo = document.getElementById('more'); if (mo) mo.addEventListener('click', unclip);
    var apply = function () {
      var s = q ? q.value.trim().toLowerCase() : '', n = 0;
      if (s || y) unclip();
      Array.prototype.forEach.call(document.querySelectorAll('.frow'), function (el) {
        var ok = (!y || (' ' + el.getAttribute('data-y') + ' ').indexOf(' ' + y + ' ') > -1) && (!s || (el.getAttribute('data-s') || '').indexOf(s) > -1);
        el.hidden = !ok; if (ok) n++;
      });
      var none = document.getElementById('none'); if (none) none.hidden = n > 0;
    };
    chips.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; y = b.getAttribute('data-y'); Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    if (q) q.addEventListener('input', apply);
  }
  var tabs = document.getElementById('tabs');
  if (tabs) tabs.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; var t = b.getAttribute('data-t'); Array.prototype.forEach.call(tabs.children, function (c) { c.setAttribute('aria-pressed', c === b); }); Array.prototype.forEach.call(document.querySelectorAll('.tabp'), function (p) { p.hidden = p.getAttribute('data-t') !== t; }); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.closest('[hidden]') ? null : x.getAttribute('data-full'); }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }); lb.hidden = false; show(Math.max(0, set.indexOf(el.getAttribute('data-full')))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); return; }
    if (e.target.closest('.lb__p')) return show(at - 1);
    if (e.target.closest('.lb__n')) return show(at + 1);
    if (e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement);
  });

  /* copy link */
  var cp = document.getElementById('copy');
  if (cp) cp.addEventListener('click', function () { var done = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done(); });

  /* jump to a hash once the page is drawn */
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();

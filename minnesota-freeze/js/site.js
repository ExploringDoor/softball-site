/* Minnesota Freeze sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.FRZ, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var POS = { 'G': 'Guard', 'F': 'Forward', 'G/F': 'Guard / Forward' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function range(a, b) { var x = dt(a), y = dt(b); if (a === b) return MON[x.getMonth()] + ' ' + x.getDate(); return MON[x.getMonth()] + ' ' + x.getDate() + ' to ' + (x.getMonth() === y.getMonth() ? '' : MON[y.getMonth()] + ' ') + y.getDate(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function first(n) { return n.split(' ')[0]; }
  function tel() { return 'tel:' + C.phone.replace(/\D/g, ''); }
  function sms() { return 'sms:' + C.phone.replace(/\D/g, ''); }
  function flake() { return '<svg class="flake" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M9.4 3.6L12 6l2.6-2.4M9.4 20.4L12 18l2.6 2.4M3 10.6l3.4-1.1-.8-3.5M21 13.4l-3.4 1.1.8 3.5M21 10.6l-3.4-1.1.8-3.5M3 13.4l3.4 1.1-.8 3.5"/></g></svg>'; }
  function net() { return '<div class="net" aria-hidden="true"></div>'; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function full(src) { return ' data-full="' + src + '" tabindex="0" role="button" aria-label="Open photo"'; }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(t, p, link) { return '<div class="hd2"><h2>' + t + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function hero(t, p, back) { return '<section class="ph"><div class="wrap">' + (back ? '<a class="ph__back" href="' + back[0] + '">' + back[1] + '</a>' : '') + '<h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>' + net(); }

  var ALL = []; D.teams.forEach(function (t) { t.roster.forEach(function (p) { p.team = t.id; if (p.slug) ALL.push(p); }); });
  function player(s) { return ALL.filter(function (p) { return p.slug === s; })[0]; }
  function hasPic(p) { return p.slug && p.slug !== 'schlomann'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos']];
  var MORE = [['about.html', 'About Freeze'], ['news.html', 'News'], ['register.html', 'Season registration'], ['contact.html', 'Contact'], ['contact.html#coach', 'Coach with Freeze'], [C.store, 'Team store']];
  function a(n) { var cur = location.pathname.split('/').pop() || 'index.html', ext = /^http/.test(n[0]); return '<a href="' + n[0] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }

  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="wrap hd__in"><a class="hd__logo" href="index.html" aria-label="Minnesota Freeze home"><img src="img/logo.webp" alt="Minnesota Freeze" width="606" height="700"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--ink hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="wrap">' + [['tryouts.html', 'Tryouts']].concat(NAV).map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<div class="sheet__more">' + MORE.map(a).join('') + '</div></div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in"><img src="img/logo.webp" alt="Minnesota Freeze" width="606" height="700" loading="lazy"><div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(a).join('') + '</div>' +
      '<p class="ft__reach"><a href="mailto:' + C.email + '">Email Coach Nate</a><a href="' + tel() + '">' + C.phone + '</a><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></p></div>' +
      '<p class="ft__note">Sample site built for Minnesota Freeze Girls Basketball by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }

  function teamCard(t) {
    var c = coach(t.cid), im = t.img ? '<img class="' + (t.mode === 'cut' ? 'is-cut' : '') + '" src="' + t.img + '" alt="Freeze ' + t.id + ' team" loading="lazy">' : '<img class="is-coach" src="img/coaches/' + t.cid + '.webp" alt="Coach ' + esc(t.coach) + '" loading="lazy"><b class="tc__yr" aria-hidden="true">' + t.id.slice(2) + '</b>';
    return '<a class="tc" href="team.html?t=' + t.id + '"><div class="tc__p' + (t.img ? '' : ' tc__p--coach') + '">' + im + '</div><div class="tc__b"><h3>' + t.id + '</h3><p><b>' + t.grade + '</b>' + (c ? 'Coach ' + esc(t.coach) : 'Head coach to be named') + '</p></div></a>';
  }
  function pcard(p) {
    return '<a class="pc" href="player.html?p=' + p.slug + '"><div class="pc__p">' + (p.no ? '<b class="pc__no" aria-hidden="true">' + p.no + '</b>' : '') + (hasPic(p) ? '<img src="img/players/' + p.slug + '.webp" alt="' + esc(p.name) + '" loading="lazy" width="640" height="800">' : '<span class="pc__mono">' + p.name.split(' ').map(function (w) { return w[0]; }).join('') + '</span>') + '</div><div class="pc__b"><h3>' + esc(p.name) + '</h3><p>' + [p.no ? '#' + p.no : '', POS[p.pos], p.ht].filter(Boolean).join(', ') + '</p><p>' + esc(p.hs) + '</p>' + (p.commit ? '<em>' + p.commit + ' commit</em>' : '') + '</div></a>';
  }
  function evRow(e, t) {
    var x = dt(e[0]);
    return '<li class="ev"><div class="ev__d"><span>' + MON[x.getMonth()] + '</span><b>' + x.getDate() + '</b></div><div><h3>' + esc(e[2]) + '</h3><p>' + range(e[0], e[1]) + ', ' + esc(e[3]) + '</p>' + (e[4] ? '<strong>' + esc(e[4]) + '</strong>' : '') + (t ? '<div class="chips">' + t.map(function (i) { return '<a href="team.html?t=' + i + '">' + i + '</a>'; }).join('') + '</div>' : '') + '</div></li>';
  }
  function commitBig(p, txt) {
    return '<a class="cb" href="player.html?p=' + p.slug + '"><div class="cb__p"><img src="img/players/' + p.slug + '.webp" alt="' + esc(p.name) + '" loading="lazy" width="640" height="800"></div><div class="cb__b"><h3>' + esc(p.name) + '</h3><p class="cb__s">' + p.commit + '</p><p>' + txt + '</p></div></a>';
  }
  var SMELSER = 'Guard, Robbinsdale Armstrong. Division 2, class of 2027.', SMOLICH = 'Forward, Spring Lake Park. Division 2, class of 2027.';
  function cta() {
    return '<section class="cta"><div class="wrap"><div><h2>Want to play for Freeze?</h2><p>This year\'s rosters are set. Join the interest list and hear first when the next tryout dates are posted.</p></div><a class="btn btn--ink" href="tryouts.html#list">Join the interest list</a></div></section>';
  }
  function climb() { return '<ol class="climb"><li><b>Top 7</b><span>Division 1 at state, 2024</span></li><li><b>Top 4</b><span>Division 1 at state, 2025</span></li><li><b>2nd</b><span>Division 1 at state, 2026</span></li></ol>'; }
  function thumbs(ids) { return ids.map(function (id) { var g = gp(id); return '<div class="th" style="aspect-ratio:' + g[1] + '/' + g[2] + '"' + full('img/photos/' + id + '.webp') + '><img src="img/photos/t/' + id + '.webp" alt="Minnesota Freeze" loading="lazy"></div>'; }).join(''); }
  function partners() { return '<div class="partners">' + D.partners.map(function (p) { return '<img src="img/partners/' + p[0] + '.webp" alt="' + p[1] + '" loading="lazy">'; }).join('') + '</div>'; }

  /* forms */
  function fld(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || 'required') + '></div>'; }
  function selct(id, label, o) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + o.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld fld--w"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="4"></textarea></div>'; }
  function form(inner, btn, done) { return '<form class="form" data-done="' + esc(done) + '">' + inner + '<div class="fld--w"><button class="btn btn--sky" type="submit">' + btn + '</button><p class="fine">Sample form. Nothing you type here is sent or saved.</p></div></form>'; }
  var GRADES = ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];

  var P = {};
  P.home = function () {
    return '<section class="hero"><div class="wrap hero__t"><h1>High level AAU in the North Metro</h1><p class="script">Better together</p><div class="btns"><a class="btn btn--ink" href="teams.html">Find your team</a><a class="btn btn--line" href="players.html">College coaches</a></div></div>' +
      '<picture class="hero__p"><source media="(max-width:760px)" srcset="img/hero-tall.webp" width="1000" height="778"><img src="img/hero-wide.webp" width="1700" height="664" alt="The Minnesota Freeze class of 2027: Lang, Klein, Cummings, Smolich, Krause, Slusarczyk, Smelser and Emslander"></picture></section>' +
      '<div class="bar"><div class="wrap"><p><b>The class of 2027.</b> Eight seniors, and two are already headed to Division 2 programs.</p><a href="team.html?t=2027">Meet them</a></div></div>' +
      sec('', head('Next stop, college ball', '', ['commits.html', 'All commitments']) + '<div class="cbs">' + commitBig(player('smelser'), SMELSER) + commitBig(player('smolich'), SMOLICH) + '</div>') +
      sec('sec--ice', head('One team per grade', '4th through 11th, plus the senior class. Every team has its own page with roster, coach and schedule.') + '<div class="tcs">' + D.teams.map(teamCard).join('') + '</div>') +
      '<section class="state"><div class="wrap"><div class="state__t"><h2>Second in the state</h2><p>The 2031s made history in May: runner-up in Division 1 at the MN AAU State Championships, the highest finish ever by a Freeze team. They beat Crossfire, MN Stars-Brazil and MN Fury Blue to reach the final.</p>' + climb() + '<a class="btn btn--sky" href="team.html?t=2031">2031 team page</a></div><img src="img/teams/2031.webp" width="1400" height="935" alt="The Freeze 2031 team with their coaches" loading="lazy"></div></section>' + net() +
      sec('', head('Coaches who know the game', 'High school varsity coaches and former college players, with bios, quotes and what each one expects.', ['coaches.html', 'Meet all ' + D.coaches.length]) + '<div class="rail" tabindex="0" aria-label="Coaches, swipe sideways">' + D.coaches.map(function (c) { return '<a class="cm" href="coaches.html#' + c.id + '"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" width="640" height="800" loading="lazy"><b>' + esc(c.name) + '</b><span>' + c.role + '</span></a>'; }).join('') + '</div>') +
      sec('sec--ice', '<div class="two"><div class="two__p"' + full('img/photos/p07.webp') + '><img src="img/photos/p07.webp" alt="Freeze team in a huddle before a game" loading="lazy" width="1125" height="1500"></div><div>' + head('Freeze culture') + '<dl class="vals">' + D.values.map(function (v) { return '<div><dt>' + flake() + v[0] + '</dt><dd>' + v[1] + '</dd></div>'; }).join('') + '</dl></div></div>') +
      sec('', head('In action', '', ['photos.html', 'All photos']) + '<div class="rail rail--ph" tabindex="0" aria-label="Photos, swipe sideways">' + thumbs(['p03', 'p02', 'p16', 'p09', 'p17', 'p08', 'p15', 'p10', 'p05', 'p18']) + '</div>') +
      sec('sec--ice', '<div class="two two--top"><div>' + head('Where our players come from') + '<p class="schools">' + D.schools.join(', ') + '.</p></div><div>' + head('Partners and suppliers') + partners() + '</div></div>') + cta();
  };

  P.teams = function () {
    return hero('Teams', 'One team per grade, 4th through 11th, plus the senior class of 2027. Rosters are final for the 2027 AAU season.') +
      sec('', '<div class="tcs">' + D.teams.map(teamCard).join('') + '</div>') + cta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], c = coach(t.cid), hs = !!t.roster[0].slug, sr = t.id === '2027';
    document.title = 'Class of ' + t.id + ' | Minnesota Freeze Girls Basketball';
    var facts = [['Head coach', c ? '<a href="coaches.html#' + c.id + '">' + c.name + '</a>' : 'To be named by the club'], ['Roster', t.roster.length + ' players'], ['Practice', t.practice]];
    if (!sr) facts = facts.concat([['2027 tournaments', t.tourn], ['Season ends', t.ends.charAt(0).toUpperCase() + t.ends.slice(1)], ['Players keep', t.gear], ['Uniforms', t.uni], ['Cost', 'Not posted yet. It covers coaching, tournament registration and practice rental. Travel, hotels and tournament entry are up to each family.']]);
    var gal = D.gallery.filter(function (g) { return g[3] === t.id.slice(2); }).map(function (g) { return g[0]; });
    var i = D.teams.indexOf(t), nx = D.teams[(i + 1) % D.teams.length];
    return '<section class="ph ph--team"><div class="wrap ph__grid"><div><a class="ph__back" href="teams.html">All teams</a><h1>Class of ' + t.id + '</h1><p class="ph__g">' + t.grade + '</p><p>' + t.note + '</p><div class="btns"><a class="btn btn--ink" href="#roster">Roster</a><a class="btn btn--line" href="#schedule">Schedule</a></div></div>' +
      (t.img ? '<figure class="ph__p ' + (t.mode === 'cut' ? 'ph__p--cut' : '') + '"><img src="' + t.img + '" alt="Freeze class of ' + t.id + '"><figcaption>' + t.cap + '</figcaption></figure>' : '<figure class="ph__p ph__p--coach"><img src="img/coaches/' + c.id + '.webp" alt="Coach ' + c.name + '"><figcaption>Coach ' + c.name + '. The ' + t.id + ' team photo goes here.</figcaption></figure>') + '</div></section>' + net() +
      sec('', head('Roster', hs ? 'Tap a player for her page.' : '') + (hs ? '<div class="pcs">' + t.roster.map(pcard).join('') + '</div>' : '<ul class="names">' + t.roster.map(function (p) { return '<li>' + flake() + esc(p.name) + '</li>'; }).join('') + '</ul>'), 'roster') +
      (c ? sec('sec--ice', '<div class="cq"><img src="img/coaches/' + c.id + '.webp" alt="' + c.name + '" width="640" height="800" loading="lazy"><div><blockquote>' + c.quote + '</blockquote><p><b>' + c.name + '</b>' + (sr ? 'Founder and director' : c.line) + '</p><a class="lnk" href="coaches.html#' + c.id + '">More about Coach ' + first(c.name) + '</a></div></div>') : '') +
      sec('', '<div class="two two--top"><div>' + (sr ? '<h2>Team info</h2>' : '<h2>2027 season</h2>') + '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl></div><div><h2>' + (t.events.length ? '2026 tournaments' : 'Tournaments') + '</h2>' + (t.events.length ? '<p class="mut">Last season. 2027 dates go here when the club posts them.</p><ul class="evs">' + t.events.map(function (e) { return evRow(e); }).join('') + '</ul>' : '<p>This is a brand new team. The 2035s will play 5 AAU tournaments starting in early April, with practice opening two weeks before the first one. Dates go here when they are announced.</p>') + '</div></div>', 'schedule') +
      (gal.length > 3 ? sec('sec--ice', head(t.id + 's in action', '', ['photos.html?f=' + t.id.slice(2), 'More photos']) + '<div class="rail rail--ph" tabindex="0" aria-label="Photos, swipe sideways">' + thumbs(gal.slice(0, 10)) + '</div>') : '') +
      '<a class="next" href="team.html?t=' + nx.id + '"><span class="wrap">Next team: <b>Class of ' + nx.id + '</b></span></a>';
  };

  P.players = function () {
    return hero('Players board', 'For college coaches. Freeze juniors and seniors with position, height and high school. Call or email Coach Nate about any of them.') +
      sec('', '<div class="filters" role="group" aria-label="Filter players"><div class="seg" data-k="cls"><button aria-pressed="true" data-v="">All</button><button aria-pressed="false" data-v="2027">2027</button><button aria-pressed="false" data-v="2028">2028</button></div><div class="seg" data-k="pos"><button aria-pressed="true" data-v="">Any position</button><button aria-pressed="false" data-v="G">Guards</button><button aria-pressed="false" data-v="F">Forwards</button></div></div><p class="mut" id="cnt" aria-live="polite"></p><div class="pcs" id="board"></div>') +
      sec('sec--ice', head('Next up', 'Underclassmen on this year\'s high school rosters.') + '<div class="two two--top">' + ['2029', '2030'].map(function (i) { var t = team(i); return '<div><h3 class="h3"><a href="team.html?t=' + i + '">Class of ' + i + '</a></h3><ul class="names names--sm">' + t.roster.map(function (p) { return '<li>' + flake() + esc(p.name) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') +
      sec('', '<div class="two"><div>' + head('What a full player page can hold', 'Film, stats, measurables and an upcoming schedule, all in one link she can text to a coach.') + '<a class="btn btn--ink" href="player.html?p=sample">See the sample player</a></div><div class="reach"><h3>Reach Coach Nate</h3><a href="' + tel() + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>');
  };

  P.player = function () {
    var s = qs('p'), p = player(s);
    if (!p) return sample();
    document.title = p.name + ', class of ' + p.team + ' | Minnesota Freeze Girls Basketball';
    var t = team(p.team), c = coach(t.cid), f = [['Class', p.team], ['Position', POS[p.pos]], ['Height', p.ht], ['High school', p.hs]]; if (p.commit) f.push(['College', p.commit]);
    var i = ALL.indexOf(p), nx = ALL[(i + 1) % ALL.length];
    return '<section class="pp"><div class="wrap pp__in"><div class="pp__p">' + (p.no ? '<b aria-hidden="true">' + p.no + '</b>' : '') + (hasPic(p) ? '<img src="img/players/' + p.slug + '.webp" alt="' + esc(p.name) + '" width="640" height="800">' : '<span class="pc__mono">AS</span>') + '</div><div class="pp__t"><a class="ph__back" href="team.html?t=' + p.team + '">Class of ' + p.team + '</a><h1>' + esc(p.name) + '</h1>' + (p.commit ? '<p class="script">' + p.commit + ' commit</p>' : '') + '<dl class="pp__f">' + f.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl><div class="btns"><a class="btn btn--ink" href="mailto:' + C.email + '?subject=' + encodeURIComponent(p.name + ', class of ' + p.team) + '">Ask about ' + first(p.name) + '</a>' + (p.pgh ? '<a class="btn btn--line" href="https://prepgirlshoops.com/player/' + p.pgh + '/" target="_blank" rel="noopener">Prep Girls Hoops profile</a>' : '') + '</div></div></div></section>' + net() +
      (p.act.length ? sec('', head(first(p.name) + ' in action') + '<div class="acts">' + thumbs(p.act) + '</div>') : '') +
      sec('sec--ice', '<div class="two two--top"><div><h2>Her team\'s 2026 schedule</h2><ul class="evs">' + t.events.map(function (e) { return evRow(e); }).join('') + '</ul></div><div><h2>Club contact</h2><div class="reach"><h3>' + C.name.replace(' Girls Basketball', '') + '</h3><p>Nate Lindholm, director</p><a href="' + tel() + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div>' + (p.commit ? '' : '<h2 class="mt">Film and stats</h2><p>Ready for ' + first(p.name) + '\'s highlight link and season stats. <a class="lnk" href="player.html?p=sample">See a filled-in sample</a></p>') + '</div></div>') +
      '<a class="next" href="player.html?p=' + nx.slug + '"><span class="wrap">Next player: <b>' + esc(nx.name) + '</b></span></a>';
  };
  function sample() {
    document.title = 'Sample Player | Minnesota Freeze Girls Basketball';
    var st = [['Points', '12.4'], ['Rebounds', '5.1'], ['Assists', '3.8'], ['Steals', '2.2']];
    return '<section class="pp"><div class="wrap pp__in"><div class="pp__p"><b aria-hidden="true">00</b><span class="pc__mono">SP</span></div><div class="pp__t"><a class="ph__back" href="players.html">Players board</a><h1>Sample Player</h1><p>' + smp('Sample page') + ' Everything on this page is made up to show what a player page can hold.</p><dl class="pp__f"><div><dt>Class</dt><dd>2028</dd></div><div><dt>Position</dt><dd>Guard</dd></div><div><dt>Height</dt><dd>5\'8"</dd></div><div><dt>High school</dt><dd>Sample High School</dd></div></dl></div></div></section>' + net() +
      sec('', '<div class="two two--top"><div><h2>Season averages</h2><p class="mut">Sample numbers</p><table class="tbl"><tbody>' + st.map(function (x) { return '<tr><th>' + x[0] + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table></div><div><h2>Coach\'s note</h2><p class="mut">Sample text</p><p>Plays at her own pace, guards the ball for all 94 feet and makes the extra pass. First one in the gym.</p><h2 class="mt">Film</h2><p class="mut">Sample list</p><ul class="names names--sm"><li>' + flake() + 'Spring highlights</li><li>' + flake() + 'Full game, State Championships</li></ul></div></div>') +
      sec('sec--ice', head('Next chances to see her play', 'Sample dates') + '<ul class="evs">' + [['2027-04-16', '2027-04-18', 'Sample Spring Tournament', 'Twin Cities, Court 4'], ['2027-05-07', '2027-05-09', 'Sample State Weekend', 'Twin Cities, Court 1']].map(function (e) { return evRow(e); }).join('') + '</ul><p class="mt"><a class="lnk" href="players.html">Back to the real players</a></p>');
  }

  P.commits = function () {
    var rest = team('2027').roster.filter(function (p) { return !p.commit; });
    return hero('Playing at the next level', 'College exposure is one of our five core values. The class of 2027 has offers from D2, D3, NAIA and NJCAA schools.') +
      sec('', '<h2>Class of 2027 commitments</h2><div class="cbs">' + commitBig(player('smelser'), SMELSER) + commitBig(player('smolich'), SMOLICH) + '</div><p class="fine">Commitments as reported by Prep Girls Hoops on October 28, 2026.</p>') +
      sec('sec--ice', head('More from the class of 2027', 'Looking for a guard or a wing? Meet their teammates.') + '<div class="pcs">' + rest.map(pcard).join('') + '</div>') +
      sec('', '<div class="two"><div>' + head('Freeze alumni', 'A place for every former Freeze player: her college, her class and a photo. Ready for the club to fill in.') + '</div><div>' + form(fld('an', 'Your name') + fld('ac', 'College or team') + fld('ay', 'Graduation year', 'text', 'inputmode="numeric" required') + fld('ae', 'Email', 'email'), 'Add me to the list', 'Thanks for checking in.') + '</div></div>');
  };

  P.schedule = function () {
    return hero('Schedule', 'The 2027 AAU season opens in early April. Practices start about two weeks before each team\'s first tournament.') +
      sec('', '<div class="note"><h2>2027 dates</h2><p>The club has not posted 2027 tournaments yet. They go here, by team, as soon as they are set.</p></div>') +
      sec('sec--ice', head('2026 season', 'Each class\'s posted tournament schedule from last spring and summer.') + '<div class="fld fld--in"><label for="tf">Show</label><select id="tf"><option value="">All teams</option>' + D.teams.filter(function (t) { return t.events.length; }).map(function (t) { return '<option value="' + t.id + '">Class of ' + t.id + '</option>'; }).join('') + '</select></div><div id="cal"></div><p class="fine">Highlights are shown where the club has posted them.</p>');
  };

  P.tryouts = function () {
    return hero('Tryouts', 'Tryouts for the 2027 season are complete. Thank you to all 196 players who came. We know it takes courage.') +
      sec('', '<div class="two two--top"><div><h2>Rosters are final</h2><p>All eight teams, 4th through 11th grade, are posted.</p><ul class="rlinks">' + D.teams.slice(1).map(function (t) { return '<li><a href="team.html?t=' + t.id + '"><b>' + t.grade + '</b><span>Class of ' + t.id + '</span></a></li>'; }).join('') + '</ul></div><div class="dark" id="list"><h2>Get the next tryout dates</h2><p>Leave your name and Coach Nate can let you know when dates are set, or if a spot opens.</p>' + form(fld('pn', 'Player name') + selct('pg', 'Grade now', GRADES) + fld('gn', 'Parent name') + fld('ge', 'Email', 'email') + fld('gp', 'Cell phone', 'tel') + selct('po', 'Position', ['Guard', 'Forward', 'Center', 'Not sure yet']), 'Join the interest list', 'You are on the list.') + '</div></div>') +
      sec('sec--ice', head('How it works') + '<ol class="steps"><li><b>Register</b><span>A one-time $20 fee covers the whole tryout, callbacks included.</span></li><li><b>Play</b><span>Drills, small-sided games and scrimmages in front of Freeze coaches.</span></li><li><b>Get an offer</b><span>Offers go out by email. You have 24 to 72 hours to accept.</span></li><li><b>Lock it in</b><span>A $300 deposit online secures the spot.</span></li></ol>') +
      sec('', head('Common questions') + '<div class="faq">' + D.faq.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>');
  };

  P.register = function () {
    return hero('Season registration', 'For players who accepted a roster spot. Pick the team, fill it in once, done from a phone.') +
      sec('', '<form class="form form--reg" data-done="Registration complete."><fieldset><legend>1. Pick your team</legend><div class="pick">' + D.teams.slice(1).map(function (t, i) { return '<label><input type="radio" name="team" value="' + t.id + '"' + (i ? '' : ' checked') + '><span><b>' + t.grade + '</b>Class of ' + t.id + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset><legend>2. Player</legend><div class="g2">' + fld('rn', 'Player name') + fld('rb', 'Date of birth', 'date') + fld('rs', 'School') + selct('rj', 'T-shirt size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><label class="chk"><input type="checkbox" id="newp"> New to Freeze this year (add the team backpack)</label></fieldset>' +
        '<fieldset><legend>3. Parent or guardian</legend><div class="g2">' + fld('rp', 'Name') + fld('re', 'Email', 'email') + fld('rc', 'Cell phone', 'tel') + fld('rx', 'Emergency contact') + '</div></fieldset>' +
        '<fieldset><legend>4. Review</legend><dl class="sum"><div><dt>Team</dt><dd id="sT"></dd></div><div><dt>Team gear</dt><dd id="sG"></dd></div><div><dt>Deposit due now</dt><dd>$300</dd></div><div><dt>Season balance</dt><dd>Shown here once the club sets it</dd></div></dl></fieldset><button class="btn btn--ink" type="submit">Finish registration</button><p class="fine">Sample form. No payment is taken and nothing you type is sent or saved. The $300 deposit is the amount in the club\'s tryout FAQ.</p></form>');
  };

  P.coaches = function () {
    return hero('Coaches', 'The game will end. The impact won\'t.') +
      D.coaches.map(function (c, i) {
        return sec('coach' + (i % 2 ? ' sec--ice' : ''), '<div class="co"><div class="co__p"><img src="img/coaches/' + c.id + '.webp" alt="' + c.name + '" width="640" height="800"' + (i > 1 ? ' loading="lazy"' : '') + '></div><div class="co__t"><h2>' + c.name + '</h2><p class="co__r">' + c.role + '</p><p class="co__l">' + c.line + '</p><blockquote>' + c.quote + '</blockquote>' + c.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '<p><b>Why I coach:</b> ' + c.why + '</p>' + (c.expect.length ? '<h3 class="h3">My players can expect</h3><ul class="names names--sm">' + c.expect.map(function (e) { return '<li>' + flake() + e + '</li>'; }).join('') + '</ul>' : '') + '<details class="qh"><summary>Quick hitters</summary><dl>' + c.quick.map(function (q) { return '<div><dt>' + q[0] + '</dt><dd>' + q[1] + '</dd></div>'; }).join('') + '</dl></details>' + (c.id === 'lindholm' ? '<div class="btns"><a class="btn btn--ink" href="' + sms() + '">Text Coach Nate</a><a class="btn btn--line" href="mailto:' + C.email + '">Email</a></div>' : '<a class="lnk" href="team.html?t=' + c.role.slice(0, 4) + '">Class of ' + c.role.slice(0, 4) + ' team page</a>') + '</div></div>', c.id);
      }).join('') +
      '<section class="cta"><div class="wrap"><div><h2>Coach with Freeze</h2><p>We are looking for experienced, passionate coaches who want to make a lasting impact on and off the court.</p></div><a class="btn btn--ink" href="contact.html#coach">Get in touch</a></div></section>';
  };

  P.about = function () {
    return hero('About Freeze', 'High standards. Deep care. Real growth.') +
      sec('', '<div class="two"><div><h2>Girls basketball, North Metro</h2><p>Minnesota Freeze is a girls AAU program founded and directed by Nate Lindholm. We form one team per grade, 4th through 11th, and our goal is to form the strongest teams we can to compete with the best AAU teams in the Midwest.</p><p>Practices are at Andover Community Center. In past seasons teams have practiced three times a week for the first two weeks to get ready for the first tournament.</p><div class="btns"><a class="btn btn--ink" href="teams.html">See the teams</a><a class="btn btn--line" href="https://www.google.com/maps/search/?api=1&query=Andover+Community+Center+Andover+MN" target="_blank" rel="noopener">Andover Community Center map</a></div></div><div class="th" style="aspect-ratio:3/2"' + full('img/photos/p09.webp') + '><img src="img/photos/p09.webp" alt="Freeze 2028 players smiling after a game"></div></div>') +
      sec('sec--ice', '<div class="two two--top"><div class="two__p"' + full('img/photos/p07.webp') + '><img src="img/photos/p07.webp" alt="Freeze team in a huddle" loading="lazy" width="1125" height="1500"></div><div><h2>Five core values</h2><dl class="vals">' + D.values.map(function (v) { return '<div><dt>' + flake() + v[0] + '</dt><dd>' + v[1] + '</dd></div>'; }).join('') + '</dl></div></div>') +
      sec('', '<div class="two two--top"><div><h2>Finishes we are proud of</h2><ul class="evs"><li class="ev"><div class="ev__d"><span>State</span><b>2nd</b></div><div><h3>Class of 2031</h3><p>Division 1 runner-up, MN AAU State Championships, 2026</p></div></li><li class="ev"><div class="ev__d"><span>State</span><b>4</b></div><div><h3>Class of 2031</h3><p>Top 4 in Division 1 at state, 2025</p></div></li><li class="ev"><div class="ev__d"><span>Top</span><b>10</b></div><div><h3>Class of 2028</h3><p>Top 10 Division 1 finish in Minnesota</p></div></li></ul><p class="fine">Highlights the club has posted, not a full record.</p></div><div><h2>Our players\' schools</h2><p class="schools">' + D.schools.join(', ') + '.</p></div></div>') +
      sec('sec--ice', head('Partners and suppliers') + partners()) + cta();
  };

  P.photos = function () {
    var f = qs('f') || '';
    return hero('Photos', 'From the club\'s own galleries. Tap any photo to see it full size.') +
      sec('', '<div class="filters"><div class="seg" data-k="ph">' + [['', 'All'], ['27', '2027s'], ['28', '2028s'], ['club', 'Around the club']].map(function (x) { return '<button data-v="' + x[0] + '" aria-pressed="' + (x[0] === f) + '">' + x[1] + '</button>'; }).join('') + '</div></div><div class="mas" id="mas"></div>');
  };

  P.news = function () {
    return hero('News', 'What Freeze teams have been up to.') + sec('', '<div class="news">' + D.news.map(function (n) { return '<article class="nw"><div class="nw__p' + (n.cut ? ' nw__p--cut' : '') + '"><img src="' + n.img + '" alt="" loading="lazy"' + (n.pos ? ' style="object-position:' + n.pos + '"' : '') + '></div><div><time>' + n.d + '</time><h2>' + n.t + '</h2><p>' + n.b + '</p><a class="lnk" href="' + n.l[0] + '">' + n.l[1] + '</a>' + (n.src ? '<p class="fine">' + n.src + '</p>' : '') + '</div></article>'; }).join('') + '</div>');
  };

  P.contact = function () {
    return hero('Contact', 'Questions about Freeze? Don\'t wait. We will get back to you as soon as possible.') +
      sec('', '<div class="two two--top"><div><div class="reach reach--p"><img src="img/coaches/lindholm.webp" alt="Nate Lindholm" width="640" height="800"><div><h3>Nate Lindholm</h3><p>Founder and director</p></div></div><div class="btns"><a class="btn btn--ink" href="' + tel() + '">Call ' + C.phone + '</a><a class="btn btn--line" href="' + sms() + '">Text</a></div><dl class="facts"><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email.replace('@', '@<wbr>') + '</a></dd></div><div><dt>Club</dt><dd>Minnesota Freeze Girls Basketball LLC, Blaine, Minnesota</dd></div><div><dt>Practice</dt><dd>Andover Community Center</dd></div><div><dt>Follow</dt><dd><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a>, <a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a>, <a href="' + C.x + '" target="_blank" rel="noopener">X</a></dd></div><div><dt>Team store</dt><dd><a href="' + C.store + '" target="_blank" rel="noopener">BSN store, open all year</a></dd></div></dl></div><div class="dark"><h2>Send a message</h2>' + form(fld('cn', 'Name') + fld('ce', 'Email', 'email') + selct('cw', 'About', ['Playing for Freeze', 'Recruiting a player', 'Coaching', 'Sponsorship', 'Something else']) + area('cm', 'Message'), 'Send', 'Thanks for reaching out.') + '</div></div>') +
      sec('sec--ice', '<div class="two two--top"><div><h2>Coach with Freeze</h2><p>If you are committed to helping girls develop a love for basketball, compete at a high level and grow into confident young women, we want to hear from you.</p><p>The class of 2030 (9th grade) is listed as looking for a head coach.</p></div><div>' + form(fld('hn', 'Name') + fld('he', 'Email', 'email') + area('hx', 'Your coaching or playing experience'), 'Send to Coach Nate', 'Thanks for your interest in coaching.') + '</div></div>', 'coach');
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo" hidden><button type="button" class="lb__x">Close</button><img alt=""></div>';

  /* smaller logo once the page scrolls, so it never sits on a heading */
  var hd = document.querySelector('.hd');
  function shrink() { hd.classList.toggle('hd--s', window.scrollY > 40); }
  window.addEventListener('scroll', shrink, { passive: true }); shrink();

  /* menu */
  var mb = document.getElementById('menuBtn'), sh = document.getElementById('sheet');
  function menu(o) { sh.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('lock', o); }
  mb.addEventListener('click', function () { menu(sh.hidden); });
  sh.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });

  /* lightbox */
  var lb = document.getElementById('lb'), li = lb.querySelector('img'), last;
  function open(el) { last = el; li.src = el.getAttribute('data-full'); lb.hidden = false; document.body.classList.add('lock'); lb.querySelector('button').focus(); }
  function close() { lb.hidden = true; li.removeAttribute('src'); document.body.classList.remove('lock'); if (last) last.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) open(el); });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) close(); else if (!sh.hidden) menu(false); }
    var el = document.activeElement; if ((e.key === 'Enter' || e.key === ' ') && el && el.hasAttribute('data-full')) { e.preventDefault(); open(el); }
  });

  /* segmented filters */
  var st = { cls: '', pos: '', ph: qs('f') || '' };
  function board() {
    var b = document.getElementById('board'); if (!b) return;
    var r = ALL.filter(function (p) { return (!st.cls || p.team === st.cls) && (!st.pos || p.pos.split('/').indexOf(st.pos) >= 0); });
    b.innerHTML = r.map(pcard).join(''); document.getElementById('cnt').textContent = r.length + ' players';
  }
  function mas() {
    var m = document.getElementById('mas'); if (!m) return;
    m.innerHTML = thumbs(D.gallery.filter(function (g) { return !st.ph || (st.ph === 'club' ? ['27', '28'].indexOf(g[3]) < 0 : g[3] === st.ph); }).map(function (g) { return g[0]; }));
  }
  document.querySelectorAll('.seg').forEach(function (s) {
    s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st[s.getAttribute('data-k')] = b.getAttribute('data-v'); s.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); board(); mas(); });
  });
  board(); mas();

  /* calendar */
  var tf = document.getElementById('tf');
  function cal() {
    var m = {}, v = tf.value;
    D.teams.forEach(function (t) { if (v && t.id !== v) return; t.events.forEach(function (e) { var k = e[0] + e[1] + e[2].replace(/^(Heat|Prep Girls Hoops) /, '') + (/Twin|South/.test(e[3]) ? '' : e[3].replace(/Hopkins \/ Woodbury|Woodbury or Hopkins/, 'HW').replace('Rosemount', '')); if (!m[k]) m[k] = { e: e.slice(), t: [] }; m[k].t.push(t.id); if (e[4]) m[k].e[4] = t.id + 's: ' + e[4]; }); });
    var mo = -1, h = ''; Object.keys(m).sort().forEach(function (k) { var x = m[k], n = dt(x.e[0]).getMonth(); if (n !== mo) { h += (mo < 0 ? '' : '</ul>') + '<h3 class="mo">' + MONTH[n] + '</h3><ul class="evs evs--2">'; mo = n; } h += evRow(x.e, x.t); });
    document.getElementById('cal').innerHTML = h + '</ul>';
  }
  if (tf) { tf.addEventListener('change', cal); cal(); }

  /* registration summary */
  var reg = document.querySelector('.form--reg');
  function sum() { var t = team(reg.querySelector('[name=team]:checked').value); document.getElementById('sT').textContent = 'Class of ' + t.id + ', ' + t.grade; document.getElementById('sG').textContent = (document.getElementById('newp').checked ? 'Backpack, ' : '') + 't-shirt and shooting shirt'; }
  if (reg) { reg.addEventListener('change', sum); sum(); }

  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); var d = document.createElement('div'); d.className = 'done'; d.setAttribute('tabindex', '-1'); d.innerHTML = '<h3>' + f.getAttribute('data-done') + '</h3><p>This is a sample site, so nothing was sent. On the real site this would go straight to Coach Nate.</p>'; f.replaceWith(d); d.focus(); d.scrollIntoView({ block: 'center' }); });
  });
  if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) requestAnimationFrame(function () { el.scrollIntoView(); }); }
})();

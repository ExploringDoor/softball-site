/* Carolina Elite Fastpitch sample site. Plain JS, no build step. data.js holds content, this file draws each page. */
(function () {
  'use strict';
  var D = window.CEF, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var AGES = ['18U', '16U', '14U', '12U', '10U', '8U'];
  var STN = { NC: 'North Carolina', SC: 'South Carolina' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + ' ' + d.getFullYear() + '</i></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function pic(id, ratio, alt, full) { return '<div class="pic" style="aspect-ratio:' + ratio + '"' + (full === false ? '' : ' data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"') + '><img src="img/photos/' + id + '.webp" alt="' + esc(alt || '') + '" loading="lazy"' + (D.pos && D.pos[id] ? ' style="object-position:' + D.pos[id] + '"' : '') + '></div>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function initials(n) { return n.replace(/\(.*?\)/g, '').split(/[\s/-]+/).filter(function (w) { return /^[A-Za-z]/.test(w); }).map(function (w) { return w[0].toUpperCase(); }).slice(0, 2).join(''); }
  function tname(t) { return t.label + ' ' + t.org + ' ' + t.nick; }
  function stripe() { return '<div class="stripe" aria-hidden="true"></div>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function teamOpts() { return ['Not sure yet'].concat(D.teams.map(tname)); }

  var NAV = [['teams.html', 'Teams'], ['commits.html', 'Commits'], ['players.html', 'Players'], ['camps.html', 'Showcase and camps'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About the club'], ['programs.html', 'Programs'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['newteam.html', 'Bring your team'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    var logo = '<img src="img/logo.png" alt="Carolina Elite Fastpitch" width="' + D.logo[0] + '" height="' + D.logo[1] + '">';
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Carolina Elite Fastpitch home">' + logo + '</a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sky btn--sm hd__cta" href="teams.html">Find your team</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><b></b><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top">' + logo + '<button class="hd__menu" id="menuClose">Close</button></div>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text ' + C.director + ', Director: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div>';
  }
  function footer() {
    return stripe() + '<footer class="ft"><div class="wrap"><div class="ft__in">' +
      '<img src="img/logo.png" alt="" width="' + D.logo[0] + '" height="' + D.logo[1] + '" loading="lazy">' +
      '<div class="ft__links"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a><a href="' + C.store + '" target="_blank" rel="noopener">Elite Store</a><a href="contact.html">Contact</a></div>' +
      '</div><p class="ft__note">Sample site built for Carolina Elite Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + eyebrow(crumb || 'Carolina Elite Fastpitch') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + stripe();
  }
  function commitCard(c) {
    return '<div class="cmt"><div class="cmt__i" aria-hidden="true">' + initials(c[0]) + '</div><b>' + esc(c[0]) + '</b><span>' + esc(c[2]) + '</span><i>' + (c[1] ? 'Class of ' + c[1] : '') + (c[1] && c[3] ? ' · ' : '') + esc(c[3]) + '</i></div>';
  }
  function teamRow(t) {
    var cs = t.coaches.map(function (id) { return coach(id).name; }).join(', ');
    var where = [t.st ? STN[t.st] : '', t.area && t.area !== 'National' ? t.area.replace(/, (NC|SC)$/, '') : (t.area === 'National' ? 'National team' : '')].filter(Boolean).join(' · ');
    return '<a class="trow' + (t.st === 'SC' ? ' trow--sc' : '') + '" href="team.html?t=' + t.id + '"><div class="trow__a">' + t.label.replace('8U/10U', '8/10U') + '<small>' + (t.st || 'CE') + '</small></div><div><b>' + esc(t.nick) + '</b><span>' + esc(where || t.org) + '</span>' + (cs ? '<span>Coach ' + esc(cs) + '</span>' : '') + '</div></a>';
  }
  function alumCard(a) {
    var inner = a.face ? '<img src="img/alumni/' + a.id + '.webp" alt="' + esc(a.name) + '" loading="lazy">' : '<span class="alum__i">' + initials(a.name) + '</span>';
    return '<a class="alum" href="img/alumni/' + a.full + '.webp" data-full="img/alumni/' + a.full + '.webp" aria-label="' + esc(a.name + ', ' + a.school + '. Open the graphic the club shared') + '"><div class="pic">' + inner + '</div><b>' + esc(a.name) + '</b><span><strong>' + esc(a.school) + '</strong>. ' + esc(a.note) + '</span></a>';
  }
  function bringCta() {
    return '<section class="cta"><div class="wrap">' + eyebrow('Apply today') + '<h2>Become a Carolina Elite team</h2><p>Coaches: bring your team under the banner. Tell the club about your players and staff and the front office follows up.</p><div class="btns"><a class="btn btn--ink" href="newteam.html">Team inquiry form</a><a class="btn btn--line" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  }
  function stCount(s) { return D.teams.filter(function (t) { return t.st === s; }).length; }

  var P = {};

  P.home = function () {
    var ageBtns = AGES.map(function (a) { var n = D.teams.filter(function (t) { return t.age === a; }).length; return '<a href="teams.html?age=' + a + '"><b>' + a + '</b><span>' + n + ' team' + (n === 1 ? '' : 's') + '</span></a>'; }).join('');
    return '<section class="hero"><div class="hero__pic"><img src="img/photos/' + D.heroImg + '.webp" alt="A Carolina Elite team with its Alliance Fastpitch Championship Series berth" style="object-position:' + (D.pos[D.heroImg] || '50% 30%') + '"></div>' +
      '<div class="hero__txt">' + eyebrow('Fastpitch softball · Since 2008 · ' + C.tag) + '<h1>One banner.<br><em>Both Carolinas.</em></h1>' +
      '<p class="hero__sub">45 teams from 8U to 18U across North and South Carolina, and more than 580 players sent on to college softball.</p>' +
      '<div class="btns"><a class="btn btn--sky" href="teams.html">Find your team</a><a class="btn btn--line" href="commits.html">See the commits</a></div></div>' +
      '<div class="facts hero__facts">' + D.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '<p class="facts__src">Numbers as the club states them on its own site.</p></div></section>' + stripe() +

      sec('sec--mist', '<div class="h-row"><div>' + eyebrow('Every team has a page') + '<h2>Pick an age group</h2></div><a class="lnk" href="teams.html">All 45 teams</a></div><div class="ages">' + ageBtns + '</div>' +
        '<div class="states"><a href="teams.html?st=NC">North Carolina <span>' + stCount('NC') + '</span></a><a href="teams.html?st=SC">South Carolina <span>' + stCount('SC') + '</span></a></div>') +

      sec('', '<div class="h-row"><div>' + eyebrow('#COMPETE4ELITE') + '<h2>The four pillars</h2></div></div><div class="pillars">' + D.pillars.map(function (p, i) {
        return '<div class="pillar">' + pic(p.img, '1/1', '') + '<div><h3><small>0' + (i + 1) + '</small>' + p.k + '</h3><ul>' + p.pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
      }).join('') + '</div>') +

      sec('sec--ink', '<div class="h-row"><div>' + eyebrow('Next level') + '<h2>Recent commits</h2></div><a class="lnk" href="commits.html">All ' + D.commits.length + ' on the list</a></div><div class="cgrid">' + D.commits.slice(0, 8).map(commitCard).join('') + '</div>') +

      sec('', '<div class="h-row"><div>' + eyebrow('Famous alumnae') + '<h2>Where Elite players end up</h2></div><a class="lnk" href="commits.html#alumnae">Alumnae</a></div><div class="agrid">' + D.alumnae.slice(0, 4).map(alumCard).join('') + '</div>') +

      sec('sec--mist', '<div class="h-row"><div>' + eyebrow('Showcase and camps') + '<h2>In front of college coaches</h2></div></div><div class="evgrid">' +
        '<div class="ev"><div class="ev__b"><p class="ev__k">Team event · Raleigh, NC</p><h3>Fall Classic Showcase</h3><p style="margin-top:8px">The club\'s own showcase, six years running. 45 team field, 4 game guarantee.</p><a class="lnk" href="camps.html#showcase">Showcase details</a></div></div>' +
        '<div class="ev"><div class="ev__b"><p class="ev__k">Individual · Saturday night</p><h3>Fall Classic ID Camp</h3><p style="margin-top:8px">Two hours of drills, two hours of scrimmage, with about 20 college coaches on the field.</p><a class="lnk" href="camps.html#idcamp">Camp details and sign up</a></div></div>' +
        '<div class="ev"><div class="ev__b"><p class="ev__k">Carolina Elite players only</p><h3>College / Elite camps</h3><p style="margin-top:8px">Small camps on college campuses, capped at 30 players, 8th grade and up.</p><a class="lnk" href="camps.html#college">College camps</a></div></div>' +
        '</div>') +

      sec('', '<div class="bio"><div>' + (D.davePhoto ? pic(D.davePhoto, '4/5', 'Dave Maddaluna') : '<div class="mono" style="width:96px;height:96px;font-size:44px">DM</div>') + '</div><div>' + eyebrow('From the director') + '<h2>Dave Maddaluna</h2><p class="lead" style="margin-top:12px">' + D.dave.bio[3] + '</p><p>' + D.dave.bio[1] + '</p><div class="btns"><a class="btn btn--ink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line" href="about.html">About the club</a></div></div></div>') +

      sec('sec--mist', '<div class="h-row"><div>' + eyebrow('Photos') + '<h2>On the field</h2></div><a class="lnk" href="photos.html">All photos</a></div><div class="strip">' + D.gallery.slice(0, 4).map(function (g) { return pic(g[0], '4/3', g[1]); }).join('') + '</div>') +
      bringCta();
  };

  P.teams = function () {
    return hero('Teams', 'All 45 teams on the club list. Every one has its own page with coach, area and a roster spot.', 'Carolina Elite Fastpitch · 8U to 18U') +
      sec('', '<div class="filters"><div class="chips" id="fAge" role="group" aria-label="Age group"><button class="chip" data-v="" aria-pressed="true">All ages</button>' + AGES.map(function (a) { return '<button class="chip" data-v="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div>' +
        '<div class="chips" id="fSt" role="group" aria-label="State"><button class="chip" data-v="" aria-pressed="true">Both states</button><button class="chip" data-v="NC" aria-pressed="false">North Carolina<small>' + stCount('NC') + '</small></button><button class="chip" data-v="SC" aria-pressed="false">South Carolina<small>' + stCount('SC') + '</small></button></div>' +
        '<input class="search" id="fQ" type="search" placeholder="Search a coach, town or team name" aria-label="Search teams"><p class="count" id="fCount"></p></div><div id="tOut"></div>' +
        '<p class="note" style="margin-top:22px">Team names, states and areas are as the club lists them. Where the club lists no area, none is shown.</p>') + bringCta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0];
    document.title = tname(t) + ' | Carolina Elite Fastpitch';
    var cs = t.coaches.map(coach);
    var cm = t.ck ? D.commits.filter(function (c) { return c[3].indexOf(t.ck) > -1; }) : [];
    var sib = D.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; });
    var L = t.links, social = [['fb', 'Facebook'], ['ig', 'Instagram'], ['x', 'X'], ['la', 'LeagueApps team page']].filter(function (s) { return L[s[0]]; }).map(function (s) { return '<a href="' + L[s[0]] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join('');
    var res = (D.results[t.id] || []).map(function (r) { return '<div class="card" style="margin-bottom:26px;border-top:5px solid var(--gar)">' + eyebrow(longDate(r.d) + ' · ' + r.where) + '<h2>' + r.place + '</h2><p style="margin:8px 0 0"><strong>' + r.ev + '</strong>. Record ' + r.rec + '.</p><ul class="kv">' + r.games.map(function (g) { return '<li><b>' + g[0] + '</b><span>' + esc(g[1]) + '</span></li>'; }).join('') + '</ul><p class="note" style="margin:0">Scores from the ' + r.src + '. Results shown are highlights.</p></div>'; }).join('');
    var ghost = ''; for (var i = 0; i < 5; i++) ghost += '<tr class="ghost"><td>00</td><td><i style="width:' + (90 + i * 17 % 60) + 'px"></i></td><td><i style="width:46px"></i></td><td><i style="width:40px"></i></td></tr>';
    return '<section class="thero"><div class="wrap"><p class="crumb"><a href="teams.html">Teams</a> / <a href="teams.html?age=' + t.age + '">' + t.age + '</a></p><div class="thero__in"><div class="thero__top"><div class="thero__age">' + t.label.replace('8U/10U', '8/10U') + '</div><p class="thero__org">' + t.org + '<br>Fastpitch</p></div><h1>' + esc(t.nick).replace(/\//g, '/<wbr>') + '</h1>' +
      '<div class="meta">' + (t.st ? '<span>' + STN[t.st] + '</span>' : '') + (t.area ? '<span>' + (t.area === 'National' ? 'National team' : 'Area: ' + esc(t.area)) + '</span>' : '') + social + '</div></div></div></section>' + stripe() +
      sec('', '<div class="cols"><div>' +
        res +
        '<div class="card" style="margin-bottom:26px"><h3>Coaching staff</h3>' + (cs.length ? cs.map(function (c) { return '<div class="coach"><div class="mono">' + initials(c.name) + '</div><div><b>' + esc(c.name) + '</b>' + (c.title ? '<span>' + esc(c.title) + '</span>' : '') + (c.phone ? '<a href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + '</div></div>'; }).join('') : '<p class="note" style="margin:10px 0 0">The club site does not name a coach for this team. Ask the front office: <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>') + '</div>' +
        '<h2 style="margin-bottom:14px">Roster</h2><div class="empty">The club has not published this roster, so no player names are shown. On the live site each coach adds players here from a phone: number, name, positions and grad year.</div>' +
        '<table class="rtable"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Grad</th></tr></thead><tbody>' + ghost + '</tbody></table>' +
        (cm.length ? '<h2 style="margin:34px 0 6px">College commits</h2><p class="note" style="margin-bottom:14px">Players the club lists as committing from CE ' + esc(t.ck) + ' teams.</p><div class="cgrid">' + cm.map(commitCard).join('') + '</div>' : '') +
        '</div><div>' +
        '<div class="card"><h3>Ask about this team</h3><form class="form" data-sample="Your note for ' + esc(tname(t)) + ' would go to the coach." style="margin-top:12px">' + field('aName', 'Parent name', 'text', 'required') + field('aPhone', 'Phone', 'tel') + field('aGrad', 'Player grad year', 'text', 'inputmode="numeric"') + '<button class="btn btn--ink" type="submit">Send to the coach</button>' + formNote() + '</form></div>' +
        '</div></div>') +
      (sib.length ? sec('sec--mist', '<div class="h-row"><h2>More ' + t.age + ' teams</h2><a class="lnk" href="teams.html?age=' + t.age + '">All ' + t.age + '</a></div><div class="tlist">' + sib.slice(0, 6).map(teamRow).join('') + '</div>') : '');
  };

  P.commits = function () {
    var yrs = ['2028', '2027', '2026'];
    var cols = {}; D.commits.forEach(function (c) { cols[c[2]] = 1; });
    return hero('Our commits', 'Since 2008 more than 580 players from the organization have earned the chance to be a student athlete in college. Below is the club\'s current list, newest classes first.', 'Next level') +
      sec('', '<div class="filters"><div class="chips" id="cYr" role="group" aria-label="Class"><button class="chip" data-v="" aria-pressed="true">All classes</button>' + yrs.map(function (y) { return '<button class="chip" data-v="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div><input class="search" id="cQ" type="search" placeholder="Search a player, college or team" aria-label="Search commits"><p class="count" id="cCount"></p></div><div class="cgrid" id="cOut"></div>' +
        '<p class="note" style="margin-top:18px">' + D.commits.length + ' players at ' + Object.keys(cols).length + ' colleges, as listed on the club\'s commit page. D1, D2, D3, NAIA and JuCo. Committed or verballed.</p>') +
      sec('sec--ink', '<div class="h-row"><div>' + eyebrow('Famous alumnae') + '<h2>Award winners and big leaguers</h2></div></div><div class="agrid">' + D.alumnae.map(alumCard).join('') + '</div>' +
        '<h3 style="margin:34px 0 4px">Professional softball players</h3><ul class="kv">' + D.pros.map(function (p) { return '<li><b style="color:#fff;font-size:15px;letter-spacing:.02em;text-transform:none">' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul><p class="note" style="margin-top:12px">Tap an alumna card above to open the graphic the club shared.</p>', 'alumnae') + bringCta();
  };

  P.players = function () {
    var S = D.samplePlayer;
    return hero('Players', 'For college coaches. Committed players by class, as the club lists them, and the profile every uncommitted player would get.', 'Recruiting board') +
      sec('', '<div class="h-row"><div>' + eyebrow('Uncommitted') + '<h2>Player profiles</h2></div></div><div class="empty">The club has not published rosters, so there is one example profile here and no real uncommitted players. On the live site each high school age player gets a page like this one.</div>' +
        '<a class="trow" href="player.html" style="max-width:520px"><div class="trow__a">' + S.num + '<small>' + S.grad + '</small></div><div><b>' + S.name + ' ' + smp() + '</b><span>' + S.pos + ' · Class of ' + S.grad + '</span><span>Open the example recruiting page</span></div></a>') +
      sec('sec--mist', '<div class="h-row"><div>' + eyebrow('Committed') + '<h2>By class</h2></div><a class="lnk" href="commits.html">Search all commits</a></div>' + ['2028', '2027', '2026'].map(function (y) {
        var list = D.commits.filter(function (c) { return c[1] === y; });
        return '<div class="agehd"><h2>' + y + '</h2><span>' + list.length + ' committed</span></div><table class="rtable" style="background:#fff"><thead><tr><th style="width:auto">Player</th><th>College</th><th>Team</th></tr></thead><tbody>' + list.map(function (c) { return '<tr><td style="font:700 16px var(--body);color:inherit;width:auto">' + esc(c[0]) + '</td><td>' + esc(c[2]) + '</td><td class="note">' + esc(c[3]) + '</td></tr>'; }).join('') + '</tbody></table>';
      }).join('')) +
      sec('sec--ink', eyebrow('College coaches') + '<h2>Ask about a player</h2><form class="form" data-sample="Your request would go to the club recruiting coordinator." style="margin-top:18px;max-width:720px"><div class="fgrid">' + field('rName', 'Your name', 'text', 'required') + field('rSchool', 'College') + field('rEmail', 'Email', 'email') + select('rClass', 'Class you are recruiting', ['2027', '2028', '2029', '2030']) + '</div>' + area('rNote', 'Positions or players you want to see') + '<button class="btn btn--sky" type="submit">Send request</button>' + formNote() + '</form>');
  };

  P.player = function () {
    var S = D.samplePlayer;
    return '<section class="ph"><div class="wrap"><p class="crumb"><a href="players.html">Players</a> / Example profile</p><h1>' + S.name + '</h1><p class="ph__sub">' + smp('Sample profile') + ' Everything on this page is made up to show the layout. No real player is shown.</p></div></section>' + stripe() +
      sec('', '<div class="prof"><div class="prof__card"><div class="prof__num">' + S.num + '</div><h2>' + S.name + '</h2><p style="color:#c4d1dc;margin:6px 0 0">' + S.pos + ' · Class of ' + S.grad + ' · Bats / throws ' + S.bt + '</p><p style="color:#c4d1dc;margin:2px 0 0">' + S.team + '</p><div class="stats">' + S.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div><p class="note" style="margin:10px 0 0;color:#93a6b6">Sample measurables.</p></div>' +
        '<div><h2>What a profile holds</h2><ul class="kv"><li><b>Basics</b><span>Number, positions, grad year, bats and throws, club team and coach.</span></li><li><b>Measurables</b><span>Entered by the coach after a testing day, with the date.</span></li><li><b>Schedule</b><span>Where the team plays next, so a college coach can plan a trip.</span></li><li><b>Video</b><span>Links out to the family\'s own skills video. Nothing plays on its own.</span></li><li><b>Contact</b><span>Goes through the club coach. No player phone, email or address is shown.</span></li></ul>' +
        '<div class="card"><h3>Contact the coach about this player</h3><form class="form" data-sample="Your note would go to the team coach and the club recruiting coordinator." style="margin-top:12px">' + field('pName', 'Your name', 'text', 'required') + field('pSchool', 'College') + field('pEmail', 'Email', 'email') + '<button class="btn btn--ink" type="submit">Send</button>' + formNote() + '</form></div></div></div>');
  };

  P.camps = function () {
    var E = D.events, S = E.showcase, I = E.idcamp;
    function kv(rows) { return '<ul class="kv">' + rows.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul>'; }
    return hero('Showcase and camps', 'Three ways the club puts players in front of college coaches: its own fall showcase, the ID camp that runs with it, and small college camps for Carolina Elite players only.', 'Exposure') +
      sec('', '<div class="cols"><div>' + pic('stadium', '16/9', 'Carolina Elite team photo in a college stadium') + '<div style="height:20px"></div>' + eyebrow('Team event · ' + S.where) + '<h2>Fall Classic Showcase</h2><p class="lead" style="margin-top:10px">The ' + S.edition + ' Fall Classic was set for October 24 and 25, 2026 in Raleigh. Details below are the club\'s 2026 posting.</p>' + kv(S.rows) + '<h3 style="margin-top:22px">Refund policy</h3>' + kv(S.refund) +
        '<h3 style="margin-top:22px">2026 registered teams</h3><p class="note">' + S.teams.length + ' teams on the club\'s list. Carolina Elite teams in garnet.</p><ol class="cols2">' + S.teams.map(function (t) { return '<li' + (/^Carolina Elite/.test(t) ? ' class="ce"' : '') + '>' + esc(t) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="card"><h3>Hold a spot for 2027</h3><p class="note" style="margin:6px 0 12px">2027 dates and fee are not posted yet. The 2026 team fee was $1,295.</p><form class="form" data-sample="Your team would be added to the 2027 Fall Classic interest list.">' + field('sTeam', 'Team name', 'text', 'required') + select('sAge', 'Age group', ['18U', '16U', '14U']) + field('sCoach', 'Head coach') + field('sPhone', 'Coach phone', 'tel') + field('sEmail', 'Coach email', 'email') + '<button class="btn btn--ink" type="submit">Hold our spot</button>' + formNote() + '</form></div></div>', 'showcase') +

      sec('sec--ink', '<div class="cols"><div>' + eyebrow('Individual camp · Saturday night of the Fall Classic') + '<h2>Fall Classic ID Camp</h2><p class="lead" style="margin-top:10px">' + I.how + '</p>' + kv([['When', I.time + ' (October 24 in 2026)'], ['Fee', '$' + I.fee + '. Full payment with registration'], ['Refunds', I.refund]]) +
        '<h3 style="margin-top:22px">College coaches confirmed for 2026</h3><ul class="kv">' + I.coaches.map(function (c) { return '<li><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + '</span></li>'; }).join('') + '</ul>' +
        '<h3 style="margin-top:22px">Colleges at the 2025 camp</h3><ul class="tags">' + I.past.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="card" id="signup"><h3>Camp sign up</h3><p class="note" style="margin:6px 0 14px">Pick a grade, a position and the camps you want. The total adds up as you tap.</p><form class="form" id="campForm">' +
        '<fieldset class="fld" style="border:0;padding:0;margin:0"><legend>Grade this school year</legend><div class="opts">' + ['8th', '9th', '10th', '11th', '12th'].map(function (g, i) { return '<label class="opt"><input type="radio" name="grade" value="' + g + '"' + (i === 1 ? ' checked' : '') + '><span>' + g + ' grade</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset class="fld" style="border:0;padding:0;margin:0"><legend>Primary position</legend><div class="opts">' + E.positions.map(function (p, i) { return '<label class="opt"><input type="radio" name="pos" value="' + p + '"' + (i === 0 ? ' checked' : '') + '><span>' + p + '</span></label>'; }).join('') + '</div></fieldset>' +
        '<fieldset class="fld" style="border:0;padding:0;margin:0"><legend>Camps</legend><div class="sess">' +
        '<label class="opt"><input type="checkbox" name="camp" value="Fall Classic ID Camp" data-fee="' + I.fee + '" checked><span>Fall Classic ID Camp<em>$' + I.fee + '</em><small>Open to all. 2027 date not posted yet</small></span></label>' +
        E.college.map(function (c) { return '<label class="opt"><input type="checkbox" name="camp" value="' + esc(c.school) + ' camp" data-fee="' + c.fee + '" data-ce="1"><span>' + esc(c.school) + '<em>$' + c.fee + '</em><small>Carolina Elite players only. 2027 date not posted yet</small></span></label>'; }).join('') + '</div></fieldset>' +
        '<div class="total"><span>Total</span><b id="campTotal">$0</b></div>' +
        '<div class="fgrid">' + field('cPlayer', 'Player name', 'text', 'required') + field('cGrad', 'Grad year', 'text', 'inputmode="numeric"') + '</div>' + select('cTeam', 'Current team', ['Not a Carolina Elite player'].concat(D.teams.filter(function (t) { return +t.age.replace('U', '') >= 14; }).map(tname))) +
        '<div class="fgrid">' + field('cParent', 'Parent name', 'text', 'required') + field('cPhone', 'Parent phone', 'tel') + '</div>' + field('cEmail', 'Parent email', 'email') +
        '<button class="btn btn--sky" type="submit">Review and sign up</button><p class="form__note">Sample form. No card fields. Nothing you type here is sent or saved anywhere.</p></form></div></div>', 'idcamp') +

      sec('', eyebrow('Only for Carolina Elite players') + '<h2>College / Elite camps</h2><p class="lead" style="margin-top:10px">One day camps on a college campus, run with that school\'s staff. Each is capped at 30 players, with positions capped at 6 each (P, C, MIF, corners, OF) so the day ends in a scrimmage. 8th grade and up.</p><div style="max-width:820px;margin-top:16px">' + pic('campfield', '16/9', 'Players working out on a college field at a camp') + '</div><div class="evgrid" style="margin-top:18px">' + E.college.map(function (c) {
        return '<div class="ev"><div class="ev__b"><p class="ev__k">Last held ' + c.held + '</p><h3>' + esc(c.school) + '</h3><ul class="kv"><li><b>Time</b><span>' + c.time + '</span></li><li><b>Who</b><span>Carolina Elite players only, 8th grade and up</span></li><li><b>Cap</b><span>30 players, 6 per position</span></li><li><b>Cost</b><span>$' + c.fee + '</span></li></ul><a class="lnk" href="#signup">Add to my sign up</a></div></div>';
      }).join('') + '</div><p class="note" style="margin-top:14px">Dates and prices are from the club\'s 2025 camp page, the latest it has posted. 2027 dates are not posted yet.</p>', 'college');
  };

  P.schedule = function () {
    var S = D.events.showcase;
    return hero('Schedule and results', 'Club events first. Each team keeps its own tournament calendar on its team page.', 'Calendar') +
      sec('', '<div class="h-row"><div>' + eyebrow('Club events') + '<h2>Fall 2026</h2></div></div><div class="sch">' +
        '<div class="sch__r">' + tile('2026-10-24') + '<div><h3>Fall Classic Showcase, day one</h3><p>Raleigh, NC. 6th annual. 41 teams on the registered list, 12 of them Carolina Elite.</p></div></div>' +
        '<div class="sch__r">' + tile('2026-10-24') + '<div><h3>Fall Classic ID Camp</h3><p>5:00 PM to 9:30 PM. 18 colleges confirmed, from Duke and UNC to Pitt CC.</p></div></div>' +
        '<div class="sch__r">' + tile('2026-10-25') + '<div><h3>Fall Classic Showcase, day two</h3><p>Raleigh, NC. <a href="camps.html#showcase">Team list and details</a></p></div></div></div>') +
      sec('sec--mist', '<div class="h-row"><div>' + eyebrow('Highlights') + '<h2>Hardware</h2></div></div><p class="lead">Results shown are highlights the club has shared in photos, not a full record.</p><div class="evgrid" style="margin-top:16px">' + D.hardware.map(function (h) { return '<div class="ev">' + pic(h[0], h[3] || '4/3', h[1]) + '<div class="ev__b"><h3>' + h[1] + '</h3><p class="note" style="margin:6px 0 0">' + h[2] + '</p></div></div>'; }).join('') + '</div>' +
        '<h3 style="margin-top:28px">Titles and berths the club lists</h3><p style="margin-top:8px">' + D.about.excellence + '</p><ul class="tags">' + D.about.sanctions.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>') +
      sec('', '<div class="h-row"><div>' + eyebrow('What a season calendar looks like') + '<h2>2027 ' + smp('Sample dates') + '</h2></div></div><div class="sch">' + D.sampleSchedule.map(function (r) { return '<div class="sch__r">' + tile(r[0]) + '<div><h3>' + r[1] + '</h3><p>' + r[2] + ' ' + smp() + '</p></div></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">The 2027 dates above are made up to show the layout. The club has not posted a 2027 calendar.</p>');
  };

  P.tryouts = function () {
    return hero('Tryouts', 'Carolina Elite teams run their own tryouts and private workouts by age and area. Tell the club who your player is and the right coach reaches out.', 'Join a team') +
      sec('', '<div class="cols"><div>' + pic('greyhuddle', '16/9', 'Carolina Elite team huddle') + '<h2 style="margin-top:22px">How it works</h2><ul class="kv"><li><b>1. Find</b><span>Use the <a href="teams.html">team finder</a> to see the teams in your age group and state.</span></li><li><b>2. Ask</b><span>Fill out the form. It goes to the coaches for that age group and to the front office.</span></li><li><b>3. Work out</b><span>A coach sets up a tryout or invites your player to a practice.</span></li></ul>' +
        '<div class="empty" style="margin-top:16px">The club site does not post tryout dates. On the live site each coach posts dates here and they show on the team page too.</div>' +
        '<h3 style="margin-top:22px">Teams by age</h3><div class="ages" style="margin-top:10px">' + AGES.map(function (a) { var n = D.teams.filter(function (t) { return t.age === a; }).length; return '<a href="teams.html?age=' + a + '"><b>' + a + '</b><span>' + n + ' team' + (n === 1 ? '' : 's') + '</span></a>'; }).join('') + '</div></div>' +
        '<div class="card"><h3>Tryout request</h3><form class="form" data-sample="Your tryout request would go to the coaches for that age group." style="margin-top:12px">' + field('tPlayer', 'Player name', 'text', 'required') + '<div class="fgrid">' + select('tAge', 'Age group', AGES.slice().reverse()) + select('tSt', 'State', ['North Carolina', 'South Carolina']) + '</div>' + field('tPos', 'Positions') + field('tGrad', 'Grad year', 'text', 'inputmode="numeric"') + select('tTeam', 'Team you are interested in', teamOpts()) + field('tParent', 'Parent name', 'text', 'required') + field('tPhone', 'Parent phone', 'tel') + field('tEmail', 'Parent email', 'email') + '<button class="btn btn--ink" type="submit">Request a tryout</button>' + formNote() + '</form></div></div>') + bringCta();
  };

  P.register = function () {
    return hero('Register', 'For players who have been offered a roster spot. Pick the team, fill in the player and parent, done.', 'Season registration') +
      sec('', '<div class="cols"><div class="card"><h3>Player registration ' + smp('Sample') + '</h3><form class="form" data-sample="Your registration would go to the team coach and the club front office." style="margin-top:12px">' + select('gTeam', 'Team', D.teams.map(tname)) + '<div class="fgrid">' + field('gFirst', 'Player first name', 'text', 'required') + field('gLast', 'Player last name', 'text', 'required') + field('gDob', 'Date of birth', 'date') + field('gGrad', 'Grad year', 'text', 'inputmode="numeric"') + field('gNum', 'Jersey number wanted', 'text', 'inputmode="numeric"') + select('gSize', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="fgrid">' + field('gParent', 'Parent name', 'text', 'required') + field('gPhone', 'Parent phone', 'tel') + '</div>' + field('gEmail', 'Parent email', 'email') + '<label style="display:flex;gap:10px;align-items:flex-start;font-size:15px"><input type="checkbox" required style="width:22px;height:22px;flex:none"> I have read the club code of conduct.</label><button class="btn btn--ink" type="submit">Submit registration</button><p class="form__note">Sample form. No card fields and no payment. Nothing you type here is sent or saved anywhere.</p></form></div>' +
        '<div><h2>Good to know</h2><ul class="kv"><li><b>Payments</b><span>The club takes payments through its own payment portal. This sample takes none.</span></li><li><b>Uniforms</b><span>Team gear comes through the <a href="' + C.store + '" target="_blank" rel="noopener">Elite Store</a>.</span></li><li><b>Fees</b><span>Each team sets its own budget. Ask your coach.</span></li><li><b>Questions</b><span>' + C.director + ', Director: <a href="' + tel(C.phone) + '">' + C.phone + '</a></span></li></ul></div></div>');
  };

  function staffCard(c) {
    var tl = c.teams.map(function (id) { var t = team(id); return '<a href="team.html?t=' + id + '">' + esc(t.label + ' ' + t.nick) + '</a>'; }).join('');
    return '<div class="stf" data-ages="' + c.ages.join(' ') + '" id="' + c.id + '"><div class="mono">' + initials(c.name) + '</div><div><b>' + esc(c.name) + '</b>' + (c.title ? '<span>' + esc(c.title) + '</span>' : '') + (c.ages.length ? '<span>' + c.ages.join(', ') + '</span>' : '') + '<div class="stf__l">' + tl + (c.phone ? '<a href="' + tel(c.phone) + '">' + c.phone + '</a>' : '') + '</div></div></div>';
  }
  P.coaches = function () {
    var cs = D.coaches.filter(function (c) { return c.id !== 'kama-norton'; });
    return hero('Coaches', 'The coaches behind 45 teams, with the age groups and phone numbers the club lists. Tap a team to open its page.', 'Meet the staff') +
      sec('', '<div class="filters"><div class="chips" id="sAge" role="group" aria-label="Age group"><button class="chip" data-v="" aria-pressed="true">All coaches</button>' + AGES.map(function (a) { return '<button class="chip" data-v="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div><p class="count" id="sCount"></p></div><div class="sgrid" id="sOut">' + cs.map(staffCard).join('') + '</div><p class="note" style="margin-top:18px">Names, age groups and phone numbers are as listed on the club\'s coaches page. A coach is linked to a team only where the team carries the coach\'s name or the club\'s listing ties them together.</p>') +
      sec('sec--mist', '<div class="h-row"><h2>Front office</h2><a class="lnk" href="about.html#office">Director and board</a></div><p class="lead">Led by ' + C.director + ', with a board of seven and a Director of Team and Player Development.</p><div style="max-width:760px;margin-top:16px">' + pic('staffroom', '4/3', 'Carolina Elite coaches together at a meeting') + '<p class="note" style="margin-top:8px">Carolina Elite coaches. Photo from the club site.</p></div>');
  };

  P.about = function () {
    var A = D.about, board = D.coaches.filter(function (c) { return c.cats.indexOf('board') > -1; });
    return hero('About the club', A.legacy, 'Our legacy · Since 2008') +
      sec('', '<div class="cols"><div>' + eyebrow('Unity and growth') + '<h2>One club since 2025</h2><p class="lead" style="margin-top:12px">' + A.unity + '</p>' + eyebrow('On and off the field') + '<h2>Excellence</h2><p style="margin-top:12px">' + A.excellence + '</p><p>' + A.mission + '</p></div><div>' + pic(D.aboutImg, '4/3', 'Carolina Elite players') + '<div class="card" style="margin-top:14px"><h3>Reputation</h3><p style="margin:8px 0 0;font-size:16px">' + A.reputation + '</p></div></div></div>') +
      sec('sec--mist', '<div class="bio"><div>' + (D.davePhoto ? pic(D.davePhoto, '4/5', 'Dave Maddaluna') : '<div class="mono" style="width:110px;height:110px;font-size:50px">DM</div>') + '</div><div>' + eyebrow('Director') + '<h2>Dave Maddaluna</h2><ul class="tags" style="margin:12px 0 14px">' + D.dave.creds.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' + D.dave.bio.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<a class="btn btn--ink" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div>', 'office') +
      sec('', '<div class="h-row"><h2>Board of directors</h2></div><div class="sgrid">' + board.map(staffCard).join('') + '</div>' +
        '<div class="bio" style="margin-top:34px"><div>' + (D.kamaPhoto ? pic(D.kamaPhoto, '4/5', 'Kama Norton') : '<div class="mono" style="width:110px;height:110px;font-size:50px">KN</div>') + '</div><div>' + eyebrow('Staff and advisory board') + '<h2>Kama Norton</h2><p class="note">Director of Team and Player Development</p><p style="margin-top:10px">' + D.kama + '</p></div></div>') +
      sec('sec--mist', eyebrow('Sponsors and partners') + '<h2>Become a partner</h2><p class="lead" style="margin-top:10px">Carolina Elite teams up with companies that help offset costs for its teams and provide quality products and equipment to players, coaches and their families.</p><div class="btns"><a class="btn btn--ink" href="contact.html">Ask about sponsoring</a><a class="btn btn--line" href="' + C.store + '" target="_blank" rel="noopener">Elite Store</a></div>') + bringCta();
  };

  P.programs = function () {
    var S = D.sisters;
    function ul(a) { return '<ul style="padding-left:20px;margin:10px 0 0">' + a.map(function (x) { return '<li style="margin-bottom:6px">' + esc(x) + '</li>'; }).join('') + '</ul>'; }
    return hero('Programs', 'What a Carolina Elite player gets beyond her own team.', 'Development') +
      sec('', '<div class="cols"><div>' + eyebrow('Big Sis / Lil Sis') + '<h2>Sisters across age groups</h2><p class="lead" style="margin-top:10px">Older players are matched with younger ones for the season.</p><h3 style="margin-top:18px">Program goals</h3>' + ul(S.goals) + '<h3 style="margin-top:22px">What sisters do</h3>' + ul(S.reqs) + '</div><div>' + pic(D.sisImg, '1/1', 'Young Carolina Elite players in a huddle at an indoor workout') + '<div class="card" style="margin-top:14px"><h3>Become a sister</h3><form class="form" data-sample="You would be matched with a Big or Lil Sister." style="margin-top:12px">' + field('bName', 'Player name', 'text', 'required') + select('bRole', 'I want to be a', ['Big Sis', 'Lil Sis']) + select('bTeam', 'Team', D.teams.map(tname)) + field('bParent', 'Parent phone', 'tel') + '<button class="btn btn--ink" type="submit">Match me</button>' + formNote() + '</form></div></div></div>', 'sisters') +
      sec('sec--ink', '<div class="evgrid"><div>' + eyebrow('Elite University') + '<h2>Training and recruiting tools</h2><p class="lead" style="margin-top:10px">The club\'s resource for training, development and recruitment preparation: tools for players and coaches, from skills work to the recruiting process.</p></div><div>' + eyebrow('Coaches Corner') + '<h2>For the staff</h2><p class="lead" style="margin-top:10px">Training support, strategy and team management resources for Carolina Elite coaches. Password protected on the club site.</p></div></div>') +
      sec('', eyebrow('Gear') + '<h2>Elite Store</h2><p class="lead" style="margin-top:10px">Team uniforms and fan gear run through the club store.</p><a class="btn btn--ink" href="' + C.store + '" target="_blank" rel="noopener">Open the Elite Store</a>');
  };

  P.newteam = function () {
    return hero('Bring your team', 'Ready to join the Carolina Elite family? The organization develops softball players from 8U to 18U with the goal of playing in college. Tell the club about your team.', 'New team request') +
      sec('sec--ink', '<form class="form" data-sample="Your team request would go to the Carolina Elite front office." style="max-width:760px"><div class="fgrid">' + field('nName', 'Your name', 'text', 'required') + field('nPhone', 'Phone number', 'tel') + field('nEmail', 'Email address', 'email', 'required') + field('nTeam', 'Current team name') + field('nLoc', 'Current team location') + field('nNum', 'Number of players', 'text', 'inputmode="numeric"') + '</div>' + select('nAge', 'Age group', AGES.slice().reverse()) + area('nCoach', 'Tell us about the coaches: years of experience and so on') + '<button class="btn btn--sky" type="submit">Send team request</button>' + formNote() + '</form>') +
      sec('', '<h2>Why teams join</h2><div class="pillars" style="margin-top:18px">' + D.pillars.map(function (p, i) { return '<div class="pillar" style="grid-template-columns:1fr"><div><h3><small>0' + (i + 1) + '</small>' + p.k + '</h3><ul>' + p.pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>'; }).join('') + '</div>');
  };

  P.photos = function () {
    return hero('Photos', 'From the club\'s own site. Tap any photo to open it.', 'On the field') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return pic(g[0], g[2] + '/' + g[3], g[1]); }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'Commitments, events and club updates.', 'Stay informed') +
      sec('sec--mist', '<div class="news">' + D.news.map(function (n) { return '<article class="nw"><time datetime="' + n.d + '">' + longDate(n.d) + '</time><h3>' + esc(n.t) + '</h3><p>' + esc(n.p) + '</p></article>'; }).join('') + '</div><p class="note" style="margin-top:16px">Commit items carry the date the club added the player to its commit list.</p>') +
      sec('', '<div class="h-row"><h2>In the news</h2><a class="lnk" href="commits.html#alumnae">Alumnae</a></div><div class="agrid">' + D.alumnae.map(alumCard).join('') + '</div>');
  };

  P.contact = function () {
    return hero('Contact', 'Questions about a team, a tryout or the club. Call, text or send a note.', 'Get in touch') +
      sec('', '<div class="cols"><div class="card"><h3>Drop a line</h3><form class="form" data-sample="Your message would go to the Carolina Elite front office." style="margin-top:12px">' + field('mName', 'Name', 'text', 'required') + field('mPhone', 'Phone number', 'tel') + field('mEmail', 'Email address', 'email', 'required') + select('mAbout', 'About', ['A team or tryout', 'Showcase or camps', 'Bringing a team to Carolina Elite', 'Sponsoring', 'Something else']) + area('mMsg', 'Message') + '<button class="btn btn--ink" type="submit">Send message</button>' + formNote() + '</form></div>' +
        '<div><h2>Front office</h2><ul class="kv"><li><b>Director</b><span>' + C.director + '</span></li><li><b>Phone</b><span><a href="' + tel(C.phone) + '">' + C.phone + '</a></span></li><li><b>Email</b><span><a href="mailto:' + C.email + '">' + C.email + '</a></span></li><li><b>Instagram</b><span><a href="' + C.ig + '" target="_blank" rel="noopener">@carolinaeliteorg</a></span></li><li><b>Facebook</b><span><a href="' + C.fb + '" target="_blank" rel="noopener">@CarolinaEliteOrg</a></span></li><li><b>X</b><span><a href="' + C.x + '" target="_blank" rel="noopener">@CarEliteNCorg</a></span></li></ul><div class="btns"><a class="btn btn--sky" href="' + tel(C.phone) + '">Call</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text</a></div><p class="note" style="margin-top:14px">Looking for one coach? Every coach is on the <a href="coaches.html">coaches page</a> with the number the club lists.</p></div></div>');
  };

  /* draw */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><div class="lb__bar"><button id="lbPrev">Prev</button><button id="lbNext">Next</button><button id="lbClose">Close</button></div><div class="lb__stage"><img id="lbImg" alt=""></div></div>';

  /* menu */
  var sheet = document.getElementById('sheet'), mb = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; mb.setAttribute('aria-expanded', open); document.documentElement.classList.toggle('noscroll', open); }
  mb.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });

  /* chips helper */
  function chips(id, cb) {
    var box = document.getElementById(id); if (!box) return function () { return ''; };
    var val = '';
    function set(v) { val = v; Array.prototype.forEach.call(box.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v); }); }
    box.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; set(b.getAttribute('data-v')); cb(); });
    return { get: function () { return val; }, set: set };
  }

  if (page === 'teams') {
    var out = document.getElementById('tOut'), q = document.getElementById('fQ'), cnt = document.getElementById('fCount');
    var fa = chips('fAge', draw), fs = chips('fSt', draw);
    if (qs('age')) fa.set(qs('age')); if (qs('st')) fs.set(qs('st'));
    function draw() {
      var a = fa.get(), s = fs.get(), k = q.value.trim().toLowerCase();
      var list = D.teams.filter(function (t) {
        if (a && t.age !== a && !(a === '10U' && t.label === '8U/10U')) return false;
        if (s && t.st !== s) return false;
        if (k) { var hay = (tname(t) + ' ' + t.area + ' ' + (STN[t.st] || '') + ' ' + t.coaches.map(function (id) { return coach(id).name; }).join(' ')).toLowerCase(); if (hay.indexOf(k) < 0) return false; }
        return true;
      });
      cnt.textContent = list.length + ' of ' + D.teams.length + ' teams';
      out.innerHTML = list.length ? AGES.map(function (g) { var l = list.filter(function (t) { return t.age === g; }); return l.length ? '<div class="agehd"><h2>' + g + '</h2><span>' + l.length + ' team' + (l.length === 1 ? '' : 's') + '</span></div><div class="tlist">' + l.map(teamRow).join('') + '</div>' : ''; }).join('') : '<div class="empty">No team matches that. Clear the search or pick another age group.</div>';
    }
    q.addEventListener('input', draw); draw();
  }
  if (page === 'commits') {
    var co = document.getElementById('cOut'), cq = document.getElementById('cQ'), cc = document.getElementById('cCount');
    var cy = chips('cYr', cdraw);
    function cdraw() {
      var y = cy.get(), k = cq.value.trim().toLowerCase();
      var list = D.commits.filter(function (c) { return (!y || c[1] === y) && (!k || c.join(' ').toLowerCase().indexOf(k) > -1); });
      cc.textContent = list.length + ' of ' + D.commits.length + ' commits';
      co.innerHTML = list.map(commitCard).join('') || '<div class="empty" style="grid-column:1/-1">No commit matches that search.</div>';
    }
    cq.addEventListener('input', cdraw); cdraw();
  }
  if (page === 'coaches') {
    var so = document.getElementById('sOut'), sc = document.getElementById('sCount');
    var sa = chips('sAge', sdraw);
    function sdraw() { var a = sa.get(), n = 0; Array.prototype.forEach.call(so.children, function (el) { var ok = !a || (' ' + el.getAttribute('data-ages') + ' ').indexOf(' ' + a + ' ') > -1; el.hidden = !ok; if (ok) n++; }); sc.textContent = n + ' coaches'; }
    sdraw();
  }

  /* camp sign up: running total, then a review step. Sends nothing. */
  var cf = document.getElementById('campForm');
  if (cf) {
    var tot = document.getElementById('campTotal');
    var sum = function () { var t = 0; Array.prototype.forEach.call(cf.querySelectorAll('input[name=camp]:checked'), function (i) { t += +i.getAttribute('data-fee'); }); tot.textContent = '$' + t; return t; };
    cf.addEventListener('change', sum); sum();
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var picks = Array.prototype.map.call(cf.querySelectorAll('input[name=camp]:checked'), function (i) { return i.value; });
      if (!picks.length) { alert('Pick at least one camp.'); return; }
      var g = cf.querySelector('input[name=grade]:checked').value, p = cf.querySelector('input[name=pos]:checked').value;
      var ceOnly = cf.querySelectorAll('input[data-ce]:checked').length && cf.cTeam.selectedIndex === 0;
      cf.outerHTML = '<div class="done" role="status"><h3>Sample sign up complete</h3><p><strong>' + esc(cf.cPlayer.value) + '</strong>, ' + g + ' grade, ' + esc(p) + '.</p><p>' + picks.map(esc).join('<br>') + '</p><p><strong>Total $' + sum() + '</strong></p>' + (ceOnly ? '<p>Note: college camps are for Carolina Elite players only. The club would check the roster first.</p>' : '') + '<p style="margin:0">This is a sample site. Nothing was sent, saved or charged.</p></div>';
    });
  }

  /* every other form is a sample */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-sample]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status');
      d.innerHTML = '<h3>Thanks. This is a sample site.</h3><p style="margin:0">' + f.getAttribute('data-sample') + ' Nothing was sent or saved.</p>';
      f.parentNode.replaceChild(d, f);
    });
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbImg'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); return; }
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) openLb(document.activeElement);
    if (e.key === 'Escape' && !sheet.hidden) menu(false);
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function () { show(at - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(at + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.className === 'lb__stage') closeLb(); });
})();

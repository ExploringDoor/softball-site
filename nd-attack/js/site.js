/* ND Attack sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.NDA, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function nice(s) { var d = dt(s); return MONTH[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.age + ' ' + (t.g === 'b' ? 'Boys' : 'Girls'); }
  function tshort(t) { return t.age + ' ' + (t.g === 'b' ? 'B' : 'G'); }
  function gal(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function director(g) { return D.directors.filter(function (d) { return d.id === (g === 'b' ? 'bob' : 'jill'); })[0]; }

  /* the swoosh under the word ATTACK in the logo, used under every title */
  function sw() { return '<svg class="sw" viewBox="0 0 150 15" aria-hidden="true"><path fill="currentColor" d="M3 8h133l6-8h8l-9 15H0z"/></svg>'; }
  /* half court line art for dark sections */
  function arc() { return '<svg class="arc" viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="5" aria-hidden="true"><circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="62"/><path d="M0 200h400M138 10v120h124V10"/></svg>'; }
  function btn(href, label, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '"><span>' + label + '</span></a>'; }
  function head(eyebrow, title, more) { return '<div class="sechead"><div><p class="eyebrow">' + eyebrow + '</p><h2 class="ttl">' + title + '</h2>' + sw() + '</div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + ' &rsaquo;</a>' : '') + '</div>'; }
  function sec(cls, inner, id) { var dark = /dark/.test(cls || ''); return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '>' + (dark ? arc() : '') + '<div class="wrap">' + inner + '</div></section>'; }
  function pic(src, w, h, alt, pos, full, cls) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + src + '" data-cap="' + esc(alt) + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt) + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function gpic(id, full, cls, ratio, pos, alt) { var g = gal(id) || [id, 4, 3, alt || '']; var r = ratio || [g[1], g[2]]; return pic('img/photos/' + id + '.webp', r[0], r[1], g[3], pos, full, cls); }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function ph(title, sub, crumb, eyebrow) {
    return '<section class="ph">' + arc() + '<div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<p class="eyebrow">' + (eyebrow || 'North Dakota Attack Basketball') + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About the program'], ['questions.html', 'Questions'], ['register.html', 'Register'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="ND Attack home"><span><img src="img/logo.png" alt="ND Attack" width="900" height="781"></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html"><span>Tryouts</span></a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><em>Menu</em><i></i></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden>' +
      '<a class="sheet__big" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Program Director Greg Foster: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<a class="ft__logo" href="index.html" aria-label="ND Attack home"><img src="img/logo.png" alt="ND Attack" width="900" height="781" loading="lazy"></a>' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__c">' + C.address + ' &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '</div><p class="ft__note">Sample site built for ND Attack by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* shared cards */
  function champCards() {
    var list = [
      ['g17', 'g17-slam-champs', 'Summer Slam champions', '4-0 in Sioux Falls, July 11-12', [4, 3], '50% 30%'],
      ['g17', 'g17-finale-champs', 'Summer Finale champions', '5-0 in West Des Moines, July 24-26', [4, 3], '50% 35%'],
      ['g15', 'g15-summerjam-champs', 'Summer Jam division champions', 'Bloomington, June 26-28', [4, 3], '50% 40%'],
      ['b11', 'b11-champs', 'Ballin in the Falls champions', 'Sioux Falls, June 13-14', [4, 3], '50% 55%'],
      ['b12', 'b12-champs', 'Ballin in the Falls champions', 'Sioux Falls, June 13-14', [4, 3], '50% 50%']
    ];
    return '<div class="champs">' + list.map(function (c) {
      var t = team(c[0]);
      return '<a class="champ" href="team.html?id=' + t.id + '">' + gpic(c[1], false, '', c[4], c[5]) + '<div class="champ__b"><strong>' + tname(t) + '</strong><span>' + c[2] + '. ' + c[3] + ', 2026.</span></div></a>';
    }).join('') + '<a class="champ champ--more" href="schedule.html"><span>2026</span><strong>Every tournament, every result</strong><em>Schedule and results &rsaquo;</em></a></div>';
  }
  function newsCard(n) {
    return '<article class="ncard">' + (n.photo ? gpic(n.photo, true, '', [16, 10], n.pos, n.t) : '') + '<div class="ncard__b"><p class="ncard__m">' + n.tag + '<span>' + nice(n.d) + '</span></p><h3>' + esc(n.t) + '</h3><p>' + esc(n.b) + '</p></div></article>';
  }
  function alumPhoto(name) {
    var P = D.alumniPhotos; return (P.roster.indexOf(name) >= 0 || P.club.indexOf(name) >= 0) ? 'img/alumni/' + slug(name) + '.webp' : '';
  }
  function alumCard(name, college, color, extra) {
    var clean = name.replace(/\s*\(.*\)$/, ''), role = (name.match(/\((.*)\)$/) || [])[1], p = alumPhoto(clean);
    return '<div class="alum" style="--c:' + color + '">' + (p ? pic(p, 4, 5, clean, '50% 0') : '<div class="alum__ini" style="background:' + color + '">' + initials(clean) + '</div>') +
      '<div class="alum__b"><strong>' + esc(clean) + '</strong>' + (college ? '<span>' + esc(college) + '</span>' : '') + (role || extra ? '<em>' + esc(role ? role.charAt(0).toUpperCase() + role.slice(1) : extra) + '</em>' : '') + '</div></div>';
  }
  function resRow(t, e, r) {
    var ev = D.events[e], win = r[2];
    return '<a class="resrow' + (win ? ' resrow--win' : '') + '" href="team.html?id=' + t.id + '"><div class="resrow__sc">' + (r[1] || (/^\d+-\d+$/.test(r[0]) ? r[0] : (win ? '1st' : (r[0].match(/^(\d)(st|nd|rd)/) || ['', ''])[0].slice(0, 3) || '&bull;'))) + '<small>' + tshort(t) + '</small></div><div class="resrow__b"><strong>' + (/^\d+-\d+$/.test(r[0]) && !r[1] ? ev[0] : r[0]) + '</strong><span>' + (/^\d+-\d+$/.test(r[0]) && !r[1] ? '' : ev[0] + ', ') + ev[3] + '</span></div></a>';
  }
  function evDate(ev) { var a = dt(ev[1]), b = dt(ev[2]); return '<div class="ev__d"><span>' + MON[a.getMonth()] + '</span><b>' + a.getDate() + '-' + b.getDate() + '</b></div>'; }

  var P = {};

  /* ---------- HOME ---------- */
  P.home = function () {
    var players = 0; D.teams.forEach(function (t) { players += t.roster.length; });
    var names = 0; D.colleges.forEach(function (c) { names += c.who.length; });
    var faces = ['Bergan Kinnebrew', 'Jersey Berg', 'Lauren Reardon', 'Allison Undlin', 'Mataeya Mathern', 'Kyra Beckman'];
    return '<section class="hero">' +
      '<div class="hero__pic">' + pic('img/photos/g17-slam-champs.webp', 5, 4, '17U girls holding their Summer Slam champions shirts, July 2026', '50% 30%').replace('loading="lazy"', 'fetchpriority="high"') + '<span class="hero__tag">17U girls &middot; Summer Slam champions &middot; July 2026</span></div>' +
      '<div class="hero__txt">' + arc() + '<p class="eyebrow">Boys and girls AAU basketball &middot; 11U to 17U</p><h1>Small towns.<b>Big gyms.</b></h1>' +
      '<p class="hero__sub">Players from across North Dakota, plus Montana and South Dakota, on the floor at the best tournaments in the Midwest since 2017.</p>' +
      '<div class="btns">' + btn('teams.html', 'Teams and rosters') + btn('tryouts.html', 'Tryouts', 'btn--line') + '</div></div></section>' +

      '<div class="facts dark-none"><div class="facts__in">' +
      '<div class="fact"><b>2017</b><span>Founded that fall by Greg Foster</span></div>' +
      '<div class="fact"><b>' + D.teams.length + '</b><span>Teams listed for 2026: 7 boys, 6 girls</span></div>' +
      '<div class="fact"><b>' + players + '</b><span>Players on the 2026 rosters</span></div>' +
      '<div class="fact"><b>' + D.colleges.length + '</b><span>Colleges with ND Attack alumni this season</span></div>' +
      '</div></div>' +

      sec('sec--paper sec--tight', '<div class="cols"><div><p class="eyebrow">2027 teams</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Offers go out by Christmas</h2>' + sw() + '</div><div><p>Girls tried out November 15 and boys November 22 at Harold Newman Arena in Jamestown. Evaluators are going through every sheet, and offers and no offers are emailed by Christmas. Have not heard by January 1? Email the directors.</p><div class="btns" style="margin-top:8px">' + btn('tryouts.html', 'How tryouts work', 'btn--navy btn--sm') + btn('questions.html', 'Cost and travel', 'btn--line btn--sm') + '</div></div></div>') +

      sec('', head('Summer 2026', 'Five titles', ['schedule.html', 'All results']) + '<p class="lead" style="margin-bottom:22px">The 17U girls finished the summer 9-0 across their last two tournaments. The 15U girls and both of the youngest boys teams brought home championships too.</p>' + champCards()) +

      sec('sec--paper', head('Teams', 'Pick a side') + '<div class="split">' +
        '<a class="gate" href="teams.html?g=b">' + gpic('b12-champs', false, '', [16, 10], '50% 30%') + '<div class="gate__b"><h3>Boys</h3><p>11U to 17U. Spring and summer tournaments in Sioux Falls, St. Cloud, Watertown and Sioux City.</p></div></a>' +
        '<a class="gate gate--g" href="teams.html?g=g">' + gpic('g16-hardwood', false, '', [16, 10], '50% 22%') + '<div class="gate__b"><h3>Girls</h3><p>12U to 17U. Summer tournaments in Sioux Falls, the Twin Cities and Des Moines.</p></div></a>' +
        '</div>') +

      sec('dark', head('Next level', names + ' names. ' + D.colleges.length + ' colleges.', ['alumni.html', 'All alumni']) +
        '<p class="lead" style="margin-bottom:20px">From UNLV and Wyoming to the college down the road. The club\'s own list of ND Attack players and coaches in college basketball this season.</p>' +
        '<div class="agrid" style="margin-bottom:20px">' + faces.map(function (n) { var c = D.colleges.filter(function (x) { return x.who.indexOf(n) >= 0; })[0]; return alumCard(n, c.name, c.c); }).join('') + '</div>' +
        '<div class="cchips">' + D.colleges.map(function (c) { return '<span class="cchip"><i style="background:' + c.c + '">' + c.short + '</i>' + c.who.length + '</span>'; }).join('') + '</div>') +

      sec('', '<div class="cols"><div>' + head('For college coaches', 'Find a player fast') + '<p class="lead">Every high school age player in one list: class, height where the club lists it, school and team. Tap a name for the player page and the director to call.</p><div class="btns">' + btn('players.html', 'Open the players board', 'btn--navy') + btn('player.html?id=sample', 'See a full player page', 'btn--line') + '</div></div>' +
        '</div>') +

      sec('dark', '<div class="phil"><div>' + head('Why we do it', 'Fundamentals, over and over') + '<blockquote>' + esc(D.philosophy[0]) + '</blockquote><div class="btns">' + btn('about.html', 'About the program', 'btn--line') + '</div></div>' +
        '<div><ul class="list">' + D.beliefs.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><div class="who" style="margin-top:24px">' + pic('img/staff/greg-foster.webp', 1, 1, 'Greg Foster', '50% 18%') + '<div><b>Greg Foster</b><span>Program Director and founder. 25 plus years of coaching.</span></div></div></div></div>') +

      sec('sec--paper', head('News', 'Latest from the Attack', ['news.html', 'All news']) + '<div class="ngrid">' + D.news.slice(1, 4).map(newsCard).join('') + '</div>') +

      sec('sec--tight', '<div class="cols"><div><p class="eyebrow">Questions</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Talk to a director</h2>' + sw() + '</div><div class="cgrid2" style="grid-template-columns:1fr">' + D.directors.map(function (d) { return '<div class="cbox"><h3>' + d.name + '</h3><p class="dir__role">' + d.role + '</p><a href="' + tel(d.phone) + '">' + d.phone + '</a><a href="mailto:' + d.email + '">' + d.email + '</a></div>'; }).join('') + '</div></div>');
  };

  /* ---------- TEAMS ---------- */
  function teamCard(t) {
    var titles = Object.keys(t.results).filter(function (k) { return t.results[k][2]; }).length;
    return '<a class="tcard tcard--' + t.g + '" href="team.html?id=' + t.id + '">' + (t.photo ? gpic(t.photo, false, '', [16, 10], t.g === 'b' ? '50% 50%' : '50% 30%') : '') +
      '<div class="tcard__age">' + t.age + '<small>' + t.grade + '</small></div><div class="tcard__b"><strong>' + tname(t) + '</strong><span>Coach ' + esc(t.coach) + '</span><span>' + (t.roster.length ? t.roster.length + ' players &middot; ' + t.sched.length + ' tournaments' : 'Roster ready for 2027') + '</span>' + (titles ? '<em>' + titles + (titles > 1 ? ' titles' : ' title') + ' in 2026</em>' : '') + '</div></a>';
  }
  P.teams = function () {
    var g = qs('g') === 'g' ? 'g' : 'b';
    function grid(x) { return D.teams.filter(function (t) { return t.g === x; }).map(teamCard).join(''); }
    return ph('Teams', 'The 2026 teams, rosters and schedules exactly as the club posted them. 2027 rosters go up when offers are accepted.') +
      sec('', '<div class="sw2" role="group" aria-label="Boys or girls"><button type="button" data-g="b" aria-pressed="' + (g === 'b') + '">Boys</button><button type="button" data-g="g" aria-pressed="' + (g === 'g') + '">Girls</button></div>' +
        '<div id="tg-b" class="tgrid"' + (g === 'b' ? '' : ' hidden') + '>' + grid('b') + '</div><div id="tg-g" class="tgrid"' + (g === 'g' ? '' : ' hidden') + '>' + grid('g') + '</div>') +
      sec('sec--paper sec--tight', '<div class="cols"><div><p class="eyebrow">How teams are built</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">About 9 players a team</h2>' + sw() + '</div><div><p>One tryout each November for boys and one for girls. At 11U to 14U geography is part of the pick so travel stays fair. At 15U to 17U it is skill and positional need. Rosters stay near 9 so playing time is real.</p><div class="btns" style="margin-top:8px">' + btn('tryouts.html', 'Tryouts', 'btn--navy btn--sm') + btn('questions.html', 'All questions', 'btn--line btn--sm') + '</div></div></div>');
  };

  function isHS(t) { return ['15U', '16U', '17U'].indexOf(t.age) >= 0; }
  function pid(t, r) { return t.id + '-' + slug(r[1]); }
  function rosterTable(t) {
    var boys = t.g === 'b', hs = isHS(t);
    return '<table class="tbl"><thead><tr><th class="num">#</th><th>Player</th>' + (boys ? '<th>Ht</th>' : '') + '<th class="hide-s">School</th><th>Class</th></tr></thead><tbody>' +
      t.roster.map(function (r) {
        return '<tr><td class="num">' + (r[0] || '&middot;') + '</td><td>' + (hs ? '<a href="player.html?id=' + pid(t, r) + '">' + esc(r[1]) + '</a>' : '<b>' + esc(r[1]) + '</b>') + (r[5] ? '<span class="tag">' + r[5] + '</span>' : '') + '<small>' + esc(r[3]) + '</small></td>' + (boys ? '<td>' + (r[2] ? esc(r[2]) + '"' : '') + '</td>' : '') + '<td class="hide-s">' + esc(r[3]) + '</td><td>' + r[4] + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
  function teamSched(t) {
    return t.sched.map(function (k) {
      var ev = D.events[k], r = t.results[k];
      return '<div class="ev">' + evDate(ev) + '<div class="ev__b"><strong>' + ev[0] + '</strong><span>' + ev[3] + '</span>' + (r ? '<div class="chips"><span class="chip ' + (r[2] ? 'chip--w' : 'chip--g') + '">' + r[0] + (r[1] ? ', ' + r[1] : '') + '</span></div>' : '') + '</div></div>';
    }).join('');
  }
  P.team = function () {
    var t = team(qs('id')) || team('g17'), d = director(t.g), same = D.teams.filter(function (x) { return x.g === t.g; }), i = same.indexOf(t);
    document.title = tname(t) + ' | ND Attack Basketball';
    var res = Object.keys(t.results);
    var photos = [t.photo].concat(t.more || []).filter(Boolean);
    return ph(tname(t), t.grade + ' &middot; Coach ' + esc(t.coach) + ' &middot; 2026 season', '<a href="teams.html?g=' + t.g + '">&lsaquo; All ' + (t.g === 'b' ? 'boys' : 'girls') + ' teams</a>') +
      (photos.length ? sec('sec--tight', '<div class="leadpic">' + gpic(photos[0], true) + '<p class="cap">' + esc(gal(photos[0])[3]) + '</p></div>') : '') +
      (t.note ? sec('sec--tight', '<div class="box"><h3>2026</h3><p style="margin:0">' + esc(t.note) + '</p></div>') : '') +
      (res.length ? sec('sec--paper', head('2026', 'Results') + '<div class="res">' + res.map(function (k) { return resRow(t, k, t.results[k]); }).join('') + '</div><p class="src" style="margin-top:12px">Results as posted by the club. Tournaments with no post are left blank rather than guessed.</p>') : '') +
      sec('', head('2026 roster', t.roster.length ? t.roster.length + ' players' : 'Roster') + (t.roster.length ? rosterTable(t) + '<p class="src" style="margin-top:10px">Names, numbers, ' + (t.g === 'b' ? 'heights, ' : '') + 'schools and classes from the club\'s posted 2026 roster.' + (isHS(t) ? ' Tap a name for the player page.' : '') + '</p>' :
        '<div class="box box--slot"><p style="margin:0">The 2027 roster shows here as a table: number, name, height, school and class. The club enters it once and it updates the team page, the players board and the schedule.</p></div>')) +
      (t.sched.length ? sec('sec--paper', head('2026 schedule', t.sched.length + ' tournaments') + teamSched(t)) : '') +
      (photos.length > 1 ? sec('', head('Photos', 'This summer') + '<div class="gal">' + photos.slice(1).map(function (p) { return gpic(p, true); }).join('') + '</div>') : '') +
      (t.archive ? sec('', head('From the archive', 'This age group') + t.archive.map(function (a) { return '<div class="cols"><div>' + gpic(a[0], true) + '</div><div><p class="lead" style="margin-top:14px">' + esc(a[1]) + '</p><p class="src">Source and photo: ' + a[2] + '</p></div></div>'; }).join('')) : '') +
      sec('dark sec--tight', '<div class="cols"><div><p class="eyebrow">Questions about this team</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">' + d.name + '</h2>' + sw() + '<p>' + d.role + '</p></div><div><div class="btns" style="margin-top:0">' + btn(tel(d.phone), 'Call ' + d.phone) + btn('mailto:' + d.email, 'Email', 'btn--line') + '</div><p style="margin-top:22px">' + (i > 0 ? '<a class="more" href="team.html?id=' + same[i - 1].id + '">&lsaquo; ' + tname(same[i - 1]) + '</a>' : '') + (i > 0 && i < same.length - 1 ? ' &nbsp;&nbsp; ' : '') + (i < same.length - 1 ? '<a class="more" href="team.html?id=' + same[i + 1].id + '">' + tname(same[i + 1]) + ' &rsaquo;</a>' : '') + '</p></div></div>');
  };

  /* ---------- PLAYERS BOARD ---------- */
  function hsPlayers() {
    var out = []; D.teams.filter(isHS).forEach(function (t) { t.roster.forEach(function (r) { out.push({ t: t, r: r, id: pid(t, r) }); }); }); return out;
  }
  P.players = function () {
    var all = hsPlayers(), years = []; all.forEach(function (p) { if (years.indexOf(p.r[4]) < 0) years.push(p.r[4]); }); years.sort();
    return ph('Players board', 'For college coaches. Every 15U, 16U and 17U player on the 2026 rosters, with what the club publishes: class, height where listed, school and team.') +
      sec('', '<div class="filters" id="pf"><button type="button" data-k="g" data-v="" aria-pressed="true">All</button><button type="button" data-k="g" data-v="b" aria-pressed="false">Boys</button><button type="button" data-k="g" data-v="g" aria-pressed="false">Girls</button>' +
        years.map(function (y) { return '<button type="button" data-k="y" data-v="' + y + '" aria-pressed="false">Class of ' + y + '</button>'; }).join('') + '</div>' +
        '<p class="src" id="pcount" style="margin:-6px 0 12px"></p>' +
        '<table class="tbl" id="ptbl"><thead><tr><th class="num">#</th><th>Player</th><th>Ht</th><th class="hide-s">School</th><th>Class</th><th>Team</th></tr></thead><tbody>' +
        '<tr data-g="" data-y="" class="is-sample"><td class="num">24</td><td><a href="player.html?id=sample">Sample Player</a> ' + smp() + '<small>Shows a full recruiting page</small></td><td>6\'1"</td><td class="hide-s">Your High School</td><td>2028</td><td>16U</td></tr>' +
        all.map(function (p) {
          return '<tr data-g="' + p.t.g + '" data-y="' + p.r[4] + '"><td class="num">' + (p.r[0] || '&middot;') + '</td><td><a href="player.html?id=' + p.id + '">' + esc(p.r[1]) + '</a>' + (p.r[5] ? '<span class="tag">' + p.r[5] + '</span>' : '') + '<small>' + esc(p.r[3]) + '</small></td><td>' + (p.r[2] ? esc(p.r[2]) + '"' : '') + '</td><td class="hide-s">' + esc(p.r[3]) + '</td><td>' + p.r[4] + '</td><td><a href="team.html?id=' + p.t.id + '">' + tshort(p.t) + '</a></td></tr>';
        }).join('') + '</tbody></table>' +
        '<p class="src" style="margin-top:10px">Heights are listed for boys only because that is what the club\'s rosters show. Positions, stats and video are not published, so they are not shown here.</p>') +
      sec('dark sec--tight', '<div class="cols"><div><p class="eyebrow">Recruiting a player</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Go through the directors</h2>' + sw() + '</div><div><p>Players are minors, so contact runs through the program. Bob Beaudrie handles the boys and Jill Vote the girls.</p><div class="btns" style="margin-top:6px">' + btn('contact.html', 'Contact the directors') + '</div></div></div>');
  };

  /* ---------- PLAYER PAGE ---------- */
  P.player = function () {
    var id = qs('id') || 'sample';
    if (id !== 'sample') {
      var hit = hsPlayers().filter(function (p) { return p.id === id; })[0];
      if (hit) return realPlayer(hit);
    }
    return samplePlayer();
  };
  function coachBox(g) {
    var d = director(g);
    return '<div class="box"><h3>Contact through the club</h3><dl class="kv"><dt>' + (g === 'b' ? 'Boys' : 'Girls') + ' director</dt><dd>' + d.name + '</dd><dt>Phone</dt><dd><a href="' + tel(d.phone) + '">' + d.phone + '</a></dd><dt>Email</dt><dd><a href="mailto:' + d.email + '" style="word-break:break-word">' + d.email + '</a></dd><dt>Program director</dt><dd>Greg Foster, <a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></dl></div>';
  }
  function realPlayer(p) {
    var t = p.t, r = p.r;
    document.title = r[1] + ' | ND Attack Basketball';
    return ph(esc(r[1]), tname(t) + ' &middot; Class of ' + r[4] + ' &middot; ' + esc(r[3]), '<a href="players.html">&lsaquo; Players board</a>', 'Player page') +
      sec('', '<div class="pp"><div><div class="pp__card"><div class="pp__top"><span class="pp__num">' + (r[0] || '') + '</span><div class="pp__ini">' + initials(r[1]) + '</div><div><h2>' + esc(r[1]) + '</h2><p>' + esc(r[3]) + '</p></div></div>' +
        '<div class="pp__facts"><div><b>' + r[4] + '</b><span>Class</span></div><div><b>' + (r[2] ? esc(r[2]) + '"' : '&middot;') + '</b><span>Height</span></div><div><b>' + (r[0] ? '#' + r[0] : '&middot;') + '</b><span>' + tshort(t) + '</span></div></div></div>' +
        '<div style="margin-top:16px">' + coachBox(t.g) + '</div></div>' +
        '<div style="display:grid;gap:16px"><div class="box"><h3>ND Attack team</h3><dl class="kv"><dt>Team</dt><dd><a href="team.html?id=' + t.id + '">' + tname(t) + '</a></dd><dt>Coach</dt><dd>' + esc(t.coach) + '</dd><dt>School</dt><dd>' + esc(r[3]) + '</dd><dt>Roster</dt><dd>2026' + (r[5] ? ' (' + r[5] + ')' : '') + '</dd></dl></div>' +
        (t.sched.length ? '<div class="box"><h3>Where this team played in 2026</h3>' + teamSched(t) + '</div>' : '') +
        '<div class="box box--slot"><h3>Season averages, position and video</h3><p style="margin:0 0 12px">The club has not published stats or film for this player, so nothing is shown. When a coach adds them they appear right here.</p>' + btn('player.html?id=sample', 'See a filled in page', 'btn--line btn--sm') + '</div></div></div>');
  }
  function samplePlayer() {
    var s = D.samplePlayer, t = team(s.team);
    document.title = 'Sample player page | ND Attack Basketball';
    return ph('Sample Player', 'What a full recruiting page looks like once the club adds stats and film. Every detail on this page is made up.', '<a href="players.html">&lsaquo; Players board</a>', 'Player page &middot; Sample') +
      sec('', '<div class="pp"><div><div class="pp__card"><div class="pp__top"><span class="pp__num">' + s.num + '</span><div class="pp__ini">SP</div><div><h2>' + s.name + '</h2><p>' + s.pos + ' &middot; ' + s.school + ' ' + smp() + '</p></div></div>' +
        '<div class="pp__facts"><div><b>' + s.grad + '</b><span>Class</span></div><div><b>' + s.ht + '"</b><span>Height</span></div><div><b>' + s.pos + '</b><span>Position</span></div></div></div>' +
        '<div class="box" style="margin-top:16px"><h3>Profile ' + smp() + '</h3><dl class="kv"><dt>Hometown</dt><dd>' + s.town + '</dd><dt>School</dt><dd>' + s.school + '</dd><dt>ND Attack team</dt><dd>16U</dd><dt>Weight</dt><dd>' + s.wt + ' lb</dd><dt>Shoots</dt><dd>' + s.hand + '</dd><dt>GPA</dt><dd>' + s.gpa + '</dd><dt>Honors</dt><dd>' + s.honors.join(', ') + '</dd></dl></div>' +
        '<div style="margin-top:16px">' + coachBox(t.g) + '</div></div>' +
        '<div style="display:grid;gap:16px">' +
        '<div class="box"><h3>Season averages ' + smp() + '</h3><div class="tblwrap"><table class="stat"><thead><tr><th>Season</th><th>GP</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>3P%</th><th>FT%</th></tr></thead><tbody>' +
        s.avgs.map(function (a) { return '<tr><td>' + a[0] + '</td><td>' + a[1] + '</td><td class="hl">' + a[2].toFixed(1) + '</td><td>' + a[3].toFixed(1) + '</td><td>' + a[4].toFixed(1) + '</td><td>' + a[5].toFixed(1) + '</td><td>' + a[6] + '</td><td>' + a[7] + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div class="box"><h3>Highlights ' + smp() + '</h3><div class="video"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-2 14.5v-9l7 4.5z"/></svg><span>Highlight link slot. Paste a Hudl or YouTube link and coaches tap through to the film. Nothing plays on its own.</span></div></div>' +
        '<div class="box"><h3>Tournament log ' + smp() + '</h3><div class="tblwrap"><table class="stat" style="min-width:0"><thead><tr><th>Tournament</th><th>Games</th><th>PPG</th></tr></thead><tbody>' + s.log.map(function (l) { return '<tr><td>' + l[0] + '<br><small style="color:var(--mute)">' + l[1] + '</small></td><td>' + l[2] + '</td><td class="hl">' + l[3].toFixed(1) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div class="box box--slot"><p style="margin:0">Real ND Attack players are on the <a href="players.html">players board</a> with only what the club publishes today.</p></div>' +
        '</div></div>');
  }

  /* ---------- ALUMNI ---------- */
  P.alumni = function () {
    var names = 0; D.colleges.forEach(function (c) { names += c.who.length; });
    var levels = ['NCAA Division I', 'NCAA Division II', 'College', 'Junior college'], lt = { 'College': 'Four year colleges' };
    return ph('In college', names + ' ND Attack players and coaches at ' + D.colleges.length + ' colleges this season, from the club\'s own collegiate list.') +
      sec('sec--tight', '<div class="leadpic">' + gpic('alumni-und-minot', true, '', [16, 11], '50% 22%') + '<p class="cap">Former ND Attack teammates after a college game in November 2026: Karew Lamoureaux (Minot State), Lauren Reardon (UND) and Kyra Beckman (Minot State).</p></div>') +
      sec('sec--paper', head('This season', 'By college') + levels.map(function (lv) {
        var cs = D.colleges.filter(function (c) { return c.level === lv; });
        return '<p class="eyebrow" style="margin-top:28px">' + (lt[lv] || lv) + '</p><div class="colblocks">' + cs.map(function (c) {
          return '<div class="colblock"><div class="colhead"><i style="background:' + c.c + '">' + c.short + '</i><h3>' + esc(c.name) + '</h3></div><div class="agrid">' + c.who.map(function (n) { return alumCard(n, '', c.c); }).join('') + '</div></div>';
        }).join('') + '</div>';
      }).join('') + '<p class="src" style="margin-top:22px">Names and colleges: the club\'s "Collegiate ND Attack Players" list, posted October 29, 2026. Headshots: each college\'s official 2026-27 roster page, or the club\'s own photos. Where no matching photo was found the card shows initials.</p>') +
      sec('', head('From the club\'s posts', 'Worth knowing') + '<div class="note">' + D.alumniNotes.slice(0, 5).map(function (a) { return '<div class="notec"><strong>' + a.name + '</strong><em>' + a.where + '</em><p>' + esc(a.line) + '</p><span class="src">' + a.src + '</span></div>'; }).join('') + '</div>') +
      sec('sec--paper', head('Also from the program', 'Signed and gone on') + '<div class="agrid agrid--4">' +
        alumCard('Logyn Simpson', 'Dakota College at Bottineau', '#14532d', 'Signed Oct 2026') + alumCard('Rocklin Beaudrie', 'Mayville State', '#1f4fbf', 'Now coaching 11U boys') + alumCard('Mackenzie Hughes', 'Mayville State', '#1f4fbf', '3 seasons with ND Attack') + alumCard('Madelyn Schmidt', 'University of Jamestown', '#e35205', '2 seasons with ND Attack') +
        '</div><div class="note" style="margin-top:16px">' + D.alumniNotes.slice(5).map(function (a) { return '<div class="notec"><strong>' + a.name + '</strong><em>' + a.where + '</em><p>' + esc(a.line) + '</p><span class="src">' + a.src + '</span></div>'; }).join('') + '</div>') +
      sec('dark sec--tight', '<div class="cols"><div><p class="eyebrow">Played for the Attack?</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Get on the list</h2>' + sw() + '</div><div><p>Playing or coaching in college and not listed? Tell the directors and the club adds you in a minute.</p><div class="btns" style="margin-top:6px">' + btn('contact.html', 'Contact the club') + '</div></div></div>');
  };

  /* ---------- SCHEDULE ---------- */
  P.schedule = function () {
    var keys = Object.keys(D.events).sort(function (a, b) { return D.events[a][1] < D.events[b][1] ? -1 : D.events[a][1] > D.events[b][1] ? 1 : 0; });
    var html = '', lastM = -1;
    keys.forEach(function (k) {
      var ev = D.events[k], ts = D.teams.filter(function (t) { return t.sched.indexOf(k) >= 0; }); if (!ts.length) return;
      var m = dt(ev[1]).getMonth(); if (m !== lastM) { html += '<h3 class="month" data-month>' + MONTH[m] + ' 2026</h3>'; lastM = m; }
      html += '<div class="ev" data-teams="' + ts.map(function (t) { return t.id; }).join(' ') + '">' + evDate(ev) + '<div class="ev__b"><strong>' + ev[0] + '</strong><span>' + ev[3] + '</span><div class="chips">' +
        ts.map(function (t) { var r = t.results[k]; return '<a class="chip ' + (r && r[2] ? 'chip--w' : t.g === 'g' ? 'chip--g' : '') + '" data-t="' + t.id + '" href="team.html?id=' + t.id + '">' + tshort(t) + (r ? ': ' + r[0] + (r[1] ? ' ' + r[1] : '') : '') + '</a>'; }).join('') + '</div></div></div>';
    });
    var wins = []; D.teams.forEach(function (t) { Object.keys(t.results).forEach(function (k) { if (t.results[k][2]) wins.push([t, k]); }); });
    return ph('Schedule and results', 'The 2026 season, tournament by tournament. The 2027 schedule is built in late winter once events release their dates.') +
      sec('sec--paper sec--tight', head('2026', 'Championships') + '<div class="res">' + wins.map(function (w) { return resRow(w[0], w[1], w[0].results[w[1]]); }).join('') + '</div>') +
      sec('', '<div class="filters" id="sf"><button type="button" data-v="" aria-pressed="true">All teams</button><button type="button" data-v="b" aria-pressed="false">Boys</button><button type="button" data-v="g" aria-pressed="false">Girls</button></div>' +
        '<div class="fld" style="max-width:340px;margin-bottom:6px"><label for="steam">Or pick one team</label><select id="steam"><option value="">Every team</option>' + D.teams.filter(function (t) { return t.sched.length; }).map(function (t) { return '<option value="' + t.id + '">' + tname(t) + '</option>'; }).join('') + '</select></div>' +
        '<div id="slist">' + html + '</div><p class="src" style="margin-top:14px">Dates and places from each team\'s posted 2026 schedule. Results from the club\'s Facebook page and ndattack.com. Where the club did not post a result, none is shown.</p>');
  };

  /* ---------- TRYOUTS ---------- */
  function sessFor(g, age) { var s = D.tryouts[g].sessions.filter(function (x) { return x.indexOf(age) >= 0; })[0]; return s ? s[s.length - 1] : ''; }
  function agesFor(g) { var a = []; D.tryouts[g].sessions.forEach(function (s) { a = a.concat(s.slice(0, -1)); }); return a; }
  function kidBlock(n) {
    return '<div class="kid" data-kid="' + n + '"><div class="kid__h"><span>Athlete ' + n + '</span>' + (n > 1 ? '<button type="button" class="rm" data-rm>Remove</button>' : '') + '</div>' +
      '<div><span class="lbl">Tryout</span><div class="seg seg--2" role="radiogroup" aria-label="Boys or girls"><label><input type="radio" name="k' + n + 'g" value="g" checked><span>Girls</span></label><label><input type="radio" name="k' + n + 'g" value="b"><span>Boys</span></label></div></div>' +
      '<div><span class="lbl">Age group for the 2027 season</span><div class="seg" data-ages role="radiogroup" aria-label="Age group"></div></div>' +
      '<div class="slot" data-slot></div>' +
      '<div class="two">' + field('k' + n + 'name', 'Athlete name', 'text', 'required autocomplete="off"') + field('k' + n + 'school', 'School') + '</div>' +
      '<div class="two">' + field('k' + n + 'town', 'Town') + select('k' + n + 'grade', 'Current grade', ['4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th']) + '</div></div>';
  }
  P.tryouts = function () {
    var T = D.tryouts;
    function card(g, label) {
      return '<div class="box"><p class="eyebrow">' + label + '</p><h3 style="font-size:26px">' + T[g].date.replace(', 2026', '') + '</h3><table class="tbl" style="margin-top:6px;border:0"><tbody>' + T[g].sessions.map(function (s) { return '<tr><td><b>' + s[0] + ' to ' + s[s.length - 2] + '</b></td><td>' + s[s.length - 1] + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    return ph('Tryouts', 'One tryout a year for boys and one for girls, each November in Jamestown. Every player tries out, including last year\'s roster.') +
      sec('sec--tight', '<div class="leadpic">' + gpic('tryouts-newman', true, '', [16, 9], '50% 62%') + '<p class="cap">2027 tryouts at Harold Newman Arena, University of Jamestown, November 2026.</p></div>') +
      sec('sec--paper', head('This year', 'November 2026') + '<p class="lead" style="margin-bottom:20px">' + T.place + ', ' + T.campus + '. $' + T.fee + ' at the door. These tryouts are complete, and offers for the 2027 season are emailed by Christmas.</p><div class="cgrid">' + card('g', 'Girls 11U to 17U') + card('b', 'Boys 11U to 16U') + '</div>') +
      sec('', head('How it works', 'From tryout to team') + '<ul class="how">' +
        '<li><strong>Sign up and show up</strong><span>There is only one tryout. No makeup date, and a spot from last year does not carry over.</span></li>' +
        '<li><strong>Evaluators score every player</strong><span>11U to 14U teams factor in geography to keep travel fair. 15U to 17U teams are picked on skill and positional need.</span></li>' +
        '<li><strong>Offers by Christmas</strong><span>Offers and no offers go out by email. Nothing by January 1? Email ' + C.email + ' or a director.</span></li>' +
        '<li><strong>Practices start after state</strong><span>Boys start late March or early April. Girls start late April or early May. Mostly Sundays in Jamestown, Bismarck or Minot.</span></li></ul>' +
        '<div class="btns">' + btn('questions.html', 'Cost, travel and more', 'btn--navy') + '</div>') +
      sec('dark', '<div class="cols cols--form"><div>' + head('Sample ' + '&middot; next tryout', 'Sign up right here') + '<p class="lead">Today the club sends families to an outside form. This is the same sign-up living on the club\'s own site: pick the age group, see the session, add a brother or sister, and know what to bring to the door.</p><p class="form__note">Sample form. Session times repeat the November 2026 tryouts the club posted. Nothing is sent anywhere.</p></div>' +
        '<form class="form" id="tryForm" novalidate><div class="step"><b>1</b><span>Athletes</span></div><div id="kids" style="display:grid;gap:14px"></div><button type="button" class="btn btn--line btn--sm" id="addKid" style="justify-self:start;margin-left:5px"><span>Add another athlete</span></button>' +
        '<div class="step"><b>2</b><span>Parent or guardian</span></div><div class="two">' + field('pname', 'Parent name', 'text', 'required autocomplete="off"') + field('pphone', 'Cell phone', 'tel', 'autocomplete="off"') + '</div>' + field('pemail', 'Email for the offer letter', 'email', 'required autocomplete="off"') +
        '<div class="sum"><div><span>Due at the door</span><b id="tryTotal">$20</b></div><div style="text-align:right"><span id="tryCount">1 athlete</span><span>$' + T.fee + ' each, cash or check</span></div></div>' +
        '<button class="btn btn--block" type="submit"><span>Save my spot</span></button><div id="tryDone" aria-live="polite"></div></form></div>', 'signup');
  };

  /* ---------- REGISTER ---------- */
  P.register = function () {
    return ph('Register', 'Made the team? Accept your spot and get your family set up for the season in a few minutes.', null, 'Sample registration') +
      sec('sec--paper', head('Program cost', 'What the season costs') + '<div class="fees">' + D.fees.map(function (f) { return '<div class="fee"><strong>' + f.label + '</strong><b>$' + f.price.toLocaleString() + '</b><span>' + f.inc + '</span></div>'; }).join('') + '</div><p class="src" style="margin-top:12px">These are the 2024 season prices the club has posted in its FAQ. The club says prices can change each year with tournament fees. Families book their own travel and hotels.</p>') +
      sec('dark', '<div class="cols cols--form"><div>' + head('Sample', 'Accept your spot') + '<p class="lead">One form instead of emails back and forth. The family picks the team, fills in sizes and contacts, and the director sees it on a list. No card numbers are collected here.</p><p class="form__note">Sample form. Uniform sizes and payment choices are examples. Nothing is sent anywhere.</p></div>' +
        '<form class="form" id="regForm" novalidate><div class="step"><b>1</b><span>Team</span></div><div class="seg seg--2" role="radiogroup" aria-label="Boys or girls"><label><input type="radio" name="rg" value="g" checked><span>Girls</span></label><label><input type="radio" name="rg" value="b"><span>Boys</span></label></div>' +
        '<div class="seg" id="rAges" role="radiogroup" aria-label="Age group"></div><div class="slot" id="rFee"></div>' +
        '<div class="step"><b>2</b><span>Player</span></div><div class="two">' + field('rname', 'Player name', 'text', 'required autocomplete="off"') + field('rschool', 'School') + '</div><div class="two">' + select('rjersey', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('rshorts', 'Shorts size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div><div class="two">' + field('rpname', 'Parent name', 'text', 'required autocomplete="off"') + field('rpphone', 'Cell phone', 'tel', 'autocomplete="off"') + '</div>' + field('rpemail', 'Email', 'email', 'required autocomplete="off"') +
        '<div><span class="lbl">How will you pay?</span><div class="seg seg--2" role="radiogroup" aria-label="Payment"><label><input type="radio" name="rpay" value="1" checked><span>In full</span></label><label><input type="radio" name="rpay" value="2"><span>Two payments</span></label></div></div>' +
        '<div class="sum"><div><span id="rLabel">Program fee</span><b id="rTotal">$0</b></div><div style="text-align:right"><span id="rPlan"></span><span>Paid to the club, not on this page</span></div></div>' +
        '<button class="btn btn--block" type="submit"><span>Accept my spot</span></button><div id="regDone" aria-live="polite"></div></form></div>');
  };

  /* ---------- COACHES ---------- */
  P.coaches = function () {
    function list(g) {
      return D.coaches.filter(function (c) { return c.g === g; }).map(function (c) {
        var t = team(c.team), also = c.also ? team(c.also) : null;
        return '<div class="coach">' + (c.photo && !c.wide ? pic(c.photo, 1, 1, c.name, '50% 15%') : '<div class="ini' + (g === 'g' ? ' ini--g' : '') + '">' + initials(c.name) + '</div>') + '<div><h3>' + c.name + '</h3><p class="coach__t"><a href="team.html?id=' + t.id + '" style="color:inherit;text-decoration:none">' + tname(t) + '</a>' + (also ? ' and <a href="team.html?id=' + also.id + '" style="color:inherit;text-decoration:none">' + tname(also) + '</a>' : '') + '</p>' + (c.bio ? '<p>' + esc(c.bio) + '</p>' : '<p style="color:var(--mute)">Bio coming soon.</p>') + '</div></div>';
      }).join('');
    }
    return ph('Coaches', 'High school head coaches, former college players and ND Attack alumni. The 2026 staff as the club lists it.') +
      sec('', head('Directors', 'Who runs it') + '<div class="dirs">' + D.directors.map(function (d) {
        return '<div class="dir">' + pic(d.photo, 4, 4.4, d.name, d.pos) + '<div class="dir__b"><h3>' + d.name + '</h3><p class="dir__role">' + d.role + '</p>' + d.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<div class="dir__c"><a href="' + tel(d.phone) + '">' + d.phone + '</a><a href="mailto:' + d.email + '">' + d.email + '</a></div></div></div>';
      }).join('') + '</div>') +
      sec('sec--paper', head('2026 season', 'Boys coaches') + '<div class="cgrid">' + list('b') + '</div>') +
      sec('', head('2026 season', 'Girls coaches') + '<div class="cgrid">' + list('g') + '</div><div style="margin-top:22px">' + gpic('alumni-coaches', true, '', [16, 10], '50% 22%') + '<p class="cap">Alumni Mataeya Mathern and Aubrey Kenner came back to help coach the girls in summer 2026.</p></div>') +
      sec('dark sec--tight', '<div class="cols"><div><p class="eyebrow">Want to coach?</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Talk to Greg</h2>' + sw() + '</div><div><p>The program looks for coaches with a passion for the game who want every player on the roster to get better.</p><div class="btns" style="margin-top:6px">' + btn(tel(C.phone), 'Call ' + C.phone) + btn('contact.html', 'Contact', 'btn--line') + '</div></div></div>');
  };

  /* ---------- ABOUT ---------- */
  P.about = function () {
    return ph('About the program', 'North Dakota Attack is a boys and girls AAU basketball program run out of Rugby, with players from every corner of the state.') +
      sec('', '<div class="cols"><div>' + head('Philosophy', 'What we believe') + D.philosophy.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div><p class="eyebrow" style="margin-top:10px">Core beliefs</p><ul class="list">' + D.beliefs.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul><div style="margin-top:24px">' + gpic('girls-medals', true, '', [4, 3], '50% 25%') + '</div></div></div>') +
      sec('dark', '<div class="cols"><div>' + head('Since 2017', 'The story so far') + '<p class="lead">It started when Greg Foster saw what AAU tournaments did for his older son\'s travel team: tougher games, better players, and college programs paying attention. Coaches around the state told him to build a whole program. He did.</p><blockquote style="margin:22px 0 0;border-left:5px solid var(--lime);padding-left:16px;font-size:18px">"Seeing players improve their skills and basketball IQ is very gratifying."<br><span class="src">Greg Foster, to Prep Hoops Dakotas, July 2021</span></blockquote></div>' +
        '<div class="tl" style="margin-top:30px">' + D.history.map(function (h) { return '<div><b>' + h[0] + '</b><p>' + esc(h[1]) + '</p><span class="src">' + h[2] + '</span></div>'; }).join('') + '</div></div>') +
      sec('sec--paper', head('How a season runs', 'The short version') + '<ul class="how"><li><strong>November: tryouts</strong><span>One for girls, one for boys, in Jamestown.</span></li><li><strong>December: offers</strong><span>Emailed by Christmas. About 9 players a team.</span></li><li><strong>Spring: practices</strong><span>Mostly Sundays, in Jamestown, Bismarck or Minot, so spring sports still fit.</span></li><li><strong>April to July: tournaments</strong><span>Boys play spring and summer, girls play summer. Most events are in Minnesota, South Dakota and Iowa.</span></li></ul><div class="btns">' + btn('questions.html', 'Read every question', 'btn--navy') + btn('coaches.html', 'Meet the coaches', 'btn--line') + '</div>') +
      '';
  };

  /* ---------- QUESTIONS ---------- */
  P.questions = function () {
    return ph('Questions', 'The club\'s own answers on cost, the season, practices, teams and travel.') +
      sec('', '<div style="max-width:860px">' + D.faq.map(function (q, i) { return '<details class="qa"' + (i === 0 ? ' open' : '') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('') + '<p class="src">From the FAQ the club posts on ndattack.com. Prices shown are the 2024 season figures in that document.</p></div>') +
      sec('dark sec--tight', '<div class="cols"><div><p class="eyebrow">Something else?</p><h2 class="ttl" style="font-size:clamp(28px,7vw,40px)">Ask a director</h2>' + sw() + '</div><div><div class="btns" style="margin-top:0">' + btn('contact.html', 'Contact') + btn('tryouts.html', 'Tryouts', 'btn--line') + '</div></div></div>');
  };

  /* ---------- PHOTOS ---------- */
  P.photos = function () {
    var groups = []; D.gallery.forEach(function (g) { if (groups.indexOf(g[4]) < 0) groups.push(g[4]); });
    return ph('Photos', D.gallery.length + ' photos from the 2026 season and alumni.') +
      sec('', '<div class="filters" id="gf"><button type="button" data-v="" aria-pressed="true">All</button>' + groups.map(function (g) { return '<button type="button" data-v="' + g + '" aria-pressed="false">' + g + '</button>'; }).join('') + '</div>' +
        '<div class="gal" id="gal">' + D.gallery.map(function (g) { return pic('img/photos/' + g[0] + '.webp', g[1], g[2], g[3], null, true).replace('class="pic ', 'data-group="' + g[4] + '" class="pic '); }).join('') + '</div>' +
        '<p class="src" style="margin-top:12px">Photos from the club\'s website and public Facebook page.</p>');
  };

  /* ---------- NEWS ---------- */
  P.news = function () {
    return ph('News', 'Results, milestones and alumni, in the club\'s own words and dates.') +
      sec('', '<div class="ngrid">' + D.news.map(newsCard).join('') + '</div><p class="src" style="margin-top:14px">Every item is from the club\'s public Facebook page or ndattack.com, rewritten short.</p>');
  };

  /* ---------- CONTACT ---------- */
  P.contact = function () {
    return ph('Contact', 'Call or email a director. They answer.') +
      sec('', '<div class="cgrid2"><div class="cbox"><h3>ND Attack</h3><p class="dir__role">Program office</p><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><p style="margin:8px 0 0;font-size:15px">' + C.address.replace(', Rugby', '<br>Rugby') + '</p></div>' +
        D.directors.map(function (d) { return '<div class="cbox"><h3>' + d.name + '</h3><p class="dir__role">' + d.role + '</p><a href="' + tel(d.phone) + '">' + d.phone + '</a><a href="mailto:' + d.email + '">' + d.email + '</a></div>'; }).join('') + '</div>' +
        '<p style="margin-top:20px">Follow along: <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> &middot; <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> &middot; <a href="' + C.x + '" target="_blank" rel="noopener">X</a></p>') +
      sec('dark', '<div class="cols cols--form"><div>' + head('Sample', 'Send a message') + '<p class="lead">Pick who it is for and it lands with the right director.</p><p class="form__note">Sample form. Nothing is sent anywhere.</p></div>' +
        '<form class="form" id="msgForm" novalidate><div><span class="lbl">About</span><div class="seg seg--2" role="radiogroup" aria-label="About"><label><input type="radio" name="mg" value="g" checked><span>Girls</span></label><label><input type="radio" name="mg" value="b"><span>Boys</span></label></div></div><div class="two">' + field('mname', 'Your name', 'text', 'required autocomplete="off"') + field('memail', 'Email', 'email', 'required autocomplete="off"') + '</div><div class="fld"><label for="mtext">Message</label><textarea id="mtext" name="mtext"></textarea></div><button class="btn btn--block" type="submit"><span>Send message</span></button><div id="msgDone" aria-live="polite"></div></form></div>');
  };

  /* ---------- DRAW ---------- */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button type="button" id="lbX">Close</button><img alt=""><p></p></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; });

  /* lightbox */
  var lb = document.getElementById('lb');
  function openLb(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('img').alt = el.getAttribute('data-cap') || ''; lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; }
  function closeLb() { lb.hidden = true; lb.querySelector('img').removeAttribute('src'); }
  document.addEventListener('click', function (e) { var el = e.target.closest && e.target.closest('[data-full]'); if (el) openLb(el); else if (e.target === lb || e.target.id === 'lbX') closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-full')) { e.preventDefault(); openLb(document.activeElement); } });

  function press(group, btn) { group.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); }); }
  function valid(form) { var ok = true; form.querySelectorAll('[required]').forEach(function (i) { var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.style.borderColor = bad ? '#ff8a8a' : ''; if (bad && ok) { i.focus(); ok = false; } }); return ok; }

  /* teams switch */
  if (page === 'teams') {
    var sb = [].slice.call(document.querySelectorAll('.sw2 button'));
    sb.forEach(function (b) { b.addEventListener('click', function () { press(sb, b); var g = b.getAttribute('data-g'); document.getElementById('tg-b').hidden = g !== 'b'; document.getElementById('tg-g').hidden = g !== 'g'; history.replaceState(null, '', 'teams.html?g=' + g); }); });
  }

  /* players board filter */
  if (page === 'players') {
    var pf = { g: '', y: '' }, pbtn = [].slice.call(document.querySelectorAll('#pf button')), rows = [].slice.call(document.querySelectorAll('#ptbl tbody tr'));
    var drawP = function () { var n = 0; rows.forEach(function (r) { var s = r.classList.contains('is-sample'), show = s ? (!pf.g && !pf.y) : ((!pf.g || r.getAttribute('data-g') === pf.g) && (!pf.y || r.getAttribute('data-y') === pf.y)); r.hidden = !show; if (show && !s) n++; }); document.getElementById('pcount').textContent = n + ' players shown'; };
    pbtn.forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-k'), v = b.getAttribute('data-v'); if (k === 'y') { pf.y = pf.y === v ? '' : v; } else { pf.g = v; } pbtn.forEach(function (x) { var xk = x.getAttribute('data-k'), xv = x.getAttribute('data-v'); x.setAttribute('aria-pressed', String(xk === 'g' ? xv === pf.g : xv === pf.y)); }); drawP(); }); });
    drawP();
  }

  /* schedule filter */
  if (page === 'schedule') {
    var sfb = [].slice.call(document.querySelectorAll('#sf button')), sel = document.getElementById('steam'), sv = '';
    var drawS = function () {
      var one = sel.value;
      [].slice.call(document.querySelectorAll('#slist .ev')).forEach(function (ev) {
        var ids = ev.getAttribute('data-teams').split(' '), show = one ? ids.indexOf(one) >= 0 : (!sv || ids.some(function (i) { return i.charAt(0) === sv; }));
        ev.hidden = !show;
        [].slice.call(ev.querySelectorAll('.chip')).forEach(function (c) { var id = c.getAttribute('data-t'); c.hidden = one ? id !== one : (sv && id.charAt(0) !== sv); });
      });
      [].slice.call(document.querySelectorAll('#slist [data-month]')).forEach(function (h) { var n = h.nextElementSibling, any = false; while (n && !n.hasAttribute('data-month')) { if (!n.hidden) any = true; n = n.nextElementSibling; } h.hidden = !any; });
    };
    sfb.forEach(function (b) { b.addEventListener('click', function () { press(sfb, b); sv = b.getAttribute('data-v'); sel.value = ''; drawS(); }); });
    sel.addEventListener('change', function () { if (sel.value) { sv = ''; press(sfb, sfb[0]); } drawS(); });
  }

  /* gallery filter */
  if (page === 'photos') {
    var gb = [].slice.call(document.querySelectorAll('#gf button'));
    gb.forEach(function (b) { b.addEventListener('click', function () { press(gb, b); var v = b.getAttribute('data-v'); [].slice.call(document.querySelectorAll('#gal .pic')).forEach(function (p) { p.hidden = !!v && p.getAttribute('data-group') !== v; }); }); });
  }

  /* tryout sign-up */
  if (page === 'tryouts') {
    var kids = document.getElementById('kids'), kn = 0, T = D.tryouts;
    var drawKid = function (k) {
      var g = k.querySelector('input[type=radio][name$=g]:checked').value, box = k.querySelector('[data-ages]'), n = k.getAttribute('data-kid');
      var cur = (box.querySelector('input:checked') || {}).value, ages = agesFor(g); if (ages.indexOf(cur) < 0) cur = ages[0];
      box.innerHTML = ages.map(function (a) { return '<label><input type="radio" name="k' + n + 'a" value="' + a + '"' + (a === cur ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('');
      k.querySelector('[data-slot]').innerHTML = '<b>' + sessFor(g, cur) + '</b><span>' + (g === 'g' ? 'Girls' : 'Boys') + ' ' + cur + ' session &middot; ' + T.place + ', Jamestown ' + smp('Sample date') + '</span>';
    };
    var total = function () { var n = kids.children.length; document.getElementById('tryTotal').textContent = '$' + (n * T.fee); document.getElementById('tryCount').textContent = n + (n === 1 ? ' athlete' : ' athletes'); };
    var addKid = function () { kn++; kids.insertAdjacentHTML('beforeend', kidBlock(kn)); drawKid(kids.lastElementChild); total(); };
    kids.addEventListener('change', function (e) { var k = e.target.closest('.kid'); if (k && e.target.type === 'radio') drawKid(k); });
    kids.addEventListener('click', function (e) { if (e.target.hasAttribute('data-rm')) { e.target.closest('.kid').remove(); total(); } });
    document.getElementById('addKid').addEventListener('click', addKid);
    addKid();
    document.getElementById('tryForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(e.target)) return;
      var lines = [].slice.call(kids.children).map(function (k) { var g = k.querySelector('input[name$=g]:checked').value, a = k.querySelector('[data-ages] input:checked').value; return '<li>' + esc(k.querySelector('input[type=text]').value) + ': ' + (g === 'g' ? 'Girls' : 'Boys') + ' ' + a + ', ' + sessFor(g, a) + '</li>'; }).join('');
      document.getElementById('tryDone').innerHTML = '<div class="done"><h3>You are on the list</h3><ul class="list">' + lines + '</ul><p style="margin:12px 0 0">Bring $' + (kids.children.length * T.fee) + ' to the door. A confirmation would go to ' + esc(document.getElementById('pemail').value) + '.</p><p class="form__note" style="margin-top:8px">This is a sample site. Nothing was sent and nothing was saved.</p></div>';
      document.getElementById('tryDone').scrollIntoView({ block: 'nearest' });
    });
  }

  /* registration */
  if (page === 'register') {
    var rf = document.getElementById('regForm'), rAges = document.getElementById('rAges');
    var feeFor = function (g, a) { return D.fees.filter(function (f) { return f.g === g && f.ages.indexOf(a) >= 0; })[0]; };
    var drawR = function () {
      var g = rf.querySelector('input[name=rg]:checked').value, ages = D.teams.filter(function (t) { return t.g === g; }).map(function (t) { return t.age; }).reverse();
      var cur = (rAges.querySelector('input:checked') || {}).value; if (ages.indexOf(cur) < 0) cur = ages[0];
      rAges.innerHTML = ages.map(function (a) { return '<label><input type="radio" name="ra" value="' + a + '"' + (a === cur ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('');
      var f = feeFor(g, cur), two = rf.querySelector('input[name=rpay]:checked').value === '2';
      document.getElementById('rFee').innerHTML = '<b>$' + f.price.toLocaleString() + '</b><span>' + f.label + ': ' + f.inc.toLowerCase() + '. 2024 season price from the club FAQ.</span>';
      document.getElementById('rTotal').textContent = '$' + f.price.toLocaleString();
      document.getElementById('rLabel').textContent = (g === 'g' ? 'Girls ' : 'Boys ') + cur + ' program fee';
      document.getElementById('rPlan').innerHTML = two ? 'Two payments of $' + (f.price / 2).toLocaleString() + ' ' + smp() : 'One payment';
    };
    rf.addEventListener('change', function (e) { if (e.target.type === 'radio') drawR(); });
    drawR();
    rf.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(rf)) return;
      document.getElementById('regDone').innerHTML = '<div class="done"><h3>Spot accepted</h3><p style="margin:0">' + esc(document.getElementById('rname').value) + ' is registered for ' + document.getElementById('rLabel').textContent.replace(' program fee', '') + '. Total ' + document.getElementById('rTotal').textContent + ', paid directly to the club. No card was asked for.</p><p class="form__note" style="margin-top:8px">This is a sample site. Nothing was sent and nothing was saved.</p></div>';
      document.getElementById('regDone').scrollIntoView({ block: 'nearest' });
    });
  }

  /* contact */
  if (page === 'contact') {
    document.getElementById('msgForm').addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(e.target)) return;
      var d = director(e.target.querySelector('input[name=mg]:checked').value);
      document.getElementById('msgDone').innerHTML = '<div class="done"><h3>Thanks, ' + esc(document.getElementById('mname').value.split(' ')[0]) + '</h3><p style="margin:0">On the live site this would go to ' + d.name + ', ' + d.role + '.</p><p class="form__note" style="margin-top:8px">This is a sample site. Nothing was sent.</p></div>';
    });
  }
})();

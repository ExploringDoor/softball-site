/* Oakland Chargers Baseball Club sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.OC, C = D.club, IMG = window.OCI || {}, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function initials(n) { var p = n.replace(/\(.*?\)/g, '').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  /* Picture box that always keeps the photo's own shape, so nothing is cropped. */
  function pic(id, alt, o) {
    o = o || {}; var d = IMG[id] || [4, 3];
    var ratio = o.ratio || (d[0] + ' / ' + d[1]);
    var style = o.h ? 'height:' + o.h + 'px;aspect-ratio:' + ratio : 'aspect-ratio:' + ratio;
    return '<div class="pic ' + (o.cls || '') + '" style="' + style + '"' + (o.zoom ? ' data-full="img/' + id + '.webp" data-cap="' + esc(o.cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '>' +
      '<img src="img/' + id + '.webp" alt="' + esc(alt || '') + '" width="' + d[0] + '" height="' + d[1] + '"' + (o.eager ? '' : ' loading="lazy"') + (o.pos ? ' style="object-position:' + o.pos + '"' : '') + '></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function titleLine(t) { return (t[3] === 'C' ? 'Champions' : 'Runner-up'); }
  function titleAlt(t) { return "'" + t[0] + ' ' + t[1] + ', ' + t[2] + ' ' + (t[3] === 'C' ? 'champions' : 'runner-up'); }
  function teamTitles(t) { return D.titles.filter(function (x) { return t.lineage.indexOf(x[0] + ' ' + x[1]) > -1; }); }
  function hsPlayers() {
    var out = [];
    D.teams.filter(function (t) { return t.hs; }).forEach(function (t) { t.roster.forEach(function (n) { out.push({ name: n, id: slug(n), team: t, f: D.playerFacts[n] || {} }); }); });
    return out;
  }
  var nChamp = D.titles.filter(function (t) { return t[3] === 'C'; }).length, nRu = D.titles.length - nChamp;

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['training.html', 'Training'], ['camps.html', 'Camps']];
  var MORE = [['coaches.html', 'Coaches and Board'], ['facility.html', 'The Dish'], ['golf.html', 'Golf Scramble'], ['sponsors.html', 'Sponsors'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<div class="bar2"></div><header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Oakland Chargers home"><img src="img/logo.png" alt="" width="653" height="617"><div><b>Oakland Chargers</b><span>Baseball Club</span></div></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<div class="dd"><button type="button" aria-haspopup="true">More</button><div class="dd__list">' + MORE.map(a).join('') + '</div></div></nav>' +
      '<a class="btn btn--orange btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i>Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/logo.png" alt="Oakland Chargers" width="653" height="617"><button class="sheet__x" id="menuX">Close</button></div>' +
      '<div class="sheet__big"><a href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div></div>';
  }
  function footer() {
    var links = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['schedule.html', 'Results'], ['alumni.html', 'Alumni'], ['camps.html', 'Camps'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']];
    return '<footer class="ft"><div class="wrap"><div class="ft__in"><img src="img/logo.png" alt="Oakland Chargers" width="653" height="617" loading="lazy">' +
      '<nav aria-label="Footer">' + links.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<span><a href="mailto:' + C.email + '">' + C.email + '</a></span></div>' +
      '<p class="ft__note">Sample site built for Oakland Chargers Baseball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function ph(title, sub, crumb, pre) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">' + crumb[1] + '</a></p>' : eyebrow('Oakland Chargers Baseball Club')) + (pre || '') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section><div class="point" aria-hidden="true"></div>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function shead(eb, h, p, link) { return '<div class="shead"><div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function fld(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function sel(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function tcard(t) {
    return '<div class="tcard">' + pic('champs/' + t[4], titleAlt(t), { h: 230, zoom: 1 }) +
      '<div class="tcard__t"><span class="tag' + (t[3] === 'C' ? '' : ' tag--l') + '">' + titleLine(t) + '</span></div><div class="tcard__t"><div><b>' + esc(t[2]) + '</b><span>' + esc(t[1]) + ', 20' + t[0] + ' season</span></div></div></div>';
  }
  function tmCard(t) {
    return '<a class="tm" href="team.html?id=' + t.id + '"><div class="plate">' + t.age + '</div><div><b>' + esc(t.name) + '</b><span>Head coach: ' + esc(t.coach) + '</span><span' + (t.open ? ' class="open"' : '') + '>' + (t.open ? 'Roster spot open' : t.roster.length + ' players') + '</span></div><i class="tm__go"></i></a>';
  }
  function alumCard(a) {
    var top = a.photo ? pic('alumni/' + a.photo, a.name, { ratio: '4 / 5' }) : '<div class="ac__ini" aria-hidden="true"><span>' + initials(a.name) + '</span></div>';
    return '<article class="ac" data-grad="' + a.grad + '">' + top + '<div class="ac__b"><b>' + esc(a.name) + '</b><span class="col">' + esc(a.college) + '</span><span class="meta">Class of ' + a.grad + ' · ' + esc(a.pos) + ' · ' + esc(a.hs) + ' HS</span>' + (a.draft ? '<span class="dr">Drafted: ' + esc(a.draft) + '</span>' : '') + '</div></article>';
  }
  function sponsorRow() {
    var all = []; D.sponsors.forEach(function (g) { g[1].forEach(function (s) { all.push(s); }); });
    return '<div class="sprow">' + all.map(function (s) { return '<img src="img/sponsors/' + s[1] + '.webp" alt="' + esc(s[0]) + '" loading="lazy">'; }).join('') + '</div>';
  }
  function done(title, text) { return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3><p>' + text + '</p><p class="note" style="margin:0">This is a sample site. Nothing was sent, saved or charged.</p></div>'; }

  var P = {};

  P.home = function () {
    var latest = D.titles.slice(0, 10), alFaces = D.alumni.filter(function (a) { return a.photo && a.src === 'college'; }).slice(-6);
    var ages = []; D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    return '<section class="hero"><div class="hero__grid">' +
      '<div class="hero__pic"><img src="img/photos/celebrate.webp" alt="Oakland Chargers players celebrate on the field" width="1024" height="682"></div>' +
      '<div class="hero__txt">' + eyebrow(C.area) + '<h1>Push Forward. <em>Build Champions.</em></h1>' +
      '<p class="hero__sub">Non-profit, player-first travel baseball since 2005. Fifteen teams from 7U to 18U, training year-round at The Dish in Waterford.</p>' +
      '<div class="btns"><a class="btn btn--orange" href="teams.html">2027 Teams</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div>' +
      '</div></section><div class="point" aria-hidden="true"></div>' +
      sec('sec--tight', '<div class="facts"><div><b>2005</b><span>Founded as the Orion Chargers</span></div><div><b>15</b><span>Teams for 2027, 7U to 18U</span></div><div><b>' + nChamp + '</b><span>Titles in the Champions Circle since 2025</span></div><div><b>34,000</b><span>Square feet at The Dish</span></div></div>') +
      sec('sec--white', shead('Champions Circle', 'Banners, not promises', nChamp + ' tournament and league titles and ' + nRu + ' runner-up finishes since the 2025 season. Tap any photo to open it.', ['schedule.html#results', 'All results']) +
        '<div class="rail">' + latest.map(tcard).join('') + '</div>') +
      sec('', shead('2027 teams', 'Find your team', 'Every team has its own page with the roster and the titles that group has won.', ['teams.html', 'All 15 teams']) +
        '<div class="tq">' + D.teams.map(function (t) { return '<a href="team.html?id=' + t.id + '"><div class="plate">' + t.age + '</div><span><b>' + esc(t.name.replace(t.age + ' ', '')) + '</b>' + (t.open ? '<i>Spot open</i>' : '<em>' + t.roster.length + ' players</em>') + '</span></a>'; }).join('') + '</div>') +
      sec('sec--deep', '<div class="split"><div>' + eyebrow('The Charger Difference') + '<h2>Built around the player</h2><ul class="ticks" style="margin-top:20px">' + D.difference.map(function (d) { return '<li><b>' + d[0] + '</b>' + d[1] + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--orange" href="training.html">Training staff</a><a class="btn btn--line" href="facility.html">See The Dish</a></div></div>' +
        '<figure>' + pic('facility/turf', 'The turf at The Dish, the Chargers training facility', { zoom: 1 }) + '<figcaption>The Dish at 2SP Waterford North: 105 by 150 feet of flex turf, seven batting cages, a pitching cage and a HitTrax cage.</figcaption></figure></div>') +
      '<div class="point" aria-hidden="true"></div>' +
      sec('sec--white', '<div class="split split--r"><div>' + eyebrow('For college coaches') + '<h2>Players and alumni, one tap away</h2><p class="lede" style="margin-top:14px">Every 15U to 18U Charger has a profile page a coach can open from a text. The alumni page shows where Chargers have gone on to play, from Duke and Michigan State to two drafted pros.</p>' +
        '<div class="faces" style="margin-top:8px">' + alFaces.map(function (a) { return pic('alumni/' + a.photo, a.name, { ratio: '4 / 5' }); }).join('') + '</div>' +
        '<div class="btns"><a class="btn btn--green" href="players.html">Players board</a><a class="btn btn--line" href="alumni.html">' + D.alumni.length + ' alumni</a></div></div>' +
        '<figure>' + pic('champs/26-17u-mott-exposure', '2026 17U Chargers, GFABSA Exposure at Mott CC champions', { zoom: 1 }) + '<figcaption>2026 17U, champions of the GFABSA Exposure at Mott CC.</figcaption></figure></div>') +
      sec('', shead('Get involved', 'Camps, golf and tryouts') + '<div class="grid g3">' +
        '<a class="card" href="camps.html" style="text-decoration:none;color:inherit"><span class="tag tag--g">Camp</span><h3 style="margin:12px 0 8px">Spring Fundamentals Camp</h3><p>Hitting, pitching and defense for ages 7 to 12 at The Dish. $' + D.camp.price + ' per player.</p><span class="more">Sign up</span></a>' +
        '<a class="card" href="golf.html" style="text-decoration:none;color:inherit"><span class="tag tag--g">Fundraiser</span><h3 style="margin:12px 0 8px">Chargers Golf Scramble</h3><p>A day of golf, food and raffles at Fountains Golf Course in Clarkston that supports the club.</p><span class="more">Golfers and sponsors</span></a>' +
        '<a class="card" href="tryouts.html" style="text-decoration:none;color:inherit"><span class="tag">Open spots</span><h3 style="margin:12px 0 8px">2027 tryouts</h3><p>8U and 18U are each looking for one or two more players. Private tryouts can be arranged.</p><span class="more">Tryout info</span></a></div>') +
      sec('sec--white', '<div class="split"><figure>' + pic('photos/lineup-backs', 'Chargers lined up along the baseline', { zoom: 1 }) + '</figure><div>' + eyebrow('From Chargers families') + '<div class="grid">' + D.voices.map(function (v) { return '<blockquote class="q"><p>"' + v[0] + '"</p><cite>' + v[1] + ', from a post the club shares on its site</cite></blockquote>'; }).join('') + '</div></div></div>') +
      sec('sec--tight', '<p class="eyebrow" style="justify-content:center">Thank you to our sponsors</p>' + sponsorRow() + '<p style="text-align:center;margin:22px 0 0"><a class="more" href="sponsors.html">All sponsors</a></p>');
  };

  P.teams = function () {
    var ages = []; D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    function block(label, list) { return '<h2 class="agehead">' + label + '</h2><div class="grid g3">' + list.map(tmCard).join('') + '</div>'; }
    return ph('2027 Teams', 'Fifteen teams from 7U to 18U. Ages are as of ' + C.ageDate + '. Tap a team for its roster, coach and titles.') +
      sec('', block('High school: 15U to 18U', D.teams.filter(function (t) { return t.hs; })) + block('13U and 14U', D.teams.filter(function (t) { return t.age === '13U' || t.age === '14U'; })) +
        block('9U to 12U', D.teams.filter(function (t) { return ['9U', '10U', '11U', '12U'].indexOf(t.age) > -1; })) + block('7U and 8U', D.teams.filter(function (t) { return t.age === '7U' || t.age === '8U'; }))) +
      sec('sec--white', '<div class="split"><figure>' + pic('photos/banner-line', 'Chargers players lined up in front of the club banner', { zoom: 1 }) + '</figure><div>' + eyebrow('Want to be a Charger?') + '<h2>Two teams have room</h2><p class="lede" style="margin-top:14px">8U is looking for one or two more players. 18U is looking for one or two athletes, pitching preferred, or pitcher-onlys. Every other 2027 team is complete.</p><div class="btns"><a class="btn btn--orange" href="tryouts.html">Tryout info</a></div></div></div>');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[D.teams.length - 1], tt = teamTitles(t), photo = t.photo || (tt[0] && 'champs/' + tt[0][4]);
    document.title = t.name + ' | Oakland Chargers Baseball Club';
    var idx = D.teams.indexOf(t), prev = D.teams[idx - 1], next = D.teams[idx + 1];
    var roster;
    if (t.hs) {
      roster = '<table class="ros"><thead><tr><th>Player</th><th>Class</th><th>Pos</th><th><span class="vh">Profile</span></th></tr></thead><tbody>' + t.roster.map(function (n) {
        var f = D.playerFacts[n] || {}, u = 'player.html?id=' + slug(n);
        function c(v) { return '<td class="c"><a href="' + u + '" tabindex="-1">' + (v ? esc(v) : '<span class="vh">Not posted</span>') + '</a></td>'; }
        return '<tr><td class="n"><a href="' + u + '">' + esc(n) + (f.college ? '<small>' + esc(f.college) + '</small>' : '') + '</a></td>' + c(f.grad) + c(f.pos) + '<td class="go"><a href="' + u + '" tabindex="-1" aria-hidden="true"><i></i></a></td></tr>';
      }).join('') + '</tbody></table><p class="note" style="margin-top:12px">Tap a player for his profile page. Class, position and college show here as soon as the club posts them. Today the club lists those details for two of these players, on its alumni page.</p>';
    } else {
      roster = '<ul class="names">' + t.roster.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul><p class="note" style="margin-top:12px">Players 14U and under are shown by first name and last initial. Jersey numbers appear here once the club adds them.</p>';
    }
    var cap = t.photo ? '2027 ' + t.name + ', Legacy Spooktober champions.' : (tt[0] ? (t.up ? 'The club\'s 20' + tt[0][0] + ' ' + tt[0][1] + ' team, ' : '20' + tt[0][0] + ' ' + tt[0][1] + ', ') + tt[0][2] + (tt[0][3] === 'C' ? ' champions.' : ' runner-up.') : '');
    var titles = tt.length ? sec('sec--white', shead('Champions Circle', t.up ? 'Moving up from ' + t.up : 'This group\'s hardware', (t.up ? 'What the club\'s 2026 ' + t.up + ' team won on the way up to ' + t.age + '. Results shown are highlights.' : 'Titles and runner-up finishes listed by the club for Coach ' + esc(t.coach.split(' ').pop()) + '\'s teams. Results shown are highlights.') + (t.rec ? ' ' + t.rec : '')) + '<div class="rail">' + tt.map(tcard).join('') + '</div>') : '';
    return ph(esc(t.name), 'Head coach: ' + esc(t.coach) + '. ' + (t.note ? t.note + ' ' : '') + '2027 season.', ['teams.html', 'All teams'], '<div class="ph__row" style="margin-bottom:14px"><div class="plate plate--o plate--lg">' + t.age + '</div><span class="tag' + (t.open ? '' : ' tag--l') + '" style="' + (t.open ? '' : 'border-color:rgba(255,255,255,.3);color:#cfe0d4') + '">' + esc(t.status) + '</span></div>') +
      sec('', '<div class="pl__grid"><div>' + shead('Roster', t.roster.length + ' players') + roster + '</div><div>' +
        (photo ? '<figure style="margin-bottom:20px">' + pic(photo, cap, { zoom: 1 }) + '<figcaption>' + cap + '</figcaption></figure>' : '') +
        '<div class="card"><h3>Team details</h3><div class="rows" style="margin-top:14px"><div class="row"><b>Coach</b><span>' + esc(t.coach) + '</span></div><div class="row"><b>Train</b><span>The Dish at 2SP Waterford North, with 24/7 access for players</span></div><div class="row"><b>Games</b><span>The club has not posted the 2027 calendar yet. Dates will show here.</span></div>' + (t.open ? '<div class="row"><b>Open</b><span class="open">' + esc(t.status) + '</span></div>' : '') + '</div>' +
        '<div class="btns">' + (t.open ? '<a class="btn btn--orange btn--sm" href="tryouts.html?age=' + t.age + '#signup">Ask about a tryout</a>' : '') + '<a class="btn btn--line btn--sm" href="schedule.html">Schedule and results</a></div></div></div></div>') +
      titles +
      sec('sec--tight', '<div class="btns" style="margin:0;justify-content:space-between">' + (prev ? '<a class="btn btn--line btn--sm" href="team.html?id=' + prev.id + '">' + esc(prev.name) + '</a>' : '<span></span>') + (next ? '<a class="btn btn--line btn--sm" href="team.html?id=' + next.id + '">' + esc(next.name) + '</a>' : '') + '</div>');
  };

  P.players = function () {
    var all = hsPlayers(), tms = D.teams.filter(function (t) { return t.hs; });
    return ph('Players Board', 'Every Charger on a 15U to 18U roster for 2027. Built for college coaches: filter by team, tap a name, see the profile.') +
      sec('', '<div class="chips" id="pf"><button class="chip" aria-pressed="true" data-t="">All ' + all.length + '</button>' + tms.map(function (t) { return '<button class="chip" aria-pressed="false" data-t="' + t.id + '">' + t.age + '</button>'; }).join('') + '<button class="chip" aria-pressed="false" data-t="committed">College listed</button></div>' +
        '<table class="ros" id="pb"><thead><tr><th>Player</th><th>Team</th><th>Class</th><th>Pos</th></tr></thead><tbody>' + all.map(function (p) {
          var u = 'player.html?id=' + p.id;
          function c(v) { return '<td class="c"><a href="' + u + '" tabindex="-1">' + (v ? esc(v) : '<span class="vh">Not posted</span>') + '</a></td>'; }
          return '<tr data-t="' + p.team.id + '"' + (p.f.college ? ' data-c="1"' : '') + '><td class="n"><a href="' + u + '">' + esc(p.name) + (p.f.college ? '<small>' + esc(p.f.college) + '</small>' : '') + '</a></td>' + c(p.team.age) + c(p.f.grad) + c(p.f.pos) + '</tr>';
        }).join('') + '</tbody></table>' +
        '<p class="note" style="margin-top:12px">Names and teams come from the club\'s public rosters. Class, position and college are shown only where the club has published them.</p>') +
      sec('sec--white', '<div class="split"><div>' + eyebrow('What a full profile looks like') + '<h2>One link a coach can open</h2><p class="lede" style="margin-top:14px">Grad year, positions, measurables, academics, a coach\'s note and the summer schedule, on one page that loads fast on a phone. Families fill it in. The club approves it.</p><div class="btns"><a class="btn btn--green" href="player.html?id=sample">Open the sample profile</a></div></div>' +
        '<a class="card" href="player.html?id=sample" style="text-decoration:none;color:inherit;display:flex;gap:16px;align-items:center"><div class="ini ini--o" style="flex:none">SP</div><div><span class="smp">Sample</span><h3 style="margin:8px 0 4px">Sample Player</h3><p style="margin:0">Class of 2028 · SS / RHP · 17U</p></div></a></div>');
  };

  P.player = function () {
    var id = qs('id') || 'sample', S = D.samplePlayer;
    if (id === 'sample') {
      document.title = 'Sample Player profile | Oakland Chargers Baseball Club';
      return ph('Sample Player', 'Class of ' + S.grad + ' · ' + S.pos + ' · Bats / throws ' + S.bt + ' · ' + S.team, ['players.html', 'Players board'], '<div class="ph__row" style="margin-bottom:14px"><div class="plate plate--o plate--lg">' + S.num + '</div>' + smp('Sample profile. Not a real player.') + '</div>') +
        sec('', '<div class="pl__grid"><div><h2 style="margin-bottom:16px">Measurables ' + smp() + '</h2><div class="kv">' + S.measurables.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
          '<h2 style="margin:34px 0 12px">Coach\'s note ' + smp() + '</h2><blockquote class="q"><p>"' + S.note + '"</p><cite>Head coach, ' + S.team + '</cite></blockquote>' +
          '<h2 style="margin:34px 0 12px">Where to see him ' + smp() + '</h2><div class="grid">' + S.events.map(function (e) { return '<div class="ev"><div class="plate"><small>' + e[0].split(' ')[0].slice(0, 4) + '</small>27</div><div><b>' + e[1] + '</b><span>' + e[0] + '</span></div></div>'; }).join('') + '</div></div>' +
          '<div><div class="card"><h3>Profile ' + smp() + '</h3><div class="rows" style="margin-top:14px"><div class="row"><b>Class</b><span>' + S.grad + '</span></div><div class="row"><b>Pos</b><span>' + S.pos + '</span></div><div class="row"><b>B / T</b><span>' + S.bt + '</span></div><div class="row"><b>School</b><span>' + S.academics + '</span></div></div>' +
          '<div class="btns"><a class="btn btn--orange btn--sm" href="contact.html">Ask the club about this player</a></div><p class="note" style="margin:14px 0 0">College coaches reach players through the club. No player phone numbers or emails are shown on this site.</p></div>' +
          '<div class="card" style="margin-top:16px"><h3>How this page gets filled in</h3><p style="margin:10px 0 0">The family enters the details on a phone. The head coach adds a note and approves it. A real profile shows only what the family and the club choose to publish.</p></div></div></div>');
    }
    var p = hsPlayers().filter(function (x) { return x.id === id; })[0];
    if (!p) return ph('Player not found', 'That profile does not exist.', ['players.html', 'Players board']) + sec('', '<a class="btn btn--green" href="players.html">Back to the players board</a>');
    document.title = p.name + ' | Oakland Chargers Baseball Club';
    var f = p.f, tt = teamTitles(p.team);
    function kv(k, v) { return '<div><span>' + k + '</span><b' + (v ? '' : ' class="dim"') + '>' + (v ? esc(v) : 'Not posted yet') + '</b></div>'; }
    return ph(esc(p.name), esc(p.team.name) + ' · 2027 season · Head coach: ' + esc(p.team.coach), ['team.html?id=' + p.team.id, p.team.name + ' roster'], '<div class="ph__row" style="margin-bottom:14px"><div class="plate plate--o plate--lg">' + initials(p.name) + '</div>' + (f.college ? '<span class="tag">College: ' + esc(f.college) + '</span>' : '') + '</div>') +
      sec('', '<div class="pl__grid"><div><h2 style="margin-bottom:16px">Profile</h2><div class="kv">' + kv('Team', p.team.name) + kv('Class', f.grad) + kv('Position', f.pos) + kv('College', f.college) + kv('Bats / throws', '') + kv('Measurables', '') + '</div>' +
        '<p class="note" style="margin-top:12px">' + (f.college ? 'Class, position and college are as listed on the club\'s alumni page. ' : '') + 'This page shows only what the club has published. The rest appears when the family and the club add it. <a href="player.html?id=sample">See a filled-in sample profile.</a></p></div>' +
        '<div><div class="card"><h3>For college coaches</h3><p style="margin:10px 0 0">To ask about ' + esc(p.name.split(' ')[0]) + ', contact the club. Coach ' + esc(p.team.coach.split(' and ')[0]) + ' or the club president will get back to you.</p><div class="btns"><a class="btn btn--orange btn--sm" href="contact.html">Contact the club</a><a class="btn btn--line btn--sm" href="team.html?id=' + p.team.id + '">' + p.team.age + ' roster</a></div></div></div></div>') +
      (tt.length ? sec('sec--white', shead('Champions Circle', 'Moving up from ' + p.team.up, 'What the club\'s 2026 ' + p.team.up + ' team won. Results shown are highlights.') + '<div class="rail">' + tt.map(tcard).join('') + '</div>') : '');
  };

  P.alumni = function () {
    var years = []; D.alumni.forEach(function (a) { if (years.indexOf(a.grad) < 0) years.push(a.grad); });
    var pros = D.alumni.filter(function (a) { return a.draft; });
    return ph('Alumni', 'Chargers who went on to play in college and beyond. The club lists players with two or more years as a Charger and at least one as a teenager.') +
      sec('', '<div class="grid g2" style="margin-bottom:34px">' + pros.map(function (a) { return '<div class="card" style="display:flex;gap:16px;align-items:center;border-left:6px solid var(--orange)">' + (a.photo ? '<div style="flex:none;width:96px">' + pic('alumni/' + a.photo, a.name, { ratio: '4 / 5' }) + '</div>' : '<div class="ini" style="flex:none">' + initials(a.name) + '</div>') + '<div><span class="tag">MLB Draft</span><h3 style="margin:9px 0 4px">' + esc(a.name) + '</h3><p style="margin:0;font-size:15.5px">' + esc(a.draft) + '.<br>' + esc(a.college) + '. ' + esc(a.hs) + ' HS, ' + a.grad + '.</p></div></div>'; }).join('') + '</div>' +
        shead('College Chargers', D.alumni.length + ' alumni and counting', 'Classes of 2004 through 2027.') +
        '<div class="al">' + D.alumni.slice().reverse().sort(function (a, b) { return (b.photo ? 1 : 0) - (a.photo ? 1 : 0); }).map(alumCard).join('') + '</div>' +
        '<p class="note" style="margin-top:16px">Names, classes, positions, high schools and colleges are as listed on the club\'s alumni page. Photos are the club\'s own. Players without a matching photo show initials.</p>') +
      sec('sec--white', '<div class="split"><div>' + eyebrow('Next up') + '<h2>The 2027 high school teams</h2><p class="lede" style="margin-top:14px">Four teams, 15U through 18U. See who is playing now.</p><div class="btns"><a class="btn btn--green" href="players.html">Players board</a></div></div><figure>' + pic('champs/26-17u-fall-wood-bat', '2026 17U Chargers, GFABSA Fall Wood Bat League champions', { zoom: 1 }) + '<figcaption>2026 17U, GFABSA Fall Wood Bat League champions.</figcaption></figure></div>');
  };

  P.schedule = function () {
    return ph('Schedule and Results', 'The 2027 calendar and every title in the Champions Circle.') +
      sec('', shead('2027 calendar', 'What is coming up ' + smp('Sample dates'), 'The club has not posted its 2027 calendar yet. The rows below are made-up examples that show how the schedule looks once it is loaded. Each team page gets its own filtered list.') +
        '<div class="grid g2">' + D.sampleSchedule.map(function (e) { var a = e[0].split('-'); return '<div class="ev"><div class="plate"><small>' + MON[+a[1] - 1] + '</small>' + (+a[2]) + '</div><div><b>' + esc(e[1]) + ' ' + smp() + '</b><span>' + esc(e[2]) + ' · ' + esc(e[3]) + '</span></div></div>'; }).join('') + '</div>') +
      sec('sec--white', shead('Results', 'The Champions Circle', nChamp + ' titles and ' + nRu + ' runner-up finishes, as listed by the club. Results shown are highlights, not every game.') +
        '<div class="chips" id="rf"><button class="chip" aria-pressed="true" data-s="">All ' + D.titles.length + '</button><button class="chip" aria-pressed="false" data-s="C">Champions</button><button class="chip" aria-pressed="false" data-s="27">2027</button><button class="chip" aria-pressed="false" data-s="26">2026</button><button class="chip" aria-pressed="false" data-s="25">2025</button></div>' +
        '<div class="wall" id="rw">' + D.titles.map(function (t, i) { return '<div class="wc" data-y="' + t[0] + '" data-k="' + t[3] + '">' + pic('champs/' + t[4], titleAlt(t), { zoom: 1, eager: i < 12 }) + '<div class="wc__b"><span class="tag' + (t[3] === 'C' ? '' : ' tag--l') + '">' + titleLine(t) + '</span><b>' + esc(t[2]) + '</b><span class="t">' + esc(t[1]) + ' · 20' + t[0] + '</span></div></div>'; }).join('') + '</div>', 'results');
  };

  function ageOpts() { var a = []; D.teams.forEach(function (t) { if (a.indexOf(t.age) < 0) a.push(t.age); }); return a; }

  P.tryouts = function () {
    return ph('Tryouts', 'Rosters for the 2027 season are set, with two spots still open. Private tryouts can be arranged as needed.') +
      sec('', '<div class="pl__grid"><div>' + shead('Where each age group stands', '2027 status') + '<div class="rows">' + D.tryoutStatus.map(function (s) { return '<div class="row"><b>' + s[0] + '</b><span' + (s[2] ? ' class="open"' : '') + '>' + s[1] + (s[3] ? ' (' + s[3] + ')' : '') + '</span></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">Ages are as of ' + C.ageDate + '.</p></div>' +
        '<div><a class="flyer" href="img/flyers/tryouts-2027.webp" data-full="img/flyers/tryouts-2027.webp" data-cap="The club\'s 2027 organizational tryouts flyer">' + pic('flyers/tryouts-2027', 'The club\'s 2027 organizational tryouts flyer') + '</a><p class="note" style="margin-top:8px">The club\'s flyer. Tap to open.</p>' +
        '<div class="card" style="margin-top:16px"><h3>Questions</h3><p style="margin:10px 0 0">' + C.president + ', Oakland Chargers President<br><a href="mailto:' + C.email + '">' + C.email + '</a><br><a href="tel:' + C.phone.replace(/\D/g, '') + '">' + C.phone + '</a></p></div></div></div>') +
      sec('sec--white', shead('How it ran', 'The 2027 organizational tryouts', 'Held in June and July 2026. Next summer\'s dates will be posted here when the club sets them.') +
        '<div class="rows">' + D.tryoutSites.map(function (s) { return '<div class="row" style="grid-template-columns:96px 1fr"><b>' + s[0] + '</b><span><strong>' + s[1] + '</strong><br>' + s[2] + '</span></div>'; }).join('') + '</div>') +
      '<section class="sec sec--deep" id="signup"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('Tryout sign-up') + '<h2>Ask for a tryout</h2><p class="lede" style="margin-top:14px">Tell the club who your player is. For the two open spots, or to be on the list when a team needs a player.</p><ul class="ticks" style="margin-top:18px">' + D.difference.slice(0, 3).map(function (d) { return '<li><b>' + d[0] + '</b>' + d[1] + '</li>'; }).join('') + '</ul></div>' +
        '<form class="form sample-form" data-done="Thanks. In the real site, the club would now have your tryout request." novalidate><div class="form__2">' + fld('t_first', 'Player first name', 'text', 'required autocomplete="off"') + fld('t_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="form__2">' + sel('t_age', '2027 age group', ageOpts()) + fld('t_pos', 'Positions') + '</div>' + fld('t_team', 'Current team') + '<div class="form__2">' + fld('t_parent', 'Parent or guardian', 'text', 'required') + fld('t_phone', 'Parent phone', 'tel') + '</div>' + fld('t_email', 'Parent email', 'email', 'required') + '<button class="btn btn--orange" type="submit">Send tryout request</button>' + formNote() + '</form></div></div></section>';
  };

  P.register = function () {
    return ph('Register', 'Made a team? This is where a family would accept the spot and fill in the season paperwork.') +
      sec('', '<div class="split" style="align-items:start"><div>' + eyebrow('2027 season') + '<h2>Accept your roster spot ' + smp() + '</h2><p class="lede" style="margin-top:14px">One form per player. No payment is taken on this page.</p><ul class="ticks" style="margin-top:18px"><li><b>All-inclusive</b>The Chargers are an all-inclusive, non-profit club. Player development comes before profit.</li><li><b>Training is part of it</b>24/7 facility access, professional instruction and 2SP speed and agility come with the season.</li><li><b>Fees</b>The club does not post season fees publicly, so none are shown here.</li></ul></div>' +
        '<div class="panel sec--deep"><form class="form sample-form" data-done="Thanks. In the real site, the club would now have this registration." novalidate><div class="form__2">' + fld('r_first', 'Player first name', 'text', 'required autocomplete="off"') + fld('r_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="form__2">' + sel('r_team', 'Team', D.teams.map(function (t) { return t.name; })) + sel('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="form__2">' + fld('r_num', 'Jersey number, first choice', 'text', 'inputmode="numeric" maxlength="2"') + fld('r_num2', 'Second choice', 'text', 'inputmode="numeric" maxlength="2"') + '</div><div class="form__2">' + fld('r_parent', 'Parent or guardian', 'text', 'required') + fld('r_phone', 'Parent phone', 'tel') + '</div>' + fld('r_email', 'Parent email', 'email', 'required') + '<div class="fld"><label for="r_notes">Anything the coach should know</label><textarea id="r_notes"></textarea></div><button class="btn btn--orange" type="submit">Submit registration</button>' + formNote() + '</form></div></div>');
  };

  P.camps = function () {
    var K = D.camp;
    return ph('Camps and Clinics', 'The Spring Fundamentals Camp at The Dish: hitting, pitching and defense with Chargers coaches. $' + K.price + ' per player.') +
      sec('', '<div class="pl__grid"><div>' + shead('Spring Fundamentals Camp', 'Develop. Compete. Charge.') +
        '<div class="grid g2">' + K.sessions.map(function (s) { return '<div class="card"><span class="tag tag--g">' + s.teams + '</span><h3 style="margin:12px 0 6px">' + s.ages + '</h3><p style="margin:0">' + s.time + '</p></div>'; }).join('') + '</div>' +
        '<div class="rows" style="margin-top:20px"><div class="row"><b>When</b><span>The 2026 camp was ' + K.last + '. The 2027 date will be posted here.</span></div><div class="row"><b>Where</b><span>' + K.where + '</span></div><div class="row"><b>Stations</b><span>' + K.stations.join(', ') + '</span></div><div class="row"><b>Cost</b><span>$' + K.price + ' per player</span></div></div></div>' +
        '<div><a class="flyer" href="img/flyers/camp-2026.webp" data-full="img/flyers/camp-2026.webp" data-cap="The club\'s 2026 camp flyer">' + pic('flyers/camp-2026', 'The club\'s 2026 Spring Fundamentals Camp flyer') + '</a><p class="note" style="margin-top:8px">The club\'s 2026 flyer. Tap to open.</p></div></div>') +
      '<section class="sec sec--deep" id="signup"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('Camp sign-up') + '<h2>Save a spot</h2><p class="lede" style="margin-top:14px">Pick the age group, add your players and see the total before you send it. Today the club takes camp sign-ups by email. This is how it could work on the site.</p><figure style="margin-top:20px">' + pic('facility/f2a', 'Batting cages at The Dish', { zoom: 1 }) + '<figcaption>The cages at The Dish, where camp is held.</figcaption></figure></div>' +
        '<form class="form" id="campForm" novalidate><p class="step"><i>1</i>Age group</p><div class="seg" role="radiogroup" aria-label="Age group">' + K.sessions.map(function (s, i) { return '<label><input type="radio" name="c_s" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + s.ages + '<small>' + s.time + '</small></span></label>'; }).join('') + '</div>' +
        '<p class="step"><i>2</i>How many players</p><div><div class="count"><button type="button" data-d="-1" aria-label="One fewer player">-</button><output id="c_n" aria-live="polite">1</output><button type="button" data-d="1" aria-label="One more player">+</button></div></div><div id="c_names" class="form"></div>' +
        '<p class="step"><i>3</i>Parent or guardian</p><div class="form__2">' + fld('c_parent', 'Name', 'text', 'required') + fld('c_phone', 'Phone', 'tel') + '</div>' + fld('c_email', 'Email', 'email', 'required') +
        '<div class="total"><span id="c_line">1 player x $' + K.price + '</span><b id="c_total">$' + K.price + '</b></div><button class="btn btn--orange" type="submit">Reserve camp spot</button>' + formNote() + '</form></div></div></section>' +
      sec('sec--white', '<div class="split"><div>' + eyebrow('Year-round') + '<h2>Training for Chargers players</h2><p class="lede" style="margin-top:14px">Off-season pitching, hitting, fielding, catching and 2SP speed work are part of being a Charger.</p><div class="btns"><a class="btn btn--green" href="training.html">Training and staff</a></div></div><figure>' + pic('photos/dugout', 'Chargers players in the dugout', { zoom: 1 }) + '</figure></div>');
  };

  function personCard(s) {
    return '<article class="person">' + (s.photo ? pic('staff/' + s.photo, s.name, { ratio: '4 / 5', pos: '50% 0' }) : '<div class="ini" aria-hidden="true">' + initials(s.name) + '</div>') + '<div><h3>' + esc(s.name) + '</h3><p class="role">' + esc(s.role) + '</p>' + s.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '</div></article>';
  }

  P.training = function () {
    var F = D.facility;
    return ph('Training', 'Org development training at The Dish. Part of the all-inclusive, performance driven Charger Difference.') +
      sec('', '<div class="split" style="align-items:start"><div>' + shead('What every Charger gets', 'Off-season work that carries the season') + '<div class="rows">' + D.development.map(function (d) { return '<div class="row" style="grid-template-columns:1fr"><span><strong style="font:800 18px/1.2 var(--disp);color:var(--ink);display:block">' + d[0] + '</strong>' + d[1] + '</span></div>'; }).join('') + '</div><p style="margin-top:16px">The off-season work with these trainers is the foundation for Chargers athletes to compete at the highest level.</p></div>' +
        '<figure>' + pic('facility/f4b', 'The 2SP gym at The Dish', { zoom: 1 }) + '<figcaption>2SP is on site with a 3,500 square foot gym.</figcaption></figure></div>') +
      sec('sec--white', shead('OCBC staff', 'The instructors') + '<div class="grid g2">' + D.staff.map(personCard).join('') + '</div>') +
      sec('', shead('Training partners', 'Who we train with') + '<div class="sp">' + D.partners.map(function (p) { return (p[2] ? '<a href="' + p[2] + '" rel="noopener" target="_blank">' : '<div>') + '<img src="img/sponsors/' + p[1] + '.webp" alt="' + esc(p[0]) + '" loading="lazy">' + (p[2] ? '</a>' : '</div>'); }).join('') + '</div><div class="btns"><a class="btn btn--green" href="facility.html">Tour The Dish</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div>');
  };

  P.facility = function () {
    var F = D.facility;
    return ph('The Dish', 'The Oakland Chargers training facility, in conjunction with 2SP, in Waterford. A central home for all Chargers training, for every age group.') +
      sec('', '<div class="split"><figure>' + pic('facility/turf', 'The flex turf at The Dish', { zoom: 1, eager: 1 }) + '</figure><div>' + eyebrow('Where we train') + '<h2>' + F.at + '</h2><p class="lede" style="margin-top:12px">' + F.address + '</p><div class="kv" style="margin-top:8px">' + F.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span style="margin-top:5px">' + f[1] + '</span></div>'; }).join('') + '</div><div class="btns"><a class="btn btn--green" href="' + F.map + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--line" href="training.html">Training staff</a></div></div></div>') +
      sec('sec--white', shead('Look around', 'Inside the building', 'Tap a photo to open it.') + '<div class="pg">' + F.photos.slice(1).map(function (p) { return pic(p, 'Inside The Dish', { zoom: 1 }); }).join('') + '</div>') +
      sec('sec--deep', '<div class="split"><div>' + eyebrow('24/7 access') + '<h2>Train on your schedule</h2><p class="lede" style="margin-top:14px">Chargers players have facility access around the clock, all year. No limits, no barriers.</p></div><ul class="ticks">' + D.difference.slice(1, 4).map(function (d) { return '<li><b>' + d[0] + '</b>' + d[1] + '</li>'; }).join('') + '</ul></div>');
  };

  P.golf = function () {
    var G = D.golf;
    return ph('Golf Scramble', 'The Chargers Golf Outing: a day of golf, food and fun that supports a non-profit youth baseball club.') +
      sec('', '<div class="pl__grid"><div>' + shead('Chargers Golf Outing', 'Support youth baseball') +
        '<div class="rows"><div class="row"><b>When</b><span>The 2026 outing was ' + G.last + '. The 2027 date will be posted here.</span></div><div class="row"><b>Where</b><span>' + G.course + ', ' + G.address + '. <a href="' + G.map + '" target="_blank" rel="noopener">Directions</a></span></div><div class="row"><b>Times</b><span>' + G.times + '</span></div><div class="row"><b>Cost</b><span>$' + G.team + ' per team, or $' + G.person + ' per person</span></div><div class="row"><b>Day</b><span>' + G.extras.join(' · ') + '</span></div></div>' +
        '<h3 style="margin:26px 0 12px">Sponsorships</h3><div class="grid g2">' + G.sponsors.map(function (s) { return '<div class="ev"><div class="plate" style="font-size:15px;padding-top:16px">$' + s[1] + '</div><div><b>' + s[0] + '</b><span>2026 level</span></div></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">The club is a non-profit. Sponsorship checks are made payable to "Orion Chargers Baseball Club" and mailed to ' + C.mail + '.</p></div>' +
        '<div><a class="flyer" href="img/flyers/golf-2026.webp" data-full="img/flyers/golf-2026.webp" data-cap="The club\'s 2026 Golf Scramble flyer">' + pic('flyers/golf-2026', 'The club\'s 2026 Golf Scramble flyer') + '</a><p class="note" style="margin-top:8px">The club\'s 2026 flyer. Tap to open.</p></div></div>') +
      '<section class="sec sec--deep" id="signup"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('Golf sign-up') + '<h2>Golfers and sponsors</h2><p class="lede" style="margin-top:14px">Enter a foursome or single golfers, add a sponsorship if you like, and see the total. Today the club takes names by email. This is how it could work on the site.</p><figure style="margin-top:20px">' + pic('golf/carts', 'Carts lined up at the Chargers Golf Outing', { zoom: 1 }) + '<figcaption>Carts lined up at the 2025 inaugural outing.</figcaption></figure></div>' +
        '<form class="form" id="golfForm" novalidate><p class="step"><i>1</i>Golfers</p><div class="seg" role="radiogroup" aria-label="Golfers"><label><input type="radio" name="g_k" value="team" checked><span>Team of four<small>$' + G.team + '</small></span></label><label><input type="radio" name="g_k" value="single"><span>Single golfers<small>$' + G.person + ' each</small></span></label><label><input type="radio" name="g_k" value="none"><span>Sponsor only<small>No golfers</small></span></label></div>' +
        '<div id="g_cnt" hidden><div class="count"><button type="button" data-d="-1" aria-label="One fewer golfer">-</button><output id="g_n" aria-live="polite">1</output><button type="button" data-d="1" aria-label="One more golfer">+</button></div></div>' +
        '<div class="fld" id="g_namesw"><label for="g_names">Golfer names</label><textarea id="g_names" placeholder="One name per line"></textarea></div>' +
        '<p class="step"><i>2</i>Sponsorship, optional</p><div class="seg" role="radiogroup" aria-label="Sponsorship"><label><input type="radio" name="g_s" value="0" checked><span>No sponsorship<small>Just golf</small></span></label>' + G.sponsors.map(function (s) { return '<label><input type="radio" name="g_s" value="' + s[1] + '"><span>' + s[0] + '<small>$' + s[1] + '</small></span></label>'; }).join('') + '</div>' +
        '<p class="step"><i>3</i>Contact</p><div class="form__2">' + fld('g_name', 'Name', 'text', 'required') + fld('g_phone', 'Phone', 'tel') + '</div>' + fld('g_email', 'Email', 'email', 'required') +
        '<div class="total"><span id="g_line">Team of four</span><b id="g_total">$' + G.team + '</b></div><button class="btn btn--orange" type="submit">Send golf sign-up</button>' + formNote() + '</form></div></div></section>' +
      sec('sec--white', shead('2025 inaugural outing', 'From the first one', 'Tap a photo to open it.') + '<div class="pg">' + G.photos.slice(1).map(function (p) { return pic(p, 'Chargers Golf Outing 2025', { zoom: 1 }); }).join('') + '</div>');
  };

  P.coaches = function () {
    return ph('Coaches and Board', 'The volunteers and instructors behind 15 Chargers teams.') +
      sec('', '<div class="pl__grid"><div>' + shead('2026-27', 'Head coaches') + '<div class="grid g2">' + D.teams.map(function (t) { return '<a class="tm" href="team.html?id=' + t.id + '"><div class="plate">' + t.age + '</div><div><b>' + esc(t.coach) + '</b><span>' + esc(t.name) + '</span></div><i class="tm__go"></i></a>'; }).join('') + '</div></div>' +
        '<div>' + shead('2026-27', 'Executive board') + '<div class="rows">' + D.board.map(function (b) { return '<div class="row" style="grid-template-columns:1fr"><span><strong style="font:800 19px/1.2 var(--disp);color:var(--ink);display:block">' + b[1] + '</strong>' + b[0] + '</span></div>'; }).join('') + '</div><p class="note" style="margin-top:12px">The club lists its head coaches as the 2026-27 Chargers Board.</p></div></div>') +
      sec('sec--white', shead('OCBC staff', 'Training staff', 'The instructors who run pitching, hitting, fielding and catching development.') + '<div class="grid g2">' + D.staff.map(personCard).join('') + '</div>');
  };

  P.about = function () {
    return ph('About the Chargers', 'A non-profit 501(c)(3) organization that emphasizes developing young men for life through experiences and baseball.') +
      sec('', '<div class="split"><div>' + eyebrow('Our mission') + '<h2>Play hard. Respect the game.</h2><p class="lede" style="margin-top:14px">The Oakland Chargers Baseball Club (OCBC, formerly the Orion Chargers Baseball Club) was formed in 2005 to develop local players as young men and teach them the skills necessary to play and love the game of baseball.</p><p>That includes playing hard, respecting the game, and conducting themselves professionally on and off the field while representing Lake Orion and the surrounding communities. By teaching each player the fundamentals, the goal is to prepare them for higher levels of competition.</p></div><figure>' + pic('photos/team-dusk', 'A Chargers team photo', { zoom: 1, eager: 1 }) + '</figure></div>') +
      sec('sec--white', '<div class="split" style="align-items:start"><div>' + eyebrow('Our journey') + '<h2 style="margin-bottom:24px">History</h2><div class="tl">' + D.history.map(function (h) { return '<div><b>' + h[0] + '</b>' + h[1] + '</div>'; }).join('') + '</div></div><div><img src="img/logo.png" alt="Oakland Chargers logo" width="653" height="617" style="width:min(340px,80%);height:auto;margin:0 auto 20px" loading="lazy"><div class="facts" style="grid-template-columns:1fr 1fr"><div><b>2005</b><span>Founded</span></div><div><b>2021</b><span>Became the Oakland Chargers</span></div><div><b>15</b><span>Teams for 2027</span></div><div><b>' + D.alumni.length + '</b><span>Alumni listed by the club</span></div></div></div></div>') +
      sec('', '<div class="split"><figure>' + pic('photos/miracle-league', 'Seven Chargers players by the Miracle League field sign', { zoom: 1 }) + '<figcaption>Chargers players at the Miracle League field, August 2026. From the club\'s Facebook page.</figcaption></figure><div>' + eyebrow('In the community') + '<h2>Giving time to the Miracle League</h2><p class="lede" style="margin-top:14px">Older Chargers players volunteered at the Miracle League of North Oakland, an adaptive baseball field.</p></div></div>') +
      sec('sec--deep', '<div class="split" style="align-items:start"><div>' + eyebrow('The Charger Difference') + '<h2>What sets the club apart</h2><div class="btns"><a class="btn btn--orange" href="coaches.html">Coaches and board</a><a class="btn btn--line" href="sponsors.html">Sponsors</a></div></div><ul class="ticks">' + D.difference.map(function (d) { return '<li><b>' + d[0] + '</b>' + d[1] + '</li>'; }).join('') + '</ul></div>');
  };

  P.sponsors = function () {
    return ph('Sponsors', 'The businesses that help the Chargers run outstanding programs for every athlete. Tap a logo to visit the sponsor.') +
      sec('', D.sponsors.map(function (g) { return '<h2 class="agehead">' + g[0] + '</h2><div class="sp">' + g[1].map(function (s) { return '<a href="' + s[2] + '" target="_blank" rel="noopener"><img src="img/sponsors/' + s[1] + '.webp" alt="' + esc(s[0]) + '" loading="lazy"></a>'; }).join('') + '</div>'; }).join('') + '<p class="note" style="margin-top:18px">Sponsor list as posted on the club\'s site.</p>') +
      sec('sec--white', '<div class="split"><div>' + eyebrow('Become a sponsor') + '<h2>Put your name behind the Chargers</h2><p class="lede" style="margin-top:14px">The Oakland Chargers are a 501(c)(3) non-profit. Sponsors help keep the focus on player development.</p><div class="btns"><a class="btn btn--orange" href="contact.html">Ask about sponsoring</a><a class="btn btn--line" href="golf.html">Golf Scramble sponsors</a></div></div><figure>' + pic('golf/thanks', 'Thank you to our sponsors sign at the Chargers Golf Outing', { zoom: 1 }) + '</figure></div>');
  };

  P.photos = function () {
    var groups = [['Chargers baseball', D.photos], ['Champions Circle', D.titles.map(function (t) { return ['champs/' + t[4], titleAlt(t)]; })], ['The Dish', D.facility.photos.map(function (p) { return [p, 'Inside The Dish']; })], ['Golf Outing', D.golf.photos.map(function (p) { return [p, 'Chargers Golf Outing 2025']; })]];
    return ph('Photos', 'Chargers teams, title days, the facility and the golf outing. Tap any photo to open it.') +
      groups.map(function (g, i) { return sec(i % 2 ? 'sec--white' : '', shead(g[1].length + ' photos', g[0]) + '<div class="pg">' + g[1].map(function (p, j) { return pic(p[0], p[1], { zoom: 1, eager: i === 0 && j < 2 }); }).join('') + '</div>'); }).join('');
  };

  P.news = function () {
    return ph('News', 'Title days, staff and club updates.') +
      sec('', '<div class="grid">' + D.news.map(function (n) { return '<article class="nw' + (n.portrait ? ' nw--p' : '') + '" id="' + n.id + '">' + pic(n.img, n.title, n.portrait ? { ratio: '4 / 5', pos: '50% 0' } : { zoom: 1 }) + '<div class="nw__b"><div class="nw__m"><span class="tag tag--g">' + n.tag + '</span><span>' + n.when + '</span></div><h3>' + esc(n.title) + '</h3>' + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '</div></article>'; }).join('') + '</div><p class="note" style="margin-top:16px">Written for this sample from facts on the club\'s own pages.</p>');
  };

  P.contact = function () {
    return ph('Contact', 'Questions about tryouts, training or upcoming events? The club would love to hear from you.') +
      sec('', '<div class="split" style="align-items:start"><div><div class="card"><h3>Oakland Chargers Baseball Club</h3><div class="rows" style="margin-top:14px"><div class="row"><b>Email</b><span><a href="mailto:' + C.email + '">' + C.email + '</a></span></div><div class="row"><b>Who</b><span>' + C.president + ', President<br><a href="mailto:' + C.presidentEmail + '">' + C.presidentEmail + '</a><br><a href="tel:' + C.phone.replace(/\D/g, '') + '">' + C.phone + '</a></span></div><div class="row"><b>Mail</b><span>' + C.mail + '</span></div><div class="row"><b>Train</b><span>The Dish at ' + D.facility.at + '<br>' + D.facility.address + '</span></div></div>' +
        '<div class="btns"><a class="btn btn--line btn--sm" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn btn--line btn--sm" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a class="btn btn--line btn--sm" href="' + C.x + '" target="_blank" rel="noopener">X</a><a class="btn btn--line btn--sm" href="' + C.merch + '" target="_blank" rel="noopener">Merch store</a></div></div></div>' +
        '<div class="panel sec--deep"><h3 style="margin-bottom:16px">Send a message</h3><form class="form sample-form" data-done="Thanks. In the real site, the club would now have your message." novalidate><div class="form__2">' + fld('m_name', 'Your name', 'text', 'required') + fld('m_email', 'Email', 'email', 'required') + '</div>' + sel('m_about', 'About', ['Tryouts', 'Training', 'Camps and clinics', 'Golf Scramble', 'Sponsoring the club', 'A player (college coach)', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" required></textarea></div><button class="btn btn--orange" type="submit">Send message</button>' + formNote() + '</form></div></div>');
  };

  /* draw */
  var body = (P[page] || P.home)();
  app.innerHTML = header() + '<main id="main">' + body + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><div class="lb__bar"><button class="lb__x" id="lbX">Close</button></div><div class="lb__stage"><img id="lbImg" alt=""></div><p class="lb__cap" id="lbCap"></p></div>';

  /* menu */
  var sheet = document.getElementById('sheet'), mb = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.style.overflow = open ? 'hidden' : ''; if (open) document.getElementById('menuX').focus(); else mb.focus(); }
  mb.addEventListener('click', function () { menu(true); });
  document.getElementById('menuX').addEventListener('click', function () { menu(false); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lastFocus = null;
  function openLb(el) { lastFocus = el; lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; document.getElementById('lbCap').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; document.getElementById('lbX').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-full]') : null;
    if (el) { e.preventDefault(); openLb(el); return; }
    if (!lb.hidden && (e.target === lb || e.target.id === 'lbX' || e.target.classList.contains('lb__stage'))) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) closeLb(); else if (!sheet.hidden) menu(false); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); }
  });

  /* chips */
  function chips(boxId, fn) {
    var box = document.getElementById(boxId); if (!box) return;
    box.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; [].forEach.call(box.querySelectorAll('.chip'), function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); fn(b); });
  }
  chips('pf', function (b) { var t = b.getAttribute('data-t'); [].forEach.call(document.querySelectorAll('#pb tbody tr'), function (r) { r.hidden = t === 'committed' ? !r.hasAttribute('data-c') : !!t && r.getAttribute('data-t') !== t; }); });
  chips('rf', function (b) { var s = b.getAttribute('data-s'); [].forEach.call(document.querySelectorAll('#rw .wc'), function (r) { r.style.display = !s || (s === 'C' ? r.getAttribute('data-k') === 'C' : r.getAttribute('data-y') === s) ? '' : 'none'; }); });

  /* sample forms: check the required boxes, then show a friendly note. Nothing is sent. */
  function valid(form) {
    var bad = null;
    [].forEach.call(form.querySelectorAll('[required]'), function (i) { var ok = i.value.trim() && (i.type !== 'email' || /.+@.+\..+/.test(i.value)); i.style.borderColor = ok ? '' : '#f26a21'; if (!ok && !bad) bad = i; });
    if (bad) bad.focus();
    return !bad;
  }
  function finish(form, title, text) { var w = document.createElement('div'); w.innerHTML = done(title, text); form.replaceWith(w.firstChild); var d = document.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }
  [].forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); if (valid(f)) finish(f, 'Got it', f.getAttribute('data-done')); });
  });
  var pre = qs('age'), ta = document.getElementById('t_age'); if (pre && ta) ta.value = pre;

  /* camp sign-up */
  var cf = document.getElementById('campForm');
  if (cf) {
    var cn = 1, K = D.camp;
    var drawCamp = function () {
      var box = document.getElementById('c_names'), old = [].map.call(box.querySelectorAll('input'), function (i) { return i.value; }), h = '';
      for (var i = 0; i < cn; i++) h += fld('c_p' + i, 'Player ' + (i + 1) + ' name', 'text', 'required autocomplete="off"');
      box.innerHTML = h; [].forEach.call(box.querySelectorAll('input'), function (inp, i) { inp.value = old[i] || ''; });
      document.getElementById('c_n').textContent = cn;
      document.getElementById('c_line').textContent = cn + (cn === 1 ? ' player' : ' players') + ' x $' + K.price;
      document.getElementById('c_total').textContent = '$' + cn * K.price;
    };
    cf.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; cn = Math.max(1, Math.min(4, cn + (+b.getAttribute('data-d')))); drawCamp(); });
    cf.addEventListener('submit', function (e) { e.preventDefault(); if (!valid(cf)) return; var s = K.sessions[+cf.querySelector('[name=c_s]:checked').value]; finish(cf, 'Spot saved', cn + (cn === 1 ? ' player' : ' players') + ' for ' + s.ages + ', ' + s.time + '. Total $' + cn * K.price + ', paid to the club.'); });
    drawCamp();
  }

  /* golf sign-up */
  var gf = document.getElementById('golfForm');
  if (gf) {
    var gn = 1, G = D.golf;
    var drawGolf = function () {
      var k = gf.querySelector('[name=g_k]:checked').value, s = +gf.querySelector('[name=g_s]:checked').value;
      document.getElementById('g_cnt').hidden = k !== 'single'; document.getElementById('g_namesw').hidden = k === 'none';
      document.getElementById('g_n').textContent = gn;
      var golf = k === 'team' ? G.team : k === 'single' ? gn * G.person : 0;
      var line = (k === 'team' ? 'Team of four' : k === 'single' ? gn + (gn === 1 ? ' golfer' : ' golfers') : 'No golfers') + (s ? ' + $' + s + ' sponsorship' : '');
      document.getElementById('g_line').textContent = line; document.getElementById('g_total').textContent = '$' + (golf + s);
      return { line: line, total: golf + s };
    };
    gf.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; gn = Math.max(1, Math.min(3, gn + (+b.getAttribute('data-d')))); drawGolf(); });
    gf.addEventListener('change', drawGolf);
    gf.addEventListener('submit', function (e) { e.preventDefault(); if (!valid(gf)) return; var r = drawGolf(); finish(gf, 'You are in', r.line + '. Total $' + r.total + ', paid to the club.'); });
    drawGolf();
  }
})();

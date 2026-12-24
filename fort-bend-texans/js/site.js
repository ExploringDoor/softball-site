/* Fort Bend Texans sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.FBT, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function nice(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function star(c) { return '<svg class="star ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3 6.6 7.2.8-5.4 4.8 1.5 7.1L12 17.5l-6.3 3.6 1.5-7.1L1.8 9.2 9 8.4z"/></svg>'; }
  function flag() { return '<div class="flag" aria-hidden="true"><i>' + star() + '</i><b></b></div>'; }
  function kicker(t) { return '<p class="kick">' + star() + '<span>' + t + '</span></p>'; }
  function pic(src, w, h, alt, cls, full) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" data-cap="' + esc(alt || '') + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '"' + (cls && cls.indexOf('pic--hero') > -1 ? ' fetchpriority="high"' : ' loading="lazy"') + ' width="' + w + '" height="' + h + '"></div>';
  }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function gpic(id, cls, cap) { var g = gp(id); return pic('img/photos/' + id + '.webp', g[1], g[2], cap || g[3], cls, 'img/photos/' + id + '.webp'); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function feeRow(id) { return D.fees.rows.filter(function (r) { return r.id === id; })[0]; }
  function initials(n) { var p = n.replace(/[^A-Za-z .]/g, '').split(' ').filter(Boolean); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function ini(n, cls) { return '<span class="ini ' + (cls || '') + '" aria-hidden="true">' + initials(n) + '</span>'; }
  function src(s) { return s === 'pg' ? '<span class="srcdot srcdot--pg" title="Perfect Game organization page">PG</span>' : ''; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(k, h, p) { return '<div class="shead">' + (k ? kicker(k) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="fnote">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, body) { return '<div class="done" role="status" tabindex="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>' + title + '</h3><p>' + body + '</p><p class="done__s">This is a sample site. Nothing was sent, saved or charged.</p></div>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['register.html', 'Register']];
  var MORE = [['training.html', 'Skills School'], ['coaches.html', 'Coaches'], ['about.html', 'About'], ['field.html', 'Home Field'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function wordmark() { return '<span class="wm"><b>Fort Bend</b><i>Texans</i></span>'; }
  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Fort Bend Texans home"><img src="img/logo.png" alt="" width="628" height="610">' + wordmark() + '</a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '<details class="hd__more"><summary>More</summary><div>' + MORE.map(a).join('') + '</div></details></nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' + flag() +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--red" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Texans office: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return flag() + '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><span class="plate"><img src="img/logo.png" alt="Fort Bend Texans" width="628" height="610" loading="lazy"></span></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a> &middot; ' + C.field + ', ' + C.addr1 + ', ' + C.addr2 + '</p>' +
      '<p class="ft__note">Sample site built for Fort Bend Texans by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function ph(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + kicker(crumb || 'Fort Bend Texans') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function resultRow(r, t) { return '<li class="res res--' + (r[2].indexOf('Champ') > -1 || r[2].indexOf('champ') > -1 ? 'w' : 'p') + '"><span class="res__y">' + r[0] + '</span><span class="res__e">' + (t ? '<b>' + t + '</b> ' : '') + esc(r[1]) + '</span><span class="res__f">' + r[2] + '</span></li>'; }
  function allResults() {
    var out = []; D.teams.forEach(function (t) { t.results.forEach(function (r) { out.push([r, t.name]); }); });
    out.sort(function (a, b) { return b[0][0] - a[0][0]; }); return out;
  }
  function alumCard(a) {
    var img = a[4] ? '<img src="img/alumni/' + a[4] + '.webp" alt="' + esc(a[0]) + '" loading="lazy" width="400" height="500">' : ini(a[0]);
    return '<article class="al' + (a[4] ? ' al--ph' : '') + '"' + (a[5] ? ' data-full="img/news/' + a[5] + '.webp" data-cap="' + esc(a[0] + ', ' + a[1]) + '" tabindex="0" role="button" aria-label="Open the club\'s photo for ' + esc(a[0]) + '"' : '') + '><div class="al__ph">' + img + '</div><div class="al__tx"><h3>' + esc(a[0]) + '</h3><p>' + esc(a[1]) + '</p><span>Class of ' + a[2] + ' ' + src(a[3]) + '</span></div></article>';
  }
  function alumRow(a) { return '<li class="arow">' + ini(a[0], 'ini--sm') + '<div><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></div>' + src(a[3]) + '</li>'; }
  function playerCard(p) {
    return '<a class="pc" href="player.html?id=' + p.id + '"><span class="pc__no">' + p.no + '</span><span class="pc__tx"><b>' + esc(p.n) + '</b><i>' + p.pos + '</i></span><span class="pc__cls">' + p.cls + (p.sample ? ' ' + smp() : '') + '</span></a>';
  }
  function tryoutCard() {
    var T = D.tryouts;
    return '<div class="tcard"><div class="tcard__top">' + kicker('Spring / Summer 2027') + '<h3>Missed the December tryouts?</h3><p>' + T.missed + '</p></div>' +
      '<div class="tcard__btm"><p><b>Season starts January 13.</b> New teams are forming at 9U and 10U.</p><a class="btn btn--red" href="tryouts.html">Sign up for a workout</a></div></div>';
  }
  function feeTable() {
    var F = D.fees;
    return '<div class="fees">' + F.rows.map(function (r) {
      return '<div class="fee"><div class="fee__h"><h3>' + r.name + '</h3><p>' + r.dates + '</p></div><div class="fee__p"><b>' + money(r.price) + '</b>' + (r.reg ? '<span>+ $' + F.reg + ' annual registration</span>' : '') + '</div>' + (r.notes.length ? '<ul>' + r.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    }).join('') + '</div>';
  }

  var P = {};

  P.home = function () {
    var feat = D.alumni.filter(function (a) { return a[4]; }).slice(0, 6);
    var res = allResults().filter(function (r) { return /hamp/.test(r[0][2]); }).slice(0, 6);
    return '<section class="hero"><div class="hero__ph">' + pic('img/photos/t14-daytona-2022.webp', 1342, 1007, 'Fort Bend Texans 14U Blue with their 2022 Daytona Beach World Series champion plaque', 'pic--hero') + '<p class="hero__cap">14U Blue, 2022 Daytona Beach World Series champions. 7-0.</p></div>' +
      '<div class="hero__tx"><div class="hero__in">' + kicker('Sugar Land, Texas &middot; 9U to 17U') + '<h1>Better baseball.<br><em>Better men.</em></h1><p>Select baseball built on player development, run by professional coaches, at West Sugar Land Jr/Sr Field in New Territory.</p>' +
      '<div class="btns"><a class="btn btn--red" href="tryouts.html">2027 tryouts</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div></div></section>' +
      '<section class="nums"><div class="wrap"><ul>' + D.pg.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul><p>From the Fort Bend Texans organization page at Perfect Game, December 2026.</p></div></section>' +
      sec('', '<div class="split split--t">' + tryoutCard() + '<div class="agegrid"><h3>Pick your age group</h3><div>' + D.teams.map(function (t) { return '<a href="team.html?id=' + t.id + '"><b>' + t.name + '</b><span>' + (t.forming ? 'New team' : t.div) + '</span></a>'; }).join('') + '</div></div></div>') +
      sec('sec--navy', head('Where Texans go next', 'From New Territory to college ball and the pros', 'The club measures itself by what its players do after they leave. Here are a few of them.') +
        '<div class="algrid algrid--home">' + feat.map(alumCard).join('') + '</div><div class="center"><a class="btn btn--white" href="alumni.html">All alumni and draft picks</a></div>') +
      sec('', '<div class="split"><div>' + head('Trophy case', 'Recent titles', '') + '<ul class="reslist">' + res.map(function (r) { return resultRow(r[0], r[1]); }).join('') + '</ul><a class="more" href="schedule.html#results">Every title and top 3 finish</a></div>' +
        '<div class="stack">' + gpic('t10-bombs-2025', 'pic--r') + '<p class="cap">10U, USSSA Bombs for Moms finalists, May 2025.</p></div></div>') +
      sec('sec--paper', head('Spring / Summer 2027', 'Fees, posted up front', 'Annual registration is $' + D.fees.reg + ', paid once per year. It covers player insurance, 2 game jerseys, 1 practice jersey and 2 caps.') + feeTable() +
        '<div class="center"><a class="btn btn--blue" href="register.html">Register and see a payment plan</a></div>') +
      sec('', '<div class="split split--rev"><div class="stack">' + gpic('t16-saints-2019', 'pic--r') + '<p class="cap">16U at Constellation Field after winning the Saints National College Coaches Showcase Tournament, June 2019.</p></div><div>' + head('How we do it', 'Not daddy ball', '') +
        '<p class="lede">' + D.winLine + '</p><p>' + D.notDaddyBall + '</p><a class="more" href="about.html">Read the Texans philosophy</a></div></div>') +
      sec('sec--paper', head('Parents and players', 'In their words', '') + '<div class="quotes">' + D.quotes.slice(0, 3).map(function (q) { return '<blockquote><p>' + esc(q.q) + '</p><cite>' + esc(q.by) + '</cite></blockquote>'; }).join('') + '</div>') +
      sec('', head('Photos', 'Texans on the field', '') + '<div class="pgrid pgrid--home">' + ['t14-fivetool-2021', 't13-slugger-2021', 't17-huddle-2020', 't14-bigdawg-2024'].map(function (id) { return gpic(id, 'pic--r'); }).join('') + '</div><div class="center"><a class="btn btn--blue" href="photos.html">All photos</a></div>');
  };

  P.teams = function () {
    function card(t) {
      var g = gp(t.photo);
      return '<a class="tm" href="team.html?id=' + t.id + '">' + pic('img/photos/' + t.photo + '.webp', 4, 3, t.cap, 'pic--cover') + '<div class="tm__tx"><h3>' + t.name + (t.forming ? ' <span class="tagx">New for spring</span>' : '') + '</h3><p>' + (t.results.length ? esc(t.results[0][0] + ' ' + t.results[0][1].replace(/ \(.*\)/, '') + ', ' + t.results[0][2].toLowerCase()) : 'Forming a new team for Spring 2027') + '</p></div></a>';
    }
    var ld = D.teams.filter(function (t) { return t.div === 'Lower Division'; }), hs = D.teams.filter(function (t) { return t.div === 'High School'; });
    return ph('Teams', 'Lower Division teams from 9U to 14U and a High School Division built around college showcase events. Every team is coached by the Texans staff, not by parents.', 'Spring / Summer 2027') +
      sec('', head('Lower Division', '9U to 14U', 'Spring training, then a tournament season that runs into the summer. New teams are forming at 9U and 10U for spring 2027.') + '<div class="tmgrid">' + ld.map(card).join('') + '</div>') +
      sec('sec--paper', head('High School Division', '15U to 17U', 'The High School program is designed to provide exposure to college scouts and coaches, and to further develop each ballplayer. The season runs May 5 to August 4.') + '<div class="tmgrid tmgrid--2">' + hs.map(card).join('') + '</div>' +
        '<div class="cols2"><div><h3 class="h3">Where the high school teams played, summer 2024</h3><ul class="ticks">' + D.hs2024.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div><h3 class="h3">Travel teams</h3><p>Invitation only teams made up of current roster players, guest players and players from our Mississippi Outreach Ministry program. Past trips:</p><ul class="ticks">' + D.travel.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>') +
      sec('', '<div class="split">' + tryoutCard() + '<div>' + head('', 'One staff, every team', '') + '<p>We typically bring 3 to 6 coaches for practices and two coaches for games. All our coaches will get to know the players on each team and you will see them rotate at your games.</p><a class="more" href="coaches.html">Meet the coaches</a></div></div>');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[4], f = feeRow(t.fee), hs = t.div === 'High School', g = gp(t.photo);
    var facts = [['Division', t.div], ['Season', f.dates], ['Season fee', money(f.price) + (f.reg ? ' + $' + D.fees.reg + ' registration' : '')], ['Head coach', 'Brian Williams']];
    if (t.tryout) facts.push(['Tryout time', t.tryout]);
    return '<section class="ph ph--team"><div class="wrap"><a class="back" href="teams.html">All teams</a>' + kicker(t.div + ' &middot; Spring / Summer 2027') + '<h1>Texans ' + t.name + '</h1>' + (t.forming ? '<p class="ph__sub">The Texans are forming a new ' + t.name + ' team for spring 2027.</p>' : '') + '</div></section>' +
      sec('sec--tight', '<div class="split split--team"><div class="stack">' + pic('img/photos/' + t.photo + '.webp', g[1], g[2], t.cap, 'pic--r', 'img/photos/' + t.photo + '.webp') + '<p class="cap">' + esc(t.cap) + '</p></div>' +
        '<div><dl class="facts">' + facts.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' + (t.id === '14u' ? '<p class="small">14U has two options: the full season with a move to the High School Division in May ($3,150), or a short season from January 20 to May 13 ($2,400 + $190 registration).</p>' : '') +
        '<div class="btns"><a class="btn btn--red" href="tryouts.html?age=' + t.id + '">Try out for ' + t.name + '</a><a class="btn btn--lineb" href="register.html">Register</a></div></div></div>') +
      sec('sec--paper', head('Roster', t.name + ' roster', '') + '<div class="empty"><p><b>The Spring / Summer 2027 roster posts here once teams are set.</b> Names, numbers and positions, with a page for every player.</p>' + (hs ? '<a class="more" href="players.html">See the class of 2027 player board</a>' : '<p class="small">For 14U and under we list first name and last initial only.</p>') + '</div>') +
      (t.results.length ? sec('', head('Trophy case', 'Texans ' + t.name + ' results', 'Titles and top 3 finishes for Texans teams at this age, from the club\'s news posts and its Perfect Game page.') + '<ul class="reslist">' + t.results.map(function (r) { return resultRow(r); }).join('') + '</ul>', 'results') : '') +
      sec(t.results.length ? 'sec--paper' : '', head('The season', hs ? 'What a High School summer looks like' : 'What a Lower Division season looks like', '') +
        (hs ? '<ul class="ticks ticks--2"><li>College showcase exposure events (Perfect Game, Saints and others)</li><li>Weekend tournaments</li><li>Speed and agility training</li><li>Coached by the Texans professional staff</li></ul>' :
          '<ul class="ticks ticks--2"><li>Spring training first, then the tournament season from late February</li><li>Speed and agility training with Coach Courtney Hawkins</li><li>Fielding and hitting practices at WSL Jr/Sr Field</li><li>Indoor practices at Extreme Cages when the weather turns</li></ul>') +
        '<a class="more" href="schedule.html">Season dates and schedule</a>');
  };

  P.players = function () {
    return ph('Player board', 'For college coaches. Texans high school players by graduating class, each with a page of his own.', 'High School Division') +
      sec('', head('Class of 2027', 'Seniors', 'As listed on the club\'s public Five Tool team page. Name, number, class and positions only.') + '<div class="pcgrid">' + D.players.map(playerCard).join('') + '</div>') +
      sec('sec--paper', head('Classes of 2028 and 2029', 'Posting after summer tryouts', '') + '<div class="pcgrid">' + playerCard(D.samplePlayer) + '</div><p class="small">The sample page shows what a finished recruiting page looks like once a player and his coach fill it in.</p>') +
      sec('sec--navy', '<div class="split"><div>' + head('College coaches', 'Want to see a Texan play?', 'Coach Brian Williams sets the high school schedule and handles every recruiting call.') + '<p class="bigtel"><a href="' + tel(D.staff[0].phone) + '">' + D.staff[0].phone + '</a></p></div>' +
        '<form class="form form--dark sample-form" data-done="Thanks, coach|Coach Williams would get your note and call you back."><div class="frow">' + field('cc_name', 'Your name', 'text', 'required') + field('cc_school', 'College', 'text', 'required') + '</div><div class="frow">' + field('cc_email', 'Email', 'email', 'required') + select('cc_cls', 'Class you are recruiting', ['2027', '2028', '2029']) + '</div><button class="btn btn--red" type="submit">Send to Coach Williams</button>' + formNote() + '</form></div>');
  };

  P.player = function () {
    var id = qs('id'), p = id === 'sample' ? D.samplePlayer : (D.players.filter(function (x) { return x.id === id; })[0] || D.samplePlayer), s = !!p.sample;
    var rows = s ? p.meas : [['Height / weight', ''], ['Bats / throws', ''], ['60 yard', ''], ['Exit velocity', ''], ['Fastball', ''], ['GPA', '']];
    return '<section class="pp"><div class="wrap"><a class="back back--w" href="players.html">Player board</a><div class="pp__in"><span class="pp__no">' + p.no + '</span><div>' + (s ? smp('Sample player page. Everything on it is made up.') : '') + '<h1>' + esc(p.n) + '</h1><p class="pp__meta">Class of ' + p.cls + ' &middot; ' + p.pos + '</p><p class="pp__team">Fort Bend Texans, High School Division</p>' +
      (p.commit ? '<p class="pp__commit">' + star() + ' Committed: ' + esc(p.commit) + ' <span>as listed by Perfect Game and Five Tool</span></p>' : '') + '</div></div></div></section>' + flag() +
      sec('', '<div class="split"><div>' + head('', 'Measurables', '') + '<dl class="meas">' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + (r[1] ? r[1] + (s ? ' ' + smp() : '') : '<i>Added by the player and coach</i>') + '</dd></div>'; }).join('') + '</dl>' +
        (p.since ? '<p class="small">' + p.since + '</p>' : '') + '</div>' +
        '<div>' + head('', 'Film and schedule', '') + '<div class="slot"><b>Game film link</b><span>' + (s ? 'Link to the player\'s film goes here ' + smp() : 'A link to this player\'s film goes here.') + '</span></div><div class="slot"><b>Where to see him this summer</b><span>' + (s ? p.events.join(', ') + ' ' + smp() : 'Summer 2027 showcase schedule posts here.') + '</span></div>' +
        '<div class="slot slot--coach"><b>Coach contact</b><span>Brian Williams, Head Coordinator<br><a href="' + tel(D.staff[0].phone) + '">' + D.staff[0].phone + '</a></span></div></div></div>') +
      sec('sec--paper', head('', 'More from the board', '') + '<div class="pcgrid">' + D.players.filter(function (x) { return x.id !== p.id; }).slice(0, 4).map(playerCard).join('') + '</div>');
  };

  P.alumni = function () {
    var withPh = D.alumni.filter(function (a) { return a[4]; }), years = [];
    D.alumni.forEach(function (a) { if (years.indexOf(a[2]) < 0) years.push(a[2]); });
    function proCard(p) {
      return '<article class="pro"' + (p.full ? ' data-full="img/news/' + p.full + '.webp" data-cap="' + esc(p.n) + '" tabindex="0" role="button"' : '') + '><div class="pro__ph">' + (p.img ? '<img src="img/alumni/' + p.img + '.webp" alt="' + esc(p.n) + '" loading="lazy" width="400" height="500">' : ini(p.n)) + '</div><div><h3>' + esc(p.n) + ' ' + src(p.src) + '</h3><p>' + esc(p.line) + '</p><span>' + esc(p.hs) + '</span></div></article>';
    }
    return ph('Alumni', 'Draft picks, college signings and commitments going back to 2008. The Texans count this list, not the win column.', 'Where Texans go next') +
      '<section class="nums nums--in"><div class="wrap"><ul>' + D.pg.map(function (n) { return '<li><b>' + n[0] + '</b><span>' + n[1] + '</span></li>'; }).join('') + '</ul><p>From the Fort Bend Texans organization page at Perfect Game, December 2026.</p></div></section>' +
      sec('', head('Pro ball', 'Drafted Texans', 'From the club\'s own Scholarships & Awards page and its Perfect Game organization page.') + '<div class="progrid">' + D.pros.map(proCard).join('') + '</div>') +
      sec('sec--navy', head('Signing day', 'College signings', 'Tap a card to open the club\'s signing day photo.') + '<div class="algrid">' + withPh.map(alumCard).join('') + '</div>') +
      sec('', head('By class', 'Every college commitment we could find', '') + '<p class="legend">' + src('pg') + ' listed on the club\'s Perfect Game organization page. No mark: announced by the club on fortbendtexans.com.</p>' +
        '<div class="yrs">' + years.map(function (y) { var l = D.alumni.filter(function (a) { return a[2] === y; }); return '<div class="yr"><h3>' + y + '</h3><ul>' + l.map(alumRow).join('') + '</ul></div>'; }).join('') + '</div>');
  };

  P.schedule = function () {
    var res = allResults();
    return ph('Schedule and results', 'Season dates as the club posts them, plus every title and top 3 finish we could find.', 'Spring / Summer 2027') +
      sec('', head('Key dates', 'Spring / Summer 2027', '') + '<div class="dates">' + D.fees.rows.map(function (r) { return '<div><h3>' + r.name + '</h3><p>' + r.dates + '</p></div>'; }).join('') + '</div>' +
        '<p class="small">Late registration fee of $' + D.fees.late + ' applies after February 1 (Lower Division) or June 1 (High School Divisions).</p>') +
      sec('sec--paper', head('Team calendar', 'How a team schedule looks here', 'Every team gets a calendar like this, with field addresses and a tap for directions. Rows marked Sample are made up to show the layout.') +
        '<ul class="cal">' + D.sampleSchedule.map(function (e) { var d = dt(e[0]); return '<li><div class="cal__d"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()] + '</i></div><div class="cal__t"><b>' + e[1] + '</b><span>' + [e[2], e[3]].filter(Boolean).join(' &middot; ') + '</span></div>' + (e[4] === 'sample' ? smp() : '') + '</li>'; }).join('') + '</ul>') +
      sec('', head('Trophy case', 'Titles and top 3 finishes', 'From the club\'s news posts on fortbendtexans.com and its Perfect Game organization page.') + '<ul class="reslist reslist--all">' + res.map(function (r) { return resultRow(r[0], r[1]); }).join('') + '</ul>', 'results') +
      sec('sec--paper', '<div class="cols2"><div><h3 class="h3">High School summer events, 2024</h3><ul class="ticks">' + D.hs2024.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div><h3 class="h3">Fields we play most</h3><ul class="ticks">' + D.fields.games.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><a class="more" href="field.html">Home field and practice locations</a></div></div>');
  };

  P.tryouts = function () {
    var T = D.tryouts, age = qs('age');
    return ph('Tryouts', 'All new and returning players need to register for 2027 tryouts.', 'Spring / Summer 2027') +
      sec('', '<div class="split"><div>' + head('', T.title, 'Held ' + T.days.join(' and ') + '.') +
        '<table class="tbl"><thead><tr><th>Age</th><th>Time</th></tr></thead><tbody>' + T.slots.map(function (s) { return '<tr><td><b>' + s[0] + '</b>' + (s[2] ? ' <span class="tagx">New team</span>' : '') + '</td><td>' + s[1] + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="small">' + T.where + '</p><button class="flyer" data-full="img/news/flyer-2027.webp" data-cap="The club\'s 2027 Spring Tryouts flyer">See the club\'s flyer</button></div>' +
        '<div class="note"><h3>Missed those dates?</h3><p>' + T.missed + '</p><p>' + T.hs + '</p><p><b>Questions:</b> Coach Williams, <a href="' + tel(D.staff[0].phone) + '">' + D.staff[0].phone + '</a>, or Debbie Page, <a href="mailto:' + C.email + '">' + C.email + '</a>.</p></div></div>') +
      sec('sec--navy', '<div class="formwrap">' + head('Tryout registration', 'Sign up for a tryout or workout', 'Pre-register so we can contact you in the event of changes.') +
        '<form class="form form--dark sample-form" data-done="You are on the list|Coach Williams would have this player\'s name before the next practice."><div class="frow">' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + field('t_dob', 'Date of birth', 'date', 'required') + '</div>' +
        '<div class="frow"><div class="fld"><label for="t_age">Age group</label><select id="t_age" name="t_age">' + D.teams.map(function (t) { return '<option value="' + t.id + '"' + (t.id === age ? ' selected' : '') + '>' + t.name + '</option>'; }).join('') + '</select></div>' + field('t_pos', 'Positions', 'text', 'placeholder="SS, RHP"') + '</div>' +
        '<div class="frow">' + field('t_parent', 'Parent or guardian', 'text', 'required') + field('t_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email', 'required') + field('t_team', 'Last team played for', 'text') +
        '<button class="btn btn--red" type="submit">Register for tryouts</button>' + formNote() + '</form></div>') +
      sec('', head('Before you come', 'Good to know', '') + '<div class="faq">' + D.faq.slice(0, 4).map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>');
  };

  P.register = function () {
    var F = D.fees;
    return ph('Register', 'Returning players and new players who have been extended an invitation register here. Pick your division and see what is due today.', 'Spring / Summer 2027') +
      sec('', '<form class="form reg sample-form" id="regForm" data-done="Registration received|Debbie Page would confirm the roster spot and the payment plan by email.">' +
        '<div class="step"><b>1</b><span>Division</span></div><div class="opts" role="radiogroup" aria-label="Division">' + F.rows.map(function (r, i) { return '<label class="opt"><input type="radio" name="r_div" value="' + r.id + '"' + (i === 0 ? ' checked' : '') + '><span><b>' + r.name + '</b><i>' + r.dates + '</i><em>' + money(r.price) + (r.reg ? ' + $' + F.reg : '') + '</em></span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>How you want to pay</span></div><div class="opts opts--2" role="radiogroup" aria-label="Payment option"><label class="opt"><input type="radio" name="r_pay" value="full" checked><span><b>Pay in full at registration</b><i>One payment, done.</i></span></label><label class="opt"><input type="radio" name="r_pay" value="plan"><span><b>Installments</b><i>$' + F.down + ' due at registration ($' + F.reg + ' registration fee + first installment). Remaining installments are based on your registration date.</i></span></label></div>' +
        '<div class="sum" id="regSum" aria-live="polite"></div>' +
        '<div class="step"><b>3</b><span>Player and parent</span></div><div class="frow">' + field('r_player', 'Player name', 'text', 'required autocomplete="off"') + field('r_dob', 'Date of birth', 'date', 'required') + '</div><div class="frow">' + field('r_parent', 'Parent or guardian', 'text', 'required') + field('r_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') +
        '<p class="small">No card is taken on this sample. On the live site, the next screen is the club\'s secure checkout. Cash and check payments must be approved in advance by Coach Williams.</p>' +
        '<button class="btn btn--red" type="submit">Continue to payment</button>' + formNote() + '</form>') +
      sec('sec--paper', head('Fee table', 'Season fees and dates', 'Exactly as the club posts them for Spring / Summer 2027.') + feeTable() + '<ul class="ticks ticks--2"><li>Annual registration fee: $' + F.reg + ', paid once per year, due at registration</li><li>Covers player insurance, 2 game jerseys, 1 practice jersey, 2 caps</li><li>Late registration fee: $' + F.late + ' after February 1 (Lower Division) or June 1 (High School Divisions)</li><li>Players provide white pants, royal blue belts and royal blue socks</li></ul>') +
      sec('', head('Scholarships', 'We never want to turn a player away', '') + '<p class="lede">' + D.outreach.schol + '</p><a class="more" href="about.html#giving">How the scholarship fund and outreach work</a>');
  };

  P.training = function () {
    var S = D.skills;
    return ph('Skills School', S.what, 'Training') +
      sec('', '<div class="split"><div>' + head('', 'Practice only. No games.', 'For the player who wants Texans coaching and reps without a tournament schedule: football players, younger players getting ready for select ball, or anyone between teams.') +
        '<ul class="wk">' + S.week.map(function (w) { return '<li><b>' + w[0] + '</b><span>' + w[1] + '</span></li>'; }).join('') + '</ul></div><div class="stack">' + gpic('t17-huddle-2020', 'pic--r') + '<p class="cap">Texans coaches and the 17U, December 2020.</p></div></div>') +
      sec('sec--paper', '<div class="formwrap formwrap--wide">' + head('Sign up', 'Skills School sign up', S.lastPrice + ' The club has not posted a 2027 price, so the prices below are samples.') +
        '<form class="form sample-form csu" id="skForm" data-done="You are signed up|A Texans coach would call with the first practice date.">' +
        '<div class="step"><b>1</b><span>Player\'s division</span></div><div class="seg" role="radiogroup" aria-label="Division">' + S.groups.map(function (g, i) { return '<label><input type="radio" name="s_grp" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Tap the seasons you want</span></div><div class="opts">' + S.sessions.map(function (s) { return '<label class="opt opt--chk"><input type="checkbox" name="s_ses" value="' + s.id + '" data-price="' + s.price + '"><span><b>' + s.name + '</b><i>' + s.when + '</i><em>' + money(s.price) + ' ' + smp('Sample price') + '</em></span></label>'; }).join('') + '</div>' +
        '<div class="sum" id="skSum" aria-live="polite"></div>' +
        '<div class="step"><b>3</b><span>Player and parent</span></div><div class="frow">' + field('s_player', 'Player name', 'text', 'required autocomplete="off"') + field('s_age', 'Player age', 'number', 'required min="7" max="18"') + '</div><div class="frow">' + field('s_parent', 'Parent or guardian', 'text', 'required') + field('s_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('s_email', 'Email', 'email', 'required') +
        '<button class="btn btn--red" type="submit">Sign up</button>' + formNote() + '</form></div>') +
      sec('', '<div class="cols2"><div><h3 class="h3">Speed and agility</h3><p>Speed and agility training with Coach Courtney Hawkins is part of every Texans season. Sessions are held at Sandhill Park.</p></div><div><h3 class="h3">Want games too?</h3><p>Skills School players are not on an active roster. If your player is ready for a team, come to a tryout or a practice workout.</p><a class="more" href="tryouts.html">Tryouts</a></div></div>');
  };

  P.coaches = function () {
    function card(s) { return '<article class="co">' + ini(s.n, 'ini--lg') + '<div><h3>' + esc(s.n) + '</h3><p class="co__r">' + esc(s.role) + '</p>' + (s.bio ? '<p>' + esc(s.bio) + '</p>' : '') + '<a class="co__t" href="' + tel(s.phone) + '">' + s.phone + '</a></div></article>'; }
    return ph('Coaches', 'The Fort Bend Texans hire professional coaches to manage our teams and develop our players. No parent coaches.', 'The staff') +
      sec('', '<div class="cogrid">' + D.staff.map(card).join('') + '</div><p class="small">Staff, titles and phone numbers as listed on fortbendtexans.com. Texans office: <a href="' + tel(C.phone) + '">' + C.phone + '</a>.</p>') +
      sec('sec--paper', '<div class="split"><div>' + head('How the staff works', 'You will see more than one coach', '') + '<p class="lede">We typically bring 3 to 6 coaches for practices and two coaches for games.</p><p>All our coaches will get to know the players on each team and you will see them rotate at your games. Because our goal is organizational success, you will probably not have the same coach or manager at each game or tournament.</p><a class="more" href="about.html">The Texans philosophy</a></div><div class="stack">' + gpic('t14-prayer-2020', 'pic--r') + '<p class="cap">14U Blue, July 2020.</p></div></div>');
  };

  P.about = function () {
    var O = D.outreach;
    return ph('About the Texans', C.mission, 'Better baseball. Better men.') +
      sec('', '<div class="split"><div>' + head('Our mission', 'What we work at', '') + '<ol class="nlist">' + D.philosophy.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></div><div class="stack">' + gpic('t14-fivetool-2021', 'pic--r') + '<p class="cap">14U, Five Tool Youth Super 20 National Qualifier champions, April 2021.</p><div class="pull"><p>' + D.winLine + '</p></div></div></div>') +
      sec('sec--navy', head('Straight talk', 'What we are not', '') + '<p class="lede lede--w">' + D.notDaddyBall + '</p><p class="onnavy">Players are put on the field on the basis of pursuing and achieving specific goals developed with their coaches. While we always strive to win, this is secondary to pursuing specific player objectives.</p>') +
      sec('', head('Giving back', 'A 501(c)(3) with a mission off the field', C.nonprofit + ' All donations are fully tax deductible.') +
        '<div class="give"><article><h3>Mississippi Outreach</h3><p>' + O.ms + '</p><p><b>' + O.msGoal + '</b></p></article><article><h3>Scholarship fund</h3><p>' + O.schol + '</p></article><article><h3>Gear for HiS PRINT Ministries</h3><p>' + O.gear + '</p></article></div>' +
        '<div class="stack stack--mid">' + pic('img/news/johnson-mccroy.webp', 913, 514, 'Terrance Johnson and Rashad McCroy on signing day, 2022', 'pic--r', 'img/news/johnson-mccroy.webp') + '<p class="cap">Mississippi Outreach participants Terrance Johnson (Alcorn State) and Rashad McCroy (Mountain View College) on signing day, 2022.</p></div>', 'giving') +
      sec('sec--paper', head('Parents and players', 'In their words', 'From letters the club has published.') + '<div class="quotes quotes--4">' + D.quotes.map(function (q) { return '<blockquote><p>' + esc(q.q) + '</p><cite>' + esc(q.by) + '</cite></blockquote>'; }).join('') + '</div>') +
      sec('', head('Questions', 'What families ask first', '') + '<div class="faq">' + D.faq.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>');
  };

  P.field = function () {
    return ph('Home field', C.field + ', ' + C.addr1 + ', ' + C.addr2 + '. In New Territory, just off the Grand Parkway.', 'Where we play') +
      sec('', '<div class="split"><div class="stack">' + gpic('t14-easter-2022', 'pic--r') + '<p class="cap">14U Blue, VTool Easter Weekend champions, April 2022.</p></div><div>' + head('', C.field, 'Outdoor practices and tryouts.') + '<address class="addr">' + C.addr1 + '<br>' + C.addr2 + '</address><div class="btns"><a class="btn btn--blue" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
        '<p class="small">Recent tryouts were posted at New Territory Sports, Field S8, 5350 New Territory Blvd. Check your tryout notice for the field.</p></div></div>') +
      sec('sec--paper', '<div class="cols2"><div><h3 class="h3">Practice locations</h3><ul class="wk">' + D.fields.practice.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul></div><div><h3 class="h3">Frequently used game fields</h3><ul class="ticks">' + D.fields.games.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>') +
      sec('', head('Field fund', 'Help us keep it playable', 'To keep the program affordable, team fees cover tournament entry fees, coaches, insurance, uniforms, overhead and basic field maintenance. Field upgrades come from donations.') + '<ul class="goal"><li><b>$4,000</b><span>new field dirt and conditioner</span></li><li><b>$6,000</b><span>field electricity</span></li><li><b>$1,000</b><span>toward a new 4-wheeler</span></li></ul><p class="small">Annual goals as posted by the club.</p>');
  };

  P.photos = function () {
    return ph('Photos', 'Texans teams from 2018 to 2025. Tap any photo to open it.', 'Gallery') +
      sec('sec--tight', '<div class="pgrid">' + D.gallery.map(function (g) { return '<figure>' + gpic(g[0], 'pic--r') + '<figcaption>' + esc(g[3]) + '</figcaption></figure>'; }).join('') + '</div><p class="small">All photos are from fortbendtexans.com.</p>');
  };

  P.news = function () {
    var tags = ['All'];
    D.news.forEach(function (n) { if (tags.indexOf(n.tag) < 0) tags.push(n.tag); });
    return ph('News', 'Signings, titles and tryout notices from the Texans.', 'Latest') +
      sec('sec--tight', '<div class="chips" id="newsChips">' + tags.map(function (t, i) { return '<button type="button" class="chip' + (i === 0 ? ' is-on' : '') + '" data-tag="' + t + '">' + t + '</button>'; }).join('') + '</div><div class="nlistg" id="newsList">' +
        D.news.map(function (n) {
          return '<article class="nw" data-tag="' + n.tag + '">' + (n.img ? pic('img/' + n.img + '.webp', n.w, n.h, n.t, 'pic--r', 'img/' + n.img + '.webp') : '') + '<div class="nw__tx"><p class="nw__d">' + nice(n.d) + ' &middot; ' + n.tag + '</p><h3>' + esc(n.t) + '</h3><p>' + esc(n.x) + '</p>' +
            (n.full ? '<button class="flyer" data-full="img/news/' + n.full + '.webp" data-cap="' + esc(n.t) + '">Open the club\'s graphic</button>' : '') + (n.link ? '<a class="more" href="' + n.link + '">Tryout details</a>' : '') + '</div></article>';
        }).join('') + '</div>');
  };

  P.contact = function () {
    var b = D.staff[0], d = D.staff[1];
    return ph('Contact', 'Call or text. A coach or Debbie will get back to you.', 'Reach the Texans') +
      sec('', '<div class="split"><div><div class="ctc"><a href="' + tel(C.phone) + '"><span>Texans office</span><b>' + C.phone + '</b></a><a href="' + tel(b.phone) + '"><span>' + b.n + ', ' + b.role + '</span><b>' + b.phone + '</b><i>Tryouts, teams, playing time</i></a><a href="' + tel(d.phone) + '"><span>' + d.n + ', ' + d.role + '</span><b>' + d.phone + '</b><i>Registration, fees, payment plans</i></a><a href="mailto:' + C.email + '"><span>Email</span><b class="em">' + C.email + '</b></a></div>' +
        '<address class="addr"><b>' + C.field + '</b><br>' + C.addr1 + '<br>' + C.addr2 + '</address><a class="more" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
        '<form class="form form--card sample-form" data-done="Message ready|The Texans would get this and reply by phone or email."><h3>Send a message</h3>' + field('c_name', 'Your name', 'text', 'required') + '<div class="frow">' + field('c_phone', 'Phone', 'tel') + field('c_email', 'Email', 'email', 'required') + '</div>' + select('c_about', 'About', ['Tryouts', 'Registration and fees', 'Skills School', 'High school and recruiting', 'Sponsoring or donating', 'Something else']) + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" name="c_msg" rows="4" required></textarea></div><button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--paper', head('', 'All coaches', '') + '<ul class="stafflist">' + D.staff.map(function (s) { return '<li><b>' + s.n + '</b><span>' + s.role + '</span><a href="' + tel(s.phone) + '">' + s.phone + '</a></li>'; }).join('') + '</ul>');
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbX" aria-label="Close photo">Close</button><img id="lbImg" alt=""><p id="lbCap"></p></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lastF = null;
  function openLb(el) { lastF = el; lbImg.src = el.getAttribute('data-full'); lbImg.alt = el.getAttribute('data-cap') || ''; lbCap.textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('noscroll'); document.getElementById('lbX').focus(); }
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('noscroll'); if (lastF) lastF.focus(); }
  document.addEventListener('click', function (e) { var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); } else if (!lb.hidden && (e.target === lb || e.target.id === 'lbX')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full][role="button"]')) { e.preventDefault(); openLb(e.target); } });

  /* sample forms */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (f.id === 'skForm' && !f.querySelector('input[name="s_ses"]:checked')) { var s = document.getElementById('skSum'); s.innerHTML = '<p class="sum__warn">Tap at least one season above.</p>'; s.scrollIntoView({ block: 'center' }); return; }
      var d = (f.getAttribute('data-done') || 'Done|Thanks.').split('|'), box = document.createElement('div');
      box.innerHTML = done(d[0], d[1]); f.replaceWith(box.firstChild);
      var el = document.querySelector('.done'); if (el) { el.focus(); el.scrollIntoView({ block: 'center' }); }
    });
  });

  /* register summary */
  var rf = document.getElementById('regForm');
  if (rf) {
    var rs = document.getElementById('regSum');
    var upd = function () {
      var r = feeRow(rf.querySelector('input[name="r_div"]:checked').value), plan = rf.querySelector('input[name="r_pay"]:checked').value === 'plan', F = D.fees;
      var total = r.price + (r.reg ? F.reg : 0), h = '<h3>' + r.name + '</h3><dl><div><dt>Season fee</dt><dd>' + money(r.price) + '</dd></div>' + (r.reg ? '<div><dt>Annual registration fee</dt><dd>' + money(F.reg) + '</dd></div>' : '') + '<div class="sum__t"><dt>Total</dt><dd>' + money(total) + '</dd></div>';
      if (plan) {
        var rest = total - F.down, n = 4, each = Math.round(rest / n * 100) / 100;
        h += '<div class="sum__due"><dt>Due at registration</dt><dd>' + money(F.down) + '</dd></div></dl><p class="sum__plan"><b>Then ' + n + ' payments of ' + money(each) + '</b> ' + smp('Sample schedule') + '<br>The club sets the remaining installments by your registration date.</p>';
      } else h += '<div class="sum__due"><dt>Due at registration</dt><dd>' + money(total) + '</dd></div></dl>';
      if (!r.reg) h += '<p class="sum__plan">The club lists this option at ' + money(r.price) + ' with no separate registration line.</p>';
      rs.innerHTML = h;
    };
    rf.addEventListener('change', upd); upd();
  }

  /* skills school running total */
  var sf = document.getElementById('skForm');
  if (sf) {
    var ss = document.getElementById('skSum');
    var upd2 = function () {
      var c = sf.querySelectorAll('input[name="s_ses"]:checked'), t = 0, names = [];
      Array.prototype.forEach.call(c, function (x) { t += +x.getAttribute('data-price'); names.push(x.parentNode.querySelector('b').textContent); });
      ss.innerHTML = c.length ? '<h3>' + D.skills.groups[+sf.querySelector('input[name="s_grp"]:checked').value] + '</h3><dl>' + names.map(function (n) { return '<div><dt>' + n + '</dt><dd>' + money(D.skills.sessions[0].price) + '</dd></div>'; }).join('') + '<div class="sum__due"><dt>Total ' + smp('Sample prices') + '</dt><dd>' + money(t) + '</dd></div></dl>' : '<p class="sum__empty">Nothing picked yet. Your total shows here.</p>';
    };
    sf.addEventListener('change', upd2); upd2();
  }

  /* news filter */
  var chips = document.getElementById('newsChips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return; var t = b.getAttribute('data-tag');
    Array.prototype.forEach.call(chips.children, function (c) { c.classList.toggle('is-on', c === b); });
    Array.prototype.forEach.call(document.querySelectorAll('#newsList .nw'), function (n) { n.hidden = t !== 'All' && n.getAttribute('data-tag') !== t; });
  });
})();

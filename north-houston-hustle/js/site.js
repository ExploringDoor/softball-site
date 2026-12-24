/* North Houston Hustle sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.NHH, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function $(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s, end) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + (end ? '<small>to ' + dt(end).getDate() + '</small>' : '') + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate(); }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function loc(id) { return D.locations.filter(function (l) { return l.id === id; })[0]; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function initials(n) { return n.replace(/"[^"]*"/g, '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function trim() { return '<div class="trim" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  /* Picture box that holds its shape: ratio on the box, image fills it. */
  function pic(src, ratio, alt, pos, cls, full) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function gpic(id, ratio, cls, small) { var g = gp(id); return pic('img/photos/' + id + (small ? '_s' : '') + '.webp', ratio || (g[1] + '/' + g[2]), g[4], g[3], cls, 'img/photos/' + id + '.webp'); }
  function num(n) { return '<span class="num" aria-hidden="true">' + n + '</span>'; }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['training.html', 'Training'], ['alumni.html', 'Alumni'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos']];
  var MORE = [['players.html', 'Players board'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['gym.html', 'Gym rental'], ['about.html', 'About'], ['news.html', 'News'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="North Houston Hustle home"><img src="img/logo.webp" alt="North Houston Hustle" width="609" height="720"></a>' +
      '<a class="hd__name" href="index.html"><b>North Houston</b><span>Hustle</span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' + trim() +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__try" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Coach Jordan: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    var links = NAV.concat(MORE);
    return trim() + '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo.webp" alt="North Houston Hustle" width="609" height="720" loading="lazy"></a>' +
      '<div class="ft__mid"><p class="ft__slogan">' + C.slogan + '</p><nav class="ft__links" aria-label="Footer">' + links.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav></div>' +
      '<div class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a><span><a href="' + C.ig + '" rel="noopener">Instagram</a> <a href="' + C.fb + '" rel="noopener">Facebook</a> <a href="' + C.x + '" rel="noopener">X</a></span></div>' +
      '</div><p class="ft__note">Sample site built for North Houston Hustle by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function hero(title, sub, crumb) {
    return '<section class="ph"><div class="wrap ph__in">' + eyebrow(crumb || 'North Houston Hustle') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd2(eb, h, p, link) { return '<div class="hd2">' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function seg(name, opts, legend) { return '<fieldset class="seg"><legend class="vh">' + legend + '</legend>' + opts.map(function (o, i) { var v = typeof o === 'string' ? [o, o] : o; return '<label><input type="radio" name="' + name + '" value="' + esc(v[0]) + '"' + (i === 0 && name.charAt(0) === '_' ? ' checked' : '') + '><span>' + v[1] + '</span></label>'; }).join('') + '</fieldset>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function grades() { return ['Kindergarten', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']; }

  function teamCard(t) {
    return '<a class="jc jc--' + t.g.toLowerCase() + '" href="team.html?t=' + t.id + '"><div class="jc__top"><span class="jc__big">' + t.big + '</span></div><div class="jc__b"><h3>' + t.name + '</h3><p>' + (t.hc ? 'Coach ' + esc(t.hc) : 'Head coach to be announced') + '</p><span class="jc__go">' + t.roster.length + ' players <i>Roster</i></span></div></a>';
  }
  function commitCard(c) {
    var yr = (c[2].match(/(20\d\d)$/) || [])[1], school = c[2].replace(/\s*20\d\d$/, '');
    return '<a class="cmt" href="img/commits/' + c[0] + '.webp" data-full="img/commits/' + c[0] + '.webp" data-l="' + esc(c[4]) + '" aria-label="' + esc(c[1] + ', ' + c[5] + '. Open the club\'s graphic') + '"><div class="pic" style="aspect-ratio:4/5">' + (D.commitInitials.indexOf(c[0]) > -1 ? '<span class="cmt__ini" aria-hidden="true">' + initials(c[1]) + '</span>' : '<img src="img/alumni/' + c[0] + '.webp" alt="' + esc(c[1]) + '" loading="lazy" width="400" height="500">') + (yr ? '<span class="cmt__y">Class of ' + yr + '</span>' : '') + '</div><div class="cmt__b">' + (c[4] ? '<span class="cmt__l">' + c[4] + '</span>' : '') + '<b>' + esc(c[1]) + '</b><em>' + esc(c[5]) + '</em>' + (school || c[3] ? '<small>' + esc([c[3], school].filter(Boolean).join(' · ')) + '</small>' : '') + '</div></a>';
  }
  function quote(q) { return '<figure class="qt"><blockquote>' + esc(q[1]) + '</blockquote><figcaption>' + esc(q[0]) + '</figcaption></figure>'; }
  function tryStrip() {
    var T = D.tryouts, l = loc(T.where);
    return '<section class="try"><div class="wrap try__in"><div class="try__t">' + eyebrow('Free tryouts') + '<h2>Spring/Summer 2027 AAU team tryouts</h2><p>' + l.name + ', ' + l.addr + ' ' + l.city + '</p><div class="try__dates">' + T.dates.map(function (d) { return tile(d); }).join('') + '</div></div>' +
      '<div class="try__g"><ul class="rows">' + T.groups.map(function (g) { return '<li><span>' + g[0] + '</span><b>' + g[1] + '</b></li>'; }).join('') + '</ul><a class="btn btn--red btn--block" href="tryouts.html">Pick a date and sign up</a></div></div></section>';
  }
  function sponsors() { return '<ul class="spn">' + D.sponsors.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>'; }
  function locCards() { return '<div class="lgrid">' + D.locations.map(function (l) { return '<div class="lcard"><h3>' + l.name + '</h3><p class="lcard__a">' + l.addr + '<br>' + l.city + '</p><p>' + l.use + '</p><a class="lnk" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.addr.replace(' Bldg G', '') + ', ' + l.city) + '" rel="noopener">Directions</a></div>'; }).join('') + '</div>'; }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>' + C.slogan + '</h2><p>Questions about teams, training or the gym? Call or text Coach Jordan.</p></div><div class="cta__btns"><a class="btn btn--white" href="' + sms(C.phone) + '">Text ' + C.phone + '</a><a class="btn btn--line" href="contact.html">Send a message</a></div></div></section>';
  }

  /* Sample season: the club does not post game schedules, so these weekends are placeholders. */
  var SAMPLE_EVENTS = [['2027-03-13', '2027-03-14', 'Season opener weekend', 'Houston, TX'], ['2027-04-03', '2027-04-04', 'Spring tournament', 'Humble, TX'], ['2027-04-24', '2027-04-25', 'Spring tournament', 'Katy, TX'], ['2027-05-15', '2027-05-16', 'Regional tournament', 'Dallas, TX'], ['2027-06-05', '2027-06-06', 'Summer tournament', 'Houston, TX'], ['2027-06-26', '2027-06-27', 'Summer tournament', 'San Antonio, TX'], ['2027-07-10', '2027-07-11', 'Season finale', 'Houston, TX']];
  function sampleSched(t) {
    var i = D.teams.indexOf(t), list = SAMPLE_EVENTS.filter(function (e, k) { return t.hs || k !== 3; });
    return '<div class="evs">' + list.map(function (e, k) { return '<div class="ev">' + tile(e[0], e[1]) + '<div><span class="ev__k">Tournament ' + smp() + '</span><h3>' + e[2] + '</h3><p>' + e[3] + ' · ' + (3 + (i + k) % 2) + ' game guarantee</p></div></div>'; }).join('') + '</div>';
  }

  var P = {};

  P.home = function () {
    var players = D.teams.reduce(function (a, t) { return a + t.roster.length; }, 0);
    return '<section class="hero"><div class="wrap hero__in">' +
      '<div class="hero__txt"><img class="hero__logo" src="img/logo.webp" alt="North Houston Hustle" width="609" height="720">' +
      '<p class="hero__where">Porter · Humble · Kingwood<span>, Texas</span></p>' +
      '<h1><span>Play<i>.</i></span> <span>Pray<i>.</i></span> <span>Repeat<i>.</i></span></h1>' +
      '<p class="hero__sub">Christian youth basketball for boys and girls ages 5 to 18 across Greater North Houston. <span>AAU teams, skills training and our own gym. </span>Since ' + C.est + '.</p>' +
      '<div class="hero__btns"><a class="btn btn--red" href="tryouts.html">2027 tryouts</a><a class="btn btn--ink" href="teams.html">Meet the teams</a></div></div>' +
      '<div class="hero__pics">' + gpic('p08', '6/7', 'ban ban--a') + gpic('p01', '5/7', 'ban ban--b') + gpic('p13', '5/7', 'ban ban--c') + '</div>' +
      '</div></section>' +
      tryStrip() +
      sec('sec--tight', '<div class="facts"><div><b>' + C.est + '</b><span>Founded in Porter by Coach Jordan Housman</span></div><div><b>' + D.teams.length + '</b><span>Boys and girls teams on the floor this season</span></div><div><b>' + players + '</b><span>Players on the rosters</span></div><div><b>' + D.commits.length + '</b><span>Hustle alumni on the college commit wall</span></div></div>') +
      sec('sec--stripe', hd2('Teams', 'Twelve teams. One family.', 'Boys from the class of 2035 through 17U Varsity, and girls from 2033 Gold through 16U JV. Every roster is one tap away.', ['teams.html', 'All teams and rosters']) + '<div class="jgrid">' + D.teams.map(teamCard).join('') + '</div>') +
      sec('', '<div class="split"><div>' + pic('img/coaches/jordan.webp', '1/1', 'Coach Jordan Housman', '50% 20%', 'pic--r') + '</div><div>' + eyebrow('Training') + '<h2>Get better with Coach Jordan</h2><p>Private lessons at our home gym, the Monday night Training Combine and drop in gym time. Pick what you want and sign up in a minute, right here.</p>' +
        '<ul class="price"><li><span>Private training, 45 minutes</span><b>$60</b></li><li><span>6 Week Training Combine</span><b>$200</b></li><li><span>Drop in gym time, per hour</span><b>$10</b></li></ul>' +
        '<div class="btns"><a class="btn btn--red" href="training.html">Training and sign up</a><a class="btn btn--line-ink" href="gym.html">Rent the gym</a></div></div></div>') +
      sec('sec--ink', hd2('Alumni', D.commits.length + ' Hustle players. ' + D.commits.length + ' college rosters.', 'From Texas A&M and Houston Christian to junior colleges across the country. Tap a card to see the club\'s commitment graphic.', ['alumni.html', 'See all ' + D.commits.length]) + '<div class="cgrid cgrid--home">' + D.commits.slice(0, 8).map(commitCard).join('') + '</div>') +
      sec('', hd2('Photos', 'From the club gallery', '', ['photos.html', 'All photos']) + '<div class="strip">' + ['p14', 'p09', 'p11', 'p03', 'p16', 'p04'].map(function (id) { return gpic(id, '4/5', '', true); }).join('') + '</div>') +
      sec('sec--ice', hd2('Hustle families', 'What parents and players say') + '<div class="qgrid">' + D.quotes.slice(0, 3).map(quote).join('') + '</div><p class="center"><a class="lnk" href="about.html#families">More from Hustle families</a></p>') +
      sec('sec--tight', '<div class="hd2 hd2--sm">' + eyebrow('2026 corporate sponsors') + '<h2>Thank you to our sponsors</h2></div>' + sponsors()) +
      cta();
  };

  P.teams = function () {
    function grp(g, title, sub) { var ts = D.teams.filter(function (t) { return t.g === g; }); return hd2(ts.length + ' teams', title, sub) + '<div class="jgrid">' + ts.map(teamCard).join('') + '</div>'; }
    return hero('Teams', 'Every North Houston Hustle team for the current season, with its coaches and full roster.', 'AAU basketball') +
      sec('sec--stripe', grp('Boys', 'Boys teams', 'Class of 2035 through 17U Varsity. Gold and Platinum squads.')) +
      sec('', grp('Girls', 'Girls teams', 'Lady Hustle, from the class of 2033 through 16U JV.')) +
      sec('sec--ice', '<div class="split split--top"><div>' + eyebrow('Season') + '<h2>How a Hustle season works</h2><ul class="ticks"><li>' + D.season.length + '</li>' + D.season.weekly.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '<li>Practices at Humble Sports Center and Christian Life Center</li></ul><div class="btns"><a class="btn btn--red" href="tryouts.html">2027 tryouts</a><a class="btn btn--line-ink" href="register.html">Registration and tuition</a></div></div><div>' + gpic('p09', '4/3', 'pic--r') + '</div></div>');
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], bio = D.coaches.filter(function (c) { return t.hc && c.name === t.hc; })[0], g = gp(t.photo);
    document.title = t.name + ' | North Houston Hustle';
    return hero(t.name, (t.hc ? 'Head Coach: ' + esc(t.hc) : 'Head coach to be announced') + (t.ac ? '<br>Assistant: ' + esc(t.ac) : ''), '<a href="teams.html">Teams</a> / ' + t.g) +
      sec('', '<div class="split split--top"><div><div class="hd2 hd2--sm">' + eyebrow('Roster') + '<h2>' + t.roster.length + ' players</h2></div><ol class="ros ros--' + t.g.toLowerCase() + '">' + t.roster.map(function (r, i) { var inner = num(r[0]) + '<span class="ros__n">' + esc(r[1]) + '</span>'; return '<li>' + (t.hs ? '<a href="player.html?p=' + t.id + '-' + i + '">' + inner + '<i>Profile</i></a>' : '<div>' + inner + '</div>') + '</li>'; }).join('') + '</ol>' + (t.hs ? '<p class="fine">High school age players each get a profile page college coaches can open. <a href="players.html">See the players board</a>.</p>' : '') + '</div>' +
        '<div>' + pic('img/photos/' + g[0] + '.webp', '4/5', g[4], g[3], 'pic--r', 'img/photos/' + g[0] + '.webp') + '<p class="fine">Photo from the club gallery.</p>' +
        (bio ? '<div class="coachmini"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/' + bio.id + '.webp" alt="' + esc(bio.name) + '" loading="lazy" style="object-position:' + bio.pos + '"></div><div><b>' + esc(bio.name) + '</b><span>' + esc(bio.role) + '</span><a class="lnk" href="coaches.html#' + bio.id + '">Read bio</a></div></div>' : '') + '</div></div>') +
      sec('sec--ice', '<div class="split split--top"><div>' + hd2('Schedule', 'Tournament weekends ' + smp(), 'The club has not posted this team\'s 2027 schedule yet. This is how it would look here once it is set.') + sampleSched(t) + '</div><div><div class="hd2 hd2--sm">' + eyebrow('Every week') + '<h2>Practice and training</h2></div><ul class="ticks">' + D.season.weekly.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '<li>Season runs ' + D.season.length + '</li></ul>' + ['hsc', 'clc'].map(function (id) { var l = loc(id); return '<div class="lcard lcard--flat"><h3>' + l.name + '</h3><p class="lcard__a">' + l.addr + ', ' + l.city + '</p></div>'; }).join('') + '<div class="btns"><a class="btn btn--red" href="tryouts.html">Try out for this team</a></div></div></div>') +
      sec('', hd2('', 'More teams') + '<div class="chips">' + D.teams.filter(function (x) { return x.id !== t.id; }).map(function (x) { return '<a class="chip" href="team.html?t=' + x.id + '">' + x.name + '</a>'; }).join('') + '</div>');
  };

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; });
    return hero('Players board', 'For college coaches: every high school age Hustle player by team. Names and numbers are from the club\'s own rosters.', 'Recruiting') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter by team"><button class="chip" aria-pressed="true" data-t="">All teams</button>' + hs.map(function (t) { return '<button class="chip" aria-pressed="false" data-t="' + t.id + '">' + t.name + '</button>'; }).join('') + '</div>' +
        '<div class="board" id="board">' + hs.map(function (t) { return t.roster.map(function (r, i) { return '<a class="brow" data-t="' + t.id + '" href="player.html?p=' + t.id + '-' + i + '">' + num(r[0]) + '<span class="brow__n">' + esc(r[1]) + '</span><span class="brow__t">' + t.name + '</span><i>Profile</i></a>'; }).join(''); }).join('') + '</div>') +
      sec('sec--ice', '<div class="split"><div>' + eyebrow('What a full profile looks like') + '<h2>Height, position, averages and film in one link</h2><p>Each player page can carry measurables, season averages, a highlight link and the coach to call. Here is one filled in with made up numbers so you can see it.</p><a class="btn btn--red" href="player.html?p=sample">Open the sample player page</a></div><div>' + gpic('p10', '4/3', 'pic--r') + '</div></div>');
  };

  P.player = function () {
    var id = qs('p') || 'sample', sample = id === 'sample', t, r, name, n;
    if (!sample) { var a = id.split('-'); t = team(a[0]); r = t && t.roster[+a[1]]; if (!r) sample = true; }
    if (sample) { name = 'Sample Player'; n = 12; t = team('b17p'); } else { name = r[1]; n = r[0]; }
    document.title = name + ' | North Houston Hustle';
    var coach = { name: 'Jordan Housman', role: 'Club Owner and Program Director' };
    var head = '<section class="pp"><div class="wrap pp__in"><div class="pp__badge">' + (sample ? '<span class="pp__ini">SP</span>' : '<span class="pp__num">' + n + '</span>') + '</div><div class="pp__t">' + eyebrow('<a href="players.html">Players board</a> / <a href="team.html?t=' + t.id + '">' + t.name + '</a>') + '<h1>' + esc(name) + (sample ? ' ' + smp('Sample page') : '') + '</h1><p class="pp__meta">#' + n + ' · ' + t.name + (sample ? ' · 6\'2 Guard · Class of 2028 ' + smp() : '') + '</p></div></div></section>';
    var contact = '<div class="ccard"><div class="pic" style="aspect-ratio:1/1"><img src="img/coaches/jordan.webp" alt="Coach Jordan Housman" loading="lazy" style="object-position:50% 20%"></div><div><b>' + coach.name + '</b><span>' + coach.role + '</span><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>';
    if (sample) {
      return head +
        sec('', '<p class="notice">Everything on this page is made up to show what a full player page could hold. No real Hustle player is shown here.</p><div class="split split--top"><div><div class="hd2 hd2--sm">' + eyebrow('Measurables') + '<h2>The basics ' + smp() + '</h2></div><div class="meas">' + [['Height', '6\'2'], ['Position', 'Guard'], ['Class', '2028'], ['Wingspan', '6\'5'], ['GPA', '3.6'], ['Hand', 'Right']].map(function (m) { return '<div><span>' + m[0] + '</span><b>' + m[1] + '</b></div>'; }).join('') + '</div>' +
          '<div class="hd2 hd2--sm"><h2>Season averages ' + smp() + '</h2></div><div class="tw"><table class="tb"><thead><tr><th>Season</th><th>GP</th><th>PTS</th><th>REB</th><th>AST</th><th>STL</th><th>3P%</th></tr></thead><tbody><tr><td>2026 AAU</td><td>31</td><td>14.2</td><td>4.1</td><td>5.3</td><td>2.0</td><td>37</td></tr><tr><td>2025 AAU</td><td>28</td><td>9.8</td><td>3.2</td><td>3.9</td><td>1.6</td><td>33</td></tr></tbody></table></div></div>' +
          '<div><div class="hd2 hd2--sm">' + eyebrow('Film') + '<h2>Highlights ' + smp() + '</h2></div><a class="film" href="player.html?p=sample" aria-label="Sample highlight link"><span class="film__play" aria-hidden="true"></span><b>2026 summer highlights</b><small>A link to the player\'s film goes here</small></a>' +
          '<div class="hd2 hd2--sm">' + eyebrow('Contact') + '<h2>Coach to call</h2></div>' + contact + '<button class="btn btn--line-ink" id="copyBtn" type="button">Copy link to this page</button></div></div>') + cta();
    }
    return head +
      sec('', '<div class="split split--top"><div><div class="hd2 hd2--sm">' + eyebrow('Profile') + '<h2>On the roster</h2></div><div class="meas"><div><span>Team</span><b>' + t.name + '</b></div><div><span>Number</span><b>' + n + '</b></div><div><span>Head coach</span><b>' + esc(t.hc || 'To be announced') + '</b></div></div><p class="fine">Height, position, class year, averages and a highlight link are added by the club and the family. Nothing is shown here that the club has not already posted.</p><a class="btn btn--line-ink" href="player.html?p=sample">See a filled in sample page</a></div>' +
        '<div><div class="hd2 hd2--sm">' + eyebrow('Contact') + '<h2>Coach to call</h2></div>' + contact + '<button class="btn btn--line-ink" id="copyBtn" type="button">Copy link to this page</button></div></div>') +
      sec('sec--ice', hd2('Teammates', t.name) + '<div class="chips">' + t.roster.map(function (x, i) { return x === r ? '' : '<a class="chip" href="player.html?p=' + t.id + '-' + i + '">#' + x[0] + ' ' + esc(x[1]) + '</a>'; }).join('') + '</div>');
  };

  P.alumni = function () {
    var groups = [['', 'All ' + D.commits.length], ['NCAA', 'NCAA'], ['NJCAA', 'Junior college'], ['OTHER', 'NAIA and more']];
    return hero('Alumni', D.commits.length + ' Hustle players who went on to college basketball. Every card comes from the club\'s own commitment graphics.', 'College commits') +
      sec('', '<div class="chips" id="chips" role="group" aria-label="Filter by level">' + groups.map(function (g, i) { return '<button class="chip" aria-pressed="' + (i === 0) + '" data-l="' + g[0] + '">' + g[1] + '</button>'; }).join('') + '</div><div class="cgrid" id="cgrid">' + D.commits.map(commitCard).join('') + '</div><p class="fine">Tap a card to open the club\'s original graphic.</p>') +
      sec('sec--ice', '<div class="split"><div>' + eyebrow('The goal') + '<h2>Help players earn a college scholarship</h2><p>' + C.about.split('. ').slice(-1)[0] + '</p><div class="btns"><a class="btn btn--red" href="tryouts.html">2027 tryouts</a><a class="btn btn--line-ink" href="players.html">Players board</a></div></div><div>' + gpic('p01', '4/5', 'pic--r') + '</div></div>');
  };

  P.schedule = function () {
    var T = D.tryouts, l = loc(T.where), cl = loc('clc');
    var real = T.dates.map(function (d) { return { date: d, k: 'Tryout', title: T.title, sub: l.name + ' · Girls 1:00 PM, boys from 2:15 PM', link: ['tryouts.html', 'Sign up'] }; })
      .concat(D.combine.dates.filter(function (d) { return d >= '2026-12-23'; }).map(function (d) { return { date: d, k: 'Training', title: '6 Week Training Combine', sub: cl.name + ' · 7:00 to 8:00 PM', link: ['training.html', 'Training'] }; }))
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    return hero('Schedule', 'Club dates first, then each team\'s tournament weekends.', 'Calendar') +
      sec('', '<div class="split split--top"><div>' + hd2('Coming up', 'Club dates') + '<div class="evs">' + real.map(function (e) { return '<div class="ev">' + tile(e.date) + '<div><span class="ev__k">' + e.k + '</span><h3>' + e.title + '</h3><p>' + e.sub + '</p><a class="lnk" href="' + e.link[0] + '">' + e.link[1] + '</a></div></div>'; }).join('') + '<div class="ev"><div class="dtile dtile--wide"><span>Mar</span><b>to</b><i>Jul</i></div><div><span class="ev__k">Season</span><h3>Spring/Summer 2027 AAU season</h3><p>' + D.season.length + '. One team practice and one skills session every week.</p></div></div></div></div>' +
        '<div>' + hd2('By team', 'Tournament weekends ' + smp(), 'The club has not posted 2027 game schedules yet. Pick a team to see how its weekends would be listed here.') + '<div class="fld fld--pick"><label for="schedTeam">Team</label><select id="schedTeam">' + D.teams.map(function (t) { return '<option value="' + t.id + '">' + t.name + '</option>'; }).join('') + '</select></div><div id="schedOut">' + sampleSched(D.teams[0]) + '</div></div></div>') +
      sec('sec--ice', hd2('Where we play', 'Gyms') + locCards());
  };

  P.tryouts = function () {
    var T = D.tryouts, l = loc(T.where);
    return hero('2027 Tryouts', 'Spring/Summer 2027 AAU team tryouts. Three Saturdays at ' + l.name + '. Free, but you need to sign up first.', 'Join the Hustle') +
      sec('', '<div class="split split--top"><div>' + hd2('Dates', 'Choose the date that works best') + '<div class="try__dates try__dates--light">' + T.dates.map(function (d) { return tile(d); }).join('') + '</div><ul class="rows rows--light">' + T.groups.map(function (g) { return '<li><span>' + g[0] + '</span><b>' + g[1] + '</b></li>'; }).join('') + '</ul><div class="lcard lcard--flat"><h3>' + l.name + '</h3><p class="lcard__a">' + l.addr + ', ' + l.city + '</p></div><ul class="ticks">' + T.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' +
        '<p>' + '<a class="lnk lnk--fly" href="img/gfx/tryouts.webp" data-full="img/gfx/tryouts.webp">See the club\'s tryout flyer</a>' + '</p>' + gpic('p17', '4/5', 'pic--r pic--mt') + '</div>' +
        '<form class="form form--ink sample-form" id="tryForm" data-kind="tryout"><h2>Tryout sign up</h2><p class="form__lead">Right here on the club site. No separate account to create.</p>' +
        step(1, 'Who is trying out?') + seg('t_group', T.groups.map(function (g) { return [g[0] + ' at ' + g[1], g[0] + '<small>' + g[1] + '</small>']; }), 'Group') +
        step(2, 'Which Saturday?') + seg('t_date', T.dates.map(function (d) { var x = dt(d); return [longDate(d), MON[x.getMonth()] + ' ' + x.getDate()]; }), 'Date') +
        step(3, 'Player and parent') + '<div class="fgrid">' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + select('t_grade', 'Grade', grades()) + field('t_parent', 'Parent or guardian', 'text', 'required') + field('t_phone', 'Cell phone', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email', 'required') + select('t_exp', 'New to the Hustle?', ['New player', 'Returning player']) +
        '<p class="form__err" id="tryErr" hidden>Pick a group and a Saturday first.</p><button class="btn btn--red btn--block" type="submit">Save my tryout spot</button>' + formNote() + '</form></div>') +
      sec('sec--ice', '<div class="split"><div>' + eyebrow('After you make a team') + '<h2>Season info</h2><ul class="ticks"><li>' + D.season.length + '</li>' + D.season.weekly.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul><ul class="price">' + D.season.tuition.map(function (x) { return '<li><span>' + x[1] + ', starting at</span><b>' + money(x[2]) + '</b></li>'; }).join('') + '<li><span>Uniform fee, new players only</span><b>' + money(D.season.uniform) + '</b></li></ul><a class="btn btn--line-ink" href="register.html">See registration</a></div><div>' + gpic('p14', '4/5', 'pic--r') + '</div></div>');
  };

  P.register = function () {
    var S = D.season;
    return hero('Register', 'Made a team? Lock in your spot for Spring/Summer 2027 here.', 'Season registration') +
      sec('', '<p class="notice">Sample registration. Tuition and the uniform fee are from the club\'s season info guide. The payment plan is made up to show the feature. No card details are asked for and nothing is sent.</p>' +
        '<div class="split split--top"><form class="form form--ink sample-form" id="regForm" data-kind="reg"><h2>2027 season registration</h2>' +
        step(1, 'Team level') + seg('r_lvl', S.tuition.map(function (x) { return [x[0], x[1] + '<small>from ' + money(x[2]) + '</small>']; }), 'Team level') +
        step(2, 'Team and player') + '<div class="fgrid">' + select('r_team', 'Team', D.teams.map(function (t) { return t.name; })) + select('r_grade', 'Grade', grades()) + field('r_player', 'Player name', 'text', 'required autocomplete="off"') + field('r_dob', 'Date of birth', 'date') + select('r_jersey', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Number wanted', 'text', 'inputmode="numeric" maxlength="2"') + '</div>' +
        '<label class="chk"><input type="checkbox" id="r_new" name="r_new"><span>New player, add the ' + money(S.uniform) + ' uniform fee</span></label>' +
        step(3, 'How would you like to pay?') + seg('r_plan', [['full', 'Pay in full'], ['plan', '5 monthly payments ' + smp()]], 'Payment') +
        step(4, 'Parent or guardian') + '<div class="fgrid">' + field('r_parent', 'Name', 'text', 'required') + field('r_phone', 'Cell phone', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') +
        '<label class="chk"><input type="checkbox" required><span>I agree to the club code of conduct and medical release ' + smp() + '</span></label>' +
        '<div class="sum" id="regSum"><div class="sum__rows" id="regRows"><p>Pick a team level to see the total.</p></div><div class="sum__t"><span>Total</span><b id="regTotal">$0</b></div></div>' +
        '<p class="form__err" id="regErr" hidden>Pick a team level first.</p><button class="btn btn--red btn--block" type="submit">Register</button>' + formNote() + '</form>' +
        '<div>' + hd2('Tuition', 'What the season costs', 'From the club\'s Spring/Summer 2027 season info guide.') + '<ul class="price">' + S.tuition.map(function (x) { return '<li><span>' + x[1] + ', starting at</span><b>' + money(x[2]) + '</b></li>'; }).join('') + '<li><span>Uniform fee, new players only</span><b>' + money(S.uniform) + '</b></li></ul><ul class="ticks"><li>' + S.length + '</li>' + S.weekly.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul>' + '<p>' + '<a class="lnk lnk--fly" href="img/gfx/season.webp" data-full="img/gfx/season.webp">See the club\'s season info guide</a>' + '</p>' + gpic('p03', '4/5', 'pic--r pic--mt') + '</div></div>');
  };

  P.training = function () {
    var groups = [], seen = {};
    D.training.forEach(function (x) { if (!seen[x.group]) { seen[x.group] = 1; groups.push(x.group); } });
    var cl = loc('clc'), hm = loc('home'), left = D.combine.dates.filter(function (d) { return d >= '2026-12-23'; });
    return hero('Training', 'Private lessons, the Monday night Training Combine and drop in gym time with Coach Jordan and the Hustle staff.', 'Skills training') +
      sec('', '<div class="tcards">' +
        '<article class="tcard"><span class="tcard__k">One on one</span><h3>Private training with Coach Jordan</h3><ul class="price price--sm"><li><span>45 minute session</span><b>$60</b></li><li><span>Pack of 5 <small>saves $50</small></span><b>$250</b></li><li><span>1 hour session</span><b>$75</b></li><li><span>Pack of 5 <small>saves $75</small></span><b>$350</b></li></ul><p>Open availability. All lessons take place at our home training facility, ' + hm.addr + ', ' + hm.city + '.</p>' + '<a class="lnk lnk--fly" href="img/gfx/private.webp" data-full="img/gfx/private.webp">See the club\'s flyer</a>' + '</article>' +
        '<article class="tcard tcard--hot"><span class="tcard__k">Monday nights</span><h3>Coach Jordan\'s 6 Week Training Combine</h3><ul class="price price--sm"><li><span>Per player, all six weeks</span><b>$200</b></li></ul><p>7:00 to 8:00 PM at ' + cl.name + ', ' + cl.addr + ', ' + cl.city + '.</p><ul class="tags">' + D.combine.focus.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul><p class="fine">Current session nights: ' + D.combine.dates.map(function (d) { var x = dt(d); return (x.getMonth() + 1) + '/' + x.getDate(); }).join(', ') + '. ' + left.length + ' left.</p>' + '<a class="lnk lnk--fly" href="img/gfx/combine.webp" data-full="img/gfx/combine.webp">See the club\'s flyer</a>' + '</article>' +
        '<article class="tcard"><span class="tcard__k">Get shots up</span><h3>Drop in gym usage</h3><ul class="price price--sm"><li><span>Per person, 1 hour time slot</span><b>$10</b></li></ul><p>At the NHH Basketball Facility. Monday to Friday 6 to 9 PM is not available because of AAU team practices. Call or text ahead to confirm the gym is open.</p>' + '<a class="lnk lnk--fly" href="img/gfx/dropin.webp" data-full="img/gfx/dropin.webp">See the club\'s flyer</a>' + '</article></div>') +
      sec('sec--ink', '<div class="split split--top split--form" id="signup"><div>' + eyebrow('Sign up') + '<h2>Build your training plan</h2><p>Four quick steps. Your total adds up as you tap. Coach Jordan follows up by text to lock in times.</p>' + pic('img/coaches/jordan.webp', '1/1', 'Coach Jordan Housman', '50% 20%', 'pic--r pic--coach') + '<p class="fine fine--dark">Coach Jordan Housman, Club Owner and Program Director. Coaching and training players for more than 10 years.</p></div>' +
        '<form class="form form--bare sample-form" id="trainForm" data-kind="train">' +
        step(1, 'Player\'s grade') + seg('g_grade', ['K to 2nd', '3rd to 5th', '6th to 8th', '9th to 12th'], 'Grade') +
        step(2, 'Tap what you want') + groups.map(function (g) { return '<p class="optg">' + g + '</p><div class="opts">' + D.training.filter(function (x) { return x.group === g; }).map(function (x) { return '<label class="opt"><input type="checkbox" name="g_pick" value="' + x.id + '"><span class="opt__box" aria-hidden="true"></span><span class="opt__t"><b>' + x.name + '</b><small>' + x.note + '</small></span><span class="opt__p">' + money(x.price) + '</span></label>'; }).join('') + '</div>'; }).join('') +
        '<p class="fine fine--dark">Combine sign ups after the deadline go on the list for the next session. Next session dates: ' + smp('Sample, not announced yet') + '</p>' +
        step(3, 'Best days for private lessons') + '<div class="days">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (d) { return '<label><input type="checkbox" name="g_day" value="' + d + '"><span>' + d + '</span></label>'; }).join('') + '</div>' + select('g_time', 'Time of day', ['After school', 'Evenings', 'Weekend mornings', 'Any time']) +
        step(4, 'Player and parent') + '<div class="fgrid">' + field('g_player', 'Player name', 'text', 'required autocomplete="off"') + field('g_parent', 'Parent or guardian', 'text', 'required') + field('g_phone', 'Cell phone', 'tel', 'required') + field('g_email', 'Email', 'email', 'required') + '</div><div class="fld"><label for="g_note">Anything to work on?</label><textarea id="g_note" name="g_note" rows="2"></textarea></div>' +
        '<div class="sum"><div class="sum__rows" id="trainRows"><p>Nothing picked yet.</p></div><div class="sum__t"><span>Total</span><b id="trainTotal">$0</b></div></div>' +
        '<p class="form__err" id="trainErr" hidden>Pick a grade and at least one session first.</p><button class="btn btn--red btn--block" type="submit">Request these sessions</button>' + formNote() + '</form></div>') +
      sec('sec--ice', '<div class="split"><div>' + eyebrow('Need the whole floor?') + '<h2>Rent the gym</h2><p>Full court for $100 an hour or the entire space for $200 an hour, with flexible hours.</p><a class="btn btn--red" href="gym.html">Gym rental</a></div><div>' + pic('img/photos/gym.webp', '1254/236', 'Inside the NHH Basketball Facility', '', 'pic--r') + '</div></div>');
  };

  P.gym = function () {
    var hm = loc('home');
    return hero('The gym', 'NHH Basketball Facility. Our home floor in Humble, off 59 North near IAH.', 'Home court') +
      '<div class="wrap gymban">' + pic('img/photos/gym.webp', '1254/236', 'Inside the NHH Basketball Facility', '', 'pic--r') + '</div>' +
      sec('', '<div class="split split--top"><div>' + hd2('Rental space', 'Rent the floor', 'Flexible hours. Weekly and monthly specials available.') + '<ul class="price"><li><span>Full court, per hour</span><b>' + money(D.gym.full) + '</b></li><li><span>Entire space, per hour</span><b>' + money(D.gym.all) + '</b></li><li><span>Drop in gym usage, per person per hour</span><b>$10</b></li></ul><p class="fine">Monday to Friday 6 to 9 PM is held for AAU team practices.</p><div class="hd2 hd2--sm"><h2>Good for</h2></div><ul class="tags tags--ink">' + D.gym.uses.map(function (u) { return '<li>' + u + '</li>'; }).join('') + '</ul></div>' +
        '<div><div class="lcard"><h3>' + hm.name + '</h3><p class="lcard__a">' + hm.addr + '<br>' + hm.city + '</p><p>Call for details: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p><a class="lnk" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('8717 Humble Westfield Rd, Humble, TX 77338') + '" rel="noopener">Directions</a></div>' + '<p class="flyp">' + '<a class="lnk lnk--fly" href="img/gfx/rental.webp" data-full="img/gfx/rental.webp">See the club\'s rental flyer</a>' + '</p>' + gpic('p07', '4/5', 'pic--r pic--mt') + '</div></div>') +
      sec('sec--ink', '<div class="split split--top split--form"><div>' + eyebrow('Request a time') + '<h2>Ask about a rental</h2><p>Tell us the day and how long. You get an estimate now and a call or text back to confirm the gym is open.</p></div>' +
        '<form class="form form--bare sample-form" id="gymForm" data-kind="gym">' + seg('_space', [['100', 'Full court<small>$100 an hour</small>'], ['200', 'Entire space<small>$200 an hour</small>']], 'Space') + '<div class="fgrid">' + field('y_date', 'Date', 'date', 'required') + select('y_start', 'Start time', ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '9:00 PM']) + select('y_hours', 'Hours', ['1', '2', '3', '4', '5', '6']) + select('y_use', 'What for', ['Basketball'].concat(D.gym.uses).concat(['Something else'])) + field('y_name', 'Your name', 'text', 'required') + field('y_phone', 'Cell phone', 'tel', 'required') + '</div>' +
        '<div class="sum"><div class="sum__t"><span>Estimate</span><b id="gymTotal">$100</b></div></div><button class="btn btn--red btn--block" type="submit">Send request</button>' + formNote() + '</form></div>');
  };

  P.coaches = function () {
    return hero('Coaches', 'Led by Coach Jordan Housman and a staff of former college and pro level players.', 'The staff') +
      sec('', '<div class="stf">' + D.coaches.map(function (c, i) {
        return '<article class="stf__c' + (i === 0 ? ' stf__c--lead' : '') + '" id="' + c.id + '"><div class="pic stf__p" style="aspect-ratio:1/1"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" style="object-position:' + c.pos + '"></div><div class="stf__b"><h2>' + esc(c.name) + '</h2><p class="stf__r">' + esc(c.role) + (c.team && c.team !== c.role ? '<br>' + esc(c.team) : '') + '</p>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + (i === 0 ? '<p class="stf__ct"><a href="' + tel(C.phone) + '">' + C.phone + '</a> <a href="mailto:' + C.email + '">' + C.email + '</a></p>' : '') + '</div></article>';
      }).join('') + '</div>') +
      sec('sec--ice', hd2('Also on the bench', 'Head coaches this season', 'Named on the club\'s team rosters.') + '<div class="mc">' + D.moreCoaches.map(function (m) { var t = D.teams.filter(function (x) { return x.name === m[1]; })[0]; return '<a class="mc__c" href="team.html?t=' + t.id + '"><span class="mono">' + initials(m[0]) + '</span><b>' + m[0] + '</b><small>' + m[1] + '</small></a>'; }).join('') + '</div>') + cta();
  };

  P.about = function () {
    return hero('About the Hustle', 'A Christian youth basketball organization for Greater North Houston, founded in ' + C.est + '.', 'Our story') +
      sec('', '<div class="split split--top"><div>' + eyebrow('About us') + '<h2>Skill, IQ and faith</h2><p class="lead">' + C.about + '</p><p>' + C.mission + '</p><div class="btns"><a class="btn btn--red" href="coaches.html">Meet the coaches</a><a class="btn btn--line-ink" href="teams.html">Teams</a></div></div><div>' + gpic('p09', '4/5', 'pic--r') + '</div></div>') +
      sec('sec--stripe', '<div class="about3"><div><img src="img/logo.webp" alt="North Houston Hustle logo" width="609" height="720" loading="lazy"></div><div><h2>' + C.slogan + '</h2><p>Coach Jordan founded North Houston Hustle to bring high level basketball to the Greater North Houston area while giving players an avenue to grow their relationships with Jesus Christ.</p></div><div><img src="img/logo-2018.webp" alt="North Houston Hustle Est. 2018 logo" width="600" height="546" loading="lazy"></div></div>') +
      sec('', hd2('Hustle families', 'What parents and players say') + '<div class="qgrid qgrid--all">' + D.quotes.map(quote).join('') + '</div>', 'families') +
      sec('sec--ice', hd2('2026 corporate sponsors', 'We love our sponsors') + sponsors() + '<p class="fine">Want to support the program? Donations benefit every player in the organization. Call or text ' + C.phone + '.</p>', 'sponsors') +
      sec('', hd2('Gyms', 'Where to find us') + locCards()) + cta();
  };

  P.photos = function () {
    return hero('Photos', D.gallery.length + ' photos from the club\'s own gallery. Tap any photo to open it full size.', 'Gallery') +
      sec('', '<div class="mason">' + D.gallery.map(function (g) { return gpic(g[0], g[1] + '/' + g[2], '', true); }).join('') + '</div>');
  };

  P.news = function () {
    return hero('News', 'Written from the club\'s own flyers and pages for this sample.', 'Hustle news') +
      sec('', '<div class="news">' + D.news.map(function (n) { return '<article class="nw"><span class="nw__t">' + n.tag + '</span><h2>' + n.title + '</h2><p>' + n.body + '</p><a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a></article>'; }).join('') + '</div>') + cta();
  };

  P.contact = function () {
    return hero('Contact', 'New to North Houston Hustle or want more info? Reach Coach Jordan directly.', 'Get in touch') +
      sec('sec--ink', '<div class="split split--top split--form"><div>' + eyebrow('Connect with us') + '<h2>Call, text or email</h2><p class="big"><a href="' + tel(C.phone) + '">' + C.phone + '</a></p><p>Call or text. <a href="mailto:' + C.email + '">' + C.email + '</a></p><div class="btns"><a class="btn btn--white" href="' + sms(C.phone) + '">Text Coach Jordan</a></div><p class="soc"><a href="' + C.ig + '" rel="noopener">Instagram</a><a href="' + C.fb + '" rel="noopener">Facebook</a><a href="' + C.x + '" rel="noopener">X</a></p></div>' +
        '<form class="form form--bare sample-form" id="contactForm" data-kind="contact"><div class="fgrid">' + field('c_name', 'Your name', 'text', 'required') + field('c_phone', 'Cell phone', 'tel') + '</div>' + field('c_email', 'Email', 'email', 'required') + select('c_about', 'What is this about?', ['Joining a team', 'Tryouts', 'Private training', 'Training Combine', 'Gym rental', 'Sponsorship', 'Something else']) + '<div class="fld"><label for="c_msg">Message</label><textarea id="c_msg" name="c_msg" rows="4" required></textarea></div><button class="btn btn--red btn--block" type="submit">Send message</button>' + formNote() + '</form></div>') +
      sec('', hd2('Gyms', 'Where to find us') + locCards());
  };

  app.innerHTML = header() + '<main>' + (P[page] ? P[page]() : P.home()) + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" id="lbx" aria-label="Close">Close</button><button class="lb__n lb__n--p" id="lbp" aria-label="Previous photo">Prev</button><img id="lbi" alt=""><button class="lb__n lb__n--n" id="lbn" aria-label="Next photo">Next</button></div>';

  /* Menu */
  var mb = $('menuBtn'), sheet = $('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* Running totals */
  function val(form, name) { var el = form.querySelector('[name="' + name + '"]:checked'); return el ? el.value : ''; }
  var tf = $('trainForm');
  function trainPicked() { return all('input[name=g_pick]:checked', tf).map(function (i) { return D.training.filter(function (x) { return x.id === i.value; })[0]; }); }
  if (tf) {
    var tcalc = function () { var p = trainPicked(), tot = 0; $('trainRows').innerHTML = p.length ? p.map(function (x) { tot += x.price; return '<div class="sum__r"><span>' + x.name + '</span><b>' + money(x.price) + '</b></div>'; }).join('') : '<p>Nothing picked yet.</p>'; $('trainTotal').textContent = money(tot); };
    tf.addEventListener('change', tcalc); tcalc();
  }
  var rf = $('regForm');
  function regCalc() {
    var lv = val(rf, 'r_lvl'), x = D.season.tuition.filter(function (t) { return t[0] === lv; })[0], rows = [], tot = 0;
    if (x) { rows.push([x[1] + ' tuition', x[2]]); tot += x[2]; if ($('r_new').checked) { rows.push(['Uniform fee', D.season.uniform]); tot += D.season.uniform; } }
    var plan = val(rf, 'r_plan') === 'plan';
    $('regRows').innerHTML = rows.length ? rows.map(function (r) { return '<div class="sum__r"><span>' + r[0] + '</span><b>' + money(r[1]) + '</b></div>'; }).join('') + (plan ? '<div class="sum__r"><span>5 monthly payments ' + smp() + '</span><b>' + money(Math.ceil(tot / 5)) + ' each</b></div>' : '') : '<p>Pick a team level to see the total.</p>';
    $('regTotal').textContent = money(tot); return { rows: rows, total: tot, plan: plan };
  }
  if (rf) { rf.addEventListener('change', regCalc); regCalc(); }
  var gf = $('gymForm');
  function gymCalc() { var t = +val(gf, '_space') * +$('y_hours').value; $('gymTotal').textContent = money(t); return t; }
  if (gf) { gf.addEventListener('change', gymCalc); gymCalc(); }

  /* Every form is a sample: show a confirmation, send nothing. */
  function done(f, h, lines) { f.innerHTML = '<div class="done"><span class="done__ok" aria-hidden="true"></span><h2>' + h + '</h2>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done__s">This is a sample site. Nothing was sent or saved, and no one was charged.</p></div>'; f.scrollIntoView({ block: 'center' }); }
  all('.sample-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var k = f.getAttribute('data-kind'), err;
      if (k === 'train') {
        var p = trainPicked(), g = val(f, 'g_grade'); err = $('trainErr');
        if (!p.length || !g) { err.hidden = false; return; }
        var days = all('input[name=g_day]:checked', f).map(function (i) { return i.value; });
        done(f, 'You are on the list, ' + esc($('g_player').value.split(' ')[0]) + '.', ['<b>' + p.map(function (x) { return x.name; }).join(', ') + '</b>', 'Grade group: ' + g + (days.length ? '. Best days: ' + days.join(', ') : '') + '.', 'Total ' + $('trainTotal').textContent + '. Coach Jordan would text ' + esc($('g_phone').value) + ' to set times.']);
      } else if (k === 'tryout') {
        var grp = val(f, 't_group'), d = val(f, 't_date'); err = $('tryErr');
        if (!grp || !d) { err.hidden = false; return; }
        done(f, 'See you ' + d + '.', ['<b>' + grp + '</b>', loc('hsc').name + ', ' + loc('hsc').addr + ', ' + loc('hsc').city, 'A reminder text would go to ' + esc($('t_phone').value) + ' the day before.']);
      } else if (k === 'reg') {
        var r = regCalc(); err = $('regErr');
        if (!r.total) { err.hidden = false; return; }
        done(f, esc($('r_player').value.split(' ')[0]) + ' is registered.', ['<b>' + esc($('r_team').value) + '</b>', r.rows.map(function (x) { return x[0] + ' ' + money(x[1]); }).join(' + ') + ' = ' + money(r.total) + (r.plan ? ', in 5 monthly payments' : ''), 'On the real site a secure payment link would be texted and emailed to you.']);
      } else if (k === 'gym') {
        done(f, 'Request received.', ['<b>' + $('y_hours').value + ' hour' + ($('y_hours').value === '1' ? '' : 's') + ' from ' + $('y_start').value + '</b>', 'Estimate ' + money(gymCalc()) + '. The club would call or text ' + esc($('y_phone').value) + ' to confirm the gym is open.']);
      } else { done(f, 'Thanks, message received.', ['Coach Jordan would get this by email and text.']); }
    });
  });

  /* Filters */
  var chips = $('chips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('button.chip'); if (!b) return;
    all('.chip', chips).forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
    var t = b.getAttribute('data-t'), l = b.getAttribute('data-l');
    all('.brow').forEach(function (el) { el.hidden = !!t && el.getAttribute('data-t') !== t; });
    all('#cgrid .cmt').forEach(function (el) { var v = el.getAttribute('data-l') || ''; var grp = /^NCAA/.test(v) ? 'NCAA' : /NJCAA|CCCAA/.test(v) ? 'NJCAA' : 'OTHER'; el.hidden = !!l && grp !== l; });
  });
  var st = $('schedTeam');
  if (st) st.addEventListener('change', function () { $('schedOut').innerHTML = sampleSched(team(st.value)); });

  /* Lightbox */
  var lb = $('lb'), lbi = $('lbi'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = all('[data-full]').filter(function (x) { return !x.hidden; }).map(function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; document.documentElement.classList.add('noscroll'); show(set.indexOf(el.getAttribute('data-full'))); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-full]'); if (el) { e.preventDefault(); openLb(el); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
    if (e.target.id === 'lbp') show(at - 1); if (e.target.id === 'lbn') show(at + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('div[data-full]')) { e.preventDefault(); openLb(e.target); } return; }
    if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1);
  });
  var cp = $('copyBtn');
  if (cp) cp.addEventListener('click', function () { var ok = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(ok, ok); else ok(); });
})();

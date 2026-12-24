/* Mass Drifters Softball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MD, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var STATE = 'M3.7 88.0 L21.6 18.5 L81.0 20.0 L168.0 23.0 L170.9 19.0 L176.1 14.0 L185.0 9.0 L194.7 5.0 L202.9 6.0 L203.6 13.0 L208.8 23.0 L219.2 26.0 L220.7 30.0 L213.3 35.0 L200.6 38.0 L201.4 44.0 L193.2 49.0 L187.3 57.0 L191.7 66.0 L198.4 64.0 L207.3 69.0 L212.5 81.0 L216.3 91.0 L214.0 98.0 L222.9 101.0 L225.2 114.0 L234.1 120.0 L249.0 118.0 L261.6 114.0 L262.3 105.0 L257.9 92.0 L251.2 88.0 L246.0 87.0 L249.7 84.0 L257.9 86.0 L265.3 100.0 L269.0 123.0 L263.8 127.0 L243.8 131.0 L230.4 133.0 L215.5 141.0 L214.8 131.0 L217.7 119.0 L207.3 123.0 L195.4 133.0 L187.3 143.0 L180.6 144.0 L179.8 127.0 L174.6 125.0 L165.0 115.0 L164.2 103.0 L161.3 91.0 L130.1 91.0 L59.5 90.0 L58.0 93.0 L54.2 93.0 L54.2 89.5ZM202.1 157.0 L217.7 146.0 L228.9 153.0 L226.7 158.0 L208.1 162.0ZM246.7 164.0 L260.1 162.0 L266.0 167.0 L256.4 169.0Z';
  var STAR = 'M0 -10 L2.9 -3.1 L9.5 -3.1 L4.3 1.5 L5.9 8.1 L0 4.4 L-5.9 8.1 L-4.3 1.5 L-9.5 -3.1 L-2.9 -3.1Z';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function niceDate(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function pname(p) { return typeof p === 'string' ? p : p[0]; }
  function initials(n) { var a = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function seam() { return '<div class="seam" aria-hidden="true"></div>'; }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  function state(cls, pin) {
    return '<svg class="state ' + (cls || '') + '" viewBox="0 0 272 172" aria-hidden="true"><path class="state__land" d="' + STATE + '"/>' +
      (pin ? '<g transform="translate(185.8 100)"><circle class="state__ring" r="15"/><path class="state__star" d="' + STAR + '"/></g>' : '') + '</svg>';
  }
  function photo(p, cls, w, h) {
    if (!p) return '';
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (w || p.w) + '/' + (h || p.h) + '" data-full="' + esc(p.src) + '" tabindex="0" role="button" aria-label="Open photo"><img src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '" loading="lazy"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '></div>';
  }
  function head(t) { var s = t.staff.filter(function (x) { return x[1] === 'Head Coach'; })[0]; return s ? s[0] : ''; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['facility.html', 'Where we play'], ['news.html', 'News']];
  var MORE = [['about.html', 'About the Drifters'], ['commits.html', 'Drifters in college'], ['photos.html', 'Photos'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Mass Drifters Softball home"><img src="img/logo.png" alt="Mass Drifters Softball" width="726" height="548"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--orange hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--hot" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__tag">' + C.tags.join(' ') + '</p>' +
      '</div></div>';
  }
  function footer() {
    function l(n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }
    return seam() + '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__brand"><span class="ft__logo"><img src="img/logo.png" alt="Mass Drifters Softball" width="726" height="548" loading="lazy"></span><p>' + C.address.join(', ') + '</p></div>' +
      '<nav class="ft__links" aria-label="Footer">' + NAV.concat(MORE, [['tryouts.html', 'Tryouts']]).map(l).join('') + '</nav>' +
      '<p class="ft__soc"><a href="' + C.facebook + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.instagram + '" rel="noopener" target="_blank">Instagram</a><a href="' + C.x + '" rel="noopener" target="_blank">X</a></p>' +
      '</div><p class="ft__note">Sample site built for Mass Drifters Softball by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function phead(k, h, p, cls) {
    return '<section class="ph ' + (cls || '') + '">' + state('ph__state') + '<div class="wrap ph__in">' + kick(k) + '<h1>' + h + '</h1>' + (p ? '<p class="ph__lede">' + p + '</p>' : '') + '</div></section>' + seam();
  }
  function teamCard(t) {
    var h = head(t);
    return '<a class="tc tc--' + t.color + '" href="team.html?id=' + t.id + '">' +
      '<span class="tc__age">' + t.age + '</span>' +
      '<span class="tc__name">' + (t.name || 'Drifters') + '</span>' +
      '<span class="tc__meta">' + (h ? esc(h) : esc(t.staff[0][0])) + '<br>' + t.roster.length + ' players</span>' +
      '<span class="tc__go" aria-hidden="true">Roster</span></a>';
  }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div>' + kick('2027 to 2028 season') + '<h2>Want to be a Drifter?</h2><p>Put your player on the tryout list. It takes one minute and you will be the first to hear when dates are posted.</p></div><div class="cta__btns"><a class="btn btn--navy" href="tryouts.html">Join the tryout list</a><a class="btn btn--line" href="register.html">How registration works</a></div></div></section>';
  }
  function field(label, name, type, extra) {
    return '<label class="f"><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '" ' + (extra || '') + '></label>';
  }
  function seg(name, opts, sel, label) {
    return '<div class="seg" role="radiogroup" aria-label="' + label + '">' + opts.map(function (o, i) { return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (i === sel ? ' checked' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div>';
  }
  function done(title, text) {
    return '<div class="done" role="status"><span class="done__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><h3>' + title + '</h3><p>' + text + '</p><p class="done__note">This is a sample site. Nothing was sent and nothing was saved.</p></div>';
  }

  var P = {};

  P.home = function () {
    var hero = D.photos.hero;
    var news = D.news.filter(function (n) { return !n.sample; }).slice(0, 2);
    return '<section class="hero">' + state('hero__state') +
      '<div class="wrap hero__in">' +
      '<img class="hero__logo" src="img/logo.png" alt="Mass Drifters Softball logo" width="726" height="548">' +
      '<div class="hero__copy">' + kick('Girls travel softball &middot; Raynham, Massachusetts') +
      '<h1>Drifters<br><em>Together.</em></h1>' +
      '<p class="hero__lede">Over 50 years of championship softball in New England. Ten teams from 10U through 18U Showcase, one club, one clubhouse on Ryan Drive.</p>' +
      '<div class="hero__btns"><a class="btn btn--orange" href="tryouts.html">Join the tryout list</a><a class="btn btn--line" href="teams.html">See all 10 teams</a></div></div>' +
      '</div>' + (hero ? '<div class="wrap">' + photo(hero, 'hero__pic') + '</div>' : '') + '</section>' + (D.photos.gallery.length ? '<section class="sec" style="padding-top:22px;padding-bottom:6px"><div class="wrap"><div class="gal">' + D.photos.gallery.slice(0, 2).map(function (p) { return photo(p, 'gal__i', p.w, p.h); }).join('') + '</div></div></section>' : '') +
      '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>50+</b><span>years of Drifters softball</span></div><div><b>10</b><span>teams this season</span></div><div><b>10U<i>to</i>18U</b><span>plus two College Showcase teams</span></div>' +
      '</div></section>' + seam() +

      '<section class="sec"><div class="wrap">' + kick(C.season + ' season') + '<h2 class="h2">Ten teams. Navy, Orange and Gold.</h2>' +
      '<p class="lede">Every Drifters team has its own page with this season\'s roster and coaching staff. Tap a team.</p>' +
      '<div class="tgrid">' + D.teams.map(teamCard).join('') + '</div></div></section>' +

      '<section class="mission"><div class="wrap mission__in">' + kick('Our mission') +
      '<p class="mission__q">To educate, encourage and promote the growth of girls softball while preserving the integrity of the game.</p>' +
      '<p class="mission__p">We focus on total player development, building a tradition for the future of our girls, to improve their tactical and technical softball training, and most of all, team participation and camaraderie.</p>' +
      '<a class="btn btn--orange" href="about.html">About the Drifters</a></div></section>' +

      '<section class="sec sec--cream"><div class="wrap">' + kick('September to August') + '<h2 class="h2">A Drifters year</h2>' + yearList() + '<p class="more"><a class="lnk" href="schedule.html">Full schedule</a></p></div></section>' +

      '<section class="sec"><div class="wrap where">' +
      '<div class="where__map">' + state('where__state', true) + '<p class="where__cap">Raynham, Massachusetts</p></div>' +
      '<div>' + kick('Where we play') + '<h2 class="h2">Outside on West Elm. Inside on Ryan Drive.</h2>' +
      '<ul class="plist">' + D.places.slice(0, 3).map(function (p) { return '<li><b>' + p.name + '</b><span>' + p.kind + '</span><em>' + p.addr + '</em></li>'; }).join('') + '</ul>' +
      '<a class="lnk" href="facility.html">Fields and clubhouse</a></div></div></section>' +

      cta() +

      '<section class="sec"><div class="wrap">' + kick('From the club') + '<h2 class="h2">News</h2><div class="ngrid">' + news.map(newsCard).join('') + '</div><p class="more"><a class="lnk" href="news.html">All news</a></p></div></section>';
  };

  function yearList() {
    return '<ol class="year">' + D.year.map(function (y) { return '<li><span class="year__when">' + y.when + '</span><div><b>' + y.what + '</b><p>' + y.text + '</p></div></li>'; }).join('') + '</ol>';
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html?id=' + n.id + '"><span class="ncard__date">' + (n.date ? niceDate(n.date) : 'Club notice') + (n.sample ? ' ' + smp() : '') + '</span><b>' + n.title + '</b><p>' + n.body[0] + '</p><span class="lnk">Read</span></a>';
  }

  P.teams = function () {
    var ages = [];
    D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    return phead(C.season + ' season', 'Teams', 'Ten Drifters teams, exactly as the club lists them. Tap one for its roster and coaches.') +
      '<section class="sec"><div class="wrap">' + ages.map(function (a) {
        var ts = D.teams.filter(function (t) { return t.age === a; });
        return '<div class="agerow"><h2 class="agerow__h">' + a + '<span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></h2><div class="tgrid">' + ts.map(teamCard).join('') + '</div></div>';
      }).join('') + '</div></section>' + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], i = D.teams.indexOf(t), pg = D.programs[t.prog];
    var prev = D.teams[(i + D.teams.length - 1) % D.teams.length], next = D.teams[(i + 1) % D.teams.length];
    var detailed = t.roster.some(function (p) { return typeof p !== 'string'; });
    var sched = D.schedule.filter(function (s) { return s.team === t.id; });
    document.title = t.full + ' | Mass Drifters Softball';
    return '<section class="th th--' + t.color + '">' + state('th__state') + '<div class="wrap th__in">' +
      '<a class="th__back" href="teams.html">All teams</a>' +
      '<p class="th__age">' + t.age + '</p><h1>' + (t.name || 'Mass Drifters') + '</h1>' +
      '<p class="th__label">' + C.season + ' season</p></div></section>' + seam() +
      (D.photos.teams[t.id] ? '<div class="wrap">' + photo(D.photos.teams[t.id], 'th__pic') + '</div>' : '') +
      '<section class="sec"><div class="wrap two">' +
      '<div><h2 class="h3">Roster <span class="count">' + t.roster.length + '</span></h2>' +
      '<ol class="roster' + (detailed ? ' roster--detail' : '') + '">' + t.roster.map(function (p) {
        var n = pname(p), num = typeof p === 'string' ? '' : p[1], pos = typeof p === 'string' ? '' : p[2];
        return '<li><span class="roster__n">' + (num ? '#' + num : '') + '</span><b>' + esc(n) + '</b><span class="roster__p">' + (pos || '') + '</span></li>';
      }).join('') + '</ol>' +
      '<p class="fine">' + (t.hs ? 'Roster as published on the club\'s team page.' : 'Players on our younger teams are listed by first name and last initial.') + '</p></div>' +
      '<div><h2 class="h3">Coaching staff</h2><ul class="staff">' + t.staff.map(function (s) { return '<li><span class="av av--' + t.color + '">' + initials(s[0]) + '</span><div><b>' + esc(s[0]) + '</b><span>' + s[1] + '</span></div></li>'; }).join('') + '</ul>' +
      '<h2 class="h3 mt">Next up</h2>' + (sched.length ? '<ul class="srows">' + sched.map(srow).join('') + '</ul>' : '<p class="fine">Nothing posted for this team yet. Game days and practices show up here the moment a coach adds them.</p>') +
      '</div></div></section>' +
      '<section class="sec sec--cream"><div class="wrap">' + kick(pg.title + ' program') + '<h2 class="h2">How the ' + t.age + ' season works</h2>' + progBlock(pg) +
      '<div class="rowbtns"><a class="btn btn--orange" href="tryouts.html">Join the tryout list</a><a class="btn btn--line" href="register.html?p=' + t.prog + '">Register</a></div></div></section>' +
      '<nav class="pn wrap" aria-label="More teams"><a href="team.html?id=' + prev.id + '"><span>Previous</span><b>' + prev.full + '</b></a><a href="team.html?id=' + next.id + '"><span>Next</span><b>' + next.full + '</b></a></nav>';
  };
  function progBlock(pg) {
    return '<div class="prog"><dl class="prog__dl">' +
      [['Ages', pg.ages], ['When', pg.when], ['Where', pg.where], ['Practices', pg.practices], ['Tournaments', pg.tournaments]].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="prog__side"><h3>Included with registration</h3><ul class="ticks">' + pg.included.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Gear is included unless you are a returning Drifter with gear in good shape.</p>' +
      '<h3>Extra costs</h3><ul class="dots">' + pg.extra.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>';
  }
  function srow(s) {
    var d = dt(s.date), t = team(s.team);
    return '<li class="srow" data-team="' + s.team + '"><span class="srow__d"><i>' + DAY[d.getDay()] + '</i><b>' + d.getDate() + '</b><i>' + MON[d.getMonth()] + '</i></span><div><b>' + s.title + '</b><span>' + t.full + ' &middot; ' + s.place + '</span></div>' + (s.sample ? smp() : '') + '</li>';
  }

  P.players = function () {
    var hs = D.teams.filter(function (t) { return t.hs; });
    return phead('For college coaches', 'Players', 'Our 16U and 18U players, by team. Rosters are the ones the club publishes for the ' + C.season + ' season.') +
      '<section class="sec"><div class="wrap">' +
      '<a class="spot" href="player.html"><div><span class="smp smp--on">Sample</span><b>See a finished recruiting page</b><p>One link a player can send to a college coach: positions, measurables, schedule and her Drifters coach.</p></div><span class="btn btn--orange">Open the sample</span></a>' +
      '<div class="chips" id="pchips"><button class="chip is-on" data-t="all">All teams</button>' + hs.map(function (t) { return '<button class="chip" data-t="' + t.id + '">' + t.full + '</button>'; }).join('') + '</div>' +
      hs.map(function (t) {
        return '<div class="pgroup" data-team="' + t.id + '"><h2 class="pgroup__h"><a href="team.html?id=' + t.id + '">' + t.full + '</a><span>' + (head(t) ? 'Head Coach ' + esc(head(t)) : '') + '</span></h2><div class="pgrid">' +
          t.roster.map(function (p) {
            var n = pname(p), num = typeof p === 'string' ? '' : p[1], pos = typeof p === 'string' ? '' : p[2];
            return '<div class="pcard"><span class="av av--' + t.color + '">' + initials(n) + '</span><div><b>' + esc(n) + '</b><span>' + [num ? '#' + num : '', pos, t.age].filter(Boolean).join(' &middot; ') + '</span></div></div>';
          }).join('') + '</div></div>';
      }).join('') +
      '<p class="fine">Positions and numbers appear where the club has posted them. To reach a player, contact the club and her coach will get back to you.</p>' +
      '<div class="rowbtns"><a class="btn btn--navy" href="contact.html">Contact the club</a></div></div></section>';
  };

  P.player = function () {
    var s = D.samplePlayer, t = team('18u-showcase-gold-national');
    return '<section class="th th--navy">' + state('th__state') + '<div class="wrap th__in pl">' +
      '<a class="th__back" href="players.html">All players</a>' +
      '<div class="pl__top"><span class="pl__av">' + s.number + '</span><div><p class="th__label">' + smp('Sample player page') + '</p><h1>' + s.name + '</h1><p class="pl__line">' + s.pos + ' &middot; Class of ' + s.cls + ' &middot; ' + s.team + '</p></div></div></div></section>' + seam() +
      '<section class="sec"><div class="wrap two">' +
      '<div><h2 class="h3">About ' + smp() + '</h2><p class="body">' + s.about + '</p>' +
      '<h2 class="h3 mt">Measurables ' + smp('Sample numbers') + '</h2><dl class="kv">' + s.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '<div><dt>Bats / throws</dt><dd>' + s.bats + '</dd></div></dl>' +
      '<h2 class="h3 mt">Academics ' + smp() + '</h2><dl class="kv">' + s.academics.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div><h2 class="h3">Where to watch ' + smp() + '</h2><ul class="srows">' + s.events.map(function (e) { var a = e[0].split(' '); return '<li class="srow"><span class="srow__d"><i>' + a[0] + '</i><b>' + a[1] + '</b></span><div><b>' + e[1] + '</b><span>' + s.team + '</span></div></li>'; }).join('') + '</ul>' +
      '<h2 class="h3 mt">Her Drifters coaches</h2><ul class="staff">' + t.staff.map(function (c) { return '<li><span class="av av--gold">' + initials(c[0]) + '</span><div><b>' + esc(c[0]) + '</b><span>' + c[1] + ', ' + t.full + '</span></div></li>'; }).join('') + '</ul>' +
      '<div class="rowbtns"><a class="btn btn--orange" href="contact.html">Ask the club about this player</a></div>' +
      '<p class="fine">Every 16U and 18U Drifter can have a page like this. The coaching staff shown is the real ' + t.full + ' staff. Everything else on this page is sample content.</p></div></div></section>';
  };

  P.commits = function () {
    return phead('Next level', 'Drifters in college', esc(C.pitch)) +
      '<section class="sec"><div class="wrap">' + '<h2 class="h2">Commits and alumni</h2>' +
      '<p class="lede">Each Drifter who goes on to play in college gets her own card here: photo, name, college and class. Tap a card for her story.</p>' +
      '<div class="agrid">' + D.alumni.map(function (a) {
        return '<div class="acard"><div class="acard__ph"><span>' + initials(a.name) + '</span></div><div class="acard__tx"><b>' + a.name + '</b><span>' + a.college + '</span><i>' + a.cls + ' &middot; ' + a.pos + '</i>' + (a.sample ? smp('Sample card') : '') + '</div></div>';
      }).join('') +
      '<div class="acard acard--note"><p><b>The list is the club\'s to post.</b> The Drifters have not published a commit list online, so this page shows one sample card and no made up names.</p></div></div>' +
      '<div class="band"><div>' + kick('18U Showcase') + '<h3>Two College Showcase teams this season</h3><p>18U Showcase Gold and 18U Showcase Gold National. 18U teams typically play 1 fall showcase tournament for any uncommitted players.</p></div><a class="btn btn--orange" href="players.html">See the players</a></div>' +
      '</div></section>';
  };

  P.schedule = function () {
    var ts = [];
    D.schedule.forEach(function (s) { if (ts.indexOf(s.team) < 0) ts.push(s.team); });
    return phead(C.season + ' season', 'Schedule', 'How a Drifters season runs, and what is coming up for each team.') +
      '<section class="sec"><div class="wrap">' + kick('From the club\'s program pages') + '<h2 class="h2">The season</h2>' + yearList() + '</div></section>' +
      '<section class="sec sec--cream"><div class="wrap">' + kick('Coming up') + '<h2 class="h2">Team calendar ' + smp('Sample dates') + '</h2>' +
      '<p class="lede">The club has not posted games for this season yet, so the dates below are samples that show how the calendar works. Pick a team.</p>' +
      '<div class="selwrap"><label class="f f--sel"><span>Team</span><select id="schedSel"><option value="all">All teams</option>' + D.teams.map(function (t) { return '<option value="' + t.id + '">' + t.full + '</option>'; }).join('') + '</select></label></div>' +
      '<ul class="srows" id="schedList">' + D.schedule.map(srow).join('') + '</ul><p class="fine" id="schedNone" hidden>Nothing posted for this team yet.</p>' +
      '<p class="fine">Results will sit here too once games are played. Results shown on this site are highlights.</p></div></section>';
  };

  P.tryouts = function () {
    return phead('2027 to 2028 season', 'Tryouts', 'Drifters teams run from 10U through 18U and College Showcase. Tell us about your player and we will reach out when tryout dates are set.') +
      '<section class="sec"><div class="wrap two two--form">' +
      '<div><h2 class="h3">Which age group?</h2><p class="body">Age groups go by your player\'s age on August 31st of the playing season.</p>' +
      '<ul class="ages">' + [['10U', '10 or younger'], ['12U', '12 or younger'], ['14U', '14 or younger'], ['16U', '16 or younger'], ['18U', '18 or younger']].map(function (a) { return '<li><b>' + a[0] + '</b><span>' + a[1] + ' on August 31st</span></li>'; }).join('') + '</ul>' +
      '<h2 class="h3 mt">What to know</h2><ul class="dots">' +
      '<li>The season generally runs from September 1 through early to mid August.</li><li>Teams practice at least once a week: outside at 154 West Elm Street in Raynham, inside at the clubhouse on Ryan Drive.</li><li>Most teams typically enter 6 to 7 summer tournaments and up to 2 fall tournaments.</li><li>Tryout dates for 2027 to 2028 have not been posted yet.</li></ul></div>' +
      '<form class="form" id="tryForm" novalidate><h2 class="h3">Join the tryout list</h2>' +
      '<p class="form__step"><b>1</b>Age group</p>' + seg('age', ['10U', '12U', '14U', '16U', '18U'], 1, 'Age group') +
      '<p class="form__step"><b>2</b>Positions</p><div class="seg seg--multi">' + ['Pitcher', 'Catcher', 'Infield', 'Outfield'].map(function (p) { return '<label><input type="checkbox" name="pos" value="' + p + '"><span>' + p + '</span></label>'; }).join('') + '</div>' +
      '<p class="form__step"><b>3</b>Player and parent</p>' +
      field('Player first and last name', 'player', 'text', 'required autocomplete="off"') + field('Date of birth', 'dob', 'date', 'required') +
      field('Parent or guardian name', 'parent', 'text', 'required autocomplete="off"') + field('Email', 'email', 'email', 'required autocomplete="off"') + field('Mobile phone', 'phone', 'tel', 'autocomplete="off"') +
      '<label class="f"><span>Current team or anything we should know</span><textarea name="note" rows="3"></textarea></label>' +
      '<p class="form__err" id="tryErr" hidden>Please fill in the player, date of birth, parent and email.</p>' +
      '<button class="btn btn--orange btn--full" type="submit">Add my player to the list</button><p class="fine">Sample form. Nothing is sent.</p></form>' +
      '</div></section>';
  };

  P.register = function () {
    var pre = D.progOrder.indexOf(qs('p')); if (pre < 0) pre = 1;
    return phead(C.season + ' season', 'Register', 'Pick a program to see exactly what the season includes, then register your player in two minutes.') +
      '<section class="sec"><div class="wrap">' +
      '<p class="form__step"><b>1</b>Choose a program</p>' +
      '<div class="seg seg--big" role="radiogroup" aria-label="Program" id="progSeg">' + D.progOrder.map(function (k, i) { return '<label><input type="radio" name="prog" value="' + k + '"' + (i === pre ? ' checked' : '') + '><span>' + D.programs[k].title + '</span></label>'; }).join('') + '</div>' +
      '<div id="progOut"></div>' +
      '</div></section>' +
      '<section class="sec sec--cream"><div class="wrap narrow"><form class="form" id="regForm" novalidate>' +
      '<p class="form__step"><b>2</b>Player</p>' + field('Player first and last name', 'player', 'text', 'required autocomplete="off"') + field('Date of birth', 'dob', 'date', 'required') +
      '<label class="f"><span>Returning Drifter?</span></label>' + seg('ret', ['New to the Drifters', 'Returning Drifter'], 0, 'Returning') +
      '<p class="form__step"><b>3</b>Parent or guardian</p>' + field('Name', 'parent', 'text', 'required autocomplete="off"') + field('Email', 'email', 'email', 'required autocomplete="off"') + field('Mobile phone', 'phone', 'tel', 'autocomplete="off"') +
      '<div class="sum" id="regSum"></div>' +
      '<p class="form__err" id="regErr" hidden>Please fill in the player, date of birth, parent and email.</p>' +
      '<button class="btn btn--orange btn--full" type="submit">Submit registration</button>' +
      '<p class="fine">Sample form: no payment is taken and nothing is sent. The club sets its registration fee each season and does not post it publicly, so no fee is shown here.</p></form></div></section>';
  };

  P.coaches = function () {
    return phead('The people', 'Coaches', 'Our program is led by a high-energy, championship-level coaching staff. Here is who runs each team this season.') +
      '<section class="sec"><div class="wrap"><h2 class="h2">Board of Directors</h2><ul class="staff staff--grid">' + D.board.map(function (b) { return '<li><span class="av av--navy">' + initials(b.name) + '</span><div><b>' + b.name + '</b><span>' + b.role + '</span></div></li>'; }).join('') + '</ul></div></section>' +
      '<section class="sec sec--cream"><div class="wrap"><h2 class="h2">Coaching staff by team</h2><div class="cgrid">' + D.teams.map(function (t) {
        return '<div class="cblock"><a class="cblock__h cblock__h--' + t.color + '" href="team.html?id=' + t.id + '"><b>' + t.full + '</b><span>Team page</span></a><ul class="staff">' + t.staff.map(function (s) { return '<li><span class="av av--' + t.color + '">' + initials(s[0]) + '</span><div><b>' + esc(s[0]) + '</b><span>' + s[1] + '</span></div></li>'; }).join('') + '</ul></div>';
      }).join('') + '</div><p class="fine">Staff as listed on each team\'s page on the club site. Coach photos and short bios drop in beside each name.</p></div></section>' + cta();
  };

  P.about = function () {
    return phead('Over 50 years', 'About the Drifters', 'More than a travel club team: over 50 years of championship softball in New England.') +
      (D.photos.about ? '<div class="wrap">' + photo(D.photos.about, 'th__pic') + '</div>' : '') +
      '<section class="sec"><div class="wrap two">' +
      '<div><h2 class="h2">Our story</h2>' + C.history.map(function (p) { return '<p class="body">' + p + '</p>'; }).join('') + (C.founder ? '<p class="body">' + C.founder + '</p>' : '') +
      '<p class="tags">' + C.tags.join(' ') + '</p></div>' +
      '<div><h2 class="h2">Our mission</h2><p class="body body--big">' + C.mission + '</p>' +
      '<h2 class="h3 mt">Board of Directors</h2><ul class="staff">' + D.board.map(function (b) { return '<li><span class="av av--navy">' + initials(b.name) + '</span><div><b>' + b.name + '</b><span>' + b.role + '</span></div></li>'; }).join('') + '</ul></div>' +
      '</div></section>' +
      '<section class="sec sec--cream"><div class="wrap narrow"><h2 class="h2">Questions families ask</h2><div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div></section>' + cta();
  };

  P.facility = function () {
    return phead('Raynham, Massachusetts', 'Where we play', 'Outdoor practice on West Elm Street. A clubhouse on Ryan Drive for rain, cold and winter work.') +
      (D.photos.facility ? '<div class="wrap">' + photo(D.photos.facility, 'th__pic') + '</div>' : '') +
      '<section class="sec"><div class="wrap where where--top">' +
      '<div class="where__map">' + state('where__state', true) + '<p class="where__cap">Raynham, Massachusetts</p></div>' +
      '<div class="places">' + D.places.map(function (p) {
        return '<div class="place"><span class="place__k">' + p.kind + '</span><h2>' + p.name + '</h2><p class="place__a">' + p.addr + '</p><p>' + p.note + '</p><a class="lnk" href="' + p.map + '" target="_blank" rel="noopener">Open in Maps</a></div>';
      }).join('') + '</div></div></section>' +
      '<section class="sec sec--cream"><div class="wrap narrow"><h2 class="h2">Rain or shine</h2><p class="body body--big">As weather permits, we practice outside. Should it rain or when we hit inclement weather, we move indoors to our clubhouse at 10 Ryan Drive (off of Rte. 138), Unit 6, Raynham.</p><p class="fine">Addresses are the ones on the club\'s program pages.</p></div></section>';
  };

  P.photos = function () {
    var g = D.photos.gallery;
    return phead('Drifter Nation', 'Photos', 'Team photos, tournament weekends and signing days.') +
      '<section class="sec"><div class="wrap">' + (g.length ? '<div class="gal">' + g.map(function (p) { return photo(p, 'gal__i', p.w, p.h); }).join('') + '</div>' :
        '<div class="empty">' + state('empty__state', true) + '<h2 class="h2">Albums are on the way</h2><p class="body">This page holds an album for every team and every tournament weekend. Until the first one is posted, the latest Drifters photos are on the club\'s social pages.</p>' +
        '<div class="rowbtns rowbtns--c"><a class="btn btn--navy" href="' + C.facebook + '" target="_blank" rel="noopener">Drifters on Facebook</a><a class="btn btn--line" href="' + C.instagram + '" target="_blank" rel="noopener">Drifters on Instagram</a></div></div>') +
      '</div></section>';
  };

  P.news = function () {
    var one = D.news.filter(function (n) { return n.id === qs('id'); })[0];
    if (one) {
      document.title = one.title + ' | Mass Drifters Softball';
      return phead(one.date ? niceDate(one.date) : 'Club notice', one.title, '') + '<section class="sec"><div class="wrap narrow">' + (one.sample ? '<p>' + smp('Sample post') + '</p>' : '') + one.body.map(function (p) { return '<p class="body body--big">' + p + '</p>'; }).join('') +
        (one.link ? '<div class="rowbtns"><a class="btn btn--orange" href="' + one.link[0] + '">' + one.link[1] + '</a></div>' : '') + (one.src ? '<p class="fine">' + one.src + '</p>' : '') + '<p class="more"><a class="lnk lnk--back" href="news.html">All news</a></p></div></section>';
    }
    return phead('From the club', 'News', 'Tryout notices, schedules and club updates in one place.') + '<section class="sec"><div class="wrap"><div class="ngrid">' + D.news.map(newsCard).join('') + '</div></div></section>';
  };

  P.contact = function () {
    return phead('Get in touch', 'Contact', 'Questions about tryouts, teams or registration go to the Board of Directors.') +
      '<section class="sec"><div class="wrap two two--form">' +
      '<div><h2 class="h3">Mass Drifters Softball</h2><p class="body body--big">' + C.address.join('<br>') + '</p>' +
      '<h2 class="h3 mt">Board of Directors</h2><ul class="staff">' + D.board.map(function (b) { return '<li><span class="av av--navy">' + initials(b.name) + '</span><div><b>' + b.name + '</b><span>' + b.role + '</span></div></li>'; }).join('') + '</ul>' +
      '<h2 class="h3 mt">Follow the Drifters</h2><p class="soc"><a class="lnk" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="lnk" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a class="lnk" href="' + C.x + '" target="_blank" rel="noopener">X</a></p></div>' +
      '<form class="form" id="conForm" novalidate><h2 class="h3">Send the club a message</h2>' +
      '<label class="f"><span>What is this about?</span></label>' + seg('topic', ['Tryouts', 'Registration', 'A team', 'College coach', 'Other'], 0, 'Topic') +
      field('Your name', 'name', 'text', 'required autocomplete="off"') + field('Email', 'email', 'email', 'required autocomplete="off"') +
      '<label class="f"><span>Message</span><textarea name="msg" rows="5" required></textarea></label>' +
      '<p class="form__err" id="conErr" hidden>Please add your name, email and a message.</p>' +
      '<button class="btn btn--orange btn--full" type="submit">Send message</button><p class="fine">Sample form. Nothing is sent.</p></form>' +
      '</div></section>';
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close photo">Close</button><img id="lbImg" alt=""></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () {
    var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('noscroll', open); mb.querySelector('em').textContent = open ? 'Close' : 'Menu';
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
  function closeLb() { lb.hidden = true; lbImg.removeAttribute('src'); document.body.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest ? e.target.closest('[data-full]') : null;
    if (p) { lbImg.src = p.getAttribute('data-full'); lb.hidden = false; document.body.classList.add('noscroll'); }
    else if (e.target === lb || e.target.id === 'lbX') closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-full')) document.activeElement.click();
  });

  /* sample forms */
  function sampleForm(id, errId, need, msg) {
    var f = document.getElementById(id); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = need.some(function (n) { return !String(f.elements[n].value || '').trim(); });
      document.getElementById(errId).hidden = !bad; if (bad) return;
      var m = msg(f); f.innerHTML = done(m[0], m[1]); f.scrollIntoView({ block: 'center' });
    });
  }
  function first(v) { return esc(String(v).trim().split(' ')[0]); }
  sampleForm('tryForm', 'tryErr', ['player', 'dob', 'parent', 'email'], function (f) { return [first(f.elements.player.value) + ' is on the ' + esc(f.elements.age.value) + ' tryout list', 'On the real site the club would get this right away, and you would get a text and an email when tryout dates are posted.']; });
  sampleForm('conForm', 'conErr', ['name', 'email', 'msg'], function (f) { return ['Thanks, ' + first(f.elements.name.value), 'On the real site your message would go straight to the Board of Directors.']; });
  sampleForm('regForm', 'regErr', ['player', 'dob', 'parent', 'email'], function (f) { var k = document.querySelector('input[name=prog]:checked').value; return [first(f.elements.player.value) + ' is registered for ' + D.programs[k].title, 'On the real site the family would get a receipt by email and the treasurer would see the registration in the club dashboard.']; });

  /* register: program picker */
  var ps = document.getElementById('progSeg');
  if (ps) {
    var drawProg = function () {
      var k = ps.querySelector('input:checked').value, pg = D.programs[k];
      var ts = D.teams.filter(function (t) { return t.prog === k; });
      document.getElementById('progOut').innerHTML = '<h2 class="h2 mt">' + pg.title + ' program</h2><p class="lede">Teams this season: ' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '">' + t.full + '</a>'; }).join(', ') + '</p>' + progBlock(pg);
      var sum = document.getElementById('regSum');
      if (sum) sum.innerHTML = '<div><span>Program</span><b>' + pg.title + ', ' + C.season + '</b></div><div><span>Includes</span><b>' + pg.included.slice(0, 5).join(', ') + '</b></div><div><span>Fee</span><b>Set by the club each season</b></div>';
    };
    ps.addEventListener('change', drawProg); drawProg();
  }

  /* schedule filter */
  var ss = document.getElementById('schedSel');
  if (ss) ss.addEventListener('change', function () {
    var n = 0;
    [].forEach.call(document.querySelectorAll('#schedList .srow'), function (r) { var on = ss.value === 'all' || r.getAttribute('data-team') === ss.value; r.hidden = !on; if (on) n++; });
    document.getElementById('schedNone').hidden = n > 0;
  });

  /* players filter */
  var pc = document.getElementById('pchips');
  if (pc) pc.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    [].forEach.call(pc.children, function (c) { c.classList.toggle('is-on', c === b); });
    [].forEach.call(document.querySelectorAll('.pgroup'), function (g) { g.hidden = !(b.dataset.t === 'all' || g.dataset.team === b.dataset.t); });
  });
})();

/* Folsom Basketball Club (FEBA) sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.FEBA, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var ORD = { 3: '3rd', 4: '4th', 5: '5th', 6: '6th', 7: '7th', 8: '8th' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function map(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); }
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function gym(id) { return D.gyms.filter(function (g) { return g.id === id; })[0]; }
  function shortDays(d) { return d.replace(/(Mon|Tues|Wednes|Thurs|Fri)day/g, function (m, x) { return x.slice(0, 3); }).replace(', ', ', ').replace(' and ', ', '); }
  function tid(t) { return (t.side + '-' + t.grade + (t.color ? '-' + t.color : '')).toLowerCase(); }
  function tname(t) { return ORD[t.grade] + ' Grade ' + t.side + (t.color ? ' ' + t.color : ''); }
  function team(id) { return D.teams.filter(function (t) { return tid(t) === id; })[0]; }
  function star() { return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.600 7.100.9-5.200 5 1.300 7.100L12 17.900l-6.300 3.500L7 14.300l-5.200-5 7.100-.9z" fill="currentColor"/></svg>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + star() + '<span>' + t + '</span></p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, link) { return '<div class="sec__head">' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p class="lede">' + p + '</p>' : '') + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + ' <span aria-hidden="true">&rarr;</span></a>' : '') + '</div>'; }
  function courtLines() {
    return '<svg class="lines" viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><rect x="30" y="-10" width="540" height="560"/><rect x="190" y="-10" width="220" height="250"/><circle cx="300" cy="240" r="80"/><path d="M70 -10v150a230 230 0 0 0 460 0v-150"/><circle cx="300" cy="550" r="80"/></svg>';
  }
  function ph(title, sub, crumb, extra) {
    return '<section class="ph">' + courtLines() + '<div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">&larr; ' + crumb[1] + '</a></p>' : eyebrow(C.name)) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + (extra || '') + '</div></section>';
  }
  function chip(t, label) { var w = t.color === 'White'; return '<a class="chip ' + (w ? 'chip--white' : 'chip--blue') + '" href="team.html?id=' + tid(t) + '">' + (label || t.color || t.side) + '</a>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || 'required') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function stepH(n, t) { return '<div class="step__h"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere, and there are no card fields.</p>'; }
  function parentFields(p) {
    return '<div class="row2">' + field(p + 'pfirst', 'Parent or guardian first name', 'text', 'required autocomplete="given-name"') + field(p + 'plast', 'Last name', 'text', 'required autocomplete="family-name"') + '</div>' +
      '<div class="row2">' + field(p + 'email', 'Email', 'email', 'required autocomplete="email"') + field(p + 'phone', 'Cell phone', 'tel', 'required autocomplete="tel"') + '</div>';
  }
  function done(title, lines) {
    return '<div class="done" tabindex="-1"><div class="done__mark">' + star() + '</div><h3>' + title + '</h3><ul>' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><p class="done__note">This is a sample site. Nothing was sent, nothing was saved and nobody was charged.</p><a class="btn btn--navy" href="index.html">Back to home</a></div>';
  }
  function finish(form, title, lines) { var box = form.parentNode; box.innerHTML = done(title, lines); var d = box.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }
  function cta() {
    return '<section class="cta"><div class="wrap"><div><h2>Spring tryouts are in mid March</h2><p>Spring registration opens February 15. Questions? Call or text Todd Bragonier at <a href="' + tel(C.todd) + '">' + C.todd + '</a>.</p></div><div class="btns"><a class="btn btn--red" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--ghost" href="contact.html">Contact the club</a></div></div></section>';
  }

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Clinics'], ['tournaments.html', 'Tournaments'], ['coaches.html', 'Coaches']];
  var MORE = [['about.html', 'About'], ['hs-hoops.html', 'HS Hoops'], ['homework.html', 'Homework'], ['gyms.html', 'Gyms'], ['alumni.html', 'Alumni'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  var LOGO = '<img src="img/logo.webp" alt="FEBA, Folsom Basketball Club" width="600" height="552">';

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Folsom Basketball Club home">' + LOGO + '<span><b>Folsom Basketball Club</b><i>FEBA &middot; Since 2010</i></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--red btn--sm hd__cta" href="tryouts.html#signup">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Todd Bragonier: <a href="' + tel(C.todd) + '">' + C.todd + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<span class="ft__logo">' + LOGO.replace('>', ' loading="lazy">') + '</span>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__reach"><a href="' + tel(C.todd) + '">' + C.todd + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a><br>FEBA, ' + C.city + '</p>' +
      '</div><p class="ft__note">Sample site built for Folsom Basketball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* ---------- Shared blocks ---------- */
  function ladder() {
    var rows = [3, 4, 5, 6, 7, 8].map(function (g) {
      function side(s) {
        var ts = D.teams.filter(function (t) { return t.grade === g && t.side === s; });
        return '<div class="lad__side"><span>' + s + '</span><div>' + (ts.length ? ts.map(function (t) { return chip(t, t.color || 'Girls'); }).join('') : '<em>No winter team</em>') + '</div></div>';
      }
      return '<div class="lad__row"><div class="lad__g"><b>' + g + '</b><i>Grade</i></div>' + side('Boys') + side('Girls') + '</div>';
    }).join('');
    return '<div class="lad">' + rows + '</div>';
  }
  function teamCard(t) {
    var g = gym(t.practice[0][2]);
    return '<a class="tcard' + (t.color === 'White' ? ' tcard--white' : '') + '" href="team.html?id=' + tid(t) + '"><div class="tcard__n">' + t.grade + '</div><div class="tcard__b"><h3>' + ORD[t.grade] + ' Grade ' + t.side + '</h3>' + (t.color ? '<span class="tcard__c">' + t.color + '</span>' : '') + '<p>Coach ' + esc(t.coach) + '</p><p class="tcard__m">' + t.roster.length + ' players &middot; ' + esc(g.name) + '</p></div><span class="tcard__go" aria-hidden="true">&rarr;</span></a>';
  }
  function tRow(e, showSide) {
    return '<li class="ev">' + tile(e.date) + '<div class="ev__b"><h3>' + esc(e.name) + '</h3><p>' + (showSide ? '<span class="tag tag--' + e.side.toLowerCase() + '">' + e.side + '</span> ' : '') + (e.where ? esc(e.where) : (e.sub || '')) + (e.note ? (e.where ? ' &middot; ' : '') + esc(e.note) : '') + '</p></div></li>';
  }
  function newsCard(n) {
    return '<a class="ncard" href="news.html#' + n.id + '"><span class="tag">' + n.tag + '</span><h3>' + esc(n.title) + '</h3><p>' + esc(n.body[0]) + '</p></a>';
  }

  /* ---------- Pages ---------- */
  var P = {};

  P.home = function () {
    var next = [
      { date: '2027-01-04', name: 'Winter practices begin', sub: 'Every team, two times a week' },
      { date: '2027-01-09', name: 'First boys tournament', sub: 'Hardwood' },
      { date: '2027-01-16', name: 'First girls tournament', sub: 'Jamboree' },
      { date: '2027-02-15', name: 'Spring registration opens', sub: 'Tryouts are in mid March' },
      { date: '2027-03-15', name: 'Sneak Peek clinic', sub: 'Grades 3 to 8, two sessions' }
    ];
    return '<section class="hero">' + courtLines() + '<div class="wrap hero__in">' +
      '<div class="hero__logo">' + LOGO.replace('>', ' fetchpriority="high">') + '</div>' +
      '<div class="hero__t">' + eyebrow('Folsom Elite Basketball Academy') +
      '<h1>Folsom basketball <em>since 2010.</em></h1>' +
      '<p class="hero__sub">AAU teams for boys and girls, 3rd through 8th grade. Fall, winter and spring seasons, with gyms in Folsom, El Dorado Hills and Rancho Cordova.</p>' +
      '<div class="btns"><a class="btn btn--red" href="teams.html">Winter teams and rosters</a><a class="btn btn--line" href="tryouts.html">Spring tryouts</a></div></div>' +
      '</div></section>' +
      '<section class="shots"><div class="wrap"><div class="shots__g">' + D.gallery.map(function (g) { return '<a href="photos.html"><img src="img/photos/' + g[0] + '.webp" alt="' + esc(g[3]) + '" width="' + g[1] + '" height="' + g[2] + '"></a>'; }).join('') + '</div><p class="shots__n">Sample photos. Your team and game pictures go here.</p></div></section>' +
      '<section class="facts"><div class="wrap"><ul>' +
      '<li><b>2010</b><span>Founded by Mike Wall and Todd Bragonier</span></li>' +
      '<li><b>18</b><span>Teams this winter, boys and girls</span></li>' +
      '<li><b>100+</b><span>Boys in the program each season</span></li>' +
      '<li><b>3</b><span>Seasons a year: fall, winter, spring</span></li>' +
      '</ul></div></section>' +
      sec('sec--note', '<div class="note"><span class="note__from">From the club</span><p>' + esc(C.note) + '</p></div>') +
      sec('', head('Coming up', 'Winter 2026 season', 'Practices start the week of January 4. Tournaments are every other weekend and the season ends in early March.', ['schedule.html', 'Full schedule and practice times']) +
        '<ul class="evs evs--grid">' + next.map(function (e) { return tRow(e); }).join('') + '</ul>') +
      sec('sec--tint', head('Teams', 'Blue and White, grade by grade', 'Teams are built by grade, not age. Tap a team for its coach, practice times and roster.', ['teams.html', 'All 18 winter teams']) + ladder()) +
      sec('', '<div class="trio">' +
        '<a class="pcard pcard--navy" href="tryouts.html"><span class="pcard__k">Tryouts</span><h3>Spring tryouts, mid March</h3><p>One $30 tryout fee covers every session. The top 8 to 10 players in each grade are invited to a team.</p><span class="pcard__go">Tryout details &rarr;</span></a>' +
        '<a class="pcard pcard--red" href="camps.html"><span class="pcard__k">Clinic</span><h3>Sneak Peek, Monday March 15</h3><p>FEBA coaches run the workout that helps you get ready for tryouts. Only 30 spots per session.</p><span class="pcard__go">Save a spot &rarr;</span></a>' +
        '<a class="pcard pcard--white" href="tournaments.html"><span class="pcard__k">For coaches and directors</span><h3>FEBA one day tournaments</h3><p>Two games on a Saturday in Folsom and Rancho Cordova. January Jams and the January Winter Classic are open now.</p><span class="pcard__go">Enter a team &rarr;</span></a>' +
        '</div>') +
      '<section class="quote"><div class="wrap"><p class="quote__k">Player homework</p><blockquote>20 minutes a day. 6 days a week. That is an additional 2 hours of ball handling.</blockquote><a class="btn btn--white" href="homework.html">Dribbling, passing, shooting and more</a></div></section>' +
      sec('', '<div class="split"><div>' + eyebrow('About FEBA') + '<h2>Started with 16 third graders</h2><p class="lede">In 2010 FEBA started with 16 athletic 3rd grade boys looking for top notch training and quality competition. Today more than 100 boys play each season, and girls teams have been part of the program since 2015.</p><p>' + esc(C.nonprofit) + '</p><div class="btns"><a class="btn btn--navy" href="about.html">The FEBA story</a><a class="btn btn--line" href="coaches.html">Winter coaches</a></div></div>' +
        '<div class="levels"><p class="levels__k">Where FEBA alumni have played</p><ul><li>' + star() + 'High school varsity</li><li>' + star() + 'Division 1, 2 and 3 college</li><li>' + star() + 'Professional basketball</li></ul><a class="more" href="alumni.html">Alumni <span aria-hidden="true">&rarr;</span></a></div></div>') +
      sec('sec--tint', head('News', 'Around the club', null, ['news.html', 'All news']) + '<div class="ncards">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') +
      cta();
  };

  P.teams = function () {
    function grp(s) { return D.teams.filter(function (t) { return t.side === s; }); }
    return ph('Winter teams', '18 teams for Winter 2026: 12 boys teams from 3rd to 8th grade and 6 girls teams from 4th to 8th grade. Rosters and coaches are the ones the club posted.') +
      sec('', '<div class="seg" role="tablist"><button class="on" data-f="all">All 18</button><button data-f="Boys">Boys 12</button><button data-f="Girls">Girls 6</button></div>' +
        '<div data-g="Boys"><h2 class="gh">Boys</h2><div class="tcards">' + grp('Boys').map(teamCard).join('') + '</div></div>' +
        '<div data-g="Girls"><h2 class="gh">Girls</h2><div class="tcards">' + grp('Girls').map(teamCard).join('') + '</div></div>') +
      sec('sec--tint', head('At a glance', 'Every grade, both sides') + ladder()) + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0];
    var sib = D.teams.filter(function (x) { return x.side === t.side && x.grade === t.grade && x !== t; })[0];
    var evs = D.tourneys.filter(function (e) { return e.side === t.side; });
    document.title = tname(t) + ' | Folsom Basketball Club';
    return ph(ORD[t.grade] + ' Grade ' + t.side + (t.color ? ' <span class="ph__c ph__c--' + t.color.toLowerCase() + '">' + t.color + '</span>' : ''), 'Winter 2026 &middot; Coach ' + esc(t.coach), ['teams.html', 'All teams']) +
      sec('', '<div class="tgrid"><div>' +
        '<h2 class="h3">Roster</h2><ol class="roster">' + t.roster.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ol>' +
        '<p class="fine">' + t.roster.length + ' players, listed as the club posted them. No photos or other details of players are shown on this site.</p>' +
        '</div><div>' +
        '<h2 class="h3">Practice</h2><ul class="plist">' + t.practice.map(function (p) { var g = gym(p[2]); return '<li><b>' + p[0] + '</b><span>' + p[1] + '</span><a href="gyms.html#' + g.id + '">' + esc(g.name) + '</a></li>'; }).join('') + '</ul>' +
        '<h2 class="h3">Coach</h2><a class="cline" href="coaches.html"><span class="av">' + ini(t.coach) + '</span><span><b>' + esc(t.coach) + '</b><i>' + tname(t) + '</i></span></a>' +
        (sib ? '<h2 class="h3">Same grade</h2><div class="chips">' + chip(sib, tname(sib)) + '</div>' : '') +
        '</div></div>') +
      sec('sec--tint', head('Tournaments', t.side + ' winter weekends', 'Tournaments are played every other weekend. Game times go out from the coach the week of each event.') + '<ul class="evs evs--grid">' + evs.map(function (e) { return tRow(e); }).join('') + '</ul>' +
        '<p class="fine">Scores and finishes get posted here after each weekend. Results shown on this site are highlights.</p>') + cta();
  };

  P.schedule = function () {
    function tl(s) { return '<ul class="evs evs--grid">' + D.tourneys.filter(function (e) { return e.side === s; }).map(function (e) { return tRow(e); }).join('') + '</ul>'; }
    function prac(s) {
      return '<div class="tblwrap"><table class="tbl"><thead><tr><th>Team</th><th>Days</th><th>Time</th><th>Gym</th></tr></thead><tbody>' + D.teams.filter(function (t) { return t.side === s; }).map(function (t) {
        return t.practice.map(function (p, i) { return '<tr>' + (i === 0 ? '<th scope="row" rowspan="' + t.practice.length + '"><a href="team.html?id=' + tid(t) + '">' + ORD[t.grade] + (t.color ? ' ' + t.color : '') + '</a></th>' : '') + '<td>' + shortDays(p[0]) + '</td><td class="nw">' + p[1] + '</td><td>' + esc(gym(p[2]).name) + '</td></tr>'; }).join('');
      }).join('') + '</tbody></table></div>';
    }
    return ph('Schedule', 'Winter 2026: tournament weekends, practice times and the one day events FEBA hosts. Practices begin the week of January 4 and the season ends in early March.') +
      sec('', '<div class="seg" role="tablist"><button class="on" data-f="Boys">Boys</button><button data-f="Girls">Girls</button></div>' +
        ['Boys', 'Girls'].map(function (s) { return '<div data-g="' + s + '"><h2 class="gh">' + s + ' tournaments</h2>' + tl(s) + '<h2 class="gh">' + s + ' practice schedule</h2>' + prac(s) + '</div>'; }).join('') +
        '<p class="fine">Tournament names are shown the way the club lists them. Scores and finishes get posted here after each weekend. Results shown on this site are highlights.</p>') +
      sec('sec--tint', head('Hosted by FEBA', 'One day tournaments in Folsom', 'Two games for every team, all on a Saturday.', ['tournaments.html', 'Details and team entry']) + '<ul class="evs evs--grid">' + D.hosted.map(function (e) { return tRow(e, true); }).join('') + '</ul>') + cta();
  };

  P.tryouts = function () {
    return ph('Tryouts', 'There are three seasons between August and May. The winter season is underway. Tryouts for spring will be in mid March and spring registration opens February 15.', null, '<div class="btns"><a class="btn btn--red" href="#signup">Tryout sign up</a><a class="btn btn--ghost" href="camps.html">Sneak Peek clinic first</a></div>') +
      sec('', '<div class="cards3">' +
        '<div class="info"><h3>Who</h3><p>Boys and girls, 3rd through 8th grade, are welcome to join FEBA. Teams are constructed based on grade, not age.</p></div>' +
        '<div class="info"><h3>How it works</h3><p>Players are evaluated on individual basketball skills, understanding of the game and team concepts, and the ability to fill a role on a team. The top 8 to 10 players from each grade level are invited to join a team.</p></div>' +
        '<div class="info"><h3>Tryout fee</h3><p class="big">$30</p><p>A one time fee that covers all tryout sessions. Everyone must pay the fee.</p></div>' +
        '<div class="info"><h3>Where</h3><p>Different locations depending on the season. "We get gyms whenever we can!" The gym and exact dates are sent to everyone who signs up.</p></div>' +
        '<div class="info"><h3>What to bring</h3><ul class="ticks"><li>T-shirt or reversible jersey</li><li>Basketball shoes and shorts</li><li>Your own basketball</li><li>A water bottle</li></ul><p>Please do not forget anything you bring.</p></div>' +
        '<div class="info"><h3>Season cost</h3><p>The cost per season varies but is usually between $550 and $800 depending on uniform needs. FEBA hopes to have at least two teams at each grade level, based on gyms and coaches.</p></div>' +
        '</div>') +
      sec('sec--tint', head('Sign up', 'Spring tryout sign up') +
        '<div class="formbox"><form id="tryForm" novalidate>' +
        stepH(1, 'Player') + '<div class="row2">' + field('tfirst', 'Player first name') + field('tlast', 'Player last name') + '</div>' +
        '<div class="fld"><span class="lbl">Program</span><div class="pick" data-pick="side"><button type="button" class="on">Boys</button><button type="button">Girls</button></div></div>' +
        '<div class="fld"><span class="lbl">Grade this school year</span><div class="pick pick--6" data-pick="grade">' + [3, 4, 5, 6, 7, 8].map(function (g) { return '<button type="button">' + ORD[g] + '</button>'; }).join('') + '</div></div>' +
        stepH(2, 'Parent or guardian') + parentFields('t') +
        '<div class="total"><span>Tryout fee</span><b>$30</b></div>' +
        '<button class="btn btn--red btn--full" type="submit">Sign up for spring tryouts</button>' + formNote() + '</form></div>', 'signup') +
      sec('', head('Refunds', 'Tryout refund policy') + '<div class="cards3"><div class="info"><h3>Girls</h3><p>' + esc(D.refunds[0][1]) + '</p></div><div class="info"><h3>Boys</h3><p>' + esc(D.refunds[1][1]) + '</p></div></div>');
  };

  P.camps = function () {
    var K = D.clinic;
    return ph('Camps and clinics', 'One day or multiple day events where players are introduced to various levels of basketball, from beginners all the way up to advanced players. FEBA often brings in trainers, coaches or high level players to run drills and games.') +
      sec('', '<div class="feature"><div class="feature__d">' + tile(K.date) + '</div><div><span class="tag">Next clinic</span><h2>' + K.name + '</h2><p class="lede">' + esc(K.blurb) + '</p>' +
        '<ul class="sess">' + K.sessions.map(function (s) { return '<li><b>' + s.label + '</b><span>' + s.time + '</span><i>30 spots</i></li>'; }).join('') + '</ul>' +
        '<p class="fine">' + longDate(K.date) + ', 2027. Boys and girls, 3rd through 8th grade. The gym has not been posted yet.</p><a class="btn btn--red" href="#signup">Save a spot</a></div></div>') +
      sec('sec--tint', head('Sign up', 'Sneak Peek sign up', 'Add each player and tap a grade. The session is picked for you.') +
        '<div class="formbox"><form id="clinicForm" novalidate>' + stepH(1, 'Players') + '<div id="kids"></div><button type="button" class="btn btn--line btn--sm" id="addKid">Add another player</button>' +
        stepH(2, 'Parent or guardian') + parentFields('c') +
        '<div class="total"><span>Total <small id="kCount"></small></span><b id="kTotal">$0</b></div><p class="fine">' + smp('Sample price') + ' ' + money(K.price) + ' per player. The club has not posted a price for this clinic.</p>' +
        '<button class="btn btn--red btn--full" type="submit">Save my spot</button>' + formNote() + '</form></div>', 'signup') +
      sec('', '<div class="cards3"><div class="info"><h3>Guest trainers</h3><p>Quality coaching, guest trainers and skills clinics are part of every FEBA season.</p></div><div class="info"><h3>Refunds</h3><p>' + esc(D.refunds[2][1]) + '</p></div><div class="info"><h3>Work on your own</h3><p>The coaches post homework for dribbling, passing, shooting, rebounding, defense and 1 on 1 moves.</p><a class="more" href="homework.html">Player homework <span aria-hidden="true">&rarr;</span></a></div></div>');
  };

  P.tournaments = function () {
    return ph('FEBA tournaments', 'FEBA hosts one day AAU events nine months of the year for boys and girls, 3rd through 8th grade, and off season tournaments for high school teams.', null, '<div class="btns"><a class="btn btn--red" href="#entry">Enter a team</a><a class="btn btn--ghost" href="#hs">High school tourneys</a></div>') +
      sec('', head('AAU youth events', 'Two games, one Saturday', 'Each team gets 2 games within a 3 hour limit, either back to back or with a one hour break. There are 2 or 3 divisions per grade level, based on skill, and each director or coach puts their teams in the right one. The goal is for ALL games to be competitive so everyone has a chance to win.') +
        '<ul class="evs evs--grid">' + D.hosted.map(function (e) { return tRow({ date: e.date, name: e.name, side: e.side, sub: e.open ? 'Registration open' : 'Registration opens later' }, true); }).join('') + '</ul>' +
        '<div class="cards3" style="margin-top:28px">' +
        '<div class="info"><h3>Entry fee</h3><table class="mini"><tr><td>1 team</td><td>$175</td></tr><tr><td>2 teams</td><td>$150 each</td></tr><tr><td>3 or more teams</td><td>$125 each</td></tr></table></div>' +
        '<div class="info"><h3>At the door</h3><table class="mini">' + D.gate.map(function (g) { return '<tr><td>' + g[0] + '</td><td>' + g[1] + '</td></tr>'; }).join('') + '</table></div>' +
        '<div class="info"><h3>Game day</h3><p>First game usually starts at 8 am and the last game is usually done by 8 pm. All games are in Folsom or Rancho Cordova.</p><a class="more" href="gyms.html#events">Event gyms <span aria-hidden="true">&rarr;</span></a></div></div>') +
      sec('sec--tint', head('Team entry', 'Enter your teams', 'Tap the events you want, then set how many teams you are bringing to each one.') +
        '<div class="formbox"><form id="entryForm" novalidate>' + stepH(1, 'Events') + '<div class="opts" id="evOpts">' + D.hosted.map(function (e) {
          var d = dt(e.date);
          return '<div class="opt' + (e.open ? '' : ' opt--off') + '" data-ev="' + e.id + '"><button type="button" class="opt__b" ' + (e.open ? 'aria-pressed="false"' : 'disabled') + '><span class="opt__d">' + MON[d.getMonth()] + ' ' + d.getDate() + '</span><span class="opt__n">' + esc(e.name) + '<i>' + e.side + ' &middot; 3rd to 8th grade' + (e.open ? '' : ' &middot; opens later') + '</i></span><span class="opt__c" aria-hidden="true"></span></button><div class="qty" hidden><span>Teams</span><button type="button" data-q="-1" aria-label="One less team">&minus;</button><b>1</b><button type="button" data-q="1" aria-label="One more team">+</button></div></div>';
        }).join('') + '</div>' +
        stepH(2, 'Your club') + '<div class="row2">' + field('eclub', 'Club or team name') + field('ecoach', 'Coach or director name') + '</div><div class="row2">' + field('eemail', 'Email', 'email') + field('ephone', 'Cell phone', 'tel') + '</div>' +
        '<div class="fld"><span class="lbl">Grades you are bringing</span><div class="pick pick--6 pick--multi" data-pick="grades">' + [3, 4, 5, 6, 7, 8].map(function (g) { return '<button type="button">' + ORD[g] + '</button>'; }).join('') + '</div></div>' +
        '<div class="fld"><label for="enote">Division notes (skill level for each team)</label><textarea id="enote" name="enote" rows="3"></textarea></div>' +
        '<div class="total"><span>Total <small id="eCount"></small></span><b id="eTotal">$0</b></div>' +
        '<button class="btn btn--red btn--full" type="submit">Send team entry</button>' + formNote() + '</form></div>', 'entry') +
      sec('', head('High school', 'FEBA High School Tourneys', 'Tournaments for teams coached by their high school coaches during the off season. They are designed to give coaches developmental opportunities for players to improve their program as a whole. There are no awards, so the focus stays on the regular season.') +
        '<div class="hsgrid">' + D.hsEvents.map(function (e) { return '<div class="hs"><span>' + e.season + '</span><h3>' + esc(e.name) + '</h3><p>' + e.when + '</p></div>'; }).join('') + '</div>' +
        '<div class="cards3" style="margin-top:28px">' +
        '<div class="info"><h3>Format</h3><ul class="ticks"><li>Minimum of 4 games, 2 each day</li><li>Pool play on Saturday</li><li>Bracket play on Sunday</li><li>Bonus games for championships</li></ul></div>' +
        '<div class="info"><h3>Entry fee</h3><table class="mini"><tr><td>1 team</td><td>$325</td></tr><tr><td>2 teams</td><td>$625</td></tr><tr><td>3 teams</td><td>$900</td></tr></table></div>' +
        '<div class="info"><h3>Why coaches come</h3><ul class="ticks"><li>NCOA certified officials</li><li>Air conditioned gyms</li><li>Biggest high school fall tournament in Sacramento, 12 years in a row</li><li>Last days you can play games before your HS tryouts</li></ul></div></div>' +
        '<p class="fine">Games at Folsom High School, 1655 Iron Point Road, Folsom and Destiny Christian Academy, 3401 Mayhew Rd., Sacramento. ' + esc(D.refunds[3][1]) + '</p>', 'hs');
  };

  P.hshoops = function () {
    return ph('HS Hoops Program', 'Off season high school basketball for grades 9 to 12. A FEBA season for high school age players to keep them sharp in the off season.') +
      sec('', '<div class="cards3">' +
        '<div class="info"><h3>Who</h3><p>Players in 9th through 12th grade.</p></div>' +
        '<div class="info"><h3>When</h3><p>The club runs it as a fall tryout and season, before high school seasons begin.</p></div>' +
        '<div class="info"><h3>Refunds</h3><p>' + esc(D.refunds[4][1]) + '</p></div></div>' +
        '<p class="fine">Practice days, gyms, game counts and jersey details are not posted on the club site yet, so this page leaves them out instead of guessing.</p>') +
      sec('sec--tint', '<div class="split"><div>' + eyebrow('For high school players') + '<h2>A page for every player</h2><p class="lede">High school age players can each get a simple page to send to college coaches: class, position, schedule and a coach to call.</p><a class="btn btn--navy" href="player.html">See the sample player page</a></div>' +
        '<div class="formbox"><form id="hsForm" novalidate>' + stepH(1, 'Tell us you are interested') + '<div class="row2">' + field('hfirst', 'Player first name') + field('hlast', 'Player last name') + '</div>' +
        '<div class="fld"><span class="lbl">Grade</span><div class="pick" data-pick="grade">' + ['9th', '10th', '11th', '12th'].map(function (g) { return '<button type="button">' + g + '</button>'; }).join('') + '</div></div>' + parentFields('h') +
        '<button class="btn btn--red btn--full" type="submit">Send</button>' + formNote() + '</form></div></div>') + cta();
  };

  P.player = function () {
    return ph('Sample Player', smp('Sample page') + ' Everything on this page is made up to show the layout. It is not a real FEBA player.', ['hs-hoops.html', 'HS Hoops Program']) +
      sec('', '<div class="tgrid"><div><div class="pcardx"><span class="av av--xl">SP</span><div><h2>Sample Player</h2><p>Guard &middot; Class of 2029 ' + smp() + '</p><p>FEBA HS Hoops Program</p></div></div>' +
        '<h2 class="h3">About ' + smp() + '</h2><p>A short paragraph written by the player or coach goes here: how long they have played for FEBA, what they do well and what they are working on.</p>' +
        '<h2 class="h3">Details ' + smp() + '</h2><table class="mini"><tr><td>Position</td><td>Guard</td></tr><tr><td>Class</td><td>2029</td></tr><tr><td>Height</td><td>6 ft 0 in</td></tr><tr><td>FEBA seasons</td><td>5</td></tr></table></div>' +
        '<div><h2 class="h3">For college coaches</h2><p>Questions about a FEBA player go through the club, never to the player directly.</p><a class="btn btn--navy" href="contact.html">Contact FEBA</a>' +
        '<h2 class="h3">Where to watch ' + smp() + '</h2><ul class="plist"><li><b>October</b><span>FEBA "Unlimited" Fall Classic</span><a href="tournaments.html#hs">Folsom High School</a></li></ul>' +
        '<p class="fine">No player contact details, school, grades or ID numbers are ever shown on these pages.</p></div></div>');
  };

  P.alumni = function () {
    return ph('Alumni', 'Many FEBA alumni have gone on to play at the high school varsity level, at Division 1, 2 and 3 colleges, and professionally.') +
      sec('', '<div class="split"><div class="levels levels--big"><p class="levels__k">Where FEBA alumni have played</p><ul><li>' + star() + 'High school varsity</li><li>' + star() + 'Division 1, 2 and 3 college</li><li>' + star() + 'Professional basketball</li></ul><p class="fine">The club has not published a list of alumni names, so none are shown here. This page is built to hold a card for each one: photo, name, FEBA years and where they played next.</p></div>' +
        '<div class="formbox"><form id="alumForm" novalidate>' + stepH(1, 'Played for FEBA? Check in') + '<div class="row2">' + field('afirst', 'First name') + field('alast', 'Last name') + '</div>' +
        '<div class="row2">' + field('ayears', 'Years with FEBA', 'text', 'placeholder="2012 to 2016"') + field('ahs', 'High school and class', 'text', ' ') + '</div>' + field('anow', 'Where did you play after FEBA?', 'text', ' ') + field('aemail', 'Email', 'email') +
        '<button class="btn btn--red btn--full" type="submit">Check in</button>' + formNote() + '</form></div></div>') + cta();
  };

  P.coaches = function () {
    var names = [];
    D.teams.forEach(function (t) { if (names.indexOf(t.coach) < 0) names.push(t.coach); });
    function card(n) {
      var ts = D.teams.filter(function (t) { return t.coach === n; });
      return '<div class="coach"><span class="av av--lg">' + ini(n) + '</span><div><h3>' + esc(n) + '</h3>' + (n === 'Todd Bragonier' ? '<p class="coach__x">Founded FEBA in 2010 with Mike Wall</p>' : '') + '<div class="chips">' + ts.map(function (t) { return chip(t, tname(t)); }).join('') + '</div></div></div>';
    }
    return ph('Coaches', 'The Winter 2026 coaching staff, team by team, as the club posted it.') +
      sec('', '<div class="coaches">' + names.map(card).join('') + '</div>') +
      sec('sec--tint', '<div class="split"><div>' + eyebrow('Founders') + '<h2>Mike Wall and Todd Bragonier</h2><p class="lede">FEBA was founded in 2010 by Mike Wall and Todd Bragonier. It started with one group of 3rd grade boys and now fields boys and girls teams from 3rd to 8th grade.</p></div>' +
        '<div class="reach"><a href="' + tel(C.todd) + '"><i>Todd Bragonier</i><b>' + C.todd + '</b></a><a href="' + tel(C.mike) + '"><i>Mike Wall</i><b>' + C.mike + '</b></a><a href="mailto:' + C.email + '"><i>Email</i><b>' + C.email + '</b></a></div></div>') + cta();
  };

  P.about = function () {
    return ph('About FEBA', esc(C.about)) +
      sec('', '<div class="story">' +
        '<div class="story__i"><b>2010</b><div><h3>Sixteen 3rd grade boys</h3><p>FEBA is short for Folsom Elite Basketball Academy, which relays the purpose of the program. In 2010 it started with 16 athletic 3rd grade boys who were in search of a basketball experience that would challenge them: top notch training, quality competition and like-minded families and teammates.</p></div></div>' +
        '<div class="story__i"><b>2015</b><div><h3>Girls teams join</h3><p>In 2015 FEBA expanded from being a program for boys only and fielded 2 girls teams. This winter there are six girls teams, 4th through 8th grade.</p></div></div>' +
        '<div class="story__i"><b>Now</b><div><h3>More than 100 boys each season</h3><p>Boys basketball is celebrating its 16th year as an AAU developmental program, with 18 boys and girls teams on the floor this winter from 3rd to 8th grade.</p></div></div></div>') +
      sec('sec--tint', head('How it works', 'Seasons, practices and cost') + '<div class="cards3">' +
        '<div class="info"><h3>Three seasons</h3><p>Fall, winter and spring. FEBA operates September to May.</p></div>' +
        '<div class="info"><h3>Practices</h3><p>Each team practices 2 times a week and each practice is 1.5 hours long. Practices are in Folsom, El Dorado Hills and Rancho Cordova.</p></div>' +
        '<div class="info"><h3>Tournaments</h3><p>In winter, tournaments begin in January and are played every other weekend. The season ends in early March.</p></div>' +
        '<div class="info"><h3>Cost</h3><p>The cost per season varies but is usually between $550 and $800 depending on uniform needs.</p></div>' +
        '<div class="info"><h3>Coaching</h3><p>Quality coaching, guest trainers and skills clinics.</p></div>' +
        '<div class="info"><h3>Non-profit</h3><p>' + esc(C.nonprofit) + '</p></div></div>') +
      sec('', head('Policies', 'Refund policies', 'If you have any questions about these policies please contact the club treasurer.') + '<div class="faq">' + D.refunds.map(function (r) { return '<details><summary>' + esc(r[0]) + '</summary><p>' + esc(r[1]) + '</p></details>'; }).join('') + '</div>') + cta();
  };

  P.gyms = function () {
    function who(id) { return D.teams.filter(function (t) { return t.practice.some(function (p) { return p[2] === id; }); }); }
    function card(g) {
      var ts = who(g.id);
      return '<div class="gym" id="' + g.id + '"><h3>' + esc(g.name) + '</h3>' + (g.addr ? '<p>' + esc(g.addr) + '</p>' : '') + (ts.length ? '<div class="chips">' + ts.map(function (t) { return chip(t, ORD[t.grade] + ' ' + t.side + (t.color ? ' ' + t.color : '')); }).join('') + '</div>' : '') + (g.addr ? '<a class="more" href="' + map(g.name + ', ' + g.addr) + '" target="_blank" rel="noopener">Directions <span aria-hidden="true">&rarr;</span></a>' : '') + '</div>';
    }
    return ph('Gyms', '"We get gyms whenever we can!" These are the gyms the club lists for winter practices and for the tournaments it hosts.') +
      sec('', head('Practice', 'Winter practice gyms', 'Tap a team for its days and times.') + '<div class="gyms">' + D.gyms.filter(function (g) { return g.use === 'practice'; }).map(card).join('') + '</div>') +
      sec('sec--tint', head('Game days', 'FEBA event gyms', 'All FEBA hosted games are held in Folsom or Rancho Cordova.') + '<div class="gyms">' + D.gyms.filter(function (g) { return g.use === 'event'; }).map(card).join('') + '</div><p class="fine">Addresses are shown only where the club prints one.</p>', 'events');
  };

  P.homework = function () {
    var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return ph('Player homework', 'What the coaches want players working on between practices, in the club\'s own words.') +
      sec('', '<div class="hw"><div><h2>This week</h2><p class="lede">20 minutes a day, 6 days a week. Tap each day you got your ball handling in.</p></div><div><div class="hw__days" id="hwDays">' + days.map(function (d, i) { return '<button type="button" data-d="' + i + '" aria-pressed="false">' + d + '</button>'; }).join('') + '</div><p class="hw__sum" id="hwSum"></p><p class="fine">Saved only on this phone or computer.</p></div></div>') +
      sec('sec--tint', '<div class="skills">' + D.homework.map(function (h, i) { return '<article class="skill" id="' + h.id + '"><span class="skill__n">' + (i + 1) + '</span><h3>' + h.name + '</h3><p>' + esc(h.text) + '</p><a class="more" href="' + h.video + '" target="_blank" rel="noopener">The drill the coaches link to (YouTube) <span aria-hidden="true">&rarr;</span></a></article>'; }).join('') + '</div>') + cta();
  };

  P.photos = function () {
    if (D.gallery.length) {
      return ph('Photos', 'Sample photos showing how the page looks. The club\'s own pictures replace these. Tap one to see it full size.') + sec('', '<div class="gal">' + D.gallery.map(function (g) { return '<button class="gal__i" data-full="img/photos/' + g[0] + '.webp" style="aspect-ratio:' + g[1] + '/' + g[2] + '"><img src="img/photos/' + g[0] + '.webp" alt="' + esc(g[3]) + '" loading="lazy" width="' + g[1] + '" height="' + g[2] + '"></button>'; }).join('') + '</div>');
    }
    return ph('Photos', 'Team photos, tournament Saturdays and banner days.') +
      sec('', '<div class="empty"><div class="empty__logo">' + LOGO + '</div><h2>The photo wall is ready for your pictures</h2><p class="lede">This sample was built from the club\'s public website, which has no team or game photos on it yet. Send over team pictures and tournament shots and this page fills in: one album per team, tap any photo to see it full size.</p><div class="btns"><a class="btn btn--navy" href="contact.html">Send photos to the club</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div>') +
      sec('sec--tint', head('Albums', 'One album for every team') + '<div class="albums">' + D.teams.map(function (t) { return '<a href="team.html?id=' + tid(t) + '" class="album' + (t.color === 'White' ? ' album--white' : '') + '"><b>' + t.grade + '</b><span>' + t.side + (t.color ? ' ' + t.color : '') + '</span></a>'; }).join('') + '</div>');
  };

  P.news = function () {
    return ph('News', 'Written from the dates and details posted on the club\'s site.') +
      sec('', '<div class="posts">' + D.news.map(function (n) { return '<article class="post" id="' + n.id + '">' + tile(n.date) + '<div><span class="tag">' + n.tag + '</span><h2>' + esc(n.title) + '</h2>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<a class="more" href="' + n.link[0] + '">' + n.link[1] + ' <span aria-hidden="true">&rarr;</span></a></div></article>'; }).join('') + '</div>') + cta();
  };

  P.register = function () {
    return ph('Registration', 'Sign up for a FEBA program. ' + smp('Sample form') + ' On the real site this would take payment. Here there are no card fields and nothing is sent.') +
      sec('', '<div class="formbox formbox--wide"><form id="regForm" novalidate>' +
        stepH(1, 'Program') + '<div class="opts opts--radio" id="regProg">' +
        [['Spring tryouts, boys', 'Grades 3 to 8. $30 tryout fee', true], ['Spring tryouts, girls', 'Grades 3 to 8. $30 tryout fee', true], ['Sneak Peek clinic', 'Monday, March 15', true], ['HS Hoops Program', 'Grades 9 to 12, fall season', true], ['Winter season, boys', 'Rosters are full', false]].map(function (o, i) {
          return '<div class="opt' + (o[2] ? '' : ' opt--off') + '"><button type="button" class="opt__b" ' + (o[2] ? 'aria-pressed="' + (i === 0) + '"' : 'disabled') + '><span class="opt__n">' + o[0] + '<i>' + o[1] + '</i></span><span class="opt__c" aria-hidden="true"></span></button></div>';
        }).join('') + '</div>' +
        stepH(2, 'Player') + '<div class="row2">' + field('rfirst', 'Player first name') + field('rlast', 'Player last name') + '</div><div class="row2">' + select('rgrade', 'Grade this school year', ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']) + field('rdob', 'Date of birth', 'date') + '</div>' +
        stepH(3, 'Parent or guardian') + parentFields('r') +
        stepH(4, 'Agree') + '<label class="check"><input type="checkbox" id="ragree" required><span>I have read the club refund policy for this program.</span></label>' +
        '<p class="fine">Team season fees are usually between $550 and $800 depending on uniform needs, and are set once a player is invited to a team.</p>' +
        '<button class="btn btn--red btn--full" type="submit">Finish registration</button>' + formNote() + '</form></div>');
  };

  P.contact = function () {
    return ph('Contact', 'For more information contact Todd Bragonier or Mike Wall.') +
      sec('', '<div class="split"><div><div class="reach reach--stack"><a href="' + tel(C.todd) + '"><i>Todd Bragonier</i><b>' + C.todd + '</b></a><a href="' + tel(C.mike) + '"><i>Mike Wall</i><b>' + C.mike + '</b></a><a href="mailto:' + C.email + '"><i>Email</i><b>' + C.email + '</b></a></div><p class="fine">FEBA, ' + C.city + '. ' + esc(C.nonprofit) + '</p></div>' +
        '<div class="formbox"><form id="msgForm" novalidate>' + stepH(1, 'Send a message') + '<div class="row2">' + field('mname', 'Your name') + field('memail', 'Email', 'email') + '</div>' + select('mabout', 'What is it about?', ['Tryouts', 'My player\'s team', 'Camps and clinics', 'Entering a FEBA tournament', 'HS Hoops Program', 'Something else']) + '<div class="fld"><label for="mmsg">Message</label><textarea id="mmsg" name="mmsg" rows="4" required></textarea></div><button class="btn btn--red btn--full" type="submit">Send message</button>' + formNote() + '</form></div></div>');
  };

  /* ---------- Draw ---------- */
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close photo">Close</button><img alt=""></div>';

  /* ---------- Behavior ---------- */
  var btn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  btn.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; btn.setAttribute('aria-expanded', String(o)); document.body.classList.toggle('lock', o); });

  /* Segmented filters (Boys / Girls) */
  document.querySelectorAll('.seg').forEach(function (seg) {
    function apply(f) { seg.parentNode.querySelectorAll('[data-g]').forEach(function (g) { g.hidden = !(f === 'all' || g.getAttribute('data-g') === f); }); }
    seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; seg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); apply(b.getAttribute('data-f')); });
    apply(seg.querySelector('.on').getAttribute('data-f'));
  });

  /* Pick buttons (single or multi) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.pick button'); if (!b) return;
    var p = b.parentNode;
    if (p.classList.contains('pick--multi')) b.classList.toggle('on');
    else p.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    p.classList.remove('bad');
    p.dispatchEvent(new CustomEvent('picked', { bubbles: true }));
  });
  function picked(form, key) { return Array.prototype.map.call(form.querySelectorAll('[data-pick="' + key + '"] .on'), function (b) { return b.textContent; }); }
  function valid(form, picks) {
    var ok = true, first = null;
    form.querySelectorAll('input[required], textarea[required]').forEach(function (i) {
      var good = i.type === 'checkbox' ? i.checked : (i.value.trim() !== '' && i.checkValidity());
      (i.closest('.fld') || i.closest('.check')).classList.toggle('bad', !good); if (!good) { ok = false; first = first || i; }
    });
    (picks || []).forEach(function (k) { form.querySelectorAll('[data-pick="' + k + '"]').forEach(function (p) { var good = !!p.querySelector('.on'); p.classList.toggle('bad', !good); if (!good) { ok = false; first = first || p.querySelector('button'); } }); });
    if (first) { first.focus(); first.scrollIntoView({ block: 'center' }); }
    return ok;
  }
  function val(id) { var el = document.getElementById(id); return el ? esc(el.value.trim()) : ''; }
  function onSubmit(id, fn) { var f = document.getElementById(id); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); fn(f); }); }

  onSubmit('tryForm', function (f) {
    if (!valid(f, ['side', 'grade'])) return;
    finish(f, 'You would be signed up for spring tryouts', [val('tfirst') + ' ' + val('tlast') + ', ' + picked(f, 'grade')[0] + ' grade ' + picked(f, 'side')[0].toLowerCase(), 'Tryout fee: $30, covers all sessions', 'Tryouts will be in mid March. The gym and times would be emailed to ' + val('temail')]);
  });
  onSubmit('hsForm', function (f) { if (!valid(f, ['grade'])) return; finish(f, 'Thanks, ' + val('hpfirst'), [val('hfirst') + ' ' + val('hlast') + ', ' + picked(f, 'grade')[0] + ' grade', 'The club would reach out with HS Hoops tryout dates']); });
  onSubmit('alumForm', function (f) { if (!valid(f)) return; finish(f, 'Welcome back, ' + val('afirst'), ['Your check in would go to the club to be added to the alumni wall']); });
  onSubmit('msgForm', function (f) { if (!valid(f)) return; finish(f, 'Message ready, ' + val('mname'), ['About: ' + val('mabout'), 'On the real site this would go to ' + C.email]); });
  onSubmit('regForm', function (f) {
    if (!valid(f)) return;
    var prog = f.querySelector('#regProg [aria-pressed="true"] .opt__n').firstChild.textContent;
    finish(f, 'Registration complete', [val('rfirst') + ' ' + val('rlast') + ', ' + val('rgrade') + ' grade', 'Program: ' + esc(prog), 'A receipt would be emailed to ' + val('remail')]);
  });
  var regProg = document.getElementById('regProg');
  if (regProg) regProg.addEventListener('click', function (e) { var b = e.target.closest('.opt__b'); if (!b || b.disabled) return; regProg.querySelectorAll('.opt__b:not([disabled])').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); });

  /* Sneak Peek clinic: add players, tap a grade, session and total follow */
  var kids = document.getElementById('kids');
  if (kids) {
    var K = D.clinic, n = 0;
    var addKid = function () {
      n++;
      var d = document.createElement('div'); d.className = 'kid';
      d.innerHTML = '<div class="kid__h"><b>Player ' + (kids.children.length + 1) + '</b>' + (kids.children.length ? '<button type="button" class="kid__x">Remove</button>' : '') + '</div><div class="row2">' + field('kf' + n, 'First name') + field('kl' + n, 'Last name') + '</div><div class="fld"><span class="lbl">Grade</span><div class="pick pick--6" data-pick="kgrade">' + [3, 4, 5, 6, 7, 8].map(function (g) { return '<button type="button" data-g="' + g + '">' + ORD[g] + '</button>'; }).join('') + '</div></div><p class="kid__s">Tap a grade to see the session.</p>';
      kids.appendChild(d); sum();
    };
    var sum = function () {
      var c = 0;
      Array.prototype.forEach.call(kids.children, function (k, i) {
        k.querySelector('.kid__h b').textContent = 'Player ' + (i + 1);
        var on = k.querySelector('.pick .on'), s = k.querySelector('.kid__s');
        if (on) { var g = +on.getAttribute('data-g'), se = K.sessions.filter(function (x) { return x.grades.indexOf(g) >= 0; })[0]; s.innerHTML = '<b>' + se.label + '</b> ' + longDate(K.date) + ', ' + se.time; s.classList.add('on'); c++; }
      });
      document.getElementById('kCount').textContent = c ? '(' + c + (c > 1 ? ' players' : ' player') + ')' : '';
      document.getElementById('kTotal').textContent = money(c * K.price);
    };
    kids.addEventListener('picked', sum);
    kids.addEventListener('click', function (e) { var x = e.target.closest('.kid__x'); if (x) { x.closest('.kid').remove(); sum(); } });
    document.getElementById('addKid').addEventListener('click', addKid);
    addKid();
    onSubmit('clinicForm', function (f) {
      if (!valid(f, ['kgrade'])) return;
      var lines = Array.prototype.map.call(kids.children, function (k) { var i = k.querySelectorAll('input'); return esc(i[0].value.trim() + ' ' + i[1].value.trim()) + ': ' + k.querySelector('.kid__s').textContent; });
      lines.push('Total: ' + document.getElementById('kTotal').textContent + ' (sample price)');
      finish(f, 'Spot saved for the Sneak Peek clinic', lines);
    });
  }

  /* Tournament team entry: tap events, set team counts, real price per team */
  var evOpts = document.getElementById('evOpts');
  if (evOpts) {
    var rate = function (q) { return D.hostedFee[Math.min(q, 3)]; };
    var esum = function () {
      var total = 0, teams = 0;
      evOpts.querySelectorAll('.opt').forEach(function (o) { if (o.querySelector('.opt__b').getAttribute('aria-pressed') === 'true') { var q = +o.querySelector('.qty b').textContent; total += q * rate(q); teams += q; } });
      document.getElementById('eCount').textContent = teams ? '(' + teams + (teams > 1 ? ' team entries' : ' team entry') + ')' : '';
      document.getElementById('eTotal').textContent = money(total);
      return teams;
    };
    evOpts.addEventListener('click', function (e) {
      var o = e.target.closest('.opt'); if (!o) return;
      var b = e.target.closest('.opt__b'), q = e.target.closest('[data-q]');
      if (b && !b.disabled) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); o.querySelector('.qty').hidden = !on; evOpts.classList.remove('bad'); }
      if (q) { var el = o.querySelector('.qty b'); el.textContent = Math.max(1, Math.min(8, +el.textContent + +q.getAttribute('data-q'))); }
      esum();
    });
    onSubmit('entryForm', function (f) {
      if (!esum()) { evOpts.classList.add('bad'); evOpts.scrollIntoView({ block: 'center' }); return; }
      if (!valid(f, ['grades'])) return;
      var lines = [];
      evOpts.querySelectorAll('.opt').forEach(function (o) { if (o.querySelector('.opt__b').getAttribute('aria-pressed') === 'true') { var q = +o.querySelector('.qty b').textContent; lines.push(esc(o.querySelector('.opt__n').firstChild.textContent) + ': ' + q + (q > 1 ? ' teams at ' : ' team at ') + money(rate(q)) + (q > 1 ? ' each' : '')); } });
      lines.push('Grades: ' + picked(f, 'grades').join(', '));
      lines.push('Total: ' + document.getElementById('eTotal').textContent);
      finish(f, 'Entry ready for ' + val('eclub'), lines);
    });
  }

  /* Homework week tracker, saved on this device only */
  var hw = document.getElementById('hwDays');
  if (hw) {
    var now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    var key = 'feba_hw_' + mon.getFullYear() + '_' + (mon.getMonth() + 1) + '_' + mon.getDate(), st = [];
    try { st = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { st = []; }
    var hsum = function () {
      hw.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(st.indexOf(+b.getAttribute('data-d')) >= 0)); });
      document.getElementById('hwSum').innerHTML = '<b>' + st.length + ' of 6 days</b> ' + (st.length * 20) + ' minutes of ball handling this week' + (st.length === 6 ? '. That is the full 2 hours.' : '');
    };
    hw.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var d = +b.getAttribute('data-d'), i = st.indexOf(d); if (i >= 0) st.splice(i, 1); else st.push(d); try { localStorage.setItem(key, JSON.stringify(st)); } catch (err) { /* private mode */ } hsum(); });
    hsum();
  }

  /* Lightbox for the photo wall */
  var lb = document.getElementById('lb');
  function closeLb() { lb.hidden = true; document.body.classList.remove('lock'); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { var im = lb.querySelector('img'), src = t.querySelector('img'); im.src = t.getAttribute('data-full'); im.alt = src ? src.alt : ''; lb.hidden = false; document.body.classList.add('lock'); return; }
    if (!lb.hidden && e.target.closest('.lb')) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) closeLb(); if (!sheet.hidden) btn.click(); } });

  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) setTimeout(function () { target.scrollIntoView(); }, 0); }
})();

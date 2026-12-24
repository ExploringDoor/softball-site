/* BullDawgs Basketball Club sample site. Plain JS, no build step.
   data.js holds the content, media.js says which pictures exist, this file draws each page. */
(function () {
  'use strict';
  var D = window.BDC, M = window.BDC_MEDIA || {}, C = D.club;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function map(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); }
  function ini(n) { var w = n.replace(/^Coach /, '').split(' '); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function ev(id) { return D.series.events.filter(function (e) { return e.id === id; })[0]; }
  function range(e, long) {
    var a = dt(e.start), b = dt(e.end), m = long ? MONL : MON;
    if (e.start === e.end) return m[a.getMonth()] + ' ' + a.getDate();
    return m[a.getMonth()] + ' ' + a.getDate() + ' and ' + b.getDate();
  }
  function diamond(e) { var a = dt(e.start); return '<span class="dia" aria-hidden="true"><span><i>' + MON[a.getMonth()] + '</i><b>' + a.getDate() + '</b></span></span>'; }
  function eyebrow(t, cls) { return '<p class="eyebrow ' + (cls || '') + '">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, link) {
    return '<div class="sec__head">' + '<div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p class="lede">' + p + '</p>' : '') + '</div>' +
      (link ? '<a class="more" href="' + link[0] + '">' + link[1] + ' <span aria-hidden="true">&rarr;</span></a>' : '') + '</div>';
  }
  function collar() { return '<div class="collar" aria-hidden="true"></div>'; }
  function ph(title, sub, crumb) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">&larr; ' + crumb[1] + '</a></p>' : eyebrow('BullDawgs Basketball Club', 'eyebrow--sky')) +
      '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + collar();
  }
  function pic(m, ratio, cls, zoom) {
    if (!m) return '';
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (m.w + '/' + m.h)) + '"' + (zoom ? ' data-full="' + esc(m.src) + '" data-alt="' + esc(m.alt || '') + '" tabindex="0" role="button" aria-label="Open picture"' : '') + '>' +
      '<img src="' + esc(m.src) + '" alt="' + esc(m.alt || '') + '" loading="lazy" width="' + m.w + '" height="' + m.h + '"' + (m.pos ? ' style="object-position:' + m.pos + '"' : '') + '></div>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function chips(name, opts, multi, pre) {
    return '<div class="chips" role="group" data-chips="' + name + '"' + (multi ? ' data-multi="1"' : '') + '>' + opts.map(function (o) {
      var v = typeof o === 'string' ? o : o[0], l = typeof o === 'string' ? o : o[1];
      return '<button type="button" class="chip" data-v="' + esc(v) + '" aria-pressed="' + (pre === v ? 'true' : 'false') + '">' + l + '</button>';
    }).join('') + '</div>';
  }
  function stepH(n, t) { return '<div class="step__h"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere, and there are no card fields.</p>'; }
  function done(title, lines) {
    return '<div class="done" role="status" tabindex="-1"><p class="done__k">Sample site: nothing was sent</p><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
      '<p class="done__s">On the live site this would go straight to the club, and you would get a confirmation email.</p></div>';
  }
  function cta(h, p, a, b) {
    return '<section class="cta"><div class="wrap"><div><h2>' + h + '</h2><p>' + p + '</p></div><div class="btns"><a class="btn btn--sky" href="' + a[0] + '">' + a[1] + '</a>' + (b ? '<a class="btn btn--line" href="' + b[0] + '">' + b[1] + '</a>' : '') + '</div></div></section>';
  }
  function mark(cls) {
    if (M.logo) return '<img class="' + cls + '" src="' + M.logo + '" alt="BullDawgs Basketball Club" width="' + M.logoW + '" height="' + M.logoH + '">';
    return '<span class="wm ' + cls + '"><b>BullDawgs</b><i>Basketball Club</i></span>';
  }
  var ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/></svg>'
  };

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['tournaments.html', 'Tournaments'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['alumni.html', 'College Players']];
  var MORE = [['programs.html', 'Programs'], ['players.html', 'High School Girls'], ['gyms.html', 'Gyms'], ['about.html', 'About'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="BullDawgs Basketball Club home">' + mark('hd__mark') + '</a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--sky btn--sm hd__cta" href="tryouts.html#signup">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--sky" href="tryouts.html#signup">Tryout sign up <span aria-hidden="true">&rarr;</span></a>' +
      NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">' + esc(C.contact) + ': <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<a class="ft__logo" href="index.html" aria-label="Home">' + mark('ft__mark') + '</a>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.gear + '" target="_blank" rel="noopener">Dawgs Gear</a></div>' +
      '<p class="ft__reach">' + esc(C.contact) + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '</div><p class="ft__note">Sample site built for BullDawgs Basketball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* ---------- Shared blocks ---------- */
  function teamChips(side) {
    return '<div class="tgrid">' + D.teams.filter(function (t) { return t.side === side; }).map(function (t) {
      return '<a class="tcard" href="team.html?id=' + t.id + '"><span class="tcard__g' + (t.grade.length > 4 ? ' tcard__g--long' : '') + '">' + esc(t.grade) + '</span><span class="tcard__n">' + esc(t.name) + '</span><span class="tcard__m">' + t.roster.length + ' players' + (t.level ? ' &middot; ' + t.level : '') + '</span></a>';
    }).join('') + '</div>';
  }
  function eventRow(e) {
    return '<a class="erow" href="tournament.html?id=' + e.id + '">' + diamond(e) + '<span class="erow__b"><b>' + esc(e.name) + '</b><i>' + range(e, true) + ', 2026 &middot; ' + esc(e.sites[0].replace(/, \d courts?$/, '')) + '</i></span><span class="erow__go" aria-hidden="true">&rarr;</span></a>';
  }
  function seriesList() {
    return ['Spring', 'Summer', 'Fall / Winter'].map(function (p) {
      return '<div class="spart"><h3>' + p + '</h3><div class="elist">' + D.series.events.filter(function (e) { return e.part === p; }).map(eventRow).join('') + '</div></div>';
    }).join('');
  }
  function practiceTables() {
    return '<div class="two">' + D.practices.map(function (g) {
      return '<div class="ptab"><h3>' + g.side + '</h3><table class="tbl"><thead><tr><th>Night</th><th>Team</th><th>Time</th></tr></thead><tbody>' + g.rows.map(function (r) {
        return '<tr><td>' + r[0] + '</td><td><b>' + r[1] + '</b>' + (r[3] ? '<span class="tbl__s">' + r[3] + '</span>' : '') + '</td><td>' + r[2] + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }).join('') + '</div><p class="cap">All winter practices are at the City College of San Francisco Wellness Center, 50 Frida Way. Sunday dates are announced by the club. ' + D.season.breakNote + '.</p>';
  }
  function avatar(name, cls) { return '<span class="av ' + (cls || '') + '" aria-hidden="true"><span>' + ini(name) + '</span></span>'; }
  function alumCard(a) {
    return '<li class="acard" data-n="' + esc((a.n + ' ' + a.c).toLowerCase()) + '" data-y="' + (a.y || '') + '" data-o="' + a.o + '" data-r="' + (a.r ? 1 : 0) + '">' + avatar(a.n) + '<span class="acard__b"><b>' + esc(a.n) + '</b><i>' + esc(a.c) + '</i>' +
      (a.r ? '<a class="acard__r" href="' + a.r + '" target="_blank" rel="noopener">On the 2026-27 roster</a>' : '') + '</span>' + (a.y ? '<span class="acard__y">' + a.y + '</span>' : (a.o ? '<span class="acard__y acard__y--o">Original</span>' : '')) + '</li>';
  }
  function aauSteps() {
    return '<ol class="steps"><li>Go to the AAU membership site, aausports.org/membership.</li><li>Choose Athletes (Individual), Join Now.</li><li>Pick the ' + money(C.aauFee) + ' coverage.</li><li>Choose Youth Girls Basketball or Youth Boys Basketball.</li><li>Enter the BullDawgs club code: <b class="code">' + C.aauCode + '</b></li></ol>' +
      '<p class="cap">Membership year: September 1, 2026 to August 31, 2027. Once you use the club code the player shows up on the BullDawgs AAU roster on its own.</p>';
  }

  /* ---------- Pages ---------- */
  var P = {};

  P.home = function () {
    var art = M.hero ? '<div class="hero__pic">' + pic(M.hero, '4/3').replace('loading="lazy"', 'fetchpriority="high"') + '<p class="hero__cap">Sample photo. Your game photos go here.</p></div>' :
      '<div class="hero__art"><div class="crest' + (M.logo ? ' crest--logo' : '') + '"><div class="crest__d"></div>' +
      (M.logo ? '<img class="crest__logo" src="' + M.logo + '" alt="BullDawgs Basketball Club logo" width="' + M.logoW + '" height="' + M.logoH + '" fetchpriority="high">' : '<div class="crest__t"><i>Dawgs Club</i><b>30</b><span>1996 to 2026</span></div>') +
      '</div></div>';
    var recent = D.alumni.filter(function (a) { return a.y === 2026; });
    return '<section class="hero' + (M.hero ? ' hero--photo' : '') + '"><div class="wrap hero__in">' + art +
      '<div class="hero__txt">' + eyebrow('San Francisco &middot; Pacific AAU club since 1996', 'eyebrow--sky') +
      '<h1>BullDawgs <span>Basketball Club</span></h1>' +
      '<p class="hero__p">AAU club basketball for boys and girls, kindergarten through high school. Home floor: City College of San Francisco. Thirty years in, the goal has not changed: skilled, confident players who are ready for varsity and beyond.</p>' +
      '<div class="btns"><a class="btn btn--sky" href="tryouts.html">Winter tryouts</a><a class="btn btn--line" href="tournaments.html">Tournament Series</a></div>' +
      '</div></div></section>' + collar() +

      '<section class="facts"><div class="wrap"><ul>' +
      '<li><b>1996</b><span>Pacific AAU club since</span></li>' +
      '<li><b>30</b><span>years of Dawgs</span></li>' +
      '<li><b>16</b><span>tournament weekends hosted in 2026</span></li>' +
      '<li><b>' + D.alumni.length + '</b><span>names on the club\'s college list</span></li>' +
      '</ul></div></section>' +

      sec('sec--now', '<div class="now"><div class="now__a">' + eyebrow('Right now') + '<h2>Winter season is on</h2><p>November 30 to February 9. Boys 4th to 8th grade and girls 3rd to 8th grade, Monday and Tuesday nights at the City College Wellness Center. ' + D.season.breakNote + '.</p>' +
        '<div class="btns"><a class="btn btn--ink" href="tryouts.html#signup">Ask for an evaluation</a><a class="more" href="schedule.html">Practice times <span aria-hidden="true">&rarr;</span></a></div></div>' +
        '<div class="now__b"><p class="now__k">Coming</p><h3>2027 Tournament Series</h3><p>Sixteen weekends ran in 2026. The club says the 2027 series is on the way.</p><a class="more more--sky" href="tournaments.html#enter">Enter a team <span aria-hidden="true">&rarr;</span></a></div></div>') +

      sec('', head('Find your level', 'Four ways to be a Dawg', 'Teams are picked by grade. Returning players get first consideration, and every team carries 9 to 12 players.', ['programs.html', 'How the programs work']) +
        '<div class="pgrid">' + D.programs.map(function (p, i) { return '<a class="pcard" href="programs.html#' + p.id + '"><span class="pcard__n">0' + (i + 1) + '</span><h3>' + p.name + '</h3><p class="pcard__w">' + p.who + '</p><p>' + p.text.split('. ')[0] + '.</p></a>'; }).join('') + '</div>') +

      sec('sec--tint', head('Teams', 'This winter\'s Dawgs', 'Rosters as the club lists them. Tap a team for its roster and practice nights.', ['teams.html', 'All teams']) +
        '<div class="sidehead"><h3>Girls</h3></div>' + teamChips('Girls') + '<div class="sidehead"><h3>Boys</h3></div>' + teamChips('Boys')) +

      '<section class="sec sec--dark"><div class="wrap">' + head('BullDawgs Tournament Series', 'Sixteen weekends. One standard.', 'Hosted with the AAU in San Francisco, Daly City, Pacifica, Redwood City and around the Peninsula. Official referees, score keepers, trained staff and a gym manager at every site.', ['tournaments.html', 'Full series']) +
        '<div class="hl">' + ['dream-it', 'bay-area-battle', 'pacific-championships', 'bring-it', 'whos-got-next', 'holiday-hoops'].map(function (id) { return eventRow(ev(id)); }).join('') + '</div>' +
        '<div class="btns" style="margin-top:26px"><a class="btn btn--sky" href="tournaments.html#enter">Enter a team</a><a class="btn btn--line" href="tournaments.html#rules">Rules</a></div>' +
        '</div></section>' +

      sec('', head('College Players', 'From City College gyms to college rosters', 'The club keeps a list of every BullDawg who went on to play in college. It is ' + D.alumni.length + ' names long.', ['alumni.html', 'See all ' + D.alumni.length]) +
        '<div class="feat"><div class="feat__c"><span>UConn &middot; 2013</span><b>Gabby Williams</b></div><div class="feat__c"><span>Stanford &middot; 2019</span><b>Haley Jones</b></div></div>' +
        '<p class="minihead">Newest on the list</p><ul class="alist alist--home">' + recent.map(alumCard).join('') + '</ul>') +

      sec('sec--tint', head('Coaches', 'Taught by people who have played it', null, ['coaches.html', 'Meet the coaches']) +
        '<div class="cgrid">' + ['renee-robinson', 'jaisa-gamble', 'junior-paaga'].map(function (id) { var c = D.coaches.filter(function (x) { return x.id === id; })[0];
          return '<a class="ccard" href="coaches.html#' + c.id + '">' + (M.coaches && M.coaches[c.id] ? pic(M.coaches[c.id], '4/5', 'ccard__pic') : avatar(c.name, 'av--lg')) + '<div><p class="ccard__r">' + c.role + '</p><h3>' + c.name + '</h3><ul class="ticks">' + (c.facts || []).map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div></a>'; }).join('') + '</div>') +

      sec('', '<div class="homegym"><div>' + eyebrow('Home floor') + '<h2>City College of San Francisco</h2><p class="lede">Wellness Center, 50 Frida Way. Across from Lick-Wilmerding High School on Ocean Avenue. Three courts, Monday and Tuesday nights.</p><div class="btns"><a class="btn btn--ink" href="' + map(C.home.addr) + '" target="_blank" rel="noopener">Directions</a><a class="more" href="gyms.html">All ' + D.gyms.length + ' gyms <span aria-hidden="true">&rarr;</span></a></div></div>' +
        '<div class="homegym__s"><p class="minihead">Friends of the program</p><ul>' + D.supporters.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>'; }).join('') + '<li><a href="' + C.gear + '" target="_blank" rel="noopener">Dawgs Gear store</a></li></ul></div></div>') +

      cta('Ready to be a Dawg?', 'Register online and a coach will set up an evaluation. Questions go to ' + C.contact + ' at ' + C.phone + '.', ['tryouts.html#signup', 'Tryout sign up'], ['contact.html', 'Contact']);
  };

  P.teams = function () {
    var g = D.teams.filter(function (t) { return t.side === 'Girls'; }), b = D.teams.filter(function (t) { return t.side === 'Boys'; });
    return ph('Teams', 'Winter 2026.27 teams and rosters, as listed on the club\'s Girls Teams and Boys Teams pages.') +
      sec('', '<div class="sidehead"><h3>Girls</h3><span>' + g.length + ' rosters posted</span></div>' + teamChips('Girls') +
        '<div class="sidehead"><h3>Boys</h3><span>' + b.length + ' rosters posted</span></div>' + teamChips('Boys') +
        '<p class="cap">Player names are shown as first name and last initial. The club also plans a High School Girls 17U team in the spring. <a href="players.html">High School Girls</a></p>') +
      sec('sec--tint', head('How teams are built', 'Picked by grade, kept together', 'Returning players get first consideration. Commitment and attendance at practices and tournaments count too.') +
        '<div class="pgrid pgrid--3">' + D.programs.slice(0, 3).map(function (p) { return '<a class="pcard" href="programs.html#' + p.id + '"><h3>' + p.name + '</h3><p class="pcard__w">' + p.who + '</p><p>' + p.text.split('. ')[0] + '.</p></a>'; }).join('') + '</div>') +
      cta('Want a spot?', 'Evaluations run all winter. Sign up and a coach will reach out.', ['tryouts.html#signup', 'Tryout sign up'], ['schedule.html', 'Practice times']);
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0];
    document.title = 'BullDawgs ' + t.side + ' ' + t.name + ' | BullDawgs Basketball Club';
    var photo = M.teams && M.teams[t.id];
    var others = D.teams.filter(function (x) { return x.side === t.side && x.id !== t.id; });
    return ph(t.side + ' ' + t.name, 'Winter 2026.27' + (t.level ? ' &middot; ' + t.level : '') + (t.note ? ' &middot; ' + t.note : ''), ['teams.html', 'All teams']) +
      sec('', '<div class="tlay"><div>' + (photo ? pic(photo, null, 'tphoto', true) : '') +
        '<h2 class="h-sm">Roster</h2><ol class="roster">' + t.roster.map(function (n) { return '<li>' + avatar(n, 'av--sm') + '<span>' + esc(n) + '</span></li>'; }).join('') + '</ol>' +
        '<p class="cap">' + t.roster.length + ' players, from the club\'s ' + t.side + ' Teams page. First name and last initial only. Jersey numbers are not posted.</p></div>' +
        '<aside class="tside"><div class="box"><h3>Practice</h3>' + (t.practice.length ? '<ul class="plain">' + t.practice.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' : '<p>Practice times for this group come from the coach.</p>') +
        '<p class="box__s">City College of San Francisco, Wellness Center<br>50 Frida Way, San Francisco</p><a class="more" href="' + map(C.home.addr) + '" target="_blank" rel="noopener">Directions <span aria-hidden="true">&rarr;</span></a></div>' +
        (t.result ? '<div class="box box--sky"><h3>Last time out</h3><p>' + t.result + '.</p><p class="box__s">Results shown on this site are highlights.</p></div>' : '') +
        '<div class="box"><h3>Tournaments</h3><p>Teams play 5 to 8 local tournaments a season, most of them in the BullDawgs Tournament Series, with 3 to 4 games each.</p><a class="more" href="tournaments.html">Tournament Series <span aria-hidden="true">&rarr;</span></a></div>' +
        '</aside></div>') +
      sec('sec--tint', '<div class="sidehead"><h3>More ' + t.side.toLowerCase() + ' teams</h3></div><div class="tgrid">' + others.map(function (o) { return '<a class="tcard" href="team.html?id=' + o.id + '"><span class="tcard__g' + (o.grade.length > 4 ? ' tcard__g--long' : '') + '">' + esc(o.grade) + '</span><span class="tcard__n">' + esc(o.name) + '</span><span class="tcard__m">' + o.roster.length + ' players</span></a>'; }).join('') + '</div>');
  };

  P.programs = function () {
    return ph('Programs', 'A year round club. Spring and summer, fall, winter. Pick the level that fits and grow from there.') +
      sec('', D.programs.map(function (p, i) {
        return '<article class="prog" id="' + p.id + '"><div class="prog__n">0' + (i + 1) + '</div><div><h2>' + p.name + '</h2><p class="prog__w">' + p.who + '</p><p>' + p.text + '</p>' +
          (p.id === 'national' ? '<a class="more" href="players.html">High School Girls <span aria-hidden="true">&rarr;</span></a>' : '<a class="more" href="register.html?program=' + p.id + '">Register for ' + p.name + ' <span aria-hidden="true">&rarr;</span></a>') + '</div></article>';
      }).join('')) +
      sec('sec--tint', head('The year', 'Three seasons', null) + '<div class="pgrid pgrid--3">' + D.season.seasons.map(function (s) { return '<div class="pcard pcard--flat"><h3>' + s[0] + '</h3><p>' + s[1] + '.</p></div>'; }).join('') + '</div>' +
        '<div class="two" style="margin-top:34px"><div><h3 class="h-sm">What a season looks like</h3><ul class="ticks ticks--dark"><li>At least 3 hours of practice a week, plus team training sessions for ball handling and shooting form</li><li>5 to 8 local tournaments, mostly weekends, 3 to 4 games each</li><li>A projected tournament calendar shared ahead of time</li><li>Optional travel tournaments for teams that are ready, with a full budget shared first</li></ul></div>' +
        '<div><h3 class="h-sm">What the club asks of players</h3><ul class="ticks ticks--dark"><li>Commit to most of the scheduled tournaments</li><li>Be at practice in the weeks before an event</li><li>Tell your coach ahead of time when you cannot make it</li><li>Represent the program with sportsmanship</li></ul></div></div>') +
      sec('sec--dark', '<div class="quote"><p>Tournament play is not only about wins and losses. It is an extension of our training.</p><span>Players are judged on skill under game pressure, defensive effort, basketball IQ, team first play, coachability and character.</span></div>') +
      cta('Start with an evaluation', 'Meet the coaches, run the drills, see the offense and defense. Then try out for an open spot.', ['tryouts.html#signup', 'Tryout sign up'], ['register.html', 'Register']);
  };

  P.players = function () {
    var N = D.national;
    return ph('High School Girls', 'The BullDawgs national team plays an independent circuit built for exposure, in front of college coaches.') +
      sec('', '<div class="two"><div>' + eyebrow('Why play club in high school') + '<h2>Three honest reasons</h2><ul class="big3"><li>I want to play competitive basketball.</li><li>I want to come back stronger for my school team.</li><li>I want to play in college.</li></ul></div>' +
        '<div class="box"><h3>What the club provides</h3><ul class="ticks ticks--dark">' + N.provides.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="box__s">Families cover their own travel and hotels. Team camps and strength and conditioning are part of the schedule.</p>' +
        '<h3 style="margin-top:22px">Where the team has played</h3><ul class="tags">' + N.stops.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--tint', head('Last posted season', '2025 national schedule', N.team + '. This is the most recent high school schedule on the club\'s site.') +
        '<ul class="tl">' + N.y2025.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span>' + (r[2] ? '<i>' + r[2] + '</i>' : '') + '</li>'; }).join('') + '</ul>' +
        '<p class="minihead" style="margin-top:30px">College camps on past BullDawgs calendars</p><ul class="tags">' + N.camps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>') +
      sec('', head('Players board', 'A page for every high school player', 'College coaches get one link per player: position, class, schedule and film. The club has not posted a high school roster this year, so one sample page shows how it works.') +
        '<a class="pboard" href="player.html">' + avatar('Sample Player', 'av--lg') + '<span class="pboard__b"><b>Sample Player ' + smp() + '</b><i>Guard &middot; Class of 2028 &middot; High School Girls National</i></span><span class="erow__go" aria-hidden="true">&rarr;</span></a>') +
      sec('sec--dark', head('Getting recruited', 'Five things the club tells its players') + '<ol class="tips">' + N.tips.map(function (t) { return '<li><h3>' + t[0] + '</h3><p>' + t[1] + '</p></li>'; }).join('') + '</ol>') +
      cta(D.alumni.length + ' Dawgs have gone on to college', 'See where they went.', ['alumni.html', 'College players'], ['contact.html', 'Ask about the team']);
  };

  P.player = function () {
    var s = D.samplePlayer;
    return ph(s.name + ' ' + smp('Sample page'), 'This is not a real player. It shows what a BullDawgs high school player page gives a college coach.', ['players.html', 'High School Girls']) +
      sec('', '<div class="tlay"><div><div class="pl"><div class="pl__av">' + avatar('Sample Player', 'av--xl') + '</div><div><h2>' + s.name + '</h2><p class="prog__w">' + s.pos + ' &middot; ' + s.klass + '</p><p>' + s.team + '</p></div></div>' +
        '<h3 class="h-sm">About ' + smp() + '</h3><p>A short note written with the player and her coach: what she does well, what she is working on, what kind of program she is looking for.</p>' +
        '<h3 class="h-sm">Where to watch ' + smp() + '</h3><ul class="tl"><li><b>April</b><span>Elite is Earned</span><i>NCAA viewing</i></li><li><b>May</b><span>AAU Conference Championships, Bay Area</span></li><li><b>July</b><span>Tournament of Champions</span><i>NCAA viewing</i></li></ul>' +
        '<h3 class="h-sm">Film</h3><p>Links to game film and highlights go here. Nothing plays on its own.</p></div>' +
        '<aside class="tside"><div class="box"><h3>At a glance ' + smp() + '</h3><dl class="dl"><dt>Position</dt><dd>Guard</dd><dt>Class</dt><dd>2028</dd><dt>Team</dt><dd>BullDawgs 17U</dd><dt>Coach contact</dt><dd>Through the club</dd></dl></div>' +
        '<div class="box box--sky"><h3>College coaches</h3><p>Ask about any BullDawgs player through the club.</p><a class="more" href="contact.html">Contact the club <span aria-hidden="true">&rarr;</span></a></div>' +
        '<div class="box"><h3>Privacy</h3><p>No address, phone, email, school or grades on a player page. Coaches go through the club.</p></div></aside></div>');
  };

  P.alumni = function () {
    var years = [2026, 2025, 2024, 2023, 2021, 2020];
    return ph('College Players', 'Every BullDawg who went on to play in college, from the club\'s own list. ' + D.alumni.length + ' names and counting.') +
      sec('', '<div class="feat"><div class="feat__c"><span>UConn &middot; 2013</span><b>Gabby Williams</b></div><div class="feat__c"><span>Stanford &middot; 2019</span><b>Haley Jones</b></div><div class="feat__c feat__c--line"><span>Where it started</span><b>The original first all girls team</b><a class="more more--sky" href="#" data-filter="o">See the ' + D.alumni.filter(function (a) { return a.o; }).length + ' originals <span aria-hidden="true">&rarr;</span></a></div></div>' +
        '<div class="afilter"><div class="fld fld--search"><label for="aq">Search a name or a college</label><input id="aq" type="search" placeholder="Try Chapman or Jones" autocomplete="off"></div>' +
        '<div class="chips" id="ay"><button type="button" class="chip" data-y="" aria-pressed="true">All</button>' + years.map(function (y) { return '<button type="button" class="chip" data-y="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '<button type="button" class="chip" data-y="r" aria-pressed="false">Playing now</button><button type="button" class="chip" data-y="o" aria-pressed="false">Original team</button></div></div>' +
        '<p class="cap" id="acount" aria-live="polite"></p><ul class="alist" id="alist">' + D.alumni.map(alumCard).join('') + '</ul>' +
        '<p class="cap">Names, colleges and years are from the club\'s College Players page. Years are shown where the club prints one. A roster link means the name was found on that college\'s official 2026-27 women\'s basketball roster on December 24, 2026.</p>') +
      cta('Next name on the list?', 'The High School Girls National team plays in front of college coaches every spring and summer.', ['players.html', 'High School Girls'], ['tryouts.html', 'Tryouts']);
  };

  P.schedule = function () {
    var W = D.weekend;
    return ph('Schedule and Results', 'Winter season: November 30, 2026 to February 9, 2027.') +
      sec('', head('This winter', 'Practice nights', null) + practiceTables()) +
      sec('sec--tint', head('Last weekend out', W.title, 'Game times as the club posted them on its Weekend Schedule page.') +
        '<div class="two two--wide"><table class="tbl"><thead><tr><th>Time</th><th>Team</th><th>Opponent</th></tr></thead><tbody>' + W.games.map(function (g) { return '<tr><td>' + g[1] + '<span class="tbl__s">' + g[2] + '</span></td><td><b>' + g[0] + '</b></td><td>' + g[3] + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<div class="box box--sky"><h3>Records posted</h3><ul class="marks">' + W.marks.map(function (m) { return '<li><b>' + m[1] + '</b><span>' + m[0] + '</span></li>'; }).join('') + '</ul><p class="box__s">Team records as the club posted them with this schedule. Results shown on this site are highlights.</p></div></div>') +
      '<section class="sec sec--dark"><div class="wrap">' + head('2026 Tournament Series', 'Sixteen weekends hosted this year', 'BullDawgs teams play most of their games in the club\'s own series. 2027 dates are coming.', ['tournaments.html', 'Series page']) + '<div class="sgrid">' + seriesList() + '</div></div></section>' +
      sec('', head('The year', 'Three seasons') + '<div class="pgrid pgrid--3">' + D.season.seasons.map(function (s) { return '<div class="pcard pcard--flat"><h3>' + s[0] + '</h3><p>' + s[1] + '.</p></div>'; }).join('') + '</div>');
  };

  P.tryouts = function () {
    return ph('Winter Tryouts', 'Boys 4th to 8th grade. Girls 3rd to 8th grade. Register, get evaluated, then try out for an open spot.') +
      sec('', '<div class="two"><div>' + eyebrow('How it works') + '<h2>Three steps</h2><ol class="tips tips--light"><li><h3>Register</h3><p>Sign up online so the coaches know you are coming. Share it with friends who want to play AAU.</p></li><li><h3>Evaluation</h3><p>You will be contacted for an evaluation. Players and parents meet the coaches, run practice drills and see the basic offensive and defensive sets.</p></li><li><h3>Tryouts</h3><p>After evaluations, all players, current and new, compete for the open spots. Players who came to an evaluation already know how things run.</p></li></ol></div>' +
        '<div><div class="box"><h3>What coaches look at</h3><ul class="tags">' + D.evaluate.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="box__s">Players who are not picked are encouraged to keep working and try out again.</p></div>' +
        '<div class="box box--sky" style="margin-top:16px"><h3>Before you step on the floor</h3><p>Every player needs a current AAU membership. It costs ' + money(C.aauFee) + ' for the year.</p><a class="more" href="register.html#aau">How to join AAU <span aria-hidden="true">&rarr;</span></a></div></div></div>') +
      sec('sec--tint', head('Where and when', 'Winter practice nights', 'November 30 to February 9.') + practiceTables()) +
      '<section class="sec sec--dark" id="signup"><div class="wrap wrap--form">' + head('Tryout sign up', 'Tell the coaches you are coming') +
        '<form class="form" id="tryForm" novalidate>' +
        '<div class="step">' + stepH(1, 'Boys or girls') + chips('side', ['Girls', 'Boys']) + '</div>' +
        '<div class="step">' + stepH(2, 'Grade this winter') + '<div id="gradeBox"><p class="hint">Pick boys or girls first.</p></div><p class="slot" id="slot" hidden></p></div>' +
        '<div class="step">' + stepH(3, 'Player') + '<div class="row2">' + field('pf', 'Player first name', 'text', 'autocomplete="off" required') + field('pl', 'Player last name', 'text', 'autocomplete="off" required') + '</div>' +
        '<p class="lab">Experience</p>' + chips('exp', ['CYO', 'Park and Rec', 'Asian League', 'AAU club'], true) + '<p class="lab">Positions played</p>' + chips('pos', ['Point Guard', 'Guard', 'Small Forward', 'Forward', 'Center'], true) + '</div>' +
        '<div class="step">' + stepH(4, 'Parent or guardian') + '<div class="row2">' + field('gn', 'Name', 'text', 'autocomplete="name" required') + field('gp', 'Cell phone', 'tel', 'autocomplete="tel" inputmode="tel" required') + '</div>' + field('ge', 'Email', 'email', 'autocomplete="email" required') + '</div>' +
        '<p class="err" id="tryErr" hidden></p><button class="btn btn--sky btn--full" type="submit">Send sign up</button>' + formNote() + '</form></div></section>';
  };

  P.register = function () {
    var pre = qs('program');
    return ph('Register', 'Winter 2026.27 player registration.') +
      '<section class="sec sec--dark"><div class="wrap wrap--form"><form class="form" id="regForm" novalidate>' +
        '<div class="step">' + stepH(1, 'Program') + chips('program', D.programs.slice(0, 3).map(function (p) { return [p.id, p.name + '<small>' + p.who + '</small>']; }), false, pre) + '</div>' +
        '<div class="step">' + stepH(2, 'Boys or girls, and grade') + chips('side', ['Girls', 'Boys']) + '<div id="gradeBox" style="margin-top:12px"><p class="hint">Pick boys or girls first.</p></div></div>' +
        '<div class="step">' + stepH(3, 'Player') + '<div class="row2">' + field('pf', 'Player first name', 'text', 'required') + field('pl', 'Player last name', 'text', 'required') + '</div>' + field('bd', 'Birth date', 'date', 'required') + '</div>' +
        '<div class="step">' + stepH(4, 'Parent or guardian') + '<div class="row2">' + field('gn', 'Name', 'text', 'autocomplete="name" required') + field('gp', 'Cell phone', 'tel', 'inputmode="tel" required') + '</div>' + field('ge', 'Email', 'email', 'required') +
        '<label class="check"><input type="checkbox" id="aauok"><span>My player has a current AAU membership under the BullDawgs club code.</span></label></div>' +
        '<div class="sum" id="regSum"><div><span>Season fee</span><b>Set by the club</b></div><div><span>AAU membership, paid to AAU</span><b>' + money(C.aauFee) + '</b></div><p>The club posts its girls and boys program cost sheets each season. This sample does not make up a number, and it takes no payment.</p></div>' +
        '<p class="err" id="regErr" hidden></p><button class="btn btn--sky btn--full" type="submit">Send registration</button>' + formNote() + '</form></div></section>' +
      sec('', head('AAU membership', money(C.aauFee) + ' for the year, and required', 'AAU insurance is secondary coverage for practices and games. Every BullDawgs player needs it before taking the floor.') + aauSteps() +
        '<a class="btn btn--ink" href="https://aausports.org/membership/" target="_blank" rel="noopener">Open the AAU membership site</a>', 'aau');
  };

  P.tournaments = function () {
    var S = D.series;
    return ph('BullDawgs Tournament Series', 'Hosted with the Amateur Athletic Union in San Francisco, Daly City, Pacifica, Redwood City and around the Peninsula.') +
      sec('', '<div class="two"><div>' + eyebrow('Why teams come back') + '<h2>Every tournament should be an enjoyable experience</h2><p class="lede">Divisions that give everyone competitive games, the best gyms the club can get, and trained staff at every site.</p><ul class="ticks ticks--dark">' + S.includes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<div class="price"><p class="price__k">2026 team entry</p><p class="price__n">' + money(S.price) + '<span>per team</span></p><p class="price__n price__n--b">' + money(S.multi) + '<span>per team at most events, for clubs with ' + S.multiFrom + ' or more teams and no schedule requests</span></p><p class="box__s">' + S.admission + ' ' + S.doors + ' Entry is paid 5 to 10 days ahead, by PayPal or Venmo. Unpaid teams are replaced from the wait list.</p><a class="btn btn--ink" href="#enter">Enter a team</a></div></div>') +
      '<section class="sec sec--dark"><div class="wrap">' + head('2026 series', 'Sixteen weekends', 'Tap a tournament for divisions, gyms and details. 2027 dates are not posted yet.') + '<div class="sgrid">' + seriesList() + '</div>' +
        (M.series && M.series.length ? '<div class="posters">' + M.series.map(function (g) { return pic(g, null, 'poster', true); }).join('') + '</div><p class="cap cap--dark">The club\'s own 2026 season schedules. Tap to open.</p>' : '') + '</div></section>' +
      '<section class="sec sec--tint" id="enter"><div class="wrap wrap--form">' + head('Team entry', 'Enter a team', 'Pick your weekends, add your teams and watch the total. This sample uses the 2026 calendar and 2026 prices.') +
        '<form class="form form--light" id="entForm" novalidate>' +
        '<div class="step">' + stepH(1, 'Pick your tournaments') + '<div class="echips" data-chips="events" data-multi="1">' + S.events.map(function (e) { return '<button type="button" class="echip" data-v="' + e.id + '" aria-pressed="false"><b>' + esc(e.name) + '</b><i>' + range(e) + '</i></button>'; }).join('') + '</div></div>' +
        '<div class="step">' + stepH(2, 'Your teams') + '<div id="teamRows"></div><button type="button" class="btn btn--line-ink btn--sm" id="addTeam">Add another team</button>' +
        '<label class="check check--light"><input type="checkbox" id="noreq"><span>No schedule requests. Needed for the ' + money(S.multi) + ' multi team rate, where an event offers it.</span></label></div>' +
        '<div class="step">' + stepH(3, 'Coach and contact') + '<div class="row2">' + field('club', 'Club or school name', 'text', 'required') + field('city', 'City', 'text', 'required') + '</div><div class="row2">' + field('coach', 'Coach name', 'text', 'required') + field('cell', 'Cell phone', 'tel', 'inputmode="tel" required') + '</div>' + field('mail', 'Email', 'email', 'required') + '</div>' +
        '<div class="tbar" id="entBar" aria-live="polite"></div><div class="total" id="entTotal"></div>' +
        '<p class="err" id="entErr" hidden></p><button class="btn btn--ink btn--full" type="submit">Send team entry</button>' + formNote().replace('form__note', 'form__note form__note--light') + '</form></div></section>' +
      sec('', head('Series rules', 'How the games are played', 'High school rules apply, with a few series rules on top. Unsportsmanlike conduct is not tolerated.') +
        '<dl class="rules">' + S.rules.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<div class="two" style="margin-top:30px"><div class="box"><h3>Formats</h3><ul class="plain"><li>3 to 5 teams: round robin</li><li>6 teams: pool play</li><li>8 teams: bracket</li></ul><p class="box__s">Two games Saturday and one Sunday, one and two, or three on Saturday.</p></div>' +
        '<div class="box"><h3>Check in</h3><ul class="plain"><li>Coaches sign in 1 hour before the first game</li><li>Rosters are turned in before the first game</li><li>Players carry a school ID to confirm grade if asked</li><li>Coaching 2 teams is the maximum</li></ul></div></div>', 'rules') +
      cta('Questions about an event?', C.contact + ', Tournament Director: ' + C.phone, ['mailto:' + C.email, 'Email ' + C.contact.split(' ')[0]], ['gyms.html', 'Gym addresses']);
  };

  P.tournament = function () {
    var e = ev(qs('id')) || D.series.events[0], S = D.series, i = S.events.indexOf(e), nx = S.events[(i + 1) % S.events.length], f = M.flyers && M.flyers[e.id];
    document.title = e.name + ' | BullDawgs Tournament Series';
    var a = dt(e.start);
    return ph(esc(e.name), range(e, true) + ', 2026 &middot; ' + (e.start === e.end ? 'Saturday' : 'Saturday and Sunday'), ['tournaments.html', 'Tournament Series']) +
      sec('', '<div class="tlay"><div>' + '<dl class="dl dl--big"><dt>Divisions</dt><dd>' + esc(e.div) + '</dd><dt>Gyms</dt><dd><ul class="plain">' + e.sites.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></dd>' +
        '<dt>Entry</dt><dd>' + (e.flat ? money(e.flat) + ' per team' : money(S.price) + ' per team' + (e.noMulti ? '' : '. ' + money(S.multi) + ' per team for clubs with ' + (e.multiFrom || S.multiFrom) + ' or more teams and no schedule requests') + (e.priceNote ? '. ' + e.priceNote : '')) + '</dd>' +
        (e.dir ? '<dt>Tournament Director</dt><dd>' + e.dir + '</dd>' : '') + '<dt>Game day</dt><dd>' + S.doors + ' ' + S.admission + '</dd></dl>' +
        (e.note ? '<p class="notebar">' + e.note + '</p>' : '') +
        '<p class="cap">' + (dt(e.end) < new Date() ? 'This weekend has been played. ' : '') + 'Details are from the club\'s 2026 page for this event. 2027 dates are not posted yet.</p>' +
        '<div class="btns"><a class="btn btn--ink" href="tournaments.html#enter">Enter a team</a>' + (e.link ? '<a class="btn btn--line-ink" href="' + e.link + '" target="_blank" rel="noopener">Schedule on Exposure</a>' : '') + '<a class="more" href="tournaments.html#rules">Rules <span aria-hidden="true">&rarr;</span></a></div></div>' +
        '<aside class="tside">' + (f ? pic(f, null, 'poster', true) + '<p class="cap">The club\'s poster for this event. Tap to open.</p>' : '<div class="datecard">' + '<i>' + MONL[a.getMonth()] + '</i><b>' + a.getDate() + (e.start !== e.end ? '<span>+' + dt(e.end).getDate() + '</span>' : '') + '</b><em>2026</em></div>') +
        '<div class="box"><h3>Included</h3><ul class="ticks ticks--dark">' + S.includes.slice(0, 5).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></aside></div>') +
      sec('sec--tint', '<div class="sidehead"><h3>Next in the series</h3></div><div class="elist elist--light">' + eventRow(nx) + '</div>');
  };

  P.gyms = function () {
    return ph('Gyms', 'Practice and tournament sites the club lists, from San Francisco down the Peninsula.') +
      sec('', '<ul class="glist">' + D.gyms.map(function (g) {
        return '<li class="gcard' + (g.home ? ' gcard--home' : '') + '">' + (g.home ? '<span class="gcard__k">Home floor</span>' : '') + '<h3>' + esc(g.name) + '</h3><p>' + esc(g.addr) + '</p>' + (g.note ? '<p class="box__s">' + g.note + '</p>' : '') + '<a class="more" href="' + map(g.name + ', ' + g.addr) + '" target="_blank" rel="noopener">Directions <span aria-hidden="true">&rarr;</span></a></li>';
      }).join('') + '</ul><p class="cap">Addresses are from the club\'s Practice Schedule and Coaches Information pages. Check your schedule for the court.</p>') +
      cta('Game day', D.series.doors + ' ' + D.series.admission, ['tournaments.html', 'Tournament Series'], ['schedule.html', 'Schedule']);
  };

  P.coaches = function () {
    var withBio = D.coaches.filter(function (c) { return c.bio.length; }), rest = D.coaches.filter(function (c) { return !c.bio.length; });
    return ph('Coaches', 'Players, trainers and high school coaches who know the Bay Area game.') +
      sec('', withBio.map(function (c) {
        var m = M.coaches && M.coaches[c.id];
        return '<article class="coach" id="' + c.id + '">' + (m ? pic(m, '4/5', 'coach__pic') : avatar(c.name, 'av--xl')) + '<div><p class="ccard__r">' + c.role + '</p><h2>' + c.name + '</h2>' + c.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + (c.facts ? '<ul class="tags">' + c.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' : '') + '</div></article>';
      }).join('')) +
      sec('sec--tint', '<div class="sidehead"><h3>Also on the bench</h3></div><ul class="bench">' + rest.map(function (c) { return '<li>' + avatar(c.name) + '<span><b>' + c.name + '</b><i>' + c.role + '</i></span></li>'; }).join('') + '</ul><p class="cap">Coach names as listed on the club\'s Coaches page.</p>') +
      cta('Want to learn from this staff?', 'Evaluations run through the winter season.', ['tryouts.html#signup', 'Tryout sign up'], ['programs.html', 'Programs']);
  };

  P.about = function () {
    return ph('About the BullDawgs', 'A year round program for Bay Area and Peninsula kids. Pacific AAU club since 1996.') +
      sec('', '<div class="two"><div><h2>What the club is for</h2><p class="lede">Helping young athletes improve their basketball skills, get real competitive experience and grow as people, on and off the court.</p><p>Academics are expected. Personal growth is encouraged. Fundamentals get mastered. Through basketball the club builds self esteem, recognizes dedication and teaches skills that last past the final horn.</p><p>BullDawgs is affiliated with the Amateur Athletic Union. Unlike recreational leagues, BullDawgs teams play full high school rules, with no limits on pressing or fast breaks.</p></div>' +
        '<div>' + (M.badge30 ? '<img class="badge30" src="' + M.badge30 + '" alt="Dawgs Club 30 years, 1996 to 2026" width="322" height="322" loading="lazy">' : '<div class="crest crest--sm" aria-hidden="true"><div class="crest__d"></div><div class="crest__t"><i>Dawgs Club</i><b>30</b><span>1996 to 2026</span></div></div>') + '</div></div>') +
      sec('sec--dark', '<div class="quote"><p>Players, make sure you are getting better and not just getting tired.</p><span>The club\'s promise on its Program Information page: every player learns, every player is challenged, and nobody just goes through the motions.</span></div>') +
      sec('', head('By the numbers', 'Thirty years in') + '<ul class="nums"><li><b>1996</b><span>Pacific AAU club since</span></li><li><b>16</b><span>tournament weekends hosted in 2026</span></li><li><b>' + D.gyms.length + '</b><span>gyms on the club\'s list</span></li><li><b>' + D.alumni.length + '</b><span>names on the college list</span></li><li><b>9 to 12</b><span>players on every team</span></li><li><b>3 hours</b><span>of practice a week, at least</span></li></ul>') +
      sec('sec--tint', head('Friends of the program', 'Supporters') + '<ul class="tags tags--lg">' + D.supporters.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>'; }).join('') + '<li><a href="' + C.gear + '" target="_blank" rel="noopener">Dawgs Gear store</a></li></ul>') +
      cta('Come see a practice', 'Monday and Tuesday nights at City College of San Francisco.', ['tryouts.html', 'Winter tryouts'], ['coaches.html', 'Coaches']);
  };

  P.photos = function () {
    var g = (M.gallery || []);
    return ph('Photos', g.length ? 'Sample photos showing how the wall looks. The club\'s own pictures replace these. Tap to open.' : 'The photo wall.') +
      sec('', g.length ? '<div class="gal">' + g.map(function (x) { return '<figure>' + pic(x, null, '', true) + (x.cap ? '<figcaption>' + esc(x.cap) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' :
        '<div class="empty"><div class="crest crest--sm" aria-hidden="true"><div class="crest__d"></div><div class="crest__t"><i>Dawgs Club</i><b>30</b><span>1996 to 2026</span></div></div><h2>Game photos go here</h2><p>Team pictures, tournament weekends and thirty years of Dawgs. This sample was built without the club\'s photo library, so the wall is waiting for the real thing.</p></div>') +
      cta('Got a great shot?', 'Parents and coaches can send photos to the club.', ['contact.html', 'Contact'], null);
  };

  P.news = function () {
    return ph('News', 'What is happening around the club.') +
      sec('', '<div class="nlist">' + D.news.map(function (n) { return '<article class="ncard" id="' + n.id + '"><p class="ncard__t">' + n.tag + '</p><h2>' + n.title + '</h2><p>' + n.text + '</p><a class="more" href="' + n.link[0] + '">' + n.link[1] + ' <span aria-hidden="true">&rarr;</span></a></article>'; }).join('') + '</div><p class="cap">Every item here is taken from the club\'s own pages.</p>');
  };

  P.contact = function () {
    return ph('Contact', 'One name, one number, the way the club has always done it.') +
      sec('', '<div class="two"><div><div class="reach"><p class="ccard__r">Club and tournament contact</p><h2>' + C.contact + '</h2>' +
        '<a class="reach__a" href="' + tel(C.phone) + '">' + ICON.phone + '<span>' + C.phone + '</span></a><a class="reach__a" href="mailto:' + C.email + '">' + ICON.mail + '<span>' + C.email + '</span></a>' +
        '<a class="reach__a" href="' + map(C.home.addr) + '" target="_blank" rel="noopener">' + ICON.pin + '<span>' + C.home.name + '<br>' + C.home.addr + '</span></a></div>' +
        '<ul class="tags tags--lg" style="margin-top:22px"><li><a href="tryouts.html#signup">Tryout sign up</a></li><li><a href="tournaments.html#enter">Enter a team</a></li><li><a href="' + C.gear + '" target="_blank" rel="noopener">Dawgs Gear</a></li></ul></div>' +
        '<form class="form form--light form--card" id="conForm" novalidate><h3 class="h-sm" style="margin-top:0">Send a note</h3>' + field('cn', 'Your name', 'text', 'autocomplete="name" required') + field('ce', 'Email', 'email', 'autocomplete="email" required') + select('ct', 'About', ['Tryouts and evaluations', 'Tournament Series', 'High School Girls', 'Something else']) +
        '<div class="fld"><label for="cm">Message</label><textarea id="cm" rows="4" required></textarea></div><p class="err" id="conErr" hidden></p><button class="btn btn--ink btn--full" type="submit">Send</button>' + formNote().replace('form__note', 'form__note form__note--light') + '</form></div>');
  };

  /* ---------- Draw ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] ? P[page]() : '') + '</main>' + footer();

  /* Menu */
  var btn = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  btn.addEventListener('click', function () {
    var open = sheet.hidden; sheet.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.classList.toggle('noscroll', open);
  });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) { sheet.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('noscroll'); } });

  /* Chips */
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-chips] .chip, [data-chips] .echip'); if (!c) return;
    var g = c.closest('[data-chips]');
    if (g.getAttribute('data-multi')) c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    else Array.prototype.forEach.call(g.children, function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
    g.dispatchEvent(new CustomEvent('pick', { bubbles: true }));
  });
  function picked(form, name) { return Array.prototype.map.call(form.querySelectorAll('[data-chips="' + name + '"] [aria-pressed="true"]'), function (x) { return x.getAttribute('data-v'); }); }
  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function fail(el, msg) { el.textContent = msg; el.hidden = false; el.scrollIntoView({ block: 'center' }); }
  function finish(form, html) { form.outerHTML = html; var d = document.querySelector('.done'); d.focus(); d.scrollIntoView({ block: 'center' }); }
  function needs(ids) { for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (!el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value))) return el; } return null; }
  var GRADES = { Girls: ['3rd', '4th', '5th', '6th', '7th', '8th'], Boys: ['4th', '5th', '6th', '7th', '8th'] };
  var SLOT = { Girls: { '3rd': 'Monday and Tuesday, 6:00 to 7:30 pm', '4th': 'Monday and Tuesday, 6:00 to 7:30 pm', '5th': 'Tuesday, 6:00 to 7:30 pm', '6th': 'Tuesday, 7:30 to 9:00 pm', '7th': 'Tuesday, 7:30 to 9:00 pm', '8th': 'Tuesday, 7:30 to 9:00 pm' },
    Boys: { '4th': 'Monday, 6:00 to 7:30 pm', '5th': 'Monday, 6:00 to 7:30 pm', '6th': 'Monday, 6:00 to 7:30 pm', '7th': 'Monday and Tuesday, 7:30 to 9:00 pm', '8th': 'Monday and Tuesday, 7:30 to 9:00 pm' } };
  function gradeLogic(form, academy) {
    var box = form.querySelector('#gradeBox'), slot = form.querySelector('#slot');
    form.addEventListener('pick', function (e) {
      var n = e.target.getAttribute('data-chips');
      if (n === 'side' || n === 'program') {
        var s = picked(form, 'side')[0]; if (!s) return;
        var gr = GRADES[s].slice(); if (academy && picked(form, 'program')[0] === 'academy') gr = ['K', '1st', '2nd', '3rd'];
        box.innerHTML = chips('grade', gr); if (slot) slot.hidden = true;
      }
      if (n === 'grade' && slot) { var sd = picked(form, 'side')[0], g = picked(form, 'grade')[0]; slot.innerHTML = '<b>' + sd + ' ' + g + ' grade practice:</b> ' + SLOT[sd][g] + ', City College of San Francisco'; slot.hidden = false; }
    });
  }

  var tf = document.getElementById('tryForm');
  if (tf) {
    gradeLogic(tf);
    tf.addEventListener('submit', function (e) {
      e.preventDefault(); var err = document.getElementById('tryErr'), s = picked(tf, 'side')[0], g = picked(tf, 'grade')[0];
      if (!s || !g) return fail(err, 'Pick boys or girls and a grade.');
      if (needs(['pf', 'pl', 'gn', 'gp', 'ge'])) return fail(err, 'Please fill in the player and parent details with a working email.');
      finish(tf, done('Thanks, ' + esc(val('gn').split(' ')[0]) + '. ' + esc(val('pf')) + ' is on the list.', ['<b>' + s + ' ' + g + ' grade</b> &middot; ' + SLOT[s][g] + ' at City College of San Francisco.', 'A coach would reach out to set up an evaluation.']));
    });
  }
  var rf = document.getElementById('regForm');
  if (rf) {
    gradeLogic(rf, true);
    rf.addEventListener('submit', function (e) {
      e.preventDefault(); var err = document.getElementById('regErr'), p = picked(rf, 'program')[0], s = picked(rf, 'side')[0], g = picked(rf, 'grade')[0];
      if (!p || !s || !g) return fail(err, 'Pick a program, boys or girls, and a grade.');
      if (needs(['pf', 'pl', 'bd', 'gn', 'gp', 'ge'])) return fail(err, 'Please fill in the player and parent details with a working email.');
      var pn = D.programs.filter(function (x) { return x.id === p; })[0].name;
      finish(rf, done(esc(val('pf')) + ' is registered for ' + pn + '.', ['<b>' + s + ', ' + g + (g === 'K' ? '' : ' grade') + '</b> &middot; Winter 2026.27', document.getElementById('aauok').checked ? 'AAU membership: marked as done.' : 'Next step: the ' + money(C.aauFee) + ' AAU membership with club code ' + C.aauCode + '.']));
    });
  }

  /* Team entry with running total */
  var ef = document.getElementById('entForm');
  if (ef) {
    var rows = document.getElementById('teamRows'), tot = document.getElementById('entTotal'), S = D.series, n = 0;
    var GR = ['2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', 'JV', 'Varsity'], LV = ['Level 1, club competitive', 'Level 2, club mid level', 'Level 3, school or rec'];
    var addRow = function () {
      n++; var d = document.createElement('div'); d.className = 'trow';
      d.innerHTML = '<p class="trow__n">Team ' + n + '</p><div class="row3">' + select('tg' + n, 'Boys or girls', ['Girls', 'Boys']) + select('tgr' + n, 'Grade', GR) + select('tl' + n, 'Level', LV) + '</div>' + (n > 1 ? '<button type="button" class="trow__x" aria-label="Remove team ' + n + '">Remove</button>' : '');
      rows.appendChild(d); calc();
    };
    var calc = function () {
      var evs = picked(ef, 'events').map(ev), teams = rows.children.length, noreq = document.getElementById('noreq').checked, sum = 0, multi = false;
      var rate = function (e) { if (e.flat) return e.flat; if (!e.noMulti && noreq && teams >= (e.multiFrom || S.multiFrom)) { multi = true; return S.multi; } return S.price; };
      var lines = evs.map(function (e) { var each = rate(e), sub = each * teams; sum += sub; return '<li><span>' + esc(e.name) + '<i>' + range(e) + ' &middot; ' + teams + (teams > 1 ? ' teams' : ' team') + ' at ' + money(each) + '</i></span><b>' + money(sub) + '</b></li>'; });
      tot.innerHTML = '<ul>' + (lines.join('') || '<li class="total__e">Pick a tournament to see your total.</li>') + '</ul>';
      document.getElementById('entBar').innerHTML = '<span>Total<i>' + evs.length + (evs.length === 1 ? ' tournament' : ' tournaments') + ' &middot; ' + teams + (teams > 1 ? ' teams' : ' team') + (multi ? ' &middot; multi team rate applied where offered' : (teams >= S.multiFrom && !noreq ? ' &middot; check no schedule requests for $' + S.multi : '')) + '</i></span><b>' + money(sum) + '</b>';
      return { evs: evs, teams: teams, sum: sum };
    };
    document.getElementById('addTeam').addEventListener('click', addRow);
    rows.addEventListener('click', function (e) { var x = e.target.closest('.trow__x'); if (x) { x.parentNode.remove(); Array.prototype.forEach.call(rows.children, function (r, i) { r.querySelector('.trow__n').textContent = 'Team ' + (i + 1); }); calc(); } });
    ef.addEventListener('pick', calc); document.getElementById('noreq').addEventListener('change', calc);
    addRow();
    ef.addEventListener('submit', function (e) {
      e.preventDefault(); var err = document.getElementById('entErr'), r = calc();
      if (!r.evs.length) return fail(err, 'Pick at least one tournament.');
      if (needs(['club', 'city', 'coach', 'cell', 'mail'])) return fail(err, 'Please fill in the coach and contact details with a working email.');
      finish(ef, done(esc(val('club')) + ' is entered.', ['<b>' + r.teams + (r.teams > 1 ? ' teams' : ' team') + '</b> in ' + r.evs.map(function (x) { return esc(x.name); }).join(', ') + '.', 'Total: <b>' + money(r.sum) + '</b>. Entry would be confirmed once payment arrives.']));
    });
  }
  var cf = document.getElementById('conForm');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault(); if (needs(['cn', 'ce', 'cm'])) return fail(document.getElementById('conErr'), 'Please add your name, a working email and a message.');
    finish(cf, done('Thanks, ' + esc(val('cn').split(' ')[0]) + '.', ['Your note would go to ' + C.contact + '.']));
  });

  /* Alumni filter */
  var al = document.getElementById('alist');
  if (al) {
    var q = document.getElementById('aq'), ay = document.getElementById('ay'), cnt = document.getElementById('acount'), yr = '';
    var run = function () {
      var s = q.value.trim().toLowerCase(), shown = 0;
      Array.prototype.forEach.call(al.children, function (li) {
        var ok = (!s || li.getAttribute('data-n').indexOf(s) > -1) && (!yr || (yr === 'o' ? li.getAttribute('data-o') === '1' : yr === 'r' ? li.getAttribute('data-r') === '1' : li.getAttribute('data-y') === yr));
        li.hidden = !ok; if (ok) shown++;
      });
      cnt.textContent = shown === al.children.length ? 'Showing all ' + shown + ' players.' : 'Showing ' + shown + ' of ' + al.children.length + ' players.';
    };
    var setY = function (v) { yr = v; Array.prototype.forEach.call(ay.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-y') === v ? 'true' : 'false'); }); run(); };
    q.addEventListener('input', run);
    ay.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) setY(b.getAttribute('data-y')); });
    document.addEventListener('click', function (e) { var f = e.target.closest('[data-filter]'); if (f) { e.preventDefault(); setY(f.getAttribute('data-filter')); document.querySelector('.afilter').scrollIntoView(); } });
    run();
  }

  /* Lightbox */
  var lb;
  function openLb(src, alt) {
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Picture');
      lb.innerHTML = '<button class="lb__x" aria-label="Close">Close</button><img alt="">';
      document.body.appendChild(lb);
      lb.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') closeLb(); });
    }
    var im = lb.querySelector('img'); im.src = src; im.alt = alt || ''; lb.classList.add('is-open'); document.body.classList.add('noscroll'); lb.querySelector('.lb__x').focus();
  }
  function closeLb() { if (lb) { lb.classList.remove('is-open'); document.body.classList.remove('noscroll'); } }
  document.addEventListener('click', function (e) { var p = e.target.closest('[data-full]'); if (p) openLb(p.getAttribute('data-full'), p.getAttribute('data-alt')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); openLb(e.target.getAttribute('data-full'), e.target.getAttribute('data-alt')); }
  });

  /* The big header logo hangs below the bar at the top of a page and tucks in once you scroll. */
  var hd = document.querySelector('.hd'), tuck = function () { hd.classList.toggle('is-tucked', window.scrollY > 24); };
  window.addEventListener('scroll', tuck, { passive: true }); tuck();

  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 0); }
})();

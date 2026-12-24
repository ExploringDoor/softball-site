/* NJ Magic Basketball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.NJM, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0] || [id, 900, 600, '', '']; }
  function src(id) { return 'img/photos/' + id + '.webp'; }
  /* ratio: "w/h" or null for the photo's own shape */
  function pic(id, ratio, pos, cls, zoom) {
    var g = gp(id);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (g[1] + '/' + g[2])) + '"' + (zoom ? ' data-full="' + id + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(g[3]) + '"' : '') + '><img src="' + src(id) + '" alt="' + esc(g[3]) + '" loading="lazy" width="' + g[1] + '" height="' + g[2] + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>';
  }
  function eager(h) { return h.replace('loading="lazy"', 'fetchpriority="high"'); }
  function gym(id) { return D.gyms.filter(function (l) { return l.id === id; })[0]; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(id) { return D.coaches.filter(function (c) { return c.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function map(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); }
  function ini(n) { return n.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase(); }
  function court() { return '<div class="court" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, link) { return '<div class="sec__head' + (link ? ' sec__head--row' : '') + '"><div>' + eyebrow(eb) + '<h2>' + h + '</h2>' + (p ? '<p style="margin-top:12px">' + p + '</p>' : '') + '</div>' + (link ? '<a class="more" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function ph(title, sub, crumb, extra) {
    return '<section class="ph"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="' + crumb[0] + '">&larr; ' + crumb[1] + '</a></p>' : eyebrow('NJ Magic Basketball')) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + (extra || '') + '</div></section>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function stepH(n, t) { return '<div class="step__h"><b>' + n + '</b><span>' + t + '</span></div>'; }
  function formNote() { return '<p class="form__note">Sample form on a sample site. Nothing you type here is sent or saved anywhere, and there are no card fields.</p>'; }
  function cta(h, p) { return '<section class="cta"><div class="wrap"><div><h2>' + h + '</h2><p style="margin-top:10px">' + p + '</p></div><div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div></div></section>'; }
  var ICON = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".8" fill="currentColor"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.500v7l6-3.500z" fill="currentColor"/></svg>'
  };

  var NAV = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['alumni.html', 'Alumni']];
  var MORE = [['about.html', 'About'], ['gyms.html', 'Gyms'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="NJ Magic Basketball home"><img src="img/logo.png" alt="New Jersey Magic Basketball" width="650" height="484"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--ball btn--sm hd__cta" href="tryouts.html#signup">Tryout sign up</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big" href="tryouts.html#signup">Tryout sign up <span aria-hidden="true">&rarr;</span></a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text Coach Brian: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap"><div class="ft__row">' +
      '<img class="ft__logo" src="img/logo.png" alt="New Jersey Magic Basketball" width="650" height="484" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a><br>P.O. Box 24, East Hanover, NJ 07936</p>' +
      '</div><p class="ft__note">Sample site built for NJ Magic Basketball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  /* ---------- Shared blocks ---------- */
  function teamCard(t) {
    return '<a class="tcard" href="team.html?id=' + t.id + '">' + pic(t.photo) + '<div class="tcard__b"><span class="tcard__g">' + t.grade + '</span><span class="tcard__s">' + t.side + ' &middot; ' + t.count + (t.count > 1 ? ' teams' : ' team') + '</span></div></a>';
  }
  function teamGrids() {
    var g = D.teams.filter(function (t) { return t.side === 'Girls'; }), b = D.teams.filter(function (t) { return t.side === 'Boys'; });
    function n(a) { return a.reduce(function (s, t) { return s + t.count; }, 0); }
    return '<div class="sidehead"><h3>Lady Magic</h3><span>Girls, ' + n(g) + ' teams</span></div><div class="tgrid tgrid--6">' + g.map(teamCard).join('') + '</div>' +
      '<div class="sidehead"><h3>Magic Boys</h3><span>Boys, ' + n(b) + ' teams</span></div><div class="tgrid tgrid--5">' + b.map(teamCard).join('') + '</div>' +
      '<p class="cap" style="margin-top:14px">Team list as posted for Fall 2026. Photos are club photos from past seasons.</p>';
  }
  function teamChips() {
    function chips(side) { return '<div class="gchips">' + D.teams.filter(function (t) { return t.side === side; }).map(function (t) { return '<a href="team.html?id=' + t.id + '"><b>' + t.short + '</b><span>' + t.count + (t.count > 1 ? ' teams' : ' team') + '</span></a>'; }).join('') + '</div>'; }
    return '<div class="sides"><div>' + pic('girls-8th-black-ac-wide', null, null, '', true) + '<div class="sidehead"><h3>Lady Magic</h3><span>Girls, 12 teams</span></div>' + chips('Girls') + '</div>' +
      '<div>' + pic('boys-4th-grade-wide', null, null, '', true) + '<div class="sidehead"><h3>Magic Boys</h3><span>Boys, 6 teams</span></div>' + chips('Boys') + '</div></div>' +
      '<p class="cap" style="margin-top:14px">Team list as posted for Fall 2026. Tap a grade for its team page.</p>';
  }
  function dateList(cls) {
    return '<div class="dates ' + (cls || '') + '">' + D.dates.map(function (e) { return '<a href="' + e.href + '">' + tile(e.d) + '<div><b class="t">' + e.t + '</b><span class="s">' + e.s + '</span></div></a>'; }).join('') + '</div>';
  }
  function person(a) {
    return '<div class="acard">' + (a.img ? '<div class="pic" style="aspect-ratio:1/1"><img src="img/alumni/' + a.img + '.webp" alt="' + esc(a.name) + '" loading="lazy" width="400" height="400" style="object-position:50% 20%"></div>' : '<div class="acard__ini" aria-hidden="true">' + ini(a.name) + '</div>') +
      '<div class="acard__b"><b>' + esc(a.name) + '</b>' + (a.where ? '<em>' + esc(a.where) + '</em>' : '') + '<span>' + esc(a.note) + '</span></div></div>';
  }
  function coachCard(c, open) {
    return '<article class="ccard" id="' + c.id + '">' + (c.img ? '<div class="pic"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" width="400" height="400" style="object-position:50% 18%"></div>' : '<div class="acard__ini" aria-hidden="true">' + ini(c.name) + '</div>') +
      '<div class="ccard__b"><h3>' + esc(c.name) + '</h3><p class="ccard__r">' + esc(c.role) + '</p><ul class="tags">' + c.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<p>' + esc(c.bio[0]) + '</p>' + (c.bio[1] ? '<details' + (open ? ' open' : '') + '><summary>More about ' + esc(c.name.split(' ')[0]) + '</summary><p style="margin-top:8px">' + esc(c.bio[1]) + '</p>' + (c.quote ? '<blockquote>"' + esc(c.quote) + '"</blockquote>' : '') + '</details>' : '') + '</div></article>';
  }
  function sampleSchedule() {
    var s = D.sample;
    return '<div class="tblw"><table class="tbl"><thead><tr><th>Day</th><th>Time</th><th>What</th></tr></thead><tbody>' + s.week.map(function (w) { return '<tr><td>' + w[0] + '</td><td>' + w[1] + '</td><td>' + w[2] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="dates" style="margin-top:14px">' + s.weekends.map(function (w) { return '<div class="date">' + tile(w.d) + '<div><b class="t">' + w.t + '</b><span class="s">' + w.where + ' &middot; ' + w.games + '</span></div></div>'; }).join('') + '</div>';
  }

  /* ---------- Pages ---------- */
  var P = {};

  P.home = function () {
    var t = D.tryout, gc = D.camps.girlsCamp, young = ['maddy-selvaggi', 'brian-monaghan-jr', 'bridget-monaghan', 'spencer-weisz'].map(coach);
    var total = D.teams.reduce(function (s, x) { return s + x.count; }, 0);
    return '<section class="hero"><div class="hero__in"><div class="hero__head">' +
      '<p class="hero__kick">NJ Magic &middot; Morris Magic &middot; AAU Basketball</p>' +
      '<h1>Learn to play <span>the right</span> <i>way.</i></h1></div><div class="hero__body">' +
      '<p class="hero__sub">Year round AAU basketball for boys and girls out of East Hanover, with gyms in Madison and Florham Park. Man to man defense on every team, real coaches, and players who go on to start in high school and college.</p>' +
      '<div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="camps.html">Camps and clinics</a></div>' +
      '<a class="hero__next" href="tryouts.html">' + tile(t.date) + '<div><b>' + t.season + ' tryouts</b><span>' + gym(t.place).at + ', Madison. ' + t.who + '</span></div></a>' +
      '</div><div class="hero__pics">' + eager(pic('girls-bballshootout-champs', null, null, '', true)) +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' + eager(pic('girls-us-jr-nationals', null, null, '', true)) + eager(pic('boys-espn', null, null, '', true)) + '</div>' +
      '<p class="cap">Lady Magic, BBallShootout champs. Below: US Junior Nationals and the AAU Nationals in Orlando.</p></div></div></section>' + court() +

      sec('sec--night', '<div class="split"><div>' + eyebrow('What is next') + '<h2>On the calendar</h2><p class="lead" style="margin-top:14px">Every date below is posted by the club. Tap one to sign up from your phone instead of printing a form.</p><div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Sign up for tryouts</a><a class="btn btn--line" href="schedule.html">Full schedule</a></div></div>' + dateList() + '</div>') +

      sec('sec--white', head('The program', 'One philosophy, every team', 'Each team works with high character, experienced basketball coaches, and the philosophy is the same from 4th grade to high school.') +
        '<div class="facts">' +
        '<div class="fact"><b>' + total + '</b><span>teams listed for Fall 2026</span><small>12 girls teams, 6 boys teams</small></div>' +
        '<div class="fact"><b>Man</b><span>to man defense on every team</span><small>Harder to teach, better for players</small></div>' +
        '<div class="fact"><b>3 for 2</b><span>3 practice options to make 2 a week</span><small>Flexible with other sports</small></div>' +
        '<div class="fact"><b>10 to 14</b><span>tournament games in the fall season</span><small>September to early November</small></div>' +
        '</div><p style="margin:22px 0 0"><a class="more" href="about.html">How Magic teaches the game</a></p>') +

      sec('sec--mist', head('Teams', 'Find your grade', 'Girls 4th grade to high school and boys 4th grade to high school. Top teams play some bigger tournaments. Second level teams play local tournaments only.', ['teams.html', 'All teams']) + teamChips()) +

      sec('sec--night', head('Results', 'Magic on the road', 'Results and events the club has posted from its own seasons.') +
        '<div class="res">' + D.results.map(function (r) { return '<div class="rcard">' + pic(r.photo, null, null, '', true) + '<div><b>' + r.big + '</b><strong>' + r.t + '</strong><span>' + r.s + '</span></div></div>'; }).join('') + '</div>' +
        '<ul class="evs">' + D.events.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul>') +

      sec('sec--white', '<div class="split split--flip"><div>' + pic('girls-camp-fdu', null, null, '', true) + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">' + pic('girls-camp-banner', null, null, '', true) + pic('girls-camp-coaches', null, null, '', true) + '</div><p class="cap">All Girls Camp at Fairleigh Dickinson University.</p></div><div>' +
        eyebrow('Camps, clinics, training') + '<h2>Summer camp sign up, from your phone</h2><p class="lead" style="margin-top:14px">' + gc.blurb + '</p>' +
        '<div class="prices" style="grid-template-columns:1fr 1fr;margin:18px 0">' +
        '<div class="price"><h3>One week</h3><p>Aug 2 to 6 or Aug 9 to 13, 2027</p><span class="amt">' + money(gc.weeks[0].price) + '</span></div>' +
        '<div class="price"><h3>Both weeks</h3><p>All Girls Summer Camp</p><span class="amt">' + money(gc.both) + '</span></div></div>' +
        '<div class="btns"><a class="btn btn--green" href="camps.html#signup">Pick your sessions</a><a class="btn btn--line" href="camps.html">Camps, clinics, lessons</a></div></div></div>') +

      sec('sec--mist', head('Alumni', 'Where Magic players go', 'From the first layup in 2nd grade to walking out as a college starter.', ['alumni.html', 'All alumni']) +
        '<div class="split"><div>' + pic('alumni-st-joes', null, null, '', true) + '<p class="cap">' + esc(gp('alumni-st-joes')[3]) + '. From the club\'s 2024 post.</p></div><div>' +
        '<ul class="cstrip">' + ['Saint Joseph\'s', 'Villanova', 'Richmond', 'Rutgers', 'George Washington', 'Delaware', 'Scranton', 'Messiah', 'William Paterson', 'Franklin and Marshall', 'Fairleigh Dickinson', 'Princeton', 'MIT'].map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="cap" style="margin:12px 0 18px">Colleges where Magic alumni and coaches have played, from the club\'s own pages.</p>' +
        '<a class="btn btn--line" href="alumni.html">Meet the alumni</a></div></div>') +

      sec('sec--night', head('Coaches', 'Coaches who have done it', '"' + C.quote + '"', ['coaches.html', 'Full staff']) +
        '<div class="faces">' + young.map(function (c) { return '<a href="coaches.html#' + c.id + '"><div class="pic"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" loading="lazy" width="400" height="400" style="object-position:50% 18%"></div><b>' + esc(c.name) + '</b><span>' + esc(c.tags[0]) + '</span></a>'; }).join('') + '</div>') +

      sec('sec--white', head('Photos', 'From the gym and the road', null, ['photos.html', 'All ' + D.gallery.length + ' photos']) +
        '<div class="gal">' + ['boys-bballshootout-champs', 'nike-toc-chicago', 'boys-5th-green', 'summer-camp-2023', 'girls-hoop-heaven', 'boys-champs-orange', 'girls-7th-belles', 'girls-camp-rwb-day'].map(function (id) { return '<figure>' + pic(id, null, null, '', true) + '</figure>'; }).join('') + '</div>' +
        '<div class="aff" style="margin-top:26px"><span><b>Under Armour:</b> NJ Magic is an official Under Armour Highlight Club.</span><a class="more" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram ' + C.instagramHandle + '</a><a class="more" href="' + C.store + '" target="_blank" rel="noopener">Team store</a></div>') +

      cta('Spring 2027 tryouts are February 26', 'Reserve a spot in two minutes. No printer, no paper form.');
  };

  P.teams = function () {
    return ph('Teams', 'Girls 4th grade to high school and boys 4th grade to high school. Developmental teams play a local schedule. The top teams travel to bigger tournaments, and some high school teams are showcase teams that play in front of college coaches.') +
      sec('sec--mist', teamGrids()) +
      sec('sec--white', '<div class="split"><div>' + eyebrow('Every team') + '<h2>What every team gets</h2><ul class="ticks" style="margin-top:18px">' + D.tryout.get.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="player.html">Sample player page</a></div></div><div>' + pic('coach-monaghan-huddle', null, null, '', true) + '<p class="cap">Coach Monaghan with the team.</p></div></div>') +
      cta('Want to play for Magic?', 'Spring 2027 tryouts are February 26 at Fairleigh Dickinson University.');
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], g = gp(t.photo), girls = t.side === 'Girls';
    var title = (girls ? 'Lady Magic ' : 'Magic Boys ') + t.grade;
    document.title = title + ' | NJ Magic Basketball';
    var level = t.count > 1 ? (t.hs && !girls ? 'Two high school teams. ' : 'Two teams at this grade: a top team that plays in some bigger tournaments and a second level team that plays local tournaments only. ') : 'One team at this grade. ';
    if (t.hs) level += 'Some high school teams are showcase teams that play in events attended by college coaches.';
    var cs = (t.coaches || []).map(coach);
    var rows = ''; for (var i = 0; i < 9; i++) rows += '<div class="rost__row"><i class="n"></i><i class="w' + (i % 3 + 1) + '"></i><i class="p"></i></div>';
    var gradeQ = t.hs ? 'High School' : t.short;
    return ph(title, level, ['teams.html', 'All teams'], '<div class="btns"><a class="btn btn--ball" href="tryouts.html?side=' + t.side + '&grade=' + encodeURIComponent(gradeQ) + '#signup">Try out for this team</a></div>') +
      sec('sec--white', '<div class="split"><div>' + pic(t.photo, null, null, '', true) + '<p class="cap">Club photo from a past season: ' + esc(g[3]) + '.</p></div><div>' + eyebrow('Fall 2026 listing') + '<h2>The season</h2>' +
        '<dl class="kv" style="margin-top:18px"><div><dt>Teams</dt><dd>' + t.count + (t.count > 1 ? ' teams' : ' team') + ' listed for Fall 2026</dd></div>' + D.teamFacts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl></div></div>') +
      sec('sec--mist', '<div class="split" style="align-items:start"><div>' + eyebrow('Roster') + '<h2>Roster</h2><p style="margin:12px 0 16px">The club does not publish rosters today, so no player names are shown here. This is where the roster goes once teams are picked.</p>' +
        '<div class="rost"><div class="rost__row"><span>No.</span><span>Player</span><span>Pos.</span></div>' + rows + '<div class="rost__note">Each name can open a player page with photo, position, season averages and a highlight link. <a href="player.html">See the sample player page</a>.</div></div></div>' +
        '<div>' + eyebrow('Staff') + '<h2>Coaches</h2>' + (cs.length ? '<div class="cgrid" style="grid-template-columns:1fr;margin-top:16px">' + cs.map(function (c) { return coachCard(c); }).join('') + '</div><p class="cap">Coach listed from the club\'s staff page.</p>' : '<p style="margin:12px 0 16px">Coach assignments for this grade post here after tryouts. Every Magic coach played in college or coaches at the high school or college level.</p><a class="btn btn--line" href="coaches.html">Meet the staff</a>') + '</div></div>') +
      sec('sec--white', head('Schedule', 'Practice and tournaments ' + smp(), 'A made up week and tournament calendar to show how this team\'s schedule would look. Real schedules are not public yet.') + '<div style="max-width:720px">' + sampleSchedule() + '</div>') +
      cta('Try out for ' + title, 'Spring 2027 tryouts are February 26 at Fairleigh Dickinson University.');
  };

  P.player = function () {
    var p = D.sample.player;
    return ph('Player page', 'What a full player page looks like once rosters are on the site. One page per player, easy to text to a high school or college coach.', ['teams.html', 'Teams']) +
      sec('sec--white', '<div class="banner-smp"><b>Sample player.</b> This is not a real Magic player. Every name, number and stat on this page is made up to show the layout.</div>' +
        '<div class="pl"><div><div class="pl__card"><div class="pl__top"><em>#' + p.number + '</em><b>' + p.initials + '</b></div><div class="pl__meta"><h2>' + p.name + ' ' + smp() + '</h2><p>' + p.pos + ' &middot; ' + p.height + ' &middot; ' + p.grade + ' &middot; Class of ' + p.gradYear + '</p><p>Magic ' + p.team + ' team</p></div></div>' +
        '<p class="cap">Initials stand in for the player photo.</p></div><div>' +
        eyebrow('Season averages') + '<h2>This season ' + smp() + '</h2><div class="statline" style="margin:16px 0 22px">' + p.line.map(function (s) { return '<div><b>' + s[1] + '</b><span>' + s[0] + '</span></div>'; }).join('') + '</div>' +
        '<div class="tblw"><table class="tbl"><thead><tr><th>Game</th><th class="num">PTS</th><th class="num">REB</th><th class="num">AST</th></tr></thead><tbody>' + p.log.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="num">' + r[1] + '</td><td class="num">' + r[2] + '</td><td class="num">' + r[3] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="cap">Sample numbers.</p>' +
        '<h3 style="margin:26px 0 12px">Highlights</h3><div class="slot">' + ICON.play + '<div><b style="color:var(--ink)">Highlight link goes here</b><br><span style="font-size:.92rem">A Hudl or YouTube link the family sends in. It opens in a new tab, nothing plays on its own.</span></div></div>' +
        '<h3 style="margin:26px 0 12px">Coach contact</h3><div class="clist"><a href="' + tel(C.phone) + '">' + ICON.phone + '<div><b>' + C.director + '</b><span>' + C.role + ' &middot; ' + C.phone + '</span></div></a><a href="mailto:' + C.email + '">' + ICON.mail + '<div><b>Email Coach Monaghan</b><span>' + C.email + '</span></div></a></div>' +
        '</div></div>') +
      cta('Rosters and player pages, ready when you are', 'High school players get a page they can send to a coach.');
  };

  P.schedule = function () {
    return ph('Schedule', 'Club dates as posted, plus a sample of how a team schedule would look.') +
      sec('sec--white', head('Posted by the club', 'Club dates') + dateList('dates--2') +
        '<p class="cap" style="margin-top:16px">From the club home page and the 2027 All Girls Summer Camp post.</p>') +
      sec('sec--mist', head('Team schedules', 'Team schedule ' + smp(), 'Game and practice schedules are not public today. This sample shows how each team would see its week and its tournament weekends, with the gym address one tap away.') +
        '<div class="fld" style="max-width:340px;margin-bottom:18px"><label for="schTeam">Team</label><select id="schTeam">' + D.teams.map(function (t) { return '<option value="' + t.id + '">' + t.side + ' ' + t.grade + '</option>'; }).join('') + '</select></div>' +
        '<h3 id="schTitle" style="margin-bottom:12px"></h3><div style="max-width:720px">' + sampleSchedule() + '</div><p class="cap" style="margin-top:14px">Sample days, times and tournaments. Not a real schedule.</p>') +
      sec('sec--white', head('Fall 2026', 'How the fall ran', 'The most recent full season posting.') + '<dl class="kv" style="max-width:720px">' + D.teamFacts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '<div><dt>Tryouts</dt><dd>' + D.tryout.fall.dates.join('<br>') + '</dd></div></dl>') +
      cta('Next on the calendar: tryouts', 'February 26, 2027 at Fairleigh Dickinson University.');
  };

  P.tryouts = function () {
    var t = D.tryout, g = gym(t.place);
    return ph(t.season + ' tryouts', longDate(t.date) + ' at ' + g.at + ', ' + g.name + '. ' + t.who, null, '<div class="btns"><a class="btn btn--ball" href="#signup">Sign up now</a><a class="btn btn--line" href="' + map(g.addr) + '" target="_blank" rel="noopener">Directions</a></div>') +
      sec('sec--white', '<div class="split" style="align-items:start"><div>' + eyebrow('The details') + '<h2>Tryout day</h2>' +
        '<dl class="kv" style="margin-top:18px"><div><dt>Date</dt><dd>' + longDate(t.date) + '</dd></div><div><dt>Where</dt><dd>' + g.at + '<br>' + g.name + '<br>' + g.addr + '</dd></div><div><dt>Who</dt><dd>' + t.who + '</dd></div><div><dt>Tryout fee</dt><dd>' + money(t.fee) + ' per player</dd></div><div><dt>Times</dt><dd>Session times by grade are not posted yet</dd></div></dl>' +
        '<h3 style="margin:26px 0 10px">How fall 2026 ran</h3><div class="tblw"><table class="tbl"><thead><tr><th>Time</th><th>Group</th></tr></thead><tbody>' + t.fall.slots.map(function (s) { return '<tr><td style="white-space:nowrap">' + s[0] + '</td><td>' + s[1] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="cap">' + t.fall.dates.join('. ') + '. All players had to attend 1 tryout. ' + t.fall.fee + '</p></div>' +
        '<div>' + pic('girls-us-jr-nationals', null, null, '', true) + '<h3 style="margin:22px 0 12px">What every team gets</h3><ul class="ticks">' + t.get.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--night', '<div class="formgrid"><div>' + eyebrow('Tryout sign up') + '<h2>Reserve your spot</h2><p class="lead" style="margin:12px 0 26px">Two minutes on your phone. No form to print, no cash to remember.</p>' + tryoutForm() + '</div>' +
        '<aside><div class="aside-card"><h3>How it works today</h3><p>Print the Registration/Waiver Form, fill it in by hand and bring it to the gym with a $25 cash tryout fee.</p><h3>How it works here</h3><p>Pick the grade, fill in the player and parent once, tick the waiver and pay the $25 online or at the door. The coaches get a clean check in list before anyone walks in.</p><p>Questions: <a href="' + tel(C.phone) + '">' + C.phone + '</a> or <a href="mailto:' + C.email + '">' + C.email + '</a></p></div></aside></div>', 'signup');
  };
  function tryoutForm() {
    var t = D.tryout;
    return '<form class="form" id="tryForm" novalidate>' +
      '<div class="step">' + stepH(1, 'Boys or girls') + '<div class="seg" role="radiogroup" aria-label="Boys or girls"><label><input type="radio" name="side" value="Girls" checked><span>Girls</span></label><label><input type="radio" name="side" value="Boys"><span>Boys</span></label></div></div>' +
      '<div class="step">' + stepH(2, 'Grade this spring') + '<div class="seg seg--grades" id="tryGrades" role="radiogroup" aria-label="Grade"></div></div>' +
      '<div class="step">' + stepH(3, 'Tryout date') + '<div class="opt">' +
      '<label><input type="radio" name="tdate" value="' + longDate(t.date) + '" checked><span class="o"><b>' + longDate(t.date) + '</b><small>' + t.season + ' tryout. ' + gym(t.place).at + ', ' + gym(t.place).name + '</small></span></label>' +
      '<label><input type="radio" name="tdate" value="Make up date"><span class="o"><b>Make up date ' + smp() + '</b><small>The fall had a make up night one week later. A spring make up date is not posted, so this option is a sample.</small></span></label></div>' +
      '<p class="step__hint" id="trySlot"></p></div>' +
      '<div class="step">' + stepH(4, 'Player') + '<div class="flds flds--2">' + field('p_first', 'Player first name', 'text', 'autocomplete="off" required') + field('p_last', 'Player last name', 'text', 'autocomplete="off" required') + field('p_dob', 'Date of birth', 'date', 'required') + field('p_school', 'School', 'text', 'autocomplete="off"') + field('p_town', 'Town', 'text', 'autocomplete="off"') + select('p_prev', 'Played for Magic before?', ['No, new to Magic', 'Yes, played last season', 'Yes, camp or clinic only']) + '</div>' +
      '<div id="sibs" style="display:grid;gap:12px"></div><button type="button" class="addrow" id="addSib">+ Add a brother or sister</button></div>' +
      '<div class="step">' + stepH(5, 'Parent or guardian') + '<div class="flds flds--2">' + field('g_name', 'Parent name', 'text', 'autocomplete="off" required') + field('g_phone', 'Mobile phone', 'tel', 'inputmode="tel" autocomplete="off" required') + field('g_email', 'Email', 'email', 'autocomplete="off" required') + field('g_emerg', 'Emergency contact and phone', 'text', 'autocomplete="off"') + '</div>' +
      '<div class="fld"><label for="p_med">Anything the coaches should know (injuries, allergies)</label><textarea id="p_med" name="p_med"></textarea></div></div>' +
      '<div class="step">' + stepH(6, 'Waiver') + '<p class="waiver">This replaces the paper Registration/Waiver Form. The club\'s own waiver wording goes here. ' + smp('Sample wording') + '</p>' +
      '<label class="check" id="wvWrap"><input type="checkbox" id="wv"><span>I am the parent or guardian of the player above. I give permission to take part in NJ Magic tryouts and I accept the registration and waiver release.</span></label>' +
      '<label class="check"><input type="checkbox" id="txt" checked><span>Text me the session time for my grade and any gym changes.</span></label></div>' +
      '<div class="step">' + stepH(7, 'Tryout fee') + '<div class="seg" role="radiogroup" aria-label="How to pay"><label><input type="radio" name="pay" value="Pay online" checked><span>Pay online</span></label><label><input type="radio" name="pay" value="Pay at the door"><span>Pay at the door</span></label></div>' +
      '<div class="total" aria-live="polite"><ul id="tryLines"></ul><div class="total__sum"><span>Total</span><b id="tryTotal"></b></div><p class="total__note" id="tryPayNote"></p></div></div>' +
      '<button class="btn btn--ball" type="submit">Reserve my tryout spot</button>' + formNote() + '</form><div id="tryDone" hidden></div>';
  }

  P.register = function () {
    return ph('Season registration', 'For players who made a team. One form covers the season fee, the uniform and the waiver, so the fee is in before the first practice.') +
      sec('sec--white', '<div class="formgrid"><div>' + eyebrow('Sample registration') + '<h2>Register for the season</h2><p style="margin:12px 0 26px">This is a working sample with no card fields. The numbers come from the Fall 2026 posting: season fee $875, new uniform add $75.</p>' +
        '<form class="form" id="regForm" novalidate>' +
        '<div class="step">' + stepH(1, 'Team') + '<div class="flds flds--2">' + select('r_team', 'Team', D.teams.map(function (t) { return t.side + ' ' + t.grade; })) + select('r_season', 'Season', ['Spring 2027']) + '</div></div>' +
        '<div class="step">' + stepH(2, 'Uniform') + '<div class="opt"><label><input type="radio" name="uni" value="0" checked><span class="o"><b>I have my uniform</b><small>Returning player, same size</small><em>$0</em></span></label><label><input type="radio" name="uni" value="75"><span class="o"><b>New uniform</b><small>Jersey and shorts</small><em>$75</em></span></label></div>' +
        '<div class="flds flds--2" id="uniSizes" hidden>' + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_num', 'Number request', ['No preference', '0 to 9', '10 to 19', '20 to 29', '30 to 39', '40 to 55']) + '</div></div>' +
        '<div class="step">' + stepH(3, 'Player and parent') + '<div class="flds flds--2">' + field('r_first', 'Player first name', 'text', 'autocomplete="off" required') + field('r_last', 'Player last name', 'text', 'autocomplete="off" required') + field('r_parent', 'Parent name', 'text', 'autocomplete="off" required') + field('r_phone', 'Mobile phone', 'tel', 'inputmode="tel" autocomplete="off" required') + field('r_email', 'Email', 'email', 'autocomplete="off" required') + field('r_school', 'School', 'text', 'autocomplete="off"') + '</div></div>' +
        '<div class="step">' + stepH(4, 'How you will pay') + '<div class="seg" role="radiogroup" aria-label="How to pay"><label><input type="radio" name="rpay" value="Pay in full online" checked><span>In full online</span></label><label><input type="radio" name="rpay" value="Two payments"><span>Two payments ' + '</span></label><label><input type="radio" name="rpay" value="Venmo NJMAGIC"><span>Venmo</span></label><label><input type="radio" name="rpay" value="Check by mail"><span>Check</span></label></div><p class="step__hint">Venmo NJMAGIC and checks to P.O. Box 24 are how the club takes payment today. Online and two payment options are samples.</p></div>' +
        '<div class="step">' + stepH(5, 'Waiver') + '<label class="check" id="rwvWrap"><input type="checkbox" id="rwv"><span>I am the parent or guardian and I accept the NJ Magic registration and waiver release. ' + smp('Sample wording') + '</span></label></div>' +
        '<div class="total" aria-live="polite"><ul id="regLines"></ul><div class="total__sum"><span>Season total</span><b id="regTotal"></b></div><p class="total__note">Spring 2027 fee is not posted yet. ' + smp('Sample') + ' total uses the Fall 2026 fee.</p></div>' +
        '<button class="btn btn--ball" type="submit">Finish registration</button>' + formNote() + '</form><div id="regDone" hidden></div></div>' +
        '<aside><div class="aside-card"><h3>Not on a team yet?</h3><p>Tryouts come first. Spring 2027 tryouts are February 26.</p><p><a class="btn btn--green btn--sm" href="tryouts.html#signup">Tryout sign up</a></p><h3 style="margin-top:18px">Camps and clinics</h3><p>The summer camp and the Monday skill clinic have their own sign up.</p><p><a class="btn btn--line btn--sm" href="camps.html#signup">Camp sign up</a></p></div></aside></div>');
  };

  P.camps = function () {
    var c = D.camps, gc = c.girlsCamp, cl = c.clinic, g1 = gym(gc.where), g2 = gym(cl.where);
    return ph('Camps, clinics and training', 'The All Girls Summer Camp, the Monday skill clinic, and small group and 1 on 1 lessons. Online registration opens January 15, 2027.', null, '<div class="btns"><a class="btn btn--ball" href="#signup">Pick your sessions</a></div>') +
      sec('sec--white', '<div class="split"><div>' + pic('girls-camp-fdu', null, null, '', true) + '<div style="display:grid;gap:10px;margin-top:10px">' + pic('girls-camp-rwb-day', null, null, '', true) + pic('girls-camp-q-and-a', null, null, '', true) + '</div><p class="cap">All Girls Camp at Fairleigh Dickinson University.</p></div><div>' +
        eyebrow('August 2027') + '<h2>' + gc.name + '</h2><p class="lead" style="margin-top:14px">' + gc.blurb + '</p>' +
        '<div class="prices" style="margin:18px 0">' + gc.weeks.map(function (w) { return '<div class="price"><h3>' + w.label + '</h3><p>' + w.dates + '</p><span class="amt">' + money(w.price) + '</span></div>'; }).join('') + '<div class="price"><h3>Both weeks</h3><p>Week 1 and week 2</p><span class="amt">' + money(gc.both) + '</span></div></div>' +
        '<dl class="kv"><div><dt>Where</dt><dd>' + g1.at + ', ' + g1.name + '<br>' + g1.addr + '</dd></div><div><dt>Who</dt><dd>' + gc.grades + '</dd></div><div><dt>Hours</dt><dd>' + gc.hours + '</dd></div><div><dt>Sibling discount</dt><dd>1 week ' + money(gc.sib1) + ' each. 2 weeks ' + money(gc.sib2) + ' each.</dd></div><div><dt>Lunch</dt><dd>Order with us or bring your own.</dd></div></dl></div></div>') +
      sec('sec--mist', head('What campers work on', 'Skills and team play') + '<ul class="ticks ticks--2" style="max-width:820px">' + gc.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>') +
      sec('sec--white', '<div class="split split--flip"><div>' + pic('summer-camp-2023', null, null, '', true) + '<p class="cap">Magic Summer Camp.</p></div><div>' + eyebrow('Mondays in Florham Park') + '<h2>' + cl.name + '</h2><p class="lead" style="margin-top:14px">' + cl.when + ' One hour of skill work with the Magic coaching staff.</p>' +
        '<dl class="kv" style="margin:16px 0"><div><dt>Where</dt><dd>' + g2.name + '<br>' + g2.addr + '</dd></div><div><dt>Who</dt><dd>' + cl.grades + '</dd></div><div><dt>Cost</dt><dd>' + money(cl.price) + ' ' + smp() + '<br><small>' + cl.priceNote + '</small></dd></div></dl>' +
        '<ul class="ticks ticks--2">' + cl.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--mist', '<div class="split" style="align-items:start"><div>' + eyebrow('Training') + '<h2>' + c.lessons.name + '</h2><p class="lead" style="margin-top:14px">' + c.lessons.blurb + '</p><p>' + c.lessons.contact + ' Rates are not posted, so ask when you reach out.</p><a class="btn btn--line" href="coaches.html#brian-monaghan-jr">About Brian Jr.</a></div>' +
        '<div><div class="price"><h3>' + c.coed.name + '</h3><p style="margin-top:6px">' + c.coed.note + '</p></div></div></div>') +
      sec('sec--night', '<div class="formgrid"><div>' + eyebrow('Camp and clinic sign up') + '<h2>Pick your sessions</h2><p class="lead" style="margin:12px 0 26px">Tap what you want. The total adds itself up, sibling discount included.</p>' + campForm() + '</div>' +
        '<aside><div class="aside-card"><h3>How it works today</h3><p>' + c.today + '</p><h3>How it works here</h3><p>One sign up on a phone. The camp roster, t shirt sizes and lunch orders land in one list for the coaches.</p><p>Questions: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div></aside></div>', 'signup');
  };
  function campForm() {
    var gc = D.camps.girlsCamp, cl = D.camps.clinic;
    return '<form class="form" id="campForm" novalidate>' +
      '<div class="step">' + stepH(1, 'Who is signing up') + '<div class="seg" role="radiogroup" aria-label="Boy or girl"><label><input type="radio" name="c_side" value="Girl" checked><span>Girl</span></label><label><input type="radio" name="c_side" value="Boy"><span>Boy</span></label></div></div>' +
      '<div class="step">' + stepH(2, 'Grade') + '<div class="seg seg--grades" role="radiogroup" aria-label="Grade">' + ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'].map(function (g, i) { return '<label><input type="radio" name="c_grade" value="' + (i + 3) + '"' + (i === 2 ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('') + '</div><p class="step__hint">For summer camp, pick the grade the player is entering.</p></div>' +
      '<div class="step">' + stepH(3, 'Tap your sessions') + '<div class="opt">' +
      gc.weeks.map(function (w) { return '<label><input type="checkbox" name="c_sess" value="' + w.id + '"><span class="o"><b>Girls camp, ' + w.label.toLowerCase() + '</b><small>' + w.dates + '. Fairleigh Dickinson University</small><em>' + money(w.price) + '</em></span></label>'; }).join('') +
      '<label><input type="checkbox" name="c_sess" value="clinic"><span class="o"><b>Monday skill clinic</b><small>Starts March 15, 2027. Mondays 5:45 to 6:45, Ridgedale Middle School</small><em>' + money(cl.price) + smp() + '</em></span></label>' +
      '<label><input type="checkbox" name="c_sess" value="lessons"><span class="o"><b>Ask about lessons</b><small>Small group or 1 on 1. A coach will reach out with times and rates</small><em style="font-size:1rem">No charge<br>to ask</em></span></label>' +
      '</div><p class="step__hint" id="campWhy"></p></div>' +
      '<div class="step">' + stepH(4, 'How many players') + '<div class="seg" role="radiogroup" aria-label="Number of players"><label><input type="radio" name="c_n" value="1" checked><span>1 player</span></label><label><input type="radio" name="c_n" value="2"><span>2 siblings</span></label><label><input type="radio" name="c_n" value="3"><span>3 siblings</span></label></div></div>' +
      '<div class="step">' + stepH(5, 'Player and parent') + '<div class="flds flds--2">' + field('c_first', 'Player first name', 'text', 'autocomplete="off" required') + field('c_last', 'Player last name', 'text', 'autocomplete="off" required') + '</div><div id="campSibs" class="flds flds--2"></div><div class="flds flds--2">' + field('c_parent', 'Parent name', 'text', 'autocomplete="off" required') + field('c_phone', 'Mobile phone', 'tel', 'inputmode="tel" autocomplete="off" required') + field('c_email', 'Email', 'email', 'autocomplete="off" required') + select('c_shirt', 'Camp shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L']) + '</div>' +
      '<label class="check" id="cwvWrap"><input type="checkbox" id="cwv"><span>I am the parent or guardian and I accept the NJ Magic registration and waiver release. ' + smp('Sample wording') + '</span></label></div>' +
      '<div class="total" aria-live="polite"><ul id="campLines"></ul><div class="total__sum"><span>Total</span><b id="campTotal">$0</b></div><p class="total__note" id="campNote"></p></div>' +
      '<button class="btn btn--ball" type="submit">Sign up</button>' + formNote() + '</form><div id="campDone" hidden></div>';
  }

  P.coaches = function () {
    return ph('Coaches', '"' + C.quote + '" Magic coaches all played in college or coach at the high school or college level.') +
      sec('sec--mist', '<div class="cgrid">' + D.coaches.map(function (c, i) { return coachCard(c, i === 0); }).join('') + '</div><p class="cap" style="margin-top:16px">Bios shortened from the club\'s staff pages. Meg Olenowski has no photo posted, so initials are shown.</p>') +
      sec('sec--white', '<div class="split"><div>' + '<div style="max-width:420px">' + pic('camp-staff', null, null, '', true) + '</div>' + '<p class="cap">Magic coaches and camp staff.</p></div><div>' + eyebrow('Staff standard') + '<h2>Great teachers, motivators and role models</h2><p class="lead" style="margin-top:14px">Practices are open. Parents are encouraged to stop in and watch a well organized, productive practice.</p><div class="btns"><a class="btn btn--ball" href="tryouts.html#signup">Tryout sign up</a><a class="btn btn--line" href="about.html">About the program</a></div></div></div>');
  };

  P.about = function () {
    return ph('About Magic', 'New Jersey Magic is one of the top AAU programs in New Jersey. The philosophy is teaching the whole game, skill development and playing team basketball.') +
      sec('sec--white', '<div class="split" style="align-items:start"><div>' + eyebrow(C.motto) + '<h2>How Magic teaches the game</h2>' +
        '<p class="lead" style="margin-top:14px">All Magic teams play man to man defense. It is harder to teach, but it helps develop complete players.</p>' +
        '<p>The offense is built on ball movement, player movement and using screens. Players also learn communication and leadership skills.</p>' +
        '<p>Magic is a year round program. Teams range from developmental teams that play a local schedule to highly competitive teams that travel out of state for bigger tournaments. Some high school teams are showcase teams that play in events attended by college coaches. There are also teams made up of multi sport athletes who want to keep developing their game while they play another sport.</p>' +
        '<p>Practices are open, and on most teams it is 3 to make 2: three practice options for players to make two a week, at high quality facilities in the Florham Park and Morristown area.</p>' +
        '<p>The main goal at NJ Magic and Morris Magic Basketball is to help develop players into high level high school and college players, with great instruction in a competitive, encouraging and safe environment.</p></div>' +
        '<div>' + pic('coach-monaghan-huddle', null, null, '', true) + '<p class="cap">Coach Monaghan with the team.</p>' +
        '<div class="price" style="margin-top:18px"><h3>' + C.director + '</h3><p style="font-weight:700;color:var(--green)">' + C.role + '</p><p style="margin-top:8px">"' + esc(coach('brian-monaghan').quote) + '"</p><p style="margin-top:10px"><a class="more" href="coaches.html">Meet the coaches</a></p></div></div></div>') +
      sec('sec--night', head('Year round', 'Four ways to play with Magic') + '<div class="res">' +
        [['AAU teams', 'Girls and boys, 4th grade to high school.', 'teams.html', 'girls-hs'], ['Summer camp', 'All Girls Summer Camp at Fairleigh Dickinson University.', 'camps.html', 'girls-camp-banner'], ['Skill clinics', 'Monday nights at Ridgedale Middle School.', 'camps.html', 'camp-drill'], ['Lessons', '1 on 1 and small group training.', 'camps.html', 'girls-training']].map(function (x) { return '<a class="rcard" style="text-decoration:none" href="' + x[2] + '">' + pic(x[3]) + '<div><b style="font-size:1.5rem">' + x[0] + '</b><span style="margin-top:6px">' + x[1] + '</span></div></a>'; }).join('') + '</div>') +
      sec('sec--white', head('Partners', 'Affiliations') + '<div class="prices"><div class="price"><h3>Under Armour</h3><p style="margin-top:6px">NJ Magic is an official Under Armour Highlight Club.</p></div><div class="price"><h3>Total Health</h3><p style="margin-top:6px">New Jersey / Morris Magic Basketball is affiliated with Total Health in Florham Park.</p></div><div class="price"><h3>Team store</h3><p style="margin-top:6px">Magic gear through BSN Sports.</p><p style="margin-top:10px"><a class="more" href="' + C.store + '" target="_blank" rel="noopener">Open the store</a></p></div></div>') +
      cta('Come see a practice', 'Practices are open to parents. Tryouts for Spring 2027 are February 26.');
  };

  P.alumni = function () {
    return ph('Alumni', 'Magic players who went on to play in college, and the high school honors the club has posted along the way.') +
      sec('sec--white', '<div class="split"><div>' + pic('alumni-st-joes', null, null, '', true) + '<p class="cap">' + esc(gp('alumni-st-joes')[3]) + '.</p></div><div>' + eyebrow('Magic Happenings, 2024') + '<h2>Three Magic legends, one gym</h2><p class="lead" style="margin-top:14px">Bridget Monaghan of Saint Joseph\'s, Ally Sweeney of Richmond and Brynn McCurry of Villanova met up at St. Joe\'s in Philly.</p><p>The same year, starting guard Austin Williams and Coach Mike Sasso reunited at Rutgers, and sisters Chloe and Charlotte Milanesi were both starters at Messiah.</p></div></div>') +
      sec('sec--mist', head('College', 'In college and beyond') + '<div class="agrid">' + D.alumniNow.map(person).join('') + '</div><p class="cap" style="margin-top:14px">As posted on the club\'s own alumni and news pages. Photos are the ones the club posted for each player.</p>') +
      sec('sec--white', head('High school', 'Varsity starters and 1,000 point scorers', 'Notes the club posted about these players during their high school careers.') + '<div class="agrid">' + D.alumniHS.map(person).join('') + '</div>') +
      sec('sec--night', '<div class="split"><div>' + eyebrow('The staff') + '<h2>Some came back to coach</h2><p class="lead" style="margin-top:14px">Brian Monaghan Jr. and Bridget Monaghan grew up in the program, scored over 3,100 points between them in high school and now coach Magic players.</p><a class="btn btn--line" href="coaches.html">Meet the coaches</a></div><div>' + '<div style="max-width:380px">' + pic('alumni-rutgers', null, null, '', true) + '</div>' + '<p class="cap">Coach Mike Sasso and Austin Williams at Rutgers.</p></div></div>');
  };

  P.gyms = function () {
    return ph('Gyms', 'Where Magic holds tryouts, camps and clinics. Team practices are at high quality facilities in the Florham Park and Morristown area.') +
      sec('sec--mist', '<div class="ggrid">' + D.gyms.map(function (g, i) {
        return '<article class="gcard' + (i === 0 ? ' gcard--wide' : '') + '" id="' + g.id + '">' + (g.photo ? pic(g.photo, null, null, 'pic--flat', true) : '<div class="gcard__court">Gym photo goes here</div>') +
          '<div class="gcard__b"><p class="eyebrow">' + g.at + '</p><h3>' + g.name + '</h3><p>' + g.addr + '</p><p><b style="color:var(--ink)">Used for:</b> ' + g.use + '</p><div class="btns"><a class="btn btn--green btn--sm" href="' + map(g.addr) + '" target="_blank" rel="noopener">' + ICON.pin + 'Directions</a></div></div></article>';
      }).join('') + '</div><p class="cap" style="margin-top:14px">Addresses as posted on the club\'s tryout, camp and clinic pages.</p>') +
      sec('sec--white', '<div class="split"><div>' + eyebrow('Mail') + '<h2>Mailing address</h2><p class="lead" style="margin-top:14px">' + C.mail.join('<br>') + '</p></div><div>' + pic('girls-camp-banner', null, null, '', true) + '</div></div>');
  };

  P.photos = function () {
    var groups = ['All', 'Girls', 'Boys', 'Tournaments', 'Camp', 'Alumni'];
    return ph('Photos', D.gallery.length + ' club photos, from the first Magic teams to last summer\'s camp. Tap any photo to open it.') +
      sec('sec--white', '<div class="filters" id="galFilters">' + groups.map(function (g, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-g="' + g + '">' + g + '</button>'; }).join('') + '</div><div class="gal" id="gal"></div>' +
        '<p style="margin-top:20px"><a class="more" href="' + C.instagram + '" target="_blank" rel="noopener">More on Instagram ' + C.instagramHandle + '</a></p>');
  };

  P.news = function () {
    var n = D.news.filter(function (x) { return x.id === qs('id'); })[0];
    function when(d) { var x = dt(d); return MONL[x.getMonth()] + ' ' + x.getDate() + ', ' + x.getFullYear(); }
    if (n) {
      document.title = n.t + ' | NJ Magic Basketball';
      return ph(n.t, n.tag + ' &middot; ' + when(n.d), ['news.html', 'All news']) +
        sec('sec--white', '<div class="article">' + pic(n.photo, null, null, '', true) + n.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (n.href ? '<p><a class="btn btn--ball" href="' + n.href + '">' + n.cta + '</a></p>' : '') + '<p class="cap">Shortened from the club\'s own post. The photo is a club photo.</p></div>');
    }
    return ph('News', 'Tryouts, camps, clinics and alumni news, as posted by the club.') +
      sec('sec--mist', '<div class="ngrid">' + D.news.map(function (x) { return '<a class="ncard" href="news.html?id=' + x.id + '">' + pic(x.photo) + '<div class="ncard__b"><span class="ncard__m">' + x.tag + ' &middot; ' + when(x.d) + '</span><h3>' + esc(x.t) + '</h3><p>' + esc(x.body[0]) + '</p></div></a>'; }).join('') + '</div>');
  };

  P.contact = function () {
    return ph('Contact', 'Questions about tryouts, teams, camps or lessons go to Coach Brian Monaghan.') +
      sec('sec--white', '<div class="split" style="align-items:start"><div>' + eyebrow('Reach the club') + '<h2>' + C.director + '</h2><p style="font-weight:700;color:var(--green);margin:6px 0 18px">' + C.role + '</p><div class="clist">' +
        '<a href="' + tel(C.phone) + '">' + ICON.phone + '<div><b>Call or text</b><span>' + C.phone + '</span></div></a>' +
        '<a href="mailto:' + C.email + '">' + ICON.mail + '<div><b>Email</b><span>' + C.email + '</span></div></a>' +
        '<div class="ci">' + ICON.pin + '<div><b>Mail</b><span>' + C.mail.join(', ') + '</span></div></div>' +
        '<a href="' + C.instagram + '" target="_blank" rel="noopener">' + ICON.cam + '<div><b>Instagram</b><span>' + C.instagramHandle + '</span></div></a>' +
        '<a href="' + C.store + '" target="_blank" rel="noopener">' + ICON.bag + '<div><b>Team store</b><span>Magic gear through BSN Sports</span></div></a>' +
        '</div></div><div>' + pic('girls-bballshootout-champs', null, null, '', true) + '<div style="margin-top:10px">' + pic('boys-bballshootout-champs', null, null, '', true) + '</div></div></div>') +
      sec('sec--night', '<div style="max-width:720px">' + eyebrow('Send a note') + '<h2>Ask a question</h2><p class="lead" style="margin:12px 0 24px">Pick a topic so it reaches the right coach.</p>' +
        '<form class="form" id="msgForm" novalidate><div class="flds flds--2">' + field('m_name', 'Your name', 'text', 'autocomplete="off" required') + field('m_email', 'Email', 'email', 'autocomplete="off" required') + select('m_topic', 'Topic', ['Tryouts', 'AAU teams', 'Summer camp', 'Skill clinic', 'Lessons', 'Something else']) + select('m_grade', 'Player grade', ['3rd', '4th', '5th', '6th', '7th', '8th', 'High School']) + '</div><div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" name="m_msg" required></textarea></div><button class="btn btn--ball" type="submit">Send</button>' + formNote() + '</form><div id="msgDone" hidden></div></div>');
  };

  /* ---------- Render ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbX" aria-label="Close">&times;</button><button class="lb__p" id="lbP" aria-label="Previous photo">&lsaquo;</button><img id="lbI" alt=""><p id="lbC"></p><button class="lb__n" id="lbN" aria-label="Next photo">&rsaquo;</button></div>';

  /* Menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; });
  sheet.addEventListener('click', function (e) { if (e.target.closest('a')) { sheet.hidden = true; document.body.style.overflow = ''; mb.setAttribute('aria-expanded', 'false'); } });

  /* Lightbox */
  var lb = document.getElementById('lb'), lbI = document.getElementById('lbI'), lbC = document.getElementById('lbC'), lbList = [], lbAt = 0;
  function lbShow(i) { lbAt = (i + lbList.length) % lbList.length; var g = gp(lbList[lbAt]); lbI.src = src(g[0]); lbI.alt = g[3]; lbC.textContent = g[3]; }
  function lbOpen(id) { lbList = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (e) { return e.getAttribute('data-full'); }).filter(function (x, i, a) { return a.indexOf(x) === i; }); lb.hidden = false; document.body.style.overflow = 'hidden'; lbShow(Math.max(0, lbList.indexOf(id))); }
  function lbClose() { lb.hidden = true; document.body.style.overflow = ''; lbI.removeAttribute('src'); }
  document.addEventListener('click', function (e) { var p = e.target.closest('[data-full]'); if (p) lbOpen(p.getAttribute('data-full')); });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight') lbShow(lbAt + 1); if (e.key === 'ArrowLeft') lbShow(lbAt - 1); return; }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); lbOpen(e.target.getAttribute('data-full')); }
  });
  document.getElementById('lbX').addEventListener('click', lbClose);
  document.getElementById('lbP').addEventListener('click', function () { lbShow(lbAt - 1); });
  document.getElementById('lbN').addEventListener('click', function () { lbShow(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });

  /* Gallery */
  var gal = document.getElementById('gal');
  if (gal) {
    var drawGal = function (g) { gal.innerHTML = D.gallery.filter(function (x) { return g === 'All' || x[4] === g; }).map(function (x) { return '<figure>' + pic(x[0], null, null, '', true) + '<figcaption>' + esc(x[3]) + '</figcaption></figure>'; }).join(''); };
    drawGal('All');
    document.getElementById('galFilters').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', String(c === b)); }); drawGal(b.getAttribute('data-g')); });
  }

  /* Schedule team picker */
  var schTeam = document.getElementById('schTeam');
  if (schTeam) { var schT = function () { var t = team(schTeam.value); document.getElementById('schTitle').innerHTML = t.side + ' ' + t.grade + ' ' + smp(); }; schTeam.addEventListener('change', schT); schT(); }

  /* Form helpers */
  function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function radio(form, name) { var e = form.querySelector('input[name="' + name + '"]:checked'); return e ? e.value : ''; }
  function checkReq(form) {
    var ok = true, first = null;
    Array.prototype.forEach.call(form.querySelectorAll('input[required], textarea[required]'), function (i) {
      var f = i.closest('.fld'), bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value.trim()));
      var er = f.querySelector('.err'); if (er) er.remove();
      f.classList.toggle('bad', bad);
      if (bad) { ok = false; first = first || i; var s = document.createElement('span'); s.className = 'err'; s.textContent = i.type === 'email' && i.value.trim() ? 'Check the email address' : 'Needed'; f.appendChild(s); }
    });
    if (first) first.focus();
    return ok;
  }
  function checkTick(id, wrap) { var c = document.getElementById(id), w = document.getElementById(wrap); w.classList.toggle('bad', !c.checked); if (!c.checked) c.focus(); return c.checked; }
  function done(form, box, html) { form.hidden = true; box.hidden = false; box.innerHTML = html; box.scrollIntoView({ block: 'start' }); window.scrollBy(0, -100); }
  function code(prefix) { var s = ''; for (var i = 0; i < 4; i++) s += Math.floor(Math.random() * 10); return prefix + ' ' + s; }
  function pass(title, sub, rows, c, foot) {
    return '<div class="pass"><div class="pass__top"><img src="img/logo.png" alt="" width="650" height="484"><div><b>' + title + '</b><span>' + sub + '</span></div></div><div class="pass__b">' + rows.map(function (r) { return '<div><span>' + r[0] + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('') + (c ? '<div class="pass__code">' + c + '</div>' : '') + '</div><div class="pass__f"><b>Sample site, nothing was sent.</b> ' + foot + '</div></div>' +
      '<p style="margin-top:18px"><button type="button" class="btn btn--line btn--sm" data-again>Start over</button></p>';
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-again]')) location.reload(); });

  /* Tryout sign up */
  var tf = document.getElementById('tryForm');
  if (tf) {
    var T = D.tryout, gradesBox = document.getElementById('tryGrades'), sibs = document.getElementById('sibs'), nSib = 0;
    var wantSide = qs('side'), wantGrade = qs('grade');
    if (wantSide === 'Boys') tf.querySelector('input[name="side"][value="Boys"]').checked = true;
    var drawGrades = function (keep) {
      var side = radio(tf, 'side'), list = side === 'Girls' ? T.girlsGrades : T.boysGrades;
      var pickd = keep && list.indexOf(keep) > -1 ? keep : list[Math.min(2, list.length - 1)];
      gradesBox.innerHTML = list.map(function (g) { return '<label' + (g === 'High School' ? ' style="flex:1 1 100%"' : '') + '><input type="radio" name="grade" value="' + g + '"' + (g === pickd ? ' checked' : '') + '><span>' + g + '</span></label>'; }).join('');
    };
    var slotFor = function (side, grade) {
      var key = side + ' ', hit = T.fall.slots.filter(function (s) { return s[1].indexOf(side) === 0 && s[1].indexOf(grade) > -1; })[0];
      return hit ? 'Fall 2026 ran ' + side.toLowerCase() + ' ' + grade + ' from ' + hit[0] + '. The spring time posts here and gets texted to you.' : 'The session time for ' + side.toLowerCase() + ' ' + grade + ' posts here and gets texted to you.';
    };
    var tryCalc = function () {
      var side = radio(tf, 'side'), grade = radio(tf, 'grade'), n = 1 + sibs.children.length, payv = radio(tf, 'pay');
      document.getElementById('trySlot').textContent = slotFor(side, grade);
      var lines = '<li><span>Tryout fee, ' + esc(side.toLowerCase() + ' ' + grade) + '</span><span>' + money(T.fee) + '</span></li>';
      Array.prototype.forEach.call(sibs.children, function (s) { lines += '<li><span>Tryout fee, ' + esc(s.querySelector('select').value) + '</span><span>' + money(T.fee) + '</span></li>'; });
      document.getElementById('tryLines').innerHTML = lines;
      document.getElementById('tryTotal').textContent = money(T.fee * n);
      document.getElementById('tryPayNote').textContent = payv === 'Pay online' ? 'Due today online. The pay step would open here. This sample has no card fields.' : 'Due at check in. Bring ' + money(T.fee * n) + ', the same as today.';
    };
    drawGrades(wantGrade);
    tf.addEventListener('change', function (e) { if (e.target.name === 'side') drawGrades(radio(tf, 'grade')); tryCalc(); });
    document.getElementById('addSib').addEventListener('click', function () {
      nSib++; var all = T.girlsGrades.map(function (g) { return 'Girls ' + g; }).concat(T.boysGrades.map(function (g) { return 'Boys ' + g; }));
      var d = document.createElement('div'); d.className = 'sib';
      d.innerHTML = '<div class="sib__h"><span>Another player</span><button type="button">Remove</button></div><div class="flds flds--2">' + field('s_first' + nSib, 'First name', 'text', 'autocomplete="off" required') + field('s_last' + nSib, 'Last name', 'text', 'autocomplete="off" required') + '</div>' + select('s_grade' + nSib, 'Tryout group', all);
      d.querySelector('button').addEventListener('click', function () { d.remove(); tryCalc(); });
      sibs.appendChild(d); tryCalc(); d.querySelector('input').focus();
    });
    tf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkReq(tf) || !checkTick('wv', 'wvWrap')) return;
      var side = radio(tf, 'side'), grade = radio(tf, 'grade'), n = 1 + sibs.children.length, g = gym(T.place);
      var names = [val('p_first') + ' ' + val('p_last')]; Array.prototype.forEach.call(sibs.children, function (s) { var i = s.querySelectorAll('input'); names.push(i[0].value.trim() + ' ' + i[1].value.trim()); });
      done(tf, document.getElementById('tryDone'), pass('Tryout pass', T.season + ' tryouts', [['Player' + (n > 1 ? 's' : ''), names.join(', ')], ['Group', side + ' ' + grade], ['Date', radio(tf, 'tdate')], ['Where', g.at + ', ' + g.name], ['Tryout fee', money(T.fee * n) + ', ' + radio(tf, 'pay').toLowerCase()], ['Parent', val('g_name')]], code('NJM'),
        'On the real site this pass is texted and emailed to the parent, and the player is on the coaches\' check in list for the night. The check in code above is a sample.'));
    });
    tryCalc();
  }

  /* Camp and clinic sign up */
  var cf = document.getElementById('campForm');
  if (cf) {
    var GC = D.camps.girlsCamp, CL = D.camps.clinic, sibBox = document.getElementById('campSibs');
    var campCalc = function () {
      var side = radio(cf, 'c_side'), grade = +radio(cf, 'c_grade'), n = +radio(cf, 'c_n'), why = [];
      var campOk = side === 'Girl', clinicOk = grade <= 7;
      Array.prototype.forEach.call(cf.querySelectorAll('input[name="c_sess"]'), function (i) {
        var ok = i.value === 'lessons' ? true : i.value === 'clinic' ? clinicOk : campOk;
        i.disabled = !ok; if (!ok) i.checked = false;
      });
      if (!campOk) why.push('The summer camp is an all girls camp.');
      if (!clinicOk) why.push('The Monday skill clinic is listed for 3rd through 7th grade.');
      document.getElementById('campWhy').textContent = why.join(' ');
      var sel = Array.prototype.filter.call(cf.querySelectorAll('input[name="c_sess"]:checked'), function () { return true; }).map(function (i) { return i.value; });
      var w1 = sel.indexOf('w1') > -1, w2 = sel.indexOf('w2') > -1, lines = [], total = 0, note = '';
      if (w1 && w2) { var each = n > 1 ? GC.sib2 : GC.both; lines.push(['Girls camp, both weeks' + (n > 1 ? ' x ' + n + ' (sibling rate ' + money(each) + ' each)' : ''), each * n]); note = n > 1 ? 'Sibling rate applied: 2 weeks ' + money(GC.sib2) + ' each.' : 'Both weeks price applied: ' + money(GC.both) + ' instead of ' + money(GC.weeks[0].price * 2) + '.'; }
      else if (w1 || w2) { var wk = GC.weeks[w1 ? 0 : 1], e1 = n > 1 ? GC.sib1 : wk.price; lines.push(['Girls camp, ' + wk.label.toLowerCase() + (n > 1 ? ' x ' + n + ' (sibling rate ' + money(e1) + ' each)' : ''), e1 * n]); if (n > 1) note = 'Sibling rate applied: 1 week ' + money(GC.sib1) + ' each.'; }
      if (sel.indexOf('clinic') > -1) lines.push(['Monday skill clinic' + (n > 1 ? ' x ' + n : '') + ' (sample price)', CL.price * n]);
      if (sel.indexOf('lessons') > -1) lines.push(['Lessons request', 0]);
      lines.forEach(function (l) { total += l[1]; });
      document.getElementById('campLines').innerHTML = lines.length ? lines.map(function (l) { return '<li><span>' + l[0] + '</span><span>' + (l[1] ? money(l[1]) : 'No charge') + '</span></li>'; }).join('') : '<li class="muted"><span>Tap a session above to start</span><span></span></li>';
      document.getElementById('campTotal').textContent = money(total);
      document.getElementById('campNote').textContent = note;
      var want = n - 1, have = sibBox.querySelectorAll('.fld').length;
      if (want !== have) { var h = ''; for (var i = 1; i <= want; i++) h += field('c_sib' + i, 'Sibling ' + i + ' first name and grade', 'text', 'autocomplete="off" required placeholder="Name, grade"'); sibBox.innerHTML = h; }
      return { lines: lines, total: total, sel: sel };
    };
    cf.addEventListener('change', campCalc); campCalc();
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var r = campCalc();
      if (!r.sel.length) { document.getElementById('campWhy').textContent = 'Tap at least one session.'; cf.querySelector('input[name="c_sess"]').focus(); return; }
      if (!checkReq(cf) || !checkTick('cwv', 'cwvWrap')) return;
      var rows = [['Player', val('c_first') + ' ' + val('c_last') + (+radio(cf, 'c_n') > 1 ? ' and ' + (+radio(cf, 'c_n') - 1) + ' sibling' + (+radio(cf, 'c_n') > 2 ? 's' : '') : '')]].concat(r.lines.map(function (l) { return [l[0], l[1] ? money(l[1]) : 'A coach will reach out']; })).concat([['Total', money(r.total)], ['Parent', val('c_parent')]]);
      done(cf, document.getElementById('campDone'), pass('You are signed up', 'NJ Magic camps and clinics', rows, null, 'On the real site the parent gets this as a receipt by text and email and the player lands on the camp roster.'));
    });
  }

  /* Season registration */
  var rf = document.getElementById('regForm');
  if (rf) {
    var regCalc = function () {
      var u = +radio(rf, 'uni'); document.getElementById('uniSizes').hidden = !u;
      document.getElementById('regLines').innerHTML = '<li><span>Season fee, ' + esc(val('r_team')) + '</span><span>$875</span></li>' + (u ? '<li><span>New uniform</span><span>$75</span></li>' : '') + (radio(rf, 'rpay') === 'Two payments' ? '<li class="muted"><span>Two payments of ' + money((875 + u) / 2) + '</span><span></span></li>' : '');
      document.getElementById('regTotal').textContent = money(875 + u);
      return 875 + u;
    };
    rf.addEventListener('change', regCalc); regCalc();
    rf.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkReq(rf) || !checkTick('rwv', 'rwvWrap')) return;
      done(rf, document.getElementById('regDone'), pass('Registered', 'Spring 2027 season', [['Player', val('r_first') + ' ' + val('r_last')], ['Team', val('r_team')], ['Uniform', +radio(rf, 'uni') ? 'New uniform, ' + val('r_top') : 'Has uniform'], ['Payment', radio(rf, 'rpay')], ['Season total', money(regCalc())]], null, 'On the real site the parent gets a receipt and the player shows as paid on the coach\'s team list.'));
    });
  }

  /* Contact */
  var mf = document.getElementById('msgForm');
  if (mf) mf.addEventListener('submit', function (e) {
    e.preventDefault(); if (!checkReq(mf)) return;
    done(mf, document.getElementById('msgDone'), '<div class="pass"><div class="pass__f" style="background:#fff"><b>Sample site, nothing was sent.</b> On the real site this note goes straight to Coach Monaghan. To reach the club today, call or text ' + C.phone + '.</div></div><p style="margin-top:18px"><button type="button" class="btn btn--line btn--sm" data-again>Write another</button></p>');
  });

  /* Jump to #signup after render */
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) setTimeout(function () { target.scrollIntoView(); }, 0); }
})();

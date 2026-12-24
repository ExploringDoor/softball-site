/* Creeks Baseball Club sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.CBC, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var AGES = ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function shortDate(s) { var d = dt(s); return MON[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function tel(p) { return 'tel:+1' + p.replace(/\D/g, ''); }
  function find(list, k, v) { return list.filter(function (x) { return x[k] === v; })[0]; }
  function ph(n) { return D.gallery.filter(function (g) { return g[0] === n; })[0]; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function initials(n) { return n.replace(/ (Jr\.?|Sr\.?)$/, '').split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2); }
  function teamName(t) { return t.age + ' ' + t.name; }

  /* pictures: whole photo at its own shape, opens full size. big = use the large file inline */
  function pic(n, cls, big, eager) {
    var g = ph(n);
    return '<button class="pic ' + (cls || '') + '" type="button" style="aspect-ratio:' + g[1] + '/' + g[2] + '" data-full="' + n + '" aria-label="Open photo: ' + esc(g[3]) + '"><img src="img/' + (big ? 'p' : 't') + '/' + n + '.webp" alt="' + esc(g[3]) + '" width="' + g[1] + '" height="' + g[2] + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + '></button>';
  }
  function still(n, ratio, pos) { var g = ph(n); return '<span class="still" style="aspect-ratio:' + ratio + '"><img src="img/t/' + n + '.webp" alt="' + esc(g[3]) + '" loading="lazy" style="object-position:' + (pos || '50% 50%') + '"></span>'; }

  /* The creek seam: a baseball seam that bends like a creek. Drawn once, does not move. */
  function seam(len, vertical, mid, amp, wave) {
    var p = [], st = '', i, n, x, dx, L, tx, ty;
    for (i = 0; i <= len; i += 4) { x = mid + amp * Math.sin(Math.PI * i / wave); p.push(vertical ? x.toFixed(1) + ' ' + i : i + ' ' + x.toFixed(1)); }
    for (i = 8; i < len; i += 13) {
      x = mid + amp * Math.sin(Math.PI * i / wave); dx = amp * Math.PI / wave * Math.cos(Math.PI * i / wave); L = Math.sqrt(1 + dx * dx); tx = dx / L; ty = 1 / L;
      [-1, 1].forEach(function (s) {
        var nx = ty * s, ny = -tx * s, ax = x, ay = i, bx = x + nx * 7.5 - tx * 5, by = i + ny * 7.5 - ty * 5;
        st += vertical ? 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + 'L' + bx.toFixed(1) + ' ' + by.toFixed(1) : 'M' + ay.toFixed(1) + ' ' + ax.toFixed(1) + 'L' + by.toFixed(1) + ' ' + bx.toFixed(1);
      });
    }
    return '<path class="seam__l" d="M' + p.join('L') + '"/><path class="seam__s" d="' + st + '"/>';
  }
  var SEAMH = '<div class="seam" aria-hidden="true"><svg viewBox="0 0 2000 44" width="2000" height="44">' + seam(2000, false, 22, 9, 150) + '</svg></div>';

  var NAV = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['alumni.html', 'Alumni'], ['showcase.html', 'Showcase'], ['rivertown.html', 'RiverTown']];
  var MORE = [['about.html', 'About the club'], ['news.html', 'News'], ['photos.html', 'Photos'], ['hawkball.html', 'Hawk Ball'], ['sponsors.html', 'Sponsors'], ['players.html', 'Players board'], ['register.html', 'Register'], ['questions.html', 'Questions'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    if (cur.indexOf('.') < 0) cur += '.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html" aria-label="Creeks Baseball Club home"><img src="img/logo.png" alt="Creeks Baseball Club" width="626" height="626"></a>' +
      '<span class="hd__name">Creeks Baseball Club</span><nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--red hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" type="button" aria-expanded="false" aria-controls="sheet">Menu</button></div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in"><div class="sheet__main"><a href="tryouts.html">Tryouts</a>' + NAV.map(a).join('') + '</div><div class="sheet__more">' + MORE.map(a).join('') + '</div><p>Call Joshua Barrs <a href="' + tel(C.phone) + '">' + C.phone + '</a></p></div></div>';
  }
  function footer() {
    function l(n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }
    return '<footer class="ft"><div class="wrap ft__in"><img src="img/logo.png" alt="Creeks Baseball Club" width="626" height="626" loading="lazy">' +
      '<div class="ft__c"><b>Creeks Baseball Club</b><a href="' + C.map + '">' + C.addr + '</a><a href="' + tel(C.phone) + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div>' +
      '<nav class="ft__l" aria-label="Footer">' + [['tryouts.html', 'Tryouts']].concat(NAV, MORE).map(l).join('') + l([C.fb, 'Facebook']) + l([C.ig, 'Instagram']) + '</nav></div>' +
      '<p class="ft__note">Sample site built for Creeks Baseball Club by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function top(title, sub, back) {
    return '<section class="ph"><div class="wrap">' + (back ? '<a class="ph__back" href="' + back[0] + '">' + back[1] + '</a>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></section>' + SEAMH;
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(h, p, link) { return '<div class="head"><h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function faq(list) { return '<div class="faq">' + list.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>'; }
  function field(id, label, type, x) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (x || '') + '></div>'; }
  function select(id, label, opts, cur) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option' + (o === cur ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld fld--w"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '" rows="4"></textarea></div>'; }
  function form(kind, fields, btn, done) { return '<form class="form" data-done="' + esc(done) + '" data-kind="' + kind + '"><div class="form__g">' + fields.join('') + '</div><button class="btn btn--red" type="submit">' + btn + '</button><p class="fine">Sample form. Nothing you type here is sent or saved.</p></form>'; }
  function titlesFor(k) { return D.titles.filter(function (t) { return k && t[3] === k; }); }
  function titleRow(t) { return '<li><b>' + t[0] + '</b><span>' + esc(t[1]) + '<i>' + esc(t[2]) + '</i></span></li>'; }
  function coachCard(c) { return '<a class="cc" href="coaches.html#' + c.id + '"><span class="cc__p"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" width="640" height="800" loading="lazy"></span><b>' + c.name + '</b><i>' + c.role + '</i></a>'; }
  function newsCard(n, lead) { return '<a class="nc' + (lead ? ' nc--lead' : '') + '" href="news.html?p=' + n.id + '">' + still(n.img, '3/2') + '<span class="nc__b"><time datetime="' + n.d + '">' + shortDate(n.d) + '</time><b>' + n.t + '</b><span>' + n.s + '</span></span></a>'; }
  function sponsorWall() { return '<ul class="spon">' + D.sponsors.map(function (s) { return '<li><img src="img/sponsors/' + s[0] + '.webp" alt="' + esc(s[1]) + '" loading="lazy"></li>'; }).join('') + '</ul><p class="fine">Also with us: ' + D.sponsorsText.join('; ') + '.</p>'; }
  function cta() { return '<section class="cta"><div class="wrap"><h2>Want to be a Riverhawk?</h2><p>Fall tryouts set the 12U Cooperstown teams. Spring tryouts are in November. Pick an age and see how it works.</p><div class="row"><a class="btn btn--white" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="contact.html">Ask a question</a></div></div></section>'; }

  /* Signature: the creek runs from 7U down to 14U, then on to showcase and college ball */
  function creek() {
    var H = 96, n = AGES.length + 2;
    var rows = AGES.map(function (a) {
      return '<li><span class="ck__a">' + a + '</span><span class="ck__t">' + D.teams.filter(function (t) { return t.age === a; }).map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.name + '</a>'; }).join('') + '</span></li>';
    });
    rows.push('<li class="ck__end"><span class="ck__a">HS</span><span class="ck__t"><a href="showcase.html">CBC Showcase, classes of 2028 to 2030</a></span></li>');
    rows.push('<li class="ck__end"><span class="ck__a">Next</span><span class="ck__t"><a href="alumni.html">' + D.alumni.length + ' names on the alumni wall</a></span></li>');
    return '<div class="ck"><svg class="ck__s" width="64" height="' + H * n + '" viewBox="0 0 64 ' + H * n + '" aria-hidden="true">' + seam(H * n, true, 32, 15, H) + '</svg><ol>' + rows.join('') + '</ol></div>';
  }

  var P = {};

  P.home = function () {
    return '<section class="hero"><div class="hero__pic">' + pic('homeplate', '', true, true) + '</div><div class="hero__txt"><h1>25 years of Riverhawks baseball</h1><p>Travel baseball in Saint Johns, Florida. Sixteen teams, 7U to 14U, all based at RiverTown Fields.</p><div class="row"><a class="btn btn--red" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Tryouts</a></div></div></section>' +
      '<a class="bar" href="hawkball.html"><span><b>Hawk Ball, Friday, January 29</b> ' + (new Date() < new Date(2027, 0, 1) ? 'Tickets go from $100 to $125 on January 1.' : 'Our 25 year party at The Clay Theatre.') + '</span><em>Get details</em></a>' +
      sec('', '<div class="two two--creek"><div>' + head('Find your team', 'Two teams at every age. Tap a coach to see the Spring 2027 roster.') + creek() + '</div><div class="stick">' + pic('dugout') + pic('mound') + pic('infield') + '</div></div>') +
      '<section class="sec dark"><div class="wrap"><div class="two two--mid"><div class="win"><p class="win__n">44</p><h2>Perfect Game titles since 2017</h2><p>Add 43 runner-up finishes and 74 third places, and CBC teams have finished in the top three 161 times.</p><ul class="tl">' + D.titles.slice(0, 5).map(titleRow).join('') + '</ul><a class="lnk" href="schedule.html#titles">All 44 titles, year by year</a></div>' + pic('pg-champs', '', true) + '</div><div class="pair">' + pic('northfl') + pic('elite8') + '</div><p class="fine">Title counts from the Creeks Baseball Club page on Perfect Game, December 24, 2026. The banner photos are from USSSA events.</p></div></section>' +
      '<section class="rt"><img src="img/p/stadium.webp" alt="The Stadium Field at RiverTown under the lights" width="1500" height="1125" loading="lazy"><div class="wrap rt__b"><h2>Home is RiverTown</h2><p>Four fields off State Road 13, including the Stadium Field. Opening Day here brings more than a thousand people.</p><a class="btn btn--red" href="rivertown.html">See the park</a></div></section>' +
      sec('', head('Coaches who played, and still coach', 'Many of them are on staff at the high schools your son may play for.', ['coaches.html', 'All 12 coaches']) + '<div class="swipe" tabindex="0" aria-label="Coaches, swipe sideways">' + D.coaches.map(coachCard).join('') + '</div>') +
      '<section class="sec red"><div class="wrap">' + head(D.alumni.length + ' alumni on the wall', 'From junior college to the pros. These started on our fields.', ['alumni.html', 'See every name']) + '<div class="swipe swipe--5" tabindex="0" aria-label="Alumni, swipe sideways">' + D.alumniCards.map(alumCard).join('') + '</div></div></section>' +
      sec('', head('Around the club', '', ['news.html', 'All news']) + '<div class="ncs">' + D.news.slice(0, 3).map(function (n, i) { return newsCard(n, i === 0); }).join('') + '</div>') +
      sec('soft', head('Thank you to our sponsors', '', ['sponsors.html', 'Become a sponsor']) + sponsorWall()) + cta();
  };

  P.teams = function () {
    return top('Teams', 'Spring 2027. Sixteen teams, named for their head coaches.') +
      sec('', '<div class="jump" role="navigation" aria-label="Jump to an age">' + AGES.map(function (a) { return '<a href="#a' + a + '">' + a + '</a>'; }).join('') + '</div>' + AGES.map(function (a) {
        return '<section class="ag" id="a' + a + '"><h2>' + a + '</h2><div class="ag__t">' + D.teams.filter(function (t) { return t.age === a; }).map(function (t) {
          var n = titlesFor(t.coach).length;
          return '<a class="tm" href="team.html?t=' + t.id + '"><span class="tm__p">' + (t.coach ? '<img src="img/coaches/' + t.coach + '.webp" alt="" width="640" height="800" loading="lazy">' : '<img class="tm__l" src="img/logo.png" alt="" width="626" height="626" loading="lazy">') + '</span><span class="tm__b"><b>' + t.name + '</b><i>' + t.roster.length + ' players</i>' + (n ? '<i>' + n + ' Perfect Game title' + (n > 1 ? 's' : '') + ' under this name</i>' : '') + '</span></a>';
        }).join('') + '</div></section>';
      }).join('')) + '<section class="sec dark"><div class="wrap two two--mid"><div>' + head('After 14U', 'CBC Showcase Baseball is the new high school program, for the classes of 2028, 2029 and 2030.') + '<a class="btn btn--red" href="showcase.html">About Showcase</a></div>' + pic('lights') + '</div></section>' + cta();
  };

  P.team = function () {
    var t = find(D.teams, 'id', qs('t')) || D.teams[0], c = t.coach && find(D.coaches, 'id', t.coach), key = t.coach || (t.id === '11u-houck' ? 'houck' : '');
    var ti = titlesFor(t.coach), rec = D.records.filter(function (r) { return r[0] === key; }), hon = D.honors[t.id] || [];
    var sib = D.teams.filter(function (x) { return x.age === t.age && x.id !== t.id; })[0], slots = D.tryouts.filter(function (s) { return s.f.some(function (f) { return f[0] === t.age; }); });
    document.title = teamName(t) + ' Riverhawks | Creeks Baseball Club';
    var half = Math.ceil(t.roster.length / 2);
    return '<section class="th"><div class="wrap th__in"><div><a class="ph__back" href="teams.html#a' + t.age + '">All teams</a><p class="th__a">' + t.age + '</p><h1>' + t.name.replace('/', ' / ') + '</h1><p>' + (c ? 'Coach ' + c.name : t.hc ? 'Coach ' + t.hc : 'Creeks Baseball Club Riverhawks') + '. Spring 2027.</p></div>' + (c ? '<img src="img/coaches/' + t.coach + '.webp" alt="Coach ' + esc(c.name) + '" width="640" height="800">' : '<img class="th__l" src="img/logo.png" alt="" width="626" height="626">') + '</div></section>' + SEAMH +
      sec('', '<div class="two two--top"><div>' + head('Spring 2027 roster', t.roster.length + ' players, as posted by the club on December 2.') + '<div class="rost">' + [t.roster.slice(0, half), t.roster.slice(half)].map(function (r) { return '<ul>' + r.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>'; }).join('') + '</div><p class="fine">Jersey numbers and positions drop in next to each name when the coach has them.</p></div><div>' +
        (c && !c.soon ? '<h3>From Coach ' + c.name.split(' ')[1] + '</h3><p>' + c.phil + '</p><a class="lnk" href="coaches.html#' + c.id + '">Full bio</a>' : '') +
        (rec.length ? '<h3>Perfect Game record</h3><ul class="kv">' + rec.map(function (r) { return '<li><span>' + r[1] + ', ' + r[2] + '</span><b>' + r[3] + '</b></li>'; }).join('') + '</ul>' : '') +
        (hon.length ? '<h3>Event honors</h3><ul class="hon">' + hon.map(function (h) { return '<li><b>' + esc(h[0]) + '</b><span>' + h[1] + ', ' + h[2] + '</span></li>'; }).join('') + '</ul>' : '') +
        '<h3>Home field</h3><p>RiverTown Fields. ' + (slots.length ? 'At spring tryouts, ' + t.age + ' was on Field ' + slots[0].f.filter(function (f) { return f[0] === t.age; })[0][1] + '.' : '12U teams are picked in the fall and stay together through spring.') + '</p><a class="lnk" href="' + C.map + '">Directions</a></div></div>') +
      (ti.length ? '<section class="sec dark"><div class="wrap">' + head(ti.length + ' title' + (ti.length > 1 ? 's' : '') + ' under the ' + t.name + ' name', 'First place finishes on Perfect Game by CBC teams listed under this name, all ages.') + '<ul class="tl tl--2">' + ti.map(titleRow).join('') + '</ul><p class="fine">Highlights only. Source: Perfect Game, December 24, 2026.</p></div></section>' : '') +
      sec('soft', head('Spring schedule ' + smp(), 'Made up rows to show the layout. The coach\'s real tournaments go here.') + sampleSched(t.age)) +
      sec('', '<div class="row">' + (sib ? '<a class="btn btn--ink" href="team.html?t=' + sib.id + '">Other ' + t.age + ' team: ' + sib.name + '</a>' : '') + '<a class="btn btn--out" href="contact.html?team=' + t.id + '">Ask about this team</a></div>');
  };
  function sampleSched(a) {
    return '<ul class="ev ev--s">' + [['Feb 13 to 14', 'Weekend tournament', 'RiverTown Fields'], ['Mar 6 to 7', 'Weekend tournament', 'Location to be set'], ['Apr 10 to 11', 'Weekend tournament', 'RiverTown Fields']].map(function (r) { return '<li><b>' + r[0] + '</b><span>' + (a ? a + ' ' : '') + r[1].toLowerCase() + '<i>' + r[2] + '</i></span>' + smp() + '</li>'; }).join('') + '</ul>';
  }

  P.schedule = function () {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var up = D.events.filter(function (e) { return dt(e.d) >= today; }), past = D.events.filter(function (e) { return dt(e.d) < today; });
    function ev(e) { var d = dt(e.d); return '<li><span class="ev__d"><b>' + d.getDate() + '</b>' + MON[d.getMonth()].slice(0, 3) + '</span><span><strong>' + e.title + '</strong><i>' + DAY[d.getDay()] + '. ' + e.time + '. ' + e.where + '.</i>' + e.text + ' <a class="lnk" href="' + e.link + '">' + e.lt + '</a></span></li>'; }
    var yrs = []; D.titles.forEach(function (t) { if (yrs.indexOf(t[0]) < 0) yrs.push(t[0]); });
    return top('Schedule and results', 'Club events, team records and every Perfect Game title.') +
      sec('', '<div class="two two--top"><div>' + head('Coming up') + (up.length ? '<ul class="ev">' + up.map(ev).join('') + '</ul>' : '<p>The next event will be posted here.</p>') + '<p class="note">Opening Day at RiverTown usually lands at the end of January. The date goes here as soon as the club sets it.</p></div><div>' + head('Just finished') + '<ul class="ev">' + past.map(ev).join('') + '</ul></div></div>') +
      sec('soft', head('Team tournaments ' + smp(), 'Made up rows to show the layout. Pick your team and see only its weekends.') + sampleSched('')) +
      sec('', '<div class="two two--top"><div>' + head('Under the lights, November 11', 'The Military Appreciation Night lineup at RiverTown.') + '<ul class="ng">' + D.nightGames.map(function (g) { return '<li><i>' + g[0] + ', ' + g[1] + '</i><b>' + g[2] + '</b> vs <b>' + g[3] + '</b></li>'; }).join('') + '</ul></div><div>' + head('Perfect Game records') + '<ul class="kv">' + D.records.map(function (r) { var c = find(D.coaches, 'id', r[0]); return '<li><span>' + r[2] + ' ' + (c ? c.name.split(' ').slice(1).join(' ') : 'Houck') + ', ' + r[1] + '</span><b>' + r[3] + '</b></li>'; }).join('') + '</ul><p class="fine">Highlights, read on Perfect Game December 24, 2026. The 2027 season is still being played.</p></div></div>') +
      '<section class="sec dark" id="titles"><div class="wrap">' + head('44 Perfect Game titles', 'Tap a year.') + '<div class="chips" id="yrs">' + yrs.map(function (y, i) { return '<button type="button" class="chip" data-y="' + y + '" aria-pressed="' + (i === 0) + '">' + y + ' <i>' + D.titles.filter(function (t) { return t[0] === y; }).length + '</i></button>'; }).join('') + '</div><ul class="tl tl--2" id="tlist"></ul><p class="fine">First place finishes listed on the club\'s Perfect Game page.</p></div></section>';
  };

  P.coaches = function () {
    function list(h, a) { return a ? '<h3>' + h + '</h3><ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : ''; }
    return top('Coaches', 'Paid coaches who played in college or beyond. That lets you just be Mom or Dad at the ballpark.') +
      sec('', '<div class="bios">' + D.coaches.map(function (c) {
        return '<article class="bio" id="' + c.id + '"><img src="img/coaches/' + c.id + '.webp" alt="' + esc(c.name) + '" width="640" height="800" loading="lazy"><div><h2>' + c.name + '</h2><p class="bio__r">' + c.role + '</p>' + (c.phil ? '<p>' + c.phil + '</p>' : '') + (c.soon ? '<p>The club lists his full bio as coming soon. It goes here.</p>' : '') + '<details' + (c.soon ? ' open' : '') + '><summary>Playing and coaching</summary>' + list('Played', c.played) + list('Coached', c.coached) + list('Honors', c.honors) + (c.mem ? '<h3>Favorite baseball memory</h3><p>' + c.mem + '</p>' : '') + (c.fav ? '<h3>Favorite team</h3><p>' + c.fav + '</p>' : '') + '</details>' + (c.team ? '<a class="lnk" href="team.html?t=' + c.team + '">' + teamName(find(D.teams, 'id', c.team)) + ' roster</a>' : '') + '</div></article>';
      }).join('') + '</div><p class="note">Coaches Kachan, Patrick, Santiago, Moon, Quintero, Hein, Winters and Houck also lead Spring 2027 teams. Their photos and bios slot in here.</p>') + cta();
  };

  function alumCard(a) { return '<div class="ac"><span><img src="' + a[3] + '" alt="' + esc(a[0]) + '" width="400" height="500" loading="lazy"></span><b>' + a[0] + '</b><i>' + a[1] + '</i>' + (a[2] ? '<small>' + a[2] + '</small>' : '') + '</div>'; }
  P.alumni = function () {
    return top('Alumni', D.alumni.length + ' Riverhawks who went on to play in college or the pros.') +
      '<section class="sec dark"><div class="wrap"><div class="two two--mid two--flip"><div>' + head('On to the pros') + '<ul class="pro">' + D.pros.map(function (p) { return '<li><b>' + p[0] + '</b><span>' + (p[1] ? p[1] + ', then ' : '') + p[2] + '</span></li>'; }).join('') + '</ul><p class="fine">Clubs as listed on the CBC alumni wall and in Coach Marabell\'s bio.</p></div>' + pic('alumni-day', '', true) + '</div></div></section>' +
      sec('', head('Then and now', 'Four of them came back to coach here.') + '<div class="acs">' + D.alumniCards.map(alumCard).join('') + '</div>') +
      sec('soft', head('The alumni wall') + '<div class="fld fld--s"><label for="aq">Find a name or a college</label><input id="aq" type="search" placeholder="Try Flagler or Calabro" autocomplete="off"></div><p class="fine" id="acount" aria-live="polite"></p><ul class="wall" id="wall"></ul>') +
      sec('', head('Back in the day') + '<div class="mas">' + ['trophy', 'fl-champs', 'field-one', 'opening-crowd', 'purple', 'truist', 'friends'].map(function (n) { return pic(n); }).join('') + '</div>') +
      sec('soft', '<div class="two two--top"><div>' + head('Did we miss you?', 'Tell us where you are playing, or where you played.') + '</div>' + form('alumni', [field('an', 'Your name', 'text', 'required'), field('ac', 'College', 'text', 'required'), field('ay', 'Last CBC season'), field('ae', 'Email', 'email', 'required')], 'Add me to the wall', 'Thanks. On the real site the club would get this and add you.') + '</div>');
  };

  P.showcase = function () {
    return top('CBC Showcase', 'High school baseball for the classes of 2028, 2029 and 2030. Announced December 1, 2026.') +
      sec('', '<div class="two two--mid"><div>' + head('From 14U to college', 'CBC Showcase Baseball is a new program, launched through an affiliation with Coalition Baseball Club. It gives a CBC player a clear path from youth ball, through high school, to college.') + '<p>The mission is to prepare student athletes for the next level, on the field and in the classroom.</p></div>' + pic('signal', '', true) + '</div>') +
      '<section class="sec dark"><div class="wrap">' + head('What it is built to do') + '<ol class="steps"><li><b>Train</b> Professional instruction and experienced coaches.</li><li><b>Compete</b> High level tournaments across the Southeast and beyond.</li><li><b>Get seen</b> Recruiting guidance, and relationships with college coaches.</li><li><b>Grow up</b> Academics, leadership, integrity and discipline.</li></ol></div></section>' +
      sec('', '<div class="two two--top"><div>' + head('Showcase tryouts', 'Tryouts were set for December 19 at 9:00 AM at Bolles High School, for the classes of 2028, 2029 and 2030.') + '<p>Missed it? Send your details and ask about open spots.</p><a class="lnk" href="players.html">See the players board for college coaches</a></div>' + form('showcase', [field('sn', 'Player name', 'text', 'required'), select('sy', 'Graduation year', ['2028', '2029', '2030']), field('sp', 'Positions', 'text'), field('sg', 'Parent name', 'text', 'required'), field('se', 'Parent email', 'email', 'required'), field('st', 'Parent phone', 'tel')], 'Ask about Showcase', 'Thanks. On the real site this goes straight to the showcase staff.') + '</div>');
  };

  P.players = function () {
    return top('Players board', 'For college coaches. CBC Showcase players, by class.') +
      sec('', '<div class="chips" id="cls">' + ['All', '2028', '2029', '2030'].map(function (y, i) { return '<button type="button" class="chip" data-y="' + y + '" aria-pressed="' + (i === 0) + '">' + (i ? 'Class of ' + y : 'All classes') + '</button>'; }).join('') + '</div><div id="pb"></div><p class="note">The showcase program is brand new and the club has not posted its first rosters, so no player names were made up. One sample player shows how each page works.</p>') +
      '<section class="sec dark"><div class="wrap two two--mid"><div>' + head('College coaches', 'Call the club about any player.') + '<div class="row"><a class="btn btn--red" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">Email</a></div></div>' + pic('slide') + '</div></section>';
  };
  P.player = function () {
    return '<section class="th"><div class="wrap th__in"><div><a class="ph__back" href="players.html">Players board</a><p class="th__a">2028</p><h1>Sample Player</h1><p>Shortstop and pitcher. ' + smp('Everything on this page is a sample') + '</p></div><img class="th__l" src="img/logo.png" alt="" width="626" height="626"></div></section>' + SEAMH +
      sec('', '<div class="two two--top"><div>' + head('At a glance ' + smp()) + '<ul class="kv"><li><span>Class</span><b>2028</b></li><li><span>Positions</span><b>SS, RHP</b></li><li><span>Bats / throws</span><b>R / R</b></li><li><span>60 yard dash</span><b>6.9</b></li><li><span>Exit velocity</span><b>91 mph</b></li><li><span>Infield velocity</span><b>84 mph</b></li></ul></div><div>' + head('Where to see him ' + smp()) + '<ul class="ev ev--s"><li><b>Jun 11</b><span>Showcase tournament<i>Location to be set</i></span></li><li><b>Jul 9</b><span>Showcase tournament<i>Location to be set</i></span></li></ul><h3>Contact</h3><p>College coaches reach the club first, never the player.</p><a class="btn btn--red" href="' + tel(C.phone) + '">Call the club</a></div></div>');
  };

  P.tryouts = function () {
    return top('Tryouts', 'Two a year at RiverTown Fields. Fall sets the Cooperstown teams, November sets the spring teams.') +
      sec('', head('How old is your player?', 'Tap his age group.') + '<div class="ages" id="ages">' + AGES.map(function (a) { return '<button type="button" data-a="' + a + '" aria-pressed="false">' + a + '</button>'; }).join('') + '</div><div id="ageout" aria-live="polite"></div>') +
      sec('soft', '<div class="two two--top"><div>' + head('Good to know') + '<ul class="ticks"><li>Get there at least 45 minutes early.</li><li>A tryout shirt is provided.</li><li>Trying out for two age groups? Each one has its own registration fee.</li><li>We encourage players to stay in their age group. Playing up otherwise means making the A team.</li><li>12U Cooperstown teams are picked in the fall and stay together through spring.</li></ul></div><div>' + head('Get told first', 'Leave your details and we will let you know when the next tryout opens.') + form('tryout', [field('tn', 'Player name', 'text', 'required'), select('ta', 'Age group', AGES), field('tg', 'Parent name', 'text', 'required'), field('te', 'Parent email', 'email', 'required'), field('tp', 'Parent phone', 'tel'), select('tc', 'Played for CBC before?', ['No, new to CBC', 'Yes, returning'])], 'Tell me first', 'You are on the list. On the real site you would get an email when tryouts open.') + '</div></div>') +
      sec('', head('Tryout questions') + faq([D.faq[1], D.faq[2], D.faq[3]]));
  };

  P.register = function () {
    return top('Register', 'What signing up for a season could look like on a phone. ' + smp()) +
      sec('', '<div class="two two--top"><div>' + head('Season sign up') + form('register', [select('ra', 'Team', D.teams.map(teamName)), select('rs', 'Season', ['Spring 2027', 'Fall 2027']), field('rn', 'Player name', 'text', 'required'), field('rb', 'Birth date', 'date'), field('rg', 'Parent name', 'text', 'required'), field('re', 'Parent email', 'email', 'required'), field('rp', 'Parent phone', 'tel', 'required'), select('rz', 'Jersey size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L'])], 'Finish sign up', 'Signed up. On the real site you would get a receipt and your coach would see it right away.') + '</div><div>' + head('Need help with fees?') + '<p>The Howard Frank Scholarship Fund has provided more than $12,000 to CBC families since 2024. It can cover registration, uniforms and required gear, and team costs.</p><a class="lnk" href="contact.html">Ask the club about it</a>' + pic('gate') + '</div></div>');
  };

  P.rivertown = function () {
    return top('RiverTown Fields', 'Home of the Riverhawks. Four fields in northwest St. Johns County, right off State Road 13.') +
      '<div class="full"><img src="img/p/stadium.webp" alt="The Stadium Field at RiverTown under the lights" width="1500" height="1125"></div>' +
      sec('', '<div class="two two--top"><div>' + head('The park', 'The Stadium Field is the heart of it. We practice here and host tournaments for teams from around the region. Opening Day at the end of January brings more than a thousand parents, grandparents and friends.') + '<p>We also practice at Kehoe Fields, behind Hickory Creek Elementary School on Greenbrier Road.</p></div><div class="box"><h3>Getting here</h3><p>' + C.addr + '</p><a class="btn btn--red" href="' + C.map + '">Open in Maps</a></div></div><div class="pair pair--3">' + ['track', 'sign', 'lights'].map(function (n) { return pic(n); }).join('') + '</div>') +
      '<section class="sec dark"><div class="wrap">' + head('More than $165,000 put back in', 'Since 2023, sponsors and families have paid for all of this.') + '<ul class="up">' + D.upgrades.map(function (u) { return '<li><b>' + u[0] + '</b>' + u[1] + '</li>'; }).join('') + '</ul></div></section>' +
      sec('', '<div class="two two--mid"><div>' + head('Next: covered cages', 'A $250,000 project for year round, weather proof training. The down payment is in, and the club is working with the County on permits.') + '<a class="btn btn--red" href="sponsors.html">Help build it</a></div>' + pic('base', '', true) + '</div>');
  };

  P.about = function () {
    return top('About the club', 'Travel baseball in Northeast Florida for 25 years, starting at 7U.') +
      sec('', '<div class="two two--mid"><div>' + head('Development first', 'We let players learn more than one position. It makes them better athletes, and it is what a high school coach is looking for when a kid tries out.') + '<p>Sportsmanship, character and commitment matter just as much. Those are skills that last after baseball.</p><p>Our coaches are paid and experienced. Most played in college, and many coach at area high schools.</p></div>' + pic('circle') + '</div>') +
      '<section class="sec dark"><div class="wrap two two--mid">' + pic('kneel', '', true) + '<div>' + head('We help teams get to Cooperstown', 'CBC has three Cooperstown tickets for three 12U teams, and gives direct financial support to help players make the trip.') + '<a class="lnk" href="questions.html">How it works</a></div></div></section>' +
      sec('', head('We are a family', 'Teammates are like brothers here. So many graduates come back as volunteers, fans and coaches.') + '<div class="pair">' + pic('talk') + pic('sunset') + '</div>') +
      sec('soft', '<div class="two two--top"><div>' + head('Board of directors') + '<ul class="bd">' + D.board.map(function (b) { return '<li>' + (b[2] ? '<img src="img/coaches/' + b[2] + '.webp" alt="' + esc(b[0]) + '" width="640" height="800" loading="lazy">' : '<span>' + initials(b[0]) + '</span>') + '<div><b>' + b[0] + '</b><i>' + b[1] + '</i></div></li>'; }).join('') + '</ul></div><div>' + head('Tom Kehoe Award', 'For sweat equity. It goes to people who act without being asked and help the whole club, not just one team.') + '<p class="names">' + D.kehoe.join(', ') + '</p></div></div>') + cta();
  };
  P.questions = function () { return top('Questions', 'Straight answers for new families.') + sec('', faq(D.faq)) + cta(); };

  P.photos = function () { return top('Photos', D.gallery.length + ' pictures from RiverTown and beyond. Tap one to see it full size.') + sec('', '<div class="mas">' + D.gallery.map(function (g, i) { return pic(g[0], '', false, i < 10); }).join('') + '</div><p class="note">More on the club\'s <a href="' + C.fb + '">Facebook</a> and <a href="' + C.ig + '">Instagram</a>.</p>'); };

  P.news = function () {
    var n = find(D.news, 'id', qs('p'));
    if (!n) return top('News', 'What is going on around the club.') + sec('', '<div class="ncs">' + D.news.map(function (x, i) { return newsCard(x, i === 0); }).join('') + '</div>');
    document.title = n.t + ' | Creeks Baseball Club';
    return top(n.t, shortDate(n.d), ['news.html', 'All news']) + sec('', '<article class="art">' + pic(n.img, '', true) + n.b.map(function (p) { return '<p>' + p + '</p>'; }).join('') + (n.link ? '<a class="btn btn--red" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + (n.pics.length ? '<div class="mas mas--2">' + n.pics.map(function (x) { return pic(x); }).join('') + '</div>' : '') + '<p class="fine">Shortened from the club\'s own post.</p></article>') +
      sec('soft', head('More news') + '<div class="ncs ncs--3">' + D.news.filter(function (x) { return x !== n; }).slice(0, 3).map(function (x) { return newsCard(x); }).join('') + '</div>');
  };

  P.hawkball = function () {
    var late = new Date() >= new Date(2027, 0, 1), price = late ? 125 : 100;
    return '<section class="hb"><div class="wrap hb__in"><div><img class="hb__l" src="img/hawkball.png" alt="Hawk Ball" width="900" height="260"><h1>The 25 year party</h1><p class="hb__d">Friday, January 29, 6:00 to 10:00 PM<br>The Clay Theatre, Green Cove Springs</p><p>The 6th annual Hawk Ball. Think CBC movie premiere, in red, black and white.</p></div>' + pic('clay', '', true, true) + '</div></section>' + SEAMH +
      sec('', '<div class="two two--top"><div>' + head('Plan your night', 'Real prices from the club. This page adds it up for you.') +
        '<form class="form buy" id="ball" data-price="' + price + '"><fieldset><legend>Party tickets, ' + money(price) + ' each</legend>' + step('bt', 'Tickets', 2) + '<p class="fine">' + (late ? '$125 each through January 27, or until sold out.' : '$100 each until January 1, then $125.') + ' Only 200 will be sold, and none at the door.</p></fieldset><fieldset><legend>Raffle tickets</legend>' + step('r10', '$10 raffle', 0) + step('r25', '$25 raffle', 0) + step('r50', '$50 raffle', 0) + select('rt', 'Credit the raffle to a team', ['No team'].concat(D.teams.map(teamName))) + '</fieldset><p class="tot"><span>Total</span><b id="tot"></b></p><button class="btn btn--red" type="submit">Reserve</button><p class="fine">Sample. Nothing is sent and no card is taken.</p></form></div><div>' + pic('dance') + pic('booth') + '<h3>Where the real tickets are</h3><p>The club sells tickets and raffles on its OneCause page.</p><a class="lnk" href="' + C.ballTickets + '">Go to the club\'s ticket page</a></div></div>') +
      sec('soft', '<div class="two two--top"><div>' + head('Good to know') + faq(D.ballFaq) + '</div>' + pic('letters') + '</div>');
  };
  function step(id, label, v) { return '<div class="stp"><span id="' + id + 'l">' + label + '</span><button type="button" data-s="-1" data-for="' + id + '" aria-label="Fewer, ' + label + '">&minus;</button><output id="' + id + '" aria-labelledby="' + id + 'l">' + v + '</output><button type="button" data-s="1" data-for="' + id + '" aria-label="More, ' + label + '">+</button></div>'; }

  P.sponsors = function () {
    var tiers = [['Rivertown Sponsor Board', 500], ['Minor League Package', 750], ['Major League Package', 1000]];
    return top('Sponsors', 'Local businesses keep our fields sharp and our fees down.') + sec('', sponsorWall()) +
      '<section class="sec dark"><div class="wrap">' + head('Put your name at RiverTown', 'Contributions are tax-deductible and first come, first served. Packages can support a team, a player or the whole club.') + '<div class="tiers" id="tiers">' + tiers.map(function (t, i) { return '<button type="button" data-t="' + t[0] + '" aria-pressed="' + (i === 1) + '"><b>' + money(t[1]) + '</b>' + t[0] + '</button>'; }).join('') + '</div><p>The club reports 500+ players a year, 5,000+ website visits a month and 8,000 to 10,000 social media views a week.</p></div></section>' +
      sec('', '<div class="two two--top"><div>' + head('Talk to us') + '<p>Email <a href="mailto:' + C.sponsorEmail + '">' + C.sponsorEmail + '</a>, or send this and we will call you.</p><h3>Howard Frank Scholarship Fund</h3><p>Prefer to help a player directly? This fund has provided more than $12,000 to families since 2024, for registration, uniforms and team costs.</p>' + pic('base') + '</div>' + form('sponsor', [field('sb', 'Business name', 'text', 'required'), select('sk', 'Package', tiers.map(function (t) { return t[0]; }).concat(['Scholarship fund', 'Covered cages project']), 'Minor League Package'), field('sw', 'Your name', 'text', 'required'), field('sm', 'Email', 'email', 'required'), field('sh', 'Phone', 'tel'), select('sx', 'Credit a team', ['Whole club'].concat(D.teams.map(teamName)))], 'Send it', 'Thanks. On the real site this goes to the sponsorship inbox.') + '</div>');
  };

  P.contact = function () {
    var t = find(D.teams, 'id', qs('team'));
    return top('Contact', 'Call, email or send a note.') +
      sec('', '<div class="two two--top"><div><ul class="ct"><li><i>' + C.phoneWho + '</i><a href="' + tel(C.phone) + '">' + C.phone + '</a></li><li><i>' + C.phone2Who + '</i><a href="' + tel(C.phone2) + '">' + C.phone2 + '</a></li><li><i>Email the club</i><a class="ct__e" href="mailto:' + C.email + '">' + C.email + '</a></li><li><i>Fields</i><a class="ct__e" href="' + C.map + '">' + C.addr + '</a></li><li><i>Mail</i><span>' + C.mail + '</span></li><li><i>Team gear</i><a class="ct__e" href="' + C.swag + '">CBC fan wear shop</a></li></ul>' + pic('sign') + '</div>' +
        form('contact', [field('cn', 'Your name', 'text', 'required'), field('ce', 'Email', 'email', 'required'), select('ct', 'About', ['A general question', 'Tryouts', 'Showcase', 'Sponsorship', 'Hawk Ball', 'Scholarship help'].concat(D.teams.map(teamName)), t && teamName(t)), area('cm', 'Your message')], 'Send message', 'Thanks. On the real site this goes to the club\'s inbox.') + '</div>');
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<dialog class="lb" id="lb" aria-label="Photo"><button type="button" class="lb__x">Close</button><img alt=""><p></p><div class="lb__n"><button type="button" data-n="-1">Back</button><button type="button" data-n="1">Next</button></div></dialog>';
  function $(s) { return document.querySelector(s); }
  function all(s) { return [].slice.call(document.querySelectorAll(s)); }

  var mb = $('#menuBtn'), sh = $('#sheet');
  function menu(o) { sh.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('lock', o); }
  mb.onclick = function () { menu(sh.hidden); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sh.hidden) { menu(false); mb.focus(); } });
  sh.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });

  /* big logo at the top of a page, smaller once you scroll so it never covers the text */
  var hd = $('.hd');
  function shrink() { hd.classList.toggle('hd--sm', window.scrollY > 60); }
  window.addEventListener('scroll', shrink, { passive: true }); shrink();

  /* photo viewer */
  var lb = $('#lb'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; var g = ph(set[at]), im = lb.querySelector('img'); im.src = 'img/p/' + g[0] + '.webp'; im.alt = g[3]; lb.querySelector('p').textContent = g[3]; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-full]'); if (!b) return;
    set = []; all('[data-full]').forEach(function (x) { var k = x.getAttribute('data-full'); if (set.indexOf(k) < 0) set.push(k); });
    show(set.indexOf(b.getAttribute('data-full'))); lb.showModal();
  });
  lb.addEventListener('click', function (e) { var n = e.target.getAttribute('data-n'); if (n) show(at + +n); else if (e.target.tagName !== 'IMG') lb.close(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });

  /* sample forms */
  function done(f, msg) { var d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; d.innerHTML = '<b>Got it.</b><p>' + esc(msg) + '</p><p class="fine">This is a sample site. Nothing was sent.</p>'; f.replaceWith(d); d.focus(); }
  all('form[data-done]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); done(f, f.getAttribute('data-done')); }); });

  function press(box, btn) { [].forEach.call(box.children, function (b) { b.setAttribute('aria-pressed', b === btn); }); }
  if (page === 'schedule') {
    var drawY = function (y) { $('#tlist').innerHTML = D.titles.filter(function (t) { return String(t[0]) === y; }).map(titleRow).join(''); };
    drawY(String(D.titles[0][0]));
    $('#yrs').onclick = function (e) { var b = e.target.closest('button'); if (b) { press(this, b); drawY(b.getAttribute('data-y')); } };
  }
  if (page === 'alumni') {
    var list = D.alumni.slice().sort(function (a, b) { var x = a[0].split(' ').pop(), y = b[0].split(' ').pop(); return x < y ? -1 : x > y ? 1 : 0; });
    var draw = function () { var q = $('#aq').value.trim().toLowerCase(), r = list.filter(function (a) { return (a[0] + ' ' + a[1]).toLowerCase().indexOf(q) > -1; }); $('#wall').innerHTML = r.map(function (a) { return '<li><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></li>'; }).join(''); $('#acount').textContent = r.length ? r.length + (r.length === 1 ? ' name' : ' names') : 'No match. Try part of a name or college.'; };
    $('#aq').oninput = draw; draw();
  }
  if (page === 'players') {
    var pb = function (y) { $('#pb').innerHTML = (y === 'All' || y === '2028') ? '<a class="pl" href="player.html"><span>2028</span><div><b>Sample Player</b><i>SS, RHP. Bats right, throws right.</i></div>' + smp() + '</a>' : '<p class="pl pl--e">The first class of ' + y + ' players will be listed here.</p>'; };
    pb('All'); $('#cls').onclick = function (e) { var b = e.target.closest('button'); if (b) { press(this, b); pb(b.getAttribute('data-y')); } };
  }
  if (page === 'tryouts') {
    var pick = function (a) {
      var sl = D.tryouts.filter(function (s) { return s.f.some(function (f) { return f[0] === a; }); }), tm = D.teams.filter(function (t) { return t.age === a; });
      $('#ageout').innerHTML = '<div class="ao"><div><h3>' + a + (sl.length ? ' at the last tryout' : ' is picked in the fall') + '</h3><ul class="kv">' + sl.map(function (s) { return '<li><span>' + longDate(s.d) + '<br>' + s.t + '</span><b>Field ' + s.f.filter(function (f) { return f[0] === a; })[0][1] + '</b></li>'; }).join('') + '</ul><p>Spring 2027 teams are set. ' + (a === '12U' ? 'The 12U Cooperstown teams are always picked at fall tryouts, so 12U had no November session. Next up is the fall tryout, date to be announced.' : a === '11U' ? 'Next is fall. If your son will be 12U then, that is the Cooperstown tryout.' : 'Next up is the fall tryout, date to be announced.') + '</p></div><div><h3>' + a + ' teams now</h3>' + tm.map(function (t) { return '<a class="btn btn--out" href="team.html?t=' + t.id + '">' + teamName(t) + '</a>'; }).join('') + '</div></div>';
      var s = $('#ta'); if (s) s.value = a;
    };
    $('#ages').onclick = function (e) { var b = e.target.closest('button'); if (b) { press(this, b); pick(b.getAttribute('data-a')); } };
    press($('#ages'), $('#ages').firstChild); pick('7U');
  }
  if (page === 'hawkball') {
    var bf = $('#ball'), price = +bf.getAttribute('data-price'), v = function (i) { return +$('#' + i).textContent; };
    var sum = function () { var t = v('bt') * price + v('r10') * 10 + v('r25') * 25 + v('r50') * 50; $('#tot').textContent = money(t); return t; };
    bf.addEventListener('click', function (e) { var k = e.target.getAttribute('data-for'); if (k) { $('#' + k).textContent = Math.max(0, Math.min(99, v(k) + +e.target.getAttribute('data-s'))); sum(); } });
    bf.addEventListener('submit', function (e) { e.preventDefault(); var t = sum(); if (!t) { $('#tot').textContent = 'Pick a ticket first'; return; } done(bf, 'Your total comes to ' + money(t) + '. On the real site this step would take you to payment.'); });
    sum();
  }
  if (page === 'sponsors') $('#tiers').onclick = function (e) { var b = e.target.closest('button'); if (b) { press(this, b); $('#sk').value = b.getAttribute('data-t'); $('#sb').focus(); } };

  if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) requestAnimationFrame(function () { el.scrollIntoView(); }); }
})();

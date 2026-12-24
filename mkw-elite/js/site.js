/* MKW Elite Girls Basketball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.MKW, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function ph(id) { return D.photos.filter(function (p) { return p.id === id; })[0]; }
  /* pic(id or photo, ratio 'w/h', extra class): absolute-fill image in a box that holds its shape */
  function pic(id, ratio, cls, noZoom, thumb) {
    var p = typeof id === 'string' ? ph(id) : id; if (!p) return '';
    var r = ratio || (p.w + '/' + p.h);
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '"' + (noZoom ? '' : ' data-full="img/photos/' + p.id + '.jpg" data-cap="' + esc(p.cap) + '" tabindex="0" role="button" aria-label="Open photo"') + '><img src="img/photos/' + (thumb ? 't/' : '') + p.id + '.jpg" alt="' + esc(p.cap) + '" loading="lazy"' + (p.pos ? ' style="object-position:' + p.pos + '"' : '') + '></div>';
  }
  function fit(id, land, port) { var p = ph(id); return p && p.h > p.w * 1.1 ? (port || '4/5') : (land || '4/3'); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function initials(n) { return n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase(); }
  function ring(inner, cls) { return '<div class="ring ' + (cls || '') + '"><div>' + inner + '</div></div>'; }
  function avatar(c, cls) { return c.img ? ring('<img src="img/coaches/' + c.img + '.jpg" alt="' + esc(c.name) + '" loading="lazy">', cls) : ring(initials(c.name.replace('Coach ', '')), cls); }
  function coachOf(n) { return D.coaches.filter(function (c) { return c.name === n; })[0]; }
  function lvl(t) { return '<span class="lvl lvl--' + t.level + '">' + esc(t.tier) + '</span>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(eb, h, p, right) { return '<div class="hd"><div>' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (right || '') + '</div>'; }
  function phero(eb, h, sub, crumb) { return '<section class="phero"><div class="wrap">' + (crumb || '') + eyebrow(eb) + '<h1>' + h + '</h1>' + (sub ? '<p class="sub">' + sub + '</p>' : '') + '</div></section><div class="phero__bar"></div>'; }
  function field(name, label, type, attrs, ph_) { return '<div class="f"><label for="' + name + '">' + label + '</label><input id="' + name + '" name="' + name + '" type="' + (type || 'text') + '" ' + (attrs || '') + (ph_ ? ' placeholder="' + ph_ + '"' : '') + '></div>'; }
  function select(name, label, opts, attrs) { return '<div class="f"><label for="' + name + '">' + label + '</label><select id="' + name + '" name="' + name + '" ' + (attrs || '') + '>' + opts.map(function (o) { var v = Array.isArray(o) ? o : [o, o]; return '<option value="' + esc(v[0]) + '">' + esc(v[1]) + '</option>'; }).join('') + '</select></div>'; }
  function area(name, label, ph_) { return '<div class="f"><label for="' + name + '">' + label + '</label><textarea id="' + name + '" name="' + name + '" rows="3"' + (ph_ ? ' placeholder="' + ph_ + '"' : '') + '></textarea></div>'; }
  function formNote() { return '<p class="fnote">Sample site: this form shows how it would work. Nothing is sent or saved.</p>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['alumni.html', 'Alumni'], ['schedule.html', 'Schedule'], ['camps.html', 'Camps'], ['coaches.html', 'Coaches'], ['news.html', 'News']];
  var MENU = [['teams.html', 'Teams', '2nd grade through high school'], ['tryouts.html', 'Tryouts', 'Sunday, February 21'], ['camps.html', 'Camps and clinics', 'Sign up online'], ['schedule.html', 'Schedule and results', ''], ['players.html', 'Players board', 'For college coaches'], ['alumni.html', 'Alumni and commits', ''], ['coaches.html', 'Coaches', ''], ['about.html', 'About MKW', ''], ['photos.html', 'Photos', ''], ['news.html', 'News', ''], ['register.html', 'Register', 'Players who made a team'], ['contact.html', 'Contact', '']];
  var PAGEOF = { team: 'teams', player: 'players', register: 'tryouts' };

  function header() {
    var cur = (PAGEOF[page] || page) + '.html';
    return '<header class="top"><div class="wrap top__in"><a class="brand" href="index.html" aria-label="MKW Elite home"><img src="img/logo.png" alt="MKW Elite Girls Basketball logo" width="104" height="104"><div><b>MKW Elite</b><span>Girls Basketball</span></div></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === cur ? ' class="is-on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn" href="tryouts.html">Tryouts</a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i></button></div></header>' +
      '<div class="menu" id="menu">' + MENU.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + (n[2] ? '<small>' + n[2] + '</small>' : '') + '</a>'; }).join('') + '<a class="btn" href="tryouts.html">Register for tryouts</a></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><div class="foot__in"><img src="img/logo.png" alt="" width="54" height="54"><div><div class="foot__l">' +
      [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['schedule.html', 'Schedule'], ['about.html', 'About'], ['photos.html', 'Photos'], ['contact.html', 'Contact']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '</div><div style="margin-top:4px">' + C.city + '</div></div><div class="foot__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></div></div>' +
      '<div class="foot__s">Sample site built for MKW Elite Girls Basketball by Main Line Web Design. Not the club\'s official site.</div></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-label="Photo"><button id="lbx" aria-label="Close">&times;</button><img alt=""><p></p></div>';
  }
  function nextStrip() { var t = D.tryout; return '<div class="next"><div class="wrap next__in"><b>Tryouts ' + t.short + '</b><span>' + t.who + ' at ' + t.gymShort + '</span><a class="btn btn--sm" href="tryouts.html#signup">Register</a></div></div>'; }
  function cta() { return '<section class="cta"><div class="wrap">' + '<h2>Join the <span class="gt">MKW family</span></h2><p>Tryouts for every team are ' + D.tryout.long + ' at ' + D.tryout.gym + '. Register ahead of time so the coaches know you are coming.</p><div class="btns"><a class="btn" href="tryouts.html#signup">Register for tryouts</a><a class="btn btn--line" href="contact.html">Ask a question</a></div></div></section>'; }

  function gradeCards(list, mini) {
    var by = {}, order = [];
    list.forEach(function (t) { var k = t.group; if (!by[k]) { by[k] = []; order.push(k); } by[k].push(t); });
    return '<div class="grades' + (mini ? ' grades--mini' : '') + '">' + order.map(function (k) {
      var ts = by[k], f = ts[0];
      return '<div class="grade"><div class="grade__hd"><span class="grade__yr">' + esc(f.groupBig) + '</span><span class="grade__g">' + esc(f.groupSmall) + '</span></div>' + ts.map(function (t) {
        return '<a class="trow" href="team.html?id=' + t.id + '"><span class="dot dot--' + t.level + '"></span><b>' + esc(t.name) + '</b><i>' + esc(t.tier) + '</i></a>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function levelKey() { return '<p class="key"><span><i class="dot"></i>Elite</span><span><i class="dot dot--select"></i>Select</span><span><i class="dot dot--blue"></i>Blue</span><span><i class="dot dot--purple"></i>Purple</span></p>'; }
  function postCard(n, wide) {
    return '<article class="post' + (wide ? ' post--wide' : '') + '" id="' + n.id + '">' + (n.photo ? pic(n.photo, '4/3', '', false, !wide) : '') + '<div class="post__b"><div class="post__d">' + longDate(n.date) + (n.tag ? ' &middot; ' + n.tag : '') + '</div><h3>' + esc(n.title) + '</h3><p>' + n.body + '</p></div></article>';
  }
  function resultRow(r) {
    return '<div class="row">' + tile(r.date) + '<div class="row__b"><b>' + esc(r.event) + '</b><span>' + esc(r.teams) + (r.where ? ' &middot; ' + esc(r.where) : '') + '</span>' + (r.note ? '<span>' + esc(r.note) + '</span>' : '') + '</div><div class="row__r"><span class="w">' + esc(r.rec) + '</span></div></div>';
  }
  function banner(b) { return '<div class="banner"><div class="banner__y">' + b.year + '</div><div><b>' + esc(b.title) + '</b><span>' + esc(b.who) + '</span></div></div>'; }

  var P = {};

  P.home = function () {
    var H = D.home, hp = ph(H.hero);
    return '<section class="hero"><div class="hero__arc"></div><div class="wrap hero__in"><div>' + eyebrow('Richmond, Virginia') + '<h1><span>Central Virginia\'s</span><span>only <em class="gt" style="font-style:normal">all girls</em></span><span>AAU program</span></h1><p class="hero__lede">' + esc(C.tagline) + '</p><div class="btns"><a class="btn" href="tryouts.html#signup">Register for tryouts</a><a class="btn btn--line" href="teams.html">See the teams</a></div></div>' +
      '<div class="hero__pic">' + pic(H.hero, '4/3') + '<div class="hero__tag">' + esc(hp.cap) + '</div></div></div></section>' +
      nextStrip() +
      '<div class="facts"><div class="wrap facts__in">' + D.facts.map(function (f) { return '<div class="fact"><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div></div>' +
      sec('', hd('Teams', 'A team for every grade', 'National Elite, Select and local teams from 2nd grade through high school. Tap a team for its page.', '<a class="more" href="teams.html">All teams</a>') + levelKey() + gradeCards(D.teams, true)) +
      sec('sec--ink', '<div class="mw"><div>' + pic(H.megan, '1440/1233') + '<p class="cap">' + esc(ph(H.megan).cap) + '</p></div><div>' + eyebrow('The name on the jersey') + '<h2>MKW stands for <span class="gt">Megan Walker</span></h2><p class="lede mt" style="margin-top:16px">' + esc(D.megan.short) + '</p><div class="stats3">' + D.megan.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div><div class="btns"><a class="btn btn--line" href="about.html#megan">Her story</a></div></div></div>') +
      sec('sec--ink sec--ink2', hd('On the banner', 'What these teams have won', 'Taken from the club\'s own posts and pages.', '<a class="more" href="schedule.html">Schedule and results</a>') + '<div class="banners">' + D.titles.slice(0, 6).map(banner).join('') + '</div>') +
      sec('sec--white', hd('News', 'This month at MKW', '', '<a class="more" href="news.html">All news</a>') + '<div class="news news--3">' + D.news.filter(function (n) { return n.photo; }).slice(0, 3).map(function (n) { return postCard(n); }).join('') + '</div>') +
      sec('sec--tint', '<div class="split"><div>' + eyebrow('Camps, clinics and 3v3') + '<h2>Get better between seasons</h2><p class="lede" style="margin-top:14px">' + esc(D.campsIntro) + '</p><div class="rows mt">' + D.camps.filter(function (c) { return c.live; }).map(function (c) { return '<a class="row" href="camps.html#signup">' + tile(c.date) + '<div class="row__b"><b>' + esc(c.name) + '</b><span>' + esc(c.when) + '</span><span>' + esc(c.who) + '</span></div><div class="row__r">$' + c.price + '</div></a>'; }).join('') + '</div><div class="btns"><a class="btn" href="camps.html">Camps and sign up</a></div></div><div>' + pic(H.camp, fit(H.camp)) + '<p class="cap">' + esc(ph(H.camp).cap) + '</p></div></div>') +
      sec('', hd('Photos', 'From the gym', '', '<a class="more" href="photos.html">All photos</a>') + '<div class="strip">' + H.strip.map(function (id) { return pic(id, '1/1', '', false, true); }).join('') + '</div>') +
      sec('sec--white', '<div class="split"><div>' + eyebrow('How we do it') + '<p class="quote"><span>Character before talent.</span><span class="gt">Work ethic over entitlement.</span><span>Team before individuals.</span></p></div><div><p class="lede">' + esc(D.about.philosophy[0]) + '</p><div class="btns"><a class="btn btn--line" href="about.html">About the program</a></div></div></div>') +
      cta();
  };

  P.teams = function () {
    return phero('2026-27 teams', 'Teams', 'MKW is an Elite 40 organization. Elite and Select teams play a national exposure schedule starting in 6th grade. Blue and Purple teams play local.') +
      sec('', hd('', 'Pick a team', 'These are the teams the club listed for its February 21 tryouts.') + levelKey() + gradeCards(D.teams)) +
      sec('sec--white', hd('Levels', 'Where does my daughter fit?') + '<div class="cards cards--3">' + D.levels.map(function (l) { return '<div class="card"><span class="lvl lvl--' + l.k + '">' + l.name + '</span><h3 style="margin-top:14px">' + l.h + '</h3><p>' + l.p + '</p></div>'; }).join('') + '</div><p class="fine mt">Level names come from the club\'s tryout posts. The descriptions sum up what those posts say about each one.</p>') +
      sec('sec--ink', hd('How the year runs', 'Two seasons, by age') + '<div class="cards">' + D.about.program.map(function (p) { return '<div class="card"><h3>' + p.h + '</h3><ul class="ticks">' + p.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], res = D.results.filter(function (r) { return r.ids.indexOf(t.id) > -1; }), tp = t.photo ? ph(t.photo) : null;
    var sibs = D.teams.filter(function (x) { return x.group === t.group && x.id !== t.id; });
    document.title = 'MKW ' + t.name + ' | MKW Elite Girls Basketball';
    var slot = D.tryout.slots[t.slot];
    return phero(t.gradeLabel, 'MKW ' + esc(t.name), esc(t.blurb), '<div class="crumb"><a href="teams.html">Teams</a> / ' + esc(t.name) + '</div>') +
      sec('', '<div class="split split--top split--wide"><div>' + (tp ? pic(t.photo, tp.w > tp.h * 1.1 ? '4/3' : (tp.h > tp.w * 1.1 ? '4/5' : '1/1')) + '<p class="cap">' + esc(tp.cap) + '</p>' : '<div class="slot"><b>Team photo goes here</b>Media day photos drop in as soon as the club picks one for this team.</div>') +
        '<div class="mt2">' + eyebrow('Roster') + '<h2>2026-27 roster</h2><p style="margin-top:12px">The club does not post rosters publicly, so none is shown here. On the live site each coach fills in the roster after tryouts and it shows up like this.</p><div class="tblw mt"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th><th>School</th></tr></thead><tbody>' +
        [['3', 'Sample Player', 'PG', t.year || '2030'], ['11', 'Sample Player', 'G', t.year || '2030'], ['24', 'Sample Player', 'F', t.year || '2030']].map(function (r) { return '<tr><td class="num">' + r[0] + '</td><td><b>' + r[1] + '</b> ' + smp() + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>Added by coach</td></tr>'; }).join('') + '</tbody></table></div></div>' +
        (res.length ? '<div class="mt2">' + eyebrow('Results') + '<h2>This season so far</h2><div class="rows mt">' + res.map(resultRow).join('') + '</div><p class="fine mt">From the club\'s own posts.</p></div>' : '') +
        '</div><div><div class="card"><p style="margin-bottom:12px">' + lvl(t) + '</p><h3>Team facts</h3><ul class="ticks">' + t.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div>' +
        '<div class="card mt" style="margin-top:16px"><h3>Tryout</h3><p><b>' + D.tryout.long + '</b><br>' + slot + '<br>' + D.tryout.gym + '</p><a class="btn btn--sm" href="tryouts.html?team=' + t.id + '#signup">Register for this tryout</a></div>' +
        '<div class="card" style="margin-top:16px"><h3>Coach</h3>' + (t.coach ? '<div style="display:flex;gap:14px;align-items:center;margin-top:12px">' + avatar(coachOf(t.coach) || { name: t.coach }, 'ring--sm') + '<div><b style="font-size:18px">' + esc(t.coach) + '</b><br><span class="fine">From the club\'s Meet the Staff posts</span></div></div><p style="margin-top:14px"><a class="more" href="coaches.html">Meet the staff</a></p>' : '<p>The coach for this team is not named in the club\'s posts yet. Questions go to ' + C.director + ', the club director.</p><p><a class="more" href="contact.html">Contact the club</a></p>') + '</div>' +
        (sibs.length ? '<div class="card" style="margin-top:16px"><h3>Same grade</h3>' + sibs.map(function (s) { return '<a class="trow" href="team.html?id=' + s.id + '"><span class="dot dot--' + s.level + '"></span><b>' + esc(s.name) + '</b><i>' + esc(s.tier) + '</i></a>'; }).join('') + '</div>' : '') + '</div></div>') + cta();
  };

  P.players = function () {
    var years = D.board.years;
    return phero('For college coaches', 'Players board', 'High school age players by graduating class. Coaches can filter by class, open a profile and reach the club director in one tap.') +
      sec('', '<div class="filters" id="pfil"><button class="chip is-on" data-y="all">All classes</button>' + years.map(function (y) { return '<button class="chip" data-y="' + y + '">Class of ' + y + '</button>'; }).join('') + '</div><div class="pboard" id="pboard">' +
        D.board.players.map(function (p) { var link = p.href !== 'players.html', tag = link ? 'a' : 'div'; return '<' + tag + ' class="pcard" data-y="' + p.year + '"' + (link ? ' href="' + p.href + '"' : '') + '>' + ring(initials(p.name)) + '<div><b>' + esc(p.name) + '</b><span>' + esc(p.line) + '</span><span>' + (p.sample ? smp('Sample profile') : esc(p.note)) + '</span></div></' + tag + '>'; }).join('') +
        years.map(function (y) { return '<div class="pcard pcard--ghost" data-y="' + y + '">' + ring(String(y).slice(2)) + '<div><b>Class of ' + y + '</b><span>' + D.board.ghost[y] + '</span></div></div>'; }).join('') + '</div>' +
        '<p class="fine mt">Only players the club has already named in its own public posts appear here by name. Rosters are not posted publicly, so the rest of each class is left open. The Sample Player profile shows what every player would get.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('Recruiting contact') + '<h2>Talk to the director</h2><p class="lede" style="margin-top:14px">College coaches can reach ' + C.director + ' for film, transcripts and schedules for any MKW player.</p><div class="btns"><a class="btn" href="' + tel(C.phone) + '">Call or text ' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">Email</a></div></div><div><ul class="ticks">' + D.board.why.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div></div>');
  };

  P.player = function () {
    var s = D.samplePlayer;
    return phero('Player profile ' + smp('Sample'), esc(s.name), 'This is a made up player. It shows what a full recruiting page looks like once a family fills it in.', '<div class="crumb"><a href="players.html">Players board</a> / Sample Player</div>') +
      sec('', '<div class="pp"><div><div class="pp__card">' + ring('SP', 'ring--lg') + '<div class="pp__no">#' + s.no + '</div><h2>' + esc(s.name) + '</h2><p style="color:#d9d3ea;margin:8px 0 0">' + esc(s.team) + '</p><div class="pp__meta"><div><b>' + s.ht + '</b><span>Height</span></div><div><b>' + s.pos + '</b><span>Position</span></div><div><b>' + s.year + '</b><span>Class</span></div></div><p style="margin:14px 0 0">' + smp('Sample player, not a real person') + '</p></div>' +
        '<div class="card" style="margin-top:16px"><h3>Coach contact</h3><p><b>' + C.director + '</b><br>' + C.directorRole + '</p><div class="btns" style="margin-top:12px"><a class="btn btn--sm" href="' + tel(C.phone) + '">' + C.phone + '</a><a class="btn btn--sm btn--line" href="mailto:' + C.email + '">Email</a></div></div></div>' +
        '<div><div>' + eyebrow('Season averages ' + smp()) + '<h2>2026 club season</h2><div class="tblw mt"><table class="tbl"><thead><tr>' + s.statHead.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + s.stats.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="num"' : '') + '>' + (i ? c : '<b>' + c + '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="fine" style="margin-top:8px">Sample numbers to show the layout.</p></div>' +
        '<div class="mt2">' + eyebrow('Film') + '<h2>Highlights</h2><div class="slot mt"><b>Highlight link slot</b>A Hudl, BallerTV or YouTube link goes here and opens in a new tab. No video plays on this page.</div></div>' +
        '<div class="mt2">' + eyebrow('About ' + smp()) + '<h2>In the classroom and on the floor</h2><div class="cards mt">' + s.about.map(function (a) { return '<div class="card"><h3>' + a[0] + '</h3><p>' + a[1] + '</p></div>'; }).join('') + '</div></div>' +
        '<div class="mt2">' + eyebrow('Where to watch ' + smp()) + '<h2>Next events</h2><div class="rows mt">' + s.events.map(function (e) { return '<div class="row">' + tile(e[0]) + '<div class="row__b"><b>' + e[1] + '</b><span>' + e[2] + '</span></div></div>'; }).join('') + '</div></div></div></div>') +
      sec('sec--white', '<div class="center"><h2>Every high school player gets one of these</h2><p class="lede" style="max-width:38em;margin:14px auto 0">Families fill in a short form, the coach approves it, and the page is ready to send to college coaches. Nothing about a player goes public until a parent says yes.</p><div class="btns" style="justify-content:center"><a class="btn" href="players.html">Back to the board</a></div></div>');
  };

  P.alumni = function () {
    var A = D.alumni;
    return phero('Alumni and commits', 'Next level', esc(A.intro)) +
      sec('sec--ink', hd('College commits', 'Named in the club\'s posts', 'Tap a card to read the post.') + '<div class="alums">' + A.commits.map(function (a) { return '<a class="alum" href="news.html#' + a.news + '"><div class="pic" style="aspect-ratio:4/5"><img src="img/alumni/' + a.id + '.webp" alt="' + esc(a.name) + '" loading="lazy"></div><div class="alum__b"><small>Class of ' + a.cls + '</small><b>' + esc(a.name) + '</b><span>' + esc(a.college) + '</span><i>' + esc(a.line) + '</i></div></a>'; }).join('') + '</div><p class="fine mt">Photos are tight crops from pictures in the club\'s own posts. Tap a card for the story.</p>') +
      sec('', '<div class="split"><div>' + eyebrow('By the numbers') + '<h2>What the club says about its older teams</h2><ul class="ticks">' + A.claims.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul><p class="fine mt">Each line is quoted or summed up from the club\'s site or posts. Full alumni lists are not posted publicly, so no names are guessed here.</p></div><div>' + pic(A.photo, '4/3') + '<p class="cap">' + esc(ph(A.photo).cap) + '</p></div></div>') +
      sec('sec--white', '<div class="mw"><div>' + pic('megan-clinic', '936/520') + '<p class="cap">' + esc(ph('megan-clinic').cap) + '</p></div><div>' + eyebrow('The standard') + '<h2>Megan Walker</h2><p class="lede" style="margin-top:14px">' + esc(D.megan.short) + '</p><div class="stats3">' + D.megan.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div></div></div>') +
      sec('sec--tint', '<div class="center"><h2>Played for MKW or Havoc?</h2><p class="lede" style="max-width:36em;margin:14px auto 0">Alumni can send in where they are playing now and it gets added to this page.</p><div class="btns" style="justify-content:center"><a class="btn" href="contact.html">Send an update</a></div></div>');
  };

  P.schedule = function () {
    var teamsWith = D.teams.filter(function (t) { return D.results.some(function (r) { return r.ids.indexOf(t.id) > -1; }); });
    return phero('2026-27', 'Schedule and results', 'What is coming up, what the teams have done so far, and how a full tournament schedule would look.') +
      sec('', hd('Coming up', 'Next on the calendar', 'Real dates from the club\'s posts.') + '<div class="rows">' + D.upcoming.map(function (u) { return '<a class="row" href="' + u.href + '">' + tile(u.date) + '<div class="row__b"><b>' + esc(u.name) + '</b><span>' + esc(u.when) + '</span><span>' + esc(u.where) + '</span></div><div class="row__r">' + esc(u.cta) + '</div></a>'; }).join('') + '</div>') +
      sec('sec--white', hd('Results', 'Winter season so far', 'Every line comes from a club post.') + '<div class="filters" id="rfil"><button class="chip is-on" data-t="all">All teams</button>' + teamsWith.map(function (t) { return '<button class="chip" data-t="' + t.id + '">' + esc(t.name) + '</button>'; }).join('') + '</div><div class="rows" id="rrows">' + D.results.map(function (r) { return '<div data-ids="' + r.ids.join(' ') + '">' + resultRow(r) + '</div>'; }).join('') + '</div>') +
      sec('sec--ink', hd('On the banner', 'Tournament finishes', 'From the club\'s posts, site and Instagram.') + '<div class="banners">' + D.titles.map(banner).join('') + '</div>') +
      sec('sec--tint', hd('Spring and summer ' + smp(), 'How a tournament schedule would look', 'The club has not posted its spring events yet. These rows are made up to show the layout: date, event, city, which teams, and a map link.') + '<div class="tblw"><table class="tbl"><thead><tr><th>Date</th><th>Event</th><th>Where</th><th>Teams</th></tr></thead><tbody>' + D.sampleSched.map(function (s) { return '<tr><td><b>' + s[0] + '</b></td><td>' + s[1] + ' ' + smp() + '</td><td>' + s[2] + '</td><td>' + s[3] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine mt">On the live site each coach adds games from a phone, and parents see gym, court and tip time for their team only.</p>');
  };

  P.tryouts = function () {
    var T = D.tryout, pre = qs('team');
    var opts = [['', 'Pick her grade']].concat(T.grades.map(function (g) { return [g[0], g[0]]; }));
    return phero('Spring 2027', 'Tryouts', esc(T.intro)) + nextStrip() +
      sec('', '<div class="split split--top"><div>' + eyebrow(T.long) + '<h2>Two sessions, one gym</h2><div class="cards mt" style="grid-template-columns:1fr">' + T.sessions.map(function (s) { return '<div class="card"><p class="tag" style="margin-bottom:12px">' + s.time + '</p><h3>' + s.h + '</h3>' + s.teams.map(function (id) { var t = team(id); return '<a class="trow" href="team.html?id=' + t.id + '"><span class="dot dot--' + t.level + '"></span><b>' + esc(t.name) + '</b><i>' + esc(t.gradeShort) + '</i></a>'; }).join('') + '</div>'; }).join('') + '</div></div>' +
        '<div><div class="mapbox"><h3>' + esc(T.gymName) + '</h3><p>' + esc(T.addr) + '</p><a class="btn btn--sm btn--blue" href="' + T.map + '" target="_blank" rel="noopener">Open in Maps</a></div>' +
        '<div class="mt">' + pic(T.photo, fit(T.photo)) + '<p class="cap">' + esc(ph(T.photo).cap) + '</p></div>' +
        '<div class="card" style="margin-top:16px"><h3>What to know</h3><ul class="ticks">' + T.know.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div></div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Register') + '<h2>Sign up for tryouts</h2><p class="lede" style="margin-top:14px;color:#d9d3ea">Today the club sends families to a Google Form. Here it is one short form on the club\'s own site that knows her session by grade.</p><ul class="ticks">' + T.formWhy.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul></div>' +
        '<div class="panel" id="signup"><form class="form sample-form" id="tryForm" data-kind="tryout"><div class="two">' + field('t_player', 'Player name', 'text', 'required') + select('t_grade', 'Current grade', opts, 'required') + '</div><p class="fnote" id="t_slot" style="font-size:15px;color:#fff" hidden></p><div class="two">' + field('t_school', 'School') + select('t_level', 'Trying out for', ['Not sure yet', 'Elite (national)', 'Select', 'Blue or Purple (local)']) + '</div><div class="two">' + field('t_parent', 'Parent or guardian name', 'text', 'required') + field('t_phone', 'Mobile', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email', 'required') + area('t_exp', 'Basketball experience', 'School team, rec league, other clubs') + '<button class="btn" type="submit">Register for tryouts</button>' + formNote() + '</form></div></div>') +
      sec('sec--white', hd('After tryouts', 'What the season looks like') + '<div class="cards cards--3">' + T.after.map(function (a) { return '<div class="card"><h3>' + a[0] + '</h3><p>' + a[1] + '</p></div>'; }).join('') + '</div><p class="fine mt">' + T.feeNote + '</p><div class="btns"><a class="btn btn--line" href="register.html">See the registration sample</a></div>');
  };

  P.register = function () {
    var R = D.register;
    return phero('Made a team? ' + smp('Sample'), 'Register', 'After tryouts, families accept their spot here. This page is a sample: the fees below are placeholders and there are no payment fields.') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('How it works') + '<h2>Three steps, about two minutes</h2><ul class="ticks">' + R.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="fine mt">' + R.feeNote + '</p></div>' +
        '<div class="panel"><form class="form sample-form" id="regForm" data-kind="register"><div class="step"><b>1</b>Player</div><div class="two">' + field('r_player', 'Player name', 'text', 'required') + field('r_dob', 'Date of birth', 'date') + '</div><div class="two">' + select('r_team', 'Team offered', D.teams.map(function (t) { return [t.name, 'MKW ' + t.name + ' (' + t.gradeShort + ')']; })) + field('r_school', 'School') + '</div>' +
        '<div class="step"><b>2</b>Uniform</div><div class="two">' + select('r_jersey', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_short', 'Shorts size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="two">' + field('r_no1', 'Number, first choice', 'number', 'min="0" max="99"') + field('r_no2', 'Number, second choice', 'number', 'min="0" max="99"') + '</div>' +
        '<div class="step"><b>3</b>Parent and plan</div><div class="two">' + field('r_parent', 'Parent or guardian name', 'text', 'required') + field('r_phone', 'Mobile', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') + select('r_plan', 'Payment plan (sample)', R.plans) +
        '<label class="chk"><input type="checkbox" required> <span>I have read the MKW player and parent agreement.</span></label><button class="btn" type="submit">Accept spot</button>' + formNote() + '</form></div></div>');
  };

  P.camps = function () {
    var G = D.campGroups;
    return phero('Camps, clinics and 3v3', 'Train with MKW', esc(D.campsIntro)) +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('Sign up') + '<h2>Pick a grade, tap what you want</h2><p class="lede" style="margin-top:14px;color:#d9d3ea">One form for every camp, clinic and league. The total adds up as you go.</p><ul class="ticks"><li>Winter break camps are open now, with the club\'s real dates and prices.</li><li>Summer clinics and 3v3 show the 2026 dates and prices until 2027 is posted.</li><li>Today these sign ups are spread across three different outside forms.</li></ul></div>' +
        '<div class="panel" id="signup"><form class="form sample-form csu" id="campForm" data-kind="camp"><div class="step"><b>1</b>Her grade</div><div class="seg" role="radiogroup" aria-label="Grade group">' + G.map(function (g, i) { return '<label><input type="radio" name="c_grp" value="' + g.k + '"' + (i === 0 ? ' checked' : '') + '><span>' + g.name + '<small>' + g.sub + '</small></span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b>Tap the sessions</div><div class="copts">' + D.camps.map(function (c) {
          return '<label class="copt" data-id="' + c.id + '" data-groups="' + c.groups.join(' ') + '"><input type="checkbox" name="c_pick" value="' + c.id + '"><span class="copt__tick" aria-hidden="true"></span><span class="copt__b"><b>' + esc(c.name) + '</b><span class="copt__w"></span><small>' + esc(c.where) + (c.live ? '' : ' &middot; ' + esc(c.pastNote)) + '</small></span><span class="copt__p"></span></label>';
        }).join('') + '</div>' +
        '<div class="step"><b>3</b>Player and parent</div><div class="two">' + field('c_player', 'Player name', 'text', 'required') + field('c_parent', 'Parent name', 'text', 'required') + '</div><div class="two">' + field('c_phone', 'Mobile', 'tel', 'required') + field('c_email', 'Email', 'email', 'required') + '</div>' + select('c_shirt', 'T-shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L']) +
        '<div class="sum" aria-live="polite"><div id="csuList"><p class="fine" style="margin:12px 0">Tap a session above to add it.</p></div><div class="sum__tot"><span>Total</span><b id="csuTot">$0</b></div></div><p class="err" id="csuErr" hidden>Pick at least one session.</p><button class="btn" type="submit">Sign up</button>' + formNote() + '</form></div></div>', '') +
      sec('', hd('Open now', 'Winter break camps', 'Dates, times, prices and coaches are from the club\'s December 2026 posts.') + '<div class="cards">' + D.camps.filter(function (c) { return c.live; }).map(function (c) {
        return '<div class="card"><p style="margin-bottom:12px"><span class="tag">' + esc(c.who) + '</span></p><h3>' + esc(c.name) + '</h3><p><b>' + esc(c.when) + '</b><br>' + esc(c.where) + '</p><p>' + esc(c.blurb) + '</p><ul class="ticks">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><div class="btns"><a class="btn" href="#signup">Sign up, $' + c.price + '</a></div></div>';
      }).join('') + '</div>') +
      sec('sec--white', hd('Summer', 'Skills clinics and the 3v3 league', 'Summer 2026 details are shown so families can see how it runs. 2027 dates were not posted when this sample was built.') + '<div class="cards">' + D.camps.filter(function (c) { return !c.live; }).map(function (c) {
        return '<div class="card"><p style="margin-bottom:12px"><span class="tag">' + esc(c.who) + '</span></p><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p><div class="tblw"><table class="tbl"><thead><tr><th>Group</th><th>When (2026)</th><th>Cost</th></tr></thead><tbody>' + c.table.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td class="num">$' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div><ul class="ticks">' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>') +
      sec('sec--tint', '<div class="split"><div>' + pic('megan-clinic', '936/520') + '<p class="cap">' + esc(ph('megan-clinic').cap) + '</p></div><div>' + eyebrow('Shooting clinic') + '<h2>Learn from Megan Walker</h2><p class="lede" style="margin-top:14px">' + esc(D.meganClinic) + '</p></div></div>') + cta();
  };

  P.coaches = function () {
    return phero('Staff', 'Coaches', esc(D.staffLine)) +
      sec('', '<div class="people">' + D.coaches.map(function (c, i) {
        var av = avatar(c, i === 0 ? 'ring--lg' : '');
        return '<div class="person2' + (c.big ? ' person2--big' : '') + '"><div class="person2__hd">' + av + '<div><h3>' + esc(c.name) + '</h3><p class="role">' + esc(c.role) + '</p></div></div>' + c.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div>';
      }).join('') + '</div><p class="fine mt">Bios are from the club\'s site and posts. Team by team coach lists are not posted publicly, so they are left for the club to add.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('How MKW coaches') + '<p class="quote"><span>Teams win.</span><span class="gt">Not individuals.</span></p></div><div><ul class="ticks">' + D.coachPoints.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div></div>') + cta();
  };

  P.about = function () {
    var A = D.about;
    return phero('About', 'More than a club', esc(A.lead)) +
      sec('', '<div class="split"><div>' + eyebrow('Our philosophy') + '<h2>Players first, plays second</h2>' + A.philosophy.map(function (p) { return '<p style="margin-top:14px">' + esc(p) + '</p>'; }).join('') + '</div><div>' + pic(A.photo, '4/3') + '<p class="cap">' + esc(ph(A.photo).cap) + '</p></div></div>') +
      sec('sec--ink', '<div class="mw"><div>' + pic(D.home.megan, '1440/1233') + '<p class="cap">' + esc(ph(D.home.megan).cap) + '</p></div><div>' + eyebrow('Megan Walker') + '<h2>The name on the jersey</h2>' + D.megan.bio.map(function (p) { return '<p style="margin-top:14px;color:#d9d3ea">' + esc(p) + '</p>'; }).join('') + '<div class="stats3">' + D.megan.stats.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div></div></div>', 'megan') +
      sec('sec--white', hd('History', 'From Havoc to MKW') + '<div class="cards cards--3">' + A.history.map(function (h) { return '<div class="card"><h3>' + h[0] + '</h3><p>' + h[1] + '</p></div>'; }).join('') + '</div>') +
      sec('', hd('Program overview', 'How the year runs') + '<div class="cards">' + A.program.map(function (p) { return '<div class="card"><h3>' + p.h + '</h3><ul class="ticks">' + p.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>') +
      sec('sec--tint', '<div class="split"><div>' + pic(A.givePhoto, '3/4') + '</div><div>' + eyebrow('Off the court') + '<h2>MKW is more than basketball</h2><ul class="ticks">' + A.give.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div></div>') +
      sec('sec--white', hd('Gyms', 'Where we play') + '<div class="cards">' + D.gyms.map(function (g) { return '<div class="mapbox"><h3>' + esc(g.name) + '</h3><p>' + esc(g.addr) + '<br><span class="fine">' + esc(g.use) + '</span></p>' + (g.map ? '<a class="btn btn--sm btn--blue" href="' + g.map + '" target="_blank" rel="noopener">Open in Maps</a>' : '') + '</div>'; }).join('') + '</div>') + cta();
  };

  P.photos = function () {
    return phero('Photos', 'From the gym', 'Real photos from the club\'s own public posts. Tap any photo to open it.') +
      D.galleries.map(function (g, i) { return sec(i % 2 ? 'sec--white' : '', hd('', g.name, g.note) + '<div class="gal">' + g.ids.map(function (id) { return pic(id, '', '', false, true); }).join('') + '</div>'); }).join('');
  };

  P.news = function () {
    return phero('News', 'Around the program', 'Written from the club\'s Facebook and Instagram posts.') +
      sec('', '<div class="news">' + D.news.slice().sort(function (x, y) { return x.date < y.date ? 1 : -1; }).map(function (n, i) { return postCard(n, i === 0); }).join('') + '</div>') + cta();
  };

  P.contact = function () {
    return phero('Contact', 'Get in touch', 'Questions about tryouts, teams or camps go straight to the director.') +
      sec('sec--ink', '<div class="split split--top"><div><div class="person" style="background:var(--ink2);border-color:var(--edge);color:#fff">' + avatar(D.coaches[0]) + '<div><h3>' + C.director + '</h3><p class="role" style="color:#ff7cbb">' + C.directorRole + '</p><p style="color:#d9d3ea">Call or text is fastest.</p></div></div><div class="btns"><a class="btn" href="' + tel(C.phone) + '">Call or text ' + C.phone + '</a><a class="btn btn--line" href="mailto:' + C.email + '">' + C.email + '</a></div>' +
        '<ul class="ticks">' + D.social.map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener" style="color:#fff">' + s[0] + '</a> <span class="fine">' + s[2] + '</span></li>'; }).join('') + '</ul></div>' +
        '<div class="panel"><form class="form sample-form" data-kind="contact"><div class="two">' + field('q_parent', 'Parent or guardian name', 'text', 'required') + field('q_phone', 'Phone number', 'tel', 'required') + '</div>' + field('q_email', 'Email', 'email', 'required') + '<div class="two">' + field('q_player', 'Player name') + select('q_grade', 'Player grade', ['', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th']) + '</div>' + field('q_school', 'Player school') + area('q_msg', 'Your question', 'Tryouts, teams, camps, anything') + '<button class="btn" type="submit">Send message</button>' + formNote() + '</form></div></div>') +
      sec('', hd('Gyms', 'Where to find us') + '<div class="cards">' + D.gyms.map(function (g) { return '<div class="mapbox"><h3>' + esc(g.name) + '</h3><p>' + esc(g.addr) + '<br><span class="fine">' + esc(g.use) + '</span></p>' + (g.map ? '<a class="btn btn--sm btn--blue" href="' + g.map + '" target="_blank" rel="noopener">Open in Maps</a>' : '') + '</div>'; }).join('') + '</div>');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () { var o = menu.classList.toggle('is-open'); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });

  /* lightbox */
  var lb = document.getElementById('lb');
  function openLb(el) { lb.querySelector('img').src = el.getAttribute('data-full'); lb.querySelector('p').textContent = el.getAttribute('data-cap') || ''; lb.classList.add('is-open'); }
  function closeLb() { lb.classList.remove('is-open'); lb.querySelector('img').removeAttribute('src'); }
  document.addEventListener('click', function (e) { var p = e.target.closest && e.target.closest('.pic[data-full]'); if (p) openLb(p); else if (e.target === lb || e.target.id === 'lbx') closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); if (e.key === 'Enter' && document.activeElement && document.activeElement.matches('.pic[data-full]')) openLb(document.activeElement); });

  /* chip filters */
  function chips(barId, attr, rowsSel, match) {
    var bar = document.getElementById(barId); if (!bar) return;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      Array.prototype.forEach.call(bar.querySelectorAll('.chip'), function (c) { c.classList.toggle('is-on', c === b); });
      var v = b.getAttribute(attr);
      Array.prototype.forEach.call(document.querySelectorAll(rowsSel), function (r) { r.hidden = !(v === 'all' || match(r, v)); });
    });
  }
  chips('pfil', 'data-y', '#pboard > *', function (r, v) { return r.getAttribute('data-y') === v; });
  chips('rfil', 'data-t', '#rrows > div', function (r, v) { return r.getAttribute('data-ids').split(' ').indexOf(v) > -1; });

  /* tryout form: show the session for the chosen grade */
  var tg = document.getElementById('t_grade');
  if (tg) {
    var showSlot = function () { var g = D.tryout.grades.filter(function (x) { return x[0] === tg.value; })[0], el = document.getElementById('t_slot'); el.hidden = !g; if (g) el.innerHTML = 'Her session: <b>' + D.tryout.long + ', ' + D.tryout.slots[g[1]] + '</b> at ' + D.tryout.gymShort + '.'; };
    tg.addEventListener('change', showSlot);
    var pre = qs('team'), pt = pre && team(pre);
    if (pt && pt.gradeOpt) { tg.value = pt.gradeOpt; showSlot(); }
  }

  /* camp sign up: filter by grade, running total */
  var cf = document.getElementById('campForm'), picked = [];
  if (cf) {
    var camp = function (id) { return D.camps.filter(function (c) { return c.id === id; })[0]; };
    var calc = function () {
      var g = cf.querySelector('input[name=c_grp]:checked').value, total = 0, rows = [];
      picked = [];
      Array.prototype.forEach.call(cf.querySelectorAll('.copt'), function (el) {
        var c = camp(el.getAttribute('data-id')), ok = c.groups.indexOf(g) > -1, box = el.querySelector('input'), o = c.by[g] || {};
        el.classList.toggle('is-off', !ok); box.disabled = !ok; if (!ok) box.checked = false;
        el.classList.toggle('is-on', box.checked);
        el.querySelector('.copt__w').textContent = o.when || '';
        el.querySelector('.copt__p').innerHTML = ok ? '$' + o.price + (c.live ? '' : '<small>2026 price</small>') : '';
        if (box.checked) { picked.push([c.name, o.when, o.price]); rows.push('<div class="sum__row"><span>' + esc(c.name) + '<small>' + esc(o.when) + '</small></span><b>$' + o.price + '</b></div>'); total += o.price; }
      });
      document.getElementById('csuList').innerHTML = rows.length ? rows.join('') : '<p class="fine" style="margin:12px 0">Tap a session above to add it.</p>';
      document.getElementById('csuTot').textContent = '$' + total;
      cf.setAttribute('data-total', total);
      if (rows.length) document.getElementById('csuErr').hidden = true;
    };
    cf.addEventListener('change', calc); calc();
  }

  /* every form is a sample: show a confirmation, send nothing */
  function val(f, n) { var e = f.querySelector('[name=' + n + ']'); return e ? e.value : ''; }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var kind = f.getAttribute('data-kind'), h = 'Thanks', p = '', rows = [];
      if (kind === 'camp') {
        if (!picked.length) { document.getElementById('csuErr').hidden = false; cf.querySelector('.copts').scrollIntoView({ block: 'center' }); return; }
        h = 'You are signed up'; p = 'On the live site ' + esc(val(f, 'c_parent')) + ' would get a confirmation text and email, and the club would see this sign up in one list.';
        rows = [['Player', val(f, 'c_player')]].concat(picked.map(function (x) { return [x[0], '$' + x[2]]; })).concat([['Total', '$' + f.getAttribute('data-total')]]);
      } else if (kind === 'tryout') {
        var g = D.tryout.grades.filter(function (x) { return x[0] === val(f, 't_grade'); })[0];
        h = 'She is on the list'; p = 'On the live site the family gets a text with the gym address and what to bring, and the coaches get a check in sheet.';
        rows = [['Player', val(f, 't_player')], ['Grade', val(f, 't_grade')], ['Session', D.tryout.short + ', ' + (g ? D.tryout.slots[g[1]] : '')], ['Gym', D.tryout.gymShort]];
      } else if (kind === 'register') {
        h = 'Spot accepted'; p = 'On the live site the family is sent to a secure checkout for the plan they picked, and the coach sees the uniform sizes.';
        rows = [['Player', val(f, 'r_player')], ['Team', 'MKW ' + val(f, 'r_team')], ['Plan', val(f, 'r_plan')]];
      } else { h = 'Message ready'; p = 'On the live site this goes to the director by text and email.'; rows = [['From', val(f, 'q_parent')]]; }
      f.parentNode.innerHTML = '<div class="done">' + ring('OK') + '<h3>' + h + '</h3><p>' + p + '</p><dl>' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl><p class="fnote" style="margin-top:16px">Sample site: nothing was sent or saved.</p></div>';
      var d = document.querySelector('.done'); if (d) d.scrollIntoView({ block: 'center' });
    });
  });
})();

/* LI Surge Fastpitch sample site. Plain JS, no build step. Content comes from data.js. */
(function () {
  var D = window.SURGE, C = D.club, app = document.getElementById('app');
  var page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(n) { var p = n.replace(/[^A-Za-z' ]/g, '').split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function ageById(id) { return D.ages.filter(function (a) { return a.id === id; })[0]; }
  var allCommits = [];
  D.commits.forEach(function (c) { c.list.forEach(function (r) { allCommits.push({ name: r[0], school: r[1], year: c.year }); }); });
  function commitFor(name) { return allCommits.filter(function (c) { return c.name === name; })[0]; }

  /* ---------- shared pieces ---------- */
  var WAVE = '<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="w2" d="M0 52c120-34 240-34 360-6s240 40 360 12 240-52 360-30 240 44 360 18v44H0z"/><path class="w1" d="M0 66c140-26 250-22 370 0s250 26 370 4 240-34 350-16 230 30 350 8v28H0z"/></svg>';
  function mark() {
    return '<svg class="mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#16224f"/><path d="M8 40c8-14 18-20 30-17 7 2 10 8 7 13-2 4-8 4-9 0 6 8 16 6 20-2v16H8z" fill="#45a3e3"/><path d="M8 48c9-6 16-6 24 0s15 6 24 0v8H8z" fill="#fff"/></svg>';
  }
  function logo(cls) {
    if (D.logo) return '<img class="logo-img ' + (cls || '') + '" src="' + esc(D.logo) + '" alt="' + esc(C.longName) + '">';
    return '<span class="wordmark ' + (cls || '') + '">' + mark() + '<span class="wm-text"><small>Long Island</small><b>Surge</b><em>Fastpitch</em></span></span>';
  }
  var NAV = [['teams.html', 'Teams', 'teams team'], ['players.html', 'Players', 'players player'], ['commits.html', 'Commitments', 'commits'], ['schedule.html', 'Schedule', 'schedule'], ['coaches.html', 'Coaches', 'coaches'], ['about.html', 'About', 'about'], ['photos.html', 'Photos', 'photos'], ['news.html', 'News', 'news'], ['contact.html', 'Contact', 'contact']];
  function header() {
    var links = NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2].split(' ').indexOf(page) > -1 ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    return '<header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="index.html" aria-label="LI Surge Fastpitch home">' + logo() + '</a>' +
      '<nav class="nav" id="nav" aria-label="Main">' + links + '<a class="nav-cta" href="tryouts.html">Tryouts</a></nav>' +
      '<a class="btn btn-sky top-cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>' +
      '</div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot-in">' +
      '<div class="foot-brand">' + logo('on-dark') + '</div>' +
      '<div class="foot-links"><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="commits.html">Commitments</a><a href="contact.html">Contact</a>' +
      '<a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a><a href="' + C.x + '" target="_blank" rel="noopener">X</a></div>' +
      '<p class="foot-note">Sample site built for LI Surge Fastpitch by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function hero(kicker, title, sub) {
    return '<section class="phead"><div class="wrap"><p class="kicker">' + esc(kicker) + '</p><h1>' + title + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div>' + WAVE + '</section>';
  }
  function photoBox(src, alt, cls) {
    if (!src) return '';
    return '<figure class="pbox ' + (cls || '') + '"><img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy"></figure>';
  }
  function sample(t) { return '<p class="sample">Sample' + (t ? ': ' + esc(t) : '') + '</p>'; }
  function avatar(name, photo, cls) {
    if (photo) return '<span class="av av-photo ' + (cls || '') + '"><img src="' + esc(photo) + '" alt="' + esc(name) + '" loading="lazy"></span>';
    return '<span class="av ' + (cls || '') + '" aria-hidden="true">' + esc(initials(name)) + '</span>';
  }
  function resultRow(r, showTeam) {
    var games = r.games ? '<details class="games"><summary>Game by game</summary><ul>' + r.games.map(function (g) { return '<li><b>' + g[0] + ' ' + g[1] + '</b><span>' + esc(g[2]) + '</span></li>'; }).join('') + '</ul></details>' : '';
    return '<li class="res' + (r.champ ? ' res-champ' : '') + '">' +
      '<div class="res-date">' + esc(r.date) + '</div>' +
      '<div class="res-main"><h3>' + esc(r.event) + '</h3>' + (showTeam !== false ? '<p class="res-team"><a href="team.html?t=' + r.age + '">' + esc(r.team) + '</a></p>' : '') + (r.runs ? '<p class="res-runs">' + esc(r.runs) + '</p>' : '') + games + '</div>' +
      '<div class="res-out"><span class="place">' + esc(r.place) + '</span><span class="rec">' + esc(r.record) + '</span></div></li>';
  }
  function sampleDone(form, title, lines) {
    var box = document.createElement('div');
    box.className = 'done'; box.setAttribute('role', 'status'); box.tabIndex = -1;
    box.innerHTML = '<h3>' + esc(title) + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="done-note">This is a sample site. Nothing was sent or saved, and nobody at the club was contacted.</p><button type="button" class="btn btn-ghost-light">Start over</button>';
    form.hidden = true; form.parentNode.insertBefore(box, form.nextSibling); box.focus();
    box.scrollIntoView({ block: 'center' });
    box.querySelector('button').addEventListener('click', function () { box.remove(); form.reset(); form.hidden = false; form.dispatchEvent(new Event('change')); });
  }
  function field(label, name, type, attrs) { return '<label class="f"><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '" ' + (attrs || 'required') + '></label>'; }
  function select(label, name, opts, attrs) { return '<label class="f"><span>' + label + '</span><select name="' + name + '" ' + (attrs || 'required') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var ph = D.photos;
    var champs = D.results.filter(function (r) { return r.top; }).sort(function (a, b) { return (b.champ ? 1 : 0) - (a.champ ? 1 : 0); }).slice(0, 4);
    var latest = allCommits.filter(function (c) { return c.year === D.commits[0].year; });
    var h = '<section class="hero' + (ph.hero ? ' has-photo' : '') + '"><div class="wrap hero-in">' +
      '<div class="hero-copy"><p class="kicker">Girls travel softball &middot; Farmingdale, Long Island &middot; Since ' + C.founded + '</p>' +
      '<h1>' + C.tagline.map(function (t, i) { return '<span class="l' + i + '">' + esc(t) + '</span>'; }).join(' ') + '</h1>' +
      '<p class="lede">10U through 18U, run by college coaches, with ' + allCommits.length + ' college commitments and counting.</p>' +
      '<div class="cta-row"><a class="btn btn-sky" href="tryouts.html">2026-27 tryout form</a><a class="btn btn-line" href="teams.html">See the teams</a></div></div>' +
      (ph.hero ? photoBox(ph.hero, ph.heroAlt, 'hero-photo') : '<div class="hero-art" aria-hidden="true"><span>Surge</span></div>') +
      '</div>' + WAVE + '</section>';

    h += '<section class="band"><div class="wrap facts">' +
      '<div><b>' + C.founded + '</b><span>Founded by Liz Pennino</span></div>' +
      '<div><b>10U to 18U</b><span>Five age groups</span></div>' +
      '<div><b>' + allCommits.length + '</b><span>College commitments listed</span></div>' +
      '<div><b>' + D.commits[0].list.length + '</b><span>Commits in the class of ' + D.commits[0].year + '</span></div>' +
      '</div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>Pick your age group</h2><a class="more" href="teams.html">All teams</a></div><div class="age-grid">' +
      D.ages.map(function (a) { return '<a class="age-card" href="team.html?t=' + a.id + '"><b>' + a.label + '</b><span>' + esc(a.tile) + '</span>' + (a.showcase ? '<i>Showcase</i>' : '') + '</a>'; }).join('') +
      '</div></div></section>';

    h += '<section class="sec sec-ice"><div class="wrap"><div class="sec-head"><h2>Class of ' + D.commits[0].year + ' commitments</h2><a class="more" href="commits.html">All ' + allCommits.length + ' commitments</a></div>' +
      '<div class="commit-grid">' + latest.map(commitCard).join('') + '</div></div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>On the field</h2><a class="more" href="schedule.html">All results</a></div>' +
      '<ul class="res-list">' + champs.map(function (r) { return resultRow(r); }).join('') + '</ul><p class="fine">Results shown are highlights from public tournament pages.</p></div></section>';

    var liz = D.staff[0];
    h += '<section class="sec sec-navy"><div class="wrap coach-feature">' +
      '<div class="cf-who">' + avatar(liz.name, liz.photo, 'av-xl') + '<h2>' + esc(liz.short) + '</h2><p>' + esc(liz.role) + '</p></div>' +
      '<blockquote><p>' + esc(D.quote[0]) + '</p><footer>' + esc(D.quoteSign) + '</footer></blockquote>' +
      '<ul class="cf-facts">' + liz.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn-sky" href="coaches.html">Meet the coaches</a>' +
      '</div></section>';

    h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>Club news</h2><a class="more" href="news.html">All news</a></div><div class="news-grid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div></div></section>';

    h += '<section class="cta-band"><div class="wrap"><h2>' + esc(C.motto).replace('. ', '.<br>') + '</h2><p>Tell the club about your player. It takes about two minutes.</p><div class="cta-row"><a class="btn btn-sky" href="tryouts.html">Tryout interest form</a><a class="btn btn-line" href="contact.html">Contact Coach Pennino</a></div></div></section>';
    return h;
  };

  function commitCard(c) {
    var photo = D.alumniPhotos[c.name];
    return '<article class="commit">' + avatar(c.name, photo, 'av-commit') + '<div><h3>' + esc(c.name) + '</h3><p class="school">' + esc(c.school) + '</p><p class="cls">Class of ' + c.year + '</p></div></article>';
  }
  function newsCard(n) {
    return '<article class="news"><p class="news-meta"><span class="tag">' + esc(n.tag) + '</span>' + esc(n.date) + '</p><h3>' + esc(n.title) + '</h3><p>' + esc(n.body) + '</p><a class="more" href="' + n.link + '">' + esc(n.cta) + '</a></article>';
  }

  P.teams = function () {
    var h = hero('Teams', '10U through 18U', 'These are the five age groups on the club\'s 2026-27 tryout form. Squads listed under each one are the teams that have entered public tournaments under the Surge name.');
    h += '<section class="sec"><div class="wrap team-list">' + D.ages.map(function (a) {
      var ph = D.photos.ages[a.id];
      return '<a class="team-row" href="team.html?t=' + a.id + '">' + (ph ? photoBox(ph.src, ph.alt, 'team-photo') : '') +
        '<div class="team-age">' + a.label + '</div><div class="team-info"><p>' + esc(a.blurb) + '</p>' +
        (a.squads.length ? '<ul>' + a.squads.map(function (s) { return '<li><b>' + esc(s.name) + '</b><span>' + esc(s.coaches[0]) + ' &middot; ' + esc(s.asOf) + '</span></li>'; }).join('') + '</ul>' : '<ul><li><b>Roster to come</b><span>Tryout form open</span></li></ul>') +
        '</div><span class="go" aria-hidden="true">View</span></a>';
    }).join('') + '</div></section>';
    h += '<section class="cta-band"><div class="wrap"><h2>Not sure where she fits?</h2><p>Fill out the interest form and the coaches will place her.</p><div class="cta-row"><a class="btn btn-sky" href="tryouts.html">Tryout interest form</a></div></div></section>';
    return h;
  };

  P.team = function () {
    var a = ageById(qs.get('t')) || D.ages[2];
    var hs = a.id === '16u' || a.id === '18u';
    var ph = D.photos.ages[a.id];
    var h = hero('LI Surge ' + a.label, a.label + ' softball', esc(a.blurb));
    h += '<nav class="pills wrap" aria-label="Age groups">' + D.ages.map(function (x) { return '<a href="team.html?t=' + x.id + '"' + (x.id === a.id ? ' aria-current="page"' : '') + '>' + x.label + '</a>'; }).join('') + '</nav>';
    if (ph) h += '<div class="wrap">' + photoBox(ph.src, ph.alt, 'wide') + '</div>';
    if (!a.squads.length) {
      h += '<section class="sec"><div class="wrap narrow"><div class="empty"><h2>' + a.label + ' roster to come</h2><p>The club lists ' + a.label + ' on its 2026-27 tryout interest form. No ' + a.label + ' roster is public yet, so none is shown here. When the coach adds one, this page shows numbers, names and results the same way the other age groups do.</p><a class="btn btn-sky" href="tryouts.html?age=' + a.id + '">Try out for ' + a.label + '</a></div></div></section>';
    }
    a.squads.forEach(function (s) {
      h += '<section class="sec squad" id="' + s.id + '"><div class="wrap">' +
        '<div class="squad-head"><div><h2>' + esc(s.name) + '</h2><p class="squad-meta">' + esc(s.home) + ' &middot; Roster as of ' + esc(s.asOf) + '</p></div>' +
        '<div class="squad-coaches"><span>Coaches</span>' + s.coaches.map(function (c, i) { return '<b>' + esc(c) + (i === 0 ? ' <small>Head coach</small>' : '') + '</b>'; }).join('') + '</div></div>';
      if (s.finishes.length) h += '<ul class="res-list tight">' + s.finishes.map(function (f) { return resultRow({ date: f.date, event: f.event, place: f.place, record: f.record }, false); }).join('') + '</ul>';
      h += '<div class="table-wrap"><table class="roster"><thead><tr><th class="num">No.</th><th>Player</th>' + (hs ? '<th>College</th><th></th>' : '') + '</tr></thead><tbody>' +
        s.roster.map(function (r) {
          var cm = hs ? commitFor(r[1]) : null;
          return '<tr><td class="num">' + esc(r[0]) + '</td><td>' + (hs ? '<a href="player.html?p=' + s.id + '-' + slug(r[1]) + '">' + esc(r[1]) + '</a>' : esc(r[1])) + '</td>' +
            (hs ? '<td>' + (cm ? '<span class="chip">' + esc(cm.school) + ' &middot; ' + cm.year + '</span>' : '') + '</td><td class="r"><a class="more" href="player.html?p=' + s.id + '-' + slug(r[1]) + '">Profile</a></td>' : '') + '</tr>';
        }).join('') + '</tbody></table></div>' +
        '<p class="fine">Roster and coaches as entered on the team\'s public Fastpitch Nation page (' + esc(s.reg) + ').' + (hs ? '' : ' Players under high school age are shown by first name and last initial.') + '</p>' +
        '</div></section>';
    });
    if (a.past) {
      h += '<section class="sec sec-ice"><div class="wrap"><div class="sec-head"><h2>Recent ' + a.label + ' seasons</h2></div><ul class="past">' + a.past.map(function (p) { return '<li><span class="season">' + esc(p.season) + '</span><div><b>' + esc(p.name) + '</b><p>' + esc(p.line) + '</p><small>Head coach ' + esc(p.coach) + '</small></div></li>'; }).join('') + '</ul><p class="fine">Results shown are highlights.</p></div></section>';
    }
    if (a.showcase) h += '<section class="sec"><div class="wrap narrow"><div class="note-card"><h3>College Showcase teams</h3><p>' + esc(D.showcaseNote) + '</p><a class="more" href="players.html">Players board for college coaches</a></div></div></section>';
    h += '<section class="cta-band"><div class="wrap"><h2>Try out for ' + a.label + '</h2><div class="cta-row"><a class="btn btn-sky" href="tryouts.html?age=' + a.id + '">Tryout interest form</a></div></div></section>';
    return h;
  };

  function boardPlayers() {
    var out = [];
    D.ages.forEach(function (a) { a.squads.forEach(function (s) { if (s.board) s.roster.forEach(function (r) { out.push({ id: s.id + '-' + slug(r[1]), num: r[0], name: r[1], squad: s, age: a, commit: commitFor(r[1]) }); }); }); });
    return out;
  }

  P.players = function () {
    var list = boardPlayers();
    var h = hero('For college coaches', 'Players board', 'High school age Surge players in one place. Tap a name for her page, or contact the Showcase Teams Director.');
    h += '<section class="sec"><div class="wrap">' +
      '<div class="board-tools"><label class="f f-inline"><span>Search</span><input type="search" id="bq" placeholder="Name or number" autocomplete="off"></label>' +
      '<div class="seg" id="bseg" role="group" aria-label="Filter"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="16u" aria-pressed="false">16U</button><button type="button" data-f="18u" aria-pressed="false">18U</button><button type="button" data-f="open" aria-pressed="false">Uncommitted</button></div></div>' +
      '<p class="fine" id="bcount"></p>' +
      '<div class="board" id="board">' +
      '<a class="bp bp-sample" href="player.html?p=sample" data-age="all" data-open="1" data-s="sample player 00"><span class="bp-num">00</span><span class="bp-main"><b>Sample Player</b><small>See a filled in profile</small></span><span class="chip chip-sample">Sample</span></a>' +
      list.map(function (p) {
        return '<a class="bp" href="player.html?p=' + p.id + '" data-age="' + p.age.id + '" data-open="' + (p.commit ? 0 : 1) + '" data-s="' + esc((p.name + ' ' + p.num).toLowerCase()) + '"><span class="bp-num">' + esc(p.num) + '</span><span class="bp-main"><b>' + esc(p.name) + '</b><small>' + esc(p.squad.name) + ' &middot; ' + esc(p.squad.asOf) + '</small></span>' + (p.commit ? '<span class="chip">' + esc(p.commit.school) + '</span>' : '') + '</a>';
      }).join('') + '</div>' +
      '<p class="fine">Names, numbers and teams come from each team\'s public tournament roster, dated as shown. Graduation year, positions and video are added by each family and are not shown until they are.</p>' +
      '</div></section>';
    var ds = D.staff[1];
    h += '<section class="sec sec-navy"><div class="wrap narrow center"><h2>Recruiting contact</h2><p>' + esc(ds.name) + ', Showcase Teams Director</p><div class="cta-row center"><a class="btn btn-sky" href="tel:' + ds.tel + '">' + ds.phone + '</a><a class="btn btn-line" href="contact.html">Contact page</a></div></div></section>';
    return h;
  };
  P.players.init = function () {
    var q = document.getElementById('bq'), seg = document.getElementById('bseg'), cards = [].slice.call(document.querySelectorAll('#board .bp')), f = 'all';
    function run() {
      var t = q.value.trim().toLowerCase(), n = 0;
      cards.forEach(function (c) {
        var ok = (!t || c.getAttribute('data-s').indexOf(t) > -1) && (f === 'all' || (f === 'open' ? c.getAttribute('data-open') === '1' : (c.getAttribute('data-age') === f || c.getAttribute('data-age') === 'all')));
        c.hidden = !ok; if (ok && !c.classList.contains('bp-sample')) n++;
      });
      document.getElementById('bcount').textContent = n + ' players shown';
    }
    q.addEventListener('input', run);
    seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; f = b.getAttribute('data-f'); [].forEach.call(seg.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); run(); });
    run();
  };

  P.player = function () {
    var id = qs.get('p') || 'sample', ds = D.staff[1], h;
    var p = boardPlayers().filter(function (x) { return x.id === id; })[0];
    if (!p) {
      var s = D.samplePlayer;
      h = '<section class="phead pl-head"><div class="wrap"><p class="kicker">Recruiting profile</p><div class="pl-top"><span class="pl-num">' + s.num + '</span><div><h1>' + s.name + '</h1><p class="lede">' + s.team + ' &middot; Class of ' + s.grad + ' &middot; ' + s.pos + '</p></div></div><p class="sample on-dark">Sample profile. Not a real player. Every number on this page is made up to show the layout.</p></div>' + WAVE + '</section>';
      h += '<section class="sec"><div class="wrap pl-grid">' +
        '<div class="card"><h3>About</h3><p>' + esc(s.about) + '</p><dl class="kv"><div><dt>Bats</dt><dd>' + s.bats + '</dd></div><div><dt>Throws</dt><dd>' + s.throws + '</dd></div><div><dt>Positions</dt><dd>' + s.pos + '</dd></div><div><dt>Class</dt><dd>' + s.grad + '</dd></div></dl></div>' +
        '<div class="card"><h3>Measurables</h3>' + sample() + '<dl class="kv">' + s.measurables.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>Season line</h3>' + sample() + '<dl class="kv">' + s.season.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>Where to see her</h3>' + sample() + '<ul class="plain">' + s.schedule.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul><p class="fine">A skills video link and a transcript request button go here.</p></div>' +
        '</div></section>';
    } else {
      h = '<section class="phead pl-head"><div class="wrap"><p class="kicker">Recruiting profile</p><div class="pl-top"><span class="pl-num">' + esc(p.num) + '</span><div><h1>' + esc(p.name) + '</h1><p class="lede">' + esc(p.squad.name) + ' &middot; Roster as of ' + esc(p.squad.asOf) + '</p></div></div>' + (p.commit ? '<p class="committed">Committed: ' + esc(p.commit.school) + ', class of ' + p.commit.year + '</p>' : '') + '</div>' + WAVE + '</section>';
      h += '<section class="sec"><div class="wrap pl-grid">' +
        '<div class="card"><h3>Team</h3><dl class="kv"><div><dt>Team</dt><dd><a href="team.html?t=' + p.age.id + '#' + p.squad.id + '">' + esc(p.squad.name) + '</a></dd></div><div><dt>Number</dt><dd>' + esc(p.num) + '</dd></div><div><dt>Head coach</dt><dd>' + esc(p.squad.coaches[0]) + '</dd></div>' + (p.commit ? '<div><dt>College</dt><dd>' + esc(p.commit.school) + '</dd></div>' : '') + '</dl></div>' +
        '<div class="card"><h3>Profile</h3><p>Graduation year, positions, measurables and video are added by the player and her family, then approved by her coach. Nothing is shown here until they are.</p><a class="more" href="player.html?p=sample">See a filled in sample profile</a></div>' +
        '<div class="card card-navy"><h3>College coaches</h3><p>To ask about ' + esc(p.name.split(' ')[0]) + ', contact ' + esc(ds.name) + ', Showcase Teams Director.</p><a class="btn btn-sky" href="tel:' + ds.tel + '">' + ds.phone + '</a></div>' +
        '</div></section>';
    }
    h += '<div class="wrap back"><a class="more back-link" href="players.html">Back to the players board</a></div>';
    return h;
  };

  P.commits = function () {
    var fsc = allCommits.filter(function (c) { return /Farmingdale/.test(c.school); }).length;
    var schools = {}; allCommits.forEach(function (c) { schools[c.school.replace(/ \(club team\)/, '')] = 1; });
    var h = hero('College commitments', allCommits.length + ' commitments.<br>' + D.commits.length + ' classes.', 'Every commitment the club lists, from the class of ' + D.commits[D.commits.length - 1].year + ' to the class of ' + D.commits[0].year + '.');
    h += '<nav class="pills wrap" id="cy" aria-label="Classes"><a href="#all" data-y="all" aria-current="true">All</a>' + D.commits.map(function (c) { return '<a href="#c' + c.year + '" data-y="' + c.year + '">' + c.year + '</a>'; }).join('') + '</nav>';
    h += D.commits.map(function (c) {
      return '<section class="sec cyear" data-y="' + c.year + '" id="c' + c.year + '"><div class="wrap"><div class="sec-head"><h2>Class of ' + c.year + '</h2><span class="count">' + c.list.length + ' commitments</span></div><div class="commit-grid">' + c.list.map(function (r) { return commitCard({ name: r[0], school: r[1], year: c.year }); }).join('') + '</div></div></section>';
    }).join('');
    h += '<section class="sec sec-navy"><div class="wrap narrow center"><h2>' + fsc + ' of them stayed home</h2><p>' + fsc + ' Surge players went on to Farmingdale State College, where Coach Pennino leads the softball program.</p><div class="cta-row center"><a class="btn btn-sky" href="players.html">Players board</a></div></div></section>';
    return h;
  };
  P.commits.init = function () {
    var nav = document.getElementById('cy');
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return; e.preventDefault();
      var y = a.getAttribute('data-y');
      [].forEach.call(nav.children, function (x) { if (x === a) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
      [].forEach.call(document.querySelectorAll('.cyear'), function (s) { s.hidden = !(y === 'all' || s.getAttribute('data-y') === y); });
    });
  };

  P.schedule = function () {
    var h = hero('Schedule and results', 'On the field', 'Top finishes for Surge teams since fall 2024.');
    h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>Results</h2><div class="seg" id="rseg" role="group" aria-label="Filter by age"><button type="button" data-f="all" aria-pressed="true">All</button>' + ['12u', '14u', '16u', '18u'].map(function (a) { return '<button type="button" data-f="' + a + '" aria-pressed="false">' + a.toUpperCase() + '</button>'; }).join('') + '</div></div>' +
      '<ul class="res-list" id="rlist">' + D.results.slice().sort(function (a, b) { var k = function (r) { return r.champ ? 2 : r.top ? 1 : 0; }; return k(b) - k(a) || (a.sort < b.sort ? 1 : -1); }).map(function (r) { return resultRow(r).replace('<li class="res', '<li data-age="' + r.age + '" class="res'); }).join('') + '</ul>' +
      '<p class="fine">Results shown are highlights: titles, top finishes and winning weekends, taken from each team\'s public Fastpitch Nation page. Dates are the first day of each event.</p></div></section>';
    h += '<section class="sec sec-ice"><div class="wrap"><div class="sec-head"><h2>Coming up</h2></div>' + sample('the club has not posted its 2027 schedule. These rows only show how one would look.') +
      '<ul class="up">' + D.sampleSchedule.map(function (s) { return '<li><span class="up-date">' + esc(s.date) + '</span><div><b>' + esc(s.what) + '</b><small>' + esc(s.where) + '</small></div><span class="chip chip-sample">Sample</span></li>'; }).join('') + '</ul></div></section>';
    return h;
  };
  P.schedule.init = function () {
    var seg = document.getElementById('rseg');
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var f = b.getAttribute('data-f');
      [].forEach.call(seg.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      [].forEach.call(document.querySelectorAll('#rlist > li'), function (li) { li.hidden = !(f === 'all' || li.getAttribute('data-age') === f); });
    });
  };

  P.tryouts = function () {
    var pre = qs.get('age') || '';
    var h = hero('Tryouts', '2026-27 tryout interest form', 'Open for 10U, 12U, 14U, 16U and 18U. Tell the coaches about your player and they will follow up.');
    h += '<section class="sec"><div class="wrap two">' +
      '<div class="side"><h2>How it works</h2><ol class="steps"><li><b>Fill out the form.</b> One per player. It asks the same questions as the club\'s own form.</li><li><b>The club confirms.</b> Your email is used to confirm tryout registration and send important updates.</li><li><b>She gets on the field.</b> Coaches place each player with the right age group and team.</li></ol>' +
      '<div class="note-card"><h3>16U and 18U showcase teams</h3><p>' + esc(D.showcaseNote) + '</p></div>' +
      '<p class="fine">Questions about tryouts: <a href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
      '<form class="form form-navy" id="tryForm" novalidate><h2>Player</h2><div class="grid2">' + field('Player\'s first name', 'first') + field('Player\'s last name', 'last') + field('Date of birth', 'dob', 'date') +
      '<label class="f"><span>Team trying out for</span><select name="age" required><option value="">Choose</option>' + D.tryoutAges.map(function (a) { return '<option value="' + a + '"' + (a === pre ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label></div>' +
      '<fieldset class="f showcase" id="showcase" hidden><legend>Is your daughter looking to be on a team that attends College Showcases? (16u/18u only)</legend><div class="choices"><label><input type="radio" name="showcase" value="Yes"><span>Yes</span></label><label><input type="radio" name="showcase" value="No"><span>No</span></label></div></fieldset>' +
      '<div class="grid2">' + select('Primary position', 'pos', D.positions) + field('Player\'s hometown', 'town') + '</div>' +
      '<fieldset class="f"><legend>Secondary positions</legend><div class="choices wrap-choices">' + D.positions.map(function (p) { return '<label><input type="checkbox" name="pos2" value="' + p + '"><span>' + p + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<label class="f"><span>Daughter\'s previous travel teams</span><textarea name="prev" rows="3"></textarea></label>' +
      '<h2>Parent or guardian</h2><div class="grid2">' + field('Email address', 'email', 'email') + field('Parent\'s phone number', 'phone', 'tel') + '</div>' +
      '<label class="check"><input type="checkbox" name="updates" checked><span>Yes, I\'d like to receive email updates</span></label>' +
      '<p class="err" id="tryErr" hidden>Please fill in the highlighted fields.</p>' +
      '<button class="btn btn-sky btn-wide" type="submit">Send interest form</button><p class="fine on-dark">Sample form. Nothing is sent.</p></form>' +
      '</div></section>';
    return h;
  };
  P.tryouts.init = function () {
    var f = document.getElementById('tryForm'), sc = document.getElementById('showcase');
    function sync() { var v = f.elements.age.value; sc.hidden = !(v === '16u' || v === '18u'); }
    f.addEventListener('change', sync); sync();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(f, 'tryErr')) return;
      sampleDone(f, 'Thanks. That is what a family would see.', ['<b>' + esc(f.elements.first.value + ' ' + f.elements.last.value) + '</b>, ' + esc(f.elements.age.value) + ', ' + esc(f.elements.pos.value) + (sc.hidden || !f.elements.showcase.value ? '' : ', showcase: ' + esc(f.elements.showcase.value)) + '.', 'On the real site this goes straight to the club and the family gets a confirmation email.']);
    });
  };
  function validate(f, errId) {
    var bad = null;
    [].forEach.call(f.querySelectorAll('[required]'), function (el) { var ok = el.offsetParent === null || el.checkValidity(); el.classList.toggle('bad', !ok); if (!ok && !bad) bad = el; });
    document.getElementById(errId).hidden = !bad; if (bad) bad.focus();
    return !bad;
  }

  P.register = function () {
    var squads = []; D.ages.forEach(function (a) { if (!a.squads.length) squads.push(a.label); a.squads.forEach(function (s) { squads.push(s.name); }); });
    var h = hero('Register', 'Player registration', 'For players who have been offered a roster spot. One form, done on a phone, no paper.');
    h += '<section class="sec"><div class="wrap two">' +
      '<div class="side"><h2>What families fill in</h2><ol class="steps"><li><b>Player and team.</b> Name, date of birth, team, uniform number and sizes.</li><li><b>Parent and emergency contact.</b></li><li><b>Agreements.</b> Code of conduct and medical release, signed on screen.</li></ol>' +
      '<div class="note-card"><h3>Fees</h3><p>Fees are set by the club and are not shown on this sample. No payment is taken on this page and there are no card fields.</p></div></div>' +
      '<form class="form form-navy" id="regForm" novalidate><p class="sample on-dark">Sample form. Nothing is sent.</p><h2>Player</h2><div class="grid2">' + field('First name', 'first') + field('Last name', 'last') + field('Date of birth', 'dob', 'date') + select('Team', 'team', squads) + field('Preferred number', 'num', 'text', 'inputmode="numeric" maxlength="2"') + select('Jersey size', 'size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div>' +
      '<h2>Parent or guardian</h2><div class="grid2">' + field('Full name', 'parent') + field('Email address', 'email', 'email') + field('Phone number', 'phone', 'tel') + field('Emergency contact and phone', 'emerg') + '</div>' +
      '<label class="check"><input type="checkbox" name="conduct" required><span>We agree to the club code of conduct.</span></label>' +
      '<label class="check"><input type="checkbox" name="medical" required><span>We agree to the medical release.</span></label>' +
      '<p class="err" id="regErr" hidden>Please fill in the highlighted fields.</p>' +
      '<button class="btn btn-sky btn-wide" type="submit">Submit registration</button></form>' +
      '</div></section>';
    return h;
  };
  P.register.init = function () {
    var f = document.getElementById('regForm');
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!validate(f, 'regErr')) return; sampleDone(f, 'Registration received. That is what a family would see.', ['<b>' + esc(f.elements.first.value + ' ' + f.elements.last.value) + '</b>, ' + esc(f.elements.team.value) + '.', 'On the real site the coach sees this on the team roster right away.']); });
  };

  P.coaches = function () {
    var h = hero('Coaches', 'College coaches run this club', 'The two people who run LI Surge also coach together at Farmingdale State College.');
    h += '<section class="sec"><div class="wrap staff">' + D.staff.map(function (s) {
      return '<article class="staff-card" id="' + s.id + '"><div class="staff-top">' + avatar(s.name, s.photo, 'av-xl') + '<div><h2>' + esc(s.name) + '</h2><p class="role">' + esc(s.role) + '</p><a class="tel" href="tel:' + s.tel + '">' + s.phone + '</a></div></div>' +
        '<ul class="fact-list">' + s.facts.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<div class="bio">' + s.bio.map(function (b, i) { return i < 2 ? '<p>' + esc(b) + '</p>' : ''; }).join('') + (s.bio.length > 2 ? '<details><summary>Full bio</summary>' + s.bio.slice(2).map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</details>' : '') + '</div></article>';
    }).join('') + '</div></section>';
    h += '<section class="sec sec-ice"><div class="wrap"><div class="sec-head"><h2>Team coaches</h2></div><div class="table-wrap"><table class="roster coach-table"><thead><tr><th>Team</th><th>Head coach</th><th>Also coaching</th></tr></thead><tbody>' +
      [].concat.apply([], D.ages.map(function (a) { return a.squads.map(function (s) { return '<tr><td><a href="team.html?t=' + a.id + '#' + s.id + '">' + esc(s.name) + '</a><small>' + esc(s.asOf) + '</small></td><td>' + esc(s.coaches[0]) + '</td><td>' + esc(s.coaches.slice(1).join(', ')) + '</td></tr>'; }); })).join('') +
      '</tbody></table></div><p class="fine">Team coaches as entered on each team\'s public Fastpitch Nation page for the season shown.</p></div></section>';
    h += '<section class="sec sec-navy"><div class="wrap narrow"><blockquote class="big-quote">' + D.quote.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '<footer>' + esc(D.quoteSign) + '<br>Coach Liz Pennino</footer></blockquote></div></section>';
    return h;
  };

  P.about = function () {
    var h = hero('About LI Surge', 'More than softball', 'A girls softball organization with a strong footprint in the Long Island community, founded in ' + C.founded + '.');
    if (D.photos.about) h += '<div class="wrap">' + photoBox(D.photos.about, D.photos.aboutAlt, 'wide') + '</div>';
    h += '<section class="sec"><div class="wrap narrow"><h2>Our mission</h2>' + D.mission.map(function (m) { return '<p class="big">' + esc(m) + '</p>'; }).join('') + '</div></section>';
    h += '<section class="sec sec-ice"><div class="wrap"><div class="sec-head"><h2>Six core values</h2></div><ol class="values">' + D.values.map(function (v, i) { return '<li><span>0' + (i + 1) + '</span><b>' + esc(v) + '</b></li>'; }).join('') + '</ol></div></section>';
    h += '<section class="sec"><div class="wrap"><div class="sec-head"><h2>The short version</h2></div><div class="about-grid">' +
      '<div class="card"><h3>' + C.founded + '</h3><p>Liz Pennino founds LI Surge Fastpitch two years after assisting the Bay Shore High School varsity team that reached the New York State Championship.</p></div>' +
      '<div class="card"><h3>10U to 18U</h3><p>Five age groups on the 2026-27 tryout form, with College Showcase teams at 16U and 18U.</p></div>' +
      '<div class="card"><h3>' + allCommits.length + ' commitments</h3><p>College commitments across ' + D.commits.length + ' graduating classes listed by the club.</p><a class="more" href="commits.html">See them all</a></div>' +
      '</div></div></section>';
    h += '<section class="cta-band"><div class="wrap"><h2>' + esc(C.motto).replace('. ', '.<br>') + '</h2><div class="cta-row"><a class="btn btn-sky" href="coaches.html">Meet the coaches</a><a class="btn btn-line" href="tryouts.html">Tryouts</a></div></div></section>';
    return h;
  };

  P.photos = function () {
    var g = D.photos.gallery;
    var h = hero('Photos', 'Surge in pictures', g.length ? 'Tap any photo to see it full size.' : 'Follow the club for the latest photos.');
    if (g.length) {
      h += '<section class="sec"><div class="wrap"><div class="gallery">' + g.map(function (p, i) { return '<button type="button" class="g-item" data-i="' + i + '" style="aspect-ratio:' + (p.w || 4) + '/' + (p.h || 3) + '"><img src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '" loading="lazy"></button>'; }).join('') + '</div></div></section>' +
        '<div class="lightbox" id="lb" hidden><button type="button" class="lb-x" aria-label="Close">Close</button><img alt=""><p></p></div>';
    } else {
      h += '<section class="sec"><div class="wrap narrow"><div class="empty"><h2>Gallery ready for the club\'s photos</h2><p>The club posts its team and tournament photos on Instagram and Facebook. On the finished site they appear here in a tap to enlarge gallery, sorted by team and season, and a coach can add new ones from a phone.</p><div class="cta-row"><a class="btn btn-sky" href="' + C.instagram + '" target="_blank" rel="noopener">Instagram ' + C.instagramHandle + '</a><a class="btn btn-navy" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></div></div></div></section>';
    }
    return h;
  };
  P.photos.init = function () {
    var lb = document.getElementById('lb'); if (!lb) return;
    var img = lb.querySelector('img'), cap = lb.querySelector('p');
    document.querySelector('.gallery').addEventListener('click', function (e) { var b = e.target.closest('.g-item'); if (!b) return; var p = D.photos.gallery[+b.getAttribute('data-i')]; img.src = p.src; img.alt = p.alt || ''; cap.textContent = p.alt || ''; lb.hidden = false; });
    function close() { lb.hidden = true; img.removeAttribute('src'); }
    lb.addEventListener('click', function (e) { if (e.target !== img) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  };

  P.news = function () {
    return hero('News', 'Club news', 'Commitments, results and announcements.') + '<section class="sec"><div class="wrap"><div class="news-grid">' + D.news.map(newsCard).join('') + '</div></div></section>';
  };

  P.contact = function () {
    var h = hero('Contact', 'Talk to the coaches', 'Call, email, or send a note from here.');
    h += '<section class="sec"><div class="wrap two">' +
      '<div class="side">' + D.staff.map(function (s) { return '<div class="contact-card">' + avatar(s.name, s.photo) + '<div><h2>' + esc(s.name) + '</h2><p class="role">' + esc(s.role) + '</p><a class="tel" href="tel:' + s.tel + '">' + s.phone + '</a>' + (s.email ? '<a class="mail" href="mailto:' + s.email + '">' + s.email + '</a>' : '') + '</div></div>'; }).join('') +
      '<div class="note-card"><h3>Follow LI Surge</h3><p class="socials"><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram ' + C.instagramHandle + '</a><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook: Long Island Surge Fastpitch</a><a href="' + C.x + '" target="_blank" rel="noopener">X ' + C.xHandle + '</a></p></div></div>' +
      '<form class="form form-navy" id="conForm" novalidate><h2>Send a note</h2>' + field('Your name', 'name') + field('Email address', 'email', 'email') + select('About', 'about', ['Tryouts', 'A current team', 'College recruiting', 'Something else']) +
      '<label class="f"><span>Message</span><textarea name="msg" rows="5" required></textarea></label><p class="err" id="conErr" hidden>Please fill in the highlighted fields.</p><button class="btn btn-sky btn-wide" type="submit">Send</button><p class="fine on-dark">Sample form. Nothing is sent.</p></form>' +
      '</div></section>';
    return h;
  };
  P.contact.init = function () {
    var f = document.getElementById('conForm');
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!validate(f, 'conErr')) return; sampleDone(f, 'Message ready. That is what a visitor would see.', ['On the real site this lands in the club\'s inbox.']); });
  };

  /* ---------- boot ---------- */
  var render = P[page] || P.home;
  app.innerHTML = '<a class="skip" href="#main">Skip to content</a>' + header() + '<main id="main">' + render() + '</main>' + footer();
  if (render.init) render.init();
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () { var open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open ? 'true' : 'false'); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.classList.toggle('menu-open', open); });
  var titles = { teams: 'Teams', team: 'Team', players: 'Players board', player: 'Player profile', commits: 'College commitments', schedule: 'Schedule and results', tryouts: 'Tryouts', register: 'Register', coaches: 'Coaches', about: 'About', photos: 'Photos', news: 'News', contact: 'Contact' };
  if (titles[page]) document.title = titles[page] + ' | LI Surge Fastpitch';
})();

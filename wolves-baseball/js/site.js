/* Wolves Baseball sample site: renders every page from js/data.js. No tracking, no network calls, forms send nothing. */
(function () {
  var D = window.WOLVES, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ph(name) { return 'img/photos/' + name + '.webp'; }
  function pic(name, alt, ratio, pos, cls) {
    return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + ph(name) + '" alt="' + esc(alt) + '" loading="lazy" style="object-position:' + (pos || '50% 50%') + '"></div>';
  }
  function sample(t) { return '<span class="sample">Sample' + (t ? ': ' + esc(t) : '') + '</span>'; }
  function initials(n) { var p = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); }
  function plate(txt, cls) { return '<span class="plate ' + (cls || '') + '"><b>' + esc(txt) + '</b></span>'; }
  function arrow() { return '<svg class="arr" viewBox="0 0 20 12" aria-hidden="true"><path d="M0 6h17M12 1l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; }
  function btn(label, href, kind) { return '<a class="btn ' + (kind || '') + '" href="' + href + '">' + esc(label) + arrow() + '</a>'; }
  function head(eyebrow, title, lead) {
    return '<header class="phead"><div class="wrap"><p class="eyebrow">' + esc(eyebrow) + '</p><h1>' + esc(title) + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div></header>';
  }
  function sec(inner, cls) { return '<section class="sec ' + (cls || '') + '"><div class="wrap">' + inner + '</div></section>'; }
  function h2(eyebrow, title) { return '<div class="h2"><p class="eyebrow">' + esc(eyebrow) + '</p><h2>' + esc(title) + '</h2></div>'; }

  /* ---------- chrome ---------- */
  function header() {
    var links = D.nav.map(function (n) { return '<a href="' + n[1] + '"' + (n[1] === page + '.html' ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('');
    return '<header class="top"><div class="wrap top__in">' +
      '<a class="brand" href="index.html" aria-label="Wolves Baseball home"><img src="img/logo-navy.png" alt="Wolves Baseball" width="564" height="143"></a>' +
      '<nav class="top__nav" aria-label="Main">' + D.nav.filter(function (n) { return ['Teams', 'Camps', 'College', 'Players', 'Schedule', 'Coaches', 'Community'].indexOf(n[0]) > -1; }).map(function (n) { return '<a href="' + n[1] + '"' + (n[1] === page + '.html' ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>' +
      '</div><nav class="menu" id="menu" aria-label="All pages" hidden><div class="wrap">' + links + '</div></nav></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap foot__in">' +
      '<img class="foot__logo" src="img/logo-white.png" alt="Wolves Baseball" width="564" height="143">' +
      '<p class="foot__line">' + esc(D.club.address1) + ' ' + esc(D.club.address2) + ' <span>|</span> <a href="' + D.club.phoneHref + '">' + D.club.phone + '</a> <span>|</span> <a href="mailto:' + D.club.email + '">' + D.club.email + '</a></p>' +
      '<p class="foot__links">' + D.nav.map(function (n) { return '<a href="' + n[1] + '">' + n[0] + '</a>'; }).join('') + '</p>' +
      '<p class="foot__fine">Sample site built for Wolves Baseball by Main Line Web Design. Not the club\'s official site.</p>' +
      '</div></footer>';
  }
  function tryoutBand() {
    return '<section class="band stripes"><div class="wrap band__in"><div><p class="eyebrow">Join the Wolves</p><h2>Players only need to attend one tryout day.</h2></div>' +
      '<div class="band__btns">' + btn('Tryout sign up', 'tryouts.html', 'btn--light') + btn('Ask a question', 'contact.html', 'btn--ghostlight') + '</div></div></section>';
  }

  /* ---------- sample forms ---------- */
  function field(label, name, type, req, extra) {
    return '<label class="f"><span>' + esc(label) + (req ? ' *' : '') + '</span><input type="' + (type || 'text') + '" name="' + name + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></label>';
  }
  function selectF(label, name, opts, req) {
    return '<label class="f"><span>' + esc(label) + (req ? ' *' : '') + '</span><select name="' + name + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>';
  }
  function wireForms() {
    Array.prototype.forEach.call(document.querySelectorAll('form.sample-form'), function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (f.dataset.guard && !window[f.dataset.guard](f)) return;
        var sum = f.dataset.summary && window[f.dataset.summary] ? window[f.dataset.summary](f) : '';
        var box = document.createElement('div'); box.className = 'done'; box.setAttribute('role', 'status'); box.tabIndex = -1;
        box.innerHTML = '<p class="done__t">' + esc(f.dataset.done || 'Thanks. This is where your confirmation would appear.') + '</p>' + sum + '<p class="done__s">This is a sample site. Nothing was sent or saved, and no one at the club was contacted.</p>';
        f.parentNode.replaceChild(box, f); box.focus(); box.scrollIntoView({ block: 'center' });
      });
    });
  }

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var nCommit = D.commits.length;
    var c26 = D.commits.filter(function (c) { return c.cls === '2026'; });
    return '<section class="hero"><div class="hero__photo"><img src="' + ph('trophy') + '" alt="Wolves players lift a tournament trophy together" fetchpriority="high"></div>' +
      '<div class="hero__panel stripes"><div class="hero__txt"><p class="eyebrow">Louisville, Kentucky <i></i> Est. 2012</p>' +
      '<h1>Play the right way.</h1>' +
      '<p class="hero__lead">Travel baseball for ages 7U to 18U, coached by former college and professional players.</p>' +
      '<div class="hero__btns">' + btn('Tryout sign up', 'tryouts.html', 'btn--light') + btn('Camps and clinics', 'camps.html', 'btn--ghostlight') + '</div></div></div></section>' +

      '<section class="facts"><div class="wrap facts__in">' +
      '<div><b>2012</b><span>Founded in Louisville</span></div><div><b>7U to 18U</b><span>Age groups at tryouts</span></div>' +
      '<div><b>' + nCommit + '</b><span>College commitments listed since 2015</span></div><div><b>5 levels</b><span>D1, D2, D3, NAIA and NJCAA</span></div></div></section>' +

      sec('<div class="split"><div class="split__txt">' + h2('Who we are', 'Our first priority is to prepare our young men to succeed in life.') +
        '<p>' + esc(D.about[1]) + '</p><p>' + esc(D.about[2]) + '</p>' + btn('Meet the coaches', 'coaches.html', 'btn--line') + '</div>' +
        '<div class="split__pic">' + pic('four-teammates', 'Four young Wolves teammates arm in arm at the field', '4/3', '50% 30%') + '</div></div>') +

      sec(h2('Teams', 'Eleven age groups, one way of playing.') +
        '<div class="ages">' + D.teams.slice().reverse().map(function (t) { return '<a class="age" href="team.html?t=' + t.id + '">' + plate(t.age.replace('17/18U', '18U'), 'plate--lg') + '<span class="vh">Wolves ' + esc(t.age) + '</span></a>'; }).join('') + '</div>' +
        '<p class="cta-row">' + btn('All teams', 'teams.html', 'btn--line') + '</p>', 'sec--tint') +

      '<section class="sec sec--navy stripes"><div class="wrap"><div class="split split--rev"><div class="split__txt">' + h2('Camps and clinics', 'Open to every player, on any team.') +
        '<p>Whether you play on the Wolves or for another team, our coaching staff wants to provide your athlete with the best instruction in the area. Hitting, pitching, fielding, catching and baserunning, year round, at our indoor facility in Louisville.</p>' +
        '<ul class="ticks"><li>5 week hitting, pitching and defensive clinics</li><li>Summer skills camps and single session clinics</li><li>Wolf Pups Camps for the youngest players</li></ul>' +
        btn('See sessions and sign up', 'camps.html', 'btn--light') + '</div>' +
        '<div class="split__pic">' + pic('camp-outdoor', 'Players at a Wolves outdoor camp', '1/1', '50% 60%') + '</div></div></div></section>' +

      sec(h2('College commitments', 'From the Wolves to every level of college baseball.') +
        '<div class="split"><div class="split__txt"><p>The Wolves started in 2012 with two 16U showcase teams. The long-term goal of the program is to assist players through the recruiting process, help them get into college, and graduate.</p>' +
        '<p class="small">Class of 2026 so far:</p><ul class="clist">' + c26.map(function (c) { return '<li><b>' + esc(c.name) + '</b><span>' + esc(c.school) + '</span></li>'; }).join('') + '</ul>' +
        btn('All ' + nCommit + ' commitments', 'commits.html', 'btn--line') + '</div>' +
        '<div class="split__pic">' + pic('patterson', 'A Wolves hitter walks to the plate at the Louisville Baseball stadium', '4/3', '50% 60%') + '</div></div>') +

      sec(h2('Results', 'Recent tournament highlights.') + '<div class="hl">' +
        D.results.map(function (r) { var e = r.events[0]; return '<a class="hl__c" href="schedule.html"><p class="hl__rec">' + r.record + '</p><p class="hl__team">' + esc(r.team) + ', ' + r.season + '</p><p class="hl__fin">' + esc(e.finish) + '</p><p class="hl__ev">' + esc(e.name) + '</p></a>'; }).join('') +
        '</div><p class="note">Records are Perfect Game event records. Results shown are highlights.</p>', 'sec--tint') +

      sec('<div class="split"><div class="split__pic">' + pic('arena', 'Wolves players on a team outing at a Louisville arena', '4/3', '50% 45%') + '</div><div class="split__txt">' + h2('Beyond the field', 'More than a team.') +
        '<p>Community service is at the heart of Wolves Baseball. Each year we take part in toy drives, coat and shoe drives and baseball equipment donations with local and national non-profit organizations.</p>' + btn('Community', 'community.html', 'btn--line') + '</div></div>') +

      sec(h2('Photos', 'Around the Wolves.') + '<div class="strip">' + ['belts', 'slide-home', 'lineup-cards', 'five-teammates', 'huddle-backs', 'mascot'].map(function (n) {
        var cap = D.photos.filter(function (p) { return p[0] === n; })[0]; return '<a href="photos.html" class="strip__i">' + pic(n, cap ? cap[1] : 'Wolves Baseball', '3/2', '50% 35%') + '</a>'; }).join('') + '</div><p class="cta-row">' + btn('All photos', 'photos.html', 'btn--line') + '</p>', 'sec--tint') +
      tryoutBand();
  };

  P.teams = function () {
    return head('Teams', 'Wolves teams, 7U to 18U', 'The club runs tryouts for eleven age groups. Older age groups field more than one team (Gold, Navy, Black and Grey).') +
      sec('<div class="tgrid">' + D.teams.map(function (t) {
        var sq = (t.squads || []).map(function (s) { return s.name.replace('Wolves ', ''); }).join(', ');
        var rec = (t.squads || []).filter(function (s) { return s.finish; })[0];
        return '<a class="tcard" href="team.html?t=' + t.id + '">' + plate(t.age.replace('17/18U', '18U'), 'plate--lg') + '<div class="tcard__b"><h3>' + esc(t.age) + '</h3><p>' + esc(t.blurb) + '</p>' +
          (rec ? '<p class="tcard__m">' + esc(rec.finish) + '</p>' : (sq ? '<p class="tcard__m">' + esc(sq) + '</p>' : '')) + '</div>' + arrow() + '</a>';
      }).join('') + '</div><p class="note">Age groups are the eleven listed on the club\'s tryout form. Team names, coaches and records come from the club\'s staff page and public Perfect Game team pages.</p>') +
      sec(pic('lineup-cards', 'A Wolves team lined up along the baseline at the Louisville Baseball stadium', '21/10', '50% 40%', 'pic--wide'), 'sec--flush') + tryoutBand();
  };

  function rosterTable(list) {
    return '<div class="tblwrap"><table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>B/T</th><th>Class</th></tr></thead><tbody>' +
      list.map(function (p) {
        var link = p.grad >= 2027 ? '<a href="player.html?p=' + D.slug(p.name) + '">' + esc(p.name) + '</a>' : esc(p.name);
        var c = D.commitOf[p.name] ? '<span class="tag">' + esc(D.commitOf[p.name]) + '</span>' : '';
        return '<tr><td class="num">' + (p.no === '' ? '' : esc(p.no)) + '</td><td>' + link + c + '</td><td>' + p.pos + '</td><td>' + p.bt + '</td><td>' + p.grad + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  P.team = function () {
    var t = D.teams.filter(function (x) { return x.id === qs.get('t'); })[0] || D.teams[0];
    document.title = 'Wolves ' + t.age + ' | Wolves Baseball';
    var out = '<header class="phead phead--team"><div class="wrap phead__row">' + plate(t.age.replace('17/18U', '18U'), 'plate--xl plate--light') + '<div><p class="eyebrow"><a href="teams.html">Teams</a></p><h1>Wolves ' + esc(t.age) + '</h1><p class="lead">' + esc(t.blurb) + '</p></div></div></header>';
    var body = '';
    if (t.upcoming) body += '<p class="callout">' + esc(t.upcoming) + '</p>';
    (t.squads || []).forEach(function (s) {
      body += '<article class="squad"><div class="squad__h"><h2>' + esc(s.name) + '</h2><p>' + s.season + ' season <i></i> Head coach ' + esc(s.coach) + '</p></div>';
      if (s.record || s.finish) body += '<div class="squad__st">' + (s.record ? '<div><b>' + s.record + '</b><span>Perfect Game event record</span></div>' : '') + (s.finish ? '<div><b class="sm">' + esc(s.finish.split(',')[0]) + '</b><span>' + esc(s.finish.split(', ')[1]) + '</span></div>' : '') + '</div>';
      if (s.honors) body += '<p class="squad__hon"><b>All Tournament Team</b> (' + esc(s.honorsEvent) + '): ' + s.honors.map(esc).join(', ') + '</p>';
      if (s.honorsCount) body += '<p class="squad__hon"><b>All Tournament Team:</b> ' + s.honorsCount + ' Wolves named at the ' + esc(s.honorsEvent) + '</p>';
      if (s.roster) body += rosterTable(s.roster) + '<p class="note">' + esc(s.note) + '</p>';
      else body += '<p class="note">Roster not shown. For 14U and under this page is ready for the club to add first names and numbers.</p>';
      body += '</article>';
    });
    if (!t.squads) body += '<article class="squad"><div class="squad__h"><h2>Wolves ' + esc(t.age) + '</h2><p>Roster page ready for the club</p></div>' +
      '<div class="tblwrap"><table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Pos</th></tr></thead><tbody><tr><td class="num">00</td><td>First name, last initial ' + sample() + '</td><td>IF</td></tr></tbody></table></div>' +
      '<p class="note">The club does not publish rosters for this age group, so none is shown here. Coaches can add one from a phone.</p></article>';
    if (t.note) body += '<p class="callout">' + esc(t.note) + '</p>';
    if (t.staffNote) body += '<p class="note">' + esc(t.staffNote) + '</p>';
    var fig = '<figure class="fig">' + (t.contain ? '<div class="pic pic--contain" style="aspect-ratio:1436/631"><img src="' + ph(t.photo) + '" alt="Wolves Baseball club photo"></div>' : pic(t.photo, 'Wolves Baseball club photo', '4/3', t.pos)) + '<figcaption>Club photo from the Wolves library.</figcaption></figure>';
    var others = '<div class="chips">' + D.teams.map(function (x) { return '<a href="team.html?t=' + x.id + '"' + (x.id === t.id ? ' aria-current="page"' : '') + '>' + x.age + '</a>'; }).join('') + '</div>';
    return out + sec('<div class="tlay"><div>' + body + '</div><aside>' + fig + '<div class="side"><h3>Want to play ' + esc(t.age) + '?</h3><p>Sign up for a tryout. Players only need to attend one tryout day.</p>' + btn('Tryout sign up', 'tryouts.html?age=' + encodeURIComponent(t.age)) + '</div></aside></div>') +
      sec('<p class="eyebrow">All age groups</p>' + others, 'sec--tint sec--slim');
  };

  P.players = function () {
    var grads = [2027, 2028, 2029];
    return head('For college coaches', 'Players board', 'High school age Wolves from the 2026 summer rosters, classes of 2027 to 2029. Tap a player for his page.') +
      sec('<div class="filters" id="filters"><div class="seg" role="group" aria-label="Class">' + ['All'].concat(grads).map(function (g, i) { return '<button type="button" data-g="' + g + '"' + (i === 0 ? ' class="on"' : '') + '>' + g + '</button>'; }).join('') + '</div>' +
        '<label class="f f--inline"><span>Position</span><select id="posf"><option value="">Any</option><option value="P">Pitchers</option><option value="C">Catchers</option><option value="IF">Infield</option><option value="OF">Outfield</option></select></label></div>' +
        '<p class="note" id="count"></p><div class="board" id="board"></div>' +
        '<p class="note">Names, numbers, positions, bats/throws and class years are as listed on the teams\' public Perfect Game pages. Nothing else about a player is shown. ' +
        '<a href="player.html?p=sample">See a full sample recruiting page</a>.</p>');
  };
  function posGroup(p) { if (/HP/.test(p)) return 'P'; if (p === 'C') return 'C'; if (p === 'OF') return 'OF'; return 'IF'; }
  function wireBoard() {
    var g = 'All', pf = '';
    function draw() {
      var list = D.board.filter(function (p) { return (g === 'All' || String(p.grad) === g) && (!pf || posGroup(p.pos) === pf); })
        .sort(function (a, b) { return a.grad - b.grad || a.name.split(' ').pop().localeCompare(b.name.split(' ').pop()); });
      document.getElementById('count').textContent = list.length + ' players';
      document.getElementById('board').innerHTML = list.map(function (p) {
        return '<a class="pl" href="player.html?p=' + D.slug(p.name) + '">' + plate(p.no === '' ? initials(p.name) : p.no) + '<span class="pl__n"><b>' + esc(p.name) + '</b><i>' + p.pos + ' <em></em> ' + p.bt + ' <em></em> ' + esc(p.team) + (D.honors[p.name] ? ' <em></em> All Tournament' : '') + '</i></span><span class="pl__g">' + p.grad + '</span></a>';
      }).join('') || '<p>No players match.</p>';
    }
    document.getElementById('filters').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-g]'); if (!b) return; g = b.dataset.g;
      Array.prototype.forEach.call(this.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); draw();
    });
    document.getElementById('posf').addEventListener('change', function () { pf = this.value; draw(); }); draw();
  }

  P.player = function () {
    var id = qs.get('p') || 'sample', isS = id === 'sample';
    var p = isS ? { no: '00', name: 'Sample Player', pos: 'SS / RHP', bt: 'R/R', grad: 2028, team: '16U' } : D.board.filter(function (x) { return D.slug(x.name) === id; })[0];
    if (!p) { p = { no: '00', name: 'Sample Player', pos: 'SS / RHP', bt: 'R/R', grad: 2028, team: '16U' }; isS = true; }
    document.title = p.name + ' | Wolves Baseball';
    var hon = D.honors[p.name] || [];
    var out = '<header class="phead phead--team"><div class="wrap phead__row">' + plate(p.no === '' ? initials(p.name) : p.no, 'plate--xl plate--light') +
      '<div><p class="eyebrow"><a href="players.html">Players board</a></p><h1>' + esc(p.name) + '</h1><p class="lead">Class of ' + p.grad + ' <i class="dot"></i> ' + esc(p.pos) + ' <i class="dot"></i> Wolves ' + esc(p.team) + '</p>' + (isS ? '<p>' + sample('everything on this page is made up to show the layout') + '</p>' : '') + '</div></div></header>';
    var facts = '<dl class="kv"><div><dt>Class</dt><dd>' + p.grad + '</dd></div><div><dt>Position</dt><dd>' + esc(p.pos) + '</dd></div><div><dt>Bats / Throws</dt><dd>' + p.bt + '</dd></div><div><dt>Team</dt><dd>Wolves ' + esc(p.team) + (isS ? '' : ' (2026)') + '</dd></div></dl>';
    var body = facts;
    if (hon.length) body += '<h2 class="h2s">Honors</h2><ul class="ticks ticks--ink">' + hon.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul><p class="note">As listed by Perfect Game.</p>';
    if (isS) {
      body += '<h2 class="h2s">Measurables ' + sample() + '</h2><dl class="kv"><div><dt>60 yard</dt><dd>7.10</dd></div><div><dt>Exit velocity</dt><dd>88 mph</dd></div><div><dt>Infield velocity</dt><dd>82 mph</dd></div><div><dt>Fastball</dt><dd>80 to 83 mph</dd></div></dl>' +
        '<h2 class="h2s">Coach\'s note ' + sample() + '</h2><p>Steady middle infielder with quick hands and a strong arm across the diamond. Competes on the mound with a fastball and slider. A leader in the dugout and a strong student.</p>' +
        '<h2 class="h2s">Summer schedule ' + sample() + '</h2><ul class="ticks ticks--ink"><li>Jun 3 to 6: College campus showcase, South Bend, IN</li><li>Jun 17 to 20: Home showcase weekend, Louisville, KY</li><li>Jul 8 to 11: Midsummer tournament, Cincinnati, OH</li></ul>' +
        '<p class="note">A real page would be filled in by the player and approved by his coach: measurables, academics the family chooses to share, video links and a schedule. No contact details for a player are ever shown; coaches reach the family through the club.</p>';
    } else {
      body += '<p class="note">Name, number, position, bats/throws and class year are as listed on the team\'s public Perfect Game page. The club can add measurables, a coach\'s note and video here. <a href="player.html?p=sample">See a full sample page</a>.</p>';
    }
    var form = '<div class="side side--form"><h3>College coaches</h3><p>Ask the Wolves staff about ' + esc(isS ? 'a player' : p.name) + '. Requests go to the club, never to the player.</p>' +
      '<form class="form sample-form" data-done="Thanks, Coach. The Wolves staff would get back to you.">' + field('Your name', 'n', 'text', true) + field('College or program', 'c', 'text', true) + field('Email', 'e', 'email', true) +
      '<label class="f"><span>Message</span><textarea name="m" rows="3"></textarea></label><button class="btn" type="submit">Send request' + arrow() + '</button></form></div>';
    return out + sec('<div class="tlay"><div>' + body + '</div><aside>' + form + '</aside></div>');
  };

  P.commits = function () {
    var levels = {}; D.commits.forEach(function (c) { var k = c.level.indexOf('/') > -1 ? 'NJCAA' : c.level.replace('NCCAA Division 1', 'Other'); levels[k] = (levels[k] || 0) + 1; });
    var order = ['Division 1', 'Division 2', 'Division 3', 'NAIA', 'NJCAA'];
    return head('College commitments', 'Wolves in college baseball', 'The Wolves started in 2012 with two 16U showcase teams and have sent athletes to every level of college baseball. The long-term goal of the program is to help players through the recruiting process, into college, and to graduation.') +
      '<section class="facts facts--5"><div class="wrap facts__in"><div><b>' + D.commits.length + '</b><span>Commitments listed</span></div>' + order.map(function (k) { return '<div><b>' + (levels[k] || 0) + '</b><span>' + k + '</span></div>'; }).join('') + '</div></section>' +
      sec(D.classOrder.map(function (k) {
        var list = D.commits.filter(function (c) { return c.cls === k; });
        return '<div class="cls"><div class="cls__h"><h2>' + k + '</h2><span>' + list.length + (list.length === 1 ? ' player' : ' players') + '</span></div><div class="cgrid">' + list.map(function (c) {
          return '<article class="cc"><span class="cc__av" aria-hidden="true">' + initials(c.name) + '</span><div><h3>' + esc(c.name) + '</h3><p>' + esc(c.school) + '</p><p class="cc__l">' + esc(c.level) + '</p></div></article>';
        }).join('') + '</div></div>';
      }).join('') + '<p class="note">Names, schools and levels are from the club\'s College Commitments page, which says more 2026 announcements are on the way. Counts are simply the number of names on that list. Photo slots are ready for the club\'s own signing day pictures.</p>') + tryoutBand();
  };

  P.schedule = function () {
    return head('Schedule and results', 'Results', 'Tournament highlights from the last two summers.') +
      sec(D.results.map(function (r) {
        return '<article class="res"><div class="res__h">' + plate(r.record, 'plate--rec') + '<div><h2>' + esc(r.team) + '</h2><p>' + r.season + ' season <i></i> Head coach ' + esc(r.coach) + ' <i></i> Perfect Game event record ' + r.record + '</p></div></div>' +
          r.events.map(function (e) {
            return '<div class="ev"><div class="ev__h"><h3>' + esc(e.name) + '</h3><p>' + esc(e.when) + ' <i></i> ' + esc(e.where) + '</p>' + (e.finish ? '<p class="ev__f">' + esc(e.finish) + '</p>' : '') + '</div><ul class="games">' +
              e.games.map(function (g) { return '<li><span class="w">W</span><b>' + g[1] + '</b><span>' + esc(g[2]) + (g[3] ? ' <em>' + g[3] + '</em>' : '') + '</span></li>'; }).join('') + '</ul></div>';
          }).join('') + '</article>';
      }).join('') + '<p class="note">Scores and records are from the teams\' public Perfect Game pages. Results shown are highlights, not every game.</p>') +
      sec(h2('2027 season', 'Upcoming schedule') + '<p>' + sample('the club has not posted a 2027 schedule, so these rows only show how one would look') + '</p>' +
        '<div class="tblwrap"><table class="tbl tbl--sched"><thead><tr><th>Dates</th><th>Event</th><th>Where</th><th>Ages</th></tr></thead><tbody>' +
        D.sampleSchedule.map(function (s) { return '<tr><td>' + s[0] + '</td><td>' + esc(s[1]) + '</td><td>' + esc(s[2]) + '</td><td>' + s[3] + '</td></tr>'; }).join('') + '</tbody></table></div>', 'sec--tint') + tryoutBand();
  };

  P.tryouts = function () {
    var pre = qs.get('age') || '';
    return head('Join the Wolves', 'Tryout registration', 'Thank you for your interest in the Wolves Baseball Organization. Complete the form to sign up for tryouts. Players only need to attend one tryout day.') +
      sec('<div class="tlay tlay--form"><div>' +
        pic('huddle-backs', 'Wolves players huddle before a game, seen from behind', '21/10', '50% 45%', 'pic--wide') +
        '<h2 class="h2s">Tryout days ' + sample('dates') + '</h2><div class="dates">' + D.tryoutDates.map(function (d) { return '<div class="date"><b>' + esc(d.ages) + '</b><span>' + esc(d.day) + '</span><span>' + esc(d.time) + '</span></div>'; }).join('') + '</div>' +
        '<p class="note">The club\'s tryout page shows a sign up form and no dates, so the dates above are made up. Location: Wolves Baseball, ' + esc(D.club.address1) + ' ' + esc(D.club.address2) + '.</p>' +
        '<h2 class="h2s">What to know</h2><ul class="ticks ticks--ink"><li>Tryouts are run for 7U through 17/18U.</li><li>Players only need to attend one tryout day.</li><li>Players get 5 to 7 months of off-season practices and training.</li><li>Playing other sports, your local little league and your school team is encouraged.</li><li>Questions: <a href="mailto:' + D.club.email + '">' + D.club.email + '</a></li></ul></div>' +
        '<aside><form class="form form--card sample-form" id="tryForm" data-done="You are signed up. We look forward to seeing you on the field. Go Wolves!"><h3>Sign up</h3>' +
        '<label class="f"><span>Tryout age group *</span><select name="age" required><option value="">Choose</option>' + D.tryoutAges.map(function (a) { return '<option' + (a === pre ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select></label>' +
        '<div class="row2">' + field('Player first name', 'pf', 'text', true) + field('Player last name', 'pl', 'text', true) + '</div>' +
        '<div class="row2">' + field('Date of birth', 'dob', 'date', true) + field('Current age', 'pa', 'number', true, 'min="5" max="19" inputmode="numeric"') + '</div>' +
        '<fieldset class="checks"><legend>Primary fielding positions (select all that apply) *</legend>' + D.positions.map(function (p) { return '<label><input type="checkbox" name="pos" value="' + p + '"><span>' + p + '</span></label>'; }).join('') + '</fieldset>' +
        field('Previous travel teams (if any)', 'prev') + field('Parent or guardian name', 'gn', 'text', true) +
        '<div class="row2">' + field('Parent email', 'ge', 'email', true) + field('Parent phone', 'gp', 'tel', true) + '</div>' +
        '<button class="btn" type="submit">Sign up for tryouts' + arrow() + '</button><p class="note">Sample form. Nothing is sent.</p></form></aside></div>');
  };

  P.register = function () {
    return head('Register', 'Season registration', 'For players who have been offered a roster spot. ' ) +
      sec('<div class="tlay tlay--form"><div><p>' + sample('the club does not post fees or a registration form. This page shows how accepting a roster spot could work, with no card fields.') + '</p>' +
        '<h2 class="h2s">How it works</h2><ol class="steps"><li><b>Accept your spot.</b> Tell us which team offered your player a place.</li><li><b>Sign the waiver.</b> One tap, on your phone.</li><li><b>Pick a payment plan.</b> The club sends an invoice. Nothing is charged on this site.</li></ol>' +
        pic('five-teammates', 'Five Wolves teammates after a game', '16/10', '50% 30%', 'pic--wide') + '</div>' +
        '<aside><form class="form form--card sample-form" data-done="Spot accepted. Welcome to the Wolves."><h3>Accept a roster spot</h3>' +
        selectF('Team', 'team', D.tryoutAges, true) + '<div class="row2">' + field('Player first name', 'pf', 'text', true) + field('Player last name', 'pl', 'text', true) + '</div>' +
        selectF('Jersey size', 'size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], true) + field('Parent or guardian name', 'gn', 'text', true) +
        '<div class="row2">' + field('Parent email', 'ge', 'email', true) + field('Parent phone', 'gp', 'tel', true) + '</div>' +
        '<fieldset class="checks checks--col"><legend>Payment plan ' + sample() + '</legend><label><input type="radio" name="plan" checked><span>Pay in full by invoice</span></label><label><input type="radio" name="plan"><span>Monthly installments by invoice</span></label></fieldset>' +
        '<label class="agree"><input type="checkbox" required><span>I have read and accept the waiver and release form.</span></label>' +
        '<button class="btn" type="submit">Accept spot' + arrow() + '</button><p class="note">Sample form. Nothing is sent and no payment is taken.</p></form></aside></div>');
  };

  P.coaches = function () {
    var lead = D.coaches.filter(function (c) { return c.bio; }), rest = D.coaches.filter(function (c) { return !c.bio; });
    return head('Coaching staff', 'Coached by people who have been there', 'Former college and professional players and coaches, with instructors who specialize in every part of the game.') +
      sec('<div class="coaches">' + lead.map(function (c, i) {
        return '<article class="coach"><div class="coach__top">' + (c.photo ? '<img class="coach__ph" src="img/coaches/' + c.photo + '.webp" alt="' + esc(c.name) + '" loading="lazy">' : '<span class="coach__ph coach__ph--i" aria-hidden="true">' + initials(c.name) + '</span>') +
          '<div><h2>' + esc(c.name) + '</h2><p class="coach__r">' + esc(c.role) + '</p><p class="coach__t">' + esc(c.teams) + '</p></div></div>' +
          '<p>' + esc(c.bio[0]) + '</p>' + (c.bio.length > 1 ? '<details><summary>Read more</summary>' + c.bio.slice(1).map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</details>' : '') + '</article>';
      }).join('') + '</div>') +
      sec(h2('Also on staff', 'Wolves coaches') + '<div class="staff">' + rest.map(function (c) { return '<div class="staff__c"><span aria-hidden="true">' + initials(c.name) + '</span><b>' + esc(c.name) + '</b></div>'; }).join('') + '</div>' +
        '<p class="note">Names and bios are from the club\'s Coaching Staff page. Team assignments are as that page gives them and several refer to the 2025 season. Photos appear only where a Wolves flyer names the coach.</p>', 'sec--tint') +
      sec('<div class="split"><div class="split__txt">' + h2('About the Wolves', 'Est. 2012, Louisville, Kentucky') + D.about.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div class="split__pic">' + pic('five-teammates', 'Five Wolves teammates after a game', '4/3', '50% 30%') + '</div></div>') + tryoutBand();
  };

  P.community = function () {
    return head('Beyond the field', 'More than a team', 'Community service is at the heart of Wolves Baseball. Whether through drives, donations or hands-on projects, we strive to inspire our athletes to be leaders both on and off the field.') +
      sec('<div class="comm">' + D.community.map(function (c) {
        return '<article class="comm__c' + (c.photo ? '' : ' comm__c--t stripes') + '">' + (c.photo ? pic(c.photo, c.title, '4/3', '50% 40%') : '') + '<div class="comm__b"><h2>' + esc(c.title) + '</h2><p>' + esc(c.text) + '</p>' + (c.flyer ? '<button class="linkbtn" data-lb="img/flyers/' + c.flyer + '.webp" data-cap="' + esc(c.title) + '">See the club\'s flyer</button>' : '') + '</div></article>';
      }).join('') + '</div>') +
      sec('<div class="split"><div class="split__txt">' + h2('Team building', 'Relationships that last.') + '<p>The Wolves believe in building strong, long-lasting relationships on and off the field. In addition to practices and games, our teams take part in team building events and have opportunities to bond and become close with their teammates.</p>' +
        '<p>Want to support our next community initiative? Email <a href="mailto:' + D.club.email + '">' + D.club.email + '</a> to learn how you can help.</p></div>' +
        '<div class="split__pic duo">' + pic('arena', 'Wolves players on a team outing at an arena', '4/3', '50% 45%') + pic('kickball', 'Wolves players playing kickball at a team event', '4/3', '50% 40%') + '</div></div>', 'sec--tint') + tryoutBand();
  };

  P.facility = function () {
    return head('Facility', 'Our indoor facility in Louisville', 'All Wolves camps and clinics are held at our indoor facility, and it is home base for off-season practices and training.') +
      sec('<div class="split"><div class="split__txt"><dl class="kv kv--1"><div><dt>Address</dt><dd>Wolves Baseball<br>' + esc(D.club.address1) + '<br>' + esc(D.club.address2) + '</dd></div><div><dt>Phone</dt><dd><a href="' + D.club.phoneHref + '">' + D.club.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + D.club.email + '">' + D.club.email + '</a></dd></div></dl>' +
        '<p class="cta-row cta-row--l">' + btn('Open in Maps', D.club.map) + btn('Camps and clinics', 'camps.html', 'btn--line') + '</p></div>' +
        '<div class="split__pic">' + pic('clinic-hitting', 'Players at a Wolves hitting clinic in front of the Wolves Baseball backdrop inside the facility', '4/3', '50% 50%') + '</div></div>') +
      sec(h2('What happens here', 'Year round work.') + '<div class="three"><div><h3>Clinics</h3><p>Hitting, pitching, fielding, catching and baserunning, with coaches who specialize in each part of the game.</p></div><div><h3>Off-season training</h3><p>Wolves players get 5 to 7 months of off-season practices and training.</p></div><div><h3>Camps</h3><p>Open to players on all teams and leagues, including Wolf Pups Camps for the youngest players.</p></div></div>', 'sec--tint') +
      sec('<div class="duo duo--wide">' + pic('clinic-pitching', 'Players at a Wolves pitching clinic inside the facility', '1/1', '50% 50%') + pic('camp-outdoor', 'Players at a Wolves outdoor camp', '1/1', '50% 60%') + '</div><p class="note">Photos are from the club\'s Clinics and Camps page.</p>') + tryoutBand();
  };

  P.camps = function () {
    return head('Clinics and camps', 'Camps and clinics for every player', 'Our clinics and camps are open to players on all teams and leagues. Whether you play on the Wolves or for another team, our coaching staff wants to give your athlete the best instruction in the area.') +
      sec('<div class="split"><div class="split__pic">' + pic('camp-outdoor', 'Players at a Wolves outdoor camp', '1/1', '50% 60%') + '</div><div class="split__txt">' + h2('What we teach', 'Hitting, pitching, fielding, catching and baserunning.') +
        '<p>We offer year-round baseball camps and clinics with coaches who specialize in each part of the game. All camps and clinics are held at our indoor facility in Louisville, KY.</p>' +
        '<ul class="ticks ticks--ink"><li>Small groups: 5 week clinics are limited to 10 players per age group</li><li>Open to Wolves and non-Wolves players</li><li>Instructors are Wolves coaches</li></ul>' + btn('Sign up below', '#signup') + '</div></div>') +
      sec(h2('Programs', 'Pick what your player needs.') + '<div class="progs">' + D.camps.map(function (c) {
        return '<article class="prog"><div class="prog__h"><h3>' + esc(c.name) + '</h3><p class="prog__p">$' + c.price + (c.samplePrice ? ' ' + sample('price') : '') + '</p></div><p>' + esc(c.text) + '</p><p class="note">' + esc(c.src) + '.' + (c.flyer ? ' <button class="linkbtn" data-lb="img/flyers/' + c.flyer + '.webp" data-cap="' + esc(c.name) + ': the club\'s past flyer">See the flyer</button>' : '') + '</p></article>';
      }).join('') + '</div>', 'sec--tint') +
      '<section class="sec sec--navy stripes" id="signup"><div class="wrap">' + h2('Sign up', 'Build your player\'s schedule.') +
      '<p class="onnavy">' + sample('session dates below are made up for winter and summer 2027. Clinic formats and prices follow the club\'s own past flyers.') + '</p>' +
      '<form class="csu sample-form" id="campForm" data-guard="campGuard" data-summary="campSummary" data-done="You are signed up. See you at the facility.">' +
      '<div class="csu__step"><b>1</b><span>Player\'s age group</span></div><div class="seg seg--light" role="radiogroup" aria-label="Age group">' + D.campAges.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="csu__step"><b>2</b><span>Tap the sessions you want</span></div><div id="sessList" class="sess"></div>' +
      '<div class="csu__total" aria-live="polite"><span id="sessCount">No sessions picked</span><b id="sessTotal">$0</b></div>' +
      '<div class="csu__step"><b>3</b><span>Player and parent</span></div><div class="row2">' + field('Player first name', 'pf', 'text', true) + field('Player last name', 'pl', 'text', true) + '</div>' +
      '<div class="row2">' + field('Player age', 'pa', 'number', true, 'min="5" max="18" inputmode="numeric"') + field('Current team (if any)', 'ct') + '</div>' +
      '<div class="row2">' + field('Parent name', 'gn', 'text', true) + field('Parent phone', 'gp', 'tel', true) + '</div>' + field('Parent email', 'ge', 'email', true) +
      '<p class="csu__err" id="campErr" hidden>Pick at least one session first.</p>' +
      '<button class="btn btn--light" type="submit">Reserve these sessions' + arrow() + '</button><p class="note">Sample form. Nothing is sent and no payment is taken.</p></form></div></section>' +
      sec(h2('From recent clinics', 'Full houses.') + '<div class="duo duo--wide">' + pic('clinic-hitting', 'Group photo from a Wolves hitting clinic', '4/3', '50% 50%') + pic('clinic-pitching', 'Group photo from a Wolves pitching clinic', '4/3', '50% 45%') + '</div>');
  };
  function wireCamps() {
    var f = document.getElementById('campForm'); if (!f) return;
    var picked = {};
    function age() { return +f.querySelector('input[name=c_age]:checked').value; }
    function all() { var o = []; D.camps.forEach(function (c) { c.sessions.forEach(function (s) { o.push({ c: c, s: s }); }); }); return o; }
    function draw() {
      var a = age(), html = '';
      D.camps.forEach(function (c) {
        var ss = c.sessions.filter(function (s) { return s.ages.indexOf(a) > -1; }); if (!ss.length) return;
        html += '<div class="sess__g"><p class="sess__n">' + esc(c.name) + ' <span>$' + c.price + (c.samplePrice ? ' (sample price)' : '') + '</span></p>' + ss.map(function (s) {
          return '<button type="button" class="sess__b' + (picked[s.id] ? ' on' : '') + '" data-s="' + s.id + '" aria-pressed="' + (picked[s.id] ? 'true' : 'false') + '"><span class="sess__c" aria-hidden="true"></span><span class="sess__t"><b>' + esc(s.label) + '</b><i>' + esc(s.time) + '</i></span><span class="sess__$">$' + c.price + '</span></button>';
        }).join('') + '</div>';
      });
      document.getElementById('sessList').innerHTML = html; total();
    }
    function chosen() { var a = age(); return all().filter(function (x) { return picked[x.s.id] && x.s.ages.indexOf(a) > -1; }); }
    function total() {
      var ch = chosen(), t = ch.reduce(function (n, x) { return n + x.c.price; }, 0);
      document.getElementById('sessCount').textContent = ch.length ? ch.length + (ch.length === 1 ? ' session picked' : ' sessions picked') : 'No sessions picked';
      document.getElementById('sessTotal').textContent = '$' + t;
      if (ch.length) document.getElementById('campErr').hidden = true;
    }
    f.addEventListener('change', function (e) { if (e.target.name === 'c_age') draw(); });
    document.getElementById('sessList').addEventListener('click', function (e) { var b = e.target.closest('.sess__b'); if (!b) return; picked[b.dataset.s] = !picked[b.dataset.s]; draw(); });
    window.campGuard = function () { if (chosen().length) return true; var er = document.getElementById('campErr'); er.hidden = false; er.scrollIntoView({ block: 'center' }); return false; };
    window.campSummary = function () {
      var ch = chosen(), t = ch.reduce(function (n, x) { return n + x.c.price; }, 0);
      return '<ul class="done__l">' + ch.map(function (x) { return '<li><span>' + esc(x.c.name) + ': ' + esc(x.s.label) + ', ' + esc(x.s.time) + '</span><b>$' + x.c.price + '</b></li>'; }).join('') + '<li class="tot"><span>Total</span><b>$' + t + '</b></li></ul>';
    };
    draw();
  }

  P.photos = function () {
    return head('Photos', 'Around the Wolves', 'From the club\'s own photo library. Tap a photo to see it full size.') +
      sec('<div class="gal">' + D.photos.map(function (p) { var z = D.sizes[p[0]] || [4, 3]; return '<button class="gal__i" data-lb="' + ph(p[0]) + '" data-cap="' + esc(p[1]) + '"><img src="' + ph(p[0]) + '" alt="' + esc(p[1]) + '" width="' + z[0] + '" height="' + z[1] + '" loading="lazy"></button>'; }).join('') + '</div>');
  };

  P.news = function () {
    var one = qs.get('n') && D.news.filter(function (n) { return n.id === qs.get('n'); })[0];
    if (one) {
      document.title = one.title + ' | Wolves Baseball';
      return '<header class="phead"><div class="wrap"><p class="eyebrow"><a href="news.html">News</a> <i></i> ' + esc(one.date) + '</p><h1 class="h1--art">' + esc(one.title) + '</h1></div></header>' +
        sec('<div class="art">' + pic(one.photo, 'Wolves Baseball club photo', '16/9', one.pos, 'pic--wide') + '<p class="note">Club photo from the Wolves library.</p>' + one.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '<p class="cta-row cta-row--l">' + btn(one.link[0], one.link[1]) + btn('All news', 'news.html', 'btn--line') + '</p></div>');
    }
    return head('News', 'Wolves news', 'Written from the club\'s own pages and public tournament results.') +
      sec('<div class="newsg">' + D.news.map(function (n) { return '<a class="newsc" href="news.html?n=' + n.id + '">' + pic(n.photo, '', '16/9', n.pos) + '<div class="newsc__b"><p class="eyebrow">' + esc(n.date) + '</p><h2>' + esc(n.title) + '</h2><p>' + esc(n.body[0].slice(0, 130)) + '...</p></div></a>'; }).join('') + '</div>');
  };

  P.contact = function () {
    return head('Contact', 'Get in touch with the Wolves', 'Interested in our teams, camps or clinics? Send a note and someone from the Wolves will be back in touch with you soon.') +
      sec('<div class="tlay tlay--form"><div><dl class="kv kv--1"><div><dt>Phone</dt><dd><a href="' + D.club.phoneHref + '">' + D.club.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + D.club.email + '">' + D.club.email + '</a></dd></div>' +
        '<div><dt>Address</dt><dd>Wolves Baseball<br>' + esc(D.club.address1) + '<br>' + esc(D.club.address2) + '</dd></div><div><dt>Facebook</dt><dd><a href="' + D.club.facebook + '" rel="noopener">facebook.com/wolvesbaseballteams</a></dd></div></dl>' +
        '<p class="cta-row cta-row--l">' + btn('Open in Maps', D.club.map, 'btn--line') + '</p>' + pic('slide-dust', 'A Wolves runner slides into the plate', '21/10', '50% 50%', 'pic--wide') + '</div>' +
        '<aside><form class="form form--card sample-form" data-done="Thanks. Someone from the Wolves would be back in touch with you soon."><h3>Send a note</h3>' + field('Player name', 'pn', 'text', true) + '<div class="row2">' + field('Player age', 'pa', 'number', false, 'min="5" max="19" inputmode="numeric"') + selectF('I am asking about', 'about', ['Teams and tryouts', 'Camps and clinics', 'Community projects', 'Something else']) + '</div>' +
        field('Parent or guardian name', 'gn', 'text', true) + '<div class="row2">' + field('Phone', 'gp', 'tel') + field('Email', 'ge', 'email', true) + '</div><label class="f"><span>Message</span><textarea name="m" rows="4"></textarea></label>' +
        '<button class="btn" type="submit">Send' + arrow() + '</button><p class="note">Sample form. Nothing is sent.</p></form></aside></div>');
  };

  /* ---------- lightbox ---------- */
  function wireLightbox() {
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
    lb.innerHTML = '<button class="lb__x" aria-label="Close">Close</button><img alt="" src="img/icon.png"><p></p>'; document.body.appendChild(lb);
    function close() { lb.hidden = true; document.body.style.overflow = ''; }
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lb]');
      if (t) { e.preventDefault(); lb.querySelector('img').src = t.dataset.lb; lb.querySelector('img').alt = t.dataset.cap || ''; lb.querySelector('p').textContent = t.dataset.cap || ''; lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); return; }
      if (!lb.hidden && (e.target === lb || e.target.closest('.lb__x') || e.target.tagName === 'IMG' && e.target.parentNode === lb)) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- boot ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () { var open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.classList.toggle('on', open); });
  wireForms(); wireLightbox();
  if (page === 'players') wireBoard();
  if (page === 'camps') wireCamps();
})();

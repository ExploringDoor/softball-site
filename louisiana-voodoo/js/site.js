/* Louisiana Voodoo Softball sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.VOODOO, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function ini(n) { var a = n.replace(/["“”].*?["“”]/g, '').trim().split(/\s+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  /* photo box: holds the photo's own shape, so nothing is cropped unless a ratio is forced */
  function pic(ph, alt, o) {
    o = o || {}; var r = o.ratio || (ph[1] + '/' + ph[2]);
    return '<div class="pic ' + (o.cls || '') + '" style="aspect-ratio:' + r + '"' + (o.zoom ? ' data-full="img/' + ph[0] + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="img/' + (o.thumb ? 't/' : '') + ph[0] + '" alt="' + esc(alt || '') + '" width="' + ph[1] + '" height="' + ph[2] + '"' + (o.eager ? '' : ' loading="lazy"') + (o.pos ? ' style="object-position:' + o.pos + '"' : '') + '></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function staff(id) { return D.staff.filter(function (s) { return s.id === id; })[0]; }
  function allPlayers() { var out = [], seen = {}; D.board.forEach(function (tid) { (D.rosters[tid] || []).forEach(function (p) { if (!seen[p.id]) { seen[p.id] = 1; out.push(Object.assign({ team: tid }, p)); } }); }); return out; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function seam(c) { return '<div class="seam' + (c ? ' seam--' + c : '') + '" aria-hidden="true"></div>'; }
  function ph(title, sub, crumb) { return '<div class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' + seam(); }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commitments'], ['schedule.html', 'Schedule'], ['camps.html', 'Camps'], ['coaches.html', 'Coaches']];
  var MORE = [['register.html', 'Register'], ['facility.html', 'Home field'], ['photos.html', 'Photos'], ['news.html', 'News'], ['gear.html', 'Gear'], ['contact.html', 'Contact']];
  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Louisiana Voodoo Softball home"><img src="img/logo.png" alt="Voodoo Softball" width="900" height="471"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--gold btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i>Menu</button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--gold" href="tryouts.html">Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Director ' + esc(C.director) + ': <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return seam() + '<footer class="ft"><div class="wrap"><div class="ft__in">' +
      '<img class="ft__logo" src="img/logo.png" alt="Voodoo Softball" width="900" height="471" loading="lazy">' +
      '<div class="ft__links">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '</div><p class="ft__note">' + esc(C.motto) + ' ' + esc(C.field.name) + ', ' + esc(C.field.city) + '. <br>Sample site built for Louisiana Voodoo Softball by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }

  function teamCard(t) {
    var href = 'team.html?id=' + t.id;
    var p = t.photo ? '<div class="tc__p" style="aspect-ratio:' + t.photo[1] + '/' + t.photo[2] + '"><img src="img/t/' + t.photo[0] + '" alt="Voodoo ' + esc(t.name) + '" loading="lazy" width="' + t.photo[1] + '" height="' + t.photo[2] + '"></div>' : '';
    return '<a class="tc' + (t.photo ? '' : ' tc--plain') + '" href="' + href + '">' + p + '<div class="tc__b"><b>' + esc(t.name) + '</b><span>' + esc(t.city) + '</span>' + (D.rosters[t.id] ? '<i>Roster and coaches</i>' : (t.ext ? '<i>Has its own team site</i>' : '')) + '</div></a>';
  }
  function commitCard(c) {
    var inner = (c.p ? pic([c.p, 400, 500], c.n, { ratio: '4/5' }) : '<div class="cm__i" aria-hidden="true">' + ini(c.n) + '</div>') +
      '<div class="cm__b"><b>' + esc(c.n) + '</b><span>' + esc(c.c) + '</span><i>Class of ' + c.y + '</i></div>';
    return '<div class="cm">' + inner + '</div>';
  }
  function staffCard(s, withTeam) {
    return '<div class="sf">' + (s.photo ? pic([s.photo, 400, 500], s.name, { ratio: '4/5' }) : '<div class="sf__i" aria-hidden="true">' + ini(s.name) + '</div>') +
      '<div><b>' + esc(s.name) + '</b><span>' + esc(s.role) + (withTeam && s.teamLabel ? ', ' + esc(s.teamLabel) : '') + '</span>' +
      (s.phone ? '<a href="' + tel(s.phone) + '">' + s.phone + '</a>' : '') + (s.email ? '<a href="mailto:' + s.email + '">' + s.email + '</a>' : '') + '</div></div>';
  }
  function rosterRow(p, t, link) {
    var face = p.photo ? pic([p.photo, 400, 500], p.n, { ratio: '4/5' }) : '<div class="rp__n" aria-hidden="true">' + esc(p.num) + '</div>';
    var line = [p.pos, p.grad ? 'Class of ' + p.grad : '', p.bt ? 'B/T ' + p.bt : ''].filter(Boolean).join(' · ');
    var st = p.college ? 'Committed: ' + p.college : '';
    var inner = face + '<div><b>' + esc(p.n) + '</b><span>' + esc(line) + '</span>' + (st ? '<em>' + esc(st) + '</em>' : '') + '</div><div class="rp__num">#' + esc(p.num) + '</div>';
    return link ? '<a class="rp" href="player.html?id=' + p.id + '">' + inner + '</a>' : '<div class="rp">' + inner + '</div>';
  }
  function newsCard(n) {
    return '<article class="nitem" id="' + n.id + '">' + (n.photo ? pic(n.photo, n.title, { ratio: '3/2', pos: n.pos, zoom: true, thumb: true }) : '') + '<div class="nitem__b"><time>' + esc(n.date) + '</time><h3>' + esc(n.title) + '</h3>' + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</div></article>';
  }
  function tryCta() {
    return sec('sec--dark', '<div class="feat"><div>' + eyebrow('Tryouts') + '<h2>Want to wear the Voodoo across your chest?</h2><p class="lede" style="margin-top:14px">' + esc(D.tryouts.short) + '</p><div class="btns"><a class="btn btn--gold" href="tryouts.html">Tryout sign up</a><a class="btn btn--line" href="contact.html">Ask a question</a></div></div>' + pic(D.photos.tryout, 'Louisiana Voodoo players', { zoom: true }) + '</div>');
  }

  var P = {};
  P.home = function () {
    var ages = D.ages.map(function (a) { var n = D.teams.filter(function (t) { return t.age === a; }).length; return '<a class="chip" href="teams.html#' + a + '">' + a + ' <span style="opacity:.6">' + n + '</span></a>'; }).join('');
    var latest = D.commits.filter(function (c) { return c.y === D.latestClass; });
    return '<section class="hero"><div class="hero__pic"><img src="img/' + D.photos.hero[0] + '" alt="Louisiana Voodoo players meet a teammate at home plate after a home run" width="' + D.photos.hero[1] + '" height="' + D.photos.hero[2] + '" fetchpriority="high"></div>' +
      '<div class="hero__txt">' + eyebrow('Fastpitch since ' + C.founded + ' · ' + esc(C.base)) + '<h1>Attitude matters. <em>Character counts.</em></h1><p class="hero__sub">Louisiana Voodoo Softball. ' + D.teams.length + ' teams from 8U to 18U, built to get Gulf Coast players to college softball.</p><div class="btns"><a class="btn btn--gold" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="teams.html">Our teams</a></div></div></section>' + seam() +
      sec('sec--tight', '<div class="facts">' + D.facts.map(function (f) { return '<div class="fact"><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="head"><div>' + eyebrow('Class of ' + D.latestClass) + '<h2>Committed</h2></div><a class="more" href="commits.html">All ' + D.commits.length + ' commitments</a></div><div class="cgrid">' + latest.map(commitCard).join('') + '</div>') +
      sec('', '<div class="head"><div>' + eyebrow('8U through 18U') + '<h2>' + D.teams.length + ' Voodoo teams</h2></div><a class="more" href="teams.html">Every team</a></div><div class="chips">' + ages + '</div><div class="tcards">' + D.homeTeams.map(function (id) { return teamCard(team(id)); }).join('') + '</div>') +
      seam('paper') + sec('sec--dark', '<div class="feat">' + pic(D.photos.camp, 'Southern Exposure College Recruiting Camp', { zoom: true }) + '<div>' + eyebrow('College recruiting camp') + '<h2>Southern Exposure Camp</h2><p class="lede" style="margin-top:14px">' + esc(D.camps[0].short) + '</p><div class="tags">' + D.camps[0].colleges.slice(0, 6).map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '<span>and more</span></div><div class="btns"><a class="btn btn--gold" href="camps.html">Camp details and sign up</a></div></div></div>') +
      seam() + sec('', '<div class="quote quote--solo"><div>' + eyebrow('The Voodoo way') + '<blockquote>I don\'t need you to be the best player on this team, but I do need you to be <span>the best team player on this team.</span><cite>Coach Jesse Barksdale, Director</cite></blockquote><div class="btns"><a class="btn" href="coaches.html">Meet the coaches</a></div></div></div>') +
      sec('sec--bone', '<div class="head"><div>' + eyebrow('Photos') + '<h2>On the road with Voodoo</h2></div><a class="more" href="photos.html">All photos</a></div><div class="gal">' + D.gallery.slice(0, 8).map(function (g) { return pic(g, g[3], { zoom: true, thumb: true, eager: true }); }).join('') + '</div>') +
      sec('', '<div class="head"><div>' + eyebrow('News') + '<h2>From the club</h2></div><a class="more" href="news.html">All news</a></div><div class="nw">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') +
      sec('sec--bone sec--tight', eyebrow('Thank you to our sponsors and partners') + '<div class="spons">' + D.sponsors.map(function (s) { return '<a class="sp" href="' + s.url + '" rel="noopener"><img src="img/' + s.img + '" alt="' + esc(s.name) + '" loading="lazy"><span>' + esc(s.name) + (s.city ? ', ' + esc(s.city) : '') + '</span></a>'; }).join('') + '</div>') +
      tryCta();
  };

  P.teams = function () {
    return ph('Teams', D.teams.length + ' Voodoo teams are listed by the club, from 8U in Kenner to 18U in Seattle. Tap a team for its page.', '<a href="index.html">Home</a> / Teams') +
      sec('', D.ages.map(function (a) {
        var ts = D.teams.filter(function (t) { return t.age === a; });
        return '<div class="age" id="' + a + '"><div class="age__h"><h3>' + a + '</h3><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tcards">' + ts.map(teamCard).join('') + '</div></div>';
      }).join('')) + tryCta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], R = D.rosters[t.id], hs = D.board.indexOf(t.id) >= 0;
    document.title = 'Voodoo ' + t.name + ' | Louisiana Voodoo Softball';
    var h = ph('Voodoo ' + esc(t.name), esc(t.city) + (t.blurb ? '. ' + esc(t.blurb) : ''), '<a href="index.html">Home</a> / <a href="teams.html">Teams</a> / ' + esc(t.name));
    if (t.photo) h += sec('sec--tight', pic(t.photo, 'Voodoo ' + t.name, { zoom: true }) + (t.photoNote ? '<p class="note" style="margin-top:8px">' + esc(t.photoNote) + '</p>' : ''));
    if (t.ext) h += sec('sec--bone sec--tight', '<div class="feat"><div>' + eyebrow('Team site') + '<h2>This team runs its own site</h2><p class="lede" style="margin-top:12px">' + esc(t.extNote) + '</p><div class="btns"><a class="btn" href="' + t.ext + '" rel="noopener">' + esc(t.extLabel) + '</a></div></div></div>');
    if (R) {
      h += sec('', '<div class="head"><div>' + eyebrow('Roster') + '<h2>' + R.length + ' players</h2></div>' + (hs ? '<a class="more" href="players.html">Players board</a>' : '') + '</div>' + (t.rosterNote ? '<p class="note" style="margin:-10px 0 18px">' + esc(t.rosterNote) + '</p>' : '') +
        (t.table ? '<table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody>' + R.map(function (p) { return '<tr><td>' + esc(p.num) + '</td><td><b>' + esc(p.n) + '</b></td><td>' + esc(p.pos) + '</td><td>' + esc(p.grad) + '</td></tr>'; }).join('') + '</tbody></table>' :
          '<div class="rost rost--3">' + R.map(function (p) { return rosterRow(p, t, hs); }).join('') + '</div>'));
    } else if (!t.ext) {
      h += sec('', '<div class="head"><div>' + eyebrow('Roster') + '<h2>Roster goes here</h2></div></div><p class="lede">The club has not posted a roster for this team yet, so this sample does not make one up. Once coaches send names and numbers, the roster shows here the same way it does on the <a href="team.html?id=18u-barksdale-traub">18U Barksdale / Traub page</a>.</p>' +
        '<table class="tbl" style="margin-top:18px;max-width:560px"><thead><tr><th>#</th><th>Player</th><th>Pos</th><th>Class</th></tr></thead><tbody><tr><td>00</td><td><b>Sample Player</b> ' + smp() + '</td><td>SS</td><td>2030</td></tr></tbody></table>');
    }
    var st = (t.staff || []).map(staff);
    if (st.length) h += seam('paper') + sec('sec--dark', '<div class="head"><div>' + eyebrow('Coaches') + '<h2>Staff</h2></div></div><div class="staff staff--3">' + st.map(function (s) { return staffCard(s); }).join('') + '</div>');
    else h += seam('paper') + sec('sec--dark', eyebrow('Coaches') + '<h2>Coach ' + esc(t.name.replace(/^\d+U /, '').split(' / ').join(' and Coach ')) + '</h2><p class="lede" style="margin-top:12px">Questions about this team go through the club. Director ' + esc(C.director) + ': <a href="' + tel(C.phone) + '" style="color:var(--gold)">' + C.phone + '</a></p>' + (t.fb ? '<div class="btns"><a class="btn btn--line" href="' + t.fb + '" rel="noopener">Team Facebook page</a></div>' : ''));
    if (t.sched) h += seam() + sec('', '<div class="feat"><div>' + eyebrow('Schedule') + '<h2>' + esc(t.sched.title) + '</h2><p class="lede" style="margin-top:12px">' + esc(t.sched.note) + '</p><div class="btns"><a class="btn" href="schedule.html">Full schedule</a></div></div><div style="max-width:380px">' + pic(t.sched.img, t.sched.title, { zoom: true }) + '</div></div>');
    return h + tryCta();
  };

  P.players = function () {
    var all = allPlayers().filter(function (p) { return p.grad >= D.boardMinClass; }).sort(function (a, b) { return a.grad - b.grad || a.n.localeCompare(b.n); });
    var years = all.map(function (p) { return p.grad; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return ph('Players', 'For college coaches. Players in the classes of ' + D.boardMinClass + ' and later on the club\'s posted 18U and 16U Gold rosters, with the details the club publishes. Tap a player for her page.', '<a href="index.html">Home</a> / Players') +
      sec('', '<div class="chips" id="pf"><button class="chip" aria-pressed="true" data-f="all">All ' + all.length + '</button><button class="chip" aria-pressed="false" data-f="open">Uncommitted</button>' + years.map(function (y) { return '<button class="chip" aria-pressed="false" data-f="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="rost rost--3" id="pl">' + all.map(function (p) { return '<div data-y="' + p.grad + '" data-o="' + (p.college ? 0 : (p.open ? 1 : 0)) + '">' + rosterRow(p, team(p.team), true) + '</div>'; }).join('') + '</div>' +
        '<p class="note" style="margin-top:18px">Names, numbers, positions, classes and commitments are from the club\'s own team pages. To reach a player, contact her coach: <a href="coaches.html">coaches</a>.</p>') +
      seam('paper') + sec('sec--dark', '<div class="feat"><div>' + eyebrow('What a full recruiting page looks like') + '<h2>Sample player page</h2><p class="lede" style="margin-top:12px">Each player can have a page a college coach can read in one minute: measurables, summer schedule and the right coach to call. Here is one with made up numbers so you can see it.</p><div class="btns"><a class="btn btn--gold" href="player.html?id=sample">Open the sample player</a></div></div></div>');
  };

  P.player = function () {
    var id = qs('id'), p = id === 'sample' ? D.samplePlayer : allPlayers().filter(function (x) { return x.id === id; })[0];
    if (!p) p = D.samplePlayer;
    var sm = p.id === 'sample', t = team(p.team), hc = (t.staff || []).map(staff).filter(function (s) { return /Head/.test(s.role); })[0] || staff('barksdale');
    document.title = p.n + ' | Louisiana Voodoo Softball';
    var kv = [['Position', p.pos], ['Bats / Throws', p.bt], ['Class', p.grad], ['High school', p.school], ['Hometown', p.home], ['Team', 'Voodoo ' + t.name]].filter(function (k) { return k[1]; });
    var h = ph(esc(p.n) + (sm ? ' ' + smp('Sample player, not a real person') : ''), '#' + esc(p.num) + ' · ' + esc(p.pos) + ' · Class of ' + p.grad, '<a href="index.html">Home</a> / <a href="players.html">Players</a> / ' + esc(p.n)) +
      sec('', '<div class="pp"><div>' + (p.photo ? pic([p.photo, 400, 500], p.n, { ratio: '4/5' }) : '<div class="pp__i" aria-hidden="true">' + (sm ? 'SP' : ini(p.n)) + '</div>') + '</div><div>' +
        eyebrow('Voodoo ' + esc(t.name)) + '<h2>' + esc(p.n) + '</h2>' +
        (p.college ? '<span class="status">Committed: ' + esc(p.college) + '</span>' : (p.open ? '<span class="status status--open" style="color:var(--golddk);border-color:var(--gold2)">Uncommitted</span>' : '')) +
        '<div class="kv">' + kv.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div>' +
        (sm ? '<p class="step" style="color:var(--golddk)">Measurables ' + smp() + '</p><div class="kv" style="margin-top:0">' + D.samplePlayer.meas.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div><p class="note" style="margin-top:10px">Every number in this box is made up to show the layout.</p>' : '') +
        (p.links && p.links.length ? '<div class="btns">' + p.links.map(function (l) { return '<a class="btn btn--line btn--sm" href="' + l[1] + '" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div>' : '') +
        '</div></div>') +
      seam('paper') + sec('sec--dark', '<div class="feat"><div>' + eyebrow('College coaches') + '<h2>Talk to her coach</h2><p class="lede" style="margin-top:12px">Recruiting contact goes through the Voodoo staff, not the player.</p></div><div class="staff">' + staffCard(hc) + (hc.id !== 'barksdale' ? staffCard(staff('barksdale')) : '') + '</div></div>') +
      (t.sched ? seam() + sec('', '<div class="feat"><div>' + eyebrow('Where to see her') + '<h2>' + esc(t.sched.title) + '</h2><p class="lede" style="margin-top:12px">' + esc(t.sched.note) + '</p><div class="btns"><a class="btn" href="schedule.html">Full schedule</a><a class="btn btn--line" href="team.html?id=' + t.id + '">Team page</a></div></div><div style="max-width:380px">' + pic(t.sched.img, t.sched.title, { zoom: true }) + '</div></div>') : '');
    return h;
  };

  P.commits = function () {
    var years = D.commits.map(function (c) { return c.y; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return ph('Commitments', D.commits.length + ' Voodoo players in the classes of ' + years[years.length - 1] + ' through ' + years[0] + ', as listed by the club. The Voodoo was started to help Louisiana athletes earn fastpitch scholarships.', '<a href="index.html">Home</a> / Commitments') +
      sec('', '<div class="chips">' + years.map(function (y) { return '<a class="chip" href="#c' + y + '">' + y + '</a>'; }).join('') + '</div>' +
        years.map(function (y) { var cs = D.commits.filter(function (c) { return c.y === y; }); return '<div class="yr" id="c' + y + '"><div class="yr__h"><h2>' + y + '</h2><span>' + cs.length + (cs.length === 1 ? ' player' : ' players') + '</span></div><div class="cgrid cgrid--5">' + cs.map(commitCard).join('') + '</div></div>'; }).join('') +
        '<p class="note" style="margin-top:26px">Names, colleges and photos are from the club\'s Commitments page. Where the club has no photo of a player, her initials stand in.</p>') + tryCta();
  };

  P.schedule = function () {
    var S = D.schedule;
    return ph('Schedule', esc(S.intro), '<a href="index.html">Home</a> / Schedule') +
      sec('', S.blocks.map(function (b) {
        return '<div class="feat" style="align-items:start;margin-bottom:46px"><div><div class="head" style="margin-bottom:6px"><div>' + eyebrow(esc(b.eyebrow)) + '<h2>' + esc(b.title) + '</h2></div></div>' + (b.note ? '<p class="note">' + esc(b.note) + '</p>' : '') +
          b.events.map(function (e) { return '<div class="ev"><div class="ev__d"><span>' + e[0] + '</span><b>' + e[1] + '</b></div><div><b class="t">' + esc(e[2]) + '</b><span class="w">' + esc(e[3]) + '</span></div></div>'; }).join('') +
          '</div><div style="max-width:400px">' + (b.img ? pic(b.img, b.title + ' as posted by the club', { zoom: true }) + '<p class="note" style="margin-top:8px">The club\'s own schedule graphic. Tap to open.</p>' : '') + '</div></div>';
      }).join('') +
        '<div class="head"><div>' + eyebrow('Results') + '<h2>Results and highlights</h2></div></div><p class="lede">' + esc(S.results) + '</p>' +
        '<div class="ev" style="max-width:640px"><div class="ev__d"><span>Jun</span><b>14</b></div><div><b class="t">Sample Tournament ' + smp() + '</b><span class="w">Champions, 5 and 0. Made up line to show how a result reads.</span></div></div>') + tryCta();
  };

  P.tryouts = function () {
    var T = D.tryouts;
    return ph('Tryouts', esc(T.short), '<a href="index.html">Home</a> / Tryouts') +
      sec('', '<div class="feat" style="align-items:start"><div>' + eyebrow('How it works') + '<h2>Open practice, then a spot</h2>' + T.body.map(function (b) { return '<p style="margin-top:14px">' + esc(b) + '</p>'; }).join('') +
        '<ul class="list">' + T.points.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>' + pic(D.photos.tryout, 'Louisiana Voodoo players', { zoom: true }) + '</div>') +
      seam('paper') + sec('sec--dark', eyebrow('Tryout sign up') + '<h2>Tell us about your player</h2><form class="form" data-sample="tryout" style="margin-top:22px"><div class="row2">' + field('pn', 'Player\'s name', 'text', 'required autocomplete="off"') + field('bd', 'Player\'s birthday', 'date') + '</div><div class="row2">' + select('ag', 'Age group', D.ages.slice().reverse()) + field('lc', 'Player location (city)', 'text') + '</div><div class="row2">' + field('ph', 'Parent phone', 'tel', 'required') + field('em', 'Parent email', 'email', 'required') + '</div>' + area('xp', 'Player experience (teams, positions)') + '<div><button class="btn btn--gold" type="submit">Send tryout request</button></div>' + formNote() + '</form>');
  };

  P.register = function () {
    return ph('Register', 'For players who have been offered a spot. Fill this in once and your coach has what the team needs. ' + smp('Sample page'), '<a href="index.html">Home</a> / Register') +
      sec('sec--dark', eyebrow('Season registration') + '<h2>Player registration</h2><form class="form" data-sample="register" style="margin-top:22px"><div class="row2">' + field('rn', 'Player\'s name', 'text', 'required autocomplete="off"') + field('rb', 'Date of birth', 'date') + '</div><div class="row2">' + select('rt', 'Team', D.teams.map(function (t) { return t.name + ' (' + t.city + ')'; })) + field('rj', 'Jersey number wanted', 'text', 'inputmode="numeric"') + '</div><div class="row2">' + field('rg', 'High school grad year', 'text', 'inputmode="numeric"') + select('rs', 'Jersey size', ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + '</div><div class="row2">' + field('rp', 'Parent or guardian name', 'text', 'required') + field('rph', 'Parent phone', 'tel', 'required') + '</div>' + field('re', 'Parent email', 'email', 'required') +
        '<div class="fld"><label><input type="checkbox" required style="width:auto;min-height:0;margin-right:8px;-webkit-appearance:auto;appearance:auto"> I have read the team commitment and the club motto: attitude matters, character counts.</label></div>' +
        '<p class="note">Team fees are set by each coach and are not posted by the club, so this sample shows none. No card details are asked for on this page.</p><div><button class="btn btn--gold" type="submit">Send registration</button></div>' + formNote() + '</form>');
  };

  P.camps = function () {
    var K = D.camps, se = K[0], jc = K[1];
    return ph('Camps', 'Two camps the club runs every year: a college recruiting camp in the fall and Jesse Camp in June.', '<a href="index.html">Home</a> / Camps') +
      sec('', '<div class="feat" style="align-items:start"><div>' + eyebrow('College recruiting camp · ' + esc(se.where)) + '<h2>' + esc(se.name) + '</h2>' + se.body.map(function (b) { return '<p style="margin-top:14px">' + esc(b) + '</p>'; }).join('') +
        '<div class="kv">' + se.facts.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div><div class="btns"><a class="btn" href="#signup">Sign up</a></div></div><div>' + pic(D.photos.camp, 'Southern Exposure College Recruiting Camp', { zoom: true }) + '<div class="flyers" style="margin-top:12px">' + se.pics.map(function (g) { return pic(g, 'Southern Exposure camp', { zoom: true }); }).join('') + '</div></div></div>') +
      sec('sec--bone', '<div class="g2"><div>' + eyebrow('Day one, Saturday') + '<h3 style="font-size:30px">Skills camp, 9 am to 4 pm</h3><p style="margin-top:10px">' + esc(se.day1) + '</p></div><div>' + eyebrow('Day two, Sunday') + '<h3 style="font-size:30px">Live scrimmage</h3><p style="margin-top:10px">' + esc(se.day2) + '</p></div></div>' +
        '<div style="margin-top:30px">' + eyebrow('Colleges the club has named for the camp') + '<div class="tags">' + se.colleges.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div><p class="note" style="margin-top:10px">' + esc(se.collegeNote) + '</p></div>') +
      sec('', '<div class="feat feat--flip" style="align-items:start"><div>' + eyebrow('Summer camp for Voodoo players · ' + esc(jc.where)) + '<h2>' + esc(jc.name) + '</h2>' + jc.body.map(function (b) { return '<p style="margin-top:14px">' + esc(b) + '</p>'; }).join('') + '<div class="kv">' + jc.facts.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div></div>' + pic(jc.photo, 'Jesse Camp', { zoom: true }) + '</div>') +
      seam('paper') + '<section class="sec sec--dark" id="signup"><div class="wrap">' + eyebrow('Camp sign up') + '<h2>Save a spot</h2><form class="form" id="campForm" style="margin-top:8px">' +
      '<p class="step">1. Player\'s current age group</p><div class="seg" id="cAge">' + ['12U and under', '14U', '16U', '18U'].map(function (a, i) { return '<button type="button" aria-pressed="' + (i === 2) + '" data-a="' + a + '">' + a + '</button>'; }).join('') + '</div>' +
      '<p class="step">2. Tap the sessions you want</p><div class="opts" id="cOpts"></div>' +
      '<div class="total"><span>Total</span><b id="cTot">$0</b></div><p class="note" id="cNote"></p>' +
      '<p class="step">3. Player and parent</p><div class="row2">' + field('cn', 'Player\'s name', 'text', 'required autocomplete="off"') + field('cg', 'Grad year', 'text', 'inputmode="numeric"') + '</div><div class="row2">' + field('cp', 'Primary position', 'text') + field('ct', 'Current team', 'text') + '</div><div class="row2">' + field('cpn', 'Parent name', 'text', 'required') + field('cph', 'Parent phone', 'tel', 'required') + '</div>' + field('ce', 'Parent email', 'email', 'required') +
      '<div><button class="btn btn--gold" type="submit">Send sign up</button></div>' + formNote() + '</form></div></section>';
  };

  P.coaches = function () {
    var dir = staff('barksdale');
    return ph('Coaches and club', 'A non-profit softball organization founded in ' + C.founded + ' and based in the New Orleans area.', '<a href="index.html">Home</a> / Coaches') +
      sec('', '<div class="feat" style="align-items:start"><div>' + eyebrow('About Louisiana Voodoo') + '<h2>Built to get players to college softball</h2>' + D.about.map(function (b) { return '<p style="margin-top:14px">' + esc(b) + '</p>'; }).join('') + '</div><div>' + pic(D.photos.about, 'Louisiana Voodoo at the USA Softball Hall of Fame Complex in Oklahoma City', { zoom: true }) + '<div class="facts" style="grid-template-columns:1fr 1fr;margin-top:12px">' + D.facts.map(function (f) { return '<div class="fact"><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div></div></div>') +
      seam('paper') + sec('sec--dark', '<div class="feat"><div>' + eyebrow('Director') + '<h2>' + esc(dir.name) + '</h2><div class="quote" style="display:block;margin-top:16px"><blockquote style="font-size:clamp(22px,5vw,34px)">I don\'t need you to be the best player on this team, but I do need you to be <span>the best team player on this team.</span></blockquote></div></div><div class="staff">' + staffCard(dir) + '</div></div>') +
      seam() + sec('', '<div class="head"><div>' + eyebrow('Coaching staff') + '<h2>Coaches</h2></div></div><div class="staff staff--3">' + D.staff.filter(function (s) { return s.id !== 'barksdale'; }).map(function (s) { return staffCard(s, true); }).join('') + '</div><p class="note" style="margin-top:16px">Coaches shown are the ones the club lists with a name and photo on its team pages. Other teams are led by the coach in the team name: see <a href="teams.html">Teams</a>.</p>') +
      sec('sec--bone sec--tight', eyebrow('Sponsors and partners') + '<div class="spons">' + D.sponsors.map(function (s) { return '<a class="sp" href="' + s.url + '" rel="noopener"><img src="img/' + s.img + '" alt="' + esc(s.name) + '" loading="lazy"><span>' + esc(s.name) + (s.city ? ', ' + esc(s.city) : '') + '</span></a>'; }).join('') + '</div>') + tryCta();
  };

  P.facility = function () {
    var F = C.field, q = encodeURIComponent(F.name + ', ' + F.street + ', ' + F.city);
    return ph('Home field', 'Voodoo\'s home practice field is ' + esc(F.name) + ' in Metairie.', '<a href="index.html">Home</a> / Home field') +
      sec('', '<div class="feat">' + pic(D.photos.field, F.name, { zoom: true }) + '<div>' + eyebrow('Home practice field') + '<h2>' + esc(F.name) + '</h2><p class="addr" style="margin-top:14px">' + esc(F.street) + '<br>' + esc(F.city) + '</p><div class="btns"><a class="btn" href="https://www.google.com/maps/search/?api=1&query=' + q + '" rel="noopener">Open in Maps</a><a class="btn btn--line" href="contact.html">Contact the club</a></div><ul class="list"><li>Home practice field for the Kenner and Metairie teams.</li><li>The Southern Exposure College Recruiting Camp is held in Kenner each fall: <a href="camps.html">camp details</a>.</li><li>Teams outside the New Orleans area practice in their own towns: see <a href="teams.html">Teams</a>.</li></ul></div></div>') +
      sec('sec--bone', '<div class="head"><div>' + eyebrow('In the cages') + '<h2>Work gets done here</h2></div></div><div class="g3">' + D.photos.work.map(function (g) { return pic(g, g[3], { zoom: true }); }).join('') + '</div>') + tryCta();
  };

  P.photos = function () {
    return ph('Photos', 'Team photos and moments from the club\'s own pages. Tap any photo to open it.', '<a href="index.html">Home</a> / Photos') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return pic(g, g[3], { zoom: true, thumb: true, eager: true }); }).join('') + '</div>') + tryCta();
  };

  P.news = function () {
    return ph('News', 'Club news, newest first.', '<a href="index.html">Home</a> / News') +
      sec('', '<div class="nw">' + D.news.map(newsCard).join('') + '</div>') + tryCta();
  };

  P.gear = function () {
    var G = D.gear;
    return ph('Gear', 'Louisiana Voodoo is powered by Wilson / Louisville Slugger.', '<a href="index.html">Home</a> / Gear') +
      sec('', '<div class="feat"><div style="background:#fff;border:1px solid var(--line);padding:26px">' + pic(G.img, 'Voodoo Fastpitch, EvoShield Prestige Club', { cls: 'pic--contain' }) + '</div><div>' + eyebrow('Team shop') + '<h2>Order your Voodoo gear</h2><p class="lede" style="margin-top:14px">' + esc(G.body) + '</p><div class="btns"><a class="btn" href="' + G.url + '" rel="noopener">Club gear page</a></div><p class="note" style="margin-top:12px">The team shop code is on the club\'s own gear page and is not repeated on this sample.</p></div></div>') + tryCta();
  };

  P.contact = function () {
    var F = C.field, dir = staff('barksdale');
    return ph('Contact', 'Thank you for your interest. Fill out the form and our staff will reach out to you soon.', '<a href="index.html">Home</a> / Contact') +
      sec('', '<div class="feat" style="align-items:start"><div>' + eyebrow('Director') + '<div class="staff">' + staffCard(dir) + '</div><div style="margin-top:26px">' + eyebrow('Home practice field') + '<p class="addr">' + esc(F.name) + '<br>' + esc(F.street) + '<br>' + esc(F.city) + '</p></div><div style="margin-top:22px">' + eyebrow('Follow the club') + '<div class="btns" style="margin-top:0">' + C.social.map(function (s) { return '<a class="btn btn--line btn--sm" href="' + s[1] + '" rel="noopener">' + s[0] + '</a>'; }).join('') + '</div></div></div>' + pic(D.photos.field, F.name, { zoom: true }) + '</div>') +
      seam('paper') + sec('sec--dark', eyebrow('Send a message') + '<h2>Get in touch</h2><form class="form" data-sample="contact" style="margin-top:22px"><div class="row2">' + field('n', 'Name', 'text', 'required') + field('p', 'Phone', 'tel', 'required') + '</div>' + field('e', 'Email address', 'email', 'required') + field('s', 'Subject', 'text') + area('m', 'Message') + '<div><button class="btn btn--gold" type="submit">Send message</button></div>' + formNote() + '</form>');
  };

  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">&times;</button><button class="lb__p" aria-label="Previous photo">&lsaquo;</button><img id="lbi" alt=""><button class="lb__n" aria-label="Next photo">&rsaquo;</button></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var open = sheet.hidden; sheet.hidden = !open; mb.setAttribute('aria-expanded', open); mb.lastChild.textContent = open ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', open); });

  /* sample forms: nothing leaves the page */
  var DONE = { tryout: 'A coach would get back to you about an open practice or tryout.', register: 'Your coach would now have your registration.', contact: 'The club would reply to your message.', camp: 'Your camp spot would be held.' };
  function finish(f, kind, extra) { var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.innerHTML = '<h3>Got it. This is a sample site, so nothing was sent.</h3><p style="margin:0">' + (extra || '') + DONE[kind] + ' On the real site this goes straight to the club.</p>'; f.replaceWith(d); d.scrollIntoView({ block: 'center' }); }
  Array.prototype.forEach.call(document.querySelectorAll('form[data-sample]'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); finish(f, f.getAttribute('data-sample')); }); });

  /* camp sign up: pick age, tap sessions, running total */
  var cf = document.getElementById('campForm');
  if (cf) {
    var age = '16U', picked = {}, box = document.getElementById('cOpts'), tot = document.getElementById('cTot'), note = document.getElementById('cNote');
    var draw = function () {
      var sum = 0, any = false;
      box.innerHTML = D.campSessions.map(function (s) {
        var ok = s.ages.indexOf(age) >= 0; if (!ok) delete picked[s.id]; if (picked[s.id]) { sum += s.price; any = true; }
        return '<button type="button" class="opt" data-s="' + s.id + '" aria-pressed="' + !!picked[s.id] + '"' + (ok ? '' : ' disabled style="opacity:.4;cursor:not-allowed"') + '><b>' + esc(s.name) + '</b><span>' + esc(s.when) + (s.sample ? ' ' + smp(s.sample) : '') + (ok ? '' : ' · not open to ' + esc(age)) + '</span><em>$' + s.price + '</em></button>';
      }).join('');
      tot.textContent = '$' + sum; note.textContent = any ? 'Nothing is charged on this sample. On the real site the club chooses how families pay.' : 'Tap a session to add it.';
    };
    document.getElementById('cAge').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; age = b.getAttribute('data-a'); Array.prototype.forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; var id = b.getAttribute('data-s'); picked[id] = !picked[id]; draw(); });
    cf.addEventListener('submit', function (e) { e.preventDefault(); var names = D.campSessions.filter(function (s) { return picked[s.id]; }).map(function (s) { return s.name; }); if (!names.length) { note.textContent = 'Tap at least one session first.'; box.scrollIntoView({ block: 'center' }); return; } finish(cf, 'camp', 'Sessions: ' + esc(names.join(', ')) + '. Total ' + tot.textContent + '. '); });
    draw();
  }

  /* players filter */
  var pf = document.getElementById('pf');
  if (pf) pf.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var f = b.getAttribute('data-f'); Array.prototype.forEach.call(pf.children, function (x) { x.setAttribute('aria-pressed', x === b); }); Array.prototype.forEach.call(document.getElementById('pl').children, function (r) { r.hidden = !(f === 'all' || (f === 'open' ? r.getAttribute('data-o') === '1' : r.getAttribute('data-y') === f)); }); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at]; }
  function openLb(el) { set = Array.prototype.map.call(document.querySelectorAll('[data-full]'), function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(el.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-full]'); if (t) { e.preventDefault(); openLb(t); } });
  document.addEventListener('keydown', function (e) { if (lb.hidden) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-full]')) { e.preventDefault(); openLb(e.target); } return; } if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb__x')) closeLb(); else if (e.target.classList.contains('lb__n')) show(at + 1); else if (e.target.classList.contains('lb__p')) show(at - 1); });
  if (location.hash) { var hEl = document.getElementById(location.hash.slice(1)); if (hEl) setTimeout(function () { hEl.scrollIntoView(); }, 60); }
})();

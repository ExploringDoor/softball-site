/* Texas Mustangs Baseball sample: renders every page from js/data.js. Plain JS, no build step. */
(function () {
  var D = window.MUSTANGS, C = D.club, F = D.foundation, TR = D.tryouts, PR = D.programs;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/[^0-9]/g, ''); }
  function longDate(s) { var a = s.split('-'); return MONTH[+a[1] - 1] + ' ' + (+a[2]) + ', ' + a[0]; }
  function sample(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function pic(src, ratio, pos, alt, cls) { return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + ratio + '"><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>'; }
  function ext(href, label, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + href + '" target="_blank" rel="noopener">' + label + '</a>'; }

  /* teams */
  var HS = D.teams.filter(function (t) { return t.g === 'hs'; }), YOUTH = D.teams.filter(function (t) { return t.g === 'youth'; });
  var YAGES = [8, 9, 10, 11, 12, 13, 14];
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.g === 'hs' ? t.name : t.age + 'U ' + t.coach; }
  function badge(t) { var b = t.g === 'hs' ? (t.badge || String(t.age)) : String(t.age); return '<span' + (b.length > 2 ? ' class="bdg--sm"' : '') + '>' + b + '</span><small>U</small>'; }
  function tkey(t) { return (t.fb || tname(t)).toLowerCase(); }
  function has(list, t) { return (list || []).some(function (n) { return n.toLowerCase() === tkey(t); }); }
  function finishes(t) {
    var out = [];
    D.fall.forEach(function (w) {
      var place = has(w.champs, t) ? 'Champions' : has(w.ru, t) ? 'Runner-up' : has(w.semi, t) ? 'Semifinalist' : '';
      if (place) out.push({ place: place, t: w.t });
    });
    return out;
  }
  function wins(t) { return finishes(t).filter(function (f) { return f.place === 'Champions'; }).length; }
  function teamLink(name) {
    var m = D.teams.filter(function (t) { return tkey(t) === name.toLowerCase(); })[0], label = name.replace(/^(\d+)u /, '$1U ');
    return m ? '<a href="team.html?t=' + m.id + '">' + esc(label) + '</a>' : '<span>' + esc(label) + '</span>';
  }
  function weekTitle(w) { return w.t.length ? w.t.map(esc).join(' <i>and</i> ') : 'Weekend results'; }
  /* players: built from the high school teams' public Five Tool rosters. A player listed on two teams gets one page. */
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var PLAYERS = [], PMAP = {};
  HS.forEach(function (t) {
    (D.rosters[t.id] || []).forEach(function (r) {
      var id = slug(r[1]), p = PMAP[id];
      if (!p) { p = PMAP[id] = { id: id, name: r[1], grad: r[2], pos: [r[3], r[4]].filter(Boolean).join(' / '), teams: [] }; PLAYERS.push(p); }
      p.teams.push({ id: t.id, num: r[0] });
    });
  });
  function player(id) { return PMAP[id]; }
  function roster(t) { return (D.rosters[t.id] || []).map(function (r) { return { p: PMAP[slug(r[1])], num: r[0] }; }); }
  var GRADS = PLAYERS.map(function (p) { return p.grad; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; }).sort();
  function shortlist() { return sget('mustangs_list') || []; }

  /* The club motifs: a low Hill Country ridge under blue sections, and a baseball seam as the small divider. */
  function ridge(cls) {
    return '<div class="ridge ' + (cls || '') + '" aria-hidden="true"><svg viewBox="0 0 1200 60" preserveAspectRatio="none">' +
      '<path class="ridge__far" d="M0 60V34h70l36-16h150l30 12h110l44-22h170l40 18h130l34-10h150l40 14h196V60z"/>' +
      '<path class="ridge__near" d="M0 60V48h110l40-12h130l36 10h150l46-18h120l40 14h160l36-8h140l40 10h152V60z"/></svg></div>';
  }
  function seam() { return '<span class="seam" aria-hidden="true"></span>'; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Recruiting'], ['results.html', 'Results'], ['schedule.html', 'Schedule'], ['coaches.html', 'Coaches'], ['clubhouse.html', 'Clubhouse'], ['foundation.html', 'Foundation'], ['news.html', 'News']];
  var MORE = [['college.html', 'College'], ['photos.html', 'Photos'], ['contact.html', 'Contact'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register']];
  var CUR = { team: 'teams.html', player: 'players.html', college: 'players.html', register: 'tryouts.html' };
  function header() {
    var here = CUR[page] || (page === 'home' ? '' : page + '.html');
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="strip"><div class="wrap strip__in"><span>' + C.area + '</span><a href="' + sms(C.phone) + '">Text Trent: ' + C.phone + '</a></div></div>' +
      '<header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Texas Mustangs Baseball home"><img src="img/club/logo-red.webp" width="560" height="277" alt="Texas Mustangs Baseball"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--red btn--sm hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__top"><img src="img/club/logo-white.webp" width="840" height="474" alt="Texas Mustangs Baseball"><button id="menuClose" aria-label="Close menu">Close</button></div>' +
      '<nav aria-label="Menu"><a href="index.html">Home</a>' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="sheet__call" href="' + sms(C.phone) + '">Text Trent Reynolds<b>' + C.phone + '</b></a></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__brand"><img src="img/club/logo-white.webp" width="840" height="474" alt="Texas Mustangs Baseball" loading="lazy"><p>' + C.line1 + '.</p><p>' + C.line2 + '</p></div>' +
      '<div class="ft__col"><h4>Club</h4><a href="teams.html">Teams</a><a href="results.html">Results</a><a href="schedule.html">Schedule</a><a href="coaches.html">Coaches</a><a href="clubhouse.html">Mustang Clubhouse</a><a href="photos.html">Photos</a><a href="news.html">News</a></div>' +
      '<div class="ft__col"><h4>Players</h4><a href="tryouts.html">Tryouts</a><a href="register.html">Register</a><a href="players.html">Recruiting board</a><a href="college.html">College Mustangs</a><a href="foundation.html">Mustangs Foundation</a>' + ext(C.shop, 'Team shop') + '</div>' +
      '<div class="ft__col"><h4>Contact</h4><span>' + C.contact + '</span><a href="' + sms(C.phone) + '">' + C.phone + ' (text)</a><a href="mailto:' + C.email + '">' + C.email + '</a><span>Mustang Clubhouse<br>' + C.clubhouse + '</span>' +
      '<span class="ft__soc">' + ext(C.facebook, 'Facebook') + ext(C.instagram, 'Instagram') + ext(C.x, 'X') + ext(C.tiktok, 'TikTok') + ext(C.youtube, 'YouTube') + '</span></div>' +
      '</div><div class="wrap ft__fine">Sample site built for Texas Mustangs Baseball by Main Line Web Design. Not the club\'s official site.</div></footer>';
  }
  function pageHead(kicker, title, sub) {
    return '<section class="ph"><div class="wrap"><p class="kick kick--light">' + kicker + '</p><h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + ridge() + '</section>';
  }
  function sh(kicker, title, more) { return '<div class="sh"><div><p class="kick">' + kicker + '</p><h2>' + title + '</h2>' + seam() + '</div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>'; }
  function teamCard(t) {
    var w = wins(t), f = finishes(t).length, ev = (D.fivetool[t.id] || []).length;
    var n = (D.rosters[t.id] || []).length;
    var note = t.g === 'youth' ? (w ? w + (w === 1 ? ' tournament title' : ' tournament titles') + ' this fall' : f ? 'Runner-up finish this fall' : 'Fall 2026 team') : 'Five Tool ' + t.div + ' division' + (ev ? ' &middot; ' + ev + (ev === 1 ? ' event' : ' events') : '') + (n ? ' &middot; ' + n + ' players' : '');
    return '<a class="tc" href="team.html?t=' + t.id + '"><span class="tc__age">' + badge(t) + '</span><span class="tc__body"><b>' + esc(tname(t)) + '</b><span>' + note + '</span></span><span class="tc__go" aria-hidden="true">Team page</span></a>';
  }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label, rows) { return '<div class="fld"><label for="' + id + '">' + label + ' <small>optional</small></label><textarea id="' + id + '" name="' + id + '" rows="' + (rows || 4) + '"></textarea></div>'; }
  function contactCard(cls) {
    return '<div class="cc ' + (cls || '') + '"><img src="img/staff/trent.webp" width="600" height="600" alt="Trent Reynolds" loading="lazy"><div><p class="kick">Club contact</p><h3>' + C.contact + '</h3><a class="cc__big" href="' + sms(C.phone) + '">' + C.phone + '</a><span>Text is best</span></div><a class="cc__mail" href="mailto:' + C.email + '">' + C.email + '</a></div>';
  }
  function tryoutCta() {
    return '<section class="cta"><div class="wrap cta__in"><img src="img/club/horse-red.webp" width="900" height="494" alt="" loading="lazy"><div><h2>Still looking for a team for Spring or Summer \'27?</h2><p>We have some room on our select teams at almost every age from 8u to High School. Text Trent Reynolds to set up a time.</p><div class="row"><a class="btn btn--red" href="tryouts.html">Set up a tryout</a><a class="btn btn--line" href="' + sms(C.phone) + '">Text ' + C.phone + '</a></div></div></div></section>';
  }
  function weekBlock(w) {
    function grp(label, list, cls) { return list && list.length ? '<div class="wk__g ' + cls + '"><span>' + label + '</span><div>' + list.map(teamLink).join('') + '</div></div>' : ''; }
    return '<article class="wk"><h3>' + weekTitle(w) + '</h3>' + grp('Champions', w.champs, 'wk__g--c') + grp('Runner-up', w.ru, '') + grp('Semifinalist', w.semi, '') + '</article>';
  }
  function ticks(list) { return '<ul class="ticks">' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function initials(n) { return n.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2); }
  function staffPhoto(s, size) { return s.photo ? '<img src="' + s.photo + '" width="' + (size || 300) + '" height="' + (size || 300) + '" alt="' + esc(s.name) + '" loading="lazy">' : '<span class="ini" aria-hidden="true">' + initials(s.name) + '</span>'; }
  var AGEOPTS = ['7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'];

  /* ---------- pages ---------- */
  var P = {};

  P.home = function () {
    var w = D.fall[0];
    return '<section class="hero"><div class="wrap hero__in">' +
      '<img class="hero__logo" src="img/club/logo-white.webp" width="840" height="474" alt="Texas Mustangs Baseball">' +
      '<p class="hero__where">Lakeway &middot; Lake Travis &middot; Austin, Texas</p>' +
      '<h1>Helping great players become great men</h1>' +
      '<figure class="hero__photo frame">' + pic('img/photos/hs-team.webp', '3/2', '50% 30%', 'Texas Mustangs high school players and coach on the field') .replace('loading="lazy"', 'fetchpriority="high"') + '</figure>' +
      '<p class="hero__sub">' + C.line2 + '</p>' +
      '<div class="row hero__btns"><a class="btn btn--white" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Set up a tryout</a></div>' +
      '</div>' + ridge('ridge--stone') + '</section>' +

      '<section class="sec sec--stone"><div class="wrap">' + sh('Select baseball, 8U to 18U', 'Two programs, one club') +
      '<div class="pg">' +
      '<a class="pgc" href="teams.html#youth">' + pic('img/photos/red-youth.webp', '3/2', '50% 22%', 'A Mustangs youth team in red') + '<span class="pgc__b"><b>Youth teams</b><em>' + PR.youth.ages + '</em><span>Fall season: late September to November</span><span>Spring season: late February to May</span><i>See the youth teams</i></span></a>' +
      '<a class="pgc" href="teams.html#hs">' + pic('img/photos/blue-team.webp', '3/2', '50% 30%', 'A Mustangs team in blue with coaches') + '<span class="pgc__b"><b>High school teams</b><em>' + PR.hs.ages + '</em><span>Summer season: late May to July</span><span>Fall season: late September to November</span><i>See the high school teams</i></span></a>' +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap count"><div class="count__n"><b>' + C.collegeCount + '</b></div><div class="count__t"><p class="kick">Next level</p><h2>Players we have helped play baseball in college</h2>' + seam() + '<p>High school Mustangs get college recruitment and preparation, a season plan built around each player, and a page of their own that a college coach can open from a phone.</p><div class="row"><a class="btn" href="players.html">Recruiting board</a><a class="btn btn--ghost" href="college.html">College Mustangs</a></div></div></div></section>' +

      '<section class="sec sec--stone"><div class="wrap">' + sh('Fall 2026', 'Latest results', ['results.html', 'All results']) +
      '<div class="lr"><a class="lr__pic frame frame--blue" href="photos.html">' + pic('img/photos/pg-champs-night.webp', '4/3', '50% 40%', 'A Mustangs team with a Perfect Game tournament champions banner') + '</a>' +
      '<div class="lr__txt">' + weekBlock(w) + '<p class="fine">From the club\'s weekly results posts. Tap a team for its page.</p></div></div></div></section>' +

      '<section class="sec"><div class="wrap">' + sh('Lakeway, Texas', 'The Mustang Clubhouse', ['clubhouse.html', 'See the clubhouse']) +
      '<div class="clb"><div class="clb__txt"><p class="lead">Every team member gets an Elite Facility Membership: a code with unlimited access to the facility, including HitTrax and ProBatter pitching machines when a cage is available.</p><p>' + C.clubhouse + '</p><div class="row"><a class="btn" href="clubhouse.html">Inside the clubhouse</a>' + ext(C.clubhouseMap, 'Directions', 'btn btn--ghost') + '</div></div>' +
      '<div class="clb__pics"><a href="clubhouse.html">' + pic('img/photos/club-cage.webp', '1/1', '50% 50%', 'A hitter in the cage') + '</a><a href="clubhouse.html">' + pic('img/photos/club-hittrax.webp', '1/1', '50% 40%', 'HitTrax screen above a rack of catcher\'s gear') + '</a><a href="clubhouse.html">' + pic('img/photos/club-turf.webp', '1/1', '50% 50%', 'A coach throwing in a turf tunnel') + '</a></div></div></div></section>' +

      '<section class="sec sec--stone"><div class="wrap way"><div class="way__txt"><p class="kick">Who we are</p><h2>Character first</h2>' + seam() + '<p class="lead">' + esc(D.about[0]) + '</p><p>' + esc(D.about[2]) + '</p><a class="more" href="coaches.html">Meet the coaches</a></div>' +
      '<div class="way__ppl">' + D.staff.slice(0, 2).map(function (s) { return '<a href="coaches.html#' + s.id + '">' + staffPhoto(s) + '<b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="fnd"><div class="wrap fnd__in"><img src="img/club/foundation.webp" width="600" height="600" alt="Texas Mustangs Baseball Foundation" loading="lazy"><div><p class="kick kick--light">Texas Mustangs Baseball Foundation</p><h2>' + F.head + '</h2><p>' + esc(F.mission) + '</p><div class="row"><a class="btn btn--white" href="foundation.html">About the foundation</a>' + ext(F.donate, 'Donate', 'btn btn--line') + '</div></div></div></section>' +

      '<section class="ribbon" aria-label="Photos"><div class="ribbon__row">' +
      [['img/photos/rings-hands.webp', 1152, 1152, 'Players show their championship rings'], ['img/photos/youth-blue.webp', 1600, 1067, 'A young Mustangs team with coaches'], ['img/photos/at-bat.webp', 934, 1400, 'A Mustangs hitter on deck'], ['img/photos/pg-champs-green.webp', 1600, 1066, 'Perfect Game tournament champions'], ['img/photos/super-regional.webp', 1600, 1511, 'Super Regional finalists in Houston']].map(function (p) { return '<a href="photos.html"><img src="' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[3] + '" loading="lazy"></a>'; }).join('') +
      '</div></section>' +

      '<section class="sec"><div class="wrap">' + sh('From the club', 'News', ['news.html', 'All news']) +
      '<div class="nwg">' + D.news.slice(0, 3).map(function (n) { return '<a class="nwc" href="news.html#' + n.id + '">' + (n.photo ? pic(n.photo, '3/2', n.pos, '') : '') + '<span class="nwc__d">' + esc(n.when) + '</span><b>' + esc(n.title) + '</b></a>'; }).join('') + '</div></div></section>' +
      tryoutCta();
  };

  P.teams = function () {
    return pageHead('Select teams', 'Mustangs teams', 'Youth teams from 8U to 14U and high school teams from 15U to 18U. Pick a team for its page.') +
      '<section class="sec" id="hs"><div class="wrap">' + sh('15U, 16U, 17U and 18U', 'High school teams') +
      '<p class="note">Summer season: late May to July. Fall season: late September to November. Teams are listed as they appear in the Five Tool team directory.</p>' +
      '<div class="tcg">' + HS.map(teamCard).join('') + '</div>' +
      '<p class="fine">Every high school player gets a recruiting page. <a href="players.html">Open the recruiting board</a>.</p></div></section>' +
      '<section class="sec sec--stone" id="youth"><div class="wrap">' + sh('8U to 14U', 'Youth teams') +
      '<p class="note">Fall season: late September to November. Spring season: late February to May. These are the teams named in the club\'s fall 2026 results. Spring 2027 teams are being formed now.</p>' +
      '<nav class="jump" aria-label="Jump to age">' + YAGES.map(function (a) { return '<a href="#age' + a + '">' + a + 'U</a>'; }).join('') + '</nav>' +
      YAGES.map(function (a) { return '<div class="ageblk" id="age' + a + '"><h3>' + a + 'U <small>' + D.levels[a] + '</small></h3><div class="tcg">' + YOUTH.filter(function (t) { return t.age === a; }).map(teamCard).join('') + '</div></div>'; }).join('') +
      '</div></section>' +
      '<section class="sec"><div class="wrap two two--top"><div>' + sh('Every Mustangs team', 'What to expect with us') + ticks(D.provide) + '<p class="fine">' + PR.deposit + '</p></div><div class="frame frame--red">' + pic('img/photos/youth-blue.webp', '3/2', '50% 25%', 'A young Mustangs team with its coaches') + '</div></div></section>' + tryoutCta();
  };

  P.team = function () {
    var t = team(q.get('t')) || HS[2], hs = t.g === 'hs', name = tname(t), fin = finishes(t), ev = D.fivetool[t.id] || [], prog = hs ? PR.hs : PR.youth;
    document.title = name + ' | Texas Mustangs Baseball';
    var coachLine = t.head ? esc(t.head) : t.coach ? 'Coach ' + esc(t.coach) : 'Posts here';
    var facts = '<div class="stf"><div><span>Head coach</span><b>' + coachLine + '</b></div><div><span>' + (hs ? 'Five Tool division' : 'Level') + '</span><b>' + (hs ? t.div : (t.level || D.levels[t.age])) + '</b></div><div><span>Seasons</span><b>' + prog.seasons.map(function (s) { return s[0].replace(' season', ''); }).join(' and ') + '</b></div></div>';
    var ros = roster(t);
    var rosterHtml = ros.length ? '<div class="ros"><div class="ros__h ros__h--hs"><span>#</span><span>Player</span><span>Pos</span><span>Class</span></div>' +
      ros.map(function (r) { return '<a class="ros__r" href="player.html?p=' + r.p.id + '"><span class="ros__n">' + esc(r.num) + '</span><b>' + esc(r.p.name) + '</b><span>' + esc(r.p.pos) + '</span><span>' + esc(r.p.grad) + '</span></a>'; }).join('') +
      '</div><p class="fine">' + ros.length + ' players as listed on the team\'s public Five Tool page. Tap a name for his recruiting page.</p>' :
      '<div class="ros"><div class="ros__h"><span>#</span><span>Player</span><span>Pos</span><span>B/T</span><span>' + (hs ? 'Class' : 'Age') + '</span></div>' +
      '<div class="ros__empty"><img src="img/club/horse-blue.webp" width="900" height="493" alt="" loading="lazy"><div><b>Roster posts here</b><span>The club has not posted the ' + esc(name) + ' roster online. When the coach adds players, each one shows here with number, position and ' + (hs ? 'grad year, and gets a recruiting page a college coach can open.' : 'bats and throws.') + '</span></div></div></div>';
    var finHtml = fin.length ? '<div class="fin">' + fin.map(function (f) { return '<div class="fin__r' + (f.place === 'Champions' ? ' fin__r--c' : '') + '"><b>' + f.place + '</b><span>' + (f.t.length ? f.t.map(esc).join(' and ') + ' weekend' : 'Weekend results post') + '</span></div>'; }).join('') + '</div><p class="fine">From the club\'s weekly results posts on Facebook. Each post covers one weekend.</p>' :
      '<div class="empty"><div><b>Results post here</b><span>Tournament finishes for ' + esc(name) + ' show on this page as the club posts them.</span></div></div>';
    var evHtml = ev.length ? '<div class="evs">' + ev.map(function (e) { var a = e[0].split('-'); return '<div class="ev"><span class="ev__date"><b>' + MONTH[+a[1] - 1].slice(0, 3) + '</b><i>' + (+a[2]) + '</i><em>' + a[0] + '</em></span><span class="ev__body"><b>' + esc(e[1]) + '</b><span>Played in the ' + esc(e[2]) + ' division</span></span></div>'; }).join('') + '</div><p class="fine">From this team\'s public Five Tool page. 2027 events post here when the club sets them.</p>' :
      '<div class="empty"><div><b>2027 schedule posts here</b><span>' + (hs ? 'Summer season runs late May to July. Tournament dates show here when the club sets them.' : 'Spring season runs late February to May, with a tournament schedule tailored to each team.') + '</span></div></div>';
    return '<section class="ph ph--team"><div class="wrap th"><span class="th__age">' + badge(t) + '</span><div><p class="kick kick--light"><a href="teams.html">Teams</a> / ' + (hs ? 'High school' : 'Youth') + '</p><h1>' + esc(name) + '</h1>' + facts + '</div></div>' + ridge() + '</section>' +
      '<section class="sec"><div class="wrap">' + sh(hs ? esc(name) : 'Spring 2027', 'Roster', hs ? ['players.html?t=' + t.id, 'Recruiting board'] : null) + rosterHtml + '</div></section>' +
      (hs ? '<section class="sec sec--stone"><div class="wrap">' + sh('Where they have played', 'Events') + evHtml + '</div></section>' : '') +
      ((!hs || fin.length) ? '<section class="sec' + (hs ? '' : ' sec--stone') + '"><div class="wrap">' + sh('Fall 2026', 'Tournament finishes', ['results.html', 'All results']) + finHtml + '</div></section>' : '') +
      (!hs ? '<section class="sec"><div class="wrap">' + sh('Spring 2027', 'Schedule') + evHtml + '</div></section>' : '') +
      '<section class="sec' + (hs && !fin.length ? '' : ' sec--stone') + '"><div class="wrap two two--top"><div>' + sh(prog.title, 'What to expect with us') + ticks(prog.expect.slice(0, 6)) + '<a class="more" href="teams.html">All teams</a></div><div><p class="kick">Questions about this team</p><h3 class="h3big">Text Trent</h3><p>For roster spots, an individual tryout or anything about ' + esc(name) + ', text Trent Reynolds.</p>' + contactCard() + '</div></div></section>';
  };

  P.players = function () {
    return pageHead('For college coaches', 'Recruiting board', 'Every high school Mustang gets a page a coach can open, save and share.') +
      '<section class="sec"><div class="wrap"><p class="note">' + PLAYERS.length + ' players on ' + HS.length + ' high school teams, as listed on each team\'s public Five Tool page. Tap a name for his page, or the star to save him to your list on this device.</p>' +
      '<div class="flt"><div class="fld"><label for="fq">Search name, number or position</label><input id="fq" type="search" autocomplete="off"></div>' +
      '<div class="fld"><label for="ft">Team</label><select id="ft"><option value="">All high school teams</option>' + HS.map(function (t) { return '<option value="' + t.id + '">' + esc(tname(t)) + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="fg">Grad year</label><select id="fg"><option value="">Any</option>' + GRADS.map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select></div>' +
      '<label class="chk"><input type="checkbox" id="fs"> My list only</label></div>' +
      '<p class="fine" id="count"></p><div id="board"></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap two two--top"><div>' + sh('High school teams', 'What college coaches get') + ticks(['One page per player: number, grad year, position and every Mustangs team he plays on', 'Room for the four numbers the club records at tryouts: laser timed 60, field velo, exit velocity and pitching velocity','A star to save players to your own list on this device', 'One contact for every player: Trent Reynolds']) + '<a class="more" href="college.html">College Mustangs</a></div><div><p class="kick">Want to see a player?</p><h3 class="h3big">One text reaches the club</h3><p>Trent can connect you with any player, his coach and his family.</p>' + contactCard() + '</div></div></section>';
  };
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from' : 'Add to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></button>'; }
  function boardRender() {
    var s = (document.getElementById('fq').value || '').toLowerCase().trim(), tid = document.getElementById('ft').value, g = document.getElementById('fg').value, mine = document.getElementById('fs').checked, list = shortlist();
    var seen = {}, html = '', filtered = s || g || mine;
    HS.filter(function (t) { return !tid || t.id === tid; }).sort(function (a, b) { return b.age - a.age; }).forEach(function (t) {
      var ros = roster(t).filter(function (r) {
        var p = r.p; if (g && p.grad !== g) return false; if (mine && list.indexOf(p.id) < 0) return false;
        return !s || [p.name, p.pos, r.num].join(' ').toLowerCase().indexOf(s) > -1;
      });
      ros.forEach(function (r) { seen[r.p.id] = 1; });
      if (!ros.length && filtered) return;
      html += '<div class="bt"><div class="bt__h"><a href="team.html?t=' + t.id + '"><b>' + esc(tname(t)) + '</b></a><span>' + (t.head ? 'Head coach ' + esc(t.head) : 'Five Tool ' + t.div + ' division') + '</span></div>' +
        (ros.length ? ros.map(function (r) { var p = r.p; return '<div class="br"><a class="br__main" href="player.html?p=' + p.id + '"><span class="br__num">' + esc(r.num) + '</span><span class="br__who"><b>' + esc(p.name) + '</b><span>' + [p.grad ? 'Class of ' + p.grad : '', p.pos].filter(Boolean).map(esc).join(' &middot; ') + '</span></span></a>' + starBtn(p) + '</div>'; }).join('') : '<div class="br br--empty">Roster posts here</div>') + '</div>';
    });
    var total = Object.keys(seen).length;
    document.getElementById('board').innerHTML = html || '<div class="empty"><div><b>No players match</b><span>Clear a filter to see more.</span></div></div>';
    document.getElementById('count').textContent = total + (total === 1 ? ' player' : ' players') + (mine ? ' on my list' : '') + ' shown.' + (tid ? '' : ' A player listed on two teams shows under both.');
  }

  P.player = function () {
    var p = player(q.get('p')) || PLAYERS[0], t = team(p.teams[0].id), num = p.teams[0].num, ev = D.fivetool[t.id] || [];
    document.title = p.name + ', ' + tname(t) + ' | Texas Mustangs Baseball';
    var tlink = function (x) { return '<a href="team.html?t=' + x.id + '">' + esc(tname(team(x.id))) + '</a> <small>#' + esc(x.num) + '</small>'; };
    var facts = [['Team', tlink(p.teams[0])]].concat(p.teams.length > 1 ? [['Also listed on', p.teams.slice(1).map(tlink).join('<br>')]] : [])
      .concat([['Number', '#' + esc(num)]]).concat(p.grad ? [['Grad year', esc(p.grad)]] : []).concat(p.pos ? [['Position', esc(p.pos)]] : []);
    var MS = ['60 yard (laser)', 'Field velo', 'Exit velocity', 'Pitching velocity'];
    return '<section class="ph ph--player"><div class="wrap pl"><span class="pl__num">' + esc(num) + '</span><div class="pl__who"><p class="kick kick--light"><a href="players.html">Recruiting board</a> / <a href="team.html?t=' + t.id + '">' + esc(tname(t)) + '</a></p><h1>' + esc(p.name) + '</h1>' +
      '<p class="pl__line">' + [p.pos, p.grad ? 'Class of ' + p.grad : ''].filter(Boolean).map(esc).join(' &middot; ') + '</p>' +
      '<div class="row">' + starBtn(p) + '<button class="btn btn--white btn--sm" id="share">Copy link to this page</button><button class="btn btn--line btn--sm" onclick="window.print()">Print</button></div></div></div>' + ridge() + '</section>' +
      '<section class="sec"><div class="wrap"><p class="note">Name, number, grad year and position as listed on the team\'s public Five Tool page. Measurables, video and school post here when the club and the family add them.</p>' +
      '<div class="two two--top"><div>' + sh('Texas Mustangs', 'Player details') + '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div>' + sh('Tryout day numbers', 'Measurables') + '<div class="msr msr--open">' + MS.map(function (m) { return '<div><b>Posts here</b><span>' + m + '</span></div>'; }).join('') + '</div><p class="fine">These are the four numbers the Mustangs record for new high school players at tryouts: laser time 60, field velo, exit velocity and pitching velocity.</p>' +
      '<div class="slots"><h3>Also on a player page</h3><ul><li><b>Video</b><span>A link to game or workout video</span></li><li><b>School and academics</b><span>Shown only if the family chooses to share</span></li><li><b>Recruiting profiles</b><span>Five Tool, Perfect Game and others link here</span></li></ul></div></div></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap two two--top"><div>' + sh('Where to watch', esc(tname(t)) + ' events') + (ev.length ? '<div class="evs">' + ev.slice(0, 4).map(function (e) { var a = e[0].split('-'); return '<div class="ev"><span class="ev__date"><b>' + MONTH[+a[1] - 1].slice(0, 3) + '</b><i>' + (+a[2]) + '</i><em>' + a[0] + '</em></span><span class="ev__body"><b>' + esc(e[1]) + '</b><span>Played in the ' + esc(e[2]) + ' division</span></span></div>'; }).join('') + '</div><p class="fine">Real events from the team\'s public Five Tool page. 2027 dates post here.</p>' : '') + '</div>' +
      '<div><p class="kick">To recruit a Mustang</p><h3 class="h3big">Contact the club</h3><p>Trent Reynolds can connect you with the player, his coach and his family.</p>' + contactCard() + '</div></div></section>' +
      '<section class="sec"><div class="wrap narrow"><p class="kick">Players and parents</p><h2>Request an update</h2>' + seam() + '<p>New number, new position, new video? Send it in and the club reviews it before it posts.</p>' +
      '<form class="frm" data-sample="Thanks. On the live site this request would go to the club for review."><div class="frm__g">' + field('u_name', 'Your name', 'text', 1) + field('u_email', 'Your email', 'email', 1) + field('u_pos', 'Position') + field('u_school', 'School') + field('u_link', 'Five Tool or Perfect Game profile link', 'url') + field('u_video', 'Video link', 'url') + '</div>' + area('u_more', 'Anything else?', 3) + '<button class="btn" type="submit">Send update request</button></form></div></section>';
  };

  P.college = function () {
    var c = D.sample.commit;
    return pageHead('Next level', 'College Mustangs', 'High school Mustangs get college recruitment and preparation as part of the program.') +
      '<section class="sec"><div class="wrap count"><div class="count__n"><b>' + C.collegeCount + '</b></div><div class="count__t"><p class="kick">From the club</p><h2>Players we have helped play baseball in college</h2>' + seam() + '<p>That is the number the club posts on its own home page. This page is where those players get named: one clean card each, with college and class.</p></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('Commitments', 'The college board') +
      '<p class="note">' + sample('Sample') + ' The club has not posted a list of commits or alumni online, so the first card is made up to show the design. Real Mustangs replace it.</p>' +
      '<div class="cmg"><div class="cm"><span class="cm__ini" aria-hidden="true">SP</span><div><b>' + esc(c.name) + ' ' + sample() + '</b><span>' + esc(c.college) + '</span><em>Class of ' + c.grad + ' &middot; ' + c.pos + '</em></div></div>' +
      [1, 2, 3].map(function () { return '<div class="cm cm--open"><span class="cm__ini" aria-hidden="true"><img src="img/club/horse-blue.webp" alt=""></span><div><b>A Mustang posts here</b><span>College</span><em>Class and position</em></div></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap two two--top"><div>' + sh('High school teams', 'How the Mustangs prepare players') + ticks(PR.hs.expect.slice(0, 5).concat([PR.hs.expect[9]])) + '</div><div class="frame frame--red">' + pic('img/photos/hs-team.webp', '3/2', '50% 30%', 'Texas Mustangs high school players') + '</div></div></section>' +
      '<section class="band"><div class="wrap two"><div><p class="kick kick--light">Current Mustangs</p><h2>See who is next</h2><p>The recruiting board lists the high school teams and gives every player a page of his own.</p><a class="btn btn--white" href="players.html">Open the recruiting board</a></div><blockquote class="quote"><p>' + esc(D.about[2]) + '</p></blockquote></div></section>' + tryoutCta();
  };

  P.results = function () {
    return pageHead('Tournament results', 'Results', 'Weekend by weekend, as the club posts them.') +
      '<section class="sec"><div class="wrap">' + sh('Fall 2026', 'This fall') + '<div class="wkg">' + D.fall.map(weekBlock).join('') + '</div>' +
      '<p class="fine">From the weekly results posts on the club\'s Facebook page, newest first. Each post covers one weekend and names the tournaments played. Team names are as posted. Tap a team for its page.</p></div></section>' +
      '<section class="sec sec--stone"><div class="wrap two two--top"><div><div class="frame frame--blue">' + pic('img/photos/super-regional.webp', '1600/1511', '50% 50%', 'Mustangs with Super Regional finalist plaques in Houston') + '</div><span class="figcap">Photo: Super Regional finalists in Houston.</span></div><div><p class="kick">Spring 2026</p><h2>On the national stage</h2>' + seam() + '<p class="lead">' + esc(D.news.filter(function (n) { return n.id === 'vegas'; })[0].text[0]) + '</p><a class="more" href="news.html#vegas">Read the post</a></div></div></section>' +
      '<section class="sec"><div class="wrap">' + sh('Spring 2026', 'Last spring') + '<div class="wkg">' + D.spring.map(weekBlock).join('') + '</div><p class="fine">Spring team names are as posted at the time.</p></div></section>' + tryoutCta();
  };

  P.schedule = function () {
    var withEv = HS.filter(function (t) { return (D.fivetool[t.id] || []).length; });
    return pageHead('Seasons and events', 'Schedule', 'When the Mustangs play, and where the high school teams have been.') +
      '<section class="sec"><div class="wrap">' + sh('The Mustangs year', 'Seasons') +
      '<div class="ssn"><div><span>Youth, 8U to 14U</span><b>Spring season</b><em>Late February to May</em></div><div><span>High school, 15U to 18U</span><b>Summer season</b><em>Late May to July</em></div><div><span>All teams</span><b>Fall season</b><em>Late September to November</em></div><div><span>Off season</span><b>Winter clinics and instruction</b><em>Instruction is included from time of deposit</em></div></div>' +
      '<div class="two two--top mt"><div><h3 class="h3big">Optional end of spring \'27 trips</h3><dl class="facts facts--one">' + TR.trips.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl></div><div><h3 class="h3big">2027 tournament dates</h3><div class="empty"><div><b>Dates post here</b><span>Each team gets a tournament schedule tailored to it. When the club sets 2027 dates they show here and on each team page.</span></div></div></div></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('High school teams', 'Where they have played') +
      '<div class="flt flt--one"><div class="fld"><label for="st">Team</label><select id="st">' + withEv.map(function (t) { return '<option value="' + t.id + '">' + esc(tname(t)) + '</option>'; }).join('') + '</select></div></div><div class="evs" id="evs"></div>' +
      '<p class="fine">Real events from each team\'s public Five Tool page. Youth tournaments are on the <a href="results.html">results page</a>.</p></div></section>' + tryoutCta();
  };
  function schedRender() {
    var ev = D.fivetool[document.getElementById('st').value] || [];
    document.getElementById('evs').innerHTML = ev.map(function (e) { var a = e[0].split('-'); return '<div class="ev"><span class="ev__date"><b>' + MONTH[+a[1] - 1].slice(0, 3) + '</b><i>' + (+a[2]) + '</i><em>' + a[0] + '</em></span><span class="ev__body"><b>' + esc(e[1]) + '</b><span>Played in the ' + esc(e[2]) + ' division</span></span></div>'; }).join('');
  }

  function tryTable(rows) { return '<div class="tt">' + rows.map(function (r) { return '<div class="tt__r"><b>' + r[0] + '</b><span>' + r[1] + '</span><em>' + r[2] + '</em></div>'; }).join('') + '</div>'; }
  P.tryouts = function () {
    return pageHead('Become a Mustang', 'Tryouts', TR.now[0]) +
      '<section class="sec"><div class="wrap two two--top"><div><h2>Room at almost every age</h2>' + seam() + '<p class="lead">' + esc(TR.now[1]) + '</p><p>' + esc(TR.now[2]) + '</p>' + contactCard() + '</div>' +
      '<div class="frame frame--red">' + pic('img/photos/hs-team.webp', '3/2', '50% 30%', 'Texas Mustangs high school players') + '</div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('How a Mustangs tryout works', 'Two days, two places') +
      '<p class="lead narrow-p">' + esc(TR.different) + '</p>' +
      '<ol class="steps"><li><b>Day one: the Mustang Clubhouse</b><span>New players come to the clubhouse at 4900 Doss Road. Athletic wear and turf or tennis shoes.</span></li><li><b>Your numbers</b><span>' + esc(TR.hsMeasure.replace('All new players trying out', 'High school players')) + ' ' + esc(TR.youthMeasure.replace('All new players trying out', 'Youth players')) + '</span></li><li><b>Day two: the field</b><span>New and returning players work with our coaches at a field. Full baseball uniform. If you can only make one or the other, prioritize the field tryout time.</span></li></ol></div></section>' +
      '<section class="sec"><div class="wrap">' + sh('Held November 13 to 19, 2026', 'This year\'s tryout dates') +
      '<p class="note">These dates have passed. They are here to show how the club ran tryouts for Spring and Summer \'27. To be seen now, text Trent.</p>' +
      '<div class="two two--top"><div><h3 class="h3big">Summer \'27 high school tryouts</h3>' + tryTable(TR.hs) + '</div><div><h3 class="h3big">Spring \'27 youth tryouts <small>AA / AAA / Majors</small></h3>' + tryTable(TR.youth) + '</div></div>' +
      '<dl class="facts facts--one mt">' + TR.fields.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl></div></section>' +
      '<section class="band" id="signup"><div class="wrap narrow"><p class="kick kick--light">Individual tryout</p><h2>Ask for a look</h2><p>Fill this out and Trent will text you a time. You can also text screen shots of stats and video to ' + C.phone + '.</p>' +
      '<form class="frm frm--dark" data-sample="Thanks. On the live site this request would go straight to Trent."><div class="frm__g">' + field('t_first', 'Player\'s first name', 'text', 1) + field('t_last', 'Player\'s last name', 'text', 1) + select('t_age', 'Age group', AGEOPTS, 1) + field('t_pos', 'Primary positions', 'text', 1) + field('t_team', 'Current or last team') + field('t_school', 'School') + field('t_parent', 'Parent\'s name', 'text', 1) + field('t_phone', 'Parent\'s cell (for texts)', 'tel', 1) + '</div>' + field('t_email', 'Parent\'s email', 'email', 1) + area('t_more', 'Anything we should know?', 3) +
      '<button class="btn btn--white" type="submit">Send tryout request</button></form></div></section>';
  };

  P.register = function () {
    return pageHead('Spring and Summer \'27', 'Player registration', 'For players who have been offered a spot on a Mustangs team.') +
      '<section class="sec"><div class="wrap two two--top"><div><form class="frm" data-sample="Thanks. On the live site this registration would go to the club."><h3>Player</h3><div class="frm__g">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + field('r_dob', 'Date of birth', 'date', 1) + select('r_age', 'Age group', AGEOPTS, 1) + field('r_pos', 'Primary positions', 'text', 1) + select('r_bt', 'Bats / throws', ['R/R', 'L/L', 'L/R', 'R/L', 'S/R', 'S/L'], 1) + field('r_school', 'School') + select('r_size', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'], 1) + '</div>' +
      '<h3>Parent or guardian 1</h3><div class="frm__g">' + field('r_p1', 'Name', 'text', 1) + field('r_p1p', 'Cell', 'tel', 1) + '</div>' + field('r_p1e', 'Email', 'email', 1) +
      '<h3>Parent or guardian 2</h3><div class="frm__g">' + field('r_p2', 'Name') + field('r_p2p', 'Cell', 'tel') + '</div>' +
      '<label class="chk"><input type="checkbox" required> I understand a non-refundable $500 deposit secures the spot.</label><label class="chk"><input type="checkbox" required> I give permission for my son to take part in Texas Mustangs practices, games and instruction.</label>' +
      '<button class="btn" type="submit">Submit registration</button><p class="fine">Sample form. It asks for no card or payment details and sends nothing.</p></form></div>' +
      '<aside class="side"><div class="frame frame--blue">' + pic('img/photos/red-team-coaches.webp', '1/1', '50% 50%', 'A Mustangs team and coaches') + '</div><h3>What comes with a spot</h3>' + ticks(['Regular semi-private instruction included during the season', 'Instruction is included during the offseason from time of deposit', 'Elite Facility Membership ($1500 yearly value)', 'All additional instruction is at a discounted rate for team members']) + '<p class="fine">' + PR.deposit + '</p><div class="row">' + ext(C.shop, 'Team shop', 'btn btn--ghost btn--sm') + '</div></aside></div></section>';
  };

  P.coaches = function () {
    var own = D.staff.slice(0, 2), rest = D.staff.slice(2);
    return pageHead('Who we are', 'Coaches', C.line2) +
      '<section class="sec"><div class="wrap two two--top"><div class="prose"><h2>' + C.line1 + '</h2>' + seam() + D.about.map(function (p, i) { return '<p' + (i ? '' : ' class="lead"') + '>' + esc(p) + '</p>'; }).join('') + '</div><div class="frame frame--red">' + pic('img/photos/youth-blue.webp', '3/2', '50% 25%', 'A young Mustangs team with its coaches') + '</div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('The owners', 'Club leadership') + '<div class="own">' + own.map(function (s) { return '<article class="ow" id="' + s.id + '">' + staffPhoto(s, 600) + '<div><h3>' + esc(s.name) + '</h3><p class="ow__r">' + esc(s.role) + '</p>' + s.lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p class="ow__q">' + esc(s.quote) + ' <span>From the club\'s Facebook page</span></p></div></article>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + sh('Mustangs staff', 'Coaches and instructors') + '<div class="stg">' + rest.map(function (s) { return '<article class="st" id="' + s.id + '">' + staffPhoto(s) + '<div><h3>' + esc(s.name) + '</h3><p class="ow__r">' + esc(s.role) + '</p><p>' + esc(s.quote) + '</p></div></article>'; }).join('') + '</div><p class="fine">Named by the club on its Facebook page, in the club\'s own words. Photos and full bios post here.</p></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('Fall 2026', 'Coaches by team', ['teams.html', 'All teams']) + '<div class="cbt">' + D.teams.filter(function (t) { return t.coach; }).sort(function (a, b) { return a.coach.localeCompare(b.coach) || a.age - b.age; }).map(function (t) { return '<a href="team.html?t=' + t.id + '"><b>Coach ' + esc(t.coach) + '</b><span>' + esc(tname(t)) + '</span></a>'; }).join('') + '</div><p class="fine">Each team is listed under the coach name the club uses for it. First names and bios post here as the club adds them.</p></div></section>' + tryoutCta();
  };

  P.clubhouse = function () {
    var ph = [['img/photos/club-hittrax.webp', 'HitTrax home run challenge'], ['img/photos/club-turf.webp', 'Front toss in the tunnel'], ['img/photos/club-cages-coach.webp', 'A coach watches a hitter'], ['img/photos/club-radar.webp', 'The readout board'], ['img/photos/club-classroom.webp', 'Classroom session'], ['img/photos/club-players.webp', 'Mustangs indoors'], ['img/photos/club-hittrax-wall.webp', 'Gear wall and HitTrax'], ['img/photos/club-whiteboard.webp', 'A coach at the whiteboard']];
    return pageHead('Lakeway, Texas', 'The Mustang Clubhouse', C.clubhouse) +
      '<section class="sec"><div class="wrap two two--top"><div class="prose"><h2>Where the work gets done</h2>' + seam() + '<p class="lead">Every Mustangs team member gets an Elite Facility Membership: a code with unlimited access to the facility, including HitTrax and ProBatter pitching machines when a cage is available. The club puts that at a $1500 yearly value.</p><p>New players start their tryout here too, with a clubhouse day and a field day. New players get their exit velocity and pitching velocity, and high school players add a laser timed 60 and field velo.</p>' + ticks(['HitTrax', 'ProBatter pitching machines', 'Weekly bullpens', 'Regular semi-private instruction included during the season', 'Extra instruction for catchers, pitchers and hitters after field practice']) + '</div>' +
      '<div><div class="frame frame--blue">' + pic('img/photos/club-cage.webp', '4/3', '50% 45%', 'A hitter in the cage') + '</div><div class="cc cc--col mt"><p class="kick">Find us</p><h3>The Mustang Clubhouse</h3><span>' + C.clubhouse + '</span>' + ext(C.clubhouseMap, 'Directions', 'btn btn--sm') + '<span class="cc__sep">Lessons and clubhouse questions</span><a class="cc__big" href="' + sms(C.phone) + '">' + C.phone + '</a><span>Text Trent Reynolds</span></div></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('Indoor work', 'Inside') + '<div class="chg">' + ph.map(function (p) { return '<button class="chg__i" data-lb="' + p[0] + '" data-cap="' + esc(p[1]) + '">' + pic(p[0], '1/1', '50% 50%', p[1]) + '<span>' + esc(p[1]) + '</span></button>'; }).join('') + '</div><p class="fine">Photos from the club\'s Facebook page, 2025. Tap any photo to see it full size.</p></div></section>' +
      '<section class="sec"><div class="wrap">' + sh('Lake Travis area', 'Practice fields') + '<p class="note">Quality facilities with practice options among the following locations: Lake Travis Area (Lake Travis HS, Vandegrift HS, Bee Creek, LTYA) and Mustang Clubhouse in Lakeway.</p><dl class="facts facts--one">' + TR.fields.slice(1).map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '<div><dt>Also used</dt><dd>Vandegrift HS, Bee Creek and LTYA</dd></div></dl></div></section>' + tryoutCta();
  };

  P.foundation = function () {
    return '<section class="ph ph--red"><div class="wrap fh"><img src="img/club/foundation.webp" width="600" height="600" alt="Texas Mustangs Baseball Foundation"><div><p class="kick kick--light">' + F.name + '</p><h1>' + F.head + '</h1><p class="ph__sub">A 501(c)(3) nonprofit. Registered charity number ' + F.charity + '.</p><div class="row">' + ext(F.donate, 'Donate', 'btn btn--white') + ext(F.site, 'Foundation site', 'btn btn--line') + '</div></div></div>' + ridge() + '</section>' +
      '<section class="sec"><div class="wrap two two--top"><div class="prose"><h2>Our mission</h2>' + seam() + '<p class="lead">' + esc(F.mission) + '</p>' + F.who.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div class="fpics"><div class="frame frame--blue">' + pic('img/photos/service-cards.webp', '1/1', '50% 40%', 'Mustangs players making cards for a service project') + '</div><div class="frame frame--red">' + pic('img/photos/service-bags.webp', '4/5', '50% 40%', 'Mustangs players packing gift bags') + '</div></div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('What we teach', 'Values') + '<div class="vals">' + F.values.map(function (v) { return '<div><h3>' + v[0] + '</h3><p>' + esc(v[1]) + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap">' + sh('Our team', 'Foundation board') + '<div class="brd">' + F.board.map(function (b) { return '<div>' + staffPhoto(b) + '<b>' + esc(b.name) + '</b><span>' + esc(b.role) + '</span></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--stone"><div class="wrap">' + sh('Service and fundraising', 'Events') + '<div class="fev">' + F.events.map(function (e) { return '<div><b>' + esc(e[0]) + '</b><em>' + e[1] + '</em><span>' + esc(e[2]) + '</span></div>'; }).join('') + '</div><p class="fine">Events as listed on the foundation site. New dates post here.</p></div></section>' +
      '<section class="band"><div class="wrap two"><div><p class="kick kick--light">Join us</p><h2>Give today so every kid has a chance to swing</h2><p>Each year, the Mustangs have awarded the equivalent of $22,000 to $40,000 in scholarships.</p><div class="row">' + ext(F.donate, 'Donate now', 'btn btn--white') + '<a class="btn btn--line" href="mailto:' + F.email + '">Email the foundation</a></div></div><dl class="facts facts--dark"><div><dt>Email</dt><dd>' + F.email + '</dd></div><div><dt>Address</dt><dd>' + C.office + '</dd></div><div><dt>Phone</dt><dd>' + C.phone + '</dd></div></dl></div></section>';
  };

  P.photos = function () {
    return pageHead('Mustang Nation', 'Photos', 'Tap any photo to see it full size.') +
      '<section class="sec"><div class="wrap"><div class="phg">' + D.photos.map(function (p) { return '<button class="phg__i" data-lb="' + p.src + '" data-cap="' + esc(p.cap) + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.cap) + '" loading="lazy"><span>' + esc(p.cap) + '</span></button>'; }).join('') + '</div>' +
      '<p class="fine">Every photo here comes from the club\'s own site, the foundation site or the club\'s Facebook page. More on ' + ext(C.facebook, 'Facebook') + ' and ' + ext(C.instagram, 'Instagram') + '.</p></div></section>';
  };

  P.news = function () {
    return pageHead('From the club', 'News', 'Posts from the Mustangs, in the club\'s own words.') +
      '<section class="sec"><div class="wrap narrow">' + D.news.map(function (n) { return '<article class="nw" id="' + n.id + '">' + (n.photo ? '<button class="nw__pic" data-lb="' + n.photo + '" data-cap="' + esc(n.title) + '">' + pic(n.photo, '3/2', n.pos, '') + '</button>' : '') + '<p class="nw__d">' + esc(n.when) + ' <span>' + esc(n.src) + '</span></p><h2>' + esc(n.title) + '</h2>' + n.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (n.link ? '<a class="more" href="' + n.link[0] + '">' + n.link[1] + '</a>' : '') + '</article>'; }).join('') + '</div></section>';
  };

  P.contact = function () {
    return pageHead('Get in touch', 'Contact', 'The fastest way to reach the Mustangs is a text to Trent.') +
      '<section class="sec"><div class="wrap two two--top"><div>' + contactCard() + '<dl class="facts facts--one"><div><dt>Mustang Clubhouse</dt><dd>' + C.clubhouse + '<br>' + ext(C.clubhouseMap, 'Directions') + '</dd></div><div><dt>Listed address</dt><dd>' + C.office + '</dd></div><div><dt>Foundation</dt><dd><a href="mailto:' + F.email + '">' + F.email + '</a></dd></div><div><dt>Follow</dt><dd class="soc">' + ext(C.facebook, 'Facebook') + ext(C.instagram, 'Instagram') + ext(C.x, 'X') + ext(C.tiktok, 'TikTok') + ext(C.youtube, 'YouTube') + '</dd></div><div><dt>Gear</dt><dd>' + ext(C.shop, 'Team shop') + '</dd></div></dl></div>' +
      '<div><h2>Send a message</h2>' + seam() + '<p>Tryouts, instruction, winter clinics, sponsoring a team or the foundation: pick a topic and the right person gets it.</p><form class="frm" data-sample="Thanks. On the live site this message would go to the club."><div class="frm__g">' + field('c_first', 'First name', 'text', 1) + field('c_last', 'Last name', 'text', 1) + field('c_email', 'Email', 'email', 1) + field('c_phone', 'Cell', 'tel') + '</div>' + select('c_int', 'I\'m interested in', ['A tryout', 'Instruction or lessons', 'Winter clinics', 'The foundation', 'Sponsoring', 'Something else'], 1) + '<div class="fld"><label for="c_msg">How can we help?</label><textarea id="c_msg" rows="5"></textarea></div><button class="btn" type="submit">Send message</button></form></div></div></section>';
  };

  /* ---------- render + behavior ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close">Close</button><button class="lb__n lb__n--p" id="lbP" aria-label="Previous photo">&lsaquo;</button><figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure><button class="lb__n lb__n--n" id="lbN" aria-label="Next photo">&rsaquo;</button></div>';

  var sheet = document.getElementById('sheet'), menuBtn = document.getElementById('menuBtn');
  function menu(open) { sheet.hidden = !open; menuBtn.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; }
  menuBtn.addEventListener('click', function () { menu(true); });
  document.getElementById('menuClose').addEventListener('click', function () { menu(false); });

  /* sample forms: nothing is sent anywhere */
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.matches('form.frm')) return; e.preventDefault();
    var box = document.createElement('div'); box.className = 'sent' + (f.classList.contains('frm--dark') ? ' sent--dark' : ''); box.setAttribute('role', 'status');
    box.innerHTML = '<b>' + esc(f.getAttribute('data-sample')) + '</b><span>This is a sample site, so nothing was sent or saved.</span>';
    f.parentNode.replaceChild(box, f); box.scrollIntoView({ block: 'center' });
  });

  /* my list stars */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault();
    var id = b.getAttribute('data-star'), l = shortlist(), i = l.indexOf(id);
    if (i > -1) l.splice(i, 1); else l.push(id); sset('mustangs_list', l);
    [].forEach.call(document.querySelectorAll('[data-star="' + id + '"]'), function (s) { s.classList.toggle('on', i < 0); s.setAttribute('aria-pressed', i < 0); s.setAttribute('aria-label', (i < 0 ? 'Remove from' : 'Add to') + ' my list'); });
    if (page === 'players' && document.getElementById('fs').checked) boardRender();
  });

  /* lightbox */
  var lb = document.getElementById('lb'), lbItems = [], lbAt = 0;
  function lbShow(i) { lbAt = (i + lbItems.length) % lbItems.length; var it = lbItems[lbAt]; document.getElementById('lbImg').src = it.getAttribute('data-lb'); document.getElementById('lbImg').alt = it.getAttribute('data-cap') || ''; document.getElementById('lbCap').textContent = it.getAttribute('data-cap') || ''; }
  function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]'); if (!b) return;
    lbItems = [].slice.call(document.querySelectorAll('[data-lb]')); lb.hidden = false; document.documentElement.style.overflow = 'hidden';
    lb.classList.toggle('lb--one', lbItems.length < 2); lbShow(lbItems.indexOf(b));
  });
  document.getElementById('lbX').addEventListener('click', lbClose);
  document.getElementById('lbP').addEventListener('click', function () { lbShow(lbAt - 1); });
  document.getElementById('lbN').addEventListener('click', function () { lbShow(lbAt + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) lbClose(); if (!sheet.hidden) menu(false); } if (!lb.hidden && e.key === 'ArrowRight') lbShow(lbAt + 1); if (!lb.hidden && e.key === 'ArrowLeft') lbShow(lbAt - 1); });

  if (page === 'players') {
    if (q.get('t') && team(q.get('t'))) document.getElementById('ft').value = q.get('t');
    ['fq', 'ft', 'fg', 'fs'].forEach(function (id) { document.getElementById(id).addEventListener('input', boardRender); });
    boardRender();
  }
  if (page === 'schedule') { document.getElementById('st').addEventListener('change', schedRender); schedRender(); }
  if (page === 'player') {
    document.getElementById('share').addEventListener('click', function () {
      var b = this, done = function () { b.textContent = 'Link copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done, done); else done();
    });
  }
  if (location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
})();

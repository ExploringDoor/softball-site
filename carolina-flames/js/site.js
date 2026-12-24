/* Carolina Flames Fast Pitch sample site: renders every page from js/data.js. No build step, nothing is sent anywhere. */
(function () {
  var D = window.FLAMES, AL = window.FLAMES_ALUMNI || [], DIM = window.FLAMES_DIMS || {}, C = D.club;
  var app = document.getElementById('app'), page = document.body.getAttribute('data-page'), Q = new URLSearchParams(location.search);
  var mem = {};
  function sget(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : mem[k]; } catch (e) { return mem[k]; } }
  function sset(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tel(p) { return 'tel:' + p.replace(/[^0-9]/g, ''); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function ph(k) { return 'img/photos/' + k + '.webp'; }
  function ratio(k, fallback) { var d = DIM[k]; return d ? d[0] + '/' + d[1] : (fallback || '4/3'); }
  function pic(src, r, pos, alt, cls, lb) {
    return '<span class="pic ' + (cls || '') + '" style="aspect-ratio:' + r + '"' + (lb ? ' data-lb="' + src + '" data-cap="' + esc(lb === true ? '' : lb) + '" tabindex="0" role="button" aria-label="Open photo"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></span>';
  }
  function seam() { return '<div class="seam" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }

  /* every high school age player the club lists, as one flat list */
  var PLAYERS = [];
  D.teams.forEach(function (t) {
    if (!t.roster || t.age < 14) return;
    t.roster.forEach(function (r) { PLAYERS.push({ id: slug(r[1]), num: r[0], name: r[1], grad: r[2], pos: r[3], town: r[4], school: r[5], img: r[6] || '', commit: r[7] || '', team: t.id }); });
  });
  var SP = D.samplePlayer;
  function player(id) { return id === 'sample' ? SP : PLAYERS.filter(function (p) { return p.id === id; })[0]; }
  function shortlist() { return sget('flames_list') || []; }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['camps.html', 'Clinics'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos']];
  var MORE = [['news.html', 'News'], ['register.html', 'Player forms'], ['scholarship.html', 'Faith Coleman Scholarship'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']];
  var CUR = { home: 'index.html', team: 'teams.html', player: 'players.html' }[page] || page + '.html';

  function header() {
    return '<div class="topline"><span>' + C.tag + '</span><span>Est. 1997 · Kenly and Shallotte, NC</span></div>' +
      '<header class="hdr"><a class="hdr__logo" href="index.html" aria-label="Carolina Flames home"><img src="img/logo.png" alt="Carolina Flames" width="900" height="487"></a>' +
      '<nav class="hdr__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (CUR === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--red hdr__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hdr__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><i></i><i></i><i></i><em>Menu</em></button></header>' +
      '<div class="sheet" id="sheet" hidden><nav aria-label="All pages">' + [['index.html', 'Home']].concat(NAV, [['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '"' + (CUR === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="sheet__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div>';
  }
  function footer() {
    return '<footer class="ftr"><div class="ftr__in"><img class="ftr__logo" src="img/logo-dark.png" alt="Carolina Flames" width="750" height="225">' +
      '<nav class="ftr__nav" aria-label="Footer">' + NAV.concat([['tryouts.html', 'Tryouts']], MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ftr__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a> · <a href="mailto:' + C.email + '">' + C.email + '</a> · <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.x + '" target="_blank" rel="noopener">X</a></p>' +
      '<p class="ftr__fine">Sample site built for Carolina Flames Fast Pitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function pageHead(kicker, title, sub, img, pos) {
    return '<section class="ph' + (img ? ' ph--img' : '') + '">' + (img ? '<img class="ph__bg" src="' + ph(img) + '" alt=""' + (pos ? ' style="object-position:' + pos + '"' : '') + '>' : '') +
      '<div class="ph__in">' + eyebrow(kicker) + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>' + seam();
  }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function field(id, label, type, req, opt) { return '<div class="fld"><label for="' + id + '">' + label + (req ? '' : ' <small>optional</small>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + (opt || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '><option value="">Choose</option>' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + ' <small>optional</small></label><textarea id="' + id + '" name="' + id + '" rows="3"></textarea></div>'; }
  function formNote() { return '<p class="fine form__note">Sample form. Nothing is sent or saved.</p>'; }
  function teamNames() { return D.teams.map(function (t) { return t.name + ' (' + t.base + ')'; }); }

  function face(img, name, dir, cls) {
    return img ? '<span class="face ' + (cls || '') + '"><img src="img/' + dir + '/' + img + '.webp" alt="' + esc(name) + '" loading="lazy"></span>' : '<span class="face face--init ' + (cls || '') + '" aria-hidden="true">' + esc(initials(name)) + '</span>';
  }
  function teamCard(t) {
    var n = t.roster ? t.roster.length + ' players listed' : '';
    return '<a class="tcard" href="team.html?t=' + t.id + '"><span class="tcard__age">' + t.name.split(' ')[0] + '</span><span class="tcard__b"><b>' + t.name.split(' ').slice(1).join(' ') + '</b><i>' + esc(t.base) + '</i><em>Coach ' + esc(t.coach) + '</em>' + (n ? '<small>' + n + '</small>' : '') + '</span><span class="tcard__go" aria-hidden="true">›</span></a>';
  }
  function commitCard(c) {
    var inner = face(c.img, c.name, 'players', 'face--sq') + '<span class="ccard__b"><small>Class of ' + c.grad + ' · ' + esc(c.team) + '</small><b>' + esc(c.name) + '</b><span class="ccard__to">Committed to</span><strong>' + esc(c.college) + '</strong></span>';
    return c.player ? '<a class="ccard" href="player.html?p=' + c.player + '">' + inner + '</a>' : '<div class="ccard">' + inner + '</div>';
  }
  function starBtn(p) { var on = shortlist().indexOf(p.id) > -1; return '<button class="star' + (on ? ' on' : '') + '" data-star="' + p.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + esc(p.name) + (on ? ' from' : ' to') + ' my list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/></svg></button>'; }
  function ptile(p) {
    var t = team(p.team);
    return '<div class="ptile" data-grad="' + p.grad + '" data-team="' + p.team + '" data-commit="' + (p.commit ? 1 : 0) + '" data-s="' + esc((p.name + ' ' + p.pos + ' ' + p.school + ' ' + p.town).toLowerCase()) + '">' +
      '<a class="ptile__a" href="player.html?p=' + p.id + '">' + face(p.img, p.name, 'players', 'face--sq') + '<span class="ptile__b"><small>' + (p.num ? '#' + p.num + ' · ' : '') + (p.id === 'sample' ? 'Sample' : t.name) + '</small><b>' + esc(p.name) + '</b><i>' + p.grad + ' · ' + esc(p.pos) + '</i><em>' + esc(p.school) + '</em>' + (p.commit ? '<span class="tagc">' + esc(p.commit) + '</span>' : '') + '</span></a>' + starBtn(p) + '</div>';
  }
  function evRow(e) { var t = team(e.team); return '<li class="ev" data-team="' + e.team + '"><span class="ev__d">' + e.date + '</span><span class="ev__b"><b>' + esc(e.name) + '</b><i>' + esc(e.where) + '</i></span><span class="ev__t">' + t.name + '</span></li>'; }
  function tryCta() {
    return '<section class="cta"><div class="wrap cta__in"><div><p class="eyebrow">Tryouts</p><h2>Want to be the next Carolina Flame?</h2><p>Complete a tryout registration and one of our coaches will reach out to schedule a tryout opportunity.</p></div><div class="cta__btns"><a class="btn btn--white" href="tryouts.html">Register for a tryout</a><a class="btn btn--line" href="contact.html">Bring your team to the Flames</a></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var feats = D.titles.filter(function (t) { return ['p79', 'p46', 'p20', 'p89', 'p220', 'p203'].indexOf(t.img) > -1; });
    return '<section class="hero"><div class="hero__pic"><img src="' + ph('p233') + '" alt="A Carolina Flames pitcher in her windup" fetchpriority="high"></div>' +
      '<div class="hero__txt"><p class="eyebrow">Girls fast pitch softball · Since 1997</p><h1>Be seen.<br>Get recruited.<br><span>Be a Flame.</span></h1><p class="hero__sub">Teams from 8U to 18U across eastern North Carolina, with one goal for every player: a place on a college roster.</p><div class="hero__btns"><a class="btn btn--red" href="tryouts.html">Register for a tryout</a><a class="btn btn--ghost" href="players.html">College coaches: see our players</a></div></div></section>' +
      '<section class="nums"><div class="wrap nums__in">' + D.numbers.map(function (n) { return '<div class="num"><b>' + n.n + '</b><span>' + n.l + '</span><p>' + n.d + '</p></div>'; }).join('') + '</div></section>' + seam() +
      sec('', '<div class="hd"><div>' + eyebrow('Newest commitments') + '<h2>Where Flames are headed</h2></div><a class="more" href="commits.html">All commits and alumni</a></div><div class="crow">' + D.commits.slice(0, 6).map(commitCard).join('') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('Who we are') + '<h2>Nearly 30 years of getting players to college</h2><p>' + esc(C.about) + '</p><p>' + esc(C.levels) + '</p><a class="btn btn--red" href="commits.html">See the alumni list</a></div><div class="stack2">' + pic(ph('p5'), '4/3', '50% 40%', 'Carolina Flames team in black and red') + '<ul class="vals">' + C.values.map(function (v) { return '<li><b>' + v[0] + '</b>' + v.slice(1) + '</li>'; }).join('') + '</ul></div></div>') +
      sec('', '<div class="hd"><div>' + eyebrow('8U to 18U') + '<h2>Find your team</h2></div><a class="more" href="teams.html">All teams and rosters</a></div><div class="tmini">' + D.teams.map(function (t) { return '<a href="team.html?t=' + t.id + '"><b>' + t.name + '</b><i>' + esc(t.base) + '</i></a>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('On the field') + '<h2>Banners the Flames brought home</h2></div><a class="more" href="news.html">Results and news</a></div><div class="wall">' + feats.map(function (t) { return '<figure class="wall__i">' + pic(ph(t.img), '4/3', '50% 50%', t.t, '', t.t + ', ' + t.when) + '<figcaption><b>' + t.t + '</b><span>' + (t.who ? t.who + ' · ' : '') + t.when + '</span></figcaption></figure>'; }).join('') + '</div><p class="fine">Photos and results from the club\'s Facebook page.</p>') +
      sec('', '<div class="split split--rev"><div>' + pic(ph('p236'), '3/2', '60% 50%', 'A Carolina Flames runner slides into the bag') + '</div><div>' + eyebrow('For college coaches') + '<h2>Every showcase player has her own page</h2><p>Grad year, positions, high school, hometown, her team schedule and her coach\'s direct line, all in one link a player can send to any recruiter. Save the players you like to a list on your phone.</p><div class="btnrow"><a class="btn btn--dark" href="players.html">Open the player board</a><a class="btn btn--out" href="player.html?p=sample">See a full sample profile</a></div></div></div>') +
      sec('sec--bone sec--tight', eyebrow('Thank you to our sponsors') + '<div class="sprow">' + D.sponsors.slice(0, 8).map(function (s, i) { return '<span class="sp"><img src="img/sponsors/s' + ('0' + i).slice(-2) + '.webp" alt="' + esc(s) + '" loading="lazy"></span>'; }).join('') + '</div><a class="more" href="sponsors.html">All sponsors and supporters</a>') +
      tryCta();
  };

  P.teams = function () {
    function grp(title, sub, list) { return '<div class="hd hd--sm"><div><h2>' + title + '</h2><p>' + sub + '</p></div></div><div class="tgrid">' + list.map(teamCard).join('') + '</div>'; }
    return pageHead('8U to 18U', 'Teams', 'Showcase teams built around college recruiting, and developmental teams that feed them.', 'p9', '50% 45%') +
      sec('', grp('Showcase', '16U and 18U teams playing regional and national exposure events.', D.teams.filter(function (t) { return t.age >= 16; })) +
        grp('Developmental', '8U to 12U teams built on skill development in a highly competitive environment.', D.teams.filter(function (t) { return t.age < 16; })) +
        '<p class="fine">Teams, coaches and home bases are the ones listed on the club\'s team pages and tryout contact list.</p>') + tryCta();
  };

  P.team = function () {
    var t = team(Q.get('t')) || D.teams[0], hs = t.age >= 14, evs = D.events.filter(function (e) { return e.team === t.id; });
    var roster;
    if (!t.roster) roster = '<div class="empty"><b>Roster not posted yet</b><p>The ' + t.season + ' roster goes here as soon as Coach ' + esc(t.coach.split(' ').pop()) + ' adds it: one line per player, from a phone.</p></div>';
    else if (hs) roster = '<div class="pgrid">' + PLAYERS.filter(function (p) { return p.team === t.id; }).map(ptile).join('') + '</div>';
    else roster = '<ul class="rlist">' + t.roster.map(function (r) { return '<li><span class="rlist__n">' + (r[0] || '') + '</span><b>' + esc(r[1]) + '</b><i>' + (r[2] ? 'Born ' + r[2] : '') + (r[3] ? (r[2] ? ' · ' : '') + r[3] : '') + '</i></li>'; }).join('') + '</ul>';
    return '<section class="ph ph--team"><div class="ph__in"><p class="crumbs"><a href="teams.html">Teams</a> / ' + t.name + '</p>' + eyebrow(t.tier + ' · ' + esc(t.base)) + '<h1>Carolina Flames<br>' + t.name + '</h1><p class="ph__sub">Head coach ' + esc(t.coach) + '</p></div></section>' + seam() +
      sec('', '<div class="split split--top"><div><h2>About the team</h2><p>' + esc(t.blurb) + '</p>' + (t.id === 'summerlin' ? '<div class="mini">' + D.summerlin.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div><p class="fine">Numbers from the club\'s Facebook posts, November 2025.</p>' : '') +
        '<div class="coachbox"><span class="face face--init" aria-hidden="true">' + initials(t.coach) + '</span><div><small>' + (t.manager ? 'Head coach' : 'Head coach and team contact') + '</small><b>' + esc(t.coach) + '</b><a href="' + tel(t.phone) + '">' + t.phone + '</a><a href="mailto:' + t.email + '">' + t.email + '</a>' + (t.manager ? '<small class="coachbox__m">Team manager: ' + esc(t.manager) + '</small>' : '') + '</div></div></div>' +
        '<div>' + (t.photo ? pic(ph(t.photo), ratio(t.photo), '', 'Carolina Flames ' + t.name, '', t.photoCap) + '<p class="cap">' + esc(t.photoCap) + '</p>' : '<div class="noshot"><img src="img/logo.png" alt=""><p>Team photo goes here</p></div>') + '</div></div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow(t.season) + '<h2>Roster</h2></div>' + (hs && t.roster ? '<a class="more" href="players.html">Player board</a>' : '') + '</div>' + roster + (t.roster ? '<p class="fine">Roster as posted on the club\'s ' + t.name + ' page.' + (hs ? ' Tap a player for her recruiting page.' : '') + '</p>' : '')) +
      sec('', '<div class="hd"><div>' + eyebrow('Schedule') + '<h2>' + (evs.length ? 'Events' : 'Schedule coming soon') + '</h2></div><a class="more" href="schedule.html">Club schedule</a></div>' + (evs.length ? '<ul class="evs">' + evs.map(evRow).join('') + '</ul><p class="fine">' + (t.id === 'elite' ? 'The fall 2026 schedule printed on the club\'s 18U Elite page.' : 'From the club\'s Facebook posts.') + '</p>' : '<div class="empty"><b>Coming soon</b><p>The club\'s page for this team says the schedule is coming soon. When it posts, every date shows here and on the club schedule.</p></div>')) + tryCta();
  };

  P.players = function () {
    var grads = PLAYERS.map(function (p) { return p.grad; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    return pageHead('For college coaches', 'Player board', 'Every showcase player the club lists, with her own recruiting page. Filter by class, tap the star to build your list.', 'p157', '50% 40%') +
      sec('', '<div class="filters"><div class="seg" id="fGrad" role="group" aria-label="Class"><button class="on" data-v="">All</button>' + grads.map(function (g) { return '<button data-v="' + g + '">' + g + '</button>'; }).join('') + '</div>' +
        '<div class="frow"><input id="fQ" type="search" placeholder="Search name, position, school" aria-label="Search players"><select id="fTeam" aria-label="Team"><option value="">All teams</option><option value="elite">18U Elite</option><option value="lisi">16U Lisi</option></select><label class="chk"><input type="checkbox" id="fUn"> <span>Uncommitted only</span></label><label class="chk"><input type="checkbox" id="fMine"> <span>My list (<b id="nMine">0</b>)</span></label></div></div>' +
        '<p class="fine" id="pCount"></p><div class="pgrid" id="pGrid">' + PLAYERS.map(ptile).join('') + '</div><p class="fine">Names, numbers, classes, positions, schools and photos are as posted on the club\'s 18U Elite and 16U Lisi roster pages.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('What a full profile looks like') + '<h2>Measurables, stats, schedule and her coach\'s number</h2><p>Each player\'s family can fill in her measurables, season stats, academics and a skills video link from a phone. Here is one finished page so you can see it. ' + smp('Sample: the player is made up') + '</p><a class="btn btn--red" href="player.html?p=sample">Open the sample profile</a></div><div><a class="spcard" href="player.html?p=sample"><span class="face face--init face--sq">SP</span><span><small>Sample · Class of 2028</small><b>Sample Player</b><i>SS/2B · L/R · 5 ft 6</i></span></a></div></div>') +
      sec('sec--bone', eyebrow('For Flames families') + '<h2>The recruiting timeline</h2><div class="steps"><div><b>Freshman year</b><p>You are a prospective student athlete from day one of ninth grade. Start emailing college coaches, take unofficial visits and attend camps at schools you like.</p></div><div><b>Junior year</b><p>Take the ACT or SAT, register with the NCAA Eligibility Center and send your scores. Division I coaches can contact you from September 1 of junior year.</p></div><div><b>Senior year</b><p>Early signing begins the second Wednesday in November. Finish the amateurism questionnaire and have your final transcript sent.</p></div></div><p class="links"><a href="https://web3.ncaa.org/ecwr3/" target="_blank" rel="noopener">NCAA Eligibility Center</a><a href="https://play.mynaia.org/" target="_blank" rel="noopener">NAIA Eligibility Center</a><a href="https://www.njcaa.org/member_colleges/college-directory" target="_blank" rel="noopener">NJCAA member colleges</a></p><p class="fine">Summarised from the club\'s College Recruitment Information page. Always confirm dates with the NCAA.</p>');
  };

  P.player = function () {
    var p = player(Q.get('p')) || PLAYERS[0], isS = p.id === 'sample', t = team(p.team), evs = D.events.filter(function (e) { return e.team === p.team; });
    function slot(title, lines) { return '<div class="card card--slot"><h3>' + title + '</h3><ul class="slots">' + lines.map(function (l) { return '<li><span>' + l + '</span><i>Not posted yet</i></li>'; }).join('') + '</ul></div>'; }
    var facts = [['Class', p.grad], ['Position', p.pos]].concat(isS ? [['Bats / Throws', p.bt], ['Height', p.ht]] : [], [['High school', p.school], ['Hometown', p.town], ['Travel team', 'Carolina Flames ' + t.name]]);
    var main;
    if (isS) {
      main = '<div class="card"><h3>Measurables ' + smp() + '</h3><div class="meas">' + p.measurables.filter(function (m) { return m[1] !== 'n/a'; }).map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="card"><h3>Season stats ' + smp() + '</h3><div class="tblw"><table class="tbl"><thead><tr><th>Season</th><th>G</th><th>AB</th><th>H</th><th>2B</th><th>3B</th><th>HR</th><th>RBI</th><th>SB</th><th>AVG</th><th>OBP</th></tr></thead><tbody>' + p.stats.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th>' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>' +
        '<div class="card"><h3>Skills video ' + smp() + '</h3><div class="vid"><span class="vid__play" aria-hidden="true"></span><div><b>Skills video link</b><p>A player pastes her YouTube or Hudl link here. It opens in a new tab; nothing plays on its own.</p></div></div></div>' +
        '<div class="two"><div class="card"><h3>Academics ' + smp() + '</h3><ul class="kv"><li><span>GPA</span><b>' + p.gpa + '</b></li><li><span>Intended major</span><b>' + p.major + '</b></li></ul></div><div class="card"><h3>Honors ' + smp() + '</h3><ul class="ticks">' + p.honors.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div></div>' +
        '<div class="card"><h3>Coach\'s note ' + smp() + '</h3><p>' + p.note + '</p></div>' +
        '<div class="card"><h3>Where to see her play ' + smp() + '</h3><ul class="evs evs--in">' + p.schedule.map(function (e) { return '<li class="ev"><span class="ev__d">' + e[0] + '</span><span class="ev__b"><b>' + e[1] + '</b><i>' + e[2] + '</i></span></li>'; }).join('') + '</ul></div>';
    } else {
      main = slot('Measurables', ['Home to first', 'Overhand velocity', 'Exit velocity', p.pos.indexOf('C') === 0 ? 'Pop time' : '20 yard dash']) +
        '<div class="card card--slot"><h3>Season stats</h3><div class="tblw"><table class="tbl tbl--empty"><thead><tr><th>Season</th><th>G</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>SB</th><th>AVG</th></tr></thead><tbody><tr><th>Not posted yet</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table></div></div>' +
        slot('Video and academics', ['Skills video link', 'GPA', 'Intended major']) +
        '<div class="card"><h3>Where to see her play</h3>' + (evs.length ? '<ul class="evs evs--in">' + evs.map(function (e) { return '<li class="ev"><span class="ev__d">' + e.date + '</span><span class="ev__b"><b>' + esc(e.name) + '</b><i>' + esc(e.where) + '</i></span></li>'; }).join('') + '</ul><p class="fine">The fall 2026 schedule printed on the club\'s 18U Elite page.</p>' : '<p>The club\'s ' + t.name + ' page says the schedule is coming soon.</p>') + '</div>' +
        '<p class="fine">Only what the club already publishes is shown: name, number, class, position, hometown and school. The open slots are filled in by the player\'s family. <a href="player.html?p=sample">See a finished sample profile.</a></p>';
    }
    return (isS ? '<div class="smpbar"><b>Sample Player.</b> This person and every number on this page are made up to show what a finished recruiting page looks like.</div>' : '') +
      '<section class="pp"><div class="wrap pp__in"><div class="pp__pic">' + face(p.img, p.name, 'players', 'face--sq face--xl') + '</div><div class="pp__b"><p class="crumbs"><a href="players.html">Players</a> / <a href="team.html?t=' + t.id + '">' + t.name + '</a></p>' +
      '<p class="pp__num">' + (p.num ? '#' + p.num : '') + '</p><h1>' + esc(p.name) + '</h1><p class="pp__meta">Class of ' + p.grad + ' · ' + esc(p.pos) + (isS ? ' · ' + p.bt : '') + '</p>' +
      (p.commit ? '<p class="pp__commit"><span>Committed</span>' + esc(p.commit) + '</p>' : '<p class="pp__open">Uncommitted</p>') +
      '<div class="pp__btns">' + starBtn(p) + '<span class="pp__starl">Save to my list</span><button class="btn btn--ghost" id="shareBtn">Copy link</button></div></div></div></section>' + seam() +
      sec('', '<div class="pcols"><aside><div class="card"><h3>Profile</h3><ul class="kv">' + facts.map(function (f) { return '<li><span>' + f[0] + '</span><b>' + esc(f[1]) + '</b></li>'; }).join('') + '</ul></div>' +
        '<div class="card card--coach"><h3>Talk to her coach</h3><b>' + esc(t.coach) + '</b><span>Head coach, ' + t.name + '</span><a class="btn btn--red" href="' + tel(t.phone) + '">Call ' + t.phone + '</a><a class="btn btn--out" href="mailto:' + t.email + '?subject=' + encodeURIComponent(p.name + ', class of ' + p.grad) + '">Email coach</a><p class="fine">' + (isS ? 'Real coach contact, sample player.' : 'Coach contact as listed on the club site.') + '</p></div></aside><div class="pmain">' + main + '</div></div>');
  };

  P.commits = function () {
    var withH = AL.filter(function (a) { return a[3].length; }).length;
    return pageHead('Since 1997', 'Commits and alumni', 'Over 160 Carolina Flames have gone on to play college softball. A 100% college commitment rate for graduating Showcase seniors since 2010.', 'p281', '50% 55%') +
      sec('', '<div class="hd"><div>' + eyebrow('Classes of 2026 and 2027') + '<h2>Committed</h2></div></div><div class="crow crow--wrap">' + D.commits.map(commitCard).join('') + '</div><p class="fine">Verbal commitments announced on the club\'s home page and Facebook page.</p>') +
      sec('sec--ink', '<div class="hd"><div>' + eyebrow('Playing now') + '<h2>Flames currently in college</h2></div></div><div class="agrid">' + D.inCollege.map(function (a) { return '<div class="acard"><span class="face face--round"><img src="img/alumni/' + a[0] + '.webp" alt="' + esc(a[1]) + '" loading="lazy"></span><b>' + esc(a[1]) + '</b><i>' + esc(a[3]) + '</i><small>Flames class of ' + a[2] + '</small>' + (a[4] ? '<em>' + esc(a[4]) + '</em>' : '') + '</div>'; }).join('') + '</div><p class="fine">Players, schools and photos from the club\'s Current College Players page.</p>') +
      sec('', '<div class="hd"><div>' + eyebrow('The all time list') + '<h2>Every Flame who played in college</h2><p>' + AL.length + ' names on the club\'s list, ' + withH + ' with college honors. Search a name, a school or an award.</p></div></div><input id="aQ" class="bigsearch" type="search" placeholder="Try: Wingate, All Conference, Batten" aria-label="Search alumni"><p class="fine" id="aCount"></p><ul class="alist" id="aList"></ul><button class="btn btn--out" id="aMore">Show all</button><p class="fine">The list as published on the club\'s alumni page. Years are the college seasons the club lists.</p>') + tryCta();
  };

  P.schedule = function () {
    return pageHead('2026', 'Schedule', 'Showcases and tournaments by team. Pick a team to see only its events.', 'p41', '50% 50%') +
      sec('', '<div class="seg seg--scroll" id="sTeam" role="group" aria-label="Team"><button class="on" data-v="">All teams</button><button data-v="elite">18U Elite</button><button data-v="love">18U Love</button><button data-v="wood">12U Wood</button></div><ul class="evs" id="evs">' + D.events.map(evRow).join('') + '</ul><p class="fine">18U Elite dates are the fall 2026 schedule printed on the club\'s team page. 18U Love and 12U Wood events are from the club\'s Facebook posts. The other team pages say their schedules are coming soon.</p>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('Spring 2027') + '<h2>What a posted schedule looks like ' + smp('Sample dates') + '</h2><p>A coach adds a date from a phone and every family sees it here, with directions and a calendar link.</p></div></div><ul class="evs">' + D.sampleEvents.map(function (e) { return '<li class="ev"><span class="ev__d">' + e.date + '</span><span class="ev__b"><b>' + e.name + '</b><i>' + e.where + ' · ' + e.time + '</i></span><span class="ev__t">Sample</span></li>'; }).join('') + '</ul>') + tryCta();
  };

  P.tryouts = function () {
    var L = D.lastTryout;
    return pageHead('Join the Flames', 'Tryouts', 'The Carolina Flames are always on the lookout for talented young ladies. Register below and one of our coaches will contact you to discuss tryout opportunities.', 'p112', '50% 60%') +
      sec('', '<div class="split split--top"><div><h2>How it works</h2><ol class="how"><li><b>Register online</b><span>Two minutes. Tell us her birth year, positions and the team you are interested in.</span></li><li><b>A coach calls you</b><span>The head coach for her age group reaches out to set up a tryout or a workout with the team.</span></li><li><b>Join the team</b><span>Once she accepts a spot, the parent and player agreement is completed online.</span></li></ol>' +
        '<h3 class="mt">Tryout contacts by team</h3><ul class="tcon">' + D.teams.map(function (t) { return '<li><b>' + t.name + '</b><i>' + esc(t.base) + '</i><span>' + esc(t.coach) + ' · <a href="' + tel(t.phone) + '">' + t.phone + '</a></span></li>'; }).join('') + '</ul></div>' +
        '<div><form class="form form--dark sample-form" id="tryForm"><h3>Tryout registration</h3><div class="two">' + field('t_first', 'Player first name', 'text', 1) + field('t_last', 'Player last name', 'text', 1) + '</div><div class="two">' + field('t_by', 'Birth year', 'number', 1, ' min="2005" max="2021" inputmode="numeric"') + field('t_grad', 'Graduation year', 'number', 0, ' inputmode="numeric"') + '</div>' + select('t_team', 'Team you are interested in', teamNames(), 1) + field('t_pos', 'Positions', 'text', 1) + field('t_cur', 'Current team', 'text', 0) + '<div class="two">' + field('t_par', 'Parent name', 'text', 1) + field('t_ph', 'Parent mobile', 'tel', 1) + '</div>' + field('t_em', 'Parent email', 'email', 1) + area('t_note', 'Anything the coach should know') + '<button class="btn btn--red" type="submit">Send my registration</button>' + formNote() + '</form></div></div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('Most recent') + '<h2>Last organizational tryout: ' + L.date + '</h2><p>' + C.field + ', ' + C.address + ' and Shallotte, NC. The next date posts here the day it is set.</p></div></div><div class="tblw"><table class="tbl"><thead><tr><th>Kenly</th><th>Team</th><th>Time</th></tr></thead><tbody>' + L.kenly.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + L.shallotte.map(function (s) { return '<tr><th>Shallotte</th><td>' + s + '</td><td>Time set by coach</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">The schedule the club posted for its August 8, 2026 tryouts. <a href="' + C.map + '" target="_blank" rel="noopener">Directions to the Kenly fields</a></p>');
  };

  P.register = function () {
    return pageHead('New players', 'Player forms', 'Once you have accepted a position on a team, complete the forms here. They go straight to your coach.') +
      sec('', '<div class="split split--top"><div><h2>What you will fill out</h2><ul class="ticks"><li>Carolina Flames participation waiver</li><li>Parent and player agreement for your team</li><li>Medical release</li></ul><p>On the club\'s current site there is a separate form link for every team. Here it is one form: pick the team and the right agreement loads, and the coach gets it by email the moment it is signed.</p><p class="fine">No card numbers are collected on this sample. Fees are set by each team and are not posted publicly, so none are shown.</p>' + pic(ph('p201'), '4/3', '50% 50%', 'Carolina Flames players arm in arm') + '</div>' +
        '<div><form class="form form--dark sample-form"><h3>Parent and player agreement</h3>' + select('r_team', 'Team', D.teams.map(function (t) { return t.name; }), 1) + '<div class="two">' + field('r_first', 'Player first name', 'text', 1) + field('r_last', 'Player last name', 'text', 1) + '</div><div class="two">' + field('r_dob', 'Date of birth', 'date', 1) + field('r_num', 'Jersey number wanted', 'text', 0) + '</div><div class="two">' + field('r_par', 'Parent or guardian', 'text', 1) + field('r_ph', 'Mobile', 'tel', 1) + '</div>' + field('r_em', 'Email', 'email', 1) + field('r_emg', 'Emergency contact and phone', 'text', 1) + area('r_med', 'Allergies or medical notes') + '<label class="chk"><input type="checkbox" required> <span>I have read and agree to the participation waiver and medical release.</span></label><label class="chk"><input type="checkbox" required> <span>I agree to the parent and player agreement for this team.</span></label>' + field('r_sig', 'Type your full name to sign', 'text', 1) + '<button class="btn btn--red" type="submit">Sign and send to my coach</button>' + formNote() + '</form></div></div>');
  };

  P.camps = function () {
    var K = D.clinic;
    return pageHead('Clinics and lessons', 'Softball Skills Clinic', 'Skilled instruction, drills and fun for players ages 7 to 13, run by Carolina Flames coaches.', 'p113', '50% 55%') +
      sec('', '<div class="split split--top"><div>' + eyebrow('The clinic') + '<h2>Three hours on the dirt with Flames coaches</h2><ul class="kv kv--big"><li><span>Ages 7 to 10</span><b>' + K.ages[0].time + '</b></li><li><span>Ages 11 to 13</span><b>' + K.ages[1].time + '</b></li><li><span>Where</span><b>' + K.town + '</b></li><li><span>Cost</span><b>$' + K.price + ' per player</b></li><li><span>Included</span><b>Clinic t-shirt</b></li></ul><p class="fine">Format, ages, times, town and price are from the club\'s last posted clinic, ' + K.last + '. The club also lists a camp and lesson waiver on its forms page.</p></div><div>' + pic(ph('p112'), '4/3', '50% 55%', 'Young players lined up on the infield with Carolina Flames coaches') + '</div></div>') +
      sec('sec--ink', '<div class="hd"><div>' + eyebrow('Sign up') + '<h2>Sign up in under a minute</h2><p>Pick her age, tap the sessions you want and see the total before you send it.</p></div></div>' +
        '<form class="form form--dark csu" id="clinicForm" novalidate><div class="csu__step"><b>1</b><span>Player\'s age group</span></div><div class="seg seg--pick" role="radiogroup" aria-label="Age group">' + K.ages.map(function (a, i) { return '<label><input type="radio" name="c_age" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + a.label + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>2</b><span>Tap the sessions you want</span></div><div class="copts">' + K.sessions.map(function (s) { return '<label class="copt"><input type="checkbox" name="c_pick" value="' + s.id + '"><span class="copt__tick" aria-hidden="true"></span><span class="copt__b"><b>' + s.name + '</b><span class="copt__w">' + s.date + (s.sampleDate ? ' ' + smp('Sample date') : '') + '</span><i class="copt__t" data-clinic="' + (s.id[0] === 'c' ? 1 : 0) + '"></i></span><span class="copt__p"><em>$' + s.price + '</em>' + (s.samplePrice ? smp('Sample price') : '<small>per player</small>') + '</span></label>'; }).join('') + '</div>' +
        '<div class="csu__step"><b>3</b><span>Player and parent</span></div><div class="two">' + field('c_player', 'Player name', 'text', 1) + field('c_parent', 'Parent name', 'text', 1) + '</div><div class="two">' + field('c_phone', 'Mobile', 'tel', 1) + field('c_email', 'Email', 'email', 1) + '</div>' + select('c_shirt', 'Clinic t-shirt size', ['Youth S', 'Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L']) + '<label class="chk"><input type="checkbox" id="c_waiver"> <span>I agree to the Carolina Flames camp and lesson participation waiver.</span></label>' +
        '<div class="csu__sum" aria-live="polite"><div id="csuList"><p class="fine">Tap a session above to add it.</p></div><div class="csu__tot"><span>Total</span><b id="csuTot">$0</b></div></div><p class="csu__err" id="csuErr" hidden></p><button class="btn btn--red" type="submit">Sign up</button>' + formNote() + '<p class="fine">On the live site parents can pay here or choose to pay at the field, and the club sees every sign up in one list.</p></form>', 'signup');
  };

  P.coaches = function () {
    return pageHead('Leadership', 'Coaches and staff', 'If you have interest in becoming part of one of the premier organizations in the Carolinas, contact one of our coaches below.', 'p279', '50% 40%') +
      sec('', '<div class="lead">' + D.staff.slice(0, 3).map(function (s) { return '<div class="lcard"><span class="face face--sq"><img src="img/coaches/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span><div class="lcard__b"><small>' + s.role + (s.team ? ' · ' + s.team : '') + '</small><b>' + esc(s.name) + '</b><a href="' + tel(s.phone) + '">' + s.phone + '</a><a href="mailto:' + s.email + '">' + s.email + '</a></div></div>'; }).join('') + '</div>' +
        '<div class="hd hd--sm"><div><h2>Head coaches</h2></div></div><div class="sgrid">' + D.staff.slice(3).map(function (s) { return '<div class="scard"><span class="face face--init" aria-hidden="true">' + initials(s.name) + '</span><div><small>' + s.team + '</small><b>' + esc(s.name) + '</b><a href="' + tel(s.phone) + '">' + s.phone + '</a><a href="mailto:' + s.email + '">' + s.email + '</a></div></div>'; }).join('') + '</div><p class="fine">Names, roles, phone numbers and emails as listed on the club\'s Coaching Staffs and Tryout Registration pages. Coach photos appear as soon as the club adds them.</p>') +
      sec('sec--ink', '<div class="split"><div>' + eyebrow('About the Flames') + '<h2>Established 1997</h2><p>' + esc(C.about) + '</p><p>Our Showcase programs have a dedicated focus on the recruitment process, with a personal approach to helping each player find the right fit for her.</p><ul class="chips">' + C.sanctions.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="fine">Partnerships and sanctions shown on the club site.</p></div><div>' + pic(ph('bw1'), ratio('bw1'), '', 'Carolina Flames players in a huddle', '', true) + '</div></div>') +
      sec('', '<div class="split split--rev"><div>' + pic(ph('p125'), '4/3', '50% 60%', 'Two Carolina Flames teams together') + '</div><div>' + eyebrow('Grow with us') + '<h2>Bring your team to the Flames</h2><p>When it is in the best interest of the organization and we can help a team by making it part of the Carolina Flames family, we proudly welcome a new team under the Flames umbrella, through either a new team start up or a current team merger.</p><a class="btn btn--dark" href="contact.html#newteam">New team request</a></div></div>') + tryCta();
  };

  P.scholarship = function () {
    var S = D.scholarship;
    return pageHead('In her memory', 'Faith Coleman Memorial Scholarship', 'Carolina Flames class of 2020.') +
      sec('', '<div class="split split--top"><div class="faith">' + pic(ph('faith'), ratio('faith'), '', 'Faith Coleman', 'pic--sm') + '</div><div>' + S.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<div class="callout"><b>The scholarship</b><p>' + esc(S.terms) + '</p></div></div></div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('Recipients') + '<h2>Scholarship winners</h2></div></div><div class="wins">' + S.winners.map(function (w) { return '<div class="win"><span class="win__y">' + w.year + '</span><div><b>' + esc(w.name) + '</b><p>' + esc(w.d) + '</p></div></div>'; }).join('') + '</div><div class="duo">' + pic(ph('schol2'), ratio('schol2'), '', 'Faith Coleman Memorial Scholarship presentation', '', true) + '</div><p class="fine">Text and photos from the club\'s Faith Coleman Memorial Scholarship page.</p>');
  };

  P.sponsors = function () {
    return pageHead('Thank you', 'Sponsors', 'Thank you to all of our sponsors. These businesses and families keep Flames on the field.') +
      sec('', '<div class="spgrid">' + D.sponsors.map(function (s, i) { return '<div class="sp sp--card"><img src="img/sponsors/s' + ('0' + i).slice(-2) + '.webp" alt="' + esc(s) + '" loading="lazy"><span>' + esc(s) + '</span></div>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('Families and friends') + '<h2>Supporters</h2></div></div><ul class="sup">' + D.supporters.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="fine">Logos and names as shown on the club\'s Carolina Flames Sponsors page.</p>') +
      sec('sec--ink', '<div class="split"><div><h2>Sponsor a Flames team</h2><p>Your logo on this page and on the team page of the players you support, seen by every family and college coach who visits.</p></div><div><form class="form form--dark sample-form"><div class="two">' + field('s_biz', 'Business or family name', 'text', 1) + field('s_ph', 'Phone', 'tel', 1) + '</div>' + select('s_team', 'Team to support', ['The whole organization'].concat(D.teams.map(function (t) { return t.name; }))) + '<button class="btn btn--red" type="submit">Ask about sponsoring</button>' + formNote() + '</form></div></div>');
  };

  P.photos = function () {
    return pageHead('#FLAMESON3', 'Photos', 'From the club\'s own Facebook page and website. Tap any photo to open it.') +
      sec('', '<div class="mason">' + D.gallery.map(function (g) { return pic(ph(g[0]), ratio(g[0]), '', g[1] || 'Carolina Flames softball', '', g[1] || true); }).join('') + '</div>');
  };

  P.news = function () {
    return pageHead('Results and commitments', 'News', 'From the club\'s Facebook page and home page.') +
      sec('', '<div class="ngrid">' + D.news.map(function (n) { return '<article class="ncard">' + (n.img ? '<span class="ncard__p"><img src="img/' + n.img + '.webp" alt="" loading="lazy"></span>' : '<span class="ncard__p ncard__p--logo"><img src="img/logo.png" alt=""></span>') + '<div class="ncard__b"><small>' + n.date + ' · ' + n.tag + '</small><h3>' + esc(n.title) + '</h3><p>' + esc(n.body) + '</p></div></article>'; }).join('') + '</div>') +
      sec('sec--bone', '<div class="hd"><div>' + eyebrow('The banner wall') + '<h2>Titles and finishes since March 2025</h2></div></div><div class="wall">' + D.titles.map(function (t) { return '<figure class="wall__i">' + pic(ph(t.img), '4/3', '50% 50%', t.t, '', t.t + ', ' + t.when) + '<figcaption><b>' + t.t + '</b><span>' + (t.who ? t.who + ' · ' : '') + t.when + '</span>' + (t.d ? '<p>' + t.d + '</p>' : '') + '</figcaption></figure>'; }).join('') + '</div><p class="fine">Each banner is read from the club\'s own photo. Teams are named only where the club\'s post names them.</p>');
  };

  P.contact = function () {
    return pageHead('Get in touch', 'Contact', 'Questions about a team, a tryout or the organization.') +
      sec('', '<div class="split split--top"><div><div class="card card--coach"><h3>' + esc(C.president) + '</h3><span>Organizational President</span><a class="btn btn--red" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--out" href="mailto:' + C.email + '">' + C.email + '</a></div><ul class="kv kv--big"><li><span>Tryout fields</span><b>' + C.field + '<br>' + C.address + '</b></li><li><span>Also in</span><b>Shallotte, Leland, Nashville, Smithfield, Clayton and Pilot Mountain, NC</b></li><li><span>Follow</span><b><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> · <a href="' + C.x + '" target="_blank" rel="noopener">X @carolinaflames1</a></b></li></ul><p><a class="more" href="' + C.map + '" target="_blank" rel="noopener">Directions to the Kenly fields</a></p><p><a class="more" href="coaches.html">Every coach\'s phone and email</a></p></div>' +
        '<div><form class="form form--dark sample-form"><h3>Send a message</h3><div class="two">' + field('m_name', 'Your name', 'text', 1) + field('m_ph', 'Mobile', 'tel', 0) + '</div>' + field('m_em', 'Email', 'email', 1) + select('m_about', 'About', ['A tryout', 'A specific team', 'College recruiting', 'Sponsoring', 'Something else'], 1) + area('m_msg', 'Message') + '<button class="btn btn--red" type="submit">Send</button>' + formNote() + '</form></div></div>') +
      sec('sec--ink', '<div class="split split--top"><div>' + eyebrow('New team request') + '<h2>Bring your team to the Flames</h2><p>Growth is a great thing, and the Carolina Flames look forward to new partnerships and the opportunities growth can provide. If you are interested in joining through a new team start up or a current team merger, send your information.</p><p>Once a prospective team contacts us, the Carolina Flames will reach out within 24 hours.</p></div><div><form class="form form--dark sample-form"><div class="seg seg--pick" role="radiogroup" aria-label="Team type"><label><input type="radio" name="n_type" checked><span>New team</span></label><label><input type="radio" name="n_type"><span>Established team</span></label></div><div class="two">' + field('n_name', 'Coach name', 'text', 1) + field('n_ph', 'Mobile', 'tel', 1) + '</div>' + field('n_em', 'Email', 'email', 1) + '<div class="two">' + select('n_age', 'Age group', ['8U', '10U', '12U', '14U', '16U', '18U'], 1) + field('n_town', 'Home base', 'text', 1) + '</div>' + area('n_msg', 'Tell us about your team') + '<button class="btn btn--red" type="submit">Send request</button>' + formNote() + '</form></div></div>', 'newteam');
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" id="lbX" aria-label="Close">Close</button><img id="lbImg" alt=""><p id="lbCap"></p></div><div class="toast" id="toast" hidden></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  function toast(t) { var el = document.getElementById('toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 2200); }

  /* sample forms: confirm on the page, send nothing */
  function done(f, msg) { f.innerHTML = '<div class="sent"><b>Thank you.</b><p>' + msg + '</p><p class="fine">This is a sample site, so nothing was sent or saved.</p></div>'; f.scrollIntoView({ block: 'center' }); }
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); done(f, 'On the live site this goes straight to the right coach.'); }); });

  /* lightbox */
  var lb = document.getElementById('lb');
  function lbOpen(el) { document.getElementById('lbImg').src = el.getAttribute('data-lb'); document.getElementById('lbCap').textContent = el.getAttribute('data-cap') || ''; lb.hidden = false; document.documentElement.classList.add('noscroll'); }
  function lbClose() { lb.hidden = true; document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-lb]'); if (p) { lbOpen(p); return; }
    if (e.target === lb || e.target.id === 'lbX') lbClose();
    var s = e.target.closest('[data-star]');
    if (s) { e.preventDefault(); var id = s.getAttribute('data-star'), l = shortlist(), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.push(id); sset('flames_list', l); s.classList.toggle('on', i === -1); s.setAttribute('aria-pressed', i === -1); toast(i === -1 ? 'Saved to your list' : 'Removed from your list'); if (window.__board) window.__board(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) lbClose(); if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-lb]')) lbOpen(e.target); });

  var share = document.getElementById('shareBtn');
  if (share) share.addEventListener('click', function () { try { navigator.clipboard.writeText(location.href).then(function () { toast('Link copied'); }, function () { toast('Copy the address bar link'); }); } catch (e) { toast('Copy the address bar link'); } });

  /* segmented buttons */
  function seg(id, fn) { var el = document.getElementById(id); if (!el) return; el.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; Array.prototype.forEach.call(el.children, function (c) { c.classList.toggle('on', c === b); }); fn(b.getAttribute('data-v')); }); }

  /* player board */
  var grid = document.getElementById('pGrid');
  if (grid) {
    var st = { grad: '' };
    window.__board = function () {
      var q = document.getElementById('fQ').value.trim().toLowerCase(), tm = document.getElementById('fTeam').value, un = document.getElementById('fUn').checked, mine = document.getElementById('fMine').checked, l = shortlist(), n = 0;
      Array.prototype.forEach.call(grid.children, function (el) {
        var id = el.querySelector('[data-star]').getAttribute('data-star');
        var ok = (!st.grad || el.getAttribute('data-grad') === st.grad) && (!tm || el.getAttribute('data-team') === tm) && (!un || el.getAttribute('data-commit') === '0') && (!mine || l.indexOf(id) > -1) && (!q || el.getAttribute('data-s').indexOf(q) > -1);
        el.hidden = !ok; if (ok) n++;
      });
      document.getElementById('nMine').textContent = l.length;
      document.getElementById('pCount').textContent = n + (n === 1 ? ' player' : ' players') + (mine && !l.length ? '. Tap a star to start your list.' : '');
    };
    seg('fGrad', function (v) { st.grad = v; window.__board(); });
    ['fQ', 'fTeam', 'fUn', 'fMine'].forEach(function (i) { document.getElementById(i).addEventListener('input', window.__board); });
    window.__board();
  }

  /* schedule filter */
  seg('sTeam', function (v) { Array.prototype.forEach.call(document.querySelectorAll('#evs .ev'), function (el) { el.hidden = !!v && el.getAttribute('data-team') !== v; }); });

  /* alumni search */
  var aList = document.getElementById('aList');
  if (aList) {
    var all = false, aQ = document.getElementById('aQ'), aMore = document.getElementById('aMore');
    var draw = function () {
      var q = aQ.value.trim().toLowerCase();
      var hits = AL.filter(function (a) { return !q || (a[1] + ' ' + a[2].join(' ') + ' ' + a[3].join(' ')).toLowerCase().indexOf(q) > -1; });
      var show = (all || q) ? hits : hits.slice(0, 18);
      aList.innerHTML = show.map(function (a) { return '<li><div class="alist__h"><b>' + esc(a[1]) + '</b><span>' + esc(a[2].join(', then ')) + '</span>' + (a[0] ? '<i>' + a[0].replace('-', ' to ') + '</i>' : '') + '</div>' + (a[3].length ? '<details><summary>' + a[3].length + (a[3].length === 1 ? ' honor' : ' honors') + '</summary><ul>' + a[3].map(function (h) { return '<li>' + esc(h.replace(/ - /g, ', ')) + '</li>'; }).join('') + '</ul></details>' : '') + '</li>'; }).join('');
      document.getElementById('aCount').textContent = q ? hits.length + (hits.length === 1 ? ' match' : ' matches') : 'Showing ' + show.length + ' of ' + AL.length;
      aMore.hidden = all || !!q || hits.length <= 18;
    };
    aQ.addEventListener('input', draw); aMore.addEventListener('click', function () { all = true; draw(); }); draw();
  }

  /* clinic sign up: age group, sessions, running total */
  var cf = document.getElementById('clinicForm');
  if (cf) {
    var K = D.clinic, sess = function (id) { return K.sessions.filter(function (s) { return s.id === id; })[0]; };
    var calc = function () {
      var age = +cf.querySelector('input[name=c_age]:checked').value, total = 0, rows = [];
      Array.prototype.forEach.call(cf.querySelectorAll('.copt__t'), function (el) { el.textContent = el.getAttribute('data-clinic') === '1' ? K.ages[age].time + ' · ' + K.town : 'Any age'; });
      Array.prototype.forEach.call(cf.querySelectorAll('input[name=c_pick]:checked'), function (b) { var s = sess(b.value); total += s.price; rows.push('<div class="csu__row"><span>' + s.name + '<i>' + s.date + (s.id[0] === 'c' ? ', ' + K.ages[age].label.toLowerCase() : '') + '</i></span><b>$' + s.price + '</b></div>'); });
      document.getElementById('csuList').innerHTML = rows.join('') || '<p class="fine">Tap a session above to add it.</p>';
      document.getElementById('csuTot').textContent = '$' + total; return rows.length;
    };
    cf.addEventListener('change', function () { calc(); document.getElementById('csuErr').hidden = true; });
    cf.addEventListener('submit', function (e) {
      e.preventDefault(); var err = document.getElementById('csuErr'), n = calc(), miss = ['c_player', 'c_parent', 'c_phone', 'c_email'].filter(function (i) { return !document.getElementById(i).value.trim(); });
      var msg = !n ? 'Pick at least one session.' : miss.length ? 'Fill in the player and parent details.' : !document.getElementById('c_waiver').checked ? 'Please agree to the waiver.' : '';
      if (msg) { err.textContent = msg; err.hidden = false; if (miss.length && n) document.getElementById(miss[0]).focus(); return; }
      var tot = document.getElementById('csuTot').textContent, who = esc(document.getElementById('c_player').value.trim());
      done(cf, who + ' is signed up for ' + n + (n === 1 ? ' session' : ' sessions') + '. Total ' + tot + '. On the live site a confirmation text goes to the parent and the club sees the sign up in its list.');
    });
    calc();
  }
})();

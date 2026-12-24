/* Yard Baseball Club sample site. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  'use strict';
  var D = window.YBC, app = document.getElementById('app'), page = document.body.getAttribute('data-page'), P = {};
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b></div>'; }
  function nice(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function dayName(s) { return DAY[dt(s).getDay()]; }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function ini(n) { var a = n.replace(/\b(III|II|Jr|Sr)\b\.?/g, '').trim().split(/\s+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function pic(src, w, h, alt, full, pos, cap) { return '<div class="pic" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="img/' + src + '.webp" data-cap="' + esc(cap || alt || '') + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '><img src="img/' + src + '.webp" alt="' + esc(alt || '') + '" loading="lazy" width="' + w + '" height="' + h + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function coach(k) { return D.coaches.filter(function (c) { return c.k === k; })[0]; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function head(eb, h, p, more) { return '<div class="head"><div>' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p class="lede">' + p + '</p>' : '') + '</div>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>'; }
  function ph(title, sub, crumb) { return '<div class="ph stripes"><div class="wrap">' + (crumb ? '<p class="crumb"><a href="index.html">Home</a> / ' + crumb + '</p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="lede">' + sub + '</p>' : '') + '</div></div><div class="rule" aria-hidden="true"></div>'; }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function area(id, label) { return '<div class="fld"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" name="' + id + '"></textarea></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function done(title, lines) { return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="form__note"><b>This is a sample site.</b> Nothing was sent, nothing was saved and no payment was taken. On the live site this goes straight to the club.</p></div>'; }
  function face(c, cls) { return c.ph ? '<span class="co__f ' + (cls || '') + '"><img src="img/coaches/' + c.k + '.webp" alt="' + esc(c.n) + '" loading="lazy"></span>' : '<span class="co__f ini ' + (cls || '') + '" aria-hidden="true">' + ini(c.n) + '</span>'; }
  var AGES = ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U (9th grade)', '16U (10th grade)', '17U (11th grade)', '18U (12th grade)'];
  var NAV = [['teams.html', 'Teams', '22 teams, 8U to 18U'], ['players.html', 'Players', 'Board for college coaches'], ['alumni.html', 'Alumni', 'College recruits since 2011'], ['training.html', 'Training', 'Winter programs and sign up'], ['lessons.html', 'Lessons', 'Private lessons, $50'], ['facility.html', 'Facility', 'Grain Valley and De Soto'], ['schedule.html', 'Schedule', 'Dates and results'], ['coaches.html', 'Coaches', 'Staff and bios']];
  var NAV2 = [['tryouts.html', 'Tryouts', 'Openings for 2026 to 2027'], ['register.html', 'Register', 'Accept a roster spot'], ['about.html', 'About', 'Mission and programs'], ['photos.html', 'Photos', ''], ['news.html', 'News', ''], ['contact.html', 'Contact', '']];
  var CUR = { team: 'teams.html', player: 'players.html' }[page] || (page === 'home' ? 'index.html' : page + '.html');

  function header() {
    return '<header class="hdr"><div class="wrap hdr__in"><a class="brand" href="index.html" aria-label="Yard Baseball Club home"><img src="img/roundel.png" alt="Yard Baseball Club logo" width="98" height="98"><b>Yard Baseball<i>Club</i></b></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === CUR ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn--sm" href="tryouts.html">Tryouts</a><button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button></div></header>' +
      '<div class="menu stripes" hidden><div class="menu__top"><img src="img/roundel.png" alt=""><button class="menu__x" type="button" aria-label="Close menu">X</button></div>' +
      NAV.concat(NAV2).map(function (n) { return '<a class="m" href="' + n[0] + '">' + n[1] + '<span>' + n[2] + '</span></a>'; }).join('') +
      '<div class="btns"><a class="btn btn--white" href="tryouts.html">Tryouts</a><a class="btn btn--line" href="training.html">Winter training</a></div></div>';
  }
  function footer() {
    return '<footer class="ftr"><div class="wrap"><div class="ftr__in"><img src="img/roundel.png" alt=""><div><b style="color:#fff">Yard Baseball Club</b><br>1450 NW Olympic Dr, Unit A/B, Grain Valley, MO 64029</div>' +
      '<nav aria-label="Footer">' + NAV2.concat([['teams.html', 'Teams'], ['training.html', 'Training']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav></div>' +
      '<p>Sample site built for Yard Baseball Club by Main Line Web Design. Not the club\'s official site.</p></div></footer>';
  }
  function cta() { return '<div class="cta stripes"><div class="wrap"><h2>Join the YBC family.</h2><p class="lede" style="margin-top:10px">Same program, two locations. Private tryouts are open now for the 2026 to 2027 season.</p><div class="btns"><a class="btn btn--white" href="tryouts.html">Request a tryout</a><a class="btn btn--line" href="contact.html">Contact the club</a></div></div></div>'; }
  function teamRow(t) { var n = t.roster.length; return '<a class="tm" href="team.html?id=' + t.id + '"><span class="plate' + (t.st === 'KS' ? ' plate--lav' : '') + '">' + t.age + '</span><span><b>' + esc(t.name) + '</b><small>' + (t.st === 'MO/KS' ? 'Missouri and Kansas' : t.st === 'KS' ? 'Kansas' : 'Missouri') + (n ? ', ' + n + ' players' : '') + '</small></span><i aria-hidden="true">&rsaquo;</i></a>'; }
  function levels(inner) { return [['High School', '15U to 18U'], ['Middle School', '12U to 14U'], ['Youth', '8U to 11U']].map(function (l) { var ts = D.teams.filter(function (t) { return t.level === l[0]; }); return '<div class="lvl"><div class="lvl__h"><h3>' + l[0] + '</h3><span>' + l[1] + ', ' + ts.length + ' teams</span></div><div class="tl">' + ts.map(teamRow).join('') + '</div></div>'; }).join(''); }
  function levelsCompact() { return [['High School', '15U to 18U'], ['Middle School', '12U to 14U'], ['Youth', '8U to 11U']].map(function (l) { var ts = D.teams.filter(function (t) { return t.level === l[0]; }); return '<div class="lvl"><div class="lvl__h"><h3>' + l[0] + '</h3><span>' + l[1] + ', ' + ts.length + ' teams</span></div><div class="tc">' + ts.map(function (t) { return '<a href="team.html?id=' + t.id + '"' + (t.name.length > 14 ? ' class="lg"' : '') + '><i>' + t.age + '</i><b>' + esc(t.name.replace(/^\d+U /, '')) + '</b></a>'; }).join('') + '</div></div>'; }).join(''); }
  function newsItem(n) { return '<article class="nwi">' + tile(n.d) + '<div><time datetime="' + n.d + '">' + nice(n.d) + '</time><h3>' + esc(n.t) + '</h3><p>' + esc(n.x) + '</p><a class="more" href="' + n.link + '">' + n.cta + '</a></div></article>'; }
  function quote(q) { return '<blockquote class="q"><p>' + esc(q[0]) + '</p><cite>' + q[1] + '</cite></blockquote>'; }
  function playerCard(p, t) { var href = 'player.html?id=' + p.id; return '<a class="pl" href="' + href + '">' + (p.ph ? pic('players/' + p.ph, 1, 1, p.n, false, '50% 20%') : '<div class="ini" aria-hidden="true">' + ini(p.n) + '</div>') + '<div class="pl__b"><b>' + esc(p.n) + '</b><span>' + [p.num !== '' && p.num != null ? '#' + p.num : '', p.pos, p.yr ? 'Class of ' + p.yr : ''].filter(Boolean).join(' / ') + '</span>' + (p.commit ? '<span><i class="tag">' + esc(p.commit) + '</i></span>' : '') + '</div></a>'; }
  function progPrice(p, mem) { var k = mem ? 2 : 3, pk = p.packs[p.main] || p.packs[0]; return pk[k]; }

  P.home = function () {
    var w = D.winter, lead = D.news.slice(0, 3);
    return '<section class="hero"><div class="hero__pic"><img src="img/photos/catcher.webp" alt="A Yard Baseball Club catcher stretches for a tag at home plate" width="1374" height="1066" fetchpriority="high"></div>' +
      '<div class="hero__txt stripes">' + eyebrow('Est. 2011 / Kansas City area') + '<h1>Built for <span>what\'s next.</span></h1><p class="lede">' + esc(D.club.line) + ' 22 teams from 8U to 18U, two indoor facilities and a staff that has sent players to college every year since 2011.</p>' +
      '<div class="btns"><a class="btn btn--white" href="tryouts.html">Tryouts 2026 to 2027</a><a class="btn btn--line" href="training.html">Winter training</a></div>' +
      '<div class="hero__where"><a class="chip" href="facility.html#mo">Grain Valley, MO</a><a class="chip" href="facility.html#ks">De Soto, KS</a></div></div></section>' +
      sec('', '<div class="nums">' + D.numbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div><p class="src">The club\'s own numbers, as posted on yardbaseballclub.com.</p>') +
      sec('sec--soft', head('Right now', 'Roster openings', 'Current openings for the 2026 to 2027 season, straight from the club.', ['tryouts.html', 'Tryout details']) +
        '<div class="g3">' + D.openings.map(function (o) { return '<a class="card" href="tryouts.html"><h3>' + esc(o.who) + '</h3><p>' + esc(o.text) + '</p></a>'; }).join('') + '</div>') +
      sec('', head('The club', '22 teams. One program.', 'Missouri teams train at the Courtyard in Grain Valley. Kansas teams train in De Soto.', ['teams.html', 'All teams']) + levelsCompact()) +
      sec('sec--soft', '<div class="g2">' + pic('photos/team-studio', 960, 640, 'A YBC team on photo day', true) + pic('photos/team-trophy', 960, 640, 'A YBC team with tournament hardware', true) + '</div><p class="cap">Photos from the club\'s own pages.</p>') +
      '<section class="sec sec--dark stripes"><div class="wrap">' + head('Winter Programs 2026 to 2027', 'Throw harder. Hit harder.', 'Show up ready this spring. Open to YBC members and players from every team.', ['training.html', 'Times and sign up']) +
      '<div class="pr">' + w.list.map(function (p, i) { return '<a class="prc" href="training.html#' + p.id + '" style="text-decoration:none"><span class="n">0' + (i + 1) + (p.n.indexOf('True') === 0 ? ' / True Velocity' : ' / Group class') + '</span><h3>' + esc(p.n.replace('True Velocity ', '').replace('Group ', '')) + '</h3><div class="amt">' + money(progPrice(p, true)) + ' <small>' + (p.packs[p.main] || p.packs[0])[1] + ' sessions' + (p.id === 'catch' ? ', youth' : ', member') + '</small></div><p>' + p.freq.split(',')[0] + (p.KS ? '' : '. Missouri only') + '</p></a>'; }).join('') + '</div>' +
      '<p class="src">Real prices from the club\'s winter programs page. A 3% service fee is added at checkout.</p></div></section>' +
      sec('', '<div class="split split--w"><div>' + pic('photos/team-lavender', 1600, 848, 'A YBC high school team in the lavender uniforms', true) + '</div><div>' + eyebrow('College showcase baseball') + '<h2>100% of the players who want to play in college get the chance.</h2><p class="lede" style="margin-top:14px">' + esc(D.club.proud) + '</p><div class="btns"><a class="btn" href="alumni.html">Commits and alumni</a><a class="btn btn--ghost" href="players.html">Players board</a></div></div></div>') +
      sec('sec--soft', head('Two homes', 'Train indoors all year', '', ['facility.html', 'Facilities and memberships']) + '<div class="g2">' + D.places.map(function (p) { var f = p.photos[0]; return '<a class="card" href="facility.html#' + p.id + '" style="padding:0;overflow:hidden"><div class="pic" style="aspect-ratio:16/9;border-radius:0"><img src="img/photos/' + f[0] + '.webp" alt="' + esc(f[3]) + '" loading="lazy"></div><div style="padding:16px 18px 18px"><span class="tag tag--lav">' + p.st + '</span><h3 style="margin-top:8px">' + esc(p.name) + '</h3><p class="muted">' + esc(p.addr) + ', ' + esc(p.city) + '</p></div></a>'; }).join('') + '</div>') +
      sec('', head('The staff', 'Coaches who played it', '', ['coaches.html', 'Meet the coaches']) + '<div class="split"><div><div class="nums">' + D.staffNumbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div><p class="src">From the club\'s coaching staff sheet.</p></div><div class="faces">' + D.coaches.filter(function (c) { return c.ph; }).map(function (c) { return '<a href="coaches.html#' + c.k + '" title="' + esc(c.n) + '">' + face(c) + '</a>'; }).join('') + '</div></div>') +
      sec('sec--soft', head('Club news', 'Latest from YBC', '', ['news.html', 'All news']) + '<div class="nw">' + lead.map(newsItem).join('') + '</div>') +
      sec('', head('Testimonials', 'From YBC families') + '<div class="g2">' + D.quotes.slice(0, 2).map(quote).join('') + '</div>') + cta();
  };

  P.teams = function () {
    return ph('Teams', '22 teams for the 2026 to 2027 season, listed the way the club lists them.', 'Teams') +
      sec('', '<div class="split split--w" style="margin-bottom:34px"><div>' + pic('photos/team-rings', 1440, 1080, 'A YBC youth team with trophies', true, '50% 12%') + '</div><div>' + eyebrow('2026 to 2027') + '<h2>From first glove to signing day</h2><p class="lede" style="margin-top:12px">Youth, middle school and high school teams follow the same seasonal plan: train in the fall and winter, compete in the spring and summer.</p></div></div>' + levels() + '<p class="src">Missouri teams wear the purple plate, Kansas teams the lavender plate. Player counts come from the rosters the club has published.</p>') +
      sec('sec--soft', head('How it works', 'Three programs, one path') + '<div class="g3">' + D.programs.map(function (p) { return '<a class="card" href="about.html#' + p.id + '"><span class="tag tag--lav">' + p.ages + '</span><h3 style="margin-top:8px">' + esc(p.name) + '</h3><p>' + esc(p.line) + '</p></a>'; }).join('') + '</div>') + cta();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], c = t.coach ? coach(t.coach) : null, st = t.st === 'MO/KS' ? 'Missouri and Kansas' : t.st === 'KS' ? 'Kansas' : 'Missouri';
    var pl = t.st === 'KS' ? D.places[1] : D.places[0], prog = D.programs.filter(function (p) { return p.name.indexOf(t.level) === 0; })[0];
    var hsPlayers = D.players.filter(function (p) { return p.team === t.id; });
    var roster = t.roster.length ? '<div class="ros">' + t.roster.map(function (r) { var bp = hsPlayers.filter(function (p) { return p.n === r.n; })[0]; return bp ? playerCard(bp) : '<div class="pl">' + (r.ph ? pic('players/' + r.ph, 1, 1, r.n, true, '50% 20%', r.n + ', ' + t.name) : '<div class="ini" aria-hidden="true">' + ini(r.n) + '</div>') + '<div class="pl__b"><b>' + esc(r.n) + '</b></div></div>'; }).join('') + '</div><p class="src">Names as published on the club\'s ' + esc(t.name) + ' roster page. Photos shown only where the club\'s roster has the player in YBC colors.</p>'
      : '<div class="empty"><b>Roster goes here</b>The club has not published a ' + esc(t.name) + ' roster yet. When it does, every player gets a card here, and high school players get a recruiting page.<div class="btns" style="justify-content:center"><a class="btn btn--sm" href="player.html?id=sample">See a sample player page</a></div></div>';
    var practice = t.practice.length ? '<div class="rows">' + t.practice.map(function (p) { return '<div class="row">' + tile(p.d) + '<div class="row__m"><b>Practice, ' + dayName(p.d) + ' ' + p.t + '</b><span>' + p.len + ' at the Courtyard: ' + esc(p.where) + '</span></div></div>'; }).join('') + '</div><p class="src">This week\'s indoor practice times from the club\'s team calendar.</p>'
      : '<p class="muted">No practices are posted on the club calendar for this team this week.</p>';
    return ph(esc(t.name), t.level + ' program' + (t.grade ? ', ' + t.grade : '') + '. ' + st + '. 2026 to 2027 season.', '<a href="teams.html">Teams</a> / ' + esc(t.name)) +
      sec('', '<div class="cols"><div>' + head('', 'Roster') + roster + '</div><aside class="stack">' +
        (c ? '<div class="card"><p class="eyebrow">Head coach</p><div class="co__t" style="padding:0">' + face(c) + '<div><b>' + esc(c.n) + '</b><span>' + esc(c.focus) + '</span><span><a href="coaches.html#' + c.k + '">Coach bio</a></span></div></div></div>' : '') +
        '<div class="card"><p class="eyebrow">Home base</p><h3>' + esc(pl.name) + '</h3><p>' + esc(pl.addr) + ', ' + esc(pl.city) + '</p><p class="muted">Outdoor: ' + esc(t.level === 'High School' ? pl.hs : pl.youth) + '</p><a class="more" href="facility.html#' + pl.id + '">Facility</a></div>' +
        '<div class="card"><p class="eyebrow">Want to play ' + t.age + '?</p><p>Private tryouts are set up through the club.</p><a class="btn btn--sm" href="tryouts.html">Request a tryout</a></div></aside></div>') +
      sec('sec--soft', '<div class="split"><div>' + head('This week', 'Practice') + practice + '</div><div>' + head('', prog.name) + '<p class="lede">' + esc(prog.line) + '</p><p>' + esc(prog.text) + '</p><a class="more" href="about.html#' + prog.id + '">The ' + prog.ages + ' program</a></div></div>') + cta();
  };

  P.players = function () {
    var pos = ['All', 'C', 'IF', 'OF', 'P'], f = qs('pos') || 'All';
    function grp(p) { var s = p.pos + ' ' + p.pos2; return f === 'All' || (f === 'C' && /\bC\b/.test(s)) || (f === 'IF' && /1B|2B|3B|SS|MIF/.test(s)) || (f === 'OF' && /OF|CF|LF|RF/.test(s)) || (f === 'P' && /HP/.test(s)); }
    var list = D.players.filter(grp);
    return ph('Players board', 'For college coaches. Every high school player the club has published, with a page you can open on your phone at the field.', 'Players') +
      sec('', head('Class of 2027', '18U MO/KS') + '<div class="chips" style="margin-bottom:16px">' + pos.map(function (p) { return '<a class="chip" href="players.html' + (p === 'All' ? '' : '?pos=' + p) + '"' + (p === f ? ' style="background:var(--pur);color:#fff;border-color:var(--pur)" aria-current="true"' : '') + '>' + ({ All: 'All players', C: 'Catchers', IF: 'Infield', OF: 'Outfield', P: 'Pitchers' })[p] + '</a>'; }).join('') + '</div>' +
        '<div class="ros">' + list.map(function (p) { return playerCard(p); }).join('') + '<a class="pl" href="player.html?id=sample"><div class="ini" aria-hidden="true">00</div><div class="pl__b"><b>Sample Player</b><span>A full recruiting page ' + smp() + '</span></div></a></div>' +
        '<p class="src">Names from the club\'s 18U MO/KS roster page. Numbers, positions, class and bats/throws from the club\'s public Five Tool team rosters (summer 2026). The nine 15U, 16U and 17U rosters are not published yet, so those players are not listed.</p>') +
      sec('sec--soft', '<div class="split"><div>' + eyebrow('Recruiting contact') + '<h2>Talk to the club first</h2><p class="lede" style="margin-top:12px">College coaches: for transcripts, video and schedules, contact the High School Director.</p></div><div class="card"><b style="font-size:20px">Kevin Slaven</b><p class="muted">General Manager and High School Director</p><a class="btn btn--sm" href="' + tel('816.786.4021') + '">Call 816.786.4021</a></div></div>');
  };

  P.player = function () {
    var id = qs('id'), sm = id === 'sample', p = sm ? D.sample : D.players.filter(function (x) { return x.id === id; })[0];
    if (!p) { p = D.sample; sm = true; }
    var t = sm ? null : team(p.team);
    var kv = [['Class', p.yr], ['Position', [p.pos, p.pos2].filter(Boolean).join(' / ')], ['Bats / Throws', p.bt], ['Number', p.num !== '' ? '#' + p.num : '']].filter(function (k) { return k[1]; });
    var top = '<div class="phead"><div>' + (p.ph ? pic('players/' + p.ph, 1, 1, p.n, true, '50% 20%', p.n) : '<div class="ini" aria-hidden="true">' + (sm ? '00' : ini(p.n)) + '</div>') + (p.ph ? '<p class="cap">Photo from the club\'s roster page.</p>' : '') + '</div><div>' +
      (p.commit ? '<span class="tag">Committed: ' + esc(p.commit) + '</span>' : '<span class="tag tag--lav">' + (sm ? 'Uncommitted' : 'Class of ' + (p.yr || '2027')) + '</span>') +
      '<div class="kv" style="margin-top:14px">' + kv.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + esc(k[1]) + '</b></div>'; }).join('') + '</div>' +
      (p.note ? '<p class="note" style="margin-top:14px">' + esc(p.note) + '</p>' : '') +
      (sm ? '<p class="note" style="margin-top:14px"><b>Everything on this page is sample content</b> to show what a player\'s recruiting page can hold. No real player is shown.</p>' : '') +
      '<div class="btns"><a class="btn btn--sm" href="' + tel('816.786.4021') + '">Call the HS Director</a><a class="btn btn--sm btn--ghost" href="players.html">Back to the board</a></div></div></div>';
    var extra = sm ? '<div class="g3"><div class="card"><h3>Measurables ' + smp() + '</h3><div class="kv">' + p.meas.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div></div><div class="card"><h3>In the classroom ' + smp() + '</h3><div class="kv">' + p.school.map(function (k) { return '<div><span>' + k[0] + '</span><b>' + k[1] + '</b></div>'; }).join('') + '</div></div><div class="card"><h3>Where to see him ' + smp() + '</h3><ul class="tick">' + p.sched.map(function (s) { return '<li><b>' + s[0] + '</b><br>' + s[1] + '</li>'; }).join('') + '</ul></div></div>'
      : '<div class="g3"><div class="card"><h3>Measurables</h3><p class="muted">Not published by the club. Tested numbers from HitTrax and Rapsodo sessions go here once the player and club add them.</p></div><div class="card"><h3>Video</h3><p class="muted">No video link published. A hitting or pitching clip link goes here.</p></div><div class="card"><h3>Where to see him</h3><ul class="tick"><li><b>June 16 to 20, 2027</b><br>Chad Wolff Classic, Fayetteville, AR</li></ul><p class="src">Club high school tournament dates as posted.</p></div></div>';
    return ph(esc(p.n), sm ? 'Sample recruiting page' : esc(t.name) + '. Yard Baseball Club.', '<a href="players.html">Players</a> / ' + esc(p.n)) + sec('', top) + sec('sec--soft', extra + (sm ? '' : '<p class="src">Only what the club and its public tournament rosters already show. See the <a href="player.html?id=sample">sample player page</a> for a full profile.</p>'));
  };

  P.alumni = function () {
    var q = D.alumni;
    return ph('Commits and alumni', 'Every college recruit the club lists, class by class, back to 2011.', 'Alumni') +
      sec('', head('Class of 2027', 'Newest commits') + '<div class="cm">' + D.commits.map(function (c) { return '<a class="cmt" href="img/flyers/' + c.flyer + '.webp" data-full="img/flyers/' + c.flyer + '.webp" data-cap="' + esc(c.n + ', ' + c.c + '. The club\'s own graphic.') + '"><div class="ini" aria-hidden="true">' + ini(c.n) + '</div><div class="cmt__b"><b>' + esc(c.n) + '</b><span>' + esc(c.c) + '</span><i>Class of ' + c.y + '</i></div></a>'; }).join('') + '</div><p class="src">Announced on the club\'s Instagram in November 2026. Tap a card to open the club\'s own graphic.</p>') +
      sec('sec--dark stripes', '<div class="split"><div>' + eyebrow('YBC pros') + '<h2>From the Yard to pro ball</h2><div class="rows" style="margin-top:18px">' + D.pros.named.map(function (n) { return '<div class="row"><span class="ini ini--row" aria-hidden="true">' + ini(n[0]) + '</span><div class="row__m"><b>' + esc(n[0]) + '</b><span>' + esc(n[1]) + '</span></div></div>'; }).join('') + '</div></div><div><p class="lab">MLB organizations</p><div class="chips">' + D.pros.mlb.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div><p class="lab" style="margin-top:16px">Independent leagues</p><div class="chips">' + D.pros.indy.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div><p class="src">Organizations shown on the club\'s alumni page. Player names from the club\'s alumni list and coach bios.</p></div></div>') +
      sec('sec--soft', head('Alumni transfers', 'Where they moved up', 'Schools YBC alumni have transferred to, from the club\'s alumni page.') + '<div class="g3">' + Object.keys(D.transfers).map(function (k) { return '<div class="card"><h3>' + k + ' transfers</h3><div class="chips">' + D.transfers[k].map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>') +
      sec('', head('College recruits', 'Class by class') + '<div class="fld" style="max-width:420px"><label for="aq">Find a player or a college</label><input id="aq" type="search" placeholder="Try Baker, Crowder or a last name" autocomplete="off"></div><div class="jump" style="margin-top:14px" aria-label="Jump to a class">' + q.map(function (c) { return '<a href="#c' + c.y + '">' + c.y + '</a>'; }).join('') + '</div><div id="alist">' +
        q.map(function (c) { return '<div class="yr" id="c' + c.y + '"><h3>' + c.y + ' <small>' + c.p.length + ' recruits</small></h3><div class="al">' + c.p.map(function (p) { return '<div data-s="' + esc((p[0] + ' ' + p[1]).toLowerCase()) + '"><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div>'; }).join('') + '</div></div>'; }).join('') + '</div><p class="src">Names and colleges exactly as listed on the club\'s alumni page.</p>') + cta();
  };

  P.schedule = function () {
    var prac = []; D.teams.forEach(function (t) { t.practice.forEach(function (p) { prac.push({ d: p.d, t: p.t, len: p.len, where: p.where, team: t }); }); });
    prac.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var R = D.results;
    return ph('Schedule and results', 'Club dates, this week at the Courtyard and tournament results.', 'Schedule') +
      sec('', head('Coming up', 'On the calendar') + '<div class="rows">' + D.calendar.map(function (c) { return '<div class="row">' + tile(c.d) + '<div class="row__m"><b>' + esc(c.t) + (c.smp ? ' ' + smp('Sample date') : '') + '</b><span>' + (c.e ? nice(c.d).replace(/, \d+$/, '') + ' to ' + nice(c.e) + '. ' : '') + esc(c.w) + '</span><span>' + esc(c.note) + '</span></div><span class="tag tag--lav">' + c.k + '</span></div>'; }).join('') + '</div>' +
        '<div class="card" style="margin-top:22px"><h3>Arkansas hotel blocks</h3><p class="muted">For the Chad Wolff Classic and Arkansas Premier. From the club\'s hotel page.</p><ul class="tick">' + D.hotels.map(function (h) { return '<li><b>' + esc(h[0]) + '</b><br><span class="muted">' + esc(h[1]) + '</span><br><span class="tag tag--lav">' + esc(h[2]) + '</span></li>'; }).join('') + '</ul></div>') +
      sec('sec--soft', head('December 23 to 29', 'This week at the Courtyard', 'Team practices on the club\'s facility calendar this week.') + '<div class="rows">' + prac.map(function (p) { return '<div class="row">' + tile(p.d) + '<div class="row__m"><b><a href="team.html?id=' + p.team.id + '">' + esc(p.team.name) + '</a></b><span>' + dayName(p.d) + ' ' + p.t + ', ' + p.len + '. ' + esc(p.where) + '</span></div></div>'; }).join('') + '</div>') +
      sec('sec--dark stripes', head('Results', esc(R.event), esc(R.when)) + '<div class="g3">' + R.teams.map(function (t) { return '<div class="card card--dark"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3>' + t.t + '</h3><span class="score">' + t.rec + '</span></div><div class="rows" style="margin-top:10px">' + t.g.map(function (g) { return '<div class="row"><span class="wl wl--' + g[0] + '">' + g[0] + '</span><div class="row__m"><b>' + esc(g[2]) + '</b></div><span class="score">' + g[1] + '</span></div>'; }).join('') + '</div></div>'; }).join('') + '</div><p class="src">' + esc(R.src) + '</p>') +
      sec('', head('Earlier this month', 'Club dates') + '<div class="rows">' + D.past.map(function (c) { return '<div class="row">' + tile(c.d) + '<div class="row__m"><b>' + esc(c.t) + '</b><span>' + esc(c.w) + '</span></div></div>'; }).join('') + '</div><p class="src">Game schedules for spring and summer 2027 are not posted by the club yet. Each team page is ready to show them.</p>') + cta();
  };

  P.tryouts = function () {
    return ph('Tryouts 2026 to 2027', 'Same program, two locations. Private tryouts are scheduled one player at a time.', 'Tryouts') +
      sec('', head('Open now', 'Current roster openings') + '<div class="g3">' + D.openings.map(function (o) { return '<div class="card"><h3>' + esc(o.who) + '</h3><p>' + esc(o.text) + '</p></div>'; }).join('') + '</div>') +
      sec('sec--soft', '<div class="split"><div>' + head('Membership', 'What\'s included') + '<ul class="tick">' + D.included.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></div><div class="g2" style="grid-template-columns:1fr">' + D.places.map(function (p) { return '<div class="card"><span class="tag tag--lav">YBC ' + p.st + '</span><h3 style="margin-top:8px">' + esc(p.city.replace(/ \d+$/, '')) + '</h3><p><b>Indoor:</b> ' + esc(p.name) + '<br><b>High school field:</b> ' + esc(p.hs) + '<br><b>Youth fields:</b> ' + esc(p.youth) + '</p></div>'; }).join('') + '</div></div>') +
      sec('', head('Team flyers', '8U and 10U openings', 'The club\'s own flyers. Tap one to open it full size.') + '<div class="g3">' + D.flyers.map(function (f) { return pic('flyers/' + f[0], f[1], f[2], f[3], true); }).join('') + '</div>') +
      '<section class="sec sec--dark stripes" id="form"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('Player interest form') + '<h2>Request a private tryout</h2><p class="lede" style="margin-top:12px">Tell the club about your player and a director calls to set up a time.</p><div class="rows" style="margin-top:18px"><div class="row"><div class="row__m"><b>High school: Kevin Slaven</b><span>General Manager and High School Director</span></div><a class="btn btn--sm btn--line" href="' + tel('816.786.4021') + '">Call</a></div><div class="row"><div class="row__m"><b>Youth: Ty Butler</b><span>Youth Director</span></div><a class="btn btn--sm btn--line" href="' + tel('816.769.9898') + '">Call</a></div></div></div>' +
      '<form class="form" data-form="tryout" novalidate><div class="f2">' + field('t_first', 'Player first name', 'text', 'required autocomplete="off"') + field('t_last', 'Player last name', 'text', 'required autocomplete="off"') + '</div><div class="f2">' + select('t_age', 'Age group for 2026 to 2027', AGES) + select('t_loc', 'Location', ['Missouri (Grain Valley)', 'Kansas (De Soto)', 'Either']) + '</div><div class="f2">' + field('t_grad', 'Graduation year', 'text', 'inputmode="numeric" placeholder="2030"') + field('t_pos', 'Positions', 'text', 'placeholder="C, 3B"') + '</div>' + field('t_team', 'Current team', 'text') + '<div class="f2">' + field('t_parent', 'Parent or guardian name', 'text', 'required') + field('t_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('t_email', 'Email', 'email', 'required') + '<p class="err" hidden></p><button class="btn btn--white" type="submit">Request a tryout</button>' + formNote() + '</form></div></div></section>' +
      sec('', '<div class="g2">' + D.quotes.slice(2).map(quote).join('') + '</div>');
  };

  P.register = function () {
    return ph('Register', 'Offered a roster spot? Accept it here.', 'Register') +
      sec('', '<div class="cols"><form class="form" data-form="register" novalidate>' +
        '<div class="step" style="margin-top:0"><i>1</i><h3>Team</h3></div><div class="f2">' + select('r_team', 'Team', D.teams.map(function (t) { return t.name; })) + select('r_new', 'Player status', ['Returning YBC player', 'New to YBC']) + '</div>' +
        '<div class="step"><i>2</i><h3>Player</h3></div><div class="f2">' + field('r_first', 'First name', 'text', 'required') + field('r_last', 'Last name', 'text', 'required') + '</div><div class="f2">' + field('r_dob', 'Date of birth', 'date') + field('r_grad', 'Graduation year', 'text', 'inputmode="numeric"') + '</div><div class="f2">' + select('r_top', 'Jersey top size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + field('r_num', 'Preferred number', 'text', 'inputmode="numeric"') + '</div>' +
        '<div class="step"><i>3</i><h3>Parent or guardian</h3></div><div class="f2">' + field('r_parent', 'Name', 'text', 'required') + field('r_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('r_email', 'Email', 'email', 'required') +
        '<div class="step"><i>4</i><h3>Agreements</h3></div><label class="lab" style="font-weight:500"><input type="checkbox" id="r_ok1"> I have read the YBC Training Handbook.</label><label class="lab" style="font-weight:500"><input type="checkbox" id="r_ok2"> I agree to the club refund policy.</label>' +
        '<p class="err" hidden></p><button class="btn" type="submit">Submit registration</button>' + formNote() + '</form>' +
        '<aside class="sum"><h4>What you get</h4>' + D.included.map(function (i) { return '<div class="ln"><span>' + esc(i) + '</span><span>Included</span></div>'; }).join('') + '<div class="tot"><span>Due today</span><b>$0</b></div><p>Club fees are not posted publicly, so no amount is shown. This sample form has no card fields. On the live site the club sets fees and payment plans per team.</p></aside></div>') + cta();
  };

  P.training = function () {
    var w = D.winter;
    return ph('Winter training', esc(w.line) + ' ' + w.months + ' at both facilities.', 'Training') +
      '<section class="sec sec--dark stripes"><div class="wrap">' + head('Winter Programs 2026 to 2027', 'Choose your training', esc(w.intro)) +
      '<div class="pr">' + w.list.map(function (p, i) { return '<a class="prc" href="#signup" data-pick="' + p.id + '" style="text-decoration:none"><span class="n">0' + (i + 1) + ' / ' + esc(p.tag) + '</span><h3>' + esc(p.n) + '</h3><p>' + esc(p.ages) + '. ' + esc(p.freq) + '.</p><div class="amt">' + money(progPrice(p, true)) + (progPrice(p, true) !== progPrice(p, false) ? ' <small>member / ' + money(progPrice(p, false)) + ' nonmember</small>' : ' <small>youth / $150 high school</small>') + '</div><p>' + (p.packs[p.main] || p.packs[0])[1] + ' sessions' + (p.KS ? '' : '. Missouri only') + '</p></a>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--soft" id="signup"><div class="wrap">' + head('Sign up', 'Build your winter', 'Pick your programs, your packages and your class times. The total updates as you go.') + '<div id="wform"></div></div></section>' +
      sec('', w.list.map(function (p, i) { return '<div class="split" id="' + p.id + '" style="align-items:start;' + (i ? 'margin-top:44px;padding-top:44px;border-top:1px solid var(--line)' : '') + '"><div>' + eyebrow('0' + (i + 1) + ' / ' + esc(p.tag)) + '<h2>' + esc(p.n) + '</h2><p class="muted" style="margin-top:8px">' + esc(p.ages) + '. ' + esc(p.freq) + '.</p><p>' + esc(p.text) + '</p><ul class="tick">' + p.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (p.proof ? '<p class="note" style="margin-top:14px">' + esc(p.proof) + '</p>' : '') + '<p class="src">' + esc(p.lead) + '</p></div><div class="stack">' +
        ['MO', 'KS'].map(function (L) { var l = p[L], pl = D.places[L === 'MO' ? 0 : 1]; return l ? '<div class="card"><span class="tag tag--lav">' + pl.st + '</span><h3 style="margin-top:8px;font-size:26px">' + (L === 'MO' ? 'Courtyard, Grain Valley' : 'De Soto') + '</h3><p class="muted">Coaches: ' + esc(l.coaches) + '</p><ul class="tick">' + l.slots.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul><p class="src">' + esc(l.rule) + '</p></div>' : '<div class="card"><span class="tag tag--lav">Kansas</span><p style="margin-top:8px" class="muted">Group Infield is offered in Missouri only.</p></div>'; }).join('') +
        '<div class="card"><h3 style="font-size:26px">Packages</h3><div class="rows" style="border-top-width:1px">' + p.packs.map(function (k) { return '<div class="row"><div class="row__m"><b>' + k[0] + '</b><span>' + k[1] + ' sessions</span></div><span class="score">' + (k[2] === k[3] ? money(k[2]) : money(k[2]) + ' / ' + money(k[3])) + '</span></div>'; }).join('') + '</div>' + (p.packs[0][2] !== p.packs[0][3] ? '<p class="src">Member price / nonmember price.</p>' : '<p class="src">Same price for members and nonmembers.</p>') + '<a class="btn btn--sm" href="#signup" data-pick="' + p.id + '" style="margin-top:12px">Sign up</a></div></div></div>'; }).join('')) +
      sec('', '<div class="split"><div>' + head('Good to know', 'Before you sign up') + '<ul class="tick">' + w.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '<li>Throwing athletes are cleared by Upward Performance and Physical Therapy before their first session and checked again every 30 days.</li></ul></div><div class="card"><p class="eyebrow">Questions</p><h3>Jeff Jolliffe</h3><p class="muted">Need help choosing a program or fitting classes into your week?</p><div class="btns" style="margin-top:8px"><a class="btn btn--sm" href="' + tel('816.204.6216') + '">Call 816.204.6216</a><a class="btn btn--sm btn--ghost" href="lessons.html">Private lessons</a></div></div></div>');
  };

  /* Winter training sign up: member or nonmember, location, packages, class times, running total. */
  function winterForm(root) {
    var w = D.winter, S = { mem: 'm', loc: 'MO', pack: {}, slot: {} };
    function price(p, i) { return p.packs[i][S.mem === 'm' ? 2 : 3]; }
    function draw(focusId) {
      var lines = [], sub = 0;
      var h = '<div class="cols"><div><div class="step" style="margin-top:0"><i>1</i><h3>Who and where</h3></div><p class="lab">Is your player on a YBC team?</p><div class="seg">' + [['m', 'YBC member', 'Member pricing'], ['n', 'Not a member', 'Players from every team welcome']].map(function (o) { return '<button type="button" class="opt" data-mem="' + o[0] + '" aria-pressed="' + (S.mem === o[0]) + '">' + o[1] + '<small>' + o[2] + '</small></button>'; }).join('') + '</div><p class="lab" style="margin-top:14px">Facility</p><div class="seg">' + [['MO', 'Missouri', 'Courtyard, Grain Valley'], ['KS', 'Kansas', 'De Soto']].map(function (o) { return '<button type="button" class="opt" data-loc="' + o[0] + '" aria-pressed="' + (S.loc === o[0]) + '">' + o[1] + '<small>' + o[2] + '</small></button>'; }).join('') + '</div>' +
        '<div class="step"><i>2</i><h3>Programs and class times</h3></div>';
      w.list.forEach(function (p) {
        var l = p[S.loc], on = S.pack[p.id] != null && l;
        h += '<div class="prog' + (on ? ' on' : '') + '" id="p_' + p.id + '"><div class="prog__h"><div><h4>' + esc(p.n) + '</h4><span>' + esc(p.ages) + '. ' + esc(p.freq) + '</span></div></div>';
        if (!l) { h += '<p class="off">Offered in Missouri only. Switch the facility to Missouri to add it.</p></div>'; return; }
        h += '<p class="lab">Package</p><div class="opts">' + p.packs.map(function (k, i) { return '<button type="button" class="opt" data-prog="' + p.id + '" data-pack="' + i + '" aria-pressed="' + (S.pack[p.id] === i) + '">' + k[0] + ', ' + money(price(p, i)) + '<small>' + k[1] + ' sessions</small></button>'; }).join('') + '</div>';
        if (on) {
          var sel = S.slot[p.id] || [];
          if (l.pick) h += '<p class="lab">Class time: ' + esc(l.rule) + '</p><div class="opts">' + l.slots.map(function (s, i) { return '<button type="button" class="opt" data-prog="' + p.id + '" data-slot="' + i + '" aria-pressed="' + (sel.indexOf(i) > -1) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
          else h += '<p class="lab">Class times</p><p class="off" style="margin-top:0">' + l.slots.map(esc).join('<br>') + '</p>';
          h += '<p class="src">Coaches: ' + esc(l.coaches) + '</p>';
          var pr = price(p, S.pack[p.id]); sub += pr; lines.push([p.n + ', ' + p.packs[S.pack[p.id]][0].toLowerCase(), pr]);
        }
        h += '</div>';
      });
      var fee = Math.round(sub * w.fee * 100) / 100;
      h += '<div class="step"><i>3</i><h3>Player and parent</h3></div><form class="form" data-form="winter" novalidate><div class="f2">' + field('w_first', 'Player first name', 'text', 'required') + field('w_last', 'Player last name', 'text', 'required') + '</div><div class="f2">' + select('w_age', 'Age or grade', AGES) + field('w_team', 'Current team', 'text') + '</div><div class="f2">' + field('w_parent', 'Parent or guardian name', 'text', 'required') + field('w_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('w_email', 'Email', 'email', 'required') + '<p class="tline">' + (lines.length ? 'Total with the 3% service fee' : 'Nothing picked yet') + ' <b>' + money(sub + fee) + '</b></p><p class="err" hidden></p><button class="btn" type="submit">Reserve ' + (lines.length ? lines.length + ' program' + (lines.length > 1 ? 's' : '') : 'my spot') + '</button>' + formNote() + '</form></div>' +
        '<aside class="sum" aria-live="polite"><h4>Your winter</h4><div class="ln"><span>' + (S.mem === 'm' ? 'YBC member' : 'Nonmember') + '</span><span>' + (S.loc === 'MO' ? 'Grain Valley' : 'De Soto') + '</span></div>' + (lines.length ? lines.map(function (l) { return '<div class="ln"><span>' + esc(l[0]) + '</span><span>' + money(l[1]) + '</span></div>'; }).join('') + '<div class="ln"><span>3% service fee</span><span>' + money(fee) + '</span></div>' : '<div class="ln"><span>No programs picked yet</span><span>$0</span></div>') + '<div class="tot"><span>Total</span><b>' + money(sub + fee) + '</b></div><p>Real prices from the club\'s winter programs page. Any applicable tax is calculated at checkout. No payment is taken on this sample.</p></aside></div>';
      // keep typed values across redraws
      var keep = {}; root.querySelectorAll('input,select').forEach(function (e) { keep[e.id] = e.value; });
      root.innerHTML = h;
      Object.keys(keep).forEach(function (k) { var e = document.getElementById(k); if (e && keep[k]) e.value = keep[k]; });
      root._state = { lines: lines, total: sub + fee, S: S };
      if (focusId) { var f = root.querySelector(focusId); if (f) f.focus({ preventScroll: true }); }
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.opt'); if (!b) return;
      var sel;
      if (b.dataset.mem) { S.mem = b.dataset.mem; sel = '[data-mem="' + S.mem + '"]'; }
      else if (b.dataset.loc) { S.loc = b.dataset.loc; S.slot = {}; sel = '[data-loc="' + S.loc + '"]'; }
      else if (b.dataset.pack != null) { var i = +b.dataset.pack, id = b.dataset.prog; if (S.pack[id] === i) delete S.pack[id]; else S.pack[id] = i; sel = '[data-prog="' + id + '"][data-pack="' + i + '"]'; }
      else if (b.dataset.slot != null) {
        var pid = b.dataset.prog, p = w.list.filter(function (x) { return x.id === pid; })[0], n = p[S.loc].pick, a = S.slot[pid] || [], k = +b.dataset.slot, at = a.indexOf(k);
        if (at > -1) a.splice(at, 1); else { a.push(k); if (a.length > n) a.shift(); }
        S.slot[pid] = a; sel = '[data-prog="' + pid + '"][data-slot="' + k + '"]';
      }
      draw(sel);
    });
    root.pick = function (id) { var p = w.list.filter(function (x) { return x.id === id; })[0]; if (!p) return; if (!p[S.loc]) S.loc = 'MO'; if (S.pack[id] == null) S.pack[id] = p.main; draw(); };
    root.check = function () {
      var bad = '';
      w.list.forEach(function (p) {
        var l = p[S.loc]; if (!l || S.pack[p.id] == null || !l.pick) return; var a = (S.slot[p.id] || []).slice().sort();
        if (a.length < l.pick) bad = bad || 'Pick ' + (l.pick === 1 ? 'a class time' : l.pick + ' class times') + ' for ' + p.n + '.';
        else if (p.id === 'throw' && a[1] - a[0] === 1) bad = bad || 'Throwing days cannot be back to back. Pick two days with a day between them.';
        else if (p.id === 'hit' && S.loc === 'KS' && (a[0] > 1 || a[1] < 2)) bad = bad || 'For Kansas hitting, pick one Tuesday time and one Wednesday time.';
        else if (p.id === 'catch' && S.loc === 'MO' && a[0] !== S.pack[p.id]) bad = bad || 'Pick the catching class that matches your package (youth or high school).';
      });
      if (!root._state.lines.length) bad = 'Pick at least one program and package.';
      return bad;
    };
    draw();
  }

  P.lessons = function () {
    var L = D.lessons;
    return ph('Private lessons', 'One on one with YBC coaches at the Courtyard in Grain Valley and in De Soto.', 'Lessons') +
      sec('', '<div class="split split--w"><div>' + eyebrow('Standard individual lesson') + '<h2>' + money(L.price) + ' for ' + L.mins + ' minutes</h2><p class="lede" style="margin-top:12px">' + esc(L.intro) + '</p><a class="btn" href="#book">Request a lesson</a></div><div>' + pic('photos/mo-tunnel', 4, 3, 'A hitting tunnel at the Courtyard', true, '50% 62%', 'Tunnels at the Courtyard, Grain Valley') + '</div></div>') +
      sec('sec--soft', head('Instructors', 'Pick your coach') + '<div class="cch">' + L.coaches.map(function (c) { return '<div class="co" id="l_' + c.k + '"><div class="co__t">' + face({ k: c.k, n: c.n, ph: 1 }) + '<div><b>' + esc(c.n) + '</b><span>' + esc(c.what) + '</span><span>' + c.where.map(function (x) { return '<i class="tag tag--lav">' + (x === 'MO' ? 'Missouri' : 'Kansas') + '</i>'; }).join(' ') + '</span></div></div><div class="co__d"><p style="margin:0 0 8px"><b>When:</b> ' + esc(c.when) + '<br><b>Ages:</b> ' + esc(c.ages) + '</p><p class="muted" style="margin:0 0 10px">' + esc(c.bio) + '</p><a class="btn btn--sm btn--ghost" href="#book" data-coach="' + esc(c.n) + '">Request ' + esc(c.n.split(' ')[0]) + '</a></div></div>'; }).join('') + '</div><p class="src">Instructors, specialties and availability from the club\'s Missouri and Kansas lessons pages.</p>') +
      '<section class="sec" id="book"><div class="wrap">' + head('Book', 'Request a lesson') + '<div class="cols"><form class="form" data-form="lesson" novalidate>' + select('l_coach', 'Instructor', L.coaches.map(function (c) { return c.n; }).concat(['No preference'])) + '<div class="f2">' + select('l_loc', 'Facility', ['Missouri (Grain Valley)', 'Kansas (De Soto)']) + select('l_focus', 'Focus', ['Hitting', 'Pitching', 'Catching', 'Infield', 'Outfield']) + '</div><div><p class="lab">How many 30 minute lessons?</p><div class="opts" id="l_n">' + [1, 4, 8].map(function (n) { return '<button type="button" class="opt" data-n="' + n + '" aria-pressed="' + (n === 1) + '">' + n + ' lesson' + (n > 1 ? 's' : '') + '<small>' + money(n * L.price) + '</small></button>'; }).join('') + '</div></div>' + field('l_days', 'Best days and times', 'text', 'placeholder="Weeknights after 6"') + '<div class="f2">' + field('l_player', 'Player name', 'text', 'required') + select('l_age', 'Age or grade', AGES) + '</div><div class="f2">' + field('l_parent', 'Parent or guardian name', 'text', 'required') + field('l_phone', 'Mobile phone', 'tel', 'required') + '</div>' + field('l_email', 'Email', 'email', 'required') + '<p class="err" hidden></p><button class="btn" type="submit">Request lesson</button>' + formNote() + '</form>' +
      '<aside class="sum" aria-live="polite"><h4>Your request</h4><div class="ln"><span id="l_sum_c">' + esc(L.coaches[0].n) + '</span><span id="l_sum_n">1 lesson</span></div><div class="ln"><span>Rate</span><span>' + money(L.price) + ' per ' + L.mins + ' minutes</span></div><div class="tot"><span>Total</span><b id="l_sum_t">' + money(L.price) + '</b></div><p>The real club rate. The coach confirms the time with you. No payment is taken on this sample.</p></aside></div></div></section>';
  };

  P.facility = function () {
    var M = D.membership;
    return ph('Facilities', 'Two indoor training homes: the Courtyard in Grain Valley, Missouri and the De Soto Training Complex in Kansas.', 'Facility') +
      D.places.map(function (p, i) { var f = p.photos; return sec(i ? 'sec--soft' : '', '<div id="' + p.id + '"></div>' + head('YBC ' + p.st, esc(p.name), esc(p.addr) + ', ' + esc(p.city)) + (p.blurb ? '<p class="lede" style="margin-bottom:20px">' + esc(p.blurb) + '</p>' : '') +
        '<div class="split split--w" style="align-items:start"><div>' + pic('photos/' + f[0][0], f[0][1], f[0][2], f[0][3], true) + (f.length > 1 ? '<div class="g3" style="margin-top:10px;grid-template-columns:repeat(3,1fr);gap:10px">' + f.slice(1).map(function (x) { return pic('photos/' + x[0], 4, 3, x[3], true, x[0] === 'mo-tunnel' ? '50% 62%' : ''); }).join('') + '</div>' : '') + '</div><div><p class="lab">What is inside</p><ul class="tick">' + p.features.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p style="margin-top:14px"><b>High school field:</b> ' + esc(p.hs) + '<br><b>Youth fields:</b> ' + esc(p.youth) + '</p><div class="btns"><a class="btn btn--sm" href="' + p.map + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--sm btn--ghost" href="#join">Membership</a></div></div></div>'); }).join('') +
      '<section class="sec sec--dark stripes" id="join"><div class="wrap"><div class="split" style="align-items:start"><div>' + eyebrow('Courtyard membership') + '<h2>' + money(M.price) + ' a month. No contract.</h2><p class="lede" style="margin-top:12px">Baseball and softball memberships include access to the Courtyard Training Center in Grain Valley, ' + esc(M.hours) + '. Your phone is your key.</p><ul class="tick"><li>1 membership tunnel available at all times</li><li>Month to month</li><li>Baseballs and softballs on hand</li></ul></div>' +
      '<form class="form" data-form="member" novalidate><div><p class="lab">Membership</p><div class="seg" id="m_sport">' + ['Baseball', 'Softball'].map(function (s, i) { return '<button type="button" class="opt" data-sport="' + s + '" aria-pressed="' + (i === 0) + '">' + s + '<small>' + money(M.price) + ' per month</small></button>'; }).join('') + '</div></div><div class="f2">' + field('m_player', 'Player name', 'text', 'required') + field('m_parent', 'Parent or guardian name', 'text', 'required') + '</div><div class="f2">' + field('m_email', 'Email for the door key', 'email', 'required') + field('m_phone', 'Mobile phone', 'tel', 'required') + '</div><p class="err" hidden></p><button class="btn btn--white" type="submit">Start membership</button>' + formNote() + '</form></div></div></section>' +
      sec('', '<div class="split" style="align-items:start"><div>' + head('Membership', 'Questions') + '<div class="faq">' + M.faq.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div><p class="src">From the club\'s memberships page.</p></div><div>' + head('Partners', 'Strength and care') + '<div class="stack">' + D.partners.map(function (p) { return '<div class="card"><span class="tag tag--lav">' + p.st + '</span><h3 style="margin-top:8px;font-size:26px">' + esc(p.name) + '</h3><p>' + esc(p.text) + '</p>' + (p.flyer ? '<a class="more" href="img/flyers/' + p.flyer + '.webp" data-full="img/flyers/' + p.flyer + '.webp" data-cap="YBC and Upward flyer">See the flyer</a>' : '') + '</div>'; }).join('') + '</div></div></div>') +
      sec('sec--soft', '<div class="split"><div>' + eyebrow('Tunnel rental') + '<h2>Need the space to yourself?</h2><p class="lede" style="margin-top:12px">Members only rent a tunnel for private or group instruction, or when they need the space exclusively.</p></div><form class="form" data-form="rental" novalidate><div class="f2">' + select('k_loc', 'Facility', ['Missouri (Grain Valley)', 'Kansas (De Soto)']) + select('k_what', 'Space', ['Hitting tunnel', 'Bullpen', 'Data tunnel', 'Turf field']) + '</div><div class="f2">' + field('k_date', 'Date', 'date', 'required') + select('k_len', 'Length', ['30 minutes', '1 hour', '90 minutes', '2 hours']) + '</div><div class="f2">' + field('k_name', 'Your name', 'text', 'required') + field('k_phone', 'Mobile phone', 'tel', 'required') + '</div><p class="err" hidden></p><button class="btn" type="submit">Request the space</button><p class="form__note">Rental rates are not posted by the club, so none are shown. Sample form, nothing is sent.</p></form></div>');
  };

  P.coaches = function () {
    return ph('Coaches', 'One of the largest and most experienced coaching staffs in the region.', 'Coaches') +
      sec('', '<div class="nums">' + D.staffNumbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div><p class="src">From the club\'s coaching staff sheet.</p>') +
      sec('sec--soft', head('Club leadership', 'Directors') + '<div class="g4">' + [['Kevin Slaven', 'General Manager and High School Director'], ['Ty Butler', 'Youth Director'], ['Chris Curry', 'Middle School Director'], ['Hector Garcia', 'Director of Pitching'], ['Alicia Patten', 'Administration and Social Media']].map(function (d) { return '<div class="card" style="display:flex;gap:12px;align-items:center"><span class="ini ini--row" aria-hidden="true">' + ini(d[0]) + '</span><div><b style="font-family:var(--disp);font-size:25px;text-transform:uppercase;line-height:1;display:block">' + d[0] + '</b><span class="muted" style="font-size:14.5px">' + d[1] + '</span></div></div>'; }).join('') + '</div>') +
      sec('', head('Coaching staff', D.coaches.length + ' coaches', 'Tap a coach for playing and coaching history.') + '<div class="cch">' + D.coaches.map(function (c) { return '<div class="co" id="' + c.k + '"><div class="co__t">' + face(c) + '<div><b>' + esc(c.n) + '</b><span>' + esc(c.role) + ' / ' + esc(c.focus) + '</span><span>' + (c.alum ? '<i class="tag">YBC alumnus</i> ' : '') + (c.yrs ? '<i class="tag tag--lav">' + c.yrs + ' yr' + (c.yrs > 1 ? 's' : '') + ' with YBC</i>' : '') + '</span></div></div><details><summary>Playing and coaching history</summary><div class="co__d"><h5>Playing</h5><ul>' + c.play.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (c.coach.length ? '<h5>Coaching</h5><ul>' + c.coach.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</div></details></div>'; }).join('') + '</div><p class="src">Bios from the club\'s coaching staff sheet and coach pages. Photos are shown only where the club\'s own page pairs the photo with the coach\'s name.</p>') + cta();
  };

  P.about = function () {
    return ph('About YBC', esc(D.club.founding), 'About') +
      sec('', '<div class="split split--w"><div>' + eyebrow('Who we are') + '<h2>A college showcase organization</h2><p class="lede" style="margin-top:14px">' + esc(D.club.about) + '</p></div><div>' + pic('photos/team-studio', 960, 640, 'A YBC team on photo day', true) + '</div></div>') +
      sec('sec--pur stripes', '<div class="g2"><div>' + eyebrow('Our mission') + '<p class="lede">' + esc(D.club.mission) + '</p></div><div>' + eyebrow('Our philosophy') + '<p class="lede">' + esc(D.club.philosophy) + '</p></div></div>') +
      sec('', D.programs.map(function (p, i) { return '<div id="' + p.id + '" style="' + (i ? 'margin-top:44px;padding-top:44px;border-top:1px solid var(--line)' : '') + '"><div class="head"><div>' + eyebrow(p.ages) + '<h2>' + esc(p.name) + '</h2><p class="lede">' + esc(p.line) + '</p></div></div><p style="max-width:70ch">' + esc(p.text) + '</p>' + (p.seasons.length ? '<div class="g3" style="margin-top:16px">' + p.seasons.map(function (s) { return '<div class="card"><span class="tag tag--lav">' + s[0] + '</span><h3 style="margin-top:8px;font-size:26px">' + esc(s[1]) + '</h3><ul class="tick">' + s[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>' : '') + '</div>'; }).join('')) +
      sec('sec--soft', head('Testimonials', 'From YBC families') + '<div class="g2">' + D.quotes.map(quote).join('') + '</div>') +
      sec('', '<div class="split"><div>' + pic('photos/capes', 1600, 926, 'YBC players in purple capes along the outfield fence', true) + '</div><div>' + eyebrow('The numbers') + '<div class="nums">' + D.numbers.map(function (n) { return '<div><b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; }).join('') + '</div><p class="src">As posted on the club\'s home page.</p><div class="btns"><a class="btn" href="alumni.html">Alumni</a><a class="btn btn--ghost" href="coaches.html">Coaches</a></div></div></div>') + cta();
  };

  P.photos = function () {
    return ph('Photos', 'From the club\'s own pages. Tap any photo to open it.', 'Photos') +
      sec('', '<div class="gal">' + D.gallery.map(function (g) { return pic(g[0], g[1], g[2], g[3], true); }).join('') + '</div><p class="src">Every photo here comes from yardbaseballclub.com.</p>') +
      sec('sec--soft', head('Flyers', 'From the club') + '<div class="g4">' + D.flyers.concat([['upward', 1400, 788, 'YBC and Upward Performance flyer']]).map(function (f) { return pic('flyers/' + f[0], f[1], f[2], f[3], true); }).join('') + '</div>');
  };

  P.news = function () {
    return ph('News', 'What the club has posted lately.', 'News') + sec('', '<div class="nw">' + D.news.map(newsItem).join('') + '</div><p class="src">Rewritten from the club\'s own Facebook and Instagram posts, November and December 2026.</p>') + cta();
  };

  P.contact = function () {
    return ph('Contact', 'Call a director, or send the club a note.', 'Contact') +
      sec('', '<div class="split" style="align-items:start"><div>' + head('', 'Club staff') + '<div class="rows">' + D.contacts.map(function (c) { return '<div class="row"><div class="row__m"><b>' + esc(c.name) + '</b><span>' + esc(c.role) + '</span>' + (c.email ? '<span>' + esc(c.email) + '</span>' : '') + '</div><a class="btn btn--sm" href="' + tel(c.phone) + '" aria-label="Call ' + esc(c.name) + '">' + c.phone + '</a></div>'; }).join('') + '</div><p class="src">Names, titles and numbers as printed on the club\'s contact and winter program pages.</p><div class="chips" style="margin-top:14px">' + D.club.social.map(function (s) { return '<a class="chip" href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a>'; }).join('') + '</div></div>' +
        '<form class="form" data-form="contact" novalidate>' + head('', 'Send a note') + '<div class="f2">' + field('c_name', 'Your name', 'text', 'required') + field('c_phone', 'Mobile phone', 'tel') + '</div>' + field('c_email', 'Email', 'email', 'required') + select('c_about', 'About', ['Tryouts', 'Winter training', 'Private lessons', 'Facility membership', 'College recruiting', 'Something else']) + area('c_msg', 'Message') + '<p class="err" hidden></p><button class="btn" type="submit">Send</button>' + formNote() + '</form></div>') +
      sec('sec--soft', head('Indoor facility locations', 'Find us') + '<div class="g2">' + D.places.map(function (p) { var f = p.photos[p.id === 'mo' ? 3 : 0]; return '<div class="card" style="padding:0;overflow:hidden">' + '<div class="pic" style="aspect-ratio:' + f[1] + '/' + f[2] + ';border-radius:0"><img src="img/photos/' + f[0] + '.webp" alt="' + esc(f[3]) + '" loading="lazy"></div><div style="padding:16px 18px 18px"><span class="tag tag--lav">' + p.st + '</span><h3 style="margin-top:8px">' + esc(p.name) + '</h3><p>' + esc(p.addr) + '<br>' + esc(p.city) + '</p><a class="btn btn--sm" href="' + p.map + '" target="_blank" rel="noopener">Directions</a></div></div>'; }).join('') + '</div>');
  };

  /* render */
  app.innerHTML = '<a href="#main" style="position:absolute;left:-999px">Skip to content</a>' + header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo viewer"><button class="lb__x" type="button" aria-label="Close">X</button><img alt=""><button class="lb__p" type="button" aria-label="Previous photo">&lsaquo;</button><button class="lb__n" type="button" aria-label="Next photo">&rsaquo;</button><p class="lb__c"></p></div>';

  /* menu */
  var menu = document.querySelector('.menu'), burger = document.querySelector('.burger');
  function setMenu(open) { menu.hidden = !open; burger.setAttribute('aria-expanded', open); document.documentElement.classList.toggle('noscroll', open); if (open) menu.querySelector('.menu__x').focus(); }
  burger.addEventListener('click', function () { setMenu(true); });
  menu.querySelector('.menu__x').addEventListener('click', function () { setMenu(false); burger.focus(); });

  /* lightbox */
  var lb = document.querySelector('.lb'), lbi = lb.querySelector('img'), lbc = lb.querySelector('.lb__c'), set = [], at = 0;
  function show(i) { at = (i + set.length) % set.length; lbi.src = set[at][0]; lbi.alt = set[at][1]; lbc.textContent = set[at][1]; }
  function openLb(el) { set = []; document.querySelectorAll('[data-full]').forEach(function (x) { var s = x.getAttribute('data-full'); if (!set.some(function (y) { return y[0] === s; })) set.push([s, x.getAttribute('data-cap') || '']); }); var s = el.getAttribute('data-full'); lb.hidden = false; show(set.map(function (y) { return y[0]; }).indexOf(s)); document.documentElement.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); var one = set.length < 2; lb.querySelector('.lb__p').hidden = one; lb.querySelector('.lb__n').hidden = one; }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-full]'); if (f) { e.preventDefault(); openLb(f); return; }
    if (e.target === lb || e.target.closest('.lb__x')) closeLb();
    else if (e.target.closest('.lb__p')) show(at - 1);
    else if (e.target.closest('.lb__n')) show(at + 1);
  });
  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); return; }
    if (!menu.hidden && e.key === 'Escape') setMenu(false);
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); }
  });

  /* page behaviors */
  var wf = document.getElementById('wform');
  if (wf) { winterForm(wf); document.addEventListener('click', function (e) { var a = e.target.closest('[data-pick]'); if (a) wf.pick(a.getAttribute('data-pick')); }); if (location.hash && D.winter.list.some(function (p) { return '#' + p.id === location.hash; })) { /* deep link to a program section */ } }
  var aq = document.getElementById('aq');
  if (aq) aq.addEventListener('input', function () { var v = aq.value.trim().toLowerCase(); document.querySelectorAll('#alist .yr').forEach(function (y) { var n = 0; y.querySelectorAll('[data-s]').forEach(function (r) { var ok = !v || r.getAttribute('data-s').indexOf(v) > -1; r.hidden = !ok; r.style.display = ok ? '' : 'none'; if (ok) n++; }); y.style.display = n ? '' : 'none'; }); });
  var ln = document.getElementById('l_n'), lessonN = 1;
  if (ln) {
    ln.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; lessonN = +b.dataset.n; ln.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); document.getElementById('l_sum_n').textContent = lessonN + ' lesson' + (lessonN > 1 ? 's' : ''); document.getElementById('l_sum_t').textContent = money(lessonN * D.lessons.price); });
    var lc = document.getElementById('l_coach'); lc.addEventListener('change', function () { document.getElementById('l_sum_c').textContent = lc.value; });
    document.addEventListener('click', function (e) { var a = e.target.closest('[data-coach]'); if (a) { lc.value = a.getAttribute('data-coach'); lc.dispatchEvent(new Event('change')); } });
  }
  var ms = document.getElementById('m_sport'), sport = 'Baseball';
  if (ms) ms.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (!b) return; sport = b.dataset.sport; ms.querySelectorAll('.opt').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); });

  /* every form is a sample: validate, then show a confirmation. Nothing is sent. */
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault();
    var err = f.querySelector('.err'), bad = '';
    f.querySelectorAll('[required]').forEach(function (i) { if (!bad && !i.value.trim()) { bad = 'Please fill in: ' + f.querySelector('label[for="' + i.id + '"]').textContent + '.'; i.focus(); } });
    var em = f.querySelector('input[type="email"]'); if (!bad && em && em.value && !/^\S+@\S+\.\S+$/.test(em.value)) { bad = 'That email address does not look right.'; em.focus(); }
    var kind = f.getAttribute('data-form'), v = function (id) { var x = document.getElementById(id); return x ? esc(x.value) : ''; };
    if (!bad && kind === 'winter') bad = wf.check();
    if (!bad && kind === 'register' && !(document.getElementById('r_ok1').checked && document.getElementById('r_ok2').checked)) bad = 'Please tick both agreements.';
    if (bad) { err.textContent = bad; err.hidden = false; return; }
    var html;
    if (kind === 'winter') { var st = wf._state; html = done('You are on the list, ' + v('w_first') + '.', ['<b>' + (st.S.mem === 'm' ? 'YBC member' : 'Nonmember') + ', ' + (st.S.loc === 'MO' ? 'Courtyard, Grain Valley' : 'De Soto') + '</b>', st.lines.map(function (l) { return esc(l[0]) + ': ' + money(l[1]); }).join('<br>'), '<b>Total with 3% service fee: ' + money(st.total) + '</b>']); wf.innerHTML = html; wf.querySelector('.done').scrollIntoView({ block: 'start' }); wf.querySelector('.done').focus({ preventScroll: true }); return; }
    if (kind === 'tryout') html = done('Tryout request ready, ' + v('t_first') + '.', [v('t_age') + ', ' + v('t_loc') + '.', 'A director would call ' + v('t_parent') + ' at ' + v('t_phone') + ' to set up a private tryout.']);
    else if (kind === 'register') html = done('Welcome to ' + v('r_team') + ', ' + v('r_first') + '.', ['Registration for the 2026 to 2027 season is filled out. The club would follow up with fees and uniform ordering.']);
    else if (kind === 'lesson') html = done('Lesson request ready.', ['<b>' + v('l_coach') + '</b>, ' + v('l_focus').toLowerCase() + ', ' + v('l_loc') + '.', lessonN + ' lesson' + (lessonN > 1 ? 's' : '') + ' at ' + money(D.lessons.price) + ' each: <b>' + money(lessonN * D.lessons.price) + '</b>.']);
    else if (kind === 'member') html = done(sport + ' membership ready.', ['<b>' + money(D.membership.price) + ' per month</b>, month to month, for ' + v('m_player') + '.', 'The door key would be emailed to ' + v('m_email') + '.']);
    else if (kind === 'rental') html = done('Space request ready.', [v('k_what') + ', ' + v('k_len') + ', ' + v('k_loc') + '.', 'The club would confirm the time and the rate with ' + v('k_name') + '.']);
    else html = done('Thanks, ' + v('c_name') + '.', ['Your note about ' + v('c_about').toLowerCase() + ' is ready to go.']);
    var box = document.createElement('div'); box.innerHTML = html; f.replaceWith(box.firstChild); var d = document.querySelector('.done'); d.scrollIntoView({ block: 'center' }); d.focus({ preventScroll: true });
  });
})();

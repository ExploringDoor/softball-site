/* Georgia Liberty Baseball sample site */
(function () {
  var D = window.GL, L = window.GL_LISTS, C = D.club, page = document.body.getAttribute('data-page'), app = document.getElementById('app');
  var q = new URLSearchParams(location.search);
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function by(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function tel(p) { return 'tel:+1' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:+1' + p.replace(/\D/g, ''); }
  function last(n) { var p = n.replace(/ Jr$/, '').split(' '); return p.slice(1).join(' '); }
  var AL = L.alumni.map(function (a) { return { id: a[0], name: a[1], col: a[2], yr: a[3], pos: a[4], img: a[5], cw: a[6], ch: a[7] }; });
  var POS = { C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', OF: 'Outfield', RHP: 'Right handed pitcher', LHP: 'Left handed pitcher', MIF: 'Middle infield' };
  var NAV = [['teams', 'Teams'], ['schedule', 'Schedule'], ['tryouts', 'Tryouts'], ['camps', 'Camps'], ['commits', 'Commits'], ['players', 'Players'], ['coaches', 'Coaches'], ['contact', 'Contact']];
  var MORE = [['facility', 'Facility'], ['photos', 'Photos'], ['news', 'News'], ['register', 'National and Scout Team']];
  var trim = '<i class="trim" aria-hidden="true"></i>';

  function header() {
    var cur = { team: 'teams', player: 'players' }[page] || page;
    var a = function (n) { return '<a href="' + n[0] + '.html"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; };
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap top__in"><a class="top__logo" href="index.html" aria-label="Georgia Liberty Baseball home"><img src="img/logo.webp" width="570" height="640" alt="Georgia Liberty Baseball"></a>' +
      '<nav class="top__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav><a class="btn btn--red top__cta" href="tryouts.html">Try out</a><button class="top__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span aria-hidden="true"></span><em>Menu</em></button></div>' + trim + '</header>' +
      '<div class="sheet" id="sheet" hidden><nav aria-label="Menu">' + [['index', 'Home']].concat(NAV).map(a).join('') + '</nav><nav class="sheet__more" aria-label="More pages">' + MORE.map(a).join('') + '</nav><p><a href="' + tel(C.jesse.phone) + '">Call Jesse ' + C.jesse.phone + '</a></p></div>';
  }
  function footer() {
    return '<footer class="foot">' + trim + '<div class="wrap foot__in"><img src="img/logo.webp" width="570" height="640" alt="" loading="lazy"><div class="foot__b"><nav aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '.html">' + n[1] + '</a>'; }).join('') + '</nav><p><a href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a> <a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> <a href="' + C.x + '" target="_blank" rel="noopener">X</a> <a href="mailto:' + C.jesse.email + '">' + C.jesse.email + '</a></p><p class="foot__s">Sample site built for Georgia Liberty Baseball by Main Line Web Design. Not the club\'s official site.</p></div></div></footer>';
  }

  /* pieces */
  function head(t, p) { return '<section class="ph"><div class="wrap"><h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>'; }
  function sec(cls, html, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + html + '</div></section>'; }
  function h2(t, link) { return '<div class="h"><h2>' + t + '</h2>' + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function field(id, label, type, req, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></div>'; }
  function select(id, label, opts, req) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '>' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></div>'; }
  function radios(name, opts, on) { return '<div class="seg" role="radiogroup">' + opts.map(function (o, i) { return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (i === on ? ' checked' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div>'; }
  function checks(name, opts) { return '<div class="seg">' + opts.map(function (o) { return '<label><input type="checkbox" name="' + name + '" value="' + o + '"><span>' + o + '</span></label>'; }).join('') + '</div>'; }
  var SAMPLE = '<p class="fine">Sample form. Nothing you type here is sent.</p>';
  var CPOS = ['Pitcher', 'Catcher', 'SS', '2B', '3B', '1B', 'OF'];

  function jersey(t) { return '<a class="jt' + (t.tag === 'Scout' || t.tag === 'Upperclass' ? ' jt--w' : t.tag === 'Krock' ? ' jt--n' : '') + '" href="team.html?t=' + t.id + '" aria-label="' + t.name + '"><span class="jt__name">' + t.tag + '</span><span class="jt__num">' + t.num + '</span><span class="jt__meta">' + (L.rosters[t.id] ? L.rosters[t.id].length + ' players' : 'Roster soon') + '</span></a>'; }
  function commit(a) {
    var big = a.id !== 'daniel-dickey';
    return '<' + (big ? 'button type="button" data-full="img/cards/' + a.id + '.webp"' : 'div') + ' class="cc" data-y="' + a.yr + '" data-s="' + esc((a.name + ' ' + a.col).toLowerCase()) + '"><span class="cc__pic">' + (a.img ? '<img src="img/alumni/' + a.id + '.webp" width="440" height="550" alt="' + esc(a.name) + ' playing for Georgia Liberty" loading="lazy">' : '<span class="cc__ini" aria-hidden="true">' + a.name.split(' ').map(function (w) { return w[0]; }).join('') + '</span>') + '</span><span class="cc__plate"><b>' + a.name + '</b><span>' + (a.col || 'Committed') + '</span></span><span class="cc__yr">' + a.yr + (a.pos ? ' ' + a.pos : '') + '</span></' + (big ? 'button' : 'div') + '>';
  }
  function pcard(p) { return '<a class="pc" href="player.html?p=' + p.id + '" data-y="' + p.grad + '" data-p="' + (/HP$/.test(p.pos) ? 'P' : /OF/.test(p.pos) ? 'OF' : p.pos === 'C' ? 'C' : 'IF') + '" data-s="' + esc(p.name.toLowerCase()) + '"><span class="pc__j" aria-hidden="true">' + String(p.grad).slice(2) + '</span><span class="pc__b"><b>' + p.name + '</b><span>' + (POS[p.pos] || p.pos) + '. Bats/throws ' + p.bt + '</span><span class="pc__t">' + p.teams.map(function (t) { return by(D.teams, t).name; }).join(', ') + (p.commit ? '. Committed: ' + p.commit : '') + '</span></span></a>'; }
  function evRows(list, sample) { return '<ul class="ev">' + list.map(function (e) { var t = by(D.teams, e.team); return '<li data-team="' + e.team + '"><span class="ev__d">' + e.date + '</span><span class="ev__b"><b>' + e.name + '</b><span>' + e.place + (sample ? ' (sample)' : '') + '</span></span><a class="ev__t" href="team.html?t=' + e.team + '">' + t.name + '</a></li>'; }).join('') + '</ul>'; }
  function title(t) { return '<article class="ti"><div class="ti__h"><span class="ti__y">' + t.year + '</span><div><h3>' + t.name + '</h3><p>' + t.team + ' champions. ' + t.place + ', ' + t.date + '.</p></div></div><ul>' + t.games.map(function (g) { return '<li><span>' + g[0] + (g[2] ? ' <i>' + g[2] + '</i>' : '') + '</span><b>' + g[1] + '</b></li>'; }).join('') + '</ul>' + (t.partial ? '<p class="fine">Perfect Game credits the title. Scores after pool play are not posted.</p>' : '') + (t.mvp ? '<p class="ti__m">MVP: ' + t.mvp + '</p>' : '') + '</article>'; }
  function pic(n, w, h, alt, eager) { return '<button type="button" class="ph1" data-full="img/photos/' + n + '.webp"><img src="img/photos/' + n + '.webp" width="' + w + '" height="' + h + '" alt="' + alt + '"' + (eager ? '' : ' loading="lazy"') + '></button>'; }
  function fallCards(list) { return '<div class="fcs' + (list.length === 3 ? ' fcs--3' : '') + '">' + list.map(function (f) { return '<figure class="fc">' + pic(f.img, 1000, f.h, f.team + ', ' + f.name + ' ' + f.res.toLowerCase()) + '<figcaption><b>' + f.team + '</b><span>' + f.res + ', ' + f.name + '</span><i>' + f.when + (f.rec ? '. ' + f.rec : '') + '</i></figcaption></figure>'; }).join('') + '</div><p class="fine">From the club\'s Facebook page.</p>'; }
  function tryCta() { return '<section class="cta"><div class="wrap"><div><h2>Want to play for Liberty?</h2><p>Private tryouts are by request, any time of year. Tell us the player\'s age and position and Jesse or Jake will set one up.</p></div><div class="row"><a class="btn btn--red" href="tryouts.html">Request a tryout</a><a class="btn btn--line" href="' + sms(C.jesse.phone) + '">Text Jesse</a></div></div></section>'; }

  var P = {};
  P.home = function () {
    var total = AL.length;
    return '<section class="hero"><picture><source media="(min-width:900px)" srcset="img/photos/pitcher.webp"><img src="img/photos/liberty-33.webp" width="994" height="1600" alt="Georgia Liberty player in a powder blue Liberty jersey" fetchpriority="high"></picture><div class="hero__band">' + trim + '<div class="wrap hero__in"><div><h1><span>Georgia</span> <span>Liberty</span></h1><p>Travel baseball in Gwinnett County. Eight teams for 2027, and 158 college commitments listed by Perfect Game.</p></div><div class="row"><a class="btn btn--red" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Try out</a></div></div></div></section>' +
      '<section class="next"><div class="wrap"><div class="next__d"><b>Jan 4</b><span>to 6</span></div><div class="next__b"><h2>Catching Camp</h2><p>Ages 9U to 16U, 4 to 6 PM, Mulberry River Sports Complex. $85.</p></div><a class="btn btn--navy" href="camps.html">Sign up</a></div></section>' +
      '<section class="cel">' + pic('home-plate', 984, 880, 'Georgia Liberty players celebrate at home plate') + '<div class="cel__t"><h2>Home plate, June 2026</h2><p>Liberty players celebrate at the plate. Three Liberty teams have won tournaments since August.</p><div class="row"><a class="btn btn--line" href="photos.html">More photos</a></div></div></section>' +
      sec('', h2('2027 teams', ['teams.html', 'All teams']) + '<div class="jts">' + D.teams.map(jersey).join('') + '</div>') +
      sec('', h2('This fall\'s champions', ['schedule.html#fall', 'All results']) + fallCards(D.fall.slice(0, 3)), 'fall') +
      sec('sec--powder', h2('Liberty players in college', ['commits.html', 'See all ' + total]) + '<div class="ccs">' + D.homeAlumni.map(function (i) { return commit(by(AL, i)); }).join('') + '</div>') +
      sec('', '<div class="two two--b"><div>' + h2('Five Perfect Game titles', ['schedule.html', 'All results']) + '<p class="lead">Plus six runner up and twelve third place finishes since 2022.</p><ul class="tl">' + D.titles.map(function (t) { return '<li><b>' + t.year + '</b><span>' + t.name + '<i>' + t.team + (t.mvp ? ', MVP ' + t.mvp : '') + '</i></span></li>'; }).join('') + '</ul></div><div>' + pic('huddle', 1800, 1398, 'Georgia Liberty players in a huddle by the dugout') + '</div></div>') +
      sec('sec--navy', '<div class="two"><div>' + pic('cages-inside', 1500, 1125, 'Indoor batting cages at Mulberry River Sports Complex') + '</div><div><h2>Cages open 24/7 for Liberty players</h2><p>Every Liberty player can use the indoor cages at Mulberry River Sports Complex in Hoschton, day or night. Ask for the access code and go hit.</p><a class="btn btn--line" href="facility.html">See the facility</a></div></div>') +
      sec('', h2('Who runs it', ['coaches.html', 'All coaches']) + '<div class="staff">' + D.coaches.slice(0, 2).map(function (c) { return '<a class="st" href="coaches.html#' + c.id + '"><img src="img/coaches/' + c.id + '.webp" width="480" height="600" alt="' + c.name + '" loading="lazy"><div><h3>' + c.name + '</h3><b>' + c.role + '</b><p>' + c.short + '</p></div></a>'; }).join('') + '</div><blockquote class="qt"><p>\u201C' + D.quote.text + '\u201D</p><cite>' + D.quote.by + '</cite></blockquote>') + tryCta();
  };

  P.teams = function () {
    var grp = function (g) { return D.teams.filter(function (t) { return t.group === g; }); };
    return head('Teams', 'Eight Georgia Liberty teams are listed for the 2027 season. Tap a jersey for the roster and events.') +
      sec('', '<div class="jts">' + D.teams.map(jersey).join('') + '</div>') +
      sec('sec--powder', h2('Find a player') + '<div class="fld fld--find"><label for="find">Player name</label><input id="find" type="search" placeholder="Start typing a last name" autocomplete="off"></div><ul class="fr" id="findOut"></ul><p class="fine">14U players are listed by first name and last initial.</p>') +
      sec('', h2('Also on the field this fall') + fallCards(D.fall.filter(function (f) { return f.team !== '14U Premier'; }))) +
      sec('', '<div class="two"><div><h2>Younger than 14U?</h2><p>Liberty held tryouts this fall for 9U, 11U, 12U and 13U. Those teams go here with their own jersey once they are set.</p><a class="btn btn--navy" href="tryouts.html">Ask about a younger team</a></div><div><h2>Where this comes from</h2><p>Team names, rosters and events are from the club\'s public <a href="' + C.pg + '" target="_blank" rel="noopener">Perfect Game page</a>, read December 24, 2026.</p></div></div>') + tryCta();
  };

  P.team = function () {
    var t = by(D.teams, q.get('t')) || D.teams[4], r = L.rosters[t.id], young = t.group === '14U';
    document.title = t.name + ' | Georgia Liberty Baseball';
    var ev = D.events.filter(function (e) { return e.team === t.id; }), sp = D.spring.filter(function (e) { return e.team === t.id; }), tall = t.h > t.w;
    var nums = r && r.some(function (p) { return p[0]; });
    var rows = r ? '<ul class="ros' + (nums ? '' : ' ros--nn') + '">' + r.map(function (p) {
      var o = young ? null : L.players.filter(function (x) { return x.name === p[1]; })[0], tg = o ? 'a' : 'div';
      return '<li><' + tg + (o ? ' href="player.html?p=' + o.id + '"' : '') + ' class="ros__r"><span class="ros__n">' + (p[0] || '') + '</span><span class="ros__b"><b>' + p[1] + '</b><span>' + (POS[p[2]] || p[2]) + '</span></span><span class="ros__x">' + p[3] + '</span><span class="ros__g">' + p[4] + '</span></' + tg + '></li>';
    }).join('') + '</ul>' : '<div class="soon"><p><b>This roster has not been posted yet.</b> When it is, names, numbers, positions and grad years go right here, the same as the other Liberty teams.</p><a class="btn btn--navy" href="team.html?t=17u-premier">See a full roster</a></div>';
    return '<section class="thead"><div class="wrap thead__in"><div class="thead__t"><a class="back" href="teams.html">All teams</a><h1><span class="jl">' + t.num + 'U</span> <span>' + t.tag + '</span></h1><p>2027 season. ' + (r ? r.length + ' players. ' : '') + 'Contact: ' + C.jesse.name + '.</p>' + (t.note ? '<p>' + t.note.replace(/\d+-\d+(-\d+)?/g, '<span class="nb">$&</span>') + '</p>' : '') + '<div class="row"><a class="btn btn--red" href="' + sms(C.jesse.phone) + '">Text Jesse</a><a class="btn btn--line" href="tryouts.html">Try out</a></div></div><figure class="' + (tall ? 'is-tall' : '') + '">' + pic(t.img, t.w, t.h, t.cap || 'Georgia Liberty Baseball', 1) + '<figcaption>' + (t.cap || 'Georgia Liberty club photo') + '</figcaption></figure></div></section>' +
      '<nav class="tsw" aria-label="Switch team"><div class="wrap">' + D.teams.map(function (x) { return '<a href="team.html?t=' + x.id + '"' + (x === t ? ' aria-current="page"' : '') + '>' + x.name + '</a>'; }).join('') + '</div></nav>' +
      sec('', '<div class="two two--ros"><div>' + h2('Roster') + (r ? '<div class="ros__k' + (nums ? '' : ' ros__k--nn') + '" aria-hidden="true"><span>No.</span><span>Player</span><span>B/T</span><span>Class</span></div>' : '') + rows + (r ? '<p class="fine">' + (young ? 'First name and last initial only at this age. ' : 'Tap a player for his recruiting page. ') + (nums ? 'Numbers show where one is posted.' : '') + '</p>' : '') + '</div><div>' + h2('Events') + (ev.length ? '<h3 class="sub">Fall 2026</h3>' + evRows(ev) : '') + (sp.length ? '<h3 class="sub">Spring and summer 2027 (sample)</h3>' + evRows(sp, 1) + '<p class="fine">Sample dates, to show how the schedule looks.</p>' : '') + (!ev.length && !sp.length ? '<p>No events posted for this team yet.</p>' : '') + '<a class="lnk" href="schedule.html">Full club schedule</a></div></div>') +
      (t.id === '18u-scout' ? sec('sec--powder', h2('From the 2026 Scout roster to college', ['commits.html', 'All commits']) + '<div class="ccs">' + D.scoutAlumni.map(function (i) { return commit(by(AL, i)); }).join('') + '</div>') : '') + tryCta();
  };

  P.players = function () {
    var yrs = ['2027', '2028', '2029', '2030'];
    return head('Players', 'For college coaches. ' + L.players.length + ' Liberty players from the 15U, 17U and 18U Premier rosters, by class and position.') +
      sec('', '<div class="flt"><div class="fld"><label for="q">Search by name</label><input id="q" type="search" placeholder="Last name"></div><div class="chips" id="chY" aria-label="Class"><button class="chip" aria-pressed="true" data-v="">All classes</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-v="' + y + '">' + y + '</button>'; }).join('') + '</div><div class="chips" id="chP" aria-label="Position"><button class="chip" aria-pressed="true" data-v="">All positions</button><button class="chip" aria-pressed="false" data-v="P">Pitchers</button><button class="chip" aria-pressed="false" data-v="C">Catchers</button><button class="chip" aria-pressed="false" data-v="IF">Infield</button><button class="chip" aria-pressed="false" data-v="OF">Outfield</button></div></div><p class="cnt" id="cnt" aria-live="polite"></p><div class="pcs" id="list">' + L.players.map(pcard).join('') + '</div><p id="none" hidden>No players match. Try another class or position.</p>') +
      sec('sec--navy', '<div class="two"><div><h2>What a finished page looks like</h2><p>Each player can add measurables, video links, grades and his summer schedule. The sample player shows every piece filled in.</p><a class="btn btn--line" href="player.html?p=sample">Open the sample player</a></div><div><h2>Coaches, talk to Jake</h2><p>Jake Edwards is an assistant at Oglethorpe University and handles recruiting for Liberty players.</p><div class="row"><a class="btn btn--red" href="' + tel(C.jake.phone) + '">Call ' + C.jake.phone + '</a><a class="btn btn--line" href="mailto:' + C.jake.email + '">Email Jake</a></div></div></div>');
  };

  P.player = function () {
    var S = q.get('p') === 'sample', p = S ? { name: 'Sample Player', pos: 'SS', bt: 'R/R', grad: 2028, teams: ['17u-premier'], honors: [['All Tournament Player', 'Sample event']] } : by(L.players, q.get('p')) || L.players[0];
    document.title = p.name + ' | Georgia Liberty Baseball';
    var mate = L.players.filter(function (x) { return x !== p && x.grad === p.grad; }).slice(0, 4);
    var meas = [['60 yard dash', '6.9'], ['Exit velocity', '91 mph'], ['Infield velocity', '84 mph'], ['Height', '6-0'], ['GPA', '3.7'], ['High school', 'Sample High']];
    return '<section class="pl"><div class="wrap pl__in"><div class="back2" role="img" aria-label="Jersey back reading ' + esc(last(p.name)) + ', class of ' + p.grad + '"><i class="back2__c"></i><span class="back2__n" data-len="' + last(p.name).length + '">' + last(p.name) + '</span><span class="back2__y">' + String(p.grad).slice(2) + '</span></div><div class="pl__t"><a class="back" href="players.html">All players</a><h1>' + p.name + '</h1>' + (S ? '<p class="smp">Sample page. This is not a real player and every number is made up.</p>' : '') + '<dl class="facts"><div><dt>Class</dt><dd>' + p.grad + '</dd></div><div><dt>Position</dt><dd>' + (POS[p.pos] || p.pos) + '</dd></div><div><dt>Bats / throws</dt><dd>' + p.bt.replace('/', ' / ') + '</dd></div><div><dt>Team</dt><dd>' + p.teams.map(function (t) { return '<a href="team.html?t=' + t + '">' + by(D.teams, t).name + '</a>'; }).join(', ') + '</dd></div>' + (p.commit ? '<div class="facts__w"><dt>Committed</dt><dd>' + p.commit + '</dd></div>' : '') + '</dl><div class="row"><a class="btn btn--red" href="mailto:' + C.jake.email + '?subject=' + encodeURIComponent('Georgia Liberty player: ' + p.name) + '">Ask Jake about him</a><button class="btn btn--line" id="copy" type="button">Copy link</button></div></div></div></section>' +
      sec('', '<div class="two"><div>' + h2('Honors') + (p.honors.length ? '<ul class="hon">' + p.honors.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join('') + '</ul>' : '<p>Tournament honors show here as he earns them.</p>') + '</div><div>' + h2(S ? 'Measurables (sample)' : 'Measurables and video') + (S ? '<dl class="meas">' + meas.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl><p class="fine">Players choose what to show. Families can leave any of it off.</p>' : '<p>Nothing added yet. The player and his family decide what goes here: 60 time, velocities, video links and grades.</p><a class="lnk" href="player.html?p=sample">See a filled in sample</a>') + '</div></div>') +
      sec('sec--powder', h2('Class of ' + p.grad, ['players.html', 'All players']) + '<div class="pcs">' + mate.map(pcard).join('') + '</div>');
  };

  P.commits = function () {
    var yrs = ['2026', '2025', '2024', '2023', '2022', '2021'], order = { 2026: 0 };
    return head('Commits', AL.length + ' signing cards from the club, 2021 through 2026. Tap a card to open the original graphic.') +
      sec('', '<div class="flt"><div class="fld"><label for="q">Search player or college</label><input id="q" type="search" placeholder="Try Young Harris"></div><div class="chips" id="chY" aria-label="Class"><button class="chip" aria-pressed="true" data-v="">All</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-v="' + y + '">' + y + '</button>'; }).join('') + '</div></div><p class="cnt" id="cnt" aria-live="polite"></p><div class="ccs ccs--all" id="list">' + AL.slice().sort(function (a, b) { return b.yr - a.yr; }).map(commit).join('') + '</div><p id="none" hidden>No commits match that search.</p>') +
      sec('sec--navy', '<h2>' + L.more.length + ' more, from Perfect Game</h2><p>Perfect Game credits Georgia Liberty with 158 college commitments. These are the ones without a signing card on the club site.</p><div class="more">' + [2027].concat(yrs.map(Number)).map(function (y) { var m = L.more.filter(function (x) { return x[2] === y; }); return m.length ? '<details' + (y === 2027 ? ' open' : '') + '><summary>Class of ' + y + ' <span>' + (m.length + (y === 2027 ? 1 : 0)) + '</span></summary><ul>' + (y === 2027 ? [['Michael Purvis', 'Thomas University', 2027, 'LHP']] : []).concat(m).map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span><i>' + x[3] + '</i></li>'; }).join('') + '</ul></details>' : ''; }).join('') + '</div><p class="fine">Read from the public Perfect Game commitment list on December 24, 2026.</p>') + tryCta();
  };

  P.schedule = function () {
    var ts = D.teams.filter(function (t) { return D.events.concat(D.spring).some(function (e) { return e.team === t.id; }); });
    return head('Schedule and results', 'Every team on one page. Pick a team to see only its events.') +
      sec('', '<div class="chips" id="chT"><button class="chip" aria-pressed="true" data-v="">All teams</button>' + ts.map(function (t) { return '<button class="chip" aria-pressed="false" data-v="' + t.id + '">' + t.name + '</button>'; }).join('') + '</div><div class="two two--ev" id="evs"><div><h2>Coming up</h2><ul class="ev"><li><span class="ev__d">Jan 4 to 6</span><span class="ev__b"><b>Catching Camp</b><span>Mulberry River Sports Complex, 4 to 6 PM</span></span><a class="ev__t" href="camps.html">Sign up</a></li></ul><h3 class="sub">Spring and summer 2027 (sample)</h3>' + evRows(D.spring, 1) + '<p class="fine">Sample dates. The club\'s real spring schedule drops in here.</p></div><div><h2>Fall 2026</h2>' + evRows(D.events) + '<p class="fine">Events from each team\'s Perfect Game page.</p></div></div>') +
      sec('', h2('This fall') + fallCards(D.fall), 'fall') +
      sec('sec--powder', h2('Perfect Game champions') + '<div class="tis">' + D.titles.map(title).join('') + '</div>') +
      sec('', '<div class="two"><div><h2>Runner up</h2><ul class="fin">' + D.seconds.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul></div><div><h2>Third place</h2><ul class="fin">' + D.thirds.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul></div></div><p class="fine">These are highlights, not every game. Source: Georgia Liberty\'s Perfect Game page, December 24, 2026.</p>') + tryCta();
  };

  P.tryouts = function () {
    return head('Tryouts', 'Fall tryouts for 2027 are finished. Private tryouts are open by request.') +
      sec('', '<div class="two two--form"><form class="form sample-form"><h2>Request a private tryout</h2><div class="step">Player\'s age group for 2027</div>' + radios('t_age', ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'], 6) + '<div class="step">Positions</div>' + checks('t_pos', CPOS) + '<div class="g2">' + field('t_pn', 'Player name', 'text', 1) + field('t_dob', 'Date of birth', 'date', 1) + '</div><div class="g2">' + field('t_gy', 'Graduation year', 'text', 1, 'inputmode="numeric" maxlength="4"') + field('t_hs', 'Current or future high school') + '</div><div class="g2">' + field('t_gn', 'Parent name', 'text', 1) + field('t_ph', 'Parent mobile', 'tel', 1) + '</div>' + field('t_em', 'Parent email', 'email', 1) + '<button class="btn btn--red" type="submit">Request a tryout</button>' + SAMPLE + '</form><div><figure class="sidepic">' + pic('team-16u', 722, 1400, 'Georgia Liberty hitter in powder blue', 1) + '</figure></div></div>') +
      sec('sec--powder', h2('This fall\'s tryouts') + '<ul class="ev"><li><span class="ev__d">Nov 11</span><span class="ev__b"><b>9U</b><span>Dacula Park, Field 2, 6:30 to 8:30 PM</span></span><span class="ev__t">Finished</span></li><li><span class="ev__d">Nov 17</span><span class="ev__b"><b>High school</b><span>Mulberry River Sports Complex, 6:00 to 7:00 PM</span></span><span class="ev__t">Finished</span></li><li><span class="ev__d">Dec 1</span><span class="ev__b"><b>Middle school, 11U to 14U</b><span>Dacula Park. 11U and 12U at 6:00 PM on Field 5, 13U and 14U at 7:30 PM on Field 1</span></span><span class="ev__t">Finished</span></li></ul><p class="fine">On the live site a tryout moves itself to finished the day after, so a family never signs up for a date that has passed.</p>') +
      sec('', '<div class="two"><div><h2>High school players</h2><p>Liberty also takes registrations for its National Team and its Scout Team.</p><a class="btn btn--navy" href="register.html">National and Scout Team</a></div><div><h2>Questions first?</h2><p>Call or text either cofounder.</p><div class="row"><a class="btn btn--navy" href="' + tel(C.jesse.phone) + '">Jesse ' + C.jesse.phone + '</a><a class="btn btn--navy" href="' + tel(C.jake.phone) + '">Jake ' + C.jake.phone + '</a></div></div></div>');
  };

  P.register = function () {
    return head('National and Scout Team', 'Fill out one form and the club will contact you. No payment on this page.') +
      sec('', '<div class="two two--form"><form class="form sample-form" id="regForm"><div class="step">Which team</div>' + radios('r_team', ['National Team', 'Scout Team'], 0) + '<div class="g2">' + field('r_pn', 'Player name', 'text', 1) + field('r_pp', 'Player mobile', 'tel', 1) + '</div><div class="g2">' + select('r_gy', 'Grad class', ['2027', '2028', '2029', '2030'], 1) + field('r_hs', 'High school', 'text', 1) + '</div><div class="step">Positions</div>' + checks('r_pos', CPOS) + '<div id="regCommit" hidden>' + field('r_cs', 'Commitment school') + '</div><div class="g2">' + field('r_gn', 'Parent name', 'text', 1) + field('r_gp', 'Parent mobile', 'tel', 1) + '</div><div class="g2">' + field('r_em', 'Parent email', 'email', 1) + field('r_st', 'State', 'text', 1) + '</div><button class="btn btn--red" type="submit">Send registration</button>' + SAMPLE + '</form><div><figure class="sidepic">' + pic('red-helmet', 1280, 1600, 'Georgia Liberty hitter', 1) + '</figure><p class="lead">The 2023 Scout team won the PG East World Series and went 11-2 in Perfect Game events.</p><a class="lnk" href="team.html?t=18u-scout">18U Scout team page</a></div></div>');
  };

  P.camps = function () {
    return head('Camps and workouts', 'Catching Camp runs January 4 to 6. Pick your sessions, see the total, done.') +
      sec('', '<div class="two two--form"><form class="form sample-form" id="campForm"><div class="step"><b>1</b> Player\'s age group</div>' + radios('c_age', D.campAges, 3) + '<div class="step"><b>2</b> Tap the sessions you want</div><div class="ops">' + D.camps.map(function (c, i) { return '<label class="op"><input type="checkbox" name="c_pick" value="' + c.id + '"' + (i === 0 ? ' checked' : '') + '><span class="op__k" aria-hidden="true"></span><span class="op__b"><b>' + c.name + '</b><span>' + c.when + '</span><span>' + c.time + '</span><span>' + c.where + '</span>' + (c.open ? '' : '<i>Ran in December. Sample, left on to show a multi week signup.</i>') + '</span><strong>$' + c.price + '</strong></label>'; }).join('') + '</div><div class="step"><b>3</b> Player and parent</div><div class="g2">' + field('c_pn', 'Player name', 'text', 1) + field('c_gn', 'Parent name', 'text', 1) + '</div><div class="g2">' + field('c_ph', 'Parent mobile', 'tel', 1) + field('c_em', 'Parent email', 'email', 1) + '</div><div class="sum" aria-live="polite"><div id="sumL"></div><div class="sum__t"><span>Total</span><b id="sumT"></b></div></div><p class="err" id="campErr" hidden>Pick at least one session.</p><button class="btn btn--red" type="submit">Sign up</button>' + SAMPLE + '</form><div class="campside"><figure class="sidepic"><img src="img/alumni/harry-bouldin.webp" width="440" height="550" alt="Harry Bouldin catching for Georgia Liberty"><figcaption>Harry Bouldin, class of 2024, Gordon State College</figcaption></figure></div></div>') +
      sec('sec--powder', '<div class="two"><div><h2>Catching Camp</h2><dl class="facts facts--l"><div><dt>Dates</dt><dd>January 4 to 6</dd></div><div><dt>Time</dt><dd>4:00 to 6:00 PM</dd></div><div><dt>Ages</dt><dd>9U to 16U</dd></div><div><dt>Price</dt><dd>$85</dd></div><div class="facts__w"><dt>Where</dt><dd>Mulberry River Sports Complex, 1675 Highway 211, Hoschton</dd></div></dl></div><div><h2>Winter Workouts</h2><p>Three weeks, three nights a week: fielding, then pitching, then hitting. $85 a week, or $200 for all three. This winter\'s ran November 30 to December 19.</p><p>Mondays and Thursdays 6:00 to 8:00 PM, Saturdays 10:00 AM to noon.</p></div></div>') +
      sec('', h2('Liberty catchers in college', ['commits.html', 'All commits']) + '<div class="ccs">' + ['bryson-dempsey', 'mason-anderson', 'sam-humphrey', 'hayden-biles'].map(function (i) { return commit(by(AL, i)); }).join('') + '</div>');
  };

  P.facility = function () {
    return head('Indoor facility', 'Batting cages at Mulberry River Sports Complex, open around the clock for Liberty players.') +
      sec('', '<div class="fac">' + pic('cages-inside', 1500, 1125, 'Inside the batting cages', 1) + pic('cages-lane', 1500, 1125, 'Batting cage lane with turf and plate', 1) + pic('cages-outside', 1500, 1125, 'Outside of the batting cage building') + '</div><div class="two two--form"><div><h2>Get in and hit</h2><p>All Georgia Liberty players have 24/7 access to the indoor cages, on top of team practices. Request the access code once and use the cages when it suits you, all year, whatever the weather.</p><dl class="facts facts--l"><div class="facts__w"><dt>Address</dt><dd>Mulberry River Sports Complex<br>1675 Highway 211, Hoschton, GA 30548</dd></div><div class="facts__w"><dt>Access requests</dt><dd><a href="mailto:' + C.facilityEmail + '?subject=Indoor%20Facility%20Access%20Request">' + C.facilityEmail + '</a></dd></div></dl><a class="btn btn--navy" href="https://www.google.com/maps/search/?api=1&query=1675+Highway+211+Hoschton+GA+30548" target="_blank" rel="noopener">Open in Maps</a></div><form class="form sample-form"><h2>Request the access code</h2>' + field('f_pn', 'Player name', 'text', 1) + select('f_tm', 'Team', D.teams.map(function (t) { return t.name; })) + field('f_gn', 'Parent name', 'text', 1) + field('f_ph', 'Parent mobile', 'tel', 1) + '<button class="btn btn--red" type="submit">Request access</button>' + SAMPLE + '</form></div>') + tryCta();
  };

  P.coaches = function () {
    return head('Coaches', 'Georgia Liberty was cofounded by Jake Edwards and Jesse Bailey.') +
      sec('', '<div class="cos">' + D.coaches.map(function (c) { return '<article class="co" id="' + c.id + '"><div class="co__p">' + (c.img ? '<img src="img/coaches/' + c.id + '.webp" width="480" height="600" alt="' + c.name + '"' + (c.id === 'jake-edwards' ? '' : ' loading="lazy"') + '>' : '<span class="cc__ini" aria-hidden="true">' + c.name.split(' ').map(function (w) { return w[0]; }).join('') + '</span>') + '</div><div><h2>' + c.name + '</h2><b>' + c.role + '</b><ul>' + c.bio.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' + (c.id === 'jake-edwards' ? '<a class="lnk" href="' + tel(C.jake.phone) + '">' + C.jake.phone + '</a>' : c.id === 'jesse-bailey' ? '<a class="lnk" href="' + tel(C.jesse.phone) + '">' + C.jesse.phone + '</a>' : '') + '</div></article>'; }).join('') + '</div>') +
      sec('sec--powder', '<div class="two two--b"><div><h2>Our mission</h2><p class="lead">' + D.mission + '</p></div><div>' + pic('huddle', 1800, 1398, 'Georgia Liberty players in a huddle') + '</div></div>') + tryCta();
  };

  P.photos = function () {
    var A = ['matthew-lyons', 'dale-towe', 'owen-primm', 'will-moffit', 'tyson-harmon', 'jp-allen', 'carter-van-orden', 'ryan-bruce', 'stephen-clark', 'bryson-dempsey', 'coy-argo', 'manuel-prados'];
    return head('Photos', 'Tap any photo to open it.') + sec('', '<div class="mas">' + D.gallery.map(function (g, i) { return pic(g[0], g[1], g[2], g[3] || 'Georgia Liberty Baseball', i < 2); }).join('') + '</div>') +
      sec('sec--powder', h2('Alumni in Liberty blue', ['commits.html', 'See everyone']) + '<div class="ccs">' + A.map(function (i) { return commit(by(AL, i)); }).join('') + '</div>');
  };

  P.news = function () {
    return head('News') + sec('', '<div class="nws">' + D.news.map(function (n) { return '<article class="nw"><img src="img/' + n.img[0] + '.webp" alt="' + n.img[1] + '" loading="lazy"><div><span>' + n.date + '</span><h2>' + n.title + '</h2><p>' + n.text + '</p><a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a></div></article>'; }).join('') + '</div>') + tryCta();
  };

  P.contact = function () {
    var w = function (c, role) { return '<div class="ct"><h2>' + c.name + '</h2><p>' + role + '</p><a href="' + tel(c.phone) + '">' + c.phone + '</a><a href="mailto:' + c.email + '">' + c.email + '</a><div class="row"><a class="btn btn--red" href="' + tel(c.phone) + '">Call</a><a class="btn btn--navy" href="' + sms(c.phone) + '">Text</a></div></div>'; };
    return head('Contact', 'Call, text or email the two people who run the club.') + sec('', '<div class="cts">' + w(C.jesse, 'Teams, tryouts and registration') + w(C.jake, 'Player development and college recruiting') + '</div>') +
      sec('sec--powder', '<div class="two two--form"><form class="form sample-form"><h2>Send a message</h2>' + field('m_n', 'Your name', 'text', 1) + '<div class="g2">' + field('m_p', 'Mobile', 'tel') + field('m_e', 'Email', 'email', 1) + '</div>' + select('m_a', 'About', ['Tryouts', 'A team', 'Camps and workouts', 'Facility access', 'College recruiting', 'Something else']) + '<div class="fld"><label for="m_m">Message</label><textarea id="m_m" rows="4" required></textarea></div><button class="btn btn--red" type="submit">Send</button>' + SAMPLE + '</form><div><h2>Where we play</h2><p><b>Mulberry River Sports Complex</b><br>1675 Highway 211, Hoschton, GA 30548<br>Indoor cages, camps, high school tryouts</p><p><b>Dacula Park</b><br>Dacula, Georgia<br>Youth tryouts and winter workouts</p><p class="soc"><a class="lnk" href="' + C.ig + '" target="_blank" rel="noopener">Instagram</a> <a class="lnk" href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> <a class="lnk" href="' + C.x + '" target="_blank" rel="noopener">X</a></p></div></div>');
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-label="Photo"><button class="lb__x" type="button">Close</button><img alt=""><div class="lb__n"><button type="button" data-d="-1">Previous</button><button type="button" data-d="1">Next</button></div></div>';
  if (location.hash) { var hs = document.getElementById(location.hash.slice(1)); if (hs) hs.scrollIntoView(); }
  var $ = function (i) { return document.getElementById(i); }, all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* menu */
  var mb = $('menuBtn'), sheet = $('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* filters */
  function press(box, b) { all('.chip', box).forEach(function (c) { c.setAttribute('aria-pressed', c === b); }); }
  var list = $('list');
  if (list) {
    var y = '', ps = '';
    var run = function () {
      var s = $('q').value.trim().toLowerCase(), n = 0;
      Array.prototype.forEach.call(list.children, function (el) { var ok = (!y || el.getAttribute('data-y') === y) && (!ps || el.getAttribute('data-p') === ps) && (!s || el.getAttribute('data-s').indexOf(s) > -1); el.hidden = !ok; if (ok) n++; });
      $('cnt').textContent = n + (page === 'commits' ? (n === 1 ? ' commit' : ' commits') : (n === 1 ? ' player' : ' players')); $('none').hidden = n > 0;
    };
    $('q').addEventListener('input', run);
    $('chY').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { y = b.getAttribute('data-v'); press($('chY'), b); run(); } });
    if ($('chP')) $('chP').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { ps = b.getAttribute('data-v'); press($('chP'), b); run(); } });
    run();
  }
  if ($('chT')) $('chT').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; var v = b.getAttribute('data-v'); press($('chT'), b); all('#evs li[data-team]').forEach(function (l) { l.hidden = !!v && l.getAttribute('data-team') !== v; }); });
  if ($('find')) {
    var idx = []; Object.keys(L.rosters).forEach(function (k) { L.rosters[k].forEach(function (p) { idx.push([p[1], k, p[2]]); }); });
    $('find').addEventListener('input', function () { var s = this.value.trim().toLowerCase(), m = s ? idx.filter(function (r) { return r[0].toLowerCase().indexOf(s) > -1; }).slice(0, 12) : []; $('findOut').innerHTML = s && !m.length ? '<li>No player by that name on a posted roster.</li>' : m.map(function (r) { return '<li><a href="team.html?t=' + r[1] + '"><b>' + r[0] + '</b><span>' + by(D.teams, r[1]).name + '</span></a></li>'; }).join(''); });
  }
  var sw = document.querySelector('.tsw a[aria-current]'); if (sw) { var box = sw.parentNode; box.scrollLeft = sw.offsetLeft - box.offsetLeft - 16; }

  /* camp total: $85 each, $200 when all three winter weeks are picked */
  var cf = $('campForm');
  if (cf) {
    var calc = function () {
      var ids = all('input[name=c_pick]:checked', cf).map(function (i) { return i.value; }), rows = [], tot = 0, w = ids.filter(function (i) { return i !== 'catch'; });
      if (ids.indexOf('catch') > -1) { rows.push(['Catching Camp', 85]); }
      if (w.length === 3) rows.push(['Winter Workouts, all three weeks', 200]); else w.forEach(function (i) { rows.push([by(D.camps, i).name, 85]); });
      rows.forEach(function (r) { tot += r[1]; });
      $('sumL').innerHTML = rows.length ? rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>$' + r[1] + '</b></div>'; }).join('') + (w.length === 3 ? '<p class="fine">You save $55 with all three winter weeks.</p>' : '') : '<p>Tap a session above to add it.</p>';
      $('sumT').textContent = '$' + tot; if (rows.length) $('campErr').hidden = true;
    };
    cf.addEventListener('change', calc);
    cf.addEventListener('submit', function (e) { if (!cf.querySelector('input[name=c_pick]:checked')) { e.preventDefault(); e.stopImmediatePropagation(); $('campErr').hidden = false; } });
    calc();
  }
  if ($('regForm')) $('regForm').addEventListener('change', function () { $('regCommit').hidden = this.querySelector('input[name=r_team]:checked').value !== 'Scout Team'; });
  all('.sample-form').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); f.innerHTML = '<div class="done" tabindex="-1"><h2>Got it.</h2><p>This is a sample site, so nothing was sent. On the live site this goes straight to Jesse and Jake, and the family gets a confirmation.</p></div>'; f.scrollIntoView({ block: 'center' }); f.querySelector('.done').focus({ preventScroll: true }); }); });

  /* photo viewer */
  var lb = $('lb'), li = lb.querySelector('img'), set = [], at = 0, from;
  function show(i) { at = (i + set.length) % set.length; li.src = set[at]; }
  function shut() { lb.hidden = true; li.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); if (from) from.focus({ preventScroll: true }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { from = t; set = all('[data-full]').filter(function (x) { return x.offsetParent; }).map(function (x) { return x.getAttribute('data-full'); }).filter(function (v, i, a) { return a.indexOf(v) === i; }); lb.hidden = false; show(set.indexOf(t.getAttribute('data-full'))); document.documentElement.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); return; }
    var d = e.target.getAttribute('data-d'); if (d) return show(at + +d);
    if (e.target.closest('.lb')) shut();
  });
  document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  var cp = $('copy'); if (cp) cp.addEventListener('click', function () { var ok = function () { cp.textContent = 'Link copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(ok, ok); else ok(); });
})();

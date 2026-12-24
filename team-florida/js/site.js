(function () {
  var D = window.TF, C = D.club, page = document.body.getAttribute('data-page'), app = document.getElementById('app'), P = {};
  var qs = new URLSearchParams(location.search);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  function $(id) { return document.getElementById(id); }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function tname(t) { return t.hs ? t.age + ' Team Florida' : t.age + ' ' + t.name; }
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''); }
  function coachLbl(t) { return (/ and /.test(t.coach) ? 'Coaches ' : 'Coach ') + t.coach; }
  function dash(r) { return r.replace(/-/g, '<i>-</i>'); }

  /* one entry per player, teams merged */
  var players = (function () { var m = {}, o = []; D.players.forEach(function (p) { if (m[p.n]) { m[p.n].teams.push(p.team); return; } var q = { n: p.n, pos: p.pos, bt: p.bt, gr: p.gr, no: p.no, teams: [p.team], id: slug(p.n), h: D.honors[p.n] || [] }; m[p.n] = q; o.push(q); }); return o; })();
  var SAMPLE = { n: 'Sample Player', pos: 'SS', bt: 'R/R', gr: '2029', no: '24', teams: ['16U'], id: 'sample', h: [], sample: true };

  /* the club's own jersey, with a name on the back */
  function back(kind, name, big, cls) {
    var last = name.replace(/ (Jr|IV)$/, '').split(' ').pop();
    return '<div class="jb jb--' + kind + ' ' + (cls || '') + (last.length > 9 ? ' jb--long' : '') + (String(big).length > 2 ? ' jb--3' : '') + '"><img src="img/jersey/' + { teal: 'team-florida-turquoise', black: 'team-florida-black', sky: 'los-ninos-light-blue' }[kind] + '-jersey-back.webp" alt="" width="381" height="448"><b>' + esc(last) + '</b><strong>' + esc(big) + '</strong></div>';
  }
  function jersey(t, cls) { return '<img class="' + (cls || '') + '" src="img/jersey/' + t.jersey + '.webp" alt="' + esc(tname(t)) + ' jersey" loading="lazy">'; }
  function photo(k, cap, cls, eager) {
    var g = D.photos.concat([['state-champs', 1216, 750, 'Champions, Fall 2025 GSA State Championship, Plant City'], ['tryout-flyer', 1200, 1552, 'December 2026 tryout flyer']]).filter(function (x) { return x[0] === k; })[0];
    return '<figure class="ph ' + (cls || '') + '"><button type="button" data-full="img/photos/' + (k === 'state-champs' ? 'state-champs-full' : k) + '.webp" aria-label="Open photo: ' + esc(g[3]) + '"><img src="img/photos/' + k + '.webp" width="' + g[1] + '" height="' + g[2] + '" alt="' + esc(g[3]) + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + '></button>' + (cap === false ? '' : '<figcaption>' + esc(cap || g[3]) + '</figcaption>') + '</figure>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['alumni.html', 'Alumni'], ['gear.html', 'Gear'], ['about.html', 'Club']];
  var MORE = [['news.html', 'News'], ['photos.html', 'Photos'], ['register.html', 'Register'], ['bring-your-team.html', 'Bring your team'], ['faq.html', 'Questions'], ['contact.html', 'Contact']];
  function here(h) { var f = location.pathname.split('/').pop() || 'index.html'; if (f === 'team.html') f = 'teams.html'; if (f === 'player.html') f = 'players.html'; return f === h ? ' aria-current="page"' : ''; }
  function links(a) { return a.map(function (n) { return '<a href="' + n[0] + '"' + here(n[0]) + '>' + n[1] + '</a>'; }).join(''); }
  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="top"><div class="w top__in"><a class="brand" href="index.html" aria-label="Team Florida Baseball home"><img src="img/logo.webp" width="500" height="419" alt=""><span>Team Florida<small>Baseball</small></span></a><nav class="nav" aria-label="Main">' + links(NAV) + '</nav><a class="btn btn--ink top__cta" href="tryouts.html">Try out</a><button class="menu" id="menuBtn" aria-expanded="false" aria-controls="sheet">Menu</button></div><nav class="sheet" id="sheet" hidden aria-label="Menu"><div class="w">' + links(NAV) + links(MORE) + '</div></nav><div class="cuff"></div></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="cuff"></div><div class="w foot__in"><img src="img/logo.webp" width="500" height="419" alt="Team Florida Baseball" loading="lazy"><nav aria-label="More">' + links(MORE) + '</nav><p><a href="tel:' + C.tel + '">' + C.phone + '</a> <a href="mailto:' + C.email + '">' + C.email + '</a> <a href="' + C.ig + '" rel="noopener">Instagram</a> <a href="' + C.fb + '" rel="noopener">Facebook</a></p></div><p class="w foot__s">Sample site built for Team Florida Baseball by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function sec(cls, html, id) { return '<section class="sec ' + cls + '"' + (id ? ' id="' + id + '"' : '') + '><div class="w">' + html + '</div></section>'; }
  function hd(t, more) { return '<div class="hd"><h2>' + t + '</h2>' + (more ? '<a class="more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</div>'; }
  function head(t, p, right) { return '<section class="ph1"><div class="w ph1__in"><div><h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div>' + (right || '') + '</div></section>'; }
  function fld(id, l, type, req, extra) { return '<div class="f"><label for="' + id + '">' + l + (req ? '' : ' <em>optional</em>') + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></div>'; }
  function sel(id, l, opts, req) { return '<div class="f"><label for="' + id + '">' + l + (req ? '' : ' <em>optional</em>') + '</label><select id="' + id + '" name="' + id + '"' + (req ? ' required' : '') + '>' + opts.map(function (o) { return Array.isArray(o) ? '<option value="' + o[0] + '">' + esc(o[1]) + '</option>' : '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function seg(name, opts, on) { return '<div class="seg">' + opts.map(function (o, i) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<label><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (v === on || (!on && !i) ? ' checked' : '') + '><span>' + t + '</span></label>'; }).join('') + '</div>'; }
  var FINE = '<p class="fine">Sample form. Nothing you type here is sent or saved.</p>';

  function tcard(t) {
    return '<a class="tc" href="team.html?t=' + t.id + '" data-age="' + t.age + '"><span class="tc__j">' + jersey(t) + '</span><b>' + (t.hs ? t.age : t.age + ' ' + t.name) + '</b><span>' + coachLbl(t) + '</span>' + (t.rec ? '<em>' + t.rec + '</em>' : '') + '</a>';
  }
  function evRow(e, one) {
    var d = e[1].split(' ');
    return '<li class="ev" data-t="' + e[4].join(' ') + '"><div class="ev__d"><b>' + d[0] + '</b><span>' + d.slice(1).join(' ').replace(' to ', ' & ').replace(/^(\d+) & (\d+)$/, '$1 & $2') + '</span></div><div class="ev__b"><b>' + esc(e[2]) + '</b><span>' + esc(e[3]) + '</span>' + (one ? '' : '<div class="tags">' + e[4].map(function (i) { return '<a href="team.html?t=' + i + '">' + tname(team(i)) + '</a>'; }).join('') + '</div>') + '</div></li>';
  }
  var PL = { '1st': 'Champions', '2nd': 'Runner up', '3rd': 'Third', Final: 'Finalist', Semi: 'Semifinalist' };
  function finRow(f, t) { return '<li class="fin fin--' + f[0].toLowerCase() + '"><b>' + PL[f[0]] + '</b><div>' + (t ? '<a href="team.html?t=' + t.id + '">' + tname(t) + '</a>' : '') + '<span>' + esc(f[1]) + '</span></div><i>' + f[2] + (f[3] ? '<br>' + f[3] : '') + '</i></li>'; }

  /* ---------- pages ---------- */
  P.home = function () {
    var champs = [['13u-prime', 'Santa Slam champions', '4 and 0, their third USSSA title since November'], ['9u-select', 'Santa Slam champions', '4 and 0, closing with a 10 to 1 win'], ['14u-ag', 'Youth World Championships semifinals', 'Three wins in two days at Boombah'], ['14u-los-ninos', 'Santa Slam runner up', 'Played for the 14U AA title']];
    return '<section class="hero"><div class="hero__p">' + photo('state-champs', false, '', true) + '</div><div class="hero__t"><div><h1>Central <span class="script">Florida</span> travel baseball, 9U to 16U</h1><p>13 teams for 2026 to 2027, playing out of Seminole County.</p><div class="row"><a class="btn btn--ink" href="teams.html">Find your team</a><a class="btn btn--line" href="tryouts.html">Try out</a></div></div></div></section>' +
      '<p class="hero__c w">Champions, Fall 2025 GSA State Championship, Plant City</p>' +
      sec('', hd('December 11 to 13 was a good weekend', ['schedule.html#results', 'All results']) + '<div class="wk">' + champs.map(function (c, i) { var t = team(c[0]); return '<a class="wk__c' + (i < 2 ? ' is-1' : '') + '" href="team.html?t=' + c[0] + '">' + jersey(t) + '<div><b>' + tname(t) + '</b><strong>' + c[1] + '</strong><span>' + c[2] + '</span></div></a>'; }).join('') + '</div>') +
      sec('mist', hd('Pick a jersey', ['teams.html', 'All 13 teams']) + '<div class="rack" tabindex="0" aria-label="Teams, scroll sideways">' + D.teams.map(tcard).join('') + '</div>') +
      sec('', '<div class="facts"><div><b>22</b><p>Perfect Game championships since 2020, from the Ruff Ryders, Pirates and Elite</p></div><div><b>13</b><p>former players committed to college programs, including Vanderbilt, Florida and Virginia Tech</p></div><div><b>88</b><p>Perfect Game All Tournament picks by our teams this fall</p></div><div><b>14-2-1</b><p>13U Prime in USSSA play, No. 8 in the country in points for its class</p></div></div>') +
      sec('ink', hd('They started here', ['alumni.html', 'All alumni']) + '<div class="al al--home">' + D.alumni.slice(0, 6).map(alCard).join('') + '</div><p class="fine">Commitments as listed by Perfect Game.</p>') +
      sec('', '<div class="two"><div>' + hd('Next on the calendar', ['schedule.html', 'Full schedule']) + '<ul class="evs">' + D.events.slice(0, 4).map(function (e) { return evRow(e); }).join('') + '</ul></div><div>' + hd('On the field', ['photos.html', 'All photos']) + photo('los-ninos-champs') + '</div></div>') +
      sec('mist', '<div class="two two--mid"><div class="nm__j">' + back('teal', 'Your Name', '24', 'jb--live') + '</div><div><h2>Put a name on it</h2><p>Type a name and number and see it on the club jersey.</p>' + nameForm() + '<a class="btn btn--ink" href="gear.html">Shop gear</a></div></div>') +
      sec('teal', '<div class="two two--mid"><div><h2>Coaches, bring your team</h2><p>Keep your roster, your staff and your culture. Team Florida helps with fields, tournament connections and players who are looking for a team.</p><div class="row"><a class="btn btn--ink" href="bring-your-team.html">Talk to Coach Matt</a></div></div><div class="call"><span>Questions about a team or a tryout</span><a href="tel:' + C.tel + '">' + C.phone + '</a><span>Call or text Coach Matt</span></div></div>');
  };
  function nameForm() { return '<div class="nm"><div class="f"><label for="nmN">Name</label><input id="nmN" maxlength="12" autocomplete="off" placeholder="Your name"></div><div class="f f--s"><label for="nmX">Number</label><input id="nmX" maxlength="2" inputmode="numeric" autocomplete="off" placeholder="24"></div></div>'; }

  P.teams = function () {
    var ages = D.teams.reduce(function (a, t) { if (a.indexOf(t.age) < 0) a.push(t.age); return a; }, []);
    return head('Teams', '13 teams for the 2026 to 2027 season. Open one for its roster, results and schedule.') +
      sec('mist', '<div class="chips" id="ageChips"><button aria-pressed="true" data-a="">All</button>' + ages.map(function (a) { return '<button aria-pressed="false" data-a="' + a + '">' + a + '</button>'; }).join('') + '</div><div class="rack rack--grid" id="rack">' + D.teams.map(tcard).join('') + '</div><p class="fine">Records are USSSA, except 14U AG, which is Perfect Game. Jersey pictures are from the club\'s fan gear shop.</p>') +
      sec('', '<div class="two"><div><h2>17U and 18U</h2><p>There is no 17U or 18U team right now. Register interest and a coach contacts you about evaluations and upcoming seasons.</p><a class="btn btn--ink" href="tryouts.html?age=17U">Register interest</a></div><div><h2>What the levels mean</h2><p><b>Majors</b> is the most competitive division, then <b>AAA</b>, then <b>AA</b>. A team listed as AA / AAA plays in both.</p></div></div>');
  };

  P.team = function () {
    var t = team(qs.get('t')) || D.teams[0], ros = t.hs ? D.players.filter(function (p) { return p.team === t.age; }) : t.roster, ev = D.events.filter(function (e) { return e[4].indexOf(t.id) > -1; });
    document.title = tname(t) + ' | Team Florida Baseball';
    var hasNo = ros.filter(function (p) { return p.no; }).length > ros.length * .3, hasGr = ros.some(function (p) { return p.gr; });
    var rows = ros.map(function (p) { return '<tr>' + (hasNo ? '<td class="num">' + p.no + '</td>' : '') + '<td><b>' + (t.hs ? '<a href="player.html?p=' + slug(p.n) + '">' + esc(p.n) + '</a>' : esc(p.n)) + '</b></td><td>' + p.pos + '</td><td>' + p.bt + '</td>' + (hasGr ? '<td>' + p.gr + '</td>' : '') + '</tr>'; }).join('');
    return '<section class="tm tm--' + t.jersey.split('-jersey')[0] + '"><div class="w tm__in"><div class="tm__j">' + jersey(t) + '</div><div><a class="back" href="teams.html">All teams</a><h1><span>' + t.age + '</span> ' + t.name + '</h1><p class="tm__l">' + esc(t.line) + '</p><dl class="dl"><div><dt>Coach' + (/ and /.test(t.coach) ? 'es' : '') + '</dt><dd>' + t.coach + '</dd></div>' + (t.level ? '<div><dt>Level</dt><dd>' + t.level + '</dd></div>' : '') + (t.area ? '<div><dt>Practice area</dt><dd>' + t.area + '</dd></div>' : '') + (t.rec ? '<div><dt>' + t.recBy + ' record</dt><dd>' + t.rec + '</dd></div>' : '') + '</dl><div class="row"><a class="btn btn--ink" href="tryouts.html?t=' + t.id + '">' + (t.hs ? 'Register interest' : 'Request a tryout') + '</a><a class="btn btn--line2" href="tel:' + C.tel + '">Call the club</a></div></div></div></section>' +
      (t.note ? sec('sec--slim', '<p class="note">' + t.note + '</p>') : '') +
      ((t.fin && t.fin.length) || (t.games && t.games.length) || t.rank ? sec('', '<div class="two">' + (t.fin && t.fin.length ? '<div>' + hd('Top finishes') + '<ul class="fins">' + t.fin.map(function (f) { return finRow(f); }).join('') + '</ul>' + (t.rank ? '<p class="rank">' + t.rank + '</p>' : '') + '</div>' : '') + (t.games && t.games.length ? '<div>' + hd('Recent wins') + '<ul class="gms">' + t.games.map(function (g) { return '<li><i>' + g[0] + '</i><span>' + esc(g[2]) + '</span><b>' + g[3] + '</b></li>'; }).join('') + '</ul></div>' : '') + '</div><p class="fine">Highlights from the 2026 to 2027 season, read from the team\'s public ' + (t.id === '14u-ag' ? 'Perfect Game' : 'USSSA') + ' page on December 24, 2026.</p>') : '') +
      sec('mist', '<div class="two two--ros"><div>' + hd('Roster') + (ros.length ? '<table class="ros"><thead><tr>' + (hasNo ? '<th>No.</th>' : '') + '<th>Player</th><th>Pos.</th><th>B/T</th>' + (hasGr ? '<th>Grad</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table><p class="fine">' + ros.length + ' players on the team\'s ' + t.src + ' roster this season' + (t.hs || t.src === 'Perfect Game' ? ', including players added for single events' : '') + '.' + (t.hs ? '' : ' Players 14U and under are shown by first name and last initial.') + '</p>' : '<div class="empty"><p>This roster is not posted anywhere public yet. It goes here the moment Coach ' + t.coach.split(' ')[0] + ' adds it: names, numbers, positions and photos.</p></div>') + '</div><div>' +
        (t.photo ? photo(t.photo[0]) : '') + (t.allT ? '<div class="big"><b>' + t.allT + '</b><span>Perfect Game All Tournament picks this fall</span></div>' : '') +
        hd('Coming up') + (ev.length ? '<ul class="evs">' + ev.map(function (e) { return evRow(e, 1); }).join('') + '</ul><p class="fine">From the team\'s USSSA page. Dates can change.</p>' : '<p>Spring 2027 dates go here as the coach enters them.</p>') + '</div></div>') +
      (t.hs ? sec('', '<div class="two two--mid"><div><h2>College coaches</h2><p>Every ' + t.age + ' player has a page with position, bats and throws, grad year and Perfect Game honors.</p></div><div class="row"><a class="btn btn--ink" href="players.html">Open the players board</a></div></div>') : '');
  };

  P.players = function () {
    var gy = players.map(function (p) { return p.gr; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    var list = players.slice().sort(function (a, b) { return b.h.length - a.h.length || a.gr - b.gr || a.n.localeCompare(b.n); });
    return head('Players', 'The 15U and 16U board, for college coaches. ' + players.length + ' players, classes of 2028 to 2030.') +
      sec('mist', '<div class="bar"><div class="f"><label for="q">Name or position</label><input id="q" type="search" placeholder="SS, catcher, Bailey" autocomplete="off"></div><div class="chips" id="pChips"><button aria-pressed="true" data-y="">All</button>' + gy.map(function (y) { return '<button aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '<button aria-pressed="false" data-y="saved">Saved</button></div></div><div class="pls" id="pls">' + list.map(function (p) {
        return '<article class="pl" data-id="' + p.id + '" data-y="' + p.gr + '" data-s="' + esc((p.n + ' ' + p.pos + ' ' + (D.posName[p.pos] || '') + ' ' + p.teams.join(' ')).toLowerCase()) + '"><a href="player.html?p=' + p.id + '">' + back(p.teams[0] === '16U' ? 'black' : 'teal', p.n, p.pos) + '<div><b>' + esc(p.n) + '</b><span>' + (D.posName[p.pos] || p.pos) + '</span><span>' + p.gr + ', ' + p.teams.join(' and ') + ', ' + p.bt + '</span>' + (p.h.length ? '<em>' + p.h.length + ' Perfect Game honor' + (p.h.length > 1 ? 's' : '') + '</em>' : '') + '</div></a><button class="sv" type="button" aria-pressed="false" data-save="' + p.id + '">Save</button></article>';
      }).join('') + '</div><p id="none" class="empty" hidden>No players match that.</p><p class="fine">From the teams\' public Perfect Game rosters, read December 24, 2026. The letters on each jersey are the player\'s position.</p>') +
      sec('', '<div class="two two--mid"><div><h2>What a finished page looks like</h2><p>Families can add video, measurables and a schedule. See it on our sample player.</p></div><div class="row"><a class="btn btn--ink" href="player.html?p=sample">Open the sample player</a></div></div>');
  };

  P.player = function () {
    var id = qs.get('p'), p = id === 'sample' ? SAMPLE : players.filter(function (x) { return x.id === id; })[0] || SAMPLE, t = team(p.teams[p.teams.length - 1].toLowerCase());
    document.title = p.n + ' | Team Florida Baseball';
    var kind = p.teams[0] === '16U' ? 'black' : 'teal';
    var ev = [['Mar 6', '2:00 PM', 'Boombah Sports Complex'], ['Mar 20', '11:00 AM', 'Boombah Sports Complex']];
    return '<section class="pp"><div class="w pp__in"><div>' + back(kind, p.n, p.no || p.pos, 'jb--big') + '</div><div><a class="back" href="players.html">Players board</a><h1>' + esc(p.n) + '</h1><p class="tm__l">' + (D.posName[p.pos] || p.pos) + ', class of ' + p.gr + '</p><dl class="dl"><div><dt>Team</dt><dd>' + p.teams.map(function (x) { return '<a href="team.html?t=' + x.toLowerCase() + '">' + x + ' Team Florida</a>'; }).join('<br>') + '</dd></div><div><dt>Bats / throws</dt><dd>' + p.bt + '</dd></div><div><dt>Class</dt><dd>' + p.gr + '</dd></div></dl><div class="row"><a class="btn btn--ink" href="contact.html">Contact the club</a>' + (p.sample ? '' : '<button class="btn btn--line2 sv2" type="button" data-save="' + p.id + '" aria-pressed="false">Save</button>') + '</div>' + (p.sample ? '<p class="note">Sample. This player is made up to show a finished recruiting page.</p>' : '') + '</div></div></section>' +
      (p.sample ? sec('mist', '<div class="two"><div>' + hd('Measurables') + '<table class="ros"><tbody>' + [['60 yard dash', '6.95'], ['Exit velocity', '88 mph'], ['Infield velocity', '81 mph'], ['Last tested', 'Fall 2026']].map(function (r) { return '<tr><td>' + r[0] + '</td><td><b>' + r[1] + '</b></td></tr>'; }).join('') + '</tbody></table><p class="fine">Sample numbers.</p></div><div>' + hd('Where to see him play') + '<ul class="gms">' + ev.map(function (g) { return '<li><i>' + g[0] + '</i><span>' + g[2] + '</span><b>' + g[1] + '</b></li>'; }).join('') + '</ul><p class="fine">Sample dates.</p>' + hd('Video') + '<div class="empty"><p>A link to the family\'s video goes here. It opens when a coach taps it.</p></div></div></div>') :
        sec('mist', '<div class="two"><div>' + hd('Perfect Game honors') + (p.h.length ? '<ul class="fins">' + p.h.map(function (h) { return '<li class="fin"><b>' + h[0] + '</b><div><span>' + esc(h[1]) + '</span></div><i></i></li>'; }).join('') + '</ul><p class="fine">With Team Florida teams, as listed by Perfect Game.</p>' : '<div class="empty"><p>Tournament honors show up here as the season goes on.</p></div>') + '</div><div>' + hd('Added by the family') + '<div class="empty"><p>Video, measurables and a playing schedule go here once ' + esc(p.n.split(' ')[0]) + '\'s family adds them.</p><a class="more" href="player.html?p=sample">See a finished example</a></div></div></div>'));
  };

  function alCard(a) { var ini = a[0].split(' ').map(function (x) { return x[0]; }); return '<article class="ac" style="--c:' + a[6] + '"><span class="ac__i" aria-hidden="true">' + ini[0] + ini[ini.length - 1] + '</span><div><strong>' + a[1] + '</strong><b>' + a[0] + '</b><span>' + (D.posName[a[3]] || a[3]) + ', class of ' + a[2] + ', ' + a[4] + '</span><span class="ac__t">Team Florida ' + a[5] + '</span>' + (D.alumHonor[a[0]] ? '<em>' + D.alumHonor[a[0]] + '</em>' : '') + '</div></article>'; }
  P.alumni = function () {
    var yrs = [2028, 2027, 2026];
    return head('Alumni', 'Thirteen players who wore Team Florida between 9U and 13U are committed to college programs.') +
      yrs.map(function (y, i) { return sec(i % 2 ? '' : 'mist', '<h2>Class of ' + y + '</h2><div class="al">' + D.alumni.filter(function (a) { return a[2] === y; }).map(alCard).join('') + '</div>'); }).join('') +
      sec('ink', '<div class="two"><div><h2>22 Perfect Game championships</h2><p>Most of them came from two teams that grew up together: the Ruff Ryders and the Pirates.</p><p class="fine">Commitments, rosters and titles as listed by Perfect Game on December 24, 2026.</p></div><div class="ttp">' + photo('winter-classic-2023') + photo('super-nit-2022') + '</div></div><ol class="tt">' + D.titles.map(function (t) { return '<li><i>' + t[0] + '</i><b>' + t[1] + '</b><span>' + t[2] + '</span></li>'; }).join('') + '</ol>', 'titles');
  };

  P.schedule = function () {
    var on = qs.get('t') || '';
    return head('Schedule and results', 'Every tournament our teams have entered on USSSA for spring 2027, in one list.') +
      sec('mist', '<div class="bar bar--1">' + sel('evT', 'Show', [['', 'All teams']].concat(D.teams.filter(function (t) { return D.events.some(function (e) { return e[4].indexOf(t.id) > -1; }); }).map(function (t) { return [t.id, tname(t)]; })), 1) + '</div><ul class="evs evs--2" id="evs">' + D.events.map(function (e) { return evRow(e); }).join('') + '</ul><p class="fine">Read from each team\'s public USSSA page on December 24, 2026. Dates and sites can change. 9U Select, 15U and 16U have nothing entered yet.</p>') +
      sec('', '<h2>Results this season</h2><p class="lead">Four titles and nine more finals since September.</p><div class="res">' + D.teams.filter(function (t) { return t.fin && t.fin.length; }).map(function (t) { return '<div><h3><a href="team.html?t=' + t.id + '">' + tname(t) + '</a>' + (t.rec ? ' <i>' + t.rec + '</i>' : '') + '</h3><ul class="fins">' + t.fin.map(function (f) { return finRow(f); }).join('') + '</ul></div>'; }).join('') + '</div><p class="fine">Results shown are highlights, from USSSA and Perfect Game.</p>', 'results');
  };

  P.tryouts = function () {
    var pre = team(qs.get('t')), age = pre ? pre.age : (qs.get('age') || '9U');
    return head('Tryouts', 'The December 13U and 14U tryouts are done. Private evaluations are open for every age group, all year.') +
      sec('mist', '<div class="two two--form"><form class="card" id="tryForm" novalidate><div class="st"><b>1</b><h2>What do you need?</h2></div>' +
        '<div class="opts"><label class="opt"><input type="radio" name="kind" value="Private evaluation" checked><span><b>Private evaluation</b>A coach contacts you to set a time</span></label><label class="opt"><input type="radio" name="kind" value="Tryout, Wed Jan 13, 6:30 PM"><span><b>Wed, January 13, 6:30 PM</b>Boombah Sports Complex, Sanford <em>Sample date</em></span></label><label class="opt"><input type="radio" name="kind" value="Tryout, Wed Jan 20, 6:30 PM"><span><b>Wed, January 20, 6:30 PM</b>Boombah Sports Complex, Sanford <em>Sample date</em></span></label></div>' +
        '<div class="st"><b>2</b><h2>Age group and team</h2></div>' + seg('age', ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'], age) + '<div id="tryTeams" class="opts" data-pre="' + (pre ? pre.id : '') + '"></div>' +
        '<div class="st"><b>3</b><h2>Player</h2></div><div class="g2">' + fld('pf', 'First name', 'text', 1) + fld('pl', 'Last name', 'text', 1) + fld('dob', 'Date of birth', 'date') + sel('pos', 'Main position', ['Pitcher', 'Catcher', 'First base', 'Second base', 'Shortstop', 'Third base', 'Outfield'], 1) + sel('bt', 'Bats / throws', ['Right / Right', 'Left / Right', 'Left / Left', 'Switch / Right', 'Right / Left', 'Switch / Left'], 1) + fld('cur', 'Current team') + '</div>' +
        '<div class="st"><b>4</b><h2>Parent or guardian</h2></div><div class="g2">' + fld('gn', 'Name', 'text', 1, 'autocomplete="off"') + fld('gp', 'Phone', 'tel', 1, 'autocomplete="off"') + fld('ge', 'Email', 'email', 1, 'autocomplete="off"') + '</div><p class="err" id="tryErr" hidden>Please fill in the player and parent boxes marked in pink.</p><button class="btn btn--ink btn--w" type="submit">Send</button>' + FINE + '</form>' +
        '<aside><h2>How it works</h2><ol class="how"><li><b>Send interest.</b> It takes about two minutes.</li><li><b>Get seen.</b> A coach follows up with a tryout or a private evaluation.</li><li><b>Hear back.</b> Players are placed by age, skill, position and roster need. Interest does not guarantee a spot.</li></ol><p>Rather talk? Call or text Coach Matt at <a href="tel:' + C.tel + '">' + C.phone + '</a>.</p>' + photo('tryout-flyer', 'December\'s flyer, for reference', 'ph--sm') + '</aside></div>');
  };

  P.register = function () {
    return head('Register', 'For players who have been offered a roster spot. Sample page: every fee below is made up.') +
      sec('mist', '<div class="two two--form"><form class="card" id="regForm" novalidate><div class="st"><b>1</b><h2>Team</h2></div>' + sel('rt', 'Team', D.teams.map(function (t) { return [t.id, tname(t) + ', ' + coachLbl(t)]; }), 1) +
        '<div class="st"><b>2</b><h2>Uniform</h2></div><div class="g2">' + fld('nmN', 'Name on the back', 'text', 1, 'maxlength="12" autocomplete="off"') + fld('nmX', 'Number', 'text', 1, 'maxlength="2" inputmode="numeric" autocomplete="off"') + sel('sj', 'Jersey size', D.sizes, 1) + sel('sp', 'Pants size', D.sizes, 1) + '</div>' +
        '<div class="st"><b>3</b><h2>How you want to pay</h2></div><div class="opts"><label class="opt"><input type="radio" name="plan" value="full" checked><span><b>All at once, $900</b>One payment <em>Sample price</em></span></label><label class="opt"><input type="radio" name="plan" value="four"><span><b>Four payments of $225</b>Today, then monthly <em>Sample price</em></span></label></div><label class="ck"><input type="checkbox" name="bag" value="60"> <span>Add a team bag, $60 <em>Sample price</em></span></label>' +
        '<div class="st"><b>4</b><h2>Player and parent</h2></div><div class="g2">' + fld('r1', 'Player name', 'text', 1, 'autocomplete="off"') + fld('r2', 'Parent name', 'text', 1, 'autocomplete="off"') + fld('r3', 'Phone', 'tel', 1, 'autocomplete="off"') + fld('r4', 'Email', 'email', 1, 'autocomplete="off"') + '</div><p class="err" id="regErr" hidden>Please fill in the boxes marked in pink.</p><div class="tot"><span>Due today</span><b id="regTot">$900</b></div><button class="btn btn--ink btn--w" type="submit">Finish</button><p class="fine">Sample form. No card is asked for and nothing is sent.</p></form><aside class="stick">' + back('teal', 'Your Name', '24', 'jb--live jb--big') + '<p class="fine">The uniform order fills in as you type, so the club gets every name, number and size in one list.</p></aside></div>');
  };

  P.gear = function () {
    return head('Gear', 'Jerseys, hoodies, hats and more. Order here, pick up from the team.') +
      sec('mist', '<div class="two two--mid"><div class="nm__j">' + back('teal', 'Your Name', '24', 'jb--live jb--big') + '</div><div><h2>Put a name on it</h2>' + nameForm() + seg('nmK', [['teal', 'Turquoise'], ['black', 'Black'], ['sky', 'Los Niños blue']], 'teal') + '<div class="g2">' + sel('nmS', 'Size', D.sizes, 1) + '</div><button class="btn btn--ink" type="button" id="nmAdd">Add jersey, $30</button></div></div>') +
      sec('', '<div class="chips" id="gChips"><button aria-pressed="true" data-c="">All</button>' + D.gearCats.map(function (c) { return '<button aria-pressed="false" data-c="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div><div class="gr">' + D.gear.map(function (g, i) { return '<article class="gi' + (g[4] ? ' gi--dk' : '') + '" data-c="' + g[2] + '"><div class="gi__p"><img src="img/gear/' + g[0] + '.webp" alt="' + esc(g[1]) + '" loading="lazy"></div><b>' + g[1] + '</b><div class="gi__b"><span>$' + g[3] + '</span><select aria-label="Size for ' + esc(g[1]) + '">' + (g[2] === 'hat' ? ['One size'] : D.sizes).map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select><button type="button" data-add="' + i + '">Add</button></div></article>'; }).join('') + '</div>') +
      sec('ink', '<div class="two" id="cart"><div><h2>Your order</h2><ul class="cart" id="cartL"></ul><div class="tot"><span>Total</span><b id="cartT">$0</b></div></div><form class="fm" id="gearForm" novalidate><div class="g2">' + fld('o1', 'Your name', 'text', 1, 'autocomplete="off"') + fld('o2', 'Phone', 'tel', 1, 'autocomplete="off"') + '</div>' + sel('o3', 'Team', D.teams.map(tname), 1) + '<p class="err" id="gErr" hidden></p><button class="btn btn--teal" type="submit">Send order</button>' + FINE + '<p class="fine">Items and prices are from the club\'s fan gear page.</p></form></div>') + '<a class="cartbar" id="cartBar" href="#cart" hidden></a>';
  };

  P.about = function () {
    var y = [['2023', 'Ruff Ryders, 12U', '53-9'], ['2022', 'Pirates, 9U', '44-14-1'], ['2022', 'Ruff Ryders, 11U', '37-16-2'], ['2023', 'Pirates, 10U', '30-12-1'], ['2024', 'Ruff Ryders, 13U', '25-13-1'], ['2021', 'Pirates, 8U', '15-2-1'], ['2021', 'Ruff Ryders, 10U', '13-2'], ['2026', 'Reds, 15U', '10-4']];
    return head('The club', 'Central Florida travel baseball, built for players, coaches and teams.') +
      sec('', '<div class="two two--mid"><div><h2>Who we are</h2><p>Team Florida Baseball runs 13 teams from 9U to 16U. They practice throughout Seminole County and play about two tournaments a month in season, mostly in Central Florida.</p><p>Each team has its own coach and plays at its own level. Los Niños, Hustlers, Bolts and Select even have their own jerseys.</p></div>' + photo('trophy-line') + '</div>') +
      sec('mist', '<h2>Coaches</h2><div class="co">' + D.coaches.map(function (c) { var i = c[0].split(' ').filter(function (x) { return x !== 'and'; }).map(function (x) { return x[0]; }).join(''); var b = '<span class="co__i" aria-hidden="true">' + i + '</span><div><b>' + c[0] + '</b><span>' + c[1] + '</span></div>'; return c[3] ? '<a class="co__c co__c--1" href="contact.html">' + b + '</a>' : '<a class="co__c" href="team.html?t=' + c[2] + '">' + b + '</a>'; }).join('') + '</div><p class="fine">Coach photos and bios go here. None are posted publicly today.</p>') +
      sec('', '<div class="two"><div><h2>Seasons to remember</h2><p>Perfect Game records for Team Florida teams since 2021.</p><p><a class="more" href="alumni.html#titles">See all 22 championships</a></p></div><ul class="gms">' + y.map(function (r) { return '<li><i>' + r[0] + '</i><span>' + r[1] + '</span><b>' + r[2] + '</b></li>'; }).join('') + '</ul></div><p class="fine">Highlights, as listed by Perfect Game.</p>') +
      sec('teal', '<div class="two two--mid"><div><h2>Training partners</h2><p>Local trainers and facilities our families use are independent businesses. You book and pay them directly, and training with a partner is never required to make a roster.</p></div><div class="row"><a class="btn btn--ink" href="contact.html">Suggest a trainer</a></div></div>');
  };

  P.news = function () { return head('News', 'What our teams have been up to this season.') + sec('mist', '<div class="nw">' + D.news.map(function (n) { return '<article><div class="nw__i"><img src="img/' + n.img + '.webp" alt="" loading="lazy"></div><div><i>' + n.d + '</i><h2>' + n.t + '</h2><p>' + n.p + '</p><a class="more" href="' + n.l[0] + '">' + n.l[1] + '</a></div></article>'; }).join('') + '</div><p class="fine">Written for this sample from public results on USSSA and Perfect Game, and from the club\'s home page.</p>'); };
  P.photos = function () { return head('Photos', 'Rings, banners and dirt. Tap a photo to see all of it.') + sec('mist', '<div class="gal">' + D.photos.map(function (g, i) { return photo(g[0], '', i ? '' : 'ph--wide'); }).join('') + '</div>'); };
  P.faq = function () { return head('Questions', 'The ones families ask most.') + sec('mist', '<div class="qa">' + D.faq.map(function (f, i) { return '<details' + (i ? '' : ' open') + '><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div><p>Something else? Call or text <a href="tel:' + C.tel + '">' + C.phone + '</a>.</p>'); };
  P.bring = function () {
    return head('Bring your team', 'For coaches with a team already, and for coaches putting one together.') +
      sec('mist', '<div class="two two--form"><form class="card simple" novalidate data-done="Thanks, Coach. On the live site this goes straight to Coach Matt."><div class="g2">' + fld('b1', 'Your name', 'text', 1, 'autocomplete="off"') + fld('b2', 'Phone', 'tel', 1, 'autocomplete="off"') + fld('b3', 'Email', 'email', 1, 'autocomplete="off"') + fld('b4', 'Current team name') + sel('b5', 'Age group', ['8U', '9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U'], 1) + sel('b6', 'Level', ['AA', 'AAA', 'Majors', 'Not sure'], 1) + fld('b7', 'Number of players', 'number') + fld('b8', 'Where you practice now') + '</div><p class="err" hidden>Please fill in the boxes marked in pink.</p><button class="btn btn--ink btn--w" type="submit">Send</button>' + FINE + '</form><aside><h2>What stays yours</h2><p>Your roster, your staff and your culture. You keep running your team.</p><h2>What you get</h2><ul class="tick"><li>Help with practice fields and facilities</li><li>Tournament connections across Central Florida</li><li>Families looking for a team, sent to the right age group</li><li>A shared name, logo and gear shop</li></ul></aside></div>');
  };
  P.contact = function () {
    return head('Contact', 'One number, one inbox. Coach Matt answers both.') +
      sec('mist', '<div class="two two--form"><div><div class="call call--ink"><span>Call or text</span><a href="tel:' + C.tel + '">' + C.phone + '</a><span><a href="mailto:' + C.email + '">' + C.email + '</a></span></div><p><b>Matt Morales</b><br>Organization Director</p><h2>Where we play</h2><p>' + C.towns.join(', ') + '.</p><h2>Follow along</h2><p><a href="' + C.ig + '" rel="noopener">Instagram @team.florida.baseball</a><br><a href="' + C.ig2 + '" rel="noopener">Instagram @team_fl_elite</a><br><a href="' + C.fb + '" rel="noopener">Facebook, Team Florida Ruff Ryders</a></p></div><form class="card simple" novalidate data-done="Thanks. On the live site this goes straight to Coach Matt."><h2>Send a note</h2>' + fld('c1', 'Name', 'text', 1, 'autocomplete="off"') + '<div class="g2">' + fld('c2', 'Phone', 'tel', 1, 'autocomplete="off"') + fld('c3', 'Email', 'email', 0, 'autocomplete="off"') + '</div>' + sel('c4', 'About', ['A team or tryout', 'Bringing a team over', 'Gear', 'Recruiting a player', 'Something else'], 1) + '<div class="f"><label for="c5">Message</label><textarea id="c5" rows="4" required></textarea></div><p class="err" hidden>Please fill in the boxes marked in pink.</p><button class="btn btn--ink btn--w" type="submit">Send</button>' + FINE + '</form></div>');
  };

  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button type="button">Close</button><img alt=""></div>';

  /* ---------- behavior ---------- */
  var mb = $('menuBtn'), sh = $('sheet');
  mb.onclick = function () { var o = sh.hidden; sh.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
  var lb = $('lb'), from;
  function shut() { lb.hidden = true; document.documentElement.classList.remove('lock'); if (from) from.focus(); }
  each('[data-full]', function (b) { b.onclick = function () { from = b; var im = lb.querySelector('img'); im.src = b.getAttribute('data-full'); im.alt = b.querySelector('img').alt; lb.hidden = false; document.documentElement.classList.add('lock'); lb.querySelector('button').focus(); }; });
  lb.onclick = function (e) { if (e.target.tagName !== 'IMG') shut(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) shut(); });

  function valid(f, err) { var bad = null; each('[required]', function (i) { var b = !i.value.trim() || !i.checkValidity(); i.classList.toggle('bad', b); if (b && !bad) bad = i; }, f); if (err) err.hidden = !bad; if (bad) bad.focus(); return !bad; }
  function done(f, title, html) { f.innerHTML = '<div class="done" tabindex="-1"><h2>' + title + '</h2>' + html + '<p class="fine">This is a sample site, so nothing was sent.</p></div>'; f.firstChild.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' }); }
  each('form.simple', function (f) { f.onsubmit = function (e) { e.preventDefault(); if (valid(f, f.querySelector('.err'))) done(f, 'Got it', '<p>' + f.getAttribute('data-done') + '</p>'); }; });
  function chips(box, attr, fn) { each('button', function (b) { b.onclick = function () { each('button', function (x) { x.setAttribute('aria-pressed', x === b); }, box); fn(b.getAttribute(attr)); }; }, box); }

  if ($('ageChips')) chips($('ageChips'), 'data-a', function (a) { each('#rack .tc', function (c) { c.hidden = !!a && c.getAttribute('data-age') !== a; }); });

  /* saved players */
  function saved() { try { return JSON.parse(localStorage.getItem('teamfl-saved') || '[]'); } catch (e) { return []; } }
  function paint() { var s = saved(); each('[data-save]', function (b) { var on = s.indexOf(b.getAttribute('data-save')) > -1; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Saved' : 'Save'; }); }
  var pf = function () { };
  each('[data-save]', function (b) { b.onclick = function () { var s = saved(), i = b.getAttribute('data-save'), k = s.indexOf(i); if (k < 0) s.push(i); else s.splice(k, 1); try { localStorage.setItem('teamfl-saved', JSON.stringify(s)); } catch (e) { } paint(); pf(); }; });
  paint();
  if ($('pls')) {
    var yr = ''; pf = function () { var q = $('q').value.trim().toLowerCase(), s = saved(), n = 0; each('.pl', function (c) { var ok = (!yr || (yr === 'saved' ? s.indexOf(c.getAttribute('data-id')) > -1 : c.getAttribute('data-y') === yr)) && (!q || c.getAttribute('data-s').indexOf(q) > -1); c.hidden = !ok; if (ok) n++; }); $('none').hidden = n > 0; };
    chips($('pChips'), 'data-y', function (y) { yr = y; pf(); }); $('q').oninput = pf;
  }

  if ($('evT')) { var ef = function () { var v = $('evT').value; each('#evs .ev', function (r) { r.hidden = !!v && r.getAttribute('data-t').split(' ').indexOf(v) < 0; }); }; $('evT').onchange = ef; if (qs.get('t')) { $('evT').value = qs.get('t'); ef(); } }

  /* live jersey */
  var live = document.querySelector('.jb--live');
  if (live && $('nmN')) {
    var up = function () { var n = $('nmN').value.trim() || 'Your Name'; live.querySelector('b').textContent = n; live.classList.toggle('jb--long', n.length > 9); live.querySelector('strong').textContent = $('nmX').value.replace(/\D/g, '') || '24'; };
    $('nmN').oninput = up; $('nmX').oninput = up; up();
    each('input[name=nmK]', function (r) { r.onchange = function () { live.className = live.className.replace(/jb--(teal|black|sky)/, 'jb--' + r.value); live.querySelector('img').src = 'img/jersey/' + { teal: 'team-florida-turquoise', black: 'team-florida-black', sky: 'los-ninos-light-blue' }[r.value] + '-jersey-back.webp'; }; });
  }

  if ($('tryForm')) {
    var tf = $('tryForm'), tt = $('tryTeams');
    var drawT = function () { var a = tf.elements.age.value, l = D.teams.filter(function (t) { return t.age === a; }), pre = tt.getAttribute('data-pre'); tt.innerHTML = l.length ? l.map(function (t) { return '<label class="opt opt--j"><input type="radio" name="team" value="' + esc(tname(t)) + '"' + (t.id === pre ? ' checked' : '') + '><span>' + jersey(t) + '<b>' + tname(t) + '</b>' + coachLbl(t) + (t.level ? ', ' + t.level : '') + '</span></label>'; }).join('') + '<label class="opt"><input type="radio" name="team" value="' + a + ', any team"' + (l.some(function (t) { return t.id === pre; }) ? '' : ' checked') + '><span><b>Any ' + a + ' team</b>Let the coaches decide</span></label>' : '<p class="note">There is no ' + a + ' team right now. Send this in and a coach contacts you when there is a fit.</p>'; };
    each('input[name=age]', function (r) { r.onchange = drawT; }); drawT();
    tf.onsubmit = function (e) { e.preventDefault(); if (!valid(tf, $('tryErr'))) return; var v = tf.elements; done(tf, 'Got it, ' + esc(v.pf.value), '<ul class="gms"><li><i>What</i><span>' + v.kind.value + '</span><b></b></li><li><i>Team</i><span>' + esc(v.team ? v.team.value : v.age.value + ' interest') + '</span><b></b></li><li><i>Position</i><span>' + v.pos.value + '</span><b></b></li></ul><p>On the live site the coach for that team gets this right away and follows up by phone or email.</p>'); };
  }
  if ($('regForm')) {
    var rf = $('regForm'), rt = function () { $('regTot').textContent = '$' + ((rf.elements.plan.value === 'four' ? 225 : 900) + (rf.elements.bag.checked ? 60 : 0)); };
    rf.onchange = rt;
    rf.onsubmit = function (e) { e.preventDefault(); if (!valid(rf, $('regErr'))) return; done(rf, 'Spot held', '<p>' + esc(rf.elements.r1.value) + ' is set for ' + tname(team(rf.elements.rt.value)) + ' with number ' + esc(rf.elements.nmX.value) + '. On the live site you would pay ' + $('regTot').textContent + ' on a secure payment page.</p>'); };
  }

  if ($('cartL')) {
    var cart = [];
    var draw = function () { var tot = 0; $('cartL').innerHTML = cart.length ? cart.map(function (c, i) { tot += c[2]; return '<li><span>' + esc(c[0]) + '<small>' + esc(c[1]) + '</small></span><b>$' + c[2] + '</b><button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(c[0]) + '">Remove</button></li>'; }).join('') : '<li class="mt">Nothing yet. Add something above.</li>'; $('cartT').textContent = '$' + tot; $('cartBar').hidden = !cart.length; $('cartBar').textContent = 'Your order, ' + cart.length + (cart.length === 1 ? ' item' : ' items') + ', $' + tot; each('[data-rm]', function (b) { b.onclick = function () { cart.splice(+b.getAttribute('data-rm'), 1); draw(); }; }); };
    each('[data-add]', function (b) { b.onclick = function () { var g = D.gear[+b.getAttribute('data-add')]; cart.push([g[1], b.parentNode.querySelector('select').value, g[3]]); draw(); b.textContent = 'Added'; setTimeout(function () { b.textContent = 'Add'; }, 1200); }; });
    $('nmAdd').onclick = function () { var k = document.querySelector('input[name=nmK]:checked').parentNode.textContent; cart.push([k + ' jersey', $('nmS').value + ', ' + live.querySelector('b').textContent + ' ' + live.querySelector('strong').textContent, 30]); draw(); };
    chips($('gChips'), 'data-c', function (c) { each('.gi', function (g) { g.hidden = !!c && g.getAttribute('data-c') !== c; }); });
    $('gearForm').onsubmit = function (e) { e.preventDefault(); var er = $('gErr'); if (!cart.length) { er.hidden = false; er.textContent = 'Add something to your order first.'; return; } er.textContent = 'Please fill in your name and phone.'; if (!valid(this, er)) return; done(this, 'Order in', '<p>' + cart.length + (cart.length === 1 ? ' item, ' : ' items, ') + $('cartT').textContent + '. On the live site the club confirms sizes and pickup with you.</p>'); };
    draw();
  }
  if (location.hash.length > 1) { var h = $(location.hash.slice(1)); if (h) setTimeout(function () { h.scrollIntoView(); }, 60); }
})();

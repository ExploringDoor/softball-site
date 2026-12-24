/* Indiana Gators Fastpitch sample site. Plain JS, no build step. */
(function () {
  var D = window.IG, C = D.club, P = {}, KEY = 'igf_';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>'; }
  function nice(s) { var d = dt(s); return MONL[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function ini(n) { var w = n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function pic(id, cls, ratio) { var g = gp(id); return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (g[1] + '/' + g[2])) + '" data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/t/' + id + '.webp" alt="' + esc(g[3]) + '" loading="lazy"></div>'; }
  function big(id, cls, ratio, pos) { var g = gp(id); return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + (ratio || (g[1] + '/' + g[2])) + '" data-full="img/photos/' + id + '.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/photos/' + id + '.webp" alt="' + esc(g[3]) + '" loading="lazy"' + (pos ? ' style="object-position:' + pos + '"' : '') + '></div>'; }
  function flyer(id, label) { return '<a class="lnk" href="img/gfx/' + id + '.webp" data-full="img/gfx/' + id + '.webp">' + (label || 'See the club\'s flyer') + '</a>'; }
  function teeth(cls) { return '<div class="teeth ' + (cls || '') + '" aria-hidden="true"></div>'; }
  function eyebrow(t) { return '<p class="eyebrow">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function hd(eb, h, p, link) { return '<div class="hd">' + (eb ? eyebrow(eb) : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + (link ? '<a class="lnk" href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }
  function allTeams() { return D.teams.concat(D.more); }
  function team(id) { return allTeams().filter(function (t) { return t.id === id; })[0]; }
  function hsPlayers() {
    var out = [], seen = {};
    D.teams.forEach(function (t) { t.roster.forEach(function (p) { if (p[4] && p[2] && +p[2] <= 2030 && !seen[p[1] + p[2]]) { seen[p[1] + p[2]] = 1; out.push({ num: p[0], name: p[1], gy: p[2], pos: p[3], team: t }); } }); });
    return out;
  }
  function commitOf(name) { return D.commits.filter(function (c) { return c[0] === name; })[0]; }

  D.news.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['facility.html', 'Facility'], ['training.html', 'Training'], ['tournaments.html', 'Tournaments'], ['about.html', 'About']];
  var MORE = [['coaches.html', 'Coaches'], ['golf.html', 'Golf outing'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = (location.pathname.split('/').pop() || 'index.html');
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="top"><div class="top__in">' +
      '<a class="brand" href="index.html" aria-label="Indiana Gators Fastpitch, home"><img src="img/logo.png" alt="Indiana Gators logo" width="96" height="96"><span><b>Indiana Gators</b><i>Fastpitch</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      '<a class="btn btn--orange top__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="burger" id="burger" aria-expanded="false" aria-controls="sheet" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><nav aria-label="All pages"><a class="sheet__cta" href="tryouts.html">Tryouts and Combine</a>' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav><p class="sheet__c"><a href="' + tel(C.phone) + '">' + C.phone + '</a><br>' + C.addr1 + ', ' + C.addr2 + '</p></div>';
  }
  function footer() {
    return teeth('teeth--foot') + '<footer class="foot"><div class="wrap foot__in">' +
      '<a class="foot__logo" href="index.html"><img src="img/logo.png" alt="Indiana Gators logo" width="72" height="72" loading="lazy"></a>' +
      '<div class="foot__c"><b>Indiana Gators Fastpitch</b><span>' + C.addr1 + ', ' + C.addr2 + '</span><span>' + C.director + ' &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></span></div>' +
      '<nav class="foot__n" aria-label="Footer">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '</div><p class="foot__s">Sample site built for Indiana Gators Fastpitch by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function phead(title, sub, eb, photo) {
    return '<section class="ph' + (photo ? ' ph--pic' : '') + '"><div class="wrap ph__in"><div>' + (eb ? '<p class="eyebrow eyebrow--on">' + eb + '</p>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div>' + (photo || '') + '</div></section>' + teeth('teeth--down');
  }

  /* ---------- forms ---------- */
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function note() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function seg(name, opts, label, checked) { return '<div class="seg" role="radiogroup" aria-label="' + esc(label) + '">' + opts.map(function (o, i) { return '<label><input type="radio" name="' + name + '" value="' + esc(o) + '"' + (i === (checked || 0) ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div>'; }
  function step(n, t) { return '<div class="step"><b>' + n + '</b><span>' + t + '</span></div>'; }
  /* A sign up flow: pick a group, tap sessions, running total, player and parent fields, sample confirmation. */
  function flow(o) {
    var n = 1, h = '<form class="flow sample-form" id="' + o.id + '" data-flow novalidate>';
    if (o.seg) { h += step(n++, o.seg.label) + seg(o.id + '_seg', o.seg.opts, o.seg.label, o.seg.checked); }
    h += step(n++, o.pick) + '<div class="tiles">' + o.items.map(function (it) {
      return '<label class="tl"' + (it.group ? ' data-group="' + esc(it.group) + '"' : '') + '><input type="checkbox" name="it" value="' + it.id + '" data-price="' + it.price + '"' + (it.qty ? ' data-qty="1"' : '') + ' data-name="' + esc(it.name) + '"><span class="tl__b"><b>' + it.name + (it.sample ? ' ' + smp() : '') + '</b><i>' + it.sub + '</i></span><span class="tl__p">' + money(it.price) + (it.unit ? '<small>' + it.unit + '</small>' : '') + '</span>' +
        (it.qty ? '<span class="qty" hidden><button type="button" data-d="-1" aria-label="One less">&minus;</button><output>1</output><button type="button" data-d="1" aria-label="One more">+</button><small>' + it.qty + '</small></span>' : '') + '</label>';
    }).join('') + '</div>';
    h += '<div class="total" aria-live="polite"><span>' + (o.totalLabel || 'Total') + '</span><b data-total>$0</b><small data-count>Nothing picked yet</small></div>';
    h += step(n++, o.who || 'Player and parent') + '<div class="two">' + o.fields.map(function (f) { return f[2] === 'select' ? select(o.id + '_' + f[0], f[1], f[3]) : field(o.id + '_' + f[0], f[1], f[2], f[3]); }).join('') + '</div>';
    h += '<button class="btn btn--orange btn--wide" type="submit">' + o.submit + '</button>' + note() + (o.fine ? '<p class="fine">' + o.fine + '</p>' : '') + '</form>';
    return h;
  }
  function wireFlows() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-flow]'), function (f) {
      function upd() {
        var t = 0, c = 0, sg = f.querySelector('.seg input:checked');
        Array.prototype.forEach.call(f.querySelectorAll('.tl'), function (l) {
          var i = l.querySelector('input'), g = l.getAttribute('data-group'), q = l.querySelector('.qty');
          if (g && sg) { var show = g === sg.value; l.hidden = !show; if (!show) i.checked = false; }
          if (q) q.hidden = !i.checked;
          if (i.checked) { var k = q ? +q.querySelector('output').textContent : 1; t += +i.getAttribute('data-price') * k; c += 1; }
        });
        f.querySelector('[data-total]').textContent = money(t);
        f.querySelector('[data-count]').textContent = c ? c + (c === 1 ? ' item picked' : ' items picked') : 'Nothing picked yet';
      }
      f.addEventListener('change', upd);
      f.addEventListener('click', function (e) {
        var b = e.target.closest('.qty button'); if (!b) return; e.preventDefault();
        var o = b.parentNode.querySelector('output'); o.textContent = Math.max(1, Math.min(40, +o.textContent + +b.getAttribute('data-d'))); upd();
      });
      upd();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var bad = null;
        Array.prototype.forEach.call(f.querySelectorAll('[required]'), function (i) { var ok = i.type === 'checkbox' ? i.checked : i.value.trim(); i.classList.toggle('bad', !ok); if (!ok && !bad) bad = i; });
        var isFlow = f.hasAttribute('data-flow'), picked = f.querySelectorAll('.tl input:checked').length;
        var w = f.querySelector('.warn'); if (w) w.remove();
        if (bad || (isFlow && !picked)) {
          var m = document.createElement('p'); m.className = 'warn'; m.setAttribute('role', 'alert');
          m.textContent = isFlow && !picked ? 'Pick at least one option above first.' : 'Please fill in the highlighted boxes.';
          f.querySelector('button[type=submit]').insertAdjacentElement('beforebegin', m); if (bad) bad.focus(); return;
        }
        var tot = f.querySelector('[data-total]');
        var d = document.createElement('div'); d.className = 'done'; d.setAttribute('role', 'status'); d.tabIndex = -1;
        d.innerHTML = '<h3>That is how it would work.</h3><p>This is a sample site, so nothing was sent, saved or charged.' + (tot ? ' Your total would have been <b>' + tot.textContent + '</b>.' : '') + ' On the live site the club gets the sign up and you get a confirmation email.</p><button type="button" class="btn btn--line">Start over</button>';
        f.hidden = true; f.insertAdjacentElement('afterend', d); d.focus();
        d.querySelector('button').addEventListener('click', function () { d.remove(); f.reset(); f.hidden = false; f.dispatchEvent(new Event('change')); });
      });
    });
  }

  /* ---------- cards ---------- */
  function teamCard(t) {
    var co = t.coaches ? t.coaches.map(function (c) { return c[0]; }).slice(0, 2).join(', ') : (t.coach || '');
    var n = t.roster ? t.roster.length : 0, title = t.hi && t.hi.length ? t.hi[0] : (t.res && t.res.hi.length ? t.res.hi[0] : null);
    return '<a class="tc" href="team.html?t=' + t.id + '"><span class="tc__age">' + t.age.split(' ')[0] + '</span><span class="tc__b"><b>' + esc(t.name) + '</b><i>' + (co ? esc(co) : 'Indiana Gators') + (n ? ' &middot; ' + n + ' on roster' : '') + '</i>' + (title ? '<em>' + esc(title[0] + ', ' + title[1]) + '</em>' : '') + '</span><span class="tc__go" aria-hidden="true">&rsaquo;</span></a>';
  }
  function alumCard(a) {
    var img = a[0] ? '<img src="img/alumni/' + a[0] + '.webp" alt="' + esc(a[1]) + '" loading="lazy" width="400" height="500">' : '<span class="mono">' + ini(a[1]) + '</span>';
    return '<article class="al" data-s="' + esc((a[1] + ' ' + a[2]).toLowerCase()) + '"><div class="pic al__p" style="aspect-ratio:4/5">' + img + '</div><div class="al__b"><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span><i>' + esc(a[3]) + '</i></div></article>';
  }
  function commitCard(c) {
    var t = team(c[4]);
    return '<a class="cm" href="team.html?t=' + c[4] + '" data-y="' + c[1] + '" data-s="' + esc((c[0] + ' ' + c[2]).toLowerCase()) + '"><span class="cm__i">' + ini(c[0]) + '</span><span class="cm__b"><b>' + esc(c[0]) + '</b><span>' + esc(c[2]) + '</span><i>Class of ' + c[1] + ' &middot; ' + esc(c[3]) + ' &middot; ' + esc(t.name) + '</i></span></a>';
  }
  function resRow(r) { return '<li class="rr"><span class="rr__k' + (/champ/i.test(r[0]) ? ' rr__k--w' : '') + '">' + r[0] + '</span><span class="rr__b"><b>' + esc(r[1]) + '</b><i>' + r[2] + (r[3] ? ' &middot; ' + r[3] : '') + '</i></span></li>'; }
  function evRow(e) { var inner = tile(e.date) + '<div><h3>' + esc(e.title) + '</h3><p>' + esc(e.where) + '</p><p class="ev__n">' + esc(e.note) + '</p></div>'; return e.href ? '<a class="ev" href="' + e.href + '">' + inner + '<span class="tc__go" aria-hidden="true">&rsaquo;</span></a>' : '<div class="ev">' + inner + '</div>'; }
  function cta() {
    return '<section class="cta"><div class="wrap cta__in"><div><h2>Want to be a Gator?</h2><p>Tell the club about your player. ' + C.director + ' and the coaches take it from there.</p></div><div class="row"><a class="btn btn--orange" href="tryouts.html">Tryout sign up</a><a class="btn btn--ghost" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  }

  /* ---------- pages ---------- */
  P.home = function () {
    var up = D.events.filter(function (e) { return e.kind === 'up'; });
    var hs = hsPlayers().length;
    return '<section class="hero"><div class="wrap hero__in"><p class="eyebrow eyebrow--on">Travel softball &middot; Monrovia, Indiana &middot; Since ' + C.founded + '</p>' +
      '<h1>Indiana <em>Gators</em> Fastpitch</h1><p class="hero__sub">Teams from 8U through 18U, our own indoor training facility, and Gators playing college softball all over the Midwest.</p>' +
      '<div class="row"><a class="btn btn--orange" href="tryouts.html">Tryouts and Combine</a><a class="btn btn--ghost" href="teams.html">See the teams</a></div></div>' +
      '<div class="hero__pic"><div class="wrap"><div class="pic" style="aspect-ratio:1536/760" data-full="img/photos/three-teams.webp" tabindex="0" role="button" aria-label="Open photo"><img src="img/hero.webp" alt="Three Indiana Gators teams together in orange, white and blue uniforms" width="1536" height="760" fetchpriority="high"></div></div></div></section>' +
      '<div class="strip"><div class="wrap strip__in"><div><b>' + C.founded + '</b><span>Founded by ' + C.founders + '</span></div><div><b>8U to 18U</b><span>Travel teams at every age</span></div><div><b>' + D.connections.total + '</b><span>College programs connected with Gators on SportsRecruits</span></div><div><b>' + D.alumni.length + '</b><span>Gators alumni listed in college softball</span></div></div></div>' +
      sec('', hd('Teams', 'Find your team', 'Rosters, coaches and results for ' + D.teams.length + ' high school age and 14U teams, plus ' + D.more.length + ' more Gators teams from 8U up.', ['teams.html', 'All teams']) +
        '<div class="tgrid">' + ['carden-lloyd-18u', 'lloyd-16u', '08-burns', 'cruz-lloyd-16u', 'oezer-15u', 'murdick-18u'].map(function (id) { return teamCard(team(id)); }).join('') + '</div>') +
      sec('sec--pale', '<div class="split"><div>' + big('fac-floor', '', '4/3') + '</div><div>' + eyebrow('Our home') + '<h2>Full Circle Sports</h2><p>All of our indoor training takes place at Full Circle Sports in Monrovia: turf, hitting tunnels and pitching lanes under one roof, open to Gator teams and non-Gator members.</p><ul class="ticks">' + D.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><div class="row"><a class="btn btn--blue" href="training.html">Book a lesson</a><a class="btn btn--line" href="facility.html">See the facility</a></div></div></div>') +
      sec('', hd('Gators in college', 'From Monrovia to the next level', 'Florida, Indiana, Purdue, Butler, Illinois, Louisville, Virginia Tech and more.', ['commits.html', 'All ' + D.alumni.length + ' alumni and ' + D.commits.length + ' commits']) +
        '<div class="ribbon" tabindex="0" aria-label="Alumni, swipe sideways">' + D.alumni.filter(function (a) { return a[0]; }).slice(0, 10).map(alumCard).join('') + '</div>') +
      sec('sec--blue', '<div class="split split--top"><div>' + eyebrow('Results') + '<h2>Hardware, lately</h2><ul class="rlist rlist--on">' + D.headlines.slice(0, 5).map(function (h) { return resRow([h[0], h[1], h[2] + ', ' + h[3], h[4]]); }).join('') + '</ul><a class="lnk lnk--on" href="schedule.html#results">All results and honors</a></div><div>' + eyebrow('Coming up') + '<h2>On the calendar</h2><div class="evs evs--on">' + up.map(evRow).join('') + '</div><h3 class="h3">Just played</h3><div class="evs evs--on">' + D.events.filter(function (e) { return e.kind === 'past'; }).slice(0, 2).map(evRow).join('') + '</div><p class="fine fine--on">Tryout and tournament dates for 2027 post here as the club sets them.</p><a class="lnk lnk--on" href="schedule.html">Full schedule</a></div></div>') +
      sec('', hd('For college coaches', hs + ' high school Gators, one board', 'Search by class, position or team. Every player gets a recruiting page a coach can read on a phone.', ['players.html', 'Open the board']) +
        '<div class="two two--pics">' + big('org-day', '', '16/9', '50% 60%') + big('fac-drill', '', '16/9') + '</div>') +
      sec('sec--pale', hd('News', 'Around the swamp', '', ['news.html', 'All news']) + '<div class="ngrid">' + D.news.slice(0, 3).map(newsCard).join('') + '</div>') + cta();
  };
  function newsCard(n) { var gfx = n.img && n.img.indexOf('img/gfx/') === 0, d = dt(n.date); return '<article class="nw">' + (n.img && !gfx ? '<div class="pic nw__p" style="aspect-ratio:16/9" data-full="' + n.img + '" tabindex="0" role="button" aria-label="Open photo"><img src="' + n.img.replace('img/photos/', 'img/photos/t/') + '" alt="" loading="lazy"></div>' : '<div class="nw__band" aria-hidden="true"><b>' + MON[d.getMonth()] + ' ' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>') + '<div class="nw__b">' + (n.img && !gfx ? '<time>' + nice(n.date) + '</time>' : '') + '<h3>' + esc(n.title) + '</h3><p>' + esc(n.text) + '</p>' + (n.href ? '<a class="lnk" href="' + n.href + '">' + n.cta + '</a>' : '') + (gfx ? '<br><a class="lnk lnk--2" href="' + n.img + '" data-full="' + n.img + '">See the club\'s graphic</a>' : '') + '</div></article>'; }

  P.teams = function () {
    var ages = ['18U', '16U', '15U', '14U'];
    var mAges = ['18U', '14U', '12U', '10U / 11U', '8U / 9U'];
    return phead('Teams', 'Gators teams from 8U through 18U. Tap a team for its roster, coaches and results.', '2026-27 season') +
      sec('', '<div class="chips" role="group" aria-label="Jump to an age group">' + ages.map(function (a) { return '<a class="chip" href="#a' + a + '">' + a + '</a>'; }).join('') + '<a class="chip" href="#more">8U to 12U and more</a></div>' +
        ages.map(function (a) { var ts = D.teams.filter(function (t) { return t.age === a; }); return '<div class="grp" id="a' + a + '"><h2>' + a + ' <small>' + ts.length + ' teams</small></h2><div class="tgrid">' + ts.map(teamCard).join('') + '</div></div>'; }).join('') +
        '<p class="fine">These ' + D.teams.length + ' teams and their rosters are the ones on the club\'s public SportsRecruits page, read December 24, 2026. Age groups follow each team\'s name there.</p>') +
      sec('sec--pale', hd('More Gators teams', '8U to 12U, and more', 'Teams playing under the Indiana Gators name on public USSSA and PGF pages in 2025-26 and fall 2026. Their team pages are ready for a roster.') +
        mAges.map(function (a) { var ts = D.more.filter(function (t) { return t.age === a; }); return ts.length ? '<div class="grp"><h3 class="grp__h">' + a + '</h3><div class="tgrid">' + ts.map(teamCard).join('') + '</div></div>' : ''; }).join(''), 'more') + cta();
  };

  P.team = function () {
    var t = team(qs('t')) || D.teams[0], full = !!t.roster, res = full ? t.res : { rec: t.rec, hi: t.hi };
    var coaches = full ? t.coaches : (t.coach ? [[t.coach, 'Coach']] : []);
    var hsTeam = full && t.age !== '14U';
    var facts = [['Age group', t.age], ['Season', '2026-27']];
    if (full) facts.push(['Roster', t.roster.length + ' players listed']);
    if (res && res.rec.length) res.rec.forEach(function (r) { facts.push([r[0] + ' record', r[1]]); });
    var roster = full ? '<div class="tblw"><table class="tbl"><thead><tr><th>#</th><th>Player</th><th>Class</th><th>Positions</th></tr></thead><tbody>' + t.roster.map(function (p) { var c = p[4] ? commitOf(p[1]) : null; return '<tr><td class="num">' + (p[0] || '') + '</td><td><b>' + esc(p[1]) + '</b>' + (c ? '<span class="tag">' + esc(c[2]) + '</span>' : '') + '</td><td>' + (p[2] || '') + '</td><td>' + p[3].join(', ') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="fine">Roster as listed on the team\'s public SportsRecruits page, read December 24, 2026.' + (hsTeam ? '' : ' Players below high school age are shown by first name and last initial.') + ' A college name next to a player is the commitment she lists there.</p>' :
      '<div class="empty"><b>Roster goes here</b><p>This team\'s roster is not public, so no names are shown. On the live site the coach adds players in a minute: number, name, class and positions.</p></div>';
    return phead('Gators ' + esc(t.name), (coaches.length ? coaches.map(function (c) { return c[0]; }).join(', ') + ' &middot; ' : '') + 'Indiana Gators Fastpitch', t.age) +
      sec('', '<div class="split split--top"><div>' + eyebrow('Roster') + '<h2>' + (full ? 'The ' + t.roster.length : 'Players') + '</h2>' + roster + '</div><div><dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>' +
        (coaches.length ? '<h3 class="h3">Coaches</h3><ul class="clist">' + coaches.map(function (c) { return '<li><span class="mono mono--s">' + ini(c[0]) + '</span><span><b>' + esc(c[0]) + '</b><i>' + c[1] + '</i></span></li>'; }).join('') + '</ul>' : '') +
        (res && res.hi.length ? '<h3 class="h3">Results</h3><ul class="rlist">' + res.hi.map(resRow).join('') + '</ul>' + (t.note ? '<p class="fine">' + t.note + '</p>' : '') + '<p class="fine">Highlights from public USSSA pages under this team\'s name. Not every event is shown.</p>' : '') +
        '<div class="row"><a class="btn btn--orange" href="tryouts.html?t=' + t.id + '">Ask about this team</a>' + (hsTeam ? '<a class="btn btn--line" href="players.html?team=' + t.id + '">Players board</a>' : '') + '</div></div></div>') +
      sec('sec--pale', hd('Team schedule', 'A weekend, at a glance ' + smp(), 'Each team page gets its own schedule with field numbers and a map link. The games below are made up to show the layout.') + '<ul class="wk">' + D.sampleWeekend.map(function (g) { return '<li><b>' + g[0] + '</b><span>' + g[1] + '</span><i>' + g[2] + '</i></li>'; }).join('') + '</ul>') + cta();
  };
  window.__IG = { P: P, D: D, C: C, esc: esc, qs: qs, sec: sec, hd: hd, eyebrow: eyebrow, phead: phead, big: big, pic: pic, flyer: flyer, smp: smp, money: money, ini: ini, tel: tel, team: team, allTeams: allTeams, hsPlayers: hsPlayers, commitOf: commitOf, field: field, select: select, note: note, seg: seg, step: step, flow: flow, wireFlows: wireFlows, teamCard: teamCard, alumCard: alumCard, commitCard: commitCard, resRow: resRow, evRow: evRow, cta: cta, newsCard: newsCard, header: header, footer: footer, nice: nice, tile: tile, teeth: teeth, gp: gp, NAV: NAV, MORE: MORE };
})();

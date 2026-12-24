/* Suncats Jimenez sample site. Plain JS, no build step. data.js and data-gen.js hold the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.SJ, G = window.SJ_GEN, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TODAY = '2026-12-23';
  var TEAMS = G.teams, COMMITS = G.commits;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + DAY[d.getDay()].slice(0, 3) + '</i></div>'; }
  function longDate(s) { var d = dt(s); return DAY[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function region(id) { return D.regions.filter(function (r) { return r.id === id; })[0]; }
  function team(id) { return TEAMS.filter(function (t) { return t.id === id; })[0]; }
  function initials(n) { var a = n.replace(/[^A-Za-z' -]/g, '').split(/[ -]+/); return (a[0][0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function kick(t) { return '<p class="kick">' + t + '</p>'; }
  function sec(cls, inner, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>'; }
  function pic(src, w, h, alt, cls, full) { return '<div class="pic ' + (cls || '') + '" style="aspect-ratio:' + w + '/' + h + '"' + (full ? ' data-full="' + full + '" tabindex="0" role="button" aria-label="Open photo: ' + esc(alt || '') + '"' : '') + '><img src="' + src + '" alt="' + esc(alt || '') + '" loading="lazy"></div>'; }
  function gph(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function gpic(id, cls) { var g = gph(id); return pic('img/photos/' + id + '.webp', g[1], g[2], g[3], cls, 'img/photos/' + id + '.webp'); }
  function rays() { return '<div class="rays" aria-hidden="true"></div>'; }
  function paw() { return '<svg class="paw" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="14" cy="27" rx="6" ry="8.5" transform="rotate(-22 14 27)"/><ellipse cx="26" cy="15" rx="6" ry="9" transform="rotate(-8 26 15)"/><ellipse cx="40" cy="15" rx="6" ry="9" transform="rotate(8 40 15)"/><ellipse cx="51" cy="27" rx="6" ry="8.5" transform="rotate(22 51 27)"/><path d="M32 30c-9 0-17 9-17 17 0 6 5 8 9 8 3 0 5-1 8-1s5 1 8 1c4 0 9-2 9-8 0-8-8-17-17-17z"/></svg>'; }

  /* players: every 16U and 18U roster name, plus 14U players who have a recruiting profile */
  var BOARD = (function () {
    var seen = {}, out = [];
    TEAMS.forEach(function (t) {
      if (!t.hs) return;
      t.roster.forEach(function (p) {
        if (t.age === '14U' && !p.sr) return;
        if (seen[p.id]) return; seen[p.id] = 1;
        out.push({ p: p, t: t });
      });
    });
    return out;
  })();
  function findPlayer(id) { var r = null; TEAMS.forEach(function (t) { if (!t.hs) return; t.roster.forEach(function (p) { if (!r && p.id === id) r = { p: p, t: t }; }); }); return r; }
  function avatar(p, cls) {
    return '<span class="av ' + (cls || '') + '">' + (p.img ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.n) + '" loading="lazy">' : '<b>' + initials(p.n) + '</b>') + '</span>';
  }

  var NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['schedule.html', 'Schedule'], ['training.html', 'Workouts'], ['camps.html', 'Camps']];
  var MORE = [['coaches.html', 'Coaches'], ['about.html', 'About'], ['fields.html', 'Practice fields'], ['photos.html', 'Photos'], ['news.html', 'News'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Suncats Jimenez home"><img src="img/logo-gold.png" alt="" width="460" height="459"><span>Suncats <b>Jimenez</b></span></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + a(['coaches.html', 'Coaches']) + '</nav>' +
      '<a class="btn btn--gold hd__cta" href="tryouts.html">Tryouts</a>' +
      '<button class="hd__menu" id="menuBtn" aria-expanded="false" aria-controls="sheet"><span></span><span></span><span></span><em>Menu</em></button>' +
      '</div></header>' +
      '<div class="sheet" id="sheet" hidden><div class="sheet__in">' +
      '<a class="sheet__big sheet__big--gold" href="tryouts.html">2027 Tryouts</a>' + NAV.map(function (n) { return '<a class="sheet__big" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') +
      '<div class="sheet__more">' + MORE.map(a).join('') + '</div>' +
      '<p class="sheet__call">Call or text James: <a href="' + tel(C.phone) + '">' + C.phone + '</a></p>' +
      '</div></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<a class="ft__logo" href="index.html"><img src="img/logo-gold.png" alt="Suncats Jimenez" width="460" height="459" loading="lazy"></a>' +
      '<nav class="ft__nav" aria-label="Footer">' + NAV.concat(MORE).concat([['tryouts.html', 'Tryouts']]).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<p class="ft__reach"><a href="' + tel(C.phone) + '">' + C.phone + '</a> <a href="mailto:' + C.email + '">' + C.email + '</a> <a href="' + C.instagram + '" rel="noopener">Instagram</a></p>' +
      '</div><p class="ft__note">Sample site built for Suncats Jimenez by Main Line Web Design. Not the club\'s official site.</p></footer>';
  }
  function head(title, sub, k) {
    return '<section class="ph">' + rays() + '<div class="wrap">' + kick(k || 'Suncats Jimenez') + '<h1>' + title + '</h1>' + (sub ? '<p class="ph__sub">' + sub + '</p>' : '') + '</div></section>';
  }
  function field(id, label, type, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '" ' + (extra || '') + '></div>'; }
  function select(id, label, opts) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></div>'; }
  function formNote() { return '<p class="form__note">Sample form. Nothing you type here is sent or saved anywhere.</p>'; }
  function callRow(name, phone, label) {
    return '<div class="call"><div><b>' + esc(name) + '</b>' + (label ? '<span>' + label + '</span>' : '') + '</div><div class="call__b"><a class="btn btn--ink btn--sm" href="' + tel(phone) + '">Call ' + phone + '</a><a class="btn btn--line btn--sm" href="' + sms(phone) + '">Text</a></div></div>';
  }
  function contactOf(t) { var a = t.contact.split('|'); return { name: a[0], phone: a[1] }; }
  function rosterCount(t) { return t.roster.length + (t.roster2 ? t.roster2.length : 0); }

  function teamCard(t) {
    var n = rosterCount(t);
    return '<a class="tc" href="team.html?id=' + t.id + '"><span class="tc__age">' + t.age.replace(' / ', '<i>/</i>') + '</span><span class="tc__b"><b>' + esc(t.name.replace(/^\d+U (and 10U )?/, '')) + '</b><i>' + t.city + ', CA</i></span><span class="tc__r">' + (n ? n + ' players' : 'Roster soon') + '</span></a>';
  }
  function commitCard(c) {
    var img = c[3] ? '<img src="img/alumni/' + c[3] + '.webp" alt="' + esc(c[1]) + '" loading="lazy">' : '<b>' + initials(c[1]) + '</b>';
    var inner = '<span class="cm__p">' + img + '</span><span class="cm__t"><b>' + esc(c[1]) + '</b><i>' + esc(c[2]) + '</i><em>Class of ' + c[0] + '</em></span>';
    return c[3] ? '<a class="cm" data-y="' + c[0] + '" href="img/commits/' + c[3] + '.webp" data-full="img/commits/' + c[3] + '.webp" aria-label="' + esc(c[1] + ', ' + c[2] + '. Open the club graphic') + '">' + inner + '</a>' : '<div class="cm" data-y="' + c[0] + '">' + inner + '</div>';
  }
  function staffCard(s, big) {
    var img = s.id ? '<img src="img/coaches/' + s.id + '.webp" alt="' + esc(s.name) + '" loading="lazy" style="object-position:' + (s.pos || '50% 15%') + '">' : '<b>' + initials(s.name) + '</b>';
    return '<article class="st' + (big ? ' st--big' : '') + '"><div class="st__p">' + img + '</div><div class="st__t"><h3>' + esc(s.name) + '</h3><span>' + esc(s.role) + '</span>' + (s.bio ? '<p>' + esc(s.bio) + '</p>' : '') + '</div></article>';
  }
  function tryCta() {
    return '<section class="cta">' + rays() + '<div class="wrap cta__in"><div>' + kick('2027 spring and summer') + '<h2>Want a look? Ask for a private workout.</h2><p>National team openings at 18U, 16U and 14U. Regional teams from 8U up. Fill out the tryout form or call James.</p></div><div class="cta__b"><a class="btn btn--gold" href="tryouts.html">Tryout form</a><a class="btn btn--ghost" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div></section>';
  }
  function proof() {
    var first = COMMITS[COMMITS.length - 1][0], last = COMMITS[0][0];
    return '<div class="proof">' +
      '<div><b>' + C.est + '</b><span>Founded by James Jimenez</span></div>' +
      '<div><b>' + COMMITS.length + '</b><span>College commits listed, classes of ' + first + ' to ' + last + '</span></div>' +
      '<div><b>' + TEAMS.length + '</b><span>Teams on the club menu, 8U to 18U</span></div>' +
      '<div><b>2022</b><span>16U TC National Championship</span></div></div>';
  }

  function alumPh(n) { var c = COMMITS.filter(function (x) { return x[1] === n && x[3]; })[0]; return c ? c[3] : ''; }
  function ages(ts) { var u = []; ts.forEach(function (t) { t.age.split(' / ').forEach(function (a) { if (u.indexOf(a) < 0) u.push(a); }); }); return u.join(', ') + (ts.length > u.length ? ' / ' + ts.length + ' teams' : ''); }
  var P = {};

  P.home = function () {
    var ord = ['2026', '2028', '2027', '2025'], latest = COMMITS.filter(function (c) { return c[3] && ord.indexOf(c[0]) > -1; }).sort(function (x, y) { return ord.indexOf(x[0]) - ord.indexOf(y[0]); }).slice(0, 16);
    var faces = BOARD.filter(function (x) { return x.p.img && x.t.region === 'national'; });
    var pickIds = ['sophia_galindo2', 'maria_hall3', 'makayla_fikes2', 'sydney_semans', 'mulan_hunkin2', 'aubrey_jones10', 'camila_magallon5', 'sarah_fuller4', 'josalyn_stephenson', 'victoria_torsch', 'layla_romero2', 'liliana_azevedo3'];
    var pick = pickIds.map(findPlayer).filter(Boolean);
    var byRegion = {}; TEAMS.forEach(function (t) { byRegion[t.region] = (byRegion[t.region] || 0) + 1; });
    return '<section class="hero">' + rays() + '<div class="wrap hero__in">' +
      '<div class="hero__t"><img class="hero__logo" src="img/logo-gold.png" alt="Suncats Jimenez logo" width="460" height="459">' +
      kick('Est. ' + C.est + ' / ' + C.home) + '<h1>Suncats <em>Jimenez</em> Softball</h1>' +
      '<p class="hero__sub">Travel softball from 8U to 18U, up and down California. ' + COMMITS.length + ' players have gone on to college softball since 2018.</p>' +
      '<div class="hero__b"><a class="btn btn--gold" href="tryouts.html">2027 tryouts</a><a class="btn btn--ghost" href="players.html">Recruiting board</a></div></div>' +
      '<figure class="hero__f">' + gpic('2024') + '<figcaption>Class of 2024 on signing night. Ohio State, Brown, Arkansas, Cal, Syracuse and more.</figcaption></figure>' +
      '</div></section>' +
      '<section class="pband"><div class="wrap">' + proof() + '</div></section>' +

      sec('', '<div class="hd2"><div>' + kick('Committed') + '<h2>Next stop, college softball</h2></div><a class="lnk" href="commits.html">All ' + COMMITS.length + ' commits</a></div>' +
        '<div class="rail" tabindex="0" aria-label="Recent commits">' + latest.map(commitCard).join('') + '</div>') +

      sec('sec--ink', '<div class="split"><div>' + kick('Six regions, one program') + '<h2>From Roseville to Santa Maria</h2><p>' + esc(C.model) + '</p><a class="btn btn--gold" href="teams.html">All ' + TEAMS.length + ' teams</a></div>' +
        '<ol class="route">' + D.cities.map(function (c) { var ts = TEAMS.filter(function (t) { return t.city === c[0]; }); return '<li' + (c[0] === 'San Jose' ? ' class="is-home"' : '') + '><a href="teams.html#' + c[1] + '"><b>' + c[0] + '</b><span>' + ages(ts) + '</span></a></li>'; }).join('') + '</ol></div>') +

      sec('', '<div class="hd2"><div>' + kick('For college coaches') + '<h2>The recruiting board</h2><p>Every high school age Suncat in one place: class, positions, number, team and who to call. No login.</p></div><a class="lnk" href="players.html">All ' + BOARD.length + ' players</a></div>' +
        '<div class="faces">' + pick.map(function (x) { return '<a class="face" href="player.html?id=' + x.p.id + '">' + avatar(x.p) + '<b>' + esc(x.p.n) + '</b><i>' + (x.p.g || '') + (x.p.c ? ' / ' + esc(x.p.c) : '') + '</i></a>'; }).join('') + '</div>') +

      sec('sec--paper', '<div class="duo">' +
        '<a class="promo" href="training.html">' + kick('Every week') + '<h3>Hitting, pitching and catching workouts</h3><p>One hour sessions with James, Dave, George and Alohi. $50 a session. Pick your nights and sign up from your phone.</p><span class="lnk">See the week</span></a>' +
        '<a class="promo promo--maroon" href="camps.html">' + kick('December 22 at CSUMB') + '<h3>Holiday Camp sold out</h3><p>Seven college players on the field with campers for three hours. Get on the list for the next one.</p><span class="lnk">Camp page</span></a>' +
        '</div>') +

      sec('', '<div class="split split--top"><div>' + kick('Who runs it') + '<h2>James Jimenez, owner and director</h2><p>' + esc(D.staff[0].bio) + '</p><ul class="pillars">' + C.pillars.map(function (p) { return '<li>' + paw() + p + '</li>'; }).join('') + '</ul><a class="lnk" href="coaches.html">Meet the staff</a></div>' +
        '<div class="jj">' + pic('img/coaches/james.webp', 600, 800, 'James Jimenez, owner and director', '', 'img/coaches/james.webp') + '</div></div>') +

      sec('sec--paper', '<div class="hd2"><div>' + kick('Signing nights') + '<h2>Nine classes and counting</h2></div><a class="lnk" href="photos.html">All photos</a></div>' +
        '<div class="g3">' + ['2026', '2025', '2023'].map(function (id) { return gpic(id); }).join('') + '</div>') +
      tryCta();
  };

  P.teams = function () {
    return head('Teams', TEAMS.length + ' teams from 8U to 18U, in six regions of California. Every team has its own page with a roster and a coach to call.', 'Spring and summer 2027') +
      '<nav class="jump" aria-label="Regions"><div class="wrap">' + D.regions.map(function (r) { return '<a href="#' + r.id + '">' + r.name.replace('Suncats ', '') + '</a>'; }).join('') + '</div></nav>' +
      D.regions.map(function (r, i) {
        var ts = TEAMS.filter(function (t) { return t.region === r.id; });
        return sec(i % 2 ? 'sec--paper' : '', '<div class="hd2"><div>' + kick(r.where) + '<h2>' + r.name + '</h2><p>' + r.line + '</p></div></div><div class="tgrid">' + ts.map(teamCard).join('') + '</div>', r.id);
      }).join('') + tryCta();
  };

  function rosterTable(list, t) {
    var hasNum = list.some(function (p) { return p.num; }), hasG = list.some(function (p) { return p.g; }), hasPos = list.some(function (p) { return p.pos; });
    return '<div class="ros">' + list.map(function (p) {
      var inner = (hasNum ? '<span class="ros__n">' + (p.num || '') + '</span>' : '') + (t.hs ? avatar(p, 'av--sm') : '') +
        '<span class="ros__b"><b>' + esc(p.n) + '</b>' + (p.c ? '<em>Committed: ' + esc(p.c) + '</em>' : '') + (hasPos && p.pos ? '<i>' + esc(p.pos) + '</i>' : '') + '</span>' + (hasG ? '<span class="ros__g">' + (p.g || '') + '</span>' : '');
      return t.hs && (t.age !== '14U' || p.sr) ? '<a class="ros__r" href="player.html?id=' + p.id + '">' + inner + '</a>' : '<div class="ros__r">' + inner + '</div>';
    }).join('') + '</div>';
  }
  P.team = function () {
    var t = team(qs('id')) || TEAMS[0], r = region(t.region), c = contactOf(t), n = rosterCount(t);
    document.title = t.name + ' | Suncats Jimenez';
    var ros;
    if (n) {
      ros = '<div class="hd2"><div>' + kick(t.src) + '<h2>Roster</h2></div>' + (t.poster ? '<button class="lnk" data-full="img/flyers/' + t.poster + '.webp">See the club graphic</button>' : '') + '</div>' + rosterTable(t.roster, t) +
        (t.roster2 ? '<div class="hd2 hd2--gap"><div>' + kick(t.src2) + '<h2>Second roster</h2></div><button class="lnk" data-full="img/flyers/' + t.poster2 + '.webp">See the club graphic</button></div>' + rosterTable(t.roster2, t) : '') +
        (t.hs ? '' : '<p class="fine">Players 12U and younger are listed by first name and last initial on this sample.</p>');
    } else {
      ros = '<div class="hd2"><div>' + kick('2027') + '<h2>Roster</h2></div></div><div class="empty">' + paw() + '<p><b>The club has not posted this roster yet.</b> This page is ready for it: number, name, grad year and positions, typed in once from a phone.</p></div>';
    }
    return head(t.name, t.city + ', California. ' + r.name + '.', t.age + ' / ' + t.city) +
      sec('', '<div class="split split--top split--wide"><div>' + ros + '</div><aside class="side">' +
        '<div class="card"><h3>Coach to call</h3>' + callRow(c.name, c.phone, t.city) + (t.note ? '<p class="fine">' + esc(t.note) + '</p>' : '') + '</div>' +
        (t.staff ? '<div class="card"><h3>Coaching staff</h3><ul class="plain">' + t.staff.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' : '') +
        '<div class="card"><h3>Schedule</h3><p>Tournament dates, fields and results for this team go here. ' + smp('Sample layout on the schedule page') + '</p><a class="lnk" href="schedule.html">Schedule</a></div>' +
        '<div class="card card--ink"><h3>Play for this team</h3><p>Fill out the tryout form or ask ' + esc(c.name.split(' ')[0]) + ' for a workout.</p><a class="btn btn--gold" href="tryouts.html?team=' + t.id + '">Tryout form</a></div>' +
        '</aside></div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick(r.name) + '<h2>More teams in ' + esc(r.where) + '</h2></div><a class="lnk" href="teams.html">All teams</a></div><div class="tgrid">' + TEAMS.filter(function (x) { return x.region === t.region && x.id !== t.id; }).map(teamCard).join('') + '</div>');
  };

  P.players = function () {
    var years = {}; BOARD.forEach(function (x) { if (x.p.g) years[x.p.g] = 1; });
    years = Object.keys(years).sort();
    var teams = TEAMS.filter(function (t) { return t.hs && BOARD.some(function (x) { return x.t.id === t.id; }); });
    return head('Recruiting board', BOARD.length + ' players on Suncats 16U and 18U rosters, plus 14U players with a recruiting profile. Tap a player for her page.', 'For college coaches') +
      sec('', '<div class="filt"><div class="chips" id="chipsY" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All classes</button>' + years.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '<button class="chip" aria-pressed="false" data-y="c">Committed</button></div>' +
        '<div class="filt__row"><div class="fld fld--inline"><label for="bTeam">Team</label><select id="bTeam"><option value="">All teams</option>' + teams.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div><div class="fld fld--inline"><label for="bQ">Name</label><input id="bQ" type="search" placeholder="Search a name" autocomplete="off"></div></div></div>' +
        '<p class="count" id="bCount"></p>' +
        '<div class="board" id="board">' + BOARD.map(function (x) {
          var p = x.p;
          return '<a class="pc" href="player.html?id=' + p.id + '" data-y="' + (p.g || '') + '" data-t="' + x.t.id + '" data-c="' + (p.c ? 1 : '') + '" data-n="' + esc(p.n.toLowerCase()) + '">' + avatar(p) +
            '<span class="pc__t"><b>' + esc(p.n) + '</b><i>' + [p.g, p.num ? '#' + p.num : '', p.pos ? p.pos.split(', ').slice(0, 3).join(', ') : ''].filter(Boolean).join(' / ') + '</i><em>' + esc(x.t.name) + '</em>' + (p.c ? '<strong>' + esc(p.c) + '</strong>' : '') + '</span></a>';
        }).join('') + '</div>' +
        '<p class="fine">Names, classes, numbers and positions are from the rosters the club posts and the SportsRecruits roster it embeds on its own team pages. Photos are the players\' own profile photos from that roster.</p>') +
      sec('sec--paper', '<div class="split"><div>' + kick('Recruiting contacts') + '<h2>Ask about any Suncat</h2><p>For info on any of our Suncats athletes please contact James or Chris.</p></div><div class="card">' + callRow(C.owner, C.phone, C.ownerRole) + callRow(C.recruit2.name, C.recruit2.phone, 'Recruiting') + '</div></div>');
  };

  P.player = function () {
    var id = qs('id') || 'sample', S = D.samplePlayer, x = id === 'sample' ? null : findPlayer(id);
    var isS = !x, p = isS ? S : x.p, t = isS ? team('18u-national') : x.t, c = contactOf(t);
    document.title = p.n + ' | Suncats Jimenez';
    var facts = [['Class', p.g], ['Positions', p.pos], ['Number', p.num ? '#' + p.num : ''], ['Team', isS ? S.team : t.name], ['Based in', t.city + ', CA']].filter(function (f) { return f[1]; });
    var top = '<section class="pp">' + rays() + '<div class="wrap pp__in">' +
      '<div class="pp__ph">' + (p.img ? '<img src="img/players/' + p.id + '.webp" alt="' + esc(p.n) + '">' : '<b>' + (isS ? paw() : initials(p.n)) + '</b>') + '</div>' +
      '<div class="pp__t">' + kick(isS ? 'Sample recruiting page' : esc(t.name)) + '<h1>' + esc(p.n) + (isS ? ' ' + smp() : '') + '</h1>' +
      (p.c ? '<p class="pp__c">Committed: ' + esc(p.c) + '</p>' : (isS ? '' : '<p class="pp__c pp__c--open">Uncommitted</p>')) +
      '<dl class="facts">' + facts.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="pp__b"><a class="btn btn--gold" href="' + tel(c.phone) + '">Call ' + esc(c.name.split(' ')[0]) + ' about her</a>' + (p.sr ? '<a class="btn btn--ghost" href="' + p.sr + '" rel="noopener">SportsRecruits profile</a>' : '') + '</div>' +
      '</div></div></section>';
    var body;
    if (isS) {
      body = sec('', '<p class="note">' + smp('Sample') + ' Everything on this page is made up to show what a filled-in recruiting page looks like. It is not a real Suncats player.</p>' +
        '<div class="split split--top"><div>' + kick('Measurables') + '<h2>The numbers ' + smp() + '</h2><div class="meas">' + S.meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div>' +
        kick('In her words') + '<p>' + S.blurb + ' ' + smp() + '</p></div>' +
        '<div><div class="card"><h3>School ' + smp() + '</h3><dl class="facts facts--card">' + S.school.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + m[1] + '</dd></div>'; }).join('') + '</dl></div>' +
        '<div class="card"><h3>Where to see her ' + smp() + '</h3><ul class="plain">' + S.events.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul></div>' +
        '<div class="card"><h3>Video</h3><p>A link to her skills video opens here. No video plays on its own.</p></div></div></div>');
    } else {
      body = sec('', '<div class="split split--top"><div>' + kick('Her page') + '<h2>What goes here next</h2><p>The club and her family fill in the rest from a phone: measurables, school and GPA, a skills video link, and the events where coaches can see her. Nothing is shown on this sample that the club has not already made public.</p><a class="lnk" href="player.html?id=sample">See a filled-in sample page</a></div>' +
        '<div><div class="card"><h3>Coach contact</h3>' + callRow(c.name, c.phone, t.name) + (t.region === 'national' ? '' : callRow(C.owner, C.phone, C.ownerRole)) + '</div>' +
        '<div class="card"><h3>Team</h3><p>' + esc(t.name) + ', ' + t.city + '. ' + rosterCount(t) + ' players on the posted roster.</p><a class="lnk" href="team.html?id=' + t.id + '">Team page and roster</a></div></div></div>');
    }
    return top + body + sec('sec--paper', '<div class="hd2"><div>' + kick('Teammates') + '<h2>' + esc(t.name) + '</h2></div><a class="lnk" href="players.html">Whole board</a></div><div class="faces">' + t.roster.filter(function (q) { return q.id !== p.id && (t.age !== '14U' || q.sr); }).slice(0, 12).map(function (q) { return '<a class="face" href="player.html?id=' + q.id + '">' + avatar(q) + '<b>' + esc(q.n) + '</b><i>' + (q.g || '') + '</i></a>'; }).join('') + '</div>');
  };

  P.commits = function () {
    var years = []; COMMITS.forEach(function (c) { if (years.indexOf(c[0]) < 0) years.push(c[0]); });
    var withPh = COMMITS.filter(function (c) { return c[3]; }).length;
    return head('College commits', COMMITS.length + ' Suncats have committed to play college softball, from the class of ' + years[years.length - 1] + ' through the class of ' + years[0] + '.', 'Commits and alumni') +
      sec('', '<div class="chips chips--sticky" id="chipsC" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All ' + COMMITS.length + '</button>' + years.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        years.map(function (y) {
          var list = COMMITS.filter(function (c) { return c[0] === y; }), g = gph(y);
          return '<div class="yr" data-y="' + y + '"><div class="yr__h"><h2>Class of ' + y + '</h2><span>' + list.length + (list.length === 1 ? ' commit' : ' commits') + '</span></div>' +
            (g ? '<figure class="yr__f">' + gpic(y) + '<figcaption>' + g[3] + '</figcaption></figure>' : '') +
            '<div class="cgrid">' + list.map(commitCard).join('') + '</div></div>';
        }).join('') +
        '<p class="fine">Names and schools are as listed on the club\'s College Commits page. ' + withPh + ' photos are cropped from the club\'s own commitment graphics; tap one to see the original.</p>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Retired numbers') + '<h2>' + D.retired.head + '</h2>' + D.retired.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div><div>' + gpic('retired') + '</div></div>') + tryCta();
  };

  function evRow(e, s) { return '<div class="ev' + (e.date < TODAY ? ' is-past' : '') + '">' + tile(e.date) + '<div><span class="ev__k">' + e.kind + (s ? ' ' + smp() : '') + (e.date < TODAY ? ' / Done' : '') + '</span><h3>' + e.title + '</h3><p>' + e.where + '</p><p class="ev__t">' + e.time + '</p>' + (e.link ? '<a class="lnk" href="' + e.link + '">Details</a>' : '') + '</div></div>'; }
  P.schedule = function () {
    return head('Schedule and results', 'One calendar for the whole club, and one for each team. Tournament weekends, tryouts, camps and workouts.', 'Calendar') +
      sec('', '<div class="split split--top"><div><div class="hd2"><div>' + kick('From the club') + '<h2>Dates the club has posted</h2></div></div><div class="evs">' + D.dates.map(function (e) { return evRow(e); }).join('') + '</div>' +
        '<div class="hd2 hd2--gap"><div>' + kick('Every week') + '<h2>Workouts</h2></div><a class="lnk" href="training.html">Sign up</a></div><div class="wk">' + D.workouts.days.map(function (d) { return '<div><b>' + d.d + '</b><span>' + d.times.join(', ') + '</span><i>' + esc(d.coach) + '</i></div>'; }).join('') + '</div></div>' +
        '<div><div class="hd2"><div>' + kick('How it will look') + '<h2>Tournament calendar ' + smp() + '</h2></div></div><p class="note">' + smp() + ' The club does not post a public tournament schedule or results, so the events below are made up to show the layout. Real dates, fields, maps and scores replace them.</p><div class="evs">' + D.sampleDates.map(function (e) { return evRow(e, 1); }).join('') + '</div>' +
        '<div class="card"><h3>Results</h3><p>After each weekend a coach taps in the scores from the dugout and the team page shows the record. No results are shown here because the club has not published any.</p></div></div></div>') + tryCta();
  };

  P.tryouts = function () {
    var T = D.tryout, pre = team(qs('team') || '');
    return head('Tryouts', esc(T.line), T.head) +
      sec('', '<div class="split split--top split--wide"><form class="form sample-form" id="tryForm" data-done="Thanks. On the live site this goes straight to the coach for that age group."><h2>Tryout registration</h2>' +
        '<div class="frow">' + field('t_name', 'Athlete\'s full name', 'text', 'required autocomplete="off"') + field('t_dob', 'Athlete\'s date of birth', 'date') + '</div>' +
        '<div class="frow">' + select('t_grad', 'HS grad year', T.grads) + select('t_age', 'Age group', pre ? [pre.name].concat(T.ages) : T.ages) + '</div>' +
        '<div class="frow">' + select('t_p1', 'Primary position', T.positions) + select('t_p2', 'Secondary position', ['None'].concat(T.positions)) + '</div>' +
        '<div class="frow frow--3">' + select('t_bats', 'Bats', ['Right', 'Left', 'Switch']) + select('t_thr', 'Throws', ['Right', 'Left']) + select('t_shirt', 'T-shirt size', T.shirts) + '</div>' +
        '<div class="frow">' + field('t_team', 'Current travel team') + field('t_nums', '3 number requests', 'text', 'placeholder="7, 12, 22"') + '</div>' +
        '<h3>Parent or guardian</h3><div class="frow">' + field('t_par', 'Full name', 'text', 'required') + field('t_ph', 'Cell phone', 'tel', 'required') + '</div>' + field('t_em', 'Email', 'email') +
        '<p class="fine">' + T.release + '</p><button class="btn btn--ink" type="submit">Send registration</button>' + formNote() + '</form>' +
        '<aside class="side"><div class="card card--ink"><h3>National teams</h3><p>18U, 16U and 14U out of San Jose. Private workouts by appointment.</p>' + '<a class="btn btn--gold" href="' + tel(C.phone) + '">Call James ' + C.phone + '</a></div>' +
        '<div class="card"><h3>What coaches look at</h3><ul class="plain"><li>Fundamentals and softball IQ</li><li>How you compete</li><li>Grades. Academics is on the logo for a reason.</li><li>Character and how you treat teammates</li></ul></div>' +
        pic('img/flyers/mh-tryout.webp', 800, 800, 'Club graphic for the 12U Morgan Hill tryout on December 13', '', 'img/flyers/mh-tryout.webp') + '<p class="fine">Most recent tryout the club posted: 12U Morgan Hill, December 13 at Gunderson High School.</p></aside></div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick('Looking for a home still?') + '<h2>Connect with a Suncats coach near you</h2></div></div>' + contactsBlock());
  };
  function contactsBlock() {
    var groups = [['bay', 'Bay Area'], ['cc', 'Central Coast'], ['ncv', 'Northern Central Valley'], ['scv', 'Southern Central Valley'], ['scc', 'Southern Central Coast']];
    return '<div class="cgroups">' + groups.map(function (g) {
      return '<div class="cg"><h3>' + g[1] + '</h3>' + D.contacts.filter(function (c) { return c[0] === g[0]; }).map(function (c) { return '<div class="cg__r"><p>' + c[1] + '</p><b>' + c[2] + '</b><a href="' + tel(c[3]) + '">' + c[3] + '</a></div>'; }).join('') + '</div>';
    }).join('') + '</div>';
  }

  P.register = function () {
    var hsTeams = TEAMS.map(function (t) { return t.name + ' (' + t.city + ')'; });
    return head('Register', 'Made the team? Accept your spot, pick your number and sign the forms here, all from a phone.', 'Season registration') +
      sec('', '<p class="note">' + smp() + ' The club does not post season fees, so the amounts on this page are made up. There are no card fields on this sample.</p>' +
        '<div class="split split--top split--wide"><form class="form sample-form" id="regForm" data-done="Thanks. On the live site the family gets a receipt and the coach sees the spot is taken."><h2>Player</h2>' +
        '<div class="frow">' + field('r_name', 'Player name', 'text', 'required') + field('r_dob', 'Date of birth', 'date') + '</div>' +
        select('r_team', 'Team', hsTeams) +
        '<div class="frow frow--3">' + field('r_num', 'Jersey number', 'text', 'inputmode="numeric"') + select('r_top', 'Jersey size', D.tryout.shirts) + select('r_grad', 'Grad year', D.tryout.grads) + '</div>' +
        '<h3>Parent or guardian</h3><div class="frow">' + field('r_par', 'Full name', 'text', 'required') + field('r_ph', 'Cell phone', 'tel', 'required') + '</div>' + field('r_em', 'Email', 'email') +
        '<h3>Payment plan ' + smp() + '</h3><div class="seg" role="radiogroup" aria-label="Payment plan"><label><input type="radio" name="r_plan" value="0" checked><span>Pay in full</span></label><label><input type="radio" name="r_plan" value="1"><span>Monthly</span></label></div>' +
        '<label class="chk"><input type="checkbox" required> <span>I have read the club code of conduct and the medical release.</span></label>' +
        '<button class="btn btn--ink" type="submit">Accept spot</button>' + formNote() + '</form>' +
        '<aside class="side"><div class="card"><h3>Season dues ' + smp() + '</h3><dl class="facts facts--card"><div><dt>Spring and summer dues</dt><dd>$1,800</dd></div><div><dt>Uniform package</dt><dd>$350</dd></div><div><dt>Deposit to hold the spot</dt><dd>$300</dd></div></dl><p class="fine">Sample amounts, made up. The club sets the real ones per team.</p></div>' +
        '<div class="card"><h3>Non profit and fundraising</h3><p>The club site has pages for its non profit info and fundraising. Sponsor and fundraiser links for families sit here.</p></div></aside></div>');
  };

  P.training = function () {
    var Wk = D.workouts, n = 0;
    return head('Workouts', esc(Wk.line), 'Hitting, pitching and catching') +
      sec('', '<div class="split split--top split--wide"><div>' + kick('The week') + '<h2>Pick your nights</h2><div class="wk wk--big">' + Wk.days.map(function (d) { return '<div><b>' + d.d + '</b><span>' + d.times.join(' / ') + '</span><p>' + esc(d.what) + '</p><i>' + esc(d.coach) + '</i></div>'; }).join('') + '</div>' +
        '<p class="fine">Days, times, coaches and the $50 price are from the club\'s own workout sign-up sheet for fall 2026. Some weeks add Saturday morning sessions. The dates of the next block are not posted, so this form says "next week".</p>' +
        '<div class="g2">' + pic('img/coaches/james.webp', 600, 800, 'James Jimenez', 'pic--port', '') + pic('img/coaches/george.webp', 204, 272, 'George Plascencia', 'pic--port', '') + '</div></div>' +
        '<form class="form form--ink sample-form" id="wkForm" data-done="You are on the list. On the live site the coach sees your name in that hour right away."><div class="step"><b>1</b><span>Player\'s age group</span></div>' +
        '<div class="seg seg--wrap" role="radiogroup" aria-label="Age group">' + ['18U', '16U', '14U', '12U', '10U'].map(function (a, i) { return '<label><input type="radio" name="w_age" value="' + a + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>Tap the sessions you want</span></div>' +
        Wk.days.map(function (d) { return '<div class="sess"><h4>' + d.d + '<i>' + esc(d.coach) + '</i></h4><div class="sess__o">' + d.times.map(function (t) { n++; return '<label class="opt"><input type="checkbox" name="w_s" value="' + d.d + ' ' + t + '"><span>' + t.replace(':00', '') + '</span></label>'; }).join('') + '</div></div>'; }).join('') +
        '<div class="total" aria-live="polite"><div><span id="wkCount">No sessions picked</span><b id="wkTotal">$0</b></div><p id="wkList"></p></div>' +
        '<div class="step"><b>3</b><span>Player and parent</span></div>' +
        '<div class="frow">' + field('w_name', 'Player name', 'text', 'required') + field('w_team', 'Team') + '</div><div class="frow">' + field('w_par', 'Parent name', 'text', 'required') + field('w_ph', 'Parent cell', 'tel', 'required') + '</div>' +
        '<button class="btn btn--gold" type="submit">Hold my spots</button>' + formNote() + '</form></div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick('What the club teaches') + '<h2>Three things Suncats specialize in</h2></div></div><ul class="tri">' + C.special.map(function (s) { return '<li>' + paw() + '<b>' + s + '</b></li>'; }).join('') + '</ul>') + tryCta();
  };

  P.camps = function () {
    var K = D.camp;
    return head('Holiday Camp', 'Three hours on the turf at CSUMB with Suncats alumni who play in college now.', 'Camps') +
      sec('', '<div class="split split--top split--wide"><div>' +
        '<div class="status"><b>' + K.status + '</b><span>' + esc(K.soldout) + '</span></div>' +
        '<h2>' + K.name + '</h2>' +
        '<dl class="facts facts--card facts--big"><div><dt>When</dt><dd>' + longDate(K.date) + '<br>' + K.time + '</dd></div><div><dt>Where</dt><dd>' + K.where + '<br>' + K.addr + '</dd></div><div><dt>Cost</dt><dd>$' + K.price + ' per camper</dd></div><div><dt>Check-in</dt><dd>' + K.checkin + '</dd></div></dl>' +
        kick('On the field') + '<h3 class="h3">College players running the stations</h3><ul class="inst">' + K.instructors.map(function (i) { return '<li><span class="av av--sm">' + (alumPh(i[0]) ? '<img src="img/alumni/' + alumPh(i[0]) + '.webp" alt="' + esc(i[0]) + '" loading="lazy">' : '<b>' + initials(i[0]) + '</b>') + '</span><span><b>' + esc(i[0]) + '</b><i>' + esc(i[1]) + (i[2] ? ' / ' + i[2] : '') + '</i></span></li>'; }).join('') + '</ul>' +
        kick('Day of camp') + '<ul class="ticks">' + K.dayOf.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<aside class="side">' + pic('img/flyers/holiday-camp.webp', 781, 1200, 'The club flyer for the 2nd Annual Holiday Camp', '', 'img/flyers/holiday-camp.webp') + '<p class="fine">The club\'s own flyer. Tap to open it full size.</p></aside></div>') +
      sec('sec--ink', '<div class="split split--top split--wide"><div>' + kick('Next camp') + '<h2>Get on the list before it sells out</h2><p>This year\'s camp filled up. Save spots for the next one and the club texts you the day registration opens.</p><p class="note note--ink">' + smp() + ' The next camp date is not posted. The $' + K.price + ' price is this year\'s real price, carried over to show the running total.</p></div>' +
        '<form class="form form--ink sample-form" id="campForm" data-done="You are on the list. On the live site you get a text the day registration opens."><div class="step"><b>1</b><span>Camper\'s age group</span></div>' +
        '<div class="seg seg--wrap" role="radiogroup" aria-label="Age group">' + ['8U', '10U', '12U', '14U', '16U', '18U'].map(function (a, i) { return '<label><input type="radio" name="k_age" value="' + a + '"' + (i === 2 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
        '<div class="step"><b>2</b><span>How many campers</span></div><div class="stepper"><button type="button" id="kMinus" aria-label="One fewer camper">-</button><output id="kN">1</output><button type="button" id="kPlus" aria-label="One more camper">+</button></div>' +
        '<div class="step"><b>3</b><span>Add a focus group</span></div><div class="sess__o">' + ['Pitching', 'Catching', 'Hitting', 'Infield', 'Outfield'].map(function (f) { return '<label class="opt opt--w"><input type="checkbox" name="k_f" value="' + f + '"><span>' + f + '</span></label>'; }).join('') + '</div>' +
        '<div class="total" aria-live="polite"><div><span id="kCount">1 camper</span><b id="kTotal">$' + K.price + '</b></div><p id="kList">Nothing is charged on this sample.</p></div>' +
        '<div class="frow">' + field('k_name', 'Camper name', 'text', 'required') + field('k_par', 'Parent name', 'text', 'required') + '</div>' + field('k_ph', 'Parent cell', 'tel', 'required') +
        '<button class="btn btn--gold" type="submit">Save my spots</button>' + formNote() + '</form></div>') +
      sec('', '<div class="duo"><a class="promo" href="training.html">' + kick('Every week') + '<h3>Workouts with Suncats coaches</h3><p>Hitting, pitching and catching, $50 a session.</p><span class="lnk">Sign up</span></a><a class="promo promo--maroon" href="fields.html">' + kick('Where') + '<h3>CSUMB and the other fields</h3><p>Addresses and parking notes for every field the club uses.</p><span class="lnk">Practice fields</span></a></div>');
  };

  P.coaches = function () {
    var S = D.staff, tc = TEAMS.filter(function (t) { return t.staff; });
    return head('Coaches', 'The people who run the program, and the coaches the club lists for each team.', 'Staff') +
      sec('', staffCard(S[0], true) + '<div class="sgrid sgrid--bio">' + S.slice(1, 4).map(function (s) { return staffCard(s); }).join('') + '</div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick('Coaching staff') + '<h2>More of the staff</h2></div></div><div class="sgrid">' + S.slice(4).map(function (s) { return staffCard(s); }).join('') + '</div>') +
      sec('', '<div class="hd2"><div>' + kick('By team') + '<h2>Team coaches</h2><p>As printed on each team\'s roster.</p></div></div><div class="tstaff">' + tc.map(function (t) { return '<a href="team.html?id=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + t.staff.map(esc).join(', ') + '</span></a>'; }).join('') + '</div>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Coaches wanted') + '<h2>Bring your team to Suncats</h2><p>' + esc(C.join) + '</p></div><div class="card card--line">' + callRow(C.owner, C.phone, C.ownerRole) + '</div></div>');
  };

  P.about = function () {
    return head('About Suncats', 'Suncats Softball, est. ' + C.est + '.', 'The club') +
      sec('', '<div class="split split--top"><div>' + C.about.map(function (p) { return '<p class="lead">' + esc(p) + '</p>'; }).join('') + '<h3 class="h3">We specialize in</h3><ul class="ticks">' + C.special.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div><div>' + gpic('2022') + '<p class="fine">Class of 2022, the biggest signing class so far with 23 commits.</p></div></div>') +
      '<section class="pband"><div class="wrap">' + proof() + '</div></section>' +
      sec('sec--paper', '<div class="hd2"><div>' + kick('On the logo') + '<h2>Four words around the paw</h2></div></div><ul class="tri tri--4">' + C.pillars.map(function (p) { return '<li>' + paw() + '<b>' + p + '</b></li>'; }).join('') + '</ul>') +
      sec('sec--ink', '<div class="split"><div>' + kick('Retired numbers') + '<h2>' + D.retired.head + '</h2>' + D.retired.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '<p>Thank you, class of 2019. You\'ll always be part of the Suncats family.</p></div><div>' + gpic('retired') + '</div></div>') +
      sec('', '<div class="split"><div>' + kick('Who runs it') + '<h2>' + C.owner + '</h2><p>' + esc(D.staff[0].bio) + '</p><a class="lnk" href="coaches.html">All coaches</a></div><div class="jj">' + pic('img/coaches/james.webp', 600, 800, 'James Jimenez', '', 'img/coaches/james.webp') + '</div></div>') + tryCta();
  };

  P.fields = function () {
    return head('Practice fields', 'Where Suncats teams practice and hold camps around San Jose and the Monterey Bay.', 'Practice locations') +
      sec('', '<div class="lgrid">' + D.locations.map(function (l) { var q = encodeURIComponent(l.name + ', ' + l.addr + ', ' + l.city); return '<div class="lcard"><h3>' + l.name + '</h3><p>' + l.addr + '<br>' + l.city + '</p>' + (l.note ? '<p class="fine">' + l.note + '</p>' : '') + '<a class="btn btn--line btn--sm" href="https://www.google.com/maps/search/?api=1&query=' + q + '" rel="noopener">Open in Maps</a></div>'; }).join('') + '</div>' +
        '<p class="fine">Addresses are as listed on the club\'s Practice Locations page. Regional teams practice in their own towns; ask the team\'s coach.</p>') + tryCta();
  };

  P.photos = function () {
    return head('Photos', 'Signing nights from 2018 to now, straight from the club\'s own site.', 'Gallery') +
      sec('', '<div class="mason">' + D.gallery.map(function (g) { return '<figure>' + gpic(g[0]) + '<figcaption>' + g[3] + '</figcaption></figure>'; }).join('') + '</div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick('From the rosters') + '<h2>Suncats in uniform</h2><p>Profile photos from the roster the club embeds on its team pages.</p></div><a class="lnk" href="players.html">Recruiting board</a></div><div class="faces faces--dense">' + BOARD.filter(function (x) { return x.p.img; }).slice(0, 24).map(function (x) { return '<a class="face" href="player.html?id=' + x.p.id + '">' + avatar(x.p) + '<b>' + esc(x.p.n) + '</b></a>'; }).join('') + '</div>');
  };

  P.news = function () {
    return head('News', 'What the club has announced lately.', 'Updates') +
      sec('', '<div class="news">' + D.news.map(function (n) { return '<article class="nw">' + (n.img ? '<button class="nw__i" data-full="' + n.img + '" aria-label="Open the club graphic"><img src="' + n.img + '" alt="" loading="lazy"></button>' : '') + '<div><span class="nw__t">' + n.tag + '</span><h2>' + n.title + '</h2><p>' + esc(n.body) + '</p><a class="lnk" href="' + n.link[0] + '">' + n.link[1] + '</a></div></article>'; }).join('') + '</div><p class="fine">Each item is taken from the club\'s home page as of December 23, 2026. The club does not date its posts, so none are dated here.</p>');
  };

  P.contact = function () {
    return head('Contact', 'Let\'s talk.', C.owner + ', ' + C.ownerRole) +
      sec('', '<div class="split split--top split--wide"><form class="form sample-form" id="conForm" data-done="Thanks. On the live site this lands in the club inbox and James gets a text."><h2>Send a message</h2><div class="frow">' + field('c_first', 'First name', 'text', 'required') + field('c_last', 'Last name', 'text', 'required') + '</div><div class="frow">' + field('c_em', 'Email', 'email', 'required') + field('c_ph', 'Phone number', 'tel') + '</div>' +
        select('c_about', 'What is this about', ['Tryouts', 'Recruiting a Suncats player', 'Bringing my team to Suncats', 'Camps and workouts', 'Something else']) +
        '<div class="fld"><label for="c_msg">Comment</label><textarea id="c_msg" name="c_msg" rows="5" required></textarea></div><button class="btn btn--ink" type="submit">Send</button>' + formNote() + '</form>' +
        '<aside class="side"><div class="card card--ink"><h3>' + C.owner + '</h3><p>' + C.ownerRole + '</p><div class="call__b"><a class="btn btn--gold" href="' + tel(C.phone) + '">Call ' + C.phone + '</a><a class="btn btn--ghost" href="' + sms(C.phone) + '">Text</a></div><p><a class="ulink" href="mailto:' + C.email + '">' + C.email + '</a></p></div>' +
        '<div class="card"><h3>Recruiting</h3>' + callRow(C.recruit2.name, C.recruit2.phone, 'Info on any Suncats athlete') + '</div>' +
        '<div class="card"><h3>Follow</h3><a class="lnk" href="' + C.instagram + '" rel="noopener">Instagram: suncatsjimenez</a></div></aside></div>') +
      sec('sec--paper', '<div class="hd2"><div>' + kick('By region') + '<h2>A Suncats coach near you</h2></div></div>' + contactsBlock());
  };

  /* draw */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer() +
    '<div class="lb" id="lb" hidden><button class="lb__x" aria-label="Close">Close</button><img alt=""></div><div class="toast" id="toast" hidden role="status"></div>';

  /* menu */
  var mb = document.getElementById('menuBtn'), sheet = document.getElementById('sheet');
  mb.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; mb.setAttribute('aria-expanded', o); mb.querySelector('em').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('noscroll', o); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img');
  function openLb(src, alt) { lbi.src = src; lbi.alt = alt || ''; lb.hidden = false; document.documentElement.classList.add('noscroll'); lb.querySelector('.lb__x').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.documentElement.classList.remove('noscroll'); }
  document.addEventListener('click', function (e) {
    var f = e.target.closest && e.target.closest('[data-full]');
    if (f && f.getAttribute('data-full')) { e.preventDefault(); var im = f.querySelector('img'); openLb(f.getAttribute('data-full'), im ? im.alt : ''); return; }
    if (!lb.hidden && (e.target === lb || e.target.closest('.lb__x') || e.target === lbi)) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* sample forms: nothing is sent anywhere */
  Array.prototype.forEach.call(document.querySelectorAll('.sample-form'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var done = document.createElement('div'); done.className = 'done' + (f.classList.contains('form--ink') ? ' done--ink' : '');
      done.innerHTML = '<h2>Sample site, nothing was sent</h2><p>' + f.getAttribute('data-done') + '</p><button type="button" class="btn btn--line btn--sm">Back to the form</button>';
      f.hidden = true; f.parentNode.insertBefore(done, f); done.scrollIntoView({ block: 'center' });
      done.querySelector('button').addEventListener('click', function () { done.remove(); f.hidden = false; });
    });
  });

  /* players board filters */
  var board = document.getElementById('board');
  if (board) {
    var st = { y: '', t: '', q: '' }, cards = board.querySelectorAll('.pc'), cnt = document.getElementById('bCount');
    var apply = function () {
      var n = 0;
      Array.prototype.forEach.call(cards, function (c) {
        var ok = (!st.y || (st.y === 'c' ? c.getAttribute('data-c') : c.getAttribute('data-y') === st.y)) && (!st.t || c.getAttribute('data-t') === st.t) && (!st.q || c.getAttribute('data-n').indexOf(st.q) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      cnt.textContent = n + (n === 1 ? ' player' : ' players');
    };
    document.getElementById('chipsY').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; st.y = b.getAttribute('data-y'); Array.prototype.forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', c === b); }); apply(); });
    document.getElementById('bTeam').addEventListener('change', function () { st.t = this.value; apply(); });
    document.getElementById('bQ').addEventListener('input', function () { st.q = this.value.trim().toLowerCase(); apply(); });
    apply();
  }
  /* commits filter */
  var cc = document.getElementById('chipsC');
  if (cc) cc.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return; var y = b.getAttribute('data-y');
    Array.prototype.forEach.call(cc.children, function (c) { c.setAttribute('aria-pressed', c === b); });
    Array.prototype.forEach.call(document.querySelectorAll('.yr'), function (el) { el.hidden = !!y && el.getAttribute('data-y') !== y; });
  });

  /* workouts sign up: running total */
  var wf = document.getElementById('wkForm');
  if (wf) {
    var wcalc = function () {
      var picks = Array.prototype.map.call(wf.querySelectorAll('input[name=w_s]:checked'), function (i) { return i.value; }), n = picks.length;
      document.getElementById('wkCount').textContent = n ? n + (n === 1 ? ' session' : ' sessions') + ' x $' + D.workouts.price : 'No sessions picked';
      document.getElementById('wkTotal').textContent = '$' + n * D.workouts.price;
      document.getElementById('wkList').textContent = picks.join(', ').replace(/:00/g, '');
    };
    wf.addEventListener('change', wcalc); wcalc();
  }
  /* camp list: campers x price */
  var kf = document.getElementById('campForm');
  if (kf) {
    var kn = 1, kcalc = function () {
      var f = Array.prototype.map.call(kf.querySelectorAll('input[name=k_f]:checked'), function (i) { return i.value; });
      document.getElementById('kN').textContent = kn;
      document.getElementById('kCount').textContent = kn + (kn === 1 ? ' camper' : ' campers') + ' x $' + D.camp.price;
      document.getElementById('kTotal').textContent = '$' + kn * D.camp.price;
      document.getElementById('kList').textContent = (f.length ? 'Focus: ' + f.join(', ') + '. ' : '') + 'Nothing is charged on this sample.';
    };
    document.getElementById('kMinus').addEventListener('click', function () { kn = Math.max(1, kn - 1); kcalc(); });
    document.getElementById('kPlus').addEventListener('click', function () { kn = Math.min(6, kn + 1); kcalc(); });
    kf.addEventListener('change', kcalc); kcalc();
  }
})();

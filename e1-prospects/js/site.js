/* E1 Prospects Fastpitch sample site. Plain JS, no build step. data.js holds the content, this file draws each page. */
(function () {
  'use strict';
  var D = window.E1, C = D.club, app = document.getElementById('app'), page = document.body.getAttribute('data-page');
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var TONES = ['#1f2547', '#b9202a', '#3a4378', '#7a1c24', '#2b3566'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function qs(k) { return new URLSearchParams(location.search).get(k); }
  function dt(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function tile(s) { var d = dt(s); return '<div class="dtile"><span>' + MON[d.getMonth()] + '</span><b>' + d.getDate() + '</b><i>' + d.getFullYear() + '</i></div>'; }
  function nice(s) { var d = dt(s); return MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function smp(t) { return '<span class="smp">' + (t || 'Sample') + '</span>'; }
  function eyebrow(t) { return '<p class="eyebrow"><i></i><span>' + t + '</span></p>'; }
  function btn(href, label, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '"><span>' + label + '</span></a>'; }
  function pic(src, ratio, alt, opt) {
    opt = opt || {};
    return '<div class="pic ' + (opt.cls || '') + '" style="aspect-ratio:' + ratio + '"' + (opt.full ? ' data-full="img/' + opt.full + '.webp" data-cap="' + esc(opt.cap || alt || '') + '" tabindex="0" role="button" aria-label="Open picture: ' + esc(alt || '') + '"' : '') + '><img src="img/' + src + '.webp" alt="' + esc(alt || '') + '"' + (opt.eager ? '' : ' loading="lazy"') + (opt.pos ? ' style="object-position:' + opt.pos + '"' : '') + '></div>';
  }
  function team(id) { return D.teams.filter(function (t) { return t.id === id; })[0]; }
  function region(id) { return D.regions.filter(function (r) { return r.id === id; })[0]; }
  function result(id) { return D.results.filter(function (r) { return r.id === id; })[0]; }
  function tname(t) { return 'E1 Prospects ' + t.age + ' ' + t.name; }
  function tel(p) { return 'tel:' + p.replace(/\D/g, ''); }
  function sms(p) { return 'sms:' + p.replace(/\D/g, ''); }
  function ini(n) { var a = n.replace(/[^A-Za-z' -]/g, '').trim().split(/\s+/); return ((a[0] || '?')[0] + (a.length > 1 ? a[a.length - 1][0] : '')).toUpperCase(); }
  function tone(n) { var h = 0, i; for (i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 997; return TONES[h % TONES.length]; }
  function alumSlug(c) { return D.alumPhotos[c[0] + '|' + c[4]] || D.alumPhotos[c[0]] || ''; }
  function gp(id) { return D.gallery.filter(function (g) { return g[0] === id; })[0]; }
  function gpic(id, alt, opt) { var g = gp(id); opt = opt || {}; opt.full = 'photos/' + id; return pic('photos/' + id, opt.ratio || (g[1] + '/' + g[2]), alt || 'E1 Prospects softball', opt); }

  var NAV = [['teams.html', 'Teams'], ['commits.html', 'Alumni'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['camps.html', 'Camps'], ['news.html', 'News']];
  var MORE = [['players.html', 'Players'], ['coaches.html', 'Coaches'], ['about.html', 'About E1'], ['photos.html', 'Photos'], ['gear.html', 'Gear'], ['register.html', 'Register'], ['contact.html', 'Contact']];

  function header() {
    var cur = location.pathname.split('/').pop() || 'index.html';
    function a(n) { return '<a href="' + n[0] + '"' + (cur === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
    return '<div class="top"><div class="wrap"><span>' + C.mantra + '</span><span>Season 10 &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a></span></div></div>' +
      '<header class="hd"><div class="hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="E1 Prospects home"><img src="img/logo.png" alt="Elevate One Fastpitch Prospects logo" width="640" height="640"></a>' +
      '<a class="hd__name" href="index.html">E1 Prospects<small>Fastpitch</small></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(a).join('') + '</nav>' +
      btn('tryouts.html', 'Join E1', 'btn--sm hd__cta') +
      '<button class="hd__menu" type="button" aria-expanded="false" aria-controls="drawer"><i></i><span>Menu</span></button>' +
      '</div></header>' +
      '<div class="drawer" id="drawer"><nav class="drawer__in" aria-label="All pages">' + [['index.html', 'Home']].concat(NAV, MORE).map(a).join('') + '</nav></div>';
  }
  function footer() {
    return '<footer class="ft"><div class="wrap ft__in">' +
      '<div class="ft__top"><img src="img/icon.png" alt="" width="180" height="180"><div><b>' + C.full + '</b>' + C.contact + ' &middot; <a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></div></div>' +
      '<div class="ft__links">' + NAV.concat(MORE).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      '<div class="ft__sample">Sample site built for E1 Prospects Fastpitch by Main Line Web Design. Not the club\'s official site.</div>' +
      '</div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Picture"><button class="lb__x" type="button">Close</button><img alt=""><div class="lb__c"></div></div>';
  }
  function ph(crumb, h1, p, extra) {
    return '<section class="ph pin"><div class="wrap">' + (crumb ? '<div class="crumb">' + crumb + '</div>' : '') + (extra || '') + '<h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>';
  }

  /* shared bits */
  function alumCard(a, withText) {
    var top = a.slug ? pic('alumni/' + a.slug, '4/5', a.name, a.full ? { full: a.full, cap: a.name + ', ' + a.college } : null) : '<div class="alum__ini" style="background:' + tone(a.name) + '">' + ini(a.name) + '</div>';
    return '<article class="alum">' + top + '<div class="alum__b"><b>' + esc(a.name) + '</b><span>' + esc(a.college) + '</span><i>E1 class of ' + a.cls + '</i>' + (a.head ? '<span class="alum__h">' + esc(a.head) + '</span>' : '') + (withText && a.text ? '<p>' + esc(a.text) + '</p>' : '') + '</div></article>';
  }
  function commitCard(c) {
    var s = alumSlug(c);
    return alumCard({ slug: s, name: c[0], college: c[1] + (c[5] ? ', then ' + c[5] : ''), cls: c[4] });
  }
  function resultRow(r) {
    return '<div class="re"><div class="re__top"><span class="badge' + (/Champ|champ/.test(r.badge) ? '' : ' badge--navy') + '">' + esc(r.badge) + '</span><span>' + esc(r.date) + '</span></div>' +
      '<div><h3>' + esc(r.title) + '</h3><p><span class="re__team">' + esc(r.team) + '</span>' + (r.line ? ' &middot; ' + esc(r.line) : '') + '</p></div>' +
      (r.img ? '<button class="linkbtn" type="button" data-full="img/' + r.img + '.webp" data-cap="' + esc(r.team + ': ' + r.title) + '">See the picture</button>' : '<span></span>') + '</div>';
  }
  function evRow(e) {
    var d2 = e.end ? ' to ' + nice(e.end) : '';
    return '<div class="ev">' + tile(e.date) + '<div><h3>' + esc(e.title) + ' ' + (e.sample ? smp() : '') + '</h3><p><b>' + esc(e.team) + '</b> &middot; ' + esc(e.kind) + '</p><p>' + nice(e.date) + d2 + ' &middot; ' + esc(e.where) + '</p></div></div>';
  }
  function staffCard(s, sub, photo) {
    return '<div class="sf"><div class="sf__av" style="background:' + tone(s[0]) + '">' + (photo ? '<img src="img/alumni/' + photo + '.webp" alt="' + esc(s[0]) + '" loading="lazy">' : ini(s[0])) + '</div><div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + (sub ? ' &middot; ' + sub : '') + '</span>' +
      (s[2] ? '<div class="sf__c"><a href="' + tel(s[2]) + '">Call ' + s[2] + '</a><a href="' + sms(s[2]) + '">Text</a></div>' : '') + '</div></div>';
  }
  function fld(label, name, type, opt) {
    opt = opt || {};
    var inner;
    if (type === 'select') inner = '<select name="' + name + '"' + (opt.req ? ' required' : '') + '>' + opt.options.map(function (o) { return '<option' + (o === opt.value ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
    else if (type === 'textarea') inner = '<textarea name="' + name + '" placeholder="' + esc(opt.ph || '') + '"></textarea>';
    else inner = '<input type="' + (type || 'text') + '" name="' + name + '" placeholder="' + esc(opt.ph || '') + '"' + (opt.req ? ' required' : '') + (opt.auto ? ' autocomplete="' + opt.auto + '"' : '') + '>';
    return '<label class="fld"><span>' + label + '</span>' + inner + '</label>';
  }
  function doneBox(title, lines) {
    return '<div class="done" role="status" tabindex="-1"><h3>' + title + '</h3>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<p class="small"><b>This is a sample site. Nothing was sent, saved or charged.</b> On the live site this would go straight to ' + C.contact + ' and the team coach.</p></div>';
  }
  function joinBand() {
    return '<section class="band pin"><div class="wrap two"><div>' + eyebrow('Become E1') + '<h2>Become part of our E1 family</h2></div><div><p>No one team or student athlete is better than the other. We channel the same energy and effort into every student athlete in the organization.</p><div class="btns">' + btn('tryouts.html', 'Ask about a spot') + btn('teams.html', 'Find a team near you', 'btn--line') + '</div></div></div></section>';
  }

  var P = {};

  P.home = function () {
    var feat = D.spotlight[0];
    var counts = {}; D.teams.forEach(function (t) { counts[t.region] = (counts[t.region] || 0) + 1; });
    var four = [D.spotlight[1], D.spotlight[2], D.spotlight[3], D.spotlight[6]];
    var latest = ['midnight', 'alliance', 'afa'].map(function (id) { return D.news.filter(function (n) { return n.id === id; })[0]; });
    return '<section class="hero">' +
      pic('photos/h037', '1200/771', 'An E1 Prospects team on the outfield grass at sunset', { cls: 'hero__pic', eager: true, pos: '50% 60%' }) +
      '<div class="hero__txt pin">' + eyebrow('Elevate One') +
      '<h1>E1 Prospects <span>Fastpitch</span></h1>' +
      '<p>Girls travel softball from 8U to 18U, with ' + D.teams.length + ' teams across Southern California, Arizona, the Northwest and North Dakota. One family, one goal: the next level.</p>' +
      '<div class="btns">' + btn('tryouts.html', 'Join E1') + btn('teams.html', 'See the teams', 'btn--line') + '</div></div></section>' +
      '<div class="factsbar"><div class="facts">' +
      '<div class="fact"><b>' + C.placed + '</b><span>E1 student athletes placed in college programs</span></div>' +
      '<div class="fact"><b>' + D.teams.length + '</b><span>teams on the ' + C.season + ' list, 8U to 18U</span></div>' +
      '<div class="fact"><b>10<em>th</em></b><span>season of E1 softball</span></div>' +
      '<div class="fact"><b>4</b><span>states: California, Arizona, Washington, North Dakota</span></div>' +
      '</div></div>' +

      '<section class="sec"><div class="wrap feat">' + pic('news/lowthers-trophy', '4/5', 'Natalie Lowthers lifts the national championship trophy', { full: 'news/lowthers-trophy', pos: '50% 28%' }) +
      '<div class="feat__txt">' + eyebrow('E1 alumni') + '<h2>From E1 to a national title</h2><div class="feat__meta" style="margin-top:12px">' + esc(feat.name) + ' &middot; E1 class of ' + feat.cls + ' &middot; ' + esc(feat.college) + '</div>' +
      '<p class="lead">' + esc(feat.head) + '. ' + esc(feat.text) + '</p>' +
      '<p>She is one of ' + C.placed + ' E1 student athletes we have helped place in college programs, from junior colleges to Division I.</p>' +
      '<div class="btns">' + btn('commits.html', 'See all ' + C.placed + ' commitments', 'btn--line') + '</div></div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow('Playing at the next level') + '<h2>Where E1 goes next</h2></div><a class="more" href="commits.html">All alumni</a></div>' +
      '<div class="alums">' + four.map(function (a) { return alumCard(a); }).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow(C.season + ' teams') + '<h2>One family, four states</h2></div><a class="more" href="teams.html">All ' + D.teams.length + ' teams</a></div>' +
      '<div class="regions">' + D.regions.map(function (r) {
        return '<a class="region pin" href="teams.html#' + r.id + '"><b>' + counts[r.id] + '</b><h3>' + r.name + '</h3><p>' + r.blurb + '</p><ul>' + D.teams.filter(function (t) { return t.region === r.id; }).map(function (t) { return '<li>' + t.age + ' ' + esc(t.name) + '</li>'; }).join('') + '</ul></a>';
      }).join('') + '</div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow('On the field') + '<h2>Latest from the E1 family</h2></div><a class="more" href="news.html">All news</a></div>' +
      '<div class="cards">' + latest.map(newsCard).join('') + '</div></div></section>' +

      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow('E1 family') + '<h2>' + C.mantra + '</h2></div><a class="more" href="photos.html">All photos</a></div>' +
      '<div class="mosaic">' + gpic('h013', 'An E1 Prospects team', { ratio: '1159/1083' }) + gpic('h021', 'A young E1 Prospects team', { ratio: '4/3' }) + gpic('h041', 'Prospect the Bear, the E1 mascot', { ratio: '4/3', pos: '50% 60%' }) + gpic('h042', 'E1 players with the flag', { ratio: '4/3', pos: '50% 40%' }) + gpic('h012', 'E1 Northwest players jumping', { ratio: '4/3' }) + '</div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow('Camps and showcases') + '<h2>Get seen. Give back.</h2></div><a class="more" href="camps.html">All events and sign up</a></div>' +
      '<div class="cards">' + D.events.slice(0, 3).map(eventCard).join('') + '</div></div></section>' +
      joinBand();
  };

  function newsCard(n) {
    var top;
    if (n.alum) top = pic('alumni/' + n.alum, '16/10', n.title, { pos: '50% 22%' });
    else if (n.img && !n.graphic) top = pic(n.img, '16/10', n.title, { pos: n.pos, full: n.img });
    else top = '<div class="card__type pin"><b>' + (n.id === 'midnight' ? 'Tournament <em>champions</em>' : n.id === 'alliance' ? 'Final <em>4</em>' : n.id === 'mexico' ? 'Team <em>Mexico</em>' : n.id === 'rogel' ? '100 <em>wins</em>' : n.id === 'family' ? 'E1 <em>family</em>' : n.id === 'lapaz' ? 'Copa <em>La Paz</em>' : n.id === 'seniorday' ? 'Senior <em>Day</em>' : 'E1 <em>news</em>') + '</b></div>';
    return '<article class="card" id="' + n.id + '">' + top + '<div class="card__b"><div class="card__d">' + (n.dateText || nice(n.date)) + '</div><h3>' + esc(n.title) + '</h3>' + n.body.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') +
      (n.graphic ? '<button class="linkbtn" type="button" data-full="img/' + n.img + '.webp" data-cap="' + esc(n.title) + '">See the club\'s graphic</button>' : '') + '</div></article>';
  }
  function eventCard(e) {
    var top = e.photo ? pic(e.photo, '16/10', e.name, { pos: '50% 40%' }) : '<div class="card__type pin"><b>' + esc(e.name.split(' ')[0]) + ' <em>' + esc(e.name.split(' ').slice(1, 3).join(' ')) + '</em></b></div>';
    return '<article class="card">' + top + '<div class="card__b"><div class="tagline">' + esc(e.tag) + '</div><h3>' + esc(e.name) + '</h3><p>' + esc(e.text) + '</p><p class="small mute">' + esc(e.last) + '</p>' +
      (e.list ? '<p class="small" style="font-weight:700;margin-top:4px">' + esc(e.listTitle) + '</p><ul class="ul">' + e.list.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') +
      (e.img ? '<button class="linkbtn" type="button" data-full="img/' + e.img + '.webp" data-cap="' + esc(e.name) + '">See the flyer</button>' : '') + '</div></article>';
  }

  P.teams = function () {
    return ph('', C.season + ' teams', D.teams.length + ' teams, 8U through 18U, in four states. Each E1 team carries its coach\'s name or its home region. Tap a team for its staff, results and roster.') +
      '<section class="sec"><div class="wrap">' + D.regions.map(function (r) {
        var ts = D.teams.filter(function (t) { return t.region === r.id; });
        return '<div class="rg" id="' + r.id + '"><div class="rg__h"><h2>' + r.name + '</h2><span>' + ts.length + (ts.length === 1 ? ' team' : ' teams') + '</span></div><div class="tgrid">' + ts.map(function (t) {
          return '<a class="tcard" href="team.html?id=' + t.id + '"><span class="tcard__age">' + t.age + '</span><span class="tcard__name">' + esc(t.name).replace('/', '/<wbr>') + '</span><span class="tcard__base">' + (t.base ? esc(t.base) : 'Home base to be posted') + (t.staff[0] ? '<br>' + esc(t.staff[0][0]) : '') + '</span><span class="tcard__go">Team page</span></a>';
        }).join('') + '</div></div>';
      }).join('') + '</div></section>' +
      '<section class="sec sec--mist"><div class="wrap two"><div>' + eyebrow('Also in the family') + '<h2>14U National team</h2><p class="lead" style="margin-top:12px">' + D.national.lines[0] + ' ' + D.national.lines[1] + '</p><p>' + D.national.event + '</p>' + btn('tryouts.html#national', 'National team tryouts', 'btn--line') + '</div>' +
      '<div>' + gpic('h073', 'An E1 Prospects team lined up before a game', { ratio: '3854/2307' }) + '</div></div></section>' + joinBand();
  };

  P.team = function () {
    var t = team(qs('id')) || D.teams[0], r = region(t.region);
    document.title = tname(t) + ' | E1 Prospects Fastpitch';
    var res = (t.results || []).map(result);
    var sibs = D.teams.filter(function (x) { return x.region === t.region && x.id !== t.id; });
    return ph('<a href="teams.html">Teams</a> / ' + r.name, esc(t.name), (t.base ? 'Based out of ' + esc(t.base) + '.' : 'E1 ' + r.name + '.') + (t.note ? ' ' + t.note : ''), '<span class="ph__age">' + t.age + '</span>') +
      '<section class="sec"><div class="wrap two two--wide"><div class="stack">' +
      (t.photo ? pic(t.photo, t.photo === 'photos/h037' ? '1200/771' : t.photo === 'photos/h074' ? '16/9' : t.photo === 'photos/h072' ? '2/1' : t.photo === 'news/border-madness' ? '4/3' : '1065/1400', tname(t), { full: t.photo, cap: t.photoNote, eager: true }) + '<p class="cap">' + esc(t.photoNote) + '</p>' : '') +
      '<h2 style="margin-top:' + (t.photo ? '26px' : '0') + '">Roster</h2>' +
      '<div class="note"><b>Ready for the ' + C.season + ' roster.</b> The club has not published this team\'s players, so none are shown here. When the coach adds them, each player gets a number, position, grad year and her own recruiting page.</div>' +
      '<table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Grad</th></tr></thead><tbody>' +
      '<tr><td>00</td><td><a href="player.html">Sample Player</a> ' + smp() + '</td><td>SS / 2B</td><td>2028</td></tr>' +
      '<tr class="ghost"><td>&middot;</td><td>Player name</td><td>Pos</td><td>Year</td></tr><tr class="ghost"><td>&middot;</td><td>Player name</td><td>Pos</td><td>Year</td></tr><tr class="ghost"><td>&middot;</td><td>Player name</td><td>Pos</td><td>Year</td></tr></tbody></table>' +
      (res.length ? '<h2 style="margin-top:30px">Results</h2><div class="res">' + res.map(resultRow).join('') + '</div>' : '') +
      '</div><div class="stack">' +
      '<h2>Staff</h2>' + (t.staff.length ? '<div class="staff" style="grid-template-columns:1fr">' + t.staff.map(function (s) { return staffCard(s, '', s[0] === 'Edgar Rogel' ? 'coach-edgar-rogel' : ''); }).join('') + '</div>' : '<div class="note">Coaching staff for this team is not listed on the club site yet. Contact ' + C.contact + ' at <a href="' + tel(C.phone) + '"><b>' + C.phone + '</b></a>.</div>') +
      '<div class="formbox pin" style="margin-top:22px"><h3>Want to play for ' + t.age + ' ' + esc(t.name) + '?</h3><p style="margin:10px 0 16px">Tell us about your player and the coach will get back to you.</p>' + btn('tryouts.html?team=' + t.id + '#ask', 'Ask about a spot') + '</div>' +
      (sibs.length ? '<h3 style="margin-top:26px">More E1 ' + r.name + '</h3><div class="tgrid" style="grid-template-columns:1fr 1fr">' + sibs.slice(0, 4).map(function (x) { return '<a class="tcard" style="min-height:0" href="team.html?id=' + x.id + '"><span class="tcard__age">' + x.age + '</span><span class="tcard__name">' + esc(x.name).replace('/', '/<wbr>') + '</span></a>'; }).join('') + '</div>' : '') +
      '</div></div></section>';
  };

  P.players = function () {
    var c26 = D.commits.filter(function (c) { return c[4] === 2026; });
    return ph('', 'Players', 'The E1 recruiting board for college coaches: every high school age player, with her grad year, position, team and a page of her own.') +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('For college coaches') + '<h2>Recruiting board</h2>' +
      '<p class="lead">Our priority is to connect our student athletes with as many scholarship opportunities as we can, so they can choose the best one for themselves and their families.</p>' +
      '<div class="note"><b>Rosters are not public yet.</b> E1 has not published its ' + C.season + ' rosters, so this board shows one sample player. Once coaches add their rosters, the 16U and 18U players appear here, filtered by grad year and position.</div>' +
      '<div class="chips" style="margin-top:16px"><button class="chip is-on" type="button">All</button><button class="chip" type="button">2027</button><button class="chip" type="button">2028</button><button class="chip" type="button">2029</button><button class="chip" type="button">Pitchers</button><button class="chip" type="button">Catchers</button></div>' +
      '<table class="tbl"><thead><tr><th>No.</th><th>Player</th><th>Pos</th><th>Grad</th></tr></thead><tbody><tr><td>00</td><td><a href="player.html">Sample Player</a> ' + smp() + '</td><td>SS / 2B</td><td>2028</td></tr></tbody></table>' +
      '<div class="btns" style="margin-top:18px">' + btn('player.html', 'Open the sample page') + btn('contact.html', 'Coaches: contact E1', 'btn--line') + '</div></div>' +
      '<div>' + gpic('h029', 'An E1 Prospects pitcher', { ratio: '1/1' }) + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow('Most recent class') + '<h2>Class of 2026: ' + c26.length + ' placed</h2></div><a class="more" href="commits.html">All classes</a></div>' +
      '<div class="alums alums--5">' + c26.map(commitCard).join('') + '</div></div></section>';
  };

  P.player = function () {
    var s = D.samplePlayer, t = team(s.team);
    return ph('<a href="players.html">Players</a> / Sample', 'Sample Player', 'This is a made up player that shows what every E1 high school age player would get. No real E1 athlete is shown.', '<span class="ph__age">#00</span>') +
      '<section class="sec"><div class="wrap two"><div class="stack">' +
      '<div class="alum__ini" style="background:var(--navy);border-radius:6px;aspect-ratio:4/3">SP</div><p class="cap">Player photo goes here ' + smp() + '</p>' +
      '<h2 style="margin-top:22px">At a glance ' + smp() + '</h2>' +
      '<dl class="kv"><dt>Grad year</dt><dd>2028</dd><dt>Positions</dt><dd>SS / 2B</dd><dt>Bats / throws</dt><dd>R / R</dd><dt>Team</dt><dd>E1 Prospects 18U</dd><dt>GPA</dt><dd>Shown only if the family chooses</dd></dl>' +
      '<h2 style="margin-top:26px">Measurables ' + smp() + '</h2><table class="fee"><tr><td>Home to first</td><td>0.00</td></tr><tr><td>Overhand velocity</td><td>00 mph</td></tr><tr><td>Exit velocity</td><td>00 mph</td></tr><tr><td>Pop time</td><td>0.00</td></tr></table><p class="cap">Numbers stay blank until a coach enters tested results.</p>' +
      '</div><div class="stack">' +
      '<h2>Where to see her ' + smp() + '</h2>' + D.schedule.slice(0, 2).map(evRow).join('') +
      '<h2 style="margin-top:26px">For college coaches</h2><p>Each page carries the player\'s skills video link, transcript request and her travel coach\'s contact, so a college coach can go from watching to calling in one tap.</p>' +
      '<div class="formbox pin"><h3>Ask about this player</h3><form class="form sample-form" data-done="Thanks, coach." style="margin-top:14px">' + fld('Your name', 'n', 'text', { req: true }) + fld('College or program', 'c', 'text', { req: true }) + fld('Email', 'e', 'email', { req: true }) + fld('Message', 'm', 'textarea') + '<button class="btn" type="submit"><span>Send to her coach</span></button></form></div>' +
      '</div></div></section>';
  };

  P.commits = function () {
    var years = []; D.commits.forEach(function (c) { if (years.indexOf(c[4]) < 0) years.push(c[4]); });
    return ph('', 'Alumni and commitments', 'We have helped place ' + C.placed + ' E1 student athletes in college programs, from the class of 2017 through the class of 2026.') +
      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow('Where they are now') + '<h2>E1 alumni making news</h2></div></div>' +
      '<div class="alums">' + D.spotlight.map(function (a) { return alumCard(a, true); }).join('') + '</div></div></section>' +
      '<section class="sec sec--mist" id="list"><div class="wrap"><div class="hd2"><div>' + eyebrow('The full list') + '<h2>' + D.commits.length + ' commitments</h2></div></div>' +
      '<p class="small mute" style="margin-top:-10px">As listed on the club\'s College Commitments page. The name after each college is the player\'s E1 team.</p>' +
      '<div class="tools"><input class="search" id="cq" type="search" placeholder="Search a name or college" aria-label="Search a name or college">' +
      '<div class="chips" id="cy"><button class="chip is-on" type="button" data-y="">All</button>' + years.map(function (y) { return '<button class="chip" type="button" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div></div>' +
      '<div id="clist"></div></div></section>' + joinBand();
  };
  function drawCommits() {
    var box = document.getElementById('clist'); if (!box) return;
    var q = (document.getElementById('cq').value || '').toLowerCase().trim(), on = document.querySelector('#cy .is-on'), y = on ? on.getAttribute('data-y') : '';
    var by = {}, order = [];
    D.commits.forEach(function (c) {
      if (y && String(c[4]) !== y) return;
      if (q && (c[0] + ' ' + c[1] + ' ' + c[3] + ' ' + c[5]).toLowerCase().indexOf(q) < 0) return;
      if (!by[c[4]]) { by[c[4]] = []; order.push(c[4]); }
      by[c[4]].push(c);
    });
    box.innerHTML = order.length ? order.map(function (yr) {
      return '<div class="cls"><h3>Class of ' + yr + '</h3><span>' + by[yr].length + (q ? ' found' : ' placed') + '</span></div><div class="rows">' + by[yr].map(function (c) {
        var s = alumSlug(c);
        return '<div class="row"><div class="row__av" style="background:' + tone(c[0]) + '">' + (s ? '<img src="img/alumni/' + s + '.webp" alt="' + esc(c[0]) + '" loading="lazy">' : ini(c[0])) + '</div><div><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + (c[2] ? '<em class="lvl">' + esc(c[2]) + '</em>' : '') + (c[5] ? '<br>then ' + esc(c[5]) : '') + '</span>' + (c[3] ? '<i>E1 ' + esc(c[3]) + '</i>' : '') + '</div></div>';
      }).join('') + '</div>';
    }).join('') : '<p class="note">No one matches that search.</p>';
  }

  P.schedule = function () {
    var real = D.schedule.filter(function (e) { return !e.sample; }), samp = D.schedule.filter(function (e) { return e.sample; });
    return ph('', 'Schedule and results', 'What is on the calendar, and what E1 teams have won.') +
      '<section class="sec"><div class="wrap two"><div><div>' + eyebrow('Coming up') + '<h2>On the calendar</h2></div>' + real.map(evRow).join('') +
      '<p class="small mute" style="margin-top:14px">' + D.national.more + '</p>' +
      '<h3 style="margin-top:30px">How a full season reads ' + smp() + '</h3><p class="small mute" style="margin:6px 0 0">The rows below are made up to show the calendar. Each coach would post their own team\'s dates, and families could filter to one team.</p>' + samp.map(evRow).join('') + '</div>' +
      '<div class="stack">' + gpic('h014', 'An E1 game under a big sky', { ratio: '1024/622' }) + '<div class="note"><b>Team by team.</b> Every team page has room for its own schedule, scores and record, updated by the coach from a phone.</div>' + gpic('h040', 'An E1 pitcher in the circle', { ratio: '3/2' }) + '</div></div></section>' +
      '<section class="sec sec--mist" id="results"><div class="wrap"><div class="hd2"><div>' + eyebrow('Results') + '<h2>Hardware</h2></div></div><div class="res">' + D.results.map(resultRow).join('') + '</div><p class="small mute" style="margin-top:14px">Results as posted by the club on its home and news pages.</p></div></section>';
  };

  P.tryouts = function () {
    var pre = team(qs('team'));
    var N = D.national;
    var opts = ['Not sure yet'].concat(D.teams.map(function (t) { return t.age + ' ' + t.name; })).concat(['14U National']);
    return ph('', 'Join E1', 'E1 teams add players through tryouts, workouts and evaluations. Tell us about your player and the right coach will reach out.') +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('How it works') + '<h2>Three steps</h2>' +
      '<div class="ev"><div class="dtile"><b>1</b></div><div><h3>Reach out</h3><p>Use the form here, or email ' + C.contact + ' at <a href="mailto:' + C.email + '"><b>' + C.email + '</b></a>. You will be contacted shortly afterwards.</p></div></div>' +
      '<div class="ev"><div class="dtile"><b>2</b></div><div><h3>Tryout or evaluation</h3><p>Your player works out with the team that fits her age and where you live.</p></div></div>' +
      '<div class="ev"><div class="dtile"><b>3</b></div><div><h3>Welcome to the family</h3><p>Every E1 student athlete gets the same energy and effort from the organization, whatever her team.</p></div></div>' +
      gpic('h019', 'An E1 Prospects player', { ratio: '4/5', pos: '50% 30%' }) + '</div>' +
      '<div id="ask" class="formbox pin"><h2>Ask about a spot</h2><form class="form sample-form" data-done="Got it. Thank you." style="margin-top:16px">' +
      '<div class="g2">' + fld('Player first name', 'pf', 'text', { req: true }) + fld('Player last name', 'pl', 'text', { req: true }) + '</div>' +
      '<div class="g2">' + fld('Grad year', 'gy', 'select', { options: ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036'] }) + fld('Positions', 'pos', 'text', { ph: 'P, SS, C...' }) + '</div>' +
      fld('Team you are interested in', 'tm', 'select', { options: opts, value: pre ? pre.age + ' ' + pre.name : 'Not sure yet' }) +
      fld('City and state', 'city', 'text', {}) +
      '<div class="g2">' + fld('Parent or guardian name', 'pn', 'text', { req: true, auto: 'name' }) + fld('Parent cell', 'pc', 'tel', { req: true, auto: 'tel' }) + '</div>' +
      fld('Parent email', 'pe', 'email', { req: true, auto: 'email' }) + fld('Anything we should know', 'msg', 'textarea', { ph: 'Current team, travel experience, video link' }) +
      '<button class="btn" type="submit"><span>Send</span></button><p class="small" style="margin:0">Sample form. Nothing is sent.</p></form></div></div></section>' +
      '<section class="sec sec--mist" id="national"><div class="wrap two"><div class="stack">' + eyebrow('New') + '<h2>' + N.title + '</h2><ul class="ul" style="font-size:1rem">' + N.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '<div class="stack"><div class="note"><b>Tryouts.</b> ' + N.first + '<br>' + N.more + '</div><div class="note"><b>Events.</b> ' + N.event + '</div>' + btn('#ask', 'Ask about the National team') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow('Summer 2026') + '<h2>Recent tryout calls</h2></div></div><p class="mute" style="margin-top:-8px">From the club\'s own flyers. These dates have passed. Tap a flyer to see it, or call the coach about openings now.</p>' +
      '<div class="calls">' + D.tryoutCalls.map(function (c) {
        return '<div class="call">' + pic(c.img, '3/4', c.team + ' tryout flyer', { full: c.img, cap: c.team + ' tryout flyer, summer 2026', pos: '50% 0' }) + '<div><h3>' + esc(c.team) + '</h3><p class="small mute" style="margin:2px 0 0">' + esc(c.where) + '</p><p>' + esc(c.text) + '</p>' + (c.phone ? '<p><a href="' + tel(c.phone) + '"><b>' + esc(c.who) + ' ' + c.phone + '</b></a></p>' : '') + '</div></div>';
      }).join('') + '</div></div></section>';
  };

  P.register = function () {
    var opts = D.teams.map(function (t) { return t.age + ' ' + t.name; }).concat(['14U National']);
    return ph('', 'Register', 'For players who have been offered a spot on an E1 team. One form on a phone, no paper.') +
      '<section class="sec"><div class="wrap two"><div class="formbox pin"><h2>Player registration ' + smp() + '</h2><form class="form sample-form" data-done="Registration received." style="margin-top:16px">' +
      '<h3>Player</h3><div class="g2">' + fld('First name', 'pf', 'text', { req: true }) + fld('Last name', 'pl', 'text', { req: true }) + '</div>' +
      '<div class="g2">' + fld('Date of birth', 'dob', 'date', { req: true }) + fld('Grad year', 'gy', 'select', { options: ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036'] }) + '</div>' +
      '<div class="g2">' + fld('Team', 'tm', 'select', { options: opts }) + fld('Jersey size', 'js', 'select', { options: ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'] }) + '</div>' +
      '<div class="g2">' + fld('First choice number', 'n1', 'text', {}) + fld('Second choice number', 'n2', 'text', {}) + '</div>' +
      '<h3>Parent or guardian</h3><div class="g2">' + fld('Name', 'pn', 'text', { req: true, auto: 'name' }) + fld('Cell', 'pc', 'tel', { req: true, auto: 'tel' }) + '</div>' + fld('Email', 'pe', 'email', { req: true, auto: 'email' }) +
      '<label style="display:flex;gap:10px;align-items:flex-start;font-size:.9rem"><input type="checkbox" required style="width:22px;height:22px;flex:none;margin-top:1px"> <span>I have read the E1 player and parent agreement. ' + smp() + '</span></label>' +
      '<button class="btn" type="submit"><span>Submit registration</span></button><p class="small" style="margin:0">Sample form. No payment is taken on this page and nothing is sent.</p></form></div>' +
      '<div class="stack">' + eyebrow('What it covers') + '<h2>Season fees ' + smp() + '</h2><p class="mute">E1 does not post its fees. These rows are made up to show how the page would read. Each team sets its own.</p>' +
      '<table class="fee"><tr><td>Organization fee</td><td>$000</td></tr><tr><td>Team dues, per month</td><td>$00</td></tr><tr><td>Uniform package</td><td>$000</td></tr></table>' +
      '<div class="note" style="margin-top:18px"><b>E1 organizational dri fit.</b> Every E1 student athlete must have the white organizational dri fit for E1 events. It has #BlessedToPlay and the American flag on the back and your state on the left sleeve. A black version can be ordered but is not the mandatory one. To order, email <a href="mailto:' + C.email + '"><b>' + C.email + '</b></a>.</div>' +
      pic('gear/drifit-white', '1024/634', 'The E1 organizational dri fit, front and back', { full: 'gear/drifit-white' }) + '</div></div></section>';
  };

  P.camps = function () {
    return ph('', 'Camps and showcases', 'E1 runs its own college exposure workouts, showcases, a club tournament and free community clinics. Here is what we host, and how to sign up.') +
      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow('What E1 hosts') + '<h2>Events</h2></div></div><div class="cards">' + D.events.map(eventCard).join('') + '</div></div></section>' +
      '<section class="sec pin" id="signup"><div class="wrap two"><div class="stack">' + eyebrow('Sign up') + '<h2>Pick your sessions</h2><p>Choose an age group, tap every session your player will attend, and send it in. One form covers the whole year.</p>' +
      '<p class="small">' + smp() + ' The 2027 dates and all prices below are made up to show the sign up. E1 has not posted its 2027 events. Fastpitch It Forward clinics are free of charge, as the club runs them.</p>' +
      '<div class="pic" style="aspect-ratio:1024/768;margin-top:8px"><img src="img/news/socal-camp.webp" alt="Campers gathered at an E1 college exposure workout" loading="lazy"></div><p class="cap" style="color:#b8bedc">An E1 So Cal College Exposure Workout</p></div>' +
      '<form class="form" id="su">' +
      '<div class="step"><b>1</b><span>Age group</span></div><div class="seg" role="radiogroup" aria-label="Age group">' + D.signupAges.map(function (a, i) { return '<label><input type="radio" name="age" value="' + i + '"' + (i === 1 ? ' checked' : '') + '><span>' + a + '</span></label>'; }).join('') + '</div>' +
      '<div class="step"><b>2</b><span>Sessions ' + smp() + '</span></div><div class="sess" id="sess"></div>' +
      '<div class="total"><span>Total <span id="cnt" style="font-size:.8rem;font-weight:600"></span></span><b id="tot">$0</b></div>' +
      '<div class="step"><b>3</b><span>Player and parent</span></div>' +
      '<div class="g2">' + fld('Player name', 'p', 'text', { req: true }) + fld('Grad year', 'gy', 'select', { options: ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036'] }) + '</div>' +
      '<div class="g2">' + fld('Primary position', 'pos', 'text', {}) + fld('Current team', 'ct', 'text', {}) + '</div>' +
      '<div class="g2">' + fld('Parent name', 'pn', 'text', { req: true, auto: 'name' }) + fld('Parent cell', 'pc', 'tel', { req: true, auto: 'tel' }) + '</div>' + fld('Parent email', 'pe', 'email', { req: true, auto: 'email' }) +
      '<button class="btn" type="submit"><span>Sign up</span></button><p class="small" id="suerr" style="margin:0"></p></form></div></section>' +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('Community first') + '<h2>Fastpitch It Forward</h2><p class="lead">Skill camps hosted free of charge by current and former college softball players.</p><p>Instead of a fee, campers bring canned food or a toy for local families. Clinics have been held in Brawley and Bullhead City. E1 alum Kirstin Mullen, an assistant coach at La Sierra University, ran the 2023 Catcher\'s Exposure Clinic at Meserve Park.</p></div>' +
      '<div class="mosaic" style="grid-template-columns:1fr 1fr">' + pic('news/catchers3', '550/420', 'A catcher at the E1 Catcher\'s Exposure Clinic', { full: 'news/catchers3' }) + pic('news/catchers1', '1/1', 'A camper throwing at the clinic', { full: 'news/catchers1' }) + pic('news/catchers5', '1/1', 'A camper at the clinic', { full: 'news/catchers5' }) + '</div></div></section>';
  };
  function wireSignup() {
    var f = document.getElementById('su'); if (!f) return;
    var picked = {}, box = document.getElementById('sess');
    function age() { return +f.querySelector('input[name="age"]:checked').value; }
    function draw() {
      var a = age(), list = D.sessions.filter(function (s) { return s.ages.indexOf(a) >= 0; });
      Object.keys(picked).forEach(function (k) { if (!list.some(function (s) { return s.id === k; })) delete picked[k]; });
      box.innerHTML = list.map(function (s) {
        return '<button type="button" class="se' + (picked[s.id] ? ' is-on' : '') + '" data-id="' + s.id + '" aria-pressed="' + (picked[s.id] ? 'true' : 'false') + '"><b>' + esc(s.ev) + '</b><em>' + (s.price ? '$' + s.price : 'Free') + '</em><span>' + nice(s.date) + ' &middot; ' + esc(s.time) + ' &middot; ' + esc(s.where) + (s.free ? ' &middot; ' + esc(s.free) : '') + '</span></button>';
      }).join('');
      var ids = Object.keys(picked), tot = 0; ids.forEach(function (k) { tot += D.sessions.filter(function (s) { return s.id === k; })[0].price; });
      document.getElementById('tot').textContent = '$' + tot;
      document.getElementById('cnt').textContent = ids.length ? '(' + ids.length + (ids.length === 1 ? ' session)' : ' sessions)') : '';
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('.se'); if (!b) return; var id = b.getAttribute('data-id'); if (picked[id]) delete picked[id]; else picked[id] = 1; draw(); });
    f.addEventListener('change', function (e) { if (e.target.name === 'age') draw(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ids = Object.keys(picked);
      if (!ids.length) { document.getElementById('suerr').textContent = 'Tap at least one session first.'; return; }
      var tot = 0, lines = ids.map(function (k) { var s = D.sessions.filter(function (x) { return x.id === k; })[0]; tot += s.price; return esc(s.ev) + ', ' + nice(s.date) + (s.price ? ' ($' + s.price + ')' : ' (free)'); });
      var name = f.querySelector('input[name="p"]').value;
      f.outerHTML = doneBox('You are signed up, ' + esc(name) + '.', [lines.join('<br>'), 'Total: <b>$' + tot + '</b>. Payment would be handled by the club, not on this page.']);
      var d = document.querySelector('#signup .done'); if (d) d.focus();
    });
    draw();
  }

  P.coaches = function () {
    var groups = D.regions.map(function (r) {
      var list = []; D.teams.filter(function (t) { return t.region === r.id; }).forEach(function (t) { t.staff.forEach(function (s) { list.push([s, t]); }); });
      return list.length ? '<div class="rg"><div class="rg__h"><h2>' + r.name + '</h2></div><div class="staff">' + list.map(function (x) { return staffCard(x[0], '<a href="team.html?id=' + x[1].id + '">' + x[1].age + ' ' + esc(x[1].name) + '</a>', x[0][0] === 'Edgar Rogel' ? 'coach-edgar-rogel' : ''); }).join('') + '</div></div>' : '';
    }).join('');
    return ph('', 'Coaches', 'Our coaching staff is well versed in the importance of a positive environment for our players and their families.') +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('Organization') + '<h2>Who to call</h2>' +
      '<div class="staff" style="grid-template-columns:1fr">' + staffCard([C.contact, 'E1 Prospects Fastpitch Softball Organization', C.phone]) + staffCard(['Edgar Rogel', 'E1 Northwest Regional Director', '760-550-0087'], '', 'coach-edgar-rogel') + '</div>' +
      '<div class="note"><b>100 wins.</b> Coach Rogel reached 100 high school wins at Liberty Christian School in spring 2026, with three state titles and five appearances in five years.</div>' +
      '<p class="small mute">Names, roles and phone numbers are as printed on the club\'s team pages. Coach photos are shown only where the club has published one with the coach\'s name.</p></div>' +
      '<div>' + gpic('h036', 'An E1 coach in a #BlessedToPlay shirt talks with an umpire', { ratio: '1024/789' }) + '</div></div></section>' +
      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow(C.season) + '<h2>Team staff</h2></div><a class="more" href="teams.html">All teams</a></div>' + groups + '</div></section>' + joinBand();
  };

  P.about = function () {
    return ph('', 'About E1', 'Elevate One. Ten years of creating life changing opportunities for student athletes.') +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('Who we are') + '<h2>A family culture</h2>' +
      '<p class="lead">We have based our success on one formula: a family culture for our student athletes, parents and coaches.</p>' +
      '<p>No one team or student athlete is better than the other. We channel the same energy and effort into every student athlete in our organization.</p>' +
      '<p>Our priority is to connect our student athletes with as many scholarship opportunities as possible, so they can choose the best opportunity for themselves and their families. So far ' + C.placed + ' E1 student athletes have gone on to college programs.</p>' +
      '<div class="btns">' + btn('commits.html', 'See where they went') + btn('teams.html', C.season + ' teams', 'btn--line') + '</div></div>' +
      '<div>' + gpic('h013', 'An E1 Prospects team with its coaches', { ratio: '1159/1083' }) + '</div></div></section>' +

      '<section class="sec sec--mist"><div class="wrap"><div class="hd2"><div>' + eyebrow('What makes it E1') + '<h2>More than softball</h2></div></div><div class="cards">' +
      '<article class="card">' + pic('news/bee-town4', '16/10', 'Toys set out for the Christmas in a Bee Town giveaway', { full: 'news/bee-town4', pos: '50% 60%' }) + '<div class="card__b"><div class="tagline">Community first</div><h3>Toy drives and giveaways</h3><p>Players at the E1 Holiday Toy Drive Tournament donate the toys. In December 2024 more than 220 went to children in Westmorland at the first Christmas in a Bee Town, with J & J Tire Service Company and the VAQBOYS Club.</p></div></article>' +
      '<article class="card">' + pic('news/tcs-flags', '16/10', 'E1 athletes carry the flag of Mexico', { full: 'news/tcs-flags', pos: '50% 60%' }) + '<div class="card__b"><div class="tagline">Heritage</div><h3>Playing for where we come from</h3><p>E1 athletes have represented Mexico, the Dominican Republic and Africa at the Triple Crown International Challenge and the World Fastpitch Classic. E1 teams have played in Mexicali and won the Copa La Paz. Every fall the club wears E1 Prospectos jerseys for Hispanic Heritage Month.</p></div></article>' +
      '<article class="card">' + pic('news/scholar-baller', '16/10', 'An E1 Scholar Baller patch for a 4.0 GPA', { full: 'news/scholar-baller' }) + '<div class="card__b"><div class="tagline">Student first</div><h3>Scholar ballers</h3><p>We call them student athletes for a reason. Three E1 alumni were named to Academic All-District teams in 2026, and the E1 Scholar Baller patch is stitched with a 4.0 GPA.</p></div></article>' +
      '<article class="card">' + pic('photos/h041', '16/10', 'Prospect the Bear in front of the big E1 letters', { full: 'photos/h041', pos: '50% 62%' }) + '<div class="card__b"><div class="tagline">Mascot</div><h3>Prospect the Bear</h3><p>Introduced at the 2022 E1 Battle, our own tournament where every E1 team plays the others in front of college coaches.</p></div></article>' +
      '<article class="card">' + pic('news/senior-day', '16/10', 'E1 Senior Day', { full: 'news/senior-day', pos: '50% 35%' }) + '<div class="card__b"><div class="tagline">Tradition</div><h3>Senior Day</h3><p>Each coach stands up and speaks about their seniors in front of families and softball sisters, with guest speakers for the players.</p></div></article>' +
      '<article class="card">' + pic('photos/h043', '16/10', 'An E1 helmet in front of a Blessed To Play wall', { full: 'photos/h043', pos: '50% 60%' }) + '<div class="card__b"><div class="tagline">Training</div><h3>E1 Training Academy</h3><p>E1 announced a training facility in Corona, California in August 2023, and held its 2024 Senior Day at the E1 Training Academy.</p></div></article>' +
      '</div></div></section>' +

      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('Recruiting') + '<h2>How we get players seen</h2>' +
      '<ul class="ul" style="font-size:1rem"><li>College exposure workouts in front of college coaches</li><li>CALZONA showcase with more than 20 college programs</li><li>Exposure game series against college teams, including Arizona Western College</li><li>SportsRecruits and FieldLevel profiles for E1 athletes</li><li>The Alliance Fastpitch, PGF and Triple Crown events</li></ul>' +
      btn('camps.html', 'Camps and showcases', 'btn--line') + '</div>' +
      '<div class="stack"><h3>Partners and affiliations</h3><p class="mute">EvoShield (uniforms and bags), SportsRecruits, FieldLevel, National Fastpitch Prospects, The Alliance Fastpitch, PGF, Triple Crown Sports, Yuma Fastpitch, Bownet.</p>' +
      '<div class="note"><b>Need to talk to someone?</b> Text HELLO to 741741 to reach the Crisis Text Line. Free, 24/7 and confidential. E1 shares this with every family.</div></div></div></section>' + joinBand();
  };

  P.photos = function () {
    return ph('', 'Photos', 'E1 family, on the field and off. Tap any photo to open it.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="gal">' + D.gallery.map(function (g) { return gpic(g[0], 'E1 Prospects softball photo'); }).join('') + '</div><p class="cap">All photos are from the club\'s own website.</p></div></section>';
  };

  P.news = function () {
    return ph('', 'News', 'Results, alumni and life in the E1 family.') +
      '<section class="sec"><div class="wrap"><div class="cards">' + D.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(newsCard).join('') + '</div></div></section>';
  };

  P.gear = function () {
    return ph('', 'E1 gear', 'The official E1 merch store is open for the fall and winter. This is our 10th anniversary season.') +
      '<section class="sec"><div class="wrap"><div class="hd2"><div>' + eyebrow('E1 merch store') + '<h2>Wear the family</h2></div><a class="btn btn--sm" href="' + C.store + '" target="_blank" rel="noopener"><span>Open the E1 store</span></a></div>' +
      '<div class="gear">' + D.gear.map(function (n) { return pic('gear/g' + n, '3/2', 'E1 merch item', { full: 'gear/g' + n }); }).join('') + '</div><p class="cap">Items shown on the club site in 2026. The store is run by the club\'s supplier and opens in a new tab.</p></div></section>' +
      '<section class="sec sec--mist"><div class="wrap two"><div class="stack">' + eyebrow('Required') + '<h2>The organizational dri fit</h2><p class="lead">A staple of our organization, and part of every E1 player\'s gear.</p><p>Every E1 student athlete needs the white organizational dri fit for E1 events. It carries our mantra, #BlessedToPlay, and the American flag on the back, with the state you represent on the left sleeve. A black version can be ordered but is not the mandatory one.</p><p>To order, email <a href="mailto:' + C.email + '"><b>' + C.email + '</b></a>.</p></div>' +
      '<div class="stack">' + pic('gear/drifit-white', '1024/634', 'The white E1 organizational dri fit', { full: 'gear/drifit-white' }) + pic('gear/drifit-black', '1024/655', 'The black E1 dri fit', { full: 'gear/drifit-black' }) + '</div></div></section>';
  };

  P.contact = function () {
    return ph('', 'Contact', 'Questions about a team, a tryout, an event or recruiting an E1 player.') +
      '<section class="sec"><div class="wrap two"><div class="stack">' + eyebrow('E1 Prospects Fastpitch Softball Organization') + '<h2>' + C.contact + '</h2>' +
      '<div class="btns">' + btn(tel(C.phone), 'Call ' + C.phone) + btn(sms(C.phone), 'Text', 'btn--line') + '</div>' +
      '<dl class="kv" style="margin-top:8px"><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd><dt>X</dt><dd><a href="' + C.x + '" target="_blank" rel="noopener">@E1Prospects</a></dd><dt>Facebook</dt><dd><a href="' + C.facebook + '" target="_blank" rel="noopener">e1fastpitchprospects</a></dd><dt>Teams in</dt><dd>California, Arizona, Washington, North Dakota</dd></dl>' +
      '<div class="note"><b>Looking for one team?</b> Every coach\'s number is on their <a href="teams.html"><b>team page</b></a>.</div>' +
      gpic('h022', 'E1 spelled out in stones in the desert', { ratio: '4/3', pos: '50% 70%' }) + '</div>' +
      '<div class="formbox pin"><h2>Send a message</h2><form class="form sample-form" data-done="Message received." style="margin-top:16px">' + fld('Your name', 'n', 'text', { req: true, auto: 'name' }) + '<div class="g2">' + fld('Email', 'e', 'email', { req: true, auto: 'email' }) + fld('Phone', 'p', 'tel', { auto: 'tel' }) + '</div>' + fld('I am a', 'r', 'select', { options: ['Parent', 'Player', 'College coach', 'Travel coach', 'Sponsor', 'Other'] }) + fld('Message', 'm', 'textarea') + '<button class="btn" type="submit"><span>Send</span></button><p class="small" style="margin:0">Sample form. Nothing is sent.</p></form></div></div></section>';
  };

  /* draw */
  app.innerHTML = header() + '<main>' + (P[page] || P.home)() + '</main>' + footer();

  /* menu */
  var mb = document.querySelector('.hd__menu'), dr = document.getElementById('drawer');
  mb.addEventListener('click', function () { var o = dr.classList.toggle('is-open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });

  /* lightbox */
  var lb = document.getElementById('lb'), lbi = lb.querySelector('img'), lbc = lb.querySelector('.lb__c'), last;
  function openLb(el) { last = el; lbi.src = el.getAttribute('data-full'); lbi.alt = el.getAttribute('data-cap') || ''; lbc.textContent = el.getAttribute('data-cap') || ''; lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); }
  function closeLb() { lb.classList.remove('is-open'); document.body.style.overflow = ''; lbi.removeAttribute('src'); if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-full]');
    if (el) { e.preventDefault(); openLb(el); return; }
    if (lb.classList.contains('is-open') && (e.target === lb || e.target.closest('.lb__x'))) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); openLb(e.target); }
  });

  /* sample forms: nothing is sent anywhere */
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('.sample-form'); if (!f) return;
    e.preventDefault();
    var wrap = document.createElement('div'); wrap.innerHTML = doneBox(f.getAttribute('data-done') || 'Thank you.', []);
    f.parentNode.replaceChild(wrap.firstChild, f);
    var d = document.querySelector('.done'); if (d) { d.focus(); d.scrollIntoView({ block: 'center' }); }
  });

  /* commits filter */
  if (page === 'commits') {
    drawCommits();
    document.getElementById('cq').addEventListener('input', drawCommits);
    document.getElementById('cy').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; [].forEach.call(this.querySelectorAll('.chip'), function (c) { c.classList.remove('is-on'); }); b.classList.add('is-on'); drawCommits(); });
  }
  if (page === 'players') {
    var pc = document.querySelector('.chips');
    if (pc) pc.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; [].forEach.call(pc.querySelectorAll('.chip'), function (c) { c.classList.remove('is-on'); }); b.classList.add('is-on'); });
  }
  if (page === 'camps') wireSignup();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 60); }
})();

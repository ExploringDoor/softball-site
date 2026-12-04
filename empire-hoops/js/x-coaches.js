/* Coaches: every Empire team coach, built from the titles the club posted (teams carry their head coach's name). */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function names(team) { return team.replace(/^(\d+(st|nd|rd|th) Grade|\d+U|Team)\s*/, '').replace(/\s+(Black|Gold)$/, '').split('/').map(function (s) { return s.trim(); }).filter(function (s) { return s && !/^(Girls|teams)$/.test(s); }); }
  function season(iso) { var y = +iso.slice(0, 4), m = +iso.slice(5, 7); return m >= 8 ? y + ' to ' + String(y + 1).slice(2) : (y - 1) + ' to ' + String(y).slice(2); }
  var DIRECTOR = { Raiti: 'staff.html', Klein: 'staff.html', Pursoo: 'staff.html' };

  function build() {
    var c = {};
    D.titles.forEach(function (t) {
      names(t.team).forEach(function (n) {
        var o = c[n] || (c[n] = { name: n, titles: [], teams: {}, girls: 0 });
        o.titles.push(t); o.teams[t.team] = 1; if (t.girls) o.girls++;
      });
    });
    return Object.keys(c).map(function (k) { var o = c[k]; o.titles.sort(function (a, b) { return a.date < b.date ? 1 : -1; }); return o; })
      .sort(function (a, b) { return b.titles.length - a.titles.length || a.name.localeCompare(b.name); });
  }
  function slug(n) { return encodeURIComponent(n); }
  function card(o, h) {
    var latest = o.titles[0], first = o.titles[o.titles.length - 1], pic = o.titles.filter(function (t) { return t.p; })[0];
    return '<a class="coachc" href="coaches.html?c=' + slug(o.name) + '"><div class="coachc__pic">' + (pic ? '<img src="img/ig/t/' + pic.p + '.webp" alt="" loading="lazy">' : '<img src="img/logo.webp" alt="" class="coachc__logo">') + '</div><div class="coachc__b"><span class="tcard__d">' + (o.girls === o.titles.length ? 'Girls' : o.girls ? 'Boys and girls' : 'Boys') + '</span><h3>Coach ' + esc(o.name) + '</h3><div class="coachc__n"><b>' + o.titles.length + '</b><span>' + (o.titles.length === 1 ? 'title' : 'titles') + '<br>' + (first.date.slice(0, 4) === latest.date.slice(0, 4) ? latest.date.slice(0, 4) : first.date.slice(0, 4) + ' to ' + latest.date.slice(0, 4)) + '</span></div><span class="prog__go">See titles ' + h.arrow() + '</span></div></a>';
  }

  X.pages.coaches = function () {
    var h = window.EYA_H, list = build(), q = new URLSearchParams(location.search).get('c');
    var one = q && list.filter(function (o) { return o.name === q; })[0];
    if (one) return profile(one, h, list);
    var withT = {}; list.forEach(function (o) { withT[o.name] = 1; });
    var rest = D.teamCoaches.filter(function (n) { return !withT[n]; });
    return h.top('Coaches', 'The coaches behind the <em>titles</em>', 'Every Empire team carries its head coach\'s name. Here is every coach whose team has won a title the club posted, most titles first.') +
      '<section class="sec"><div class="wrap"><div class="coachgrid">' + list.map(function (o) { return card(o, h); }).join('') + '</div>' +
      (rest.length ? '<div class="head" style="margin-top:44px">' + h.kicker('Also coaching at Empire') + '</div><div class="schools">' + rest.map(function (n) { return '<span>Coach ' + esc(n) + '</span>'; }).join('') + '</div>' : '') +
      '</div></section>' + h.band('Train with an Empire coach', 'Training', 'training.html');
  };

  function profile(o, h, list) {
    document.title = 'Coach ' + o.name + ' | Empire Basketball';
    var by = {}, order = [];
    o.titles.forEach(function (t) { var s = season(t.date); if (!by[s]) { by[s] = []; order.push(s); } by[s].push(t); });
    var photos = []; o.titles.forEach(function (t) { if (t.p && photos.indexOf(t.p) < 0) photos.push(t.p); });
    if (photos[0]) window.EYA_TOP = [photos[0], '50% 25%', 0, 'Coach ' + esc(o.name) + '\'s team with a trophy'];
    return h.top('Coach', 'Coach <em>' + esc(o.name) + '</em>', o.titles.length + (o.titles.length === 1 ? ' title' : ' titles') + ' posted by the club, across ' + order.length + (order.length === 1 ? ' season' : ' seasons') + ' and ' + Object.keys(o.teams).length + (Object.keys(o.teams).length === 1 ? ' team.' : ' teams.') + (DIRECTOR[o.name] ? ' One of Empire\'s directors.' : '')) +

      '<section class="sec"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + h.kicker('Title by title') +
      order.map(function (s) { return '<h3 class="coachp__s">' + s + '</h3><div class="slots" style="margin-bottom:22px">' + by[s].map(function (t) { return '<div class="slot"><b style="font-size:24px">' + esc(t.event) + '</b><span class="t" style="font-size:18px">' + h.MONTHS[h.day(t.date).getMonth()] + ' ' + h.day(t.date).getDate() + '</span><small>' + esc(t.team) + '</small></div>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<div>' + h.kicker('Teams') + '<div class="coachp__teams">' + Object.keys(o.teams).map(function (t) { var has = (D.teams || []).some(function (x) { return x.name === t; }); return has ? '<a href="team.html?t=' + encodeURIComponent(t) + '">' + esc(t) + '</a>' : '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      h.kicker('Photos') + '<div class="coachp__ph">' + photos.slice(0, 8).map(function (p) { return '<img src="img/ig/t/' + p + '.webp" alt="Coach ' + esc(o.name) + '\'s team with a trophy" loading="lazy">'; }).join('') + '</div>' +
      (DIRECTOR[o.name] ? '<a class="btn btn--line" style="margin-top:20px" href="staff.html">Full bio on the staff page</a>' : '') + '</div></div>' +
      '<div class="row" style="margin-top:34px"><a class="btn btn--line" href="coaches.html">All coaches</a><a class="btn btn--line" href="titles.html">Trophy case</a></div></div></section>' +
      h.band('Want to play for Coach ' + esc(o.name) + '?', 'Tryout info', 'tryouts.html');
  }
})();

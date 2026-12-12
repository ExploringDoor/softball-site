/* Site search: one box over pages, titles, coaches, college players, news, camps and events. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var PAGES = [
    ['Scores and schedule', 'scores.html', 'scores schedule games results live final directions court weekend record'],
    ['Teams', 'teams.html', 'travel teams seasons fall winter spring summer practice nassau suffolk boys girls'],
    ['Tryouts', 'tryouts.html', 'tryouts winter spring summer fee 30 practice jersey register'],
    ['Register', 'register.html', 'register sign up tryout little dribblers boot camp uniform sizes'],
    ['Gyms and practices', 'gyms.html', 'gyms gym practice practices location locations directions where court closed moved empire gym nassau suffolk'],
    ['My family', 'family.html', 'my family account parent sign in balance pay kids sign ups messages practices'],
    ['Look up my sign up', 'register.html#lookup', 'look up sign up registration confirmation code waitlist status paid'],
    ['Training', 'training.html', 'training individual small group rates 80 60 50 coach questionnaire performance tykei'],
    ['Book a training session', 'book.html', 'book training schedule time slot request'],
    ['Camps and boot camps', 'camps.html', 'camp summer boot camp columbus veterans mlk presidents night school d-league portledge'],
    ['Little Dribblers and clinics', 'clinics.html', 'little dribblers kindergarten 1st 2nd saturday clinic 300 session'],
    ['Empire in college', 'college.html', 'college commit next level players 1000 points'],
    ['Trophy case', 'titles.html', 'titles championships trophies chips champs'],
    ['Coaches', 'coaches.html', 'coaches team coach'],
    ['News', 'news.html', 'news latest posts'],
    ['Calendar', 'events.html', 'calendar events dates schedule'],
    ['Photos', 'photos.html', 'photos pictures gallery'],
    ['Girls program', 'girls.html', 'girls raiti naismith prep girls hoops'],
    ['For college coaches', 'recruiting.html', 'college coaches recruiting class of 2027 film'],
    ['Recruiting profile', 'profile.html', 'profile recruiting sheet stats gpa film'],
    ['Foundation', 'foundation.html', 'foundation donate scholarship brandon wilson bizo'],
    ['Shoot-a-Thon', 'shootathon.html', 'shoot a thon fundraiser pledge free throws jerseys'],
    ['Parent FAQ', 'faq.html', 'faq questions parents uniform sizes fees email results'],
    ['Player card maker', 'cards.html', 'card maker player card graphic photo'],
    ['Champion post maker', 'champ.html', 'champion post graphic instagram trophy'],
    ['Our story', 'history.html', 'history story 2018 founded'],
    ['Partners and leagues', 'partners.html', 'partners hofstra hoop group ballercam ballertv store bsn'],
    ['Staff', 'staff.html', 'staff directors raiti klein pursoo greene'],
    ['Contact', 'contact.html', 'contact phone text email address directions'],
    ['Coach desk', 'coach.html', 'coach desk inbox post title news announcement evaluation tryout night'],
    ['Front office', 'office.html', 'front office directors sign ups registrations waitlist spots check in gyms practice schedule']
  ];
  function coachNames() {
    var s = {}; D.titles.forEach(function (t) { t.team.replace(/^(\d+(st|nd|rd|th) Grade|\d+U|Team)\s*/, '').replace(/\s+(Black|Gold)$/, '').split('/').forEach(function (n) { n = n.trim(); if (n && !/^(Girls|teams)$/.test(n)) s[n] = (s[n] || 0) + 1; }); });
    return s;
  }
  function index() {
    var out = [];
    PAGES.forEach(function (p) { out.push({ g: 'Pages', t: p[0], s: '', u: p[1], k: (p[0] + ' ' + p[2]).toLowerCase() }); });
    var c = coachNames(); Object.keys(c).forEach(function (n) { out.push({ g: 'Coaches', t: 'Coach ' + n, s: c[n] + (c[n] === 1 ? ' title' : ' titles'), u: 'coaches.html?c=' + encodeURIComponent(n), k: ('coach ' + n).toLowerCase() }); });
    (D.teams || []).forEach(function (t) { out.push({ g: 'Teams', t: t.name, s: t.season, u: 'team.html?t=' + encodeURIComponent(t.name), k: (t.name + ' ' + t.coach + ' team').toLowerCase() }); });
    D.college.forEach(function (p) { out.push({ g: 'College', t: p.name, s: p.school + (p.yr ? ', class of ' + p.yr : ''), u: 'college.html', k: (p.name + ' ' + p.school).toLowerCase() }); });
    D.titles.forEach(function (t) { var tm = (D.teams || []).some(function (x) { return x.name === t.team; }), c = t.team.replace(/^(\d+(st|nd|rd|th) Grade|\d+U|Team)\s*/, '').replace(/\s+(Black|Gold)$/, '').split('/')[0].trim(); out.push({ g: 'Titles', t: t.team, s: t.event + ', ' + t.date.slice(0, 4), u: tm ? 'team.html?t=' + encodeURIComponent(t.team) : (c && !/^(Girls|teams)$/.test(c) ? 'coaches.html?c=' + encodeURIComponent(c) : 'titles.html'), k: (t.team + ' ' + t.event + ' ' + t.date.slice(0, 4)).toLowerCase() }); });
    D.news.forEach(function (n) { out.push({ g: 'News', t: n.h, s: n.d.slice(0, 4), u: 'news.html', k: (n.h + ' ' + n.t).toLowerCase() }); });
    D.camps.forEach(function (c) { out.push({ g: 'Camps', t: c.name, s: c.when, u: 'camps.html', k: (c.name + ' ' + c.when + ' ' + c.items.join(' ')).toLowerCase() }); });
    D.events.forEach(function (e) { var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], p = e.start.split('-'); out.push({ g: 'Calendar', t: e.name, s: M[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0], u: 'events.html', k: (e.name + ' ' + (e.what || '')).toLowerCase() }); });
    D.directors.concat(D.crew).forEach(function (p) { out.push({ g: 'Staff', t: p.name, s: p.role, u: 'staff.html', k: (p.name + ' ' + p.role).toLowerCase() }); });
    return out;
  }
  var ORDER = ['Pages', 'Teams', 'Coaches', 'Staff', 'College', 'Titles', 'News', 'Camps', 'Calendar'];

  X.pages.search = function () {
    var h = window.EYA_H;
    return h.top('Search', 'Find it <em>fast</em>', 'Search coaches, teams, titles, college players, camps and every page.') +
      '<section class="sec"><div class="wrap"><div class="fld srch"><label for="sq">Search Empire</label><input id="sq" type="search" placeholder="Coach, team, school" autocomplete="off" enterkeyhint="search"></div>' +
      '<div class="srch__try" id="stry">' + ['Little Dribblers', 'Tryouts', 'Hofstra', 'Serrano', 'Manhattanville', 'Shoot-a-Thon'].map(function (t) { return '<button class="chip" type="button" data-try="' + t + '">' + t + '</button>'; }).join('') + '</div>' +
      '<div id="sres" aria-live="polite"></div></div></section>';
  };
  X.init.push(function (page) {
    if (page !== 'search') return;
    var idx = index(), q = document.getElementById('sq'), res = document.getElementById('sres');
    function run() {
      var v = q.value.trim().toLowerCase(), words = v.split(/\s+/).filter(Boolean);
      if (!words.length) { res.innerHTML = ''; return; }
      var hits = idx.filter(function (r) { return words.every(function (w) { return r.k.indexOf(w) >= 0; }); });
      if (!hits.length) { res.innerHTML = '<p class="result__empty" style="color:var(--mute);margin-top:24px">Nothing for "' + esc(q.value) + '". Try a coach\'s last name or a college.</p>'; return; }
      var by = {}; hits.forEach(function (r) { (by[r.g] = by[r.g] || []).push(r); });
      res.innerHTML = '<p class="count" style="margin-top:22px">' + hits.length + (hits.length === 1 ? ' result' : ' results') + '</p>' + ORDER.filter(function (g) { return by[g]; }).map(function (g) {
        var list = by[g], more = list.length > 8;
        return '<div class="srch__g"><h2>' + g + ' <span>' + list.length + '</span></h2>' + list.slice(0, 8).map(function (r) { return '<a class="srch__r" href="' + r.u + '"><b>' + esc(r.t) + '</b>' + (r.s ? '<span>' + esc(r.s) + '</span>' : '') + '</a>'; }).join('') + (more ? '<p class="mute" style="font-size:14px;margin:10px 0 0">and ' + (list.length - 8) + ' more</p>' : '') + '</div>';
      }).join('');
    }
    q.addEventListener('input', run);
    document.getElementById('stry').addEventListener('click', function (e) { var b = e.target.closest('[data-try]'); if (!b) return; q.value = b.getAttribute('data-try'); run(); q.focus(); });
    var pre = new URLSearchParams(location.search).get('q'); if (pre) { q.value = pre; run(); } else q.focus({ preventScroll: true });
  });
})();

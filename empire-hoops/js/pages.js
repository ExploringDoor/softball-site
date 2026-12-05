/* Empire Basketball sample, round 2 pages. Loaded before site.js; helpers come from window.EYA_H at render time. */
(function () {
  var X = window.EYA_X = { pages: {}, home: {}, after: {}, init: [] };
  var D = window.EYA;
  function H() { return window.EYA_H; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ig(p, alt, small) { return '<img src="img/ig/' + (small ? 't/' : '') + p + '.webp" alt="' + esc(alt || '') + '" loading="lazy" decoding="async">'; }
  /* coach desk posts (js/x-local.js): photo lives in D.localPhoto[photoKey]; no photo at all = empty string */
  function pic(p, key, alt, small) { var L = D.localPhoto || {}; if (key && L[key]) return '<img src="' + L[key] + '" alt="' + esc(alt || '') + '" decoding="async">'; return p ? ig(p, alt, small) : ''; }
  function tkey(t) { return (t.photoKey || t.p || t.date) + '|' + t.event; }
  function tpost(t) { return { p: t.p, photoKey: t.photoKey, date: t.date, event: t.event, teams: [] }; }
  function shortDate(iso) { var h = H(), d = h.day(iso); return h.MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function monthYear(iso) { var h = H(), d = h.day(iso); return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()] + ' ' + d.getFullYear(); }
  function chips(name, list, on) { return '<div class="chips chips--dark" data-filter="' + name + '" role="group">' + list.map(function (c) { return '<button class="chip" type="button" data-v="' + esc(c[0]) + '" aria-pressed="' + (c[0] === on) + '">' + c[1] + '</button>'; }).join('') + '</div>'; }
  function onChips(name, cb) {
    var g = document.querySelector('[data-filter="' + name + '"]'); if (!g) return;
    g.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; g.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); cb(b.getAttribute('data-v')); });
  }
  function season(iso) { var y = +iso.slice(0, 4), m = +iso.slice(5, 7); return m >= 8 ? y + '-' + String(y + 1).slice(2) : (y - 1) + '-' + String(y).slice(2); }
  function band3(t) { var m = t.match(/^(\d+)(st|nd|rd|th) Grade/); if (m) { var g = +m[1]; return g <= 5 ? 'young' : g <= 8 ? 'middle' : 'hs'; } var u = t.match(/^(\d+)U/); if (u) return +u[1] <= 12 ? 'middle' : 'hs'; return 'other'; }
  function coachOf(team) { return team.replace(/^(\d+(st|nd|rd|th) Grade|\d+U|Team)\s*/, '').replace(/\s+(Black|Gold)$/, '').split('/'); }
  var NOW = ['Aaron Rodriguez', 'Ajanni Flemming', 'Amare Collins', 'Austyn Wrynn', 'Chris Williams', 'Daniel Stevens', 'Deshawn Wilson', 'Drew Feinstein', 'Jackson Carey', 'Jaden Battle', 'Kuno Santos', 'Malachi Moore', 'Mark Reeves Jr.', 'Mohammed Keita', 'Myles Cumberland', 'Nick Ruisi', 'Raymond Kinnard', 'Stevie Williams', 'Tyler Kuhn'];
  var IGURL = 'https://www.instagram.com/empireyouthathletics/';

  /* ================= home blocks ================= */
  X.home.numbers = function () {
    var schools = {}; D.college.forEach(function (c) { schools[c.school] = 1; });
    var n = [['2018', 'Founded by three coaches'], [D.college.length, 'Players at the next level'], [D.titles.length, 'Team titles posted since 2022'], ['$80K+', 'Raised at the first Shoot-a-Thon']];
    return '<section class="nums"><div class="wrap nums__in">' + n.map(function (x) { return '<div class="num"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div></section>';
  };
  X.home.hofstra = function () {
    var h = H();
    return '<section class="sec sec--tight"><div class="wrap"><a class="feature" href="news.html"><div class="feature__pic">' + ig(7, 'Official sponsor graphic for the Hofstra Island Invitational') + '</div><div class="feature__b">' + h.tag('November 27 to 29, 2026') + '<h2>Title sponsor of the <em>Hofstra Island Invitational</em></h2><p>Six college games on Long Island. Empire athletes got pregame handshakes, postgame talks with coaches and players, halftime games on the court, their own clinic, and tickets all weekend. The weekend ended with a Hofstra W.</p><span class="prog__go">Read the news ' + h.arrow() + '</span></div></a></div></section>';
  };
  X.home.titles = function () {
    var h = H(), seen = {}, posts = [];
    D.titles.forEach(function (t) { var k = tkey(t); if (!seen[k]) { seen[k] = tpost(t); posts.push(seen[k]); } seen[k].teams.push(t.team); });
    return '<section class="sec sec--floor"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Trophy case') + '<h2 class="h2"><em>' + D.titles.length + '</em> titles and counting</h2></div><div><p class="lede">Every championship the club has posted since 2022, from 2nd grade to 17U.</p><a class="btn btn--line" href="titles.html">Open the trophy case ' + h.arrow() + '</a></div></div>' +
      '<div class="tgrid tgrid--swipe">' + posts.slice(0, 6).map(tcard).join('') + '</div></div></section>';
  };
  function teamLink(t) {
    if ((D.teams || []).some(function (x) { return x.name === t; })) return '<a href="team.html?t=' + encodeURIComponent(t) + '">' + esc(t) + '</a>';
    var c = coachOf(t)[0]; c = c && c.trim();
    return c && !/^(Girls|teams)$/.test(c) ? '<a href="coaches.html?c=' + encodeURIComponent(c) + '">' + esc(t) + '</a>' : esc(t);
  }
  function tcard(x) {
    var im = pic(x.p, x.photoKey, x.teams.join(', ') + ' with their trophy', true);
    return '<article class="tcard"><div class="tcard__pic' + (im ? '' : ' tcard__pic--none') + '">' + (im || '<span>Champions</span>') + '</div><div class="tcard__b"><span class="tcard__d">' + shortDate(x.date) + '</span><h3>' + esc(x.event) + '</h3><ul>' + x.teams.slice(0, 3).map(function (t) { return '<li>' + teamLink(t) + '</li>'; }).join('') + (x.teams.length > 3 ? '<li class="tmore">+' + (x.teams.length - 3) + ' more</li>' : '') + '</ul></div></article>';
  }
  X.home.college = function () {
    var h = H(), schools = []; D.college.forEach(function (c) { if (schools.indexOf(c.school) < 0) schools.push(c.school); });
    return '<section class="sec"><div class="wrap"><div class="head head--split"><div>' + h.kicker('The next level') + '<h2 class="h2">From Empire Gym to <em>' + schools.length + ' colleges</em></h2></div><div><p class="lede">"The goal has always been bigger than basketball." Empire players are suiting up from Temple to Rochester to Johns Hopkins.</p><div class="row"><a class="btn" href="college.html">See every player ' + h.arrow() + '</a><a class="btn btn--line" href="recruiting.html">For college coaches</a></div></div></div>' +
      '<div class="faces">' + D.college.filter(function (c) { return c.ph; }).slice(0, 8).map(function (c) { return '<a class="face" href="college.html"><img src="img/college/' + c.ph + '.webp" alt="' + esc(c.name) + '" loading="lazy"><b>' + esc(c.name) + '</b><span>' + esc(c.school) + '</span></a>'; }).join('') + '</div></div></section>';
  };
  X.home.news = function () {
    var h = H();
    return '<section class="sec"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Latest') + '<h2 class="h2">Empire <em>news</em></h2></div><div><a class="btn btn--line" href="news.html">All news ' + h.arrow() + '</a></div></div><div class="ngrid ngrid--swipe">' + D.news.filter(function (n) { return n.p || n.photoKey; }).slice(0, 3).map(ncard).join('') + '</div></div></section>';
  };
  function ncard(n) {
    var im = pic(n.p, n.photoKey, n.h, true), url = (D.igPost || {})[n.p], tag = url ? 'a' : 'article';
    return '<' + tag + (url ? ' href="' + url + '" target="_blank" rel="noopener"' : '') + ' class="ncard' + (url ? ' ncard--link' : '') + '" data-k="' + esc(n.k) + '">' + (im ? '<div class="ncard__pic">' + im + '</div>' : '') + '<div class="ncard__b"><span class="tcard__d">' + shortDate(n.d) + ' &nbsp;/&nbsp; ' + D.newsKinds[n.k] + '</span><h3>' + esc(n.h) + '</h3><p>' + esc(n.t) + '</p>' + (url ? '<span class="ncard__go">See the post &rarr;</span>' : '') + '</div></' + tag + '>';
  }
  X.home.tools = function () {
    var h = H(), t = [['register.html', 'Register', 'Tryouts, Little Dribblers and boot camps in a few taps.'], ['gyms.html', 'Gyms and practices', 'Where is practice tonight? Every gym, with any change.'], ['cards.html', 'Player card maker', 'Turn a photo into an Empire trading card.'], ['champ.html', 'Champion post maker', 'Coaches: a title graphic ready for Instagram.'], ['profile.html', 'Recruiting profile', 'High schoolers: a one page sheet for college coaches.'], ['book.html', 'Book training', 'Pick a time with an Empire coach.'], ['shootathon.html', 'Shoot-a-Thon board', 'Back a shooter, watch the bar fill.'], ['faq.html', 'Parent FAQ', 'Uniforms, tryouts, practices, answered.'], ['coach.html', 'Coach desk', 'Inbox, post a title, tryout night ratings.'], ['office.html', 'Front office', 'Directors: sign ups, spots, check in, gyms.']];
    return '<section class="sec"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Built for Empire families') + '<h2 class="h2">Tools, not just <em>pages</em></h2></div><p class="lede">Things families and coaches can actually do here.</p></div><div class="tools">' + t.map(function (x, i) { return '<a class="tool" href="' + x[0] + '"><span class="prog__n">' + (i < 9 ? '0' : '') + (i + 1) + '</span><b>' + x[1] + '</b><span>' + x[2] + '</span></a>'; }).join('') + '</div></div></section>';
  };
  X.home.foundation = function () {
    var h = H();
    return '<section class="sec sec--floor"><div class="wrap gym"><div class="gym__pic">' + ig(70, 'Empire families at the 4th Annual Shoot-a-Thon') + '</div><div>' + h.kicker('Empire Athletics Foundation') + '<h2 class="h2">We shoot for <em>Coach Bizo</em></h2><p class="lede" style="margin-top:16px">Every spring the whole program comes together for the Shoot-a-Thon in memory of Coach Brandon Wilson. It funds scholarships, helps families who need it, and keeps Empire fees down.</p><div class="row"><a class="btn" href="foundation.html">The Foundation ' + h.arrow() + '</a></div></div></div></section>';
  };

  /* ================= College wall ================= */
  X.pages.college = function () {
    var h = H(), yrs = [['all', 'All'], ['commit', '2027 commits']], seen = {};
    D.college.map(function (c) { return c.yr; }).filter(function (y) { return y && y < 2027; }).sort(function (a, b) { return b - a; }).forEach(function (y) { if (!seen[y]) { seen[y] = 1; yrs.push([String(y), 'Class of ' + y]); } });
    yrs.push(['now', 'On the 2026-27 list']);
    return h.top('The next level', 'Empire in <em>college</em>', 'Players who came through Empire and went on to play college basketball, as the club has posted them. "2027 class, you\'re up next."') +
      '<section class="sec"><div class="wrap"><div class="filters">' + chips('yr', yrs, 'all') + '<div class="fld fld--search"><label for="cq">Find a player or school</label><input id="cq" type="search" placeholder="Name or school" autocomplete="off"></div></div>' +
      '<p class="count" id="ccount"></p><div class="cgrid" id="cgrid"></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head">' + h.kicker('Milestones') + '<h2 class="h2">The <em>1,000 point</em> club</h2></div><div class="mil">' + D.thousand.map(function (t) { return '<div class="mil__r"><b>' + esc(t.name) + '</b><span>' + esc(t.what) + '</span><i>' + t.when + '</i></div>'; }).join('') + '</div></div></section>' +
      h.band('College coach? See the class of 2027.', 'For college coaches', 'recruiting.html');
  };
  function drawCollege(state) {
    var g = document.getElementById('cgrid'); if (!g) return;
    var q = state.q.toLowerCase();
    var rank = function (c) { return c.ph ? 0 : c.p ? 1 : c.commit ? 2 : 3; };
    var list = D.college.slice().sort(function (a, b) { return rank(a) - rank(b); }).filter(function (c) {
      if (state.yr === 'commit' && !c.commit) return false;
      if (state.yr === 'now' && NOW.indexOf(c.name) < 0) return false;
      if (/^\d+$/.test(state.yr) && String(c.yr) !== state.yr) return false;
      return !q || (c.name + ' ' + c.school).toLowerCase().indexOf(q) >= 0;
    });
    document.getElementById('ccount').textContent = list.length + (list.length === 1 ? ' player' : ' players');
    g.innerHTML = list.length ? list.map(function (c) {
      var initials = c.name.split(' ').filter(function (w) { return /^[A-Z]/.test(w) && w !== 'Jr.'; }).map(function (w) { return w[0]; }).join('').slice(0, 2);
      var photo = c.ph ? '<img src="img/college/' + c.ph + '.webp" alt="' + esc(c.name) + '" loading="lazy">' : c.p ? ig(c.p, c.name, true) : '<div class="ccard__ini"><b>' + initials + '</b><span>' + esc(c.school) + '</span></div>';
      var line = [c.pos, c.ht ? c.ht.replace('-', "'") + '"' : '', c.cy].filter(Boolean).join(' &nbsp;/&nbsp; ');
      return '<article class="ccard' + (c.commit ? ' ccard--commit' : '') + '"><div class="ccard__pic">' + photo + (c.commit ? '<span class="ccard__flag">Committed</span>' : '') + '</div><div class="ccard__b"><span class="ccard__school">' + esc(c.school) + '</span><h3>' + esc(c.name) + '</h3><span class="tcard__d">' + (c.commit ? 'Class of ' + c.yr + ' commit' : c.yr ? 'Empire class of ' + c.yr : 'Empire alum') + '</span>' + (line ? '<span class="ccard__line">' + line + '</span>' : '') + (c.note ? '<p>' + esc(c.note) + '</p>' : '') + (c.credit ? '<small class="ccard__cr">Photo: ' + esc(c.credit) + '</small>' : '') + '</div></article>';
    }).join('') : '<p class="result__empty" style="color:var(--mute)">No match.</p>';
  }

  /* ================= Trophy case ================= */
  X.pages.titles = function () {
    var h = H(), seasons = [['all', 'All']], s = {};
    D.titles.forEach(function (t) { var k = season(t.date); if (!s[k]) { s[k] = 1; seasons.push([k, k]); } });
    return h.top('Trophy case', '<em>' + D.titles.length + '</em> titles', 'Every team championship Empire has posted since spring 2022. Teams are named for their head coach, so "7th Grade Tous" is Coach Tous\'s 7th grade team.') +
      '<section class="sec"><div class="wrap"><div class="filters"><div class="pick"><span class="pick__l">Season</span>' + chips('season', seasons, 'all') + '</div><div class="pick"><span class="pick__l">Program</span>' + chips('prog', [['all', 'All'], ['boys', 'Boys'], ['girls', 'Girls']], 'all') + '</div><div class="pick"><span class="pick__l">Age</span>' + chips('age', [['all', 'All'], ['young', '2nd to 5th'], ['middle', '6th to 8th'], ['hs', 'High school']], 'all') + '</div></div>' +
      '<p class="count" id="tcount"></p><div class="tgrid" id="tgrid"></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Coaches') + '<h2 class="h2">Most <em>titles</em></h2></div><p class="lede">Counted from the teams in the trophy case. It follows the filters above.</p></div><ol class="board" id="board"></ol></div></section>' +
      h.band('Want a ring with Empire?', 'Tryout info', 'tryouts.html');
  };
  function drawTitles(st) {
    var g = document.getElementById('tgrid'); if (!g) return;
    var list = D.titles.filter(function (t) { return (st.season === 'all' || season(t.date) === st.season) && (st.prog === 'all' || (st.prog === 'girls') === t.girls) && (st.age === 'all' || band3(t.team) === st.age); });
    var seen = {}, posts = [];
    list.forEach(function (t) { var k = tkey(t); if (!seen[k]) { seen[k] = tpost(t); posts.push(seen[k]); } seen[k].teams.push(t.team); });
    document.getElementById('tcount').textContent = list.length + (list.length === 1 ? ' title' : ' titles') + ' at ' + posts.length + (posts.length === 1 ? ' event' : ' events');
    var lim = st.all ? posts.length : 12;
    g.innerHTML = posts.length ? posts.slice(0, lim).map(tcard).join('') : '<p class="result__empty" style="color:var(--mute)">No titles match.</p>';
    var more = document.getElementById('tmorebtn');
    if (!more) { more = document.createElement('button'); more.id = 'tmorebtn'; more.type = 'button'; more.className = 'btn btn--line tmorebtn'; g.parentNode.insertBefore(more, g.nextSibling); more.addEventListener('click', function () { st.all = true; drawTitles(st); }); }
    more.hidden = posts.length <= lim; more.textContent = 'Show all ' + posts.length + ' events';
    var c = {}; list.forEach(function (t) { coachOf(t.team).forEach(function (n) { n = n.trim(); if (n && !/^(Girls|teams)$/.test(n) && n !== '') c[n] = (c[n] || 0) + 1; }); });
    var top = Object.keys(c).map(function (k) { return [k, c[k]]; }).sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); }).slice(0, 10);
    var max = top.length ? top[0][1] : 1;
    document.getElementById('board').innerHTML = top.map(function (r) { return '<li><b>Coach ' + esc(r[0]) + '</b><span class="bar"><i style="width:' + Math.round(r[1] / max * 100) + '%"></i></span><em>' + r[1] + '</em></li>'; }).join('');
  }

  /* ================= News ================= */
  X.pages.news = function () {
    var h = H(), kinds = [['all', 'All']]; Object.keys(D.newsKinds).forEach(function (k) { if (D.news.some(function (n) { return n.k === k; })) kinds.push([k, D.newsKinds[k]]); });
    return h.top('News', 'What\'s new at <em>Empire</em>', 'Short versions of the club\'s own posts. The full feed lives on Instagram.') +
      '<section class="sec"><div class="wrap"><div class="filters">' + chips('kind', kinds, 'all') + '</div><div class="ngrid ngrid--all" id="ngrid">' + D.news.map(ncard).join('') + '</div>' +
      '<div class="row" style="margin-top:28px"><a class="btn btn--line" href="' + IGURL + '" target="_blank" rel="noopener">More on Instagram ' + h.arrow() + '</a></div></div></section>';
  };

  /* ================= Camps ================= */
  X.pages.camps = function () {
    var h = H();
    return h.top('Camps and boot camps', 'Get better on your <em>days off</em>', 'Summer camp, holiday boot camps and skills academies with Empire coaches. Little ones start with Little Dribblers.') +
      '<section class="campstrip"><div class="wrap campstrip__in"><div><b>Where</b><span>Empire Gym, 423 Park Ave, Huntington. Summer camp at Portledge.</span></div><div><b>Who</b><span>Mostly grades 2 to 8, plus high school academies</span></div><div><b>How</b><span>Spots are limited. Register online.</span></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="camps2">' + D.camps.map(function (c, k) {
        var photo = (c.ph ? ig(c.ph, c.name) : c.site ? h.img(c.site, c.name) : '').replace('<img ', c.pos ? '<img style="object-position:' + c.pos + '" ' : '<img ');
        return '<article class="camp2' + (k % 2 ? ' camp2--flip' : '') + '"><div class="camp2__pic">' + photo + '</div><div class="camp2__b"><span class="tcard__d">' + esc(c.who) + '</span><h3>' + esc(c.name) + '</h3>' +
          '<div class="camp2__when"><div><b>When</b><span>' + esc(c.when) + '</span></div><div><b>Where</b><span>' + esc(c.where) + '</span></div></div>' +
          '<ul class="camp2__list">' + c.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
          (c.cost ? '<p class="camp2__cost"><b>Cost</b> ' + esc(c.cost) + '</p>' : '') + '<div class="row">' + (c.past ? '<a class="btn btn--sm" href="#camp-list">Get the next dates</a>' : '<a class="btn btn--sm" href="register.html?p=bootcamp">Save a spot</a>') + (c.fl ? '<button class="btn btn--line btn--sm" type="button" data-flyer="' + c.fl + '">See the flyer</button>' : '') + '</div></div></article>';
      }).join('') + '</div></div></section>' +
      '<section class="sec sec--floor" id="camp-list"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + h.kicker('Next one') + '<h2 class="h2">Hear about the <em>next camp</em> first</h2><p class="lede" style="margin-top:16px">Boot camps fill fast. Leave your info and the office will send the next dates the day they go up.</p><div class="row" style="margin-top:18px"><a class="btn btn--line" href="clinics.html">Little Dribblers + clinics</a></div></div>' +
      h.form('camp-list', '<div class="f2">' + h.field('Athlete first name', 'first', 'text', { req: 1 }) + h.field('Grade', 'grade', 'select', { req: 1, options: h.GRADE_OPTS }) + '</div><div class="f2">' + h.field('Parent email', 'email', 'email', { req: 1, ac: 'email' }) + h.field('Interested in', 'camp', 'select', { options: ['Holiday boot camps', 'Summer camp', 'Night School', 'D-League', 'All of them'] }) + '</div>', 'Send me camp dates', 'You will hear about the next camp first.') + '</div></div></section>' +
      '<div class="lb" id="flyerlb" role="dialog" aria-label="Camp flyer" hidden><button class="lb__x" type="button" data-flyx aria-label="Close">X</button><img id="flyerimg" alt="Camp flyer"></div>' +
      h.band('Rather work one on one?', 'Training', 'training.html');
  };
  function wireFlyers() {
    var lb = document.getElementById('flyerlb'); if (!lb) return;
    function close() { lb.hidden = true; document.body.style.overflow = ''; }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-flyer]'); if (b) { document.getElementById('flyerimg').src = 'img/ig/' + b.getAttribute('data-flyer') + '.webp'; lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); return; }
      if (e.target.closest('[data-flyx]') || e.target === lb) close();
    });
    document.addEventListener('keydown', function (e) { if (!lb.hidden && e.key === 'Escape') close(); });
  }

  /* ================= Foundation ================= */
  X.pages.foundation = function () {
    var h = H(), F = D.foundation;
    return h.top('Empire Athletics Foundation', 'Bigger than <em>basketball</em>', 'A 501(c)(3) nonprofit started in 2020 to give opportunities to athletes who need them, fund scholarships for Empire players moving to the next level, and keep Empire affordable for every family.') +
      '<section class="nums nums--bone"><div class="wrap nums__in"><div class="num"><b>$80K+</b><span>Raised at the first Shoot-a-Thon, 2023</span></div><div class="num"><b>10%</b><span>Cut from seasonal player fees</span></div><div class="num"><b>5</b><span>Scholarships awarded in 2024</span></div><div class="num"><b>4</b><span>Shoot-a-Thons so far</span></div></div></section>' +
      '<section class="sec"><div class="wrap gym"><div class="gym__pic">' + ig(265, 'Coach Brandon Wilson\'s framed number 25 jersey') + '</div><div>' + h.kicker('Coach Brandon Wilson') + '<h2 class="h2">Honoring <em>Coach Bizo</em></h2><p class="lede" style="margin-top:16px">Coach Wilson led the boys 17U team. He passed away in an accident in January 2022. He was the picture of what Empire wants to be: compassion, excellence and camaraderie. His first priority was that his players got better every day and were taken care of on and off the court.</p><p>The Brandon Wilson Scholarship Foundation, part of the EYAF, goes each year to an Empire athlete who carries his legacy on and off the court. The first collegiate scholarship went to Malachi Moore.</p></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head head--split"><div>' + h.kicker('The Shoot-a-Thon') + '<h2 class="h2">Make shots. <em>Raise money.</em></h2></div><p class="lede">Every spring at Empire Gym: free throws, raffles, a DJ, food trucks and prizes. In 2026 teams also unlocked 20+ signed NBA and WNBA jerseys on a progress bar.</p></div>' +
      '<div class="two" style="gap:28px;align-items:start"><div class="card"><h3>Team <em>prizes</em></h3><ul class="facts">' + F.prizes.map(function (p) { return '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul><p class="mute" style="font-size:14px;margin:12px 0 0">The 2025 prize list.</p></div>' +
      '<div class="card sat-cta"><h3>Back a <em>shooter</em></h3><p>Pledge per free throw made, or give a flat gift, and watch the bar fill on the Shoot-a-Thon page.</p><div class="row" style="margin-top:16px"><a class="btn" href="shootathon.html">Shoot-a-Thon ' + h.arrow() + '</a><a class="btn btn--line" href="' + D.links.foundation + '" target="_blank" rel="noopener">Give to the Foundation</a></div></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('Thank you') + '<h2 class="h2">2026 Shoot-a-Thon <em>sponsors</em></h2></div><div class="schools">' + F.sponsors26.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
      '<p class="lede" style="margin-top:26px">In January 2026, Ariana Pursoo of the University of Texas tennis team was named a Hook \'Em Community Hero and chose the Empire Athletics Foundation as her charity.</p></div></section>' +
      h.band('Want to sponsor the next Shoot-a-Thon?', 'Contact the office', 'contact.html');
  };
  function wirePledge() {
    var st = { per: 1, made: 25 }, box = document.getElementById('pledge'); if (!box) return;
    function draw() { document.getElementById('plper').textContent = '$' + st.per; document.getElementById('plmade').textContent = st.made; document.getElementById('pltot').textContent = '$' + (st.per * st.made).toLocaleString(); document.getElementById('plten').textContent = '$' + (st.per * st.made * 10).toLocaleString(); }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-pl]'); if (!b) return; var a = b.getAttribute('data-pl').split(','); st[a[0]] = Math.max(a[0] === 'per' ? 1 : 0, Math.min(a[0] === 'per' ? 50 : 100, st[a[0]] + +a[1])); draw(); });
    draw();
  }

  /* ================= History ================= */
  X.pages.history = function () {
    var h = H();
    return h.top('Our story', 'Since <em>2018</em>', 'From Saturday clinics at LuHi to college games at Hofstra. The Empire story, told from the club\'s own posts.') +
      '<div class="histph">' + [305, 162, 265, 173].map(function (p) { return ig(p, 'Empire Youth Athletics through the years', true); }).join('') + '</div>' +
      '<section class="sec"><div class="wrap"><ol class="tl">' + D.history.map(function (e) { return '<li><span class="tl__y">' + e.y + '</span><div><h3>' + esc(e.h) + '</h3><p>' + esc(e.t) + '</p></div></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head">' + h.kicker('In the media') + '<h2 class="h2">Empire in the <em>news</em></h2></div><div class="mil">' + D.media.map(function (m) { return '<div class="mil__r"><b>' + esc(m.who) + '</b><span>' + esc(m.what) + '</span><i>' + m.when + '</i></div>'; }).join('') + '</div></div></section>' +
      h.band('Be part of the next chapter', 'Tryout info', 'tryouts.html');
  };

  /* ================= Girls ================= */
  X.pages.girls = function () {
    var h = H(), gt = D.titles.filter(function (t) { return t.girls; });
    var seen = {}, posts = []; gt.forEach(function (t) { var k = tkey(t); if (!seen[k]) { seen[k] = tpost(t); posts.push(seen[k]); } seen[k].teams.push(t.team); });
    return h.top('Girls program', 'Built by a <em>Naismith</em> coach', 'Directed by Christina Raiti, head coach of the nationally ranked LuHi girls and the youngest ever Naismith National Coach of the Year. Girls teams from 4th grade through high school.') +
      '<section class="sec"><div class="wrap gym"><div class="gym__pic">' + h.img('raiti', 'Coach Christina Raiti with young players') + '</div><div>' + h.kicker('From Coach Raiti') + '<p class="quote">"At Empire, it\'s more than just sports. It\'s about mastering development, learning invaluable lessons, and building lasting relationships with teammates and coaches."</p><p class="lede">Empire wants to be a place where young women learn skills that reach beyond the court and grow into leaders.</p></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="two">' +
      '<div class="card"><h3>How it <em>works</em></h3><ul class="list"><li>Grades 4 and 5 practice once a week. From 6th grade on, twice a week.</li><li>Grades 4 to 6 play one combined Fall and Winter season. 7th grade to high school play a standard Fall season.</li><li>Every athlete tries out for the Spring travel season.</li><li>Several teams play Prep Girls Hoops events starting spring 2026.</li></ul></div>' +
      '<div class="card"><h3>Moments</h3><ul class="list"><li>Seven 8th graders from Coach Raiti\'s 2022 team made their high school teams, five of them on varsity.</li><li>The 12U girls took over a St. John\'s men\'s game: pregame tunnel, dance cam and a halftime performance.</li><li>Two girls teams spent a day playing in Sag Harbor, where several Empire families travel from.</li><li>Younger girls start in the Monday night D-League before their first travel tournament.</li></ul></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('Girls titles') + '<h2 class="h2"><em>' + gt.length + '</em> girls championships</h2></div><div class="tgrid">' + posts.map(tcard).join('') + '</div></div></section>' +
      h.band('Girls 4th grade to high school', 'Tryout info', 'tryouts.html');
  };

  /* ================= Photos ================= */
  X.pages.photos = function () {
    var h = H();
    return h.top('Photos', 'The <em>Empire</em> family', 'From the club\'s own Instagram. Tap a photo to see it big.') +
      '<section class="sec"><div class="wrap"><div class="pgrid">' + D.gallery.map(function (p, i) { return '<button class="pgrid__i" type="button" data-lb="' + i + '" aria-label="Open photo ' + (i + 1) + '">' + ig(p, 'Empire basketball photo', true) + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:28px"><a class="btn btn--line" href="' + IGURL + '" target="_blank" rel="noopener">Follow on Instagram ' + h.arrow() + '</a></div></div></section>' +
      '<div class="lb" id="lb" role="dialog" aria-label="Photo viewer" hidden><button class="lb__x" type="button" data-lbx aria-label="Close">X</button><button class="lb__nav lb__prev" type="button" data-lbs="-1" aria-label="Previous photo">&larr;</button><img id="lbimg" alt="Empire basketball photo"><button class="lb__nav lb__next" type="button" data-lbs="1" aria-label="Next photo">&rarr;</button><span class="lb__n" id="lbn"></span></div>';
  };
  function wireLightbox() {
    var lb = document.getElementById('lb'); if (!lb) return;
    var i = 0, im = document.getElementById('lbimg'), sx = null;
    function show(k) { i = (k + D.gallery.length) % D.gallery.length; var n = D.gallery[i], big = new Image(); im.src = 'img/ig/t/' + n + '.webp'; big.onload = function () { if (D.gallery[i] === n) im.src = big.src; }; big.src = 'img/ig/' + n + '.webp'; document.getElementById('lbn').textContent = (i + 1) + ' / ' + D.gallery.length; }
    function close() { lb.hidden = true; document.body.style.overflow = ''; }
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-lb]'); if (o) { show(+o.getAttribute('data-lb')); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__x').focus(); return; }
      if (e.target.closest('[data-lbx]') || e.target === lb) return close();
      var s = e.target.closest('[data-lbs]'); if (s) show(i + +s.getAttribute('data-lbs'));
    });
    document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); sx = null; });
  }

  /* ================= Calendar ================= */
  X.pages.events = function () {
    var h = H(), t = h.today();
    var ev = D.events.slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; });
    var next = ev.filter(function (e) { return h.day(e.end || e.start) >= t; }), past = ev.filter(function (e) { return h.day(e.end || e.start) < t; }).reverse();
    function row(e, i, live) {
      var on = live && h.day(e.start) <= t;
      return '<div class="evt' + (live ? '' : ' evt--past') + '"><div class="evt__d"><b>' + h.MONTHS[h.day(e.start).getMonth()] + '</b><span>' + h.day(e.start).getDate() + '</span></div><div class="evt__b">' + (on ? h.tag('On now') : '') + '<h3>' + esc(e.name) + '</h3><p>' + shortDate(e.start) + (e.end ? ' to ' + shortDate(e.end) : '') + (e.where ? ' &nbsp;/&nbsp; ' + esc(e.where) : '') + '</p>' + (e.what ? '<p class="mute">' + esc(e.what) + '</p>' : '') + '</div>' + (live ? '<button class="btn btn--line btn--sm" type="button" data-ics="' + D.events.indexOf(e) + '">Add to calendar</button>' : '') + '</div>';
    }
    return h.top('Calendar', 'What\'s <em>next</em>', 'Dated events from the club\'s posts and flyers, plus what usually comes next.') +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('Coming up') + '<h2 class="h2">On the <em>schedule</em></h2></div>' + (next.length ? next.map(function (e, i) { return row(e, i, true); }).join('') : '<p class="mute">Nothing dated yet.</p>') + '</div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head">' + h.kicker('Dates not posted yet') + '<h2 class="h2">Watch <em>for</em></h2></div><div class="seasons">' + D.tba.map(function (e) { return '<div class="season">' + h.tag(e.when, true) + '<h3 style="margin-top:10px;font-size:36px">' + esc(e.name) + '</h3><p>' + esc(e.what) + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('Earlier this year') + '<h2 class="h2">Already <em>happened</em></h2></div>' + past.map(function (e, i) { return row(e, i, false); }).join('') + '</div></section>';
  };
  function wireIcs() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ics]'); if (!b) return;
      var ev = D.events[+b.getAttribute('data-ics')], s = ev.start.replace(/-/g, ''), en = (ev.end || ev.start).split('-');
      var d2 = new Date(+en[0], +en[1] - 1, +en[2] + 1), endStr = d2.getFullYear() + String(d2.getMonth() + 1).padStart(2, '0') + String(d2.getDate()).padStart(2, '0');
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Empire Basketball//Sample//EN', 'BEGIN:VEVENT', 'UID:' + s + '-' + ev.name.replace(/\W+/g, '') + '@empire', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', ].concat(/^Little Dribblers/.test(ev.name) ? ['DTSTART:' + s + 'T090000', 'DTEND:' + s + 'T100000', 'RRULE:FREQ=WEEKLY;UNTIL=' + (ev.end || ev.start).replace(/-/g, '') + 'T235959'] : ['DTSTART;VALUE=DATE:' + s, 'DTEND;VALUE=DATE:' + endStr]).concat([ 'SUMMARY:Empire: ' + ev.name, 'LOCATION:' + (ev.where === 'Empire Gym' ? 'Empire Gym, 423 Park Ave, Huntington, NY 11743' : ev.where).replace(/,/g, '\\,'), 'DESCRIPTION:' + (ev.what || '').replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR']).join('\r\n');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'empire-' + ev.name.toLowerCase().replace(/\W+/g, '-') + '.ics'; document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* ================= For college coaches ================= */
  X.pages.recruiting = function () {
    var h = H();
    return h.top('For college coaches', 'Class of <em>2027</em>', 'High level hoopers with higher level GPAs. These are the players Empire has put forward for the 2027 class, with the numbers exactly as the club posted them.') +
      '<section class="sec"><div class="wrap"><div class="pgrid2">' + D.prospects.map(function (p) {
        return '<article class="pcard">' + (p.p ? '<div class="pcard__pic">' + ig(p.p, p.name, true) + '</div>' : '') + '<div class="pcard__b">' + (p.done ? h.tag('Committed') : h.tag('Class of 2027')) + '<h3>' + esc(p.name) + '</h3>' + (p.school ? '<span class="ccard__school">' + esc(p.school) + '</span>' : '') + '<p>' + esc(p.line) + '</p><span class="tcard__d">As posted by Empire, ' + p.posted + '</span></div></article>';
      }).join('') + '</div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + h.kicker('Where to see them') + '<h2 class="h2">On the <em>circuit</em></h2><ul class="list" style="margin-top:18px"><li>Hoop Group Academic League since 2025, built around players with strong grades.</li><li>Hoop Group Showcase League from summer 2026.</li><li>Games filmed on BallerCam and BallerTV.</li><li>' + D.college.length + ' Empire players are already in college basketball.</li></ul><div class="row" style="margin-top:20px"><a class="btn btn--line" href="college.html">Empire in college</a></div></div>' +
      '<div>' + h.kicker('Request film or info') + h.form('coach-request', '<div class="f2">' + h.field('Your name', 'name', 'text', { req: 1, ac: 'name' }) + h.field('College', 'college', 'text', { req: 1, ac: 'organization' }) + '</div><div class="f2">' + h.field('Email', 'email', 'email', { req: 1, ac: 'email' }) + h.field('Player', 'player', 'select', { options: D.prospects.filter(function (p) { return !p.done; }).map(function (p) { return p.name; }).concat(['Someone else in the class']) }) + '</div>' + h.field('What do you need?', 'need', 'textarea'), 'Send to Coach Klein', 'Your request is in. Coach Klein will follow up.') + '</div></div></div></section>';
  };

  /* ================= Partners ================= */
  X.pages.partners = function () {
    var h = H();
    return h.top('Partners and leagues', 'Who we <em>play with</em>', 'The programs, leagues and brands Empire works with, and the circuits its teams compete on.') +
      '<section class="sec"><div class="wrap"><div class="seasons">' + D.partners.map(function (p) { return '<div class="season"><h3 style="font-size:38px">' + esc(p.name) + '</h3><p>' + esc(p.what) + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head">' + h.kicker('Where Empire teams compete') + '<h2 class="h2">The <em>circuits</em></h2></div><div class="schools">' + D.circuits.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><p class="lede" style="margin-top:26px">Local leagues and tournaments for the younger teams. Older teams travel the tri-state area and beyond, from Atlantic City to Spooky Nook.</p></div></section>' +
      '<section class="sec"><div class="wrap gym"><div class="gym__pic">' + ig(99, 'BallerCam and Empire Athletics partnership graphic') + '</div><div>' + h.kicker('Empire families') + '<h2 class="h2">15% off a <em>BallerCam</em></h2><p class="lede" style="margin-top:16px">Film and study your games. Use code EMPIREVIP.</p><div class="row" style="margin-top:18px"><a class="btn" href="' + D.links.shop + '" target="_blank" rel="noopener">Shop Empire gear ' + h.arrow() + '</a></div></div></div></section>' +
      h.band('Want to partner with Empire?', 'Contact the office', 'contact.html');
  };

  /* ================= Staff page additions ================= */
  X.after.staff = function () {
    var h = H();
    return '<section class="sec sec--floor"><div class="wrap"><div class="head head--split"><div>' + h.kicker('The founders') + '<h2 class="h2">Three coaches, <em>one standard</em></h2></div><p class="lede">Christina Raiti, Derek Klein and Leon Pursoo co-founded Empire in 2018, and together they also built LuHi girls basketball into a national power. "The standard is the standard."</p></div>' +
      '<div class="head">' + h.kicker('Team coaches') + '<p class="lede">Empire teams carry their head coach\'s name. Coaches named in the club\'s posts:</p></div><div class="schools">' + D.teamCoaches.map(function (c) { return '<span>Coach ' + c + '</span>'; }).join('') + '</div>' +
      '<div class="mil" style="margin-top:30px">' + D.moreStaff.map(function (s) { return '<div class="mil__r"><b>' + esc(s.name) + '</b><span>' + esc(s.role) + '</span><i></i></div>'; }).join('') + '</div></div></section>';
  };

  /* ================= wiring ================= */
  X.init.push(function (page) {
    if (page === 'college') { var st = { yr: 'all', q: '' }; drawCollege(st); onChips('yr', function (v) { st.yr = v; drawCollege(st); }); document.getElementById('cq').addEventListener('input', function (e) { st.q = e.target.value; drawCollege(st); }); }
    if (page === 'titles') { var tt = { season: 'all', prog: 'all', age: 'all' }; drawTitles(tt); ['season', 'prog', 'age'].forEach(function (k) { onChips(k, function (v) { tt[k] = v; tt.all = false; drawTitles(tt); }); }); }
    if (page === 'news') onChips('kind', function (v) { document.querySelectorAll('#ngrid .ncard').forEach(function (c) { c.hidden = v !== 'all' && c.getAttribute('data-k') !== v; }); });
    if (page === 'foundation') wirePledge();
    if (page === 'camps') wireFlyers();
    if (page === 'photos') wireLightbox();
    if (page === 'events') wireIcs();
  });
})();

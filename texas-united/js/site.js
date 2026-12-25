/* Texas United Fastpitch sample: renders every page from js/data.js. Nothing here sends or stores anything. */
(function () {
  var C = D.club, page = document.body.dataset.page, arg = document.body.dataset.team, H = D.homes;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var V = '?v=3', I = function (n) { return 'img/' + n + '.webp' + V; };
  var tel = 'tel:' + C.phone, mail = 'mailto:' + C.email, map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.street + ', ' + C.city);
  var LACE = '<div class="lace" aria-hidden="true"></div>';
  var NAV = [['index.html', 'Home', 'home'], ['tryouts.html', 'Tryouts', 'tryouts'], ['teams.html', 'Teams', 'teams'], ['commits.html', 'College quilt', 'commits'], ['players.html', 'Players', 'players'], ['schedule.html', 'Schedule', 'schedule'], ['lessons.html', 'Lessons and clinics', 'lessons'], ['facility.html', 'Field and cages', 'facility'], ['uniforms.html', 'Uniforms', 'uniforms'], ['about.html', 'Coaches', 'about'], ['bring-your-team.html', 'Bring your team', 'bring'], ['register.html', 'Player application', 'register'], ['news.html', 'News', 'news'], ['photos.html', 'Photos', 'photos'], ['contact.html', 'Contact', 'contact']];

  /* ---------- small parts ---------- */
  function full(p) { return p.first + ' ' + p.last; }
  function photo(n, cap, alt, eager) { return '<figure><button class="fr" type="button" data-big="' + n + '" data-cap="' + esc(cap) + '"><img src="' + I(n) + '"' + wh(n) + ' alt="' + esc(alt || cap) + '"' + (eager ? '' : ' loading="lazy"') + '></button>' + (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>'; }
  function wh(n) { var d = D.dim[n]; return d ? ' width="' + d[0] + '" height="' + d[1] + '"' : ''; }
  function lab(b, s) { return '<span class="lab"><b>' + esc(b) + '</b>' + esc(s) + '</span>'; }
  /* a college name in jersey letters, sized so its longest word fits the square */
  function college(n) { var l = Math.max.apply(null, n.split(/[ -]/).map(function (x) { return x.length; })); return '<span class="col" style="--w:' + Math.min(19, 152 / l).toFixed(1) + '">' + esc(n) + '</span>'; }
  /* pictures at the top of a page load right away */
  function now(html, n) { while (n--) html = html.replace(' loading="lazy"', ''); return html; }
  function playerSq(p, link) {
    var inner = p.photo ? '<img src="' + I('p/' + p.slug) + '" alt="' + esc(full(p)) + ' in uniform" loading="lazy"><span class="num" aria-hidden="true">' + p.num + '</span>' : '<span class="big" aria-hidden="true">' + p.num + '</span>';
    var t = lab(full(p), p.pos.join(', ') + ' · ' + p.cls + (D.captains.indexOf(p.slug) > -1 ? ' · Captain' : ''));
    inner = '<span class="pic c-' + p.cloth + ' clothbg-' + p.cloth + '">' + inner + '</span>';
    return link && p.cls < 2031 ? '<a class="sq" href="player.html?p=' + p.slug + '">' + inner + t + '</a>' : '<div class="sq">' + inner + t + '</div>';
  }
  function commitSq(c, i) {
    return '<button type="button" class="sq" data-commit="' + i + '"><span class="pic' + (c.cloth ? ' c-' + c.cloth + ' clothbg-' + c.cloth : '') + '">' + (c.img ? '<img src="' + I(c.img) + '" alt="' + esc(c.name) + '" loading="lazy">' : college(c.college)) + '</span>' + lab(c.name, c.img ? c.college : 'Class of ' + c.cls) + '</button>';
  }
  /* finish the last row of a quilt: an open square, the logo, then real jerseys. One match alone gets the whole row. */
  function fill(g) {
    $$('.filler', g).forEach(function (x) { x.remove(); }); g.classList.toggle('one', g.children.length === 1);
    var n = getComputedStyle(g).gridTemplateColumns.split(' ').length, need = (n - g.children.length % n) % n;
    var parts = ['<a class="sq filler open" href="tryouts.html"><span class="pic c-red clothbg-red">' + college('Your square?') + '</span>' + lab('Tryouts', D.tryout.short + ', Manor') + '</a>',
      '<div class="sq filler" aria-hidden="true"><span class="pic lg" style="background-image:url(' + I('logo') + ')"></span></div>'].concat(['jword', 'j13', 'j14'].map(function (x) { return '<div class="sq filler" aria-hidden="true"><span class="pic" style="background-image:url(' + I('cloth/' + x) + ')"></span></div>'; }));
    g.insertAdjacentHTML('beforeend', parts.slice(0, need).join(''));
  }
  function fillAll() { $$('.qg.f').forEach(fill); }
  /* a row of buttons where one is pressed */
  function pressOne(sel, fn) { $$(sel).forEach(function (b, i) { b.onclick = function () { $$(sel).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); fn(b.dataset.v, i); }; }); }
  function chip(t, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-v="' + t + '">' + t + '</button>'; }
  function ballSvg() { return '<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="20" r="18" fill="#e3f34f" stroke="#141c4a" stroke-width="3"/><path d="M9 7c6 8 6 18 0 26M31 7c-6 8-6 18 0 26" fill="none" stroke="#d01727" stroke-width="3" stroke-dasharray="3 2.6"/></svg>'; }
  var PLATE = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 4h32v18L20 37 4 22z" fill="#fff" stroke="#141c4a" stroke-width="4" stroke-linejoin="round"/></svg>';
  function head(t, l, crumb) { return '<div class="ph"><div class="wrap">' + (crumb ? '<p class="crumb">' + crumb + '</p>' : '') + '<h1>' + t + '</h1>' + (l ? '<p class="lede">' + l + '</p>' : '') + '</div></div>' + LACE; }
  function fdate(a, b) { var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], x = a.split('-'); return M[+x[1] - 1] + ' ' + (+x[2]) + (b ? ' to ' + (+b.split('-')[2]) : ''); }

  /* ---------- tryout size tag ---------- */
  function sizeTag(onHome) {
    return '<div class="two"><div><h2>What age is she?</h2><p class="lede" style="margin:12px 0 18px">Tryouts are ' + D.tryout.date + '. Tap her age group for the time.</p>' +
      '<div class="sizes" role="group" aria-label="Age group">' + D.tryout.groups.map(function (g, i) { return '<button type="button" data-size="' + i + '" aria-pressed="' + (i === 0) + '">' + g.k + '</button>'; }).join('') + '</div>' +
      '<p>Playing 8U or 10U? They are not on this tryout. Call <a href="' + tel + '">' + C.phone + '</a> and ask Sam about the younger teams.</p></div>' +
      '<div class="tag" id="tag"><img src="' + I('logo') + '" alt="" width="737" height="697"><p class="sz"></p><p class="hr"></p><p style="margin:10px 0 0">' + D.tryout.date + '<br>' + C.place + '<br>' + C.street + ', ' + C.city + '</p>' +
      '<div class="acts" style="justify-content:center">' + (onHome ? '<a class="btn" id="tagGo" href="tryouts.html">Save her a spot</a>' : '<a class="btn" href="#signup">Save her a spot</a>') + '<a class="go" id="tagCal" download="texas-united-tryout.ics" href="#">Add to my calendar</a></div></div></div>';
  }
  function sizeTagOn(onHome) {
    function set(i) {
      var g = D.tryout.groups[i]; $$('[data-size]').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      $('#tag .sz').textContent = g.k; $('#tag .sz').classList.toggle('long', g.k.length > 4); $('#tag .hr').textContent = g.time;
      $('#tagCal').href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Texas United sample//EN', 'BEGIN:VEVENT', 'UID:tryout-' + g.k + '-20270110@sample', 'DTSTAMP:20261224T000000Z', 'DTSTART:20270110T' + g.s, 'DTEND:20270110T' + g.e, 'SUMMARY:Texas United ' + g.k + ' tryout', 'LOCATION:' + (C.street + ', ' + C.city).replace(/,/g, '\\,'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'));
      if (onHome) $('#tagGo').href = 'tryouts.html?age=' + g.k + '#signup'; else { var s = $('#age'); if (s) s.value = g.k; }
    }
    $$('[data-size]').forEach(function (b, i) { b.onclick = function () { set(i); }; });
    var q = new URLSearchParams(location.search).get('age'), start = 0; D.tryout.groups.forEach(function (g, i) { if (g.k === q) start = i; }); set(start);
  }

  /* ---------- the Texas quilt ---------- */
  var QW = 1641, QH = 1570, PAD = 46, K = 140, CX = 0.8554;
  function toXY(lat, lon) { return [(lon + 106.64) * CX * K + PAD, (36.5 - lat) * K + PAD]; }
  function toLL(x, y) { return [36.5 - (y - PAD) / K, (x - PAD) / (CX * K) - 106.64]; }
  function miles(a, b, c, d) { var r = Math.PI / 180, s = Math.sin((c - a) * r / 2), t = Math.sin((d - b) * r / 2); return 3959 * 2 * Math.asin(Math.sqrt(s * s + Math.cos(a * r) * Math.cos(c * r) * t * t)); }
  function inTexas(x, y) { var p = D.tx, ok = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) ok = !ok; return ok; }
  function quilt() {
    return '<section class="hero"><div class="wrap"><div class="q" id="q"><img src="img/quilt-820.webp' + V + '" srcset="img/quilt-820.webp' + V + ' 820w, img/quilt-1400.webp' + V + ' 1400w" sizes="(min-width:900px) 640px, 100vw" width="1641" height="1570" alt="A quilt in the shape of Texas, sewn from Texas United jerseys with red softball laces">' +
      '<svg class="thr" viewBox="0 0 ' + QW + ' ' + QH + '" aria-hidden="true"><path id="t1" fill="none" stroke="#141c4a" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path id="t2" fill="none" stroke="#e3f34f" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="7 6" vector-effect="non-scaling-stroke"/></svg>' +
      '<h1>Girls travel softball, sewn across Texas</h1>' +
      '<p class="tap"><svg viewBox="0 0 62 34" aria-hidden="true"><path d="M4 31C8 14 26 6 54 8M45 2l10 6-8 9" fill="none" stroke="#d01727" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Tap where you live</p>' +
      Object.keys(H).map(function (k) { var p = toXY(H[k].lat, H[k].lon); return '<button type="button" class="pin ' + k + '" data-home="' + k + '" aria-pressed="false" style="left:' + p[0] / QW * 100 + '%;top:' + p[1] / QH * 100 + '%">' + PLATE + '<b>' + H[k].town + '</b></button>'; }).join('') +
      '<span class="you" id="you" hidden>' + ballSvg() + '</span></div>' +
      '<div class="q-side"><p class="say" id="say" aria-live="polite"></p>' +
      '<div class="qg cap3" id="homes">' + Object.keys(H).map(function (k) { return '<button type="button" class="sq" data-home="' + k + '" aria-pressed="false"><span class="pic"><img src="' + I('s/' + H[k].img) + '" alt="' + H[k].coach + '"></span>' + lab(H[k].town, H[k].coach) + '</button>'; }).join('') + '</div>' +
      '<div class="homecard" id="hc"></div>' +
      '<label class="pick" style="margin:18px 0 0">Or pick your town<select id="town"><option value="">Choose one</option>' + D.towns.map(function (t, i) { return '<option value="' + i + '">' + t[0] + '</option>'; }).join('') + '</select></label></div></div></section>';
  }
  var CALL = 'Call or text <a href="' + tel + '">' + C.phone + '</a>.';
  function quiltOn() {
    var q = $('#q'), say = $('#say'), you = $('#you');
    function pickHome(k) {
      $$('[data-home]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.home === k); });
      var h = H[k]; $('#hc').innerHTML = '<h2>' + h.town + '</h2><p style="margin:6px 0 0">' + h.text + '</p><div class="acts"><a class="btn n" href="team-' + h.team + '.html">' + h.teamName + '</a>' + (k === 'manor' ? '<a class="go" href="tryouts.html">Tryouts are ' + D.tryout.short + '</a>' : '<a class="go" href="contact.html?to=' + k + '">Ask about a spot</a>') + '</div>';
    }
    function clear() { you.hidden = true; $('#t1').removeAttribute('d'); $('#t2').removeAttribute('d'); }
    function plain(k) { clear(); say.innerHTML = '<b>' + H[k].area + '</b>' + H[k].coach + ', ' + H[k].role; pickHome(k); }
    function drop(lat, lon, name) {
      var p = toXY(lat, lon), best, bd = 1e9; Object.keys(H).forEach(function (k) { var d = miles(lat, lon, H[k].lat, H[k].lon); if (d < bd) { bd = d; best = k; } });
      if (!name) { var nd = 1e9; D.towns.forEach(function (t) { var d = miles(lat, lon, t[1], t[2]); if (d < nd) { nd = d; name = t[0]; } }); name = nd < 14 ? name : nd < 60 ? 'Near ' + name : 'Out there'; }
      var h = toXY(H[best].lat, H[best].lon), mx = (p[0] + h[0]) / 2, my = (p[1] + h[1]) / 2 - Math.min(150, Math.hypot(p[0] - h[0], p[1] - h[1]) * .28), dd = 'M' + p[0] + ' ' + p[1] + 'Q' + mx + ' ' + my + ' ' + h[0] + ' ' + h[1];
      you.hidden = false; you.style.left = p[0] / QW * 100 + '%'; you.style.top = p[1] / QH * 100 + '%'; $('#t1').setAttribute('d', dd); $('#t2').setAttribute('d', dd);
      var r = Math.round(bd);
      say.innerHTML = r < 8 ? '<b>' + esc(name) + ' is home.</b>' + H[best].coach + ' is right there. ' + CALL : '<b>' + esc(name) + ' to ' + H[best].town + '</b>About ' + r + ' miles in a straight line. ' + H[best].coach.split(' ')[0] + ' is your closest coach. ' + CALL + (r > 120 ? ' Coach a team out there? <a href="bring-your-team.html">Bring it in</a>.' : '');
      pickHome(best);
    }
    q.addEventListener('click', function (e) {
      if (e.target.closest('.pin')) return; $('#town').value = '';
      var b = q.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * QW, y = (e.clientY - b.top) / b.height * QH;
      if (!inTexas(x, y)) { clear(); say.innerHTML = '<b>That is not Texas.</b>Tap inside the laces, or pick your town below.'; return; }
      var ll = toLL(x, y); drop(ll[0], ll[1]);
    });
    $$('[data-home]').forEach(function (b) { b.onclick = function () { $('#town').value = ''; plain(b.dataset.home); }; });
    $('#town').onchange = function () { var t = D.towns[this.value]; if (t) { drop(t[1], t[2], t[0]); if (innerWidth < 900) q.scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
    say.innerHTML = '<b>Three home plates so far</b>Tap the quilt and we will run a thread to the closest coach.'; pickHome('manor');
    $$('[data-home]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
  }

  /* ---------- forms (samples only) ---------- */
  function field(l, name, type, o) { o = o || {}; return '<label class="' + (o.full ? 'full' : '') + '">' + l + (type === 'select' ? '<select name="' + name + '"' + (o.id ? ' id="' + o.id + '"' : '') + '>' + o.opts.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>' : type === 'area' ? '<textarea name="' + name + '" rows="3"></textarea>' : '<input name="' + name + '" type="' + type + '"' + (type === 'number' ? ' min="0" max="40"' : '') + (o.req === 0 ? '' : ' required') + ' autocomplete="off"' + (o.max ? ' maxlength="' + o.max + '"' : '') + '>') + '</label>'; }
  function radios(l, name, arr) { return '<fieldset><legend>' + l + '</legend>' + arr.map(function (a, i) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + a + '"' + (i ? '' : ' checked') + '><span><b>' + a + '</b></span></label>'; }).join('') + '</fieldset>'; }
  function formsOn() {
    $$('form.sample').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var d = []; new FormData(f).forEach(function (v, k) { if (String(v).trim()) d.push([k, v]); });
        var n = document.createElement('div'); n.className = 'done'; n.tabIndex = -1;
        n.innerHTML = '<h2>Sewn up.</h2><p style="margin:10px 0 0">This is a sample site, so nothing was sent to anybody. On the real one the club would get:</p><ul>' + d.map(function (x) { return '<li><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</li>'; }).join('') + (f.dataset.total ? '<li><b>Total:</b> $' + esc(f.dataset.total) + '</li>' : '') + '</ul>';
        f.replaceWith(n); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'center' });
      });
    });
  }
  var NOTE = '<p class="samp" style="margin:12px 0 0">Sample form. Nothing you type is sent or saved.</p>';

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    var q = ['tricia-boehm', 'elaina-thanos', 'brooke-frelke', 'cadence-garcia', 'jaylan-roberson', 'madison-estes', 'alexzia-lomas', 'kamryn-hartman', 'jasmine-gruell', 'kaitlyn-cowan'];
    var idx = q.map(function (s) { for (var i = 0; i < D.commits.length; i++) if (D.commits[i].img.indexOf(s) > -1) return i; });
    return quilt() + LACE + '<button type="button" class="bleed" data-big="western-nationals" data-cap="Western Nationals, El Paso, June 2026"><img src="' + I('western-nationals') + '"' + wh('western-nationals') + ' alt="Texas United players arm in arm in white jerseys at Western Nationals in El Paso"></button>' + LACE +
      '<section class="sec cream"><div class="wrap two t"><div><h2>One club, started in Central Texas in January 2016</h2></div><div><p class="lede">Girls learn to build each other up here, lean on their teammates, and work on their own game for the team as much as for themselves. When college is the goal, Katie Khabbaz and the coaches help them get seen by the right schools.</p><p style="margin:0">Pictured above: some of our older players at Western Nationals in El Paso last June. <a class="go" href="about.html">Meet the coaches</a></p></div></div></section>' + LACE +
      '<section class="sec red"><div class="wrap">' + sizeTag(true) + '</div></section>' + LACE +
      '<section class="sec sky"><div class="wrap"><h2>Sign with a college, get a square</h2><p class="lede" style="margin:12px 0 22px">There are ' + D.commits.length + ' names on the college quilt so far, from the class of 2021 through the class of 2027. Tap a square.</p><div class="qg six">' + idx.map(function (i) { return commitSq(D.commits[i], i); }).join('') + '</div><div class="acts"><a class="btn n" href="commits.html">See the whole quilt</a><a class="go" href="players.html">College coaches, start here</a></div></div></section>' + LACE +
      '<section class="sec white"><div class="wrap two"><div>' + photo('fac-infield', '', 'The dirt infield and backstop at the home field in Manor under a big blue sky') + '</div><div><h2>Our home field, on Steger Lane</h2><p class="lede" style="margin:12px 0 0">ProSource in Manor is home: a private softball field, indoor cages, outdoor turf and a weight room, all in one place.</p><div class="acts"><a class="btn" href="facility.html">Look around</a><a class="go" href="lessons.html">Book a lesson, $40 or $75</a></div></div></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two"><a class="qg row3" href="bring-your-team.html" aria-label="Sew your team in"><span class="sq"><span class="pic"><img src="' + I('cloth/j13') + '" alt="" loading="lazy"></span></span><span class="sq"><span class="pic c-red clothbg-red">' + college('Your team here') + '</span></span><span class="sq"><span class="pic"><img src="' + I('cloth/jword') + '" alt="" loading="lazy"></span></span></a><div><h2>There is room on the quilt</h2><p class="lede" style="margin:12px 0 0">Already coach a team? Bring it in and wear the jersey. Tell Sam who you are, what age you coach and how competitive you want to be.</p><div class="acts"><a class="btn" href="bring-your-team.html">Sew your team in</a></div></div></div></section>' + LACE +
      '<section class="sec cream"><div class="wrap"><h2 style="margin-bottom:22px">This fall</h2><div class="news">' + [1, 2, 3].map(newsItem).join('') + '</div><div class="acts"><a class="go" href="news.html">All the news</a></div></div></section>' + LACE +
      '<section class="sec white" style="padding:30px 0 34px"><div class="wrap"><p style="font-weight:700;margin:0 0 8px">Thank you to our sponsors</p><ul class="sp">' + D.sponsors.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div></section>';
  };
  function newsItem(i) { var n = D.news[i], port = n[3].indexOf('p/') === 0; return '<article>' + (port ? '<div class="qg" style="--c:1;max-width:260px"><div class="sq"><span class="pic"><img src="' + I(n[3]) + '" alt="' + esc(n[1]) + '" loading="lazy"></span></div></div>' : photo(n[3], n[6] || '', n[1])) + '<p class="d">' + n[0] + '</p><h3>' + n[1] + '</h3><p style="margin:0 0 8px">' + n[2] + '</p><a class="go" href="' + n[4] + '">' + n[5] + '</a></article>'; }

  P.teams = function () {
    var ages = [['8U and 10U', 'Call Sam', '#a8', 'blue'], ['12U and 14U', 'Tryout ' + D.tryout.short, '#a12', 'red'], ['16U', H.jackson.town, '#t-klehm', 'navy'], ['18U', 'Manor and Corpus Christi', '#t-national', 'pink']];
    return head('Teams, 8U to 18U', 'Tap her age, or start with the coach closest to you.') +
      '<button type="button" class="bleed" data-big="whole-club" data-cap="Several Texas United teams at the fourth annual Turkey Shoot Out, November 2026"><img src="' + I('whole-club') + '"' + wh('whole-club') + ' alt="Several Texas United teams together on the grass at the Turkey Shoot Out"></button>' + LACE +
      '<section class="sec cream" style="padding-top:26px"><div class="wrap"><p style="margin:0 0 18px">Several of our teams in one picture at the Turkey Shoot Out in November.</p><div class="qg w4 ages">' + ages.map(function (a) { return '<a class="sq" href="' + a[2] + '"><span class="pic c-' + a[3] + ' clothbg-' + a[3] + '">' + '<span class="col" style="--w:25">' + a[0].replace(' and ', '<br>') + '</span></span>' + lab(a[0], a[1]) + '</a>'; }).join('') + '</div></div></section>' + LACE +
      Object.keys(H).map(function (k, i) {
      var h = H[k], t = D.teams[h.team], ps = D.players.filter(function (p) { return p.team === h.team && p.photo; });
      var pic = t.photo ? photo(t.photo, t.cap) : ps.length ? '<div class="qg w4" style="--c:2">' + ['tricia-boehm', 'bailey-cuellar', 'laura-flores', 'addison-garcia'].map(function (s) { return playerSq(ps.filter(function (p) { return p.slug === s; })[0], true); }).join('') + '</div>' : '<a class="qg" href="team-' + h.team + '.html" style="--c:1;max-width:340px"><span class="sq"><span class="pic"><img src="' + I('s/' + h.img) + '" alt="' + h.coach + '" loading="lazy"></span>' + lab(h.coach, 'Head coach') + '</span></a>';
      return '<section class="sec ' + ['white', 'sky', 'cream'][i] + '" id="t-' + h.team + '"><div class="wrap two"><div>' + pic + '</div><div><p style="font-weight:700;margin:0 0 4px">' + h.town + ', ' + h.area + '</p><h2>' + t.name + '</h2><p class="lede" style="margin:10px 0 0">' + t.intro + '</p><div class="acts"><a class="btn n" href="team-' + h.team + '.html">Team page</a><a class="go" href="contact.html?to=' + k + '">Ask about a spot</a></div></div></div></section>' + LACE;
    }).join('') + '<section class="sec red" id="younger"><div class="wrap"><h2>Every other age</h2><p class="lede" style="margin:12px 0 22px">Younger teams play here too, in the same cloth.</p><div class="two t">' + photo('ring-circle', 'One of our younger teams with their rings in, November 2026', 'A younger Texas United team lying in a circle around home plate with their rings in the middle') + photo('blue-team', 'Baby blue pinstripes, September 2026', 'A Texas United team in baby blue pinstripes') +
      '<div class="patch" id="a8"><h3>8U and 10U</h3><p>These ages are not on the January 10 tryout. Call or text Sam and ask about the younger teams.</p><a class="btn n" href="' + tel + '">Call ' + C.phone + '</a></div>' +
      '<div class="patch" id="a12"><h3>12U and 14U</h3><p>Tryouts are ' + D.tryout.date + ' in Manor. 12U is 9:00 AM to 12:00 PM. 14U is 1:00 PM to 4:00 PM.</p><a class="btn" href="tryouts.html?age=12U#signup">Save a 12U spot</a> <a class="btn" href="tryouts.html?age=14U#signup">Save a 14U spot</a></div></div></div></section>';
  };

  P.team = function () {
    var t = D.teams[arg], h = H[t.home], fn = h.coach.split(' ')[0], ps = D.players.filter(function (p) { return p.team === arg; });
    var out = '<div class="ph cl clothbg-' + t.cloth + '"><div class="wrap"><div class="plate"><p class="crumb"><a href="teams.html">Teams</a> / ' + h.town + ', ' + h.area + '</p><div class="who"><img src="' + I('s/' + h.img) + '" alt="' + h.coach + '" width="640" height="720"><h1>' + t.name + '</h1></div><p style="margin:10px 0 0">' + t.intro + '</p></div></div></div>' + LACE;
    if (t.photo) out += '<button type="button" class="bleed" data-big="' + t.photo + '" data-cap="' + esc(t.cap) + '"><img src="' + I(t.photo) + '"' + wh(t.photo) + ' alt="The 18U National team lined up on the infield in pink pinstripe uniforms"></button>' + LACE;
    if (ps.length) out += '<section class="sec sky"><div class="wrap"><h2>The roster</h2><p style="margin:8px 0 20px">Tap a player for her page. Letters are positions, the year is her graduating class.</p><div class="qg f">' + ps.map(function (p) { return playerSq(p, true); }).join('') + '</div></div></section>' + LACE;
    out += '<section class="sec ' + (ps.length ? 'cream' : 'sky') + '"' + (ps.length ? '' : ' style="padding-top:26px"') + '><div class="wrap two t"><div><h2>Want to play for ' + fn + '?</h2>' +
      (arg === 'national' ? '<p class="lede" style="margin:12px 0 0">National tries out with the older groups on January 10, 1:00 PM to 4:00 PM in Manor.</p></div><div class="acts" style="margin:0"><a class="btn" href="tryouts.html?age=National#signup">Save a spot</a><a class="go" href="players.html">Players for college coaches</a></div>' :
        '<p class="lede" style="margin:8px 0 0">Fill this in and it goes to ' + fn + '. Or call or text the club, <a href="' + tel + '">' + C.phone + '</a>.</p></div><form class="sample fg">' + field("Player's name", 'Player', 'text') + field('Graduation year', 'Class', 'select', { opts: ['2027', '2028', '2029', '2030', '2031', '2032'] }) + field('Main position', 'Position', 'text') + field('Parent phone', 'Phone', 'tel') + '<div class="full"><button class="btn">Ask about a spot</button>' + NOTE + '</div></form>') + '</div></section>' + LACE;
    if (arg === 'cuellar') out += '<section class="sec navy"><div class="wrap"><h2 style="margin-bottom:18px">This fall</h2>' + schedRows(D.schedule.slice(0, 6)) + '<div class="acts"><a class="btn" href="schedule.html">Full 2026 schedule</a></div></div></section>';
    else if (arg === 'klehm') out += '<section class="sec navy"><div class="wrap two"><div>' + photo('uni-jerseys', 'White pinstripe, gray practice, navy and red') + '</div><div><h2>Same cloth as everyone else</h2><p class="lede" style="margin:12px 0 0">Pinstripes, navy and red. Look at what comes in each uniform package before the season starts.</p><div class="acts"><a class="btn" href="uniforms.html">Uniforms</a></div></div></div></section>';
    else out += '<section class="sec navy"><div class="wrap two"><div>' + photo('national-dugout', 'With Sam, September 2026') + '</div><div><h2>Already picked a college</h2><ul class="rows" style="margin-top:16px"><li><span class="k">2027</span><span><b>Madi Estes</b>Davis &amp; Elkins College</span></li><li><span class="k">2027</span><span><b>Cadence Garcia</b>Reid State</span></li></ul><div class="acts"><a class="btn" href="commits.html">The college quilt</a></div></div></div></section>';
    return out;
  };

  P.players = function () {
    return head('Players, for college coaches', 'High school players on 18U National and 18U Cuellar. Filter by class and position, tap a square, then ask Katie Khabbaz, Recruiting Director.') +
      '<section class="sec cream"><div class="wrap"><div class="chips" data-f="cls" role="group" aria-label="Class">' + ['All', '2027', '2028', '2029', '2030'].map(chip).join('') + '</div><div class="chips" data-f="pos" role="group" aria-label="Position">' + ['Any position', 'Pitcher', 'Catcher', 'Infield', 'Outfield'].map(chip).join('') + '</div><p id="cnt" style="font-weight:700" aria-live="polite"></p><div class="qg f" id="pg"></div></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two"><div class="qg" style="--c:1;max-width:280px"><div class="sq"><span class="pic"><img src="' + I('s/katie-khabbaz') + '" alt="Katie Khabbaz" loading="lazy"></span>' + lab('Katie Khabbaz', 'Recruiting Director') + '</div></div><div><h2>Ask Katie</h2><p class="lede" style="margin:12px 0 0">She is the club\'s recruiting director. Players\' contact information and grades are kept off this page.</p><div class="acts"><a class="btn" href="' + mail + '?subject=Texas%20United%20recruiting">Email the club</a><a class="go" href="' + tel + '">' + C.phone + '</a></div></div></div></section>';
  };
  function posGroup(p) { return p.pos.map(function (x) { return /^(P|RHP|LHP)$/.test(x) ? 'Pitcher' : x === 'C' ? 'Catcher' : x === 'OF' ? 'Outfield' : x === 'UTL' ? 'Utility' : 'Infield'; }); }
  function playersOn() {
    var st = { cls: 'All', pos: 'Any position' };
    function draw() {
      var a = D.players.filter(function (p) { return p.cls < 2031 && (st.cls === 'All' || p.cls === +st.cls) && (st.pos === 'Any position' || posGroup(p).indexOf(st.pos) > -1); }).sort(function (x, y) { return x.cls - y.cls || x.last.localeCompare(y.last); });
      $('#pg').innerHTML = now(a.map(function (p) { return playerSq(p, true); }).join(''), 4); $('#pg').style.display = a.length ? '' : 'none';
      $('#cnt').textContent = a.length === 1 ? '1 player' : a.length ? a.length + ' players' : 'Nobody in that class at that position. Try another.'; fillAll();
    }
    ['cls', 'pos'].forEach(function (f) { pressOne('[data-f=' + f + '] button', function (v) { st[f] = v; draw(); }); }); draw();
  }

  var WORDS = { P: 'Pitcher', RHP: 'Right handed pitcher', LHP: 'Left handed pitcher', C: 'Catcher', MIF: 'Middle infield', IF: 'Infield', OF: 'Outfield', UTL: 'Utility', SS: 'Shortstop', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', Corner: 'Corner infield' };
  P.player = function () {
    var a = D.players.filter(function (p) { return p.cls < 2031; }), s = new URLSearchParams(location.search).get('p'), i = 0; a.forEach(function (p, k) { if (p.slug === s) i = k; });
    var p = a[i], t = D.teams[p.team], h = H[t.home], n = a[(i + 1) % a.length], b = a[(i + a.length - 1) % a.length], c = D.commits.filter(function (x) { return x.img === 'p/' + p.slug; })[0];
    document.title = full(p) + ', ' + t.name + ' | Texas United Fastpitch';
    return '<div class="ph" style="padding-bottom:40px"><div class="wrap two"><div class="qg" style="--c:1;max-width:460px;width:100%"><div class="sq"><span class="pic c-' + p.cloth + ' clothbg-' + p.cloth + '">' + (p.photo ? '<img src="' + I('p/' + p.slug) + '" alt="' + esc(full(p)) + ' in uniform">' : '<span class="big" style="top:22%;font-size:clamp(130px,42vw,200px)" aria-hidden="true">' + p.num + '</span>') + '</span></div></div>' +
      '<div><p class="crumb"><a href="players.html">Players</a> / <a href="team-' + p.team + '.html">' + t.name + '</a></p><h1>' + esc(full(p)) + '</h1>' + (c ? '<p class="lede" style="margin:10px 0 0">Headed to ' + esc(c.college) + '.</p>' : '') +
      '<dl class="dl" style="margin-top:16px"><dt>Number</dt><dd>' + p.num + '</dd><dt>Class</dt><dd>' + p.cls + '</dd><dt>Plays</dt><dd>' + p.pos.map(function (x) { return WORDS[x] || x; }).join(', ') + '</dd>' + (p.bats ? '<dt>Bats</dt><dd>' + p.bats + '</dd>' : '') + (p.throws ? '<dt>Throws</dt><dd>' + p.throws + '</dd>' : '') + '<dt>Coach</dt><dd>' + h.coach + ', ' + h.town + '</dd>' + (D.captains.indexOf(p.slug) > -1 ? '<dt>Role</dt><dd>Captain</dd>' : '') + '</dl>' +
      '<div class="acts"><a class="btn" href="' + mail + '?subject=' + encodeURIComponent('Recruiting: ' + full(p) + ', ' + p.cls) + '">Email about ' + esc(p.first) + '</a></div><p class="small" style="margin:14px 0 0">College coaches: ask Katie Khabbaz, Recruiting Director.</p></div></div></div>' + LACE +
      '<section class="sec cream" style="padding:26px 0 30px"><div class="wrap acts" style="justify-content:space-between;margin-top:0;flex-wrap:nowrap"><a class="go" href="player.html?p=' + b.slug + '">Back to ' + esc(b.first) + '</a><a class="go" style="text-align:right" href="player.html?p=' + n.slug + '">Next, ' + esc(n.first) + '</a></div></section>' +
      (p.team === 'cuellar' ? LACE + '<section class="sec navy"><div class="wrap"><h2 style="margin-bottom:18px">Where her team has played</h2>' + schedRows(D.schedule.slice(0, 5)) + '<div class="acts"><a class="btn" href="schedule.html">18U Cuellar schedule</a></div></div></section>' : '');
  };

  P.commits = function () {
    var ys = ['All']; D.commits.forEach(function (c) { if (ys.indexOf(String(c.cls)) < 0) ys.push(String(c.cls)); });
    return head('The college quilt', 'Softball families know the graduation quilt: old jerseys, cut up and sewn together. This is ours. Every player on the club\'s commit list gets a square, ' + D.commits.length + ' so far.') +
      '<section class="sec cream"><div class="wrap"><div class="chips" id="yr" role="group" aria-label="Class">' + ys.map(chip).join('') + '</div><div class="qg f" id="cg"></div></div></section>' + LACE +
      '<section class="sec white"><div class="wrap"><h2>At the signing table</h2><p class="lede" style="margin:10px 0 22px">Balloons, a tablecloth in the new colors, and family close by.</p><div class="news">' + D.signings.map(function (s) { return photo(s[0], s[1], 'Signing day, ' + s[1]); }).join('') + '</div></div></section>' + LACE +
      '<section class="sec red"><div class="wrap two"><div><h2>Next square</h2><p class="lede" style="margin:12px 0 0">See who is still in high school, by class and position.</p></div><div class="acts" style="margin:0"><a class="btn" href="players.html">See the players</a></div></div></section>';
  };
  function commitsOn() {
    function draw(y) { $('#cg').innerHTML = now(D.commits.map(function (c, i) { return y === 'All' || c.cls === +y ? commitSq(c, i) : ''; }).join(''), 4); fillAll(); }
    pressOne('#yr button', draw); draw('All');
  }

  function schedRows(a) { return '<ul class="rows">' + a.map(function (s) { return '<li><time datetime="' + s[0] + '">' + fdate(s[0], s[1]) + '</time><span><b>' + esc(s[2]) + '</b>' + (s[4] ? s[3] + ', ' + esc(s[4]) : s[3]) + '</span></li>'; }).join('') + '</ul>'; }
  P.schedule = function () {
    return head('Schedule', 'Next up is the tryout in Manor. Below it, the 18U Cuellar schedule since June.') +
      '<section class="sec red"><div class="wrap two"><div><p style="font-weight:700;margin:0 0 6px">Next up</p><h2>' + D.tryout.date + '</h2><p class="lede" style="margin:10px 0 0">Organizational tryout. 12U at 9:00 AM. 14U, 16U, 18U and National at 1:00 PM. ' + C.place + ', Manor.</p></div><div class="acts" style="margin:0"><a class="btn" href="tryouts.html">Save a spot</a></div></div></section>' + LACE +
      '<section class="sec cream"><div class="wrap two t"><div><h2>18U Cuellar, 2026</h2><div class="chips" id="sf" style="margin-top:16px" role="group" aria-label="Type"><button type="button" data-v="All" aria-pressed="true">All</button><button type="button" data-v="Tournament" aria-pressed="false">Tournaments</button><button type="button" data-v="Showcase" aria-pressed="false">Showcases</button></div><div id="sr"></div></div>' +
      '<div><h2>Big trips</h2><p style="margin:10px 0 16px">Some of the places Texas United teams have gone.</p><ul class="rows">' + D.trips.map(function (t) { return '<li><span class="k">' + t[0] + '</span><span><b>' + t[1] + '</b>' + t[2] + '</span></li>'; }).join('') + '</ul><div style="margin-top:24px">' + photo('usssa-nationals', '16U, 4th place at the USSSA National Championships, Alabama Gulf Coast') + '</div></div></div></section>';
  };
  function schedOn() { function d(v) { $('#sr').innerHTML = schedRows(D.schedule.filter(function (s) { return v === 'All' || s[3] === v; })); } pressOne('#sf button', d); d('All'); }

  P.tryouts = function () {
    return '<section class="sec red" style="padding-top:30px"><div class="wrap"><h1 style="margin-bottom:22px">Tryouts</h1>' + sizeTag(false) + '</div></section>' + LACE +
      '<section class="sec cream" id="signup"><div class="wrap two t"><div><h2>Save her a spot</h2><p class="lede" style="margin:12px 0 20px">Takes about a minute. If January 10 does not work, say so in the note.</p><form class="sample fg">' + field("Player's name", 'Player', 'text') + field('Age group', 'Age group', 'select', { id: 'age', opts: D.tryout.groups.map(function (g) { return g.k; }) }) + field('Main position', 'Position', 'text') + field('Second position', 'Second position', 'text', { req: 0 }) + field('Parent name', 'Parent', 'text') + field('Parent phone', 'Phone', 'tel') + field('Note for the coaches', 'Note', 'area', { full: 1 }) + '<div class="full"><button class="btn">Save the spot</button>' + NOTE + '</div></form></div>' +
      '<div>' + photo('huddle', '', 'Texas United players and coaches with their hands in the middle of a huddle by the field') + '<h2 style="margin:26px 0 10px">Where to go</h2><p>' + C.place + '<br>' + C.street + '<br>' + C.city + '</p><div class="acts" style="margin-top:0"><a class="btn n" href="' + map + '" target="_blank" rel="noopener">Directions</a><a class="go" href="' + tel + '">Call ' + C.phone + '</a></div></div></div></section>';
  };

  P.register = function () {
    return head('Player application', 'The main questions from the club\'s application.') +
      '<section class="sec cream"><div class="wrap two t"><form class="sample"><div class="fg">' + field("Player's name", 'Player', 'text') + field('Graduation year', 'Class', 'select', { opts: ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036'] }) + field('Main position', 'Position', 'text') + field('Second position', 'Second position', 'text', { req: 0 }) + field('Throws', 'Throws', 'select', { opts: ['Right', 'Left'] }) + field('Bats', 'Bats', 'select', { opts: ['Right', 'Left', 'Slapper'] }) + field('Years of travel ball', 'Years', 'number') + field('Most recent team', 'Last team', 'text', { req: 0 }) + field('Parent name', 'Parent', 'text') + field('Parent phone', 'Phone', 'tel') + '</div>' + radios('What matters most to you?', 'Most important', ['Winning', 'Development', 'Having fun']) + field('Anything else', 'Comments', 'area') + '<button class="btn">Send the application</button>' + NOTE + '</form>' +
      '<div>' + photo('team-selfie', '', 'Sam taking a selfie with a dugout full of smiling players') + '<h2 style="margin:26px 0 10px">Next tryout</h2><p>' + D.tryout.date + ', at the cages in Manor.</p><p style="margin:0"><a class="go" href="tryouts.html">Tryout times</a></p><p style="margin:12px 0 0"><a class="go" href="uniforms.html">See the uniform packages</a></p></div></div></section>';
  };

  P.bring = function () {
    return head('Sew your team in', 'Texas United takes in whole teams. Type your name and see how the patch looks, then send the form to Sam.') +
      '<section class="sec cream"><div class="wrap two t"><div><div class="spare clothbg-red" id="patch"><p class="s">Texas United</p><p id="pt">14U Coach</p><p class="s" id="pw">Your town</p></div><div class="chips" id="pc" style="margin:18px auto 0;max-width:430px" role="group" aria-label="Cloth">' + ['Red', 'Navy', 'Baby blue', 'Pink', 'White'].map(chip).join('') + '</div></div>' +
      '<form class="sample"><div class="fg">' + field("Coach's last name", 'Coach', 'text', { max: 16 }) + field('Town', 'Town', 'text', { max: 20 }) + field('Age', 'Age', 'select', { opts: ['14U', '10U', '12U', '16U', '18U'] }) + field('Level', 'Level', 'select', { opts: ['Open', 'Gold', 'National'] }) + field('Current team name', 'Current team', 'text', { req: 0 }) + field('Years coaching travel ball', 'Years', 'number') + field('Phone', 'Phone', 'tel') + field('Email', 'Email', 'email') + '</div>' + radios('What matters most to your team?', 'Most important', ['Winning', 'Development', 'Having fun']) + '<button class="btn">Send it to Sam</button>' + NOTE + '</form></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two"><div>' + photo('whole-club', 'Several Texas United teams at the fourth annual Turkey Shoot Out, November 2026') + '</div><div><h2>What the club has</h2><p class="lede" style="margin:12px 0 0">A recruiting director, a home field and cages in Manor, clinics, its own tournaments like the 12U Fall Classic, and a team shop. Ask Sam how your team would fit in.</p><div class="acts"><a class="btn" href="uniforms.html">Uniforms</a><a class="go" href="' + tel + '">Call Sam, ' + C.phone + '</a></div></div></div></section>';
  };
  function bringOn() {
    var f = $('form.sample'), cl = { 'Red': 'red', 'Navy': 'navy', 'Baby blue': 'blue', 'Pink': 'pink', 'White': 'white' };
    f.addEventListener('input', function () { $('#pt').textContent = f.elements.Age.value + ' ' + (f.elements.Coach.value.trim() || 'Coach'); $('#pw').textContent = f.elements.Town.value.trim() || 'Your town'; });
    pressOne('#pc button', function (v) { $('#patch').className = 'spare clothbg-' + cl[v]; });
  }

  P.lessons = function () {
    var L = D.lessons;
    return head('Lessons and clinics', 'Maya Khabbaz, class of 2023, played here, went on to Schreiner University, and now teaches catching, hitting and fielding.') +
      '<section class="sec cream"><div class="wrap two t"><form class="sample" id="lf"><h2 style="margin-bottom:16px">Book a private lesson</h2>' +
      '<fieldset><legend>With Maya, Monday to Friday, 4 PM to 8 PM</legend><label class="opt"><input type="radio" name="Lesson" value="30 minutes" data-p="' + L.half + '" checked><span><b>30 minutes</b></span><em>$' + L.half + '</em></label><label class="opt"><input type="radio" name="Lesson" value="1 hour" data-p="' + L.hour + '"><span><b>1 hour</b></span><em>$' + L.hour + '</em></label></fieldset>' +
      '<div class="fg">' + field('Work on', 'Work on', 'select', { opts: L.skills }) + field('Day', 'Day', 'select', { opts: L.days }) + field('Start time (sample times)', 'Time', 'select', { opts: L.times }) + field('Age group', 'Age group', 'select', { opts: ['8U', '10U', '12U', '14U', 'High school'] }) + field("Player's name", 'Player', 'text') + field('Parent name', 'Parent', 'text') + field('Parent phone', 'Phone', 'tel') + '</div>' +
      '<div class="total" aria-live="polite"><span>Lesson total</span><b id="tt"></b></div><button class="btn">Book it</button>' + NOTE + '</form>' +
      '<div>' + photo('cage-swing', 'Swings in the cages at ProSource', 'Players hitting in the indoor cages') + '<h2 style="margin:28px 0 10px">About Maya</h2><p>She was head coach of Team Middle East in the Triple Crown Sports International Challenge. As a player she was a Triple Crown All-Star and All-American, and went on to play in college.</p></div></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two t"><div><h2>Last December\'s clinics</h2><p style="margin:10px 0 16px">Santa\'s Sluggers, December 2025. Both clinics and an hour lesson were $' + L.bundle + ' together.</p><ul class="rows">' + L.clinics.map(function (c) { return '<li><span class="k">$' + c.price + '</span><span><b>' + c.name + '</b>' + c.when + '. ' + c.note + '</span></li>'; }).join('') + '</ul></div>' +
      '<div><h2>Workouts for spring</h2><p class="lede" style="margin:10px 0 0">The club is also running private one on one workouts for 12U, 14U and high school players getting ready for spring and summer. Text to set one up, or to ask about the next clinic.</p><div class="acts"><a class="btn" href="sms:' + C.phone + '">Text ' + C.phone + '</a><a class="go" href="facility.html">See the cages</a></div></div></div></section>';
  };
  function lessonsOn() {
    var f = $('#lf'); function sum() { var t = f.querySelector('[name=Lesson]:checked').dataset.p; $('#tt').textContent = '$' + t; f.dataset.total = t; }
    f.addEventListener('change', sum); sum();
  }

  P.facility = function () {
    return head('Field and cages', 'ProSource Batting Cages in Manor is the home of Texas United Fastpitch.') +
      '<section class="sec cream"><div class="wrap"><div class="chips" id="rm" role="group" aria-label="Part of the facility">' + D.rooms.map(function (r) { return r[0]; }).map(chip).join('') + '</div><div class="two" id="room" style="align-items:start"></div></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two t"><div><h2>What is here</h2><ul class="rows" style="margin-top:16px">' + [['Field', 'Private softball field'], ['Cages', 'Indoor batting cages'], ['Turf', 'Outdoor turf area'], ['Gym', 'Fitness center'], ['Coaching', 'One on one training, camps and clinics']].map(function (x) { return '<li><span class="k">' + x[0] + '</span><span><b>' + x[1] + '</b></span></li>'; }).join('') + '</ul></div><div><h2>Getting here</h2><p class="lede" style="margin:12px 0 0">' + C.street + '<br>' + C.city + '</p><div class="acts"><a class="btn" href="' + map + '" target="_blank" rel="noopener">Directions</a><a class="go" href="lessons.html">Book a lesson</a></div></div></div></section>';
  };
  function facilityOn() {
    function d(v, i) { var r = D.rooms[i]; $('#room').innerHTML = '<div>' + photo(r[2][0], '', r[0], 1) + '</div><div><h2>' + r[0] + '</h2><p class="lede" style="margin:8px 0 18px">' + r[1] + '</p><div class="two" style="grid-template-columns:' + (r[2].length > 2 ? '1fr 1fr' : '1fr') + ';gap:12px">' + r[2].slice(1).map(function (n) { return photo(n, '', r[0], 1); }).join('') + '</div></div>'; }
    pressOne('#rm button', d); d('', 0);
  }

  P.uniforms = function () {
    return head('The cloth', 'The Texas quilt on the front page is made of these. Navy pinstripe, white pinstripe, baby blue, red, and pink in October.') +
      '<section class="sec cream"><div class="wrap two"><div>' + photo('uni-navy', 'Navy pinstripe, number 13') + '</div><div>' + photo('uni-jerseys', 'White pinstripe, gray practice, navy and red') + '</div></div></section>' + LACE +
      '<section class="sec sky"><div class="wrap two t"><div><h2>What is in each package</h2><p class="lede" style="margin:12px 0 18px">Prices are from the club\'s team shop.</p><div class="chips" id="pk" role="group" aria-label="Package">' + D.packages.map(function (p) { return p.k; }).map(chip).join('') + '</div><div id="pkd"></div></div><div id="pkp"></div></div></section>' + LACE +
      '<section class="sec navy"><div class="wrap two"><div>' + photo('uni-package', 'Belts, socks, helmet and wristband') + '</div><div><h2>Before you order</h2><p class="lede" style="margin:12px 0 0">Jerseys are made to order and take 4 to 5 weeks. The club keeps a limited number of sets in most sizes, so call first and ask what is on the shelf. Every package also comes with a helmet, two belts, socks and a wristband.</p><div class="acts"><a class="btn" href="' + tel + '">Call ' + C.phone + '</a></div></div></div></section>';
  };
  function uniformsOn() {
    function d(v, i) {
      var p = D.packages[i]; $('#pkd').innerHTML = '<div class="total"><span>' + p.k + ' package</span><b>$' + p.price + '</b></div><dl class="dl"><dt>Jerseys</dt><dd>' + p.jerseys.join('<br>') + '</dd><dt>Pants</dt><dd>' + p.pants.join('<br>') + '</dd></dl>';
      $('#pkp').innerHTML = p.photo ? photo(p.photo, 'Black, green and white military jerseys', '', 1) : i === 2 ? photo('blue-team', 'Baby blue pinstripes, September 2026', '', 1) : i === 1 ? photo('usssa-nationals', 'White pinstripes at USSSA Nationals', '', 1) : photo('uni-white', 'White pinstripe, 2 button', '', 1);
    }
    pressOne('#pk button', d); d('', 0);
  }

  P.about = function () {
    return head('Coaches', 'Four people run Texas United across three parts of the state.') +
      '<section class="sec cream"><div class="wrap"><div class="qg w4">' + D.staff.map(function (s) { return '<div class="sq"><span class="pic"><img src="' + I('s/' + s.img) + '" alt="' + s.name + '"></span>' + lab(s.name, s.role) + '</div>'; }).join('') + '</div><ul class="rows" style="margin-top:28px">' + D.staff.map(function (s) { return '<li><span class="k">' + s.name.split(' ')[0] + '</span><span>' + s.note + (s.contact ? ' <a class="go" href="' + tel + '">' + C.phone + '</a>' : s.team ? ' <a class="go" href="team-' + s.team + '.html">Team page</a>' : ' <a class="go" href="' + mail + '">Email the club</a>') + '</span></li>'; }).join('') + '</ul></div></section>' + LACE +
      '<section class="sec sky"><div class="wrap two"><div><h2>How we coach</h2><p class="lede" style="margin:12px 0 14px">Team first. Girls learn sound fundamentals and how to read the game, and they learn to push themselves in practice for the player next to them.</p><p style="margin:0">Texas United Fastpitch began in Central Texas in January 2016. Today it has directors in Corpus Christi and Lake Jackson too.</p></div><div>' + photo('home-run-ball', 'Sam and home run number one, October 11, 2026') + '</div></div></section>' + LACE +
      '<section class="sec white"><div class="wrap two"><div>' + photo('usssa-nationals', '16U, 4th place at the USSSA National Championships, Alabama Gulf Coast') + '</div><div><h2>How recruiting help works</h2><p class="lede" style="margin:12px 0 0">The staff helps each player tell college coaches who she is as an athlete and a student, makes the team flyers, keeps a line open with coaches at every level, and picks events where the right schools will be watching.</p><div class="acts"><a class="btn" href="commits.html">See where they went</a><a class="go" href="players.html">Players right now</a></div></div></div></section>';
  };

  P.photos = function () { return head('Photos', 'Tap one to make it big.') + '<section class="sec cream"><div class="wrap shots">' + D.photos.map(function (p) { return '<button type="button" class="fr" data-big="' + p[0] + '" data-cap="' + esc(p[1]) + '"><img src="' + I('t/' + p[0]) + '"' + wh(p[0]) + ' alt="' + esc(p[1]) + '"><span class="cap">' + p[1] + '</span></button>'; }).join('') + '</div></section>' + LACE + '<section class="sec sky" style="padding:30px 0"><div class="wrap"><p style="margin:0">More on the club\'s <a class="go" href="' + C.facebook + '" target="_blank" rel="noopener">Facebook page</a>.</p></div></section>'; };
  P.news = function () { return head('News', '') + '<section class="sec cream"><div class="wrap news">' + D.news.map(function (n, i) { return newsItem(i); }).join('') + '</div></section>'; };
  P.contact = function () {
    var to = H[new URLSearchParams(location.search).get('to')];
    return head('Contact', 'Call or text Sam Khabbaz, or write to the coach closest to you.') + '<section class="sec cream"><div class="wrap two t"><div><dl class="dl"><dt>Call or text</dt><dd><a href="' + tel + '">' + C.phone + '</a></dd><dt>Email</dt><dd style="overflow-wrap:anywhere"><a href="' + mail + '">' + C.email + '</a></dd><dt>Visit</dt><dd>' + C.place + '<br>' + C.street + '<br>' + C.city + '<br><a class="go" style="font-family:var(--body);font-size:16px" href="' + map + '" target="_blank" rel="noopener">Directions</a></dd></dl><div class="qg cap3" style="margin-top:26px">' + Object.keys(H).map(function (k) { return '<a class="sq" href="team-' + H[k].team + '.html"><span class="pic"><img src="' + I('s/' + H[k].img) + '" alt="' + H[k].coach + '" loading="lazy"></span>' + lab(H[k].town, H[k].coach) + '</a>'; }).join('') + '</div></div>' +
      '<div><h2 style="margin-bottom:16px">Send a message</h2><form class="sample fg">' + field('Who is it for?', 'To', 'select', { id: 'to', opts: (to ? [to.coach + ', ' + to.town] : []).concat(Object.keys(H).map(function (k) { return H[k].coach + ', ' + H[k].town; }).filter(function (x) { return !to || x.indexOf(to.coach) < 0; })), full: 1 }) + field('Your name', 'Name', 'text') + field('Phone or email', 'Reach me at', 'text') + field('Message', 'Message', 'area', { full: 1 }) + '<div class="full"><button class="btn">Send</button>' + NOTE + '</div></form></div></div></section>';
  };
  P.missing = function () { return head('That page came unstitched', 'The link is wrong or the page moved.') + '<section class="sec cream"><div class="wrap"><a class="btn" href="index.html">Back to the quilt</a></div></section>'; };

  /* ---------- frame ---------- */
  var cur = page === 'team' ? 'teams' : page === 'player' ? 'players' : page;
  document.body.innerHTML = '<header class="top"><div class="wrap"><a class="brand" href="index.html" aria-label="Texas United Fastpitch home"><img src="' + I('logo-sm') + '" width="220" height="208" alt="Texas United"></a><nav class="deskn" aria-label="Main">' + [['tryouts.html', 'Tryouts'], ['teams.html', 'Teams'], ['commits.html', 'College quilt'], ['players.html', 'Players'], ['lessons.html', 'Lessons'], ['about.html', 'Coaches']].map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav><a class="tlink" href="tryouts.html">Tryouts<br>' + D.tryout.short + '</a><button class="mbtn" id="mo" type="button" aria-expanded="false" aria-controls="menu">Menu</button></div></header>' +
    '<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden><div class="menu-in"><div class="menu-top"><img src="' + I('logo-sm') + '" alt="Texas United"><button class="mbtn" id="mc" type="button" style="background:var(--red)">Close</button></div><ul>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '"' + (n[2] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a></li>'; }).join('') + '</ul><p class="small"><a href="' + tel + '">' + C.phone + '</a> &nbsp; <a href="' + mail + '">' + C.email + '</a></p></div></div>' +
    '<main id="main">' + (page === 'home' ? P.home() : now((P[page] || P.missing)(), 2)) + '</main>' + LACE +
    '<footer class="foot"><div class="wrap"><div class="f1"><img src="' + I('logo-sm') + '" alt=""><p><b>Texas United Fastpitch</b><br><a href="' + tel + '">' + C.phone + '</a><br><a href="' + mail + '">' + C.email + '</a></p></div><nav aria-label="Footer">' + NAV.slice(1).map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></nav><p class="samp2">Sample site built for Texas United Fastpitch by Main Line Web Design. Not the club\'s official site.</p></div></footer>' +
    '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Enlarged" hidden></div>';

  var menu = $('#menu'), mo = $('#mo');
  function toggle(o) { menu.hidden = !o; mo.setAttribute('aria-expanded', o); document.documentElement.style.overflow = o ? 'hidden' : ''; (o ? $('#mc') : mo).focus(); }
  mo.onclick = function () { toggle(true); }; $('#mc').onclick = function () { toggle(false); };

  var on = { home: function () { quiltOn(); sizeTagOn(true); }, tryouts: function () { sizeTagOn(false); }, players: playersOn, commits: commitsOn, schedule: schedOn, bring: bringOn, lessons: lessonsOn, facility: facilityOn, uniforms: uniformsOn };
  if (on[page]) on[page](); formsOn(); fillAll();
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(fillAll, 120); });

  /* ---------- enlarge a photo or a commit square ---------- */
  var lb = $('#lb'), last;
  function open(html) { if (lb.hidden) last = document.activeElement; lb.innerHTML = '<button type="button" class="btn w x" data-x>Close</button>' + html; lb.hidden = false; document.documentElement.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; lb.innerHTML = ''; document.documentElement.style.overflow = ''; set = []; if (last) last.focus({ preventScroll: true }); }
  var set = [], at = 0;
  function show(step) {
    at = (at + step + set.length) % set.length; var b = set[at], n = b.dataset.big, d = D.dim[n] || [4, 3], r = d[0] / d[1], cap = b.dataset.cap, wide = r >= 1.45 && innerWidth < innerHeight, h = Math.round(Math.min(innerHeight - 250, innerWidth * 2.5 / r));
    open('<figure><div class="pan' + (wide ? ' wide' : '') + '"' + (wide ? ' tabindex="0" role="region" aria-label="Picture, drag sideways"' : '') + '><img src="' + I(n) + '" width="' + d[0] + '" height="' + d[1] + '"' + (wide ? ' style="height:' + h + 'px;width:' + Math.round(h * r) + 'px"' : '') + ' alt="' + esc(cap || $('img', b).alt) + '"></div>' + (cap || wide ? '<figcaption>' + esc(cap) + (wide ? '<span class="drag">Drag sideways to see all of it</span>' : '') + '</figcaption>' : '') +
      (set.length > 1 ? '<div class="nav"><button type="button" class="btn w" data-step="-1">Back</button><span>' + (at + 1) + ' of ' + set.length + '</span><button type="button" class="btn w" data-step="1">Next</button></div>' : '') + '</figure>');
    var p = $('.pan', lb); p.scrollLeft = (p.scrollWidth - p.clientWidth) / 2; $(step ? '[data-step="' + step + '"]' : '[data-x]', lb).focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-big]'), c = e.target.closest('[data-commit]'), s = e.target.closest('[data-step]');
    if (s) show(+s.dataset.step);
    else if (b) { set = b.closest('.shots') ? $$('.shots [data-big]') : [b]; at = set.indexOf(b); show(0); }
    else if (c) { var x = D.commits[c.dataset.commit], pic = x.sign || x.img; open('<div class="sheet">' + (pic ? '<img src="' + I(pic) + '" alt="' + esc(x.name) + '">' : '<span class="pic sheetp c-' + x.cloth + ' clothbg-' + x.cloth + '">' + college(x.college) + '</span>') + '<h2>' + esc(x.name) + '</h2><p style="margin:0">' + (x.note ? x.note + ', class' : 'Class') + ' of ' + x.cls + '</p><p style="font:400 22px/1.2 var(--disp);color:var(--red);margin:8px 0 0">' + esc(x.college) + '</p></div>'); $('[data-x]', lb).focus(); }
    else if (e.target.closest('[data-x]') || e.target === lb) close();
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) close(); else if (!menu.hidden) toggle(false); }
    else if (set.length > 1 && !lb.hidden && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); show(e.key === 'ArrowRight' ? 1 : -1); }
  });
  if (location.hash.length > 1 && $(location.hash)) $(location.hash).scrollIntoView();
})();

(function () {
  var N = window.NBS, B = document.body, page = B.dataset.page, app = document.getElementById('app');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return Array.prototype.slice.call((r || document).querySelectorAll(q)); };
  var team = function (id) { return N.teams.filter(function (t) { return t.id === id; })[0]; };
  var first = function (n) { return n.split(' ')[0]; };
  var D = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var span = function (e) {
    var a = D(e.a), b = D(e.b), m = MON[a.getMonth()], m2 = MON[b.getMonth()];
    return m + ' ' + a.getDate() + ' to ' + (m === m2 ? '' : m2 + ' ') + b.getDate();
  };

  /* red pencil marks */
  var under = '<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path class="pen" vector-effect="non-scaling-stroke" d="M3 9C48 4 120 3 197 6C140 9 84 11 40 16"/></svg>';
  var ringS = '<svg viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true"><path class="pen" vector-effect="non-scaling-stroke" d="M12 14C24 3 48 5 54 23C59 42 42 56 25 54C8 52 1 34 8 20C14 9 32 5 44 9"/></svg>';
  var tick = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path class="pen" style="stroke-width:3.4" d="M3 13C6 15 8 18 9 21C12 13 16 7 22 3"/></svg>';
  var arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l8 8-8 8"/></svg>';
  var cross = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>';
  var clip = '<svg class="clip" viewBox="0 0 26 74" aria-hidden="true"><path d="M8 58V14a6 6 0 0 1 12 0v46a9 9 0 0 1-18 0V22"/></svg>';
  var BRIAN = '<div class="cardpic">' + clip + '<img src="img/brian-nelson.webp" width="760" height="815" alt="Brian Nelson in his Schaumburg Flyers uniform"><p><span>Brian Nelson</span>Hitting coach, Schaumburg Flyers, 2009</p></div>';

  var NAV = [['teams', 'Teams'], ['schedule', 'Schedule'], ['tryouts', 'Tryouts'], ['lessons', 'Lessons'], ['players', 'Players'], ['alumni', 'Alumni'], ['results', 'Results'], ['coaches', 'Coaches'], ['photos', 'Photos'], ['news', 'News'], ['contact', 'Contact']];
  var cur = page === 'team' ? 'teams' : page;

  function mail(sub) { return 'mailto:' + N.email + '?subject=' + encodeURIComponent(sub); }
  function print(p, i, now) {
    return '<button class="print" data-photo="' + i + '"><img src="img/photos/' + p.f + '.webp" width="' + p.w + '" height="' + p.h + '"' + (now ? '' : ' loading="lazy"') + ' alt="' + esc(p.t + (p.s ? ', ' + p.s : '')) + '"><span><b>' + esc(p.t) + '</b>' + esc(p.s) + '</span></button>';
  }
  function lines(list) { return '<dl class="fill">' + list.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }
  function snap(i, src, w, h, alt, cap) { return '<button class="snap" data-photo="' + i + '"><img src="img/' + src + '.webp" width="' + w + '" height="' + h + '" alt="' + alt + '"><span>' + cap + '</span></button>'; }
  /* the same marbled cover, for one team or one page */
  function book(cls, title, list, side) {
    return '<section class="cover tm ' + cls + (side ? ' has' : '') + '"><div class="label"><div class="lt"><a href="index.html"><img src="img/logo.webp" width="503" height="500" alt="Nelson Baseball School, back to the cover"></a><div><span>Nelson Baseball School</span><h1>' + title + '</h1></div></div>' + lines(list) + '</div>' + (side || '') + '</section>';
  }
  function H(a, m, size) { return '<h1 class="h1"' + (size ? ' style="font-size:' + size + '"' : '') + '>' + (a ? a + ' ' : '') + '<span class="mark">' + m + under + '</span></h1>'; }
  function frame(html) { return '<a class="brand" href="index.html"><img src="img/logo.webp" width="503" height="500" alt=""><span>Nelson<br>Baseball School</span></a>' + html; }
  function done(h, p) {
    return '<div class="done" tabindex="-1"><h3>' + h + '</h3><p>' + p + '</p><p>This is a sample site, so nothing was sent. To reach Brian Nelson today, call <a href="tel:' + N.tel + '">' + N.phone + '</a>.</p></div>';
  }

  /* ---------- shared pieces ---------- */
  function rows(list) {
    return list.map(function (r) { return '<li><span>' + r.tag + '</span><span><b>' + esc(r.n) + '</b><small>' + esc(r.c) + (r.l ? ', ' + r.l : '') + (r.x ? ' (' + r.x + ')' : '') + (r.pro ? '. <span class="co">' + esc(r.pro) + '</span>' : '') + '</small></span></li>'; }).join('');
  }
  function nm(s) {
    return ' ' + s.toLowerCase().replace(/\((?!byu|army)[a-z]{2}\)/g, '').replace(/[.’']/g, '').replace(/\buniversity\b/g, 'univ').replace(/\bst\b/g, 'state').replace(/[^a-z0-9&]+/g, ' ') + ' ';
  }
  /* one list to search: the 2027 commits, the college roll, then the pro alumni who are not on the roll */
  var PRO = N.majors.map(function (m) { return [m[0], m[1], 'MLB']; });
  N.pros.forEach(function (g) { g[2].forEach(function (p) { PRO.push([p[0], p[1], g[1]]); }); });
  function pro(n) { var x = PRO.filter(function (p) { return p[0] === n; })[0]; return x ? x[1] : ''; }
  var ROLL = N.roll.map(function (r) { return { y: r[0], tag: '’' + String(r[0]).slice(2), n: r[1], c: r[2], l: r[3], x: r[4], pro: pro(r[1]) }; });
  var ALL = N.commits27.map(function (c) { return { y: 2027, tag: '’27', n: c[0], c: c[1], l: c[2] }; }).concat(ROLL, PRO.filter(function (p) { return !ROLL.some(function (r) { return r.n === p[0]; }); }).map(function (p) { return { tag: p[2], n: p[0], c: p[1] }; }));
  ALL.forEach(function (r) { r.k = nm(r.n) + nm(r.c) + nm(r.l || '') + nm(r.pro || ''); });
  function search(q) { var w = nm(q).trim(); return ALL.filter(function (r) { return r.k.indexOf(' ' + w) > -1; }); }

  function report(n, open) {
    var short = function (x) { return x.replace(/ \(.*/, ''); };
    return '<div class="rc"><header><img src="img/logo.webp" width="503" height="500" alt=""><div><b>18U report card</b><span>Where 18U finished in Perfect Game’s national rankings. Tap a year.</span></div></header><ol>' +
      N.report.slice(0, n).map(function (y, i) {
        var t = y.t || [], bcs = t.some(function (x) { return /BCS National/.test(x); }),
          s = bcs ? '<b>BCS national champions.</b> ' + t.length + ' titles in all.' : t.length > 1 ? '<b>' + t.length + ' titles:</b> ' + t.slice(0, 3).map(short).join(', ') + (t.length > 3 ? ' and more' : '') : t.length ? '<b>Champions,</b> ' + short(t[0]) : y.c[0];
        return '<li><button aria-expanded="' + (i === open) + '"><span class="yr">' + y.y + '</span><span class="sum">' + s + '</span><span class="rk">' + (y.r ? (y.r <= 10 ? ringS : '') + '#' + y.r : '') + '</span>' + arrow + '</button><div class="more"' + (i === open ? '' : ' hidden') + '>' +
          (t.length ? '<h3>Champions</h3><ul>' + t.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
          '<h3>' + (t.length ? 'Also that year' : 'That year') + '</h3><ul>' + y.c.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (y.pic || []).map(function (k) { return print(N.photos[k], k); }).join('') + '</div></li>';
      }).join('') + '</ol></div>';
  }
  function bindReport() {
    $$('.rc li > button').forEach(function (b) { b.onclick = function () { var o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.nextElementSibling.hidden = !o; }; });
  }
  function evRows(list, pill) {
    return '<ul class="names ev">' + list.map(function (e) {
      var a = D(e.a);
      return '<li><span>' + MON[a.getMonth()].slice(0, 3) + '<br>' + a.getDate() + '</span><span><b>' + (pill ? '<i class="pill t' + e.t + '">' + e.t.toUpperCase() + '</i>' : '') + esc(e.n) + '</b><small>' + span(e) + (e.w ? '. ' + e.w : '') + '</small></span></li>';
    }).join('') + '</ul>';
  }
  function commitRows() {
    return '<ul class="names commit">' + N.commits27.map(function (c) { return '<li>' + tick + '<span><b>' + c[0] + '</b><small>' + c[1] + ', ' + c[2] + '</small></span></li>'; }).join('') + '</ul>';
  }
  function majors() { return '<ul class="big6">' + N.majors.map(function (m) { return '<li><b>' + m[0] + under + '</b><span>' + m[1] + '</span></li>'; }).join('') + '</ul>'; }

  var P = {};

  /* ---------- the cover ---------- */
  P.home = function () {
    app.innerHTML =
      '<section class="cover"><div class="label"><div class="lt"><img src="img/logo.webp" width="503" height="500" alt="NBS diamond logo"><div><h1>Nelson Baseball School</h1><i class="scrawl">6 big<br>leaguers</i></div></div>' +
      '<p>Travel baseball, Marietta, Georgia</p>' +
      '<div class="ages">' + ['13u', '14u', '15u', '16u', '17u', '18u'].map(function (a) { return '<button data-a="' + a + '" aria-pressed="false">' + a.toUpperCase() + '</button>'; }).join('') + '</div>' +
      '<dl class="fill" aria-live="polite"><div><dt>Coach</dt><dd id="fc"></dd></div><div><dt>First up</dt><dd id="ff"></dd></div></dl>' +
      '<a class="btn wide" id="fb" href="18u.html"></a></div>' +
      snap(0, 'cover-2023', 620, 700, 'NBS players crowd in for a selfie with the trophy held up over their heads', '<b>Fort Myers, 2023.</b> 18U wins the BCS National Championship for the second summer in a row.') + '</section>' +

      '<section class="pg first"><div class="in"><h2 class="h2">Six NBS alumni have played in the big leagues</h2>' + majors() + '<div class="bleed">' + print(N.photos[2], 2, true) + '</div>' +
      '<h2 class="h2 sub">392 college signings</h2><p>They go back to the class of 2007. Look one up, or look up a pro.</p><div class="find"><label for="hq">A name, a college or a pro team</label><input class="inp" id="hq" type="search" autocomplete="off" placeholder="Try Kennesaw State"></div><div class="hits" id="hh" aria-live="polite"></div><a class="go" href="alumni.html">Read the whole honor roll</a></div></section>' +

      '<section class="field"><div class="in"><h2 class="h2">Report card</h2><p>Top 25 in Perfect Game’s end of summer rankings, 2022 through 2026.</p>' + report(5, -1) + '<p class="after"><a class="go" href="results.html">Every report card back to 2013</a></p></div></section>' +

      '<section class="pg first"><div class="in"><h2 class="h2">Class of 2027</h2><p>These six already know where they are playing next.</p>' + commitRows() + '<p class="after"><a class="go" href="players.html">College coaches: see who is still open</a></p></div></section>' +

      '<section class="tint"><div class="in"><h2 class="h2">Class pictures</h2><div class="strip">' + [1, 7, 8].map(function (i) { return print(N.photos[i], i); }).join('') + '</div><a class="go" href="photos.html">All ' + N.photos.length + ' pictures</a></div></section>' +

      '<section class="pg first"><div class="in"><div class="prof">' + BRIAN + '<div><h2 class="h2">Head of school: Brian Nelson</h2><p>He has a master’s in education, won 180 games as a college head coach, spent three seasons coaching pro ball, and runs the varsity at Dominion Christian. He owns the school and coaches the 18U team himself.</p><a class="go" href="coaches.html">Meet the whole faculty</a></div></div></div></section>' +

      '<section class="field"><div class="in"><h2 class="h2">Private lessons</h2><p>A half hour is $60, or $40 if you play for NBS. You do not have to be on one of our teams.</p><a class="btn" href="lessons.html">Price a lesson</a></div></section>' +

      '<section class="pg first"><div class="in"><h2 class="h2">First week of summer</h2>' + evRows(N.events.slice(0, 5), true) + '<p class="after"><a class="go" href="schedule.html">Open the 2027 calendar</a></p><a class="btn" href="tryouts.html">Ask about a spot</a></div></section>';

    function pick(a) {
      var t = team(a); $$('.ages button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a); });
      $('#fc').textContent = t.coach; $('#ff').textContent = t.first;
      var b = $('#fb'); b.textContent = 'See ' + t.name; b.href = t.page ? t.id + '.html' : 'teams.html#' + t.id;
    }
    $$('.ages button').forEach(function (b) { b.onclick = function () { pick(b.dataset.a); }; }); pick('18u');
    $('#hq').oninput = function () {
      var q = this.value.trim(), h = $('#hh'); if (q.length < 2) { h.innerHTML = ''; return; }
      var r = search(q);
      h.innerHTML = r.length ? '<ul class="names">' + rows(r.slice(0, 5)) + '</ul>' + (r.length > 5 ? '<a class="go" href="alumni.html?q=' + encodeURIComponent(q) + '">See all ' + r.length + '</a>' : '') : '<p class="note">Nobody on the roll matches that. Try part of a last name.</p>';
    };
    bindReport();
  };

  /* ---------- teams ---------- */
  P.teams = function () {
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('', 'Teams') + '<p class="lead">A team at every age from 13U to 18U, plus the Academy team in early spring. Practices are at Dominion Christian School in Marietta.</p><ul class="tt">' +
      N.teams.map(function (t) {
        var when = t.page ? 'First games: ' + t.first.replace(/ (\d+)$/, '\u00a0$1') : t.id === 'academy' ? '9th to 11th graders. Starts in early February.' : 'Spring and summer 2027';
        var inner = '<i' + (t.id === 'academy' ? ' class="long"' : '') + '>' + t.name + '</i><span><b>' + t.coach + '</b><small>Assistant: ' + t.asst + '</small><small>' + when + '</small></span>' + arrow;
        if (t.page) return '<li><a class="r" href="' + t.id + '.html">' + inner + '</a></li>';
        var body = t.id === 'academy' ? '<p>The season runs from early February to the beginning of April. Every game is at LakePoint and practices are at Dominion Christian.</p><p>Last season’s Academy tryout was free.</p>'
          : '<p>Last summer’s ' + t.name + ' tryout was a Wednesday evening in June at Dominion Christian, with a $50 fee.</p>';
        return '<li id="' + t.id + '"><button class="r" aria-expanded="false">' + inner + '</button><div class="open" hidden>' + body + '<p>Chris Cumberland answers questions about this group: <a href="tel:6788528678">(678) 852-8678</a>.</p><a class="btn" href="tryouts.html?team=' + t.id + '">Ask about a spot</a></div></li>';
      }).join('') + '</ul><p class="end"><a class="btn" href="tryouts.html">Ask about a spot</a></p></div></section>');
    function tog(b, o) { b.setAttribute('aria-expanded', o); b.nextElementSibling.hidden = !o; }
    $$('.tt button.r').forEach(function (b) { b.onclick = function () { tog(b, b.getAttribute('aria-expanded') !== 'true'); }; });
    var h = location.hash.slice(1), el = h && document.getElementById(h);
    if (el && $('button.r', el)) { tog($('button.r', el), true); setTimeout(function () { window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); }, 80); }
  };

  /* ---------- one team ---------- */
  var TN = { '17u': '17U', '16u': '16U', '15u': '15U', sr: '17U Black, summer 2026' };
  function person(r, k) { return { no: r[0], n: r[1], bt: r[2], h: r[3], p: r[4], c: r[5], hs: r[6], k: k }; }
  function commit(n) { return N.commits27.filter(function (c) { return c[0] === n; })[0]; }
  function plRow(o, i) {
    var c = commit(o.n);
    return '<li><span>' + o.no + '</span><button data-i="' + i + '"><b>' + esc(o.n) + '<em>' + o.p.replace(/\//g, ', ') + '</em></b><small>' + o.c + ', ' + esc(o.hs) + (c ? '. <span class="co">' + c[1] + '</span>' : '') + '</small></button></li>';
  }
  function ixCard(o) {
    var c = commit(o.n), arm = /^-/.test(o.bt); // a dash means the sheet lists no batting side
    var LR = { L: 'Left', R: 'Right' }, bt = o.bt.split('/');
    var f = [['Class', o.k ? 'of ' + o.c : ''], ['Position', o.p.replace(/\//g, ', ')], [arm ? 'Throws' : 'Bats', arm ? LR[bt[1]] : LR[bt[0]] + ', throws ' + LR[bt[1]].toLowerCase()], ['Height', o.h ? o.h.replace('’', '’ ') + '”' : ''], ['High school', o.hs], ['Team', o.k], ['College', c ? c[1] + ', ' + c[2] : '']];
    return '<h3>' + (o.no ? '<span class="no">' + o.no + '</span> ' : '') + esc(o.n) + '</h3><dl>' + f.filter(function (x) { return x[1]; }).map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl><div class="act">' + (o.v ? '<a class="go" href="' + o.v + '" target="_blank" rel="noopener">Watch his video</a>' : '') + '<a class="go" href="' + mail('About ' + o.n + ', class of ' + o.c) + '">Ask about ' + first(o.n) + '</a></div>';
  }
  function dlg(html) {
    var d = document.createElement('dialog'); d.className = 'dlg'; d.innerHTML = '<div class="ix">' + html + '<button class="cl" aria-label="Close">' + cross + '</button></div>';
    B.appendChild(d); d.showModal(); $('.cl', d).focus({ preventScroll: true });
    d.onclick = function (e) { if (e.target === d || e.target.closest('.cl')) { d.close(); d.remove(); } }; d.onclose = function () { d.remove(); };
  }
  function bindRoll(list) { $('#ro').onclick = function (e) { var li = e.target.closest('li'), b = li && $('button', li); if (b) dlg(ixCard(list[+b.dataset.i])); }; }

  P.team = function () {
    var id = B.dataset.team, t = team(id), ev = N.events.filter(function (e) { return e.t === id; }), ro = (N.rosters[id] || []).map(function (r) { return person(r, TN[id]); });
    var tbd = id === '16u' ? 'The rest of June is still being set.' : id === '15u' ? 'The rest of July is still being set.' : '';
    var h = book('t' + id, t.name, [['Coach', t.coach], ['Assistant', t.asst], ['First up', t.first]], id === '18u' ? snap(2, 'photos/se-fall-world-series', 1410, 793, 'The 18U team with its Fall World Series banner', '<b>PG 18u Southeast Fall World Series Champions</b><br>2023') : '') + '<section class="pg first"><div class="in">';
    if (id === '18u') {
      h += '<h2 class="h2">Summer 2027</h2>' + evRows(ev) + '</div></section><section class="field"><div class="in"><h2 class="h2">Champions</h2><p>Top 25 in Perfect Game’s end of summer rankings, 2022 through 2026.</p><div class="strip">' + [1, 3, 7].map(function (i) { return print(N.photos[i], i, true); }).join('') + '</div>' + report(5, -1) + '<p class="after"><a class="go" href="results.html">Every season since 2013</a></p></div></section>' +
        '<section class="pg first"><div class="in"><h2 class="h2">Class of 2027</h2><p>Six who have picked a college.</p>' + commitRows();
    } else {
      h += '<h2 class="h2">Roll call</h2><p class="note">Fall 2026. Tap a name for his card.</p><ul class="names pl" id="ro">' + ro.map(plRow).join('') + '</ul><h2 class="h2 sub">Summer 2027</h2>' + evRows(ev) + (tbd ? '<p class="note after">' + tbd + '</p>' : '');
    }
    h += '<p class="end"><a class="btn" href="tryouts.html?team=' + id + '">Ask about a ' + t.name + ' spot</a></p><p class="note">College coaches and scouts: Brian Nelson, <a href="tel:' + N.tel + '">' + N.phone + '</a></p></div></section>';
    app.innerHTML = h; bindReport(); if ($('#ro')) bindRoll(ro);
  };

  /* ---------- schedule ---------- */
  P.schedule = function () {
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('Summer', '2027') + '<div class="chips" id="sc"><button data-t="" aria-pressed="true">All teams</button>' + ['18u', '17u', '16u', '15u'].map(function (t) { return '<button data-t="' + t + '" aria-pressed="false">' + t.toUpperCase() + '</button>'; }).join('') + '</div><p class="note" id="hint">Tap a day to see the event.</p><div class="months" id="mo"></div><h2 class="h2 sub">Every event</h2><div id="el"></div><p class="note after">16U is still setting June and 15U is still setting July. 13U and 14U spring dates are not set yet. The Academy team plays at LakePoint from early February to the beginning of April.</p></div></section>');
    function draw(t) {
      var ev = N.events.filter(function (e) { return !t || e.t === t; });
      $('#mo').innerHTML = [4, 5, 6].filter(function (m) { return ev.some(function (e) { return D(e.a).getMonth() === m || D(e.b).getMonth() === m; }); }).map(function (m) {
        var lead = new Date(2027, m, 1).getDay(), n = new Date(2027, m + 1, 0).getDate(), i, g = 'SMTWTFS'.split('').map(function (d) { return '<span class="d">' + d + '</span>'; }).join('');
        var from = 1, evs = N.events.filter(function (e) { return D(e.a).getMonth() === m || D(e.b).getMonth() === m; });
        if (m === 4) from = D(evs[0].a).getDate() - D(evs[0].a).getDay(); // school is still in for most of May
        if (from === 1) for (i = 0; i < lead; i++) g += '<span></span>';
        for (i = from; i <= n; i++) {
          var x = new Date(2027, m, i), on = ev.filter(function (e) { return D(e.a) <= x && x <= D(e.b); }).sort(function (a, b) { return b.t < a.t ? -1 : 1; });
          g += on.length ? '<button data-e="' + on.map(function (e) { return N.events.indexOf(e); }).join() + '" data-d="' + DAY[x.getDay()] + ', ' + MON[m] + ' ' + i + '">' + i + on.map(function (e) { return '<i class="t' + e.t + '">' + e.t.slice(0, 2) + '</i>'; }).join('') + '</button>' : '<span>' + i + '</span>';
        }
        for (i = lead + n; i % 7; i++) g += '<span></span>';
        return '<div class="mo"><h3>' + MON[m] + '</h3><div class="g">' + g + '</div></div>';
      }).join('');
      $('#el').innerHTML = evRows(ev, true);
    }
    $('#sc').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(b.dataset.t); };
    $('#mo').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      dlg('<h3>' + b.dataset.d + '</h3><ul class="day">' + b.dataset.e.split(',').map(function (k) { var e = N.events[+k]; return '<li><i class="pill t' + e.t + '">' + e.t.toUpperCase() + '</i><span><b>' + esc(e.n) + '</b><small>' + span(e) + (e.w ? '. ' + e.w : '') + '</small></span></li>'; }).join('') + '</ul>');
    };
    draw('');
  };

  /* ---------- players board ---------- */
  P.players = function () {
    var all = []; ['sr', '17u', '16u', '15u'].forEach(function (k) { N.rosters[k].forEach(function (r) { all.push(person(r, TN[k])); }); });
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('For college', 'coaches') + '<p class="lead">These four seniors are still open. For grades or anything else, call Brian Nelson at <a href="tel:' + N.tel + '">' + N.phone + '</a>.</p><div class="cards">' + N.seniors.map(function (s) { return '<div class="ix">' + ixCard({ n: s.n, p: s.p, hs: s.hs, h: s.h, bt: s.bt, c: 2027, k: '', v: s.v }) + '</div>'; }).join('') + '</div></div></section>' +
      '<section class="pg"><div class="in"><h2 class="h2">The rest of the roster book</h2><p>High school players from our 2026 summer and fall rosters. Tap one for his card.</p><div class="chips" id="cy"><button data-v="" aria-pressed="true">All classes</button>' + [2027, 2028, 2029, 2030].map(function (y) { return '<button data-v="' + y + '" aria-pressed="false">' + y + '</button>'; }).join('') + '</div><div class="chips" id="cp"><button data-v="" aria-pressed="true">Any position</button>' + [['P', 'Pitcher'], ['LHP', 'Left-handed pitcher'], ['C', 'Catcher'], ['IF', 'Infield'], ['OF', 'Outfield']].map(function (y) { return '<button data-v="' + y[0] + '" aria-pressed="false">' + y[1] + '</button>'; }).join('') + '</div><p class="note" id="ct" aria-live="polite"></p><ul class="names pl" id="ro"></ul></div></section>');
    var Y = '', Q = '';
    function draw() {
      var n = 0, h = all.map(function (o, i) {
        var ps = o.p.split('/'), ok = (!Y || o.c === +Y) && (!Q || (Q === 'LHP' ? ps.indexOf('P') > -1 && /L$/.test(o.bt) : ps.indexOf(Q) > -1));
        if (!ok) return ''; n++; return plRow(o, i);
      }).join('');
      $('#ro').innerHTML = h; $('#ct').textContent = n ? n + (n === 1 ? ' player' : ' players') : 'Nobody in that class plays there right now.';
    }
    function chips(id, f) { $(id).onclick = function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); f(b.dataset.v); draw(); }; }
    chips('#cy', function (v) { Y = v; }); chips('#cp', function (v) { Q = v; }); draw(); bindRoll(all);
  };

  /* ---------- honor roll ---------- */
  P.alumni = function () {
    var qs = new URLSearchParams(location.search), years = []; N.roll.forEach(function (r) { if (years.indexOf(r[0]) < 0) years.push(r[0]); });
    var COL = ['Georgia Highlands', 'Young Harris', 'Kennesaw State', 'Columbus State', 'Reinhardt', 'Shorter', 'Chattanooga State', 'Mercer'];
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('Honor', 'roll') + '<p class="lead">Every college signing since the class of 2007, and the school’s <a href="#pro">pro alumni</a>.</p>' +
      '<div class="find"><label for="q">A name, a college or a pro team</label><input class="inp" id="q" type="search" autocomplete="off" placeholder="Try Stephenson"></div><div class="col" id="col">' + COL.map(function (c) { return '<button data-c="' + c + '" aria-pressed="false">' + c + '<em>' + search(c).length + '</em></button>'; }).join('') + '</div><div class="lv" id="lv">' + ['Div I', 'Div II', 'Div III', 'NAIA', 'JUCO'].map(function (l) { return '<button data-l="' + l + '" aria-pressed="false">' + l + '</button>'; }).join('') + '</div><p class="note" id="rc" aria-live="polite"></p><div id="rl"></div></div></section>' +
      '<section class="pg" id="pro"><div class="in"><h2 class="h2">The majors</h2>' + majors() + '<h2 class="h2 sub">Pro ball</h2><p>The highest level each one reached.</p>' + N.pros.map(function (g) { return '<h3 class="lvl">' + g[0] + '</h3><ul class="names">' + g[2].map(function (p) { return '<li><span>' + g[1] + '</span><span><b>' + p[0] + '</b><small>' + p[1] + '</small></span></li>'; }).join('') + '</ul>'; }).join('') + '</div></section>');
    var L = '', openY = +qs.get('class') || years[0], q = $('#q'); q.value = qs.get('q') || '';
    function draw() {
      var t = q.value.trim(), long = t.length > 1, f = long || L, r = (long ? search(t) : ROLL).filter(function (x) { return !L || x.l === L; });
      $('#col').hidden = long && COL.indexOf(t) < 0;
      $$('#col button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === t); }); $$('#lv button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === L); });
      $('#rc').textContent = f ? (r.length ? r.length + (r.length === 1 ? ' name' : ' names') + (long ? ' for ' + t : '') + (L ? ', ' + L : '') : 'Nobody on the roll matches that. Try part of a last name.') : 'Tap a class to open it.';
      $('#rl').innerHTML = f ? '<ul class="names">' + rows(r) + '</ul>' : '<ul class="tt yrs">' + years.map(function (y) {
        var c = ROLL.filter(function (x) { return x.y === y; }), o = y === openY;
        return '<li><button class="r" aria-expanded="' + o + '"><i>’' + String(y).slice(2) + '</i><span><b>Class of ' + y + '</b><small>' + c.length + ' signings</small></span>' + arrow + '</button><div class="open"' + (o ? '' : ' hidden') + '><ul class="names">' + rows(c).replace(/<li><span>[^<]*<\/span>/g, '<li>' + tick) + '</ul></div></li>';
      }).join('') + '</ul>';
    }
    q.oninput = draw;
    /* on a phone the names land under the buttons, so bring the count up to the top of the screen */
    function show() { var top = $('#rc').getBoundingClientRect().top; if (innerWidth < 1000 && (top > innerHeight * 0.55 || top < 0)) window.scrollTo(0, top + window.scrollY - 14); }
    $('#col').onclick = function (e) { var b = e.target.closest('button'); if (b) { q.value = q.value === b.dataset.c ? '' : b.dataset.c; draw(); if (q.value) show(); } };
    $('#lv').onclick = function (e) { var b = e.target.closest('button'); if (b) { L = L === b.dataset.l ? '' : b.dataset.l; draw(); if (L) show(); } };
    $('#rl').onclick = function (e) { var b = e.target.closest('button.r'); if (b) { var o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', o); b.nextElementSibling.hidden = !o; } };
    draw();
  };

  /* ---------- report cards ---------- */
  P.results = function () {
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('Report', 'cards') + '<p class="lead">Fourteen seasons. Tap a year for the comments and the class pictures. A red circle is a top ten finish.</p>' + report(99, 3) + '<p class="note after">Highlights from each season. National ranks are Perfect Game’s 18U list.</p><p class="after"><a class="go" href="photos.html">See the banners</a></p></div></section>');
    bindReport();
  };

  /* ---------- lessons ---------- */
  P.lessons = function () {
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('Private', 'lessons') + '<p class="lead">Set it up here and see the price. Rates are good through July 2027.</p>' +
      '<div class="calc"><div id="cw"><fieldset><legend>How long?</legend><div class="seg" data-k="len"><button data-v="30">30 minutes</button><button data-v="60">1 hour</button></div></fieldset><fieldset><legend>How many?</legend><div class="seg" data-k="qty"><button data-v="0">One lesson</button><button data-v="1">Four lessons</button></div></fieldset><fieldset><legend>Do you play for NBS?</legend><div class="seg" data-k="who"><button data-v="nbs">Yes</button><button data-v="other">Not yet</button></div></fieldset><div class="sumline"><b id="tot" aria-live="polite"></b><span id="per"></span></div><button class="btn wide" id="ask">Ask for a time</button></div>' +
      '<form class="f" id="lf" hidden><p class="full" id="what"></p><label>Player’s first name<input class="inp" name="p" required autocomplete="off"></label><label>Your phone or email<input class="inp" name="c" required autocomplete="off"></label><label class="full">Hitting, pitching, fielding? What days work?<textarea class="inp" name="w"></textarea></label><button class="btn full">Send it to Coach Nelson</button><button type="button" class="btn blue full" id="bk">Change the lesson</button></form></div>' +
      '<h2 class="h2 sub">All the rates</h2><table class="price"><thead><tr><th>Lesson</th><th>NBS players</th><th>Everyone else</th></tr></thead><tbody><tr><th>30 minutes</th><td>$40</td><td>$60</td></tr><tr><th>Four half hours</th><td>$150</td><td>$220</td></tr><tr><th>1 hour</th><td>$60</td><td>$100</td></tr><tr><th>Four full hours</th><td>$225</td><td>$350</td></tr></tbody></table><table class="price"><tbody><tr><th>Group lesson, 4 players, 1 hour</th><td>$140</td></tr><tr><th>Team practice, 2 hours</th><td>$350</td></tr></tbody></table></div></section>' +
      '<section class="field"><div class="in"><h2 class="h2">Off-season throwing program</h2><p>Ten sessions for $300, 5:30pm at Dominion Christian School.</p><p>This fall’s program is finished. It met October 19, 22, 26 and 28, then November 3, 5, 9, 12, 16 and 19.</p><p>For the next one, call Brian at <a href="tel:' + N.tel + '">' + N.phone + '</a>.</p></div></section>');
    var S = { len: '30', qty: '0', who: 'other' };
    function draw() {
      $$('.seg').forEach(function (g) { $$('button', g).forEach(function (b) { b.setAttribute('aria-pressed', S[g.dataset.k] === b.dataset.v); }); });
      var r = N.rates[S.len][S.who], four = S.qty === '1', t = r[+S.qty];
      $('#tot').textContent = '$' + t;
      $('#per').textContent = four ? 'You save $' + (r[0] * 4 - r[1]) + ' over four singles' : 'Four at once would be $' + r[1];
      $('#what').innerHTML = '<b>' + (four ? 'Four lessons' : 'One lesson') + ', ' + (S.len === '30' ? '30 minutes' : '1 hour') + (four ? ' each' : '') + ': $' + t + '</b>';
    }
    $$('.seg').forEach(function (g) { g.onclick = function (e) { var b = e.target.closest('button'); if (b) { S[g.dataset.k] = b.dataset.v; draw(); } }; }); draw();
    $('#ask').onclick = function () { $('#cw').hidden = true; $('#lf').hidden = false; $('#lf input').focus(); };
    $('#bk').onclick = function () { $('#cw').hidden = false; $('#lf').hidden = true; };
    $('#lf').onsubmit = function (e) {
      e.preventDefault(); var c = $('.calc'), w = $('#what').innerHTML;
      c.outerHTML = done('Thanks. Here is what you asked for.', w); $('.done').focus();
    };
  };

  /* ---------- faculty ---------- */
  P.coaches = function () {
    var bio = [['In school', 'Master’s in education, University of Wisconsin-Stevens Point. Bachelor’s in sociology with a coaching minor.'],
      ['As a player', 'Led the NCAA in doubles in 1998. Played in the College World Series with Stevens Point in 1997 and pro ball with the Ozark Mountain Ducks in 1999.'],
      ['College coach', 'Seven years as a head coach at UW-Stevens Point and Rockford, with 180 wins and 115 losses. Two NCAA tournaments, two conference coach of the year awards, and ten players who signed pro contracts.'],
      ['Pro coach', 'Hitting coach for the 2007 Northern League champion Gary RailCats, manager of the Windy City ThunderBolts in 2008, hitting coach for the Schaumburg Flyers in 2009.'],
      ['High school coach', 'Head coach at Dominion Christian since 2018. State champions in 2019, final four in 2025, and region coach of the year seven times.']];
    app.innerHTML = book('', 'Faculty', [['Head', 'Brian Nelson'], ['Youth', 'Chris Cumberland']], BRIAN) + ('<section class="pg first"><div class="in"><div class="solo"><h2 class="h2">Brian Nelson</h2><p><b>Owner, head instructor, 18U head coach</b></p><ul class="bio">' + bio.map(function (x) { return '<li><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('') + '</ul><a class="go" href="tel:' + N.tel + '">' + N.phone + '</a></div></div></section>' +
      '<section class="pg"><div class="in"><h2 class="h2">Coaches</h2><p>Three of them are on our own honor roll.</p><ul class="fac mg">' + N.staff.map(function (s) { return '<li><i>' + s.m + '</i><div><h3>' + s.n + '</h3><p class="ro">' + s.r + '</p>' + (s.b ? '<p>' + s.b + '</p>' : '') + (s.roll ? '<p class="gr">NBS class of ' + s.roll + '</p>' : '') + (s.tel ? '<p><a href="tel:' + s.tel.replace(/\D/g, '') + '">' + s.tel + '</a></p>' : '') + '</div></li>'; }).join('') + '</ul></div></section>' +
      '<section class="field"><div class="in"><h2 class="h2">Service hours</h2><p>NBS players helped teach the MOVE Sports Camp at Lost Mountain Baptist Church from 2016 to 2019, and worked six Red Cross blood drives there. In 2018 the school sent game pants, helmets, belts and socks to the Virgin Islands.</p></div></section>');
  };

  /* ---------- pictures, news, tryouts, office ---------- */
  P.photos = function () { app.innerHTML = frame('<section class="pg"><div class="in">' + H('Class', 'pictures') + '<p class="lead">Every one of them came with a trophy or a banner. Tap one to see it bigger.</p><div class="album">' + N.photos.map(function (p, i) { return print(p, i, i < 6); }).join('') + '</div></div></section>'); };
  P.news = function () {
    app.innerHTML = book('', 'News', [['Term', 'Fall 2026'], ['Next up', '15U, May 28']]) + ('<section class="pg"><div class="in newsy"><ul class="fac one">' + N.news.map(function (n) { return '<li><p class="ro">' + n.d + '</p><h2>' + n.h + '</h2><p>' + n.b + '</p><a class="go" href="' + n.l[0] + '"' + (/^http/.test(n.l[0]) ? ' target="_blank" rel="noopener"' : '') + '>' + n.l[1] + '</a></li>'; }).join('') + '</ul><aside>' + print(N.photos[4], 4, true) + '</aside></div></section>');
  };
  P.tryouts = function () {
    var pre = new URLSearchParams(location.search).get('team');
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('', 'Tryouts') + '<p class="lead">Ask about a spot. Tell us who he is and what age he plays.</p><div id="tf"><form class="f"><fieldset class="full"><legend>Which team?</legend><div class="chips" id="tm">' + N.teams.slice().reverse().map(function (t) { return '<button type="button" data-v="' + t.id + '" aria-pressed="' + (t.id === pre) + '">' + t.name + '</button>'; }).join('') + '</div></fieldset><label>Player’s name<input class="inp" name="n" required autocomplete="off"></label><label>Graduation year<select class="inp" name="g" required><option value="">Pick one</option>' + [2027, 2028, 2029, 2030, 2031, 2032, 2033].map(function (y) { return '<option>' + y + '</option>'; }).join('') + '</select></label><fieldset class="full"><legend>Positions</legend><div class="chips" id="ps">' + ['Pitcher', 'Catcher', 'Infield', 'Outfield'].map(function (p) { return '<button type="button" aria-pressed="false">' + p + '</button>'; }).join('') + '</div></fieldset><label>Parent’s phone<input class="inp" name="ph" type="tel" required autocomplete="off"></label><label>Parent’s email<input class="inp" name="em" type="email" autocomplete="off"></label><button class="btn full">Send it in</button></form></div></div></section>' +
      '<section class="field"><div class="in"><h2 class="h2">Early February: the Academy team</h2><p>For 9th to 11th graders. Games are at LakePoint and practices are at Dominion Christian, from early February to the beginning of April. Last season’s tryout was free.</p><p>Chris Cumberland runs it: <a href="tel:6788528678">(678) 852-8678</a></p></div></section>' +
      '<section class="pg first"><div class="in"><h2 class="h2">How last summer’s tryouts ran</h2><p>$50 to try out, at Dominion Christian. These are the 2026 dates, so you know about when to look for the 2027 ones.</p><ul class="names when">' + N.tryouts.map(function (t) { return '<li><span>' + t[0] + '</span><span><b>' + t[1] + '</b>' + (t[2] ? '<small>' + t[2] + '</small>' : '') + '</span></li>'; }).join('') + '</ul></div></section>');
    var T = team(pre) ? pre : '';
    $('#tm').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; T = b.dataset.v; $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); };
    $('#ps').onclick = function (e) { var b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); };
    $('#tf form').onsubmit = function (e) {
      e.preventDefault(); var f = $('#tf'), t = team(T);
      f.innerHTML = t ? done('Thanks. Here is who coaches ' + (t.id === 'academy' ? 'the Academy team' : t.name) + '.', '<b>' + t.coach + '</b>, with ' + t.asst + '.') : done('Thanks.', 'We will match him with the right age group.');
      f.firstChild.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' });
    };
  };
  P.contact = function () {
    var a = N.school, map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a.name + ' ' + a.street + ' ' + a.town);
    app.innerHTML = frame('<section class="pg"><div class="in">' + H('The', 'office') + '<ul class="tt"><li><a class="r" href="tel:' + N.tel + '"><i class="long">Brian</i><span><b>' + N.phone + '</b><small>Brian Nelson. 15U to 18U, lessons, college recruiting and pro scouting.</small></span>' + arrow + '</a></li><li><a class="r" href="tel:6788528678"><i class="long">Chris</i><span><b>(678) 852-8678</b><small>Chris Cumberland. 13U, 14U and the Academy team.</small></span>' + arrow + '</a></li><li><a class="r" href="' + mail('Nelson Baseball School') + '"><i class="long">Email</i><span><b class="em">' + N.email.replace('@', '<wbr>@') + '</b><small>Goes to Brian.</small></span>' + arrow + '</a></li></ul></div></section>' +
      '<section class="field"><div class="in"><h2 class="h2">Where we practice</h2><address class="adr">' + a.name + '<br>' + a.street + '<br>' + a.town + '</address><p>Please do not mail anything to this address. Email Brian instead.</p><a class="btn" href="' + map + '" target="_blank" rel="noopener">Get directions</a></div></section>');
  };

  /* ---------- draw the page, then wire up the menu and the pictures ---------- */
  P[page]();
  app.insertAdjacentHTML('beforebegin', '<button class="tabbtn" aria-haspopup="dialog">Menu</button><nav class="tabs" aria-label="Pages">' + (page === 'home' ? '' : '<a class="cv" href="index.html">Cover</a>') + NAV.map(function (n) { return '<a href="' + n[0] + '.html"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>');
  app.insertAdjacentHTML('afterend', '<footer><div class="bk"><img src="img/logo.webp" width="503" height="500" alt=""><p><b>Nelson Baseball School</b><br>Marietta, Georgia. <a href="tel:' + N.tel + '">' + N.phone + '</a><br><a href="https://x.com/nbsbaseball" target="_blank" rel="noopener">X</a> and <a href="https://www.instagram.com/nelsonbaseballschool/" target="_blank" rel="noopener">Instagram</a></p><p class="sm">Sample site built for Nelson Baseball School by Main Line Web Design. Not the club’s official site.</p></div></footer>');
  $('.tabbtn').onclick = function () {
    var m = document.createElement('div'); m.className = 'menu'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Menu');
    m.innerHTML = '<div class="mh"><img src="img/logo.webp" width="503" height="500" alt=""><button class="x">Close</button></div>' + [['index', 'Cover']].concat(NAV).map(function (n) { var c = n[0] === cur || (n[0] === 'index' && page === 'home'); return '<a href="' + n[0] + '.html"' + (c ? ' aria-current="page"' : '') + '><i>' + (c ? tick : '') + '</i><span>' + n[1] + '</span></a>'; }).join('');
    B.appendChild(m); B.style.overflow = 'hidden'; $('.x', m).focus();
    function key(e) { if (e.key === 'Escape') close(); }
    function close() { m.remove(); B.style.overflow = ''; document.removeEventListener('keydown', key); $('.tabbtn').focus(); }
    $('.x', m).onclick = close; document.addEventListener('keydown', key);
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-photo]'); if (!b) return;
    var i = +b.dataset.photo, d = document.createElement('dialog'); d.className = 'lb'; d.setAttribute('aria-label', 'Picture');
    d.innerHTML = '<div class="wrap"><div class="bar"><span><button data-s="-1">Back</button><button data-s="1">Next</button></span><button data-x>Close</button></div><img alt=""><p></p></div>';
    function show() { var p = N.photos[i]; $('img', d).src = 'img/photos/' + p.f + '.webp'; $('img', d).alt = p.t; $('p', d).innerHTML = '<b>' + p.t + '</b>' + (p.s ? '<br>' + p.s : ''); }
    show(); B.appendChild(d); d.showModal(); B.style.overflow = 'hidden';
    d.onclick = function (ev) { var s = ev.target.closest('[data-s]'); if (s) { i = (i + +s.dataset.s + N.photos.length) % N.photos.length; show(); } else if (ev.target.closest('[data-x]') || ev.target.className === 'wrap') { d.close(); done(); } };
    function done() { d.remove(); B.style.overflow = ''; b.focus({ preventScroll: true }); }
    d.onclose = done;
  });
})();

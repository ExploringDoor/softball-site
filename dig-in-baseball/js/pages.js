// What the inner pages show. Each page names itself in <body data-page="...">. Everything comes from data.js.
window.DIGPAGE = function (H) {
  var D = H.D, $ = H.$, page = document.body.dataset.page, ask = new URLSearchParams(location.search);
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var nb = function (s) { return s.replace(/((?:January|February|March|April|May|June|July|August|September|October|November|December)) (\d)/g, '$1\u00a0$2').replace(/ PM/g, '\u00a0PM'); };
  var plate = '<svg class="plate" viewBox="0 0 72 74" aria-hidden="true"><path class="key" d="M2,2H70V42L36,72L2,42Z"/><path class="o" d="M7,7H65V39.6L36,65.5L7,39.6Z"/><path class="tickm" d="M20,29L32,41L53,17"/><text class="pk" x="36" y="35" text-anchor="middle">Pick</text></svg>';
  var drop = function (el, off) { scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY - (off || 12))); };

  // ------------------------------------------------ tryouts
  if (page === 'tryouts') {
    var form = $('#ask'), askb = $('#askb'), askh = $('#askh'), want = '';
    var name = function () {
      var a = form.querySelector('[name=age]:checked'), t = want || (a ? a.value : '');
      askb.textContent = t ? 'Ask about ' + t : 'Ask about a spot'; askh.textContent = want ? 'Tell us about your ' + (want === '12U' ? '12U player' : '16U player') + '.' : 'Tell us about him.';
    };
    var fill = function (a, pos, w) {
      want = w || ''; all('[name=age]', form).forEach(function (r) { r.checked = r.value === a; });
      if (pos) all('[name=pos]', form).forEach(function (r) { r.checked = pos.indexOf(r.value) >= 0; }); name();
    };
    all('.wants button').forEach(function (b) { b.addEventListener('click', function () {
      all('.wants button').forEach(function (o) { o.classList.toggle('on', o === b); });
      fill(b.dataset.age, (b.dataset.pos || '').split(','), b.dataset.want); drop(form.parentNode, 20);
    }); });
    form.addEventListener('change', function (e) { if (e.target.name === 'age') want = ''; name(); });
    var w = ask.get('want'), b = w && $('.wants [data-want="' + w.replace(/[^\w ]/g, '') + '"]');
    if (b) { b.classList.add('on'); fill(b.dataset.age, (b.dataset.pos || '').split(','), b.dataset.want); }
    else if (/^\d+U$/.test(ask.get('age') || '')) fill(ask.get('age'), null);
    H.sample(form, 'Good. That is all it takes.<small>This is a sample site, so nothing was sent. On the real one it goes to Danielle Nash.</small>');
  }

  // ------------------------------------------------ clinics and showcases
  if (page === 'clinics') {
    var P = D.programs, on = {}, opt = {}, progs = $('#progs'), old = $('#old'), money = function (n) { return '$' + n.toLocaleString('en-US'); };
    var soil = { catching: '--clay', hitting: '--brown', 'pitch-young': '--orange', 'pitch-old': '--infield-d', armcare: '--brown-d', college: '--blue', middle: '--sand' };
    var dark = { 'pitch-young': 1, middle: 1 };
    var who = {}; D.commits.forEach(function (c) { c.players.forEach(function (p) { p[1].split(' and ').forEach(function (s) { (who[s] = who[s] || []).push(p[0] + ', ' + c.year); }); }); });
    var extra = {
      college: function () {
        var n = 0, ours = 0, body = D.jan16.map(function (g) {
          return '<h4>' + g[0] + '</h4><p class="bigrun">' + g[1].map(function (s) {
            n++; var k = s.split('|'), w = k[1] && who[k[1]]; if (w) ours++;
            return w ? '<button type="button" aria-expanded="false">' + k[0] + '</button><i hidden> ' + w.join('. ') + '.</i>' : '<span>' + k[0] + '</span>';
          }).join(' ') + '</p>';
        }).join('');
        return '<div class="rows after"><h3>' + n + ' colleges are on the list for that afternoon.</h3><p>The orange ones already have a commitment from one of ours. Tap one to see who.</p>' + body +
          '</div><img class="wideshot ragged" loading="lazy" src="img/winter-showcase-2026.webp" width="1278" height="908" alt="A pitcher at the 2026 winter showcase with a wall of college coaches filming behind the net">' +
          '<div class="rows after"><p class="cap">Last winter: 48 players, 26 college coaches behind the net.</p><p>“I will always make time for any event run by Dig In baseball.”<br>Cal Berman, recruiting coordinator, Washington College</p></div>';
      },
      middle: function () { return '<div class="rows after"><h3>Watching that day.</h3><p class="bigrun small"><span>' + D.feb6.join('</span> <span>') + '</span></p><p>And more to be named.</p></div>'; }
    };
    progs.innerHTML = P.map(function (p) {
      return '<section class="layer prog' + (p.showcase ? ' show' : '') + '" id="' + p.id + '" data-id="' + p.id + '" data-stop="' + (p.bill || p.what) + '" style="--g:var(' + soil[p.id] + ')' + (dark[p.id] ? ';--c:var(--ink)' : '') + '">' +
        '<button type="button" class="tick" aria-pressed="false"><strong class="d">' + p.day.replace(' ', ' <br>') + '</strong>' + plate +
        '<span class="t">' + p.what + '</span>' + (p.with ? '<span class="with">With ' + p.with + '</span>' : '') +
        '<span class="det"><b>' + p.ages + '</b><span>' + nb(p.dates) + '</span><span>' + nb(p.time) + (p.place ? '</span><span>' + p.place : '') + '</span></span>' +
        '<span class="pr">' + (p.price ? money(p.price) + ' <small>' + p.len + '</small>' : p.options ? (p.id === 'middle' ? '$200' : '$150 to $275') : '<small class="ask">' + p.priceWords + '</small>') + '</span></button>' +
        '<div class="rows more"><p>' + p.work + '</p>' + (p.bring ? '<p><b>Bring:</b> ' + p.bring + '</p>' : '') + (p.ask ? '<p>' + p.ask + '</p>' : '') +
        (p.options ? '<div class="opts" role="group" aria-label="Which price">' + p.options.map(function (o, i) { return '<button type="button" data-o="' + i + '" aria-pressed="false"><b>' + money(o[1]) + '</b><span>' + o[0] + '</span></button>'; }).join('') + '</div>' : '') + '<p class="note" hidden></p></div>' + (extra[p.id] ? extra[p.id]() : '') + '</section>';
    }).join('');

    var bar = document.createElement('div'); bar.className = 'bar'; bar.hidden = true;
    bar.innerHTML = '<p><b id="tot"></b><span id="cnt"></span></p><a class="plate-btn" href="#signup">Sign up</a>'; document.body.appendChild(bar);
    var warn = $('#warn');
    var age = function () { return +old.value > 6 ? +old.value : 0; };
    var fits = function (p) { return !age() || (age() >= p.min && age() <= p.max); };
    var paint = function () {
      var a = age(), n = 0, sum = 0, picks = [], late = false;
      P.forEach(function (p) {
        var el = document.getElementById(p.id), ok = fits(p); if (ok) n++;
        el.classList.toggle('no', !ok); el.classList.toggle('on', !!on[p.id]); el.querySelector('.tick').setAttribute('aria-pressed', !!on[p.id]);
        all('.opts button', el).forEach(function (b) { b.setAttribute('aria-pressed', !!on[p.id] && +b.dataset.o === (opt[p.id] || 0)); });
        var note = el.querySelector('.note'); note.hidden = !(on[p.id] && !ok); if (!note.hidden) note.textContent = 'He is ' + a + '. This one is for ' + p.ages.charAt(0).toLowerCase() + p.ages.slice(1) + '. Ask us first.';
        if (on[p.id]) { var c = p.options ? p.options[opt[p.id] || 0][1] : p.price || 0; sum += c; if (!c) late = true; picks.push([(p.bill || p.what) + (p.options && p.id === 'college' ? ', ' + p.options[opt[p.id] || 0][0].toLowerCase() : ''), c]); }
      });
      $('#oldout').textContent = a ? (a === 18 ? '18' : a) : 'Any age';
      $('#fits').textContent = a ? (n === 1 ? 'One of these fits him.' : n + ' of these fit him.') + ' The others are pushed flat.' : 'Slide the plate and the ones that do not fit him get pushed flat.';
      old.setAttribute('aria-valuetext', a ? a + ' years old' : 'Any age');
      var k = picks.length; bar.hidden = !k || !document.getElementById('signform'); document.body.classList.toggle('picking', !bar.hidden);
      $('#tot').textContent = sum ? money(sum) : 'Ask'; $('#cnt').textContent = (k === 1 ? '1 picked' : k + ' picked') + (late && sum ? ', plus Arm Care' : '');
      if (!$('#signform')) return;
      $('#picked').innerHTML = k ? '<ul class="bill">' + picks.map(function (x) { return '<li><span>' + x[0] + '</span><b>' + (x[1] ? money(x[1]) : 'ask') + '</b></li>'; }).join('') + '<li class="all"><span>All together</span><b>' + (sum ? money(sum) : 'ask') + '</b></li></ul>' : '<p>Nothing picked yet. <a href="#progs">Go back up and tick one.</a></p>';
      $('#signb').textContent = k ? 'Sign up' + (sum ? ', ' + money(sum) : '') : 'Sign up'; $('#gradbox').hidden = !on.college; if (k) warn.textContent = '';
      var ai = $('[name=agein]'); if (!ai.dataset.own) ai.value = a || '';
    };
    var flip = H.once(function (e) {
      var t = e.target.closest('.tick'), o = e.target.closest('.opts button'), s = e.target.closest('.bigrun button'), id = e.target.closest('.prog'); if (!id) return; id = id.dataset.id;
      if (t) { on[id] = !on[id]; t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); paint(); }
      if (o) { opt[id] = +o.dataset.o; on[id] = true; paint(); }
      if (s) { var up = s.getAttribute('aria-expanded') !== 'true'; s.setAttribute('aria-expanded', up); s.nextElementSibling.hidden = !up; }
    });
    progs.addEventListener('click', flip); old.addEventListener('input', paint);
    $('[name=agein]').addEventListener('input', function () { if (this.value) this.dataset.own = 1; else delete this.dataset.own; });
    $('#signform').addEventListener('submit', function (e) { if (!Object.keys(on).some(function (k) { return on[k]; })) { e.preventDefault(); e.stopImmediatePropagation(); warn.textContent = 'Tick at least one thing up there first.'; } });
    H.sample($('#signform'), function () { setTimeout(paint, 0); return 'Got him.<small>This is a sample site, so nothing was sent and nobody was charged.</small>'; });
    $('#yearlist').innerHTML = D.year.map(function (y) { return '<li><strong class="d">' + y[0].replace(' ', ' <br>') + '</strong><b>' + y[1] + '</b><span>' + y[2] + '</span></li>'; }).join('');
    paint();
    // the bar steps aside while the form itself is on the screen
    var aside = function () { var b = $('#signup').getBoundingClientRect(); bar.classList.toggle('aside', b.top < innerHeight - 140 && b.bottom > 120); };
    addEventListener('scroll', aside, { passive: true }); aside();
  }

  // ------------------------------------------------ rosters
  var part = function (pos) { return /P$/.test(pos) ? 0 : pos === 'C' ? 1 : pos === 'OF' ? 3 : 2; }, parts = [['P', 'Pitchers'], ['C', 'Catchers'], ['IF', 'Infield'], ['OF', 'Outfield']];
  var hand = function (bt) { var w = { R: 'right', L: 'left', S: 'both ways' }, b = bt.split('/'); return b[0] === 'S' ? 'Bats both ways, throws ' + w[b[1]] : 'Bats ' + w[b[0]] + ', throws ' + w[b[1]]; };
  if (page === 'team' && $('#core')) {
    var id = H.here.replace('team-', '').replace('.html', ''), T = D.teams[id], was = id === '17u' ? D.last.filter(function (l) { return l.name === '16U'; })[0].players.map(function (p) { return p[0]; }) : [], ground = [['--brown'], ['--sand', '--ink'], ['--clay'], ['--brown-d']];
    $('#core').innerHTML = parts.map(function (x, i) {
      var L = T.players.filter(function (p) { return part(p[1]) === i; }); if (!L.length) return '';
      return '<section class="layer core" data-stop="' + x[1] + '" style="--g:var(' + ground[i][0] + ')' + (ground[i][1] ? ';--c:var(' + ground[i][1] + ')' : '') + '"><strong class="d">' + x[0] + '</strong><div class="rows"><h2>' + x[1] + '</h2><ul>' + L.map(function (p) {
        var where = [p[4], p[5]].filter(Boolean).join(', ');
        return '<li' + (was.indexOf(p[0]) >= 0 ? ' class="was"' : '') + '><b>' + p[0] + '</b><span>' + (i === 0 ? (p[1] === 'LHP' ? 'Lefty' : 'Righty') : (i === 1 ? '' : p[1] + '. ') + hand(p[2])) + '. <i class="nb">Class of ' + p[3] + '.</i></span>' + (where ? '<span>' + where + '</span>' : '') + (p[6] ? '<em>Committed: ' + p[6] + '</em>' : '') + '</li>';
      }).join('') + '</ul></div></section>';
    }).join('');
  }
  if (page === 'teams') {
    $('#last').innerHTML = D.last.map(function (t, i) {
      return '<div class="fold"><button type="button" aria-expanded="false" aria-controls="l' + i + '"><b>' + t.name + '</b><span>' + (t.coach ? 'Head coach ' + t.coach : t.note || t.players.length + ' players') + '</span></button><div id="l' + i + '" class="rows" hidden>' + (t.coach && t.note ? '<p>' + t.note + '</p>' : '') + '<ul>' +
        t.players.map(function (p) { return '<li>' + p[0] + ' <small>' + p[1] + '</small></li>'; }).join('') + '</ul></div></div>';
    }).join('');
    document.addEventListener('click', H.once(function (e) {
      var b = e.target.closest('.thin > button, .fold > button'); if (!b) return;
      var up = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', up); b.nextElementSibling.hidden = !up;
    }));
  }

  // ------------------------------------------------ college list
  if (page === 'colleges') {
    var q = $('#q'), by = 'year', list = $('#clist'), found = $('#found');
    var colors = [['--orange', '--ink'], ['--brown'], ['--blue'], ['--clay'], ['--sand', '--ink'], ['--brown-d'], ['--blue'], ['--infield-d'], ['--orange', '--ink'], ['--brown'], ['--clay-d']];
    var g = function (i) { var s = colors[i % colors.length]; return '--g:var(' + s[0] + ')' + (s[1] ? ';--c:var(' + s[1] + ')' : ''); };
    var div = { D1: 'Division 1', D2: 'Division 2', D3: 'Division 3', Juco: 'Junior college' }, flat = [];
    D.commits.forEach(function (c) { c.players.forEach(function (p) { flat.push({ y: c.year, n: p[0], s: p[1], d: p[2].split(' ').map(function (x) { return div[x]; }).join(' and '), pos: p[3], t: (p[0] + ' ' + p[1] + ' ' + p[2] + ' ' + p[2].split(' ').map(function (x) { return div[x]; }).join(' ') + ' ' + c.year).toLowerCase().replace(/[’']/g, '') }); }); });
    var draw = function () {
      var w = q.value.trim().toLowerCase().replace(/[’']/g, ''), hit = flat.filter(function (p) { return !w || w.split(/\s+/).every(function (x) { return p.t.indexOf(x) >= 0; }); });
      found.textContent = !w ? '127 players.' : hit.length === 0 ? 'Nobody on the list for “' + q.value.trim() + '”. Try part of the name.' : hit.length === 1 ? 'One player.' : hit.length + ' players.';
      if (by === 'year') list.innerHTML = D.commits.map(function (c, i) {
        var L = hit.filter(function (p) { return p.y === c.year; }); if (!L.length) return '';
        return '<section class="layer cls" data-stop="Class of ' + c.year + '" style="' + g(i) + '"><div class="yr"><h3>' + c.year + '</h3><div class="rows"><p class="n">' + (w ? L.length + ' of ' : '') + c.players.length + ' players</p><ul>' + L.map(function (p) { return '<li><b>' + p.n + '</b><span>' + p.s + '</span><small>' + p.pos + ', ' + p.d + '</small></li>'; }).join('') + '</ul></div></div></section>';
      }).join('');
      else {
        var S = {}; hit.forEach(function (p) { p.s.split(' and ').forEach(function (s) { (S[s] = S[s] || []).push(p); }); });
        if (w) Object.keys(S).forEach(function (s) { var m = S[s].filter(function (p) { return (p.n + ' ' + s + ' ' + p.d + ' ' + p.y).toLowerCase().replace(/[’']/g, '').indexOf(w) >= 0; }); if (!m.length) delete S[s]; });
        var N = {}; Object.keys(S).forEach(function (s) { (N[S[s].length] = N[S[s].length] || []).push(s); });
        list.innerHTML = Object.keys(N).sort(function (a, b) { return b - a; }).map(function (n, i) {
          return '<section class="layer schools n' + Math.min(n, 4) + '" data-stop="' + n + ' from one school" style="' + g(i) + '"><strong class="d">' + n + '</strong><div class="rows"><ul>' + N[n].sort().map(function (s) { return '<li><b>' + s + '</b><span>' + S[s].map(function (p) { return p.n + ' ' + p.y; }).join(', ') + '</span></li>'; }).join('') + '</ul></div></section>';
        }).join('');
      }
      if (H.set) H.set(); // the plate may have a new bottom
    };
    $('#tries').innerHTML = ['Maryland', 'Harvard', 'Division 1', 'Junior college'].map(function (t) { return '<button type="button">' + t + '</button>'; }).join('');
    $('#tries').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; q.value = b.textContent; draw(); });
    all('.switch button').forEach(function (b) { b.addEventListener('click', function () { by = b.dataset.by; all('.switch button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); draw(); }); });
    q.addEventListener('input', draw); draw();
  }

  // ------------------------------------------------ players for college coaches
  if (page === 'players') {
    var L = []; [['17u', '17U'], ['16u-national', '16U National'], ['15u', '15U']].forEach(function (t) {
      D.teams[t[0]].players.forEach(function (p) { if (/ \w\.$/.test(p[0])) return; L.push({ p: p, team: t[1], href: 'team-' + t[0] + '.html' }); }); // the one who is also 14U stays off this page
    });
    var F = { y: '', k: '' }, ys = L.map(function (x) { return x.p[3]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
    var sw = function (k, label, vals) { return '<div class="switch" role="group" aria-label="' + label + '" data-k="' + k + '">' + vals.map(function (v) { return '<button type="button" data-v="' + v[0] + '" aria-pressed="' + (v[0] === '') + '">' + v[1] + '</button>'; }).join('') + '</div>'; };
    $('#pfilters').innerHTML = sw('y', 'Class', [['', 'Every class']].concat(ys.map(function (y) { return [y, y]; }))) + sw('k', 'Position', [['', 'Any spot']].concat(parts.map(function (x, i) { return [i, x[1]]; })));
    var show = function () {
      var R = L.filter(function (x) { return (F.y === '' || x.p[3] === +F.y) && (F.k === '' || part(x.p[1]) === +F.k); }).sort(function (a, b) { return a.p[3] - b.p[3] || part(a.p[1]) - part(b.p[1]); });
      $('#pcount').textContent = R.length === 1 ? 'One player.' : R.length ? R.length + ' players.' : 'Nobody there right now.';
      var y = 0; $('#plist').innerHTML = R.map(function (x) {
        var p = x.p, h = p[3] !== y ? '<li class="cy" data-stop="Class of ' + p[3] + '"><h2>' + p[3] + '</h2></li>' : ''; y = p[3];
        return h + '<li><strong class="d">' + p[1] + '</strong><b>' + p[0] + '</b><span>' + p[2] + ', ' + x.team + '</span><span>' + [p[4], p[5]].filter(Boolean).join(', ') + '</span>' + (p[6] ? '<em>Committed: ' + p[6] + '</em>' : '') + '</li>';
      }).join('');
      if (H.set) H.set();
    };
    $('#pfilters').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var s = b.parentNode; F[s.dataset.k] = b.dataset.v; all('button', s).forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); show(); });
    show();
  }

  // ------------------------------------------------ schedule: one day is a few pixels of ground
  if (page === 'schedule') {
    var day = function (m, d) { return Math.round((Date.UTC(2027, m - 1, d) - Date.UTC(2027, 0, 1)) / 864e5); }, M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August'], last = 0, seen = 0, box = $('#sched');
    var kinds = ['Clinics', 'Showcases', '12U', '15U', '16U', '17U'];
    box.innerHTML = '<div class="rows form"><div class="switch" role="group" aria-label="Show"><button type="button" data-v="" aria-pressed="true">All of it</button>' + kinds.map(function (k) { return '<button type="button" data-v="' + k + '" aria-pressed="false">' + k + '</button>'; }).join('') + '</div></div><ol></ol>';
    var ol = box.querySelector('ol'), pick = function (v) {
      last = 0; seen = 0; ol.innerHTML = D.schedule.filter(function (s) { return !v || s[5].split(' ').indexOf(v) >= 0; }).map(function (s) {
        var n = day(s[0], s[1]), gap = n - last, m = s[0] !== seen ? M[s[0] - 1] : ''; last = n; seen = s[0];
        return '<li' + (m ? ' data-stop="' + m + '"' : '') + ' style="--days:' + gap + '"' + (gap > 25 ? ' class="far" data-gap="' + gap + ' days"' : '') + '>' + (m ? '<strong class="d">' + m.slice(0, 3) + '</strong>' : '') + '<a href="' + s[6] + '"><i>' + s[2] + '</i><b>' + s[3] + '</b><span>' + s[4] + '</span></a></li>';
      }).join('');
      if (H.set) H.set();
    };
    box.querySelector('.switch').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; all('.switch button', box).forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); pick(b.dataset.v); });
    pick('');
  }

  // ------------------------------------------------ titles
  if (page === 'titles') {
    var yr = 0; $('#wall').innerHTML = '<ul>' + D.pg.map(function (t, i) {
      var y = t[0] !== yr ? '<strong class="d">' + t[0] + '</strong>' : ''; yr = t[0];
      return '<li class="bn' + (i % 4) + '">' + y + '<div class="banner"><i>Perfect Game</i><b>' + t[2] + '</b><em>Champions</em><span>' + t[1] + ', ' + t[0] + '</span></div></li>';
    }).join('') + '</ul><p class="rows">Six more are older than these.</p>';
    $('#won').innerHTML = D.won.map(function (w) {
      var more = '<p>' + w.who + '</p>';
      if (w.pair) return '<section class="layer find wide pair" data-stop="' + w.what + '" style="--g:var(' + w.g + ')"><div class="two2">' + w.pair.map(function (p) { return '<img loading="lazy" src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + p[3] + '">'; }).join('') + '</div><div class="rows"><p class="cap">' + w.what + ', ' + w.when + '.</p>' + more + '</div></section>';
      return w.img ? H.find({ img: w.img, w: w.w, h: w.h, g: w.g, c: w.c, alt: w.alt, words: w.what + ', ' + w.when + '.', more: more }) :
        '<section class="layer nopic" data-stop="' + w.what + '" style="--g:var(' + w.g + ')"><div class="rows"><p class="cap">' + w.what + ', ' + w.when + '.</p>' + more + '</div></section>';
    }).join('');
  }

  // ------------------------------------------------ photos, and the one big picture
  if (page === 'photos') {
    var F2 = [], at = 0, from, shutAt = 0;
    $('#pics').innerHTML = D.photos.map(function (G) {
      return '<section class="layer pics" data-stop="' + G[0] + '" style="--g:var(' + G[2] + ')' + (G[3] ? ';--c:var(' + G[3] + ')' : '') + '"><div class="rows"><h2>' + G[0] + '</h2>' + (G[1] ? '<p>' + G[1] + '</p>' : '') + '</div>' + G[4].map(function (p, i) {
        var n = F2.push(p) - 1;
        return '<figure class="' + (p[6] || (p[1] > p[2] * 1.2 ? 'land' : 'sq')) + '"' + (i ? ' data-stop="' + esc(p[4]) + '"' : '') + '><button type="button" data-i="' + n + '" aria-label="Enlarge: ' + esc(p[4]) + '"><img loading="' + (n < 2 ? 'eager' : 'lazy') + '" src="img/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(p[5]) + '"></button><figcaption>' + p[4] + (p[3] ? ' <small>' + p[3] + '</small>' : '') + '</figcaption></figure>';
      }).join('') + '</section>';
    }).join('');
    var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo');
    lb.innerHTML = '<div class="pic"><img alt=""></div><p></p><div class="lbn"><button type="button" class="bk">Previous</button><button type="button" class="nx">Next</button><button type="button" class="cl">Close</button></div>'; document.body.appendChild(lb);
    var put = function (i) { at = (i + F2.length) % F2.length; var p = F2[at], im = lb.querySelector('img'); im.src = 'img/' + p[0]; im.width = p[1]; im.height = p[2]; im.alt = p[5]; lb.querySelector('p').textContent = p[4] + (p[3] ? ' ' + p[3] + '.' : ''); };
    // the phone's own back button closes the picture, it does not leave the page
    var hide = function () { if (lb.hidden) return; lb.hidden = true; shutAt = Date.now(); document.documentElement.style.overflow = ''; if (from) from.focus({ preventScroll: true }); };
    var shut = function () { if (lb.hidden) return; hide(); if (history.state && history.state.photo) history.back(); };
    addEventListener('popstate', hide);
    $('#pics').addEventListener('click', function (e) {
      var b = e.target.closest('figure button'); if (!b || Date.now() - shutAt < 450) return; from = b; put(+b.dataset.i); lb.hidden = false; document.documentElement.style.overflow = 'hidden';
      history.pushState({ photo: 1 }, ''); lb.querySelector('.cl').focus({ preventScroll: true });
    });
    lb.addEventListener('click', function (e) { if (e.target.closest('.nx')) put(at + 1); else if (e.target.closest('.bk')) put(at - 1); else if (e.target.closest('.cl') || !e.target.closest('p,img,.lbn')) shut(); });
    addEventListener('keydown', function (e) {
      if (lb.hidden) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight') put(at + 1); if (e.key === 'ArrowLeft') put(at - 1);
      if (e.key === 'Tab') { var f = all('button', lb), k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    });
  }

  // ------------------------------------------------ building: what a month costs
  if (page === 'building') {
    var says = { 1: 'Four drop ins in a month would cost you more than that.', 2: 'That is $25 less than two memberships.', 0: 'A member has to be there with him.' };
    all('#member .switch button').forEach(function (b) { b.addEventListener('click', function () { all('#member .switch button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); $('#msum').textContent = says[b.dataset.m]; $('#member h2').textContent = ['$20 a visit.', '$75 a month.', '$125 a month.'][b.dataset.m]; }); });
    $('#msum').textContent = says[1];
  }
  if (page === 'contact') {
    if (ask.get('about') === 'membership') $('#write textarea').value = 'A membership for the building.';
    H.sample($('#write'), 'Thanks for writing.<small>This is a sample site, so nothing was sent. The phone number is real.</small>');
  }
};

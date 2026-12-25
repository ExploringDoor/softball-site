(function () {
  'use strict';
  var D = window.WBA, R = window.WBA_ROSTERS, page = document.body.dataset.page, main = document.getElementById('main');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { return '$' + (Math.round(n * 100) % 100 ? n.toFixed(2) : Math.round(n).toLocaleString('en-US')); };
  var img = function (n, alt, cls, pos, eager, sizes) {
    var d = D.dim[n] || [];
    return '<img src="img/' + n + '.webp"' + (d.length === 2 ? ' srcset="img/' + n + '-s.webp 640w, img/' + n + '.webp ' + d[0] + 'w" sizes="' + (sizes || '(min-width: 900px) 560px, 94vw') + '"' : '') + (d[0] ? ' width="' + d[0] + '" height="' + d[1] + '"' : '') +
      ' alt="' + esc(alt || '') + '"' + (cls ? ' class="' + cls + '"' : '') + (pos ? ' style="object-position:' + pos + '"' : '') + (eager ? '' : ' loading="lazy"') + '>';
  };
  var tel = 'tel:+1' + D.phone.replace(/\D/g, ''), mail = 'mailto:' + D.email;
  var initials = function (n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); };
  var last = function (n) { return n.split(' ').slice(1).join(' '); };
  var face = function (k) {
    var c = D.coaches[k];
    return c.img ? '<span class="face">' + img('coaches/' + c.img, c.name, '', '', true) + '</span>' : '<span class="face face-i" role="img" aria-label="' + c.name + '">' + initials(c.name) + '</span>';
  };
  var sign = function (href, label, cls) { return '<a class="sign ' + (cls || '') + '" href="' + href + '"><span>' + label + '</span></a>'; };
  /* one point of the compass in the club logo */
  var spike = '<svg class="spike" viewBox="0 0 16 40" aria-hidden="true"><path class="s1" d="M8 0 0 40h8z"/><path class="s2" d="M8 0l8 40H8z"/></svg>';
  var pts = function (a) { return '<ul class="pts">' + a.map(function (x) { return '<li>' + spike + '<span>' + x + '</span></li>'; }).join('') + '</ul>'; };
  var split = function (pic, txt, cls) { return '<div class="wrap split ' + (cls || '') + '"><div>' + pic + '</div><div>' + txt + '</div></div>'; };
  var sec = function (inner, cls, id) { return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '>' + inner + '</section>'; };

  /* ---------- the dial: the club compass with a bezel cut into n parts ---------- */
  function pt(r, a) { a = (a - 90) * Math.PI / 180; return [(200 + r * Math.cos(a)).toFixed(2), (200 + r * Math.sin(a)).toFixed(2)]; }
  function arc(r, a, b, sw) { return 'M' + pt(r, a) + 'A' + r + ' ' + r + ' 0 0 ' + (sw ? 1 : 0) + ' ' + pt(r, b); }
  function wedge(r1, r2, a, b) { return 'M' + pt(r2, a) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + pt(r2, b) + 'L' + pt(r1, b) + 'A' + r1 + ' ' + r1 + ' 0 0 0 ' + pt(r1, a) + 'Z'; }
  function ticks(r0, r1, r2, every) { var t = ''; for (var i = 0; i < 72; i++) t += 'M' + pt(r0, i * 5) + 'L' + pt(i % every ? r1 : r2, i * 5); return '<path class="ticks" d="' + t + '"/>'; }
  function dial(o) {
    var n = o.items.length, st = 360 / n, r1 = 134, r2 = 186, rm = 160, fs = o.fs || 20, h = '';
    o.items.forEach(function (it, k) {
      var c = k * st, a = c - st / 2, b = c + st / 2, low = c > 91 && c < 269;
      h += '<g class="seg" role="tab" tabindex="0" aria-selected="false" aria-label="' + it + '"><path class="seg-p" d="' + wedge(r1, r2, a + 0.55, b - 0.55) + '"/>' +
        '<path id="' + o.id + k + '" d="' + (low ? arc(rm + fs * 0.35, b + 8, a - 8, 0) : arc(rm - fs * 0.35, a - 8, b + 8, 1)) + '" fill="none"/>' +
        '<text font-size="' + fs + '"><textPath href="#' + o.id + k + '" startOffset="50%" text-anchor="middle">' + it + '</textPath></text></g>';
    });
    return '<svg class="dial" id="' + o.id + '" viewBox="0 0 400 400" role="tablist" aria-label="' + o.label + '">' + ticks(190, 194, 199, 9) +
      '<circle class="dial-c" cx="200" cy="200" r="' + (r1 - 1) + '"/>' + h + (o.mid || '') +
      '<g class="needle"><path d="M200 ' + (200 - r1 - 6) + 'l11 16h-22z"/></g></svg>';
  }
  function wire(id, n, on, start) {
    var el = document.getElementById(id), needle = $('.needle', el), segs = $$('.seg', el), rot = 0, cur = -1;
    function go(k) {
      if (k === cur) return;
      rot += ((k * 360 / n - rot) % 360 + 540) % 360 - 180; cur = k;
      needle.style.transform = 'rotate(' + rot + 'deg)';
      segs.forEach(function (s, i) { s.setAttribute('aria-selected', i === k); });
      on(k);
    }
    segs.forEach(function (s, i) {
      s.addEventListener('click', function () { go(i); });
      s.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); }
        var step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (step) { e.preventDefault(); var j = (i + step + n) % n; segs[j].focus(); go(j); }
      });
    });
    go(start || 0);
  }
  var markMid = '<image href="img/mark.webp" x="72" y="72" width="256" height="256"/>';

  /* ---------- header, menu, footer ---------- */
  var NAV = [['training.html', 'Training'], ['camps.html', 'Camps'], ['cages.html', 'Cages'], ['teams.html', 'Teams'], ['commits.html', 'College'], ['coaches.html', 'Coaches'], ['tryouts.html', 'Tryouts'], ['contact.html', 'Contact']];
  var MENU = [
    ['Train', [['training.html', 'Lessons and strength'], ['camps.html', 'Camps and clinics'], ['cages.html', 'Cages and the gyms'], ['coaches.html', 'Coaches']]],
    ['Play', [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['year.html', 'The WBA year'], ['register.html', 'Register']]],
    ['Go on', [['commits.html', 'Where they went'], ['players.html', 'Players board'], ['news.html', 'News and titles']]],
    ['The academy', [['about.html', 'About'], ['photos.html', 'Photos'], ['gear.html', 'Gear'], ['contact.html', 'Contact']]]
  ];
  var here = page === 'home' ? 'index.html' : page + '.html';
  var link = function (l) { return '<a href="' + l[0] + '"' + (l[0] === here ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; };
  document.getElementById('top').innerHTML = '<div class="bar"><a class="brand" href="index.html"><img src="img/logo.webp" width="692" height="647" alt="Washington Baseball Academy, home"></a>' +
    '<nav class="nav" aria-label="Main">' + NAV.map(link).join('') + '</nav><a class="bar-tel" href="' + tel + '">' + D.phone + '</a>' +
    '<button class="menu-b" type="button" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-m" d="M3 6h18M3 12h18M3 18h18"/><path class="i-x" d="M5 5l14 14M19 5 5 19"/></svg><span>Menu</span></button></div>' +
    '<div class="menu" id="menu" hidden><div class="wrap">' + MENU.map(function (g) { return '<div><h2>' + g[0] + '</h2>' + g[1].map(link).join('') + '</div>'; }).join('') + '</div></div>';
  var mb = $('.menu-b'), mn = $('#menu');
  mb.addEventListener('click', function () {
    var open = mn.hidden; mn.hidden = !open; mb.setAttribute('aria-expanded', open); $('span', mb).textContent = open ? 'Close' : 'Menu'; document.body.classList.toggle('lock', open);
  });
  document.getElementById('foot').innerHTML = '<div class="ruler" aria-hidden="true"></div><div class="wrap foot"><p><b>Washington Baseball Academy</b><br><a href="' + tel + '">' + D.phone + '</a><br><a href="' + mail + '">' + D.email + '</a></p>' +
    '<p>' + D.gyms.map(function (g) { return '<b>' + g.name + '</b> ' + g.street; }).join('<br>') + '</p>' +
    '<p class="foot-l"><a href="' + D.facebook + '" rel="noopener">Facebook</a><a href="' + D.instagram + '" rel="noopener">Instagram</a><a href="photos.html">Photos</a><a href="gear.html">Gear</a></p>' +
    '<p class="fine">Sample site built for Washington Baseball Academy by Main Line Web Design. Not the club\'s official site.</p></div>';

  function head(t, p, extra) { return '<header class="phead"><div class="wrap"><h1>' + t + '</h1>' + (p ? '<p>' + p + '</p>' : '') + (extra || '') + '</div></header><div class="ruler" aria-hidden="true"></div>'; }
  function chips(name, opts, val, lab) {
    return '<div class="chips" role="radiogroup" aria-label="' + lab + '">' + opts.map(function (o) {
      return '<label class="chip"><input type="radio" name="' + name + '" value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' checked' : '') + (o[2] ? ' disabled' : '') + '><span>' + o[1] + '</span></label>';
    }).join('') + '</div>';
  }
  function field(l, n, type, extra) { return '<label class="f"><span>' + l + '</span><input name="' + n + '" type="' + (type || 'text') + '" autocomplete="off"' + (extra || '') + '></label>'; }
  function toggle(id, t, small) { return '<label class="tog"><input type="checkbox"' + (id ? ' id="' + id + '"' : '') + '><i></i><span>' + t + (small ? ' <small>' + small + '</small>' : '') + '</span></label>'; }
  function sampleForm(body, btn, done) { return '<form class="form" data-done="' + esc(done) + '">' + body + '<button class="sign" type="submit"><span>' + btn + '</span></button><p class="note">Sample form. Nothing you type is sent or saved.</p></form>'; }
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!f.dataset.done) return; e.preventDefault();
    var o = document.createElement('div'); o.className = 'done'; o.tabIndex = -1;
    o.innerHTML = spike + '<div><h3>' + f.dataset.done + '</h3><p>This is a sample site, so nothing was sent. On a live one, this would go straight to the academy office.</p></div>';
    f.replaceWith(o); o.focus({ preventScroll: true }); o.scrollIntoView({ block: 'center' });
    var b = $('.total'); if (b) b.classList.add('off');
  });
  var who = function () {
    return field('Player\'s name', 'player', 'text', ' required') + '<div class="two">' + field('Parent\'s name', 'parent', 'text', ' required') + field('Mobile', 'phone', 'tel', ' required') + '</div>' + field('Email', 'email', 'email', ' required');
  };

  /* ---------- baseball age. WBA/tryouts: the player's actual age as of April 30, 2027 ---------- */
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function finder() {
    var ys = ''; for (var y = 2019; y > 2007; y--) ys += '<option>' + y + '</option>';
    return '<div class="finder"><div class="two"><label class="f"><span>Birth month</span><select id="bm"><option value="">Month</option>' + MON.map(function (m, i) { return '<option value="' + (i + 1) + '">' + m + '</option>'; }).join('') +
      '</select></label><label class="f"><span>Birth year</span><select id="by"><option value="">Year</option>' + ys + '</select></label></div><div id="fr" class="fr" aria-live="polite"><p>The club goes by the player\'s age on April 30, 2027. We will do the math.</p></div></div>';
  }
  /* pick: called with a team name when the answer should fill in a form instead of opening the team page */
  function wireFinder(pick) {
    var m = $('#bm'), y = $('#by'), o = $('#fr'); if (!m) return;
    function run() {
      if (!m.value || !y.value) return;
      var a = 2027 - y.value - (m.value > 4 ? 1 : 0), g = a < 9 ? 9 : a === 17 ? 18 : a, ts = D.teams.filter(function (t) { return t.age === g; }), h = '<p><b>Baseball age ' + a + '.</b> ';
      if (a > 18) h += 'That is past our oldest team. Call us about lessons and cage time.</p>';
      else if (a < 8) h += 'A little young for a team. Young Beginners lessons are the place to start.</p>' + sign('training.html#beginners', 'Young Beginners');
      else {
        h += (a === 8 ? 'Tryouts put 8U and 9U together, so start here.' : a === 17 ? '17 year olds play on our 18U team.' : ts.length > 1 ? ts.length + ' teams at this age.' : 'This is your team.') + (pick ? ts.length > 1 ? ' Tap one to put it on the form.' : ' It is on the form now.' : '') + '</p><div class="tl">' +
          ts.map(function (t) { return pick ? '<button type="button" data-pick="' + t.name + '" aria-pressed="false">' + t.name + '</button>' : '<a href="team.html?t=' + t.id + '">' + t.name + '</a>'; }).join('') + '</div>' +
          (pick ? '<p class="tl-a">About ' + ts.map(function (t) { return '<a href="team.html?t=' + t.id + '">' + t.name + '</a>'; }).join(', ') + '</p>' : '');
      }
      o.innerHTML = h;
      if (pick) { pick(ts.length === 1 && a > 7 && a < 19 ? ts[0].name : ''); mark(); }
    }
    function mark() { var s = $('[name=team]'); $$('[data-pick]', o).forEach(function (b) { b.setAttribute('aria-pressed', !!s && s.value === b.dataset.pick); }); }
    if (pick) o.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { pick(b.dataset.pick, true); mark(); } });
    m.addEventListener('change', run); y.addEventListener('change', run);
  }
  var AGES = []; D.teams.forEach(function (t) { if (AGES.indexOf(t.age) < 0) AGES.push(t.age); });
  function teamList() {
    return '<div class="ages">' + AGES.map(function (a) {
      return '<div class="age"><b>' + a + 'U</b><div>' + D.teams.filter(function (t) { return t.age === a; }).map(function (t) {
        return '<a href="team.html?t=' + t.id + '"><strong>' + t.name.replace(a + 'U ', '') + '</strong>' + (t.head ? '<span>' + t.head + '</span>' : '') + '</a>';
      }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  /* birthdays that make each age group: actual age on April 30, 2027. 9U takes ages 8 and 9, 18U takes 17 and 18. */
  function born(a) { return 'May 1, ' + (2026 - a) + ' to April 30, ' + (2027 - (a === 9 ? 8 : a === 18 ? 17 : a)); }
  function teamPic(a) { return D.teamPics[a] || D.teamPics[a > 10 ? 11 : 9]; }
  var today = new Date().toISOString().slice(0, 10);
  var live = D.programs.filter(function (p) { return !p.ends || p.ends >= today; });
  var gymCards = function (h) {
    return D.gyms.map(function (g) {
      return '<div><' + h + ' class="h3">' + g.name + '</' + h + '><p>Go Time Athletics<br>' + g.street + '<br>' + g.city + '</p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=' + encodeURIComponent('Go Time Athletics, ' + g.street + ', Seattle, WA') + '" rel="noopener">Directions</a></div>';
    }).join('');
  };

  var P = {};
  /* ==================== HOME ==================== */
  P.home = function () {
    var up = [];
    live.filter(function (p) { return p.ends; }).forEach(function (p) {
      var o = up.filter(function (q) { return q.name === p.name && q.dates === p.dates; })[0];
      if (o) { o.lo = Math.min(o.lo, p.ages[0]); o.hi = Math.max(o.hi, p.ages[1]); if (o.at.indexOf(p.at) < 0) o.at.push(p.at); }
      else up.push({ name: p.name, dates: p.dates, price: p.price, lo: p.ages[0], hi: p.ages[1], at: [p.at] });
    });
    main.innerHTML = '<section class="hero"><div class="wrap hero-in"><div class="hero-say"><h1>What are we working on today?</h1><p>Tap a point to see coaches and prices.</p></div>' +
      '<div class="dialbox">' + dial({ id: 'sk', items: D.skills.map(function (s) { return s.name; }), label: 'What are we working on', mid: markMid }) + '</div><article class="find" id="find" aria-live="polite"></article></div></section>' +
      '<section class="band"><div class="band-p">' + img('celebration', 'WBA 15U players in teal jerseys celebrate at home plate as water flies', '', '60% 60%', false, '100vw') + '</div><div class="band-t"><h2>Teams from 9U to 18U</h2><p>WBA is a select program that trains all winter and plays through June and July. Tell us when your player was born and we will point you to the right team.</p>' + finder() + '<p class="more"><a href="teams.html">See all the teams</a></p></div></section>' +
      sec('<div class="wrap"><h2>Coming up at the gym</h2><ul class="trail">' + up.map(function (p) {
        return '<li><a href="camps.html">' + spike + '<span class="tr-d">' + p.dates.replace(/^.*?, /, '') + '</span><span class="tr-n"><b>' + p.name + '</b>Ages ' + p.lo + ' to ' + p.hi + ', ' + p.at.join(' and ') + '</span><span class="tr-p">' + money(p.price) + '</span></a></li>';
      }).join('') + '<li><a href="camps.html#summer">' + spike + '<span class="tr-d">Jul 5 to Aug 27</span><span class="tr-n"><b>Summer Camp</b>Eight weeks, both gyms</span><span class="tr-p">$225 and up</span></a></li></ul></div>') +
      sec('<div class="wrap split"><a class="bear-a" href="commits.html">' + bearings('hb', true) + '</a><div><h2>Which way did they go?</h2><p>Every spike on this compass points from West Seattle to a college where a WBA player went next. The longest one reaches Swarthmore, outside Philadelphia.</p>' + sign('commits.html', 'Meet the players', 'alt') + '</div></div>', 'navy') +
      sec(split(img('team-2023', 'Fourteen WBA players in white, navy and teal Washington jerseys', 'pic'), '<h2>Tryouts by request</h2><p>Open tryouts were in July, but private tryouts for 2026-27 are available when you ask. Coach Ramsower sets them up.</p>' + sign('tryouts.html', 'Ask for a tryout'), 'rev')) +
      sec(split(img('gsl-champs-2023', 'WBA players in teal hold a GSL Tournaments champion banner', 'pic'), '<h2>The day WBA played WBA</h2><p>The 2023 GSL championship game came down to our 16U team and our 15U team. The 16s won it 3-2.</p>' + sign('news.html', 'More titles')), 'mist');
    drawBearings('hb', '', true);
    wire('sk', 8, function (k) {
      var s = D.skills[k], href = s.href || 'training.html?skill=' + s.id;
      $('#find').innerHTML = '<a class="find-pic" href="' + href + '">' + img(s.img, s.alt, '', s.pos, true) + '</a><div class="find-tag"><b>' + s.name + '</b><span>' + s.hook + '</span></div><div class="find-b"><p>' + s.line + '</p>' +
        (s.coaches.length ? '<ul class="faces">' + s.coaches.map(function (c) { return '<li>' + face(c.c) + '<span>' + last(D.coaches[c.c].name) + '</span></li>'; }).join('') + '</ul>' : '') +
        '<div class="find-go">' + sign(href, s.cta || (s.id === 'strength' ? 'See the groups' : 'Book ' + s.name.toLowerCase())) + (s.also ? '<a href="' + s.also[0] + '">' + s.also[1] + '</a>' : '') + '</div></div>';
    });
    wireFinder();
  };

  /* ==================== TRAINING ==================== */
  P.training = function () {
    var byId = function (id) { return D.skills.filter(function (s) { return s.id === id && !s.href; })[0]; };
    var cur = byId(qs.get('skill')) || D.skills[0], st = { c: 0, n: 1, w: '', wba: false };
    main.innerHTML = head('Lessons and strength', 'Pick a skill, pick a coach, and bring friends if you want the lower rate.') +
      '<div class="tape-w"><div class="tape" role="tablist" aria-label="Skill">' + D.skills.map(function (s) { return s.href ? '<a href="' + s.href + '">' + s.name + '</a>' : '<button type="button" role="tab" data-s="' + s.id + '">' + s.name + '</button>'; }).join('') + '</div></div><div id="tr"></div>' +
      sec(split(img('winter-2', 'A group of young players with their coach on the indoor turf', 'pic'), '<h2>New to baseball?</h2><p>Young Beginners is a one hour lesson in hitting, pitching, catching, throwing and fielding for two to four players. Come with a friend, or we will try to match you with someone.</p><p class="big">' + money(D.beginners.price) + ' a player <small>' + D.beginners.when + '</small></p>' + sign('contact.html?about=Young+Beginners', 'Ask about a spot')), 'mist', 'beginners') +
      sec(split(img('hittrax', 'Players in helmets gather at the HitTrax screen in the cage', 'pic'), '<h2>See the numbers right after the swing</h2><p>HitTrax reads exit velocity, launch angle and distance off every ball, and times a catcher\'s throw. Our 14U to 18U pitchers get the same kind of feedback from Rapsodo.</p><p class="big">$75 an hour <small>with a cage, up to four players</small></p>' + sign('cages.html', 'Cages and prices'), 'rev'));
    var box = $('#tr');
    function price() { var c = cur.coaches[st.c], g = st.n > 2, r; if (!c.one) return null; r = g ? c.group : c.one; if (st.wba) r = c.wba ? c.wba[g ? 1 : 0] : r * 0.85; return r; }
    function tot() {
      var r = price(), c = D.coaches[cur.coaches[st.c].c];
      $('#sum').innerHTML = '<b>' + (r === null ? 'Rate on request' : money(r * st.n)) + '</b><span>' + cur.name + ' with Coach ' + last(c.name) + ', ' + st.n + (st.n > 1 ? ' players' : ' player') + (r !== null && st.n > 1 ? ' at ' + money(r) + ' each' : '') + '</span>';
    }
    function times() { var c = cur.coaches[st.c]; if (c.when.indexOf(st.w) < 0) st.w = c.when[0]; $('#tm').innerHTML = chips('w', c.when.map(function (w) { return [w, w]; }), st.w, 'Day and time') + (c.at ? '<p class="note">At the ' + c.at + ' gym.</p>' : ''); }
    function show(push) {
      $$('.tape [data-s]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.s === cur.id); });
      var on = $('.tape [aria-selected=true]'), tp = $('.tape'); tp.scrollLeft = on.offsetLeft - (tp.clientWidth - on.offsetWidth) / 2;
      if (push) history.replaceState(null, '', 'training.html?skill=' + cur.id);
      box.oninput = null;
      if (cur.id === 'strength') {
        var S = D.strength;
        box.innerHTML = sec('<div class="wrap book"><div class="book-l"><h2>Speed, agility and strength</h2><p>' + S.who + '. Small groups with ' + S.coach + ', working on quick twitch, core strength and balance.</p>' + img('turf', 'The open turf at Go Time Athletics', 'pic', '', true) + '<p>High school players on our teams also have a full weight room and a coach to help with the workout plan.</p></div><div class="book-r"><h3>Pick a time</h3><p class="note">' + S.days + '</p>' + chips('w', S.times.map(function (t) { return [t, t]; }), S.times[0], 'Time') + '<div class="sum" id="sum"><b>' + money(S.price) + '</b><span>' + S.note + '</span></div>' + sampleForm(who(), 'Save my spot', 'You are on the list') + '</div></div>');
        return;
      }
      st = { c: 0, n: 1, w: '', wba: false };
      box.innerHTML = sec('<div class="wrap book"><div class="book-l"><h2>' + cur.name + '</h2><p>' + cur.line + '</p>' + img(cur.img, cur.alt, 'pic wide', cur.pos, true) + '</div><div class="book-r"><h3>Who with?</h3><div class="picks">' + cur.coaches.map(function (c, i) {
        var k = D.coaches[c.c]; return '<label class="pick"><input type="radio" name="c" value="' + i + '"' + (i ? '' : ' checked') + '>' + face(c.c) + '<span><b>' + k.name + '</b>' + k.role + '</span></label>';
      }).join('') + '</div><h3>When?</h3><div id="tm"></div><h3>How many players?</h3>' + chips('n', [[1, '1'], [2, '2'], [3, '3'], [4, '4']], 1, 'Players') + toggle('wba', 'We play for WBA', '15% off lessons') +
        '<div class="sum" id="sum" aria-live="polite"></div><p class="note">Lessons are one hour. Tax is added on some. Bring a helmet, bat and glove, and leave the cleats at home.</p>' + sampleForm(who(), 'Ask for this lesson', 'Lesson request ready') + '</div></div>') +
        (cur.id === 'catching' ? sec(split(img('catching-young', 'Young catchers in full gear lined up at a clinic', 'pic'), '<h2>Wednesday Catching Clinic</h2><p>Coach Terao, Georgetown gym, 14 catchers at most. Ages 9 to 13 go from 5:00 to 6:30pm, ages 14 to 18 from 6:30 to 8:00pm.</p><p class="big">$50 a session <small>$40 for WBA players. Sign up for 10 and the 11th is free.</small></p>' + sign('camps.html#catching-clinic', 'Save a session', 'alt')), 'navy') : '');
      box.oninput = function (e) {
        var t = e.target;
        if (t.name === 'c') { st.c = +t.value; times(); } else if (t.name === 'n') st.n = +t.value; else if (t.name === 'w') st.w = t.value; else if (t.id === 'wba') st.wba = t.checked; else return;
        tot();
      };
      times(); tot();
    }
    $('.tape').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) { cur = byId(b.dataset.s); show(true); } });
    show();
  };

  /* ==================== CAMPS ==================== */
  P.camps = function () {
    var S = D.summer, st = { age: 0, gym: 'ws', kind: 'full', wba: false }, cart = {}, ages = [[0, 'Any age']];
    for (var i = 7; i < 19; i++) ages.push([i, i]);
    main.innerHTML = head('Camps and clinics', 'Tap your player\'s age, add what fits, and the total keeps up.', chips('age', ages, 0, 'Age') + '<div class="cph">' + toggle('wba', 'We play for WBA', 'Clinics are $40 instead of $50') + '<a href="#summer">Jump to summer camp</a></div>') +
      sec('<div class="wrap"><div id="pg" class="progs"></div></div>') +
      sec('<div class="wrap"><h2>Summer Camp 2027</h2><p class="lede">Monday to Friday for eight weeks, baseball and softball. Pick a gym, pick a length, then tap the weeks you want.</p><div class="sumr"><div>' + chips('gym', [['ws', 'West Seattle'], ['gt', 'Georgetown']], 'ws', 'Gym') + chips('kind', Object.keys(S.kinds).map(function (k) { return [k, S.kinds[k].name]; }), 'full', 'Length') + '<p class="note" id="sn"></p><div class="weeks" id="wk"></div><p class="note">Pack a lunch and a water bottle. T-shirt, baseball pants, cap and athletic shoes, no cleats. Aftercare runs until 5:00pm.</p></div><div>' + img('infield', 'Two lines of players rolling ground balls on the turf', 'pic sq', '50% 45%') + '</div></div></div>', 'mist', 'summer') +
      sec('<div class="wrap narrow"><h2>Sign up</h2><div id="ct"></div>' + sampleForm(who() + field('Player\'s age', 'pa', 'number', ' min="6" max="18" inputmode="numeric" required'), 'Send my sign up', 'Your sign up is ready') + '</div>', '', 'go') +
      '<div class="total" id="tot" hidden><div><b></b><span></span></div>' + sign('#go', 'Sign up', 'alt') + '</div>';
    function pr(p) { return st.wba && p.wba ? p.wba : p.price; }
    function row(k) {
      var x = D.programs.filter(function (q) { return q.id === k; })[0], a;
      if (x) return { n: x.name + ', ' + x.sub.replace(/^Ages/, 'ages') + ', ' + x.dates + ', ' + x.time + ', ' + x.at, p: pr(x) };
      a = k.split('-'); return { n: 'Summer Camp, ' + S.weeks[a[3]] + ', ' + S.kinds[a[2]].name.toLowerCase() + ', ' + (a[1] === 'ws' ? 'West Seattle' : 'Georgetown'), p: S.kinds[a[2]].price };
    }
    function draw() {
      var L = live.filter(function (p) { return !st.age || (st.age >= p.ages[0] && st.age <= p.ages[1]); });
      /* one card per program, one row per age group */
      var G = []; L.forEach(function (p) { var g = G.filter(function (q) { return q[0].name === p.name; })[0]; if (g) g.push(p); else G.push([p]); });
      $('#pg').innerHTML = G.length ? G.map(function (g) {
        var p = g[0];
        return '<article class="prog" id="' + slug(p.name) + '">' + img(p.img, '', 'prog-i', p.img === 'camp' ? '50% 0%' : '', true) + '<div class="prog-b"><h2 class="h3">' + p.name + '</h2><p class="prog-s">' + p.dates + '</p><p><b class="prog-p">' + money(pr(p)) + '</b> ' + p.unit + '</p><ul class="prog-l">' + g.map(function (q) {
          return '<li><span><b>' + q.sub + '</b>' + q.time + '<br>' + q.at + '</span><button type="button" class="add" data-k="' + q.id + '" aria-pressed="' + !!cart[q.id] + '" aria-label="' + (cart[q.id] ? 'Added, ' : 'Add ') + q.name + ', ' + q.sub + '">' + (cart[q.id] ? 'Added' : 'Add') + '</button></li>';
        }).join('') + '</ul><p class="note">' + (p.by ? p.by + '. ' : '') + p.more + '</p></div></article>';
      }).join('') : '<p class="lede">Seven year olds can start with summer camp in Georgetown, just below.</p>';
      var K = S.kinds[st.kind], A = S.ages[st.gym], ok = !st.age || (st.age >= A[0] && st.age <= A[1]);
      $('#sn').textContent = ok ? K.time + ', ' + money(K.price) + ' a week. Ages ' + A.join(' to ') + ' at this gym.' : 'Summer camp at this gym is for ages ' + A.join(' to ') + '.';
      $('#wk').innerHTML = S.weeks.map(function (w, j) { var id = 's-' + st.gym + '-' + st.kind + '-' + j; return '<button type="button" data-k="' + id + '" aria-pressed="' + !!cart[id] + '"' + (ok ? '' : ' disabled') + '><b>Week ' + (j + 1) + '</b>' + w + '</button>'; }).join('');
      var ks = Object.keys(cart), sum = 0, li = ks.map(function (k) { var r = row(k); sum += r.p; return '<li><span>' + r.n + '</span><b>' + money(r.p) + '</b><button type="button" data-k="' + k + '" aria-label="Remove ' + esc(r.n) + '">Remove</button></li>'; }).join('');
      $('#ct').innerHTML = ks.length ? '<ul class="cart">' + li + '<li class="cart-t"><span>Total before tax</span><b>' + money(sum) + '</b></li></ul>' : '<p class="lede">Nothing added yet. Tap a camp above and it shows up here.</p>';
      var t = $('#tot'); t.hidden = !ks.length; $('b', t).textContent = money(sum); $('div span', t).textContent = ks.length + ' added';
    }
    main.addEventListener('input', function (e) {
      var t = e.target;
      if (t.name === 'age') { st.age = +t.value; if (st.age === 7) { st.gym = 'gt'; $('[name=gym][value=gt]').checked = true; } }
      else if (t.name === 'gym') st.gym = t.value; else if (t.name === 'kind') st.kind = t.value; else if (t.id === 'wba') st.wba = t.checked; else return;
      draw();
    });
    main.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'), k; if (!b) return; k = b.dataset.k; if (cart[k]) delete cart[k]; else cart[k] = 1; draw(); b = $('[data-k="' + k + '"]'); if (b) b.focus({ preventScroll: true }); });
    draw();
  };

  /* ==================== CAGES ==================== */
  P.cages = function () {
    var on = { 2: 1 }, min = 60, mode = 'cage', C = D.cagePrices, SAY = { 30: '30 minutes', 60: 'an hour', 90: 'an hour and a half', 120: 'two hours' };
    var item = function (a, b, c) { return '<li><span><b>' + a + '</b>' + b + '</span><b>' + c + '</b></li>'; };
    main.innerHTML = '<section class="hero cgh"><div class="wrap cgh-in"><div class="hero-say"><h1>Tap the cages you want</h1><p>This is the Georgetown floor, drawn to scale.</p></div><div id="plan"></div><div class="cgh-r">' + chips('mode', [['cage', 'Hitting cages'], ['tunnel', 'Pitching tunnel']], 'cage', 'What for') + '<div id="len"></div><div class="sum" id="sum" aria-live="polite"></div><p class="note" id="cn"></p></div></div></section><div class="ruler" aria-hidden="true"></div>' +
      sec('<div class="wrap book"><div class="book-l"><h2>Reserve it</h2><p>Pick a day and a start time. Reserve ahead, no walk-ins please.</p><p class="note">' + D.hours + '.</p>' + img('cages', 'The batting cages on green turf', 'pic') + '</div><div class="book-r">' + sampleForm('<div class="two">' + field('Day', 'day', 'date', ' required') + field('Start time', 'time', 'time', ' required step="1800"') + '</div><div class="two">' + field('Your name', 'name', 'text', ' required') + field('Mobile', 'phone', 'tel', ' required') + '</div>', 'Reserve it', 'Your cage request is ready') + '</div></div>') +
      sec('<div class="wrap"><h2>Everything else you can rent</h2><ul class="prices">' + item('HitTrax cage', 'One hour, up to four players', '$75') + item('Hack Attack machine and a cage', 'One hour. Fastballs, curves and sliders for advanced hitters', '$45') + item('Lite Flite machine and a cage', 'One hour. Foam balls for younger players', '$45') + item('Little League and Pony teams, two cages', 'One hour, spring 2027. An hour and a half is $75', '$50') + item('Little League and Pony teams, whole floor', 'One hour, spring 2027, up to 12 players', '$125') + '</ul><p class="note">Plus tax. Machines are hand fed, so bring a second person. You can move a booking with 24 hours notice.</p></div>', 'mist') +
      sec('<div class="wrap"><div class="pair">' + img('turf', 'The open turf and netting inside the gym', '', '50% 50%') + img('infield', 'Two lines of players rolling ground balls', '', '50% 45%') + '</div><h2>Two gyms</h2><p class="lede">WBA players use both Go Time Athletics gyms all year: turf, cages, HitTrax, and a weight room for the high school players.</p><div class="gyms">' + gymCards('h3') + '</div></div>');
    function plan() { /* 90 feet runs left to right, 45 feet top to bottom, 20 units to every 3 feet */
      var h = '<svg class="plan" viewBox="-5 -30 610 335" role="group" aria-label="Georgetown floor plan, 45 by 90 feet"><rect class="pl-f" x="0" y="0" width="600" height="300"/>';
      for (var i = 0; i < 6; i++) {
        var x = i % 2 * 300, y = Math.floor(i / 2) * 100, act = mode === 'cage' && on[i + 1];
        h += '<g class="cg" data-c="' + (i + 1) + '" role="checkbox" tabindex="0" aria-checked="' + !!act + '" aria-label="Cage ' + (i + 1) + '"><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="292" height="92"/><path d="M' + (x + 62) + ' ' + (y + 37) + 'v26h-11l-13-13 13-13z"/><path class="bx" d="M' + (x + 32) + ' ' + (y + 16) + 'h44v14H' + (x + 32) + 'zM' + (x + 32) + ' ' + (y + 70) + 'h44v14H' + (x + 32) + 'z"/><text x="' + (x + 176) + '" y="' + (y + 68) + '">' + (i + 1) + '</text></g>';
      }
      if (mode === 'tunnel') h += '<rect class="tn" x="4" y="4" width="592" height="92"/><path class="hp" d="M62 37v26H51L38 50l13-13z"/><circle class="md" cx="445" cy="50" r="28"/><path class="rb" d="M445 40v20"/><path class="fl" d="M84 50H402"/>';
      $('#plan').innerHTML = h + '<text class="dt" x="0" y="-12">Georgetown gym</text><text class="dt e" x="600" y="-12">90 by 45 feet</text></svg>';
    }
    function draw() {
      var n = Object.keys(on).length;
      if (mode === 'cage') {
        if (n > 1 && min === 30) min = 60;
        $('#len').innerHTML = chips('min', [[30, '30 min', n > 1], [60, '1 hr'], [90, '1.5 hrs'], [120, '2 hrs']], min, 'How long');
        $('#sum').innerHTML = n ? '<b>' + money(C[n][min]) + '</b><span>' + (n === 6 ? 'The whole floor' : n + (n > 1 ? ' cages' : ' cage')) + ' for ' + SAY[min] + ', plus tax</span>' : '<b>$0</b><span>Tap a cage on the floor to start</span>';
        $('#cn').textContent = 'Each cage is 15 by 45 feet with 16 foot netting. Up to four players in a cage. Balls, tees and plates are included, and helmets are a must.';
      } else {
        if (min > 60) min = 60;
        $('#len').innerHTML = chips('min', [[30, '30 min'], [60, '1 hr']], min, 'How long');
        $('#sum').innerHTML = '<b>' + money(min === 30 ? 50 : 75) + '</b><span>The 90 foot tunnel for ' + SAY[min] + ', plus tax</span>';
        $('#cn').textContent = 'Two cages opened end to end with a pitching mound. Add a pitching machine for $10.';
      }
      plan();
    }
    main.addEventListener('input', function (e) { var t = e.target; if (t.name === 'mode') mode = t.value; else if (t.name === 'min') min = +t.value; else return; draw(); });
    function tap(e) { var g = e.target.closest('.cg'), c; if (!g) return; if (mode !== 'cage') { mode = 'cage'; $('[name=mode][value=cage]').checked = true; } c = g.dataset.c; if (on[c]) delete on[c]; else on[c] = 1; draw(); return c; }
    $('#plan').addEventListener('click', tap);
    $('#plan').addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); var c = tap(e); if (c) $('.cg[data-c="' + c + '"]').focus(); } });
    draw();
  };

  /* ==================== TEAMS ==================== */
  P.teams = function () {
    main.innerHTML = '<section class="hero"><div class="wrap hero-in"><div class="hero-say"><h1>How old is your player?</h1><p>Tap an age to see our 2026-27 teams.</p></div><div class="dialbox">' + dial({ id: 'ag', items: AGES.map(function (a) { return a + 'U'; }), label: 'Age group', mid: markMid, fs: 27 }) + '</div><article class="find" id="find" aria-live="polite"></article></div></section>' +
      sec('<div class="wrap"><h2>Every team</h2>' + teamList() + '<p class="note">Coaches as listed on the club\'s coaches page.</p></div>', 'mist') +
      sec(split(img('night-huddle', 'A WBA team in navy listens to its coach under the lights', 'pic'), '<h2>Not on a team yet?</h2><p>Private tryouts are available by request.</p>' + sign('tryouts.html', 'Ask for a tryout', 'alt')), 'navy');
    wire('ag', AGES.length, function (k) {
      var a = AGES[k], p = teamPic(a), ts = D.teams.filter(function (t) { return t.age === a; });
      $('#find').innerHTML = '<div class="find-pic">' + img(p.img, p.alt, '', p.pos, true) + '</div><div class="find-tag"><b>' + a + 'U</b><span>' + (a === 18 ? 'Ages 17 and 18' : a === 9 ? 'Ages 8 and 9' : 'Baseball age ' + a) + '</span></div><div class="find-b"><p>Birthdays from <b>' + born(a) + '</b>.</p><ul class="tms">' +
        ts.map(function (t) { return '<li><a href="team.html?t=' + t.id + '"><strong>' + t.name + '</strong><span>' + (t.head ? 'Coach ' + t.head : 'See the team') + '</span></a></li>'; }).join('') + '</ul><p class="note">Photo: ' + p.cap + '</p></div>';
    }, 3);
  };
  /* the age dial again, small, with this team's age turned white */
  function ageDial(a) {
    var st = 360 / AGES.length;
    return '<svg class="dial" viewBox="0 0 400 400" aria-hidden="true">' + ticks(186, 192, 199, 9) + AGES.map(function (x, k) { return '<path class="ad' + (x === a ? ' on' : '') + '" d="' + wedge(146, 180, k * st - st / 2 + 1, k * st + st / 2 - 1) + '"/>'; }).join('') + '<circle class="pl-c" cx="200" cy="200" r="137"/><text class="ad-n" x="200" y="237">' + a + 'U</text></svg>';
  }
  P.team = function () {
    var t = D.teams.filter(function (x) { return x.id === qs.get('t'); })[0] || D.teams[5], a = t.age, ros = t.roster && R[t.roster], rn = t.rosterName || t.name, p = teamPic(a);
    document.title = t.name + ' | Washington Baseball Academy';
    var size = a < 13 ? '13 or 14' : a < 15 ? '14 or 15' : a < 17 ? '16 to 18' : '18 to 22';
    var games = a < 13 ? ['4 tournaments or more', 'on top of the Little League or Pony season that starts in March'] : ['35 to 40 games', a < 15 ? 'is the goal for June and July' : 'is the goal for June and July, once the high school season ends'];
    var extra = a === 12 ? ['Cooperstown', 'Our 12U teams have the opportunity to play at Cooperstown Dreams Park in August'] : a === 14 ? ['Rapsodo for pitchers', 'It starts at 14U, along with the chance to play in Arizona during Mariners Spring Training'] : a < 14 ? ['Arizona in the spring', 'A chance to play a tournament during Mariners Spring Training'] : ['A full weight room', 'plus Rapsodo for pitchers and a coach to help with the workout plan'];
    var cs = [[t.head, 'Head coach'], [t.asst, 'Assistant coach']].filter(function (c) { return c[0]; }).map(function (c) {
      var k = Object.keys(D.coaches).filter(function (q) { return D.coaches[q].name === c[0]; })[0];
      return '<div>' + (k ? face(k) : '<span class="face face-i">' + initials(c[0]) + '</span>') + '<span><b>' + c[0] + '</b>' + c[1] + '</span></div>';
    }).join('');
    var grad = function (r) { return r[3] === '2026'; };
    var rows = function (L) {
      return '<ul class="roster">' + L.map(function (r) {
        var on = r[3] && +r[3] > 2026 && +r[3] < 2030;
        return '<li><b>' + r[0] + '</b><span>' + (on ? '<a href="player.html?p=' + slug(r[1]) + '">' + r[1] + '</a>' : r[1]) + '</span><em>' + [(r[2] || '').replace(/\//g, ', '), r[3] && !grad(r) ? 'Class of ' + r[3] : ''].filter(Boolean).join('. ') + '</em></li>';
      }).join('') + '</ul>';
    };
    var src = '<p class="note">Last season\'s roster, as the club printed it.</p>';
    main.innerHTML = '<section class="hero"><div class="wrap tmh"><div class="tmh-d">' + ageDial(a) + '</div><div class="tmh-t"><h1>WBA ' + t.name + '</h1><p>2026-27 season. Birthdays from ' + born(a) + '.</p></div>' + (cs ? '<div class="tmh-c"><div class="hc">' + cs + '</div><p class="note">Coaches as listed on the club\'s coaches page.</p></div>' : '') + '</div></section><div class="ruler" aria-hidden="true"></div>' +
      sec('<div class="wrap tmv"><figure>' + img(p.img, p.alt, 'pic', '', true, '(min-width: 900px) 640px, 100vw') + '<figcaption>' + p.cap + '</figcaption></figure><div><div class="facts sq2"><div><b>2 or 3 practices a week</b><span>with the training coaches and the team coaches</span></div><div><b>' + games[0] + '</b><span>' + games[1] + '</span></div><div><b>' + size + ' players</b><span>on the roster at this age</span></div><div><b>' + extra[0] + '</b><span>' + extra[1] + '</span></div></div>' + sign('tryouts.html?team=' + t.id, 'Ask for a tryout') + '</div></div>') +
      (!ros ? sec(split(img(a < 13 ? 'infield' : 'throwing', a < 13 ? 'Two lines of players rolling ground balls on the turf' : 'Players in throwing lines on the indoor turf', 'pic sq', '50% 45%'), '<h2>What winter looks like</h2><p>Hitting days, throwing days, catchers\' training, infield and outfield. Players work with the coach who teaches that skill, then take it onto the field with their team coach.</p>' + sign('coaches.html', 'Meet the coaches')), 'mist') :
        a === 18 ? sec('<div class="wrap"><h2>' + rn + ' roster, 2025-26</h2>' + rows(ros.filter(function (r) { return !grad(r); })) + '<h3 class="mt grad">Class of 2026, graduated</h3>' + rows(ros.filter(grad)) + src + '</div>', 'mist') :
        sec('<div class="wrap"><details class="rf"><summary>Last season\'s ' + rn + ' roster</summary>' + rows(ros) + src + '</details></div>', 'mist')) +
      sec('<div class="wrap"><h2>Other teams</h2><div class="tl">' + D.teams.filter(function (x) { return x !== t; }).map(function (x) { return '<a href="team.html?t=' + x.id + '">' + x.name + '</a>'; }).join('') + '</div></div>');
  };

  /* ==================== PLAYERS ==================== */
  function slug(n) { return n.toLowerCase().replace(/[^a-z]+/g, '-'); }
  var BOARD = (function () {
    var m = {};
    [['18u-showcase', '18U Showcase'], ['18u-navy', '18U Navy'], ['18u-underclass', '18U Underclass'], ['16u-teal', '16U Teal'], ['16u-navy', '16U Navy'], ['15u-teal', '15U Teal']].forEach(function (k) {
      R[k[0]].forEach(function (r) {
        if (+r[3] < 2027 || +r[3] > 2029) return;
        var s = slug(r[1]);
        if (!m[s]) m[s] = { s: s, n: r[1], num: r[0], pos: r[2], y: r[3], t: k[1] }; else if (!m[s].pos) m[s].pos = r[2];
      });
    });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return a.y - b.y || last(a.n).localeCompare(last(b.n)); });
  })();
  var TEST = { P: /RHP|LHP|(^|\/)P(\/|$)/, C: /(^|\/)C(\/|$)/, I: /INF|MIF|1B|2B|3B|SS/, O: /OF/ };
  P.players = function () {
    var f = { y: '', p: '' };
    main.innerHTML = head('Players board', 'High school players from the 2025-26 rosters, for college coaches.') +
      sec('<div class="wrap"><div class="filt">' + chips('y', [['', 'All years'], [2027, '2027'], [2028, '2028'], [2029, '2029']], '', 'Class') + chips('p', [['', 'All'], ['P', 'Pitchers'], ['C', 'Catchers'], ['I', 'Infield'], ['O', 'Outfield']], '', 'Position') + '</div><p class="note" id="pc" aria-live="polite"></p><ul class="board" id="bd"></ul></div>') +
      sec('<div class="wrap split top"><div><h2>What a full player page looks like</h2><p>Measurables, positions and how to reach us, in one link a player can text to a college coach. We made one up so you can see it.</p>' + sign('player.html?p=sample', 'Open the sample', 'alt') + '</div><div><h2>Recruiting help</h2><p>Every college bound player sits down with their parents and the WBA staff to set targets, a timeline and a plan for writing to coaches. We help pick the showcases and camps that fit.</p>' + sign('contact.html?about=Recruiting+meeting', 'Book the meeting', 'alt') + '</div></div>', 'navy');
    function draw() {
      var L = BOARD.filter(function (x) { return (!f.y || x.y === f.y) && (!f.p || TEST[f.p].test(x.pos)); });
      $('#pc').textContent = L.length + (L.length === 1 ? ' player' : ' players');
      $('#bd').innerHTML = L.map(function (x) { return '<li><a href="player.html?p=' + x.s + '"><b>' + (x.num || 'W') + '</b><span><strong>' + x.n + '</strong>' + (x.pos ? x.pos.replace(/\//g, ', ') + '. ' : '') + 'Class of ' + x.y + '</span></a></li>'; }).join('');
    }
    main.addEventListener('input', function (e) { var n = e.target.name; if (n === 'y' || n === 'p') { f[n] = e.target.value; draw(); } });
    draw();
  };
  function field9(pos) {
    var on = {}, MAP = { INF: ['1B', '2B', '3B', 'SS'], MIF: ['2B', 'SS'], OF: ['LF', 'CF', 'RF'], RHP: ['P'], LHP: ['P'] };
    pos.split('/').forEach(function (p) { (MAP[p] || [p]).forEach(function (q) { on[q] = 1; }); });
    var S = { C: [150, 264], P: [150, 186], '1B': [218, 178], '2B': [186, 134], SS: [114, 134], '3B': [82, 178], LF: [56, 98], CF: [150, 56], RF: [244, 98] };
    return '<svg class="fld" viewBox="0 0 300 292" role="img" aria-label="Positions: ' + pos.replace(/\//g, ', ') + '"><path class="f-o" d="M150 252 14 116A192 192 0 0 1 286 116Z"/><path class="f-i" d="M150 252 78 180 150 108l72 72z"/><path class="f-l" d="M150 252 14 116M150 252 286 116"/>' + Object.keys(S).map(function (k) {
      return '<g class="' + (on[k] ? 'on' : '') + '"><circle cx="' + S[k][0] + '" cy="' + S[k][1] + '" r="' + (on[k] ? 20 : 13) + '"/><text x="' + S[k][0] + '" y="' + (S[k][1] + 5) + '">' + k + '</text></g>';
    }).join('') + '</svg>';
  }
  P.player = function () {
    var k = qs.get('p'), x = BOARD.filter(function (b) { return b.s === k; })[0], sm = !x, first;
    if (sm) x = { n: 'Sample Player', num: '00', pos: 'SS/RHP', y: '2027' };
    first = x.n.split(' ')[0]; document.title = x.n + ' | Washington Baseball Academy';
    var W = { INF: 'infield', MIF: 'middle infield', OF: 'outfield', RHP: 'right handed pitcher', LHP: 'left handed pitcher', P: 'pitcher', C: 'catcher', '1B': 'first base', '2B': 'second base', '3B': 'third base', SS: 'shortstop' };
    var say = x.pos ? x.pos.split('/').map(function (p) { return W[p] || p; }).join(', ') : '';
    var li = function (a, b, c) { return '<li><span><b>' + a + '</b>' + b + '</span><b>' + c + '</b></li>'; };
    main.innerHTML = '<section class="hero pl"><div class="wrap pl-in"><div class="dialbox sm"><svg class="dial" viewBox="0 0 400 400" aria-hidden="true">' + ticks(178, 188, 198, 9) + '<circle class="pl-c" cx="200" cy="200" r="170"/><circle class="pl-r" cx="200" cy="200" r="155"/><text class="pl-n" x="200" y="262">' + (x.num || 'W') + '</text></svg></div><div><h1>' + x.n + '</h1><p>Class of ' + x.y + (say ? '. ' + say.charAt(0).toUpperCase() + say.slice(1) : '') + '.</p></div></div></section><div class="ruler" aria-hidden="true"></div>' +
      sec('<div class="wrap split top">' + (x.pos ? '<div><h2>On the field</h2>' + field9(x.pos) + '</div>' : '') + '<div><h2>' + (sm ? 'The numbers' : 'For college coaches') + '</h2>' +
        (sm ? '<ul class="prices">' + li('Exit velocity', 'Sample', '88 mph') + li('60 yard dash', 'Sample', '6.9') + li('Infield velocity', 'Sample', '82 mph') + li('Fastball', 'Sample', '81 mph') + li('Bats and throws', 'Sample', 'R / R') + '</ul><p class="note">Sample. This player and these numbers are made up to show the page. Real ones could come straight from HitTrax and Rapsodo sessions in the gym.</p>' :
          '<ul class="prices">' + li('Team', '2025-26 season', x.t) + li('Class', 'High school graduation', x.y) + (x.num ? li('Jersey', '2025-26 season', x.num) : '') + '</ul><p>To see ' + first + ' play or to talk with our staff, write to <a href="' + mail + '?subject=' + encodeURIComponent('College coach asking about ' + x.n) + '">' + D.email + '</a> or call <a href="' + tel + '">' + D.phone + '</a>.</p>') +
        '</div></div>') + sec('<div class="wrap">' + sign('players.html', 'Back to the board') + '</div>', 'mist');
  };

  /* ==================== COMMITS ==================== */
  var HOME = [47.5585, -122.3523]; /* West Seattle gym, from the map link on WBA/make-up-tryouts */
  D.colleges.forEach(function (c) {
    var r = Math.PI / 180, a = HOME[0] * r, b = c.lat * r, d = (c.lon - HOME[1]) * r;
    c.mi = Math.acos(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d)) * 3958.8;
    c.br = (Math.atan2(Math.sin(d) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)) / r + 360) % 360;
    c.miles = (c.mi < 100 ? Math.round(c.mi) : Math.round(c.mi / 10) * 10).toLocaleString('en-US');
  });
  D.colleges.sort(function (a, b) { return a.mi - b.mi; });
  var DIR = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
  function bearings(id, wide) { return '<svg class="dial bear" id="' + id + '" viewBox="0 0 ' + (wide ? 548 : 400) + ' 400" role="img" aria-label="A compass with one spike for each college, at its true direction from West Seattle"></svg>'; }
  function spikeAt(c, cls) {
    var r = (78 + (Math.log(c.mi) / Math.LN10 - 0.95) / 2.45 * 98).toFixed(1), w = 8, y = 200 - 44, tip = 'M200 ' + (200 - r);
    return '<g class="bs ' + (cls || '') + '" data-id="' + c.id + '" transform="rotate(' + c.br.toFixed(1) + ' 200 200)"><title>' + c.name + '</title><path class="b1" d="' + tip + 'L' + (200 - w) + ' ' + y + 'H200Z"/><path class="b2" d="' + tip + 'L' + (200 + w) + ' ' + y + 'H200Z"/></g>';
  }
  /* four names at the spike tips for the home page: [college, label lines, label x, label y, line from, line to] */
  var TIPS = [['everett', ['Everett'], 234, 96], ['swarthmore', ['Swarthmore'], 410, 172, [377, 185], [404, 170]], ['wsu', ['Washington', 'State'], 410, 246, [336, 227], [404, 240]], ['longbeach', ['Long Beach'], 306, 392, [242, 358], [300, 384]]];
  function drawBearings(id, sel, tips) {
    var L = D.colleges.slice().reverse(), s = L.filter(function (c) { return c.id === sel; })[0];
    document.getElementById(id).innerHTML = ticks(186, 191, 198, 9) + '<circle class="br" cx="200" cy="200" r="181"/>' + [['N', 200, 40], ['E', 366, 207], ['S', 200, 375], ['W', 34, 207]].map(function (q) { return '<text class="nesw" x="' + q[1] + '" y="' + q[2] + '">' + q[0] + '</text>'; }).join('') +
      L.map(function (c) { return spikeAt(c, sel ? 'dim' : ''); }).join('') + (s ? spikeAt(s, 'sel') : '') + (tips ? TIPS.map(function (t) {
        return (t[4] ? '<path class="bl-p" d="M' + t[4] + 'L' + t[5] + '"/>' : '') + '<text class="bl' + (t[4] ? '' : ' in') + '" x="' + t[2] + '" y="' + t[3] + '">' + t[1].map(function (l, i) { return '<tspan x="' + t[2] + '" dy="' + (i ? 27 : 0) + '">' + l + '</tspan>'; }).join('') + '</text>';
      }).join('') : '') + '<image href="img/mark.webp" x="134" y="134" width="132" height="132"/>';
  }
  P.commits = function () {
    main.innerHTML = '<section class="hero cm"><div class="wrap cm-in"><div class="hero-say"><h1>Which way did they go?</h1><p>Each spike is a college where a WBA player went next, at its true direction from West Seattle. Longer means farther. Tap a spike or a name below.</p></div><div class="dialbox">' + bearings('bg') + '</div><div class="cm-now" id="now" aria-live="polite"></div></div></section><div class="ruler" aria-hidden="true"></div>' +
      sec('<div class="wrap"><h2>Tap a name</h2><ul class="cl">' + D.colleges.map(function (c) {
        return '<li><button type="button" data-id="' + c.id + '"><svg class="nd" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19"/><g transform="rotate(' + c.br.toFixed(0) + ' 20 20)"><path class="n1" d="M20 2 13 25h7z"/><path class="n2" d="M20 2l7 23h-7z"/></g></svg><span class="cl-n"><strong>' + c.who.map(function (w) { return w[0]; }).join(', ') + '</strong>' + c.name + '</span><span class="cl-m"><b>' + c.miles + '</b>miles</span></button></li>';
      }).join('') + '</ul><p class="note">Also on the club\'s list: ' + D.otherCommits.map(function (o) { return o[0] + ', class of ' + o[1] + ', ' + o[2]; }).join('; ') + '. Miles are straight line, rounded.</p></div>') +
      sec(split(img('signing-2023', 'Jake Lockwood and Ryan Moore sit at the signing table in front of the WBA banner', 'pic'), '<h2>Signing day at the gym</h2><p>Jake Lockwood signed with Everett and Ryan Moore with Wenatchee Valley. Lockwood has since moved on to Central Washington, where he is a catcher.</p>'), 'mist') +
      sec('<div class="wrap split top"><div><h2>Want to be the next spike?</h2><p>We ask every college bound player to sit down with their parents and our staff as early as possible.</p>' + sign('contact.html?about=Recruiting+meeting', 'Book the meeting', 'alt') + '</div><div><h2>College coaches</h2><p>See the 2027, 2028 and 2029 classes by position.</p>' + sign('players.html', 'Players board', 'alt') + '</div></div>', 'navy');
    var cur;
    function show(id, up) {
      cur = id;
      var c = D.colleges.filter(function (x) { return x.id === id; })[0]; drawBearings('bg', id);
      $('#now').innerHTML = (c.img ? img('alumni/' + c.img, c.who[0][0], 'al', '', true) : '<span class="al al-i">' + initials(c.who[0][0]) + '</span>') + '<div><h2>' + c.name + '</h2><p>' + c.town + '. ' + c.miles + ' miles ' + DIR[Math.round(c.br / 45) % 8] + '.</p><ul>' + c.who.map(function (w) { return '<li><b>' + w[0] + '</b>, class of ' + w[1] + (w[2] ? '. ' + w[2] : '') + '</li>'; }).join('') + '</ul></div>';
      $$('.cl button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id); });
      if (up) $('.cm .dialbox').scrollIntoView({ block: 'start' });
    }
    $('.cl').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.id, true); });
    /* a tap anywhere in the circle picks the nearest spike by angle. Tapping again where several overlap steps to the next one. */
    $('#bg').addEventListener('click', function (e) {
      var b = this.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 400 - 200, y = (e.clientY - b.top) / b.height * 400 - 200;
      if (Math.sqrt(x * x + y * y) > 200) return;
      var a = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, off = function (c) { var d = Math.abs(c.br - a) % 360; return d > 180 ? 360 - d : d; };
      var best = D.colleges.slice().sort(function (p, q) { return off(p) - off(q); })[0];
      var near = D.colleges.filter(function (c) { return off(c) <= off(best) + 7; }).sort(function (p, q) { return p.br - q.br; }), i = near.map(function (c) { return c.id; }).indexOf(cur);
      show(i < 0 ? best.id : near[(i + 1) % near.length].id);
    });
    show('cwu');
  };

  /* ==================== YEAR ==================== */
  P.year = function () {
    main.innerHTML = '<section class="hero"><div class="wrap hero-in"><div class="hero-say"><h1>The WBA year</h1><p>Tap a month to see your season.</p></div><div class="dialbox">' + dial({ id: 'yr', items: D.year.map(function (y) { return y.s; }), label: 'Month', mid: '<text class="yr-k" x="200" y="190" id="yk"></text><text class="yr-m" x="200" y="230" id="ym"></text>', fs: 22 }) + '</div><article class="find" id="yc" aria-live="polite"></article></div></section>' +
      sec('<div class="wrap"><h2>Front to back</h2><ul class="trail plain">' + [['Mid to late October', 'Off-season training begins, two or three times a week.'], ['March', 'Little League, Pony and high school seasons start.'], ['Late May', 'High school ball ends and the WBA teams come back together.'], ['June and July', 'Games and tournaments. 13U and up aim for at least 35 to 40.'], ['August', 'Teams are off so families can go on vacation.']].map(function (x) { return '<li><div>' + spike + '<span class="tr-d">' + x[0] + '</span><span class="tr-n">' + x[1] + '</span></div></li>'; }).join('') + '</ul></div>') +
      sec(split(img('arizona-bp', 'WBA batting practice on a field in Arizona', 'pic'), '<h2>On the road</h2><p>Most games are close to home, from Everett to Tacoma. Some teams travel to Centralia, Yakima, Spokane, the Tri-Cities, Pullman and Oregon, and 9U to 14U teams have the chance to play in Arizona during Mariners Spring Training.</p>' + sign('teams.html', 'Find your team')), 'mist');
    wire('yr', 12, function (k) {
      var y = D.year[k]; $('#ym').textContent = y.m; $('#yk').textContent = { Train: 'We train in', Play: 'We play in', Rest: 'We rest in' }[y.kind];
      $('#yc').innerHTML = '<div class="find-pic">' + img(y.img, '', '', y.pos || '50% 45%', true) + '</div><div class="find-tag"><b>' + y.m + '</b></div><div class="find-b"><h2 class="h3">' + y.head + '</h2>' + pts(y.pts) + (y.link ? sign(y.link[0], y.link[1]) : '') + '</div>';
    }, new Date().getMonth());
  };

  /* ==================== TRYOUTS / REGISTER / CONTACT ==================== */
  P.tryouts = function () {
    var pre = qs.get('team');
    main.innerHTML = '<section class="hero"><div class="wrap tryh"><div class="hero-say"><h1>Tryouts</h1><p>Private tryouts are available by request for the 2026-27 season. When was your player born?</p></div>' + finder() + '</div></section><div class="ruler" aria-hidden="true"></div>' +
      sec('<div class="wrap book"><div class="book-l"><h2>Ask for a private tryout</h2><p>Coach Ramsower sets them up.</p>' + img('tryouts', 'About sixty players kneel around the mound at a WBA tryout', 'pic', '', true) + '</div><div class="book-r">' +
        sampleForm('<label class="f"><span>Team</span><select name="team"><option>Not sure yet</option>' + D.teams.map(function (t) { return '<option' + (t.id === pre ? ' selected' : '') + '>' + t.name + '</option>'; }).join('') + '</select></label>' + who() + field('Positions', 'pos', 'text', ' placeholder="Shortstop, pitcher"') + '<label class="f"><span>Current team</span><input name="now" autocomplete="off"></label>', 'Send my request', 'Tryout request ready') + '</div></div>') +
      sec('<div class="wrap split top"><div><h2>What to bring</h2>' + pts(['Glove, bat and a baseball cap', 'Molded cleats', 'A water bottle', 'A signed athletic waiver']) + '</div><div><h2>How July went</h2><p>Open tryouts for this season were at the Southwest Athletic Complex in West Seattle.</p>' + pts(['8U and 9U on Monday, July 6', '10U to 12U, then 13U and 14U, on Wednesday, July 8', '15U to 18U on Thursday, July 9']) + '</div></div>', 'navy') +
      sec('<div class="wrap narrow"><h2>What parents ask us</h2>' + D.faq.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>');
    wireFinder(function (name, go) {
      var f = $('.form'), s = f && $('[name=team]', f); if (!s) return;
      s.value = name || 'Not sure yet';
      if (go) { var p = $('[name=player]', f); p.focus({ preventScroll: true }); s.closest('.f').scrollIntoView({ block: 'start' }); }
    });
  };
  P.register = function () {
    main.innerHTML = head('Register', 'For players who have a spot on a 2026-27 team.') +
      sec('<div class="wrap book"><div class="book-l"><h2>Before you start</h2>' + pts(['Know your player\'s baseball age. It is their age on April 30, 2027.', 'Every player needs three forms on file: the WBA waiver, the Go Time Athletics waiver and the concussion form.', 'The club gives you the season price for your age group. It covers 10 months.']) + img('art-wright-14u', 'WBA 14U players and coaches with a championship sign', 'pic') + '</div><div class="book-r">' +
        sampleForm('<label class="f"><span>Team</span><select name="team">' + D.teams.map(function (t) { return '<option>' + t.name + '</option>'; }).join('') + '</select></label>' + who() + '<div class="two">' + field('Positions', 'pos') + field('Jersey number', 'num', 'number', ' min="0" max="99" inputmode="numeric"') + '</div><fieldset><legend>Forms</legend>' + ['WBA athletic waiver', 'Go Time Athletics waiver', 'Concussion form'].map(function (x) { return toggle('', x); }).join('') + '</fieldset><p class="note">No payment is taken on this sample.</p>', 'Finish registration', 'Registration ready') + '</div></div>');
  };
  P.contact = function () {
    main.innerHTML = head('Contact', '', '<p class="huge"><a href="' + tel + '">' + D.phone + '</a></p><p><a href="' + mail + '">' + D.email + '</a></p>') +
      sec('<div class="wrap book"><div class="book-l"><div class="gyms one">' + gymCards('h2') + '</div><p class="note">' + D.hours + '.</p>' + img('turf', 'The open turf and netting inside the gym', 'pic') + '</div><div class="book-r"><h2>Write to us</h2>' +
        sampleForm('<label class="f"><span>What is it about?</span><input name="about" value="' + esc(qs.get('about') || '') + '" placeholder="Lessons, a team, a camp"></label><div class="two">' + field('Your name', 'name', 'text', ' required') + field('Mobile', 'phone', 'tel') + '</div>' + field('Email', 'email', 'email', ' required') + '<label class="f"><span>Message</span><textarea name="msg" rows="5"></textarea></label>', 'Send it', 'Message ready') + '</div></div>');
  };

  /* ==================== COACHES / ABOUT ==================== */
  P.coaches = function () {
    main.innerHTML = head('Coaches', 'The people who will be working with your player. Tap a face to read more.', '<ul class="faces big">' + Object.keys(D.coaches).map(function (k) { return '<li><a href="#' + k + '">' + face(k) + '<span>' + last(D.coaches[k].name) + '</span></a></li>'; }).join('') + '</ul>') +
      sec('<div class="wrap staff">' + Object.keys(D.coaches).map(function (k) {
        var c = D.coaches[k], sk = D.skills.filter(function (s) { return s.coaches.some(function (x) { return x.c === k; }); });
        return '<article id="' + k + '"><div class="staff-p">' + (c.img ? img('coaches/' + c.img, c.name, '', '', true) : '<span>' + initials(c.name) + '</span>') + '</div><div class="staff-h"><h2>' + c.name + '</h2><p class="role">' + c.role + '</p></div><div class="staff-t">' + c.bio.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '<div class="tl">' + sk.map(function (s) { return '<a href="training.html?skill=' + s.id + '">' + s.name + ' lesson</a>'; }).join('') + '</div></div></article>';
      }).join('') + '</div>') +
      sec('<div class="wrap"><h2>Team coaches</h2><ul class="tc">' + D.teams.filter(function (t) { return t.head || t.asst; }).map(function (t) { return '<li><a href="team.html?t=' + t.id + '">' + t.name + '</a><span>' + [t.head, t.asst].filter(Boolean).join(', ') + '</span></li>'; }).join('') + '</ul><p class="note">As listed on the club\'s coaches page.</p></div>', 'mist');
  };
  P.about = function () {
    main.innerHTML = head('About the academy', 'Started in 2020 at Go Time Athletics in Seattle.') +
      sec(split(img('team-2023', 'Fourteen WBA players in white, navy and teal Washington jerseys', 'pic', '', true), '<h2>We train first</h2><p>WBA is a select baseball program built around teaching. Players work with former college and professional ballplayers two or three times a week through the winter, then take it to tournaments in June and July.</p><p>School matters as much. Good grades are a requirement, and we help find tutoring for players who need it.</p><p>We are part of the Washington Athletic Academy, along with Washington Fastpitch Academy and Seattle Volleyball Academy.</p>')) +
      sec('<div class="wrap"><h2>What WBA players get</h2><div class="facts"><div><b>Two gyms, all year</b><span>Georgetown and West Seattle, for team work and on your own time</span></div><div><b>HitTrax</b><span>Exit velocity, launch angle and distance for every player and team</span></div><div><b>Rapsodo</b><span>Pitch by pitch feedback for our 14U to 18U pitchers</span></div><div><b>A weight room</b><span>For our high school and college athletes</span></div></div></div>', 'navy') +
      sec(split(img('turf', 'The open turf at Go Time Athletics', 'pic'), '<h2>A gym the neighborhood uses</h2><p>Camps, Little League teams and school break clinics all happen at Go Time Athletics.</p>' + sign('cages.html', 'See the gyms'), 'rev')) +
      sec(split(img('birthday-cards', 'Dozens of birthday cards made by WBA players', 'pic'), '<h2>Off the field</h2><p>Our players made birthday cards and bookmarks for the Confetti Foundation, and the 11U team presented our athletes\' donations to the West Seattle Food Bank.</p>' + sign('news.html', 'News')), 'mist');
  };

  /* ==================== NEWS / PHOTOS / GEAR ==================== */
  var shot = function (n, alt, cap) { return '<button type="button" class="shot" data-full="' + n + '" data-cap="' + esc(cap) + '">' + img(n, alt, '', '', false, '(min-width: 900px) 280px, 46vw') + '<span>' + cap + '</span></button>'; };
  P.news = function () {
    main.innerHTML = head('News and titles', 'Championship days, signing days and good deeds.') +
      sec('<div class="wrap"><div class="tits">' + D.titles.map(function (t) {
        return '<article' + (t.img ? '' : ' class="nop"') + '>' + (t.img ? '<button type="button" class="tp" data-full="' + t.img + '" data-cap="' + esc(t.t + ' ' + t.what + ', ' + t.y) + '">' + img(t.img, t.alt) + '</button>' : '') + '<div><h2 class="h3">' + t.what + '</h2><p class="ty">' + t.t + ', ' + t.y + '</p>' + (t.d ? '<p>' + t.d + '</p>' : '') + '</div></article>';
      }).join('') + '</div><p class="note">Highlights from the club\'s own site and Facebook page, not every result.</p></div>') +
      sec('<div class="wrap"><h2>More banners</h2><div class="shots">' + D.moreTitles.map(function (m) { return shot(m.img, m.alt, m.cap); }).join('') + '</div></div>', 'mist') +
      sec(split(img('girls-12u', 'Players from both teams together on the field with American and Canadian flags', 'pic'), '<h2>Canada comes to Bar-S</h2><p>The Lady Valkyries came down from Canada to play a friendly tournament at Bar-S Playfield against two WBA all-girls teams.</p>')) +
      sec(split(img('birthday-cards', 'Dozens of birthday cards made by WBA players', 'pic'), '<h2>Birthday cards for the Confetti Foundation</h2><p>The cards and the bookmarks were all made by our players.</p>', 'rev'), 'navy');
  };
  P.photos = function () {
    var L = [['celebration', 'WBA 15U players celebrate at home plate', '15U'], ['team-2023', 'Fourteen WBA players in Washington jerseys', 'WBA players'], ['night-huddle', 'A WBA team huddles under the lights', 'Under the lights'], ['wcp-champs-2024', 'WBA 18U with a champions banner', '18U, West Coast Premier champions, 2024'], ['gsl-champs-2023', 'WBA players hold a champion banner', '16U, GSL champions, 2023'], ['infield', 'Ground ball lines on the turf', 'Ground balls'], ['catching', 'Catchers watch a demonstration', 'Catching clinic'], ['arizona-bp', 'Batting practice on a field in Arizona', 'Batting practice in Arizona'], ['pg-champs-1', 'WBA players with a Perfect Game banner', 'Perfect Game Northwest champions'], ['art-wright-14u', 'WBA 14U with the champions sign', '14U, Art Wright champions, 2022'], ['idaho-champs-2021', 'WBA 16U raise the plaque', '16U, Idaho Border Battle champions, 2021'], ['winter', 'Winter training group', 'Winter training'], ['hittrax', 'Players at the HitTrax screen', 'HitTrax'], ['tryouts', 'Players kneel around the mound', 'Tryouts, 2021'], ['camp', 'Camp group with coaches', 'Camp'], ['first-and-second-13u', 'Two WBA 13U teams with the trophy', 'Two WBA 13U teams after they met in a final'], ['arizona-team', 'A WBA team with its coaches at the field', 'On the road'], ['catching-young', 'Young catchers in full gear', 'Catching clinic']];
    main.innerHTML = head('Photos', 'Tap one to see the whole picture.') + sec('<div class="wrap"><div class="shots">' + L.map(function (x) { return shot(x[0], x[1], x[2]); }).join('') + '</div><p class="note">All from the club\'s own websites and Facebook page.</p></div>');
  };
  P.gear = function () {
    main.innerHTML = head('Gear', 'What the players wear.') + sec('<div class="wrap"><ul class="gear">' + D.gear.map(function (g) { return '<li><div>' + img('gear/' + g.img, g.n) + '</div><b>' + g.n + '</b><span>' + g.p + '</span></li>'; }).join('') + '</ul><p class="note">Prices from the club\'s store page. Socks are sold at the West Seattle gym.</p>' + sign('contact.html?about=Gear', 'Ask about an order') + '</div>');
  };

  /* ---------- lightbox: previous, next, swipe, arrow keys ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-full]'); if (!b) return;
    var all = $$('[data-full]'), i = all.indexOf(b), n = all.length, x0 = null, l = document.createElement('div');
    l.className = 'lb'; l.setAttribute('role', 'dialog'); l.setAttribute('aria-modal', 'true'); l.setAttribute('aria-label', 'Photo');
    l.innerHTML = '<div class="lb-p"></div><p class="lb-c" aria-live="polite"></p><div class="lb-b"><button type="button" data-go="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button><span></span><button type="button" data-go="1" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button><button type="button" class="lb-x">Close</button></div>';
    function put() {
      var c = all[i].dataset; $('.lb-p', l).innerHTML = '<img src="img/' + c.full + '.webp" alt="' + esc(c.cap) + '" draggable="false">';
      $('.lb-c', l).textContent = c.cap; $('.lb-b span', l).textContent = (i + 1) + ' of ' + n;
    }
    function go(d) { i = (i + d + n) % n; put(); }
    function shut() { l.remove(); document.removeEventListener('keydown', key); document.body.classList.remove('lock'); all[i].focus({ preventScroll: true }); all[i].scrollIntoView({ block: 'nearest' }); }
    function key(ev) {
      if (ev.key === 'Escape') shut(); else if (ev.key === 'ArrowLeft') go(-1); else if (ev.key === 'ArrowRight') go(1);
      else if (ev.key === 'Tab') { var f = $$('button', l), k = f.indexOf(document.activeElement); ev.preventDefault(); f[(k + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    }
    l.addEventListener('click', function (ev) { var g = ev.target.closest('[data-go]'); if (g) go(+g.dataset.go); else if (ev.target.closest('.lb-x') || ev.target === l || ev.target.className === 'lb-p') shut(); });
    l.addEventListener('touchstart', function (ev) { x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null; }, { passive: true });
    l.addEventListener('touchend', function (ev) { if (x0 === null) return; var d = ev.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) go(d < 0 ? 1 : -1); });
    document.addEventListener('keydown', key); put();
    document.body.appendChild(l); document.body.classList.add('lock'); $('.lb-x', l).focus();
  });

  P[page]();
  if (location.hash) { var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();

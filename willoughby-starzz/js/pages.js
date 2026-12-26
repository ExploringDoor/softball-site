/* Willoughby Starzz: the inner pages. Each one is a different part of the shirt. Shared parts are in js/site.js. */
(function () {
  var D = window.STARZZ, C = D.club, P = D.photos, page = document.body.dataset.page, q = new URLSearchParams(location.search);
  var U, S; // D.ui and D.draw, there once site.js runs
  var $ = function (s, e) { return (e || document).querySelector(s); }, all = function (s, e) { return [].slice.call((e || document).querySelectorAll(s)); };
  var usd = function (n) { return '$' + String(n).replace(/\B(?=(\d{3})+$)/g, ','); };
  var tel = function (n) { return '<a href="tel:' + n.replace(/\D/g, '') + '">' + n + '</a>'; }, mail = function (a) { return '<a class="mail" href="mailto:' + a + '">' + a + '</a>'; };
  var glue = function (s) { return s.replace(/(\d+u) (?=[A-Z])/g, '$1\u00a0'); }; // 12u Yorko never breaks across two lines
  var won = function (l) { return /champion/i.test(l[1]) || l[3]; }; // the line says champion, or the club's own post does (l[3], see data.js)
  var YEARS = Object.keys(D.trophies).sort().reverse();

  /* the back of the shirt again: collar, the logo at the nape, then the page */
  function back(cls, inside) {
    return '<main><section class="shirt in ' + cls + '"><div class="side back">' + S.yokeBack() + '<div class="on"><a class="nape" href="./" aria-label="Home">' + S.logo('#fff') + '</a>' + inside + '</div></div></section>';
  }
  /* the white sign with the logo, on red pages */
  function sign() { return '<a class="sign" href="./" aria-label="Home">' + S.logo('#012c54') + '</a>'; }
  function line(l) { return '<li class="res' + (won(l) ? ' won' : '') + '" data-by="' + l[2] + '"><span class="t">' + l[0] + '</span><span class="r">' + l[1] + '</span><span class="by">' + l[2] + '</span></li>'; }
  function shot(p, eager) {
    return '<figure class="shot' + (p.small ? ' sm' : '') + (p.w / p.h < 1.1 ? ' tall' : '') + '" style="--r:' + (p.w / p.h).toFixed(3) + '"><button type="button" class="zoom" data-src="' + p.src + '"><img src="' + p.src + '" width="' + p.w + '" height="' + p.h + '"' + (eager ? '' : ' loading="lazy"') + ' alt="' + p.alt + '"></button><figcaption><b>' + p.when + '</b> <span>' + glue(p.say) + '</span>' + '</figcaption></figure>';
  }
  function mine(t) { // this manager's lines, season by season
    return YEARS.map(function (y) {
      return [y, D.trophies[y].filter(function (l) { return t.lines.some(function (k) { k = k.split('@'); return k[0] === l[2] && (!k[1] || k[1] === y); }); })];
    });
  }
  function season(y) { return y === '2027' ? 'Fall 2026 so far' : 'Fall ' + (y - 1) + ' to summer ' + y; } // the club files its fall results under the next year
  var V = {}, GO = {};

  /* ---------- teams: the folded pile ---------- */
  /* One folded shirt, front side up: sleeves tucked behind, collar, the club's label in the neck. 300 units wide; it is cut off at the bottom of its row. */
  function folded() {
    var N = 'M88 9C95 40 122 50 150 50C178 50 205 40 212 9', B = 'M91 10C108 15.5 128 18 150 18C172 18 192 15.5 209 10';
    return '<svg class="cloth" viewBox="0 0 300 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path class="under" d="M88 3.6L18 13.6Q3 16 2.4 38V60H297.6V38Q297 16 282 13.6L212 3.6Z"/>' +
      '<path class="cl" d="M88 9L18 19Q4 21 3 36V300H297V36Q296 21 282 19L212 9C205 40 178 50 150 50C122 50 95 40 88 9Z"/><path class="edge" d="M86 9.4L18 19Q4 21 3.6 36V300M214 9.4L282 19Q296 21 296.4 36V300"/>' +
      '<path class="seam" d="M37 17C29 60 27 130 29 300M263 17C271 60 273 130 271 300"/><path class="st" d="M41 17C33 60 31 130 33 300M259 17C267 60 269 130 267 300"/>' +
      '<path class="in" d="' + N + 'C190 15 172 18 150 18C128 18 110 15 88 9Z"/><path class="band" d="' + B + '"/><path class="ticks" d="' + B + '"/>' +
      '<rect x="131" y="20.5" width="38" height="17" fill="#fff"/><svg x="134" y="23.5" width="32" height="11" viewBox="122 210 1765 552"><use href="#starzz-navy"/></svg>' +
      '<path class="band" d="' + N + '"/><path class="ticks" d="' + N + '"/><path class="st" d="M81 10C89 47 119 58 150 58C181 58 211 47 219 10"/></svg>';
  }
  V.teams = function () {
    var mark = function (c) { return S.logo(c).replace(/^<svg[^>]*>|<\/svg>$/g, ''); };
    return '<main class="shelf"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="starzz-navy">' + mark('#012c54') + '</g><g id="starzz-white">' + mark('#fff') + '</g></defs></svg>' + sign() +
      '<h1>Twelve shirts, <span class="nw">8u to Over 18</span></h1><p class="lead">One shirt for every team this season. Pull hers out of the pile.</p><ul class="pile">' +
      D.teams.map(function (t, i) {
        var n = t.name.split(' '), hue = /White|Red|Blue/.test(t.name) ? n.pop() : '';
        return '<li style="--w:' + (76 + i * 24 / 11).toFixed(1) + '%"><a href="team-' + t.id + '.html" data-team="' + t.id + '">' + folded() + '<span class="strip"><span class="stick"><b>' + n.join(' ') + '</b>' + (hue ? '<i class="' + hue + '">' + hue + '</i>' : '') + '</span><span class="who-has"><strong>' + t.mgr + '</strong><small>' + (t.born ? 'Born ' + t.born : 'Out of 18u, still playing') + '</small></span></span>' +
          '<span class="chest-in"><svg viewBox="122 210 1765 552" aria-hidden="true"><use href="#starzz-white"/></svg></span></a></li>';
      }).join('') + '</ul><div class="plank"><p>Not sure of her size? The year on the shirt is the birth year, but September to December birthdays can land a size down.</p><a class="ink inv" href="tryouts.html">Find her size</a></div></main>' +
      '<section class="ref"><h2>Born September 2009 to August 2010?</h2><p>Write to Jamie Eck, who has 15u White and the 17u.<br>' + mail(C.email) + '</p></section>';
  };
  /* A tap pulls the shirt up out of the pile, the logo comes out on its chest, and her team page opens. */
  GO.teams = function () {
    var pile = $('.pile'), going;
    function rest() { clearTimeout(going); going = 0; all('.pulled', pile).forEach(function (l) { l.classList.remove('pulled'); }); }
    document.addEventListener('touchstart', function () {}, { passive: true }); // so a finger on a shirt lifts it on an iPhone too
    pile.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); if (going) return; // the first shirt she grabs is the one
      try { sessionStorage.setItem('pulled', a.dataset.team); } catch (x) {}
      if (U.calm) { location.href = a.href; return; }
      a.parentNode.classList.add('pulled');
      going = setTimeout(function () { location.href = a.href; going = setTimeout(rest, 4000); }, 340);
    });
    addEventListener('pageshow', rest); // back from a team page: the pile is neat again
  };
  /* Arriving from the pile: the shirt is shaken open. */
  GO.team = function () {
    var id; try { id = sessionStorage.getItem('pulled'); sessionStorage.removeItem('pulled'); } catch (x) {}
    if (id === document.body.dataset.team && !U.calm) $('.jersey h1').classList.add('open-up');
  };

  /* ---------- one team: her shirt back ---------- */
  V.team = function () {
    var i = D.teams.findIndex(function (x) { return x.id === document.body.dataset.team; }), t = D.teams[i], n = t.name.split(' '), hue = /White|Red|Blue/.test(t.name) ? n.pop() : '', num = n.join(' ');
    var ph = Object.keys(P).map(function (k) { return P[k]; }).filter(function (p) { return p.team === t.id; }), first = 1;
    var seasons = mine(t).map(function (s) {
      var y = s[0], pics = ph.filter(function (p) { return !p.after && p.season == y; });
      if (!s[1].length && !pics.length) return '';
      var h = '<h2 class="yr"><span>' + y + '</span><small>' + season(y) + '</small></h2>';
      h += pics.map(function (p) { var o = shot(p, first); first = 0; return o; }).join('');
      if (s[1].length) h += '<ul class="results">' + s[1].map(function (l) {
        var a = ph.filter(function (p) { return p.after && p.after[0] == y && p.after[1] === l[0]; });
        return line(l) + (a.length ? '<li class="pic">' + a.map(function (p) { var o = shot(p, first); first = 0; return o; }).join('') + '</li>' : '');
      }).join('') + '</ul>';
      return h;
    }).filter(Boolean);
    var next = D.next.filter(function (s) { return s.id !== 'winter' || t.age < 10; }).map(function (s) {
      var open = s.id === 'tryouts', div = open ? 'The whole club' : s.id === 'winter' ? s.team : /18$/.test(t.div) ? t.div : t.div + ' division';
      return '<li class="stop"><a class="line" href="' + s.link[0].split('#')[0] + '">' + (open ? '' : '<span class="m">' + s.m + '</span>') + '<span class="words"><span class="big">' + (open ? '<span>Tryouts, July and August</span>' : '<span class="city">' + s.city + '</span> <span class="did">' + (s.id === 'winter' ? '9 to Mar 13' : s.did) + '</span>') + '</span><span class="small"><span>' + s.event + '</span> <span class="team">' + div + '</span></span></span><span class="end plain"><span class="tagword">' + (s.id === 'winter' ? 'Sign up' : s.id === 'tryouts' ? 'Try out' : 'At home') + '</span></span></a></li>';
    }).join('');
    var spon = D.sponsors.filter(function (s) { return s[0] === t.backed; })[0];
    function size(d) { return D.teams[i + d].age === t.age ? 'Same size' : d > 0 ? 'One size up' : 'One size down'; }
    return back('jersey' + (seasons.length ? '' : ' bare'), '<h1><span class="plate' + (t.plate.length > 8 ? ' long' : '') + '">' + t.plate.replace(' ', '<br>') + '</span> <span class="num' + (num.length > 4 ? ' wide' : '') + '">' + num + '</span>' + (hue ? ' <span class="hue ' + hue + '">' + hue + '</span>' : '') + '</h1>' +
      '<p class="mgr-line">' + (/ and /.test(t.mgr) ? 'Managers ' : 'Manager ') + '<b>' + t.mgr + '</b>' + (t.born ? '. Born ' + t.born : '') + '.</p><p class="mgr-note">' + t.note + '</p>' +
      '<div class="cols"><div>' + seasons.join('') + (seasons.length ? '' : '<h2 class="yr"><span>Club dates <b>2027</b></span></h2><ul class="stops">' + next + '</ul>') + '</div>' +
      '<div class="side-col">' + (seasons.length ? '<h2 class="yr"><span>Club dates <b>2027</b></span></h2><ul class="stops">' + next + '</ul>' : '') +
      (spon ? '<div class="backed"><h2>Who backed ' + glue(spon[0].replace('/', ' and ')) + ' last season</h2><p>' + spon[1].join(', ').replace(/(Mr|Dr)\. /g, '$1.\u00a0') + '.</p></div>' : '') +
      '<div class="join"><h2>Is there a spot on ' + glue(t.name) + '?</h2><p>Ask ' + t.mgr + '.<br>' + mail(t.email) + '</p><a class="ink" href="tryouts.html?team=' + t.id + '#ask">Ask about ' + t.name + '</a></div></div></div>' +
      '<nav class="sizes" aria-label="Other teams">' + (i ? '<a href="team-' + D.teams[i - 1].id + '.html"><small>' + size(-1) + '</small>' + D.teams[i - 1].name + '</a>' : '<a href="winter-training.html"><small>Before 8u</small>Winter training</a>') +
      (D.teams[i + 1] ? '<a href="team-' + D.teams[i + 1].id + '.html"><small>' + size(1) + '</small>' + D.teams[i + 1].name + '</a>' : '<a href="starzz-for-life.html"><small>After that</small>Starzz for Life</a>') + '</nav>') + '</main>';
  };

  /* ---------- tryouts: the label sewn inside the collar ---------- */
  V.tryouts = function () {
    var rows = [], y, a;
    for (a = 8; a <= 18; a++) { y = 2026 - a; rows.push([a === 8 ? 'Sep ' + (y - 1) + ' to Aug ' + (y + 1) : 'Sep ' + (y - 1) + ' to Aug ' + y, a]); }
    return '<main class="try"><section class="collar" id="top"><svg class="yoke" viewBox="-380 0 760 300" aria-hidden="true">' + S.yokeFront().replace(/^<svg[^>]*>/, '').replace(/<rect x="-31"[\s\S]*$/, '') + '</svg>' +
      '<div class="label"><a class="label-logo" href="./" aria-label="Home">' + S.logo('#012c54') + '</a><h1>Find her size</h1>' + U.born() +
      '<div class="ans" aria-live="polite"></div></div><div class="ask-wrap" id="ask"><div class="ask-box"><h2 class="ask-h">Ask about a spot</h2><p class="to"></p><form>' +
      U.field('girl', 'Her first name', { half: 1 }) + U.field('you', 'Your name', { half: 1, auto: 'name' }) + U.field('reach', 'Phone or email, whichever you answer') + U.field('plays', 'Her team now, and her position', { need: 0, long: 1 }) +
      '<button class="ink" type="submit">Ask about a spot</button></form></div></div></section>' +
      '<section class="when"><h2>Tryouts are in July and August</h2><div><p>The whole club tries out then, every size, for the next summer. In 2026 it was July 14, 15, 16, 27 and 29. The 2027 dates go up here as soon as they are set.</p><p>Moving to town in the middle of a season? Do not wait for July. Ask her manager what is open.</p></div></section>' +
      '<section class="chart"><h2>The whole chart, 2026-2027</h2><table><thead><tr><th>Born</th><th>Size</th><th>Manager</th></tr></thead><tbody>' + rows.map(function (r) {
        var t = D.teams.filter(function (x) { return x.age === r[1]; });
        return '<tr><td>' + r[0] + '</td><td class="sz-c">' + (t.length ? r[1] + 'u' : r[1]) + '</td><td>' + (t.length ? t.map(function (x) { return '<a href="team-' + x.id + '.html">' + x.mgr + (t.length > 1 ? ', ' + x.name.split(' ').pop() : '') + '</a>'; }).join('<br>') : 'Ask Jamie Eck') + '</td></tr>'; }).join('') +
      '<tr><td>Before Sep 2007</td><td class="sz-c">Over 18</td><td><a href="team-over-18-blue.html">Mark Pasqualone, Blue</a><br><a href="team-over-18-red.html">Dan Andow, Red</a></td></tr></tbody></table></section></main>';
  };
  GO.tryouts = function () {
    var ans = $('.ans'), form = $('.ask-box form'), h = $('.ask-h'), to = $('.to'), b = $('[type=submit]', form), who = C.president, one = D.teams.filter(function (x) { return x.id === q.get('team'); })[0];
    function name() { var v = form.girl.value.trim().split(' ')[0]; var n = $('.nm-out'); if (n) n.textContent = v || ''; }
    function say(size, txt, extra) { ans.innerHTML = '<div class="tag-row"><span>Size</span><b class="big-size' + (size.length > 4 ? ' wide' : '') + '">' + size + '</b></div><label class="tag-row" for="f-girl"><span>Name</span><i class="nm-out"></i></label><div class="tag-say">' + txt + '</div>' + (extra || ''); name(); }
    function aim(key, people) { who = people; h.textContent = b.textContent = 'Ask about ' + key; to.textContent = 'This goes to ' + people + '.'; }
    U.wire($('.label'), function (r) {
      if (!r && one) { say(one.name.replace(/ (White|Red|Blue)$/, ''), '<p>' + one.name + (one.born ? ', born ' + one.born : '') + '. Pick her birthday to be sure.</p>' + U.people({ age: one.age, teams: [one] })); aim(one.name, one.mgr); return; }
      if (!r) { say('?', '<p>Tryouts are in July and August. Start with her birthday and the label fills itself in, straight off the club’s chart for this season.</p>'); aim('a spot', C.president); return; }
      say(r.size, '<p>' + r.say + '</p>' + U.people(r), r.age >= 7 && r.age <= 9 ? '<p class="tag-say"><a href="winter-training.html">Winter training for girls 7 to 9 starts January 9.</a></p>' : '');
      aim(r.teams.length ? r.key : r.age === 6 ? 'next summer' : r.age < 6 ? 'later on' : 'a spot', r.teams.length ? r.teams.map(function (x) { return x.mgr; }).join(' and ') : C.president);
    });
    form.girl.oninput = name;
    if (q.get('m')) { $('.bm').value = q.get('m'); $('.by').value = q.get('y'); $('.bm').onchange(); }
    U.sample(form, function () { return 'This is a sample site, so nothing was sent. On the real one, ' + who + ' would have your note about ' + form.girl.value.trim() + ' right now.'; });
  };

  /* ---------- winter training: the long sleeve ---------- */
  V.winter = function () {
    var W = D.winter, y = 66, last = '', s = '', sd = '';
    W.dates.forEach(function (d) {
      if (d[0] !== last) { y += last ? 32 : 0; s += '<text class="mo" x="80" y="' + y + '">' + d[0].slice(0, 3) + '</text>'; y += 47; last = d[0]; } else y += 52;
      s += '<text x="80" y="' + y + '">' + d[1] + '</text>';
    });
    var end = y + 26, ribs = '';
    for (var k = 0; k <= 12; k++) ribs += 'M' + (39 + k * 6.9) + ' ' + (end + 3) + 'L' + (42 + k * 6.35) + ' ' + (end + 45);
    return '<main class="cold-page">' + sign() + '<section class="sleeve-row"><div class="facts"><h1>Winter training</h1><p class="who-for">Girls 7 to 9</p>' +
      '<p>Ten Saturdays,<br>January 9 to March 13,<br>' + W.time + '</p><p>' + W.where + ', ' + W.town + '</p><p class="price">' + usd(W.price) + '</p><p>for all ten. First ' + W.spots + ' girls, then it is full.</p><a class="ink inv" href="#sign">Save her a spot</a></div>' +
      '<svg class="sleeve" viewBox="0 0 160 ' + (end + 52) + '" role="img" aria-label="The ten Saturdays, printed down the sleeve: January 9, 16, 23, 30, February 6, 13, 20, 27, March 6 and 13"><path class="cl" d="M-20 -80H182L128 ' + end + 'H34Z"/><path class="rib" d="M36 ' + end + 'H126L121 ' + (end + 48) + 'H40Z"/><path class="ribs" d="' + ribs + '"/><path class="st" d="M34 ' + (end - 6) + 'H129"/><path class="st" d="M-13 -80L41 ' + (end - 6) + '"/>' + s + '</svg><div class="weeks"><h2>Hitting<br>Pitching<br>Catching<br>Fielding</h2><p>A different skill every week. Starzz coaches and players run it.</p><a href="winter-training-2027.ics" download>Put all ten Saturdays in your phone</a></div></section>' +
      '<section class="sign-up" id="sign"><div class="ask-box"><h2>Save her a spot</h2><form><div class="kids"><div class="girls"></div><button type="button" class="add">Add her sister</button></div>' +
      '<fieldset><legend>You</legend>' + U.field('you', 'Your name', { auto: 'name' }) + U.field('email', 'Email', { type: 'email', half: 1, auto: 'email' }) + U.field('phone', 'Phone', { type: 'tel', half: 1, auto: 'tel' }) + '</fieldset>' +
      '<p class="sum" aria-live="polite"></p><button class="ink" type="submit">Sign up</button></form></div></section></main>';
  };
  GO.winter = function () {
    var W = D.winter, box = $('.girls'), form = $('.sign-up form'), add = $('.add'), sum = $('.sum'), n = 0;
    /* The club prints "girls 7 to 9". She can go in when she is 7 to 9 on January 9 or 7 to 9 on the club's chart. We ask for the month, not the day, so a January girl may be either age. */
    function fits(r, m, y) {
      var hi = 2027 - y - (m > 1 ? 1 : 0), lo = 2026 - y, ok = (hi >= 7 && lo <= 9) || (r.age >= 7 && r.age <= 9), wait = 7 - hi;
      if (!ok) return [0, hi < 7 ? 'This one is for girls 7 to 9. Come back ' + (wait > 1 ? 'in ' + ['', '', 'two', 'three', 'four', 'five', 'six'][wait] + ' winters.' : 'next winter.') : 'She is a little old for this one.' + (r.teams.length ? ' Her team would be ' + r.key + '.' : '')];
      if (r.age > 9 || (m > 1 && hi > 9) || (m === 1 && hi < 8)) return [1, 'She is right on the edge. Send it, and we will tell you.'];
      return [1, m === 1 ? 'She has a birthday in January, that is fine.' : 'Good, she is ' + hi + ' when it starts.'];
    }
    function girl() {
      n++;
      box.insertAdjacentHTML('beforeend', '<fieldset class="girl"><legend>' + (n > 1 ? '<button type="button" class="drop">Take her off</button>' : '') + '<span>' + (n > 1 ? 'Girl ' + n : 'Her') + '</span></legend>' + U.field('girl' + n, 'First name', { half: 1 }) + U.field('size' + n, 'Shirt size', { half: 1, pick: W.shirts }) + U.born() + '<p class="old" aria-live="polite"></p>' + U.field('played' + n, 'What has she played?', { pick: W.played }) + '</fieldset>');
      var g = box.lastChild, old = $('.old', g);
      U.wire(g, function (r, m, y) { var f = r ? fits(r, m, y) : [1, '']; old.textContent = f[1]; g.dataset.out = f[0] ? '' : 1; });
      var d = $('.drop', g); if (d) d.onclick = function () { g.remove(); n--; number(); count(); };
      count();
    }
    function number() { // after one is taken off, the rest are Girl 2, Girl 3 again, and so are their fields
      all('.girl').forEach(function (g, i) {
        i++; $('legend span', g).textContent = i > 1 ? 'Girl ' + i : 'Her';
        all('[name]', g).forEach(function (f) { var was = f.id; f.name = f.name.replace(/\d+$/, i); f.id = 'f-' + f.name; $('label[for="' + was + '"]', g).htmlFor = f.id; });
      });
    }
    function count() { var k = all('.girl').length; add.hidden = k > 2; sum.innerHTML = '<span>' + (k > 1 ? k + ' girls' : '1 girl') + ', ten Saturdays</span><b>' + usd(k * W.price) + '</b><small>You pay nothing now. The club writes to you about payment after you sign up.</small>'; }
    add.onclick = function () { girl(); };
    girl();
    U.sample(form, function () { return 'This is a sample site, so nothing was sent. On the real one, ' + all('[name^=girl]', form).map(function (x) { return x.value.trim(); }).join(' and ') + ' would be on the list for January 9.'; },
      function () { return all('.girl').some(function (g) { return !$('.bm', g).value || !$('.by', g).value; }) ? 'Pick the month and year she was born.' : all('.girl').some(function (g) { return g.dataset.out; }) ? 'This one is for girls 7 to 9.' : ''; });
  };

  /* ---------- our tournaments: the order slip ---------- */
  V.tournaments = function () {
    var home = []; YEARS.forEach(function (y) { D.trophies[y].forEach(function (l) { if (/Starzz/.test(l[0]) && won(l)) home.push([y, l]); }); });
    return back('meet', '<h1>Two weekends in June</h1>' + D.events.map(function (e) {
      var a = +e.days.split(' ')[0];
      return '<div class="ev"><p class="days" aria-label="June ' + e.days + '"><i>' + a + '</i><i>' + (a + 1) + '</i><i>' + (a + 2) + '</i></p><h2>' + e.name + '</h2><p>June ' + e.days + ', 2027. Register until ' + e.until + '.</p></div>';
    }).join('') + '<ul class="deal"><li>Rings for first and second</li><li>MVPs in pool play</li><li>Four games at least</li><li>No gate fee, no parking fee</li><li>Two USSSA certified umpires at every game</li><li>A USSSA qualifier, both weekends</li><li>Friday games start at 6:00 pm</li></ul>')
      .replace('</div></div></section>', '</div></div><div class="hem"><a class="ink" href="#slip">Enter your team</a><p class="ask-p">$625 a team<br>$500 for 8u</p></div></section>') +
      '<section class="slip-wrap" id="slip"><div class="ask-box slip"><div class="slip-l"><h2>Enter your teams</h2><p class="hint">How many teams in each size?</p><table><thead><tr><th><span class="sr">Division</span></th>' + D.events.map(function (e) { return '<th scope="col">June<br>' + e.days + '</th>'; }).join('') + '</tr></thead><tbody>' +
      D.divisions.map(function (d, i) { return '<tr><th scope="row">' + d + '<small>' + usd(i ? D.fee.base : D.fee.u8) + '</small></th>' + D.events.map(function (e) {
        return '<td><span class="step" data-e="' + e.id + '" data-d="' + d + '"><button type="button" aria-label="One less ' + d + ' team, ' + e.name + '">&minus;</button><output>0</output><button type="button" aria-label="One more ' + d + ' team, ' + e.name + '">+</button></span></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><div class="slip-r">' +
      '<div class="total" aria-live="polite"></div><form>' + U.field('team', 'Team name') + U.field('mgr', 'Manager', { auto: 'name', half: 1 }) + U.field('town', 'City and state', { half: 1 }) + U.field('phone', 'Phone', { type: 'tel', half: 1, auto: 'tel' }) + U.field('email', 'Email', { type: 'email', half: 1, auto: 'email' }) + U.field('sanction', 'USSSA sanction number', { need: 0 }) +
      '<button class="ink" type="submit">Enter</button><p class="pay">The fee goes to Willoughby Baseball League, by check, Venmo or card. Bring birth certificates and rosters at least an hour before your first game.</p></form></div></div></section>' +
      '<section class="where"><h2>Where you will play</h2><p>All in Willoughby. Restrooms have running water.</p><ul>' + D.fields.map(function (f) { return '<li><a href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(f[0] + ', ' + f[1] + ', Willoughby, OH 44094') + '" rel="noopener"><b>' + f[0] + '</b><span>' + f[1] + '</span>' + (f[2] ? '<em>Food on site</em>' : '') + '</a></li>'; }).join('') + '</ul></section>' +
      '<section class="fine-print"><div><h2>House rules</h2><p>From our 2025 rules sheet. Ask Mark Pasqualone what changes for 2027.</p><ul>' + D.rules2025.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>' +
      '<div><h2>Ask Mark Pasqualone</h2><p>Mark runs both weekends and answers for everything on this page.<br>' + tel(C.tournPhone) + '<br>' + mail(C.tournEmail) + '</p><p>The USSSA pages: ' + D.events.map(function (e) { return '<a href="' + e.url + '" rel="noopener">' + e.name + '</a>'; }).join(' and ') + '.</p></div></section>' +
      '<section class="kept-home"><h2>Some of the rings stay in town</h2><ul class="results">' + home.map(function (h) { return line(h[1]).replace('class="res', 'class="res dated').replace('<span class="t">', '<b class="when-y">' + h[0] + '</b><span class="t">'); }).join('') + '</ul></section></main>';
  };
  GO.tournaments = function () {
    var F = D.fee, box = $('.total'), form = $('.slip form'), btn = $('[type=submit]', form), n = {};
    function sum() {
      var tot = 0, teams = 0, h = '';
      D.events.forEach(function (e) {
        var k = 0, m = 0, off; D.divisions.forEach(function (d, i) { var c = n[e.id + d] || 0; k += c; m += c * (i ? F.base : F.u8); });
        if (!k) return; off = k >= F.from ? k * F.off : 0; tot += m - off; teams += k;
        h += '<p><span>' + e.name + ', ' + k + (k > 1 ? ' teams' : ' team') + '</span><span>' + usd(m) + '</span></p>' + (off ? '<p class="off"><span>' + k + ' teams, $50 off each</span><span>less ' + usd(off) + '</span></p>' : '');
      });
      box.innerHTML = (h || '<p><span>Nothing on the slip yet. Three or more teams from one club take $50 off each.</span></p>') + '<p class="tot"><span>Total</span><b>' + usd(tot) + '</b></p>';
      btn.textContent = teams ? 'Enter ' + teams + (teams > 1 ? ' teams' : ' team') : 'Enter'; sum.n = teams;
    }
    all('.step').forEach(function (s) {
      var k = s.dataset.e + s.dataset.d, b = all('button', s), o = $('output', s);
      function set(v) { n[k] = Math.max(0, Math.min(9, v)); o.textContent = n[k]; s.classList.toggle('has', n[k] > 0); sum(); }
      b[0].onclick = function () { set((n[k] || 0) - 1); }; b[1].onclick = function () { set((n[k] || 0) + 1); };
    });
    sum();
    U.sample(form, function () { return 'This is a sample site, so nothing was sent. On the real one, Mark Pasqualone would have ' + form.team.value.trim() + ' down for ' + (sum.n > 1 ? sum.n + ' teams' : 'one team') + ', ' + $('.tot b').textContent + '.'; },
      function () { return sum.n ? '' : 'Put at least one team on the slip first.'; });
  };

  /* ---------- trophy case: the longest shirt ---------- */
  V.trophies = function () {
    var n = {}; YEARS.forEach(function (y) { D.trophies[y].forEach(function (l) { var m = l[2].split(' ').pop(); n[m] = (n[m] || 0) + 1; }); });
    var names = Object.keys(n).sort(function (a, b) { return n[b] - n[a] || (a < b ? -1 : 1); });
    return back('case', '<h1>Trophy case</h1><p class="key">Six seasons, 69 lines. The <b>red</b> ones we won.</p><p class="pick"><label for="whose">Show</label><select id="whose"><option value="">every team</option>' + names.map(function (m) { return '<option value="' + m + '">' + m + ' teams, ' + n[m] + '</option>'; }).join('') + '</select></p>' +
      '<div class="years">' + YEARS.map(function (y) { return '<section id="y' + y + '"><h2 class="yr"><span>' + y + '</span><small>' + season(y) + '</small></h2><ul class="results">' + D.trophies[y].map(line).join('') + '</ul></section>'; }).join('') + '</div>')
      .replace('</div></div></section>', '</div></div><nav class="hem jump" aria-label="Seasons">' + YEARS.map(function (y) { return '<a href="#y' + y + '">' + y + '</a>'; }).join('') + '</nav></section>') + '</main>';
  };
  GO.trophies = function () {
    var s = $('#whose'), box = $('.years'), key = $('.key'), was = key.innerHTML;
    s.onchange = function () {
      var c = 0, w = 0; box.classList.toggle('some', !!s.value);
      all('.res', box).forEach(function (l) { var on = !s.value || l.dataset.by.split(' ').pop() === s.value; l.classList.toggle('mine', on && !!s.value); if (on) { c++; if (l.classList.contains('won')) w++; } });
      all('section', box).forEach(function (x) { x.classList.toggle('none', !!s.value && !$('.mine', x)); });
      all('.jump a').forEach(function (a) { a.hidden = $(a.getAttribute('href')).classList.contains('none'); });
      key.innerHTML = s.value ? c + (c > 1 ? ' lines' : ' line') + ' for ' + s.value + ' teams' + (w ? ', <b>' + w + ' in red</b>.' : '.') : was;
    };
    all('.jump a').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); scrollTo({ top: $(a.getAttribute('href')).getBoundingClientRect().top + scrollY - 8, behavior: U.calm ? 'auto' : 'smooth' }); }; });
  };

  /* ---------- Starzz for Life: the rail ---------- */
  // newest first, so the page opens on the girls everybody still knows
  function LIFE() { return D.life.slice().reverse(); }
  V.life = function () {
    return '<main class="life">' + sign() + '<h1>Starzz for Life</h1><p class="lead">Seven years in a row with us, or more, and then she aged out. We have given it since 2012. These are all 34.</p>' +
      '<div class="string"><button type="button" class="nudge back-up" aria-label="Newer passes"></button><button type="button" class="nudge" aria-label="Older passes"></button><div class="rail" tabindex="0" aria-label="34 passes, swipe sideways">' + LIFE().map(function (c) { return c[1].map(function (n) { return '<div class="hang" data-y="' + c[0] + '">' + S.pass(n, c[0], 'button') + '</div>'; }).join(''); }).join('') + '</div></div><p class="flip-hint">Tap a pass to see who left with her.</p>' +
      '<p class="tabs">' + LIFE().map(function (c) { return '<button type="button" data-y="' + c[0] + '">' + c[0] + '</button>'; }).join('') + '</p>' +
      '<section class="first-ones"><div><h2>The Original Starzz</h2><p>The players from the very first Starzz team that aged out.</p></div><p class="names">' + D.originals.map(function (n) { return '<span>' + n + '</span>'; }).join(' ') + '</p></section>' +
      '<section class="mfl"><div><h2>Managers for Life</h2><p>Mark Pasqualone got the last one in 2020 and never left: Over 18 Blue, and both tournaments.</p></div><ul>' + D.managersForLife.map(function (m) { return '<li><b>' + m[0] + '</b><i>' + m[1] + '</i></li>'; }).join('') + '</ul></section></main>';
  };
  GO.life = function () {
    var rail = $('.rail'), hangs = all('.hang'), tabs = all('.tabs button'), tick;
    var want, nud = all('.nudge'), wide = function () { return innerWidth >= 900; };
    function mark() {
      var box = rail.getBoundingClientRect(), at = wide() ? box.left + parseFloat(getComputedStyle(rail).paddingLeft) + 130 : box.left + rail.clientWidth / 2;
      var y = want || hangs.reduce(function (a, h) { var r = h.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - at); return d < a[0] ? [d, h] : a; }, [1e9])[1].dataset.y;
      tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.y === y); });
      nud[0].disabled = rail.scrollLeft < 4; nud[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
    }
    function to(h, how) {
      var pad = parseFloat(getComputedStyle(rail).paddingLeft);
      var x = wide() ? h.offsetLeft - pad + (h === hangs[0] ? 0 : 20) : h.offsetLeft - (rail.clientWidth - h.offsetWidth) / 2, far = x - rail.scrollLeft;
      if (Math.abs(far) > 1200) rail.scrollTo({ left: x - (far > 0 ? 700 : -700), behavior: 'instant' }); // no long ride past thirty girls
      rail.scrollTo({ left: x, behavior: how || (U.calm ? 'auto' : 'smooth') });
    }
    rail.addEventListener('scroll', function () { clearTimeout(tick); tick = setTimeout(mark, 60); });
    ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(function (e) { rail.addEventListener(e, function () { want = 0; }, { passive: true }); });
    tabs.forEach(function (t) { t.onclick = function () { want = t.dataset.y; mark(); to(hangs.filter(function (h) { return h.dataset.y === want; })[0]); }; });
    nud.forEach(function (b, i) { b.onclick = function () { want = 0; rail.scrollBy({ left: (i ? 1 : -1) * 900, behavior: U.calm ? 'auto' : 'smooth' }); }; });
    all('.pass', rail).forEach(function (p) {
      var card = $('.card', p), front = card.innerHTML, y = +p.parentNode.dataset.y, me = $('.name', p).textContent, busy;
      var cls = D.life.filter(function (c) { return c[0] === y; })[0][1].filter(function (n) { return n.replace(' ', '') !== me; });
      p.setAttribute('aria-label', $('.name', p).firstChild.textContent + ' ' + $('.sur', p).textContent + ', ' + y);
      p.onclick = function (e) {
        if (U.again(e, p) || busy) return; busy = 1;
        var turned = p.classList.contains('back');
        card.classList.add('thin');
        setTimeout(function () {
          p.classList.toggle('back', !turned);
          card.innerHTML = turned ? front : '<span class="hole"></span><span class="with">' + (cls.length ? 'With ' + $('.name', p).firstChild.textContent + ' in ' + y : y) + '</span><span class="cls">' + (cls.length ? cls.join('<br>') : y === 2012 ? 'The first one ever.' : 'The only one that year.') + '</span>';
          card.classList.remove('thin'); setTimeout(function () { busy = 0; }, 140);
        }, U.calm ? 0 : 130);
      };
    });
    to(hangs[wide() ? 0 : 1], 'instant'); mark();
  };

  /* ---------- photos ---------- */
  V.photos = function () {
    var o = ['nationals', 'paws', 'trophy', 'series', 'dugout', 'stadium', 'mash15', 'mash17', 'drip', 'porter', 'pumpkin', 'club'];
    return '<main class="prints"><a class="nape" href="./" aria-label="Home">' + S.logo('#fff') + '</a><h1 class="sr">Photos</h1>' + shot(P.rainbow, 1).replace('class="shot', 'class="shot bow') + '<div class="wall">' + o.map(function (k, i) { return (i % 2 ? '' : '<div class="pair">') + shot(P[k]) + (i % 2 ? '</div>' : ''); }).join('') + '</div></main>';
  };

  /* ---------- spirit wear: the front of the shirt ---------- */
  V.wear = function () {
    return '<main><section class="shirt in front-side"><div class="side">' + S.yokeFront() + '<div class="on"><div class="chest"><a href="./" aria-label="Home">' + S.logo('#fff') + '</a></div><h1>Get the shirt</h1></div></div><div class="hem"></div></section>' +
      '<section class="tags"><p>Our shop is run by ' + D.wearShop.name + ' in ' + D.wearShop.town + '. Everything is made when you order it, in 7 to 10 business days. Shipping is $8.95 flat, or pick it up. No returns, so measure her first.</p><ul>' + D.wear.map(function (w) { return '<li><a href="' + C.shop + '" rel="noopener"><span>' + w[0] + '</span><b>$' + w[1] + (w[2] ? ' to $' + w[2] : '') + '</b></a></li>'; }).join('') + '</ul><p class="go-shop"><a class="ink" href="' + C.shop + '" rel="noopener">Open the shop</a><span>Shop phone ' + tel(D.wearShop.phone) + '</span></p></section></main>';
  };

  /* ---------- sponsors: the block at the bottom of the back ---------- */
  V.sponsors = function () {
    var seen = {}, names = []; D.sponsors.forEach(function (s) { s[1].forEach(function (n) { if (!seen[n] && D.mvp.indexOf(n) < 0) { seen[n] = 1; names.push(n); } }); });
    return '<main class="spon"><a class="flat-logo" href="./" aria-label="Home">' + S.logo('#012c54') + '</a><h1>They help pay for tournament fees, gear and training</h1><div class="tail"><p class="mvps">' + D.mvp.map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</p><p class="block">' + names.map(function (n, i) { return '<span' + (n.length > 34 ? ' class="long"' : '') + '>' + n + (i < names.length - 1 ? '<i>/</i>' : '') + '</span>'; }).join(' ') + '</p><p class="season">2025-2026 season. The three big ones are the 2026 sponsors from our home page.</p></div>' +
      '<section class="pack"><h2>Get your name on the back</h2><div class="ask-box"><p>These are the 2026 prices. The money goes to tournament fees, practice equipment and training, and we are a 501(c)(3), so it is tax deductible.</p>' +
      '<div class="opts" role="radiogroup" aria-label="Package">' + D.packages.map(function (p, i) { return '<button type="button" role="radio" aria-checked="' + !i + '" data-p="' + p.id + '"><b>' + p.name + '</b><span>' + usd(p.one) + '</span></button>'; }).join('') + '</div>' +
      '<div class="opts two" role="radiogroup" aria-label="Tournaments"><button type="button" role="radio" aria-checked="false" data-n="1"><b>One tournament</b></button><button type="button" role="radio" aria-checked="true" data-n="2"><b>Both</b></button></div><div class="gets" aria-live="polite"></div>' +
      '<form>' + U.field('biz', 'Your business') + U.field('you', 'Your name', { half: 1, auto: 'name' }) + U.field('reach', 'Phone or email', { half: 1 }) + '<button class="ink" type="submit"></button></form></div></section>' +
      '<section class="other"><h2>Or just help</h2><p>Every dollar through <a href="' + C.paypal + '" rel="noopener">PayPal</a> is a donation. Questions about any of it go to Jamie Eck.<br>' + tel(C.phone) + '<br>' + mail(C.email) + '</p></section></main>';
  };
  GO.sponsors = function () {
    var p = D.packages[0], both = true, gets = $('.gets'), form = $('.pack form'), b = $('[type=submit]', form);
    function show() {
      all('[data-p]').forEach(function (x) { x.setAttribute('aria-checked', x.dataset.p === p.id); $('span', x).textContent = usd(both ? D.packages.filter(function (k) { return k.id === x.dataset.p; })[0].both : D.packages.filter(function (k) { return k.id === x.dataset.p; })[0].one); });
      all('[data-n]').forEach(function (x) { x.setAttribute('aria-checked', (x.dataset.n === '2') === both); });
      gets.innerHTML = '<ul>' + p.gets.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul><p class="tot"><span>' + p.name + ', ' + (both ? 'both tournaments' : 'one tournament') + '</span><b>' + usd(both ? p.both : p.one) + '</b></p>';
      b.textContent = 'Ask about ' + p.name;
    }
    all('[data-p]').forEach(function (x) { x.onclick = function () { p = D.packages.filter(function (k) { return k.id === x.dataset.p; })[0]; show(); }; });
    all('[data-n]').forEach(function (x) { x.onclick = function () { both = x.dataset.n === '2'; show(); }; });
    show();
    // a slash stands between two names on one line, never at the end of a line
    var names = all('.block span');
    function slashes() { names.forEach(function (n, i) { var s = $('i', n); if (s) s.hidden = names[i + 1].offsetTop !== n.offsetTop; }); }
    slashes(); addEventListener('resize', slashes); if (document.fonts) document.fonts.ready.then(slashes);
    U.sample(form, function () { return 'This is a sample site, so nothing was sent. On the real one, Jamie Eck would know ' + form.biz.value.trim() + ' wants to be ' + (p.id === 'mvp' ? 'an MVP' : 'a ' + p.name) + ' sponsor.'; });
  };

  /* ---------- about: the credits ---------- */
  V.about = function () {
    return '<main class="credits"><a class="flat-logo" href="./" aria-label="Home">' + S.logo('#012c54') + '</a><h1>Who runs the Starzz</h1><p class="lead">The board meets on the first Monday of every month, all year, and every Starzz manager has a seat on it.</p>' + '<div class="roll">' + shot(P.club, 1) +
      '<div><dl>' + D.board.map(function (b) { return '<div><dt>' + b[0] + '</dt><dd>' + b[1].join('<br>') + '</dd></div>'; }).join('') + '</dl><p class="term">Board of directors, 2026-2027</p></div></div>' +
      '<section class="three"><h2><span>Focus</span><span>Intensity</span><span>Discipline</span></h2><div><p><b>Focus</b> is putting everything into one job, in class and on the field.</p><p><b>Intensity</b> is more than 100 percent. Go hard or go home.</p><p><b>Discipline</b> is keeping both up all the time: every class, good choices off the field, all of the conditioning, whatever is best for the team.</p></div></section>' +
      '<section class="since"><h2>Since 2003</h2><div><p>The Willoughby Starzz started in 2003. Today there are 12 teams, 8u to Over 18, with over 100 players in the same shirt.</p><p>We are our own nonprofit, a 501(c)(3), and Willoughby Baseball League is our program partner. We work to keep travel ball affordable for every family, which is what the <a href="tournaments.html">two tournaments</a> and the <a href="sponsors.html">sponsors</a> are for.</p><p>Players who stayed seven years and longer have <a href="starzz-for-life.html">a page of their own</a>.</p></div></section></main>';
  };

  /* ---------- contact: the care label ---------- */
  var TOPICS = [
    ['Her team', function () { return ['The manager of her team', '', 'Start with her birthday and you get the right name.', '<a class="ink" href="tryouts.html">Find her size</a>']; }],
    ['Winter training', function () { return [C.president, C.email, '', '<a class="ink" href="winter-training.html">See the ten Saturdays</a>']; }],
    ['Playing in our tournaments', function () { return [C.tournMgr, C.tournEmail, C.tournPhone, '<a class="ink" href="tournaments.html">See both weekends</a>']; }],
    ['Sponsoring', function () { return [C.president, C.email, C.phone, '<a class="ink" href="sponsors.html">See the packages</a>']; }],
    ['A shirt or a hat', function () { return [D.wearShop.name, '', D.wearShop.phone, '<a class="ink" href="spirit-wear.html">See the prices</a>']; }],
    ['Anything else', function () { return [C.president, C.email, C.phone, '']; }]
  ];
  V.contact = function () {
    return '<main class="care-page"><div class="big-label"><a class="label-logo" href="./" aria-label="Home">' + S.logo('#012c54') + '</a><h1>What is it about?</h1><ul class="topics">' + TOPICS.map(function (t, i) { return '<li><button type="button" aria-expanded="false" data-i="' + i + '">' + t[0] + '</button><div class="ans-c" hidden></div></li>'; }).join('') + '</ul>' +
      '<p class="mail-to">Mail goes to<br><b>' + C.po + '</b></p><p class="mail-to">Scores and photos go up on <a href="' + C.facebook + '" rel="noopener">our Facebook page</a>.</p></div>' +
      '<section class="note"><div class="ask-box"><h2>Leave a note for Jamie Eck</h2><form>' + U.field('you', 'Your name', { auto: 'name' }) + U.field('reach', 'Phone or email') + U.field('msg', 'What is up?', { long: 1 }) + '<button class="ink" type="submit">Leave the note</button></form></div></section></main>';
  };
  GO.contact = function () {
    all('.topics button').forEach(function (b) {
      b.onclick = function (e) {
        if (U.again(e, b)) return;
        var open = b.getAttribute('aria-expanded') === 'true', box = b.nextSibling, a;
        all('.topics button').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); x.nextSibling.hidden = true; });
        if (open) return;
        a = TOPICS[b.dataset.i][1](); b.setAttribute('aria-expanded', 'true'); box.hidden = false;
        box.innerHTML = '<strong>' + a[0] + '</strong>' + (a[1] ? '<br>' + mail(a[1]) : '') + (a[2] ? '<br>' + (/^\d/.test(a[2]) ? tel(a[2]) : a[2]) : '') + (a[3] ? '<br>' + a[3] : '');
        var r = box.getBoundingClientRect(); if (r.bottom > innerHeight - 12) scrollBy({ top: Math.min(r.bottom - innerHeight + 12, b.getBoundingClientRect().top - 12), behavior: U.calm ? 'auto' : 'smooth' });
      };
    });
    var form = $('.note form'); U.sample(form, function () { return 'This is a sample site, so nothing was sent. On the real one, Jamie Eck would be reading your note, ' + form.you.value.trim().split(' ')[0] + '.'; });
  };

  /* ---------- 404: inside out ---------- */
  V.lost = function () {
    return '<main><section class="shirt in inside"><div class="side">' + S.yokeFront() + '<div class="on"><div class="tab"><h1>This one is inside out</h1><p>The page you wanted is on the other side of the shirt, or it was never printed.</p></div><p><a class="ink" href="./">Turn it right side out</a></p><ul><li><a href="tryouts.html">Find her size</a></li><li><a href="teams.html">Teams</a></li><li><a href="tournaments.html">Our tournaments</a></li></ul></div></div><div class="hem"></div></section></main>';
  };

  /* tap a photo, see all of it */
  function zoom() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.zoom'), d, at = e.timeStamp; if (!b || U.again(e, b)) return;
      var im = $('img', b);
      d = document.createElement('dialog'); d.className = 'look'; d.setAttribute('aria-label', im.alt);
      d.innerHTML = '<button type="button">Close</button><img src="' + b.dataset.src + '" alt="' + im.alt + '"><p>' + $('figcaption', b.parentNode).innerHTML + '</p>';
      document.body.appendChild(d); d.showModal(); d.onclick = function (k) { if (!U.again(k, d) && k.timeStamp - at > 500) d.close(); }; // not in its first half second: that is a double tap d.onclose = function () { d.remove(); b.focus({ preventScroll: true }); };
    });
  }
  D.view = function () { U = D.ui; S = D.draw; return V[page](); };
  D.start = function () { if (GO[page]) GO[page](); zoom(); };
})();

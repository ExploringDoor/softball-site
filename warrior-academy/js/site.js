(function () {
  var D = window.WA, page = document.body.dataset.page;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  var YEARS = [2027, 2028, 2029, 2030, 2031, 2032, 2033];
  var GR = { 2027: 'Senior', 2028: 'Junior', 2029: 'Sophomore', 2030: 'Freshman', 2031: '8th grade', 2032: '7th grade', 2033: '6th grade' };
  var NAMES = D.alumni.length, COLS = Object.keys(D.colleges).length;
  var TEL = 'tel:' + D.contact.tel;
  var MENU = [['players.html', 'Players', 'by class'], ['college.html', 'College wall', NAMES + ' names'], ['titles.html', 'Titles', 'six national'], ['coaches.html', 'Coaches', 'the staff'], ['facility.html', 'The cages', 'book time'], ['tryouts.html', 'Tryouts', 'ask about a spot'], ['register.html', 'Season sign up', 'rostered players'], ['season.html', 'Where we travel', 'and the circuits'], ['store.html', 'Team gear', 'hats and more'], ['photos.html', 'Photos', 'framed'], ['news.html', 'News', 'pinned up'], ['about.html', 'Our story', 'since 2015'], ['contact.html', 'Contact', 'front desk']];

  function img(n, alt, w, h, now) { return '<img src="img/' + n + '.webp" alt="' + esc(alt || '') + '"' + (w ? ' width="' + w + '" height="' + h + '"' : '') + (now ? '' : ' loading="lazy"') + '>'; }
  function btn(h, t, x) { return '<a class="btn" href="' + h + '"' + (x || '') + '>' + t + '</a>'; }
  function lnk(h, t, x) { return '<a class="lnk" href="' + h + '"' + (x || '') + '>' + t + '</a>'; }
  function pic(n, alt, w, h, cap, small) {
    var full = small ? cap + '. ' + small : cap || '';
    return '<figure class="pic"><button type="button" data-lb="img/' + n + '.webp" data-cap="' + esc(full) + '" data-alt="' + esc(alt) + '">' + img(n, alt, w, h) + '</button>' + (cap ? '<figcaption><span class="brass">' + cap + (small ? '<small>' + small + '</small>' : '') + '</span></figcaption>' : '') + '</figure>';
  }
  function sec(cls, inner) { return '<section class="sec ' + cls + '"><div class="in">' + inner + '</div></section>'; }
  function two(a, b, top) { return '<div class="two' + (top ? ' top-al' : '') + '"><div>' + a + '</div><div>' + b + '</div></div>'; }
  function list(a) { return '<ul class="lst">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function call(t) { return '<a href="' + TEL + '"><b>' + (t || D.contact.phone) + '</b></a>'; }

  /* ---- the frame around every page ---- */
  function shell(body) {
    var home = page === 'home';
    document.body.innerHTML = '<a class="skip" href="#main">Skip to content</a><header class="top">' +
      (home ? '<a class="plate-addr" href="contact.html"><b>' + D.street + '</b>' + D.city + ', ' + D.state + '</a>' : '<a class="top-logo" href="index.html"><img src="img/logo.webp" alt="Warriors, home" width="87" height="44"></a>') +
      '<nav aria-label="Main">' + MENU.slice(0, 6).map(function (m) { return '<a href="' + m[0] + '"' + (location.pathname.indexOf('/' + m[0]) > -1 ? ' aria-current="page"' : '') + '>' + m[1] + '</a>'; }).join('') + '</nav>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="dir">Menu</button></header>' +
      '<div class="dir" id="dir" role="dialog" aria-modal="true" aria-label="Directory"><div class="dir-in"><div class="dir-top"><a href="index.html"><img src="img/logo-white.webp" alt="Warriors, home"></a><button class="dir-x" type="button">Close</button></div><div class="dir-board">' +
      '<a href="index.html"><b>Front door</b><i></i><span>home</span></a>' + MENU.map(function (m) { return '<a href="' + m[0] + '"><b>' + m[1] + '</b><i></i><span>' + m[2] + '</span></a>'; }).join('') + '</div></div></div>' +
      '<main id="main">' + body + '</main>' +
      '<footer class="foot"><div class="in"><a href="index.html"><img src="img/logo-white.webp" alt="Warriors, home" loading="lazy"></a><div>' + D.street + ', ' + D.city + '. Questions: ' + D.contact.name + ', <a href="' + TEL + '">' + D.contact.phone + '</a></div><div class="fl"><a href="tryouts.html">Tryouts</a><a href="players.html">Players</a><a href="college.html">College wall</a><a href="contact.html">Contact</a><a href="' + D.instagram + '" rel="noopener">Instagram</a></div>' +
      '<small>Sample site built for ' + D.name + ' by Main Line Web Design. Not the club\'s official site.</small></div></footer>' +
      '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><div class="im"><img alt=""></div><div class="cp"><button class="go bk" type="button" aria-label="Photo before this one">Back</button><p></p><button class="go nx" type="button" aria-label="Next photo">Next</button></div><button class="x" type="button">Close</button></div>';
    var dir = $('#dir'), mb = $('.menu-btn'), lb = $('#lb'), root = document.documentElement, back = null, set = [];
    function tog(on) { dir.classList.toggle('on', on); mb.setAttribute('aria-expanded', on); root.style.overflow = on ? 'hidden' : ''; (on ? $('.dir-x') : mb).focus(); }
    function shut() { lb.classList.remove('on'); root.style.overflow = ''; if (back) back.focus({ preventScroll: true }); back = null; }
    function show(b) { back = b; $('img', lb).src = b.dataset.lb; $('img', lb).alt = b.dataset.alt; $('p', lb).textContent = b.dataset.cap; }
    function step(n) { show(set[(set.indexOf(back) + n + set.length) % set.length]); }
    mb.onclick = function () { tog(true); };
    $('.dir-x').onclick = function () { tog(false); };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]');
      if (b) { set = $$('[data-lb]'); show(b); $$('.go', lb).forEach(function (g) { g.hidden = set.length < 2; }); lb.classList.add('on'); root.style.overflow = 'hidden'; $('.x', lb).focus(); }
      else if (e.target.closest('.lb .go')) step(e.target.closest('.bk') ? -1 : 1);
      else if (e.target.closest('#lb')) shut();
    });
    document.addEventListener('keydown', function (e) { if (lb.classList.contains('on') && set.length > 1 && /^Arrow(Left|Right)$/.test(e.key)) step(e.key === 'ArrowLeft' ? -1 : 1); if (e.key !== 'Escape') return; if (dir.classList.contains('on')) tog(false); if (lb.classList.contains('on')) shut(); });
  }
  /* inner page header: another stretch of the same wall with something real standing in front of it */
  function band(h1, say, props, cls, wall) { return '<div class="band ' + (cls || '') + (wall ? ' has' : '') + '"><div class="band-w"><div class="in2"><div class="tx"><h1>' + h1 + '</h1>' + (say ? '<p class="say">' + say + '</p>' : '') + '</div>' + (wall ? '<div class="hung">' + wall + '</div>' : '') + '</div></div><div class="band-g"><div class="in2">' + (props || '') + '</div></div></div>'; }
  function prop(n, css) { return '<div class="prop" style="' + css + '"><img src="img/' + n + '.webp" alt=""></div>'; }
  function framed(n, w, h, tag) { return '<span class="hf' + (w / h < 1.2 ? ' md' : '') + '"><span class="fr">' + img(n, '', w, h) + '</span>' + (tag ? '<span class="tagp">' + tag + '</span>' : '') + '</span>'; }
  function tag(t) { return t.y + ' ' + t.age + ' ' + t.short; }
  function won(ids) { return ids.map(function (i) { var t = D.titles[i]; return framed(t.img + '-s', t.w, t.h, tag(t)); }).join(''); }
  /* a coach's portrait, framed on felt. Each one is its own picture, never a group photo. */
  function port(c, now) { return '<span class="fr pt' + (c.felt ? ' gn' : '') + '">' + img(c.img, c.n, 360, 500, now) + '</span>'; }
  var FACES = ['Ray', 'Harry', 'Mickey', 'Chris', 'Teri', 'Nick', 'Mike', 'Darlina'].map(function (f, i) { var c = D.coaches.filter(function (x) { return x.n.indexOf(f + ' ') === 0; })[0]; c.felt = i % 2; c.first = f; return c; });
  function string(keys) { return '<div class="flags">' + keys.map(function (k, i) { return '<span style="transform:rotate(' + (i % 2 ? 3.5 : -3.5) + 'deg)">' + pennant(k) + '</span>'; }).join('') + '</div>'; }

  /* ---- height chart by class ---- */
  function chart(open) {
    return '<div class="chart">' + YEARS.map(function (y) {
      var L = D.players[y], com = D.alumni.filter(function (a) { return a.y === y; }), on = y === open;
      var bd = com.length ? '<p>Already committed:</p><ul class="mini">' + com.map(function (a) { return '<li><a href="college.html#' + a.s[0][0] + '">' + pennant(a.s[0][0]) + '</a>' + a.n + '</li>'; }).join('') + '</ul>'
        : '<p>' + (L.length < 10 ? L.slice(0, -1) : L.slice(0, 6)).map(function (p) { return p.n; }).join(', ') + ' and ' + (L.length < 10 ? L[L.length - 1].n : (L.length - 6) + ' more.') + '</p>';
      return '<div class="crow"><button type="button" aria-expanded="' + on + '"><span class="yr">' + y + '</span><span class="gr">' + GR[y] + '<small>' + L.length + ' players</small></span><span class="pm" aria-hidden="true">' + (on ? '&minus;' : '+') + '</span></button><div class="bd"' + (on ? '' : ' hidden') + '>' + bd + '<div class="acts">' + lnk('class.html?y=' + y, 'See all ' + L.length) + lnk('tryouts.html?y=' + y, 'Ask about a spot') + '</div></div></div>';
    }).join('') + '</div>';
  }
  function wireChart() {
    var B = $$('.crow>button');
    B.forEach(function (b) { b.onclick = function () { var on = b.getAttribute('aria-expanded') !== 'true'; B.forEach(function (o) { var t = o === b && on; o.setAttribute('aria-expanded', t); o.nextElementSibling.hidden = !t; $('.pm', o).innerHTML = t ? '&minus;' : '+'; }); }; });
  }

  /* ---- forms: nothing leaves the page ---- */
  function field(id, label, type, req, extra) { return '<div class="fld"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + (type || 'text') + '"' + (req ? ' required' : '') + ' ' + (extra || '') + '></div>'; }
  function select(id, label, opts, sel) { return '<div class="fld"><label for="' + id + '">' + label + '</label><select id="' + id + '" name="' + id + '" required><option value="">Choose one</option>' + opts.map(function (o) { if (typeof o === 'string') o = [o, o]; return '<option' + (String(o[0]) === String(sel) ? ' selected' : '') + ' value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></div>'; }
  function parent() { return field('adult', 'Parent name', 'text', 1, 'autocomplete="name"') + '<div class="row">' + field('email', 'Parent email', 'email', 1, 'autocomplete="email"') + field('phone', 'Parent phone', 'tel', 1, 'autocomplete="tel"') + '</div>'; }
  function clip(title, inner, send) { return '<div class="clip"><div class="sheet"><form novalidate><h2>' + title + '</h2>' + inner + '<button class="btn wide" type="submit">' + send + '</button></form><div class="done" hidden tabindex="-1"></div></div></div>'; }
  function wireForm(fin) {
    var f = $('.sheet form'); if (!f) return;
    f.addEventListener('input', function (e) { var m = document.getElementById(e.target.id + '-err'); if (m && (e.target.type === 'checkbox' ? e.target.checked : e.target.value.trim())) { m.remove(); e.target.removeAttribute('aria-invalid'); e.target.removeAttribute('aria-describedby'); } });
    f.onsubmit = function (e) {
      e.preventDefault();
      $$('.err', f).forEach(function (x) { x.remove(); }); $$('[aria-invalid]', f).forEach(function (x) { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); });
      var bad = $$('[required]', f).filter(function (i) { return i.type === 'checkbox' ? !i.checked : !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value.trim())); });
      bad.forEach(function (i, k) {
        var m = document.createElement('p'); m.className = 'err'; m.id = i.id + '-err'; if (!k) m.setAttribute('role', 'alert');
        m.textContent = i.type === 'checkbox' ? 'Please tick this box.' : i.tagName === 'SELECT' ? 'Please choose one.' : i.value.trim() ? 'That email address does not look right.' : 'Please fill this in.';
        i.closest('.fld').appendChild(m); i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', m.id);
      });
      if (bad.length) { bad[0].focus({ preventScroll: true }); bad[0].closest('.fld').scrollIntoView({ block: 'center', behavior: 'instant' }); return; }
      var v = {}; $$('input,select,textarea', f).forEach(function (i) { if (i.name && i.type !== 'checkbox') v[i.name] = i.value.trim(); });
      f.hidden = true; var d = $('.done'); d.innerHTML = fin(v) + '<p class="sample">This is a sample site. Nothing was sent.</p>'; d.hidden = false; d.focus({ preventScroll: true }); d.closest('.clip').scrollIntoView({ block: 'center', behavior: 'instant' });
    };
  }
  var CLS = YEARS.map(function (y) { return [y, y + ', ' + GR[y].toLowerCase()]; }).concat([[2034, '2034, 5th grade'], [2035, '2035, 4th grade'], [2036, '2036 or later']]);
  var P = {};

  /* ================= HOME: the wall ================= */
  P.home = function () {
    /* x, y, w are in hundredths of the wall's height, so the whole room scales together */
    function o(at, x, y, w, inner, href, css) { return '<' + (href ? 'a href="' + href + '"' : 'div') + ' class="o ' + at + '" style="--x:' + x + ';--y:' + y + ';--w:' + w + ';' + (css || '') + '">' + inner + '</' + (href ? 'a' : 'div') + '>'; }
    function paint(t, size, css) { return '<span class="paint" style="font-size:calc(var(--u)*' + size + ');' + (css || '') + '">' + t + '</span>'; }
    var T = {}; D.titles.forEach(function (t) { T[t.id] = t; });
    /* newest first, left to right, each real trophy under the photo it belongs to */
    var six = [['alliance25', 183, 3], ['topclub16', 222, 3], ['topclub14', 222, 36], ['triplecrown22', 261, 3], ['alliance21', 300, 3], ['usa19', 300, 36]];
    var pens = [['ucla', 282, 3.5, -4], ['stanford', 319, 5.5, 3], ['cal', 356, 3, -3], ['notredame', 393, 6, 4], ['oklahoma', 430, 3.5, -3], ['clemson', 278, 20.5, 4], ['oregon', 315, 22, -4], ['ohiost', 352, 20, 3], ['washington', 389, 23, -3], ['northwestern', 426, 20.5, 4], ['arkansas', 284, 38, -3], ['ttu', 321, 39, 4], ['asu', 358, 37, -3], ['nebraska', 395, 40, 3], ['army', 432, 37.5, -4]];
    var scene =
      '<h1>' + o('t', 3.5, 3.5, 101, '<img src="img/logo.webp" alt="Warriors" width="1100" height="556">').replace(/div/g, 'span') +
      '<span class="o t" style="--x:47;--y:35;--w:57;text-align:right;color:var(--green)">' + paint('Softball Academy', 7) + '</span></h1>' +
      o('b', 21, 0, 85, img('girls', 'Five Warriors players in gold practice shirts with their arms around each other. See the players by class.', 1099, 657, 1), 'players.html') +

      o('t', 111, 3, 66, '<span class="fr">' + img('t-supercup26', D.supercup.alt, 1085, 614, 1) + '</span><span class="tagp">2026 16U Alliance Super Cup champions</span>', 'titles.html#supercup26') +
      o('b', 120, 15.5, 66, paint('Six national titles', 10.7, 'color:#fff'), 'titles.html') +
      six.map(function (s) { var t = T[s[0]]; return o('t', s[1], s[2], 35, '<span class="fr">' + img(t.img + '-s', t.alt, t.w, t.h, 1) + '</span><span class="tagp">' + tag(t) + '</span>', 'titles.html#' + t.id); }).join('') +
      o('b sh', 183, 4.5, 25.5, img('trophy-alliance', 'The wooden Alliance national championship trophy', 420, 639, 1), 'titles.html#alliance25') +
      o('b sh', 272, 4.5, 12.5, img('trophy-triple', 'The 2022 Triple Crown trophy with a gold glove on top', 177, 677, 1), 'titles.html#triplecrown22') +

      pens.map(function (p) { return o('t', p[1] + 66, p[2], 36, '<span style="display:block;transform:rotate(' + p[3] + 'deg)">' + pennant(p[0]) + '</span>', 'college.html#' + p[0]); }).join('') +
      o('b', 348, 15.5, 175, paint(NAMES + ' names on <br class="ph">the college wall', 11.6, 'color:#fff'), 'college.html') +

      o('t', 551, 1.8, 80, '<span class="doorsign">' + paint('Home of the West Bay Warriors', 4.7) + '</span>', 'about.html') +
      o('t', 547, 11.5, 88, '<span class="door">' + img('cages-s', 'Turf lanes, red hitting mats and netting inside the cages', 800, 600, 1) + '</span>', 'facility.html') +
      o('t peg', 638.5, 12, 21, img('hat-forest', 'A forest green Warriors cap on a peg. See the team gear.', 380, 322, 1), 'store.html') + o('t peg', 638.5, 34, 21, img('hat-w-white', 'A white cap with the green W on a peg. See the team gear.', 380, 322, 1), 'store.html') +
      o('t', 666, 7, 98, paint('Come hit indoors', 11.4, 'color:var(--green)'), 'facility.html', 'white-space:nowrap') +
      o('t', 666, 22, 92, '<span style="font-size:max(14px,calc(var(--u)*4.6));line-height:1.3;display:block">HitTrax, turf lanes and a strength area on Amphlett.</span>') +
      o('b sit', 668, .4, 80, img('sitting', 'Warriors players sitting together on the turf', 1000, 494, 1), 'facility.html') +

      FACES.map(function (c, i) { return o('t', i ? 771 + 32 * i + 7 : 771, i ? 6 : 2, i ? 28 : 35, port(c, 1) + '<span class="tagp">' + (i ? c.first : c.n) + '</span>', 'coaches.html#' + c.first.toLowerCase()); }).join('') +
      o('b', 771, 15.5, 175, paint('Ask Ray and <br class="ph">the coaches', 11.6, 'color:#fff'), 'coaches.html') +
      o('b sh', 1004, 3.5, 19, img('bucket', 'A bucket full of softballs', 330, 356, 1), 'facility.html');

    shell('<section class="scene-wrap"><div class="scene" id="scene" tabindex="0" role="region" aria-label="The Warriors wall. Swipe sideways to walk along it."><div class="strip">' + scene + '</div></div>' +
      '<button class="next prev" type="button" aria-label="Back along the wall" hidden><svg viewBox="0 0 24 24" fill="none" stroke="#0d3527" stroke-width="3.5"><path d="M15 4l-8 8 8 8"/></svg></button><button class="next" type="button" aria-label="Walk along the wall"><svg viewBox="0 0 24 24" fill="none" stroke="#0d3527" stroke-width="3.5"><path d="M9 4l8 8-8 8"/></svg></button></section>' +
      '<nav class="plan" aria-label="Walk the wall">' + [['Start', 0], ['Titles', 107], ['Colleges', 340], ['Cages', 543], ['Coaches', 767]].map(function (s, i) { return '<button type="button" data-x="' + s[1] + '"' + (i ? '' : ' class="on"') + '>' + s[0] + '</button>'; }).join('') + '</nav>' +
      '<section class="counter"><div class="in"><p>Ray McDonald started the Warriors in 2015 with eight players. Since then: six national titles, and ' + NAMES + ' names on the college wall.</p>' + btn('tryouts.html', 'Ask about a spot for 2027') + '</div></section>' +

      sec('', two('<h2>What year does she graduate?</h2><p>Tap her graduating year.</p><div class="desk">' + img('sitting', '', 1000, 494) + '</div>', chart(0), 1)) +
      sec('green', '<h2>Three national titles in 2025</h2><div class="trio">' + D.titles.slice(0, 3).map(function (t) { return pic(t.img, t.alt, t.w, t.h, tag(t)); }).join('') + '</div><p>Then in 2026 our 16U team won the Alliance Super Cup in ' + D.supercup.place + '.</p>' + lnk('titles.html', 'See every title photo')) +
      sec('', '<h2>Is your school on the wall?</h2><p>' + NAMES + ' Warriors and ' + COLS + ' colleges, classes of 2019 to 2028. These are the newest ten.</p><ul class="pens">' + D.alumni.filter(function (a) { return a.y >= 2027; }).map(function (a) { return '<li><a href="college.html#' + a.s[0][0] + '">' + pennant(a.s[0][0]) + '<p><b>' + a.n + '</b> <span>' + a.y + '</span></p></a></li>'; }).join('') + '</ul><p style="margin:28px 0 0">' + btn('college.html', 'Look up a college') + '</p>') +
      sec('green', two('<h2>The cages are open</h2><p>Turf lanes, HitTrax on the plate and a strength area, all indoors at ' + D.street + '. Lessons, small groups and team rentals, for softball and baseball.</p>' + btn('facility.html#book', 'Ask for time in the cages'), pic('door', 'The green doorway from the front office into the cages, with the Alliance trophy beside it', 1300, 1185))) +
      sec('', two(pic('ray-circle', 'Ray McDonald kneeling with a bat, talking to a circle of young players', 1179, 1470), '<h2>We are always looking to add impact players</h2><p>Ask about a spot for spring and summer 2027. Tell us her class and where she plays.</p>' + btn('tryouts.html', 'Ask about a spot') + '<p style="margin-top:20px">Rather talk? Call ' + D.contact.name + ' at ' + call() + '.</p>')));
    wireChart();

    var sc = $('#scene'), pb = $$('.plan button'), nx = $('.next:not(.prev)'), pv = $('.next.prev'), tick = 0;
    var U = function () { return sc.clientHeight / 100; }, how = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';
    function mark() {
      tick = 0; var m = (sc.scrollLeft + sc.clientWidth * .3) / U(), k = 0, end = sc.scrollLeft + sc.clientWidth > sc.scrollWidth - 6;
      pb.forEach(function (b, i) { if (+b.dataset.x <= m) k = i; }); if (end) k = pb.length - 1;
      pb.forEach(function (b, i) { b.classList.toggle('on', i === k); }); pv.hidden = sc.scrollLeft < 10; nx.hidden = end;
    }
    sc.addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(mark); }, { passive: true });
    window.addEventListener('resize', mark);
    /* glide along the wall. If the glide never starts, jump, so a tab is never dead. */
    function walk(x) {
      var from = sc.scrollLeft; x = Math.max(0, Math.min(x, sc.scrollWidth - sc.clientWidth)); sc.scrollTo({ left: x, behavior: how });
      setTimeout(function () { if (Math.abs(sc.scrollLeft - from) < 2 && Math.abs(x - from) > 2) { sc.scrollTo({ left: x, behavior: 'instant' }); mark(); } }, 400);
    }
    pb.forEach(function (b) { b.onclick = function () { walk(b.dataset.x * U()); }; });
    nx.onclick = function () { walk(sc.scrollLeft + sc.clientWidth * .75); };
    pv.onclick = function () { walk(sc.scrollLeft - sc.clientWidth * .75); };
    /* a mouse can pull the wall along too. A pull is not a click. */
    var dg = null, moved = false;
    sc.addEventListener('pointerdown', function (e) { moved = false; if (e.pointerType === 'mouse' && !e.button) dg = { x: e.clientX, l: sc.scrollLeft }; });
    window.addEventListener('pointermove', function (e) { if (!dg) return; var d = e.clientX - dg.x; if (Math.abs(d) > 5 && !moved) { moved = true; sc.classList.add('drag'); } if (moved) sc.scrollLeft = dg.l - d; });
    ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { window.addEventListener(n, function () { dg = null; sc.classList.remove('drag'); }); });
    sc.addEventListener('dragstart', function (e) { e.preventDefault(); });
    sc.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    mark();
  };

  /* ================= TITLES ================= */
  P.titles = function () {
    var s = D.supercup;
    shell(band('Six national titles', 'And the 2026 Alliance Super Cup on top of them.', prop('trophy-alliance', 'right:78px;width:92px') + prop('trophy-triple', 'right:16px;width:38px'), '', framed('t-supercup26-s', 1085, 614, '2026 Super Cup')) +
      sec('', '<div id="' + s.id + '" class="big"><h2>The 2026 banner</h2>' + pic(s.img, s.alt, s.w, s.h, '2026 16U Alliance Super Cup champions', s.place) + '</div><div class="hang">' +
        D.titles.map(function (t) { return '<div id="' + t.id + '">' + pic(t.img, t.alt, t.w, t.h, t.y + ' ' + t.age + ' national champions', t.ev) + '<p class="staff-l muted">' + (t.staff.length > 1 ? 'Coaches: ' : 'Coach: ') + t.staff.join(', ') + '</p></div>'; }).join('') + '</div>') +
      sec('green', two('<h2>Also on the record</h2>' + list(['12U PGF Premier, top 10 finish, 2017'].concat(D.rankings)), '<h2>Be in the next photo</h2><p>Ask about a spot for spring and summer 2027. We are always looking to add impact players.</p>' + btn('tryouts.html', 'Ask about a spot'), 1)));
  };

  /* ================= COLLEGE WALL ================= */
  P.college = function () {
    var ys = []; D.alumni.forEach(function (a) { if (ys.indexOf(a.y) < 0) ys.push(a.y); });
    shell(band('The college wall', NAMES + ' Warriors and the ' + COLS + ' colleges they chose. The original board hangs inside the cages.', string(['stanford', 'ucla', 'oregon', 'brown', 'clemson', 'williams', 'army'])) +
      sec('', '<div class="filt"><div><label for="q">Type a college or a name</label><input id="q" type="search" placeholder="Try Stanford" autocomplete="off"></div><div class="chips" role="group" aria-label="Division">' + [['', 'All'], ['D1', 'Division I'], ['D2', 'Division II'], ['D3', 'Division III'], ['JUCO', 'Junior college']].map(function (d, i) { return '<button type="button" data-d="' + d[0] + '" aria-pressed="' + !i + '">' + d[1] + '</button>'; }).join('') + '</div><div class="chips" role="group" aria-label="Sort"><button type="button" data-v="c" aria-pressed="true">By college</button><button type="button" data-v="y" aria-pressed="false">By class</button></div></div><p id="cnt" class="muted" aria-live="polite"></p><div id="out"></div>') +
      sec('green', two(pic('signing', 'Players at a long table with college flags and balloons', 1179, 871, 'Signing day'), pic('wall-real', 'The Commits and Alumni board on the wall of the training facility', 1500, 955, 'The original, inside the cages'))));
    var st = { q: '', d: '', v: 'c' };
    function has(k, q) { var c = D.colleges[k]; return (c.n + ' ' + c.p).toLowerCase().indexOf(q) > -1; }
    function draw() {
      var q = st.q.trim().toLowerCase();
      var L = D.alumni.filter(function (a) { return (!st.d || a.s.some(function (s) { return s[1] === st.d; })) && (!q || a.n.toLowerCase().indexOf(q) > -1 || String(a.y) === q || a.s.some(function (s) { return has(s[0], q); })); });
      $('#cnt').textContent = L.length ? L.length + (L.length === 1 ? ' player' : ' players') : 'Nobody yet. Hers could be the first.';
      if (st.v === 'y') {
        $('#out').innerHTML = ys.map(function (y) { var l = L.filter(function (a) { return a.y === y; }); return l.length ? '<h2 class="cls-h">Class of ' + y + '</h2><ul class="cls-l">' + l.map(function (a) { return '<li><b>' + a.n + '</b><span>' + a.s.map(function (s) { return D.colleges[s[0]].n; }).join(', ') + '</span></li>'; }).join('') + '</ul>' : ''; }).join('');
        return;
      }
      var m = {};
      L.forEach(function (a) { var byName = !q || a.n.toLowerCase().indexOf(q) > -1 || String(a.y) === q; a.s.forEach(function (s) { if ((st.d && s[1] !== st.d) || (!byName && !has(s[0], q))) return; (m[s[0]] = m[s[0]] || []).push(a); }); });
      $('#out').innerHTML = '<ul class="pens">' + Object.keys(m).sort(function (a, b) { return m[b].length - m[a].length || (D.colleges[a].p < D.colleges[b].p ? -1 : 1); }).map(function (k) { return '<li id="' + k + '">' + pennant(k) + '<p>' + m[k].map(function (a) { return '<b>' + a.n + '</b> <span>' + a.y + '</span>'; }).join('<br>') + '</p></li>'; }).join('') + '</ul>';
    }
    draw();
    $('#q').oninput = function () { st.q = this.value; draw(); };
    function group(attr, key) { var B = $$('[data-' + attr + ']'); B.forEach(function (b) { b.onclick = function () { st[key] = b.dataset[attr]; B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }; }); }
    group('d', 'd'); group('v', 'v');
    function go() { var h = location.hash.slice(1), e = h && document.getElementById(h); $$('.pens li').forEach(function (l) { l.classList.remove('hit'); }); if (e) { e.classList.add('hit'); e.scrollIntoView({ block: 'center', behavior: 'instant' }); } }
    window.addEventListener('hashchange', go);
    go(); window.addEventListener('load', go);
  };

  /* ================= PLAYERS ================= */
  P.players = function () {
    shell(band('Players by class', 'Sixth graders up to seniors. Tap her graduating year.', prop('sitting', 'right:-8px;width:230px;bottom:1px'), 'low', won([0, 1])) +
      sec('', two(chart(2027), '<h2>For college coaches</h2><p>The classes of 2027, 2028 and 2029 show jersey numbers and positions, and link to SportsRecruits pages, for the players who have posted them.</p><div class="stack">' + [2027, 2028, 2029].map(function (y) { return lnk('class.html?y=' + y, 'Class of ' + y); }).join('') + '</div><p>Questions about a player go to ' + D.contact.name + ', ' + call() + '.</p>', 1)));
    wireChart();
  };
  P['class'] = function () {
    var y = +new URLSearchParams(location.search).get('y'); if (!D.players[y]) y = 2027;
    var L = D.players[y], old = y < 2030, st = '', al = {}, i = YEARS.indexOf(y);
    document.title = 'Class of ' + y + ' | ' + D.name;
    D.alumni.forEach(function (a) { if (a.y === y) al[a.n] = a; });
    var com = Object.keys(al), low = GR[y].toLowerCase();
    var say = L.length + ' players, ' + { 2027: 'seniors', 2028: 'juniors', 2029: 'sophomores', 2030: 'freshmen' }[y] + ' this school year.';
    if (y > 2030) say = L.length + ' players, in ' + low + ' this school year.';
    if (com.length) say += ' ' + NUM[com.length] + ' are committed.';
    var pr = com.length ? string(com.map(function (n) { return al[n].s[0][0]; })) : y === 2029 ? prop('sitting', 'right:-8px;width:230px;bottom:1px') : prop('bucket', 'right:18px;width:96px');
    var nav = '<p class="pn">' + (i > 0 ? lnk('class.html?y=' + YEARS[i - 1], 'Class of ' + YEARS[i - 1]) : '<span></span>') + (i < YEARS.length - 1 ? lnk('class.html?y=' + YEARS[i + 1], 'Class of ' + YEARS[i + 1]) : '') + '</p>';
    var body = old ? '<div class="chips" role="group" aria-label="Position">' + [['', 'Everyone'], ['P', 'Pitchers'], ['C', 'Catchers'], ['IF', 'Infield'], ['OF', 'Outfield']].map(function (p, k) { return '<button type="button" data-p="' + p[0] + '" aria-pressed="' + !k + '">' + p[1] + '</button>'; }).join('') + '</div><p class="muted" id="ps" aria-live="polite" hidden>Showing players who have posted a position.</p><ul class="plates" id="pl"></ul>'
      : '<ul class="young">' + L.map(function (p) { return '<li>' + p.n + '</li>'; }).join('') + '</ul>';
    shell(band('Class of ' + y, say, pr, y === 2029 && !com.length ? 'low' : '', won([[0, 1], [1, 2], [2, 0]][i % 3])) + sec('', body + nav) +
      sec('green', two('<h2>Is she a ' + y + '?</h2><p>We are always looking to add impact players. Tell us where she plays and ask about a spot.</p>' + btn('tryouts.html?y=' + y, 'Ask about a ' + y + ' spot'), old ? pic('five', 'Five Warriors players in gold practice shirts', 1179, 785) : pic('group', 'A training group in green Warriors shirts inside the cages', 1000, 1002))));
    if (!old) return;
    var IN = ['1B', '2B', '3B', 'SS', 'INF'], OU = ['LF', 'CF', 'RF', 'OF'];
    function any(a, set) { return a.some(function (x) { return set.indexOf(x) > -1; }); }
    function draw() {
      $('#pl').innerHTML = L.filter(function (p) { var a = (p.pos || '').split(', '); return !st || any(a, st === 'IF' ? IN : st === 'OF' ? OU : [st]); }).map(function (p) {
        var a = al[p.n], c = a && a.s[0][0];
        return '<li' + (a || p.sr ? '' : ' class="flat"') + '><span class="no">' + (p.no || '<img src="img/' + (a || p.sr ? 'w-gold' : 'w-green') + '.webp" alt="">') + '</span><div><h3>' + p.n + '</h3>' + (p.pos ? '<div class="pos">' + p.pos + '</div>' : '') + (a ? '<a class="cm" href="college.html#' + c + '" aria-label="Committed to ' + esc(D.colleges[c].n) + '">' + pennant(c) + '</a>' : p.sr ? '<a class="sr-l" href="https://sportsrecruits.com/athlete/' + p.sr + '" rel="noopener">SportsRecruits page</a>' : '') + '</div></li>';
      }).join('');
      $('#ps').hidden = !st;
    }
    /* only offer positions somebody in this class has posted */
    var B = $$('[data-p]');
    B.forEach(function (b) { st = b.dataset.p; draw(); b.hidden = !$('#pl li'); });
    st = ''; draw();
    B.forEach(function (b) { b.onclick = function () { st = b.dataset.p; B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }; });
  };

  /* ================= COACHES ================= */
  P.coaches = function () {
    shell(band('The coaches', 'Three McDonalds, a former big leaguer, college players and coaches from high schools around the Bay.', '', 'crew', '<ul class="faces">' + FACES.map(function (c) { return '<li><a href="#' + c.first.toLowerCase() + '">' + port(c, 1) + '<span class="tagp">' + c.first + '</span></a></li>'; }).join('') + '</ul>') +
      sec('', '<ul class="staff">' + D.coaches.map(function (c) {
        return '<li id="' + c.n.split(' ')[0].toLowerCase() + '"' + (c.img ? '' : ' class="np"') + '>' + (c.img ? port(c) : '') + '<div class="info"><h2>' + c.n + '</h2><ul>' + (c.role ? '<li><b>' + c.role + '</b></li>' : '') + c.bio.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' + (c.link ? lnk(c.link[1], c.link[0], ' rel="noopener"') : '') + '</div>' + (c.wins.length ? '<ul class="w">' + c.wins.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' : '') + '</li>';
      }).join('') + '</ul>') +
      sec('green', two('<h2>Work with a coach</h2><p>Lessons, small groups and team sessions run all year in the cages at ' + D.street + '.</p>' + btn('facility.html#book', 'Ask for a session'), pic('road', 'Two Warriors coaches in club shirts under palm trees', 1000, 1240, 'On the road'))));
  };

  /* ================= FACILITY ================= */
  P.facility = function () {
    var form = clip('Ask for a session', '<fieldset class="fld"><legend>What do you want to work on? Tap all that fit.</legend><div class="chips" id="what">' + D.training.map(function (t) { return '<button type="button" aria-pressed="false">' + t + '</button>'; }).join('') + '</div></fieldset><div class="row">' + select('sport', 'Softball or baseball', ['Softball', 'Baseball']) + select('when', 'Best time', ['Weekday afternoon', 'Weekday evening', 'Weekend']) + '</div>' + field('who', 'Player or team name', 'text', 1) + '<div class="row">' + field('adult', 'Your name', 'text', 1, 'autocomplete="name"') + field('email', 'Email', 'email', 1, 'autocomplete="email"') + '</div>', 'Send the request');
    shell(band('The cages', D.street + ', ' + D.city + '. Indoors, on turf, open all year.', prop('bucket', 'right:18px;width:96px'), '', '<span class="hf sg"><span class="doorsign"><span class="paint">Home of the West Bay Warriors</span></span></span>' + framed('door', 1300, 1185, 'The way in')) +
      sec('', '<div class="big">' + pic('cages', 'The indoor cages with green turf, red hitting mats, screens and a bucket of softballs', 1400, 1050) + '</div>' + two('<h2>HitTrax on the plate</h2><p>Every swing gets a number: how hard it came off the bat, how high it went, how far it would have carried. She sees it on the screen right after contact, and can take a game at bat against it.</p>', '<h2>More than swings</h2><p>One on one, in a small group or as a team package, for beginners and college prospects alike.</p>' + list(['Hitting', 'Infielding', 'Pitching and catching', 'Throwing', 'Strength and conditioning']), 1)) +
      sec('green', two(pic('cages3', 'A hitter and a coach working in the netted lanes', 1000, 750, 'The lanes'), pic('strength', 'The strength area with green turf, weighted balls and the Warriors sign on the wall', 1400, 1050, 'The strength area'))) +
      sec('', two('<h2>Rent it for your team</h2><p>Teams can rent the building for practice, rain or shine. Private coaches can reserve space and bring their own players in for hitting, pitching or defense. Softball and baseball are both welcome.</p>' + pic('cages2', 'The empty cages under the lights', 1200, 900, 'Room for a whole team'), '<div id="book">' + form + '</div><p style="margin-top:20px">Or write to <a href="mailto:' + D.facilityEmail + '" class="brk">' + D.facilityEmail + '</a>.</p>', 1)));
    $$('#what button').forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }; });
    wireForm(function (v) { var pick = $$('#what [aria-pressed=true]').map(function (x) { return x.textContent; }); return '<h2>Got it, ' + esc(v.adult.split(' ')[0]) + '.</h2><p>' + (pick.length ? esc(pick.join(', ')) : 'A session') + ' for ' + esc(v.who) + ', ' + esc(v.sport.toLowerCase()) + ', ' + esc(v.when.toLowerCase()) + '.</p>'; });
  };

  /* ================= TRYOUTS / SIGN UP / CONTACT ================= */
  P.tryouts = function () {
    var y = new URLSearchParams(location.search).get('y');
    shell(band('Tryouts', 'Ask about a spot for spring and summer 2027. We are always looking to add impact players.', prop('trophy-alliance', 'right:20px;width:92px'), '', '<span class="hf nr">' + port(FACES[0]) + '<span class="tagp">Ray McDonald</span></span>' + won([0])) +
      sec('', two(clip('Ask about a spot', '<div class="row">' + field('first', 'Player first name', 'text', 1) + field('last', 'Player last name', 'text', 1) + '</div>' + select('cls', 'Graduating class', CLS, y) + '<div class="row">' + select('pos', 'Main position', ['Pitcher', 'Catcher', 'Corner infield', 'Middle infield', 'Outfield', 'Not sure yet']) + select('bat', 'Bats', ['Right', 'Left', 'Both']) + '</div>' + field('team', 'Current team, if she has one') + parent(), 'Ask about a spot'), '<h2>Good to know</h2>' + list(['The training facility is at ' + D.street + ', ' + D.city + '.', 'Practices run on weekdays and weekends.']) + '<p>Not sure if she is ready? Call ' + D.contact.name + ' at ' + call() + '.</p><div style="margin-top:28px">' + pic('ray-circle', 'Ray McDonald kneeling with a bat, talking to a circle of young players', 1179, 1470) + '</div>', 1)));
    wireForm(function (v) { return '<h2>' + esc(v.first) + ' is on our list.</h2><p>Class of ' + esc(v.cls) + ', ' + esc(v.pos.toLowerCase()) + ', bats ' + esc(v.bat.toLowerCase()) + '.</p>'; });
  };
  P.register = function () {
    var sz = ['Youth M', 'Youth L', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'];
    shell(band('Season sign up', 'For players who already have a spot.', prop('hat-forest', 'right:18px;width:130px'), '', won([2, 1])) +
      sec('', two(clip('Player card', '<div class="row">' + field('first', 'Player first name', 'text', 1) + field('last', 'Player last name', 'text', 1) + '</div><div class="row">' + select('cls', 'Graduating class', CLS) + field('num', 'Jersey number she wants', 'text', 0, 'inputmode="numeric" maxlength="2"') + '</div><div class="row">' + select('jer', 'Jersey size', sz) + select('hood', 'Hoodie size', sz) + '</div>' + parent() + '<div class="fld"><label class="chk"><input type="checkbox" required id="ok"> <span>I am her parent or guardian and she has a roster spot</span></label></div>', 'Finish sign up'), '<h2>In the uniform bundle</h2>' + list(D.gear.bundle) + lnk('store.html', 'See the rest of the gear') + '<div style="margin-top:26px">' + pic('five', 'Five Warriors players in gold practice shirts', 1179, 785) + '</div>', 1)));
    wireForm(function (v) { return '<h2>' + esc(v.first) + ' is signed up.</h2><p>Class of ' + esc(v.cls) + (v.num ? ', asking for number ' + esc(v.num) : '') + '. Jersey ' + esc(v.jer) + ', hoodie ' + esc(v.hood) + '.</p>'; });
  };
  P.contact = function () {
    shell(band('Front desk', D.street + ',<br>' + D.city + ', ' + D.state, prop('trophy-alliance', 'right:20px;width:92px'), '', framed('strength', 1400, 1050, 'The strength area') + framed('door', 1300, 1185, 'The way in')) +
      sec('', two('<h2>' + D.contact.name + '</h2><p>Teams, tryouts and recruiting.</p>' + btn(TEL, D.contact.phone) + '<h2 style="margin-top:42px">The cages</h2><p>Rentals and lessons.</p><div class="stack">' + lnk('mailto:' + D.facilityEmail, D.facilityEmail, ' style="overflow-wrap:anywhere"') + lnk('https://www.google.com/maps/search/?api=1&query=153+N+Amphlett+Blvd+San+Mateo+CA', 'Directions to ' + D.street, ' rel="noopener"') + lnk(D.instagram, 'Instagram', ' rel="noopener"') + '</div>',
        clip('Leave a note', field('adult', 'Your name', 'text', 1, 'autocomplete="name"') + field('email', 'Email', 'email', 1, 'autocomplete="email"') + select('about', 'What is it about?', [['a tryout', 'A tryout'], ['a lesson or the cages', 'A lesson or the cages'], ['a player I am recruiting', 'A player I am recruiting'], ['something else', 'Something else']]) + '<div class="fld"><label for="msg">Note</label><textarea id="msg" name="msg" rows="4" required></textarea></div>', 'Leave it at the desk'), 1)));
    wireForm(function (v) { return '<h2>Thanks, ' + esc(v.adult.split(' ')[0]) + '.</h2><p>Your note about ' + esc(v.about.replace('I am', 'you are')) + ' is on the desk.</p>'; });
  };

  /* ================= SEASON / GEAR / PHOTOS / NEWS / STORY ================= */
  P.season = function () {
    shell(band('Where we travel', 'Tournaments from Salinas to Clearwater, Florida.', prop('hat-w-green', 'right:18px;width:130px'), '', won([0, 2])) +
      sec('', two('<h2>Places we have played</h2><ul class="trip">' + D.travel.map(function (t) { return '<li><b class="f">' + t[0] + (t[1] ? ', ' + t[1] : '') + '</b>' + t[2].join('<br>') + '</li>'; }).join('') + '</ul>', '<h2>The circuits</h2>' + list(['Alliance Fastpitch', 'Pacific Coast Fastpitch League', 'PGF, Premier Girls Fastpitch', 'Triple Crown', 'USA Softball']), 1)) +
      sec('green', two(pic('t-alliance25', D.titles[0].alt, 1179, 880, '2025 Alliance Tier 1 Nationals'), '<h2>Want to come with us?</h2><p>Ask about a spot for spring and summer 2027. We are always looking to add impact players.</p>' + btn('tryouts.html', 'Ask about a spot'))));
  };
  P.store = function () {
    shell(band('Team gear', 'Hats on the pegs, everything else on the shelf.', prop('hat-kelly', 'right:148px;width:122px') + prop('hat-w-white', 'right:12px;width:122px'), 'hats', won([1, 2])) +
      sec('', '<h2>Hats</h2><ul class="pegs">' + D.gear.hats.map(function (h) { return '<li>' + img(h.img, h.n + ', ' + h.c.toLowerCase(), 380, 322) + '<b>' + h.n + '</b>' + h.c + '</li>'; }).join('') + '</ul>') +
      sec('green', two('<h2>On the shelf</h2><ul class="rows">' + D.gear.rest.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul>', '<h2>Uniform bundle</h2>' + list(D.gear.bundle) + '<p>There is a 10U bundle and a slim fit bundle too.</p>' + btn(D.storeUrl, 'Prices and sizes at the store', ' rel="noopener"'), 1)));
  };
  P.photos = function () {
    var t = D.titles.filter(function (t) { return t.id !== 'alliance21'; }).map(function (t) { return [t.img, t.alt, t.w, t.h, t.y + ' ' + t.age + ' ' + t.ev]; });
    var L = [['t-supercup26', D.supercup.alt, 1085, 614, '2026 16U Alliance Super Cup', D.supercup.place], ['five', 'Five Warriors players in gold practice shirts with their arms around each other', 1179, 785], t[0], ['floor', 'Six Warriors sitting on the hitting mat inside the cages', 1179, 776], t[1], ['group', 'A training group in green Warriors shirts around a visitor in a UCLA softball shirt', 1000, 1002, 'In the cages'], t[2], ['signing', 'Players at a long table with college flags and balloons', 1179, 871, 'Signing day'], t[3], ['ray-circle', 'Ray McDonald kneeling with a bat, talking to a circle of young players', 1179, 1470], t[4], ['cages2', 'The empty cages under the lights', 1200, 900], ['road', 'Two Warriors coaches in club shirts under palm trees', 1000, 1240, 'On the road']];
    shell(band('Photos', 'Tap a frame to see it big.', prop('trophy-triple', 'right:26px;width:38px'), '', framed('five', 1179, 785) + framed('group', 1000, 1002)) + sec('', '<div class="gal">' + L.map(function (p) { return pic(p[0], p[1], p[2], p[3], p[4], p[5]); }).join('') + '</div>'));
  };
  P.news = function () {
    function names(y) { return list(D.alumni.filter(function (a) { return a.y === y; }).map(function (a) { return '<b>' + a.n + '</b>, ' + D.colleges[a.s[0][0]].n; })); }
    function note(inner) { return '<article class="note">' + inner + '</article>'; }
    shell(band('News', 'What is pinned up at the front desk.', prop('bucket', 'right:18px;width:96px'), '', D.alumni.filter(function (a) { return a.y === 2028; }).slice(0, 3).map(function (a) { return '<span class="hf pin">' + pennant(a.s[0][0]) + '<b>' + a.n + '</b>class of 2028</span>'; }).join('')) + sec('', '<div class="board">' +
      note('<h2>Ask about a spot for 2027</h2><p>Spring and summer 2027. We are always looking to add impact players.</p>' + btn('tryouts.html', 'Ask about a spot')) +
      note('<h2>The 2026 banner</h2><p>Our 16U team won the Alliance Super Cup in ' + D.supercup.place + '.</p>' + lnk('titles.html#supercup26', 'See the photo')) +
      note('<h2>Five juniors are committed</h2><p>From the class of 2028:</p>' + names(2028)) +
      note('<h2>Five seniors know where they are going</h2><p>From the class of 2027:</p>' + names(2027)) +
      note(img('strength', 'The strength area with green turf and the Warriors sign on the wall', 1400, 1050) + '<h2>New building, open to every Academy player</h2><p>The cages at ' + D.street + ' have HitTrax, turf lanes and a strength area.</p>' + lnk('facility.html', 'Look around')) +
      note(img('t-topclub16', D.titles[1].alt, 1179, 730) + '<h2>Three national titles in 2025</h2><p>16U Alliance Tier 1, 16U Top Club and 14U Top Club.</p>' + lnk('titles.html', 'See the photos')) + '</div>'));
  };
  P.about = function () {
    var T = [['2015', 'Ray McDonald starts the Warriors with eight players.'], ['2017', 'The 12U team finishes in the top 10 at PGF Premier.'], ['2019', 'The first national title: 14U USA Softball, in Roseville.'], ['2021', 'The 16U team wins Alliance Tier 1 Nationals.'], ['2022', 'The 16U team wins Triple Crown Nationals. We are ranked No. 5 at 18U and No. 8 at 16U.'], ['2025', 'Three national titles in one year: 16U Alliance, 16U Top Club and 14U Top Club.'], ['2026', 'The 16U team wins the Alliance Super Cup in Aurora, Colorado.']];
    shell(band('It started with eight', 'Eight players in 2015, <br class="ph">ten coaches today.', prop('trophy-alliance', 'right:78px;width:92px') + prop('trophy-triple', 'right:16px;width:38px'), '', '<span class="hf nr">' + port(FACES[0]) + '<span class="tagp">Ray McDonald</span></span>' + won([0])) +
      sec('', two('<p style="font-size:1.15em">In 2015 Ray McDonald had eight players and a name, the West Bay Warriors. The sign over the door to the cages still says it.</p><p>Today we have players from sixth grade to senior year, our own building on Amphlett and ten coaches on staff.</p><p>Our job is to help young women become "leaders who know how to compete and win in every phase of life."</p>' + lnk('coaches.html', 'Meet the coaches'), pic('door', 'The green doorway from the front office into the cages. The sign over it reads Home of the West Bay Warriors.', 1300, 1185, 'The sign over the door'))) +
      sec('green', '<h2>Along the gold stripe</h2><ol class="tl">' + T.map(function (t) { return '<li><b class="f">' + t[0] + '</b>' + t[1] + '</li>'; }).join('') + '</ol>' + btn('titles.html', 'See the title photos')));
  };

  (P[page] || P.home)();
  if (location.hash && page !== 'college') { var e = document.getElementById(location.hash.slice(1)); if (e) window.addEventListener('load', function () { e.scrollIntoView({ behavior: 'instant' }); }); }
})();

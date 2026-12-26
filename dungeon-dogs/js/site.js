// Menu, footer, the tongue on the front page, and what the Dog does on every other page. Plain script, no build step.
(function () {
  var D = window.DOGS, C = D.club, root = document.documentElement, $ = function (s, e) { return (e || document).querySelector(s); };
  var base = document.body.classList.contains('p-lost') ? '/' : '', page = (document.body.className.match(/p-(\w+)/) || [])[1];
  var here = location.pathname.split('/').pop() || 'index.html', q = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!/\.html$/.test(here)) here += '.html';
  var links = function () { return D.menu.map(function (m) { return '<li><a href="' + base + m[0] + '"' + (m[0] === here ? ' aria-current="page"' : '') + '>' + m[1] + '</a></li>'; }).join(''); };

  // menu
  var tab = $('.menu-tab'), menu;
  if (tab) tab.addEventListener('click', function () {
    if (!menu) {
      menu = document.createElement('dialog'); menu.className = 'menu'; menu.setAttribute('aria-label', 'Menu');
      menu.innerHTML = '<button class="shut" type="button">Close</button><div class="jaw"><div class="mouth"><img src="' + base + 'img/dog.svg" alt="" width="1368" height="1584"></div><nav class="slab"><ul><li><a href="' + base + 'index.html"' + (here === 'index.html' ? ' aria-current="page"' : '') + '>Home</a></li>' + links() + '</ul></nav></div>';
      document.body.appendChild(menu);
      $('.shut', menu).addEventListener('click', function () { menu.close(); });
      menu.addEventListener('click', function (e) { if (e.target === menu || e.target.closest('.mouth')) menu.close(); });
    }
    menu.showModal(); menu.scrollTop = 0;
  });

  // footer
  var foot = $('.foot');
  if (foot) foot.innerHTML = '<div class="wrap"><div class="quick"><a class="btn red" href="' + base + 'tryouts.html">Ask about a tryout</a><a class="btn white" href="' + base + 'teams.html">Ages and coaches</a></div><div class="links"><a class="call" href="tel:' + C.tel + '">' + C.phone + '</a><a href="mailto:' + C.email + '">' + C.email + '</a></div><div>' + C.name + ', ' + C.street + ', Summerville, South Carolina' + '</div><div class="links"><a href="' + C.facebook + '">Facebook</a><a href="' + C.instagram + '">Instagram</a><a href="' + C.x + '">X</a></div><small>Sample site built for Dogs Baseball by Main Line Web Design. Not the club’s official site.</small></div>';

  // phone, mail and the club's own pages: written once in data.js
  var to = { call: ['tel:' + C.tel, C.phone], mail: ['mailto:' + C.email, C.email], venmo: [C.venmo], facebook: [C.facebook], instagram: [C.instagram], x: [C.x], calendar: [C.calendar] };
  document.querySelectorAll('[data-link]').forEach(function (a) { var t = to[a.dataset.link]; a.href = t[0]; if (!a.textContent.trim() && t[1]) a.textContent = t[1]; });

  // wherever he is, he notices when you poke him
  var pose = $('.pose'), look;
  function wow(p) { clearTimeout(look); p.style.setProperty('--pop', 1); look = setTimeout(function () { p.style.setProperty('--pop', 0); }, 420); }
  document.querySelectorAll('.pose').forEach(function (p) { p.addEventListener('click', function () { wow(p); if ($('.clod', p)) { p.classList.add('dig'); setTimeout(function () { p.classList.remove('dig'); }, 240); } }); });

  var P = { teams: teams, coaches: coaches, tryouts: tryouts, dungeon: dungeon, college: college, photos: photos, sponsors: sponsors };
  if (P[page]) P[page]();

  function ask(t) { return 'tryouts.html?team=' + encodeURIComponent(t); }
  function pic(c, lazy) { return '<img' + (c.cut ? ' class="cut"' : c.whole ? ' class="whole"' : '') + ' src="img/coach/' + c.img + '.webp" width="' + c.w + '" height="' + c.h + '" alt="' + c.alt + '" style="object-position:' + c.pos + '"' + (lazy ? ' loading="lazy"' : '') + '>'; }
  // bring something into view, but never push the top of its row off the screen
  function show(el, top) {
    requestAnimationFrame(function () {
      var r = el.getBoundingClientRect(), t = (top || el).getBoundingClientRect().top - 12, by = Math.min(r.bottom - innerHeight + 16, t);
      if (by > 0) scrollBy({ top: by, behavior: calm.matches ? 'auto' : 'smooth' });
    });
  }

  function teams() {
    var ol = $('#teams'), n = D.teams.length, last = 0;
    ol.innerHTML = D.teams.map(function (t, i) {
      var c = D.coaches[t.id], sq = t.age.split(' ');
      return '<li style="--i:' + i + ';--w:' + (66 + i * 26 / (n - 1)).toFixed(1) + '%"><button type="button" aria-expanded="false" aria-controls="m' + i + '"><b>' + sq[0] + (sq[1] ? ' <i>' + sq[1] + '</i>' : '') + '</b><span>' + t.coach + '</span><svg viewBox="0 0 92 104" aria-hidden="true"><path fill="#fff" d="M34 0h24v50h34L46 104 0 50h34z"/></svg></button>' +
        '<div class="tell" id="m' + i + '" hidden>' + (c.img ? pic(c, 1) : '') + '<div class="wd"><p class="who">' + t.age + ', ' + c.name + '</p><p class="did">' + c.did + '</p><p>' + (t.card || t.note) + '</p><a class="btn" href="' + ask(t.age) + '">Ask about ' + t.age + '</a><br><a class="more" href="coaches.html#' + t.id + '">Read about ' + c.name + '</a></div></div></li>';
    }).join('');
    var wide = matchMedia('(min-width:1180px)');
    function open(li, quiet) {
      var y = li.getBoundingClientRect().top;                                      // the row he tapped stays under the thumb when the one above it closes
      ol.querySelectorAll('li.open').forEach(function (o) { if (o !== li) shut(o); });
      li.classList.add('open'); $('button', li).setAttribute('aria-expanded', true); $('.tell', li).hidden = false;
      if (!quiet && !wide.matches) { scrollBy({ top: li.getBoundingClientRect().top - y, behavior: 'instant' }); show(li); }
    }
    function shut(li) { li.classList.remove('open'); $('button', li).setAttribute('aria-expanded', false); $('.tell', li).hidden = true; }
    ol.addEventListener('click', function (e) {
      if (!wide.matches && Date.now() - last < 450) { e.preventDefault(); return; }   // phone: the rows just moved, so a fast second tap does nothing
      var b = e.target.closest('button'); if (!b) return; var li = b.parentNode;
      if (li.classList.contains('open')) { if (!wide.matches) shut(li); } else { open(li); last = Date.now(); }
      if (pose) wow(pose);
    }, true);
    var want = q.get('team'), i = D.teams.findIndex(function (t) { return t.age === want; });
    if (wide.matches || i > -1) open(ol.children[i > -1 ? i : 2], i < 0);
    wide.addEventListener('change', function () { if (wide.matches && !$('li.open', ol)) open(ol.children[2], 1); });
  }

  function coaches() {
    var T = {}; D.teams.forEach(function (t) { (T[t.id] = T[t.id] || []).push(t.age); });
    // order and shape of every block on the page. word = no picture, big type on a color
    var order = [['hickey', 'first'], ['guerrero', 'word'], ['simmons', 'half'], ['perrone', 'word paper'], ['parisi', 'half left'], ['conner', 'word'], ['mcall', 'night'], ['outz', 'word turfy'], ['thompson', 'big'], ['reuber', 'half'], ['herndon', 'half left'], ['hunt', 'word paper']];
    $('#staff').innerHTML = order.map(function (o, i) {
      var c = D.coaches[o[0]], half = /half/.test(o[1]);
      return '<article id="' + o[0] + '" class="' + o[1] + '"><div class="tabs">' + T[o[0]].map(function (a) { return '<span>' + a + '</span>'; }).join('') + '</div>' + (c.img && !half ? pic(c, i) : '') +
        '<div class="tx">' + (c.img && half ? pic(c, 1) : '') + '<h2>' + c.did + '</h2><p class="nm">' + c.name + (c.role ? '<span>' + c.role + '</span>' : '') + '</p><p class="st">' + c.story + '</p><p class="asks">' + T[o[0]].map(function (a) { return '<a class="askhim" href="' + ask(a) + '">Ask about ' + a + '</a>'; }).join(' ') + '</p></div></article>';
    }).join('');
    var h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView({ behavior: 'instant' });   // straight there, no long ride down
    // fetch: he runs off and comes back with somebody
    var run = $('.run'), print = $('.print'), bag = ['simmons', 'guerrero', 'thompson', 'perrone', 'hickey', 'mcall', 'parisi', 'outz', 'reuber', 'conner', 'herndon', 'hunt'], n = 0, busy = false;
    function card() { var id = bag[n % bag.length], c = D.coaches[id], im = c.img && !c.type; print.href = '#' + id; print.innerHTML = (im ? pic(c) + '<b>' + c.short + '</b>' : '<div class="big">' + c.short + '</div>') + (im ? '' : '<b>' + c.name + '</b>') + '<span>' + (im ? c.name + ', ' : '') + T[id].join(', ') + '</span>'; }
    function go() {
      if (busy) return; n++;
      if (calm.matches) return card();
      busy = true; run.classList.add('off');
      setTimeout(function () { run.className = 'run on'; card(); run.offsetWidth; run.className = 'run home'; setTimeout(function () { run.className = 'run'; busy = false; wow(pose); }, 430); }, 390);
    }
    card(); $('#throw').addEventListener('click', go); pose.addEventListener('click', go);
  }

  function bad(form, names) {
    var miss = names.filter(function (n) { return !form.elements[n[0]].value.trim(); }), p = $('.oops', form);
    p.hidden = !miss.length;
    form.querySelectorAll('.miss').forEach(function (x) { x.classList.remove('miss'); });
    miss.forEach(function (n) { form.elements[n[0]].closest('.field').classList.add('miss'); });
    if (!miss.length) return false;
    p.textContent = 'He still needs ' + miss.map(function (m) { return m[1]; }).join(miss.length === 2 ? ' and ' : ', ') + '.'; 
    var el = form.elements[miss[0][0]]; (el.closest('.two') || el.closest('.field')).before(p);   // the message stands right above the first empty field
    el.focus({ preventScroll: true }); scrollBy({ top: p.getBoundingClientRect().top - 90, behavior: 'instant' });   // high up, so the keyboard does not cover the field
    return true;
  }

  // a field that gets its answer loses its outline, and the message goes when nothing is missing
  function filled(e) {
    var w = e.target.closest('.miss'), f = e.target.form; if (!w || !e.target.value.trim()) return;
    w.classList.remove('miss'); if (!$('.miss', f)) $('.oops', f).hidden = true;
  }

  function tryouts() {
    var f = $('#tryout'), sign = $('.sign'), send = $('#send'), team = $('#team'), born = $('#born'), gulp = $('#gulp');
    D.teams.forEach(function (t) { team.add(new Option(t.age + ', ' + t.coach, t.age)); });
    for (var y = 2020; y > 2007; y--) born.add(new Option(y, y));
    var want = q.get('team'), about = q.get('about');
    if (want && D.teams.some(function (t) { return t.age === want; })) team.value = want;
    if (about && f.querySelector('[value="' + about + '"]')) f.querySelector('[value="' + about + '"]').checked = true;
    function name() { var a = f.elements.about.value, t = team.value; send.textContent = a === 'camp' ? 'Ask about winter camp' : (a === 'private' ? 'Ask for a private tryout' : 'Ask about ' + (t || 'an open spot')) + (a === 'private' && t ? ', ' + t : ''); }
    // winter camp is 8U to 12U only
    function camp() { var on = f.elements.about.value === 'camp'; [].forEach.call(team.options, function (o) { o.disabled = on && parseInt(o.value, 10) > 12; }); if (team.selectedOptions[0].disabled) team.value = ''; }
    f.addEventListener('change', function (e) { camp(); name(); filled(e); }); f.addEventListener('input', filled); camp(); name();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (bad(f, [['kid', 'the player’s first name'], ['initial', 'a last initial'], ['born', 'a birth year'], ['parent', 'your name'], ['reach', 'your phone or email']])) return;
      if (document.activeElement) document.activeElement.blur();
      var end = function () { f.hidden = true; f.classList.remove('going'); f.style.height = ''; sign.classList.add('gone'); gulp.hidden = false; gulp.focus({ preventScroll: true }); wow(pose); };
      scrollTo({ top: 0, behavior: 'auto' });
      if (calm.matches) return end();
      f.style.height = f.offsetHeight + 'px'; f.offsetHeight; f.classList.add('going'); f.style.height = '0px'; pose.style.setProperty('--pop', 1);
      setTimeout(end, 720);
    });
    $('.again', gulp).addEventListener('click', function () { f.hidden = false; gulp.hidden = true; sign.classList.remove('gone'); wow(pose); scrollTo(0, 0); });
  }

  function dungeon() {
    var room = $('#room'), b = $('#lights'), last = 0;
    function flip() { if (Date.now() - last < 450) return; last = Date.now(); var on = room.classList.toggle('on'); b.textContent = on ? 'Lights off' : 'Turn the lights on'; wow(pose); }
    b.addEventListener('click', flip); pose.addEventListener('click', flip);
  }

  function college() {
    $('#college').innerHTML = D.college.map(function (c) { return '<section><h2>' + c.school + '<span>' + c.where + '</span></h2><ul>' + c.who.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></section>'; }).join('');
  }

  function photos() {
    var all = D.photos.concat({ f: 'moms', w: 1270, h: 640, c: 'Mother’s Day, May 10, 2026.', alt: $('.shot img').alt });
    var fig = function (p) { return '<figure class="' + p.s + '"><button class="shot" type="button" data-i="' + p.f + '"><img src="img/' + p.f + '.webp" width="' + p.w + '" height="' + p.h + '" alt="' + p.alt + '" loading="lazy"></button><figcaption>' + p.c + '</figcaption></figure>'; };
    $('#album').innerHTML = D.photos.filter(function (p) { return !p.pink; }).map(fig).join('');
    $('#pinks').innerHTML = D.photos.filter(function (p) { return p.pink; }).map(fig).join('');
    all.sort(function (a, b) { return !!(a.pink || a.f === 'moms') - !!(b.pink || b.f === 'moms'); });
    var box, at = 0;
    function put(i) { at = (i + all.length) % all.length; var p = all[at], im = $('img', box); im.width = p.w; im.height = p.h; im.src = 'img/' + p.f + '.webp'; im.alt = p.alt; $('p', box).textContent = p.c;
      var h = $('.slide', box); h.classList.toggle('fits', !!p.pink); h.scrollLeft = (h.scrollWidth - h.clientWidth) / 2; im.onload = function () { h.scrollLeft = (h.scrollWidth - h.clientWidth) / 2; }; }
    document.addEventListener('click', function (e) {
      var s = e.target.closest('.shot'); if (!s) return;
      if (!box) {
        box = document.createElement('dialog'); box.className = 'box'; box.setAttribute('aria-label', 'Photo');
        box.innerHTML = '<button class="shut" type="button">Close</button><div class="hold"><div class="slide" tabindex="0" aria-label="Slide sideways to see all of it"><img alt=""></div><p></p></div><div class="nav"><button type="button">Back</button><button type="button">Next</button></div>';
        document.body.appendChild(box); var n = box.querySelectorAll('.nav button');
        $('.shut', box).addEventListener('click', function () { box.close(); });
        n[0].addEventListener('click', function () { put(at - 1); }); n[1].addEventListener('click', function () { put(at + 1); });
        box.addEventListener('keydown', function (k) { if (k.key === 'ArrowRight') put(at + 1); if (k.key === 'ArrowLeft') put(at - 1); });
        box.addEventListener('click', function (c) { if (c.target === box || c.target.classList.contains('hold')) box.close(); });
      }
      box.showModal(); put(all.findIndex(function (p) { return p.f === s.dataset.i; }));
    });
  }

  function sponsors() {
    var f = $('#feed'), biz = $('#biz'), bowl = $('#onbowl'), done = $('#licked');
    function fit() { bowl.textContent = biz.value.trim() || 'Your name'; bowl.style.fontSize = ''; var max = bowl.clientWidth, z = parseFloat(getComputedStyle(bowl).fontSize); while (bowl.scrollWidth > max && z > 14) bowl.style.fontSize = --z + 'px'; }
    biz.addEventListener('input', function () { fit(); wow(pose); }); f.addEventListener('input', filled);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (bad(f, [['biz', 'a name for the bowl'], ['reach', 'your phone or email']])) return;
      f.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); show(done); wow(pose);
    });
    $('.again', done).addEventListener('click', function () { f.reset(); fit(); f.hidden = false; done.hidden = true; });
  }

  // the tongue
  var lick = $('.lick'); if (!lick) return;
  var tongue = $('.tongue'), roll = $('.roll'), pack = $('.pack'), pull = $('.pull'), nose = $('.nose'), dog = $('.dog', lick), label = $('span', pull);
  var out = false, boop = false, dragged = false, far = false, settle, blink, opened = 0;
  var arrow = '<svg viewBox="0 0 92 104" aria-hidden="true"><path fill="#fff" d="M34 0h24v50h34L46 104 0 50h34z"/></svg>';
  pack.innerHTML = D.teams.map(function (t, i) {
    return '<li><button type="button" aria-expanded="false" aria-controls="t' + i + '"><b>' + t.age + '</b><span>' + t.coach + '</span>' + arrow + '</button><div id="t' + i + '" hidden>' + t.note + '<br><a href="tryouts.html?team=' + encodeURIComponent(t.age) + '">Ask about ' + t.age + '</a></div></li>';
  }).join('');
  var full = function () { return pack.offsetHeight; };
  var pop = function (v) { lick.style.setProperty('--pop', v); };
  // what the words beside the tongue say: pull it, then tap a team. His nose only when it is back on the screen after a look down the list
  function say() {
    lick.classList.toggle('boop', out && boop);
    label.textContent = !out ? 'Pull his tongue.' : boop ? 'Boop his nose.' : 'Tap your team.';
  }
  function set(open, now) {
    clearTimeout(settle); clearTimeout(blink);
    if (open) opened = Date.now();
    out = open; boop = far = false; lick.classList.toggle('out', open); pop(open ? 1 : 0);
    roll.classList.remove('go');
    if (open) pack.querySelectorAll('[aria-expanded=true]').forEach(function (b) { b.setAttribute('aria-expanded', false); b.nextElementSibling.hidden = true; });
    if (now || calm.matches) roll.style.height = open ? 'auto' : 0;
    else {
      roll.style.height = roll.offsetHeight + 'px'; roll.offsetHeight; roll.classList.add('go');
      roll.style.height = (open ? full() : 0) + 'px';
      if (open) settle = setTimeout(function () { roll.classList.remove('go'); roll.style.height = 'auto'; }, 650);
    }
    pack.inert = !open; pull.setAttribute('aria-expanded', open); nose.tabIndex = open ? 0 : -1; say();
  }
  function shut() { set(false); if (scrollY > 40) scrollTo(0, 0); }
  function team(b) {
    var p = b.nextElementSibling, o = p.hidden;
    if (!o && Date.now() - opened < 450) return;                              // a fast second tap does nothing
    p.hidden = !o; b.setAttribute('aria-expanded', o);
    if (o) { opened = Date.now(); show(p, b); }                              // the note must be on the screen, not under it
    if (roll.classList.contains('go')) { clearTimeout(settle); roll.classList.remove('go'); roll.style.height = 'auto'; }
  }
  // the arrow points at the tongue, so it opens the team it points at
  function beside() {
    var a = $('svg', pull).getBoundingClientRect(), y = a.top + a.height / 2, near, gap = 1e9;
    pack.querySelectorAll('button').forEach(function (b) { var r = b.getBoundingClientRect(), g = Math.max(r.top - y, y - r.bottom, 0); if (g < gap) { gap = g; near = b; } });
    return near;
  }
  pull.addEventListener('click', function () {
    if (out && Date.now() - opened < 700) return;                             // a double tap only pulls, it never picks a team
    if (!out) set(true); else if (boop) shut(); else team(beside()); });
  nose.addEventListener('click', function () { set(!out); });
  // the rest of his face: poke an eye and it pops, touch anything else and the tongue comes out
  dog.addEventListener('click', function (e) {
    if (e.target.closest('.eye,.eye2')) { clearTimeout(blink); pop(out ? 0 : 1); blink = setTimeout(function () { pop(out ? 1 : 0); }, 500); }
    else if (!out) set(true);
  });
  // went down the list and came back up to his face: time for the nose. Down again: back to the teams
  addEventListener('scroll', function () {
    if (!out) return;
    var r = nose.getBoundingClientRect(), seen = r.top > 0 && r.bottom < innerHeight;
    if (r.bottom < 0) far = true;
    if (boop !== (far && seen) && (seen || r.bottom < 0)) { boop = far && seen; say(); }
  }, { passive: true });
  $('.roll-up').addEventListener('click', function (e) { e.stopPropagation(); shut(); });
  tongue.addEventListener('click', function (e) {
    if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; return; }
    if (Date.now() - opened < 700) { e.preventDefault(); e.stopPropagation(); return; }
    var b = e.target.closest('.pack button');
    if (b) return team(b);
    if (!out && !e.target.closest('a')) set(true);
  }, true);

  // pull with a thumb or a mouse: the tongue follows the finger, one to one. Even a short tug counts.
  var y0 = null, d = 0;
  function start(y) { if (out || scrollY > 4) return; y0 = y; d = 0; dragged = false; clearTimeout(settle); roll.classList.remove('go'); }
  function move(y, e) {
    if (y0 === null) return; d = y - y0;
    if (d > 0 && e.cancelable) e.preventDefault();      // so the phone does not drag the page along
    if (d < 6 && !dragged) { if (d < -6) y0 = null; return; }
    dragged = true;
    roll.style.height = Math.min(Math.max(d, 0), full()) + 'px'; pop(Math.min(1, .25 + d / 160));
  }
  function end() { if (y0 === null) return; y0 = null; if (dragged) { set(d > 12); setTimeout(function () { dragged = false; }, 60); } }
  tongue.addEventListener('touchstart', function (e) { if (e.touches.length === 1) start(e.touches[0].clientY); }, { passive: true });
  tongue.addEventListener('touchmove', function (e) { move(e.touches[0].clientY, e); }, { passive: false });
  tongue.addEventListener('touchend', end); tongue.addEventListener('touchcancel', end);
  tongue.addEventListener('mousedown', function (e) { if (e.button) return; e.preventDefault(); start(e.clientY); });
  addEventListener('mousemove', function (e) { move(e.clientY, e); }); addEventListener('mouseup', end);
  set(false, true);
})();

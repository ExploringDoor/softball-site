/* Header, menu and footer for every page, and the Wolf Den doors on the home page. */
(function () {
  var D = window.CTW, $ = function (s) { return document.querySelector(s); }, home = document.body.classList.contains('home');
  var tel = function (n) { return 'tel:+1' + n.replace(/\D/g, ''); };
  var usd = function (n) { return '$' + n; };

  /* ---------- header, menu, footer ---------- */
  $('#top').innerHTML =
    '<a class="brand" href="index.html"><img src="img/logo-edge.webp" width="44" height="58" alt="Wolfpack logo"><div>' + (home ? '<h1>' : '<b>') + D.club.name.replace(' ', ' <br>') + (home ? '</h1>' : '</b>') + '<span>Travel baseball in Bridgeport, 8U to 17U</span></div></a>' +
    '<button class="steel" id="mbtn" aria-haspopup="dialog">Menu</button>';
  var pages = [['join.html', 'Join the Pack', 1], ['programs.html', 'Programs'], ['cage.html', 'The Cage', 0, 'and winter clinics'], ['weight-room.html', 'Weight Room'],
    ['titles.html', 'Titles'], ['college.html', 'College'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['contact.html', 'Contact']];
  var here = location.pathname.split('/').pop().replace(/\.html$/, '');
  var m = document.createElement('div');
  m.className = 'menu'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Menu');
  m.innerHTML = '<nav class="pane"><button class="steel shut">Close</button>' +
    pages.map(function (p) { return '<a class="row' + (p[2] ? ' hot' : '') + '" href="' + p[0] + '"' + (p[0].replace('.html', '') === here ? ' aria-current="page"' : '') + '>' + p[1] + (p[3] ? ' <i>' + p[3] + '</i>' : '') + '</a>'; }).join('') +
    '<p><a href="' + tel(D.contact.cell) + '">Call Chris<br>' + D.contact.cell + '</a></p></nav>';
  document.body.appendChild(m);
  function menu(on) { m.classList.toggle('on', on); document.documentElement.style.overflow = on ? 'hidden' : ''; (on ? m.querySelector('.shut') : $('#mbtn')).focus({ preventScroll: true }); }
  $('#mbtn').onclick = function () { menu(true); };
  m.querySelector('.shut').onclick = function () { menu(false); };
  m.onclick = function (e) { if (e.target === m || e.target.closest('[aria-current]')) menu(false); };   // computer: a click on the wall beside the door
  m.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return menu(false);
    if (e.key !== 'Tab') return;
    var f = m.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  $('#foot').innerHTML = '<div>' + D.building.name + ', ' + D.building.street + ', ' + D.building.town + '. ' + D.building.hours + '.<span data-holiday></span></div>' +
    '<div class="reach"><a href="' + tel(D.contact.cell) + '">' + D.contact.who + ', ' + D.contact.cell + '</a><a href="mailto:' + D.contact.email + '">' + D.contact.email + '</a></div>' +
    '<small>Sample site built for Connecticut Wolfpack by Main Line Web Design. Not the club\u2019s official site.</small>';

  /* ---------- shared by every page ---------- */
  // We do not know their holiday hours. December 24 to January 1, wherever the hours are printed, say so.
  var md = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', timeZone: 'America/New_York' });
  CTW.offday = ['12/24', '12/25', '12/26', '12/31', '01/01'].indexOf(md) > -1;
  if (CTW.offday) document.querySelectorAll('[data-offday]').forEach(function (e) { e.textContent = e.dataset.offday; });
  if (md >= '12/24' || md === '01/01') document.querySelectorAll('[data-holiday]').forEach(function (e) { e.textContent = ' Holiday hours can differ, call first.'; });
  // A form that sends nothing. When it is sent it goes away and one plain sentence takes its place.
  CTW.sent = function (box, words) {
    box.innerHTML = '<div class="tb sentbox" role="status" tabindex="-1"><div><b>' + words[0] + '</b><span>' + words[1] + '</span></div></div>';
    var s = box.firstChild; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'center' });
  };
  // Same button twice in a hurry counts once
  var lastEl, lastAt = 0;
  CTW.twice = function (el) { var n = Date.now(), y = el === lastEl && n - lastAt < 450; if (!y) { lastEl = el; lastAt = n; } return y; };
  // Tap a picture, see all of it
  var box = document.createElement('dialog'); box.className = 'look'; box.setAttribute('aria-label', 'Picture');
  box.innerHTML = '<img alt=""><p></p><button class="steel">Close</button>'; document.body.appendChild(box);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-look]'); if (!a) return;
    e.preventDefault(); var i = a.querySelector('img');
    box.querySelector('img').src = a.getAttribute('href'); box.querySelector('img').alt = i ? i.alt : ''; box.querySelector('p').textContent = a.dataset.look;
    if (!box.open) { box.showModal(); box.at = Date.now(); }
  });
  box.addEventListener('click', function () { if (Date.now() - box.at > 350) box.close(); });
  if (!home) return;

  /* ---------- programs on the glass ---------- */
  $('#progs').innerHTML = D.programs.map(function (p) {
    return '<a class="prog" href="programs.html#' + p.id + '"><b>' + p.age + ' <i>' + p.season + '</i></b><em>' + usd(p.price) + '</em><span>' + p.dates + '. ' + p.games + '.</span></a>';
  }).join('') + '<p class="fine">Uniforms are extra. Payment plans are available.</p>';

  /* ---------- the colleges, each one once ---------- */
  var once = []; D.colleges.forEach(function (c) { c[1].replace(/ University$/, '').replace(/^University of /, '').replace(' Grad', '').split(' / ').forEach(function (n) { if (once.indexOf(n) < 0) once.push(n); }); });
  $('#went').innerHTML = once.sort().map(function (c, i) { return '<span>' + c + (i < once.length - 1 ? ' <i>/</i>' : '') + '</span>'; }).join(' ');

  /* ---------- the doors ---------- */
  var stage = $('.stage'), room = $('#room'), doors = $('#doors'), base = $('#base'), plate = $('#plate'), tags = room.querySelectorAll('.tag'), tv = $('#tv'), ch = -1;
  tags.forEach(function (t) { t.tabIndex = -1; t.setAttribute('aria-expanded', 'false'); });
  // Line the room up so the bare den wall sits behind the WOLF DEN lettering (photo x 235), and work out how far
  // the leaves have to come toward you to clear the phone: at 86 degrees a leaf still shows 14 percent of the door width.
  // Shut, the photo is placed in door units (the drawing is 980 wide): photo x 236 on the left edge of the glass,
  // the tallest trophy (photo y 58) 19 units under the top rail, the light switch (photo y 526) behind the word ONLY.
  function aim() {
    if (!stage.classList.contains('open')) room.scrollLeft = matchMedia('(min-width:900px)').matches ? 0 : room.firstElementChild.offsetWidth * .121;
    var u = doors.offsetWidth / 980, k = 1.122;
    stage.style.setProperty('--rs', (k * u * 1370 / room.firstElementChild.offsetWidth).toFixed(4));
    stage.style.setProperty('--rx', (doors.offsetLeft - 203 * u - room.offsetLeft + room.scrollLeft).toFixed(1) + 'px');
    stage.style.setProperty('--ry', (doors.offsetTop + 16.5 * u).toFixed(1) + 'px');
    stage.style.setProperty('--s', Math.max(1.5, 1.45 * stage.clientWidth / doors.offsetWidth).toFixed(3));
    tuck();
  }
  // Brass plates the open card would touch are put away while it is open. So is a plate that is more than half behind the frame.
  function tuck() {
    var c = base.classList.contains('on') && base.getBoundingClientRect(), v = room.getBoundingClientRect();
    tags.forEach(function (t) {
      var p = t.querySelector('b'), r = p && p.getBoundingClientRect();
      var mid = r && (r.left + r.right) / 2;
      t.classList.toggle('under', !!(r && (mid < v.left + 13 || mid > v.right - 13)) || !!(c && r && r.bottom > c.top - 6 && r.top < c.bottom + 6 && r.right > c.left - 6 && r.left < c.right + 6));
    });
  }
  aim(); addEventListener('resize', aim);
  var from; room.addEventListener('scroll', function () {        // one slide and the hint has done its job
    if (from === undefined) return;
    if (!base.classList.contains('first')) return tuck();
    if (Math.abs(room.scrollLeft - from) > 40) base.classList.remove('on', 'first');
  }, { passive: true });

  function open() {
    if (stage.classList.contains('open')) return;
    opened = Date.now(); stage.classList.add('moving', 'open'); setTimeout(function () { stage.classList.remove('moving'); }, 700); $('.hero').classList.add('in-den'); doors.disabled = true; doors.classList.add('gone');
    tags.forEach(function (t) { if (!t.hasAttribute('aria-hidden')) t.tabIndex = 0; });
    from = room.scrollLeft; show('hello'); room.focus({ preventScroll: true });
  }
  doors.onclick = open;
  var opened = 0, fresh = function () { return Date.now() - opened < 500; };   // the second half of a double tap on the doors does nothing

  function tune(i) {
    ch = i; var c = D.colleges[i], n = c[0].split(' '); tv.style.display = '';
    [n[0], n.slice(1).join(' '), c[1]].forEach(function (t, k) {   // each line shrinks to fit the screen
      var el = $('#tv' + (k + 1)); el.textContent = t; el.setAttribute('font-size', Math.min(k < 2 ? 56 : 28, 286 / (t.length * .56)));
    });
    var set = room.querySelector('.tag[data-c=tv]'); set.classList.add('lit'); set.setAttribute('aria-label', 'TV: next name on the college list');
    return '<h3 class="vh">' + c[0] + ', ' + c[1] + '</h3>' + (c[0] === D.worldSeries.name ? '<p>' + D.worldSeries.line + '</p>' : '') +   // the name and the school are already on the TV
      '<div class="do"><button data-next>Next channel</button><a href="college.html">All ' + D.colleges.length + ' names</a></div>';
  }
  var first = D.colleges.findIndex(function (c) { return c[0] === D.worldSeries.name; });
  var cards = {
    hello: function () { return '<p>Tap a brass plate.<span class="slide"> Slide to look around.</span></p>'; },
    trophies: function () { return '<h3>Two walls of them.</h3><p>' + D.titles.join('<br>') + '</p><p>Mike Fournier was the head coach for both.</p><div class="do"><a href="titles.html">See the photos</a></div>'; },
    tv: function () { return tune(ch < 0 ? first : (ch + 1) % D.colleges.length); },
    chair: function () { return '<h3>Call Chris about a spot</h3><p>Chris and Mike Fournier run the program.</p><div class="do"><a href="' + tel(D.contact.cell) + '">' + D.contact.cell + '</a><a href="join.html">Set up an eval</a></div>'; },
    wolf: function () { return '<img class="turf" src="img/turf-wolf.webp" width="900" height="506" alt="The C wolf set into green turf, seen from above"><h3>He is in the floor.</h3><div class="says"><img src="img/badge-1997.webp" width="400" height="401" alt="Round Wolfpack Baseball badge with the year 1997"><p>He is on the hats and the big wall too. Our round badge says 1997.</p></div>'; }
  };
  var tvAt = 0;                                  // a double tap on the TV must not skip a name
  function show(k) {
    tags.forEach(function (t) { t.setAttribute('aria-expanded', t.dataset.c === k ? 'true' : 'false'); });
    plate.innerHTML = cards[k]() + (k === 'hello' ? '' : '<button class="x" aria-label="Close">&times;</button>');
    base.classList.add('on'); base.classList.toggle('first', k === 'hello'); tuck();
    if (k === 'hello') return;
    plate.querySelector('.x').onclick = function () { hide(); show.last && show.last.focus({ preventScroll: true }); };
    var n = plate.querySelector('[data-next]'); if (n) n.onclick = function () { show('tv'); plate.querySelector('[data-next]').focus({ preventScroll: true }); };
  }
  function hide() { base.classList.remove('on', 'first'); tags.forEach(function (t) { t.setAttribute('aria-expanded', 'false'); }); tuck(); }
  base.onclick = function () { if (base.classList.contains('first') && !fresh()) hide(); };   // the welcome strip goes away when tapped
  room.onclick = function (e) {
    if (fresh()) return;
    var t = e.target.closest('.tag');
    if (!t) return hide();                       // bare wall or carpet puts the card away
    if (t.dataset.c === 'tv') { if (Date.now() - tvAt < 450) return; tvAt = Date.now(); }
    show.last = t; show(t.dataset.c);
    if (t.dataset.c === 'wolf') room.scrollTo({  // phone: bring the red C (photo x 885) to the middle, so it is there when the card closes
      left: room.firstElementChild.offsetWidth * 885 / 1370 - room.clientWidth / 2,
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
})();

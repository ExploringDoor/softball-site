/* The inner pages. Each block runs only where its box is on the page. */
(function () {
  var D = window.PTC, T = window.ptcTry, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 900px)');
  var by = {}; D.seats.forEach(function (s) { by[s.id] = s; });
  var low = function (t) { return t.charAt(0).toLowerCase() + t.slice(1); };
  function ballSvg(cls) { return '<svg class="' + (cls || 'dropball') + '" viewBox="-19 -19 38 38" aria-hidden="true">' + ptcBall + '</svg>'; }

  /* ----- pictures: the whole picture is the button, the caption is under it ----- */
  function pic(k, eager) {
    var p = D.photos[k];
    return '<figure id="' + k + '" class="shot' + (p.w < 700 ? ' sm' : '') + '"><button type="button" class="pic" data-pic-open="' + k + '" aria-label="See it bigger: ' + p.team + ', ' + p.when + '"><img src="img/photos/' + k + '.webp" width="' + p.w + '" height="' + p.h + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async" alt="' + p.alt + '"></button>' +
      '<figcaption><b>' + p.team + '</b><span>' + p.what + '</span><span class="w">' + p.when + (p.where ? ', ' + p.where : '') + '</span>' + (p.said ? '<q>' + p.said + '</q>' : '') + '</figcaption></figure>';
  }
  var box;
  function openPic(k, from) {
    var p = D.photos[k];
    if (!box) {
      box = document.createElement('div'); box.className = 'big'; box.hidden = true;
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Picture');
      box.innerHTML = '<button class="plate menu-btn" type="button">Close</button><img alt=""><p></p>';
      document.body.appendChild(box);
      var shut = box.shut = function () { box.hidden = true; document.documentElement.style.overflow = ''; if (box.from) box.from.focus({ preventScroll: true }); };
      box.addEventListener('click', function () { if (Date.now() - box.at > 350) ptcLayer.close(); });          // a double tap opens it once
      addEventListener('keydown', function (e) { if (box.hidden) return; if (e.key === 'Escape') ptcLayer.close(); if (e.key === 'Tab') { e.preventDefault(); $('button', box).focus(); } });
    }
    box.at = Date.now(); box.from = from; var i = $('img', box); i.src = 'img/photos/' + k + '.webp'; i.width = p.w; i.height = p.h; i.alt = p.alt;
    $('p', box).textContent = p.team + '. ' + p.what + ', ' + p.when + '.';
    box.hidden = false; document.documentElement.style.overflow = 'hidden'; $('button', box).focus(); ptcLayer.open(box.shut);
  }
  $$('[data-pic]').forEach(function (e) { e.innerHTML = pic(e.dataset.pic); });
  $$('[data-kind]').forEach(function (e) { e.textContent = D.kinds[e.dataset.kind]; });

  /* ----- the facts of one seat ----- */
  function facts(s) {
    return '<dt>Tryout</dt><dd>' + T[s.tryout] + '</dd><dt>Season</dt><dd>' + (s.puma ? D.season.puma : D.season.local) + '</dd><dt>Cost</dt><dd>About ' + D.season.cost + '</dd>';
  }
  function askWords(s) { return s.tryout === 'jan10' ? 'Sign up for January 10' : 'Ask about ' + (s.ask || low(s.name)); }

  /* ----- teams: the cart from above ----- */
  var tc = $('#topcart');
  if (tc) {
    var rows = [], last = null;
    D.seats.forEach(function (s) { var g = s.big || 'HS'; if (!last || last.g !== g) rows.push(last = { g: g, plate: s.plate, seats: [] }); last.seats.push(s); });
    var html = '<div class="t-hood p-only">' + ptcHood() + '</div><div class="t-hood d-only">' + ptcHood(true) + '</div>';
    var gname = function (g) { return g === 'HS' ? 'High school' : g + ' grade'; };
    // the strip with the grade and the plate comes first in every row and is a button too
    var strip = function (g, name, plate) { return '<button type="button" class="shelf" data-grade="' + g + '" aria-label="' + (g === 'back' ? 'The back seat' : name + ', every team') + '"><span class="gname">' + name + '</span><b class="tag">' + plate + '</b></button>'; };
    rows.forEach(function (r, i) {
      html += '<div class="trow' + (i % 2 ? ' ax' : '') + '" data-row="' + r.g + '">' + strip(r.g, gname(r.g), r.plate) + '<div class="well"><div class="bench">' + r.seats.map(function (s) {
        return '<button type="button" class="ts" data-seat="' + s.id + '" aria-pressed="false" aria-label="' + s.name + '"><span>' + (s.puma ? (r.seats.length > 1 ? 'Puma' : 'Boys Puma') : /girls/i.test(s.name) ? 'Girls' : 'Boys') + '</span></button>';
      }).join('') + '</div></div></div>';
    });
    html += '<div class="trow ax rearrow" data-row="back">' + strip('back', 'Back seat', 'ASK') + '<div class="well"><div class="bench"><button type="button" class="ts" data-seat="back" aria-pressed="false"><span>4th? 11th?</span></button></div></div></div>';
    html += '<div class="t-tail p-only">' + ptcTail() + '</div><div class="t-tail d-only">' + ptcTail(true) + '</div>';
    tc.innerHTML = html;
    $('#withpics').innerHTML = D.seats.filter(function (s) { return s.page; }).map(function (s) { return '<a href="' + s.page + '"><b class="tag">' + s.plate + '</b>' + s.name + '</a>'; }).join('');
    var tcard = document.createElement('div'), cur = null; tcard.className = 'tcard'; tcard.setAttribute('aria-live', 'polite');
    var put = function (row) { if (wide.matches) $('#slot').appendChild(tcard); else row.after(tcard); };
    var fresh = 0, DID = { jan10: 'Free tryout, January 10', ask: 'No tryout date set', dec20: 'Tried out December 20', dec13: 'Tried out December 13', nov8: 'Tried out November 8' };
    var take = function (id, quiet, el) {
      if (id === cur) return; cur = id;
      var b = $('[data-seat="' + id + '"]', tc), g = b ? null : rows.filter(function (r) { return 'g' + r.g === id; })[0], row = b ? b.closest('.trow') : $('[data-row="' + g.g + '"]', tc), s = by[id];
      el = el && row.contains(el) ? el : b || $('.shelf', row); var y = el.getBoundingClientRect().top;
      $$('.ts', tc).forEach(function (x) { x.setAttribute('aria-pressed', x === b); var o = $('.dropball', x); if (o) o.remove(); });
      if (b) b.insertAdjacentHTML('beforeend', ballSvg()); tc.classList.toggle('taken', !!b);
      tcard.innerHTML = g ? '<h3>' + gname(g.g) + ', class of ' + g.plate + '</h3><div class="pick">' + g.seats.map(function (q) { return '<button type="button" class="plate" data-seat="' + q.id + '">' + (q.puma ? 'Boys, Puma' : /girls/i.test(q.name) ? 'Girls' : 'Boys') + '<small>' + DID[q.tryout] + '</small></button>'; }).join('') + '</div>'
        : s ? '<h3>' + s.name + '</h3><dl>' + facts(s) + '</dl><div class="go"><a class="plate" href="tryouts.html?seat=' + id + '">' + askWords(s) + '</a>' + (s.page ? '<a class="more" href="' + s.page + '">Their page, with pictures</a>' : '') + '</div>'
        : '<h3>4th or 11th grader?</h3><p>We take 4th to 11th. 11th grade girls, try <button type="button" class="inlink" data-seat="hs-girls">High school girls</button>. Everybody else, ask us where you fit.</p><div class="go"><a class="plate" href="tryouts.html?seat=back">Ask about a seat</a></div>';
      put(row); fresh = Date.now();
      if (quiet) { row.scrollIntoView({ block: 'center', behavior: 'instant' }); return; }
      scrollBy({ top: el.getBoundingClientRect().top - y, behavior: 'instant' });                 // what you tapped stays under the finger
      var c = tcard.getBoundingClientRect(), over = c.bottom + 14 - innerHeight, up = row.getBoundingClientRect().top - 8;
      if (over > 0) scrollBy({ top: wide.matches ? over : Math.min(over, up), behavior: still.matches ? 'instant' : 'smooth' });
      else if (up < 0 && !wide.matches) scrollBy({ top: up, behavior: still.matches ? 'instant' : 'smooth' });
    };
    $('.above').addEventListener('click', function (e) {
      if (e.target.closest('.tcard') && Date.now() - fresh < 400) { e.preventDefault(); return; }          // the second half of a double tap
      var b = e.target.closest('[data-seat], [data-grade]'); if (!b) return;
      if (b.dataset.seat) return take(b.dataset.seat, false, b);
      var r = rows.filter(function (q) { return q.g === b.dataset.grade; })[0];
      take(!r ? 'back' : r.seats.length === 1 ? r.seats[0].id : 'g' + r.g, false, b);
    });
    wide.addEventListener('change', function () { if (cur) put(($('[data-seat="' + cur + '"]', tc) || $('[data-row="' + cur.slice(1) + '"]', tc)).closest('.trow')); });
    var want = new URLSearchParams(location.search).get('seat');
    if (want && (by[want] || want === 'back')) take(want, true);
  }

  /* ----- one team: the back of the cart, then what that grade did ----- */
  var id = document.body.dataset.team;
  if (id) {
    var s = by[id], t = D.teams[id], k = D.seats.indexOf(s);
    $('#rear').innerHTML = ptcRear({ plate: s.plate, prizes: t.prizes });
    $('#facts').innerHTML = facts(s) + (s.puma ? '<dt>Plays in</dt><dd>The Puma Circuit</dd>' : '');
    $('#ask').textContent = askWords(s);
    $('#before').innerHTML = '<h2>' + t.before + '</h2>' + (t.note ? '<p class="note">' + t.note + '</p>' : '') + '<div class="run-pics n' + t.pics.length + '">' + t.pics.map(function (p) { return pic(p); }).join('') + '</div>';
    var near = function (x, w, name, url) { return '<a href="' + (x ? x.page || 'teams.html?seat=' + x.id : url) + '"><span>' + w + '</span><b>' + (x ? x.name : name) + '</b></a>'; };
    $('#aisle').innerHTML = near(D.seats[k - 1], 'One seat up') + near(D.seats[k + 1], 'One seat back', 'The back seat', 'teams.html?seat=back');
  }

  /* ----- tryouts ----- */
  var reg = $('#reg');
  if (reg) {
    var seat = new URLSearchParams(location.search).get('seat'), S = by[seat], st = { sex: '', grade: '', kind: '' }, GR = ['4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th'];
    if (S) { st.sex = /girls/i.test(S.name) ? 'girls' : 'boys'; st.grade = S.big || ''; st.kind = S.puma ? 'puma' : ''; }
    var hsAsk = seat === 'hs-girls', back = seat === 'back';
    $('#grades').innerHTML = GR.map(function (g) { return '<button type="button" data-grade="' + g + '">' + g + '</button>'; }).join('');
    var sizes = ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL'].map(function (z) { return '<option>' + z + '</option>'; }).join('');
    $$('select', reg).forEach(function (e) { e.innerHTML = '<option value="">Pick a size</option>' + sizes; });
    var DAY = { dec20: 'December 20', dec13: 'December 13', nov8: 'November 8' };
    // which team a grade and a girl or boy land on
    var find = function () {
      if (hsAsk) return by['hs-girls'];
      var g = parseInt(st.grade, 10); if (!g || !st.sex) return null;
      if (st.sex === 'girls') return g > 9 ? by['hs-girls'] : by[g + '-girls'] || null;
      if (g === 10) return by['10-puma'];
      return (st.kind === 'puma' && by[g + '-puma']) || by[g + '-boys'] || null;
    };
    // January 10 is for 6th, 7th and 8th grade girls and nobody else
    var janDay = function () { return st.sex !== 'boys' && (!st.grade || /^[678]th$/.test(st.grade)) && !hsAsk && !back; };
    var lotKey = '';
    var draw = function () {
      var x = find(), picked = st.sex && st.grade, jan = janDay(), nm = x ? x.name.replace('boys, Puma', 'Puma boys') : picked ? st.grade + ' grade ' + st.sex : '';
      $$('[data-sex]', reg).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sex === st.sex); });
      $$('[data-grade]', reg).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.grade === st.grade); });
      $$('[data-kindof]', reg).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.kindof === (st.kind || 'local')); });
      $('#f-kind').hidden = !(st.sex === 'boys' && (st.grade === '7th' || st.grade === '9th'));
      $('#r-plate').textContent = st.grade ? 2039 - parseInt(st.grade, 10) : hsAsk ? 'HS' : 'PTC';       // 5th grade is 2034
      $('#r-top').textContent = st.grade ? 'Class of' : hsAsk ? 'High school' : 'Your plate';
      var head = $('#t-head'), sub = $('#t-sub'), f = $('#t-facts'), status = $('#r-status');
      if (jan) {
        head.textContent = x ? nm + ', January\u00a010' : 'Free tryout, January\u00a010';
        sub.textContent = x ? 'Yours is the next one, and it’s free.' : '6th, 7th and 8th grade girls';
        f.innerHTML = '<p><strong>Sunday, 7:00 to 8:45 PM</strong>The Bridge Community Center</p><a class="plate" href="#sign">' + (x ? 'Sign her up' : 'Sign up') + '</a><p class="addr">225 Willowbend Rd<br>Peachtree City, GA 30269 <a href="' + D.tryout.map + '" rel="noopener">Open the map</a></p>';
        status.innerHTML = x ? '<b>January 10, 7:00 to 8:45 PM.</b> Free, at The Bridge.' : 'Pick girl or boy and a grade, and this line tells you your day.';
      } else {
        var day = x && DAY[x.tryout];
        head.textContent = day ? nm.replace(' grade', '') + ' tried out ' + day + '.' : nm ? 'No date for ' + low(nm) + ' yet.' : back ? '4th or 11th grader?' : st.sex === 'boys' ? 'The boys’ days have gone by.' : 'No date for that grade yet.';
        sub.textContent = day ? 'You can still ask about a seat.' : back ? '11th grade girls go with High school girls. Everybody else, ask us where you fit.' : 'You can still ask about a seat.';
        f.innerHTML = (x && x.puma ? '<p><strong>The season starts in February</strong>Puma plays to August, with June off.' : '<p><strong>Practice starts in February</strong>The season runs through Memorial Day weekend.') + '</p><a class="plate" href="#sign">Ask about a seat</a><p><strong>' + D.season.cost + '</strong>That’s our estimate for a season.</p>';
        status.innerHTML = day ? '<b>That day was ' + day + '.</b> Send this and ask if there’s a seat left.' : nm ? '<b>No date is set.</b> Send this and ask.' : 'Pick girl or boy and a grade.';
      }
      $('#t-rule').hidden = $('#d-jan').hidden = !jan; $('#d-head').textContent = jan ? 'All the tryout days' : 'The days that have gone by'; $('#r-go').textContent = jan ? (st.sex === 'girls' ? 'Sign her up' : 'Sign up') : 'Ask about a seat';
      // the parked cart: three seats for January 10, otherwise the one seat they asked about
      var key = jan ? 'jan' + st.grade : 'x' + (x ? x.id : back ? 'back' : st.grade || 'q'), pad = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}];
      if (key !== lotKey) {
        lotKey = key; var c, three = ['6th', '7th', '8th'];
        if (jan) c = ptcCart(three.map(function (g) { return { solo: g }; }).concat(pad), { balls: st.grade ? [three.indexOf(st.grade)] : [0, 1, 2], roof: [['FREE TRYOUT', 94], ['JANUARY 10', 420]] });
        else c = ptcCart([x && x.big ? { big: x.big, small: x.small, plate: x.plate } : x ? { lines: x.lines, plate: 'HS' } : { solo: st.grade || '?' }].concat(pad), { balls: [0], roof: [['ASK ABOUT A SEAT', 94]] });
        $('#lot').innerHTML = '<div class="lot-run" style="--w:' + c.width + '">' + c.svg + (jan ? c.seats.slice(0, 3).map(function (q, i) { return '<button type="button" class="seat" data-lot="' + three[i] + '" aria-label="' + three[i] + ' grade girls" style="left:' + q.x / c.width * 100 + '%;width:' + q.w / c.width * 100 + '%"></button>'; }).join('') : '') + '</div>';
      }
    };
    $('#lot').addEventListener('click', function (e) { var b = e.target.closest('[data-lot]'); if (b) { st.grade = b.dataset.lot; st.sex = 'girls'; draw(); } });
    reg.addEventListener('click', function (e) {
      var b = e.target.closest('.opts button'); if (!b) return;
      if (b.dataset.sex) st.sex = b.dataset.sex;
      if (b.dataset.grade) st.grade = b.dataset.grade;
      if (b.dataset.kindof) st.kind = b.dataset.kindof;
      hsAsk = back = false; noErr();
      var y = b.getBoundingClientRect().top; draw(); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    });
    var noErr = function () { $$('.err', reg).forEach(function (x) { x.hidden = true; }); };
    reg.addEventListener('submit', function (e) {
      e.preventDefault();
      var need = { player: 'We need the player’s first name.', parent: 'We need your name.', phone: 'We need a phone number to reach you.', top: 'Pick a jersey size.', bottom: 'Pick a size for the shorts.' };
      noErr();
      // nothing picked yet: go back up to the choice and say it there
      var gap = hsAsk ? '' : !st.sex ? 'sex' : !st.grade ? 'grade' : '';
      if (gap) { var note = $('#e-' + gap), set = note.parentNode; note.hidden = false; $('button', set).focus({ preventScroll: true }); set.scrollIntoView({ block: 'center', behavior: still.matches ? 'instant' : 'smooth' }); return; }
      var bad = $$('input, select', reg).filter(function (i) { return !i.value.trim(); })[0], er = $('#r-err');
      if (bad) { er.textContent = need[bad.name]; er.hidden = false; bad.closest('label').after(er); bad.focus(); return; }
      var x = find(), who = $('[name=player]', reg).value.trim().split(/\s+/)[0], sent = $('#sent');
      sent.innerHTML = ptcRear({ plate: x ? x.plate : 'ASK', back: ['Got it.'] }) + '<p></p><button type="button" class="more" id="again">Sign up another player</button>';
      $('p', sent).textContent = 'This is a sample site, so nothing was sent, but on the real one ' + who + (janDay() ? ' would be on the list for January 10.' : ' would be on Laforrest’s phone by now.');
      $('#again').addEventListener('click', function () { sent.hidden = true; reg.hidden = false; st = { sex: '', grade: '', kind: '' }; hsAsk = back = false; draw(); $('#sign').scrollIntoView({ block: 'start' }); $('[data-sex]', reg).focus({ preventScroll: true }); });
      reg.reset(); reg.hidden = true; sent.hidden = false; sent.focus({ preventScroll: true }); $('#sign').scrollIntoView({ block: 'start' });
    });
    draw();
  }

  /* ----- season ----- */
  var odo = $('#odo'), lanes = $('#lanes');
  if (odo) { odo.setAttribute('role', 'img'); odo.setAttribute('aria-label', D.season.cost); odo.innerHTML = '<i>$</i><i>9</i><i>2</i><i>5</i><em>to</em><i>$</i><i>1</i><s>,</s><i>4</i><i>0</i><i>0</i>'; }
  if (lanes) {
    var mo = ['February', 'March', 'April', 'May', 'June', 'July', 'August'];
    lanes.innerHTML = '<h3 class="l-h1">Local</h3><h3 class="l-h2">Puma</h3>' + mo.map(function (m, i) { return '<span class="mo" style="--i:' + (i + 1) + '">' + m + '</span>'; }).join('') +
      '<div class="lane l1"><p>Practice starts</p>' + ptcMini() + '<p class="end">Memorial Day weekend</p></div>' +
      '<div class="lane l2"><p>Season starts</p>' + ptcMini() + '</div><div class="june"><p>June off</p>' + ptcCharger(60) + '</div><div class="lane l3">' + ptcMini() + '<p class="end">Done in August</p></div>';
    $('#p-jersey').innerHTML = ptcJersey(); $('#p-balls').innerHTML = ballSvg('b1') + ballSvg('b2') + ballSvg('b3');
  }

  /* ----- trophies ----- */
  var yrs = $('#years');
  if (yrs) {
    $('#tbed').innerHTML = ptcTrophyBed(ptcPrizes('#'));
    $('#tbed').addEventListener('click', function (e) { var a = e.target.closest('[data-prize]'); if (a) { e.preventDefault(); openPic(a.dataset.prize, a); } });
    yrs.innerHTML = D.years.map(function (y) {
      return '<section id="y' + y.year + '" class="yr y' + y.year + '"><header><b class="yplate">' + y.year + '</b><p>' + y.wear + '</p></header>' +
        y.rows.map(function (r) { return '<div class="yrow ' + r[0] + '">' + r.slice(1).map(function (k) { return pic(k); }).join('') + (y.also && r[0] === 'small' ? '<p class="also">' + y.also + '</p>' : '') + '</div>'; }).join('') +
        (y.year === '2023' ? '<div class="deck">' + ptcDeck('THE BACK RACK') + '</div>' : '') + '</section>';
    }).join('');
    // this script writes the pictures, so the one named in the address is found now
    var spot = location.hash && document.getElementById(location.hash.slice(1)), go = function () { spot.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    if (spot) { go(); addEventListener('load', go); }
  }

  /* ----- photos: pictures riding in the cart ----- */
  var ride = $('#ride');
  if (ride) {
    ride.innerHTML = '<div class="train"><div class="nose">' + ptcNose() + '</div>' + D.ride.map(function (k, i) { var p = D.photos[k]; return '<div class="car" style="--r:' + (p.w / p.h).toFixed(3) + '">' + pic(k, i < 3) + ptcWheels() + '</div>'; }).join('') +
      '<div class="car endcar"><a href="trophies.html"><b>You found the back seat.</b>The trophies are this way.</a>' + ptcWheels() + '</div></div>';
    var roll = function () { ride.style.setProperty('--roll', (-ride.scrollLeft / 30).toFixed(2) + 'rad'); };
    ride.addEventListener('scroll', function () { requestAnimationFrame(roll); }, { passive: true });
    var from = null, moved = false;
    ride.addEventListener('pointerdown', function (e) { moved = false; if (e.pointerType === 'mouse' && e.button === 0) from = { x: e.clientX, s: ride.scrollLeft }; });
    addEventListener('pointermove', function (e) { if (!from) return; var dx = e.clientX - from.x; if (Math.abs(dx) > 5) { moved = true; ride.classList.add('drag'); } if (moved) ride.scrollLeft = from.s - dx; });
    addEventListener('pointerup', function () { from = null; ride.classList.remove('drag'); });
    ride.addEventListener('dragstart', function (e) { e.preventDefault(); });
    ride.addEventListener('click', function (e) { if (moved && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  if ($('#trip')) { $('#trip').innerHTML = D.trip.map(function (k) { return pic(k); }).join(''); $('#onback').innerHTML = ptcRear({ plate: '2026', prizes: ['ring', 'cup', 'ring2'] }); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-pic-open]'); if (b) openPic(b.dataset.picOpen, b); });

  /* ----- fall league: the one free throw ----- */
  var hoop = $('#hoop');
  if (hoop) {
    var shoot = ptcShooter(hoop, $('#score'), $('#call'), { '2': 'One shot, worth 2.', '3': 'Fouled on a three: one shot, worth 3.', and: 'It went in and you got fouled: 3 points, no free throw.' });
    $$('[data-shot]').forEach(function (b) { b.addEventListener('click', function () { shoot(b.dataset.shot); }); });
    $('#court').addEventListener('click', function () { shoot('2'); });
    var SPOT = [[46, 34], [74, 60], [46, 86], [86, 28]];
    var dots = SPOT.map(function (P) { return '<circle class="h" cx="' + P[0] + '" cy="' + P[1] + '" r="9"/><circle class="a" cx="' + (200 - P[0]) + '" cy="' + P[1] + '" r="9"/>'; }).join('');
    var courtSvg = function (x) { return '<svg viewBox="0 0 200 120" aria-hidden="true"><rect class="ct" x="6" y="6" width="188" height="108"/><path class="cl" d="M100 6V114M6 42H40V78H6M194 42H160V78H194"/><circle class="cl" cx="100" cy="60" r="16"/>' + x + '</svg>'; };
    $('#four').innerHTML = courtSvg(dots);
    $('#jump').innerHTML = courtSvg('<path class="arr" d="M46 60H84M74 50L85 60L74 70"/><g transform="translate(26 60) scale(.8)">' + ptcBall + '</g>');
    var J = 'M-22 -46L-38 -40Q-34 -16 -48 0L-44 50H44L48 0Q34 -16 38 -40L22 -46Q20 -26 0 -26T-22 -46Z';
    $('#rev').innerHTML = '<svg viewBox="0 0 200 120" aria-hidden="true"><g transform="translate(48 64) scale(.9)"><path class="wt jo" d="' + J + '"/></g><g transform="translate(152 64) scale(.9)"><path class="ry jo" d="' + J + '"/></g><path class="arr" d="M84 16Q100 4 115 15M117 4V17H104"/></svg>';
    var L = D.fall.last; $('#falldl').innerHTML = [['When', L.when], ['Who', L.who], ['Where', L.where], ['Cost', L.cost], ['With it', L.got]].map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
    $('#fall24').textContent = D.fall.finish2024;
  }

  /* ----- about ----- */
  if ($('#bays')) {
    $('#start').innerHTML = '<p>“' + D.start.said + '”</p><footer>' + D.start.when + '. ' + D.start.teams + '</footer>';
    $('#m1').textContent = D.mission[0]; $('#m2').textContent = D.mission[1];
    $('#bays').innerHTML = D.people.map(function (p) { return '<div class="bay"><div class="post"><span>Reserved</span><b>' + p[0] + '</b><i>' + p[1] + '</i></div>' + ptcFront() + '</div>'; }).join('');
  }

  /* ----- contact ----- */
  if ($('#dash')) { $('#dash').innerHTML = ptcDash(); $('#horn').insertAdjacentHTML('beforeend', ptcSteer()); }

  /* ----- 404 ----- */
  if ($('#plugged')) $('#plugged').innerHTML = '<div class="pl-cart">' + ptcCart([{}, {}, {}, {}], { roof: [['STILL CHARGING', 408]] }).svg + '</div><div class="pl-post">' + ptcCharger(70) + '</div>';
})();

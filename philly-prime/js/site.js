(function () {
  var P = window.PRIME, $ = function (id) { return document.getElementById(id); };
  var root = document.body.dataset.root || '', here = location.pathname.split('/').pop() || 'index.html';
  var STAR = 'M0-10L2.25-3.1L9.51-3.09L3.64 1.18L5.88 8.09L0 3.83L-5.88 8.09L-3.64 1.18L-9.51-3.09L-2.25-3.1Z';
  var star = '<svg viewBox="-10 -10.4 20 20" aria-hidden="true"><path d="' + STAR + '"/></svg>';
  var still = matchMedia('(prefers-reduced-motion:reduce)');
  function says(s) { return s.split(' ').map(function (w) { return '<i>' + w + '</i>'; }).join(' '); }
  /* A double tap counts once */
  function calm(fn) { var last = 0, who = null; return function (e) { var n = Date.now(), b = e.target.closest('button'); if (b === who && n - last < 320) return; last = n; who = b; fn.call(this, e); }; }
  /* After something opens or closes, fast taps on that same thing do nothing. Another thing answers at once. */
  function steady() { var who = null, till = 0; return function (x) { var n = Date.now(); if (x === who && n < till) { till = Math.max(till, n + 320); return false; } who = x; till = n + 600; return true; }; }
  /* The menu and the big photo each take one step of the phone's back button */
  var layer = null, leaving = false;
  if (history.state && history.state.layer) history.replaceState(null, '');
  function layerOn(close) { layer = close; history.pushState({ layer: 1 }, ''); }
  function layerOff() { if (layer && !leaving) { leaving = true; history.back(); } }
  addEventListener('popstate', function () { leaving = false; if (layer) { var c = layer; layer = null; c(); } });
  function lines(a) { return a.map(function (t) { return '<span>' + t + '</span>'; }).join(' '); }

  /* Header, menu, footer: same on every page */
  var links = P.menu.map(function (m) { return [root + m[0], m[1], m[0] === here ? ' aria-current="page"' : '']; });
  var mark = function (c) { return '<a class="logo" href="' + root + 'index.html"><img src="' + root + 'img/logo-' + c + '.svg" width="774" height="148" alt="Philadelphia Prime Baseball, home"></a>'; }, logo = mark('white');
  if ($('top')) {
    $('top').innerHTML = mark($('top').closest('.on-white') ? 'blue' : 'white') +
      '<nav class="nav" aria-label="Pages">' + links.map(function (l) { return '<a href="' + l[0] + '"' + l[2] + '><span>' + l[1] + '</span></a>'; }).join('') + '</nav>' +
      '<button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>';
    var sheet = document.createElement('div');
    sheet.className = 'sheet on-black'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Menu');
    sheet.innerHTML = '<div class="top">' + logo + '<button class="close" type="button" aria-label="Close menu"></button></div><ul>' +
      links.map(function (l) { return '<li><a href="' + l[0] + '"' + l[2] + '><span>' + l[1] + '</span></a></li>'; }).join('') +
      '</ul><p>Mike Rinaldi, GM<br><a href="tel:6108887422">' + P.contact.phone + '</a></p>';
    document.body.appendChild(sheet);
    var open = $('top').querySelector('.menu-btn'), close = sheet.querySelector('.close');
    var show = function (on) { sheet.classList.toggle('open', on); open.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; (on ? close : open).focus({ preventScroll: true }); };
    open.onclick = function () { if (layer) return; show(true); layerOn(function () { show(false); }); }; close.onclick = layerOff;
    /* A page picked in the menu takes the menu's place in the history, so back goes to the page he was on */
    sheet.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.protocol === 'tel:') return;
      e.preventDefault(); location.replace(a.href);
    });
    sheet.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') return layerOff();
      if (e.key !== 'Tab') return;
      var f = sheet.querySelectorAll('a,button'), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }
  if ($('foot')) $('foot').innerHTML = '<img src="' + root + 'img/logo-white.svg" width="774" height="148" alt="">' +
    '<div>' + P.contact.name + ', ' + P.contact.role + '<br><a href="tel:6108887422">' + P.contact.phone + '</a><br><a href="mailto:' + P.contact.email + '">' + P.contact.email + '</a><br>' +
    '<a href="' + P.social.instagram + '" rel="noopener">Instagram</a></div>' +
    '<small>Sample site built for Philadelphia Prime Baseball by Main Line Web Design. Not the club’s official site.</small>';

  /* The ring. Thirteen stars, a key splits them, one is always left. */
  var ring = $('ring');
  if (ring) {
    var st = [].slice.call(ring.querySelectorAll('.st')), HOME = st.map(function (s) { return parseFloat(s.style.getPropertyValue('--a')); });
    var LONE = 7, order = []; for (var i = 1; i < 13; i++) order.push((LONE + i) % 13);
    var FROM = { 2: 60, 3: 78, 4: 90, 6: 100 }, TIGHT = 17.4, now = 0, next = 0;
    var keys = [].slice.call(document.querySelectorAll('.key')), names = keys.map(function (k) { return k.getAttribute('aria-label'); });
    var set = function (i, a) { st[i].style.setProperty('--a', a + 'deg'); };
    var paint = function () {
      $('keys').classList.toggle('open', !!now);
      keys.forEach(function (k, i) {
        var on = +k.dataset.n === now;
        k.toggleAttribute('data-on', on);
        k.setAttribute('aria-label', on ? 'Put him back' : names[i]);
      });
    };
    var split = function (n) {
      now = n; var k = 12 / n, g = FROM[n], step = (360 - 2 * g) / (k - 1);
      order.forEach(function (s, i) {
        var mid = 180 + g + Math.floor(i / n) * step, a = mid + (i % n - (n - 1) / 2) * TIGHT;
        /* stars past the top carry home angles from 0 up, so keep the short way round */
        set(s, s < LONE ? a - 360 : a);
      });
      set(LONE, 180);
      ring.classList.remove('shut'); ring.classList.add('split');
      $('told').innerHTML = lines(P.splits[n]); paint();
    };
    var shut = function () {
      now = 0; HOME.forEach(function (a, i) { set(i, a); });
      ring.classList.remove('split'); ring.classList.add('shut');
      $('told').innerHTML = lines(P.back); paint();
    };
    /* A double tap must not hide the kid before anybody sees him: for a moment the ring and that key stay put, another key answers */
    var who = null, till = 0;
    var busy = function (n) { var x = Date.now(); if (x < till && (!n || n === who)) { till = Math.max(till, x + 320); return true; } who = n || now || +keys[next].dataset.n; till = x + 600; return false; };
    var press = function (i) { var n = +keys[i].dataset.n; next = (i + 1) % 4; n === now ? shut() : split(n); };
    keys.forEach(function (k, i) { k.onclick = function () { if (!busy(+k.dataset.n)) press(i); }; });
    ring.onclick = function () { if (!busy(0)) now ? shut() : press(next); };
  }

  /* Count the guys in the picture */
  var shot = $('shot');
  if (shot) {
    P.heads.forEach(function (h) { shot.insertAdjacentHTML('beforeend', star.replace('<svg', '<svg style="--x:' + h[0] + '%;--y:' + h[1] + '%"')); });
    var tags = shot.querySelectorAll('svg'), t = 0;
    $('counter').onclick = function () {
      clearInterval(t); var n = 0, tally = $('tally');
      var one = function () {
        tags[n].classList.add('up'); n++;
        tally.innerHTML = '<i>' + (n < 13 ? n : 'Thirteen.') + '</i>';
        if (n === 13) { clearInterval(t); $('told13').textContent = 'Eleven players and two coaches.'; $('counter').innerHTML = '<span>Count again</span>'; }
      };
      [].forEach.call(tags, function (s) { s.classList.remove('up'); });
      if (still.matches) { while (n < 13) one(); } else { one(); t = setInterval(one, 140); }
    };
  }

  /* Nineteen commitments, one star each. A high school lights up its own. */
  var r19 = $('ring19');
  if (r19) {
    var who = $('who'), sk = [].slice.call($('schools').children), dots = [];
    var light19 = function (f) { dots.forEach(function (b, j) { b.setAttribute('aria-pressed', !!f(P.commitments[j], j)); }); };
    var pick = function (i) {
      var c = P.commitments[i], n = c[0].split(' ');
      who.innerHTML = '<b>' + lines([n[0], n.slice(1).join(' ')]) + '</b><em>' + c[1] + '</em><small>' + c[3].replace(', ', '<br>') + '<br>Class of ' + c[2] + '</small>';
      light19(function (x, j) { return i === j; }); sk.forEach(function (k) { k.removeAttribute('data-on'); });
    };
    P.commitments.forEach(function (c, i) {
      var a = i / 19 * 2 * Math.PI, b = document.createElement('button');
      b.type = 'button'; b.innerHTML = star; b.setAttribute('aria-label', c[0]);
      b.style.setProperty('--x', (50 + 43.4 * Math.sin(a)).toFixed(2) + '%'); b.style.setProperty('--y', (50 - 43.4 * Math.cos(a)).toFixed(2) + '%');
      b.onclick = function () { pick(i); };
      b.onpointerenter = function (e) { if (e.pointerType === 'mouse') pick(i); };
      r19.appendChild(b); dots.push(b);
    });
    sk.forEach(function (k) {
      k.onclick = function () {
        var s = k.dataset.s, mine = P.commitments.filter(function (c) { return c[3].indexOf(s) === 0; });
        who.innerHTML = '<b>' + lines([k.dataset.c + ' from', s + '.']) + '</b><small class="few">' + mine.map(function (c) { return c[0]; }).join('<br>') + '</small>';
        light19(function (c) { return c[3].indexOf(s) === 0; });
        sk.forEach(function (o) { o.toggleAttribute('data-on', o === k); });
      };
    });
  }

  /* Which team: goes by April 30, 2027, so a month and a year are enough */
  function ageOf(m, y) { return m && y ? 2026 - (m >= 5 ? y : y - 1) : 0; }
  function teamOf(a) { return P.teams.filter(function (t) { return t.indexOf(a + 'U ') === 0; })[0]; }

  /* Every form ends the same way: the form goes, a plain sentence stays */
  function sent(form, head, more) {
    var box = $('sent');
    form.hidden = true; box.hidden = false;
    box.innerHTML = '<b class="say"></b><p></p>';
    head.split(' ').forEach(function (w, i) { var n = document.createElement('i'); n.textContent = w; if (i) box.firstChild.append(' '); box.firstChild.append(n); });
    box.lastChild.innerHTML = 'This is a sample site, so nothing was sent. ' + more;   /* more is our own text, never what was typed */
    box.focus({ preventScroll: true });
    return box;
  }
  function call(n) { return '<a href="tel:' + n.replace(/-/g, '') + '">' + n + '</a>'; }
  function name(v) { v = v.trim().split(/\s+/)[0] || ''; return v ? v.charAt(0).toUpperCase() + v.slice(1, 14) : ''; }

  /* Tryouts: twelve stars, one open place, and the kid outside it */
  var spot = $('spot');
  if (spot) {
    var jr = $('joinring'), ask = $('ask'), kid = spot.elements.kid;
    var word = function (a) {
      ask.innerHTML = lines(a.map(function () { return ''; }));
      a.forEach(function (t, i) { ask.children[i].textContent = t; ask.children[i].style.fontSize = t.length > 6 ? (6.3 / t.length).toFixed(3) + 'em' : ''; });
    };
    kid.oninput = function () { var n = name(kid.value); word(n ? ['Room', 'for', n + '?'] : ['Room', 'for one', 'more?']); $('send').textContent = n ? 'Ask about ' + n : 'Send it to Mike'; };
    var q = new URLSearchParams(location.search), asked = q.get('team') || '', bm = $('bm'), by = $('by');
    var NICE = { Scout: 'the 2027 Scout Team', Futures: 'the Futures Team' };
    var tell = function () {
      var a = ageOf(+bm.value, +by.value), s = '';
      if (a >= 8 && a <= 17) s = 'He’s ' + a + 'U for 2027.';
      else if (a && a < 8) s = 'He’s too young for 2027. Ask anyway.';
      else if (a > 17) s = 'He’s past 17U for 2027. Mike can point you somewhere.';
      else if (asked) s = 'You’re asking about ' + (NICE[asked] || asked) + '.';
      $('age').textContent = s;
    };
    bm.onchange = by.onchange = tell;
    if (q.get('m')) bm.value = +q.get('m') || ''; if (q.get('y')) by.value = +q.get('y') || '';
    if (asked && !NICE[asked] && !/^(8|9|1[0-7])U$/.test(asked)) asked = '';
    tell();
    spot.onsubmit = function (e) {
      e.preventDefault(); var n = name(kid.value);
      sent(spot, 'That’s how you ask.', 'For a real answer call Mike, ' + call(P.contact.phone) + '.');
      word(['There’s', n + '.']);
      scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
      setTimeout(function () { jr.classList.add('joined'); }, still.matches ? 0 : 350);
    };
  }

  /* The next winter hour from the real schedule, by the clock on this phone */
  /* From December 24 to January 1 we name no day: their page does not say those sessions are on */
  function off(d) { var x = (d.getMonth() + 1) * 100 + d.getDate(); return x >= 1224 || x === 101; }
  function nextHours() {
    var now = new Date(), out = [];
    if (off(now)) return out;
    for (var i = 0; i < 8; i++) {
      var day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), ym = day.getFullYear() * 100 + day.getMonth() + 1;
      if (ym < 202611 || ym > 202703 || off(day)) continue;
      P.winter.forEach(function (s) {
        if (s.d !== day.getDay() || s.tbd || (i === 0 && s.a <= now.getHours() + now.getMinutes() / 60)) return;
        out.push([i === 0 ? (s.a >= 17 ? 'Tonight' : 'Today') : i === 1 ? 'Tomorrow' : s.day, s]);
      });
    }
    return out;
  }
  /* How wide each day is in ems, so it always fills the line */
  var WIDE = { Tonight: 4.39, Today: 3.51, Tomorrow: 6.22, Monday: 4.55, Tuesday: 4.87, Wednesday: 6.69, Thursday: 5.59, Saturday: 5.48, Saturdays: 6.19 };
  if ($('nextday')) {
    var up = nextHours()[0], today = new Date(), ym = today.getFullYear() * 100 + today.getMonth() + 1;
    if (up) $('nextlabel').textContent = 'Next one on the winter schedule:';
    else if (off(today) && (ym === 202612 || ym === 202701)) up = ['Saturdays', P.winter.filter(function (s) { return s.d === 6; })[0]];
    if (up) {
      $('nextday').innerHTML = says(up[0] + '.'); $('nextday').style.setProperty('--w', WIDE[up[0]] || 6.7); $('nexthour').innerHTML = says(up[1].t);
      $('nextwhat').textContent = up[1].what + ' in a small group, at Diamond Baseball in King of Prussia. Times can change, most of all around the holidays, so check with us first.';
    }
  }

  /* Winter: tap the hours, they line up as his winter */
  var week = $('week');
  if (week) {
    var on = {}, deal = null, go2 = $('goto'), near = nextHours()[0];
    var short = function (s) { return s.day + ' ' + (s.a === 12 ? 'noon' : s.t.split(' to ')[0] + (s.a < 12 ? ' AM' : ' PM')); };
    if (near) $('nextline').textContent = 'Next on the schedule: ' + near[0].toLowerCase().replace(/^(mon|tues|wednes|thurs|satur)/, function (x) { return x.charAt(0).toUpperCase() + x.slice(1); }) + ', ' + near[1].t + ', ' + near[1].what.toLowerCase() + '.';
    var draw = function () {
      var list = P.winter.filter(function (s, i) { return on[i]; }), n = list.length, NUM = ['', 'One hour', 'Two hours', 'Three hours', 'Four hours', 'Five hours', 'Six hours', 'Seven hours', 'Eight hours', 'All nine hours'];
      go2.hidden = !n; go2.firstChild.textContent = n === 1 ? short(list[0]) + ', sign up' : NUM[n] + ', sign him up';
      $('wsend').textContent = n === 1 ? 'Ask about ' + list[0].day : n ? 'Ask about these hours' : deal ? 'Ask about ' + deal[0] + ' weeks' : 'Ask about winter';
      $('mine').innerHTML = (n || deal ? '' : '<p class="lead">Tap an hour up above and it shows up here.</p>') +
        list.map(function (s) { return '<div class="row"><span><b>' + s.day + ', ' + s.t + '</b><br>' + s.what + (s.tbd ? ', not set yet' : '') + '</span><span>ask</span></div>'; }).join('') +
        (deal ? '<div class="row"><span><b>Fitness Commitment</b><br>' + deal[0] + ' weeks</span><span class="say"><i>$' + deal[1] + '</i></span></div>' : '') +
        (n || deal ? '<div class="row sum"><span><b>' + (deal ? 'So far' : 'What it costs') + '</b></span>' + (deal ? '<span class="say"><i>$' + deal[1] + '</i></span>' : '<span></span>') + (n ? '<p>' + (deal ? 'Plus ' + NUM[n].toLowerCase() + '. ' : '') + 'For the price of the hours, ask ' + (list.every(function (s) { return s.who === 'pitching'; }) ? 'Matt' : 'Mike') + '.</p>' : '') + '</div>' : '');
    };
    week.onclick = calm(function (e) {
      var b = e.target.closest('.slot'); if (!b) return;
      on[b.dataset.i] = !on[b.dataset.i]; b.setAttribute('aria-pressed', on[b.dataset.i]); draw();
    });
    $('deals').onclick = calm(function (e) {
      var b = e.target.closest('.deal'); if (!b) return;
      deal = deal && deal[0] === b.dataset.w ? null : [b.dataset.w, b.dataset.p];
      [].forEach.call(this.children, function (c) { c.setAttribute('aria-pressed', !!deal && c.dataset.w === deal[0]); }); draw();
    });
    $('winterform').onsubmit = function (e) {
      e.preventDefault(); var n = name(this.elements.kid.value);
      sent(this, 'That’s ' + n + '’s winter.', 'To really sign him up call Mike, ' + call(P.contact.phone) + '. For pitching call Matt Rowley, ' + call(P.pitching.phone) + '.').scrollIntoView({ block: 'center' });
    };
    draw();
  }

  /* Teams: he was born in, and the answer. The rows further down say the same words. */
  function about(a, m) {   /* m is 0 when nobody has said a month yet */
    var t = teamOf(a), s = a > 15 ? 'At this age it goes by when he graduates. 2027 to 2030 tries out as PRIME Prospects.'
      : a === 15 ? 'At this age he tries out with PRIME Prospects, for players who graduate from 2027 to 2030. Ask Mike about the 15U Team.'
      : /s$/.test(t) ? 'We have more than one team at this age.' : 'Ask Mike about our ' + t + '.';
    if (a < 15 && m >= 5 && m <= 7) s += ' He’d be one of the older ones.';
    if (a < 15 && m >= 2 && m <= 4) s += ' He’d be one of the younger ones.';
    if (a < 15 && (m >= 8 || m === 1)) s += ' He’d be right in the middle.';
    return s;
  }
  function askFor(a, m, y) { return 'tryouts.html?team=' + a + 'U' + (m ? '&m=' + m + '&y=' + y : ''); }
  var finder = $('finder'), ages = $('ages');
  if (finder) {
    var rows = [].slice.call(ages.querySelectorAll('.tm[data-age]')), okRow = steady();
    var fill = function (r, m, y) {   /* put him in his month */
      var a = +r.dataset.age, MN = $('bm').options;
      [].forEach.call(r.querySelectorAll('.mo'), function (b) { b.setAttribute('aria-pressed', +b.dataset.m === m); });
      r.querySelector('.lead').textContent = (m ? 'Born in ' + MN[m].text + ' ' + y + '. ' : '') + about(a, m);
      r.querySelector('.bar').href = askFor(a, m, y);
    };
    var openRow = function (r) {
      rows.forEach(function (o) { var on = o === r; o.toggleAttribute('data-on', on); o.querySelector('.tm-in').hidden = !on; o.querySelector('.tm-h').setAttribute('aria-expanded', on); });
    };
    rows.forEach(function (r) {
      var h = r.querySelector('.tm-h'), ask = r.querySelector('.tm-in');
      r.querySelectorAll('.mo').forEach(function (b) { b.insertAdjacentHTML('beforeend', star); });
      fill(r, 0);
      h.onclick = function () {
        if (!okRow(r)) return;
        var was = h.getBoundingClientRect().top;
        openRow(r.hasAttribute('data-on') ? null : r);
        scrollBy(0, h.getBoundingClientRect().top - was);   /* a row closing above must not move the one he tapped */
        var low = ask.getBoundingClientRect().bottom - innerHeight + 12;
        if (!ask.hidden && low > 0) {
          var dy = Math.min(low, h.getBoundingClientRect().top), y0 = scrollY;
          scrollBy({ top: dy, behavior: still.matches ? 'auto' : 'smooth' });
          setTimeout(function () { if (scrollY === y0) scrollBy(0, dy); }, 300);   /* some phones skip the smooth one */
        }
      };
      ask.onclick = function (e) { var b = e.target.closest('.mo'); if (b) fill(r, +b.dataset.m, +b.dataset.y); };
    });
    finder.onsubmit = function (e) { e.preventDefault(); };
    finder.onchange = function () {
      var m = +$('bm').value, y = +$('by').value, a = ageOf(m, y), ok = a >= 8 && a <= 17, huge = $('huge').firstChild, ask = $('askteam');
      if (!a) { huge.textContent = '?U'; return; }
      huge.textContent = ok ? a + 'U' : a < 8 ? 'Soon.' : 'Aged out.'; $('huge').classList.toggle('words', !ok); $('huge').classList.toggle('eleven', a === 11);
      $('why').textContent = ok ? about(a, m) : a < 8 ? 'We start at 8U. For 2027 that’s kids born before May 2019.' : 'We stop at 17U. For 2027 that’s players born after April 2009.';
      var mine = rows.filter(function (r) { return +r.dataset.age === a; })[0];
      openRow(mine || null); if (mine) fill(mine, m, y);
      ask.firstChild.textContent = ok ? 'Ask about a' + (a === 8 || a === 11 ? 'n ' : ' ') + a + 'U spot' : 'Ask Mike anyway';
      ask.href = ok ? askFor(a, m, y) : 'contact.html';
    };
    finder.onchange();
  }

  /* The sheet for the fridge */
  if ($('paper')) {
    var fr = $('frname');
    fr.oninput = function () { var n = name(fr.value); $('frtitle').innerHTML = says(n ? n.replace(/</g, '') + '’s promise' : 'My promise'); $('frsign').textContent = n || 'Player'; };
    fr.onkeydown = function (e) { if (e.key === 'Enter') fr.blur(); };
    $('frprint').onclick = function () { window.print(); };
  }

  if ($('noteform')) $('noteform').onsubmit = function (e) { e.preventDefault(); var t = $('notehead'); if (t) t.remove(); sent(this, 'Good note.', 'To really reach Mike call ' + call(P.contact.phone) + '.').scrollIntoView({ block: 'center' }); };

  /* Photos: tap one, see it big */
  var wall = $('wall');
  if (wall) {
    var light = $('light'), big = light.querySelector('img'), all = [].slice.call(wall.querySelectorAll('.ph')), at = 0;
    var info = function (b) { return P.photos.filter(function (p) { return p.f === b.dataset.f; })[0]; };
    var go = function (i) { at = (i + all.length) % all.length; var im = all[at].querySelector('img'), p = info(all[at]); big.src = im.src; big.alt = im.alt; $('lcap').textContent = p.t + (p.d ? ' ' + p.d + '.' : ''); };
    var hide = function () { light.hidden = true; document.body.style.overflow = ''; all[at].focus({ preventScroll: true }); };
    all.forEach(function (b, i) { b.onclick = function () { if (layer) return; go(i); light.hidden = false; document.body.style.overflow = 'hidden'; light.querySelector('.close').focus(); layerOn(hide); }; });
    light.querySelector('.close').onclick = layerOff;
    /* swipe goes to the next one */
    var sx = null, sy = 0;
    light.addEventListener('touchstart', function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
    light.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(at + (dx < 0 ? 1 : -1)); });
    light.querySelector('.prev').onclick = function () { go(at - 1); }; light.querySelector('.next').onclick = function () { go(at + 1); };
    light.onclick = function (e) { if (e.target === light) layerOff(); };
    light.onkeydown = function (e) {
      if (e.key === 'Escape') layerOff(); else if (e.key === 'ArrowLeft') go(at - 1); else if (e.key === 'ArrowRight') go(at + 1);
      else if (e.key === 'Tab') { var f = light.querySelectorAll('button'), z = f[f.length - 1]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); f[0].focus(); } }
    };
  }
})();

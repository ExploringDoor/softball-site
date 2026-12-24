/* AP Express Baseball sample site. Plain JS, no build step. Every form is a sample and sends nothing. */
(function () {
  var D = window.AP, C = D.club;
  var page = document.body.getAttribute('data-page');
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tel(p) { return 'tel:+1' + p.replace(/\D/g, ''); }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function initials(n) { return n.replace(/"[^"]*"/g, '').split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join(''); }
  function teamName(t) { return t.age + ' ' + t.coach; }
  function teamBy(slug) { return D.teams.filter(function (t) { return t.slug === slug; })[0]; }

  /* ---------- shared pieces ---------- */
  var NAV = [
    ['index.html', 'Home'], ['teams.html', 'Teams'], ['schedule.html', 'Schedule and results'], ['camps.html', 'Camps'],
    ['lessons.html', 'Lessons'], ['facility.html', 'Facility and rentals'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'],
    ['coaches.html', 'Instructors and about'], ['players.html', 'Player pages'], ['alumni.html', 'Alumni and scholarships'],
    ['photos.html', 'Photos'], ['news.html', 'News'], ['sponsors.html', 'Sponsors'], ['contact.html', 'Contact']
  ];
  var BAR = [['teams.html', 'Teams'], ['schedule.html', 'Schedule'], ['camps.html', 'Camps'], ['lessons.html', 'Lessons'], ['facility.html', 'Facility'], ['tryouts.html', 'Tryouts'], ['coaches.html', 'Instructors']];
  var here = (location.pathname.split('/').pop() || 'index.html');
  if (page === 'team') here = 'teams.html';
  if (page === 'player') here = 'players.html';

  function header() {
    return '<header class="top"><div class="top-in">' +
      '<a class="brand" href="index.html" aria-label="AP Express Baseball home"><img src="img/logo-sm.webp" alt="AP Express Baseball logo" width="520" height="347"><span class="brand-t"><b>AP Express</b><i>Montgomery, Texas</i></span></a>' +
      '<nav class="bar" aria-label="Main">' + BAR.map(function (n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<button class="burger" id="burger" aria-expanded="false" aria-controls="menu"><span class="burger-l"></span><span class="burger-t">Menu</span></button>' +
      '</div>' +
      '<div class="menu" id="menu" hidden><div class="menu-in">' + NAV.map(function (n) { return '<a href="' + n[0] + '"' + (here === n[0] ? ' class="on"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '</div><div class="menu-foot"><a class="btn" href="camps.html">January camp sign up</a><a class="btn ghost" href="' + tel(C.phone) + '">Call ' + C.phone + '</a></div></div>' +
      '</header>';
  }

  function footer() {
    return '<div class="track" aria-hidden="true"></div><footer class="foot"><div class="wrap foot-in">' +
      '<img src="img/logo-sm.webp" alt="" width="520" height="347" loading="lazy">' +
      '<div class="foot-c"><p><b>' + C.legal + ' / ' + C.name + '</b><br>' + C.address1 + ', ' + C.address2 + '<br><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p>' +
      '<p class="foot-l"><a href="' + C.facebook + '" rel="noopener" target="_blank">Facebook</a><a href="' + C.instagram + '" rel="noopener" target="_blank">Instagram</a><a href="contact.html">Contact</a><a href="sponsors.html">Sponsors</a></p></div>' +
      '</div><p class="sample-line">Sample site built for AP Express by Main Line Web Design. Not the club\'s official site.</p></footer>' +
      '<div class="lb" id="lb" hidden role="dialog" aria-label="Photo"><button class="lb-x" id="lbx" aria-label="Close photo">Close</button><img id="lbimg" alt=""><p id="lbcap"></p></div>';
  }

  function pageHead(eyebrow, title, lead) {
    return '<section class="ph"><div class="wrap"><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div><div class="track" aria-hidden="true"></div></section>';
  }

  function capOf(key) { var p = D.photos[key]; return p.team + ': ' + p.cap + ', ' + p.when; }
  function pic(key, o) {
    o = o || {}; var p = D.photos[key];
    return '<figure class="fig' + (o.cls ? ' ' + o.cls : '') + '"><button class="pic" data-lb="img/photos/' + key + '.webp" data-cap="' + esc(capOf(key)) + '" style="aspect-ratio:' + p.w + '/' + p.h + '" aria-label="Open photo: ' + esc(capOf(key)) + '">' +
      '<img src="img/photos/' + key + '.webp" alt="' + esc(o.alt || capOf(key)) + '" loading="' + (o.eager ? 'eager' : 'lazy') + '" width="' + p.w + '" height="' + p.h + '"></button>' +
      (o.nocap ? '' : '<figcaption><b>' + esc(p.team) + '</b> ' + esc(p.cap) + ', ' + esc(p.when) + '</figcaption>') + '</figure>';
  }
  function sampleTag(t) { return '<span class="sample">' + (t || 'Sample') + '</span>'; }

  /* ---------- forms: every one is a sample ---------- */
  function fields(list) {
    return '<div class="fgrid">' + list.map(function (f) {
      var id = 'f_' + f[0];
      var req = f[3] === false ? '' : ' required';
      if (f[2] === 'select') return '<label class="fl" for="' + id + '"><span>' + f[1] + '</span><select id="' + id + '" name="' + f[0] + '"' + req + '><option value="">Choose</option>' + f[4].map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>';
      if (f[2] === 'textarea') return '<label class="fl wide" for="' + id + '"><span>' + f[1] + '</span><textarea id="' + id + '" name="' + f[0] + '" rows="3"' + req + '></textarea></label>';
      return '<label class="fl" for="' + id + '"><span>' + f[1] + '</span><input id="' + id + '" name="' + f[0] + '" type="' + (f[2] || 'text') + '"' + req + (f[2] === 'tel' ? ' inputmode="tel"' : '') + ' autocomplete="off"></label>';
    }).join('') + '</div>';
  }
  function simpleForm(id, list, btn, note) {
    return '<form class="form" id="' + id + '" data-simple novalidate>' + fields(list) +
      '<p class="ferr" hidden>Please fill in the highlighted fields.</p>' +
      '<div class="fend"><button class="btn" type="submit">' + btn + '</button><p class="fnote">' + (note || 'Sample form. Nothing is sent and no payment is taken.') + '</p></div></form>';
  }
  /* Sign up flow: pick one chip, tap items (toggle or count), running total, then player and parent fields. */
  function flow(cfg) {
    var h = '<form class="form flow" id="' + cfg.id + '" data-flow data-mode="' + (cfg.mode || 'toggle') + '" novalidate>';
    var n = 1;
    if (cfg.pick) {
      h += '<fieldset class="step"><legend><span class="stepn">' + (n++) + '</span>' + cfg.pick.label + '</legend><div class="chips" data-pick>' +
        cfg.pick.options.map(function (o) { return '<button type="button" class="chip" aria-pressed="false" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div></fieldset>';
    }
    h += '<fieldset class="step"><legend><span class="stepn">' + (n++) + '</span>' + cfg.itemsLabel + '</legend><div class="items">' +
      cfg.items.map(function (it) {
        var right = cfg.mode === 'qty'
          ? '<span class="qty"><button type="button" class="qb" data-d="-1" aria-label="One fewer ' + esc(it.name) + '">&minus;</button><output>0</output><button type="button" class="qb" data-d="1" aria-label="One more ' + esc(it.name) + '">+</button></span>'
          : '<span class="tick" aria-hidden="true"></span>';
        return '<div class="item' + (cfg.mode === 'qty' ? ' isqty' : '') + '" data-id="' + it.id + '" data-price="' + it.price + '" data-name="' + esc(it.name) + '"' + (cfg.mode === 'qty' ? '' : ' role="button" tabindex="0" aria-pressed="false"') + '>' +
          '<span class="item-t"><b>' + esc(it.name) + '</b>' + (it.note || it.len ? '<i>' + esc(it.note || it.len) + '</i>' : '') + '</span>' +
          '<span class="item-p">' + money(it.price) + (it.unit ? '<i>per ' + it.unit + '</i>' : '') + '</span>' + right + '</div>';
      }).join('') + '</div>' + (cfg.itemsNote ? '<p class="fnote">' + cfg.itemsNote + '</p>' : '') + '</fieldset>';
    if (cfg.extra) h += '<fieldset class="step"><legend><span class="stepn">' + (n++) + '</span>' + cfg.extra.label + '</legend>' + fields(cfg.extra.fields) + (cfg.extra.note ? '<p class="fnote">' + cfg.extra.note + '</p>' : '') + '</fieldset>';
    h += '<fieldset class="step"><legend><span class="stepn">' + (n++) + '</span>' + (cfg.fieldsLabel || 'Player and parent') + '</legend>' + fields(cfg.fields) + '</fieldset>';
    h += '<p class="ferr" hidden></p>';
    h += '<div class="totalbar"><div><span class="tl">' + (cfg.totalLabel || 'Total') + '</span><b class="tv">$0</b><i class="tc">Nothing picked yet</i></div><button class="btn" type="submit">' + cfg.btn + '</button></div>';
    h += '<p class="fnote">Sample sign up. Nothing is sent and no payment is taken.</p></form>';
    return h;
  }
  function done(form, title, lines) {
    var box = document.createElement('div');
    box.className = 'done'; box.setAttribute('role', 'status'); box.tabIndex = -1;
    box.innerHTML = '<p class="eyebrow">Sample confirmation</p><h3>' + title + '</h3>' + (lines.length ? '<ul>' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="done-n">This is a sample site. Nothing was sent, nothing was saved and no payment was taken.</p><button type="button" class="btn ghost-d" data-again>Start over</button>';
    form.hidden = true; form.parentNode.insertBefore(box, form.nextSibling); box.focus();
    box.querySelector('[data-again]').addEventListener('click', function () { box.remove(); form.hidden = false; form.reset(); resetFlow(form); form.scrollIntoView({ block: 'start' }); });
  }
  function resetFlow(form) {
    form.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    form.querySelectorAll('.item').forEach(function (i) { i.classList.remove('on'); if (i.hasAttribute('aria-pressed')) i.setAttribute('aria-pressed', 'false'); var o = i.querySelector('output'); if (o) o.textContent = '0'; });
    form.querySelectorAll('.bad').forEach(function (b) { b.classList.remove('bad'); });
    if (form.hasAttribute('data-flow')) total(form);
  }
  function picked(form) {
    var out = [];
    form.querySelectorAll('.item').forEach(function (i) {
      var q = i.querySelector('output') ? +i.querySelector('output').textContent : (i.classList.contains('on') ? 1 : 0);
      if (q > 0) out.push({ name: i.getAttribute('data-name'), q: q, sum: q * +i.getAttribute('data-price') });
    });
    return out;
  }
  function total(form) {
    var p = picked(form), sum = p.reduce(function (a, b) { return a + b.sum; }, 0), count = p.reduce(function (a, b) { return a + b.q; }, 0);
    form.querySelector('.tv').textContent = money(sum);
    form.querySelector('.tc').textContent = count ? count + (count === 1 ? ' item' : ' items') + ' picked' : 'Nothing picked yet';
  }
  function checkFields(form) {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (el) {
      var bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value.trim()));
      el.classList.toggle('bad', bad); if (bad) ok = false;
    });
    return ok;
  }
  function wireForms() {
    document.querySelectorAll('form[data-simple]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = form.querySelector('.ferr');
        if (!checkFields(form)) { err.hidden = false; return; }
        err.hidden = true;
        done(form, 'Thanks. On the real site this would go to the AP Express office.', []);
      });
    });
    document.querySelectorAll('form[data-flow]').forEach(function (form) {
      var qty = form.getAttribute('data-mode') === 'qty';
      form.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (chip) { chip.parentNode.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); }); return; }
        var qb = e.target.closest('.qb');
        if (qb) { var it = qb.closest('.item'), o = it.querySelector('output'); var v = Math.max(0, Math.min(20, +o.textContent + +qb.getAttribute('data-d'))); o.textContent = v; it.classList.toggle('on', v > 0); total(form); return; }
        var item = e.target.closest('.item');
        if (item && !qty) { var on = !item.classList.contains('on'); item.classList.toggle('on', on); item.setAttribute('aria-pressed', on ? 'true' : 'false'); total(form); }
      });
      form.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('item') && !qty) { e.preventDefault(); e.target.click(); }
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = form.querySelector('.ferr'), msg = '';
        var pickWrap = form.querySelector('[data-pick]'), chip = pickWrap && pickWrap.querySelector('.chip[aria-pressed="true"]');
        var p = picked(form);
        if (pickWrap && !chip) msg = 'Pick one option in step 1.';
        else if (!p.length) msg = 'Tap at least one item to add it.';
        else if (!checkFields(form)) msg = 'Please fill in the highlighted fields.';
        if (msg) { err.textContent = msg; err.hidden = false; err.scrollIntoView({ block: 'center' }); return; }
        err.hidden = true;
        var lines = [];
        if (chip) lines.push(esc(chip.getAttribute('data-v')));
        p.forEach(function (x) { lines.push(esc(x.name) + (x.q > 1 ? ' x ' + x.q : '') + ': ' + money(x.sum)); });
        lines.push('<b>Total ' + form.querySelector('.tv').textContent + '</b>');
        done(form, 'You are on the list, ' + esc((form.querySelector('[name=player]') || form.querySelector('input')).value.trim()) + '.', lines);
      });
    });
  }

  /* ---------- pages ---------- */
  var P = {};

  function titleCard(t) {
    var p = D.photos[t.photo], cap = esc(capOf(t.photo));
    return '<article class="title-card"><button class="pic" data-lb="img/photos/' + t.photo + '.webp" data-cap="' + cap + '" style="aspect-ratio:' + p.w + '/' + p.h + '" aria-label="Open photo: ' + cap + '"><img src="img/photos/' + t.photo + '.webp" alt="' + cap + '" loading="lazy" width="' + p.w + '" height="' + p.h + '"></button>' +
      '<a class="title-b" href="' + t.link + '"><span class="tagg">' + t.head + '</span><b>' + t.team + '</b><i>' + t.text + '</i></a></article>';
  }

  P.index = function () {
    var ages = []; D.teams.forEach(function (t) { if (ages.indexOf(t.age) < 0) ages.push(t.age); });
    var camp = D.camp;
    return '<section class="hero"><div class="hero-bg"><img src="img/photos/facility.webp" alt="Indoor turf and batting cages at the AP Express facility" width="1600" height="1200"></div>' +
      '<div class="wrap hero-in"><img class="hero-logo" src="img/logo.webp" alt="AP Express Baseball, Montgomery, Texas" width="1100" height="734">' +
      '<h1>Montgomery\'s home for travel baseball</h1>' +
      '<p class="lead">13 teams from 7U to 14U, three fields, and an 11,500 sq. ft. indoor facility with instructors who pitched, played and scouted in pro ball.</p>' +
      '<div class="cta"><a class="btn" href="camps.html">January camp sign up</a><a class="btn ghost" href="teams.html">Spring 2027 teams</a></div></div>' +
      '<div class="track" aria-hidden="true"></div></section>' +

      '<section class="sec dark champs"><div class="wrap"><p class="eyebrow">Fall 2026</p><h2>Rings this fall</h2>' +
      '<div class="titles">' + D.titles.filter(function (t) { return t.fall; }).map(titleCard).join('') + '</div>' +
      '<h3>Champions last spring</h3>' +
      '<div class="titles">' + D.titles.filter(function (t) { return !t.fall; }).map(titleCard).join('') + '</div>' +
      '<p class="note-l">Photos from the club\'s gallery and Facebook page. <a href="schedule.html">See results</a></p></div></section>' +

      '<section class="facts"><div class="wrap facts-in">' + D.facts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div></section>' +

      '<section class="sec"><div class="wrap split">' +
      '<div class="split-a"><p class="eyebrow">Next stop</p><h2>' + camp.name + ', ' + camp.dates + '</h2>' +
      '<p class="lead-d">Two nights of ' + camp.stations.join(', ').toLowerCase().replace(/, ([^,]*)$/, ' and $1') + ' with ' + camp.coaches.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.</p>' +
      '<ul class="kv"><li><span>When</span><b>' + camp.time + ', both nights</b></li><li><span>Who</span><b>' + camp.ages + '</b></li><li><span>Cost</span><b>' + money(camp.price) + '</b></li><li><span>Spots</span><b>' + camp.limit + '</b></li></ul>' +
      '<div class="cta"><a class="btn" href="camps.html">Sign up for camp</a><a class="btn ghost-d" href="lessons.html">Book a lesson</a></div></div>' +
      '<div class="split-b"><div class="coach-row">' + D.staff.filter(function (s) { return s.img && camp.coaches.indexOf(s.name) >= 0; }).map(function (s) {
        return '<a class="coach-mini" href="coaches.html"><span class="pic r45"><img src="img/staff/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span><b>' + esc(s.name) + '</b><i>' + esc(s.tags[0]) + '</i></a>';
      }).join('') + '</div></div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="eyebrow">Spring 2027</p><h2>13 teams, 7U to 14U</h2>' +
      '<div class="agegrid">' + ages.map(function (a) {
        var ts = D.teams.filter(function (t) { return t.age === a; });
        return '<div class="agebox"><span class="age">' + a + '</span><div>' + ts.map(function (t) { return '<a href="team.html?t=' + t.slug + '">' + t.coach + '<i>' + t.cls + '</i></a>'; }).join('') + '</div></div>';
      }).join('') + '</div><div class="cta"><a class="btn dk" href="teams.html">All teams</a><a class="btn ghost-d" href="tryouts.html">Tryouts</a></div></div></section>' +

      '<section class="sec grey"><div class="wrap split rev">' +
      '<div class="split-b">' + pic('facility', { nocap: true, alt: 'Indoor turf and batting cages at the AP Express facility' }) + '</div>' +
      '<div class="split-a"><p class="eyebrow">The facility</p><h2>Indoor, outdoor, all year</h2><p class="lead-d">' + C.about + '</p>' +
      '<ul class="kv"><li><span>Individual cage</span><b>from $15 for 30 min</b></li><li><span>Team cages</span><b>$125 per hour</b></li><li><span>Field rental</span><b>$150 for 2 hours</b></li></ul>' +
      '<div class="cta"><a class="btn dk" href="facility.html">Rentals and memberships</a></div></div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="eyebrow">Rapsodo certified</p><h2>Private lessons from $50</h2>' +
      '<p class="lead-d narrow">Rapsodo certified instruction, with hitting and pitching programs built on the same analytics the professionals use.</p>' +
      '<div class="lessonrow">' + D.lessons.map(function (l) { return '<a href="lessons.html" class="lessonbox"><b>' + l.name + '</b><i>' + l.len + '</i><span>' + money(l.price) + '</span></a>'; }).join('') + '</div></div></section>' +

      '<section class="sec dark"><div class="wrap"><p class="eyebrow">Latest</p><h2>Club news</h2><div class="newsrow">' + D.news.slice(0, 3).map(newsCard).join('') + '</div><div class="cta"><a class="btn ghost" href="news.html">All news</a></div></div></section>' +

      '<section class="sec"><div class="wrap"><p class="eyebrow">Thank you</p><h2>Our sponsors</h2><div class="sprow">' + D.sponsors.map(function (s) { return '<span class="spbox"><img src="img/sponsors/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span>'; }).join('') + '</div><div class="cta"><a class="btn ghost-d" href="sponsors.html">Become a sponsor</a></div></div></section>' +

      '<section class="sec grey"><div class="wrap visit"><div><p class="eyebrow">Visit us</p><h2>' + C.address1 + '</h2><p class="lead-d">' + C.address2 + '</p><div class="cta"><a class="btn dk" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><a class="btn ghost-d" href="' + tel(C.phone) + '">' + C.phone + '</a></div></div>' +
      '<div>' + hoursBlock() + '</div></div></section>';
  };

  function hoursBlock() {
    return '<table class="hours"><caption>Open times</caption><tbody>' + C.hours.map(function (h) { return '<tr><th>' + h[0] + '</th><td>' + h[1] + '</td></tr>'; }).join('') + '</tbody></table><p class="note-d">' + C.hoursNote + '</p>';
  }
  function newsCard(n) {
    var p = n.photo && D.photos[n.photo];
    return '<a class="ncard" href="news.html#' + n.id + '">' + (p ? '<span class="pic r43"><img src="img/photos/' + n.photo + '.webp" alt="" loading="lazy"></span>' : '<span class="pic r43 mark"><img src="img/ap-mark.webp" alt="" loading="lazy"></span>') +
      '<span class="ncard-b"><i>' + n.tag + ' &middot; ' + n.date + '</i><b>' + n.title + '</b></span></a>';
  }

  P.teams = function () {
    return pageHead('Spring 2027', 'Our teams', '13 AP Express teams, exactly as the club has named them for Spring 2027. Congratulations to all the players that made a Spring 2027 AP roster.') +
      '<section class="sec"><div class="wrap"><div class="tgrid">' + D.teams.map(function (t) {
        return '<a class="tcard" href="team.html?t=' + t.slug + '"><span class="age">' + t.age + '</span><span class="tcard-b"><b>' + t.coach + '</b><i>' + t.cls + '</i>' +
          (t.honors ? '<em>' + t.honors[0].split(',')[0] + '</em>' : '') + '</span><span class="go" aria-hidden="true"></span></a>';
      }).join('') + '</div><p class="note-d">Team names are the club\'s own: age group, head coach and classification.</p>' +
      '<div class="cta"><a class="btn dk" href="tryouts.html">Tryouts</a><a class="btn ghost-d" href="register.html">Register a player</a></div></div></section>';
  };

  function runTable(key) {
    var r = D.runs[key];
    return '<div class="run"><div class="run-h"><span class="tagg">' + r.finish + '</span><h3>' + r.event + '</h3><p>' + r.team + ' &middot; ' + r.where + ' &middot; ' + r.dates + '</p><p class="run-l">' + r.line + '</p></div>' +
      '<div class="tscroll"><table class="tbl games"><thead><tr><th>Date</th><th>Result</th><th>Opponent</th></tr></thead><tbody>' +
      r.games.map(function (g) { return '<tr><td>' + g[0] + '<i>' + g[1] + '</i></td><td><b class="' + (g[2] === 'W' ? 'w' : 'l') + '">' + g[2] + ' ' + g[3] + '</b></td><td>' + esc(g[4]) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
  }

  P.team = function () {
    var t = teamBy(qs.get('t')) || D.teams[0];
    document.title = teamName(t) + ' | AP Express Baseball';
    var i = D.teams.indexOf(t), prev = D.teams[(i + D.teams.length - 1) % D.teams.length], next = D.teams[(i + 1) % D.teams.length];
    var h = '<section class="ph team-h"><div class="wrap"><p class="eyebrow"><a href="teams.html">Teams</a> / Spring 2027</p><div class="team-t"><span class="age big">' + t.age + '</span><div><h1>AP Express ' + t.coach + '</h1><p class="lead">' + t.age + ' &middot; ' + t.cls + ' &middot; Montgomery, Texas</p></div></div>' +
      (t.honors ? '<ul class="honors">' + t.honors.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') + '</div><div class="track" aria-hidden="true"></div></section>';
    h += '<section class="sec"><div class="wrap">';
    if (t.record) h += '<div class="recbox"><b>' + t.record + '</b><span>Perfect Game record, 2026 to 2027 season, as of December 24, 2026</span></div>';
    if (t.photo) {
      var p = D.photos[t.photo];
      h += '<div class="teamphoto' + (p.h > p.w ? ' tall' : '') + '">' + pic(t.photo, { nocap: true }) + '<p class="note-d">Club photo, captioned by the club: "' + p.team + ', ' + p.cap + ', ' + p.when + '".</p></div>';
    }
    if (t.run) h += '<h2>Results</h2>' + runTable(t.run) + '<p class="note-d">Results shown are highlights, from the team\'s public Perfect Game page.</p>';
    h += '<h2>Roster</h2>';
    if (t.roster) {
      h += '<div class="tscroll"><table class="tbl roster"><thead><tr><th>No.</th><th>Player</th><th>Pos.</th><th>Class</th></tr></thead><tbody>' +
        t.roster.map(function (r) { return '<tr><td class="num">' + (r[0] === '' ? '' : r[0]) + '</td><td><b>' + esc(r[1]) + '</b></td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="note-d">' + t.roster.length + ' players, as listed on the team\'s public Perfect Game page for the 2026 to 2027 season. First name and last initial only. The club has not posted its Spring 2027 rosters, so this may change.</p>';
    } else {
      h += '<div class="empty"><b>Roster ready</b><p>The Spring 2027 roster for ' + teamName(t) + ' goes here as soon as the club posts it: number, name, position and class, with a team photo above.</p></div>';
    }
    h += '<div class="cta"><a class="btn dk" href="schedule.html">Schedule and results</a><a class="btn ghost-d" href="lessons.html">Book a lesson</a></div>' +
      '<nav class="pn" aria-label="More teams"><a href="team.html?t=' + prev.slug + '"><i>Previous</i><b>' + teamName(prev) + '</b></a><a href="team.html?t=' + next.slug + '"><i>Next</i><b>' + teamName(next) + '</b></a></nav>';
    return h + '</div></section>';
  };

  P.players = function () {
    var s = D.samplePlayer;
    return pageHead('Players', 'Player pages', 'AP Express plays 7U through 14U, so there is no high school recruiting board yet. This is the page a 14U player would hand to a high school coach.') +
      '<section class="sec"><div class="wrap"><div class="pgrid"><a class="pcard" href="player.html"><span class="av">SP</span><span class="pcard-b"><b>' + s.name + ' ' + sampleTag() + '</b><i>' + s.team + ' &middot; ' + s.pos + ' &middot; Class of ' + s.cls + '</i></span><span class="go" aria-hidden="true"></span></a></div>' +
      '<div class="empty"><b>Ready for real players</b><p>Each 13U and 14U player can have a page like the sample: position, class, Rapsodo numbers measured at the AP Express facility and a note from his coach. Nothing about a player goes up without the family saying yes.</p></div>' +
      '<div class="cta"><a class="btn dk" href="player.html">Open the sample page</a><a class="btn ghost-d" href="teams.html">Team rosters</a></div></div></section>';
  };

  P.player = function () {
    var s = D.samplePlayer;
    return '<section class="ph"><div class="wrap"><p class="eyebrow"><a href="players.html">Player pages</a> / Sample</p><div class="team-t"><span class="av big">SP</span><div><h1>' + s.name + '</h1><p class="lead">' + s.team + ' &middot; ' + s.pos + ' &middot; Bats / Throws ' + s.bt + ' &middot; Class of ' + s.cls + '</p></div></div><p class="lead">' + sampleTag('Sample page. This is not a real player.') + '</p></div><div class="track" aria-hidden="true"></div></section>' +
      '<section class="sec"><div class="wrap split"><div class="split-a"><h2>Measurables ' + sampleTag() + '</h2><ul class="kv">' + s.measurables.map(function (m) { return '<li><span>' + m[0] + '</span><b>' + m[1] + '</b></li>'; }).join('') + '</ul><p class="note-d">Sample numbers, made up to show the layout.</p></div>' +
      '<div class="split-a"><h2>About</h2><p class="lead-d">' + s.about + '</p><div class="cta"><a class="btn dk" href="lessons.html">Book a Rapsodo session</a><a class="btn ghost-d" href="players.html">Back to player pages</a></div></div></div></section>';
  };

  P.alumni = function () {
    return pageHead('Alumni', 'Alumni and scholarships', 'Where AP Express players go next, and how the club gives back.') +
      '<section class="sec"><div class="wrap split"><div class="split-a"><p class="eyebrow">Scholarships</p><h2>AP Express Scholarship Award</h2><p class="lead-d">AP Express recognized its 2025 scholarship recipients with the AP Express Scholarship Award. The club\'s gallery shows two 2025 presentations.</p><p class="note-d">Recipients are minors, so this sample does not show their names or photos.</p></div>' +
      '<div class="split-a"><p class="eyebrow">Mission</p><h2>More than baseball</h2><p class="lead-d">' + C.mission + '</p><p class="motto">' + C.motto.join(' &middot; ') + '</p></div></div></section>' +
      '<section class="sec grey"><div class="wrap"><p class="eyebrow">Alumni</p><h2>Playing at the next level</h2><p class="lead-d narrow">AP Express has not published an alumni list. When it does, every former player gets a clean card like this one, with a photo where the family provides it.</p>' +
      '<div class="pgrid"><div class="pcard"><span class="av">SA</span><span class="pcard-b"><b>Sample Alumnus ' + sampleTag() + '</b><i>Sample High School &middot; Class of 2030</i></span></div></div>' +
      '<div class="cta"><a class="btn dk" href="contact.html">Send us an alumni update</a></div></div></section>';
  };

  P.schedule = function () {
    var c = D.camp;
    return pageHead('Schedule', 'Schedule and results', 'What is coming up at AP Express, and how our teams finished this fall.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Coming up</p><h2>On the calendar</h2>' +
      '<div class="tscroll"><table class="tbl sched"><thead><tr><th>Date</th><th>Event</th></tr></thead><tbody>' +
      '<tr><td>Jan 4 and 5, 2027</td><td><b><a href="camps.html">' + c.name + '</a></b><i>' + c.time + ' &middot; AP Express Facility &middot; ' + c.ages + '</i></td></tr>' +
      D.sampleSchedule.map(function (r) { return '<tr class="smp"><td>' + r[0] + '</td><td><b>' + r[1] + '</b> ' + sampleTag() + '<i>' + r[2] + ' &middot; ' + r[3] + '</i></td></tr>'; }).join('') +
      '</tbody></table></div><p class="note-d">The January camp is real. Rows marked Sample are made up to show how the Spring 2027 tournament schedule would look once the club posts it.</p></div></section>' +
      '<section class="sec grey"><div class="wrap"><p class="eyebrow">Fall 2026</p><h2>Results</h2><p class="lead-d narrow">Results shown are highlights, taken from each team\'s public Perfect Game page.</p>' +
      Object.keys(D.runs).map(runTable).join('') +
      '<h2 class="mt">Titles from the club gallery</h2><div class="gal two">' + ['harughty-13u', 'sidney-11u'].map(function (k) { return pic(k); }).join('') + '</div></div></section>';
  };

  P.tryouts = function () {
    return pageHead('Join us', 'Tryouts', 'Spring 2027 tryouts were held December 7 and 8. Missed them? Makeups are private tryouts. Tell us about your player and we will reach out.') +
      '<section class="sec"><div class="wrap split"><div class="split-a"><p class="eyebrow">What to expect</p><h2>How tryouts work</h2>' +
      '<ul class="plain"><li>Register online first so coaches know who is coming.</li><li>Bring a glove, bat, helmet, cleats and water. Catchers bring gear.</li><li>Not sure which age group? Use the USSSA age calculator the club links to, or ask us.</li></ul>' +
      '<h3>Spring 2027 tryouts</h3><div class="tscroll"><table class="tbl"><thead><tr><th>Ages</th><th>Date</th><th>Time</th></tr></thead><tbody>' + D.tryouts.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div><p class="note-d">These dates have passed. Makeups are private tryouts. 6U rostered players never pay dues. From the club\'s Facebook page.</p></div>' +
      '<div class="split-a"><p class="eyebrow">Sign up</p><h2>Tryout registration</h2>' +
      simpleForm('tryoutForm', [['player', 'Player name'], ['dob', 'Date of birth', 'date'], ['age', 'Age group', 'select', true, ['6U', '7U', '8U', '9U', '10U', '11U', '12U', '13U', '14U']], ['pos', 'Positions'], ['parent', 'Parent or guardian'], ['phone', 'Parent phone', 'tel'], ['email', 'Parent email', 'email'], ['notes', 'Current team and anything we should know', 'textarea', false]], 'Register for tryouts') +
      '</div></div></section>';
  };

  P.register = function () {
    return pageHead('Register', 'Player registration', 'Made a roster? Register your player for the season here. This sample collects no payment.') +
      '<section class="sec"><div class="wrap split"><div class="split-a"><p class="eyebrow">Spring 2027</p><h2>What you will need</h2><ul class="plain"><li>Your player\'s team and coach.</li><li>Date of birth for age verification.</li><li>Uniform sizes for the Spring 2027 bundle from the club store.</li><li>A parent or guardian phone and email for team updates.</li></ul>' +
      '<p class="note-d">Season fees are not posted on the club\'s site, so no amount is shown here.</p></div>' +
      '<div class="split-a"><p class="eyebrow">Sample form</p><h2>Register a player</h2>' +
      simpleForm('regForm', [['player', 'Player name'], ['dob', 'Date of birth', 'date'], ['team', 'Team', 'select', true, D.teams.map(teamName)], ['jersey', 'Jersey size', 'select', true, ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L']], ['parent', 'Parent or guardian'], ['phone', 'Parent phone', 'tel'], ['email', 'Parent email', 'email'], ['notes', 'Medical notes or questions', 'textarea', false]], 'Submit registration') +
      '</div></div></section>';
  };

  P.camps = function () {
    var c = D.camp;
    return pageHead('Camps and clinics', c.name + ', ' + c.dates, 'Two nights with three AP Express instructors. ' + c.ages + '. ' + c.limit + '.') +
      '<section class="sec"><div class="wrap split">' +
      '<div class="split-a"><ul class="kv big"><li><span>Dates</span><b>Monday, January 4 and Tuesday, January 5</b></li><li><span>Time</span><b>' + c.time + '</b></li><li><span>Ages</span><b>4 to 14 years of age</b></li><li><span>Cost</span><b>' + money(c.price) + '</b></li><li><span>Where</span><b>' + c.where + '</b></li><li><span>Deadline</span><b>' + c.signupBy + '</b></li></ul>' +
      '<h3>What we work on</h3><p class="chipsrow">' + c.stations.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</p>' +
      '<h3>Your instructors</h3><div class="coach-row">' + D.staff.filter(function (s) { return c.coaches.indexOf(s.name) >= 0; }).map(function (s) {
        return '<a class="coach-mini" href="coaches.html"><span class="pic r45"><img src="img/staff/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span><b>' + esc(s.name) + '</b><i>' + esc(s.tags[0]) + '</i></a>';
      }).join('') + '</div>' +
      '<button class="flyer" data-lb="img/photos/camp-flyer.webp" data-cap="The club\'s own camp flyer"><img src="img/photos/camp-flyer.webp" alt="AP Express Baseball Camp flyer" loading="lazy" width="1199" height="1312"><span>Open the club\'s flyer</span></button></div>' +
      '<div class="split-a"><p class="eyebrow">Sign up</p><h2>Reserve a spot</h2>' +
      flow({ id: 'campForm', pick: { label: 'Player age', options: D.campAges }, itemsLabel: 'Tap to add', items: D.campItems,
        itemsNote: 'Camp price from the club\'s flyer. Rapsodo session prices from the club\'s booking page.',
        fields: [['player', 'Player name'], ['parent', 'Parent or guardian'], ['phone', 'Parent phone', 'tel'], ['email', 'Parent email', 'email'], ['notes', 'Allergies or anything coaches should know', 'textarea', false]], btn: 'Reserve' }) +
      '</div></div></section>' +
      '<section class="sec grey"><div class="wrap"><p class="eyebrow">Year round</p><h2>More ways to train</h2><div class="three"><a class="box" href="lessons.html"><b>Private lessons</b><i>Hitting, pitching and fielding from $50 for 30 minutes.</i></a><a class="box" href="lessons.html"><b>Rapsodo sessions</b><i>Certified hitting and pitching sessions, $125.</i></a><a class="box" href="facility.html"><b>Cage memberships</b><i>Off season memberships from $100 per month.</i></a></div></div></section>';
  };

  function staffCard(s) {
    return '<article class="staff" id="' + s.name.toLowerCase().replace(/[^a-z]+/g, '-') + '">' +
      (s.img ? '<span class="pic r45"><img src="img/staff/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span>' : '<span class="pic r45 ini"><b>' + initials(s.name) + '</b></span>') +
      '<div class="staff-h"><p class="staff-r">' + s.sport + ' &middot; ' + s.role + '</p><h3>' + esc(s.name) + '</h3><p class="chipsrow sm">' + s.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</p></div><div class="staff-b"><p>' + esc(s.bio) + '</p>' +
      '<a class="btn dk sm" href="' + (s.textOnly ? 'sms:+1' + s.phone.replace(/\D/g, '') : tel(s.phone)) + '">' + (s.textOnly ? 'Text ' : 'Call or text ') + s.phone + '</a></div></article>';
  }

  P.lessons = function () {
    var bb = D.staff.filter(function (s) { return s.sport === 'Baseball'; });
    return pageHead('Training', 'Private lessons', 'Book a lesson with a professional instructor. Rapsodo certified hitting and pitching programs use the same analytics the pros use.') +
      '<section class="sec"><div class="wrap split">' +
      '<div class="split-a"><p class="eyebrow">Prices</p><h2>Lesson menu</h2><div class="tscroll"><table class="tbl"><thead><tr><th>Lesson</th><th>Length</th><th>Price</th></tr></thead><tbody>' +
      D.lessons.map(function (l) { return '<tr><td><b>' + l.name + '</b></td><td>' + l.len + '</td><td>' + money(l.price) + '</td></tr>'; }).join('') +
      '<tr><td><b>Rapsodo 5 pack</b></td><td>Five individual sessions</td><td>$500</td></tr></tbody></table></div><p class="note-d">Prices as listed on the club\'s booking page. Softball lessons are booked directly with the softball instructors.</p>' +
      '<h3>Prefer to call?</h3><p class="lead-d">Every instructor takes bookings by call or text. Numbers are on the <a href="coaches.html">instructors page</a>.</p></div>' +
      '<div class="split-a"><p class="eyebrow">Book</p><h2>Request lessons</h2>' +
      flow({ id: 'lessonForm', mode: 'qty', itemsLabel: 'How many of each', items: D.lessons,
        extra: { label: 'Instructor and time', fields: [['coach', 'Instructor', 'select', true, ['No preference'].concat(bb.map(function (s) { return s.name; }))], ['days', 'Best days and times']] },
        fields: [['player', 'Player name'], ['age', 'Player age', 'number'], ['parent', 'Parent or guardian'], ['phone', 'Parent phone', 'tel'], ['email', 'Parent email', 'email']], btn: 'Request lessons' }) +
      '</div></div></section>' +
      '<section class="sec grey"><div class="wrap"><p class="eyebrow">Who you work with</p><h2>Instructors</h2><div class="staffgrid">' + D.staff.map(staffCard).join('') + '</div></div></section>';
  };

  P.facility = function () {
    return pageHead('Facility', 'Train indoors, play outdoors', C.about) +
      '<section class="sec"><div class="wrap">' + pic('facility', { nocap: true, cls: 'widefig', eager: true, alt: 'Indoor turf and batting cages at the AP Express facility' }) +
      '<div class="facts-d">' + [['11,500', 'sq. ft. indoor, climate controlled'], ['8', '70 ft. indoor cages'], ['4', 'covered outdoor cages'], ['3', 'fields']].map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec grey"><div class="wrap split"><div class="split-a"><p class="eyebrow">Rentals</p><h2>Cage and field rentals</h2><div class="tscroll"><table class="tbl"><thead><tr><th>Rental</th><th>Price</th></tr></thead><tbody>' +
      D.rentals.map(function (r) { return '<tr><td><b>' + r.name + '</b></td><td>' + (r.id === 'cage' ? 'from ' : '') + money(r.price) + ' per ' + r.unit + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<h3>Memberships</h3><div class="mem">' + D.memberships.map(function (m) { return '<div class="membox"><b>' + m.name + '</b><span>' + m.price + ' <i>' + m.per + '</i></span><p>' + m.note + '</p></div>'; }).join('') + '</div><p class="note-d">Rental and membership prices as listed on the club\'s booking page.</p>' +
      hoursBlock() + '</div>' +
      '<div class="split-a"><p class="eyebrow">Book</p><h2>Request a rental</h2>' +
      flow({ id: 'rentForm', mode: 'qty', itemsLabel: 'Tap + to add time', items: D.rentals,
        extra: { label: 'When', fields: [['date', 'Preferred date', 'date'], ['time', 'Preferred start time', 'select', true, ['Morning', 'Afternoon', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']]] },
        fieldsLabel: 'Your details', fields: [['player', 'Your name'], ['team', 'Team, if any', 'text', false], ['phone', 'Phone', 'tel'], ['email', 'Email', 'email']], btn: 'Request rental', totalLabel: 'Estimate' }) +
      '</div></div></section>' +
      '<section class="sec"><div class="wrap visit"><div><p class="eyebrow">Find us</p><h2>' + C.address1 + '</h2><p class="lead-d">' + C.address2 + '</p><div class="cta"><a class="btn dk" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><a class="btn ghost-d" href="contact.html">Contact</a></div></div><div><p class="lead-d">800 to 1,000 people come through the facility every week.</p></div></div></section>';
  };

  P.coaches = function () {
    return pageHead('About', 'Instructors and about', C.about) +
      '<section class="sec"><div class="wrap split"><div class="split-a"><p class="eyebrow">Mission</p><h2>Why we do it</h2><p class="lead-d">' + C.mission + '</p><p class="lead-d">AP Express is committed to the training and development of youth baseball players from 6 to 14 years of age, and to growing the game throughout Montgomery County and beyond.</p></div>' +
      '<div class="split-a mottobox">' + C.motto.map(function (m, i) { return '<span' + (i === 3 ? ' class="g"' : '') + '>' + m + '</span>'; }).join('') + '</div></div></section>' +
      '<section class="sec grey"><div class="wrap"><p class="eyebrow">Professional instructors</p><h2>The staff</h2><p class="lead-d narrow">A former MLB All-Star, pro players, a 27 year major league scout and career coaches. Each one books lessons directly.</p><div class="staffgrid">' + D.staff.map(staffCard).join('') + '</div>' +
      '<p class="note-d">Photos are shown only where the club\'s own flyer names the instructor.</p></div></section>';
  };

  P.sponsors = function () {
    return pageHead('Sponsors', 'Investing in our youth. Building brighter futures.', 'Become a corporate sponsor and help us train and develop the youth in our community through solid leadership, fundamentals and teamwork.') +
      '<section class="sec"><div class="wrap"><p class="eyebrow">Thank you</p><h2>Our sponsors</h2><div class="sprow big">' + D.sponsors.map(function (s) { return '<span class="spbox"><img src="img/sponsors/' + s.img + '.webp" alt="' + esc(s.name) + '" loading="lazy"></span>'; }).join('') + '</div></div></section>' +
      '<section class="sec dark"><div class="wrap"><p class="eyebrow">Sponsorship levels</p><h2>Single, Double, Triple, Home Run</h2><div class="tiers">' + D.sponsorTiers.map(function (t, i) {
        return '<div class="tier"><span class="stars">' + new Array(i + 2).join('<i></i>') + '</span><b>' + t.name + '</b><span class="tp">' + t.price + '</span><ul>' + t.items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>' +
      '<div class="facts-in sp">' + D.sponsorFacts.map(function (f) { return '<div><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>' +
      '<button class="flyer onD" data-lb="img/photos/sponsor-flyer.webp" data-cap="The club\'s own sponsorship flyer"><img src="img/photos/sponsor-flyer.webp" alt="AP Express sponsorship flyer" loading="lazy" width="944" height="1665"><span>Open the club\'s sponsorship flyer</span></button></div></section>' +
      '<section class="sec"><div class="wrap split"><div class="split-a"><p class="eyebrow">How it works</p><h2>Become a sponsor</h2><p class="lead-d">Pick a level, then send your artwork to <a href="mailto:' + C.sponsorEmail + '">' + C.sponsorEmail + '</a> and we will take care of the rest. Every level runs 1 year from the date of purchase.</p></div>' +
      '<div class="split-a">' + simpleForm('sponsorForm', [['biz', 'Business name'], ['name', 'Your name'], ['level', 'Level', 'select', true, D.sponsorTiers.map(function (t) { return t.name + ', ' + t.price; })], ['phone', 'Phone', 'tel'], ['email', 'Email', 'email'], ['notes', 'Questions', 'textarea', false]], 'Send sponsor request') + '</div></div></section>';
  };

  P.photos = function () {
    return pageHead('Gallery', 'Photos', 'Team photos from the club\'s own gallery and Facebook page. Tap any photo to open it.') +
      '<section class="sec"><div class="wrap"><div class="gal">' + D.photoOrder.map(function (k) { return pic(k); }).join('') + '</div>' +
      '<h2 class="mt">Flyers</h2><div class="flyers"><button class="flyer" data-lb="img/photos/camp-flyer.webp" data-cap="The club\'s own camp flyer"><img src="img/photos/camp-flyer.webp" alt="AP Express Baseball Camp flyer" loading="lazy" width="1199" height="1312"><span>January camp flyer</span></button>' +
      '<button class="flyer" data-lb="img/photos/sponsor-flyer.webp" data-cap="The club\'s own sponsorship flyer"><img src="img/photos/sponsor-flyer.webp" alt="AP Express sponsorship flyer" loading="lazy" width="944" height="1665"><span>Sponsorship flyer</span></button></div>' +
      '<p class="note-d">More photos live on the club\'s <a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> and <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a> pages.</p></div></section>';
  };

  P.news = function () {
    return pageHead('News', 'Club news', 'Results, camps and announcements from AP Express.') +
      '<section class="sec"><div class="wrap narrowcol">' + D.news.map(function (n) {
        return '<article class="story" id="' + n.id + '">' + (n.photo ? pic(n.photo, { nocap: true }) : '') + '<p class="eyebrow">' + n.tag + ' &middot; ' + n.date + '</p><h2>' + n.title + '</h2>' + n.body.map(function (b) { return '<p>' + b + '</p>'; }).join('') + '<a class="more" href="' + n.link[1] + '">' + n.link[0] + '</a></article>';
      }).join('') + '<p class="note-d">Stories written for this sample from the club\'s own pages and public Perfect Game results.</p></div></section>';
  };

  P.contact = function () {
    return pageHead('Contact', 'Visit us in person', 'Questions about our training facility, camps, lessons or teams? Send us a message and we will get back to you promptly.') +
      '<section class="sec"><div class="wrap split"><div class="split-a"><h2>AP Express</h2><ul class="kv big"><li><span>Address</span><b>' + C.address1 + '<br>' + C.address2 + '</b></li><li><span>Phone</span><b><a href="' + tel(C.phone) + '">' + C.phone + '</a></b></li><li><span>Email</span><b><a href="mailto:' + C.email + '">' + C.email + '</a></b></li><li><span>Follow</span><b><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a> &middot; <a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></b></li></ul>' +
      '<div class="cta"><a class="btn dk" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><a class="btn ghost-d" href="' + tel(C.phone) + '">Call</a></div>' + hoursBlock() + '</div>' +
      '<div class="split-a"><p class="eyebrow">Message</p><h2>Contact us</h2>' + simpleForm('contactForm', [['name', 'Your name'], ['email', 'Your email', 'email'], ['phone', 'Phone', 'tel', false], ['topic', 'About', 'select', true, ['Teams and tryouts', 'Camps', 'Private lessons', 'Cage or field rental', 'Memberships', 'Sponsorship', 'Something else']], ['msg', 'Message', 'textarea']], 'Send message') + '</div></div></section>';
  };

  /* ---------- boot ---------- */
  app.innerHTML = header() + '<main id="main">' + (P[page] || P.index)() + '</main>' + footer();

  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.querySelector('.burger-t').textContent = open ? 'Close' : 'Menu'; document.body.classList.toggle('menu-open', open);
  });

  var lb = document.getElementById('lb'), lbimg = document.getElementById('lbimg'), lbcap = document.getElementById('lbcap'), lastFocus = null;
  function closeLb() { lb.hidden = true; lbimg.removeAttribute('src'); document.body.classList.remove('lb-open'); if (lastFocus) lastFocus.focus(); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lb]');
    if (b) { lastFocus = b; lbimg.src = b.getAttribute('data-lb'); lbimg.alt = b.getAttribute('data-cap') || ''; lbcap.textContent = b.getAttribute('data-cap') || ''; lb.hidden = false; document.body.classList.add('lb-open'); document.getElementById('lbx').focus(); return; }
    if (!lb.hidden && (e.target === lb || e.target.id === 'lbx' || e.target === lbimg)) closeLb();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!lb.hidden) closeLb(); else if (!menu.hidden) burger.click(); } });

  wireForms();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();

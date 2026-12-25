/* One function per page. */
(function () {
  'use strict';
  var K = window.LG, V = window.V, $ = K.$, $$ = K.$$, esc = K.esc, sy = K.sy, tel = K.tel, mail = K.mail, app = K.app, PJ = K.proj, P = {};
  var pic = function (f, alt, w, h, c, eager) { return '<img src="img/' + f + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '"' + (c ? ' class="' + c + '"' : '') + (eager ? '' : ' loading="lazy"') + '>'; };
  var team = function (id) { return V.teams.filter(function (t) { return t.id === id; })[0]; };
  var teamsOf = function (pid) { return V.teams.filter(function (t) { return (t.roster || []).indexOf(pid) > -1; }); };
  var ages = ['18U', '16U', '14U', '12U', '10U'], ofAge = function (a) { return V.teams.filter(function (t) { return t.age === a; }); };
  var logOf = function (id) { return V.log.filter(function (l) { return l.id === id; })[0]; };
  var thref = function (t) { return 'team.html?t=' + t.id; };
  var phref = function (id) { return 'player.html?p=' + id; };
  var note = function (el, msg) { var n = $('.done', el) || el.appendChild(document.createElement('p')); n.className = 'done'; n.setAttribute('role', 'status'); n.innerHTML = msg; n.scrollIntoView({ block: 'nearest' }); };
  var redraw = function (fn) { var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fn, 150); }); };
  function add(html) { app.insertAdjacentHTML('beforeend', html); }

  /* A piece of real chart across the top of an inner page, with the page title set in a ruled plate like a chart's title block.
     o.roads: use the detailed Hampton Roads chart. Then at, places and water are longitude and latitude, otherwise chart units.
     places: [symbol, label, x, y, side, side on desktop]   water: [label, x, y, angle, 'in' when it sits on land or 'ov' when it breaks a bridge line, 1 when there is only room on desktop]   u, U: kilometers per pixel on phone and desktop. */
  function plate(o) {
    app.innerHTML = '<section class="ph' + (o.roads ? ' rd' : '') + '"><div class="chart strip" id="strip"></div><div class="w"><div class="framed tb"><div class="in"><h1>' + o.t + '</h1>' + (o.s ? '<p>' + o.s + '</p>' : '') + '</div></div></div></section>';
    var box = $('#strip'), xy = function (a, b) { return o.roads ? PJ(a, b) : [a, b]; };
    function draw() {
      var w = box.clientWidth, h = box.clientHeight, big = w > 759, mid = big && w < 1000, u = mid && o.roads ? o.U * 1.2 : big ? o.U : o.u, c = big && !(mid && o.roads) && o.At || o.at, m = xy(c[0], c[1]), r = (big ? 15 : 12) * u, f = (big ? 19 : 16.5) * u;
      var ov = (o.water || []).filter(function (q) { return big || !q[5]; }).map(function (q) { var p = xy(q[1], q[2]); return '<text class="wl ' + (q[4] || '') + '" transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + (q[3] || 0) + ')" font-size="' + (big ? 19 : 15) * u + '"' + (q[4] === 'ov' ? ' stroke-width="' + 5 * u + '"' : '') + '>' + q[0] + '</text>'; }).join('');
      ov += (o.places || []).map(function (q) {
        var p = xy(q[2], q[3]), x = p[0], y = p[1], sd = big && !mid && q[5] || q[4] || 'r', tx = sd === 'r' ? x + r * 1.65 : sd === 'l' ? x - r * 1.65 : x, ty = sd === 'b' ? y + r * 1.3 + f * .95 : sd === 't' ? y - r * 1.6 : y + f * .33;
        var s = K.SY[q[0]] ? '<circle cx="20" cy="20" r="25" fill="#fff" stroke="#0b0f15" stroke-width="2.5"/>' + K.SY[q[0]] : '<circle cx="20" cy="20" r="25" fill="#e6f04a" stroke="#0b0f15" stroke-width="2.5"/><text class="plc" x="20" y="27" font-size="20">' + q[0] + '</text>';
        return '<g transform="translate(' + (x - r) + ' ' + (y - r) + ') scale(' + (r / 20) + ')">' + s + '</g><text class="lab wh" x="' + tx + '" y="' + ty + '" font-size="' + f + '" stroke-width="' + 4 * u + '" text-anchor="' + (sd === 'r' ? 'start' : sd === 'l' ? 'end' : 'middle') + '">' + esc(q[1]) + '</text>';
      }).join('');
      box.innerHTML = K.svg({ roads: o.roads, snd: o.snd, nums: o.nums, vb: [m[0] - w * u / 2, m[1] - (h - (big && !mid ? 0 : 40)) * u / 2, w * u, h * u], label: o.label || 'Chart of the Virginia coast', over: ov });
    }
    draw(); redraw(draw);
  }
  function nu(c) { var p = V.players[c.p]; return '<a class="nu" href="' + phref(c.p) + '">' + pic('p/' + p.img + '.webp', c.n, 600, 600) + '<span><b>' + c.n + '</b><span>' + c.s + '</span><i>Class of ' + c.c + '</i></span></a>'; }

  /* ---------- home ---------- */
  P.home = function () {
    app.innerHTML = '<section class="chart hero" id="hero"><div id="hm"></div><h1 class="title"><span>Here be</span><img src="img/logo.webp" alt="Legends, Virginia" width="853" height="424"></h1><div class="say"><p><b>Girls travel softball, 10U to 18U, out of Hampton Roads since 1985.</b> Every ball is a college where a Legend has played or is headed. Tap one.</p><a href="tryouts.html">Ask for a tryout</a></div></section><div class="rule"></div>';
    var box = $('#hero'), hm = $('#hm');
    function draw() {
      var w = box.clientWidth, h = box.clientHeight, phone = w < 760, sh = $('.say', box).offsetHeight; $$('.ccard', box).forEach(function (n) { n.remove(); });
      // u = chart units per pixel. The girls are placed so their hands meet just off Virginia Beach.
      var u = phone ? 1120 / w : Math.max(1.55, 2100 / w), W = w * u, H = h * u;
      var gw = phone ? 850 : 800, gh = gw * 860 / 906, top = phone ? 45 : -30, hx = phone ? 178 : 265, gx = hx - gw * .4336;
      var vy = top + gh * (phone ? Math.max(.6, Math.min(.9, .68 + (h - sh - 496) / 100 * .2)) : 1) + (phone ? sh * u : 0) - H, vx = phone ? -455 : 265 - W * .6;
      hm.innerHTML = K.svg({ vb: [vx, vy, W, H], label: 'Chart of the East Coast with a softball on every college where a Virginia Legends player has played or is headed', snd: function (x, y) { return x < gx || x > gx + gw || y < top - 40; },
        over: '<image href="img/giants.webp" x="' + gx.toFixed(0) + '" y="' + top + '" width="' + gw + '" height="' + gh.toFixed(0) + '" style="pointer-events:none"/>' });
      var svg = $('svg', hm), lg = $('.title img', box), lx = vx + (lg.offsetLeft + lg.offsetParent.offsetLeft + lg.clientWidth + 6) * u, ly = vy + (lg.offsetTop + lg.offsetParent.offsetTop + lg.clientHeight + 4) * u;
      // balls that would sit under the title are left to the full chart on the alumnae page
      K.pins(svg, phone ? 6.2 : 8.5, function (k) { return !(COLL[k].x < lx && COLL[k].y < ly); }); K.tapChart(box, svg);
    }

    var young = V.commits.slice(2);
    add('<section class="sec"><div class="w"><div class="framed lgd"><div class="in"><div class="keyhd"><b>Legend</b><span>Where to go from here</span></div>' + K.keyList(K.NAV) + '</div></div></div></section>' +

      '<section class="eddie">' + pic('eddie-talk.webp', 'Club president Eddie Jackson talking with a 16U player in the dugout', 1500, 721) + '<div class="w"><div><h2>Sending players to college since 1985</h2><p class="lead">Hundreds of Legends have gone on to play in college. We field teams at 10U, 12U, 14U, 16U and 18U, and we travel so college coaches can see them play.</p><p class="lead"><a href="about.html">About the club</a></p></div><p class="small cap">Club president Eddie Jackson, who also coaches 16U Jackson.</p></div></section>' +

      '<section class="sec"><div class="w"><h2>Next on the chart</h2><p class="lead">The newest Legends headed to college ball.</p><div class="nextup">' +
      V.commits.slice(0, 2).map(nu).join('') +
      '<ul class="lead-list">' + young.map(function (c) { return '<li><b>' + c.n + '</b><i></i><span>' + c.s + '</span></li>'; }).join('') + '<li class="end"><a href="alumnae.html">See all 207 on the chart</a></li></ul></div></div></section>' +

      '<section class="sec sea"><div class="w"><h2>Rings and medals from last summer</h2><div class="rings">' + ['state', 'gold', 'east'].map(function (i) { var l = logOf(i); return '<figure>' + pic(l.img, l.team + ', ' + l.t, l.w, l.h) + '<figcaption><b>' + l.t + '</b><span>' + l.team + ', ' + l.d + '</span></figcaption></figure>'; }).join('') + '</div><p class="more"><a href="news.html">What each team did</a></p></div></section>' +

      '<section class="sec"><div class="w two"><div><h2>Nine teams this season</h2><p class="lead">Hampton Roads is home water. Our players also come from Richmond, Charlottesville, Culpeper, Leesburg and Moneta.</p></div><ul class="tl">' + V.teams.map(function (t) { return '<li><a href="' + thref(t) + '"><b>' + t.age + '</b><span>' + t.name + '</span><i>' + (t.staff[0] ? t.staff[0][0] : 'See the team') + '</i></a></li>'; }).join('') + '</ul></div></section>' +

      '<section class="band">' + pic('huddle.webp', 'Legends infielders laughing in the circle between batters', 1500, 1110) + '<div class="w"><div class="framed"><div class="in"><h2>Your Legend starts here</h2><p>Missed summer tryouts? Our coaches set up private tryouts in Hampton Roads and around Charlottesville.</p><div class="row"><a class="btn" href="tryouts.html">Ask for a tryout</a></div></div></div></div></section>');
    draw(); redraw(draw); if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  };

  /* ---------- teams ---------- */
  P.teams = function () {
    app.innerHTML = '<section class="ph"><div class="chart waters" id="waters"></div><div class="w"><div class="framed tb"><div class="in"><h1>Teams</h1><p>Nine teams for 2026 to 2027. Hampton Roads is home, and our older rosters pull from across Virginia.</p><ul class="mini"><li>' + sy('ball') + 'Towns our 16U and 18U players come from</li><li>' + sy('star') + 'The Legends facility, Norfolk</li></ul></div></div></div></section>';
    var box = $('#waters');
    function draw() {
      var w = box.clientWidth, h = box.clientHeight, big = w > 759, u = big ? 780 / w : 545 / w, cx = big ? 60 : 18, cy = big ? -60 : -88, r = (big ? 8 : 6.5) * u, f = (big ? 18 : 15.5) * u;
      var lab = big ? { 'Virginia Beach': 'r', Suffolk: 'l', Gloucester: 'r', Richmond: 'l', Goochland: 'l', Mineral: 'r', Charlottesville: 'l', Culpeper: 'l', Leesburg: 'r', Moneta: 'b', 'Waldorf, MD': 'r', Hampton: 'r', Yorktown: 'l', 'Newport News': 'l' } : { 'Virginia Beach': 'r', Richmond: 'l', Charlottesville: 'l', Culpeper: 'l', Leesburg: 'l', Moneta: 'b', 'Waldorf, MD': 'r', Gloucester: 'r', Suffolk: 'l' };
      var ov = V.towns.filter(function (n) { return n[0] !== 'Norfolk' && n[0] !== 'Chesapeake'; }).map(function (n) {
        var p = PJ(n[2], n[1]), sd = lab[n[0]], tx = sd === 'l' ? p[0] - r * 1.5 : sd === 'b' ? p[0] : p[0] + r * 1.5, ty = sd === 'b' ? p[1] + r + f * .85 : p[1] + f * .32;
        return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + r / 10 + ')">' + K.BALL + '</g>' + (sd ? '<text class="lab" x="' + tx + '" y="' + ty + '" font-size="' + f + '" stroke-width="' + 4 * u + '" text-anchor="' + (sd === 'l' ? 'end' : sd === 'b' ? 'middle' : 'start') + '">' + n[0] + '</text>' : '');
      }).join('');
      var s = PJ(V.home[0], V.home[1]), R = (big ? 17 : 14) * u; ov += '<g transform="translate(' + (s[0] - R) + ' ' + (s[1] - R) + ') scale(' + R / 20 + ')">' + K.SY.star + '</g>';
      box.innerHTML = K.svg({ vb: [cx - w * u / 2, cy - h * u / 2, w * u, h * u], label: 'Chart of Virginia showing the towns 16U and 18U players come from', over: ov }); $('.va', box).classList.add('pale');
    }
    draw(); redraw(draw);
    add('<section class="sec"><div class="w">' + ages.map(function (a) {
      var l = ofAge(a), ph = l.filter(function (t) { return t.photo; })[0];
      return '<div class="agb' + (ph ? '' : ' np') + '"><h2>' + a + '</h2>' + (ph ? '<a class="agp" href="' + thref(ph) + '" tabindex="-1">' + pic(ph.photo, ph.full, ph.id === '16u-jackson' ? 1600 : 1100, ph.id === '16u-jackson' ? 654 : 800) + '<span class="small">' + (ph.cap.indexOf(ph.name) > -1 ? '' : 'Legends ' + ph.name + '. ') + ph.cap + '</span></a>' : '') + '<div class="rows">' + l.map(function (x) {
        var n = (x.roster || x.young || []).length + (x.extra || []).length;
        return '<a class="tr" href="' + thref(x) + '"><b>Legends ' + x.name + '</b>' + (x.staff[0] ? '<span>' + x.staff[0][0] + ', ' + x.staff[0][1].split(',')[0].toLowerCase() + '</span>' : '') + (n ? '<span>' + n + ' players</span>' : a === '10U' ? '<span>New this season, for players born in 2016 and 2017</span>' : '') + '</a>';
      }).join('') + (a === '14U' ? '<p class="tr">The Dunkum/Roller 14U team holds its tryouts at Fort Defiance High School. Call Coach Dunkum at ' + tel(V.dunkum.phone) + '.</p>' : '') + '</div></div>';
    }).join('') + '</div></section>');
  };

  /* ---------- a list of players: pictures for the ones who have them, ruled rows for the rest ---------- */
  function meta(p) { return [p.c, p.pos].filter(Boolean).join(', '); }
  function roster(l) { // l: [id] or, for a player who is also on a 14U roster, [number, name, class, position]
    var a = l.filter(function (i) { return typeof i === 'string' && V.players[i].img; }), b = l.filter(function (i) { return a.indexOf(i) < 0; });
    return (a.length ? '<div class="pgrid">' + a.map(function (id) { var p = V.players[id]; return '<a class="pc" href="' + phref(id) + '">' + pic('p/' + p.img + '.webp', p.n, 600, 600) + '<span class="ct"><b>' + esc(p.n) + '</b><span>' + (p.no ? '#' + p.no + ', ' : '') + meta(p) + '</span>' + (p.commit ? '<i>' + p.commit + '</i>' : '') + '</span></a>'; }).join('') + '</div>' : '') +
      (b.length ? '<ul class="pr">' + b.map(function (i) { if (typeof i !== 'string') return '<li><div><b>' + i[0] + '</b><span>' + i[1] + '</span><i>' + i[2] + ', ' + i[3] + '</i></div></li>'; var p = V.players[i]; return '<li><a href="' + phref(i) + '"><b>' + (p.no || '<img src="img/L.webp" alt="" width="260" height="213">') + '</b><span>' + esc(p.n) + '</span><i>' + meta(p) + '</i></a></li>'; }).join('') + '</ul>' : '');
  }
  function staffList(l) {
    var ph = l.filter(function (s) { return s[4]; }), no = l.filter(function (s) { return !s[4]; });
    var info = function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span>' + (s[2] ? '<span>' + tel(s[2]) + '</span>' : '') + (s[3] ? '<span class="em">' + mail(s[3]) + '</span>' : '') + '</div>'; };
    return (ph.length ? '<ul class="staff">' + ph.map(function (s) { return '<li>' + pic('c/' + s[4], s[0], 400, 400) + info(s) + '</li>'; }).join('') + '</ul>' : '') + (no.length ? '<ul class="staff pl0">' + no.map(function (s) { return '<li>' + info(s) + '</li>'; }).join('') + '</ul>' : '');
  }

  /* ---------- one team ---------- */
  P.team = function () {
    var t = team(K.q('t')) || V.teams[0], i = V.teams.indexOf(t), nx = V.teams[(i + 1) % V.teams.length], hc = t.staff.filter(function (s) { return s[2]; })[0];
    document.title = t.full + ' | Virginia Legends';
    var news = V.log.filter(function (l) { return (t.id === '14u-prather' && l.team === '14U Prather') || (t.id === '12u-daniels' && l.team === 'Daniels'); });
    var head = function (vis) { return '<div class="framed tb"><div class="in"><h1>' + (vis ? '<small>' + t.age + '</small> ' : '<span class="vh">' + t.age + ' </span>') + 'Legends ' + t.name + '</h1>' + (t.note ? '<p>' + t.note + '</p>' : '') + (hc ? '<p class="call">' + hc[0] + ', ' + tel(hc[2]) + '</p>' : '') + '</div></div>'; };
    if (t.photo) app.innerHTML = '<section class="ph"><div class="teamphoto ' + t.fit + '">' + pic(t.photo, t.full + '. ' + t.cap, t.fit === 'wide' ? 1600 : 1400, t.fit === 'wide' ? 654 : 1000, '', true) + '</div><div class="w">' + head(true) + '<p class="small cap">' + t.cap + '</p></div></section>';
    else {
      // no team photo: the age is a giant sounding in the water off Virginia Beach
      app.innerHTML = '<section class="ph rd"><div class="chart strip"><div id="cs"></div><span class="bign" aria-hidden="true">' + t.age.replace('U', '') + '<i>U</i></span></div><div class="w">' + head(false) + '</div></section>';
      var st = $('.strip'), draw = function () { var w = st.clientWidth, h = st.clientHeight, big = w > 759, u = big ? .1 : .17, y = 6 + (i % 3) * 5; $('#cs').innerHTML = K.svg({ roads: 1, vb: [135 - w * u * (big ? .3 : .1), y - h * u / 2, w * u, h * u], label: 'Chart of the Virginia Beach shore' }); };
      draw(); redraw(draw);
    }
    var ros = t.roster ? roster(t.roster.concat(t.extra || [])) :
      t.young ? '<ul class="pr">' + t.young.map(function (y) { return '<li><div><b>' + y[0] + '</b><span>' + y[1] + '</span><i>' + (y[2] ? 'Class of ' + y[2] : '') + '</i></div></li>'; }).join('') + '</ul>' : '';
    var go = '<div class="row"><a class="btn" href="tryouts.html?age=' + t.age + '">Ask for a tryout</a><a class="btn alt" href="' + thref(nx) + '">Next team: ' + nx.age + ' ' + nx.name + '</a></div>', who = hc ? hc[0] : 'Eddie Jackson', num = hc ? hc[2] : V.phoneA;
    var nw = news.length ? '<div class="tnews">' + news.map(function (l) { return '<div><span class="mk">' + ({ 1: '1st', 2: '2nd', 3: '3rd' }[l.mark]) + '</span><div><h3>' + l.t + '</h3><p>' + l.b + ' <span class="dt">' + l.d + '.</span></p></div></div>'; }).join('') + '</div>' : '';
    if (ros) add('<section class="sec"><div class="w">' + nw + '<h2>Players</h2>' + ros + '<h2 class="gap">Coaches</h2>' + staffList(t.staff) +
      '<div class="ask"><h3>Want to play for this team?</h3><p>Our coaches set up private tryouts. Call ' + who + ' at ' + tel(num) + ', or send a note.</p>' + go + '</div></div></section>');
    else add('<section class="sec"><div class="w">' + nw + '<div class="two"><div><h2>Play for this team</h2><p class="lead">No need to wait for next summer. Our coaches set up private tryouts themselves.</p></div><div><ol class="steps"><li><b>Call ' + who + '</b><span>' + tel(num) + (hc ? '' : '. He will put you in touch with the ' + t.name + ' coaches.') + '</span></li><li><b>Say who she is</b><span>Her age, her graduation year and what she plays.</span></li><li><b>Set a day</b><span>Ask for a private tryout or the next open practice.</span></li></ol>' + go + '</div></div>' + (t.staff.length ? '<h2 class="gap">Coaches</h2>' + staffList(t.staff) : '') + '</div></section>');
  };

  /* ---------- players board ---------- */
  P.players = function () {
    var ids = Object.keys(V.players), pos = '', yr = '', POS = [['p', 'Pitchers'], ['c', 'Catchers'], ['diamond', 'Infield'], ['of', 'Outfield']];
    var nums = ids.map(function (i) { return V.players[i].no; }).filter(function (n, i, l) { return n && l.indexOf(n) === i; });
    plate({ t: 'Players', s: 'Our 16U and 18U players for this season. The numbers in the water are on their backs.', at: [330, 40], At: [430, 60], u: 1.7, U: 1.35, snd: true, nums: nums, label: 'Chart of the Atlantic off Virginia, with the players\' jersey numbers in the water' });
    var ex = V.teams.reduce(function (a, t) { return a.concat(t.extra || []); }, []);
    add('<section class="sec tight"><div class="w"><ul class="pos" id="pp"></ul><div class="bar"><p id="ct" role="status"></p><label><span class="vh">Class</span><select id="yy"><option value="">Every class</option>' + [2027, 2028, 2029, 2030].map(function (y) { return '<option value="' + y + '">Class of ' + y + '</option>'; }).join('') + '</select></label></div><div id="pg"></div><div class="ask"><h3>College coaches</h3><p>Heidi Freitager runs recruiting for the club. ' + tel('434-981-1775') + ', ' + mail('freitager@virginialegends.com') + '</p></div></div></section>');
    function has(s, k) { return s.split(', ').some(function (x) { return k === 'p' ? /^(P|RHP|LHP)$/.test(x) : k === 'c' ? x === 'C' : k === 'of' ? /^(OF|CF|LF|RF)$/.test(x) : /^(1B|2B|3B|SS|MIF)$/.test(x); }); }
    function draw() {
      $('#pp').innerHTML = POS.map(function (x) { return '<li><button data-k="' + x[0] + '" class="' + (pos === x[0] ? 'on' : '') + '" aria-pressed="' + (pos === x[0]) + '">' + sy(x[0]) + x[1] + '</button></li>'; }).join('');
      var l = ids.filter(function (i) { var p = V.players[i]; return (!pos || has(p.pos, pos)) && (!yr || String(p.c) === yr); }).sort(function (a, b) { return V.players[a].c - V.players[b].c; }).concat(ex.filter(function (e) { return (!pos || has(e[3], pos)) && (!yr || e[2] === yr); }));
      $('#ct').innerHTML = '<b>' + l.length + '</b>' + (l.length === 1 ? ' player' : ' players') + (pos || yr ? ' <button id="all">Show all</button>' : ''); $('#pg').innerHTML = l.length ? roster(l) : '<p class="lead none">No one in that class has listed that position yet.</p>';
    }
    $('#pp').onclick = function (e) { var b = e.target.closest('button'); if (b) { pos = pos === b.dataset.k ? '' : b.dataset.k; draw(); } };
    $('#ct').onclick = function (e) { if (e.target.id === 'all') { pos = yr = $('#yy').value = ''; draw(); } };
    $('#yy').onchange = function () { yr = this.value; draw(); }; draw();
  };

  /* ---------- one player ---------- */
  P.player = function () {
    var id = V.players[K.q('p')] ? K.q('p') : 'karlee-layne', p = V.players[id], ts = teamsOf(id), t = ts[0], r = t.roster, nx = r[(r.indexOf(id) + 1) % r.length], hc = t.staff[0], C = p.at && COLL[p.at], big = p.img && !p.sm;
    document.title = p.n + ' | Virginia Legends';
    var rows = [['Class', p.c], ['Number', p.no ? '#' + p.no : ''], ['Plays', p.pos], ['Team', ts.map(function (x) { return '<a href="' + thref(x) + '">' + x.full + '</a>'; }).join('<br>')]].filter(function (x) { return x[1]; });
    // sharp game photos run large. Small headshots stay small, with her number, or the college she picked, on the chart beside her.
    var num = '<span class="wn" aria-hidden="true">' + (p.no || '<img src="img/L.webp" alt="" width="260" height="213">') + '</span>';
    app.innerHTML = '<section class="pl' + (big ? '' : ' lo') + '"><div class="chart plbg"></div><div class="w"><div class="plp">' + (p.img ? pic('p/' + p.img + '.webp', p.n, 600, 600, '', true) : '') + (big ? '' : '<div class="slot">' + (C ? '' : num) + '</div>') + '</div><div class="framed"><div class="in"><h1>' + esc(p.n) + '</h1>' + (p.commit ? '<p class="com">' + sy('ball') + 'Committed to ' + p.commit + '</p>' : '') + '<dl>' + rows.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl></div></div></div></section>' +
      '<section class="sec after"><div class="w"><div class="ask"><h3>College coaches</h3><p>Reach ' + p.n.split(' ')[0] + ' through her coach. ' + hc[0] + ', ' + tel(hc[2]) + (hc[3] ? ', ' + mail(hc[3]) : '') + '.</p><div class="row"><a class="btn" href="' + phref(nx) + '">Next: ' + esc(V.players[nx].n) + '</a><a class="btn alt" href="players.html">All players</a></div></div></div></section>';
    var bg = $('.plbg');
    function draw() {
      var w = bg.clientWidth, h = bg.clientHeight, wide = w > 759, u = 1.5, vb = [150 - w * u / 2, -20 - h * u / 2, w * u, h * u], ov = '', rd = 0;
      if (C) {
        rd = p.at === 'vwu'; u = rd ? .16 : .8;
        var b = bg.getBoundingClientRect(), s = $('.slot').getBoundingClientRect(), sx = s.left - b.left + s.width / 2, sv = s.top - b.top + s.height / 2 - 14, q = 17 * u, f = 19 * u, nm = p.commit.split(' '), last = nm.pop();
        vb = [C.x - sx * u, C.y - sv * u, w * u, h * u];
        ov = '<g transform="translate(' + C.x + ' ' + C.y + ') scale(' + q / 10 + ')">' + K.BALL + '</g>' + [nm.join(' '), last].map(function (x, i) { return '<text class="lab wh" text-anchor="middle" x="' + C.x + '" y="' + (C.y + q + f * (1.05 + i * 1.02)) + '" font-size="' + f + '" stroke-width="' + 5 * u + '">' + x + '</text>'; }).join('');
      } else if (!big) { rd = 1; u = wide ? .12 : .17; vb = [135 - w * u * (wide ? .12 : .08), 10 - h * u / 2, w * u, h * u]; }
      bg.innerHTML = K.svg({ roads: rd, vb: vb, label: C ? 'Chart with a softball on ' + p.commit : 'Chart of the Virginia coast', over: ov });
    }
    draw(); redraw(draw);
  };

  /* ---------- alumnae ---------- */
  P.alumnae = function () {
    var Z = { 'Whole coast': [-1000, -930, 1640, 2230], 'Coast to coast': [-3620, -2300, 4560, 3700], Virginia: [-480, -330, 700, 440], 'Mid-Atlantic': [-60, -560, 560, 500], 'New England': [120, -860, 640, 560], 'West Virginia': [-520, -470, 560, 420], Carolinas: [-590, 20, 800, 500], 'Florida and Gulf': [-1010, 380, 900, 930] }, cur = 'Whole coast';
    app.innerHTML = '<section class="alum"><div class="chart big" id="big"></div><div class="atb"><div class="framed tb"><div class="in"><h1>Alumnae</h1><p>207 Legends, from the class of 1999 to the class of 2027. Tap a ball to see who has played there or is headed there. The numbers in the water are class years.</p></div></div></div></section>' +
      '<div class="zbar"><div class="w"><ul class="pick" id="zz" aria-label="Move the chart"></ul></div></div>' +
      '<section class="sec"><div class="w"><form class="find" role="search"><label for="ff">Find a Legend</label><input id="ff" type="search" autocomplete="off" placeholder="Name, college or class year"></form><p class="small" id="fc" role="status"></p><div id="idx"></div></div></section>';
    var box = $('#big'), api, vb;
    function fit(z) { // on a laptop the title plate sits on the left of the chart, so the view is centered in what is left
      var w = box.clientWidth, h = box.clientHeight, off = w > 999 ? 400 : 0, u = Math.max(z[2] / (w - off), z[3] / h); return [z[0] + z[2] / 2 - (off + (w - off) / 2) * u, z[1] + z[3] / 2 - h * u / 2, w * u, h * u];
    }
    function crowd(ks) { // several balls under one thumb: move in on them first
      var xs = ks.map(function (k) { return COLL[k].x; }), ys = ks.map(function (k) { return COLL[k].y; }), a = Math.min.apply(0, xs), b = Math.max.apply(0, xs), c = Math.min.apply(0, ys), d = Math.max.apply(0, ys), s = Math.max(180, (b - a) * 1.9, (d - c) * 1.9), v = fit([(a + b - s) / 2, (c + d - s) / 2, s, s]);
      if (v[2] > vb[2] * .72) return false; cur = ''; zz(); draw(v); return true;
    }
    function draw(v) { vb = v; var near = v[0] > -326 && v[1] > -186 && v[1] + v[3] < 186; /* close in on Hampton Roads: switch to the detailed chart */ box.innerHTML = K.svg({ roads: near, vb: v, label: 'Chart of every college on the alumnae list', snd: !near && (v[2] / box.clientWidth < 3.6 || cur === 'Whole coast') }); var svg = $('svg', box), big = box.clientWidth > 759; K.pins(svg, Math.min(big ? 13 : 11, Math.max(big ? 5.5 : 4.5, (big ? 8 : 6) * Math.sqrt(2230 / v[3]) * .87))); api = K.tapChart(box, svg, crowd); }
    function zoom(k) { cur = k; zz(); draw(fit(Z[k])); }
    function zz() { $('#zz').innerHTML = Object.keys(Z).map(function (k) { return '<li><button data-z="' + k + '" class="' + (k === cur ? 'on' : '') + '" aria-pressed="' + (k === cur) + '">' + k + '</button></li>'; }).join(''); }
    $('#zz').onclick = function (e) { var b = e.target.closest('button'); if (b) { zoom(b.dataset.z); if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'center' }); } };
    function idx() {
      var s = $('#ff').value.trim().toLowerCase(), l = ALUM.filter(function (a) { return !s || a[1].toLowerCase().indexOf(s) > -1 || String(a[0]).indexOf(s) > -1 || a[2].some(function (k) { return (COLL[k].n + ' ' + COLL[k].t).toLowerCase().indexOf(s) > -1; }); }), y = 0, h = '';
      l.forEach(function (a) { if (!s && a[0] === 2027) { if (!y) { y = 2027; h += '<div class="yrb"><h3>2027</h3><div class="nextup two7">' + V.commits.slice(0, 2).map(nu).join('') + '</div><ul>'; } return; } if (a[0] !== y) { h += (y ? '</ul></div>' : '') + '<div class="yrb"><h3>' + a[0] + '</h3><ul class="dots">'; y = a[0]; } h += '<li><button data-k="' + a[2].filter(function (k) { return COLL[k].x != null; })[0] + '"><b>' + esc(a[1]) + '</b><i></i><span>' + a[2].map(function (k) { return esc(COLL[k].n); }).join(', ') + '</span></button></li>'; });
      $('#idx').innerHTML = h ? h + '</ul></div>' : '<p>No one by that name on the list. Try a last name or a college.</p>'; $('#fc').textContent = s ? l.length + ' of 207' : '';
    }
    $('.find').onsubmit = function (e) { e.preventDefault(); }; $('#ff').oninput = idx;
    $('#idx').onclick = function (e) { var b = e.target.closest('button'), c = b && COLL[b.dataset.k]; if (!c) return; cur = ''; zz(); draw(fit([c.x - 190, c.y - 150, 380, 300])); api.open(b.dataset.k); box.scrollIntoView({ block: 'center' }); };
    zz(); draw(fit(Z[cur])); idx(); redraw(function () { draw(cur ? fit(Z[cur]) : vb); });
  };

  /* ---------- news ---------- */
  P.news = function () {
    plate({ t: 'News', s: 'Highlights from last summer, with the ones close to home on the chart.', roads: 1, at: [-76.33, 37.03], At: [-76.74, 37.04], u: .27, U: .17, label: 'Chart of Hampton Roads with last summer\'s finishes marked',
      places: [['1st', 'Williamsburg', -76.71, 37.27, 'b'], ['2nd', 'Virginia Beach', -76.02, 36.84, 'l'], ['golf', 'Suffolk', -76.5165, 36.8398, 'l', 'r']], water: [['Chesapeake Bay', -76.12, 37.13, -62], ['James River', -76.552, 37.028, 37]] });
    add('<section class="sec"><div class="w log">' + V.log.map(function (l) { return '<article' + (l.img ? '' : ' class="nt"') + '>' + (l.img ? '<div class="im">' + pic(l.img, l.team + ', ' + l.t, l.w, l.h) + '</div>' : '') + '<div><p class="dt">' + l.d + ', ' + l.team + '</p><h2>' + l.t + '</h2><p class="lead">' + l.b + '</p>' + (l.link ? '<p><a href="' + l.link + '">Sponsor or play next time</a></p>' : '') + '</div></article>'; }).join('') + '</div></section>');
  };

  /* ---------- about ---------- */
  P.about = function () {
    plate({ t: 'About the club', s: 'Fastpitch, year round, out of Hampton Roads.', roads: 1, at: [-76.27, 36.93], At: [-76.36, 36.925], u: .115, U: .075, places: [['star', 'Our facility, Norfolk', V.home[0], V.home[1], 'b', 'r']], label: 'Chart of Hampton Roads with the Legends facility marked',
      water: [['Chesapeake Bay', -76.17, 37.01, -8], ['Hampton Roads', -76.372, 36.957, -20, 'ov'], ['James River', -76.515, 37.03, 40, '', 1], ['Elizabeth River', -76.405, 36.878, 0, 'in', 1]] });
    add('<section class="sec"><div class="w two"><div><h2>Seen by as many college coaches as possible</h2></div><div><p class="lead">That is the goal. We give each player every opportunity to show her talent in front of college coaches and scouts, so she can go on to play in college.</p><p>We have paid for teams to travel to national tournaments for more than 30 years. Our teams have played in Virginia, North Carolina, South Carolina, New Jersey, New York, Pennsylvania, Ohio, Florida, Texas, Colorado, California and Oregon.</p><p>We are an EvoShield Prestige Club. Practice space is at the Legends facility, 2621 Arkansas Avenue in Norfolk.</p></div></div></section>' +
      '<section class="wide">' + pic('sixteen-u-line.webp', 'Four 16U Jackson players listening in the dugout', 1500, 1000) + '</section>' +
      '<section class="sec sea"><div class="w"><h2>Five things we ask for</h2><ol class="vals">' + V.values.map(function (v) { return '<li><b>' + v[0] + '</b><span>' + v[1] + '</span></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec"><div class="w"><h2>Who runs it</h2><div class="boss">' + pic('c/eddie.webp', 'Eddie Jackson', 450, 450) + '<ul class="calls">' + V.board.map(function (b) { return '<li><b>' + b[0] + '</b><span>' + b[1] + '</span><span>' + tel(b[2]) + '</span></li>'; }).join('') + '</ul></div>' +
      '<h2 class="gap">Coaches</h2><ul class="tl co">' + V.teams.filter(function (t) { return t.staff.length; }).map(function (t) { return '<li><a href="' + thref(t) + '"><b>' + t.age + '</b><span>' + t.name + '</span><i>' + t.staff.map(function (s) { return s[0]; }).join(', ') + '</i></a></li>'; }).join('') + '</ul>' +
      '<ul class="cg">' + V.teams.reduce(function (a, t) { return a.concat(t.staff.filter(function (s) { return s[4] && s[0] !== 'Eddie Jackson'; }).map(function (s) { return [s[0], t, s[4]]; })); }, []).map(function (c) { return '<li><a href="' + thref(c[1]) + '">' + pic('c/' + c[2], c[0], 400, 400) + '<b>' + c[0] + '</b><span>' + c[1].age + ' ' + c[1].name + '</span></a></li>'; }).join('') + '</ul></div></section>');
  };

  /* ---------- photos ---------- */
  P.photos = function () {
    app.innerHTML = '<section class="ph"><div class="lead1">' + pic('circle.webp', '14U Prather meeting in the circle', 1600, 1066, '', true) + '</div><div class="w"><div class="framed tb"><div class="in"><h1>Photos</h1><p>Tap any picture to see it full size.</p></div></div></div></section>';
    var G = V.photos, cats = ['All', '18U', '16U', '14U', 'Trophies'], cur = 'All', list = G, at = 0, cols = 0, last;
    add('<section class="sec tight"><div class="w"><ul class="pick five" id="gc"></ul><div class="gal" id="gal"></div></div></section>');
    function draw() { // real columns, each picture under the shorter one, so the top row is the first pictures in order
      cols = innerWidth > 759 ? 3 : 2; var hs = [], html = []; for (var c = 0; c < cols; c++) { hs.push(0); html.push(''); }
      list = G.filter(function (g) { return cur === 'All' || g.k.indexOf(cur) > -1; });
      list.forEach(function (g, i) { var c = hs.indexOf(Math.min.apply(0, hs)); hs[c] += g.h / g.w + .03; html[c] += '<button data-i="' + i + '" aria-label="Open photo: ' + esc(g.c) + '">' + pic(g.f.replace('g/', 't/'), g.c, g.w, g.h, '', i < 9) + '</button>'; });
      $('#gc').innerHTML = cats.map(function (c) { return '<li><button data-c="' + c + '" class="' + (c === cur ? 'on' : '') + '" aria-pressed="' + (c === cur) + '">' + c + '</button></li>'; }).join('');
      $('#gal').innerHTML = html.map(function (h) { return '<div>' + h + '</div>'; }).join('');
    }
    $('#gc').onclick = function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.c; draw(); } };
    var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Photo'); lb.innerHTML = '<button class="cl" aria-label="Close">' + sy('x') + '</button><img alt=""><p></p><button class="pv">Back</button><button class="nxt">Next</button>'; document.body.appendChild(lb);
    function show(i) { at = (i + list.length) % list.length; var g = list[at], m = $('img', lb); m.src = 'img/' + g.f; m.alt = g.c; m.width = g.w; m.height = g.h; $('p', lb).textContent = g.c; lb.classList.add('on'); document.documentElement.style.overflow = 'hidden'; }
    function hide() { lb.classList.remove('on'); document.documentElement.style.overflow = ''; if (last) last.focus({ preventScroll: true }); }
    $('#gal').onclick = function (e) { var b = e.target.closest('button'); if (b) { last = b; show(+b.dataset.i); $('.cl', lb).focus(); } };
    lb.onclick = function (e) { if (e.target === lb || e.target.closest('.cl')) hide(); else if (e.target.closest('.pv')) show(at - 1); else if (e.target.closest('.nxt')) show(at + 1); };
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') hide(); if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); }); draw(); redraw(function () { if (cols !== (innerWidth > 759 ? 3 : 2)) draw(); });
  };

  /* ---------- tryouts ---------- */
  P.tryouts = function () {
    plate({ t: 'Your Legend starts here', s: 'Missed summer tryouts? Our coaches set up private ones.', roads: 1, at: [-76.27, 36.935], At: [-76.6, 36.935], u: .235, U: .17, label: 'Chart of Hampton Roads with the three tryout schools marked',
      places: [['flag', 'Yorktown', -76.4686, 37.1652, 'l'], ['flag', 'Chesapeake', -76.238, 36.6904, 'l'], ['flag', 'Virginia Beach', -76.0602, 36.7452, 't'], ['star', 'Norfolk', V.home[0], V.home[1], 'r']], water: [['Chesapeake Bay', -76.12, 37.1, -62], ['James River', -76.552, 37.028, 37], ['Cape Henry', -75.945, 36.955, 0]] });
    var yg = ages.slice().reverse(), age = yg.indexOf(K.q('age')) > -1 ? K.q('age') : '14U';
    add('<section class="sec"><div class="w two"><div><h2>Which team would she play for?</h2><p class="lead">Pick an age and we will show you the coach to call.</p><ul class="pick five" id="ag"></ul></div><div id="who"></div></div></section>' +
      '<section class="sec sea"><div class="w two"><div><h2>Or leave your number</h2><p class="lead">A coach calls you back to set a day.</p></div><form class="fm" id="tf"><label>Where are you closest to<select name="area"><option>Hampton Roads</option><option>Charlottesville and Central Virginia</option><option>Somewhere else</option></select></label><label>Player\'s first name<input name="p" autocomplete="off" required></label><label>Graduation year<input name="g" inputmode="numeric" placeholder="2031" required></label><label>Positions<input name="pos" placeholder="Pitcher, first base"></label><label>Your name<input name="n" autocomplete="name" required></label><label>Phone or email<input name="c" required></label><button class="btn">Ask for a tryout</button></form></div></section>' +
      '<section class="sec"><div class="w two"><div><h2>Last summer\'s open tryouts</h2></div><div><p>The flags on the chart show where we held our 2026 to 2027 tryouts in July and August: Grafton High School in Yorktown, Great Bridge High School in Chesapeake and Kellam High School in Virginia Beach. The Dunkum/Roller 14U team held its tryouts at Fort Defiance High School in Augusta County.</p><p>Around Charlottesville, call Heidi Freitager at ' + tel('434-981-1775') + '.</p></div></div></section>');
    function card(name, who, num) { return '<div class="whoc"><h3>' + name + '</h3><p>' + who + '</p><a class="btn" href="tel:' + num.replace(/\D/g, '') + '">Call ' + num + '</a></div>'; }
    function draw() {
      $('#ag').innerHTML = yg.map(function (a) { return '<li><button data-a="' + a + '" class="' + (a === age ? 'on' : '') + '" aria-pressed="' + (a === age) + '">' + a + '</button></li>'; }).join('');
      $('#who').innerHTML = ofAge(age).map(function (t) { var c = t.staff.filter(function (s) { return s[2]; })[0] || ['Eddie Jackson', 'Club president', V.phoneA, '']; return card('<a href="' + thref(t) + '">' + t.full + '</a>', c[0] + ', ' + c[1].split(',')[0].toLowerCase(), c[2]); }).join('') + (age === '14U' ? card(V.dunkum.full, 'Coach Dunkum, ' + V.dunkum.where, V.dunkum.phone) : '');
    }
    $('#ag').onclick = function (e) { var x = e.target.closest('button'); if (x) { age = x.dataset.a; draw(); } }; draw();
    var f = $('#tf'); K.form(f, function () { note(f, 'Thank you. This is a sample site, so nothing was sent. On the live site this goes straight to the ' + age + ' coach.'); });
  };

  /* ---------- golf ---------- */
  P.golf = function () {
    plate({ t: 'Golf tournament', s: 'Eighteen of them so far. The money raised helps pay for our teams.', roads: 1, at: [-76.485, 36.885], At: [-76.67, 36.872], u: .13, U: .09, label: 'Chart of the Nansemond and James Rivers with Sleepy Hole Golf Course marked', places: [['golf', 'Sleepy Hole, Suffolk', -76.5165, 36.8398, 'b']], water: [['James River', -76.505, 36.985, 48], ['Hampton Roads', -76.372, 36.957, -20, 'ov']] });
    add('<section class="sec"><div class="w two"><div><h2>Pick how you want to help</h2><p class="lead">Our 18th annual tournament was June 19, 2026 at Sleepy Hole Golf Course in Suffolk. Four player scramble, morning and afternoon flights, prizes for the top three in each.</p><p>Prices here are from 2026. Ask Eddie about the 2027 date.</p><p>Call Eddie Jackson at ' + tel('757-328-6347') + ' or Keith Biando at ' + tel('757-615-5703') + '.</p></div><form class="gf" id="gf"><fieldset><legend>Tap what you want</legend>' + V.golf.packs.map(function (p, i) { return '<label><input type="checkbox" value="' + i + '"><span class="bx"></span><span><b>' + p[0] + '</b><span>' + p[2] + '</span></span><i>$' + p[1].toLocaleString('en-US') + '</i></label>'; }).join('') + '</fieldset><p class="tot" role="status">Total <b id="tot">$0</b></p><label class="ln">Your name or business<input required autocomplete="organization"></label><label class="ln">Phone or email<input required></label><button class="btn">Send to the club</button></form></div></section>');
    var f = $('#gf'); f.onchange = function () { var n = 0; $$('input:checked', f).forEach(function (c) { n += V.golf.packs[c.value][1]; }); $('#tot').textContent = '$' + n.toLocaleString('en-US'); };
    K.form(f, function () { note(f, 'Thank you. This is a sample site, so nothing was sent and nothing was charged.'); });
  };

  /* ---------- contact ---------- */
  P.contact = function () {
    plate({ t: 'Contact', s: 'Call the person who can answer.', roads: 1, at: [-76.1, 36.96], At: [-76.2, 36.98], u: .12, U: .085, places: [['light', 'Cape Henry', -76.0077, 36.9255, 't']], label: 'Chart of the mouth of the Chesapeake Bay, with the lighthouse at Cape Henry', water: [['Chesapeake Bay', -76.17, 37.02, -12], ['Virginia Beach', -76.05, 36.848, 0, 'in', 1]] });
    var L = [['Eddie Jackson', 'Club president. Ask him about golf and sponsoring too.', '757-328-6347', ''], ['Heidi Freitager', 'Player development and recruiting, and every age group around Charlottesville.', '434-981-1775', V.email], ['Keith Biando', 'Vice president. He helps run the golf tournament.', '757-615-5703', ''], ['Kathy Cannon', 'Treasurer.', '757-621-0105', '']];
    add('<section class="sec"><div class="w two"><div>' + pic('eddie-dugout.webp', 'Eddie Jackson keeping score in the 16U dugout', 1500, 1000, 'bd') + '<h2>Who to call</h2><ul class="calls">' + L.map(function (l) { return '<li><b>' + l[0] + '</b><span>' + l[1] + '</span><span>' + tel(l[2]) + (l[3] ? '<br>' + mail(l[3]) : '') + '</span></li>'; }).join('') + '</ul><p>Looking for a head coach? Most of their numbers are on the <a href="teams.html">team pages</a>.</p><p>Team gear is at team.shop. Our store code is 22RAU656.</p></div><form class="fm bx" id="cf"><h3>Send a note</h3><label>Your name<input required autocomplete="name"></label><label>Phone or email<input required></label><label>What do you need?<textarea rows="4" required></textarea></label><button class="btn">Send</button></form></div></section>');
    var f = $('#cf'); K.form(f, function () { note(f, 'Thank you. This is a sample site, so nothing was sent.'); });
  };

  K.head(); if (P[K.page]) P[K.page](); K.foot();
})();

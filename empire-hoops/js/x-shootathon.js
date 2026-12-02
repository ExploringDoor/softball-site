/* Empire Basketball sample: 5th Annual Shoot-a-Thon live board.
   Every team total, shooter and dollar on this page is SAMPLE. Pledges and the free throw tracker
   save only on this device (localStorage 'eh_sat_pl' and 'eh_sat'). No payment fields anywhere. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  if (!X || !D) return;

  var GOAL = 100000, STEP = 5000, JERSEYS = GOAL / STEP, TEAM_MAX = 10000, PER_TEAM = 6;
  var KEY_FT = 'eh_sat', KEY_PL = 'eh_sat_pl';
  var PER = [1, 2, 5, 10], FLAT = [25, 50, 100, 250, 500];

  /* SAMPLE totals. Team names follow the club's style (grade + head coach), numbers are made up. */
  var GROUPS = [
    { k: 'young', name: '2nd to 5th grade', chip: '2nd to 5th', teams: [['3rd Grade Anderson', 3240], ['4th Grade Boyd', 6480], ['4th Grade Anderson', 2915], ['5th Grade Pursoo', 8310], ['5th Grade Serrano', 5605]] },
    { k: 'middle', name: '6th to 8th grade', chip: '6th to 8th', teams: [['6th Grade Greene', 7120], ['6th Grade Rego Black', 4385], ['7th Grade Rich', 5870], ['7th Grade Greene', 2560], ['8th Grade Altenord', 6045], ['8th Grade Tous', 4910], ['8th Grade Raiti', 3310]] },
    { k: 'hs', name: 'High school', chip: 'High school', teams: [['9th Grade Serrano', 4150], ['9th Grade Arthur', 2780], ['10th Grade Tous', 6690], ['16U Klein', 2580], ['16U Serrano', 7840]] }
  ];
  var TEAMS = [], SHOOTERS = [];
  GROUPS.forEach(function (g) {
    g.list = g.teams.map(function (t) { var o = { name: t[0], base: t[1], g: g, shooters: [] }; TEAMS.push(o); return o; });
  });
  TEAMS.forEach(function (t, i) {
    for (var k = 0; k < PER_TEAM; k++) {
      var n = i * PER_TEAM + k + 1;
      var s = { n: n, team: t, base: Math.max(60, Math.round(t.base / 7 / 5) * 5 + ((n * 37) % 11 - 5) * 20) };
      t.shooters.push(s); SHOOTERS.push(s);
    }
  });

  var PL = [], FT = null;

  function H() { return window.EYA_H; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function teamBy(name) { for (var i = 0; i < TEAMS.length; i++) if (TEAMS[i].name === name) return TEAMS[i]; return null; }
  function shooterBy(n) { return SHOOTERS[n - 1] || null; }
  function sum(list) { return list.reduce(function (a, p) { return a + p.add; }, 0); }
  function teamTotal(t) { return t.base + sum(PL.filter(function (p) { return p.team === t.name; })); }
  function shooterTotal(s) { return s.base + sum(PL.filter(function (p) { return p.shooter === s.n; })); }
  function programTotal() { return TEAMS.reduce(function (a, t) { return a + teamTotal(t); }, 0); }
  function valid(p) { return p && typeof p.add === 'number' && isFinite(p.add) && p.add > 0 && p.add <= 100000 && teamBy(p.team) && shooterBy(p.shooter) && shooterBy(p.shooter).team.name === p.team; }

  var JSVG = '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M10 2h5q5 9 10 0h5q1 10 8 14v30H2V16q7-4 8-14z"/><text x="20" y="38" text-anchor="middle">';
  function chipRow(attr, list, on, label) {
    return '<div class="chips chips--dark" ' + attr + ' role="group" aria-label="' + label + '">' + list.map(function (c) { return '<button class="chip" type="button" data-v="' + esc(c[0]) + '" aria-pressed="' + (String(c[0]) === String(on)) + '">' + c[1] + '</button>'; }).join('') + '</div>';
  }
  function press(group, b) { group.querySelectorAll('[aria-pressed]').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); }
  function teamOptions(sel) {
    return GROUPS.map(function (g) { return '<optgroup label="' + g.name + '">' + g.list.map(function (t) { return '<option' + (t.name === sel ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') + '</optgroup>'; }).join('');
  }
  function prizeKey(p) {
    var m = p[0].match(/^\$([\d,]+)\+/);
    if (m) return '$' + (+m[1].replace(/,/g, '') / 1000) + 'K+';
    if (/individual/i.test(p[0])) return 'Top shooter';
    if (/each age/i.test(p[0])) return 'Each age';
    if (/overall/i.test(p[0])) return 'No. 1 team';
    return '';
  }

  /* ================= page ================= */
  X.pages.shootathon = function () {
    var h = H(), F = D.foundation, ticks = '', scale = '';
    for (var j = 1; j < JERSEYS; j++) ticks += '<span class="sat-bar__t" style="left:' + (j / JERSEYS * 100) + '%"></span>';
    [0, 25, 50, 75, 100].forEach(function (p) { scale += '<span style="left:' + p + '%">' + (p ? '$' + p + 'K' : '$0') + '</span>'; });
    var indiv = F.prizes.filter(function (p) { return /individual/i.test(p[0]); })[0];

    return h.top('5th Annual Shoot-a-Thon', 'The live <em>board</em>', 'Spring 2027 at Empire Gym. The date is not set yet. Teams, shooters and families raise money for the Empire Athletics Foundation in memory of Coach Brandon Wilson.') +
      '<div class="sat-note" role="note"><div class="wrap sat-note__in"><span class="sat-pill">Sample</span><p><b>Sample board with sample numbers.</b> The real board updates live from donations.</p></div></div>' +
      '<nav class="wrap sat-jump" aria-label="On this page"><a href="#goal">Program bar</a><a href="#teams">Team race</a><a href="#back">Back a shooter</a><a href="#line">Free throw tracker</a><a href="#prizes">Prizes</a></nav>' +

      /* (a) goal bar + jerseys */
      '<section class="sec sat-sec" id="goal"><div class="wrap"><div class="head head--split"><div>' + h.kicker('The whole program') + '<h2 class="h2">Unlock the <em>jerseys</em></h2></div><p class="lede">In 2026 the progress bar unlocked 20+ signed NBA and WNBA jerseys. On this sample board, every $5,000 the program raises unlocks the next one.</p></div>' +
      '<div class="sat-goal__nums"><div><b id="satRaised">$0</b><span>Raised so far (sample)</span></div><div><b>' + money(GOAL) + '</b><span>Sample goal</span></div><div><b id="satJn">0 of ' + JERSEYS + '</b><span>Signed jerseys unlocked</span></div></div>' +
      '<div class="sat-bar" id="satBar" role="progressbar" aria-label="Program total, sample" aria-valuemin="0" aria-valuemax="' + GOAL + '"><i class="sat-bar__fill" id="satFill"></i><i class="sat-bar__add" id="satAdd"></i>' + ticks + '</div>' +
      '<div class="sat-scale" aria-hidden="true">' + scale + '</div><p class="sat-next" id="satNext"></p>' +
      '<ol class="sat-js" id="satJs" aria-label="Signed jerseys"></ol></div></section>' +

      /* (b) team leaderboard */
      '<section class="sec sec--floor sat-sec" id="teams"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Team leaderboard') + '<h2 class="h2">The team <em>race</em></h2></div><p class="lede">Teams are named for their head coach. Each bar has two marks: $6,000 unlocks hoodies, $8,000 unlocks custom team sneakers. Sample totals.</p></div>' +
      '<div class="sat-filter">' + chipRow('data-sat="age"', [['all', 'All ages']].concat(GROUPS.map(function (g) { return [g.k, g.chip]; })), 'all', 'Age group') + '</div>' +
      '<p class="sat-legend">Badges: <b>Hoodies</b> at $6,000. <b>Sneakers</b> at $8,000. <b>Pizza party</b> for the top team in each age group. <b>Media day</b> for the top team overall.</p>' +
      '<div class="sat-board" id="satBoard"></div>' +
      '<div class="sat-top"><h3>Top <em>shooters</em></h3><ol id="satTop"></ol>' + (indiv ? '<p class="sat-fine">' + esc(indiv[0]) + ': ' + esc(indiv[1].charAt(0).toLowerCase() + indiv[1].slice(1)) + ' (2025 prize). Shooter names are sample.</p>' : '') + '</div></div></section>' +

      /* (c) back a shooter */
      '<section class="sec sat-sec" id="back"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Back a shooter') + '<h2 class="h2">Pick a shooter. <em>Back them.</em></h2></div><p class="lede">Pledge for every free throw they make, or give a flat amount, and watch what it does to the bar.</p></div>' +
      '<div class="sat-pl"><div class="sat-pl__steps">' +
      '<div class="fld"><label for="satTeam">1. Team</label><select id="satTeam"><option value="">Choose a team</option>' + teamOptions('') + '</select></div>' +
      '<div class="sat-step"><span class="sat-step__l" id="satShL">2. Shooter</span><div class="sat-sh" id="satSh" role="group" aria-labelledby="satShL"><p class="sat-wait">Pick a team first.</p></div></div>' +
      '<div class="sat-step"><span class="sat-step__l">3. How to give</span>' + chipRow('data-sat="mode"', [['per', 'Per make'], ['flat', 'Flat gift']], 'per', 'How to give') + '</div>' +
      '<div class="sat-step"><span class="sat-step__l" id="satAmtL">4. Amount for each make</span><div id="satAmt"></div></div>' +
      '<div class="sat-step" id="satMkBox"><span class="sat-step__l">5. Makes you expect</span><div class="calc__n sat-n"><button class="step" type="button" data-mk="-5" aria-label="Five fewer makes">-</button><output id="satMk" aria-live="polite">25</output><button class="step" type="button" data-mk="5" aria-label="Five more makes">+</button></div></div>' +
      '</div>' +
      '<div class="sat-pl__out"><span class="sat-pill">Sample pledge</span><div class="sat-adds" aria-live="polite"><b id="satAddN">$0</b><span id="satAddL"></span></div>' +
      '<div class="sat-bar sat-bar--mini" aria-hidden="true"><i class="sat-bar__fill" id="satFill2"></i><i class="sat-bar__add" id="satAdd2"></i></div>' +
      '<ul class="sat-eff" id="satEff"></ul>' +
      '<button class="btn sat-save" type="button" id="satSave" disabled>Save sample pledge</button>' +
      '<p class="sat-fine">Sample only. No money moves and no card is asked for. Pledges save on this phone and add to this board.</p><div id="satMine"></div></div>' +
      '</div></div></section>' +

      /* (d) free throw tracker */
      '<section class="sec sec--floor sat-sec" id="line"><div class="wrap"><div class="sat-ft">' +
      '<div class="sat-ft__side">' + h.kicker('Game day') + '<h2 class="h2">Free throw <em>tracker</em></h2><p class="lede">For the parent or coach with the clipboard. Tap Make or Miss for every shot, in rounds of 10. It saves on this phone, so a refresh will not lose the count.</p>' +
      '<div class="sat-ft__who"><div class="fld"><label for="ftTeam">Team</label><select id="ftTeam">' + teamOptions('') + '</select></div><div class="fld"><label for="ftSh">Shooter</label><select id="ftSh"></select></div></div></div>' +
      '<div class="sat-ft__board"><div class="sat-ft__at"><span class="sat-pill">At the line</span><b id="ftWho"></b><span id="ftTm"></span></div>' +
      '<div class="sat-ft__nums" aria-live="polite"><div><b id="ftM">0</b><span>Makes</span></div><div><b id="ftX">0</b><span>Misses</span></div><div><b id="ftP">0%</b><span>Made</span></div></div>' +
      '<p class="sat-ft__rd" id="ftRd"></p><ol class="sat-ft__dots" id="ftDots" role="img"></ol>' +
      '<div class="sat-ft__btns"><button type="button" class="sat-ft__b sat-ft__b--make" data-ft="make">Make</button><button type="button" class="sat-ft__b sat-ft__b--miss" data-ft="miss">Miss</button></div>' +
      '<div class="sat-ft__tools"><button type="button" class="btn btn--line btn--sm" data-ft="undo">Undo last shot</button><button type="button" class="btn btn--line btn--sm" data-ft="clear">Clear this shooter</button></div>' +
      '<p class="sat-fine" id="ftPl"></p></div>' +
      '<div class="sat-ft__hist"><h3>Rounds</h3><ol class="sat-ft__rounds" id="ftRounds"></ol></div>' +
      '</div></div></section>' +

      /* (e) prize ladder */
      '<section class="sec bone sat-sec" id="prizes"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Team prize ladder') + '<h2 class="h2">What teams <em>play for</em></h2></div><p class="lede">This is the 2025 prize list. Prizes for 2027 are not announced yet.</p></div>' +
      '<ol class="sat-ladder">' + F.prizes.map(function (p) { var k = prizeKey(p); return '<li class="sat-rung"><span class="sat-rung__k' + (k.charAt(0) === '$' ? ' sat-rung__k--n' : '') + '">' + k + '</span><div><b>' + esc(p[1]) + '</b><span>' + esc(p[0]) + '</span></div></li>'; }).join('') +
      '<li class="sat-rung"><span class="sat-rung__k">Program</span><div><b>Signed NBA and WNBA jerseys</b><span>Unlocked as the whole program climbs the bar. 20+ in 2026.</span></div></li></ol></div></section>' +

      /* (f) honor */
      '<section class="sec sat-honor"><div class="wrap gym"><div class="gym__pic">' + '<img src="img/ig/141.webp" alt="Coach Brandon Wilson\'s number 25 Empire jersey in a frame" loading="lazy" decoding="async">' + '</div><div>' + h.kicker('Why we shoot') + '<h2 class="h2">For <em>Coach Bizo</em></h2>' +
      '<p class="lede sat-honor__l">Coach Brandon Wilson was head coach of the boys 17U team. He passed away in January 2022. The Shoot-a-Thon started in April 2023 in his memory.</p>' +
      '<ul class="facts sat-facts"><li><b>$80K+</b><span>Raised at the first Shoot-a-Thon in 2023.</span></li><li><b>Families</b><span>The Empire Athletics Foundation funds scholarships and helps families who need it.</span></li><li><b>10%</b><span>Fundraising let Empire cut seasonal player fees by 10%.</span></li></ul>' +
      '<div class="row"><a class="btn" href="foundation.html">The Foundation ' + h.arrow() + '</a><a class="btn btn--line" href="' + D.links.foundation + '" target="_blank" rel="noopener">Give to the Foundation</a></div></div></div></section>' +
      '<section class="sec sec--floor sec--tight"><div class="wrap"><div class="head">' + h.kicker('Thank you') + '<h2 class="h2">2026 <em>sponsors</em></h2></div><div class="schools">' + F.sponsors26.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div></section>' +
      h.band('Want to sponsor the 5th Annual?', 'Contact the office', 'contact.html');
  };

  /* ================= live board ================= */
  function wire() {
    PL = load(KEY_PL, []); if (!Array.isArray(PL)) PL = []; PL = PL.filter(valid);
    var st = { age: 'all', team: '', shooter: 0, mode: 'per', amt: 0, makes: 25, msg: '', saved: 0 };

    function pending() {
      if (!st.team || !st.shooter || !st.amt) return null;
      return { team: st.team, shooter: st.shooter, add: st.mode === 'per' ? st.amt * st.makes : st.amt };
    }
    function setBar(fillId, addId, tot, add) {
      var fw = Math.min(tot / GOAL, 1) * 100, aw = Math.min(add, Math.max(GOAL - tot, 0)) / GOAL * 100;
      $(fillId).style.width = fw + '%'; $(addId).style.left = fw + '%'; $(addId).style.width = aw + '%';
    }

    function drawGoal(p) {
      var tot = programTotal(), add = p ? p.add : 0, got = Math.min(JERSEYS, Math.floor(tot / STEP)), html = '';
      $('satRaised').textContent = money(tot);
      $('satJn').textContent = got + ' of ' + JERSEYS;
      setBar('satFill', 'satAdd', tot, add); setBar('satFill2', 'satAdd2', tot, add);
      $('satBar').setAttribute('aria-valuenow', Math.round(Math.min(tot, GOAL)));
      $('satBar').setAttribute('aria-valuetext', money(tot) + ' of ' + money(GOAL));
      $('satNext').innerHTML = got >= JERSEYS ? '<b>All ' + JERSEYS + ' signed jerseys are unlocked.</b> Goal reached.' : 'Next up: <b>Signed jersey ' + (got + 1) + '</b> at ' + money((got + 1) * STEP) + '. ' + money((got + 1) * STEP - tot) + ' to go.';
      var nextJ = Math.floor((tot + add) / STEP) + 1;
      for (var j = 1; j <= JERSEYS; j++) {
        var thr = j * STEP, s = tot >= thr ? 'on' : tot + add >= thr ? 'add' : j === nextJ ? 'next' : 'off';
        html += '<li class="sat-j sat-j--' + s + '">' + JSVG + j + '</text></svg><b>Signed jersey ' + j + '</b><span>' + money(thr) + '</span><em>' + { on: 'Unlocked', add: 'Your pledge', next: 'Next up', off: 'Locked' }[s] + '</em></li>';
      }
      $('satJs').innerHTML = html;
    }

    function drawBoard(p) {
      var all = TEAMS.map(function (t) { return { t: t, tot: teamTotal(t) }; }), top = all.slice().sort(function (a, b) { return b.tot - a.tot; })[0];
      $('satBoard').innerHTML = GROUPS.filter(function (g) { return st.age === 'all' || st.age === g.k; }).map(function (g) {
        var rows = all.filter(function (r) { return r.t.g === g; }).sort(function (a, b) { return b.tot - a.tot; });
        return '<div class="sat-grp"><h3 class="sat-grp__h">' + g.name + '</h3><ol class="sat-teams">' + rows.map(function (r, i) {
          var add = p && p.team === r.t.name ? p.add : 0, w = Math.min(r.tot / TEAM_MAX, 1) * 100, aw = Math.min(add, Math.max(TEAM_MAX - r.tot, 0)) / TEAM_MAX * 100, b = '';
          if (r.tot >= 8000) b += '<span class="sat-badge">Sneakers</span>';
          if (r.tot >= 6000) b += '<span class="sat-badge">Hoodies</span>';
          if (i === 0) b += '<span class="sat-badge sat-badge--alt">Pizza party</span>';
          if (r === top) b += '<span class="sat-badge sat-badge--alt">Media day</span>';
          if (add && r.tot < 6000 && r.tot + add >= 6000) b += '<span class="sat-badge sat-badge--pend">Hoodies with your pledge</span>';
          if (add && r.tot < 8000 && r.tot + add >= 8000) b += '<span class="sat-badge sat-badge--pend">Sneakers with your pledge</span>';
          return '<li class="sat-team' + (add ? ' is-pend' : '') + '"><span class="sat-team__rk">' + (i + 1) + '</span><div><div class="sat-team__top"><b>' + esc(r.t.name) + '</b><strong>' + money(r.tot + add) + '</strong></div>' +
            '<span class="sat-team__bar" aria-hidden="true"><i style="width:' + w + '%"></i>' + (aw ? '<i class="add" style="left:' + w + '%;width:' + aw + '%"></i>' : '') + '<u style="left:60%"></u><u style="left:80%"></u></span>' +
            (b ? '<span class="sat-badges">' + b + '</span>' : '') + '</div></li>';
        }).join('') + '</ol></div>';
      }).join('');
      $('satTop').innerHTML = SHOOTERS.map(function (s) { return { s: s, tot: shooterTotal(s) }; }).sort(function (a, b) { return b.tot - a.tot || a.s.n - b.s.n; }).slice(0, 5).map(function (r) {
        return '<li><div><b>Shooter ' + r.s.n + '</b><span>' + esc(r.s.team.name) + '</span></div><strong>' + money(r.tot) + '</strong></li>';
      }).join('');
    }

    function renderShooters() {
      var t = teamBy(st.team), box = $('satSh');
      box.innerHTML = t ? t.shooters.map(function (s) { return '<button class="chip sat-shc" type="button" data-v="' + s.n + '" aria-pressed="' + (s.n === st.shooter) + '"><b>Shooter ' + s.n + '</b><small>' + money(shooterTotal(s)) + ' raised</small></button>'; }).join('') : '<p class="sat-wait">Pick a team first.</p>';
    }
    function renderAmts() {
      var list = st.mode === 'per' ? PER : FLAT;
      $('satAmtL').textContent = st.mode === 'per' ? '4. Amount for each make' : '4. Gift amount';
      $('satAmt').innerHTML = chipRow('data-sat="amt"', list.map(function (a) { return [a, '$' + a]; }), st.amt, 'Amount');
      $('satMkBox').hidden = st.mode !== 'per';
    }

    function drawPledge(p) {
      var s = shooterBy(st.shooter), t = teamBy(st.team), lines = [], tot = programTotal();
      $('satAddN').textContent = money(p ? p.add : st.msg ? st.saved : 0);
      $('satAddL').textContent = p ? (st.mode === 'per' ? money(st.amt) + ' a make for Shooter ' + s.n + ', if they make ' + st.makes + '.' : 'A flat gift for Shooter ' + s.n + '.') + ' Adds to the bar.'
        : st.msg ? st.msg : !t ? 'Pick a team, a shooter and an amount.' : !s ? 'Now pick a shooter.' : 'Now pick an amount.';
      if (p) {
        var tt = teamTotal(t), stt = shooterTotal(s), before = Math.floor(tot / STEP), after = Math.floor((tot + p.add) / STEP);
        lines.push('Program: ' + money(tot) + ' &rarr; <b>' + money(tot + p.add) + '</b>');
        lines.push(esc(t.name) + ': ' + money(tt) + ' &rarr; <b>' + money(tt + p.add) + '</b>');
        lines.push('Shooter ' + s.n + ': ' + money(stt) + ' &rarr; <b>' + money(stt + p.add) + '</b>');
        for (var j = before + 1; j <= Math.min(after, JERSEYS); j++) lines.push('<b>Unlocks Signed jersey ' + j + '</b> for the whole program');
        if (tt < 6000 && tt + p.add >= 6000) lines.push('<b>Puts ' + esc(t.name) + ' past $6,000:</b> hoodies');
        if (tt < 8000 && tt + p.add >= 8000) lines.push('<b>Puts ' + esc(t.name) + ' past $8,000:</b> custom sneakers');
      }
      $('satEff').innerHTML = lines.map(function (l) { return '<li>' + l + '</li>'; }).join('');
      $('satSave').disabled = !p;
      $('satMk').textContent = st.makes;
      $('satMine').innerHTML = PL.length ? '<div class="sat-mine"><p><b>Your sample pledges: ' + PL.length + ', ' + money(sum(PL)) + '</b></p><ul>' + PL.slice(-3).reverse().map(function (x) { return '<li>Shooter ' + x.shooter + ', ' + esc(x.team) + ': ' + (x.mode === 'per' ? money(x.amt) + ' a make, ' + x.makes + ' makes' : 'flat gift') + ', ' + money(x.add) + '</li>'; }).join('') + '</ul><button class="btn btn--line btn--sm sat-btn" type="button" id="satClear">Clear my sample pledges</button></div>' : '';
    }

    function draw() { var p = pending(); drawGoal(p); drawBoard(p); drawPledge(p); drawFT(); }

    /* ---- pledge events ---- */
    $('satTeam').addEventListener('change', function (e) { st.team = e.target.value; st.shooter = 0; st.msg = ''; renderShooters(); draw(); });
    $('satSh').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; st.shooter = +b.getAttribute('data-v'); st.msg = ''; press($('satSh'), b); draw(); });
    document.querySelector('[data-sat="mode"]').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; press(e.currentTarget, b); st.mode = b.getAttribute('data-v'); st.amt = 0; renderAmts(); draw(); });
    $('satAmt').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; press($('satAmt'), b); st.amt = +b.getAttribute('data-v'); st.msg = ''; draw(); });
    document.querySelector('.sat-n').addEventListener('click', function (e) { var b = e.target.closest('[data-mk]'); if (!b) return; st.makes = Math.max(5, Math.min(100, st.makes + +b.getAttribute('data-mk'))); draw(); });
    $('satSave').addEventListener('click', function () {
      var p = pending(); if (!p) return;
      PL.push({ team: p.team, shooter: p.shooter, mode: st.mode, amt: st.amt, makes: st.mode === 'per' ? st.makes : 0, add: p.add, at: new Date().toISOString() });
      save(KEY_PL, PL); st.amt = 0; st.saved = p.add; st.msg = 'Saved. Your sample pledge is on the board now.';
      renderAmts(); renderShooters(); draw();
    });
    $('satMine').addEventListener('click', function (e) { if (!e.target.closest('#satClear')) return; PL = []; drop(KEY_PL); st.saved = 0; st.msg = 'Your sample pledges are cleared.'; renderShooters(); draw(); });
    document.querySelector('[data-sat="age"]').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; press(e.currentTarget, b); st.age = b.getAttribute('data-v'); drawBoard(pending()); });

    /* ---- free throw tracker ---- */
    FT = load(KEY_FT, null);
    if (!FT || typeof FT !== 'object' || !FT.log || typeof FT.log !== 'object' || !shooterBy(+FT.cur)) FT = { cur: 1, log: {} };
    FT.cur = +FT.cur;
    function ftShooterOpts() {
      var s = shooterBy(FT.cur);
      $('ftTeam').value = s.team.name;
      $('ftSh').innerHTML = s.team.shooters.map(function (x) { return '<option value="' + x.n + '"' + (x.n === s.n ? ' selected' : '') + '>Shooter ' + x.n + '</option>'; }).join('');
    }
    function ftLog() { var l = FT.log[FT.cur]; return Array.isArray(l) ? l.filter(function (v) { return v === 0 || v === 1; }) : []; }
    function drawFT() {
      var s = shooterBy(FT.cur), log = ftLog(), len = log.length, m = log.filter(function (v) { return v === 1; }).length;
      var full = len > 0 && len % 10 === 0, r = full ? len / 10 - 1 : Math.floor(len / 10), cur = log.slice(r * 10, r * 10 + 10), cm = cur.filter(function (v) { return v === 1; }).length, dots = '';
      $('ftWho').textContent = 'Shooter ' + s.n; $('ftTm').textContent = s.team.name;
      $('ftM').textContent = m; $('ftX').textContent = len - m; $('ftP').textContent = (len ? Math.round(m / len * 100) : 0) + '%';
      $('ftRd').textContent = full ? 'Round ' + (r + 1) + ' done: ' + cm + ' of 10. Next shot starts round ' + (r + 2) + '.' : 'Round ' + (r + 1) + ', shot ' + (cur.length + 1) + ' of 10';
      for (var i = 0; i < 10; i++) {
        var c = i < cur.length ? (cur[i] ? 'm' : 'x') : (!full && i === cur.length ? 'nx' : '');
        dots += '<li class="' + c + '">' + (c === 'x' ? 'X' : i + 1) + '</li>';
      }
      $('ftDots').innerHTML = dots;
      $('ftDots').setAttribute('aria-label', 'This round: ' + cm + ' made, ' + (cur.length - cm) + ' missed');
      var rounds = [];
      for (var k = 0; k * 10 < len; k++) { var seg = log.slice(k * 10, k * 10 + 10), sm = seg.filter(function (v) { return v === 1; }).length; rounds.push('<li><span>Round ' + (k + 1) + (seg.length < 10 ? ', so far' : '') + '</span><b>' + sm + ' of ' + seg.length + '</b></li>'); }
      $('ftRounds').innerHTML = rounds.length ? rounds.reverse().join('') : '<li class="sat-wait">No shots yet for Shooter ' + s.n + '.</li>';
      var per = PL.filter(function (p) { return p.shooter === s.n && p.mode === 'per'; }).reduce(function (a, p) { return a + p.amt; }, 0);
      $('ftPl').innerHTML = per ? 'Your sample pledges on Shooter ' + s.n + ': <b>' + money(per) + ' a make</b>. That is <b>' + money(per * m) + '</b> so far.' : 'Back this shooter above and the tracker shows what every make is worth.';
    }
    $('ftTeam').addEventListener('change', function (e) { var t = teamBy(e.target.value); if (!t) return; FT.cur = t.shooters[0].n; save(KEY_FT, FT); ftShooterOpts(); drawFT(); });
    $('ftSh').addEventListener('change', function (e) { FT.cur = +e.target.value; save(KEY_FT, FT); drawFT(); });
    var armT = null;
    document.querySelector('.sat-ft__board').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ft]'); if (!b) return;
      var a = b.getAttribute('data-ft'), log = ftLog().slice();
      if (a === 'make' || a === 'miss') { if (log.length >= 500) return; log.push(a === 'make' ? 1 : 0); }
      else if (a === 'undo') log.pop();
      else if (a === 'clear') {
        if (!b.hasAttribute('data-arm')) { b.setAttribute('data-arm', ''); b.textContent = 'Tap again to clear'; clearTimeout(armT); armT = setTimeout(function () { b.removeAttribute('data-arm'); b.textContent = 'Clear this shooter'; }, 3000); return; }
        clearTimeout(armT); b.removeAttribute('data-arm'); b.textContent = 'Clear this shooter'; log = [];
      }
      if (log.length) FT.log[FT.cur] = log; else delete FT.log[FT.cur];
      save(KEY_FT, FT); drawFT();
    });

    ftShooterOpts(); renderAmts(); draw();
  }

  X.init.push(function (page) { if (page === 'shootathon') wire(); });
})();

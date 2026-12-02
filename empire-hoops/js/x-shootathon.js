/* Shoot-a-Thon page: real story first, one small sample board, a simple pledge tool. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n) { return '$' + Math.round(n).toLocaleString(); }
  function ig(p, alt) { return '<img src="img/ig/' + p + '.webp" alt="' + esc(alt) + '" loading="lazy">'; }
  var GOAL = 100000, STEP = 5000, RAISED = 84790;
  var TEAMS = [['5th Grade Pursoo', 9420], ['10th Grade Tous', 8360], ['6th Grade Greene', 7180], ['3rd Grade Anderson', 6240], ['16U Klein', 5310]];
  var KEY = 'eh_sat_pl';
  function extra() { try { return (JSON.parse(localStorage.getItem(KEY) || '[]')).reduce(function (s, p) { return s + p.amt; }, 0); } catch (e) { return 0; } }

  X.pages.shootathon = function () {
    var h = window.EYA_H, F = D.foundation;
    return '<section class="sat-hero"><div class="sat-hero__pic">' + ig(196, 'A player at the free throw line at the Empire Shoot-a-Thon') + '</div><div class="wrap sat-hero__in">' + h.kicker('5th Annual, spring 2027') + '<h1>Empire <em>Shoot-a-Thon</em></h1><p>Every Empire player shoots free throws at Empire Gym. Families and friends back them. It all goes to the Empire Athletics Foundation, in memory of Coach Brandon Wilson.</p><div class="row"><a class="btn" href="#back">Back a shooter ' + h.arrow() + '</a><a class="btn btn--line" href="#bizo">Why we shoot</a></div></div></section>' +
      '<section class="nums"><div class="wrap nums__in"><div class="num"><b>$80K+</b><span>Raised the first year, 2023</span></div><div class="num"><b>4</b><span>Shoot-a-Thons so far</span></div><div class="num"><b>10%</b><span>Cut from player fees</span></div><div class="num"><b>20+</b><span>Signed NBA and WNBA jerseys unlocked in 2026</span></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('How it works') + '<h2 class="h2">Make shots. <em>Raise money.</em></h2></div><ol class="sat-steps">' +
      [['Shoot', 'Every player steps to the line at Empire Gym. DJ, food trucks and raffles all day.'], ['Get backed', 'Family and friends pledge per free throw made, or give a flat gift.'], ['Unlock', 'The program bar unlocks signed jerseys. Teams earn prizes as they raise.'], ['Give back', 'Scholarships for Empire players, help for families who need it, and lower fees for everyone.']].map(function (s, i) { return '<li><span>0' + (i + 1) + '</span><b>' + s[0] + '</b><p>' + s[1] + '</p></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec sec--floor"><div class="wrap sat-board"><div>' + h.kicker('The live board') + '<h2 class="h2">The <em>bar</em></h2><p class="lede" style="margin-top:14px">On the day, this fills as donations come in. Every $5,000 unlocks another signed jersey.</p><p class="sat-sample">Sample numbers. The real board updates live.</p></div>' +
      '<div class="sat-bar"><div class="sat-bar__top"><b id="satRaised">' + money(RAISED) + '</b><span>of a ' + money(GOAL) + ' goal</span></div><div class="sat-bar__track"><i id="satFill"></i>' + Array.apply(null, Array(GOAL / STEP - 1)).map(function (_, i) { return '<em style="left:' + ((i + 1) * STEP / GOAL * 100) + '%"></em>'; }).join('') + '</div><p class="sat-bar__j"><b id="satJ"></b> signed jerseys unlocked. <span id="satNext"></span></p>' +
      '<h3 class="sat-bar__h">Top teams</h3><ol class="sat-teams">' + TEAMS.map(function (t) { return '<li><b>' + t[0] + '</b><span class="bar"><i style="width:' + Math.round(t[1] / TEAMS[0][1] * 100) + '%"></i></span><em>' + money(t[1]) + '</em></li>'; }).join('') + '</ol></div></div></section>' +
      '<section class="sec" id="back"><div class="wrap two" style="gap:40px;align-items:start"><div>' + h.kicker('Back a shooter') + '<h2 class="h2">Pick an amount. <em>Watch it count.</em></h2><p class="lede" style="margin-top:14px">Pledge per free throw made, or give a flat gift. Your amount shows up on the bar above.</p><div class="sat-shoe">' + ig(142, 'Custom Empire Bizo sneakers, a team prize') + '<span>Teams that raise $8,000 earn custom team sneakers like these.</span></div></div>' +
      '<div class="calc"><div class="chips chips--dark" id="satMode" role="group"><button class="chip" type="button" data-m="per" aria-pressed="true">Per make</button><button class="chip" type="button" data-m="flat" aria-pressed="false">Flat gift</button></div>' +
      '<div id="satPer"><p class="sat-l">Per free throw made</p><div class="chips chips--dark" id="satAmt">' + [1, 2, 5, 10].map(function (v, i) { return '<button class="chip" type="button" data-v="' + v + '" aria-pressed="' + (i === 1) + '">$' + v + '</button>'; }).join('') + '</div><p class="sat-l">Makes you expect</p><div class="calc__n"><button class="step" type="button" data-mk="-5" aria-label="Five fewer">-</button><output id="satMk">25</output><button class="step" type="button" data-mk="5" aria-label="Five more">+</button></div></div>' +
      '<div id="satFlat" hidden><p class="sat-l">Gift</p><div class="chips chips--dark" id="satGift">' + [25, 50, 100, 250].map(function (v, i) { return '<button class="chip" type="button" data-v="' + v + '" aria-pressed="' + (i === 1) + '">$' + v + '</button>'; }).join('') + '</div></div>' +
      '<div class="calc__out" style="margin-top:18px"><div><b id="satTot">$50</b><span>Your pledge</span></div><div><b id="satTen">$500</b><span>If 10 friends match it</span></div></div>' +
      '<div class="row" style="margin-top:18px"><button class="btn" type="button" id="satGo">Add to the bar</button></div><p class="form__note" style="margin-top:10px" id="satNote">Sample: no payment is taken.</p></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head head--split"><div>' + h.kicker('What teams play for') + '<h2 class="h2">The <em>prizes</em></h2></div><p class="lede">The 2025 list. The 2027 prizes are announced before the event.</p></div><div class="sat-prizes">' + F.prizes.map(function (p) { return '<div><span>' + esc(p[0]) + '</span><b>' + esc(p[1]) + '</b></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec" id="bizo"><div class="wrap gym"><div class="gym__pic">' + ig(265, 'Coach Brandon Wilson\'s framed number 25 jersey') + '</div><div>' + h.kicker('Coach Brandon Wilson') + '<h2 class="h2">For <em>Coach Bizo</em></h2><p class="lede" style="margin-top:16px">Coach Wilson led the boys 17U team. He passed away in January 2022. His players came first, on and off the court, and that is still the Empire standard.</p><p>The Brandon Wilson Scholarship goes each year to an Empire athlete who carries his legacy. The Shoot-a-Thon keeps it going.</p><a class="btn btn--line" href="foundation.html">The Foundation ' + h.arrow() + '</a></div></div></section>' +
      '<section class="sec sec--tight sec--floor"><div class="wrap"><div class="head">' + h.kicker('Thank you to our 2026 sponsors') + '</div><div class="schools">' + F.sponsors26.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div></div></section>' +
      h.band('Want to sponsor the 5th Annual?', 'Contact the office', 'contact.html');
  };

  X.init.push(function (page) {
    if (page !== 'shootathon') return;
    var st = { mode: 'per', per: 2, mk: 25, gift: 50 };
    function total() { return st.mode === 'per' ? st.per * st.mk : st.gift; }
    function drawBar(pending) {
      var r = RAISED + extra(), shown = Math.min(GOAL, r + (pending || 0)), j = Math.floor(r / STEP), nextAt = (j + 1) * STEP;
      document.getElementById('satRaised').textContent = money(r);
      document.getElementById('satFill').style.width = (shown / GOAL * 100) + '%';
      document.getElementById('satJ').textContent = Math.min(j, GOAL / STEP) + ' of ' + GOAL / STEP;
      document.getElementById('satNext').textContent = r < GOAL ? money(nextAt - r) + ' to the next one.' : 'Every jersey is unlocked.';
    }
    function draw() {
      document.getElementById('satMk').textContent = st.mk;
      document.getElementById('satTot').textContent = money(total());
      document.getElementById('satTen').textContent = money(total() * 10);
      document.getElementById('satPer').hidden = st.mode !== 'per';
      document.getElementById('satFlat').hidden = st.mode !== 'flat';
    }
    function group(id, cb) { var g = document.getElementById(id); g.addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; g.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); cb(b); draw(); }); }
    group('satMode', function (b) { st.mode = b.getAttribute('data-m'); });
    group('satAmt', function (b) { st.per = +b.getAttribute('data-v'); });
    group('satGift', function (b) { st.gift = +b.getAttribute('data-v'); });
    document.querySelectorAll('[data-mk]').forEach(function (b) { b.addEventListener('click', function () { st.mk = Math.max(5, Math.min(100, st.mk + +b.getAttribute('data-mk'))); draw(); }); });
    document.getElementById('satGo').addEventListener('click', function () {
      try { var l = JSON.parse(localStorage.getItem(KEY) || '[]'); l.push({ amt: total(), at: Date.now() }); localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { }
      drawBar(); document.getElementById('satNote').textContent = money(total()) + ' added to the sample bar. Sample: no payment is taken.';
      document.querySelector('.sat-board').scrollIntoView({ block: 'start' });
    });
    draw(); drawBar();
  });
})();

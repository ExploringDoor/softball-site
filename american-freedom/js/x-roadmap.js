/* American Freedom sample: recruiting road map for families (roadmap.html) and a teaser block for the recruiting page
   (X.blocks.roadmapTeaser). Year by year from 7th grade to senior year: what to focus on, a checklist families can tick,
   and what American Freedom does for her that year. The guidance is general on purpose: it never states NCAA or NAIA
   dates or rules (they change), it sends families to the current calendars instead.
   The stat strip is counted from the club's own commitment list (H.COMMITS).
   Saved on this device only: localStorage af_roadmap = { g: picked grad year, c: { gradYear: { itemId: 1 } } }. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var KEY = 'af_roadmap';
  var NCAA = 'https://web3.ncaa.org/ecwr3/', NAIA = 'https://play.mynaia.org/';
  var GRADE = ['Senior', 'Junior', 'Sophomore', 'Freshman', '8th grade', '7th grade'];

  /* left = school years left before she graduates, for each stage (7th grade has 5 left, a senior 0) */
  var STAGES = [
    { k: 'ms', n: '01', name: '7th and 8th grade', grades: 'Grades 7 and 8', left: [5, 4],
      lead: 'Love the game and build the basics. Recruiting comes later.',
      focus: [
        ['Skills', 'Throwing, catching, footwork and a swing she can repeat. Let her try more than one position, and keep playing other sports if she loves them.'],
        ['Grades', 'Build study habits now. The classes she takes in high school decide which colleges are open to her later.'],
        ['Video', 'No recruiting video yet. Film a few swings or pitches each season so she can see her own progress.'],
        ['Camps', 'Skills camps and clinics for good habits and fun. Big exposure events can wait.'],
        ['Coaches', 'Not yet. Talk as a family about what she wants from softball, and watch some college games together.']
      ],
      check: ['Talk as a family about what she wants from softball', 'Find a team that fits her level', 'Go to a skills camp or clinic', 'Watch a college softball game together', 'Keep a simple log of her teams, positions and stats', 'Plan her 9th grade classes with a school counselor'],
      af: [['find.html', 'Find her team', 'Four questions match her to AF teams for her age, region and level.'], ['camps.html', 'Camps and clinics', 'Skills camps open to every player, on any team.'], ['combine.html', 'Combine', 'A first set of real numbers: speed, bat speed and exit velocity.']] },
    { k: 'fr', n: '02', name: 'Freshman year', grades: 'Grade 9', left: [3],
      lead: 'Every grade counts from here. Start learning how recruiting works.',
      focus: [
        ['Skills', 'Pick one or two main positions and get really good at them. Add speed and strength work.'],
        ['Grades', 'Her high school GPA starts now. Take core classes seriously: English, math, science and social studies.'],
        ['Video', 'Make a first skills video: hitting, fielding and throwing at her positions. Short and clear beats long and fancy.'],
        ['Camps', 'Try a camp at a college she is curious about, to see the campus and how college coaches teach.'],
        ['Coaches', 'Make a first list of 20 to 30 schools at every level: NCAA Div. I, II and III, NAIA and junior college.']
      ],
      check: ['Build her recruiting profile', 'Make a first list of 20 to 30 colleges', 'Film her first skills video', 'Set up an email address she checks herself', 'Read up on NCAA and NAIA eligibility', 'Get a first set of numbers at a combine'],
      af: [['my-profile.html', 'Build her profile', 'Photo, numbers, grades and video on her AF player page.'], ['combine.html', 'Combine results', 'Measured numbers she can share with coaches.'], ['camps.html', 'College exposure clinics', 'College coaches run the stations and watch every player.'], ['players.html', 'Player board', 'Every 14U, 16U and 18U AF player is on the board college coaches use.']] },
    { k: 'so', n: '03', name: 'Sophomore year', grades: 'Grade 10', left: [2],
      lead: 'Get her name in front of the right coaches.',
      focus: [
        ['Skills', 'Keep building speed and strength, plus one thing coaches will remember: a pitch, an arm, a bat.'],
        ['Grades', 'Keep her GPA up. A practice PSAT or PreACT shows where she stands.'],
        ['Video', 'Update her video every season with new game and skills clips.'],
        ['Camps', 'Choose camps at schools on her list, not only the biggest names.'],
        ['Coaches', 'She writes short, personal emails to coaches on her list with her schedule and video. Coaches may not be allowed to write back yet, so check the current calendars.']
      ],
      check: ['Update her video with this season\'s clips', 'Narrow her list to schools that fit her grades and her game', 'Email coaches before big events with her schedule', 'Take a practice PSAT or PreACT', 'Visit a few campuses on your own', 'Ask her AF coach for an honest read on her level'],
      af: [['showcases.html', 'Showcase finder', 'The showcases AF teams play, so she can tell coaches where to find her.'], ['players.html', 'Player board', 'College coaches sort the board by class, position and region.'], ['commits.html', 'Where AF players went', 'Every AF commitment since 2015, by college and level.'], ['my-profile.html', 'Update her profile', 'New video, new numbers, new grades.']] },
    { k: 'jr', n: '04', name: 'Junior year', grades: 'Grade 11', left: [1],
      lead: 'Often the busiest recruiting year. Stay organized and answer every coach.',
      focus: [
        ['Skills', 'Compete where the schools on her list recruit, and play her main position every chance she gets.'],
        ['Grades', 'Take the SAT or ACT. Make sure her classes stay on track for eligibility.'],
        ['Video', 'Fresh video with game footage at her main position.'],
        ['Camps', 'Pick camps at schools that have shown real interest in her.'],
        ['Coaches', 'Answer every coach who reaches out, even schools she is unsure about. Calls and visits open up at different times for each division, so check the current calendars.']
      ],
      check: ['Take the SAT or ACT', 'Check her eligibility steps with her school counselor', 'Add new grades and test scores to her profile', 'Call or visit her top schools', 'Compare cost and aid between schools', 'Make a short list of 5 to 10 schools'],
      af: [['recruiting.html', 'Recruiting help', 'Kevin Blaskowski and her coaches share information about AF players with college coaches.'], ['showcases.html', 'Showcase finder', 'Scout sheets of every AF player at each event.'], ['players.html', 'Player board', 'College coaches save players to their own list.'], ['my-profile.html', 'Keep her profile current', 'Test scores, grades and her latest video.']] },
    { k: 'sr', n: '05', name: 'Senior year', grades: 'Grade 12', left: [0],
      lead: 'Finish strong. Plenty of programs still recruit seniors.',
      focus: [
        ['Skills', 'Keep training. College fitness starts before the first day on campus.'],
        ['Grades', 'Senior grades still count. Finish strong and send final transcripts.'],
        ['Video', 'Keep it current if she is still looking.'],
        ['Camps', 'Still uncommitted? Go to camps at schools that still have spots.'],
        ['Coaches', 'Many NCAA Div. II and III, NAIA and junior college programs still recruit seniors. Keep writing, and read every offer and form with care.']
      ],
      check: ['Finish her eligibility steps', 'Apply to the schools on her short list', 'Fill out the FAFSA for financial aid', 'Compare offers, and visit before she signs', 'Sign, and celebrate with her team', 'Thank the coaches who helped her'],
      af: [['players.html?open=1', 'Uncommitted players', 'College coaches filter the board for players still looking.'], ['recruiting.html', 'Recruiting help', 'Her coaches and the national director keep making calls.'], ['commits.html', 'College commitments', 'When she commits, she joins the AF list of college players.']] }
  ];
  function svg(d) { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var FOCUS_ICON = {
    Skills: svg('<circle cx="12" cy="12" r="8.5"/><path d="M7.2 5.6c2.4 3.6 2.4 9.2 0 12.8M16.8 5.6c-2.4 3.6-2.4 9.2 0 12.8"/>'),
    Grades: svg('<path d="M3.5 5.5h6a2.5 2.5 0 0 1 2.5 2.5v11a2 2 0 0 0-2-2H3.5zM20.5 5.5h-6A2.5 2.5 0 0 0 12 8v11a2 2 0 0 1 2-2h6.5z"/>'),
    Video: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l4.6-2.8z"/>'),
    Camps: svg('<path d="M5.5 21V3.5M5.5 4.5h12l-2.5 4 2.5 4h-12"/>'),
    Coaches: svg('<path d="M4 5h16v11H10l-4.5 3.5V16H4z"/>')
  };

  /* the school year ends in June: Dec 2026 is the 2027 school year, so a 2027 grad is a senior */
  function schoolEnd() { var d = new Date(), m = d.getMonth() + 1; return m >= 8 ? d.getFullYear() + 1 : d.getFullYear(); }
  function years() { var e = schoolEnd(), a = []; for (var i = 0; i < GRADE.length; i++) a.push(e + i); return a; }
  function stageIndex(g) {
    var left = +g - schoolEnd(); if (!g || isNaN(left)) return -1;
    for (var i = 0; i < STAGES.length; i++) if (STAGES[i].left.indexOf(left) > -1) return i;
    return left > 5 ? -2 : -1; /* -2: younger than 7th grade */
  }
  function schoolYears(st, g) {
    var a = st.left.map(function (l) { return +g - l; }), lo = Math.min.apply(null, a) - 1, hi = Math.max.apply(null, a);
    return 'Fall ' + lo + ' to spring ' + hi;
  }
  function load(H) { var v = H.sget(KEY, {}); if (!v || typeof v !== 'object') v = {}; if (!v.c || typeof v.c !== 'object') v.c = {}; return v; }

  /* ---------- the stat strip, from the commitment list ---------- */
  function colKey(n) { return String(n).toLowerCase().replace(/\buniv\.?(?=\s|$)/g, 'university').replace(/^ut[- ]/, 'university of texas-').replace(/\bat\b/g, '-').replace(/\bthe\b/g, '').replace(/[^a-z]/g, ''); }
  function stats(H) {
    var C = H.COMMITS || [], cols = {}, d1 = 0, lo = 9999, hi = 0;
    C.forEach(function (c) { if (c[3] === 'D1') d1++; var k = colKey(c[2]); if (k) cols[k] = 1; if (+c[0]) { lo = Math.min(lo, +c[0]); hi = Math.max(hi, +c[0]); } });
    return { n: C.length, d1: d1, cols: Object.keys(cols).length, lo: lo, hi: hi };
  }
  function statStrip(H, cls) {
    var s = stats(H);
    return '<div class="nums roadmap-nums' + (cls ? ' ' + cls : '') + '"><div><b>' + s.n + '</b><span>College commitments listed</span></div><div><b>' + s.d1 + '</b><span>To NCAA Div. I</span></div><div><b>' + s.cols + '</b><span>Colleges reached</span></div><div><b>' + s.lo + ' to ' + String(s.hi).slice(2) + '</b><span>Classes on the list</span></div></div>';
  }

  /* ---------- one year on the map ---------- */
  var CHEV = '<svg class="roadmap-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function stageHtml(H, st, i) {
    var esc = H.esc;
    return '<details class="roadmap-yr" id="rm-' + st.k + '" data-rmi="' + i + '"><summary><span class="roadmap-yr__n" aria-hidden="true">' + st.n + '</span>' +
      '<span class="roadmap-yr__t"><span class="roadmap-yr__tags" data-rmtag="' + i + '"></span><b>' + esc(st.name) + '</b><i>' + esc(st.lead) + '</i>' +
      '<span class="roadmap-yr__meta"><span data-rmwhen="' + i + '">' + esc(st.grades) + '</span><span class="roadmap-yr__done" data-rmcount="' + i + '"></span></span></span>' + CHEV + '</summary>' +
      '<div class="roadmap-yr__body"><div class="roadmap-yr__cols">' +
      '<div><h3 class="roadmap-h">What to focus on</h3><dl class="roadmap-focus">' + st.focus.map(function (f) { return '<div><dt><span>' + FOCUS_ICON[f[0]] + '</span>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div><h3 class="roadmap-h">Her checklist</h3><ul class="roadmap-check">' + st.check.map(function (c, j) { var id = st.k + (j + 1); return '<li><label><input type="checkbox" data-rmc="' + id + '"><span>' + esc(c) + '</span></label></li>'; }).join('') + '</ul>' +
      '<h3 class="roadmap-h roadmap-h--af">What American Freedom does for her</h3><div class="roadmap-af">' + st.af.map(function (a) { return '<a href="' + a[0] + '"><b>' + esc(a[1]) + '</b><span>' + esc(a[2]) + '</span>' + H.I.arrow + '</a>'; }).join('') + '</div></div>' +
      '</div></div></details>';
  }

  /* ---------- page ---------- */
  X.pages.roadmap = function (H) {
    var esc = H.esc, L = H.A.leaders;
    return H.pageHead('Recruiting <span class="wm">road map</span>', 'Year by year, from 7th grade to senior year: what to work on, a checklist to keep her on track, and what American Freedom does for her along the way.', ['recruiting.html', 'Recruiting'], statStrip(H)) +
      '<section class="sec sec--tight roadmap-sec"><div class="wrap">' +
      '<div class="roadmap-pick"><div class="roadmap-pick__top"><h2 class="roadmap-pick__h" id="rmPickH">Pick her grad year</h2><span class="roadmap-pick__save">Her checklist saves on this device</span></div>' +
      '<div class="chips roadmap-years" role="group" aria-labelledby="rmPickH">' + years().map(function (y, i) { return '<button type="button" class="chip" data-rmg="' + y + '" aria-pressed="false"><b>' + y + '</b>' + GRADE[i] + '</button>'; }).join('') +
      '<button type="button" class="chip" data-rmg="young" aria-pressed="false">Younger</button></div>' +
      '<p class="roadmap-now" id="rmNow" role="status"></p></div>' +
      '<div class="roadmap-line" id="rmLine">' + STAGES.map(function (st, i) { return stageHtml(H, st, i); }).join('') + '</div>' +
      '<div class="pgrid roadmap-low"><div class="blk blk--ink roadmap-rules"><h2>Rules and dates change</h2><p>Recruiting rules are different for each division, and they change. Before you plan calls, emails or visits, check the current NCAA and NAIA recruiting calendars. Her school counselor can help with the eligibility steps.</p>' +
      '<div class="hero__cta"><a class="btn btn--red" href="' + NCAA + '" target="_blank" rel="noopener">NCAA Eligibility Center ' + H.I.arrow + '</a><a class="btn btn--line" href="' + NAIA + '" target="_blank" rel="noopener">NAIA eligibility</a></div></div>' +
      '<div class="blk roadmap-ask"><h2>Questions about her plan?</h2><p>Her AF coach is the first call. The club\'s recruiting staff help every family who asks.</p><div class="staff" style="grid-template-columns:1fr;margin-top:14px">' +
      H.staffRow(L[0].name, L[0].role, L[0], L[0].photo) + (L[2] ? H.staffRow(L[2].name, L[2].role) : '') + '</div></div></div>' +
      '<p class="note">This road map is general guidance for families, written for this sample site. Every player\'s path is different, and the right school is the one that fits her.</p>' +
      '</div></section>';
  };

  X.init.roadmap = function (H) {
    var st = load(H), qg = H.qs.get('g'), ys = years().map(String);
    if (qg && (ys.indexOf(qg) > -1 || qg === 'young')) st.g = qg;
    if (st.g && ys.indexOf(String(st.g)) < 0 && st.g !== 'young') st.g = '';
    var now = document.getElementById('rmNow'), first = true;
    function save() { H.sset(KEY, st); }
    function box() { var k = st.g && st.g !== 'young' ? String(st.g) : 'all'; if (!st.c[k]) st.c[k] = {}; return st.c[k]; }
    function draw(openCur) {
      var g = st.g, cur = g === 'young' ? -2 : stageIndex(g), done = box();
      document.querySelectorAll('[data-rmg]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.rmg === String(g))); });
      if (!g) now.innerHTML = 'Pick a year to see where she is now. Every year below opens with a tap.';
      else if (cur === -2) now.innerHTML = '<b>Younger than 7th grade:</b> keep it fun, play a lot, and try other sports too. The road map starts in 7th grade. <a href="#rm-ms">See what comes first</a>';
      else now.innerHTML = '<b>Class of ' + H.esc(g) + ':</b> she is ' + (STAGES[cur].k === 'ms' ? 'in ' + GRADE[+g - schoolEnd()] : 'a ' + GRADE[+g - schoolEnd()].toLowerCase()) + ' this school year. <a href="#rm-' + STAGES[cur].k + '">Go to ' + H.esc(STAGES[cur].name.toLowerCase()) + '</a>';
      document.querySelectorAll('.roadmap-yr').forEach(function (d) {
        var i = +d.dataset.rmi, S = STAGES[i], tag = '', when = S.grades;
        d.classList.toggle('is-now', i === cur);
        d.classList.toggle('is-past', cur >= 0 && i < cur);
        if (g && g !== 'young') { when = S.grades + ' / ' + schoolYears(S, g); tag = i === cur ? '<span class="tag tag--red">She is here</span>' : i === cur + 1 ? '<span class="tag">Next</span>' : i < cur ? '<span class="tag roadmap-tag--past">Behind her</span>' : ''; }
        else if (cur === -2 && i === 0) tag = '<span class="tag">Up next</span>';
        d.querySelector('[data-rmtag="' + i + '"]').innerHTML = tag;
        d.querySelector('[data-rmwhen="' + i + '"]').textContent = when;
        var n = 0; d.querySelectorAll('[data-rmc]').forEach(function (c) { c.checked = !!done[c.dataset.rmc]; if (c.checked) n++; });
        var cnt = d.querySelector('[data-rmcount="' + i + '"]'); cnt.textContent = n + ' of ' + S.check.length + ' done'; cnt.classList.toggle('is-all', n === S.check.length);
        if (openCur) d.open = i === cur || (cur === -2 && i === 0);
      });
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rmg]');
      if (b) { st.g = st.g === b.dataset.rmg ? '' : b.dataset.rmg; save(); draw(true); return; }
      var a = e.target.closest('a[href^="#rm-"]');
      if (a) { var d = document.getElementById(a.getAttribute('href').slice(1)); if (d) d.open = true; }
    });
    document.addEventListener('change', function (e) {
      var c = e.target.closest('[data-rmc]'); if (!c) return;
      var d = box(); if (c.checked) d[c.dataset.rmc] = 1; else delete d[c.dataset.rmc];
      save(); draw(false);
    });
    function openHash() {
      var m = /^#rm-(\w+)$/.exec(location.hash); if (!m) return;
      var d = document.getElementById('rm-' + m[1]); if (d) { d.open = true; if (!first) d.scrollIntoView({ block: 'start' }); }
    }
    window.addEventListener('hashchange', openHash);
    draw(true); openHash();
    if (/^#rm-/.test(location.hash)) { var d0 = document.getElementById(location.hash.slice(1)); if (d0) d0.scrollIntoView({ block: 'start' }); }
    first = false;
  };

  /* ---------- recruiting page block ---------- */
  X.blocks.roadmapTeaser = function (H) {
    var esc = H.esc;
    return '<section class="sec sec--soft roadmap-tz-sec"><div class="wrap roadmap-tz"><div class="roadmap-tz__head"><p class="kicker">For families</p><h2 class="disp">Her recruiting <span class="wm">road map.</span></h2>' +
      '<p>What to work on each year from 7th grade to senior year, a checklist you can tick off, and what American Freedom does for her along the way.</p>' +
      '<p class="roadmap-tz__pick">Pick her grad year</p><div class="chips roadmap-years" style="margin-top:8px">' + years().map(function (y, i) { return '<a class="chip" href="roadmap.html?g=' + y + '"><b>' + y + '</b>' + GRADE[i] + '</a>'; }).join('') + '</div>' +
      '<p class="mt"><a class="btn btn--ink" href="roadmap.html">Open the road map ' + H.I.arrow + '</a></p></div>' +
      '<ol class="roadmap-tz__steps">' + STAGES.map(function (st) { return '<li><a href="roadmap.html#rm-' + st.k + '"><span class="roadmap-tz__n" aria-hidden="true">' + st.n + '</span><span><b>' + esc(st.name) + '</b><i>' + esc(st.lead) + '</i></span>' + H.I.arrow + '</a></li>'; }).join('') + '</ol></div></section>';
  };
})();

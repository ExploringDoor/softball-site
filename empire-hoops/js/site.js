/* Empire Basketball sample: one small renderer for every page. No build step, no libraries. */
(function () {
  var D = window.EYA, page = document.body.getAttribute('data-page') || 'home', app = document.getElementById('app');
  var NAV = [['scores', 'Scores', 'scores.html'], ['teams', 'Teams', 'teams.html'], ['tryouts', 'Tryouts', 'tryouts.html'], ['training', 'Training', 'training.html'], ['college', 'College', 'college.html'], ['titles', 'Titles', 'titles.html']];
  var GROUPS = [
    ['Play', [['register', 'Register', 'register.html'], ['family', 'My family', 'family.html'], ['gyms', 'Gyms and practices', 'gyms.html'], ['camps', 'Camps', 'camps.html'], ['clinics', 'Little Dribblers + clinics', 'clinics.html'], ['book', 'Book training', 'book.html'], ['girls', 'Girls program', 'girls.html'], ['faq', 'Parent FAQ', 'faq.html']]],
    ['Empire', [['news', 'News', 'news.html'], ['coaches', 'Coaches', 'coaches.html'], ['events', 'Calendar', 'events.html'], ['photos', 'Photos', 'photos.html'], ['history', 'Our story', 'history.html'], ['staff', 'Staff', 'staff.html'], ['partners', 'Partners + leagues', 'partners.html']]],
    ['Give', [['foundation', 'Foundation', 'foundation.html'], ['shootathon', 'Shoot-a-Thon', 'shootathon.html']]],
    ['Tools', [['cards', 'Player card maker', 'cards.html'], ['champ', 'Champion post maker', 'champ.html'], ['profile', 'Recruiting profile', 'profile.html'], ['recruiting', 'For college coaches', 'recruiting.html'], ['coach', 'Coach desk', 'coach.html'], ['office', 'Front office', 'office.html']]],
    ['Reach us', [['contact', 'Contact', 'contact.html'], ['search', 'Search', 'search.html']]]
  ];
  var MORE = [].concat.apply([], GROUPS.map(function (g) { return g[1]; }));
  var X = window.EYA_X || { pages: {}, home: {}, after: {}, init: [] };
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var COURT = '<svg viewBox="0 0 500 470" fill="none" stroke="#c9ab5b" stroke-width="3" aria-hidden="true"><rect x="1.5" y="1.5" width="497" height="467"/><rect x="170" y="1.5" width="160" height="190"/><circle cx="250" cy="191" r="60"/><path d="M30 1.5v140a220 220 0 0 0 440 0V1.5"/><path d="M190 468a60 60 0 0 1 120 0"/><circle cx="250" cy="52" r="9"/><path d="M215 38h70"/></svg>';

  function day(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmt(iso) { var d = day(iso); return MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function tel(n) { return 'tel:+1' + n.replace(/\D/g, ''); }
  function sms(n) { return 'sms:+1' + n.replace(/\D/g, ''); }
  function img(name, alt, small) { return '<img src="img/' + (small ? 't/' : '') + name + '.webp" alt="' + alt + '">'; }
  function kicker(t) { return '<p class="kicker"><span class="ticks"></span>' + t + '</p>'; }
  function tag(t, off) { return '<span class="tag' + (off ? ' tag--off' : '') + '"><i></i>' + t + '</span>'; }
  function ord(n) { return n === 1 ? '1st' : n === 2 ? '2nd' : n === 3 ? '3rd' : n + 'th'; }
  function arrow() { return '<span class="arr" aria-hidden="true">&rarr;</span>'; }

  /* ---------- shared pieces ---------- */
  function header() {
    return '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="wrap hd__in">' +
      '<a class="hd__logo" href="index.html" aria-label="Empire Basketball home"><img src="img/logo.webp" alt="Empire Athletics" width="669" height="415"></a>' +
      '<nav class="hd__nav" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[2] + '"' + (n[0] === page ? ' class="on" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '<details class="more"><summary' + (MORE.some(function (n) { return n[0] === page; }) ? ' class="on"' : '') + '>More</summary><div class="more__box">' + GROUPS.map(function (g) { return '<div class="more__g"><span>' + g[0] + '</span>' + g[1].map(function (n) { return '<a href="' + n[2] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</div>'; }).join('') + '</div></details></nav>' +
      '<a class="hd__search" href="search.html" aria-label="Search"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></a>' +
      '<a class="btn btn--sm hd__cta" href="tryouts.html">Try out</a>' +
      '<button class="burger" type="button" aria-label="Open menu" data-menu="open"><span></span></button></div></header>' +
      '<div class="menu" id="menu" role="dialog" aria-label="Menu"><div class="menu__top"><img src="img/logo.webp" alt="Empire Athletics"><button class="burger burger--x" type="button" aria-label="Close menu" data-menu="close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>' +
      NAV.map(function (n, i) { return '<a class="big" href="' + n[2] + '">' + n[1] + '<small>0' + (i + 1) + '</small></a>'; }).join('') +
      GROUPS.map(function (g) { return '<p class="menu__gl">' + g[0] + '</p><div class="menu__more">' + g[1].map(function (n) { return '<a href="' + n[2] + '">' + n[1] + '</a>'; }).join('') + '</div>'; }).join('') +
      '<div class="menu__sub"><a href="' + sms(D.office.text) + '">Text ' + D.office.text + '</a><a href="' + tel(D.office.phone) + '">Call ' + D.office.phone + '</a><a href="' + D.links.softball + '">Empire Express Softball</a><a href="' + D.links.shop + '" target="_blank" rel="noopener">Shop Empire</a></div></div>';
  }
  function band(h, btn, href) {
    return '<section class="band"><div class="wrap band__in"><h2>' + h + '</h2><div class="row"><a class="btn btn--dark" href="' + href + '">' + btn + ' ' + arrow() + '</a></div></div></section>';
  }
  function footer() {
    var L = [['register.html', 'Register'], ['tryouts.html', 'Tryouts'], ['scores.html', 'Scores'], ['gyms.html', 'Gyms'], ['family.html', 'My family'], ['contact.html', 'Contact']];
    return '<footer class="ft"><div class="wrap">' +
      '<div class="ft__head"><div class="ft__top"><a href="index.html" class="ft__brand"><img class="ft__logo" src="img/logo.webp" alt="Empire Athletics" width="669" height="415"></a>' +
      '<div class="ft__id"><b>Empire Youth Athletics</b><span>' + D.gym.street + ' Huntington, NY</span><span>Office <i>' + D.office.phone + '</i>, text <i>' + D.office.text + '</i></span></div></div>' +
      '<div class="ft__acts"><a href="' + tel(D.office.phone) + '">Call</a><a href="' + sms(D.office.text) + '">Text</a><a href="mailto:' + D.office.email + '">Email</a><a href="' + D.gym.map + '" target="_blank" rel="noopener">Directions</a></div></div>' +
      '<nav class="ft__row" aria-label="Footer">' + L.map(function (x) { return '<a href="' + x[0] + '">' + x[1] + '</a>'; }).join('') +
      '<a class="ft__soc" href="' + D.links.instagram + '" target="_blank" rel="noopener">Instagram</a><a class="ft__soc" href="' + D.links.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="ft__soc" href="' + D.links.shop + '" target="_blank" rel="noopener">Shop</a><a class="ft__soc" href="' + D.links.softball + '">Softball</a></nav>' +
      '<div class="ft__base"><span>&copy; ' + new Date().getFullYear() + ' Empire Youth Athletics. Sample site built from the club\'s own website, flyers and Instagram.</span><span class="ft__app"><button type="button" id="ftApp" hidden>Add to Home Screen</button><span id="ftAppTip" role="status"></span></span></div></div></footer>';
  }
  /* a real photo at the top of the main pages: [photo, crop, width, alt] */
  var TOPS = {
    tryouts: [8, '50% 30%', 900, 'Two Empire players in black and gold jerseys on the court'],
    training: [232, '50% 10%', 720, 'A young player works on his dribble with an Empire trainer'],
    teams: [248, '50% 40%', 960, 'An Empire team huddles up during a game'],
    clinics: [96, '50% 55%', 640, 'A young Empire player cheers with both arms up'],
    contact: [162, '50% 55%', 1200, 'Players and coaches on the Empire Athletics floor at Empire Gym'],
    staff: [62, '50% 30%', 640, 'Empire players bring it in during a huddle'],
    camps: [255, '50% 20%', 960, 'An Empire camper takes a water break'],
    girls: [185, '50% 30%', 1200, 'Empire girls players bring it in around a ball'],
    college: [193, '50% 30%', 720, 'An Empire player rises for a layup in traffic'],
    titles: [320, '50% 25%', 1200, 'An Empire team celebrates with their coach in front of a The Champ Is Here banner'],
    news: [120, '50% 45%', 640, 'An Empire player shoots at a Hoop Group event'],
    history: [161, '50% 5%', 1170, 'Empire players reach down to help a teammate up off the floor'],
    foundation: [179, '50% 30%', 0, 'An Empire player laughs with his teammates'],
    partners: [299, '50% 20%', 1200, 'An Empire team and coaches in front of the Hoop Group banner'],
    recruiting: [217, '50% 30%', 1200, 'An Empire guard drives to the basket'],
    events: [136, '50% 20%', 640, 'An Empire player gets set on defense'],
    faq: [213, '50% 20%', 720, 'A smiling Empire player in his jersey'],
    coaches: [259, '50% 20%', 960, 'An Empire coach draws up a play during a timeout'],
    register: [137, '50% 30%', 640, 'An Empire guard brings the ball up the court'],
    family: [225, '50% 30%', 0, 'Young Empire players smile together with their coach'],
    gyms: [305, '50% 55%', 1200, 'Empire players, coaches and families on the Empire Athletics floor at Empire Gym']
  };
  function top(k, h, lede) {
    var pg = document.body.getAttribute('data-page'), t = window.EYA_TOP || TOPS[pg], txt = kicker(k) + '<h1>' + h + '</h1>' + (lede ? '<p class="lede">' + lede + '</p>' : '');
    if (!window.EYA_TOP && pg === 'coaches' && /[?&]c=/.test(location.search)) t = null;
    if (!t) return '<section class="top"><div class="top__court">' + COURT + '</div><div class="wrap" style="position:relative">' + txt + '</div></section>';
    var src = 'img/ig/' + t[0] + '.webp', set = '';
    return '<section class="top top--ph"><div class="wrap top__in"><div class="top__txt">' + txt + '</div>' +
      '<figure class="top__pic"><img src="' + src + '"' + set + ' alt="' + t[3] + '" width="800" height="600" fetchpriority="high" style="object-position:' + t[1] + '"></figure></div></section>';
  }

  /* ---------- live bits ---------- */
  function sessState(s) { var t = today(); return t < day(s.start) ? 'next' : t > day(s.end) ? 'done' : 'now'; }
  function currentSession() {
    var S = D.dribblers.sessions, i;
    for (i = 0; i < S.length; i++) if (sessState(S[i]) === 'now') return { s: S[i], state: 'now' };
    for (i = 0; i < S.length; i++) if (sessState(S[i]) === 'next') return { s: S[i], state: 'next' };
    return null;
  }
  function gymNow() {
    var parts = {}; try { new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; }); } catch (e) { return ''; }
    var wk = parts.weekday === 'Sat' || parts.weekday === 'Sun', h = +parts.hour % 24;
    if (wk) return tag('Coaches are in the gym today');
    if (h >= 16 && h < 18) return tag('Coaches are in the gym right now');
    if (h < 16) return tag('Next gym hours: today, 4 to 6 PM', true);
    return tag(parts.weekday === 'Fri' ? 'Next gym hours: Saturday, all day' : 'Next gym hours: tomorrow, 4 to 6 PM', true);
  }
  function nowStrip() {
    var c = currentSession(), w = D.winterTryout, past = today() > day(w.date), a;
    a = c ? '<a class="now__c" href="clinics.html">' + tag(c.state === 'now' ? 'On the floor now' : 'Starting soon') + '<b>Little Dribblers ' + c.s.n + '</b><span>' + D.dribblers.day + ', ' + D.dribblers.time + (c.state === 'now' ? ', through ' + fmt(c.s.end) : ', starts ' + fmt(c.s.start)) + '</span></a>'
      : '<a class="now__c" href="clinics.html">' + tag('Clinics', true) + '<b>Little Dribblers</b><span>New session dates are on the way.</span></a>';
    return '<div class="now">' + a +
      (past ? '<a class="now__c" href="camps.html">' + tag('Coming up') + '<b>Holiday Boot Camp</b><span>MLK Day, grades 2 to 8 at Empire Gym. Dates go up a few weeks before.</span></a>'
        : '<a class="now__c" href="tryouts.html">' + tag('Coming up') + '<b>Winter tryouts ' + w.label.replace(', 2026', '') + '</b><span>Boys, 2nd to 8th grade, at Empire Gym.</span></a>') +
      '<a class="now__c" href="tryouts.html#spring">' + tag('Up next') + '<b>Spring tryouts</b><span>Every athlete tries out for Spring. Get on the list for dates.</span></a></div>';
  }

  /* ---------- finder ---------- */
  var GRADES = ['K', '1', '2', '3', '4', '5', '6', '7', '8', 'HS'];
  function plan(g, i) {
    var gl = i === 0 ? 'kindergarten' : i === 9 ? 'high school' : ord(i) + ' grade', facts = [], title, cta, slot;
    var travel = g === 'boys' ? i >= 2 : i >= 4;
    if (!travel) {
      if (i <= 2) { title = 'Start with <em>Little Dribblers</em>'; facts.push(['Program', 'Basketball skills program for ' + D.dribblers.grades + ' grade.'], ['When', D.dribblers.day + ', ' + D.dribblers.time + ' at Empire Gym.']); }
      else title = 'Start with <em>Saturday clinics</em>';
      if (i >= 2) facts.push(['Clinics', 'Saturday morning skills clinics for 2nd to 6th grade girls and boys.']);
      facts.push(['Travel', (g === 'boys' ? 'Boys travel teams start in 2nd grade.' : 'Girls travel teams start in 4th grade.')]);
      cta = ['See clinics', 'clinics.html'];
    } else {
      title = (g === 'boys' ? 'Boys ' : 'Girls ') + '<em>' + gl + '</em> travel';
      if (g === 'boys') {
        facts.push(['Seasons', i === 9 ? 'Fall and Spring/Summer, with high school ball in the winter.' : 'Fall, Winter and Spring/Summer.']);
        facts.push(['Practice', 'Twice a week, in Nassau or Suffolk.']);
        facts.push(['Tryouts', i === 9 ? 'Try out in the Fall and again for Spring.' : 'Try out in the Fall. Fall roster players can play Winter without trying out again. Everyone tries out for Spring.']);
        if (i <= 8 && day(D.winterTryout.date) >= today()) { slot = D.winterTryout.slots[i <= 3 ? 0 : i <= 5 ? 1 : 2]; facts.push(['Winter slot', slot.time + ' on tryout day (' + D.winterTryout.label + ').']); }
        if (i === 9) facts.push(['League', 'Hoop Group Academic League since 2025, built around players with strong grades.']);
      } else {
        facts.push(['Seasons', i <= 6 ? 'One combined Fall and Winter season, then Spring/Summer.' : 'A standard Fall season, then Spring/Summer.']);
        facts.push(['Practice', (i <= 5 ? 'Once a week' : 'Twice a week') + ', in Nassau or Suffolk.']);
        facts.push(['Tryouts', 'Every athlete tries out for the Spring travel season.']);
      }
      if (i >= 2 && i <= 6) facts.push(['Also', 'Saturday morning skills clinics are open to 2nd to 6th graders.']);
      cta = ['Tryout details', 'tryouts.html'];
    }
    facts.push(['Training', 'Individual and small group training is open to every grade.']);
    if (travel && D.teams) {
      var lab = i === 9 ? /^(9th|10th|11th|12th) Grade|^1[4-7]U/ : new RegExp('^' + ord(i) + ' Grade' + (g === 'girls' ? '|^' + (i + 6) + 'U' : ''));
      var tms = D.teams.filter(function (t) { return lab.test(t.name) && (t.g === g || !t.g); });
      if (tms.length) facts.push(['Teams', tms.map(function (t) { return '<a href="team.html?t=' + encodeURIComponent(t.name) + '">' + t.name + '</a>'; }).join(', ')]);
    }
    return '<h3>' + title + '</h3><ul class="facts">' + facts.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul><div class="row"><a class="btn" href="' + cta[1] + '">' + cta[0] + ' ' + arrow() + '</a><a class="btn btn--line" href="training.html">Training</a></div>';
  }
  function finder() {
    return '<section class="sec bone" id="find"><div class="wrap"><div class="head">' + kicker('Find my team') + '<h2 class="h2">Where does my <em>player</em> fit?</h2></div>' +
      '<div class="finder"><div style="display:grid;gap:22px"><div class="pick"><span class="pick__l">Player</span><div class="chips" data-pick="g"><button class="chip chip--wide" type="button" data-v="boys" aria-pressed="false">Boys</button><button class="chip chip--wide" type="button" data-v="girls" aria-pressed="false">Girls</button></div></div>' +
      '<div class="pick"><span class="pick__l">Grade this school year</span><div class="chips" data-pick="gr">' + GRADES.map(function (g, i) { return '<button class="chip" type="button" data-v="' + i + '" aria-pressed="false">' + g + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="result result--empty" id="result" aria-live="polite"><p class="result__empty">Pick boys or girls, then a grade.</p></div></div></div></section>';
  }
  function wireFinder() {
    var st = { g: null, gr: null }, out = document.getElementById('result'); if (!out) return;
    document.querySelectorAll('[data-pick]').forEach(function (grp) {
      grp.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        grp.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
        st[grp.getAttribute('data-pick')] = b.getAttribute('data-v');
        if (st.g && st.gr !== null) { out.classList.remove('result--empty'); out.innerHTML = plan(st.g, +st.gr); }
        else out.innerHTML = '<p class="result__empty">' + (st.g ? 'Now pick a grade.' : 'Now pick boys or girls.') + '</p>';
      });
    });
  }

  /* ---------- forms (sample: saved on this device only) ---------- */
  function field(label, name, type, opts) {
    opts = opts || {}; var id = 'f_' + name, inner;
    if (type === 'select') inner = '<select id="' + id + '" name="' + name + '"' + (opts.req ? ' required' : '') + '><option value="">Choose one</option>' + opts.options.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>';
    else if (type === 'textarea') inner = '<textarea id="' + id + '" name="' + name + '"></textarea>';
    else inner = '<input id="' + id + '" name="' + name + '" type="' + type + '"' + (opts.req ? ' required' : '') + (opts.ac ? ' autocomplete="' + opts.ac + '"' : '') + '>';
    return '<div class="fld"><label for="' + id + '">' + label + '</label>' + inner + '</div>';
  }
  var GRADE_OPTS = ['Kindergarten', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', 'High school'];
  function form(kind, fields, btn, done) {
    return '<form class="form" data-form="' + kind + '" data-done="' + done + '">' + fields + '<div class="row"><button class="btn" type="submit">' + btn + ' ' + arrow() + '</button></div><p class="form__note">Sample site: this form does not send anywhere yet.</p></form>';
  }
  function wireForms() {
    document.querySelectorAll('form[data-form]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var o = { kind: f.getAttribute('data-form'), at: new Date().toISOString() };
        new FormData(f).forEach(function (v, k) { o[k] = v; });
        try { var box = JSON.parse(localStorage.getItem('eh_inbox') || '[]'); box.push(o); localStorage.setItem('eh_inbox', JSON.stringify(box)); } catch (err) { }
        var d = document.createElement('div'); d.className = 'sent'; d.setAttribute('role', 'status');
        d.innerHTML = '<b>Got it.</b><span>' + f.getAttribute('data-done') + '</span><span class="mute" style="font-size:14px">Sample site: nothing was sent. On the real site this lands with the Empire office.</span>';
        f.replaceWith(d);
      });
    });
  }

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    var progs = [['01', 'Travel teams', 'Fall, Winter and Spring/Summer. Teams for all skill levels, boys and girls.', 'boys-team', 'teams.html', 'See teams'], ['02', 'Tryouts', 'High energy, uplifting coaches. Pre-register online and check in fast.', 'defense', 'tryouts.html', 'Tryout info'], ['03', 'Training', 'Individual and small group work, matched to the right coach.', 'training', 'training.html', 'Rates and sign up'], ['04', 'Clinics', 'Little Dribblers and Saturday morning skills clinics at Empire Gym.', 'clinic-floor', 'clinics.html', 'See clinics']];
    return '<section class="hero"><div class="hero__court">' + COURT + '</div><div class="wrap hero__in"><div class="hero__copy">' + kicker('Huntington, NY') +
      '<h1><span>Empire</span><span class="g">Basketball</span></h1><p>Year round travel basketball on Long Island. Teams for all skill levels, with practices in Nassau and Suffolk.</p>' +
      '<div class="row hero__btns"><a class="btn" href="#find">Find my team ' + arrow() + '</a><a class="btn btn--line" href="scores.html">Scores</a></div></div>' +
      '<figure class="hero__pic">' + img('huddle', 'An Empire coach talks with three players during a game') + '<figcaption>The next generation of athlete</figcaption></figure></div>' +
      '<div class="wrap gradebar"><span>What grade is your player?</span><div>' + ['K', '1', '2', '3', '4', '5', '6', '7', '8', 'HS'].map(function (g, i) { return '<a href="#find" data-grade="' + i + '">' + g + '</a>'; }).join('') + '</div></div>' + nowStrip() + '</section>' +
      (X.home.numbers ? X.home.numbers() : '') +
      '<section class="sec"><div class="wrap"><div class="head head--split"><div>' + kicker('The program') + '<h2 class="h2">Four ways <em>in</em></h2></div><p class="lede">Play on a travel team, try out for the next season, work one on one with a coach, or start young on Saturday mornings.</p></div>' +
      '<div class="progs">' + progs.map(function (p) { return '<a class="prog" href="' + p[4] + '"><div class="prog__pic">' + img(p[3], '', true) + '</div><div class="prog__b"><span class="prog__n">' + p[0] + '</span><h3>' + p[1] + '</h3><p>' + p[2] + '</p><span class="prog__go">' + p[5] + ' ' + arrow() + '</span></div></a>'; }).join('') + '</div></div></section>' +
      (X.home.gameday ? X.home.gameday() : '') +
      (X.home.titles ? X.home.titles() : '') +
      finder() +
      (X.home.college ? X.home.college() : '') +
      '<section class="sec sec--floor quote"><div class="wrap quote__in"><div class="quote__pic">' + img('raiti', 'Coach Christina Raiti with young players') + '</div><div><p class="kicker"><span class="ticks"></span>Owner and Girls Director</p><blockquote>"It\'s more than just sports. It\'s about mastering development, learning invaluable lessons, and building lasting relationships."</blockquote><p class="quote__who">Christina Raiti<span>2023 Naismith National Coach of the Year, head coach of LuHi girls basketball</span></p><div class="row"><a class="btn btn--line" href="staff.html">Meet the staff ' + arrow() + '</a><a class="btn btn--line" href="girls.html">Girls program</a></div></div></div></section>' +
      (X.home.news ? X.home.news() : '') + (X.home.tools ? X.home.tools() : '') +
      (X.home.foundation ? X.home.foundation() : '') +
      gymBlock() +
      band('Ready to play for Empire?', 'Tryout info', 'tryouts.html');
  };
  function gymBlock() {
    return '<section class="sec bone" id="gym"><div class="wrap gym"><div>' + kicker('Home court') + '<p class="addr">' + D.gym.street + '<small>' + D.gym.city + '</small></p>' +
      '<p style="margin:20px 0 -8px;font-weight:700">When coaches are in the gym</p><div class="hours"><div><span>Monday to Friday</span><span>4 to 6 PM</span></div><div><span>Saturday and Sunday</span><span>All day</span></div></div>' +
      '<p style="margin-bottom:20px">' + gymNow() + '</p><div class="row"><a class="btn btn--dark" href="' + D.gym.map + '" target="_blank" rel="noopener">Directions ' + arrow() + '</a><a class="btn btn--line" style="color:var(--dark-text);border-color:var(--dark-text)" href="' + sms(D.office.text) + '">Text the office</a></div></div>' +
      '<div class="gym__pic">' + img('clinic-floor', 'A full court of young players at an Empire clinic') + '</div></div></section>';
  }

  P.teams = function () {
    return top('Travel teams', 'Three seasons. <em>One program.</em>', 'EYA Basketball runs year round: Fall, Winter and Spring/Summer. There are teams for all skill levels, with practice locations in both Nassau and Suffolk counties.') +
      (X.home.teamDir ? X.home.teamDir() : '') +
      '<section class="sec"><div class="wrap"><div class="head">' + kicker('The year') + '<h2 class="h2">How the <em>seasons</em> work</h2></div><div class="seasons">' + D.seasons.map(function (s, i) { return '<div class="season">' + tag('Season 0' + (i + 1)) + '<h3 style="margin-top:10px">' + s.name + '</h3><p>' + s.text + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="head">' + kicker('Boys and girls') + '<h2 class="h2">Practice and <em>play</em></h2></div><div class="two">' +
      '<div class="card"><h3>Boys <em>teams</em></h3><ul class="list"><li>Practice twice a week.</li><li>Winter tryouts this year covered 2nd through 8th grade.</li><li>High school teams play in the Hoop Group Academic League, and joined the Hoop Group Showcase League in 2026.</li></ul></div>' +
      '<div class="card"><h3>Girls <em>teams</em></h3><ul class="list"><li>Grades 4 and 5 practice once a week.</li><li>From 6th grade on, every team practices twice a week.</li><li>Grades 4 to 6 play one combined Fall and Winter season.</li></ul></div>' +
      '<div class="card"><h3>Where teams <em>compete</em></h3><ul class="list"><li>Local leagues and tournaments.</li><li>As teams get older, they travel through the tri-state area.</li></ul></div>' +
      '<div class="card"><h3>Who <em>coaches</em></h3><ul class="list"><li>Girls program directed by Christina Raiti.</li><li>Boys program directed by Derek Klein, with Leon Pursoo.</li></ul><a class="btn btn--line btn--sm" style="margin-top:16px" href="staff.html">Meet the staff</a></div></div></div></section>' +
      finder() +
      '<div class="run">' + ['boys-team', 'girls-game', 'defense', 'freethrow'].map(function (n) { return img(n, 'Empire basketball players', true); }).join('') + '</div>' +
      band('Next step: tryouts', 'Tryout info', 'tryouts.html');
  };

  P.tryouts = function () {
    var w = D.winterTryout, past = today() > day(w.date);
    var rules = function (c) {
      return '<section class="' + c + '"><div class="wrap"><div class="head">' + kicker('Who tries out, and when') + '<h2 class="h2">The <em>rules</em></h2></div><div class="two">' +
        '<div class="card"><h3>Boys</h3><ul class="list"><li>Every athlete tries out in the Fall.</li><li>Make the Fall roster and you can play Winter too. It is your choice, not a requirement.</li><li>Every athlete tries out for the Spring travel season.</li></ul></div>' +
        '<div class="card"><h3>Girls</h3><ul class="list"><li>Grades 4 to 6 play one combined Fall and Winter season, a first for the girls program.</li><li>Grades 7 through high school play a standard Fall season.</li><li>Every athlete tries out for the Spring travel season.</li></ul></div></div>' +
        '<p class="mute" style="margin-top:18px">Please pre-register online before you come. It keeps check in quick.</p></div></section>';
    };
    var winter = function (c) {
      return '<section class="' + c + '"><div class="wrap"><div class="two" style="align-items:start;gap:40px"><div>' + tag(past ? 'Last tryout, held ' + w.label : 'Coming up', past) + '<h2 class="h2" style="margin:12px 0 8px">Winter <em>tryouts</em></h2><p class="lede">' + w.label + ' at ' + D.gym.name + ', ' + D.gym.street + ' Huntington. Players on a current Fall roster do not need to try out.</p>' +
        '<div class="slots">' + w.slots.map(function (s) { return '<div class="slot"><b>' + s.who + '</b><span class="t">' + s.time + '</span></div>'; }).join('') + '</div>' +
        '<div class="price"><b>$' + w.fee + '</b><span>' + w.feeNote + '</span></div>' +
        '<div class="row">' + (past ? '<a class="btn btn--line" href="' + sms(D.office.text) + '">Missed it? Text ' + D.office.text + '</a>' : '<a class="btn" href="register.html?p=tryout">Register now ' + arrow() + '</a>') + '<a class="btn btn--line" href="' + D.gym.map + '" target="_blank" rel="noopener">Directions</a></div></div>' +
        '<img class="flyer" src="img/flyer-winter.webp" alt="Empire Youth Athletics Winter Tryouts flyer, November 8th 2026" loading="lazy"></div></div></section>';
    };
    var spring = function (c) {
      return '<section class="' + c + '" id="spring"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + tag('Up next') + '<h2 class="h2" style="margin:12px 0 14px">Spring <em>tryouts</em></h2><p class="lede">The main travel season. Every athlete tries out for Spring, boys and girls. Dates are not posted yet. Leave your name and we will reach out as soon as they are, or start your registration now.</p><div class="row" style="margin-top:18px"><a class="btn" href="register.html?p=tryout">Start registration ' + arrow() + '</a></div><ul class="list" style="margin-top:18px"><li>Tryout results go out by email, so give us one you check.</li><li>Questions? Text the office at ' + D.office.text + '.</li></ul></div>' +
        form('spring-tryout', '<div class="f2">' + field('Athlete first name', 'first', 'text', { req: 1 }) + field('Athlete last name', 'last', 'text', { req: 1 }) + '</div><div class="f2">' + field('Boys or girls', 'program', 'select', { req: 1, options: ['Boys', 'Girls'] }) + field('Grade this school year', 'grade', 'select', { req: 1, options: GRADE_OPTS }) + '</div><div class="f2">' + field('Parent email', 'email', 'email', { req: 1, ac: 'email' }) + field('Parent cell', 'phone', 'tel', { ac: 'tel' }) + '</div>', 'Put me on the list', 'You are on the Spring tryout list.') +
        '</div></div></section>';
    };
    var order = past ? [spring, rules, winter] : [rules, winter, spring];
    return top('Tryouts', 'Earn your <em>jersey</em>', 'Tryouts are held for each season. Empire tryouts are not your ordinary tryouts: the gym is full of high energy, uplifting coaches who push every athlete to be the best teammate they can be.') +
      order.map(function (f, i) { return f(i % 2 ? 'sec sec--floor' : 'sec'); }).join('') + band('Not sure where you fit?', 'Find my team', 'teams.html#find');
  };

  P.training = function () {
    return top('Training', 'One coach. <em>Your game.</em>', 'Individual and small group training. Our Directors match each athlete with a coach who connects on a personal level and builds workouts around that player\'s goals.') +
      '<section class="sec bone"><div class="wrap"><div class="head">' + kicker('Individual and private group rates') + '<h2 class="h2">What it <em>costs</em></h2></div><div class="two" style="gap:28px;align-items:start"><div class="rates">' +
      D.rates.map(function (r, i) { return '<button class="rate" type="button" data-rate="' + r.min + '" aria-pressed="' + (i === 0) + '"><span><b>' + r.name + '</b><small>' + r.sub + '</small></span><i>$' + r.each + '</i></button>'; }).join('') +
      '<p class="mute" style="font-size:15px;margin:6px 0 0">Group prices are per athlete.</p></div>' +
      '<div class="calc"><span class="tag">Group size</span><div class="calc__n"><button class="step" type="button" data-step="-1" aria-label="One fewer athlete">-</button><output id="cn">1</output><button class="step" type="button" data-step="1" aria-label="One more athlete">+</button><span class="mute" id="cl">athlete</span></div><div class="calc__out"><div><b id="ce">$80</b><span>Each athlete</span></div><div><b id="ct">$80</b><span>Group total</span></div></div></div></div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + kicker('Get matched') + '<h2 class="h2">Tell us about your <em>game</em></h2><p class="lede" style="margin-top:16px">Fill out the training questionnaire. It tells our staff your goals and the parts of your game you want to work on, so we can pair you with the right coach.</p>' +
      '<div class="slots" style="margin-top:22px"><div class="slot"><b>Weekdays</b><span class="t">4 to 6 PM</span></div><div class="slot"><b>Sat and Sun</b><span class="t">All day</span></div></div><p style="margin-top:16px">' + gymNow() + '</p><p class="mute">Training is at our home gym, ' + D.gym.street + ' ' + D.gym.city + '.</p></div>' +
      form('training', '<div class="f2">' + field('First name', 'first', 'text', { req: 1, ac: 'given-name' }) + field('Last name', 'last', 'text', { req: 1, ac: 'family-name' }) + '</div><div class="f2">' + field('Email', 'email', 'email', { req: 1, ac: 'email' }) + field('Phone', 'phone', 'tel', { ac: 'tel' }) + '</div><div class="f2">' + field('Grade', 'grade', 'select', { options: GRADE_OPTS.concat(['College or older']) }) + field('Experience level', 'level', 'select', { options: ['Just starting', 'Rec or CYO', 'Travel or AAU', 'School team', 'College or pro'] }) + '</div>' + field('What part of your game do you most want to improve?', 'focus', 'textarea'), 'Match me with a coach', 'Your questionnaire is in. A coach will reach out.') +
      '</div></div></section>' +
      '<section class="sec sec--floor" id="performance"><div class="wrap"><div class="gym"><div class="gym__pic">' + img('greene', 'Head Performance Trainer Tykei Greene coaching on the court') + '</div><div>' + kicker('EYA Performance') + '<h2 class="h2">Strength and <em>agility</em></h2><p class="lede" style="margin-top:16px">Coach Tykei Greene, a certified trainer and former professional athlete, builds individual programs around each athlete\'s sport and tracks progress along the way.</p><ul class="list"><li>Strength, agility, endurance and mental resilience.</li><li>Athletes of all ages, from first timers to players getting ready for the next level.</li><li>Sport specific boot camps: short pop up clinics mixing body weight work, strength training and mobility. Stay tuned for dates.</li></ul></div></div></div></section>' +
      band('Questions about training?', 'Contact the office', 'contact.html');
  };
  function wireCalc() {
    var n = 1, cn = document.getElementById('cn'); if (!cn) return;
    function draw() {
      var r = D.rates.filter(function (x) { return n >= x.min && n <= x.max; })[0];
      cn.textContent = n; document.getElementById('cl').textContent = n === 1 ? 'athlete' : 'athletes';
      document.getElementById('ce').textContent = '$' + r.each; document.getElementById('ct').textContent = '$' + r.each * n;
      document.querySelectorAll('[data-rate]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-rate') === r.min ? 'true' : 'false'); });
    }
    document.querySelectorAll('[data-step]').forEach(function (b) { b.addEventListener('click', function () { n = Math.max(1, Math.min(5, n + +b.getAttribute('data-step'))); draw(); }); });
    document.querySelectorAll('[data-rate]').forEach(function (b) { b.addEventListener('click', function () { n = +b.getAttribute('data-rate'); draw(); }); });
  }

  P.clinics = function () {
    var L = D.dribblers;
    return top('Clinics', 'Start <em>young.</em> Stay sharp.', 'Saturday mornings at Empire Gym are for our youngest players: fundamentals, teamwork and sportsmanship.') +
      '<section class="sec"><div class="wrap"><div class="two" style="gap:40px;align-items:start"><div>' + kicker('Basketball skills program') + '<h2 class="h2">Little <em>Dribblers</em></h2><p class="lede" style="margin-top:16px">For ' + L.grades + ' grade. ' + L.day + ', ' + L.time + ' at ' + D.gym.name + '.</p>' +
      '<div class="price"><b>$' + L.price + '</b><span>Per session<br>Reversible included</span></div>' +
      '<div class="slots">' + L.sessions.map(function (s) { var st = sessState(s); return '<div class="sess' + (st === 'done' ? ' done' : '') + '"><span class="sess__n">' + s.n + '</span><b>' + fmt(s.start) + ' to ' + fmt(s.end) + '</b>' + tag(st === 'now' ? 'On now' : st === 'next' ? 'Open' : 'Finished', st !== 'now') + '</div>'; }).join('') + '</div>' +
      '<p class="mute" style="margin:16px 0 20px;font-size:15px">Sessions include built in breaks and holidays. Exact dates are sent when you register.</p><div class="row"><a class="btn" href="register.html?p=dribblers">Register now ' + arrow() + '</a></div></div>' +
      '<img class="flyer" src="img/flyer-dribblers.webp" alt="Little Dribblers basketball skills program flyer" loading="lazy"></div></div></section>' +
      '<section class="sec sec--floor"><div class="wrap"><div class="two">' +
      '<div class="card"><h3>Saturday skills <em>clinics</em></h3><p>Saturday mornings at our home gym in Huntington, for 2nd to 6th grade girls and boys.</p><ul class="list"><li>Coach TJ works on fundamentals, teamwork and sportsmanship.</li><li>Good for beginners and for players sharpening their skills.</li></ul><a class="btn btn--line btn--sm" style="margin-top:16px" href="' + sms(D.office.text) + '">Text the office for dates</a></div>' +
      '<div class="card"><h3>Performance <em>boot camps</em></h3><p>Pop up clinics from EYA Performance, built around the demands of your sport.</p><ul class="list"><li>Agility, power and overall athleticism.</li><li>Short, fast sessions with Coach Tykei.</li></ul><a class="btn btn--line btn--sm" style="margin-top:16px" href="training.html#performance">About Performance</a></div></div></div></section>' +
      gymBlock() + band('Older player? Look at travel teams.', 'See teams', 'teams.html');
  };

  P.staff = function () {
    return top('Staff', 'Coaches who <em>win.</em>', 'Empire is led by two of the brightest basketball minds in the country, Christina Raiti and Derek Klein.') +
      '<section class="sec"><div class="wrap"><div class="people">' + D.directors.map(function (d) {
        return '<article class="person"><div class="person__pic">' + img(d.img, d.name) + '</div><div class="person__b"><span class="person__role">' + d.role + '</span><h3>' + d.name + '</h3><ul>' + d.short.concat(d.more).map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><a class="mail" href="mailto:' + d.email + '">' + d.email + '</a></div></article>';
      }).join('') + '</div><div class="crew">' + D.crew.map(function (c) { return '<article class="person"><div class="person__pic">' + img(c.img, c.name, true) + '</div><div class="person__b"><span class="person__role">' + c.role + '</span><h3>' + c.name + '</h3></div></article>'; }).join('') + '</div></div></section>' +
      '<section class="sec bone"><div class="wrap"><div class="head head--split"><div>' + kicker('Why we coach') + '<h2 class="h2">Building the future <em>Empire</em> generation</h2></div><p class="lede">Our goal is to mold hard working, coachable individuals by giving our athletes a high quality coaching and training experience. Empire runs year round Basketball, Softball and Performance training.</p></div>' +
      '<div class="pillars" style="border-color:rgba(21,19,15,.2)">' + D.pillars.map(function (p) { return '<div class="pillar" style="border-color:rgba(21,19,15,.2)"><b style="color:var(--gold-lo)">' + p.charAt(0) + '</b><span>' + p + '</span></div>'; }).join('') + '</div></div></section>' +
      band('Train with this staff', 'Training', 'training.html');
  };

  P.contact = function () {
    return top('Contact', 'Talk to <em>Empire</em>', 'Text, call or email the Empire office.') +
      '<section class="sec"><div class="wrap"><div class="two" style="gap:44px;align-items:start"><div>' +
      '<a class="big-link" href="' + sms(D.office.text) + '"><small>TEXT</small>' + D.office.text + '</a>' +
      '<a class="big-link" href="' + tel(D.office.phone) + '"><small>OFFICE</small>' + D.office.phone + '</a>' +
      '<a class="big-link" style="font-size:clamp(20px,3.6vw,34px)" href="mailto:' + D.office.email + '"><small>EMAIL</small>' + D.office.email + '</a>' +
      '<a class="big-link" style="font-size:clamp(28px,5vw,48px)" href="' + D.gym.map + '" target="_blank" rel="noopener"><small>EMPIRE GYM</small>' + D.gym.street + ' ' + D.gym.city + '</a>' +
      '<div class="row" style="margin-top:22px"><a class="btn btn--line btn--sm" href="' + D.links.instagram + '" target="_blank" rel="noopener">Instagram</a><a class="btn btn--line btn--sm" href="' + D.links.facebook + '" target="_blank" rel="noopener">Facebook</a><a class="btn btn--line btn--sm" href="' + D.links.shop + '" target="_blank" rel="noopener">Shop Empire</a></div></div>' +
      '<div>' + kicker('Send a message') + form('contact', '<div class="f2">' + field('First name', 'first', 'text', { req: 1, ac: 'given-name' }) + field('Last name', 'last', 'text', { req: 1, ac: 'family-name' }) + '</div><div class="f2">' + field('Email', 'email', 'email', { req: 1, ac: 'email' }) + field('Phone', 'phone', 'tel', { ac: 'tel' }) + '</div>' + field('What are you interested in?', 'topic', 'select', { options: ['Travel teams', 'Tryouts', 'Individual or small group training', 'Little Dribblers or clinics', 'EYA Performance', 'Something else'] }) + field('Message', 'message', 'textarea'), 'Send message', 'Thank you for reaching out.') + '</div></div></div></section>' + gymBlock();
  };

  /* ---------- go ---------- */
  window.EYA_H = { D: D, day: day, fmt: fmt, today: today, tel: tel, sms: sms, img: img, kicker: kicker, tag: tag, ord: ord, arrow: arrow, top: top, band: band, field: field, form: form, gymBlock: gymBlock, COURT: COURT, MONTHS: MONTHS, GRADE_OPTS: GRADE_OPTS };
  Object.keys(X.pages).forEach(function (k) { P[k] = X.pages[k]; });
  var body = (P[page] || P.home)();
  if (X.after[page]) { var cut = body.lastIndexOf('<section class="band">'); body = cut > 0 ? body.slice(0, cut) + X.after[page]() + body.slice(cut) : body + X.after[page](); }
  app.innerHTML = header() + '<main id="main">' + body + '</main>' + footer();
  document.querySelectorAll('h1,h2,h3,.big,.tool b,.num span,.menu__more a,.more__box a,.ft__links a').forEach(function (el) { if (/Shoot-a-Thon/i.test(el.innerHTML)) el.innerHTML = el.innerHTML.replace(/Shoot-a-Thon/gi, function (m) { return m.replace(/-/g, '\u2011'); }); });
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-grade]'); if (!a) return; var c = document.querySelector('[data-pick="gr"] [data-v="' + a.getAttribute('data-grade') + '"]'); if (c) c.click(); });
  var mq = window.matchMedia('(min-width: 600px)'); document.querySelectorAll('.ft__grp').forEach(function (d) { if (mq.matches) d.open = true; });
  X.init.forEach(function (f) { f(page); });
  (function () {
    var b = document.getElementById('ftApp'), tip = document.getElementById('ftAppTip'), ask = null;
    if (!b || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ask = e; b.hidden = false; });
    if (ios || window.matchMedia('(pointer: coarse)').matches) b.hidden = false;
    b.addEventListener('click', function () {
      if (ask) { ask.prompt(); ask = null; return; }
      tip.textContent = ios ? 'In Safari, tap the Share button, then Add to Home Screen.' : 'Open your browser menu, then tap Add to Home screen or Install app.';
    });
  })();
  var menu = document.getElementById('menu');
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (menu.classList.contains('open')) { menu.classList.remove('open'); document.body.style.overflow = ''; } document.querySelectorAll('details.more[open]').forEach(function (d) { d.open = false; }); });
  document.addEventListener('click', function (e) { document.querySelectorAll('details.more[open]').forEach(function (d) { if (!d.contains(e.target) || e.target.closest('.more__box a')) d.open = false; }); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-menu]'); if (!b) return;
    var open = b.getAttribute('data-menu') === 'open'; menu.classList.toggle('open', open); document.body.style.overflow = open ? 'hidden' : '';
  });
  wireFinder(); wireForms(); wireCalc();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();

/* Empire Basketball sample: Parent FAQ. Every answer comes from the club's own site, flyers and posts
   (window.EYA data files plus the program facts the office publishes). Season fees are not public. */
(function () {
  var X = window.EYA_X, D = window.EYA;
  if (!X || !D) return;

  function H() { return window.EYA_H; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p(t) { return '<p>' + t + '</p>'; }
  function ul(list) { return '<ul>' + list.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function out(href, t) { return '<a href="' + href + '" target="_blank" rel="noopener">' + t + '</a>'; }
  function btns(list) { return '<div class="row faq-a__row">' + list.join('') + '</div>'; }
  function btn(href, t, line, ext) { return '<a class="btn btn--sm' + (line ? ' btn--line' : '') + '" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>'; }

  function sessState(s, h) { var t = h.today(); return t < h.day(s.start) ? 'next' : t > h.day(s.end) ? 'done' : 'now'; }
  function gymNow(h) {
    var parts = {};
    try { new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { return ''; }
    var wk = parts.weekday === 'Sat' || parts.weekday === 'Sun', hr = +parts.hour % 24;
    if (wk) return h.tag('Coaches are in the gym today');
    if (hr >= 16 && hr < 18) return h.tag('Coaches are in the gym right now');
    if (hr < 16) return h.tag('Next gym hours: today, 4 to 6 PM', true);
    return h.tag(parts.weekday === 'Fri' ? 'Next gym hours: Saturday, all day' : 'Next gym hours: tomorrow, 4 to 6 PM', true);
  }

  /* Each question: [question, answer html, extra search words (not shown)] */
  function sections(h) {
    var w = D.winterTryout, past = h.today() > h.day(w.date), L = D.dribblers, o = D.office, g = D.gym;
    var springTba = (D.tba || []).filter(function (e) { return /spring/i.test(e.name) && /tryout/i.test(e.name); })[0];
    var text = btn(h.sms(o.text), 'Text ' + o.text), call = btn(h.tel(o.phone), 'Call ' + o.phone, 1), map = btn(g.map, 'Directions', 1, 1);
    var rates = D.rates.map(function (r) { return '<b>' + r.name + ', ' + r.sub.charAt(0).toLowerCase() + r.sub.slice(1) + ':</b> $' + r.each + (r.min > 1 ? ' per athlete' : ''); });
    var sessions = L.sessions.map(function (s) { var st = sessState(s, h); return '<b>Session ' + s.n + ':</b> ' + h.fmt(s.start) + ' to ' + h.fmt(s.end) + (st === 'now' ? ' <span class="faq-on">On now</span>' : st === 'done' ? ' (finished)' : ''); });
    var girlsDir = D.directors.filter(function (d) { return /girls/i.test(d.role); })[0], boysDir = D.directors.filter(function (d) { return /boys/i.test(d.role); })[0];

    return [
      { id: 'tryouts', chip: 'Tryouts', title: 'Tryouts', qs: [
        ['When are tryouts?', p('Tryouts are held for each season: Fall, Winter and Spring/Summer.') + p((past ? 'Winter tryouts were held ' : 'Winter tryouts are ') + w.label + ' at ' + g.name + '. Spring 2027 dates are not posted yet' + (springTba ? '. They are ' + springTba.when.charAt(0).toLowerCase() + springTba.when.slice(1) : '') + '.') + btns([btn('tryouts.html#spring', 'Get on the Spring list')]), 'dates schedule season'],
        ['My son made the Fall team. Does he try out for Winter?', p('No. Boys on a Fall roster can play Winter without trying out again. It is a choice, not a requirement. Winter tryouts are for new players.'), 'boys fall winter roster'],
        ['Does everyone try out for Spring?', p('Yes. Every athlete tries out for the Spring travel season, boys and girls, current players and new ones.'), 'spring summer returning'],
        ['How much is a tryout?', p('$' + w.fee + '. It includes a practice jersey.'), 'cost price fee pay jersey'],
        ['Do we need to register before tryouts?', p('Yes. All athletes must pre-register online before they come. It keeps check in quick.'), 'sign up registration online form pre register'],
        ['How do we find out if my child made a team?', p('Tryout results go out by email, so register with an email address you check.'), 'results email roster made the team cut'],
        [(past ? 'What were' : 'What are') + ' the Winter tryout times?', p('Boys, 2nd to 8th grade, at ' + g.name + ', ' + g.street + ' Huntington:') + ul(w.slots.map(function (s) { return '<b>' + esc(s.who) + ':</b> ' + s.time; })), 'slots time grade where location']
      ] },
      { id: 'teams', chip: 'Teams', title: 'Teams and practice', qs: [
        ['What grades have travel teams?', p('Boys teams start in 2nd grade and girls teams start in 4th grade. Both go through high school. Younger players start with Little Dribblers.'), 'age kindergarten high school boys girls'],
        ['How often do teams practice?', ul(['<b>Boys:</b> twice a week.', '<b>Girls, 4th and 5th grade:</b> once a week.', '<b>Girls, 6th grade and up:</b> twice a week.']), 'practice schedule nights week'],
        ['Where are practices?', p('Practices are in both Nassau and Suffolk counties. Our home gym is ' + g.name + ', ' + g.street + ' ' + g.city + '.') + btns([map]), 'location gym nassau suffolk huntington'],
        ['How do the seasons work?', ul(D.seasons.map(function (s) { return '<b>' + esc(s.name) + ':</b> ' + esc(s.text); })), 'fall winter spring summer year round'],
        ['How do the girls seasons work?', p('Girls in 4th to 6th grade play one combined Fall/Winter season. Girls in 7th grade through high school play a standard Fall season. Every girl tries out for Spring.'), 'girls fall winter combined'],
        ['Why is the team called "5th Grade Pursoo"?', p('Teams are named for their head coach. 5th Grade Pursoo is Coach Pursoo\'s 5th grade team.'), 'team name coach'],
        ['Where do teams play?', p('Local leagues and tournaments. As teams get older, they travel through the tri-state area. Circuits include ' + D.circuits.slice(0, 6).join(', ') + ' and more.'), 'tournaments leagues travel games circuit'],
        ['Are games filmed?', p('Yes. Games are filmed on BallerCam and BallerTV so players can study their game and get seen. Empire families get 15% off a BallerCam with code <b>EMPIREVIP</b>.'), 'video film ballercam ballertv discount code']
      ] },
      { id: 'gear', chip: 'Uniforms', title: 'Uniforms and gear', qs: [
        ['Do we need to buy a new uniform?', p('If your player was on an Empire team from Spring 2025 or later, you already have the current uniform. If not, you need a new one.'), 'uniform jersey new buy'],
        ['What sizes do jerseys and shorts come in?', '<div class="faq-sizes">' + ['YM', 'YL', 'AS', 'AM', 'AL', 'AXL'].map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' + p('Youth medium and large, then adult small through XL.'), 'size sizes shorts jersey youth adult uniform'],
        ['Where do we buy Empire gear?', p('The Empire team store is on BSN Sideline.') + btns([btn(D.links.shop, 'Shop Empire', 0, 1)]), 'store shop apparel bsn sideline merch uniform clothes'],
        ['Does the tryout come with anything?', p('Yes. The $' + w.fee + ' tryout fee includes a practice jersey.'), 'practice jersey']
      ] },
      { id: 'little', chip: 'Little ones', title: 'Little ones', qs: [
        ['What is Little Dribblers?', p('A basketball skills program for ' + L.grades + ' grade. ' + L.day + ', ' + L.time.replace(':00 to ', ' to ').replace(':00 AM', ' AM') + ', at ' + g.name + '.'), 'kindergarten first grade young beginner'],
        ['How much is Little Dribblers?', p('$' + L.price + ' per session. A reversible jersey is included.'), 'cost price fee reversible'],
        ['When are the Little Dribblers sessions?', p('Four sessions run from September to June:') + ul(sessions) + btns([btn(D.links.clinicForm, 'Register', 0, 1)]), 'dates session register'],
        ['Are there clinics for older kids?', p('Yes. Saturday morning skills clinics are for girls and boys in 2nd to 6th grade at ' + g.name + '. Text the office for dates.') + btns([text]), 'clinic saturday skills'],
        ['My kindergartner wants to be on a team. Where do we start?', p('Start with Little Dribblers. Boys travel teams start in 2nd grade and girls teams in 4th grade.'), 'kindergarten first grade team start']
      ] },
      { id: 'training', chip: 'Training', title: 'Training', qs: [
        ['Do you offer private training?', p('Yes. Individual and small group training is open to every grade.') + btns([btn('training.html', 'Training page')]), 'private lessons one on one small group'],
        ['How much is training?', ul(rates) + p('Group prices are per athlete.'), 'cost price rates fee'],
        ['When are coaches in the gym?', ul(['<b>Monday to Friday:</b> 4 to 6 PM', '<b>Saturday and Sunday:</b> all day']) + '<p class="faq-live">' + gymNow(h) + '</p>', 'hours open times weekday weekend stop by'],
        ['How do we get started?', p('Fill out the training questionnaire on the Training page so the staff can match your player with the right coach, or text the office.') + btns([btn('training.html', 'Training questionnaire'), text]), 'sign up questionnaire coach match'],
        ['Is there strength and agility training?', p('Yes, through EYA Performance with Head Performance Trainer Tykei Greene.') + btns([btn('training.html#performance', 'EYA Performance', 1)]), 'strength speed agility performance conditioning']
      ] },
      { id: 'money', chip: 'Money', title: 'Money', qs: [
        ['How much is a season?', p('Season fees are shared at tryouts.'), 'cost price fee season team dues pay'],
        ['What do the other programs cost?', ul(['<b>Tryout:</b> $' + w.fee + ', practice jersey included', '<b>Little Dribblers:</b> $' + L.price + ' per session, reversible included', '<b>Training:</b> ' + D.rates.map(function (r) { return '$' + r.each + (r.min > 1 ? ' each for ' + r.min + ' to ' + r.max : ' individual'); }).join(', '), '<b>Season fees:</b> shared at tryouts']), 'cost price fee list'],
        ['Does Empire help families with costs?', p('Yes, through the Empire Athletics Foundation. It helps families who need it, funds scholarships for Empire players moving on to the next level, and keeps fees down. Fundraising let Empire cut seasonal player fees by 10%.') + btns([btn('foundation.html', 'The Foundation', 1)]), 'scholarship financial help aid foundation discount'],
        ['What is the Shoot-a-Thon?', p('The Foundation\'s big fundraiser, held every spring at ' + g.name + ' since April 2023 in memory of Coach Brandon Wilson. The first one raised more than $80,000. The 5th Annual is in spring 2027. The date is not set yet.') + btns([btn('shootathon.html', 'See the board'), btn(D.links.foundation, 'Give to the Foundation', 1, 1)]), 'fundraiser donate foundation free throw']
      ] },
      { id: 'contact', chip: 'Contact', title: 'Contact', qs: [
        ['What is the fastest way to reach Empire?', p('Text the office at ' + o.text + '. You can also call the office at ' + o.phone + ' or email ' + o.email + '.') + btns([text, call, btn('mailto:' + o.email, 'Email the office', 1)]), 'phone text call email office'],
        ['Where is the gym?', p(g.name + ', ' + g.street + ' ' + g.city + '.') + btns([map]), 'address directions location huntington'],
        ['Who runs the boys and girls programs?', ul([girlsDir ? '<b>Girls:</b> ' + esc(girlsDir.name) + ', ' + esc(girlsDir.email) : '', boysDir ? '<b>Boys:</b> ' + esc(boysDir.name) + ', ' + esc(boysDir.email) : ''].filter(Boolean)) + btns([girlsDir ? btn('mailto:' + girlsDir.email, 'Email Coach Raiti', 1) : '', boysDir ? btn('mailto:' + boysDir.email, 'Email Coach Klein', 1) : '', btn('staff.html', 'Meet the staff', 1)]), 'director raiti klein coach staff email']
      ] }
    ];
  }

  X.pages.faq = function () {
    var h = H(), S = sections(h), n = 0;
    S.forEach(function (s) { n += s.qs.length; });
    return h.top('Parent FAQ', 'Questions, <em>answered</em>', 'What Empire parents ask most, from tryouts to uniforms. Search, or tap a section.') +
      '<section class="sec"><div class="wrap faq"><div class="faq__side">' +
      '<div class="fld faq-search"><label for="faqQ">Search the questions</label><input id="faqQ" type="search" placeholder="Try uniform, Spring or price" autocomplete="off" enterkeyhint="search"></div>' +
      '<p class="count" id="faqCount" aria-live="polite">' + n + ' questions</p>' +
      '<nav class="faq-chips" aria-label="FAQ sections">' + S.map(function (s) { return '<a href="#faq-' + s.id + '">' + s.chip + '<span>' + s.qs.length + '</span></a>'; }).join('') + '</nav></div>' +
      '<div class="faq__main">' + S.map(function (s) {
        return '<section class="faq-sec" id="faq-' + s.id + '" aria-labelledby="faq-' + s.id + '-h"><h2 class="faq-sec__h" id="faq-' + s.id + '-h">' + s.title + '</h2>' + s.qs.map(function (q) {
          return '<details class="faq-q" data-k="' + esc(q[2] || '') + '"><summary>' + esc(q[0]) + '</summary><div class="faq-a">' + q[1] + '</div></details>';
        }).join('') + '</section>';
      }).join('') +
      '<div class="faq-none" id="faqNone" hidden><b>No question matches that.</b><p>Text the office and a real person will answer.</p><div class="row">' + btn(h.sms(D.office.text), 'Text ' + D.office.text) + '</div></div>' +
      '</div></div></section>' +
      h.band('Still have a question? Text the office.', 'Text ' + D.office.text, h.sms(D.office.text));
  };

  function wire() {
    var q = document.getElementById('faqQ'); if (!q) return;
    var items = [].slice.call(document.querySelectorAll('.faq-q')), secs = [].slice.call(document.querySelectorAll('.faq-sec'));
    var count = document.getElementById('faqCount'), none = document.getElementById('faqNone');
    function norm(s) { return String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9$%]+/g, ' '); }
    items.forEach(function (d) { d._s = ' ' + norm(d.textContent + ' ' + d.getAttribute('data-k')) + ' '; });
    function run() {
      var words = norm(q.value).split(' ').filter(Boolean), hits = 0;
      items.forEach(function (d) { d._hit = words.every(function (w) { return d._s.indexOf(w) >= 0; }); if (d._hit) hits++; });
      var auto = words.length > 0 && hits <= 6;
      items.forEach(function (d) {
        d.hidden = !d._hit;
        if (d._hit && auto && !d.open) { d.open = true; d.setAttribute('data-auto', ''); }
        else if ((!d._hit || !auto) && d.hasAttribute('data-auto')) { d.open = false; d.removeAttribute('data-auto'); }
      });
      secs.forEach(function (s) { s.hidden = !s.querySelector('.faq-q:not([hidden])'); });
      count.textContent = words.length ? hits + (hits === 1 ? ' answer' : ' answers') + ' for "' + q.value.trim() + '"' : items.length + ' questions';
      none.hidden = hits > 0;
    }
    q.addEventListener('input', run);
    q.addEventListener('search', run);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); q.blur(); } });
    document.querySelector('.faq-chips').addEventListener('click', function (e) { if (e.target.closest('a') && q.value) { q.value = ''; run(); } });
  }

  X.init.push(function (page) { if (page === 'faq') wire(); });
})();

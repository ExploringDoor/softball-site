/* Indiana Gators Fastpitch sample site: remaining pages and start up. */
(function () {
  var I = window.__IG, P = I.P, D = I.D, C = I.C, esc = I.esc, sec = I.sec, hd = I.hd, eyebrow = I.eyebrow, phead = I.phead, big = I.big, pic = I.pic, flyer = I.flyer, smp = I.smp, money = I.money, ini = I.ini, tel = I.tel, field = I.field, select = I.select, note = I.note, flow = I.flow, cta = I.cta;
  var PF = [['player', 'Player name', 'text', 'required autocomplete="off"'], ['age', 'Age group', 'select', ['8U', '10U', '12U', '14U', '16U', '18U']], ['parent', 'Parent or guardian', 'text', 'required autocomplete="off"'], ['phone', 'Mobile', 'tel', 'required autocomplete="off"'], ['email', 'Email', 'email', 'required autocomplete="off"']];

  P.players = function () {
    var ps = I.hsPlayers(), yrs = ['2027', '2028', '2029', '2030'];
    ps.sort(function (a, b) { return a.gy === b.gy ? (a.name.split(' ').pop() < b.name.split(' ').pop() ? -1 : 1) : (a.gy < b.gy ? -1 : 1); });
    var tsel = D.teams.filter(function (t) { return t.age !== '14U'; });
    return phead('Players board', ps.length + ' high school Gators, classes of 2027 to 2030. Built for college coaches on a phone.', 'For college coaches') +
      sec('', '<div class="filters"><div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All</button>' + yrs.map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + '</button>'; }).join('') + '</div>' +
        '<div class="two two--f"><div class="fld"><label for="q">Search a name</label><input id="q" type="search" placeholder="Type a name" autocomplete="off"></div><div class="fld"><label for="fpos">Position</label><select id="fpos"><option value="">Any position</option>' + ['P', 'C', '1B', '2B', '3B', 'SS', 'OF', 'UTL'].map(function (p) { return '<option>' + p + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="fld"><label for="fteam">Team</label><select id="fteam"><option value="">Every team</option>' + tsel.map(function (t) { return '<option value="' + t.id + '">' + esc(t.name) + '</option>'; }).join('') + '</select></div></div>' +
        '<p class="count" id="count" aria-live="polite"></p><div class="board" id="board">' + ps.map(function (p) {
          var c = I.commitOf(p.name), pos = p.pos.join(' ');
          return '<a class="pl" href="team.html?t=' + p.team.id + '" data-y="' + p.gy + '" data-t="' + p.team.id + '" data-p=" ' + pos.replace(/\b(LF|CF|RF)\b/g, 'OF').replace(/\bINF\b/g, '') + ' " data-s="' + esc(p.name.toLowerCase()) + '"><span class="pl__n">' + (p.num ? '#' + esc(p.num) : ini(p.name)) + '</span><span class="pl__b"><b>' + esc(p.name) + '</b><i>' + p.gy + ' &middot; ' + (p.pos.slice(0, 3).join(', ') || 'Position to come') + '</i><small>' + esc(p.team.name) + '</small>' + (c ? '<em>' + esc(c[2]) + '</em>' : '') + '</span></a>';
        }).join('') + '</div><p class="fine" id="none" hidden>No player matches. Try a different filter.</p>' +
        '<p class="fine">Names, numbers, classes and positions are as each player lists them on the club\'s public SportsRecruits page, read December 24, 2026. No photos, schools or contact details are shown for players.</p>') +
      sec('sec--pale', '<div class="split"><div>' + eyebrow('Recruiting pages') + '<h2>One page per player</h2><p>On the live site every card opens that player\'s own page: measurables, video, schedule and her coach\'s contact. Here is one filled with made up details so you can see it.</p><a class="btn btn--blue" href="player.html">Open the Sample Player page</a></div><div>' + big('fac-drill', '', '4/3') + '</div></div>') + cta();
  };

  P.player = function () {
    var meas = [['Overhand velocity', '61 mph'], ['Home to first', '2.9 sec'], ['Exit velocity', '68 mph'], ['Pop time', '1.9 sec']];
    return phead('Sample Player', 'Class of 2028 &middot; SS, 2B &middot; Gators Premier 16U', 'Recruiting page ' + smp('Sample page')) +
      sec('', '<p class="banner">' + smp() + ' This is a made up player to show the layout. No real Gator is shown on this page.</p><div class="split split--top"><div><div class="pcard"><span class="mono mono--xl">SP</span><div><b>#00 Sample Player</b><i>Bats R, throws R</i><i>Indiana Gators Fastpitch</i></div></div>' +
        '<h3 class="h3">Measurables ' + smp() + '</h3><div class="meas">' + meas.map(function (m) { return '<div><b>' + m[1] + '</b><span>' + m[0] + '</span></div>'; }).join('') + '</div>' +
        '<h3 class="h3">Video ' + smp() + '</h3><div class="empty"><b>Skills video goes here</b><p>A link to her hitting, fielding and game clips. Nothing plays by itself.</p></div></div>' +
        '<div><h3 class="h3 h3--first">About ' + smp() + '</h3><p>Three or four plain sentences from the player: what she plays, what she wants to study, and what kind of program she is looking for.</p>' +
        '<h3 class="h3">Where to see her ' + smp() + '</h3><ul class="wk">' + D.sampleWeekend.map(function (g) { return '<li><b>' + g[0] + '</b><span>' + g[1] + '</span><i>' + g[2] + '</i></li>'; }).join('') + '</ul>' +
        '<h3 class="h3">Coach contact</h3><p>College coaches reach players through the club. ' + C.director + ', Director: <a href="' + tel(C.phone) + '">' + C.phone + '</a>, <a href="mailto:' + C.email + '">' + C.email + '</a>.</p>' +
        '<div class="row"><a class="btn btn--blue" href="players.html">Back to the board</a></div></div></div>') + cta();
  };

  P.commits = function () {
    return phead('Commits and alumni', 'Gators playing college softball, and current Gators who have made their choice.', 'Next level', big('three-teams', 'ph__pic', '1536/1140')) +
      sec('', hd('Alumni', D.alumni.length + ' Gators in college softball', 'Florida, Indiana, Purdue, Butler, Illinois, Louisville, Virginia Tech, Pitt and more.') +
        '<div class="fld fld--search"><label for="q">Search a name or college</label><input id="q" type="search" placeholder="Try Indiana or Butler" autocomplete="off"></div>' +
        '<div class="agrid" id="agrid">' + D.alumni.map(I.alumCard).join('') + '</div><p class="fine" id="none" hidden>No match. Try a different name.</p>' +
        '<p class="fine">Photos are official roster headshots from each player\'s college athletics site. Names come from college roster bios that name the Indiana Gators, the club\'s own posts, and the club\'s public SportsRecruits commitments page. Class years are for the 2027 season. The club checks every name before launch.</p>') +
      sec('sec--pale', hd('Committed', D.commits.length + ' current Gators with a college home', 'Classes of 2027 and 2028, as each player lists it on the club\'s SportsRecruits page.') +
        '<div class="chips" id="chips" role="group" aria-label="Filter by class"><button class="chip" aria-pressed="true" data-y="">All ' + D.commits.length + '</button>' + ['2027', '2028'].map(function (y) { return '<button class="chip" aria-pressed="false" data-y="' + y + '">' + y + ' (' + D.commits.filter(function (c) { return c[1] === y; }).length + ')</button>'; }).join('') + '</div>' +
        '<div class="cgrid" id="cgrid">' + D.commits.map(I.commitCard).join('') + '</div>') +
      sec('sec--blue', '<div class="split"><div>' + eyebrow('Reach') + '<h2>' + D.connections.total + ' college programs</h2><p>That is how many college softball programs have connected with Gators players on SportsRecruits, the recruiting platform the club uses.</p></div><div class="nums"><div><b>' + D.connections.d1 + '</b><span>NCAA Division I</span></div><div><b>' + D.connections.d2 + '</b><span>NCAA Division II</span></div><div><b>' + D.connections.d3 + '</b><span>NCAA Division III</span></div><div><b>' + D.connections.other + '</b><span>NAIA and junior college</span></div></div></div>') + cta();
  };

  P.schedule = function () {
    var up = D.events.filter(function (e) { return e.kind === 'up'; }), past = D.events.filter(function (e) { return e.kind === 'past'; });
    return phead('Schedule and results', 'What is coming up, what the Gators have won, and where they have been.', '2026-27') +
      sec('', hd('Coming up', 'On the calendar') + '<div class="evs">' + up.map(I.evRow).join('') + '</div><p class="fine">The club has not posted 2027 tryout or tournament dates yet. They show up here the day they are set.</p>') +
      sec('sec--pale', hd('Results', 'Titles and top finishes', 'From public USSSA team pages, 2024-25 through fall 2026. These are highlights, not every result.') +
        '<ul class="rlist rlist--2">' + D.headlines.map(function (h) { return I.resRow([h[0], h[1], h[2] + ', ' + h[3], h[4]]); }).join('') + '</ul>' +
        '<h3 class="h3">By team</h3><div class="rteams">' + I.allTeams().filter(function (t) { var r = t.roster ? t.res : t; return r && r.hi && r.hi.length; }).map(function (t) { var r = t.roster ? t.res : t; return '<a class="rt" href="team.html?t=' + t.id + '"><b>' + esc(t.name) + '</b><span>' + r.hi.filter(function (x) { return /champ/i.test(x[0]); }).length + ' titles shown' + (r.rec.length ? ' &middot; ' + r.rec[0][1] + ' in ' + r.rec[0][0] : '') + '</span></a>'; }).join('') + '</div>' +
        '<p class="fine">' + D.oldTitles + '</p>', 'results') +
      sec('', hd('Honors', 'Named among the Midwest\'s best') + '<div class="hon">' + D.honors.map(function (h) { return '<div class="hon__c"><i>' + h[0] + '</i><b>' + h[1] + '</b><span>' + h[2] + '</span></div>'; }).join('') + '</div><p class="fine">Lists are alphabetical, not ranked. The club shared them on its Facebook page in January 2026.</p>', 'honors') +
      sec('sec--pale', '<div class="split split--top"><div>' + hd('This season', 'Already played') + '<div class="evs">' + past.map(I.evRow).join('') + '</div></div><div>' + hd('Fall 2025', 'A Gators Premier fall', 'The 16U Smith fall schedule the club posted in August 2025.') + '<ul class="wk">' + D.fall25.map(function (g) { return '<li><b>' + g[0] + '</b><span>' + g[1] + '</span><i>' + g[2] + '</i></li>'; }).join('') + '</ul>' + flyer('fall-schedule', 'See the club\'s graphic') + '</div></div>') + cta();
  };

  P.tryouts = function () {
    var t = I.team(I.qs('t'));
    var cb = D.combine;
    return phead('Tryouts and Combine', 'Tell the club about your player. 8U through 18U.', 'Join the Gators') +
      sec('', '<div class="split split--top"><form class="form sample-form" id="tryForm" novalidate><h2>Tryout sign up</h2><p>The club has not posted 2027-28 tryout dates. Sign up here and a coach reaches out when they are set.</p>' +
        '<div class="step"><b>1</b><span>Age group for 2027-28</span></div>' + I.seg('t_age', ['8U', '10U', '12U', '14U', '16U', '18U'], 'Age group', 3) +
        '<div class="step"><b>2</b><span>Player</span></div><div class="two">' + field('t_player', 'Player name', 'text', 'required autocomplete="off"') + field('t_grad', 'Grad year', 'text', 'inputmode="numeric" maxlength="4" autocomplete="off"') + select('t_pos', 'Main position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Utility']) + select('t_team', 'Team you are asking about', ['Not sure yet'].concat(I.allTeams().map(function (x) { return x.name; }))) + '</div>' +
        '<div class="step"><b>3</b><span>Parent or guardian</span></div><div class="two">' + field('t_parent', 'Name', 'text', 'required autocomplete="off"') + field('t_phone', 'Mobile', 'tel', 'required autocomplete="off"') + field('t_email', 'Email', 'email', 'required autocomplete="off"') + field('t_club', 'Current team, if any', 'text', 'autocomplete="off"') + '</div>' +
        '<button class="btn btn--orange btn--wide" type="submit">Send tryout sign up</button>' + note() + '</form>' +
        '<div>' + big('fac-wall', '', '4/5', '50% 40%') + '<h3 class="h3">Or just call</h3><p>' + C.director + ', Director<br><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>') +
      sec('sec--blue', '<div class="split split--top"><div>' + eyebrow('Gators Combine') + '<h2>Every Gator, measured</h2><p>The club runs its own combine each November at ' + cb.where + ', ' + cb.addr + '. Older players go by grad year, younger players by age group.</p>' + flyer('combine', 'See the club\'s flyer').replace('class="lnk"', 'class="lnk lnk--on"') + '<p class="fine fine--on">Times below are from the 2026 flyer on the club\'s site. Earlier combines ran in November 2022 and 2023.</p></div><div class="cb">' + cb.days.map(function (d) { return '<div class="cb__d"><h3>' + d[0] + '</h3><ul>' + d[1].map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ul></div>'; }).join('') + '</div></div>', 'combine') +
      sec('', hd('Questions', 'Before you come') + '<div class="faq">' + D.faq.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div>') +
      (t ? '<script type="application/json" id="pre">' + JSON.stringify(t.name) + '<\/script>' : '');
  };

  P.register = function () {
    return phead('Register', 'Made the team? This is where a family finishes up.', 'Players ' + smp('Sample flow')) +
      sec('', '<div class="split split--top"><form class="form sample-form" id="regForm" novalidate><h2>Player</h2><div class="two">' + field('r_player', 'Player name', 'text', 'required autocomplete="off"') + field('r_dob', 'Date of birth', 'date', 'required') + select('r_team', 'Team', I.allTeams().map(function (t) { return t.name; })) + field('r_num', 'Number wanted', 'text', 'maxlength="2" inputmode="numeric" autocomplete="off"') + select('r_top', 'Jersey size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL']) + select('r_bot', 'Pant size', ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L']) + '</div><h2>Parent or guardian</h2><div class="two">' + field('r_parent', 'Name', 'text', 'required autocomplete="off"') + field('r_phone', 'Mobile', 'tel', 'required autocomplete="off"') + field('r_email', 'Email', 'email', 'required autocomplete="off"') + field('r_ec', 'Emergency contact', 'text', 'autocomplete="off"') + '</div><label class="chk"><input type="checkbox" required> <span>I have read the club\'s player and parent agreement.</span></label><button class="btn btn--orange btn--wide" type="submit">Finish registration</button>' + note() + '<p class="fine">No payment is taken on this sample and there are no card boxes. The club sets its own fees; none are posted publicly, so none are shown here.</p></form>' +
        '<div>' + big('org-sit', '', '4/3') + '<h3 class="h3">What the live version does</h3><ul class="ticks"><li>Each family registers once and picks the team they made</li><li>Coaches see their roster fill in as families finish</li><li>Uniform sizes and numbers go to one list for ordering</li><li>The club can take fees by card or keep collecting them its own way</li></ul></div></div>');
  };

  P.facility = function () {
    var ids = ['fac-cages', 'fac-wall', 'fac-pitch', 'fac-nets', 'fac-tunnel', 'fac-above', 'fac-room', 'fac-group', 'fac-site-2', 'camp-turf', 'fac-box', 'fac-above-2'];
    return phead('Full Circle Sports', 'The Gators\' indoor training facility in Monrovia. Open to Gator teams and non-Gator members.', 'Our home', big('fac-floor', 'ph__pic', '4/3')) +
      sec('', '<div class="split"><div>' + eyebrow('What is inside') + '<h2>Turf, tunnels and lanes under one roof</h2><p>All of our indoor training takes place at Full Circle Sports. The facility is available for Gator teams and non-Gator members to practice, rent pitching lanes, and take skills clinics and professional lessons.</p><ul class="ticks">' + D.skills.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="fine">Hitting tunnels are 12 feet wide, 55 feet long and 18 feet high, per the facility\'s booking page.</p><div class="row"><a class="btn btn--orange" href="training.html">Lessons and workouts</a><a class="btn btn--line" href="' + C.map + '" target="_blank" rel="noopener">Directions</a></div></div><div>' + big('fac-wall-2', '', '4/3') + '</div></div>') +
      sec('sec--pale', hd('Look around', 'Inside the building', 'Photos from the club\'s own pages. Tap one to open it.') + '<div class="pgrid">' + ids.map(function (id) { return pic(id, '', '4/3'); }).join('') + '</div>') +
      sec('', '<div class="split split--top"><div>' + hd('Rent it', 'Lanes, cages and team practice') + '<ul class="price"><li><span>Pitching area rental<i>One lane, one pitcher, one hour</i></span><b>$15</b></li><li><span>Cage rental, 5 pack<i>Prepaid</i></span><b>$100</b></li><li><span>Team practice on the turf<i>Gator and non-Gator teams</i></span><b>Call</b></li><li><span>Conference room<i>Meetings and team sessions</i></span><b>Call</b></li></ul><p class="fine">Prices are from the facility\'s public Bookeo booking page, read December 24, 2026.</p></div><div>' + hd('Find us', C.addr1) + '<p>' + C.addr2 + '</p><p><a href="' + tel(C.phone) + '">' + C.phone + '</a><br><a href="mailto:' + C.facEmail + '">' + C.facEmail + '</a></p><p class="fine">The facility does not post set hours. Open times follow the booking calendar.</p><div class="row"><a class="btn btn--blue" href="' + C.map + '" target="_blank" rel="noopener">Open in Maps</a></div></div></div>') + cta();
  };

  P.training = function () {
    return phead('Lessons and workouts', 'Private lessons, classes and winter workouts at Full Circle Sports. Gators and non-Gators welcome.', 'Training', big('fac-cages', 'ph__pic', '4/3')) +
      sec('', '<div class="split split--top"><div>' + hd('Book a lesson', 'Pick it, tap it, done', 'Real lessons and prices from the facility\'s booking page. Tap as many as you want and set the number of hours.') +
        flow({ id: 'lesson', pick: 'Tap the lessons you want', items: D.lessons.map(function (l) { return { id: l.id, name: l.name, sub: l.who, price: l.price, unit: l.unit, qty: 'hours' }; }), fields: PF, submit: 'Request these times', totalLabel: 'Lesson total', fine: 'On this sample nothing is booked. Today the facility takes bookings through Bookeo.' }) + '</div>' +
        '<div>' + big('fac-pitch', '', '4/3') + '<h3 class="h3">Prepaid packs</h3><ul class="price">' + D.packs.map(function (p) { return '<li><span>' + p[0] + '</span><b>' + money(p[1]) + '</b></li>'; }).join('') + '</ul><h3 class="h3">Also offered</h3><ul class="ticks">' + D.alsoOffered.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Listed on the booking page without a posted price.</p></div></div>', 'lessons') +
      sec('sec--blue', '<div class="split split--top"><div>' + eyebrow('Winter break') + '<h2>Winter Break Fastpitch Workouts</h2><p>Two days over the holiday break, split by age. All classes are instructed by the facility\'s returning collegiate athletes and future commits. Each class is $30.</p>' + flyer('winter', 'See the club\'s flyer').replace('class="lnk"', 'class="lnk lnk--on"') + '<p class="fine fine--on">Classes, times and the $30 price are from the club\'s December 2025 flyer (December 23 and 30 that year). Dates for this winter are not posted, so the two days are labelled Day 1 and Day 2.</p></div><div>' +
        flow({ id: 'winter', seg: { label: 'Player\'s age group', opts: ['8U to 12U', '14U to 18U'] }, pick: 'Tap the classes', items: D.winter.map(function (w) { return { id: w.id, group: w.group, name: w.name, sub: w.day + ' &middot; ' + w.time, price: w.price }; }), fields: PF.filter(function (f) { return f[0] !== 'age'; }), submit: 'Save my spot', totalLabel: 'Workout total' }) + '</div></div>', 'winter') +
      sec('', hd('Instructors', 'Taught by Gators who play in college', 'The facility\'s returning instructors for summer 2026.') + '<div class="igrid">' + D.instructors.map(function (n) { var a = D.alumni.filter(function (x) { return x[1] === n && x[0]; })[0]; return '<div class="ins">' + (a ? '<div class="pic" style="aspect-ratio:1/1"><img src="img/alumni/' + a[0] + '.webp" alt="' + esc(n) + '" loading="lazy" style="object-position:50% 20%"></div>' : '<span class="mono">' + ini(n) + '</span>') + '<b>' + n + '</b>' + (a ? '<i>' + a[2] + '</i>' : '') + '</div>'; }).join('') + '</div><p class="fine">Names from the facility\'s summer 2026 graphic. Photos are official college roster headshots, shown only where the name and school match. ' + flyer('instructors', 'See the graphic') + '</p>') + cta();
  };

  P.tournaments = function () {
    var items = [];
    D.tourneys.forEach(function (t) { items.push({ id: t.id, name: t.name, sub: 'Last played ' + t.last + ' &middot; ' + t.where.split(',')[0], price: t.fee, unit: '2026 entry' }); });
    return phead('Tournaments', 'Four events carry the Gators name. Enter your team here.', 'Hosted by the Gators', big('org-day-2', 'ph__pic', '4/3')) +
      sec('', '<div class="tns">' + D.tourneys.map(function (t) { return '<article class="tn"><div class="tn__h"><i>' + t.by + '</i><h2>' + t.name + '</h2><p>' + t.where + '</p></div><dl class="facts"><div><dt>Last played</dt><dd>' + t.last + '</dd></div><div><dt>2027 dates</dt><dd>Not posted yet</dd></div><div><dt>Divisions</dt><dd>' + t.ages.join(', ') + '</dd></div><div><dt>2026 entry fee</dt><dd>' + money(t.fee) + (t.fee8 ? ' (' + money(t.fee8) + ' for 8U coach pitch)' : '') + '</dd></div></dl><ul class="ticks">' + t.facts.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' + (t.prev ? '<p class="fine">' + t.prev + '</p>' : '') + '</article>'; }).join('') + '</div><p class="fine">Facts are from the PGF TournamentConnect listing, the Fastpitch Turf event pages and the club\'s Facebook posts. The Fastpitch Turf events also carried a prepaid team gate fee.</p>') +
      sec('sec--blue', '<div class="split split--top"><div>' + eyebrow('Team entry') + '<h2>Enter your team</h2><p>Coaches pick an age division, tap the events they want and send one entry. The running total uses the 2026 entry fees, since 2027 fees are not posted.</p>' + flyer('turf-series', 'See the 2026 spring series graphic').replace('class="lnk"', 'class="lnk lnk--on"') + '</div><div>' +
        flow({ id: 'tentry', seg: { label: 'Age division', opts: ['10U', '12U', '14U', '16U', '18U'], checked: 1 }, pick: 'Tap the events', items: items, who: 'Team and coach', fields: [['team', 'Team name', 'text', 'required autocomplete="off"'], ['org', 'Organization', 'text', 'autocomplete="off"'], ['coach', 'Head coach', 'text', 'required autocomplete="off"'], ['phone', 'Mobile', 'tel', 'required autocomplete="off"'], ['email', 'Email', 'email', 'required autocomplete="off"'], ['city', 'City and state', 'text', 'autocomplete="off"']], submit: 'Send team entry', totalLabel: 'Entry total', fine: 'No payment is taken here. PGF and Fastpitch Turf events register through those organizers today.' }) + '</div></div>', 'enter') +
      sec('', '<div class="split"><div>' + big('park', '', '4/3') + '</div><div>' + eyebrow('Also on the calendar') + '<h2>Golf tournament, April 23</h2><p>The Indiana Gators Fastpitch Golf Tournament benefits the scholarship fund. $75 a golfer at Southern Dunes.</p><a class="btn btn--blue" href="golf.html">Golf outing sign up</a></div></div>') + cta();
  };

  P.golf = function () {
    var g = D.golf;
    return phead('Golf tournament', g.date + ' &middot; ' + g.where + ', Indianapolis. Benefiting the scholarship fund.', 'Scholarship fund') +
      sec('', '<div class="split split--top"><div><dl class="facts"><div><dt>When</dt><dd>' + g.date + '</dd></div><div><dt>Start</dt><dd>' + g.time + '</dd></div><div><dt>Where</dt><dd>' + g.where + ', ' + g.addr + '</dd></div><div><dt>Per golfer</dt><dd>' + money(g.golfer) + ', includes ' + g.includes.join(', ').toLowerCase() + '</dd></div><div><dt>Team of 4 plus hole sponsorship</dt><dd>' + money(g.team) + '</dd></div><div><dt>Hole sponsorship</dt><dd>' + money(g.hole) + '</dd></div><div><dt>Corporate sponsorship</dt><dd>' + money(g.corp[0]) + ' and ' + money(g.corp[1]) + ' levels</dd></div><div><dt>On the day</dt><dd>' + g.extras.join(', ') + '</dd></div></dl><div class="pic flyer" style="aspect-ratio:1320/1086" data-full="img/gfx/golf.webp" tabindex="0" role="button" aria-label="Open the club\'s flyer"><img src="img/gfx/golf.webp" alt="Indiana Gators Fastpitch Golf Tournament flyer, April 23, 2027" loading="lazy"></div><p class="fine">All details are from the club\'s flyer, posted December 13, 2026. The flyer lists a phone number to register; this sample leaves it off.</p></div>' +
        '<div>' + hd('Sign up', 'Play or sponsor') + flow({ id: 'golf', pick: 'Tap what you want', items: [{ id: 'g1', name: 'Golfers', sub: 'Golf, cart and buffet', price: g.golfer, unit: 'each', qty: 'golfers' }, { id: 'g4', name: 'Team of 4 plus hole sponsorship', sub: 'Four golfers and your name on a hole', price: g.team, qty: 'teams' }, { id: 'gh', name: 'Hole sponsorship', sub: 'Your sign on a tee box', price: g.hole, qty: 'holes' }, { id: 'gc1', name: 'Corporate sponsor', sub: 'First level', price: g.corp[0] }, { id: 'gc2', name: 'Corporate sponsor', sub: 'Second level', price: g.corp[1] }], who: 'Your details', fields: [['name', 'Your name', 'text', 'required autocomplete="off"'], ['biz', 'Business or team name', 'text', 'autocomplete="off"'], ['phone', 'Mobile', 'tel', 'required autocomplete="off"'], ['email', 'Email', 'email', 'required autocomplete="off"']], submit: 'Send golf sign up', totalLabel: 'Golf total' }) + '</div></div>') + cta();
  };

  P.about = function () {
    return phead('About the Gators', 'Founded in ' + C.founded + ' by ' + C.founders + ' in Morgan County, Indiana.', 'Our background', big('org-wide', 'ph__pic', '1124/513')) +
      sec('', '<div class="split split--top"><div>' + eyebrow('Since ' + C.founded) + '<h2>A handful of teams and a big vision</h2>' + D.about.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '<p class="chomp">Chomp chomp.</p></div><div>' + big('org-day', '', '4/3', '50% 70%') + '<p class="cap">Every Gators team in one place, August 2025.</p><dl class="facts"><div><dt>Founded</dt><dd>' + C.founded + '</dd></div><div><dt>Founders</dt><dd>' + C.founders + '</dd></div><div><dt>Director</dt><dd>' + C.director + '</dd></div><div><dt>Ages</dt><dd>8U through 18U</dd></div><div><dt>Home</dt><dd>Full Circle Sports, Monrovia</dd></div></dl></div></div>') +
      sec('sec--pale', '<div class="split"><div>' + big('bsn', '', '4/3') + '</div><div>' + eyebrow('Founders') + '<h2>Mark and Penny Lloyd</h2><p>The Lloyds started the Gators in Morgan County in 2004. Mark is the club\'s Founder and Director and teaches hitting at Full Circle Sports. Penny is a Founder.</p><p class="fine">Photo: the welcome board for the club at BSN Sports, September 2025, from the club\'s Facebook page.</p><a class="btn btn--blue" href="coaches.html">Meet the coaches</a></div></div>') +
      sec('', hd('What we work on', 'Well-rounded athletes') + '<div class="three"><div class="vc"><b>Player development</b><p>Structured training, quality coaching and meaningful competition at every age.</p></div><div class="vc"><b>Sportsmanship</b><p>Disciplined, driven and respectful, on the field and off it.</p></div><div class="vc"><b>Long-term success</b><p>Countless Gators have gone on to compete at the collegiate level.</p></div></div><p class="fine">Wording follows the About section on the club\'s own site.</p>') + cta();
  };

  P.coaches = function () {
    var by = {};
    D.teams.forEach(function (t) { t.coaches.forEach(function (c) { if (c[1] === 'Director') return; (by[c[0]] = by[c[0]] || { role: c[1], teams: [] }).teams.push(t); }); });
    D.more.forEach(function (t) { if (t.coach) (by[t.coach] = by[t.coach] || { role: 'Coach', teams: [] }).teams.push(t); });
    var names = Object.keys(by).sort(function (a, b) { return a.split(' ').pop() < b.split(' ').pop() ? -1 : 1; });
    return phead('Coaches', C.director + ', Director, and ' + names.length + ' coaches across the organization.', 'Staff') +
      sec('', '<div class="lead"><span class="mono mono--xl">ML</span><div>' + eyebrow('Founder and Director') + '<h2>' + C.director + '</h2><p>Mark founded the Gators with Penny Lloyd in ' + C.founded + ' and directs the organization. He is listed with Premier Lloyd 16U and teaches hitting at Full Circle Sports.</p><p><a href="' + tel(C.phone) + '">' + C.phone + '</a> &middot; <a href="mailto:' + C.email + '">' + C.email + '</a></p></div></div>') +
      sec('sec--pale', hd('By name', 'Gators coaches', 'Tap a coach to open the team.') + '<div class="cogrid">' + names.map(function (n) { var c = by[n]; return '<a class="co" href="team.html?t=' + c.teams[0].id + '"><span class="mono mono--s">' + ini(n) + '</span><span><b>' + esc(n) + '</b><i>' + c.teams.map(function (t) { return esc(t.name); }).join(', ') + '</i></span></a>'; }).join('') + '</div><p class="fine">Coach names are as listed on each team\'s public SportsRecruits or USSSA page. Photos and bios get added by the club; none are published today, so initials are shown.</p>') +
      sec('', hd('Instructors', 'Full Circle Sports', 'Lessons are taught by Mark Lloyd, Breena Smith, Maddie Pierini, Tosha Pierini and Richie Smith, plus returning college players each summer.', ['training.html', 'Lessons and prices'])) + cta();
  };

  P.photos = function () {
    var club = D.gallery.filter(function (g) { return g[4] === 'club'; }), fac = D.gallery.filter(function (g) { return g[4] === 'facility'; });
    function grid(a) { return '<div class="mas">' + a.map(function (g) { return pic(g[0]); }).join('') + '</div>'; }
    return phead('Photos', D.gallery.length + ' photos from the club\'s own pages. Tap one to open it.', 'Gallery') +
      sec('', hd('The club', 'Gators, all together') + grid(club)) + sec('sec--pale', hd('Full Circle Sports', 'In the building') + grid(fac) + '<p class="fine">All photos are from the club\'s website and public Facebook page.</p>') + cta();
  };

  P.news = function () {
    return phead('News', 'From the club\'s own posts.', 'Around the swamp') + sec('', '<div class="ngrid ngrid--all">' + D.news.map(I.newsCard).join('') + '</div><p class="fine">Each item is rewritten from a post on the club\'s public Facebook page or site. Dates are the post dates.</p>') + cta();
  };

  P.contact = function () {
    return phead('Contact', 'One call gets you to the right coach.', 'Get in touch') +
      sec('', '<div class="split split--top"><div><dl class="facts"><div><dt>Director</dt><dd>' + C.director + '</dd></div><div><dt>Phone</dt><dd><a href="' + tel(C.phone) + '">' + C.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + C.email + '">' + C.email + '</a></dd></div><div><dt>Facility</dt><dd>Indiana Gators Fastpitch and Full Circle Sports<br>' + C.addr1 + '<br>' + C.addr2 + '</dd></div><div><dt>Social</dt><dd><a href="' + C.fb + '" target="_blank" rel="noopener">Facebook</a> &middot; <a href="' + C.x + '" target="_blank" rel="noopener">X</a></dd></div></dl><div class="row"><a class="btn btn--blue" href="' + C.map + '" target="_blank" rel="noopener">Directions</a><a class="btn btn--line" href="' + C.book + '" target="_blank" rel="noopener">Facility booking</a></div>' + big('fac-wall-2', '', '16/9') + '</div>' +
        '<form class="form sample-form" id="msgForm" novalidate><h2>Send a message</h2><div class="two">' + field('m_name', 'Name', 'text', 'required autocomplete="off"') + field('m_email', 'Email', 'email', 'required autocomplete="off"') + '</div>' + select('m_about', 'What is it about?', ['Joining a team', 'Lessons or facility rental', 'Tournaments', 'College recruiting', 'Sponsorship or the golf outing', 'Something else']) + '<div class="fld"><label for="m_msg">Message</label><textarea id="m_msg" rows="5" required></textarea></div><button class="btn btn--orange btn--wide" type="submit">Send message</button>' + note() + '</form></div>');
  };

  /* ---------- start ---------- */
  var page = document.body.getAttribute('data-page');
  document.getElementById('app').innerHTML = I.header() + '<main id="main">' + (P[page] ? P[page]() : P.home()) + '</main>' + I.footer() + '<div class="lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x" id="lbx" aria-label="Close">Close</button><img id="lbi" alt=""></div>';
  I.wireFlows();

  var burger = document.getElementById('burger'), sheet = document.getElementById('sheet');
  burger.addEventListener('click', function () { var o = sheet.hidden; sheet.hidden = !o; burger.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('lock', o); });

  var lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), last = null;
  function openLb(src, alt, el) { last = el; lbi.src = src; lbi.alt = alt || ''; lb.hidden = false; document.body.classList.add('lock'); document.getElementById('lbx').focus(); }
  function closeLb() { lb.hidden = true; lbi.removeAttribute('src'); document.body.classList.remove('lock'); if (last) last.focus(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-full]');
    if (t) { e.preventDefault(); var im = t.querySelector('img'); openLb(t.getAttribute('data-full'), im ? im.alt : t.textContent, t); return; }
    if (e.target === lb || e.target.id === 'lbx') closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) closeLb();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.pic[data-full]')) { e.preventDefault(); e.target.click(); }
  });

  /* filters */
  var chips = document.getElementById('chips'), q = document.getElementById('q'), fpos = document.getElementById('fpos'), fteam = document.getElementById('fteam');
  var list = document.getElementById('board') || document.getElementById('cgrid'), alist = document.getElementById('agrid'), none = document.getElementById('none'), count = document.getElementById('count');
  function run() {
    var y = chips ? chips.querySelector('[aria-pressed=true]').getAttribute('data-y') : '', s = q ? q.value.trim().toLowerCase() : '', n = 0;
    if (list) Array.prototype.forEach.call(list.children, function (el) {
      var ok = (!y || el.getAttribute('data-y') === y) && (!s || !document.getElementById('board') || el.getAttribute('data-s').indexOf(s) > -1) && (!fpos || !fpos.value || el.getAttribute('data-p').indexOf(' ' + fpos.value + ' ') > -1) && (!fteam || !fteam.value || el.getAttribute('data-t') === fteam.value);
      el.hidden = !ok; if (ok) n++;
    });
    if (alist) { n = 0; Array.prototype.forEach.call(alist.children, function (el) { var ok = !s || el.getAttribute('data-s').indexOf(s) > -1; el.hidden = !ok; if (ok) n++; }); }
    if (none) none.hidden = n > 0;
    if (count) count.textContent = n + (n === 1 ? ' player' : ' players');
  }
  if (chips) chips.addEventListener('click', function (e) { var b = e.target.closest('button.chip'); if (!b) return; Array.prototype.forEach.call(chips.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); run(); });
  [q, fpos, fteam].forEach(function (el) { if (el) el.addEventListener('input', run); });
  if (fteam && I.qs('team')) fteam.value = I.qs('team');
  if (list || alist) run();
  var pre = document.getElementById('pre'), tsel = document.getElementById('t_team');
  if (pre && tsel) tsel.value = JSON.parse(pre.textContent);
})();

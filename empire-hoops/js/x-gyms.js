/* Gyms and practices (gyms.html): today's status for every gym, "my team" practice week with moved or
   cancelled days, and a card for each gym. Reads the office's gyms, practice times and closures (js/x-ops.js). */
(function () {
  var X = window.EYA_X, D = window.EYA; if (!X) return;
  function O() { return window.EYA_OPS; }

  function statusPill(id) {
    var s = O().gymStatus(id);
    return '<span class="gst gst--' + s.k + '">' + s.label + '</span>';
  }
  function todayBoard() {
    var o = O(), t = o.iso(o.today()), occ = o.upcoming(1);
    var gyms = o.locs().filter(function (l) { return l.kind === 'home' || l.kind === 'practice'; });
    return '<div class="gtoday">' + gyms.map(function (l) {
      var here = occ.filter(function (x) { return x.loc === l.id || x.p.loc === l.id; }), s = o.gymStatus(l.id, t);
      var next = here.filter(function (x) { return x.status !== 'off' && x.loc === l.id; });
      return '<a class="gtoday__c gtoday__c--' + s.k + '" href="#gym-' + l.id + '"><span class="gtoday__n">' + o.esc(l.name) + '</span>' + statusPill(l.id) +
        '<span class="gtoday__s">' + (s.c && s.c.reason ? o.esc(s.c.reason) : next.length ? next.length + (next.length === 1 ? ' practice' : ' practices') + ' today, first at ' + o.clock(next[0].p.start) : 'No practices today') + '</span></a>';
    }).join('') + '</div>';
  }
  function picker() {
    var o = O(), list = o.teamsWithPractice(), mine = o.myTeam(); if (list.indexOf(mine) < 0) mine = '';
    return '<div class="fld gpick"><label for="gteam">My team</label><select id="gteam"><option value="">Pick a team</option>' + list.map(function (t) { return '<option' + (t === mine ? ' selected' : '') + '>' + o.esc(t) + '</option>'; }).join('') + '</select></div>';
  }
  function weekFor(team) {
    var o = O();
    if (!team) return '<p class="pw__none">Pick your team to see the next 7 days. We remember it on this phone, so the scores page and team page know it too.</p>';
    var occ = o.upcoming(7, function (p) { return p.team === team; }), changed = occ.filter(function (x) { return x.status !== 'on'; }).length;
    var tm = (D.teams || []).some(function (x) { return x.name === team; });
    return (changed ? '<p class="gchg">' + changed + (changed === 1 ? ' change' : ' changes') + ' this week. Moved and cancelled days are marked below.</p>' : '') +
      o.weekList(occ) +
      '<div class="row" style="margin-top:18px"><button class="btn btn--sm" type="button" id="gics">Add to my calendar</button>' + (tm ? '<a class="btn btn--line btn--sm" href="team.html?t=' + encodeURIComponent(team) + '">Team page</a>' : '') + '</div>';
  }
  function gymCard(l, big) {
    var o = O(), u = o.mapUrl(l);
    var teams = {}; o.practice().forEach(function (p) { if (p.loc === l.id) teams[p.team] = 1; });
    var tl = Object.keys(teams);
    return '<article class="gcard' + (big ? ' gcard--big' : '') + '" id="gym-' + l.id + '">' + (big && l.photo ? '<figure class="gcard__pic"><img src="img/ig/' + l.photo + '.webp" alt="Players and coaches on the Empire Athletics floor at Empire Gym" loading="lazy"></figure>' : '') +
      '<div class="gcard__b"><div class="gcard__hd"><span class="tcard__d">' + o.esc(o.KINDS[l.kind] || 'Gym') + '</span>' + (l.kind === 'home' || l.kind === 'practice' ? statusPill(l.id) : '') + (l.sample ? '<span class="gcard__sample">Sample</span>' : '') + '</div>' +
      '<h3>' + o.esc(l.name) + '</h3><p class="gcard__town">' + o.esc(l.addr || l.town || '') + '</p>' +
      (l.what ? '<p>' + o.esc(l.what) + '</p>' : '') +
      (l.notes ? '<p class="gcard__notes"><b>Good to know</b>' + o.esc(l.notes) + '</p>' : '') +
      (l.courts && l.courts.length && (l.kind === 'home' || l.kind === 'practice') ? '<p class="gcard__courts">' + l.courts.map(function (c) { return '<span>' + o.esc(c) + '</span>'; }).join('') + '</p>' : '') +
      (tl.length ? '<p class="gcard__teams"><b>Practicing here</b>' + tl.map(o.esc).join(', ') + '</p>' : '') +
      (u ? '<div class="row"><a class="btn btn--line btn--sm" href="' + u + '" target="_blank" rel="noopener">Directions ' + window.EYA_H.arrow() + '</a></div>' : '<p class="mute" style="font-size:14px;margin:0">Address set by the office.</p>') +
      '</div></article>';
  }

  X.pages.gyms = function () {
    var h = window.EYA_H, o = O(), L = o.locs(), t = o.today();
    var home = L.filter(function (l) { return l.kind === 'home'; }), prac = L.filter(function (l) { return l.kind === 'practice'; }), other = L.filter(function (l) { return l.kind !== 'home' && l.kind !== 'practice'; });
    return h.top('Gyms and practices', 'Where we <em>play</em>', 'Every Empire gym, what is open today, and your team\'s practice times for the week. When a gym closes or a practice moves, it shows here first.') +
      '<section class="sec sec--tight"><div class="wrap"><div class="head head--split"><div>' + h.kicker('Today, ' + o.niceDay(o.iso(t))) + '<h2 class="h2">Gym <em>status</em></h2></div><p class="lede">Open, closed, or moved. Set by the office the minute it changes.</p></div>' + todayBoard() + '</div></section>' +
      '<section class="sec sec--floor" id="mine"><div class="wrap two" style="gap:40px;align-items:start"><div>' + h.kicker('Find my practice') + '<h2 class="h2">This week for <em>my team</em></h2><p class="lede" style="margin-top:14px">Pick once. Practice days, times, gym, court and directions, with any change called out.</p>' + picker() + '</div>' +
      '<div id="gweek">' + weekFor(o.teamsWithPractice().indexOf(o.myTeam()) >= 0 ? o.myTeam() : '') + '</div></div></section>' +
      '<section class="sec"><div class="wrap"><div class="head">' + h.kicker('Our gyms') + '<h2 class="h2">Home and <em>practice</em> gyms</h2></div>' +
      home.map(function (l) { return gymCard(l, true); }).join('') + '<div class="gcards">' + prac.map(function (l) { return gymCard(l); }).join('') + '</div></div></section>' +
      (other.length ? '<section class="sec sec--floor"><div class="wrap"><div class="head">' + h.kicker('Camps, games and events') + '<h2 class="h2">Where else you will <em>find us</em></h2></div><div class="gcards">' + other.map(function (l) { return gymCard(l); }).join('') + '</div></div></section>' : '') +
      '<section class="sec sec--tight"><div class="wrap"><p class="gnote"><b>Sample.</b> Empire Gym, Portledge, Hofstra and Basketball City are real. The two county practice gyms, court names and team practice times are samples. The office sets the real ones in the <a href="office.html">Front Office</a>, and the real site texts families when a practice moves.</p></div></section>' +
      h.band('Question about a gym?', 'Contact the office', 'contact.html');
  };

  X.init.push(function (page) {
    if (page !== 'gyms') return;
    var o = O(), sel = document.getElementById('gteam'), box = document.getElementById('gweek');
    function wire() { var b = document.getElementById('gics'); if (b) b.addEventListener('click', function () { o.saveIcs(sel.value); }); }
    sel.addEventListener('change', function () { if (sel.value) o.setMyTeam(sel.value); box.innerHTML = weekFor(sel.value); wire(); });
    wire();
  });
})();

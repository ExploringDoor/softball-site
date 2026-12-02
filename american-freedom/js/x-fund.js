/* American Freedom sample, round 9: team fundraisers (fundraise.html, fundraise.html?t=TEAMID).
   REAL: teams, regions, team photos and roster names come from js/data.js.
   SAMPLE: every goal, dollar figure, supporter, message and leaderboard number. They are made by a fixed pattern from
   the team id (no randomness), so a team shows the same numbers on every visit. Supporters are made up names that are
   checked against every roster in the club. Gifts given on the page stay on this device in localStorage af_fund,
   keyed by team id. There are no card fields anywhere. No timers, nothing moves on its own. */
(function () {
  'use strict';
  var X = window.AF_EXT; if (!X) return;

  var KEY = 'af_fund';
  var H = null;
  /* about a dozen real AF teams with a team photo, spread over the regions */
  var FEAT = ['16u-af-national', '14u-af-national', '12u-af-gold-2k14', '10u-af-2k17', '16u-af-etx-gold-travers', '8u-af-etx-hale',
    '14u-af-htx-national', '12u-af-htx-academy-carlson-alford', '14u-af-wtx-premier-2k12', '16u-af-co-gold', '12u-af-co-gippe-bowman', '14u-af-stl-2k10'];
  var MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var PRESETS = [25, 50, 100, 250];

  /* ---------- fixed pattern helpers ---------- */
  function hn(s, k) { var h = 2166136261 ^ (k || 0); s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function pick(a, s, k) { return a[hn(s, k) % a.length]; }
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function round5(n) { return Math.round(n / 5) * 5; }
  function ago(w) { var m = Math.round((Date.now() - w) / 6e4); return m < 1 ? 'Just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' hr ago' : Math.round(m / 1440) === 1 ? 'Yesterday' : Math.round(m / 1440) + ' days ago'; }
  /* sample numbers never attach to a real player: the leaderboard and the pre-filled wall use demo names */
  function demo(i) { return 'Demo player ' + (i < 26 ? String.fromCharCode(65 + i) : i + 1); }
  function short(p) { var f = String(p.f || '').replace(/["(].*$/, '').trim().split(/\s+/)[0] || 'Player'; return f + (p.l ? ' ' + String(p.l).charAt(0).toUpperCase() + '.' : ''); }
  function shareUrl(t) { var u = 'fundraise.html?t=' + encodeURIComponent(t.id); try { return new URL(u, location.href).href; } catch (e) { return u; } }

  /* ---------- what each team is raising for (sample) ---------- */
  var WHY = {
    nat: { t: 'Summer nationals travel', p: 'summer nationals travel', s: 'Hotels, entry fees and gas for the summer nationals trip.', items: [['Tournament entry fees', 0.3], ['Hotel rooms for the week', 0.48], ['Gas and team meals', 0.22]] },
    expo: { t: 'College exposure summer', p: 'their college exposure summer', s: 'Entry fees and travel for the showcase events college coaches come to watch.', items: [['Showcase entry fees', 0.36], ['Hotels on the road', 0.44], ['Gas and team meals', 0.2]] },
    travel: { t: 'Summer tournament travel', p: 'summer tournament travel', s: 'Entry fees, hotels and gas for the big summer tournaments.', items: [['Tournament entry fees', 0.4], ['Hotels', 0.4], ['Gas and team meals', 0.2]] },
    gear: { t: 'Uniforms and team gear', p: 'new uniforms and team gear', s: 'New game uniforms, catcher\'s gear and team bats, so every player is ready.', items: [['Game uniforms', 0.45], ['Catcher\'s gear and helmets', 0.3], ['Team bats and balls', 0.25]] },
    first: { t: 'Our first travel summer', p: 'their first travel summer', s: 'Entry fees, field and cage time, and new helmets for a young team on the road.', items: [['Tournament entry fees', 0.42], ['Field and cage time', 0.33], ['Helmets and team gear', 0.25]] }
  };
  function why(t) {
    var a = parseInt(t.age, 10) || 10;
    if (t.lvl === 'National') return WHY.nat;
    if (a >= 16) return pick([WHY.expo, WHY.nat, WHY.expo], t.id, 3);
    if (a >= 14) return pick([WHY.travel, WHY.nat, WHY.gear], t.id, 3);
    if (a >= 12) return pick([WHY.travel, WHY.gear], t.id, 3);
    return pick([WHY.first, WHY.gear], t.id, 3);
  }
  function goalOf(t) {
    var a = parseInt(t.age, 10) || 10;
    var g = a >= 16 ? [8000, 10000, 12000] : a >= 14 ? [6000, 7500, 9000] : a >= 12 ? [4500, 5000, 6000] : [2500, 3000, 4000];
    return t.lvl === 'National' ? g[2] + 3000 : pick(g, t.id, 1);
  }

  /* ---------- gifts given on this device ---------- */
  function allGifts() { var g = H.sget(KEY, {}); return g && typeof g === 'object' && !Array.isArray(g) ? g : {}; }
  function gifts(id) { var g = allGifts()[id]; return Array.isArray(g) ? g.filter(function (x) { return x && +x.a > 0; }) : []; }
  function saveGift(id, gift) { var g = allGifts(), l = gifts(id); l.unshift(gift); g[id] = l.slice(0, 40); H.sset(KEY, g); }
  function clearGifts(id) {
    var g = allGifts(); delete g[id];
    if (Object.keys(g).length) { H.sset(KEY, g); return; }
    H.sset(KEY, {}); try { localStorage.removeItem(KEY); } catch (e) { }
  }

  /* ---------- one team's numbers ---------- */
  function stat(t) {
    var goal = goalOf(t), base = round5(goal * (0.26 + (hn(t.id, 2) % 641) / 1000));
    var mine = gifts(t.id), extra = mine.reduce(function (a, g) { return a + (+g.a || 0); }, 0), raised = base + extra;
    var days = 6 + hn(t.id, 6) % 39, end = new Date(); end.setDate(end.getDate() + days);
    return { goal: goal, base: base, raised: raised, left: Math.max(0, goal - raised), pct: Math.round(raised / goal * 100), sup: Math.max(8, Math.round(base / (58 + hn(t.id, 5) % 40))) + mine.length, days: days, end: end, mine: mine, why: why(t) };
  }
  function bar(pct, cls) { var w = Math.max(0, Math.min(100, pct)); return '<span class="fund-bar' + (cls ? ' ' + cls : '') + '" role="img" aria-label="' + w + ' percent of the goal"><i style="width:' + w + '%"></i></span>'; }
  function featured() {
    var L = FEAT.map(function (id) { return H.TBY[id]; }).filter(function (t) { return t && t.photo; });
    if (L.length < 10) H.TEAMS.forEach(function (t) { if (t.photo && L.indexOf(t) < 0 && L.length < 12) L.push(t); });
    return L;
  }

  /* ---------- made up supporters (never a roster name) ---------- */
  var KIN = ['Grandpa Joe', 'Aunt Linda', 'Nana and Pop', 'Uncle Ray', 'Mimi', 'Grandma June', 'Uncle Danny', 'Aunt Becky', 'Pawpaw', 'A proud alum', 'A friend of the team', 'Anonymous', 'Anonymous', 'Anonymous'];
  var FAM = ['Garcia', 'Nguyen', 'Patel', 'Kim', 'Hughes', 'Brennan', 'Okafor', 'Larsen', 'Whitaker', 'Romero', 'Castillo', 'Bishop', 'Fowler', 'Sandoval', 'Tran', 'Novak', 'Duarte', 'Pruitt', 'Mercer', 'Albright', 'Quintero', 'Vance'];
  var MSG = ['Go get them, girls!', 'So proud of this team.', '', 'Bring home a ring!', 'For the gas money. Drive safe.', '', 'Play hard and have fun.', 'Swing big!', '', 'Love watching you all play.', 'Good luck this summer!', ''];
  var AMT = [25, 50, 100, 50, 250, 25, 75, 100, 40, 50, 20, 150, 500, 30];
  var AGO = ['2 hr ago', '5 hr ago', 'Yesterday', 'Yesterday', '2 days ago', '3 days ago', '4 days ago', '6 days ago'];
  var POOL = null;
  function pool() {
    if (POOL) return POOL;
    var names = {};
    H.TEAMS.forEach(function (t) { t.roster.forEach(function (p) { (String(p.f || '') + ' ' + String(p.l || '')).toLowerCase().split(/[^a-z]+/).forEach(function (w) { if (w.length > 1) names[w] = 1; }); }); });
    var clean = function (n) { return n.toLowerCase().split(/[^a-z]+/).every(function (w) { return !w || /^(the|family|a|and|of)$/.test(w) || !names[w]; }); };
    POOL = KIN.filter(clean).concat(FAM.map(function (f) { return 'The ' + f + ' family'; }).filter(clean));
    return POOL;
  }
  function seeded(t) {
    var P = pool(), out = [], used = {};
    for (var i = 0; i < 8; i++) {
      var k = 0, n = P[hn(t.id, 10 + i) % P.length];
      while (used[n] && n !== 'Anonymous' && k < P.length) { k++; n = P[(hn(t.id, 10 + i) + k) % P.length]; }
      used[n] = 1;
      var hon = t.roster.length && hn(t.id, 30 + i) % 3 === 0 ? demo(hn(t.id, 40 + i) % t.roster.length) : '';
      out.push({ n: n, a: AMT[hn(t.id, 20 + i) % AMT.length], m: MSG[hn(t.id, 50 + i) % MSG.length], hon: hon, ago: AGO[i] });
    }
    return out;
  }
  function initials(n) {
    var w = String(n).split(/\s+/).filter(function (x) { return x && !/^(the|a|an|and|of|family|crew)$/i.test(x); });
    return (w.map(function (x) { return x.replace(/[^A-Za-z0-9]/g, '').charAt(0); }).filter(Boolean).slice(0, 2).join('') || '?').toUpperCase();
  }

  /* ---------- pieces ---------- */
  function card(t) {
    var esc = H.esc, s = stat(t);
    return '<a class="fund-card" href="fundraise.html?t=' + esc(t.id) + '" data-reg="' + esc(t.reg) + '">' +
      '<span class="fund-card__pic"><img src="' + esc(t.photo.replace('.webp', '-sm.webp')) + '" loading="lazy" alt=""><span class="tag">' + s.days + ' days left</span></span>' +
      '<span class="fund-card__b"><span class="fund-card__reg">' + esc(H.REG[t.reg].name) + '</span><b class="fund-card__name">' + esc(t.name) + '</b><span class="fund-card__why">' + esc(s.why.t) + '</span>' +
      bar(s.pct) + '<span class="fund-card__nums"><b>' + money(s.raised) + '</b> raised of ' + money(s.goal) + '<em>' + s.pct + '%</em></span>' +
      '<span class="fund-card__foot"><span>' + s.sup + ' supporters</span><span class="btn btn--sm btn--red">Give ' + H.I.arrow + '</span></span></span></a>';
  }
  function meterHtml(t, s) {
    var done = s.raised >= s.goal, end = DOWL[s.end.getDay()] + ', ' + MONL[s.end.getMonth()] + ' ' + s.end.getDate();
    return '<div class="fund-meter__top"><div><b class="fund-meter__amt">' + money(s.raised) + '</b><span>raised of a <b>' + money(s.goal) + '</b> goal</span></div>' + H.sample('Sample numbers') + '</div>' +
      bar(s.pct, 'fund-bar--big') +
      '<div class="fund-meter__nums"><div><b>' + s.pct + '%</b><span>Of the goal</span></div><div><b>' + s.sup + '</b><span>Supporters</span></div><div><b>' + s.days + '</b><span>Days left</span></div></div>' +
      '<p class="fund-meter__end">' + (done ? '<b>Goal reached.</b> Every extra dollar still goes to the team. ' : '<b>' + money(s.left) + ' to go.</b> ') + 'Ends ' + end + '.</p>';
  }
  function wallHtml(t, s) {
    var esc = H.esc;
    var mine = s.mine.map(function (g) { return { n: g.n, a: +g.a, m: g.m, hon: g.h && H.PBY[g.h] ? short(H.PBY[g.h]) : '', ago: ago(g.w), mine: true }; });
    return mine.concat(seeded(t)).map(function (g) {
      var anon = g.n === 'Anonymous';
      return '<li class="fund-gift' + (g.mine ? ' fund-gift--mine' : '') + '"><span class="fund-gift__av" aria-hidden="true">' + (anon ? H.I.star : esc(initials(g.n))) + '</span><div class="fund-gift__b">' +
        '<div class="fund-gift__top"><b>' + esc(g.n) + '</b><span class="fund-gift__amt">' + money(g.a) + '</span></div>' +
        (g.m ? '<p class="fund-gift__msg">“' + esc(g.m) + '”</p>' : '') +
        '<p class="fund-gift__meta">' + (g.mine ? '<span class="tag tag--red">Yours</span>' : '') + (g.hon ? '<span class="tag">In honor of ' + esc(g.hon) + '</span>' : '') + '<span>' + esc(g.ago) + '</span></p></div></li>';
    }).join('');
  }
  function board(t, s) {
    var R = t.roster; if (!R.length) return [];
    var w = R.map(function (p, i) { return 1 + Math.pow((hn(t.id + ':' + i, 7) % 97) / 10, 1.6); }), tot = w.reduce(function (a, x) { return a + x; }, 0);
    var rows = R.map(function (p, i) { return { n: demo(i), i: i, a: round5(s.base * 0.7 * w[i] / tot) }; });
    return rows.sort(function (a, b) { return b.a - a.a || a.i - b.i; });
  }
  function boardHtml(t, s, all) {
    var esc = H.esc, rows = board(t, s);
    if (!rows.length) return '<li class="fund-lb__none">The leaderboard fills in once this team posts its roster.</li>';
    var top = rows[0].a || 1;
    return rows.map(function (r, i) {
      return '<li' + (i > 5 && !all ? ' hidden' : '') + '><span class="fund-lb__n">' + (i + 1) + '</span><span class="fund-lb__name">' + esc(r.n) + '</span><b>' + money(r.a) + '</b><span class="fund-lb__bar"><i style="width:' + Math.max(3, Math.round(r.a / top * 100)) + '%"></i></span></li>';
    }).join('');
  }
  function regionsOf(L) { return H.A.regions.filter(function (r) { return L.some(function (t) { return t.reg === r.id; }); }); }

  /* ---------- club wide page ---------- */
  function clubPage() {
    var esc = H.esc, L = featured(), T = H.TEAMS, tot = 0, sup = 0, half = 0;
    T.forEach(function (t) { var s = stat(t); tot += s.raised; sup += s.sup; if (s.raised >= s.goal / 2) half++; });
    var regs = regionsOf(L);
    var find = H.A.regions.filter(function (r) { return r.teams.length; }).map(function (r) {
      return '<optgroup label="' + esc(r.name) + '">' + r.teams.slice().sort(function (a, b) { return (parseInt(b.age, 10) || 0) - (parseInt(a.age, 10) || 0) || a.name.localeCompare(b.name); }).map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.name) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    return '<section class="bighero"><img src="' + H.ph(12764) + '" alt="American Freedom players with their hands in together" style="object-position:50% 45%"><div class="bighero__t"><p class="kicker" style="color:var(--sky)">Team fundraisers</p><h1 class="disp">Fund the <span class="wm wm--onink">season.</span></h1>' +
      '<p>Travel softball costs real money. Every American Freedom team gets its own page to raise it: entry fees, hotels and gas.</p></div></section>' +
      '<section class="facts fund-facts"><div class="wrap facts__in"><div class="fact"><b>' + money(tot) + '</b><span>Raised by AF teams this season</span></div><div class="fact"><b>' + String(sup).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '</b><span>Supporters</span></div>' +
      '<div class="fact"><b>' + T.length + '</b><span>Teams with a page</span></div><div class="fact"><b>' + half + '</b><span>Teams past halfway</span></div></div>' +
      '<div class="wrap fund-facts__note">' + H.sample('Sample numbers') + '<span>Every dollar figure, goal and supporter on these pages is made up for the demo.</span></div></section>' +
      '<section class="sec sec--tight" id="teams"><div class="wrap"><div class="sec__head"><p class="kicker">Raising right now</p><h2 class="disp">Give to a <span class="wm">team.</span></h2><p>Every gift goes to that team\'s season. Tap a team to see what they are raising for and who has given.</p></div>' +
      '<div class="filters"><div class="filters__row" role="group" aria-label="Region"><span class="filters__lab">Region</span><button type="button" class="chip" data-fr="" aria-pressed="true">All <b>' + L.length + '</b></button>' +
      regs.map(function (r) { var n = L.filter(function (t) { return t.reg === r.id; }).length; return '<button type="button" class="chip" data-fr="' + esc(r.id) + '" aria-pressed="false">' + esc(r.name) + ' <b>' + n + '</b></button>'; }).join('') + '</div></div>' +
      '<div class="fund-cards" id="fundCards">' + L.map(card).join('') + '</div>' +
      '<form class="fund-find" action="fundraise.html" method="get"><label for="fundFind">Every AF team has a page. Find yours.</label><div class="fund-find__row"><select id="fundFind" name="t"><option value="">Choose a team</option>' + find + '</select><button class="btn btn--ink" type="submit">Open</button></div></form>' +
      '</div></section>' +
      '<section class="sec sec--soft" id="start"><div class="wrap split"><div><p class="kicker">For coaches and team parents</p><h2 class="disp" style="font-size:clamp(28px,7vw,48px);margin:10px 0 18px">Start one for <span class="wm">your team.</span></h2>' +
      '<ol class="fund-steps"><li><b>1</b><h3>Set it up in minutes</h3><p>Pick the team, set the goal and say what the money is for. The team photo and roster are already on the site.</p></li>' +
      '<li><b>2</b><h3>Families share it</h3><p>Each family texts the link to grandparents, neighbors and friends. The leaderboard shows which families brought in the most.</p></li>' +
      '<li><b>3</b><h3>The money goes to the team</h3><p>Checkout runs through the club\'s own payment account or the AF app. The coach sees every gift and who to thank.</p></li></ol>' +
      '<p class="fund-how">' + H.sample('How the full build works') + '</p></div>' +
      '<div class="blk blk--ink fund-start"><div class="blk__top"><h2>Start a fundraiser</h2>' + H.sample() + '</div><form class="form" data-sample data-kind="Start a fundraiser" novalidate>' +
      H.select('fsT', 'Team', T.map(function (t) { return t.name; })) +
      '<div class="two">' + H.field('fsN', 'Your name', 'text', 1, ' autocomplete="name"') + H.select('fsR', 'I am the', ['Head coach', 'Assistant coach', 'Team parent', 'Team manager']) + '</div>' +
      '<div class="two">' + H.field('fsE', 'Email', 'email', 1, ' autocomplete="email"') + H.field('fsP', 'Mobile number', 'tel', 0, ' autocomplete="tel"') + '</div>' +
      H.field('fsG', 'Goal in dollars', 'text', 1, ' inputmode="numeric" placeholder="5000"') + H.field('fsW', 'What is the money for?', 'textarea') +
      '<div><button class="btn btn--red" type="submit">Start our page</button></div>' + H.okMsg() + '</form></div></div></section>';
  }

  /* ---------- one team's page ---------- */
  function teamPage(t) {
    var esc = H.esc, s = stat(t), r = H.REG[t.reg], url = shareUrl(t), m = t.name.match(/^(\d+U)\s+(.*)$/);
    var title = m ? '<span class="wm">' + esc(m[1]) + '</span> ' + esc(m[2]) : esc(t.name);
    var pic = t.photo ? '<figure class="fund-hero__pic"><img src="' + esc(t.photo) + '" alt="' + esc(t.name) + ' team photo"></figure>' :
      '<figure class="fund-hero__pic fund-hero__logo"><img src="img/logo.webp" width="300" height="348" alt="American Freedom logo"><b aria-hidden="true">' + esc(t.age) + '</b><span class="stripes" aria-hidden="true"></span></figure>';
    var msg = 'Help ' + t.name + ' raise money for ' + s.why.p + '. Every gift helps: ' + url;
    var mail = 'mailto:?subject=' + encodeURIComponent('Help ' + t.name + ' get there') + '&body=' + encodeURIComponent('Hi,\n\n' + t.name + ' is raising money for ' + s.why.p + '. Every gift helps, big or small.\n\n' + url + '\n\nThank you!');
    var more = featured().filter(function (x) { return x !== t; }).sort(function (a, b) { return (a.reg === t.reg ? 0 : 1) - (b.reg === t.reg ? 0 : 1); }).slice(0, 3);
    var amts = PRESETS.map(function (a) { return '<button type="button" class="fund-amt" data-amt="' + a + '" aria-pressed="' + (a === 50) + '">$' + a + '</button>'; }).join('') +
      '<button type="button" class="fund-amt fund-amt--other" data-amt="other" aria-pressed="false">Other amount</button>';
    var nRows = board(t, s).length;
    return '<section class="fund-top"><div class="wrap"><div class="fund-crumbs"><a class="crumb" href="fundraise.html">' + H.I.back + 'All team fundraisers</a><a class="crumb" href="team.html?t=' + esc(t.id) + '">Team page ' + H.I.arrow + '</a></div>' +
      '<div class="fund-hero">' + pic + '<div class="fund-hero__t"><p class="kicker">Team fundraiser / ' + esc(r.name) + '</p><h1 class="disp">' + title + '</h1>' +
      '<p class="fund-hero__why"><b>' + esc(s.why.t) + '.</b> ' + esc(s.why.s) + ' ' + H.sample() + '</p>' +
      '<div class="fund-hero__act"><a class="btn btn--red" href="#give">Give now ' + H.I.arrow + '</a><a class="btn" href="#share">Share</a></div></div></div></div></section>' +
      '<section class="sec sec--tight"><div class="wrap fund-grid">' +
      '<div class="fund-main"><div class="fund-meter" id="fundMeter">' + meterHtml(t, s) + '</div>' +
      '<div class="blk fund-why"><div class="blk__top"><h2>Where the money goes</h2>' + H.sample() + '</div><ul class="fund-why__list">' +
      s.why.items.map(function (it) { return '<li><span>' + esc(it[0]) + '</span><b>' + money(Math.round(s.goal * it[1] / 50) * 50) + '</b><span class="fund-why__bar"><i style="width:' + Math.round(it[1] * 100 / 0.5) + '%"></i></span></li>'; }).join('') + '</ul></div></div>' +
      '<aside class="fund-side"><div class="blk blk--ink fund-give" id="give"><div class="blk__top"><h2>Give to ' + esc(t.name) + '</h2>' + H.sample('Sample checkout') + '</div>' +
      '<form class="form" id="fundF" novalidate><fieldset class="fund-amts"><legend>Amount</legend><div class="fund-amts__row">' + amts + '</div></fieldset>' +
      '<div class="fld" id="fundOtherF" hidden><label for="fundOther">Other amount in dollars</label><div class="fund-dollar"><span aria-hidden="true">$</span><input id="fundOther" type="text" inputmode="numeric" maxlength="5" autocomplete="off"></div><small class="fund-err" id="fundErr" hidden>Enter a whole dollar amount from $5 to $10,000.</small></div>' +
      (t.roster.length ? '<div class="fld"><label for="fundH">In honor of a player</label><select id="fundH"><option value="">The whole team</option>' + t.roster.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; }).join('') + '</select></div>' : '') +
      '<div class="fld"><label for="fundN">Your name on the wall</label><input id="fundN" type="text" maxlength="40" autocomplete="name" placeholder="For example: Grandpa Joe"></div>' +
      '<label class="fund-check"><input type="checkbox" id="fundA"><span>Show my gift as Anonymous</span></label>' +
      '<div class="fld"><label for="fundM">Short message, if you like</label><input id="fundM" type="text" maxlength="80" autocomplete="off" placeholder="Go get them, girls!"></div>' +
      '<button class="btn btn--red fund-go" type="submit" id="fundGo">Give $50</button>' +
      '<p class="fund-fine">This is a sample, so there are no card fields and no money moves. In the full build, Give opens a secure checkout through the club\'s own payment account or the AF app.</p></form>' +
      '<div class="fund-done" id="fundDone" role="status" tabindex="-1" hidden></div></div>' +
      '<div class="blk fund-share" id="share"><h2>Share this page</h2><p>Most gifts come from one text to family and friends.</p><div class="fund-share__btns">' +
      '<button type="button" class="btn btn--sm btn--ink" id="fundCopy" data-url="' + esc(url) + '">Copy link</button><a class="btn btn--sm" href="sms:?&body=' + encodeURIComponent(msg) + '">Text</a><a class="btn btn--sm" href="' + esc(mail) + '">Email</a></div></div></aside>' +
      '<div class="fund-more"><div class="blk fund-wallbox"><div class="blk__top"><h2>Supporter wall</h2>' + H.sample('Sample supporters') + '</div><p class="fund-sub">Newest first. Gifts you give here show up on this device.</p>' +
      '<ol class="fund-wall" id="fundWall">' + wallHtml(t, s) + '</ol><p class="fund-clear" id="fundClearP"' + (s.mine.length ? '' : ' hidden') + '><button type="button" class="btn btn--sm" id="fundClear">Remove my gifts from this device</button></p></div>' +
      '<div class="blk fund-lb"><div class="blk__top"><h2>Player leaderboard</h2>' + H.sample('Sample numbers') + '</div><p class="fund-sub">Which players\' families brought in the most. Demo names stand in for the real roster.</p>' +
      '<ol class="fund-lb__list" id="fundLb">' + boardHtml(t, s, false) + '</ol>' + (nRows > 6 ? '<p class="fund-clear"><button type="button" class="btn btn--sm" id="fundLbAll" aria-expanded="false">Show all ' + nRows + ' players</button></p>' : '') + '</div></div>' +
      '</div></section>' +
      (more.length ? '<section class="sec sec--soft"><div class="wrap"><div class="sec__head"><h2 class="disp">More AF teams <span class="wm">raising.</span></h2></div><div class="fund-cards">' + more.map(card).join('') + '</div><p class="mt"><a class="more" href="fundraise.html">All team fundraisers ' + H.I.arrow + '</a></p></div></section>' : '');
  }

  function team() { return H.TBY[H.qs.get('t')] || null; }
  X.pages.fundraise = function (h) { H = h; var t = team(); return t ? teamPage(t) : clubPage(); };

  X.init.fundraise = function (h) {
    H = h; var t = team(), $ = function (id) { return document.getElementById(id); };
    if (!t) {
      var cards = [].slice.call(document.querySelectorAll('#fundCards .fund-card'));
      document.querySelectorAll('[data-fr]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.fr;
          cards.forEach(function (c) { c.hidden = !!v && c.dataset.reg !== v; });
          document.querySelectorAll('[data-fr]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        });
      });
      return;
    }
    document.title = t.name + ' fundraiser | American Freedom Softball';
    var amt = 50, all = false;
    var go = $('fundGo'), other = $('fundOther'), otherF = $('fundOtherF'), err = $('fundErr'), form = $('fundF'), done = $('fundDone');
    var otherVal = function () { var v = other.value.replace(/[^0-9]/g, ''); return v ? parseInt(v, 10) : 0; };
    var cur = function () { return amt === 'other' ? otherVal() : amt; };
    var label = function () { var a = cur(); go.textContent = a ? 'Give ' + money(a) : 'Give'; };
    document.querySelectorAll('[data-amt]').forEach(function (b) {
      b.addEventListener('click', function () {
        amt = b.dataset.amt === 'other' ? 'other' : +b.dataset.amt;
        document.querySelectorAll('[data-amt]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        otherF.hidden = amt !== 'other'; err.hidden = true; other.classList.remove('bad');
        if (amt === 'other') other.focus();
        label();
      });
    });
    other.addEventListener('input', function () { err.hidden = true; other.classList.remove('bad'); label(); });
    var redraw = function () {
      var s = stat(t);
      $('fundMeter').innerHTML = meterHtml(t, s);
      $('fundWall').innerHTML = wallHtml(t, s);
      $('fundLb').innerHTML = boardHtml(t, s, all);
      $('fundClearP').hidden = !s.mine.length;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = cur();
      if (!a || a < 5 || a > 10000) { otherF.hidden = false; err.hidden = false; other.classList.add('bad'); other.focus(); return; }
      var anon = $('fundA').checked, name = $('fundN').value.replace(/\s+/g, ' ').trim().slice(0, 40), hp = $('fundH') ? $('fundH').value : '';
      var g = { n: anon || !name ? 'Anonymous' : name, a: a, m: $('fundM').value.replace(/\s+/g, ' ').trim().slice(0, 80), h: H.PBY[hp] ? hp : '', w: Date.now() };
      saveGift(t.id, g);
      var ib = H.sget('af_inbox', []); if (!Array.isArray(ib)) ib = [];
      ib.unshift({ kind: 'Team fundraiser gift', when: g.w, fields: [['Team', t.name], ['Amount', money(g.a)], ['From', g.n]].concat(g.h ? [['In honor of', H.PBY[g.h].name]] : []).concat(g.m ? [['Message', g.m]] : []).concat([['Checkout', 'Sample, no money moved']]) });
      H.sset('af_inbox', ib.slice(0, 200));
      redraw();
      var esc = H.esc;
      done.innerHTML = '<b class="disp">Thank you' + (g.n === 'Anonymous' ? '' : ', ' + esc(g.n)) + '.</b><p>Your ' + money(g.a) + (g.h ? ' in honor of ' + esc(short(H.PBY[g.h])) : '') + ' is on the supporter wall on this device, and the bar moved.</p>' +
        '<p class="fund-done__fine">Sample site, so no money moved. In the full build, checkout runs through the club\'s own payment account or the AF app, and you get a receipt by email.</p>' +
        '<div class="fund-done__act"><a class="btn btn--sm" href="#fundWall">See the wall</a><a class="btn btn--sm" href="#share">Share this page</a><button type="button" class="btn btn--sm" id="fundAgain">Give again</button></div>';
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
      if (done.scrollIntoView) done.scrollIntoView({ block: 'nearest' });
    });
    done.addEventListener('click', function (e) {
      if (!e.target.closest('#fundAgain')) return;
      form.reset(); amt = 50; other.value = ''; otherF.hidden = true;
      document.querySelectorAll('[data-amt]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.amt === '50')); });
      label(); done.hidden = true; form.hidden = false; go.focus();
    });
    $('fundClear').addEventListener('click', function () { clearGifts(t.id); redraw(); done.hidden = true; form.hidden = false; });
    var lbAll = $('fundLbAll');
    if (lbAll) lbAll.addEventListener('click', function () { all = !all; $('fundLb').innerHTML = boardHtml(t, stat(t), all); lbAll.setAttribute('aria-expanded', String(all)); lbAll.textContent = all ? 'Show the top 6' : 'Show all ' + t.roster.length + ' players'; });
    var cp = $('fundCopy');
    cp.addEventListener('click', function () {
      var u = cp.dataset.url, ok = function () { cp.textContent = 'Link copied'; }, fall = function () {
        var ta = document.createElement('textarea'); ta.value = u; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-200px'; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); ok(); } catch (e) { window.prompt('Copy this link', u); } ta.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, fall); else fall();
    });
  };

  /* ---------- small card for a team page ---------- */
  X.blocks.teamFund = function (h, t) {
    H = h; if (!t) return '';
    var esc = H.esc, s = stat(t);
    return '<div class="fund-mini"><div class="fund-mini__info"><div class="fund-mini__top"><p class="kicker">Team fundraiser</p>' + H.sample('Sample numbers') + '</div>' +
      '<h2 class="fund-mini__why">' + esc(s.why.t) + '</h2><p class="fund-mini__amt"><b>' + money(s.raised) + '</b> raised of ' + money(s.goal) + '</p>' + bar(s.pct) +
      '<p class="fund-mini__nums">' + s.pct + '% / ' + s.sup + ' supporters / ' + s.days + ' days left</p></div>' +
      '<div class="fund-mini__act"><a class="btn btn--red" href="fundraise.html?t=' + esc(t.id) + '#give">Give to this team ' + H.I.arrow + '</a><a class="more" href="fundraise.html?t=' + esc(t.id) + '">See the fundraiser</a></div></div>';
  };

  /* ---------- home page block ---------- */
  X.blocks.fundTeaser = function (h) {
    H = h; var esc = H.esc, L = featured(), picks = [];
    [0, 6, 9, 4, 1].forEach(function (i) { var t = L[i]; if (t && picks.length < 3 && picks.every(function (p) { return p.reg !== t.reg; })) picks.push(t); });
    L.forEach(function (t) { if (picks.length < 3 && picks.indexOf(t) < 0) picks.push(t); });
    return '<section class="sec sec--soft fund-tz"><div class="wrap split fund-tz__in"><div><p class="kicker">Team fundraisers</p>' +
      '<h2 class="disp" style="font-size:clamp(28px,7.4vw,54px);margin:12px 0 16px">Help a team <span class="wm">get there.</span></h2>' +
      '<p class="lead">Entry fees, hotels and gas add up fast. Every AF team has its own page where family and friends can chip in.</p>' +
      '<div class="hero__cta"><a class="btn btn--ink" href="fundraise.html">See team fundraisers ' + H.I.arrow + '</a><a class="btn" href="fundraise.html#start">Start one</a></div></div>' +
      '<div class="fund-tz__list"><p class="fund-tz__lab">Raising right now ' + H.sample('Sample numbers') + '</p>' + picks.map(function (t) {
        var s = stat(t);
        return '<a class="fund-tz__row" href="fundraise.html?t=' + esc(t.id) + '"><span class="fund-tz__pic"><img src="' + esc(t.photo.replace('.webp', '-sm.webp')) + '" loading="lazy" alt=""></span>' +
          '<span class="fund-tz__t"><b>' + esc(t.name) + '</b>' + bar(s.pct) + '<em><strong>' + money(s.raised) + '</strong> of ' + money(s.goal) + ' / ' + s.days + ' days left</em></span></a>';
      }).join('') + '</div></div></section>';
  };
})();

(function () {
  var D = window.DB, S = window.SL, page = document.body.dataset.page, arg = document.body.dataset.arg, Q = new URLSearchParams(location.search);
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = S.esc, L = function (w, o) { return S.svg(w, o); }, kit = { white: 'kw', black: 'kb', blue: 'kp', stripe: 'ks' }, CAT = 'img/cat-sm.webp';
  var team = function (id) { return D.teams.filter(function (t) { return t.id === id; })[0]; };
  var pic = function (n, w, h, alt, eager, style) { return '<img src="img/' + n + '.webp" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '"' + (eager ? '' : ' loading="lazy"') + (style ? ' style="' + style + '"' : '') + '>'; };
  var teamName = function (t) { return t.age + ' ' + t.name + (t.with ? '/' + t.with : ''); };
  var teamHref = function (t) { return t.page ? 'team-' + t.id + '.html' : 'teams.html#' + t.id; };
  var face = function (t, lazy) { return '<img class="face" src="img/coaches/' + t.face + '.webp" width="223" height="223" alt="' + (t.faceName || 'Coach ' + t.name) + '"' + (lazy ? ' loading="lazy"' : '') + '>'; };
  var maps = function (a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a); };
  var NAV = [['teams', 'Teams', 'teams.html'], ['tryouts', 'Tryouts', 'tryouts.html'], ['commits', 'Commits', 'commits.html'], ['wins', 'Wins', 'wins.html'], ['smash', 'Pumpkin Smash', 'pumpkin-smash.html'], ['jersey', 'Your jersey', 'jersey.html'], ['club', 'The club', 'club.html'], ['photos', 'Photos', 'photos.html'], ['news', 'News', 'news.html'], ['contact', 'Contact', 'contact.html']];
  var FANGS = '<svg class="fangs" viewBox="0 0 375 96" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path fill="currentColor" d="M26 0C22 40 40 74 74 95 60 68 58 34 66 0ZM349 0C353 40 335 74 301 95 315 68 317 34 309 0Z"/></svg>';
  var SENT = '<p class="note">This is a sample site. Nothing was sent or saved.</p>';

  /* ---------- pieces ---------- */
  function teamOptions(sel, some) { return D.teams.filter(some || function () { return 1; }).map(function (t) { return '<option value="' + t.id + '"' + (t.id === sel ? ' selected' : '') + '>' + teamName(t) + '</option>'; }).join(''); }
  // page title band. On a phone the sentence sits under the band (or under its photo), on a computer in the band's right half
  function title(word, k, say, o) { o = o || {}; return '<div class="band"><section class="title ' + k + (o.tuck ? ' tk' : '') + '"' + (o.bite == null ? '' : ' style="--b:' + o.bite + '"') + '><div class="wrap">' + (o.tuck ? '<div class="mi">' + o.tuck + '</div>' : '') + '<h1>' + L(word, o) + '</h1></div></section>' + (o.photo || '') + (say ? '<div class="wrap say' + (o.dk ? ' dk' : '') + '"><p>' + say + '</p></div>' : '') + '</div>'; }
  function shot(n, w, h, alt, cap, cls) { return '<button class="shot ' + (cls || '') + '" data-lb="' + n + '|' + esc(cap) + '" aria-label="Enlarge the photo">' + pic(n, w, h, alt, 1) + '</button>'; }
  function leadPhoto(n, w, h, alt, cap) { return '<section>' + shot(n, w, h, alt, cap, 'lead1') + '<p class="cap wrap">' + cap + '</p></section>'; }
  // photo in the left half on a computer, full width on a phone, tucked under the title band either way
  function halfPhoto(n, w, h, alt, cap, right) { return '<section class="hf"><div class="wrap split"><div class="hp">' + shot(n, w, h, alt, cap) + '<p class="cap">' + cap + '</p></div><div class="ht">' + right + '</div></div></section>'; }
  function floor(name, num, k, side, id) { return '<div class="floor"' + (id ? ' id="' + id + '"' : '') + ' style="background:' + S.KIT[k].bg + '">' + S.jersey(name, num, k, CAT, side) + '</div>'; }
  function commitRow(c) {
    var who = '<div class="who"><span class="fn">' + c.first + '</span>' + L(c.last) + '<p><b>' + c.to + '</b><br>' + (c.year ? 'Class of ' + c.year + ', ' : '') + c.team + '</p>' + (c.more ? '<p>' + c.more + '</p>' : '') + '</div>';
    if (c.photo) return '<article class="pl ph ' + c.k + '" id="' + c.id + '">' + shot(c.photo, c.w, c.h, c.alt, c.alt) + who + '</article>';
    if (c.pic) return '<article class="pl has ' + c.k + '" id="' + c.id + '">' + who + '<img class="cut" src="img/commits/' + c.id + '.webp" width="' + c.w + '" height="' + c.h + '" alt="' + c.first + ' ' + c.last + '" loading="lazy"></article>';
    return '<article class="pl ' + c.k + '" id="' + c.id + '">' + who + '</article>';
  }
  function win(w, eager, lvl, text) {
    lvl = lvl || 'h3';
    return '<article class="win' + (text ? ' wt kr' : '') + '">' + (text ? '' : '<button class="shot" data-lb="' + w.img + '|' + esc(w.team + ', ' + w.what + ', ' + w.d) + '" aria-label="Enlarge the photo">' + pic(w.img, w.w, w.h, w.team + ' at the ' + w.what, eager) + '</button>') + '<div class="wd"><span class="res">' + w.res + '</span><' + lvl + ' class="what">' + w.what + '</' + lvl + '><p><span class="when">' + (w.t && page !== 'team' ? '<a href="team-' + w.t + '.html">' + w.team + '</a>' : w.team) + '</span>. ' + w.d + (w.where ? ', ' + w.where : '') + '.</p><p class="tx">' + w.txt + '</p></div></article>';
  }
  var NOTRY = 'No tryouts until ' + D.tryouts.week + '.', withName = function (t) { return t.with ? '<i>with ' + t.with + '</i>' : ''; };
  function radios(name, list, sel) { return '<div class="pick">' + list.map(function (v, i) { v = [].concat(v); return '<label><input type="radio" name="' + name + '" value="' + v[0] + '"' + (v[0] === sel || (sel == null && !i) ? ' checked' : '') + '><span>' + (v[1] || v[0]) + '</span></label>'; }).join('') + '</div>'; }
  function field(label, name, type, extra) { return '<label class="f"><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '" ' + (extra || '') + '></label>'; }
  function two(a, b) { return '<div class="two">' + a + b + '</div>'; }
  var KITS = [['white', '<i class="sw-white"></i>White'], ['black', '<i class="sw-black"></i>Black'], ['blue', '<i class="sw-blue"></i>Blue'], ['stripe', '<i class="sw-stripe"></i>Stripe']];
  function parent() { return two(field('Parent or guardian', 'parent', 'text', 'required autocomplete="name"'), field('Cell phone', 'phone', 'tel', 'required autocomplete="tel"')) + field('Email', 'email', 'email', 'required autocomplete="email"'); }
  function contactForm(about) {
    var col = about === 'college';
    return '<form class="form" data-done="msg">' + (col ? '<label class="f"><span>Which team?</span><select name="team">' + teamOptions(Q.get('team'), function (x) { return /1[68]U/.test(x.age); }) + '</select></label>' + two(field('Your name', 'name', 'text', 'required autocomplete="name"'), field('College', 'college', 'text', 'required autocomplete="organization"')) : '<fieldset><legend>What is it about?</legend>' + radios('about', ['A spot on a team', 'Tryouts', 'Pumpkin Smash', 'Something else']) + '</fieldset>' + field('Your name', 'name', 'text', 'required autocomplete="name"')) + field('Email', 'email', 'email', 'required autocomplete="email"') + '<label class="f"><span>' + (col ? 'Who or what are you looking for?' : 'Message') + '</span><textarea name="msg" required></textarea></label><button class="btn">Send</button></form>';
  }

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    return '<section class="hero"><div class="in"><div class="stage"><span class="mi" aria-hidden="true">Michigan</span><h1>' + S.logo('', 'Michigan Sabercats, girls travel softball in Muskegon') + '</h1><figure><img src="img/rings-2026.webp" srcset="img/rings-2026-sm.webp 900w, img/rings-2026.webp 1600w" sizes="(min-width:1000px) 840px, 100vw" width="1600" height="1100" alt="Thirteen 18U Nyenhuis players hold out their championship rings behind a gold cup" fetchpriority="high"><figcaption class="cap">18U Nyenhuis, Blue Chip Summer Slam, July 2026</figcaption></figure></div>' +
      '<div class="side"><div class="jj">' + S.jersey('Pastor', '16', 'black', CAT) + '</div><div class="names kw"><div class="wrap"><form id="nm" action="jersey.html"><label for="nmi">Put your last name in Sabercats letters</label><div class="prev" aria-live="polite">' + L('Pastor') + '</div><div class="row"><input type="text" id="nmi" name="name" maxlength="14" placeholder="Type a name" autocomplete="off" autocapitalize="words" spellcheck="false"><button class="btn">On a jersey</button></div></form></div></div></div></div></section>' +
      '<section class="next kr"><div class="wrap"><p>' + NOTRY + '<br>8U through 18U, and 23U.</p><a class="btn" href="tryouts.html">Get on the tryout list</a></div></section>' +
      '<section><div class="wrap sec s1"><h2 class="t">Every age from 8U to 18U</h2><p class="lead">Each team goes by its coach\'s name. Tap yours.</p></div><div class="wall">' + D.teams.map(function (t) { return '<a class="tile ' + kit[t.kit] + '" href="' + teamHref(t) + '" aria-label="' + teamName(t) + '">' + L(t.name, { hide: 1 }) + '<span class="tb">' + withName(t) + S.age(t.age) + '</span></a>'; }).join('') + '</div></section>' +
      '<section><div class="wrap sec"><h2 class="t">Three straight</h2><p class="lead s2">18U Nyenhuis won three tournaments in a row in June and July 2026.</p><div class="trio">' + win(D.wins[3]) + win(D.wins[2]) + win(D.wins[1], 0, 0, 1) + '</div><p class="s3"><a class="go2" href="wins.html">More Sabercats wins</a></p></div></section>' +
      '<section class="kb"><div class="wrap sec"><h2 class="t">College commits</h2><p class="lead s2">Sabercats from the classes of 2026 and 2027.</p><div class="roll">' + D.commits.map(function (c) { return '<a href="commits.html#' + c.id + '">' + L(c.last, { label: c.first + ' ' + c.last, par: 'xMinYMid' }) + '<span>' + c.first + '<br>' + c.to + '</span></a>'; }).join('') + '</div><p class="s3"><a class="btn" href="commits.html">Meet all of them</a></p></div></section>' +
      '<section><div class="wrap sec split mid"><div><h2 class="t">Pumpkin Smash</h2><p class="lead">Our own fall tournament for 9U to 13U. The ' + D.smash.n + ' one was ' + D.smash.dates + '. The trophy is cut in the shape of Michigan.</p><p class="s3"><a class="btn" href="pumpkin-smash.html">About the tournament</a></p></div>' + pic('pumpkin-2025', 1228, 841, 'The 12U Kelly team holds up one finger with the Michigan shaped Pumpkin Smash trophy') + '</div></section>' +
      '<section class="kr"><div class="wrap sec end"><h2 class="t">It\'s a great day to be a Sabercat</h2><p class="lead">Meet the coaches and see where the teams train.</p><p class="s3"><a class="btn" href="club.html">Coaches and training</a></p></div></section>';
  };

  P.teams = function () {
    return title('Teams', 'kr', 'Every age from 8U to 18U. Tap a team for its coach and how to ask about a spot.') +
      '<section class="aft tm"><div class="teams">' + D.teams.map(function (t) {
        return '<button class="tile team ' + kit[t.kit] + '" id="' + t.id + '" aria-expanded="false" aria-controls="in-' + t.id + '" aria-label="' + teamName(t) + '">' + L(t.name, { hide: 1 }) + '<span class="tb"><em></em>' + withName(t) + S.age(t.age) + '</span></button>' +
          '<div class="tin" id="in-' + t.id + '" hidden>' + (t.face ? '<figure>' + face(t, 1) + '<figcaption>' + (t.faceName || t.coach) + '</figcaption></figure>' : '') + '<div class="tx"><h2>' + t.coach + '</h2><p>' + (t.staff ? 'Head coach. ' + t.staff + '.' : / and /.test(t.coach) ? 'Coaching ' + t.age + ' together this season.' : 'Head coach, ' + t.age + '.') + '</p>' + (t.line ? '<p>' + t.line + '</p>' : '') + '<p>' + NOTRY + '</p></div><div class="acts">' + (t.page ? '<a class="btn" href="team-' + t.id + '.html">See the team</a>' : '') + '<a class="' + (t.page ? 'go2' : 'btn') + '" href="tryouts.html?team=' + t.id + '#list">Ask about a spot</a></div></div>';
      }).join('') + '</div></section>' +
      '<section class="kr"><div class="wrap sec end"><h2 class="t">Not on a team yet?</h2><p class="lead">' + NOTRY + '</p><p class="s3"><a class="btn" href="tryouts.html">Get on the tryout list</a></p></div></section>';
  };

  var TP = {
    nyenhuis: { bite: -.06, photo: ['rings-2026', 1600, 1100, '18U Nyenhuis with the Blue Chip Summer Slam cup and rings'], cap: 'With the cup and the rings, July 2026' },
    jacobs: {},
    morrissey: { bite: 0, photo: ['morrissey-16u', 1400, 957, 'Coach Morrissey\'s 16U team from the 2025-26 season'], cap: 'Coach Morrissey\'s 16U team, 2025-26' },
    pastor: { bite: 0, half: 1, photo: ['scenic-2026', 1266, 530, '16U Pastor at the Scenic City Showcase'], cap: '16U Pastor in Ringgold, Georgia' },
    kelly: { bite: -.07, photo: ['pumpkin-2025', 1228, 841, '12U Kelly with the 2025 Pumpkin Smash trophy'], cap: 'The 12U Kelly team with the Michigan shaped trophy' }
  };
  P.team = function () {
    var t = team(arg), x = TP[arg], ph = x.photo, ws = D.wins.filter(function (w) { return w.t === arg; }), cs = D.commits.concat(D.alumni).filter(function (c) { return c.t === arg; }), extra = '';
    if (arg === 'pastor') extra = '<div class="big"><b>Gold</b><p>Coach Pastor\'s 14U team won the Michigan College Exposure Tournament in July 2025.</p></div>';
    if (arg === 'kelly') extra = '<div class="big"><b>30-10-1</b><p>Coach Kelly\'s 10U team in the summer of 2024.</p></div>';
    var isLead = function (w) { return ph && w.img === ph[0]; }, rest = ws.filter(function (w) { return !isLead(w); }), lead = ws.filter(isLead)[0];
    var coach = '<div class="cch"><figure>' + face(t) + (t.with ? '<figcaption>' + t.faceName + '</figcaption>' : '') + '</figure><div><h2>' + t.coach + '</h2><p>' + (t.with ? 'Coaching 18U together this season.' : 'Head coach, ' + t.age + '.') + (arg === 'pastor' ? ' Also one of two coaches to ask about the Pumpkin Smash.' : '') + '</p></div></div>';
    var bigs = (lead ? '<div class="big"><b>' + lead.res + '</b><p><strong>' + lead.what + '</strong>, ' + lead.d + (lead.where ? ', ' + lead.where : '') + '. ' + lead.txt + '</p></div>' : '') + extra;
    if (!bigs) bigs = '<div class="big"><b>Tryouts</b><p>' + NOTRY + ' <a href="tryouts.html">How they work</a></p></div>';
    return title(t.name, kit[t.kit], '', { tuck: withName(t) + S.age(t.age), label: teamName(t), bite: x.bite, photo: ph && !x.half ? leadPhoto(ph[0], ph[1], ph[2], ph[3], x.cap) : '' }) +
      (x.half ? halfPhoto(ph[0], ph[1], ph[2], ph[3], x.cap, coach + '<div class="bigs">' + bigs + '</div>') : '<section><div class="wrap sec split' + (ph ? '' : ' under') + '">' + coach + '<div class="bigs">' + bigs + '</div></div></section>') +
      (rest.length ? '<section><div class="wrap tick s4">' + rest.map(function (w) { return win(w); }).join('') + '</div></section>' : '') +
      (cs.length ? '<section class="kb"><div class="wrap ch"><h2 class="t">' + (arg === 'pastor' ? 'Coach Pastor\'s players in college' : arg === 'nyenhuis' ? 'Playing in college' : 'Headed to college') + '</h2></div><div class="co n' + cs.length + '">' + cs.map(commitRow).join('') + '</div></section>' : '') +
      '<section class="' + (cs.length ? '' : 'kr') + '"><div class="wrap sec end"><h2 class="t">Ask about ' + teamName(t) + '</h2><p class="lead">' + (/1[68]/.test(t.age) ? 'Looking for a spot, or coaching at a college and want to see them play?' : 'Looking for a spot for your player?') + '</p><div class="acts"><a class="btn" href="tryouts.html?team=' + t.id + '#list">Ask about a spot</a>' + (/1[68]/.test(t.age) ? '<a class="go2" href="contact.html?team=' + t.id + '&about=college#write">College coaches</a>' : '') + '</div></div></section>';
  };

  P.commits = function () {
    return title('Commits', 'kr', 'Sabercats playing in college, or on their way.') +
      '<section class="aft"><div class="wrap"><h2 class="t">Classes of 2026 and 2027</h2></div><div class="co">' + D.commits.map(commitRow).join('') + '</div></section>' +
      '<section id="alumni"><div class="wrap sec s1"><h2 class="t">Alumni</h2></div><div class="co n2">' + D.alumni.map(commitRow).join('') + '</div></section>' +
      '<section><div class="wrap sec split"><div><h2 class="t">For college coaches</h2><p class="lead">Tell us who you want to see and we will put you in touch with her coach.</p><p class="s3"><a class="go2" href="player.html">See a sample player page</a></p></div>' + contactForm('college') + '</div></section>';
  };

  P.wins = function () {
    return title('Wins', 'kb', 'Highlights from the last two seasons.') + '<section class="aft"><div class="wrap tick first s4">' + D.wins.map(function (w, i) { return win(w, i < 1, 'h2'); }).join('') + '</div></section>' +
      '<section class="kr"><div class="wrap sec"><h2 class="t">Where champions are made</h2><p class="lead">One long table of Sabercats hardware, from 2017 and 2018.</p></div>' + pic('trophies', 1900, 300, 'A long table covered in Sabercats tournament trophies and plaques', 0, 'width:100%;min-height:130px;object-fit:cover') + '</section>';
  };

  P.smash = function () {
    var m = D.smash;
    return title('Pumpkin Smash', 'kr', 'Every fall the Sabercats run their own tournament for 9U to 13U.', { bite: 0, photo: leadPhoto('pumpkin-2025', 1228, 841, '12U Kelly with the Michigan shaped trophy', 'Our 12U Kelly team won the 7th one in 2025 and took home the Michigan shaped trophy.') }) +
      '<section><div class="wrap sec"><h2 class="t">The ' + m.n + ' annual, ' + m.dates + '</h2><dl class="facts x"><div><dt>Ages</dt><dd>' + m.ages + '</dd></div><div><dt>Games</dt><dd>' + m.format + '</dd></div><div><dt>Entry</dt><dd>' + m.fee + ' a team</dd></div>' + m.fields.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd><a href="' + maps(f[1] + ', MI') + '" target="_blank" rel="noopener">' + f[1] + '</a></dd></div>'; }).join('') + '</dl><p class="s3"><button class="lk go2" data-lb="flyer-2026|The 2026 Pumpkin Smash flyer">See the 2026 flyer</button></p></div></section>' +
      '<section class="kb"><div class="wrap sec split"><div><h2 class="t">Bring a team next fall</h2><p class="lead">The 2027 dates are not out yet. Leave your team and we will write when entries open.</p></div><form class="form" data-done="smash"><fieldset><legend>Age group</legend>' + radios('age', ['9U', '10U', '11U', '12U', '13U']) + '</fieldset>' + field('Team name', 'team', 'text', 'required') + two(field('Coach', 'coach', 'text', 'required autocomplete="name"'), field('Town', 'town')) + field('Email', 'email', 'email', 'required autocomplete="email"') + '<button class="btn">Tell me when it opens</button></form></div></section>';
  };

  P.tryouts = function () {
    var pre = team(Q.get('team'));
    return title('Tryouts', 'kr', NOTRY, { bite: -.11, photo: leadPhoto('geoghan-16u', 1500, 767, 'Twelve Sabercats in blue pinstripe Cats jerseys', 'Coach Geoghan\'s 16U team') }) +
      '<section class="aft"><div class="wrap split s4"><div><h2 class="t">Before you plan your summer</h2><p class="lead">The Sabercats are in the later tryout window for the fall 2027 season, along with 15 or more area organizations. The days, times and location will go on the season flyer and on this page.</p><p class="s3"><a class="btn" href="#list">Get on the list</a></p></div><dl class="facts"><div><dt>Age groups</dt><dd>' + D.tryouts.ages.join(', ') + '</dd></div><div><dt>Last summer</dt><dd>Four dates in July on the Reeths-Puffer varsity and JV fields. $10 a player, and a record turnout.</dd></div></dl></div></section>' +
      '<section class="kb" id="list"><div class="wrap sec split"><div><h2 class="t">' + (pre ? 'Ask about ' + teamName(pre) : 'Get on the list') + '</h2><p class="lead">' + (pre ? 'Tell us about your player and we will pass it to ' + pre.coach + '.' : 'Tell us who is coming. You will hear from us as soon as the dates are set.') + '</p></div>' +
      '<form class="form" data-done="tryout">' + (pre ? '<input type="hidden" name="team" value="' + pre.id + '">' : '<fieldset><legend>Age group for fall 2027</legend>' + radios('age', D.tryouts.ages, '12U') + '</fieldset>') + two(field('Player\'s first name', 'first', 'text', 'required maxlength="20" autocomplete="off"'), field('Player\'s last name', 'last', 'text', 'required maxlength="14" autocomplete="off"')) + field('Positions she plays', 'pos', 'text', 'placeholder="Pitcher, third base" autocomplete="off"') + parent() + '<button class="btn">' + (pre ? 'Send it to the coach' : 'Put her on the list') + '</button></form></div></section>' +
      '<section><div class="wrap sec"><h2 class="t">Already made a team?</h2><p class="lead">Fill in her uniform and contact details here.</p><p class="s3"><a class="btn" href="register.html">Team registration</a></p></div></section>';
  };

  P.register = function () {
    var o = ['Youth small', 'Youth medium', 'Youth large', 'Adult small', 'Adult medium', 'Adult large', 'Adult XL'].map(function (s) { return '<option>' + s + '</option>'; }).join(''), nb = 'inputmode="numeric" pattern="[0-9]{1,2}" maxlength="2" ';
    return title('Made the team', 'kr', 'Registration for players who already have a spot.') +
      '<section class="aft"><div class="wrap s4"><form class="form rg" id="reg" data-done="reg"><div><p class="note">Sample form. No payment is taken here.</p><label class="f"><span>Team</span><select name="team">' + teamOptions('grossenbacher') + '</select></label>' + two(field('First name', 'first', 'text', 'required maxlength="20" autocomplete="off"'), field('Last name', 'last', 'text', 'required maxlength="14" autocomplete="off"')) + two(field('Number she wants', 'num', 'text', nb + 'required placeholder="7"'), field('Second choice', 'num2', 'text', nb)) + '</div>' + floor('Your name', 7, 'white', 'back', 'regj') + '<div>' + two('<label class="f"><span>Jersey size</span><select name="js">' + o + '</select></label>', '<label class="f"><span>Pants size</span><select name="ps">' + o + '</select></label>') + parent() + '<button class="btn">Finish registration</button></div></form></div></section>';
  };

  P.jersey = function () {
    return title('Your jersey', 'kr', 'Any name, set in the club\'s own letters.', { dk: 1 }) +
      '<section class="aft jp"><div class="wrap s4"><form id="mk" class="maker"><div class="row nn"><label class="f"><span>Last name</span><input type="text" name="name" maxlength="14" value="' + esc((Q.get('name') || 'Pastor').slice(0, 14)) + '" autocomplete="off" spellcheck="false"></label><label class="f"><span>Number</span><input type="text" name="num" inputmode="numeric" maxlength="2" value="' + (Q.get('num') || '16').replace(/\D/g, '').slice(0, 2) + '" autocomplete="off"></label></div><div class="show"><div class="floor" id="mj"></div><fieldset class="side2"><legend class="sr">Side of the jersey</legend>' + radios('side', [['back', 'Back'], ['front', 'Front']], 'back') + '</fieldset></div><div class="rest"><fieldset class="swatch"><legend>Uniform</legend>' + radios('kit', KITS, 'white') + '</fieldset><button type="button" class="btn" id="save">Save the picture</button><p class="note s3" id="msg" aria-live="polite">Good for a team chat, a birthday or a yard sign. The name stays on your phone.</p></div></form></div></section>' +
      '<section class="kb"><div class="wrap sec split mid"><div><h2 class="t">Where the letters come from</h2><p class="lead">The club\'s own wordmark. Its A and its R grow two long curved teeth, so every name here gets a pair too.</p></div><div class="src">' + S.logo() + '</div></div></section>';
  };

  P.club = function () {
    var n = D.nlp;
    return title('The club', 'kr', 'Girls travel softball in Muskegon, Michigan.', { dk: 1, bite: 0 }) +
      halfPhoto('jozsa-18u', 1200, 1030, 'Ten Sabercats in white pinstripe jerseys', 'Coach Jozsa\'s 18U team', '<h2 class="t">What we are here for</h2><p class="lead">' + D.mission + '</p>') +
      '<section class="kb"><div class="wrap sec"><h2 class="t">Coaches</h2><div class="faces">' + D.teams.filter(function (t) { return t.face; }).map(function (t) { return '<a href="' + teamHref(t) + '">' + face(t, 1) + '<b>' + (t.faceName || (t.with ? 'Coach ' + t.name : t.coach)) + '</b><span>' + t.age + '</span></a>'; }).join('') + '</div><p class="lead s3">Also coaching this season: Hall (18U), Nick Morgan and Kyle Finkbeiner (16U), Foster and Coach Kolk (14U), Josh Kevwitch (13U), Matt Grossenbacher and Wright (12U), Jeremie Foster (10U), Kendall Greene (9U), Snyder and Morgan (8U).</p><p class="s3"><a class="btn" href="teams.html">All the teams</a></p></div></section>' +
      '<section><div class="wrap sec split"><div><h2 class="t">Where we train</h2><p class="lead">Sabercats train at ' + n.name + ', with year-round space for lessons, reps and off-season work under one roof.</p><p>Six multi-use tunnels, five for hitting and one mostly for pitching, plus HitTrax.</p></div><div><a href="' + n.url + '" target="_blank" rel="noopener"><img src="img/nlp.webp" width="512" height="198" alt="Next Level Players" loading="lazy" style="width:260px"></a><p class="s3"><a href="' + maps(n.addr) + '" target="_blank" rel="noopener">' + n.addr + '</a><br><a href="tel:' + n.tel + '">' + n.phone + '</a></p></div></div></section>';
  };

  P.photos = function () { return title('Photos', 'kb', 'Sabercats teams and the tournaments they have won. Tap one to see it large.') + '<section class="aft"><div class="gal">' + D.photos.map(function (p, i) { return '<button data-lb="' + p[0] + '|' + esc(p[3]) + '">' + pic(p[0], p[1], p[2], p[3], i < 1) + '<span>' + p[3] + '</span></button>'; }).join('') + '</div></section>'; };

  P.news = function () {
    return title('News', 'kr', 'From the 2026 season.', { dk: 1 }) + '<section class="under"><div class="wrap s4"><ul class="items">' + D.news.map(function (n) {
      var im = n.tri ? '<a class="tri" href="' + n.a[0] + '" aria-label="' + esc(n.h) + '">' + n.tri.map(function (id) { var c = D.commits.filter(function (q) { return q.id === id; })[0]; return '<span class="' + c.k + '"><img src="img/commits/' + c.id + '.webp" width="' + c.w + '" height="' + c.h + '" alt="' + c.first + ' ' + c.last + '"><b>' + c.first + '</b></span>'; }).join('') + '</a>' : n.img ? shot(n.img[0], n.img[1], n.img[2], n.h, n.h) : '';
      return '<li class="' + (im ? 'im' : '') + (n.tri ? ' top1' : '') + '"><span class="when">' + n.d + '</span><div class="nw"><h2>' + n.h + '</h2><p>' + n.p + '</p><p><a class="go2" href="' + n.a[0] + '">' + n.a[1] + '</a></p></div>' + im + '</li>';
    }).join('') + '</ul></div></section>';
  };

  P.contact = function () {
    var c = D.club, col = Q.get('about') === 'college';
    return title('Contact', 'kr', 'Call, text, email or write to us here.', { dk: 1 }) +
      halfPhoto('sunset-2025', 1500, 1054, 'Eleven Sabercats with their Sunset Showdown plaques', '18U Willea, Sunset Showdown champions, July 2025', '<dl class="facts"><div><dt>Call or text</dt><dd><a href="tel:' + c.tel + '">' + c.phone + '</a></dd></div><div><dt>Email</dt><dd><a href="mailto:' + c.email + '">' + c.email + '</a></dd></div><div><dt>Facebook</dt><dd><a href="' + c.fb + '" target="_blank" rel="noopener">Michigan Sabercats</a></dd></div></dl>') +
      '<section class="kb" id="write"><div class="wrap sec split"><div><h2 class="t">' + (col ? 'College coaches' : 'Write to us') + '</h2><p class="lead">' + (col ? 'Tell us who you want to see and we will put you in touch with her coach.' : 'About a spot on a team, tryouts, the Pumpkin Smash or anything else.') + '</p></div>' + contactForm(col ? 'college' : '') + '</div></section>';
  };

  P.player = function () {
    var r = function (a, b) { return '<div class="stat"><b>' + a + '</b><span>' + b + '</span></div>'; };
    return title('Player', 'ks', 'Sample player. Not a real person. Every number on this page is a sample.', { tuck: 'Sample' }) +
      '<section class="aft"><div class="wrap split s4">' + floor('Player', '00', 'stripe', 'back') + '<div><h2 class="t">Sample Player, class of 2028</h2>' + r('Positions', 'Shortstop, second base') + r('Bats and throws', 'Right, right') + r('Team', '16U') + r('Home to first', '2.95 seconds') + r('Overhand throw', '61 mph') + r('Exit velocity', '68 mph') + '<p class="s3"><a class="btn" href="contact.html?about=college#write">Ask her coach</a></p></div></div></section>' +
      '<section class="kb"><div class="wrap sec"><h2 class="t">Where to watch her</h2><p class="note">Sample schedule.</p>' + r('June 2027', 'Summer showcase, Grand Blanc') + r('July 2027', 'College exposure weekend, Lansing') + '</div></section>';
  };

  /* ---------- shell ---------- */
  var cur = page === 'team' ? 'teams' : page, catImg = '<img src="' + CAT + '" width="169" height="180" alt="">';
  document.body.innerHTML = '<a class="skip" href="#main">Skip to the page</a><header class="top"><div class="wrap"><a class="cat" href="index.html">' + catImg + (page === 'home' ? '<span>Girls travel softball<br>in Muskegon, Michigan</span>' : '<span><b>Michigan Sabercats</b></span>') + '</a><nav aria-label="Main">' + NAV.slice(0, 7).map(function (n) { return '<a href="' + n[2] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav><button class="menub" aria-label="Open the menu" aria-expanded="false">' + L('Menu', { hide: 1, nofang: 1 }) + '</button></div></header><main id="main">' + (P[page] || P.home)() + '</main>' +
    '<footer><div class="wrap"><a class="fl" href="index.html" aria-label="Home">' + catImg + S.logo() + '</a><div><div class="links">' + NAV.map(function (n) { return '<a href="' + n[2] + '">' + n[1] + '</a>'; }).join('') + '</div><div class="links"><a href="mailto:' + D.club.email + '">' + D.club.email + '</a><a href="' + D.club.fb + '" target="_blank" rel="noopener">Facebook</a></div></div><small>Sample site built for Michigan Sabercats by Main Line Web Design. Not the club\'s official site.</small></div></footer>' +
    '<div class="mouth" hidden role="dialog" aria-modal="true" aria-label="Menu"><div class="jaw"></div>' + FANGS + '<div class="bar"><a href="index.html" aria-label="Home">' + catImg + '</a><button>Close</button></div><ul>' + NAV.map(function (n) { return '<li><a href="' + n[2] + '">' + n[1] + '</a></li>'; }).join('') + '</ul></div>';

  // menu
  var mouth = $('.mouth'), mb = $('.menub');
  function menu(on) { mouth.hidden = !on; mb.setAttribute('aria-expanded', String(on)); document.documentElement.style.overflow = on ? 'hidden' : ''; (on ? $('.mouth .bar button') : mb).focus(); }
  mb.onclick = function () { menu(true); }; $('.mouth .bar button').onclick = function () { menu(false); };

  // name strip on the home page
  var nmi = $('#nmi');
  if (nmi) {
    nmi.value = ''; nmi.addEventListener('input', function () { var w = S.clean(nmi.value).trim() || 'Pastor'; $('.names .prev').innerHTML = L(w); $('.jj').innerHTML = S.jersey(w, '16', 'black', CAT); });
    $('#nm').addEventListener('submit', function (e) { e.preventDefault(); location.href = 'jersey.html?name=' + encodeURIComponent(nmi.value.trim() || 'Pastor'); });
    $('.names .prev').onclick = function () { nmi.focus(); };
  }

  // jersey maker
  var mk = $('#mk');
  if (mk) {
    var E = mk.elements, catData = '', draw = function () { var k = E.kit.value; $('#mj').style.background = S.KIT[k].bg; $('#mj').innerHTML = S.jersey(E.name.value, E.num.value, k, CAT, E.side.value); };
    mk.addEventListener('input', draw); mk.addEventListener('submit', function (e) { e.preventDefault(); document.activeElement.blur(); }); draw();
    fetch(CAT).then(function (r) { return r.blob(); }).then(function (b) { var f = new FileReader(); f.onload = function () { catData = f.result; }; f.readAsDataURL(b); });
    var load = function (svg) { return new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }); };
    var say = function (t) { $('#msg').textContent = t; };
    $('#save').onclick = function () {
      var k = S.KIT[E.kit.value], front = E.side.value === 'front', col = function (s) { return s.replace(/var\(--lf\)/g, k.wf).replace(/var\(--lo\)/g, k.wo).replace(/style="--r:[^"]*"/, ''); };
      // under the back goes the club's wordmark. The front already has it, so her name goes there
      var under = col(front ? L(E.name.value) : S.logo()), vb = under.match(/viewBox="([^"]+)"/)[1].split(' '), h = Math.min(170, 620 * vb[3] / vb[2]), w = h * vb[2] / vb[3];
      under = under.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="' + Math.round(w * 2) + '" height="' + Math.round(h * 2) + '" ');
      Promise.all([load(S.jersey(E.name.value, E.num.value, E.kit.value, catData, E.side.value).replace('<svg ', '<svg width="1040" height="946" ')), load(under)]).then(function (im) {
        var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 1200; x.fillStyle = k.bg; x.fillRect(0, 0, 1200, 1200);
        x.drawImage(im[0], 80, 34, 1040, 946); x.drawImage(im[1], 600 - w / 2, 1090 - h / 2, w, h);
        c.toBlob(function (b) {
          var nm = 'sabercats-' + (S.clean(E.name.value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'jersey') + '.png';
          var down = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nm; document.body.appendChild(a); a.click(); a.remove(); say('Saved to your downloads.'); };
          var file = window.File && new File([b], nm, { type: 'image/png' }), touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
          if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).then(function () { say('Done.'); }, function (e) { if (e && e.name === 'AbortError') say('Not saved. Tap the button to try again.'); else down(); });
          else down();
        }, 'image/png');
      }, function () { say('The picture could not be made in this browser. A screenshot works too.'); });
    };
  }
  var reg = $('#reg');
  if (reg) reg.addEventListener('input', function () { $('#regj').innerHTML = S.jersey(reg.elements.last.value || 'Your name', reg.elements.num.value || 7, 'white', CAT); });

  // teams: a tap opens the coach right under that row
  function tog(b, on) {
    var y = b.getBoundingClientRect().top;
    $$('.team').forEach(function (o) { var me = o === b && on; o.setAttribute('aria-expanded', String(me)); document.getElementById('in-' + o.id).hidden = !me; });
    window.scrollBy(0, b.getBoundingClientRect().top - y);
  }
  $$('.team').forEach(function (b) { b.onclick = function () { tog(b, b.getAttribute('aria-expanded') !== 'true'); }; });

  // sample forms
  $$('form.form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = {}, d = document.createElement('div'), k = f.dataset.done, t; new FormData(f).forEach(function (x, n) { v[n] = String(x); }); t = team(v.team); d.className = 'done'; d.tabIndex = -1;
      if (k === 'tryout') d.innerHTML = '<h2 class="t">' + (t ? 'Your note about ' + esc(v.first) + ' goes to ' + t.coach + '.' : esc(v.first) + ' is on the ' + esc(v.age) + ' list.') + '</h2>' + floor(v.last, '', 'white', 'back') + SENT + '<p class="s3"><a class="btn" href="jersey.html?name=' + encodeURIComponent(v.last) + '">Try the other uniforms</a></p>';
      else if (k === 'reg') d.innerHTML = '<h2 class="t">' + esc(v.first) + ' is registered with ' + teamName(t) + '.</h2><p class="lead">Number ' + esc(v.num) + (v.num2 ? ', or ' + esc(v.num2) + ' if it is taken' : '') + '. Jersey ' + esc(v.js.toLowerCase()) + ', pants ' + esc(v.ps.toLowerCase()) + '.</p>' + SENT;
      else if (k === 'smash') d.innerHTML = '<h2 class="t">' + esc(v.team) + ' is on the ' + esc(v.age) + ' list.</h2>' + SENT;
      else d.innerHTML = '<h2 class="t">Thanks, ' + esc(v.name) + '.</h2>' + SENT;
      f.hidden = true; f.after(d); d.focus({ preventScroll: true }); var y = d.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) window.scrollBy(0, y - 80);
    });
  });

  // photo viewer
  function view(btn) {
    var set = btn.closest('.gal') ? $$('.gal button') : null, i = set ? set.indexOf(btn) : 0, box = document.createElement('div');
    box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo');
    function show() { var a = (set ? set[i] : btn).dataset.lb.split('|'); box.innerHTML = '<img src="img/' + a[0] + '.webp" alt="' + esc(a[1]) + '"><p>' + esc(a[1]) + '</p><button class="x">Close</button>' + (set ? '<button class="p">Previous</button><button class="n">Next</button>' : ''); $('.x', box).focus(); }
    function shut() { box.remove(); document.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; btn.focus(); }
    function step(n) { i = (i + n + set.length) % set.length; show(); }
    function key(e) { if (e.key === 'Escape') shut(); else if (set && e.key === 'ArrowRight') step(1); else if (set && e.key === 'ArrowLeft') step(-1); }
    box.addEventListener('click', function (e) { var c = e.target.className; if (c === 'p') step(-1); else if (c === 'n' || (set && e.target.tagName === 'IMG')) step(1); else shut(); });
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden'; document.addEventListener('keydown', key); show();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-lb]'); if (b) view(b); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mouth.hidden) menu(false); });

  // open the right team, or land on the right block
  function land() { var id = decodeURIComponent(location.hash.slice(1)), el = id && document.getElementById(id); if (!el) return; if (el.classList.contains('team')) tog(el, true); el.scrollIntoView(); }
  window.addEventListener('hashchange', land); land(); window.addEventListener('load', land);
})();

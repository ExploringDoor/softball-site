(function () {
  const B = window.B, page = document.body.dataset.page, app = document.getElementById('app');
  const qs = new URLSearchParams(location.search);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const im = (n, alt, x) => `<img src="img/${n}.webp" alt="${esc(alt)}" ${B.dim[n] && !/width=/.test(x || '') ? `width="${B.dim[n][0]}" height="${B.dim[n][1]}"` : ''} ${x == null ? 'loading="lazy"' : x}>`;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const tname = t => t.n === t.age + 'U' ? t.n : `${t.age}U ${t.n}`;
  const an = a => (a === 8 || a === 11 || a === 18 ? 'an' : 'a');
  const AGES = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

  /* ---------- ground plan, drawn to scale: 100 units = 1 foot, lines 4 inches ---------- */
  const cleat = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><path d="M-6 -64c17-3 27 11 27 33 0 20-8 30-8 48 0 16 5 24 4 38-1 13-10 19-20 19s-19-7-20-20c-1-15 3-23 1-40-2-18-10-26-10-43 0-21 10-32 26-35z" fill="#5d0208" fill-opacity=".62"/><g fill="#cb111a"><circle cx="-6" cy="-47" r="5"/><circle cx="-22" cy="-27" r="5"/><circle cx="12" cy="-29" r="5"/><circle cx="-17" cy="-6" r="5"/><circle cx="8" cy="-8" r="5"/><circle cx="-13" cy="38" r="5"/><circle cx="7" cy="38" r="5"/><circle cx="-10" cy="57" r="5"/><circle cx="4" cy="57" r="5"/></g></g>`;
  const ground = (inner, opt) => `<div class="ground"><svg viewBox="-400 0 1400 1042" aria-hidden="true"><path class="fair" d="M588 162L4000 -3250V1792H1500L588 880Z"/><g fill="none" stroke="#fff" stroke-width="33">
    <rect x="16.5" y="16.5" width="567" height="367"/><rect x="16.5" y="658.5" width="567" height="367"/>
    <path d="M0 342H-4000M0 700H-4000"/><path d="M588 880L1500 1792M588 162L4000 -3250"/></g>
    <path d="M371 450V592H300L229 521L300 450Z" fill="#fff"/>${opt && opt.plate != null ? `<text x="${String(opt.plate).length > 2 ? 318 : 312}" y="526" font-family="Squada One" font-size="${String(opt.plate).length > 2 ? 78 : 104}" text-anchor="middle" dominant-baseline="central" fill="#0d0d0e">${esc(opt.plate)}</text>` : ''}
    ${opt && opt.prints ? `<g class="prints">${cleat(150, 842)}${cleat(450, 842, 1)}</g>` : ''}</svg><div class="near">${inner}</div></div>`;
  const plateSvg = t => `<svg class="plate" viewBox="0 0 100 100" aria-hidden="true"><path d="M2 2H98V52L50 98L2 52Z" fill="#fff"/><text x="50" y="50">${t}</text></svg>`;

  function paint(title, o) {
    o = o || {};
    const lines = o.lines || [title], two = lines.length > 1;
    const len = Math.max(...lines.map(l => l.length)), size = Math.min(two ? 1.32 : 2.2, 4.7 / (.5 * len));
    return `<div class="turf scene paint">${o.back ? `<a class="crumb" href="${o.back[1]}">${esc(o.back[0])}</a>` : ''}
      ${ground(`<h1 class="big${two ? ' two' : ''}" style="font-size:calc(var(--u)*${size.toFixed(2)})">${lines.map(esc).join('<br>')}</h1>`, o)}</div>`;
  }
  /* photo openers: a real picture with the title on a white label, like the two boxes on the home page */
  const opener = (cls, title, media, sub) => `<section class="opn ${cls}">${media}<div class="wrap"><div class="tag"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div></section>`;
  const wide = (n, alt, cap) => `<button class="ph" data-ph="${n}" data-cap="${esc(cap || alt)}">${im(n, alt, 'class="wide"')}</button>`;

  /* ---------- shell ---------- */
  const L = {
    play: [['Teams', 'teams.html'], ['Showcase', 'showcase.html'], ['Tryouts', 'tryouts.html'], ['Players board', 'players.html'], ['College', 'commits.html'], ['Results', 'results.html'], ['Register', 'register.html']],
    train: [['Lesson prices', 'lessons.html'], ['Instructors', 'lessons.html#staff'], ['Summer camps', 'camps.html'], ['The building', 'facility.html'], ['The field', 'facility.html#field'], ['Rentals, parties', 'facility.html#parties']],
    rest: [['Home', 'index.html'], ['About the Box', 'about.html'], ['Box news', 'news.html'], ['Photos', 'photos.html'], ['Contact', 'contact.html']]
  };
  const as = l => l.map(([t, h]) => `<a href="${h}">${t}</a>`).join('');
  const header = `<header class="top"><div class="wrap"><a class="brand" href="index.html">${im('logo-box', 'Batters Box Baseball', 'width="420" height="410"')}<span>${page === 'home' ? 'Collierville, Tennessee<small>Since 2002</small>' : 'Batters Box Baseball<small>Collierville, Tennessee</small>'}</span></a>
    <nav class="tnav">${[['Teams', 'teams.html'], ['Showcase', 'showcase.html'], ['Tryouts', 'tryouts.html'], ['Lessons', 'lessons.html'], ['Players', 'players.html'], ['About', 'about.html']].map(([t, h]) => `<a href="${h}" class="${location.pathname.endsWith(h) ? 'on' : ''}">${t}</a>`).join('')}<a href="#" data-menu>More</a></nav>
    <button class="mbtn" data-menu aria-label="Open menu"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0H100V56L50 100L0 56Z" fill="#0d0d0e"/></svg><b>Menu</b></button></div></header>
    <div class="menu turf soft" id="menu" role="dialog" aria-label="Menu"><div class="bar"><a href="index.html">${im('logo-arch', 'Batters Box Baseball', '')}</a><button class="x" data-close>Close</button></div>
    <div class="two"><div class="bx"><h2>Play</h2>${as(L.play)}</div><div class="bx"><h2>Train</h2>${as(L.train)}</div></div><div class="rest">${as(L.rest)}</div></div>`;
  const footer = `<footer class="foot"><div class="wrap">${im('logo-arch', 'Batters Box Baseball')}<nav><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="lessons.html">Lessons</a><a href="facility.html">The building</a><a href="contact.html">Contact</a><a href="${B.fb}" target="_blank" rel="noopener">Facebook</a><a href="${B.ig}" target="_blank" rel="noopener">Instagram</a></nav>
    <p>${B.addr.join(', ')}<br><a href="mailto:${B.email}">${B.email}</a></p>
    <p class="fine">Sample site built for Batters Box Baseball by Main Line Web Design. Not the club's official site.</p></div></footer>
    <div class="lb" id="lb" role="dialog" aria-label="Photo"><img alt=""><div class="lbb"><button data-lb="-1">Back</button><span></span><button data-lb="1">Next</button><button data-lb="x">Close</button></div></div>`;

  const photo = (n, alt, cap, pos) => `<button class="ph${pos ? ' fix' : ''}" data-ph="${n}" data-cap="${esc(cap || alt)}">${im(n, alt, 'loading="lazy"' + (pos ? ` style="object-position:${pos}"` : ''))}</button>`;

  /* ---------- side picker: a right-handed hitter stands in the left box as the catcher sees it ---------- */
  const feet = r => `<svg class="cl" viewBox="0 0 100 150" aria-hidden="true"><g transform="translate(50 36) rotate(${r ? 90 : -90}) scale(.62)">${cleat(6, 0, !r)}</g><g transform="translate(50 114) rotate(${r ? 90 : -90}) scale(.62)">${cleat(6, 0, r)}</g></svg>`;
  const side = (v, words) => {
    words = words || ['Right', 'Both', 'Left'];
    return `<div class="side" data-side role="group" aria-label="Bats">
    <button type="button" data-v="R" aria-pressed="${v === 'R'}">${feet(1)}<span>${words[0]}</span></button>
    <button type="button" class="pl" data-v="S" aria-pressed="${v === 'S'}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 100,0 100,56 50,100 0,56"/></svg><span>${words[1]}</span></button>
    <button type="button" data-v="L" aria-pressed="${v === 'L'}">${feet(0)}<span>${words[2]}</span></button></div>`;
  };
  const BATS = { R: 'right', L: 'left', S: 'both' };

  const field = (l, n, t, x) => `<label>${l}<input name="${n}" type="${t || 'text'}" ${x || ''}></label>`;
  const picks = (name, list, on, extra) => `<div class="picks" data-pick="${name}" ${extra || ''}>${list.map((a, i) => { const [t, v] = Array.isArray(a) ? a : [a, a]; return `<button type="button" data-v="${esc(v)}" aria-pressed="${on === v || on === i + '#'}">${t}</button>`; }).join('')}</div>`;
  const who = () => `${field('Parent name', 'pn', 'text', 'required autocomplete="name"')}<div class="duo">${field('Parent phone', 'tel', 'tel', 'required autocomplete="tel"')}${field('Parent email', 'e', 'email', 'required autocomplete="email"')}</div>`;
  const me = () => `<div class="duo">${field('Your name', 'n', 'text', 'required autocomplete="name"')}${field('Email', 'e', 'email', 'required autocomplete="email"')}</div>`;
  const bats = v => `<div><span class="lab" style="margin-bottom:10px">Bats from which side?</span>${side(v || '')}</div>`;
  const sent = (h, x) => `<div class="done" tabindex="-1"><h3>${h}</h3><p>${x}</p><p class="note">This is a sample site, so nothing was sent.</p></div>`;

  /* ---------- small blocks ---------- */
  const lead = p => (/P$/.test(p.p[0]) && p.m.find(m => m[0] === 'Fastball, top')) || p.m.find(m => m[0] === 'Exit velocity') || p.m[0];
  const row = p => {
    const k = lead(p);
    return `<a href="player.html?p=${p.s}"><span class="no${p.no == null ? ' y' : ''}">${p.no == null ? "'" + String(p.y).slice(2) : p.no}</span><span class="nm">${esc(p.n)}<small>${p.y}, ${p.p.join(' and ')}, <span class="nb">B/T ${p.b}/${p.t}</span>${p.com ? '<br>Committed to ' + esc(p.com) : ''}</small></span>${k ? `<span class="mk">${k[1].replace(/ mph| sec| ft/, '')}<small>${k[0] === 'Exit velocity' ? 'exit mph' : 'fastball mph'}</small></span>` : '<span></span>'}</a>`;
  };
  const newsCard = n => `<article>${n.img ? photo(n.img, n.alt, n.t) : ''}<time>${n.d}</time><h3>${n.t}</h3><p>${n.x}</p><a class="more" href="${n.h}">${n.a}</a></article>`;
  const cPlate = c => `<${c.s ? `a href="player.html?p=${c.s}"` : 'div'} class="cplate"><svg class="yr" viewBox="0 0 100 100" aria-hidden="true"><path d="M2 2H98V52L50 98L2 52Z" fill="#fff"/><text x="50" y="56" text-anchor="middle" font-family="Squada One" font-size="52" fill="#0d0d0e">${String(c.y).slice(2)}</text></svg><span class="col">${esc(c.c)}</span><b>${esc(c.n)}</b><i>${c.p}, class of ${c.y}<br>${esc(c.w)}</i></${c.s ? 'a' : 'div'}>`;
  const inst = c => `<li class="inst${c.img ? '' : ' np'}" id="${c.s}">${c.img ? `<span class="ph fix">${im(c.img, c.n, `loading="lazy" style="object-position:${c.pos}"`)}</span>` : ''}<div><h3>${c.n}</h3><p style="margin-top:2px"><b>${c.r}</b></p><p>${c.b}</p><p class="days">${c.k.join(', ')}. ${c.d}.</p></div></li>`;
  const li = (a, b) => `<li><b>${a}</b><span>${b}</span></li>`;
  const kv = (a, b) => `<li><span>${a}</span><span>${b}</span></li>`;

  /* ---------- pages ---------- */
  const P = {};

  P.home = () => `
  <section class="turf scene hero" id="scene" aria-label="Batters Box Baseball">
    <h1>${im('logo-arch', 'Batters Box Baseball', 'width="1100" height="311"')}</h1>
    <div class="say"><p>Winter tryouts are on for spring 2027.</p><p>Travel teams from 7U to 18U. Lessons for any player.</p></div>
    <div class="hitter"><img class="s" src="img/hitter-shadow.webp" alt=""><img class="b" src="img/hitter.webp" alt="A Batters Box hitter, number 23, in his stance" width="760" height="1370"></div>
    ${ground('<div id="box" tabindex="-1" aria-live="polite"></div>', { prints: 1 })}
  </section>
  <section class="sec"><div class="wrap cols"><h2>We have our own building, our own field and nearly 30 teams.</h2>
    <div><p class="lede mt">Cory Sumner and his father, Dr. Tim Sumner, started the Batters Box in a 600 square foot garage in 2002.</p>
    <p>Today it is a nearly 20,000 square foot training building on Keough Road, with a full-size turf infield out the back door and LED lights over it. More than 500 of our players and clients have gone on to college and pro ball.</p><a class="more" href="about.html">How the Box got here</a></div></div></section>
  <section class="sec turf soft"><div class="wrap" style="max-width:760px"><h2 style="margin-bottom:22px">Which box do you need?</h2>
    <div class="pair pic"><a class="pbox" href="teams.html">${im('pitcher-2026', 'A Batters Box pitcher following through', 'loading="lazy" style="object-position:59% 50%"')}<span><b>Teams</b>7U to 18U</span></a><svg class="plate" viewBox="0 0 100 100" aria-hidden="true"><path d="M2 2H98V52L50 98L2 52Z" fill="#fff"/><image href="img/logo-bb.webp" x="29" y="10" width="42" height="61"/></svg><a class="pbox" href="lessons.html">${im('cages-turf', 'Red turf batter\'s box and home plate inside the Batters Box', 'loading="lazy" style="object-position:62% 50%"')}<span><b>Lessons</b>From $55</span></a></div></div></section>
  <section class="sec"><div class="wrap"><h2 style="margin-bottom:24px">This fall</h2><div class="newsl">${B.news.filter(n => n.img && /2026/.test(n.d)).map(newsCard).join('')}</div><p style="margin:26px 0 0"><a class="more" href="news.html">All the news</a></p></div></section>
  <section class="bone split"><button class="ph" data-ph="huddle-2025" data-cap="16U Scout at Ole Miss, 2025">${im('huddle-2025', 'Batters Box 16U Scout players in pinstripes kneeling in a huddle on the field at Ole Miss')}</button>
    <div class="wrap sec"><h2>College coaches, start here.</h2><p class="lede mt">Thirteen Scout players, each with his own page. Twelve have measured numbers.</p>
    <div class="rows lineup mt">${B.players.filter(p => ['preston-sumner', 'brady-sumner', 'cameron-macdougall', 'stephen-leschak', 'gavin-jourdan'].includes(p.s)).map(row).join('')}</div><a class="more" href="players.html" style="margin-top:12px">See all thirteen</a></div></section>
  <section class="ink"><div class="wrap sec cols"><div><h2>A lesson is $55.</h2><p class="lede mt">Thirty minutes, one on one, with Rapsodo numbers on hitting and pitching at no extra charge. You do not have to play for the Box.</p>
    <a class="btn w" href="lessons.html">Pick a coach and a price</a></div><div class="mt">${photo('cages-center', 'Hitting cages with red turf plates inside the Batters Box', 'The hitting cages')}</div></div></section>
  <section class="sec turf soft"><div class="wrap"><h2 style="margin-bottom:26px">Where they are headed</h2><div class="plates">${B.commits.slice(0, 4).map(cPlate).join('')}</div><p style="margin:26px 0 0"><a class="more" href="commits.html">See all five</a></p></div></section>
  <section class="spons"><div class="wrap">${im('sponsors', 'Wilson, DeMarini, Louisville Slugger, EvoShield and ATEC')}</div></section>`;

  const FILL = { White: 'c-w', Black: 'c-k', Red: 'c-r', Gray: 'c-g' };
  P.teams = () => paint('Teams') + `
  <section class="under"><div class="wrap"><p class="lede">Find the age on the plate, then tap a team for tryout details.</p><p>2026-27 teams and coaches are being finalized now. These are the 19 youth teams and coaches from last season. The Box has nearly 30 teams in all, and more showcase teams play from 15U to 18U than we list here.</p>
  <nav class="jump" aria-label="Ages">${[7, 8, 9, 10, 11, 12, 13, 14].map(a => `<a href="#a${a}">${a}U</a>`).join('')}</nav></div></section>
  <section class="sec" style="padding-top:20px"><div class="wrap mats">
  ${[7, 8, 9, 10, 11, 12, 13, 14].map(a => {
    const t = B.teams.filter(x => x.age === a), h = Math.ceil(t.length / 2), l = t.slice(0, h), r = t.slice(h);
    const cell = x => `<button class="tm ${FILL[x.n] || ''}" data-t="${x.s}" aria-expanded="false" aria-controls="c${a}"><b>${x.n}</b><em>${x.c}</em></button>`;
    return `<div class="mat turf soft" id="a${a}"><div class="pair"><div class="pbox">${l.map(cell).join('')}</div>${plateSvg(a + 'U')}<div class="pbox">${r.length ? r.map(cell).join('') : `<a class="tm open" href="contact.html?about=coach"><b>This box is open</b><em>Coach ${an(a)} ${a}U team, or bring yours</em></a>`}</div></div><div class="card" id="c${a}" hidden></div></div>`;
  }).join('')}</div></section>
  <section class="ink sec"><div class="wrap cols"><div><h2>15U to 18U</h2><p class="lede mt">Showcase teams play Perfect Game, Prep Baseball and 2D Sports events all over the country.</p><a class="btn w" href="showcase.html">Showcase teams</a> <a class="btn o" href="scout.html">Box Scout</a></div><div class="mt">${photo('boxboys-2026', 'Ten Batters Box showcase players in black BoxBoys jerseys at home plate', 'Box showcase team, June 2026')}</div></div></section>`;

  const teamCard = t => {
    const mt = B.mainTryouts.find(m => m[0] === t.age);
    return `<h3>${tname(t)}</h3><p><b>Coach${/ and /.test(t.c) ? 'es' : ''} ${t.c}${t.lvl ? `, ${t.lvl}` : ''}</b></p><p>Workouts are by appointment all winter. The main ${t.age}U tryout is in summer; in 2026 it was ${mt[1]} at ${mt[2]}.</p><a class="btn r" href="tryouts.html?age=${t.age}&team=${t.s}">Ask about a spot</a>`;
  };

  const scores = () => `<div class="cols">${B.games.map(g => `<div style="margin-top:22px"><h3>${g.e}</h3><p style="margin:4px 0 10px">${g.d}. Scout went ${g.r}.</p><ul class="rows">${g.g.map(x => `<li style="grid-template-columns:1fr auto"><span>${x[0]}</span><b>W ${x[1]}</b></li>`).join('')}</ul></div>`).join('')}</div><p class="note" style="margin-top:14px">Highlights, not every game. Scores from Prep Baseball Tournaments.</p>`;

  P.scout = () => {
    const ros = B.players.filter(p => p.no != null).slice().sort((a, b) => a.no - b.no);
    return paint('Box Scout', { back: ['Showcase teams', 'showcase.html'] }) + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">Cory Sumner coaches the Scout team. In September 2026 the 16U group went 4-0 and won the Prep Baseball Mid-South Fall Open at USA Stadium.</p><p>Perfect Game had the 15U team, the 2029 class, at No. 87 in the nation and No. 20 in the Southeast when the summer ended.</p><a class="btn r" href="tryouts.html?age=16">Ask about a spot</a></div><div class="mt">${photo('scout-fall-open-2026', '16U Scout with the Champions banner at USA Stadium', '16U Scout, Mid-South Fall Open champions, September 2026')}</div></div></section>
    <section class="bone sec"><div class="wrap"><h2>Roster</h2><p style="margin:10px 0 16px">From the summer 2026 roster on Prep Baseball Tournaments.</p><div class="rows lineup" style="max-width:760px">${ros.map(p => `<a href="player.html?p=${p.s}"><span class="no">${p.no}</span><span class="nm">${p.n}<small>Class of ${p.y}, B/T ${p.b}/${p.t}</small></span><span class="mk">${p.p[0]}</span></a>`).join('')}</div></div></section>
    <section class="sec"><div class="wrap"><h2>Scores</h2>${scores()}</div></section>`;
  };

  P.showcase = () => `<section class="turf mound" aria-label="Showcase"><svg class="hill" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="500" cy="150" rx="498" ry="148" fill="#7d0910" fill-opacity=".62"/></svg><svg class="slab" viewBox="0 0 240 34" aria-hidden="true"><path d="M14 2H226L238 32H2Z" fill="#fff"/></svg>
      <h1><span>Showcase</span></h1><p>15U to 18U,<br>since the fall<br>of 2009</p>
      <div class="arm"><img class="s" src="img/pitcher-shadow.webp" alt="" width="945" height="291"><img class="b" src="img/pitcher.webp" alt="A Batters Box pitcher finishing his throw" width="525" height="901"></div></section>` + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">Fifteen to eighteen year olds, playing in front of college coaches.</p><p>The showcase program started in the fall of 2009. More than 500 Box players and clients have gone on to college and professional baseball. Several of our teams finished summer 2026 ranked nationally by Perfect Game.</p><p>Very few spots are left for summer 2027. Tryouts are by appointment, on weekends, all winter.</p><a class="btn r" href="tryouts.html?age=16">Set up a tryout</a></div><div class="mt">${photo('boxboys-2026', 'Ten Box showcase players in black BoxBoys jerseys at home plate', 'Box showcase team, June 2026')}</div></div></section>
    <section class="turf soft sec"><div class="wrap cols"><div><h2>Where they play</h2><ul class="rows mt">${['USA Stadium, Millington', 'LakePoint', 'Hoover Met Complex', 'East Cobb', 'Mississippi State', 'Ole Miss', 'Vanderbilt', 'Memphis'].map(x => `<li><b>${x}</b></li>`).join('')}</ul></div><div class="mt2"><h2>What they enter</h2><ul class="rows mt">${['Perfect Game WWBA National Championships', 'Perfect Game Elite and Select National Championships', 'Prep Baseball national championships', 'Music City Classic', 'Steel City Classic', '2D Sports World Series', 'Prep Baseball Super Select at LakePoint'].map(x => `<li><b>${x}</b></li>`).join('')}</ul></div></div></section>
    <section class="split"><button class="ph" data-ph="huddle-2025" data-cap="16U Scout at Ole Miss, 2025">${im('huddle-2025', '16U Scout players kneeling in a huddle on the field at Ole Miss')}</button>
    <div class="wrap sec"><h2>Box Scout</h2><p class="lede mt">Roster, scores and a page for each player.</p><a class="btn" href="scout.html">Scout team</a><h2 class="mt2 k">For college coaches</h2><p class="lede mt">Sort our players by the side they hit from and the position they play.</p><a class="btn" href="players.html">Players board</a></div></section>`;

  P.players = () => paint('Players') + `
    <section class="turf soft" style="padding:24px 0 34px"><div class="wrap"><p class="lede">Step in a box to see who hits from that side.</p>${side('S', ['Righties', 'All', 'Lefties'])}
    <div class="picks" id="pos" role="group" aria-label="Position" style="margin-top:20px">${['All', 'Pitchers', 'Catchers', 'Infield', 'Outfield'].map((x, i) => `<button type="button" data-p="${x}" aria-pressed="${!i}">${x === 'All' ? 'Any position' : x}</button>`).join('')}</div>
    <div class="picks thr" id="thr" role="group" aria-label="Throws" hidden><span>Throws</span>${[['', 'Either'], ['R', 'Right'], ['L', 'Left']].map((x, i) => `<button type="button" data-h="${x[0]}" aria-pressed="${!i}">${x[1]}</button>`).join('')}</div></div></section>
    <section class="sec" style="padding-top:28px"><div class="wrap"><p id="cnt" aria-live="polite" style="font-weight:700"></p><div class="rows lineup" id="list" style="max-width:860px"></div>
    <p class="note" style="margin-top:18px;max-width:760px">Players, positions and best marks are from their public Prep Baseball pages and the Batters Box Scout roster on Prep Baseball Tournaments, read in December 2026.</p></div></section>`;

  P.player = () => {
    const p = B.players.find(x => x.s === qs.get('p')) || B.players[0]; document.title = `${p.n}, class of ${p.y} | Batters Box Baseball`;
    const i = B.players.indexOf(p), nx = B.players[(i + 1) % B.players.length], first = p.n.split(' ')[0];
    return paint(p.n, { back: ['Players board', 'players.html'], plate: p.no == null ? "'" + String(p.y).slice(2) : p.no, lines: p.n.split(' ') }) + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">${p.p.join(' and ')}. Class of ${p.y}.${p.com ? ` Committed to ${p.com}.` : ''}</p><ul class="rows kv">${kv('Team', 'Batters Box Scout')}${kv('Bats', p.b === 'L' ? 'Left' : 'Right')}${kv('Throws', p.t === 'L' ? 'Left' : 'Right')}</ul></div>
    <div class="mt2">${p.m.length ? `<h2>Best marks</h2><ul class="rows meas" style="margin-top:14px">${p.m.map(m => `<li><span>${m[0]}</span><b>${m[1]}</b><small>${m[2]}</small></li>`).join('')}</ul><p class="note" style="margin-top:12px">Measured at Prep Baseball events and shown on his public page there.</p>` : `<h2>See him play</h2><p class="mt">Ask the staff about his summer 2027 schedule.</p>`}</div></div></section>
    <section class="turf soft sec"><div class="wrap cols"><h2 style="margin-bottom:18px">Ask the staff about ${first}</h2><form class="f" data-ok="Got it, coach.|The Box staff would get this note and write you back about ${esc(p.n)}."><div class="duo">${field('Your name', 'n', 'text', 'required autocomplete="name"')}${field('College', 'c', 'text', 'required')}</div>${field('Email', 'e', 'email', 'required autocomplete="email"')}<label>What would help?<textarea name="m" rows="3"></textarea></label><div><button class="btn w">Send to the staff</button></div></form></div></section>
    <section style="padding:30px 0"><div class="wrap"><a class="more" href="player.html?p=${nx.s}">Next player: ${nx.n}</a></div></section>`;
  };

  P.commits = () => paint('College') + `
    <section class="under" style="padding-bottom:30px"><div class="wrap"><p class="lede" style="max-width:720px">More than 500 Batters Box players and clients have gone on to play in college and the pros. These are some of the newest names, 2025 to 2027.</p></div></section>
    <section class="turf soft sec"><div class="wrap"><div class="plates">${B.commits.map(cPlate).join('')}</div><p class="note" style="margin-top:28px;max-width:720px">Colleges as listed by Prep Baseball in December 2026, for players on Batters Box rosters.</p></div></section>
    <section class="sec"><div class="wrap cols"><div><h2>Are you a Box alum?</h2><p class="lede mt">Tell us where you played and we will add you.</p></div><form class="f light" data-ok="Welcome back, {n}.|The staff would check your note and add your name."><div class="duo">${field('Your name', 'n', 'text', 'required autocomplete="name"')}${field('Years with the Box', 'y')}</div>${field('College or pro team', 'c', 'text', 'required')}${field('Email', 'e', 'email', 'required autocomplete="email"')}<div><button class="btn">Add my name</button></div></form></div></section>`;

  P.results = () => opener('team', 'Results', photo('scout-fall-open-2026', '16U Scout with the Champions banner at USA Stadium', '16U Scout, Mid-South Fall Open champions, September 2026')) + `
    <section class="sec" style="padding-top:18px"><div class="wrap"><p class="lede">16U Scout went 4-0 and won the Prep Baseball Mid-South Fall Open in September 2026.</p><h2 style="margin:34px 0 22px">More banners</h2><div class="crew three">${B.titles.slice(1).map(t => `<div>${photo(t.img, t.alt, `${t.y} ${t.t}`)}<h3 style="margin-top:12px">${t.t}</h3><p style="margin:4px 0 0">${t.w}.</p></div>`).join('')}</div></div></section>
    <section class="bone sec"><div class="wrap"><h2>Scout, fall 2025</h2>${scores()}</div></section>
    <section class="turf soft sec"><div class="wrap"><h2>On the list</h2><ul class="rows" style="margin-top:16px;max-width:760px">${li('No. 87 in the nation', '15U Scout, class of 2029. Perfect Game, end of summer 2026.')}${li('No. 20 in the Southeast', 'The same team, the same list.')}${li('Second place at 18U', '16U Scout played up and went 5-1 at the 2D Sports University of Memphis and Arkansas State Show, June 2025.')}</ul></div></section>`;

  P.tryouts = () => {
    const tm = B.teams.find(x => x.s === qs.get('team')), age = tm ? tm.age : AGES.includes(+qs.get('age')) ? +qs.get('age') : 0, bt = BATS[qs.get('bats')] ? qs.get('bats') : '';
    const known = !!(tm || (age && bt)), head = tm ? [tname(tm)] : known ? [age + 'U', 'bats ' + BATS[bt]] : age ? [age + 'U', 'tryouts'] : ['Tryouts'];
    const intro = `<section class="${age ? 'sec' : 'under'}" ${age ? '' : 'style="padding-bottom:30px"'}><div class="wrap cols"><p class="lede">Winter tryouts are private or small group, by appointment. Tell us about your player and we will find a time.</p><p>A few spots are open from 8U to 14U for spring 2027. Showcase spots for summer 2027 are close to gone. Brandon Patton sets up the 7U to 14U workouts.</p></div></section>`;
    const form = `<section class="turf soft sec${age ? ' tight' : ''}"><div class="wrap cols"><div>${age ? '<h2>Set up a workout</h2>' : '<h2>Step in</h2>'}<p class="mt">Everything happens at the Box, 456 Keough Road in Collierville.</p></div>
    <form class="f" data-ok="{n} is in the box.|We would write back with a workout time."><div class="known"${known ? ' hidden' : ''}><div><span class="lab">Team age for 2027</span>${picks('age', AGES.map(a => [a + 'U', String(a)]), age ? String(age) : '')}</div>${bats(bt)}</div>
    ${known ? '<div><button type="button" class="chg" data-chg>Change age or batting side</button></div>' : ''}
    <div class="duo">${field('Player first name', 'n', 'text', 'required')}<label>Main position<select name="p"><option>Pitcher</option><option>Catcher</option><option>First base</option><option>Middle infield</option><option>Third base</option><option>Outfield</option></select></label></div>
    ${who()}<div><span class="lab">Good times</span>${picks('when', ['Weeknights', 'Saturday', 'Sunday'], '', 'data-multi')}</div><div><button class="btn w">Ask for a workout</button></div></form></div></section>`;
    return paint('Tryouts', { lines: head }) + (age ? form + intro : intro + form) + `
    <section class="bone sec"><div class="wrap cols"><div><h2>Main tryouts</h2><p class="mt">The big ones are every year in late June and early to mid July. These were the 2026 dates.</p></div><ul class="rows">${B.mainTryouts.map(m => `<li style="grid-template-columns:62px 1fr auto"><b>${m[0]}U</b><span>${m[1]}</span><span>${m[2]}</span></li>`).join('')}</ul></div></section>`;
  };

  P.register = () => paint('Register') + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">Already have a spot? Register here. It takes about two minutes.</p><p>Not on a team yet? <a href="tryouts.html">Set up a workout first.</a></p><p class="note">Sample form. No fees are shown.</p></div>
    <form class="f light" data-ok="{n} is registered.|You would get an email with the team, the coach and what comes next."><div><span class="lab">Season</span>${picks('s', ['Spring 2027, 7U to 14U', 'Summer 2027, 15U to 18U'], '0#')}</div>
    <div class="duo">${field('Player first name', 'n', 'text', 'required')}${field('Player last name', 'l', 'text', 'required')}</div>${bats()}
    <label>Team<select name="t">${B.teams.map(t => `<option>${tname(t)}</option>`).join('')}<option>Showcase 15U</option><option>Showcase 16U</option><option>Showcase 17U and 18U</option></select></label>
    ${who()}<div><button class="btn">Register</button></div></form></div></section>`;

  P.lessons = () => opener('bat ink', 'Lessons', '<div class="frame"><img src="img/hitter.webp" alt="Batters Box hitter number 23 in his stance" width="760" height="1370"></div>', 'From $55') + `
    <section class="under" style="padding-bottom:30px;padding-top:18px"><div class="wrap cols"><p class="lede">For every age and any player, baseball or softball, whether or not you play for the Box.</p><p>Hitting and pitching lessons include Rapsodo, so your player leaves with real numbers. It does not cost extra.</p></div></section>
    <section class="ink sec" id="build"><div class="wrap cols"><div><h2 style="margin-bottom:14px">What are we working on?</h2>${picks('skill', ['Hitting', 'Pitching', 'Catching', 'Defense', 'Throwing'], 'Hitting')}
      <p class="lab" style="font-weight:700;margin:22px 0 0">How long?</p>${picks('len', [['30 min', '30'], ['45 min', '45'], ['60 min', '60']], '30')}
      <p class="lab" style="font-weight:700;margin:22px 0 0">How many?</p>${picks('qty', [['One', '1'], ['5 pack', '5'], ['10 pack', '10']], '1')}</div>
      <div class="mt2"><div class="price" id="price" aria-live="polite"></div><div class="rows" id="who" style="margin-top:18px"></div></div></div></section>
    <section class="turf soft sec"><div class="wrap cols"><div><h2>Ask for a time</h2><p class="mt" id="asksum"></p></div><form class="f" data-ok="Lesson request ready.|The coach would write back with open times for {n}."><div class="duo">${field('Player first name', 'n', 'text', 'required')}${field('Age', 'a', 'number', 'required min="4" max="60" inputmode="numeric"')}</div><label>Coach<select name="c" id="csel"></select></label>${bats()}${who()}<div><button class="btn w">Request the lesson</button></div></form></div></section>
    <section class="sec" id="staff"><div class="wrap"><h2>Instructors</h2><ul class="crew" style="gap:0 48px;margin-top:10px">${B.coaches.map(inst).join('')}</ul></div></section>`;

  P.camps = () => opener('', 'Summer camps', wide('camp-2024', 'Campers spread out on the turf inside the Batters Box', 'Summer camp in the turf room, 2024')) + `
    <section class="under" style="padding:18px 0 30px"><div class="wrap cols"><p class="lede">Three mornings, 9 to noon, on our turf and our field.</p><p>Camps are run by the Batters Box staff with Box college alumni. The third session adds tryout prep.</p></div></section>
    <section class="turf soft sec"><div class="wrap cols"><div><h2>Get on the 2027 list</h2><p class="mt">2027 dates are not posted yet. These are the 2026 sessions, so you know which weeks to expect. Tap the ones that fit.</p>
      <div class="picks" data-pick="ses" data-multi style="flex-direction:column">${B.camps.map(c => `<button type="button" aria-pressed="false" style="text-align:left;padding:16px"><b style="font:400 31px/1 var(--disp);display:block">${c.d}</b>${c.n}. ${c.k}. 9 AM to 12 PM.</button>`).join('')}</div></div>
      <form class="f mt2" data-ok="{n} is on the camp list.|You would hear first when the 2027 dates and price are posted."><div class="duo">${field('Camper first name', 'n', 'text', 'required')}<label>Age in June 2027<select name="a">${[5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(a => `<option>${a}</option>`).join('')}</select></label></div>${bats()}${who()}<div><button class="btn w">Put us on the list</button></div></form></div></section>`;

  P.facility = () => opener('', 'The building', wide('cages-turf', 'Red turf batter\'s box with white lines inside the Batters Box', 'The turf room')) + `
    <section class="under" style="padding:18px 0 0"><div class="wrap cols"><p class="lede">Nearly 20,000 square feet indoors, and a full-size turf infield out the back door.</p><p>We opened the building in February 2009. It sits just off TN 385 and Poplar in Collierville. <a href="${B.map}" target="_blank" rel="noopener">Get directions</a></p></div></section>
    <section class="sec"><div class="wrap cols"><div><h2>Inside</h2><ul class="rows" style="margin-top:16px">${li('Hitting cages', 'Red turf plates and full nets, side by side.')}${li('The turf room', 'Nets pull back for team practice, defense and camps.')}${li('The pitching room', 'A separate space for pitching lessons.')}</ul></div><div class="mt">${photo('cages-center', 'Three red turf hitting stations and nets', 'The hitting cages')}</div></div></section>
    <section class="ink" id="field"><div>${wide('field-game-night', 'A night game on Dr. Tim Sumner Field with the Batters Box building behind it', 'Night game behind the building')}</div><div class="wrap sec cols"><div><h2>Dr. Tim Sumner Field</h2><p class="lede mt">The first LED lit youth baseball field in the Mid-South, named for our late co-founder.</p></div><ul class="rows">${li('Turf infield', 'Full Major League size.')}${li('Musco LED lights', 'Added in the fall of 2020.')}${li('Bullpen and cage area', 'So the next group can get loose.')}</ul></div></section>
    <section class="turf soft sec" id="parties"><div class="wrap cols"><div><h2>Rent the Box</h2><p class="lede mt">Cage and facility time, birthday parties, team parties, work and church groups.</p><p>Tell us the day and how many people and we will write back with times and a price.</p><p>We are also setting up monthly memberships for cage and turf time, for individuals and families. The number will be limited. Pick Membership and we will let you know first.</p></div>
      <form class="f mt" data-ok="Thanks, {n}.|We would write back with open times and a price."><div><span class="lab">What for?</span>${picks('w', ['Birthday', 'Team', 'Work or church', 'Cage time', 'Membership'], '0#')}</div><div class="duo">${field('Date you want', 'd', 'date')}${field('How many people', 'h', 'number', 'min="1" inputmode="numeric"')}</div>${me()}<div><button class="btn w">Ask for a date</button></div></form></div></section>`;

  P.about = () => paint('Since 2002') + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">Batters Box Baseball started with a father, a son and a 600 square foot garage on the Germantown and Collierville line.</p><p>Our job is to help every player reach the most of his God-given ability through positive, professional coaching. More than 10,000 young men and women have trained here so far.</p></div>
    <ul class="rows tl mt">${[['2002', 'Cory Sumner and his father, Dr. Tim Sumner, start the Batters Box in that garage.'], ['2009', 'The building on Keough Road opens in February. That fall the first high school showcase teams take the field.'], ['2013', 'Youth teams join the program. The Box signs on as one of the first seven national programs sponsored by Wilson and DeMarini.'], ['2020', 'LED lights go up on our own turf field, Dr. Tim Sumner Field.'], ['Now', 'Nearly 30 teams from 7U to 18U, and more than 500 players and clients sent on to college and pro ball.']].map(x => li(x[0], x[1])).join('')}</ul></div></section>
    <section class="turf soft sec"><div class="wrap cols"><div class="ph fix cory">${im('cory-sumner', 'Cory Sumner in a Box cap', 'loading="lazy" style="object-position:50% 20%"')}</div><div class="mt"><h2>Cory Sumner</h2><p class="lede mt">Owner, Teams Director, hitting instructor, and an associate scout for the Tampa Bay Rays.</p><p>He has coached more than 3,000 games with the Box. Before that he started four years at Samford University and hit .320 for his career. He set Samford career records for runs and stolen bases, and single season records for runs and fielding percentage.</p><p>He was part of Mississippi State's 1998 College World Series team as a redshirt, and played on Germantown High School's 38-0 state and national championship team.</p><a class="more" href="lessons.html">Hit with Cory</a></div></div></section>
    <section class="sec"><div class="wrap"><h2>The staff</h2><ul class="crew" style="gap:0 48px;margin-top:10px">${B.coaches.slice(1).map(inst).join('')}</ul></div></section>
    <section class="bone sec"><div class="wrap cols"><div><h2>Powered by</h2><p class="mt">The Box is proud to partner with Wilson, DeMarini, Louisville Slugger, EvoShield and ATEC.</p></div><div>${im('sponsors', 'Wilson, DeMarini, Louisville Slugger, EvoShield and ATEC')}</div></div></section>`;

  P.photos = () => paint('Photos') + `<section class="sec" style="padding-top:28px"><div class="wrap"><p>Tap a photo to see it full size.</p><div class="wall" id="wall"></div></div></section>`;
  P.news = () => paint('Box news') + `<section class="sec"><div class="wrap"><div class="newsl">${B.news.map(newsCard).join('')}</div></div></section>`;
  P.contact = () => paint('Contact') + `
    <section class="sec"><div class="wrap cols"><div><p class="lede">456 Keough Road<br>Collierville, TN 38017</p><p>Just off TN 385 and Poplar.</p><p><a class="btn" href="${B.map}" target="_blank" rel="noopener">Get directions</a></p><p style="margin-top:22px"><a class="more" href="mailto:${B.email}">${B.email}</a></p></div><div class="mt">${photo('field-day', 'The turf infield at Dr. Tim Sumner Field on a sunny day', 'Dr. Tim Sumner Field')}</div></div></section>
    <section class="turf soft sec"><div class="wrap cols"><h2 style="margin-bottom:20px">Write to us</h2><form class="f" data-ok="Thanks, {n}.|Your note would go to the front desk at the Box."><div><span class="lab">What is it about?</span>${picks('w', [['A team spot', 'spot'], ['Lessons', 'lessons'], ['Coaching or bringing a team', 'coach'], ['A party or rental', 'party'], ['Something else', 'other']], qs.get('about') || 'spot')}</div>${me()}<label>Message<textarea name="m" rows="4" required></textarea></label><div><button class="btn w">Send</button></div></form></div></section>`;

  app.innerHTML = header + `<main>${(P[page] || P.home)()}</main>` + footer;

  /* ---------- behavior ---------- */
  const lock = on => { document.body.style.overflow = on ? 'hidden' : ''; };
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-menu]');
    if (m) { e.preventDefault(); $('#menu').classList.add('on'); lock(1); $('#menu .x').focus({ preventScroll: true }); return; }
    if (e.target.closest('[data-close]') || e.target.closest('#menu a')) { $('#menu').classList.remove('on'); lock(0); if (e.target.closest('[data-close]')) return; }
    const cg = e.target.closest('[data-chg]'); if (cg) { $('.known').hidden = false; cg.parentNode.remove(); return; }
    const sp = e.target.closest('[data-side] button');
    if (sp) { $$('button', sp.parentNode).forEach(b => b.setAttribute('aria-pressed', b === sp)); sp.parentNode.dispatchEvent(new CustomEvent('side', { detail: sp.dataset.v })); return; }
    const pk = e.target.closest('[data-pick] button');
    if (pk) { const g = pk.parentNode; if (g.hasAttribute('data-multi')) pk.setAttribute('aria-pressed', pk.getAttribute('aria-pressed') !== 'true'); else $$('button', g).forEach(b => b.setAttribute('aria-pressed', b === pk)); g.dispatchEvent(new CustomEvent('pick')); return; }
    const ph = e.target.closest('[data-ph]'); if (ph) return openLb(ph);
    const lb = e.target.closest('[data-lb]'); if (lb) { if (lb.dataset.lb === 'x') return closeLb(); step(+lb.dataset.lb); return; }
    if (e.target.id === 'lb') closeLb();
  });
  let set = [], at = 0;
  const show = () => { const b = set[at]; $('#lb img').src = `img/${b.dataset.ph}.webp`; $('#lb img').alt = b.dataset.cap; $('#lb span').textContent = b.dataset.cap; $$('#lb [data-lb="-1"],#lb [data-lb="1"]').forEach(x => { x.style.display = set.length > 1 ? '' : 'none'; }); };
  const openLb = b => { const seen = new Set(); set = $$('[data-ph]').filter(x => !seen.has(x.dataset.ph) && seen.add(x.dataset.ph)); at = set.findIndex(x => x.dataset.ph === b.dataset.ph); show(); $('#lb').classList.add('on'); lock(1); };
  const closeLb = () => { $('#lb').classList.remove('on'); lock(0); };
  const step = d => { at = (at + d + set.length) % set.length; show(); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeLb(); $('#menu').classList.remove('on'); }
    if ($('#lb').classList.contains('on')) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }
  });

  $$('form.f').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const nm = (f.elements.n && f.elements.n.value.trim()) || 'your player', [h, x] = f.dataset.ok.split('|').map(s => s.replace('{n}', esc(nm)));
    const d = document.createElement('div'); d.innerHTML = sent(h, x); const n = d.firstChild; f.replaceWith(n); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'center' });
  }));

  /* photo wall: real columns, each photo dropped in the shortest one */
  const wall = $('#wall');
  if (wall) {
    const fill = () => {
      const n = innerWidth >= 1000 ? 4 : innerWidth >= 700 ? 3 : 2; if (wall.children.length === n) return;
      const cols = Array.from({ length: n }, () => ({ h: 0, x: [] }));
      B.photos.forEach((p, i) => { const c = cols.reduce((a, b) => (b.h < a.h ? b : a)); c.x.push(`<button class="ph" data-ph="${p[0]}" data-cap="${esc(p[1])}"><img src="img/t/${p[0]}.webp" alt="${esc(p[1])}" width="${B.dim[p[0]][0]}" height="${B.dim[p[0]][1]}" loading="${i < 6 ? 'eager' : 'lazy'}"></button>`); c.h += B.dim[p[0]][1] / B.dim[p[0]][0]; });
      wall.innerHTML = cols.map(c => `<div>${c.x.join('')}</div>`).join('');
    };
    fill(); addEventListener('resize', fill);
  }

  /* home: the open box */
  const box = $('#box');
  if (box) {
    const sc = $('#scene'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let age = null, side1 = null;
    const put = h => { sc.classList.remove('in'); box.innerHTML = `<div class="pt">${h}</div>`; };
    const s0 = () => { sc.classList.remove('in'); box.innerHTML = '<button class="whole" data-go><span class="big">This box<br>is open</span><span class="stepin"><i>Step in</i></span></button>'; };
    const s1 = () => put(`<div class="q"><span>Team age for 2027?</span><button data-out>Step out</button></div><div class="ages">${AGES.map(a => `<button data-age="${a}" aria-label="${a}U">${a}</button>`).join('')}</div>`);
    const s2 = () => put(`<div class="q"><span>${age}U. Bats which way?</span><button data-back>Back</button></div><div class="bats"><button data-b="R">Right</button><button data-b="L">Left</button><button data-b="S">Both</button></div>`);
    const s3 = () => {
      const t = B.teams.filter(x => x.age === age), many = ['', 'One team', 'Two teams', 'Three teams', 'Four teams'][t.length];
      const x = age > 14 ? 'Showcase tryouts are on weekends all winter, by appointment.' : age === 7 ? 'One team at 7U last season. Ask us about spring 2027.' : `${many} at ${age}U last season. A few 8U to 14U spots are open for spring.`;
      put(`<div class="ans"><b>${age}U, bats ${BATS[side1]}</b><p>${x}</p><div class="row"><a href="tryouts.html?age=${age}&bats=${side1}">Set up a workout</a><button data-over>Start over</button></div></div>`);
    };
    /* first tap: the cleats land in the empty box for a moment, then the question */
    const step = () => { if (calm) return s1(); box.innerHTML = ''; sc.classList.add('in'); setTimeout(() => { s1(); box.focus({ preventScroll: true }); }, 420); };
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if ('go' in d) return step();
      if ('over' in d || 'back' in d) s1(); else if ('out' in d) s0(); else if (d.age) { age = +d.age; s2(); } else if (d.b) { side1 = d.b; s3(); }
      box.focus({ preventScroll: true });
    });
    s0();
  }
  if (page === 'teams') {
    const openT = b => {
      const on = b.getAttribute('aria-expanded') === 'true';
      $$('.tm[data-t]').forEach(x => x.setAttribute('aria-expanded', 'false')); $$('.card').forEach(c => { c.hidden = true; c.innerHTML = ''; });
      if (on) return;
      const t = B.teams.find(x => x.s === b.dataset.t), c = $('#c' + t.age); b.setAttribute('aria-expanded', 'true'); c.innerHTML = teamCard(t); c.hidden = false;
      const m = b.closest('.mat').getBoundingClientRect(); if (m.top < 0 || m.bottom > innerHeight) b.closest('.mat').scrollIntoView({ block: m.top < 0 ? 'start' : 'end' });
    };
    document.addEventListener('click', e => { const b = e.target.closest('.tm[data-t]'); if (b) openT(b); });
  }
  /* players board */
  if (page === 'players') {
    let sd = 'S', ps = 'All', hd = '';
    const T = { Pitchers: p => p.p.some(x => /P$/.test(x)), Catchers: p => p.p.includes('C'), Infield: p => p.p.some(x => /^(1B|2B|3B|SS)$/.test(x)), Outfield: p => p.p.includes('OF'), All: () => true };
    const draw = () => { const l = B.players.filter(p => (sd === 'S' || p.b === sd) && T[ps](p) && (ps !== 'Pitchers' || !hd || p.t === hd)); $('#list').innerHTML = l.map(row).join(''); $('#cnt').textContent = l.length ? `${l.length} ${l.length === 1 ? 'player' : 'players'}${sd === 'S' ? '' : sd === 'L' ? ' from the left side' : ' from the right side'}` : 'Nobody fits both. Try the other box.'; };
    $('[data-side]').addEventListener('side', e => { sd = e.detail; draw(); });
    $('#pos').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ps = b.dataset.p; $('#thr').hidden = ps !== 'Pitchers'; $$('button', $('#pos')).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $('#thr').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; hd = b.dataset.h; $$('button', $('#thr')).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
  }
  /* lesson prices */
  if (page === 'lessons') {
    const v = k => $(`[data-pick=${k}] [aria-pressed=true]`).dataset.v;
    const draw = () => {
      const sk = v('skill'), len = +v('len'), q = +v('qty'), pr = B.rates[len][q], cs = B.coaches.filter(c => c.k.includes(sk));
      $('#price').innerHTML = `<b>$${pr}</b><span>${q === 1 ? `for ${len} minutes` : `for ${q} lessons, $${(pr / q).toFixed(pr % q ? 2 : 0)} each`}<br>Cash or check. About $${Math.round(pr * 1.03)} by card.</span>`;
      $('#who').innerHTML = cs.map(c => `<a href="#${c.s}"><b>${c.n}</b><span>${c.d}</span></a>`).join('');
      $('#csel').innerHTML = '<option>First available</option>' + cs.map(c => `<option>${c.n}</option>`).join('');
      $('#asksum').textContent = `${sk}, ${len} minutes, ${q === 1 ? 'one lesson' : 'a pack of ' + q}. $${pr}, cash or check.`;
    };
    ['skill', 'len', 'qty'].forEach(k => $(`[data-pick=${k}]`).addEventListener('pick', draw)); draw();
  }
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 60); }
})();

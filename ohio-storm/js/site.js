const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const q = k => new URLSearchParams(location.search).get(k);
const tel = p => 'tel:' + p.replace(/\D/g, ''), sms = p => 'sms:' + p.replace(/\D/g, '');
const SMP = '<span class="smp">Sample</span>';
const team = s => D.teams.find(t => t.slug === s);
const AGES = ['10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U'];
const page = document.body.dataset.page;
const allC = D.commits.flatMap(([y, l]) => l.map(c => ({ y, name: c[0], col: c[1], img: c[2] ? `img/alumni/${c[0].toLowerCase().replace(/ /g, '-')}.webp` : '', on: c[3] })));
const colleges = new Set(allC.map(c => c.col.replace(' (verbal)', ''))).size;
const NAV = [['teams', 'Teams'], ['tryouts', 'Tryouts'], ['schedule', 'Schedule'], ['commits', 'Commits'], ['tournaments', 'Tournaments'], ['podcast', 'Podcast'], ['coaches', 'Coaches']];
const MORE = [['players', 'Players board'], ['photos', 'Photos'], ['news', 'News'], ['about', 'About'], ['register', 'Register'], ['contact', 'Contact']];

/* the swoosh from the logo: every navy band starts and ends on this curve */
const curve = dir => `<svg class="curve curve--${dir}" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--green)" d="M0 100V74C330 6 900-14 1440 40V100Z"/><path fill="var(--navy)" d="M0 100V92C360 26 900 8 1440 62V100Z"/></svg>`;

function shell(main) {
  const a = ([p, n]) => `<a href="${p}.html"${p === page ? ' aria-current="page"' : ''}>${n}</a>`;
  document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a>
<header class="hd"><div class="hd__in"><a class="hd__logo" href="index.html"><img src="img/logo-sm.webp" width="420" height="237" alt="Ohio Storm home"></a>
<nav class="hd__nav" aria-label="Main">${NAV.map(a).join('')}</nav>
<a class="btn btn--green hd__cta" href="tryouts.html">Try out</a>
<button class="hd__menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i><i></i><em>Menu</em></button></div></header>
<div class="sheet" id="sheet" hidden><nav aria-label="All pages">${NAV.map(a).join('')}</nav><nav class="sheet__more" aria-label="More pages">${MORE.map(a).join('')}<a href="${D.club.store}" target="_blank" rel="noopener">Team store</a></nav></div>
<main id="main">${main}</main>
<footer class="ft"><div class="wrap ft__in"><img src="img/logo-sm.webp" width="420" height="237" alt="Ohio Storm"><nav aria-label="Footer">${MORE.map(a).join('')}<a href="${D.club.store}" target="_blank" rel="noopener">Team store</a><a href="${D.club.fb}" target="_blank" rel="noopener">Facebook</a><a href="${D.club.x}" target="_blank" rel="noopener">X</a></nav></div>
<p class="wrap">Sample site built for Ohio Storm Fastpitch by Main Line Web Design. Not the club's official site.</p></footer>
<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><button class="lb__x">Close</button><img alt=""><p></p><button class="lb__p" aria-label="Previous photo">Back</button><button class="lb__n" aria-label="Next photo">Next</button></div>`;
  const b = $('.hd__menu'), s = $('#sheet');
  b.onclick = () => { const o = s.hidden; s.hidden = !o; b.setAttribute('aria-expanded', o); b.classList.toggle('on', o); document.body.classList.toggle('lock', o); };
}
const head = (h, p, img, pos) => `<section class="ph${img ? ' ph--img' : ''}"><div class="ph__tx"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${img ? `<div class="ph__im"><img src="img/${img}.webp" alt=""${pos ? ` style="object-position:${pos}"` : ''}></div>` : ''}</section>`;
const btn = (href, t, c) => `<a class="btn btn--${c || 'green'}" href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const face = c => `<button class="fc" data-c="${esc(c.name)}"${c.img ? '' : ' disabled'}>${c.img ? `<span class="fc__im"><img src="${c.img}" width="400" height="500" loading="lazy" alt="${esc(c.name)}"></span>` : `<span class="fc__im fc__in"><span>${c.name.split(' ').map(w => w[0]).join('')}</span></span>`}<b>${esc(c.name)}</b><span class="fc__c">${esc(c.col)}</span></button>`;
const tcard = t => `<a class="tc" href="team.html?t=${t.slug}">${t.photo ? `<span class="tc__im"><img src="img/teams/${t.photo}.webp" loading="lazy" alt="${esc(t.cap)}"></span>` : ''}<span class="tc__age">${t.age}</span><span class="tc__tx"><b>${esc(t.name)}</b><span>${esc(t.coach)}, ${esc(t.town)}</span></span></a>`;
const pod = p => `<a class="pd" href="https://ryanchristopher80.podbean.com/e/${p[3]}/" target="_blank" rel="noopener"><span class="pd__pl" aria-hidden="true"></span><span class="pd__tx"><b>${esc(p[1])}</b><span>${esc(p[4])}</span><small>${p[0]}, ${p[2]} min</small></span></a>`;
const nws = n => `<article class="nw">${n[5] ? `<span class="nw__im${/alumni/.test(n[5]) ? ' nw__im--p' : ''}"><img src="img/${n[5]}.webp" loading="lazy" alt=""></span>` : `<span class="nw__im nw__t">${n[6]}</span>`}<div><time>${n[0]}</time><h3>${esc(n[1])}</h3><p>${esc(n[2])}</p><a class="lnk" href="${n[3]}">${n[4]}</a></div></article>`;

/* team finder: Ohio map plus age buttons */
const OH = [[-84.806, 41.696], [-83.455, 41.733], [-83.1, 41.6], [-82.95, 41.52], [-82.71, 41.54], [-82.72, 41.45], [-82.55, 41.39], [-82.36, 41.42], [-82.18, 41.47], [-81.95, 41.5], [-81.7, 41.51], [-81.34, 41.76], [-80.8, 41.91], [-80.519, 41.977], [-80.519, 40.638], [-80.66, 40.58], [-80.61, 40.36], [-80.73, 40.07], [-80.86, 39.75], [-81.2, 39.39], [-81.45, 39.41], [-81.56, 39.27], [-81.75, 39.18], [-81.76, 38.93], [-81.9, 38.88], [-82.03, 39.03], [-82.2, 38.6], [-82.45, 38.42], [-82.59, 38.42], [-82.7, 38.55], [-82.88, 38.75], [-83.03, 38.73], [-83.27, 38.62], [-83.7, 38.64], [-83.9, 38.77], [-84.21, 38.8], [-84.31, 39.02], [-84.51, 39.1], [-84.82, 39.11]].map(([x, y]) => [((x + 84.82) * 76.27).toFixed(1), ((41.98 - y) * 100).toFixed(1)].join()).join(' ');
const finder = () => `<div class="fd"><div class="fd__map"><svg viewBox="-8 -2 340 368" role="group" aria-label="Map of Ohio with Storm teams"><polygon points="${OH}" fill="var(--green)" transform="translate(-6 7)"/><polygon class="oh" points="${OH}"/>${D.areas.filter(a => a.x).map(a => `<g class="pin" data-a="${a.id}" tabindex="0" role="button" aria-label="${a.name}"><circle cx="${a.x}" cy="${a.y}" r="${a.r}"/><text class="pin__n" x="${a.x}" y="${a.y + 5.5}">0</text><text class="pin__l" x="${a.lx}" y="${a.ly}" text-anchor="${a.a}">${a.name}</text></g>`).join('')}</svg></div>
<div class="fd__ui"><p class="fd__q" id="fdq">How old is she playing?</p><div class="chips" role="group" aria-labelledby="fdq"><button data-age="" class="on">All</button>${AGES.map(a => `<button data-age="${a}">${a}</button>`).join('')}</div><p class="fd__n" aria-live="polite"></p><div class="fd__l"></div></div></div>`;
function wireFinder() {
  let age = '', area = '', all = false;
  const draw = () => {
    const inAge = D.teams.filter(t => !age || t.age === age), l = inAge.filter(t => !area || t.area === area);
    $$('.pin').forEach(p => { const n = inAge.filter(t => t.area === p.dataset.a).length; $('.pin__n', p).textContent = n || ''; p.classList.toggle('off', !n); p.classList.toggle('on', area === p.dataset.a); p.setAttribute('aria-pressed', area === p.dataset.a); });
    $$('.fd .chips button').forEach(b => { b.classList.toggle('on', b.dataset.age === age); b.setAttribute('aria-pressed', b.dataset.age === age); });
    $('.fd__n').innerHTML = `<b>${l.length} ${age ? age + ' ' : ''}${l.length === 1 ? 'team' : 'teams'}</b> ${area ? 'in the ' + D.areas.find(a => a.id === area).name.replace(/ area$/, '') + ' area' : 'across Ohio'}${area ? ' <button class="lnk" data-clr>Show all of Ohio</button>' : ''}`;
    const cut = !all && !age && !area ? l.slice(0, 7) : l;
    $('.fd__l').innerHTML = cut.map(t => `<a href="team.html?t=${t.slug}"><span>${t.age}</span><b>${esc(t.name)}</b><small>${esc(t.coach)}, ${esc(t.town)}</small></a>`).join('') || '<p>No team there at that age right now. Pick another spot on the map.</p>';
    if (cut.length < l.length) { $('.fd__l').insertAdjacentHTML('beforeend', `<button class="btn btn--edge">Show all ${l.length} teams</button>`); $('.fd__l button').onclick = () => { all = true; draw(); }; }
    const c = $('[data-clr]'); if (c) c.onclick = () => { area = ''; draw(); };
  };
  $$('.fd .chips button').forEach(b => b.onclick = () => { age = b.dataset.age; draw(); });
  $$('.pin').forEach(p => { const go = () => { if (p.classList.contains('off')) return; area = area === p.dataset.a ? '' : p.dataset.a; draw(); }; p.onclick = go; p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  draw();
}
const schedList = k => (D.scheds[k] || []).map(([s, l]) => `<h3>${s}</h3><ul class="sc">${l.map(g => `<li>${g[0] ? `<time>${g[0]}</time>` : ''}<b>${esc(g[1])}</b><span>${esc(g[2])}</span></li>`).join('')}</ul>`).join('');
const wins = (n, c) => `<ul class="wn ${c || ''}">${D.wins.slice(0, n).map(w => `<li><time>${w[0]}</time><span>${esc(w[1])}</span><b>${w[2]}</b></li>`).join('')}</ul>`;
const gallery = l => `<div class="gal">${l.map(([s, c, d]) => `<button data-lb="img/${d || 'photos'}/${s}.webp" data-cap="${esc(c)}"><img src="img/${d || 'photos'}/${s}.webp" loading="lazy" alt="${esc(c)}"></button>`).join('')}</div>`;
const fld = (l, n, t, x) => `<label>${l}<input name="${n}" type="${t || 'text'}" ${x === undefined ? 'required' : x}></label>`;
const sel = (l, n, o, v) => `<label>${l}<select name="${n}" required><option value="">Choose</option>${o.map(x => { const [a, b] = Array.isArray(x) ? x : [x, x]; return `<option value="${a}"${a === v ? ' selected' : ''}>${esc(b)}</option>`; }).join('')}</select></label>`;
const teamOpts = () => D.teams.map(t => [t.slug, `${t.name}, ${t.age}, ${t.town}`]);
const pressed = (l, f) => l.forEach(b => { b.classList.toggle('on', f(b)); b.setAttribute('aria-pressed', f(b)); });
function wireForms() {
  $$('form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const n = (f.elements.player || f.elements.name || f.elements.club || {}).value || 'you';
    f.innerHTML = `<div class="ok w" tabindex="-1"><h3>That is all it takes</h3><p>This is a sample site, so nothing was sent and nothing was saved. On the live site the right Storm coach gets the details for ${esc(n)} right away.</p></div>`; $('.ok', f).focus();
  }));
}

const P = {
  index() {
    const star = ['ellie-weigand', 'madi-mcguire', 'kylee-blinky', 'brynn-frye', 'addy-antonetz', 'harley-webb', 'maddy-hufford', 'claire-feehan'].map(s => allC.find(c => c.img.includes(s)));
    shell(`<section class="hero"><div class="hero__im"><img src="img/photos/org.webp" width="1024" height="649" fetchpriority="high" alt="Ohio Storm players from every age group gathered in one long curve on the outfield grass"></div>
<div class="hero__tx">${curve('top')}<div class="hero__in"><h1>${D.teams.length} teams.<br>One Storm.</h1><p>Girls travel fastpitch from 10U to 17U, based in North Canton with teams all over Ohio.</p><div class="row">${btn('#find', 'Find your team')}${btn('tryouts.html', 'Tryouts', 'line')}</div></div></div></section>
<section class="sec" id="find"><div class="wrap"><h2>Find the team near you</h2><p class="lead">Pick an age or tap the map. Every team, with its coach and home town.</p>${finder()}</div></section>
<section class="pic"><img src="img/photos/contact.webp" loading="lazy" alt="Ohio Storm hitter making contact"></section>
<section class="navy">${curve('top')}<div class="navy__b"><div class="wrap split"><div><h2>2030 National went 24-9-2 this fall</h2><p>Eight shutouts, and a 5-0 win on the last day. TJ Geers coaches the 14U team out of New Philadelphia.</p><div class="row">${btn('team.html?t=2030-national', 'See the team')}</div></div><div>${wins(6)}<p class="fine">Win highlights, fall 2026, from the team's GameChanger page.</p></div></div></div>${curve('bot')}</section>
<section class="sec"><div class="wrap"><h2>${allC.length} college commits</h2><p class="lead">Classes of 2020 through 2027, at ${colleges} different schools.</p><div class="fcs">${star.map(face).join('')}</div><p class="more">${btn('commits.html', 'See every commit', 'navy')}</p></div></section>
<section class="sec sec--mist"><div class="wrap"><h2>Meet the teams</h2><div class="tcs">${['2029-national', 'vitale', 'sherrod-overholt', 'west', 'rodawalt', 'streby'].map(s => tcard(team(s))).join('')}</div><p class="more">${btn('teams.html', 'All ' + D.teams.length + ' teams', 'navy')}</p></div></section>
<section class="pic"><img src="img/photos/circle.webp" loading="lazy" alt="Ohio Storm infielders meet in the circle"></section>
<section class="navy">${curve('top')}<div class="navy__b"><div class="wrap split split--top"><div><h2>We have our own podcast</h2><p>College coaches, former players and straight talk about recruiting. ${D.pods.length} episodes of the Ohio Storm Coaches Corner so far.</p><div class="row">${btn('podcast.html', 'All episodes')}${btn(D.club.apple, 'Apple Podcasts', 'line')}</div></div><div>${D.pods.slice(0, 3).map(pod).join('')}</div></div></div>${curve('bot')}</section>
<section class="sec"><div class="wrap"><h2>We run tournaments too</h2><p class="lead">Three Ohio Storm events in 2025, in Bolivar and Canton, all Alliance Fastpitch National Qualifiers.</p><div class="evs">${D.events.map(e => `<a class="evl" href="tournaments.html#${e.id}"><img src="img/events/${e.id}.webp" loading="lazy" alt=""><b>${e.name}</b></a>`).join('')}</div></div></section>
<section class="sec sec--mist"><div class="wrap"><h2>News</h2><div class="nws">${D.news.slice(1, 4).map(nws).join('')}</div></div></section>
<section class="sec sec--tight"><div class="wrap"><h2 class="h3">Official sponsors</h2><div class="sps">${D.sponsors.map(s => `<a href="${s[2]}" target="_blank" rel="noopener"><img src="img/sponsors/${s[0]}.webp" loading="lazy" alt="${s[1]}"></a>`).join('')}</div></div></section>`);
    wireFinder();
  },
  teams() {
    const tr = [['National', 'National teams'], ['Premier', 'Premier teams'], ['Ohio Storm', 'Ohio Storm teams']];
    shell(head('Teams', `${D.teams.length} teams from 10U to 17U.`, 'photos/circle', '50% 35%') + `<section class="sec"><div class="wrap">${finder()}</div></section>` + tr.map(([k, h]) => `<section class="sec sec--mist"><div class="wrap"><h2>${h}</h2><div class="tcs">${D.teams.filter(t => t.track === k).sort((a, b) => !!b.photo - !!a.photo).map(tcard).join('')}</div></div></section>`).join('') + `<section class="sec"><div class="wrap"><h2>Bring a team to the Storm</h2><p>Coaching a team already, or want to start one? The club is always looking for coaches and teams.</p><div class="row">${btn('contact.html', 'Talk to the club', 'navy')}</div></div></section>`);
    wireFinder();
  },
  team() {
    const t = team(q('t')) || D.teams[0]; document.title = `${t.name} ${t.age} | Ohio Storm Fastpitch`;
    const staff = t.staff || [t.coach], links = [['fb', 'Facebook'], ['ig', 'Instagram'], ['x', 'X'], ['gc', 'GameChanger']].filter(l => t[l[0]]);
    shell(`<section class="tm${t.photo ? '' : ' tm--no'}"><div class="tm__tx"><p class="tm__age">${t.age}</p><h1>${esc(t.name)}</h1><p>${t.grad ? 'Class of ' + t.grad + ', ' : ''}${esc(t.town)}, Ohio</p><div class="row">${btn('tryouts.html?t=' + t.slug + '#form', 'Try out for this team')}</div></div>${t.photo ? `<figure><img src="img/teams/${t.photo}.webp" alt="${esc(t.cap)}"><figcaption>${esc(t.cap)}</figcaption></figure>` : ''}</section>
${t.results ? `<section class="sec"><div class="wrap"><h2>24-9-2 this fall</h2><p class="lead">Fall 2026 record on GameChanger. These are win highlights, not the full log.</p>${wins(99, 'wn--2')}<p class="more">${btn(t.gc, 'Full log on GameChanger', 'navy')}</p></div></section>` : ''}
<section class="sec ${t.results ? 'sec--mist' : ''}"><div class="wrap split split--top"><div><h2>${staff.length > 1 ? 'Coaches' : 'Coach'}</h2><ul class="stf">${staff.map(s => `<li>${esc(s)}</li>`).join('')}</ul><div class="row">${btn(tel(t.phone), 'Call ' + t.phone, 'navy')}${btn(sms(t.phone), 'Text', 'edge')}</div><p><a class="lnk" href="mailto:${t.email}">${t.email}</a></p>${links.length ? `<p class="lks">${links.map(l => `<a class="lnk" href="${t[l[0]]}" target="_blank" rel="noopener">${l[1]}</a>`).join('')}</p>` : ''}</div>
<div><h2>Schedule</h2>${t.sched ? schedList(t.sched) + '<p class="fine">As posted by the club for last season.</p>' : `<p>Next season's tournaments go here as soon as Coach ${esc(t.coach.split(' ').slice(1).join(' '))} adds them. One entry shows on this page and on the full schedule.</p><ul class="sc"><li><time>Apr 10 to 11</time><b>Tournament name ${SMP}</b><span>Town, OH</span></li></ul>`}</div></div></section>
<section class="sec sec--tight"><div class="wrap"><h2>Roster</h2><p>The club has not posted rosters online, so no names are shown. This is how a player looks once the coach adds her.</p><a class="rs" href="player.html"><span>00</span><b>Sample Player</b><small>Position and grad year</small></a></div></section>`);
  },
  players() {
    shell(head('Players board', 'For college coaches. High school players by grad year, each with her own page.', 'photos/pitch', '50% 30%') + `<section class="sec"><div class="wrap"><h2>Class of 2027, committed</h2><div class="fcs">${allC.filter(c => c.y === 2027).map(face).join('')}</div></div></section>
<section class="sec sec--mist"><div class="wrap"><h2>Uncommitted</h2><p class="lead">The club does not publish player lists yet, so this holds one sample.</p><a class="rs" href="player.html"><span>00</span><b>Sample Player</b><small>Shortstop, class of 2028 ${SMP}</small></a></div></section>
<section class="sec"><div class="wrap"><h2>High school age teams</h2><p class="lead">Call the coach directly.</p><div class="cl">${D.teams.filter(t => parseInt(t.age, 10) >= 15).map(t => `<div><b><a href="team.html?t=${t.slug}">${esc(t.name)}</a></b><span>${t.age}, ${esc(t.coach)}</span><a class="lnk" href="${tel(t.phone)}">${t.phone}</a></div>`).join('')}</div></div></section>`);
  },
  player() {
    const r = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`;
    shell(`<section class="tm tm--no"><div class="tm__tx"><p class="tm__age">00</p><h1>Sample Player</h1><p>Shortstop, class of 2028. This page is a sample. No real player is shown.</p></div></section>
<section class="sec"><div class="wrap split split--top"><div><h2>At a glance ${SMP}</h2><dl class="dl">${r('Bats / throws', 'R / R') + r('Positions', 'SS, 2B') + r('Home to first', '0.00 s') + r('Overhand throw', '00 mph') + r('Exit speed', '00 mph') + r('Status', 'Uncommitted')}</dl><p class="fine">The zeros are placeholders. The coach types in the real numbers.</p></div><div><h2>Where to see her ${SMP}</h2><ul class="sc"><li><time>Jun 11 to 13</time><b>Summer showcase</b><span>Columbus, OH</span></li><li><time>Jul 8 to 11</time><b>Nationals</b><span>Kokomo, IN</span></li></ul><h3 class="mt">Video</h3><p>Her highlight link opens here. Nothing plays on its own.</p></div></div></section>
<section class="navy">${curve('top')}<div class="navy__b"><div class="wrap narrow"><h2>College coaches</h2><p>Messages go to her Storm coach, never straight to the player. Player contact details are not shown anywhere on the site.</p><form class="fm">${fld('Your name', 'name') + fld('School', 'school') + fld('Email', 'email', 'email')}<label class="w">Message<textarea name="msg" rows="4"></textarea></label><button class="btn btn--green">Send to her coach</button><p class="fine w">Sample form. Nothing is sent.</p></form></div></div>${curve('bot')}</section>`); wireForms();
  },
  commits() {
    shell(head(`${allC.length} college commits`, `Classes of 2020 through 2027 at ${colleges} schools.`, 'photos/slide', '50% 45%') + `<div class="jump"><div class="wrap">${D.commits.map(c => `<a href="#c${c[0]}">${c[0]}</a>`).join('')}</div></div>` + D.commits.map(([y], i) => `<section class="sec${i % 2 ? ' sec--mist' : ''}" id="c${y}"><div class="wrap"><h2>Class of ${y}</h2><div class="fcs">${allC.filter(c => c.y === y).map(face).join('')}</div></div></section>`).join('') + `<section class="sec"><div class="wrap"><h2>Played for the Storm?</h2><p>Send the club your photo and where you are now, and it goes up here.</p><div class="row">${btn('contact.html', 'Send an update', 'navy')}</div></div></section>`);
  },
  schedule() {
    const s = [['2029-national', 'national29'], ['2030-national', 'national30'], ['seders', 'seders'], ['rodawalt', 'rodawalt'], ['waltz', 'rodawalt']];
    shell(head('Schedule and results', '', 'photos/tag', '50% 20%') + `<section class="sec"><div class="wrap split split--top"><div><h2>2030 National, fall 2026</h2><p class="big">24-9-2</p><p>Results shown are highlights. The full log is on the team's GameChanger page.</p><div class="row">${btn('https://web.gc.com/teams/C9o68zBRZuyQ', 'GameChanger', 'navy')}</div></div><div>${wins(12)}</div></div></section>
<section class="sec sec--mist"><div class="wrap"><h2>Tournament schedules</h2><p class="lead">Last season's schedules, as the club posted them. New ones replace them team by team.</p><div class="chips" id="sch">${s.map(([t], i) => `<button data-i="${i}">${esc(team(t).name)}</button>`).join('')}</div><div id="so"></div></div></section>`);
    const go = i => { $('#so').innerHTML = `<p><a class="lnk" href="team.html?t=${s[i][0]}">${esc(team(s[i][0]).name)}, ${team(s[i][0]).age}</a></p>` + schedList(s[i][1]); pressed($$('#sch button'), b => +b.dataset.i === +i); };
    $$('#sch button').forEach(b => b.onclick = () => go(b.dataset.i)); go(0);
  },
  tryouts() {
    const dt = { '10U': 'Sat, Jul 10, 9:00 AM', '11U': 'Sat, Jul 10, 9:00 AM', '12U': 'Sat, Jul 10, 11:00 AM', '13U': 'Sat, Jul 10, 1:00 PM', '14U': 'Sun, Jul 11, 10:00 AM', '15U': 'Sun, Jul 11, 12:30 PM', '16U': 'Sun, Jul 11, 3:00 PM', '17U': 'Sun, Jul 11, 3:00 PM' };
    shell(head('Tryouts', 'Pick her age, see the date, sign up. Every team in one list.', 'photos/bats', '50% 30%') + `<section class="sec"><div class="wrap"><h2>Dates by team</h2><p class="lead">Dates and times below are <b>sample</b> entries for 2027. Teams, coaches and towns are real.</p><div class="chips" id="ta"><button data-a="">All</button>${AGES.map(a => `<button data-a="${a}">${a}</button>`).join('')}</div><div class="to"></div></div></section>
<section class="navy" id="form">${curve('top')}<div class="navy__b"><div class="wrap narrow"><h2>Sign up for a tryout</h2><form class="fm">${sel('Team', 'team', teamOpts(), q('t')) + fld('Player name', 'player') + fld('Grad year', 'grad', 'number', 'required min="2027" max="2037" inputmode="numeric"') + fld('Main position', 'pos') + fld('Parent name', 'parent') + fld('Parent phone', 'phone', 'tel') + fld('Parent email', 'email', 'email')}<button class="btn btn--green w">Sign up</button><p class="fine w">Sample form. Nothing is sent.</p></form></div></div>${curve('bot')}</section>
<section class="sec"><div class="wrap split"><div><h2>Last summer's tryouts</h2><p>The club held two organization tryouts for all ages in July 2026.</p><ul class="sc"><li><time>Jul 9, 6 to 8 PM</time><b>Lou Berliner Sports Park, Columbus</b><span>Fields 20 and 21</span></li><li><time>Jul 15, 6 to 8 PM</time><b>MashFactory Sports Complex, Bolivar</b><span>Fields 5 and 6</span></li></ul></div><button class="fly" data-lb="img/events/tryout-flyer.webp" data-cap="2026 organization tryouts"><img src="img/events/tryout-flyer.webp" loading="lazy" alt="Ohio Storm 2026 tryout flyer"></button></div></section>`);
    const go = a => {
      $('.to').innerHTML = D.teams.filter(t => !a || t.age === a).sort((x, y) => x.age.localeCompare(y.age)).map(t => `<div><span class="to__a">${t.age}</span><div><b>${esc(t.name)}</b><span>${esc(t.coach)}, ${esc(t.town)}</span></div><div class="to__d"><b>${dt[t.age]}</b><span>Field to be set</span> ${SMP}</div><button class="btn btn--edge" data-s="${t.slug}">Sign up</button></div>`).join('');
      pressed($$('#ta button'), b => b.dataset.a === a);
      $$('.to button').forEach(b => b.onclick = () => { const s = $('[name=team]'); if (s) s.value = b.dataset.s; $('#form').scrollIntoView(); });
    };
    $$('#ta button').forEach(b => b.onclick = () => go(b.dataset.a)); go((team(q('t')) || {}).age || ''); wireForms();
  },
  register() {
    shell(head('Register', 'For players who already have a spot.') + `<section class="sec"><div class="wrap narrow"><p>The club does not post its fees, so the amounts here are <b>samples</b>. There are no card fields on this page.</p><form class="fm fm--lt">${sel('Team', 'team', teamOpts(), q('t')) + fld('Player name', 'player') + fld('Grad year', 'grad', 'number', 'required min="2027" max="2037" inputmode="numeric"') + fld('Jersey number, first choice', 'num', 'number', 'min="0" max="99" inputmode="numeric"') + fld('Parent name', 'parent') + fld('Parent phone', 'phone', 'tel') + fld('Parent email', 'email', 'email')}<fieldset class="w"><legend>What are you paying for? ${SMP}</legend>${[['Season deposit', 250, 1], ['Uniform package', 180], ['Winter training', 120]].map(o => `<label class="ck"><input type="checkbox" data-p="${o[1]}"${o[2] ? ' checked' : ''}><span>${o[0]}</span><b>$${o[1]}</b></label>`).join('')}<p class="tot">Total <b></b></p></fieldset><button class="btn btn--green">Finish registration</button></form></div></section>`);
    const t = () => $('.tot b').textContent = '$' + $$('[data-p]').filter(i => i.checked).reduce((a, i) => a + +i.dataset.p, 0);
    $$('[data-p]').forEach(i => i.onchange = t); t(); wireForms();
  },
  tournaments() {
    shell(head('Ohio Storm tournaments', 'Our events with The Softball Shack, in Bolivar and Canton.', 'photos/rows', '50% 60%') + D.events.map((e, i) => `<section class="sec${i % 2 ? ' sec--mist' : ''}" id="${e.id}"><div class="wrap split"><img class="ev__l" src="img/events/${e.id}.webp" alt="Ohio Storm ${e.name} logo"><div><h2>${e.name}</h2><p class="lead">${e.date}<br>${e.where}</p><ul class="ls">${e.notes.map(n => `<li>${n}</li>`).join('')}</ul><p><b>${e.ages[0]} to ${e.ages[e.ages.length - 1]}.</b> Entry: ${e.feeText}.</p><div class="row"><button class="btn btn--navy" data-ev="${i}">Enter a team</button></div></div></div></section>`).join('') + `<section class="navy" id="enter">${curve('top')}<div class="navy__b"><div class="wrap narrow"><h2>Enter your team</h2><p>Dates and prices are from the 2025 events, the last ones the club posted. This form is a sample.</p><form class="fm"><div class="w"><p class="fl">Event</p><div class="chips" id="ev">${D.events.map((e, i) => `<button type="button" data-e="${i}">${e.name}</button>`).join('')}</div><p class="fl">Teams by age</p><div id="qt"></div><p class="tot">Entry total <b>$0</b></p></div>${fld('Club name', 'club') + fld('Your name', 'cname') + fld('Phone', 'phone', 'tel') + fld('Email', 'email', 'email')}<button class="btn btn--green">Hold our spots</button></form></div></div>${curve('bot')}</section>`);
    let ev = 1, n = {};
    const tot = () => $('.tot b').textContent = '$' + Object.entries(n).reduce((s, [a, c]) => s + c * D.events[ev].fee(a), 0).toLocaleString('en-US');
    const draw = () => {
      pressed($$('#ev button'), b => +b.dataset.e === ev);
      $('#qt').innerHTML = D.events[ev].ages.map(a => `<div class="qt"><b>${a}</b><span>$${D.events[ev].fee(a)}</span><button type="button" data-d="-1" data-a="${a}" aria-label="One less ${a} team">&minus;</button><output>${n[a] || 0}</output><button type="button" data-d="1" data-a="${a}" aria-label="One more ${a} team">+</button></div>`).join('');
      $$('#qt button').forEach(b => b.onclick = () => { const a = b.dataset.a; n[a] = Math.max(0, (n[a] || 0) + +b.dataset.d); $('output', b.parentNode).textContent = n[a]; tot(); }); tot();
    };
    const pick = i => { ev = i; n = {}; draw(); };
    $$('#ev button').forEach(b => b.onclick = () => pick(+b.dataset.e));
    $$('[data-ev]').forEach(b => b.onclick = () => { if ($('#ev')) pick(+b.dataset.ev); $('#enter').scrollIntoView(); }); draw(); wireForms();
  },
  podcast() {
    const c = D.club;
    shell(head('Ohio Storm Coaches Corner', 'College coaches, former players and how recruiting really works. Hosted by Scott Veno and Ryan Christopher.', 'photos/group-black', '50% 30%') + `<section class="sec"><div class="wrap"><div class="row row--0">${btn(c.apple, 'Apple Podcasts', 'navy')}${btn('https://open.spotify.com/show/4nnNQhZzBlVjK4urvQ3fXN', 'Spotify', 'navy')}${btn(c.podbean, 'Podbean', 'edge')}</div><h2 class="mt">All ${D.pods.length} episodes</h2><div class="pds">${D.pods.map(pod).join('')}</div></div></section>`);
  },
  coaches() {
    shell(head('Coaches and board', 'Volunteers who run the club, and the head coach of every team.') + `<section class="sec"><div class="wrap"><h2>The board</h2><div class="bds">${D.board.map(b => `<article><span class="bd__im"><img src="img/board/${b[0]}.webp" loading="lazy" alt="${b[1]}"></span><div><h3>${b[1]}</h3><p class="rl">${b[2]}</p><p>${b[3]}</p></div></article>`).join('')}</div></div></section>
<section class="sec sec--mist"><div class="wrap"><h2>Head coaches</h2><div class="cl">${D.teams.map(t => `<div><b>${esc(t.coach)}</b><span><a href="team.html?t=${t.slug}">${esc(t.name)}</a>, ${t.age}, ${esc(t.town)}</span><a class="lnk" href="${tel(t.phone)}">${t.phone}</a></div>`).join('')}</div></div></section>`);
  },
  about() {
    shell(head('About the Storm', 'A family based program that wants to play the best teams it can find.', 'photos/hands', '50% 50%') + `<section class="sec"><div class="wrap split split--top"><div><h2>Our mission</h2><p>Give young women the chance to play high level softball against the strongest competition, teach the core fundamentals, and build skills that help them as they move up in age and in life.</p><p>The fundamentals of fastpitch come with the morals and values of a family.</p></div><div><h2>Who runs it</h2><p>Scott Veno is president. Jason Jones led the club from 2014 to 2024 and is now treasurer. Seven volunteers sit on the board.</p><div class="row">${btn('coaches.html', 'Meet the board', 'navy')}</div></div></div></section>
<section class="pic"><img src="img/photos/camp-huddle.webp" loading="lazy" alt="Storm players gathered on the turf"></section>
<section class="sec"><div class="wrap split split--top"><div><h2>What we value</h2><dl class="vl"><dt>Integrity</dt><dd>Play fair and respect the rules.</dd><dt>Perseverance</dt><dd>Success takes hard work and persistence.</dd><dt>Community</dt><dd>Build friendships that last a lifetime.</dd></dl></div><div><h2>Where we play</h2><ul class="sc"><li><b>Massarelli Sports Complex</b><span>Bolivar, our tournaments</span></li><li><b>Willig Sports Park</b><span>Canton, fall tournaments</span></li><li><b>MashFactory Sports Complex</b><span>Bolivar, 2026 tryouts</span></li><li><b>Lou Berliner Sports Park</b><span>Columbus, 2026 tryouts</span></li></ul></div></div></section>`);
  },
  photos() {
    shell(head('Photos', 'Tap any picture to see it full size.') + `<section class="sec sec--tight"><div class="wrap">${gallery(D.photos)}</div></section><section class="sec sec--mist"><div class="wrap"><h2>Storm teams, 2024 and 2025</h2>${gallery(D.past.map(p => [p[0], p[1], 'teams']))}</div></section>`);
  },
  news() { shell(head('News', 'Commits, results and club updates.') + `<section class="sec"><div class="wrap"><div class="nws">${D.news.map(nws).join('')}</div></div></section>`); },
  contact() {
    const c = D.club;
    shell(head('Contact', 'Not sure which team? Ask us and we will point you to the right coach.') + `<section class="sec"><div class="wrap split split--top"><div><h2>Reach the club</h2><div class="row">${btn(tel(c.phone), 'Call ' + c.phone, 'navy')}${btn(sms(c.phone), 'Text', 'edge')}</div><p><a class="lnk" href="mailto:${c.email}">${c.email}</a></p><p>North Canton, Ohio<br>Monday to Friday, 9 AM to 5 PM</p><p class="lks"><a class="lnk" href="${c.fb}" target="_blank" rel="noopener">Facebook</a><a class="lnk" href="${c.x}" target="_blank" rel="noopener">X</a></p><p>Know your team already? <a class="lnk" href="coaches.html">Go straight to the coach.</a></p></div><form class="fm fm--lt fm--1">${sel('I am a', 'who', ['Parent or player', 'Coach with a team', 'Coach looking for a team', 'College coach', 'Sponsor']) + fld('Name', 'name') + fld('Email', 'email', 'email') + fld('Phone, optional', 'phone', 'tel', '')}<label>Message<textarea name="msg" rows="4" required></textarea></label><button class="btn btn--green">Send</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>`); wireForms();
  }
};
P[page]();

/* lightbox: photos and commit cards */
{
  const lb = $('.lb'), im = $('img', lb), cp = $('p', lb); let set = [], i = 0, back;
  const show = k => { i = (k + set.length) % set.length; const b = set[i]; im.src = b.src; im.alt = b.cap; cp.textContent = b.cap; };
  const open = (s, k, el) => { set = s; back = el; $('.lb__p').hidden = $('.lb__n').hidden = s.length < 2; show(k); lb.hidden = false; document.body.classList.add('lock'); $('.lb__x').focus(); };
  const shut = () => { lb.hidden = true; document.body.classList.remove('lock'); if (back) back.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-lb]'), c = e.target.closest('.fc');
    if (g) { const l = [...g.parentNode.querySelectorAll('[data-lb]')]; open(l.map(b => ({ src: b.dataset.lb, cap: b.dataset.cap })), l.indexOf(g), g); }
    if (c) { const p = allC.filter(x => x.img), a = p.find(x => x.name === c.dataset.c); if (a) open(p.map(x => ({ src: x.img, cap: `${x.name}, ${x.col}, class of ${x.y}` + (x.on ? '. Listed on the 2026 college roster.' : '') })), p.indexOf(a), c); }
  });
  $('.lb__x').onclick = shut; $('.lb__p').onclick = () => show(i - 1); $('.lb__n').onclick = () => show(i + 1);
  lb.onclick = e => { if (e.target === lb) shut(); };
  document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') shut(); if (set.length > 1 && e.key === 'ArrowRight') show(i + 1); if (set.length > 1 && e.key === 'ArrowLeft') show(i - 1); });
}
if (location.hash) { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }

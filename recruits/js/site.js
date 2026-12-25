/* Recruits Baseball Club sample site: page rendering. Content lives in data.js */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PAGE = document.body.dataset.page, TEAM_ID = document.body.dataset.team;
const ASKED = new URLSearchParams(location.search);

/* ---------- drawn pieces ---------- */
const R_PATH = 'M530 2655 l0 -225 90 0 90 0 0 -360 0 -360 -90 0 -90 0 0 -225 0 -225 90 0 90 0 0 -365 0 -365 -90 0 -90 0 0 -220 0 -220 430 0 430 0 0 220 0 220 -85 0 -85 0 0 365 0 365 300 0 299 0 3 -453 3 -452 32 -65 c43 -86 84 -135 147 -170 l51 -30 223 0 222 0 0 220 0 219 -87 3 -88 3 -5 365 -5 365 -37 65 c-20 36 -52 85 -71 109 l-36 45 31 35 c17 20 51 77 75 128 l44 92 -3 438 -3 438 -31 66 c-40 84 -91 141 -157 173 l-51 26 -773 0 -773 0 0 -225z m1280 -585 l0 -360 -295 0 -295 0 0 360 0 360 295 0 295 0 0 -360z';
/* the club's block R, from the vector icon on its own site */
const bigR = () => `<svg class="bigr" viewBox="38 14 226 268" aria-hidden="true"><g transform="translate(0,296) scale(.1,-.1)"><path d="${R_PATH}" fill="#ffd21f"/></g></svg>`;

const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="shade"><stop offset=".45" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="lit" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity=".05"/><stop offset=".68" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
<linearGradient id="brim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".45" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient></defs>
<symbol id="cap" viewBox="0 0 200 140">
<ellipse cx="100" cy="123" rx="95" ry="11" fill="url(#shade)"/>
<path d="M18 121Q100 107 182 121q-82 9-164 0Z" fill="#050505"/>
<path id="crown" d="M25 104C20 70 23 44 39 27 53 12 77 8 100 8s47 4 61 19c16 17 19 43 14 77Q100 84 25 104Z" fill="var(--a)"/>
<path d="M25 104C20 70 23 44 39 27 53 12 77 8 100 8s47 4 61 19c16 17 19 43 14 77Q100 84 25 104Z" fill="url(#lit)"/>
<path d="M82 9.200C58 20 47 52 48 97.500M118 9.200c24 10.800 35 42.800 34 88.300" fill="none" stroke="#000" stroke-opacity=".34" stroke-width="1.700"/>
<path d="M84.700 9.200C61 21 50 52.500 51 97M115.300 9.200C139 21 150 52.500 149 97" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1" stroke-dasharray="3 2.600"/>
<path d="M25 104C20 70 23 44 39 27 53 12 77 8 100 8s47 4 61 19c16 17 19 43 14 77" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="1.300"/>
<g fill="#000" opacity=".4"><circle cx="76" cy="22" r="2.100"/><circle cx="124" cy="22" r="2.100"/><circle cx="36" cy="50" r="1.900"/><circle cx="164" cy="50" r="1.900"/></g>
<path d="M91 8.500c1-4 5-5 9-5s8 1 9 5c-5 1.500-13 1.500-18 0Z" fill="var(--b)"/>
<path d="M25 101Q100 80 175 101c7 4 12 10 12.500 16 .3 4-3.500 5.500-8.500 4.700Q100 109 21 121.700c-5 .8-8.800-.7-8.500-4.700C13 111 18 105 25 101Z" fill="var(--b)"/>
<path d="M25 101Q100 80 175 101c7 4 12 10 12.500 16 .3 4-3.500 5.500-8.500 4.700Q100 109 21 121.700c-5 .8-8.800-.7-8.500-4.700C13 111 18 105 25 101Z" fill="url(#brim)"/>
<path d="M25 101Q100 80 175 101" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="1.600"/>
<path d="M20 110.500Q100 89 180 110.500M16.500 116.500Q100 97.500 183.500 116.500" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.100" stroke-dasharray="4 3"/>
</symbol></svg>`;

/* dark letters on a colored crown get a thin white edge so they can be read */
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const capSVG = (letters, a, c, b, cls = '') => {
  const n = letters.length, size = n === 1 ? 66 : n === 2 ? 50 : n === 3 ? 39 : 30;
  const la = lum(a), lc = lum(c), edge = la < .4 && (lc < la || (Math.max(la, lc) + .05) / (Math.min(la, lc) + .05) < 2.6);
  return `<svg class="cap ${cls}" viewBox="0 0 200 140" aria-hidden="true" style="--a:${a};--b:${b}"><use href="#cap"/><text x="100" y="${54 + size * .35}" text-anchor="middle" font-size="${size}" fill="${c}"${edge ? ' stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"' : ''}>${esc(letters)}</text></svg>`;
};
const cap = id => { const c = COLLEGES[id]; return capSVG(c[1], c[2], c[3], c[4]); };
const capAge = age => capSVG(age, '#161616', '#ffd21f', '#161616');
const capR = () => `<svg class="cap" viewBox="0 0 200 140" aria-hidden="true" style="--a:#161616;--b:#161616"><use href="#cap"/><g transform="translate(71,23) scale(.0252,-.0236) translate(-530,-2880)"><path d="${R_PATH}" fill="#ffd21f"/></g></svg>`;
/* the blank one. Put an age on it and it is his */
const capBlank = (age = '') => capSVG(age, '#ffffff', '#111111', '#f3efe2', 'blank');

/* ---------- helpers on the college list ---------- */
const at = id => COMMITS.filter(c => c[2].includes(id)).sort((a, b) => b[0] - a[0]);
const cname = id => COLLEGES[id][0];
const YEARS = [...new Set(COMMITS.map(c => c[0]))].sort((a, b) => b - a);
const HATS = Object.keys(COLLEGES).sort((a, b) => at(b).length - at(a).length || at(b)[0][0] - at(a)[0][0] || cname(a).localeCompare(cname(b)));
const SHORT = { missouri: 'Missouri', jefferson: 'Jefferson', 'notre-dame': 'Notre Dame', nebraska: 'Nebraska', arkansas: 'Arkansas', truman: 'Truman State', princeton: 'Princeton', semo: 'Southeast MO', 'eastern-illinois': 'Eastern Ill.', mckendree: 'McKendree', northwestern: 'Northwestern', maryville: 'Maryville', 'central-michigan': 'Central Mich.', 'spring-hill': 'Spring Hill', lindenwood: 'Lindenwood' };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const names = (list, max) => `<ul class="names">${list.slice(0, max || 99).map(c => `<li><b>${esc(c[1])}</b><span>${c[0]}</span>${c[3] ? `<em>${esc(c[3])}</em>` : ''}</li>`).join('')}</ul>`;
const classRow = list => `<ul class="class27">${list.map(c => `<li><a href="colleges.html#${c[2][0]}">${cap(c[2][0])}<b>${esc(c[1])}</b><span>${esc(cname(c[2][0]))}</span></a></li>`).join('')}</ul>`;
const the = n => /^University of/.test(n) ? 'the ' + n : n;
const canWrite = id => !NO_LETTER.includes(id);
const writeLink = id => canWrite(id) ? `<a href="recruiting.html?to=${id}#letter">Write to this coach</a>` : '';
const staff = id => STAFF.find(s => s.id === id);
const teamName = t => `${t.age} ${t.name}`;
const teamUrl = t => t.photo ? `team-${t.id}.html` : `teams.html?age=${t.age}&team=${t.id}`;
const askFor = age => { const a = ASK[age] || ASK_ANY; return { ...staff(a[0]), line: a[1] }; };
const titleOf = t => TITLES.find(x => x.img === t.photo);
const titleAlt = t => t.alt || `${t.t} with the ${t.w} banner`;
const AGES = [...new Set(TEAMS.map(t => t.age))];
const pic = (n, alt, cls = '') => `<img class="${cls}" src="img/${n}.webp" alt="${esc(alt)}" width="${SIZES[n][0]}" height="${SIZES[n][1]}" loading="lazy">`;
const now = h => h.replace(' loading="lazy"', '');
const mail = e => `<a href="mailto:${e}">${e}</a>`;
const tel = p => `<a href="tel:+1${p.replace(/\D/g, '')}">${p}</a>`;

/* ---------- frame ---------- */
const NAV = [['teams.html', 'Teams'], ['colleges.html', 'College hats'], ['recruiting.html', 'Recruiting'], ['training.html', 'Training'], ['tryouts.html', 'Tryouts'], ['about.html', 'Coaches']];
const MORE = [['camps.html', 'Camps'], ['facility.html', 'Practice Factory'], ['news.html', '2026 titles'], ['photos.html', 'Photos'], ['softball.html', 'Softball'], ['bring-a-team.html', 'Bring a team'], ['register.html', 'Register'], ['contact.html', 'Contact']];
const here = location.pathname.split('/').pop() || 'index.html';
const link = ([u, t]) => `<a href="${u}"${u === here ? ' aria-current="page"' : ''}>${t}</a>`;
const header = `<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap">
<a class="brand" href="index.html"><img src="img/logo.webp" alt="Recruits Baseball Club logo" width="400" height="400"><span>Recruits<br>Baseball Club</span></a>
<nav class="bar" aria-label="Main">${NAV.map(link).join('')}</nav>
<button class="menu" type="button" aria-expanded="false" aria-controls="drawer">Menu</button></div></header>
<div class="drawer" id="drawer" hidden><nav aria-label="All pages"><div class="big">${[['index.html', 'Home'], ...NAV].map(link).join('')}</div><div class="small">${MORE.map(link).join('')}</div></nav>
<p>${CLUB.street}, ${CLUB.city}<br>${mail(CLUB.email)}</p></div>`;
const footer = `<footer class="foot"><div class="wrap"><img src="img/logo.webp" alt="" width="400" height="400"><p><b>${CLUB.name}</b><br>${CLUB.street}, ${CLUB.city}<br>${mail(CLUB.email)}</p>
<p class="fl"><a href="${CLUB.fb}">Facebook</a><a href="${CLUB.ig}">Instagram</a><a href="${CLUB.x}">X</a><a href="${CLUB.store}">Team store</a></p>
<p class="note">Sample site built for Recruits Baseball Club by Main Line Web Design. Not the club's official site.</p></div></footer>`;

/* every inner page opens at the signing table: gold wall, black cloth, something sitting on it */
const stage = (h1, text, prop = '', cls = '') => `<section class="stage ${cls}"><div class="wrap"><div class="say"><h1>${h1}</h1>${text ? `<p>${text}</p>` : ''}</div>${prop ? `<div class="prop">${prop}</div>` : ''}</div><div class="edge"></div></section>`;

/* ---------- forms ---------- */
const field = (label, name, o = {}) => {
  const id = 'f-' + name, req = o.req ? ' required' : '';
  const lab = `<label for="${id}">${label}${o.opt ? ' <i>optional</i>' : ''}</label>`;
  if (o.options) return `<div class="f">${lab}<select id="${id}" name="${name}"${req}><option value="">Pick one</option>${o.options.map(x => `<option${x === o.value ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`;
  if (o.area) return `<div class="f full">${lab}<textarea id="${id}" name="${name}" rows="${o.area}"${req}></textarea></div>`;
  return `<div class="f">${lab}<input id="${id}" name="${name}" type="${o.type || 'text'}"${o.auto ? ` autocomplete="${o.auto}"` : ''}${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}${o.list ? ` list="${o.list}"` : ''}${req}></div>`;
};
const POS = ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield', 'Utility'];
const parentFields = () => field('Parent name', 'parent', { req: 1, auto: 'name' }) + field('Parent email', 'email', { req: 1, type: 'email', auto: 'email' }) + field('Parent phone', 'phone', { type: 'tel', auto: 'tel' });
const wireForms = () => $$('form.sample').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const who = (f.elements.player && f.elements.player.value.trim()) || '';
  const d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1;
  const age = ((f.elements.age && f.elements.age.value) || (f.elements.team && f.elements.team.value.split(' ')[0]) || '').toLowerCase();
  d.innerHTML = `${capBlank(/^\d+u$/.test(age) ? age : '')}<h2>${who ? `Got it. ${esc(who)} is on the list.` : 'Got it.'}</h2><p>${esc(f.dataset.done || 'On the real site this would land in the staff inbox and you would get a copy.')}</p><p class="fine">Sample site. Nothing was sent or saved.</p>`;
  f.replaceWith(d); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
}));

/* ---------- pages ---------- */
const P = {};
const paper = id => {
  if (id === 'blank') return `<h2>This one is still open.</h2><p>Ask for a tryout any time of year, 6u through 18u. Tell us about your player and a coach will get back to you.</p><p class="go"><a class="btn" href="tryouts.html">Ask for a tryout</a></p>`;
  const list = at(id), rest = list.length - 4;
  return `<h2>${esc(cname(id))}</h2>${names(list, 4)}<p class="go"><a href="colleges.html${rest > 0 ? '#' + id : ''}">${rest > 0 ? `And ${rest} more` : 'See every hat'}</a>${writeLink(id)}</p>`;
};
const arrows = () => `<button type="button" class="slide prev" aria-label="Slide the table left"></button><button type="button" class="slide next" aria-label="Slide the table right"></button>`;
const quotes = k => `<div class="quotes">${QUOTES[k].map(q => `<blockquote><p>${esc(q[0])}</p><cite>${esc(q[1])}</cite></blockquote>`).join('')}</div>`;
/* from the tryout flyer, "What we offer" */
const gets = () => `<ul class="ticks"><li>Professional paid coaching</li><li>In house strength and conditioning</li><li>Extra development programs at Practice Factory</li><li>Showcase events and scout days</li><li>Uniforms coordinated by the club</li></ul>`;

/* the person behind the table for an age, and the paper in front of him */
const person = p => `${now(pic('coach-' + p.id, p.name))}<span>${p.name}</span>`;
const chev = '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M2 2l8 8-8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
function agePaper(a, openId) {
  const ts = TEAMS.filter(t => t.age === a), p = askFor(a);
  return `<h2>${a}? Ask ${p.name}.</h2><p>${p.line}</p><p>${mail(p.email)}</p><div class="cards">${ts.map(t => t.photo
    ? `<a class="card" href="${teamUrl(t)}">${pic(t.photo, titleAlt(titleOf(t)))}<b>${teamName(t)}</b><span>${titleOf(t).w}</span>${chev}</a>`
    : `<details class="card"${t.id === openId ? ' open' : ''}><summary><b>${teamName(t)}</b>${chev}</summary><p>Tryouts run all year. ${p.name.split(' ')[0]} is the one to ask about this team.</p><a class="btn" href="tryouts.html?age=${a}&team=${t.id}">Ask about a spot</a></details>`).join('')}</div>`;
}

P.home = () => `<section class="signing"><div class="wall"><div class="wrap"><div class="say"><h1>Pick a hat.</h1><p>Our players have chosen ${HATS.length} colleges. Slide the table, tap a hat.</p></div>
<img class="crew" src="img/player-at-table.webp" width="678" height="728" alt="A Recruits player in a gray pinstripe RBC jersey and black R cap, standing behind the table"></div></div>
<div class="board">${arrows()}<div class="hats" role="group" aria-label="Pick a college hat">${HOME_HATS.map((id, i) => `<button type="button" class="hat" data-c="${id}" aria-pressed="${!i}">${cap(id)}<span>${SHORT[id] || cname(id)}</span></button>${i === 1 ? `<button type="button" class="hat" data-c="blank" aria-pressed="false">${capBlank()}<span>Yours?</span></button>` : ''}`).join('')}</div></div>
<div class="cloth"><div class="wrap"><div class="paper" id="paper" aria-live="polite">${paper(HOME_HATS[0])}</div>${bigR()}<p class="clothsay"><b>${COMMITS.length} players</b> on the club's college list, classes of 2011 to 2027. Travel baseball, 6u through 18u, in South County, St. Louis.</p></div></div></section>

<section class="sec"><div class="wrap"><div class="head"><h2>The class of 2027</h2><p>Eight seniors have made their pick so far.</p></div>${classRow(COMMITS.filter(c => c[0] === 2027))}<p><a class="more" href="colleges.html">Every class since 2011</a></p></div></section>

<section class="sec gray pin came"><div class="wrap back"><figure class="signpic">${pic('signing-maloney-rausch', 'Justin Maloney in a purple Truman State shirt and Fischer Rausch in Southeast Missouri red, seated at a signing table with name cards')}<figcaption>Justin Maloney (Truman State) and Fischer Rausch (Southeast Missouri State), class of 2019.</figcaption></figure>
<div class="txt"><h2>He came back to teach.</h2><p>That is Justin Maloney in the purple shirt. He played for Recruits, picked Truman State, and came back. Today he is our infield specialist and he coaches 11u.</p><p><a class="btn" href="about.html">Meet the coaches</a></p></div>
<a class="pair" href="about.html#maloney">${pic('coach-maloney', 'Justin Maloney today, in a black RBC shirt')}<span>Coach Maloney</span></a></div></section>

<section class="sec"><div class="wrap"><div class="head"><h2>How old is he now?</h2><p>Tap his cap to see the teams and the coach to ask.</p></div><div class="caps">${AGES.map(a => `<a class="hat" href="teams.html?age=${a}" aria-label="${a} teams">${capAge(a)}</a>`).join('')}</div></div></section>

<section class="sec black"><div class="wrap"><div class="head"><h2>Titles from 2026</h2><p>Six teams, six pictures. Tap one.</p></div></div><div class="rail">${TITLES.filter(t => t.img).map(t => { const own = TEAMS.find(x => x.photo === t.img), inner = `${pic(t.img, titleAlt(t))}<span><b>${t.t}</b>${t.w}, ${t.d.replace(', 2026', '')}</span>`; return own ? `<a href="${teamUrl(own)}">${inner}</a>` : `<button type="button" data-shot="img/${t.img}.webp" data-cap="${esc(t.t)}, ${esc(t.w)}">${inner}</button>`; }).join('')}</div><div class="wrap"><p><a class="more" href="news.html">All of the 2026 titles</a></p></div></section>

<section class="sec gold"><div class="wrap split"><div class="txt"><h2>Our own building, all winter</h2><p>Practice Factory sits at 55 and Lindbergh, inside All American Sports Mall. One building is turf and weights. The other is hitting cages and bullpens.</p><ul class="plain"><li><a href="training.html#epd">Pitching</a> <span>from $265 a month</span></li><li><a href="training.html#strength">Strength and speed</a> <span>$175 a month</span></li><li><a href="training.html#hitting">Hitting</a> <span>weekly classes</span></li><li><a href="training.html#infield">Infield</a> <span>with Justin Maloney</span></li><li><a href="camps.html">Camps</a> <span>$100 a day last winter</span></li></ul><p><a class="btn" href="facility.html">Look around the building</a></p></div>
<figure class="pho">${pic('gym-glove-on-plate', 'A Rawlings glove resting on home plate on the turf at Practice Factory')}</figure></div></section>

<section class="sec"><div class="wrap"><div class="head"><h2>What families tell us</h2></div>${quotes('club')}</div></section>

<section class="sec gray pin ask"><div class="wrap">${capBlank()}<div><h2>This hat is still blank.</h2><p>Ask for a tryout any time of year. Send a note and a coach will set up a time.</p><p><a class="btn" href="tryouts.html">Ask for a tryout</a></p></div></div></section>`;

const START = AGES.includes(ASKED.get('age')) ? ASKED.get('age') : '12u';
P.teams = () => `<section class="signing asking"><div class="wall"><div class="wrap"><div class="say"><h1>Teams</h1><p>Tap his age. The coach to ask is right behind the table.</p></div><div class="behind" id="behind">${person(askFor(START))}</div></div></div>
<div class="board">${arrows()}<div class="hats" role="group" aria-label="Pick an age">${AGES.map(a => `<button type="button" class="hat" data-age="${a}" aria-label="${a}" aria-pressed="${a === START}">${capAge(a)}</button>`).join('')}</div></div>
<div class="cloth"><div class="wrap"><div class="paper" id="agepaper" aria-live="polite">${agePaper(START, ASKED.get('team'))}</div><p class="clothsay"><b>${TEAMS.length} teams</b> listed on the club's website, 8u to 17u. The club takes players from 6u through 18u, so ask even if you do not see his age.</p></div></div></section>
<section class="sec"><div class="wrap split"><div class="txt"><h2>What every team gets</h2>${gets()}</div><div class="txt"><h2>Already have a team?</h2><p>Bring it. You keep coaching, and the club takes the schedule, the uniforms and the paperwork.</p><p><a class="btn" href="bring-a-team.html">Bring a team</a></p></div></div></section>`;

P.team = () => {
  const t = TEAMS.find(x => x.id === TEAM_ID), title = titleOf(t), p = askFor(t.age), sib = TEAMS.filter(x => x.age === t.age && x !== t), first = p.name.split(' ')[0];
  return `<section class="teamtable"><div class="wall"><div class="wrap"><h1>${teamName(t)}</h1><button type="button" class="pinned" data-shot="img/${t.photo}.webp" data-cap="${esc(title.t)}, ${esc(title.w)}, ${title.d}">${now(pic(t.photo, titleAlt(title)))}</button><div class="capcol">${capAge(t.age)}</div></div></div><div class="edge"></div>
<div class="cloth"><div class="wrap"><div class="paper"><p class="when">${title.d}</p><h2>${title.w}</h2><p>${title.x}</p><p class="go"><a class="btn" href="tryouts.html?age=${t.age}&team=${t.id}">Ask about a spot</a><a href="news.html">All of the 2026 titles</a></p></div></div></div></section>
<section class="sec gray pin asker"><div class="wrap"><a class="pair" href="about.html#${p.id}">${pic('coach-' + p.id, p.name)}<span>${p.name}</span></a><div class="txt"><h2>Ask ${first} about ${t.age}.</h2><p>${p.line} ${first === 'Todd' ? 'Call or write him.' : 'Write him.'}</p><p>${mail(p.email)}${p.id === 'stein' ? `<br>${tel(CLUB.phone)}` : ''}</p></div></div></section>
${sib.length ? `<section class="sec"><div class="wrap"><div class="head"><h2>Other ${t.age} teams</h2></div><div class="cards">${sib.map(x => `<a class="card" href="${teamUrl(x)}">${x.photo ? pic(x.photo, titleAlt(titleOf(x))) : ''}<b>${teamName(x)}</b>${chev}</a>`).join('')}</div></div></section>` : ''}`;
};

P.colleges = () => stage('Every hat', `${COMMITS.length} players from ${YEARS.length} classes. This is the club's whole college list.`, cap('jefferson') + cap('missouri') + cap('truman'), 'caps3') +
`<section class="sec"><div class="wrap"><div class="tools"><label class="search" for="q">Find a player or a college</label><input id="q" type="search" placeholder="Try Jefferson or Princeton" autocomplete="off"><div class="years" role="group" aria-label="Class">${['All', ...YEARS].map((y, i) => `<button type="button" data-y="${y}" aria-pressed="${!i}">${y}</button>`).join('')}</div></div><p id="count" class="fine" aria-live="polite"></p><div class="rack" id="rack"></div></div></section>
<section class="sec black"><div class="wrap"><div class="head"><h2>Drafted</h2><p>Four players on the list are marked as draft picks.</p></div><div class="draft">
<figure>${pic('murphy', 'Tanner Murphy in a Braves cap with a bat in the cage')}<figcaption><b>Tanner Murphy</b>4th round, Atlanta Braves. Class of 2013.</figcaption></figure>
<figure>${pic('jersey-gordon', 'A red Cardinals jersey with Gordon and 39 on the back')}<figcaption><b>Robbie Gordon</b>36th round, St. Louis Cardinals, 2016. Class of 2011.</figcaption></figure>
<p><b>Cameron Dulle</b>St. Louis Cardinals, 2019 draft. Class of 2014, Missouri.</p><p><b>Sam Ballard</b>Padres, 2019 draft. Class of 2016, Parkland.</p></div></div></section>
<section class="sec gray pin"><div class="wrap split"><figure class="pho">${pic('locker-hojnacki', 'Bradley Braves caps on a locker shelf above the nameplate Michael Hojnacki 28, St. Louis, MO')}<figcaption>Michael Hojnacki's locker at Bradley. Class of 2017.</figcaption></figure><div class="txt"><h2>The next hat</h2><p>Cameron Berra is our recruiting coordinator, and the club stays with families through the whole process. The first step is a good email to a coach.</p><p><a class="btn" href="recruiting.html#letter">Write your first letter</a></p></div></div></section>
<dialog id="sheet"><form method="dialog"><button class="x">Close</button></form><div id="sheetin"></div></dialog>`;

P.recruiting = () => stage('Recruiting', 'Cameron Berra runs it. He is our High School Director and has coached here for 10 years.', now(pic('coach-berra', 'Cameron Berra in an RBC shirt', 'person')), 'withman') +
`<section class="sec"><div class="wrap split"><div class="txt"><h2>For our high school players</h2><ul class="ticks"><li>Showcase events and scout days</li><li>Direct connections with college coaches</li><li>Guidance for families through the recruiting process</li></ul><p>Start with a note to Cameron: ${mail('cberra@recruitsbaseball.com')}</p></div>
<div class="txt"><h2>For college coaches</h2><p>Cameron is the person to ask about any of our 15u, 16u and 17u players. The list below shows who is already taken in the class of 2027.</p><p><a class="more" href="player-sample.html">See a sample player page</a></p></div></div></section>
<section class="sec gold" id="letter"><div class="wrap"><div class="head"><h2>Write to a college coach</h2><p>Fill in the blanks. The letter writes itself, and it knows which Recruits went there before you.</p></div>
<div class="desk"><form class="fields" id="lf">${field('College', 'col', { list: 'cols', ph: 'Start typing' })}${field('Coach last name', 'coach')}${field('Your name', 'name')}${field('Class', 'year', { options: ['2027', '2028', '2029', '2030'] })}${field('Position', 'pos', { options: POS })}${field('Bats / throws', 'bt', { options: ['R/R', 'L/R', 'S/R', 'R/L', 'L/L', 'S/L'] })}${field('High school', 'hs')}${field('One real number', 'num', { ph: '84 mph fastball' })}<datalist id="cols">${HATS.filter(canWrite).map(h => `<option value="${esc(cname(h))}">`).join('')}</datalist></form>
<div class="paper letter"><div id="lhat"></div><div id="lout"></div><p class="go"><button class="btn" id="lcopy" type="button">Copy the letter</button></p><p class="fine">Nothing you type here is sent or saved. Send it from your own email.</p></div></div></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>Class of 2027</h2></div>${classRow(COMMITS.filter(c => c[0] === 2027))}<p><a class="more" href="colleges.html">Every class since 2011</a></p></div></section>`;

P.player = () => stage('One page to hand a coach', 'Every 15u, 16u and 17u player could have his own.', capR(), 'one') +
`<section class="sec black form"><div class="wrap"><article class="paper onepage"><header><img src="img/logo.webp" alt="Recruits Baseball Club" width="400" height="400"><p><b>Recruits Baseball Club</b><br>St. Louis, Missouri</p>${capR()}</header>
<div class="who2"><p class="year">2028</p><div><h2>Sample Player</h2><p class="posn">Shortstop, right handed pitcher</p><p>Bats right, throws right. Recruits 16u.</p></div></div>
<ul class="three"><li><b>84</b>mph fastball</li><li><b>6.9</b>second 60</li><li><b>89</b>mph exit speed</li></ul>
<div class="cols"><div><h3>Where to see him</h3><table class="slots"><tbody><tr><th>June 12</th><td>9:00 and 1:30, Field 2</td></tr><tr><th>June 19</th><td>11:15, Field 4</td></tr><tr><th>June 26</th><td>8:00 and 12:30, Field 1</td></tr><tr><th>July 10</th><td>10:00, Field 3</td></tr></tbody></table></div>
<div><h3>Who to call</h3><p><b>Cameron Berra</b><br>High School Director and Recruiting Coordinator<br>${mail('cberra@recruitsbaseball.com')}</p></div></div>
<p class="fine">Sample. The player, numbers and dates are made up.</p></article><p class="under"><button class="btn" type="button" id="print">Print the page</button><a class="more" href="recruiting.html#letter">Write the letter that goes with it</a></p></div></section>`;

P.tryouts = () => stage('Tryouts', 'Ask for one any time of year. Your note goes to Todd Stein and the staff.', `<div class="behind">${person(staff('stein'))}</div>`, 'withman') +
`<section class="sec black form"><div class="wrap"><form class="paper sample" data-done="A member of the staff would contact you to set up a tryout."><h2>Tell us about him</h2><div class="fields">${field('Player name', 'player', { req: 1 })}${field('Age group for 2027', 'age', { req: 1, options: ['6u', '7u', '8u', '9u', '10u', '11u', '12u', '13u', '14u', '15u', '16u', '17u', '18u'], value: ASKED.get('age') })}${field('Team you are asking about', 'team', { opt: 1, options: ['Any team', ...TEAMS.map(teamName)], value: (TEAMS.find(t => t.id === ASKED.get('team')) || { age: '', name: '' }).id ? teamName(TEAMS.find(t => t.id === ASKED.get('team'))) : '' })}${field('Position', 'pos', { options: POS })}${field('Season', 'season', { options: ['2027 spring and summer', '2027 fall'] })}${field('Throws', 'throws', { options: ['Right', 'Left'] })}${field('Bats', 'bats', { options: ['Right', 'Left', 'Switch'] })}${field('Current team', 'now', { opt: 1 })}${field('Would a parent like to coach?', 'coach', { options: ['No', 'Yes, head coach', 'Yes, assistant coach'] })}${parentFields()}</div><button class="btn" type="submit">Send it to the staff</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>
<section class="sec"><div class="wrap split"><div class="txt"><h2>How the 2026 dates ran</h2><p>All of them were at Webster Groves High School.</p><table class="slots"><tbody>${['June 30', 'July 1', 'July 2', 'July 7', 'July 9'].map(d => `<tr><th>${d}</th><td>${Object.entries(TRYOUT_SLOTS).filter(([, v]) => v[0] === d).sort((a, b) => a[1][1].localeCompare(b[1][1])).map(([a, v]) => `<span><b>${a}</b> ${v[1]}</span>`).join('')}</td></tr>`).join('')}</tbody></table><p>Questions go to Todd Stein, ${mail('tstein@recruitsbaseball.com')} or ${tel(CLUB.phone)}.</p></div><figure class="pho">${pic('play-7840', 'A Recruits fielder tags a runner diving into the base')}<figcaption>Tag play, summer 2021.</figcaption></figure></div></section>
<section class="sec gray pin"><div class="wrap split"><div class="txt"><h2>She plays softball?</h2><p>Recruits Softball Club runs its own tryouts, 8U through 18U.</p><p><a class="more" href="softball.html">Go to softball</a></p></div><div class="txt"><h2>Already offered a spot?</h2><p>Finish the paperwork for the season here.</p><p><a class="more" href="register.html">Register</a></p></div></div></section>`;

P.register = () => stage('Register', 'For players who have been offered a spot.', capR(), 'one') +
`<section class="sec black form"><div class="wrap"><form class="paper sample" data-done="The team would get this, and you would hear back about uniforms."><h2>Player</h2><div class="fields">${field('Player name', 'player', { req: 1 })}${field('Team', 'team', { req: 1, options: TEAMS.map(teamName) })}${field('Jersey number, first choice', 'num')}${field('Second choice', 'num2')}${field('Jersey size', 'jersey', { options: ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult 2XL'] })}${field('Hat size', 'hat', { options: ['Small / Medium', 'Medium / Large', 'Large / XL'] })}</div><h2>Parent or guardian</h2><div class="fields">${parentFields()}${field('Second contact', 'second', { opt: 1 })}</div><button class="btn" type="submit">Finish registration</button><p class="fine">Sample form. Nothing is sent and no payment is taken.</p></form></div></section>`;

P.training = () => stage('Training', 'Pitching, hitting, infield, catching and strength, all at Practice Factory.', now(pic('epd-gun', 'The Elite Pitching Development radar gun', 'gun')), 'one') +
`<section class="sec" id="epd"><div class="wrap"><div class="head"><h2>Elite Pitching Development</h2><p>Todd Stein's pitching program, running since 2012. He pitched in the Diamondbacks organization and scouted for the Cardinals. Open to pitchers from 8u to the pros. Everyone starts with an assessment: how he moves first, then high speed video of the delivery.</p></div>
<div class="plans">${EPD_PLANS.map(p => `<article class="${p.tag ? 'pick' : ''}">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<h3>${p.name}</h3><p class="price">$${p.price}<small> a month</small></p><p>${p.who}</p><ul class="ticks">${p.gets.map(g => `<li>${g}</li>`).join('')}</ul></article>`).join('')}</div><p class="fine">RBC discounts apply. Ask ${mail(CLUB.epd)} for your price.</p></div></section>
<section class="sec gray pin"><div class="wrap"><div class="progs">${PROGRAMS.map(p => `<article id="${p.id}">${p.lead && staff(p.lead).photo ? pic('coach-' + p.lead, staff(p.lead).name, 'face') : ''}<h2>${p.name}</h2>${p.price ? `<p class="price">$${p.price}<small> a month</small></p>` : ''}<p>${p.text}</p><ul class="dots">${p.list.map(x => `<li>${x}</li>`).join('')}</ul><p>${p.lead ? (staff(p.lead).email === p.who ? `<b>${staff(p.lead).name}</b><br>` : `With <b>${staff(p.lead).name}</b>. To sign up, write<br>`) : ''}${mail(p.who)}</p></article>`).join('')}</div></div></section>
<section class="sec black form"><div class="wrap"><form class="paper sample" id="month" data-done="The staff would write back with openings and your price."><h2>Put a month together</h2><p>Tap what he needs and see the total.</p><div class="picks"><fieldset><legend>Pitching</legend>${EPD_PLANS.map(p => `<label><input type="radio" name="epd" value="${p.price}"><span>${p.name}<b>$${p.price}</b></span></label>`).join('')}<label><input type="radio" name="epd" value="0" checked><span>No pitching</span></label></fieldset><fieldset><legend>Everything else</legend><label><input type="checkbox" name="x" value="175"><span>Strength and speed<b>$175</b></span></label>${['Hitting', 'Infield', 'Catching'].map(x => `<label><input type="checkbox" name="x" value="0" data-ask="${x}"><span>${x}<b>ask</b></span></label>`).join('')}</fieldset></div><p class="total" id="total" aria-live="polite"></p><div class="fields">${field('Player name', 'player', { req: 1 })}${field('Age', 'age', { options: ['8u', '9u', '10u', '11u', '12u', '13u', '14u', '15u', '16u', '17u', '18u', 'College', 'Pro'] })}${parentFields()}</div><button class="btn" type="submit">Ask for a spot</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>From EPD families</h2></div>${quotes('epd')}</div></section>`;

P.camps = () => stage('Camps', 'One day at Practice Factory, nine to one, food included.', capR(), 'one') +
`<section class="sec"><div class="wrap split"><figure class="pho tall">${now(pic('gym-camp-stretch', 'Young players kneeling in a circle on the turf at Practice Factory with an R banner and a flag on the wall'))}<figcaption>Loosening up at Practice Factory.</figcaption></figure><div class="txt"><h2>How a camp day goes</h2><p>Hitting, fielding, throwing and baserunning in stations that keep moving. A break for food. Then a live game to finish.</p><h2>Last winter</h2><ul class="camps">${CAMPS.map(c => `<li><b>${c.name}</b><span>${c.date}, ${c.time}</span><span>$${c.price}. ${c.extra}.</span></li>`).join('')}</ul></div></div></section>
<section class="sec black form"><div class="wrap"><form class="paper sample" id="campf" data-done="You would get an email with what to bring."><h2>Save a spot</h2><p class="fine">Sample dates for this winter. The $100 price is last winter's.</p><div class="picks one"><fieldset><legend>Pick one or both</legend>${[["New Year's Camp", 'Saturday, January 2'], ['Winter Skills Camp', 'Monday, January 18']].map(c => `<label><input type="checkbox" name="camp" value="100"><span>${c[0]}<b>$100</b><em>${c[1]} (sample date)</em></span></label>`).join('')}</fieldset></div><p class="total" id="ctotal" aria-live="polite"></p><div class="fields">${field('Player name', 'player', { req: 1 })}${field('Age', 'age', { req: 1, options: ['6u', '7u', '8u', '9u', '10u', '11u', '12u', '13u', '14u'] })}${field('Food allergies', 'food', { opt: 1 })}${parentFields()}</div><button class="btn" type="submit">Save the spot</button><p class="fine">Sample form. Nothing is sent and no payment is taken.</p></form></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>What parents said after camp</h2></div>${quotes('camp')}</div></section>`;

const shots = l => `<div class="shots">${l.map(([a, b]) => `<button type="button" data-shot="img/${a}.webp" data-cap="${b}">${pic(a, b)}</button>`).join('')}</div>`;
P.facility = () => stage('Practice Factory', 'Home of Recruits Baseball. Two buildings at 55 and Lindbergh.', '', 'low') + `<section class="photohead">${now(pic('gym-turf', 'The turf at Practice Factory with the R banner, an American flag and black walls'))}</section>
<section class="sec"><div class="wrap"><div class="head"><h2>Building one: turf and weights</h2></div>${shots([['gym-turf-wide', 'Turf, wall to wall'], ['gym-weights', 'Dumbbells along the net'], ['gym-weight-room', 'Racks and benches'], ['gym-turf-flag', 'Room to throw']])}</div></section>
<section class="sec gray pin"><div class="wrap"><div class="head"><h2>Building two: cages and bullpen</h2></div>${shots([['gym-cages-long', 'Cages, end to end'], ['gym-cages', 'Nets and screens']])}</div></section>
<section class="sec"><div class="wrap split"><div class="txt"><h2>Bring your team in this winter</h2><p>Team sessions run an hour and a half and build toward the start of the season. Our coaches work directly with yours.</p><ul class="ticks"><li>Hitting</li><li>A structured pitching progression</li><li>Fielding and team defense</li><li>Catching</li><li>Strength and conditioning</li></ul><p>For open times and prices, write ${mail(CLUB.email)}</p></div>
<div class="txt"><h2>Find it</h2><p><b>${CLUB.street}</b><br>${CLUB.city}<br>${CLUB.inside}</p><p><a class="btn" href="${CLUB.map}">Open in Maps</a></p></div></div></section>`;

P.bring = () => stage('Bring a team', 'You keep coaching. We take the paperwork.', capR() + capR() + capR(), 'caps3') +
`<section class="sec"><div class="wrap split"><div class="txt"><h2>What comes off your plate</h2><ul class="ticks"><li>Scheduling, uniforms and administrative work</li><li>Training resources, drills and practice plans</li><li>Going it alone. You join a group of coaches who think like you do</li></ul><h2>What your players get</h2><ul class="ticks"><li>Instructors with college and pro experience</li><li>Our own indoor building</li><li>A training plan for every player</li><li>Tournaments chosen for development and exposure</li><li>Showcase events and scout days</li></ul></div><figure class="pho">${pic('champs-12u-american', '12u American holding a GMB Champions banner')}<figcaption>12U American, October 2026.</figcaption></figure></div></section>
<section class="sec black form"><div class="wrap"><form class="paper sample" data-done="One of the directors would call to set up a meeting."><h2>Set up a meeting</h2><div class="fields">${field('Your name', 'coach', { req: 1, auto: 'name' })}${field('Email', 'email', { req: 1, type: 'email', auto: 'email' })}${field('Phone', 'phone', { type: 'tel', auto: 'tel' })}${field('Team name', 'team')}${field('Age group', 'age', { options: ['6u', '7u', '8u', '9u', '10u', '11u', '12u', '13u', '14u', '15u', '16u', '17u', '18u'] })}${field('How many players?', 'n', { type: 'number' })}${field('What does your team need most?', 'need', { area: 3, opt: 1 })}</div><button class="btn" type="submit">Ask for a meeting</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>From coaches who train here</h2></div>${quotes('team')}</div></section>`;

P.softball = () => stage('Softball', 'Recruits Softball Club, 8U through 18U.', `<img class="round" src="img/logo-softball.webp" alt="Recruits Softball Club logo" width="430" height="430">`, 'one') +
`<section class="sec"><div class="wrap split"><div class="txt"><h2>Tryouts all year</h2><p>Come to a club tryout date or ask for a private one. ${SOFTBALL.who} is the ${SOFTBALL.role}.</p><p>${mail(SOFTBALL.email)}</p></div><div class="txt"><h2>Last summer's date</h2><p>July 19, ${SOFTBALL.where}.</p><table class="slots"><tbody>${SOFTBALL.slots.map(s => `<tr><th>${s[0].toUpperCase()}</th><td><span>${s[2]}</span></td></tr>`).join('')}</tbody></table></div></div></section>
<section class="sec black form"><div class="wrap"><form class="paper sample" data-done="The softball staff would write back to set a time."><h2>Ask for a tryout</h2><div class="fields">${field('Player name', 'player', { req: 1 })}${field('Age group for 2027', 'age', { req: 1, options: ['8U', '10U', '12U', '14U', '16U', '18U'] })}${field('Tryout type', 'type', { options: ['Club tryout date', 'Private tryout'] })}${field('Season', 'season', { options: ['Summer', 'Fall', 'Summer and fall'] })}${field('Position', 'pos', { options: POS })}${field('Throws', 'throws', { options: ['Right', 'Left'] })}${field('Bats', 'bats', { options: ['Right', 'Left', 'Switch'] })}${parentFields()}</div><button class="btn" type="submit">Send it</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>`;

/* left edge and width of each coach in his 840 wide picture, so the row has the same gap between everybody */
const BODY = { stein: [106, 670], berra: [94, 700], herschelman: [98, 647], mischel: [127, 632], bickham: [120, 637], maloney: [167, 589] };
P.about = () => `<section class="staffstage"><div class="wrap"><h1>The coaches</h1><p>Tap a coach to read about him.</p></div><div class="row7">${STAFF.filter(s => s.photo).map(s => `<a href="#${s.id}" style="--x:${BODY[s.id][0]};--w:${BODY[s.id][1]}">${now(pic('coach-' + s.id, s.name))}<span>${s.name}</span></a>`).join('')}</div><div class="edge"></div></section>
<section class="sec"><div class="wrap"><div class="staff">${STAFF.map(s => `<article id="${s.id}"><h2>${s.name}</h2><p class="role">${s.role}</p><ul class="dots">${s.bio.map(b => `<li>${b}</li>`).join('')}</ul>${s.email ? `<p>${mail(s.email)}</p>` : ''}</article>`).join('')}</div></div></section>
<section class="sec gold"><div class="wrap split"><div class="txt"><h2>Since our first team in 2009</h2><p>Players come to us from across the bi-state area and beyond, 6u through 18u, and ${COMMITS.length} of them are on the college list so far.</p><p>We want kids to know the game, work at it, and carry that into the rest of their lives. We think good baseball should be open to every family, and we try to give back to the community that supports us.</p><p><a class="more" href="colleges.html">See the college list</a></p></div><figure class="pho sq">${pic('old-cornfield', 'A Recruits team standing shoulder deep in a cornfield')}<figcaption>Out of the corn, 2013.</figcaption></figure></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>Board of advisors</h2></div><dl class="adv">${ADVISORS.map(a => `<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl><div class="head"><h2>Partners</h2></div><p class="partners">${PARTNERS.join(', ')}.</p><p>We are always looking for good coaches. Write to Todd Stein, ${mail('tstein@recruitsbaseball.com')}, or call ${tel(CLUB.phone)}.</p></div></section>`;

P.news = () => stage('2026 titles', 'Seven that the club posted this year, newest first.', capR(), 'one') +
`<section class="sec"><div class="wrap"><div class="titles">${TITLES.map(t => `<article class="${t.img ? '' : 'nopic'}">${t.img ? `<button type="button" data-shot="img/${t.img}.webp" data-cap="${esc(t.t)}, ${esc(t.w)}">${pic(t.img, `${t.t}, ${t.w}`)}</button>` : ''}<div><p class="when">${t.d}</p><h2>${t.t}</h2><p><b>${t.w}</b></p><p>${t.x}</p></div></article>`).join('')}</div><p class="fine">From the club's Facebook posts. These are highlights, not every result.</p></div></section>`;

P.photos = () => stage('Photos', 'Tap one to see it full size.', '', 'low') + `<section class="sec"><div class="wrap"><div class="gallery">${PHOTOS.map(p => `<button type="button" data-shot="img/${p[0]}.webp" data-cap="${esc(p[1])}">${now(pic(p[0], p[1]))}<span>${esc(p[1])}</span></button>`).join('')}</div></div></section>`;

P.contact = () => stage('Contact', 'Write to the person you need.', capR(), 'one') +
`<section class="sec"><div class="wrap split"><div class="txt"><dl class="who">${[['General questions', 'Club office', CLUB.email], ['Tryouts and coaching jobs', 'Todd Stein', 'tstein@recruitsbaseball.com', CLUB.phone], ['High school teams, recruiting, hitting lessons', 'Cameron Berra', 'cberra@recruitsbaseball.com'], ['Pitching', 'EPD staff', CLUB.epd], ['Infield', 'Justin Maloney', 'jmaloney@recruitsbaseball.com'], ['Softball', 'Jamesell Kee', SOFTBALL.email]].map(c => `<div><dt>${c[0]}</dt><dd>${c[1]}<br>${mail(c[2])}${c[3] ? `<br>${tel(c[3])}` : ''}</dd></div>`).join('')}</dl></div>
<div class="txt"><figure class="pho">${pic('gym-turf-flag', 'The turf at Practice Factory')}</figure><h2>Practice Factory</h2><p>${CLUB.street}<br>${CLUB.city}<br>${CLUB.inside}</p><p><a class="btn" href="${CLUB.map}">Open in Maps</a></p></div></div></section>
<section class="sec black form"><div class="wrap"><form class="paper sample"><h2>Send a note</h2><div class="fields">${field('Your name', 'who', { req: 1, auto: 'name' })}${field('Email', 'email', { req: 1, type: 'email', auto: 'email' })}${field('What is it about?', 'topic', { options: ['Tryouts', 'Training', 'Camps', 'Bring a team', 'Recruiting', 'Something else'] })}${field('Message', 'msg', { area: 4, req: 1 })}</div><button class="btn" type="submit">Send</button><p class="fine">Sample form. Nothing is sent.</p></form></div></section>`;

/* ---------- put it on the page ---------- */
$('#app').innerHTML = DEFS + header + `<main id="main">${P[PAGE]()}</main>` + footer + `<dialog id="shot"><form method="dialog"><button class="x">Close</button></form><img alt=""><p></p></dialog>`;

/* ---------- behavior ---------- */
const btn = $('.menu'), drawer = $('#drawer');
const setMenu = o => { drawer.hidden = !o; btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('open', o); };
btn.onclick = () => setMenu(drawer.hidden);
drawer.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); btn.focus(); } });
wireForms();

/* the table: slide it, tap a hat */
const hats = $('.hats');
if (hats) {
  const pick = b => { $$('.hat', hats).forEach(h => h.setAttribute('aria-pressed', h === b)); hats.scrollTo({ left: b.offsetLeft - (hats.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); };
  hats.addEventListener('click', e => {
    const b = e.target.closest('.hat'); if (!b) return; pick(b);
    if (b.dataset.age) { $('#agepaper').innerHTML = agePaper(b.dataset.age); $('#behind').innerHTML = person(askFor(b.dataset.age)); history.replaceState(null, '', `?age=${b.dataset.age}`); } else $('#paper').innerHTML = paper(b.dataset.c);
  });
  const on = $('[aria-pressed=true]', hats); if (on.dataset.age) hats.scrollLeft = on.offsetLeft - (hats.clientWidth - on.offsetWidth) / 2;
  const ends = () => { $('.prev').disabled = hats.scrollLeft < 4; $('.next').disabled = hats.scrollLeft > hats.scrollWidth - hats.clientWidth - 4; };
  $('.prev').onclick = () => hats.scrollBy({ left: -hats.clientWidth * .7, behavior: 'smooth' });
  $('.next').onclick = () => hats.scrollBy({ left: hats.clientWidth * .7, behavior: 'smooth' });
  hats.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
}
if ($('#print')) $('#print').onclick = () => print();

/* every hat */
const rack = $('#rack');
if (rack) {
  const st = { y: 'All', q: '' }, sheet = $('#sheet');
  const draw = () => {
    const q = st.q.toLowerCase().trim();
    const hit = c => (st.y === 'All' || String(c[0]) === st.y) && (!q || c[1].toLowerCase().includes(q) || c[2].some(i => cname(i).toLowerCase().includes(q) || COLLEGES[i][1].toLowerCase() === q));
    const m = COMMITS.filter(hit);
    if (st.y === 'All' && !q) {
      rack.className = 'rack'; rack.innerHTML = HATS.map(id => `<button type="button" class="hat" data-c="${id}">${cap(id)}<span>${esc(cname(id))}</span><i>${at(id).length}</i></button>`).join('');
      $('#count').textContent = 'The number is how many Recruits chose it. Tap a hat for names.';
    } else {
      rack.className = 'rack rows'; rack.innerHTML = m.map(c => `<button type="button" class="row" data-c="${c[2][0]}">${cap(c[2][0])}<b>${esc(c[1])}</b><span>${c[2].map(i => esc(cname(i))).join(', then ')}${c[3] ? `<em>${esc(c[3])}</em>` : ''}</span><i>${c[0]}</i></button>`).join('');
      $('#count').textContent = m.length ? plural(m.length, 'player') + (st.y === 'All' ? '' : ` in the class of ${st.y}`) : 'Nobody by that name yet. Try a last name or a college.';
    }
  };
  const open = id => { if (!COLLEGES[id]) return; const l = at(id); $('#sheetin').innerHTML = `<div class="paper">${cap(id)}<h2>${esc(cname(id))}</h2><p>${plural(l.length, 'player')} from this club</p>${names(l)}${canWrite(id) ? `<p class="go">${writeLink(id)}</p>` : ''}</div>`; sheet.showModal(); };
  $('.years').onclick = e => { const b = e.target.closest('button'); if (!b) return; st.y = b.dataset.y; $$('.years button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#q').oninput = e => { st.q = e.target.value; draw(); };
  rack.onclick = e => { const b = e.target.closest('[data-c]'); if (b) open(b.dataset.c); };
  sheet.onclick = e => { if (e.target === sheet) sheet.close(); };
  draw(); if (location.hash.length > 1) open(location.hash.slice(1));
}

/* letter writer */
const lf = $('#lf');
if (lf) {
  const v = n => lf.elements[n].value.trim(), idOf = t => HATS.filter(canWrite).find(h => cname(h).toLowerCase() === t.toLowerCase());
  const pre = ASKED.get('to'); if (pre && COLLEGES[pre] && canWrite(pre)) lf.elements.col.value = cname(pre);
  let text = '';
  const draw = () => {
    const id = idOf(v('col')), col = v('col'), b = (x, d) => x || d;
    const all = id ? at(id) : [], went = all.filter(c => c[0] < 2027), next = all.filter(c => c[0] >= 2027), nm = l => l.map(c => `${c[1]} (${c[0]})`);
    const say = l => { const s = nm(l.slice(0, 2)), more = l.length - s.length; return more ? `${s.join(', ')} and ${more} more` : s.join(' and '); };
    const know = [went.length ? `${say(went)} went from Recruits to ${the(col)}.` : '', next.length ? `${say(next)} ${next.length > 1 ? 'are' : 'is'} headed to ${the(col)}${went.length ? ' too' : ''}.` : ''].filter(Boolean).join(' ');
    const lines = [`Coach ${b(v('coach'), '[last name]')},`,
      `My name is ${b(v('name'), '[your name]')}. I am a ${b(v('year'), '[class]')} ${b(v('pos'), '[position]').toLowerCase()}${v('bt') ? ` (${v('bt')})` : ''}${v('hs') ? ` at ${v('hs')}` : ''}, and I play travel ball for Recruits Baseball Club in St. Louis.`,
      know ? `You may know our club. ${know}` : `I would like to learn more about baseball at ${b(the(col), '[college]')}.`,
      `${v('num') ? `My latest number: ${v('num')}. ` : ''}I will send you my summer schedule as soon as it is set. My club contact is Cameron Berra, cberra@recruitsbaseball.com.`,
      `Do you have a camp or a visit day coming up that I could attend?`, `Thank you,`, b(v('name'), '[your name]')];
    text = lines.join('\n\n'); $('#lhat').innerHTML = id ? cap(id) : capBlank(); $('#lout').innerHTML = lines.map(l => `<p>${esc(l).replace(/\[[^\]]+\]/g, m => `<mark>${m.slice(1, -1)}</mark>`)}</p>`).join('');
  };
  lf.oninput = draw; lf.onsubmit = e => e.preventDefault(); draw();
  $('#lcopy').onclick = async e => { const t = e.target; let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; } t.textContent = ok ? 'Copied' : 'Press and hold the letter to copy'; setTimeout(() => { t.textContent = 'Copy the letter'; }, 2400); };
}

/* running totals */
const mf = $('#month');
if (mf) { const d = () => { const x = $$('[name=x]:checked', mf), t = +(mf.elements.epd.value || 0) + x.reduce((a, b) => a + +b.value, 0), ask = x.filter(b => b.dataset.ask).map(b => b.dataset.ask.toLowerCase()); $('#total').innerHTML = `<b>$${t}</b> a month${ask.length ? `, plus ${ask.join(' and ')} (the staff will price it)` : ''}`; }; mf.onchange = d; d(); }
const cf = $('#campf');
if (cf) { const d = () => { const n = $$('[name=camp]:checked', cf).length; $('#ctotal').innerHTML = n ? `<b>$${n * 100}</b> for ${plural(n, 'camp')}` : 'Pick a camp to see the total'; }; cf.onchange = d; d(); }

/* photo viewer */
const shot = $('#shot');
document.addEventListener('click', e => { const b = e.target.closest('[data-shot]'); if (!b) return; const im = $('img', shot), src = $('img', b); im.src = b.dataset.shot; im.alt = src.alt; $('p', shot).textContent = b.dataset.cap || src.alt; shot.showModal(); });
shot.onclick = e => { if (e.target === shot || e.target.tagName === 'IMG') shot.close(); };
/* land on the right section once content exists */
if (location.hash && !rack) { const t = document.getElementById(location.hash.slice(1)); if (t) { const go = () => t.scrollIntoView({ behavior: 'instant' }); go(); addEventListener('load', go, { once: true }); } }

/* Rip City USA Softball sample: renders every page from js/data.js. Nothing is sent or stored anywhere. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const team = id => RC.teams.find(t => t.id === id), teamUrl = t => `team-${t.id}.html`;
const DIV = { 1: 'Division I', 2: 'Division II', 3: 'Division III' };
const TEL = 'tel:9782907499', MAIL = `mailto:${RC.contact.email}`;
const STAR = '<svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0-9.6 2.3-3.1 9.1-3 3.7 1.2 5.6 7.8 0 3.9-5.6 7.8-3.7 1.2-9.1-3-2.3-3.1Z"/></svg>';
const pic = (f, w, h, alt, extra = 'loading="lazy"') => `<img src="img/${f}" width="${w}" height="${h}" alt="${esc(alt)}" ${extra}>`;
const btn = (href, label, cls = '') => `<a class="btn ${cls}" href="${href}"><span>${label}</span></a>`;
const NAV = [['teams', 'Teams'], ['results', 'Fall results'], ['college', 'Commitments'], ['recruiting', 'For college coaches'], ['clinics', 'Clinics'], ['tryouts', 'Tryouts'], ['training', 'How we train'], ['facility', 'The Sports Factory'], ['coaches', 'Coaches'], ['news', 'News'], ['photos', 'Photos'], ['contact', 'Contact']];

/* ---------- pieces ---------- */
const FLAG_ROWS = [7, 6, 7, 6, 7, 6]; /* 39 stars, staggered like the flag */
const starRows = one => { let i = 0; return FLAG_ROWS.map(n => `<div class="srow">${Array.from({ length: n }, () => one(RC.college[i], i++)).join('')}</div>`).join(''); };
const stars = () => `<div class="stars" role="group" aria-label="The 39 college commitments">${starRows((c, i) => `<button type="button" data-star="${i}" aria-label="${esc(c.name)}, ${esc(c.college)}">${STAR}</button>`)}</div>`;
const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15.5 4 8 12l7.5 8' : 'M8.5 4 16 12l-7.5 8'}"/></svg>`;
const stepper = what => `<div class="step">${[-1, 1].map(d => `<button type="button" data-step="${d}" aria-label="${d < 0 ? 'Previous' : 'Next'} ${what}">${ARROW(d)}</button>`).join('')}</div>`;
const goldOf = c => RC.gold.find(g => g.name === c.name);
const reader = () => `<div class="under"><div class="readout" aria-live="polite"></div>${stepper('player')}</div>`;
const readout = c => `<strong>${esc(c.name)}</strong><em${c.college.length > 26 ? ' class="long"' : ''}>${esc(c.college)}</em><span>${DIV[c.div]}, class of ${c.cls}${goldOf(c) ? ` <a href="player-${goldOf(c).id}.html">Her page</a>` : ''}</span>`;
function wireStars(root) {
  const out = $('.readout', root), all = $$('[data-star]', root), box = $('.stars', root); let at = all[0];
  const pick = b => { at = b; all.forEach(x => x.classList.toggle('on', x === b)); out.innerHTML = readout(RC.college[+b.dataset.star]); };
  const from = e => e.target.closest('[data-star]');
  box.addEventListener('click', e => { const b = from(e); if (b) pick(b); });
  box.addEventListener('pointerover', e => { const b = from(e); if (b && b !== at && e.pointerType === 'mouse') pick(b); });
  box.addEventListener('focusin', e => { const b = from(e); if (b) pick(b); });
  $('.step', root).addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const l = all.filter(x => !x.classList.contains('dim')); pick(l[(l.indexOf(at) + +b.dataset.step + l.length) % l.length]); });
  pick(all[0]);
  return pick;
}
const finish = r => r.won ? (r.up ? `${r.up} champions` : 'Champions') : 'Finalists';
const recRows = t => [...RC.results.filter(r => r.team === t.id).map(r => [r.rec, r.event, finish(r)]), ...(t.recs || [])];
const recList = t => `<ul class="recs">${recRows(t).map(([a, b, c]) => `<li><b>${a}</b><span>${esc(b)}<small>${esc(c)}</small></span></li>`).join('')}</ul>`;
const stripeCls = i => `stripe ${i % 2 ? 'white' : 'red'} v${(i >> 1) % 4 + 1}`;
/* A team with no photo posted gets its own star field: one star per player, with her number in it. */
function nums(t, names) {
  let i = 0; const four = t.roster.length === 12;
  const one = () => { const [no, name] = t.roster[i++]; return `<span>${STAR}<b>${no}</b>${names ? `<small>${esc(name)}</small>` : ''}</span>`; };
  return `<div class="nums${four ? ' brick' : ''}"${names ? '' : ' aria-hidden="true"'}>${(four ? [4, 4, 4] : [4, 3, 4]).map(n => `<div>${Array.from({ length: n }, one).join('')}</div>`).join('')}</div>`;
}
const tile = g => g.img ? `<span class="ph">${pic(`gold/${g.id}.webp`, 500, 500, g.name)}<b>${g.no}</b></span>` : `<span class="ph com"><em>${STAR}Committed</em><i>${esc(g.short || g.college)}</i><b>${g.no}</b></span>`;
const mosaic = () => `<div class="mosaic">${RC.gold.map(g => `<button type="button" data-face="${g.id}" aria-label="${esc(g.name)}, number ${g.no}">${tile(g)}</button>`).join('')}<a href="recruiting.html"><em>For college coaches</em></a></div>`;
const panel = t => t.photo ? `<figure class="torn">${pic(t.photo[0], t.photo[1], t.photo[2], t.photo[3])}</figure>` : t.gold ? mosaic() : `<div class="torn">${nums(t, true)}</div>`;
function stripe(t, i) {
  return `<div class="${stripeCls(i)}"><button type="button" aria-expanded="false" aria-controls="open-${t.id}"><b>${t.age}</b><span><strong>${esc(t.name)}</strong><small>Coach ${esc(t.head)}</small></span><i class="plus" aria-hidden="true"></i></button>
  <div class="open" id="open-${t.id}"><div class="in">${panel(t)}<div class="body">${t.photo ? `<p class="cap">${esc(t.photo[3])}</p>` : ''}${recRows(t).length ? recList(t) : ''}${(t.also || []).map(a => `<p>${esc(a)}</p>`).join('')}${btn(teamUrl(t), `${esc(t.full)} team page`)}</div></div></div></div>`;
}
const wireStripes = root => root.addEventListener('click', e => {
  const b = e.target.closest('.stripe > button'); if (!b) return;
  const open = b.getAttribute('aria-expanded') === 'true';
  $$('.stripe > button[aria-expanded=true]').forEach(x => x.setAttribute('aria-expanded', 'false'));
  b.setAttribute('aria-expanded', String(!open));
  if (b.getBoundingClientRect().top < 0) b.scrollIntoView();
});
const head = (title, sub = '', extra = '', side = '', cls = '') => `<header class="top ${cls}${side ? ' split' : ''}"><div class="wrap"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div>${side}</div></header>`;
const sheet = (cls, html, id = '') => `<section class="sheet ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">${html}</div></section>`;
const games = r => r.games ? `<details><summary>Game scores</summary><ol class="games">${r.games.map(g => `<li class="${g[0]}"><b>${g[1]}-${g[2]}</b><span>${esc(g[3])}</span></li>`).join('')}</ol></details>` : '';
const shot = (f, w, h, alt, cap, now) => `<button type="button" class="shot" data-full="img/${f}" data-cap="${esc(cap)}">${pic(f, w, h, alt, now ? '' : undefined)}</button>`;
const resultCard = (r, withTeam = true) => {
  const t = team(r.team), who = [withTeam ? `<a href="${teamUrl(t)}">${esc(t.full)}</a>` : '', r.date || ''].filter(Boolean).join(', ');
  return `<article class="result" id="r-${r.id}" data-team="${t.id}">${shot(r.img, r.w, r.h, `${t.full}, ${r.event}`, `${t.full}, ${r.event}, ${r.rec}`)}<p class="flagline"><b>${r.rec}</b><span>${finish(r)}</span></p><h3>${esc(r.event)}</h3>${who ? `<p class="who">${who}</p>` : ''}${r.note ? `<p>${esc(r.note)}</p>` : ''}${games(r)}</article>`;
};
const face = g => `<button type="button" class="face" data-face="${g.id}">${tile(g)}<strong>${esc(g.name)}</strong></button>`;
const field = (label, name, type = 'text', extra = '') => `<label class="fld"><span>${label}</span><input type="${type}" name="${name}" ${extra}></label>`;
const select = (label, name, opts) => `<label class="fld"><span>${label}</span><select name="${name}">${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const area = (label, name) => `<label class="fld wide"><span>${label}</span><textarea name="${name}" rows="4"></textarea></label>`;
const form = (id, fields, label, done) => `<form class="form" id="${id}" data-done="${esc(done)}" novalidate>${fields}<button class="btn" type="submit"><span>${label}</span></button><p class="tiny">This is a sample site. The form sends nothing.</p></form>`;
const rosterRows = list => {
  const cut = 2 * Math.round(list.length / 4);
  return `<div class="roster">${[list.slice(0, cut), list.slice(cut)].map(col => `<ul>${col.map(([n, name], i) => `<li class="v${i % 4 + 1}"><b>${n}</b><span>${esc(name)}</span></li>`).join('')}</ul>`).join('')}</div>`;
};
const chips = (cls, label, items) => `<div class="chips ${cls}" role="group" aria-label="${label}">${items.map(([k, v, text, on]) => `<button type="button" data-${k}="${v}" aria-pressed="${!!on}">${text}</button>`).join('')}</div>`;
const ageChips = () => chips('', 'Player age', [6, 7, 8, 9, 10, 11, 12, 13].map(a => ['age', a, a]));
const fits = (c, a) => a >= c.lo && a <= c.hi;
const dayName = { Sat: 'Saturdays', Tue: 'Tuesdays' };
const clinicDays = Object.entries(RC.clinicDates).flatMap(([d, l]) => l.map(x => ({ d, x, end: new Date(`${x}, 2027 23:59`) }))).sort((a, b) => a.end - b.end);
const nextClinic = clinicDays.find(c => c.end >= new Date());
const clinicLine = () => !nextClinic ? '' : `<a class="when" href="clinics.html">${STAR}<span><strong>${nextClinic === clinicDays[0] ? 'January clinics start' : 'Next January clinic is'} ${nextClinic.x}</strong><small>Ages 6 to 13, Saturdays and Tuesdays</small></span></a>`;
const isOlder = (c, a) => c.older && a >= c.older;
const newsItem = n => `<article class="${n.img ? 'pic' : ''}">${n.img ? `<figure>${pic(...n.img)}</figure>` : ''}<div><time>${n.date}</time><h3>${esc(n.title)}</h3><p>${esc(n.text)}${n.link ? ` <a href="${n.link[0]}">${esc(n.link[1])}</a>` : ''}</p></div></article>`;
const facts = rows => `<ul class="facts">${rows.map(([a, b]) => `<li><span>${a}</span><strong>${b}</strong></li>`).join('')}</ul>`;
const pair = (a, b, cls) => `<nav class="pn sheet white" aria-label="${cls}"><div class="wrap"><a href="${a[0]}"><small>Previous</small>${esc(a[1])}</a><a href="${b[0]}"><small>Next</small>${esc(b[1])}</a></div></nav>`;
function hours() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })), m = now.getMonth(), wk = [0, 6].includes(now.getDay()), summer = m >= 5 && m <= 7;
  const row = (on, a, b) => `<li class="${on ? 'on' : ''}"><span>${on ? STAR : ''}${a}</span><strong>${b}</strong></li>`;
  return `<ul class="facts hrs">${row(!summer && !wk, 'September to May, Monday to Friday', '2 to 9 PM')}${row(!summer && wk, 'September to May, Saturday and Sunday', '9 AM to 9 PM')}${row(summer && !wk, 'June to August, Monday to Friday', '10 AM to 6 PM')}${row(summer && wk, 'June to August, Saturday and Sunday', 'Closed, except rainy days')}</ul><p class="tiny">Regular hours. The star marks today. Call ahead around holidays.</p>`;
}

/* ---------- pages ---------- */
const P = {};
P.home = () => `
<section class="flag">
  <div class="union"><h1><img src="img/wordmark.svg" width="1008" height="145" alt="Rip City USA Softball"></h1>
    <p class="say"><a href="college.html">39 players</a> from our head coaches' teams have committed to play in college. Tap a star.</p>
    ${stars()}
    ${reader()}</div>
  <div class="stripes sa">${RC.teams.slice(0, 4).map(stripe).join('')}</div>
  <figure class="rip"><img src="img/hero-1784.webp" srcset="img/hero-900.webp 900w, img/hero-1784.webp 1784w" sizes="100vw" width="1784" height="1057" alt="Ten players on the 14U team, arm in arm in stars and stripes Rip City jerseys" fetchpriority="high"><i class="rt" aria-hidden="true"></i></figure>
  <div class="ripfoot"><p><a href="team-14u-penniman.html">14U Penniman</a> won a 16U tournament in October</p>${clinicLine()}</div>
  <div class="stripes sb">${RC.teams.slice(4).map((t, i) => stripe(t, i + 4)).join('')}</div>
</section>
${sheet('navy', `<div class="two"><div><h2>January clinics</h2><p>Hitting and catching on four Saturdays, throwing and fielding on four Tuesdays, all at The Sports Factory. How old is she?</p>${ageChips()}</div><div><div class="fit" aria-live="polite"></div>${btn('clinics.html', 'Sign up for January', 'onnavy')}</div></div>`, 'clinics')}
${sheet('cloth ups', `<h2>Three teams won in an older division this fall</h2><div class="stairs">${['columbus', 'halloween', 'pumpkins'].map(id => { const r = RC.results.find(x => x.id === id), t = team(r.team); return `<article>${shot(r.img, r.w, r.h, `${t.full}, ${r.event}`, `${t.full}, ${r.event}, ${r.rec}`)}<h3>${t.age} won a ${r.up} tournament</h3><p>${esc(r.event)}, ${r.rec}. <a href="${teamUrl(t)}">${esc(t.full)}</a></p></article>`; }).join('')}</div>
<div class="after"><p class="big">The whole program went 106 and 50 this fall.</p>${btn('results.html', 'All thirteen trophy photos')}</div>`)}
${sheet('white', `<h2>College coaches, meet Gold National</h2><p>Eleven players. A star means she has committed. Tap a player to see her up close.</p><div class="faces">${RC.gold.map(face).join('')}<a class="face more" href="recruiting.html"><span class="ph"><em>Ask about a player</em></span></a></div>`)}
<section class="build"><figure>${pic('turf-wall.webp', 640, 480, 'The indoor turf at The Sports Factory, with a wall that reads Where Athletes Are Made')}</figure><div class="wrap"><h2>Home is The Sports Factory</h2><p>15,000 square feet in Salisbury: eleven 70 foot cages that open onto a 70 by 150 foot turf field, and a new outdoor field built in the fall of 2025. Players get unlimited use of the open space.</p>${btn('facility.html', 'See inside')}</div></section>
${sheet('red', `<blockquote>At Rip City USA, we are NOT a profit-first organization. We carry less players on our rosters to ensure performance-based playing time.</blockquote><p><a href="training.html">See how a season works</a></p>`)}
${sheet('white', `<h2>Lately</h2><div class="news">${RC.news.slice(0, 4).map(newsItem).join('')}</div>${btn('news.html', 'All the news')}`)}`;

P.teams = () => head('Eight teams, 8U to Gold National', 'Tap a stripe to rip it open.') + `<div class="stripes solo">${RC.teams.map(stripe).join('')}</div>`
  + sheet('cloth', `<h2>Where would she play?</h2><p>Tryouts are by age group, one group a night. Tell us hers and we will write when the next dates are set.</p>${btn('tryouts.html', 'Tryouts')}`);

P.team = id => {
  const t = team(id), k = RC.teams.indexOf(t), prev = RC.teams[(k + 7) % 8], next = RC.teams[(k + 1) % 8], rs = RC.results.filter(r => r.team === id), n = RC.nights[t.night];
  const coach = `Head coach ${esc(t.head)}${t.staff.length ? `, with ${t.staff.map(esc).join(' and ')}` : ''}.`, also = (t.also || []).map(a => `<p class="also">${esc(a)}</p>`).join('');
  const fall = rs.length ? `<div class="results">${rs.map(r => resultCard(r, false)).join('')}</div>` : t.recs ? recList(t) : '';
  return (t.gold ? head(esc(t.full), coach, also) : `<section class="teamtop${t.photo ? '' : ' drawn'}"><div class="union"><div class="wrap"><h1>${esc(t.full)}</h1><p>${coach}</p>${also}</div></div>${t.photo ? `<figure class="rip">${pic(t.photo[0], t.photo[1], t.photo[2], t.photo[3], '')}</figure>` : `<div class="rip">${nums(t)}</div>`}</section>${t.photo ? `<p class="ripcap wrap">${esc(t.photo[3])}</p>` : ''}`)
  + sheet(`plain${t.gold ? ' first' : ''}`, `<h2>${t.gold ? 'The eleven' : 'The roster'}</h2>${t.gold ? `<p>A star means she has committed. Tap a player to see her up close.</p><div class="faces">${RC.gold.map(face).join('')}<a class="face more" href="recruiting.html"><span class="ph"><em>Ask about a player</em></span></a></div>` : rosterRows(t.roster) + '<p class="tiny">First names and last initials only for players 14 and under.</p>'}`)
  + (fall ? sheet('cloth', `<h2>This fall</h2>${fall}`) : '')
  + sheet('navy', `<h2>${t.gold ? 'Recruiting' : `Trying out for ${t.age}`}</h2>${t.gold ? `<p>Heather Ross, the head coach at WPI, is the club's recruiting liaison. To ask about a player, write to Mollie Watson at <a href="${MAIL}">${RC.contact.email}</a>.</p>${btn('recruiting.html', 'For college coaches', 'onnavy')}` : `<p>In 2026 the ${n.ages} night was ${n.date} at 5 PM. The 2027 dates are not posted yet.</p>${btn(`tryouts.html?g=${t.night}`, 'Tell me when they are', 'onnavy')}`}`)
  + pair([teamUrl(prev), prev.full], [teamUrl(next), next.full], 'Other teams');
};

/* Thirteen tournaments, thirteen stars, in a ring. Filled is a title, open is a final. */
function ring() {
  const won = RC.results.filter(r => r.won).length;
  return `<div class="ring" role="group" aria-label="Thirteen tournaments">${RC.results.map((r, i) => { const a = i / RC.results.length * 2 * Math.PI; return `<button type="button" data-r="${r.id}" class="${r.won ? '' : 'fin'}" style="left:${(50 + 41 * Math.sin(a)).toFixed(2)}%;top:${(50 - 41 * Math.cos(a)).toFixed(2)}%" aria-label="${esc(team(r.team).full)}, ${finish(r)}, ${esc(r.event)}">${STAR}</button>`; }).join('')}<p><b>${won} titles</b><b>${RC.results.length - won} finals</b></p></div>`;
}
P.results = () => head('Fall 2026', 'The program went 106 and 50. Every star is a tournament one of our teams won or played the final of. Tap one to see it.', chips('txt', 'Filter by team', [['t', '', 'All', true], ...RC.teams.filter(t => RC.results.some(r => r.team === t.id)).map(t => ['t', t.id, t.age])]), ring())
  + sheet('plain first', `<div class="results wall">${RC.results.map(r => resultCard(r)).join('')}</div><p class="tiny">These are highlights. Records are as the club posted them. Dates and game scores are from Fastpitch Nation, for the events it lists.</p>`)
  + sheet('red', `<h2>How that ranks</h2><ul class="ranks"><li><b>1st</b><span>10U Watson, of 14 teams in 10U B</span></li><li><b>3rd</b><span>14U Penniman, of 13 teams in 14U A</span></li><li><b>3rd</b><span>12U Penniman, of 7 teams in 12U A</span></li></ul><p>Fastpitch Nation team rankings for the 2027 season, on December 24, 2026. The club has also won ten state championships.</p>`);

P.college = () => {
  const by = {}, sch = {};
  RC.college.forEach(c => { (by[c.cls] = by[c.cls] || []).push(c); (sch[c.college] = sch[c.college] || []).push(c); });
  const row = (c, what) => `<li><strong>${esc(c.name)}</strong><span>${what}<small>${DIV[c.div]}</small></span></li>`;
  const list = (title, l, what) => `<section><h2>${esc(title)}</h2><ul>${l.map(c => row(c, what(c))).join('')}</ul></section>`;
  return `<section class="starfield"><div class="wrap"><div><h1>39 college commitments</h1><p>Every star has played for at least one of our head coaches and committed to play in college. Tap one, or light up a division.</p>${chips('txt', 'Light up a division', [['div', 0, 'All 39', true], ...[1, 2, 3].map(d => ['div', d, `${DIV[d]}, ${RC.college.filter(c => c.div === d).length}`])])}</div><div>${stars()}${reader()}</div></div></section>
  ${sheet('white', `${chips('txt dark', 'Sort the list', [['v', 'cls', 'By class', true], ['v', 'col', 'By college']])}
  <div class="lists" data-view="cls">${Object.keys(by).sort((a, b) => b - a).map(y => list(y, by[y], c => esc(c.college))).join('')}</div>
  <div class="lists sch" data-view="col" hidden>${Object.entries(sch).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])).map(([s, l]) => list(s, l, c => `Class of ${c.cls}`)).join('')}</div><p class="tiny">In the club's words, the list covers "all past or present collegiate softball players that have played for at least one of our head coaches."</p>`)}
  ${sheet('cloth', `<h2>Three of these stars play for us now</h2><p>Elizabeth, Aurelia and Maddie are on Gold National, with eight teammates you can meet here.</p>${btn('recruiting.html', 'Meet Gold National')}`)}`;
};

P.recruiting = () => head('For college coaches', 'Gold National is our high school team, coached by Jarret Barbarick. A star means she has committed. Tap a player to see her up close.')
  + sheet('plain first', `<div class="faces bigger">${RC.gold.map(face).join('')}</div>`)
  + sheet('navy', `<div class="two"><div><h2 id="ask-top">Ask about a player</h2><p>Heather Ross, the head coach at WPI, is our recruiting liaison. Mollie Watson runs the softball program: <a href="${TEL}">${RC.contact.phone}</a> or <a href="${MAIL}">${RC.contact.email}</a>.</p></div>${form('ask', select('Player', 'player', RC.gold.map(g => `${g.no} ${g.name}`)) + field('Your name', 'name', 'text', 'autocomplete="name"') + field('College', 'college') + field('Email', 'email', 'email', 'autocomplete="email"') + area('What would you like to know?', 'msg'), 'Ask', 'Thanks, coach. On the live site this would go straight to Mollie and Heather.')}</div>`)
  + sheet('white', `<h2>What a full player page can hold</h2><p>Positions, measurables, schedule and film, once a player and her family fill it in.</p>${btn('player-sample.html', 'See a sample player')}`);

P.player = id => {
  if (id === 'sample') return `<section class="ptop"><div class="wrap"><div class="ph star">${STAR}<b>0</b></div><div><h1>Sample Player</h1><p>This is a sample. She is not a real player, and every detail below is made up to show the layout.</p></div></div></section>`
    + sheet('plain first', `${facts([['Class', '2028 (Sample)'], ['Positions', 'Shortstop, second base (Sample)'], ['Bats and throws', 'Left, right (Sample)'], ['Home to first', '2.95 seconds (Sample)'], ['Overhand throw', '62 mph (Sample)'], ['Exit speed', '68 mph (Sample)'], ['Film', 'Hitting and fielding clips (Sample)'], ['Where to see her', 'Her team schedule (Sample)']])}${btn('recruiting.html', 'Back to the real players')}`);
  /* only the committed players have a page of their own; everyone else opens as a card */
  const G = RC.gold.filter(x => x.college), g = G.find(x => x.id === id), k = G.indexOf(g), n = G[(k + 1) % G.length], p = G[(k + G.length - 1) % G.length], news = RC.news.find(x => x.link && x.link[0] === `player-${id}.html`), same = RC.college.filter(c => c.college === g.college && c.name !== g.name), sc = esc(g.college);
  return `<section class="ptop hers"><div class="wrap"><div><p class="no">${g.no}</p><h1>${esc(g.name)}</h1><p>Committed to ${sc}, class of ${g.cls}.</p></div><div><div class="stars" aria-hidden="true">${starRows(c => `<i class="${c.name === g.name ? 'on' : same.includes(c) ? '' : 'dim'}">${STAR}</i>`)}</div><p>Her star is the red one. ${same.length > 1 ? `The ${same.length === 2 ? 'two' : same.length} white ones` : 'The white one'} committed to ${sc} too.</p></div></div></section>
  ${sheet('plain first', `${news ? `<p class="big">${esc(news.text)}</p>` : ''}<div class="two"><div>${facts([['College', sc], ['Level', g.div], ['Class', g.cls], ['Team', '<a href="team-gold-national.html">Gold National</a>'], ['Head coach', 'Jarret Barbarick']])}</div><div><h3>Also on our list for ${sc}</h3>${facts(same.map(c => [esc(c.name), `Class of ${c.cls}`]))}${btn('college.html', 'All 39 commitments')}</div></div>`)}
  ${pair([`player-${p.id}.html`, p.name], [`player-${n.id}.html`, n.name], 'Other committed players')}`;
};

const dateStars = () => `<div class="dates">${[['Sat', 'Hitting and catching'], ['Tue', 'Throwing and fielding']].map(([d, what]) => `<div><p><strong>${dayName[d]}</strong> ${what}</p><div>${clinicDays.filter(c => c.d === d).map(c => `<span${c.end < new Date() ? ' class="past"' : ''}>${STAR}<b>${c.x.slice(4)}</b></span>`).join('')}</div></div>`).join('')}</div>`;
P.clinics = () => head('January clinics', 'Small groups by age and skill at The Sports Factory. Three of the five November and December clinics filled up.', '', dateStars())
  + sheet('plain first', `<form class="clinic" id="clinic" novalidate><h2>How old is she?</h2>${ageChips()}<h2>Tap her clinics</h2><div class="picks">${RC.clinics.map(c => `<button type="button" class="pick" data-c="${c.id}" aria-pressed="false"><span class="tick" aria-hidden="true">${STAR}</span><span class="nm"><span class="nr"><strong>${c.name}</strong><em>Ages ${c.ages}</em></span><small>${dayName[c.day]}, ${c.time}</small><small>${RC.clinicDates[c.day].join(', ')}</small></span>${c.older ? '<span class="older" hidden>For older players who are new to the game.</span>' : ''}<span class="ab">${c.about}</span></button>`).join('')}</div>
  <h2>Is she on a Rip City team?</h2>${chips('txt dark', 'Rip City family', [['fam', 1, 'Yes, $160 a clinic'], ['fam', 0, 'Not yet, $180 a clinic', true]])}
  <div class="sum" aria-live="polite"></div>
  <div class="grid2">${field('Player first name', 'player') + field('Parent name', 'parent', 'text', 'autocomplete="name"') + field('Email', 'email', 'email', 'autocomplete="email"') + field('Phone', 'phone', 'tel', 'autocomplete="tel"')}</div><button class="btn" type="submit"><span>Sign her up</span></button><p class="tiny">This is a sample site. The form sends nothing and takes no payment.</p></form>`)
  + sheet('navy', `<h2>Also through the year</h2><div class="two"><article><h3>Pitching with Harlee Palmer</h3><p>Mondays in November and December, ages 8 to 10 and 11 to 13. Bring your own catcher. The last round was $240, or $200 for Rip City families.</p></article><article><h3>Summer camp</h3><p>In 2026 it ran July 6 to 9, 9 AM to 2 PM, for ages 6 to 14. It was $325, or $275 for Rip City families.</p></article></div><p>Questions go to Mollie Watson at <a href="${MAIL}">${RC.contact.email}</a>.</p>`);

P.tryouts = () => head('Tryouts', 'One age group a night, 5 PM, at Field of Dreams Park, 6 Old Elm Street in Salisbury.', '', '', 'red')
  + sheet('plain first', `<h2>Tap her age group</h2>${chips('txt dark', 'Age group', RC.nights.map((n, i) => ['g', i, n.ages]))}<div class="night" aria-live="polite"></div>`)
  + sheet('navy', `<div class="two"><div><h2>Hear about 2027 first</h2><p>The 2026 tryouts ran the week of July 20. The 2027 dates are not posted yet, so leave her name and we will write when they are.</p><p>Questions before then? Mollie Watson, <a href="${TEL}">${RC.contact.phone}</a>.</p></div>${form('try', select('Age group', 'group', RC.nights.map(n => n.ages)) + field('Player first name', 'player') + field('Parent name', 'parent', 'text', 'autocomplete="name"') + field('Email', 'email', 'email', 'autocomplete="email"') + area('Positions, current team, anything we should know', 'msg'), 'Put her on the list', 'She is on the list. On the live site this would go straight to Mollie.')}</div>`);

P.training = () => head('How we train', 'The goal is to train student athletes to perform at their personal best, with consistent instruction all year.', '', '', 'cloth')
  + sheet('plain first', `<figure>${pic('mud.webp', 1026, 418, 'Ten players in muddy navy Rip City uniforms, arm in arm at the dugout fence', '')}</figure><h2>What a week looks like</h2>${chips('txt dark', 'Season', RC.seasons.map(s => ['s', s.id, s.name]))}<div class="week" aria-live="polite"></div>`)
  + sheet('red', `<h2>What comes with a roster spot</h2><ul class="inc">${RC.included.map(x => `<li>${STAR}<span>${x}</span></li>`).join('')}</ul>`)
  + sheet('white', `<h2>The head game too</h2><p>We put time into our athletes' mental training with a failure recovery program. We carry fewer players on each roster so playing time can follow performance.</p><p>All of our head, assistant and volunteer coaches are certified in concussion training and mandated reporting, and are background checked.</p>${btn('coaches.html', 'Meet the coaches')}`);

/* The floor, drawn from the sizes on the club's facility page: eleven 70 foot cages that open to a 70 by 150 foot turf field. */
function floor() {
  const X = 40, Y = 38, W = 594, H = 277, L = W / 11, ks = [...Array(11).keys()];
  return `<svg class="floor" viewBox="0 0 640 322" role="img" aria-label="The indoor floor, 150 feet by 70 feet, split into eleven cages or opened into one turf field">
  <g class="dim"><path d="M${X} 20H${X + W / 2 - 58}M${X + W / 2 + 58} 20H${X + W}M${X} 13V27M${X + W} 13V27M19 ${Y}V${Y + H / 2 - 46}M19 ${Y + H / 2 + 46}V${Y + H}M12 ${Y}H26M12 ${Y + H}H26"/><text x="${X + W / 2}" y="28">150 feet</text><text transform="translate(27 ${Y + H / 2}) rotate(-90)">70 feet</text></g>
  <g class="down">${ks.map(i => `<rect x="${(X + i * L).toFixed(1)}" y="${Y}" width="${(L + .4).toFixed(1)}" height="${H}" fill="${i % 2 ? '#fff' : '#b3202d'}"/><text x="${(X + (i + .5) * L).toFixed(1)}" y="${Y + 56}" fill="${i % 2 ? '#002348' : '#fff'}">${i + 1}</text><path transform="translate(${(X + (i + .5) * L).toFixed(1)} ${Y + H - 34})" d="M-9-8H9V2L0 11-9 2Z" fill="${i % 2 ? '#002348' : '#fff'}"/>`).join('')}<path class="net" d="${ks.slice(1).map(i => `M${(X + i * L).toFixed(1)} ${Y}V${Y + H}`).join('')}"/></g>
  <g class="up"><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#5d7d43"/><text x="${X + W / 2}" y="${Y + H / 2 + 14}">One open field</text></g><rect class="edge" x="${X}" y="${Y}" width="${W}" height="${H}"/></svg>`;
}
P.facility = () => head('The Sports Factory', '6 Old Elm Street, Salisbury, Massachusetts')
  + `<figure class="bleed turf">${pic('turf.webp', 1024, 768, 'A long indoor turf field with a wall that reads Where Athletes Are Made')}</figure>`
  + sheet('plain', `<div class="two"><div><h2>Eleven cages, or one big field</h2><p>Each cage is 70 feet long. Pull the nets back and the same floor is a 70 by 150 foot turf field, inside a 15,000 square foot building that was completely remodeled in 2020.</p><p>Rip City USA members get unlimited use of the open space, discounted lessons and the best pricing in the store.</p></div><div>${chips('txt dark', 'The nets', [['n', 'down', 'Nets down', true], ['n', 'up', 'Nets back']])}${floor()}<p class="tiny">Drawn from the sizes the club posts.</p></div></div><figure>${pic('cages.webp', 1792, 458, 'The cages along the wall, under a sign that reads Home of Rip City USA')}</figure>`)
  + `<figure class="bleed both">${pic('home-field.webp', 1300, 806, 'Players on the home field in front of the Rip City fence')}</figure>`
  + sheet('plain', `<h2>And our own field</h2><p>A brand new outdoor field was built in the fall of 2025 for practices and games. 12U and 14U hosted scrimmages at home this November.</p>`)
  + sheet('navy', `<div class="two"><div><h2>For everyone waiting</h2><p>The family lounge has 11 TVs and 10 high top tables, with one section for parents and one for kids. NFL Sunday Ticket on one side, cartoons and PlayStation on the other.</p><p>The store is fully stocked, and uniforms, shirts and embroidery are made on site.</p></div><figure>${pic('shop.webp', 1024, 768, 'Bats, gloves and helmets in the store at The Sports Factory')}</figure></div>`)
  + sheet('white', `<h2>Hours and directions</h2>${hours()}<p><a href="${RC.contact.map}">6 Old Elm Street, Salisbury, MA 01952</a><br><a href="tel:9784990063">${RC.contact.placePhone}</a></p>`);

P.coaches = () => head('Coaches', 'We work as one unit, and every coach makes a point of getting to know every player in the program.')
  + `<div class="stripes solo staff">${RC.staff.map((s, i) => `<div class="${stripeCls(i)}"><div class="row"><strong>${esc(s.name)}</strong><small>${esc(s.role)}${s.teams.map((id, k) => `${k ? ' and' : ','} <a href="${teamUrl(team(id))}">${team(id).gold ? 'Gold National' : team(id).age}</a>`).join('')}</small></div></div>`).join('')}</div>`
  + sheet('cloth', `<h2>On the bench with them</h2>${facts(RC.teams.filter(t => t.staff.length).map(t => [esc(t.full), t.staff.map(esc).join(', ')]))}`)
  + sheet('navy', `<h2>Talk to us</h2><p>Start with Mollie Watson, Director of Softball Operations: <a href="${TEL}">${RC.contact.phone}</a> or <a href="${MAIL}">${RC.contact.email}</a>.</p>${btn('contact.html', 'Contact', 'onnavy')}`);

P.news = () => head('News', '', '', '', 'red') + sheet('plain first', `<div class="news full">${RC.news.map(newsItem).join('')}</div>`);
P.photos = () => head('Photos', 'Tap one to see it whole, then swipe through the rest.', chips('txt dark', 'Filter by team', [['p', '', 'All', true], ...RC.teams.filter(t => RC.photos.some(p => p[4] === t.id)).map(t => ['p', t.id, t.age])]), '', 'cloth')
  + sheet('plain first', `<div class="gallery">${RC.photos.map(([f, w, h, c, t], i) => `<figure data-team="${t || ''}">${shot(f, w, h, c, c, i < 2)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`);
P.contact = () => head('Contact', '', '', '', 'cloth')
  + sheet('plain first', `<div class="two"><div><h2>Mollie Watson</h2><p>Director of Softball Operations</p><p class="reach"><a href="${TEL}">${RC.contact.phone}</a><a href="${MAIL}">${RC.contact.email}</a></p><h2>The Sports Factory</h2><p><a href="${RC.contact.map}">6 Old Elm Street, Salisbury, MA 01952</a><br><a href="tel:9784990063">${RC.contact.placePhone}</a><br><a href="mailto:${RC.contact.placeEmail}">${RC.contact.placeEmail}</a></p>${hours()}</div>${form('msg', field('Your name', 'name', 'text', 'autocomplete="name"') + field('Email', 'email', 'email', 'autocomplete="email"') + select('About', 'about', ['Tryouts', 'Clinics', 'A team', 'Recruiting', 'Something else']) + area('Message', 'msg'), 'Send', 'Got it. On the live site this would go straight to Mollie.')}</div>`)
  + sheet('navy', `<h2>Playing baseball?</h2><p>Rip City USA Baseball is part of the club too: <a href="tel:9784990063">${RC.contact.baseball.phone}</a> or <a href="mailto:${RC.contact.baseball.email}">${RC.contact.baseball.email}</a>.</p><p>Follow the softball teams on <a href="${RC.contact.facebook}">Facebook</a>, <a href="${RC.contact.instagram}">Instagram</a> and <a href="${RC.contact.x}">X</a>.</p>`);

/* ---------- frame ---------- */
const page = document.body.dataset.page, arg = document.body.dataset.id;
const cur = page === 'team' ? 'teams' : page === 'player' ? 'recruiting' : page;
$('#app').innerHTML = `<a class="skip" href="#main">Skip to the page</a>
<header class="bar"><a class="logo" href="index.html"><img src="img/logo-oval.png" width="500" height="326" alt="Rip City USA Softball home"></a><nav class="wide" aria-label="Main">${NAV.slice(0, 6).map(([u, l]) => `<a href="${u}.html"${u === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav><button type="button" class="btn menu" aria-expanded="false" aria-controls="menu"><span>Menu</span></button></header>
<nav id="menu" hidden aria-label="All pages">${[['index', 'Home'], ...NAV].map(([u, l], i) => `<a class="v${(i >> 1) % 4 + 1} ${i % 2 ? 'w' : 'r'}" href="${u}.html"${u === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
<main id="main">${P[page](arg)}</main>
<footer class="foot"><div class="wrap"><img src="img/wordmark.svg" width="1008" height="145" alt="Rip City USA"><p>The Sports Factory, 6 Old Elm Street, Salisbury, MA 01952<br><a href="${TEL}">${RC.contact.phone}</a> <a href="${MAIL}">${RC.contact.email}</a></p><p class="tiny">Sample site built for Rip City USA Softball by Main Line Web Design. Not the club's official site.</p></div></footer>
<dialog class="box" aria-label="Photo"><div class="bar2"><span class="count"></span><button type="button" class="x">Close</button></div><img alt=""><div class="bar2"><p aria-live="polite"></p>${stepper('photo')}</div></dialog>
<dialog class="card" aria-label="Player"><div class="bar2"><span class="count"></span><button type="button" class="x">Close</button></div><div class="cardin" aria-live="polite"></div>${stepper('player')}</dialog>`;

const mb = $('.menu'), menu = $('#menu');
mb.addEventListener('click', () => { const o = menu.hidden; menu.hidden = !o; mb.setAttribute('aria-expanded', String(o)); $('span', mb).textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('locked', o); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) mb.click(); });

/* photos and player cards: both step with the arrows, the arrow keys or a swipe */
const box = $('.box'), card = $('.card'), wrapAt = (i, n) => (i + n) % n;
let shots = [], at = 0, who = 0;
const showShot = i => {
  at = wrapAt(i, shots.length); const s = shots[at], im = $('img', box);
  im.src = s.dataset.full; im.alt = s.dataset.cap; $('p', box).textContent = s.dataset.cap; $('.count', box).textContent = `${at + 1} of ${shots.length}`;
};
const showCard = i => {
  who = wrapAt(i, RC.gold.length); const g = RC.gold[who];
  $('.count', card).textContent = `${who + 1} of ${RC.gold.length}`;
  $('.cardin', card).innerHTML = `<div class="frame">${g.img ? pic(`gold/${g.id}.webp`, 500, 500, g.name, '') : `<div class="ph star">${STAR}<b>${g.no}</b></div>`}</div><div>${g.img ? `<p class="no">${g.no}</p>` : ''}<h2>${esc(g.name)}</h2><p>${g.college ? `Committed to ${esc(g.college)}, ${g.div}, class of ${g.cls}.` : 'Gold National, coached by Jarret Barbarick.'}</p><div class="acts">${btn(`recruiting.html?ask=${g.id}`, 'Ask about her', 'onnavy')}${g.college ? `<a href="player-${g.id}.html">Her page</a>` : ''}</div></div>`;
};
const swipe = (el, fn) => {
  let x = null, y = 0;
  el.addEventListener('touchstart', e => { x = e.touches.length === 1 ? e.touches[0].clientX : null; y = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (x === null) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; x = null; if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) fn(dx < 0 ? 1 : -1); }, { passive: true });
};
[[box, d => showShot(at + d)], [card, d => showCard(who + d)]].forEach(([d, go]) => {
  swipe(d, go);
  d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  d.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) go(+b.dataset.step); else if (e.target === d || e.target.closest('.x')) d.close(); });
});
document.addEventListener('click', e => {
  const s = e.target.closest('[data-full]'), f = e.target.closest('[data-face]');
  if (s) { shots = $$('[data-full]', s.closest('.gallery, .results, .stairs') || document).filter(x => x.offsetParent); showShot(shots.indexOf(s)); box.showModal(); }
  if (f) { showCard(RC.gold.findIndex(g => g.id === f.dataset.face)); card.showModal(); }
});
const labelOf = i => i.closest('label').firstElementChild.textContent.toLowerCase();
const warn = (f, text) => { let w = $('.warn', f); if (!w) { w = document.createElement('p'); w.className = 'warn'; w.setAttribute('role', 'alert'); $('button[type=submit]', f).before(w); } w.textContent = text; };
const check = f => {
  const bad = $$('input', f).find(i => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
  if (!bad) return true;
  bad.focus(); warn(f, bad.type === 'email' ? 'Please add an email address we can write back to.' : `Please fill in: ${labelOf(bad)}.`); return false;
};
document.addEventListener('submit', e => {
  const f = e.target; e.preventDefault(); if (f.id === 'clinic' || !check(f)) return;
  f.outerHTML = `<div class="done" role="status">${STAR}<h3>${esc(f.dataset.done)}</h3><p>This is a sample site, so nothing was sent.</p></div>`;
});
const press = (root, sel, b) => $$(sel, root).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
const onTap = (root, sel, fn) => root.addEventListener('click', e => { const b = e.target.closest(sel); if (b) fn(b); });

$$('.stripes:not(.staff)').forEach(wireStripes);
if (page === 'home') {
  wireStars($('.union'));
  const c = $('#clinics');
  const show = a => { $('.fit', c).innerHTML = `<ul>${RC.clinics.filter(x => fits(x, a)).map(x => `<li><strong>${x.name}</strong><span>${dayName[x.day]}, ${x.time}</span>${isOlder(x, a) ? '<small>For older players who are new to the game.</small>' : ''}</li>`).join('')}</ul>`; $('.btn', c).href = `clinics.html?age=${a}`; press(c, '[data-age]', $(`[data-age="${a}"]`, c)); };
  onTap(c, '[data-age]', b => show(+b.dataset.age)); show(10);
}
if (page === 'results') {
  const show = id => { press(document, '[data-t]', $(`[data-t="${id}"]`)); $$('.wall .result').forEach(r => { r.hidden = !!id && r.dataset.team !== id; }); $$('[data-r]').forEach(s => s.classList.toggle('dim', $(`#r-${s.dataset.r}`).hidden)); };
  onTap($('.top'), '[data-t]', b => show(b.dataset.t));
  onTap($('.ring'), '[data-r]', b => { const r = $(`#r-${b.dataset.r}`); if (r.hidden) show(''); r.scrollIntoView({ block: 'start' }); });
}
if (page === 'photos') onTap($('.top'), '[data-p]', b => { press(document, '[data-p]', b); $$('.gallery figure').forEach(f => { f.hidden = !!b.dataset.p && f.dataset.team !== b.dataset.p; }); });
if (page === 'facility') onTap($('#main'), '[data-n]', b => { press(document, '[data-n]', b); $('.floor').classList.toggle('open', b.dataset.n === 'up'); });
if (page === 'recruiting') {
  const ask = id => { const i = RC.gold.findIndex(g => g.id === id), s = $('#ask select'); if (i < 0) return; if (s) s.selectedIndex = i; $('#ask-top').scrollIntoView(); };
  card.addEventListener('click', e => { if (e.target.closest('a[href*="?ask="]')) { e.preventDefault(); card.close(); ask(RC.gold[who].id); } });
  const id = new URLSearchParams(location.search).get('ask'); if (id) ask(id);
}
if (page === 'college') {
  const root = $('.starfield'), pick = wireStars(root);
  onTap(root, '[data-div]', b => { press(root, '[data-div]', b); const d = +b.dataset.div; $$('[data-star]', root).forEach(s => s.classList.toggle('dim', !!d && RC.college[+s.dataset.star].div !== d)); pick($('[data-star]:not(.dim)', root)); });
  onTap($('#main'), '[data-v]', b => { press(document, '[data-v]', b); $$('.lists').forEach(l => { l.hidden = l.dataset.view !== b.dataset.v; }); });
}
if (page === 'clinics') {
  const f = $('#clinic'), st = { age: 0, fam: false, on: new Set() };
  const draw = () => {
    if (st.age) RC.clinics.forEach(c => { if (!fits(c, st.age)) st.on.delete(c.id); });
    $$('.pick', f).forEach(p => { const c = RC.clinics.find(x => x.id === p.dataset.c); p.disabled = !!st.age && !fits(c, st.age); if (c.older) $('.older', p).hidden = !isOlder(c, st.age); p.setAttribute('aria-pressed', String(st.on.has(c.id))); });
    const n = st.on.size, each = st.fam ? RC.clinicPrice.family : RC.clinicPrice.general;
    $('.sum', f).innerHTML = n ? `<b>$${n * each}</b><span>${n} clinic${n > 1 ? 's' : ''}, ${n * 4} dates</span>` : '<span>Pick a clinic and the total shows here.</span>';
  };
  onTap(f, '[data-age]', b => { st.age = +b.dataset.age; press(f, '[data-age]', b); draw(); });
  onTap(f, '[data-fam]', b => { st.fam = b.dataset.fam === '1'; press(f, '[data-fam]', b); draw(); });
  onTap(f, '.pick', b => { const id = b.dataset.c; if (st.on.has(id)) st.on.delete(id); else st.on.add(id); draw(); });
  f.addEventListener('submit', () => {
    if (!st.age) return warn(f, 'Tap her age at the top first.');
    if (!st.on.size) return warn(f, 'Tap at least one clinic.');
    if (!check(f)) return;
    const list = RC.clinics.filter(c => st.on.has(c.id));
    f.outerHTML = `<div class="done" role="status">${STAR}<h3>${esc($('[name=player]', f).value)} is down for ${list.map(c => c.name.toLowerCase()).join(' and ')}.</h3><p>${list.map(c => `${c.name}: ${RC.clinicDates[c.day].join(', ')}, ${c.time}`).join('<br>')}</p><p>This is a sample site, so nothing was sent and nothing was charged.</p></div>`;
    $('.done').scrollIntoView({ block: 'center' });
  });
  const qb = $(`[data-age="${+new URLSearchParams(location.search).get('age')}"]`, f); if (qb) { st.age = +qb.dataset.age; press(f, '[data-age]', qb); } draw();
}
if (page === 'tryouts') {
  const show = i => {
    const n = RC.nights[i], ts = RC.teams.filter(t => t.night === i);
    press(document, '[data-g]', $(`[data-g="${i}"]`)); const s = $('#try select'); if (s) s.selectedIndex = i; /* the form is gone once it has been sent */
    $('.night').innerHTML = `<p class="big">In 2026 it was ${n.date}, 5 PM.</p><ul class="facts">${ts.map(t => `<li><span><a href="${teamUrl(t)}">${esc(t.full)}</a></span><strong>${esc(t.head)}</strong></li>`).join('')}</ul>`;
  };
  onTap($('#main'), '[data-g]', b => show(+b.dataset.g));
  const g = new URLSearchParams(location.search).get('g'); show(g !== null && RC.nights[+g] ? +g : 3);
}
if (page === 'training') {
  const show = id => { const s = RC.seasons.find(x => x.id === id); press(document, '[data-s]', $(`[data-s="${id}"]`)); $('.week').innerHTML = `<p class="big">${s.dates}</p><ul>${s.week.map((w, i) => `<li class="v${i % 4 + 1}">${w}</li>`).join('')}</ul><p>${s.also}</p>`; };
  onTap($('#main'), '[data-s]', b => show(b.dataset.s)); show('winter');
}

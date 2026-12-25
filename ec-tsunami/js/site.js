(function () {
  const D = window.D, ART = window.ART, page = document.body.dataset.p, Q = new URLSearchParams(location.search);
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => s.toLowerCase().replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  const sms = body => 'sms:' + D.tel + '?&amp;body=' + encodeURIComponent(body);
  const team = id => D.teams.find(t => t.id === id);
  const players = D.players.map(p => ({ team: p[0], name: p[1], no: p[2], pos: p[3], year: p[4], ...p[5], slug: slug(p[1]), young: !p[4] }));
  const years = Object.keys(D.classes).map(Number).sort((a, b) => a - b);
  const pic = (n, alt) => { const p = D.photos.find(x => x[0] === n) || []; return `<img src="img/photos/${n}.webp" alt="${esc(alt || p[3])}" ${p[1] ? `width="${p[1]}" height="${p[2]}"` : ''} loading="lazy">`; };
  const edge = n => /^(roll|curls)/.test(n) ? `<picture class="edge roller ${n.startsWith('roll') ? 'big' : 'low'}"><source media="(min-width:760px)" srcset="img/art/${n}-desk.svg"><img src="img/art/${n}-phone.svg" alt=""></picture>` : `<img class="edge" src="img/art/${n}.svg" alt="" width="1440" height="150">`;

  const NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['college.html', 'College'], ['schedule.html', 'Schedule'], ['tryouts.html', 'Tryouts'], ['coaches.html', 'Coaches']];
  const MORE = [['training.html', 'Training and clinics'], ['hall-of-fame.html', 'Hall of Fame'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About the club'], ['contact.html', 'Contact']];

  /* ---------- frame ---------- */
  function header() {
    const here = location.pathname.split('/').pop() || 'index.html';
    return `<header class="top"><a class="logo" href="index.html"><img src="img/logo.webp" alt="East Coast Tsunami Softball" width="900" height="342"></a>
      <nav class="wide" aria-label="Main">${NAV.map(n => `<a href="${n[0]}"${here === n[0] ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav>
      <button class="menu" aria-expanded="false" aria-controls="sheet">Menu</button></header>
      <div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu" hidden><div class="sheet-in"><button class="close">Close</button>
      <nav aria-label="All pages"><div class="big"><a href="index.html">Home</a>${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div><div class="small">${MORE.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div></nav>
      <a class="sheet-call" href="tel:${D.tel}">Coach Ray, ${D.phone}</a></div></div>`;
  }
  function footer() {
    return `<footer><div class="wrap foot"><a class="flogo" href="index.html"><img src="img/logo.webp" alt="East Coast Tsunami Softball" width="900" height="342" loading="lazy"></a>
      <p>Call or text ${D.president}, president<br><a href="tel:${D.tel}">${D.phone}</a></p>
      <p class="links"><a href="tryouts.html">Tryouts</a><a href="players.html">College coaches</a><a href="contact.html">Contact</a><a href="${D.fb}" rel="noopener">Facebook</a></p></div>
      <p class="wrap fine">A non-profit 501 organization, founded in 2004. Sample site built for East Coast Tsunami Softball by Main Line Web Design. Not the club's official site.</p></footer>`;
  }

  /* ---------- a headline that rides up the back of the wave ---------- */
  const BOX = { phone: ['0 -20 400 520', 74, 2.05], desk: ['0 0 1440 630', 176, 2.05], 'page-phone': ['0 -30 400 292', 60, 1.3], 'page-desk': ['0 0 1440 360', 124, 1.3] };
  const ride = (kind, text) => ['phone', 'desk'].map(k => {
    const key = kind + k, b = BOX[key];
    return `<svg class="ride ${k}" viewBox="${b[0]}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" data-text="${esc(text)}" data-max="${b[1]}" data-grow="${b[2]}"><path id="r-${key}" d="${ART.slope[key]}" fill="none"/><text text-anchor="end"><textPath href="#r-${key}" startOffset="${k === 'phone' ? (kind ? 98 : 96.5) : 99.4}%"></textPath></text></svg>`;
  }).join('');
  function fitRides() {
    $$('svg.ride').forEach(s => {
      if (getComputedStyle(s).display === 'none') return;
      const tp = $('textPath', s), T = s.dataset.text, L = $('path', s).getTotalLength(), g = +s.dataset.grow, n = Math.max(1, T.length - 1);
      // letters grow up the wave; a capital at the start of a word is drawn bigger than its place, or S and C read as small letters
      const cap = i => (!i || T[i - 1] === ' ') && /[A-Z]/.test(T[i]) ? 1.24 : 1;
      const set = z => { tp.innerHTML = [...T].map((c, i) => `<tspan font-size="${(z * (1 + (g - 1) * i / n) * cap(i)).toFixed(1)}">${c === ' ' ? '\u00a0' : esc(c)}</tspan>`).join(''); };
      set(20); const w = $('text', s).getComputedTextLength(); if (!w) return;
      set(Math.min(20 * L * .935 / w, +s.dataset.max / g * 1.12));
    });
  }
  const wavePic = kind => `<picture class="wavepic"><source media="(min-width:760px)" srcset="img/art/${kind}-desk.svg"><img src="img/art/${kind}-phone.svg" alt=""></picture>`;
  const foamPic = `<picture class="hfoam"><source media="(min-width:760px)" srcset="img/art/foam-desk.svg"><img src="img/art/foam-phone.svg" alt=""></picture>`;
  const sub = t => t ? `<div class="wrap lede"><p>${t}</p></div>` : '';
  const pageHead = (title, t) => `<div class="phead">${wavePic('page')}${ride('page-', title)}<h1 class="sr">${esc(title)}</h1></div>${sub(t)}`;
  // opens on a photo: the wave breaks over the top of it
  const photoHead = (title, shot, cap, inner) => `<div class="phead wet">${wavePic('page')}${ride('page-', title)}<h1 class="sr">${esc(title)}</h1>${foamPic}</div><section class="wrap opener"><figure>${pic(shot, cap).replace('loading="lazy"', '')}<figcaption>${cap}</figcaption></figure><div>${inner}</div></section>`;
  // opens with a team standing in front of the big wave
  const crewHead = (title, img, w, h, alt, cls) => `<div class="teamtop has ${cls || ''}"><div class="phead">${wavePic('hero')}${ride('', title)}<h1 class="sr">${esc(title)}</h1></div><img class="crew" src="img/${img}.webp" alt="${esc(alt)}" width="${w}" height="${h}">${foamPic}</div>`;

  /* ---------- the spot finder ---------- */
  const AGES = ['10U', '12U', '14U', '16U', '18U', '23U'];
  const SPOT = { P: [200, 174], C: [200, 257], '1B': [302, 176], '2B': [258, 114], SS: [142, 114], '3B': [98, 176], LF: [74, 74], CF: [200, 38], RF: [326, 74] };
  function diamond(need) {
    return `<svg class="field" viewBox="0 0 400 294" role="img" aria-label="${need.length ? 'Positions wanted: ' + need.join(', ') : 'Softball field'}">
      <path fill="#8EC2EA" d="M200 276L14 90C70 10 330 10 386 90Z"/><path fill="#3F84C8" d="M200 276L48 124C100 62 300 62 352 124Z"/><path fill="#1D4E95" d="M200 276L86 162C126 112 274 112 314 162Z"/>
      <path fill="#CFE6F6" stroke="#fff" stroke-width="4" stroke-linejoin="round" d="M200 258L120 176L200 96L280 176Z"/>
      ${Object.entries(SPOT).map(([k, [x, y]]) => need.includes(k) ? `<g class="want"><circle cx="${x}" cy="${y}" r="26"/><text x="${x}" y="${y}" dy=".36em">${k}</text></g>` : `<circle class="taken" cx="${k === '1B' ? 280 : k === '3B' ? 120 : x}" cy="${y}" r="7"/>`).join('')}</svg>`;
  }
  const ageRow = () => `<div class="ages" role="group" aria-label="Pick an age group">${AGES.map(a => `<button data-age="${a}" aria-pressed="false">${a}</button>`).join('')}</div>`;
  function finder(root) {
    const draw = age => {
      $$('[data-age]').forEach(b => b.setAttribute('aria-pressed', b.dataset.age === age));
      const ts = D.teams.filter(t => t.age === age);
      root.innerHTML = ts.map(t => `<article class="spot">${t.need.length ? `<div class="spot-f">${diamond(t.need)}</div>` : t.photo ? `<div class="spot-f">${pic(t.photo, t.cap)}</div>` : ''}<div class="spot-t"><h3><a href="team.html?t=${t.id}">${t.name}</a></h3>
        <p class="who">${t.coach ? 'Coach ' + t.coach : 'Ask Coach Ray about this team'}</p>
        <p class="needs">${t.needText || 'No open spots posted right now. Ray sets up private workouts, so ask.'}</p></div>
        <a class="btn" aria-label="Text Ray about ${t.name}" href="${sms(`Hi Coach Ray, I would like to ask about ${t.name}. My daughter plays `)}">Text Ray<span>&nbsp;about ${t.name}</span></a></article>`).join('');
      root.classList.toggle('two', ts.length > 1);
    };
    // keep the question, the age buttons and the answer on screen together
    $$('[data-age]').forEach(b => b.addEventListener('click', () => { draw(b.dataset.age); const ask = b.closest('.ask'); if (ask && root.getBoundingClientRect().bottom > innerHeight) ask.scrollIntoView({ block: 'start' }); }));
    draw(AGES.includes(Q.get('age')) ? Q.get('age') : '14U');
  }

  /* ---------- the set: one breaker per senior class, sized by how many went to college ---------- */
  function setOfWaves(el, onPick) {
    const col = 66, H = 186, base = 12, big = Math.max(...years.map(y => D.classes[y].length)), W = years.length * col + 60;
    const wave = (y, i) => { const n = D.classes[y].length, h = 46 + 104 * (n / big), s = h / 112, x = i * col + 20 - 62 * s + 14; return `<g class="wv" data-y="${y}" transform="translate(${x.toFixed(1)} ${(H - base - h).toFixed(1)}) scale(${s.toFixed(3)})">${ART.breaker}</g>`; };
    el.innerHTML = `<div class="roll"><div class="roll-in" style="width:${W}px"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${years.map(wave).reverse().join('')}<rect x="0" y="${H - base - 1}" width="${W}" height="${base + 2}" class="sea"/></svg>
      <div class="yrs">${years.map(y => `<button data-y="${y}" aria-label="Class of ${y}, ${D.classes[y].length} players">${y}</button>`).join('')}</div></div></div>`;
    const roll = $('.roll', el);
    const pick = (y, move) => {
      $$('[data-y]', el).forEach(n => n.classList.toggle('on', +n.dataset.y === y));
      $$('button[data-y]', el).forEach(n => n.setAttribute('aria-pressed', +n.dataset.y === y));
      const b = $(`button[data-y="${y}"]`, el); if (move) roll.scrollLeft = b.offsetLeft - roll.clientWidth / 2 + col / 2; onPick(y);
    };
    $$('button[data-y]', el).forEach(b => b.addEventListener('click', () => pick(+b.dataset.y)));
    pick(years.includes(+Q.get('c')) ? +Q.get('c') : 2026, true);
  }
  const alumPhoto = a => `img/${a[3] === 'p' ? 'players' : 'alumni'}/${slug(a[0])}.webp`;
  const faces = L => `<ul class="faces">${L.map(a => `<li><img src="${alumPhoto(a)}" alt="${esc(a[0])}" width="280" height="350" loading="lazy"><b>${esc(a[0])}</b><span>${esc(a[1])}</span>${a[2] ? `<i>${esc(a[2])}</i>` : ''}</li>`).join('')}</ul>`;
  const names = (L, cls) => `<ul class="names ${cls || ''}">${L.map(a => `<li><b>${esc(a[0])}</b><span>${esc(a[1])}${a[2] ? `<i>${esc(a[2])}</i>` : ''}</span></li>`).join('')}</ul>`;
  const classList = y => { const L = D.classes[y], w = L.filter(a => a[3]), o = L.filter(a => !a[3]); return `<h3 class="cls">Class of ${y}</h3>${w.length ? faces(w) : ''}${o.length ? names(o) : ''}`; };

  /* ---------- players ---------- */
  const SEA = '<path fill="#CFE6F6" d="M0 0H280V350H0Z"/><path fill="#8EC2EA" d="M0 232C64 190 132 268 280 196V350H0Z"/><path fill="#3F84C8" d="M0 288C90 240 160 322 280 262V350H0Z"/>';
  const STAR = (x, y, r) => `<path d="M${[...Array(10)].map((_, i) => { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .42 : r; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('L')}Z"/>`;
  // shirts worn in the club's photos: 18U Gold in light blue pinstripes with the grad year on the sleeve; 14U and 16U in white with navy stars
  const GB = 'M100 52L140 104L180 52L236 76C256 88 268 134 276 186L229 200C226 184 224 172 221 160C226 222 228 292 228 352H52C52 292 54 222 59 160C56 172 54 184 51 200L4 186C12 134 24 88 44 76Z';
  const PIN = p => `<svg class="jersey" viewBox="0 0 280 350" aria-hidden="true"><defs><pattern id="pin" width="15" height="10" patternUnits="userSpaceOnUse"><path d="M7.5 0V10" stroke="#7FB2DE" stroke-width="1.5"/></pattern></defs>${SEA}
    <path fill="#fff" d="${GB}"/><path fill="url(#pin)" d="${GB}"/>
    <path fill="#5B9BDC" d="M100 52L44 76C24 88 12 134 4 186L31 194C37 146 46 112 66 98L112 68ZM180 52L236 76C256 88 268 134 276 186L249 194C243 146 234 112 214 98L168 68Z"/><path fill="none" stroke="#0B2A52" stroke-width="6" d="M31 194C37 146 46 112 66 98L112 68M249 194C243 146 234 112 214 98L168 68"/>
    <path fill="none" stroke="#5B9BDC" stroke-width="13" d="M98 49L140 104L182 49"/>
    ${p.year ? `<text class="yr" transform="translate(27 158) rotate(-76)" text-anchor="middle">${p.year % 100}</text>` : ''}<image href="img/logo.webp" x="60" y="122" width="164" height="62"/><text x="${p.no.length > 1 ? 162 : 174}" y="296" text-anchor="middle" class="jn">${p.no}</text></svg>`;
  const STARS = p => `<svg class="jersey" viewBox="0 0 280 350" aria-hidden="true"><defs><pattern id="rs" width="22" height="22" patternUnits="userSpaceOnUse"><path fill="#C9283E" d="M0 0H22V22H0Z"/><g fill="#fff">${STAR(6, 6, 3.6)}${STAR(17, 17, 3.6)}</g></pattern></defs>${SEA}
    <path fill="#fff" d="M96 50L140 116L184 50L234 72C226 110 226 140 236 170C232 236 231 300 231 352H49C49 300 48 236 44 170C54 140 54 110 46 72Z"/>
    <path fill="#0B2A52" d="M96 50L46 72C49 84 50.5 95 51 106L117 82ZM184 50L234 72C231 84 229.5 95 229 106L163 82Z"/><g fill="#fff">${[[62, 77], [78, 70], [94, 63], [66, 92], [82, 84], [99, 78]].map(([x, y]) => STAR(x, y, 5) + STAR(280 - x, y, 5)).join('')}</g>
    <path fill="none" stroke="#C9283E" stroke-width="5" d="M51 111L118 86M229 111L162 86M51 121L121 95M229 121L159 95"/><path fill="none" stroke="#0B2A52" stroke-width="13" d="M94 47L140 116L186 47"/>
    <image href="img/logo-stars.webp" x="58" y="136" width="164" height="62"/><text x="${p.no.length > 1 ? 160 : 174}" y="302" text-anchor="middle" class="jn red">${p.no}</text></svg>`;
  const jersey = p => /^1[46]u/.test(p.team) ? STARS(p) : PIN(p);
  const pcard = p => {
    const inner = `<span class="pp">${p.photo ? `<img src="img/players/${p.slug}.webp" alt="" width="320" height="400" loading="lazy"><span class="no">${p.no}</span>` : jersey(p)}</span><b>${esc(p.name)}</b><span>${p.pos}${p.year ? `<br>Class of ${p.year}` : ''}</span>${p.commit ? `<em>${esc(p.commit)}</em>` : ''}`;
    return `<li class="pc">${p.young ? inner : `<a href="player.html?p=${p.slug}">${inner}</a>`}</li>`;
  };
  const teamRows = () => `<ul class="rows">${D.teams.map(t => `<li><a href="team.html?t=${t.id}"><b>${t.name}</b><span>${t.coach || 'Ask Coach Ray'}</span>${t.need.length ? '<em>Open spots</em>' : ''}</a></li>`).join('')}</ul>`;
  const rules = e => `<section class="three-rules">${edge(e)}<div class="skyfield"><div class="wrap"><h2>How Ray picks a team</h2><ol class="rules"><li>Good person</li><li>Team first</li><li>Softball skills</li></ol><p class="lead">In that order. He says teams that skip one of the three fall apart.</p><a class="btn" href="training.html">How we train</a></div></div></section>`;
  const evTable = s => `<div class="ev"><h3>${s.team} <span>${s.season}</span></h3><ol>${s.ev.map(e => `<li><time>${e[0]}</time><div><b>${e[1]}</b>${e[2] ? `<span>${e[2]}</span>` : ''}</div>${e[3] ? `<em>${e[3]}</em>` : ''}</li>`).join('')}</ol></div>`;

  /* ---------- pages ---------- */
  const P = {};
  P.home = () => {
    const total = years.reduce((n, y) => n + D.classes[y].length, 0);
    const summer = [['14u-blue-world-series', '14U Blue', 'Silver Division champions at the Softball World Series in Virginia Beach.'], ['14u-white-fpn-nationals', '14U White', 'Third at Fastpitch Nation nationals, and 36-23 on the season.'], ['18u-elite-lineup', '18U Elite', 'Played six at New England\'s Finest and won all six.']];
    return `<div class="hero">${wavePic('hero')}${ride('', 'Go Tsunami!')}<h1 class="sr">Go Tsunami! East Coast Tsunami Softball</h1>
      <img class="crew" src="img/team-14u-white.webp" alt="Ten Tsunami players standing arm in arm in white stars jerseys" width="1006" height="486">${foamPic}</div>
    <div class="hero-under"><div class="wrap"><p class="say">Girls travel softball in northern New Jersey since 2004. Seven teams from 10U to 18U Gold, plus 23U for the ones who are not ready to stop.</p>
      <div class="ask"><h2>How old is your player?</h2>${ageRow()}</div></div></div>
    <section id="spots" class="spots wrap lo"><div class="finder"></div><p class="small-note">Open spots are from the club's 2026 to 2027 tryout page. Private tryouts are by appointment.</p></section>

    <section class="set lo">${edge('to-sky')}<div class="skyfield"><div class="wrap"><h2>Every class is a wave</h2><p class="lead">These are the players and the colleges they picked, class by class. The bigger the class, the bigger the wave. Tap&nbsp;one.</p></div><div class="waves"></div></div>
      <div class="deep"><div class="wrap"><div class="classbox"></div><a class="btn pale" href="college.html">All ${total} names, 2012 to 2027</a></div></div></section>

    <section class="back lo">${edge('curls-light')}<div class="lightfield"><div class="wrap"><h2>Then they come back</h2><p class="lead">They grow up here, go play in college, and come home to coach the next group. Ray calls it the circle of life.</p>
      <div class="pairs">${D.back.map(b => `<article class="pair"><div class="was"><img src="img/${b.then}.webp" alt="${b.name} as a Tsunami player" width="280" height="350" loading="lazy"><div><h3>${b.name}</h3><p class="cl">${b.thenCap}</p><p>${b.then2}</p></div></div><figure><img src="img/${b.now}.webp" alt="${b.nowAlt}" width="900" height="702" loading="lazy">${b.nowCap ? `<figcaption>${b.nowCap}</figcaption>` : ''}</figure><p class="now">${b.line}</p></article>`).join('')}</div>
      <p class="also"><b>Brooklyn Stout</b>, class of 2025, helps coach 14U Futures. <b>Deanna DuBois</b> and <b>Caitlin Mullin</b> from the 23U team help coach 18U Gold.</p>
      <figure class="wideshot">${pic('gold-and-futures-practice')}<figcaption>A 100 degree night in 2016. The 18U Gold players practiced and scrimmaged with the 14U team.</figcaption></figure></div></div></section>

    <section class="summer">${edge('to-white')}<div class="wrap"><h2>Last summer</h2><div class="three">${summer.map(r => `<a class="shot" href="schedule.html">${pic(r[0])}<h3>${r[1]}</h3><p>${r[2]}</p></a>`).join('')}</div><a class="btn" href="schedule.html">Schedules and titles since 2013</a></div></section>
    <section class="teams-strip lo">${edge('roll-royal')}<div class="royalfield"><div class="wrap"><h2>The 2026 to 2027 teams</h2>${teamRows()}</div></div></section>${rules('curls-sky')}`;
  };

  P.teams = () => crewHead('Our teams', 'team-elite-night', 694, 585, 'Eleven Tsunami Elite players in dark jerseys at the TNT Rising showcase', 'night') + sub('Seven teams from 10U to 18U Gold for 2026 to 2027, plus 23U Gold. Players come from Essex, Bergen, Morris, Sussex, Hudson and Passaic counties.') +
    `<div class="wrap tgrid">${['18u-gold-mullen', '16u-elite', '18u-gold-romano', '14u-futures', '14u-black', '12u-blue', '10u-white', '23u-gold'].map(team).map(t => { const n = players.filter(p => p.team === t.id).length; return `<a class="tcard" href="team.html?t=${t.id}">${t.photo ? `<div class="tpic">${pic(t.card || t.photo, t.cap)}</div>` : t.id === '18u-gold-romano' ? `<div class="tpic trio">${['vianna-arrington-phillips', 'olivia-marricone', 'marlie-bass'].map(x => `<img src="img/players/${x}.webp" alt="" width="360" height="450" loading="lazy">`).join('')}</div>` : `<div class="tpic tnum" aria-hidden="true">${t.age}</div>`}<h2>${t.name}</h2><p>${t.coach ? 'Coach ' + t.coach : 'Ask Coach Ray about this team'}</p><p class="mini">${[n ? n + ' players' : '', t.need.length ? '<em>Open spots</em>' : ''].filter(Boolean).join('')}</p></a>`; }).join('')}</div>`;

  P.team = () => {
    const t = team(Q.get('t')) || team('18u-gold-romano'), L = players.filter(p => p.team === t.id); document.title = t.name + ' | East Coast Tsunami Softball';
    const S = { '18u-gold-romano': ['fall-gold', 'summer-gold'], '18u-gold-mullen': ['summer-elite'], '16u-elite': ['summer-14w'] }[t.id] || [];
    return `${t.cut ? crewHead(t.name, t.cut, t.cutw, t.cuth, t.name) : `<div class="teamtop">${pageHead(t.name)}</div>`}
    <div class="wrap teaminfo"><div><h2>${t.coach ? 'Coach ' + t.coach : 'Ask Coach Ray about this team'}</h2>${(t.staff || []).map(s => `<p>${s}</p>`).join('')}${t.need.length ? '' : `<p>No open spots posted right now. Ray sets up private workouts, so <a href="tryouts.html?age=${t.age}">ask about one</a>.</p>`}</div>
      ${t.need.length ? `<div class="openbox">${diamond(t.need)}<div><h3>Open spots</h3><p>${t.needText}</p><a class="btn" href="${sms(`Hi Coach Ray, I would like to ask about ${t.name}. My daughter plays `)}">Text Ray</a></div></div>` : ''}</div>
    ${L.length ? `<section class="wrap"><h2>Roster</h2><ul class="pgrid${L.some(p => p.photo) ? '' : ' tees'}">${L.map(pcard).join('')}</ul></section>` : ''}
    ${t.photo ? `<figure class="wrap teamshot">${pic(t.photo, t.cap)}<figcaption>${t.cap}</figcaption></figure>` : ''}
    ${t.id === '23u-gold' ? `<section class="wrap"><h2>Who plays 23U</h2><p class="lead">College players and recent grads who came through Tsunami and still want to play. Past 23U rosters include players from Scranton, Bentley, Saint Michael's, Montclair State, Fairleigh Dickinson, Haverford and Stockton.</p><a class="btn" href="college.html">See the college classes</a></section>` : ''}
    ${S.length ? `<section class="wrap"><h2>2026 tournaments</h2>${S.map(id => evTable(D.schedules.find(s => s.id === id))).join('')}</section>` : ''}
    <section class="wrap"><h2>Other teams</h2><div class="chips">${D.teams.filter(x => x !== t).map(x => `<a href="team.html?t=${x.id}">${x.name}</a>`).join('')}</div></section>`;
  };

  P.players = () => pageHead('Players', 'For college coaches. Our 16U and 18U players, with positions and grad year. Tap a player for her page.') +
    `<div class="wrap board"><div class="ages" role="group" aria-label="Grad year"><button data-g="" aria-pressed="true">All years</button>${[2027, 2028, 2029, 2030].map(y => `<button data-g="${y}" aria-pressed="false">${y}</button>`).join('')}</div>
      <div class="ages" role="group" aria-label="Position">${[['', 'Any position'], ['P', 'Pitcher'], ['C', 'Catcher'], ['IF', 'Infield'], ['OF', 'Outfield']].map((x, i) => `<button data-pos="${x[0]}" aria-pressed="${!i}">${x[1]}</button>`).join('')}</div><p class="count" aria-live="polite"></p><div id="board"></div>
      <a class="btn" href="${sms('Hi Ray, I coach college softball and would like to talk about one of your players.')}">Text Ray about a player</a></div>`;

  P.player = () => {
    const p = players.find(x => x.slug === Q.get('p') && !x.young) || players[0], t = team(p.team), first = esc(p.name.split(' ')[0]); document.title = p.name + ' | East Coast Tsunami Softball';
    const mates = players.filter(x => x.team === p.team && x !== p).sort((a, b) => (b.photo || 0) - (a.photo || 0)).slice(0, 6);
    return `<div class="ptop">${wavePic('page')}</div>
      <div class="wrap pmain"><div class="pbig">${p.photo ? `<img src="img/players/${p.slug}.webp" alt="${esc(p.name)}" width="320" height="400">` : jersey(p)}</div>
      <div class="pbody"><h1>${esc(p.name)}</h1><p class="pline">${p.pos}</p>${p.commit ? `<p class="commit">Committed to ${esc(p.commit)}</p>` : ''}<dl><div><dt>Class</dt><dd>${p.year}</dd></div><div><dt>Number</dt><dd>${p.no}</dd></div><div><dt>Team</dt><dd><a href="team.html?t=${t.id}">${t.name}</a></dd></div>${p.major ? `<div><dt>Wants to study</dt><dd>${p.major}</dd></div>` : ''}</dl></div></div>
      <div class="wrap pmore">${p.note ? `<div class="cnote"><h2>Coach's note</h2><p>${p.note}</p></div>` : ''}${p.honors ? `<div><h2>Honors</h2><ul class="honors">${p.honors.map(h => `<li>${h}</li>`).join('')}</ul></div>` : ''}
      <div><h2>Want to see ${first} play?</h2><p>Go through Coach Ray Romano for video and the team's schedule, or look the team up on <a href="${D.recruits}" rel="noopener">SportsRecruits</a>.</p><a class="btn" href="${sms(`Hi Ray, I coach college softball and would like to talk about ${p.name}, class of ${p.year}.`)}">Text Ray about ${first}</a></div>
      <div class="lately"><h2>${t.name} lately</h2><ul>${D.lately[t.id].map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul><a href="team.html?t=${t.id}">Team page and tournaments</a></div></div>
      <section class="wrap"><h2>More from ${t.name}</h2><ul class="pgrid more${mates.some(m => m.photo) ? '' : ' tees'}">${mates.map(pcard).join('')}</ul><a class="btn" href="players.html">All players</a></section>`;
  };

  P.college = () => {
    const n = years.reduce((s, y) => s + D.classes[y].length, 0);
    return pageHead('Where they went', `${n} Tsunami players and the schools they picked, from 2012 to 2027. Plenty went to play softball. Some went for the books, and they count too. Tap a class.`) +
      `<section class="set flat lo"><div class="skyfield"><div class="waves"></div></div><div class="deep"><div class="wrap"><div class="classbox"></div></div></div></section>
      <section class="after">${edge('curls-white')}</section><section class="wrap finda"><h2>Look someone up</h2><label class="sr" for="who">Name or college</label><input id="who" type="search" placeholder="Name or college" autocomplete="off"><div id="hits" aria-live="polite"></div>
      <p class="small-note">From the club's College Bound page, its commitment announcements and its SportsRecruits commit list.</p></section>`;
  };

  P.schedule = () => pageHead('Schedule', 'Our tournaments for the summer and fall of 2026. The 2027 schedule goes up when it is set.') +
    `<div class="wrap"><div class="ages pick2" role="group" aria-label="Pick a schedule">${D.schedules.map((s, i) => `<button data-s="${s.id}" aria-pressed="${!i}"><b>${s.team}</b><span>${s.season}</span></button>`).join('')}</div><div id="ev"></div></div>
    <section class="titles lo">${edge('roll-royal')}<div class="royalfield"><div class="wrap"><h2>Titles and top finishes</h2>${D.titles.map(([y, L]) => `<div class="ty"><h3>${y}</h3><ul>${L.map(r => `<li${r[2] ? ' class="ph"' : ''}>${r[2] ? `<button class="zoom" aria-label="Open photo: ${esc(r[0] + ', ' + r[1])}">${pic(r[2], r[0] + ', ' + r[1])}</button>` : ''}<div><b>${r[0]}</b><span>${r[1]}</span></div></li>`).join('')}</ul></div>`).join('')}<p class="small-note">Elite also won the Blue Chip Northeast National in Jackson, NJ. These are highlights the club has posted, not full season records.</p></div></div></section>`;

  P.tryouts = () => pageHead('Tryouts', 'Summer tryouts are done, and the last few spots are filled by private tryout. Pick an age to see what each team is looking for.') +
    `<section id="spots" class="spots wrap">${ageRow()}<div class="finder"></div></section>
    <section class="formsec">${edge('roll-navy')}<div class="deep"><div class="wrap narrow"><h2>Ask for a private tryout</h2>${form('tryout', [['Player first name', 'text', 'pf'], ['Player last name', 'text', 'pl'], ['Graduation year', 'select', 'gy', ['2027', '2028', '2029', '2030', '2031', '2032', '2033', '2034', '2035', '2036', '2037']], ['Age group', 'select', 'ag', AGES], ['Positions', 'pick', 'po', ['P', 'C', '1B', '2B', 'SS', '3B', 'OF']], ['Last club team', 'text', 'ct', null, 1], ['Parent or guardian name', 'text', 'gn'], ['Parent email', 'email', 'ge'], ['Parent cell', 'tel', 'gt'], ['Anything Ray should know', 'area', 'nt', null, 1]], 'Send request')}</div></div></section>
    <section class="after">${edge('curls-white')}</section><section class="wrap facts"><h2>How summer tryouts work</h2><div class="cols"><div><h3>When</h3><p>For this season they ran on weeknights from July 20 to August 4, 2026. Check in was at 5:30.</p></div><div><h3>Where</h3><p>Montclair State University Softball Stadium, Yogi Berra Drive, Little Falls, NJ 07424, near the main entrance off Normal Avenue.</p></div><div><h3>Bring</h3><p>Extra water and regular cleats.</p></div></div></section>`;

  P.coaches = () => pageHead('Coaches', 'Parents, former college players, and players who grew up in this club.') +
    `<div class="wrap"><ul class="staff">${D.staff.filter(s => s.photo).map(s => `<li><img src="img/staff/${slug(s.name)}.webp" alt="${s.name}" width="400" height="400" loading="lazy"><b>${s.name}</b><span>${s.role}</span>${s.alum ? `<em>Tsunami class of ${s.alum}</em>` : ''}</li>`).join('')}</ul>
      <ul class="names light">${D.staff.filter(s => !s.photo).map(s => `<li><b>${s.name}</b><span>${s.role}${s.alum ? `<i>Tsunami class of ${s.alum}</i>` : ''}</span></li>`).join('')}</ul></div>
    <section class="wrap"><h2>Board of directors</h2>${names(D.board, 'light')}</section>
    <section class="formsec">${edge('roll-navy')}<div class="deep"><div class="wrap narrow"><h2>Coach with us</h2><p class="lead">The club keeps growing and needs head coaches for new teams and assistants for the ones we have. Some of our coaches are parents and some are paid former players.</p>${form('coach', [['First name', 'text', 'cf'], ['Last name', 'text', 'cl'], ['Email', 'email', 'ce'], ['Which teams interest you?', 'pick', 'cg', ['10U', '12U', '14U', '16U and 18U']], ['Your playing and coaching experience', 'area', 'cx']], 'Send application')}</div></div></section>`;

  P.training = () => photoHead('Training', 'montana-fouts-clinic', 'Our players with Montana Fouts at the clinic we hosted in Parsippany, August 31, 2024.', `<h2>Three things, from day one</h2><ol class="list3"><li><b>Speed and strength</b><span>One of the three areas Ray works on from the first day. In the winter of 2015 his 12U team started with Parisi Speed School.</span></li><li><b>Softball skills</b><span>Every practice has a purpose. Coaches put hitters and fielders in tough spots, so games feel slower.</span></li><li><b>Mental skills</b><span>A bad Saturday does not decide Sunday. Players learn how to come back the next morning and win.</span></li></ol>`) + `
    <section class="wrap"><h2>Private workouts</h2><p class="lead">Ray can arrange a private workout around what your player needs. Tell him her age, her position and what she wants to work on.</p><a class="btn" href="${sms('Hi Coach Ray, I would like to ask about a private workout. My daughter is ')}">Text Ray to set one up</a></section>
    <figure class="wrap teamshot">${pic('gold-and-futures-practice')}<figcaption>18U Gold and 14U Futures at practice together, 2016. Younger players learn by working next to older ones.</figcaption></figure>
    <section class="clin">${edge('roll-light')}<div class="lightfield"><div class="wrap"><h2>Clinics we have hosted</h2><p class="lead">Montana Fouts came to Smith Field Park in Parsippany on August 31, 2024, for a Diamonds in the Dirt all skills clinic with college coaches. The club also ran a winter camp with Monica Abbott.</p><div class="three duo">
      <div class="shot">${pic('catching-clinic')}<h3>Jaime Wolbach</h3><p>Tsunami catching clinic, 2023. Our catchers worked indoors in full gear.</p></div>
      <div class="shot">${pic('catching-clinic-young')}<h3>The younger catchers</h3><p>Same clinic, 2023.</p></div></div><p class="lead">Want to hear about the next one? Text Ray at <a href="tel:${D.tel}">${D.phone}</a>.</p></div></div></section>`;

  P.hof = () => pageHead('Hall of Fame', 'Started in 2012 for players who gave this club their whole high school career, on the field and off it.') +
    `<div class="wrap hof">${D.hof.map(([y, L]) => `<section><h2>${y}</h2><ul class="hl">${L.map(a => `<li>${a[2] ? `<img src="img/alumni/${slug(a[0])}.webp" alt="${esc(a[0])}" width="280" height="350" loading="lazy">` : `<svg viewBox="8 -14 128 132" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="wv">${ART.breaker}</g></svg>`}<div><b>${esc(a[0])}</b>${a[1] ? `<span>${a[1]}</span>` : ''}</div></li>`).join('')}</ul></section>`).join('')}</div>
    <section class="reqs">${edge('roll-sky')}<div class="skyfield"><div class="wrap"><h2>What it takes</h2><ul class="honors"><li>At least four years in a row with the club, starting freshman year</li><li>A high school senior on an 18U team</li><li>Never suspended from an 18U team</li><li>A letter from an 18U coach on her sportsmanship, character and play</li></ul><p class="lead"><b>Lifetime Achievement</b> means she played all her club softball here, from 12U on. <b>Academic Honors</b> means a B average or better into senior year.</p></div></div></section>`;

  P.photos = () => pageHead('Photos', 'Medals, clinics, rain days and one very good sunset. Tap a photo to see it full size.') + ['2026', '2025', '2024', 'Earlier'].map(g => `<section class="wrap"><h2>${g}</h2><div class="wall">${D.photos.filter(p => p[4] === g).map(p => `<button class="zoom" style="--r:${(p[1] / p[2]).toFixed(3)}">${pic(p[0])}<span>${p[3]}</span></button>`).join('')}</div></section>`).join('');

  P.news = () => pageHead('News') + `<div class="wrap newsl">${D.news.map(n => `<article class="${n[3] ? 'ph' : ''}">${n[3] ? pic(n[3]) : ''}<div><time>${n[0]}</time><h2>${n[1]}</h2><p>${n[2]}</p><a href="${n[4]}">${n[5]}</a></div></article>`).join('')}</div>`;

  P.about = () => photoHead('The club', 'gold-tunnels-to-towers', '18U Gold at Tunnel to Towers, 2023.', `<p class="say">Jimmy Castelli and Mark Malanga started East Coast Tsunami in 2004. More than 20 years later it is still a non-profit, still run by coaches and parents.</p><ul class="list3 plain"><li><b>Who plays here</b><span>Girls from Essex, Bergen, Morris, Sussex, Hudson and Passaic counties, from 10U through 18U Gold, and 23U after that.</span></li><li><b>What we want for them</b><span>Hard competition in a good place to spend it, so they are confident and ready when college coaches come to watch.</span></li><li><b>Where they play</b><span>USSSA and USA Softball championships, plus college showcases from Massachusetts to Florida.</span></li></ul>`) + `
    ${rules('roll-sky')}<section class="after">${edge('to-white')}</section>
    <section class="wrap boardsec"><h2>Board of directors</h2>${names(D.board, 'light')}</section>`;

  P.contact = () => pageHead('Contact', 'Text is fastest. Ray is the president and works with every team as player development coach.') +
    `<section class="wrap reach"><img src="img/staff/ray-romano.webp" alt="Ray Romano in a USA Softball cap with red, white and blue face paint" width="363" height="363"><div><h2>Ray Romano</h2><p>President, East Coast Tsunami Softball</p><p class="num"><a href="tel:${D.tel}">${D.phone}</a></p><p><a href="mailto:${D.email}">${D.email}</a></p><div class="row"><a class="btn" href="${sms('Hi Coach Ray, ')}">Text Ray</a><a class="btn line" href="tel:${D.tel}">Call</a></div></div></section>
    <section class="wrap cols"><div><h3>Summer tryouts</h3><p>Montclair State University Softball Stadium, Yogi Berra Drive, Little Falls, NJ 07424</p></div><div><h3>Rosters and video</h3><p>College coaches can see every team on <a href="${D.recruits}" rel="noopener">SportsRecruits</a>.</p></div><div><h3>Day to day</h3><p>Medals and team photos go up on <a href="${D.fb}" rel="noopener">Facebook</a> first.</p></div></section>
    <section class="formsec">${edge('roll-navy')}<div class="deep"><div class="wrap narrow"><h2>Send a note</h2>${form('note', [['Your name', 'text', 'nn'], ['Email', 'email', 'nm'], ['Message', 'area', 'nx']], 'Send')}</div></div></section>`;

  /* ---------- forms (sample: nothing is sent) ---------- */
  function form(id, F, label) {
    return `<form id="${id}" novalidate>${F.map(([l, k, n, o, opt]) => {
      const f = id + '-' + n, r = opt ? '' : ' required', t = l + (opt ? ' <i>optional</i>' : '');
      if (k === 'pick') return `<fieldset class="full"><legend>${l}</legend><div class="picks">${o.map(x => `<label><input type="checkbox" name="${n}" value="${x}"><span>${x}</span></label>`).join('')}</div></fieldset>`;
      if (k === 'select') return `<p><label for="${f}">${t}</label><select id="${f}" name="${n}"${r}><option value="">Choose</option>${o.map(x => `<option>${x}</option>`).join('')}</select></p>`;
      if (k === 'area') return `<p class="full"><label for="${f}">${t}</label><textarea id="${f}" name="${n}" rows="4"${r}></textarea></p>`;
      return `<p><label for="${f}">${t}</label><input id="${f}" name="${n}" type="${k}"${r}></p>`;
    }).join('')}<p class="err full" role="alert" hidden>Please fill in the boxes outlined in red.</p><div class="full"><button class="btn pale" type="submit">${label}</button><p class="small-note">Sample form. Nothing is sent from this page.</p></div></form><div class="done" id="${id}-done" tabindex="-1" hidden></div>`;
  }
  function wireForms() {
    $$('form').forEach(f => {
      const ag = $('[name=ag]', f), gy = $('[name=gy]', f); if (ag && AGES.includes(Q.get('age'))) ag.value = Q.get('age');
      f.addEventListener('submit', e => {
        e.preventDefault(); let bad = null;
        $$('[required]', f).forEach(i => { const x = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('bad', x); i.setAttribute('aria-invalid', x); if (x && !bad) bad = i; });
        $('.err', f).hidden = !bad; if (bad) { bad.focus(); return; }
        const d = $('#' + f.id + '-done'), po = $$('[name=po]:checked', f).map(x => x.value).join(', '); f.hidden = true; d.hidden = false;
        d.innerHTML = (f.id === 'tryout' ? `<h3>That is all Ray needs</h3><p>${esc($('[name=pf]', f).value)}, class of ${esc(gy.value)}, ${esc(ag.value)}${po ? ', ' + po : ''}. On the real site this goes to Ray and he texts you a time.</p>` : `<h3>Got it</h3><p>On the real site this goes straight to Ray.</p>`) + '<p class="small-note">This is a sample site. Nothing was sent.</p>'; d.focus();
      });
    });
  }

  /* ---------- full size photos ---------- */
  function wireZoom() {
    const Z = $$('.zoom'); if (!Z.length) return;
    const box = document.createElement('div'); box.className = 'lb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo');
    box.innerHTML = '<button class="x">Close</button><figure><img src="img/logo.webp" alt=""><figcaption></figcaption></figure><div class="lbn"><button class="pv">Previous</button><button class="nx">Next</button></div>'; document.body.append(box);
    let i = 0, last; const show = k => { i = (k + Z.length) % Z.length; const im = $('img', Z[i]); $('img', box).src = im.src; $('img', box).alt = im.alt; $('figcaption', box).textContent = im.alt; };
    const shut = () => { box.hidden = true; document.body.classList.remove('lock'); if (last) last.focus(); };
    Z.forEach((z, k) => z.addEventListener('click', () => { last = z; show(k); box.hidden = false; document.body.classList.add('lock'); $('.x', box).focus(); }));
    $('.x', box).onclick = shut; $('.pv', box).onclick = () => show(i - 1); $('.nx', box).onclick = () => show(i + 1); box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'FIGURE') shut(); });
    document.addEventListener('keydown', e => { if (box.hidden) return; if (e.key === 'Escape') shut(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
  }

  /* ---------- start ---------- */
  document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a>${header()}<main id="main" class="pg-${page}">${(P[page] || P.home)()}</main>${footer()}`;
  const lastEl = $('main').lastElementChild;
  if (!lastEl.classList.contains('formsec')) { const e = page === 'home' ? 'to-navy' : $('main .edge.big') ? 'curls-navy' : 'roll-navy'; if (e !== 'roll-navy') lastEl.classList.add('lo'); $('footer').insertAdjacentHTML('afterbegin', edge(e)); }
  const sheet = $('#sheet'), mb = $('.menu');
  const open = v => { sheet.hidden = !v; mb.setAttribute('aria-expanded', v); document.body.classList.toggle('lock', v); (v ? $('.close') : mb).focus({ preventScroll: true }); };
  mb.onclick = () => open(true); $('.close').onclick = () => open(false); document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) open(false); });
  if ($('.finder')) finder($('.finder'));
  if ($('.waves')) setOfWaves($('.waves'), y => { $('.classbox').innerHTML = classList(y); });
  if ($('#board')) {
    let g = '', ps = ''; const grp = { IF: ['1B', '2B', '3B', 'SS', 'INF'], OF: ['OF', 'CF', 'LF', 'RF'], P: ['P'], C: ['C'] }, all = players.filter(p => p.year).sort((a, b) => (b.photo || 0) - (a.photo || 0) || a.year - b.year);
    const draw = () => { const L = all.filter(p => (!g || p.year === +g) && (!ps || p.pos.split(', ').some(x => grp[ps].includes(x)))); const A = L.filter(p => p.photo), B = L.filter(p => !p.photo); $('#board').innerHTML = (A.length ? `<ul class="pgrid">${A.map(pcard).join('')}</ul>` : '') + (B.length ? `<ul class="pgrid tees">${B.map(pcard).join('')}</ul>` : ''); $('.count').textContent = L.length === 1 ? '1 player' : L.length + ' players'; };
    $$('[data-g]').forEach(b => { b.onclick = () => { g = b.dataset.g; $$('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; });
    $$('[data-pos]').forEach(b => { b.onclick = () => { ps = b.dataset.pos; $$('[data-pos]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; }); draw();
  }
  if ($('#who')) {
    const all = years.flatMap(y => D.classes[y].map(a => [a[0], a[1], 'Class of ' + y])).reverse();
    $('#who').addEventListener('input', () => { const q = $('#who').value.trim().toLowerCase(), L = q ? all.filter(a => (a[0] + ' ' + a[1]).toLowerCase().includes(q)) : []; $('#hits').innerHTML = q ? (L.length ? names(L, 'light') : '<p>Nobody by that name or school yet.</p>') : ''; });
  }
  if ($('#ev')) { const draw = id => { $$('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === id)); $('#ev').innerHTML = evTable(D.schedules.find(s => s.id === id)); }; $$('[data-s]').forEach(b => { b.onclick = () => draw(b.dataset.s); }); draw('fall-gold'); }
  wireForms(); wireZoom(); fitRides(); if (document.fonts) document.fonts.ready.then(fitRides);
  let tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(fitRides, 120); });
})();

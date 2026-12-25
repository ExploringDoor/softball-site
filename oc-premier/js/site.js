/* OC Premier Baseball sample site: page rendering, the season crate, sample forms. No network calls. */
(function () {
  'use strict';
  const D = window.OCP, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const page = document.body.dataset.page, Q = new URLSearchParams(location.search);
  const usd = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ---------- what can go in the crate */
  const CAT = {};
  const put = (id, group, name, detail, price, sticker) => { CAT[id] = { id, group, name, detail, price, sticker }; };
  D.hs.events.forEach(e => put(e[0], 'hs', e[1], e[2] || '', null, 'Game'));
  put('y-12', 'youth', '12U team', 'Ask about the season fee', null, '12U');
  put('y-13', 'youth', '13U team, spring season', 'January to May 31', D.youth.season, '13U');
  put('y-14', 'youth', '14U team, spring season', 'January to May 31', D.youth.season, '14U');
  D.camp.weeks.forEach(w => put(w.id, 'camp', 'Summer camp, ' + w.town, '2027 dates to come, ' + w.place, D.camp.price, 'Camp'));
  D.lessons.packs.forEach(p => put(p.id, 'les', p.n + ' lessons', '30 minutes each, hitting or infield', p.price, p.n + ' pack'));

  const store = key => ({
    get() { try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } },
    set(v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    toggle(id) { const v = this.get(); this.set(v.includes(id) ? v.filter(x => x !== id) : v.concat(id)); }
  });
  const crate = store('ocp.crate'), list = store('ocp.players'), kidStore = store('ocp.campers');
  const crateIds = () => crate.get().filter(id => CAT[id]);
  const kids = () => Math.min(4, Math.max(1, +kidStore.get()[0] || 1));
  const things = n => n + (n === 1 ? ' thing' : ' things');
  // one youth team at a time, and no campers left over once camp comes out
  function flip(id) {
    const on = crate.get().includes(id);
    if (!on && CAT[id].group === 'youth') crate.set(crate.get().filter(x => !CAT[x] || CAT[x].group !== 'youth'));
    crate.toggle(id);
    if (!crateIds().some(x => CAT[x].group === 'camp')) kidStore.set([]);
  }

  function slipLines() {
    const ids = crateIds(), L = [], of = g => ids.filter(i => CAT[i].group === g);
    const hs = of('hs'), c = of('camp'), k = kids(), weeks = c.length * k;
    if (hs.length) L.push({ n: 'Nike uniform package', p: D.hs.uniform }, { n: 'High school annual fee', p: D.hs.admin });
    hs.forEach(i => L.push({ id: i, n: CAT[i].name, t: 'per event' }));
    of('youth').forEach(i => { L.push({ id: i, n: CAT[i].name, p: CAT[i].price, t: 'ask' }, { n: 'Nike gear package', p: D.youth.gear }); });
    c.forEach(i => L.push({ id: i, n: CAT[i].name + (k > 1 ? ', ' + k + ' campers' : ''), p: CAT[i].price * k }));
    if (weeks > 1) L.push({ n: '10 percent off after the first camp week', p: -(weeks - 1) * D.camp.price * 0.1 });
    of('les').forEach(i => L.push({ id: i, n: CAT[i].name, p: CAT[i].price }));
    return { L, total: L.reduce((s, x) => s + (x.p || 0), 0), open: L.some(x => !x.p), events: hs.length > 0 };
  }
  const tally = () => { const n = crateIds().length, s = slipLines(); return things(n) + (s.total ? ', ' + usd(s.total) + (s.open ? ' so far' : '') : ''); };

  /* ---------- small pieces */
  const DARK = { home: 1, camp: 0, hs: 0, youth: 0, lessons: 1, alumni: 1, grove: 0, duran: 1, melton: 1, kemp: 0, crate: 0, tree: 0, blossom: 1, truck: 0, jason: 0 };
  const lab = (art, inner, cls, tag, attr) => `<${tag || 'div'} class="lab ${DARK[art] ? '' : 'lt'} ${cls || ''}" style="background-image:url(img/art/label-${art}.svg)" ${attr || ''}>${inner || ''}</${tag || 'div'}>`;
  const mini = art => lab(art, `<img class="pm" src="img/${DARK[art] ? 'logo-jersey' : 'logo'}.svg" alt="" width="562" height="300">`, 'mini', 'div', 'aria-hidden="true"');
  const band = (h, p, art) => `<div class="band pine nails"><div class="wrap"><div><h1>${h}</h1><p>${p}</p></div>${mini(art)}</div></div>`;
  // an orange with the packer's sticker on it
  const fruit = t => `<span class="num ${String(t).length > 2 ? 'wd' : ''}"><i><img src="img/art/p.svg" alt="" width="300" height="300">${t}</i></span>`;
  // a full crate, stickered fruit in front: percent from the left, then up from the bottom
  const HEAP = [[0.5, 36.5], [16.5, 36], [32.5, 36.500], [48.500, 36], [64.500, 36.500], [80.500, 36], [8.500, 49], [24.500, 49.500], [40.500, 49], [56.500, 49.500], [72.500, 49], [16.500, 64], [32.500, 64.500], [48.500, 64], [64.500, 64.500]];
  const crateFull = (stickers, label, cls) => `<div class="cf ${cls || ''}">${HEAP.map((p, i) => `<span class="cf-o" style="left:${p[0]}cqw;bottom:${p[1]}cqw;z-index:${20 - i}">${stickers[i] ? fruit(stickers[i]) : '<span class="num"></span>'}</span>`).join('')}<div class="cf-f pine nails"><div class="cf-l">${label}</div></div></div>`;
  const SIZE = { 'hs-2023-outfield': [1322, 832], 'hs-2023-ballpark': [1326, 794], 'hs-2022-sky': [1194, 804], '14u-ncs-2024': [1194, 824], '14u-xtreme-2020': [978, 664], 'camp-2023': [1194, 704], 'youth-2024': [716, 700], '13u-xtreme-oct-2018': [640, 502], '13u-xtreme-nov-2018': [640, 480], 'hs-line-2018': [1420, 606] };
  const CAP = Object.fromEntries(D.photos);
  const img = (id, eager) => `<img src="img/${id}.webp" alt="${CAP[id]}" width="${SIZE[id][0]}" height="${SIZE[id][1]}" ${eager ? '' : 'loading="lazy"'}>`;
  const photo = (id, cls, eager) => `<figure class="${cls || ''}"><button class="ph" type="button" data-ph="${id}" aria-label="Enlarge photo: ${CAP[id]}">${img(id, eager)}</button><figcaption>${CAP[id]}</figcaption></figure>`;
  const addBtn = (id, off) => `<button class="btn" type="button" data-add="${id}" data-off="${off}"></button>`;
  const crateIcon = '<svg viewBox="0 0 24 22" aria-hidden="true"><circle cx="7.500" cy="6" r="4" fill="#F28718"/><circle cx="16.500" cy="6" r="4" fill="#F28718"/><circle cx="12" cy="4.500" r="4" fill="#FA9F30"/><path d="M1 8h22v3.600H1zM1 12.600h22v3.600H1zM1 17.200h22V21H1z" fill="#E6C089"/></svg>';
  const hlBlock = h => `<div class="hl"><h3>${h[0]}</h3><p class="m">${[h[1], h[2]].filter(Boolean).join('. ')}</p><ul>${h[3].map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const F = (l, a) => `<label class="f">${l}<input ${/type=/.test(a || '') ? '' : 'type="text"'} autocomplete="off" ${a || ''}></label>`;
  const S = (l, o, a) => `<label class="f">${l}<select ${a || ''}>${o.map(x => `<option>${x}</option>`).join('')}</select></label>`;
  const T = (l, a) => `<label class="f">${l}<textarea ${a || ''}></textarea></label>`;
  const parentF = `<div class="g2">${F('Parent name', 'required name="parent"')}${F('Best phone or email', 'required name="reach"')}</div>`;
  const doneBox = (title, msg) => `<div class="done" hidden tabindex="-1"><h3>${title}</h3><p>${msg}</p><p class="samp">This is a sample site, so nothing was sent. To reach Jason today, call ${D.phone}.</p></div>`;
  const form = (id, inner, btn, title, msg) => `<div data-formwrap><form class="form" data-sample id="${id}">${inner}<button class="btn" type="submit">${btn}</button><p class="samp" style="margin:12px 0 0">Sample form. Nothing is sent.</p></form>${doneBox(title, msg)}</div>`;
  const priceRow = (n, s, p) => `<li><span>${n}<br><span class="small">${s}</span></span><b>${p}</b></li>`;
  const ASK27 = '<p class="samp">Sample prices. Ask Jason for 2027.</p>';
  const youthPrices = `<ul class="price">${priceRow('Spring season, 13U and 14U', 'January to May 31', usd(D.youth.season))}${priceRow('Nike gear package', 'Two jerseys, practice shirt and game hat', usd(D.youth.gear))}</ul>${ASK27}`;
  const MENU = [['index.html', 'Home'], ['teams.html', 'Teams'], ['high-school.html', 'High school'], ['camps.html', 'Summer camp'], ['lessons.html', 'Lessons'], ['tryouts.html', 'Tryouts'], ['schedule.html', 'Season and titles'], ['players.html', 'College coaches'], ['alumni.html', 'Alumni'], ['news.html', 'News'], ['photos.html', 'Photos'], ['about.html', 'Coaches'], ['register.html', 'Pack your season'], ['contact.html', 'Contact']];

  /* ---------- season chart */
  const SEASON = [
    ['Youth spring season', 'teams.html', 'January to May 31', 1, 5], ['High school program', 'high-school.html', 'May 1 to December 31', 5, 12],
    ['Summer camp', 'camps.html', 'Two weeks in July 2025', 7, 7], ['Lessons', 'lessons.html', 'By appointment, in packs of 6 or 12', 1, 12, 1]
  ];
  const chart = () => {
    const m = new Date().getMonth() + 1;
    return `<div class="chart"><div class="mon" aria-hidden="true">${'JFMAMJJASOND'.split('').map((x, i) => `<span class="${i + 1 === m ? 'now' : ''}">${x}</span>`).join('')}</div>${SEASON.map(s => `<div class="crow"><div><a href="${s[1]}">${s[0]}</a><small>${s[2]}</small></div><a class="trk" href="${s[1]}" tabindex="-1" aria-hidden="true"><span class="bar ${s[5] ? 'dot' : ''}" style="left:${(s[3] - 1) / 12 * 100}%;width:${(s[4] - s[3] + 1) / 12 * 100}%"></span></a></div>`).join('')}</div>`;
  };

  const majors = () => `<div class="maj" tabindex="0" role="group" aria-label="Three big league alumni">${D.majors.map(m => `<article id="${m.id}">${lab(m.art, `<div class="t"><strong>${m.last}</strong><span>${m.hs}<br>Class of ${m.cls}</span></div>`)}<h3>${m.name}</h3><p><b>${m.big}</b></p><p>${m.extra}.</p><p class="small">${m.col}. ${m.sign}.</p></article>`).join('')}</div>`;

  const weekCards = () => `<div class="weeks">${D.camp.weeks.map(w => `<div class="wk"><h3>${w.place}</h3><p>${w.at}</p><p>Last posted week: ${w.last}.<br>2027 dates to come.</p>${addBtn(w.id, 'Put it in my crate, ' + usd(D.camp.price))}</div>`).join('')}</div>${ASK27}`;

  function opt(id) { const c = CAT[id]; return `<button class="opt" type="button" data-opt="${id}" aria-pressed="false"><span class="ic"></span><span><b>${c.name}</b>${c.detail ? `<small>${c.detail}</small>` : ''}</span><span class="p">${c.price ? usd(c.price) : ''}</span></button>`; }

  /* ---------- player labels: tap an orange, his label opens under the row */
  const GROUP = { Pitchers: ['RHP', 'LHP'], Catchers: ['C'], Infield: ['1B', '2B', '3B', 'SS', 'MIF', 'UT'], Outfield: ['OF', 'CF', 'RF'] };
  const XY = { P: [100, 137], C: [100, 194], '1B': [147, 124], '2B': [127, 96], SS: [73, 96], '3B': [53, 124], LF: [40, 62], CF: [100, 34], RF: [160, 62] };
  const SPOT = { RHP: ['P'], LHP: ['P'], C: ['C'], '1B': ['1B'], '2B': ['2B'], '3B': ['3B'], SS: ['SS'], MIF: ['2B', 'SS'], OF: ['LF', 'CF', 'RF'], CF: ['CF'], RF: ['RF'], UT: ['1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF'] };
  function field(a, b) {
    const one = SPOT[a] || [], two = (SPOT[b] || []).filter(x => !one.includes(x));
    const dot = k => { const [x, y] = XY[k], on = one.includes(k), al = two.includes(k); return on ? `<circle cx="${x}" cy="${y}" r="17" fill="#fff"/><circle cx="${x}" cy="${y}" r="14.500" fill="#F28718"/><path d="M${x - 8} ${y - 8}q3-4 8-4" stroke="#FFD890" stroke-width="3" fill="none" stroke-linecap="round"/><text x="${x}" y="${y + 5}">${k}</text>` : al ? `<circle cx="${x}" cy="${y}" r="13.500" fill="#fff"/><text x="${x}" y="${y + 4.500}">${k}</text>` : `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity=".55"/>`; };
    return `<svg class="fld" viewBox="0 0 200 212" aria-hidden="true"><path d="M100 186L4 90Q100 -74 196 90Z" fill="#C98A4B"/><path d="M100 180L12 90Q100 -58 188 90Z" fill="#3E8443"/><path d="M100 180L30 72Q42 48 60 34L100 180Z M100 180L84 22Q100 18 116 22Z M100 180L140 34Q158 48 170 72Z" fill="#4C9349"/><path d="M100 188L42 128Q100 52 158 128Z" fill="#C98A4B"/><path d="M100 170L65 135 100 100 135 135Z" fill="#4C9349"/><path d="M100 178L10 88M100 178L190 88" stroke="#fff" stroke-width="2.500"/><circle cx="100" cy="137" r="8" fill="#C98A4B"/><path d="M94 172h12v6l-6 5-6-5z" fill="#fff"/><path d="M61 135l4-4 4 4-4 4zM96 100l4-4 4 4-4 4zM131 135l4-4 4 4-4 4z" fill="#fff"/>${Object.keys(XY).filter(k => !one.includes(k)).map(dot).join('')}${one.map(dot).join('')}</svg>`;
  }
  const grid = rows => `<ul class="fg">${rows.map(r => `<li><button class="o" type="button" data-who="${slug(r[1])}" aria-expanded="false" aria-label="Number ${r[0]}, ${r[1]}">${fruit(r[0])}<span class="nm">${r[1]}</span><span class="ps">${r[3]}${r[4] ? ', ' + r[4] : ''}</span></button></li>`).join('')}</ul>`;
  const SIDE = { R: 'right', L: 'left', S: 'both ways' };
  function openWho(btn) {
    const ul = btn.closest('.fg'), was = btn.getAttribute('aria-expanded') === 'true';
    $$('.plab', ul).forEach(x => x.remove()); $$('[data-who]', ul).forEach(x => x.setAttribute('aria-expanded', 'false'));
    if (was) return;
    const r = D.roster.find(x => slug(x[1]) === btn.dataset.who), li = btn.closest('li'), all = $$(':scope > li', ul);
    const cols = getComputedStyle(ul).gridTemplateColumns.split(' ').length, i = all.indexOf(li);
    const bt = r[5].split('/').map(x => SIDE[x]), g = Object.keys(GROUP).find(k => GROUP[k].includes(r[3]));
    const el = document.createElement('li'); el.className = 'plab';
    el.style.setProperty('--x', ((i % cols) + 0.5) / cols * 100 + '%');
    el.innerHTML = `<div class="pw"><div class="pcard g-${g.slice(0, 1).toLowerCase()}"><div class="pt"><span class="no">${r[0]}</span><strong>${r[1]}</strong><p>${D.pos[r[3]]}${r[4] ? '<br>Also ' + D.pos[r[4]].toLowerCase() : ''}</p><p>Bats ${bt[0]}, throws ${bt[1]}<br>Class of ${r[2]}</p></div>${field(r[3], r[4])}</div><button class="btn" type="button" data-pl="${btn.dataset.who}"></button></div>`;
    all[Math.min(Math.ceil((i + 1) / cols) * cols, all.length) - 1].after(el);
    btn.setAttribute('aria-expanded', 'true'); paint();
    const b = el.getBoundingClientRect(), low = innerHeight - ($('#tray') && !$('#tray').hidden ? 80 : 10);
    if (b.bottom > low) window.scrollBy({ top: Math.min(b.bottom - low, btn.getBoundingClientRect().top - 70), behavior: 'smooth' });
  }
  const tray = `<div class="tray pine" id="tray" hidden><div class="wrap"><span id="trayn"></span><a class="btn nv" href="${page === 'players' ? '' : 'players.html'}#ask">Ask Jason</a></div></div>`;

  /* ---------- pages */
  const P = {};

  const PICK = {
    home: { art: 'home', cls: 'main', inner: '<img class="pl" src="img/logo-jersey.svg" alt="Premier Orange County" width="562" height="300"><span class="strip">Travel baseball, camps and lessons in Anaheim Hills</span>', btn: ['Pack your season', 'register.html'] },
    hs: { art: 'hs', t: ['High<br>school', '15U to 18U.<br>No monthly fee.'], btn: ['See the high school program', 'high-school.html'] },
    youth: { art: 'youth', cls: 'low', t: ['Youth<br>teams', '12U, 13U and 14U'], btn: ['See the youth teams', 'teams.html'] },
    camp: { art: 'camp', t: ['Summer<br>camp', 'Ages 5 to 12'], btn: ['See summer camp', 'camps.html'] },
    les: { art: 'lessons', t: ['Lessons', '30 minutes,<br>one on one'], btn: ['See lesson packs', 'lessons.html'] }
  };
  const FRUIT = [['hs', 'High school', 'orange-cap', 240, 300], ['youth', 'Youth teams', 'orange-a', 200, 200], ['camp', 'Summer camp', 'orange-b', 200, 200], ['les', 'Private lessons', 'orange-s', 200, 200]];
  const fruitIn = f => `<img src="img/art/${f[2]}.svg" alt="" width="${f[3]}" height="${f[4]}"><span class="stk">${f[1]}</span>`;
  const leaf = st => `<img class="lf" src="img/art/leaves.svg" alt="" style="${st}">`, back = (n, st) => `<img class="bk" src="img/art/orange-${n}.svg" alt="" style="${st}">`;
  const jasonLab = lab('jason', '<div class="t"><strong>Corapci</strong><span>Canyon High School<br>Cal State Fullerton</span></div>');
  P.home = () => `
  <section class="hero">
    <p class="cue">What does your player need? Tap an orange.</p>
    <div class="heap">${leaf('left:15%')}${leaf('left:44%;transform:scaleX(-1)')}${leaf('right:1%')}${back('b', 'left:-5%')}${back('a', 'left:16%')}${back('b', 'left:40%')}${back('a', 'left:64%')}${back('b', 'right:-5%')}${[['a', 4], ['b', 27], ['a', 50], ['b', 75], ['a', 86]].map(x => back(x[0], 'left:' + x[1] + '%').replace('"bk"', '"bk dk"')).join('')}
      <div class="picks" role="group" aria-label="What does your player need?">${FRUIT.map(f => `<button class="fruit" type="button" data-pick="${f[0]}" aria-pressed="false">${fruitIn(f)}</button>`).join('')}</div>
    </div>
    <div class="crate pine nails"><span class="lipp"></span>
      <div id="lab" aria-live="polite"></div>
      <div class="side"><h1>What does your player need?</h1><p>Tap an orange to see who it is for. Then put what you want in one crate and send it in once.</p><a class="btn nv" id="go"></a></div>
    </div>
  </section>
  <section class="deep first"><div class="wrap">
    ${photo('hs-2023-outfield', '', 1)}
    <div class="ft"><h2>Three of our players have made it to the big leagues</h2>
    <p>Two of them, Troy Melton and Otto Kemp, came out of the same class.</p></div>
    ${majors()}
    <p class="fl"><a class="tl" href="alumni.html">See everyone who played on after Premier</a></p>
  </div></section>
  <section class="sec"><div class="wrap two">
    <div><h2>High school players pay for what they play</h2>
      <p class="lead">There is no monthly fee from 15U to 18U. A player signs up for the games, practices and tournaments that fit his schedule, and each one has its own fee.</p>
      <p><a class="btn" href="high-school.html">How the program works</a></p></div>
    ${photo('hs-2022-sky')}
  </div></section>
  <section class="sec sun"><div class="wrap two top0">
    <div><h2>Summer camp for ages 5&nbsp;to&nbsp;12</h2>
      <p class="lead">${D.camp.hours}. One coach for every seven campers, grouped by age and skill.</p>
      ${weekCards()}
      <p style="margin:0"><a class="tl" href="camps.html">Everything about camp</a></p></div>
    ${photo('camp-2023')}
  </div></section>
  <section class="sec"><div class="wrap">
    <h2>What is in season</h2><p>The year at Premier, month by month.</p>${chart()}
  </div></section>
  <section class="sec mist"><div class="wrap">
    <h2>Where the class of 2026 committed</h2>
    <ul class="commit">${D.alumni[2026].map(a => `<li>${fruit("'26")}<span><b>${a[0]}</b>${a[2]}</span></li>`).join('')}</ul>
    <div class="find one"><label>Find players from your high school<select id="hsjump"></select></label></div>
  </div></section>
  <section class="sec navy"><div class="wrap two">
    ${jasonLab}
    <div><h2>Jason Corapci started it in 2005</h2>
      <p>He grew up in Anaheim Hills, won back to back CIF championships at Canyon High School and was the 1999 Orange County batting champion with a .582 average. He played in two College World Series at Cal State Fullerton and three years in the Houston Astros organization, then came home to coach.</p>
      <p style="margin:0"><a class="big" href="tel:${D.tel}">${D.phone}</a></p><p class="row" style="margin:0"><a class="tl" href="mailto:${D.email}">${D.email}</a><a class="tl" href="about.html">Meet the coaches</a></p></div>
  </div></section>`;

  P.teams = () => band('Teams', 'Youth teams at 12U, 13U and 14U, and a high school program from 15U to 18U.', 'grove') + `
  <section class="sec tms"><div class="wrap">${D.teams.map((t, i) => {
    const see = t.photo ? `<span class="tm-v">${img(t.photo, i < 1)}<span class="lab corner k-${t.id}"><span class="t"><strong>${t.tag}</strong></span></span><span class="when">${t.when}</span></span>`
      : `<span class="tm-v">${t.nums ? crateFull(t.nums, '<strong>Class of 2028</strong>', 'card') : lab(t.art, `<div class="t"><strong>${t.name}</strong></div>`, '', 'span')}</span>`;
    const body = `<span class="tm-b"><h2>${t.name}</h2><p>${t.line}</p><span class="go">${t.go}</span></span>`;
    if (t.page) return `<article class="tm" id="t-${t.id}"><a class="tm-a" href="${t.page}">${see}${body}</a></article>`;
    return `<article class="tm" id="t-${t.id}"><details><summary class="tm-a">${see}${body}</summary><div class="tm-x">${t.titles ? `<div>${t.titles.map(hlBlock).join('')}${photo(t.photo2)}</div>` : ''}<div><p class="lead">Ask Jason which group fits your player and who is coaching it this season.</p>${t.titles ? youthPrices : ''}<p class="row"><a class="btn" href="tryouts.html?age=${t.age}">Ask about a ${t.age} spot</a>${t.add ? `<button class="btn nv" type="button" data-add="${t.add}" data-off="Put ${t.age} in my crate"></button>` : ''}</p></div></div></details></article>`;
  }).join('')}</div></section>
  <section class="sec mist"><div class="wrap two"><div><h2>Where the youth teams have played</h2><p class="lead">${D.youth.events.slice(0, 5).join(', ')}, plus scrimmages.</p><p><a class="btn" href="tryouts.html">Ask about a spot</a></p></div>
   ${photo('youth-2024')}</div></section>`;

  P.hs = () => band('High school program', '15U to 18U. Showcases, tournaments and scrimmages for all types of players and levels.', 'hs') + `
  <section class="sec"><div class="wrap two top0">
    <div><h2>You only pay for what you attend</h2>
      <p class="lead">The program runs May 1 to December 31 and bends around a busy student athlete. There is no monthly fee.</p>
      <ul class="price">${priceRow('Nike uniform package', 'Two jerseys, hat and practice shirt', usd(D.hs.uniform))}${priceRow('Annual fee', 'Fields, balls, insurance and admin. $165 on our online payment form.', usd(D.hs.admin))}${priceRow('Games, practices and tournaments', 'Each has its own fee', 'As you go')}</ul>
      ${ASK27}<p class="small">Practice and game availability goes out every week, and some events are by invitation.</p></div>
    <div>${photo('hs-2023-ballpark', '', 1)}<p class="q" style="margin:22px 0 0">If you want more games you will get it. If you want more college exposure you will get it.</p></div>
  </div></section>
  <section class="sec mist"><div class="wrap"><h2>Pick the events you want</h2><p>Tap the ones that fit. Each has its own fee, paid as you go.</p>
    <div class="opts cols">${D.hs.events.map(e => opt(e[0])).join('')}</div>
    <a class="btn nv" href="register.html">See what is in my crate</a></div></section>
  <section class="sec"><div class="wrap two top0">${photo('hs-2022-sky')}
    <div><h2>Seven Division&nbsp;I commitments in one class</h2><p>The seniors of 2022, and where they committed.</p>
    <ul class="price">${D.hs.class22.map(a => `<li><span>${a[0]}</span><b>${a[1]}</b></li>`).join('')}</ul>
    <p class="row"><a class="tl" href="alumni.html">All the alumni</a><a class="tl" href="team.html">Class of 2028 roster</a></p></div></div></section>`;

  P.team = () => band('Class of 2028', 'High school juniors playing out of Anaheim.', 'grove') + `
  <section class="sec"><div class="wrap"><h2>The roster</h2><p>Five Tool lists 26 players. Tap an orange to see his label. Nolan Clark is class of 2029.</p>${grid(D.roster)}</div></section>${tray}
  <section class="sec mist"><div class="wrap"><h2>From this summer</h2><div class="hls">${D.summer.map(hlBlock).join('')}</div><p class="row" style="margin:18px 0 0"><a class="btn" href="players.html">College coaches, start here</a><a class="tl" href="high-school.html">How the high school program works</a></p></div></section>`;

  P.players = () => band('For college coaches', 'The class of 2028, by position. Tap an orange to see his label and add him to your list.', 'melton') + `
  <section class="sec"><div class="wrap"><div class="chips" role="group" aria-label="Position">${['Everyone'].concat(Object.keys(GROUP)).map((g, i) => `<button class="chip" type="button" data-g="${g}" aria-pressed="${!i}">${g}</button>`).join('')}</div>
  <div id="board">${grid(D.roster)}</div><p class="small" style="margin:22px 0 0">All are class of 2028 except Nolan Clark, class of 2029.</p></div></section>
  ${tray}
  <section class="sec navy" id="ask"><div class="wrap two top0"><div><h2>Ask about these players</h2><p id="asklist"></p><p>Or call Jason Corapci at <a href="tel:${D.tel}">${D.phone}</a>.</p></div>
  ${form('coachform', F('Your name', 'required name="n"') + F('College', 'required name="c"') + F('Email', 'required name="e" type="email"') + T('What do you need?', 'name="m" placeholder="Video, schedule, where they play next"'), 'Send my list', 'Thanks, Coach.', 'Your list and question go straight to Jason.')}</div></section>`;

  P.camps = () => band('Summer camp', `Ages ${D.camp.ages}. Mornings, high energy and a lot of teaching.`, 'camp') + `
  <section class="sun campday"><div class="wrap two">${photo('camp-2023', '', 1)}
   <div><h2>One coach for every seven campers</h2><div class="ratio" aria-hidden="true"><img src="img/art/orange-cap.svg" alt="" width="240" height="300">${'<img src="img/art/orange-a.svg" alt="" width="200" height="200">'.repeat(7)}</div>
   <p>Campers are grouped by age and skill, so a first year player and a 12 year old each get work that fits.</p></div></div></section>
  <section class="sec"><div class="wrap two top0"><div><h2>Two places to play</h2>${weekCards()}</div>
   <div><h2>The camp morning</h2><dl class="facts"><div><dt>Ages</dt><dd>${D.camp.ages}</dd></div><div><dt>Days</dt><dd>Monday to Friday</dd></div><div><dt>Camp begins</dt><dd>8:30 AM</dd></div><div><dt>Pick up</dt><dd>1:00 PM</dd></div><div><dt>Price</dt><dd>${usd(D.camp.price)} for the week</dd></div></dl></div></div></section>
  <section class="sec mist"><div class="wrap two top0"><div><h2>Bringing a brother, or coming both weeks?</h2>
     <div class="g2">${S('Campers', ['1', '2', '3', '4'], 'id="cc"')}${S('Where', D.camp.weeks.map(w => w.town).concat('Both weeks'), 'id="cw"')}</div><div class="slipbox"><div class="slip" id="cslip" aria-live="polite"></div></div><p id="cput" class="row" style="margin:14px 0 0"></p></div>
   <div><h2>The rules</h2><h3>Discounts</h3><ul><li>A brother or sister gets 10 percent off.</li><li>The second week gets 10 percent off.</li><li>Groups of 10 or more that sign up together get 10 percent off.</li></ul><h3>If you cancel</h3><p>There are no refunds once camp is paid, but you get a credit for a future camp.</p><h3>Weather</h3><p>A camp counts as complete at four of the five days. If rain cuts it to three or fewer, we may add a weekend or you can make the days up later.</p><h3>Behavior</h3><p>Campers come ready to work hard and have fun. A player who keeps acting up after a warning and a call home is sent home.</p></div></div></section>`;

  P.lessons = () => band('Private lessons', 'Thirty minutes, one on one, in Anaheim Hills. Hitting or infield.', 'lessons') + `
  <section class="sec"><div class="wrap"><h2>What gets worked on</h2><div class="chips" role="group" aria-label="Lesson type"><button class="chip" type="button" data-les="hit" aria-pressed="true">Hitting</button><button class="chip" type="button" data-les="field" aria-pressed="false">Infield</button></div><ul class="skills" id="les"></ul></div></section>
  <section class="sec mist"><div class="wrap"><h2>Lesson packs</h2><div class="packs">${D.lessons.packs.map(p => `<div class="wk"><h3>${p.n} lessons, ${usd(p.price)}</h3><p>${usd(Math.round(p.price / p.n * 100) / 100)} a lesson.</p>${addBtn(p.id, 'Put ' + p.n + ' lessons in my crate')}</div>`).join('')}<div><h3>Good to know</h3><ul><li>Use a pack of six within three months.</li><li>Give 24 hours notice to cancel.</li><li>Paying by Venmo, check or cash costs less. Online payments carry a fee.</li></ul></div></div><div style="margin-top:14px">${ASK27}</div></div></section>
  <section class="sec deep"><div class="wrap two top0"><div><h2>Ask for a time</h2><p>Tell Jason what your player is working on and which days are open. Students can start at six years old.</p><p><a class="big" href="tel:${D.tel}">${D.phone}</a></p></div>${form('lform', F('Player name', 'required name="n"') + `<div class="g2">${S('Age', ['6', '7', '8', '9', '10', '11', '12', '13', '14', '15 or older'])}${S('Working on', ['Hitting', 'Infield', 'Both'])}</div>` + parentF + T('Best days and times', 'name="m"'), 'Ask for a lesson time', 'Got it.', 'Jason will call you with open times.')}</div></section>`;

  P.alumni = () => {
    const all = Object.values(D.alumni).flat();
    return band('Alumni', `${all.length} players who committed, played in college or signed, from the class of 2009 to the class of 2026.`, 'home') + `
  <section class="sec deep"><div class="wrap"><h2>In the big leagues</h2>${majors()}</div></section>
  <section class="sec" id="find"><div class="wrap"><h2>Find a player, a high school or a college</h2><div class="find"><label>Search<input id="aq" type="search" autocomplete="off" placeholder="Foothill, Fullerton, Endersby"></label><label>High school<select id="ah"></select></label></div><p id="an" class="small" aria-live="polite" style="margin:10px 0 24px"></p><div class="years" id="al"></div></div></section>
  <section class="sec mist"><div class="wrap two top0"><div><h2>Also drafted or signed</h2><p>Seven more who played here and went on to pro ball.</p></div><ul class="price">${D.pros.map(p => `<li><span><b>${p[0]}</b><br><span class="small">Class of ${p[1]}</span></span><span style="text-align:right">${p[2]}</span></li>`).join('')}</ul></div></section>
  <section class="sec navy"><div class="wrap two top0"><div><h2>Did you play here?</h2><p>Tell us where you are now and we will put you on the list.</p></div>${form('aform', `<div class="g2">${F('Your name', 'required name="n"')}${F('Class of', 'required name="y" inputmode="numeric"')}</div>` + F('Where did you play after Premier?', 'name="w"') + F('Email', 'required name="e" type="email"'), 'Add me to the list', 'Good to hear from you.', 'We will add your name to this page.')}</div></section>`;
  };

  const HUE = ['n', 's', 'w', 'y', 'r', 'g'];
  P.schedule = () => band('Season and titles', 'When each part of the year runs, plus titles and unbeaten weekends since 2013.', 'youth') + `
  <section class="sec"><div class="wrap"><h2>What is in season</h2><p>High school players get a sheet every week with the practices and games they can sign up for.</p>${chart()}</div></section>
  <section class="sec twall"><div class="wrap"><h2>Titles and unbeaten weekends</h2><ul>${D.titles.map((t, i) => `<li class="tlab h-${t[3] === 'Unbeaten' ? 'u' : HUE[i % 6]}"><b>${t[1]}</b><span class="ev">${t[2]}</span><strong>${t[3]}${t[4] ? (t[4] === 'twice' ? ' twice' : ',<br>' + t[4]) : ''}</strong><span class="yr2">${t[0]}</span></li>`).join('')}</ul></div></section>
  <section class="sec"><div class="wrap two">${photo('14u-ncs-2024')}<div><h2>Where the teams play</h2><h3>High school</h3><p>${D.hs.events.map(e => e[1]).join(', ')}.</p><h3>Youth</h3><p>${D.youth.events.join(', ')}.</p></div></div></section>`;

  P.tryouts = () => band('Tryouts and openings', 'Tell Jason how old your player is and where he plays, and ask which team fits.', 'tree') + `
  <section class="sec"><div class="wrap two top0"><div><h2>Ask about a spot</h2>${form('tform', `<div class="g2">${F('Player name', 'required name="n"')}${S('Team', ['12U', '13U', '14U', 'High school, 15U to 18U'], 'id="tage"')}</div><div class="g2">${S('Position', ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Plays all over'])}${S('Bats and throws', ['Right and right', 'Left and right', 'Left and left', 'Right and left', 'Switch and right'])}</div>` + F('Team he plays for now', 'name="t"') + parentF, 'Send it to Jason', 'Your player is on the list.', 'Jason will call you about openings.')}</div>
   <div><h2>How a new player gets started</h2><ol class="steps"><li>${fruit('1')}<div><h3>Tell us about him</h3><p>Send this form, or email <a href="mailto:${D.email}">${D.email}</a>.</p></div></li><li>${fruit('2')}<div><h3>Come out and meet the coaches</h3><p>Ask Jason which group fits him and where it practices.</p></div></li><li>${fruit('3')}<div><h3>Get his gear and play</h3><p>The Nike package is ${usd(D.youth.gear)}. 13U and 14U then pay for the spring, and high school players pay for each event.</p></div></li></ol>${ASK27}<p class="row"><a class="tl" href="teams.html">Look at the teams</a><a class="tl" href="tel:${D.tel}">Call ${D.phone}</a></p></div></div></section>
  <section class="mist"><div class="wrap two" style="padding:36px 0">${photo('hs-line-2018')}<div><h2>High school players</h2><p class="lead">15U to 18U, no monthly fee. Pick the events you want and pay for those.</p><p><a class="btn" href="high-school.html">How the program works</a></p></div></div></section>`;

  P.register = () => `
  <section class="packtop"><div class="wrap"><div><h1>Pack your season</h1><p>Tap an orange to jump there.</p></div><nav class="jump" aria-label="Jump to">${FRUIT.map(f => `<a class="fruit" href="#p-${f[0]}">${fruitIn(f)}</a>`).join('')}</nav></div></section>
  <section class="sec packsec"><div class="wrap pack" data-formwrap>
   <div class="lt"><div class="cratebox" id="cbox"><div class="cb-row" id="cb"></div><div class="cb-front pine nails"><span id="cbt"></span></div></div>
    <fieldset class="opts first" id="p-hs"><legend>High school, 15U to 18U</legend><p class="small">No monthly fee. The uniform and the annual fee are added once, then each event is paid as you go.</p>${D.hs.events.map(e => opt(e[0])).join('')}</fieldset>
    <fieldset class="opts" id="p-youth"><legend>Youth team</legend><p class="small">One team at a time. The gear package comes with it.</p>${['y-12', 'y-13', 'y-14'].map(opt).join('')}</fieldset>
    <fieldset class="opts" id="p-camp"><legend>Summer camp, ages 5&nbsp;to&nbsp;12</legend><p class="small">A brother or a second week is 10 percent off.</p>${D.camp.weeks.map(w => opt(w.id)).join('')}<div style="max-width:200px;margin-top:14px">${S('Campers', ['1', '2', '3', '4'], 'id="kids"')}</div></fieldset>
    <fieldset class="opts" id="p-les" style="margin-bottom:0"><legend>Private lessons</legend>${D.lessons.packs.map(p => opt(p.id)).join('')}</fieldset></div>
   <div class="rt"><div class="slipbox"><div class="slip" id="slip" aria-live="polite"></div></div>
    <form class="form" data-sample id="rform" style="margin-top:26px"><h2>Who is it for?</h2><div class="g2">${F('Player name', 'required name="n" maxlength="40"')}${F('Age or graduation year', 'required name="a"')}</div>${parentF}<button class="btn" type="submit" id="rgo">Send my crate</button><p class="samp" style="margin:12px 0 0">Sample form. No payment is taken and nothing is sent.</p></form></div>
   <div class="sent">${doneBox('Your crate is packed.', 'Jason will call you about openings.')}</div>
  </div></section>`;

  P.about = () => band('Coaches', 'Baseball instruction in Anaheim Hills since the fall of 2005.', 'hs') + `
  <section class="sec"><div class="wrap two top0"><div>${jasonLab}<dl class="facts" style="margin-top:18px"><div><dt>Hometown</dt><dd>Anaheim Hills</dd></div><div><dt>Batting title</dt><dd>.582, Orange County, 1999</dd></div><div><dt>Drafted</dt><dd>Houston, 2003</dd></div><div><dt>Started Premier</dt><dd>2005</dd></div><div><dt>Added youth teams</dt><dd>2009</dd></div></dl></div>
    <div><h2>Jason Corapci</h2><p class="lead"><b>Owner and director</b></p>
    <p>Jason is an Anaheim Hills native. He started four years at Canyon High School, won CIF championships in 1996 and 1997, was twice his league's MVP, and won the 1999 Orange County batting title with a .582 average. At 16 he was picked for the first USA 16U national team, which played in Taiwan.</p>
    <p>At Cal State Fullerton he was twice All Big West and played in two College World Series. Houston drafted him in 2003 and he played three years in the Astros organization.</p>
    <p>He came home to coach. He was on staff at JSerra when it won the 2009 Trinity League, went back to Canyon in 2015, and Canyon won league titles in 2017 and 2018.</p>
    <p style="margin:0"><a class="big" href="tel:${D.tel}">${D.phone}</a><br><a class="tl" href="mailto:${D.email}">${D.email}</a></p></div></div></section>
  <section class="sec mist"><div class="wrap two top0"><div><h2>Coaches who have worked with Premier teams</h2><p>Ask Jason who is coaching your player's group this season.</p><p><a class="btn" href="tryouts.html">Ask about a spot</a></p></div><ul class="people">${D.staff.map(s => `<li class="${s[3] ? 'pic' : ''}">${s[3] ? `<img src="img/${s[3]}.webp" alt="${s[0]} in a Premier cap and shirt" width="640" height="800" loading="lazy">` : ''}<div><b>${s[0]}</b>${s[1] ? `<span class="r">${s[1]}</span><br>` : ''}${s[2]}</div></li>`).join('')}</ul></div></section>`;

  P.news = () => band('News', 'Commitments and alumni, newest first.', 'truck') + `<section class="sec"><div class="wrap"><div class="nw">${D.news.map(n => `<article>${/^\d/.test(n[3]) ? fruit("'" + n[3]) : lab(n[3], `<div class="t"><strong>${D.majors.find(m => m.art === n[3]).last}</strong></div>`, 'nl', 'div', 'aria-hidden="true"')}<div><time>${n[0]}</time><h3>${n[1]}</h3><p>${n[2]}</p></div></article>`).join('')}</div><p style="margin:22px 0 0"><a class="btn" href="alumni.html">See all the alumni</a></p></div></section>`;
  P.photos = () => band('Photos', 'Teams, titles and camp. Tap one to see it full size.', 'blossom') + `<section class="sec"><div class="wrap gal">${D.photos.map((p, i) => photo(p[0], i > 3 && i < 10 ? 's2' : '', i < 2)).join('')}</div></section>`;
  P.contact = () => band('Contact', 'Talk to Jason Corapci. Call, email or send a note.', 'truck') + `
  <section class="sec"><div class="wrap two top0"><div><h2>Call or email</h2><p><a class="big" href="tel:${D.tel}">${D.phone}</a><br><a class="tl" href="mailto:${D.email}">${D.email}</a><br><a class="tl" href="${D.facebook}" rel="noopener">OC Premier on Facebook</a></p>
   <h2 style="margin-top:28px">Fields we have used</h2><ul class="price">${D.places.map(p => `<li><span>${p}</span></li>`).join('')}</ul></div>
   <div><h2>Send a note</h2>${form('cform', F('Your name', 'required name="n"') + F('Phone or email', 'required name="r"') + S('About', ['Youth teams', 'High school program', 'Summer camp', 'Private lessons', 'College recruiting', 'Something else']) + T('Message', 'name="m" required'), 'Send', 'Thanks for the note.', 'Jason will call or write you back.')}</div></div></section>`;
  P.missing = () => band('That page is not here', 'It may have moved. The menu has everything.', 'crate') + '<section class="sec"><div class="wrap"><a class="btn" href="index.html">Go to the home page</a></div></section>';

  /* ---------- frame */
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.body.innerHTML = `<a class="skip" href="#main">Skip to the page</a>
  <header class="top"><div class="wrap"><a class="brand" href="index.html" aria-label="OC Premier Baseball home">${page === 'home' ? 'OC Premier Baseball' : '<img src="img/logo-jersey.svg" alt="" width="562" height="300">'}</a>
   <nav class="dnav" aria-label="Pages">${[1, 2, 3, 4, 5, 8, 13].map(i => `<a href="${MENU[i][0]}" ${MENU[i][0] === cur ? 'aria-current="page"' : ''}>${MENU[i][1]}</a>`).join('')}</nav><div class="tools"><a class="tbtn" href="register.html" id="cl">${crateIcon}<b id="cn">0</b></a><button class="tbtn" type="button" id="mb" aria-expanded="false" aria-controls="menu">Menu</button></div></div>
   <nav class="menu" id="menu" hidden aria-label="Main"><div class="wrap">${MENU.map(m => `<a href="${m[0]}" ${m[0] === cur ? 'aria-current="page"' : ''}>${m[1]}</a>`).join('')}<div class="mcall">Jason Corapci <a href="tel:${D.tel}">${D.phone}</a></div></div></nav></header>
  <main id="main">${(P[page] || P.missing)()}</main>
  <footer class="foot"><div class="wrap"><img src="img/logo-jersey.svg" alt="Premier Orange County" width="562" height="300" loading="lazy"><div><nav aria-label="Footer"><a href="teams.html">Teams</a><a href="camps.html">Camp</a><a href="lessons.html">Lessons</a><a href="tryouts.html">Tryouts</a><a href="alumni.html">Alumni</a><a href="contact.html">Contact</a></nav><p>Sample site built for OC Premier Baseball by Main Line Web Design. Not the club's official site.</p></div><p><a href="tel:${D.tel}">${D.phone}</a><br><a href="mailto:${D.email}">${D.email}</a></p></div></footer>
  <dialog class="lb" id="lb" aria-label="Photo"><img alt=""><div class="bar2"><button type="button" data-d="-1">Back</button><p></p><button type="button" data-d="1">Next</button><button type="button" data-d="0">Close</button></div></dialog>`;

  /* ---------- behaviour */
  const mb = $('#mb'), menu = $('#menu');
  const setMenu = o => { menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mb.focus(); } });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.top')) setMenu(false); });

  function paint() {
    const ids = crateIds(), pl = list.get();
    $('#cn').textContent = ids.length;
    $('#cl').setAttribute('aria-label', 'Your crate, ' + things(ids.length) + ' in it');
    $$('[data-add]').forEach(b => { const on = ids.includes(b.dataset.add); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Packed. Tap to take out' : b.dataset.off; });
    $$('[data-opt]').forEach(b => b.setAttribute('aria-pressed', ids.includes(b.dataset.opt)));
    $$('[data-pl]').forEach(b => { const on = pl.includes(b.dataset.pl); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = on ? 'On your list. Tap to take off' : 'Add to my list'; });
    $$('[data-who]').forEach(b => b.classList.toggle('mine', pl.includes(b.dataset.who)));
    if ($('#tray')) {
      const on = D.roster.filter(r => pl.includes(slug(r[1])));
      $('#tray').hidden = !on.length;
      $('#trayn').textContent = on.length + (on.length === 1 ? ' player' : ' players') + ' on your list';
      if ($('#asklist')) $('#asklist').textContent = on.length ? on.map(r => 'No. ' + r[0] + ' ' + r[1]).join(', ') + '.' : 'Your list is empty. Tap the oranges above, or just send a question.';
    }
    if ($('#cb')) paintCrate(ids);
  }
  function paintCrate(ids) {
    // a few sit side by side. When it fills up the games pile in behind one sticker, so every sticker can be read
    const w = matchMedia('(min-width:900px)').matches ? 74 : 58, avail = $('#cb').clientWidth - 24, hs = ids.filter(id => CAT[id].group === 'hs'), rest = ids.filter(id => CAT[id].group !== 'hs');
    const pile = hs.length > 1 && ids.length * (w - 6) > avail, k = rest.length + 1;
    const show = pile ? hs.slice(1).map(() => '').concat('Games', rest.map(id => CAT[id].sticker)) : ids.map(id => CAT[id].sticker);
    const peek = Math.max(3, Math.min(20, (avail - k * (w - 6)) / (hs.length - 1)));
    $('#cb').innerHTML = show.length ? show.map(t => t ? fruit(t) : '<span class="num"></span>').join('') : '<span class="gh"></span>'.repeat(6);
    $$('#cb .num').forEach((x, i) => { if (i) x.style.marginLeft = (pile && i < hs.length ? peek - w : -6) + 'px'; });
    $('#cbt').textContent = ids.length ? tally() : 'Empty. Tap what you want.';
    const s = slipLines(), row = l => `<div class="ln"><span>${l.n}${l.id ? `<button type="button" data-out="${l.id}" aria-label="Take out ${l.n}">Take out</button>` : ''}</span><i></i><b>${l.p ? (l.p < 0 ? '-' + usd(-l.p) : usd(l.p)) : l.t}</b></div>`;
    $('#slip').innerHTML = '<h2>Packing slip</h2>' + (s.L.length ? s.L.map(row).join('') + `<div class="ln tot"><span>${s.open ? 'So far' : 'Total'}</span><i></i><b>${usd(s.total)}</b></div>${s.events ? '<p class="small" style="margin:6px 0 0">Event fees are added as you play.</p>' : ''}` : '<p>Nothing yet. Tap a camp, a team or an event and it lands here.</p>') + '<p class="samp" style="margin:12px 0 0">Sample prices. Ask Jason for 2027.</p>';
    $('#kids').value = String(kids());
    $('#rgo').disabled = !ids.length;
    // wide screen: pin the slip by its foot when it is taller than the window, the crate stays on top of it
    const rt = $('.pack .rt'); rt.style.top = Math.min(72, innerHeight - rt.offsetHeight - 12) + 'px';
  }

  document.addEventListener('click', e => {
    let b;
    if ((b = e.target.closest('[data-add]'))) { flip(b.dataset.add); paint(); }
    else if ((b = e.target.closest('[data-opt]'))) { flip(b.dataset.opt); paint(); }
    else if ((b = e.target.closest('[data-out]'))) { flip(b.dataset.out); paint(); }
    else if ((b = e.target.closest('[data-pl]'))) { list.toggle(b.dataset.pl); paint(); }
    else if ((b = e.target.closest('[data-who]'))) openWho(b);
    else if ((b = e.target.closest('[data-g]'))) { $$('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b)); const g = GROUP[b.dataset.g]; $('#board').innerHTML = grid(D.roster.filter(r => !g || g.includes(r[3]) || g.includes(r[4]))); paint(); }
    else if ((b = e.target.closest('[data-les]'))) { $$('[data-les]').forEach(x => x.setAttribute('aria-pressed', x === b)); les(b.dataset.les); }
    else if ((b = e.target.closest('[data-ph]'))) openPh(b.dataset.ph);
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-sample]'); if (!f) return;
    e.preventDefault();
    const wrap = f.closest('[data-formwrap]'), d = $('.done', wrap);
    if (f.id === 'rform') {
      const name = f.elements.n.value.trim();
      wrap.classList.add('is-sent');
      d.insertAdjacentHTML('beforebegin', crateFull(crateIds().map(id => CAT[id].sticker), `<small>Packed for</small><strong class="${name.length > 13 ? 'sm' : ''}">${esc(name)}</strong><span>${tally()}</span>`, 'big'));
      $('.jump').hidden = true; $('.packtop p').textContent = 'All set.';
      crate.set([]); kidStore.set([]); paint();
    }
    f.hidden = true; d.hidden = false;
    if (f.id === 'coachform') { list.set([]); $$('.plab').forEach(x => x.remove()); $$('[data-who]').forEach(x => x.setAttribute('aria-expanded', 'false')); paint(); $('#asklist').textContent = ''; }
    d.focus({ preventScroll: true });
    if (f.id === 'rform') window.scrollTo({ top: 0, behavior: 'instant' }); else d.scrollIntoView({ block: 'center', behavior: 'instant' });
  });

  /* photos */
  const lb = $('#lb'); let set = [], at = 0;
  const show = () => { const b = set[at], im = $('img', lb), c = $('img', b).alt; im.src = 'img/' + b.dataset.ph + '.webp'; im.alt = c; $('p', lb).textContent = c; $$('[data-d="-1"],[data-d="1"]', lb).forEach(x => { x.hidden = set.length < 2; }); };
  const step = d => { at = (at + d + set.length) % set.length; show(); };
  function openPh(id) { set = $$('[data-ph]'); at = Math.max(0, set.findIndex(b => b.dataset.ph === id)); show(); lb.showModal(); }
  lb.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b && +b.dataset.d) step(+b.dataset.d); else if (b || e.target === lb || e.target.tagName === 'IMG') lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  /* home crate */
  if (page === 'home') {
    const pick = k => {
      const p = PICK[k];
      $('#lab').innerHTML = lab(p.art, p.inner || `<div class="t"><strong>${p.t[0]}</strong><span>${p.t[1]}</span></div>`, 'wide ' + (p.cls || ''), 'a', `href="${p.btn[1]}"`);
      $('#go').textContent = p.btn[0]; $('#go').href = p.btn[1];
      $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === k));
    };
    pick('home');
    $$('[data-pick]').forEach(b => b.addEventListener('click', () => pick(b.getAttribute('aria-pressed') === 'true' ? 'home' : b.dataset.pick)));
    // have the other labels ready before the first tap
    ['hs', 'youth', 'camp', 'lessons'].forEach(a => { new Image().src = 'img/art/label-' + a + '.svg'; });
  }

  /* phone: the crate rides along over the choices. Wide screen: crate and slip ride along beside them, the form closes the list */
  if ($('#cbox')) {
    const wide = matchMedia('(min-width:900px)'), seat = () => { const lt = $('.pack .lt'), rt = $('.pack .rt'), w = wide.matches; (w ? rt : lt).prepend($('#cbox')); (w ? lt : rt).append($('#rform')); paint(); };
    seat(); wide.addEventListener('change', seat);
    $('#kids').onchange = e => { kidStore.set([+e.target.value]); paint(); };
  }

  /* lessons, camp price, tryout age */
  function les(k) { $('#les').innerHTML = D.lessons[k].map((x, i) => `<li><img src="img/art/skill-${k}-${i + 1}.svg" alt="" width="200" height="200"><span>${x}</span></li>`).join(''); }
  if ($('#les')) les('hit');
  if ($('#cslip')) {
    const W = D.camp.weeks;
    const calc = () => {
      const k = +$('#cc').value, i = $('#cw').selectedIndex, n = k * (i === 2 ? 2 : 1), p = D.camp.price, full = n * p, off = (n - 1) * p * 0.1;
      $('#cslip').innerHTML = `<div class="ln"><span>${n} camp ${n === 1 ? 'week' : 'weeks'} at ${usd(p)}</span><i></i><b>${usd(full)}</b></div>${off ? `<div class="ln"><span>10 percent off after the first</span><i></i><b>-${usd(off)}</b></div>` : ''}<div class="ln tot"><span>Total</span><i></i><b>${usd(full - off)}</b></div>`;
      $('#cput').innerHTML = '<button class="btn" type="button" id="cgo">Put this in my crate</button>';
      $('#cgo').onclick = () => {
        crate.set(crate.get().filter(x => !CAT[x] || CAT[x].group !== 'camp').concat(W.filter((w, j) => i === 2 || i === j).map(w => w.id))); kidStore.set([k]); paint();
        $('#cput').innerHTML = '<a class="btn on" href="register.html">In your crate. Take a look</a>'; $('#cput a').focus();
      };
    };
    $('#cc').onchange = calc; $('#cw').onchange = calc; calc();
  }
  if ($('#tage') && Q.get('age')) { const o = $$('#tage option').find(x => x.value.startsWith(Q.get('age'))); if (o) $('#tage').value = o.value; }

  /* alumni search */
  const schools = [...new Set(Object.values(D.alumni).flat().map(a => a[1]).filter(Boolean))].sort();
  const hsOpts = first => `<option value="">${first}</option>` + schools.map(s => `<option>${s}</option>`).join('');
  if ($('#hsjump')) { $('#hsjump').innerHTML = hsOpts('Choose a high school'); $('#hsjump').onchange = e => { if (e.target.value) location.href = 'alumni.html?hs=' + encodeURIComponent(e.target.value) + '#find'; }; }
  if ($('#al')) {
    const mlb = new Set(D.majors.map(m => m.name)), wide = matchMedia('(min-width:760px)').matches;
    $('#ah').innerHTML = hsOpts('All high schools'); if (schools.includes(Q.get('hs'))) $('#ah').value = Q.get('hs');
    const run = () => {
      const q = $('#aq').value.trim().toLowerCase(), h = $('#ah').value; let n = 0;
      $('#al').innerHTML = Object.keys(D.alumni).sort((a, b) => b - a).map((y, i) => {
        const r = D.alumni[y].filter(a => (!h || a[1] === h) && (!q || (a.join(' ') + ' ' + y).toLowerCase().includes(q))); n += r.length;
        return r.length ? `<details class="yr" ${wide || q || h || i < 3 ? 'open' : ''}><summary class="pine nails"><b>${y}</b><span>${r.length} ${r.length === 1 ? 'player' : 'players'}</span></summary><ul>${r.map(a => `<li class="${mlb.has(a[0]) ? 'mlb' : ''}"><b>${a[0]}</b><span>${a[2]}${a[1] ? ` <em>from ${a[1]}</em>` : ''}</span></li>`).join('')}</ul></details>` : '';
      }).join('');
      const what = (h ? ' from ' + h : '') + (q ? ' matching "' + $('#aq').value.trim() + '"' : '');
      $('#an').textContent = n ? n + (n === 1 ? ' player' : ' players') + what + '.' : 'No match yet. Try a last name, a high school or a college.';
    };
    $('#aq').oninput = run; $('#ah').onchange = run; run();
  }
  paint();
  if (location.hash.length > 1) {
    const t = document.getElementById(location.hash.slice(1));
    if (t) { const d = $('details', t); if (d) d.open = true; requestAnimationFrame(() => t.scrollIntoView()); }
  }
})();

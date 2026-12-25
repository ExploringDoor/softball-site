(function () {
  const D = window.D, A = window.ALUM, C = D.club, V = '?v=10';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const q = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  const store = { get age() { try { return +localStorage.getItem('mibulls.age') || 0; } catch (e) { return 0; } }, set age(v) { try { localStorage.setItem('mibulls.age', v); } catch (e) { } } };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dt = s => { const p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); };
  const ym = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  const num = n => ['Zero', 'One', 'Two', 'Three', 'Four'][n] || n;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = (k, alt) => { const p = D.photos.find(x => x[0] === k); return `<img src="img/photos/${k}.webp${V}" alt="${esc(alt || p[1])}" width="${p[2]}" height="${p[3]}" loading="lazy">`; };
  const go = '<svg class="go" viewBox="0 0 26 16" aria-hidden="true"><path d="M1 8H23M16 1.5L23.5 8 16 14.5"/></svg>';

  /* ---------- horns ---------- */
  const mir = (P, W) => P.map(p => [W - p[0], p[1]]);
  /* biggest label that sits inside its ring */
  const labSize = (r, t, max) => { const s = String(t), ch = [...s].reduce((n, c) => n + (c === '-' ? .42 : c === 'M' ? .92 : /[A-Z]/.test(c) ? .7 : .6), 0); const wide = Math.min(r.len / (r.c || .01), 2 * r.w / (r.s || .01)), tall = Math.min(r.len / (r.s || .01), 2 * r.w / (r.c || .01)); return Math.min(max || 18, (wide - 5) / ch, tall * .74); };
  function hornSvg(g, o) {
    o = o || {}; const lab = o.lab || [], isOn = i => o.on != null && (o.on instanceof Set ? o.on.has(i) : o.on === i);
    return (g.base ? `<path class="h-base" d="${g.base}"/>` : '') + `<path class="h-tip" d="${g.tip}"/>` + g.rings.map((r, i) => {
      const t = lab[i], sel = isOn(i);
      const at = o.keys ? ` role="button" tabindex="0" data-k="${o.keys[i]}" aria-pressed="${sel}" aria-label="${esc(o.aria(i))}"` : '';
      return `<g class="h-ring${sel ? ' on' : ''}"${at}>${o.keys ? `<path class="h-hit" d="${r.hit}"/>` : ''}<path class="h-f" d="${r.d}"/><path class="h-sh" d="${r.sh}"/><path class="h-l" d="${r.d}"/>${t != null && t !== '' ? `<text x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" style="font-size:${labSize(r, t, o.max).toFixed(1)}px">${t}</text>` : ''}</g>`;
    }).join('');
  }
  const AGES_L = [12, 11, 10, 9, 8, 6], AGES_R = [13, 14, 15, 16, 17, 18];
  const ageName = a => a < 8 ? 'Little Bulls, ages 5 to 7' : a + 'U';
  const ringLab = a => a < 8 ? '5-7' : a;
  /* size: small (phone) or wide. team: stand the champions in front of him */
  function bull(size, team) {
    const w = size === 'wide';
    const c = w ? { W: 1200, H: team ? 685 : 430, x: 600, y: 146, k: 1.18, P: [[650, 184], [930, 284], [1140, 196], [1030, 14]], base: 45, tip: 15, start: 34, max: 30, hit: 46 }
      : { W: 375, H: team ? 490 : 322, x: 187.5, y: 115, k: 1, P: [[212, 145], [324, 196], [404, 96], [320, 5]], base: 28, tip: 13, start: 27, max: 17, hit: 25 };
    const o = { n: 6, base: c.base, tip: c.tip, body: .86, grow: .08, pow: .72, start: c.start, hit: c.hit };
    const R = HORN.geom(c.P, Object.assign({ shade: 1 }, o)), L = HORN.geom(mir(c.P, c.W), Object.assign({ shade: -1 }, o));
    const opt = ages => ({ keys: ages, lab: ages.map(ringLab), aria: i => ageName(ages[i]), max: c.max });
    const sh = team ? 332 : 278;
    const body = w ? `M-1500 ${c.H}V${c.H - 30}H-420C-160 ${c.H - 260} 330 206 600 206 870 206 1360 ${c.H - 260} 1620 ${c.H - 30}H2700V${c.H}Z` : `M-8 ${c.H}V${sh}C6 236 96 174 187 174 279 174 369 236 383 ${sh}V${c.H}Z`;
    const t = w ? { w: 486, x: 600 - 486 * .453 } : { w: 270, x: 65 }, th = t.w * 760 / 1009;
    const pos = `translate(${c.x} ${c.y}) scale(${c.k})`;
    return `<svg class="bull ${size}" viewBox="0 0 ${c.W} ${c.H}" role="group" aria-label="A bull. The rings on his horns are the age groups."><path class="b-body" d="${body}"/><g transform="${pos}">${BULL.ears()}</g>${hornSvg(L, opt(AGES_L))}${hornSvg(R, opt(AGES_R))}<g class="b-face" transform="${pos}">${BULL.head()}${BULL.ring()}</g>${team ? `<image href="img/team-front.webp${V}" x="${t.x.toFixed(1)}" y="${(c.H - th).toFixed(1)}" width="${t.w}" height="${th.toFixed(1)}"/>` : ''}</svg>`;
  }
  const bulls = team => bull('small', team) + bull('wide', team);
  /* a horn lying down, tip left, newest ring at the base on the right. items: [key, label, spoken name] in order from the tip */
  function pickHorn(items) {
    const n = items.length, it = [...items].reverse();
    const one = (cls, W, H, P, base, tip, max, hit) => `<svg class="pk ${cls}" viewBox="0 0 ${W} ${H}" role="group" aria-label="A horn. Tap a ring.">${hornSvg(HORN.geom(mir(P, W), { n, base, tip, body: .9, grow: .1, pow: .7, shade: -1, bulge: .06, hit }), { keys: it.map(x => x[0]), lab: it.map(x => x[1]), aria: i => it[i][2], max })}</svg>`;
    return one('small', 375, 116, [[8, 60], [120, 88], [280, 92], [369, 14]], 30, 13, n > 7 ? 13.5 : 18, 25) + one('wide', 1120, 210, [[10, 118], [360, 168], [820, 170], [1104, 22]], 54, 22, 34, 50);
  }
  function wireRings(root, cb) {
    const set = (k, user) => { $$('.h-ring[data-k]', root).forEach(g => { const y = g.dataset.k === String(k); g.classList.toggle('on', y); g.setAttribute('aria-pressed', y); }); cb(k, user); };
    root.addEventListener('click', e => { const g = e.target.closest('.h-ring[data-k]'); if (g) set(g.dataset.k, 1); });
    root.addEventListener('keydown', e => { const g = e.target.closest('.h-ring[data-k]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); set(g.dataset.k, 1); } });
    return set;
  }
  const wireAges = (root, cb) => wireRings(root, (k, user) => { if (user) store.age = +k; cb(+k, user); });

  /* ---------- shell ---------- */
  const NAV = [['teams', 'Teams'], ['tryouts', 'Tryouts'], ['training', 'Training'], ['bullpen', 'The Bullpen'], ['alumni', 'Alumni'], ['players', 'Players'], ['schedule', 'Schedule'], ['coaches', 'Coaches'], ['history', 'History'], ['photos', 'Photos'], ['news', 'News'], ['sponsors', 'Sponsors'], ['register', 'Register'], ['contact', 'Contact']];
  const TOP = ['teams', 'tryouts', 'training', 'bullpen', 'alumni', 'schedule', 'contact'];
  const desk = 'Front desk at the Bullpen';
  function shell(html) {
    const here = { team: 'teams', player: 'players' }[page] || page;
    document.body.innerHTML = `<a class="skip" href="#main">Skip to the page</a>
<header class="hd"><a class="brand" href="index.html"><img src="img/logo.webp${V}" alt="Michigan Bulls Baseball logo" width="493" height="493"><span>Michigan Bulls<small>Baseball. Novi, Michigan</small></span></a>
<nav class="top" aria-label="Main">${TOP.map(k => `<a href="${k}.html"${k === here ? ' aria-current="page"' : ''}>${NAV.find(n => n[0] === k)[1]}</a>`).join('')}</nav>
<button class="mb" type="button" aria-expanded="false" aria-controls="menu">Menu</button></header>
<div class="menu" id="menu" hidden><div class="mi"><button class="mx" type="button">Close</button><nav aria-label="All pages"><a href="index.html"${here === 'index' ? ' aria-current="page"' : ''}>Home</a>${NAV.map(n => `<a href="${n[0]}.html"${n[0] === here ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav><p>${desk}<br><a href="tel:${C.tel}">${C.phone}</a></p></div></div>
<main id="main">${html}</main>
<footer class="ft"><div class="wrap"><img src="img/logo.webp${V}" alt="" width="493" height="493" loading="lazy"><p><b>Michigan Bulls Baseball</b><br>${C.addr1}, ${C.addr2}<br>${desk}: <a href="tel:${C.tel}">${C.phone}</a></p><p class="so"><a href="${C.fb}">Facebook</a><a href="${C.ig}">Instagram</a><a href="${C.x}">X</a></p><p class="sm">Sample site built for Michigan Bulls Baseball by Main Line Web Design. Not the club's official site.</p></div></footer>
<div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><img alt=""><p></p><div class="lbb"><button type="button" class="lp">Back</button><button type="button" class="lx">Close</button><button type="button" class="ln2">Next</button></div></div>`;
    const m = $('#menu'), b = $('.mb'), open = v => { if (m.hidden === !v) return; m.hidden = !v; b.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('lock', v); if (v) $('.mx').focus(); };
    b.onclick = () => open(true); $('.mx').onclick = () => { open(false); b.focus(); }; m.addEventListener('click', e => { if (e.target === m) open(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); lbClose(); } });
    wireLb();
  }
  let lbSet = [], lbI = 0;
  const lbShow = i => { lbI = (i + lbSet.length) % lbSet.length; const a = lbSet[lbI], im = $('.lb img'); im.src = a.getAttribute('href'); im.alt = a.dataset.cap || ''; $('.lb p').textContent = a.dataset.cap || ''; };
  const lbClose = () => { const l = $('.lb'); if (l && !l.hidden) { l.hidden = true; document.documentElement.classList.remove('lock'); } };
  function wireLb() {
    document.addEventListener('click', e => { const a = e.target.closest('a[data-lb]'); if (!a) return; e.preventDefault(); lbSet = $$('a[data-lb]'); const one = lbSet.length < 2; $('.lp').hidden = one; $('.ln2').hidden = one; $('.lb').hidden = false; document.documentElement.classList.add('lock'); lbShow(lbSet.indexOf(a)); $('.lx').focus(); });
    $('.lx').onclick = lbClose; $('.lp').onclick = () => lbShow(lbI - 1); $('.ln2').onclick = () => lbShow(lbI + 1); $('.lb').addEventListener('click', e => { if (e.target.classList.contains('lb')) lbClose(); });
  }
  const pic = (k, cls) => { const p = D.photos.find(x => x[0] === k); return `<figure class="pic ${cls || ''}"><a href="img/photos/${k}.webp${V}" data-lb data-cap="${esc(p[1])}">${img(k)}</a><figcaption>${esc(p[1])}</figcaption></figure>`; };
  const top = (h, p, x, cls) => `<section class="tp f-sky ${cls || ''}"><div class="wrap"><h1>${h}</h1>${p ? `<p class="ld">${p}</p>` : ''}${x || ''}</div></section>`;

  /* ---------- forms (sample: nothing is sent) ---------- */
  const fld = (id, l, o) => { o = o || {}; const rq = o.opt ? '' : 'required'; let c;
    if (o.sel) c = `<select id="${id}" name="${id}" ${rq}>${o.sel.map(v => { const k = Array.isArray(v) ? v : [v, v]; return `<option value="${esc(k[0])}"${String(k[0]) === String(o.val) ? ' selected' : ''}>${k[1]}</option>`; }).join('')}</select>`;
    else if (o.area) c = `<textarea id="${id}" name="${id}" rows="4" ${rq}></textarea>`;
    else c = `<input id="${id}" name="${id}" type="${o.type || 'text'}" ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.at || ''} ${rq}>`;
    return `<label class="fl ${o.cls || ''}" for="${id}"><span>${l}${o.opt ? ' <i>if you like</i>' : ''}</span>${c}</label>`; };
  const ageSel = () => [['', 'Pick an age'], [6, 'Little Bulls, 5 to 7']].concat(D.teams.map(t => [t.a, t.a + 'U']));
  /* after sending: the form goes away, a short answer takes its place, and "Send another" brings a clean form back */
  function wireForm(f, msg, after) {
    const back = () => { const d = f.nextElementSibling; if (d && d.classList.contains('done')) d.remove(); f.hidden = false; };
    f.addEventListener('submit', e => { e.preventDefault(); const d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; const m = msg(new FormData(f)); d.innerHTML = `<h3>${m[0]}</h3><p>${m[1]}</p><p class="note">This is a sample site. Nothing was sent and nothing was saved.</p><button type="button" class="btn navy">Send another</button>`; back(); f.hidden = true; f.after(d); $('button', d).onclick = () => { back(); f.scrollIntoView({ block: 'center' }); if (after) after('again'); }; f.reset(); if (after) after('sent'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' }); });
    return back;
  }
  const parentFields = () => fld('parent', 'Parent name', { ac: 'name', cls: 'full' }) + fld('email', 'Parent email', { type: 'email', ac: 'email' }) + fld('phone', 'Parent phone', { type: 'tel', ac: 'tel' });

  /* ---------- shared bits ---------- */
  const HAS = [9, 14], team = a => D.teams.find(x => x.a === a);
  const teamUrl = a => HAS.includes(a) ? `team.html?a=${a}` : `teams.html?a=${a}`;
  const fits = a => ({ pr: D.programs.filter(p => a >= p.lo && a <= p.hi && dt(p.to) >= today), cl: D.clinics.filter(c => (c.all || (a >= c.lo && a <= c.hi)) && dt(c.d) >= today) });
  const andList = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
  const named = (t, s) => t.t.filter(x => x.s === s && x.c).map(x => x.c);
  /* always says which year a coach goes with */
  const coachLine = t => { const o = []; ['2026', '2027'].forEach(y => { const l = named(t, y); if (l.length) o.push(`${y} coach${l.length > 1 ? 'es' : ''}: ${andList(l)}.`); }); const un = t.t.filter(x => !x.c); if (un.length) o.push(`2026 team: Bulls ${andList(un.map(x => x.n))}.`); return o.join(' '); };
  const need = a => a > 16 ? 'We are also looking for 17U and 18U players.' : '';
  const countShort = t => t.y27 ? `${num(t.y27)} team${t.y27 > 1 ? 's' : ''}` : t.a === 14 ? 'Three teams' : 'High school';
  const countLine = t => t.y27 ? countShort(t) + ' for 2027' : t.a === 14 ? 'Three teams in 2026' : 'High school Bulls';
  const resTag = r => r ? `<span class="rt${r === 'Champions' ? ' w' : ''}">${r}</span>` : '';
  const dayBox = d => d < today ? '<span class="db now">On<br>now</span>' : `<span class="db"><b>${d.getDate()}</b>${MON[d.getMonth()]}</span>`;
  const priceOf = p => p.opt[0][1] ? '$' + p.opt[0][1] + (p.opt.length > 1 ? ' or $' + p.opt[1][1] : '') : 'Ask for the price';
  const itemC = c => ({ d: dt(c.d), n: c.n, s: `${DAY[dt(c.d).getDay()]}, ${c.t}. ${c.all ? 'All ages' : 'Ages ' + c.lo + ' to ' + c.hi}. $${c.p}`, k: c.id });
  const itemP = p => ({ d: dt(p.from), n: p.n, s: `${p.when}, ${p.dates}. Ages ${p.lo} to ${p.hi}. ${priceOf(p)}`, k: p.id });
  const winter = () => D.clinics.filter(c => dt(c.d) >= today).map(itemC).concat(D.programs.filter(p => dt(p.to) >= today).map(itemP)).sort((a, b) => Math.max(a.d, today) - Math.max(b.d, today) || a.d - b.d);
  const dateRow = (x, a) => `<a class="dr" href="training.html?${a ? 'age=' + a + '&' : ''}pick=${x.k}">${dayBox(x.d)}<span><strong>${x.n}</strong><em>${x.s}</em></span>${go}</a>`;
  const winterFor = a => { const f = fits(a); return f.cl.map(itemC).concat(f.pr.map(itemP)).map(x => dateRow(x, a)).join(''); };
  const byCount = n => [...A.col].sort((a, b) => b.p.length - a.p.length).slice(0, n || A.col.length);
  const little = D.programs[0];
  const LITTLE = `${little.when}, ${little.dates}. $${little.opt[0][1]}. Questions: Sean Gallagher.`;

  /* one ring for each Bull who played there. hit: names that match a search */
  function collegeHorn(c, max, hit, open, title) {
    const n = c.p.length, len = 74 + 260 * n / max, b = 12 + 8 * n / max;
    const g = HORN.geom([[2, 49 - b - 2], [len * .4, 49 - b + 3], [len * .8, 36], [len, 9]], { n, base: b, tip: 5, body: n < 3 ? .6 : .86, grow: .2, pow: .6, shade: 1, bulge: .08 });
    return `<button type="button" class="ch" aria-expanded="${!!open}"><span class="ch-n">${title || esc(c.c)} <i>${n}</i></span><svg viewBox="0 0 340 52" aria-hidden="true">${hornSvg(g, { on: hit })}</svg><span class="ch-p"${open ? '' : ' hidden'}>${(open && open.names) || c.p.map(esc).join(', ')}</span></button>`;
  }
  const wireCollege = root => root.addEventListener('click', e => { const b = e.target.closest('.ch'); if (!b) return; const p = $('.ch-p', b), o = p.hidden; p.hidden = !o; b.setAttribute('aria-expanded', o); });
  const chipRow = (g, l) => `<div class="chips" data-g="${g}">${l.map((x, i) => `<button type="button" class="${i ? '' : 'on'}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
  const wireChips = cb => $$('.chips').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach(x => x.classList.toggle('on', x === b)); cb(g.dataset.g, b.dataset.v); }));

  /* ---------- pages ---------- */
  const P = {};

  P.index = () => {
    const cols = byCount(8), up = winter().slice(0, 4);
    shell(`
<section class="hero f-sky" id="hero"><div class="stage">${bulls(1)}<h1>How old <br>is your Bull?</h1><p class="hint">Every ring is an age. Tap his.</p></div><div class="ans" aria-live="polite"></div></section>
<section class="f-white who"><div class="wrap two"><div><h2>Travel baseball in Novi since 1995</h2><p>It started as one team of 13 and 14 year olds. The next summer they won 60 games, lost 7, and finished second in the country. Today Bulls teams run from 8U to 18U, and they train at the Bullpen on Grand River.</p><p class="mot">A different breed of baseball.</p><p><a class="lk" href="history.html">How it got here ${go}</a></p></div>${pic('perfect-game-champions-2026')}</div></section>
<section class="f-ivory"><div class="wrap"><h2>Next at the Bullpen</h2><div class="drs">${up.map(x => dateRow(x)).join('')}</div><p><a class="lk" href="training.html">See what fits your player ${go}</a></p></div></section>
<section class="f-navy hump pen"><div class="wrap"><h2>Every ring is a Bull who played there</h2><p class="ld">Our longest horns so far. Tap one to read the names.</p><div class="chs">${cols.map(c => collegeHorn(c, cols[0].p.length)).join('')}</div><p><a class="btn sky" href="alumni.html">Look up any college</a></p></div></section>
<section class="f-white"><div class="wrap"><h2>Three made the big leagues</h2><div class="mls">${[['Jakob Marsee', 'Central Michigan, then San Diego in the 6th round. Debuted for the Marlins on August 1, 2025.', '2022'], ['Paul Fry', 'Seattle took him in the 17th round.', '2013'], ['Jon Berti', 'Bowling Green, then Toronto in the 18th round.', '2011']].map(m => `<div class="ml"><span class="slice lg on">${m[2]}</span><div><h3>${m[0]}</h3><p>${m[1]}</p></div></div>`).join('')}</div><p><a class="lk" href="alumni.html#pros">All the pros, by draft year ${go}</a></p></div></section>
<section class="f-sky"><div class="wrap"><h2>June 2026 was a good month</h2><div class="g2">${pic('youth-trophy-2026')}${pic('abc-champions-2026')}</div><p><a class="lk" href="photos.html">More photos ${go}</a></p></div></section>
<section class="f-red"><div class="wrap two mid"><div><h2>Want to be a Bull?</h2><p>Tell us his age and position and the right coach will call you.</p></div><p><a class="btn ivory" href="tryouts.html">Get on the list</a></p></div></section>`);
    const ans = $('.ans');
    const card = (n, h, b, p, l) => `<div class="wrap an"><b class="an-n">${n}</b><h2 class="an-h">${h}</h2><a class="btn red" href="${b[1]}">${b[0]}</a><p class="an-p">${p}</p>${l ? `<a class="lk" href="${l[1]}">${l[0]} ${go}</a>` : ''}</div>`;
    const set = wireAges($('#hero'), a => {
      if (a < 8) { ans.innerHTML = card('5-7', 'Little Bulls', ['See it', 'teams.html?a=6'], LITTLE, ['Ask about a spot', 'training.html?age=6&pick=little']); return; }
      const t = team(a), f = fits(a), n = f.pr.length + f.cl.length;
      ans.innerHTML = card(a + 'U', countShort(t), [`${HAS.includes(a) ? 'Meet' : 'See'} ${a}U`, teamUrl(a)], [t.y27 ? 'That is for 2027.' : '', coachLine(t), need(a), a === 15 ? 'Tell us his position and we will call you.' : ''].filter(Boolean).join(' '), n ? [`Winter training for ${a}U`, 'training.html?age=' + a] : 0);
    });
    set(store.age || 12); wireCollege($('.chs'));
  };

  P.teams = () => {
    const horn = n => { const k = (n - 5) / 13, len = 104 + 230 * k, b = 13 + 13 * k; return `<svg viewBox="0 0 340 66" aria-hidden="true">${hornSvg(HORN.geom([[2, 62 - b - 1], [len * .42, 64 - b + 2], [len * .82, 46], [len, 12]], { n, base: b, tip: 6, first: 1.5, body: .87, grow: .2, pow: .6, shade: 1, bulge: .08 }), { on: 0 })}</svg>`; };
    const row = t => {
      const a = t.a, head = `<span class="ag-n">${a}U</span>${horn(a)}<span class="ag-t"><b>${countLine(t)}.</b> ${coachLine(t)}</span>`;
      if (HAS.includes(a)) return `<a class="ag" id="a${a}" href="${teamUrl(a)}">${head}<span class="ag-m">Roster and results ${go}</span></a>`;
      const x = [a === 13 ? 'There is a third 13U team for 2027. Ask us who has it.' : '', need(a), a === 15 ? 'Tell us his position and we will call you.' : ''].filter(Boolean), res = D.results.filter(r => r.a === a), w = winterFor(a);
      return `<details class="agd" id="a${a}"><summary class="ag">${head}<span class="ag-m pm">Open</span></summary><div class="agb">${x.map(s => `<p>${s}</p>`).join('')}${res.map(r => `<p><b>${r.t}, ${r.w}, ${r.d}.</b> ${r.x}</p>`).join('')}${w ? `<h3>Winter training for ${a}U</h3><div class="drs">${w}</div>` : ''}<p><a class="btn red" href="tryouts.html?age=${a}">Ask about a spot</a></p></div></details>`;
    };
    shell(top('A ring for every year', 'Horns grow a ring a year. Count them, then tap his age.') + `
<section class="f-sky tl"><div class="wrap"><div class="ages"><details class="agd" id="a6"><summary class="ag"><span class="ag-n">5-7</span>${horn(6)}<span class="ag-t"><b>Little Bulls.</b> Before travel ball.</span><span class="ag-m pm">Open</span></summary><div class="agb"><p>${LITTLE}</p><p>${little.txt.split('. Q')[0]}.</p><p><a class="btn red" href="training.html?age=6&pick=little">Ask about a spot</a></p></div></details>${D.teams.map(row).join('')}</div></div></section>
<section class="f-navy hump"><div class="wrap two mid"><div><h2>Bigger than his horns?</h2><p>If he plays up, or you are not sure which age he is for 2027, call and we will sort it out.</p></div><p><a class="btn sky" href="contact.html">Ask us</a></p></div></section>`);
    const ds = $$('.agd'); ds.forEach(d => d.addEventListener('toggle', () => { $('.pm', d).textContent = d.open ? 'Close' : 'Open'; if (d.open) ds.forEach(o => { if (o !== d) o.open = false; }); }));
    const a = +q.get('a'), d = a && $('#a' + (a < 8 ? 6 : a)); if (d) { if ('open' in d) d.open = true; if (a >= 8) store.age = a; setTimeout(() => d.scrollIntoView({ behavior: 'auto' }), 80); }
  };

  const headHorn = n => {
    const one = (cls, W, H, P, base, tip, first, max) => `<svg class="side big ${cls}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${hornSvg(HORN.geom(P, { n, base, tip, first, body: .87, grow: .15, pow: .62, shade: 1, bulge: .06 }), { on: 0, lab: [n], max })}</svg>`;
    return one('small', 375, 122, [[8, 70], [120, 94], [290, 94], [368, 16]], 33, 7, n > 11 ? 3 : 2, 34) + one('wide', 1280, 226, [[60, 128], [420, 178], [960, 178], [1236, 24]], 62, 14, 1.7, 62);
  };

  P.team = () => {
    const a = +q.get('a'); if (!HAS.includes(a)) { location.replace('teams.html' + (a >= 8 && a <= 18 ? '?a=' + a : '')); return; }
    const t = team(a); store.age = a; document.title = a + 'U | Michigan Bulls Baseball';
    const card = x => {
      const ro = x.key && D.rosters[x.key], rank = r => r.r === 'Champions' ? 0 : r.r ? 1 : 2, res = x.key ? D.results.filter(r => r.key === x.key).sort((m, n) => rank(m) - rank(n)) : [];
      return `<article class="tm${ro ? ' full' : ''}"><h2>Bulls ${x.n}</h2><p>${x.s} coach: ${x.c}.</p>${x.rec ? `<p class="rec"><b>${x.rec}</b> in Perfect Game play</p>` : ''}${res.length ? `<ul class="rs">${res.map(r => `<li>${resTag(r.r)}<strong>${r.t}</strong><em>${r.d}. ${r.w}.</em>${r.x ? `<em>${r.x}</em>` : ''}</li>`).join('')}</ul>` : ''}${ro ? `<h3>2026 roster</h3><div class="ro">${ro.map(p => `<div class="pl"><span class="slice">${p[0]}</span><b>${p[1]}${p[5] ? ' <i class="st"></i>' : ''}</b><em>${p[2]}, ${p[3]}, ${p[4]}</em></div>`).join('')}</div><p class="note"><i class="st"></i> Perfect Game All Tournament in 2026. After each name: position, bats and throws, graduation year.</p>` : ''}</article>`;
    };
    shell(`<section class="tp th f-sky"><div class="wrap"><h1>${a}U</h1><p class="ld">${countLine(t)}. ${coachLine(t)}</p></div>${headHorn(a)}</section>
<section class="f-white"><div class="wrap"><div class="tms">${t.t.map(card).join('')}</div><p><a class="btn red" href="tryouts.html?age=${a}">Ask about a spot</a></p></div></section>
<section class="f-ivory"><div class="wrap"><h2>Winter training for ${a}U</h2><div class="drs">${winterFor(a)}</div></div></section>
<section class="f-navy hump"><div class="wrap"><h2>Other ages</h2><div class="rgs">${D.teams.map(x => `<a class="slice lg${x.a === a ? ' on' : ''}" href="${teamUrl(x.a)}"${x.a === a ? ' aria-current="page"' : ''}>${x.a}U</a>`).join('')}</div></div></section>`);
  };

  /* the field is the filter: tap a position to see who plays it */
  P.players = () => {
    const SPOT = [['OF', 170, 52, p => p.p === 'OF', 'Outfielder'], ['SS', 118, 106, p => p.p === 'SS', 'Shortstop'], ['2B', 222, 106, p => p.p === '2B', 'Second baseman'], ['3B', 72, 160, p => p.p === '3B', 'Third baseman'], ['1B', 268, 160, p => p.p === '1B', 'First baseman'], ['P', 170, 160, p => /HP/.test(p.p), 'Pitcher'], ['C', 170, 236, p => p.p === 'C', 'Catcher']];
    const has = SPOT.filter(s => D.players.some(s[3]));
    shell(top('For college coaches', 'Tap a position to see our 2027s and 2028s.', '', 'tf') + `
<section class="f-sky fieldx"><div class="wrap two"><div><svg class="field" viewBox="0 0 340 268" role="group" aria-label="A field. Tap a position."><path class="g1" d="M170 262L4 96C40 24 104 4 170 4 236 4 300 24 336 96Z"/><path class="g2" d="M170 262L74 166C98 120 134 104 170 104 206 104 242 120 266 166Z"/><path class="g3" d="M170 236L108 174 170 112 232 174Z"/><path class="g4" d="M170 256L8 94M170 256L332 94"/>${has.map(s => `<g class="spot" role="button" tabindex="0" data-p="${s[0]}" transform="translate(${s[1]} ${s[2]})" aria-pressed="false"><rect class="sp-h" x="-30" y="-23" width="60" height="46"/><path class="sp-b" d="M-25 -17H8Q26 -15 26 0 26 15 8 17H-25Q-30 0 -25 -17Z"/><text class="sp-t" x="-10" y="1">${s[0]}</text><text class="sp-c" x="13" y="1"></text></g>`).join('')}</svg></div><div>${chipRow('y', [[0, 'Both classes'], [2027, '2027'], [2028, '2028']])}${chipRow('c', [[0, 'Everyone'], [1, 'Uncommitted']])}<p class="cnt" aria-live="polite"></p></div></div></section>
<section class="f-white"><div class="wrap"><div class="pls"></div><p class="note">From our Prep Baseball scout day on February 22, 2026, plus Jackson Fossitt from Perfect Game's commitment list.</p><p><a class="btn red" href="contact.html?to=anthony">Ask Anthony Hermelyn</a></p></div></section>
<section class="f-ivory"><div class="wrap two mid"><div><h2>Sample player page</h2><p>Measurables, schedule, clips and who to call, on one page he can send to a coach.</p></div><p><a class="btn navy" href="player.html">Open the sample</a></p></div></section>
<section class="f-navy hump"><div class="wrap"><h2>Class of 2026</h2><p class="ld">Committed players at the Bulls scout day in February 2025.</p><div class="c26">${D.c26.map(c => `<div><b>${c[0]}</b><em>${c[1]}, ${c[2]}</em></div>`).join('')}</div></div></section>`);
    const st = { y: 0, p: '', c: 0 }, base = p => (!st.y || p.y === st.y) && (!st.c || !p.c);
    const draw = () => {
      const s = SPOT.find(x => x[0] === st.p), l = D.players.filter(p => base(p) && (!s || s[3](p)));
      $$('.spot').forEach(g => { const y = g.dataset.p === st.p, n = D.players.filter(p => base(p) && SPOT.find(x => x[0] === g.dataset.p)[3](p)).length; g.classList.toggle('on', y); g.classList.toggle('no', !n); g.setAttribute('aria-pressed', y); g.setAttribute('aria-label', `${SPOT.find(x => x[0] === g.dataset.p)[4]}, ${n}`); $('.sp-c', g).textContent = n; });
      $('.cnt').textContent = `${l.length} ${s ? s[4].toLowerCase() : 'player'}${l.length === 1 ? '' : 's'}`.replace('mans', 'men');
      $('.pls').innerHTML = l.map(p => `<div class="pc${p.c ? ' cm' : ''}"><span class="slice">${p.y}</span><div><b>${p.n}</b><em>${p.p}</em></div><span class="cc">${p.c ? esc(p.c) : 'Uncommitted'}</span></div>`).join('') || '<p class="none">Nobody there right now. Tap another spot.</p>';
    };
    const tap = g => { st.p = st.p === g.dataset.p ? '' : g.dataset.p; draw(); }, F = $('.field');
    F.addEventListener('click', e => { const g = e.target.closest('.spot'); if (g) tap(g); }); F.addEventListener('keydown', e => { const g = e.target.closest('.spot'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g); } });
    wireChips((g, v) => { st[g] = +v; draw(); }); draw();
  };

  P.player = () => shell(`<section class="tp th f-sky"><div class="wrap"><p class="tagl">Sample page. Not a real player.</p><h1>Sample Player</h1><p class="ld">Right-handed pitcher and third base. Class of 2028.</p></div>${headHorn(16)}</section>
<section class="f-white"><div class="wrap"><h2>Measured at the Bullpen</h2><p class="note">Sample numbers.</p><div class="ms">${[['Fastball', '84', 'mph'], ['Exit velocity', '91', 'mph'], ['60 yard dash', '7.0', 'sec'], ['Infield velocity', '82', 'mph'], ['Bats, throws', 'R/R', ''], ['Height', '6-1', '']].map(m => `<div><span>${m[0]}</span><b>${m[1]}</b><i>${m[2]}</i></div>`).join('')}</div></div></section>
<section class="f-ivory"><div class="wrap two"><div><h2>Also on the page</h2><ul class="gets one"><li><b>His team</b>Bulls team and head coach</li><li><b>Where to see him</b>Summer schedule with field and time</li><li><b>Clips</b>Two or three short ones, not ten</li></ul></div><div><h2>Who to call</h2><p>College coaches reach the club, never the player.</p><p><b>Anthony Hermelyn</b>, Director<br><a href="mailto:${C.anthony}">${C.anthony}</a></p><p>${desk}<br><a href="tel:${C.tel}">${C.phone}</a></p><p><a class="lk" href="players.html">Back to the real players ${go}</a></p></div></div></section>`);

  P.alumni = () => {
    const all = byCount(), max = all[0].p.length, nm = new Set(all.flatMap(c => c.p)).size, DV = [['', 'All'], ['D1', 'Division I'], ['D2', 'Division II'], ['D3', 'Division III'], ['NAIA', 'NAIA'], ['JUCO', 'Junior college']];
    const pros = D.newpro.concat(A.pro), ys = [...new Set(pros.map(p => p.y))].sort((a, b) => b - a), mj = p => p.ml || p.n === 'Jakob Marsee';
    shell(top('Find a Bull', `More than 400 college commitments since 1995. Look up ${nm} names at ${all.length} colleges. One ring for each of them.`, `<label class="srch"><span class="vh">Player or college</span><input type="search" id="as" placeholder="Marsee, Oakland, Kentucky" autocomplete="off"></label>${chipRow('d', DV)}`) + `
<section class="f-navy hump"><div class="wrap"><p class="cnt" aria-live="polite"></p><div class="chs" id="hb"></div><p class="mr"><button type="button" class="btn sky" id="more">Show every college</button></p></div></section>
<section class="f-ivory" id="pros"><div class="wrap"><h2>Drafted or signed</h2><p class="ld">Newest first. Red means he reached the majors.</p><div class="yrs">${ys.map(y => { const l = pros.filter(p => p.y === y); return `<div class="yr"><span class="slice lg${l.some(mj) ? ' on' : ''}">${y}</span><ul>${l.map(p => `<li${mj(p) ? ' class="mj"' : ''}><b>${p.n}</b><em>${p.t}. ${p.r}.</em></li>`).join('')}</ul></div>`; }).join('')}</div><p>Played here and not on the list? <a href="contact.html">Tell us</a>.</p></div></section>`);
    let d = '', full = false; const inp = $('#as'), hb = $('#hb');
    const mark = (s, k) => { const i = k ? s.toLowerCase().indexOf(k) : -1; return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + k.length)) + '</mark>' + esc(s.slice(i + k.length)); };
    const draw = () => {
      const k = inp.value.trim().toLowerCase(); let l = all.filter(c => !d || c.d === d).map(c => ({ c, hit: k ? new Set(c.p.map((n, i) => n.toLowerCase().includes(k) ? i : -1).filter(i => i >= 0)) : null })).filter(x => !k || x.hit.size || x.c.c.toLowerCase().includes(k));
      const n = l.length, dr = k ? pros.filter(p => (p.n + ' ' + p.t).toLowerCase().includes(k)) : []; $('.cnt').textContent = k ? (n ? `Found at ${n} college${n > 1 ? 's' : ''}` : dr.length ? 'Found in the pros' : 'Not on the list. Try a last name.') : d ? `${n} colleges` : 'Tap a horn to read the names';
      const cut = !k && !full && n > 10; if (cut) l = l.slice(0, 10); $('.mr').hidden = !cut;
      hb.innerHTML = (dr.length ? `<ul class="dl">${dr.map(p => `<li><span class="slice${mj(p) ? ' on' : ''}">${p.y}</span><span><b>${mark(p.n, k)}</b><br>${mark(p.t, k)}. ${p.r}.</span></li>`).join('')}</ul>` : '') + l.map(x => collegeHorn(x.c, max, x.hit, k ? { names: x.c.p.map(m => mark(m, k)).join(', ') } : 0, mark(x.c.c, k))).join('');
    };
    inp.oninput = draw; $('#more').onclick = () => { full = true; draw(); };
    wireChips((g, v) => { d = v; full = false; draw(); }); draw(); wireCollege(hb);
    if (location.hash === '#pros') setTimeout(() => $('#pros').scrollIntoView({ behavior: 'auto' }), 80);
  };

  /* a ring for each month that has something in it */
  P.schedule = () => {
    const by = {}, add = (k, h) => (by[k] = by[k] || []).push(h), now = ym(today);
    D.results.forEach(r => add(r.m, `<${HAS.includes(r.a) ? `a href="${teamUrl(r.a)}"` : 'div'} class="dr"><span class="slice lg${r.r === 'Champions' ? ' on' : ''}">${r.a}U</span><span>${resTag(r.r)}<strong>${r.t}</strong><em>${r.d}. ${r.w}.</em>${r.x ? `<em>${r.x}</em>` : ''}</span>${HAS.includes(r.a) ? go + '</a>' : '</div>'}`));
    D.clinics.filter(c => dt(c.d) >= today).forEach(c => add(c.d.slice(0, 7), dateRow(itemC(c))));
    D.programs.filter(p => dt(p.to) >= today).forEach(p => { for (let d = new Date(dt(p.from).getFullYear(), dt(p.from).getMonth(), 1); d <= dt(p.to); d.setMonth(d.getMonth() + 1)) if (ym(d) >= now) { const x = itemP(p); if (ym(x.d) < ym(d)) x.d = new Date(0); add(ym(d), dateRow(x)); } });
    const ks = Object.keys(by).sort(), nm = k => MONTH[+k.slice(5) - 1] + ' ' + k.slice(0, 4), first = ks.find(k => k >= now) || ks[ks.length - 1];
    shell(top('Tap a month', 'Last season is at the tip. This winter is at the base.', `<div class="pick" id="pk">${pickHorn(ks.map(k => [k, MON[+k.slice(5) - 1], nm(k)]))}</div>`, 'tk') + `
<section class="f-white"><div class="wrap"><h2 id="mh"></h2><div class="drs" id="ml" aria-live="polite"></div><p class="note" id="mn"></p></div></section>
<section class="f-sky"><div class="wrap">${pic('night-game', 'wide')}</div></section>`);
    wireRings($('#pk'), k => { $('#mh').textContent = nm(k); $('#ml').innerHTML = by[k].join(''); $('#mn').textContent = k >= now ? 'All at the Bullpen, 40040 Grand River Ave, Novi.' : 'Highlights, not every game.'; })(first);
  };

  P.tryouts = () => {
    const a0 = +q.get('age') || store.age || 12;
    shell(`<section class="hero tr f-sky" id="hero"><div class="stage">${bulls()}<h1>Want to <br>be a Bull?</h1><p class="hint">Tap his age.</p></div></section>
<section class="f-white"><div class="wrap two"><div><form class="fm" id="tf"><h2 id="th"></h2><p class="full">Families move and spots open up. Get on the list and we will call.</p>${fld('first', 'Player first name') + fld('last', 'Player last name') + fld('age', 'Age group', { sel: ageSel(), val: a0 }) + fld('pos', 'Main position', { sel: ['Pitcher', 'Catcher', 'Infield', 'Outfield', 'Not sure yet'] }) + fld('now', 'Team he plays for now', { opt: 1, cls: 'full' }) + parentFields()}<button class="btn red" type="submit">Put him on the list</button><p class="note">Sample form. Nothing is sent.</p></form></div>
<div><h2>Teams for 2027</h2><div class="tc">${D.teams.filter(t => t.y27).map(t => `<a href="${teamUrl(t.a)}"><span class="slice lg">${t.a}U</span>${countShort(t)}</a>`).join('')}</div><p>We are also looking for <b>17U and 18U</b> players.</p></div></div></section>
<section class="f-ivory"><div class="wrap"><h2>What comes with a spot</h2><ul class="gets"><li><b>The building</b>Unlimited access to the Bullpen, 12,000 square feet in Novi</li><li><b>The weight room</b>Strength and speed sessions at Athlete Lab</li><li><b>Extra work</b>Skill clinics only Bulls can sign up for</li></ul></div></section>
<section class="f-sky"><div class="wrap two mid">${pic('huddle', 'tall')}<div><h2>Not ready for travel yet?</h2><p>Come to a clinic first. Pick his age and see what is on this winter.</p><p><a class="btn navy" href="training.html">Winter training</a></p></div></div></section>`);
    const sel = $('#age'), title = a => { $('#th').textContent = a < 8 ? 'Ask about Little Bulls' : `Get on the ${a}U list`; };
    let cur = a0; const back = wireForm($('#tf'), f => [`${esc(f.get('first'))} is on the list`, `The ${+f.get('age') < 8 ? 'Little Bulls' : f.get('age') + 'U'} coach would call ${esc(f.get('parent'))} at ${esc(f.get('phone'))}.`], () => { sel.value = cur; });
    const set = wireAges($('#hero'), (a, user) => { cur = a; sel.value = a; title(a); if (user) back(); }); set(a0);
    sel.onchange = () => { if (sel.value) { store.age = +sel.value; set(+sel.value); } };
  };

  /* the number he picks goes on the back of a jersey as he types */
  P.register = () => {
    shell(`<section class="tp f-sky"><div class="wrap jr"><div><h1>Pick your number</h1><p class="ld">Registration for players who have been offered a 2027 spot.</p></div><svg class="jersey" viewBox="0 0 300 262" role="img" aria-label="The back of a white Bulls jersey"><path class="j-b" d="M104 12C122 24 178 24 196 12L236 26C262 38 280 66 290 104L240 122 232 100V252H68V100L60 122 10 104C20 66 38 38 64 26Z"/><path class="j-p" d="M10 104L60 122M290 104L240 122M104 12C122 30 178 30 196 12M68 242H232"/><text class="j-t" x="150" y="66" id="jt">BULLS</text><text class="j-n" x="150" y="158" id="jn">?</text></svg></div></section>
<section class="f-white"><div class="wrap nar"><form class="fm" id="rf"><h2>The player</h2>${fld('num', 'Jersey number he wants', { at: 'inputmode="numeric" maxlength="2" pattern="[0-9]{1,2}" title="One or two digits"' }) + fld('size', 'Jersey size', { sel: ['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult 2XL'] }) + fld('first', 'First name') + fld('last', 'Last name') + fld('age', 'Team age', { sel: ageSel(), val: q.get('age') || store.age || '' }) + fld('coach', 'Coach who offered the spot', { opt: 1 })}<h2>The parent</h2>${parentFields() + fld('second', 'Second contact', { opt: 1, cls: 'full' })}<button class="btn red" type="submit">Finish registration</button><p class="note">Sample form. Nothing is sent.</p></form></div></section>`);
    const n = $('#num'), draw = () => { n.value = n.value.replace(/\D/g, ''); $('#jn').textContent = n.value || '?'; }; n.oninput = draw;
    wireForm($('#rf'), f => [`${esc(f.get('first'))} is number ${esc(f.get('num'))}`, `A live form would email a receipt to ${esc(f.get('email'))} and put him on the coach's roster.`], w => { if (w === 'again') draw(); });
  };

  P.training = () => {
    const pick = q.get('pick'), pk = D.programs.find(p => p.id === pick) || D.clinics.find(c => c.id === pick);
    const ok = v => !pk || pk.all || (v >= pk.lo && v <= pk.hi), want = +q.get('age') || store.age;
    let a = want && ok(want) ? want : pk && !pk.all ? (pk.lo === 5 ? 6 : pk.lo) : 12; const cart = {};
    shell(`<section class="hero tr f-sky" id="hero"><div class="stage">${bulls()}<h1>Who is <br>training?</h1><p class="hint">Tap his age.</p></div></section>
<section class="f-ivory" id="fit"><div class="wrap"><h2 id="fh"></h2><div class="fit" aria-live="polite"></div><div id="gw"><form class="fm" id="gf" hidden><h2 id="gh">Hold his spot</h2><p class="full" id="gl"></p>${fld('first', 'Player first name') + fld('last', 'Player last name') + parentFields()}<button class="btn red" type="submit" id="gb">Hold his spot</button><p class="note">Sample form. No card is asked for and nothing is sent.</p></form></div></div></section>
<section class="f-white"><div class="wrap"><h2>Lessons</h2><p class="ld">By the lesson or five at a time.</p><div class="ls">${D.lessons.map(l => `<div class="le"><div><h3>${l.n}</h3><p>${l.w}</p></div><div class="pr"><b>${l.one}</b><span>one</span></div><div class="pr"><b>${l.five}</b><span>five</span></div></div>`).join('')}</div><p>${desk}: <a href="tel:${C.tel}">${C.phone}</a></p></div></section>
<section class="f-navy hump"><div class="wrap two mid"><div><h2>Where it happens</h2><p>Tunnels, batting cages, a turf area, a medicine ball wall and HitTrax, all under one roof on Grand River. You can rent the space by the half hour too.</p><p><a class="btn sky" href="bullpen.html">Inside the Bullpen</a></p></div>${pic('bullpen-tunnels')}</div></section>
<div class="bar" hidden><div class="wrap"><span>Total</span><b id="tt">$0</b><button type="button" class="btn ivory" id="bb">Hold his spot</button></div></div>`);
    const F = $('.fit'), form = $('#gf'), bar = $('.bar');
    const total = () => '$' + Object.values(cart).reduce((x, c) => x + c.p, 0);
    const tot = () => { const v = Object.values(cart), l = cart.little ? 'Ask about a spot' : 'Hold his spot'; $('#tt').textContent = total(); $('#gl').textContent = `${andList(v.map(c => c.n))}. ${total()}.`; $('#gh').textContent = $('#gb').textContent = $('#bb').textContent = l; if (v.length) back(); form.hidden = !v.length; bar.hidden = !v.length; document.body.classList.toggle('barred', !!v.length); };
    const mark = () => $$('.ops button', F).forEach(b => { const y = !!cart[b.dataset.id] && cart[b.dataset.id].i === b.dataset.i; b.setAttribute('aria-pressed', y); if (b.dataset.one) b.firstChild.textContent = y ? 'Added' : 'Add'; });
    const draw = () => {
      const f = fits(a); $('#fh').textContent = a < 8 ? 'For ages 5 to 7' : `For ${a}U`;
      const row = (id, n, s, opts) => `<div class="ft-r"><div class="ft-t"><h3>${n}</h3><p>${s}</p></div><div class="ops">${opts.map((o, i) => `<button type="button" data-id="${id}" data-i="${i}" data-p="${o[1]}" ${opts.length < 2 && o[1] ? 'data-one="1"' : ''} aria-pressed="false"><span>${opts.length < 2 && o[1] ? 'Add' : o[0]}</span>${o[1] ? ` <b>$${o[1]}</b>` : ''}</button>`).join('')}</div></div>`;
      F.innerHTML = f.cl.map(c => row(c.id, c.n, `${DAY[dt(c.d).getDay()]}, ${MON[dt(c.d).getMonth()]} ${dt(c.d).getDate()}, ${c.t}. With Bobby Marten and Anthony Hermelyn.`, [['Add', c.p]])).join('') + f.pr.map(p => row(p.id, p.n, `${dt(p.from) < today ? '<b>On now.</b> ' : ''}${p.when}, ${p.dates}. With ${p.who}. ${p.txt}`, p.opt)).join('') || '<p>Nothing on the calendar for this age today. Lessons run all year.</p>';
      Object.keys(cart).forEach(k => { if (!F.querySelector(`[data-id="${k}"]`)) delete cart[k]; }); mark(); tot();
    };
    const back = wireForm(form, f => cart.little ? ['Got it', `Someone would call ${esc(f.get('parent'))} at ${esc(f.get('phone'))} about ${esc(andList(Object.values(cart).map(c => c.n)))}.`] : [`${esc(f.get('first'))} is in`, `${esc(andList(Object.values(cart).map(c => c.n)))}. ${total()} due at the front desk.`], w => { if (w === 'sent') { Object.keys(cart).forEach(k => delete cart[k]); mark(); bar.hidden = true; document.body.classList.remove('barred'); } else { form.hidden = true; $('#fit').scrollIntoView(); } });
    F.addEventListener('click', e => { const b = e.target.closest('.ops button'); if (!b) return; const id = b.dataset.id; if (cart[id] && cart[id].i === b.dataset.i) delete cart[id]; else cart[id] = { i: b.dataset.i, p: +b.dataset.p, n: $('h3', b.closest('.ft-r')).textContent }; mark(); tot(); });
    new IntersectionObserver(e => bar.classList.toggle('off', e[0].isIntersecting)).observe($('#gw'));
    $('#bb').onclick = () => { form.scrollIntoView({ block: 'start' }); $('#first').focus({ preventScroll: true }); };
    const set = wireAges($('#hero'), v => { a = v; draw(); }); set(a);
    if (pick) { const b = F.querySelector(`[data-id="${pick}"]`); if (b) { b.click(); setTimeout(() => $('#fit').scrollIntoView({ behavior: 'auto' }), 80); } }
  };

  P.bullpen = () => {
    const u = 2.62, lh = 15 * u, x0 = 4, four = [0, 1, 2, 3], x1 = x0 + 70 * u + 6;
    const lane = (k, i, x, w) => { const y = 4 + i * lh; return `<g class="ln" role="button" tabindex="0" data-k="${k}" data-i="${i}" aria-label="${D.rent[k].n} ${i + 1}"><rect x="${x}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${lh.toFixed(1)}"/><path class="hp" d="M${x + 10} ${(y + lh / 2 - 5).toFixed(1)}h8v5l-4 4.5-4-4.5z"/><path class="rb" d="M${(x + w - 14).toFixed(1)} ${(y + lh / 2 - 5).toFixed(1)}v10"/><text x="${(x + w / 2 + 4).toFixed(1)}" y="${(y + lh / 2).toFixed(1)}">${k === 'cage' ? 'Cage' : 'Tunnel'} ${i + 1}</text></g>`; };
    shell(top('The Bullpen', 'Where the Bulls train, on Grand River in Novi. Tap a space to see what it costs.') + `
<section class="f-sky plan"><div class="wrap two"><div><svg class="fp" viewBox="0 0 340 214" role="group" aria-label="The spaces at the Bullpen. Tap one.">${four.map(i => lane('tunnel', i, x0, 70 * u)).join('')}${four.map(i => lane('cage', i, x1, 55 * u)).join('')}${[0, 1, 2].map(i => `<g class="ln tee" role="button" tabindex="0" data-k="tee" data-i="${i}" aria-label="Tee station ${i + 1}"><rect x="${(x0 + i * 112.4).toFixed(1)}" y="168" width="108.7" height="42"/><text x="${(x0 + i * 112.4 + 54.3).toFixed(1)}" y="189">Tee ${i + 1}</text></g>`).join('')}</svg><p class="note">Tunnels and cages are to scale. This is not a map of the room.</p></div><div class="rn" aria-live="polite"></div></div></section>
<section class="f-white"><div class="wrap bpx">${pic('bullpen-tunnels')}<div class="g3"><div><h3>What is inside</h3><p>12,000 square feet with tunnels, batting cages, a large turf area and a medicine ball wall. The four tunnels open up into one 70 by 60 foot turf field for ground balls.</p></div><div><h3>HitTrax</h3><p>Real time numbers and high speed video, in lessons and in practices.</p></div><div><h3>Bring your team</h3><p>Team instruction is $150 a practice or $700 for five, with two tunnels or cages included. Call us to set up a winter schedule.</p></div></div></div></section>
<section class="f-navy hump"><div class="wrap two"><div><h2>Open every day</h2><dl class="hrs">${C.hours.map(h => `<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('')}</dl></div><div><h2>Find it</h2><p>${C.addr1}<br>${C.addr2}</p><p>${desk}<br><a href="tel:${C.tel}">${C.phone}</a></p><p><a class="btn sky" href="${C.map}">Directions</a></p></div></div></section>`);
    let cur = { k: 'tunnel', i: 0 }, min = 60; const R = $('.rn'), fp = $('.fp');
    const draw = () => { const r = D.rent[cur.k]; $$('.ln', fp).forEach(l => l.classList.toggle('on', l.dataset.k === cur.k && +l.dataset.i === cur.i)); R.innerHTML = `<h2>${r.n} ${cur.i + 1}</h2><p>${cur.k === 'tee' ? '' : r.size + '. '}${r.txt}</p><div class="ops">${[30, 60, 90].map(m => `<button type="button" data-m="${m}" aria-pressed="${m === min}">${m} min <b>$${r.p[m]}</b></button>`).join('')}</div><p class="bk">${min} minutes is <b>$${r.p[min]}</b>. Call <a href="tel:${C.tel}">${C.phone}</a> to book it.</p>`; };
    const sel = g => { cur = { k: g.dataset.k, i: +g.dataset.i }; draw(); };
    fp.addEventListener('click', e => { const g = e.target.closest('.ln'); if (g) sel(g); }); fp.addEventListener('keydown', e => { const g = e.target.closest('.ln'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel(g); } });
    R.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { min = +b.dataset.m; draw(); } }); draw();
  };

  P.coaches = () => {
    const ages = D.teams.filter(t => named(t, '2026').length).map(t => t.a), a0 = ages.includes(store.age) ? store.age : 12;
    shell(top('Who coaches his age?', 'Tap a ring, 8U to 14U.', `<div class="pick" id="pk">${pickHorn(ages.map(a => [a, a + 'U', a + 'U']))}</div>`, 'tk') + `
<section class="f-navy who1"><div class="wrap" id="wc" aria-live="polite"></div></section>
<section class="f-white"><div class="wrap cos"><h2>At the Bullpen all year</h2><p class="ld">Several of the coaches here are on the alumni list too.</p>${D.coaches.map(c => `<article class="co"><div><h3>${c.n}</h3><p class="rl">${c.r}</p>${c.al ? `<p class="al"><span class="slice on">Bull</span>Alumni list, ${c.al}</p>` : ''}</div><div><ul>${c.b.map(x => `<li>${x}</li>`).join('')}</ul>${c.m ? `<p><a class="ml2" href="mailto:${C[c.m]}">${C[c.m]}</a></p>` : ''}</div></article>`).join('')}</div></section>`);
    wireAges($('#pk'), a => { const t = team(a); $('#wc').innerHTML = `<div class="wcs">${t.t.filter(x => x.c).map(x => `<div><span>${x.s} coach</span><b>${x.c}</b></div>`).join('')}</div><p><a class="btn sky" href="${teamUrl(a)}">${HAS.includes(a) ? 'Meet' : 'See'} ${a}U</a></p>`; })(a0);
  };

  /* the horn grows down the page: narrow and leaning at the tip in 1995, thick at the base today */
  P.history = () => {
    const H = D.history, n = H.length, x = v => v.toFixed(1), wd = i => (i ? .22 + .78 * Math.pow(i / n, .8) : .03) * 39, cx = i => 78 - 38 * Math.pow(Math.sin(Math.PI / 2 * Math.min(1, i / (n * .72))), 1.3) + 7 * Math.pow(i / n, 3);
    shell(top('Read the horn', 'A horn grows out from the tip. Start at 1995 and follow the rings down.') + `
<section class="f-sky hz"><div class="wrap"><ol class="hist">${H.map((h, i) => { const a = wd(i), b = wd(i + 1), p = cx(i), r = cx(i + 1), c = (p + r) / 2 + (i ? 0 : 3), m = (a + b) / 2 + (i ? 5 : 3); return `<li><div class="hg${i ? '' : ' tipp'}"><svg class="hs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="h-f" d="M${x(p - a)} 0Q${x(c - m)} 50 ${x(r - b)} 100H${x(r + b)}Q${x(c + m)} 50 ${x(p + a)} 0Z"/><path class="h-sh" d="M${x(p + a * .4)} 0Q${x(c + m * .4)} 50 ${x(r + b * .4)} 100H${x(r + b)}Q${x(c + m)} 50 ${x(p + a)} 0Z"/><path class="h-l" d="M${x(p - a)} 0Q${x(c - m)} 50 ${x(r - b)} 100M${x(r + b)} 100Q${x(c + m)} 50 ${x(p + a)} 0"/></svg><i style="left:${x(r)}%;width:${x(b * 2)}%"></i></div><div class="ht"><b class="hy">${h.y}</b><h2>${h.t}</h2><p>${h.x}</p>${h.im ? `<div class="hi">${h.im.map(k => pic(k, 'print')).join('')}</div>` : ''}</div></li>`; }).join('')}</ol></div></section>
<section class="f-navy hump"><div class="wrap two mid"><div><h2>Where they went next</h2><p>More than 400 college commitments, and a Bull in the majors.</p><p><a class="btn sky" href="alumni.html">Look them up</a></p></div>${pic('aabc-champions')}</div></section>`);
  };

  P.photos = () => shell(`<section class="tp f-sky phs"><div class="wrap"><h1>Photos</h1><div class="pg">${D.photos.map(p => pic(p[0], (/world/.test(p[0]) ? 'print ' : '') + 'k-' + p[0])).join('')}</div></div></section>`);

  /* news dates hang on ear tags */
  P.news = () => shell(top('News', '', '', 'nt') + `<section class="f-white"><div class="wrap nws">${D.news.map(n => { const [md, y] = n.d.split(', '), [m, d] = md.split(' '); return `<article class="nw"><p class="tag"><b>${m.slice(0, 3)} ${d}</b><span>${y}</span></p><div><h2>${n.t}</h2><p>${n.x}</p>${n.im ? `<div class="g2">${[].concat(n.im).map(k => pic(k)).join('')}</div>` : ''}${n.l ? `<p><a class="lk" href="${n.l[0]}">${n.l[1]} ${go}</a></p>` : ''}</div></article>`; }).join('')}</div></section>`);

  /* sponsors hang on the outfield wall */
  P.sponsors = () => { const S = D.sponsors, c = s => { const i = `<img src="img/sponsors/${s[0]}.webp${V}" alt="${esc(s[1])}" loading="lazy">`; return s[2] ? `<a href="${s[2]}">${i}</a>` : `<div>${i}</div>`; };
    shell(top('Our outfield wall', 'These businesses back the Bulls. Use them, and tell them why.', '', 'wt') + `<section class="wall"><div class="wrap"><h2>Grand slam sponsors</h2><div class="sp big">${S.slam.map(c).join('')}</div><h2>Home run sponsors</h2><div class="sp">${S.hr.map(c).join('')}</div><h2>Base hit sponsors</h2><ul class="hits">${S.hit.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div></section><section class="f-white"><div class="wrap two mid"><div><h2>Room on the wall</h2><p>Ask Sean Gallagher how it works.</p></div><p><a class="btn red" href="contact.html?to=sean">Write to Sean</a></p></div></section>`); };

  P.contact = () => {
    shell(`<section class="tp f-sky"><div class="wrap ctop"><div><h1>Call, write or walk in</h1></div><a class="tag big" href="tel:${C.tel}"><span>${desk}</span><b>${C.phone}</b></a></div></section>
<section class="f-white"><div class="wrap two"><div class="ct"><h2>Walk in</h2><p>${C.addr1}<br>${C.addr2}<br><a href="${C.map}">Directions</a></p><dl class="hrs">${C.hours.map(h => `<dt>${h[0]}</dt><dd>${h[1]}</dd>`).join('')}</dl><h2>Write</h2><p><b>Sean Gallagher</b>, President<br><a href="mailto:${C.sean}">${C.sean}</a></p><p><b>Anthony Hermelyn</b>, Director<br><a href="mailto:${C.anthony}">${C.anthony}</a></p></div>
<div><form class="fm" id="cf"><h2>Send a note</h2>${fld('who', 'Who is it for', { sel: [['sean', 'Sean Gallagher, President'], ['anthony', 'Anthony Hermelyn, Director'], ['desk', 'The front desk']], val: q.get('to') || 'sean', cls: 'full' }) + fld('parent', 'Your name', { ac: 'name' }) + fld('email', 'Your email', { type: 'email', ac: 'email' }) + fld('msg', 'What do you need', { area: 1, cls: 'full' })}<button class="btn red" type="submit">Send it</button><p class="note">Sample form. Nothing is sent.</p></form></div></div></section>`);
    wireForm($('#cf'), f => ['Got it', `${esc(f.get('parent'))}, someone would write back to ${esc(f.get('email'))}.`]);
  };

  (P[page] || P.index)();
})();

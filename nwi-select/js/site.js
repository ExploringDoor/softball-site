(function () {
  const D = window.D, S = D.spots, $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const page = document.body.dataset.page, qs = new URLSearchParams(location.search);
  const NINE = ['P', 'C', '1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF'], ALL = NINE.concat('BAT');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const either = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const twins = t => D.teams.filter(x => x.age === t.age).length > 1;
  const tname = t => t.age + 'U' + (twins(t) ? ' ' + t.last : '');
  const wants = (t, p) => !t.full && (t.any || (t.need || []).includes(p));
  const ph = `<span class="nb">${D.phone}</span>`;
  const lit = t => t.spot ? NINE : NINE.filter(p => wants(t, p));
  const from = v => `From ${v.parent}, ${v.cell}${v.email ? ', ' + v.email : ''}.`;
  const NOUN = { P: 'a pitcher', C: 'a catcher', '1B': 'a first baseman', '2B': 'a middle infielder', SS: 'a middle infielder', '3B': 'a third baseman', LF: 'an outfielder', CF: 'a center fielder', RF: 'an outfielder' };

  const NAV = [['Teams', 'teams.html'], ['Lessons', 'lessons.html'], ['Camps', 'camps.html'], ['Tryouts', 'tryouts.html'], ['The program', 'program.html'], ['Champions', 'champions.html'], ['Coaches', 'coaches.html'], ['News', 'news.html'], ['Contact', 'contact.html']];

  /* ---------- the field ---------- */
  let uid = 0;
  function park(o) {
    const k = 'f' + (++uid), hx = 187.5, hy = 360;
    let rings = '';
    for (let r = 336, i = 0; r > 0; r -= 28, i++) rings += `<circle cx="${hx}" cy="${hy}" r="${r}" fill="${i % 2 ? '#6db5ea' : '#80c1f0'}"/>`;
    const bags = [[262.5, 285], [187.5, 210], [112.5, 285]].map(b => `<rect x="${b[0] - 6}" y="${b[1] - 6}" width="12" height="12" fill="#fff" transform="rotate(45 ${b[0]} ${b[1]})"/>`).join('');
    const svg = `<svg viewBox="0 0 375 425" aria-hidden="true"><defs>
      <clipPath id="${k}a"><path d="M0,80Q187.5,28 375,80V720H0Z"/></clipPath>
      <clipPath id="${k}b"><path d="M187.5,376L-150,38.5V-60H525V38.5Z"/></clipPath>
      <path id="${k}t" d="M0,66Q187.5,14 375,66"/></defs>
      <g clip-path="url(#${k}a)"><rect width="375" height="720" fill="#6db5ea"/>${rings}
        <path d="M0,172.5L187.5,360L375,172.5V720H0Z" fill="#0a2344" opacity=".13"/>
        <path d="M0,86Q187.5,34 375,86" fill="none" stroke="#3a86c4" stroke-width="14"/>
        <g clip-path="url(#${k}b)"><circle cx="${hx}" cy="288" r="114" fill="#0a2344"/></g>
        <path d="M187.5,346L249,284.5L187.5,223L126,284.5Z" fill="#80c1f0"/><path d="M187.5,346L249,284.5L218,253.5L156.5,315Z" fill="#6db5ea"/>
        <circle cx="${hx}" cy="361" r="33" fill="#0a2344"/>
        <path d="M187.5,360L-5,167.5M187.5,360L380,167.5" stroke="#fff" stroke-width="3"/>
        <path d="M151,345h20v32h-20zM204,345h20v32h-20z" fill="none" stroke="#fff" stroke-width="2"/>
        ${bags}<path d="M180,352h15v8l-7.5,7l-7.5,-7z" fill="#fff"/></g>
      <path d="M0,32Q187.5,-20 375,32V80Q187.5,28 0,80Z" fill="#0a2344"/>
      <path d="M0,35.5Q187.5,-16.5 375,35.5" fill="none" stroke="#6db5ea" stroke-width="7"/>
      <path d="M0,79Q187.5,27 375,79" fill="none" stroke="#fff" stroke-width="3"/>
      <text class="wall-t" text-anchor="middle" font-size="${o.size || 31}"><textPath href="#${k}t" startOffset="50%">${esc(o.wall)}</textPath></text></svg>`;
    const spots = (o.bat ? ALL : NINE).map(p => {
      const st = o.state ? o.state(p) : 'open', s = S[p], pos = `left:${s.x / 3.75}%;top:${s.y / 4.25}%`, lab = p === 'BAT' ? 'Hit' : p;
      if (st === 'dim') return `<span class="spot dim" style="${pos}" aria-hidden="true">${lab}</span>`;
      if (o.href) return `<a class="spot" style="${pos}" href="${o.href(p)}" aria-label="${s.n}${o.plain ? '' : ', open'}">${lab}</a>`;
      return `<button type="button" class="spot" data-p="${p}" style="${pos}" aria-pressed="false" aria-label="${s.n}">${lab}</button>`;
    }).join('');
    const tags = (o.tags || []).map(t => `<span class="tag" style="left:${t[0] / 3.75}%;top:${t[1] / 4.25}%">${t[2]}</span>`).join('');
    return `<div class="park" ${o.id ? `id="${o.id}"` : ''}><div class="lawn">${svg}${o.note ? `<p class="chalk">${o.note}</p>` : ''}${tags}${spots}</div></div>`;
  }
  /* small field: a white dot is an open spot, or the part of the game being shown */
  const MP = { P: [32, 42], C: [32, 59], '1B': [47, 39], '2B': [40, 29], '3B': [17, 39], SS: [24, 29], LF: [12, 19], CF: [32, 11], RF: [52, 19], BAT: [32, 52] };
  function mini(on, cls, any) {
    const dots = any ? NINE.map(p => `<circle cx="${MP[p][0]}" cy="${MP[p][1]}" r="2.6" fill="#3a74ab"/>`).join('') + '<rect x="7" y="21" width="50" height="21" rx="10.5" fill="#fff" stroke="#0a2344" stroke-width="1.6"/><text x="32" y="36.2" text-anchor="middle" class="jnum" font-size="13.5" fill="#0a2344">Open</text>' : NINE.concat(on.includes('BAT') ? 'BAT' : []).map(p => {
      const up = on.includes(p);
      return `<circle cx="${MP[p][0]}" cy="${MP[p][1]}" r="${up ? 4.7 : 2.6}" fill="${up ? '#fff' : '#3a74ab'}" ${up ? 'stroke="#0a2344" stroke-width="1.6"' : ''}/>`;
    }).join('');
    return `<svg class="mini ${cls || ''}" viewBox="0 0 64 65" aria-hidden="true"><path d="M32,58L1,27Q8,1 32,1T63,27Z" fill="#6db5ea"/><path d="M32,58L10,36Q14,22 32,22T54,36Z" fill="#0a2344"/><path d="M32,52L44,40L32,28L20,40Z" fill="#80c1f0"/>${on.includes('BAT') ? '<path d="M33,50Q42,28 42.5,10" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="4.5 3.5"/><circle cx="42.6" cy="8.5" r="3.6" fill="#fff" stroke="#0a2344" stroke-width="1.6"/>' : ''}${dots}</svg>`;
  }

  /* ---------- shell ---------- */
  const here = NAV.findIndex(n => n[1] === page + '.html'), cur = i => i === here ? 'aria-current="page"' : '';
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#app">Skip to the page</a>
    <header class="top"><a class="brand" href="index.html" aria-label="All Aspects NWI Select, home"><img src="img/mark.webp" width="527" height="584" alt=""><span>All Aspects<b>NWI Select</b></span></a>
    <nav class="wide" aria-label="Main">${NAV.map((n, i) => `<a href="${n[1]}" ${cur(i)}>${n[0]}</a>`).join('')}</nav>
    <a class="ring" href="tel:${D.tel}" aria-label="Call or text ${D.phone}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5l3 .8 1.2 4-1.9 1.700a13 13 0 0 0 5.2 5.2l1.7-1.9 4 1.2.8 3c-.4 1.700-1.800 2.500-3.200 2.500C10.500 20 4 13.500 4 6.700c0-1.400.8-2.800 2.500-3.200z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button></header>
    <div class="menu" id="menu" hidden><ol>${NAV.map((n, i) => `<li><a href="${n[1]}" ${cur(i)}><i>${i + 1}</i>${n[0]}</a></li>`).join('')}</ol><p><a href="photos.html">Photos</a><a href="register.html">Uniforms and sign up</a><a href="lessons.html#gift">Gift certificates</a></p></div>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="foot"><div class="wrap"><img src="img/logo-white.webp" width="616" height="765" alt="NWI Select"><div>
    <p><b>${D.full}</b><br>${D.addr.join('<br>')}</p><p><a href="tel:${D.tel}">${D.phone}</a> call or text<br><a href="mailto:${D.email}">${D.email}</a></p>
    <p><a href="photos.html">Photos</a> <a href="register.html">Uniforms</a> <a href="${D.fb}" rel="noopener">Facebook</a></p></div></div>
    <p class="fine">Sample site built for All Aspects NWI Select by Main Line Web Design. Not the club's official site.</p></footer>`);
  const burger = $('.burger'), menu = $('#menu');
  burger.onclick = () => { const o = menu.hidden; menu.hidden = !o; burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; document.body.classList.toggle('lock', o); };
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!menu.hidden) burger.click(); closeSheet(); closeBox(); } });

  /* page top: the chest of a 2026 jersey. '' is the white one, 'blue' the light blue one, 'road' the navy one */
  const chest = (title, lede, no, kit) => `<header class="chest ${kit || ''}"><div class="neck"><i></i>${kit === 'blue' ? '<img src="img/mark.webp" width="527" height="584" alt="">' : '<span>All Aspects</span>'}</div><div class="band"><h1>${title}</h1></div><div class="wrap under"><p>${lede}</p><b class="no" aria-hidden="true">${no}</b></div></header>`;
  const pic = (f, w, h, alt, cls, eager) => `<img class="${cls || ''}" src="img/${f}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

  /* ---------- teams ---------- */
  const row = t => `<li><a href="team.html?t=${t.id}" class="${t.full ? 'full' : ''}"><b>${t.age}U</b><span>${t.mgr}<em>${t.line}</em></span>${mini(lit(t), '', t.spot)}</a></li>`;
  const card = () => `<ol class="card"><li class="cardhead"><span>2027 teams</span><span>White dot, open spot</span></li>${D.teams.map(row).join('')}</ol>`;
  const coachesFor = (a, sp) => D.staff.filter(c => sp ? c[sp].includes(a) : c.b.includes(a) || c.s.includes(a));

  /* ---------- position panel ---------- */
  function panel(p) {
    const s = S[p], hit = p === 'BAT', open = D.teams.filter(t => !t.full), named = open.filter(t => (t.need || []).includes(p)), any = open.filter(t => t.any && !named.includes(t)), spare = open.filter(t => t.spot);
    const link = t => `<a href="team.html?t=${t.id}">${tname(t)}</a>`, who = g => list(coachesFor(s.a, g).map(c => c.name)), low = s.l.toLowerCase();
    const teams = hit ? '<p class="lab">On a full time team</p><p>Every team gets a 60 minute hitting practice each week over the winter at Triple Crown in Schererville.</p>'
      : (named.length ? `<p class="lab">2027 teams asking for ${NOUN[p]}</p><ul class="asks">${named.map(t => `<li><a href="team.html?t=${t.id}"><b>${t.age}U</b>${t.mgr}</a></li>`).join('')}</ul>` : '')
      + `<p class="also">${any.length ? `<b>${named.length ? 'Open to any position' : 'Teams that will look at ' + NOUN[p]}</b> ${list(any.map(link))}<br>` : ''}<b>Also have an open spot</b> ${list(spare.map(link))}</p>`;
    const lessons = `<p class="lab">${s.l} lessons, $45 for 30 minutes, $80 for an hour</p><p>Baseball: ${who('b')}<br>Softball: ${who('s')}</p>`;
    const book = `lessons.html?a=${s.a}`;
    return `<div class="pn-head"><div class="pn-top"><b class="disc">${hit ? 'Hit' : p}</b><h2>${s.n}</h2><button type="button" class="x">Close</button></div>
      <div class="swap" role="group" aria-label="Change position">${ALL.map(q => `<button type="button" data-p="${q}" aria-pressed="${q === p}" aria-label="${S[q].n}">${q === 'BAT' ? 'Hit' : q}</button>`).join('')}</div></div>
      ${teams}${hit ? `${lessons}<p class="act"><a class="btn" href="${book}">Book a hitting lesson</a></p>`
        : `<p class="act"><a class="btn" href="tryouts.html?p=${p}">Ask for a tryout at ${s.n.toLowerCase()}</a></p>${lessons}<p><a class="lnk" href="${book}">Book a ${low} lesson</a></p>`}`;
  }
  function closeSheet() { const pn = $('#panel'); if (pn && pn.classList.contains('up')) { pn.classList.remove('up'); $('#scrim').classList.remove('up'); $$('#field .spot').forEach(b => b.setAttribute('aria-pressed', 'false')); } }

  /* ---------- photos ---------- */
  let set = [], at = 0, back = null;
  function closeBox() { const b = $('.box'); if (b) { b.remove(); document.body.classList.remove('lock'); if (back) back.focus({ preventScroll: true }); } }
  function turn(i) {
    at = (i + set.length) % set.length;
    const b = $('.box'), a = set[at], im = $('img', b);
    b.classList.remove('zoom'); im.style.width = ''; im.src = a.getAttribute('href'); im.alt = a.dataset.big; $('.bx-cap p', b).textContent = a.dataset.big; $('.bx-top span', b).textContent = `${at + 1} of ${set.length}`;
  }
  function zoom() {
    const b = $('.box'), im = $('.box img'), v = $('.bx-pic'), on = !b.classList.contains('zoom'), wide = on ? Math.max(im.clientWidth * 2, v.clientHeight * im.naturalWidth / im.naturalHeight) : 0;
    b.classList.toggle('zoom', on); im.style.width = on ? Math.round(wide) + 'px' : '';
    if (on) { v.scrollLeft = (v.scrollWidth - v.clientWidth) / 2; v.scrollTop = (v.scrollHeight - v.clientHeight) / 2; }
  }
  function openBox(a) {
    set = $$('[data-big]'); back = a;
    document.body.insertAdjacentHTML('beforeend', `<div class="box ${set.length < 2 ? 'solo' : ''}" role="dialog" aria-modal="true" aria-label="Photo"><div class="bx-top"><span></span><button type="button" data-x>Close</button></div><div class="bx-pic"><img alt=""></div><div class="bx-cap"><button type="button" data-go="-1">Previous</button><p aria-live="polite"></p><button type="button" data-go="1">Next</button></div></div>`);
    document.body.classList.add('lock'); turn(set.indexOf(a)); $('[data-x]').focus({ preventScroll: true });
    const v = $('.bx-pic'); let x = 0, y = 0, one = false;
    v.addEventListener('touchstart', e => { one = e.touches.length === 1; x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    v.addEventListener('touchend', e => {
      const t = e.changedTouches[0], dx = t.clientX - x, dy = t.clientY - y, pinched = window.visualViewport && visualViewport.scale > 1.05;
      if (one && !pinched && set.length > 1 && !$('.box').classList.contains('zoom') && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(at + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-big]');
    if (a) { e.preventDefault(); openBox(a); return; }
    if (!e.target.closest('.box')) return;
    const g = e.target.closest('[data-go]');
    if (g) turn(at + +g.dataset.go); else if (e.target.tagName === 'IMG') zoom(); else if (e.target.closest('[data-x]') || e.target.classList.contains('bx-pic')) closeBox();
  });
  addEventListener('keydown', e => {
    if (!$('.box')) return;
    if (e.key === 'ArrowRight') turn(at + 1); else if (e.key === 'ArrowLeft') turn(at - 1);
    else if (e.key === 'Tab') { const f = $$('.box button').filter(b => b.offsetParent), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  const shot = (f, w, h, cap, eager) => `<a class="shot" href="img/${f}" data-big="${esc(cap)}">${pic(f, w, h, cap, '', eager)}</a>`;
  const win = (w, i) => `<article class="win"><div class="winpic">${shot(w.img, w.w, w.h, `${w.team}, ${w.t}, ${w.when}`, i === 0)}<span class="plate"><b>${w.plate}</b>${w.y}</span></div><div class="wintxt"><h3>${w.t}</h3><p>${w.team}, ${w.when}${w.d ? '. ' + w.d : ''}</p></div></article>`;

  /* ---------- forms: sample only, nothing leaves the page ---------- */
  const inp = (l, n, t, x) => `<label>${l}<input name="${n}" type="${t || 'text'}" ${x === undefined ? 'required' : x} autocomplete="off"></label>`;
  const person = `<div class="two">${inp("Player's first name", 'player')}${inp('Your name', 'parent')}${inp('Your cell', 'cell', 'tel')}${inp('Your email', 'email', 'email', '')}</div>`;
  function wire(f, text) {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f)), msg = text(v); if (!msg) return;
      f.innerHTML = `<div class="done" tabindex="-1"><h2>Got it, ${esc(v.parent || 'thanks')}.</h2><p>This is the message that would land on the club's phone:</p><blockquote>${esc(msg)}</blockquote><p class="hint">Sample site. Nothing was sent. To reach the club for real, call or text ${ph}.</p></div>`;
      $('.done', f).focus({ preventScroll: true }); $('.done', f).scrollIntoView({ block: 'center' });
    });
  }
  const pick = (g, key, val) => $$(`[data-${key}]`, g).forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === String(val)));

  /* ---------- the 2026 jerseys, drawn from the team photos ---------- */
  const KIT = {
    white: { body: '#fff', line: '#6db5ea', band: '#0a2344', neck: '#0a2344', edge: '#a9bccd', script: '#0a2344', sel: 'select-white.webp', num: '#0a2344', out: '#6db5ea', nwi: '#8cc6f0' },
    blue: { body: '#57b1e8', line: '#fff', band: '#0a2344', neck: '#2f86c0', edge: '#2f86c0', sel: 'select-white.webp', num: '#0a2344', out: '#fff', nwi: '' },
    road: { body: '#0e2a50', line: '#fff', band: '#9aa3ad', neck: '#1d4273', edge: '#061730', script: '#fff', sel: 'select-road.webp', num: '#fff', out: '#7c8794', nwi: '' }
  };
  function jersey(kit) {
    const c = KIT[kit], id = 'j' + (++uid), body = 'M166,32C148,45 126,54 104,62C113,92 117,128 114,164C117,224 118,300 108,414C150,433 290,433 332,414C322,300 323,224 326,164C323,128 327,92 336,62C314,54 292,45 274,32L220,98Z';
    const arm = 'M104,62C76,73 58,94 45,122L9,196C26,212 52,222 78,227L114,164C117,128 113,92 104,62Z';
    const wrap = (y, h, f) => `<path d="M-70,${y}Q0,${y + 7} 70,${y}" fill="none" stroke="${f}" stroke-width="${h}"/>`;
    const sleeve = (flip, extra) => `<g ${flip ? 'transform="translate(440,0) scale(-1,1)"' : ''}><g clip-path="url(#${id}s)"><path d="${arm}" fill="${c.body}"/><g transform="translate(43.5,211.5) rotate(24.4)">${wrap(-28, 12, c.line)}${wrap(-57, 47, c.band)}${wrap(-86, 12, c.line)}</g><path d="M114,164L78,227L64,224C84,196 100,164 104,120Z" fill="#0a2344" opacity=".08"/></g><path d="${arm}" fill="none" stroke="${c.edge}" stroke-width="1.6" stroke-linejoin="round"/></g>${extra}`;
    const flag = '<g transform="translate(366,163) rotate(-24.4)"><rect width="25" height="16" fill="#fff"/><path d="M0,1.7H25M0,5.1H25M0,8.5H25M0,11.9H25M0,15H25" stroke="#c23a3f" stroke-width="1.7"/><rect width="11" height="8.5" fill="#2a4a86"/></g>';
    return `<defs><clipPath id="${id}b"><path d="${body}"/></clipPath><clipPath id="${id}s"><path d="${arm}"/></clipPath></defs>
      ${sleeve(0, '<image href="img/mark-white.webp" x="51" y="146" width="27" height="30" transform="rotate(24.4 64 161)"/>')}${sleeve(1, flag)}
      <g clip-path="url(#${id}b)"><path d="${body}" fill="${c.body}"/>
        <path d="M90,152Q220,166 350,152" fill="none" stroke="${c.line}" stroke-width="13"/><path d="M90,191Q220,205 350,191" fill="none" stroke="${c.band}" stroke-width="66"/><path d="M90,230Q220,244 350,230" fill="none" stroke="${c.line}" stroke-width="13"/>
        <path d="M108,414C121,320 116,230 114,150C134,210 138,320 126,424Z" fill="#0a2344" opacity=".09"/><path d="M332,414C319,320 324,230 326,150C306,210 302,320 314,424Z" fill="#0a2344" opacity=".09"/>
        <path d="M150,428C160,372 158,330 146,286C172,330 176,380 168,430Z" fill="#0a2344" opacity=".05"/><path d="M300,428C286,376 288,340 300,300C276,336 270,386 278,430Z" fill="#0a2344" opacity=".05"/></g>
      <path d="${body}" fill="none" stroke="${c.edge}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M172,28Q220,46 268,28L220,86Z" fill="#0a2344" opacity="${kit === 'white' ? '.16' : '.5'}"/>
      <path d="M169,32L220,93L271,32" fill="none" stroke="${c.neck}" stroke-width="11" stroke-linejoin="miter"/>
      ${c.script ? `<text x="238" y="135" class="jscript" font-size="22" fill="${c.script}">All Aspects</text>` : ''}
      ${c.nwi ? `<text x="220" y="186" text-anchor="middle" class="jnum" font-size="19" letter-spacing="3" fill="none" stroke="${c.nwi}" stroke-width="1">NWI</text>` : ''}
      <image href="img/${c.sel}" x="${c.nwi ? 154 : 147}" y="${c.nwi ? 192 : 181}" width="${c.nwi ? 132 : 146}" height="${c.nwi ? 27 : 35}"/>
      <text x="272" y="306" text-anchor="middle" class="jnum out" font-size="56" style="fill:${c.num};stroke:${c.out}"></text>`;
  }
  const closet = () => `<svg class="closet" viewBox="0 0 640 456" role="img" aria-label="Drawings of the white, light blue and navy NWI Select jerseys"><g transform="translate(-4,64) rotate(-5) scale(.8)">${jersey('blue')}</g><g transform="translate(294,34) rotate(5) scale(.8)">${jersey('road')}</g><g transform="translate(100,4)">${jersey('white')}</g></svg>`;

  /* ---------- pages ---------- */
  const P = {};
  P.index = () => `<section class="hero"><h1 class="sr">Where do you play? ${D.full}, travel baseball and private baseball and softball lessons in Schererville, Indiana</h1>
      <figure class="stands">${pic('hero.webp', 1400, 897, 'The 16U Wiersema team in white, navy and light blue NWI Select jerseys, holding the Purdue champion certificate', '', true)}<figcaption>16U Wiersema, champions at Purdue Northwest, 2026</figcaption></figure>
      ${park({ id: 'field', wall: 'Where do you play?', bat: true, note: 'Tap your<br>position', tags: [[187.5, 322, '4 teams need one'], [272, 397, '3 teams need one'], [187.5, 143, '2 teams need one']] })}
      <div class="where"><p><b>${D.full}</b>Travel baseball, 9U to 18U, and private baseball and softball lessons in Schererville, Indiana.</p><small>In the photo: 16U Wiersema, champions at Purdue Northwest, May 2026</small></div>
      <div class="scrim" id="scrim"></div><aside class="panel" id="panel" aria-live="polite"></aside></section>
    <section class="sec"><div class="wrap split"><div class="lead"><h2>Ten teams for 2027, 9U to 18U</h2><p>All Aspects has run travel baseball teams since 2007. Tryouts were in July, and these are the spots still open. Tap a team to see what its manager needs.</p><p><a class="lnk" href="teams.html#age">Which age group am I?</a></p><figure class="wideonly">${pic('purdue-opener-2025.webp', 1063, 776, '15U NWI Select, Purdue Opener champions, 2025', 'round')}<figcaption>15U, Purdue Opener champions, 2025</figcaption></figure></div>${card()}</div></section>
    <section class="sec sky"><div class="wrap"><h2>Private lessons, seven days a week</h2><p class="big">One coach and one player. Pick your game and what you want to work on.</p>
      <div class="seg game" id="game"><button type="button" data-g="b">Baseball</button><button type="button" data-g="s">Softball</button></div><div class="aspects" id="four"></div>
      <p class="price"><span><b>$45</b> 30 minutes</span><span><b>$80</b> one hour</span></p></div></section>
    <section class="sec"><div class="wrap split"><div class="lead"><h2>Camp days, December 28 and 30</h2><p>At Triple Crown in Schererville. Baseball for ages 10 to 14 and softball for 10U through 14U. Come for one session or stay for the day.</p><p><a class="btn" href="camps.html">Pick your sessions</a></p></div>
      <table class="clock"><caption class="sr">Camp times, the same both days</caption><tbody><tr><th scope="row">10:00</th><td><b>Baseball pitching</b>until 11:30, $55</td></tr><tr><th scope="row">12:00</th><td><b>Baseball hitting</b>until 1:30, $55</td></tr><tr><th scope="row">2:00</th><td><b>Softball pitching and hitting</b>until 3:30, $60</td></tr></tbody></table></div></section>
    <section class="sec navy"><div class="wrap"><h2>What they brought home in 2026</h2><div class="wins home-wins">${[1, 2, 3].map(i => win(D.wins[i], 9)).join('')}</div><p><a class="lnk" href="champions.html">All the championship photos</a></p></div></section>
    <section class="sec"><div class="wrap split rev"><div class="lead"><h2>Why it is called All Aspects</h2><p>Bryan Milburn could play every position on the field. When he opened the academy in 2007 he named it for that, so a player could come here for any part of the game.</p><p>He still runs it, teaches lessons and manages the 18U team.</p><p><a class="lnk" href="coaches.html">Meet the coaches</a></p></div><figure class="cap">${pic('bryan-milburn.webp', 960, 686, 'Bryan Milburn clapping from the field in 2012', 'round')}<figcaption>Bryan in 2012</figcaption></figure></div></section>
    <section class="dome">${pic('dome-practice.webp', 746, 950, 'Players in All Aspects shirts on the turf inside the Sparta Dome')}<div class="wrap"><h2>All winter under the dome</h2><p>From December to March every full time team hits for an hour at Triple Crown in Schererville and practices for 90 minutes at the Sparta Dome in Crown Point, each week.</p><p><a class="lnk" href="program.html">See the whole season</a></p></div></section>`;
  P.index.go = () => {
    const pn = $('#panel');
    const show = (p, tap) => { pn.innerHTML = panel(p); $$('#field .spot').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p)); if (tap) { pn.classList.add('up'); $('#scrim').classList.add('up'); } pn.scrollTop = 0; };
    $('#field').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) show(b.dataset.p, true); });
    pn.addEventListener('click', e => {
      const b = e.target.closest('.swap [data-p]');
      if (b) { show(b.dataset.p, true); $(`.swap [data-p="${b.dataset.p}"]`, pn).focus({ preventScroll: true }); }
      if (e.target.closest('.x')) closeSheet();
    });
    const wide = matchMedia('(min-width:940px)'), first = () => { if (wide.matches && !pn.innerHTML) show('C'); };
    first(); wide.addEventListener('change', first);
    $('#scrim').addEventListener('click', closeSheet);
    const game = g => { pick($('#game'), 'g', g); $('#four').innerHTML = Object.entries(D.aspects).map(([k, a]) => `<a href="lessons.html?a=${k}&s=${g}">${mini(a[1])}<b>${a[0]}</b><span>${list(coachesFor(k, g).map(c => c.name))}</span></a>`).join(''); };
    $('#game').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) game(b.dataset.g); });
    game('b');
  };

  P.teams = () => chest('Teams', 'Ten travel baseball teams for spring and summer 2027. The white dots are the spots each manager still needs.', 1) +
    `<section class="sec flush"><div class="wrap split"><div class="lead agebox" id="age"><h2>Which age group am I?</h2><p>The age you are on May 1 sets your team.</p><form class="age"><label>Birth month<select name="m">${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m, i) => `<option value="${i + 1}">${m}</option>`).join('')}</select></label><label>Birth year<select name="y">${Array.from({ length: 13 }, (_, i) => 2020 - i).map(y => `<option ${y === 2012 ? 'selected' : ''}>${y}</option>`).join('')}</select></label></form><p class="ans" aria-live="polite"></p><figure class="wideonly">${pic('silver-series-2025.webp', 1158, 804, 'NWI Select players with medals and a Game Day USA finalist banner, July 2025', 'round')}<figcaption>Game Day USA Silver Series finalist, July 2025</figcaption></figure></div>${card()}</div></section>
    <section class="sec sky"><div class="wrap"><h2>Have a team already?</h2><p class="big">Managers who want to bring a team into All Aspects, or a group of players looking for one, can email Bryan at <a href="mailto:${D.email}">${D.email}</a>.</p></div></section>`;
  P.teams.go = () => {
    const f = $('.age'), run = () => {
      const m = +f.m.value, y = +f.y.value, a = 2027 - y - (m > 5 ? 1 : 0), t = D.teams.filter(x => x.age === a);
      const edge = m === 5 ? ' If your birthday is after May 1, count one year younger.' : '';
      const say = t.length ? `You are ${a} on May 1, 2027. ${t.map(x => `<a href="team.html?t=${x.id}">${tname(x)}</a>${x.full ? ' is full' : ' has a spot'}`).join(', ')}.`
        : a < 9 ? 'The youngest 2027 team is 9U. Lessons are open now.' : a > 18 ? 'The oldest 2027 team is 18U.' : `You are ${a} on May 1, 2027. There is no ${a}U team on the 2027 list, so call or text Bryan at ${ph}.`;
      $('.ans').innerHTML = `<b>${a}U</b><span>${say}${edge}</span>`;
    };
    f.addEventListener('change', run); run();
  };

  P.team = () => {
    const i = Math.max(0, D.teams.findIndex(t => t.id === qs.get('t'))), t = D.teams[i], k = t.age < 15 ? D.youth : D.hs, young = t.age < 10, pr = D.teams[(i + 9) % 10], nx = D.teams[(i + 1) % 10], L = lit(t);
    document.title = `${tname(t)}, 2027, All Aspects NWI Select`;
    const w = D.wins.filter(x => x.y === 2026 && x.team.endsWith(' ' + t.last)), look = x => `<figure class="cap last">${shot(x.img, x.w, x.h, `${x.team}, ${x.t}, ${x.when}`, true)}<figcaption><b>${x.t}</b>${x.team}, ${x.when}</figcaption></figure>`;
    const dome = `<h2>${young ? 'Where teams train in winter' : 'Winter practice'}</h2><figure class="cap last">${pic('dome-practice.webp', 746, 950, 'Players in All Aspects shirts on the turf inside the Sparta Dome', 'round')}<figcaption>${D.indoor.map(p => `<b>${p[0]}, ${p[1].split(',')[0]}</b>${young ? '' : p[2] + '<br>'}`).join('')}</figcaption></figure>`;
    return chest(`${t.age}U<small>${t.mgr}</small>`, t.full ? 'The 2027 roster is full. The next tryouts are in July.' : t.long, t.age) +
      `<section class="tm"><div class="wrap split"><div>${park({ wall: t.full ? 'Full for 2027' : t.spot || (L.length === 9 ? 'Any position' : 'Still needed'), size: t.spot ? 27 : 29, plain: !!t.spot, state: p => L.includes(p) ? 'open' : 'dim', href: p => `tryouts.html?t=${t.id}&p=${p}` })}${w.length > 1 ? `<h2 class="sum">Last summer</h2>${look(w[0])}` : ''}</div>
      <div class="lead">${w.length ? (w.length < 2 ? '<h2>Last summer</h2>' : '') + look(w[w.length - 1]) : dome}
      <h2>${t.full ? 'Every spot is taken' : t.spot ? 'Where do you play?' : 'Is this your spot?'}</h2><p>${t.full ? 'Tryouts for the next season are held each July. Lessons are open to everybody all year.' : `Tryouts are private and confidential. ${t.ut ? 'A utility player who can pitch is on the list too. ' : ''}Tap ${t.spot ? 'your position' : 'a white spot'} on the field to ask for one, or call or text ${ph}.`}</p>
      <p>${t.full ? '<a class="btn" href="lessons.html">Book a lesson</a>' : `<a class="btn" href="tryouts.html?t=${t.id}">Ask for a private tryout</a>`}</p>
      <dl class="facts"><dt>Manager</dt><dd>${t.mgr}</dd><dt>Season</dt>${young ? `<dd>Call or text Bryan for the ${t.age}U schedule, ${ph}</dd>` : `<dd>${k.games}, ${k.when}</dd><dt>Winter</dt><dd>Practice twice a week, December to March${t.age > 14 ? ', until high school tryouts' : ''}</dd><dt>In season</dt><dd>Outdoor practice once a week</dd>`}</dl></div></div></section>
      <nav class="nextup" aria-label="More teams"><a href="team.html?t=${pr.id}"><span>Previous</span>${tname(pr)}</a><a href="teams.html"><span>All ten</span>Teams</a><a href="team.html?t=${nx.id}"><span>Next</span>${tname(nx)}</a></nav>`;
  };

  P.lessons = () => chest('Lessons', 'One coach, one player, any part of the game. By appointment, seven days a week, at Triple Crown in Schererville.', 2, 'blue') +
    `<section class="sec flush"><form class="wrap build" id="lesson"><fieldset><legend>Your game</legend><div class="seg"><button type="button" data-sport="b">Baseball</button><button type="button" data-sport="s">Softball</button></div></fieldset>
      <fieldset><legend>What part of the game?</legend><div class="aspects pickme">${Object.entries(D.aspects).map(([k, a]) => `<button type="button" data-a="${k}">${mini(a[1])}<b>${a[0]}</b></button>`).join('')}</div></fieldset>
      <fieldset><legend>Your coach</legend><div class="who" id="who"></div></fieldset>
      <fieldset><legend>How long, and how many?</legend><div class="seg"><button type="button" data-len="30">30 minutes, $45</button><button type="button" data-len="60">One hour, $80</button></div><div class="count"><button type="button" data-n="-1" aria-label="One less">&minus;</button><output id="n">1 lesson</output><button type="button" data-n="1" aria-label="One more">+</button></div></fieldset>
      <fieldset><legend>Days that work</legend><div class="days">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<button type="button" data-day="${d}" aria-pressed="false">${d}</button>`).join('')}</div></fieldset>
      <fieldset><legend>About you</legend>${person}</fieldset><div class="total"><span id="sum" aria-live="polite"></span><button class="btn" type="submit">Ask for this lesson</button></div></form></section>
    <section class="sec sky"><div class="wrap split">${pic('bleachers-2026.webp', 1116, 868, 'An NWI Select team in light blue and navy on the bleachers, summer 2026', 'round')}<div class="lead"><h2>Bring a team</h2><p>For group and team lessons, call or text ${ph} for pricing.</p><h2 id="gift">Gift certificates</h2><p>Good all year for lessons, camps and clinics. They come in $25 and $50.</p><div class="gifts">${D.gifts.map(g => `<a href="contact.html?g=${g}"><b>$${g}</b><span>All Aspects gift certificate</span></a>`).join('')}</div></div></div></section>`;
  P.lessons.go = () => {
    const f = $('#lesson'), st = { sport: qs.get('s') === 's' ? 's' : 'b', a: D.aspects[qs.get('a')] ? qs.get('a') : 'hit', who: qs.get('c') || '', len: 30, n: 1 };
    const c0 = D.staff.find(c => c.id === st.who);
    if (c0 && !c0.b.length) st.sport = 's';
    if (c0 && !c0[st.sport].includes(st.a)) st.a = c0[st.sport][0];
    const what = () => D.aspects[st.a][0].toLowerCase(), cost = () => D.price[st.len] * st.n;
    const draw = () => {
      pick(f, 'sport', st.sport); pick(f, 'a', st.a); pick(f, 'len', st.len);
      const cs = coachesFor(st.a, st.sport); if (!cs.some(c => c.id === st.who)) st.who = '';
      $('#who').innerHTML = [{ id: '', name: 'No preference', short: 'Bryan will match you up' }].concat(cs).map(c => `<button type="button" data-who="${c.id}" aria-pressed="${c.id === st.who}"><b>${c.name}</b><span>${c.short}</span></button>`).join('');
      $('#n').textContent = st.n + (st.n > 1 ? ' lessons' : ' lesson');
      $('#sum').innerHTML = `<b>$${cost()}</b> ${st.n > 1 ? st.n + ' x ' : ''}${st.len === 30 ? '30 minute' : 'one hour'} ${what()} lesson${st.n > 1 ? 's' : ''}`;
    };
    f.addEventListener('click', e => {
      const b = e.target.closest('button[type=button]'); if (!b) return; const d = b.dataset;
      if (d.day) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
      if (d.sport) st.sport = d.sport;
      if (d.a) st.a = d.a;
      if ('who' in d) st.who = d.who;
      if (d.len) st.len = +d.len;
      if (d.n) st.n = Math.min(10, Math.max(1, st.n + +d.n));
      draw();
    });
    wire(f, v => {
      const c = D.staff.find(x => x.id === st.who), o = $$('.days [aria-pressed=true]', f).map(x => x.dataset.day);
      return `Lesson request: ${st.n} x ${st.len} minute ${what()}, ${st.sport === 'b' ? 'baseball' : 'softball'}${c ? ', with ' + c.name : ''}. ${o.length ? 'Days: ' + o.join(', ') + '. ' : ''}Player: ${v.player}. ${from(v)} Total $${cost()}.`;
    });
    draw();
  };

  P.camps = () => chest('Winter camps', 'Monday, December 28 and Wednesday, December 30 at Triple Crown, <span class="nb">2208 US-41</span> in Schererville.', 3, 'blue') +
    `<section class="sec flush"><form class="wrap build" id="camp">${Object.entries(D.camps).map(([k, c]) => `<fieldset><legend>${c.t}<small>${c.who}</small></legend><div class="sess ${k}">${c.s.map(s => `<button type="button" data-s="${s[0]}" aria-pressed="false"><i>${s[1]}<b>${s[2].split(' ')[1]}</b></i><span><b>${s[3]}</b>${s[4]}</span></button>`).join('')}</div><p class="hint">${c.note}</p></fieldset>`).join('')}
      <fieldset><legend>About you</legend>${person}<div class="two">${inp("Player's age", 'age', 'number', 'required min="8" max="18" inputmode="numeric"')}</div></fieldset><div class="total"><span id="sum" aria-live="polite"></span><button class="btn" type="submit">Save my spot</button></div></form></section>
    <section class="sec sky"><div class="wrap split"><figure class="cap">${pic('camp-fastpitch.webp', 960, 720, 'Fastpitch players working on throwing at an All Aspects camp', 'round')}<figcaption>Fastpitch camp, from the 2016 photos</figcaption></figure><div class="lead"><h2>Camp makes a good gift</h2><p>All Aspects gift certificates come in $25 and $50, and they work for camps, clinics and lessons.</p><p><a class="lnk" href="lessons.html#gift">Gift certificates</a></p></div></div></section>`;
  P.camps.go = () => {
    const f = $('#camp'), on = new Set(), has = a => a.filter(x => on.has(x)).length, day = n => n === 2 ? 100 : n * 55;
    const cost = () => { const m = has(['m-p', 'm-h']), w = has(['w-p', 'w-h']); return (m + w === 4 ? 190 : day(m) + day(w)) + 60 * has(['m-s', 'w-s']); };
    const all = [...D.camps.base.s, ...D.camps.soft.s];
    const draw = () => { $('#sum').innerHTML = on.size ? `<b>$${cost()}</b> ${on.size} session${on.size > 1 ? 's' : ''}` : 'Tap the sessions you want'; };
    f.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const s = b.dataset.s; if (on.has(s)) on.delete(s); else on.add(s); b.setAttribute('aria-pressed', on.has(s)); draw(); });
    wire(f, v => {
      if (!on.size) { $('#sum').innerHTML = '<b>Pick a session first</b>'; $('.sess').scrollIntoView({ block: 'center' }); return ''; }
      return `Camp sign up: ${v.player}, age ${v.age}. ${all.filter(s => on.has(s[0])).map(s => `${s[2]} ${s[3].toLowerCase()} ${s[4]}`).join('; ')}. Total $${cost()}. ${from(v)}`;
    });
    draw();
  };

  P.tryouts = () => chest('Private tryouts', 'Private and confidential. Tell us where you play and we will find the team.', 4) +
    `<section class="tm"><form class="wrap split" id="try"><div>${park({ id: 'tfield', wall: 'Tap every spot you play', size: 26 })}</div><div class="lead build"><p class="for" id="for" hidden></p><fieldset><legend>Your age on May 1, 2027</legend><div class="days ages">${[9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(a => `<button type="button" data-age="${a}" aria-pressed="false">${a}</button>`).join('')}</div></fieldset><div class="match" id="match" aria-live="polite"></div><fieldset><legend>About you</legend>${person}</fieldset><button class="btn" type="submit">Ask for a tryout</button></div></form></section>
    <section class="sec sky"><div class="wrap"><h2>Spots open right now</h2><ul class="opens">${D.teams.filter(t => !t.full).map(t => `<li><a href="team.html?t=${t.id}"><b>${tname(t)}</b> ${t.long}</a></li>`).join('')}</ul><p>The main tryouts are each July.</p></div></section>`;
  P.tryouts.go = () => {
    const f = $('#try'), t0 = D.teams.find(t => t.id === qs.get('t')), pos = new Set(NINE.includes(qs.get('p')) ? [qs.get('p')] : []); let age = t0 ? t0.age : 0, team = t0;
    const draw = () => {
      $$('#tfield .spot').forEach(b => b.setAttribute('aria-pressed', pos.has(b.dataset.p))); pick(f, 'age', age);
      $('#for').hidden = !team; if (team) $('#for').innerHTML = `For <b>${tname(team)}</b>${twins(team) ? '' : ', ' + team.mgr}`;
      const m = $('#match'), ts = team ? [team] : D.teams.filter(t => t.age === age);
      if (!age) { m.innerHTML = '<p>Pick your age and the teams show up here.</p>'; return; }
      if (!ts.length) { m.innerHTML = `<p><span><b>No ${age}U team is on the 2027 list yet.</b> Send this in anyway and Bryan will tell you where you fit.</span></p>`; return; }
      m.innerHTML = ts.map(t => {
        const hit = [...new Set([...pos].filter(p => wants(t, p)).map(p => NOUN[p]))];
        const say = t.full ? 'is full for 2027. Send this in anyway for next season.' : t.spot ? t.say : t.any ? (pos.size ? `has ${t.spots} and will look at ${either(hit)}.` : `has ${t.spots}. All positions will be considered.`)
          : hit.length ? `is looking for ${list(hit)}.` : `is ${pos.size ? 'after something else right now' : 'looking for'}${pos.size ? ': ' : ' '}${t.long[0].toLowerCase()}${t.long.slice(1)}`;
        return `<p>${mini(lit(t), '', t.spot)}<span><b>${tname(t)}</b> ${say}</span></p>`;
      }).join('');
    };
    f.addEventListener('click', e => {
      const b = e.target.closest('[data-p],[data-age]'); if (!b) return; const p = b.dataset.p;
      if (p) { if (pos.has(p)) pos.delete(p); else pos.add(p); } else { age = +b.dataset.age; if (team && team.age !== age) team = null; }
      draw();
    });
    wire(f, v => {
      if (!age) { $('#match').innerHTML = '<p><b>Pick an age first.</b></p>'; $('.ages').scrollIntoView({ block: 'center' }); return ''; }
      return `Tryout request${team ? ' for ' + tname(team) : ''}: ${v.player}, ${age}U${pos.size ? ', plays ' + [...pos].join(', ') : ''}. ${from(v)}`;
    });
    draw();
  };

  P.program = () => {
    const bars = { youth: [['Indoor practice, twice a week', 0, 4], ['Tournaments, 10 to 12 of them', 4, 3.5], ['Outdoor practice, once a week', 4, 3.5]], hs: [['Indoor practice, until high school tryouts', 0, 3.5], ['Tournaments, 6 to 8 of them', 6, 2], ['Outdoor practice, once a week', 6, 2]] };
    const cal = k => `<div class="cal" data-cal="${k}" ${k === 'hs' ? 'hidden' : ''}><div class="mon">${['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => `<span>${m}</span>`).join('')}</div>${bars[k].map((b, i) => `<div class="bar b${i}" style="margin-left:${b[1] * 12.5}%;width:${b[2] * 12.5}%"></div><p class="${b[1] ? 'r' : ''}">${b[0]}</p>`).join('')}</div>`;
    return chest('The program', 'What a full time player does from December to July, and what is in the bag.', 5) +
    `<section class="sec flush"><div class="wrap"><h2>One season, month by month</h2><div class="seg" id="cal"><button type="button" data-k="youth" aria-pressed="true">10U to 14U</button><button type="button" data-k="hs" aria-pressed="false">15U to 18U</button></div>${cal('youth')}${cal('hs')}<p class="hint">High school players practice until their school tryouts: February in Illinois, the middle of March in Indiana.</p></div></section>
    <section class="sec pale"><div class="wrap split"><div class="jersey">${closet()}</div><div class="lead"><h2>What you get</h2><ul class="gear">${D.gear.map(g => `<li><b>${g[0]}</b>${g[1]}</li>`).join('')}</ul><p>Indoor practices are run by the academy's own instructors, so every team works on hitting, pitching, catching and fielding.</p></div></div></section>
    <section class="dome tall">${pic('dome-practice.webp', 746, 950, 'Players in All Aspects shirts on the turf inside the Sparta Dome')}<div class="wrap"><h2>Where the teams practice</h2><ul class="places">${D.indoor.map(p => `<li><b>${p[0]}</b>${p[1]}<span>${p[2]}</span></li>`).join('')}${D.outdoor.map(p => `<li><b>${p[0]}</b>${p[1]}<span>Outdoors</span></li>`).join('')}</ul></div></section>
    <section class="sec"><div class="wrap"><h2>Where players have come from</h2><p class="big">High schools that past players in the program went to.</p><div class="hs">${Object.entries(D.schools).map(([s, a]) => `<div><h3>${s}</h3><p>${a.join(', ')}</p></div>`).join('')}</div></div></section>`;
  };
  P.program.go = () => $('#cal').addEventListener('click', e => { const k = e.target.dataset.k; if (!k) return; pick($('#cal'), 'k', k); $$('.cal').forEach(c => { c.hidden = c.dataset.cal !== k; }); });

  P.champions = () => chest('Champions', 'Team photos with the plaque, the banner or the rings. These are the highlights.', 6, 'road') +
    [2026, 2025, 2024].map((y, i) => { const ws = D.wins.filter(w => w.y === y); return `<section class="sec ${i === 1 ? 'sky' : i ? '' : 'flush'}"><div class="wrap"><h2>${y}</h2><div class="wins ${ws.length === 1 ? 'one' : 'pair'}">${ws.map((w, n) => win(w, i || n ? 9 : 0)).join('')}</div></div></section>`; }).join('') +
    `<section class="sec navy"><div class="wrap split"><div class="lead"><h2>Before that</h2><p>The travel teams played as the NWI Indiana Shockers, and the fall high school teams as All Aspects Triple-A.</p>${pic('fall-2018.webp', 960, 720, 'The 2018 All Aspects fall high school team', 'round')}</div><dl class="years">${D.older.map(o => `<dt>${o[0]}</dt><dd>${o[1]}</dd>`).join('')}</dl></div></section>`;

  const does = c => { const on = new Set([...c.b, ...c.s]), n = Object.entries(D.aspects); return `<p class="does" role="img" aria-label="Teaches ${list(n.filter(a => on.has(a[0])).map(a => a[1][0].toLowerCase()))}">${n.map(a => `<span class="${on.has(a[0]) ? 'on' : ''}">${a[1][0]}</span>`).join('')}</p>`; };
  const bio = c => `<h2>${c.name}</h2><p class="role">${c.role}</p>${does(c)}${c.bio.map(b => `<p>${b}</p>`).join('')}<p><a class="lnk" href="lessons.html?c=${c.id}">Book ${c.name.split(' ')[0]}</a></p>`;
  P.coaches = () => chest('Coaches', 'The people who teach the lessons, and the managers who run the ten teams.', 7, 'blue') +
    `<section class="sec flush"><div class="wrap staff">${['bryan', 'angela', 'tom'].map(id => D.staff.find(c => c.id === id)).map((c, i) => `<article id="${c.id}"><figure class="cap ${c.id}">${pic(c.img[0], c.img[1], c.img[2], c.img[3] || c.name, 'round', !i)}${c.img[3] ? `<figcaption>${c.img[3]}</figcaption>` : ''}</figure><div>${bio(c)}</div></article>`).join('')}</div></section>
    <section class="sec pale"><div class="wrap also-staff">${D.staff.filter(c => !c.img).map(c => `<article id="${c.id}">${bio(c)}</article>`).join('')}</div></section>
    <section class="sec sky"><div class="wrap split"><div class="lead"><h2>2027 managers</h2><p>Experienced coaches and instructors who want to join can email a short bio to <a href="mailto:${D.email}">${D.email}</a>.</p></div><ul class="opens">${D.teams.map(t => `<li><a href="team.html?t=${t.id}"><b>${t.age}U</b> ${t.mgr}</a></li>`).join('')}</ul></div></section>`;

  P.news = () => chest('News', 'What is going on at All Aspects.', 8, 'road') + `<section class="sec flush"><div class="wrap posts">${D.news.map(n => `<article><p class="when">${n.d}</p><h2>${n.t}</h2>${n.img ? shot(n.img, n.w, n.h, n.t) : ''}${n.b.map(b => `<p>${b}</p>`).join('')}${n.a ? `<p><a class="lnk" href="${n.a[1]}">${n.a[0]}</a></p>` : ''}</article>`).join('')}</div></section>`;

  P.photos = () => chest('Photos', 'Teams, titles and winter work.', 10, 'road') + `<section class="sec flush"><div class="wrap gallery">${D.photos.map((p, i) => `<figure>${shot(p[0], p[2], p[3], p[1], i < 1)}<figcaption>${p[1]}</figcaption></figure>`).join('')}</div></section>`;

  P.register = () => {
    const sz = ['Youth S', 'Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult 2XL'], sel = (l, n, o) => `<label>${l}<select name="${n}">${o.map(x => `<option>${x}</option>`).join('')}</select></label>`;
    return chest('Uniforms', 'For players who have been offered a spot. Pick the number, the sizes and the bag.', 11) +
    `<section class="sec flush"><div class="wrap split"><div class="jersey build">${closet()}<label class="numb">Type a jersey number<input name="num" form="reg" type="number" required min="0" max="99" inputmode="numeric" autocomplete="off"></label></div><form class="lead build" id="reg"><fieldset><legend>Your team</legend><div class="two">${sel('2027 team', 'team', D.teams.map(tname))}</div></fieldset><fieldset><legend>Sizes</legend><div class="two">${sel('3 jerseys', 'jersey', sz)}${sel('2 pants', 'pants', sz)}${sel('2 hats', 'hat', ['Youth', 'S/M', 'L/XL'])}${sel('1 bag', 'bag', ['Backpack', 'Rolling catcher bag'])}</div></fieldset><fieldset><legend>About you</legend>${person}</fieldset><button class="btn" type="submit">Send my sizes</button><p class="hint">Sample form. The number and size choices are examples and there is no payment here.</p></form></div></section>`;
  };
  P.register.go = () => {
    const n = $$('.jnum.out'), i = $('[name=num]'), no = $('.chest .no');
    i.addEventListener('input', () => { const v = i.value.replace(/\D/g, '').slice(0, 2); n.forEach(x => { x.textContent = v; }); no.textContent = v || '11'; });
    wire($('#reg'), v => `Uniform order: ${v.player}, ${v.team}, number ${v.num}. Jerseys ${v.jersey}, pants ${v.pants}, hats ${v.hat}, ${v.bag.toLowerCase()}. ${from(v)}`);
  };

  const gift = D.gifts.includes(+qs.get('g')) ? +qs.get('g') : 0;
  P.contact = () => chest('Contact', `<b>${D.full}</b>Call or text Bryan Milburn to set up a lesson, a tryout or a camp spot.`, 9) +
    `<section class="sec flush"><div class="wrap split"><div class="lead reach"><a class="huge" href="tel:${D.tel}">${D.phone}</a><p><a href="mailto:${D.email}">${D.email}</a></p><p>${D.addr.join('<br>')}<br><a href="https://www.google.com/maps/search/?api=1&query=Triple+Crown+All+Stars+2208+US-41+Schererville+IN+46375" rel="noopener">Open in maps</a></p><p>By appointment, seven days a week.</p><p><a href="${D.fb}" rel="noopener">All Aspects on Facebook</a></p></div>
    <form class="build" id="msg"><fieldset><legend>${gift ? `A $${gift} gift certificate` : 'Send a note'}</legend><div class="two">${inp('Your name', 'parent')}${inp('Your cell', 'cell', 'tel')}</div><label>${gift ? 'Who is it for?' : 'What can we help with?'}<textarea name="note" rows="4" required></textarea></label></fieldset><button class="btn" type="submit">${gift ? 'Ask for it' : 'Send it'}</button></form></div></section>`;
  P.contact.go = () => wire($('#msg'), v => `${gift ? `$${gift} gift certificate for ` : ''}${v.note}${/[.!?]$/.test(v.note) ? '' : '.'} ${from(v)}`);

  $('#app').innerHTML = P[page]();
  if (P[page].go) P[page].go();
  if (location.hash) { const h = $(location.hash); if (h) h.scrollIntoView(); }
})();

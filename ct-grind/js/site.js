/* CT Grind sample site. Plain JavaScript, no libraries. Every form is a sample: nothing is sent anywhere. */
(() => {
  const G = window.GRIND, C = G.club, app = document.getElementById('app'), page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const q = new URLSearchParams(location.search);
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAY = ['Any day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const pad = n => String(n).padStart(2, '0');
  const now = new Date(), today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const md = iso => { const [, m, d] = iso.split('-'); return `${MON[m - 1]} ${+d}`; };
  const full = iso => { const [y, m, d] = iso.split('-'); return `${LONG[m - 1]} ${+d}, ${y}`; };
  const money = n => '$' + n.toLocaleString('en-US');
  const P = id => G.programs.find(p => p.id === id), S = id => G.staff.find(s => s.id === id);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('ctgrind_' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('ctgrind_' + k, JSON.stringify(v)); } catch { } } };
  const tel = n => `<a href="tel:+1${n.replace(/\D/g, '')}">${n}</a>`;
  const mail = e => `<a href="mailto:${e}">${e}</a>`;
  const img = (f, w, h, alt, cls = 'pic', st = '') => `<div class="${cls}"><img src="img/${f}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy" style="${st}"></div>`;

  /* where a program is in its winter: the next start, or what is running */
  function when(p) {
    const next = p.sessions.find(s => s[0] >= today), on = p.sessions.find(s => s[0] < today && s[1] >= today);
    if (next) return `Next session ${md(next[0])} to ${md(next[1])}`;
    if (on) return p.next ? `On now to ${md(on[1])}. ${p.next}` : `On now, runs to ${md(on[1])}`;
    if (!p.sessions.length) return p.join;
    return p.next || 'Winter sessions are done. Ask about the next one';
  }
  const price = p => p.price ? `${money(p.price)} for ${p.per === 'session' ? 'the session' : p.per}` : 'Ask us about the price';
  /* who a clinic is for, as the club lists it */
  const who = p => p.grind ? 'For Grind players' : p.open ? 'Open to younger players' : '';
  const AGE = a => a === 17 ? '17/18U' : a + 'U';
  const starts = G.programs.flatMap(p => p.sessions.filter(s => s[0] >= today).map(s => [s[0], p, s[1]])).sort((x, y) => x[0] < y[0] ? -1 : 1);
  const nextStart = () => { const s = G.programs.flatMap(p => p.sessions.map(x => x[0])).filter(x => x >= today).sort()[0]; return s ? md(s) : 'Spring'; };

  /* ---------- frame ---------- */
  const NAV = [['training.html', 'Winter training'], ['lessons.html', 'Lessons'], ['cages.html', 'Cages'], ['teams.html', 'Teams'], ['staff.html', 'Staff'], ['signed.html', 'Signed']];
  const here = location.pathname.split('/').pop() || 'index.html';
  function frame(body) {
    app.innerHTML = `
    <header class="top"><div class="in"><a class="logo" href="index.html" aria-label="Grind Baseball home"><img src="img/logo.png" width="700" height="203" alt="Grind Baseball"></a>
      <nav aria-label="Main">${NAV.map(([u, t]) => `<a href="${u}"${u === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <button class="menubtn" type="button" aria-expanded="false" aria-controls="rm">Menu</button></div></header>
    <div class="rackmenu" id="rm" role="dialog" aria-label="Menu"><div class="hd"><a href="index.html"><img src="img/logo.png" width="700" height="203" alt="Grind Baseball home"></a><button class="x" type="button">Close</button></div>
      <div class="rack">${G.menu.map(([u, t]) => `<a class="slot${u === here ? ' up' : ''}" href="${u}"><span class="tc">${t}</span><span class="lip"></span></a>`).join('')}</div>
      <div class="foot">${tel(C.phone)}${mail(C.email)}</div></div>
    <main>${body}</main>
    <footer><div class="in"><img src="img/logo.png" width="700" height="203" alt="Grind Baseball" loading="lazy">
      <div>${C.street}, ${C.town}<br>${tel(C.phone)}${mail(C.email)}<a href="${C.fb}" rel="noopener">Facebook</a><a href="${C.ig}" rel="noopener">Instagram</a></div>
      <div class="by">Sample site built for CT Grind Baseball by Main Line Web Design. Not the club's official site.</div></div></footer>`;
    if (page !== 'home') { tick(); setInterval(tick, 15000); }
    const rm = $('#rm'), mb = $('.menubtn'), tog = o => { rm.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; (o ? $('.x', rm) : mb).focus({ preventScroll: true }); };
    mb.onclick = () => tog(true); $('.x', rm).onclick = () => tog(false);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && rm.classList.contains('open')) tog(false); });
  }
  /* a red rubber stamp: lines that start with * print big */
  const stamp = (a, cls = '') => `<span class="stp ${cls}">${a.map(t => t[0] === '*' ? `<b>${t.slice(1)}</b>` : t).join('<br>').replace(/<\/b><br>/g, '</b>').replace(/<br><b>/g, '<b>')}</span>`;
  /* the top of every inner page: a slim piece of the clock housing, and the page's own time card hanging from its slot */
  const housing = () => `<div class="hous"><svg class="dial" viewBox="10 10 144 144" aria-hidden="true"><circle cx="82" cy="82" r="71" fill="#0F1938"/><circle cx="82" cy="82" r="67" fill="#C7D3E3"/><circle cx="82" cy="82" r="61" fill="#fff"/>${[...Array(12)].map((_, i) => `<path d="M82 24V${i % 3 ? 33 : 38}" stroke="#141E33" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30} 82 82)"/>`).join('')}<g id="hh"><path d="M82 94V50" stroke="#141E33" stroke-width="9"/></g><g id="mh"><path d="M82 96V32" stroke="#141E33" stroke-width="6"/></g><circle cx="82" cy="82" r="7" fill="#B3261E"/></svg><span class="hn">The Grind<small>Orange, Connecticut</small></span><span class="whl" role="img" aria-label="The time in Orange, Connecticut"><i id="w1"></i><i id="w2"></i><i id="w3"></i></span></div>`;
  const head = (h, p, { st, rows = [], pic, tool = false, extra = '' } = {}) => `<div class="ph wall${pic ? '' : ' wide'}${tool ? ' tool' : ''}${extra ? ' big' : ''}"><div class="in">${housing()}<div class="hb"><div class="tkt"><i class="ph1"></i><i class="ph1 b"></i><h1>${h}</h1><div class="ld">${p}</div><div class="st">${st ? stamp(st) : ''}</div>${rows.length ? `<dl class="rw">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${extra}</div>${pic ? `<div class="pic hp"><img src="img/${pic[0]}" width="${pic[1]}" height="${pic[2]}" alt="${esc(pic[3])}" style="object-position:${pic[4] || '50% 50%'}">${pic[5] ? `<span class="cp">${pic[5]}</span>` : ''}</div>` : ''}</div></div></div>`;

  /* ---------- the time clock, drawn ---------- */
  function clock() {
    const cx = 82, cy = 82, pt = (a, r) => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)].map(n => n.toFixed(1));
    let ticks = '', nums = '';
    for (let i = 0; i < 60; i++) { const a = i * 6, m = i % 5 === 0, [x1, y1] = pt(a, 59), [x2, y2] = pt(a, m ? 53 : 56); ticks += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#141E33" stroke-width="${m ? 2.4 : 1}"/>`; }
    for (let i = 1; i <= 12; i++) { const [x, y] = pt(i * 30, 43.5); nums += `<text x="${x}" y="${(+y + 4.3).toFixed(1)}" text-anchor="middle" font-size="12">${i}</text>`; }
    const wheel = (x, w, id) => `<g><rect x="${x}" y="82" width="${w}" height="34" rx="3" fill="#F7F0DD"/><rect x="${x}" y="82" width="${w}" height="7" fill="#CFC29C"/><rect x="${x}" y="109" width="${w}" height="7" fill="#CFC29C"/><text id="${id}" x="${x + w / 2}" y="104.5" text-anchor="middle" font-family="Martian Mono, monospace" font-weight="700" font-size="14.5" letter-spacing="-.8" fill="#141E33"></text></g>`;
    const bolt = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#8FA3CF"/><path d="M${x - 2.4} ${y + 1.4}L${x + 2.4} ${y - 1.4}" stroke="#141E33" stroke-width="1.3"/>`;
    return `<svg class="clock" viewBox="0 0 344 172" role="img" aria-label="The Grind time clock, showing the time in Orange, Connecticut">
      <path d="M12 60H22A64 64 0 0 1 142 38H332A12 12 0 0 1 344 50V160A12 12 0 0 1 332 172H12A12 12 0 0 1 0 160V72A12 12 0 0 1 12 60Z" fill="#0F1938"/>
      <path d="M12 58H20A68 68 0 0 1 146 36H332A12 12 0 0 1 344 48V154A12 12 0 0 1 332 166H12A12 12 0 0 1 0 154V70A12 12 0 0 1 12 58Z" fill="#1D2B57"/>
      <path d="M13 63H23A64 64 0 0 1 143 41H331A8 8 0 0 1 339 49V153A8 8 0 0 1 331 161H13A8 8 0 0 1 5 153V71A8 8 0 0 1 13 63Z" fill="none" stroke="#4A60A8" stroke-width="1.6"/>
      <circle cx="${cx}" cy="${cy}" r="70" fill="#0F1938"/><circle cx="${cx}" cy="${cy}" r="68" fill="#C7D3E3"/><circle cx="${cx}" cy="${cy}" r="64" fill="#8EA0BC"/><circle cx="${cx}" cy="${cy}" r="62" fill="#fff"/>
      <g font-family="Krona One, Arial Black, sans-serif" fill="#141E33" letter-spacing="-.6">${ticks}${nums}</g>
      <g id="hh"><path d="M${cx - 3.2} ${cy + 10}V${cy - 27}L${cx} ${cy - 34}L${cx + 3.2} ${cy - 27}V${cy + 10}Z" fill="#141E33"/></g>
      <g id="mh"><path d="M${cx - 2.2} ${cy + 13}V${cy - 45}L${cx} ${cy - 51}L${cx + 2.2} ${cy - 45}V${cy + 13}Z" fill="#141E33"/></g><circle cx="${cx}" cy="${cy}" r="5" fill="#B3261E"/>
      <text x="164" y="64" font-family="Krona One, Arial Black, sans-serif" font-size="16.5" letter-spacing="-.5" fill="#8DBBE8">The Grind</text>
      <text x="164" y="76" font-family="Overpass, Arial, sans-serif" font-weight="700" font-size="10.5" fill="#fff">Orange, Connecticut</text>
      <rect x="161" y="79" width="172" height="40" rx="5" fill="#0F1938"/>${wheel(164, 42, 'w1')}${wheel(208, 56, 'w2')}${wheel(266, 64, 'w3')}
      <text x="164" y="135" font-family="Overpass, Arial, sans-serif" font-weight="700" font-size="11" fill="#C7D3E3">Insert card, tap to punch in</text>
      ${bolt(15, 148)}${bolt(329, 148)}${bolt(329, 52)}
      <rect x="8" y="153" width="328" height="13" rx="4" fill="#080E1E"/><rect x="8" y="164" width="328" height="3" rx="1.5" fill="#4A60A8"/></svg>`;
  }
  function tick() {
    if (!$('#hh')) return;
    const o = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(new Date()).forEach(p => o[p.type] = p.value);
    const h = +o.hour % 12, m = +o.minute;
    $('#hh').setAttribute('transform', `rotate(${h * 30 + m / 2} 82 82)`); $('#mh').setAttribute('transform', `rotate(${m * 6} 82 82)`);
    $('#w1').textContent = o.weekday.toUpperCase(); $('#w2').textContent = `${o.month.toUpperCase()} ${o.day}`; $('#w3').textContent = `${o.hour}:${o.minute}${o.dayPeriod[0]}`;
  }

  /* ---------- the punch card: one player's week ---------- */
  const forAge = a => G.programs.filter(p => a >= p.min && a <= p.max);
  function rowsFor(a) {
    const r = []; forAge(a).forEach(p => p.days.forEach(d => r.push({ p, d })));
    return r.sort((x, y) => (x.d || 9) - (y.d || 9) || (parseFloat(x.p.time) % 12 || 0) - (parseFloat(y.p.time) % 12 || 0));
  }
  function weekCard(el, { age = 12, title = 'What shift is your player on?', lead, h1 = false } = {}) {
    const saved = store.get('card', null); let a = +q.get('age') >= 6 && +q.get('age') <= 17 ? +q.get('age') : saved && saved.age ? saved.age : age, on = new Set(saved && saved.age === a ? saved.on : []);
    const T = h1 ? 'h1' : 'h2';
    el.innerHTML = `<div class="card week"><${T}${h1 ? '' : ' class="q"'}>${title}</${T}><p class="lead">${lead}</p>
      ${`<fieldset class="keys"><legend class="sr">Tap an age</legend>${[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(n => `<button type="button" class="key" data-a="${n}" aria-label="Age ${n === 17 ? '17 or 18' : n}">${n === 17 ? '17+' : n}</button>`).join('')}</fieldset>`}
      <div class="agebar" aria-live="polite"></div><div class="rows"></div><div class="sum" aria-live="polite"></div></div>`;
    const draw = keep => {
      $$('.key', el).forEach(k => k.setAttribute('aria-pressed', +k.dataset.a === a));
      const rs = rowsFor(a), n = forAge(a).length; let last = null;
      $('.agebar', el).innerHTML = `<span class="stp one${keep === 2 ? ' hit' : ''}"><b>AGE ${a === 17 ? '17+' : a}</b></span><span>${n} to pick from this winter</span>`;
      $('.rows', el).innerHTML = rs.map(({ p, d }) => {
        const dl = d ? DAY[d].slice(0, 3) : 'Any'; const same = d && d === last; last = d;
        return `<button type="button" class="row" data-id="${p.id}" aria-pressed="${on.has(p.id)}"><span class="d">${same ? '<span class="sr">' + dl + '</span>' : dl}${d ? '' : '<i>day</i>'}</span>
          <span><b>${p.short || p.name}</b><span class="t"><em>${p.time ? `${p.time} to ${p.end}` : p.when}</em><br>${p.price ? money(p.price) + '. ' : ''}${when(p).replace('Next session', 'Next:')}${who(p) ? `<i class="who">${who(p)}</i>` : ''}</span></span>
          <span class="hole" aria-hidden="true">Punch</span></button>`;
      }).join('');
      const ps = [...on].map(P).filter(p => p && a >= p.min && a <= p.max), known = ps.reduce((t, p) => t + (p.price || 0), 0), ask = ps.filter(p => !p.price).length;
      const clash = on.has('satfield') && on.has('jrarms') && a <= 10;
      const line = ps.length ? `${ps.length} punched.${known ? ' ' + money(known) + (ask ? ' so far.' : '.') : ''}${ask ? ' The desk will call with the price.' : ''}` : 'Nothing punched yet.';
      $('.sum', el).innerHTML = `${clash ? '<p class="warn">Those two both run Saturday at 1:00. Pick one.</p>' : ''}<p class="tot">${line}</p><a class="btn" href="${ps.length ? 'register.html' : 'lessons.html'}">${ps.length ? 'Hand in this card' : 'Or book a private lesson'}</a>`;
      if (keep) store.set('card', { age: a, on: ps.map(p => p.id) });
    };
    el.addEventListener('click', e => {
      const k = e.target.closest('.key'), r = e.target.closest('.row');
      if (k) { a = +k.dataset.a; on = new Set([...on].filter(id => { const p = P(id); return a >= p.min && a <= p.max; })); draw(2);
        const y = $('.keys', el).getBoundingClientRect().top; if (innerWidth < 900) window.scrollTo({ top: scrollY + y - 74, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
      if (r) { const id = r.dataset.id; on.has(id) ? on.delete(id) : on.add(id); draw(1); const n = $(`.row[data-id="${id}"]`, el); n && n.focus({ preventScroll: true }); }
    });
    draw();
  }

  /* ---------- small builders ---------- */
  /* two instructors have no club photo: they get a stamped card with their pro team and year */
  const mini = c => `<svg class="mini" viewBox="0 0 100 114" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="114" fill="#F7F0DD"/><path d="M0 22H100M0 92H100" stroke="#141E33" stroke-width="2.4"/><path d="M0 39.500H100M0 57H100M0 74.500H100M27 22V92M73 22V92" stroke="#D9CDAE" stroke-width="1.6"/><circle cx="13" cy="11" r="5" fill="#8DBBE8"/><circle cx="87" cy="11" r="5" fill="#8DBBE8"/><g transform="rotate(-7 50 57)" fill="none" stroke="#B3261E"><rect x="9" y="33" width="82" height="48" rx="4" fill="#F7F0DD" fill-opacity=".7" stroke-width="3.4"/></g><g transform="rotate(-7 50 57)" fill="#B3261E" text-anchor="middle" font-family="Martian Mono, monospace" font-weight="700"><text x="50" y="55" font-size="${c[0].length > 4 ? 20 : 23}" letter-spacing="-1.4">${c[0]}</text><text x="50" y="75" font-size="17" letter-spacing="-.8">${c[1]}</text></g></svg>`;
  const face = s => s.img ? `<img src="img/staff/${s.img}.webp" width="560" height="560" alt="${esc(s.name)}" loading="lazy">` : mini(s.card);
  const slot = (inner, href) => href ? `<a class="slot" href="${href}"><span class="tc">${inner}</span><span class="lip"></span></a>` : `<div class="slot"><span class="tc">${inner}</span><span class="lip"></span></div>`;
  const ageTab = a => `<b>${AGE(a)}</b><span>${forAge(a).length} winter programs${G.fall[a] ? '<i>Fall champs</i>' : ''}</span>`;
  const ageRack = () => `<div class="ages"><div class="rack">${G.ages.map(a => slot(ageTab(a), `teams.html?age=${a}`)).join('')}</div></div>`;
  /* signing night: a place card and balloons in the school's colors for every player. Nothing here is a link. */
  const signing = (n = 99) => `<ul class="sigs">${G.signed.slice(0, n).map(([p, c]) => { const [x, y] = G.schools[c]; return `<li style="--c1:${x};--c2:${y}"><i class="bl"></i><i class="bl two"></i><div class="sg"><b>${p}</b><span>${c}</span>${stamp(['*SIGNED'], 'one')}</div></li>`; }).join('')}</ul>`;
  const veloList = n => `<ol class="velo">${G.velo.slice(0, n).map(([m, a, c]) => `<li><span class="m">${m}</span><div><b>${esc(a)}</b><span>${esc(c)}</span></div></li>`).join('')}</ol>`;
  const field = (id, label, o = {}) => `<div class="f"><label for="${id}">${label}</label>${o.opts ? `<select id="${id}" name="${id}"${o.req === false ? '' : ' required'}><option value="">Choose</option>${o.opts.map(x => `<option${String(x) === String(o.val) ? ' selected' : ''}>${x}</option>`).join('')}</select>` : o.area ? `<textarea id="${id}" name="${id}"></textarea>` : `<input id="${id}" name="${id}" type="${o.type || 'text'}" autocomplete="${o.ac || 'off'}"${o.req === false ? '' : ' required'}>`}</div>`;
  const parent = `<div class="fg">${field('pname', 'Parent or guardian', { ac: 'name' })}${field('pphone', 'Mobile', { type: 'tel', ac: 'tel' })}</div>${field('pmail', 'Email', { type: 'email', ac: 'email' })}`;
  const slip = lines => `<div class="slip">${lines.join('<br>')}</div>`;
  /* every form: check it, then show a sample confirmation. Nothing leaves the page. */
  function wire(form, confirm) {
    form.noValidate = true;
    form.addEventListener('submit', e => {
      e.preventDefault(); let bad = null;
      $$('input,select', form).forEach(i => { const b = i.required && !i.value.trim() || i.type === 'email' && i.value && !/^\S+@\S+\.\S+$/.test(i.value); i.classList.toggle('bad', !!b); if (b && !bad) bad = i; });
      let er = $('.err', form); if (!er) { er = document.createElement('p'); er.className = 'err'; er.setAttribute('role', 'alert'); form.append(er); }
      if (bad) { er.textContent = 'Please fill in ' + ($(`label[for="${bad.id}"]`, form)?.textContent || 'the marked line').toLowerCase() + '.'; bad.focus(); return; }
      const msg = confirm ? confirm(Object.fromEntries(new FormData(form))) : ''; if (msg === false) return;
      const box = form.closest('.panel') || form.parentElement;
      box.innerHTML = `<div class="done" tabindex="-1"><span class="stampd">CARD IN</span><h3>Your card is in.</h3>${msg || ''}<p>To reach the Grind today: ${tel(C.phone)} or ${mail(C.email)}</p><p class="small mut">Sample form. Nothing was sent.</p></div>`;
      const d = $('.done', box); d.focus({ preventScroll: true }); window.scrollTo({ top: box.getBoundingClientRect().top + scrollY - 90 });
    });
  }
  function lightbox(items, triggers) {
    const lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Photo');
    lb.innerHTML = '<div class="im"><img alt=""></div><div class="bar"><button type="button" class="pv">Back</button><p></p><button type="button" class="nx">Next</button></div><button type="button" class="cls">Close</button>'; document.body.append(lb);
    let i = 0, from = null; const show = n => { i = (n + items.length) % items.length; const im = $('img', lb); im.src = 'img/' + items[i][0]; im.alt = items[i][3]; $('p', lb).textContent = items[i][3]; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; from && from.focus({ preventScroll: true }); };
    triggers.forEach((t, n) => t.onclick = () => { from = t; show(n); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.cls', lb).focus(); });
    $('.pv', lb).onclick = () => show(i - 1); $('.nx', lb).onclick = () => show(i + 1); $('.cls', lb).onclick = close; $('.im', lb).onclick = e => { if (e.target.tagName !== 'IMG') close(); };
    document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
  }

  /* ---------- pages ---------- */
  const pages = {
    home() {
      frame(`<section class="shift wall"><div class="study"><img src="img/motion.webp" width="780" height="892" alt="One Grind pitcher, number 21, shown in four stages of the same pitch" fetchpriority="high"></div>
        <div class="punch">${clock()}<div id="wk"></div></div>
        <div class="hello"><p>Travel baseball from 8U to 18U, and a 16,000 square foot building in Orange where the work gets done: lessons, clinics, cages and the Arm Barn.</p><div class="doors"><div class="rack">${slot('Book a lesson', 'lessons.html')}${slot('Rent a cage', 'cages.html')}${slot('Try out for 2027', 'tryouts.html')}</div></div>${starts.length ? `<div class="nexts"><h2>Starting soon</h2><ul class="dates">${starts.slice(0, 4).map(([s, p]) => `<li><span class="dt">${md(s)}</span><span><b>${p.short || p.name}</b>, ${p.time} to ${p.end}</span></li>`).join('')}</ul><a class="lnk" href="schedule.html">The whole winter schedule</a></div>` : ''}</div></section>
      <section class="sec steel"><div class="in"><div class="two w">${img('trophy-team.webp', 940, 680, 'A Grind team in Carolina blue jerseys lined up behind a trophy')}<div><h2>Teams from 8U to 18U</h2><p class="lead">Pull a card to see what that age trains this winter, and ask about a spot for 2027.</p>
        <ul class="fallnews"><li>${G.fall[17]}</li><li>${G.fall[14]}</li><li>${G.fall[10]}</li></ul></div></div><div style="margin-top:24px">${ageRack()}</div></div></section>
      <section class="sec"><div class="in"><h2>Coached by former college and pro players</h2><p class="lead">The Mets, the Twins, the Cubs, the Blue Jays, the Rangers. Our instructors came up through those clubs, and most of the staff grew up in Connecticut.</p><div class="faces">${['moras', 'higgins', 'winkel', 'antonini', 'robbins', 'ascenzia'].map(S).map((s, i) => `<a href="staff.html#${s.id}"${i === 5 ? ' class="six"' : ''}><div class="face">${face(s)}</div><b>${s.name}</b>${s.pro}</a>`).join('')}</div><a class="lnk more" href="staff.html">Meet the whole staff</a></div></section>
      <section class="sec wall"><div class="in two top-al"><div><h2>Need a cage?</h2><p class="lead">Ten hitting tunnels, two pitching tunnels with full size turf mounds, and Hack Attack machines.</p>
          <ul class="facts"><li><b>$50</b><span>for half an hour</span></li><li><b>$75</b><span>for an hour</span></li></ul><div class="more"><a class="btn" href="cages.html">Pick a cage time</a></div></div>
          ${img('cages.webp', 1400, 933, 'Hitting tunnels, L screens and buckets of baseballs at the Grind')}</div></section>
      <section class="sec steel"><div class="in"><div class="two w">${img('signing.webp', 1194, 742, 'Signing night: a long table with college cards under the Grind Baseball wall')}<div><h2>Seventeen signed in December</h2><p class="lead">One table, on our own turf, with a school card for every player. Rhode Island, George Washington, Fordham, Bryant and eleven more schools.</p></div></div>${signing(6)}<div class="more"><a class="btn lite" href="signed.html">See all 17, and the 90 MPH Club</a></div></div></section>
      <section class="sec"><div class="in two"><div><h2>Why it is called the Grind</h2><p class="lead">Great players make it look effortless. What you rarely see is the drilling and the repetition behind it. That part has a name.</p><a class="lnk more" href="about.html">Read about the club</a></div>${img('crew.webp', 894, 742, 'A coach talking to a big group of Grind players in Carolina blue shirts on a fall evening')}</div></section>
      <section class="sec stock"><div class="in"><h2>Trying out for 2027?</h2><p class="lead">Fill in one short card and a coach will reach out about spring and summer baseball.</p><div class="cta more"><a class="btn" href="tryouts.html">Tryout card</a><a class="lnk" href="contact.html">Call or visit</a></div></div></section>`);
      weekCard($('#wk'), { h1: true, age: 12, lead: 'Tap an age to print the winter card.' });
      tick(); setInterval(tick, 15000);
    },

    training() {
      const types = ['All', 'Hitting', 'Fielding', 'Catching', 'Pitching'];
      frame(head('Winter training', 'Every clinic this winter at 401 Boston Post Road. Read them here, or fill out the <a href="index.html">punch card</a>.', { st: ['NEXT IN', '*' + nextStart().toUpperCase()], rows: [['Grind players', 'Weekdays'], ['Younger players', 'Saturdays']], pic: ['mounds.webp', 1200, 800, 'Pitching tunnels and turf mounds with the Arm Barn wall behind them'] })
        + `<section class="sec"><div class="in"><h2>What do you want to work on?</h2><div class="chips" style="margin-top:14px">${types.map((t, i) => `<button type="button" class="chip" aria-pressed="${!i}" data-t="${t}">${t}</button>`).join('')}</div><div class="progs"></div></div></section>
          <section class="sec wall"><div class="in two"><div><h2>Grind Athlete Performance</h2><p class="lead">Speed and strength in the 4,500 square foot gym inside the building. Ages 8 and up, any sport, and the first session is free for younger athletes.</p><div class="more"><a class="btn" href="strength.html">See the weight room</a></div></div>${img('perf-turf.webp', 1400, 933, 'Athletes lined up with medicine balls on the gym turf')}</div></section>`);
      const dl = (a, b) => `<div><dt>${a}</dt><dd>${b}</dd></div>`;
      const draw = t => $('.progs').innerHTML = G.programs.filter(p => t === 'All' || p.type === t).map(p => { const own = p.id === 'adv' || p.id === 'elarm', noAge = p.ages.startsWith('Ask'); return `<article class="prog" id="${p.id}">${who(p) ? `<p class="who">${who(p)}</p>` : ''}<h3>${p.name}</h3><p>${p.text}</p><dl>
          ${noAge ? '' : dl('Ages', p.ages)}${dl('When', p.time ? `${p.days.map(d => DAY[d] + 's').join(' and ')}, ${p.time} to ${p.end}` : p.when)}
          ${p.sessions.length ? dl('Dates', p.sessions.map(s => { const x = `${md(s[0])} to ${md(s[1])}`; return s[1] < today ? `<s>${x}</s>` : s[0] < today ? `${x}, <b>on now</b>` : x; }).join('<br>') + (p.next ? '<br>' + p.next : '')) : ''}
          ${dl(noAge ? 'Ages, price' : p.join ? 'To join' : 'Price', noAge ? p.ages : p.join || price(p))}</dl><a class="btn" href="${own ? 'pitching.html#' + p.id : 'register.html?add=' + p.id}">${own ? 'How it works' : 'Punch in for this one'}</a></article>`; }).join('');
      $$('.chip').forEach(c => c.onclick = () => { $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); draw(c.dataset.t); }); draw('All');
      if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 60);
    },

    lessons() {
      frame(head('Book a lesson', 'Baseball or softball, alone or with up to three friends.', { st: ['LESSON', '*55 MIN'], rows: [['30 minutes', '$75'], ['55 minutes', '$120']], tool: true })
        + `<section class="sec wall"><div class="in two top-al"><div class="panel" id="bk"></div><div>${img('bluewall.webp', 1200, 800, 'Open turf and netting beside the blue block wall at the Grind')}<h2 class="more" style="margin-bottom:12px">Before you book</h2><dl class="facts" id="pol">${G.policies.map(([a, b]) => `<div style="padding:12px 0 9px;border-bottom:1.5px solid var(--wall-lt)"><dt style="font-weight:800">${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="more">Rather talk it through? Call ${tel(C.phone)} or email ${mail(C.email)}.</p></div></div></section>`);
      const st = { work: 'Hitting', coach: '', plan: 'solo55', days: new Set(), time: '' }, pre = S(q.get('coach')); if (pre) { st.work = pre.teach[0] || 'Hitting'; st.coach = pre.id; }
      const box = $('#bk');
      const draw = () => {
        const list = G.staff.filter(s => s.teach.includes(st.work)), [boss, ...heads] = G.staff.filter(s => s.head), c = S(st.coach), pl = G.lessons.find(l => l.id === st.plan);
        const okDays = c && c.days ? c.days : DAY.slice(1), pickRow = (id, th, n, s) => `<button type="button" class="row" data-c="${id}" aria-pressed="${st.coach === id}"><span class="th">${th}</span><span><b>${n}</b><span class="t">${s}</span></span><span class="hole" aria-hidden="true">Pick</span></button>`;
        [...st.days].forEach(d => okDays.includes(d) || st.days.delete(d));
        box.innerHTML = `<div class="step"><h3>1. What are we working on?</h3><div class="chips">${['Hitting', 'Pitching', 'Catching', 'Fielding'].map(w => `<button type="button" class="chip" data-w="${w}" aria-pressed="${st.work === w}">${w}</button>`).join('')}</div></div>
          <div class="step"><h3>2. Who with?</h3><div class="pickface">${pickRow('', '<img src="img/icon.png" alt="">', 'Whoever is free first', 'The desk will match you up')}${[boss, ...list, ...heads].map(s => pickRow(s.id, face(s), s.name, s.line)).join('')}</div></div>
          <div class="step"><h3>3. How long, how many?</h3><div class="opts">${G.lessons.map(l => `<button type="button" class="row" data-p="${l.id}" aria-pressed="${st.plan === l.id}"><span><b>${l.name}</b><span class="t">${l.len}${l.n > 1 ? `, ${money(Math.round(l.price / l.n * 100) / 100)} each` : ''}${l.pack ? `, ${money(l.price / l.pack)} a lesson` : ''}</span></span><span class="pr">${money(l.price)}</span><span class="hole" aria-hidden="true">Pick</span></button>`).join('')}</div></div>
          <div class="step"><h3>4. Which days work?</h3>${c && c.days ? `<p class="small" style="margin-bottom:8px">${c.name} teaches ${c.days.join(', ').replace(/, (\w+)$/, ' and $1')}.</p>` : ''}<div class="chips">${okDays.map(d => `<button type="button" class="chip" data-d="${d}" aria-pressed="${st.days.has(d)}">${d.slice(0, 3)}</button>`).join('')}</div>
            <div class="chips" style="margin-top:8px">${['After school', 'Evening', 'Weekend'].filter(t => !(c && c.days && t === 'Weekend')).map(t => `<button type="button" class="chip" data-t="${t}" aria-pressed="${st.time === t}">${t}</button>`).join('')}</div></div>
          ${slip([`LESSON CARD`, `${st.work} with ${c ? c.name : 'first available'}`, `${pl.name}, ${pl.len.toLowerCase()}`, `${st.days.size ? [...st.days].map(d => d.slice(0, 3)).join(' ') : 'Any day'}${st.time ? ', ' + st.time.toLowerCase() : ''}`, `<span class="big">${money(pl.price)}</span>`])}
          <form><div class="fg">${field('pl', 'Player')}${field('age', 'Age', { opts: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 'College or pro'] })}</div>${parent}<button class="btn wide">Send the lesson card</button><p class="small mut">Sample form. No payment is taken here.</p></form>`;
        wire($('form', box), d => `<p>${esc(d.pl)}: ${st.work.toLowerCase()} with ${c ? c.name : 'the first coach free'}, ${pl.name.toLowerCase()}, ${money(pl.price)}.</p>`);
      };
      box.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || b.type === 'submit') return; const d = b.dataset, keep = $('form', box) && Object.fromEntries(new FormData($('form', box)));
        if ('w' in d) { st.work = d.w; const c = S(st.coach); if (c && !c.head && !c.teach.includes(d.w)) st.coach = ''; } else if ('c' in d) st.coach = d.c; else if ('p' in d) st.plan = d.p; else if ('d' in d) st.days.has(d.d) ? st.days.delete(d.d) : st.days.add(d.d); else if ('t' in d) st.time = st.time === d.t ? '' : d.t; else return;
        draw(); if (keep) Object.entries(keep).forEach(([k, v]) => { const i = $(`[name="${k}"]`, box); if (i) i.value = v; });
      });
      draw();
    },

    cages() {
      frame(head('Rent a cage', 'Bring a bucket, bring the team, or just bring a bat.', { st: ['CAGE', '*4:00'], rows: [['Half an hour', '$50'], ['One hour', '$75']], tool: true })
        + `<section class="sec wall"><div class="in two top-al"><div class="panel" id="cg"></div><div>${img('cages2.webp', 1200, 800, 'Netted hitting tunnels at the Grind')}<h2 class="more">What is in the building</h2><ul class="facts"><li><b>10</b><span>hitting tunnels</span></li><li><b>2</b><span>pitching tunnels with full size turf mounds</span></li><li><b>Jr + Sr</b><span>Hack Attack machines</span></li></ul><p class="more">Teams rent space here too. Call ${tel(C.phone)} for more than an evening.</p><a class="lnk" href="facility.html">Look around the building</a></div></div></section>`);
      const days = [...Array(9)].map((_, i) => { const d = new Date(now); d.setDate(d.getDate() + i + 1); return d; }).filter(d => !(d.getMonth() === 11 && d.getDate() === 25) && !(d.getMonth() === 0 && d.getDate() === 1)).slice(0, 7), T = []; for (let m = 15 * 60; m < 21 * 60; m += 30) T.push(m);
      const tf = m => `${(m / 60 | 0) % 12 || 12}:${pad(m % 60)}`, st = { d: 0, on: new Set() }, box = $('#cg'), nm = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
      const blocks = () => { const s = [...st.on].sort((a, b) => a - b), o = []; s.forEach(m => { const l = o[o.length - 1]; l && l[1] === m ? l[1] = m + 30 : o.push([m, m + 30]); }); return o; };
      const cost = b => { const n = (b[1] - b[0]) / 30; return (n >> 1) * G.cage.hour + (n % 2) * G.cage.half; };
      const draw = () => {
        const b = blocks(), tot = b.reduce((t, x) => t + cost(x), 0);
        box.innerHTML = `<div class="step"><h3>1. Pick a day</h3><div class="chips">${days.map((d, i) => `<button type="button" class="chip" data-d="${i}" aria-pressed="${st.d === i}">${d.toLocaleDateString('en-US', { weekday: 'short' })} ${d.getDate()}</button>`).join('')}</div></div>
          <div class="step"><h3>2. Punch the half hours you want</h3><p class="small" style="margin-bottom:10px">Two in a row makes an hour, at the hour price. Sample times.</p><div class="cgt">${T.map(m => `<button type="button" class="chip" data-m="${m}" aria-pressed="${st.on.has(m)}"><span>${tf(m)}</span><span class="hole" aria-hidden="true"></span></button>`).join('')}</div></div>
          ${slip(['CAGE CARD', nm(days[st.d]), ...(b.length ? b.map(x => `${tf(x[0])} to ${tf(x[1])} PM${b.length > 1 ? ', ' + money(cost(x)) : ''}`) : ['No time punched yet']), ...(tot ? [`<span class="big">${money(tot)}</span>`] : [])])}
          <form>${field('grp', 'Who is hitting?')}${parent}<button class="btn wide"${b.length ? '' : ' disabled'}>${b.length ? 'Ask for this cage' : 'Punch a time first'}</button><p class="small mut">Sample form. No payment is taken here.</p></form>`;
        wire($('form', box), () => `<p>${nm(days[st.d])}, ${b.map(x => `${tf(x[0])} to ${tf(x[1])}`).join(' and ')}. ${money(tot)}.</p>`);
      };
      box.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const keep = Object.fromEntries(new FormData($('form', box))); if ('d' in b.dataset) st.d = +b.dataset.d; else { const m = +b.dataset.m; st.on.has(m) ? st.on.delete(m) : st.on.add(m); } draw(); Object.entries(keep).forEach(([k, v]) => $(`[name="${k}"]`, box).value = v); });
      draw();
    },

    pitching() {
      const e = P('elarm');
      const wk = Math.floor((now - new Date(2026, 10, 16)) / 6048e5) + 1;
      frame(head('The Arm Barn', 'Our pitching and throwing program, overseen by Mike Antonini.', { st: wk > 0 && wk < 17 ? ['WEEK ' + wk, '*OF 16'] : ['16', '*WEEKS'], rows: [['Elite, 13 and up', '16 weeks'], ['Junior, 8U to 12U', '4 weeks']], pic: ['armbarn.webp', 1400, 933, 'The Arm Barn lettering on the wall above the turf'] })
        + `<section class="sec" id="elarm"><div class="in two top-al"><div><h2>Elite Arm Barn, 13 and up</h2><p class="lead">Sixteen weeks, ${md(e.sessions[0][0])} to Sunday, March 7. Pitchers come one, two or three days a week and pick from several time slots. We recommend the full 16.</p>
          <ul class="fallnews"><li>Starts with a movement and force assessment by Grind Athlete Performance</li><li>TrackMan performance analysis</li><li>Mechanics, command, fastball and off speed grips</li><li>Velocity, mobility, stability and conditioning</li><li>Arm care before and after you throw</li></ul><p class="more small mut">Middle school and high school have separate prices, given at sign up.</p><div class="more"><a class="btn" href="register.html?add=elarm">Punch in for the Arm Barn</a></div></div>
          <article class="prog" id="junior"><h3>Junior Arm Barn</h3><p>Arm strength, accuracy, mechanics and arm care, with drills that fit the age.</p><dl><div><dt>8U to 10U</dt><dd>Saturdays, 1:00 to 2:00 PM</dd></div><div><dt>11U, 12U</dt><dd>Wednesdays, 6:00 to 7:00 PM</dd></div><div><dt>Dates</dt><dd>${when(P('jrarmw'))}</dd></div><div><dt>Price</dt><dd>$225 for 4 weeks</dd></div></dl><a class="btn" href="register.html?add=jrarmw">Ask about the next session</a></article></div></section>
        <section class="sec steel" id="adv"><div class="in"><h2>Sixteen weeks to tryouts, week by week</h2><p class="lead">Advanced Pitching Development runs November to February: one pitcher and one coach, for high school and college arms. Jimmy Robbins starts with a full TrackMan and Edgertronic slow motion analysis, then builds the plan. The bars show how hard the throwing is that week.</p>
          <ol class="road">${G.roadmap.map(([a, b, c, n], i) => `<li${n === 1 ? ' class="rest"' : ''}><span class="n">${pad(i + 1)}</span><div><b>${a}</b><span class="t">${b}</span></div><div class="bars" role="img" aria-label="Throwing: ${c}">${[1, 2, 3, 4, 5, 6].map(k => `<i style="height:${5 + k * 3.4}px"${k <= n ? ' class="on"' : ''}></i>`).join('')}</div></li>`).join('')}</ol>
          <ul class="fallnews">${G.bullpens.map(([a, b]) => `<li>${a}: ${b}</li>`).join('')}</ul><p class="more">Email Jimmy about joining: ${mail(C.pitchEmail)}</p></div></section>
        <section class="sec wall"><div class="in"><h2>The 90 MPH Club</h2><p class="lead">Arm Barn pitchers who have hit 90 or better.</p>${veloList(20)}</div></section>
        <section class="sec dark"><div class="in">${img('neon.webp', 1000, 1333, 'The Arm Barn letters lit up on the wall with the lights off', 'pic night')}<div class="cta more"><a class="btn lite" href="lessons.html?coach=antonini">Book a pitching lesson</a><span>${mail(C.pitchEmail)}</span></div></div></section>`);
      if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 60);
    },

    teams() {
      frame(head('Teams, 8U to 18U', 'Travel baseball since 2012. Pull a card to see that age.', { st: ['SPRING', '*2027'], tool: true })
        + `<section class="sec wall"><div class="in"><div class="ages"><div class="rack pull"></div></div></div></section>
        <section class="sec"><div class="in two"><div><p class="quote">"We believe that playing time is earned, not given."</p><p class="lead">Our travel teams are coached by a professional staff of former college and pro players. The 18U team is our college showcase team.</p><div class="cta more"><a class="btn" href="tryouts.html">Tryout card</a><a class="lnk" href="staff.html">Meet the staff</a></div></div>${img('trophy.webp', 1179, 1266, 'Grind players in a huddle holding a trophy up under the lights', 'pic tall')}</div></section>`);
      const box = $('.rack.pull'); let cur = G.ages.includes(+q.get('age')) ? +q.get('age') : 10;
      const pulled = a => `<div class="pulled" id="pulled"><div class="ptop"><h2>${AGE(a)}</h2>${G.fall[a] ? stamp(['FALL 2026', '*CHAMPS']) : ''}</div>${G.fall[a] ? `<p class="won">${G.fall[a]}</p>` : ''}
          <div class="pg"><ul class="plines">${[...forAge(a)].sort((x, y) => (x.days[0] || 9) - (y.days[0] || 9)).map(p => `<li><b>${p.time ? p.days.map(d => DAY[d].slice(0, 3)).join(', ') : p.join ? 'Nov to Feb' : 'You pick'}</b><span>${p.short || p.name}<small>${p.time ? `${p.time} to ${p.end}` : p.join ? 'One on one' : p.when}</small>${who(p) ? `<i class="who">${who(p)}</i>` : ''}</span></li>`).join('')}</ul>
          <div class="cta"><a class="btn" href="tryouts.html?age=${a}">Ask about a spot</a><a class="lnk" href="index.html?age=${a}">Punch this winter card</a></div></div></div>`;
      const draw = () => {
        box.innerHTML = G.ages.map(a => `<button type="button" class="slot${a === cur ? ' out' : ''}" data-a="${a}" aria-expanded="${a === cur}"><span class="tc">${ageTab(a)}</span><span class="lip"></span></button>`).join('');
        if (!cur) return;
        const cols = getComputedStyle(box).gridTemplateColumns.split(' ').length, i = G.ages.indexOf(cur);
        box.children[i - i % cols].insertAdjacentHTML('beforebegin', pulled(cur));
      };
      box.onclick = e => { const b = e.target.closest('.slot'); if (!b) return; const a = +b.dataset.a; cur = cur === a ? 0 : a; draw(); $(`[data-a="${a}"]`, box).focus({ preventScroll: true });
        const c = cur && $('#pulled'); if (c) { const t = c.getBoundingClientRect(); if (t.top < 80 || t.bottom > innerHeight) window.scrollTo({ top: scrollY + t.top - 88 }); } };
      let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; draw(); } }); draw();
      if (q.get('age')) setTimeout(() => window.scrollTo({ top: scrollY + $('#pulled').getBoundingClientRect().top - 88 }), 60);
    },


    tryouts() {
      frame(head('Tryouts 2027', 'Spring and summer 2027 spots: fill in the card.', { st: ['TRYOUT', '*2027'], tool: true })
        + `<section class="sec wall"><div class="in two top-al"><div class="lead1">${img('throw.webp', 1100, 1100, 'A Grind pitcher in Carolina blue, mid throw')}<div class="aft"><h2>See the place first</h2><p class="lead">Stop by. One of our instructors will show you around and answer questions.</p><p class="more">${tel(C.phone)}</p><a class="lnk" href="teams.html">What each age trains this winter</a></div></div>
          <div class="panel"><h2 style="margin-bottom:16px">Tryout card</h2><form><div class="fg">${field('pl', 'Player')}${field('age', 'Trying out for', { opts: G.ages.map(AGE), val: AGE(+q.get('age')) })}</div><div class="fg">${field('pos', 'Main position', { opts: ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield'] })}${field('pos2', 'Second position', { opts: ['Pitcher', 'Catcher', 'First base', 'Second base', 'Third base', 'Shortstop', 'Outfield'], req: false })}</div><div class="fg">${field('bt', 'Bats and throws', { opts: ['Right, right', 'Left, right', 'Left, left', 'Right, left', 'Switch, right', 'Switch, left'] })}${field('last', 'Where did he play last year?', { req: false })}</div>${parent}<button class="btn wide">Hand in the tryout card</button><p class="small mut">Sample form.</p></form></div></div></section>`);
      wire($('form'), d => `<p>${esc(d.pl)}, ${esc(d.age)}, ${esc(d.pos).toLowerCase()}.</p>`);
    },

    schedule() {
      const by = d => G.programs.filter(p => p.days.includes(d)).sort((x, y) => (parseFloat(x.time) % 12) - (parseFloat(y.time) % 12));
      const mon = new Date(now); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
      frame(head('Schedule', 'The winter week at the Grind, then every start date still to come.', { st: ['WEEK OF', `*${MON[mon.getMonth()].toUpperCase()} ${mon.getDate()}`], rows: [['Next session starts', nextStart()]], tool: true })
        + `<section class="sec wall"><div class="in"><h2>The week</h2><div class="wk">${[1, 2, 3, 4, 6].map(d => `<div class="day"><h3>${DAY[d]}</h3>${by(d).map(p => `<a class="it" href="training.html#${p.id}"><span class="h">${p.time}<br>${p.end}</span><span><b>${p.short || p.name}</b><span>${p.ages}${who(p) ? `<i class="who">${who(p)}</i>` : ''}</span></span></a>`).join('')}</div>`).join('')}<div class="day"><h3>Pick your own days</h3><a class="it" href="pitching.html"><span class="h">1, 2 or 3 a week</span><span><b>Elite Arm Barn</b><span>13 and up</span></span></a><a class="it" href="lessons.html"><span class="h">By request</span><span><b>Private lessons</b><span>All ages</span></span></a><a class="it" href="cages.html"><span class="h">By request</span><span><b>Cage rental</b><span>$50 or $75</span></span></a></div></div></div></section>
        <section class="sec"><div class="in two top-al"><div><h2>Starting soon</h2><ul class="dates">${starts.length ? starts.map(([s, p, e]) => `<li><span class="dt">${md(s)}</span><span><b>${p.short || p.name}</b><br>To ${md(e)}. ${p.ages.startsWith('Ask') ? 'For Grind players' : p.ages + (p.grind ? ', for Grind players' : '')}</span></li>`).join('') : '<li><span class="dt">Winter</span><span>All winter sessions have started. Call the desk about spring.</span></li>'}</ul></div>
          <div><h2>Fall 2026</h2><ul class="dates"><li><span class="dt">18U</span><span><b>Champions, the Big Finale</b><br>October 2026</span></li><li><span class="dt">14U</span><span><b>Fall champions</b></span></li><li><span class="dt">10U</span><span><b>Fall champions, Carolina and Navy</b></span></li></ul>${img('palms.webp', 1400, 933, 'A Grind pitcher on the mound with palm trees past the fence', 'pic more')}<a class="lnk more" href="teams.html">Teams from 8U to 18U</a></div></div></section>`);
    },

    staff() {
      const types = ['Everybody', 'Hitting', 'Pitching', 'Catching', 'Fielding'];
      frame(head('The staff', 'Former college and pro players, teaching in Orange, where two of them grew up.', { st: ['ON', '*SHIFT'], tool: true })
        + `<section class="sec wall"><div class="in"><div class="chips">${types.map((t, i) => `<button type="button" class="chip" aria-pressed="${!i}" data-t="${t}">${t}</button>`).join('')}</div><div class="crew"></div></div></section>
        <section class="sec steel"><div class="in two"><div><h2>In the weight room</h2><p class="lead">Connor David played four years at UConn and then in the Atlantic League. He started Grind Athlete Performance in 2017 and runs it inside our building.</p><a class="lnk more" href="strength.html">Meet the performance coaches</a></div>${img('perf-brief.webp', 1400, 933, 'Performance coaches talking to a group of athletes before a session')}</div></section>`);
      const draw = t => $('.crew').innerHTML = G.staff.filter(s => t === 'Everybody' || s.teach.includes(t)).map(s => `<article class="badge" id="${s.id}"><div class="face">${face(s)}</div><div class="bd"><h3>${s.name}</h3><p class="rl">${s.role}</p><p class="ln">${s.line}</p></div><details><summary>His story</summary><div class="bio">${s.bio.map(b => `<p>${b}</p>`).join('')}${s.teach.length || s.head ? `<p><a class="lnk" href="lessons.html?coach=${s.id}">Ask for a lesson with ${s.name.split(' ')[0]}</a></p>` : ''}</div></details></article>`).join('');
      $$('.chip').forEach(c => c.onclick = () => { $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); draw(c.dataset.t); }); draw('Everybody');
      const h = location.hash && $(location.hash); if (h) { $('details', h).open = true; setTimeout(() => h.scrollIntoView(), 80); }
    },

    signed() {
      frame(head('Signed', 'Seventeen Grind players signed to play in college.', { st: ['SIGNED', '*DEC 16'], rows: [['Players', 17], ['Colleges', 15]], pic: ['signing.webp', 1194, 742, 'The signing night table on the turf under the Grind Baseball wall', '50% 55%', 'Signing night, December 2026'] })
        + `<section class="sec cloth"><div class="in"><h2 class="sr">The seventeen</h2>${signing()}</div></section>
        <section class="sec wall"><div class="in"><h2>The 90 MPH Club</h2><p class="lead">Arm Barn pitchers who have hit 90 or better, and where they went.</p>${veloList(20)}</div></section>
        <section class="sec"><div class="in two top-al"><div><h2>Where Grind players go</h2><p class="lead">Schools our players have committed to over the past five years.</p><p class="names">${G.colleges.join(', ')}</p></div><div><h2>Playing pro ball</h2><ul class="dates">${G.pros.map(([n, t, x]) => `<li style="grid-template-columns:1fr"><span><b>${n}, ${t}</b><br>${x}</span></li>`).join('')}</ul><div class="more"><a class="btn" href="players.html">College coaches, start here</a></div></div></div></section>`);
    },

    players() {
      frame(head('College coaches', 'Tell us what you need and we will tell you who to come and see.', { st: ['CLASS OF', '*2027'], rows: [['Signed this month', 17], ['Colleges', 15]], pic: ['legkick.webp', 698, 892, 'A Grind pitcher at the top of his leg kick', '50% 12%', 'Summer 2026'] })
        + `<section class="sec"><div class="in two top-al"><div class="panel wall"><h2 style="margin-bottom:16px">What are you looking for?</h2><form><div class="fg">${field('cn', 'Your name', { ac: 'name' })}${field('cs', 'School', { ac: 'organization' })}</div><div class="fg">${field('cp', 'Position', { opts: ['Right handed pitcher', 'Left handed pitcher', 'Catcher', 'Middle infield', 'Corner infield', 'Outfield'] })}${field('cg', 'Class', { opts: [2027, 2028, 2029, 2030] })}</div>${field('ce', 'Email', { type: 'email', ac: 'email' })}<button class="btn wide">Ask the staff</button><p class="small">Sample form.</p></form></div>
          <div><h2>A winter on one card</h2><p class="lead">Velocity month by month, positions, pitches and a coach to call.</p><a class="cardlink" href="player.html" aria-label="Open the sample player card">${climb()}</a><a class="lnk" href="player.html">Open the sample player card</a></div></div></section>
        <section class="sec steel"><div class="in"><h2>Arms that came through here</h2><p class="lead">From the Arm Barn's 90 MPH Club.</p>${veloList(8)}<a class="lnk more" href="signed.html">The whole list, and the 17 who just signed</a></div></section>`);
      wire($('form'), d => `<p>${esc(d.cp)}, class of ${esc(d.cg)}, for ${esc(d.cs)}.</p>`);
    },

    player() {
      frame(head('Sample Player', 'Class of 2028. Right handed pitcher and third base. Bats right, throws right.', { st: ['MADE UP', '*SAMPLE'], rows: [['Exit velocity', '93 mph'], ['60 yard dash', '6.95'], ['Fastball, March', '90 mph'], ['Fall team', '16U']], extra: `<div class="ex"><h2>Fastball, one punch a month</h2>${climb()}<a class="btn" href="players.html">Ask a coach about him</a></div>` })
        + '<div class="wall" style="height:30px"></div>');
    },

    facility() {
      frame(head('The building', '401 Boston Post Road in Orange. Come by any time and an instructor will show you around.', { st: ['*16,000', 'SQ FEET'], rows: [['Hitting tunnels', 10], ['Pitching tunnels', 2], ['Gym, square feet', '4,500'], ['Hack Attack machines', 'Jr + Sr']], pic: ['front.webp', 877, 877, 'The front of the Grind building with the sign on the wall', '50% 42%'] })
        + `<section class="sec"><div class="in"><h2>Take a walk through</h2><div class="gal" style="margin-top:18px"></div><div class="cta more"><a class="btn" href="cages.html">Rent a cage</a><a class="lnk" href="${C.map}" rel="noopener">Open in Maps</a><span>${tel(C.phone)}</span></div></div></section>`);
      const set = [['armbarn.webp', 1400, 933, 'The Arm Barn'], ['mounds.webp', 1200, 800, 'Pitching tunnels and turf mounds'], ['bluewall.webp', 1200, 800, 'Open turf by the blue block wall'], ['cages2.webp', 1200, 800, 'Hitting tunnels, netted all the way around'], ['gym.webp', 1400, 933, 'The weight room'], ['turf.webp', 1200, 800, 'The gym turf'], ['dumbbells.webp', 1200, 800, 'Dumbbells'], ['desk.webp', 1400, 933, 'The front desk']];
      gallery($('.gal'), set, [0, 5, 6, 7]);
    },

    strength() {
      const F = G.perf;
      frame(head('The weight room', 'Grind Athlete Performance, inside our building. Any athlete, any sport.', { st: ['AGES', '*8 AND UP'], rows: [['Square feet', '4,500'], ['Power racks', 10], ['Turf', '75+ feet']], pic: ['perf-floor.webp', 1400, 933, 'A full gym floor of athletes training at the racks'] })
        + `<section class="sec"><div class="in"><h2>Three groups</h2><div class="progs">${F.levels.map(l => `<article class="prog"><h3>${l.name}</h3><p>${l.text}</p><dl><div><dt>Ages</dt><dd>${l.ages}</dd></div><div><dt>How</dt><dd>${l.how}</dd></div></dl></article>`).join('')}<article class="prog" style="background:var(--wall)"><h3>Start with a visit</h3><p>Performance training has its own desk. Call ${tel(F.phone)} or email ${mail(F.email)}.</p><a class="btn" style="margin-top:14px" href="${F.url}" rel="noopener">Grind Athlete Performance</a></article></div></div></section>
        <section class="sec wall"><div class="in"><h2>The performance coaches</h2><div class="crew">${F.staff.map(([i, n, r, t]) => `<article class="badge"><div class="face"><img src="img/staff/${i}.webp" width="480" height="480" alt="${n}" loading="lazy"></div><div class="bd"><h3>${n}</h3><p class="rl">${r}</p><p class="ln">${t}</p></div></article>`).join('')}</div></div></section>
        <section class="sec steel"><div class="in two">${img('gym.webp', 1400, 933, 'Rows of blue and black racks in the weight room')}<div><h2>What is in it</h2><p class="lead">Ten Sorinex power racks, two full sets of dumbbells, sleds, Assault runners and bikes, AnCore cable systems and more than 75 feet of turf, all climate controlled.</p></div></div></section>`);
    },

    photos() { frame(head('Photos', 'Tap one to see the whole picture.', { st: [`*${G.photos.length}`, 'PHOTOS'], tool: true }) + `<section class="sec" style="padding-top:26px"><div class="in"><div class="gal"></div></div></section>`); gallery($('.gal'), G.photos, [0, 3, 6, 9, 12, 15, 18, 19]); },

    news() {
      frame(head('News', 'Signings, championships and new instructors.', { st: ['POSTED', '*' + md(G.news[0].date).toUpperCase()], tool: true }) + `<section class="sec" style="padding-top:14px"><div class="in">${G.news.map(n => `<article class="story${n.img ? '' : ' nopic'}" id="${n.id}"><div><time datetime="${n.date}">${full(n.date)}</time><h2>${n.title}</h2>${n.body.map(b => `<p>${b}</p>`).join('')}<a class="lnk" href="${n.link[0]}">${n.link[1]}</a></div>${n.img ? `<figure>${img(n.img, n.w, n.h, n.alt)}${n.cap ? `<figcaption>${n.cap}</figcaption>` : ''}</figure>` : ''}</article>`).join('')}</div></section>`);
      if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 60);
    },

    about() {
      frame(head('Why it is called the Grind', 'Great players make it look effortless. What you rarely see is the exercise, drilling and preparation behind every home run and every strikeout. We call that the Grind.', { st: ['SINCE', '*2012'], rows: [['Teams', '8U to 18U'], ['Home', 'Orange']], pic: ['racks.webp', 670, 892, 'Six racks in the weight room, each with a big G on the floor in front of it', '50% 60%'] })
        + `<section class="sec"><div class="in two top-al"><div><h2>How we go about it</h2><p class="lead">In baseball and softball each player has to make his or her own success, through hard work, time and devotion. Our job is to find the weak spots, fix them, and keep the game fun while we do it.</p></div><div><p class="quote">"At Grind, we win every day."</p><p class="lead">We treat parents as partners in this. We ask a lot of the players, and we show up for them the same way.</p></div></div></section>
        <section class="sec steel"><div class="in boss">${img('staff/moras.webp', 560, 560, 'Michael Moras in a Grind Baseball shirt')}<div><h2>Michael Moras</h2><p class="lead">${S('moras').bio.join('</p><p class="lead">')}</p><div class="cta more"><a class="btn lite" href="lessons.html?coach=moras">Ask for a lesson</a><a class="lnk" href="staff.html">The rest of the staff</a></div></div></div></section>`);
    },

    contact() {
      frame(head('Come see the place', 'Stop by and see how we work. One of our instructors will show you around and answer questions.', { st: ['OPEN DOOR', '*401'], pic: ['desk.webp', 1400, 933, 'The front desk with Grind shirts and sweatshirts on the wall'] })
        + `<section class="sec wall"><div class="in two top-al"><div><ul class="facts ct"><li><b>Call</b><span>${tel(C.phone)}</span></li><li><b>Email</b><span>${mail(C.email)}</span></li><li><b>Visit</b><span>${C.street}, ${C.town}<br><a href="${C.map}" rel="noopener">Open in Maps</a></span></li><li><b>Pitching</b><span>${mail(C.pitchEmail)}</span></li><li><b>Gym</b><span>${tel(G.perf.phone)}<br>Grind Athlete Performance</span></li></ul></div>
          <div class="panel"><h2 style="margin-bottom:14px">Leave a note</h2><form>${field('nm', 'Your name', { ac: 'name' })}${field('em', 'Email', { type: 'email', ac: 'email' })}${field('ab', 'It is about', { opts: ['Lessons', 'Clinics', 'Travel teams', 'Renting a cage', 'The Arm Barn', 'Something else'] })}${field('ms', 'Message', { area: true })}<button class="btn wide">Send it</button><p class="small mut">Sample form.</p></form></div></div></section>`);
      wire($('form'));
    },

    register() {
      const add = P(q.get('add')), c = store.get('card', { age: 12, on: [] });
      if (add && !c.on.includes(add.id)) { if (c.age < add.min || c.age > add.max) { c.age = add.min; c.on = c.on.filter(id => { const p = P(id); return p && c.age >= p.min && c.age <= p.max; }); } c.on.push(add.id); store.set('card', c); }
      frame(head('Hand in your card', 'Check the punches, add your details, and the desk takes it from there.', { st: ['WINTER', '*2027'], tool: true }) + `<section class="sec wall"><div class="in two top-al"><div class="panel" id="rg"></div><div id="wk"></div></div></section>`);
      const box = $('#rg');
      const draw = () => {
        const k = store.get('card', { age: 12, on: [] }), ps = k.on.map(P).filter(Boolean), t = ps.reduce((s, p) => s + (p.price || 0), 0), ask = ps.filter(p => !p.price).length;
        const old = $('form', box) && Object.fromEntries(new FormData($('form', box)));
        box.innerHTML = `<h2>Winter card</h2>${ps.length ? slip([`PLAYER AGE ${k.age === 17 ? '17 or 18' : k.age}`, ...ps.map(p => `${p.short || p.name}, ${p.days[0] ? p.days.map(d => DAY[d].slice(0, 3)).join(' and ') + ' ' + p.time : p.when}${p.price ? ', ' + money(p.price) : ''}`), ...(t ? [`<span class="big">${money(t)}${ask ? ' so far' : ''}</span>`] : []), ...(ask ? ['The desk will call with the price.'] : [])]) : '<p class="lead" style="margin:10px 0 18px">No punches yet. Tap a line on the week card and it shows up here.</p>'}
          <form>${field('pl', 'Player')}${parent}${field('nt', 'Anything we should know?', { area: true })}<button class="btn wide"${ps.length ? '' : ' disabled'}>${ps.length ? 'Hand it in' : 'Punch something first'}</button><p class="small mut">Sample form. No payment is taken here.</p></form>`;
        if (old) Object.entries(old).forEach(([n, v]) => { const i = $(`[name="${n}"]`, box); if (i) i.value = v; });
        wire($('form', box), d => { store.set('card', { age: k.age, on: [] }); $('#wk').remove(); return `<p>${esc(d.pl)}: ${ps.map(p => p.short || p.name).join(', ')}.</p>`; });
      };
      weekCard($('#wk'), { title: 'Change the card', lead: 'Pick another age, or punch more lines.' });
      $('#wk').addEventListener('click', draw); draw();
    }
  };

  function climb() {
    const log = [['NOV', 84], ['DEC', 85], ['JAN', 87], ['FEB', 88], ['MAR', 90]], X = i => 76 + i * 58, Y = v => 40 + (91 - v) * 22;
    return `<svg class="climb" viewBox="0 0 346 244" role="img" aria-label="Sample fastball readings: November 84, December 85, January 87, February 88, March 90 miles an hour">
      <rect x="1.500" y="1.500" width="343" height="241" rx="4" fill="#F7F0DD" stroke="#141E33" stroke-width="3"/>
      ${[90, 88, 86, 84].map(v => `<path d="M2 ${Y(v)}H344" stroke="#D9CDAE" stroke-width="1.600"/><text x="11" y="${Y(v) + 5}" font-size="13" fill="#56617A">${v}</text>`).join('')}
      ${log.map((_, i) => `<path d="M${X(i) - 29} 2V242" stroke="#D9CDAE" stroke-width="1.600"/>`).join('')}<path d="M2 214H344" stroke="#141E33" stroke-width="3"/>
      <path d="M${log.map(([, v], i) => `${X(i)} ${Y(v)}`).join('L')}" fill="none" stroke="#B3261E" stroke-width="2.500" stroke-dasharray="5 5"/>
      ${log.map(([m, v], i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="13.500" fill="#6C9BCB"/><circle cx="${X(i)}" cy="${Y(v) + 1.5}" r="12" fill="#8DBBE8"/><text x="${X(i)}" y="${Y(v) - 19}" text-anchor="middle" font-size="19" fill="#B3261E">${v}</text><text x="${X(i)}" y="233" text-anchor="middle" font-size="14" fill="#141E33">${m}</text>`).join('')}</svg>`;
  }

  function gallery(el, items, wide) {
    el.innerHTML = items.map(([f, w, h, c], i) => `<button type="button" class="${wide.includes(i) ? 'w' : ''}" aria-label="Open photo: ${esc(c)}"><img src="img/${f}" width="${w}" height="${h}" alt="${esc(c)}"${i > 5 ? ' loading="lazy"' : ''} style="object-position:${h > w ? '50% 24%' : '50% 50%'}"></button>`).join('');
    lightbox(items, $$('button', el));
  }

  (pages[page] || pages.home)();
})();

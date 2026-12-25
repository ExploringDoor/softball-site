(function () {
  const D = window.DUKES, A = window.ART, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page, q = new URLSearchParams(location.search), KEY = 'wcdukes_list';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const tel = p => 'tel:+1' + p.replace(/\D/g, '');
  const team = id => D.teams.find(t => t.id === id), tn = t => t.age + 'U ' + t.name;
  const first = n => n.split(' ')[0];
  const list = a => { const s = a.join(', '); return s.charAt(0) + s.slice(1).toLowerCase(); };

  // every player on a 16U or 18U team, for the college coaches board
  const SHORT = { 'Pitcher': 'P', 'Catcher': 'C', 'First base': '1B', 'Second base': '2B', 'Third base': '3B', 'Shortstop': 'SS', 'Middle infield': 'INF', 'Outfield': 'OF', 'Right field': 'OF', 'Center field': 'OF', 'Utility': 'UTL' };
  const LONG = { P: 'Pitcher', C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', OF: 'Outfield', INF: 'Infield', UTL: 'Utility' };
  const players = [];
  D.teams.filter(t => t.age >= 16 && t.roster).forEach(t => t.roster.forEach(p => {
    const pos = p.pos || [...new Set([p.p1, p.p2].filter(Boolean).map(x => SHORT[x] || x))];
    players.push({ ...p, id: slug(p.n), t, pos, longPos: p.p1 ? [p.p1, p.p2].filter(Boolean) : pos.map(x => LONG[x] || x), pic: t.photos ? slug(p.n) : null });
  }));
  const getList = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const setList = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* private mode */ } };

  const NAV = [['teams.html', 'Teams'], ['players.html', 'Players'], ['commits.html', 'Commits'], ['results.html', 'Results'], ['tryouts.html', 'Tryouts'], ['coaches.html', 'Coaches'], ['rosetta-canyon.html', 'Our park']];
  const MORE = [['label.html', 'Make your label'], ['photos.html', 'Photos'], ['news.html', 'News'], ['about.html', 'About the club'], ['register.html', 'Register'], ['contact.html', 'Contact']];
  const wm = (c = '') => `<img src="img/wordmark-white.svg" width="480" height="237" alt="West Coast Dukes" class="${c}">`;

  function header() {
    const here = location.pathname.split('/').pop() || 'index.html';
    const l = a => `<a href="${a[0]}"${a[0] === here ? ' aria-current="page"' : ''}>${a[1]}</a>`;
    return `<a class="skip" href="#main">Skip to the page</a><header class="top${page === 'home' ? ' top-home' : ''}">
      ${page === 'home' ? `<nav class="quick" aria-label="Quick links"><a href="teams.html">Teams</a><a href="tryouts.html">Tryouts</a><a href="commits.html">Commits</a></nav>` : `<a class="mark" href="index.html">${wm()}</a>`}
      <nav class="wide" aria-label="Main">${NAV.map(l).join('')}<a href="contact.html"${here === 'contact.html' ? ' aria-current="page"' : ''}>Contact</a></nav>
      <button class="menu" aria-expanded="false" aria-controls="panel"><span class="bars" aria-hidden="true"></span><span class="mt">Menu</span></button></header>
      <div class="panel" id="panel" hidden><div class="panel-in"><nav aria-label="All pages">${[['index.html', 'Home'], ...NAV].map(l).join('')}</nav><nav class="small" aria-label="More pages">${MORE.map(l).join('')}</nav>
      <p class="panel-call">Questions? Coach Jim Jensen<br><a href="${tel(D.lead.phone)}">${D.lead.phone}</a></p></div></div>`;
  }
  function footer() {
    return `<footer class="foot"><div class="wrap"><a href="index.html" class="fmark">${wm()}</a>
      <p><a href="${tel(D.lead.phone)}">${D.lead.phone}</a> <a href="mailto:${D.lead.email}">${D.lead.email}</a> <a href="${D.social.ig}" rel="noopener">Instagram</a> <a href="${D.social.fb}" rel="noopener">Facebook</a> <a href="${D.social.x}" rel="noopener">X</a></p>
      <p class="fine">Sample site built for West Coast Dukes by Main Line Web Design. Not the club's official site.</p></div></footer>`;
  }
  // inner page top: its own hour of the day, its own drawing, and the title on a label plate
  const top = (time, pos, title, sub, art, x = '') => `<section class="strip t-${time}">${innerWidth < 700 ? A.strip(time, time === 'night' ? [.71, .2, .13] : [.76, .4, .34], 430, 210, art) : A.strip(time, pos, 1280, 210, art)}${x}<div class="wrap"><div class="plate"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div></section>`;
  const dir = () => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.park.street + ', ' + D.park.city);
  const cut = (id, big, x = '') => `<img src="img/players/${id}${big ? '' : '-s'}.webp" alt="${x}"${big ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

  /* ---------- home ---------- */
  const LINEUPS = [
    ['alana-gonzalez', 'samantha-deel', 'isabelle-sena', 'kadie-urban', 'liliana-de-santiago'],
    ['gianna-cazessus', 'kassidy-glade', 'laney-olsen', 'dora-morales', 'brooklyn-mcwaters'],
    ['kasey-bow', 'claire-bonestroo', 'gabriella-silvas', 'sam-halper', 'cassidy-peterson']
  ];
  function hero() {
    let v = 0; try { v = +(localStorage.getItem('wcdukes_visit') || 0); localStorage.setItem('wcdukes_visit', (v + 1) % 3); } catch (e) { /* fine */ }
    const five = LINEUPS[q.has('lineup') ? +q.get('lineup') % 3 : v % 3], S = [[50, 319, 78, 5], [29, 288, 82, 4], [71, 288, 82, 3], [11.5, 263, 84, 2], [88.5, 263, 84, 1]].map(s => [s[0], s[1] / 5.88, s[2] / 5.88, s[3]]);
    const nm = id => players.find(p => p.id === id);
    const tag = (id, s, c) => `<a class="pl ${c}" href="player.html?p=${id}" style="left:${s[0]}%;height:${s[1]}%;bottom:${s[2]}%;z-index:${s[3]}" aria-label="${nm(id).n}, number ${nm(id).no}"><img src="img/players/${id}-s.webp" alt=""></a>`;
    const all = LINEUPS.flat(), wide = [];
    // desktop shows all fifteen: eight in front, seven behind
    const order = [0, 5, 10, 1, 6, 11, 2, 7, 12, 3, 8, 13, 4, 9, 14].map(i => all[i]);
    order.slice(0, 7).forEach((id, i) => wide.push(tag(id, [50 + (i - 3) * 12.4, 50, 20.5, 1], 'pw')));
    order.slice(7).forEach((id, i) => wide.push(tag(id, [50 + (i - 3.5) * 12.4, 53, 8, 3], 'pw')));
    return `<section class="hero" aria-label="West Coast Dukes">
      <div class="h-art only-s">${A.svg(390, 588, A.scene({ w: 390, h: 588, time: 'gold', hy: 300, sx: 195, sy: 196, sr: 168, amp: 118, lakeH: 70, rays: 26 }) + '<path d="M0 372Q100 356 200 366T390 360V588H0Z" fill="#1f7f43"/>', 'aria-hidden="true"')}</div>
      <div class="h-art only-w">${A.svg(1280, 640, A.scene({ w: 1280, h: 640, time: 'gold', hy: 380, sx: 640, sy: 214, sr: 200, amp: 200, lakeH: 80, rays: 40 }) + '<path d="M0 458Q330 436 660 450T1280 442V640H0Z" fill="#1f7f43"/>', 'aria-hidden="true" preserveAspectRatio="xMidYMid slice"')}</div>
      <i class="h-frame" aria-hidden="true"></i><img class="h-mark" src="img/wordmark-label.svg" width="960" height="485" alt="West Coast Dukes">
      ${five.map((id, i) => tag(id, S[i], 'ps')).join('')}${wide.join('')}
      <div class="h-bank only-s" aria-hidden="true">${A.svg(390, 150, A.bank(390, 150, 66, .62, 17, 31, 38))}</div>
      <div class="h-bank only-w" aria-hidden="true">${A.svg(1280, 170, A.bank(1280, 170, 70, .8, 40, 47, 30))}</div>
      <div class="h-plate"><h1>Girls travel softball from Lake Elsinore, California</h1><p>Tap a player to see her label</p></div></section>`;
  }
  function ageTabs() {
    const n = { 12: 'dawn', 14: 'noon', 16: 'gold', 18: 'night' }, pos = { 12: [.5, .8, .36], 14: [.5, .34, .24], 16: [.5, .6, .42], 18: [.76, .3, .15] };
    const tabs = [12, 14, 16, 18].map(a => { const P = pos[a], T = n[a]; return `<button role="tab" id="tab${a}" aria-controls="agepane" data-age="${a}" aria-selected="false">${A.svg(100, 86, A.scene({ w: 100, h: 86, time: T, hy: 66, sx: 100 * P[0], sy: 86 * P[1], sr: 86 * P[2], amp: 22, rays: 16 }) + A.letters(a + 'U', 50, 52, 31, { depth: 3 }), 'aria-hidden="true"')}<span class="vh">${a}U teams</span></button>`; }).join('');
    return `<section class="sec ages"><div class="wrap"><h2>How old is she?</h2><div class="tabs" role="tablist" aria-label="Age groups">${tabs}</div><div id="agepane" role="tabpanel"></div></div></section>`;
  }
  function wireAges() {
    const pane = $('#agepane'); if (!pane) return;
    const show = a => {
      $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.age == a));
      const T = D.teams.filter(t => t.age == a);
      pane.innerHTML = `<div class="labels n${T.length}">${T.map(t => `<a href="team.html?t=${t.id}">${A.teamLabel(t)}</a>`).join('')}</div><p class="after">${T.length === 1 ? 'One team' : 'Three teams'} at ${a}U. Tap a label for ${T.length === 1 ? 'the coach and roster' : 'the coaches and rosters'}, or <a href="tryouts.html?age=${a}">ask about a ${a}U tryout</a>.</p>`;
    };
    $$('.tabs button').forEach(b => b.onclick = () => show(b.dataset.age)); show(16);
  }

  /* ---------- commits map ---------- */
  const GRID = { ME: [9, 0], WI: [5, 1], VT: [8, 1], NH: [9, 1], WA: [0, 2], ID: [1, 2], MT: [2, 2], ND: [3, 2], MN: [4, 2], IL: [5, 2], MI: [6, 2], NY: [7, 2], MA: [8, 2], RI: [9, 2], OR: [0, 3], NV: [1, 3], WY: [2, 3], SD: [3, 3], IA: [4, 3], IN: [5, 3], OH: [6, 3], PA: [7, 3], NJ: [8, 3], CT: [9, 3], CA: [0, 4], UT: [1, 4], CO: [2, 4], NE: [3, 4], MO: [4, 4], KY: [5, 4], WV: [6, 4], VA: [7, 4], MD: [8, 4], DE: [9, 4], AZ: [1, 5], NM: [2, 5], KS: [3, 5], AR: [4, 5], TN: [5, 5], NC: [6, 5], SC: [7, 5], OK: [3, 6], LA: [4, 6], MS: [5, 6], AL: [6, 6], GA: [7, 6], AK: [0, 6], HI: [0, 7], TX: [3, 7], FL: [8, 7] };
  const ST = { AL: 'Alabama', AR: 'Arkansas', AZ: 'Arizona', CA: 'California', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', HI: 'Hawaii', IA: 'Iowa', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', MI: 'Michigan', MO: 'Missouri', MS: 'Mississippi', MT: 'Montana', NC: 'North Carolina', ND: 'North Dakota', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NV: 'Nevada', NY: 'New York', OR: 'Oregon', PA: 'Pennsylvania', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VA: 'Virginia', WI: 'Wisconsin' };
  const by = {}; D.commits.forEach(c => { if (c[3]) (by[c[3]] = by[c[3]] || []).push(c); });
  const states = Object.keys(by).length;
  function map() {
    return `<div class="map"><div class="tiles" role="group" aria-label="States where Dukes committed to play">${Object.entries(GRID).map(([s, p]) => { const n = (by[s] || []).length, k = n > 9 ? 3 : n > 3 ? 2 : 1, at = `style="grid-column:${p[0] + 1};grid-row:${p[1] + 1}"`; return n ? `<button class="tile on k${k}" ${at} data-s="${s}" aria-pressed="false" aria-label="${ST[s]}, ${n}">${s}</button>` : `<span class="tile" ${at} aria-hidden="true">${s}</span>`; }).join('')}</div>
      <div class="statebox"><label class="pick"><span class="vh">Pick a state</span><select>${Object.keys(by).sort((a, b) => ST[a] < ST[b] ? -1 : 1).map(s => `<option value="${s}">${ST[s]} (${by[s].length})</option>`).join('')}</select></label><div class="statelist" aria-live="polite"></div></div></div><p class="tally">${D.commits.length} of the club's ${D.counted} are here by name. Missing one? <a href="contact.html">Tell Coach Jim</a>.</p>`;
  }
  // home shows the first six and sends you to the full page; the Commits page opens the rest in place
  function wireMap(def, most) {
    const m = $('.map'); if (!m) return; const sel = $('select', m), box = $('.statelist', m), tiles = $('.tiles', m), on = $$('.tile.on', m);
    const show = (s, all) => {
      on.forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); sel.value = s;
      const n = by[s].length, g = {}; by[s].slice(0, all ? n : most).forEach(c => (g[c[2]] = g[c[2]] || []).push(c));
      box.innerHTML = `<h3>${n} ${n === 1 ? 'Duke' : 'Dukes'} in ${ST[s]}</h3><ul>${Object.entries(g).map(([c, l]) => `<li><b>${esc(c)}</b>${l.map(x => `<span>${esc(x[1])}, ${x[0]}</span>`).join('')}</li>`).join('')}</ul>${n > most && !all ? (page === 'home' ? `<p class="rest"><a class="more" href="commits.html?st=${s}">See all ${n} in ${ST[s]}</a></p>` : `<p class="rest"><button type="button" class="more">See all ${n} in ${ST[s]}</button></p>`) : ''}`;
      const b = $('button.more', box); if (b) b.onclick = () => show(s, 1);
    };
    // a thumb that lands between tiles goes to the nearest lit state
    tiles.onclick = e => {
      let b = e.target.closest('.tile.on');
      if (!b && e.clientX) { const d = on.map(o => { const r = o.getBoundingClientRect(); return [Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / r.width, o]; }).sort((x, y) => x[0] - y[0])[0]; if (d[0] < 1.5) b = d[1]; }
      if (b) show(b.dataset.s);
    };
    sel.onchange = () => show(sel.value); show(by[def] ? def : 'CA');
  }
  const newest = () => D.commits.filter(c => c[0] >= 2026);
  const newRow = () => `<ul class="fresh">${newest().map(c => { const pl = players.find(x => x.n === c[1]); return `<li><a href="${pl ? 'player.html?p=' + pl.id : 'commits.html?q=' + encodeURIComponent(c[1])}">${A.commitLabel(c[1], D.shortCollege[c[2]], c[0], c[4])}</a></li>`; }).join('')}</ul>`;
  const resRow = r => { const inner = `<span class="r-i">${r.team ? A.teamLabel(team(r.team)) : A.numberBall('D', 'noon')}</span><span class="r-t"><span class="r-d">${r.d}</span><b>${r.big}</b><span class="r-w">${r.who}<br>${r.what}${r.more ? `<small>${r.more}</small>` : ''}</span></span>`; return `<li class="${r.win ? 'win' : ''}">${r.team ? `<a href="team.html?t=${r.team}">${inner}</a>` : `<div>${inner}</div>`}</li>`; };

  function call(h, p, b) {
    return `<section class="call">${A.svg(1280, 150, A.bank(1280, 150, 58, .8, 40, 12, 20), 'class="c-bank" preserveAspectRatio="xMidYMax slice" aria-hidden="true"')}<div class="wrap"><h2>${h}</h2><p>${p}</p><p class="c-act">${b ? `<a class="btn" href="${b[0]}">${b[1]}</a>` : '<a class="btn" href="tryouts.html">Ask for a tryout</a>'}<a class="ph" href="${tel(D.lead.phone)}">${D.lead.phone}<small>Coach Jim Jensen</small></a></p></div></section>`;
  }

  const P = {};
  P.home = () => hero() + ageTabs() +
    `<section class="sec royal"><div class="wrap"><h2>${D.counted} college commitments</h2><p class="lede">Tap a state to see who went there.</p>${map()}<h3 class="h-new">Newest, 2026 and 2027</h3>${newRow()}<p><a class="btn sun" href="commits.html">Find a name or a college</a></p></div></section>
    <section class="sec"><div class="wrap two"><div><h2>Lately on the field</h2><a class="honor" href="results.html">${A.honors(D.honors.berths, D.honors.titles)}</a><ul class="res">${D.results.slice(0, 4).map(resRow).join('')}</ul><p><a class="more" href="results.html">All results</a></p></div><figure class="ph-v"><img src="img/photos/pgf-berth-2025.webp" width="1294" height="810" loading="lazy" alt="A Dukes team in royal blue holding a plaque that reads PGF National Berth Winner 2025"><figcaption>PGF National Berth Winner, Great Park in Irvine, June 2025</figcaption></figure></div></section>
    <section class="park"><img src="img/photos/rosetta-canyon.webp" width="1500" height="1125" loading="lazy" alt="Rosetta Canyon Sports Park from above, five softball fields around one center building"><div class="wrap"><div class="plate"><h2>Home is Rosetta Canyon</h2><p>Five fields around one center building in Lake Elsinore. The Dukes practice here every week.</p><p><a class="more" href="rosetta-canyon.html">See the park and get directions</a></p></div></div></section>` +
    call('Does she want to be a Duke?', 'Tell us her age and position and we will point you to the right coach.');

  P.teams = () => top('noon', [.7, .4, .36], 'Teams', 'Ten teams, 12U to 18U', 'field') + `<div class="wrap sec">${[12, 14, 16, 18].map(a => `<section class="agegrp" id="u${a}"><h2>${a}U</h2><div class="labels grid">${D.teams.filter(t => t.age === a).map(t => `<a href="team.html?t=${t.id}">${A.teamLabel(t)}<span class="cap">${t.coaches[0] ? t.coaches[0][0] : 'Ask Coach Jim'}</span></a>`).join('')}<a class="ask" href="tryouts.html?age=${a}"><b>Is she ${a}U?</b><span>Ask about a tryout</span></a></div></section>`).join('')}</div>` + call('Not sure where she fits?', 'Call or send a note with her grad year. Coach Jim will sort it out with you.');

  P.team = () => {
    const t = team(q.get('t')) || team('16u-jensen'), time = A.TIME[t.age], S = A.SKY[time]; document.title = tn(t) + ' | West Coast Dukes';
    const pos = { dawn: [.5, .5, .4], noon: [.5, .36, .3], gold: [.5, .5, .46], night: [.8, .24, .12] }[time];
    const rs = D.results.filter(r => r.team === t.id), sib = D.teams.filter(x => x.age === t.age && x !== t);
    const L = D.lead, c = t.phone ? { n: t.coaches[0][0], p: t.phone, e: t.email } : { n: 'Coach Jim Jensen', p: L.phone, e: L.email };
    let r = '';
    if (t.photos) r = `<section class="sec sunny"><div class="wrap"><h2>The roster</h2><div class="faces">${players.filter(p => p.t === t).sort((a, b) => a.no - b.no).map(face).join('')}</div></div></section>`;
    else if (t.roster && t.age >= 16) r = `<section class="sec"><div class="wrap narrow"><h2>The roster</h2><ul class="rows">${players.filter(p => p.t === t).map(p => row(p)).join('')}</ul></div></section>`;
    else if (t.roster) r = `<section class="sec"><div class="wrap narrow"><h2>The roster</h2><ul class="rows kids">${t.roster.slice().sort((a, b) => a.no - b.no).map(p => `<li><span class="num">${p.no}</span><span class="who"><b>${p.n}</b>${p.p1 || p.pitch ? `<small>${p.p1 ? list([p.p1, p.p2].filter(Boolean)) : 'Pitcher: ' + p.pitch.join(', ').toLowerCase()}</small>` : ''}</span><span class="yr">${p.yr}<small>Bats ${p.b}, throws ${p.t}</small></span></li>`).join('')}</ul></div></section>`;
    return `<section class="thero t-${time}" style="background:${S.sky}"><div class="t-art">${A.svg(1280, 520, A.scene({ w: 1280, h: 520, time, hy: 330, sx: 1280 * pos[0], sy: 520 * pos[1], sr: 520 * pos[2], amp: 190, lakeH: 70, rays: 36 }) + `<path d="M0 404Q330 384 660 396T1280 390V520H0Z" fill="${S.hill}"/>`, 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"')}</div><div class="t-lab">${A.teamLabel(t)}</div></section>
      <section class="sec"><div class="wrap two"><div><h1 class="h-team">${tn(t)}</h1>
        ${t.coaches.length ? `<ul class="coaches">${t.coaches.map(k => `<li>${k[2] ? `<span class="cpic"><img src="img/coaches/${k[2]}.webp" alt="${k[0]}"></span>` : ''}<span><b>${k[0]}</b><small>${k[1]}</small></span></li>`).join('')}</ul>` : ''}
        ${t.note ? `<p>${t.note}</p>` : ''}${t.roster ? '' : `<a class="ph" href="${tel(c.p)}">${c.p}<small>${t.phone ? 'Call the coach' : c.n}</small></a>`}</div>
        ${t.roster ? '' : `<form class="card" id="asktm" data-t="${t.id}"><h2>Ask about ${tn(t)}</h2>${fld('Her first name', 'girl', { req: 1, half: 1 })}${fld('Grad year', 'yr', { mode: 'numeric', half: 1 })}<fieldset><legend>Positions</legend>${chips('pos', ['P', 'C', '1B', '2B', '3B', 'SS', 'OF'], '', 1)}</fieldset>${fld('Your name', 'parent', { req: 1, half: 1 })}${fld('Your phone', 'phone', { type: 'tel', req: 1, half: 1 })}<button class="btn">Send it to the coach</button></form>`}
        ${!t.roster ? '' : `<div class="talk"><h2>Talk to ${c.n.replace('Coach ', '')}</h2><a class="ph" href="${tel(c.p)}">${c.p}</a><a class="em" href="mailto:${c.e}">${c.e}</a><a class="btn" href="tryouts.html?team=${t.id}">Ask about a tryout</a></div>`}</div></section>
      ${r}${t.photo ? `<section class="sec tight"><div class="wrap narrow"><figure><img src="img/photos/${t.photo[0]}" width="${t.photo[1]}" height="${t.photo[2]}" loading="lazy" alt="${t.photo[3]}"><figcaption>${t.photo[3]}</figcaption></figure></div></section>` : ''}
      ${rs.length ? `<section class="sec tight"><div class="wrap narrow"><h2>Results</h2><ul class="res">${rs.map(resRow).join('')}</ul><p class="note">Highlights the club has posted.</p></div></section>` : ''}
      ${!r ? `<section class="sec tight"><div class="wrap two"><figure><img src="img/photos/rosetta-canyon.webp" width="1500" height="1125" loading="lazy" alt="Rosetta Canyon Sports Park from above"></figure><div><h2>Home fields</h2><p class="addr">${D.park.name}<br>${D.park.street}<br>${D.park.city}</p><p><a class="btn" href="${dir()}" rel="noopener">Get directions</a></p></div></div></section>` : ''}
      ${sib.length ? `<section class="sec tight"><div class="wrap narrow"><h2>The other ${t.age}U teams</h2><div class="labels grid pair">${sib.map(x => `<a href="team.html?t=${x.id}">${A.teamLabel(x)}</a>`).join('')}</div></div></section>` : ''}`;
  };
  const hand = b => b === 'L' ? 'left' : 'right';
  const face = p => `<a class="face" href="player.html?p=${p.id}"><span class="f-pic">${A.svg(200, 210, A.scene({ w: 200, h: 210, time: 'gold', hy: 158, sx: 100, sy: 96, sr: 78, amp: 46, rays: 20, noBall: false }), 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"')}${cut(p.id)}<i>${p.no}</i></span><b>${p.n}</b><small>${p.pos.join(', ')}, ${p.yr}</small></a>`;
  const thumb = p => p.pic ? `<span class="th">${cut(p.id)}</span>` : `<span class="th nb">${A.numberBall(p.no || p.n.split(' ').map(x => x[0]).join('').slice(0, 2), A.TIME[p.t.age])}</span>`;
  const row = (p, add) => `<li><a href="player.html?p=${p.id}">${thumb(p)}<span class="who"><b>${esc(p.n)}</b><small>${[p.no ? '#' + p.no : '', p.pos.join(', ')].filter(Boolean).join(', ') || tn(p.t)}</small></span><span class="yr">${p.yr}${p.commit ? '<small>Committed</small>' : add ? `<small>${tn(p.t)}</small>` : ''}</span></a>${add ? `<button class="add" data-id="${p.id}" aria-pressed="false" aria-label="Add ${esc(p.n)} to your list"></button>` : ''}</li>`;

  P.players = () => top('gold', [.7, .5, .5], 'Players', 'For college coaches', '', `<div class="s-girls" aria-hidden="true">${['laney-olsen', 'alana-gonzalez', 'liliana-de-santiago'].map(i => `<img src="img/players/${i}-s.webp" alt="">`).join('')}</div>`) + `<section class="sec"><div class="wrap narrow"><p class="lede">${players.length} Dukes on 16U and 18U teams with public rosters. Narrow it down, tap the plus to build a list, then ask us about all of them in one message.</p>
    <div class="filters"><fieldset><legend>Class</legend>${['All', 2027, 2028, 2029].map((y, i) => `<label><input type="radio" name="yr" value="${i ? y : ''}"${i ? '' : ' checked'}><span>${y}</span></label>`).join('')}</fieldset><fieldset><legend>Position</legend>${[['', 'All'], ['P', 'P'], ['C', 'C'], ['1B', '1B'], ['2B', '2B'], ['3B', '3B'], ['SS', 'SS'], ['OF', 'OF']].map((y, i) => `<label><input type="radio" name="pos" value="${y[0]}"${i ? '' : ' checked'}><span>${y[1]}</span></label>`).join('')}</fieldset></div>
    <p class="count" aria-live="polite"></p><ul class="rows board"></ul></div></section><div class="tray" hidden><div class="wrap narrow"><b></b><a class="btn sun" href="contact.html?list=1">Ask about them</a></div></div>`;
  function wireBoard() {
    const ul = $('.board'); if (!ul) return; const tray = $('.tray');
    const tr = () => { const l = getList(); tray.hidden = !l.length; $('b', tray).textContent = l.length === 1 ? '1 player on your list' : l.length + ' players on your list'; $$('.add').forEach(b => b.setAttribute('aria-pressed', l.includes(b.dataset.id))); };
    const go = () => {
      const y = $('[name=yr]:checked').value, k = $('[name=pos]:checked').value;
      const L = players.filter(p => (!y || p.yr == y) && (!k || p.pos.includes(k) || (k !== 'P' && k !== 'C' && k !== 'OF' && p.pos.includes('INF') && !p.pos.some(x => /B|SS/.test(x))))).sort((a, b) => (b.pic ? 1 : 0) - (a.pic ? 1 : 0) || a.yr - b.yr || a.n.localeCompare(b.n));
      $('.count').textContent = L.length === 1 ? '1 player' : L.length + ' players'; ul.innerHTML = L.map(p => row(p, 1)).join(''); tr();
    };
    $$('.filters input').forEach(i => i.onchange = go);
    ul.onclick = e => { const b = e.target.closest('.add'); if (!b) return; let l = getList(); l = l.includes(b.dataset.id) ? l.filter(x => x !== b.dataset.id) : [...l, b.dataset.id]; setList(l); tr(); };
    go();
  }

  P.player = () => {
    const p = players.find(x => x.id === q.get('p')) || players[0], i = players.indexOf(p), prev = players[(i + players.length - 1) % players.length], next = players[(i + 1) % players.length];
    document.title = p.n + ' | West Coast Dukes'; const time = A.TIME[p.t.age], nt = time === 'night', nm = p.n.toUpperCase(), sz = Math.min(38, 360 / (nm.length * .82));
    const facts = [['Class', p.yr], ['Team', `<a href="team.html?t=${p.t.id}">${tn(p.t)}</a>`], p.longPos.length ? ['Plays', list(p.longPos)] : 0, p.b ? ['Bats and throws', `${hand(p.b)[0].toUpperCase() + hand(p.b).slice(1)}, ${hand(p.t)}${p.slap ? '. Slapper' : ''}`] : 0, p.pitch ? ['Pitches', list(p.pitch)] : 0, p.commit ? ['Committed to', p.commit] : 0].filter(Boolean);
    return `<section class="phero"><div class="p-card">${A.svg(400, 480, A.scene({ w: 400, h: 480, time, hy: 320, sx: 200, sy: nt ? 88 : 204, sr: nt ? 48 : 168, amp: 110, lakeH: 60, rays: 26 }) + (nt ? A.beam(46, 380, 300, 1, 150) + A.beam(354, 380, 270, -1, 150) + A.tower(46, 380, 300, A.SKY.night, 1) + A.tower(354, 380, 270, A.SKY.night, 1) : '') + (p.pic ? (p.no ? A.letters(p.no, 24, 92, 84, { anchor: 'start', depth: 7 }) : '') : A.letters(p.no || p.n.split(' ').map(x => x[0]).join('').slice(0, 2), 200, nt ? 290 : 262, nt ? 146 : 158, { depth: 11 })), 'aria-hidden="true"')}${p.pic ? cut(p.id, 1, p.n + ' in her pinstripe Dukes uniform') : ''}
        ${A.svg(400, p.commit ? 158 : 130, A.bank(400, 158, 48, .6, 16, 5, 26) + `<defs><path id="pn" d="M6 112Q200 92 394 112"/></defs><path d="M0 74Q200 50 400 74V158H0Z" fill="#1b3fdd"/><path d="M0 74Q200 50 400 74" fill="none" stroke="#fff" stroke-width="4"/>` + A.letters(esc(nm), 0, 0, sz, { path: 'pn', depth: 3, face: '#ffdc26' }) + (p.commit ? `<text x="200" y="137" text-anchor="middle" font-family="Cabin,sans-serif" font-weight="700" font-size="19" fill="#fff">Going to ${esc(p.commit)}</text>` : ''), 'class="p-bank" aria-hidden="true"')}<i class="h-frame" aria-hidden="true"></i></div>
      <div class="p-info"><h1>${esc(p.n)}</h1><dl>${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl><p class="p-act"><a class="btn" href="contact.html?about=${p.id}">Ask about ${esc(first(p.n))}</a><button class="btn line keep" data-id="${p.id}"></button></p><nav class="pn" aria-label="Other players"><a href="player.html?p=${prev.id}">Back to ${esc(first(prev.n))}</a><a href="player.html?p=${next.id}">Next, ${esc(first(next.n))}</a></nav></div></section>`;
  };
  function wirePlayer() { const b = $('.keep'); if (!b) return; const s = () => b.textContent = getList().includes(b.dataset.id) ? 'On your list' : 'Add to your list'; b.onclick = () => { let l = getList(); l = l.includes(b.dataset.id) ? l.filter(x => x !== b.dataset.id) : [...l, b.dataset.id]; setList(l); s(); }; s(); }

  P.commits = () => top('noon', [.72, .4, .34], 'Commits', `${D.counted} by the club's count`, 'pennant') + `<section class="sec royal"><div class="wrap"><h2>${states} states so far</h2><p class="lede">Tap a state to see the colleges and the Dukes who committed there.</p>${map()}</div></section>
    <section class="sec" id="find"><div class="wrap narrow"><h2>Find a Duke or a college</h2><label class="find"><span class="vh">Name, college or class</span><input type="search" placeholder="Try Cornell, or Jensen, or 2013" autocomplete="off" value="${esc(q.get('q') || '')}"></label><p class="count" aria-live="polite"></p><div class="classes"></div><p class="note">The core coaching staff has run travel softball since 2002, so the 2009 to 2020 classes came before the Dukes name, which dates to 2022.</p></div></section>`;
  function wireCommits() {
    const box = $('.classes'); if (!box) return; const inp = $('.find input'), cnt = $('.count');
    const go = () => {
      const k = inp.value.trim().toLowerCase(), L = D.commits.filter(c => !k || (c[1] + ' ' + c[2] + ' ' + c[0] + ' ' + (ST[c[3]] || '')).toLowerCase().includes(k)); const g = {};
      L.forEach(c => (g[c[0]] = g[c[0]] || []).push(c)); cnt.textContent = k ? (L.length === 1 ? '1 match' : L.length + ' matches') : '';
      box.innerHTML = Object.keys(g).sort((a, b) => b - a).map(y => `<section class="cls"><h3>${y}</h3><ul>${g[y].map(c => `<li><b>${esc(c[1])}</b><span>${esc(c[2])}${c[3] ? ', ' + c[3] : ''}</span></li>`).join('')}</ul></section>`).join('') || '<p>No match. Try part of the name.</p>';
    };
    inp.oninput = go; go(); if (q.get('q')) $('#find').scrollIntoView();
  }

  P.results = () => top('gold', [.7, .46, .44], 'Results', 'Highlights since summer 2025', 'hawk') + `<section class="sec"><div class="wrap two"><div><div class="honor">${A.honors(D.honors.berths, D.honors.titles)}</div><p class="note hn">The club's own count over the years.</p><ul class="res full">${D.results.map(resRow).join('')}</ul></div><div><figure><img src="img/photos/mv-pgf-2025.webp" width="868" height="866" loading="lazy" alt="Eleven Dukes MV players in black uniforms at PGF Premier Nationals"><figcaption>Dukes MV at PGF Premier Nationals, August 2025</figcaption></figure><p class="note">These are highlights the club has posted, not a full schedule.</p></div></div></section>` + call('Looking for a friendly?', 'The Dukes hosted two days of them at Rosetta Canyon in August. Call Coach Jim and ask about the next one.', ['contact.html', 'Send a note']);

  P.coaches = () => {
    const seen = {}, L = []; D.teams.forEach(t => t.coaches.forEach(c => { if (!seen[c[0]]) { seen[c[0]] = { n: c[0], pic: c[2], jobs: [] }; L.push(seen[c[0]]); } seen[c[0]].jobs.push([c[1], t]); }));
    L.sort((a, b) => (b.n === D.lead.name) - (a.n === D.lead.name) || !!b.pic - !!a.pic);
    const pics = L.filter(c => c.pic), rest = L.filter(c => !c.pic && c.n !== D.lead.name);
    const job = c => c.jobs.map(j => `${j[0]}, <a href="team.html?t=${j[1].id}">${tn(j[1])}</a>`).join('<br>');
    return top('dawn', [.74, .46, .42], 'Coaches', 'The core staff has run travel softball since 2002', 'bucket') + `<section class="sec"><div class="wrap"><div class="cbig"><div class="plate cc-j"><h2>${D.lead.name}</h2><p>Head coach, <a href="team.html?t=16u-jensen">16U Jensen</a>. The person to call about anything Dukes.</p><p><a class="ph" href="${tel(D.lead.phone)}">${D.lead.phone}</a></p><p><a href="mailto:${D.lead.email}">${D.lead.email}</a></p></div>${pics.map(c => `<div class="cc"><div class="cc-pic">${A.svg(300, 300, A.scene({ w: 300, h: 300, time: 'dawn', hy: 226, sx: 150, sy: 140, sr: 112, amp: 70, rays: 22 }), 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"')}<img src="img/coaches/${c.pic}.webp" loading="lazy" alt="${c.n}"></div><h2>${c.n}</h2><p>${job(c)}</p></div>`).join('')}
      <div class="cc cc-q"><h2>What the coaches sign up for</h2><p>Building character, integrity, confidence, self-esteem and sportsmanship along with the softball. Teamwork comes first, for players, parents and coaches alike.</p><p class="note">From the club's coaching page.</p></div></div>
      <ul class="clist">${rest.map(c => `<li><b>${esc(c.n)}</b><span>${job(c)}</span></li>`).join('')}${D.recruiters.filter(r => r[0] !== 'Steve Wilson').map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul></div></section>` + call('Talk to a coach', 'Start with Coach Jim. He can point you to any of the ten teams.');
  };

  P.park = () => top('night', [.72, .3, .18], 'Rosetta Canyon', 'Home fields in Lake Elsinore', 'lights') + `<section class="sec"><div class="wrap two"><figure><img src="img/photos/rosetta-canyon.webp" width="1500" height="1125" alt="Rosetta Canyon Sports Park from above, five softball fields around one center building"><figcaption>Five softball fields share one center plaza with shade, seating and palms.</figcaption></figure><div><h2>${D.park.name}</h2><p class="addr">${D.park.street}<br>${D.park.city}</p><p><a class="btn" href="${dir()}" rel="noopener">Get directions</a></p><p>Each team puts in hours of cross fit and advanced field training here every week. In August 2026 the Dukes hosted friendlies at the park for 12U, 14U and high school teams.</p></div></div></section>
    <section class="sec tight"><div class="wrap narrow"><figure><img src="img/photos/two-teams-2024.webp" width="867" height="660" loading="lazy" alt="Two Dukes teams together on the infield at night"><figcaption>Two Dukes teams at Rosetta Canyon, July 2024</figcaption></figure></div></section>`;

  /* ---------- forms: nothing is sent anywhere ---------- */
  const fld = (l, n, o = {}) => `<label class="f${o.half ? ' half' : ''}"><span>${l}</span>${o.area ? `<textarea name="${n}" rows="4"${o.req ? ' required' : ''}>${esc(o.val || '')}</textarea>` : `<input name="${n}" type="${o.type || 'text'}"${o.req ? ' required' : ''}${o.mode ? ` inputmode="${o.mode}"` : ''} autocomplete="off" value="${esc(o.val || '')}">`}</label>`;
  const chips = (name, list, val, multi) => `<div class="chips">${list.map(x => { const v = Array.isArray(x) ? x : [x, x]; return `<label><input type="${multi ? 'checkbox' : 'radio'}" name="${name}" value="${v[0]}"${v[0] == val ? ' checked' : ''}><span>${v[1]}</span></label>`; }).join('')}</div>`;
  const done = (box, h, p, x = '') => { box.innerHTML = `<div class="done" tabindex="-1"><h2>${h}</h2><p>${p}</p>${x}<p class="note">This is a sample site. Nothing was sent.</p></div>`; $('.done', box).focus(); box.scrollIntoView({ block: 'start' }); };

  P.tryouts = () => {
    const t = team(q.get('team')), age = t ? t.age : +q.get('age') || 14;
    return top('dawn', [.72, .46, .4], 'Tryouts', 'Tell us about her and we will call you', 'bats') + `<section class="sec"><div class="wrap two"><form class="card" id="try"><h2>Ask for a tryout</h2><fieldset><legend>Age group</legend>${chips('age', [[12, '12U'], [14, '14U'], [16, '16U'], [18, '18U']], age)}</fieldset><fieldset class="which"><legend>Which team? Skip it if you are not sure</legend><div class="w"></div></fieldset><fieldset><legend>Positions</legend>${chips('pos', ['P', 'C', '1B', '2B', '3B', 'SS', 'OF'], '', 1)}</fieldset>${fld('Her first name', 'girl', { req: 1, half: 1 })}${fld('Grad year', 'yr', { mode: 'numeric', half: 1 })}${fld('Your name', 'parent', { req: 1 })}${fld('Your phone', 'phone', { type: 'tel', req: 1, half: 1 })}${fld('Your email', 'email', { type: 'email', half: 1 })}${fld('Anything a coach should know?', 'msg', { area: 1 })}<button class="btn">Send it to the coach</button></form>
      <div><h2>What to expect</h2><p>Practices are at <a href="rosetta-canyon.html">Rosetta Canyon</a> in Lake Elsinore. The 16U Jensen team has held open workouts there Tuesday and Thursday nights from 6 to 9.</p><p>Every week the teams put in hours of cross fit and advanced field training on top of games. In high school the club helps families with letters to college coaches, a SportsRecruits page and showcase games.</p><p>Rather talk?</p><a class="ph" href="${tel(D.lead.phone)}">${D.lead.phone}<small>Coach Jim Jensen</small></a></div></div></section>`;
  };
  function wireTry() {
    const fm = $('#try'); if (!fm) return; const pre = q.get('team');
    const which = () => { const a = $('[name=age]:checked', fm).value; $('.w', fm).innerHTML = chips('team', D.teams.filter(t => t.age == a).map(t => [t.id, t.name]), pre); };
    $$('[name=age]', fm).forEach(i => i.onchange = which); which();
    fm.onsubmit = e => { e.preventDefault(); const v = new FormData(fm), t = team(v.get('team')), g = v.get('girl'); done(fm, 'Thanks. We have ' + esc(g) + ' down.', `${t && t.coaches[0] ? t.coaches[0][0] : 'Coach Jim'} would call you back about ${v.get('age')}U.`, `<p><a class="btn" href="label.html?name=${encodeURIComponent(g)}&age=${v.get('age')}">Make ${esc(g)} her own label</a></p>`); };
  }

  function wireAsk() { const fm = $('#asktm'); if (fm) fm.onsubmit = e => { e.preventDefault(); const t = team(fm.dataset.t), g = new FormData(fm).get('girl'); done(fm, 'Thanks. We have ' + esc(g) + ' down.', `${t.coaches[0] ? t.coaches[0][0] : 'Coach Jim'} would call you back about ${tn(t)}.`, `<p><a class="btn" href="label.html?name=${encodeURIComponent(g)}&age=${t.age}">Make ${esc(g)} her own label</a></p>`); }; }

  P.register = () => top('noon', [.72, .4, .34], 'Register', 'Already offered a spot? Start here', 'plate') + `<section class="sec"><div class="wrap narrow"><form class="card" id="reg"><ol class="steps"><li>Team</li><li>Player</li><li>Parent</li></ol>
      <div class="step"><h2>Which team is she on?</h2><div class="pickteam">${D.teams.map((t, i) => `<label><input type="radio" name="team" value="${t.id}" required><span>${A.teamLabel(t)}</span></label>`).join('')}</div></div>
      <div class="step" hidden><h2>About her</h2>${fld('First name', 'fn', { req: 1, half: 1 })}${fld('Last name', 'ln', { req: 1, half: 1 })}${fld('Grad year', 'yr', { mode: 'numeric', req: 1, half: 1 })}${fld('Jersey number wanted', 'no', { mode: 'numeric', half: 1 })}<fieldset><legend>Jersey size</legend>${chips('size', ['YM', 'YL', 'S', 'M', 'L', 'XL'], 'S')}</fieldset></div>
      <div class="step" hidden><h2>About you</h2>${fld('Your name', 'pn', { req: 1 })}${fld('Phone', 'ph', { type: 'tel', req: 1, half: 1 })}${fld('Email', 'em', { type: 'email', req: 1, half: 1 })}<p class="note">Sample: club fees and the player agreement would show here before you finish.</p></div>
      <div class="nav"><button type="button" class="btn line back" hidden>Back</button><button class="btn fwd">Next</button></div></form></div></section>`;
  function wireReg() {
    const fm = $('#reg'); if (!fm) return; const st = $$('.step', fm), li = $$('.steps li', fm); let n = 0;
    const show = () => { st.forEach((s, i) => s.hidden = i !== n); li.forEach((l, i) => l.className = i === n ? 'now' : i < n ? 'was' : ''); $('.back', fm).hidden = !n; $('.fwd', fm).textContent = n === 2 ? 'Finish' : 'Next'; };
    $('.back', fm).onclick = () => { n--; show(); fm.scrollIntoView(); };
    fm.noValidate = true;
    fm.onsubmit = e => { e.preventDefault(); const bad = $$('input,textarea', st[n]).find(i => !i.checkValidity()); if (bad) { bad.reportValidity(); return; } if (n < 2) { n++; show(); fm.scrollIntoView(); return; } const v = new FormData(fm), t = team(v.get('team')); done(fm, `${esc(v.get('fn'))} is registered for ${tn(t)}`, `Class of ${esc(v.get('yr'))}${v.get('no') ? ', number ' + esc(v.get('no')) + ' if it is open' : ''}, jersey size ${v.get('size')}. A copy would go to ${esc(v.get('em'))} and to the coach.`); };
    show();
  }

  P.contact = () => {
    const p = players.find(x => x.id === q.get('about')), l = p ? [p] : q.get('list') ? getList().map(id => players.find(x => x.id === id)).filter(Boolean) : [];
    const nms = l.map(x => x.n), msg = l.length ? `I would like to know more about ${nms.length > 1 ? nms.slice(0, -1).join(', ') + ' and ' + nms[nms.length - 1] : nms[0]}.` : '';
    const form = `<form class="card" id="con"><h2>${p ? 'Ask about ' + esc(first(p.n)) : l.length ? `Ask about ${l.length} ${l.length === 1 ? 'player' : 'players'}` : 'Send a note'}</h2>${l.length ? `<ul class="asked">${l.map(x => `<li>${thumb(x)}<span><b>${esc(x.n)}</b><small>Class of ${x.yr}, ${tn(x.t)}</small></span></li>`).join('')}</ul>` : ''}${fld('Your name', 'n', { req: 1 })}${fld(l.length ? 'Your college email' : 'Your email', 'e', { type: 'email', req: 1 })}${fld('Message', 'm', { area: 1, req: 1, val: msg })}<button class="btn">Send</button>${l.length && !p ? '<p class="note back"><a href="players.html">Change the list</a></p>' : ''}</form>`;
    const who = `<div><a class="ph big" href="${tel(D.lead.phone)}">${D.lead.phone}<small>Call Coach Jim</small></a><a class="em" href="mailto:${D.lead.email}">${D.lead.email}</a><h2>Head coaches</h2><ul class="clist one">${D.teams.filter(t => t.phone && t.id !== '14u-wilson' && t.id !== '16u-jensen').map(t => `<li><b>${t.coaches[0][0]}</b><span>${t.id === '12u-wilson' ? '12U and 14U Wilson' : tn(t)}<br><a href="${tel(t.phone)}">${t.phone}</a></span></li>`).join('')}</ul><p>Follow the teams on <a href="${D.social.ig}" rel="noopener">Instagram</a> and <a href="${D.social.fb}" rel="noopener">Facebook</a>.</p></div>`;
    return top('gold', [.72, .5, .42], 'Contact', 'Coach Jim Jensen, West Coast Dukes', 'palm') + `<section class="sec${l.length ? ' up' : ''}"><div class="wrap two">${l.length ? form + who : who + form}</div></section>`;
  };
  function wireContact() { const fm = $('#con'); if (fm) fm.onsubmit = e => { e.preventDefault(); const n = new FormData(fm).get('n'); done(fm, 'Thanks, ' + esc(n) + '.', 'Your note would land in Coach Jim\'s inbox.'); }; }

  P.about = () => top('noon', [.72, .4, .32], 'About the club', 'Lake Elsinore, California', 'sail') + `<section class="sec"><div class="wrap two"><div><h2>Core staff since 2002, Dukes since 2022</h2><p>West Coast Dukes Softball started under that name in Lake Elsinore in 2022. The core coaching staff has been running travel softball programs since 2002.</p><p>The goal has stayed put the whole time: help each girl grow into a well balanced, confident person, and get her in front of college programs that are building teams. The club measures itself by how many get there.</p><p>It works with girls ages 10 to 18.</p><p><a class="more" href="commits.html">See where they went</a></p></div><div><a class="honor" href="results.html">${A.honors(D.honors.berths, D.honors.titles)}</a><figure><img src="img/photos/huddle-2022.webp" width="1212" height="398" loading="lazy" alt="A Dukes team in blue pinstripes huddled arm in arm"><figcaption>Blue pinstripes, May 2022</figcaption></figure></div></div></section>
    <section class="sec royal"><div class="wrap two"><div><h2>Help the girls travel</h2><p>The club has qualified for national tournaments again and again, and getting there costs money. If you can help, call Coach Jim and he will tell you how to give.</p><p><a class="ph" href="${tel(D.lead.phone)}">${D.lead.phone}</a></p></div><div><h2>Sponsors</h2><ul class="spons">${[['evoshield', 'EvoShield', 495, 323], ['newbalance', 'New Balance', 314, 160], ['louisville', 'Louisville Slugger', 304, 166], ['demarini', 'DeMarini', 600, 600], ['wilson', 'Wilson', 200, 200], ['atec', 'ATEC', 326, 155], ['bownet', 'Bownet', 256, 358]].map(s => `<li><img src="img/sponsors/${s[0]}.webp" width="${s[2]}" height="${s[3]}" loading="lazy" alt="${s[1]}"></li>`).join('')}</ul></div></div></section>`;

  P.photos = () => top('gold', [.7, .5, .46], 'Photos', 'Tap to open, tap again to zoom', 'poppy') + `<section class="sec"><div class="wrap"><div class="pics">${D.photos.map((p, i) => `<figure class="${p[1] / p[2] > 2 ? 'wide' : ''}"><button data-i="${i}"><img src="img/photos/${p[0]}" width="${p[1]}" height="${p[2]}" loading="lazy" alt="${p[3]}"></button><figcaption>${p[3]}</figcaption></figure>`).join('')}</div></div></section><dialog class="lb" aria-label="Photo"><div class="lb-v"><img alt=""></div><p></p><div class="lb-b"><button class="go" data-d="-1">Back</button><button class="x">Close</button><button class="go" data-d="1">Next</button></div></dialog>`;
  function wirePhotos() {
    const d = $('.lb'); if (!d) return; const im = $('img', d), v = $('.lb-v', d); let i = 0, x0 = null;
    const show = n => { i = (n + D.photos.length) % D.photos.length; const p = D.photos[i]; v.classList.remove('z'); im.style.width = ''; im.src = 'img/photos/' + p[0]; im.width = p[1]; im.height = p[2]; im.alt = p[3]; $('p', d).textContent = `${p[3]} (${i + 1} of ${D.photos.length})`; };
    // tap the photo for its full size, drag to look around, tap again to go back
    const zoom = e => { const r = im.getBoundingClientRect(); if (v.classList.toggle('z')) { const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height, w = Math.max(D.photos[i][1], r.width * 2); im.style.width = w + 'px'; v.scrollLeft = fx * w - v.clientWidth / 2; v.scrollTop = fy * w * D.photos[i][2] / D.photos[i][1] - v.clientHeight / 2; } else im.style.width = ''; };
    $$('.pics button').forEach(b => b.onclick = () => { show(+b.dataset.i); d.showModal(); });
    $$('.go', d).forEach(b => b.onclick = () => show(i + +b.dataset.d)); im.onclick = zoom; $('.x', d).onclick = () => d.close();
    d.onclick = e => { if (e.target === d || e.target === v) d.close(); };
    d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    v.addEventListener('touchstart', e => { x0 = e.touches.length === 1 && !v.classList.contains('z') ? e.touches[0].clientX : null; }, { passive: true });
    v.addEventListener('touchend', e => { if (x0 == null) return; const m = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(m) > 45) { e.preventDefault(); show(i + (m < 0 ? 1 : -1)); } });
  }

  P.news = () => top('dawn', [.72, .48, .42], 'News', 'From the club\'s own posts', 'paper') + `<section class="sec"><div class="wrap narrow news">${D.news.map(n => `<article id="${n.id}"><p class="date">${n.d}</p><h2>${n.t}</h2>${n.b.map(b => `<p>${b}</p>`).join('')}<p><a class="more" href="${n.link[0]}">${n.link[1]}</a></p></article>`).join('')}</div></section>`;

  /* ---------- make your label ---------- */
  const ARTS = [['poppy', 'Poppies'], ['palm', 'Palms'], ['sail', 'Sailboat'], ['bats', 'Bats'], ['field', 'Diamond'], ['pennant', 'Pennant'], ['plate', 'Home plate'], ['hawk', 'Hawk'], ['crown', 'Crown'], ['lights', 'Lights']];
  P.label = () => top('noon', [.72, .4, .3], 'Make your label', 'Save it and it is yours') + `<section class="sec"><div class="wrap two mk"><div class="mk-out"></div><form class="card" id="mk"><h2>Put your name on it</h2><label class="f half"><span>First name</span><input name="name" maxlength="12" autocomplete="off" value="${esc((q.get('name') || '').slice(0, 12))}" placeholder="Your name"></label><label class="f half"><span>Number</span><input name="no" maxlength="2" inputmode="numeric" autocomplete="off" placeholder="22"></label><fieldset><legend>Time of day</legend><div class="thumbs four">${[[12, 'Sunrise'], [14, 'Midday'], [16, 'Golden'], [18, 'Night']].map(x => `<label><input type="radio" name="age" value="${x[0]}"${x[0] == (q.get('age') || 16) ? ' checked' : ''}><span>${A.svg(100, 70, A.scene({ w: 100, h: 70, time: A.TIME[x[0]], hy: 52, sx: x[0] === 18 ? 76 : 50, sy: { 12: 48, 14: 26, 16: 38, 18: 20 }[x[0]], sr: { 12: 22, 14: 18, 16: 28, 18: 11 }[x[0]], amp: 20, rays: 16 }), 'aria-hidden="true"')}</span><b>${x[1]}</b></label>`).join('')}</div></fieldset><fieldset><legend>Picture</legend><div class="thumbs">${ARTS.map(x => `<label><input type="radio" name="art" value="${x[0]}"${x[0] === 'crown' ? ' checked' : ''} aria-label="${x[1]}"><span>${A.emblem(x[0])}</span></label>`).join('')}</div></fieldset><button type="button" class="btn save">Save the picture</button><p class="note">It saves to your own phone or computer. Nothing is sent to us.</p></form></div></section>`;
  function wireLabel() {
    const fm = $('#mk'); if (!fm) return; const out = $('.mk-out');
    const cur = () => { const v = new FormData(fm); return { name: (v.get('name') || '').trim() || 'Your name', age: +v.get('age'), art: v.get('art'), no: (v.get('no') || '').replace(/\D/g, '') || '22' }; };
    const draw = () => { const c = cur(); out.innerHTML = A.teamLabel({ age: c.age, name: esc(c.name), art: c.art }, { top: c.no }); };
    fm.oninput = draw; fm.onsubmit = e => e.preventDefault(); draw();
    $('.save', fm).onclick = async () => {
      const c = cur(); let css = '';
      // put both typefaces inside the picture so it looks the same anywhere
      const face = async (fam, name, text) => { const t = await (await fetch(`https://fonts.googleapis.com/css2?family=${fam}&text=${encodeURIComponent(text)}`)).text(), u = (t.match(/url\((https:[^)]+)\)/) || [])[1]; if (!u) return ''; const b = await (await fetch(u)).blob(), d = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); return `@font-face{font-family:'${name}';font-weight:400 700;src:url(${d})}`; };
      try { css = `<style>${(await Promise.all([face('Bowlby+One', 'Bowlby One', (c.name + c.no).toUpperCase()), face('Cabin:wght@700', 'Cabin', 'West Coast Dukes, Lake Elsinore')])).join('')}</style>`; } catch (e) { /* falls back to a plain face */ }
      const s = out.innerHTML.replace(/<svg /, '<svg width="1200" height="1520" ').replace(/(<svg[^>]*>)/, '$1' + css), im = new Image();
      im.onload = () => setTimeout(() => { const k = document.createElement('canvas'); k.width = 1200; k.height = 1520; k.getContext('2d').drawImage(im, 0, 0, 1200, 1520); k.toBlob(async b => { const nm = 'dukes-label-' + (slug(c.name) || 'mine') + '.png', file = new File([b], nm, { type: 'image/png' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }); }, 150);
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    };
  }

  $('#app').innerHTML = header() + '<main id="main">' + (P[page] || P.home)() + '</main>' + footer();
  const mb = $('.menu'), pn = $('#panel');
  mb.onclick = () => { const o = pn.hidden; pn.hidden = !o; mb.setAttribute('aria-expanded', o); $('.mt').textContent = o ? 'Close' : 'Menu'; document.documentElement.classList.toggle('locked', o); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pn.hidden) mb.click(); });
  wireAges(); wireMap(page === 'home' ? 'CA' : q.get('st') || 'CA', page === 'home' && innerWidth < 960 ? 6 : 12); wireBoard(); wirePlayer(); wireCommits(); wireTry(); wireAsk(); wireReg(); wireContact(); wirePhotos(); wireLabel();
  if (location.hash) { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
})();

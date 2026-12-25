(function () {
  const D = window.D, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const page = document.body.dataset.page, q = new URLSearchParams(location.search);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const smsTo = 'sms:+1' + D.text.replace(/\D/g, '');
  const pad = n => 't/t' + String(n).padStart(2, '0');

  /* The helmet from the club logo: red on the left, charcoal on the right. */
  const half = (a, b) => `<path fill="${a}" d="M242 92C262 73 280 67 300 66V267C278 267 258 256 256 238 262 190 256 140 242 92ZM256 247C268 267 284 270 300 270V415L280 417C220 394 160 388 107 391 140 330 195 278 256 247ZM74 434C140 412 220 414 300 417V760L273 738 280 695 252 552 110 512 198 655 248 900 115 797 105 662 160 777 116 612 74 585Z"/><path fill="${b}" d="M221 85C245 60 272 52 300 51V66C280 67 262 73 242 92 256 140 262 190 256 238L247 240C256 190 244 130 221 85ZM247 242C180 272 120 330 82 408 150 396 220 400 280 417 220 394 160 388 107 391 140 330 195 278 256 247ZM110 512L223 650 248 900 198 655ZM105 662L115 797 248 900 104 803Z"/>`;
  const helmet = cls => `<svg class="helmet ${cls || ''}" viewBox="36 14 528 930" aria-hidden="true"><path fill="#0c0c0d" d="M300 21C255 21 215 45 184 82 210 120 226 170 226 216 150 255 90 330 44 412V795L250 926 300 940 350 926 556 795V412C510 330 450 255 374 216 374 170 390 120 416 82 385 45 345 21 300 21Z"/>${half('var(--red)', '#fff')}<g transform="translate(600 0) scale(-1 1)">${half('#48484a', '#9a9a9c')}</g></svg>`;

  /* Text split down the middle: black on red to the left, red on black to the right. */
  const cc = (t, cls, tag) => `<${tag || 'span'} class="cc ${cls || ''}" data-t="${esc(t)}">${esc(t)}</${tag || 'span'}>`;
  const img = (n, alt, extra) => { const z = D.size[n] || []; return `<img src="img/${n}.webp" alt="${esc(alt)}" width="${z[0]}" height="${z[1]}" ${extra || 'loading="lazy"'}>`; };
  const btn = (href, t, cls) => `<a class="btn ${cls || ''}" href="${href}">${t}</a>`;
  const zoom = (n, cap, inner, cls) => `<button class="zoom ${cls || ''}" data-zoom="img/${n}.webp" data-cap="${esc(cap)}" aria-label="Enlarge photo: ${esc(cap)}">${inner || img(n, cap)}</button>`;

  /* ---------- header, menu, footer ---------- */
  const L = [['teams.html', 'Teams'], ['tryouts.html', 'Tryouts'], ['register.html', 'Register'], ['coaches.html', 'Coaches'], ['photos.html', 'Photos'], ['news.html', 'News'], ['contact.html', 'Contact']];
  const Rr = [['18u.html', '18U'], ['collegiate.html', 'Collegiate'], ['schedule.html', 'Results'], ['trophies.html', 'Trophy Room'], ['players.html', 'Players'], ['alumni.html', 'Alumni']];
  const here = location.pathname.split('/').pop() || 'index.html';
  const li = a => a.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const nc = '<a class="nc" href="index.html" aria-label="Nor Cal Warriors home"><img src="img/nc.webp" alt="NC" width="300" height="394"></a>';
  const header = `<header class="hd">${nc}
    <nav class="wide wl" aria-label="Teams and tryouts">${li([L[0], L[1], L[3], L[6]])}</nav><nav class="wide wr" aria-label="Baseball">${li([Rr[0], Rr[1], Rr[3], Rr[5]])}</nav>
    <button class="menu" aria-expanded="false" aria-controls="mn">Menu</button></header>
    <div class="mn split" id="mn" hidden><div class="mn-top">${nc}<button class="menu x">Close</button></div>
    <div class="mn-cols"><nav aria-label="For families"><a href="index.html">Home</a>${li(L)}</nav><nav aria-label="On the field">${li(Rr)}</nav></div>
    <div class="mn-foot"><a href="${smsTo}">Text ${D.text}</a><a href="mailto:${D.email}">Email the club</a></div></div>`;
  const footer = `<footer class="ft split"><div class="ft-in"><div><b>Nor Cal Warriors Baseball Club</b><a href="${smsTo}">Text ${D.text}</a><a href="mailto:${D.email}">Email the club</a></div>
    <div><b>Veteran owned and operated</b><p>${D.social.map(s => `<a href="${s[1]}" rel="noopener" target="_blank">${s[0]}</a>`).join('')}</p></div></div>
    <p class="sm">Sample site built for Nor Cal Warriors Baseball Club by Main Line Web Design. Not the club's official site.</p></footer>`;

  /* ---------- small shared pieces ---------- */
  const band = (title, sub, extra) => `<section class="band split"><div class="stitch"></div>${cc(title, title.length > 10 ? 'ttl long' : 'ttl', 'h1')}${sub ? `<p class="bsub">${sub}</p>` : ''}${extra || ''}</section>`;
  const rec = r => `<ol class="scores"><li class="sc"><span class="us"><i>${r[0] === 1 ? 'Win' : 'Wins'}</i><b>${r[0]}</b></span><span class="th"><b>${r[1]}</b><i>Losses</i></span></li></ol>`;
  const score = g => `<li class="sc"><span class="us"><i>Warriors</i><b>${g[0]}</b></span><span class="th"><b>${g[1]}</b><i>${esc(g[2])}${g[3] ? `<small>${g[3]}</small>` : ''}</i></span></li>`;
  const events = () => D.wins.map(w => `<div class="ev"><h3>${w.event}</h3><p>${w.when}${w.note ? '. ' + w.note : ''}</p>${w.rec ? rec(w.rec) : `<ol class="scores">${w.games.map(score).join('')}</ol>`}</div>`).join('');
  const across = (l, m, r) => `<li><span>${l}</span>${m ? `<em>${m}</em>` : ''}<span>${r}</span></li>`;
  const an = k => (/^(8|11|18)/.test(k) ? 'an ' : 'a ') + k;
  const ageTile = a => `<a class="at split" href="${a.page || 'teams.html#' + a.k}" aria-label="${a.big || a.k}">${cc(a.cc || a.k)}</a>`;
  const doors = () => ['east-bay', 'central-valley'].map((k, i) => { const s = D.sides[k]; return `<a class="door ${i ? 'dr' : 'dl'}" href="tryouts.html?side=${k}"><b>${s.name}</b><span>${s.towns.slice(0, 3).map(t => `<i>${t}</i>`).join(' ')}${s.towns.length > 3 ? '<i>and more</i>' : ''}</span><u>Try out here</u></a>`; }).join('');
  const sent = what => `<div class="done" hidden tabindex="-1">${helmet()}<h2>Got it.</h2><p>${what}</p><p class="note">Sample site. Nothing was sent.</p></div>`;
  const field = (n, l, type, req, extra) => `<label class="f"><span>${l}</span>${type === 'area' ? `<textarea name="${n}" rows="3" ${extra || ''}></textarea>` : `<input name="${n}" type="${type || 'text'}" ${req ? 'required' : ''} ${extra || ''}>`}</label>`;
  const select = (n, l, opts, val, req) => `<label class="f"><span>${l}</span><select name="${n}"${req ? ' required' : ''}>${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(t)}</option>`; }).join('')}</select></label>`;
  const chips = (id, list, on) => `<div class="chips" id="${id}" role="group">${list.map(([k, t]) => `<button data-v="${k}" aria-pressed="${k === on}">${t}</button>`).join('')}</div>`;
  const tail = s => s.replace(/(\S+)$/, '<span class="nw">$1</span>');
  const ageOpts = [['6U', '6U, ages 3½ to 6'], '8U', '10U', '11U', '12U', '13U', '14U', '16U', '18U', ['College', 'College or senior']];
  const age0 = q.get('age');

  /* the two jerseys, split at the seam: drag, tap the helmet, or use the two buttons */
  const mixer = () => `<div class="mix" id="mix" style="--x:50">
        <div class="blk">${img('seam-black', '18U Gold in black jerseys at sunset, Las Vegas, November 2026', 'draggable="false"')}</div>
        <div class="red">${img('seam-red', '18U Gold in red jerseys at night, Las Vegas, November 2026', 'draggable="false"')}</div>
        <span class="line"></span><button class="knob" role="slider" aria-label="Red or black jerseys" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Both jerseys"><i></i>${helmet()}<i></i></button>
        <button class="jb jr" data-x="100" aria-pressed="false">Red</button><button class="jb jk" data-x="0" aria-pressed="false">Black</button>
      </div>`;
  const mixCap = '18U Gold, Las Vegas, November 2026';

  const P = {};

  /* ---------- home ---------- */
  P.home = () => {
    const pick = [5, 32, 19, 21, 35, 33], went = ['Owen Seidel', 'Gerald Nervis', 'Jakob Bouhuys', 'Cameron Weatherford', 'Jimmy Garcia', 'Ricardo Najera'];
    return `<section class="hero split">
      <img class="biglogo" src="img/logo.webp" alt="Nor Cal Warriors" width="1100" height="659">
      ${mixer()}
      <p class="mcap">${mixCap}</p>
      <h1>Baseball from age 3½ through college, on both sides of the Altamont.</h1>
      ${doors()}
    </section>
    <section class="sec ages"><h2>Pick the age group</h2><div class="atg">${D.ages.map(ageTile).join('')}</div></section>
    <section class="feat"><div class="ph full">${img('rings-2026', '18U Gold holding out their championship rings, October 2026')}</div><div class="wrap two"><div class="tx"><h2>18U Gold won three tournaments in a row last summer, then picked up rings in October.</h2>
      <p>They went 13-1 on the summer, won the Halloween Classic in Ripon, and won two games in Las Vegas in November.</p>
      ${btn('18u.html', 'Meet the 18U team')}</div>
      <ol class="scores">${[D.wins[1].games[0], D.wins[0].games[1], D.wins[0].games[0]].map(score).join('')}</ol></div></section>
    <section class="wall"><div class="wallnum split">${cc('27', 'n')}</div><div class="wrap"><h2>titles on the wall, and a team photo for every one.</h2>
      <div class="six">${pick.map(i => { const t = D.titles.find(x => x[0] === i); return zoom(pad(i), `${t[1]}, ${t[2]} champions, ${t[4]}`); }).join('')}</div>
      <p class="mid">July 2021 to August 2023, 12U to 16U. The 18U All Stars won the Northern California title three years running, 2017 to 2019.</p>
      ${zoom('state-2017', '18U, 2017 Northern California state champions', img('state-2017', 'The 18U team with the 2017 state champions banner'))}
      <p class="ctr">${btn('trophies.html', 'Walk through the Trophy Room')}</p></div></section>
    <section class="coll"><div class="ph full">${img('foul-line', 'The collegiate team along the third base line in a pro ballpark in Fresno, June 2025')}</div>
      <div class="wrap two"><div class="tx"><h2>College players spend the summer with us.</h2>
      <p>D1 to JC, and high school seniors too. A summer schedule around Northern California, road trips to Reno and Fresno, a league all star game and playoffs.</p>
      <p>These ten made the 2026 league all star team. Tyson Brown won the Home Run Derby with 18 and was named All Star MVP.</p>
      ${btn('collegiate.html', 'The collegiate team')}</div>
      <ol class="names">${D.allstars.map(n => `<li>${n}</li>`).join('')}</ol></div></section>
    <section class="split across"><div class="stitch"></div><h2 class="ah"><span>Played here</span><span>Went there</span></h2>
      <ul class="ac">${went.map(n => D.alumni.find(a => a[1] === n)).map(a => across(a[1], '', a[2])).join('')}</ul>
      <p class="ctr">${btn('alumni.html', 'See everybody', 'wt')}</p></section>
    <section class="sec"><div class="wrap two boss"><div class="sq">${img('staff/jonathan-rodriguez', 'Jonathan Rodriguez')}</div><div class="tx"><h2>Jonathan Rodriguez started this club in 2014 and still coaches in it.</h2>
      <p>It was the Nor Cal Angels back then. Today he runs the Warriors and is head coach at 14U, 16U, 18U and college. The club is veteran owned and operated.</p>${btn('coaches.html', 'Meet the coaches')}</div></div></section>
    <section class="call split"><div class="stitch"></div>${cc('Try out', 'ttl', 'h2')}<p class="bsub">Fill out one form. The club sends you the date, time and place.</p><p class="ctr">${btn('tryouts.html', 'Start here', 'wt')}</p></section>`;
  };

  /* ---------- teams ---------- */
  P.teams = () => {
    const cnt = {}; D.titles.forEach(t => { cnt[t[1]] = (cnt[t[1]] || 0) + 1; });
    return band('Teams', 'From 3½ years old to college. Tap an age.') + `<section class="ladder">${D.ages.map(a => {
      const mid = cc(a.cc || a.k, 'lg'), l = a.div, r = a.open ? 'Open' : 'Ask the club';
      if (a.page) return `<a class="rung split go" id="${a.k}" href="${a.page}"><span class="l">${l}</span>${mid}<span class="r">${tail('Team page')}</span></a>`;
      const t = D.titles.find(x => x[1] === a.k), little = a.k === '6U', cap = t && `${t[1]}, ${t[2]} champions, ${t[4]}`;
      return `<div class="rg" id="${a.k}"><button class="rung split" aria-expanded="false"><span class="l">${l}</span>${mid}<span class="r">${tail(r)}</span></button>
      <div class="panel" hidden><div class="wrap pin">${a.coach ? `<div class="pc">${img('staff/' + a.img, a.coach)}<p><b>${a.coach}</b>${a.role}${a.also ? `<br>${a.also}` : ''}</p></div>` : ''}
      <div class="pt"><p>${a.line}</p>${cnt[a.k] ? `<p>${cnt[a.k]} of the 27 titles in our Trophy Room were won at ${a.k}. <a href="trophies.html?age=${a.k}">See them</a></p>` : ''}
      <p>${btn(little ? 'register.html?type=little' : 'tryouts.html?age=' + a.k, little ? 'Register a little one' : 'Ask about ' + an(a.k) + ' spot')}</p></div>
      ${t ? `<div class="pp">${zoom(pad(t[0]), cap)}<small>${cap}</small></div>` : ''}</div></div></div>`;
    }).join('')}</section>
    <section class="sec"><div class="wrap nar"><h2>Already have a team?</h2><p>The club takes whole teams that want to join. Practices are set near where most of the players live, two or three a week, with about two tournaments a month.</p>${btn('contact.html?about=team', 'Bring your team')}</div></section>`;
  };

  /* ---------- 18U ---------- */
  const rosterCards = list => list.map(p => `<a class="pl" href="player.html?n=${p[0]}"><span class="split pn">${cc(p[0])}</span><b>${p[1]}</b><span>${[p[3], p[4]].filter(Boolean).join(' / ')}<br>Class of ${p[2]}</span>${p[6] ? `<em>${p[6]}</em>` : ''}</a>`).join('');
  const listed = 'Nor Cal Warriors 18U players listed on Five Tool, December 2026. Ask Coach Rodriguez for the current roster.';
  P['18u'] = () => band('18U', 'Coached by Jonathan Rodriguez, with Maurice Smith and Paul Velez') + `
    <section class="split mixed">${mixer()}<p class="mcap">${mixCap}</p></section>
    <section class="sec"><div class="wrap"><h2>2026 so far</h2><p>Three tournament titles in a row, 13-1 on the summer, and another title in October.</p>
    <div class="evs">${events()}</div></div></section>
    <section class="sec bone"><div class="wrap"><h2>Roster</h2><p>${listed}</p><div class="pls">${rosterCards(D.roster)}</div>
    <p class="ctr">${btn('players.html', 'For college coaches')}</p></div></section>
    <div class="ph full">${zoom('state-2026', '18U Gold, USSSA NCTB Summer State champions, July 2026')}</div>
    <section class="call split"><div class="stitch"></div>${cc('Play 18U', 'ttl', 'h2')}<p class="bsub">Tell us your position and your class.</p><p class="ctr">${btn('tryouts.html?age=18U', 'Try out for 18U', 'wt')}</p></section>`;

  /* ---------- collegiate ---------- */
  const says = (m, mi, d) => { const g = m.g[d]; return `<p class="say ${g[0]}" data-say="${mi}" aria-live="polite"><b>${m.m} ${d}</b><span>${g[0] === 'h' ? 'Home against' : 'Away at'} ${D.opp[g[1]]}${g[2] ? ', ' + g[2] : ''}${g[3] ? ', doubleheader' : ''}</span></p>`; };
  const calendar = () => `<div class="cals">${D.cal.map((m, mi) => `<div class="cal"><h3>${m.m} 2025</h3>${says(m, mi, Object.keys(m.g)[0])}<div class="wk">${'SMTWTFS'.split('').map(d => `<i>${d}</i>`).join('')}</div><div class="dy">${'<span class="no"></span>'.repeat(m.start)}${Array.from({ length: m.days }, (_, i) => { const g = m.g[i + 1]; return g ? `<button class="${g[0]}" data-m="${mi}" data-d="${i + 1}" aria-label="${m.m} ${i + 1}, ${g[0] === 'h' ? 'home' : 'away'}, ${D.opp[g[1]]}"><b>${i + 1}</b><small>${g[1]}</small></button>` : `<span><b>${i + 1}</b></span>`; }).join('')}</div></div>`).join('')}</div>`;
  P.collegiate = () => band('Collegiate', 'Summer baseball for college players') + `
    <div class="ph full">${img('lineup-red', 'The collegiate team lined up in red in Fresno, June 2025', 'loading="eager"')}</div><p class="cap">Fresno, June 2025</p>
    <section class="sec"><div class="wrap two"><div class="tx"><h2>Summer 2025</h2><ul class="tick"><li>Players from D1, D2, D3, JC and NAIA programs</li><li>High school seniors welcome</li><li>40 game season, June to August</li><li>Road trips to Reno and Fresno</li><li>League all star game and playoffs, plus a July 4th tournament</li></ul>${btn('#join', 'Ask about 2027')}</div>
      <div class="fee split"><div><b>$600</b><span>Position players</span></div><div><b>$500</b><span>Pitchers only</span></div><p>Summer 2025 fees. Ask for 2027.</p></div></div></section>
    <section class="sec bone"><div class="wrap two"><div class="tx"><h2>Ten all stars in 2026</h2><p>The Warriors play in the Pacific Coast Collegiate Baseball League. These ten made the Coast all star team, and Tyson Brown left with the Home Run Derby title and the All Star MVP. In 2024 the team won the NTPBL championship.</p>${btn('news.html#tyson', 'Read about Tyson Brown')}</div>
      <ol class="names">${D.allstars.map(n => `<li>${n}</li>`).join('')}</ol></div></section>
    <section class="sec" id="summer"><div class="wrap"><h2>Red is home. Black is away.</h2><p>The Lathrop team's summer in 2025. Tap a game.</p>${calendar()}
    <div class="fields split"><div><b>Lathrop</b><span>Islander Field<br>1051 River Islands Pkwy</span></div><div><b>South Bay</b><span>Branham High School<br>1570 Branham Ln, San Jose</span></div></div><p class="note">Home fields in 2025, when the club ran two collegiate teams. SB on the calendar is the South Bay team.</p></div></section>
    <section class="split across"><div class="stitch"></div><h2 class="ah"><span>Our roster</span><span>Their college</span></h2><div class="yrs" role="group" aria-label="Season">${[2024, 2023, 2022, 2021].map(y => `<button data-y="${y}" aria-pressed="${y === 2023}">${y}</button>`).join('')}</div><ul class="ac" id="cr"></ul></section>
    <section class="sec" id="join"><div class="wrap nar"><h2>Play with us in 2027</h2><form data-form><div class="g2">${field('n', 'Your name', 'text', 1)}${field('c', 'College or high school', 'text', 1)}${select('p', 'You are a', ['Position player', 'Pitcher only', 'Both'])}${field('pos', 'Positions')}${field('e', 'Email', 'email', 1)}${field('t', 'Phone', 'tel')}</div><button class="btn">Send it to Coach Rodriguez</button><p class="note">Sample form</p></form>${sent('The club contacts college players within 5 to 7 days.')}</div></section>`;

  /* ---------- results and schedule ---------- */
  P.schedule = () => band('Results', '18U wins in 2026, newest first') + `
    <section class="sec"><div class="wrap"><h2>13-1 last summer, 4-0 at Halloween</h2><div class="evs">${events()}</div></div></section>
    <section class="two-doors split"><div class="stitch"></div><a href="trophies.html"><b>Titles</b><span>${D.titles.length} team photos in the Trophy Room</span></a><a href="collegiate.html#summer"><b>Summer</b><span>The collegiate calendar, June and July 2025</span></a></section>`;

  /* ---------- trophies ---------- */
  P.trophies = () => band('Trophy Room', '', `<div class="tabs"><button data-k="titles" aria-pressed="true">${D.titles.length} titles</button><button data-k="finals" aria-pressed="false">Finals</button></div>`) + `
    <section class="sec wallpg"><div class="wrap">${chips('ta', ['All', '12U', '13U', '14U', '16U'].map(a => [a, a]), ['12U', '13U', '14U', '16U'].includes(age0) ? age0 : 'All')}<div class="tg" id="tg"></div></div></section>
    <section class="sec bone"><div class="wrap"><h2>State champions in 2017, 2018 and 2019</h2><p>The 18U All Stars won the Senior Babe Ruth Northern California title three years running, and played in the Pacific Southwest Regional each time.</p><div class="tri">${zoom('state-2017', '18U, 2017 Northern California state champions')}${zoom('state-2019', '18U state champions, from the 2017 to 2019 run')}</div>
    <div class="yl">${D.early.map(e => `<div><b>${e[0]}</b><ul>${e[1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div></div></section>
    <section class="sec"><div class="wrap two"><div>${zoom('rings-2026', '18U Gold, Halloween Classic champions, October 2026')}</div><div class="tx"><h2>And the newest ones</h2><p>2026: USSSA NCTB Summer State champions in July and Halloween Classic champions in October, both 18U Gold.</p><p>2024: the collegiate team won the NTPBL.</p>${btn('18u.html', '18U Gold')}</div></div></section>`;

  /* ---------- players board and player ---------- */
  P.players = () => band('Players', 'For college coaches: the 18U roster on one page') + `<section class="sec"><div class="wrap">${chips('pf', [['', 'All'], ['P', 'Pitchers'], ['C', 'Catchers'], ['I', 'Infield'], ['O', 'Outfield'], ['U', 'Utility']], '')}${chips('cf', [['', 'Any class'], ['2027', '2027'], ['2028', '2028'], ['2029', '2029']], '')}<div class="pls" id="pls"></div><p class="none" hidden>Nobody matches both. Try another class.</p>
    <p class="note">${listed}</p></div></section>
    <section class="sec bone"><div class="wrap two"><div class="tx"><h2>Want to see one of them?</h2><p>Tell Coach Rodriguez who you are watching and ask where the team plays next.</p>${btn('contact.html?about=recruit', 'Contact the coach')}</div><div class="tx"><h2>Sample player page</h2><p>Measurables and the next three games. The player and the numbers are made up.</p>${btn('player.html?n=sample', 'Open the sample player', 'ol')}</div></div></section>`;
  P.player = () => {
    const smp = q.get('n') === 'sample', p = smp ? ['27', 'Sample Player', 2028, 'SS', 'RHP', 'R/R', ''] : D.roster.find(x => x[0] === q.get('n')) || D.roster[1];
    const i = D.roster.indexOf(p), len = D.roster.length, nx = D.roster[(i + 1) % len], pv = D.roster[(i - 1 + len) % len];
    document.title = p[1] + ' | Nor Cal Warriors Baseball Club';
    const N = { '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', C: 'Catcher', CF: 'Center field', OF: 'Outfield', RHP: 'Pitcher, right', LHP: 'Pitcher, left', UTIL: 'Utility', DH: 'Designated hitter' }, H = { R: 'Right', L: 'Left', S: 'Switch' };
    const [b, t] = p[5].split('/'), first = p[1].split(' ')[0], rest = p[1].split(' ').slice(1).join(' ');
    return `<section class="pcard split"><div class="stitch"></div>${cc(p[0], 'huge')}<h1><span>${first}</span> <span>${rest}</span></h1>${smp ? '<p class="bsub">Sample page. Not a real player.</p>' : ''}</section>
    <section class="split across tight"><ul class="ac big">${across('Class of', '', p[2])}${across('Plays', '', N[p[3]])}${p[4] ? across('Also plays', '', N[p[4]]) : ''}${across('Bats', '', H[b])}${across('Throws', '', H[t])}${p[6] ? across('Committed to', '', p[6]) : ''}</ul></section>
    ${smp ? `<section class="sec"><div class="wrap two"><div class="tx"><h2>Measurables</h2><p class="note">Sample numbers</p><dl class="ms"><div><dt>60 yard</dt><dd>7.0</dd></div><div><dt>Exit velo</dt><dd>88</dd></div><div><dt>Infield velo</dt><dd>81</dd></div><div><dt>Mound velo</dt><dd>82</dd></div></dl></div><div class="tx"><h2>Next three games</h2><p class="note">Sample schedule</p><ul class="tick"><li>Saturday, Ripon, 9:00</li><li>Saturday, Ripon, 2:00</li><li>Sunday, bracket play</li></ul></div></div></section>` : ''}
    <section class="sec${smp ? ' bone' : ''}"><div class="wrap nar"><h2>College coaches</h2><p>Go through Coach Rodriguez. Ask him where the team plays next.</p><p class="row">${btn('contact.html?about=recruit', smp ? 'Contact the coach' : 'Ask about ' + first)}${btn('18u.html', 'The 18U team', 'ol')}</p></div></section>
    ${smp ? '' : `<nav class="pn2 split" aria-label="More players"><a href="player.html?n=${pv[0]}"><small>No. ${pv[0]}</small>${pv[1]}</a><a href="player.html?n=${nx[0]}"><small>No. ${nx[0]}</small>${nx[1]}</a></nav>`}`;
  };

  /* ---------- alumni ---------- */
  P.alumni = () => {
    const ys = [...new Set(D.alumni.map(a => a[0]))];
    return band('Alumni', 'Who played here, and where they went') + `<section class="split across">${ys.map(y => `<h2 class="yr">${cc(y)}</h2><ul class="ac">${D.alumni.filter(a => a[0] === y).map(a => across(a[1], '', a[2])).join('')}</ul>`).join('')}<p class="note lt">Classes of 2016 to 2019 from the club's alumni page. 2025 and 2026 are commitments listed on Five Tool.</p></section>
    <section class="sec"><div class="wrap"><h2>Two of them came back to teach</h2><div class="duo st">${D.staff.slice(0, 2).map(s => `<div class="cd"><div class="sq">${img('staff/' + s[1], s[0])}</div><h3>${s[0]}</h3><p>${s[3]}</p></div>`).join('')}</div></div></section>
    <section class="sec bone"><div class="wrap nar"><h2>Did you play for the Angels or the Warriors?</h2><p>Tell us where you ended up and we will add you.</p><form data-form><div class="g2">${field('n', 'Your name', 'text', 1)}${field('y', 'High school class', 'text', 1, 'inputmode="numeric" maxlength="4"')}${field('c', 'College, service or team')}${field('e', 'Email', 'email', 1)}</div><button class="btn">Add me</button><p class="note">Sample form</p></form>${sent('Thanks. Somebody from the club will check with you before it goes up.')}</div></section>`;
  };

  /* ---------- tryouts ---------- */
  P.tryouts = () => band('Try out', `<span id="ask">${D.sides[q.get('side')] ? D.sides[q.get('side')].name + '. Tap your town.' : 'Which side of the Altamont do you live on? Tap your town.'}</span>`) + `
    <section class="towns split"><div class="stitch"></div>${Object.entries(D.sides).map(([k, s]) => `<div data-side="${k}"><h2>${s.name}</h2>${s.towns.map(t => `<button data-town="${t}" aria-pressed="false">${t}</button>`).join('')}<button data-town="another town" aria-pressed="false">Another town</button>${k === 'east-bay' ? `<a class="nots" href="${smsTo}">${helmet()}<span>Not sure?<br>Text<br><b>${D.text}</b></span></a>` : ''}</div>`).join('')}</section>
    <section class="sec"><div class="wrap nar"><p class="picked" id="picked" aria-live="polite"></p><form data-form id="tf"><input type="hidden" name="side"><div class="g2">${select('age', 'Age group', [['', 'Choose an age']].concat(ageOpts), age0 || '', 1)}${field('first', "Player's first name", 'text', 1)}${field('pos', 'Positions')}${field('par', 'Parent or guardian', 'text', 1)}${field('tel', 'Phone', 'tel', 1)}${field('em', 'Email', 'email', 1)}</div>${field('note', 'Anything we should know', 'area')}<button class="btn">Ask for an evaluation</button><p class="note">Sample form</p></form>${sent('The club will send you the date, time and place of the evaluation.')}</div></section>
    <section class="sec bone"><div class="wrap"><h2>What happens next</h2><ol class="step"><li><b>Send the form</b>The club replies with your evaluation date, time and field.</li><li><b>Come and play</b>In past years evaluations were in January, with 8U to 14U starting in February and 16U and 18U in May. The club will send you this year's date.</li><li><b>Join a team</b>Practice two or three times a week near where most of the team lives, and about two tournaments a month.</li></ol><p>${btn('register.html', 'New player packet', 'ol')}</p></div></section>`;

  /* ---------- register ---------- */
  P.register = () => {
    const T = [['little', '3½ to 6', 'Development Division'], ['player', '6 to 18', 'Travel teams'], ['college', 'College', 'Summer team'], ['coach', 'Coach', 'Join the staff']], v = q.get('type') || 'player';
    return band('Register', 'One packet: the form, the waiver and the picture release.') + `<section class="pick4">${T.map(t => `<button class="split" data-type="${t[0]}" aria-pressed="${t[0] === v}">${cc(t[1])}<small>${t[2]}</small></button>`).join('')}</section>
    <section class="sec"><div class="wrap nar"><form data-form id="rf"><h2 id="rt"></h2><div id="rq" class="g2"></div><h3>Waiver</h3><p>Baseball has a risk of injury. I accept that risk for my player or myself, and I will tell the club about any medical issue before the first practice.</p><p class="note">Sample wording</p><label class="ck"><input type="checkbox" required><span>I have read the club's waiver and I agree to it.</span></label><h3>Picture release</h3><label class="ck"><input type="radio" name="pic" value="y" required><span>The club may use team photos that show us.</span></label><label class="ck"><input type="radio" name="pic" value="n" required><span>Please keep us out of photos.</span></label>${field('sig', 'Type your name to sign', 'text', 1)}<button class="btn">Send the packet</button><p class="note">Sample form. No payment is taken here.</p></form>${sent('The club has your packet and will follow up by email.')}</div></section>`;
  };

  /* ---------- coaches ---------- */
  P.coaches = () => `<section class="band split head"><div class="stitch"></div>${cc('Coaches', 'ttl', 'h1')}<div class="hdsq">${img('staff/jonathan-rodriguez', 'Jonathan Rodriguez', 'loading="eager"')}</div><h2 class="nm2"><span>Jonathan</span><span>Rodriguez</span></h2><p class="nm3"><span>Founder</span><span>Owner</span></p></section>
    <section class="sec"><div class="wrap nar"><div class="tx"><p>Jonathan started the club in 2014 as the Nor Cal Angels. He is head coach of the 14U, 16U, 18U and collegiate teams. The club is veteran owned and operated.</p><p class="row">${btn(smsTo, 'Text ' + D.text)}${btn('mailto:' + D.email, 'Email', 'ol')}</p></div></div></section>
    <section class="sec bone"><div class="wrap"><div class="crew">${D.staff.map(s => `<div class="cd"><div class="sq">${img('staff/' + s[1], s[0])}</div><h3>${s[0]}</h3><p class="rl">${s[2]}</p>${s[3] ? `<p>${s[3]}</p>` : ''}</div>`).join('')}</div><p>Also on staff: Maurice Smith, 18U assistant coach.</p></div></section>
    <section class="sec" id="lessons"><div class="wrap nar"><h2>Work with an instructor</h2><p>Pick what you want to work on to see who teaches it.</p>${chips('sk', ['Hitting', 'Infield', 'Outfield', 'Catching', 'Pitching'].map(s => [s, s]), 'Hitting')}<div class="ins" id="ins"></div></div></section>
    <section class="sec bone"><div class="wrap nar"><h2>What the club asks of players</h2><p>Keep a positive attitude, take care of school, and put the team first. The goal is to get players ready for high school baseball, then help the older ones find a college.</p></div></section>
    <section class="call split"><div class="stitch"></div>${cc('Coach here', 'ttl', 'h2')}<p class="bsub">The club is always looking for dedicated, experienced coaches.</p><p class="ctr">${btn('register.html?type=coach', 'Coach application', 'wt')}</p></section>`;

  /* ---------- news, photos, contact ---------- */
  P.news = () => band('News', '', `<ol class="scores">${D.wins[0].games.map(score).join('')}</ol><p class="bsub">Las Vegas, November 2026</p>`) + `<section class="sec"><div class="wrap nws">${D.news.map((n, i) => {
    const top = n.img ? zoom(n.img, n.a, img(n.img, n.a, i ? '' : 'loading="eager"'))
      : n.big ? `<div class="split bignum">${cc(n.big[0])}<p><span>${n.big[1]}</span><span>${n.big[2]}</span></p></div>`
      : n.names ? `<ol class="names split">${D.allstars.map(x => `<li>${x}</li>`).join('')}</ol>` : rec(n.rec);
    return `<article id="${n.id}">${top}<p class="dt">${n.d}</p><h2>${n.h}</h2>${n.p.map(x => `<p>${x}</p>`).join('')}</article>`; }).join('')}</div></section>`;
  P.photos = () => band('Photos', 'Red jerseys on the left, black on the right. Tap one.') + `<section class="split gal"><div class="stitch"></div>${['red', 'black'].map(k => `<div>${D.photos[k].map((x, i) => zoom(x[0], x[1], img(x[0], x[1], i < 3 ? 'loading="eager"' : ''))).join('')}</div>`).join('')}</section><section class="sec"><p class="ctr">${btn('trophies.html', 'More in the Trophy Room')}</p></section>`;
  P.contact = () => `<section class="ctc split"><h1 class="vh">Contact</h1><a href="${smsTo}"><b>Text</b><span>${D.text}</span></a><a href="mailto:${D.email}"><b>Email</b><span>info@<wbr>norcalwarriors<wbr>.com</span></a></section>
    <section class="sec"><div class="wrap nar"><h2>Or leave a note</h2><form data-form>${select('ab', 'What is it about', [['tryout', 'A spot on a team'], ['team', 'Bringing a whole team'], ['recruit', 'Recruiting one of our players'], ['lesson', 'Working with an instructor'], ['other', 'Something else']], q.get('about') || 'tryout')}<div class="g2">${field('n', 'Your name', 'text', 1)}${field('e', 'Email or phone', 'text', 1)}</div>${field('m', 'Message', 'area')}<button class="btn">Send</button><p class="note">Sample form</p></form>${sent('Somebody from the club will get back to you.')}</div></section>
    <section class="sec bone"><div class="wrap nar"><h2>Where we are</h2><p>Nor Cal Warriors Athletics, LLC. East Bay and Central Valley, California.</p><p class="soc">${D.social.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</p></div></section>`;

  /* ---------- render ---------- */
  document.body.insertAdjacentHTML('afterbegin', header + '<main id="top"></main>' + footer);
  $('main').innerHTML = (P[page] || P.home)();
  document.body.classList.add('p-' + page);

  /* menu */
  const mn = $('#mn'), mb = $('.hd .menu');
  const tog = o => { mn.hidden = !o; mb.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('lock', o); (o ? $('.x', mn) : mb).focus(); };
  mb.onclick = () => tog(true); $('.x', mn).onclick = () => tog(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!mn.hidden) tog(false); closeLb(); } });

  /* the seam: drag anywhere on the picture, tap the helmet, tap a side, or use the buttons */
  const mix = $('#mix');
  if (mix) {
    const kn = $('.knob', mix), jb = $$('.jb', mix); let x = 50, from = null, x0 = 50, moved = false, onKn = false;
    const put = v => {
      x = Math.max(0, Math.min(100, v)); mix.style.setProperty('--x', x); kn.setAttribute('aria-valuenow', Math.round(x));
      kn.setAttribute('aria-valuetext', x > 99 ? 'Red jerseys' : x < 1 ? 'Black jerseys' : 'Both jerseys'); jb.forEach(b => b.setAttribute('aria-pressed', Math.abs(x - b.dataset.x) < 1));
    };
    const glide = v => { mix.classList.add('gl'); put(v); setTimeout(() => mix.classList.remove('gl'), 380); };
    const next = () => glide(x > 99 ? 0 : x < 1 ? 50 : 100);
    mix.addEventListener('pointerdown', e => { from = e.clientX; x0 = x; moved = false; onKn = !!e.target.closest('.knob'); });
    mix.addEventListener('pointermove', e => {
      if (from === null) return;
      if (!moved) { const d = e.clientX - from; if (Math.abs(d) < 6) return; moved = true; from += Math.sign(d) * 6; try { mix.setPointerCapture(e.pointerId); } catch (_) { } }
      put(x0 + (e.clientX - from) / mix.clientWidth * 100);
    });
    const end = () => { from = null; setTimeout(() => { moved = onKn = false; }, 60); };
    mix.addEventListener('pointerup', end); mix.addEventListener('pointercancel', end);
    addEventListener('pointerup', () => { from = null; });
    mix.addEventListener('click', e => {
      if (moved) return;
      const j = e.target.closest('.jb'); if (j) return glide(+j.dataset.x);
      if (onKn || e.target.closest('.knob') || x < 1 || x > 99) return next();
      const r = mix.getBoundingClientRect(); glide((e.clientX - r.left) / r.width * 100 < x ? 100 : 0);
    });
    kn.addEventListener('keydown', e => {
      const d = { ArrowLeft: -10, ArrowDown: -10, ArrowRight: 10, ArrowUp: 10 }[e.key];
      if (d) { e.preventDefault(); put(x + d); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); glide(e.key === 'End' ? 100 : 0); }
    });
  }

  /* teams: open in place */
  $$('.rg .rung').forEach(b => { b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true', y = b.getBoundingClientRect().top; $$('.rg').forEach(r => { $('.rung', r).setAttribute('aria-expanded', 'false'); $('.panel', r).hidden = true; }); b.setAttribute('aria-expanded', o); $('.panel', b.parentNode).hidden = !o; if (o && innerWidth < 900) b.parentNode.scrollIntoView({ block: 'start' }); else scrollBy(0, b.getBoundingClientRect().top - y); }; });
  const jump = () => { const r = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!r) return; if (r.matches('.rg') && $('.panel', r).hidden) $('.rung', r).click(); requestAnimationFrame(() => r.scrollIntoView()); };
  jump(); addEventListener('hashchange', jump);

  /* groups of buttons where one is pressed */
  const group = (sel, fn) => { const bs = $$(sel + ' button'); bs.forEach(b => { b.onclick = () => { bs.forEach(o => o.setAttribute('aria-pressed', o === b)); fn(b); }; }); return bs; };

  const cr = $('#cr');
  if (cr) { const draw = y => { cr.innerHTML = D.college[y].map(p => across(p[0], '', p[2])).join(''); }; group('.yrs', b => draw(b.dataset.y)); draw(2023); }

  const tg = $('#tg');
  if (tg) {
    let k = 'titles', a = $('#ta [aria-pressed=true]').dataset.v; const wide = [3, 26, 31, 34, 36, 37, 39, 40, 41, 44];
    const draw = () => { const l = D[k].filter(t => a === 'All' || t[1] === a); tg.innerHTML = l.map((t, i) => `<figure class="${wide.includes(t[0]) ? 'w' : ''}">${zoom(pad(t[0]), `${t[1]}, ${t[2]} ${k === 'titles' ? 'champions' : 'finalists'}, ${t[4]}`, i < 5 && img(pad(t[0]), `${t[1]}, ${t[2]}`, 'loading="eager"'))}<figcaption><b>${t[1]}</b><span>${t[2]}</span><i>${t[3]}, ${t[4]}</i>${t[5] ? `<i>MVP ${t[5]}</i>` : ''}</figcaption></figure>`).join(''); };
    const c12 = $('#ta [data-v="12U"]');
    group('.tabs', b => { k = b.dataset.k; c12.hidden = k === 'finals'; if (c12.hidden && a === '12U') $('#ta [data-v=All]').click(); else draw(); }); group('#ta', b => { a = b.dataset.v; draw(); }); draw();
  }

  const pls = $('#pls');
  if (pls) {
    let fp = '', fc = ''; const M = { P: ['RHP', 'LHP'], C: ['C'], I: ['1B', '2B', '3B', 'SS'], O: ['OF', 'CF'], U: ['UTIL', 'DH'] };
    const draw = () => { const l = D.roster.filter(p => (!fp || M[fp].includes(p[3]) || M[fp].includes(p[4])) && (!fc || String(p[2]) === fc)); pls.innerHTML = rosterCards(l); $('.none').hidden = !!l.length; };
    group('#pf', b => { fp = b.dataset.v; draw(); }); group('#cf', b => { fc = b.dataset.v; draw(); }); draw();
  }

  $$('.cal').forEach((c, mi) => {
    const bs = $$('button', c), m = D.cal[mi]; bs[0].classList.add('on');
    bs.forEach(b => { b.onclick = () => { bs.forEach(o => o.classList.toggle('on', o === b)); const t = document.createElement('template'); t.innerHTML = says(m, mi, b.dataset.d); const p = $('.say', c); p.className = t.content.firstChild.className; p.innerHTML = t.content.firstChild.innerHTML; }; });
  });

  const tw = $('.towns');
  if (tw) {
    const bs = $$('button', tw), pk = $('#picked'), hid = $('#tf [name=side]');
    const choose = (b, side, go) => { bs.forEach(o => o.setAttribute('aria-pressed', o === b)); hid.value = side; pk.innerHTML = `<b>${D.sides[side].name}</b>${b ? ', ' + b.dataset.town : ''}`; $$('[data-side]', tw).forEach(d => { d.classList.toggle('on', d.dataset.side === side); d.classList.toggle('dim', d.dataset.side !== side); }); $('#ask').textContent = D.sides[side].name + (b ? '. ' + b.dataset.town + '.' : '. Tap your town.'); if (go && $('#tf').hidden) { $('#tf').hidden = pk.hidden = false; $('.done').hidden = true; } if (go) pk.scrollIntoView({ block: 'start' }); };
    bs.forEach(b => { b.onclick = () => choose(b, b.parentNode.dataset.side, true); });
    if (D.sides[q.get('side')]) choose(null, q.get('side')); else pk.textContent = 'Pick a town above, or just fill this in.';
  }

  const rq = $('#rq');
  if (rq) {
    const G = {
      little: ['Development Division, ages 3½ to 6', [field('f', "Player's first name", 'text', 1), field('bd', 'Age today', 'number', 1, 'min="3" max="6" step="any"'), select('tm', 'Team, if you have a wish', ['Either one', 'Red', 'Black'])]],
      player: ['Players, ages 6 to 18', [field('f', "Player's first name", 'text', 1), select('age', 'Age group', [['', 'Choose an age']].concat(ageOpts.filter(o => !Array.isArray(o))), '', 1), select('sd', 'Where you live', ['East Bay', 'Central Valley']), field('ps', 'Positions')]],
      college: ['Collegiate players', [field('f', 'Your name', 'text', 1), field('co', 'College or high school', 'text', 1), select('pt', 'You are a', ['Position player', 'Pitcher only', 'Both'])]],
      coach: ['Coaches', [field('f', 'Your name', 'text', 1), select('ag', 'Age you want to coach', ['Any age'].concat(ageOpts.map(o => Array.isArray(o) ? o[0] : o))), field('xp', 'Where you have coached or played')]]
    };
    const draw = k => { $('#rt').textContent = G[k][0]; rq.innerHTML = G[k][1].join('') + (k === 'little' || k === 'player' ? field('pa', 'Parent or guardian', 'text', 1) : '') + field('em', 'Email', 'email', 1) + field('ph', 'Phone', 'tel', 1); };
    group('.pick4', b => { const f = $('#rf'); f.hidden = false; $('.done').hidden = true; draw(b.dataset.type); f.scrollIntoView({ block: 'start' }); });
    draw(G[q.get('type')] ? q.get('type') : 'player');
  }

  const ins = $('#ins');
  if (ins) { const draw = s => { ins.innerHTML = D.staff.filter(p => p[4] && p[4].toLowerCase().includes(s.toLowerCase())).map(p => `<div class="in1">${img('staff/' + p[1], p[0])}<p><b>${p[0]}</b>${p[4]}</p>${btn('contact.html?about=lesson', 'Ask', 'smb')}</div>`).join(''); }; group('#sk', b => draw(b.dataset.v)); draw('Hitting'); }

  /* forms: sample only, nothing leaves the page */
  $$('[data-form]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const d = $('.done', f.parentNode), pk = $('#picked'); f.hidden = true; if (pk) pk.hidden = true; d.hidden = false; d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' }); }));

  /* photo viewer */
  const lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
  lb.innerHTML = '<img alt=""><p></p><button class="lbx">Close</button><button class="lbn pv" aria-label="Previous photo"></button><button class="lbn nx" aria-label="Next photo"></button>'; document.body.append(lb);
  let set = [], ix = 0, last;
  const show = () => { const b = set[ix]; $('img', lb).src = b.dataset.zoom; $('img', lb).alt = b.dataset.cap; $('p', lb).textContent = b.dataset.cap; };
  function closeLb() { if (lb.hidden) return; lb.hidden = true; document.documentElement.classList.remove('lock'); if (last) last.focus({ preventScroll: true }); }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-zoom]');
    if (b) { set = $$('[data-zoom]', b.closest('section') || document); ix = set.indexOf(b); last = b; show(); lb.hidden = false; $$('.lbn', lb).forEach(n => { n.hidden = set.length < 2; }); document.documentElement.classList.add('lock'); $('.lbx', lb).focus(); }
    else if (e.target === lb || e.target.closest('.lbx')) closeLb();
    else if (e.target.closest('.lbn')) { ix = (ix + (e.target.closest('.nx') ? 1 : -1) + set.length) % set.length; show(); }
  });
})();

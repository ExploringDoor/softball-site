(function () {
  'use strict';
  const D = window.DM, C = D.club, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const page = document.body.dataset.page, q = new URLSearchParams(location.search);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const money = n => '$' + (n % 1 ? n.toFixed(2) : n.toLocaleString('en-US'));
  const uniq = a => [...new Set(a)];
  const COM = D.commits.split(';').map(r => { const a = r.split('|'); return { n: a[0], c: a[1], d: a[2], y: +a[3], p: a[4] }; });
  const PL = D.roster.map(r => ({ n: r[0], no: r[1], p: r[2], bt: r[3], y: r[4], at: r[5] ? r[5].split(' ') : [], h: r[6], id: slug(r[0]) }));
  const POS = { RHP: 'Right handed pitcher', LHP: 'Left handed pitcher', C: 'Catcher', '1B': 'First base', '2B': 'Second base', '3B': 'Third base', SS: 'Shortstop', OF: 'Outfield' };
  const SIDE = { R: 'Right', L: 'Left', S: 'Switch' };
  const paint = [['var(--cream)', 'var(--navy)'], ['var(--red)', 'var(--cream)'], ['var(--sky)', 'var(--navy)'], ['var(--navy)', 'var(--cream)'], ['var(--rail)', 'var(--navy)'], ['var(--royal)', 'var(--white)'], ['var(--white)', 'var(--red2)']];

  /* ---------- the painted signs ---------- */
  const S = {
    main: () => `<svg viewBox="0 0 750 292" role="img" aria-label="Dallas Mustangs Baseball Club">
      <path d="M34 16H716Q716 34 734 34V258Q716 258 716 276H34Q34 258 16 258V34Q34 34 34 16Z" fill="none" stroke="#1f2860" stroke-width="4"/>
      <g transform="rotate(-6 350 120)"><g class="t-script" font-size="164" text-anchor="middle">
        <text x="357" y="157" fill="#1f2860" stroke="#1f2860" stroke-width="6" stroke-linejoin="round">Dallas</text><text x="350" y="150" fill="#c8242c">Dallas</text></g>
        <path d="M666 118C716 124 718 166 672 178C560 202 380 190 232 208C376 172 540 176 640 162C676 156 684 132 666 118Z" fill="#c8242c" stroke="#1f2860" stroke-width="5" stroke-linejoin="round"/></g>
      <text class="t-wide" x="375" y="255" font-size="76" text-anchor="middle" textLength="600" lengthAdjust="spacingAndGlyphs" fill="#1f2860" stroke="#f8efd9" stroke-width="12" paint-order="stroke" stroke-linejoin="round">MUSTANGS</text>
    </svg>`,
    ws: () => `<svg viewBox="0 0 450 236" role="img" aria-label="Connie Mack World Series winners 1990, 1995 and 1996">
      <text class="t-hand" x="225" y="44" font-size="36" text-anchor="middle" fill="#f3c61d">Connie Mack</text>
      <text class="t-wide" x="225" y="88" font-size="42" text-anchor="middle" textLength="410" lengthAdjust="spacingAndGlyphs" fill="#fffdf6">WORLD SERIES</text>
      ${['1990', '1995', '1996'].map((y, i) => { const x = 20 + i * 140; return `<path d="M${x} 108H${x + 130}V184L${x + 65} 222L${x} 184Z" fill="#f8efd9"/><path d="M${x} 108H${x + 130}V118H${x}Z" fill="#1f2860"/><text class="t-slab" x="${x + 65}" y="173" font-size="42" text-anchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs" fill="#1f2860">${y}</text>`; }).join('')}
    </svg>`,
    big: () => `<svg viewBox="0 0 300 236" role="img" aria-label="45 Mustangs have made the big leagues">
      <text class="t-slab" x="156" y="142" font-size="150" text-anchor="middle" fill="#c8242c">45</text><text class="t-slab" x="148" y="134" font-size="150" text-anchor="middle" fill="#f8efd9">45</text>
      <text class="t-hand" x="150" y="182" font-size="37" text-anchor="middle" fill="#f3c61d">made the</text>
      <text class="t-wide" x="150" y="217" font-size="28" text-anchor="middle" textLength="262" lengthAdjust="spacingAndGlyphs" fill="#fffdf6">BIG LEAGUES</text></svg>`,
    tryout: () => `<svg viewBox="0 0 750 116" role="img" aria-label="Try out free at The Yard on Welch Road">
      <text class="t-wide" x="24" y="76" font-size="58" textLength="430" lengthAdjust="spacingAndGlyphs" fill="#c8242c">TRY OUT FREE</text>
      <text class="t-hand" x="474" y="52" font-size="37" fill="#1f2860">at The Yard</text><text class="t-hand" x="474" y="90" font-size="37" fill="#1f2860">on Welch Road</text>
      <path d="M676 46H704V28L738 58L704 88V70H676Z" fill="#c8242c"/></svg>`,
    coach: () => `<svg viewBox="0 0 560 116" role="img" aria-label="Coaches wanted, paid every season">
      <text class="t-wide" x="280" y="58" font-size="46" text-anchor="middle" textLength="510" lengthAdjust="spacingAndGlyphs" fill="#1f2860">COACHES WANTED</text>
      <text class="t-hand" x="280" y="98" font-size="36" text-anchor="middle" fill="#a81b23">paid every season</text></svg>`,
    ninety: () => `<svg viewBox="0 0 420 116" role="img" aria-label="More than 90 percent go on to play college ball">
      <text class="t-slab" x="16" y="86" font-size="76" textLength="150" lengthAdjust="spacingAndGlyphs" fill="#c8242c">90%</text>
      <text class="t-hand" x="184" y="54" font-size="36" fill="#1f2860">and more go on</text><text class="t-hand" x="184" y="92" font-size="36" fill="#1f2860">to college ball</text></svg>`
  };
  /* the big worn World Series pennant on the history wall */
  const flag = y => `<svg class="flag" viewBox="0 0 300 262" role="img" aria-label="Connie Mack World Series Champions ${y}, Farmington, New Mexico">
      <path d="M6 6H294V166L150 254L6 166Z" fill="#f8efd9" stroke="#1f2860" stroke-width="6" stroke-linejoin="round"/><path d="M6 6H294V40H6Z" fill="#1f2860"/>
      <text class="t-hand" x="150" y="32" font-size="25" text-anchor="middle" fill="#f3c61d">Connie Mack</text>
      <text class="t-wide" x="150" y="75" font-size="29" text-anchor="middle" textLength="256" lengthAdjust="spacingAndGlyphs" fill="#1f2860">WORLD SERIES</text>
      <text class="t-script" x="146" y="138" font-size="58" text-anchor="middle" textLength="250" lengthAdjust="spacingAndGlyphs" fill="#c8242c" transform="rotate(-4 150 130)">Champions</text>
      <text class="t-hand" x="150" y="181" font-size="24" text-anchor="middle" fill="#1f2860">Farmington,</text><text class="t-hand" x="150" y="206" font-size="24" text-anchor="middle" fill="#1f2860">New Mexico</text></svg>`;
  const pennant = (fill, txt) => `<svg viewBox="0 0 80 64" aria-hidden="true"><path d="M6 2V62" stroke="#1f2860" stroke-width="5"/><path d="M9 5L76 24L9 44Z" fill="${fill}" stroke="#1f2860" stroke-width="3" stroke-linejoin="round"/>${txt ? `<text class="t-slab" x="13" y="29.5" font-size="13.5" fill="#fffdf6">${txt}</text>` : ''}</svg>`;

  /* ---------- frame ---------- */
  const NAV = [['tryouts', 'Tryouts'], ['teams', 'Teams'], ['players', 'Players'], ['results', 'Results'], ['history', 'History'], ['alumni', 'Alumni'], ['coaches', 'Coaches'], ['training', 'Training'], ['contact', 'Contact']];
  const MORE = [['news', 'News'], ['photos', 'Photos'], ['gear', 'Gear'], ['register', 'Register'], ['coach', 'Coach for us']];
  const cur = { team: 'teams', player: 'players' }[page] || page;
  const navA = (n, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${n[0]}.html"${cur === n[0] ? ' aria-current="page"' : ''}>${n[1]}</a>`;
  const header = () => `<a class="skip" href="#main">Skip to the page</a><header class="top"><div class="wrap">
      <a class="brand" href="index.html"><img src="img/dm.svg" width="66" height="67" alt="Dallas Mustangs DM logo"><span>Dallas<br>Mustangs</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>
      <nav class="nav" id="nav" aria-label="Main"><div class="wrap cols">${NAV.map(n => navA(n)).join('')}${MORE.map(n => navA(n, 'm-only')).join('')}</div></nav></header>`;
  const footer = () => `<footer class="foot"><div class="wrap"><div class="row"><img src="img/dm.svg" width="44" height="45" alt=""><div>${C.yard.street}, ${C.yard.city}<br><a href="tel:${C.sam.tel}">${C.sam.phone}</a> &nbsp; <a href="mailto:${C.sam.email}">${C.sam.email}</a></div></div>
      <div><span class="fl">${MORE.map(n => navA(n)).join('')}<a href="${C.fb}" rel="noopener">Facebook</a></span>Sample site built for Dallas Mustangs Baseball Club by Main Line Web Design. Not the club's official site.</div></div></footer>
      <div class="lb" hidden role="dialog" aria-modal="true" aria-label="Photo"><div class="bar"><span class="ct"></span><button type="button" data-x>Close</button></div><div class="fr"><img alt=""></div><p></p><div class="bar pnr"><button type="button" data-step="-1">Previous</button><button type="button" data-z>Zoom in</button><button type="button" data-step="1">Next</button></div></div>`;
  /* art: 'crew' = the players from behind on every screen, 'desk' = players on wide screens only, 'one' = number 21, 'sam' = Sam, 'n45' = the painted 45 */
  const ARTS = {
    crew: '<img class="crew" src="img/kids-right.webp" width="739" height="597" alt="">', one: '<img class="crew" src="img/kids-left.webp" width="340" height="621" alt="">',
    sam: '<img class="boss" src="img/sam.webp" width="800" height="800" alt="Sam Carpenter">'
  };
  ARTS.desk = ARTS.crew; ARTS.n45 = `<span class="n45">${S.big()}</span>`;
  const sign = (color, script, wide, text, art) => `<div class="wall"><div class="flags"></div><div class="rail"></div></div><section class="page-sign ${color} a-${art || 'desk'}">${ARTS[art || 'desk']}<div class="wrap"><h1><span class="lt">${script ? `<i>${script}</i> ` : ''}${wide}</span></h1>${text ? `<p>${text}</p>` : ''}</div></section><div class="warn"></div>`;
  const pic = id => D.photos.find(x => x[0] === id);
  const thumb = (id, eager) => { const p = pic(id); return `<button type="button" data-lb="${id}" aria-label="Open photo: ${esc(p[3])}"><img src="img/p/s/${id}.webp" width="${p[1]}" height="${p[2]}" alt="${esc(p[4] || p[3])}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}></button>`; };
  const photo = (id, eager) => `<figure class="photo">${thumb(id, eager)}<figcaption>${pic(id)[3]}</figcaption></figure>`;
  const hung = (id, inner) => `<div class="hung">${thumb(id)}<div class="tin">${inner}</div></div>`;
  const callBtn = (who, cls) => `<a class="btn ${cls || ''}" href="tel:${C[who].tel}">Call ${C[who].name.split(' ')[0]} ${C[who].phone}</a>`;

  /* ---------- tryout board: every date comes from D.tryouts ---------- */
  const T = D.tryouts, today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
  const nextDay = T.dates.find(d => d >= today), lastDay = T.dates[T.dates.length - 1];
  const dayTxt = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
  const groupFor = a => T.groups.find(g => a >= g.from && a <= g.to);
  const clock = (h, m) => {
    const ma = m * 6, ha = (h % 12) * 30 + m / 2;
    const ticks = [...Array(12)].map((_, i) => `<path d="M60 12V${i % 3 ? 19 : 25}" stroke="#1a2150" stroke-width="${i % 3 ? 3 : 6}" transform="rotate(${i * 30} 60 60)"/>`).join('');
    return `<svg class="clock" viewBox="0 0 120 120" role="img" aria-label="Clock at ${h}:${String(m).padStart(2, '0')}"><circle cx="60" cy="60" r="56" fill="#fffdf6" stroke="#f3c61d" stroke-width="7"/>${ticks}<path d="M60 66V34" stroke="#1a2150" stroke-width="8" transform="rotate(${ha} 60 60)"/><path d="M60 68V19" stroke="#c8242c" stroke-width="5" transform="rotate(${ma} 60 60)"/><circle cx="60" cy="60" r="6" fill="#1a2150"/></svg>`;
  };
  const line = (dt, dd) => `<div class="line"><dt>${dt}</dt><dd>${dd}</dd></div>`;
  const slat = t => `<span class="slat">${t}</span>`;
  const tryRows = a => {
    const g = groupFor(a), call = `<a class="slat" href="tel:${C.sam.tel}">By appointment, <span class="nb">call Sam</span></a>`;
    if (!g) return line('Right now', call);
    return nextDay ? line('Next group session', slat(`${dayTxt(nextDay)}, ${g.t}`)) + line('Any other day', call)
      : line('Right now', call) + line('Last group session', `<span class="slat past">${dayTxt(lastDay)}, ${g.t}</span>`);
  };
  const board = (h2, go) => `<section class="board" id="age"><div class="rail"></div><div class="wrap"><div class="hd"><h2>${h2}</h2></div>
      <div class="plates" role="group" aria-label="Player age">${[8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(a => `<button class="plate" type="button" data-age="${a}" aria-pressed="false">${a}</button>`).join('')}<div class="ck"></div></div>
      <div class="out" aria-live="polite"></div>
      <div class="btn-row">${callBtn('sam')}${go ? '<a class="btn cream" href="tryouts.html#sign">Ask for a tryout</a>' : ''}</div></div></section>`;
  const callSign = () => `<a href="tel:${C.sam.tel}" aria-label="Call Sam"><svg class="clock" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#f3c61d" stroke="#fffdf6" stroke-width="7"/><text class="t-hand" x="60" y="56" font-size="38" text-anchor="middle" fill="#1a2150">Call</text><text class="t-hand" x="60" y="92" font-size="38" text-anchor="middle" fill="#a81b23">Sam</text></svg></a>`;
  function wireBoard() {
    const b = $('.board'); if (!b || !$('.plates', b)) return;
    const show = a => {
      $$('.plate', b).forEach(p => p.setAttribute('aria-pressed', String(+p.dataset.age === a)));
      const g = groupFor(a), ts = D.teams.filter(x => x.ages.includes(a));
      $('.ck', b).innerHTML = g ? clock(g.h, g.m) : callSign();
      $('.out', b).innerHTML = '<dl class="lines">' +
        line('Teams', ts.map(x => `<a class="slat" href="team.html?t=${x.id}">${x.age} ${x.name}</a>`).join('')) +
        tryRows(a) + line('Run by', slat('Sam Carpenter')) + line('Cost', slat('Free to try out')) + '</dl>';
      const f = $('#sign select[name=age]'); if (f) f.value = a;
    };
    b.addEventListener('click', e => { const p = e.target.closest('.plate'); if (p) show(+p.dataset.age); });
    const want = +q.get('age'); show(want >= 8 && want <= 18 ? want : 12);
  }

  /* ---------- forms ---------- */
  const ages = '<option value="">Pick an age</option>' + [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(a => `<option>${a}</option>`).join('');
  const you = '<div class="g2"><label>Parent or guardian name<input name="parent" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label></div><label>Email<input name="email" type="email" autocomplete="email" required></label>';
  const note = '<p class="sample">Sample form. Nothing you type here is sent or saved.</p>';
  const doneHTML = (t, b) => `<div class="done" role="status" tabindex="-1"><b>${t}</b><p>${b}</p><p class="sample" style="margin-top:10px">This is a sample site. Nothing was sent to the club. To reach Sam today, call <a href="tel:${C.sam.tel}">${C.sam.phone}</a>.</p></div>`;
  function wireForm(sel, make) {
    const f = $(sel); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault(); const r = make(Object.fromEntries(new FormData(f)), f); if (!r) return;
      f.insertAdjacentHTML('afterend', doneHTML(r[0], r[1])); const d = f.nextElementSibling; f.remove(); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center' });
    });
  }
  function wirePick(root, cb) {
    $$('.pick', root).forEach(p => p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (p.dataset.multi) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      else $$('button', p).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      if (cb) cb(p);
    }));
  }
  const picked = p => $$('button[aria-pressed=true]', p).map(b => b.textContent.trim());
  const pick = (name, opts, multi, on) => `<div class="pick" data-n="${name}"${multi ? ' data-multi="1"' : ''} role="group">${opts.map((o, i) => `<button type="button" aria-pressed="${on === i}">${o}</button>`).join('')}</div>`;
  const lab = (t, inner) => `<div class="lab">${t}${inner}</div>`;

  /* ---------- shared pieces ---------- */
  const scoreTable = () => `<div class="scores">${D.titleRun.map(g => `<div class="score"><div><span>${g[1]}</span><b>${g[0]}</b></div><div class="num w" aria-label="Mustangs ${g[2]}">${g[2]}</div><div class="num" aria-label="Opponent ${g[3]}">${g[3]}</div></div>`).join('')}</div>`;
  const names4 = () => D.mlb.map(m => `<div class="nm"><span class="n">${m[0]}</span><span class="d">${m[1]}, debut <span class="nb">${m[2]}</span><br>${m[3]}, class of ${m[4]}</span></div>`).join('');
  const firsts = () => D.draft.filter(d => d[1] === 1).sort((a, b) => a[3] - b[3]).map(d => `<div class="nm big"><span class="n">${d[0]}</span><span class="d">First round, ${d[2]}, ${d[3]}<br>${POS[d[4]]}</span></div>`).join('');
  const teamSign = (t, i, cls) => { const c = paint[i % paint.length]; return `<a class="ts ${cls || ''}" style="--b:${c[0]};--c:${c[1]}" href="team.html?t=${t.id}"><span class="a${t.age.length > 4 ? ' two-ages' : ''}">${t.age}</span><span><span class="n">${t.name}</span><span class="g">${t.grad ? 'Class of ' + t.grad : t.roster ? 'Classes of 2028 and 2029' : 'Call ' + C[t.call].name.split(' ')[0]}</span></span></a>`; };
  const tagOf = p => (p.h.find(h => /^2026/.test(h[1])) || [])[0] || (p.at.length ? `All Tournament${p.at.length > 1 ? `<br>${p.at.length} times` : ''}` : '');
  const hook = p => `<a class="hook" href="player.html?p=${p.id}"><span class="no${p.no ? '' : ' pos'}">${p.no || p.p}</span><span><b>${p.n}</b><small>${POS[p.p]}${p.y ? `, <span class="nb">class of ${p.y}</span>` : ''}</small></span><span class="tag">${tagOf(p)}</span></a>`;
  const ended = t => t.ends && t.ends < today;
  const summerRows = l => `<table class="t"><thead><tr><th>Dates</th><th>Event</th><th>City</th></tr></thead><tbody>${l.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b>${r[3] ? `<br><span class="hit">${r[3]}</span>` : ''}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`;
  const samPic = alt => `<div class="pic"><img src="img/sam.webp" width="800" height="800" alt="${alt}" loading="lazy"></div>`;
  const li = (y, b, s) => `<li><span class="y">${y}</span><span><b>${b}</b><br><span class="small">${s}</span></span></li>`;

  /* ---------- pages ---------- */
  const P = {
    home: () => `<section class="wall" aria-label="The outfield wall"><h1 class="sr">Dallas Mustangs Baseball Club</h1><div class="flags"></div><div class="rail"></div>
      <div class="signs"><div class="sign s-main">${S.main()}</div><a class="sign s-ws" href="history.html">${S.ws()}</a><a class="sign s-45" href="alumni.html">${S.big()}</a><a class="sign s-try" href="tryouts.html">${S.tryout()}</a><a class="sign s-coach only-wide" href="coach.html">${S.coach()}</a><a class="sign s-90 only-wide" href="alumni.html#college">${S.ninety()}</a></div>
      <div class="field"><span class="mark"><small>since</small>1986</span><span class="marknote">the year Sam Carpenter put the first team together</span><img class="kid-l" src="img/kids-left.webp" width="340" height="621" alt=""><img class="kid-r" src="img/kids-right.webp" width="739" height="597" alt="Mustangs players from behind, in blue jerseys with stars and stripes numbers, looking up at the wall"></div></section>
      ${board('How old is your player?', true)}
      <section class="sec"><div class="wrap"><h2>You may know a few of these names</h2><div class="names">${firsts()}${names4()}</div><p class="lead">Two first round picks, and the four Mustangs with big league debuts since 2021. The club's own count, going back to 1986, is 45 big leaguers.</p><p style="margin-top:12px"><a class="link" href="alumni.html">Every name, and where they went to college</a></p></div></section>
      <section class="sec grass"><div class="wrap two top-a"><div class="stack"><h2>16U won four straight in Haltom City</h2><p class="lead">Barry Hoffpauir's 16U team took the DFW Metroplex Opener on May 31. Harlan Jimenez was MVP. Cooper Ayres was MVPitcher.</p><p>In July they reached two more finals, both played at TCU's Lupton Stadium.</p><p><a class="link" href="results.html">Recent titles and the whole summer</a></p></div><div>${scoreTable()}</div></div></section>
      <section class="sec red sam"><div class="wrap two"><div class="tx stack"><h2>A bunch of 17 year olds had no place to play</h2><p class="lead">So in 1986 Sam Carpenter and two other coaches put a team together, talked some dads into forming others, and made a league out of it. The Mustangs went 29-9 that first year. The next summer they were in Farmington, New Mexico, playing in the Connie Mack World Series.</p><p>Sam still coaches the 18U team, and his number is the one on the tryout sheet.</p><div class="btn-row"><a class="btn cream" href="history.html">Walk the wall</a></div></div>${samPic('Sam Carpenter, founder and 18U coach, smiling in a Mustangs cap')}</div></section>
      <section class="sec sky"><div class="wrap">${hung('five-tool-finalist-2026', '<p class="hd1">Five Tool Youth, November 2026</p><h2>Finalists, and a ring each</h2><p><a class="link" href="news.html">Club news</a></p>')}</div></section>
      <section class="sec navy"><div class="wrap two"><div>${photo('the-yard')}</div><div><h2>Indoors at The Yard, rain or cold</h2><dl class="lines one">${line('Where', `<a class="slat" href="${C.map}" rel="noopener">${C.yard.street}, ${C.yard.city}</a>`) + line('Inside', slat('Tryouts') + slat('Team practice') + slat('Training')) + line('Coming', slat('Rapsodo, $45 a half hour for members'))}</dl><div class="btn-row"><a class="btn" href="training.html">Training and prices</a></div></div></div></section>
      <section class="sec wanted"><div class="wrap"><div class="cw">${S.coach()}</div><ul class="perks"><li>Your son plays free</li><li>Entries come out of the club budget</li><li>The club does the paperwork</li><li>Indoor practice at The Yard</li></ul><div class="btn-row"><a class="btn navy" href="coach.html">Coach for the Mustangs</a></div></div></section>`,

    tryouts: () => sign('sky', 'Free', 'TRYOUTS', 'Indoors at The Yard on Welch Road. There is no fee.', 'crew') + board("Find your player's age") +
      `<section class="sec"><div class="wrap two top-a"><div><h2>What to bring</h2><ul class="rows"><li><b>Glove, bat and helmet</b></li><li><b>Turf shoes or cleats</b></li><li><b>Water</b></li></ul><p style="margin-top:16px">The Yard is at <a class="link" href="${C.map}" rel="noopener">${C.yard.street}, ${C.yard.city}</a>.</p></div>
        <div class="stack"><h2>One tryout, two levels</h2><p>Players the same age try out together. Afterward the coaches put each player where he will develop fastest, with a way to move up. Same uniform and same staff at both levels.</p><p>Come to one date. Nobody needs to attend more than one.</p></div></div></section>
      <section class="sec sky"><div class="wrap"><h2>How group sessions ran this fall</h2><p class="lead">When the club picks new dates, they go up on the board at the top of this page.</p><ul class="rows three"><li><span class="r">Saturday, 10:00 AM</span><b>Ages 9 to 13</b><span>Run by Sam Carpenter</span></li><li><span class="r">Saturday, 11:30 AM</span><b>Ages 14 to 18</b><span>Run by Sam Carpenter</span></li><li><span class="r">Tuesday, 6:00 PM</span><b>Ages 12, 13 and 14</b><span>Run by Barry Hoffpauir</span></li></ul></div></section>
      <section class="sec cream" id="sign"><div class="wrap" style="max-width:760px"><h2>Ask for an individual tryout</h2><p class="lead">Give the club your player's age and a good time to call.</p>
        <form class="f" id="tryform"><div class="g2"><label>Player's first name<input name="player" required></label><label>Player's age<select name="age" required>${ages}</select></label></div>
        ${lab('Positions, tap all that fit', pick('pos', ['Pitcher', 'Catcher', 'Infield', 'Outfield'], true))}${lab('Best time to call', pick('when', ['Morning', 'Afternoon', 'Evening'], false, 2))}${you}<button class="btn" type="submit">Ask for a tryout</button>${note}</form></div></section>`,

    teams: () => {
      const by = id => D.teams.find(t => t.id === id), hs = ['18u-carpenter', '16u-hoffpauir', '18u-gilbreath', '15u-reyes'].map(by), y = D.teams.filter(t => !hs.includes(t));
      return sign('red', 'The', 'TEAMS', 'Tap a sign for the coach, tryouts and who to call.', 'crew') +
      `<section class="sec"><div class="wrap"><h2>High school</h2><div class="tsigns" style="margin-top:18px">${hs.map((t, i) => teamSign(t, [1, 0, 5, 4][i], i < 2 ? 'wide' : 'dw')).join('')}</div>
       <h2 style="margin-top:44px">Youth</h2><p class="lead">Most youth teams go by graduation year, so the name stays put as the boys get older.</p><div class="tsigns" style="margin-top:18px">${y.map((t, i) => teamSign(t, [2, 0, 5, 1, 4, 3, 2, 6, 5, 1][i], i === 0 || i === y.length - 1 ? 'wide' : '')).join('')}</div><p class="small" style="margin-top:16px">From the team list on the club's site and the 2026 teams on its registration page.</p><div class="btn-row"><a class="btn" href="tryouts.html">Try out</a></div></div></section>
      <section class="sec cream"><div class="wrap two top-a"><div>${photo('16u-holt-2020')}</div><div>${photo('10u-2016')}</div></div></section>`;
    },

    team: () => {
      const t = D.teams.find(x => x.id === q.get('t')) || D.teams[2], i = D.teams.indexOf(t), w = C[t.call], age = t.ages[t.ages.length - 1];
      const col = ['navy', 'red', 'red', 'sky', 'cream', 'rail-y', 'royal'][i % 7];
      document.title = `${t.age} ${t.name} | Dallas Mustangs Baseball Club`;
      const sub = t.grad ? `The graduating class of ${t.grad}.` : t.roster ? 'The classes of 2028 and 2029.' : `Ages ${t.age.replace('U', '')} and under.`;
      const own = D.titles.filter(r => new RegExp('\\b' + age + 'U').test(r[1] + ' ' + r[2]));
      let body;
      if (t.roster) body = `<section class="sec"><div class="wrap"><h2>2026 roster</h2><p class="lead">Tap a name for his page. Numbers, classes and honors as Perfect Game lists them.</p><div class="hooks">${PL.map(hook).join('')}</div></div></section><section class="sec grass"><div class="wrap two top-a"><div class="stack"><h2>4-0 at the DFW Metroplex Opener</h2><p class="lead">Haltom City, May 29 to 31. MVP Harlan Jimenez, MVPitcher Cooper Ayres.</p></div><div>${scoreTable()}</div></div></section><section class="sec"><div class="wrap"><h2>How far they got last summer</h2>${summerRows(D.summer16.filter(r => r[3]))}<p class="small" style="margin-top:14px">Top finishes, from Perfect Game and Five Tool.</p></div></section>`;
      else if (t.id === '18u-gilbreath') body = `<section class="sec"><div class="wrap two"><div>${photo('17u-gilbreath-2023')}</div><div class="stack"><h2>Two titles in the summer of 2023</h2><p>The 17U Gilbreath team won the 18U division of the Texas Premier Challenge in June, then the 17/18U PGBA Open at DBU in July.</p><p><a class="link" href="results.html">See the title list</a></p></div></div></section>`;
      else if (t.id === '18u-carpenter') body = `<section class="sec red sam"><div class="wrap two"><div class="tx stack"><h2>Sam's team</h2><p class="lead">Sam Carpenter started the club with a 17 year old team in 1986 and still coaches the oldest group.</p><div class="btn-row"><a class="btn cream" href="alumni.html#college">Where Mustangs went to college</a></div></div>${samPic('Sam Carpenter in a Mustangs cap')}</div></section>`;
      else { const b = D.before[age], more = own.filter(r => { const w = r[2].split(' ')[0]; return /\d/.test(w) || !b[2].includes(w); }); body = `<section class="sec"><div class="wrap"><h2>An earlier ${age === 11 ? 'youth' : age + 'U'} team</h2>${hung(b[0], `<p class="hd1">${b[2]}</p><h3>${b[1]}</h3>${more.length ? `<ul class="rows">${more.map(r => `<li><b>${r[1]}</b><span class="small">${r[0]}, ${r[2]}</span></li>`).join('')}</ul>` : ''}`)}</div></section>
        <section class="sec sky"><div class="wrap two top-a"><div class="stack"><h2>What a Mustang does on his own time</h2><p>The club expects a player to put in time every week on hitting, base running, fielding, pitching or catching.</p><p><a class="link" href="training.html">Training at The Yard</a></p></div><div class="stack"><h2>What happens at a tryout</h2><p>Players the same age try out together. Afterward the coaches put each one at the level where he will develop fastest, with a way to move up.</p><p><a class="link" href="tryouts.html?age=${age}">What to bring</a></p></div></div></section>`; }
      return sign(col, t.name, t.age, sub, 'one') + `<section class="board"><div class="rail"></div><div class="wrap"><dl class="lines first">` +
        line('Coach', slat(t.coach)) + (t.roster ? line('2026 record', slat(D.record16 + ' in Perfect Game play')) : '') + tryRows(age) +
        (ended(t) ? line('Season', slat('2026 is over. Ask Sam about 2027')) : '') +
        line('Call', `<a class="slat" href="tel:${w.tel}">${w.name} <span class="nb">${w.phone}</span></a>`) +
        `</dl><div class="btn-row"><a class="btn" href="tryouts.html?age=${age}#sign">Try out for this team</a>${ended(t) ? '<a class="btn cream" href="contact.html">Ask about 2027</a>' : `<a class="btn cream" href="register.html?t=${t.id}">Register</a>`}</div></div></section>` + body +
        `<section class="sec tight cream"><div class="wrap"><h2>Other teams</h2><div class="chips">${D.teams.filter(x => x !== t).map(x => `<a class="chip" href="team.html?t=${x.id}">${x.age} ${x.name}</a>`).join('')}</div></div></section>`;
    },

    players: () => {
      const chips = (k, a) => `<div class="chips" data-k="${k}">${a.map((x, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
      return sign('navy', 'For', 'COLLEGE<br>COACHES', 'The 16U Hoffpauir roster, 2026 season. Sort it, then call Barry.', 'crew') +
      `<section class="sec"><div class="wrap"><b>Class</b>${chips('y', [['', 'All'], ['2028', '2028'], ['2029', '2029']])}<b style="display:block;margin-top:16px">Position</b>${chips('g', [['', 'All'], ['P', 'Pitchers'], ['C', 'Catchers'], ['I', 'Infield'], ['O', 'Outfield']])}
        <p class="cnt" aria-live="polite"></p><div class="hooks"></div><p class="small" style="margin-top:16px">Numbers, positions, classes and honors from Perfect Game. A plate showing a position has no confirmed number yet.</p><div class="btn-row">${callBtn('barry', 'navy')}<a class="btn cream" href="alumni.html#college">223 Mustangs who committed</a></div></div></section>`;
    },

    player: () => {
      const p = PL.find(x => x.id === q.get('p')) || PL[8]; document.title = `${p.n}${p.y ? ', class of ' + p.y : ''} | Dallas Mustangs Baseball Club`;
      const i = PL.indexOf(p), pr = PL[(i + PL.length - 1) % PL.length], nx = PL[(i + 1) % PL.length], bt = p.bt.split('/');
      const won = p.h.map(h => `<li><span class="r">${h[0]}</span><b>${h[1]}</b></li>`).join('') + (p.at.length ? `<li><span class="r">All Tournament, ${p.at.length} ${p.at.length === 1 ? 'event' : 'events'} in 2026</span>${p.at.map(k => `<b>${D.events16[k]}</b>`).join('')}</li>` : '');
      return `<div class="wall"><div class="flags"></div><div class="rail"></div></div><section class="sec" style="padding-top:22px"><div class="wrap two top-a"><div><div class="psign"><h1 class="nm1">${p.n}</h1><div class="big${p.no ? '' : ' pos'}" aria-label="${p.no ? 'Number ' + p.no : POS[p.p]}">${p.no || p.p}</div><h3>${POS[p.p]}</h3></div>
        <dl class="facts">${p.y ? `<div><dt>Class</dt><dd>${p.y}</dd></div>` : ''}<div><dt>Bats</dt><dd>${SIDE[bt[0]]}</dd></div><div><dt>Throws</dt><dd>${SIDE[bt[1]]}</dd></div></dl></div>
        <div class="stack"><h2>${won ? 'On the board' : '16U Hoffpauir'}</h2>${won ? `<ul class="rows ev">${won}</ul>` : ''}<p>${p.n.split(' ')[0]} played for Barry Hoffpauir's 16U team in 2026, which went ${D.record16} in Perfect Game play and won the DFW Metroplex Opener.</p><p>College coaches, call Barry to see him play or to ask for video.</p><div class="btn-row">${callBtn('barry', 'navy')}<a class="btn cream" href="team.html?t=16u-hoffpauir">Full roster</a></div>
        <p class="small">Roster details and honors from Perfect Game.</p></div></div></section><section class="sec tight cream"><div class="wrap pn"><a class="link" href="player.html?p=${pr.id}">${pr.n}</a><a class="link" href="player.html?p=${nx.id}">${nx.n}</a></div></section>`;
    },

    results: () => sign('cream', 'Up on the', 'BOARD', 'Titles and top finishes. Highlights, not every game.', 'crew') +
      `<section class="sec grass"><div class="wrap two top-a"><div class="stack"><h2>4-0 at the DFW Metroplex Opener</h2><p class="lead">16U Hoffpauir, Haltom City, May 29 to 31, 2026.</p><p>MVP Harlan Jimenez. MVPitcher Cooper Ayres.</p></div><div>${scoreTable()}</div></div></section>
      <section class="sec"><div class="wrap two top-a"><div><h2>Titles since 2022</h2><ul class="rows yr">${D.titles.map(t => li(t[0], t[1], `${t[2]}. ${t[3]}.`)).join('')}</ul></div>
        <div><h2>Reached the final</h2><ul class="rows yr">${D.finals.map(t => li(t[0], t[1], t[2] + '.')).join('')}</ul><div style="margin-top:26px">${photo('calhoun-2025')}</div></div></div></section>
      <section class="sec sky"><div class="wrap"><h2>What a 16U summer looked like</h2><p class="lead">The 2026 schedule for 16U Hoffpauir, much of it at TCU, UTA and DBU. They finished Perfect Game play at ${D.record16}, and the club posted a 28-10 summer overall.</p>${summerRows(D.summer16)}<p class="small" style="margin-top:14px">The club has not posted its 2027 dates yet.</p></div></section>`,

    history: () => {
      const nms = a => `<ul class="pn-names">${a.map(x => `<li><span>${x[0]}</span>${x[1] ? `<small>${x[1]}</small>` : ''}</li>`).join('')}</ul>`;
      const rds = a => `<ul class="pn-rds">${a.map(x => `<li><span class="num" aria-label="Round ${x[0]}">${x[0]}</span><b>${x[1]}<small>${x[2]}</small></b></li>`).join('')}</ul>`;
      const won = (y, fill) => `<ul class="pn-won">${D.titles.filter(t => t[0] === y).map(t => `<li>${pennant(fill)}<b>${t[1]}<small>${t[2]}</small></b></li>`).join('')}</ul>`;
      const drafted = y => D.draft.filter(d => d[3] === y && d[1] < 5).map(d => [d[1], d[0], d[2]]);
      /* year, paint, what is on it, second year for the double panel */
      const pan = [
        ['1986', 1, '<h3>Five teams make a league</h3><p>Sam Carpenter had coached some of these players since they were 9. At 17 there was no summer team for them, so he and two other coaches started one and asked dads to start more.</p><p class="score1"><span class="num w">29</span><span class="num">9</span><b>in the first year</b></p>'],
        ['1987', 2, '<h3>First trip to Farmington</h3><p>They won the regional by beating the Dallas Police Association team and Cherry Creek, Colorado, and reached the Connie Mack World Series for the first time.</p><blockquote>"Carp, we got to get a lot better."<small>One of the coaches, a couple of days in</small></blockquote>'],
        ['1990', 1, flag('1990') + '<h3>World Series winners</h3><p>Three years after that first look, they won it all.</p>'],
        ['1995', 5, `<div class="two-flags">${flag('1995')}${flag('1996')}</div><h3>Then two in a row</h3><p>Back to back in Farmington, and three for the club. In all, the Mustangs made that trip 17 times.</p>`, '1996'],
        ['2015', 0, '<h3>One class, four early picks</h3>' + nms([['Kyler Murray'], ['Antonio Santillan'], ['Steele Walker'], ['Eric Cole']]) + '<p>All from the class of 2015, and all four drafted by the end of the fourth round.</p>'],
        ['2018', 3, '<h3>Three gone by round four</h3>' + rds(drafted(2018)) + '<p>All in the 2018 draft. The plate is the round.</p>'],
        ['2022', 2, '<h3>Four Perfect Game titles</h3>' + won(2022, '#c8242c') + '<p>The same year the Mets took Jett Williams in the first round.</p>'],
        ['2023', 1, '<h3>And four more</h3>' + won(2023, '#f3c61d')],
        ['2025', 6, '<h3>Two debuts in one summer</h3>' + nms([['Jacob Palisch', 'White Sox, June 21'], ['Jimmy Crooks', 'Cardinals, August 31']]) + '<p>Conner McGinnis, Dylan Crooks and Zane Petty were drafted the same year.</p>'],
        ['2026', 4, '<h3>Still in Dallas</h3><p>A nonprofit club with teams from 8U to 18U, training at The Yard on Welch Road. The 16U team swept the DFW Metroplex Opener in May.</p><p class="score1"><span class="num">24</span><span class="num">9</span><span class="num">1</span><b>for 16U in Perfect Game play</b></p><img class="pan-kid" src="img/kids-left.webp" width="340" height="621" alt="" loading="lazy">']];
      return sign('royal', 'Walk the', 'WALL', 'Slide it sideways, or tap a year.', 'crew') +
      `<div class="yrs"><div class="wrap">${pan.map((p, i) => `<button type="button" class="chip" data-pan="${i}" aria-pressed="${i === 0}">${p[0]}</button>`).join('')}</div></div>
      <div class="long" tabindex="0" role="region" aria-label="Club history by year">${pan.map(p => `<div class="pan${p[3] ? ' dbl' : ''}" style="--b:${paint[p[1]][0]};--c:${paint[p[1]][1]}"><div class="yr">${p[0]}${p[3] ? `<span>${p[3]}</span>` : ''}</div>${p[2]}</div>`).join('')}</div>
      <section class="sec sky"><div class="wrap two"><div><h2>17 trips to Farmington</h2><p class="lead">The 1987 trip, then 16 more over the next 17 years. The big red flags are the three they won.</p><div class="pen17" role="img" aria-label="17 pennants, three of them red for the titles in 1990, 1995 and 1996"><div class="won">${['1990', '1995', '1996'].map(y => pennant('#c8242c', y)).join('')}</div><div class="went">${[...Array(14)].map(() => pennant('#fffdf6')).join('')}</div></div></div><div>${photo('field-2019')}</div></div></section>
      <section class="sec red sam"><div class="wrap two"><div class="tx stack"><h2>First responders, teachers, doctors, dads</h2><p class="lead">The club counts 15 first round picks, more than 230 professionals and 45 big leaguers. Its own history says what the rest became matters more: coaches, lawyers, good citizens, good husbands and good fathers.</p><div class="btn-row"><a class="btn cream" href="alumni.html">See the names</a></div></div>${samPic('Sam Carpenter, who started the Mustangs in 1986')}</div></section>
      <section class="sec"><div class="wrap two"><div class="stack"><h2>What the coaches ask for</h2><p class="lead">Commit to getting better, and follow the coaches' lead. The player fee buys a spot on the roster and experienced coaching. It does not buy a vote.</p><p>Players are picked because the staff saw something. The rest is work: time every week on hitting, base running, fielding, pitching or catching.</p><p>The Mustangs are a 501(c)(3) nonprofit.</p></div><div>${photo('15u-sharp-2020')}</div></div></section>`;
    },

    alumni: () => sign('red', 'Where they', 'WENT', 'The club counts 45 big leaguers, more than 230 professionals and 15 first round picks since 1986.', 'n45') +
      `<section class="sec"><div class="wrap"><h2>Big league debuts since 2021</h2><div class="names">${names4()}</div><p class="small" style="margin-top:12px">From the Dallas Mustangs page on Perfect Game, which lists four big league debuts.</p></div></section>
      <section class="sec navy"><div class="wrap"><h2>Drafted</h2><div class="names">${firsts()}</div><p class="lead">Perfect Game has 29 entries on its Mustangs draft list. These are the first 20, by round.</p><p class="rdh">Round</p><ul class="rows yr dr">${D.draft.filter(d => d[1] > 1).map(d => `<li><span class="num" aria-label="Round ${d[1]}">${d[1]}</span><span><b>${d[0]}</b><br><span class="small">${d[2]}, ${d[3]}. ${POS[d[4]]}.</span></span></li>`).join('')}</ul></div></section>
      <section class="sec cream" id="college"><div class="wrap"><h2>223 Mustangs who committed to college ball</h2><p class="lead">The club says more than 90% of Mustangs play in college. Here is every class from 2014 to 2028 on Perfect Game. Pick a year, or type a school.</p>
        <div class="chips" data-k="cy"></div><form class="f" style="margin-top:14px"><div class="g2"><label>Name or college<input name="s" type="search" autocomplete="off" placeholder="Baylor"></label><label>Level<select name="d"><option value="">Every level</option><option value="D1">Division I</option><option value="D2">Division II</option><option value="D3">Division III</option><option value="Juco">Junior college</option><option value="NAIA">NAIA</option></select></label></div></form>
        <p class="cnt" aria-live="polite"></p><ul class="rows clist"></ul><div class="btn-row"><button class="btn navy more" type="button">Show more</button></div></div></section>`,

    coaches: () => {
      const card = (k, bg, role, text, links) => `<article class="coach" style="--b:${bg}"><img src="img/${k}.webp" width="800" height="800" alt="${C[k].name} in a Mustangs cap"><div class="cap"><h2 class="n">${C[k].name}</h2><h3>${role}</h3><p>${text}</p><p>${links}</p><ul><li><a href="tel:${C[k].tel}">${C[k].phone}</a></li><li><a href="mailto:${C[k].email}">${C[k].email}</a></li></ul></div></article>`;
      const ln = (id, t) => `<a class="link" href="team.html?t=${id}">${t}</a>`;
      const others = D.teams.filter(t => !/Carpenter|Barry/.test(t.coach));
      return sign('navy', 'The', 'COACHES', 'Sam has the 18U team. Barry has the 11U, 12U and 16U Hoffpauir teams.') +
      `<section class="sec"><div class="wrap two top-a">${card('sam', 'var(--red)', 'Head coach, 18U', 'Started the Mustangs in 1986 and took them to Farmington, New Mexico, where they won the Connie Mack World Series in 1990, 1995 and 1996. Call him about tryouts, bringing a team, or anything at The Yard.', ln('18u-carpenter', '18U Carpenter'))}${card('barry', 'var(--sky)', 'Coach, Hoffpauir teams', 'His 16U team won the DFW Metroplex Opener in May 2026 and finished 24-9-1 in Perfect Game play. He ran the Tuesday night tryouts for 12, 13 and 14 year olds this fall.', `${ln('16u-hoffpauir', '16U')}, ${ln('12u-hoffpauir', '12U')} and ${ln('11u-hoffpauir', '11U Hoffpauir')}`)}</div></section>
      <section class="sec sky"><div class="wrap"><h2>Team coaches</h2><ul class="rows">${others.map(t => `<li class="tc"><b>${ln(t.id, `${t.age} ${t.name}`)}</b><span>${t.coach}</span></li>`).join('')}</ul></div></section>
      <section class="sec cream"><div class="wrap stack"><h2>There is room for more</h2><p class="lead">The club is adding teams at every age from 9U to 18U and pays its coaches every season.</p><div class="btn-row"><a class="btn" href="coach.html">Coach for the Mustangs</a></div></div></section>`;
    },

    coach: () => { const r = (b, s) => `<li><b>${b}</b>${s ? `<span>${s}</span>` : ''}</li>`;
      return sign('rail-y', 'Coaches', 'WANTED', 'Bring your own team or start fresh. Every team gets two coaches, paid every season.') +
      `<section class="sec"><div class="wrap two top-a"><div><h2>What you get</h2><ul class="rows">${r('Paid in fall, and again in spring and summer', 'Based on a full roster, 12 players for most teams. A smaller roster is prorated.') + r('Your son plays free', 'Every year.') + r('Tournament entries and team expenses covered', 'They come out of the club budget.') + r('Indoor practice at The Yard', 'Rain or cold, your team still trains.') + r('The club does the paperwork', 'Registration, player fees, budgets and uniforms.')}</ul></div>
        <div><h2>Who the club wants to hear from</h2><ul class="rows">${r('Independent travel coaches who want a club behind them') + r('Former college and pro players, Mustangs alumni included') + r('College players and grad assistants who want paid assistant work') + r('Hitting and pitching instructors who want a team')}</ul><p style="margin-top:16px"><b>One firm rule:</b> the Mustangs do not recruit players away from other clubs, and will not ask you to.</p></div></div></section>
      <section class="sec navy"><div class="wrap" style="max-width:760px"><h2>Leave your number and Sam will call</h2><form class="f" id="coachform"><div class="g2"><label>Your name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label></div>
        ${lab('Age group you coach', pick('ag', ['9U', '10U', '11U', '12U', '13U', '14U', '15U', '16U', '17U', '18U', 'Not sure yet'], true))}<div class="g2"><label>Players who would come with you<input name="n" inputmode="numeric"></label><label>Where you play now<input name="where"></label></div><label>Anything else<textarea name="x"></textarea></label><button class="btn" type="submit">Ask Sam to call</button>${note}</form></div></section>`; },

    training: () => sign('royal', 'Train at', 'THE YARD', 'Indoors on Welch Road, rain or cold.') +
      `<section class="sec yard"><div class="wrap two">${photo('the-yard', true)}<div class="stack"><h2>${C.yard.street}</h2><p class="lead">${C.yard.city}. Tryouts, team practice and training are all here.</p><div class="btn-row"><a class="btn" href="${C.map}" rel="noopener">Open the map</a><a class="btn cream" href="#rapsodo">Rapsodo</a><a class="btn cream" href="#camp">Defense camp</a></div></div></div></section>
      <section class="sec navy" id="rapsodo"><div class="wrap two top-a"><div class="stack"><h2>Rapsodo membership</h2><p class="lead">The club is bringing a Rapsodo ball flight monitor to The Yard: exit velocity, launch angle, spin rate and bat speed, the numbers college coaches ask for.</p><p>A membership is $100 a year and covers one player. Members pay $45 a half hour. Everyone else pays $60. The club buys the machine once 45 founding members sign up, and nobody is charged before then.</p></div>
        <div><h3>How many half hours in a year?</h3><input class="rng" type="range" min="1" max="30" value="12" aria-label="Half hours in a year"><div class="scores calc" aria-live="polite"></div><p class="verdict"></p></div></div></section>
      <section class="sec cream"><div class="wrap" style="max-width:760px"><h2>Hold a founding spot</h2><form class="f" id="rapform">${lab('Memberships, one per player', pick('m', ['1 player', '2 players'], false, 0))}<div class="g2"><label>Player's first name<input name="player" required></label><label>Player's age<select name="age" required>${ages}</select></label></div>${you}<div class="tally"><span>Due today</span><span class="num">$0</span></div><button class="btn" type="submit">Hold my spot</button>${note}</form></div></section>
      <section class="sec grass"><div class="wrap two hud"><div>${photo('sam-huddle')}</div><div class="stack"><h2>What the coaches ask for between practices</h2><p class="lead">Put in time every week on hitting, base running, fielding, pitching or catching. Show up ready to follow the coaches' lead.</p></div></div></section>
      <section class="sec sky" id="camp"><div class="wrap two top-a"><div class="stack"><h2>First Tool camp</h2><p class="lead">A defense camp with the Fungoman machine. Every player gets 50 or more reps in the field each session, and each day is capped at 24 players.</p><ul class="rows"><li><span class="r">Who</span><b>Boys 12 to 13, 13 to 14, and high school</b></li><li><span class="r">When</span><b>Saturday and Sunday, 3 to 4 PM or 4 to 5 PM</b></li><li><span class="r">Where</span><b>Berkner High School, 1600 E Spring Valley Rd, Richardson</b></li></ul><p class="small">Times and place from the club's fall 2025 camp flyer, eight sessions in October and November. The next dates are not posted.</p></div>
        <div><h2>Get on the list for the next one</h2><form class="f" id="campform">${lab('Group', pick('grp', ['12 to 13', '13 to 14', 'High school'], false, 0))}${lab('Day', pick('day', ['Saturday', 'Sunday'], true))}${lab('Hour', pick('hr', ['3 to 4 PM', '4 to 5 PM'], false, 0))}<div class="tally"><span class="csum">Pick a day</span><span class="num cn">0</span></div><div class="g2"><label>Player's first name<input name="player" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label></div><button class="btn" type="submit">Put us on the list</button>${note}</form></div></div></section>`,

    news: () => sign('cream', 'Club', 'NEWS', 'What the Mustangs have posted this year.') + `<section class="sec"><div class="wrap" style="max-width:820px">${D.news.map(n => `<article class="post"><p class="when">${n.d}</p><h2>${n.t}</h2>${n.img ? `<div style="margin:14px 0">${photo(n.img)}</div>` : ''}<p>${n.b}</p>${n.to ? `<p style="margin-top:10px"><a class="link" href="${n.to}">${n.l}</a></p>` : ''}</article>`).join('')}<p><a class="btn navy" href="${C.fb}" rel="noopener">More on Facebook</a></p></div></section>`,

    photos: () => sign('sky', 'Team', 'PHOTOS', 'Tap any picture, then swipe. Zoom in to find your player.') + `<section class="sec"><div class="wrap gal">${D.photos.map((p, i) => photo(p[0], i < 2)).join('')}</div></section>`,

    gear: () => sign('red', 'Mustangs', 'GEAR', "The same items and prices as the club's registration page. Each one adds a small transaction fee at checkout. The pictures are drawings.") +
      `<section class="sec"><div class="wrap"><div class="gear">${D.gear.map((g, i) => `<article class="gi" data-id="${g.id}" style="--b:${['var(--sky2)', 'var(--cream)', 'var(--white)'][i % 3]}">${ART[g.id]}<div class="gt"><h3>${g.n}</h3><span class="p">${money(g.p)}</span></div>${g.note ? `<p class="small">${g.note}</p>` : ''}<div class="f">${g.c ? `<label>Color<select data-c>${g.c.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}${g.s.length ? `<label>Size<select data-s>${g.s.map(x => `<option>${x}</option>`).join('')}</select></label>` : ''}<button class="btn navy" type="button" data-add>Add</button></div></article>`).join('')}</div></div></section>
      <section class="sec navy" id="bag"><div class="wrap" style="max-width:760px"><h2>Your order</h2><ul class="rows bag"></ul><div class="tally" style="margin-top:16px"><span>Total before fees</span><span class="num tot">$0</span></div><div class="btn-row"><button class="btn order" type="button">Place the order</button></div><p class="sample" style="margin-top:12px">Sample order. No card is asked for and nothing is sent.</p></div></section>`,

    register: () => {
      const pre = D.teams.find(t => t.id === q.get('t')), opt = a => a.map(x => `<option>${x}</option>`).join('');
      return sign('navy', '', 'REGISTER', 'Already made a team? Sign your player up here.', 'crew') +
      `<section class="sec cream"><div class="wrap" style="max-width:760px"><h2>Player registration</h2><form class="f" id="regform"><label>Team<select name="team" required><option value="">Pick a team</option>${D.teams.map(t => `<option${pre === t ? ' selected' : ''}>${t.age} ${t.name}</option>`).join('')}</select></label><div class="g2"><label>Player's first name<input name="player" required></label><label>Player's last name<input name="last" required></label></div><div class="g2"><label>Graduation year<select name="grad" required><option value="">Pick a year</option>${opt([2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035])}</select></label><label>Jersey size<select name="size">${opt(['Youth M', 'Youth L', 'Youth XL', 'Small', 'Medium', 'Large', 'X-Large'])}</select></label></div>${lab('How you would like to pay', pick('pay', ['All at once', 'Payment plan'], false, 0))}${you}<button class="btn" type="submit">Register</button>${note}</form></div></section>
      <section class="sec"><div class="wrap"><h2>2026 season fees</h2><p class="lead">As listed on the club's registration page, per player, plus a transaction fee. Payment plans are offered on every season except the two $300 ones. Ask Sam about 2027.</p><table class="t"><thead><tr><th>Team</th><th>Season</th><th>Fee</th></tr></thead><tbody>${D.fees.map(f => `<tr><td><b>${f[0]}</b></td><td>${f[1]}</td><td><b>${money(f[2])}</b></td></tr>`).join('')}</tbody></table><div class="btn-row">${callBtn('sam', 'navy')}<a class="btn cream" href="gear.html">Caps, jerseys and helmets</a></div></div></section>`;
    },

    contact: () => sign('red', 'Call', 'SAM', 'About tryouts, teams, coaching or The Yard.', 'sam') +
      `<section class="sec navy"><div class="wrap"><dl class="lines first">${['sam', 'barry'].map(k => line(C[k].name.split(' ')[0], `<a class="slat" href="tel:${C[k].tel}">${C[k].phone}</a><a class="slat em" href="mailto:${C[k].email}">${C[k].email}</a>`)).join('') + line('The Yard', `<a class="slat" href="${C.map}" rel="noopener">${C.yard.street}, ${C.yard.city}</a>`) + line('Facebook', `<a class="slat" href="${C.fb}" rel="noopener">Dallas Mustangs Baseball</a>`)}</dl></div></section>
      <section class="sec cream"><div class="wrap" style="max-width:760px"><h2>Or leave a message</h2><form class="f" id="conform">${lab('It is about', pick('about', ['A tryout', 'Coaching', 'Training', 'Something else'], false, 0))}${you}<label>Message<textarea name="msg" required></textarea></label><button class="btn" type="submit">Send</button>${note}</form></div></section>
      <section class="sec"><div class="wrap two"><div>${photo('the-yard')}</div><div class="stack"><h2>Finding The Yard</h2><p class="lead">${C.yard.street}<br>${C.yard.city}</p><div class="btn-row"><a class="btn" href="${C.map}" rel="noopener">Open the map</a></div></div></div></section>`
  };

  /* drawn gear: the club's product pages have no pictures */
  const dm = (x, y, s) => `<image href="img/dm.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
  const sock = x => `<path d="M${x} 10H${x + 36}V72C${x + 36} 84 ${x + 62} 92 ${x + 60} 108C${x + 58} 122 ${x + 34} 122 ${x + 18} 112C${x + 2} 102 ${x} 92 ${x} 76Z" fill="#2b57a8" stroke="#1f2860" stroke-width="4"/><path d="M${x + 2} 22H${x + 34}M${x + 2} 38H${x + 34}" stroke="#fffdf6" stroke-width="7"/><path d="M${x + 2} 30H${x + 34}" stroke="#c8242c" stroke-width="7"/>`;
  const art = inner => `<svg viewBox="0 0 220 130" aria-hidden="true">${inner}</svg>`;
  const ART = {
    cap: art(`<path d="M48 88C44 34 84 12 116 14C152 16 172 46 168 88Z" fill="#fffdf6" stroke="#1f2860" stroke-width="4"/><path d="M48 88C46 50 62 26 84 18C72 40 70 66 74 88Z" fill="#c8242c" stroke="#1f2860" stroke-width="4"/><path d="M96 88C130 76 190 80 208 104C176 100 130 104 98 96Z" fill="#1f2860"/>${dm(94, 34, 42)}`),
    jersey: art(`<path class="jc" d="M78 10L52 20L28 52L50 66L62 54V124H158V54L170 66L192 52L168 20L142 10C134 26 86 26 78 10Z" fill="#2b57a8" stroke="#1f2860" stroke-width="4" stroke-linejoin="round"/><text class="t-script" x="110" y="70" font-size="34" text-anchor="middle" fill="#fffdf6" stroke="#1f2860" stroke-width="3" paint-order="stroke" transform="rotate(-6 110 66)">Dallas</text>`),
    hoodie: art(`<path d="M84 18C90 2 130 2 136 18L166 30L186 104L164 110L152 66V124H68V66L56 110L34 104L54 30Z" fill="#c8242c" stroke="#1f2860" stroke-width="4" stroke-linejoin="round"/><path d="M84 18C92 40 128 40 136 18C126 26 94 26 84 18Z" fill="#a81b23" stroke="#1f2860" stroke-width="3"/><path d="M84 92H136L144 114H76Z" fill="#a81b23" stroke="#1f2860" stroke-width="3"/>${dm(91, 46, 38)}`),
    helmet: art(`<path d="M44 78C40 26 88 10 116 12C156 14 176 44 174 74L206 84C206 92 196 94 176 92L128 90C126 112 104 124 84 120C66 116 48 102 44 78Z" fill="#1f2860" stroke="#12183f" stroke-width="4" stroke-linejoin="round"/><ellipse cx="94" cy="92" rx="15" ry="13" fill="#12183f"/>${dm(118, 30, 44)}`),
    socks: art(sock(40) + sock(118)),
    decal: art(`<rect x="52" y="6" width="116" height="118" fill="#fffdf6" stroke="#1f2860" stroke-width="4"/>${dm(64, 18, 92)}`)
  };

  /* ---------- mount ---------- */
  $('#app').innerHTML = header() + `<main id="main">${(P[page] || P.home)()}</main>` + footer();
  const mb = $('.menu-btn'), nav = $('#nav');
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); mb.textContent = o ? 'Close' : 'Menu'; });
  wireBoard();

  /* photo viewer: next, previous, swipe, arrow keys and zoom */
  const lb = $('.lb'), fr = $('.fr', lb), lim = $('img', lb); let set = [], at = 0, big = false, tx = null;
  const zoom = on => {
    if (on) { const w = lim.clientWidth * Math.max(1.9, fr.clientHeight / lim.clientHeight); lb.classList.add('big'); lim.style.width = w + 'px'; fr.scrollLeft = (fr.scrollWidth - fr.clientWidth) / 2; fr.scrollTop = (fr.scrollHeight - fr.clientHeight) / 2; }
    else { lb.classList.remove('big'); lim.style.width = ''; }
    big = on; $('[data-z]', lb).textContent = on ? 'Zoom out' : 'Zoom in';
  };
  const showPic = i => {
    at = (i + set.length) % set.length; const p = pic(set[at]); zoom(false);
    lim.width = p[1]; lim.height = p[2]; lim.src = `img/p/${p[0]}.webp`; lim.alt = p[3]; $('p', lb).textContent = p[3]; $('.ct', lb).textContent = set.length > 1 ? `${at + 1} of ${set.length}` : '';
    $$('[data-step]', lb).forEach(b => { b.hidden = set.length < 2; });
  };
  const closeLb = () => { zoom(false); lb.hidden = true; document.body.style.overflow = ''; if (lb._from) lb._from.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lb]');
    if (b) { set = uniq($$('[data-lb]').map(x => x.dataset.lb)); lb.hidden = false; lb._from = b; document.body.style.overflow = 'hidden'; showPic(set.indexOf(b.dataset.lb)); $('[data-x]', lb).focus(); return; }
    if (!e.target.closest('.lb')) return;
    const st = e.target.closest('[data-step]');
    if (st) showPic(at + +st.dataset.step); else if (e.target.closest('[data-x]')) closeLb(); else if (e.target.closest('[data-z]') || e.target === lim) zoom(!big); else if (e.target === fr && !big) closeLb();
  });
  fr.addEventListener('touchstart', e => { tx = !big && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  fr.addEventListener('touchend', e => { if (!tx || set.length < 2) return; const t = e.changedTouches[0], dx = t.clientX - tx[0], dy = t.clientY - tx[1]; tx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) showPic(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowRight' && set.length > 1 && !big) showPic(at + 1);
    else if (e.key === 'ArrowLeft' && set.length > 1 && !big) showPic(at - 1);
    else if (e.key === 'Tab') { const f = $$('button:not([hidden])', lb), n = f.indexOf(document.activeElement); e.preventDefault(); f[(n + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });

  /* history wall: tap a year, or slide */
  if (page === 'history') {
    const L = $('.long'), ps = $$('.pan', L), bs = $$('.yrs .chip'), x = p => p.offsetLeft - ps[0].offsetLeft; let want = -1; /* the year just tapped, until the wall is slid by hand */
    const mark = () => { let n = 0; ps.forEach((p, i) => { if (x(p) <= L.scrollLeft + 40) n = i; }); if (L.scrollLeft > 0 && L.scrollLeft + L.clientWidth >= L.scrollWidth - 4) n = ps.length - 1; if (want >= 0) n = want; bs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === n))); };
    bs.forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.pan, to = () => Math.min(x(ps[i]), L.scrollWidth - L.clientWidth); want = i; mark();
      L.scrollTo({ left: to(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => { if (want === i && Math.abs(L.scrollLeft - to()) > 12) L.scrollLeft = to(); }, 650); /* never leave the plate and the wall on different years */
    }));
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(t => L.addEventListener(t, () => { want = -1; }, { passive: true }));
    L.addEventListener('scroll', mark, { passive: true });
  }

  const first = s => esc(String(s || '').trim().split(' ')[0]) || 'Your player';
  if (page === 'tryouts') { wirePick($('#tryform')); wireForm('#tryform', v => [`${first(v.player)} is on Sam's list`, `Age ${esc(v.age)}. Sam would call to set an individual time at The Yard.`]); }
  if (page === 'coach') { wirePick($('#coachform')); wireForm('#coachform', v => [`Thanks, ${first(v.name)}`, 'Sam would call to talk through the team, the pay and practice time at The Yard.']); }
  if (page === 'contact') { wirePick($('#conform')); wireForm('#conform', v => [`Thanks, ${first(v.parent)}`, 'Sam or Barry would get back to you.']); }
  if (page === 'register') { wirePick($('#regform')); wireForm('#regform', (v, f) => [`${first(v.player)} is signed up for ${esc(v.team)}`, `${picked($('.pick', f))[0]}. The club would confirm the season fee and send the schedule.`]); }

  if (page === 'training') {
    const r = $('.rng'), row = (a, b, n, w) => `<div class="score"><div><span>${a}</span><b>${b}</b></div><div></div><div class="num fit${w ? ' w' : ''}">${n}</div></div>`;
    const calc = () => { const n = +r.value, m = 100 + 45 * n, w = 60 * n; $('.calc').innerHTML = row('Half hours', 'In a year', n) + row('Member', '$100 plus $45 each', money(m), 1) + row('Everyone else', '$60 each', money(w)); $('.verdict').textContent = m < w ? `The membership saves you ${money(w - m)} over the year.` : `The membership pays for itself at the seventh half hour. You are ${7 - n} away.`; };
    r.addEventListener('input', calc); calc();
    wirePick($('#rapform')); wireForm('#rapform', (v, f) => ['Your founding spot is held', `${picked($('.pick', f))[0]}, starting with ${first(v.player)}. Nothing is owed until 45 members have signed up.`]);
    const cf = $('#campform'), day = f => picked($('[data-n=day]', f)), hr = f => picked($('[data-n=hr]', f))[0];
    wirePick(cf, () => { const d = day(cf); $('.cn', cf).textContent = d.length; $('.csum', cf).textContent = d.length ? `${d.join(' and ')}, ${hr(cf)}` : 'Pick a day'; });
    wireForm('#campform', (v, f) => { const d = day(f); if (!d.length) { $('.csum', f).textContent = 'Pick Saturday, Sunday or both'; $('[data-n=day] button', f).focus(); return null; } return [`${first(v.player)} is on the camp list`, `${picked($('[data-n=grp]', f))[0]} group, ${d.join(' and ')}, ${hr(f)}. The club would call when the next dates are set.`]; });
  }

  if (page === 'players') {
    const st = { y: '', g: '' }, grp = p => /HP/.test(p.p) ? 'P' : p.p === 'C' ? 'C' : p.p === 'OF' ? 'O' : 'I';
    const draw = () => { const l = PL.filter(p => (!st.y || String(p.y) === st.y) && (!st.g || grp(p) === st.g)); $('.hooks').innerHTML = l.map(hook).join(''); $('.cnt').textContent = `${l.length} ${l.length === 1 ? 'player' : 'players'}`; };
    $$('.chips[data-k]').forEach(c => c.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; st[c.dataset.k] = b.dataset.v; $$('.chip', c).forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); })); draw();
  }

  if (page === 'alumni') {
    const LV = { D1: 'Division I', D2: 'Division II', D3: 'Division III', Juco: 'Junior college', NAIA: 'NAIA' }, st = { y: '', lim: 14 }, f = $('#college form'), ch = $('[data-k=cy]');
    ch.innerHTML = '<button class="chip" type="button" data-v="" aria-pressed="true">All years</button>' + uniq(COM.map(c => c.y)).map(y => `<button class="chip" type="button" data-v="${y}" aria-pressed="false">${y}</button>`).join('');
    const draw = () => {
      const s = f.s.value.trim().toLowerCase(), d = f.d.value;
      const l = COM.filter(c => (!st.y || c.y === +st.y) && (!d || c.d === d) && (!s || (c.n + ' ' + c.c).toLowerCase().includes(s))), n = uniq(l.map(c => c.n)).length;
      $('#college .cnt').textContent = l.length ? `${n} ${n === 1 ? 'player' : 'players'}, ${l.length} ${l.length === 1 ? 'commitment' : 'commitments'}` : 'Nobody matches that. Try another school.';
      $('.clist').innerHTML = l.slice(0, st.lim).map(c => `<li><b>${esc(c.c)}</b><span>${esc(c.n)}, ${c.p}, class of ${c.y}. ${LV[c.d]}.</span></li>`).join(''); $('.more').style.display = l.length > st.lim ? '' : 'none';
    };
    ch.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; st.y = b.dataset.v; st.lim = 14; $$('.chip', ch).forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); });
    f.addEventListener('submit', e => e.preventDefault());
    f.addEventListener('input', () => { st.lim = 14; draw(); }); $('.more').addEventListener('click', () => { st.lim += 30; draw(); }); draw();
  }

  if (page === 'gear') {
    const bag = [], total = () => money(bag.reduce((a, b) => a + b.p, 0));
    const draw = () => { $('.bag').innerHTML = bag.length ? bag.map((b, i) => `<li class="bi"><b>${b.t}</b><span>${money(b.p)}</span><button type="button" class="chip" data-rm="${i}">Remove</button></li>`).join('') : '<li><b>Nothing added yet</b></li>'; $('.tot').textContent = total(); };
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-add]'), r = e.target.closest('[data-rm]');
      if (a) { const c = a.closest('.gi'), g = D.gear.find(x => x.id === c.dataset.id), s = $('[data-s]', c), k = $('[data-c]', c); if (!$('.bag')) return; bag.push({ t: [g.n, k && k.value, s && s.value].filter(Boolean).join(', '), p: g.p }); a.textContent = 'Added'; setTimeout(() => { a.textContent = 'Add another'; }, 900); draw(); }
      if (r) { bag.splice(+r.dataset.rm, 1); draw(); }
    });
    const jc = $('[data-id=jersey] [data-c]'); jc.addEventListener('change', () => { $('.jc').setAttribute('fill', { Blue: '#2b57a8', Red: '#c8242c', White: '#fffdf6' }[jc.value]); $('.jc').nextElementSibling.setAttribute('fill', jc.value === 'White' ? '#c8242c' : '#fffdf6'); });
    $('.order').addEventListener('click', () => { if (!bag.length) { $('.bag b').textContent = 'Add something first'; return; } const t = total(), n = bag.length; $('#bag .wrap').innerHTML = '<h2>Your order</h2>' + doneHTML('Order saved', `${n} ${n === 1 ? 'item' : 'items'}, ${t} before fees.`); });
    draw();
  }

  /* land on #sign, #college and friends once the page is drawn */
  if (location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) requestAnimationFrame(() => el.scrollIntoView()); }
})();

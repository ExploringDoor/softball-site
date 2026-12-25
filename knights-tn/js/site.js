(() => {
const D = window.KN, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const q = k => new URLSearchParams(location.search).get(k);
const MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = s => { const [y, m, d] = s.split('-'); return `${MO[m - 1]} ${+d}, ${y}`; };
const nth = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const page = document.body.dataset.page;

/* ---------- shields ---------- */
const SH = 'M2 2H98V54C98 86 75 106 50 117C25 106 2 86 2 54Z';
// big league clubs: field, second color, how the shield is divided
const MLB = { ARI: ['Arizona Diamondbacks', '#A71930', '#E3D4AD', 'chev'], ATL: ['Atlanta Braves', '#13274F', '#CE1141', 'bend'], BAL: ['Baltimore Orioles', '#DF4601', '#151515', 'pale'], BOS: ['Boston Red Sox', '#BD3039', '#0C2340', 'chief'], CHC: ['Chicago Cubs', '#0E3386', '#CC3433', 'fess'], CWS: ['Chicago White Sox', '#1D1C1A', '#C4CED4', 'perb'], CIN: ['Cincinnati Reds', '#C6011F', '#FFFFFF', 'chief'], CLE: ['Cleveland Guardians', '#00385D', '#E50022', 'chev'], COL: ['Colorado Rockies', '#333366', '#C4CED4', 'chief'], DET: ['Detroit Tigers', '#0C2340', '#FA4616', 'pale'], HOU: ['Houston Astros', '#002D62', '#EB6E1F', 'perb'], KC: ['Kansas City Royals', '#004687', '#BD9B60', 'chief'], LAA: ['Los Angeles Angels', '#BA0021', '#003263', 'bend'], LAD: ['Los Angeles Dodgers', '#005A9C', '#FFFFFF', 'fess'], MIA: ['Miami Marlins', '#0092CC', '#151515', 'perp'], MIL: ['Milwaukee Brewers', '#12284B', '#FFC52F', 'chev'], MIN: ['Minnesota Twins', '#002B5C', '#D31145', 'perp'], NYM: ['New York Mets', '#002D72', '#FF5910', 'perb'], NYY: ['New York Yankees', '#0C2340', '#FFFFFF', 'pales'], OAK: ['Oakland Athletics', '#003831', '#EFB21E', 'bend'], PHI: ['Philadelphia Phillies', '#E81828', '#002D72', 'perb'], PIT: ['Pittsburgh Pirates', '#27251F', '#FDB827', 'fess'], SD: ['San Diego Padres', '#2F241D', '#FFC425', 'pales'], SEA: ['Seattle Mariners', '#0C2C56', '#0A8A86', 'bend'], STL: ['St. Louis Cardinals', '#C41E3A', '#0C2340', 'fess'], TB: ['Tampa Bay Rays', '#092C5C', '#8FBCE6', 'chief'], TEX: ['Texas Rangers', '#003278', '#C0111F', 'perp'], TOR: ['Toronto Blue Jays', '#134A8E', '#E8291C', 'chev'], WSH: ['Washington Nationals', '#AB0003', '#14225A', 'perp'] };
const DIV = { chev: 'M0 92L50 54L100 92V120L50 80L0 120Z', bend: 'M0 0H26L100 78V110L0 6Z', pale: 'M36 0H64V120H36Z', chief: 'M0 0H100V34H0Z', fess: 'M0 40H100V74H0Z', perb: 'M0 0H100L0 110Z', perp: 'M50 0H100V120H50Z', pales: 'M14 0H26V120H14ZM44 0H56V120H44ZM74 0H86V120H74Z', quar: 'M50 0H100V54H50ZM0 54H50V120H0Z', none: '' };
const STAR = 'M50 80L53.9 89.6L64.3 90.4L56.3 97L58.8 107.1L50 101.6L41.2 107.1L43.7 97L35.7 90.4L46.1 89.6Z';
// college colors live in data.js; a college we could not check gets a plain slate shield, never Knights colors
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c < .04 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const colr = c => D.colors[c] || ['#5B6670', '#97A1AA'];
const face = (a, b, d, inner = '', col = a) => `<svg class="sh" viewBox="-3 -3 106 125" aria-hidden="true"><g clip-path="url(#shc)"><rect width="100" height="120" fill="${a}"/><path d="${DIV[d]}" fill="${b}"/></g><path class="e" d="${SH}"/>${inner}</svg>`;
const num = (t, stroke, y = 68, fs) => `<text x="50" y="${y}" font-size="${fs || [0, 54, 50, 42, 34][Math.min(String(t).length, 4)]}" stroke="${stroke}">${t}</text>`;
const draftSh = (d, noNum, noStar) => { const [, a, b, v] = MLB[d.t]; return face(a, b, v, (d.m && !noStar ? `<path d="${STAR}" fill="#FFC629" stroke="${a}" stroke-width="5" paint-order="stroke"/>` : '') + (noNum ? '' : num(d.p || 'FA', a, d.m ? 64 : 70))); };
const kPath = (tx, ty, s) => `<g transform="translate(${tx} ${ty}) scale(${s})"><path fill="#fff" d="${D.k.outer}"/><path fill="#DD2B19" d="${D.k.red}"/></g>`;
const kShield = (w, st = '#fff') => `<svg viewBox="-60 -40 466 552" ${w ? `width="${w}"` : ''} aria-hidden="true" style="display:block"><path d="M-45 -28H391V230C391 372 286 460 173 504C60 460 -45 372 -45 230Z" fill="#111" stroke="${st}" stroke-width="20"/><g transform="translate(8 0)"><path fill="#fff" d="${D.k.outer}"/><path fill="#DD2B19" d="${D.k.red}"/></g></svg>`;
const LV = { National: ['#DD2B19', '#111', 'chief'], Scout: ['#111', '#DD2B19', 'chev'], Knights: ['#111', '#fff', 'chief'], Kentucky: ['#111', '#DD2B19', 'bend'], Academy: ['#DD2B19', '#111', 'quar'] };
const teamSh = t => { const [a, b, v] = LV[t.l]; return face(a, b, v, v === 'chief' ? kPath(39, 6, .065) + num(t.a, a === '#111' ? '#111' : '#8E1407', 88, 52) : t.a ? num(t.a, '#111', 68, 52) : kPath(21, 22, .165)); };
const colSh = (c, n) => { const [a, b] = colr(c); return face(a, b, 'chief', n === '' ? '' : num(n, lum(a) > .3 ? '#151515' : a, 83, 46)); };
const port = (img, alt, c, txt) => { const [a, b] = c ? colr(c) : ['#DD2B19', '#151515']; return `<span class="ps"><span class="in" style="background:${a}"><img src="img/p/${img}.webp" alt="${esc(alt)}" width="480" height="480" loading="lazy"><span class="bw"><span class="bs" style="background:${b};color:${lum(b) > .3 ? (lum(a) < .2 ? a : '#151515') : '#fff'}"><b>${txt || ''}</b></span></span></span></span>`; };
const numSh = n => face('#111', '#DD2B19', 'chief', n === '' ? kPath(30, 42, .115) : num(n, '#111', 86, 50));
const openSh = t => `<svg class="sh" viewBox="-3 -3 106 125" aria-hidden="true"><path d="${SH}" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="8 6"/>${t ? `<text x="50" y="62" font-size="27" style="fill:currentColor;stroke:none">${t}</text>` : ''}</svg>`;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="shc"><path d="${SH}"/></clipPath><clipPath id="shb" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .00847458)" d="M0 0H100V54C100 87 76 107 50 118C24 107 0 87 0 54Z"/></clipPath></defs></svg>`);

/* ---------- frame ---------- */
const NAV = [['teams', 'Teams'], ['players', 'Players'], ['commits', 'Commits'], ['wall', 'The wall'], ['colleges', 'Colleges'], ['titles', 'Titles'], ['tryouts', 'Tryouts']];
const MORE = [['schedule', 'Schedule'], ['tournaments', 'Tournaments'], ['coaches', 'Coaches'], ['about', 'About'], ['news', 'News'], ['photos', 'Photos'], ['register', 'Register'], ['contact', 'Contact']];
const lk = ([h, t]) => `<a href="${h}.html"${page === h ? ' aria-current="page"' : ''}>${t}</a>`;
const TEL = `<a class="lk nb1" href="tel:+16412109070">${D.club.phone}</a>`;
const brand = `<a class="brand" href="index.html" aria-label="Knights Baseball home">${kShield('', '#111')}<span>Knights Baseball<small>Nashville, Tennessee</small></span></a>`;
const frame = main => {
  document.body.insertAdjacentHTML('beforeend', `<a class="skip" href="#m">Skip to content</a>
  <header class="hd"><div class="w">${brand}<nav aria-label="Main">${NAV.map(lk).join('')}</nav><button class="mb" id="mo">Menu</button></div></header>
  <dialog class="menu" id="menu" aria-label="Menu"><div class="top"><b style="font:800 29px/1 var(--disp)">Knights Baseball</b><button class="x">Close</button></div><ul><li class="big">${NAV.map(lk).join('')}</li><li class="sm">${MORE.map(lk).join('')}<a href="${D.club.store}">Team store</a><a href="${D.club.fb}">Facebook</a></li></ul></dialog>
  <main id="m">${main}</main>
  <footer><div class="w"><a class="brand" href="index.html" aria-label="Home">${kShield('', '#fff')}</a><nav aria-label="Footer">${[NAV[6], MORE[7], MORE[4]].map(lk).join('')}<a href="${D.club.store}">Team store</a><a href="${D.club.fb}">Facebook</a><a href="${D.club.ig}">Instagram</a><a href="${D.club.x}">X</a></nav><span><a href="tel:+16412109070">${D.club.phone}</a></span><p class="s">Sample site built for Knights Baseball by Main Line Web Design. Not the club's official site.</p></div></footer>
  <dialog class="sheet" id="sheet" aria-label="Knight"></dialog><dialog class="lb" id="lb" aria-label="Photo"></dialog>`);
  const m = $('#menu'); $('#mo').onclick = () => m.showModal(); $('.x', m).onclick = () => m.close();
};
// a row of shields hanging from the header; each page hangs its own
const val = a => `<div class="val" aria-hidden="true">${Array.from({ length: Math.ceil((innerWidth + 120) / 60) }, (_, i) => a[i % a.length]).join('')}</div>`;
const top = (h, p, v, x = '', cls = '') => `${v ? val(v) : ''}<div class="pt ${cls}"><div class="w"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}${x}</div></div>`;
const topS = (sh, h, p, x = '', cls = '') => `<div class="pt ${cls}"><div class="w pl-h sd"><div class="sv">${sh}</div><div><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}${x}</div></div></div>`;

/* ---------- draft sheet ---------- */
const RD = r => r === 'FA' ? 'Signed as a free agent' : r === '1S' ? 'First round, supplemental' : /^CB/.test(r) ? `Competitive balance round ${r.slice(3)}` : `${nth(+r)} round`;
let list = D.draft, at = 0;
const openD = (i, l = D.draft) => {
  list = l; at = (i + l.length) % l.length; const d = l[at], s = $('#sheet');
  s.innerHTML = `<div class="bd"><div>${draftSh(d)}</div><div><h3>${esc(d.n)}</h3><p><b>${MLB[d.t][0]}</b>, ${d.y}</p><p>${RD(d.r)}${d.p ? `, pick ${d.p}` : ''}, out of ${esc(d.f)}</p>${d.m ? `<p class="st">Reached the majors ${day(d.m)}.</p>` : ''}${d.a ? `<p>${d.a}</p>` : ''}</div></div><div class="ft"><button data-a="-1">Previous</button><button data-a="1">Next</button><button data-a="0">Close</button></div>`;
  if (!s.open) s.showModal();
  s.onclick = e => { const b = e.target.closest('[data-a]'); if (e.target === s || (b && b.dataset.a === '0')) s.close(); else if (b) openD(at + +b.dataset.a, list); };
};
const pickOf = n => D.draft.find(d => d.n === n);
const dLabel = d => `${esc(d.n)}, ${MLB[d.t][0]}, ${d.p ? 'pick ' + d.p : 'free agent'}, ${d.y}`;
const pickBtn = (n, cap = '') => { const d = pickOf(n); return `<button class="pk" data-pick="${D.draft.indexOf(d)}" aria-label="${dLabel(d)}"><span class="f">${draftSh(d)}</span>${cap}</button>`; };
const best = [...D.draft].sort((a, b) => (b.m ? 1 : 0) - (a.m ? 1 : 0) || (a.p || 9999) - (b.p || 9999));
const fam = t => { const h = MLB[t][1], [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return r > 150 ? (g > 60 ? 'o' : 'r') : b > 100 ? 'b' : b > 60 ? 'n' : 'k'; };
// half width of the big K shield (as a share of its own width) at a given share of its height
const kHalf = f => {
  const y = f * 552 - 40; if (y < -38 || y > 514) return 0; if (y <= 230) return 228 / 466;
  let lo = 0, hi = 1; const at = (t, a, b, c, d) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
  for (let i = 0; i < 20; i++) { const t = (lo + hi) / 2; if (at(t, 230, 372, 460, 504) < y) lo = t; else hi = t; }
  return (at(lo, 391, 391, 286, 173) - 163) / 466;
};
/* The wall behind the K. Every shield is a real player, the ones cut by the edge or the K included.
   A pick number or star is drawn only where the whole of it can be seen. */
function wall(el) {
  const W = el.clientWidth, ROWS = 5; if (!W || el._w === W) return; el._w = W;
  const cols = Math.min(13, Math.max(5, Math.round(W / (W < 700 ? 75 : 97)))), sw = W / cols, u = sw / 106, rp = sw * .885;
  const kw = sw * (W < 700 ? 2.22 : 2.58), kh = kw * 552 / 466, H = Math.round((ROWS - 1) * rp + sw * 1.02), kx = W / 2, ky = Math.max((H - kh) / 2, sw * .87); el.style.height = H + 'px';
  const underK = (x0, x1, y) => { const h = kHalf((y - ky) / kh) * kw; return h > 0 && x1 > kx - h && x0 < kx + h; };
  const clear = (s, bx) => {
    const x0 = s.x + (bx[0] + 3) * u, x1 = s.x + (bx[1] + 3) * u; if (x0 < 3 || x1 > W - 3) return false;
    for (let i = 0; i <= 6; i++) { const y = s.y + (bx[2] + 3 + (bx[3] - bx[2]) * i / 6) * u; if (y < 2 || y > H || underK(x0 - 2, x1 + 2, y)) return false; }
    return true;
  };
  const nb = n => [50 - n * 12 - 8, 50 + n * 12 + 8, 30, 73], dig = d => d.p ? String(d.p).length : 2, slots = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c <= cols; c++) {
    const s = { r, c, x: c * sw - (r % 2 ? sw / 2 : 0), y: r * rp - sw * .2 }; if (s.x >= W - 2) continue;
    const seen = [[6, 6], [94, 6], [50, 6], [5, 40], [95, 40], [10, 74], [90, 74], [28, 98], [72, 98], [50, 112]].filter(([a, b]) => { const px = s.x + (a + 3) * u, py = s.y + (b + 3) * u; return px > 0 && px < W && py > 0 && !underK(px, px, py); }).length;
    if (seen > 1) { s.cap = [3, 2, 1].find(n => clear(s, nb(n))) || 0; s.star = clear(s, [33, 67, 76, 108]); slots.push(s); }
  }
  // tight spots beside the K choose first, so a short number always lands where only a short number fits
  const n = slots.filter(s => s.cap > 1).length, first = best.slice(0, n), rest = best.slice(n), got = {};
  [...slots].sort((a, b) => (a.cap === 2 ? 0 : a.star ? 2 : 1) - (b.cap === 2 ? 0 : b.star ? 2 : 1)).forEach(s => {
    const pool = s.cap > 1 || !rest.length ? first : rest; if (!pool.length) return; const o = s.r % 2 ? -1 : 0;
    const near = [[0, -1], [0, 1], [-1, o], [-1, o + 1], [1, o], [1, o + 1]].map(([r, c]) => got[(s.r + r) + '_' + (s.c + c)]).filter(Boolean);
    const go = (s.r * 5 + s.c * 3) % Math.min(9, pool.length), all = [...pool.slice(go), ...pool.slice(0, go)], fit = all.filter(d => dig(d) <= s.cap && (s.star || !d.m)), ord = fit.length ? fit : all.filter(d => !d.m).length ? all.filter(d => !d.m) : all;
    s.d = ord.find(p => !near.some(n => fam(n.t) === fam(p.t))) || ord.find(p => !near.some(n => n.t === p.t)) || ord[0];
    pool.splice(pool.indexOf(s.d), 1); got[s.r + '_' + s.c] = s.d;
  });
  el.innerHTML = slots.filter(s => s.d).map(s => {
    const d = s.d, num = dig(d) <= s.cap;
    return `<button style="left:${s.x.toFixed(1)}px;top:${s.y.toFixed(1)}px;width:${sw.toFixed(2)}px;z-index:${20 - s.r}" data-d="${D.draft.indexOf(d)}" aria-label="${dLabel(d)}">${draftSh(d, !num, !num || !s.star)}</button>`;
  }).join('') + `<div class="k" style="top:${ky.toFixed(1)}px">${kShield(kw)}</div>`;
}

/* ---------- shared pieces ---------- */
const sz = i => D.sizes['team/' + i] || [1200, 800];
const pic = (i, alt, lazy = 1) => { const [w, h] = sz(i); return `<button class="im" data-lb="img/team/${i}.webp" data-c="${esc(alt)}" aria-label="Open photo: ${esc(alt)}"><img src="img/team/${i}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}></button>`; };
const fod = (f, cap, sizes, cls = '', eager = 0) => `<button class="${cls}" data-lb="img/fod/${f}.webp" data-c="${esc(cap)}. Field of Dreams, 2022" aria-label="Open photo: ${esc(cap)}"><img src="img/fod/${f}-sm.webp" srcset="img/fod/${f}-sm.webp 900w, img/fod/${f}.webp 1600w" sizes="${sizes}" width="1600" height="1067" alt="${esc(cap)}"${eager ? '' : ' loading="lazy"'}><span>${cap}</span></button>`;
const banner = (b, wide) => { const t = D.teams.find(t => t.n === b.t) || { a: parseInt(b.t), l: 'Knights' }; return `<figure class="bn${wide ? ' wide' : ''}">${b.i ? pic(b.i, `Knights ${b.t}, ${b.e}, ${b.d.slice(0, 4)}`) : `<div class="shs" aria-hidden="true">${teamSh(t)}</div>`}<figcaption><h3>Knights ${b.t}</h3><p><b>${b.e}${b.w ? ' champions' : ''}${/^\d-\d$/.test(b.r) ? `, ${b.r}` : ''}</b></p>${b.x ? `<p>${b.x}</p>` : ''}<p class="dt">Posted ${day(b.d)}</p></figcaption></figure>`; };
const commitOf = n => D.commits.find(c => slug(c.n) === slug(n));
const said = n => Object.values(D.extra).flat().find(e => slug(e[0]) === slug(n)); // announced, college not spelled out by the club
// the position the club announced comes first, then anything else its roster lists
const posOf = (n, ros) => {
  const c = commitOf(n), r = ros ? ros.split(', ') : []; if (!c || !c.p) return ros;
  const inf = r.filter(x => /^(1B|2B|3B|SS)$/.test(x)), h = c.p.split(', '), out = h.map(x => x === 'INF' && inf.length ? `INF (${inf.join(', ')})` : x);
  r.forEach(x => { if (h.includes(x) || (x === 'P' && h.some(y => /P$/.test(y))) || (h.includes('INF') && inf.includes(x))) return; out.push(x); });
  return out.join(', ');
};
const players = (() => { const m = new Map(); D.teams.forEach(t => (D.ros[t.s] || []).forEach(r => { if (t.a && t.a < 15 || r[3] > 2029 || r[3] < 2027 || /\.$/.test(r[0])) return; const s = slug(r[0]); if (s === 'cade-manley') return; if (!m.has(s)) m.set(s, { s, n: r[0], no: r[1], pos: posOf(r[0], r[2]), y: r[3], ht: r[4], bt: r[5], t }); })); return [...m.values()]; })();
const yy = y => "'" + String(y).slice(2);
const redSh = t => face('#DD2B19', '#111', 'chief', num(t, '#8E1407', 84, 46));
const blkSh = t => face('#111', '#fff', 'chief', num(t, '#111', 84, 46));
const card = (s, sh, n, lines) => { const on = players.some(p => p.s === s), inn = `<span class="f">${sh}</span><b class="nm">${esc(n)}</b>${lines.filter(Boolean).map(l => `<span class="sb">${l}</span>`).join('')}`; return `<li>${on ? `<a href="player.html?p=${s}">${inn}</a>` : inn}</li>`; };
const commitCard = c => { const s = slug(c.n); return card(s, D.port.includes(s) ? port(s, c.n, c.c, yy(c.y)) : colSh(c.c, yy(c.y)), c.n, [`<b>${esc(c.c)}</b>`, [c.p, c.h].filter(Boolean).join(', ')]); };
const saidCard = (e, y) => { const s = slug(e[0]); return card(s, D.port.includes(s) ? port(s, e[0], '', yy(y)) : redSh(yy(y)), e[0], ['<b>Committed</b>', e[1]]); };
const and = a => a.join(', ').replace(/, ([^,]*)$/, ' and $1');
const lvl = y => 2027 - y + 18;
const okForm = (f, msg) => f.addEventListener('submit', e => { e.preventDefault(); const d = document.createElement('div'); d.className = 'ok'; d.tabIndex = -1; d.innerHTML = msg(new FormData(f)); f.replaceWith(d); d.focus(); d.scrollIntoView({ block: 'center' }); });
const YR = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036];
const people = `<div class="g2"><label>Player's first and last name<input name="player" required autocomplete="off"></label><label>Graduation year<select name="yr" required><option value="">Choose</option>${YR.map(y => `<option>${y}</option>`).join('')}</select></label></div><div class="g2"><label>Positions<input name="pos" placeholder="SS, RHP"></label><label>Bats and throws<select name="bt"><option>Right, right</option><option>Left, right</option><option>Left, left</option><option>Right, left</option><option>Switch, right</option></select></label></div><div class="g2"><label>Parent's name<input name="parent" required autocomplete="off"></label><label>Parent's phone or email<input name="contact" required autocomplete="off"></label></div>`;
const SAMPLE = '<p class="note">Sample form. Nothing you type here is sent.</p>';
const listForm = btn => `<form class="f" id="f">${people}<label>Anything a coach should know?<textarea name="n" rows="3"></textarea></label><button class="btn ${btn}" style="justify-self:start">Put him on the list</button>${SAMPLE}</form>`;
const listOk = () => okForm($('#f'), d => `<h3>${esc(d.get('player'))} is on the list</h3><p>Class of ${esc(d.get('yr'))}, ${lvl(+d.get('yr'))}U this season. This is a sample site, so nothing was sent.</p>`);

/* ---------- pages ---------- */
const P = {};
P.home = () => {
  const w27 = D.commits.filter(c => c.y === 2027 && D.port.includes(slug(c.n))), top6 = ['Vanderbilt University', 'Belmont University', 'Columbia State Community College', 'Volunteer State Community College', 'University of Tennessee', 'Freed Hardeman University'].map(n => D.cols.find(c => c.c === n));
  frame(`<div class="wall" id="wall" role="group" aria-label="Knights drafted or signed by big league clubs"></div>
  <div class="hero"><div class="w"><h1>Every shield is a Knight who got the call.</h1><div><p class="w1">Travel baseball in Nashville, Tennessee since 2002, 9U to 18U.</p><p>The number is his pick. A gold star means he reached the majors. Tap one.</p><a class="btn wh" href="wall.html">See all ${D.draft.length} of them</a></div></div></div>
  <section class="bk"><div class="w"><h2>What year does he graduate?</h2><div class="chips yrs" id="yr">${YR.map(y => `<button data-y="${y}">${y}</button>`).join('')}</div><div class="ans" id="ans" aria-live="polite"></div></div></section>
  <section><div class="w"><h2>Four more banners since June</h2><p class="lead">14U, 15U and 13U National have all won tournaments this summer and fall.</p><div class="bg">${banner(D.ban[0], 1)}</div><div class="bg t3">${D.ban.slice(1, 4).map(b => banner(b)).join('')}</div><p style="margin:24px 0 0"><a class="lk" href="titles.html">Every finish since 2002</a></p></div></section>
  <section class="bk fd22">${fod('if-you-build-it', 'Waiting to hit, with the barn behind', '100vw', 'fw')}<div class="w"><h2>The Knights at the Field of Dreams, 2022</h2></div><div class="sw">${[['swing', 'Through the ball'], ['lead-off-first', 'Taking a lead'], ['night-mound', 'A visit to the mound under the lights'], ['huddle', 'Before the game']].map(f => fod(f[0], f[1], '(max-width:700px) 80vw, 400px')).join('')}</div><div class="w"><a class="lk" href="photos.html">More from that trip</a></div></section>
  <section class="ch"><div class="w"><h2>Where the class of 2027 is going</h2><ul class="sg p12">${w27.map(commitCard).join('')}</ul><p style="margin:28px 0 0"><a class="btn" href="commits.html">All the commitments</a></p></div></section>
  <section class="rd"><div class="w"><h2>Which college did he pick?</h2><p class="lead">The club's signee list covers ${D.cols.length} colleges and more than 600 names. Type a college, or a player you remember.</p>${finder()}<ul class="sg cl six">${top6.map(topCol).join('')}</ul></div></section>
  <section><div class="w two"><div><h2 style="margin-bottom:22px">Two shields from the wall coach here now</h2><div class="cb"><div>${pickBtn('Alex Junior')}</div><p><b>Alex Junior</b>, a Yankees pick in 2018, is head coach of 15U Scout.</p></div><div class="cb"><div>${pickBtn('Blaine McIntosh')}</div><p><b>Blaine McIntosh</b>, a Mets pick in 2019, coaches with 13U Scout.</p></div><a class="lk" href="coaches.html">The whole coaching list</a></div>
  <div><h2 style="margin-bottom:14px">Bring your team to Nashville in May</h2><div class="ages">${TOUR.map(t => teamSh({ a: parseInt(t.a), l: 'National' })).join('')}</div><p>Last May the club listed five tournaments, run with 2D Sports: Nashville Classics for 13U through 16U and an 18U Classic at Cumberland University.</p><p style="margin:20px 0 0"><a class="btn rd" href="tournaments.html#ask">Ask about 2027</a></p></div></div></section>`);
  const go = () => wall($('#wall')); go(); addEventListener('resize', go);
  $('#wall').onclick = e => { const b = e.target.closest('[data-d]'); if (b) openD(best.indexOf(D.draft[+b.dataset.d]), best); };
  bindFinder();
  const show = y => {
    $$('#yr button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.y === y)); const a = lvl(y), t = D.teams.filter(t => t.a === a);
    $('#ans').innerHTML = `<div>${teamSh({ a, l: 'National' })}</div><div><h3>He plays ${a}U this season</h3>${t.length ? `<p class="tl">In 2026 that age had ${t.map(x => `<a class="lk" href="team.html?t=${x.s}">${x.n}${x.g ? ' ' + x.g.slice(-4) : ''}</a>`).join('')}</p>` : `<p>The club did not list an ${a}U team in 2026. Call about this age: ${TEL}</p>`}<p>${a >= 13 ? 'Tryouts for 2026/27 closed on August 2. ' : ''}<a class="lk" href="tryouts.html?y=${y}">Get on the list for the next one</a></p></div>`;
  };
  $('#yr').onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.y); }; show(2030);
};
// Dates: knightsbaseballtn.com/tournaments/ and the 2D Sports event pages it links to. For 16U and 18U the club page prints May 22-25; the 2D page and the club's own team schedules print May 23-25, used here.
const TOUR = [{ a: '13U', n: '13U Nashville Classic', d: 'May 15 to 17, 2026', c: 'Nashville', f: '$750 to $950' }, { a: '14U', n: '14U Nashville Classic', d: 'May 15 to 17, 2026', c: 'Nashville', f: '$750 to $950' }, { a: '15U', n: '15U Nashville Classic', d: 'May 28 to 31, 2026', c: 'Nashville', f: '' }, { a: '16U', n: '16U Nashville Classic', d: 'May 23 to 25, 2026', c: 'Nashville', f: '$1,095' }, { a: '18U', n: '18U Cumberland University Classic', d: 'May 23 to 25, 2026', c: 'Cumberland University', f: '$1,095' }];

P.wall = () => {
  const F = { all: ['All', () => 1], m: ['Reached the majors', d => d.m], t: ['First 100 picks', d => d.p && d.p <= 100], hs: ['Out of high school', d => /HS|Baylor School|Academy/.test(d.f)], c: ['Since 2020', d => d.y >= 2020] };
  frame(top('The wall', `${D.draft.length} Knights drafted or signed by big league clubs since 2006. ${D.draft.filter(d => d.m).length} of them have played in the majors.`, ['ATL', 'LAD', 'CWS', 'SD', 'PHI', 'KC', 'SEA', 'DET', 'COL', 'NYY', 'STL', 'OAK'].map(t => face(MLB[t][1], MLB[t][2], MLB[t][3]))) + `<section class="ti"><div class="w"><div class="chips one" id="f">${Object.entries(F).map(([k, v]) => `<button data-f="${k}" aria-pressed="${k === 'all'}">${v[0]} ${D.draft.filter(v[1]).length}</button>`).join('')}</div><div class="so" id="o" role="group" aria-label="Order"><button data-o="p" aria-pressed="true">By pick</button><button data-o="y" aria-pressed="false">Newest first</button></div><ul class="sg wl" id="g"></ul><p class="note" style="margin-top:34px">Names from the club's pro signee list and its 2026 draft posts. Rounds, picks and debut dates checked against Major League Baseball's draft records. A star marks a big league debut. FA means he signed as a free agent.</p></div></section>`);
  let f = 'all', o = 'p', cur = [];
  const draw = () => { cur = D.draft.filter(F[f][1]).sort((a, b) => o === 'p' ? (a.p || 9999) - (b.p || 9999) : b.y - a.y || (a.p || 9999) - (b.p || 9999)); $('#g').innerHTML = cur.map((d, i) => `<li><button class="o" data-i="${i}"><span class="f">${draftSh(d)}</span><b class="nm">${esc(d.n)}</b><span class="sb">${MLB[d.t][0].replace(/^(Arizona|Atlanta|Baltimore|Boston|Chicago|Cincinnati|Cleveland|Colorado|Detroit|Houston|Kansas City|Los Angeles|Miami|Milwaukee|Minnesota|New York|Oakland|Philadelphia|Pittsburgh|San Diego|Seattle|St\. Louis|Tampa Bay|Texas|Toronto|Washington) /, '')}, ${d.y}</span></button></li>`).join('') + (f === 'all' ? `<li><a href="tryouts.html"><span class="f">${openSh()}</span><b class="nm">This one is open</b><span class="sb">Tryouts</span></a></li>` : ''); };
  const pick = (id, set) => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', $(id)).forEach(x => x.setAttribute('aria-pressed', x === b)); set(b); draw(); };
  pick('#f', b => f = b.dataset.f); pick('#o', b => o = b.dataset.o); $('#g').onclick = e => { const b = e.target.closest('[data-i]'); if (b) openD(+b.dataset.i, cur); }; draw();
};

/* college finder */
const ALIAS = { mtsu: 'middle tennessee', vandy: 'vanderbilt', ut: 'university of tennessee', utk: 'university of tennessee', apsu: 'austin peay', siu: 'southern illinois', lsu: 'louisiana state', wku: 'western kentucky', uk: 'university of kentucky', etsu: 'east tennessee', ole: 'university of mississippi', 'ole miss': 'university of mississippi', bama: 'university of alabama', ucf: 'central florida', fhu: 'freed', lmu: 'lincoln memorial', 'vol state': 'volunteer state', una: 'north alabama', cbu: 'christian brothers', eku: 'eastern kentucky', ttu: 'tennessee tech', usna: 'naval', navy: 'naval' };
const shortC = c => c.replace(/ (State University)$/, ' State').replace(/ (University|Community College)$/, '').replace('University of ', '');
const topCol = c => `<li><a href="colleges.html?c=${slug(c.c)}" data-col="${esc(c.c)}"><span class="f">${colSh(c.c, c.k.length)}</span><b class="nm">${shortC(c.c)}</b></a></li>`;
const field = '<div class="fd"><label class="vh" for="cq">College or player name</label><input id="cq" type="search" placeholder="Vanderbilt, MTSU, a last name" autocomplete="off"></div>';
const finder = () => `${field}<ul class="res" id="cr" aria-live="polite" style="margin-bottom:26px"></ul>`;
const colRow = (c, hit, open) => `<li id="${slug(c.c)}"><details${open ? ' open' : ''}><summary><span class="m">${colSh(c.c, '')}</span><span>${esc(c.c)}</span><i>${c.k.length}</i></summary><ul>${[...c.k].sort((a, b) => a[0].split(' ').pop() < b[0].split(' ').pop() ? -1 : 1).map(k => `<li${hit && k[0].toLowerCase().includes(hit) ? ' style="font-weight:700"' : ''}>${esc(k[0])}${k[1] ? ` <small>also ${esc(k[1])}</small>` : ''}</li>`).join('')}</ul></details></li>`;
const search = v => { v = v.trim().toLowerCase(); const a = ALIAS[v] || v; const byC = D.cols.filter(c => c.c.toLowerCase().includes(a)), byN = v.length > 2 ? D.cols.filter(c => !byC.includes(c) && c.k.some(k => k[0].toLowerCase().includes(v))) : []; return [byC.sort((x, y) => y.k.length - x.k.length), byN, v]; };
const hits = v => { const [c, n, h] = search(v); return [...c.map((x, j) => colRow(x, h, j === 0 && c.length < 4)), ...n.map(x => colRow(x, h, n.length < 5))]; };
const none = v => `<li style="padding:14px 0">Nobody on the club's list matches "${esc(v)}".</li>`;
const bindFinder = () => { const i = $('#cq'), r = $('#cr'); i.oninput = () => { const v = i.value; r.innerHTML = v.trim().length < 2 ? '' : hits(v).slice(0, 8).join('') || none(v); }; };
P.colleges = () => {
  const key = c => c.c.replace(/^(University|College) of /, ''), big = [...D.cols].sort((a, b) => b.k.length - a.k.length || (key(a) < key(b) ? -1 : 1)), az = [...D.cols].sort((a, b) => key(a) < key(b) ? -1 : 1), front = big.filter(c => c.k.length > 10);
  frame(top('Where they played in college', `${D.cols.length} colleges and more than 600 names, from the club's own signee list.`, null) + `<section class="ti"><div class="w"><h2>The ${front.length} that took the most Knights</h2><p class="lead">The number is how many signed there. Tap one to see who.</p><ul class="sg cb6" id="tp">${front.map(topCol).join('')}</ul></div></section>
  <section class="ch pl" id="find"><div class="w"><h2>Find a college or a player</h2>${field}<div class="so" id="so" role="group" aria-label="Order" style="margin-top:18px"><button data-s="a" aria-pressed="true">A to Z</button><button data-s="n" aria-pressed="false">Most Knights</button></div><p style="margin:14px 0 0"><button class="lk tx" id="cl" hidden>Back to the full list</button></p><div class="r2" id="cr" aria-live="polite"></div><p style="margin:24px 0 0"><button class="btn" id="all">Show all ${D.cols.length}</button></p></div></section>`);
  let s = 'a', all = false; const i = $('#cq');
  const cols2 = l => { const h = Math.ceil(l.length / 2); return [l.slice(0, h), l.slice(h)].map(x => `<ul class="res">${x.join('')}</ul>`).join(''); };
  const draw = () => {
    const v = i.value, r = $('#cr'), many = v.trim().length > 1; $('#so').hidden = many; $('#cl').hidden = !many; $('#all').hidden = many || all;
    if (many) { const l = hits(v); r.innerHTML = l.length > 1 ? cols2(l) : `<ul class="res">${l.join('') || none(v)}</ul>`; return; }
    let last = ''; const src = s === 'a' ? az : big;
    r.innerHTML = cols2((all ? src : src.slice(0, 20)).map(c => { const L = key(c)[0]; let h = ''; if (s === 'a' && L !== last) { h = `<li class="lt">${L}</li>`; last = L; } return h + colRow(c, '', false); }));
  };
  const go = n => { i.value = n; draw(); $('#find').scrollIntoView({ block: 'start' }); };
  i.oninput = draw; $('#cl').onclick = () => { i.value = ''; draw(); }; $('#all').onclick = () => { all = true; draw(); };
  $('#so').onclick = e => { const b = e.target.closest('button'); if (!b) return; s = b.dataset.s; $$('#so button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#tp').onclick = e => { const a = e.target.closest('[data-col]'); if (a) { e.preventDefault(); go(a.dataset.col); } };
  draw(); const want = D.cols.find(c => slug(c.c) === q('c')); if (want) go(want.c);
};

P.commits = () => {
  const grp = y => D.commits.filter(c => c.y === y), sec = (y, cl) => `<section class="${cl}"><div class="w"><h2>Class of ${y}</h2><ul class="sg">${grp(y).map(commitCard).join('')}${(D.extra[y] || []).map(e => saidCard(e, y)).join('')}</ul></div></section>`;
  const c = [...new Set(D.commits.map(c => c.c))];
  frame(top('Committed', 'College commitments the club has announced for the classes of 2026, 2027 and 2028.', c.map(x => colSh(x, yy(D.commits.find(k => k.c === x).y)))) + sec(2027, 'ti') + sec(2028, 'ch') + sec(2026, '') + `<section class="rd"><div class="w"><h2>And everyone before them</h2><p class="lead">Look up any college and see which Knights signed there.</p><a class="btn wh" href="colleges.html">Search the signee list</a></div></section>`);
};

P.players = () => {
  const pos = [['', 'Any position', /^/], ['P', 'Pitcher', /\b(RHP|LHP|P)\b/], ['C', 'Catcher', /\bC\b/], ['IF', 'Infield', /\b(INF|1B|2B|3B|SS)\b/], ['OF', 'Outfield', /\bOF\b/]], inp = (p, k) => pos.find(x => x[0] === k)[2].test(p.pos);
  frame(top('Players', 'For college coaches. High school age players from the 2026 rosters, 15U and up, classes of 2027 to 2029.', best.filter(d => d.p).slice(0, 34).map(d => draftSh(d))) + `<section class="ti"><div class="w"><div class="chips one" id="y"><button data-y="0" aria-pressed="false">All</button>${[2027, 2028, 2029].map(y => `<button data-y="${y}" aria-pressed="${y === 2027}">${y}</button>`).join('')}<button id="un" aria-pressed="false">Uncommitted only</button></div><div class="chips one" id="p">${pos.map(([k, t]) => `<button data-p="${k}" aria-pressed="${!k}">${t}</button>`).join('')}</div><p id="ct" aria-live="polite" style="margin:0"></p><ul class="sg six" id="g"></ul><p style="margin:30px 0 0" class="noprint"><button class="btn" id="pr">Print this list</button></p></div></section>`);
  let y = 2027, k = '', u = false; const has = p => D.port.includes(p.s);
  const draw = () => { const l = players.filter(p => (!y || p.y === y) && inp(p, k) && !(u && (commitOf(p.n) || said(p.n)))).sort((a, b) => has(b) - has(a) || a.y - b.y || (a.n.split(' ').pop() < b.n.split(' ').pop() ? -1 : 1)); $('#ct').textContent = `${l.length} player${l.length === 1 ? '' : 's'}${k ? '. Players with no position listed by the club are left out.' : ''}`; $('#g').innerHTML = l.map(p => { const c = commitOf(p.n); return card(p.s, has(p) ? port(p.s, p.n, c && c.c, p.no ? p.no : yy(p.y)) : numSh(p.no), p.n, [p.pos || p.t.n, c ? `<b>${esc(c.c)}</b>` : said(p.n) ? '<b>Committed</b>' : 'Class of ' + p.y]); }).join(''); };
  $('#y').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'un') { u = !u; b.setAttribute('aria-pressed', u); } else { y = +b.dataset.y; $$('#y [data-y]').forEach(x => x.setAttribute('aria-pressed', x === b)); } draw(); };
  $('#p').onclick = e => { const b = e.target.closest('button'); if (!b) return; k = b.dataset.p; $$('#p button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); };
  $('#pr').onclick = () => print(); draw();
};
const evDate = a => { const [m, d] = a.split('-').map(Number); return `${MO[m - 1]} ${d}`; };
const evLi = (e, tags) => { const [n, d] = e[1].split('-').map(Number), [m] = e[0].split('-').map(Number); return `<li><span class="d">${evDate(e[0])}<small>to ${m === n ? d : MO[n - 1] + ' ' + d}</small></span><span><b>${e[2]}</b><span class="c${/TN$/.test(e[3]) ? '' : ' aw'}">${e[3]}</span>${tags ? `<span class="tags">${tags.map(t => `<i>${t}</i>`).join('')}</span>` : ''}</span></li>`; };
P.player = () => {
  const p = players.find(x => x.s === q('p')) || players.find(x => x.s === 'myles-cox'), c = commitOf(p.n), im = D.port.includes(p.s), sc = D.sched[p.t.s];
  document.title = `${p.n} | Knights Baseball`; const sub = encodeURIComponent(`${p.n}, class of ${p.y}`);
  const mates = players.filter(x => x.t.s === p.t.s && x.s !== p.s && x.y === p.y).slice(0, 6);
  const row = (a, b) => b ? `<dt>${a}</dt><dd>${b}</dd>` : '';
  frame(val(c ? [colSh(c.c, ''), numSh(p.no)] : [numSh(p.no), face('#DD2B19', '#111', 'chev')]) + `<div class="pt"><div class="w pl-h"><div>${im ? port(p.s, p.n, c && c.c, p.no ? p.no : yy(p.y)) : numSh(p.no)}</div><div><h1 style="--n:${Math.max(...p.n.split(' ').map(w => w.length))}">${esc(p.n)}</h1><p>${c ? `Committed to ${esc(c.c)}` : said(p.n) ? 'Committed' : `Class of ${p.y}`}</p></div></div></div>
  <section><div class="w two"><div><dl class="fx">${row('Class', p.y)}${row('Number', p.no)}${row('Positions', p.pos)}${row('Bats, throws', p.bt && p.bt.replace('/', ', '))}${row('Height', p.ht && p.ht.replace('-', ' ft ') + ' in')}${row('High school', c && c.h || (said(p.n) || [])[1])}${row('2026 team', `<a class="lk" href="team.html?t=${p.t.s}">${p.t.n}</a>`)}${row('Head coach', p.t.h)}</dl><p style="margin:26px 0 0"><a class="btn rd" href="mailto:${D.club.email}?subject=${sub}">Email the club about ${esc(p.n.split(' ')[0])}</a></p><p style="margin:16px 0 0">Or call ${TEL}.</p></div>
  <div>${sc ? `<h3>${p.t.n}, summer 2026 schedule</h3><ul class="dt-l">${sc.map(e => evLi(e)).join('')}</ul>` : `<h3>Others on this team</h3><ul class="ro">${mates.map(m => `<li><a class="r" href="player.html?p=${m.s}"><span class="no">${m.no || 'K'}</span><span><b>${esc(m.n)}</b><span class="d">${m.pos || 'Class of ' + m.y}</span></span></a></li>`).join('')}</ul>`}</div></div></section>
  ${mates.length && sc ? `<section class="ch"><div class="w"><h2>Same team, same class</h2><ul class="sg six">${mates.map(m => { const k = commitOf(m.n), h = D.port.includes(m.s); return card(m.s, h ? port(m.s, m.n, k && k.c, m.no || yy(m.y)) : numSh(m.no), m.n, [m.pos || (k ? k.c : 'Class of ' + m.y)]); }).join('')}</ul></div></section>` : ''}`);
};

P.teams = () => frame(top('Teams', 'The 2026 teams, 9U to 18U, with the coaches and rosters the club has posted.', D.teams.filter(t => t.a).map(teamSh)) + `<section class="ti"><div class="w"><ul class="tg">${D.teams.map(t => `<li><a href="team.html?t=${t.s}">${teamSh(t)}<div><h3>${t.n}</h3><p>${t.h ? 'Coach ' + t.h : t.g || 'Class of 2026'}</p><p>${(D.ros[t.s] || []).length ? D.ros[t.s].length + ' players' : 'With ' + and(t.c)}</p></div></a></li>`).join('')}</ul></div></section><section class="rd"><div class="w"><h2>Not sure which team?</h2><p class="lead">The Knights sort players by graduation year. This season 2032s play 13U, 2031s play 14U, and so on up to 2027s at 18U.</p><a class="btn wh" href="tryouts.html">See tryouts</a></div></section>`);
P.team = () => {
  const t = D.teams.find(x => x.s === q('t')) || D.teams.find(x => x.s === '17u-national'), r = D.ros[t.s] || [], ini = t.a && t.a < 15; document.title = `${t.a ? 'Knights ' : ''}${t.n} | Knights Baseball`;
  const faces = t.a >= 16 || !t.a ? r.filter(x => D.port.includes(slug(x[0]))) : [], bs = D.ban.filter(b => b.t === t.n && (b.i || b.w)), sc = D.sched[t.s];
  const o = r.filter(x => faces.length < 3 || !faces.includes(x)).sort((a, b) => (+a[1] || 999) - (+b[1] || 999));
  const li = x => { const s = slug(x[0]), pg = !ini && players.some(p => p.s === s), c = commitOf(x[0]), inn = `<span class="no${t.l === 'National' ? ' r2' : ''}">${x[1] || 'K'}</span><span><b>${esc(x[0])}</b><span class="d">${[posOf(x[0], x[2]), x[5], 'Class of ' + x[3]].filter(Boolean).join(', ')}${c ? `. <b style="display:inline;color:var(--ink)">${esc(c.c)}</b>` : ''}</span></span>`; return `<li>${pg ? `<a class="r" href="player.html?p=${s}">${inn}</a>` : inn}</li>`; };
  const at = D.teams.indexOf(t), side = [D.teams[at - 1], D.teams[at + 1]].filter(Boolean), y0 = 2045 - t.a;
  frame(`<nav class="val tn" aria-label="All teams">${D.teams.map(x => `<a href="team.html?t=${x.s}" aria-label="${x.n}${x.g ? ', ' + x.g.toLowerCase() : ''}"${x === t ? ' aria-current="page"' : ''}>${teamSh(x)}</a>`).join('')}</nav><div class="pt"><div class="w pl-h"><div>${teamSh(t)}</div><div><h1>${t.n}</h1>${t.h ? `<p>Head coach ${t.h}${t.c.length ? `<br>With ${and(t.c)}` : ''}</p>` : `<p>${t.g || 'Class of 2026'}</p>`}</div></div></div>
  ${bs.length ? `<section class="bk"><div class="w"><h2>${t.n} banners</h2><div class="bg ${['', '', 't2', 't3', 't2'][bs.length] || 't3'}">${bs.map(b => banner(b, bs.length === 1)).join('')}</div><p class="note" style="margin:22px 0 0">Players move up an age each fall, so not every banner belongs to the roster below.</p></div></section>` : ''}
  ${r.length ? `<section><div class="w"><h2>2026 roster</h2>${faces.length > 2 ? `<ul class="sg six" style="margin-bottom:34px">${faces.map(x => { const s = slug(x[0]), c = commitOf(x[0]); return card(s, port(s, x[0], c && c.c, x[1] || yy(x[3])), x[0], [c ? `<b>${esc(c.c)}</b>` : said(x[0]) ? '<b>Committed</b>' : '', posOf(x[0], x[2]) || 'Class of ' + x[3]]); }).join('')}</ul>` : ''}<ul class="ro c2">${o.map(li).join('')}</ul>${ini ? '<p class="note" style="margin-top:18px">First name and last initial for players 14U and under.</p>' : ''}</div></section>`
    : `<section><div class="w two"><div><h2>Try out for ${t.a}U</h2><p class="lead">The form is set for the class of ${y0}, who play ${t.a}U this season. Change the year if yours is different, or call ${TEL}.</p>${listForm('rd')}</div><div>${fod('outfield-throw', 'Field of Dreams, 2022', '(max-width:860px) 100vw, 560px', 'ph1')}<h3 style="margin:26px 0 14px">The teams on either side</h3><div class="nb">${side.map(x => `<a href="team.html?t=${x.s}">${teamSh(x)}<b>${x.n}</b></a>`).join('')}</div></div></div></section>`}
  ${sc ? `<section class="ch"><div class="w"><h2>Summer 2026 schedule</h2><ul class="dt-l">${sc.map(e => evLi(e)).join('')}</ul><p style="margin:22px 0 0"><a class="lk" href="schedule.html?t=${t.s}">Compare with other teams</a></p></div></section>` : ''}`);
  const tn = $('.tn'), cu = $('[aria-current]', tn); tn.scrollLeft = cu.offsetLeft - tn.clientWidth / 2 + 31;
  if (!r.length) { $('[name=yr]').value = y0; listOk(); }
};

P.schedule = () => {
  const T = D.teams.filter(t => D.sched[t.s]), on = new Set((q('t') || '14u-national').split(',').filter(s => D.sched[s]));
  frame(top('Summer 2026, team by team', 'More than one son in the club? Tap every team you follow to see the summer 2026 schedule the club posted, and which weekends pull you two ways.', null, `<div class="tt" id="t" role="group" aria-label="Teams">${T.map(t => `<button data-t="${t.s}" aria-pressed="${on.has(t.s)}">${teamSh(t)}<b>${t.n}</b></button>`).join('')}</div>`) + `<section class="ti"><div class="w"><p id="sm" class="lead" aria-live="polite"></p><ul class="dt-l" id="l"></ul><p class="note" style="margin-top:22px">From the 2026 schedules on the club's site, which cover these ${T.length} teams. Road trips are in red.</p></div></section>`);
  const draw = () => {
    $$('#t button').forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.t))); const m = new Map(), v = T.filter(t => on.has(t.s));
    v.forEach(t => D.sched[t.s].forEach(e => { const k = e.join('|'); m.has(k) ? m.get(k).t.push(t.n) : m.set(k, { e, t: [t.n] }); }));
    const l = [...m.values()].sort((a, b) => a.e[0] < b.e[0] ? -1 : a.e[0] > b.e[0] ? 1 : 0), aw = l.filter(x => !/TN$/.test(x.e[3])), cl = [];
    l.forEach((a, i) => l.slice(i + 1).forEach(b => { if (b.e[0] <= a.e[1] && a.e[3] !== b.e[3] && a.t.join() !== b.t.join()) cl.push([a, b]); }));
    $('#sm').innerHTML = !v.length ? 'Pick a team.' : `${l.length} events, ${l.length - aw.length} in Tennessee and ${aw.length} on the road.${v.length > 1 ? (cl.length ? ` <b>${new Set(cl.map(c => c[1].e[0])).size === 1 ? 'One weekend' : 'Some weekends'} with teams in different cities:</b> ${[...new Set(cl.map(([a, b]) => `${evDate(a.e[0])} (${a.e[3].split(',')[0]} and ${b.e[3].split(',')[0]})`))].slice(0, 6).join(', ')}.` : ' <b>No weekend split between two cities.</b>') : ''}`;
    $('#l').innerHTML = l.map(x => evLi(x.e, v.length > 1 ? x.t : null)).join('');
  };
  $('#t').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = b.dataset.t; on.has(s) ? on.delete(s) : on.add(s); draw(); }; draw();
};

P.titles = () => {
  const ys = Array.from({ length: 17 }, (_, i) => 2002 + i), n = y => D.acc.filter(a => a[0] === y && a[5]).length;
  const g = ys.map(y => { const c = n(y); return D.acc.some(a => a[0] === y) ? `<button data-y="${y}" aria-label="${y}, ${c || 'no'} first place finishes"><small>${yy(y)}</small>${c ? `<i style="height:${40 + c * 9}px">${c}</i>` : ''}</button>` : `<span><small>${yy(y)}</small></span>`; }).join('');
  frame(topS(blkSh('#1'), 'Titles', `${D.acc.filter(a => a[5]).length} first place finishes between 2002 and 2018, from the club's own list, and the banners won since.`, '', 'bl') + `
  <section class="ti"><div class="w"><h2>First place, year by year</h2><p class="lead">The longer the pennon, the more they won. Tap a year.</p><div class="pcw"><div class="pc" role="group" aria-label="First place finishes by year">${g}</div></div><div class="chips" style="margin-top:20px"><button id="on" aria-pressed="false">First place only</button><button id="al" aria-pressed="false">All years</button></div><h3 id="yh" style="margin:22px 0 4px;font-size:40px"></h3><p id="ys"></p><ul class="fl" id="l"></ul><p class="note" style="margin-top:20px">Finishes shown are the highlights the club published. The list on its site stops at fall 2018.</p></div></section>
  <section class="bk"><div class="w"><h2>The latest banners</h2><div class="bg t3">${D.ban.filter(b => b.w).map(b => banner(b)).join('')}</div></div></section>`);
  let y = 2014, f = false;
  const note = { 2014: 'The 18U team won the Perfect Game WWBA 18U national championship and finished the season ranked No. 1.', 2016: 'The 16U team won the Mickey Mantle World Series.', 2018: 'The most first place finishes in any year on the list.', 2002: 'The first summer on the list: a 14U state championship.', 2010: 'Dizzy Dean World Series champions at 15U.' };
  const draw = () => { $$('.pc button').forEach(e => e.setAttribute('aria-pressed', +e.dataset.y === y)); $('#al').setAttribute('aria-pressed', !y); $('#on').setAttribute('aria-pressed', f); const l = D.acc.filter(a => (!y || a[0] === y) && (!f || a[5])); $('#yh').textContent = y || '2002 to 2018'; $('#ys').textContent = y && note[y] || ''; $('#l').innerHTML = l.map(a => `<li><span class="a">${a[2].replace(/^20(\d\d)s$/, "'$1")}</span><span><b>${esc(a[3])}</b><span class="${a[5] ? 'g' : ''}">${esc(a[4])}</span>${y ? `, ${a[1].toLowerCase()}` : `, ${a[1].toLowerCase()} ${a[0]}`}</span></li>`).join('') || '<li><span></span><span>No first place finishes listed for this year.</span></li>'; };
  const wrap = $('.pcw'), cu = $('[data-y="2014"]'); wrap.scrollLeft = cu.offsetLeft - wrap.clientWidth / 2;
  $('.pc').onclick = e => { const b = e.target.closest('[data-y]'); if (b) { y = +b.dataset.y; draw(); } };
  $('#on').onclick = () => { f = !f; draw(); }; $('#al').onclick = () => { y = y ? 0 : 2014; draw(); }; draw();
};

P.tournaments = () => {
  frame(top('Bring your team to Nashville', 'Five tournaments on the Knights calendar, from 13U to 18U. These were the 2026 dates.', TOUR.map((t, i) => teamSh({ a: parseInt(t.a), l: i % 2 ? 'Scout' : 'National' }))) + `<section><div class="w two"><div><h2>The 2026 Classics</h2><ul class="ro shr">${TOUR.map(t => `<li>${teamSh({ a: parseInt(t.a), l: 'National' })}<span><b>${t.n}</b><span class="d">${t.d}, ${t.c}</span>${t.f ? `<span class="d">2026 entry ${t.f}</span>` : ''}</span></li>`).join('')}</ul><p style="margin-top:20px">Sign up and brackets run through 2D Sports. Their 2026 pages list an all tournament team picked from GameChanger stats, video coverage at select fields, and a director at every event.</p><p><a class="lk" href="https://play.2dsports.org/events">2D Sports events</a></p></div>
  <div id="ask"><h2>Ask about 2027</h2><form class="f" id="f"><fieldset><legend>Which ones?</legend><div class="pick">${TOUR.map(t => `<label><input type="checkbox" name="ev" value="${t.n}"><span>${t.n}</span></label>`).join('')}</div></fieldset><p id="n" aria-live="polite" style="margin:0"></p><div class="g2"><label>Team name<input name="team" required autocomplete="off"></label><label>City and state<input name="city" autocomplete="off"></label></div><div class="g2"><label>Coach's name<input name="coach" required autocomplete="off"></label><label>Phone or email<input name="contact" required autocomplete="off"></label></div><button class="btn rd" style="justify-self:start">Tell me when 2027 opens</button>${SAMPLE}</form></div></div></section>`);
  const f = $('#f'), c = () => { const n = $$('[name=ev]:checked', f).length; $('#n').textContent = n ? `${n} tournament${n > 1 ? 's' : ''} picked` : 'Pick at least one.'; }; f.onchange = c; c();
  okForm(f, d => `<h3>Got it, ${esc(d.get('team'))}</h3><p>${d.getAll('ev').length ? 'You asked about ' + d.getAll('ev').join(', ') + '.' : ''} This is a sample site, so nothing was sent.</p>`);
  if (location.hash === '#ask') $('#ask').scrollIntoView();
};

P.tryouts = () => {
  const y0 = +q('y');
  frame(topS(openSh('Open'), 'Tryouts', 'Tryouts for the 2026/27 season wrapped up on Sunday, August 2, 2026. Leave a name for the next round.', '<a class="btn wh" href="#next">Get on the list</a>') + `<section><div class="w two"><div><h2>How a tryout day runs</h2><p class="lead">Last summer's schedule, held over three weekends in July and August.</p><ul class="ro shr">${[['13U', '2032', 'Morning'], ['14U', '2031', 'Afternoon'], ['15U', '2030', 'Afternoon'], ['16U', '2029', 'Morning'], ['17U', '2028', 'Afternoon'], ['18U', '2027', 'Afternoon']].map(r => `<li>${teamSh({ a: parseInt(r[0]), l: 'National' })}<span><b>${r[0]}, class of ${r[1]}</b><span class="d">${r[2] === 'Morning' ? '9:30 sign in, 10:00 to 11:30 pro style workout, 11:30 to 1:30 game' : '1:00 sign in, 1:30 to 3:30 pro style workout, 3:30 to 5:30 game'}</span></span></li>`).join('')}</ul></div>
  <div><h2>Where it was</h2><p>Battle Ground Academy, 335 Earnest Rice Lane, Franklin. The last day moved to Nashville Collegiate Prep, 14446 Old Hickory Blvd, Nashville.</p><h2 style="margin-top:34px">A new 9U in Wilson County</h2><p>Matt Olson is coaching a rising 9U team in Wilson County. Its first tryout was June 8 at Mid State Sports Plex, 2326 Jackson Downs Blvd.</p><p>Call ${TEL} to ask about any age.</p></div></div></section>
  <section class="rd" id="next"><div class="w"><h2>Next tryout list</h2>${listForm('wh')}</div></section>`);
  if (YR.includes(y0)) $('[name=yr]').value = y0; listOk();
};
P.register = () => {
  frame(topS('<span id="js"></span>', 'Register a player', 'For players who have been offered a spot. Pick a team and a number, and his shield fills in.', '', 'ch') + `<section><div class="w"><form class="f" id="f"><label>Team<select name="team" required><option value="">Choose</option>${D.teams.map(t => `<option value="${t.s}">${t.n}${t.g ? ', ' + t.g.toLowerCase() : ''}</option>`).join('')}</select></label><div class="g2"><label>Jersey number, first choice<input name="n1" inputmode="numeric" maxlength="2"></label><label>Second choice<input name="n2" inputmode="numeric" maxlength="2"></label></div>${people}<div class="g2"><label>Jersey size<select name="js">${['Youth M', 'Youth L', 'Youth XL', 'Adult S', 'Adult M', 'Adult L', 'Adult XL', 'Adult 2XL'].map(s => `<option>${s}</option>`).join('')}</select></label><label>High school or middle school<input name="hs"></label></div><button class="btn rd" style="justify-self:start">Send registration</button><p class="note">Sample form. Nothing you type here is sent, and no payment is taken.</p></form></div></section>`);
  const f = $('#f'), sh = () => { const n = f.n1.value.replace(/\D/g, '').slice(0, 2), t = D.teams.find(t => t.s === f.team.value), [a, b, v] = LV[t ? t.l : 'National'], ch = v === 'chief'; $('#js').innerHTML = n ? face(a, b, v, (ch ? kPath(39, 6, .065) : '') + num(n, a === '#111' ? '#111' : '#8E1407', ch ? 88 : 70, 52)) : t ? teamSh(t) : numSh(''); }; f.oninput = sh; sh();
  okForm(f, d => `<h3>${esc(d.get('player'))}, ${D.teams.find(t => t.s === d.get('team')).n}</h3><p>That is everything the club would need. This is a sample site, so nothing was sent.</p>`);
};

P.coaches = () => {
  const back = [['Alex Junior', '15U Scout', 'Tennessee Tech', 'Drafted by the Yankees, 2018'], ['Blaine McIntosh', '13U Scout', 'Vanderbilt', 'Drafted by the Mets, 2019'], ['Shawn Scott', '13U Scout', 'Tennessee'], ['Ryan Kincherlow', '13U National', 'Belmont'], ['Sam Folks', '14U National', 'UT Martin'], ['Luke Brown', '16U National', 'Austin Peay'], ['Tyler Sills', '17U National', 'Lipscomb']];
  const cn = { 'Tennessee': 'University of Tennessee', 'Belmont': 'Belmont University', 'UT Martin': 'UT Martin', 'Austin Peay': 'Austin Peay State University', 'Lipscomb': 'Lipscomb University' };
  frame(`<div class="pt bl"><div class="w hc"><div><h1>Coaches</h1><p>The 2026 staffs, as the club lists them. Two of these coaches are on the wall themselves.</p></div><div class="pr">${pickBtn('Alex Junior', '<b>Alex Junior</b><span>15U Scout</span>')}${pickBtn('Blaine McIntosh', '<b>Blaine McIntosh</b><span>13U Scout</span>')}</div></div></div><section class="ti"><div class="w"><ul class="tg">${D.teams.filter(t => t.h).map(t => `<li><a href="team.html?t=${t.s}">${teamSh(t)}<div><h3>${t.h}</h3><p>${t.n}</p>${t.c.length ? `<p>With ${and(t.c)}</p>` : ''}</div></a></li>`).join('')}</ul></div></section><section class="rd"><div class="w"><h2>Names on both lists</h2><p class="lead">Seven names on the 2026 coaching staffs are also on the club's list of Knights who signed to play in college.</p><ul class="sg">${back.map(b => `<li><span class="f">${pickOf(b[0]) ? draftSh(pickOf(b[0])) : colSh(cn[b[2]], '')}</span><b class="nm">${b[0]}</b><span class="sb">Signed with ${b[2]}</span>${b[3] ? `<span class="sb">${b[3]}</span>` : ''}<span class="sb">Coaches ${b[1]}</span></li>`).join('')}</ul></div></section>`);
};

// The club's story told with its own shields. Wins from its accomplishments page, cities and names from its About page, picks and debuts from the wall data above.
P.about = () => {
  const S = [
    [2002, blkSh("'02"), 'The first summer', 'The 14U team wins the CABA state championship and plays in the CABA World Series.'],
    [2006, 'Thomas Wright', 'The first shield', 'Thomas Wright of McGavock High School goes to the Twins. No pick on the wall is earlier.'],
    [2011, 'Rex Brothers', 'The first gold star', 'Rex Brothers pitches for the Rockies on June 6, the first Knight on the wall to reach the majors.'],
    [2014, redSh('#1'), 'National champions', 'The 18U team wins the Perfect Game WWBA and finishes the season ranked No. 1.'],
    [2016, blkSh("'16"), 'Mickey Mantle World Series', 'The 16U team wins it.'],
    [2017, 'Kyle Wright', 'Fifth pick in the country', 'The Braves take Kyle Wright out of Vanderbilt. Nobody on the wall went higher.'],
    [2019, redSh('11'), 'Eleven in one draft', 'Eleven Knights are picked in 2019, more than in any other year.'],
    [2026, 'Ben Peoples', 'Sixteen in the majors', 'Ben Peoples debuts on July 4 and Luke Murphy on July 31. They are numbers 15 and 16.']];
  frame(top('Since 2002', 'Knights Baseball started in 2002 to give players around Nashville a serious summer program. Here is the rest in eight shields.', S.map(s => pickOf(s[1]) ? draftSh(pickOf(s[1])) : s[1])) + `<section><div class="w"><ol class="st8">${S.map(s => `<li><div class="f">${pickOf(s[1]) ? pickBtn(s[1]) : s[1]}</div><div><time>${s[0]}</time><h3>${s[2]}</h3><p>${s[3]}</p></div></li>`).join('')}</ol><p style="margin:30px 0 0"><a class="btn" href="titles.html">Every finish on the club's list</a></p></div></section>
  <section class="bk fd22">${fod('farmhouse', 'The farmhouse, from third base', '100vw', 'fw')}<div class="w two"><div><h2>Where they come from</h2><p class="lead">Nashville, Knoxville, Jackson, Huntsville, Bowling Green, and as far as the Quad Cities in Illinois. In 2022 the Knights played at the Field of Dreams in Iowa.</p><p>Eric Fruechtemeyer and Jason Anderegg have doubled the size of the club.</p></div><div><h2>Marucci Franchise Club</h2><p class="lead">Team gear is ordered through the Marucci locker room.</p><a class="btn wh" href="${D.club.store}">Team store</a></div></div></section>
  <section><div class="w op"><a href="tryouts.html" aria-label="Tryouts">${openSh('Open')}</a><div><h2>This one is open</h2><p class="lead">There is room on the wall for the next one.</p><a class="lk" href="tryouts.html">See tryouts</a></div></div></section>`);
};

const cSet = a => `<div class="shr4">${a.map(c => `<span>${colSh(c, '')}<small>${c.replace(/ (College|Tennessee CC)$/, '')}</small></span>`).join('')}</div>`;
const NEWS = [
  ['2026-12-03', 'Three more 2027s pick their schools', 'Cal Hopkins, an outfielder at James Lawson, is going to Shorter University. Domanick Bizzaro, an infielder at Beech, is going to Georgetown College. Henry Weaver, a pitcher and infielder at Independence, is headed to Southwest Tennessee Community College.', ['Shorter', 'Georgetown College', 'Southwest Tennessee CC'], 'commits.html', 'All commitments'],
  ['2026-11-01', '14U National takes Halloween Havoc', 'Four games, four wins, and Perfect Game rings in Nashville.', '14u-national-pg-nashville-champions-2026'],
  ['2026-10-07', 'Eight committed players on the World Championship roster', 'The roster the club posted lists Ethan Krautz (Monmouth), Drew Massey and McClain Ridler (Jacksonville State), Joseph Moseley (West Virginia), Jayden Pearl (Tennessee), Ryan Pearson (Belmont), Alex Potter (Virginia Tech) and Jonah Saken (Boston College).', ['Tennessee', 'Virginia Tech', 'Monmouth', 'Jacksonville State'], 'commits.html', 'See the commits'],
  ['2026-09-20', 'A no hitter to finish 13U National\'s first tournament', 'The new 13U group went 5-0 at the 2D Sports Nashville Fall Championship and threw a 7-1 no hitter in the final against US Elite Baseball.', '13u-national-2d-fall-champions-2026'],
  ['2026-07-31', 'Luke Murphy and Ben Peoples reach the majors', 'Peoples made his debut on July 4 and Murphy on July 31. That makes 16 Knights who have played in the big leagues.', { p: ['Luke Murphy', 'Ben Peoples'] }, 'wall.html', 'See the wall'],
  ['2026-06-22', '15U National wins the Midwest Prospect League', 'Seven wins in under three days in Westfield, Indiana. The last one was a 6-5 walk off over Rawlings Tigers.', '15u-national-midwest-prospect-champions-2026'],
  ['2026-06-14', '13U National wins in Nashville', 'A 4-1 weekend at the 2D Sports Nashville Championship, with a 10-5 win over Redbirds Baseball Club in the final.', '13u-national-2d-nashville-champions-2026'],
  ['2025-06-15', '14U National goes 6-0 in Georgia', 'A 13-5 win in the final of the Perfect Game National Select.', '14u-national-pg-national-select-champions-2025']];
P.news = () => {
  const art = n => `<article>${Array.isArray(n[3]) ? cSet(n[3]) : n[3].p ? `<div class="shr4">${n[3].p.map(x => pickBtn(x)).join('')}</div>` : pic(n[3], n[1])}<div><time datetime="${n[0]}">${day(n[0])}</time><h3>${n[1]}</h3><p>${n[2]}</p>${n[4] ? `<a class="lk" href="${n[4]}">${n[5]}</a>` : ''}</div></article>`, lead = NEWS[1];
  frame(`<section class="ch nh"><div class="w"><h1>News</h1><div class="ld">${art(lead)}</div></div></section><section><div class="w nw">${NEWS.filter(n => n !== lead).map(art).join('')}</div></section>`);
};

P.photos = () => {
  // third value 1 = full width on a phone, otherwise one of a pair
  const F = [['if-you-build-it', 'Waiting to hit, with the barn behind', 1], ['delivery', 'Letting one go'], ['leg-kick', 'Loading up'], ['lead-off-first', 'Taking a lead', 1], ['swing', 'Through the ball'], ['windup', 'Top of the windup'], ['night-mound', 'A visit to the mound under the lights', 1], ['outfield-throw', 'Warming up in the outfield'], ['from-the-dugout', 'From behind the plate'], ['huddle', 'Before the game', 1]];
  const TM = [...D.ban.filter(b => b.i).map(b => [b.i, `${b.t}, ${b.e}, ${b.d.slice(0, 4)}`]), ['2d-champions-2022', '2D Sports champions, 2022'], ['14u-platinum-npi-2019', '14U Platinum, National Program Invitational champions, 2019'], ['15u-platinum-2019', '15U Platinum, Knights 16U Classic champions, 2019'], ['16u-premier-2019', '16U Premier at Southern Illinois, 2019']];
  frame(`<div class="phh">${fod('farmhouse', 'The farmhouse, from third base', '100vw', 'fw', 1)}</div><div class="pt bl"><div class="w"><h1>The Field of Dreams, 2022</h1><p>The Knights played at the movie field in Iowa in 2022. Tap a photo, then swipe through them.</p></div></div><section class="bk" style="padding-top:4px"><div class="w"><div class="ph pf">${F.map(f => fod(f[0], f[1], f[2] ? '(max-width:700px) 100vw, 780px' : '(max-width:700px) 50vw, 390px', f[2] ? 'x2' : '')).join('')}</div></div></section><section><div class="w"><h2>Teams with hardware</h2><div class="ph">${TM.map(t => { const [w, h] = sz(t[0]); return `<button data-lb="img/team/${t[0]}.webp" data-c="${t[1]}" aria-label="Open photo: ${t[1]}"><img src="img/team/${t[0]}.webp" width="${w}" height="${h}" alt="Knights ${t[1]}" loading="lazy"><span>${t[1]}</span></button>`; }).join('')}</div></div></section>`);
};
P.contact = () => {
  frame(`<div class="pt ch"><div class="w pl-h sd"><div class="sv">${kShield('', '#111')}</div><div><h1 class="tel"><a href="tel:+16412109070">${D.club.phone}</a></h1><p><a class="lk" href="mailto:${D.club.email}">${D.club.email}</a><br>Knights Baseball, Nashville, Tennessee</p></div></div></div><section><div class="w two"><div><h2>Send a note</h2><form class="f" id="f"><label>I am a<select name="who"><option>Parent or player</option><option>College coach</option><option>Team coach asking about a tournament</option></select></label><label>Name<input name="name" required autocomplete="off"></label><label>Phone or email<input name="contact" required autocomplete="off"></label><label>Message<textarea name="m" rows="4" required></textarea></label><button class="btn rd" style="justify-self:start">Send it</button>${SAMPLE}</form></div><div><h2>Or go straight there</h2><div class="nb v">${[['tryouts', openSh(), 'Tryouts', 'Get on the list for the next round'], ['players', numSh('17'), 'College coaches', 'Players by class and position'], ['tournaments', teamSh({ a: 16, l: 'National' }), 'Tournaments', 'Ask about May 2027']].map(x => `<a href="${x[0]}.html">${x[1]}<span><b>${x[2]}</b>${x[3]}</span></a>`).join('')}</div><p style="margin-top:26px"><a class="lk" href="${D.club.fb}">Facebook</a>, <a class="lk" href="${D.club.ig}">Instagram</a>, <a class="lk" href="${D.club.x}">X</a></p></div></div></section>`);
  okForm($('#f'), d => `<h3>Thanks, ${esc(d.get('name'))}</h3><p>This is a sample site, so nothing was sent. The number and email on this page are the club's real ones.</p>`);
};

(P[page] || P.home)();
document.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) openD(best.indexOf(D.draft[+b.dataset.pick]), best); });

/* ---------- photo viewer: previous, next, swipe, arrow keys ---------- */
let ph = [], pi = 0;
const showP = i => {
  pi = (i + ph.length) % ph.length; const p = ph[pi], l = $('#lb'), one = ph.length < 2;
  l.innerHTML = `<div class="v"><img src="${p.s}" alt="${esc(p.c)}"></div><p class="cp">${esc(p.c)}${one ? '' : ` <span>${pi + 1} of ${ph.length}</span>`}</p><div class="ft">${one ? '' : '<button data-a="-1">Previous</button><button data-a="1">Next</button>'}<button data-a="0">Close</button></div>`;
  if (!l.open) l.showModal();
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lb]'); if (!b) return; const seen = new Set();
  ph = $$('[data-lb]').map(x => ({ s: x.dataset.lb, c: x.dataset.c })).filter(x => !seen.has(x.s) && seen.add(x.s)); showP(ph.findIndex(x => x.s === b.dataset.lb));
});
{
  const l = $('#lb'); let x0 = null, y0 = 0;
  l.onclick = e => { const b = e.target.closest('[data-a]'); if (b) { if (+b.dataset.a) showP(pi + +b.dataset.a); else l.close(); } else if (e.target.matches('.v')) l.close(); };
  l.addEventListener('keydown', e => { if (ph.length > 1 && /^Arrow(Left|Right)$/.test(e.key)) showP(pi + (e.key === 'ArrowLeft' ? -1 : 1)); });
  l.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  l.addEventListener('touchend', e => { if (x0 === null || ph.length < 2) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) showP(pi + (dx < 0 ? 1 : -1)); }, { passive: true });
}
})();

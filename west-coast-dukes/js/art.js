/* West Coast Dukes label art. Every scene on the site is drawn here as flat SVG, the way the old
   Inland Empire crate labels were printed: a few solid inks, a big sun, the hills and the lake.
   The sun is a softball. It comes up at 12U, stands high at 14U, goes gold at 16U and hands over to the lights at 18U. */
(function () {
  const f = n => (+n).toFixed(1).replace(/\.0$/, '');
  const poly = (pts, c, x = '') => `<path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="${c}" ${x}/>`;
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  const SKY = {
    dawn: { sky: '#ffc7a6', ray: '#ffdcc4', sun: '#ffe34d', sunD: '#ffcf1f', far: '#8b9cf2', farD: '#7487ea', near: '#4a63e0', nearD: '#364ecb', hill: '#3ca35b', hillD: '#2f8a4a', lake: '#6f86f0', glint: '#fff0b8', ink: '#0d1a5c' },
    noon: { sky: '#6cc4ff', ray: '#93d5ff', sun: '#ffe62e', sunD: '#ffd000', far: '#5b82f2', farD: '#4670ea', near: '#1f49dd', nearD: '#1639b8', hill: '#35a853', hillD: '#288a42', lake: '#1b3fdd', glint: '#bfe6ff', ink: '#0d1a5c' },
    gold: { sky: '#ff9d2e', ray: '#ffb648', sun: '#ffdc26', sunD: '#ffc400', far: '#4d62d6', farD: '#3a4ec4', near: '#1b3fdd', nearD: '#142fae', hill: '#1f7f43', hillD: '#176a36', lake: '#2a4fe6', glint: '#ffe071', ink: '#0d1a5c' },
    night: { sky: '#12226f', ray: '#1b2f8c', sun: '#fff3b4', sunD: '#ffe27a', far: '#2742b4', farD: '#1f379c', near: '#0d1a5c', nearD: '#0a1449', hill: '#14602f', hillD: '#0f4f26', lake: '#1b35a6', glint: '#ffe99a', ink: '#070e38' }
  };
  const TIME = { 12: 'dawn', 14: 'noon', 16: 'gold', 18: 'night' };

  function rays(cx, cy, n, R, c, off = 0) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i + off) * 2 * Math.PI / n, b = a + Math.PI / n;
      d += `M${f(cx)} ${f(cy)}L${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}L${f(cx + R * Math.cos(b))} ${f(cy + R * Math.sin(b))}Z`;
    }
    return `<path d="${d}" fill="${c}"/>`;
  }

  // the softball: two seams with real V stitches
  let bid = 0;
  function ball(cx, cy, r, P, opt = {}) {
    const seam = opt.seam || '#e8451f', id = 'b' + (++bid);
    let s = `<clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath>`;
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${P.sun}"/>`;
    s += `<g clip-path="url(#${id})"><path d="M${f(cx - r)} ${f(cy + r * .1)}A${f(r * 1.06)} ${f(r * 1.06)} 0 0 0 ${f(cx + r)} ${f(cy - r * .1)}V${f(cy + r)}H${f(cx - r)}Z" fill="${P.sunD}" opacity=".55"/></g>`;
    const w = Math.max(1.2, r * .022), q = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
    [-1, 1].forEach(k => {
      const A = [cx + k * r * .72, cy - r * .69], B = [cx + k * r * .16, cy], C = [cx + k * r * .72, cy + r * .69];
      s += `<path d="M${f(A[0])} ${f(A[1])}Q${f(B[0])} ${f(B[1])} ${f(C[0])} ${f(C[1])}" fill="none" stroke="${seam}" stroke-width="${f(w)}"/>`;
      const n = opt.st || 13; let d = '';
      for (let i = 1; i < n; i++) {
        const t = i / n, x = q(A[0], B[0], C[0], t), y = q(A[1], B[1], C[1], t), L = r * .085;
        d += `M${f(x - L)} ${f(y - L * .75)}L${f(x)} ${f(y)}L${f(x + L)} ${f(y - L * .75)}`;
      }
      s += `<path d="${d}" fill="none" stroke="${seam}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    return s;
  }

  // a range from peaks, with a hard shadow on the right of each one
  function range(w, base, bottom, amp, pts, c, d) {
    const P = pts.map(p => [p[0] * w, base - p[1] * amp]);
    let s = poly([[0, bottom], ...P, [w, bottom]], c), D = '';
    for (let i = 1; i < P.length - 1; i++) {
      const p = P[i], l = P[i - 1], r = P[i + 1];
      if (p[1] < l[1] && p[1] < r[1]) {
        const dx = r[0] - p[0], dy = r[1] - p[1], e = Math.min(bottom - p[1], dy * 1.5);
        D += `M${f(p[0])} ${f(p[1])}L${f(r[0])} ${f(r[1])}L${f(p[0] + dx * .72)} ${f(p[1] + e)}L${f(p[0] + dx * .46)} ${f(p[1] + dy * .8)}L${f(p[0] + dx * .3)} ${f(p[1] + dy * .86)}L${f(p[0] + dx * .2)} ${f(p[1] + dy * .42)}L${f(p[0] + dx * .04)} ${f(p[1] + dy * .5)}Z`;
      }
    }
    return s + `<path d="${D}" fill="${d}"/>`;
  }
  const FAR = [[0, .52], [.07, .7], [.15, .48], [.24, .92], [.33, .58], [.41, .8], [.5, .5], [.6, .86], [.68, .62], [.79, 1], [.88, .6], [.95, .78], [1, .56]];
  const NEAR = [[0, .82], [.05, .95], [.14, .5], [.21, .66], [.31, .3], [.42, .44], [.52, .2], [.63, .42], [.71, .34], [.83, .78], [.9, .62], [.97, .92], [1, .84]];

  function lake(w, y, h, P, cx) {
    let s = `<rect x="0" y="${f(y)}" width="${w}" height="${f(h)}" fill="${P.lake}"/>`; const R = rng(77);
    for (let i = 0; i < 7; i++) { const t = (i + .6) / 7, L = (18 + 60 * t) * (w / 390) * (.7 + R() * .6), x = cx + (R() - .5) * w * .16; s += `<rect x="${f(x - L / 2)}" y="${f(y + h * t)}" width="${f(L)}" height="${f(Math.max(1.6, h * .045))}" rx="2" fill="${P.glint}"/>`; }
    for (let i = 0; i < 9; i++) { const x = R() * w, L = 14 + R() * 26; s += `<rect x="${f(x)}" y="${f(y + h * (.12 + R() * .8))}" width="${f(L)}" height="1.6" rx="1" fill="#fff" opacity=".45"/>`; }
    return s;
  }

  // California poppy: k%3 is 0 or 1 for a cup seen from the side, 2 for one open to the sun
  function poppy(x, y, s, k = 0, stem = 60) {
    const a = '#ff7a12', b = '#ff9b2f', c = '#e4560a', l = '#ffb84d';
    const g = `<path d="M${f(x)} ${f(y)}q${f(4 * s * (k % 2 ? 1 : -1))} ${f(stem * s * .5)} ${f((k % 3 - 1) * 6 * s)} ${f(stem * s)}" stroke="#1d6b36" stroke-width="${f(2.2 * s)}" fill="none" stroke-linecap="round"/>`;
    if (k % 3 === 2) return g + `<g transform="translate(${f(x)} ${f(y - 6 * s)}) scale(${f(s)} ${f(s * .82)}) rotate(${(k * 37) % 50 - 25})"><path d="M0 0C-10-2-26-4-27-17-20-27-6-25 0-16 6-25 20-27 27-17 26-4 10-2 0 0Z" fill="${b}"/><path d="M0 0C-10 2-26 4-27 17-20 27-6 25 0 16 6 25 20 27 27 17 26 4 10 2 0 0Z" fill="${a}"/><path d="M0-16V16M-24-1H24" stroke="${c}" stroke-width="1.6" opacity=".6"/><circle r="6.5" fill="${c}"/><circle r="3.6" fill="#ffe34d"/></g>`;
    return g + `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${(k * 53) % 36 - 18})"><path d="M0 7C-13 5-26-6-25-21-17-28-6-26 0-17 6-26 17-28 25-21 26-6 13 5 0 7Z" fill="${c}"/><path d="M0 7C-14 3-22-8-17-22-8-25 3-20 6-8 7-2 5 4 0 7Z" fill="${a}"/><path d="M0 7C13 4 21-7 15-22 5-26-6-20-8-8-9-1-6 5 0 7Z" fill="${b}"/><path d="M0 4C-4-4-3-14 4-21 9-14 8-3 0 4Z" fill="${l}" opacity=".7"/><path d="M-6 6C-3 10 3 10 6 6 3 7-3 7-6 6Z" fill="#1d6b36"/></g>`;
  }
  function leaf(x, y, s, a) {
    let d = ''; for (let i = -3; i <= 3; i++) d += `M0 0Q${i * 3} ${-14} ${i * 8} ${-26 + Math.abs(i) * 4}`;
    return `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)}) rotate(${a || 0})" d="${d}" stroke="#3aa05a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  }
  // foreground hillside of poppies, two rows deep. dip: how much lower the middle sits, so faces and jerseys stay clear
  function bank(w, h, y, s, n, seed, dip) {
    const R = rng(seed), edge = x => { const e = Math.abs(x / w - .5) * 2; return y - Math.pow(e, 1.6) * dip; };
    const put = (n2, up, k0, big) => { const a = []; for (let i = 0; i < n2; i++) { const x = (i + .5) / n2 * w + (R() - .5) * w / n2 * 1.1; a.push([x, edge(x) + up + (R() - .5) * 20 * s, s * big * (.75 + R() * .55), Math.floor(R() * 9) + k0]); } return a.sort((p, q) => p[1] - q[1]).map(p => poppy(p[0], p[1], p[2], p[3], 34)).join(''); };
    let L = '', top = ''; const m = Math.round(n * 1.5);
    for (let i = 0; i < m; i++) { const x = (i + .5) / m * w; L += leaf(x, edge(x) + 44 * s, s * (.9 + R() * .6), (R() - .5) * 40); }
    for (let i = 0; i <= 24; i++) { const x = i / 24 * w; top += `L${f(x)} ${f(edge(x) + 26 * s)}`; }
    let L2 = ''; for (let i = 0; i < m; i++) { const x = (i + .2) / m * w; L2 += leaf(x, edge(x) + 88 * s, s * (.9 + R() * .6), (R() - .5) * 40); }
    return put(Math.round(n * .8), 0, 0, .8) + L + `<path d="M0 ${f(h)}${top}L${w} ${f(h)}Z" fill="#247a40"/>` + L2 + put(n, 44 * s, 1, 1.05);
  }

  function palm(x, y, h, c, trunk, lean = 0) {
    const tx = x + lean, ty = y - h, r = h * .34; let s = `<path d="M${f(x - h * .022)} ${f(y)}Q${f(x + lean * .2)} ${f(y - h * .5)} ${f(tx)} ${f(ty)}L${f(tx + h * .014)} ${f(ty)}Q${f(x + lean * .2 + h * .05)} ${f(y - h * .5)} ${f(x + h * .034)} ${f(y)}Z" fill="${trunk}"/>`, d = '';
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * (.02 + i * .12), L = r * (i % 2 ? 1 : .86), ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .62 + L * .26 * Math.abs(Math.cos(a)) + L * .06, mx = tx + Math.cos(a) * L * .55, my = ty + Math.sin(a) * L * .95 - L * .1;
      d += `M${f(tx)} ${f(ty)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}Q${f(mx + (ex > tx ? -1 : 1) * L * .04)} ${f(my + L * .22)} ${f(tx)} ${f(ty)}`;
    }
    return s + `<path d="${d}Z" fill="${c}"/>`;
  }
  function tower(x, y, h, P, on) {
    let s = `<rect x="${f(x - h * .012)}" y="${f(y - h)}" width="${f(h * .024)}" height="${f(h)}" fill="${P.ink}"/><rect x="${f(x - h * .13)}" y="${f(y - h)}" width="${f(h * .26)}" height="${f(h * .13)}" fill="${P.ink}"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${f(x - h * .096 + c * h * .064)}" cy="${f(y - h + h * .034 + r * h * .062)}" r="${f(h * .024)}" fill="${on ? '#fff6c9' : '#dbe5ff'}"/>`;
    return s;
  }
  const beam = (x, y, h, dir, w) => `<path d="M${f(x - h * .1)} ${f(y - h + h * .06)}L${f(x + h * .1)} ${f(y - h + h * .06)}L${f(x + dir * w + w * .55)} ${f(y)}L${f(x + dir * w - w * .55)} ${f(y)}Z" fill="#ffe99a" opacity=".22"/>`;

  function stars(w, h, n) { const R = rng(9); let s = ''; for (let i = 0; i < n; i++) { const x = R() * w, y = R() * h, r = 1.2 + R() * 1.6; s += `<path d="M${f(x)} ${f(y - r * 2)}L${f(x + r * .5)} ${f(y - r * .5)}L${f(x + r * 2)} ${f(y)}L${f(x + r * .5)} ${f(y + r * .5)}L${f(x)} ${f(y + r * 2)}L${f(x - r * .5)} ${f(y + r * .5)}L${f(x - r * 2)} ${f(y)}L${f(x - r * .5)} ${f(y - r * .5)}Z" fill="#fff3b4"/>`; } return s; }

  /* the ground: sky, rays, softball, two ranges, lake */
  function scene(o) {
    const { w, h, time, hy, sx, sy, sr } = o, P = SKY[time], R = Math.hypot(w, h) * 1.1;
    let s = `<rect width="${w}" height="${h}" fill="${P.sky}"/>` + rays(sx, sy, o.rays || 22, R, P.ray, .25);
    if (time === 'night') s += stars(w, hy * .7, Math.round(w / 14));
    if (!o.noBall) s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr * 1.07)}" fill="#fff" opacity="${time === 'night' ? .14 : .5}"/>` + ball(sx, sy, sr, P);
    const amp = o.amp || h * .22;
    s += range(w, hy + 2, h, amp, o.far || FAR, P.far, P.farD) + range(w, hy + 6, h, amp * .62, o.near || NEAR, P.near, P.nearD);
    if (o.lakeH) s += lake(w, hy + 4, o.lakeH, P, sx);
    return s;
  }
  const svg = (w, h, inner, x = '') => `<svg viewBox="0 0 ${w} ${h}" ${x} xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  // block lettering with a thrown shadow, like the club's own wordmark
  function letters(t, x, y, size, o = {}) {
    const face = o.face || '#fff', dk = o.dark || '#0d1a5c', n = o.depth == null ? Math.max(3, Math.round(size * .1)) : o.depth, A = `font-family="'Bowlby One',sans-serif" font-size="${f(size)}" text-anchor="${o.anchor || 'middle'}" ${o.fit ? `textLength="${o.fit}" lengthAdjust="spacingAndGlyphs"` : ''}`;
    const body = o.path ? `<textPath href="#${o.path}" startOffset="50%">${t}</textPath>` : t, at = o.path ? '' : `x="${f(x)}" y="${f(y)}"`; let s = '';
    for (let i = n; i > 0; i--) s += `<text ${at} ${A} transform="translate(${f(i * .7)} ${i})" fill="${dk}" stroke="${dk}" stroke-width="${f(size * .09)}" stroke-linejoin="round" aria-hidden="true">${body}</text>`;
    return s + `<text ${at} ${A} fill="${face}" stroke="${o.line || dk}" stroke-width="${f(size * .09)}" stroke-linejoin="round" paint-order="stroke">${body}</text>`;
  }

  /* ten emblems, one a team, a coach's bucket for the staff page and a paper for the news */
  const EMBLEM = {
    poppy: () => leaf(96, 262, 1.5, -14) + leaf(204, 262, 1.5, 14) + leaf(150, 268, 1.7) + poppy(92, 212, 1.5, 0, 60) + poppy(208, 210, 1.5, 1, 60) + poppy(150, 196, 2.3, 4, 50) + poppy(120, 236, 1.1, 2, 40) + poppy(182, 238, 1.1, 5, 40) + poppy(54, 240, 1.1, 3, 40) + poppy(248, 238, 1.1, 6, 40),
    palm: P => palm(70, 278, 142, '#1b7a3e', P.ink, -8) + palm(230, 278, 160, '#1b7a3e', P.ink, 10) + palm(196, 280, 104, '#2a9450', P.ink, 6) + palm(108, 280, 92, '#2a9450', P.ink, -4),
    sail: P => `<path d="M100 238H200L186 260H116Z" fill="#fff"/><path d="M100 238H200L196 245H104Z" fill="#ff7a12"/><rect x="148" y="146" width="4" height="94" fill="${P.ink}"/><path d="M156 150C186 176 196 204 196 230H156Z" fill="#fff"/><path d="M144 160C124 182 112 206 108 230H144Z" fill="#dfe8ff"/><path d="M156 196H190C194 208 196 220 196 230H156Z" fill="#1b3fdd"/><rect x="84" y="266" width="130" height="3" rx="1.5" fill="#fff" opacity=".8"/><rect x="104" y="274" width="80" height="3" rx="1.5" fill="#fff" opacity=".6"/>`,
    bats: P => [-1, 1].map(k => `<g transform="translate(150 206) rotate(${k * 38})"><path d="M-3.5 78C-3.5 30-10 6-10.5-40-10.5-72-6-80 0-80S10.5-72 10.5-40C10 6 3.5 30 3.5 78Z" fill="${k > 0 ? '#ffffff' : '#ff7a12'}" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M-3.5 40H3.5L3.5 76H-3.5Z" fill="${P.ink}"/><rect x="-8" y="75" width="16" height="7" rx="3" fill="${P.ink}"/><rect x="-10" y="-34" width="20" height="6" fill="#1b3fdd"/></g>`).join('') + ball(150, 206, 25, SKY.noon, { st: 8 }),
    field: P => `<path d="M150 160L276 222 150 288 24 222Z" fill="#2f9a4c"/><path d="M150 186L232 228 150 272 68 228Z" fill="#d98b4a"/><path d="M150 202L206 230 150 260 94 230Z" fill="#35a853"/><ellipse cx="150" cy="231" rx="16" ry="8" fill="#d98b4a"/><path d="M150 272L24 206M150 272L276 206" stroke="#fff" stroke-width="3"/><path d="M144 268l6-3.5 6 3.5v4l-6 3.5-6-3.5Z" fill="#fff"/><path d="M200 230l6-3 6 3-6 3ZM144 202l6-3 6 3-6 3ZM88 230l6-3 6 3-6 3Z" fill="#fff" stroke="#fff" stroke-width="2"/>`,
    pennant: P => `<path d="M40 280L112 176 142 214 168 182 262 280Z" fill="${P.nearD}"/><path d="M112 176L142 214 132 228 120 214 110 232 100 212Z" fill="#fff"/><rect x="109" y="96" width="5" height="84" fill="${P.ink}"/><path d="M114 98L226 122 114 148Z" fill="#ff7a12" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M122 110L196 123 122 137Z" fill="#fff"/>`,
    plate: P => `<path d="M92 176H208V224L150 268 92 224Z" fill="${P.ink}" transform="translate(5 8)"/><path d="M92 176H208V224L150 268 92 224Z" fill="#fff"/><path d="M104 187H196V218L150 253 104 218Z" fill="none" stroke="#1b3fdd" stroke-width="4"/>` + ball(150, 212, 21, SKY.noon, { st: 8 }),
    hawk: P => { // a red tailed hawk over the canyon
      const wing = k => `<g transform="scale(${k} 1)"><path d="M4-14C24-36 60-46 94-38L128-44 114-32 130-28 113-22 124-13 106-13 111-5C80-10 46 0 14 20L2 22Z" fill="${P.ink}"/><path d="M18-14C38-28 66-33 92-28 68-26 42-16 22 0Z" fill="#fff"/><path d="M34-15L46-20M50-20L62-24M66-24L78-26" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/></g>`;
      return `<g transform="translate(150 192) rotate(-5) scale(1.04)"><path d="M-10 16L-25 54Q0 66 25 54L10 16Z" fill="#ff7a12" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-6 24L-11 54M0 24V57M6 24L11 54" stroke="${P.ink}" stroke-width="3"/>${wing(1)}${wing(-1)}<path d="M-13-16C-14-34 14-34 13-16L10 22C6 32-6 32-10 22Z" fill="#fff" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-13-17C-14-35 14-35 13-17 8-10-8-10-13-17Z" fill="${P.ink}"/><path d="M-5-15H5L0-4Z" fill="#ffdc26"/><path d="M-5 0v7M0 4v8M5 0v7M-3 14v5M3 14v5" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/></g>`;
    },
    crown: P => `<g transform="translate(150 200)"><path d="M-84 34H84V56C40 68-40 68-84 56Z" fill="${P.ink}" transform="translate(4 7)"/><path d="M-80 32L-92-18-56 6-40-34-16 2 0-50 16 2 40-34 56 6 92-18 80 32Z" fill="${P.ink}" transform="translate(4 7)"/><path d="M-80 32L-92-18-56 6-40-34-16 2 0-50 16 2 40-34 56 6 92-18 80 32Z" fill="#ffdc26" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M-84 32C-40 44 40 44 84 32V54C40 66-40 66-84 54Z" fill="#1b3fdd" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>${[[-92, -22, 9], [-40, -40, 10], [40, -40, 10], [92, -22, 9]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#ff7a12" stroke="${P.ink}" stroke-width="3.5"/>`).join('')}${[-60, -30, 0, 30, 60].map(x => `<path d="M${x} ${52 - Math.abs(x) * .04 - 9}l6 5.5-6 5.5-6-5.5Z" fill="#fff"/>`).join('')}</g>` + `<circle cx="150" cy="142" r="20" fill="${P.ink}"/>` + ball(150, 142, 16.5, { sun: '#fff', sunD: '#e8eeff' }, { st: 7 }),
    bucket: P => `<path d="M100 206C92 120 208 120 200 206" fill="none" stroke="${P.ink}" stroke-width="5"/><ellipse cx="150" cy="206" rx="50" ry="13" fill="${P.ink}"/>` + [[150, 156], [130, 172], [170, 172], [116, 194], [150, 188], [184, 194]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="22" fill="${P.ink}"/>` + ball(c[0], c[1], 19, SKY.noon, { st: 7 })).join('') + `<path d="M98 204Q150 236 202 204L188 284Q150 298 112 284Z" fill="${P.ink}" transform="translate(4 6)"/><path d="M98 200Q150 224 202 200L188 284Q150 298 112 284Z" fill="#fff" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M103 236Q150 264 197 236L193 258Q150 284 107 258Z" fill="#1b3fdd"/>`,
    paper: P => `<g transform="translate(150 220) rotate(-7)"><path d="M-64-62H64V58H-64Z" fill="${P.ink}" transform="translate(5 8)"/><path d="M-64-62H64V58H-64Z" fill="#fff" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M-54-52H54V-26H-54Z" fill="#1b3fdd"/><text x="0" y="-32" text-anchor="middle" font-family="'Bowlby One',sans-serif" font-size="20" fill="#ffdc26">DUKES</text><path d="M-54-16H-6V22H-54Z" fill="#ff9d2e"/><path d="M-54 22V12L-40-2-30 8-20-4-6 12V22Z" fill="#1f49dd"/><path d="M6-12H54M6 0H54M6 12H54M6 24H54M-54 34H54M-54 46H30" stroke="${P.ink}" stroke-width="3.5" opacity=".75"/></g>`,
    lights: P => beam(52, 280, 170, 1, 74) + beam(248, 280, 170, -1, 74) + tower(52, 280, 170, P, 1) + tower(248, 280, 170, P, 1) + `<path d="M150 214L262 268 150 300 38 268Z" fill="#1d7a3c"/><path d="M150 234L212 264 150 290 88 264Z" fill="#c97d3f"/><path d="M150 246L188 264 150 280 112 264Z" fill="#23904a"/>`
  };

  /* a team's own label, 300 x 380 */
  let uid = 0;
  function teamLabel(t, o = {}) {
    const time = TIME[t.age], P = SKY[time], id = 'arc' + (++uid);
    const sun = { dawn: [150, 196, 74], noon: [150, 118, 62], gold: [150, 160, 92], night: [214, 74, 32] }[time];
    const nm = t.name.toUpperCase(), size = Math.min(44, 258 / (nm.length * .83));
    let s = scene({ w: 300, h: 380, time, hy: 246, sx: sun[0], sy: sun[1], sr: sun[2], lakeH: 40, amp: 66 });
    s += `<path d="M0 278Q80 266 150 274T300 270V380H0Z" fill="${P.hill}"/><path d="M0 292Q90 282 170 290T300 284V380H0Z" fill="${P.hillD}"/>`;
    s += EMBLEM[t.art](P);
    s += letters(o.top || t.age + 'U', 150, 78, 72, { depth: 7, face: time === 'noon' || time === 'dawn' ? '#fff' : '#fff' });
    s += `<defs><path id="${id}" d="M8 344Q150 ${f(344 - 26)} 292 344"/></defs><path d="M0 306Q150 280 300 306V380H0Z" fill="#1b3fdd"/><path d="M0 306Q150 280 300 306" fill="none" stroke="#fff" stroke-width="4"/>`;
    s += letters(nm, 0, 0, size, { path: id, depth: 3, face: '#ffdc26' });
    s += `<text x="150" y="365" text-anchor="middle" font-family="Cabin,sans-serif" font-weight="700" font-size="12.5" fill="#fff">West Coast Dukes, Lake Elsinore</text>`;
    s += `<rect x="6" y="6" width="288" height="368" rx="7" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="1.5" y="1.5" width="297" height="377" rx="10" fill="none" stroke="#1b3fdd" stroke-width="3"/>`;
    return svg(300, 380, s, `class="lbl" role="img" aria-label="${t.age}U ${t.name} label"`);
  }

  // the drawing on its own, for the picture buttons
  const emblem = (k, time = 'gold') => { const P = SKY[time]; return svg(250, 210, `<rect width="250" height="210" fill="${P.sky}"/>` + rays(125, 110, 18, 190, P.ray, .25) + `<path d="M0 176Q120 164 250 172V210H0Z" fill="${P.hill}"/><g transform="translate(-25 -92)">${EMBLEM[k](P)}</g>`, 'aria-hidden="true"'); };

  const frame = (w, h) => `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="7" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="10" fill="none" stroke="#1b3fdd" stroke-width="3"/>`;

  /* club honors: one pennant on the line for every PGF berth, and the crown for the title */
  function honors(n, titles) {
    const P = SKY.noon, id = 'arc' + (++uid), C = ['#1b3fdd', '#ffffff', '#ff7a12']; let s = scene({ w: 360, h: 230, time: 'noon', hy: 142, sx: 180, sy: 98, sr: 66, lakeH: 30, amp: 58, rays: 26 }) + `<path d="M0 160Q100 150 190 156T360 152V230H0Z" fill="${P.hill}"/>`;
    const line = x => 22 + 26 * (1 - Math.pow((x - 180) / 168, 2));
    let d = ''; for (let i = 0; i <= 20; i++) { const x = 12 + i * 16.8; d += (i ? 'L' : 'M') + f(x) + ' ' + f(line(x)); }
    s += `<path d="${d}" fill="none" stroke="${P.ink}" stroke-width="2.5"/>`;
    for (let i = 0; i < n; i++) { const x = 12 + (i + .5) * 336 / n, y = line(x), a = (line(x + 5) - line(x - 5)) * 5.7; s += `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M-15 0H15L0 34Z" fill="${C[i % 3]}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>`; }
    s += `<g transform="translate(180 121) scale(.5) translate(-150 -200)">${EMBLEM.crown(P)}</g>`;
    s += `<defs><path id="${id}" d="M14 200Q180 176 346 200"/></defs><path d="M0 163Q180 136 360 163V230H0Z" fill="#1b3fdd"/><path d="M0 163Q180 136 360 163" fill="none" stroke="#fff" stroke-width="4"/>`;
    s += letters(`${n} PGF BERTHS`, 0, 0, 33, { path: id, depth: 3, face: '#ffdc26' }) + `<text x="180" y="215" text-anchor="middle" font-family="Cabin,sans-serif" font-weight="700" font-size="17" fill="#fff">and ${titles} PGF championship</text>`;
    return svg(360, 230, s + frame(360, 230), `class="lbl" role="img" aria-label="${n} PGF berths and ${titles} PGF championship"`);
  }

  /* a small label for a girl who has picked her college: the college up top, her name on the banner */
  function commitLabel(name, college, yr, div) {
    const time = yr % 2 ? 'noon' : 'gold', P = SKY[time], id = 'arc' + (++uid), sz = (w, m) => Math.min(m, 262 / (w.length * .84)), a = name.toUpperCase().split(' '), last = a.pop(), fst = a.join(' '), C = college.map(c => c.toUpperCase());
    let s = scene({ w: 300, h: 310, time, hy: 182, sx: 168, sy: 146, sr: 70, amp: 56, lakeH: 26, rays: 22 }) + `<path d="M0 206Q90 194 170 202T300 198V310H0Z" fill="${P.hill}"/>`;
    s += `<rect x="72" y="104" width="6" height="112" rx="3" fill="${P.ink}"/><circle cx="75" cy="103" r="6" fill="#fff" stroke="${P.ink}" stroke-width="3"/><path d="M78 110L240 143 78 176Z" fill="#ff7a12" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><text x="88" y="153" font-family="'Bowlby One',sans-serif" font-size="27" fill="#fff">${yr}</text>`;
    s += letters(C[0], 150, 52, sz(C[0], 36), { depth: 4 }) + letters(C[1], 150, 88, sz(C[1], C[1] === 'UNIVERSITY' || C[1] === 'COLLEGE' ? 25 : 34), { depth: 4 });
    s += `<defs><path id="${id}" d="M8 246Q150 228 292 246"/><path id="${id}b" d="M8 276Q150 260 292 276"/></defs><path d="M0 220Q150 196 300 220V310H0Z" fill="#1b3fdd"/><path d="M0 220Q150 196 300 220" fill="none" stroke="#fff" stroke-width="4"/>`;
    s += letters(fst, 0, 0, sz(fst, 21), { path: id, depth: 2 }) + letters(last, 0, 0, sz(last, 29), { path: id + 'b', depth: 3, face: '#ffdc26' }) + `<text x="150" y="297" text-anchor="middle" font-family="Cabin,sans-serif" font-weight="700" font-size="14" fill="#fff">Class of ${yr}, ${div}</text>`;
    return svg(300, 310, s + frame(300, 310), `class="lbl" role="img" aria-label="${name}, class of ${yr}, ${college.join(' ')}"`);
  }

  // page tops: every page has its own hour of the day and its own drawing, standing in front of the sun
  function strip(time, pos, W = 1280, H = 210, k) {
    const P = SKY[time], small = W < 700, x = W * pos[0], s = small ? .66 : .86, base = small ? 138 : 200;
    return svg(W, H, scene({ w: W, h: H, time, hy: H * .74, sx: x, sy: H * pos[1], sr: H * pos[2], amp: H * .42, lakeH: H * .16, rays: small ? 24 : 34 }) + `<path d="M0 ${H * .92}Q${W * .3} ${H * .86} ${W * .55} ${H * .91}T${W} ${H * .88}V${H}H0Z" fill="${P.hill}"/>` + (k ? `<g transform="translate(${f(x - 150 * s)} ${f(base - 288 * s)}) scale(${s})">${EMBLEM[k](P)}</g>` : ''), `preserveAspectRatio="${small ? 'xMax' : 'xMid'}YMax slice" aria-hidden="true"`);
  }
  // the number on a softball, for players the club has not posted a portrait of. 18U plays under the lights
  function numberBall(n, time = 'gold') {
    const P = SKY[time], nt = time === 'night'; return svg(200, 200, `<rect width="200" height="200" fill="${P.sky}"/>` + rays(100, 100, 20, 160, P.ray, .25) + (nt ? stars(200, 70, 9) + beam(26, 200, 150, 1, 60) + beam(174, 200, 150, -1, 60) + tower(26, 200, 150, P, 1) + tower(174, 200, 150, P, 1) : '') + ball(100, nt ? 112 : 100, nt ? 70 : 82, P) + letters(n, 100, (n.length > 1 ? 126 : 130) + (nt ? 10 : 0), (n.length > 2 ? 48 : 72) * (nt ? .92 : 1), { depth: 5 }), 'preserveAspectRatio="xMidYMid slice" aria-hidden="true"');
  }

  window.ART = { SKY, TIME, scene, svg, bank, palm, tower, beam, poppy, ball, teamLabel, honors, commitLabel, emblem, strip, numberBall, letters, rays, stars };
})();

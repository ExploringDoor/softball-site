// Home stage: night sky, softball moon, the Flatirons and two real Stars in the air.
(() => {
  const stage = document.getElementById('stage'); if (!stage) return;
  // box = x, y, size of each constellation. One layout for phones, one for wide screens.
  const L = {
    phone: { w: 375, h: 476, moon: [194, 350, 138], img: [44, 188, 286], r: 2.5, R: 4.7, fs: 10, box: { 2014: [16, 78, 44], 2015: [78, 76, 50], 2016: [148, 74, 50], 2017: [310, 74, 46], 2018: [14, 148, 46], 2019: [84, 150, 40], 2020: [150, 146, 40], 2021: [314, 143, 42], 2022: [14, 216, 36], 2023: [317, 208, 40], 2024: [14, 278, 32], 2025: [220, 104, 72], New: [330, 264, 26] }, lab: { 2025: [298, 178], 2023: [337, 253] } },
    wide: { w: 1280, h: 700, moon: [905, 420, 262], img: [634, 134, 548], r: 3.6, R: 7.6, fs: 13, box: { 2014: [58, 100, 80], 2015: [184, 98, 90], 2016: [322, 96, 88], 2017: [454, 96, 90], 2018: [60, 228, 84], 2019: [196, 232, 72], 2020: [326, 230, 72], 2021: [458, 230, 80], 2022: [588, 132, 74], 2023: [1176, 316, 74], 2024: [586, 268, 58], 2025: [1122, 128, 104], New: [1194, 432, 52] }, lab: { 2025: [1240, 236], 2023: [1213, 394], New: [1221, 516] } }
  };
  const ridge = (g) => {
    const s = g.w / (g.w > 700 ? 1280 : 660), k = g.w > 700 ? .66 : .44;
    const P = (a) => 'M' + a.map(([p, q]) => (p * s).toFixed(1) + ' ' + (g.h - (200 - q) * k).toFixed(1)).join('L') + 'Z';
    const back = [[-10, 220], [-10, 120], [60, 92], [130, 108], [220, 60], [300, 84], [392, 40], [470, 78], [560, 52], [640, 90], [735, 66], [840, 98], [930, 58], [1030, 92], [1120, 44], [1210, 84], [1300, 62], [1300, 220]];
    const front = [[-10, 220], [-10, 150], [46, 134], [84, 142], [132, 84], [160, 54], [182, 70], [208, 128], [232, 132], [268, 70], [302, 26], [326, 42], [352, 118], [374, 122], [412, 58], [440, 30], [460, 46], [492, 128], [520, 130], [552, 90], [574, 74], [594, 92], [622, 140], [720, 150], [800, 138], [900, 152], [1010, 132], [1100, 148], [1200, 128], [1300, 146], [1300, 220]];
    const face = [[[132, 84], [160, 54], [176, 128], [150, 176]], [[268, 70], [302, 26], [318, 118], [286, 182]], [[412, 58], [440, 30], [456, 124], [428, 180]], [[552, 90], [574, 74], [586, 136], [566, 176]]];
    return `<path class="r1" d="${P(back)}"/><path class="r2" d="${P(front)}"/>${face.map((f) => `<path class="r3" d="${P(f)}"/>`).join('')}`;
  };
  const seams = ([cx, cy, r]) => {
    let d = '', t = '';
    [-1, 1].forEach((s) => {
      const ox = cx + s * r * 1.42, q = r * 1.02; let go = false;
      for (let a = -46; a <= 46; a += 2) {
        const b = (s < 0 ? a : 180 - a) * Math.PI / 180, x = ox + q * Math.cos(b), y = cy + q * Math.sin(b);
        if (Math.hypot(x - cx, y - cy) > r - 2) continue;
        d += (go ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); go = true;
        if (a % 6 === 0) { const u = r * .045, nx = Math.cos(b), ny = Math.sin(b); [-1, 1].forEach((m) => { t += `M${x.toFixed(1)} ${y.toFixed(1)}L${(x + m * nx * u * 1.3).toFixed(1)} ${(y + m * ny * u * 1.3 - u).toFixed(1)}`; }); }
      }
    });
    return `<path class="seam" d="${d}"/><path class="stitch" d="${t}"/>`;
  };
  let cur = ['2025', 0], mode = '';
  const at = (y, i) => { const [bx, by, s] = L[mode].box[y], p = SKY.F[y].p[i]; return [bx + p[0] * s / 100, by + p[1] * s / 100]; };
  const all = () => SKY.years.flatMap((y) => SKY.F[y].p.map((_, i) => { const [x, z] = at(y, i); return { y, i, x, z }; }));
  const xy = (p) => p.map((v) => v.toFixed(1)).join(' ');

  function draw() {
    const m = innerWidth < 760 ? 'phone' : 'wide'; if (m === mode) return; mode = m;
    const g = L[m], [ix, iy, iw] = g.img;
    const cons = SKY.years.map((y) => { const [bx, by, s] = g.box[y], f = SKY.F[y];
      return `<g class="con" data-y="${y}"><path class="cl" d="${f.e.map(([a, b]) => 'M' + xy(at(y, a)) + 'L' + xy(at(y, b))).join('')}"/>${f.p.map((_, i) => { const [x, z] = at(y, i); return `<path class="s0" d="${SKY.star(x, z, g.r * (1 + ((i * 7) % 5) * .09), -90 + (i * 23) % 40)}"/><path class="s1" d="${SKY.star(x, z, g.R, -98)}"/>`; }).join('')}<text x="${g.lab[y] ? g.lab[y][0] : bx + s / 2}" y="${g.lab[y] ? g.lab[y][1] : by + s + g.fs * 1.55}" font-size="${g.fs}">${y === 'New' ? 'Newest' : y}</text></g>`; }).join('');
    stage.innerHTML = `<svg viewBox="0 0 ${g.w} ${g.h}" role="img" aria-label="A night sky of ${all().length} stars over the Flatirons, one for each Colorado Stars player committed to college softball, with two Stars players leaping in front of a softball moon"><circle class="moon" cx="${g.moon[0]}" cy="${g.moon[1]}" r="${g.moon[2]}"/>${seams(g.moon)}${ridge(g)}${cons}<image href="img/leap.webp" x="${ix}" y="${iy}" width="${iw}" height="${iw * 1061 / 1060}"/><g id="tag"></g></svg>`;
    light();
  }
  const cls = (y) => `${y === 'New' ? 'Newest' : 'Class of ' + y}: ${SKY.F[y].name.replace(/^The Star$/, 'our own star').replace(/^(The|All) /, (m) => m.toLowerCase())}`;
  // The name goes in one fixed place under the sky, never in a box on top of it.
  function light() {
    const g = L[mode], [y, i] = cur, [x, z] = at(y, i), [n, c] = SKY.list(y)[i];
    stage.querySelectorAll('.con').forEach((e) => e.classList.toggle('on', e.dataset.y === y));
    stage.querySelector('#tag').innerHTML = `<circle class="halo" cx="${x}" cy="${z}" r="${g.R * 1.9}"/>`;
    document.getElementById('who1').innerHTML = `<span>${cls(y)}</span><b>${n}</b><span>${c}</span>`;
    document.getElementById('sayStar').textContent = `${n}, ${c}. ${cls(y)}.`;
  }
  function step() { let [y, i] = cur; if (++i >= SKY.list(y).length) { y = SKY.years[(SKY.years.indexOf(y) + 1) % SKY.years.length]; i = 0; } cur = [y, i]; light(); }
  stage.addEventListener('click', (e) => {
    const v = stage.querySelector('svg').getBoundingClientRect(), g = L[mode], q = g.w / v.width, px = (e.clientX - v.left) * q, pz = (e.clientY - v.top) * q;
    let best, d = 1e9; all().forEach((s) => { const t = Math.hypot(s.x - px, s.z - pz); if (t < d) { d = t; best = s; } });
    if (d > (mode === 'phone' ? 60 : 90) || (cur[0] === best.y && cur[1] === best.i)) return step();
    cur = [best.y, best.i]; light();
  });
  document.getElementById('nextStar').addEventListener('click', step);
  draw(); addEventListener('resize', draw);
})();

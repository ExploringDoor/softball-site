// SAMPLE STATS ENGINE
// Plays out a made up season one possession at a time and keeps a play by play,
// the same way a manager's taps build one at the scorer's table. Every number
// on the stats page is then counted from that play by play, so box scores,
// quarters, plus/minus and season totals always agree with each other.
// Nothing here describes a real team. Names and the seed come from
// src/data/statsDemo.js.

const mulberry = (seed) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

//            use  3rate fg2  fg3  ft   reb  ast  stl  blk  hus  foul
const ROLES = {
  guard:   [1.0, .34, .47, .33, .76, 0.5, 1.7, 1.3, 0.2, 1.1, 0.9],
  shooter: [1.3, .52, .47, .38, .82, 0.6, 0.8, 0.9, 0.2, 0.8, 0.8],
  wing:    [1.0, .28, .50, .32, .70, 1.0, 0.9, 1.1, 0.5, 1.4, 1.0],
  forward: [0.9, .14, .52, .30, .66, 1.5, 0.6, 0.7, 1.0, 1.2, 1.1],
  big:     [1.0, .03, .57, .20, .60, 2.0, 0.4, 0.4, 2.0, 1.0, 1.3],
};
const rate = (role, bench) => {
  const r = ROLES[role] || ROLES.wing, k = bench ? 0.93 : 1;
  return { use: r[0] * (bench ? 0.85 : 1), p3: r[1], fg2: r[2] * k, fg3: r[3] * k, ft: r[4], reb: r[5], ast: r[6], stl: r[7], blk: r[8], hus: r[9], foul: r[10] };
};
const THEM = [["4", "guard"], ["11", "shooter"], ["23", "wing"], ["32", "forward"], ["50", "big"], ["2", "guard"], ["14", "wing"], ["41", "big"]];

// Who is on the floor, by index into the ten players (0 to 4 start).
// [quarter, seconds left when the group comes on, the five]
const ROTATION = [
  [1, 480, [0, 1, 2, 3, 4]], [1, 180, [5, 1, 7, 3, 9]],
  [2, 480, [0, 6, 7, 8, 4]], [2, 270, [0, 1, 2, 3, 4]],
  [3, 480, [0, 1, 2, 3, 4]], [3, 150, [5, 6, 2, 8, 4]],
  [4, 480, [0, 1, 7, 3, 9]], [4, 330, [0, 1, 2, 3, 4]],
];

function playGame(rnd, cfg, players, strength) {
  const qLen = (cfg.quarterMinutes || 8) * 60;
  const scale = qLen / 480;
  const pick = (list, w) => { let t = 0; const ws = list.map(w); for (const x of ws) t += x; let r = rnd() * t; for (let i = 0; i < list.length; i++) { r -= ws[i]; if (r <= 0) return list[i]; } return list[list.length - 1]; };
  const them = THEM.map(([num, role], i) => ({ num, ...rate(role, i > 4), use: rate(role, i > 4).use * (i === 1 ? 1.35 : i === 2 ? 1.2 : 1) }));
  const log = [];
  const score = { us: 0, them: 0 };
  const fouls = players.map(() => 0);
  const out = new Set();
  const done = new Set();
  const jitter = ROTATION.map(([q, at]) => (at === 480 ? 480 : Math.round((at + (rnd() - 0.5) * 80) / 5) * 5));
  let five = [0, 1, 2, 3, 4];
  let q = 1, clock = qLen, teamFouls = { us: 0, them: 0 }, arrow = rnd() < 0.5 ? "us" : "them";

  const add = (team, type, p, extra) => log.push({ q, clock: Math.max(0, Math.round(clock)), team, type, p, us: score.us, them: score.them, five: five.slice(), ...extra });
  const legal = (group) => {
    const g = group.filter((i) => !out.has(i));
    for (let i = 0; g.length < 5 && i < players.length; i++) { const c = (i + 5) % players.length; if (!g.includes(c) && !out.has(c)) g.push(c); }
    return g.slice(0, 5);
  };
  const setFive = (group) => {
    const next = legal(group);
    const off = five.filter((i) => !next.includes(i)), on = next.filter((i) => !five.includes(i));
    five = next;
    if (on.length) add("us", "sub", null, { on, off });
  };
  const usOn = () => five.map((i) => ({ i, ...players[i].r }));
  const themOn = () => (q % 2 ? them.slice(0, 5) : [them[0], them[1], them[2], them[5 + (q > 2 ? 1 : 0)], them[q > 2 ? 7 : 4]]);
  const points = (team, n) => { score[team] += n; };

  const foulOn = (defTeam) => {
    if (defTeam === "us") {
      const f = pick(usOn(), (p) => p.foul);
      add("us", "pf", f.i); fouls[f.i]++; teamFouls.us++;
      if (fouls[f.i] >= 5) { out.add(f.i); setFive(five); }
    } else {
      add("them", "pf", pick(themOn(), (p) => p.foul).num); teamFouls.them++;
    }
  };
  const freeThrows = (team, shooter, n) => {
    let last = false;
    for (let k = 0; k < n; k++) {
      last = rnd() < shooter.ft;
      add(team, last ? "ftm" : "ftx", team === "us" ? shooter.i : shooter.num);
      if (last) points(team, 1);
    }
    return last;
  };
  const rebound = (shotTeam, orRate) => {
    const off = rnd() < orRate;
    const team = off ? shotTeam : shotTeam === "us" ? "them" : "us";
    if (team === "us") {
      if (off && rnd() < 0.14) add("us", "bt", pick(usOn(), (p) => p.hus * p.reb).i);
      add("us", off ? "or" : "dr", pick(usOn(), (p) => p.reb).i);
    } else add("them", off ? "or" : "dr", pick(themOn(), (p) => p.reb).num);
    return off;
  };

  const possession = (team) => {
    const usBall = team === "us";
    const side = (mine) => (mine === usBall ? usOn() : themOn());
    const O = side(true);
    let D = side(false);
    const def = usBall ? "them" : "us";
    const edge = usBall ? strength : -strength;
    if (!usBall) {
      if (rnd() < 0.2) add("us", "def", pick(D, (p) => p.hus * p.stl).i);
      if (rnd() < 0.045) add("us", "fb", pick(D, (p) => p.hus).i);
      if (rnd() < 0.032) {
        const taker = pick(D, (p) => p.hus);
        add("us", "cha", taker.i);
        if (rnd() < 0.42) { const f = pick(O, (p) => p.use); add("us", "chg", taker.i); add("them", "pf", f.num, { offensive: true }); teamFouls.them++; add("them", "to", f.num); return; }
      }
    } else if (rnd() < 0.03) add("us", "fb", pick(O, (p) => p.hus).i);
    if (rnd() < (usBall ? 0.2 : 0.235) - edge * 0.2) {
      const loser = pick(O, (p) => p.use);
      add(team, "to", usBall ? loser.i : loser.num);
      if (rnd() < 0.55) { const s = pick(D, (p) => p.stl); add(def, "stl", usBall ? s.num : s.i); }
      return;
    }
    if (rnd() < 0.15) {
      foulOn(def); D = side(false);
      if (teamFouls[def] >= 5) { const s = pick(O, (p) => p.use); if (!freeThrows(team, s, 2)) rebound(team, 0.12); return; }
    }
    for (let tries = 0; tries < 3; tries++) {
      const s = pick(O, (p) => p.use);
      const three = rnd() < s.p3;
      const made = rnd() < (three ? s.fg3 : s.fg2) + edge;
      const fouled = rnd() < (three ? 0.03 : 0.15);
      const id = usBall ? s.i : s.num;
      if (made) {
        add(team, three ? "3m" : "2m", id);
        points(team, three ? 3 : 2);
        if (rnd() < (usBall ? 0.6 : 0.5)) {
          const mates = O.filter((p) => (usBall ? p.i !== s.i : p.num !== s.num));
          const a = pick(mates, (p) => p.ast);
          add(team, "ast", usBall ? a.i : a.num, { to: id });
        }
        if (fouled) { foulOn(def); freeThrows(team, s, 1); }
        return;
      }
      if (fouled) { foulOn(def); D = side(false); if (!freeThrows(team, s, three ? 3 : 2)) { if (!rebound(team, 0.12)) return; continue; } return; }
      add(team, three ? "3x" : "2x", id);
      if (rnd() < 0.075) { const b = pick(D, (p) => p.blk); add(def, "blk", usBall ? b.num : b.i); }
      if (!rebound(team, usBall ? 0.29 : 0.25)) return;
    }
  };

  const period = (len) => {
    clock = len; teamFouls = { us: 0, them: 0 };
    if (q > 4) setFive([0, 1, 2, 3, 4]);
    let ball = arrow; arrow = arrow === "us" ? "them" : "us";
    while (clock > 0) {
      for (let k = 0; k < ROTATION.length; k++) if (ROTATION[k][0] === q && clock <= jitter[k] * scale && !done.has(k)) { done.add(k); setFive(ROTATION[k][2]); }
      clock -= 11 + rnd() * 14;
      if (clock < 0) clock = 0;
      possession(ball);
      ball = ball === "us" ? "them" : "us";
    }
    add("us", "end", null);
  };
  for (q = 1; q <= 4; q++) period(qLen);
  while (score.us === score.them) { period(qLen / 2); q++; }
  return { log, periods: q - 1 };
}

// ─── Counting ────────────────────────────────────────────────
const blank = () => ({ sec: 0, pts: 0, m2: 0, a2: 0, m3: 0, a3: 0, ftm: 0, fta: 0, or: 0, dr: 0, ast: 0, stl: 0, blk: 0, to: 0, pf: 0, pm: 0, def: 0, fb: 0, bt: 0, cha: 0, chg: 0 });
const PTS = { "2m": 2, "3m": 3, ftm: 1 };
// key, short label, plural name, singular name
export const HUSTLE = [["or", "OR", "Off. rebounds", "off. rebound"], ["dr", "DR", "Def. rebounds", "def. rebound"], ["def", "DEF", "Deflections", "deflection"], ["stl", "STL", "Steals", "steal"], ["blk", "BLK", "Blocks", "block"], ["cha", "CHA", "Charge attempts", "charge attempt"], ["chg", "CHG", "Charges taken", "charge taken"], ["fb", "FB", "Floor burns", "floor burn"], ["bt", "BT", "Backtaps", "backtap"]];

function tally(target, e) {
  const t = e.type;
  if (PTS[t]) target.pts += PTS[t];
  if (t === "2m") { target.m2++; target.a2++; } else if (t === "2x") target.a2++;
  else if (t === "3m") { target.m3++; target.a3++; } else if (t === "3x") target.a3++;
  else if (t === "ftm") { target.ftm++; target.fta++; } else if (t === "ftx") target.fta++;
  else if (t in target) target[t]++;
}
export const attitude = (s, w) => s.or * w.OR + s.dr * w.DR + s.def * w.DEF + s.stl * w.STL + s.blk * w.BLK + s.cha * w.CHA + s.chg * w.CHG + s.fb * w.FB + s.bt * w.BT;
export const fgm = (s) => s.m2 + s.m3;
export const fga = (s) => s.a2 + s.a3;
export const reb = (s) => s.or + s.dr;
export const pctOf = (m, a) => (a ? Math.round((m / a) * 100) : 0);
const sum = (rows) => rows.reduce((a, r) => { for (const k in a) a[k] += r[k] || 0; return a; }, blank());

// Box score and everything else for one game, optionally only some periods.
export function countGame(game, n, cfg, keep = () => true) {
  const qLen = (cfg.quarterMinutes || 8) * 60;
  const us = Array.from({ length: n }, blank), themBy = {}, quarters = [];
  const lineups = {}, pairs = {};
  let five = [0, 1, 2, 3, 4], q = 1, mark = qLen, stint = null;
  const lineKey = (f) => [...f].sort((a, b) => a - b).join("-");
  const open = (f) => { const k = lineKey(f); stint = lineups[k] || (lineups[k] = { five: [...f].sort((a, b) => a - b), sec: 0, pf: 0, pa: 0, stints: 0 }); stint.stints++; };
  const credit = (clock) => { const d = mark - clock; if (d > 0) { for (const i of five) us[i].sec += d; if (stint) stint.sec += d; } mark = clock; };
  const flow = [{ t: 0, m: 0 }];
  let elapsed = 0, lead = { changes: 0, ties: 0, max: 0, sign: 0 }, run = { cur: 0, best: 0 };
  const teamFouls = {};
  open(five);
  for (const e of game.log) {
    const on = keep(e);
    if (e.q !== q) { q = e.q; mark = e.q > 4 ? qLen / 2 : qLen; }
    if (e.type === "sub") { if (on) credit(e.clock); else mark = e.clock; five = e.five; if (on) open(five); continue; }
    if (e.type === "end") { if (on) credit(0); else mark = 0; elapsed += e.q > 4 ? qLen / 2 : qLen; continue; }
    if (!on) continue;
    const qi = e.q - 1;
    quarters[qi] = quarters[qi] || { us: 0, them: 0 };
    const side = e.team === "us" ? (e.p == null ? null : us[e.p]) : e.p == null ? null : themBy[e.p] || (themBy[e.p] = blank());
    if (side) tally(side, e);
    if (e.type === "pf") { const k = e.team + e.q; teamFouls[k] = (teamFouls[k] || 0) + 1; }
    if (e.type === "ast" && e.team === "us") { const k = e.p + ">" + e.to; pairs[k] = (pairs[k] || 0) + 1; }
    const p = PTS[e.type];
    if (p) {
      quarters[qi][e.team] += p;
      const sign = e.team === "us" ? 1 : -1;
      for (const i of e.five) us[i].pm += sign * p;
      if (stint) sign > 0 ? (stint.pf += p) : (stint.pa += p);
      run.cur = sign > 0 ? run.cur + p : 0; run.best = Math.max(run.best, run.cur);
      const m = e.us - e.them + sign * p;
      const s = Math.sign(m);
      if (s === 0) lead.ties++; else if (lead.sign && s !== lead.sign) lead.changes++;
      if (s) lead.sign = s;
      lead.max = Math.max(lead.max, m);
      flow.push({ t: elapsed + ((e.q > 4 ? qLen / 2 : qLen) - e.clock), m });
    }
  }
  const team = sum(us), them = sum(Object.values(themBy));
  for (let i = 0; i < quarters.length; i++) quarters[i] = quarters[i] || { us: 0, them: 0 };
  return { us, team, them, themBy, quarters, lineups: Object.values(lineups).filter((l) => l.sec >= 45).sort((a, b) => b.sec - a.sec), pairs, flow, lead, bestRun: run.best, teamFouls, length: elapsed };
}

// The ten battles. Equal numbers are a tie: it stays in the count but is not a win.
export function tenPack(c, cfg, keyNums) {
  const w = cfg.weights, energy = attitude(c.team, w);
  const cmp = (a, b, lowWins) => (a === b ? "Tie" : (lowWins ? a < b : a > b) ? "Win" : "Loss");
  const keyPts = keyNums.map((n) => (c.themBy[n] ? c.themBy[n].pts : 0));
  const doubles = c.us.filter((p) => p.pts >= 10).length;
  const items = [
    ["Assist war", c.team.ast, c.them.ast, cmp(c.team.ast, c.them.ast)],
    ["Board war", reb(c.team), reb(c.them), cmp(reb(c.team), reb(c.them))],
    ["Turnover war", c.team.to, c.them.to, cmp(c.team.to, c.them.to, true)],
    ["3 balls", c.team.m3, c.them.m3, cmp(c.team.m3, c.them.m3)],
    ["Free throw war", c.team.ftm, c.them.ftm, cmp(c.team.ftm, c.them.ftm)],
    ["Field goal percentage", pctOf(fgm(c.team), fga(c.team)) + "%", pctOf(fgm(c.them), fga(c.them)) + "%", cmp(pctOf(fgm(c.team), fga(c.team)), pctOf(fgm(c.them), fga(c.them)))],
    ["Daily double", "#" + keyNums[0] + " " + keyPts[0] + ", #" + keyNums[1] + " " + keyPts[1], "both under " + cfg.keyTarget, keyPts.every((p) => p < cfg.keyTarget) ? "Win" : "Loss"],
    ["Energy", energy, "goal " + cfg.energyGoal, energy >= cfg.energyGoal ? "Win" : "Loss"],
    ["Charges", c.team.chg, "need 2", c.team.chg >= 2 ? "Win" : "Loss"],
    ["Double figures", doubles, "need 3", doubles >= 3 ? "Win" : "Loss"],
  ].map(([name, us, them, verdict]) => ({ name, us, them, verdict }));
  return { items, won: items.filter((i) => i.verdict === "Win").length };
}

let cache = null;
export function buildSample(input) {
  if (cache && cache.seed === input.seed) return cache.data;
  const cfg = { keyTarget: 14, energyGoal: 60, quarterMinutes: 8, ...input };
  const rnd = mulberry(cfg.seed * 7919 + 13);
  const players = cfg.players.map((p, i) => ({ ...p, i, r: rate(p.role, i > 4) }));
  const n = players.length;
  const keyNums = [THEM[1][0], THEM[2][0]];
  const opps = cfg.opponents || ["Sample Opponent"];
  const games = [];
  for (let g = 0; g < cfg.games; g++) {
    const strength = 0.026 + (rnd() - 0.5) * 0.085;
    const game = playGame(rnd, cfg, players, strength);
    const c = countGame(game, n, cfg);
    const score = c.quarters.reduce((a, x) => ({ us: a.us + x.us, them: a.them + x.them }), { us: 0, them: 0 });
    games.push({ n: g + 1, opp: opps[g % opps.length], home: g % 2 === 0, ...game, count: c, score, win: score.us > score.them, pack: tenPack(c, cfg, keyNums), energy: attitude(c.team, cfg.weights) });
  }

  // ── Season ──
  const w = cfg.weights;
  const totals = Array.from({ length: n }, blank), gp = players.map(() => 0);
  const pairs = {}, byQ = [0, 1, 2, 3].map(() => ({ us: 0, them: 0, w: 0, l: 0, t: 0 }));
  const half = { ahead: [0, 0], tied: [0, 0], behind: [0, 0] };
  const foulsQ = [0, 0, 0, 0], foulP = players.map(() => ({ q1: 0, half2: 0, four: 0, out: 0 }));
  let bonusGiven = 0, quartersPlayed = 0;
  const packRec = {};
  const clutch = { games: 0, w: 0, l: 0, us: blank(), them: blank(), by: players.map(blank) };
  const hustleWin = { hit: [0, 0], miss: [0, 0] };
  const qLen = cfg.quarterMinutes * 60;
  for (const g of games) {
    const c = g.count;
    c.us.forEach((s, i) => { if (s.sec > 0) gp[i]++; for (const k in s) totals[i][k] += s[k]; });
    for (const k in c.pairs) pairs[k] = (pairs[k] || 0) + c.pairs[k];
    c.quarters.slice(0, 4).forEach((x, i) => { byQ[i].us += x.us; byQ[i].them += x.them; x.us > x.them ? byQ[i].w++ : x.us < x.them ? byQ[i].l++ : byQ[i].t++; });
    const h = c.quarters[0].us + c.quarters[1].us - c.quarters[0].them - c.quarters[1].them;
    half[h > 0 ? "ahead" : h < 0 ? "behind" : "tied"][g.win ? 0 : 1]++;
    for (let i = 1; i <= 4; i++) { const f = c.teamFouls["us" + i] || 0; foulsQ[i - 1] += f; quartersPlayed++; if (f >= 5) bonusGiven++; }
    const pfHalf = players.map(() => 0), pfQ1 = players.map(() => 0);
    for (const e of g.log) if (e.type === "pf" && e.team === "us") { if (e.q <= 2) pfHalf[e.p]++; if (e.q === 1) pfQ1[e.p]++; }
    c.us.forEach((s, i) => { if (pfQ1[i]) foulP[i].q1++; if (pfHalf[i] >= 2) foulP[i].half2++; if (s.pf >= 4) foulP[i].four++; if (s.pf >= 5) foulP[i].out++; });
    for (const it of g.pack.items) { const r = packRec[it.name] || (packRec[it.name] = { w: 0, l: 0, t: 0, whenWon: [0, 0], whenLost: [0, 0] }); if (it.verdict === "Win") { r.w++; r.whenWon[g.win ? 0 : 1]++; } else if (it.verdict === "Loss") { r.l++; r.whenLost[g.win ? 0 : 1]++; } else r.t++; }
    hustleWin[g.energy >= cfg.energyGoal ? "hit" : "miss"][g.win ? 0 : 1]++;
    // Clutch: last 4:00 of the 4th and all of overtime, score within 5 before the play.
    let any = false;
    for (const e of g.log) {
      if (e.p == null || !((e.q === 4 && e.clock <= 240) || e.q > 4) || Math.abs(e.us - e.them) > 5) continue;
      any = true;
      if (e.team === "us") { tally(clutch.us, e); tally(clutch.by[e.p], e); } else tally(clutch.them, e);
    }
    if (any) { clutch.games++; g.win ? clutch.w++ : clutch.l++; }
  }
  const team = sum(totals);
  const them = sum(games.map((g) => g.count.them));
  const topMin = Math.max(...totals.map((t) => t.sec));
  const season = players.map((p, i) => {
    const t = totals[i], att = attitude(t, w), min = t.sec / 60;
    return { ...p, gp: gp[i], t, att, min, apm: min ? att / min : 0, qualifies: t.sec >= topMin * 0.2 };
  });
  const wins = games.filter((g) => g.win).length;
  const pairList = Object.entries(pairs).map(([k, v]) => { const [a, b] = k.split(">").map(Number); return { from: a, to: b, n: v }; }).sort((a, b) => b.n - a.n);
  // The game the page walks through: a close home win with a good 10 Pack.
  const margin = (g) => g.score.us - g.score.them;
  const fit = (g) => g.pack.won * 2 + (g.home ? 1.5 : 0) - Math.abs(margin(g) - 7) * 0.6 - (g.periods > 4 ? 3 : 0) - (g.score.us > 75 ? 2 : 0);
  const showcase = [...games].filter((g) => g.win).sort((a, b) => fit(b) - fit(a))[0] || games[0];
  const data = {
    cfg, players, keyNums, games, game: showcase,
    season: { players: season, team, them, wins, losses: games.length - wins, byQ, half, foulsQ, bonusGiven, quartersPlayed, foulP, packRec, clutch, hustleWin, pairs: pairList,
      energy: games.reduce((a, g) => a + g.energy, 0), minutes: games.reduce((a, g) => a + g.count.length, 0) / 60 },
  };
  cache = { seed: input.seed, data };
  return data;
}

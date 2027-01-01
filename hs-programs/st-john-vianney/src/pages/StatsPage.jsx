// TEAM STATS: HOW IT WORKS (sample)
// A phone first walk through of how student managers keep stats at the
// scorer's table and everything the coaches get out of it. The team, the game
// and the season on this page are made up (src/data/statsDemo.js) and every
// number is counted from one simulated play by play (src/lib/statsSim.js), so
// the box score, the quarters and the season totals all agree.
// The program's name, colors and logo come from site.js and theme.css.
import { useMemo, useState } from "react";
import "./stats.css";
import { site } from "../data/site";
import { statsDemo } from "../data/statsDemo";
import { Logo, PageHead, Section, Sample, SampleLine, Filter, Stats, Bar, Buttons, Source, More } from "../shared/ui";
import { buildSample, countGame, attitude, fgm, fga, reb, pctOf, HUSTLE } from "../lib/statsSim";

const short = (name) => { const p = String(name).split(" "); return p.length > 1 ? `${p[0][0]}. ${p.slice(1).join(" ")}` : name; };
const last = (name) => String(name).split(" ").slice(-1)[0];
const mins = (sec) => Math.round(sec / 60);
const signed = (n) => (n > 0 ? `+${n}` : String(n));
const one = (n) => n.toFixed(1);
const apm = (n) => n.toFixed(3).replace(/^0/, "");
const ma = (m, a) => `${m}/${a}`;

const Phone = ({ label, children }) => (
  <div className="phone deep" role="group" aria-label={label}>
    <div className="phone-bar"><Logo /><span>{site.statsName}</span><i>Sample</i></div>
    <div className="phone-body">{children}</div>
  </div>
);
const Verdict = ({ v }) => <span className={`verdict ${v.toLowerCase()}`}>{v}</span>;
// A table with a lot of columns. A small screen shows the main ones and the rest on a tap
// (cells with the class "x" are the rest). With all of them open the names (class "who")
// stay in place while the numbers slide, and the right edge fades while there is more.
const WideTable = ({ children }) => {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className={`tbl-wrap wide-tbl${all ? " all" : ""}`}>{children}</div>
      <button type="button" className="linkbtn wide-more" onClick={() => setAll(!all)}>{all ? "Show the main columns" : "Show every column"}</button>
    </>
  );
};

// ─── 1. The scorer screen: tap the stat, then the player ───────
const TAPS = [
  ["2m", "Made 2", 2], ["3m", "Made 3", 3], ["ftm", "Made FT", 1], ["x", "Missed shot", 0],
  ["dr", "Def rebound", 0], ["or", "Off rebound", 0], ["ast", "Assist", 0], ["to", "Turnover", 0],
  ["stl", "Steal", 0], ["blk", "Block", 0], ["def", "Deflection", 0], ["fb", "Floor burn", 0],
  ["bt", "Backtap", 0], ["chg", "Charge taken", 0], ["pf", "Foul", 0],
];
const WEIGHT_KEY = { or: "OR", dr: "DR", def: "DEF", stl: "STL", blk: "BLK", chg: "CHG", fb: "FB", bt: "BT" };

function Scorer({ D, half }) {
  const five = D.players.slice(0, 5);
  const start = { us: half.team.pts, them: half.them.pts, energy: attitude(half.team, D.cfg.weights) };
  const [stat, setStat] = useState(null);
  const [log, setLog] = useState([]);
  const pts = log.reduce((a, e) => a + e.pts, 0), en = log.reduce((a, e) => a + e.en, 0);
  const tapPlayer = (p) => {
    if (!stat) return;
    const [key, label, points] = stat;
    const en1 = WEIGHT_KEY[key] ? D.cfg.weights[WEIGHT_KEY[key]] : 0;
    setLog([{ id: Date.now(), text: `#${p.num} ${last(p.name)}: ${label.toLowerCase()}`, pts: points, en: en1 }, ...log]);
    setStat(null);
  };
  return (
    <Phone label="Sample scorer screen">
      <div className="sc-score">
        <div><small>{site.mascot}</small><b>{start.us + pts}</b></div>
        <div className="sc-mid"><span>Q3</span><span>5:40</span></div>
        <div><small>{last(D.game.opp)}</small><b>{start.them}</b></div>
      </div>
      <div className="sc-energy"><span>Energy {start.energy + en}</span><span>Goal {D.cfg.energyGoal}</span></div>
      <Bar p={(start.energy + en) / D.cfg.energyGoal} />
      <div className="sc-label">{stat ? `Now tap the player: ${stat[1].toLowerCase()}` : "On the court. Tap a stat first."}</div>
      <div className={`sc-five${stat ? " armed" : ""}`}>
        {five.map((p) => <button type="button" key={p.num} onClick={() => tapPlayer(p)} disabled={!stat}><b>{p.num}</b><span>{last(p.name)}</span></button>)}
      </div>
      <div className="sc-taps">
        {TAPS.map((t) => <button type="button" key={t[0]} className={`${stat && stat[0] === t[0] ? "on" : ""}${WEIGHT_KEY[t[0]] ? " hus" : ""}`} aria-pressed={!!stat && stat[0] === t[0]} onClick={() => setStat(stat && stat[0] === t[0] ? null : t)}>{t[1]}</button>)}
      </div>
      <div className="sc-log" aria-live="polite">
        {log.length === 0 ? <p>Try it: tap Deflection, then a player.</p> : log.slice(0, 3).map((e) => <p key={e.id}>{e.text}{e.pts ? ` (+${e.pts})` : ""}{e.en ? ` (energy +${e.en})` : ""}</p>)}
        <button type="button" disabled={!log.length} onClick={() => setLog(log.slice(1))}>Undo{log.length ? `: ${log[0].text.split(": ")[1]}` : ""}</button>
      </div>
    </Phone>
  );
}

// ─── 2. Halftime on the coach's phone ──────────────────────────
function Halftime({ D, half }) {
  const w = D.cfg.weights;
  const rows = D.players.map((p, i) => ({ p, s: half.us[i], att: attitude(half.us[i], w) })).filter((r) => r.s.sec > 0);
  const leaders = [...rows].sort((a, b) => b.att - a.att).slice(0, 3);
  const trouble = rows.filter((r) => r.s.pf >= 2);
  const quiet = rows.filter((r) => r.att === 0 && r.s.pts === 0 && r.s.ast === 0);
  const best = [...half.lineups].filter((l) => l.sec >= 90).sort((a, b) => b.pf - b.pa - (a.pf - a.pa))[0];
  const energy = attitude(half.team, w);
  const shot = (t) => `${ma(fgm(t), fga(t))} (${pctOf(fgm(t), fga(t))}%)`;
  const line = (label, us, them) => <tr><th scope="row">{label}</th><td>{us}</td><td>{them}</td></tr>;
  return (
    <Phone label="Sample halftime sheet">
      <div className="sc-score">
        <div><small>{site.mascot}</small><b>{half.team.pts}</b></div>
        <div className="sc-mid"><span>Half</span></div>
        <div><small>{last(D.game.opp)}</small><b>{half.them.pts}</b></div>
      </div>
      <table className="mini">
        <thead><tr><th>First half</th><th>Us</th><th>Them</th></tr></thead>
        <tbody>
          {line("Field goals", shot(half.team), shot(half.them))}
          {line("Threes", ma(half.team.m3, half.team.a3), ma(half.them.m3, half.them.a3))}
          {line("Free throws", ma(half.team.ftm, half.team.fta), ma(half.them.ftm, half.them.fta))}
          {line("Rebounds", reb(half.team), reb(half.them))}
          {line("Turnovers", half.team.to, half.them.to)}
        </tbody>
      </table>
      <div className="ht-block">
        <h4>Energy: {energy} at the half, pace {energy * 2} against a goal of {D.cfg.energyGoal}</h4>
        {leaders.map((r) => (
          <div className="ht-row" key={r.p.num}><span>#{r.p.num} {last(r.p.name)}</span><span>{r.att} pts in {mins(r.s.sec)} min</span><b>{apm(r.s.sec ? r.att / (r.s.sec / 60) : 0)}</b></div>
        ))}
      </div>
      <div className="ht-block">
        <h4>Foul trouble</h4>
        <p>{trouble.length ? trouble.map((r) => `#${r.p.num} ${last(r.p.name)} (${r.s.pf})`).join(", ") : "Nobody has two."}</p>
      </div>
      {best && <div className="ht-block"><h4>Best unit so far</h4><p>{best.five.map((i) => last(D.players[i].name)).join(", ")}: {signed(best.pf - best.pa)} in {mins(best.sec)} minutes.</p></div>}
      {quiet.length > 0 && <div className="ht-block"><h4>Played, nothing charted</h4><p>{quiet.map((r) => `#${r.p.num} ${last(r.p.name)}`).join(", ")}</p></div>}
    </Phone>
  );
}

// ─── 3. After the horn ─────────────────────────────────────────
function BoxScore({ D }) {
  const g = D.game, c = g.count;
  // The numbers of one line. "x": the columns a phone leaves for a tap.
  const nums = (s, min, pm) => [
    [min], [s.pts, "strong"], [ma(s.m2, s.a2), "x"], [ma(s.m3, s.a3), "x"], [ma(s.ftm, s.fta), "x"], [s.or, "x"], [s.dr, "x"],
    [reb(s)], [s.ast], [s.stl], [s.blk, "x"], [s.to, "x"], [s.pf, "x"], [pm, "x"],
  ].map(([v, cls = ""], i) => <td key={i} className={`num ${cls}`}>{v}</td>);
  const row = (p, s) => <tr key={p.num}><td className="num">{p.num}</td><td className="strong who">{short(p.name)}</td>{nums(s, mins(s.sec), signed(s.pm))}</tr>;
  const total = (label, s, us) => <tr className={us ? "us" : ""}><td /><td className="strong who">{label}</td>{nums(s, us ? mins(s.sec) : "", "")}</tr>;
  const played = D.players.map((p, i) => [p, c.us[i]]).filter(([, s]) => s.sec > 0);
  return (
    <>
      <WideTable>
        <table className="tbl box">
          <thead><tr><th className="num">No.</th><th className="who">Player</th>{["Min", "Pts", "2PT.", "3PT.", "FT.", "OR.", "DR.", "Reb", "Ast", "Stl", "Blk.", "TO.", "PF.", "+/-."].map((h) => <th key={h} className={`num${h.endsWith(".") ? " x" : ""}`}>{h.replace(".", "")}</th>)}</tr></thead>
          <tbody>
            {played.filter(([p]) => p.start).map(([p, s]) => row(p, s))}
            <tr className="sep"><td colSpan="16">Bench</td></tr>
            {played.filter(([p]) => !p.start).map(([p, s]) => row(p, s))}
            {total(site.mascot, c.team, true)}
            {total(g.opp, c.them, false)}
          </tbody>
        </table>
      </WideTable>
      <div className="byq">
        <table className="mini">
          <thead><tr><th>By quarter</th>{c.quarters.map((_, i) => <th key={i}>{i < 4 ? `Q${i + 1}` : "OT"}</th>)}<th>Final</th></tr></thead>
          <tbody>
            <tr><th scope="row">{site.mascot}</th>{c.quarters.map((q, i) => <td key={i}>{q.us}</td>)}<td><b>{g.score.us}</b></td></tr>
            <tr><th scope="row">{g.opp}</th>{c.quarters.map((q, i) => <td key={i}>{q.them}</td>)}<td><b>{g.score.them}</b></td></tr>
          </tbody>
        </table>
        <Source>Shooting: {pctOf(fgm(c.team), fga(c.team))}% from the field, {pctOf(c.team.m3, c.team.a3)}% on threes, {pctOf(c.team.ftm, c.team.fta)}% at the line. Biggest lead {c.lead.max}, best run {c.bestRun}-0, {c.lead.changes} lead {c.lead.changes === 1 ? "change" : "changes"}. Their numbers are kept by jersey number.</Source>
      </div>
    </>
  );
}
function TenPack({ D }) {
  const pk = D.game.pack;
  return (
    <>
      <div className="pack-head"><b>{pk.won}</b><span>of {pk.items.length} won</span></div>
      <div className="rows">
        {pk.items.map((it, i) => (
          <div className="row pack" key={it.name}>
            <span className="pack-n">{i + 1}</span>
            <div className="row-main"><div className="row-title">{it.name}</div><div className="row-meta">{it.us} <i>to</i> {it.them}</div></div>
            <Verdict v={it.verdict} />
          </div>
        ))}
      </div>
      <Source>Ten yes or no battles the staff picks. Equal numbers are a tie, which is not a win. The card opens by itself when the manager ends the game.</Source>
    </>
  );
}
function HustleBoard({ D }) {
  const c = D.game.count, w = D.cfg.weights;
  const rows = D.players.map((p, i) => ({ p, s: c.us[i], att: attitude(c.us[i], w) })).filter((r) => r.s.sec > 0).sort((a, b) => b.att - a.att || a.s.sec - b.s.sec);
  const top = rows[0].att || 1;
  return (
    <>
      <div className="rows">
        {rows.map((r, i) => (
          <div className="row hb" key={r.p.num}>
            <span className={`pack-n${i < 3 ? " top" : ""}`}>{i + 1}</span>
            <div className="row-main">
              <div className="row-title">{short(r.p.name)}</div>
              <div className="row-meta">{HUSTLE.filter(([k]) => r.s[k]).map(([k, ab]) => `${r.s[k]} ${ab}`).join(", ") || "Nothing charted"}</div>
              <Bar p={r.att / top} />
            </div>
            <div className="hb-end"><b>{r.att}</b><span>{apm(r.s.sec ? r.att / (r.s.sec / 60) : 0)} a min</span></div>
          </div>
        ))}
      </div>
      <Source>Attitude points: {HUSTLE.map(([, ab, name]) => `${name.toLowerCase()} ${w[ab]}`).join(", ")}. A coach sets the weights. Attitude per minute is points divided by minutes played, so a sub who flies around for six minutes can top the board.</Source>
    </>
  );
}
function Lineups({ D }) {
  const list = D.game.count.lineups.slice(0, 5);
  return (
    <>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Five on the floor</th><th className="num">Min</th><th className="num">For</th><th className="num">Agst</th><th className="num">+/-</th></tr></thead>
          <tbody>{list.map((l) => <tr key={l.five.join("-")}><td>{l.five.map((i) => last(D.players[i].name)).join(", ")}</td><td className="num">{one(l.sec / 60)}</td><td className="num">{l.pf}</td><td className="num">{l.pa}</td><td className="num strong">{signed(l.pf - l.pa)}</td></tr>)}</tbody>
        </table>
      </div>
      <Source>Every sub is a tap, so the tool knows who was on the floor for every basket. Plus/minus for each player is in the box score.</Source>
    </>
  );
}
// The pictures in the email are the real cards of this game, drawn at half size.
const Shot = ({ label, title, head, rows }) => (
  <figure className="pic">
    <div className="pic-box band" aria-hidden="true">
      <div className="pic-in">
        <div className="pic-head"><Logo /><b>{title}</b></div>
        <table className="mini">
          {head && <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>}
          <tbody>{rows.map(([name, ...rest]) => <tr key={name}><th scope="row">{name}</th>{rest.map((v, i) => <td key={i} className={{ Win: "win", Loss: "loss" }[v]}>{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
    <figcaption>{label}</figcaption>
  </figure>
);
function Email({ D }) {
  const g = D.game, pk = g.pack;
  const top = D.players.map((p, i) => [short(p.name), g.count.us[i]]).filter(([, s]) => s.sec > 0).sort((a, b) => b[1].pts - a[1].pts).slice(0, 9);
  return (
    <div className="mail paper" role="group" aria-label="Sample postgame email">
      <div className="mail-head">
        <p><span>From</span>{site.statsName}</p>
        <p><span>To</span>The coaching staff</p>
        <p><span>Subject</span><b>Final: {site.mascot} {g.score.us}, {g.opp} {g.score.them}</b></p>
      </div>
      <div className="mail-body">
        <p>4 pictures attached, ready to post or print.</p>
        <div className="mail-pics">
          <Shot label="Box score" title={`${g.score.us}-${g.score.them} ${g.home ? "vs" : "at"} ${g.opp}`} head={["Player", "Pts", "Reb", "Ast"]} rows={top.map(([name, s]) => [name, s.pts, reb(s), s.ast])} />
          <Shot label="10 Pack" title={`10 Pack: ${pk.won} of ${pk.items.length}`} rows={pk.items.map((it) => [it.name, it.verdict])} />
        </div>
        <p>Also attached: the Rate 3 card and the hustle board.</p>
        <Source>Goes out by itself about a minute after the last change. If a score is fixed later, one updated copy follows.</Source>
      </div>
    </div>
  );
}

// ─── 4. Over a season ──────────────────────────────────────────
function SeasonLeaders({ D }) {
  const list = [...D.season.players].sort((a, b) => b.t.pts - a.t.pts);
  const per = (v, gp) => (gp ? one(v / gp) : "0.0");
  return (
    <>
      <WideTable>
        <table className="tbl box">
          <thead><tr><th className="num">No.</th><th className="who">Player</th><th className="num x">GP</th><th className="num x">Min</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num x">Stl</th><th className="num x">FG%</th><th className="num x">Att</th><th className="num">Att/min</th><th className="num x">+/-</th></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.num}>
                <td className="num">{p.num}</td><td className="strong who">{short(p.name)}</td><td className="num x">{p.gp}</td><td className="num x">{per(p.min, p.gp)}</td><td className="num strong">{per(p.t.pts, p.gp)}</td><td className="num">{per(reb(p.t), p.gp)}</td><td className="num">{per(p.t.ast, p.gp)}</td>
                <td className="num x">{per(p.t.stl, p.gp)}</td><td className="num x">{pctOf(fgm(p.t), fga(p.t))}</td><td className="num x">{p.att}</td><td className="num strong">{apm(p.apm)}</td><td className="num x">{signed(p.t.pm)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </WideTable>
      <Source>Att/min: attitude points divided by minutes played.</Source>
    </>
  );
}
function ByQuarter({ D }) {
  const S = D.season, n = D.games.length;
  const rec = ([w, l]) => `${w}-${l}`;
  return (
    <>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Quarter</th><th className="num">Us</th><th className="num">Them</th><th className="num">Record</th></tr></thead>
          <tbody>{S.byQ.map((q, i) => <tr key={i}><td className="strong">{["First", "Second", "Third", "Fourth"][i]}</td><td className="num">{one(q.us / n)}</td><td className="num">{one(q.them / n)}</td><td className="num strong">{q.w}-{q.l}{q.t ? `-${q.t}` : ""}</td></tr>)}</tbody>
        </table>
      </div>
      <Source>Points a game in each quarter, and how often the team won, lost or split it.</Source>
      <p className="note">Ahead at the half: {rec(S.half.ahead)}. Tied: {rec(S.half.tied)}. Behind: {rec(S.half.behind)}.</p>
    </>
  );
}
function Clutch({ D }) {
  const c = D.season.clutch;
  const top = D.players.map((p, i) => ({ p, s: c.by[i] })).filter((r) => r.s.pts > 0).sort((a, b) => b.s.pts - a.s.pts).slice(0, 4);
  return (
    <>
      <Stats className="compact pairs" items={[{ n: `${c.w}-${c.l}`, label: `In ${c.games} clutch games` }, { n: signed(c.us.pts - c.them.pts), label: `Points, ${c.us.pts} to ${c.them.pts}` }]} />
      <div className="rows" style={{ marginTop: 16 }}>
        {top.map((r) => <div className="row" key={r.p.num}><div className="row-main"><div className="row-title">{short(r.p.name)}</div><div className="row-meta">{ma(fgm(r.s), fga(r.s))} from the field, {ma(r.s.ftm, r.s.fta)} at the line, {r.s.to} {r.s.to === 1 ? "turnover" : "turnovers"}</div></div><div className="row-end">{r.s.pts} pts</div></div>)}
      </div>
      <Source>Clutch time is the last 4:00 of the fourth quarter and all of overtime, while the score is within 5. Team free throws in the clutch: {ma(c.us.ftm, c.us.fta)}.</Source>
    </>
  );
}
function SetUps({ D }) {
  const pairs = D.season.pairs.slice(0, 6), top = pairs[0] ? pairs[0].n : 1;
  const assisted = D.season.team.ast, baskets = fgm(D.season.team);
  return (
    <>
      <div className="rows">
        {pairs.map((p) => (
          <div className="row" key={`${p.from}-${p.to}`}>
            <div className="row-main"><div className="row-title">{last(D.players[p.from].name)} <i className="to">to</i> {last(D.players[p.to].name)}</div><Bar p={p.n / top} /></div>
            <div className="row-end">{p.n}</div>
          </div>
        ))}
      </div>
      <Source>After a made basket the manager is asked who passed it. {assisted} of {baskets} baskets this season were assisted ({pctOf(assisted, baskets)}%).</Source>
    </>
  );
}
function Fouls({ D }) {
  const S = D.season, n = D.games.length;
  const list = D.players.map((p, i) => ({ p, f: S.foulP[i], pf: S.players[i].t.pf })).sort((a, b) => b.pf - a.pf).slice(0, 6);
  return (
    <>
      <p className="note" style={{ marginTop: 0 }}>Team fouls a game by quarter: {S.foulsQ.map((f) => one(f / n)).join(", ")}. We put them in the bonus in {S.bonusGiven} of {S.quartersPlayed} quarters.</p>
      <div className="tbl-wrap" style={{ marginTop: 16 }}>
        <table className="tbl">
          <thead><tr><th>Player</th><th className="num">Fouls</th><th className="num">Q1</th><th className="num">Half</th><th className="num">4+</th><th className="num">Out</th></tr></thead>
          <tbody>{list.map((r) => <tr key={r.p.num}><td className="strong keep">{short(r.p.name)}</td><td className="num">{r.pf}</td><td className="num">{r.f.q1}</td><td className="num">{r.f.half2}</td><td className="num">{r.f.four}</td><td className="num">{r.f.out}</td></tr>)}</tbody>
        </table>
      </div>
      <Source>The four right hand columns count games: a foul in the first quarter, two by halftime, four or more, fouled out.</Source>
    </>
  );
}
function PackSeason({ D }) {
  const S = D.season;
  return (
    <>
      <div className="tbl-wrap">
        <table className="tbl stack" style={{ "--cols": 3 }}>
          <thead><tr><th>Battle</th><th className="num">Won, lost, tied</th><th className="num">Our record when we win it</th><th className="num">When we lose it</th></tr></thead>
          <tbody>{Object.entries(S.packRec).map(([name, r]) => <tr key={name}><td className="strong full">{name}</td><td className="num" data-label="The battle">{r.w}-{r.l}{r.t ? `-${r.t}` : ""}</td><td className="num" data-label="When we win it">{r.whenWon[0]}-{r.whenWon[1]}</td><td className="num" data-label="When we lose it">{r.whenLost[0]}-{r.whenLost[1]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="note">Does hustle win? {S.hustleWin.hit[0]}-{S.hustleWin.hit[1]} when the team hits its energy goal of {D.cfg.energyGoal}, {S.hustleWin.miss[0]}-{S.hustleWin.miss[1]} when it does not.</p>
    </>
  );
}
function PlayerSheet({ D }) {
  const S = D.season;
  // The sheet shown is the regular with the best attitude per minute.
  const p = [...S.players].filter((x) => x.start).sort((a, b) => b.apm - a.apm)[0];
  const games = D.games.slice(-5).map((g) => ({ n: g.n, s: g.count.us[p.i], win: g.win }));
  const max = Math.max(1, ...games.map((g) => g.s.pts));
  const per = (v) => one(v / p.gp);
  return (
    <div className="sheet paper" role="group" aria-label="Sample player sheet">
      <div className="sheet-head"><b>{p.num}</b><div><h4>{p.name}</h4><span>{site.name}, season sheet through game {D.games.length}</span></div><Logo /></div>
      <div className="sheet-nums">
        {[[per(p.t.pts), "Points"], [per(reb(p.t)), "Rebounds"], [per(p.t.ast), "Assists"], [per(p.min), "Minutes"], [apm(p.apm), "Att/min"], [signed(p.t.pm), "+/-"]].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
      </div>
      <div className="sheet-mid">
        <div>
          <h5>Last five games, points</h5>
          <div className="spark">{games.map((g) => <div key={g.n}><i style={{ transform: `scaleY(${Math.max(0.04, g.s.pts / max).toFixed(3)})` }} /><b>{g.s.pts}</b><span>{g.win ? "W" : "L"}</span></div>)}</div>
        </div>
        <div>
          <h5>Energy plays this season</h5>
          <p>{HUSTLE.filter(([k]) => p.t[k]).map(([k, , many, single]) => `${p.t[k]} ${p.t[k] === 1 ? single : many.toLowerCase()}`).join(", ")}.</p>
        </div>
      </div>
      <div className="sheet-lines">{["Doing well", "Work on", "Goal for the next two weeks"].map((l) => <div key={l}><span>{l}</span><i /></div>)}</div>
    </div>
  );
}

const AFTER = [["box", "Box score"], ["pack", "10 Pack"], ["hustle", "Hustle board"], ["units", "Lineups"]];
const SEASON = [["leaders", "Players"], ["quarters", "By quarter"], ["clutch", "Clutch"], ["setups", "Who sets up whom"], ["fouls", "Fouls"], ["pack", "10 Pack"], ["sheet", "Player sheet"]];
const ALSO = [
  ["Shot charts", "Tap where the shot came from. Hot and cold zones for both teams, by game and by season."],
  ["Set plays", "Tag a shot with the play it came from and see points per shot for every set."],
  ["Timeout screen", "Opens when a timeout is tapped: hustle since the last timeout, fouls, and the five on the floor."],
  ["Late game help", "Fouls to give, timeouts left, and the free throw shooters ranked by season and tonight."],
  ["Their side too", "Opponent points, fouls and rebounds by jersey number, and their roster saved for the rematch."],
  ["Three phones, one game", "One manager on scoring, one on hustle, one on the bench. The tool warns before a play is counted twice."],
  ["No signal, no problem", "Plays save on the phone and send when the gym wifi comes back."],
  ["Fix anything", "Undo names the play it removes. The log can change the player, the shot or the clock after the fact."],
  ["Game flow", "The margin as a chart with biggest leads, best runs, lead changes and ties."],
  ["Team standards", "The staff sets targets. Each game gets a grade from A to F for how many were met."],
  ["Share link", "A read only link for players and parents, first name and last initial, with coach notes hidden."],
  ["Print and export", "Pictures for the team accounts, a PDF, a group chat recap, a spreadsheet file and a paper bench sheet."],
  ["Every level", "Varsity and JV under one sign in. Coaches run it, managers join with a six character code, viewers only read."],
  ["Past seasons", "Old seasons can be loaded in, so career totals and the record book stay current."],
];

export default function StatsPage() {
  const D = useMemo(() => buildSample(statsDemo), []);
  const half = useMemo(() => countGame(D.game, D.players.length, D.cfg, (e) => e.q <= 2), [D]);
  const [after, setAfter] = useState("box");
  const [season, setSeason] = useState("leaders");
  const [more, setMore] = useState(false);
  const g = D.game, S = D.season;
  const plays = HUSTLE.reduce((a, [k]) => a + S.team[k], 0);
  const leader = [...S.players].filter((p) => p.qualifies).sort((a, b) => b.apm - a.apm)[0];
  const goals = D.games.filter((x) => x.energy >= D.cfg.energyGoal).length;
  return (
    <>
    <div className="statspage">
      <PageHead id="stats" kicker="Team room" title={site.statsName} sub="Keep stats at the scorer's table on a phone. Try it: tap a stat, then a player.">
        <SampleLine>A made up team and season. No {site.schoolShort} player is shown.</SampleLine>
      </PageHead>

      <Section>
        <div className="st-split">
          <Scorer D={D} half={half} />
          {/* The words of this block are Adam's own. Do not change them, and keep his team's name off every other page. */}
          <div className="built-by">
            <h2 className="h2">Built by a coach who uses it</h2>
            <p>I'm Adam Miller. I'm an assistant coach at Lower Merion High School and I built and run aceshoops.com, the Lower Merion Aces basketball site. Our managers keep these stats at every game, and they have become one of the most valuable things our staff has. Before games we use them to get ready. During games the numbers are on our phones at halftime. After games the box score is in our inbox before the bus leaves, and it all adds up over the season. Everything on this page is what we use.</p>
            <p className="built-link">See it on a real program site: <a href="https://www.aceshoops.com" target="_blank" rel="noopener noreferrer">aceshoops.com</a></p>
          </div>
        </div>
      </Section>

      <Section title="Two taps a play">
        <ol className="steps across">
          <li><b>Before the tip</b><span>A four line checklist: set the starting five, name their two best scorers, check that the scoreboard clock is readable from the seat, set the arrow.</span></li>
          <li><b>Stat, then player</b><span>Made shot, rebound, deflection, floor burn, charge. The five on the floor fill the screen. A made basket asks who passed it. A sub is one tap, with the clock.</span></li>
          <li><b>End game</b><span>One button. The box score, the cards and the email to the staff build themselves from the taps.</span></li>
        </ol>
        <Source>Any phone or tablet. Nothing to install. It adds to the home screen like an app and keeps working with no signal.</Source>
      </Section>

      <Section className="field">
        <div className="st-split flip">
          <div>
            <h2 className="h2 list-head">Halftime, on the coach's phone</h2>
            <p className="lede">By the time the team reaches the locker room the first half is already added up. No clipboard, no math.</p>
            <ul className="plain" style={{ marginTop: 16 }}>
              <li>Shooting, rebounds and turnovers for both teams.</li>
              <li>Who is bringing energy. Attitude points add up the hustle plays: rebounds, deflections, steals, blocks, charges, floor burns and backtaps. Divided by minutes they show who goes hardest while she is on the floor.</li>
              <li>Who has two fouls, and who played without charting a thing.</li>
              <li>The five that is winning its minutes, on the phone or as big cards on a TV.</li>
            </ul>
          </div>
          <Halftime D={D} half={half} />
        </div>
      </Section>

      <Section>
        <h2 className="h2 list-head">{site.mascot} {g.score.us}, {g.opp} {g.score.them} <Sample /></h2>
        <div className="tools"><Filter options={AFTER} value={after} onChange={setAfter} label="After the game" /></div>
        {after === "box" && <BoxScore D={D} />}
        {after === "pack" && <TenPack D={D} />}
        {after === "hustle" && <HustleBoard D={D} />}
        {after === "units" && <Lineups D={D} />}
        <div className="st-split mailrow">
          <div>
            <h3 className="h3">In the staff's inbox before the bus leaves</h3>
            <p className="st-text">The postgame email carries the box score, the 10 Pack, the Rate 3 card (rebounds, assists, turnovers, energy and the three point war) and the hustle board as pictures. Nobody types anything.</p>
          </div>
          <Email D={D} />
        </div>
      </Section>

      <Section>
        <h2 className="h2 list-head">It adds up by itself <Sample /></h2>
        <Stats items={[
          { n: `${S.wins}-${S.losses}`, label: "Record" }, { n: one(S.energy / D.games.length), label: "Energy points a game" },
          { n: apm(leader.apm), label: `Best attitude a minute, ${last(leader.name)}` }, { n: goals, label: `Energy goals hit in ${D.games.length}` },
        ]} />
        <Source>{one(plays / D.games.length)} hustle plays charted a game across {D.games.length} games.</Source>
        <div className="tools" style={{ marginTop: 22 }}><Filter options={SEASON} value={season} onChange={setSeason} label="Season reports" /></div>
        {season === "leaders" && <SeasonLeaders D={D} />}
        {season === "quarters" && <ByQuarter D={D} />}
        {season === "clutch" && <Clutch D={D} />}
        {season === "setups" && <SetUps D={D} />}
        {season === "fouls" && <Fouls D={D} />}
        {season === "pack" && <PackSeason D={D} />}
        {season === "sheet" && (
          <div className="st-split sheetrow">
            <PlayerSheet D={D} />
            <p className="st-text">One printed page per player for the midseason sit down: averages, the last five games, every energy play, and three blank lines the coach fills in by hand.</p>
          </div>
        )}
      </Section>

      <Section title="What else comes out of the same taps">
        <dl className={`also${more ? " open" : ""}`}>{ALSO.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        {!more && <button type="button" className="btn btn-line btn-sm also-more" onClick={() => setMore(true)}>Show all {ALSO.length}</button>}
        <Buttons items={[[`Ask about ${site.statsName}`, "/contact"]]} />
      </Section>
    </div>
    <More items={[["Team room", "/teamroom"], ["Team playbook", "/playbook"], ["Game alerts", "/alerts"], ["Roster", "/roster"]]} />
    </>
  );
}

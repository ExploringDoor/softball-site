// One current roster player: bio, real numbers from published box scores, game
// log. A player with nothing published gets the team's results and one sample
// panel that uses a made up name, never the real player's.
import { site } from "../data/site";
import { players, playerMeta } from "../data/players";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample } from "../shared/ui";
import { fmtDay, pageOn, allGames, fmt, isWin, versus, scoreText } from "../lib/derive";

const CLASS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };
export const playerPath = (p) => `/player/${p.slug}`;
export const findPlayer = (id) => players.find((p) => `player/${p.slug}` === id) || null;
export const totalsOf = (p) => {
  const g = p.log.filter((r) => !r.dnp);
  const sum = (k) => g.reduce((a, r) => a + (r[k] || 0), 0);
  const high = g.reduce((a, r) => (!a || r.pts > a.pts ? r : a), null);
  return { games: g.length, pts: sum("pts"), fg: sum("fg"), threes: sum("threes"), ftm: sum("ftm"), fta: sum("fta"), high };
};

function SamplePanel() {
  const demo = (statsDemo.players[2] || statsDemo.players[0]).name;
  return (
    <Section title="What this page shows once the managers keep stats">
      <p className="sample-line" style={{ marginTop: 0 }}><Sample /> Every number in this panel is made up, for a made up player named {demo}. It shows what a player page holds when the managers keep the full book at the table.</p>
      <div className="tbl-wrap" style={{ marginTop: 16 }}>
        <table className="tbl">
          <thead><tr><th>{demo} <Sample /></th><th className="num">Min</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">Stl</th><th className="num">FG</th><th className="num">3PT</th><th className="num">FT</th><th className="num">Hustle</th><th className="num">+/-</th></tr></thead>
          <tbody>
            <tr className="us"><td className="strong">Season, per game</td><td className="num">21.4</td><td className="num">9.8</td><td className="num">4.1</td><td className="num">2.6</td><td className="num">1.3</td><td className="num">46%</td><td className="num">35%</td><td className="num">74%</td><td className="num">7.2</td><td className="num">+5.1</td></tr>
            {[["Game 5", 24, 14, 5, 3, 2, "5-9", "2-4", "2-2", 9, "+11"], ["Game 4", 19, 6, 3, 4, 1, "2-7", "0-2", "2-3", 6, "-2"], ["Game 3", 22, 11, 6, 1, 0, "4-8", "1-3", "2-2", 8, "+7"], ["Game 2", 18, 8, 2, 2, 2, "3-6", "2-3", "0-0", 5, "+3"], ["Game 1", 24, 10, 4, 3, 1, "4-10", "1-4", "1-2", 8, "+6"]].map((r) => (
              <tr key={r[0]}><td className="strong">{r[0]}</td>{r.slice(1).map((v, i) => <td className="num" key={i}>{v}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
    </Section>
  );
}

export default function PlayerPage({ id }) {
  const p = findPlayer(id);
  if (!p) return null;
  const t = totalsOf(p);
  const i = players.indexOf(p);
  const prev = players[(i - 1 + players.length) % players.length], next = players[(i + 1) % players.length];
  const finals = allGames.filter((g) => g.result);
  const stats = t.games ? [
    { n: String(t.pts), label: "Points" },
    { n: `${t.games} of ${playerMeta.games}`, label: "Games in the scoring" },
    { n: String(t.high.pts), label: `High, ${t.high.site === "A" ? "at" : "vs"} ${t.high.opp}` },
    { n: String(t.threes), label: "3 pointers" },
  ] : [];
  return (
    <>
      <PageHead id="roster" kicker={`No. ${p.num}, ${site.season} ${site.mascot}`} title={p.name} sub={[CLASS[p.cls] || p.cls, p.pos, p.ht].filter(Boolean).join(", ")} />
      <Section>
        <div className={`player-top${p.photo ? "" : " no-photo"}`}>
          {p.photo ? <img className="face lg" src={p.photo} alt={p.name} /> : <div className="player-num" aria-hidden="true">{p.num}</div>}
          <div style={{ minWidth: 0 }}>
            {stats.length > 0 ? <Stats items={stats} /> : <p className="lede">No box score has listed {p.name.split(" ")[0]} in the scoring yet this season. The team's results are below.</p>}
            {t.games > 0 && <p className="small muted" style={{ marginTop: 10 }}>{(t.pts / t.games).toFixed(1)} points a game in the games he scored in. {t.fg} field goals, {t.ftm} of {t.fta} free throws.</p>}
            {p.honors.length > 0 && <ul className="era-points" style={{ marginTop: 16 }}>{p.honors.map((h) => <li key={h}><span>{h}</span></li>)}</ul>}
          </div>
        </div>
      </Section>
      {t.games > 0 ? (
        <Section title="Game log">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Date</th><th>Opponent</th><th className="num">Pts</th><th>Result</th><th className="num">FG</th><th className="num">3PT</th><th className="num">FT</th></tr></thead>
              <tbody>
                {p.log.map((r) => (
                  <tr key={r.date} className={t.high && r.date === t.high.date ? "us" : ""}>
                    <td style={{ whiteSpace: "nowrap" }}>{fmtDay(r.date, { month: "short", day: "numeric" })}</td>
                    <td className="strong" style={{ whiteSpace: "normal" }}>{r.site === "A" ? "at" : "vs"} {r.opp}</td>
                    <td className="num strong">{r.dnp ? "" : r.pts}</td>
                    <td style={{ whiteSpace: "nowrap" }}><span className={r.us > r.them ? "w" : "l"}>{r.us > r.them ? "W" : "L"}</span> {r.us}-{r.them}</td>
                    {r.dnp ? <td colSpan={3} className="muted">Not in the scoring</td> : <><td className="num">{r.fg}</td><td className="num">{r.threes}</td><td className="num">{r.ftm}-{r.fta}</td></>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {p.prev && <p className="note" style={{ marginTop: 16 }}>{p.prev.season}: {p.prev.pts} points in the {p.prev.games} box scores that listed him, with a high of {p.prev.high}. The league site printed {p.prev.boxes} box scores for the {site.mascot} that season.</p>}
          <p className="small muted" style={{ marginTop: 12 }}>Source: box scores printed in the <a href={playerMeta.sourceUrl} target="_blank" rel="noopener noreferrer">league site's game reports</a>, through {fmtDay(playerMeta.through)}. A box score lists the players who scored, so a game with no points shows as "Not in the scoring". Only points, field goals, 3 pointers and free throws are published.</p>
        </Section>
      ) : (
        <>
          <Section title={`${site.season} results so far`}>
            <div className="rows">
              {finals.map((g) => (
                <div className="row" key={g.iso}><div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div><div className="row-meta">{fmt(g.iso, { month: "short", day: "numeric" })}</div></div><div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div></div>
              ))}
            </div>
          </Section>
          <SamplePanel />
        </>
      )}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={playerPath(prev)}>No. {prev.num} {prev.name}</a>
          <a className="btn btn-line" href={playerPath(next)}>No. {next.num} {next.name}</a>
          <a className="btn" href="/roster">Full roster</a>
        </div>
      </Section>
    </>
  );
}

// One player's page: the published bio, a photo when the player is proven, honors,
// every box score line that has been printed for him, the team's results so far,
// and one clearly labelled sample of what the managers' stats would add.
import { site } from "../data/site";
import { players, playerBySlug, statsNote, samplePlayer } from "../data/players";
import { Section, Sample, TeamMark } from "../shared/ui";
import { allGames, isWin, fmt, versus, scoreText, seasonRecord, fmtDay, initials, pageOn } from "../lib/derive";

const CLS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };
const POS = { G: "Guard", F: "Forward", C: "Center", W: "Wing" };

export default function PlayerPage({ id }) {
  const p = playerBySlug(String(id).replace(/^player\//, ""));
  if (!p) return null;
  const done = allGames.filter((g) => g.result);
  const rec = seasonRecord();
  const log = [...(p.log || [])].sort((a, b) => b.date.localeCompare(a.date));
  const high = log.length ? log.reduce((a, g) => (g.pts > a.pts ? g : a)) : null;
  const extra = (k) => log.some((g) => Number.isFinite(g[k]));
  const i = players.indexOf(p);
  const prev = players[(i + players.length - 1) % players.length], next = players[(i + 1) % players.length];
  const s = samplePlayer;
  return (
    <>
      <header className="page-head player-head">
        <div className="wrap player-top">
          {p.photo
            ? <img className="player-photo" src={p.photo} alt={p.name} width="400" height="500" />
            : <span className="player-photo none" aria-hidden="true">{initials(p.name, 2)}</span>}
          <div>
            <div className="kicker">{site.season} varsity</div>
            <h1 className="page-title">{p.name}</h1>
            <p className="page-sub">{[CLS[p.cls] || p.cls, POS[p.pos] || p.pos, p.ht].filter(Boolean).join(", ")}. {site.name}.</p>
          </div>
        </div>
      </header>
      <Section>
        <div className="cols">
          <div className="prose">
            <h2 className="h2" style={{ marginBottom: 14 }}>About {p.name.split(" ")[0]}</h2>
            {p.bio.map((t) => <p key={t}>{t}</p>)}
            <p className="small muted">Name, class, position and height as listed in the City of Basketball Love season preview, Oct. 14, 2026.{p.proof ? ` Photo: ${p.proof}` : " No photo yet: nothing published ties a picture to his name."}</p>
          </div>
          <div>
            <h2 className="h2" style={{ marginBottom: 14 }}>Honors</h2>
            {p.honors.length ? <div className="rows">{p.honors.map((h) => <div className="row" key={h}><div className="row-main">{h}</div></div>)}</div> : <p className="note" style={{ marginTop: 0 }}>Honors post here as they come.</p>}
          </div>
        </div>
      </Section>
      <Section title="Published box scores">
        {log.length === 0 ? (
          <p className="note" style={{ marginTop: 0 }}>No box score line has been printed for {p.name.split(" ")[0]} yet. {statsNote}</p>
        ) : (
          <>
            <div className="stats two" style={{ marginBottom: 22 }}>
              <div className="stat"><b>{high.pts}</b><span>High, vs {high.opp}, {fmtDay(high.date, { month: "short", day: "numeric", year: "numeric" })}</span></div>
              <div className="stat"><b>{log.length}</b><span>{log.length === 1 ? "Game" : "Games"} with a printed line</span></div>
            </div>
            <div className="tbl-wrap">
              <table className="tbl tight">
                <thead><tr><th>Date</th><th>Opponent</th><th>Result</th><th className="num">Pts</th>{extra("reb") && <th className="num">Reb</th>}{extra("blk") && <th className="num">Blk</th>}{extra("stl") && <th className="num">Stl</th>}<th>Printed by</th></tr></thead>
                <tbody>
                  {log.map((g) => (
                    <tr key={g.date}>
                      <td className="strong">{fmtDay(g.date)}</td>
                      <td>{g.opp}{g.note && <span className="sub">{g.note}</span>}</td>
                      <td><span className={g.res[0] === "W" ? "w" : "l"}>{g.res}</span></td>
                      <td className="num strong">{g.pts}</td>
                      {extra("reb") && <td className="num">{Number.isFinite(g.reb) ? g.reb : ""}</td>}
                      {extra("blk") && <td className="num">{Number.isFinite(g.blk) ? g.blk : ""}</td>}
                      {extra("stl") && <td className="num">{Number.isFinite(g.stl) ? g.stl : ""}</td>}
                      <td className="muted">{g.src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Source: box scores printed in game stories, through Dec. 24, 2026. Only games with a printed line are listed, so this is not a season total. {statsNote}</p>
          </>
        )}
      </Section>
      {p.gallery && p.gallery.length > 0 && (
        <Section title="Media day">
          <div className="player-shots">{p.gallery.map((src) => <img key={src} src={src} alt={`${p.name} at the 2026-27 media day`} loading="lazy" />)}</div>
          <p className="small muted" style={{ marginTop: 10 }}>From the school's 2026 Basketball gallery.</p>
        </Section>
      )}
      <Section title={`The ${site.season} team so far`}>
        <p className="lede" style={{ marginBottom: 16 }}>{rec.w}-{rec.l} overall{rec.cw + rec.cl ? `, ${rec.cw}-${rec.cl} in the ${site.leagueShort}` : ""}.</p>
        <div className="rows">
          {done.map((g) => (
            <div className="row" key={g.iso}>
              <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
              <TeamMark name={g.opp} />
              <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
              <div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div>
            </div>
          ))}
        </div>
        {pageOn("schedule") && <div className="btn-row"><a className="btn btn-line" href="/schedule">Full schedule</a></div>}
      </Section>
      <Section band>
        <div className="kicker">Sample</div>
        <h2 className="h2" style={{ margin: "8px 0 10px" }}>What this page shows once the managers keep stats</h2>
        <p className="sample-line" style={{ marginTop: 0, color: "rgba(255,255,255,.8)" }}><Sample /> Everything in this panel is made up, for a made up player named {s.name}. It is not {p.name}'s line. It shows what a player page looks like when the team's managers keep stats at the table.</p>
        <div className="sample-sheet">
          <div>
            <div className="label">Season line, No. {s.num} {s.name}</div>
            <div className="mini-stats">{s.season.map(([l, v]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
          </div>
          <div>
            <div className="label">Shooting and hustle</div>
            <div className="rows" style={{ marginTop: 8 }}>
              {s.shooting.map(([l, v, pct]) => <div className="row" key={l}><div className="row-main">{l}<div className="row-meta">{v}</div></div><div className="row-end">{pct}</div></div>)}
              {s.hustle.map(([l, v]) => <div className="row" key={l}><div className="row-main">{l}</div><div className="row-end">{v}</div></div>)}
            </div>
          </div>
        </div>
        <div className="label" style={{ marginTop: 22 }}>Last five games</div>
        <div className="tbl-wrap" style={{ marginTop: 8 }}>
          <table className="tbl tight">
            <thead><tr><th>Opponent</th><th>Result</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
            <tbody>{s.last5.map((g) => <tr key={g[0]}><td className="strong">{g[0]}</td><td>{g[1]}</td><td className="num">{g[2]}</td><td className="num">{g[3]}</td><td className="num">{g[4]}</td><td className="num">{g[5]}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="btn-row">{pageOn("stats") && <a className="btn" href="/stats">How {site.statsName} works</a>}</div>
      </Section>
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={`/player/${prev.slug}`}>Back: {prev.name}</a>
          <a className="btn btn-line" href={`/player/${next.slug}`}>Next: {next.name}</a>
          {pageOn("roster") && <a className="btn" href="/roster">Full roster</a>}
        </div>
      </Section>
    </>
  );
}

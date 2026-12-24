// One current player: what the school publishes, every published scoring line,
// the team's results so far, and, when nothing is published, a labelled sample
// of what the page shows once the managers keep stats.
import { site } from "../data/site";
import { roster } from "../data/roster";
import { playerGames, playerHonors, playerPhotos, playerShots, playerSource, playerSourceThrough, samplePlayer } from "../data/players";
import { PageHead, Section, Stats, Face, Sample } from "../shared/ui";
import { allGames, counts, seasonRecord, isWin, fmt, fmtDay, scoreText, versus, slug, pageOn } from "../lib/derive";

export const playerSlug = (p) => slug(p.name);
export const playerPath = (p) => `/player/${playerSlug(p)}`;
export const findPlayer = (id) => roster.find((p) => `player/${playerSlug(p)}` === id) || null;
const CLASS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };

export default function PlayerPage({ id }) {
  const p = findPlayer(id);
  if (!p) return null;
  const games = [...(playerGames[p.name] || [])].sort((a, b) => b.date.localeCompare(a.date));
  const honors = playerHonors[p.name] || [];
  const photo = playerPhotos[p.name] || "";
  const rec = seasonRecord();
  const played = allGames.filter((g) => g.result && counts(g)).reverse();
  const seasons = [...new Set(games.map((g) => g.season))];
  const high = games.reduce((m, g) => (g.pts > (m ? m.pts : -1) ? g : m), null);
  const i = roster.indexOf(p);
  const prev = roster[(i - 1 + roster.length) % roster.length], next = roster[(i + 1) % roster.length];
  const bio = [p.num && `No. ${p.num}`, CLASS[p.cls] || p.cls, p.pos, p.ht].filter(Boolean);
  const s = samplePlayer;
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title={p.name} sub={bio.join(", ") || undefined} />
      <Section>
        <div className="pl-top">
          <Face name={p.name} photo={photo} size="lg" />
          <div>
            <Stats className="two" items={[
              { n: CLASS[p.cls] || p.cls || "Varsity", label: "Class" },
              { n: `${rec.w}-${rec.l}`, label: `${site.mascot} this season` },
              ...(high ? [{ n: String(high.pts), label: "Most points in a published box score" }, { n: String(games.length), label: games.length === 1 ? "Published scoring line" : "Published scoring lines" }] : []),
            ]} />
            <p className="small muted" style={{ marginTop: 10 }}>The school publishes each player's name and class year. It does not publish jersey numbers, positions or heights, so none are shown.</p>
          </div>
        </div>
        {playerShots[p.name] && (
          <figure className="whole-fig" style={{ marginTop: 22, maxWidth: Math.min(520, playerShots[p.name].w) }}>
            <img src={playerShots[p.name].src} alt={playerShots[p.name].alt} width={playerShots[p.name].w} height={playerShots[p.name].h} loading="lazy" decoding="async" />
            <figcaption>{playerShots[p.name].caption}</figcaption>
          </figure>
        )}
        {playerShots[p.name] && <p className="small muted" style={{ marginTop: 8 }}>Matched to his name by the jersey number printed beside it on the team's own summer 2025 roster post.</p>}
        {honors.length > 0 && <ul className="plain" style={{ marginTop: 18 }}>{honors.map((h) => <li key={h}>{h}</li>)}</ul>}
      </Section>

      {games.length > 0 ? (
        <Section title="Published scoring" kicker="Real box scores">
          {seasons.map((se) => (
            <div key={se} style={{ marginBottom: 26 }}>
              <h3 className="h3" style={{ marginBottom: 10 }}>{se}</h3>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>Date</th><th>Opponent</th><th className="num">Points</th></tr></thead>
                  <tbody>
                    {games.filter((g) => g.season === se).map((g) => (
                      <tr key={g.date}>
                        <td style={{ whiteSpace: "nowrap" }}>{fmtDay(g.date, { month: "short", day: "numeric" })}</td>
                        <td className="strong" style={{ whiteSpace: "normal" }}>{g.opp}<span className="muted" style={{ display: "block", fontWeight: 400, fontSize: 13.5 }}>{g.us > g.them ? "W" : "L"} {g.us}-{g.them}{g.note ? `. ${g.note}` : ""}</span></td>
                        <td className="num strong"><a href={g.src} target="_blank" rel="noopener noreferrer">{g.pts}</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="small muted">Source: {playerSource}, through {fmtDay(playerSourceThrough)}. These are the only games with a published box score, so no averages are shown. Each number opens the story it came from.</p>
        </Section>
      ) : (
        <Section title="Published scoring">
          <p className="note">No box score or game story with {p.name}'s numbers has been published yet. Nothing here is estimated: the page shows only what is in print.</p>
        </Section>
      )}

      {played.length > 0 && (
        <Section title={`The ${site.season} ${site.mascot} so far`} kicker={`${rec.w}-${rec.l}`}>
          <div className="rows">
            {played.slice(0, 6).map((g) => (
              <a className="row" href={pageOn("schedule") ? "/schedule" : "/"} key={g.iso + g.opp}>
                <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
                <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
                <div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div>
              </a>
            ))}
          </div>
          {pageOn("schedule") && <div className="btn-row"><a className="btn btn-line" href="/schedule">Full schedule and results</a></div>}
        </Section>
      )}

      <Section title="What this page shows once the managers keep stats" kicker="Sample">
        <p className="sample-line"><Sample /> Every number in this panel is made up, for a made up player named {s.name}. It is not {p.name}'s stat line.</p>
        <div className="pl-sample">
          <div className="pl-sample-head"><span className="face none" aria-hidden="true">CD</span><div><b>{s.name}</b><span>No. {s.num}, sample player, {s.games} games</span></div></div>
          <div className="nl-cells" style={{ marginTop: 16 }}>{s.season.map(([k, n]) => <div key={k}><b>{n}</b><span>{k}</span></div>)}</div>
          <div className="cols-even" style={{ marginTop: 22 }}>
            <div>
              <h3 className="h3" style={{ marginBottom: 8 }}>Last five games</h3>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>Opponent</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
                  <tbody>{s.lastFive.map((g) => <tr key={g.opp}><td className="strong">{g.opp}<span className="muted" style={{ display: "block", fontWeight: 400, fontSize: 13.5 }}>{g.res}</span></td><td className="num">{g.pts}</td><td className="num">{g.reb}</td><td className="num">{g.ast}</td><td className="num">{g.pm}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="h3" style={{ marginBottom: 8 }}>Shooting</h3>
              <div className="rows">{s.shooting.map(([k, a, b]) => <div className="row" key={k}><div className="row-main"><div className="row-title">{k}</div><div className="row-meta">{a}</div></div><div className="row-end">{b}</div></div>)}</div>
              <h3 className="h3" style={{ margin: "20px 0 8px" }}>Hustle and plus/minus</h3>
              <div className="rows">{s.hustle.map(([k, a]) => <div className="row" key={k}><div className="row-main"><div className="row-meta" style={{ color: "var(--ink)" }}>{k}</div></div><div className="row-end">{a}</div></div>)}</div>
            </div>
          </div>
        </div>
        {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
      </Section>

      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={playerPath(prev)}>{prev.name}</a>
          <a className="btn btn-line" href="/roster">Full roster</a>
          <a className="btn btn-line" href={playerPath(next)}>{next.name}</a>
        </div>
      </Section>
    </>
  );
}

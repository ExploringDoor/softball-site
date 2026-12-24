// One current player: bio as published, a photo when one is proven, honors, and
// every real number a source prints. A player with nothing published gets the
// team's results and one clearly labelled sample panel instead.
import { site } from "../data/site";
import { roster } from "../data/roster";
import { playerStats, statsSource, statsNote, samplePlayer } from "../data/playerStats";
import { playerPhotos } from "../data/photos";
import { PageHead, Section, Stats, Sample, Pic } from "../shared/ui";
import { allGames, isWin, versus, scoreText, fmt, fmtDay, slug, pageOn } from "../lib/derive";

const per = (a, b) => (b ? (a / b).toFixed(1) : "");
const pct = (m, a) => (a ? Math.round((m / a) * 100) + "%" : "");
const made = (m, a) => (m === null || m === undefined ? "" : `${m}-${a}`);

export const playerSlug = (p) => slug(p.name);
export const findPlayer = (id) => roster.find((p) => `player/${playerSlug(p)}` === id) || null;

export default function PlayerPage({ id }) {
  const p = findPlayer(id);
  if (!p) return null;
  const st = playerStats[p.name] || null;
  const now = st ? st.seasons.find((s) => s.season === site.season) : null;
  const shots = (playerPhotos || {})[p.name] || [];
  const played = allGames.filter((g) => g.result);
  const i = roster.indexOf(p);
  const prev = roster[(i + roster.length - 1) % roster.length], next = roster[(i + 1) % roster.length];
  const bio = [p.cls, p.pos, p.ht].filter(Boolean).join(", ");
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title={p.name} sub={bio || undefined} />
      <Section>
        <div className="player-top">
          <div className="player-id">
            <b className="player-num">{p.num}</b>
            <Pic src={st && st.photo} name={p.name} className="xl" />
          </div>
          <div>
            {now && now.gp > 0 ? (
              <>
                <Stats items={[
                  { n: per(now.pts, now.gp), label: "Points a game" },
                  { n: per(now.reb, now.gp), label: "Rebounds a game" },
                  { n: per(now.ast, now.gp), label: "Assists a game" },
                  { n: String(now.gp), label: now.gp === 1 ? "Game" : "Games" },
                ]} />
                <p className="small muted" style={{ marginTop: 10 }}>{site.season} so far. {statsNote}</p>
              </>
            ) : (
              <p className="lede">{p.name} is on the {site.season} varsity roster{bio ? ` (${bio})` : ""}. No statistics have been published for him yet.</p>
            )}
            {st && st.honors && st.honors.length > 0 && (
              <ul className="great-honors" style={{ marginTop: 20 }}>{st.honors.map((h) => <li key={h}>{h}</li>)}</ul>
            )}
          </div>
        </div>
      </Section>

      {st && st.seasons.length > 0 && (
        <Section title="Season by season">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Season</th><th>Class</th><th className="num">GP</th><th className="num">Min</th><th className="num">Pts</th><th className="num">PPG</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">Stl</th><th className="num">Blk</th><th className="num">FG</th><th className="num">3PT</th><th className="num">FT</th></tr></thead>
              <tbody>
                {st.seasons.map((s) => (
                  <tr key={s.season} className={s.season === site.season ? "us" : ""}>
                    <td className="strong">{s.season}</td><td>{s.cls}</td>
                    <td className="num">{s.gp}</td><td className="num">{s.min}</td><td className="num">{s.pts}</td><td className="num">{per(s.pts, s.gp)}</td>
                    <td className="num">{s.reb}</td><td className="num">{s.ast}</td><td className="num">{s.stl}</td><td className="num">{s.blk}</td>
                    <td className="num">{made(s.fgm, s.fga)}</td><td className="num">{made(s.tpm, s.tpa)}</td><td className="num">{made(s.ftm, s.fta)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {now && now.fga > 0 && <p className="small muted" style={{ marginTop: 12 }}>Shooting in {site.season}: {pct(now.fgm, now.fga)} from the field{now.tpa ? `, ${pct(now.tpm, now.tpa)} on threes` : ""}{now.fta ? `, ${pct(now.ftm, now.fta)} at the line` : ""}.</p>}
          <p className="small muted" style={{ marginTop: 8 }}>Source: {statsSource}. {site.season} through Dec. 14, 2026; earlier seasons are final. Totals are shown as posted. A blank means that column was not read for that season.</p>
        </Section>
      )}

      {st && st.lines && st.lines.length > 0 && (
        <Section title="Game lines on record">
          <div className="rows">
            {st.lines.map((g) => (
              <div className="row" key={g.date + g.opp}>
                <div className="row-date"><span>{fmtDay(g.date, { month: "short" })}</span><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { year: "numeric" })}</span></div>
                <div className="row-main"><div className="row-title">{g.line}</div><div className="row-meta">{g.result} vs {g.opp}. Source: {g.src}.</div></div>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>Only games where a story or the school's recap printed his line. No game by game log is published.</p>
        </Section>
      )}

      {shots.length > 0 && (
        <Section title="Photos">
          <div className="player-shots">
            {shots.map((ph) => (
              <figure key={ph.src}><img src={ph.src} alt={ph.alt} loading="lazy" width={ph.w} height={ph.h} /><figcaption>{ph.caption}</figcaption></figure>
            ))}
          </div>
        </Section>
      )}

      {!st && (
        <>
          <Section title={`The ${site.mascot} so far in ${site.season}`}>
            <div className="rows">
              {played.map((g) => (
                <div className="row" key={g.iso}>
                  <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
                  <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div></div>
                  <div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div>
                </div>
              ))}
            </div>
          </Section>
          <Section>
            <div className="sample-panel">
              <div className="kicker">Sample</div>
              <h2 className="h2" style={{ margin: "8px 0 6px" }}>What this page shows once the managers keep stats</h2>
              <p className="sample-line" style={{ marginTop: 0 }}><Sample /> Everything in this panel is made up, and so is the name on it: {samplePlayer.name}, No. {samplePlayer.num}. No real player's numbers are shown here.</p>
              <Stats items={samplePlayer.season.map(([label, n]) => ({ n, label }))} />
              <div className="cols-even" style={{ marginTop: 22 }}>
                <div>
                  <div className="label" style={{ marginBottom: 8 }}>Shooting <Sample /></div>
                  <div className="rows">{samplePlayer.shooting.map(([k, v, x]) => <div className="row" key={k}><div className="row-main">{k}<div className="row-meta">{v}</div></div><div className="row-end">{x}</div></div>)}</div>
                  <div className="label" style={{ margin: "18px 0 8px" }}>Hustle and plus or minus <Sample /></div>
                  <div className="rows">{samplePlayer.hustle.map(([k, v]) => <div className="row" key={k}><div className="row-main">{k}</div><div className="row-end">{v}</div></div>)}</div>
                </div>
                <div>
                  <div className="label" style={{ marginBottom: 8 }}>Last five games <Sample /></div>
                  <div className="rows">{samplePlayer.lastFive.map((g) => <div className="row" key={g.opp}><div className="row-main">vs {g.opp}<div className="row-meta">{g.line}</div></div><div className="row-end">{g.pm}</div></div>)}</div>
                </div>
              </div>
              {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
            </div>
          </Section>
        </>
      )}

      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={`/player/${playerSlug(prev)}`}>No. {prev.num} {prev.name}</a>
          <a className="btn" href="/roster">Full roster</a>
          <a className="btn btn-line" href={`/player/${playerSlug(next)}`}>No. {next.num} {next.name}</a>
        </div>
      </Section>
    </>
  );
}

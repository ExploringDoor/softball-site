// One player on this season's roster: the published facts, every published
// number with its source, and the team's results. A player with no published
// numbers gets one clearly labelled sample panel that uses a made up name.
import { site } from "../data/site";
import { players } from "../data/players";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample } from "../shared/ui";
import { allGames, counts, isWin, scoreText, versus, fmt, fmtDay, seasonRecord, pageOn } from "../lib/derive";

const inits = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

function SamplePanel() {
  const demo = statsDemo.players[0];
  const last5 = [["at Sample Central", "W", 14, 4, 6, "+11"], ["vs Demo Valley", "W", 9, 3, 8, "+7"], ["vs Example Prep", "L", 17, 5, 4, "-3"], ["at Mockup Tech", "W", 11, 2, 9, "+15"], ["vs Demo Ridge", "W", 12, 6, 5, "+9"]];
  return (
    <Section band title="What this page shows once the managers keep stats" kicker="Sample">
      <p className="sample-line"><Sample /> Every number below is made up, for a made up player named {demo.name}, to show what a player page looks like when the scorer's table feeds it. No real player's name is attached to these numbers.</p>
      <Stats items={[{ n: "12.6", label: "Points a game" }, { n: "4.0", label: "Rebounds" }, { n: "6.4", label: "Assists" }, { n: "+39", label: "Plus minus" }]} />
      <div className="cols-even" style={{ marginTop: 26 }}>
        <div>
          <h3 className="h3" style={{ marginBottom: 10 }}>Last five games <Sample /></h3>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Game</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
            <tbody>{last5.map(([g, r, pts, reb, ast, pm]) => <tr key={g}><td>{r} {g}</td><td className="num">{pts}</td><td className="num">{reb}</td><td className="num">{ast}</td><td className="num">{pm}</td></tr>)}</tbody>
          </table></div>
        </div>
        <div>
          <h3 className="h3" style={{ marginBottom: 10 }}>Shooting and hustle <Sample /></h3>
          <div className="rows">
            {[["Field goals", "58 of 121, 48%"], ["Three pointers", "19 of 52, 37%"], ["Free throws", "28 of 35, 80%"], ["Deflections", "31"], ["Charges taken", "4"], ["Floor burns", "12"]].map(([a, b]) => <div className="row" key={a}><div className="row-main">{a}</div><div className="row-end">{b}</div></div>)}
          </div>
        </div>
      </div>
      {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
    </Section>
  );
}

export default function PlayerPage({ id }) {
  const slug = String(id).replace(/^player\//, "");
  const p = players.find((x) => x.slug === slug);
  if (!p) return null;
  const i = players.indexOf(p);
  const prev = players[(i + players.length - 1) % players.length], next = players[(i + 1) % players.length];
  const rec = seasonRecord();
  const results = allGames.filter((g) => g.result && counts(g));
  return (
    <>
      <PageHead id="roster" kicker={`No. ${p.num}, ${site.season} varsity`} title={p.name} sub={[p.cls, p.pos, p.ht].filter(Boolean).join(", ")} />
      <Section>
        <div className="player-top">
          {p.photo ? <img className="face xl" src={p.photo} alt={p.name} /> : <span className="face none xl" aria-hidden="true">{inits(p.name)}</span>}
          <div>
            <div className="player-facts">
              <div><b>{p.num}</b><span>Number</span></div>
              <div><b>{p.cls}</b><span>Class</span></div>
              <div><b>{p.pos}</b><span>Position</span></div>
              <div><b>{p.ht}</b><span>Height</span></div>
            </div>
            {p.bio.map((t) => <p key={t} style={{ marginTop: 14, color: "var(--ink-soft)", maxWidth: 640 }}>{t}</p>)}
            {p.honors.length > 0 && <ul className="great-honors" style={{ marginTop: 14 }}>{p.honors.map((h) => <li key={h}>{h}</li>)}</ul>}
          </div>
        </div>
      </Section>

      {p.seasons.length > 0 && (
        <Section title="Season numbers" kicker="As published">
          {p.seasons.map((s) => (
            <div className="month" key={s.season + s.note}>
              <div className="sec-head"><h3 className="h2">{s.season}</h3><span className="label">{s.note}</span></div>
              <Stats items={s.items.map(([label, n]) => ({ n, label }))} className={s.items.length < 4 ? "two" : ""} />
              <p className="small muted" style={{ marginTop: 10 }}>Source: {s.source}.</p>
            </div>
          ))}
        </Section>
      )}

      {p.games.length > 0 && (
        <Section title="Game log" kicker="Games with a published line">
          <div className="rows">
            {p.games.map((g) => (
              <div className="row" key={g.date + g.line}>
                <div className="row-date" style={{ width: 70 }}>{g.date ? <><span>{fmtDay(g.date, { month: "short" })}</span><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{g.date.slice(0, 4)}</span></> : <span>{g.dateText}</span>}</div>
                <div className="row-main">
                  <div className="row-title">{g.line}</div>
                  <div className="row-meta">{g.opp ? `${g.at ? "at" : "vs"} ${g.opp}${g.res ? `, ${g.res}` : ""}. ` : ""}Source: {g.source}.</div>
                </div>
              </div>
            ))}
          </div>
          {p.highs.length > 0 && (
            <>
              <h3 className="h3" style={{ margin: "26px 0 10px" }}>Season highs</h3>
              <div className="rows">{p.highs.map(([label, n, when]) => <div className="row" key={label}><div className="row-main"><div className="row-title">{label}</div><div className="row-meta">{when}</div></div><div className="row-end">{n}</div></div>)}</div>
              {p.highsNote && <p className="small muted" style={{ marginTop: 10 }}>{p.highsNote}</p>}
            </>
          )}
        </Section>
      )}

      {!p.hasStats && (
        <Section narrow>
          <p className="note">No individual numbers have been published for {p.name.split(" ")[0]} yet. This page fills in as box scores are posted. The team's results so far are below.</p>
        </Section>
      )}

      <Section title={`The ${site.mascot} so far`} kicker={`${rec.w}-${rec.l} in ${site.season}`}>
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>Date</th><th>Opponent</th><th className="num">Result</th></tr></thead>
          <tbody>{results.map((g) => <tr key={g.iso}><td>{fmt(g.iso, { month: "short", day: "numeric" })}</td><td className="strong">{versus(g)} {g.opp}</td><td className="num"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></td></tr>)}</tbody>
        </table></div>
        <p className="small muted" style={{ marginTop: 10 }}>Team results from the schedule. Individual box scores are not published for these games.</p>
      </Section>

      {!p.hasStats && <SamplePanel />}

      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={`/player/${prev.slug}`}>No. {prev.num} {prev.name}</a>
          <a className="btn" href="/roster">Full roster</a>
          <a className="btn btn-line" href={`/player/${next.slug}`}>No. {next.num} {next.name}</a>
        </div>
      </Section>
    </>
  );
}

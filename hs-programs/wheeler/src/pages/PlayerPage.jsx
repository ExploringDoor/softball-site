// One current roster player: the published bio, honors, earlier varsity seasons, every
// game number a source has printed, and the team's results so far. When nothing is
// published for the player, ONE labelled sample panel shows what the page becomes once
// the managers keep stats. That panel uses a made up player from the stats demo, never
// the real player's name on made up numbers.
import { useMemo } from "react";
import "./stats.css";
import { site } from "../data/site";
import { players, linesSource } from "../data/players";
import { rosterSource } from "../data/roster";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample, Face, TeamMark } from "../shared/ui";
import { buildSample, fgm, fga, reb, pctOf, HUSTLE } from "../lib/statsSim";
import { allGames, seasonRecord, fmt, fmtDay, isWin, versus, scoreText, pageOn, hasGames } from "../lib/derive";

const one = (n) => n.toFixed(1);
const signed = (n) => (n > 0 ? "+" + n : String(n));

function SamplePanel() {
  const D = useMemo(() => buildSample(statsDemo), []);
  const p = [...D.season.players].filter((x) => x.start).sort((a, b) => b.t.pts - a.t.pts)[0];
  const games = D.games.slice(-5).map((g) => ({ n: g.n, s: g.count.us[p.i], win: g.win }));
  const max = Math.max(1, ...games.map((g) => g.s.pts));
  const per = (v) => one(v / p.gp);
  const t = p.t;
  const hustle = HUSTLE.filter(([k]) => t[k]);
  return (
    <div className="sheet" role="group" aria-label="Sample player stat sheet">
      <div className="sheet-head"><div><h4>{p.name}</h4><span>Made up player, made up numbers. Season sheet through game {D.games.length}</span></div></div>
      <div className="sheet-nums">
        {[[per(t.pts), "Points"], [per(reb(t)), "Rebounds"], [per(t.ast), "Assists"], [per(p.min), "Minutes"], [per(t.stl), "Steals"], [signed(t.pm), "+/-"]].map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
      </div>
      <div className="sheet-mid">
        <div>
          <h5>Last five games, points</h5>
          <div className="spark">{games.map((g) => <div key={g.n}><i style={{ transform: "scaleY(" + Math.max(0.04, g.s.pts / max).toFixed(3) + ")" }} /><b>{g.s.pts}</b><span>{g.win ? "W" : "L"}</span></div>)}</div>
        </div>
        <div>
          <h5>Shooting, season</h5>
          <p>Field goals {fgm(t)} of {fga(t)} ({pctOf(fgm(t), fga(t))} percent). Threes {t.m3} of {t.a3} ({pctOf(t.m3, t.a3)} percent). Free throws {t.ftm} of {t.fta} ({pctOf(t.ftm, t.fta)} percent).</p>
          <h5 style={{ marginTop: 12 }}>Hustle plays, season</h5>
          <p>{hustle.map(([k, , many, single]) => t[k] + " " + (t[k] === 1 ? single : many.toLowerCase())).join(", ")}.</p>
        </div>
      </div>
    </div>
  );
}

export default function PlayerPage({ id }) {
  const slug = String(id).replace(/^player\//, "");
  const i = players.findIndex((x) => x.slug === slug);
  const p = players[i];
  const rec = seasonRecord();
  const done = allGames.filter((g) => g.result);
  const prev = players[(i - 1 + players.length) % players.length], next = players[(i + 1) % players.length];
  const hasLines = p.lines.length > 0;
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title={p.name} sub={[`No. ${p.num}`, p.cls, p.pos, p.ht].filter(Boolean).join(", ")} />
      <Section>
        <div className={`player-top${p.photo ? "" : " no-photo"}`}>
          {p.photo ? <Face src={p.photo} name={p.name} size="lg" /> : <div className="player-num" aria-hidden="true">{p.num}</div>}
          <div style={{ minWidth: 0 }}>
            <Stats className="two" items={[{ n: p.num, label: "Number" }, { n: p.cls, label: "Class" }, { n: p.pos, label: "Position" }, { n: p.ht || "n/a", label: "Height" }]} />
            <p className="small muted" style={{ marginTop: 10 }}>{rosterSource}</p>
          </div>
        </div>
      </Section>
      {(p.photos || []).length > 0 && (
        <Section title="Photos">
          <div className="photo-set">
            {p.photos.map((ph) => <figure key={ph.src}><img src={ph.src} alt={ph.alt} loading="lazy" width={ph.w} height={ph.h} /><figcaption>{ph.caption}</figcaption></figure>)}
          </div>
        </Section>
      )}
      {(p.notes || []).length > 0 && (
        <Section title="In the news" narrow>
          <ul className="plain">{p.notes.map((h) => <li key={h}>{h}</li>)}</ul>
        </Section>
      )}
      {p.honors.length > 0 && (
        <Section title="Honors" narrow>
          <ul className="plain">{p.honors.map((h) => <li key={h}>{h}</li>)}</ul>
        </Section>
      )}
      {hasLines && (
        <Section title="Published game lines" kicker="Real numbers">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Date</th><th>Opponent</th><th>Game</th><th className="num">Result</th><th className="num">Points</th></tr></thead>
              <tbody>{p.lines.map((l) => <tr key={l.date}><td className="strong" style={{ whiteSpace: "nowrap" }}>{fmtDay(l.date)}</td><td>{l.opp}</td><td className="muted">{l.what}</td><td className="num">{l.result}</td><td className="num strong">{l.pts}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 12, maxWidth: 760 }}>Source: {linesSource} Only points are published, so only points are shown.</p>
        </Section>
      )}
      {p.seasons.length > 0 && (
        <Section title={`Earlier varsity seasons at ${site.schoolShort}`}>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Season</th><th>Class</th><th className="num">No.</th><th className="num">Team record</th><th>Team finish</th></tr></thead>
              <tbody>{[...p.seasons].reverse().map((s) => <tr key={s.season}><td className="strong">{hasGames(s.season) && pageOn("seasons") ? <a href={s.season === "2025-26" && pageOn("lastseason") ? "/lastseason" : `/season-${s.season}`}>{s.season}</a> : s.season}</td><td>{s.cls}</td><td className="num">{s.num}</td><td className="num">{s.record}</td><td className="muted">{s.finish}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>From the MaxPreps varsity roster of each season.</p>
        </Section>
      )}
      <Section title={`${site.season}: the team so far`} kicker={rec.played ? `${rec.w}-${rec.l}` : undefined}>
        <div className="rows">
          {done.map((g) => (
            <div className="row" key={g.iso + g.opp}>
              <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
              <TeamMark name={g.opp} />
              <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
              <div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 12 }}>Team results. Individual numbers for these games have not been published.</p>
      </Section>
      {!hasLines && (
        <Section title={<>What this page shows once the managers keep stats <Sample /></>} band>
          <p className="sample-line" style={{ marginTop: -6, marginBottom: 16 }}><Sample /> No stats have been published for {p.name.split(" ")[0]} yet. The sheet below is a made up player with made up numbers, to show what every player page becomes when the managers keep stats at the table.</p>
          <SamplePanel />
          <div className="btn-row">{pageOn("stats") && <a className="btn" href="/stats">How {site.statsName} works</a>}</div>
        </Section>
      )}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={`/player/${prev.slug}`}>No. {prev.num} {prev.name}</a>
          <a className="btn btn-line" href={`/player/${next.slug}`}>No. {next.num} {next.name}</a>
          {pageOn("roster") && <a className="btn" href="/roster">Full roster</a>}
        </div>
      </Section>
    </>
  );
}

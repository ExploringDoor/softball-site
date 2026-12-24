// One player on this season's roster: /player/first-last.
// Real things first: the roster line as the school prints it, honors, and every
// number a named source has published for that player. Nothing is estimated.
// Below that, one panel shows what the page becomes once the managers keep
// stats. That panel is a made up player from the stats demo, never this player.
import { useMemo } from "react";
import { site } from "../data/site";
import { roster } from "../data/roster";
import { playerInfo, playersAsOf } from "../data/players";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample } from "../shared/ui";
import { playerFromId, playerPath } from "../routes";
import { allGames, counts, isWin, versus, scoreText, fmt, fmtDay, slug, pageOn } from "../lib/derive";
import { buildSample, fgm, fga, reb, pctOf } from "../lib/statsSim";

const POS = { G: "Guard", F: "Forward", C: "Center", "G/F": "Guard and forward", "F/C": "Forward and center" };
const CLS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };
const DEMO_ROLE = { G: 0, F: 3, C: 4 };
const one = (n) => (Math.round(n * 10) / 10).toFixed(1);
const signed = (n) => (n > 0 ? "+" + n : String(n));

// The made up stat sheet. Reads the same simulated season as the Gaels Stats page.
function SamplePanel({ pos }) {
  const D = useMemo(() => buildSample(statsDemo), []);
  const i = DEMO_ROLE[pos] != null ? DEMO_ROLE[pos] : 0;
  const p = D.season.players[i], t = p.t, gp = p.gp || 1;
  const last5 = D.games.slice(-5).reverse().map((g) => ({ g, s: g.count.us[i] })).filter((x) => x.s.sec > 0);
  const best = D.games.reduce((a, g) => (g.count.us[i].pts > a.pts ? { pts: g.count.us[i].pts, opp: g.opp } : a), { pts: -1, opp: "" });
  const tiles = [
    { n: one(t.pts / gp), label: "Points" }, { n: one(reb(t) / gp), label: "Rebounds" },
    { n: one(t.ast / gp), label: "Assists" }, { n: signed(t.pm), label: "Plus minus" },
  ];
  const shooting = [
    ["Field goals", fgm(t) + " of " + fga(t), pctOf(fgm(t), fga(t)) + "%"],
    ["Three pointers", t.m3 + " of " + t.a3, pctOf(t.m3, t.a3) + "%"],
    ["Free throws", t.ftm + " of " + t.fta, pctOf(t.ftm, t.fta) + "%"],
  ];
  const hustle = [["Deflections", t.def], ["Steals", t.stl], ["Blocks", t.blk], ["Floor burns", t.fb], ["Charges taken", t.chg], ["Off. rebounds", t.or]];
  return (
    <div className="sample-panel">
      <div className="sp-head">
        <div>
          <div className="kicker">Sample player, made up numbers</div>
          <div className="sp-name">No. {p.num} {p.name}</div>
        </div>
        <Sample />
      </div>
      <p className="small muted" style={{ marginTop: 6 }}>{p.name} is not a real player. Every number in this panel is made up to show the layout. {p.gp} games, {Math.round(p.min / gp)} minutes a game.</p>
      <Stats items={tiles} />
      <div className="sp-grid">
        <div>
          <h3 className="sp-h">Last five games</h3>
          <div className="tbl-wrap">
            <table className="tbl sp-tbl">
              <thead><tr><th>Opponent</th><th>Result</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
              <tbody>
                {last5.map(({ g, s }) => (
                  <tr key={g.n}><td className="strong">{g.home ? "vs" : "at"} {g.opp}</td><td>{g.win ? "W" : "L"} {g.score.us}-{g.score.them}</td><td className="num">{s.pts}</td><td className="num">{reb(s)}</td><td className="num">{s.ast}</td><td className="num">{signed(s.pm)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 8 }}>Season high: {best.pts} points against {best.opp}.</p>
        </div>
        <div>
          <h3 className="sp-h">Shooting</h3>
          <div className="sp-rows">{shooting.map(([k, v, pc]) => <div key={k}><span>{k}</span><b>{v}</b><i>{pc}</i></div>)}</div>
          <h3 className="sp-h" style={{ marginTop: 20 }}>Hustle</h3>
          <div className="sp-chips">{hustle.map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>
        </div>
      </div>
      {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">See how the managers keep it</a></div>}
    </div>
  );
}

export default function PlayerPage({ id }) {
  const p = playerFromId(id);
  if (!p) return null;
  const key = slug(p.name);
  const info = playerInfo[key] || {};
  const first = p.name.split(" ")[0];
  const played = allGames.filter((g) => g.result && counts(g));
  const w = played.filter(isWin).length;
  const order = [...roster].sort((a, b) => Number(a.num) - Number(b.num));
  const at = order.findIndex((x) => x.name === p.name);
  const prev = order[(at - 1 + order.length) % order.length], next = order[(at + 1) % order.length];
  const lines = info.lines || [], prior = info.prior || [], log = info.log || [];
  const hasReal = lines.length > 0 || prior.length > 0;
  const bestLine = lines.length ? [...lines].sort((a, b) => b.pts - a.pts)[0] : null;
  const facts = [
    { n: p.num, label: "Number" },
    p.cls && { n: p.cls.replace(".", ""), label: "Class" },
    p.pos && { n: p.pos, label: "Position" },
    p.ht && { n: p.ht, label: "Height" },
  ].filter(Boolean);
  return (
    <>
      <PageHead kicker={`${site.season} varsity`} title={p.name} sub={[`No. ${p.num}`, POS[p.pos] || p.pos, p.ht, CLS[p.cls] || p.cls].filter(Boolean).join(". ") + "."} />
      <Section>
        <div className={`pl-top${info.photo ? "" : " no-photo"}`}>
          {info.photo ? (
            <figure className="pl-photo">
              <img src={info.photo} alt={p.name} width="320" height="400" />
              {info.photoNote && <figcaption>{info.photoNote}</figcaption>}
            </figure>
          ) : (
            <div className="pl-num" aria-hidden="true"><b>{p.num}</b><span>{site.mascot}</span></div>
          )}
          <div>
            <Stats items={facts} className={facts.length < 4 ? "two" : ""} />
            {(info.honors || []).length > 0 && (
              <>
                <h2 className="h3 pl-h">Honors</h2>
                <ul className="plain">{info.honors.map((h) => <li key={h}>{h}</li>)}</ul>
              </>
            )}
            {(info.notes || []).length > 0 && <div className="prose pl-notes">{info.notes.map((n) => <p key={n}>{n}</p>)}</div>}
            <p className="small muted" style={{ marginTop: 14 }}>Number, class, position and height as the school lists them.</p>
          </div>
        </div>
      </Section>

      {lines.length > 0 && (
        <Section kicker="Real numbers" title="Published game lines">
          <div className="rows">
            {lines.map((l) => (
              <div className="row pl-line" key={l.date}>
                <div className="pl-pts"><b>{l.pts}</b><span>Points</span></div>
                <div className="row-main">
                  <div className="row-title">{l.opp}</div>
                  <div className="row-meta">{fmtDay(l.date)}. {l.res}.</div>
                  <div className="pl-extra">
                    {l.reb != null && <span><b>{l.reb}</b> rebounds</span>}
                    {l.fg && <span><b>{l.fg.replace("-", " of ")}</b> from the field</span>}
                    {l.tp != null && <span><b>{l.tp}</b> threes</span>}
                  </div>
                  {l.note && <div className="row-meta">{l.note}</div>}
                </div>
              </div>
            ))}
          </div>
          {bestLine && lines.length > 1 && <p style={{ marginTop: 12 }}>Best published game: <b>{bestLine.pts} points</b>, {bestLine.opp}, {fmtDay(bestLine.date)}.</p>}
          <p className="small muted" style={{ marginTop: 10 }}>{info.linesSource}</p>
        </Section>
      )}

      {prior.length > 0 && (
        <Section kicker="Real numbers" title="Earlier varsity seasons">
          <div className="pl-seasons">
            {prior.map((s) => (
              <div className="pl-season" key={s.season}>
                <div className="pl-season-h"><b>{s.season}</b><span>{s.team}</span></div>
                <div className="sp-chips">
                  {[["Games", s.gp], ["Points a game", s.ppg.toFixed(1)], ["Rebounds a game", s.rpg.toFixed(1)], ["Assists a game", s.apg.toFixed(1)], ["Steals a game", s.spg.toFixed(1)], ["Blocks a game", s.bpg.toFixed(1)], ["Total points", s.pts], ["Total rebounds", s.reb], ["Field goals", s.fg], ["Free throws", s.ft]].filter(([, v]) => v != null).map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}
                </div>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 10 }}>{info.priorSource}</p>
          {log.length > 0 && (
            <>
              <h3 className="h3 pl-h">{info.logTitle}</h3>
              <div className="rows">
                {log.map((l) => (
                  <div className="row pl-line small-line" key={l.date}>
                    <div className="pl-pts"><b>{l.pts}</b><span>Points</span></div>
                    <div className="row-main"><div className="row-title">{l.opp}</div><div className="row-meta">{fmtDay(l.date)}. {l.res}.</div></div>
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 12 }}>High in those games: <b>{Math.max(...log.map((l) => l.pts))} points</b>.</p>
              <p className="small muted" style={{ marginTop: 10 }}>{info.logSource}</p>
            </>
          )}
        </Section>
      )}

      {(info.action || []).length > 0 && (
        <Section title={`${first} on the floor`}>
          <div className="pl-shots">
            {info.action.map((a) => (
              <figure key={a.src}><img src={a.src} alt={a.alt} loading="lazy" width={a.w} height={a.h} style={{ objectPosition: a.pos || "50% 25%" }} /><figcaption>{a.caption}</figcaption></figure>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 10 }}>Photos from the program's Instagram, @gormanhoops.</p>
        </Section>
      )}

      <Section kicker={`${site.season}, ${w}-${played.length - w}`} title="The team's results so far">
        {!hasReal && <p style={{ marginBottom: 16, maxWidth: 700, color: "var(--ink-soft)" }}>No individual numbers have been published for {first} this season. The school and MaxPreps post team scores only, so this page shows the team's results until the managers keep stats.</p>}
        {lines.length > 0 && <p style={{ marginBottom: 16, maxWidth: 700, color: "var(--ink-soft)" }}>Season averages are not published for this team. These are the games so far.</p>}
        <div className="rows">
          {played.map((g) => (
            <div className="row" key={g.iso}>
              <div className="row-date"><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { month: "short" })}</span></div>
              <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
              <div className="row-end" style={{ whiteSpace: "nowrap" }}><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"}</span> {scoreText(g)}</div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 10 }}>Scores from the school's team page, through {fmtDay(playersAsOf)}.</p>
        {pageOn("schedule") && <div className="btn-row"><a className="btn btn-line" href="/schedule">Full schedule</a></div>}
      </Section>

      <Section band title="What this page shows once the managers keep stats">
        <p style={{ maxWidth: 720, color: "var(--ink-soft)", marginBottom: 18 }}>With a manager tapping each play at the scorer's table, every player's page fills itself in after the final horn: season line, game log, shooting, hustle plays and plus minus.</p>
        <SamplePanel pos={p.pos} />
      </Section>

      <Section>
        <div className="pl-nav">
          <a href={playerPath(prev.name)}><span>Previous</span><b>No. {prev.num} {prev.name}</b></a>
          <a href="/roster" className="mid"><span>All players</span><b>Roster</b></a>
          <a href={playerPath(next.name)}><span>Next</span><b>No. {next.num} {next.name}</b></a>
        </div>
      </Section>
    </>
  );
}

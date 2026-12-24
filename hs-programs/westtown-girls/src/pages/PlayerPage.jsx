// One current player. Real, published numbers only. A player nobody has
// published numbers for gets the bio, the team's results so far and ONE sample
// panel that shows what the page becomes once the managers keep stats, with a
// made up name from the stats demo on the made up numbers.
import { site } from "../data/site";
import { roster } from "../data/roster";
import { players } from "../data/players";
import { statsDemo } from "../data/statsDemo";
import { photosOf, setCredit } from "../data/albums";
import { PageHead, Section, Stats, Face, Sample, Gallery } from "../shared/ui";
import { buildSample, attitude, fgm, fga, reb, pctOf } from "../lib/statsSim";
import { allGames, isWin, scoreText, versus, fmt, fmtDay, pageOn, playerSlug, playerBySlug } from "../lib/derive";

const CLASS_WORD = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman", "8th": "Eighth grade" };
const seasonOf = (d) => { const y = Number(d.slice(0, 4)), m = Number(d.slice(5, 7)); const a = m >= 7 ? y : y - 1; return `${a}-${String(a + 1).slice(2)}`; };
const one = (n) => (Number.isFinite(n) ? n.toFixed(1) : "");

function SamplePanel() {
  const D = buildSample(statsDemo);
  const i = 2, p = D.season.players[i], t = p.t, g = p.gp || 1;
  const last5 = D.games.slice(-5).reverse().map((x) => ({ x, s: x.count.us[i] }));
  const w = D.cfg.weights;
  return (
    <Section title={<>What this page shows once the managers keep stats <Sample /></>} kicker="Team room">
      <p className="sample-line" style={{ marginTop: 0, marginBottom: 18 }}><Sample /> Every number in this panel is made up and belongs to a made up player, {p.name}, from the {site.statsName} demo. No {site.schoolShort} player is shown.</p>
      <Stats items={[{ n: one(t.pts / g), label: "Points a game" }, { n: one(reb(t) / g), label: "Rebounds a game" }, { n: one(t.ast / g), label: "Assists a game" }, { n: (t.pm > 0 ? "+" : "") + t.pm, label: "Plus/minus, season" }]} />
      <div className="cols-even" style={{ marginTop: 28 }}>
        <div>
          <h3 className="h3" style={{ marginBottom: 10 }}>Last five games</h3>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Opponent</th><th className="num">Min</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
              <tbody>{last5.map(({ x, s }) => <tr key={x.n}><td className="strong">{x.home ? "vs" : "at"} {x.opp}</td><td className="num">{Math.round(s.sec / 60)}</td><td className="num">{s.pts}</td><td className="num">{reb(s)}</td><td className="num">{s.ast}</td><td className="num">{(s.pm > 0 ? "+" : "") + s.pm}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <div>
          <h3 className="h3" style={{ marginBottom: 10 }}>Shooting and hustle, season</h3>
          <div className="rows">
            <div className="row"><div className="row-main">Field goals</div><div className="row-end">{fgm(t)}/{fga(t)} <small className="muted">{pctOf(fgm(t), fga(t))}%</small></div></div>
            <div className="row"><div className="row-main">Three pointers</div><div className="row-end">{t.m3}/{t.a3} <small className="muted">{pctOf(t.m3, t.a3)}%</small></div></div>
            <div className="row"><div className="row-main">Free throws</div><div className="row-end">{t.ftm}/{t.fta} <small className="muted">{pctOf(t.ftm, t.fta)}%</small></div></div>
            <div className="row"><div className="row-main">Deflections, steals, blocks</div><div className="row-end">{t.def} / {t.stl} / {t.blk}</div></div>
            <div className="row"><div className="row-main">Floor burns and charges taken</div><div className="row-end">{t.fb} / {t.chg}</div></div>
            <div className="row"><div className="row-main">Hustle points</div><div className="row-end">{attitude(t, w)}</div></div>
          </div>
        </div>
      </div>
      {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
    </Section>
  );
}

export default function PlayerPage({ id }) {
  const p = playerBySlug(String(id).replace(/^player\//, ""));
  if (!p) return null;
  const d = players[p.name] || {};
  const idx = roster.indexOf(p), prev = roster[(idx - 1 + roster.length) % roster.length], next = roster[(idx + 1) % roster.length];
  const line = [p.num ? `No. ${p.num}` : "", CLASS_WORD[p.cls] || p.cls, p.pos, p.ht].filter(Boolean).join(", ");
  const nav = (
    <Section>
      <div className="btn-row" style={{ marginTop: 0 }}>
        <a className="btn" href="/roster">Full roster</a>
        <a className="btn btn-line" href={`/player/${playerSlug(prev.name)}`}>Previous: {prev.name}</a>
        <a className="btn btn-line" href={`/player/${playerSlug(next.name)}`}>Next: {next.name}</a>
      </div>
    </Section>
  );
  if (d.minimal) {
    return (
      <>
        <PageHead id="player" kicker={`${site.season} varsity`} title={p.name} sub={[CLASS_WORD[p.cls] || p.cls, p.pos].filter(Boolean).join(", ")} />
        {nav}
      </>
    );
  }
  const log = d.log || [], seasons = d.seasons || [];
  const real = log.length > 0 || seasons.length > 0;
  const has = (k) => log.some((g) => Number.isFinite(g[k]));
  const cols = [["pts", "Pts"], ["reb", "Reb"], ["ast", "Ast"], ["stl", "Stl"], ["blk", "Blk"]].filter(([k]) => has(k));
  const high = log.length ? [...log].sort((a, b) => (b.pts || 0) - (a.pts || 0))[0] : null;
  const logSeasons = [...new Set(log.map((g) => seasonOf(g.date)))];
  const results = allGames.filter((g) => g.result);
  const tiles = [
    ...(d.career || []).map((c) => ({ n: c.value, label: c.label })),
    seasons[0] && { n: one(seasons[0].ppg), label: `Points a game, ${seasons[0].season}` },
    high && log.length > 1 && { n: String(high.pts), label: "Most points in a reported game" },
  ].filter(Boolean).slice(0, 4);
  return (
    <>
      <PageHead id="player" kicker={`${site.season} varsity`} title={p.name} sub={line} />
      <Section>
        <div className="pl-top">
          <Face name={p.name} photo={d.photo} size={d.photoSmall ? "lg" : "xl"} />
          <div>
            <div className="rows">
              {p.num && <div className="row"><div className="row-main">Number</div><div className="row-end">{p.num}</div></div>}
              <div className="row"><div className="row-main">Class</div><div className="row-end">{CLASS_WORD[p.cls] || p.cls}</div></div>
              {p.pos && <div className="row"><div className="row-main">Position</div><div className="row-end">{p.pos}</div></div>}
              {p.ht && <div className="row"><div className="row-main">Height</div><div className="row-end">{p.ht}</div></div>}
            </div>
            {(d.notes || []).length > 0 && <ul className="plain" style={{ marginTop: 14 }}>{d.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
            {d.photo && d.photoFrom && <p className="small muted" style={{ marginTop: 10 }}>Photo: {d.photoFrom}.</p>}
          </div>
        </div>
        {(d.more || []).length > 0 && (
          <div className="pl-more">{d.more.map((m) => <figure key={m.src} className={m.w > m.h * 2 ? "strip" : m.w > m.h ? "wide" : ""}><img src={m.src} alt={`${p.name}. ${m.caption}`} width={m.w} height={m.h} loading="lazy" decoding="async" /><figcaption>{m.caption}</figcaption></figure>)}</div>
        )}
      </Section>
      {photosOf(p.name).length > 0 && (
        <Section title="In action" kicker="2025-26">
          <Gallery items={photosOf(p.name).slice(0, 8).map((m) => ({ ...m, caption: m.set }))} credit={setCredit + ". Matched by jersey number."} />
        </Section>
      )}
      {real && tiles.length > 0 && <Section title="By the numbers"><Stats items={tiles} className={tiles.length < 4 ? "two" : ""} />{d.careerNote && <p className="small muted" style={{ marginTop: 10 }}>{d.careerNote}</p>}</Section>}
      {seasons.length > 0 && (
        <Section title="Season by season">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Season</th><th>Class</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">Stl</th><th className="num">Blk</th><th>Published by</th></tr></thead>
              <tbody>{seasons.map((s) => <tr key={s.season}><td className="strong">{s.season}</td><td>{s.cls}</td><td className="num">{one(s.ppg)}</td><td className="num">{one(s.rpg)}</td><td className="num">{one(s.apg)}</td><td className="num">{one(s.spg)}</td><td className="num">{one(s.bpg)}</td><td className="muted">{s.source}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 10 }}>Per game averages. {d.seasonsNote || ""}</p>
        </Section>
      )}
      {log.length > 0 && (
        <Section title="Game log" kicker={log.length > 1 ? `${log.length} games with a published line` : "One game with a published line"}>
          {logSeasons.map((se) => (
            <div className="month" key={se}>
              {logSeasons.length > 1 && <h3 className="h3" style={{ marginBottom: 8 }}>{se}</h3>}
              <div className="tbl-wrap">
                <table className="tbl log">
                  <thead><tr><th>Date</th><th>Opponent</th><th>Result</th>{cols.map(([k, l]) => <th className="num" key={k}>{l}</th>)}<th>Notes</th></tr></thead>
                  <tbody>
                    {log.filter((g) => seasonOf(g.date) === se).map((g) => (
                      <tr key={g.date}>
                        <td style={{ whiteSpace: "nowrap" }}>{fmtDay(g.date, { month: "short", day: "numeric" })}</td>
                        <td className="strong" style={{ whiteSpace: "normal" }}>{g.opp}</td>
                        <td style={{ whiteSpace: "nowrap" }}><span className={/^W/.test(g.res) ? "w" : "l"}>{g.res}</span></td>
                        {cols.map(([k]) => <td className="num" key={k}>{Number.isFinite(g[k]) ? g[k] : ""}</td>)}
                        <td className="muted">{[g.note, g.src].filter(Boolean).join(". ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="small muted" style={{ marginTop: 12 }}>A blank means the story did not print that number.</p>
        </Section>
      )}
      {real && d.source && <Section><p className="note" style={{ marginTop: 0 }}>{d.source}</p></Section>}
      {!real && (
        <>
          <Section title={`${site.season} so far`} kicker="Team results">
            {results.length === 0 ? <p className="note">The first result of {site.season} posts here.</p> : (
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>Date</th><th>Opponent</th><th className="num">Result</th></tr></thead>
                  <tbody>{results.map((g) => <tr key={g.iso}><td style={{ whiteSpace: "nowrap" }}>{fmt(g.iso, { month: "short", day: "numeric" })}</td><td className="strong" style={{ whiteSpace: "normal" }}>{versus(g)} {g.opp}</td><td className="num"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></td></tr>)}</tbody>
                </table>
              </div>
            )}
            <p className="small muted" style={{ marginTop: 10 }}>No source has published individual numbers for {p.name} yet, so none are shown.</p>
          </Section>
          <SamplePanel />
        </>
      )}
      {nav}
    </>
  );
}

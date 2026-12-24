// One current player: the published bio, honors, and every game number a named
// outlet has printed. A player with nothing in print gets the team's results and
// one labelled sample panel that uses a made up name, never his own.
import { site } from "../data/site";
import { roster } from "../data/roster";
import { players, playerSlug, playersThrough } from "../data/players";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample, Face } from "../shared/ui";
import { fmtDay, pageOn, allGames, seasonRecord, fmt, scoreText, isWin, versus } from "../lib/derive";

const CLASS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };
const POS = { G: "Guard", F: "Forward", W: "Wing", C: "Center" };
const COLS = [["pts", "Pts"], ["reb", "Reb"], ["ast", "Ast"], ["stl", "Stl"], ["threes", "3s"]];

export const playerFor = (slug) => roster.find((p) => playerSlug(p.name) === slug) || null;

function SamplePanel() {
  const demo = (statsDemo.players && statsDemo.players[2] && statsDemo.players[2].name) || "Sample Player";
  const games = [["at Sample Central", "W 64-51", 14, 6, 3, "5 of 9", "+11"], ["vs Demo Valley", "W 58-49", 9, 8, 2, "4 of 10", "+6"], ["vs Example Prep", "L 52-55", 17, 4, 4, "7 of 13", "-2"], ["at Mock Tech", "W 71-60", 11, 7, 5, "4 of 8", "+13"], ["vs Standin East", "W 66-47", 12, 5, 1, "5 of 11", "+9"]];
  return (
    <Section band>
      <div className="kicker">Sample</div>
      <h2 className="h2" style={{ margin: "8px 0 8px" }}>What this page shows once the managers keep stats</h2>
      <p className="sample-line"><Sample /> Everything in this panel is made up, for a made up player named {demo}. No {site.schoolShort} player is attached to these numbers.</p>
      <Stats items={[{ n: "12.6", label: "Points a game" }, { n: "6.0", label: "Rebounds a game" }, { n: "48%", label: "Field goals" }, { n: "+37", label: "Plus/minus, season" }]} />
      <div className="tbl-wrap" style={{ marginTop: 20 }}>
        <table className="tbl">
          <thead><tr><th>Last five games, {demo}</th><th>Result</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">FG</th><th className="num">+/-</th></tr></thead>
          <tbody>{games.map((g) => <tr key={g[0]}><td className="strong">{g[0]}</td><td>{g[1]}</td><td className="num">{g[2]}</td><td className="num">{g[3]}</td><td className="num">{g[4]}</td><td className="num">{g[5]}</td><td className="num">{g[6]}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="rows" style={{ marginTop: 18 }}>
        <div className="row"><div className="row-main"><div className="row-title">Shooting</div><div className="row-meta">2 point: 41 of 78. 3 point: 14 of 39. Free throws: 22 of 29.</div></div><div className="row-end small-end">Sample</div></div>
        <div className="row"><div className="row-main"><div className="row-title">Hustle</div><div className="row-meta">19 deflections, 11 steals, 4 charges taken, 9 floor burns, 23 offensive rebounds.</div></div><div className="row-end small-end">Sample</div></div>
      </div>
      {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
    </Section>
  );
}

export default function PlayerPage({ id }) {
  const slug = String(id).replace(/^player\//, "");
  const p = playerFor(slug);
  const d = players[slug] || { honors: [], seasons: [], undated: [], varsity: [], outlets: [] };
  if (!p) return null;
  const all = d.seasons.flatMap((s) => s.games);
  const cols = COLS.filter(([k]) => all.some((g) => g[k] !== undefined && g[k] !== null));
  const best = all.filter((g) => Number.isFinite(g.pts)).sort((a, b) => b.pts - a.pts)[0];
  const rec = seasonRecord();
  const recent = [...allGames].filter((g) => g.result).reverse().slice(0, 6);
  const idx = roster.findIndex((r) => r.name === p.name);
  const prev = roster[(idx - 1 + roster.length) % roster.length], next = roster[(idx + 1) % roster.length];
  return (
    <>
      <PageHead id="roster" kicker={`No. ${p.num}, ${site.season} varsity`} title={p.name} sub={[CLASS[p.cls] || p.cls, POS[p.pos] || p.pos, p.ht ? p.ht.replace("-", " ft ") + " in" : ""].filter(Boolean).join(". ") + "."} />
      <Section>
        <div className="player-top">
          <div className="player-id">
            <Face name={p.name} photo={d.photo} size="lg" />
            <div className="player-num" aria-hidden="true">{p.num}</div>
          </div>
          <div>
            <Stats className="two" items={[{ n: p.num, label: "Number" }, { n: p.cls, label: "Class" }, { n: p.pos || "", label: "Position" }, { n: p.ht || "", label: "Height" }].filter((s) => s.n)} />
            {d.varsity.length > 0 && <p className="small muted" style={{ marginTop: 10 }}>On the published varsity roster: {d.varsity.join(", ")}.</p>}
            {d.photo && d.photoNote && <p className="small muted" style={{ marginTop: 4 }}>Photo: {d.photoNote}. Team's Instagram, @pvihoops.</p>}
          </div>
        </div>
      </Section>
      {d.honors.length > 0 && (
        <Section title="Honors">
          <div className="rows">{d.honors.map((h) => <div className="row" key={h}><div className="row-main">{h}</div></div>)}</div>
        </Section>
      )}
      {all.length > 0 ? (
        <Section title="Published game lines">
          <Stats className="two" items={[
            { n: String(all.length), label: "Games with a printed line" },
            ...(best ? [{ n: String(best.pts), label: `Best, ${best.va} ${best.opp}` }] : []),
          ]} />
          {d.seasons.map((s) => (
            <div className="month" key={s.season}>
              <h3 className="h2" style={{ fontSize: 30 }}>{s.season}</h3>
              <div className="tbl-wrap">
                <table className="tbl plog">
                  <thead><tr><th>Date</th><th>Game</th>{cols.map(([k, l]) => <th className="num" key={k}>{l}</th>)}</tr></thead>
                  <tbody>
                    {s.games.map((g) => (
                      <tr key={g.date}>
                        <td style={{ whiteSpace: "nowrap" }}>{fmtDay(g.date, { month: "short", day: "numeric" })}</td>
                        <td className="strong">{g.va} {g.opp}<small className="gres">{g.res}</small></td>
                        {cols.map(([k]) => <td className={"num" + (k === "pts" ? " strong" : "")} key={k}>{g[k] ?? ""}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          {d.undated.length > 0 && <p className="small muted" style={{ marginTop: 10 }}>Also in print: {d.undated.map((u) => `${u.text}, ${u.season}`).join("; ")}.</p>}
          <p className="small muted" style={{ marginTop: 12 }}>Source: game stories and results lines from {d.outlets.join(", ")}, through {fmtDay(playersThrough)}. These are the only games with a printed number for this player; a blank cell means that number was not printed. Neither the school nor MaxPreps publishes season totals or averages for this team, so none are shown.</p>
        </Section>
      ) : (
        <Section title="Stats">
          <p className="note">No game numbers have been published for {p.name.replace(/ ".*?"/, "")} yet. Neither the school nor MaxPreps posts player stats for this team, and the game stories so far have not printed a line for him. Nothing is estimated here.</p>
        </Section>
      )}
      <Section title={`The team with No. ${p.num} on the roster`}>
        <Stats className="two" items={[{ n: `${rec.w}-${rec.l}`, label: `${site.season} record` }, { n: rec.streak || "", label: "Streak" }].filter((s) => s.n)} />
        <div className="rows" style={{ marginTop: 18 }}>
          {recent.map((g) => (
            <div className="row" key={g.iso}>
              <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
              <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
              <div className="row-end res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></div>
            </div>
          ))}
        </div>
        <div className="btn-row">{pageOn("schedule") && <a className="btn btn-line" href="/schedule">Full schedule</a>}</div>
      </Section>
      {all.length === 0 && <SamplePanel />}
      <Section>
        <div className="btn-row" style={{ marginTop: 0 }}>
          <a className="btn btn-line" href={`/player/${playerSlug(prev.name)}`}>No. {prev.num} {prev.name.replace(/ ".*?"/, "")}</a>
          <a className="btn" href="/roster">Full roster</a>
          <a className="btn btn-line" href={`/player/${playerSlug(next.name)}`}>No. {next.num} {next.name.replace(/ ".*?"/, "")}</a>
        </div>
      </Section>
    </>
  );
}

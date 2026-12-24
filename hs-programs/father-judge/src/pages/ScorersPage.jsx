// Every scorer: each player who scored in a Catholic League regular season game,
// season by season, with a search box and a season picker.
import { useMemo, useState } from "react";
import { site } from "../data/site";
import { scorers, scorersNote } from "../data/scorers";
import { PageHead, Section, Stats } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function ScorersPage() {
  const seasons = useMemo(() => [...new Set(scorers.map((r) => r[0]))], []);
  const [season, setSeason] = useState(seasons[seasons.length - 1]);
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const names = useMemo(() => new Set(scorers.map((r) => r[1])).size, []);
  const list = needle
    ? scorers.filter((r) => r[1].toLowerCase().includes(needle)).sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))
    : scorers.filter((r) => r[0] === season).sort((a, b) => b[3] - a[3]);
  const total = list.reduce((a, r) => a + r[3], 0);
  const top = useMemo(() => scorers.filter((r) => r[2] >= 10).reduce((a, r) => (r[4] > a[4] ? r : a)), []);
  return (
    <>
      <PageHead id="scorers" kicker="History" title="Every Scorer" sub={`Every ${site.mascotOne} who scored in a Catholic League game, from the first team in 1955-56 through 2021-22.`} />
      <Section>
        <Stats items={[
          { n: scorers.length.toLocaleString(), label: "Player seasons" },
          { n: names.toLocaleString(), label: "Names" },
          { n: String(seasons.length), label: "Seasons" },
          { n: top[4].toFixed(1), label: `Best average, ${top[1]}, ${top[0]}` },
        ]} />
      </Section>
      <Section>
        <div className="tools">
          <input className="input search wide" type="search" placeholder="Search a name: yours, your father's, a teammate's" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search every scorer" />
          {!needle && (
            <label className="pick"><span>Season</span>
              <select value={season} onChange={(e) => setSeason(e.target.value)}>{[...seasons].reverse().map((s) => <option key={s} value={s}>{s}</option>)}</select>
            </label>
          )}
          <span className="label tools-count">{needle ? `${list.length} ${list.length === 1 ? "season" : "seasons"} found` : `${list.length} scorers, ${total.toLocaleString()} points`}</span>
        </div>
        <div className="tbl-wrap">
          <table className="tbl tight">
            <thead><tr>{needle && <th>Season</th>}<th>Player</th><th className="num">Games</th><th className="num">Points</th><th className="num">Avg.</th></tr></thead>
            <tbody>
              {list.slice(0, 200).map((r) => (
                <tr key={r[0] + r[1]}>
                  {needle && <td className="strong">{pageOn("seasons") ? <a href="/seasons">{r[0]}</a> : r[0]}</td>}
                  <td className={needle ? "" : "strong"}>{r[1]}</td>
                  <td className="num">{r[2]}</td><td className="num">{r[3]}</td><td className="num">{r[4].toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No scorer matches "{q}". Try a last name.</p>}
        {list.length > 200 && <p className="small muted" style={{ marginTop: 10 }}>Showing the first 200 matches. Type more of the name to narrow it down.</p>}
        <p className="small muted" style={{ marginTop: 12 }}>{scorersNote}</p>
        <div className="btn-row">
          {pageOn("records") && <a className="btn btn-line" href="/records">Record book</a>}
          {pageOn("honors") && <a className="btn btn-line" href="/honors">All-Catholic</a>}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
        </div>
      </Section>
    </>
  );
}

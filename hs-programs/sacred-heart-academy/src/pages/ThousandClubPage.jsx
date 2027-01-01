// 1,000 point club: ranked rows with a bar scaled to the leader. Under it, when a
// source keeps one, the list of every scorer: pick a season or search a name.
// A place number needs every total: with one member whose total nobody printed the rows carry none.
import { useState } from "react";
import { site } from "../data/site";
import { thousand, thousandSub, thousandNote, scorers, scorersNote } from "../data/records";
import { PageHead, Section, Stats, Empty, Search, Pick, Bar, Source, PlayerName, More } from "../shared/ui";
import { AlumFace } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { plural } from "../lib/derive";

function Club() {
  const known = (p) => Number.isFinite(p.points);
  const ranked = thousand.filter(known).sort((a, b) => b.points - a.points), top = ranked[0];
  const rank = (p) => 1 + ranked.filter((x) => x.points > p.points).length; // equal totals share a place
  const placed = ranked.length === thousand.length;
  const faces = mostlyFaces(thousand, (p) => alumFace(p.name, p.classOf));
  return (
    <>
      {/* "Most" is only true when every member has a printed total: a member without one may have more. */}
      <Stats items={[{ n: thousand.length, label: thousand.length === 1 ? "Member named by a source" : "Members named by a source" }, placed && top && { n: top.points.toLocaleString(), label: `Most, ${top.name}` }]} />
      <div className="rows" style={{ marginTop: 28 }}>
        {[...thousand.filter((p) => !known(p) && p.first), ...ranked, ...thousand.filter((p) => !known(p) && !p.first)].map((p) => (
          <div className="row" key={p.name + p.classOf}>
            {placed && <div className="club-rank">{rank(p)}</div>}
            {faces && <AlumFace name={p.name} classOf={p.classOf} size="sm" />}
            <div className="row-main">
              <div className="row-title"><PlayerName name={p.name} classOf={p.classOf} /></div>
              <div className="row-meta">{[p.classOf && `Class of ${p.classOf}`, p.note].filter(Boolean).join(". ")}</div>
              {placed && known(p) && <Bar p={p.points / top.points} />}
            </div>
            {p.printedAs ? <div className="row-end small club-as">{p.printedAs}</div> : <div className="club-pts">{known(p) ? p.points.toLocaleString() : "1,000+"}</div>}
          </div>
        ))}
      </div>
      <Source>{thousandNote}</Source>
    </>
  );
}

function EveryScorer() {
  const seasons = [...new Set(scorers.map((s) => s.season))].sort().reverse();
  const [season, setSeason] = useState(seasons[0]);
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const list = scorers.filter((s) => (needle ? s.name.toLowerCase().includes(needle) : s.season === season)).sort((a, b) => (needle ? b.season.localeCompare(a.season) : 0) || b.pts - a.pts);
  return (
    <Section title="Everyone who scored">
      <p className="lede" style={{ marginBottom: 18 }}>Search a name: yours, a parent's, a teammate's.</p>
      <div className="tools">
        <Search wide value={q} onChange={setQ} label="Search every scorer" hint="Search a name" />
        {!needle && seasons.length > 1 && <Pick label="Season" value={season} onChange={setSeason} options={seasons.map((s) => [s, s])} />}
        <span className="label tools-count">{plural(list.length, "line")}</span>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Player</th>{needle && <th>Season</th>}<th className="num">Games</th><th className="num">Points</th><th className="num">Avg.</th></tr></thead>
          <tbody>
            {list.map((s) => <tr key={s.season + s.name}><td className="strong">{s.name}</td>{needle && <td className="keep">{s.season}</td>}<td className="num">{s.gp || <span className="none">n/a</span>}</td><td className="num">{s.pts}</td><td className="num">{s.gp ? (s.pts / s.gp).toFixed(1) : <span className="none">n/a</span>}</td></tr>)}
          </tbody>
        </table>
      </div>
      {list.length === 0 && <p className="note">No scorer matches "{q}".</p>}
      <Source>{scorersNote}</Source>
    </Section>
  );
}

export default function ThousandClubPage() {
  return (
    <>
      <PageHead id="thousand" kicker="History" title="1,000 Point Club" sub={thousandSub || `The 1,000 point scorers a source names for ${site.schoolShort}.`} />
      <Section>{thousand.length === 0 ? <Empty title="The club posts here">Members are added as each total is confirmed against a source.</Empty> : <Club />}</Section>
      {scorers.length > 0 && <EveryScorer />}
      <More items={[["Record book", "/records"], ["All time greats", "/alumni"], ["Honors", "/honors"], ["Every season", "/seasons"]]} />
    </>
  );
}

// 1,000 point club: ranked rows with a bar scaled to the leader. Under it, when a
// source keeps one, the list of every scorer: pick a season or search a name.
import { useState } from "react";
import { site } from "../data/site";
import { thousand, scorers, scorersNote } from "../data/records";
import { PageHead, Section, Stats, Empty, Search, Pick, Source, PlayerName, More } from "../shared/ui";
import { AlumFace } from "../shared/photos";
import { alumFace, mostlyFaces } from "../lib/photos";
import { plural } from "../lib/derive";

function Club() {
  const known = (p) => Number.isFinite(p.points);
  // Only two totals are printed anywhere, so this is a list by class year, newest first, and never a ranking.
  const list = [...thousand].sort((a, b) => (b.classOf || 0) - (a.classOf || 0)), newest = list[0];
  const printed = thousand.filter(known).length;
  const faces = mostlyFaces(thousand, (p) => alumFace(p.name, p.classOf));
  return (
    <>
      <Stats items={[{ n: thousand.length, label: thousand.length === 1 ? "Member" : "Members" }, newest && { n: `’${String(newest.classOf).slice(-2)}`, label: `Newest member, ${newest.name}` }, { n: printed, label: "Totals in print" }]} />
      <p className="src">The coaches association lists who reached 1,000 but prints a total for only {printed} of them, so the club is shown by class year, newest first, and not as a ranking.</p>
      <div className="rows" style={{ marginTop: 28 }}>
        {list.map((p) => (
          <div className="row" key={p.name + p.classOf}>
            {faces && <AlumFace name={p.name} classOf={p.classOf} size="sm" />}
            <div className="row-main">
              <div className="row-title"><PlayerName name={p.name} classOf={p.classOf} /></div>
              <div className="row-meta">{[p.classOf && `Class of ${p.classOf}`, p.note].filter(Boolean).join(". ")}</div>
            </div>
            <div className="club-pts">{known(p) ? p.points.toLocaleString() : "1,000+"}</div>
          </div>
        ))}
      </div>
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
      <PageHead id="thousand" kicker="History" title="1,000 Point Club" sub={`Every ${site.mascotOne || "player"} who scored 1,000 points in a ${site.schoolShort} uniform.`} />
      <Section>{thousand.length === 0 ? <Empty title="The club posts here">Members are added as each total is confirmed against a source.</Empty> : <Club />}</Section>
      {scorers.length > 0 && <EveryScorer />}
      <More items={[["Record book", "/records"], ["All time greats", "/alumni"], ["Honors", "/honors"], ["Every season", "/seasons"]]} />
    </>
  );
}

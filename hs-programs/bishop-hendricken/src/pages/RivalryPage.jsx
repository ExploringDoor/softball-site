// Head to head: the rivals on top, then the record against everyone. A series whose
// record nobody has added up shows its story and its games on top, without a record.
import { useState } from "react";
import { site } from "../data/site";
import { series } from "../data/rivalry";
import { PageHead, Section, TeamMark, Search, Pick, Result, More } from "../shared/ui";
import { fmtDay, upcomingGames, fmt, fmtTime, versus, where, plural } from "../lib/derive";

const known = (s) => Number.isFinite(s.w) && Number.isFinite(s.l);
const played = (s) => s.w + s.l + (s.t || 0);
const share = (s) => (played(s) ? (s.w + (s.t || 0) / 2) / played(s) : 0);

export default function RivalryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("games");
  const [openAll, setOpenAll] = useState({});
  const all = series.filter(known), rivals = series.filter((s) => s.rival || (!known(s) && (s.note || (s.meetings || []).length)));
  const ties = all.some((s) => s.t), firsts = all.some((s) => s.first), parts = all.some((s) => s.what);
  const list = all.filter((s) => !q || s.opp.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === "games" ? played(b) - played(a) : sort === "pct" ? share(b) - share(a) : a.opp.localeCompare(b.opp)));
  return (
    <>
      <PageHead id="rivalry" kicker="History" title="Head to Head" sub={`The ${site.mascot} against everyone they have met in the postseason since 1965.`} />
      {rivals.map((r) => {
        const next = upcomingGames().find((g) => g.opp === r.opp);
        return (
          <Section className="field" title={r.name || (r.rival && rivals.length === 1 ? "The rivalry" : r.opp)} key={r.opp}>
            {known(r) && (
              <div className="versus">
                <div className="versus-side"><TeamMark name={site.schoolShort} size="lg" /><b>{r.w}</b><span>{site.schoolShort}</span></div>
                <div className="versus-mid">{r.what || (r.first ? `Since ${r.first}` : "All time")}<br />{plural(played(r), "game")}</div>
                <div className="versus-side"><TeamMark name={r.opp} size="lg" /><b>{r.l}</b><span>{r.opp}</span></div>
              </div>
            )}
            {r.note && <p className="lede" style={{ marginTop: 18, maxWidth: 720 }}>{r.note}</p>}
            {next && <p className="note">Next meeting: {fmt(next.iso, { weekday: "long", month: "long", day: "numeric" })}, {next.tbd ? "time TBA" : fmtTime(next.iso)}, {versus(next)} {next.opp}.</p>}
            {(r.meetings || []).length > 0 && (
              <div className="rows two" style={{ marginTop: 22 }}>
                {r.meetings.slice(0, openAll[r.opp] ? 99 : 6).map((m, i) => <div className="row" key={i}><div className="row-main"><div className="row-title">{m.date ? fmtDay(m.date) : m.year}</div>{(m.round || m.site) && <div className="row-meta">{m.round || where(m)}</div>}</div><div className="row-end"><Result g={m} /></div></div>)}
              </div>
            )}
            {(r.meetings || []).length > 6 && !openAll[r.opp] && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setOpenAll({ ...openAll, [r.opp]: true })}>All {r.meetings.length} postseason meetings</button></div>}
          </Section>
        );
      })}
      {all.length > 0 && <Section title="Every postseason opponent">
        {all.length > 6 && <div className="tools">
          <Search value={q} onChange={setQ} label="Search an opponent" />
          <Pick label="Sort" value={sort} onChange={setSort} options={[["games", "Most games"], ["pct", "Best record"], ["name", "Name"]]} />
        </div>}
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Opponent</th><th className="num">W</th><th className="num">L</th>{ties && <th className="num">T</th>}<th className="num">Pct.</th>{firsts && <th className="num">Since</th>}</tr></thead>
            <tbody>
              {list.map((s) => <tr key={s.opp}><td className="strong">{s.opp}{parts && s.what && <small>{s.what}</small>}</td><td className="num">{s.w}</td><td className="num">{s.l}</td>{ties && <td className="num">{s.t || 0}</td>}<td className="num">{share(s).toFixed(3).replace(/^0/, "")}</td>{firsts && <td className="num">{s.first || (!s.what && <span className="none">n/a</span>)}</td>}</tr>)}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No opponent matches "{q}".</p>}
      </Section>}
      <More items={[["Schedule", "/schedule"], ["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Record book", "/records"]]} />
    </>
  );
}

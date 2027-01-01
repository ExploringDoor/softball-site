// Head to head: the rivals on top, then the record against each opponent on file. A series
// whose record nobody has added up shows its story and its games on top, without a record.
// A record with a source (rivalry.js) stands in big type. One counted here from the games on
// this site is a small line, and the table says which rows those are.
import { useState } from "react";
import { site } from "../data/site";
import { series, seriesSub, seriesNote } from "../data/rivalry";
import { PageHead, Section, TeamMark, Search, Pick, Result, Source, More } from "../shared/ui";
import { fmtDay, upcomingGames, fmt, fmtTime, versus, where, plural, printed, recText, stop } from "../lib/derive";

const known = (s) => Number.isFinite(s.w) && Number.isFinite(s.l);
const played = (s) => s.w + s.l + (s.t || 0);
const share = (s) => (played(s) ? (s.w + (s.t || 0) / 2) / played(s) : 0);
const FIRST = 8; // meetings shown before the button

export default function RivalryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("games");
  const all = series.filter(known), rivals = series.filter((s) => s.rival || (!known(s) && (s.note || (s.meetings || []).length)));
  const [open, setOpen] = useState({}); // a long list of meetings shows its newest games first
  // what under a name only while the rows differ: the same words under every row say nothing.
  const ties = all.some((s) => s.t), firsts = all.some((s) => s.first), parts = new Set(all.map((s) => s.what || "")).size > 1;
  const same = all.length > 0 && !parts ? all[0].what || "" : "", ours = all.filter((s) => !printed(s));
  const list = all.filter((s) => !q || s.opp.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === "games" ? played(b) - played(a) : sort === "pct" ? share(b) - share(a) : a.opp.localeCompare(b.opp)));
  return (
    <>
      <PageHead id="rivalry" kicker="History" title="Head to Head" sub={seriesSub || (all.length > 1 ? `The ${site.mascot} against the ${all.length} opponents with a record on file.` : `The ${site.mascot} against the teams they know best.`)} />
      {rivals.map((r, n) => {
        const next = upcomingGames().find((g) => g.opp === r.opp);
        return (
          <Section className={rivals.length > 2 ? ["field", "paper", "deep"][n === 0 ? 0 : 1 + (n % 2 === 0 ? 1 : 0)] : "field"} title={r.name || (r.rival && rivals.length === 1 ? "The rivalry" : r.opp)} key={r.opp}>
            {known(r) && !printed(r) && <p className="src" style={{ marginTop: 0 }}>{`${recText(r)} ${(r.what || (r.first ? `since ${r.first}` : "in the games on record")).replace(/^[A-Z]/, (c) => c.toLowerCase())}, counted here from the games on record. No source prints this series record.`}</p>}
            {printed(r) && (
              <div className="versus">
                <div className="versus-side"><TeamMark name={site.schoolShort} size="lg" /><b>{r.w}</b><span>{site.schoolShort}</span></div>
                <div className="versus-mid">{r.what || (r.first ? `Since ${r.first}` : "All time")}<br />{plural(played(r), "game")}</div>
                <div className="versus-side"><TeamMark name={r.opp} size="lg" /><b>{r.l}</b><span>{r.opp}</span></div>
              </div>
            )}
            {printed(r) && <Source>{`Series record per ${r.source}${r.through ? `, through ${r.through}` : ""}.`}</Source>}
            {r.note && <p className="lede" style={{ marginTop: 18, maxWidth: 720 }}>{r.note}</p>}
            {next && <p className="note">Next meeting: {fmt(next.iso, { weekday: "long", month: "long", day: "numeric" })}, {next.tbd ? "time TBA" : fmtTime(next.iso)}, {versus(next)} {next.opp}.</p>}
            {(r.meetings || []).length > 0 && (
              <div className="rows two" style={{ marginTop: 22 }}>
                {(open[r.opp] ? r.meetings : r.meetings.slice(0, r.meetings.length < FIRST + 3 ? r.meetings.length : FIRST)).map((m) => <div className="row" key={`${m.date} ${m.us}-${m.them}`}><div className="row-main"><div className="row-title">{fmtDay(m.date)}</div>{m.site && <div className="row-meta">{where(m)}</div>}</div><div className="row-end"><Result g={m} /></div></div>)}
              </div>
            )}
            {(r.meetings || []).length >= FIRST + 3 && !open[r.opp] && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setOpen({ ...open, [r.opp]: true })}>Show all {plural(r.meetings.length, "game")}</button></div>}
          </Section>
        );
      })}
      {all.length > 0 && <Section title={all.length > 12 ? "Opponent by opponent" : "The series"}>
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
        <Source>{[same && stop(same), seriesNote && stop(seriesNote), ours.length > 0 && !seriesNote && (ours.length === all.length ? "These records are counted here from the games on record. No source prints them." : `Counted here from the games on record, not printed by a source: ${ours.map((s) => s.opp).join(", ")}.`)].filter(Boolean).join(" ")}</Source>
      </Section>}
      {/* MILTON: no series has a printed record, so the table above is not there and the note stands alone. */}
      {all.length === 0 && seriesNote && <Section><Source>{stop(seriesNote)}</Source></Section>}
      <More items={[["Schedule", "/schedule"], ["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Record book", "/records"]]} />
    </>
  );
}

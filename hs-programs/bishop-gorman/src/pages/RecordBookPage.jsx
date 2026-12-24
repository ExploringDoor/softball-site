// Record book with a search box over every row.
import { useState } from "react";
import { site } from "../data/site";
import { records, recordsNote } from "../data/records";
import { PageHead, Section, Empty } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function RecordBookPage() {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const groups = records.map((g) => ({ ...g, rows: g.rows.filter((r) => !needle || `${g.group} ${r.label} ${r.holder} ${r.when} ${r.note || ""} ${r.value}`.toLowerCase().includes(needle)) })).filter((g) => g.rows.length);
  const total = records.reduce((a, g) => a + g.rows.length, 0);
  return (
    <>
      <PageHead id="records" kicker="History" title="Record Book" sub={`The marks every ${site.mascotOne || "player"} is chasing, as the state keeps them.`} />
      <Section>
        {total === 0 ? <Empty title="Records post here">Program records are added as each one is confirmed against a source.</Empty> : (
          <>
            <div className="tools">
              <input className="input search wide" type="search" placeholder="Search a player, a year or a stat" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the record book" />
              <span className="label tools-count">{groups.reduce((a, g) => a + g.rows.length, 0)} of {total} records</span>
            </div>
            {groups.map((g) => (
              <div className="month" key={g.group}>
                <h2 className="h2">{g.group}</h2>
                <div className="rows">
                  {g.rows.map((r) => (
                    <div className="row rec" key={g.group + r.label + r.holder + r.when + r.value}>
                      <div className="rec-val">{r.value}</div>
                      <div className="row-main"><div className="row-title">{r.label}</div><div className="row-meta">{r.holder}{r.when ? `, ${r.when}` : ""}{r.note ? ` (${r.note})` : ""}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {groups.length === 0 && <p className="note">Nothing in the record book matches "{q}".</p>}
          </>
        )}
        {recordsNote && <p className="small muted" style={{ marginTop: 14, maxWidth: 760 }}>{recordsNote}</p>}
        <div className="btn-row">
          {pageOn("thousand") && <a className="btn btn-line" href="/thousand">1,000 point club</a>}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
        </div>
      </Section>
    </>
  );
}

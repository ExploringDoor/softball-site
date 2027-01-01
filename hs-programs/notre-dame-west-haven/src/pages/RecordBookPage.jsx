// Record book: groups of records with a search box over every row. A long group shows
// its first rows and a button for the rest, a picker opens one group on its own.
import { useState } from "react";
import { site } from "../data/site";
import { records, recordsNote } from "../data/records";
import { PageHead, Section, Empty, Search, Pick, PlayerName, More, Source, letters, whole as keep } from "../shared/ui";
import { plural } from "../lib/derive";

const groups = records.filter((g) => g.rows && g.rows.length);
const count = (list) => list.reduce((a, g) => a + g.rows.length, 0);
const FIRST = groups.length > 12 ? 1 : groups.length > 8 ? 3 : 10; // many lists: only the leader of each
const lastYear = (when) => (String(when || "").match(/\d{4}/g) || []).slice(-1)[0];

// With a label the row is one record ("Points in a game"). Without one it is a place
// in a list ("Career points"), and the name is the title. A record whose number was
// never printed has no value column. Without a year nobody knows whether the holder is
// this season's player of that name, so then the name is no link.
function Row({ r }) {
  const year = lastYear(r.when), holder = r.holder && (year ? <PlayerName name={r.holder} year={year} /> : r.holder);
  const size = letters(r.value ?? "");
  return (
    <div className={`row${size > 9 ? " long" : ""}`}>
      {size > 0 && <div className="rec-val" style={{ "--len": size }}>{r.value}</div>}
      <div className="row-main">
        <div className="row-title">{r.label || holder}</div>
        <div className="row-meta">{r.label ? (typeof holder === "string" ? keep(holder) : holder) : null}{r.label && r.holder && r.when ? ", " : ""}{keep(r.when)}{r.note && <> <span className="unit">({keep(r.note)})</span></>}</div>
      </div>
    </div>
  );
}

function Group({ g, whole, alone }) {
  const [all, setAll] = useState(false);
  const rows = whole || all || g.rows.length <= FIRST + 2 ? g.rows : g.rows.slice(0, FIRST);
  return (
    <div className="month">
      <h2 className="h2">{g.group}</h2>
      <div className={`rows${alone ? " two" : ""}`}>{rows.map((r, i) => <Row r={r} key={i} />)}</div>
      {rows.length < g.rows.length && <div className="btn-row"><button type="button" className="btn btn-line btn-sm" onClick={() => setAll(true)}>All {g.rows.length}</button></div>}
    </div>
  );
}

export default function RecordBookPage() {
  const [q, setQ] = useState("");
  const [part, setPart] = useState("all");
  const needle = q.trim().toLowerCase();
  const hit = (g, r) => !needle || `${g.group} ${r.label || ""} ${r.holder || ""} ${r.when || ""} ${r.note || ""} ${r.value ?? ""}`.toLowerCase().includes(needle);
  const shown = groups.filter((g) => part === "all" || g.group === part).map((g) => ({ ...g, rows: g.rows.filter((r) => hit(g, r)) })).filter((g) => g.rows.length);
  const total = count(groups), found = count(shown);
  return (
    <>
      <PageHead id="records" kicker="History" title="Record Book" sub={`The marks every ${site.mascotOne || "player"} is chasing.`} />
      <Section>
        {total === 0 ? <Empty title="Records post here">Program records are added as each one is confirmed against a source.</Empty> : (
          <>
            <div className="tools">
              <Search wide value={q} onChange={setQ} label="Search the record book" hint="Search a player, a year or a stat" />
              {groups.length > 4 && <Pick label="List" value={part} onChange={setPart} options={[["all", "Every list"], ...groups.map((g) => [g.group, g.group])]} />}
              <span className="label tools-count">{found < total ? `${found.toLocaleString()} of ` : ""}{plural(total, "record")}</span>
            </div>
            <div className={shown.length > 1 ? "flow" : undefined}>{shown.map((g) => <Group g={g} whole={!!needle || part !== "all"} alone={shown.length === 1} key={g.group} />)}</div>
            {shown.length === 0 && <p className="note">Nothing in the record book matches "{q}".</p>}
            <Source>{recordsNote}</Source>
          </>
        )}
      </Section>
      <More items={[["1,000 point club", "/thousand"], ["Honors", "/honors"], ["Season by season", "/seasons"], ["All time greats", "/alumni"]]} />
    </>
  );
}

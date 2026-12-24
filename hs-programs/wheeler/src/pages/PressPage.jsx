// In the press: links to published stories, grouped by season. Links only.
import { useState } from "react";
import { site } from "../data/site";
import { press } from "../data/press";
import { PageHead, Section, Empty, Filter } from "../shared/ui";
import { fmtDay, plural } from "../lib/derive";

export default function PressPage() {
  const seasons = [...new Set(press.map((p) => p.season || "Other"))].sort().reverse();
  const [season, setSeason] = useState("all");
  const [q, setQ] = useState("");
  const list = press.filter((p) => (season === "all" || (p.season || "Other") === season) && (!q || `${p.title} ${p.outlet}`.toLowerCase().includes(q.toLowerCase())));
  const shown = season === "all" ? seasons : [season];
  return (
    <>
      <PageHead id="press" kicker="Media" title="In the Press" sub={`Stories written about ${site.name} basketball. Each row opens the story on the outlet's own site.`} />
      <Section>
        {press.length === 0 ? <Empty title="Stories post here">Links to published stories about the program will be collected here.</Empty> : (
          <>
            <div className="tools">
              {seasons.length > 1 && <Filter options={[["all", "All"], ...seasons.map((s) => [s, s])]} value={season} onChange={setSeason} label="Season" />}
              <input className="input search" type="search" placeholder="Search headlines" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search headlines" />
            </div>
            {shown.map((s) => {
              const rows = list.filter((p) => (p.season || "Other") === s);
              return rows.length === 0 ? null : (
                <div className="month" key={s}>
                  <div className="sec-head"><h2 className="h2">{s}</h2><span className="label">{plural(rows.length, "story", "stories")}</span></div>
                  <div className="rows">
                    {rows.map((p) => (
                      <a className="row" href={p.url} target="_blank" rel="noopener noreferrer" key={p.url}>
                        <div className="row-main"><div className="row-title">{p.title}</div><div className="row-meta">{p.outlet}, {p.undated ? fmtDay(p.date, { month: "long", year: "numeric" }) : fmtDay(p.date)}</div></div>
                        <div className="row-end small-end">Read</div>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
            {list.length === 0 && <p className="note">No stories match that search.</p>}
            <p className="small muted" style={{ marginTop: 14 }}>These links open other sites. The stories and photos there belong to the outlets that published them.</p>
          </>
        )}
      </Section>
    </>
  );
}

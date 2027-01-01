// In the press: links to published stories, grouped by season. Links only.
import { useState } from "react";
import { sportWords } from "../lib/format";
import { site } from "../data/site";
import { press } from "../data/press";
import { PageHead, Section, Empty, Filter, Pick, Search, Source, More } from "../shared/ui";
import { seasonOfDate } from "../lib/players";
import { fmtDay, plural } from "../lib/derive";

// The season as typed, else the one its date falls in. Stories without either come last.
const REST = "Other stories";
const seasonOf = (p) => p.season || (/^\d{4}-\d{2}/.test(p.date || "") ? seasonOfDate(p.date) : REST);

export default function PressPage() {
  const seasons = [...new Set(press.map(seasonOf))].sort((a, b) => (a === REST) - (b === REST) || b.localeCompare(a));
  const [season, setSeason] = useState("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const list = press.filter((p) => (season === "all" || seasonOf(p) === season) && (!needle || `${p.title} ${p.outlet}`.toLowerCase().includes(needle)));
  const options = [["all", "All"], ...seasons.map((s) => [s, s])];
  return (
    <>
      <PageHead id="press" kicker="Media" title="In the Press" sub={`Stories written about ${site.name} ${sportWords}. Each row opens the story on the outlet's own site.`} />
      <Section>
        {press.length === 0 ? <Empty title="Stories post here">Links to published stories about the program will be collected here.</Empty> : (
          <>
            <div className="tools">
              <Search wide value={q} onChange={setQ} label="Search headlines" />
              {seasons.length > 1 && (seasons.length < 5 ? <Filter options={options} value={season} onChange={setSeason} label="Season" /> : <Pick label="Season" options={options} value={season} onChange={setSeason} />)}
            </div>
            {seasons.map((s) => {
              const rows = list.filter((p) => seasonOf(p) === s);
              return rows.length > 0 && (
                <div className="month" key={s}>
                  <div className="sec-head"><h2 className="h2">{s}</h2><span className="label">{plural(rows.length, "story", "stories")}</span></div>
                  <div className="rows">
                    {rows.map((p) => (
                      <a className="row" href={p.url} target="_blank" rel="noopener noreferrer" key={p.url}>
                        <div className="row-main"><div className="row-title">{p.title}</div><div className="row-meta">{[p.outlet, fmtDay(p.date)].filter(Boolean).join(", ")}</div></div>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
            {list.length === 0 && <p className="note">No stories match that search.</p>}
            <Source>These links open other sites. The stories and photos there belong to the outlets that published them.</Source>
          </>
        )}
      </Section>
      <More items={[["News", "/news"], ["Photos", "/photos"], ["Schedule", "/schedule"], ["Follow", "/follow"]]} />
    </>
  );
}

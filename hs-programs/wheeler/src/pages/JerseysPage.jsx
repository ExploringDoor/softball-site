// Who wore it: pick a number, see everyone who wore it.
import { useState } from "react";
import { site } from "../data/site";
import { jerseys, retired, jerseysNote, jerseyPhotos } from "../data/jerseys";
import { PageHead, Section } from "../shared/ui";
import { pageOn, plural } from "../lib/derive";

export default function JerseysPage() {
  const nums = Object.keys(jerseys).sort((a, b) => Number(a) - Number(b));
  const [num, setNum] = useState(nums[0]);
  const list = jerseys[num] || [];
  const isRetired = retired.find((r) => r.num === num);
  return (
    <>
      <PageHead id="jerseys" kicker="History" title="Who Wore It" sub={`${site.schoolShort} numbers and the players who wore them, from the rosters on file.`} />
      <Section>
        <div className="jersey-pick" role="group" aria-label="Pick a number">
          {nums.map((n) => <button type="button" key={n} className={n === num ? "on" : ""} aria-pressed={n === num} onClick={() => setNum(n)}>{n}</button>)}
        </div>
        <div className="jersey-show">
          <div className="jersey-big" aria-hidden="true">{num}</div>
          <div style={{ minWidth: 0 }}>
            <div className="kicker">{isRetired ? `Retired in ${isRetired.year}` : plural(list.length, "player")}</div>
            <h2 className="h2" style={{ margin: "8px 0 14px" }}>Number {num}</h2>
            <div className="rows">
              {list.map((p) => <div className="row" key={p.name + p.years}><div className="row-main"><div className="row-title">{p.name}</div>{p.note && <div className="row-meta">{p.note}</div>}</div><div className="row-end small-end">{p.years}</div></div>)}
            </div>
          </div>
        </div>
        {(jerseyPhotos || []).filter((ph) => ph.nums.includes(num)).length > 0 && (
          <div className="road-more jersey-photos">
            {jerseyPhotos.filter((ph) => ph.nums.includes(num)).map((ph) => (
              <figure key={ph.src}>
                <img src={ph.src} alt={ph.alt} loading="lazy" width={ph.w} height={ph.h} />
                <figcaption>{ph.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {retired.length > 0 && <p className="note">Retired numbers: {retired.map((r) => `${r.num} (${r.name}, ${r.year})`).join(", ")}.</p>}
        {jerseysNote && <p className="small muted" style={{ marginTop: 10 }}>{jerseysNote}</p>}
        <div className="btn-row">{pageOn("roster") && <a className="btn btn-line" href="/roster">This season's roster</a>}{pageOn("alumni") && <a className="btn btn-line" href="/alumni">All time greats</a>}</div>
      </Section>
    </>
  );
}

// Who wore it: pick a number, see everyone who wore it. A retired number hangs as a banner.
import { useState } from "react";
import { site } from "../data/site";
import { jerseys, retired, jerseysIntro } from "../data/jerseys";
import { PageHead, Section, PlayerName, More } from "../shared/ui";
import { plural } from "../lib/derive";

const lastYear = (years) => (/today|now|present/i.test(years || "") ? "" : (String(years || "").match(/\d{4}/g) || []).slice(-1)[0]);

export default function JerseysPage() {
  const nums = Object.keys(jerseys).sort((a, b) => Number(a) - Number(b));
  const [num, setNum] = useState(retired.length && jerseys[retired[0].num] ? retired[0].num : nums[0]); // a retired number leads
  const list = jerseys[num] || [];
  const honored = retired.find((r) => r.num === num);
  return (
    <>
      <PageHead id="jerseys" kicker="History" title="Who Wore It" sub={jerseysIntro || `Every number in ${site.schoolShort} basketball and the players who wore it.`} />
      <Section>
        <div className="jersey-pick" role="group" aria-label="Pick a number">
          {nums.map((n) => <button type="button" key={n} className={n === num ? "on" : ""} aria-pressed={n === num} onClick={() => setNum(n)}>{n}</button>)}
        </div>
        <div className="jersey-show">
          <div className={`jersey-big${honored ? " retired" : ""}`}><b>{num}</b>{honored && <span>{honored.when || `Retired${honored.year ? ` in ${honored.year}` : ""}`}</span>}</div>
          <div>
            <h2 className="h2 list-head">{honored && honored.title ? honored.title : honored && honored.name ? `For ${honored.name}` : `${plural(list.length, "player")} wore it`}</h2>
            <div className="rows">
              {list.map((p) => <div className="row" key={p.name + p.years}><div className="row-main"><div className="row-title"><PlayerName name={p.name} year={lastYear(p.years)} /></div>{p.note && <div className="row-meta">{p.note}</div>}</div><span className="row-end small">{p.years}</span></div>)}
            </div>
          </div>
        </div>
        {retired.length > 0 && <p className="note">Retired numbers: {retired.map((r) => `${r.num} (${[r.name, r.year].filter(Boolean).join(", ")})`).join(", ")}.</p>}
      </Section>
      <More items={[["This season's roster", "/roster"], ["Past rosters", "/rosters"], ["All time greats", "/alumni"], ["Record book", "/records"]]} />
    </>
  );
}

// THE SIGNATURE: the head coach's win total, one plain section. The big number is the last total a source
// PRINTS, with who printed it and the day it stands at. Under it, one sentence adds the finals on the schedule
// since that day (lib/program.js), so it moves by itself when a result is entered. Beside it, the all time
// list as the sources print it. No countdown and no bar.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { Section, Buttons, Source, whole } from "../shared/ui";
import { recText, lastName } from "../lib/derive";
import { coachCount, sinceSentence, listSentence } from "../lib/program";

export function AllTimeList() {
  const a = headCoach.allTime;
  return (
    <div className="alltime">
      <div className="rows">
        {a.rows.map((r) => (
          <div className={`row${r.us ? " us" : ""}`} key={r.name}>
            <div className="rec-val small">{r.rank}</div>
            <div className="row-main"><div className="row-title">{r.name}</div><div className="row-meta">{whole(`${r.school}. ${r.note}.`)}</div><div className="row-meta per">Per {r.per}</div></div>
            <div className="row-end">{Number.isFinite(r.wins) ? r.wins.toLocaleString() : <small>Active</small>}</div>
          </div>
        ))}
      </div>
      <Source>{[a.note, listSentence()].filter(Boolean).join(" ")}</Source>
    </div>
  );
}

export default function Signature({ className }) {
  const c = headCoach, n = coachCount(), seasonNo = Number(site.season.slice(0, 4)) - Number(c.since.slice(0, 4)) + 1;
  return (
    <Section className={`coach-wins ${className || ""}`}>
      <div className="cw">
        <div className="cw-num">
          <div className="kicker">Head coach {c.name}, season {seasonNo}</div>
          <div className="big">{n.printed.w.toLocaleString()}</div>
          <h2 className="h2">Career wins, every one at {site.schoolShort}</h2>
          <p className="cw-asof">{recText(n.printed)} through {n.printedDay}, as {n.printed.by} printed it {n.printed.where}.</p>
          <p className="cw-since">{sinceSentence()}</p>
          <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Every season", "/seasons"]]} />
        </div>
        <div className="cw-list">
          <h3 className="h3">Most wins by a boys basketball coach</h3>
          <AllTimeList />
        </div>
      </div>
    </Section>
  );
}

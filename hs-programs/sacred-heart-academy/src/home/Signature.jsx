// THE ONE SECTION ONLY THIS PROGRAM HAS: the head coach, a state champion here as a player in 1976
// and as the coach eight times since. Told plainly: a photo, the last win total a source PRINTED with
// who printed it and when, one sentence that adds the results since and says so, and one line about
// the Kentucky record with its source. Every number comes from coaches.js, seasons.js and schedule.js.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { Section, Buttons, Source } from "../shared/ui";
import { Figure } from "../shared/photos";
import { recText, titlesOf, lastName } from "../lib/derive";
import { coachCount } from "../lib/program";

export default function Signature({ className }) {
  const c = headCoach, n = coachCount();
  if (!c || !c.name || !n) return null;
  const asCoach = titlesOf("state").filter((t) => t.coach === c.name).map((t) => t.year);
  const asPlayer = titlesOf("state").filter((t) => t.coach !== c.name && t.year < Number(c.classOf)).map((t) => t.year);
  const seasonNo = Number(site.season.slice(0, 4)) - Number(c.since.slice(0, 4)) + 1;
  return (
    <Section className={`coach-story ${className || ""}`}>
      <div className={`cs${c.wide ? "" : " no-photo"}`}>
        {c.wide && <Figure p={c.wide} tall={520} />}
        <div className="cs-words">
          <div className="kicker">Head coach, season {seasonNo} at her own school</div>
          <h2 className="h2">{c.name}</h2>
          <p className="lede">A state champion at {site.schoolShort} as a freshman in {asPlayer.join(", ")}, and {asCoach.length} times as its head coach. Every one of her wins has come here.</p>
          <div className="cs-total">
            <div className="big">{recText(n.printed)}</div>
            <div className="label">Career record {n.printed.at}</div>
            <p className="src">As printed by {n.printed.by}, {n.printedLabel.split(", ").slice(-2).join(", ")}.</p>
          </div>
          <p className="cs-since">{n.sentence}</p>
          <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Championships", "/championships"]]} />
        </div>
      </div>
      <div className="cs-rows">
        <div><b>{asPlayer.join(", ")}</b><span>State champion as a player. The KHSAA linescore of the final reads Bender 2.</span></div>
        <div><b>{asCoach.length}</b><span>State titles as head coach: {asCoach.join(", ")}.</span></div>
        <div><b>{c.since.slice(0, 4)}</b><span>Head coach and athletic director since, after coming back as an assistant in 1988.</span></div>
      </div>
      <Source>{n.recordLine}</Source>
    </Section>
  );
}

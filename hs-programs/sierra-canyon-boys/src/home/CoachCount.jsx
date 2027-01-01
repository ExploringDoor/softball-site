// THE HEAD COACH AND HIS WIN COUNT. The big number is the last career total a source printed, with who printed it
// and when. One plain sentence then adds the finished seasons since and this season's wins on the schedule, and
// says which day the count stands at. Win 500 is named, with its date, opponent and score, only once the schedule
// holds the game. Nothing here is typed: see lib/program.js and data/coaches.js.
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { Section, Buttons } from "../shared/ui";
import { Face } from "../shared/photos";
import { fmt, fmtDay, plural, recText, scoreText, versus, lastName } from "../lib/derive";
import { coachCount, coachHereCount } from "../lib/program";

const long = { month: "long", day: "numeric", year: "numeric" };
const list2 = (a) => a.join(", ").replace(/, ([^,]*)$/, " and $1");
const SMALL = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const By = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// "Since then: 30 wins in 2025-26 and 12 so far in 2026-27. That makes 498 as of December 29, 2026."
export function CountSentence() {
  const k = coachCount();
  const parts = [...k.later.map((s) => `${plural(s.w, "win")} in ${s.season}`), k.cur.played > 0 && `${k.cur.w} so far in ${site.season}`].filter(Boolean);
  if (!parts.length) return null;
  const day = k.last ? fmt(k.last.iso, long) : "";
  const left = k.goal - k.now, hit = k.reached[k.reached.length - 1];
  return (
    <p className="count-how">
      Since then: {list2(parts)}. That makes <b>{k.now}</b>{day ? ` as of ${day}` : ""}{left <= 10 ? `, ${left === 1 ? "one win" : `${SMALL[left] || left} wins`} short of ${k.goal}` : ""}.
      {hit && <> <b>Win {hit.n}</b> came on {fmt(hit.game.iso, long)}: {scoreText(hit.game)} {versus(hit.game) === "at" ? "at" : "over"} {hit.game.opp}.</>}
    </p>
  );
}
// "At Sierra Canyon: 207-40 through 2024-25, as Cal-Hi Sports printed it ... With 30-1 in 2025-26 and 12-0 this season that is 249-41 as of ..."
export function HereSentence() {
  const h = coachHereCount(), p = h.printed;
  const parts = [...h.later.map((s) => `${recText(s)} in ${s.season}`), h.cur.played > 0 && `${recText(h.cur)} this season`].filter(Boolean);
  return (
    <p className="count-here">
      At {site.schoolShort}: {recText(p)} through {p.season}, as {p.by} printed it on {fmtDay(p.on, long)}.
      {parts.length > 0 && ` With ${list2(parts)} that is ${h.w}-${h.l}${h.last ? ` as of ${fmt(h.last.iso, long)}` : ""}.`}
    </p>
  );
}
export function PrintedWins() {
  const p = c.printedWins;
  return (
    <div className="count-printed">
      <div className="big">{p.w}</div>
      <p><b>career wins through {fmtDay(p.through, long)}</b>{By(p.by)} printed it on {fmtDay(p.on, long)}.</p>
    </div>
  );
}

export default function CoachCount({ className = "" }) {
  return (
    <Section className={`coach-count ${className}`} kicker={`Head coach since ${c.since}`} title={c.name}>
      <div className={`count-grid${c.photo ? "" : " no-photo"}`}>
        {c.photo && <Face name={c.name} photo={c.photo} pos={c.photoPos} size="xl" />}
        <div className="count-num">
          <PrintedWins />
          <CountSentence />
        </div>
        <div className="count-words">
          <p className="lede">{c.homeLine}</p>
          <HereSentence />
          <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Coaching staff", "/coaching"]]} />
        </div>
      </div>
    </Section>
  );
}

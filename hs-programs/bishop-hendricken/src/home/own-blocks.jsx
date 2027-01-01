// Home page blocks written for this program: the 21 state banners, the head coach, and the
// milestones with the date each one stood at.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { milestones, milestonesAsOf } from "../data/milestones";
import { Section, Banners, SmallLink, Buttons, Go } from "../shared/ui";
import { Face } from "../shared/photos";
import { titlesOf, titleCounts, fmtDay, plural } from "../lib/derive";

// Every state banner, oldest first, on a phone too: the count in the heading is the count on the wall.
export function Rafters({ className = "deep" }) {
  const state = titlesOf("state"), rest = titleCounts().filter((c) => c.key !== "state");
  const by = [...state.reduce((m, t) => m.set(t.coach, (m.get(t.coach) || 0) + 1), new Map()).entries()];
  return (
    <Section className={`rafters ${className}`} kicker={`${state[0].year} to ${state[state.length - 1].year}`} title={`${state.length} state championships`} aside={<SmallLink to="/championships">Every title game</SmallLink>}>
      <Banners list={state} />
      <p className="under">{by.map(([coach, n]) => `${n} under ${coach}`).join(", ")}. Also {rest.map((c) => plural(c.n, c.one, c.plural)).join(" and ")}.</p>
    </Section>
  );
}

// The head coach: his portrait at its own size, the numbers a source prints, one sentence.
// His league record is our own sum of the yearly standings, so it is not shown in big type.
export function Coach({ className = "" }) {
  const c = headCoach, won = titlesOf("state").filter((t) => t.coach === c.name).length;
  const nth = Number(site.season.slice(0, 4)) - Number(String(c.since).slice(0, 4)) + 1;
  return (
    <Section className={className}>
      <div className="coach-own">
        <Face name={c.name} photo={c.photo} pos={c.photoPos} size="lg" />
        <div>
          <div className="kicker">Head coach since {c.since}</div>
          <h2 className="h2">{c.name} <span className="phrase">’{String(c.classOf).slice(-2)}</span></h2>
          <p>{c.homeLine}</p>
          <dl className="coach-nums">
            <div><dt>{won}</dt><dd>State titles</dd></div>
            <div><dt>{nth}</dt><dd>Seasons as head coach</dd></div>
            <div><dt>500+</dt><dd>Career wins</dd></div>
          </dl>
          <p className="src">The 500th win came in 2025, per his own camp site. No page prints his full record. As of {fmtDay(site.hero.asOf)}.</p>
          <Buttons plain small items={[["Coach Gomes", "/coach"]]} />
        </div>
      </div>
    </Section>
  );
}

// Milestones: what was reached, each with its date. No running total of league wins: that number
// is our own sum of 66 yearly standings and no source prints it.
export function Milestones({ className = "" }) {
  return (
    <Section className={`milestones ${className}`} title="Milestones" kicker={`As of ${fmtDay(milestonesAsOf)}`}>
      <div className="rows">
        {milestones.map((m) => (
          <Go to={m.href} className="row" key={m.title}>
            <span className="mile-n">{m.big}</span>
            <span className="row-main"><span className="row-title">{m.title}</span><span className="label mile-when">{m.when}</span><span className="row-meta">{m.text}</span></span>
          </Go>
        ))}
      </div>
    </Section>
  );
}

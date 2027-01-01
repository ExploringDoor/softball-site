// Blocks that only this program has: every state championship banner and the holiday invitational (home page),
// and the three retired jerseys (History page). Facts from titles.js, records.js and alumni.js.
import { retiredJerseys } from "../data/records";
import { invitational } from "../data/invitational";
import { Section, Banners, SmallLink } from "../shared/ui";
import { titlesOf, titleCounts, plural, scoreText } from "../lib/derive";

// All of the state banners, large, and the conference count under them.
export function StateBanners({ className }) {
  const state = titlesOf("state"), rest = titleCounts().filter((c) => c.key !== "state");
  if (!state.length) return null;
  return (
    <Section title={plural(state.length, "state championship")} className={className} aside={<SmallLink to="/championships">Championships</SmallLink>}>
      <Banners list={state} />
      {rest.length > 0 && <p className="under">And {rest.map((c) => plural(c.n, c.one, c.plural)).join(", ")}.</p>}
    </Section>
  );
}

// The jerseys on the Wall of Fame.
export function RetiredJerseys({ className }) {
  return (
    <Section kicker="On the Wall of Fame" title="Three retired jerseys" className={className} aside={<SmallLink to="/alumni">All time greats</SmallLink>}>
      <div className="retired">
        {retiredJerseys.map((j) => (
          <div className="retired-one" key={j.num}>
            <div className="big">{j.num}</div>
            <div>
              <h3 className="h3">{j.name}</h3>
              <div className="label">Class of {j.classOf}{j.retired ? `, retired ${j.retired}` : ""}</div>
              <p>{j.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// The holiday invitational in one block: the latest final and the count, with the way to the whole list.
export function InvitationalBlock({ className }) {
  const f = invitational.finals, wins = f.filter((g) => g.us > g.them), last = f[0];
  return (
    <Section kicker="Greensboro's holiday tournament" title={`${plural(wins.length, "win")} in ${f.length} finals`} className={className} aside={<SmallLink to="/invitational">Every final</SmallLink>}>
      <div className="inv-home">
        <p className="lede">{invitational.intro}</p>
        <div className="rows">
          {f.slice(0, 4).map((g) => (
            <div className="row" key={g.year}>
              <div className="rec-val small">{g.year}</div>
              <div className="row-main"><div className="row-title">{g.us > g.them ? "Beat" : "Lost to"} {g.opp}</div><div className="row-meta">{g.name}{g.mvp ? `. MVP ${g.mvp}` : ""}</div></div>
              <div className="row-end">{scoreText(g)}</div>
            </div>
          ))}
        </div>
      </div>
      <p className="src">{invitational.countNote}</p>
    </Section>
  );
}

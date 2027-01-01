// The state championship banners, with the national one among them, then the other kinds of
// title counted under them. Everything is read from titles.js.
import { site } from "../data/site";
import { Section, SmallLink, Banners } from "../shared/ui";
import { titlesOf, titleCounts, allTitles, plural } from "../lib/derive";

export default function StateBanners({ className, kicker }) {
  const state = titlesOf("state"), national = titlesOf("national");
  if (!state.length) return null;
  const list = [...state, ...national].sort((a, b) => a.year - b.year || (a.level === "state" ? -1 : 1));
  const rest = titleCounts().filter((c) => c.key !== "state" && c.key !== "national");
  const own = state.filter((t) => t.year > 1972).length;
  return (
    <Section kicker={kicker} title={plural(state.length, "state championship")} className={`state-banners ${className || ""}`} aside={<SmallLink to="/championships">All {allTitles.length} titles</SmallLink>}>
      <Banners list={list} large />
      <p className="under">
        {national.length > 0 && <>{national.map((t) => t.year).join(", ")} national champions, by USA Today. </>}
        And {rest.map((c) => plural(c.n, c.one, c.plural)).join(" and ")}.
      </p>
      <p className="src">The OHSAA counts {own} of them for {site.school.replace(" High School", "")}, the most of any Ohio boys program, and lists {state.filter((t) => t.year <= 1972).map((t) => t.year).join(" and ")} under St. Mary High School, one of the two schools that merged in 1972.</p>
    </Section>
  );
}

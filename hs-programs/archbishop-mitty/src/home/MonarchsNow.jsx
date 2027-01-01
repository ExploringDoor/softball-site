// Four of the alumnae playing in college, each with a dated line (alumni.js). The full list is on the Next Level page.
import { college, alumniAsOf } from "../data/alumni";
import { Section, SmallLink, Go, Source } from "../shared/ui";
import { fmtDay, plural } from "../lib/derive";

const SHOW = ["Maya Hernandez", "Elana Weisman", "McKenna Woliczko", "Layla Woods"];

export default function MonarchsNow({ className }) {
  const list = SHOW.map((n) => college.find((p) => p.name === n)).filter(Boolean);
  if (!list.length) return null;
  return (
    <Section className={className} title="Monarchs in college" aside={<SmallLink to="/nextlevel">All {plural(college.length, "player")}</SmallLink>}>
      <div className="rows">
        {list.map((p) => (
          <Go to="/nextlevel" className="row" key={p.name}>
            <div className="row-main">
              <div className="row-title">{p.name}</div>
              <div className="row-meta">{p.school}, class of {p.classOf}</div>
              <div className="now-line">{p.line}, {fmtDay(p.lineDate, { month: "long", day: "numeric" })}</div>
            </div>
          </Go>
        ))}
      </div>
      <Source>{`From the box scores on the colleges' own sites, read ${fmtDay(alumniAsOf)}.`}</Source>
    </Section>
  );
}

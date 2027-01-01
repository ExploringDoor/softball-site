// THE ONE BLOCK ONLY THIS PROGRAM HAS: five state championships in four different classes,
// C, D, C, B and Division 1. A plain ledger, one line per title, from src/data/titles.js.
import { titlesOf, pageOn } from "../lib/derive";
import { Section, Buttons } from "../shared/ui";
import { deepRuns } from "../data/titles";

export default function Signature({ className = "field" }) {
  const list = titlesOf("state");
  if (!list.length) return null;
  const classes = new Set(list.map((t) => t.short)).size;
  const lost = deepRuns.filter((r) => /(^|\s)final$/i.test(r.what)).map((r) => r.year); // "Class B final", never a semifinal or a quarterfinal
  return (
    <Section className={`${className} five`} kicker="State championships" title={`${["", "One", "Two", "Three", "Four", "Five", "Six", "Seven"][list.length] || list.length} titles, ${["", "one", "two", "three", "four", "five"][classes] || classes} different classes`}>
      <ol className="five-list">
        {list.map((t) => (
          <li key={t.key}>
            <b className="five-year">{pageOn(`season-${t.season}`) ? <a href={`/season-${t.season}`}>{t.year}</a> : t.year}</b>
            <span className="five-class">{t.short}</span>
            <span className="five-game">{t.score} over {t.opponent}</span>
            <span className="five-coach">{t.coach}{t.record ? `, ${t.record}` : ""}</span>
          </li>
        ))}
      </ol>
      <p className="five-more">The last one, in 2024, was the first in the state's largest class. {lost.length > 0 && `The Eaglets also played the final in ${lost.join(" and ")}: ${list.length + lost.length} MHSAA finals in all.`}</p>
      <Buttons items={[["Championships and box scores", "/championships"], ["Every playoff game", "/playoffs"]]} />
    </Section>
  );
}

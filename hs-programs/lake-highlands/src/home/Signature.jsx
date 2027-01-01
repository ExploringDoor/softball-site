// THE ONE BLOCK ONLY THIS PROGRAM HAS: two state championships, 1968 and 2023, and the man who
// ties them together. Told plainly, in the normal page style: two columns of facts and one
// paragraph. The facts are in src/data/signature.js.
import { twoTitles as t } from "../data/signature";
import { Section, Buttons } from "../shared/ui";
import { pageOn } from "../lib/derive";

export default function Signature({ className = "paper", buttons = true }) {
  if (!t || !t.teams.length) return null;
  return (
    <Section title={t.title} className={`two-titles ${className}`}>
      <div className="two-cols">
        {t.teams.map((x) => (
          <div className="two-col" key={x.year}>
            <div className="big">{x.year}</div>
            <h3 className="h3">{x.cls} state champions</h3>
            <p className="two-score"><b>{x.score}</b> over {x.opp}, {x.where}</p>
            <p className="two-meta">{x.record} under {x.coach}. {x.text}</p>
            {buttons && pageOn(`season-${x.season}`) && <p className="two-more"><a href={`/season-${x.season}`}>The {x.season} season, game by game</a></p>}
          </div>
        ))}
      </div>
      <p className="two-link">{t.link}</p>
      {buttons && <Buttons items={[["Championships", "/championships"], ["Program history", "/history"]]} />}
    </Section>
  );
}

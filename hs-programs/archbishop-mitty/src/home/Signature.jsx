// THE SIGNATURE: 34 section titles, and the coach who has won 27 of them settled the first one as a player.
// One plain section. The years come from titles.js, the story from coaches.js (asPlayer). Nothing is typed here twice.
import { headCoach as c } from "../data/coaches";
import { Section, Buttons, whole } from "../shared/ui";
import { plural } from "../lib/derive";
import { sectionTitles } from "../lib/program";

export default function Signature({ className }) {
  const all = sectionTitles(), coached = all.filter((t) => t.coached).length;
  if (!all.length) return null;
  return (
    <Section className={className} title={`${all.length} section titles. She settled the first one.`}>
      <div className="first-banner">
        <div>
          {c.asPlayer.text.map((t) => <p key={t}>{whole(t)}</p>)}
          <p>{whole(`She came back as head coach in 1992-93 and has won ${plural(coached, "section title")} since.`)}</p>
          <Buttons plain small items={[["Every championship", "/championships"]]} />
        </div>
        <div>
          <ol className="section-years">
            {all.map((t) => <li key={t.key} className={t.played ? "played" : t.coached ? "coached" : ""}>{t.year}</li>)}
          </ol>
          <p className="src">In black: Sue Phillips as head coach. Underlined: 1985, as a player. The story is from the {c.asPlayer.source}.</p>
        </div>
      </div>
    </Section>
  );
}

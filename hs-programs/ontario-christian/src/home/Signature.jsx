// THE STORY: one plain section, used on the home page and on the history page. The long wait
// between the two section titles and what came right after. Words and numbers are in
// src/data/story.js, the look is in own.css (.story).
import { story } from "../data/story";
import { Section, Stats, Buttons, Prose, Go } from "../shared/ui";
import { Figure } from "../shared/photos";

export default function Signature({ className = "band" }) {
  if (!story || !story.title) return null;
  return (
    <Section kicker={story.kicker} title={story.title} className={`story ${className}`}>
      <div className="story-in">
        <Figure p={story.photo} tall={560} />
        <div>
          <Prose className="story-text" text={story.text} />
          <div className="story-row" role="list" aria-label="Banner years">
            {story.banners.map((b, i) => b.gap ? (
              <span className="story-gap" role="listitem" key={i}><span className="story-ticks" aria-hidden="true">{Array.from({ length: b.gap }, (_, n) => <i key={n} />)}</span><small>{b.words}</small></span>
            ) : (
              <Go to={b.href} className="story-year" role="listitem" key={i}><b>{b.year}</b><small>{b.what}</small></Go>
            ))}
          </div>
        </div>
      </div>
      <Stats items={story.numbers} className="compact" />
      <Buttons items={story.buttons.map((b) => [b.label, b.href])} />
    </Section>
  );
}

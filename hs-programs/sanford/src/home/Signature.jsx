// THE ONE STORY: eleven state championships, and the head coach won four of them, three as a
// player and one as head coach. A plain row of the eleven years: his four stand in gold.
// Titles come from titles.js, the words and his playing years from data/story.js.
import { story } from "../data/story";
import { headCoach } from "../data/coaches";
import { Section, Buttons, Go, whole } from "../shared/ui";
import { titlesOf, pageOn } from "../lib/derive";

export default function Signature({ className = "paper", buttons = true }) {
  const list = titlesOf("state");
  if (!story || !list.length) return null;
  const tag = (t) => (t.coach === story.who && headCoach.name === story.who ? story.coachWord : story.asPlayer.includes(t.year) ? story.playerWord : "");
  const mine = list.filter(tag).length;
  return (
    <Section kicker={story.kicker} title={story.title} className={`story ${className}`}>
      {story.text.map((p) => <p className="story-text" key={p}>{whole(p)}</p>)}
      <ol className="story-row" aria-label={`${list.length} state championships, ${mine} of them won by ${story.who}`}>
        {list.map((t) => (
          <li key={t.key} className={tag(t) ? "his" : undefined}>
            <Go to={pageOn(`season-${t.season}`) ? `/season-${t.season}` : "/championships"} className="story-year">
              <b>{t.year}</b>
              <span>{whole(`${t.score} ${t.opponent}`)}</span>
              {tag(t) && <em>{tag(t)}</em>}
            </Go>
          </li>
        ))}
      </ol>
      {buttons && <Buttons items={[["Every title", "/championships"], ...story.buttons]} />}
    </Section>
  );
}

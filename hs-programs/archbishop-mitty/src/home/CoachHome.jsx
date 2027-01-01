// THE HEAD COACH on the home page: the printed number of wins in big type with its day and its source, then one sentence
// that counts on from there (lib/program.js). Wins only.
import { headCoach as c } from "../data/coaches";
import { Section, Buttons, whole } from "../shared/ui";
import { Face } from "../shared/photos";
import { coachCount, coachSentence } from "../lib/program";

export const WinsSource = () => {
  const n = coachCount();
  return <p className="src">Printed by <a href={n.url} target="_blank" rel="noopener noreferrer">{n.by}</a> on {n.on}: {n.wins} career wins, {n.place}.</p>;
};

export default function CoachHome({ className }) {
  const n = coachCount();
  return (
    <Section className={className}>
      <div className="coach-home">
        <Face name={c.name} photo={c.photo} pos={c.photoPos} size="lg" />
        <div className="coach-home-words">
          <h2 className="h2">{c.name}</h2>
          <p className="label">{c.title}, class of {c.classOf}</p>
        </div>
        <div className="coach-home-num">
          <div className="big">{n.wins}</div>
          <p className="h3">Career wins through {n.day}</p>
          <p className="coach-home-count">{whole(coachSentence())}</p>
          <p>{whole(c.homeLine)}</p>
          <WinsSource />
          <Buttons plain small items={[["Coach Phillips", "/coach"]]} />
        </div>
      </div>
    </Section>
  );
}

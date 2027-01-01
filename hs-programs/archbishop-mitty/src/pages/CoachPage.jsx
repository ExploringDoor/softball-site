// The head coach. The number in big type is the one a source prints (coaches.js, printed), with its day. The sentence under it
// counts on from there (lib/program.js). Wins only, and no number of seasons: she was away for one of them.
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { PageHead, Section, Levels, More, Source, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { allTitles, fmtDay, lastName } from "../lib/derive";
import { coachCount, coachSentence } from "../lib/program";
import { WinsSource } from "../home/CoachHome";

export default function CoachPage() {
  const n = coachCount(), mine = allTitles.filter((t) => t.coach === c.name), last = lastName(c.name);
  return (
    <>
      <PageHead id="coach" kicker={c.title} title={c.name} sub={`${site.schoolShort} ${site.sport}. Mitty class of ${c.classOf}.`} />
      <Section>
        <div className="coach-top">
          <Face name={c.name} photo={c.photo} pos={c.photoPos} size="xl" />
          <div className="coach-words">
            <div>
              <div className="big">{n.wins}</div>
              <p className="h3">Career wins through {n.day}</p>
            </div>
            <div className="coach-count">
              <p>{whole(coachSentence())}</p>
              <WinsSource />
            </div>
            <Prose className="lead-in" text={c.bio} />
          </div>
        </div>
      </Section>
      <Section title={`Titles for Coach ${last}'s teams`} className="coach-titles">
        <Levels titles={mine} />
        <Source>League titles are listed by year on the Championships page.</Source>
      </Section>
      <Section className="field" title={c.asPlayer.title}>
        <div className="coach-player">{c.asPlayer.text.map((t) => <p key={t}>{whole(t)}</p>)}</div>
        <Source>{`From the ${c.asPlayer.source}.`}</Source>
      </Section>
      <Section>
        <div className="cols-even">
          <div>
            <h2 className="h2 list-head">Milestone wins</h2>
            <div className="rows">{[...c.milestones].reverse().map((m) => <div className="row" key={m.n}><div className="rec-val small">{m.n}</div><div className="row-main">{whole(m.text)}<div className="row-meta">{fmtDay(m.date)}</div></div></div>)}</div>
            <h2 className="h2 list-head coach-second">USA Basketball</h2>
            <div className="rows">{c.usa.map((u) => <div className="row" key={u.year + u.text}><div className="row-main">{whole(u.text)}<div className="row-meta">{u.year}</div></div></div>)}</div>
          </div>
          <div>
            <h2 className="h2 list-head">Honors</h2>
            <ul className="plain">{c.honors.map((h) => <li key={h}>{whole(h)}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section title={`Coach ${last} in dates`}>
        <ul className="era-points wide">{c.timeline.map((t) => <li key={t.date + t.text}><b>{t.date}</b><span>{whole(t.text)}</span></li>)}</ul>
      </Section>
      <Section title={`Pictures of Coach ${last}`}><Gallery photos={c.photos} first={6} /></Section>
      <More items={[["Coaching staff", "/coaching"], ["Every season", "/seasons"], ["Championships", "/championships"], ["Schedule", "/schedule"]]} />
    </>
  );
}

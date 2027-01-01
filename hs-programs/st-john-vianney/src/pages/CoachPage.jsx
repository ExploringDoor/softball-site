// The head coach: photo, career wins that move with every final, the next milestone,
// the titles, the story in dates, every stop, and each season here.
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { PageHead, Section, Stats, CountUp, Bar, Levels, More, Source, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { once } from "../lib/photos";
import { coachRecord, coachHere, nextMilestone, seasonRecord, seasonsInOrder, allTitles, levelOf, recText, fmtDay, plural, pageOn, lastName, sportWords } from "../lib/derive";

export default function CoachPage() {
  const rec = coachRecord(), here = coachHere(), cur = seasonRecord();
  const known = seasonsInOrder.filter((s) => s.coach === c.name && Number.isFinite(s.w));
  // Never call the known seasons the whole record.
  const partly = `In ${plural(here.known, "known season")}`;
  const won = allTitles.filter((t) => t.coach === c.name), titlesHere = won.length === 1 ? "Title here" : "Titles here";
  // Only the kinds of title whose total is not in dispute go in big type (titles.js, big: false).
  const bigWon = won.filter((t) => levelOf(t.level).big !== false), bigKinds = [...new Set(bigWon.map((t) => t.level))];
  const bigLabel = bigKinds.length === 1 ? (() => { const l = levelOf(bigKinds[0]), w = bigWon.length === 1 ? l.one : l.plural; return w.charAt(0).toUpperCase() + w.slice(1); })() : titlesHere;
  const list = (k) => c[k] || [];
  const photos = once([c.wide, ...list("photos")].filter((p) => p && p.src));
  const goal = rec ? nextMilestone(rec.w) : 0;
  const milestones = list("milestones"), honors = list("honors");
  return (
    <>
      <PageHead id="coach" kicker={c.title || "Head Coach"} title={c.name} sub={c.since ? `Head coach of ${site.name} ${sportWords} since ${c.since}.` : undefined} />
      <Section>
        <div className={`coach-top${c.photo ? "" : " no-photo"}`}>
          {c.photo && <figure><Face name={c.name} photo={c.photo} pos={c.photoPos} size="xl" />{c.photoNote && <figcaption>{c.photoNote}</figcaption>}</figure>}
          <div className="coach-words">
            <Stats className="compact pairs" items={[
              rec && { n: <CountUp end={rec.w} />, label: "Career wins" },
              c.hereShown ? { n: c.hereShown.text, label: c.hereShown.label } : here.w + here.l > 0 && { n: recText(here), label: here.whole ? `At ${site.schoolShort}` : partly },
              { n: here.seasons, label: `${here.seasons === 1 ? "Season" : "Seasons"} with the ${site.mascot}` },
              bigWon.length > 0 && { n: bigWon.length, label: bigLabel },
            ]} />
            <Prose className="lead-in" text={list("bio")} />
          </div>
        </div>
      </Section>
      {rec && (
        <Section title={`The road to ${goal.toLocaleString()}`}>
          <Bar p={rec.w / goal} />
          <p className="chase-note">{plural(goal - rec.w, "win")} from {goal.toLocaleString()}. {whole(Number.isFinite(rec.l) ? `Career record ${recText(rec)}` : `${rec.w.toLocaleString()} career wins`)}, counted through the latest final on the schedule.</p>
        </Section>
      )}
      {won.length > 0 && <Section title={titlesHere} className="coach-titles"><Levels titles={won} /></Section>}
      {photos.length > 0 && <Section title={`Coach ${lastName(c.name)} at work`}><Gallery photos={photos} first={6} /></Section>}
      {list("timeline").length > 0 && (
        <Section title={`Coach ${lastName(c.name)} in dates`}>
          <ul className="era-points wide">{c.timeline.map((t) => <li key={t.date + t.text}><b>{t.date}</b><span>{whole(t.text)}</span></li>)}</ul>
        </Section>
      )}
      {(milestones.length > 0 || honors.length > 0) && (
        <Section>
          <div className={milestones.length && honors.length ? "cols-even" : undefined}>
            {milestones.length > 0 && <div><h2 className="h2 list-head">Milestone wins</h2><div className="rows">{[...milestones].reverse().map((m) => <div className="row" key={m.n}><div className="rec-val small">{m.n}</div><div className="row-main">{whole(m.text)}<div className="row-meta">{fmtDay(m.date)}</div></div></div>)}</div></div>}
            {honors.length > 0 && <div><h2 className="h2 list-head">Honors</h2><ul className="plain">{honors.map((h) => <li key={h}>{h}</li>)}</ul></div>}
          </div>
        </Section>
      )}
      {list("stops").length > 0 && (
        <Section title="Every stop">
          <div className="rows">
            {[...c.stops].reverse().map((s) => (
              <div className="row" key={s.school + s.years}>
                <div className="row-main"><div className="row-title">{s.school}</div><div className="row-meta">{whole([s.years, s.note].filter(Boolean).join(". "))}</div></div>
                {s.here && c.hereShown
                  ? <div className="row-end">{c.hereShown.text}<small>{c.hereShown.label.replace(/^At .*? through/, "Through")}</small></div>
                  : s.here && here.w + here.l > 0
                  ? <div className="row-end">{recText(here)}{!here.whole && <small>{partly}</small>}</div>
                  : <div className={`row-end${Number.isFinite(s.w) ? "" : " small"}`}>{Number.isFinite(s.w) ? recText(s) : "Record not found"}</div>}
              </div>
            ))}
          </div>
          <Source>{c.hereNote}</Source>
        </Section>
      )}
      {known.length > 0 && (
        <Section title={`Season by season at ${site.schoolShort}`}>
          <div className="rows two">
            {cur.played > 0 && <div className="row"><div className="row-main"><div className="row-title">{site.season}</div><div className="row-meta">In progress</div></div><div className="row-end">{recText(cur)}</div></div>}
            {[...known].reverse().map((s) => (
              <div className="row" key={s.season}>
                <div className="row-main"><div className="row-title">{pageOn(`season-${s.season}`) ? <a href={`/season-${s.season}`}>{s.season}</a> : s.season}</div><div className="row-meta">{[s.finish, s.postseason].filter(Boolean).join(". ")}</div></div>
                <div className="row-end">{recText(s)}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      <More items={[["Coaching staff", "/coaching"], ["Every season", "/seasons"], ["Championships", "/championships"], ["Schedule", "/schedule"]]} />
    </>
  );
}

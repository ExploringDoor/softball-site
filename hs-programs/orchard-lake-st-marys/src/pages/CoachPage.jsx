// The head coach: photo, career wins that move with every final, the next milestone,
// the titles, the story in dates, every stop, and each season here.
// Big type only for a record a source prints (careerBase and the current row of coachHistory,
// each with its source). A record added up from the seasons listed is one small line. Every
// number that includes this season's finals says through which day.
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { levels } from "../data/titles";
import { PageHead, Section, Stats, CountUp, Bar, Levels, More, Source, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { once } from "../lib/photos";
import { coachRecord, coachHere, nextMilestone, seasonRecord, seasonsInOrder, allTitles, isBanner, levelOf, printed, asOfWords, recText, fmtDay, plural, pageOn, lastName, sportWords, dots } from "../lib/derive";

export default function CoachPage() {
  const rec = coachRecord(), here = coachHere(), cur = seasonRecord();
  const known = seasonsInOrder.filter((s) => s.coach === c.name && Number.isFinite(s.w));
  // Never call the known seasons the whole record.
  const partly = `In ${plural(here.known, "known season")}`;
  // The big number counts banners only. A minor level (titles.js) is named in a line under them.
  const mine = allTitles.filter((t) => t.coach === c.name), won = mine.filter(isBanner);
  const titlesHere = mine.length === 1 ? "Title here" : "Titles here";
  // One kind of banner in the big number: it is named ("State championship"), not called "titles here".
  const kind = won.length && won.every((t) => t.level === won[0].level) ? levelOf(won[0].level) : null;
  const wonLabel = kind ? (won.length === 1 ? kind.one : kind.plural).replace(/^./, (x) => x.toUpperCase()) : titlesHere;
  const list = (k) => c[k] || [];
  const day = asOfWords(", as of ", "short"), base = c.careerBase, stops = list("stops");
  const hereBig = here.printed && here.w + here.l > 0;
  // noSum (coaches.js): the sources disagree about this coach's total, so the seasons are listed and not added up.
  const hereSum = !c.noSum && !here.printed && here.w + here.l > 0
    ? `${recText(here)} at ${site.schoolShort}${here.whole ? "" : ` in ${plural(here.known, "known season")}`}, added up from the seasons listed on this page${asOfWords()}. No source prints this total.` : "";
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
              rec && { n: <CountUp end={rec.w} />, label: `Career wins${day}` },
              hereBig && { n: recText(here), label: `${here.whole ? `At ${site.schoolShort}` : partly}${day}` },
              { n: here.seasons, label: `${here.seasons === 1 ? "Season" : "Seasons"} with the ${site.mascot}` },
              won.length > 0 && { n: won.length, label: wonLabel },
            ]} />
            <Source>{hereSum}</Source>
            {stops.length < 2 && <Source>{c.hereNote}</Source>}
            <Prose className="lead-in" text={list("bio")} />
          </div>
        </div>
      </Section>
      {rec && (
        <Section title={`The road to ${goal.toLocaleString()}`}>
          <Bar p={rec.w / goal} />
          <p className="chase-note">{plural(goal - rec.w, "win")} from {goal.toLocaleString()}. {whole(`${Number.isFinite(rec.l) ? `Career record ${recText(rec)}` : `${rec.w.toLocaleString()} career wins`}${asOfWords()}. ${recText(base)} through ${base.through} per ${base.source}, plus every final since.`)}</p>
        </Section>
      )}
      {mine.length > 0 && (
        <Section title={titlesHere} className="coach-titles">
          {/* The big number is the state title, which the MHSAA prints. League, regional and district titles are
              listed by year with no count: no source prints those totals, and one of them is in dispute. */}
          <Levels titles={won} />
          {levels.filter((lv) => lv.minor && mine.some((t) => t.level === lv.key)).length > 0 && (
            <div className="rows">
              {levels.filter((lv) => lv.minor && mine.some((t) => t.level === lv.key)).map((lv) => (
                <div className="row" key={lv.key}><div className="row-main"><div className="row-title">{lv.plural.replace(/^./, (x) => x.toUpperCase())}</div><div className="row-meta">{mine.filter((t) => t.level === lv.key).map((t) => t.year).sort().join(", ")}</div></div></div>
              ))}
            </div>
          )}
          <Source>{c.titlesNote}</Source>
        </Section>
      )}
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
      {/* One stop is no list: the page is already about it. */}
      {stops.length > 1 && (
        <Section title="Every stop">
          <div className="rows">
            {[...stops].reverse().map((s) => (
              <div className="row" key={s.school + s.years}>
                <div className="row-main"><div className="row-title">{s.school}</div><div className="row-meta">{whole(dots([s.years, s.note, !s.here && printed(s) && `Per ${s.source}`]))}</div></div>
                {s.here
                  ? hereBig && <div className="row-end">{recText(here)}<small>{[!here.whole && partly, day.replace(/^, a/, "A")].filter(Boolean).join(". ")}</small></div>
                  : printed(s) && <div className="row-end">{recText(s)}</div>}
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

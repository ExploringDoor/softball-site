// The head coach: photo, career wins that move with every final, the next milestone,
// the titles, the story in dates, every stop, and each season here.
// Big type only for a record a source prints (careerBase and the current row of coachHistory,
// each with its source). A record added up from the seasons listed is one small line. Every
// number that includes this season's finals says through which day.
import { site } from "../data/site";
import { headCoach as c } from "../data/coaches";
import { seasonDetail } from "../data/seasons";
import { lastSeason } from "../data/lastSeason";
import { PageHead, Section, Stats, CountUp, Bar, Levels, More, Source, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { once } from "../lib/photos";
import { coachRecord, coachHere, nextMilestone, seasonRecord, seasonsInOrder, allTitles, titleCounts, isBanner, levelOf, printed, asOfWords, recText, fmtDay, plural, pageOn, lastName, sportWords, dots } from "../lib/derive";

export default function CoachPage() {
  const rec = coachRecord(), here = coachHere(), cur = seasonRecord();
  const known = seasonsInOrder.filter((s) => s.coach === c.name && Number.isFinite(s.w));
  // Never call the known seasons the whole record.
  const partly = `In ${plural(here.known, "known season")}`;
  // The big number counts banners only. A minor level (titles.js) is named in a line under them.
  const mine = allTitles.filter((t) => t.coach === c.name), won = mine.filter(isBanner), minor = mine.filter((t) => !isBanner(t));
  // One kind of title in big type, the highest one, never a sum across kinds.
  const first = titleCounts()[0], topWon = first ? won.filter((t) => t.level === first.key) : [];
  const titlesHere = won.length === 1 ? "Title here" : "Titles here";
  const list = (k) => c[k] || [];
  const day = asOfWords(", as of ", "short"), base = c.careerBase, stops = list("stops");
  const hereBig = here.printed && here.w + here.l > 0;
  // No source prints this coach's current total, and her own count may differ from a sum of the seasons
  // listed here. So the one small line counts only the wins this site lists since the day of the last
  // milestone a source printed (coaches.js: milestones and sinceNote), and says whose count it is.
  const mark = list("milestones").slice(-1)[0];
  const isWin = (g) => g.won === true || (Number.isFinite(g.us) && Number.isFinite(g.them) && g.us > g.them);
  const since = mark && mark.date ? [...Object.values(seasonDetail).flatMap((s) => s.games || []), ...((lastSeason && lastSeason.games) || [])].filter((g) => g.date > mark.date && isWin(g)).length + cur.w : 0;
  const hereSum = !here.printed && c.sinceNote && since > 0 ? c.sinceNote.replace("{n}", since).replace("{day}", asOfWords("")) : "";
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
              topWon.length > 0 && { n: topWon.length, label: topWon.length === 1 ? first.one : first.plural },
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
        <Section title={won.length ? titlesHere : "Tournaments won here"} className="coach-titles">
          <Levels titles={won} />
          {minor.length > 0 && <Source>{`${won.length ? "Also" : "Listed, not counted as championships"}: ${minor.map((t) => `${t.year} ${t.name || levelOf(t.level).label}`).join(", ")}.${won.length ? " Not counted with the titles above." : ""}`}</Source>}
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
                <div className="row-main"><div className="row-title">{pageOn(`season-${s.season}`) ? <a href={`/season-${s.season}`}>{s.season}</a> : s.season}</div><div className="row-meta">{whole([s.finish, s.postseason].filter(Boolean).join(". "))}</div></div>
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

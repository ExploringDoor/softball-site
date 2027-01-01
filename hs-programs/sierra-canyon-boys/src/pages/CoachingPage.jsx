// Coaching staff: the head coach on top, assistants with their faces, then every head
// coach in program history.
import { site } from "../data/site";
import { headCoach, staff, staffNote, staffPhotos, coachHistoryNote } from "../data/coaches";
import { PageHead, Section, Empty, Buttons, Source, More, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { mostlyFaces } from "../lib/photos";
import { coachRecord, headCoaches, recText, lastName, printed, asOfWords, dots } from "../lib/derive";

export default function CoachingPage() {
  const rec = coachRecord(), c = headCoach, all = headCoaches();
  const faces = mostlyFaces(staff, (s) => s.photo);
  return (
    <>
      <PageHead id="coaching" kicker={site.season} title="Coaching Staff" />
      <Section>
        {c && c.name ? (
          <div className={`coach-top${c.photo ? "" : " no-photo"}`}>
            {c.photo && <Face name={c.name} photo={c.photo} pos={c.photoPos} size="xl" />}
            <div className="coach-words">
              <div>
                <div className="kicker">{c.title || "Head Coach"}</div>
                <h2 className="h2">{c.name}</h2>
                <p className="lede" style={{ marginTop: 10 }}>{[c.since && `Leading the ${site.mascot} since ${c.since}.`, rec && `${rec.w.toLocaleString()} career wins${asOfWords()}.`].filter(Boolean).join(" ")}</p>
              </div>
              <Prose className="lead-in" text={(c.bio || []).slice(0, 1)} />
              <Buttons items={[[`Coach ${lastName(c.name)}'s page`, "/coach"]]} />
            </div>
          </div>
        ) : <Empty title="Head coach posts here">The staff for {site.season} will be listed here.</Empty>}
      </Section>
      <Section title="Staff">
        {staff.length ? (
          <div className="rows two">
            {staff.map((s) => (
              <div className="row" key={s.name}>
                {faces && <Face name={s.name} photo={s.photo} pos={s.photoPos} />}
                <div className="row-main"><div className="row-title">{s.name}</div><div className="row-meta">{dots([s.role, s.note])}</div></div>
              </div>
            ))}
          </div>
        ) : <Empty>The assistant coaches for {site.season} will be listed here.</Empty>}
        <Source>{staffNote}</Source>
        {staffPhotos.length > 0 && <div style={{ marginTop: 26 }}><Gallery photos={staffPhotos} /></div>}
      </Section>
      {all.length > 0 && (
        <Section title="Every head coach">
          <div className="rows two">
            {[...all].reverse().map((h) => (
              <div className="row" key={h.name + h.years}>
                <div className="row-main"><div className="row-title">{h.name}</div><div className="row-meta">{whole(dots([h.years, h.note, h.current && printed(h) && asOfWords("Record through ", "short")]))}</div></div>
                {/* A record only when the row names who prints it. Nothing is better than "not found" or a sum of our own. */}
                {printed(h) && <div className="row-end">{recText(h)}</div>}
                {/* This program: the head coach's last printed record, with the season it runs through. */}
                {h.current && !printed(h) && c.printedHere && <div className="row-end">{recText(c.printedHere)}<small>Through {c.printedHere.season}</small></div>}
              </div>
            ))}
          </div>
          <Source>{coachHistoryNote}</Source>
        </Section>
      )}
      <More items={[["Roster", "/roster"], ["Every season", "/seasons"], ["Program history", "/history"], ["Contact", "/contact"]]} />
    </>
  );
}

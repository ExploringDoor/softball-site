// Coaching staff: the head coach on top, assistants with their faces, then every head
// coach in program history.
import { site } from "../data/site";
import { headCoach, staff, staffNote, staffPhotos } from "../data/coaches";
import { PageHead, Section, Empty, Buttons, Source, More, Prose, whole } from "../shared/ui";
import { Face, Gallery } from "../shared/photos";
import { mostlyFaces } from "../lib/photos";
import { coachRecord, headCoaches, recText, lastName } from "../lib/derive";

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
                <p className="lede" style={{ marginTop: 10 }}>{[c.since && `Leading the ${site.mascot} since ${c.since}.`, rec ? `${rec.w.toLocaleString()} career wins.` : c.careerSaid ? `${c.careerSaid.text}.` : ""].filter(Boolean).join(" ")}</p>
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
                <div className="row-main"><div className="row-title">{s.name}</div><div className="row-meta">{[s.role, s.note].filter(Boolean).join(". ")}</div></div>
              </div>
            ))}
          </div>
        ) : <Empty>The assistant coaches for {site.season} will be listed here.</Empty>}
        <Source>{staffNote}</Source>
        {staffPhotos.length > 0 && <div style={{ marginTop: 26 }}><Gallery photos={staffPhotos} /></div>}
      </Section>
      {all.length > 0 && (
        <Section title="Every head coach" kicker="Six in 66 seasons">
          <div className="rows two">
            {[...all].reverse().map((h) => (
              <div className="row" key={h.name + h.years}>
                <div className="row-main"><div className="row-title">{h.name}</div><div className="row-meta">{whole([h.years, h.note].filter(Boolean).join(". "))}</div></div>
                <div className="row-end">{Number.isFinite(h.w) ? recText(h) : h.league ? <>{h.league}<small>League games</small></> : <span className="small">Record not found</span>}</div>
              </div>
            ))}
          </div>
          <Source>League games are added up here from the final standings of each season, through 2025-26. Overall records before 2005-06 were not found.</Source>
        </Section>
      )}
      <More items={[["Roster", "/roster"], ["Every season", "/seasons"], ["Program history", "/history"], ["Contact", "/contact"]]} />
    </>
  );
}

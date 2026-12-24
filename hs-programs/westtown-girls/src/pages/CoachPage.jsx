// The head coach: career wins that move with every final, the next milestone,
// every stop, and each season here.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { seasons } from "../data/seasons";
import { titles } from "../data/titles";
import { PageHead, Section, Stats, CountUp } from "../shared/ui";
import { coachRecord, nextMilestone, seasonRecord, fmtDay, levelOf, plural, pageOn, hasGames } from "../lib/derive";

export default function CoachPage() {
  const c = headCoach;
  const rec = coachRecord();
  const cur = seasonRecord();
  const here = seasons.filter((s) => s.coach === c.name);
  const hereKnown = here.filter((s) => Number.isFinite(s.w));
  // Record at this school through last season, added up from seasons.js.
  const base = hereKnown.reduce((a, s) => ({ w: a.w + s.w, l: a.l + s.l }), { w: 0, l: 0 });
  const hereRec = c.hereNote ? base : { w: base.w + cur.w, l: base.l + cur.l };
  const won = titles.filter((t) => t.coach === c.name);
  const goal = rec ? nextMilestone(rec.w) : 0;
  const last = c.name.split(" ").slice(-1)[0];
  const stats = [
    rec && { n: <CountUp end={rec.w} />, label: "Career wins" },
    hereRec.w + hereRec.l > 0 && { n: `${hereRec.w}-${hereRec.l}`, label: c.hereThrough ? `At ${site.schoolShort}, through ${c.hereThrough}` : `At ${site.schoolShort}` },
    { n: String(here.length + (here.some((s) => s.season === site.season) ? 0 : 1)), label: `Seasons with the ${site.mascot}` },
    won.length > 0 && { n: String(won.length), label: "Titles here" },
    !rec && c.years && { n: c.years, label: "Years coaching" },
  ].filter(Boolean);
  return (
    <>
      <PageHead id="coach" kicker={c.title || "Head Coach"} title={c.name} sub={c.since ? `Head coach of ${site.name} ${site.sport.toLowerCase()} since ${c.since}.` : undefined} />
      <Section>
        <Stats items={stats} />
        {c.hereNote && <p className="small muted" style={{ marginTop: 10 }}>{hereRec.w}-{hereRec.l} at {site.schoolShort}: {c.hereNote.charAt(0).toLowerCase() + c.hereNote.slice(1)}</p>}
        {rec && (
          <div className="chase" style={{ marginTop: 30, borderTop: 0 }}>
            <div className="chase-row" style={{ borderBottom: 0, paddingBottom: 0 }}>
              <div>
                <div className="chase-num"><b>{rec.w}</b><span>of {goal}</span></div>
                <div className="chase-label">Next milestone</div>
              </div>
              <div>
                <div className="chase-bar"><div className="chase-fill" style={{ "--p": Math.min(1, rec.w / goal) }} /></div>
                <div className="chase-note">{plural(goal - rec.w, "win")} from {goal}. Career record {rec.w}-{rec.l}, counted through the latest final on the schedule.</div>
              </div>
            </div>
          </div>
        )}
      </Section>
      {((c.bio && c.bio.length > 0) || c.photo) && (
        <Section>
          <div className={`coach-top${c.photo ? "" : " no-photo"}`}>
            {c.photo && <img src={c.photo} alt={c.name} style={{ objectPosition: c.photoPos || "50% 15%" }} />}
            <div className="prose">
              <h2 className="h2" style={{ marginBottom: 14 }}>About Coach {last}</h2>
              {(c.bio || []).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </Section>
      )}
      {(c.timeline || []).length > 0 && (
        <Section title={`The ${site.schoolShort} years`}>
          <div className="rows">
            {c.timeline.map((m) => (
              <div className="row" key={m.date}>
                <div className="row-date" style={{ width: 64 }}><span>{fmtDay(m.date, { month: "short", day: "numeric" })}</span><b style={{ fontSize: "calc(26px * var(--display-scale))" }}>{m.date.slice(0, 4)}</b></div>
                <div className="row-main" style={{ fontSize: 16.5 }}>{m.text}</div>
              </div>
            ))}
          </div>
        </Section>
      )}
      {(c.milestones.length > 0 || c.honors.length > 0) && (
        <Section>
          <div className="cols-even">
            {c.milestones.length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Milestone wins</h2>
                <div className="rows">
                  {[...c.milestones].reverse().map((m) => (
                    <div className="row" key={m.n}>
                      <div className="row-date" style={{ width: 76 }}><b>{m.n}</b><span>wins</span></div>
                      <div className="row-main"><div className="row-meta" style={{ color: "var(--ink)", fontSize: 16 }}>{m.text}</div><div className="row-meta">{fmtDay(m.date)}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {c.honors.length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Honors</h2>
                <div className="rows">{c.honors.map((h) => <div className="row" key={h}><div className="row-main">{h}</div></div>)}</div>
                {won.length > 0 && <p className="note">{won.map((t) => `${t.year} ${levelOf(t.level).label.toLowerCase()}`).join(", ")}.</p>}
              </div>
            )}
          </div>
        </Section>
      )}
      {c.stops.length > 0 && (
        <Section title="Every stop">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>School</th><th>Seasons</th><th className="num">Record</th><th>Notes</th></tr></thead>
              <tbody>
                {c.stops.map((s) => (
                  <tr key={s.school} className={s.here ? "us" : ""}><td className="strong">{s.school}</td><td>{s.years}</td><td className="num">{s.here ? `${hereRec.w}-${hereRec.l}` : Number.isFinite(s.w) ? `${s.w}-${s.l}` : "Not found"}</td><td className="muted">{s.here && c.hereThrough ? `Through ${c.hereThrough}. ` : ""}{s.note || ""}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}
      {hereKnown.length > 0 && (
        <Section title={`Season by season at ${site.schoolShort}`}>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Season</th><th className="num">Record</th><th>Finish</th></tr></thead>
              <tbody>
                {cur.played > 0 && !here.some((s) => s.season === site.season) && <tr className="us"><td className="strong">{site.season}</td><td className="num">{cur.w}-{cur.l}</td><td>In progress, results posted so far</td></tr>}
                {[...hereKnown].reverse().map((s) => (
                  <tr key={s.season}>
                    <td className="strong">{hasGames(s.season) && pageOn("seasons") ? <a href={`/season-${s.season}`}>{s.season}</a> : s.season}</td>
                    <td className="num">{s.w}-{s.l}</td><td>{[s.finish, s.postseason].filter(Boolean).join(". ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="btn-row">{pageOn("coaching") && <a className="btn btn-line" href="/coaching">Coaching staff</a>}{pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}</div>
        </Section>
      )}
    </>
  );
}

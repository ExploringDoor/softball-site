// THE ONE SECTION ONLY THIS PROGRAM HAS: five state finals, five wins. Told plainly: one row per final, the year
// the final was never played, and the pictures of those nights. Every fact is read from titles.js and playoffs.js.
import { titles, deepRuns } from "../data/titles";
import { postseasonTotals } from "../data/playoffs";
import { Section, Buttons, Source } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { fmtDay } from "../lib/derive";

export default function Signature({ className = "", buttons = true, photos: withPhotos = true }) {
  const finals = titles.filter((t) => t.level === "state").sort((a, b) => b.year - a.year);
  if (!finals.length) return null;
  const total = postseasonTotals.find((t) => /state final/i.test(t.label));
  const off = deepRuns.find((r) => r.year === 2020);
  const photos = withPhotos ? finals.flatMap((t) => (t.photos || []).slice(0, 1).map((p) => ({ ...p, year: t.year }))) : [];
  const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
  const n = words[finals.length] || finals.length;
  return (
    <Section className={`finals ${className}`} kicker="CIF State Championships" title={`${n} state finals, ${n.toLowerCase()} wins`}>
      <div className="finals-grid">
        <div className="tbl-wrap">
          <table className="tbl finals-tbl">
            <thead><tr><th>Year</th><th>Final</th><th className="num">Score</th><th className="num">Season</th></tr></thead>
            <tbody>
              {finals.map((t) => (
                <tr key={t.year}>
                  <td className="strong keep">{t.year}</td>
                  <td><b>{String(t.note || "").split(".")[0]}</b><small>vs {t.opponent}, {t.site}, {fmtDay(t.date, { month: "long", day: "numeric" })}</small></td>
                  <td className="num strong keep">{t.score}</td>
                  <td className="num keep">{t.record}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="finals-side">
          {off && <p className="finals-off"><b>{off.year}</b> {off.note}</p>}
          {total && <Source>{`${total.w}-${total.l} in CIF state title games, per ${total.source}.`}</Source>}
          {buttons && <Buttons plain small items={[["Championships", "/championships"], ["Every playoff game", "/playoffs"]]} />}
        </div>
      </div>
      {photos.length > 0 && <div className="finals-photos"><Gallery photos={photos} row={380} /></div>}
    </Section>
  );
}

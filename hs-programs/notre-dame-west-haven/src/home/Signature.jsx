// THE SIGNATURE: six state finals, and the two that were won. One plain section: the list of
// the finals from playoffs.js (nothing typed here), a sentence, and one whole picture from the
// night the first one was won. It leaves itself out when the data has no state final.
import { postseason } from "../data/playoffs";
import { sets } from "../data/albums";
import { Section, Buttons } from "../shared/ui";
import { Figure } from "../shared/photos";
import { fmtDay, seasonRow, recText, plural } from "../lib/derive";

export default function Signature({ className = "paper" }) {
  const finals = postseason.filter((g) => g.comp === "State" && g.final).sort((a, b) => a.year - b.year);
  if (finals.length < 2) return null;
  const won = finals.filter((g) => g.us > g.them), lost = finals.filter((g) => g.us < g.them);
  const first = won[0], night = (sets.find((s) => s.id === "state-2024") || { photos: [] }).photos[0];
  const row = first && seasonRow(first.season);
  return (
    <Section className={`finals ${className}`} kicker="State finals" title={`${plural(finals.length, "final")}, ${plural(won.length, "championship")}`}>
      <div className="finals-in">
        <div>
          <p className="lede">Notre Dame lost its first {lost.length === 4 ? "four" : lost.length} state finals, the last of them by a point.{first && row ? ` The fifth, in ${first.year}, finished a ${recText(row)} season, and the Green Knights won it again a year later.` : ""}</p>
          <ol className="finals-list">
            {finals.map((g) => {
              const w = g.us > g.them;
              return (
                <li key={g.year} className={w ? "won" : ""}>
                  <b>{g.year}</b>
                  <span className="finals-game">{w ? `Notre Dame ${g.us}, ${g.opp} ${g.them}` : `${g.opp} ${g.them}, Notre Dame ${g.us}`}<small>{[g.cls, g.place, g.date && fmtDay(g.date, { month: "long", day: "numeric" })].filter(Boolean).join(". ")}</small></span>
                  <span className="finals-end">{w ? "State champions" : "Finalist"}</span>
                </li>
              );
            })}
          </ol>
          <Buttons items={[{ label: "Championships", href: "/championships" }, { label: "Playoff games", href: "/playoffs" }]} />
        </div>
        {night && <Figure p={night} />}
      </div>
    </Section>
  );
}

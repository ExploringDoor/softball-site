// 365 DAYS: the 2025 sectional loss to Attucks, then the seven tournament games of 2026.
// One plain section: words, a ledger of real scores and the regional photo.
import { signature as s } from "../data/signature";
import { lastSeason } from "../data/lastSeason";
import { titles } from "../data/titles";
import { Section, Buttons, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { detailFor, fmtDay } from "../lib/derive";

const short = { month: "short", day: "numeric", year: "numeric" };

export default function Signature({ className = "field" }) {
  const before = detailFor(s.lossSeason), loss = before && before.games[before.games.length - 1];
  const run = (lastSeason.games || []).filter((g) => s.rounds.includes(g.tag));
  if (!loss || !run.length) return null;
  const photo = ((titles.find((t) => t.year === 2026 && t.level === "regional") || {}).photos || [])[0];
  const row = (g, note) => (
    <div className={`run-row${g.us > g.them ? "" : " lost"}`} key={g.date + g.opp}>
      <span className="run-date">{fmtDay(g.date, short)}</span>
      <span className="run-main"><b>{g.tag}: {g.opp}</b>{note && <small>{note}</small>}</span>
      <span className="run-score"><i className={g.us > g.them ? "win" : "loss"}>{g.us > g.them ? "W" : "L"}</i> {whole(`${g.us}-${g.them}`)}</span>
    </div>
  );
  return (
    <Section kicker={s.kicker} title={s.title} className={`${className} run`}>
      <div className="run-cols">
        <div>
          {s.intro.map((p) => <p className="run-text" key={p}>{whole(p)}</p>)}
          {photo && <Figure p={photo} tall={420} />}
        </div>
        <div>
          <div className="run-list">
            {row(loss, "The 2024-25 season ends at 20-5")}
            {run.map((g) => row(g, s.notes[`${g.date} ${g.opp}`] || s.notes[g.date]))}
          </div>
          <Buttons plain small items={s.buttons} />
        </div>
      </div>
    </Section>
  );
}

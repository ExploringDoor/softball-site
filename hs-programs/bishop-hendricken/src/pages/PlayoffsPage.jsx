// Every postseason game on record: league, section, district, state, whatever the
// data calls it. One line per season that opens on a tap. The competitions, their records
// and the filters all come from src/data/playoffs.js, so any state association works.
import { useState } from "react";
import { site } from "../data/site";
import { postseason, postseasonNote } from "../data/playoffs";
import { PageHead, Section, Stats, Pick, Search, Empty, Source, Result, TeamMark, Fold, More } from "../shared/ui";
import { outcome, recordOf, recText, fmtDay, pageOn, plural } from "../lib/derive";

// Newest first, and inside a season the last game first (rows keep their order when a date is missing).
const games = postseason.map((g, i) => ({ ...g, i })).sort((a, b) => b.year - a.year || String(b.date || "").localeCompare(String(a.date || "")) || a.i - b.i);
const comps = [...new Set(games.map((g) => g.comp))].sort((a, b) => games.filter((g) => g.comp === b).length - games.filter((g) => g.comp === a).length);
const decadeOf = (g) => `${Math.floor(g.year / 10) * 10}s`;
const decades = [...new Set(games.map(decadeOf))];
const seasonOf = (g) => g.season || String(g.year);
// "State quarterfinal", "District first round". Only the plain words turn small, a name in the
// round ("Non-Public A Final") stays as it is typed.
const roundOf = (g) => `${g.comp} ${String(g.round || "").replace(/\b(?:(?:First|Second|Third|Fourth|Opening) (?=Round\b))?(?:Finals?|Semi-?finals?|Quarter-?finals?|Round)\b/gi, (w) => w.toLowerCase())}`.trim();
// How a season's playoffs went: the titles it won, else where it ended.
const ended = (rows) => {
  // A final with a name of its own ("South final", "Sectional final") is named: winning it is not winning
  // the whole tournament. A plain "Final" stands for its whole competition.
  const won = [...new Set(rows.filter((g) => g.final && outcome(g) === "W").map((g) => (/^finals?$/i.test(String(g.round || "").trim()) ? g.comp : String(g.round).replace(/\bfinal\b/i, "final"))))];
  return won.length ? `Won: ${won.join(", ")}` : `Last game: ${roundOf(rows[0])}`;
};
const FIRST = 15; // seasons shown before the button

export default function PlayoffsPage() {
  const [comp, setComp] = useState("all");
  const [decade, setDecade] = useState("all");
  const [only, setOnly] = useState("all");
  const [q, setQ] = useState("");
  const [more, setMore] = useState(false);
  const needle = q.trim().toLowerCase();
  const list = games.filter((g) => (comp === "all" || g.comp === comp) && (decade === "all" || decadeOf(g) === decade)
    && (only === "all" || (only === "final" ? g.final : outcome(g) === only))
    && (!needle || `${g.year} ${g.season} ${g.opp} ${g.round} ${g.place || ""} ${g.comp} ${g.cls || ""}`.toLowerCase().includes(needle)));
  const finals = games.filter((g) => g.final), first = games[games.length - 1], last = games[0];
  const years = [...new Set(list.map(seasonOf))], shown = more || years.length < FIRST + 4 ? years : years.slice(0, FIRST);
  // A search or a filter opens what it found.
  const picked = [comp, decade, only, needle].join("|"), narrow = picked !== "all|all|all|";
  return (
    <>
      <PageHead id="playoffs" kicker="History" title="Every Playoff Game" sub={first ? `${plural(games.length, "postseason game")} on record for the ${site.mascot}, ${first.year === last.year ? first.year : `${first.year} to ${last.year}`}.` : undefined} />
      {!first ? <Section narrow><Empty title="Playoff games post here">Postseason games are added as each one is confirmed.</Empty></Section> : (
        <>
          <Section>
            {/* Counts of the rows listed below. Won and lost records are our own sums, so they go in the note, not in big type. */}
            <Stats items={[
              { n: games.length, label: "Postseason games" },
              { n: new Set(games.map(seasonOf)).size, label: "Seasons in the postseason" },
              ...comps.slice(0, 2).map((c) => ({ n: finals.filter((g) => g.comp === c).length, label: c === "State tournament" ? "State finals" : `${c.replace(/playoffs$/, "playoff")} finals` })),
            ]} />
            <Source>{postseasonNote} Added up here from the games listed, not printed by any source: {recText(recordOf(games))} in all, {comps.slice(0, 2).map((c) => `${recText(recordOf(games.filter((g) => g.comp === c)))} in the ${c.replace(/^State/, "state")}`).join(" and ")}.</Source>
          </Section>
          <Section title="Season by season">
            <div className="tools">
              <Search value={q} onChange={setQ} label="Search the playoff games" hint="Opponent, year or gym" />
              {comps.length > 1 && <Pick label="Bracket" value={comp} onChange={setComp} options={[["all", "All"], ...comps.map((c) => [c, c])]} />}
              {decades.length > 1 && <Pick label="Decade" value={decade} onChange={setDecade} options={[["all", "All"], ...decades.map((d) => [d, d])]} />}
              <Pick label="Show" value={only} onChange={setOnly} options={[["all", "Every game"], ["final", "Finals only"], ["W", "Wins"], ["L", "Losses"]]} />
              <span className="label tools-count">{plural(list.length, "game")}{list.length ? `, ${recText(recordOf(list))}` : ""}</span>
            </div>
            <div className="rows">
              {shown.map((y, k) => {
                const rows = list.filter((g) => seasonOf(g) === y);
                return (
                  <Fold key={y + picked} title={y} meta={narrow ? plural(rows.length, "game") : ended(rows)} end={recText(recordOf(rows))} open={narrow || k === 0}>
                    <div className="rows two">
                      {rows.map((g) => (
                        <div className="row" key={g.i}>
                          <TeamMark name={g.opp} />
                          <div className="row-main">
                            <div className="row-title">vs {g.opp}</div>
                            <div className="row-meta">{[roundOf(g), g.cls, g.place, g.date && fmtDay(g.date, { month: "short", day: "numeric" })].filter(Boolean).join(", ")}</div>
                            {g.final && outcome(g) === "W" && <div className="tag hot">Title</div>}
                          </div>
                          <div className="row-end"><Result g={g} /></div>
                        </div>
                      ))}
                    </div>
                    {pageOn(`season-${y}`) && <p className="src"><a href={`/season-${y}`}>The whole {y} season</a></p>}
                  </Fold>
                );
              })}
            </div>
            {shown.length < years.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setMore(true)}>Show all {plural(years.length, "season")}</button></div>}
            {list.length === 0 && <p className="note">No playoff game matches that.</p>}
          </Section>
        </>
      )}
      <More items={[["Championships", "/championships"], ["Every season", "/seasons"], ["Head to head", "/rivalry"], ["Record book", "/records"]]} />
    </>
  );
}

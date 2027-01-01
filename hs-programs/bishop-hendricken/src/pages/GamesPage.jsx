// Game Finder: every game on file in one searchable list. Type an opponent and the record
// against them in those games shows on top.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Stats, Pick, Search, Source, Result, TeamMark, More } from "../shared/ui";
import { everyGame, fullFrom, tally } from "../lib/allgames";
import { recText, fmtDay, plural } from "../lib/derive";

const ALL = everyGame();
const decadeOf = (g) => `${Math.floor(Number(g.season.slice(0, 4)) / 10) * 10}s`;
const DECADES = [...new Set(ALL.map(decadeOf))];
const STEP = 40;

export default function GamesPage() {
  const [q, setQ] = useState("");
  const [decade, setDecade] = useState("all");
  const [only, setOnly] = useState("all");
  const [n, setN] = useState(STEP);
  const needle = q.trim().toLowerCase();
  const list = ALL.filter((g) => (decade === "all" || decadeOf(g) === decade)
    && (only === "all" || (only === "post" ? g.post : only === "close" ? Math.abs(g.us - g.them) <= 3 || g.ot : (g.us > g.them ? "W" : "L") === only))
    && (!needle || `${g.opp} ${g.season} ${g.tag || ""} ${g.scorers || ""}`.toLowerCase().includes(needle)));
  const shown = list.slice(0, n), rec = tally(list), all = tally(ALL);
  const narrow = needle || decade !== "all" || only !== "all";
  const pick = (set) => (v) => { set(v); setN(STEP); };
  return (
    <>
      <PageHead id="games" kicker="History" title="Game Finder" sub={`${plural(ALL.length, "game")} on file for the ${site.mascot}. Search an opponent, a season or a scorer.`} />
      <Section>
        <Stats items={[
          { n: ALL.length, label: "Games on file" },
          { n: ALL.filter((g) => g.post).length, label: "Postseason games" },
          { n: new Set(ALL.map((g) => g.opp)).size, label: "Opponents" },
          { n: new Set(ALL.map((g) => g.season)).size, label: "Seasons with a game" },
        ]} />
        <Source>{`Every game from ${fullFrom()} on, as MaxPreps lists them, and every postseason game back to 1965 from the state history site. Regular season results before ${fullFrom()} have not been found, so a record here is the record in the games on file, not an all time series. Added up here, those ${ALL.length} games come to ${recText(all)}.`}</Source>
      </Section>
      <Section title="Find a game">
        <div className="tools">
          <Search wide value={q} onChange={pick(setQ)} label="Search the games" hint="Opponent, season or scorer" />
          <Pick label="Decade" value={decade} onChange={pick(setDecade)} options={[["all", "All"], ...DECADES.map((d) => [d, d])]} />
          <Pick label="Show" value={only} onChange={pick(setOnly)} options={[["all", "Every game"], ["W", "Wins"], ["L", "Losses"], ["post", "Postseason"], ["close", "One possession or overtime"]]} />
          <span className="label tools-count">{plural(list.length, "game")}{list.length ? `, ${recText(rec)}` : ""}</span>
        </div>
        {narrow && list.length > 0 && <p className="finder-line"><b>{recText(rec)}</b> in the {plural(list.length, "game")} found{needle ? ` for "${q.trim()}"` : ""}.</p>}
        {list.length === 0 ? <p className="note">No game on file matches that. Try a shorter word.</p> : (
          <div className="rows two">
            {shown.map((g) => (
              <div className="row" key={g.key}>
                <div className="row-date">{g.date ? <><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { month: "short" })}</span></> : <span>{Number(g.season.slice(0, 4)) + 1}</span>}</div>
                <TeamMark name={g.opp} />
                <div className="row-main">
                  <div className="row-title">{g.site === "A" ? "at" : "vs"} {g.opp}</div>
                  <div className="row-meta">{g.tag || "Regular season"}{g.date ? `, ${fmtDay(g.date, { year: "numeric" })}` : ""}. <a className="season-link" href={g.season === site.season ? "/schedule" : `/season-${g.season}`}>{g.season === site.season ? "This season" : `The ${g.season} season`}</a></div>
                  {g.scorers && <div className="row-meta">{g.scorers}</div>}
                </div>
                <div className="row-end"><Result g={g} /></div>
              </div>
            ))}
          </div>
        )}
        {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setN(n + 200)}>Show {Math.min(200, list.length - shown.length)} more of {plural(list.length, "game")}</button></div>}
      </Section>
      <More items={[["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Head to head", "/rivalry"], ["Championships", "/championships"]]} />
    </>
  );
}

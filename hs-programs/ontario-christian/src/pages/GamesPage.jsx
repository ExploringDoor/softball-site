// Every game the school media guide prints, in one list: pick a season, or search an
// opponent across all of them. The list loads when the page opens.
import { useState } from "react";
import { site } from "../data/site";
import { lastSeason } from "../data/lastSeason";
import { PageHead, Section, Stats, Pick, Search, Filter, Source, More, Result, TeamMark } from "../shared/ui";
import { outcome, recordOf, recText, fmtDay, versus, plural, pageOn } from "../lib/derive";
import { useGames } from "../lib/archive";

const FIRST = 40; // rows shown before the button

export default function GamesPage() {
  const arch = useGames();
  const [q, setQ] = useState("");
  const [season, setSeason] = useState(lastSeason.season);
  const [kind, setKind] = useState("all");
  const [all, setAll] = useState(false);
  const bySeason = arch ? { ...arch, [lastSeason.season]: lastSeason.games } : { [lastSeason.season]: lastSeason.games };
  const seasons = Object.keys(bySeason).sort().reverse();
  const everything = seasons.flatMap((s) => [...bySeason[s]].reverse().map((g) => ({ ...g, season: s })));
  const needle = q.trim().toLowerCase(), searching = needle.length > 1;
  const pool = searching ? everything.filter((g) => `${g.opp} ${g.tag || ""}`.toLowerCase().includes(needle)) : everything.filter((g) => g.season === season);
  const list = pool.filter((g) => kind === "all" || outcome(g) === kind), shown = all ? list : list.slice(0, FIRST);
  const total = recordOf(everything);
  return (
    <>
      <PageHead id="games" kicker="History" title="Every Game" sub={`Every ${site.mascot} result the school media guide prints, from 1968-69 to ${lastSeason.season}.`} />
      <Section>
        {arch ? <Stats items={[{ n: everything.length.toLocaleString(), label: "Results" }, { n: seasons.length, label: "Seasons with results" }, { n: recText(total), label: "In these results" }]} /> : <p className="note">Loading every result.</p>}
        <Source>Scores as printed in the school media guide. Opponents before 2023-24 are spelled the way the guide prints them, with the town first. A game without a date is one the guide lists with its score only. This season's games are on the schedule page.</Source>
      </Section>
      <Section>
        <div className="tools">
          <Search wide value={q} onChange={(v) => { setQ(v); setAll(false); }} label="Search every game" hint="Search an opponent or an event" />
          {!searching && <Pick label="Season" value={season} onChange={(v) => { setSeason(v); setAll(false); }} options={seasons.map((s) => [s, s])} />}
          <Filter options={[["all", "All"], ["W", "Wins"], ["L", "Losses"]]} value={kind} onChange={(v) => { setKind(v); setAll(false); }} label="Show games" />
        </div>
        <h2 className="h2 list-head">{searching ? `${plural(pool.length, "game")} found, ${recText(recordOf(pool))}` : `${pageOn(`season-${season}`) ? "" : ""}${season}: ${recText(recordOf(pool))}`}</h2>
        <div className="rows two">
          {shown.map((g, i) => (
            <div className="row" key={g.season + g.date + g.opp + i}>
              {g.date ? <div className="row-date"><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { month: "short", year: "numeric" })}</span></div> : <div className="row-date"><span>{g.season}</span></div>}
              <TeamMark name={g.opp} />
              <div className="row-main">
                <div className="row-title">{versus(g)} {g.opp}</div>
                {(g.tag || g.top) && <div className="row-meta">{[g.tag, g.top && String(g.top).replace(/^(.*\D)\s(\d+)$/, "$1, $2 points")].filter(Boolean).join(". ")}</div>}
              </div>
              <div className="row-end"><Result g={g} />{g.ff && <small>Forfeit</small>}</div>
            </div>
          ))}
        </div>
        {searching && pool.length === 0 && arch && <p className="note">No game matches "{q}".</p>}
        {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "game")}</button></div>}
        {!searching && pageOn(`season-${season}`) && <p className="src"><a href={`/season-${season}`}>Open the {season} season page</a></p>}
      </Section>
      <More items={[["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Head to head", "/rivalry"], ["Record book", "/records"]]} />
    </>
  );
}

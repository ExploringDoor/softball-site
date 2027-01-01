// One season, game by game, with its photos: /season-2024-25. The season that just ended has
// the same page, and /lastseason leads to it.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Stats, Empty, Filter, TeamMark, More, Result, PlayerName, Prose, whole, letters } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { detailFor, seasonRow, recordOf, recText, outcome, isFinal, hasScore, seasonsWithGames, fmtDay, versus, onRoad, plural } from "../lib/derive";
import { setsOfSeason, loosePhotosOf } from "../lib/photos";
import { useGames } from "../lib/archive";

// A postseason game: post on the row decides, else the words of the tag. "District 12" or
// "Holiday Tournament" alone is not one.
const POST = /playoff|postseason|semi-?final|quarter-?final|\bfinals?\b|\bround\b|championship|\bstate\b|sectional|regional/i;
const isPost = (g) => (g.post == null ? POST.test(g.tag || "") : !!g.post);
const keep = (f) => (g) => f === "all" || (f === "home" && g.site === "H") || (f === "away" && onRoad(g)) || (f === "post" && isPost(g)) || f === outcome(g);
// "Quinn Lorem 25" reads "Quinn Lorem, 25 points". Anything else prints as it is.
const topLine = (top) => String(top || "").replace(/^(.*\D)\s(\d+)$/, "$1, $2 points");
const FIRST = 12; // games shown before the button

export default function SeasonPage({ id }) {
  const season = String(id).replace(/^season-/, "");
  const [filter, setFilter] = useState("all");
  const [all, setAll] = useState(false);
  const d = detailFor(season) || {}, row = seasonRow(season);
  // Older seasons keep their games in the archive, which loads when the page opens.
  const arch = useGames(!!d.lazy), waiting = !!d.lazy && !arch;
  const games = d.lazy ? (arch && arch[season]) || [] : d.games || [], honors = d.honors || [], leaders = d.leaders || [], summary = d.summary || [];
  const added = recordOf(games), printed = row && Number.isFinite(row.w) ? row : null, results = games.filter(isFinal);
  // The games are the whole season only when they add up to the record in seasons.js. Else that
  // record stands, home and away stay out, and the page says how many games it knows.
  const full = !!printed && results.length > 0 && recText(added) === recText(printed);
  const scored = games.filter(hasScore), known = `the ${plural(scored.length, "game")} found`;
  const pf = scored.reduce((a, g) => a + g.us, 0), pa = scored.reduce((a, g) => a + g.them, 0);
  const sets = setsOfSeason(season), loose = loosePhotosOf(season);
  const split = full && games.every((g) => g.site); // else home and away would not add up
  const list = games.filter(keep(filter)), shown = all || list.length < FIRST + 4 ? list : list.slice(0, FIRST);
  const kinds = [["all", "All"], ["home", "Home"], ["away", "Away"], ["W", "Wins"], ["L", "Losses"], ["post", "Postseason"]].filter(([k]) => k === "all" || games.some(keep(k)));
  const others = seasonsWithGames().filter((s) => s !== season);
  const numbers = [
    printed ? { n: recText(printed), label: "Record" } : results.length > 0 && { n: recText(added), label: `In the ${plural(results.length, "game")} found` },
    split && { n: recText(recordOf(games.filter((g) => g.site === "H"))), label: "Home" },
    split && { n: recText(recordOf(games.filter(onRoad))), label: "Away and neutral" },
    full && scored.length > 0 && { n: (pf / scored.length).toFixed(1), label: "Points a game" },
  ].filter(Boolean);
  return (
    <>
      <PageHead id={`season-${season}`} kicker="Season" title={`The ${season} Season`} sub={row ? [row.finish, row.postseason].filter(Boolean).join(". ") || undefined : undefined} />
      {(numbers.length > 0 || summary.length > 0) && (
        <Section>
          <Stats items={numbers} />
          {scored.length > 0 && <p className="src">Scored {pf.toLocaleString()} points and allowed {pa.toLocaleString()} in {full && scored.length === games.length ? `all ${games.length} games` : known}, an average margin of {((pf - pa) / scored.length).toFixed(1)}.</p>}
          {row && row.note && <p className="src">{whole(row.note)}.</p>}
          <Prose className="lead-in" text={summary} />
        </Section>
      )}
      <Section title="Game by game">
        {waiting ? <p className="note">Loading the {d.count} games of {season}.</p> : games.length === 0 ? <Empty title="Game results post here">No game by game results have been found for {season} yet.{printed ? ` The final record was ${recText(printed)}.` : ""}</Empty> : (
          <>
            {kinds.length > 2 && <div className="tools"><Filter options={kinds} value={filter} onChange={setFilter} label="Show games" /></div>}
            <div className="rows two">
              {shown.map((g) => (
                <div className="row" key={g.date + g.opp + g.us + g.them}>
                  {g.date ? <div className="row-date"><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { month: "short" })}</span></div> : <div className="row-date"><span>No date</span></div>}
                  <TeamMark name={g.opp} />
                  <div className="row-main">
                    <div className="row-title">{versus(g)} {g.opp}</div>
                    {(g.top || (!isPost(g) && g.tag)) && <div className="row-meta">{[!isPost(g) && g.tag, g.top && topLine(g.top)].filter(Boolean).join(". ")}</div>}
                    {isPost(g) && g.tag && <div className="tag hot">{g.tag}</div>}
                  </div>
                  <div className="row-end">{isFinal(g) ? <Result g={g} /> : <span className="minor">No result found</span>}{g.ff && <small>Forfeit</small>}</div>
                </div>
              ))}
            </div>
            {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "game")}</button></div>}
          </>
        )}
      </Section>
      {(sets.length > 0 || loose.length > 0) && (
        <Section title="Pictures from the season">
          {sets.map((s) => <div className="photo-set" key={s.id}><div className="sec-head"><div><h3 className="h3">{s.title}</h3>{s.sub && <p className="row-meta">{s.sub}</p>}</div></div><Gallery photos={s.photos} first={5} /></div>)}
          {loose.length > 0 && <div className="photo-set"><Gallery photos={loose} first={5} /></div>}
        </Section>
      )}
      {(honors.length > 0 || leaders.length > 0) && (
        <Section>
          <div className="cols-even">
            {honors.length > 0 && <div><h2 className="h2 list-head">Honors</h2><div className="rows">{honors.map((h) => <div className="row" key={h.who + h.what}><div className="row-main"><div className="row-title">{h.who}</div><div className="row-meta">{h.what}</div></div></div>)}</div></div>}
            {leaders.length > 0 && <div><h2 className="h2 list-head">Leaders</h2><div className="rows">{leaders.map((h) => {
              const long = letters(h.value) > 9; // a whole line ("13 points, 8 rebounds") goes under the name
              return <div className="row" key={h.label + h.who}><div className="row-main"><div className="row-title"><PlayerName name={h.who} year={season} /></div><div className="row-meta">{h.label}{long && `: ${h.value}`}</div></div>{!long && <div className="row-end">{h.value}</div>}</div>;
            })}</div></div>}
          </div>
        </Section>
      )}
      <More items={[[`${site.season} schedule`, "/schedule"], ["Every season", "/seasons"], ["Every game", "/games"], ...others.slice(0, 4).map((s) => [`The ${s} season`, `/season-${s}`])]} />
    </>
  );
}

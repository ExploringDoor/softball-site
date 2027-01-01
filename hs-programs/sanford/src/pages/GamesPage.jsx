// Every game on record, in one list that can be searched: all of 2005-06 to today, plus 2003-04.
// One line per season that opens on a tap. A search or a filter opens what it found.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Stats, Pick, Search, Source, Result, TeamMark, Fold, More } from "../shared/ui";
import { outcome, recordOf, recText, fmtDay, versus, pageOn, plural } from "../lib/derive";
import { everyGame, sinceFull, seasonsOnFile, FULL_FROM, asOf } from "../lib/program";

const games = everyGame().map((g, i) => ({ ...g, i }));
const rows = seasonsOnFile();
const kindOf = (g) => (g.post ? "post" : g.conf ? "conf" : "other");
const FIRST = 8; // seasons shown before the button

export default function GamesPage() {
  const [q, setQ] = useState("");
  const [season, setSeason] = useState("all");
  const [kind, setKind] = useState("all");
  const [only, setOnly] = useState("all");
  const [more, setMore] = useState(false);
  const needle = q.trim().toLowerCase();
  const list = games.filter((g) => (season === "all" || g.season === season) && (kind === "all" || kindOf(g) === kind) && (only === "all" || outcome(g) === only)
    && (!needle || `${g.season} ${g.date} ${fmtDay(g.date)} ${g.opp} ${g.tag || ""}`.toLowerCase().includes(needle)));
  const years = rows.filter((s) => list.some((g) => g.season === s.season));
  const picked = [season, kind, only, needle].join("|"), narrow = picked !== "all|all|all|";
  const shown = more || narrow || years.length < FIRST + 3 ? years : years.slice(0, FIRST);
  const total = sinceFull(), post = games.filter((g) => g.post);
  return (
    <>
      <PageHead id="games" kicker="History" title="Every Game Since 2005" sub={`${plural(games.length, "game")} of ${site.name} basketball, with every score from ${FULL_FROM} through ${asOf(true)}.`} />
      <Section>
        <Stats items={[
          { n: recText(total.all), label: `Record since ${FULL_FROM}` },
          { n: recText(total.conf), label: "In the conference" },
          { n: recText(recordOf(post)), label: "In the state tournament" },
          { n: games.length.toLocaleString(), label: "Games listed" },
        ]} />
        <Source>{`As of ${asOf(true)}. Counted from the MaxPreps game lists, with the games MaxPreps lists twice counted once, plus this season's finals. The 2003-04 season is from the school's own schedule page, which printed a W or an L and no score. No game list has been found for 2004-05 or for any season before 2003-04.`}</Source>
      </Section>
      <Section title="Find a game">
        <div className="tools">
          <Search wide value={q} onChange={setQ} label="Search every game" hint="Opponent, year or round" />
          <Pick label="Season" value={season} onChange={setSeason} options={[["all", "Every season"], ...rows.map((s) => [s.season, s.season])]} />
          <Pick label="Games" value={kind} onChange={setKind} options={[["all", "All games"], ["conf", "Conference"], ["post", "State tournament"], ["other", "Other games"]]} />
          <Pick label="Show" value={only} onChange={setOnly} options={[["all", "Wins and losses"], ["W", "Wins"], ["L", "Losses"]]} />
          <span className="label tools-count">{plural(list.length, "game")}{list.length ? `, ${recText(recordOf(list))}` : ""}</span>
        </div>
        <div className="rows">
          {shown.map((s, k) => {
            const mine = list.filter((g) => g.season === s.season);
            return (
              <Fold key={s.season + picked} title={s.season} meta={narrow ? plural(mine.length, "game") : [s.finish, s.postseason].filter(Boolean).join(". ") || plural(mine.length, "game")} end={recText(recordOf(mine))} open={narrow ? years.length <= 3 || k === 0 : k === 0}>
                <div className="rows two">
                  {mine.map((g) => (
                    <div className="row" key={g.i}>
                      <TeamMark name={g.opp} />
                      <div className="row-main">
                        <div className="row-title">{versus(g)} {g.opp}</div>
                        <div className="row-meta">{[fmtDay(g.date), g.tag].filter(Boolean).join(", ")}</div>
                      </div>
                      <div className="row-end"><Result g={g} /></div>
                    </div>
                  ))}
                </div>
                {pageOn(`season-${s.season}`) && <p className="src"><a href={`/season-${s.season}`}>The whole {s.season} season</a></p>}
              </Fold>
            );
          })}
        </div>
        {shown.length < years.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setMore(true)}>Show all {plural(years.length, "season")}</button></div>}
        {list.length === 0 && <p className="note">No game matches that.</p>}
      </Section>
      <More items={[["Every season", "/seasons"], ["Every playoff game", "/playoffs"], ["Head to head", "/rivalry"], ["Record book", "/records"], ["Championships", "/championships"]]} />
    </>
  );
}

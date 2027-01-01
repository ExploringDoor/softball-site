// One season: /season-1978-79. Every season on record has this page. From 2014-15 on it carries the
// whole game list. Older seasons carry what is on record: the league record, the division and the
// finish, the coach, every postseason game and that year's honors.
import { useState } from "react";
import { site } from "../data/site";
import { honors as allHonors } from "../data/honors";
import { firstPlace } from "../data/titles";
import { PageHead, Section, Stats, Filter, TeamMark, More, Result, PlayerName, Prose, whole } from "../shared/ui";
import { Gallery } from "../shared/photos";
import { detailFor, seasonRow, seasonsInOrder, allTitles, levelOf, recordOf, recText, outcome, isFinal, hasScore, fmtDay, versus, onRoad, plural, pageOn } from "../lib/derive";
import { gamesOf, hasList, fullFrom } from "../lib/allgames";
import { honorWords } from "../lib/players";
import { setsOfSeason, loosePhotosOf } from "../lib/photos";

const keep = (f) => (g) => f === "all" || (f === "away" && onRoad(g)) || (f === "post" && g.post) || (f === "league" && g.tag === site.leagueShort) || f === outcome(g);
const FIRST = 14; // games shown before the button

export default function SeasonPage({ id }) {
  const season = String(id).replace(/^season-/, ""), year = Number(season.slice(0, 4)) + 1;
  const [filter, setFilter] = useState("all");
  const [all, setAll] = useState(false);
  const d = detailFor(season) || {}, row = seasonRow(season) || {};
  const full = hasList(season), games = gamesOf(season);
  const printed = Number.isFinite(row.w) ? row : null, found = recordOf(games.filter(isFinal));
  const scored = games.filter(hasScore), pf = scored.reduce((a, g) => a + g.us, 0), pa = scored.reduce((a, g) => a + g.them, 0);
  const titles = allTitles.filter((t) => t.season === season), top = firstPlace.find((f) => f.season === season);
  const picks = allHonors.filter((h) => h.year === year);
  const people = [...picks.reduce((m, h) => m.set(h.name, [...(m.get(h.name) || []), h]), new Map()).entries()];
  const leaders = d.leaders || [], summary = d.summary || [], extra = d.honors || [];
  const sets = setsOfSeason(season), loose = loosePhotosOf(season);
  const list = games.filter(keep(filter)), shown = all || list.length < FIRST + 4 ? list : list.slice(0, FIRST);
  const kinds = [["all", "All"], ["W", "Wins"], ["L", "Losses"], ["league", site.leagueShort], ["away", "Away"], ["post", "Postseason"]].filter(([k]) => k === "all" || (games.some(keep(k)) && !games.every(keep(k))));
  const order = seasonsInOrder.map((s) => s.season), at = order.indexOf(season), prev = order[at - 1], next = order[at + 1];
  const numbers = [
    row.league && { n: row.league, label: "League record" },
    printed && { n: recText(printed), label: "Overall" },
    row.place && { n: row.place.replace(/^Tied /, "T").replace(" of ", "/"), label: `Place in ${row.division || "the division"}` },
    games.some((g) => g.post) && { n: recText(recordOf(games.filter((g) => g.post))), label: "Postseason" },
  ];
  return (
    <>
      <PageHead id={`season-${season}`} kicker={at >= 0 ? `Season ${at + 1} of ${order.length + 1}` : "Season"} title={`The ${season} Season`} sub={[row.finish, row.postseason].filter(Boolean).join(". ") || (row.coach ? `Head coach ${row.coach}.` : undefined)} />
      <Section>
        <Stats items={numbers} />
        <p className="season-facts">
          {row.coach && <span><b>Head coach</b> {pageOn("coaching") ? <a href="/coaching">{row.coach}</a> : row.coach}</span>}
          {row.division && <span><b>Division</b> {row.division}{row.place ? `, ${row.place.replace(/^Tied /, "tied for ")}` : ""}</span>}
          {!printed && <span><b>Overall record</b> not found</span>}
        </p>
        {titles.length > 0 && <p className="season-won">{titles.map((t) => <a key={t.key} href={`/championships#${t.key}`}>{t.year} {levelOf(t.level).label}</a>)}{top && <span>{top.what}</span>}</p>}
        {titles.length === 0 && top && <p className="season-won"><span>{top.what}</span></p>}
        {row.note && <p className="src">{whole(row.note)}.</p>}
        <Prose className="lead-in" text={summary} />
      </Section>
      <Section title={full ? "Game by game" : "Postseason, game by game"}>
        {games.length === 0 ? <p className="note">No postseason game is on record for {season}.</p> : (
          <>
            {full && kinds.length > 2 && <div className="tools"><Filter options={kinds} value={filter} onChange={setFilter} label="Show games" /></div>}
            <div className="rows two">
              {shown.map((g) => (
                <div className="row" key={g.key}>
                  {g.date ? <div className="row-date"><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { month: "short" })}</span></div> : full ? <div className="row-date" /> : null}
                  <TeamMark name={g.opp} />
                  <div className="row-main">
                    <div className="row-title">{versus(g)} {g.opp}</div>
                    {g.scorers ? <div className="row-meta">{g.scorers}</div> : null}
                    {g.post && g.tag && <div className="tag hot">{g.tag}</div>}
                  </div>
                  <div className="row-end"><Result g={g} />{!g.post && g.tag && <small>{g.tag}</small>}</div>
                </div>
              ))}
            </div>
            {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "game")}</button></div>}
          </>
        )}
        {full && scored.length > 0 && <p className="src">{plural(games.length, "game")} listed, {recText(found)}{printed && recText(found) !== recText(printed) ? ` (the printed record is ${recText(printed)})` : ""}. Scored {pf.toLocaleString()} points and allowed {pa.toLocaleString()}, an average margin of {((pf - pa) / scored.length).toFixed(1)}.</p>}
        {!full && <p className="src">Regular season results before {fullFrom()} have not been found. The league record above is from the final standings.</p>}
      </Section>
      {(people.length > 0 || extra.length > 0 || leaders.length > 0) && (
        <Section>
          <div className={people.length + extra.length > 0 && leaders.length > 0 ? "cols-even" : undefined}>
            {people.length + extra.length > 0 && (
              <div>
                <h2 className="h2 list-head">Honors in {year}</h2>
                <div className="rows">
                  {people.map(([name, rows]) => <div className="row" key={name}><div className="row-main"><div className="row-title"><PlayerName name={name} year={year} /></div><div className="row-meta">{rows.map((h) => [honorWords(h), h.by].filter(Boolean).join(", ")).join(". ")}</div></div></div>)}
                  {people.length === 0 && extra.map((h) => <div className="row" key={h.who + h.what}><div className="row-main"><div className="row-title">{h.who}</div><div className="row-meta">{h.what}</div></div></div>)}
                </div>
              </div>
            )}
            {leaders.length > 0 && (
              <div>
                <h2 className="h2 list-head">Averages in print</h2>
                <div className="rows">{leaders.map((h) => <div className="row" key={h.label + h.who}><div className="row-main"><div className="row-title"><PlayerName name={h.who} year={year} /></div><div className="row-meta">{h.label}</div></div><div className="row-end">{h.value}</div></div>)}</div>
              </div>
            )}
          </div>
        </Section>
      )}
      {(sets.length > 0 || loose.length > 0) && (
        <Section title="Pictures from the season">
          {sets.map((s) => <div className="photo-set" key={s.id}><div className="sec-head"><div><h3 className="h3">{s.title}</h3>{s.sub && <p className="row-meta">{s.sub}</p>}</div></div><Gallery photos={s.photos} first={5} /></div>)}
          {loose.length > 0 && <div className="photo-set"><Gallery photos={loose} first={5} /></div>}
        </Section>
      )}
      <More items={[prev && [`Before: ${prev}`, `/season-${prev}`], next ? [`After: ${next}`, `/season-${next}`] : [`${site.season} schedule`, "/schedule"], ["Every season", "/seasons"], ["Game finder", "/games"], ["Every playoff game", "/playoffs"]]} />
    </>
  );
}

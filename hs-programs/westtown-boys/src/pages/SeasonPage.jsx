// One season, game by game. Used for the season that just ended (Season Recap)
// and for any older season that has game data (/season-2024-25).
import { useState } from "react";
import { site } from "../data/site";
import { lastSeason } from "../data/lastSeason";
import { seasonShots } from "../data/photos";
import { PageHead, Section, Stats, Empty, Filter, TeamMark, PageFigure } from "../shared/ui";
import { detailFor, seasonRow, recordOf, seasonsWithGames, fmtDay, pageOn } from "../lib/derive";

const POST = /playoff|^FSL |^PAISAA/i;
const keep = (f) => (g) => f === "all" || (f === "home" && g.site === "H") || (f === "away" && g.site !== "H") || (f === "w" && g.us > g.them) || (f === "l" && g.us < g.them) || (f === "post" && POST.test(g.tag || ""));

function SeasonView({ season, recap }) {
  const [filter, setFilter] = useState("all");
  const d = detailFor(season) || { season, games: [], summary: [], honors: [], leaders: [] };
  const row = seasonRow(season);
  const games = d.games || [];
  // partial: the list is known to be missing games, so the season record comes from seasons.js.
  const listed = recordOf(games);
  const partial = !!d.partial && row && Number.isFinite(row.w);
  const rec = partial ? { w: row.w, l: row.l } : games.length ? listed : row && Number.isFinite(row.w) ? { w: row.w, l: row.l } : null;
  const home = recordOf(games.filter((g) => g.site === "H")), away = recordOf(games.filter((g) => g.site !== "H"));
  const pf = games.reduce((a, g) => a + g.us, 0), pa = games.reduce((a, g) => a + g.them, 0);
  // Home and away splits only when every game in the list has a known site.
  const sited = games.length > 0 && games.every((g) => g.site);
  const stats = partial ? [
    { n: `${rec.w}-${rec.l}`, label: "Season record" },
    { n: String(games.length), label: "Games listed here" },
    { n: `${listed.w}-${listed.l}`, label: "In the games listed" },
  ] : games.length ? (sited ? [
    { n: `${rec.w}-${rec.l}`, label: "Record" },
    { n: `${home.w}-${home.l}`, label: "Home" },
    { n: `${away.w}-${away.l}`, label: "Away and neutral" },
    { n: (pf / games.length).toFixed(1), label: "Points a game" },
  ] : [
    { n: `${rec.w}-${rec.l}`, label: "Record" },
    { n: (pf / games.length).toFixed(1), label: "Points a game" },
    { n: (pa / games.length).toFixed(1), label: "Allowed a game" },
    { n: String(games.length), label: "Games" },
  ]) : rec ? [{ n: `${rec.w}-${rec.l}`, label: "Record" }] : [];
  const siteWord = (g) => (g.site === "H" ? "Home" : g.site === "N" ? (g.place || "Neutral floor") : g.site === "A" ? (g.place || "Away") : "");
  const others = seasonsWithGames().filter((s) => s !== season);
  const list = games.filter(keep(filter));
  const hasPost = games.some((g) => POST.test(g.tag || ""));
  const hasTop = games.some((g) => g.top);
  return (
    <>
      <PageHead id={recap ? "lastseason" : "seasons"} kicker={recap ? "Season recap" : "Season"} title={`The ${season} Season`}
        sub={[row && row.finish, row && row.postseason].filter(Boolean).join(". ") || undefined} />
      <Section>
        {stats.length > 0 && <Stats items={stats} className={stats.length < 4 ? "two" : ""} />}
        {games.length > 0 && !partial && <p className="small muted" style={{ marginTop: 10 }}>Scored {pf.toLocaleString()} points and allowed {pa.toLocaleString()}, an average margin of {((pf - pa) / games.length).toFixed(1)} a game.</p>}
        {(d.summary || []).length > 0 && <div className="prose" style={{ marginTop: 22, maxWidth: 760 }}>{d.summary.map((p) => <p key={p}>{p}</p>)}</div>}
        <div style={{ marginTop: 26 }}><PageFigure id={recap ? "lastseason" : `season-${season}`} /></div>
      </Section>
      {((d.honors || []).length > 0 || (d.leaders || []).length > 0) && (
        <Section>
          <div className="cols-even">
            {(d.honors || []).length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Honors</h2>
                <div className="rows">{d.honors.map((h) => <div className="row" key={h.who + h.what}><div className="row-main"><div className="row-title">{h.who}</div><div className="row-meta">{h.what}</div></div></div>)}</div>
              </div>
            )}
            {(d.leaders || []).length > 0 && (
              <div>
                <h2 className="h2" style={{ marginBottom: 16 }}>Leaders</h2>
                <div className="rows">{d.leaders.map((h) => <div className="row" key={h.label}><div className="row-main"><div className="row-title">{h.who}</div><div className="row-meta">{h.label}</div></div><div className="row-end">{h.value}</div></div>)}</div>
              </div>
            )}
          </div>
        </Section>
      )}
      {seasonShots[season] && seasonShots[season].length > 0 && (
        <Section title="Photos from the season" kicker="Photo: Westtown School">
          <div className="md-set">
            {seasonShots[season].map((p) => <a href={pageOn("photos") ? "/photos" : "/"} key={p.src}><img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" /></a>)}
          </div>
        </Section>
      )}
      <Section title="Game by game">
        {games.length === 0 ? (
          <Empty title="Game results post here">No game by game results have been found for {season} yet.{rec ? ` The final record was ${rec.w}-${rec.l}.` : ""}</Empty>
        ) : (
          <>
            <div className="tools"><Filter options={[["all", "All"], ...(sited ? [["home", "Home"], ["away", "Away"]] : []), ["w", "Wins"], ["l", "Losses"], ...(hasPost ? [["post", "Postseason"]] : [])]} value={filter} onChange={setFilter} label="Show games" /></div>
            <div className="rows">
              {list.map((g, gi) => {
                const win = g.us > g.them;
                return (
                  <div className="row" key={g.date + g.opp + gi}>
                    <div className="row-date"><span>{fmtDay(g.date, { month: "short" })}</span><b>{fmtDay(g.date, { day: "numeric" })}</b></div>
                    <TeamMark name={g.opp} />
                    <div className="row-main">
                      <div className="row-title">{g.site === "A" ? "at " : g.site ? "vs " : ""}{g.opp}</div>
                      <div className="row-meta">{[siteWord(g), hasTop && g.top ? g.top : ""].filter(Boolean).join(". ")}{g.tag && <> <span className={`tag${POST.test(g.tag) ? " hot" : ""}`}>{g.tag}</span></>}</div>
                    </div>
                    <div className="row-end res"><span className={win ? "w" : "l"}>{win ? "W" : "L"} {g.us}-{g.them}{g.ot ? (g.ot > 1 ? ` (${g.ot}OT)` : " (OT)") : ""}</span></div>
                  </div>
                );
              })}
            </div>
            {list.length === 0 && <p className="note">No games match that filter.</p>}
          </>
        )}
        <div className="btn-row">
          {others.slice(0, 3).map((s) => <a className="btn btn-line" key={s} href={s === lastSeason.season && pageOn("lastseason") ? "/lastseason" : `/season-${s}`}>{s}</a>)}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
          {recap && pageOn("schedule") && <a className="btn" href="/schedule">{site.season} schedule</a>}
        </div>
      </Section>
    </>
  );
}

export const LastSeasonPage = () => <SeasonView season={lastSeason.season} recap />;
export const SeasonPage = ({ id }) => <SeasonView season={String(id).replace(/^season-/, "")} />;

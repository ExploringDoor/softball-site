// Every Baltimore Catholic League regular season game since the league began in 1971-72: pick an
// opponent and read the whole series, or narrow it by coach, decade, site and result. The rows come
// from seasons.js, lastSeason.js and this season's schedule (src/lib/program.js).
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Stats, Pick, Search, Filter, Result, TeamMark, Source, More } from "../shared/ui";
import { recordOf, recText, fmtDay, plural, slug, pageOn } from "../lib/derive";
import { leagueGames, leagueSeries } from "../lib/program";

const FIRST = 40; // rows shown before the button
const decadeOf = (g) => `${Math.floor(Number(g.season.slice(0, 4)) / 10) * 10}s`;
const fromHash = (opps) => { const h = decodeURIComponent(window.location.hash.slice(1)); return opps.find((o) => slug(o) === h) || "all"; };

export default function GamesPage() {
  const games = leagueGames(), series = leagueSeries(games), opps = series.map((s) => s.opp);
  const coaches = [...new Set(games.map((g) => g.coach).filter(Boolean))], decades = [...new Set(games.map(decadeOf))];
  const [opp, setOpp] = useState(() => fromHash(opps));
  const [coach, setCoach] = useState("all");
  const [decade, setDecade] = useState("all");
  const [where, setWhere] = useState("all");
  const [res, setRes] = useState("all");
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  useEffect(() => {
    const onHash = () => setOpp(fromHash(opps));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const needle = q.trim().toLowerCase();
  const list = games.filter((g) => (opp === "all" || g.opp === opp) && (coach === "all" || g.coach === coach) && (decade === "all" || decadeOf(g) === decade)
    && (where === "all" || g.site === where) && (res === "all" || (res === "W") === (g.us > g.them))
    && (!needle || `${g.opp} ${g.season} ${fmtDay(g.date)} ${g.us}-${g.them}`.toLowerCase().includes(needle)));
  const rec = recordOf(list), home = recordOf(list.filter((g) => g.site === "H")), away = recordOf(list.filter((g) => g.site === "A"));
  const picked = [opp, coach, decade, where, res, needle].join("|"), whole = picked === "all|all|all|all|all|";
  const narrowBy = [opp, coach, decade, where, res].filter((v) => v !== "all").length + (needle ? 1 : 0);
  const shown = all || list.length < FIRST + 10 ? list : list.slice(0, FIRST);
  const first = games[games.length - 1], one = opp !== "all" ? series.find((s) => s.opp === opp) : null;
  const pts = list.reduce((a, g) => a + g.us, 0), opPts = list.reduce((a, g) => a + g.them, 0);
  return (
    <>
      <PageHead id="games" kicker="History" title={`Every ${site.leagueShort} Game`} sub={`${plural(games.length, "regular season game")} in the ${site.league}, from ${first.season} to ${games[0].season}. Pick an opponent and read the whole series.`} />
      <Section>
        {/* The big number is the league's own total with this season's finals on top. Everything counted from
            the rows (one opponent, home and away, points) is a small line that says so. */}
        {whole && <Stats items={[{ n: recText(rec), label: `All league games, through ${fmtDay(games[0].date)}` }]} />}
        {list.length > 0 && <p className="src">{whole ? "Counted from the games below: " : `${recText(rec)} ${one && narrowBy === 1 ? `against ${one.opp}` : "in the games shown"}, counted from the rows below, through ${fmtDay(list[0].date)}. `}{[home.w + home.l > 0 && where === "all" && `${recText(home)} at home`, away.w + away.l > 0 && where === "all" && `${recText(away)} on the road`, `${(pts / list.length).toFixed(1)} points a game`, `${(opPts / list.length).toFixed(1)} allowed`].filter(Boolean).join(", ")}.</p>}
        {one && <p className="src">{one.opp} was a league opponent from {one.first} to {one.last === site.season ? "today" : one.last}. Tournament games are on the playoff page and are not counted here.</p>}
      </Section>
      <Section title={one ? `${site.schoolShort} against ${one.opp}` : "Game by game"}>
        {/* A link such as /games#calvert-hall opens this list with that opponent picked. */}
        {opps.map((o) => <span id={slug(o)} key={o} />)}
        <div className="tools">
          <Pick label="Opponent" value={opp} onChange={(v) => { setOpp(v); setAll(false); }} options={[["all", "Every opponent"], ...series.map((s) => [s.opp, `${s.opp} (${recText(s)})`])]} />
          <Pick label="Coach" value={coach} onChange={setCoach} options={[["all", "All"], ...coaches.map((c) => [c, c])]} />
          <Pick label="Decade" value={decade} onChange={setDecade} options={[["all", "All"], ...decades.map((d) => [d, d])]} />
          <Pick label="Result" value={res} onChange={setRes} options={[["all", "Wins and losses"], ["W", "Wins"], ["L", "Losses"]]} />
          <Filter options={[["all", "All"], ["H", "Home"], ["A", "Away"]]} value={where} onChange={setWhere} label="Home or away" />
          <Search value={q} onChange={setQ} label="Search the league games" hint="Opponent, season or score" />
          <span className="label tools-count">{plural(list.length, "game")}{list.length ? `, ${recText(rec)}` : ""}</span>
        </div>
        {list.length === 0 ? <p className="note">No league game matches that.</p> : (
          <div className="rows two">
            {shown.map((g) => (
              <div className="row" key={g.date + g.opp}>
                <div className="row-date"><b>{fmtDay(g.date, { day: "numeric" })}</b><span>{fmtDay(g.date, { month: "short" })}</span></div>
                <TeamMark name={g.opp} />
                <div className="row-main">
                  <div className="row-title">{g.site === "A" ? "at" : "vs"} {g.opp}</div>
                  <div className="row-meta">{pageOn(`season-${g.season}`) ? <a href={`/season-${g.season}`}>{g.season}</a> : g.season}{g.coach ? `, ${g.coach}` : ""}</div>
                </div>
                <div className="row-end"><Result g={g} /></div>
              </div>
            ))}
          </div>
        )}
        {shown.length < list.length && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>Show all {plural(list.length, "game")}</button></div>}
        <Source>Dates, sites and scores from the regular season history in the Baltimore Catholic League record book, which lists every league game since 1971-72. This season's games are added from the schedule as they are played.</Source>
      </Section>
      <More items={[["Head to head", "/rivalry"], ["Every playoff game", "/playoffs"], ["Every season", "/seasons"], ["Championships", "/championships"]]} />
    </>
  );
}

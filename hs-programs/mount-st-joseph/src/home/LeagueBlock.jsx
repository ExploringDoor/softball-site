// A home page block of this program's own: the record against every Baltimore Catholic League opponent,
// as the league's record book prints each series (all games, tournament games included, src/data/rivalry.js).
// The regular season total is the league's printed total with this season's finals on top, in the small line.
import { site } from "../data/site";
import { series } from "../data/rivalry";
import { Section, SmallLink, Source } from "../shared/ui";
import { recText, recordOf, fmtDay } from "../lib/derive";
import { leagueGames } from "../lib/program";

export default function LeagueBlock({ className }) {
  const games = leagueGames(), all = recordOf(games);
  const rows = series.filter((s) => Number.isFinite(s.w) && Number.isFinite(s.l)).sort((a, b) => b.w + b.l - (a.w + a.l));
  if (!rows.length) return null;
  const first = games.length ? games[games.length - 1].season : "";
  return (
    <Section className={className} kicker={`All games${first ? `, ${first}` : ""} through 2025-26`} title={`Against the ${site.leagueShort}`} aside={games.length > 0 && <SmallLink to="/games">All {games.length.toLocaleString()} league games</SmallLink>}>
      <div className="series-grid">
        {rows.map((r) => (
          <a className="series-row" href="/rivalry" key={r.opp}>
            <b>{r.opp}</b>
            <span>{recText(r)}</span>
            <i aria-hidden="true"><em style={{ "--p": r.w / (r.w + r.l) }} /></i>
          </a>
        ))}
      </div>
      <Source>{`Series records as the league's record book prints them, tournament games included.${games.length ? ` In ${site.leagueShort} regular season games the ${site.mascot} are ${recText(all)} through ${fmtDay(games[0].date, { month: "long", day: "numeric", year: "numeric" })}.` : ""}`}</Source>
    </Section>
  );
}

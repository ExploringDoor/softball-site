// POINTS, GAME BY GAME: what the school's own game stories print for each player this season.
// Nobody publishes season averages, so there are no leaders to rank: this is the honest table.
// Rows are players with at least one printed total, columns are this season's finals.
import { site } from "../data/site";
import { Section, SmallLink, Source } from "../shared/ui";
import { finals, outcome, fmt, fmtDay, pageOn } from "../lib/derive";
import { playerPages } from "../lib/players";

const dayOfGame = (g) => g.iso.slice(0, 10);
const initial = (name) => name.replace(/^(\S)\S*\s+/, "$1. ");

export default function ScoringBoard({ className, title = "Points, game by game", kicker = `${site.season}, from the school's game stories`, link = true }) {
  const games = finals();
  const rows = playerPages().map((p) => {
    const by = Object.fromEntries(p.log.filter((g) => Number.isFinite(g.pts)).map((g) => [g.date, g.pts]));
    return { p, by, sum: Object.values(by).reduce((a, b) => a + b, 0), n: Object.keys(by).length };
  }).filter((r) => r.n > 0).sort((a, b) => b.sum - a.sum || a.p.name.localeCompare(b.p.name));
  if (!pageOn("roster") || !games.length || !rows.length) return null;
  const silent = games.filter((g) => !rows.some((r) => dayOfGame(g) in r.by));
  const through = rows.map((r) => r.p.through).filter(Boolean).sort().slice(-1)[0];
  return (
    <Section className={className} kicker={kicker} title={title} aside={link ? <SmallLink to="/roster">Full roster</SmallLink> : null}>
      <div className="tbl-wrap">
        <table className="tbl points">
          <thead>
            <tr>
              <th>Player</th>
              {games.map((g) => <th className="num" key={g.iso} title={`${g.opp}, ${g.result.us}-${g.result.them}`}><span>{fmt(g.iso, { month: "numeric", day: "numeric" })}</span><i className={{ W: "win", L: "loss", T: "tie" }[outcome(g)]}>{outcome(g)}</i></th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, by }) => (
              <tr key={p.slug}>
                <td className="strong"><a href={p.path}><span className="full">{p.name}</span><span className="short">{initial(p.name)}</span></a></td>
                {games.map((g) => <td className="num" key={g.iso}>{dayOfGame(g) in by ? by[dayOfGame(g)] : <span className="none" aria-label="not printed">·</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Source>{`A dot means the story did not print that player's points, not that he did not score.${silent.length ? ` The ${silent.length === 1 ? "story" : "stories"} of ${silent.map((g) => `${fmt(g.iso, { month: "long", day: "numeric" })} (${g.opp})`).join(" and ")} ${silent.length === 1 ? "names" : "name"} no scorers.` : ""}${through ? ` Through ${fmtDay(through)}.` : ""} Tap a name for every line printed about that player.`}</Source>
    </Section>
  );
}

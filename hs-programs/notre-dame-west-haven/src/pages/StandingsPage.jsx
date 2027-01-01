// League standings, copied from the league with the date it was checked.
import { site } from "../data/site";
import { standings } from "../data/standings";
import { PageHead, Section, Empty, Buttons, Source, More } from "../shared/ui";
import { fmtDay } from "../lib/derive";

const share = (w, l) => (Number.isFinite(w) ? w / Math.max(1, w + l) : -1);
const NONE = <span className="none">n/a</span>;

export default function StandingsPage() {
  const groups = (standings.groups || []).filter((g) => g.teams && g.teams.length);
  // A column nobody has a number for does not show.
  const has = (key) => groups.some((g) => g.teams.some((t) => Number.isFinite(t[key])));
  const league = has("cw"), overall = has("w");
  return (
    <>
      <PageHead id="standings" kicker={site.season} title="Standings" sub={site.league} />
      <Section>
        {groups.length === 0 ? <Empty title="Standings post here">The {site.league || "league"} table will be listed once league play begins.</Empty> : groups.map((g) => (
          <div key={g.name || "league"} className="month">
            {g.name && <h2 className="h2">{g.name}</h2>}
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Team</th>{league && <><th className="num">{site.leagueShort || "League"}</th><th className="num">Pct.</th></>}{overall && <th className="num">Overall</th>}</tr></thead>
                <tbody>
                  {[...g.teams].sort((a, b) => share(b.cw, b.cl) - share(a.cw, a.cl) || (b.cw || 0) - (a.cw || 0) || share(b.w, b.l) - share(a.w, a.l) || (b.w || 0) - (a.w || 0)).map((t) => (
                    <tr key={t.team} className={t.us ? "us" : ""}>
                      <td className="strong">{t.team}</td>
                      {league && <><td className="num">{Number.isFinite(t.cw) ? `${t.cw}-${t.cl}` : NONE}</td><td className="num">{t.cw + t.cl > 0 ? share(t.cw, t.cl).toFixed(3).replace(/^0/, "") : NONE}</td></>}
                      {overall && <td className="num">{Number.isFinite(t.w) ? `${t.w}-${t.l}` : NONE}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {groups.length > 0 && <Source>{[standings.source, standings.asOf && `As of ${fmtDay(standings.asOf)}.`].filter(Boolean).join(" ")}</Source>}
        <Buttons plain items={[["The league's table", standings.sourceUrl]]} />
      </Section>
      <More items={[["Schedule", "/schedule"], ["Roster", "/roster"], ["Season by season", "/seasons"], ["Championships", "/championships"]]} />
    </>
  );
}

// League standings, copied from the league with the date it was checked.
import { site } from "../data/site";
import { standings } from "../data/standings";
import { PageHead, Section, Empty } from "../shared/ui";
import { fmtDay, pageOn } from "../lib/derive";

const pct = (w, l) => (w + l ? (w / (w + l)).toFixed(3).replace(/^0/, "") : ".000");

export default function StandingsPage() {
  const groups = (standings.groups || []).filter((g) => g.teams && g.teams.length);
  return (
    <>
      <PageHead id="standings" kicker={site.season} title="Standings" sub={site.league} />
      <Section>
        {groups.length === 0 ? <Empty title="Standings post here">The {site.league} table will be listed once league play begins.</Empty> : groups.map((g) => (
          <div key={g.name} className="month">
            <h2 className="h2">{g.name}</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Team</th><th className="num">{site.leagueShort || "League"}</th><th className="num">Pct.</th><th className="num">Overall</th></tr></thead>
                <tbody>
                  {[...g.teams].sort((a, b) => b.cw / Math.max(1, b.cw + b.cl) - a.cw / Math.max(1, a.cw + a.cl) || b.cw - a.cw || b.w - a.w).map((t) => (
                    <tr key={t.team} className={t.us ? "us" : ""}><td className="strong">{t.team}</td><td className="num">{t.cw}-{t.cl}</td><td className="num">{pct(t.cw, t.cl)}</td><td className="num">{t.w}-{t.l}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {groups.length > 0 && <p className="small muted" style={{ marginTop: 12 }}>{standings.source} As of {fmtDay(standings.asOf)}.{standings.sourceUrl && <> <a href={standings.sourceUrl} target="_blank" rel="noopener noreferrer">Source</a></>}</p>}
        <div className="btn-row">{pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}</div>
      </Section>
    </>
  );
}

// Every postseason game on file: Catholic League playoffs since 1920, city title
// games, District 12 finals and the PIAA tournament. Search and filter in place.
import { useMemo, useState } from "react";
import { site } from "../data/site";
import { postseason } from "../data/playoffs";
import { PageHead, Section, Stats, Filter } from "../shared/ui";
import { fmtDay, hasGames, pageOn } from "../lib/derive";
import { lastSeason } from "../data/lastSeason";

const won = (g) => g.us > g.them;
const rec = (list) => list.reduce((a, g) => (won(g) ? { ...a, w: a.w + 1 } : { ...a, l: a.l + 1 }), { w: 0, l: 0 });
const txt = (r) => `${r.w}-${r.l}`;
const decadeOf = (g) => `${Math.floor(g.year / 10) * 10}s`;
const isFinal = (g) => /final$|first place|title game/i.test(g.round) && !/quarter|semi/i.test(g.round);
const COMPS = [["all", "All"], ["Catholic League", "Catholic League"], ["PIAA", "PIAA"], ["District 12", "District 12"], ["City title", "City title"]];

export default function PlayoffsPage() {
  const [comp, setComp] = useState("all");
  const [res, setRes] = useState("all");
  const [decade, setDecade] = useState("all");
  const [finals, setFinals] = useState(false);
  const [q, setQ] = useState("");
  const decades = useMemo(() => [...new Set(postseason.map(decadeOf))].sort().reverse(), []);
  const league = postseason.filter((g) => g.comp === "Catholic League");
  const needle = q.trim().toLowerCase();
  const list = postseason
    .filter((g) => (comp === "all" || g.comp === comp) && (res === "all" || (res === "w") === won(g)) && (decade === "all" || decadeOf(g) === decade) && (!finals || isFinal(g)) && (!needle || `${g.opp} ${g.year} ${g.round} ${g.place || ""}`.toLowerCase().includes(needle)))
    .map((g, i) => ({ ...g, i }))
    .sort((a, b) => b.year - a.year || a.i - b.i);
  const shown = rec(list);
  const href = (g) => (!pageOn("seasons") || !hasGames(g.season) ? "" : g.season === lastSeason.season && pageOn("lastseason") ? "/lastseason" : `/season-${g.season}`);
  return (
    <>
      <PageHead id="playoffs" kicker="History" title="Every Playoff Game" sub={`${postseason.length} postseason games on file for the ${site.mascot}: every Catholic League playoff game since the league began in 1920, the city title games, the District 12 finals and every PIAA tournament game.`} />
      <Section>
        <Stats items={[
          { n: txt(rec(league)), label: "Catholic League playoffs, 1920 to 2026" },
          { n: txt(rec(league.filter(isFinal))), label: "League title games" },
          { n: txt(rec(postseason.filter((g) => g.comp === "PIAA"))), label: "PIAA tournament, 2009 to 2025" },
          { n: txt(rec(postseason.filter((g) => g.comp === "District 12"))), label: "District 12 finals" },
        ]} />
        <p className="small muted" style={{ marginTop: 10 }}>Eight of the 34 league titles, in the 1920s and 1930s, were won on regular season record with no playoff. The score shown first is always Roman's.</p>
      </Section>
      <Section>
        <div className="tools">
          <Filter options={COMPS} value={comp} onChange={setComp} label="Competition" />
        </div>
        <div className="tools">
          <input className="input search wide" type="search" placeholder="Search an opponent, a year or a round" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the playoff games" />
          <label className="pick"><span>Decade</span>
            <select value={decade} onChange={(e) => setDecade(e.target.value)}><option value="all">All decades</option>{decades.map((d) => <option key={d} value={d}>{d}</option>)}</select>
          </label>
          <label className="pick"><span>Result</span>
            <select value={res} onChange={(e) => setRes(e.target.value)}><option value="all">Wins and losses</option><option value="w">Wins</option><option value="l">Losses</option></select>
          </label>
          <label className="pick"><span>Round</span>
            <select value={finals ? "finals" : "all"} onChange={(e) => setFinals(e.target.value === "finals")}><option value="all">Every round</option><option value="finals">Title games only</option></select>
          </label>
          <span className="label tools-count">{list.length} {list.length === 1 ? "game" : "games"}{list.length ? `, ${txt(shown)}` : ""}</span>
        </div>
        <div className="tbl-wrap">
          <table className="tbl ledger">
            <thead><tr><th>Year</th><th>Opponent and round</th><th className="num">Result</th><th>Where and when</th></tr></thead>
            <tbody>
              {list.map((g) => {
                const h = href(g);
                return (
                  <tr key={g.i}>
                    <td className="strong">{h ? <a href={h}>{g.year}</a> : g.year}</td>
                    <td style={{ whiteSpace: "normal" }}>
                      <b className="ledger-opp">{g.opp}</b>
                      <span className="ledger-round">{g.comp === "City title" ? "City title game" : `${g.comp}${g.cls ? ` ${g.cls}` : ""}, ${g.round.toLowerCase()}`}{isFinal(g) && won(g) ? <> <span className="tag hot">Title</span></> : null}</span>
                      {(g.place || g.date) && <span className="ledger-round ledger-where">{[g.place, g.date ? fmtDay(g.date) : ""].filter(Boolean).join(", ")}</span>}
                    </td>
                    <td className="num res"><span className={won(g) ? "w" : "l"}>{won(g) ? "W" : "L"} {g.us}-{g.them}{g.ot ? (g.ot > 1 ? ` (${g.ot}OT)` : " (OT)") : ""}</span></td>
                    <td className="muted">{[g.place, g.date ? fmtDay(g.date) : ""].filter(Boolean).join(", ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No games match those filters.</p>}
        <p className="small muted" style={{ marginTop: 12 }}>A linked year opens that season's page. Games through 2022 are from Ted Silary's Catholic League score files; later games are from the season schedules. Exact dates are shown where a game story gives one.</p>
        <div className="btn-row">
          {pageOn("championships") && <a className="btn" href="/championships">Championships</a>}
          {pageOn("rivalry") && <a className="btn btn-line" href="/rivalry">Playoff head to head</a>}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
        </div>
      </Section>
    </>
  );
}

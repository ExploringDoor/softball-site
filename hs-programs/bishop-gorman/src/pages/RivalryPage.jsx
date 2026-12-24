// Head to head: the rivalry on top, then the all time record against everyone.
import { useState } from "react";
import { site } from "../data/site";
import { series, seriesScope } from "../data/rivalry";
import { PageHead, Section, TeamMark } from "../shared/ui";
import { fmtDay, allGames, fmt, fmtTime, versus } from "../lib/derive";

const pct = (s) => (s.w + s.l ? s.w / (s.w + s.l) : 0);

export default function RivalryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("games");
  const rivals = series.filter((s) => s.rival);
  const list = series.filter((s) => !q || s.opp.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "games" ? b.w + b.l - (a.w + a.l) : sort === "pct" ? pct(b) - pct(a) : a.opp.localeCompare(b.opp)));
  const nextVs = (opp) => allGames.find((g) => g.opp === opp && !g.result);
  return (
    <>
      <PageHead id="rivalry" kicker="History" title="Rivals and Head to Head" sub={`The ${site.mascot} against the teams they see most, counted game by game since 2005-06.`} />
      {rivals.map((r) => {
        const nx = nextVs(r.opp);
        return (
          <section className="section band" key={r.opp}>
            <div className="wrap">
              <div className="kicker">{r.name || "The rivalry"}</div>
              <div className="versus">
                <div className="versus-side"><TeamMark name={site.schoolShort} size="lg" /><b>{r.w}</b><span>{site.schoolShort}</span></div>
                <div className="versus-mid">{r.scope || (r.first ? `Since ${r.first}` : "All time")}<i>{r.w + r.l} games</i></div>
                <div className="versus-side"><TeamMark name={r.opp} size="lg" /><b>{r.l}</b><span>{r.opp}</span></div>
              </div>
              {r.note && <p className="lede" style={{ marginTop: 18, maxWidth: 720 }}>{r.note}</p>}
              {nx && <p className="note" style={{ background: "rgba(0,0,0,.25)" }}>Next meeting: {fmt(nx.iso, { weekday: "long", month: "long", day: "numeric" })}, {nx.tbd ? "time TBA" : fmtTime(nx.iso)}, {versus(nx)} {nx.opp}.</p>}
              {(r.meetings || []).length > 0 && (
                <div className="rows" style={{ marginTop: 22 }}>
                  {r.meetings.map((m) => (
                    <div className="row" key={m.date}>
                      <div className="row-main"><div className="row-title">{fmtDay(m.date)}</div><div className="row-meta">{m.site === "H" ? "Home" : m.site === "N" ? "Neutral" : m.site === "A" ? "Away" : ""}{m.tag ? <span className="tag hot" style={{ marginLeft: m.site === "A" ? 8 : 0 }}>{m.tag}</span> : null}</div></div>
                      <div className="row-end"><span className={m.us > m.them ? "w" : "l"}>{m.us > m.them ? "W" : "L"} {m.us}-{m.them}{m.ot ? (m.ot > 1 ? ` (${m.ot}OT)` : " (OT)") : ""}</span></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
      <Section title="League and playoff games">
        {seriesScope && <p className="small muted" style={{ marginBottom: 14, maxWidth: 760 }}>{seriesScope}</p>}
        <div className="tools">
          <input className="input search" type="search" placeholder="Search an opponent" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search an opponent" />
          <label className="pick"><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="games">Most games</option><option value="pct">Best record</option><option value="name">Name</option></select></label>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Opponent</th><th className="num">W</th><th className="num">L</th><th className="num">Pct.</th><th className="num">First counted</th></tr></thead>
            <tbody>
              {list.map((s) => <tr key={s.opp}><td className="strong">{s.opp}</td><td className="num">{s.w}</td><td className="num">{s.l}</td><td className="num">{pct(s).toFixed(3).replace(/^0/, "")}</td><td className="num">{s.first || ""}</td></tr>)}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No opponent matches "{q}".</p>}
      </Section>
    </>
  );
}

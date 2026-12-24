// Playoff head to head: every Catholic League playoff game by opponent. The three
// rivalries sit on top with every meeting, then the record against everyone.
import { useState } from "react";
import { site } from "../data/site";
import { series, playoffTotal } from "../data/rivalry";
import { PageHead, Section, Stats, TeamMark } from "../shared/ui";
import { allGames, fmt, fmtTime, versus, pageOn } from "../lib/derive";

const pct = (s) => (s.w + s.l ? s.w / (s.w + s.l) : 0);
const games = series.reduce((a, s) => a + s.w + s.l, 0);

export default function RivalryPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("games");
  const [open, setOpen] = useState("");
  const rivals = series.filter((s) => s.rival).sort((a, b) => (a.order || 0) - (b.order || 0));
  const list = series.filter((s) => !q || s.opp.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "games" ? b.w + b.l - (a.w + a.l) : sort === "pct" ? pct(b) - pct(a) || b.w - a.w : a.opp.localeCompare(b.opp)));
  const nextVs = (opp) => allGames.find((g) => g.opp === opp && !g.result);
  const finals = series.reduce((a, s) => a + (s.meetings || []).filter((m) => m.round === "Final").length, 0);
  return (
    <>
      <PageHead id="rivalry" kicker="History" title="Playoff Head to Head" sub={`Every Catholic League playoff game the ${site.mascot} have played, by opponent, from 1958 to 2026.`} />
      <Section>
        <Stats items={[
          { n: String(games), label: "League playoff games" },
          { n: `${playoffTotal.w}-${playoffTotal.l}`, label: "Record in them" },
          { n: String(finals), label: "Finals" },
          { n: String(series.length), label: "Opponents" },
        ]} />
        <p className="small muted" style={{ marginTop: 10 }}>1958 through 2019 from Ted Silary's list of every Catholic League playoff score, plus the 2024, 2025 and 2026 playoffs. Schools are named as they were at the time. Regular season games are not counted here.</p>
      </Section>
      {rivals.map((r) => {
        const nx = nextVs(r.opp);
        return (
          <section className="section band" key={r.opp}>
            <div className="wrap">
              <div className="kicker">{r.name || "The rivalry"}</div>
              <div className="versus">
                <div className="versus-side"><TeamMark name={site.schoolShort} size="lg" /><b>{r.w}</b><span>{site.schoolShort}</span></div>
                <div className="versus-mid">League playoff games<i>{r.w + r.l} since {r.first}</i></div>
                <div className="versus-side"><TeamMark name={r.opp} size="lg" /><b>{r.l}</b><span>{r.opp}</span></div>
              </div>
              {r.note && <p className="lede" style={{ marginTop: 18, maxWidth: 760 }}>{r.note}</p>}
              {nx && <p className="note" style={{ background: "rgba(0,0,0,.25)" }}>Next meeting: {fmt(nx.iso, { weekday: "long", month: "long", day: "numeric" })}, {nx.tbd ? "time TBA" : fmtTime(nx.iso)}, {versus(nx)} {nx.opp}.</p>}
              <div className="rows" style={{ marginTop: 22 }}>
                {(r.meetings || []).map((m) => (
                  <div className="row" key={m.year + m.round}>
                    <div className="row-date" style={{ width: 76 }}><b style={{ fontSize: 30 }}>{m.year}</b></div>
                    <div className="row-main"><div className="row-meta" style={{ color: "var(--ink)", fontSize: 16 }}>{m.round}</div></div>
                    <div className="row-end"><span className={m.us > m.them ? "w" : "l"}>{m.us > m.them ? "W" : "L"} {m.us}-{m.them}{m.ot ? ` (${m.ot})` : ""}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <Section title="Against everyone">
        <div className="tools">
          <input className="input search" type="search" placeholder="Search an opponent" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search an opponent" />
          <label className="pick"><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="games">Most games</option><option value="pct">Best record</option><option value="name">Name</option></select></label>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Opponent</th><th className="num">W</th><th className="num">L</th><th className="num">Pct.</th><th className="num">First met</th><th>Games</th></tr></thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.opp}>
                  <td className="strong">{s.opp}</td><td className="num">{s.w}</td><td className="num">{s.l}</td><td className="num">{pct(s).toFixed(3).replace(/^0/, "")}</td><td className="num">{s.first || ""}</td>
                  <td>
                    {open === s.opp
                      ? <span className="muted">{(s.meetings || []).map((m) => `${m.year} ${m.round} ${m.us > m.them ? "W" : "L"} ${m.us}-${m.them}${m.ot ? ` (${m.ot})` : ""}`).join(", ")}</span>
                      : <button type="button" className="btn btn-line btn-sm" style={{ minHeight: 32 }} onClick={() => setOpen(s.opp)}>Show {s.w + s.l}</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {list.length === 0 && <p className="note">No opponent matches "{q}".</p>}
        <div className="btn-row">
          {pageOn("championships") && <a className="btn btn-line" href="/championships">Championships</a>}
          {pageOn("seasons") && <a className="btn btn-line" href="/seasons">Every season</a>}
        </div>
      </Section>
    </>
  );
}

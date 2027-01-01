// "What this page shows once the managers keep stats": one made up player from
// src/data/statsDemo.js, read from the same simulated season as the stats page, so
// every total adds up. Never the real player's name on these numbers. Six numbers and a
// button for the rest. brief: one line without numbers, for a player with a log of his own.
import { useMemo, useState } from "react";
import { statsDemo } from "../data/statsDemo";
import { Section, Stats, Sample, Buttons } from "./ui";
import { linkOn } from "../lib/derive";
import { buildSample, fgm, fga, reb, pctOf } from "../lib/statsSim";

const signed = (n) => (n > 0 ? `+${n}` : String(n));
// A sample player who plays the same spot as the real one.
const ROLE = { G: "guard", F: "forward", C: "big" };

export default function SamplePlayer({ pos = "", className = "paper", brief = false }) {
  if (!brief) return <Panel pos={pos} className={className} />;
  return linkOn("/stats") && (
    <Section className={className}>
      <p className="lede">Once the managers keep stats, this page adds shooting, hustle plays and plus minus for every game. <a href="/stats">See how they keep them</a></p>
    </Section>
  );
}

function Panel({ pos, className }) {
  const D = useMemo(() => buildSample(statsDemo), []);
  const [open, setOpen] = useState(false);
  const i = Math.max(0, statsDemo.players.findIndex((p) => p.role === ROLE[String(pos).toUpperCase().replace(/^[PS](?=[GF])/, "")[0]]));
  const p = D.season.players[i], t = p.t, one = (n) => (Math.round((n / (p.gp || 1)) * 10) / 10).toFixed(1);
  const lines = D.games.map((g) => ({ g, s: g.count.us[i] })).filter((x) => x.s.sec > 0);
  const best = lines.reduce((a, x) => (x.s.pts > a.s.pts ? x : a), lines[0]);
  const made = (m, a) => `${m} of ${a}, ${pctOf(m, a)}%`;
  return (
    <Section className={`sample-player ${className}`} title="What this page shows once the managers keep stats" aside={<Sample />}>
      <p className="src list-head">No. {p.num} {p.name} is not a real player. Every number here is made up to show the layout. Per game:</p>
      <Stats className="compact" items={[
        { n: one(t.pts), label: "Points" }, { n: one(reb(t)), label: "Rebounds" }, { n: one(t.ast), label: "Assists" },
        { n: one(t.stl), label: "Steals" }, { n: one(p.min), label: "Minutes" }, { n: one(t.def + t.fb + t.chg), label: "Hustle plays" },
      ]} />
      {open && (
        <div className="cols" style={{ marginTop: 28 }}>
          <div className="log">
            <h3 className="h3">Last five games</h3>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Game</th>{["PTS", "REB", "AST", "STL", "+/-"].map((h) => <th className="num" key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {lines.slice(-5).reverse().map(({ g, s }) => (
                    <tr key={g.n}>
                      <td><b>{g.home ? "vs" : "at"} {g.opp}</b><small>{g.win ? "W" : "L"} {g.score.us}-{g.score.them}</small></td>
                      {[s.pts, reb(s), s.ast, s.stl, signed(s.pm)].map((n, k) => <td className="num" key={k}>{n}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="src">Season high: {best.s.pts} points against {best.g.opp}.</p>
          </div>
          <div>
            <h3 className="h3">Shooting and hustle</h3>
            <dl className="deflist">
              {[["Field goals", made(fgm(t), fga(t))], ["Three pointers", made(t.m3, t.a3)], ["Free throws", made(t.ftm, t.fta)], ["Deflections", t.def], ["Floor burns", t.fb], ["Charges taken", t.chg]]
                .map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </div>
      )}
      {open
        ? <Buttons items={[["See how the managers keep it", "/stats"]]} />
        : <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setOpen(true)}>See the whole sample</button></div>}
    </Section>
  );
}

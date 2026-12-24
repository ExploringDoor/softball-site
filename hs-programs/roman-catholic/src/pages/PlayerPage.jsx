// One current player: the real bio, every published number, the team's results
// so far, and a labelled sample of what the page holds once the managers keep stats.
// Real numbers and made up numbers never share a name: the sample sheet uses a
// made up player from the stats demo.
import { site } from "../data/site";
import { roster, statsSource } from "../data/roster";
import { statsDemo } from "../data/statsDemo";
import { PageHead, Section, Stats, Sample, Face } from "../shared/ui";
import { allGames, counts, isWin, versus, fmt, fmtDay, scoreText, pageOn } from "../lib/derive";

const CLASS = { "Sr.": "Senior", "Jr.": "Junior", "So.": "Sophomore", "Fr.": "Freshman" };
// Made up numbers for the sample panel. They belong to no real player.
const DEMO = {
  line: [["11.8", "Points"], ["3.4", "Rebounds"], ["4.1", "Assists"], ["1.9", "Steals"]],
  last: [["W 61-52", 14, 4, 5, "+9"], ["L 48-55", 9, 2, 3, "-4"], ["W 70-58", 17, 3, 6, "+12"], ["W 57-49", 8, 5, 4, "+6"], ["W 66-60", 13, 3, 2, "+3"]],
  shoot: [["46%", "Field goals"], ["36%", "Threes"], ["78%", "Free throws"]],
  hustle: [["21", "Deflections"], ["7", "Floor burns"], ["3", "Charges taken"], ["+31", "Plus/minus"]],
};

export default function PlayerPage({ id }) {
  const p = roster.find((r) => r.slug === String(id).slice(7));
  if (!p) return null;
  const box = p.box || [];
  const pts = box.reduce((a, g) => a + g.pts, 0);
  const high = box.reduce((a, g) => (!a || g.pts > a.pts ? g : a), null);
  const finals = allGames.filter((g) => g.result && counts(g));
  const demoName = (statsDemo.players[0] || {}).name || "Sample Player";
  const opps = statsDemo.opponents || [];
  const others = roster.filter((r) => r.slug !== p.slug);
  return (
    <>
      <PageHead id="roster" kicker={`${site.season} varsity`} title={p.name} sub={[CLASS[p.cls] || "", p.pos, p.ht, p.num ? `No. ${p.num}` : ""].filter(Boolean).join(", ") || undefined} />
      <Section>
        <div className="player-top">
          <Face p={p} size="lg" />
          <div>
            <div className="kicker">{site.name}</div>
            <div className="prose" style={{ marginTop: 10, maxWidth: 720 }}>{(p.note || []).map((n) => <p key={n}>{n}</p>)}</div>
            <p className="small muted" style={{ marginTop: 10 }}>Number, position and height post here when the program publishes its {site.season} roster.</p>
          </div>
        </div>
      </Section>
      <Section title="Published stats" kicker={site.season}>
        {box.length === 0 ? (
          <p className="note">No box score with {p.name.split(" ")[0]}'s numbers has been published yet this season. The first one posts here.</p>
        ) : (
          <>
            <Stats className="two" items={[
              { n: String(pts), label: `Points in ${box.length} published box ${box.length === 1 ? "score" : "scores"}` },
              { n: String(high.pts), label: `Season high, ${versus(high)} ${high.opp}` },
            ]} />
            <div className="tbl-wrap" style={{ marginTop: 22 }}>
              <table className="tbl">
                <thead><tr><th>Date</th><th>Opponent</th><th className="num">Pts</th><th className="num">Result</th></tr></thead>
                <tbody>
                  {box.map((g) => (
                    <tr key={g.date}>
                      <td className="strong">{fmtDay(g.date, { month: "short", day: "numeric" })}</td>
                      <td style={{ whiteSpace: "normal" }}>{g.site === "A" ? "at" : "vs"} {g.opp}{g.tag ? <> <span className="tag">{g.tag}</span></> : null}</td>
                      <td className="num strong">{g.pts}</td>
                      <td className="num res" style={{ whiteSpace: "nowrap" }}><span className={g.us > g.them ? "w" : "l"}>{g.us > g.them ? "W" : "L"} {g.us}-{g.them}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 12 }}>Points are the only number published so far. Source: <a href={statsSource.url} target="_blank" rel="noopener noreferrer">{statsSource.label}</a>, through {fmtDay(statsSource.through)}.</p>
          </>
        )}
      </Section>
      <Section title="The team so far" kicker={`${finals.filter(isWin).length}-${finals.filter((g) => !isWin(g)).length}`}>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr><th>Date</th><th>Opponent</th><th className="num">Result</th></tr></thead>
            <tbody>
              {finals.map((g) => (
                <tr key={g.iso}>
                  <td className="strong">{fmt(g.iso, { month: "short", day: "numeric" })}</td>
                  <td style={{ whiteSpace: "normal" }}>{versus(g)} {g.opp}{g.conf ? <> <span className="tag">{site.leagueShort}</span></> : null}</td>
                  <td className="num res"><span className={isWin(g) ? "w" : "l"}>{isWin(g) ? "W" : "L"} {scoreText(g)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pageOn("schedule") && <div className="btn-row"><a className="btn btn-line" href="/schedule">Full schedule</a></div>}
      </Section>
      <Section band title="What this page shows once the managers keep stats" kicker="Sample">
        <p className="sample-line"><Sample /> Every number in this panel is made up, and so is the player: {demoName} is the made up guard from the stats demo, not a {site.mascotOne}. It shows what each real player's page fills with when the managers keep stats at the table.</p>
        <div className="demo-sheet">
          <div>
            <div className="label">{demoName}, season line a game <Sample /></div>
            <div className="stats" style={{ marginTop: 8 }}>{DEMO.line.map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}</div>
            <div className="label" style={{ marginTop: 22 }}>Shooting and hustle <Sample /></div>
            <div className="demo-chips">{[...DEMO.shoot, ...DEMO.hustle].map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div>
          </div>
          <div>
            <div className="label">Last five games <Sample /></div>
            <div className="tbl-wrap" style={{ marginTop: 8 }}>
              <table className="tbl">
                <thead><tr><th>Opponent</th><th className="num">Result</th><th className="num">Pts</th><th className="num">Reb</th><th className="num">Ast</th><th className="num">+/-</th></tr></thead>
                <tbody>{DEMO.last.map((r, i) => <tr key={i}><td>{opps[i] || `Sample opponent ${i + 1}`}</td><td className="num">{r[0]}</td><td className="num">{r[1]}</td><td className="num">{r[2]}</td><td className="num">{r[3]}</td><td className="num">{r[4]}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </div>
        {pageOn("stats") && <div className="btn-row"><a className="btn" href="/stats">How {site.statsName} works</a></div>}
      </Section>
      <Section title="The rest of the roster">
        <div className="rows">
          {others.map((r) => <a className="row" key={r.slug} href={`/player/${r.slug}`}><Face p={r} /><div className="row-main"><div className="row-title">{r.name}</div><div className="row-meta">{CLASS[r.cls] || `${site.season} varsity`}</div></div><div className="row-end small-end">Player page</div></a>)}
        </div>
        <div className="btn-row">{pageOn("roster") && <a className="btn btn-line" href="/roster">Full roster</a>}</div>
      </Section>
    </>
  );
}

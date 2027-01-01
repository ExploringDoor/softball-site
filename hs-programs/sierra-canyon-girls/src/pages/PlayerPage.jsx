// One player on this season's roster: /player/first-last.
// What is published comes first: the roster line, honors, this season's numbers, every
// box score found, earlier seasons, photos. A part with nothing to show leaves itself
// out, so a player nobody has written about still gets a finished page. The last part
// is a made up player who shows what the page becomes once the managers keep stats.
import { useState } from "react";
import { site, grounds } from "../data/site";
import { Section, Stats, SmallLink, Result, Source, Prose } from "../shared/ui";
import { Gallery } from "../shared/photos";
import SamplePlayer from "../shared/SamplePlayer";
import { playerBySlug, playerPages, currentLine, linesOf, lineNumbers, shotsOf, careerPoints, logOf, perGame, STATS, SHOOTING } from "../lib/players";
import { photosOf, once } from "../lib/photos";
import { finals, nextGame, seasonRecord, recText, versus, fmt, fmtDay, dayOf, initials, firstName, plural, stop } from "../lib/derive";

const POS = { G: "Guard", F: "Forward", C: "Center", PG: "Point guard", SG: "Shooting guard", SF: "Small forward", PF: "Power forward", W: "Wing" };
const CLS = { sr: "Senior", jr: "Junior", so: "Sophomore", fr: "Freshman" };
const position = (pos) => String(pos || "").split(/\s*[/,-]\s*/).filter(Boolean).map((x) => POS[x.toUpperCase()] || x).join(" and ");
const year = (cls) => CLS[String(cls || "").toLowerCase().slice(0, 2)] || cls;
const short = { month: "short", day: "numeric" };
const known = Number.isFinite;
const NONE = <span className="none">n/a</span>;

// A portrait is never drawn wider than its file: a small staff or roster headshot keeps its size.
const fitFigure = (e) => { const img = e.currentTarget; if (img.naturalWidth > 0 && img.parentElement) img.parentElement.style.maxWidth = `${img.naturalWidth}px`; };

// No photo: the number, set large on the team color. No number either: initials.
const NumberTile = ({ p }) => <div className="number-tile" aria-hidden="true"><b>{p.num || initials(p.name, 2)}</b><span>{site.mascot}</span></div>;

function Head({ p }) {
  const [all, setAll] = useState(false);
  const honors = all || p.honors.length < 8 ? p.honors : p.honors.slice(0, 5);
  // The tile already shows the number.
  const facts = [["Number", p.photo && p.num], ["Position", position(p.pos)], ["Height", p.ht], ["Class", year(p.cls)]].filter(([, v]) => v);
  return (
    <header className={`page-head player-head ${grounds.heads}`}>
      <div className="wrap">
        {p.photo
          ? <figure><img src={p.photo} alt={p.name} width="480" height="600" style={{ objectPosition: p.photoPos }} onLoad={fitFigure} />{p.photoNote && <figcaption>{p.photoNote}</figcaption>}</figure>
          : <NumberTile p={p} />}
        <div className="player-words">
          <div className="kicker">{site.season} varsity</div>
          <h1 className="page-title">{p.name}</h1>
          {facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
          {honors.length > 0 && (
            <div className="player-honors">
              <ul>{honors.map((h) => <li key={h}>{h}</li>)}{honors.length < p.honors.length && <li><button type="button" className="linkbtn" onClick={() => setAll(true)}>All {p.honors.length} honors</button></li>}</ul>
              {p.votedBy.length > 0 && <Source>Picked by: {p.votedBy.join("; ")}.</Source>}
            </div>
          )}
          <Prose className="player-notes" text={p.notes} />
        </div>
      </div>
    </header>
  );
}

function ThisSeason({ p }) {
  const line = currentLine(p), { per, rows } = lineNumbers(line), shooting = shotsOf(line);
  // Nothing but zeros (two minutes in one game) is not a season line worth a section.
  if ((!rows.length || rows.every((r) => !r.value)) && !shooting.length) return null;
  return (
    <Section title={`${site.season} so far`} aside={rows.length > 0 && <span className="label">{per ? "Per game" : "Season totals"}</span>}>
      <Stats className="compact" items={[{ n: line.gp, label: "Games" }, ...rows.map((r) => ({ n: per ? r.value.toFixed(1) : r.value, label: r.label }))]} />
      {shooting.length > 0 && <p style={{ marginTop: 14 }}>Shooting: {shooting.map(([k, label]) => `${label.toLowerCase()} ${line[k]}`).join(", ")}.</p>}
      <Source>{[line.source && stop(line.source), p.through && `Through ${fmtDay(p.through)}.`].filter(Boolean).join(" ")}</Source>
    </Section>
  );
}

// "W 59-51 (OT)" with its first letter in the win or loss color.
const Res = ({ text }) => <><span className={{ W: "win", L: "loss", T: "tie" }[text[0]]}>{text[0]}</span>{text.slice(1)}</>;

function GameLog({ p }) {
  // With logTitle the lines are the few point totals newspapers printed, not a full log: a "best game" worked
  // out from them could be wrong, so no highs are shown then.
  const { cols, seasons, highs: found, missing, blank } = logOf(p), highs = p.logTitle ? [] : found;
  const [all, setAll] = useState(false);
  if (!seasons.length || !cols.length || blank) return null;
  const lines = seasons.reduce((n, s) => n + s.rows.length, 0);
  // A long log opens with the newest season, the rest is one tap away.
  const shown = all || lines < 21 ? seasons : seasons.slice(0, 1), more = lines - shown.reduce((n, s) => n + s.rows.length, 0);
  const one = seasons.length === 1 && seasons[0].season;
  return (
    <Section>
      <div className={highs.length ? "log-cols" : undefined}>
        {highs.length > 0 && (
          <div>
            <h2 className="h2 list-head">{missing ? "Highest in print" : !one ? "Best games" : one === site.season ? "Season highs" : `${one} highs`}</h2>
            <Stats className="compact pairs" items={highs.map((h) => ({ n: h.value, label: `${h.label}, ${versus(h.game)} ${h.game.opp}` }))} />
            <Source>Worked out from the {lines} games on this page.</Source>
          </div>
        )}
        <div>
          {/* logTitle in players.js says what the lines are when they are not box scores: "From the game stories". */}
          <h2 className="h2 list-head">{p.logTitle || (lines > 1 ? "Game log" : "One game on record")}</h2>
          {shown.map((s) => (
            <div key={s.season} className="log">
              {seasons.length > 1 && <h3 className="h3">{s.season}</h3>}
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>Game</th>{cols.map((c) => <th className="num" key={c.key}>{c.short}</th>)}</tr></thead>
                  <tbody>
                    {s.rows.map((g) => (
                      <tr key={g.date + g.opp}>
                        <td><b>{versus(g)} {g.opp}</b><small>{g.res && <Res text={g.res} />}{g.res ? ", " : ""}{[fmtDay(g.date, short), g.note, g.src].filter(Boolean).join(". ")}</small></td>
                        {cols.map((c) => <td className="num" key={c.key}>{known(g[c.key]) ? g[c.key] : NONE}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          {more > 0 && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setAll(true)}>{plural(more, "earlier game")}</button></div>}
          <Source>{[p.source && stop(p.source), missing && "n/a: the source did not print it."].filter(Boolean).join(" ")}</Source>
        </div>
      </div>
    </Section>
  );
}

function Earlier({ p }) {
  const rows = linesOf(p).filter((s) => (s.season !== site.season || s.team) && (lineNumbers(s).rows.length || shotsOf(s).length));
  const total = careerPoints(p);
  if (!rows.length) return null;
  // Per game numbers, then the totals: points always, the rest where nobody printed games played.
  const cols = [
    { key: "gp", short: "GP", get: (s) => s.gp },
    ...STATS.map((st) => ({ key: st.avg, short: st.avg.toUpperCase(), get: (s) => { const v = perGame(s, st); return v == null ? null : v.toFixed(1); } })),
    ...STATS.map((st) => ({ key: st.total, short: st.short, get: (s) => (st.total === "pts" || perGame(s, st) == null ? s[st.total] : null) })),
    ...SHOOTING.map(([key]) => ({ key, short: { fg: "FG", three: "3PT", ft: "FT" }[key], get: (s) => s[key] })),
  ].filter((c) => rows.some((s) => c.get(s) != null && c.get(s) !== ""));
  return (
    <Section title={rows.every((s) => s.team) ? "Other published numbers" : "Earlier seasons"}>
      <div className="tbl-wrap">
        <table className="tbl stack" style={{ "--cols": 5 }}>
          <thead><tr><th>Season</th>{cols.map((c) => <th className="num" key={c.key}>{c.short}</th>)}</tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.season + (s.team || "")}>
                <td className="full strong">{s.season}{s.team ? `, ${s.team}` : ""}</td>
                {cols.map((c) => { const v = c.get(s); return <td className="num" data-label={c.short} key={c.key}>{v == null || v === "" ? NONE : v}</td>; })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* A total that includes this season moves with every game: it says through which day, or it is not shown. */}
      {total && (total.to !== site.season || p.through) && <p className="career"><b>{total.pts.toLocaleString()}</b> career points for {site.schoolShort}, {total.from} to {total.to}{total.to === site.season ? `, through ${fmtDay(p.through, { month: "long", day: "numeric", year: "numeric" })}` : ""}.</p>}
      <Source>{[...new Set(rows.map((s) => s.source).filter(Boolean))].map(stop).join(" ")}</Source>
    </Section>
  );
}

function Photos({ p }) {
  const all = once([...p.shots.filter((s) => s && s.src), ...photosOf(p.name)]);
  return all.length > 0 && <Section title={`Photos of ${firstName(p.name)}`}><Gallery photos={all} first={6} /></Section>;
}

// The last six finals, unless the player's own log already lists all of them.
function TeamSoFar({ p }) {
  const done = finals().slice(-6).reverse(), next = nextGame();
  const quiet = !lineNumbers(currentLine(p)).rows.length && !p.log.length && !p.notes.length;
  if ((!done.length && !next) || (done.length > 0 && done.every((g) => p.log.some((x) => x.date === dayOf(g.iso))))) return null;
  return (
    <Section title={done.length ? `The ${site.mascot} are ${recText(seasonRecord())}` : "Before the first game"} aside={<SmallLink to="/schedule">Full schedule</SmallLink>}>
      {quiet && done.length > 0 && <p className="src list-head">{firstName(p.name)}'s game by game numbers post here once the managers keep them. The latest results:</p>}
      {done.length > 0 ? (
        <div className="rows two">
          {done.map((g) => (
            <div className="row" key={g.iso + g.opp}>
              <div className="row-date"><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { month: "short" })}</span></div>
              <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div>{g.event && <div className="row-meta">{g.event}</div>}</div>
              <div className="row-end"><Result g={g} /></div>
            </div>
          ))}
        </div>
      ) : <p className="lede">The {site.season} season opens {fmt(next.iso, { weekday: "long", ...short })} {versus(next)} {next.opp}.</p>}
    </Section>
  );
}

export default function PlayerPage({ id }) {
  const p = playerBySlug(id.slice(7));
  const all = playerPages();
  const at = all.findIndex((x) => x.slug === p.slug);
  const beside = (d) => all[(at + d + all.length) % all.length];
  return (
    <>
      <Head p={p} />
      <ThisSeason p={p} />
      <GameLog p={p} />
      <Earlier p={p} />
      <Photos p={p} />
      <TeamSoFar p={p} />
      <SamplePlayer pos={p.pos} brief={p.log.length > 0} />
      <nav className="section player-nav" aria-label="More players">
        <div className="wrap">
          {all.length > 1 && <a href={beside(-1).path}><span className="minor">Previous</span><b className="h3">{beside(-1).name}</b></a>}
          <a className="btn btn-line" href="/roster">Full roster</a>
          {all.length > 1 && <a href={beside(1).path}><span className="minor">Next</span><b className="h3">{beside(1).name}</b></a>}
        </div>
      </nav>
    </>
  );
}

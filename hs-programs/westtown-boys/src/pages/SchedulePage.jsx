// The season schedule by month, with filters and a calendar file a family can
// add to a phone in one tap. The file is built in the browser: nothing is sent.
import { useState } from "react";
import { site } from "../data/site";
import { scheduleNote } from "../data/schedule";
import { PageHead, Section, Stats, TeamMark, Filter, Empty } from "../shared/ui";
import { allGames, counts, nextGame, seasonRecord, fmt, fmtTime, gameTime, isWin, versus, where, placeOf, scoreText, pageOn, unposted } from "../lib/derive";

const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
const icsText = (s) => String(s).replace(/([,;\\])/g, "\\$1");
function calendarFile(games) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${icsText(site.siteName)}//Schedule//EN`, "CALSCALE:GREGORIAN", `X-WR-CALNAME:${icsText(site.siteName)}`];
  for (const g of games) {
    const t = gameTime(g);
    lines.push("BEGIN:VEVENT", `UID:${stamp(t)}-${g.opp.replace(/[^a-z0-9]/gi, "")}@${site.slug}`, `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${stamp(t)}`, `DTEND:${stamp(t + 2 * 3600000)}`,
      `SUMMARY:${icsText(`${site.name} ${versus(g)} ${g.opp}`)}`,
      `LOCATION:${icsText(g.site === "H" ? `${site.gym}, ${site.address}` : placeOf(g))}`,
      `DESCRIPTION:${icsText(`${where(g)} game${g.event ? `, ${g.event}` : ""}${g.tbd ? ". Time to be announced" : ""}. Times can change.`)}`, "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
function saveCalendar(games, name) {
  const url = URL.createObjectURL(new Blob([calendarFile(games)], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${name}.ics`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const keep = (f) => (g) => f === "all" || (f === "home" && g.site === "H") || (f === "away" && g.site !== "H") || (f === "conf" && g.conf) || (f === "left" && !g.result && !unposted(g)) || (f === "done" && (!!g.result || unposted(g)));

function GameRow({ g }) {
  const win = isWin(g);
  return (
    <div className="row">
      <div className="row-date"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { weekday: "short" })}</span></div>
      <TeamMark name={g.opp} />
      <div className="row-main">
        <div className="row-title">{versus(g)} {g.opp}</div>
        <div className="row-meta">
          {placeOf(g)}{g.result && !g.tbd ? `, ${fmtTime(g.iso)}` : ""}
          {g.conf && <> <span className="tag">{site.leagueShort || "League"}</span></>}
          {g.event && <> <span className="tag hot">{g.event}</span></>}
          {g.type === "scrimmage" && <> <span className="tag">Scrimmage</span></>}
        </div>
      </div>
      <div className="row-end res">
        {g.result
          ? <span className={win ? "w" : "l"}>{win ? "W" : "L"} {scoreText(g)}</span>
          : unposted(g) ? <span className="muted" style={{ fontFamily: "var(--font-body)", fontSize: 13.5, textTransform: "none", letterSpacing: 0 }}>Result not posted</span>
          : <>{g.tbd ? "TBA" : fmtTime(g.iso)}<button type="button" className="cal" onClick={() => saveCalendar([g], `${site.slug}-${fmt(g.iso, { month: "short", day: "numeric" }).replace(/\s/g, "-").toLowerCase()}`)} aria-label={`Add ${versus(g)} ${g.opp} to my calendar`}>Add to calendar</button></>}
      </div>
    </div>
  );
}

export default function SchedulePage() {
  const ng = nextGame();
  const rec = seasonRecord();
  const games = allGames;
  const [filter, setFilter] = useState("all");
  const n = (fn) => String(games.filter(fn).length);
  const hasConf = games.some((g) => g.conf);
  const stats = rec.played ? [
    { n: `${rec.w}-${rec.l}`, label: games.some((g) => unposted(g)) ? "Record, results posted" : "Record" },
    hasConf ? { n: `${rec.cw}-${rec.cl}`, label: `${site.leagueShort || "League"} record` } : { n: `${rec.aw}-${rec.al}`, label: "Away" },
    { n: `${rec.hw}-${rec.hl}`, label: "At home" },
    { n: n((g) => !g.result && !unposted(g)), label: "Games to play" },
  ] : [
    { n: n(counts), label: "Games" },
    { n: n((g) => g.site === "H"), label: "Home games" },
    { n: n((g) => g.conf), label: `${site.leagueShort || "League"} games` },
    { n: n((g) => g.site !== "H"), label: "Road and neutral" },
  ];
  const options = [["all", "All"], ["home", "Home"], ["away", "Away"], ...(hasConf ? [["conf", site.leagueShort || "League"]] : []), ["left", "Upcoming"], ["done", "Results"]];
  const list = games.filter(keep(filter));
  const months = [...new Set(list.map((g) => fmt(g.iso, { month: "long", year: "numeric" })))];

  return (
    <>
      <PageHead id="schedule" kicker={`${site.season} season`} title="Schedule" sub={`Every ${site.name} varsity game this season. Home games are at ${site.gym}.`} />
      {games.length === 0 ? (
        <Section narrow><Empty title="Schedule posts here">The {site.season} schedule will be listed as soon as it is set.</Empty></Section>
      ) : (
        <>
          <Section>
            {ng && (
              <div className="callout">
                <TeamMark name={ng.opp} size="lg" />
                <div className="callout-main">
                  <div className="kicker">Next game</div>
                  <div className="callout-title">{versus(ng)} {ng.opp}</div>
                  <div className="row-meta">{fmt(ng.iso, { weekday: "long", month: "long", day: "numeric" })}, {ng.tbd ? "time TBA" : fmtTime(ng.iso)}. {placeOf(ng)}.</div>
                </div>
              </div>
            )}
            <Stats items={stats} />
          </Section>
          <Section>
            <div className="tools">
              <Filter options={options} value={filter} onChange={setFilter} label="Show games" />
              <button className="btn btn-sm" onClick={() => saveCalendar(games.filter((g) => !g.result && !unposted(g)), `${site.slug}-schedule`)}>Add all to my calendar</button>
            </div>
            {months.map((m) => (
              <div className="month" key={m}>
                <h2 className="h2">{m}</h2>
                <div className="rows">
                  {list.filter((g) => fmt(g.iso, { month: "long", year: "numeric" }) === m).map((g) => <GameRow key={g.iso + g.opp} g={g} />)}
                </div>
              </div>
            ))}
            {list.length === 0 && <p className="note">No games match that filter.</p>}
            {scheduleNote && <p className="note">{scheduleNote}</p>}
            <div className="btn-row">
              {pageOn("standings") && <a className="btn btn-line" href="/standings">Standings</a>}
              {pageOn("roster") && <a className="btn btn-line" href="/roster">Roster</a>}
            </div>
          </Section>
        </>
      )}
    </>
  );
}

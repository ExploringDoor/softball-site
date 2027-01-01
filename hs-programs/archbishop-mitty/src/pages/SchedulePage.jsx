// The season schedule by month, with filters and a calendar file a family can
// add to a phone in one tap. The file is built in the browser: nothing is sent.
import { useState } from "react";
import { site } from "../data/site";
import { scheduleNote } from "../data/schedule";
import { PageHead, Section, Stats, TeamMark, Filter, Empty, More, Result } from "../shared/ui";
import { allGames, counts, nextGame, seasonRecord, recText, upcomingGames, fmt, fmtTime, gameTime, isFinal, unposted, versus, where, onRoad, placeOf, venueOf } from "../lib/derive";
import { lastSeasonId } from "../routes";

const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
const dayStamp = (g, add = 0) => new Date(new Date(`${fmt(g.iso, { year: "numeric" })}-${fmt(g.iso, { month: "2-digit" })}-${fmt(g.iso, { day: "2-digit" })}T00:00:00Z`).getTime() + add * 86400000).toISOString().slice(0, 10).replace(/-/g, "");
const icsText = (s) => String(s).replace(/([,;\\])/g, "\\$1");
function calendarFile(games) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${icsText(site.siteName)}//Schedule//EN`, "CALSCALE:GREGORIAN", `X-WR-CALNAME:${icsText(site.siteName)}`];
  for (const g of games) {
    // Only a real place goes in: the home gym, or the gym or town a source gives. "Away" is not an address.
    const t = gameTime(g), place = venueOf(g);
    lines.push("BEGIN:VEVENT", `UID:${stamp(t)}-${g.opp.replace(/[^a-z0-9]/gi, "")}@${site.slug}`, `DTSTAMP:${stamp(Date.now())}`,
      // A game with no time yet goes in as an all day entry, never at a made up hour.
      ...(g.tbd ? [`DTSTART;VALUE=DATE:${dayStamp(g)}`, `DTEND;VALUE=DATE:${dayStamp(g, 1)}`] : [`DTSTART:${stamp(t)}`, `DTEND:${stamp(t + 2 * 3600000)}`]),
      `SUMMARY:${icsText(`${site.name} ${versus(g)} ${g.opp}`)}`,
      ...(place ? [`LOCATION:${icsText(place)}`] : []),
      `DESCRIPTION:${icsText([where(g) && `${where(g)} game`, g.event, g.tbd && "Time to be announced", "Times can change"].filter(Boolean).join(". "))}.`, "END:VEVENT");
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

const left = () => new Set(upcomingGames());
const keep = (f) => {
  const ahead = left();
  return (g) => f === "all" || (f === "home" && g.site === "H") || (f === "away" && onRoad(g)) || (f === "conf" && g.conf) || (f === "left" && ahead.has(g)) || (f === "done" && isFinal(g));
};

// The right end of a row: the result, or the time with a calendar button, or why there is neither.
function Status({ g }) {
  if (isFinal(g)) return <Result g={g} />;
  if (g.off) return <span className="minor">{g.off}</span>;
  if (unposted(g)) return <span className="minor">Result not posted</span>;
  const file = `${site.slug}-${fmt(g.iso, { month: "short", day: "numeric" }).replace(/\s/g, "-").toLowerCase()}`;
  return <>{g.tbd ? "TBA" : fmtTime(g.iso)}<button type="button" className="linkbtn" onClick={() => saveCalendar([g], file)} aria-label={`Add ${versus(g)} ${g.opp} to my calendar`}>Save date</button></>;
}

export default function SchedulePage() {
  const ng = nextGame(), rec = seasonRecord(), games = allGames;
  const [filter, setFilter] = useState("all");
  const league = site.leagueShort || "League";
  const real = games.filter((g) => counts(g) && !g.off), n = (fn) => real.filter(fn).length; // no scrimmages, nothing canceled
  const hasConf = games.some((g) => g.conf), played = (x) => x.w + x.l + x.t > 0;
  const stats = rec.played ? [
    { n: recText(rec), label: "Record" },
    played(rec.conf) && { n: recText(rec.conf), label: `${league} record` },
    rec.split && played(rec.home) && { n: recText(rec.home), label: "At home" },
    rec.split && played(rec.away) && { n: recText(rec.away), label: "Away and neutral" },
    { n: rec.streak, label: "Streak" },
    rec.scored > 0 && { n: (rec.pf / rec.scored).toFixed(1), label: "Points a game" },
  ] : [
    { n: real.length, label: "Games" }, { n: n((g) => g.site === "H"), label: "Home games" },
    hasConf && { n: n((g) => g.conf), label: `${league} games` }, { n: n(onRoad), label: "Road and neutral" },
  ];
  const ahead = upcomingGames();
  const options = [["all", "All"], ["home", "Home"], ["away", "Away"], hasConf && ["conf", league], ahead.length > 0 && ["left", "Upcoming"], rec.played > 0 && ["done", "Results"]].filter(Boolean);
  const list = games.filter(keep(filter));
  const monthOf = (g) => fmt(g.iso, { month: "long", year: "numeric" });
  const sub = [
    rec.played > 0 && `${recText(rec)} overall${played(rec.conf) ? `, ${recText(rec.conf)} ${league}` : ""}.`,
    site.gym && `Home games are at ${site.gym}.`,
  ].filter(Boolean).join(" ");

  return (
    <>
      <PageHead id="schedule" kicker={`${site.season} season`} title="Schedule" sub={sub || undefined} />
      {games.length === 0 ? <Section narrow><Empty title="Schedule posts here">The {site.season} schedule will be listed as soon as it is set.</Empty></Section> : (
        <>
          <Section>
            <div className="tools"><Filter options={options} value={filter} onChange={setFilter} label="Show games" /></div>
            {[...new Set(list.map(monthOf))].map((m) => (
              <div className="month" key={m}>
                <h2 className="h2">{m}</h2>
                <div className="rows two">
                  {list.filter((g) => monthOf(g) === m).map((g) => (
                    <div className={`row${g === ng ? " up-next" : ""}`} key={g.iso + g.opp}>
                      <div className="row-date"><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { weekday: "short" })}</span></div>
                      <TeamMark name={g.opp} />
                      <div className="row-main">
                        {g === ng && <div className="label">Next game</div>}
                        <div className="row-title">{versus(g)} {g.opp}</div>
                        <div className="row-meta">{[placeOf(g), g.conf && league, g.type === "scrimmage" && "Scrimmage, not in the record"].filter(Boolean).join(", ")}</div>
                        {g.event && <div className="tag hot">{g.event}</div>}
                      </div>
                      <div className="row-end game-end"><Status g={g} /></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {list.length === 0 && <p className="note">No games match that filter.</p>}
            {ahead.length > 1 && <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => saveCalendar(ahead, `${site.slug}-schedule`)}>Add all {ahead.length} games to my calendar</button></div>}
            {scheduleNote && <p className="src">{scheduleNote}</p>}
            {site.tickets && <p className="src">The school sells tickets to its home games on <a href={site.tickets} target="_blank" rel="noopener noreferrer">GoFan</a>.</p>}
          </Section>
          <Section title={rec.played ? "The season in numbers" : "The season ahead"}><Stats className={rec.played ? "compact" : ""} items={stats} /></Section>
        </>
      )}
      <More items={[["Standings", "/standings"], ["Roster", "/roster"], lastSeasonId && [`The ${lastSeasonId.slice(7)} season`, `/${lastSeasonId}`], ["Every season", "/seasons"]]} />
    </>
  );
}

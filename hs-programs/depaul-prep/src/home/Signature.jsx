// THE ONE STORY SECTION: the last season in the Tom Winiecki Gym. Plain page style: words, a
// photo, the home games that are left (counted from schedule.js) and what comes next.
// Used on the home page and on the history page.
import { site } from "../data/site";
import { gym } from "../data/gym";
import { Section, Stats, Source, TeamMark, Go } from "../shared/ui";
import { Figure } from "../shared/photos";
import { allGames, isFinal, fmt, fmtTime, recText, seasonRecord, plural } from "../lib/derive";

export default function Signature({ className = "paper", brief = false, games = true }) {
  if (!gym || !gym.title) return null;
  const home = allGames.filter((g) => g.site === "H" && g.type !== "playoff" && g.type !== "scrimmage" && !g.off);
  const left = home.filter((g) => !isFinal(g)), rec = seasonRecord();
  const stats = [
    { n: left.length, label: `Home ${left.length === 1 ? "game" : "games"} left there` },
    rec.split && rec.home.w + rec.home.l > 0 && { n: recText(rec.home), label: "At home this season" },
    { n: "Fall 2027", label: "The new court is due" },
  ].filter(Boolean);
  return (
    <Section kicker={gym.kicker} title={gym.title} className={`gym ${className}`}>
      <div className="gym-grid">
        <div className="gym-words">
          {gym.text.map((t) => <p className="lede" key={t}>{t}</p>)}
          <Stats items={stats} />
          {gym.next && !brief && (
            <div className="gym-next">
              <h3 className="h3">{gym.next.title}</h3>
              <ul>{gym.next.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
        </div>
        <div className="gym-side">
          {gym.photo && <Figure p={gym.photo} />}
          {games && left.length > 0 && (
            <div className="gym-left">
              <h3 className="h3">The last {plural(left.length, "home game")}</h3>
              <div className="rows">
                {left.map((g) => (
                  <Go to="/schedule" className="row" key={g.iso}>
                    <div className="row-date"><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { month: "short" })}</span></div>
                    <TeamMark name={g.opp} />
                    <div className="row-main"><div className="row-title">{g.opp}</div><div className="row-meta">{[fmt(g.iso, { weekday: "long" }), g.tbd ? "time TBA" : fmtTime(g.iso), g.event || (g.conf ? `${site.leagueShort} game` : "")].filter(Boolean).join(", ")}</div></div>
                  </Go>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Source>{gym.source}</Source>
    </Section>
  );
}

// Home page. Every block reads from src/data and can be switched off in
// site.js (flags.home). A block with nothing to show leaves itself out.
import { useEffect, useState } from "react";
import { site, flags, homeFeature } from "../data/site";
import { titles } from "../data/titles";
import { headCoach } from "../data/coaches";
import { college, pros, alumniAsOf } from "../data/alumni";
import { press } from "../data/press";
import { news } from "../data/news";
import { wall, bannerPhoto, teamPhoto } from "../data/photos";
import { CountUp, TeamMark, Sample } from "../shared/ui";
import {
  fmt, fmtTime, fmtDay, gameTime, nextGame, upcomingGames, lastResult, seasonRecord, isWin, versus, where, placeOf, scoreText,
  tickerItems, countUpItems, chaseItems, nextMoment, levelOf, titleCounts, pageOn, MONTHS, plural, coachRecord,
} from "../lib/derive";

const H = flags.home;
const two = (n) => String(n).padStart(2, "0");

// Time left until tip off, updated once a second.
function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!target) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  const ms = Math.max(0, (target || 0) - now);
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, live: !!target && ms === 0 };
}

function NextTicket({ next, rec }) {
  const cd = useCountdown(next && !next.tbd ? gameTime(next) : 0);
  if (!next) {
    return (
      <div className="next solo">
        <div className="next-vs"><img className="us-logo" src={site.logo} alt="" /><div className="next-opp"><small>{site.season}</small><b>{rec.played ? "Schedule complete" : "Schedule posts here"}</b><span>{rec.played ? `Record ${rec.w}-${rec.l}` : "Check back when the season is set."}</span></div></div>
      </div>
    );
  }
  const clock = H.countdown && !next.tbd;
  return (
    <div className={`next${clock ? "" : " noclock"}`}>
      <div className="next-when">
        <small>Next game</small>
        <b>{fmt(next.iso, { month: "short", day: "numeric" })}</b>
        <span>{fmt(next.iso, { weekday: "long" })}{next.tbd ? ", time TBA" : ` ${fmtTime(next.iso)}`}</span>
      </div>
      <a className="next-vs" href={pageOn("schedule") ? "/schedule" : "/"}>
        <img className="us-logo" src={site.logo} alt="" />
        <span className="v">{versus(next).toUpperCase()}</span>
        <TeamMark name={next.opp} size="lg" />
        <div className="next-opp">
          <small>{next.event || (next.conf ? `${site.leagueShort || "League"} game` : `${where(next)} game`)}</small>
          <b>{next.opp}</b>
          <span>{placeOf(next)}</span>
        </div>
      </a>
      {clock && (
        <div className="clock" aria-label="Time until tip off">
          {cd.live
            ? <div><b>Now</b><span>Tip off</span></div>
            : <><div><b>{cd.d}</b><span>Days</span></div><div><b>{two(cd.h)}</b><span>Hrs</span></div><div><b>{two(cd.m)}</b><span>Min</span></div><div><b>{two(cd.s)}</b><span>Sec</span></div></>}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const next = nextGame();
  const last = lastResult();
  const rec = seasonRecord();
  const hero = site.hero || {};
  const upcoming = upcomingGames(next ? 7 : 6).slice(next ? 1 : 0);
  const tick = H.ticker ? tickerItems() : [];
  const nums = H.countUp ? countUpItems() : [];
  const chase = H.chase ? chaseItems() : [];
  const coachRec = coachRecord();
  const moment = H.onThisDate ? nextMoment() : null;
  const banners = titles.filter((t) => t.level === "state").sort((a, b) => a.year - b.year);
  const faces = pros.filter((p) => p.photo).slice(0, 6);
  const counts = titleCounts();
  const inCollege = college.filter((p) => p.line).sort((a, b) => String(b.lineDate).localeCompare(String(a.lineDate))).slice(0, 4);
  const stories = press.slice(0, 3);
  const story = news[0];
  const photos = (wall || []).filter((p) => p && p.src).slice(0, 4);
  const chars = Math.max(String(hero.line1 || "").length, String(hero.line2 || "").length, 4);
  const room = [
    ["playbook", "Team Playbook", "Players sign in with their own code to study plays and game plans.", "Open"],
    ["stats", site.statsName, "How the managers keep stats at the table and what the coaches get from them.", "See how"],
    ["alerts", "Game alerts", "Schedule changes and final scores sent to your phone.", "Sign up"],
    ["support", `Back the ${site.mascot}`, "Become a sponsor, lend a hand or get in touch with the program.", "How"],
  ].filter(([id]) => pageOn(id));

  return (
    <>
      <section className={`hero ${hero.layout || "stack"}${hero.photoWide || hero.photoTall ? "" : " no-photo"}${hero.photoTall ? " has-tall" : ""}`}>
        {(hero.photoWide || hero.photoTall) && <div className="hero-photo wide" style={{ backgroundImage: `url(${hero.photoWide || hero.photoTall})`, backgroundPosition: hero.posWide || "50% 20%" }} role="img" aria-label={hero.alt || ""} />}
        {hero.photoTall && <div className="hero-photo tall" style={{ backgroundImage: `url(${hero.photoTall})`, backgroundPosition: hero.posTall || "50% 20%" }} aria-hidden="true" />}
        <div className="wrap hero-in">
          <div className="hero-top">
            <img className="hero-logo" src={site.logo} alt={site.name} fetchpriority="high" />
            <div>
              <h1 style={{ "--chars": chars }}>{hero.line1}{hero.line2 ? <> <em>{hero.line2}</em></> : null}</h1>
              {hero.tags && hero.tags.length > 0 && (
                <div className="hero-tag">{hero.tags.map((t, i) => <span key={t} style={{ display: "contents" }}>{i > 0 && <i />}<span>{t}</span></span>)}</div>
              )}
            </div>
          </div>
          <NextTicket next={next} rec={rec} />
        </div>
      </section>

      {teamPhoto && (
        <section className="section home-team">
          <div className="wrap">
            <figure>
              <img src={teamPhoto.src} alt={teamPhoto.alt} width={teamPhoto.w} height={teamPhoto.h} />
              <figcaption><b>{teamPhoto.caption}</b><span>Photo: {teamPhoto.credit}</span>{pageOn("roster") && <a className="btn btn-line btn-sm" href="/roster">Meet the roster</a>}</figcaption>
            </figure>
          </div>
        </section>
      )}

      {H.lastResult && last && (
        <div className="result">
          <a className="wrap result-in" href={pageOn("schedule") ? "/schedule" : "/"}>
            <span className="label">Final, {fmt(last.iso, { month: "short", day: "numeric" })}</span>
            <em className={isWin(last) ? "w" : "l"}>{isWin(last) ? "W" : "L"}</em>
            <b>{site.mascot} {scoreText(last)} {last.opp}</b>
            <span className="go">{rec.w}-{rec.l} this season, full schedule</span>
          </a>
        </div>
      )}

      {tick.length > 0 && (
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track" style={{ "--marquee-time": `${Math.max(40, tick.length * 9)}s` }}>
            {[0, 1].map((n) => <div className="marquee-set" key={n}>{[...tick, ...tick].map((t, i) => <span key={i}>{t}</span>)}</div>)}
          </div>
        </div>
      )}

      {nums.length > 0 && (
        <section className="section" style={{ borderTop: 0, paddingTop: tick.length ? 6 : 40, paddingBottom: 30 }}>
          <div className="wrap">
            <div className={`stats${nums.length === 5 ? " five" : ""}`} style={nums.length < 4 ? { gridTemplateColumns: `repeat(${nums.length}, 1fr)` } : undefined}>
              {nums.map((s) => <div className="stat" key={s.label}><b><CountUp end={s.n} suffix={s.suffix || ""} /></b><span>{s.label}</span></div>)}
            </div>
          </div>
        </section>
      )}

      {H.banners && banners.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="kicker">In the rafters</div>
                <h2 className="h2" style={{ marginTop: 8 }}>{counts.slice(0, 1).map((c) => `${c.n} ${c.n === 1 ? c.one : c.plural}`).join(", ")}</h2>
              </div>
              {pageOn("championships") && <a className="btn btn-line btn-sm" href="/championships">All {titles.length} banners</a>}
            </div>
            <div className={bannerPhoto ? "rafters-wrap" : undefined}>
            <div className="rafters">
              <div className="banners preview" style={{ "--banner-cols": Math.min(bannerPhoto ? 6 : 8, banners.length) }}>
                {banners.map((t, i) => {
                  const lv = levelOf(t.level);
                  return (
                    <a className={`banner lv-${t.level}${i % 2 ? " alt" : ""}`} href={pageOn("championships") ? "/championships" : "/"} key={`${t.year}-${t.level}`}>
                      <small>{lv.short}</small><b>{t.year}</b><i>Champions</i>
                    </a>
                  );
                })}
              </div>
            </div>
            {bannerPhoto && (
              <figure className="gym-banner">
                <img src={bannerPhoto.src} alt={bannerPhoto.alt} loading="lazy" width={bannerPhoto.w} height={bannerPhoto.h} />
                <figcaption>{bannerPhoto.caption}</figcaption>
              </figure>
            )}
            </div>
          </div>
        </section>
      )}

      {H.feature && homeFeature && (
        <section className="section">
          <div className={`wrap feature${homeFeature.photo ? "" : " no-photo"}`}>
            {homeFeature.photo && (
              <figure className="frame">
                <img src={homeFeature.photo} alt={homeFeature.alt || ""} loading="lazy" style={{ objectPosition: homeFeature.pos || "50% 20%" }} />
                {homeFeature.caption && <figcaption>{homeFeature.caption}</figcaption>}
              </figure>
            )}
            <div>
              {homeFeature.kicker && <div className="kicker">{homeFeature.kicker}</div>}
              {homeFeature.big && <div className="bignum">{homeFeature.big}</div>}
              <h2 className="h2">{homeFeature.title}</h2>
              <p>{homeFeature.text}</p>
              <div className="btn-row">
                {(homeFeature.buttons || []).filter((b) => pageOn(b.href.replace(/^\//, ""))).map((b, i) => <a key={b.href} className={`btn${i ? " btn-line" : ""}`} href={b.href}>{b.label}</a>)}
              </div>
            </div>
          </div>
        </section>
      )}

      {H.upcoming && (upcoming.length > 0 || rec.played > 0) && (
        <section className="section court">
          <div className="wrap cols">
            <div>
              <div className="kicker">{site.season}</div>
              <h2 className="h2" style={{ margin: "8px 0 18px" }}>Coming up</h2>
              {upcoming.length > 0 ? (
                <div className="rows">
                  {upcoming.map((g) => (
                    <a className="gamerow" href={pageOn("schedule") ? "/schedule" : "/"} key={g.iso + g.opp}>
                      <div className="d"><span>{fmt(g.iso, { month: "short" })}</span><b>{fmt(g.iso, { day: "numeric" })}</b></div>
                      <TeamMark name={g.opp} />
                      <div className="o"><b>{g.opp}</b><span>{where(g)}{g.event ? `, ${g.event}` : g.conf ? `, ${site.leagueShort || "league"} game` : ""}</span></div>
                      <div className="t">{g.tbd ? "TBA" : fmtTime(g.iso).replace(/ (AM|PM)$/, "")}<small>{fmt(g.iso, { weekday: "short" })}</small></div>
                    </a>
                  ))}
                </div>
              ) : <p className="note">No more games on the schedule.</p>}
              {pageOn("schedule") && <div className="btn-row"><a className="btn" href="/schedule">Full schedule</a></div>}
            </div>
            <div>
              <div className="kicker">This season</div>
              <h2 className="h2" style={{ margin: "8px 0 18px" }}>By the numbers</h2>
              {rec.played > 0 ? (
                <div className="stats two">
                  {[[`${rec.w}-${rec.l}`, "Overall"], [rec.cw + rec.cl ? `${rec.cw}-${rec.cl}` : `${rec.aw}-${rec.al}`, rec.cw + rec.cl ? site.leagueShort || "League" : "Away and neutral"], [`${rec.hw}-${rec.hl}`, "Home"], [rec.streak || "0", "Streak"]]
                    .map(([n, label]) => <div className="stat" key={label}><b>{n}</b><span>{label}</span></div>)}
                </div>
              ) : <p className="note">The first result of {site.season} posts here.</p>}
              {story && pageOn("news") && (
                <a className="row" href="/news" style={{ marginTop: 22, borderTop: "1px solid var(--rule)" }}>
                  <div className="row-main"><div className="label">Latest, {fmtDay(story.date, { month: "short", day: "numeric" })}</div><div className="row-title" style={{ marginTop: 4 }}>{story.title}</div><div className="row-meta">{story.body[0]}</div></div>
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {headCoach && headCoach.name && pageOn("coach") && (
        <section className="section">
          <div className={`wrap${headCoach.photo ? " home-coach" : ""}`}>
            {headCoach.photo && <a href="/coach"><img src={headCoach.photo} alt={headCoach.name} loading="lazy" width="250" height="300" /></a>}
            <div>
              <div className="kicker">{headCoach.title || "Head Coach"}</div>
              <h2 className="h2" style={{ margin: "8px 0 0" }}>{headCoach.name}</h2>
              <p>{headCoach.since ? `Leading the ${site.mascot} since ${headCoach.since}.` : ""}{coachRec ? ` ${coachRec.w.toLocaleString()} wins and counting.` : ""}</p>
              <div className="btn-row" style={{ marginTop: 16 }}><a className="btn" href="/coach">Coach {headCoach.name.split(" ").slice(-1)[0]}'s page</a>{pageOn("coaching") && <a className="btn btn-line" href="/coaching">The staff</a>}</div>
            </div>
          </div>
        </section>
      )}

      {chase.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="kicker">The chase</div>
            <h2 className="h2" style={{ margin: "8px 0 20px" }}>Milestones in reach</h2>
            <div className="chase">
              {chase.map((m) => {
                const Tag = m.href && pageOn(m.href.replace(/^\//, "")) ? "a" : "div";
                return (
                  <Tag className="chase-row" key={m.label} {...(Tag === "a" ? { href: m.href } : {})} style={{ textDecoration: "none", color: "inherit" }}>
                    <div>
                      <div className="chase-num"><b><CountUp end={m.now} /></b><span>of {m.goal.toLocaleString()}</span></div>
                      <div className="chase-label">{m.label}</div>
                    </div>
                    <div>
                      <div className={`chase-bar${m.steps ? " steps" : ""}`} style={m.steps ? { "--steps": m.goal } : undefined}><div className="chase-fill" style={{ "--p": Math.min(1, m.now / m.goal) }} /></div>
                      <div className="chase-note">{m.note}</div>
                    </div>
                  </Tag>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {moment && (
        <section className="section band">
          <div className="wrap date-block">
            <div className="date-cal"><small>{MONTHS[moment.month - 1]}</small><b>{moment.day}</b><span>{moment.year}</span></div>
            <div className="date-text">
              <div className="kicker">{moment.today ? "On this date" : "Coming up in program history"}</div>
              <p>{moment.text}</p>
              <div className="btn-row" style={{ marginTop: 16 }}>
                {moment.href && pageOn(moment.href.replace(/^\//, "")) && <a className="btn btn-sm" href={moment.href}>See it</a>}
                {pageOn("history") && <a className="btn btn-line btn-sm" href="/history">Program history</a>}
              </div>
            </div>
          </div>
        </section>
      )}

      {H.alumni && inCollege.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="kicker">Next level</div>
                <h2 className="h2" style={{ marginTop: 8 }}>{site.mascot} in college</h2>
              </div>
              {pageOn("nextlevel") && <a className="btn btn-line btn-sm" href="/nextlevel">All {plural(college.length, "player")}</a>}
            </div>
            <div className="rows">
              {inCollege.map((p) => (
                <a className="alum" href={pageOn("nextlevel") ? "/nextlevel" : "/"} key={p.name}>
                  <b>{p.name}<small>{p.school}{p.classOf ? `, class of ${p.classOf}` : ""}</small></b>
                  <span className="ln">{p.line}</span>
                  <span className="dt">{fmtDay(p.lineDate, { month: "short", day: "numeric" })}</span>
                </a>
              ))}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>Latest game for each player, checked {fmtDay(alumniAsOf)}.</p>
            {faces.length > 0 && (
              <div className="faces">
                {faces.map((p) => (
                  <a className="facecol" href={pageOn("alumni") ? "/alumni" : "/"} key={p.name}>
                    <img src={p.photo} alt={p.name} loading="lazy" width="400" height="500" />
                    <b>{p.name}</b><span>{p.league}, class of {p.classOf}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {H.press && stories.length > 0 && pageOn("press") && (
        <section className="section">
          <div className="wrap cols">
            <div>
              <div className="kicker">In the press</div>
              <h2 className="h2" style={{ margin: "8px 0 18px" }}>What they are writing</h2>
              <div className="rows">
                {stories.map((s) => (
                  <a className="row" href={s.url} target="_blank" rel="noopener noreferrer" key={s.url}>
                    <div className="row-main"><div className="row-title">{s.title}</div><div className="row-meta">{s.outlet}, {fmtDay(s.date)}</div></div>
                    <div className="row-end small-end">Read</div>
                  </a>
                ))}
              </div>
            </div>
            <div style={{ alignSelf: "end" }}>
              <p className="lede">{plural(press.length, "story", "stories")} linked so far, sorted by season.</p>
              <div className="btn-row"><a className="btn btn-line" href="/press">All press</a></div>
            </div>
          </div>
        </section>
      )}

      {H.photoWall && photos.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="kicker">From the floor</div>
                <h2 className="h2" style={{ marginTop: 8 }}>This is {site.mascot} basketball</h2>
              </div>
              {pageOn("photos") && <a className="btn btn-line btn-sm" href="/photos">All photos</a>}
            </div>
            <div className={`wall n${photos.length}`}>
              {photos.map((p, i) => (
                <figure key={i}><img src={p.src} alt={p.alt || ""} loading="lazy" style={{ objectPosition: p.pos || "50% 20%" }} />{p.caption && <figcaption>{p.caption}</figcaption>}</figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {H.teamRoom && room.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="kicker">Team room</div>
            <h2 className="h2" style={{ margin: "8px 0 22px" }}>For players, coaches and families <Sample /></h2>
            <div className="lines">
              {room.map(([id, title, text, go]) => (
                <a className="line" href={`/${id}`} key={id}><div><b>{title}</b><span>{text}</span></div><em>{go}</em></a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

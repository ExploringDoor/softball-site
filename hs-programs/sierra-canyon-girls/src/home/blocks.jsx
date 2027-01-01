// THE HOME PAGE BLOCKS. Each one is a component you can put anywhere in
// src/pages/HomePage.jsx, in any order, on any ground:
//   <BannerWall title="Twenty nine banners" className="field" layout="rafters" />
// Every block takes:
//   title      the heading. Leave it out for the default, "" for none
//   kicker     a small label over the heading (none by default)
//   className  a ground ("paper", "field", "band", "deep") and any class of your own
// Five of them also take layout. The default comes from look in site.js.
// A block reads everything from src/data, leaves itself out when it has nothing to
// show or when its switch in site.js (flags.home) is false, and links only to pages
// that are on. Extra props are listed above each block.
import { useEffect, useState } from "react";
import { site, flags, look, homeFeature } from "../data/site";
import { college, pros, alumniAsOf } from "../data/alumni";
import { press } from "../data/press";
import { news } from "../data/news";
import { wall } from "../data/photos";
import { headCoach } from "../data/coaches";
import { whole, phrases, CountUp, TeamMark, Logo, Sample, Section, Stats, Go, Buttons, SmallLink, Banners, BannerHint, Levels, Bar, Source } from "../shared/ui";
import { Face, AlumFace, Gallery, Figure, openPhotos } from "../shared/photos";
import {
  fmt, fmtTime, fmtDay, gameTime, nextGame, upcomingGames, lastResult, allGames, unposted, seasonDone, seasonRecord, recText, hasScore, outcome, versus, where, placeOf,
  tickerItems, countUpItems, chaseItems, nextMoment, allTitles, titlesOf, titleCounts, levelOf, titleHeading, isBanner, coachRecord, pageOn, linkOn, lastName, plural, MONTHS, asOfWords, stop,
} from "../lib/derive";
import { playerPages, statLeaders, hasOnRoster } from "../lib/players";
import { titlesWithPhotos, alumFace, mostlyFaces } from "../lib/photos";

const off = (key) => flags.home[key] === false;
const two = (n) => String(n).padStart(2, "0");
const short = { month: "short", day: "numeric" };
const gameNote = (g) => g.event || (g.conf ? `${site.leagueShort || "League"} game` : where(g) && `${where(g)} game`);

// ─── NextTicket ──────────────────────────────────────────────
// The next game with a live clock. layout: "row", "board" or "line". Without a game ahead it
// shows the record: the season is complete only when every result is in and spring is here.
export function NextTicket({ kicker, title, className, layout = look.next }) {
  const next = nextGame(), rec = seasonRecord();
  if (off("nextGame") || (!next && !rec.played)) return null;
  const day = next && `${fmt(next.iso, { weekday: "long" })}${next.tbd ? ", time TBA" : `, ${fmtTime(next.iso)}`}`;
  const clock = next && !next.tbd && !off("countdown") ? <Clock to={gameTime(next)} words={layout === "line"} /> : null;
  return (
    <Section kicker={kicker} title={title} className={className}>
      {!next ? (
        <div className="next">
          <div className="next-when"><small>{site.season}</small><b>{recText(rec)}</b></div>
          <Go to="/schedule" className="next-vs"><span className="next-opp"><b>{seasonDone() ? "The season is complete" : "No game on the calendar"}</b>{pageOn("schedule") && !allGames.some((g) => unposted(g)) && <span>Every result is on the schedule page.</span>}</span></Go>
        </div>
      ) : layout === "board" ? (
        <>
          <Go to="/schedule" className="board">
            <span className="board-side"><Logo /><b>{site.schoolShort}</b><small>{recText(rec)}</small></span>
            <span className="board-day"><small>Next game</small><b>{fmt(next.iso, short)}</b><span>{day}</span>{placeOf(next) && <span>{placeOf(next)}</span>}</span>
            <span className="board-side"><TeamMark name={next.opp} size="lg" /><b>{next.opp}</b><small>{gameNote(next)}</small></span>
          </Go>
          {clock}
        </>
      ) : layout === "line" ? (
        <Go to="/schedule" className="next-line">
          <span className="label">{["Next game", gameNote(next)].filter(Boolean).join(", ")}</span>
          <b className="h2">{versus(next)} {next.opp}</b>
          <span className="lede">{fmt(next.iso, { month: "long", day: "numeric" })}. {day}{placeOf(next) && placeOf(next) !== where(next) ? `, ${placeOf(next)}` : ""}</span>
          {clock}
        </Go>
      ) : (
        <div className="next">
          <div className="next-when"><small>Next game</small><b>{fmt(next.iso, short)}</b><span>{day}</span></div>
          <Go to="/schedule" className="next-vs">
            <Logo className="us-logo" />
            <span className="v">{versus(next)}</span>
            <TeamMark name={next.opp} size="lg" />
            <span className="next-opp">{gameNote(next) && <small>{gameNote(next)}</small>}<b>{next.opp}</b>{placeOf(next) !== where(next) && <span>{placeOf(next)}</span>}</span>
          </Go>
          {clock}
        </div>
      )}
    </Section>
  );
}
// Four boxes that count down, or the same in words: "3 days, 9 hours to tip off".
function Clock({ to, words = false }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((to - now) / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (words) return <span className="label" role="timer">{s === 0 ? "Tip off" : `${(d ? [plural(d, "day"), plural(h, "hour")] : [plural(h, "hour"), plural(m, "minute")]).join(", ")} to tip off`}</span>;
  const parts = [[d, "Days"], [two(h), "Hours"], [two(m), "Min"], [two(s % 60), "Sec"]];
  return <div className="clock" role="timer" aria-label="Time until tip off">{s === 0 ? <div><b>Now</b><span>Tip off</span></div> : parts.map(([n, label]) => <div key={label}><b>{n}</b><span>{label}</span></div>)}</div>;
}

// ─── ResultStrip ─────────────────────────────────────────────
// The latest final as a small scoreboard: one line on a desktop, a line per team on a phone.
// kicker replaces the word "Final".
export function ResultStrip({ kicker, title, className = "" }) {
  const g = lastResult();
  if (off("lastResult") || !g) return null;
  const o = outcome(g), r = g.result, ot = r.ot ? (r.ot > 1 ? ` (${r.ot}OT)` : " (OT)") : "";
  const team = (name, points, won) => <span className={`strip-team${won ? " won" : ""}`}><b>{name}</b><b>{points}</b></span>;
  return (
    <div className={`strip ${className}`}>
      {title && <div className="wrap"><h2 className="h3">{title}</h2></div>}
      <Go to="/schedule" className="wrap strip-in">
        <span className="label">{kicker || "Final"}{ot}, {fmt(g.iso, short)}</span>
        <span className={`outcome ${{ W: "win", L: "loss", T: "tie" }[o]}`}>{o}</span>
        <span className="strip-teams">
          {hasScore(g) ? <>{team(site.mascot, r.us, o === "W")}{team(g.opp, r.them, o === "L")}</> : <b>{site.mascot} {{ W: "beat", L: "lost to", T: "tied" }[o]} {g.opp}</b>}
        </span>
        <span className="go">{recText(seasonRecord())} this season</span>
      </Go>
    </div>
  );
}

// ─── Ticker ──────────────────────────────────────────────────
// The slow line of titles, the only thing on the site that loops. items: your own list.
export function Ticker({ kicker, title, items = tickerItems(), className = "" }) {
  if (off("ticker") || !items.length) return null;
  // Twice through the list fills a wide screen, and the two halves make the loop seamless.
  const set = [...items, ...items];
  return (
    <div className={`ticker ${className}`}>
      {(kicker || title) && <div className="wrap">{kicker && <div className="kicker">{kicker}</div>}{title && <h2 className="h2">{title}</h2>}</div>}
      <div className={`marquee${look.spark === "line" ? " outlined" : ""}`} aria-hidden="true">
        <div className="marquee-track" style={{ "--marquee-time": `${Math.max(40, items.length * 9)}s` }}>
          {[0, 1].map((n) => <div className="marquee-set" key={n}>{set.map((t, i) => <span key={i}>{t}</span>)}</div>)}
        </div>
      </div>
    </div>
  );
}

// ─── CountUps ────────────────────────────────────────────────
// Wins, coach wins, players in college, 1,000 point scorers. items: your own numbers. A number
// that moves with every final (live: true) makes the block say which day it was counted on.
export function CountUps({ kicker, title, className, items = countUpItems() }) {
  if (off("countUp") || !items.length) return null;
  return (
    <Section kicker={kicker} title={title} className={className}>
      <Stats items={items.map((s) => ({ n: <CountUp end={s.n} suffix={s.suffix} />, label: s.label }))} />
      {items.some((s) => s.live) && asOfWords() && <Source>{`Win totals count every final${asOfWords(" through ")}.`}</Source>}
    </Section>
  );
}

// ─── BannerWall ──────────────────────────────────────────────
// layout "wall": one banner per title, oldest first. limit: how many of the newest to hang (14)
//        "rafters": only the biggest kind of title, large, and the others counted under it
//        "levels": every kind of title with its number and its years, no banners
export function BannerWall({ kicker, title, className, layout = look.banners, limit = 14 }) {
  if (off("banners") || !allTitles.length) return null;
  const counts = titleCounts(), top = layout === "rafters" && counts.length > 1 ? counts[0] : null;
  const all = top ? titlesOf(top.key) : counts.flatMap((c) => titlesOf(c.key)).sort((a, b) => a.season.localeCompare(b.season) || a.year - b.year);
  const list = layout === "levels" ? all : all.slice(-(top ? 8 : limit));
  const words = top ? plural(top.n, top.one, top.plural) : phrases(titleHeading());
  return (
    <Section kicker={kicker} title={title ?? words} className={className} aside={<SmallLink to="/championships">{allTitles.length > list.length && allTitles.every(isBanner) ? `All ${allTitles.length} titles` : "Championships"}</SmallLink>}>
      {layout === "levels" ? (
        <Levels titles={all} />
      ) : (
        <>
          <Banners list={list} large={!!top} preview={!top} />
          {/* Only banners are counted here: the in season tournaments found are a list, not a total. */}
          {top && <p className="under">And {counts.slice(1).filter((c) => !c.minor).map((c) => plural(c.n, c.one, c.plural)).join(", ")}.</p>}
          <BannerHint list={list} />
        </>
      )}
    </Section>
  );
}

// ─── TitlePhoto ──────────────────────────────────────────────
// One championship picture, whole. year, level: pick the title (the newest with a photo).
export function TitlePhoto({ kicker, title, className, year, level }) {
  const t = titlesWithPhotos().find((x) => (!year || x.year === year) && (!level || x.level === level));
  if (off("titlePhoto") || !t) return null;
  const p = t.photos[0], words = title ?? levelOf(t.level).label;
  const game = t.opponent && t.score ? `${t.score} over ${t.opponent}${t.site ? ` at ${t.site}` : ""}.` : "";
  return (
    <Section kicker={kicker} className={className}>
      <div className={`title-photo${p.h > p.w ? " tall" : ""}`}>
        <Figure p={p} tall={760} />
        <div>
          <div className="big">{t.year}</div>
          {words && <h2 className="h2">{words}</h2>}
          <p>{whole([game, t.record && `${t.record} that season.`].filter(Boolean).join(" "))}</p>
          {t.photos.length > 1
            ? <div className="btn-row"><button type="button" className="btn" onClick={() => openPhotos(t.photos)}>See {t.photos.length} photos of that title</button></div>
            : <Buttons items={[["Every championship", "/championships"]]} />}
        </div>
      </div>
    </Section>
  );
}

// ─── Feature ─────────────────────────────────────────────────
// A photo beside one big number, written in site.js (homeFeature).
export function Feature({ kicker, title, className }) {
  const f = homeFeature;
  if (off("feature") || !f) return null;
  const k = kicker ?? f.kicker, words = title ?? f.title;
  return (
    <Section className={className}>
      <div className={`feature${f.photo ? "" : " no-photo"}`}>
        {f.photo && <Figure p={{ src: f.photo, w: f.w, h: f.h, alt: f.alt, caption: f.caption, pos: f.pos }} />}
        <div>
          {k && <div className="kicker">{k}</div>}
          {f.big && <div className="big">{f.big}</div>}
          {words && <h2 className="h2">{words}</h2>}
          <p>{whole(f.text)}</p>
          <Buttons items={(f.buttons || []).map((b) => [b.label, b.href])} />
        </div>
      </div>
    </Section>
  );
}

// ─── Upcoming, SeasonNumbers ─────────────────────────────────
// Put the two next to each other with <Pair>. One of them alone takes the whole row.
export const Pair = ({ className = "", children }) => <div className={`section pair ${className}`}><div className="wrap">{children}</div></div>;

// The next few games. limit (5). skipNext: leave out the game NextTicket already shows.
export function Upcoming({ kicker, title = "Coming up", className, limit = 5, skipNext = false }) {
  const list = upcomingGames().slice(skipNext && !off("nextGame") ? 1 : 0).slice(0, limit);
  if (off("upcoming") || !list.length) return null;
  return (
    <Section kicker={kicker} title={title} className={className} aside={<SmallLink to="/schedule">Full schedule</SmallLink>}>
      <div className="rows">
        {list.map((g) => (
          <Go to="/schedule" className="row" key={g.iso + g.opp}>
            <div className="row-date"><b>{fmt(g.iso, { day: "numeric" })}</b><span>{fmt(g.iso, { month: "short" })}</span></div>
            <TeamMark name={g.opp} />
            <div className="row-main"><div className="row-title">{versus(g)} {g.opp}</div><div className="row-meta">{g.event || (g.conf ? gameNote(g) : placeOf(g))}</div></div>
            <div className="row-end">{g.tbd ? "TBA" : fmtTime(g.iso)}<small>{fmt(g.iso, { weekday: "short" })}</small></div>
          </Go>
        ))}
      </div>
    </Section>
  );
}
// Record, league, home, away, streak, and the latest news. posts: how many (2, 0 for none).
export function SeasonNumbers({ kicker, title, className, posts = 2 }) {
  const r = seasonRecord(), stories = posts && pageOn("news") ? news.filter((n) => n && n.title).slice(0, posts) : [];
  if (off("seasonNumbers") || (!r.played && !stories.length)) return null;
  const played = (x) => x.w + x.l + x.t > 0;
  return (
    <Section kicker={kicker} title={title ?? (r.played ? `${site.season} by the numbers` : "Latest news")} className={className}>
      {r.played > 0 && (
        <Stats className="compact pairs" items={[
          { n: recText(r), label: "Overall" }, played(r.conf) && { n: recText(r.conf), label: site.leagueShort || "League" },
          r.split && played(r.home) && { n: recText(r.home), label: "Home" }, r.split && played(r.away) && { n: recText(r.away), label: "Away and neutral" },
          /^W/.test(r.streak) && { n: r.streak, label: "Streak" }, r.scored > 0 && { n: (r.pf / r.scored).toFixed(1), label: "Points a game" },
        ]} />
      )}
      {stories.map((n) => (
        <a className="row" href="/news" key={n.title}>
          <div className="row-main"><div className="label">{fmtDay(n.date, short)}</div><div className="row-title">{whole(n.title)}</div>{(n.body || [])[0] && <div className="row-meta">{whole(n.body[0])}</div>}</div>
        </a>
      ))}
    </Section>
  );
}

// ─── StatLeaders ─────────────────────────────────────────────
// The top of each category from the season lines in players.js. limit: names in each (3).
// always: show it whatever the home page switch says. The roster page does.
export function StatLeaders({ kicker, title, className, limit = 3, always = false }) {
  const s = (off("leaders") && !always) || !pageOn("roster") ? null : statLeaders(limit);
  if (!s) return null;
  return (
    <Section kicker={kicker} title={title ?? (s.current ? "Stat leaders" : `Back from ${s.season}`)} className={className} aside={<span className="label">Per game, {s.season}</span>}>
      <div className="leaders">
        {s.groups.map((g) => (
          <div key={g.key}>
            <h3 className="h3">{g.label}</h3>
            {g.rows.map(({ player: p, value }) => <a className="leader" href={p.path} key={p.slug}>{p.photo && <Face name={p.name} photo={p.photo} pos={p.photoPos} size="sm" />}<b>{p.name}</b><em>{value.toFixed(1)}</em></a>)}
          </div>
        ))}
      </div>
      <Source>{[s.source && stop(s.source), s.through && `Through ${fmtDay(s.through)}.`].filter(Boolean).join(" ")}</Source>
    </Section>
  );
}

// ─── Chase ───────────────────────────────────────────────────
// Milestone bars: a player near 1,000 points first, then the coach and the program. Only marks
// that can fall this season, each with the day it was counted. items: your own (same shape as
// chase in site.js: write that day into note yourself, "12 wins from 400, as of Dec. 30, 2026").
export function Chase({ kicker, title = "Milestones in reach", className, items = chaseItems() }) {
  if (off("chase") || !items.length) return null;
  return (
    <Section kicker={kicker} title={title} className={className}>
      <div className="rows">
        {items.map((m) => (
          <Go to={m.href} className="chase-row" key={m.label}>
            <div><div className="chase-num"><CountUp end={m.now} /><small>of {m.goal.toLocaleString()}</small></div><div className="chase-label">{m.label}</div></div>
            <div><Bar p={m.now / m.goal} /><div className="chase-note">{m.note}</div></div>
          </Go>
        ))}
      </div>
    </Section>
  );
}

// ─── OnThisDate ──────────────────────────────────────────────
// The next date on the calendar that means something here (moments.js), with its photo when it has one.
export function OnThisDate({ kicker, title, className = "band" }) {
  const m = nextMoment();
  if (off("onThisDate") || !m) return null;
  const words = title ?? (m.today ? "On this date" : "Coming up in program history");
  return (
    <Section kicker={kicker} className={className}>
      <div className={`date-block${m.photo && m.photo.src ? " has-photo" : ""}`}>
        <div className={`date-cal${look.spark === "line" ? " outlined" : ""}`}><small>{MONTHS[m.month - 1].slice(0, m.month === 9 ? 4 : 3)}</small><b>{m.day}</b><span>{m.year}</span></div>
        <div>
          {words && <h2 className="h3">{words}</h2>}
          <p>{whole(m.text)}</p>
          <Buttons plain small items={[m.href && ["See it", m.href], m.href !== "/history" && ["Program history", "/history"]]} />
        </div>
        {m.photo && m.photo.src && <Figure p={m.photo} tall={340} />}
      </div>
    </Section>
  );
}

// ─── AlumniStrip ─────────────────────────────────────────────
// Former players in college, and the pros with a latest line, freshest box score first. limit (4).
export function AlumniStrip({ kicker, title, className, limit = 4 }) {
  const paid = pros.filter((p) => p.line).map((p) => ({ ...p, school: p.team || p.league }));
  const all = [...college, ...paid];
  if (off("alumni") || !all.length) return null;
  const list = all.sort((a, b) => String(b.lineDate || "").localeCompare(String(a.lineDate || ""))).slice(0, limit);
  const faces = mostlyFaces(list, (p) => alumFace(p.name, p.classOf));
  return (
    <Section kicker={kicker} title={title ?? `${site.mascot} in ${[college.length > 0 && "college", paid.length > 0 && "the pros"].filter(Boolean).join(" and ")}`} className={className} aside={all.length > list.length && <SmallLink to="/nextlevel">All {plural(all.length, "player")}</SmallLink>}>
      <div className="rows">
        {list.map((p) => (
          <Go to="/nextlevel" className={`alum${faces ? "" : " no-face"}`} key={p.name}>
            {faces && <AlumFace name={p.name} classOf={p.classOf} size="sm" />}
            <div><span className="row-title">{p.name}</span><div className="row-meta">{[p.school, p.classOf && `class of ${p.classOf}`].filter(Boolean).join(", ")}</div></div>
            <div className="alum-line">{p.line || p.season || p.level}{p.line && p.lineDate && <span className="muted">, {fmtDay(p.lineDate, short)}</span>}</div>
          </Go>
        ))}
      </div>
      {list.some((p) => p.line) && alumniAsOf && <Source>The latest game found for each player, checked {fmtDay(alumniAsOf)}.</Source>}
    </Section>
  );
}

// ─── PressList ───────────────────────────────────────────────
// The latest stories, linked. limit (3).
export function PressList({ kicker, title = "In the press", className, limit = 3 }) {
  if (off("press") || !press.length) return null;
  return (
    <Section kicker={kicker} title={title} className={className} aside={press.length > limit && <SmallLink to="/press">All {plural(press.length, "story", "stories")}</SmallLink>}>
      <div className="rows">
        {/* A row marked home: false (press.js) is on the Press page only. */}
        {press.filter((s) => s.home !== false).slice(0, limit).map((s) => (
          <a className="row" href={s.url} target="_blank" rel="noopener noreferrer" key={s.url}>
            <div className="row-main"><div className="row-title">{s.title}</div><div className="row-meta">{[s.outlet, fmtDay(s.date)].filter(Boolean).join(", ")}</div></div>
          </a>
        ))}
      </div>
    </Section>
  );
}

// ─── PhotoWall ───────────────────────────────────────────────
// Up to four whole photos (photos.js, wall) in rows of even height. row: that height (330).
export function PhotoWall({ kicker, title = `This is ${site.mascot} basketball`, className, limit = 4, row = 330 }) {
  const list = wall.filter((p) => p && p.src).slice(0, limit);
  if (off("photoWall") || !list.length) return null;
  return <Section kicker={kicker} title={title} className={className} aside={<SmallLink to="/photos">All photos</SmallLink>}><Gallery photos={list} row={row} /></Section>;
}

// ─── CoachBlock ──────────────────────────────────────────────
// The head coach: picture, name, one sentence (coaches.js, homeLine).
// layout "side": a portrait beside the words
//        "wide": a whole action photo, the words at its foot (coaches.js, wide, else the first of photos)
//        "record": the career wins as one big number, the portrait beside it
// A layout without its picture or its number falls back to "side".
export function CoachBlock({ kicker, title, className, layout = look.coach }) {
  const c = headCoach, r = coachRecord();
  if (off("coach") || !c || !c.name) return null;
  const wide = [c.wide, ...(c.photos || [])].find((p) => p && p.src);
  const how = (layout === "wide" && !wide) || (layout === "record" && !r) ? "side" : layout;
  const day = r ? asOfWords() : "";
  const line = c.homeLine || [c.since && `Leading the ${site.mascot} since ${c.since}.`, r && `${r.w.toLocaleString()} career wins${day}.`].filter(Boolean).join(" ");
  // photoShort (coaches.js): a few words under the portrait when it is not a picture of today ("At Sample State, 2014").
  const face = c.photo && (c.photoShort ? <figure className="coach-fig"><Face name={c.name} photo={c.photo} pos={c.photoPos} size="lg" /><figcaption>{whole(c.photoShort)}</figcaption></figure> : <Face name={c.name} photo={c.photo} pos={c.photoPos} size="lg" />);
  const words = title ?? c.name;
  return (
    <Section className={className}>
      <div className={`coach-block ${how}${how !== "wide" && !c.photo ? " no-photo" : ""}`}>
        {how === "wide" ? <Figure p={wide} tall={560} /> : face}
        <div>
          {how === "record" && <div className="big">{r.w.toLocaleString()}</div>}
          <div className="kicker">{kicker ?? (how === "record" ? `Career wins${day}` : c.title || "Head Coach")}</div>
          {words && <h2 className="h2">{words}</h2>}
          {line && <p>{whole(line)}</p>}
          <Buttons plain small items={[[`Coach ${lastName(c.name)}`, "/coach"], ["Coaching staff", "/coaching"]].filter(([, href]) => linkOn(href)).slice(0, 1)} />
        </div>
      </div>
    </Section>
  );
}

// ─── RosterStrip ─────────────────────────────────────────────
// This year's team. layout "faces": portraits, a compact two column list on a phone
//                          "numbers": big jersey numbers with the name beside them
//                          "list": names in two columns, position and class at the right
// "faces" turns into "numbers" while fewer than half of the team has a photo, and "numbers" into
// "list" while no source gives the numbers.
export function RosterStrip({ kicker, title = `${site.season} ${site.mascot}`, className, layout = look.roster }) {
  const list = playerPages();
  if (off("roster") || !pageOn("roster") || !list.length) return null;
  // On this site a third of the team with a photo is enough for faces: the others get a tile with their number.
  const want = layout === "faces" && list.filter((p) => p.photo).length * 3 < list.length ? "numbers" : layout;
  const how = want === "numbers" && !hasOnRoster("num") ? "list" : want;
  // Faces on a desktop: even rows, so ten players stand five and five and never eight and two.
  const rows = Math.ceil(list.length / 8), across = Math.ceil(list.length / rows);
  return (
    <Section kicker={kicker} title={title} className={className} aside={<SmallLink to="/roster">Full roster</SmallLink>}>
      <div className={`squad ${how}`} style={{ "--across": across }}>
        {list.map((p) => (
          <a className="mate" href={p.path} key={p.slug}>
            {how === "faces" && <Face name={p.name} photo={p.photo} pos={p.photoPos} tile={p.num} />}
            {how === "numbers" && <span className="numeral">{p.num || ""}</span>}
            <span><b>{p.name}</b><small>{[how !== "numbers" && p.num && `No. ${p.num}`, p.pos, p.cls].filter(Boolean).join(", ")}</small></span>
          </a>
        ))}
      </div>
    </Section>
  );
}

// ─── TeamRoomLinks ───────────────────────────────────────────
// The tools for players, coaches and families. All of them are samples and say so.
export function TeamRoomLinks({ kicker, title = "For players, coaches and families", className }) {
  const list = [
    ["playbook", "Team Playbook", "Players sign in with their own code to study plays and game plans."],
    ["stats", site.statsName, "How the managers keep stats at the table and what the coaches get from them."],
    ["alerts", "Game Alerts", "Schedule changes and final scores sent to your phone."],
    ["support", `Back the ${site.mascot}`, "Become a sponsor, lend a hand or get in touch with the program."],
  ].filter(([id]) => pageOn(id));
  if (off("teamRoom") || !list.length) return null;
  return (
    <Section kicker={kicker} title={title} className={className} aside={<Sample />}>
      <div className="lines">{list.map(([id, name, text]) => <a className="line" href={`/${id}`} key={id}><h3 className="h2">{name}</h3><p>{text}</p></a>)}</div>
    </Section>
  );
}

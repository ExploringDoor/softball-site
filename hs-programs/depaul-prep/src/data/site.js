// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "depaul-prep",
  host: "depaul-prep-hoops.vercel.app",
  school: "DePaul College Prep",
  schoolShort: "DePaul Prep",
  mascot: "Rams",
  mascotOne: "Ram",
  sport: "Boys Basketball",
  name: "DePaul Prep Rams",
  siteName: "DePaul Prep Rams Basketball",
  town: "Chicago, IL",
  address: "3633 N. California Ave., Chicago, IL 60618",   // the gym, on the Father Gordon Campus
  schoolAddress: "3300 N. Campbell Ave., Chicago, IL 60618",   // the school itself, shown on the Contact page
  gym: "Tom Winiecki Gym",
  league: "Chicago Catholic League Blue",
  leagueShort: "CCL Blue",
  firstSeason: "1953-54",                   // the first season in the IHSA's records
  season: "2026-27",
  timeZone: "America/Chicago",
  description: "DePaul College Prep Rams boys basketball: schedule, roster, every season since 1953-54, three state championships, the record book and alumni. Sample site.",

  logo: "/logo.png",                        // the school's D in white and Lake Michigan Blue, for the navy grounds
  logoPaper: "/logo-paper.png",             // the Ram, the school's athletics mark, made for a light ground
  barLogo: "/logo-d-paper.png",            // the school's own D, navy and Lake Michigan Blue, alone in the light top bar
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    photo: "/photos/2025-state-champions.jpg", w: 1597, h: 909,
    alt: "The 2024-25 team, cheerleaders and staff on the floor at State Farm Center with the state championship trophy and plaque",
    caption: "State champions for the third year in a row. State Farm Center, March 15, 2025",
    formerly: "Gordon Tech until 2014",
  },

  thousandLine: "Every Ram with 1,000 points for Gordon Tech or DePaul Prep.",   // read by the 1,000 Point Club page: twelve of the fourteen did it as Gordon Tech
  jerseysLine: "The numbers on the seven rosters a source prints, and the one the school has retired.",   // read by the Who Wore It page
  footWord: "RAMS",
  statsName: "Rams Stats",

  // The X handle is printed on the school's archived basketball page. Livestream and tickets are the links on the school's site.
  social: [
    { label: "X", handle: "@DePaulPrepMBB", url: "https://x.com/DePaulPrepMBB" },
    { label: "Livestream", handle: "Hudl TV", url: "https://fan.hudl.com/usa/il/chicago/organization/6508/depaul-prep" },
    { label: "Tickets", handle: "GoFan", url: "https://gofan.co/app/school/IL15493" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── The look ────────────────────────────────────────────────
// How the frame and the big home page blocks are laid out. Take the set you were given: no
// two of the sites share the same one. A block also takes layout="..." in HomePage.jsx.
export const look = {
  bar: "mark",              // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "row",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "rafters",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",           // heading of every inner page
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false,   // the league publishes no table yet: the only one found is last season's league
    press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    rosters: true,          // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: true,          // who wore it. Needs src/data/jerseys.js with real numbers
    camps: true, store: true, sponsors: false,   // no sponsors are listed anywhere
    support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  // home: false removes that block from the home page wherever HomePage.jsx puts it.
  // A block with nothing to show also leaves itself out.
  home: {
    nextGame: true,         // NextTicket
    countdown: true,        // the live clock inside NextTicket
    lastResult: true,       // ResultStrip
    ticker: true,           // Ticker, the slow line of titles
    countUp: true,          // CountUps, numbers that count up once
    banners: true,          // BannerWall
    titlePhoto: true,       // TitlePhoto, one championship picture
    feature: true,          // Feature, a photo beside a big number (homeFeature below)
    upcoming: true,         // Upcoming, the next few games
    seasonNumbers: true,    // SeasonNumbers, this season in numbers
    leaders: true,          // StatLeaders
    roster: true,           // RosterStrip, this year's faces
    chase: true,            // Chase, milestone bars
    coach: true,            // CoachBlock
    onThisDate: true,       // OnThisDate, nearest date from moments.js
    alumni: true,           // AlumniStrip
    press: true,            // PressList
    photoWall: true,        // PhotoWall, four photos from photos.js
    teamRoom: true,         // TeamRoomLinks
  },
  editNote: true,           // "Edit this site" explainer on the Team Room page
};

// ─── Menu ────────────────────────────────────────────────────
// A page that is switched off drops out on its own. Labels may use {mascot},
// {league}, {school} and {stats}. Keep it to about twenty links: the deep pages hang off
// another one. History leads to playoffs, 1,000 points, honors, past rosters, head to head and
// who wore it, News to the press, Support to the sponsors, Team Room to the alerts, Roster to
// the players. A page that matters more here may move up into the menu.
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "records", label: "Record Book" },
    { id: "playoffs", label: "State Tournament Games" },
    { id: "honors", label: "Honors" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
  ]},
  { label: "Team Room", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
  ]},
  { label: "More", children: [
    { id: "camps", label: "Camps and Clinics" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// ticker: leave [] and the site builds it from titles.js and seasons.js. A win total goes
// in only when no season is missing from it.
export const ticker = [];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Last season",
  big: "33-4",
  title: "Third in Class 4A, in the first year there",
  text: "The 2025-26 Rams went 8-0 in the Catholic League Blue, won a regional, a sectional and a supersectional, and lost the state semifinal to Benet by one point on a free throw with 1.1 seconds left. They beat York 56-46 the same day for third place.",
  photo: "/photos/2026-state-third.jpg", w: 1200, h: 900,
  pos: "50% 45%",
  alt: "The 2025-26 team and staff at center court of State Farm Center with the third place trophy",
  caption: "State Farm Center, March 13, 2026",
  buttons: [{ label: "The 2025-26 season", href: "/lastseason" }, { label: "Every season", href: "/seasons" }],
};

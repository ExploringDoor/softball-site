// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.

export const site = {
  slug: "notre-dame-west-haven",            // folder name and file name stem (calendar file, storage keys)
  host: "notre-dame-wh-hoops.vercel.app",   // where the site will live. No https:// and no slash. Fills the link preview
  school: "Notre Dame High School",
  schoolShort: "Notre Dame",                // how the program is said out loud
  mascot: "Green Knights",                  // plural
  mascotOne: "Green Knight",                // singular, used in a few headings
  sport: "Boys Basketball",
  name: "Notre Dame Green Knights",         // team name in sentences
  siteName: "Notre Dame Green Knights Basketball, West Haven", // browser title and footer
  town: "West Haven, CT",
  address: "One Notre Dame Way, West Haven, CT 06516",
  gym: "Alumni Hall, Tonelli Court",
  league: "Southern Connecticut Conference",
  leagueShort: "SCC",
  confShort: "Division",                    // what a game marked conf is: a Hammonasset Division game, not every SCC game
  firstSeason: "",                          // no source says when the program started
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every season found, championships, records and alumni of Notre Dame Green Knights boys basketball in West Haven, Connecticut. A sample site.",

  logo: "/logo.svg",                        // the school's knight and shield mark, vector, as the school publishes it
  logoPaper: "",                            // the same file reads on light and on dark
  logoShape: "",
  mark: "/mark.svg",

  // Read by src/home/Hero.jsx.
  hero: {
    place: "West Haven, Connecticut",
    line: "Division I state champions, 2024 and 2025",
    line2: "Five straight SCC championships, 2022 to 2026",
    photoWide: "/photos/2024-state-team.jpg", w: 1279, h: 865,
    alt: "The 2024 state champions on the floor at Mohegan Sun Arena with the CIAC 2024 Champion sign",
    caption: "The 2024 state champions at Mohegan Sun Arena, March 17, 2024. They finished 28-0.",
  },

  // Big faint word across the footer.
  footWord: "GREEN KNIGHTS",

  // Name of the stats tool on the Team Room pages. Keep it neutral.
  statsName: "Green Knights Stats",

  // Social accounts for the Follow page. All six are printed on the school's own athletics pages (read
  // January 1, 2027). Hudl and YouTube were opened and are the school's. Instagram, X and Facebook ask
  // automated readers to stay out, so they were not opened. None is called the team's own.
  social: [
    { label: "Livestream", handle: "Notre Dame games on Hudl", url: "https://fan.hudl.com/usa/ct/west-haven/organization/9204/notre-dame-high-school", by: "school" },
    { label: "Instagram", handle: "@ndwhathletics", url: "https://www.instagram.com/ndwhathletics/", by: "school" },
    { label: "Instagram", handle: "@notredamewh", url: "https://www.instagram.com/notredamewh/", by: "school" },
    { label: "X", handle: "@notredamewh", url: "https://twitter.com/notredamewh", by: "school" },
    { label: "Facebook", handle: "Notre Dame High School", url: "https://www.facebook.com/notredamewesthaven/", by: "school" },
    { label: "YouTube", handle: "Notre Dame West Haven", url: "https://www.youtube.com/user/notredamewesthaven", by: "school" },
  ],
  followLine: "The school's own accounts and its livestream page, as the school prints them.",

  sources: ["the school's own pages and newsletters", "the Southern Connecticut Conference", "the CIAC", "MaxPreps (this season's roster, the Florida results and games the school did not post)", "college athletics sites", "published coverage"],
  photoSources: ["the school's own site", "the site of Green Knights Sports Camps"],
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
  banners: "levels",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "paper",            // top bar and menu
  heads: "field",            // heading of every inner page
  foot: "deep",             // footer
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, every link on other
// pages and the address bar (the address shows the "page not found" view).
// Pages that need their own data file also switch themselves off while it is empty.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: false,        // the school publishes a top five, not a 1,000 point club: it is in the record book
    nextlevel: true, alumni: true,
    rosters: true,          // every past roster. Needs src/data/rosters.js
    playoffs: true,         // every postseason game. Needs src/data/playoffs.js
    honors: true,           // all state, all league, players of the year. Needs src/data/honors.js
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: true,          // who wore it. Needs src/data/jerseys.js with real numbers
    camps: true, store: true, sponsors: true, support: true,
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
    countUp: false,         // CountUps, numbers that count up once
    banners: true,          // BannerWall
    titlePhoto: true,       // TitlePhoto, one championship picture
    feature: true,          // Feature, a photo beside a big number (homeFeature below)
    upcoming: true,         // Upcoming, the next few games
    seasonNumbers: true,    // SeasonNumbers, this season in numbers
    leaders: false,         // StatLeaders: no player statistics are published
    roster: true,           // RosterStrip, this year's faces
    chase: false,           // Chase, milestone bars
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
    { id: "standings", label: "Standings" },
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Season by Season" },
    { id: "records", label: "Record Book" },
    { id: "playoffs", label: "Playoff Games" },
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
  kicker: "School record",
  big: "1,981",
  title: "Abdou Toure, class of 2026",
  text: "Points in four seasons with the Green Knights, with two state championships and four SCC titles. He passed the 1,354 of Eric Walania, a record since 1994, in February 2025, was the SCC Player of the Year three times, and plays at Arkansas now.",
  photo: "/photos/abdou-toure-2025.jpg", w: 800, h: 1000,
  pos: "50% 22%",
  alt: "Abdou Toure in No. 23 flexes both arms on the court",
  caption: "The school ran this picture with its story on his choice of Arkansas, October 2025",
  buttons: [{ label: "Record book", href: "/records" }, { label: "Next level", href: "/nextlevel" }],
};

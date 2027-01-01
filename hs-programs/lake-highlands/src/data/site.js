// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//

export const site = {
  slug: "lake-highlands",
  host: "lake-highlands-hoops.vercel.app",
  school: "Lake Highlands High School",
  schoolShort: "Lake Highlands",
  mascot: "Wildcats",
  mascotOne: "Wildcat",
  sport: "Boys Basketball",
  name: "Lake Highlands Wildcats",
  siteName: "Lake Highlands Wildcats Basketball",
  town: "Dallas, TX",
  address: "9449 Church Road, Dallas, TX 75238",
  gym: "Lake Highlands High School gym",
  league: "District 7-6A",
  leagueShort: "7-6A",
  firstSeason: "",                          // no source says when the program started
  season: "2026-27",
  timeZone: "America/Chicago",
  description: "Schedule, roster, every season on record, championships, records and alumni of Lake Highlands Wildcats boys basketball in Dallas, Texas.",

  logo: "/logo.png",                        // the school's round Wildcats crest, from the Richardson ISD media library. It reads on dark, red and light grounds
  logoPaper: "",
  logoShape: "",
  mark: "/lh.png",                          // the school's interlocking LH, for the browser tab

  // Read by src/home/Hero.jsx.
  hero: {
    line: "UIL state champions, 1968 and 2023",
    photo: "/photos/2023-state-team.jpg", w: 1600, h: 900,
    alt: "The 2023 Lake Highlands team with the state trophy and a net under the Alamodome scoreboard",
    caption: "State champions at the Alamodome, March 11, 2023",
  },

  footWord: "WILDCATS",
  statsName: "Wildcat Stats",

  // As the Wildcat Club's boys basketball page lists them. The social sites themselves were not opened.
  social: [
    { label: "X", handle: "@LHWildcatHoops", url: "https://twitter.com/LHWildcatHoops", by: "program" },
    { label: "Instagram", handle: "@lhwildcathoops", url: "https://www.instagram.com/lhwildcathoops/", by: "program" },
    { label: "NFHS Network", handle: "Live video of home games", url: "https://nfhsnetwork.com/schools/lake-highlands-high-school-dallas-tx/basketball", by: "school" },
  ],

  sources: ["MaxPreps", "the UIL", "Richardson ISD", "the Lake Highlands Wildcat Club", "the Lake Highlands Advocate"],
  photoSources: ["Lake Highlands High School's own site", "Richardson ISD news posts"],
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
  next: "row",                // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "levels",           // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "wide",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "fill",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "deep",             // top bar and menu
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
    lastseason: true, standings: true, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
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
    { id: "standings", label: "Standings" },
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
export const ticker = ["STATE CHAMPIONS 1968", "STATE CHAMPIONS 2023", "REGION I CHAMPIONS 2023", "DISTRICT 7-6A CHAMPIONS 2023, 2025, 2026", "GO CATS"];

// countUp: leave [] and the site builds it from the data (all time wins, head coach wins,
// players in college, 1,000 point scorers, seasons). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 2, label: "State championships, 1968 and 2023" },
  { n: 34, label: "Wins in 2022-23, the most in a season on record" },
  { n: 24, label: "Wins in a row to end 2022-23" },
  { n: 16, label: "District wins without a loss in 2022-23" },
  { n: 55, label: "Years from the first state title to the second" },
];

// chase: leave [] and the site builds bars for what can fall this season: players near
// 1,000 points, then head coach and all time wins within 30. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500", href: "/coach" }
export const chase = [];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = null;

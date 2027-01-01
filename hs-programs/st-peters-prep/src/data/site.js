// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Saint Peter's Prep, Jersey City. Facts are from research/REPORT.md.

export const site = {
  slug: "st-peters-prep",
  host: "st-peters-prep-hoops.vercel.app",
  school: "Saint Peter's Preparatory School",
  schoolShort: "Saint Peter's Prep",
  mascot: "Marauders",
  mascotOne: "Marauder",
  sport: "Boys Basketball",
  name: "Saint Peter's Prep Marauders",
  siteName: "Saint Peter's Prep Marauders Basketball",
  town: "Jersey City, NJ",
  address: "144 Grand Street, Jersey City, NJ 07302",
  gym: "Memorial Gymnasium, the Barn",
  league: "Hudson County Interscholastic Athletic League",
  leagueShort: "HCIAL",
  firstSeason: "",                          // no source says when the program started
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Schedule, roster, every season found, 63 title years, records and alumni of Saint Peter's Prep Marauders boys basketball in Jersey City.",

  logo: "/logo.png",                        // the Marauder pirate, the athletics mark. It has its own white outline, so it reads on maroon, black and paper
  logoPaper: "",
  logoShape: "",
  mark: "/mark.png",

  // Read by src/home/Hero.jsx.
  hero: {
    line: "8 state championships. 19 Hudson County titles.",
    photo: "/photos/2019-jingle-bells.jpg", w: 1242, h: 827,
    alt: "The 2019-20 Marauders and their coaches line up at center court behind the tournament trophies",
    caption: "Jingle Bells Jubilee champions, December 2019",
  },

  footWord: "MARAUDERS",
  statsName: "Marauder Stats",

  // Handles as linked from the school's basketball page.
  social: [
    { label: "Instagram", handle: "@sppbasketball_", url: "https://www.instagram.com/sppbasketball_/" },
    { label: "X", handle: "@SPPBASKETBALL", url: "https://x.com/SPPBASKETBALL" },
    { label: "Live video", handle: "NFHS Network", url: "https://www.nfhsnetwork.com/schools/414fbc5d20" },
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
  bar: "crest",             // top bar: "crest" the logo in the middle, hanging over the edge of a team color bar
                            //          "paper" a light bar with logo and name, and the plain word Menu (grounds.mast "paper")
                            //          "mark"  the logo alone on the left and the plain word Menu
  next: "board",              // NextTicket:  "row" date, teams and clock side by side. "board" two logos face to face. "line" one big sentence
  banners: "levels",          // BannerWall:  "wall" one banner per title. "rafters" the biggest titles only, large. "levels" each kind of title with its years
  roster: "numbers",          // RosterStrip: "faces" portraits. "numbers" big jersey numbers. "list" two columns of names
  coach: "side",            // CoachBlock:  "side" a portrait beside the words. "wide" a whole action photo. "record" the career wins as one big number
  spark: "line",            // the ticker and the calendar leaf: "fill" in the second color, "line" outlined (for white or silver)
};

// ─── Color grounds of the frame ──────────────────────────────
// Which ground each fixed part of the site stands on: "deep", "band", "field" or
// "paper" (see src/grounds.css). On paper the logo is site.logoPaper.
export const grounds = {
  mast: "field",            // top bar and menu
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
    lastseason: true, standings: false,   // only the top three of the division table is published, so no table
     press: true, photos: true,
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
    { id: "lastseason", label: "Season Recap" },
    { id: "coach", label: "Head Coach" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "photos", label: "Photos" },
    { id: "press", label: "In the Press" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "records", label: "Record Book" },
    { id: "thousand", label: "1,000 Point Club" },
    { id: "rosters", label: "Past Rosters" },
    { id: "rivalry", label: "Head to Head" },
  ]},
  { label: "Alumni", children: [
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "honors", label: "Honors" },
    { id: "jerseys", label: "Who Wore It" },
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
export const ticker = [
  "8 STATE CHAMPIONSHIPS", "9 STATE SECTIONAL TITLES", "19 HUDSON COUNTY TITLES", "6 DIVISION TITLES", "8 JERSEY CITY TITLES",
  "SIX STATE TITLES IN A ROW, 1951 TO 1956", "COUNTY CHAMPIONS 2023, 2024, 2025, 2026", "THE BARN, SINCE 1948",
];

// countUp: numbers that match a list on this site. No win totals: no source prints one.
export const countUp = [
  { n: 8, suffix: "", label: "State championships" },
  { n: 20, suffix: "", label: "State finals played" },
  { n: 19, suffix: "", label: "Hudson County titles" },
  { n: 14, suffix: "", label: "1,000 point scorers" },
];

// chase: nothing is close enough this season to show a bar, and the coach's total is not published.
export const chase = [];

// One photo beside one big number.
export const homeFeature = {
  kicker: "Last season",
  big: "28-4",
  title: "County champions, sectional champions, overtime in the state final",
  text: "The 2025-26 Marauders went 7-0 in the division, won a fourth straight Hudson County title and the South Non-Public A sectional, and finished No. 2 in the final New Jersey ranking.",
  photo: "/photos/2024-action-4.jpg", w: 1400, h: 930,
  pos: "50% 30%",
  alt: "A Prep player rises to the rim in front of a full set of bleachers",
  caption: "Peyton Miller (3) goes up in front of a full house, 2023-24 season",
  buttons: [{ label: "The 2025-26 season", href: "/season-2025-26" }, { label: "Every season", href: "/seasons" }],
};

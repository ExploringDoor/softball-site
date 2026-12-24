// SITE IDENTITY, MENU AND SWITCHES
// Everything that names the program lives in this folder (src/data). Pages read
// from here and never hold a program fact of their own. Plain JavaScript on
// purpose: vite.config.js imports this file to fill in index.html at build time.
//
// Roman Catholic High School boys basketball, Philadelphia. Facts and sources: research/REPORT.md.

export const site = {
  slug: "roman-catholic",
  school: "Roman Catholic High School",
  schoolShort: "Roman Catholic",
  mascot: "Cahillites",
  mascotOne: "Cahillite",
  sport: "Boys Basketball",
  name: "Roman Catholic Cahillites",
  siteName: "Roman Catholic Cahillites Basketball",
  town: "Philadelphia, PA",
  address: "301 N. Broad St., Philadelphia, PA 19107",
  gym: "Holy Family University",            // where the school lists varsity home games
  gymAddress: "9801 Frankford Ave., Philadelphia, PA 19114",
  homeFloor: "Roman Catholic Gym",          // the 1890 gym at Broad and Vine
  league: "Philadelphia Catholic League",
  leagueShort: "PCL",
  division: "",
  classification: "PIAA District 12, Class 6A",
  firstSeason: "1899-00",                   // first recorded game: 1899 (school history page)
  season: "2026-27",
  timeZone: "America/New_York",
  description: "Sample program site for Roman Catholic Cahillites boys basketball: schedule, roster, every season since 1920, 34 Catholic League titles, the record book and alumni.",

  logo: "/logo.png",                        // the school seal, the only logo file the school publishes
  logoRatio: 0.992,
  mark: "/mark.png",

  hero: {
    layout: "split",
    line1: "Purple",
    line2: "and Gold",
    tags: ["Roman Catholic Boys Basketball", "Broad and Vine", "34 Catholic League Titles"],
    photoWide: "/photos/gym-1890.jpg",
    photoTall: "",
    posWide: "30% 18%",
    posTall: "30% 18%",
    alt: "The 1890 gym at Roman Catholic: pointed arch windows and purple championship banners above the court",
  },

  footWord: "PURPLE AND GOLD",

  statsName: "Cahillites Stats",

  social: [
    { label: "Instagram", handle: "@romanbball", url: "https://www.instagram.com/romanbball/" },
  ],
};

// The footer credit. Do not change this line except for the program name it reads from site.name.
export const credit = {
  by: "Main Line Web Design",
  url: "https://mainline-webdesign.com",
};

// ─── Switches ────────────────────────────────────────────────
// pages: false removes the page from the menu, the footer, the home page links
// and the address bar (the address shows the "page not found" view).
// home: false removes that block from the home page.
export const flags = {
  pages: {
    schedule: true, roster: true, coaching: true, coach: true, news: true,
    lastseason: true, standings: false, press: true, photos: true,
    history: true, championships: true, seasons: true, records: true,
    thousand: true, nextlevel: true, alumni: true,
    playoffs: true,         // every postseason game on file (this site's own page)
    honors: true,           // All-Catholic, Markward and All-City lists (this site's own page)
    rivalry: true,          // head to head. Needs src/data/rivalry.js
    jerseys: false,         // who wore it. Needs src/data/jerseys.js with real numbers
    camps: true, store: true, sponsors: true, support: true,
    follow: true, contact: true, policies: true,
    teamroom: true, playbook: true, alerts: true, stats: true,
  },
  home: {
    countdown: true,        // live clock to the next game
    lastResult: true,       // strip with the latest final score
    ticker: true,           // slow marquee of titles
    countUp: true,          // big numbers that count up once
    chase: true,            // milestone bars
    banners: true,          // banner wall preview
    feature: true,          // photo beside a big number (homeFeature below)
    upcoming: true,         // next few games
    onThisDate: true,       // nearest date from moments.js
    alumni: true,           // alumni in college strip
    press: true,            // latest press rows
    photoWall: true,        // four photos from photos.js
    teamRoom: true,         // numbered lines into the team room
  },
  editNote: true,           // "Edit this site" explainer on the Team Room page
};

// ─── Menu ────────────────────────────────────────────────────
// A page that is switched off above drops out on its own. Labels may use
// {mascot}, {league} and {stats}.
export const nav = [
  { id: "schedule", label: "Schedule" },
  { id: "roster", label: "Roster" },
  { label: "Season", children: [
    { id: "news", label: "News" },
    { id: "standings", label: "Standings" },
    { id: "lastseason", label: "Season Recap" },
    { id: "press", label: "In the Press" },
    { id: "coaching", label: "Coaching Staff" },
    { id: "coach", label: "Head Coach" },
    { id: "photos", label: "Photos" },
  ]},
  { label: "History", children: [
    { id: "history", label: "Program History" },
    { id: "championships", label: "Championships" },
    { id: "seasons", label: "Every Season" },
    { id: "records", label: "Record Book" },
    { id: "playoffs", label: "Every Playoff Game" },
    { id: "thousand", label: "1,000 Point Club" },
    { id: "honors", label: "All-Catholic and Honors" },
    { id: "nextlevel", label: "Next Level" },
    { id: "alumni", label: "All Time Greats" },
    { id: "rivalry", label: "Playoff Head to Head" },
    { id: "jerseys", label: "Who Wore It" },
  ]},
  { label: "Team Room", children: [
    { id: "teamroom", label: "Team Room" },
    { id: "playbook", label: "Team Playbook" },
    { id: "stats", label: "{stats}" },
    { id: "alerts", label: "Game Alerts" },
  ]},
  { label: "More", children: [
    { id: "camps", label: "Camps and Clinics" },
    { id: "store", label: "Team Store" },
    { id: "follow", label: "Follow the {mascot}" },
    { id: "support", label: "Support the {mascot}" },
    { id: "sponsors", label: "Sponsors" },
    { id: "contact", label: "Contact" },
  ]},
];

// ─── Home page words ─────────────────────────────────────────
// ticker: leave [] and the site builds it from titles.js and seasons.js.
export const ticker = [
  "34 CATHOLIC LEAGUE TITLES", "4 PIAA STATE CHAMPIONSHIPS", "10 DISTRICT 12 TITLES", "BROAD AND VINE SINCE 1890",
  "SIX STRAIGHT LEAGUE TITLES, 1989 TO 1994", "44 LEAGUE WINS IN A ROW", "21 MARKWARD AWARD WINNERS", "14 NBA PLAYERS",
  "24 IN THE 1,000 POINT CLUB", "PURPLE AND GOLD",
];

// countUp: leave [] and the site builds it from the data (titles by level, all
// time wins, head coach wins, players in college). Or list your own, up to five:
//   { n: 24, suffix: "", label: "League titles" }
export const countUp = [
  { n: 34, label: "Catholic League titles" },
  { n: 4, label: "PIAA state championships" },
  { n: 10, label: "District 12 titles" },
  { n: 14, label: "NBA players" },
  { n: 24, label: "1,000 point scorers" },
];

// chase: leave [] and the site builds bars for head coach wins, all time wins
// and the next title of each level. Or list your own:
//   { now: 487, goal: 500, label: "Coach career wins", note: "13 wins from 500" }
export const chase = [
  { now: 34, goal: 35, label: "Catholic League titles", note: "Chasing No. 35. No school has more.", href: "/championships", steps: true },
  { now: 4, goal: 5, label: "PIAA state championships", note: "2015, 2016, 2018, 2022. Chasing No. 5.", href: "/championships", steps: true },
  { now: 964, goal: 1000, label: "Catholic League regular season wins", note: "36 wins from 1,000. Counted from the league standings, 1920 through 2025-26.", href: "/seasons" },
  { now: 10, goal: 11, label: "District 12 titles", note: "Ten in the PIAA era, the last in 2024. Chasing No. 11.", href: "/championships", steps: true },
];

// One photo beside one big number. Set to null to drop it.
export const homeFeature = {
  kicker: "Christmas Eve practice, 2026",
  big: "1890",
  title: "The gym is older than the game",
  text: "The third floor gym at Broad and Vine opened with the school in 1890, the year before basketball was invented. The Cahillites still practice under its pointed arch windows and under purple banners that list every title, one line at a time. This is the 2026-27 team with recent alumni on Christmas Eve.",
  photo: "/photos/team-christmas-eve-2026.jpg",
  pos: "50% 50%",
  alt: "The 2026-27 Cahillites and recent alumni lined up at center court of the 1890 gym, under the championship banners",
  caption: "December 24, 2026",
  buttons: [{ label: "Championships", href: "/championships" }, { label: "Program history", href: "/history" }],
};
